# FideSave engine evaluation (2027-01-02)

## Chosen: Cobalt, self-hosted
- Repo: https://github.com/imputnet/cobalt (48k stars, pushed 2026-04-06 at check)
- Licence: AGPL-3.0. FideSave copies no Cobalt code; it calls a self-hosted
  instance over its documented API, so no AGPL code enters this repo.
- Supports TikTok, Instagram, Facebook (public only), X, YouTube, Vimeo,
  Reddit, Pinterest, Snapchat, SoundCloud, Twitch clips and more.
- No public API exists and hosted instances must not be used by other
  projects without permission, so FideTV must run its own instance
  (Docker, needs ffmpeg; cannot run on Cloudflare Pages free tier).
- Security: our Pages Function allowlists platform hosts, requires https
  and a visitor rights confirmation, keeps the optional API key server
  side, and returns calm wording on any failure.

## Rejected
- yt-dlp (Unlicense, very active): excellent engine, but a Python binary
  needing a server and ffmpeg; same hosting problem, heavier to operate
  safely as a public endpoint (SSRF and abuse surface).
- Small TikTok downloader repos (for example vip-ultr/tickless, MIT, 7
  stars): too new and unproven to put on fidetv.online; they wrap yt-dlp
  or Cobalt anyway.
- Unlicensed scraper packages already in package.json from earlier work
  (btch-downloader, snapsave-media-downloader, ruhend-scraper,
  instagram-url-direct, get-twitter-media): not used by FideSave; remove
  in a cleanup pass after confirming nothing imports them.

## Switch on
1. Deploy Cobalt with Docker Compose on a small VPS or home server with a
   public https domain, following docs/run-an-instance.md in that repo.
   Set an API key on the instance.
2. In Cloudflare Pages project fidetv-test, set COBALT_API_URL and
   COBALT_API_KEY, then redeploy.
3. Until then FideSave previews platform links, downloads direct files and
   FideTV originals, and tells visitors calmly that platform saving is not
   switched on yet.

## Limits
Public posts only. Private, login only, DRM and paywalled content cannot
be saved. Visitors must confirm the content is theirs, public domain or
licensed. Platform terms still apply to what a visitor may reuse.

## Update 2027-01-02 (fix attempt)
- Deploy repo ready: https://github.com/fidetvonline-gif/fidetv-cobalt
  (official ghcr.io/imputnet/cobalt:11 image, API key from host env,
  Render PORT/URL handling, render.yaml blueprint, free plan).
- Render free: no card, 512 MB, sleeps after 15 min idle, about 1 min
  wake, 5 GB/month outbound. Resolver timeout raised to 75 s for wake.
- Alternatives checked: Koyeb new accounts need Pro $29/month + card;
  Hugging Face Docker Spaces need PRO $9/month; Back4app free container
  256 MB with temporary address; Northflank/Fly/Cloud Run/Oracle need a
  payment method; Railway free $5/month credit, no card, sleeps.
- Remaining: create Render account/service (sign-in), set UUID
  COBALT_API_KEY there and COBALT_API_URL + COBALT_API_KEY in Cloudflare
  Pages fidetv-test, redeploy, test a public TikTok link end to end.
