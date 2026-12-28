import { useEffect, useRef, useState } from 'react';
// Pinned "FideTV is LIVE" direct-stream player for the TOP of /live.
// Polls /api/direct-stream every 30s; completely hidden when not live.
// Playback: HLS (.m3u8, native Safari + hls.js elsewhere — same pattern as
// the channel player in Live.tsx) or official YouTube/Facebook embed.
// Visitors never see technical errors — only calm wording.
type LiveState = { live: boolean; type?: 'hls' | 'youtube' | 'facebook'; title?: string; playbackUrl?: string | null; embedUrl?: string | null; url?: string };

export default function DirectStreamLive() {
  const [state, setState] = useState<LiveState | null>(null);
  const [note, setNote] = useState('');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    let alive = true;
    const check = async () => {
      try {
        const d = await (await fetch('/api/direct-stream', { cache: 'no-store' })).json();
        if (alive) setState(d?.live ? d : null);
      } catch { if (alive) setState(null); }
    };
    check();
    const t = setInterval(check, 30000);
    return () => { alive = false; clearInterval(t); };
  }, []);

  const hlsUrl = state?.type === 'hls' ? state.playbackUrl : null;
  useEffect(() => {
    setNote('');
    const v = videoRef.current;
    if (!hlsUrl || !v) return;
    if (v.canPlayType('application/vnd.apple.mpegurl')) { // Safari native HLS
      v.src = hlsUrl; v.play().catch(() => {});
      return () => { v.removeAttribute('src'); v.load(); };
    }
    let hls: any, cancelled = false;
    import('hls.js').then(m => {
      if (cancelled) return;
      const H = m.default;
      if (H.isSupported()) {
        hls = new H();
        hls.loadSource(hlsUrl); hls.attachMedia(v);
        hls.on(H.Events.ERROR, (_e: any, d: any) => { if (d.fatal) setNote('The live stream is reconnecting — please stay with us.'); });
        v.play().catch(() => {});
      } else setNote('The live stream is reconnecting — please stay with us.');
    }).catch(() => setNote('The live stream is reconnecting — please stay with us.'));
    return () => { cancelled = true; hls?.destroy(); };
  }, [hlsUrl]);

  if (!state?.live) return null;
  const title = state.title || 'FideTV is LIVE';
  return (
    <section aria-label="FideTV direct live stream" style={{ background: '#000', border: '2px solid #e11d48', borderRadius: 20, overflow: 'hidden', marginBottom: 22, boxShadow: '0 0 0 4px rgba(225,29,72,.15)' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', padding: '14px 16px', background: 'linear-gradient(90deg,#450a0a,#7f1d1d)' }}>
        <span style={{ background: '#e11d48', color: '#fff', borderRadius: 999, padding: '4px 12px', fontWeight: 900, letterSpacing: 1 }}>● LIVE</span>
        <h2 style={{ margin: 0, fontSize: 'clamp(20px,4vw,30px)' }}>FideTV is LIVE</h2>
        <span style={{ color: '#fecdd3' }}>{title}</span>
      </div>
      {state.type === 'hls'
        ? <video ref={videoRef} controls playsInline autoPlay muted style={{ width: '100%', aspectRatio: '16/9', display: 'block', background: '#000' }} />
        : <iframe title={title} src={state.embedUrl || ''} style={{ width: '100%', aspectRatio: '16/9', border: 0, display: 'block', background: '#000' }} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen scrolling="no" />}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 14, alignItems: 'center' }}>
        {state.url && state.type !== 'hls' && <a href={state.url} target="_blank" rel="noreferrer" style={{ background: '#1e293b', color: '#fff', padding: '10px 16px', borderRadius: 999, fontWeight: 800, textDecoration: 'none' }}>Open original</a>}
        <a href={`https://wa.me/?text=${encodeURIComponent('FideTV is LIVE now — watch here: https://fidetv.online/live')}`} target="_blank" rel="noreferrer" style={{ background: '#16a34a', color: '#fff', padding: '10px 16px', borderRadius: 999, fontWeight: 800, textDecoration: 'none' }}>WhatsApp Share</a>
        <span style={{ color: '#94a3b8', fontSize: 13 }}>{note || 'Our main live stream is pinned here. Other channels are below.'}</span>
      </div>
    </section>
  );
}
