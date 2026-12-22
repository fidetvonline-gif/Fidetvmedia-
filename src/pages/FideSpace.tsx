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
type Source = { id: string; url: string; title: string; addedBy: string };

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

// Work out how an external source URL should be shown in a tile.
const sourceKind = (url: string): { kind: 'youtube' | 'vimeo' | 'video' | 'iframe'; embed: string } => {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtu.be' || host === 'youtube-nocookie.com') {
      let id = '';
      if (host === 'youtu.be') id = u.pathname.slice(1);
      else if (u.pathname.startsWith('/shorts/') || u.pathname.startsWith('/live/') || u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2] || '';
      else id = u.searchParams.get('v') || '';
      if (id) return { kind: 'youtube', embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = u.pathname.split('/').filter(Boolean).pop() || '';
      if (/^\d+$/.test(id)) return { kind: 'vimeo', embed: `https://player.vimeo.com/video/${id}?autoplay=1` };
    }
    if (/\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u.pathname + u.search)) return { kind: 'video', embed: url };
    return { kind: 'iframe', embed: url };
  } catch {
    return { kind: 'iframe', embed: url };
  }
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
  // Sources, pinning, speaker, full screen, lobby preview, camera choice.
  const [sources, setSources] = useState<Source[]>([]);
  const [showSourcePanel, setShowSourcePanel] = useState(false);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceTitle, setSourceTitle] = useState('');
  const [pinnedKey, setPinnedKey] = useState<string | null>(null);
  const [followSpeaker, setFollowSpeaker] = useState(false);
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [previewOn, setPreviewOn] = useState(false);
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [cameraId, setCameraId] = useState('');

  const localRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLVideoElement | null>(null);
  const previewStreamRef = useRef<MediaStream | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const screenRef = useRef<MediaStream | null>(null);
  const pcs = useRef(new Map<string, RTCPeerConnection>());
  const chanRef = useRef<any>(null);
  const joinedRef = useRef(false);
  const sharingRef = useRef(false);
  const sourcesRef = useRef<Source[]>([]);
  const peersRef = useRef<Peer[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analysersRef = useRef(new Map<string, AnalyserNode>());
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
  const acquiringRef = useRef(false);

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
    analysersRef.current.delete('peer-' + id);
    setPeers(prev => prev.filter(p => p.id !== id));
  };

  const currentVideoTrack = () =>
    screenRef.current?.getVideoTracks()[0] || streamRef.current?.getVideoTracks()[0] || null;

  const attachLocalPreview = () => {
    const next = screenRef.current || streamRef.current;
    if (localRef.current && localRef.current.srcObject !== next) localRef.current.srcObject = next;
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

  const refreshCameras = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      setCameras(devices.filter(d => d.kind === 'videoinput'));
    } catch {}
  };

  const setLocalStream = (s: MediaStream) => {
    if (!streamRef.current) streamRef.current = new MediaStream();
    s.getTracks().forEach(track => {
      const replaced = streamRef.current!.getTracks().filter(t => t.kind === track.kind);
      // Switching device must not silently turn a muted/off track back on.
      if (replaced.length && replaced.every(t => !t.enabled)) track.enabled = false;
      replaced.forEach(t => { t.stop(); streamRef.current!.removeTrack(t); });
      streamRef.current!.addTrack(track);
      track.onended = () => {
        if (track.kind === 'video') { setCamOff(true); setErr('Your camera stopped (it may have been unplugged or taken by another app). Tap "Camera on" to try again.'); }
        else { setMuted(true); setErr('Your microphone stopped. Tap "Unmute" to try again.'); }
      };
      if (track.kind === 'audio') { setMuted(!track.enabled); attachTrackToPcs('audio', track); }
      if (track.kind === 'video') {
        setCamOff(!track.enabled);
        const devId = track.getSettings?.().deviceId;
        if (devId) setCameraId(devId);
        if (!sharingRef.current) attachTrackToPcs('video', track);
      }
    });
    attachLocalPreview();
    refreshCameras();
  };

  // Switch to another camera feed on this device (front/back/external).
  const switchCamera = async (deviceId: string) => {
    if (!deviceId || acquiringRef.current) return;
    acquiringRef.current = true;
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      if (!joinedRef.current) { s.getTracks().forEach(t => t.stop()); return; }
      setLocalStream(s); // replaces track on every peer connection too
      setCameraId(deviceId);
      const label = cameras.find(c => c.deviceId === deviceId)?.label || s.getVideoTracks()[0]?.label || 'selected camera';
      setStatus(sharingRef.current
        ? `Camera switched to ${label} — it will show when you stop sharing your screen.`
        : `Camera switched to ${label}.`);
      setErr('');
    } catch (e: any) {
      setErr(friendly(e, 'camera'));
    } finally { acquiringRef.current = false; }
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

  // ---- External sources shared with the whole room ----
  const applySources = (list: Source[]) => {
    sourcesRef.current = list;
    setSources(list);
  };
  const addSourceLocal = (src: Source) => {
    if (sourcesRef.current.some(s => s.id === src.id)) return;
    applySources([...sourcesRef.current, src]);
  };
  const addSource = () => {
    const url = sourceUrl.trim();
    if (!url) { setErr('Paste a source link first — a YouTube/Vimeo link, a direct video file, or any https page.'); return; }
    let parsed: URL;
    try { parsed = new URL(url); } catch { setErr('That link does not look complete. Paste the full https link and try again.'); return; }
    if (parsed.protocol !== 'https:') { setErr('For safety, sources must start with https:// — paste a secure link and try again.'); return; }
    const src: Source = {
      id: Math.random().toString(36).slice(2, 10),
      url,
      title: sourceTitle.trim() || parsed.hostname.replace(/^www\./, ''),
      addedBy: name.trim() || 'Guest',
    };
    addSourceLocal(src);
    send('source', { source: src });
    setPinnedKey('source-' + src.id);
    setSourceUrl('');
    setSourceTitle('');
    setShowSourcePanel(false);
    setErr('');
  };
  const removeSource = (id: string) => {
    applySources(sourcesRef.current.filter(s => s.id !== id));
    send('source-remove', { id });
    setPinnedKey(prev => (prev === 'source-' + id ? null : prev));
  };

  const stopPreview = () => {
    previewStreamRef.current?.getTracks().forEach(t => t.stop());
    previewStreamRef.current = null;
    setPreviewOn(false);
  };
  const togglePreview = async () => {
    if (previewOn) { stopPreview(); return; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 } } });
      previewStreamRef.current = s;
      setPreviewOn(true);
      setErr('');
      refreshCameras();
    } catch (e: any) {
      setErr(friendly(e, 'camera'));
    }
  };

  const join = (r: string) => {
    if (!name.trim()) { setErr('Enter a display name first.'); return; }
    if (joinedRef.current) return;
    stopPreview();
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
        if (payload.from && payload.from !== myId.current) {
          makePc(payload.from, payload.name);
          // Bring late joiners up to date with the room's sources.
          if (sourcesRef.current.length) send('source-sync', { to: payload.from, sources: sourcesRef.current });
        }
      });
      ch.on('broadcast', { event: 'source' }, ({ payload }: any) => {
        if (payload.source?.id && payload.source?.url) addSourceLocal(payload.source);
      });
      ch.on('broadcast', { event: 'source-remove' }, ({ payload }: any) => {
        if (payload.id) {
          applySources(sourcesRef.current.filter(s => s.id !== payload.id));
          setPinnedKey(prev => (prev === 'source-' + payload.id ? null : prev));
        }
      });
      ch.on('broadcast', { event: 'source-sync' }, ({ payload }: any) => {
        if (payload.to !== myId.current || !Array.isArray(payload.sources)) return;
        payload.sources.forEach((s: Source) => { if (s?.id && s?.url) addSourceLocal(s); });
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
    analysersRef.current.clear();
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    applySources([]);
    setPinnedKey(null);
    setSpeakingKey(null);
    setPeers([]);
    setJoined(false);
    setStatus('');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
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
    // instead of just flipping the button label. Guard against double-taps
    // starting two getUserMedia calls that fight over the device.
    if (acquiringRef.current) return;
    acquiringRef.current = true;
    try {
      const s = await navigator.mediaDevices.getUserMedia(kind === 'audio' ? { audio: true } : { video: { width: { ideal: 1280 }, height: { ideal: 720 } } });
      if (!joinedRef.current) { s.getTracks().forEach(t => t.stop()); return; }
      setLocalStream(s);
      setErr('');
    } catch (e: any) {
      setErr(friendly(e, kind === 'audio' ? 'microphone' : 'camera'));
    } finally { acquiringRef.current = false; }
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

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stageRef.current?.requestFullscreen();
    } catch {
      setErr('Full screen is not available in this browser right now. You can still use the stage below.');
    }
  };

  useEffect(() => { if (roomParam) setRoom(roomParam); }, [roomParam]);
  useEffect(() => { peersRef.current = peers; }, [peers]);
  // The local <video> only mounts after joining / moving to the stage, so
  // attach the preview then (attaching earlier left the local tile black).
  useEffect(() => { if (joined) attachLocalPreview(); });
  useEffect(() => {
    if (previewOn && previewRef.current) previewRef.current.srcObject = previewStreamRef.current;
  }, [previewOn]);
  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    const onDevices = () => refreshCameras();
    navigator.mediaDevices?.addEventListener?.('devicechange', onDevices);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      navigator.mediaDevices?.removeEventListener?.('devicechange', onDevices);
    };
  }, []);
  // Active-speaker detection: light WebAudio level checks on each audio
  // track we can hear (plus our own mic). Purely cosmetic highlighting.
  useEffect(() => {
    if (!joined) return;
    const timer = setInterval(() => {
      try {
        if (!audioCtxRef.current) {
          const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
          if (!AC) return;
          audioCtxRef.current = new AC();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        const level = (key: string, stream?: MediaStream | null) => {
          if (!stream || !stream.getAudioTracks().length) return 0;
          let analyser = analysersRef.current.get(key);
          if (!analyser) {
            analyser = ctx.createAnalyser();
            analyser.fftSize = 512;
            try { ctx.createMediaStreamSource(stream).connect(analyser); } catch { return 0; }
            analysersRef.current.set(key, analyser);
          }
          const data = new Uint8Array(analyser.fftSize);
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) { const v = (data[i] - 128) / 128; sum += v * v; }
          return Math.sqrt(sum / data.length);
        };
        let bestKey: string | null = null;
        let best = 0.04;
        const localLevel = muted ? 0 : level('local', streamRef.current);
        if (localLevel > best) { best = localLevel; bestKey = 'local'; }
        peersRef.current.forEach(p => {
          const l = level('peer-' + p.id, p.stream);
          if (l > best) { best = l; bestKey = 'peer-' + p.id; }
        });
        setSpeakingKey(prev => (prev === bestKey ? prev : bestKey));
      } catch {}
    }, 350);
    return () => clearInterval(timer);
  }, [joined, muted]);
  useEffect(() => () => {
    audioCtxRef.current?.close().catch(() => {});
    pcs.current.forEach(pc => pc.close());
    streamRef.current?.getTracks().forEach(t => t.stop());
    screenRef.current?.getTracks().forEach(t => t.stop());
    previewStreamRef.current?.getTracks().forEach(t => t.stop());
    if (chanRef.current) { try { supabase.removeChannel(chanRef.current); } catch {} }
  }, []);

  // ---- Tiles: stage + filmstrip ----
  type Tile = { key: string; label: string; peer?: Peer; source?: Source };
  const tiles: Tile[] = [
    { key: 'welcome', label: 'Welcome screen' },
    ...sources.map(s => ({ key: 'source-' + s.id, label: s.title, source: s })),
    { key: 'local', label: `${name} (you)` },
    ...peers.map(p => ({ key: 'peer-' + p.id, label: p.name, peer: p })),
  ];
  const alone = peers.length === 0 && sources.length === 0;
  const stageKey =
    (pinnedKey && tiles.some(t => t.key === pinnedKey) ? pinnedKey : null) ||
    (followSpeaker && speakingKey && tiles.some(t => t.key === speakingKey) ? speakingKey : null) ||
    (alone ? (camOff && !sharing ? 'welcome' : 'local') : tiles.find(t => t.key !== 'welcome')?.key || 'welcome');
  const stageTile = tiles.find(t => t.key === stageKey) || tiles[0];
  const filmTiles = tiles.filter(t => t.key !== stageKey);

  const btn = { padding: '10px 16px', borderRadius: 10, border: 0, cursor: 'pointer', fontWeight: 700 } as React.CSSProperties;
  const smallBtn = { ...btn, padding: '6px 10px', fontSize: 13 } as React.CSSProperties;

  const renderTile = (tile: Tile, big: boolean) => {
    const speaking = speakingKey === tile.key;
    const frame: React.CSSProperties = {
      width: '100%', height: big ? '100%' : undefined, aspectRatio: big ? undefined : '16/9',
      minHeight: big ? 0 : undefined, flex: big ? 1 : undefined,
      background: '#000', borderRadius: 14,
      objectFit: 'cover', display: 'block',
      outline: speaking ? '3px solid #22c55e' : 'none', outlineOffset: -3,
    };
    let body: React.ReactNode;
    if (tile.key === 'welcome') {
      body = (
        <div style={{ ...frame, background: '#111827', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center', padding: 16, boxSizing: 'border-box' }}>
          <div style={{ fontSize: big ? 'clamp(22px, 4.5vw, 38px)' : 16, fontWeight: 800 }}>Welcome to FideSpace</div>
          <div style={{ opacity: 0.85, fontSize: big ? 17 : 13 }}>
            {alone ? 'Share your invite link — your guests will appear here.' : 'FideTV meeting space · display name only, no account needed.'}
          </div>
          <div style={{ color: '#fb7185', fontWeight: 700, fontSize: big ? 15 : 12 }}>fidetv.online/fidespace</div>
        </div>
      );
    } else if (tile.source) {
      const { kind, embed } = sourceKind(tile.source.url);
      body = kind === 'video' ? (
        <video src={embed} autoPlay playsInline controls style={frame} />
      ) : (
        <iframe
          src={embed}
          title={tile.source.title}
          style={{ ...frame, border: 0 }}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      );
    } else if (tile.key === 'local') {
      body = <video ref={localRef} autoPlay playsInline muted style={frame} />;
    } else if (tile.peer) {
      const p = tile.peer;
      body = (
        <video
          autoPlay
          playsInline
          ref={el => { if (el && p.stream && el.srcObject !== p.stream) el.srcObject = p.stream; }}
          style={frame}
        />
      );
    }
    const caption =
      tile.key === 'local'
        ? `${name} (you)${muted ? ' · muted' : ''}${camOff && !sharing ? ' · camera off' : ''}${sharing ? ' · sharing screen' : ''}`
        : tile.peer
          ? `${tile.peer.name}${tile.peer.state && tile.peer.state !== 'connected' ? ` · ${tile.peer.state}` : ''}`
          : tile.source
            ? `${tile.source.title} · added by ${tile.source.addedBy}`
            : 'Welcome screen';
    return (
      <figure key={tile.key} style={big
        ? { margin: 0, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }
        : { margin: 0, flex: '0 0 172px', width: 172 }}>
        {body}
        <figcaption style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginTop: 6 }}>
          <span>{caption}{speaking ? ' · speaking' : ''}</span>
          <button
            style={smallBtn}
            onClick={() => setPinnedKey(pinnedKey === tile.key ? null : tile.key)}
            aria-label={(pinnedKey === tile.key ? 'Unpin ' : 'Pin ') + tile.label}
          >
            {pinnedKey === tile.key ? 'Unpin' : 'Pin'}
          </button>
          {stageKey !== tile.key && (
            <button style={smallBtn} onClick={() => setPinnedKey(tile.key)} aria-label={'Show ' + tile.label + ' on stage'}>
              Show
            </button>
          )}
          {tile.source && (
            <button style={smallBtn} onClick={() => removeSource(tile.source!.id)} aria-label={'Remove source ' + tile.label}>
              Remove source
            </button>
          )}
        </figcaption>
      </figure>
    );
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: joined ? '10px 16px' : 24, color: 'inherit' }}>
      {!joined && (<>
        <h1 style={{ fontSize: 36, marginBottom: 6 }}>FideSpace</h1>
        <p style={{ opacity: 0.85 }}>Your own FideTV meeting space. Display name only — no account needed. Create a room and share the invite link.</p>
      </>)}
      {err && <p style={{ color: '#f87171' }} role="alert">{err}</p>}
      {!joined ? (
        <div style={{ display: 'grid', gap: 12, maxWidth: 520, marginTop: 24 }}>
          <div style={{ background: '#111827', color: '#fff', borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>Welcome to FideSpace</div>
            <p style={{ opacity: 0.85, margin: '8px 0 0' }}>1. Enter your name · 2. Create a room · 3. Share the invite link. Pin speakers, add sources and go full screen inside.</p>
          </div>
          {previewOn && (
            <video ref={previewRef} autoPlay playsInline muted style={{ width: '100%', height: 'min(36dvh, 56vw)', background: '#000', borderRadius: 14, objectFit: 'cover' }} />
          )}
          <input aria-label="Display name" placeholder="Your display name" value={name} onChange={e => setName(e.target.value)} style={{ padding: 12, borderRadius: 10 }} />
          <button style={btn} onClick={togglePreview}>{previewOn ? 'Turn preview off' : 'Preview my camera'}</button>
          <button style={{ ...btn, background: '#e11d48', color: '#fff' }} onClick={create}>Create new room</button>
          <div style={{ display: 'flex', gap: 8 }}>
            <input aria-label="Room code" placeholder="Room code" value={room} onChange={e => setRoom(e.target.value.trim())} style={{ flex: 1, padding: 12, borderRadius: 10 }} />
            <button style={btn} onClick={() => room && join(room)}>Join room</button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - 150px)', minHeight: 380 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '4px 0 8px', flex: 'none' }}>
            <strong>Room: {room}</strong>
            <input readOnly value={invite} aria-label="Invite link" style={{ flex: 1, minWidth: 240, padding: 10, borderRadius: 8 }} />
            <button style={btn} onClick={copyInvite}>{copied ? 'Copied!' : 'Copy invite link'}</button>
          </div>
          <p style={{ opacity: 0.85, margin: '0 0 8px', fontSize: 14, flex: 'none' }}>{status}{status ? ' · ' : ''}{peers.length + 1} participant{peers.length === 0 ? '' : 's'} in this room{sources.length ? ` · ${sources.length} source${sources.length === 1 ? '' : 's'}` : ''}</p>

          <div ref={stageRef} style={{ background: isFullscreen ? '#000' : 'transparent', padding: isFullscreen ? 16 : 0, boxSizing: 'border-box', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', height: isFullscreen ? '100%' : undefined }}>
            <div style={{ flex: 1, minHeight: 0 }}>{renderTile(stageTile, true)}</div>
            {filmTiles.length > 0 && (
              <div style={{ display: 'flex', gap: 10, marginTop: 10, overflowX: 'auto', overflowY: 'hidden', flex: 'none', paddingBottom: 4 }}>
                {filmTiles.map(t => renderTile(t, false))}
              </div>
            )}
          </div>
          {alone && <p style={{ opacity: 0.8, margin: '6px 0 0', fontSize: 14, flex: 'none' }}>Waiting for others to join with your invite link…</p>}

          {showSourcePanel && (
            <div style={{ display: 'grid', gap: 8, maxWidth: 560, marginTop: 10, padding: 14, maxHeight: '38dvh', overflowY: 'auto', flex: 'none', border: '1px solid rgba(128,128,128,0.4)', borderRadius: 12 }}>
              <strong>Add a source for everyone in this room</strong>
              <span style={{ opacity: 0.85, fontSize: 14 }}>Paste a YouTube or Vimeo link, a direct video file (.mp4/.webm), or any https page — it appears as a tile for all participants.</span>
              <input aria-label="Source link" placeholder="https://…" value={sourceUrl} onChange={e => setSourceUrl(e.target.value)} style={{ padding: 11, borderRadius: 10 }} />
              <input aria-label="Source title" placeholder="Title (optional)" value={sourceTitle} onChange={e => setSourceTitle(e.target.value)} style={{ padding: 11, borderRadius: 10 }} />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button style={{ ...btn, background: '#e11d48', color: '#fff' }} onClick={addSource}>Add source</button>
                <button style={btn} onClick={() => setShowSourcePanel(false)}>Cancel</button>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10, padding: '8px 0', flex: 'none' }}>
            <button style={btn} onClick={() => toggle('audio')}>{muted ? 'Unmute' : 'Mute'}</button>
            <button style={btn} onClick={() => toggle('video')}>{camOff ? 'Camera on' : 'Camera off'}</button>
            {cameras.length > 1 && (
              <select aria-label="Choose camera" value={cameraId} onChange={e => switchCamera(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, fontWeight: 700 }}>
                <option value="">Choose camera…</option>
                {cameras.map((c, i) => (
                  <option key={c.deviceId || i} value={c.deviceId}>{c.label || `Camera ${i + 1}`}</option>
                ))}
              </select>
            )}
            <button style={btn} onClick={share}>{sharing ? 'Stop sharing' : 'Share screen'}</button>
            <button style={btn} onClick={() => setShowSourcePanel(v => !v)}>Add source</button>
            <button style={btn} onClick={() => setPinnedKey(pinnedKey === 'welcome' ? null : 'welcome')}>
              {pinnedKey === 'welcome' ? 'Hide welcome' : 'Welcome screen'}
            </button>
            <button style={btn} onClick={() => setFollowSpeaker(v => !v)} aria-pressed={followSpeaker}>
              {followSpeaker ? 'Following speaker ✓' : 'Follow speaker'}
            </button>
            <button style={btn} onClick={toggleFullscreen}>{isFullscreen ? 'Exit full screen' : 'Full screen'}</button>
            <button style={{ ...btn, background: '#dc2626', color: '#fff' }} onClick={leave}>Leave</button>
          </div>
        </div>
      )}
    </div>
  );
}
