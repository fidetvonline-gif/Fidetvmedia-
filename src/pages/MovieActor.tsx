import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Play } from 'lucide-react';
import { SEO } from '@/components/SEO';
import MovieShare from '@/components/MovieShare';
import PushOptIn from '@/components/PushOptIn';
import {
  FALLBACK_MOVIES, channelFromSlug, channelSlug, formatDate, formatViews, movieSlug, type Movie,
} from '@/data/movies';

/** Actor / channel SEO page: /movies/actor/:slug
 *  e.g. "Ruth Kadiri latest movies" landing page listing that channel's films. */
export default function MovieActor() {
  const { slug = '' } = useParams();
  const channel = channelFromSlug(slug);
  const [movies, setMovies] = useState<Movie[]>(FALLBACK_MOVIES);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/movies')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('feed'))))
      .then((d) => { if (!cancelled && Array.isArray(d?.movies) && d.movies.length) setMovies(d.movies); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const mine = useMemo(
    () => movies.filter((m) => channelSlug(m.channel) === slug)
      .sort((a, b) => new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()),
    [movies, slug]
  );
  const displayName = channel || mine[0]?.channel || 'Nollywood';
  const actorName = displayName.replace(/\s*(TV|Tv)$/i, '').trim();

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-20">
      <SEO
        title={`${actorName} Latest Movies — Watch ${displayName} Full Movies Online`}
        description={`Watch the latest ${actorName} movies from ${displayName} free on FideTV Movies — full films playing instantly inside FideTV through YouTube's official player. New uploads appear automatically.`}
        url={`/movies/actor/${slug}`}
        image={mine[0]?.thumbnail}
        type="video.movie"
      />
      <section className="py-10 md:py-14 border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-3">
          <Link to="/movies" className="inline-flex items-center gap-2 text-sm text-[#9AA3AF] hover:text-white min-h-[44px]">
            <ArrowLeft className="w-4 h-4" /> All movies
          </Link>
          <h1 className="text-[34px] md:text-[48px] font-display font-bold leading-[1.12]">
            {actorName} latest movies
          </h1>
          <p className="text-base text-[#9AA3AF] max-w-2xl leading-[1.55]">
            Full movies from {displayName}, playing instantly inside FideTV. When {actorName} uploads
            a new film on YouTube, it appears here automatically — bookmark this page and share it.
          </p>
          {mine[0] && <MovieShare movie={mine[0]} />}
        </div>
      </section>
      <section className="py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          {mine.length === 0 ? (
            <div className="border border-[#1E242E] rounded-[8px] p-6 space-y-2">
              <h2 className="font-semibold">No {actorName} movie in the latest feed yet</h2>
              <p className="text-sm text-[#9AA3AF]">New uploads appear automatically. Browse everything showing now:</p>
              <Link to="/movies" className="inline-flex min-h-[44px] items-center px-5 bg-[#E10600] text-white text-sm font-semibold rounded-[6px]">Browse movies</Link>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {mine.map((movie) => (
                <div key={movie.id} className="border border-[#1E242E] rounded-[8px] overflow-hidden bg-[#10141B]">
                  <Link to={`/movies/watch/${movieSlug(movie)}`} className="block" aria-label={`Watch ${movie.title}`}>
                    <span className="relative block aspect-video bg-black">
                      <img src={movie.thumbnail} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                      <span className={`absolute top-2 left-2 text-[11px] font-bold px-2 py-0.5 rounded-full ${movie.kind === 'trailer' ? 'bg-[#F5C518] text-black' : 'bg-[#E10600] text-white'}`}>
                        {movie.kind === 'trailer' ? 'Trailer' : 'Full Movie'}
                      </span>
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                        <span className="w-12 h-12 rounded-full bg-[#E10600] flex items-center justify-center"><Play className="w-5 h-5 text-white fill-white" /></span>
                      </span>
                    </span>
                    <span className="block p-4 space-y-1">
                      <span className="block text-sm font-semibold leading-snug line-clamp-2">{movie.title}</span>
                      <span className="block text-xs text-[#9AA3AF]">
                        {movie.publishedAt ? formatDate(movie.publishedAt) : ''}{movie.views ? ` · ${formatViews(movie.views)}` : ''}
                      </span>
                    </span>
                  </Link>
                  <div className="px-4 pb-4"><MovieShare movie={movie} compact /></div>
                </div>
              ))}
            </div>
          )}
          <PushOptIn />
        </div>
      </section>
    </div>
  );
}
