import type { IncomingMessage, ServerResponse } from 'http';
import { handleMediaDownload } from '../server/media/downloader.js';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const parsed = new URL(req.url || '/', 'https://fidetv.online');
  (req as any).query = Object.fromEntries(parsed.searchParams.entries());
  if (!(req as any).body) (req as any).body = {};
  const anyRes = res as any;
  if (typeof anyRes.status !== 'function') {
    anyRes.status = (code: number) => {
      res.statusCode = code;
      return anyRes;
    };
  }
  if (typeof anyRes.json !== 'function') {
    anyRes.json = (payload: unknown) => {
      if (!res.headersSent) res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify(payload));
      return anyRes;
    };
  }
  if (typeof anyRes.redirect !== 'function') {
    anyRes.redirect = (code: number, location: string) => {
      res.statusCode = code;
      res.setHeader('Location', location);
      res.end();
      return anyRes;
    };
  }
  await handleMediaDownload(req as any, anyRes);
}
