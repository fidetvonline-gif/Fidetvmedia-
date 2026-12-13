import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ExternalLink, Youtube, Play } from 'lucide-react';

interface YouTubeVideoPlayerProps {
  videoId: string;
  autoPlay?: boolean;
  muted?: boolean;
  onReady?: () => void;
  onError?: (error: string) => void;
  className?: string;
}

export const YouTubeVideoPlayer: React.FC<YouTubeVideoPlayerProps> = ({
  videoId,
  autoPlay = true,
  muted = false,
  onReady,
  className
}) => {
  const [useDirectLink, setUseDirectLink] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onReady) onReady();
    }, 1200);
    return () => clearTimeout(timer);
  }, [videoId, onReady]);

  const getEmbedInfo = (idOrUrl: string) => {
    if (!idOrUrl) return { embedUrl: '', officialUrl: '' };
    let processed = idOrUrl.trim();
    if (processed.startsWith('<iframe')) {
      const match = processed.match(/src="([^"]+)"/);
      if (match) {
        processed = match[1];
      }
    }

    const officialUrl = processed.startsWith('http') ? processed : `https://www.youtube.com/${processed}`;

    if (processed.includes('@') || processed.includes('/channel/') || processed.includes('/c/') || processed.includes('/user/')) {
      const liveUrl = officialUrl.endsWith('/live') ? officialUrl : `${officialUrl.replace(/\/$/, '')}/live`;
      return {
        embedUrl: '',
        officialUrl: liveUrl,
        isChannelUrl: true
      };
    }

    const match = processed.match(/(?:v=|embed\/|youtu\.be\/|\/v\/|watch\?v=|^)([a-zA-Z0-9_-]{11})(?:[?&]|$)/);
    const id = match ? match[1] : processed;

    const params = new URLSearchParams();
    params.set('rel', '0');
    params.set('modestbranding', '1');
    if (autoPlay) params.set('autoplay', '1');
    if (muted) params.set('mute', '1');

    return {
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`,
      officialUrl: `https://www.youtube.com/watch?v=${id}`,
      isChannelUrl: false
    };
  };

  const info = getEmbedInfo(videoId);

  if (!info.embedUrl && !info.isChannelUrl) {
    return (
      <div className={cn("flex items-center justify-center w-full aspect-video bg-[#0B0E13] rounded-[8px] text-[#9AA3AF] text-[14px]", className)}>
        Invalid Video
      </div>
    );
  }

  if (info.isChannelUrl || useDirectLink) {
    return (
      <div className={cn("relative w-full aspect-video bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden shadow-2xl flex flex-col items-center justify-center p-6 text-center", className)}>
        <div className="w-12 h-12 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center mb-4 text-[#E10600]">
          <Youtube className="w-6 h-6" />
        </div>
        <h3 className="text-[#F5F7FA] text-[18px] font-display font-bold mb-2">Official Live Stream</h3>
        <p className="text-[#9AA3AF] text-[14px] max-w-md mb-5 leading-[1.55]">
          This broadcaster restricts in-app embedding. Open the official YouTube stream directly in HD.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={info.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#E10600] hover:bg-[#c50500] text-[#F5F7FA] rounded-[6px] text-[14px] font-semibold transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            Watch Live on YouTube
          </a>
          {useDirectLink && (
            <button
              onClick={() => setUseDirectLink(false)}
              className="min-h-[44px] px-4 bg-[#171D27] hover:border-[#3B82F6] text-[#F5F7FA] rounded-[6px] text-[14px] font-medium transition-colors border border-[#1E242E]"
            >
              Try In-App Player
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full aspect-video bg-black rounded-[8px] overflow-hidden shadow-2xl group", className)}>
      <iframe
        width="100%"
        height="100%"
        src={info.embedUrl}
        frameBorder="0"
        allowFullScreen
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="no-referrer-when-downgrade"
        title="YouTube video player"
        className="w-full h-full"
        onError={() => setUseDirectLink(true)}
        onLoad={() => {
          if (onReady) onReady();
        }}
      ></iframe>

      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex gap-2">
        <button
          onClick={() => setUseDirectLink(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0B0E13]/90 hover:bg-[#171D27] text-[#F5F7FA] rounded-[6px] text-[12px] font-medium border border-[#1E242E] transition-colors"
          title="Switch to Official View"
        >
          <Youtube className="w-3.5 h-3.5 text-[#E10600]" />
          <span>Watch on YouTube</span>
        </button>
        <a
          href={info.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open on YouTube"
          className="flex items-center justify-center px-2.5 py-1.5 bg-[#0B0E13]/90 hover:bg-[#171D27] text-[#F5F7FA] rounded-[6px] border border-[#1E242E]"
        >
          <ExternalLink className="w-3.5 h-3.5 text-[#9AA3AF]" />
        </a>
      </div>
    </div>
  );
};
