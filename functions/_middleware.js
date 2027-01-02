// Per-route self-canonical for the SPA shell.
// Root cause of Search Console "Duplicate without user-selected canonical":
// every route served index.html with canonical = https://fidetv.online/,
// so Google treated /movies, /live, /news... as duplicates of the homepage.
// This middleware rewrites canonical + og:url to the actual route (apex,
// https, no trailing slash, no query) and 301s trailing-slash duplicates.
// Preserves the existing pages.dev -> fidetv.online redirect.
const ORIGIN = 'https://fidetv.online';
const NOINDEX_PREFIXES = ['/admin', '/auth'];
const KNOWN = /^\/(live|live-scores|match-centre|how-to|tools|apps|news|movies|services|broadcast-hub|advertise|about|contact|policies|content|fidesave|fidespace|booking|downloader|download|partner|book|watch-live-tv-nigeria|website-design-nigeria)(\/.*)?$/;
// Per-route social share images. Crawlers read the static shell, so the
// og:image swap for these two routes has to happen here, not only in
// the React SEO component.
const OG_IMAGES = {
  '/tools': ORIGIN + '/og-tools.png',
  '/live-scores': ORIGIN + '/og-live-scores.png',
};


const ROUTE_META = {
 '/live': ['Watch Live TV Online in Nigeria | FideTV Media','Watch live TV in Nigeria on FideTV. Nigerian news, Nollywood, sports, gospel and music channels playing in your browser.'],
 '/live-scores': ['Live Football Scores Today, Premier League, AFCON and NPFL | FideTV','Live football scores, fixtures, results, scorers and league tables in Nigerian time. Premier League, La Liga, Champions League, AFCON and NPFL. Updates automatically.'],
 '/match-centre': ['Nigerian Match Centre, NPFL and Super Eagles Scores | FideTV','NPFL, Super Eagles and CAF scores first, with watch live games, WhatsApp sharing and data saver mode on FideTV.'],
 '/movies': ['Watch Nollywood Movies Online, Latest Nigerian Full Movies | FideTV','Watch latest Nollywood full movies on FideTV Movies from official YouTube channels, playing instantly inside FideTV.'],
 '/news': ['Nigerian News Today, Breaking Headlines | FideTV Media','Read breaking Nigerian news, politics, entertainment, sports and business headlines on FideTV Media.'],
 '/tools': ['Free File Tools, Convert and Compress PDF, Images, Audio, Video | FideTV','Free online tools by FideTV. Merge, split and compress PDF, convert Word, Excel, images, HEIC, JSON, ZIP, MP3 and video in your browser. Files never upload.'],
 '/how-to': ['How To Guides for Nigeria, Banks, JAMB, NIN, Phones and Business | FideTV','Step by step Nigerian how to guides for banks, USSD, JAMB, WAEC, NIN, BVN, data, business, school and everyday phone tasks.'],
 '/services': ['Website Design, Video Production and Live Streaming in Nigeria | FideTV Media','FideTV Media services in Akwa Ibom and Nigeria. Website design, video production, live streaming, social media and brand growth.'],
 '/website-design-nigeria': ['Website Design and Development in Nigeria | FideTV Media','Build a fast, mobile friendly website in Nigeria with FideTV Media. Business websites, web apps and redesigns from Akwa Ibom, serving clients nationwide.'],
 '/watch-live-tv-nigeria': ['Watch Live TV Online in Nigeria, News, Nollywood and Sports | FideTV','Watch live TV online in Nigeria on FideTV. Nigerian news, Nollywood movie channels, sports, gospel and music channels in your browser.'],
 '/book': ['How to Earn with AI in 2027, Book by Fidelis Emmanuel Sibe | FideTV','A practical 225 page playbook for students, freelancers and small businesses in Nigeria. AI will not pay you. A skill will.'],
 '/apps': ['Our Apps Built by FideTV | FideTV Media','Live applications built by Fidelis Emmanuel Sibe and FideTV Media Studio on fidetv.online.'],
 '/download': ['Download FideTV Android App | FideTV Media','Download the FideTV Android app. Same FideTV you know on the web, live TV, news, movies, scores and tools in an app.'],
 '/about': ['About FideTV Media, Akwa Ibom Nigeria','FideTV Media is a Nigerian media and digital agency in Akwa Ibom. We build, broadcast and grow brands online.'],
 '/contact': ['Contact FideTV Media','Contact FideTV Media for website design, video production, live streaming and advertising in Nigeria.'],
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
      const shardRes = await context.env.ASSETS.fetch(new URL(`/howto/shards/${h % 512}.json`, url.origin));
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
  const rm = ROUTE_META[url.pathname.replace(/\/+$/,'') || '/'];
  if (rm && !guide) {
    rewriter = rewriter
      .on('title', { element(el) { el.setInnerContent(rm[0]); } })
      .on('meta[name="description"]', { element(el) { el.setAttribute('content', rm[1]); } })
      .on('meta[property="og:title"]', { element(el) { el.setAttribute('content', rm[0]); } })
      .on('meta[property="og:description"]', { element(el) { el.setAttribute('content', rm[1]); } })
      .on('meta[name="twitter:title"]', { element(el) { el.setAttribute('content', rm[0]); } })
      .on('meta[name="twitter:description"]', { element(el) { el.setAttribute('content', rm[1]); } });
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
