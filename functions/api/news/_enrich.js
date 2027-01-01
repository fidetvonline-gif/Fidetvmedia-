// Shared by the /api/news/posts Pages Functions.
//
// The stored news rows sometimes have no image_url (the autoblog RSS
// parse missed it), which used to leave the site showing a stock
// stand-in picture instead of the story's own media. This proxy fills
// the gap at read time from the story's own source page: its
// og:image / twitter:image and og:video, which are the publisher's
// chosen featured media for that exact story. Nothing is invented —
// if the source page has none, the story simply has no picture.

export const WORKER_API = 'https://fidetv-test-api.fidetvonline.workers.dev';

function decode(s) {
  return String(s || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function metaContent(html, key) {
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${key}["'][^>]*content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]*(?:property|name)=["']${key}["']`, 'i'),
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return decode(match[1]);
  }
  return '';
}

function absolute(url, base) {
  try {
    return new URL(url, base).href;
  } catch {
    return '';
  }
}

async function sourceMedia(sourceUrl) {
  try {
    const res = await fetch(sourceUrl, {
      headers: { 'user-agent': 'Mozilla/5.0 FideTVBot/1.0', accept: 'text/html' },
      signal: AbortSignal.timeout(6000),
      cf: { cacheTtl: 3600, cacheEverything: true },
    });
    if (!res.ok) return {};
    const html = (await res.text()).slice(0, 400000);
    const image =
      metaContent(html, 'og:image:secure_url') ||
      metaContent(html, 'og:image') ||
      metaContent(html, 'twitter:image');
    const video =
      metaContent(html, 'og:video:secure_url') ||
      metaContent(html, 'og:video:url') ||
      metaContent(html, 'og:video');
    // Publisher embed players (Brightcove / YouTube iframe) only on
    // stories that are themselves video, so a related-video rail on a
    // text article is never mistaken for the story's own video.
    let embed = '';
    const ogType = metaContent(html, 'og:type');
    if (/^video/i.test(ogType) || /\/video\//i.test(new URL(sourceUrl).pathname)) {
      // Brightcove players are deliberately not embedded: verified
      // 2027-01-01 that the Al Jazeera player shows visitors a
      // technical playback error off its own site. Those stories show
      // their real featured image instead.
      const youtube = html.match(
        /https?:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/[A-Za-z0-9_-]+/i,
      );
      embed = (youtube && youtube[0]) || '';
    }
    return {
      image: image ? absolute(image, sourceUrl) : '',
      // Only direct/embeddable video the article player can play.
      video:
        video && /\.(mp4|webm|mov|m4v)(\?|$)|youtube\.com|youtu\.be|vimeo\.com/i.test(video)
          ? absolute(video, sourceUrl)
          : embed,
    };
  } catch {
    return {};
  }
}

function hasImage(post) {
  return Boolean(
    post.image_url || (Array.isArray(post.image_urls) && post.image_urls.length > 0),
  );
}

/** Fill a post's missing featured image / video from its own source. */
export async function enrichPost(post) {
  if (!post || !post.source_url) return post;
  if (hasImage(post) && post.video_url) return post;
  const media = await sourceMedia(post.source_url);
  if (!hasImage(post) && media.image) {
    post.image_url = media.image;
    post.image_urls = [media.image];
  }
  if (!post.video_url && media.video) {
    post.video_url = media.video;
  }
  return post;
}

/** Enrich a list, bounded so one slow source cannot stall the page. */
export async function enrichPosts(posts, cap = 12) {
  // Lists only need the picture; video is filled in on the article
  // itself, so a list request never fetches every source page.
  const missing = posts.filter((p) => p && p.source_url && !hasImage(p));
  await Promise.all(missing.slice(0, cap).map((p) => enrichPost(p)));
  return posts;
}

export function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300, s-maxage=300',
    },
  });
}
