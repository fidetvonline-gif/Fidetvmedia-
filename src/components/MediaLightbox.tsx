import React from 'react';
import { X, Download } from 'lucide-react';
import ReactPlayer from 'react-player';

const Player = ReactPlayer as any;

interface MediaLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  mediaUrl: string;
  type: 'image' | 'video';
  title?: string;
  isNative?: boolean;
}

export default function MediaLightbox({ isOpen, onClose, mediaUrl, type, title, isNative }: MediaLightboxProps) {
  const handleDownload = async () => {
    try {
      const response = await fetch(mediaUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = title || `fidetv-media-${Date.now()}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download failed:', error);
      window.open(mediaUrl, '_blank');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] bg-[#0B0E13]/95 flex flex-col items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Controls Header */}
      <div className="w-full max-w-[1200px] flex justify-between items-center pb-4 gap-4" onClick={(e) => e.stopPropagation()}>
        <div className="min-w-0">
          <span className="text-[12px] font-medium text-[#3B82F6] block">Media Viewer</span>
          <h2 className="text-[#F5F7FA] font-display font-semibold text-[16px] truncate">
            {title || 'Viewing Content'}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleDownload}
            aria-label="Download Media"
            className="min-h-[44px] min-w-[44px] px-3 bg-[#12161D] hover:border-[#3B82F6] border border-[#1E242E] rounded-[6px] text-[#F5F7FA] flex items-center justify-center transition-colors duration-150"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            aria-label="Close Media Viewer"
            className="min-h-[44px] min-w-[44px] px-3 bg-[#12161D] hover:border-[#3B82F6] border border-[#1E242E] rounded-[6px] text-[#F5F7FA] flex items-center justify-center transition-colors duration-150"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Media Area */}
      <div
        className="relative w-full max-w-[1200px] flex-1 flex items-center justify-center min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {type === 'image' ? (
          <img
            src={mediaUrl}
            alt={title || 'Full Screen Media'}
            className="max-w-full max-h-full object-contain rounded-[8px] border border-[#1E242E]"
          />
        ) : isNative ? (
          <div className="w-full max-w-5xl aspect-video bg-black rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E] flex items-center justify-center">
            <video
              src={mediaUrl}
              className="w-full h-full object-contain"
              controls
              autoPlay
              playsInline
            />
          </div>
        ) : (
          <div className="w-full max-w-5xl aspect-video bg-black rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E]">
            <Player
              url={mediaUrl}
              width="100%"
              height="100%"
              playing
              controls
              config={{
                youtube: {
                  playerVars: { showinfo: 0, modestbranding: 1, rel: 0 }
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
