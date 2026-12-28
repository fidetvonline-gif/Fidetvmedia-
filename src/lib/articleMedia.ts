// Split article content into text/media blocks, preserving position.
// Handles HTML img/video/iframe, markdown images/links, bare URLs.
export type MediaBlock =
  | { type: 'text'; text: string }
  | { type: 'image'; src: string; alt?: string }
  | { type: 'video'; src: string; poster?: string }
  | { type: 'youtube'; id: string }
  | { type: 'vimeo'; id: string };

const YT = /(?:youtube\.com\/(?:watch\?[^ \s]*v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i;
const VIMEO = /vimeo\.com\/(?:video\/)?(\d+)/i;
const VIDEO_FILE = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;
const IMAGE_FILE = /\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i;

export function classifyUrl(url: string): MediaBlock | null {
  const u = String(url || '').trim().replace(/[),.]+$/, '');
  if (!/^https?:\/\//i.test(u)) return null;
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
