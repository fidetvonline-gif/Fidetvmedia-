// Live news API for Vercel serverless routes (/api/news/*).
// The Express app in server.ts is not deployed as a Vercel function, so
// these routes read the Supabase `news` table directly (same env vars
// and column set as the working /feed route in server/rssFeed.ts).
// Bounded, metadata-only list queries keep egress small.

const CORE_COLUMNS =
  'id,slug,title,excerpt,description,category,image_url,image_urls,is_published,created_at';
// Newly added optional columns; if any is missing in Supabase the query
// is retried with CORE_COLUMNS so the list never breaks on schema drift.
const LIST_COLUMNS = CORE_COLUMNS + ',read_time,source_name,source_url';
const DETAIL_COLUMNS = LIST_COLUMNS + ',content';

function supabaseConfig() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error('Supabase is not configured');
  return { url: url.replace(/\/+$/, ''), key };
}

async function queryNews(select: string, params: Record<string, string>) {
  const { url, key } = supabaseConfig();
  const search = new URLSearchParams({
    select,
    is_published: 'eq.true',
    order: 'created_at.desc',
    ...params,
  });
  const response = await fetch(`${url}/rest/v1/news?${search.toString()}`, {
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'count=exact',
    },
  });
  if (!response.ok) {
    throw new Error(`Supabase news query failed (${response.status})`);
  }
  const rows = await response.json();
  const range = response.headers.get('content-range') || '';
  const total = Number(range.split('/')[1]) || (Array.isArray(rows) ? rows.length : 0);
  return { rows: Array.isArray(rows) ? rows : [], total };
}

async function queryWithFallback(select: string, params: Record<string, string>) {
  try {
    return await queryNews(select, params);
  } catch (error) {
    if (select === CORE_COLUMNS) throw error;
    return queryNews(CORE_COLUMNS, params);
  }
}

function mapPost(row: any, includeContent = false) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || row.description || '',
    description: row.description || row.excerpt || '',
    content: includeContent ? row.content || row.description || row.excerpt || '' : '',
    author: row.author || 'FideTV News Desk',
    category: row.category || 'News',
    image_url: row.image_url || '',
    image_urls: Array.isArray(row.image_urls) ? row.image_urls : [],
    read_time: row.read_time || 3,
    source_name: row.source_name || '',
    source_url: row.source_url || '',
    is_published: row.is_published !== false,
    // Supabase `news` has no published_at column; created_at is the
    // publication time (autoblog inserts rows when stories publish).
    published_at: row.created_at,
    created_at: row.created_at,
  };
}

function clampInt(value: unknown, fallback: number, min: number, max: number) {
  const parsed = Number(Array.isArray(value) ? value[0] : value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.floor(parsed)));
}

export async function handleNewsList(req: any, res: any, allowPost = false) {
  const page = clampInt(req.query?.page, 1, 1, 10000);
  const limit = clampInt(req.query?.limit, 30, 1, 50);
  if (req.method !== 'GET' && !(allowPost && req.method === 'POST')) {
    res.setHeader('Allow', allowPost ? 'GET, POST' : 'GET');
    return res.status(405).json({ error: 'Method not allowed', posts: [] });
  }
  try {
    const { rows, total } = await queryWithFallback(LIST_COLUMNS, {
      limit: String(limit),
      offset: String((page - 1) * limit),
    });
    res.setHeader('Cache-Control', 'public, s-maxage=120, stale-while-revalidate=600');
    return res.status(200).json({
      posts: rows.map((row: any) => mapPost(row)),
      total,
      page,
      limit,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (error) {
    console.error('News list failed:', error);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      error: 'News is temporarily unavailable. Please try again shortly.',
      posts: [],
      total: 0,
      page,
      limit,
      totalPages: 0,
    });
  }
}

export async function handleNewsDetail(req: any, res: any) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const slug = String(Array.isArray(req.query?.slug) ? req.query.slug[0] : req.query?.slug || '');
  if (!slug) return res.status(400).json({ error: 'Missing story slug' });
  try {
    const { rows } = await queryWithFallback(DETAIL_COLUMNS, {
      slug: `eq.${slug}`,
      limit: '1',
    });
    if (!rows.length) return res.status(404).json({ error: 'Story not found' });
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json(mapPost(rows[0], true));
  } catch (error) {
    console.error('News detail failed:', error);
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'This story is temporarily unavailable. Please try again shortly.' });
  }
}
