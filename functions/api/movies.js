// FideTV Movies: latest full Nollywood movies from selected legitimate
// creator-owned YouTube channels, via YouTube's official channel RSS feeds.
// Playback uses YouTube's official embed player only — no downloads,
// reuploads or scraping. Responses are edge-cached to protect free tiers.

const CHANNELS = [
  { id: 'UCjcFNZE51DmSrGYBqixs0Ug', name: 'RuthKadiri247', category: 'Romance & Family' },
  { id: 'UCThviXLHvH8VwqxQEa4vZaw', name: 'Maurice Sam TV', category: 'Romance & Family' },
  { id: 'UCHY9J0IWIWht6GqIBiLidBA', name: 'Sonia Uche TV', category: 'Romance & Family' },
];

const CACHE_SECONDS = 1800;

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
  if (/(thriller|suspense|shadow|secret|revenge|danger|escape|kidnap)/.test(t)) return 'Thriller & Suspense';
  if (/(village|tradition|king|queen|royal|chief)/.test(t)) return 'Village & Tradition';
  if (/(love|romance|marriage|wife|husband|bride|heart)/.test(t)) return 'Romance & Family';
  return fallback;
}

function parseFeed(xml, channel) {
  const entries = xml.split('<entry>').slice(1);
  const movies = [];
  for (const entry of entries) {
    const videoId = tag(entry, 'yt:videoId');
    const title = tag(entry, 'title');
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId) || !title) continue;
    // Skip Shorts / trailers / teasers — full movies only.
    if (/#shorts|\btrailer\b|\bteaser\b|\bshort film\b/i.test(title)) continue;
    const views = Number(attr(entry, 'media:statistics', 'views')) || 0;
    movies.push({
      id: videoId,
      title,
      channel: channel.name,
      channelId: channel.id,
      category: categoryFor(title, channel.category),
      publishedAt: tag(entry, 'published') || null,
      thumbnail: attr(entry, 'media:thumbnail', 'url') || `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      views,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
    });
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
  const movies = results
    .flat()
    .filter((movie) => (seen.has(movie.id) ? false : seen.add(movie.id)))
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

  return new Response(
    JSON.stringify({
      movies,
      channels: CHANNELS.map(({ id, name }) => ({ id, name })),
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
