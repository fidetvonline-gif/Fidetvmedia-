import { supabase } from '@/lib/supabase';

export interface VideoDownload { youtube_video_id: string; title: string; download_url: string; file_name?: string; file_size?: number; }

/** Extract an 11-char YouTube video id from watch/shorts/live/embed/youtu.be links. */
export function parseYouTubeId(input: string): string | null {
  const s = (input || '').trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  try {
    const u = new URL(s.startsWith('http') ? s : `https://${s}`);
    const host = u.hostname.replace(/^www\.|^m\./, '');
    let id: string | null = null;
    if (host === 'youtu.be') id = u.pathname.split('/')[1];
    else if (host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
      id = u.searchParams.get('v') || u.pathname.match(/\/(?:shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/)?.[1] || null;
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

export async function resolveDownload(youtubeVideoId: string): Promise<VideoDownload | null> {
  const { data, error } = await supabase.from('video_downloads')
    .select('youtube_video_id,title,download_url,file_name,file_size')
    .eq('youtube_video_id', youtubeVideoId).maybeSingle();
  if (error) throw new Error(error.message);
  return (data as VideoDownload) || null;
}

/** Save the original file to the visitor's phone/computer. Same-origin/Supabase
 *  public URL with ?download= forces attachment; fallback opens the file. */
export function saveFile(d: VideoDownload) {
  const a = document.createElement('a');
  const sep = d.download_url.includes('?') ? '&' : '?';
  a.href = `${d.download_url}${sep}download=${encodeURIComponent(d.file_name || `${d.title || 'fidetv-video'}.mp4`)}`;
  a.download = d.file_name || 'fidetv-video.mp4';
  a.rel = 'noopener';
  document.body.appendChild(a); a.click(); a.remove();
}
export const NOT_MAPPED_MSG = 'This video is not available for download yet. The original file has not been uploaded by FideTV.';
