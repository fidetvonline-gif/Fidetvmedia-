// Per-route self-canonical for the SPA shell.
// Root cause of Search Console "Duplicate without user-selected canonical":
// every route served index.html with canonical = https://fidetv.online/,
// so Google treated /movies, /live, /news... as duplicates of the homepage.
// This middleware rewrites canonical + og:url to the actual route (apex,
// https, no trailing slash, no query) and 301s trailing-slash duplicates.
// Preserves the existing pages.dev -> fidetv.online redirect.
const ORIGIN = 'https://fidetv.online';
const NOINDEX_PREFIXES = ['/admin', '/auth'];
const KNOWN = /^\/(live|live-scores|match-centre|how-to|tools|apps|news|movies|services|broadcast-hub|advertise|about|contact|policies|content|fidesave|fidespace|booking|downloader|download|partner|watch-live-tv-nigeria|website-design-nigeria)(\/.*)?$/;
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
  // How-To guide SEO: inject real title/description/schema into the shell
  // (crawlers read static HTML; guide data lives in lazy JSON shards).
  let guide = null;
  const gm = url.pathname.match(/^\/how-to\/([a-z0-9-]+)$/);
  if (gm && context.env && context.env.ASSETS) {
    try {
      let h = 0; const slug = gm[1];
      for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
      const shardRes = await context.env.ASSETS.fetch(new URL(`/howto/shards/${h % 128}.json`, url.origin));
      if (shardRes.ok) {
        const arr = await shardRes.json();
        guide = arr.find((g) => g.slug === slug) || null;
      }
    } catch (e) { guide = null; }
  }
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
  if (guide) {
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'HowTo', name: guide.title, description: guide.summary,
          step: guide.steps.map((st, i) => ({ '@type': 'HowToStep', position: i + 1, name: st.heading, text: st.body })) },
        { '@type': 'FAQPage', mainEntity: (guide.faqs || []).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      ],
    };
    rewriter = rewriter
      .on('title', { element(el) { el.setInnerContent(`${guide.title} | FideTV`); } })
      .on('meta[name="description"]', { element(el) { el.setAttribute('content', guide.summary); } })
      .on('meta[property="og:title"]', { element(el) { el.setAttribute('content', guide.title); } })
      .on('meta[property="og:description"]', { element(el) { el.setAttribute('content', guide.summary); } })
      .on('meta[property="og:type"]', { element(el) { el.setAttribute('content', 'article'); } })
      .on('meta[name="twitter:title"]', { element(el) { el.setAttribute('content', guide.title); } })
      .on('meta[name="twitter:description"]', { element(el) { el.setAttribute('content', guide.summary); } })
      .on('head', { element(el) { el.append(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`, { html: true }); } });
  }
  return rewriter
    .on('head', { element(el) { if (noindex || (gm && !guide)) el.append('<meta name="robots" content="noindex">', { html: true }); } })
    .transform(res);
}
