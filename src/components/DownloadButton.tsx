import React, { useEffect, useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { resolveDownload, saveFile, type VideoDownload } from '@/lib/downloads';

/** Drop into Movies cards / watch page / playlist player:
 *  <DownloadButton youtubeVideoId={movie.youtube_video_id} />
 *  Renders nothing until an original file is mapped — no dead buttons. */
export default function DownloadButton({ youtubeVideoId, className = '' }: { youtubeVideoId?: string; className?: string }) {
  const [d, setD] = useState<VideoDownload | null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let on = true;
    if (youtubeVideoId) resolveDownload(youtubeVideoId).then(v => on && setD(v)).catch(() => {});
    return () => { on = false; };
  }, [youtubeVideoId]);
  if (!d) return null;
  return (
    <button type="button" disabled={busy}
      onClick={e => { e.stopPropagation(); setBusy(true); saveFile(d); setTimeout(() => setBusy(false), 1200); }}
      className={`inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-60 ${className}`}
      aria-label={`Download ${d.title}`}>
      {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
      Download{d.file_size ? ` (${(d.file_size / 1048576).toFixed(1)} MB)` : ''}
    </button>
  );
}
