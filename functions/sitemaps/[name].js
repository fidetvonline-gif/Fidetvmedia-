// Dynamic sitemap: static pages plus the latest published news articles.
// Bounded and cached to protect D1 limits:
// - at most 4 API pages x 30 posts = 120 articles per regeneration
// - the generated XML is cached at the edge for 30 minutes
// - API subrequests are also edge-cached for 30 minutes
// So D1 sees at most 4 bounded list queries per cache window per colo,
// regardless of how often crawlers request /sitemap.xml.

import HOW_TO_SLUGS from '../how-to-slugs.json';

const SITE = 'https://fidetv.online';
const NEWS_API = 'https://fidetv-test-api.fidetvonline.workers.dev/api/news/posts';
const PAGE_SIZE = 30; // API maximum
const MAX_PAGES = 4; // hard cap: 120 articles
const CACHE_SECONDS = 1800;

const STATIC_PAGES = [
  ['/', 'daily', '1.0'],
  ['/live', 'always', '0.9'],
  ['/live-scores', 'always', '0.9'],
  ['/tools', 'weekly', '0.9'],
  ['/match-centre', 'daily', '0.9'],
  ['/tools/cv-builder', 'monthly', '0.8'],
  ['/tools/invoice-maker', 'monthly', '0.8'],
  ['/tools/whatsapp-link', 'monthly', '0.8'],
  ['/tools/passport-photo', 'monthly', '0.8'],
  ['/how-to', 'weekly', '0.9'],
  ['/book', 'monthly', '0.9'],
  ['/news', 'always', '0.9'], ['/movies', 'daily', '0.9'], ['/movies/actor/ruthkadiri247', 'daily', '0.8'], ['/movies/actor/maurice-sam-tv', 'daily', '0.8'], ['/movies/actor/sonia-uche-tv', 'daily', '0.8'], ['/movies/actor/uche-montana-tv', 'daily', '0.8'], ['/movies/actor/mercyjohnsonokojie-tv', 'daily', '0.8'], ['/movies/actor/ini-edo-tv', 'daily', '0.8'], ['/movies/actor/destinyetiko-tv', 'daily', '0.8'], ['/movies/actor/omoni-oboli-tv', 'daily', '0.8'],
  ['/services', 'weekly', '0.9'],
  ['/broadcast-hub', 'weekly', '0.8'],
  ['/advertise', 'monthly', '0.8'],
  ['/about', 'monthly', '0.7'],
  ['/contact', 'monthly', '0.7'],
  ['/policies', 'yearly', '0.4'],
  ['/content', 'daily', '0.8'],
  ['/fidesave', 'daily', '0.7'],
  ['/booking', 'monthly', '0.7'],
  ['/downloader', 'daily', '0.7'],
  ['/download', 'monthly', '0.7'],
  ['/partner', 'monthly', '0.6'],
  ['/watch-live-tv-nigeria', 'monthly', '0.6'],
  ['/website-design-nigeria', 'monthly', '0.6'],
];

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function isoDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString().slice(0, 10);
}

async function fetchPage(offset) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${NEWS_API}?limit=${PAGE_SIZE}&offset=${offset}`, {
      headers: { accept: 'application/json' },
      signal: controller.signal,
      cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.posts || data.data || [];
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function buildSitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = STATIC_PAGES.map(
    ([path, changefreq, priority]) =>
      `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`
  );

  const pages = await Promise.all(
    Array.from({ length: MAX_PAGES }, (_, i) => fetchPage(i * PAGE_SIZE))
  );
  const seen = new Set();
  let articleCount = 0;
  for (const post of pages.flat()) {
    if (articleCount >= PAGE_SIZE * MAX_PAGES) break;
    const slug = post && post.slug;
    if (!slug || seen.has(slug) || !/^[a-z0-9][a-z0-9-]*$/i.test(slug)) continue;
    seen.add(slug);
    const lastmod = isoDate(post.updated_at || post.published_at || post.created_at) || today;
    const image = post.image_url || post.image || post.thumbnail;
    const imageTag = image
      ? `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`
      : '';
    urls.push(
      `  <url><loc>${SITE}/news/${escapeXml(slug)}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority>${imageTag}</url>`
    );
    articleCount += 1;
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
    urls.join('\n') +
    `\n</urlset>\n`;
  return { xml, articleCount };
}

const CHUNK = 10000;
function howToChunk(name) {
  const m = /^how-to-(\d+)\.xml$/.exec(name || '');
  if (!m) return null;
  const start = (Number(m[1]) - 1) * CHUNK;
  const slugs = HOW_TO_SLUGS.slice(start, start + CHUNK);
  if (!slugs.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  const urls = slugs.map((slug) => `  <url><loc>${SITE}/how-to/${slug}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

export async function onRequestGet(context) {
  const name = context.params?.name;
  if (name && name !== 'main.xml') {
    const xml = howToChunk(name);
    if (!xml) return new Response('Not found', { status: 404 });
    return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=1800, s-maxage=1800' } });
  }
  const cache = caches.default;
  const cacheKey = new Request(new URL(`/sitemap-v${HOW_TO_SLUGS.length}.xml`, context.request.url).toString(), {
    method: 'GET',
  });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const { xml, articleCount } = await buildSitemap();
  // If the news API was unreachable, cache only briefly so articles return soon.
  const ttl = articleCount > 0 ? CACHE_SECONDS : 300;
  const response = new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': `public, max-age=${ttl}, s-maxage=${ttl}, stale-while-revalidate=86400`,
      'x-sitemap-articles': String(articleCount),
    },
  });
  context.waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
