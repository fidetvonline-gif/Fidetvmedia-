// Sitemap index: main pages/news plus How-To chunks of 10,000 URLs.
// Keeps every child sitemap well under search engine limits as How-To grows.
import HOW_TO_SLUGS from './how-to-slugs.json';
const SITE = 'https://fidetv.online';
const CHUNK = 10000;
export async function onRequestGet() {
  const today = new Date().toISOString().slice(0, 10);
  const chunks = Math.max(1, Math.ceil(HOW_TO_SLUGS.length / CHUNK));
  const entries = [`${SITE}/sitemaps/main.xml`];
  for (let i = 1; i <= chunks; i++) entries.push(`${SITE}/sitemaps/how-to-${i}.xml`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries.map((loc) => `  <sitemap><loc>${loc}</loc><lastmod>${today}</lastmod></sitemap>`).join('\n') +
    `\n</sitemapindex>\n`;
  return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=1800, s-maxage=1800', 'x-howto-guides': String(HOW_TO_SLUGS.length) } });
}
