// Full-text extraction for autoblog: RSS full text, article paragraphs,
// JSON-LD articleBody, WordPress REST, then AMP. Excerpt-only text
// (e.g. Punch Read More link) is never treated as full content.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const BOILER_START = /^(advertisement|read also|read more|related( articles| stories)?|you may also like|more stories|subscribe|follow us|copyright|share this|watch( the)? video|click here|e-paper|punchng menu|sign up|join our|download our app)/i;
const BOILER_ANY = /(subscribe to (our|the)|sign up for (our|the) newsletter|follow us on|all rights reserved|punchng menu|e-paper|news flash:|profitable forex|attention nigerians|premium domains|follow the punch newspaper|unlock the full print|stay informed and ahead|click here to start|earn as much as|make punch part|stay in the know|instant alerts and exclusive stories)/i;
function decode(s) {
  return String(s || '')
    .replace(/&nbsp;/gi, ' ').replace(/&quot;/gi, '"').replace(/&#0?39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCharCode(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCharCode(parseInt(d, 10)); })
    .replace(/&amp;/gi, '&');
}
export function cleanText(s) {
  return decode(String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]*>/g, ' '))
    .replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}
export function stripReadMore(s) {
  return String(s || '')
    .replace(/\s*\bRead More\s*:?\s*https?:\/\/\S+/gi, '')
    .replace(/\s*\bThe post [\s\S]*? appeared first on [\s\S]*$/i, '').replace(/\s*Make PUNCH part of your everyday experience\.?\s*Add us to your Preferred Sources\.?/gi, '')
    .replace(/[ \t]+/g, ' ').trim();
}
function cleanParas(text) { var NL = String.fromCharCode(10); return String(text || '').split(NL + NL).map(function (p) { return stripReadMore(p); }).filter(function (p) { return p && !BOILER_START.test(p) && !BOILER_ANY.test(p); }).join(NL + NL); } function acceptable(text, before) {
  const n = (text || '').length;
  return n >= 600 || (n >= 400 && n >= Math.max(before || 0, 1) * 1.5); 
}
function parasScoped(html) {
  let scope = String(html || '');
  const at = scope.search(/(entry-content|post-content|article-body|story-content|td-post-content|article__body|wysiwyg--all-content)/i);
  if (at >= 0) scope = scope.slice(Math.max(0, at - 200), at + 500000);
  const cut = scope.search(/(related articles|you may also like|more stories|read also)/i);
  if (cut > 3000) scope = scope.slice(0, cut);
  scope = scope.replace(/<(script|style|nav|header|footer|aside|form|noscript|svg)[\s\S]*?<\/\1>/gi, ' ');
  const paras = [], seen = new Set(), re = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
  let m, total = 0;
  while ((m = re.exec(scope)) && total < 24000) {
    const t = stripReadMore(cleanText(m[1]));
    if (t.length < 40 || seen.has(t)) continue;
    if (/^(read also|related|you may also|more stories)/i.test(t)) break;
    if (BOILER_START.test(t) || BOILER_ANY.test(t)) continue;
    seen.add(t); paras.push(t); total += t.length;
  }
  return paras.join('\n\n');
}
function parasFromHtml(html) { const scoped = parasScoped(html); if (scoped.length >= 600) return scoped; const whole = parasScoped(String(html || '').replace(/(entry-content|post-content|article-body|story-content|td-post-content|article__body|wysiwyg--all-content)/gi, 'x-scope')); return whole.length > scoped.length ? whole : scoped; } function jsonLdText(html) {
  const ld = String(html || '').match(/"articleBody"\s*:\s*"((?:\\.|[^"\\])*)"/);
  if (!ld) return '';
  try { return stripReadMore(cleanText(JSON.parse('"' + ld[1] + '"'))); }
  catch (e) { return stripReadMore(cleanText(ld[1])); }
}
async function fetchText(url, accept, ua) {
  try {
    const r = await fetch(url, {
      headers: { 'user-agent': ua || UA, accept: accept, 'accept-language': 'en-NG,en;q=0.9', referer: 'https://www.google.com/' },
      signal: AbortSignal.timeout(12000), cf: { cacheTtl: 0 }
    });
    return { ok: r.ok, status: r.status, text: r.ok ? (await r.text()).slice(0, 1500000) : '' };
  } catch (e) { return { ok: false, status: 0, text: '', error: String((e && e.message) || e) }; }
}
async function wpJsonText(url) {
  try {
    const u = new URL(url);
    if (/(bbc\.|cnn\.com|aljazeera\.com|techcrunch\.com|theguardian\.com)/i.test(u.hostname)) return '';
    const slug = decodeURIComponent(u.pathname.split('/').filter(Boolean).pop() || '');
    if (slug.length < 8 || /^\d+$/.test(slug)) return '';
    const api = u.origin + '/wp-json/wp/v2/posts?slug=' + encodeURIComponent(slug) + '&_fields=content';
    const r = await fetchText(api, 'application/json');
    if (!r.ok) return '';
    const data = JSON.parse(r.text);
    const rendered = data && data[0] && data[0].content && data[0].content.rendered;
    if (!rendered) return '';
    return parasFromHtml(rendered) || stripReadMore(cleanText(rendered));
  } catch (e) { return ''; }
}
async function wpFeedText(url) {   try {     const u = new URL(url);     const slug = decodeURIComponent(u.pathname.split('/').filter(Boolean).pop() || '');     if (slug.length < 8) return '';     const r = await fetchText(u.origin + '/?feed=rss2&name=' + encodeURIComponent(slug), 'application/rss+xml,text/xml', 'FideTV-Autoblog/1.0 (+https://fidetv.online)');     if (!r.ok) return '';     const m = r.text.match(/<content:encoded>([\s\S]*?)<\/content:encoded>/i);     if (!m) return '';     const body = m[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');     return parasFromHtml(body) || stripReadMore(cleanText(body));   } catch (e) { return ''; } } export async function extractDetailed(url, rss) {
  const rssText = cleanParas(cleanText(rss || ''));
  const diag = { text: rssText, via: 'rss', status: 0, html_len: 0, para_len: 0, jsonld_len: 0, wp_len: 0, amp_len: 0 };
  if (rssText.length >= 600) { diag.via = 'rss-full'; return diag; }
  if (!url) return diag;
  let page = await fetchText(url, 'text/html,application/xhtml+xml');  if (!page.ok && (page.status === 403 || page.status === 401)) page = await fetchText(url, 'text/html,application/xhtml+xml', 'FideTV-Autoblog/1.0 (+https://fidetv.online)');
  diag.status = page.status; diag.html_len = page.text.length;
  if (page.ok) {
    const paras = parasFromHtml(page.text);
    const ld = jsonLdText(page.text);
    diag.para_len = paras.length; diag.jsonld_len = ld.length;
    const best = paras.length >= ld.length ? { text: paras, via: 'paragraphs' } : { text: ld, via: 'json-ld' };
    if (best.text.length > diag.text.length) { diag.text = best.text; diag.via = best.via; }
    if (diag.text.length >= 600) return diag;
  }
  const wp = await wpJsonText(url);
  diag.wp_len = wp.length;
  if (wp.length > diag.text.length) { diag.text = wp; diag.via = 'wp-json'; }
  if (diag.text.length >= 600) return diag;
  try {
    const u = new URL(url);
    u.pathname = u.pathname.replace(/\/?$/, '/') + 'amp/'; u.search = '';
    const feed = await wpFeedText(url); diag.feed_len = feed.length; if (feed.length > diag.text.length) { diag.text = feed; diag.via = 'wp-feed'; } if (diag.text.length >= 600) return diag; const amp = await fetchText(u.href, 'text/html');
    if (amp.ok) {
      const paras = parasFromHtml(amp.text);
      diag.amp_len = paras.length;
      if (paras.length > diag.text.length) { diag.text = paras; diag.via = 'amp'; }
    }
  } catch (e) {}
  return diag;
}
export async function extractFull(url, rss) {
  const before = stripReadMore(cleanText(rss || '')).length;
  const d = await extractDetailed(url, rss);
  d.text = cleanParas(d.text); return acceptable(d.text, before) ? d.text : '';
}
// Bounded backfill of recent short published rows (content < 600 chars).
// One small batch per call; sequential fetches; rows that still cannot be
// extracted and look excerpt-only are held (unpublished), not left live.
export async function backfillFull(env, url) {
  const limit = Math.min(15, Math.max(1, parseInt(url.searchParams.get('limit') || '10', 10) || 10));
  const offset = Math.min(500, Math.max(0, parseInt(url.searchParams.get('offset') || '0', 10) || 0));
  const days = Math.min(14, Math.max(1, parseInt(url.searchParams.get('days') || '3', 10) || 3));
  const hold = url.searchParams.get('hold') !== '0'; const force = url.searchParams.get('force') === '1';
  const pub = url.searchParams.get('include_held') === '1' ? '1=1' : 'is_published=1'; const where = pub + " AND source_url IS NOT NULL AND source_url<>'' AND (length(coalesce(content,''))<600 OR " + (force ? '1=1' : '1=0') + ") AND date(published_at)>=date('now',?)";
  const res = await env.DB.prepare('SELECT id,slug,source_name,source_url,excerpt,content FROM news WHERE ' + where + ' ORDER BY published_at DESC LIMIT ? OFFSET ?')
    .bind('-' + days + ' days', limit, offset).all();
  let updated = 0, held = 0, skipped = 0;
  const details = [];
  for (const row of res.results || []) {
    const before = (row.content || '').length;
    const d = await extractDetailed(row.source_url, row.content || row.excerpt || '');
    d.text = cleanParas(d.text); const item = { slug: row.slug, source: row.source_name, before: before, after: d.text.length, via: d.via, status: d.status };
    if (acceptable(d.text, force ? 0 : before) && (force ? d.text.length >= 600 : d.text.length > before + 80)) {
      const excerpt = stripReadMore(d.text).slice(0, 280);
      await env.DB.prepare("UPDATE news SET content=?,excerpt=?,description=?,is_published=1,updated_at=datetime('now') WHERE id=?")
        .bind(d.text.slice(0, 20000), excerpt, excerpt, row.id).run();
      updated++; item.action = 'updated';
    } else if (hold) {
      await env.DB.prepare("UPDATE news SET content=?,is_published=0,updated_at=datetime('now') WHERE id=?")
        .bind(stripReadMore(row.content || ''), row.id).run();
      held++; item.action = 'held';
    } else { skipped++; item.action = 'skipped'; }
    details.push(item);
  }
  let remaining = null;
  try {
    const c = await env.DB.prepare('SELECT COUNT(*) AS c FROM news WHERE ' + where).bind('-' + days + ' days').first();
    remaining = c ? c.c : null;
  } catch (e) {}
  return { ok: true, checked: (res.results || []).length, updated: updated, held: held, skipped: skipped, remaining_short_recent: remaining, limit: limit, offset: offset, days: days, details: details };
}
