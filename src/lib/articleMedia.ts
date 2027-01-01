// Split article content into text/media blocks, preserving position.
// Handles HTML img/video/iframe, markdown images/links, bare URLs.
export type MediaBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'video'; src: string; poster?: string }
  | { type: 'youtube'; id: string }
  | { type: 'vimeo'; id: string }
  | { type: 'embed'; src: string };

const YT = /(?:youtube\.com\/(?:watch\?[^ \s]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i;
const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/i;
const VIDEO_FILE = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;
const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i;

export function classifyUrl(url: string): MediaBlock | null {
  const u = String(url || '').trim().replace(/[),.]+$/, '');
  if (!/^https?:\/\//i.test(u)) return null;
  if (/players\.brightcove\.net\//i.test(u)) return { type: 'embed', src: u };
  const yt = u.match(YT); if (yt) return { type: 'youtube', id: yt[1] };
  const vm = u.match(VIMEO); if (vm) return { type: 'vimeo', id: vm[1] };
  if (VIDEO_FILE.test(u)) return { type: 'video', src: u };
  if (IMAGE_FILE.test(u)) return { type: 'image', src: u };
  return null;
}

const TOKEN = new RegExp([
  '<iframe[^>]+src=["\']([^"\']+)["\'][^>]*>(?:</iframe>)?',
  '<video[^>]*?src=["\']([^"\']+)["\'][^>]*>(?:[\\s\\S]*?</video>)?',
  '<video[^>]*>[\\s\\S]*?<source[^>]+src=["\']([^"\']+)["\'][^>]*>[\\s\\S]*?</video>',
  '<img[^>]+src=["\']([^"\']+)["\'][^>]*>',
  '!\\[([^\\]]*)\\]\\((https?:\\/\\/[^)\\s]+)\\)',
  '\\[[^\\]]*\\]\\((https?:\\/\\/[^)\\s]+)\\)',
  '(https?:\\/\\/[^\\s<]+)',
].join('|'), 'gi');

export function splitArticleMedia(content: string): MediaBlock[] {
  const blocks: MediaBlock[] = []; const seen = new Set<string>();
  let last = 0; let m: RegExpExecArray | null;
  const pushText = (t: string) => { const text = t.replace(/<[^>]+>/g, '').trim(); if (text) blocks.push({ type: 'text', text }); };
  const pushMedia = (b: MediaBlock | null) => {
    if (!b) return false;
    const key = b.type + ':' + ((b as any).src || (b as any).id);
    if (seen.has(key)) return true; seen.add(key); blocks.push(b); return true;
  };
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(content || ''))) {
    const [full, iframe, vsrc, vsource, img, mdAlt, mdImg, mdLink, bare] = m;
    let media: MediaBlock | null = null;
    if (iframe) media = classifyUrl(iframe);
    else if (vsource || vsrc) media = { type: 'video', src: vsource || vsrc };
    else if (img) media = { type: 'image', src: img };
    else if (mdImg) { const c = classifyUrl(mdImg); media = c?.type === 'image' ? { ...c, alt: mdAlt } : c; }
    else if (mdLink) media = classifyUrl(mdLink);
    else if (bare) media = classifyUrl(bare);
    if (!media) continue; // ordinary link stays in text
    pushText(content.slice(last, m.index));
    pushMedia(media);
    last = m.index + full.length;
  }
  pushText((content || '').slice(last));
  return blocks.length ? blocks : [{ type: 'text', text: content || '' }];
}

// --- Story-level media: only media that belongs to the story itself.
// No stock/thematic fallback image is ever invented here; when a story
// has no image, callers render no picture instead of a fake one.

export type StoryVideo =
  | { type: 'youtube'; id: string }
  | { type: 'vimeo'; id: string }
  | { type: 'video'; src: string }
  | { type: 'embed'; src: string };

function cleanUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const url = value.trim();
  if (!url) return '';
  if (url.startsWith('/')) return `https://fidetv.online${url}`;
  return /^https?:\/\//i.test(url) ? url : '';
}

function isUsableImage(url: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return !(
    lower.includes('dicebear.com') ||
    lower.includes('placeholder') ||
    lower.includes('1x1') ||
    lower.endsWith('.svg') ||
    lower.includes('punch-logo') ||
    lower.includes('default-avatar')
  );
}

/** Every real image attached to a story, in order, de-duplicated. */
export function storyImages(item: any): string[] {
  if (!item) return [];
  const candidates: unknown[] = [
    item.image_url,
    ...(Array.isArray(item.image_urls) ? item.image_urls : []),
    item.cover_image,
    item.thumbnail,
    item.thumbnail_url,
    item.urlToImage,
    item.image,
    item.media_url,
  ];
  const seen = new Set<string>();
  const images: string[] = [];
  for (const candidate of candidates) {
    const url = cleanUrl(candidate);
    if (!isUsableImage(url) || seen.has(url)) continue;
    // A video URL in an image field is not an image; its thumbnail is.
    const classified = classifyUrl(url);
    if (classified && classified.type !== 'image') continue;
    seen.add(url);
    images.push(url);
  }
  // Images embedded in the article body itself.
  for (const block of splitArticleMedia(item.content || '')) {
    if (block.type === 'image' && isUsableImage(block.src) && !seen.has(block.src)) {
      seen.add(block.src);
      images.push(block.src);
    }
  }
  return images;
}

/** The story's own featured image, or '' when it has none. */
export function storyCover(item: any): string {
  const images = storyImages(item);
  if (images.length > 0) return images[0];
  const video = storyVideo(item);
  if (video?.type === 'youtube') return `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  return '';
}

/** A playable video attached to the story (field or in-body), or null. */
export function storyVideo(item: any): StoryVideo | null {
  if (!item) return null;
  const fields = [item.video_url, item.videoUrl, item.video, item.embed_url, item.media_url];
  for (const field of fields) {
    const url = cleanUrl(field);
    if (!url) continue;
    const classified = classifyUrl(url);
    if (classified && classified.type !== 'image') return classified as StoryVideo;
  }
  if (typeof item.youtube_id === 'string' && /^[A-Za-z0-9_-]{6,}$/.test(item.youtube_id)) {
    return { type: 'youtube', id: item.youtube_id };
  }
  for (const block of splitArticleMedia(item.content || '')) {
    if (block.type !== 'text' && block.type !== 'image') return block as StoryVideo;
  }
  return null;
}
