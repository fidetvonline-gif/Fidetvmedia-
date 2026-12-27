import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, Flame, Play, Search } from 'lucide-react';
import { SEO } from '@/components/SEO';
import {
  FALLBACK_MOVIES,
  MOVIE_CHANNELS,
  formatDate,
  formatViews,
  movieSlug,
  type Movie,
} from '@/data/movies';

type SortMode = 'latest' | 'trending';

function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      to={`/movies/watch/${movieSlug(movie)}`}
      className="group block border border-[#1E242E] rounded-[8px] overflow-hidden bg-[#10141B] focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
    >
      <span className="relative block aspect-video bg-black">
        <img
          src={movie.thumbnail}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition-colors">
          <span className="w-12 h-12 rounded-full bg-[#E10600] flex items-center justify-center">
            <Play className="w-5 h-5 text-white fill-white" />
          </span>
        </span>
      </span>
      <span className="block p-4 space-y-1.5">
        <span className="block text-sm font-semibold leading-snug line-clamp-2">{movie.title}</span>
        <span className="block text-xs text-[#9AA3AF]">
          {movie.channel}
          {movie.publishedAt ? ` · ${formatDate(movie.publishedAt)}` : ''}
          {movie.views ? ` · ${formatViews(movie.views)}` : ''}
        </span>
        <span className="inline-block text-[11px] px-2 py-0.5 border border-[#1E242E] rounded-full text-[#9AA3AF]">
          {movie.category}
        </span>
      </span>
    </Link>
  );
}

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedError, setFeedError] = useState(false);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [channel, setChannel] = useState('All channels');
  const [sort, setSort] = useState<SortMode>('latest');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/movies')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('feed'))))
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data?.movies) ? data.movies : [];
        setMovies(list.length ? list : FALLBACK_MOVIES);
        setFeedError(list.length === 0);
      })
      .catch(() => {
        if (cancelled) return;
        setMovies(FALLBACK_MOVIES);
        setFeedError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(movies.map((m) => m.category)))],
    [movies]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = movies.filter(
      (movie) =>
        (category === 'All' || movie.category === category) &&
        (channel === 'All channels' || movie.channel === channel) &&
        (!q || `${movie.title} ${movie.channel}`.toLowerCase().includes(q))
    );
    return [...filtered].sort((a, b) =>
      sort === 'trending'
        ? b.views - a.views
        : new Date(b.publishedAt || 0).getTime() - new Date(a.publishedAt || 0).getTime()
    );
  }, [movies, query, category, channel, sort]);

  const featured = visible[0];

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-20">
      <SEO
        title="Watch Nollywood Movies Online — Latest Nigerian Full Movies"
        description="Watch the latest Nollywood full movies on FideTV Movies, embedded from official YouTube channels including RuthKadiri247, Maurice Sam TV and Sonia Uche TV."
        url="/movies"
        type="video.movie"
      />
      <section className="py-10 md:py-14 border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF] flex items-center gap-2">
            <Clapperboard className="w-4 h-4" /> FideTV Movies · Nollywood
          </p>
          <h1 className="text-[36px] md:text-[52px] font-display font-bold leading-[1.12] max-w-3xl">
            Watch Nollywood movies, right here.
          </h1>
          <p className="text-base text-[#9AA3AF] max-w-2xl leading-[1.55]">
            The latest full Nigerian movies from official channels — RuthKadiri247, Maurice Sam TV
            and Sonia Uche TV — playing inside FideTV through YouTube's official player. New
            uploads appear here automatically.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <label className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9AA3AF]" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search movies or actors…"
                aria-label="Search movies"
                className="w-full min-h-[44px] pl-10 pr-3 bg-[#10141B] border border-[#1E242E] rounded-[6px] text-sm outline-none focus:border-[#3B82F6]"
              />
            </label>
            <div className="flex gap-2" role="group" aria-label="Sort movies">
              {(['latest', 'trending'] as SortMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSort(mode)}
                  className={`min-h-[44px] px-4 text-sm font-semibold rounded-[6px] border inline-flex items-center gap-1.5 ${
                    sort === mode
                      ? 'bg-[#E10600] border-[#E10600] text-white'
                      : 'border-[#1E242E] text-[#9AA3AF]'
                  }`}
                >
                  {mode === 'trending' && <Flame className="w-4 h-4" />}
                  {mode === 'latest' ? 'Latest' : 'Trending'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Movie categories">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`min-h-[36px] px-3 text-xs font-semibold rounded-full border ${
                  category === item
                    ? 'bg-[#F5F7FA] text-[#0B0E13] border-[#F5F7FA]'
                    : 'border-[#1E242E] text-[#9AA3AF]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Movie channels">
            {['All channels', ...MOVIE_CHANNELS].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChannel(item)}
                className={`min-h-[36px] px-3 text-xs font-semibold rounded-full border ${
                  channel === item
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                    : 'border-[#1E242E] text-[#9AA3AF]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {loading ? (
            <p className="text-sm text-[#9AA3AF]">Loading the latest movies…</p>
          ) : visible.length === 0 ? (
            <div className="border border-[#1E242E] rounded-[8px] p-6 space-y-2">
              <h2 className="font-semibold">No movie matches that search yet</h2>
              <p className="text-sm text-[#9AA3AF]">
                Try another title or actor, or clear the filters to see the latest uploads.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                  setChannel('All channels');
                }}
                className="min-h-[44px] px-4 bg-[#E10600] text-white text-sm font-semibold rounded-[6px]"
              >
                Show all movies
              </button>
            </div>
          ) : (
            <>
              {feedError && (
                <p className="text-sm text-[#9AA3AF] mb-5">
                  Showing featured picks while the latest-uploads feed refreshes.
                </p>
              )}
              {featured && !query && category === 'All' && channel === 'All channels' && (
                <Link
                  to={`/movies/watch/${movieSlug(featured)}`}
                  className="group grid md:grid-cols-2 border border-[#1E242E] rounded-[8px] overflow-hidden bg-[#10141B] mb-8"
                >
                  <span className="relative block aspect-video bg-black">
                    <img src={featured.thumbnail} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <span className="w-14 h-14 rounded-full bg-[#E10600] flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-white" />
                      </span>
                    </span>
                  </span>
                  <span className="p-6 flex flex-col justify-center gap-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#E10600] font-semibold">
                      {sort === 'trending' ? 'Trending now' : 'Latest upload'}
                    </span>
                    <span className="text-2xl font-display font-bold leading-tight">{featured.title}</span>
                    <span className="text-sm text-[#9AA3AF]">
                      {featured.channel}
                      {featured.publishedAt ? ` · ${formatDate(featured.publishedAt)}` : ''}
                      {featured.views ? ` · ${formatViews(featured.views)}` : ''}
                    </span>
                    <span className="text-sm font-semibold text-[#3B82F6]">Watch now →</span>
                  </span>
                </Link>
              )}
              <h2 className="text-[24px] font-display font-semibold mb-4">
                {sort === 'trending' ? 'Trending movies' : 'Latest movies'} ({visible.length})
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {visible.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            </>
          )}
          <p className="text-xs text-[#9AA3AF] leading-[1.6] mt-10 max-w-3xl">
            Movies remain on their owners' YouTube channels and play through YouTube's official
            embedded player. FideTV does not host, download or re-upload these films. If a channel
            makes a video private or disables embedding, it will stop playing here automatically.
          </p>
        </div>
      </section>
    </div>
  );
}
