import { handleNewsDetail } from '../../../server/newsPostsApi.js';

export default async function handler(req: any, res: any) {
  return handleNewsDetail(req, res);
}
