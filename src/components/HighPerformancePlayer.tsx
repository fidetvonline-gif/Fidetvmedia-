import React, { useEffect, useRef, useState } from 'react';
import Hls from 'hls.js';
import { AlertCircle, Settings, Check, Maximize, Minimize, Play, RefreshCw, Tv } from 'lucide-react';

interface HighPerformancePlayerProps {
  url: string;
  playing?: boolean;
  muted?: boolean;
  controls?: boolean;
  playsinline?: boolean;
  onReady?: () => void;
  onError?: (error: any) => void;
  className?: string;
  poster?: string;
}

export default function HighPerformancePlayer({
  url,
  playing = true,
  muted = true,
  controls = true,
  playsinline = true,
  onReady,
  onError,
  className,
  poster
}: HighPerformancePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [retryMessage, setRetryMessage] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [levels, setLevels] = useState<any[]>([]);
  const [currentLevel, setCurrentLevel] = useState<number>(-1);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [finalUrl, setFinalUrl] = useState<string>(url);
  const [usingProxy, setUsingProxy] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (!url) return;

    const isHls = url.toLowerCase().includes('.m3u8') ||
                  url.toLowerCase().includes('playlist.m3u') ||
                  url.toLowerCase().includes('m3u8') ||
                  url.toLowerCase().includes('limex') ||
                  url.toLowerCase().includes('sh-cdn.com') ||
                  url.toLowerCase().includes('amagi.tv') ||
                  url.toLowerCase().includes('wurl.tv') ||
                  url.toLowerCase().includes('ottera.tv') ||
                  url.toLowerCase().includes('akamai');

    if (isHls) {
      let proxyReferer = '';
      try {
        const targetOrigin = new URL(url).origin;
        proxyReferer = targetOrigin + '/';
        if (url.includes('amagi.tv')) proxyReferer = 'https://www.rakuten.tv/';
        if (url.includes('ottera.tv')) proxyReferer = 'https://www.ottera.tv/';
        if (url.includes('limex') || url.includes('sh-cdn')) proxyReferer = 'https://limex.tv/';
      } catch (e) {}

      const pUrl = `/api/proxy-stream?url=${encodeURIComponent(url)}${proxyReferer ? `&referer=${encodeURIComponent(proxyReferer)}` : ''}`;
      setFinalUrl(pUrl);
      setUsingProxy(true);
    } else {
      setFinalUrl(url);
      setUsingProxy(false);
    }
  }, [url]);

  const toggleFullscreen = () => {
    if (!playerRef.current) return;

    if (!document.fullscreenElement) {
      playerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const networkRetryCountRef = useRef(0);
  const mediaRetryCountRef = useRef(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !finalUrl) return;

    setLoading(true);
    setError(null);
    setRetryMessage(null);
    setLevels([]);
    setCurrentLevel(-1);
    setShowQualityMenu(false);
    networkRetryCountRef.current = 0;
    mediaRetryCountRef.current = 0;

    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    if (video) {
      video.pause();
      video.src = '';
      try { video.load(); } catch (e) {}
    }

    const isHls = url.toLowerCase().includes('.m3u8') ||
                  url.toLowerCase().includes('playlist.m3u') ||
                  url.toLowerCase().includes('m3u8') ||
                  url.toLowerCase().includes('limex') ||
                  url.toLowerCase().includes('sh-cdn.com') ||
                  url.toLowerCase().includes('amagi.tv') ||
                  url.toLowerCase().includes('wurl.tv') ||
                  url.toLowerCase().includes('ottera.tv') ||
                  url.toLowerCase().includes('akamai');

    if (isHls && Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        debug: false,
        lowLatencyMode: false,
        backBufferLength: 60,
        maxBufferLength: 30,
        maxMaxBufferLength: 60,
        maxBufferSize: 60 * 1024 * 1024,
        liveSyncDurationCount: 3,
        liveMaxLatencyDurationCount: 10,
        manifestLoadingMaxRetry: 10,
        levelLoadingMaxRetry: 10,
        fragLoadingMaxRetry: 10,
        xhrSetup: (xhr) => {
          xhr.withCredentials = false;
        }
      });

      hlsRef.current = hls;
      hls.loadSource(finalUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!isMountedRef.current) return;
        setLoading(false);
        setError(null);
        setRetryMessage(null);

        if (hls.levels && hls.levels.length > 1) {
          setLevels(hls.levels);
        }

        if (playing && video.isConnected && video.readyState >= 2) {
          video.play().catch(e => {
            if (e.name !== 'AbortError' && e.name !== 'NotAllowedError') {
              console.warn('[Player Debug] Playback failure after manifest parse:', e.message);
            }
          });
        }
        onReady?.();
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          if (usingProxy && (data.details === 'manifestLoadError' || data.details === 'manifestParsingError')) {
            setUsingProxy(false);
            setFinalUrl(url);
            return;
          }

          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              if (networkRetryCountRef.current < 5) {
                networkRetryCountRef.current++;
                const msg = `Reconnecting (${networkRetryCountRef.current}/5)...`;
                setRetryMessage(msg);
                setTimeout(() => {
                  if (hlsRef.current && hlsRef.current === hls) {
                    hls.startLoad();
                  }
                }, 2000);
              } else {
                setError('Signal lost. The stream may be offline or restricted.');
                setRetryMessage(null);
                onError?.(data);
                hls.destroy();
              }
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              setError('Failed to establish stream link.');
              onError?.(data);
              hls.destroy();
              break;
          }
        }
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = finalUrl;
      video.addEventListener('loadedmetadata', () => {
        setLoading(false);
        if (playing && isMountedRef.current && video.readyState >= 2) {
          video.play().catch(() => {});
        }
        onReady?.();
      });
      video.addEventListener('error', (e) => {
        const err = (e.target as HTMLVideoElement).error;
        if (err && err.code !== 1) {
          setError('This stream format is temporarily unavailable on your browser. Tap reconnect or choose another station.');
          onError?.(e);
        }
      });
    } else {
      video.src = finalUrl;
      const handleLoaded = () => {
        setLoading(false);
        onReady?.();
      };
      video.addEventListener('loadedmetadata', handleLoaded);
      video.addEventListener('playing', handleLoaded);
      video.addEventListener('error', (e) => {
        const err = (e.target as HTMLVideoElement).error;
        if (err && err.code !== 1) {
          setError('This stream is temporarily unavailable. Tap reconnect or choose another station.');
          onError?.(e);
        }
      });
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [finalUrl, retryKey]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playing && isMountedRef.current && video.isConnected && video.readyState >= 2) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else if (!playing) {
      video.pause();
    }
  }, [playing]);

  return (
    <div
      ref={playerRef}
      className={`relative w-full h-full bg-black overflow-hidden flex items-center justify-center ${className || ''}`}
      onClick={() => {
        if (videoRef.current && videoRef.current.paused) {
          const playPromise = videoRef.current.play();
          if (playPromise !== undefined) {
            playPromise.catch(console.error);
          }
        }
      }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        muted={muted}
        controls={controls}
        playsInline={playsinline}
        crossOrigin="anonymous"
        poster={poster}
      />

      {videoRef.current?.paused && playing && !loading && !error && (
        <div className="absolute inset-0 z-40 bg-[#0B0E13]/60 flex flex-col items-center justify-center cursor-pointer">
          <div className="w-16 h-16 rounded-full bg-[#12161D] border border-[#1E242E] flex items-center justify-center">
            <Play className="w-7 h-7 text-[#F5F7FA] ml-0.5 fill-current" />
          </div>
          <p className="mt-3 text-[#F5F7FA] font-medium text-[12px]">Click to play stream</p>
        </div>
      )}

      {levels.length > 0 && (
        <div className="absolute bottom-14 right-4 z-30 flex items-center gap-2">
          {showQualityMenu && (
            <div className="absolute bottom-12 right-0 bg-[#12161D] border border-[#1E242E] rounded-[8px] p-1.5 min-w-[140px] shadow-2xl">
              <div className="px-3 py-1.5 text-[11px] font-medium text-[#9AA3AF] border-b border-[#1E242E] mb-1">
                Quality
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (hlsRef.current) hlsRef.current.currentLevel = -1;
                  setCurrentLevel(-1);
                  setShowQualityMenu(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 text-[12px] font-medium rounded-[6px] transition-colors cursor-pointer ${
                  currentLevel === -1 ? 'bg-[#171D27] text-[#3B82F6]' : 'text-[#F5F7FA] hover:bg-[#171D27]'
                }`}
              >
                <span>Auto</span>
                {currentLevel === -1 && <Check className="w-3.5 h-3.5" />}
              </button>

              {levels.slice().reverse().map((level, idx) => {
                const originalIdx = levels.length - 1 - idx;
                const label = level.height ? `${level.height}p` : `${(level.bitrate / 1000).toFixed(0)}k`;
                return (
                  <button
                    key={originalIdx}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (hlsRef.current) hlsRef.current.currentLevel = originalIdx;
                      setCurrentLevel(originalIdx);
                      setShowQualityMenu(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 text-[12px] font-medium rounded-[6px] transition-colors cursor-pointer ${
                      currentLevel === originalIdx ? 'bg-[#171D27] text-[#3B82F6]' : 'text-[#F5F7FA] hover:bg-[#171D27]'
                    }`}
                  >
                    <span>{label}</span>
                    {currentLevel === originalIdx && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowQualityMenu(!showQualityMenu);
            }}
            aria-label="Video Quality"
            className="min-h-[36px] px-3 bg-[#12161D]/90 rounded-[6px] text-[#F5F7FA] hover:border-[#3B82F6] border border-[#1E242E] flex items-center gap-1.5 text-[12px] font-medium transition-colors"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{currentLevel === -1 ? 'Auto' : levels[currentLevel]?.height ? `${levels[currentLevel].height}p` : 'Manual'}</span>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFullscreen();
            }}
            aria-label={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            className="min-h-[36px] min-w-[36px] bg-[#12161D]/90 rounded-[6px] text-[#F5F7FA] hover:border-[#3B82F6] border border-[#1E242E] flex items-center justify-center transition-colors"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>
        </div>
      )}

      {loading && !error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0E13]/85 z-10 gap-2 p-4">
          <Tv className="w-7 h-7 text-[#3B82F6]" />
          {retryMessage && (
            <p className="text-[#F5F7FA] text-[12px] font-mono bg-[#12161D] px-3 py-1 rounded-[6px] border border-[#1E242E]">
              {retryMessage}
            </p>
          )}
        </div>
      )}

      {error && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0B0E13]/95 z-20 p-6 text-center">
          <AlertCircle className="w-10 h-10 text-[#E10600] mb-3" />
          <h3 className="text-[18px] font-display font-bold text-[#F5F7FA] mb-1.5">Signal Lost</h3>
          <p className="text-[#9AA3AF] text-[14px] max-w-sm mx-auto leading-[1.55] mb-6">
            {error}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                setError(null);
                setRetryKey(prev => prev + 1);
              }}
              className="min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] text-[14px] font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Reconnect Stream
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[#F5F7FA] rounded-[6px] text-[14px] font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Maximize className="w-4 h-4" />
              Open Direct Link
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
