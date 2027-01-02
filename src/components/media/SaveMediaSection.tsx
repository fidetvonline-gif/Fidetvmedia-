import React, { useState, useEffect } from 'react';
import {
  Download,
  Video,
  Music,
  Image as ImageIcon,
  AlertCircle,
  Clipboard,
  X,
  Clock,
  Trash2,
  ExternalLink,
  HardDrive,
  DownloadCloud
} from 'lucide-react';
import { safeLocalStorage } from '@/lib/storage';
import { parseResponseJson } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';
import { parseYouTubeId, resolveDownload } from '@/lib/downloads';

export function extractUrl(text: string): string {
  const m = String(text || '').match(/https?:\/\/[^\s<>"']+/i);
  return (m ? m[0].replace(/[),.]+$/, '') : String(text || '')).trim();
}

export interface MediaItem {
  type: 'video' | 'audio' | 'image' | 'file';
  mimeType: string;
  filename: string;
  size: number;
  duration?: number;
  width?: number;
  height?: number;
  format?: string;
  thumbnail?: string;
  downloadUrl: string;
  sourceUrl: string;
  platform?: string;
  resolution?: string;
  title?: string;
  author?: string;
  audioUrl?: string;
}

export interface SavedRecord {
  id: string;
  filename: string;
  mediaType: 'video' | 'audio' | 'image' | 'file';
  format?: string;
  resolution?: string;
  size: number;
  sourceUrl: string;
  downloadUrl: string;
  createdAt: number;
}

const HISTORY_KEY = 'fidesave_media_history';

function formatFileSize(bytes: number): string {
  if (!bytes || isNaN(bytes) || bytes <= 0) return 'Unknown size';
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const day = 24 * 60 * 60 * 1000;

  if (diff < day) {
    return 'Saved today';
  } else if (diff < 2 * day) {
    return 'Saved yesterday';
  } else {
    const daysAgo = Math.floor(diff / day);
    if (daysAgo < 30) return `Saved ${daysAgo} days ago`;
    return new Date(timestamp).toLocaleDateString();
  }
}


export type LinkKind = { kind:'youtube'|'vimeo'|'platform'|'direct'|'other'; embedUrl?:string; platform?:string };
export function classifyLink(urlStr:string):LinkKind{
 try{const u=new URL(urlStr.trim());const h=u.hostname.toLowerCase().replace(/^www\./,'');
  if(h==='youtu.be'||h.endsWith('youtube.com')){const id=h==='youtu.be'?u.pathname.slice(1):(u.searchParams.get('v')||u.pathname.match(/\/(?:shorts|embed|live)\/([\w-]{6,})/)?.[1]);if(id)return{kind:'youtube',platform:'YouTube',embedUrl:`https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1`};}
  if(h.endsWith('vimeo.com')){const id=u.pathname.match(/\/(\d+)/)?.[1];if(id)return{kind:'vimeo',platform:'Vimeo',embedUrl:`https://player.vimeo.com/video/${id}`};}
  if(/\.(mp4|webm|mov|mp3|wav|ogg|m4a|flac|jpg|jpeg|png|webp|gif)$/i.test(u.pathname))return{kind:'direct'};
  const plats:[string,string][]=[['tiktok.com','TikTok'],['instagram.com','Instagram'],['facebook.com','Facebook'],['x.com','X'],['twitter.com','X'],['spotify.com','Spotify'],['soundcloud.com','SoundCloud'],['reddit.com','Reddit'],['fb.watch','Facebook'],['pinterest.com','Pinterest'],['snapchat.com','Snapchat'],['twitch.tv','Twitch'],['dailymotion.com','Dailymotion'],['bsky.app','Bluesky'],['streamable.com','Streamable'],['tumblr.com','Tumblr'],['loom.com','Loom'],['bilibili.com','Bilibili']];
  for(const[d,n]of plats)if(h===d||h.endsWith('.'+d))return{kind:'platform',platform:n};
 }catch{}
 return{kind:'other'};
}

export function directMediaItem(urlStr:string):MediaItem|null{
 try{const u=new URL(urlStr.trim());const m=u.pathname.match(/\.([a-z0-9]+)$/i);if(!m)return null;const ext=m[1].toLowerCase();
  const types:Record<string,[MediaItem['type'],string]>={mp4:['video','video/mp4'],webm:['video','video/webm'],mov:['video','video/quicktime'],mp3:['audio','audio/mpeg'],wav:['audio','audio/wav'],ogg:['audio','audio/ogg'],m4a:['audio','audio/mp4'],flac:['audio','audio/flac'],jpg:['image','image/jpeg'],jpeg:['image','image/jpeg'],png:['image','image/png'],webp:['image','image/webp'],gif:['image','image/gif']};
  const t=types[ext];if(!t)return null;
  let filename=decodeURIComponent(u.pathname.split('/').filter(Boolean).pop()||`fidetv_media.${ext}`);
  if(!filename.toLowerCase().endsWith('.'+ext))filename+= '.'+ext;
  return{type:t[0],mimeType:t[1],filename,size:0,format:ext.toUpperCase(),downloadUrl:u.toString(),sourceUrl:u.toString(),platform:'Direct file',title:filename};
 }catch{return null;}
}

function validateInput(urlStr: string): { valid: boolean; error?: string } {
  if (!urlStr || !urlStr.trim()) {
    return { valid: false, error: 'Please enter a valid media URL.' };
  }
  const trimmed = urlStr.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return { valid: false, error: 'Please enter a valid media URL starting with http:// or https://' };
  }
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host === '::1' || host.endsWith('.local') || host.endsWith('.internal')) {
      return { valid: false, error: 'This resource is not publicly accessible.' };
    }
  } catch {
    return { valid: false, error: 'Please enter a valid media URL.' };
  }
  return { valid: true };
}

interface SaveMediaSectionProps {
  initialUrl?: string;
  onSwitchToMovieSearch?: (query: string) => void;
}

export default function SaveMediaSection({ initialUrl }: SaveMediaSectionProps = {}) {
  const [inputUrl, setInputUrl] = useState(initialUrl || '');
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzedMedia, setAnalyzedMedia] = useState<MediaItem | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmedRights, setConfirmedRights] = useState(false);
  const [embed, setEmbed] = useState<(LinkKind & {url:string})|null>(null);
  const [resolvedItems, setResolvedItems] = useState<{url:string;filename:string;thumb?:string}[]>([]);
  const [resolving, setResolving] = useState(false);
  const [resolveMsg, setResolveMsg] = useState('');

  const [downloading, setDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  const [history, setHistory] = useState<SavedRecord[]>([]);

  const performAnalysis = async (targetUrl: string) => {
    const trimmed = extractUrl(targetUrl); if (trimmed !== targetUrl.trim()) setInputUrl(trimmed);
    if (!trimmed) return;

    setErrorMessage('');
    setAnalyzedMedia(null);
    setEmbed(null); setResolvedItems([]); setResolveMsg('');

    const validation = validateInput(trimmed);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please enter a valid media URL.');
      return;
    }

    const cls = classifyLink(trimmed);
    if (cls.kind==='youtube'||cls.kind==='vimeo'||cls.kind==='platform') { setEmbed({...cls,url:trimmed}); return; }
    // Direct media files: preview + download client-side, no analyze API needed.
    if (cls.kind==='direct') { const item=directMediaItem(trimmed); if(item){ setAnalyzedMedia(item); return; } }
    setEmbed(null);
    setAnalyzing(true);
    try {
      const res = await fetch('/api/media/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: trimmed })
      });

      const data = await parseResponseJson(res);
      if (!res.ok || !data.success) {
        throw new Error(data.error || "That video couldn't be saved. Check the link, make sure it's your own or public content, and try again.");
      }

      setAnalyzedMedia(data.media);
    } catch (err: any) {
      console.error('[Media Analyze Frontend Error]', err);
      const friendlyMsg = getFriendlyErrorMessage(err, 'fidesave', 'SaveMediaSection');
      setErrorMessage(friendlyMsg);
    } finally {
      setAnalyzing(false);
    }
  };

  useEffect(() => {
    if (initialUrl && initialUrl.trim()) {
      setInputUrl(initialUrl.trim());
      performAnalysis(initialUrl.trim());
    }
  }, [initialUrl]);

  useEffect(() => {
    try {
      const stored = safeLocalStorage.getItem(HISTORY_KEY);
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not read saved media history', e);
    }

    supabase.auth.getSession().catch(() => {});
  }, []);

  const saveToHistory = (item: MediaItem) => {
    const newRecord: SavedRecord = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      filename: item.filename,
      mediaType: item.type,
      format: item.format,
      resolution: item.resolution || (item.width && item.height ? `${item.width}x${item.height}` : undefined),
      size: item.size,
      sourceUrl: item.sourceUrl,
      downloadUrl: item.downloadUrl,
      createdAt: Date.now()
    };

    const updated = [newRecord, ...history.filter(h => h.sourceUrl !== item.sourceUrl).slice(0, 19)];
    setHistory(updated);
    safeLocalStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const removeFromHistory = (id: string) => {
    const updated = history.filter(item => item.id !== id);
    setHistory(updated);
    safeLocalStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
  };

  const clearHistory = () => {
    setHistory([]);
    safeLocalStorage.removeItem(HISTORY_KEY);
  };

  const handlePasteClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const url = extractUrl(text || '');
      if (url) { setInputUrl(url); setErrorMessage(''); performAnalysis(url); return; }
      throw new Error('empty');
    } catch {
      const box = document.getElementById('media-url-input') as HTMLInputElement | null;
      box?.focus(); box?.select();
      setErrorMessage('Tap the box above, long-press, then tap Paste. Your link will preview here.');
    }
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await performAnalysis(inputUrl);
  };

  const resolvePlatformDownload = async () => {
    if (!embed || !confirmedRights) return;
    setResolving(true); setResolveMsg(''); setResolvedItems([]);
    try {
      const ytId = parseYouTubeId(embed.url);
      if (ytId) {
        const mapped = await resolveDownload(ytId).catch(() => null);
        if (mapped?.download_url) {
          const sep = mapped.download_url.includes('?') ? '&' : '?';
          setResolvedItems([{ url: `${mapped.download_url}${sep}download=${encodeURIComponent(mapped.file_name || 'fidetv-video.mp4')}`, filename: mapped.file_name || 'fidetv-video.mp4' }]);
          return;
        }
      }
      const res = await fetch('/api/fidesave/resolve', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ url: embed.url, rightsConfirmed: true }) });
      const data = await res.json().catch(() => null);
      if (data?.ok && Array.isArray(data.items) && data.items.length) setResolvedItems(data.items);
      else setResolveMsg(data?.message || 'That video could not be saved here. Open the original and use the platform save option.');
    } catch { setResolveMsg('That video could not be saved here. Open the original and use the platform save option.'); }
    finally { setResolving(false); }
  };

  const handleDownload = async (mediaToDownload?: MediaItem, asAudio = false) => {
    const targetMedia = mediaToDownload || analyzedMedia;
    if (!targetMedia) return;

    setErrorMessage('');
    setDownloading(true);
    setDownloadProgress(0);
    setDownloadStatus('Preparing media stream...');

    const directUrl = (asAudio && targetMedia.audioUrl)
      ? targetMedia.audioUrl
      : (targetMedia.downloadUrl || targetMedia.sourceUrl);

    let targetFilename = targetMedia.filename || 'fidetv_media.mp4';
    if (asAudio) {
      targetFilename = targetFilename.replace(/\.[^/.]+$/, '') + '.mp3';
    }

    try {
      setDownloadProgress(30);
      setDownloadStatus('Connecting to media source...');

      let blobUrl = '';
      try {
        const response = await fetch(directUrl, { mode: 'cors' });
        if (response.ok) {
          const blob = await response.blob();
          const blobType = (blob.type || '').toLowerCase(); const hasMediaExtension = /\.(mp4|mp3|webm|wav|ogg|m4a|flac|mov|avi|mkv|jpg|jpeg|png|webp|gif)$/i.test(targetFilename); if (blobType.startsWith('video/') || blobType.startsWith('audio/') || blobType.startsWith('image/') || ((blobType === '' || blobType.startsWith('application/octet-stream')) && hasMediaExtension)) { blobUrl = URL.createObjectURL(blob); }
        }
      } catch (corsErr) {}

      setDownloadProgress(70);
      setDownloadStatus('Starting download...');

      const finalDownloadUrl = blobUrl || `/api/video-download-proxy?url=${encodeURIComponent(directUrl)}&filename=${encodeURIComponent(targetFilename)}`;

      const a = document.createElement('a');
      a.href = finalDownloadUrl;
      a.download = targetFilename;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try {
          document.body.removeChild(a);
          if (blobUrl) URL.revokeObjectURL(blobUrl);
        } catch {}
      }, 3000);

      setDownloadProgress(100);
      setDownloadStatus('Download started');
      saveToHistory({
        ...targetMedia,
        filename: targetFilename,
        downloadUrl: directUrl,
        type: asAudio ? 'audio' : targetMedia.type,
        format: asAudio ? 'MP3' : targetMedia.format
      });
      setDownloading(false);
    } catch (err: any) {
      console.error('[Download Error]', err);
      try {
        window.open(directUrl, '_blank');
        setDownloadProgress(100);
        setDownloadStatus('Opened media in new tab');
        setDownloading(false);
      } catch (fallbackErr: any) {
        setErrorMessage(getFriendlyErrorMessage(fallbackErr, 'fidesave', 'SaveMediaDownload'));
        setDownloading(false);
      }
    }
  };

  return (
    <div className="w-full space-y-8">
      {/* URL Input Card */}
      <div className="bg-[#12161D] border border-[#1E242E] p-6 sm:p-8 rounded-[8px] space-y-6">
        <div className="space-y-2">
          <h2 className="text-[24px] font-display font-bold text-[#F5F7FA]">
            1. Paste your link
          </h2>
          <p className="text-[14px] text-[#9AA3AF] leading-[1.55] max-w-2xl">
            TikTok, YouTube, Instagram, Facebook, X, Vimeo and more, or a direct MP4, WebM or MP3 file. Then preview, confirm, and download. Save only your own, public domain or licensed content.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="relative flex items-center">
            <input
              type="url" inputMode="url" autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
              id="media-url-input"
              onPaste={(e) => { const url = extractUrl(e.clipboardData.getData('text')); if (url) { e.preventDefault(); setInputUrl(url); setErrorMessage(''); performAnalysis(url); } }}
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="Paste TikTok, YouTube, Instagram link here"
              disabled={analyzing || downloading}
              className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] py-3 pl-4 pr-28 text-[#F5F7FA] placeholder:text-[#9AA3AF] font-mono text-[14px] focus:outline-none focus:border-[#3B82F6] disabled:opacity-50"
            />
            <div className="absolute right-2 flex items-center gap-1.5">
              {inputUrl && (
                <button
                  type="button"
                  id="media-clear-button"
                  onClick={() => { setInputUrl(''); setErrorMessage(''); }}
                  aria-label="Clear URL"
                  className="p-2 text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px] transition-colors"
                >
                  <X size={16} />
                </button>
              )}
              <button
                type="button"
                id="media-paste-button"
                onClick={handlePasteClipboard}
                className="px-3 py-1.5 rounded-[6px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-[12px] font-medium text-[#F5F7FA] flex items-center gap-1.5 transition-colors"
              >
                <Clipboard size={14} />
                <span className="hidden sm:inline">Paste</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex items-center gap-3 text-[12px] text-[#9AA3AF]">
              <span className="flex items-center gap-1">
                <Video size={14} className="text-[#3B82F6]" /> Video
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Music size={14} className="text-[#3B82F6]" /> Audio
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <ImageIcon size={14} className="text-[#3B82F6]" /> Images
              </span>
            </div>

            <button
              type="submit"
              id="media-analyze-button"
              disabled={analyzing || !inputUrl.trim()}
              className="w-full sm:w-auto min-h-[44px] px-6 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold text-[14px] rounded-[6px] flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Download size={16} />
              <span>{analyzing ? 'Loading...' : '2. Preview'}</span>
            </button>
          </div>
        </form>

        {errorMessage && (
          <div className="p-4 bg-[#171D27] border border-[#E10600] text-[#F5F7FA] rounded-[6px] flex items-start gap-3 text-[14px]">
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-[#E10600]" />
            <div className="flex-1 font-medium">
              {errorMessage}
            </div>
          </div>
        )}
      </div>


      {embed && (
        <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 space-y-4">
          <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">2. Preview: {embed.platform}</h3>
          {embed.embedUrl ? (
            <div className="aspect-video w-full overflow-hidden rounded-[8px] bg-black">
              <iframe src={embed.embedUrl} title={`${embed.platform} player`} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          ) : (
            <p className="text-[14px] text-[#9AA3AF]">Preview is not available here for {embed.platform}. Confirm your rights below to get the download, or open the original.</p>
          )}
          {embed.embedUrl && <p className="text-[13px] text-[#9AA3AF]">Playing inside FideSave via the official {embed.platform} player. Confirm your rights below to get the download.</p>}
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <input type="checkbox" id="rights-confirm-platform" checked={confirmedRights} onChange={(e)=>setConfirmedRights(e.target.checked)} className="mt-1 w-4 h-4 accent-[#3B82F6]" />
              <label htmlFor="rights-confirm-platform" className="text-xs text-[#9AA3AF] leading-relaxed cursor-pointer">I confirm this is my own content, public domain, or licensed for download.</label>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={resolvePlatformDownload} disabled={!confirmedRights || resolving} className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[#F5F7FA] px-5 font-semibold text-[#0B0E13] disabled:opacity-45"><Download size={16}/> {resolving ? 'Preparing...' : '3. Get download'}</button>
              <a href={embed.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#1E242E] px-5 font-semibold text-[#F5F7FA]"><ExternalLink size={16}/> Open original on {embed.platform}</a>
            </div>
            {resolveMsg && <p className="text-[13px] text-[#9AA3AF]">{resolveMsg}</p>}
            {resolvedItems.map((item, i) => (
              <a key={i} href={item.url} download={item.filename} rel="noopener noreferrer" className="flex min-h-[44px] items-center gap-3 rounded-[6px] border border-[#1E242E] px-4 font-medium text-[#F5F7FA]">
                {item.thumb ? <img src={item.thumb} alt="" className="h-10 w-10 rounded-[4px] object-cover" referrerPolicy="no-referrer" /> : <Download size={16} />}
                <span className="truncate">Download video{resolvedItems.length > 1 ? ` ${i + 1}` : ''} now</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Analyzed Media Preview Card */}
      {analyzedMedia && (
        <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-6 items-start">
            {analyzedMedia.thumbnail ? (
              <div className="w-full md:w-64 aspect-video rounded-[8px] overflow-hidden bg-[#0B0E13] border border-[#1E242E] relative shrink-0">
                <img
                  src={analyzedMedia.thumbnail}
                  alt={analyzedMedia.filename}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded-[6px] bg-[#0B0E13]/85 text-[#F5F7FA] text-[11px] font-medium border border-[#1E242E]">
                  {analyzedMedia.platform || 'Media'}
                </div>
              </div>
            ) : (
              <div className="w-full md:w-64 aspect-video rounded-[8px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center shrink-0">
                <Video size={32} className="text-[#9AA3AF]" />
              </div>
            )}

            <div className="flex-1 space-y-3 min-w-0">
              <div className="flex items-center gap-2 flex-wrap text-[12px]">
                <span className="px-2.5 py-0.5 rounded-[6px] bg-[#171D27] text-[#3B82F6] font-medium border border-[#1E242E]">
                  {analyzedMedia.format || analyzedMedia.type}
                </span>
                {analyzedMedia.resolution && (
                  <span className="px-2.5 py-0.5 rounded-[6px] bg-[#171D27] text-[#9AA3AF] font-mono border border-[#1E242E]">
                    {analyzedMedia.resolution}
                  </span>
                )}
                {analyzedMedia.size > 0 && (
                  <span className="text-[#9AA3AF] font-mono tabular-nums">
                    ~{formatFileSize(analyzedMedia.size)}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] line-clamp-1">
                  {analyzedMedia.title || analyzedMedia.filename}
                </h3>
                {analyzedMedia.author && (
                  <p className="text-[12px] text-[#9AA3AF] mt-0.5">
                    By {analyzedMedia.author}
                  </p>
                )}
              </div>

              <p className="text-[12px] text-[#9AA3AF] truncate font-mono">
                {analyzedMedia.sourceUrl}
              </p>

              {analyzedMedia.type === 'video' && (
                <video controls playsInline preload="metadata" src={analyzedMedia.downloadUrl} poster={analyzedMedia.thumbnail} className="aspect-video w-full rounded-[8px] bg-black" />
              )}
              {analyzedMedia.type === 'audio' && (
                <div className="pt-1">
                  <audio
                    controls
                    src={analyzedMedia.downloadUrl}
                    className="w-full h-9 rounded-[6px]"
                    preload="none"
                  />
                </div>
              )}

              <div className="pt-2 space-y-3">
                <div className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    id="rights-confirm-download"
                    checked={confirmedRights}
                    onChange={(e) => setConfirmedRights(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded-[4px] accent-[#3B82F6] bg-[#171D27] border-[#1E242E]"
                  />
                  <label htmlFor="rights-confirm-download" className="text-xs text-[#9AA3AF] select-none cursor-pointer leading-relaxed">
                    I confirm this is my own content, public-domain, or licensed for download.
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => handleDownload(analyzedMedia, false)}
                    disabled={!confirmedRights || downloading}
                    className="min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold rounded-[6px] flex items-center gap-2 text-[14px] transition-colors disabled:opacity-45"
                  >
                    <DownloadCloud size={16} />
                    <span>
                      {downloading
                        ? (downloadStatus || 'Downloading...')
                        : (analyzedMedia.type === 'video' ? 'Download Video' : (analyzedMedia.type === 'audio' ? 'Download Audio' : 'Download File'))}
                    </span>
                  </button>

                  {analyzedMedia.type === 'video' && analyzedMedia.audioUrl && (
                    <button
                      onClick={() => handleDownload(analyzedMedia, true)}
                      disabled={!confirmedRights || downloading}
                      className="min-h-[44px] px-5 bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[#F5F7FA] font-semibold rounded-[6px] flex items-center gap-2 text-[14px] transition-colors disabled:opacity-45"
                    >
                      <Music size={16} />
                      Download Audio (MP3)
                    </button>
                  )}

                <a
                  href={analyzedMedia.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 bg-[#171D27] hover:border-[#3B82F6] text-[#F5F7FA] font-medium rounded-[6px] border border-[#1E242E] flex items-center gap-2 text-[14px] transition-colors"
                >
                  <ExternalLink size={16} />
                  Open Source
                </a>
              </div>
            </div>
          </div>
        </div>

          {downloading && (
            <div className="space-y-2 pt-4 border-t border-[#1E242E]">
              <div className="flex justify-between text-[12px] font-mono text-[#9AA3AF]">
                <span>{downloadStatus}</span>
                <span className="tabular-nums">{downloadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#171D27] overflow-hidden border border-[#1E242E]">
                <div
                  className="h-full bg-[#3B82F6] transition-all duration-150"
                  style={{ width: `${downloadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Saved History List */}
      <div className="bg-[#12161D] border border-[#1E242E] p-6 sm:p-8 rounded-[8px] space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Clock size={18} className="text-[#3B82F6]" />
            <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">
              Recent Saved Media
            </h3>
          </div>
          {history.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-[12px] text-[#9AA3AF] hover:text-[#F5F7FA] transition flex items-center gap-1.5"
            >
              <Trash2 size={14} /> Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="text-center py-10 bg-[#171D27] rounded-[8px] border border-[#1E242E]">
            <HardDrive size={28} className="text-[#9AA3AF] mx-auto mb-2" />
            <p className="text-[14px] text-[#F5F7FA]">No downloaded items in local history.</p>
            <p className="text-[12px] text-[#9AA3AF] mt-1">Downloaded files will appear here for quick access.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((record) => (
              <div
                key={record.id}
                className="p-4 rounded-[8px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-150"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-[6px] bg-[#12161D] border border-[#1E242E] flex items-center justify-center text-[#3B82F6] shrink-0">
                    {record.mediaType === 'audio' ? <Music size={18} /> : <Video size={18} />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-[14px] text-[#F5F7FA] truncate">{record.filename}</h4>
                    <div className="flex items-center gap-2 text-[12px] text-[#9AA3AF] font-mono mt-0.5 tabular-nums">
                      <span>{formatFileSize(record.size)}</span>
                      <span>·</span>
                      <span>{formatRelativeTime(record.createdAt)}</span>
                      {record.resolution && (
                        <>
                          <span>·</span>
                          <span className="text-[#3B82F6]">{record.resolution}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={record.downloadUrl}
                    download={record.filename}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[36px] px-3.5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold rounded-[6px] text-[12px] flex items-center gap-1.5 transition-colors"
                  >
                    <Download size={14} /> Download Again
                  </a>
                  <button
                    onClick={() => removeFromHistory(record.id)}
                    aria-label="Remove item from history"
                    className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px] bg-[#12161D] border border-[#1E242E] transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
