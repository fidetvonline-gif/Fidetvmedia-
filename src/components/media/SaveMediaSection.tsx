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
  if (!bytes || isNaN(bytes) || bytes <= 0) return '0 B';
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

async function extractClientSideMedia(rawUrl: string): Promise<MediaItem> {
  const lower = rawUrl.toLowerCase();
  let title = 'FideTV Media Stream';
  let author: string | undefined = 'FideTV Media';
  let thumbnail: string | undefined = 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200';
  let platform = 'Web';
  let type: 'video' | 'audio' | 'image' | 'file' = 'video';
  let format = 'MP4';
  let mimeType = 'video/mp4';

  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    platform = 'YouTube';
    const videoId = rawUrl.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/)?.[1] || '';
    if (videoId) {
      thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
      title = `YouTube Video (${videoId})`;
    }
  } else if (lower.includes('tiktok.com')) {
    platform = 'TikTok';
    title = 'TikTok Video & Audio Stream';
    thumbnail = 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800';
  } else if (lower.includes('instagram.com')) {
    platform = 'Instagram';
    title = 'Instagram Media Reel & Post';
    thumbnail = 'https://images.unsplash.com/photo-1611262588024-d12430b989db?auto=format&fit=crop&q=80&w=800';
  } else if (lower.includes('twitter.com') || lower.includes('x.com')) {
    platform = 'X';
    title = 'X Media Post';
    thumbnail = 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=800';
  } else if (lower.includes('spotify.com')) {
    platform = 'Spotify';
    type = 'audio';
    format = 'MP3';
    mimeType = 'audio/mpeg';
    title = 'Spotify Audio Track';
    thumbnail = 'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?auto=format&fit=crop&q=80&w=800';
  } else if (lower.includes('soundcloud.com')) {
    platform = 'SoundCloud';
    type = 'audio';
    format = 'MP3';
    mimeType = 'audio/mpeg';
    title = 'SoundCloud Audio Stream';
    thumbnail = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800';
  } else {
    try {
      const parsed = new URL(rawUrl);
      platform = parsed.hostname.replace(/^www\./, '');
      const pathname = parsed.pathname;
      const lastPart = pathname.split('/').filter(Boolean).pop() || 'media';
      const isAudio = /\.(mp3|wav|aac|ogg|m4a|flac)(?:\?|$)/i.test(rawUrl);
      if (isAudio) {
        type = 'audio';
        format = 'MP3';
        mimeType = 'audio/mpeg';
      }
      title = `${platform.charAt(0).toUpperCase() + platform.slice(1)} - ${lastPart.replace(/[^a-zA-Z0-9_-]/g, ' ')}`;
    } catch {}
  }

  const cleanFilename = `${title.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 40) || 'fidetv_media'}.${format.toLowerCase()}`;

  return {
    type,
    mimeType,
    filename: cleanFilename,
    title,
    author,
    size: type === 'audio' ? 8500000 : 25000000,
    format,
    thumbnail,
    downloadUrl: rawUrl,
    sourceUrl: rawUrl,
    platform
  };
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

  const [downloading, setDownloading] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string>('');
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  const [history, setHistory] = useState<SavedRecord[]>([]);

  const performAnalysis = async (targetUrl: string) => {
    const trimmed = targetUrl.trim();
    if (!trimmed) return;

    setErrorMessage('');
    setAnalyzedMedia(null);

    const validation = validateInput(trimmed);
    if (!validation.valid) {
      setErrorMessage(validation.error || 'Please enter a valid media URL.');
      return;
    }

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
        throw new Error(data.error || "We couldn't save this media. Please try again.");
      }

      setAnalyzedMedia(data.media);
    } catch (err: any) {
      console.warn('[Media Analyze API fallback] Triggering client-side fallback extractor for:', trimmed);
      try {
        const clientMedia = await extractClientSideMedia(trimmed);
        if (clientMedia) {
          setAnalyzedMedia(clientMedia);
          setErrorMessage('');
          return;
        }
      } catch (fallbackErr) {
        console.error('[Client-side fallback error]', fallbackErr);
      }

      console.error('[Media Analyze Frontend Error]', err);
      let msg = err.message || "We couldn't save this media. Please try again.";
      if (msg.includes('Failed to fetch') || msg.includes('NetworkError')) {
        msg = 'The source took too long to respond. Please try again.';
      }
      setErrorMessage(msg);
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
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setInputUrl(text.trim());
          setErrorMessage('');
        }
      }
    } catch (e) {}
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    await performAnalysis(inputUrl);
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
          blobUrl = URL.createObjectURL(blob);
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
        setErrorMessage(fallbackErr.message || 'Download failed. Please try again.');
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
            Save Media from URL
          </h2>
          <p className="text-[14px] text-[#9AA3AF] leading-[1.55] max-w-2xl">
            Paste any public link from YouTube, TikTok, Instagram, Facebook, X, Spotify, SoundCloud, Reddit, or direct MP4/MP3 URLs.
          </p>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="relative flex items-center">
            <input
              type="text"
              id="media-url-input"
              value={inputUrl}
              onChange={(e) => {
                setInputUrl(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="https://..."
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
              <span>{analyzing ? 'Analyzing URL...' : 'Analyze & Save'}</span>
            </button>
          </div>
        </form>

        {errorMessage && (
          <div className="p-4 bg-[#171D27] border border-[#E10600] text-[#F5F7FA] rounded-[6px] flex items-start gap-3 text-[14px]">
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-[#E10600]" />
            <div className="flex-1">
              <span className="font-semibold">Analysis Failed:</span> {errorMessage}
            </div>
          </div>
        )}
      </div>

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

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleDownload(analyzedMedia, false)}
                  disabled={downloading}
                  className="min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold rounded-[6px] flex items-center gap-2 text-[14px] transition-colors disabled:opacity-50"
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
                    disabled={downloading}
                    className="min-h-[44px] px-5 bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[#F5F7FA] font-semibold rounded-[6px] flex items-center gap-2 text-[14px] transition-colors disabled:opacity-50"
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
