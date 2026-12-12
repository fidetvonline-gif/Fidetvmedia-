import type { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs/promises';
import path from 'path';
import {
  findArticleBySlugOrId,
  injectArticleOgIntoHtml,
  buildCrawlerFallbackHtml
} from '../server/rssFeed.js';

export default async function handler(
  req: IncomingMessage & { url?: string },
  res: ServerResponse
) {
  try {
    const reqUrl = new URL(req.url || '/', 'https://fidetv.online');
    const slug = decodeURIComponent(reqUrl.searchParams.get('slug') || '').trim();
    const article = slug ? await findArticleBySlugOrId(slug) : null;

    const candidateHtmlPaths = [
      path.join(process.cwd(), 'dist', 'index.html'),
      path.join(process.cwd(), 'index.html')
    ];

    for (const htmlPath of candidateHtmlPaths) {
      try {
        let html = await fs.readFile(htmlPath, 'utf-8');
        if (article) {
          html = injectArticleOgIntoHtml(html, article);
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=900, stale-while-revalidate=120');
        return res.end(html);
      } catch {
        // Try next candidate HTML path
      }
    }

    if (article) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=900, stale-while-revalidate=120');
      return res.end(buildCrawlerFallbackHtml(article));
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Article not found');
  } catch (err: any) {
    console.error('[Vercel /api/og Error]', err?.message || err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    return res.end('Error rendering article metadata');
  }
}
