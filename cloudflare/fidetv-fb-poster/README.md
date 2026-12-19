# fidetv-fb-poster

Free Make replacement: posts FideTv Blog stories to the FideTv Blog Facebook Page (100227588468337).

- Cron: every 2 hours (`0 */2 * * *`), up to 10 posts per run (hard cap in code; `FB_BATCH_LIMIT` starts at 1 for testing).
- Source: D1 `fidetv-test-db` `news` table, published in the last 2 days, story cover required (`image_url` / first `image_urls`).
- Caption: hook, headline, summary, `https://fidetv.online/news/<slug>` link, hashtags. Photo post via Graph API `/{page-id}/photos` with the cover image.
- Dedupe: D1 `facebook_posts` table, slug primary key, claimed before calling Meta. `failed` may retry; `unknown` (network outcome unclear) never auto-retries, so no duplicate public posts.
- Cost: 12 cron runs/day, a few D1 reads/writes per run - well inside Cloudflare Workers/D1 free limits.

## Safety / cutover

Defaults are OFF: `FB_POSTING_ENABLED=false`, `FB_PUBLISHED=false`, batch 1.
Keep Make ON until a test batch is verified. Test first with `FB_PUBLISHED=false`
(unpublished photo, no public duplicate), verify the photo/caption, then set
`FB_PUBLISHED=true`, raise `FB_BATCH_LIMIT` to 10, and only then switch Make off.

## Secret

`FB_PAGE_ACCESS_TOKEN` must exist only as a Cloudflare Worker secret
(Settings > Variables and Secrets). Never commit or report its value.
`GET /` reports only whether it is configured. `GET /preview?limit=10`
shows the next candidate captions/covers without posting.

Worker URL: https://fidetv-fb-poster.fidetvonline.workers.dev/
