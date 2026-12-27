export interface Movie {
  id: string;
  title: string;
  channel: string;
  channelId?: string;
  region?: 'Nigeria' | 'Ghana' | 'Hollywood' | string;
  kind?: 'full' | 'trailer' | string;
  category: string;
  publishedAt: string | null;
  thumbnail: string;
  views: number;
  watchUrl: string;
  embedUrl: string;
}

// Fallback picks shown if the live channel feed is temporarily unavailable.
// Official uploads on the filmmakers' own channels; playback is YouTube's
// official embed player only.
export const FALLBACK_MOVIES: Movie[] = [
  {
    id: 'CKkuFOL0LSk',
    title: 'OKOSISI - UCHE MONTANA, YUL EDOCHIE, Latest 2026 Nigerian Full Movie',
    channel: 'Uche Montana TV',
    region: 'Nigeria',
    kind: 'full',
    category: 'Romance & Family',
    publishedAt: '2026-12-12T00:00:00Z',
    thumbnail: 'https://i.ytimg.com/vi/CKkuFOL0LSk/hqdefault.jpg',
    views: 0,
    watchUrl: 'https://www.youtube.com/watch?v=CKkuFOL0LSk',
    embedUrl: 'https://www.youtube-nocookie.com/embed/CKkuFOL0LSk?rel=0',
  },
  {
    id: 'zBKQo1_eT78',
    title: 'The Rising — Sonia Uche, Teniola Aladese, Bryan Okwara',
    channel: 'Sonia Uche TV',
    region: 'Nigeria',
    kind: 'full',
    category: 'Romance & Family',
    publishedAt: '2026-11-26T00:00:00Z',
    thumbnail: 'https://i.ytimg.com/vi/zBKQo1_eT78/hqdefault.jpg',
    views: 0,
    watchUrl: 'https://www.youtube.com/watch?v=zBKQo1_eT78',
    embedUrl: 'https://www.youtube-nocookie.com/embed/zBKQo1_eT78?rel=0',
  },
  {
    id: 'IxWjMw6ClJQ',
    title: 'No Way Out — Maurice Sam, Onyii Alex',
    channel: 'Maurice Sam TV',
    region: 'Nigeria',
    kind: 'full',
    category: 'Thriller & Suspense',
    publishedAt: '2026-11-24T00:00:00Z',
    thumbnail: 'https://i.ytimg.com/vi/IxWjMw6ClJQ/hqdefault.jpg',
    views: 0,
    watchUrl: 'https://www.youtube.com/watch?v=IxWjMw6ClJQ',
    embedUrl: 'https://www.youtube-nocookie.com/embed/IxWjMw6ClJQ?rel=0',
  },
];

export const MOVIE_CHANNELS = [
  'RuthKadiri247',
  'Maurice Sam TV',
  'Sonia Uche TV',
  'Uche Montana TV',
  'Mercyjohnsonokojie TV',
  'DestinyEtiko Tv',
  'Bimbo Ademoye TV',
  'Uche Jombo Tv',
  'Uche Nancy Update Tv',
  'Omoni Oboli TV',
  'Ekene Umenwa TV',
  'Ini Edo Tv',
  'LizzyGold Tv',
  'Yul Edochie TV',
  'Uchenna Mbunabo Tv',
  'P O B MULTIMEDIA',
  "Emelia's Hour",
  'ABC Pictures GH',
  'Rich TV',
  'Jackie Appiah',
  'Kwadwo Nkansah TV',
  'Nana Ama McBrown',
  'Van Vicker TV',
  'Warner Bros.',
  'Universal Pictures',
  'Paramount Pictures',
  'Sony Pictures',
  'Lionsgate Movies',
  '20th Century Studios',
  'A24',
  'NEON',
  'STXfilms',
  'FilmRise',
];

export const MOVIE_REGIONS = ['All', 'Nigeria', 'Ghana', 'Hollywood'];

export function movieSlug(movie: Movie): string {
  const slug = movie.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${slug}-${movie.id}`;
}

export function formatViews(views: number): string {
  if (!views) return '';
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M views`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(1)}K views`;
  return `${views} views`;
}

export function formatDate(value: string | null): string {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const SITE_ORIGIN = 'https://fidetv.online';

export function channelSlug(channel: string): string {
  return channel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
export function channelFromSlug(slug: string): string | undefined {
  return MOVIE_CHANNELS.find((c) => channelSlug(c) === slug);
}
export function moviePageUrl(movie: Movie): string {
  return `${SITE_ORIGIN}/movies/watch/${movieSlug(movie)}`;
}
export function shareLinks(movie: Movie) {
  const url = moviePageUrl(movie);
  const text = `🎬 ${movie.title} — watch free on FideTV Movies`;
  return {
    url,
    text,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
  };
}
/** Deterministic daily pick: highest-view recent Nigerian full movie, rotating by date. */
export function movieOfTheDay(movies: Movie[], date = new Date()): Movie | undefined {
  const pool = movies
    .filter((m) => m.kind !== 'trailer')
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 10);
  if (!pool.length) return movies[0];
  const day = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000);
  return pool[day % pool.length];
}
export function trendingMovies(movies: Movie[], limit = 10): Movie[] {
  return [...movies].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, limit);
}
/** Watch Party: FideSpace room prefilled via query (host adds source in one tap). */
export function watchPartyUrl(movie: Movie): string {
  const room = `movie-${movie.id.toLowerCase()}`;
  return `/fidespace/${encodeURIComponent(room)}?source=${encodeURIComponent(movie.watchUrl)}&title=${encodeURIComponent(movie.title)}`;
}
