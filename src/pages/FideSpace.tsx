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
  const [joinMuted, setJoinMuted] = useState(true);
  const [joinCamOff, setJoinCamOff] = useState(true);
  const [chat,setChat]=useState<{from:string;text:string;at:number}[]>([]);
  const [chatText,setChatText]=useState('');
  const [showChat,setShowChat]=useState(false);
  const [showPeople,setShowPeople]=useState(false);
  const [reactions,setReactions]=useState<{id:string;emoji:string;left:number}[]>([]);
  const [handRaised,setHandRaised]=useState(false); const [hands,setHands]=useState<Record<string,string>>({});
  const [showMore,setShowMore]=useState(false); const [panel,setPanel]=useState<'poll'|'board'|'host'|'breakout'|'schedule'|''>('');
  const [pollQ,setPollQ]=useState(''); const [pollOpts,setPollOpts]=useState('Yes, No'); const [poll,setPoll]=useState<any>(null); const [myVote,setMyVote]=useState(-1);
  const [waitingRoom,setWaitingRoom]=useState(false); const [waiting,setWaiting]=useState<any[]>([]); const [inWaiting,setInWaiting]=useState(false); const [isHost,setIsHost]=useState(false);
  const [captionsOn,setCaptionsOn]=useState(false); const [caption,setCaption]=useState(''); const [blurBg,setBlurBg]=useState(false);
  const [noiseSupp,setNoiseSupp]=useState(true); const [recording,setRecording]=useState(false); const [elapsed,setElapsed]=useState(0);
  const [peopleSearch,setPeopleSearch]=useState(''); const [unreadChat,setUnreadChat]=useState(0); const [schedRoom]=useState(()=>Math.random().toString(36).slice(2,8)); const strokesRef=useRef<any[]>([]); const waitingIdsRef=useRef(new Set<string>()); const showChatRef=useRef(false); const [schedTitle,setSchedTitle]=useState('FideSpace meeting'); const [schedWhen,setSchedWhen]=useState('');
  const boardRef=useRef<HTMLCanvasElement|null>(null); const drawingRef=useRef(false); const lastPtRef=useRef<any>(null);
  const recogRef=useRef<any>(null); const recorderRef=useRef<any>(null); const recChunksRef=useRef<Blob[]>([]);
  const waitingRef=useRef(false); const isHostRef=useRef(false);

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
  const joinPrefsRef = useRef({ muted: false, camOff: false });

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
      if (!replaced.length && ((track.kind === 'audio' && joinPrefsRef.current.muted) || (track.kind === 'video' && joinPrefsRef.current.camOff))) track.enabled = false;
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
      const s = await navigator.mediaDevices.getUserMedia({ video, audio: { noiseSuppression: true, echoCancellation: true, autoGainControl: true } });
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
    openPanel('');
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
    joinPrefsRef.current = { muted: joinMuted, camOff: joinCamOff };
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
          if(!(isHostRef.current&&waitingRef.current&&waitingIdsRef.current.has(key))) makePc(key, meta.name || 'Guest');
        });
        presenceIds.current.forEach(key => { if (!now.has(key)) removePeer(key); });
        presenceIds.current = now;
      });
      ch.on('broadcast', { event: 'hello' }, ({ payload }: any) => {
        if (payload.from && payload.from !== myId.current) {
          if(isHostRef.current&&waitingRef.current){waitingIdsRef.current.add(payload.from);setWaiting(prev=>prev.some(w=>w.id===payload.from)?prev:[...prev,{id:payload.from,name:payload.name||'Guest'}]);send('waiting',{to:payload.from});return;}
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
      ch.on('broadcast',{event:'chat'},({payload}:any)=>{if(payload.text){setChat(prev=>[...prev.slice(-99),{from:payload.name||'Guest',text:String(payload.text).slice(0,500),at:Date.now()}]);if(!showChatRef.current)setUnreadChat(u=>u+1);}});
      ch.on('broadcast',{event:'reaction'},({payload}:any)=>{const id=Math.random().toString(36).slice(2);setReactions(prev=>[...prev,{id,emoji:payload.emoji||'❤️',left:10+Math.random()*80}]);setTimeout(()=>setReactions(prev=>prev.filter(r=>r.id!==id)),3500);});
      ch.on('broadcast',{event:'hand'},({payload}:any)=>{setHands(prev=>{const n={...prev}; if(payload.raised)n[payload.from]=payload.name||'Guest'; else delete n[payload.from]; return n;});});
      ch.on('broadcast',{event:'poll'},({payload}:any)=>{if(payload.poll){setPoll(payload.poll);setMyVote(-1);openPanel('poll');}});
      ch.on('broadcast',{event:'poll-vote'},({payload}:any)=>{setPoll((prev:any)=>{if(!prev||prev.id!==payload.pollId)return prev;const votes=[...prev.votes];votes[payload.choice]=(votes[payload.choice]||0)+1;return {...prev,votes};});});
      ch.on('broadcast',{event:'board'},({payload}:any)=>{strokesRef.current.push(payload);drawStroke(payload.x1,payload.y1,payload.x2,payload.y2,false);});
      ch.on('broadcast',{event:'board-clear'},()=>{strokesRef.current=[];const c=boardRef.current;if(c)c.getContext('2d')?.clearRect(0,0,c.width,c.height);});
      ch.on('broadcast',{event:'waiting-room'},({payload}:any)=>{setWaitingRoom(!!payload.on);waitingRef.current=!!payload.on;});
      ch.on('broadcast',{event:'waiting'},({payload}:any)=>{if(payload.to===myId.current)setInWaiting(true);});
      ch.on('broadcast',{event:'admit'},({payload}:any)=>{if(payload.to===myId.current){setInWaiting(false);setStatus('Admitted by host');}});
      ch.on('broadcast',{event:'mute-all'},()=>{const t=streamRef.current?.getAudioTracks()[0];if(t){t.enabled=false;setMuted(true);}setStatus('Host asked everyone to mute');});
      ch.on('broadcast',{event:'remove'},({payload}:any)=>{if(payload.to===myId.current){setErr('The host removed you from this room.');leave();}});
      ch.on('broadcast',{event:'caption'},({payload}:any)=>{if(payload.text)setCaption((payload.name||'Guest')+': '+String(payload.text).slice(0,200));});
      ch.on('broadcast', { event: 'bye' }, ({ payload }: any) => { if (payload.from) removePeer(payload.from); });
      ch.subscribe((s: string) => {
        if (s === 'SUBSCRIBED') {
          setStatus('Connected');
          ch.track({ name: name.trim(), id: myId.current });
          send('hello', {});
          const q=new URLSearchParams(location.search);const wp=q.get('source');
          if(wp && !sourcesRef.current.some(x=>x.url===wp)){const src={id:Math.random().toString(36).slice(2,10),url:wp,title:q.get('title')||'Watch Party',addedBy:name.trim()||'Guest'};addSourceLocal(src);send('source',{source:src});setPinnedKey('source-'+src.id);}
        } else if (s === 'CHANNEL_ERROR' || s === 'TIMED_OUT' || s === 'CLOSED') {
          setStatus('Connection problem — retrying…');
        }
      });
    }
    acquireInitialMedia();
  };

  const create = () => {setIsHost(true);isHostRef.current=true;join(Math.random().toString(36).slice(2, 8));};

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
    setChat([]); setUnreadChat(0); setPoll(null); setMyVote(-1); setHands({}); setHandRaised(false);
    setElapsed(0); setCaption(''); setInWaiting(false); setWaiting([]); waitingIdsRef.current.clear(); strokesRef.current=[];
    openPanel(''); setShowMore(false);
    if(recording){try{recorderRef.current?.stop();}catch{} setRecording(false);}
    if(captionsOn){const r=recogRef.current;recogRef.current=null;try{r?.stop();}catch{} setCaptionsOn(false);}
    setPinnedKey(null);
    setSpeakingKey(null);
    setPeers([]);
    setJoined(false);
    setStatus('');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    nav('/fidespace');
  };

  const toggle = async (kind: 'audio' | 'video') => {
    joinPrefsRef.current = { muted: false, camOff: false };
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

  const openPanel=(which:'people'|'chat'|'source'|'poll'|'board'|'host'|'breakout'|'schedule'|'')=>{
    setShowPeople(which==='people'); setShowChat(which==='chat'); showChatRef.current=which==='chat';
    if(which==='chat') setUnreadChat(0);
    setShowSourcePanel(which==='source');
    setPanel(['poll','board','host','breakout','schedule'].includes(which)?which as any:'');
    if(which) setShowMore(['poll','board','host','breakout','schedule'].includes(which));
  };
  const anyPanelOpen=showPeople||showChat||showSourcePanel||!!panel;
  const sendChat=()=>{const text=chatText.trim().slice(0,500);if(!text)return;setChat(prev=>[...prev.slice(-99),{from:name.trim()||'You',text,at:Date.now()}]);send('chat',{text});setChatText('');};
  const sendReaction=(emoji:string)=>{const id=Math.random().toString(36).slice(2);setReactions(prev=>[...prev,{id,emoji,left:10+Math.random()*80}]);setTimeout(()=>setReactions(prev=>prev.filter(r=>r.id!==id)),3500);send('reaction',{emoji});};
  const toggleHand=()=>{const v=!handRaised;setHandRaised(v);setHands(prev=>{const n={...prev};if(v)n[myId.current]=name||'You';else delete n[myId.current];return n;});send('hand',{raised:v});};
  const createPoll=()=>{const opts=pollOpts.split(',').map(x=>x.trim()).filter(Boolean).slice(0,6);if(!pollQ.trim()||opts.length<2)return;const pl={id:Math.random().toString(36).slice(2),q:pollQ.trim(),opts,votes:opts.map(()=>0),by:name};setPoll(pl);setMyVote(-1);send('poll',{poll:pl});};
  const vote=(i:number)=>{if(!poll||myVote>=0)return;setMyVote(i);setPoll((prev:any)=>{const votes=[...prev.votes];votes[i]++;return {...prev,votes};});send('poll-vote',{pollId:poll.id,choice:i});};
  const drawStroke=(x1:number,y1:number,x2:number,y2:number,emit=true)=>{if(emit)strokesRef.current.push({x1,y1,x2,y2});const c=boardRef.current;if(!c)return;const ctx=c.getContext('2d');if(!ctx)return;ctx.strokeStyle='#101828';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1*c.width,y1*c.height);ctx.lineTo(x2*c.width,y2*c.height);ctx.stroke();if(emit)send('board',{x1,y1,x2,y2});};
  const boardPos=(e:any)=>{const r=boardRef.current!.getBoundingClientRect();const t=e.touches?e.touches[0]:e;return {x:(t.clientX-r.left)/r.width,y:(t.clientY-r.top)/r.height};};
  const toggleWaiting=()=>{const v=!waitingRoom;setWaitingRoom(v);waitingRef.current=v;send('waiting-room',{on:v});};
  const admit=(id:string)=>{waitingIdsRef.current.delete(id);setWaiting(prev=>prev.filter(w=>w.id!==id));send('admit',{to:id});const w=waiting.find(x=>x.id===id);makePc(id,w?.name||'Guest');};
  const toggleCaptions=()=>{if(captionsOn){const r=recogRef.current;recogRef.current=null;r?.stop();setCaptionsOn(false);setCaption('');return;}const SR=(window as any).SpeechRecognition||(window as any).webkitSpeechRecognition;if(!SR){setErr('Live captions need Chrome/Edge speech recognition on this device.');return;}const r=new SR();r.continuous=true;r.interimResults=true;r.onresult=(ev:any)=>{const res=ev.results[ev.results.length-1];const txt=res[0].transcript;setCaption((name||'You')+': '+txt);if(res.isFinal)send('caption',{text:txt});};r.onerror=()=>setErr('Captions stopped — check mic permission.');r.onend=()=>{if(recogRef.current===r){try{r.start();}catch{}}};r.start();recogRef.current=r;setCaptionsOn(true);};
  const toggleNoise=async()=>{const v=!noiseSupp;setNoiseSupp(v);const t=streamRef.current?.getAudioTracks()[0] as any;try{await t?.applyConstraints({noiseSuppression:v,echoCancellation:true,autoGainControl:true});}catch{setErr('Noise suppression setting not supported on this mic/browser.');}};
  const toggleRecord=async()=>{if(recording){recorderRef.current?.stop();setRecording(false);return;}if(!confirm('Record your own camera/screen locally? Only record with everyone\'s consent. File downloads to your device.'))return;try{const stream=screenRef.current||streamRef.current||await navigator.mediaDevices.getUserMedia({video:true,audio:true});const rec=new MediaRecorder(stream as MediaStream);recChunksRef.current=[];rec.ondataavailable=(e:any)=>e.data.size&&recChunksRef.current.push(e.data);rec.onstop=()=>{const blob=new Blob(recChunksRef.current,{type:rec.mimeType||'video/webm'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='fidespace-recording.webm';a.click();};rec.start();recorderRef.current=rec;setRecording(true);}catch{setErr('Recording not available in this browser.');}};
  const breakoutLink=(n:number)=>location.origin+'/fidespace/'+room+'-breakout-'+n;
  const scheduleLink=()=>location.origin+'/fidespace/'+schedRoom;
  const copyText=async(t:string)=>{try{await navigator.clipboard.writeText(t);setCopied(true);setTimeout(()=>setCopied(false),2000);}catch{setErr('Copy failed: '+t);}};
  const copyInvite = async () => {
    try { await navigator.clipboard.writeText(invite); setCopied(true); setTimeout(()=>setCopied(false),2000); }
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
  useEffect(()=>{const q=new URLSearchParams(location.search);const src=q.get('source');const t=q.get('title');if(src){setSourceUrl(src);if(t)setSourceTitle(t);}},[]);
  useEffect(() => { peersRef.current = peers; }, [peers]);
  useEffect(()=>{if(!joined)return;const t=setInterval(()=>setElapsed(e=>e+1),1000);return ()=>clearInterval(t);},[joined]);
  useEffect(()=>{if(panel==='board'){const c=boardRef.current;if(c){const ctx=c.getContext('2d');ctx?.clearRect(0,0,c.width,c.height);strokesRef.current.forEach(st=>drawStroke(st.x1,st.y1,st.x2,st.y2,false));}}},[panel]);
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
    ...sources.map(s => ({ key: 'source-' + s.id, label: s.title, source: s })),
    { key: 'local', label: `${name} (you)` },
    ...peers.map(p => ({ key: 'peer-' + p.id, label: p.name, peer: p })),
  ];
  const alone = peers.length === 0 && sources.length === 0;
  const stageKey =
    (pinnedKey && tiles.some(t => t.key === pinnedKey) ? pinnedKey : null) ||
    (followSpeaker && speakingKey && tiles.some(t => t.key === speakingKey) ? speakingKey : null) ||
    (sources.length ? 'source-' + sources[sources.length - 1].id : peers.length ? 'peer-' + peers[0].id : 'local');
  const stageTile = tiles.find(t => t.key === stageKey) || tiles[0];
  const filmTiles = tiles.filter(t => t.key !== stageKey);

  // FideSpace design tokens — flat, standard meeting-app palette.
  // Charcoal room, white lobby, FideTV red reserved for the primary
  // action / Leave / mic-or-camera-off. Blue marks an open panel.
  const btn = { flex: 'none', whiteSpace: 'nowrap', minHeight: 44, padding: '9px 14px', borderRadius: 10, border: '1px solid #343B47', background: '#232833', color: '#F2F4F7', cursor: 'pointer', fontWeight: 600, fontSize: 14, lineHeight: 1.25 } as React.CSSProperties;
  const activeBtn = { ...btn, background: '#175CD3', borderColor: '#175CD3', color: '#fff' } as React.CSSProperties;
  const offBtn = { ...btn, background: '#D92D20', borderColor: '#D92D20', color: '#fff' } as React.CSSProperties;
  const smallBtn = { ...btn, minHeight: 34, padding: '5px 10px', fontSize: 13, borderRadius: 8 } as React.CSSProperties;
  const inputStyle = { padding: '11px 12px', borderRadius: 10, border: '1px solid #343B47', background: '#101318', color: '#F2F4F7', fontSize: 16, lineHeight: 1.4, boxSizing: 'border-box' } as React.CSSProperties;
  const lightInput = { ...inputStyle, background: '#fff', border: '1px solid #D0D5DD', color: '#101828' } as React.CSSProperties;
  const lightBtn = { ...btn, background: '#fff', border: '1px solid #D0D5DD', color: '#101828' } as React.CSSProperties;
  const toggleOn = { ...lightBtn, background: '#101828', border: '1px solid #101828', color: '#fff' } as React.CSSProperties;

  const renderTile = (tile: Tile, big: boolean) => {
    const speaking = speakingKey === tile.key;
    const frame: React.CSSProperties = {
      width: '100%', height: big ? '100%' : undefined, aspectRatio: big ? undefined : '16/9',
      minHeight: big ? 0 : undefined, flex: big ? 1 : undefined,
      background: '#000', borderRadius: 12,
      objectFit: 'cover', display: 'block',
      outline: speaking ? '3px solid #32D583' : 'none', outlineOffset: -3,
    };
    let body: React.ReactNode;
    if (tile.source) {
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
      body = (
        <div style={{ position: 'relative', height: big ? '100%' : undefined }}>
          <video ref={localRef} autoPlay playsInline muted style={{...frame,filter:blurBg?'blur(6px) brightness(1.05)':'none'}} />
          {camOff && !sharing && (
            <div style={{ position: 'absolute', inset: 0, background: '#171A21', color: '#F2F4F7', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center', padding: 16, boxSizing: 'border-box' }}>
              <div style={{ width: big ? 84 : 44, height: big ? 84 : 44, borderRadius: '50%', background: '#B42318', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: big ? 34 : 18, fontWeight: 800 }}>{(name.trim()[0] || 'F').toUpperCase()}</div>
              <div style={{ fontWeight: 700, fontSize: big ? 20 : 13 }}>{name} (you)</div>
              {big && <div style={{ opacity: 0.85, fontSize: 15 }}>{alone ? 'Share the invite link above — guests will appear here.' : 'Your camera is off.'}</div>}
            </div>
          )}
        </div>
      );
    } else if (tile.peer) {
      const p = tile.peer;
      body = (
        <div style={{ position: 'relative', height: big ? '100%' : undefined }}>
          <video autoPlay playsInline ref={el => { if (el && p.stream && el.srcObject !== p.stream) el.srcObject = p.stream; }} style={frame} />
          {!p.stream && (
            <div style={{ position: 'absolute', inset: 0, background: '#171A21', color: '#F2F4F7', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, textAlign: 'center', padding: 16, boxSizing: 'border-box' }}>
              <div style={{ width: big ? 84 : 44, height: big ? 84 : 44, borderRadius: '50%', background: '#344054', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: big ? 34 : 18, fontWeight: 800 }}>{(p.name.trim()[0] || 'G').toUpperCase()}</div>
              <div style={{ fontWeight: 700, fontSize: big ? 20 : 13 }}>{p.name}</div>
              {big && <div style={{ opacity: 0.85, fontSize: 15 }}>Connecting…</div>}
            </div>
          )}
        </div>
      );
    }
    const caption =
      tile.key === 'local'
        ? `${name} (you)${muted ? ' · muted' : ''}${camOff && !sharing ? ' · camera off' : ''}${sharing ? ' · sharing screen' : ''}`
        : tile.peer
          ? `${tile.peer.name}${tile.peer.state && tile.peer.state !== 'connected' ? ` · ${tile.peer.state}` : ''}`
          : tile.source
            ? `${tile.source.title} · added by ${tile.source.addedBy}`
            : tile.label;
    return (
      <figure key={tile.key} style={big
        ? { margin: 0, height: '100%', display: 'flex', flexDirection: 'column', minHeight: 0 }
        : { margin: 0, flex: '0 0 152px', width: 152 }}>
        {body}
        <figcaption style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', marginTop: 8, color: '#D0D5DD', fontSize: 13, lineHeight: 1.45, padding: '0 2px' }}>
          <span style={{ flex: '1 1 auto', minWidth: 0 }}>{caption}{speaking ? ' · speaking' : ''}</span>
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
            <a style={{...smallBtn,textDecoration:'none'}} href={tile.source.url} target="_blank" rel="noreferrer">Open original</a>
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
    <div className="fs-root" style={{ maxWidth: 1240, margin: '0 auto', background: joined ? '#111318' : '#F6F7F9', borderRadius: 16, padding: joined ? '12px clamp(10px,3vw,20px) 14px' : 'clamp(20px,5vw,40px) clamp(14px,4vw,32px) 36px', color: joined ? '#F2F4F7' : '#101828', fontFamily: "system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif" }}>
      <style>{'.fs-root button,.fs-root input,.fs-root select{font:inherit}.fs-root button:focus-visible,.fs-root input:focus-visible,.fs-root select:focus-visible{outline:2px solid #2E90FA;outline-offset:2px}.fs-toolbar{scrollbar-width:none}.fs-toolbar::-webkit-scrollbar{display:none}'}</style>
      {!joined && (<>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p style={{ margin: '0 0 6px', fontSize: 13, fontWeight: 700, letterSpacing: 1.2, textTransform: 'uppercase', color: '#B42318' }}>FideTV</p>
          <h1 style={{ fontSize: 'clamp(30px,6vw,38px)', lineHeight: 1.15, margin: '0 0 10px', fontWeight: 700 }}>FideSpace meetings</h1>
          <p style={{ margin: 0, color: '#475467', fontSize: 16, lineHeight: 1.55 }}>Free video meetings in your browser. No account, no install — just your name.</p>
        </div>
      </>)}
      {err && <p style={{ color: joined ? '#F97066' : '#B42318' }} role="alert">{err}</p>}
      {!joined ? (
        <div style={{ display: 'grid', gap: 16, maxWidth: 560, margin: '24px auto 0', background: '#fff', color: '#101828', border: '1px solid #E4E7EC', borderRadius: 16, padding: 'clamp(18px,4vw,26px)' }}>
          <ol style={{ display: 'flex', gap: '6px 18px', flexWrap: 'wrap', fontSize: 13.5, color: '#475467', margin: 0, padding: 0, listStyle: 'none' }}>
            <li><strong style={{ color: '#101828' }}>1.</strong> Your name</li>
            <li><strong style={{ color: '#101828' }}>2.</strong> Check camera &amp; mic</li>
            <li><strong style={{ color: '#101828' }}>3.</strong> Create or join</li>
          </ol>
          {previewOn ? (
            <video ref={previewRef} autoPlay playsInline muted style={{ width: '100%', height: 'min(36dvh, 56vw)', background: '#000', borderRadius: 12, objectFit: 'cover' }} />
          ) : (
            <div style={{ height: 'min(30dvh, 48vw)', minHeight: 150, background: '#171A21', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', padding: 16 }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#344054', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700 }}>{(name.trim()[0] || 'F').toUpperCase()}</div>
              <div style={{ color: '#D0D5DD', fontSize: 14 }}>Camera preview is optional.</div>
            </div>
          )}
          <input aria-label="Display name" placeholder="Your display name" value={name} onChange={e => setName(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')create();}} style={lightInput} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 8 }}>
            <button style={previewOn ? toggleOn : lightBtn} onClick={togglePreview} aria-pressed={previewOn}>{previewOn ? 'Preview on' : 'Preview camera'}</button>
            <button style={joinMuted ? toggleOn : lightBtn} onClick={() => setJoinMuted(v => !v)} aria-pressed={joinMuted}>{joinMuted ? 'Join muted' : 'Join with mic on'}</button>
            <button style={joinCamOff ? toggleOn : lightBtn} onClick={() => setJoinCamOff(v => !v)} aria-pressed={joinCamOff}>{joinCamOff ? 'Join camera off' : 'Join with camera on'}</button>
          </div>
          <button style={{ ...btn, background: '#D92D20', borderColor: '#D92D20', color: '#fff', minHeight: 50, fontSize: 16 }} onClick={create}>Create new room</button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#98A2B3', fontSize: 13 }}><span style={{ flex: 1, borderTop: '1px solid #EAECF0' }} />or join with a room code<span style={{ flex: 1, borderTop: '1px solid #EAECF0' }} /></div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input aria-label="Room code" placeholder="Room code" value={room} onChange={e => setRoom(e.target.value.trim())} style={{ ...lightInput, flex: '1 1 180px', minWidth: 0 }} />
            <button style={lightBtn} onClick={() => room ? join(room) : setErr('Enter a room code, or tap Create new room.')}>Join room</button>
          </div>
          <p style={{ color: '#667085', margin: 0, fontSize: 13.5, lineHeight: 1.6 }}>Inside the room: screen sharing, chat, polls, whiteboard and host controls.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - 150px)', minHeight: 380, position: 'relative' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', margin: '2px 0 6px', flex: 'none' }}>
            <strong style={{ fontSize: 15 }}>Room {room}</strong>
            <input readOnly value={invite} aria-label="Invite link" style={{ ...inputStyle, flex: '1 1 160px', minWidth: 0, padding: '9px 12px', fontSize: 14, color: '#98A2B3' }} />
            <button style={btn} onClick={copyInvite}>{copied ? 'Copied' : 'Copy invite link'}</button>
          </div>
          <p style={{ color: '#98A2B3', margin: '0 0 10px', fontSize: 13.5, flex: 'none' }}><span aria-hidden="true" style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: status === 'Connected' ? '#32D583' : '#FDB022', marginRight: 7 }} />{status}{status ? ' · ' : ''}{peers.length + 1} participant{peers.length === 0 ? '' : 's'}{sources.length ? ` · ${sources.length} source${sources.length === 1 ? '' : 's'}` : ''}</p>

          <div ref={stageRef} style={{ background: isFullscreen ? '#000' : 'transparent', padding: isFullscreen ? 16 : 0, boxSizing: 'border-box', flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', height: isFullscreen ? '100%' : undefined }}>
            <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
              {renderTile(stageTile, true)}
              {isFullscreen && (
                <button style={{ ...btn, position: 'absolute', top: 12, right: 12, zIndex: 5 }} onClick={toggleFullscreen}>Exit full screen ✕</button>
              )}
            </div>
            {filmTiles.length > 0 && (
              <div style={{ display: 'flex', gap: 10, marginTop: 10, overflowX: 'auto', overflowY: 'hidden', flex: 'none', paddingBottom: 4 }}>
                {filmTiles.map(t => renderTile(t, false))}
              </div>
            )}
          </div>
          {alone && <p style={{ color: '#98A2B3', margin: '8px 0 0', fontSize: 13.5, flex: 'none' }}>Waiting for others to join…</p>}

          <style>{'@keyframes fs-rise{from{transform:translateY(0);opacity:1}to{transform:translateY(-46dvh);opacity:0}}'}</style>{reactions.map(r=><div key={r.id} style={{position:'fixed',bottom:110,left:r.left+'%',fontSize:42,zIndex:50,pointerEvents:'none',animation:'fs-rise 3.4s ease-out forwards'}}>{r.emoji}</div>)}
          {anyPanelOpen && <div role="dialog" aria-label="Meeting panel" style={{position:'absolute',top:64,right:8,bottom:86,width:'min(380px,calc(100% - 16px))',zIndex:30,overflowY:'auto',borderRadius:16,boxShadow:'0 16px 40px rgba(0,0,0,0.45)'}}><button style={{...smallBtn,position:'sticky',top:8,float:'right',margin:8,zIndex:2}} onClick={()=>openPanel('')} aria-label="Close panel">Close</button>
          {showPeople && <div style={{marginTop:0,padding:18,borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55}}><strong>Participants ({peers.length+1})</strong> <span style={{color:'#98A2B3'}}>· {String(Math.floor(elapsed/60)).padStart(2,'0')}:{String(elapsed%60).padStart(2,'0')}</span><input aria-label="Search participants" placeholder="Search participants…" value={peopleSearch} onChange={e=>setPeopleSearch(e.target.value)} style={{...inputStyle,display:'block',margin:'8px 0',width:'100%',boxSizing:'border-box'}}/><div>{name} (you){isHost?' · host':''}{handRaised?' · hand raised':''}</div>{peers.filter(p=>p.name.toLowerCase().includes(peopleSearch.toLowerCase())).map(p=><div key={p.id} style={{display:'flex',gap:8,alignItems:'center'}}><span>{p.name} · {p.state||'connected'}{hands[p.id]?' · hand raised':''}</span>{isHost&&<button style={smallBtn} onClick={()=>{send('remove',{to:p.id});removePeer(p.id);}}>Remove</button>}</div>)}{Object.keys(hands).length>0&&<div style={{marginTop:8}}>Hands raised: {Object.values(hands).join(', ')}</div>}</div>}
          {showChat && <div style={{flex:'none',marginTop:10,padding:18,borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,minHeight:260,display:'flex',flexDirection:'column'}}><strong>Room chat</strong><div style={{overflowY:'auto',flex:1,margin:'8px 0'}}>{chat.length?chat.map((m,i)=><div key={i} style={{padding:'6px 0',borderBottom:'1px solid #232833',overflowWrap:'anywhere'}}><b>{m.from}</b><br/>{m.text}</div>):<span style={{opacity:.7}}>No messages yet. Say hello.</span>}</div><div style={{display:'flex',gap:8}}><input aria-label="Chat message" value={chatText} onChange={e=>setChatText(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')sendChat();}} placeholder="Message everyone…" style={{...inputStyle,flex:1}}/><button style={btn} onClick={sendChat}>Send</button></div></div>}
          {showSourcePanel && (
            <div style={{ display: 'grid', gap: 8, padding: 18, border: '1px solid #2A2F3A', borderRadius: 16, background: '#171A21', color: '#F2F4F7', lineHeight: 1.55 }}>
              <strong>Add a source for everyone in this room</strong>
              <span style={{ opacity: 0.85, fontSize: 14 }}>Paste a YouTube or Vimeo link, a direct video file (.mp4/.webm), or any https page — it appears as a tile for all participants.</span>
              <input aria-label="Source link" placeholder="https://…" value={sourceUrl} onChange={e => setSourceUrl(e.target.value)} style={{ ...inputStyle, padding: 11 }} />
              <input aria-label="Source title" placeholder="Title (optional)" value={sourceTitle} onChange={e => setSourceTitle(e.target.value)} style={{ ...inputStyle, padding: 11 }} />
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <button style={{ ...btn, background: '#D92D20', borderColor: '#D92D20', color: '#fff' }} onClick={addSource}>Add source</button>
                <button style={btn} onClick={() => openPanel('')}>Cancel</button>
              </div>
            </div>
          )}

          {inWaiting&&<div style={{padding:16,borderRadius:16,background:'#3A2A12',color:'#FEDF89',lineHeight:1.55,marginTop:10}}>You are in the waiting room. The host will admit you soon.</div>}
          {caption&&<div style={{padding:'10px 14px',borderRadius:12,background:'rgba(16,24,40,.88)',color:'#fff',lineHeight:1.45,marginTop:10,fontSize:18}}>{caption}</div>}
          {panel==='poll'&&<div style={{padding:14,minHeight:'100%',boxSizing:'border-box',borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,marginTop:10}}><strong>Poll</strong>{poll?<div><p>{poll.q} <span style={{opacity:.7}}>by {poll.by}</span></p>{poll.opts.map((o:string,i:number)=><div key={i} style={{display:'flex',gap:8,alignItems:'center',margin:'6px 0'}}><button style={myVote===i?activeBtn:btn} onClick={()=>vote(i)}>{o}</button><span>{poll.votes[i]} vote{poll.votes[i]===1?'':'s'}</span><div style={{flex:1,height:8,background:'#232833',borderRadius:99}}><div style={{height:8,borderRadius:99,background:'#2E90FA',width:(poll.votes.reduce((a:number,b:number)=>a+b,0)?(poll.votes[i]/poll.votes.reduce((a:number,b:number)=>a+b,0)*100):0)+'%'}}/></div></div>)}</div>:<p style={{opacity:.8}}>No poll yet.</p>}<input aria-label="Poll question" placeholder="Poll question" value={pollQ} onChange={e=>setPollQ(e.target.value)} style={{...inputStyle,display:'block',width:'100%',boxSizing:'border-box',margin:'8px 0'}}/><input aria-label="Poll options" placeholder="Options, comma separated" value={pollOpts} onChange={e=>setPollOpts(e.target.value)} style={{...inputStyle,display:'block',width:'100%',boxSizing:'border-box',margin:'8px 0'}}/><button style={btn} onClick={createPoll}>Launch poll</button></div>}
          {panel==='board'&&<div style={{padding:14,minHeight:'100%',boxSizing:'border-box',borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,marginTop:10}}><strong>Whiteboard</strong> <span style={{color:'#98A2B3'}}>— everyone sees what you draw</span><canvas ref={boardRef} width={900} height={420} style={{width:'100%',height:280,background:'#fff',borderRadius:12,touchAction:'none',display:'block',marginTop:8}} onMouseDown={e=>{drawingRef.current=true;lastPtRef.current=boardPos(e);}} onMouseMove={e=>{if(!drawingRef.current)return;const pt=boardPos(e);drawStroke(lastPtRef.current.x,lastPtRef.current.y,pt.x,pt.y);lastPtRef.current=pt;}} onMouseUp={()=>drawingRef.current=false} onTouchStart={e=>{drawingRef.current=true;lastPtRef.current=boardPos(e);}} onTouchMove={e=>{if(!drawingRef.current)return;const pt=boardPos(e);drawStroke(lastPtRef.current.x,lastPtRef.current.y,pt.x,pt.y);lastPtRef.current=pt;}} onTouchEnd={()=>drawingRef.current=false}/><button style={btn} onClick={()=>{const c=boardRef.current;if(c)c.getContext('2d')?.clearRect(0,0,c.width,c.height);send('board-clear',{});}}>Clear board</button></div>}
          {panel==='host'&&<div style={{padding:14,minHeight:'100%',boxSizing:'border-box',borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,marginTop:10,display:'flex',flexWrap:'wrap',gap:8}}><strong style={{width:'100%'}}>Host & settings {isHost?'(you are host)':'(host controls work best for room creator)'}</strong>{isHost&&<><button style={waitingRoom?activeBtn:btn} onClick={toggleWaiting}>Waiting room {waitingRoom?'on ✓':'off'}</button><button style={btn} onClick={()=>send('mute-all',{})}>Mute all (request)</button></>}<button style={captionsOn?activeBtn:btn} onClick={toggleCaptions}>Captions {captionsOn?'on ✓':'off'}</button><button style={blurBg?activeBtn:btn} onClick={()=>setBlurBg(v=>!v)}>Background blur {blurBg?'on ✓':'off'} (local preview)</button><button style={noiseSupp?activeBtn:btn} onClick={toggleNoise}>Noise suppression {noiseSupp?'on ✓':'off'}</button><button style={recording?activeBtn:btn} onClick={toggleRecord}>{recording?'Stop recording':'Record locally'}</button>{waiting.map(w=><span key={w.id} style={{display:'flex',gap:6,alignItems:'center'}}>{w.name} is waiting<button style={smallBtn} onClick={()=>admit(w.id)}>Admit</button></span>)}</div>}
          {panel==='breakout'&&<div style={{padding:14,minHeight:'100%',boxSizing:'border-box',borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,marginTop:10}}><strong>Breakout rooms</strong><p style={{opacity:.8}}>Open a sub-room, share its link, return here anytime.</p>{[1,2,3,4].map(n=><div key={n} style={{display:'flex',gap:8,margin:'6px 0',flexWrap:'wrap'}}><span style={{flex:'1 1 100%',overflowWrap:'anywhere',color:'#D0D5DD'}}>Room {n}<br/><span style={{color:'#98A2B3',fontSize:13}}>{breakoutLink(n)}</span></span><button style={smallBtn} onClick={()=>copyText(breakoutLink(n))}>Copy</button><a style={{...smallBtn,textDecoration:'none'}} href={breakoutLink(n)} target="_blank" rel="noreferrer">Open</a></div>)}</div>}
          {panel==='schedule'&&<div style={{padding:14,minHeight:'100%',boxSizing:'border-box',borderRadius:16,background:'#171A21',color:'#F2F4F7',border:'1px solid #2A2F3A',lineHeight:1.55,marginTop:10}}><strong>Schedule meeting</strong><input aria-label="Meeting title" value={schedTitle} onChange={e=>setSchedTitle(e.target.value)} style={{...inputStyle,display:'block',width:'100%',boxSizing:'border-box',margin:'8px 0'}}/><input aria-label="Meeting time" type="datetime-local" value={schedWhen} onChange={e=>setSchedWhen(e.target.value)} style={{...inputStyle,display:'block',width:'100%',boxSizing:'border-box',margin:'8px 0'}}/><button style={btn} onClick={()=>copyText(schedTitle+(schedWhen?' — '+new Date(schedWhen).toLocaleString():'')+'\nJoin: '+scheduleLink())}>Copy scheduled meeting invite</button></div>}</div>}
          <div className="fs-toolbar" style={{ display: 'flex', flexWrap: 'nowrap', overflowX: 'auto', gap: 6, marginTop: 12, padding: 8, flex: 'none', background: '#171A21', border: '1px solid #2A2F3A', borderRadius: 14, position: 'sticky', bottom: 8, zIndex: 10 }}>
            <button style={muted ? offBtn : btn} onClick={() => toggle('audio')} aria-pressed={!muted}>{muted ? 'Unmute' : 'Mute'}</button>
            <button style={camOff ? offBtn : btn} onClick={() => toggle('video')} aria-pressed={!camOff}>{camOff ? 'Camera on' : 'Camera off'}</button>
            {cameras.length > 1 && (
              <select aria-label="Choose camera" value={cameraId} onChange={e => switchCamera(e.target.value)} style={{ padding: '10px 12px', borderRadius: 10, fontWeight: 600, background: '#232833', color: '#F2F4F7', border: '1px solid #343B47', minHeight: 44 }}>
                <option value="">Choose camera…</option>
                {cameras.map((c, i) => (
                  <option key={c.deviceId || i} value={c.deviceId}>{c.label || `Camera ${i + 1}`}</option>
                ))}
              </select>
            )}
            <button style={sharing ? activeBtn : btn} onClick={share} aria-pressed={sharing}>{sharing ? 'Stop sharing' : 'Share'}</button>
            <button style={showSourcePanel ? activeBtn : btn} onClick={() => openPanel(showSourcePanel?'':'source')} aria-pressed={showSourcePanel}>Add source</button>
            <button style={btn} onClick={toggleFullscreen}>{isFullscreen ? 'Exit full screen' : 'Full screen'}</button>
            <button style={showPeople?activeBtn:btn} onClick={()=>openPanel(showPeople?'':'people')}>People ({peers.length+1})</button>
            <button style={showChat?activeBtn:btn} onClick={()=>openPanel(showChat?'':'chat')}>Chat{unreadChat?` (${unreadChat})`:''}</button>
            {['❤️','🔥','👏','😂'].map(e=><button key={e} style={btn} onClick={()=>sendReaction(e)} aria-label={'React '+e}>{e}</button>)}
            <button style={handRaised?activeBtn:btn} onClick={toggleHand}>{handRaised?'Lower hand':'Raise hand'}</button>
            <button style={showMore?activeBtn:btn} onClick={()=>setShowMore(v=>!v)}>More</button>
            {showMore&&<><button style={panel==='poll'?activeBtn:btn} onClick={()=>openPanel(panel==='poll'?'':'poll')}>Polls</button><button style={panel==='board'?activeBtn:btn} onClick={()=>openPanel(panel==='board'?'':'board')}>Whiteboard</button><button style={panel==='host'?activeBtn:btn} onClick={()=>openPanel(panel==='host'?'':'host')}>Host</button><button style={panel==='breakout'?activeBtn:btn} onClick={()=>openPanel(panel==='breakout'?'':'breakout')}>Breakout</button><button style={panel==='schedule'?activeBtn:btn} onClick={()=>openPanel(panel==='schedule'?'':'schedule')}>Schedule</button><span style={{alignSelf:'center',color:'#98A2B3',whiteSpace:'nowrap',padding:'0 4px'}}>{String(Math.floor(elapsed/60)).padStart(2,'0')}:{String(elapsed%60).padStart(2,'0')}{recording?' · REC':''}</span></>}
            <button style={{ ...btn, background: '#D92D20', borderColor: '#D92D20', color: '#fff' }} onClick={leave}>Leave</button>
          </div>
        </div>
      )}
    </div>
  );
}
