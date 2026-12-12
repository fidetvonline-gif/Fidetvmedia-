import type { IncomingMessage, ServerResponse } from 'http';
import { getCachedRssFeedXml } from '../server/rssFeed.js';

export default async function handler(
  req: IncomingMessage & { url?: string },
  res: ServerResponse
) {
  try {
    const reqUrl = new URL(req.url || '/feed', 'https://fidetv.online');
    const isRssXml = reqUrl.pathname === '/rss.xml' || reqUrl.searchParams.get('format') === 'rss';
    const forceRefresh = reqUrl.searchParams.get('refresh') === 'true' || reqUrl.searchParams.get('refresh') === '1';
    const selfUrl = isRssXml
      ? 'https://fidetv.online/rss.xml'
      : 'https://fidetv.online/feed';

    const xml = await getCachedRssFeedXml(selfUrl, forceRefresh);

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      forceRefresh
        ? 'no-store, no-cache, must-revalidate'
        : 'public, max-age=600, s-maxage=600, stale-while-revalidate=120'
    );
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(xml);
  } catch (err: any) {
    console.error('[Vercel /api/feed Error]', err?.message || err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Error generating RSS feed');
  }
}
