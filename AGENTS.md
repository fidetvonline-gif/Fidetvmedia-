# AGENTS.md — Read before editing (Google AI Studio, Copilot, any AI/human)

Production https://fidetv.online runs on Cloudflare Pages (project `fidetv-test`, custom domains fidetv.online + www) + Worker `fidetv-test-api` + D1 `fidetv-test-db`. Supabase and Vercel are rollback only — do not delete them. Subdomains fashionstore/fidelissibe/attendix/spicycircle.fidetv.online stay on Vercel via DNS-only CNAMEs in the Cloudflare zone; do not remove them.

## Workflow (mandatory)
1. Pull latest `main` before editing. Never edit from a stale AI Studio snapshot.
2. Work on a branch; merge to `main` only after a test build passes (`npm run build`).
3. Never force-push or rewrite `main` history. If your tool cannot pull, stop and ask Fidelis.

## Never delete / overwrite
- `functions/` (Pages Functions: feed proxy, `functions/news/[slug].js` dynamic og:image)
- `cloudflare/` (Worker `cloudflare/fidetv-test-api/worker.js`, `extract.js`, `wrangler.toml` — cron, autoblog, D1, /feed)
- `public/_routes.json`, `public/_redirects`, `wrangler.toml` anywhere
- `src/components/MiniPlayer.tsx`, `src/pages/FideSpace.tsx` without Fidelis approval
If a generated edit would remove these, discard that edit.

## Environment variable names (values live in Cloudflare, never commit secrets)
- Pages: `VITE_NEWS_API_BASE=https://fidetv-test-api.fidetvonline.workers.dev` (build command: plain `npm run build`)
- Existing `VITE_SUPABASE_*` / LiveKit names in `.env.example` — keep names, never hardcode keys.

## Limits policy (free tiers — protect them)
- D1: 5M rows_read/day. Keep indexes (`idx_news_source_url`, `idx_news_pub_published`, `idx_news_published_at`). No unindexed `WHERE source_url`, no `count(*)` scans, bounded LIMITs, Cache API/s-maxage 300 on posts+feed, cron sync limit 20, feed 30 items.
- Worker/Pages: cache aggressively; no per-request full-table reads; prune logs.
- No paid plan/billing changes without Fidelis approval.

## Verify before merge
- `npm run build` passes; homepage, /news, article detail (full text + story og:image), /live (Bride TV + mini-player on route change), /fidespace (create room/invite), /feed (enclosure+media:content images) all load.
- Super-admins only: fidetvonline@gmail.com, fidelissibe@gmail.com.
