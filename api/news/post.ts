import { handleNewsDetail } from '../../server/newsPostsApi.js';

// Reached via the vercel.json rewrite /api/news/posts/:slug ->
// /api/news/post?slug=:slug (Vercel cannot serve both posts.ts and
// a posts/ folder for the list + detail routes).
export default async function handler(req: any, res: any) {
  return handleNewsDetail(req, res);
}
