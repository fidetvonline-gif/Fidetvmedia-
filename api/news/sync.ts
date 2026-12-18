import { handleNewsList } from '../../server/newsPostsApi.js';

// Autoblog ingestion writes straight to Supabase, so "sync" simply
// returns the latest published stories for the UI to refresh from.
export default async function handler(req: any, res: any) {
  return handleNewsList(req, res, true);
}
