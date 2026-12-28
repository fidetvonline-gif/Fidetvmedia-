// Cloudflare Pages Function: /api/direct-stream
// OBS direct stream for FideTV — HONEST free architecture:
//
// Cloudflare Pages/D1/Workers CANNOT accept RTMP ingest (no long-lived
// RTMP server, no transcoding), and Cloudflare Stream is a PAID product.
// So there is NO working rtmp://fidetv.online ingest and this file does
// not pretend there is. Free route that works today:
//   OBS --RTMP--> YouTube Live or Facebook Live (free ingest, their key)
//   then paste the public playback link (YouTube/Facebook live URL, or an
//   https .m3u8 HLS URL from any provider) in Admin -> pinned on /live.
//
// The generated FideTV key below is a stored reference/rotation key for a
// FUTURE self-hosted/provider ingest (set env STREAM_INGEST_URL +
// STREAM_PLAYBACK_HLS when one exists, e.g. own SRS/nginx-rtmp server).
// Until then it must NOT be pasted into OBS expecting fidetv.online ingest.
// YouTube/Facebook stream keys are NEVER sent to or stored by this API —
// they go from YouTube Studio / Facebook Live Producer straight into OBS.
//
// Public GET: pinned playback state only (never key/ingest).
// POST (ADMIN_PIN): status | generate | reveal | set-playback | clear
const json = (o, s = 200) => new Response(JSON.stringify(o), {
  status: s,
  headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

export const INGEST = {
  youtube: { label: 'YouTube Live (free)', server: 'rtmp://a.rtmp.youtube.com/live2', backup: 'rtmp://b.rtmp.youtube.com/live2?backup=1', keyFrom: 'YouTube Studio → Go Live → Stream key (paste into OBS only, never into this site)' },
  facebook: { label: 'Facebook Live (free)', server: 'rtmps://live-api-s.facebook.com:443/rtmp/', keyFrom: 'Facebook Live Producer → Use stream key (paste into OBS only, never into this site)' },
};

export function maskKey(key) {
  if (!key) return null;
  const k = String(key);
  return k.length <= 12 ? '••••••••' : `${k.slice(0, 12)}••••••••${k.slice(-4)}`;
}

export function generateKey(randomBytes) {
  const bytes = randomBytes ? randomBytes(24) : crypto.getRandomValues(new Uint8Array(24));
  const b64 = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `fidetv_live_${b64}`;
}

// Classify a public playback URL. Returns {type,url,embedUrl} or null.
export function classifyPlaybackUrl(raw) {
  const url = String(raw || '').trim();
  if (!url || url.length > 2000) return null;
  let u; try { u = new URL(url); } catch { return null; }
  if (u.protocol !== 'https:') return null; // no http, rtmp, javascript:, data:
  const host = u.hostname.toLowerCase();
  // HLS playlist from any provider (Cloudflare Stream later, Mux, own server…)
  if (/\.m3u8$/i.test(u.pathname)) return { type: 'hls', url, embedUrl: null };
  // YouTube watch / live / embed / short link -> official embed
  if (host === 'youtu.be' || host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    const id = host === 'youtu.be' ? u.pathname.slice(1)
      : u.searchParams.get('v') || (u.pathname.match(/\/(?:live|embed|shorts)\/([\w-]{6,})/) || [])[1];
    if (!id || !/^[\w-]{6,}$/.test(id)) return null;
    return { type: 'youtube', url, embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1` };
  }
  // Facebook live/video link -> official plugin embed (same as facebook-live.js)
  if (/(^|\.)facebook\.com$/.test(host) || host === 'fb.watch') {
    return { type: 'facebook', url, embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=1280` };
  }
  return null;
}

export function ingestInstructions(env = {}) {
  const custom = env.STREAM_INGEST_URL ? String(env.STREAM_INGEST_URL) : null;
  return {
    providerConnected: !!custom,
    note: custom
      ? 'Custom RTMP provider configured via STREAM_INGEST_URL: use that server + your FideTV key in OBS, then pin the provider HLS (.m3u8) playback URL below.'
      : 'No RTMP provider is connected to fidetv.online (Pages/D1 cannot ingest RTMP; Cloudflare Stream is paid). Free today: stream from OBS to YouTube or Facebook with THEIR server+key, then pin the public live/playback link here. The FideTV key is for a future provider — do not use it in OBS yet.',
    youtube: INGEST.youtube,
    facebook: INGEST.facebook,
    custom: custom ? { label: 'Custom provider (STREAM_INGEST_URL)', server: custom, playbackHls: env.STREAM_PLAYBACK_HLS || null } : null,
  };
}

const TABLE = 'CREATE TABLE IF NOT EXISTS direct_stream_state (id INTEGER PRIMARY KEY, stream_key TEXT, key_created_at INTEGER, playback_url TEXT, playback_type TEXT, embed_url TEXT, title TEXT, until INTEGER, updated_at INTEGER)';
async function readState(env) {
  if (!env.DB) return null;
  await env.DB.prepare(TABLE).run();
  return (await env.DB.prepare('SELECT stream_key,key_created_at,playback_url,playback_type,embed_url,title,until,updated_at FROM direct_stream_state WHERE id=1').first()) || null;
}
const liveOf = (row, now = Date.now()) => !!(row?.playback_url && Number(row.until) > now);

export async function onRequestGet({ env }) {
  const checkedAt = new Date().toISOString();
  let row = null;
  try { row = await readState(env); } catch { /* visitor sees calm not-live */ }
  if (!liveOf(row)) return json({ live: false, checkedAt });
  // Public payload: playback only. Key/ingest/PIN state never leave here.
  return json({
    live: true, type: row.playback_type, title: row.title || 'FideTV is LIVE',
    playbackUrl: row.playback_type === 'hls' ? row.playback_url : null,
    embedUrl: row.embed_url || null, url: row.playback_url,
    until: Number(row.until), checkedAt,
  });
}

export async function onRequestPost({ request, env }) {
  let body = {}; try { body = await request.json(); } catch {}
  if (!env.ADMIN_PIN) return json({ ok: false, error: 'Set ADMIN_PIN in Cloudflare Pages env first, then use the same PIN in Admin.' }, 503);
  if (String(body.pin || '') !== String(env.ADMIN_PIN)) return json({ ok: false, error: 'Wrong PIN' }, 401);
  if (!env.DB) return json({ ok: false, error: 'D1 DB binding missing on this Pages project' }, 503);
  const row = await readState(env);
  const now = Date.now();
  const adminStatus = (r) => ({
    ok: true,
    hasKey: !!r?.stream_key,
    maskedKey: maskKey(r?.stream_key),
    keyCreatedAt: r?.key_created_at || null,
    live: liveOf(r, now),
    type: liveOf(r, now) ? r.playback_type : null,
    title: r?.title || null,
    playbackUrl: liveOf(r, now) ? r.playback_url : null,
    until: liveOf(r, now) ? Number(r.until) : null,
    ingest: ingestInstructions(env),
  });

  switch (body.action) {
    case 'status':
      return json(adminStatus(row));
    case 'generate': { // create or rotate; old key stops being the stored key
      const key = generateKey();
      await env.DB.prepare(`INSERT INTO direct_stream_state (id,stream_key,key_created_at,updated_at) VALUES (1,?,?,?)
        ON CONFLICT(id) DO UPDATE SET stream_key=excluded.stream_key,key_created_at=excluded.key_created_at,updated_at=excluded.updated_at`)
        .bind(key, now, now).run();
      // Returned once here (PIN-gated) so Admin can copy it; status stays masked.
      return json({ ...adminStatus(await readState(env)), streamKey: key, rotated: !!row?.stream_key });
    }
    case 'reveal': { // PIN-gated full key for copy; never on GET/status
      if (!row?.stream_key) return json({ ok: false, error: 'No key yet — generate one first.' }, 404);
      return json({ ok: true, streamKey: row.stream_key, maskedKey: maskKey(row.stream_key), ingest: ingestInstructions(env) });
    }
    case 'set-playback': {
      const c = classifyPlaybackUrl(body.url);
      if (!c) return json({ ok: false, error: 'Paste a public https playback link: YouTube live/watch link, Facebook live link, or an https .m3u8 HLS URL. Stream keys and rtmp:// links cannot be played by visitors.' }, 400);
      const hours = Math.min(12, Math.max(1, Number(body.hours) || 4));
      const title = String(body.title || 'FideTV is LIVE').slice(0, 160);
      await env.DB.prepare(`INSERT INTO direct_stream_state (id,playback_url,playback_type,embed_url,title,until,updated_at) VALUES (1,?,?,?,?,?,?)
        ON CONFLICT(id) DO UPDATE SET playback_url=excluded.playback_url,playback_type=excluded.playback_type,embed_url=excluded.embed_url,title=excluded.title,until=excluded.until,updated_at=excluded.updated_at`)
        .bind(c.url, c.type, c.embedUrl, title, now + hours * 3600e3, now).run();
      return json(adminStatus(await readState(env)));
    }
    case 'clear': { // end pinned live; keep the key for next time
      await env.DB.prepare('UPDATE direct_stream_state SET playback_url=NULL,playback_type=NULL,embed_url=NULL,until=NULL,updated_at=? WHERE id=1').bind(now).run();
      return json(adminStatus(await readState(env)));
    }
    default:
      return json({ ok: false, error: 'Unknown action' }, 400);
  }
}
