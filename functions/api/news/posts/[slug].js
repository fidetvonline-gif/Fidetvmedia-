import { WORKER_API, enrichPost, enrichPosts, jsonResponse } from '../_enrich.js';

// Same-origin single story. Proxies the Worker/D1 API and fills in
// the story's missing featured image and playable video from its own
// source page (og:image / og:video) so the article shows its media.
export async function onRequestGet({ params }) {
  const slug = params.slug;
  try {
    const res = await fetch(`${WORKER_API}/api/news/posts/${encodeURIComponent(slug)}`, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return jsonResponse({ error: 'Not found' }, 404);
    const data = await res.json();
    if (data?.post) {
      await enrichPost(data.post);
      if (Array.isArray(data.relatedPosts)) await enrichPosts(data.relatedPosts, 3);
    }
    return jsonResponse(data);
  } catch {
    return jsonResponse({ error: 'Not found' }, 404);
  }
}
