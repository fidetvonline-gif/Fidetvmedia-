// FideTV Movies: latest full movies (plus clearly-labelled trailers) from
// official Nigerian, Ghanaian and Hollywood YouTube channels, via YouTube's
// official channel RSS feeds. Nigerian channels are the majority (~70-80%
// of returned items). Playback is YouTube's official embed player only —
// no downloads, reuploads or scraping. Shorts/reels/clips are excluded:
// RSS entries linking to /shorts/ are dropped, and a video only counts as a
// full movie when its title clearly says so (full/latest/Nigerian/Ghanaian
// movie etc.), which keeps short clips with plain titles out.

const CHANNELS = [
  // Nigeria — Nollywood producers/actors (majority)
  { id: 'UCjcFNZE51DmSrGYBqixs0Ug', name: 'RuthKadiri247', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCThviXLHvH8VwqxQEa4vZaw', name: 'Maurice Sam TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCHY9J0IWIWht6GqIBiLidBA', name: 'Sonia Uche TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCGRC6hm8mD8WqeY0auwrCrQ', name: 'Uche Montana TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCeaw5Pjz9B8IHKjeilf807A', name: 'Mercyjohnsonokojie TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCj5sfwkIpMOlRWd4xJlmwXg', name: 'DestinyEtiko Tv', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCneM4DHHUWMVwmYktz8X46g', name: 'Bimbo Ademoye TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCb_9CAFuPYvf5xUKqXX2LUg', name: 'Uche Jombo Tv', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCllyxqlpQNkJpXf3PHb4aWQ', name: 'Uche Nancy Update Tv', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCbvdwZvZgdl-pPyomEmaEfg', name: 'Omoni Oboli TV', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCNL6JutHsTjziKjmVtWnB1A', name: 'Ekene Umenwa TV', region: 'Nigeria', category: 'Comedy' },
  { id: 'UC1Ti2Ku3o8k0gcL8ku4lyrg', name: 'Ini Edo Tv', region: 'Nigeria', category: 'Romance & Family' },
  { id: 'UCDHPAuCA5JKzq_ujcy4meXg', name: 'LizzyGold Tv', region: 'Nigeria', category: 'Village & Tradition' },
  { id: 'UCkk5FBtIOj-BX-4hJTNYfhw', name: 'Yul Edochie TV', region: 'Nigeria', category: 'Village & Tradition' },
  { id: 'UCypAoMCRQuNL2RBwy-x4oQg', name: 'Uchenna Mbunabo Tv', region: 'Nigeria', category: 'Romance & Family' },
  // Ghana — Ghallywood/Kumawood publishers and actors
  { id: 'UCPBoaFy8oIEjEZh9NdMcbfA', name: 'P O B MULTIMEDIA', region: 'Ghana', category: 'Romance & Family' },
  { id: 'UC3cXrVNSJ33zUTX-DyJSDzA', name: "Emelia's Hour", region: 'Ghana', category: 'Romance & Family' },
  { id: 'UCAJyulHJ-tPc-4X2RQCzeDw', name: 'ABC Pictures GH', region: 'Ghana', category: 'Thriller & Suspense' },
  { id: 'UCXSKFYpZE40rEvot1n87spw', name: 'Rich TV', region: 'Ghana', category: 'Thriller & Suspense' },
  { id: 'UC1GN5quS3Lha-b9Htq7-ZDg', name: 'Jackie Appiah', region: 'Ghana', category: 'Romance & Family' },
  { id: 'UCDqAYlDbh1wFBTmdPFAlKqQ', name: 'Kwadwo Nkansah TV', region: 'Ghana', category: 'Comedy' },
  { id: 'UCm9ELQiQzVMSbST-Td2pbpA', name: 'Nana Ama McBrown', region: 'Ghana', category: 'Romance & Family' },
  { id: 'UC1X42nOPh_aoMcaygld4bWQ', name: 'Van Vicker TV', region: 'Ghana', category: 'Romance & Family' },
  // Hollywood / US studios — mostly official trailers, labelled as such
  { id: 'UCjmJDM5pRKbUlVIzDYYWb6g', name: 'Warner Bros.', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCq0OueAsdxH6b8nyAspwViw', name: 'Universal Pictures', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCF9imwPMSGz4Vq1NiTWCC7g', name: 'Paramount Pictures', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCz97F7dMxBNOfGYu3rx8aCw', name: 'Sony Pictures', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCJ6nMHaJPZvsJ-HmUmj1SeA', name: 'Lionsgate Movies', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UC2-BeLxzUBSs0uSrmzWhJuQ', name: '20th Century Studios', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCuPivVjnfNo4mb3Oog_frZg', name: 'A24', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCpy5dRhZd-JbZP4NsrnLt1w', name: 'NEON', region: 'Hollywood', category: 'Thriller & Suspense' },
  { id: 'UCtlp8d4cZg2eMrVbq7vxg9w', name: 'STXfilms', region: 'Hollywood', category: 'Comedy' },
  { id: 'UC7lsDuzvWA85r2UFyd729oQ', name: 'FilmRise', region: 'Hollywood', category: 'Thriller & Suspense' },
];

const CACHE_SECONDS = 1800;
// Per-channel caps keep Nigeria the clear majority of the feed.
const CAPS = { Nigeria: 8, Ghana: 4, Hollywood: 3 };

const TRAILER_RE = /\b(official\s+)?(trailer|teaser)\b/i;
const FULL_RE =
  /full\s+(movie|film)|full-length|latest[^|]*\bmovies?\b|(nigerian|nollywood|ghanaian|ghana|ghallywood|kumawood|akan|twi)[^|]*\bmovies?\b|\(\s*(the|d)\s+movie\s*\)|\bthe movie\b|movie\s+20\d{2}\b|20\d{2}\s+(latest\s+)?(nigerian\s+|nollywood\s+|ghanaian\s+)?movies?\b/i;
const EXCLUDE_RE =
  /#shorts|\bclip\b|sneak\s+peek|behind\s+the\s+(scenes|makeup|camera)|\bbts\b|\bvlog\b|\bskit\b|coming\s+soon|drops\s+(on|today|tomorrow)|\bep(isode)?\.?\s*\d+\b|movie\s+launch|red\s+carpet|interview|press\s+conference|featurette|inside\s+look|first\s+look/i;

function decodeXml(value = '') {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function tag(block, name) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return match ? decodeXml(match[1]) : '';
}

function attr(block, tagName, attrName) {
  const match = block.match(new RegExp(`<${tagName}[^>]*\\s${attrName}="([^"]*)"`));
  return match ? decodeXml(match[1]) : '';
}

function categoryFor(title, fallback) {
  const t = title.toLowerCase();
  if (/(comedy|funny|laugh)/.test(t)) return 'Comedy';
  if (/(thriller|suspense|shadow|secret|revenge|danger|escape|kidnap|horror)/.test(t))
    return 'Thriller & Suspense';
  if (/(village|tradition|king|queen|royal|chief)/.test(t)) return 'Village & Tradition';
  if (/(love|romance|marriage|wife|husband|bride|heart)/.test(t)) return 'Romance & Family';
  return fallback;
}

function parseFeed(xml, channel) {
  const movies = [];
  for (const entry of xml.split('<entry>').slice(1)) {
    const videoId = tag(entry, 'yt:videoId');
    const title = tag(entry, 'title');
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId) || !title) continue;
    // RSS marks Shorts with a /shorts/ alternate link — never include them.
    if (entry.includes('/shorts/')) continue;
    if (EXCLUDE_RE.test(title)) continue;
    const isTrailer = TRAILER_RE.test(title);
    // Full movies only, unless clearly a trailer (labelled in the UI).
    // Hollywood studios must say "full movie/film" — a bare "... Movie"
    // title there is usually a promo clip, not the film.
    const isFull =
      channel.region === 'Hollywood' ? /full\s+(movie|film)/i.test(title) : FULL_RE.test(title);
    if (!isTrailer && !isFull) continue;
    movies.push({
      id: videoId,
      title,
      channel: channel.name,
      channelId: channel.id,
      region: channel.region,
      kind: isTrailer ? 'trailer' : 'full',
      category: categoryFor(title, channel.category),
      publishedAt: tag(entry, 'published') || null,
      thumbnail:
        attr(entry, 'media:thumbnail', 'url') ||
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      views: Number(attr(entry, 'media:statistics', 'views')) || 0,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    });
    if (movies.length >= (CAPS[channel.region] || 4)) break;
  }
  return movies;
}

async function fetchChannel(channel) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channel.id}`,
      {
        headers: { accept: 'application/atom+xml, application/xml' },
        signal: controller.signal,
        cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true },
      }
    );
    if (!res.ok) return [];
    return parseFeed(await res.text(), channel);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export async function onRequestGet() {
  const results = await Promise.all(CHANNELS.map(fetchChannel));
  const seen = new Set();
  const all = results
    .flat()
    .filter((movie) => (seen.has(movie.id) ? false : seen.add(movie.id)))
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

  // Keep Nigerian movies at least ~70% of the feed, trailers a minority.
  const nigerian = all.filter((m) => m.region === 'Nigeria');
  const others = all.filter((m) => m.region !== 'Nigeria');
  const maxOthers = Math.floor((nigerian.length * 0.3) / 0.7);
  let movies = [...nigerian, ...others.slice(0, maxOthers)].sort(
    (a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0)
  );
  const full = movies.filter((m) => m.kind === 'full');
  const trailers = movies.filter((m) => m.kind === 'trailer');
  const maxTrailers = Math.max(4, Math.floor(full.length * 0.25));
  if (trailers.length > maxTrailers) {
    const keep = new Set(trailers.slice(0, maxTrailers).map((m) => m.id));
    movies = movies.filter((m) => m.kind === 'full' || keep.has(m.id));
  }

  return new Response(
    JSON.stringify({
      movies,
      channels: CHANNELS.map(({ id, name, region }) => ({ id, name, region })),
      updatedAt: new Date().toISOString(),
    }),
    {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}`,
      },
    }
  );
}
