import type { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs/promises';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { M3UService } from '../src/services/m3uService.js';

const CACHE_TTL_MS = 10 * 60 * 1000;
let cachedCatalog: { data: any[]; cachedAt: number; source: string } | null = null;

async function loadBundledCatalog(): Promise<any[]> {
  const candidates = [
    path.join(process.cwd(), 'public', 'data', 'channels.json'),
    path.join(process.cwd(), 'dist', 'data', 'channels.json'),
    path.join(process.cwd(), 'src', 'data', 'channels.json'),
    '/tmp/channels.json'
  ];

  for (const filePath of candidates) {
    try {
      const raw = await fs.readFile(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    } catch {
      // Try next path
    }
  }

  try {
    const parsed = await M3UService.fetchAndParse('https://iptv-org.github.io/iptv/index.m3u', 'IPTV-org Index');
    const playable = M3UService.filterPlayable(parsed).map((c) => ({
      id: c.id,
      name: c.name,
      category: c.category || 'General',
      url: c.url,
      logo: c.logo || '',
      country: c.country || '',
      stream_type: String(c.stream_type || 'hls').toLowerCase()
    }));
    if (playable.length > 0) {
      fs.writeFile('/tmp/channels.json', JSON.stringify(playable)).catch(() => {});
    }
    return playable;
  } catch {
    return [];
  }
}

async function fetchSupabaseChannels(): Promise<any[]> {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  try {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from('tv_channels')
      .select('id, name, category, url, thumbnail, stream_type, is_active, order_index, description')
      .eq('is_active', true)
      .order('order_index')
      .limit(500);

    if (error || !Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

export default async function handler(
  req: IncomingMessage & { url?: string },
  res: ServerResponse
) {
  try {
    const reqUrl = new URL(req.url || '/api/channels', 'https://fidetv.online');
    const isLocalMode = reqUrl.searchParams.get('local') === '1' || reqUrl.pathname.endsWith('/local');
    const forceRefresh = reqUrl.searchParams.get('refresh') === 'true';
    const category = (reqUrl.searchParams.get('category') || '').trim();
    const country = (reqUrl.searchParams.get('country') || '').trim().toUpperCase();
    const search = (reqUrl.searchParams.get('search') || '').trim().toLowerCase();
    const requestedLimit = parseInt(reqUrl.searchParams.get('limit') || '500', 10);
    const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(1, requestedLimit), 10000) : 500;
    const page = Math.max(1, parseInt(reqUrl.searchParams.get('page') || '1', 10) || 1);

    const now = Date.now();
    let combined: any[] = [];
    let source = 'cache';

    if (!forceRefresh && !isLocalMode && cachedCatalog && now - cachedCatalog.cachedAt < CACHE_TTL_MS) {
      combined = cachedCatalog.data;
      source = cachedCatalog.source;
    } else {
      const [dbList, catalog] = await Promise.all([
        isLocalMode ? Promise.resolve([]) : fetchSupabaseChannels(),
        loadBundledCatalog()
      ]);

      const urlMap = new Map<string, any>();
      for (const ch of dbList) {
        if (ch?.url && !urlMap.has(ch.url)) {
          urlMap.set(ch.url, ch);
        }
      }
      for (const ch of catalog) {
        if (ch?.url && !urlMap.has(ch.url)) {
          urlMap.set(ch.url, {
            id: ch.id,
            name: ch.name,
            category: ch.category || 'General',
            url: ch.url,
            thumbnail: ch.thumbnail || ch.logo || '',
            logo: ch.logo || ch.thumbnail || '',
            country: ch.country || '',
            stream_type: String(ch.stream_type || 'hls').toLowerCase(),
            is_active: true,
            description: ch.country ? `${ch.category || 'Live TV'} • ${ch.country}` : (ch.category || 'Live TV Stream')
          });
        }
      }

      combined = Array.from(urlMap.values());
      source = dbList.length > 0 ? 'database+m3u_catalog' : 'm3u_catalog';
      if (!isLocalMode && combined.length > 0) {
        cachedCatalog = { data: combined, cachedAt: now, source };
      }
    }

    let filtered = combined;
    if (category && category !== 'All') {
      const catLower = category.toLowerCase();
      filtered = filtered.filter((c) => (c.category || '').toLowerCase().includes(catLower));
    }
    if (country) {
      filtered = filtered.filter((c) => (c.country || '').toUpperCase() === country);
    }
    if (search) {
      filtered = filtered.filter(
        (c) =>
          (c.name || '').toLowerCase().includes(search) ||
          (c.category || '').toLowerCase().includes(search) ||
          (c.country || '').toLowerCase().includes(search)
      );
    }

    const start = isLocalMode ? (page - 1) * limit : 0;
    const paged = filtered.slice(start, start + limit);

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Cache-Control',
      forceRefresh
        ? 'no-store, no-cache, must-revalidate'
        : 'public, max-age=300, s-maxage=600, stale-while-revalidate=120'
    );
    res.end(
      JSON.stringify({
        channels: paged,
        total: filtered.length,
        total_channels: filtered.length,
        page,
        limit,
        source
      })
    );
  } catch (err: any) {
    console.error('[Vercel /api/channels Error]', err?.message || err);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: 'Failed to load channels' }));
  }
}
