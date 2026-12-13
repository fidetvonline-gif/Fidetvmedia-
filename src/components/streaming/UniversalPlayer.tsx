import React, { useState, useEffect, useRef } from 'react';
import { UniversalStreamService, NormalizedStream } from '../../lib/streaming';
import HlsPlayer from './HlsPlayer';
import ReactPlayer from 'react-player';
import { AlertCircle, RefreshCw, Tv, ExternalLink } from 'lucide-react';
import { cn } from '../../lib/utils';
import { YouTubeVideoPlayer } from './../YouTubeVideoPlayer';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

const Player = ReactPlayer as any;

interface UniversalPlayerProps {
  channel: any;
  autoPlay?: boolean;
  muted?: boolean;
  onError?: (error: string) => void;
  className?: string;
}

const UniversalPlayer: React.FC<UniversalPlayerProps> = ({
  channel,
  autoPlay = true,
  muted = false,
  onError,
  className
}) => {
  const [stream, setStream] = useState<NormalizedStream | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [failCount, setFailCount] = useState(0);

  const loadingRef = useRef(loading);
  useEffect(() => { loadingRef.current = loading; }, [loading]);

  useEffect(() => {
    if (!channel) {
      console.log('[Universal Player] No channel data passed');
      return;
    }

    console.log(`[Universal Player] Loading Channel: ${channel.name} (${channel.url})`);
    const normalized = UniversalStreamService.normalize(channel);
    setStream(normalized);
    setError(null);
    setFailCount(0);

    if (normalized.type === 'unknown') {
      setLoading(false);
      setError('Unknown signal format. This broadcast type is not supported.');
      return;
    }

    setLoading(true);
    console.log(`[Universal Player] Normalized stream:`, normalized);

    if (normalized.type === 'youtube') {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [channel]);

  useEffect(() => {
    if (!loading) return;

    if (stream?.type === 'youtube' || stream?.type === 'facebook' || stream?.type === 'vimeo') {
      return;
    }

    const watchdog = setTimeout(() => {
      console.warn(`[Universal Player] Signal Watchdog Timeout for: ${stream?.url}`);
      setError('Signal acquisition is taking too long. This source might be congested or restricted.');
      setLoading(false);
    }, 60000);

    return () => clearTimeout(watchdog);
  }, [loading, retryKey, stream?.type, stream?.url]);

  const handleReady = React.useCallback(() => {
    if (stream) {
      console.log(`[Universal Player] Playback ready for: ${stream.name}`);
    }
    setLoading(false);
    setError(null);
    setFailCount(0);
  }, [stream]);

  const handleError = React.useCallback((e: any) => {
    if (stream && !stream.needsProxy && failCount === 0) {
      console.warn(`[Universal Player] Direct playback failure for ${stream.url}. Switching to Proxy Bridge...`, e);
      setStream({ ...stream, needsProxy: true });
      setLoading(true);
      setError(null);
      setFailCount(1);
      setRetryKey(k => k + 1);
      return;
    }

    console.warn(`[Universal Player] Playback error:`, e);

    const isProbablyCors = stream && !stream.needsProxy && (e?.name === 'NotAllowedError' || e?.name === 'SecurityError');
    if (isProbablyCors && failCount === 0) {
      setStream({ ...stream, needsProxy: true });
      setLoading(true);
      setError(null);
      setFailCount(1);
      setRetryKey(k => k + 1);
      return;
    }

    const msg = getFriendlyErrorMessage(e, 'player', 'UniversalPlayer');
    setError(msg);
    setLoading(false);

    setFailCount(prev => prev + 1);

    if (onError) {
      onError(msg);
    }
  }, [stream, failCount, onError]);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !stream || stream.type !== 'mp4') return;

    if (autoPlay) {
      video.play().catch(err => {
        if (err.name !== 'AbortError') {
          console.warn('[UniversalPlayer] MP4 playback error:', err);
        }
      });
    }

    return () => {
      video.pause();
      video.removeAttribute('src');
      video.load();
    };
  }, [stream, autoPlay]);

  if (!stream) return null;

  return (
    <div className={cn("relative w-full aspect-video bg-black rounded-[8px] overflow-hidden border border-[#1E242E] shadow-2xl", className)}>
      {loading && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0B0E13]/90 p-6 text-center">
          <Tv className="w-8 h-8 text-[#3B82F6] mb-3" />
          <p className="text-[#F5F7FA] text-[14px] font-medium mb-4">
            Connecting to stream...
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setError(null);
                setLoading(true);
                setRetryKey(k => k + 1);
              }}
              className="min-h-[36px] px-4 bg-[#171D27] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA] text-[12px] font-medium border border-[#1E242E] transition-colors"
            >
              Retry Stream
            </button>
            {onError && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onError("User initiated signal skip");
                }}
                className="min-h-[36px] px-4 bg-[#171D27] hover:border-[#3B82F6] rounded-[6px] text-[#9AA3AF] hover:text-[#F5F7FA] text-[12px] font-medium border border-[#1E242E] transition-colors"
              >
                Skip Channel
              </button>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0B0E13]/95 p-6 text-center">
          <AlertCircle className="w-10 h-10 text-[#E10600] mb-3" />
          <h3 className="text-[#F5F7FA] text-[18px] font-display font-semibold mb-1.5">Stream Unavailable</h3>
          <p className="text-[#9AA3AF] text-[14px] max-w-md mb-5">{error}</p>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setError(null);
                setLoading(true);
                setRetryKey(k => k + 1);
              }}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] text-[14px] font-semibold transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Reconnect
            </button>

            {onError && (
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  onError('Switching to another station');
                }}
                className="inline-flex items-center gap-2 min-h-[44px] px-5 bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[#F5F7FA] rounded-[6px] text-[14px] font-medium transition-colors"
              >
                <Tv className="w-4 h-4 text-[#3B82F6]" />
                Next Channel
              </button>
            )}
          </div>
        </div>
      )}

      <div key={retryKey} className="w-full h-full">
        {stream.type === 'youtube' ? (
          <YouTubeVideoPlayer
            videoId={stream.url}
            autoPlay={autoPlay}
            muted={muted}
            className="w-full h-full"
            onReady={handleReady}
            onError={handleError}
          />
        ) : stream.type === 'facebook' || stream.type === 'vimeo' ? (
          <Player
            url={stream.url}
            width="100%"
            height="100%"
            playing={autoPlay}
            muted={muted}
            controls={true}
            onReady={handleReady}
            onError={handleError}
            config={{
              youtube: { playerVars: {} },
              facebook: { attributes: { crossOrigin: 'anonymous' } }
            } as any}
          />
        ) : stream.type === 'hls' || stream.type === 'mpeg-ts' ? (
          <HlsPlayer
            src={stream.needsProxy ? `/api/proxy-stream?url=${encodeURIComponent(stream.url)}` : stream.url}
            autoPlay={autoPlay}
            muted={muted}
            onReady={handleReady}
            onError={handleError}
          />
        ) : stream.type === 'official_embed' ? (
          <div className="relative w-full h-full bg-[#12161D] flex flex-col items-center justify-center p-6 text-center">
            <div className="w-12 h-12 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center mb-4 text-[#3B82F6]">
              <Tv className="w-6 h-6" />
            </div>
            <span className="px-3 py-1 bg-[#E10600] text-[#F5F7FA] rounded-full text-[11px] font-semibold mb-3">
              Official Broadcast Portal
            </span>
            <h3 className="text-[#F5F7FA] text-[20px] font-display font-bold mb-2">
              {stream.name}
            </h3>
            <p className="text-[#9AA3AF] text-[14px] max-w-md mb-6 leading-[1.55]">
              Direct viewing on the broadcaster portal is required for HD playback. Launch the stream below.
            </p>
            <a
              href={stream.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-6 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] text-[14px] font-semibold transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Watch Official Stream
            </a>
          </div>
        ) : stream.type === 'dash' ? (
          <video
            ref={videoRef}
            src={stream.url}
            className="w-full h-full object-contain"
            muted={muted}
            controls
            preload="auto"
            onLoadedMetadata={handleReady}
            onCanPlay={handleReady}
            onError={handleError}
            playsInline
          />
        ) : stream.type === 'mp4' ? (
          <video
            ref={videoRef}
            src={stream.needsProxy ? `/api/proxy-stream?url=${encodeURIComponent(stream.url)}` : stream.url}
            className="w-full h-full object-contain"
            muted={muted}
            controls
            preload="auto"
            onLoadedMetadata={handleReady}
            onCanPlay={handleReady}
            onError={handleError}
            playsInline
          />
        ) : (
          <div className="flex items-center justify-center h-full text-[#9AA3AF] font-mono text-[14px]">
            UNKNOWN STREAM FORMAT
          </div>
        )}
      </div>
    </div>
  );
};

export default UniversalPlayer;
