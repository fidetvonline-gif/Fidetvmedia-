import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

// Free public STUN plus OpenRelay TURN over UDP, TCP and TLS so calls can
// still connect on restrictive networks where direct peer-to-peer fails.
const ICE: RTCConfiguration = {
  iceServers: [
    { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun2.l.google.com:19302'] },
    { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
    { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
    { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' },
    { urls: 'turns:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' },
  ],
  iceCandidatePoolSize: 4,
};

type Peer = { id: string; name: string; stream?: MediaStream; state?: string };

// Turn raw getUserMedia errors into instructions a person can act on.
const friendly = (e: any, kind: string) => {
  const n = e?.name || '';
  const retry = kind === 'camera' ? 'Camera on' : 'Unmute';
  if (n === 'NotAllowedError' || n === 'SecurityError')
    return `Permission for your ${kind} was blocked. Allow ${kind} access in your browser site settings, then tap "${retry}" to try again.`;
  if (n === 'NotFoundError' || n === 'OverconstrainedError')
    return `No ${kind} was found on this device. You can still join the room; connect a ${kind}, then tap "${retry}" to try again.`;
  if (n === 'NotReadableError' || n === 'AbortError')
    return `Your ${kind} is busy in another app or tab. Close that app, then tap "${retry}" to try again.`;
  return `Could not start your ${kind}. You can still join the room; tap "${retry}" to try again.`;
};

export default function FideSpace() {
  const { room: roomParam } = useParams();
  const nav = useNavigate();
  const [name, setName] = useState(localStorage.getItem('fidespace-name') || '');
  const [room, setRoom] = useState(roomParam || '');
  const [joined, setJoined] = useState(false);
  const [peers, setPeers] = useState<Peer[]>([]);
  const [muted, setMuted] = useState(true);
  const [camOff, setCamOff] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [status, setStatus] = useState('');
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);

  const localRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const screenRef = useRef<MediaStream | null>(null);
  const pcs = useRef(new Map<string, RTCPeerConnection>());
  const chanRef = useRef<any>(null);
  const joinedRef = useRef(false);
  const sharingRef = useRef(false);
  // Unique per tab: sessionStorage is per-tab, and the random suffix also
  // separates duplicated tabs that copy sessionStorage.
  const myId = useRef((() => {
    const id = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 6);
    try { sessionStorage.setItem('fidespace-peer-id', id); } catch {}
    return id;
  })());
  const iceQueue = useRef(new Map<string, any[]>());
  const makingOffer = useRef(new Set<string>());
  const presenceIds = useRef(new Set<string>());
  const peerStreams = useRef(new Map<string, MediaStream>());

  const invite = room ? location.origin + '/fidespace/' + room : '';
  const send = (event: string, payload: any) => {
    try { chanRef.current?.send({ type: 'broadcast', event, payload: { ...payload, from: myId.current, name: name.trim() } }); } catch {}
  };

  const upsertPeer = (id: string, pname: string, stream?: MediaStream, state?: string) =>
    setPeers(prev => {
      const ex = prev.find(p => p.id === id);
      if (!ex) return [...prev, { id, name: pname || 'Guest', stream, state }];
      return prev.map(p => p.id === id ? { ...p, name: pname || p.name, stream: stream || p.stream, state: state || p.state } : p);
    });

  const removePeer = (id: string) => {
    pcs.current.get(id)?.close();
    pcs.current.delete(id);
    iceQueue.current.delete(id);
    peerStreams.current.delete(id);
    presenceIds.current.delete(id);
    setPeers(prev => prev.filter(p => p.id !== id));
  };

  const currentVideoTrack = () =>
    screenRef.current?.getVideoTracks()[0] || streamRef.current?.getVideoTracks()[0] || null;

  const attachLocalPreview = () => {
    if (localRef.current) localRef.current.srcObject = screenRef.current || streamRef.current;
  };

  // Point every peer connection's sender for this kind at the given track.
  // Works even when the connection started receive-only (no camera/mic yet).
  const attachTrackToPcs = (kind: string, track: MediaStreamTrack | null) => {
    pcs.current.forEach(pc => {
      const tr = pc.getTransceivers().find(t => t.receiver.track.kind === kind);
      if (tr) {
        tr.sender.replaceTrack(track).catch(() => {});
        if (track && tr.direction === 'recvonly') tr.direction = 'sendrecv';
      } else if (track && streamRef.current) {
        pc.addTrack(track, streamRef.current);
      }
    });
  };

  // After accepting an offer, offer our own tracks on the negotiated lines.
  const attachLocalTracks = (pc: RTCPeerConnection) => {
    pc.getTransceivers().forEach(tr => {
      const kind = tr.receiver.track.kind;
      const track = kind === 'video' ? currentVideoTrack() : streamRef.current?.getAudioTracks()[0] || null;
      if (track) {
        tr.sender.replaceTrack(track).catch(() => {});
        if (tr.direction === 'recvonly' || tr.direction === 'inactive') tr.direction = 'sendrecv';
      }
    });
  };

  const flushIce = async (id: string) => {
    const pc = pcs.current.get(id);
    const queued = iceQueue.current.get(id) || [];
    iceQueue.current.delete(id);
    if (!pc) return;
    for (const c of queued) { try { await pc.addIceCandidate(c); } catch {} }
  };

  const negotiate = async (id: string) => {
    const pc = pcs.current.get(id);
    if (!pc || makingOffer.current.has(id) || pc.signalingState !== 'stable') return;
    try {
      makingOffer.current.add(id);
      const offer = await pc.createOffer();
      if (pc.signalingState !== 'stable') return;
      await pc.setLocalDescription(offer);
      send('offer', { to: id, sdp: pc.localDescription });
    } catch {} finally { makingOffer.current.delete(id); }
  };

  const makePc = (id: string, pname: string, forOffer = false) => {
    const existing = pcs.current.get(id);
    if (existing) { upsertPeer(id, pname); return existing; }
    const pc = new RTCPeerConnection(ICE);
    pcs.current.set(id, pc);
    // Show the participant straight away, even before/without any media.
    upsertPeer(id, pname, undefined, 'connecting');
    if (!forOffer) {
      // Always negotiate audio+video lines so a peer with no camera/mic can
      // still receive, and can start sending later without a rejoin.
      const audio = streamRef.current?.getAudioTracks()[0];
      const video = currentVideoTrack();
      if (audio && streamRef.current) pc.addTrack(audio, streamRef.current);
      else pc.addTransceiver('audio', { direction: 'recvonly' });
      if (video) pc.addTrack(video, screenRef.current || streamRef.current || new MediaStream([video]));
      else pc.addTransceiver('video', { direction: 'recvonly' });
    }
    pc.ontrack = e => {
      let stream = e.streams && e.streams[0];
      if (!stream) {
        stream = peerStreams.current.get(id) || new MediaStream();
        if (!stream.getTracks().includes(e.track)) stream.addTrack(e.track);
        peerStreams.current.set(id, stream);
      }
      upsertPeer(id, pname, stream);
    };
    pc.onicecandidate = e => { if (e.candidate) send('ice', { to: id, candidate: e.candidate }); };
    pc.onnegotiationneeded = () => { negotiate(id); };
    pc.onconnectionstatechange = () => {
      upsertPeer(id, pname, undefined, pc.connectionState);
      if (pc.connectionState === 'failed') { try { pc.restartIce(); } catch {} }
      if (pc.connectionState === 'disconnected') {
        setTimeout(() => {
          if (pcs.current.get(id) === pc && (pc.connectionState === 'disconnected' || pc.connectionState === 'failed')) {
            try { pc.restartIce(); } catch {}
          }
        }, 5000);
      }
    };
    return pc;
  };

  const setLocalStream = (s: MediaStream) => {
    if (!streamRef.current) streamRef.current = new MediaStream();
    s.getTracks().forEach(track => {
      streamRef.current!.getTracks().filter(t => t.kind === track.kind).forEach(t => { t.stop(); streamRef.current!.removeTrack(t); });
      streamRef.current!.addTrack(track);
      if (track.kind === 'audio') { setMuted(false); attachTrackToPcs('audio', track); }
      if (track.kind === 'video') { setCamOff(false); if (!sharingRef.current) attachTrackToPcs('video', track); }
    });
    attachLocalPreview();
  };

  // Media is acquired after signaling starts, so a blocked/failed camera or
  // mic never stops the user joining the room and seeing other people.
  const acquireInitialMedia = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setErr('Camera/mic are not available in this browser (a secure https page and a modern browser are needed). You have still joined the room.');
      return;
    }
    const video = { width: { ideal: 1280 }, height: { ideal: 720 } };
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video, audio: true });
      if (!joinedRef.current) { s.getTracks().forEach(t => t.stop()); return; }
      setLocalStream(s);
    } catch (e1: any) {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!joinedRef.current) { s.getTracks().forEach(t => t.stop()); return; }
        setLocalStream(s);
        setErr('Joined with microphone only. ' + friendly(e1, 'camera'));
      } catch {
        try {
          const s = await navigator.mediaDevices.getUserMedia({ video });
          if (!joinedRef.current) { s.getTracks().forEach(t => t.stop()); return; }
          setLocalStream(s);
          setErr('Joined with camera only. ' + friendly(e1, 'microphone'));
        } catch {
          setErr('Joined without camera/mic, but you are in the room and can see and hear others. ' + friendly(e1, 'camera'));
        }
      }
    }
  };

  const join = (r: string) => {
    if (!name.trim()) { setErr('Enter a display name first.'); return; }
    if (joinedRef.current) return;
    localStorage.setItem('fidespace-name', name.trim());
    setErr('');
    setRoom(r);
    joinedRef.current = true;
    setJoined(true);
    setStatus('Connecting…');
    // Update the URL without a router navigation: /fidespace and
    // /fidespace/:room are separate routes, so navigating would remount
    // this page, reset state and bounce the creator back to the lobby.
    try { window.history.replaceState(null, '', '/fidespace/' + r); } catch {}
    if (!supabase || typeof supabase.channel !== 'function') {
      setStatus('Signaling unavailable');
      setErr('Meeting signaling is not configured on this deployment, so other people cannot connect yet.');
    } else {
      const ch = supabase.channel('fidespace-' + r, { config: { broadcast: { self: false }, presence: { key: myId.current } } });
      chanRef.current = ch;
      ch.on('presence', { event: 'sync' }, () => {
        const state = ch.presenceState();
        const now = new Set<string>();
        Object.keys(state).forEach(key => {
          if (key === myId.current) return;
          now.add(key);
          const meta = (state[key] && state[key][0]) || {};
          makePc(key, meta.name || 'Guest');
        });
        presenceIds.current.forEach(key => { if (!now.has(key)) removePeer(key); });
        presenceIds.current = now;
      });
      ch.on('broadcast', { event: 'hello' }, ({ payload }: any) => {
        if (payload.from && payload.from !== myId.current) makePc(payload.from, payload.name);
      });
      ch.on('broadcast', { event: 'offer' }, async ({ payload }: any) => {
        if (payload.to !== myId.current) return;
        const pc = makePc(payload.from, payload.name, true);
        // Perfect negotiation: the peer with the larger id rolls back on glare.
        const polite = myId.current > payload.from;
        const collision = makingOffer.current.has(payload.from) || pc.signalingState !== 'stable';
        if (collision && !polite) return;
        try {
          if (collision) await pc.setLocalDescription({ type: 'rollback' } as RTCSessionDescriptionInit);
          await pc.setRemoteDescription(payload.sdp);
          attachLocalTracks(pc);
          await flushIce(payload.from);
          const ans = await pc.createAnswer();
          await pc.setLocalDescription(ans);
          send('answer', { to: payload.from, sdp: pc.localDescription });
        } catch {}
      });
      ch.on('broadcast', { event: 'answer' }, async ({ payload }: any) => {
        if (payload.to !== myId.current) return;
        const pc = pcs.current.get(payload.from);
        if (pc && pc.signalingState === 'have-local-offer') {
          try { await pc.setRemoteDescription(payload.sdp); await flushIce(payload.from); } catch {}
        }
      });
      ch.on('broadcast', { event: 'ice' }, async ({ payload }: any) => {
        if (payload.to !== myId.current) return;
        const pc = pcs.current.get(payload.from);
        if (pc && pc.remoteDescription) { try { await pc.addIceCandidate(payload.candidate); } catch {} }
        else {
          // Candidates can arrive before the offer/answer: queue, do not drop.
          const q = iceQueue.current.get(payload.from) || [];
          q.push(payload.candidate);
          iceQueue.current.set(payload.from, q);
        }
      });
      ch.on('broadcast', { event: 'bye' }, ({ payload }: any) => { if (payload.from) removePeer(payload.from); });
      ch.subscribe((s: string) => {
        if (s === 'SUBSCRIBED') {
          setStatus('Connected');
          ch.track({ name: name.trim(), id: myId.current });
          send('hello', {});
        } else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') {
          setStatus('Connection problem — retrying…');
        }
      });
    }
    acquireInitialMedia();
  };

  const create = () => join(Math.random().toString(36).slice(2, 8));

  const leave = () => {
    send('bye', {});
    joinedRef.current = false;
    sharingRef.current = false;
    setSharing(false);
    pcs.current.forEach(pc => pc.close());
    pcs.current.clear();
    streamRef.current?.getTracks().forEach(t => t.stop());
    screenRef.current?.getTracks().forEach(t => t.stop());
    streamRef.current = null;
    screenRef.current = null;
    if (chanRef.current) { try { supabase.removeChannel(chanRef.current); } catch {} chanRef.current = null; }
    presenceIds.current.clear();
    setPeers([]);
    setJoined(false);
    setStatus('');
    nav('/fidespace');
  };

  const toggle = async (kind: 'audio' | 'video') => {
    const track = streamRef.current?.getTracks().find(t => t.kind === kind);
    if (track) {
      track.enabled = !track.enabled;
      if (kind === 'audio') setMuted(!track.enabled); else setCamOff(!track.enabled);
      return;
    }
    // No track yet (permission/device failed at join): try to acquire it now
    // instead of just flipping the button label.
    try {
      const s = await navigator.mediaDevices.getUserMedia(kind === 'audio' ? { audio: true } : { video: { width: { ideal: 1280 }, height: { ideal: 720 } } });
      setLocalStream(s);
      setErr('');
    } catch (e: any) {
      setErr(friendly(e, kind === 'audio' ? 'microphone' : 'camera'));
    }
  };

  const stopShare = () => {
    screenRef.current?.getTracks().forEach(t => t.stop());
    screenRef.current = null;
    sharingRef.current = false;
    setSharing(false);
    attachTrackToPcs('video', streamRef.current?.getVideoTracks()[0] || null);
    attachLocalPreview();
  };

  const share = async () => {
    if (sharingRef.current) { stopShare(); return; }
    if (!navigator.mediaDevices || typeof (navigator.mediaDevices as any).getDisplayMedia !== 'function') {
      setErr('Screen sharing is not supported in this browser. Try Chrome or Edge on a computer, or a recent desktop browser.');
      return;
    }
    try {
      const s = await (navigator.mediaDevices as any).getDisplayMedia({ video: true, audio: false });
      const track = s.getVideoTracks()[0];
      if (!track) { setErr('No screen was selected to share. Tap "Share screen" and choose a screen or window.'); return; }
      screenRef.current = s;
      sharingRef.current = true;
      setSharing(true);
      setErr('');
      attachTrackToPcs('video', track);
      attachLocalPreview();
      track.onended = () => stopShare();
    } catch (e: any) {
      sharingRef.current = false;
      setSharing(false);
      setErr(e?.name === 'NotAllowedError'
        ? 'Screen share was cancelled or blocked. Tap "Share screen" and choose a screen or window to share; if no picker appears, allow screen sharing in your browser site settings.'
        : 'Could not start screen sharing in this browser. Try Chrome or Edge on a computer.');
    }
  };

  const copyInvite = async () => {
    try { await navigator.clipboard.writeText(invite); setCopied(true); }
    catch { setErr('Copy failed — select the invite link above and copy it manually.'); }
  };

  useEffect(() => { if (roomParam) setRoom(roomParam); }, [roomParam]);
  // The local <video> only mounts after joining, so attach the preview then
  // (attaching before join left the local tile black).
  useEffect(() => { if (joined) attachLocalPreview(); }, [joined, sharing]);
  useEffect(() => () => {
    pcs.current.forEach(pc => pc.close());
    streamRef.current?.getTracks().forEach(t => t.stop());
    screenRef.current?.getTracks().forEach(t => t.stop());
    if (chanRef.current) { try { supabase.removeChannel(chanRef.current); } catch {} }
  }, []);

  const btn = { padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer', fontWeight: 700 } as React.CSSProperties;
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24, color: 'inherit' }}>
      <h1 style={{ fontSize: 36, marginBottom: 6 }}>FideSpace</h1>
      <p style={{ opacity: 0.85 }}>Your own FideTV meeting space. Display name only — no account needed. Create a room and share the invite link.</p>
      {err && <p style={{ color: '#f87171' }} role="alert">{err}</p>}
      {!joined ? (
        <div style={{ display: 'grid', gap: 12, maxWidth: 460, marginTop: 24 }}>
          <input aria-label="Display name" placeholder="Your display name" value={name} onChange={e => setName(e.target.value)} style={{ padding: 12, borderRadius: 10 }} />
          <button style={{ ...btn, background: '#e11d48', color: '#fff' }} onClick={create}>Create new room</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <input aria-label="Room code" placeholder="Room code" value={room} onChange={e => setRoom(e.target.value.trim())} style={{ flex: 1, padding: 12, borderRadius: 10 }} />
            <button style={btn} onClick={() => room && join(room)}>Join room</button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '16px 0' }}>
            <strong>Room: {room}</strong>
            <input readOnly value={invite} aria-label="Invite link" style={{ flex: 1, minWidth: 240, padding: 10, borderRadius: 8 }} />
            <button style={btn} onClick={copyInvite}>{copied ? 'Copied!' : 'Copy invite link'}</button>
          </div>
          <p style={{ opacity: 0.85 }}>{status}{status ? ' · ' : ''}{peers.length + 1} participant{peers.length === 0 ? '' : 's'} in this room</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14 }}>
            <figure style={{ margin: 0 }}>
              <video ref={localRef} autoPlay playsInline muted style={{ width: '100%', aspectRatio: '16/9', background: '#000', borderRadius: 14, objectFit: 'cover' }} />
              <figcaption>{name} (you){muted ? ' · muted' : ''}{camOff && !sharing ? ' · camera off' : ''}{sharing ? ' · sharing screen' : ''}</figcaption>
            </figure>
            {peers.map(p => (
              <figure key={p.id} style={{ margin: 0 }}>
                <video autoPlay playsInline ref={el => { if (el && p.stream && el.srcObject !== p.stream) el.srcObject = p.stream; }} style={{ width: '100%', aspectRatio: '16/9', background: '#000', borderRadius: 14, objectFit: 'cover' }} />
                <figcaption>{p.name}{p.state && p.state !== 'connected' ? ` · ${p.state}` : ''}</figcaption>
              </figure>
            ))}
          </div>
          {peers.length === 0 && <p style={{ opacity: 0.8 }}>Waiting for others to join with your invite link…</p>}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            <button style={btn} onClick={() => toggle('audio')}>{muted ? 'Unmute' : 'Mute'}</button>
            <button style={btn} onClick={() => toggle('video')}>{camOff ? 'Camera on' : 'Camera off'}</button>
            <button style={btn} onClick={share}>{sharing ? 'Stop sharing' : 'Share screen'}</button>
            <button style={{ ...btn, background: '#dc2626', color: '#fff' }} onClick={leave}>Leave</button>
          </div>
        </div>
      )}
    </div>
  );
}
