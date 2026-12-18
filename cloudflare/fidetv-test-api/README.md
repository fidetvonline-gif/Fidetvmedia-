# fidetv-test-api (TEST)

Cloudflare Worker for the FideTV test news API. Bound to D1 `fidetv-test-db` as `DB`.

- `GET /api/news/posts` - published news from D1 (limit max 30, offset, category)
- `GET /feed` - cached RSS feed (title/link/pubDate/description/category)
- `POST /api/news/sync` - manual autoblog run (10-minute HTTP cooldown)
- Cron `*/30 * * * *` - autoblog: RSS sources, max 60 inserts/run, dedupe by slug/source_url, hotlinked images, no Gemini, logs pruned after 30 days.

TEST only. Do not point the live domain here until cutover criteria pass.
