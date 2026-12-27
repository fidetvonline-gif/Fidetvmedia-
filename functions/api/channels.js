// Serves the channel catalog as JSON (previously /api/channels returned the SPA HTML shell).
export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') || '10000', 10) || 10000, 1), 20000);
  try {
    const assetUrl = new URL('/data/channels.json', url.origin);
    const res = env?.ASSETS ? await env.ASSETS.fetch(assetUrl) : await fetch(assetUrl);
    if (!res.ok) throw new Error('catalog unavailable');
    const all = await res.json();
    const channels = (Array.isArray(all) ? all : all.channels || []).slice(0, limit);
    return Response.json({ channels, total: Array.isArray(all) ? all.length : channels.length }, { headers: { 'cache-control': 'public, max-age=3600' } });
  } catch {
    return Response.json({ channels: [], total: 0 }, { status: 200, headers: { 'cache-control': 'no-store' } });
  }
}
