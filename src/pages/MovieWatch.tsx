import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react';
import { SEO } from '@/components/SEO';
import MovieShare from '@/components/MovieShare';
import MovieReactions from '@/components/MovieReactions';
import PushOptIn from '@/components/PushOptIn';
import {
  FALLBACK_MOVIES,
  formatDate,
  formatViews,
  channelSlug,
  movieSlug,
  type Movie,
} from '@/data/movies';

export default function MovieWatch() {
  const { slug = '' } = useParams();
  const videoId = slug.slice(-11);
  const validId = /^[A-Za-z0-9_-]{11}$/.test(videoId);
  const [movies, setMovies] = useState<Movie[]>(FALLBACK_MOVIES);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/movies')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('feed'))))
      .then((data) => {
        if (!cancelled && Array.isArray(data?.movies) && data.movies.length) {
          setMovies(data.movies);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const movie = useMemo(
    () =>
      movies.find((item) => item.id === videoId) ||
      (validId
        ? {
            id: videoId,
            title: 'Nollywood Movie',
            channel: 'YouTube',
            category: 'Nollywood',
            publishedAt: null,
            thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
            views: 0,
            watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
            embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`,
          }
        : null),
    [movies, videoId, validId]
  );

  const related = movies.filter((item) => item.id !== videoId).slice(0, 6);

  if (!movie) {
    return (
      <div className="bg-[#0B0E13] text-[#F5F7FA] py-16">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 space-y-4">
          <h1 className="text-3xl font-display font-bold">This movie link is not available</h1>
          <p className="text-sm text-[#9AA3AF]">Browse the latest Nollywood movies instead.</p>
          <Link to="/movies" className="inline-flex min-h-[44px] items-center px-5 bg-[#E10600] text-white text-sm font-semibold rounded-[6px]">
            Browse movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-20">
      <SEO
        title={`${movie.title} — Watch on FideTV Movies`}
        description={`Watch ${movie.title} from ${movie.channel} on FideTV Movies through YouTube's official player.`}
        url={`/movies/watch/${movieSlug(movie)}`}
        image={movie.thumbnail}
        type="video.movie"
      />
      <section className="py-8 md:py-12">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 space-y-5">
          <Link to="/movies" className="inline-flex items-center gap-2 text-sm text-[#9AA3AF] hover:text-white min-h-[44px]">
            <ArrowLeft className="w-4 h-4" /> All movies
          </Link>
          {/* Plays immediately on arrival — no second click-to-play. */}
          <div className="relative aspect-video bg-black border border-[#1E242E] rounded-[8px] overflow-hidden">
            <iframe
              key={movie.id}
              title={movie.title}
              src={`${movie.embedUrl}&autoplay=1&playsinline=1`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-[28px] md:text-[38px] font-display font-bold leading-tight">{movie.title}</h1>
            <p className="text-sm text-[#9AA3AF]">
              {movie.channel}
              {movie.kind === 'trailer' ? ' · Trailer' : ' · Full Movie'}
              {movie.region ? ` · ${movie.region}` : ''}
              {movie.publishedAt ? ` · ${formatDate(movie.publishedAt)}` : ''}
              {movie.views ? ` · ${formatViews(movie.views)}` : ''} · {movie.category}
            </p>
            <p className="text-sm text-[#9AA3AF] leading-[1.6] max-w-3xl">
              Playing through YouTube's official embedded player from the owner's channel. If the
              owner disables embedding or makes the video private, use the YouTube link below.
            </p>
            <a
              href={movie.watchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 px-4 border border-[#1E242E] rounded-[6px] text-sm font-semibold"
            >
              Open on YouTube <ExternalLink className="w-4 h-4" />
            </a>
            <div className="pt-2 space-y-3">
              <p className="text-sm font-semibold">Share this movie — or start a Watch Party with friends:</p>
              <MovieShare movie={movie} />
              <Link to={`/movies/actor/${channelSlug(movie.channel)}`} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#3B82F6]">
                More movies from {movie.channel} →
              </Link>
            </div>
          </div>
          <MovieReactions movie={movie} />
          <PushOptIn />

          {related.length > 0 && (
            <div className="pt-8">
              <h2 className="text-[24px] font-display font-semibold mb-4">More movies</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/movies/watch/${movieSlug(item)}`}
                    className="block border border-[#1E242E] rounded-[8px] overflow-hidden bg-[#10141B]"
                  >
                    <span className="relative block aspect-video bg-black">
                      <img src={item.thumbnail} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                      <span
                        className={`absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          item.kind === 'trailer' ? 'bg-[#F5C518] text-black' : 'bg-[#E10600] text-white'
                        }`}
                      >
                        {item.kind === 'trailer' ? 'Trailer' : 'Full Movie'}
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="w-11 h-11 rounded-full bg-[#E10600] flex items-center justify-center">
                          <Play className="w-5 h-5 text-white fill-white" />
                        </span>
                      </span>
                    </span>
                    <span className="block p-4 space-y-1">
                      <span className="block text-sm font-semibold leading-snug line-clamp-2">{item.title}</span>
                      <span className="block text-xs text-[#9AA3AF]">{item.channel}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
