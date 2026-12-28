import { useEffect, useRef, useState } from 'react';
// Admin: OBS direct stream (honest free flow).
// OBS -> YouTube/Facebook free RTMP ingest (their key, straight into OBS),
// then pin the public playback link (YouTube/Facebook live URL or https
// .m3u8) so it shows pinned at the top of /live for every visitor.
// fidetv.online itself has NO RTMP ingest (Pages/D1 can't; Cloudflare
// Stream is paid) — the FideTV key here is for a future provider.
type Ingest = { providerConnected: boolean; note: string; youtube: any; facebook: any; custom: any };
type Status = { hasKey?: boolean; maskedKey?: string | null; live?: boolean; type?: string | null; title?: string | null; playbackUrl?: string | null; until?: number | null; ingest?: Ingest };

async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {}
    ta.remove(); return ok;
  }
}

export default function DirectStreamAdmin() {
  const [pin, setPin] = useState(''), [status, setStatus] = useState<Status | null>(null);
  const [revealed, setRevealed] = useState(''), [msg, setMsg] = useState('');
  const [url, setUrl] = useState(''), [title, setTitle] = useState('FideTV is LIVE'), [hours, setHours] = useState(4);
  const hideTimer = useRef<any>(null);

  const post = async (action: string, extra: any = {}) => {
    if (!pin) { setMsg('Enter the Admin PIN first.'); return null; }
    try {
      const r = await fetch('/api/direct-stream', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action, pin, ...extra }) });
      const d = await r.json();
      if (!d.ok) { setMsg(d.error || 'Could not save'); return null; }
      return d;
    } catch { setMsg('Network error — try again.'); return null; }
  };
  const loadStatus = async () => { const d = await post('status'); if (d) { setStatus(d); setMsg(''); } };
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const showKeyBriefly = (key: string) => {
    setRevealed(key);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setRevealed(''), 30000); // auto re-mask
  };
  const generate = async () => {
    if (status?.hasKey && !window.confirm('Rotate the FideTV stream key? The old key will stop being the stored key.')) return;
    const d = await post('generate');
    if (d) { setStatus(d); showKeyBriefly(d.streamKey); setMsg(d.rotated ? 'New key generated — copy it now, it re-masks in 30 seconds.' : 'Key generated — copy it now, it re-masks in 30 seconds.'); }
  };
  const reveal = async () => { const d = await post('reveal'); if (d) { showKeyBriefly(d.streamKey); setMsg('Key shown for 30 seconds. Never share it publicly.'); } };
  const copy = async (label: string, text?: string) => {
    if (!text) { setMsg(`Reveal the key first, then copy.`); return; }
    setMsg(await copyText(text) ? `${label} copied.` : `Copy failed — select and copy manually.`);
  };
  const pinLive = async () => {
    const d = await post('set-playback', { url, title, hours });
    if (d) { setStatus(d); setMsg(`🔴 Pinned on /live for everyone (${d.type}, ${hours}h).`); }
  };
  const endLive = async () => { const d = await post('clear'); if (d) { setStatus(d); setMsg('Pinned live hidden for everyone. Key kept for next time.'); } };

  const inp: any = { width: '100%', boxSizing: 'border-box', padding: '12px 14px', borderRadius: 12, border: '1px solid #334155', background: '#0f172a', color: '#fff', marginBottom: 10 };
  const btn: any = { background: '#e11d48', color: '#fff', border: 0, padding: '11px 18px', borderRadius: 999, fontWeight: 800, cursor: 'pointer' };
  const ghost: any = { ...btn, background: '#1e293b' };
  const code: any = { display: 'block', background: '#020617', border: '1px solid #334155', borderRadius: 10, padding: '10px 12px', color: '#a5f3fc', wordBreak: 'break-all', margin: '6px 0' };
  const ing = status?.ingest;

  const obsBlock = (name: string, server: string, keyFrom: string, steps: string[]) => (
    <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 12, padding: 14, marginBottom: 10 }}>
      <b>{name}</b>
      <span style={code}>{server}</span>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
        <button style={ghost} onClick={() => copy('Server URL', server)}>Copy server URL</button>
      </div>
      <p style={{ color: '#cbd5e1', margin: '4px 0' }}>Stream key: {keyFrom}</p>
      <ol style={{ color: '#cbd5e1', margin: '6px 0 0', paddingLeft: 20 }}>{steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
    </div>
  );

  return (
    <section style={{ background: '#101827', border: '1px solid #7f1d1d', borderRadius: 16, padding: 18, marginBottom: 18 }}>
      <h3 style={{ marginTop: 0 }}>🎥 OBS Direct Stream → FideTV /live</h3>
      <p style={{ color: '#fbbf24' }}>
        Honest setup: fidetv.online cannot receive RTMP directly (Cloudflare Pages/D1 has no RTMP ingest, and Cloudflare Stream is paid — no payment route used).
        Free today: OBS streams to <b>YouTube or Facebook</b> with their server + key, then you pin the public live link (or an https .m3u8) below and it plays pinned at the top of <b>/live</b>.
      </p>
      <input style={inp} type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="Admin PIN (same as ADMIN_PIN in Cloudflare)" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
        <button style={btn} onClick={loadStatus}>Load stream status</button>
      </div>

      {status && <>
        <p style={{ color: status.live ? '#fda4af' : '#94a3b8', fontWeight: 700 }}>
          {status.live ? `● LIVE pinned on /live (${status.type}) — ${status.title || ''}` : 'Not pinned live right now.'}
        </p>

        <h4>FideTV stream key {ing?.providerConnected ? '(custom provider connected)' : '(future provider — not for OBS yet)'}</h4>
        <span style={code}>{revealed || status.maskedKey || 'No key yet'}</span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          <button style={ghost} onClick={generate}>{status.hasKey ? 'Rotate key' : 'Generate key'}</button>
          <button style={ghost} onClick={reveal} disabled={!status.hasKey}>Show key (30s)</button>
          <button style={ghost} onClick={() => copy('Stream key', revealed)}>Copy key</button>
          {revealed && <button style={ghost} onClick={() => setRevealed('')}>Hide now</button>}
        </div>
        {!ing?.providerConnected && <p style={{ color: '#94a3b8' }}>Do not paste this key into OBS expecting fidetv.online ingest — no provider is connected yet. Use the YouTube/Facebook key in OBS below. Never paste a YouTube/Facebook key into this site.</p>}

        <h4>OBS settings (free ingest)</h4>
        {ing && obsBlock(ing.youtube.label, ing.youtube.server, ing.youtube.keyFrom, [
          'YouTube Studio → Go Live → copy the stream key.',
          'OBS → Settings → Stream → Service: YouTube - RTMPS (or Custom with the server above) → paste key → Apply.',
          'OBS → Start Streaming, then in YouTube Studio click Go Live.',
          'Copy the public YouTube live/watch link and pin it below.',
        ])}
        {ing && obsBlock(ing.facebook.label, ing.facebook.server, ing.facebook.keyFrom, [
          'Facebook → Live Producer (FIDE TV Page) → Use stream key → copy server URL + key.',
          'OBS → Settings → Stream → Service: Facebook Live (or Custom with the server above) → paste key → Apply.',
          'OBS → Start Streaming, wait for preview in Live Producer, then Go Live.',
          'Copy the public Facebook live link and pin it below.',
        ])}
        {ing?.custom && obsBlock(ing.custom.label, ing.custom.server, 'Use your FideTV key above (Show → Copy).', [
          'OBS → Settings → Stream → Service: Custom → paste server + FideTV key.',
          'Start Streaming, then pin the provider HLS (.m3u8) playback URL below.',
        ])}

        <h4>Pin playback on /live</h4>
        <input style={inp} value={url} onChange={e => setUrl(e.target.value)} placeholder="Public playback link — YouTube live link, Facebook live link, or https://…/stream.m3u8" />
        <input style={inp} value={title} onChange={e => setTitle(e.target.value)} placeholder="Live title" />
        <label style={{ color: '#cbd5e1', display: 'block', marginBottom: 10 }}>Show for{' '}
          <select value={hours} onChange={e => setHours(Number(e.target.value))} style={{ padding: 8, borderRadius: 8 }}>
            {[1, 2, 4, 6, 12].map(h => <option key={h} value={h}>{h} hour{h > 1 ? 's' : ''}</option>)}
          </select>
        </label>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button style={btn} onClick={pinLive}>🔴 Pin live on /live</button>
          <button style={ghost} onClick={endLive}>End live / hide</button>
        </div>
      </>}
      {msg && <p style={{ color: '#fbbf24' }}>{msg}</p>}
    </section>
  );
}
