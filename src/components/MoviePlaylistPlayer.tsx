import { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, ListVideo } from 'lucide-react';
import type { Movie } from '@/data/movies';
import { formatViews } from '@/data/movies';
import { nextIndex, prevIndex, embedParams, type RepeatMode } from '@/data/playlist';

declare global { interface Window { YT?: any; onYouTubeIframeAPIReady?: () => void; } }
let apiPromise: Promise<any> | null = null;
function loadYT(): Promise<any> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiPromise) apiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { prev?.(); resolve(window.YT); };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s);
  });
  return apiPromise;
}

/** FideTV playlist player: big stage, queue, next/prev, shuffle/repeat,
 *  autoplay-next on end via YouTube IFrame API. YouTube branding stays
 *  (required); FideTV branding frames the player. */
export default function MoviePlaylistPlayer({ queue, startIndex = 0, autoPlay = true, onClose }: {
  queue: Movie[]; startIndex?: number; autoPlay?: boolean; onClose?: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const [started, setStarted] = useState(autoPlay);
  const [playing, setPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('all');
  const [showQueue, setShowQueue] = useState(true);
  const playerRef = useRef<any>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ index, shuffle, repeat, queue });
  stateRef.current = { index, shuffle, repeat, queue };
  const movie = queue[index] || queue[0];

  const go = (i: number | null) => { if (i === null) { setPlaying(false); return; } setIndex(i); setStarted(true); };
  const next = () => go(nextIndex(stateRef.current.index, queue.length, repeat, shuffle));
  const prev = () => go(prevIndex(index, queue.length, repeat));

  useEffect(() => { setIndex(startIndex); setStarted(autoPlay); }, [startIndex, autoPlay, queue]);

  useEffect(() => {
    if (!started || !movie || !hostRef.current) return;
    let destroyed = false;
    loadYT().then((YT) => {
      if (destroyed || !hostRef.current) return;
      playerRef.current?.destroy?.();
      const el = document.createElement('div'); el.className = 'absolute inset-0 w-full h-full';
      hostRef.current.replaceChildren(el);
      playerRef.current = new YT.Player(el, {
        videoId: movie.id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { rel: 0, modestbranding: 1, playsinline: 1, autoplay: 1 },
        events: {
          onReady: (e: any) => { e.target.playVideo(); },
          onStateChange: (e: any) => {
            setPlaying(e.data === YT.PlayerState.PLAYING);
            if (e.data === YT.PlayerState.ENDED) {
              const s = stateRef.current;
              const n = nextIndex(s.index, s.queue.length, s.repeat, s.shuffle);
              if (n === null) setPlaying(false);
              else if (n === s.index) { e.target.seekTo(0); e.target.playVideo(); }
              else setIndex(n);
            }
          },
        },
      });
    }).catch(() => {});
    return () => { destroyed = true; };
  }, [started, movie?.id]);

  if (!movie) return null;
  const btn = 'min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#1E242E] text-sm font-semibold';
  const active = 'bg-[#E10600] border-[#E10600] text-white';

  return (
    <div className="border border-[#1E242E] rounded-[10px] overflow-hidden bg-[#10141B]">
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#0B0E13]">
        <p className="font-display font-bold tracking-wide">🎬 FideTV <span className="text-[#E10600]">Movies</span> <span className="text-[#9AA3AF] font-normal text-sm">· Playlist {index + 1}/{queue.length}</span></p>
        {onClose && <button type="button" onClick={onClose} className={btn} aria-label="Close playlist">✕</button>}
      </div>
      <div className="grid lg:grid-cols-[1fr_320px]">
        <div>
          <div className="relative aspect-video bg-black">
            {started ? (
              <div ref={hostRef} className="absolute inset-0 [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:w-full [&>iframe]:h-full" />
            ) : (
              <button type="button" onClick={() => setStarted(true)} aria-label={`Play ${movie.title}`} className="absolute inset-0 w-full">
                <img src={movie.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col items-center justify-center gap-3 p-6">
                  <span className="w-16 h-16 rounded-full bg-[#E10600] flex items-center justify-center"><Play className="w-7 h-7 text-white fill-white" /></span>
                  <span className="text-lg font-display font-bold text-center line-clamp-2">{movie.title}</span>
                  <span className="text-xs text-white/80">{movie.channel} · {movie.kind === 'trailer' ? 'Trailer' : 'Full Movie'}</span>
                </span>
              </button>
            )}
          </div>
          <div className="p-4 space-y-3">
            <div>
              <h2 className="text-lg font-display font-bold leading-snug line-clamp-2">{movie.title}</h2>
              <p className="text-xs text-[#9AA3AF]">{movie.channel}{movie.region ? ` · ${movie.region}` : ''}{movie.views ? ` · ${formatViews(movie.views)}` : ''} · Up next auto-plays</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={btn} onClick={prev} aria-label="Previous movie"><SkipBack className="w-4 h-4" /></button>
              <button type="button" className={`${btn} ${active}`} onClick={() => {
                if (!started) { setStarted(true); return; }
                if (playing) playerRef.current?.pauseVideo?.(); else playerRef.current?.playVideo?.();
              }} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}</button>
              <button type="button" className={btn} onClick={next} aria-label="Next movie"><SkipForward className="w-4 h-4" /></button>
              <button type="button" className={`${btn} ${shuffle ? active : ''}`} onClick={() => setShuffle(v => !v)} aria-pressed={shuffle}><Shuffle className="w-4 h-4" /> Shuffle</button>
              <button type="button" className={`${btn} ${repeat !== 'off' ? active : ''}`} onClick={() => setRepeat(r => r === 'all' ? 'one' : r === 'one' ? 'off' : 'all')} aria-pressed={repeat !== 'off'}>
                <Repeat className="w-4 h-4" /> {repeat === 'one' ? 'Repeat 1' : repeat === 'all' ? 'Repeat all' : 'Repeat off'}
              </button>
              <button type="button" className={`${btn} lg:hidden`} onClick={() => setShowQueue(v => !v)}><ListVideo className="w-4 h-4" /> Queue</button>
            </div>
          </div>
        </div>
        <aside className={`${showQueue ? 'block' : 'hidden'} lg:block border-t lg:border-t-0 lg:border-l border-[#1E242E] max-h-[560px] overflow-y-auto`} aria-label="Up next queue">
          <p className="px-4 py-3 text-sm font-semibold sticky top-0 bg-[#10141B]">Up next</p>
          <ol>
            {queue.map((m, i) => (
              <li key={`${m.id}-${i}`}>
                <button type="button" onClick={() => go(i)} aria-current={i === index}
                  className={`w-full text-left flex gap-3 px-3 py-2.5 min-h-[64px] ${i === index ? 'bg-[#E10600]/15 border-l-4 border-[#E10600]' : 'border-l-4 border-transparent hover:bg-white/5'}`}>
                  <span className="relative shrink-0 w-24 aspect-video bg-black rounded overflow-hidden">
                    <img src={m.thumbnail} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    {i === index && <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-[11px] font-bold">{playing ? '▶ Playing' : 'Now'}</span>}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug line-clamp-2">{m.title}</span>
                    <span className="block text-xs text-[#9AA3AF] mt-0.5">{m.channel} · {m.kind === 'trailer' ? 'Trailer' : 'Full Movie'}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </div>
      {/* embed params reference for fallback: {embedParams()} */}
    </div>
  );
}
