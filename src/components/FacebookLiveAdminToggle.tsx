import { useEffect, useState } from 'react';
// Admin manual toggle: paste the Facebook live link when FIDE TV goes live.
// Saves to D1 via /api/facebook-live (needs ADMIN_PIN env in Cloudflare),
// so ALL visitors see the pinned live section. Local preview works instantly.
export default function FacebookLiveAdminToggle() {
  const [url, setUrl] = useState(''), [title, setTitle] = useState('FideTV is LIVE'), [pin, setPin] = useState(''), [msg, setMsg] = useState(''), [status, setStatus] = useState<any>(null);
  const refresh = async () => { try { setStatus(await (await fetch('/api/facebook-live', { cache: 'no-store' })).json()); } catch {} };
  useEffect(() => { refresh(); }, []);
  const post = async (action: string) => {
    setMsg('Saving…');
    try {
      const r = await fetch('/api/facebook-live', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, url, title, pin, hours: 4 }) });
      const d = await r.json();
      setMsg(d.ok ? (action === 'clear' ? 'Live section hidden for everyone.' : '🔴 Live section is ON for all visitors (4 hours).') : (d.error || 'Could not save'));
      refresh();
    } catch { setMsg('Network error — try again.'); }
  };
  const localPreview = () => {
    if (!url) { setMsg('Paste the Facebook live link first.'); return; }
    localStorage.setItem('fidetv-fb-live-manual', JSON.stringify({ url, title, until: Date.now() + 4 * 3600e3 }));
    setMsg('Preview ON on this device only. Use “Show to everyone” for all visitors.');
  };
  const inp: any = { width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12, border: '1px solid #334155', background: '#0f172a', color: '#fff', marginBottom: 10 };
  const btn: any = { background: '#e11d48', color: '#fff', border: 0, padding: '11px 18px', borderRadius: 999, fontWeight: 800, cursor: 'pointer' };
  const ghost: any = { ...btn, background: '#1e293b' };
  return (
    <section style={{ background: '#101827', border: '1px solid #7f1d1d', borderRadius: 16, padding: 18, marginBottom: 18 }}>
      <h3 style={{ marginTop: 0 }}>🔴 FideTV Facebook Live → Website</h3>
      <p style={{ color: '#cbd5e1' }}>When FIDE TV goes live on Facebook, paste the live video link here. It pins at the top of <b>/live</b> and shows a banner on the homepage. Hidden automatically when off/expired.</p>
      <p style={{ color: status?.live ? '#fda4af' : '#94a3b8', fontWeight: 700 }}>
        {status ? (status.live ? `● LIVE now on site (${status.source}) — ${status.title || ''}` : `Not live on site. Automatic detection: ${status.autoConfigured ? 'ON (Page token set)' : 'OFF — set FB_PAGE_ACCESS_TOKEN in Cloudflare, or use this manual toggle'}`) : 'Checking status…'}
      </p>
      <input style={inp} value={url} onChange={e => setUrl(e.target.value)} placeholder="Facebook live link — e.g. https://www.facebook.com/FideTV/videos/…" />
      <input style={inp} value={title} onChange={e => setTitle(e.target.value)} placeholder="Live title" />
      <input style={inp} type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="Admin PIN (same as ADMIN_PIN in Cloudflare)" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button style={btn} onClick={() => post('set')}>🔴 Show to everyone</button>
        <button style={ghost} onClick={localPreview}>Preview on this device</button>
        <button style={ghost} onClick={() => { localStorage.removeItem('fidetv-fb-live-manual'); post('clear'); }}>End live / hide</button>
      </div>
      {msg && <p style={{ color: '#fbbf24' }}>{msg}</p>}
    </section>
  );
}
