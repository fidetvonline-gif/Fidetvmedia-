import type { IncomingMessage, ServerResponse } from 'http';
import fs from 'fs/promises';
import { createClient } from '@supabase/supabase-js';
import { BUNDLED_CHANNELS } from '../server/channelsCatalog.js';
import { isQuotaRestricted, markQuotaRestricted, recordCacheHit, recordSupabaseEgress } from '../server/egressMonitor.js';

const CACHE_TTL_MS = 10 * 60 * 1000;
let cachedCatalog: { data: any[]; cachedAt: number; source: string } | null = null;

async function loadStaticCatalog(): Promise<any[]> {
  // Check /tmp cache only if manually refreshed in this lambda instance
  try {
    const raw = await fs.readFile('/tmp/channels.json', 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > BUNDLED_CHANNELS.length) {
      return parsed;
    }
  } catch {
    // Use statically bundled catalog compiled directly into this function
  }
  return BUNDLED_CHANNELS;
}

async function fetchPaginatedSupabaseChannels(): Promise<any[]> {
  if (isQuotaRestricted()) {
    return [];
  }

  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];

  try {
    const supabase = createClient(url, key);
    const pageSize = 1000;
    const maxPages = 5;
    const rows: any[] = [];

    for (let pageIndex = 0; pageIndex < maxPages; pageIndex++) {
      const from = pageIndex * pageSize;
      const to = from + pageSize - 1;
      const { data, error } = await supabase
        .from('tv_channels')
        .select('id, name, category, url, thumbnail, stream_type, is_active, order_index, description')
        .eq('is_active', true)
        .order('order_index')
        .range(from, to);

      if (error) {
        if (String(error.message || '').includes('exceed_egress_quota')) {
          markQuotaRestricted();
        }
        break;
      }

      if (!Array.isArray(data) || data.length === 0) {
        break;
      }

      recordSupabaseEgress('tv_channels', data);
      rows.push(...data);

      if (data.length < pageSize) {
        break;
      }
    }

    return rows;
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
    const requestedLimit = parseInt(reqUrl.searchParams.get('limit') || '1000', 10);
    const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(1, requestedLimit), 15000) : 1000;
    const page = Math.max(1, parseInt(reqUrl.searchParams.get('page') || '1', 10) || 1);

    const now = Date.now();
    let combined: any[] = [];
    let source = 'cache';

    if (!forceRefresh && !isLocalMode && cachedCatalog && now - cachedCatalog.cachedAt < CACHE_TTL_MS) {
      recordCacheHit('tv_channels');
      combined = cachedCatalog.data;
      source = cachedCatalog.source;
    } else {
      const staticCatalog = await loadStaticCatalog();
      const dbList = isLocalMode ? [] : await fetchPaginatedSupabaseChannels();

      const urlMap = new Map<string, any>();
      for (const ch of dbList) {
        if (ch?.url && !urlMap.has(ch.url)) {
          urlMap.set(ch.url, ch);
        }
      }
      for (const ch of staticCatalog) {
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
      source = dbList.length > 0 ? 'database+bundled_catalog' : 'bundled_catalog';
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
