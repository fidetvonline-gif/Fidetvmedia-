// Cloudflare Pages Function: GET /api/facebook-live
// Auto-detection: Facebook Graph API live_videos for the FIDE TV Page.
// Requires env FB_PAGE_ACCESS_TOKEN (Page access token, pages_read_engagement).
// Manual override (works today, no Meta app): POST with ADMIN_PIN env set,
// stored in D1 (DB binding) so every visitor sees it. Or set env FB_LIVE_URL.
const PAGE_ID_DEFAULT = '101086298763881'; // FIDE TV Page
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=30' } });
export const embedUrl = (url) => `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=true&width=1280`;
export function pickLive(data) {
  const items = Array.isArray(data?.data) ? data.data : [];
  return items.find(v => String(v.status || '').toUpperCase() === 'LIVE') || null;
}
async function manualState(env) {
  if (!env.DB) return null;
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS fb_live_state (id INTEGER PRIMARY KEY, url TEXT, title TEXT, until INTEGER)').run();
    const row = await env.DB.prepare('SELECT url,title,until FROM fb_live_state WHERE id=1').first();
    if (row?.url && Number(row.until) > Date.now()) return row;
  } catch {}
  return null;
}
export async function onRequestGet({ env }) {
  const checkedAt = new Date().toISOString();
  const manual = await manualState(env);
  if (manual) return json({ live: true, source: 'manual', title: manual.title || 'FideTV is LIVE', url: manual.url, embedUrl: embedUrl(manual.url), checkedAt, autoConfigured: !!env.FB_PAGE_ACCESS_TOKEN });
  if (env.FB_LIVE_URL) return json({ live: true, source: 'manual-env', title: env.FB_LIVE_TITLE || 'FideTV is LIVE', url: env.FB_LIVE_URL, embedUrl: embedUrl(env.FB_LIVE_URL), checkedAt, autoConfigured: !!env.FB_PAGE_ACCESS_TOKEN });
  const token = env.FB_PAGE_ACCESS_TOKEN || env.FACEBOOK_PAGE_TOKEN;
  if (!token) return json({ live: false, source: 'none', autoConfigured: false, checkedAt, note: 'Set FB_PAGE_ACCESS_TOKEN in Cloudflare for automatic detection, or use the admin manual toggle.' });
  try {
    const pageId = env.FB_PAGE_ID || PAGE_ID_DEFAULT;
    const u = `https://graph.facebook.com/v21.0/${pageId}/live_videos?fields=id,title,description,status,permalink_url,creation_time&limit=5&access_token=${encodeURIComponent(token)}`;
    const r = await fetch(u, { cf: { cacheTtl: 30 } });
    const data = await r.json();
    if (!r.ok) return json({ live: false, source: 'graph-error', autoConfigured: true, checkedAt, error: data?.error?.message || 'Graph API error' });
    const v = pickLive(data);
    if (!v) return json({ live: false, source: 'graph', autoConfigured: true, checkedAt });
    const url = v.permalink_url?.startsWith('http') ? v.permalink_url : `https://www.facebook.com${v.permalink_url || ''}`;
    return json({ live: true, source: 'graph', title: v.title || 'FideTV is LIVE', description: v.description || '', url, embedUrl: embedUrl(url), startedAt: v.creation_time, checkedAt, autoConfigured: true });
  } catch (e) { return json({ live: false, source: 'error', autoConfigured: true, checkedAt, error: String(e?.message || e) }); }
}
export async function onRequestPost({ request, env }) {
  let body = {}; try { body = await request.json(); } catch {}
  if (!env.ADMIN_PIN) return json({ ok: false, error: 'Set ADMIN_PIN in Cloudflare Pages env first, then use the same PIN in Admin.' }, 503);
  if (String(body.pin || '') !== String(env.ADMIN_PIN)) return json({ ok: false, error: 'Wrong PIN' }, 401);
  if (!env.DB) return json({ ok: false, error: 'D1 DB binding missing on this Pages project' }, 503);
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS fb_live_state (id INTEGER PRIMARY KEY, url TEXT, title TEXT, until INTEGER)').run();
  if (body.action === 'clear') { await env.DB.prepare('DELETE FROM fb_live_state WHERE id=1').run(); return json({ ok: true, live: false }); }
  const url = String(body.url || '').trim();
  if (!/^https:\/\/(www\.|m\.|web\.)?facebook\.com\//.test(url) && !/^https:\/\/fb\.watch\//.test(url)) return json({ ok: false, error: 'Paste the Facebook live video link' }, 400);
  const hours = Math.min(12, Math.max(1, Number(body.hours) || 4));
  await env.DB.prepare('INSERT OR REPLACE INTO fb_live_state (id,url,title,until) VALUES (1,?,?,?)').bind(url, String(body.title || 'FideTV is LIVE').slice(0, 160), Date.now() + hours * 3600e3).run();
  return json({ ok: true, live: true, url, embedUrl: embedUrl(url) });
}
