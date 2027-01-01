// Per-route self-canonical for the SPA shell.
// Root cause of Search Console "Duplicate without user-selected canonical":
// every route served index.html with canonical = https://fidetv.online/,
// so Google treated /movies, /live, /news... as duplicates of the homepage.
// This middleware rewrites canonical + og:url to the actual route (apex,
// https, no trailing slash, no query) and 301s trailing-slash duplicates.
// Preserves the existing pages.dev -> fidetv.online redirect.
const ORIGIN = 'https://fidetv.online';
const NOINDEX_PREFIXES = ['/admin', '/auth'];
const KNOWN = /^\/(live|live-scores|tools|apps|news|movies|services|broadcast-hub|advertise|about|contact|policies|content|fidesave|fidespace|booking|downloader|download|partner|watch-live-tv-nigeria|website-design-nigeria)(\/.*)?$/;
// Per-route social share images. Crawlers read the static shell, so the
// og:image swap for these two routes has to happen here, not only in
// the React SEO component.
const OG_IMAGES = {
  '/tools': ORIGIN + '/og-tools.png',
  '/live-scores': ORIGIN + '/og-live-scores.png',
};

export function canonicalFor(pathname) {
  let p = pathname || '/';
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return ORIGIN + (p === '/' ? '/' : p);
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname.endsWith('.pages.dev')) {
    return Response.redirect(ORIGIN + url.pathname + url.search, 301);
  }
  if (url.pathname.length > 1 && url.pathname.endsWith('/') && !url.pathname.startsWith('/api/')) {
    return Response.redirect(ORIGIN + url.pathname.replace(/\/+$/, '') + url.search, 301);
  }
  const res = await context.next();
  const type = res.headers.get('content-type') || '';
  if (context.request.method !== 'GET' || !type.includes('text/html')) return res;
  const canonical = canonicalFor(url.pathname);
  const noindex = NOINDEX_PREFIXES.some((p) => url.pathname.startsWith(p)) ||
    (url.pathname !== '/' && !KNOWN.test(url.pathname));
  const ogImage = OG_IMAGES[url.pathname.replace(/\/+$/, '')];
  let rewriter = new HTMLRewriter()
    .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', canonical); } })
    .on('meta[property="og:url"]', { element(el) { el.setAttribute('content', canonical); } })
    .on('meta[name="twitter:url"]', { element(el) { el.setAttribute('content', canonical); } });
  if (ogImage) {
    rewriter = rewriter
      .on('meta[property="og:image"]', { element(el) { el.setAttribute('content', ogImage); } })
      .on('meta[name="twitter:image"]', { element(el) { el.setAttribute('content', ogImage); } })
      .on('meta[property="og:image:width"]', { element(el) { el.setAttribute('content', '1200'); } })
      .on('meta[property="og:image:height"]', { element(el) { el.setAttribute('content', '630'); } });
  }
  return rewriter
    .on('head', { element(el) { if (noindex) el.append('<meta name="robots" content="noindex">', { html: true }); } })
    .transform(res);
}
