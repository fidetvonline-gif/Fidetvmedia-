// FideTV Facebook Page poster - free Make replacement.
// Safety: does nothing unless FB_POSTING_ENABLED="true" AND the
// FB_PAGE_ACCESS_TOKEN secret exists in Cloudflare (never in code/repo).
// FB_PUBLISHED="false" creates an unpublished photo for token testing
// without duplicating stories Make is still posting.
const PAGE_ID_DEFAULT = "100227588468337";
const SITE_BASE_DEFAULT = "https://fidetv.online";
const GRAPH_VERSION = "v21.0";

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
function clean(s, max) {
  const t = String(s || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return t.length > max ? t.slice(0, max - 1).trimEnd() + "..." : t;
}
function coverOf(row) {
  if (row.image_url && /^https?:\/\//.test(row.image_url)) return row.image_url;
  try {
    const arr = JSON.parse(row.image_urls || "[]");
    return Array.isArray(arr) ? (arr.find((u) => typeof u === "string" && /^https?:\/\//.test(u)) || null) : null;
  } catch { return null; }
}
function hashtag(s) {
  const t = String(s || "").replace(/[^a-zA-Z0-9 ]/g, " ").split(/\s+/).filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  return t ? "#" + t : null;
}
function captionOf(row, env) {
  const base = (env.SITE_BASE || SITE_BASE_DEFAULT).replace(/\/$/, "");
  const link = base + "/news/" + encodeURIComponent(row.slug);
  const category = clean(row.category || "News", 40);
  const hook = /sport/i.test(category) ? "Matchday talk is heating up!"
    : /entertain|music|movie|celebr/i.test(category) ? "Everyone is talking about this one!"
    : /politic|government|election/i.test(category) ? "Nigerians, this one concerns you!"
    : "Just in from FideTv Blog!";
  let tags = [];
  try { const p = JSON.parse(row.tags || "[]"); if (Array.isArray(p)) tags = p; } catch {}
  const hashes = ["#FideTV", "#FideTvBlog", hashtag(category), ...tags.slice(0, 3).map(hashtag)]
    .filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6).join(" ");
  return [hook, "", clean(row.title, 220), "", clean(row.excerpt || row.description || "", 320), "",
    "Read the full story: " + link, "", hashes].join("\n");
}
async function ensureTable(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS facebook_posts (slug TEXT PRIMARY KEY, page_id TEXT NOT NULL, status TEXT NOT NULL, fb_post_id TEXT, fb_photo_id TEXT, error TEXT, attempts INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now')), updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
}
async function candidates(env, limit) {
  const res = await env.DB.prepare("SELECT n.slug,n.title,n.excerpt,n.description,n.category,n.tags,n.image_url,n.image_urls,n.published_at FROM news n LEFT JOIN facebook_posts f ON f.slug=n.slug WHERE n.is_published=1 AND n.slug IS NOT NULL AND n.slug<>'' AND n.published_at>=datetime('now','-2 days') AND (f.slug IS NULL OR f.status='failed') ORDER BY n.published_at DESC LIMIT ?")
    .bind(Math.min(50, limit * 5)).all();
  return (res.results || []).filter((r) => coverOf(r)).slice(0, limit);
}
async function postOne(env, row) {
  const pageId = env.FB_PAGE_ID || PAGE_ID_DEFAULT;
  // Claim the slug BEFORE calling Meta so a concurrent/retried run cannot duplicate it.
  const claim = await env.DB.prepare("INSERT INTO facebook_posts (slug,page_id,status,attempts) VALUES (?,?, 'posting',1) ON CONFLICT(slug) DO UPDATE SET status='posting',attempts=attempts+1,updated_at=datetime('now') WHERE facebook_posts.status='failed'")
    .bind(row.slug, pageId).run();
  if (!claim.meta || claim.meta.changes !== 1) return { slug: row.slug, skipped: "already-claimed" };
  const body = new URLSearchParams({
    url: coverOf(row), caption: captionOf(row, env),
    published: env.FB_PUBLISHED === "true" ? "true" : "false",
    access_token: env.FB_PAGE_ACCESS_TOKEN,
  });
  let res, data;
  try {
    res = await fetch("https://graph.facebook.com/" + GRAPH_VERSION + "/" + pageId + "/photos", { method: "POST", body });
    data = await res.json().catch(() => ({}));
  } catch (e) {
    // Outcome unknown: never auto-retry, to avoid a duplicate public post.
    await env.DB.prepare("UPDATE facebook_posts SET status='unknown',error=?,updated_at=datetime('now') WHERE slug=?")
      .bind(String(e && e.message || e).slice(0, 300), row.slug).run();
    return { slug: row.slug, status: "unknown" };
  }
  if (res.ok && (data.post_id || data.id)) {
    await env.DB.prepare("UPDATE facebook_posts SET status='posted',fb_post_id=?,fb_photo_id=?,error=NULL,updated_at=datetime('now') WHERE slug=?")
      .bind(data.post_id || null, data.id || null, row.slug).run();
    return { slug: row.slug, status: "posted", post_id: data.post_id || null, photo_id: data.id || null,
      url: data.post_id ? "https://www.facebook.com/" + data.post_id : "https://www.facebook.com/photo/?fbid=" + data.id };
  }
  const err = data && data.error ? ((data.error.code || "") + " " + (data.error.message || "")).trim() : "HTTP " + res.status;
  await env.DB.prepare("UPDATE facebook_posts SET status='failed',error=?,updated_at=datetime('now') WHERE slug=?")
    .bind(err.slice(0, 300), row.slug).run();
  return { slug: row.slug, status: "failed", error: err.slice(0, 300) };
}
async function runBatch(env) {
  if (env.FB_POSTING_ENABLED !== "true") return { ok: true, skipped: "FB_POSTING_ENABLED is not true" };
  if (!env.FB_PAGE_ACCESS_TOKEN) return { ok: false, skipped: "FB_PAGE_ACCESS_TOKEN secret is not set" };
  if (!env.DB) return { ok: false, skipped: "D1 binding DB is not set" };
  const limit = Math.max(1, Math.min(10, parseInt(env.FB_BATCH_LIMIT || "10", 10) || 10));
  await ensureTable(env);
  const rows = await candidates(env, limit);
  const results = [];
  for (const row of rows) { results.push(await postOne(env, row)); await new Promise((r) => setTimeout(r, 1000)); }
  console.log(JSON.stringify({ event: "fb_batch", count: results.length, results }));
  return { ok: true, published: env.FB_PUBLISHED === "true", count: results.length, results };
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/preview") {
      if (!env.DB) return json({ ok: false, error: "D1 binding DB is not set" }, 503);
      await ensureTable(env);
      const limit = Math.max(1, Math.min(10, parseInt(url.searchParams.get("limit") || "10", 10) || 10));
      const rows = await candidates(env, limit);
      return json({ ok: true, count: rows.length, items: rows.map((r) => ({
        slug: r.slug, title: r.title, published_at: r.published_at, cover: coverOf(r), caption: captionOf(r, env) })) });
    }
    return json({ ok: true, service: "fidetv-fb-poster", page_id: env.FB_PAGE_ID || PAGE_ID_DEFAULT,
      posting_enabled: env.FB_POSTING_ENABLED === "true", published_mode: env.FB_PUBLISHED === "true",
      token_configured: Boolean(env.FB_PAGE_ACCESS_TOKEN), d1_configured: Boolean(env.DB),
      batch_limit: Math.max(1, Math.min(10, parseInt(env.FB_BATCH_LIMIT || "10", 10) || 10)) });
  },
  async scheduled(event, env, ctx) { ctx.waitUntil(runBatch(env)); },
};
