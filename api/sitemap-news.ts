import type { IncomingMessage, ServerResponse } from 'http';
import { createClient } from '@supabase/supabase-js';
const BASE = 'https://fidetv.online';
let cache: { xml: string; at: number } | null = null;
const TTL = 30 * 60 * 1000;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
async function build(): Promise<string> {
  let rows: any[] = [];
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (url && key) {
    try {
      const sb = createClient(url, key);
      const { data, error } = await sb.from('news').select('id, slug, title, image_url, created_at').eq('is_published', true).order('created_at', { ascending: false }).limit(100);
      if (!error && Array.isArray(data)) rows = data;
    } catch {}
  }
  const lines = ['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'];
  for (const r of rows) {
    const slug = r.slug || r.id; if (!slug) continue;
    const last = r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
    lines.push('  <url>', `    <loc>${BASE}/news/${encodeURIComponent(slug)}</loc>`, `    <lastmod>${last}</lastmod>`, '    <changefreq>daily</changefreq>', '    <priority>0.85</priority>');
    if (r.image_url && String(r.image_url).startsWith('http')) { lines.push('    <image:image>', `      <image:loc>${esc(String(r.image_url))}</image:loc>`, `      <image:title>${esc(String(r.title || ''))}</image:title>`, '    </image:image>'); }
    lines.push('  </url>');
  }
  lines.push('</urlset>'); return lines.join('\n') + '\n';
}
export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  try {
    if (!cache || Date.now() - cache.at > TTL) cache = { xml: await build(), at: Date.now() };
    res.statusCode = 200; res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=3600, stale-while-revalidate=600');
    res.setHeader('X-Content-Type-Options', 'nosniff'); res.end(cache.xml);
  } catch {
    res.statusCode = 200; res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.end('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>\n');
  }
}
