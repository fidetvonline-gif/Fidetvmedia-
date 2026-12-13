import type { IncomingMessage, ServerResponse } from 'http';
import { analyzeDirectUrl } from '../../server/media/adapters/direct-url.js';

const FRIENDLY_ERROR =
  "That video couldn't be saved. Check the link, make sure it's your own or public content, and try again.";

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(payload));
}

async function readBody(req: IncomingMessage): Promise<any> {
  const existing = (req as any).body;
  if (existing) {
    return typeof existing === 'string' ? JSON.parse(existing) : existing;
  }
  const chunks: Buffer[] = [];
  for await (const chunk of req as AsyncIterable<Buffer>) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { success: false, error: FRIENDLY_ERROR });
    return;
  }
  try {
    const body = await readBody(req);
    const url = typeof body?.url === 'string' ? body.url.trim() : '';
    if (!url) {
      sendJson(res, 400, { success: false, error: 'Please enter a valid media URL.' });
      return;
    }
    const isDirectFile =
      /\.(mp4|mp3|webm|wav|ogg|m4a|flac|mov|avi|mkv|jpg|jpeg|png|webp|gif)(?:\?|$)/i.test(url);
    if (isDirectFile) {
      const direct = await analyzeDirectUrl(url).catch(() => null);
      if (direct) {
        sendJson(res, 200, { success: true, media: direct });
        return;
      }
      sendJson(res, 400, { success: false, error: FRIENDLY_ERROR });
      return;
    }
    const { analyzeMedia } = await import('../../server/media/index.js');
    const result = await analyzeMedia(url);
    if (!result?.success || !result.media) {
      sendJson(res, 400, { success: false, error: FRIENDLY_ERROR });
      return;
    }
    sendJson(res, 200, { success: true, media: result.media });
  } catch (err: any) {
    console.error('[api/media/analyze]', err?.message || err);
    sendJson(res, 400, { success: false, error: FRIENDLY_ERROR });
  }
}
