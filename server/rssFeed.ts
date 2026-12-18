import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import path from 'path';
import { getContentSpecificImage, extractYouTubeThumbnail } from './media/newsImageValidator.js';
import { recordSupabaseEgress, recordCacheHit, markQuotaRestricted } from './egressMonitor.js';

const SITE_BASE_URL = 'https://fidetv.online';
const FEED_CACHE_TTL_MS = 10 * 60 * 1000; // 600 seconds (10 minutes)
const RSS_FEED_LIMIT = 20;
const OG_ARTICLE_CACHE_TTL_MS = 10 * 60 * 1000; // 600 seconds
const NEWS_METADATA_COLUMNS = 'id, slug, title, excerpt, description, content, category, image_url, image_urls, is_published, created_at';

export interface RssNewsRow {
  id: string;
  slug?: string | null;
  title: string;
  excerpt?: string | null;
  description?: string | null; content?: string | null;
  category?: string | null;
  image_url?: string | null;
  image_urls?: string[] | null;
  is_published?: boolean | null;
  created_at?: string | null;
  updated_at?: string | null;
}

const rssXmlCache = new Map<string, { xml: string; cachedAt: number }>();
let cachedFeedRows: { rows: RssNewsRow[]; cachedAt: number } | null = null;
const ogArticleCache = new Map<string, { article: RssNewsRow | null; cachedAt: number }>();

export function invalidateRssFeedCache(): void {
  rssXmlCache.clear();
  cachedFeedRows = null;
  ogArticleCache.clear();
}

function getSupabaseReadClient(): SupabaseClient | null {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key || key.trim() === '') {
    return null;
  }
  try {
    return createClient(url, key);
  } catch {
    return null;
  }
}

function stripInvalidXmlChars(str: string): string {
  // Strip XML 1.0 disallowed control characters while preserving \t, \n, \r
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

export function escapeXml(value?: string | null): string {
  if (!value) return '';
  return stripInvalidXmlChars(String(value))
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeHtmlAttr(value?: string | null): string {
  if (!value) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function stripHtml(raw?: string | null): string {
  if (!raw) return '';
  return String(raw)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function generateSlug(title?: string | null): string {
  if (!title) return '';
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 80);
}

const RFC822_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const RFC822_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function toRfc822Date(dateInput?: string | Date | null): string {
  const parsed = dateInput ? new Date(dateInput) : new Date();
  const date = Number.isNaN(parsed.getTime()) ? new Date() : parsed;

  const day = RFC822_DAYS[date.getUTCDay()];
  const dd = String(date.getUTCDate()).padStart(2, '0');
  const month = RFC822_MONTHS[date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const hh = String(date.getUTCHours()).padStart(2, '0');
  const mm = String(date.getUTCMinutes()).padStart(2, '0');
  const ss = String(date.getUTCSeconds()).padStart(2, '0');

  return `${day}, ${dd} ${month} ${year} ${hh}:${mm}:${ss} +0000`;
}

export function resolveAbsoluteCoverImage(row: Pick<RssNewsRow, 'title' | 'excerpt' | 'description' | 'category' | 'image_url' | 'image_urls'>): string {
  const candidates: (string | null | undefined)[] = [
    row.image_url,
    ...(Array.isArray(row.image_urls) ? row.image_urls : [])
  ];

  for (const rawCandidate of candidates) {
    if (!rawCandidate || typeof rawCandidate !== 'string') continue;
    let candidate = rawCandidate.trim();
    if (!candidate) continue;

    if (candidate.startsWith('/')) {
      candidate = `${SITE_BASE_URL}${candidate}`;
    }

    const ytThumb = extractYouTubeThumbnail(candidate);
    if (ytThumb) return ytThumb;

    const lower = candidate.toLowerCase();
    if (
      lower.includes('dicebear.com') ||
      lower.includes('placeholder') ||
      lower.includes('1x1') ||
      lower.endsWith('.svg') ||
      lower.includes('punch-logo') ||
      lower.includes('500x179') ||
      lower.includes('default-avatar')
    ) {
      continue;
    }

    if (candidate.includes('ichef.bbci.co.uk')) {
      candidate = candidate
        .replace(/\/ace\/standard\/\d+\//, '/ace/standard/1200/')
        .replace(/\/cpsprodpb\/[a-z0-9]+\/live\//, '/cpsprodpb/1200/live/')
        .replace(/\/branded_news\/\d+\//, '/branded_news/1200/');
    }

    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
    } catch {
      continue;
    }
  }

  return getContentSpecificImage(
    row.title || '',
    row.excerpt || row.description || '',
    row.category || ''
  );
}

export function buildArticleUrl(row: Pick<RssNewsRow, 'id' | 'slug' | 'title'>): string {
  const rawSlug =
    row.slug && String(row.slug).trim() !== ''
      ? String(row.slug).trim()
      : generateSlug(row.title) || String(row.id);

  return `${SITE_BASE_URL}/news/${encodeURIComponent(rawSlug)}`;
}

export async function extractFullText(url: string, rss = ''): Promise<string> { let best = rss || ''; try { const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 FideTVBot/1.0' }, signal: AbortSignal.timeout(8000) }); if (!r.ok) return best.slice(0, 20000); const html = (await r.text()).slice(0, 1500000); const ld = html.match(/"articleBody"\s*:\s*"((?:\.|[^"\])*)"/); const texts: string[] = []; if (ld) { try { texts.push(JSON.parse('"' + ld[1] + '"')); } catch { texts.push(ld[1]); } } const og = html.match(/property="og:description"[^>]*content="([^"]+)"/i); if (og) texts.push(og[1]); const paras = [...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => m[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()).filter((t) => t.length > 60); if (paras.length) texts.push(paras.join(' ')); texts.forEach((t) => { if (t.length > best.length) best = t; }); } catch {} return best.slice(0, 20000); } export function buildArticleExcerpt(row: Pick<RssNewsRow, 'title' | 'excerpt' | 'description' | 'content'>): string {
  const raw =
    (row.excerpt && String(row.excerpt).trim()) ||
    (row.description && String(row.description).trim()) ||
    String(row.title || '').trim();

  const cleaned = stripHtml(raw);
  if (cleaned.length <= 300) return cleaned;
  return `${cleaned.substring(0, 297).trim()}...`;
}

async function loadLocalWireFallback(limit = 50): Promise<RssNewsRow[]> {
  const candidatePaths = [
    path.resolve(process.cwd(), 'data', 'auto_blogs.json'),
    path.resolve(process.cwd(), 'public', 'auto_blogs.json')
  ];

  for (const filePath of candidatePaths) {
    try {
      const raw = await fs.readFile(filePath, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
          .filter((item: any) => item && item.title && item.is_published !== false)
          .sort((a: any, b: any) => {
            const ta = new Date(a.created_at || 0).getTime();
            const tb = new Date(b.created_at || 0).getTime();
            return tb - ta;
          })
          .slice(0, limit);
      }
    } catch {
      // Try next file path
    }
  }
  return [];
}

export async function fetchNewsRowsForRss(limit = RSS_FEED_LIMIT): Promise<RssNewsRow[]> {
  const safeLimit = Math.min(Math.max(1, limit), RSS_FEED_LIMIT);
  let dbRows: RssNewsRow[] = [];
  const client = getSupabaseReadClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('news')
        .select(NEWS_METADATA_COLUMNS)
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(safeLimit);

      if (error) {
        const msg = String(error.message || error);
        if (msg.includes('exceed_egress_quota') || msg.includes('restricted')) {
          markQuotaRestricted();
        }
        console.warn('[RSS] Supabase news query error:', msg);
      } else if (Array.isArray(data)) {
        recordSupabaseEgress('rss_feed_list', data);
        dbRows = data;
      }
    } catch (err: any) {
      console.warn('[RSS] Supabase news query exception:', err?.message || err);
    }
  }

  // Merge with synced local wire articles (matching /news parity) so newly ingested posts appear immediately
  const localRows = await loadLocalWireFallback(safeLimit);
  const byKey = new Map<string, RssNewsRow>();

  for (const row of localRows) {
    if (!row || !row.title) continue;
    const key = (row.slug && String(row.slug).trim()) || generateSlug(row.title) || String(row.id);
    byKey.set(key, row);
  }

  // Supabase rows always take precedence over local fallback for matching slug/id
  for (const row of dbRows) {
    if (!row || !row.title) continue;
    const key = (row.slug && String(row.slug).trim()) || generateSlug(row.title) || String(row.id);
    byKey.set(key, row);
  }

  return Array.from(byKey.values())
    .sort((a, b) => {
      const ta = new Date(a.created_at || a.updated_at || 0).getTime();
      const tb = new Date(b.created_at || b.updated_at || 0).getTime();
      return tb - ta;
    })
    .slice(0, safeLimit);
}

export function generateRssXml(items: RssNewsRow[], selfUrl = `${SITE_BASE_URL}/feed`): string {
  const sorted = [...items]
    .filter((row) => row && row.title && String(row.title).trim().length > 0)
    .sort((a, b) => {
      const ta = new Date(a.created_at || 0).getTime();
      const tb = new Date(b.created_at || 0).getTime();
      return tb - ta;
    })
    .slice(0, RSS_FEED_LIMIT);

  const lastBuildDate = sorted.length > 0
    ? toRfc822Date(sorted[0].updated_at || sorted[0].created_at)
    : toRfc822Date(new Date());

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>FideTV Global Wire</title>',
    `    <link>${SITE_BASE_URL}/news</link>`,
    '    <description>Real-time news syndication, breaking African and global headlines, broadcasting updates, and multimedia reporting from FideTV Global Wire.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfUrl)}" rel="self" type="application/rss+xml" />`
  ];

  for (const row of sorted) {
    const title = String(row.title).trim();
    const articleUrl = buildArticleUrl(row);
    const pubDate = toRfc822Date(row.created_at || row.updated_at);
    const excerpt = buildArticleExcerpt(row);
    const category = String(row.category || 'News').trim();
    const coverImageUrl = resolveAbsoluteCoverImage(row);

    lines.push('    <item>');
    lines.push(`      <title>${escapeXml(title)}</title>`);
    lines.push(`      <link>${escapeXml(articleUrl)}</link>`);
    lines.push(`      <guid isPermaLink="true">${escapeXml(articleUrl)}</guid>`);
    lines.push(`      <pubDate>${pubDate}</pubDate>`);
    lines.push(`      <description>${escapeXml(excerpt)}</description>`);
    lines.push(`      <category>${escapeXml(category)}</category>`);
    lines.push(`      <enclosure url="${escapeXml(coverImageUrl)}" length="0" type="image/jpeg" />`);
    lines.push(`      <media:content url="${escapeXml(coverImageUrl)}" type="image/jpeg" medium="image" />`);
    lines.push('    </item>');
  }

  lines.push('  </channel>');
  lines.push('</rss>');

  return lines.join('\n') + '\n';
}

export async function getCachedRssFeedXml(
  selfUrl = `${SITE_BASE_URL}/feed`,
  forceRefresh = false
): Promise<string> {
  const now = Date.now();
  const cachedEntry = rssXmlCache.get(selfUrl);
  if (!forceRefresh && cachedEntry && now - cachedEntry.cachedAt < FEED_CACHE_TTL_MS) {
    recordCacheHit('rss_feed_xml');
    return cachedEntry.xml;
  }

  let rows: RssNewsRow[];
  if (!forceRefresh && cachedFeedRows && now - cachedFeedRows.cachedAt < FEED_CACHE_TTL_MS) {
    recordCacheHit('rss_feed_rows');
    rows = cachedFeedRows.rows;
  } else {
    rows = await fetchNewsRowsForRss(RSS_FEED_LIMIT);
    cachedFeedRows = { rows, cachedAt: now };
  }

  const xml = generateRssXml(rows, selfUrl);
  rssXmlCache.set(selfUrl, { xml, cachedAt: now });
  return xml;
}

export async function findArticleBySlugOrId(slug: string): Promise<RssNewsRow | null> {
  if (!slug || !slug.trim()) return null;
  const cleanSlug = slug.trim();
  const now = Date.now();

  const cached = ogArticleCache.get(cleanSlug);
  if (cached && now - cached.cachedAt < OG_ARTICLE_CACHE_TTL_MS) {
    recordCacheHit('og_article_meta');
    return cached.article;
  }

  const client = getSupabaseReadClient();
  if (client) {
    try {
      const { data: bySlug, error: slugErr } = await client
        .from('news')
        .select(NEWS_METADATA_COLUMNS)
        .eq('slug', cleanSlug)
        .eq('is_published', true)
        .limit(1)
        .maybeSingle();

      if (slugErr && String(slugErr.message || '').includes('exceed_egress_quota')) {
        markQuotaRestricted();
      }
      if (bySlug) {
        recordSupabaseEgress('og_article_meta', bySlug);
        if (ogArticleCache.size > 200) ogArticleCache.clear();
        ogArticleCache.set(cleanSlug, { article: bySlug, cachedAt: now });
        return bySlug;
      }

      // Also check UUID id match if slug looks like a UUID
      if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(cleanSlug)) {
        const { data: byId } = await client
          .from('news')
          .select(NEWS_METADATA_COLUMNS)
          .eq('id', cleanSlug)
          .eq('is_published', true)
          .limit(1)
          .maybeSingle();
        if (byId) {
          recordSupabaseEgress('og_article_meta', byId);
          if (ogArticleCache.size > 200) ogArticleCache.clear();
          ogArticleCache.set(cleanSlug, { article: byId, cachedAt: now });
          return byId;
        }
      }
    } catch {
      // Fall through to local wire fallback
    }
  }

  const localPosts = await loadLocalWireFallback(60);
  const normalized = generateSlug(cleanSlug);
  const matched =
    localPosts.find(
      (p) =>
        p.slug === cleanSlug ||
        p.id === cleanSlug ||
        (p.slug && generateSlug(p.slug) === normalized) ||
        generateSlug(p.title) === normalized
    ) || null;

  if (ogArticleCache.size > 200) ogArticleCache.clear();
  ogArticleCache.set(cleanSlug, { article: matched, cachedAt: now });
  return matched;
}

export function injectArticleOgIntoHtml(html: string, article: RssNewsRow): string {
  const articleUrl = buildArticleUrl(article);
  const headline = String(article.title || 'FideTV Global Wire').trim();
  const excerpt = buildArticleExcerpt(article);
  const imageUrl = resolveAbsoluteCoverImage(article);

  const safeTitle = escapeHtmlAttr(headline);
  const safeDesc = escapeHtmlAttr(excerpt.substring(0, 160));
  const safeUrl = escapeHtmlAttr(articleUrl);
  const safeImage = escapeHtmlAttr(imageUrl);

  let updated = html;
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle} | FideTV Media</title>`);
  updated = updated.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="article" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrl}" />`
  );
  updated = updated.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${safeImage}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  updated = updated.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${safeImage}" />`
  );

  return updated;
}

export function buildCrawlerFallbackHtml(article: RssNewsRow): string {
  const articleUrl = buildArticleUrl(article);
  const headline = String(article.title || 'FideTV Global Wire').trim();
  const excerpt = buildArticleExcerpt(article);
  const imageUrl = resolveAbsoluteCoverImage(article);

  const safeTitle = escapeHtmlAttr(headline);
  const safeDesc = escapeHtmlAttr(excerpt.substring(0, 160));
  const safeUrl = escapeHtmlAttr(articleUrl);
  const safeImage = escapeHtmlAttr(imageUrl);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>${safeTitle} | FideTV Media</title>
    <meta name="description" content="${safeDesc}" />
    <link rel="canonical" href="${safeUrl}" />
    <link rel="alternate" type="application/rss+xml" title="FideTV Global Wire" href="https://fidetv.online/feed" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:url" content="${safeUrl}" />
    <meta property="og:image" content="${safeImage}" />
    <meta property="og:site_name" content="FideTV Media" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeImage}" />
  </head>
  <body>
    <h1>${safeTitle}</h1>
    <p>${safeDesc}</p>
    <p><a href="${safeUrl}">Read full article on FideTV Media</a></p>
  </body>
</html>`;
}
