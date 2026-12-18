import { handleNewsList } from '../../server/newsPostsApi.js';

export default async function handler(req: any, res: any) {
  return handleNewsList(req, res);
}
