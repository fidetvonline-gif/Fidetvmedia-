import { WORKER_API, enrichPosts, jsonResponse } from './_enrich.js';

// Same-origin news list. Proxies the Worker/D1 API and fills in any
// story's missing featured image from that story's own source page,
// so cards show the story's real picture. Also translates the
// frontend's page number into the Worker's offset.
export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const limit = Math.min(30, Math.max(1, parseInt(url.searchParams.get('limit') || '24', 10) || 24));
  const page = Math.max(1, parseInt(url.searchParams.get('page') || '1', 10) || 1);
  const params = new URLSearchParams();
  params.set('limit', String(limit));
  params.set('offset', String((page - 1) * limit));
  const category = url.searchParams.get('category');
  if (category) params.set('category', category);

  try {
    const res = await fetch(`${WORKER_API}/api/news/posts?${params.toString()}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return jsonResponse([], 200);
    const data = await res.json();
    const posts = Array.isArray(data) ? data : Array.isArray(data?.posts) ? data.posts : [];
    await enrichPosts(posts);
    return jsonResponse(posts);
  } catch {
    return jsonResponse([], 200);
  }
}
