import axios from 'axios';
import { MediaMetadata } from '../types.js';
import { validateUrlSecurity, sanitizeFilename } from '../validator.js';
import { detectMediaType, extractFilename, extractImageDimensions } from '../detector.js';

export async function analyzeDirectUrl(url: string): Promise<MediaMetadata | null> {
  const security = await validateUrlSecurity(url);
  if (!security.valid) {
    throw new Error(security.error || 'This resource is not publicly accessible.');
  }

  const parsedUrl = new URL(url);
  const commonHeaders = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Referer': parsedUrl.origin + '/',
    'Accept': '*/*',
    'Range': 'bytes=0-1023'
  };

  let contentType = '';
  let contentLength = 0;
  let contentDisposition = '';
  let headerBuffer: Buffer | null = null;

  try {
    const res = await axios.get(url, {
      headers: commonHeaders,
      responseType: 'arraybuffer',
      timeout: 5000,
      maxRedirects: 5,
      validateStatus: (status) => status < 400
    });

    contentType = String(res.headers['content-type'] || '');
    contentDisposition = String(res.headers['content-disposition'] || '');

    const contentRange = String(res.headers['content-range'] || '');
    if (contentRange) {
      const match = contentRange.match(/\/(\d+)$/);
      if (match && match[1]) {
        contentLength = parseInt(match[1], 10);
      }
    }

    if (!contentLength && res.headers['content-length']) {
      contentLength = parseInt(String(res.headers['content-length']), 10);
    }

    headerBuffer = Buffer.from(res.data);
  } catch (err: any) {
    // If range request fails, try normal GET without range
    try {
      const fallbackRes = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Referer': parsedUrl.origin + '/',
          'Accept': '*/*'
        },
        responseType: 'arraybuffer',
        timeout: 5000,
        maxRedirects: 5,
        validateStatus: (status) => status < 400
      });

      contentType = String(fallbackRes.headers['content-type'] || '');
      contentDisposition = String(fallbackRes.headers['content-disposition'] || '');
      contentLength = parseInt(String(fallbackRes.headers['content-length'] || '0'), 10);
      headerBuffer = Buffer.from(fallbackRes.data);
    } catch (fallbackErr) {
      return null;
    }
  }

  // Reject text/html, application/json, and m3u8 playlists
  const lowerUrl = url.toLowerCase();
  if (
    contentType.includes('text/html') ||
    contentType.includes('application/json') ||
    contentType.includes('mpegurl') ||
    lowerUrl.includes('.m3u8')
  ) {
    return null;
  }

  const hasMediaExtension = /\.(mp4|mp3|webm|wav|ogg|m4a|flac|mov|avi|mkv|jpg|jpeg|png|webp|gif)(?:\?|$)/i.test(url);
  const isMediaContentType = contentType.startsWith('video/') || contentType.startsWith('audio/') || contentType.startsWith('image/') || contentType.includes('application/octet-stream');

  if (!hasMediaExtension && !isMediaContentType) {
    return null;
  }

  let filename = extractFilename(url, contentDisposition);
  filename = sanitizeFilename(filename);

  const { type, format } = detectMediaType(contentType, filename);

  let dimensions: { width?: number; height?: number } = {};
  if (type === 'image' && headerBuffer) {
    dimensions = extractImageDimensions(headerBuffer);
  }

  const thumbnail = type === 'image' ? url : undefined;

  return {
    type,
    mimeType: contentType || 'application/octet-stream',
    filename,
    size: contentLength || (headerBuffer ? headerBuffer.length : 0),
    format,
    thumbnail,
    width: dimensions.width,
    height: dimensions.height,
    downloadUrl: url,
    sourceUrl: url,
    platform: 'Direct Media'
  };
}
