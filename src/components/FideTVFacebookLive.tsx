import { useEffect, useState } from 'react';
// Pinned "FideTV is LIVE" — hidden unless FIDE TV Page is live.
// Sources, in order: /api/facebook-live (manual D1 toggle -> env -> Graph API),
// then this-device localStorage preview set from Admin.
type LiveState = { live: boolean; title?: string; url?: string; embedUrl?: string; source?: string };
const embed = (url: string) => `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=1280`;
function localOverride(): LiveState | null {
  try {
    const raw = localStorage.getItem('fidetv-fb-live-manual');
    if (!raw) return null;
    const o = JSON.parse(raw);
    if (o?.url && Number(o.until) > Date.now()) return { live: true, title: o.title || 'FideTV is LIVE', url: o.url, embedUrl: embed(o.url), source: 'local-preview' };
  } catch {}
  return null;
}
export default function FideTVFacebookLive({ variant = 'pinned' }: { variant?: 'pinned' | 'banner' }) {
  const [state, setState] = useState<LiveState | null>(null);
  useEffect(() => {
    let alive = true;
    const check = async () => {
      const local = localOverride();
      if (local) { if (alive) setState(local); return; }
      try {
        const r = await fetch('/api/facebook-live', { cache: 'no-store' });
        const d = await r.json();
        if (alive) setState(d?.live ? d : null);
      } catch { if (alive) setState(null); }
    };
    check();
    const t = setInterval(check, 60000); // re-check every minute, appears without refresh
    return () => { alive = false; clearInterval(t); };
  }, []);
  if (!state?.live || !state.url) return null;
  const title = state.title || 'FideTV is LIVE';
  if (variant === 'banner') return (
    <a href="/live" style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', background: 'linear-gradient(90deg,#7f1d1d,#e11d48)', color: '#fff', padding: '12px 16px', textDecoration: 'none', fontWeight: 800, textAlign: 'center' }}>
      <span style={{ background: '#fff', color: '#e11d48', borderRadius: 999, padding: '2px 10px', fontSize: 12, letterSpacing: 1 }}>● LIVE NOW</span>
      <span>FideTV is live on Facebook — {title}</span>
      <span style={{ background: '#fff', color: '#111', borderRadius: 999, padding: '6px 14px' }}>▶ Watch on FideTV</span>
    </a>
  );
  return (
    <section aria-label="FideTV Facebook live" style={{ background: '#000', border: '2px solid #e11d48', borderRadius: 20, overflow: 'hidden', marginBottom: 22, boxShadow: '0 0 0 4px rgba(225,29,72,.15)' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', padding: '14px 16px', background: 'linear-gradient(90deg,#450a0a,#7f1d1d)' }}>
        <span style={{ background: '#e11d48', color: '#fff', borderRadius: 999, padding: '4px 12px', fontWeight: 900, letterSpacing: 1 }}>● LIVE</span>
        <h2 style={{ margin: 0, fontSize: 'clamp(20px,4vw,30px)' }}>FideTV is LIVE</h2>
        <span style={{ color: '#fecdd3' }}>{title}</span>
      </div>
      <iframe title={title} src={state.embedUrl || embed(state.url)} style={{ width: '100%', aspectRatio: '16/9', border: 0, display: 'block', background: '#000' }} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen scrolling="no" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', padding: 14 }}>
        <a href={state.url} target="_blank" rel="noreferrer" style={{ background: '#1877f2', color: '#fff', padding: '10px 16px', borderRadius: 999, fontWeight: 800, textDecoration: 'none' }}>Open on Facebook</a>
        <a href={`https://wa.me/?text=${encodeURIComponent('FideTV is LIVE now — watch here: https://fidetv.online/live')}`} target="_blank" rel="noreferrer" style={{ background: '#16a34a', color: '#fff', padding: '10px 16px', borderRadius: 999, fontWeight: 800, textDecoration: 'none' }}>WhatsApp Share</a>
        <span style={{ color: '#94a3b8', alignSelf: 'center', fontSize: 13 }}>Our main live stream is pinned here. Other channels are below.</span>
      </div>
    </section>
  );
}
