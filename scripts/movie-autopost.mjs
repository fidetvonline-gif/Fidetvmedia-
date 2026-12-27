#!/usr/bin/env node
// Daily FideTV movie auto-post — cron-ready, DRY-RUN by default.
//
// Picks the Movie of the Day (same deterministic rule as the site) from
// https://fidetv.online/api/movies and prepares a post for FIDE TV Page
// (101086298763881) as a collaboration with Nollywood Vibes (111280965214714).
//
// Usage:
//   node scripts/movie-autopost.mjs            # dry run: print caption + plan
//   node scripts/movie-autopost.mjs --post     # actually post via facebook-cli
//
// Notes:
// - Collaboration: the Facebook connector has no collaborator command, so a
//   connector post is a FIDE TV post only. For the joint header, post in the
//   composer with Nollywood Vibes added as collaborator BEFORE publishing
//   (Meta cannot add one after), or accept separate posts. This script never
//   claims a collaboration it did not create.
// - Meta approval cards may appear on --post; they are Fidelis's to tap.
// - State file prevents re-posting the same movie on the same day.
// - Cron example (daily 18:00 WAT):  0 18 * * * cd /path/to/repo && node scripts/movie-autopost.mjs --post
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FIDE_TV_PAGE_ID = '101086298763881';
export const NOLLYWOOD_VIBES_PAGE_ID = '111280965214714';

export function slugify(title, id) {
  return `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)}-${id}`;
}
export function movieOfTheDay(movies, date = new Date()) {
  const pool = movies.filter((m) => m.kind !== 'trailer')
    .sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 10);
  if (!pool.length) return movies[0];
  const day = Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000);
  return pool[day % pool.length];
}
export function captionFor(movie) {
  const url = `https://fidetv.online/movies/watch/${slugify(movie.title, movie.id)}`;
  return [
    '🎬 MOVIE OF THE DAY on FideTV!',
    '',
    `🍿 ${movie.title}`,
    `From ${movie.channel} — full movie, playing free inside FideTV.`,
    '',
    `▶️ Watch now: ${url}`,
    '',
    'Tag who you are watching with tonight 👇',
    '#FideTV #NollywoodVibes #NollywoodMovies #MovieOfTheDay',
  ].join('\n');
}

async function main() {
  const post = process.argv.includes('--post');
  const here = dirname(fileURLToPath(import.meta.url));
  const stateDir = join(here, '.movie-autopost');
  const stateFile = join(stateDir, 'state.json');
  const today = new Date().toISOString().slice(0, 10);

  const res = await fetch('https://fidetv.online/api/movies');
  if (!res.ok) throw new Error(`movies api ${res.status}`);
  const { movies } = await res.json();
  const movie = movieOfTheDay(movies);
  if (!movie) { console.log('No movies available; nothing to post.'); return; }

  const state = existsSync(stateFile) ? JSON.parse(readFileSync(stateFile, 'utf8')) : {};
  if (state.lastPostedDate === today && state.lastMovieId === movie.id) {
    console.log(`Already posted ${movie.id} today; skipping.`); return;
  }

  const caption = captionFor(movie);
  console.log('--- Movie of the Day ---');
  console.log(movie.title, '|', movie.channel, '|', movie.thumbnail);
  console.log('--- Caption ---'); console.log(caption);
  console.log(`--- Plan: FIDE TV (${FIDE_TV_PAGE_ID}) collaboration with Nollywood Vibes (${NOLLYWOOD_VIBES_PAGE_ID}) ---`);

  if (!post) { console.log('DRY RUN — nothing posted. Re-run with --post to publish.'); return; }

  // Download cover, post with facebook-cli (approval card may appear).
  mkdirSync(stateDir, { recursive: true });
  const cover = join(stateDir, `${movie.id}.jpg`);
  const img = await fetch(movie.thumbnail);
  if (img.ok) writeFileSync(cover, Buffer.from(await img.arrayBuffer()));
  const args = ['pages', 'posts', 'create', '--page-id', FIDE_TV_PAGE_ID, '--privacy', 'PUBLIC',
    ...(existsSync(cover) ? ['--file', cover] : []), '--text', caption];
  const out = execFileSync('/opt/hatch/bin/facebook-cli', args, { encoding: 'utf8', timeout: 1800000 });
  console.log(out);
  // Only record after a published result comes back.
  if (/published|post_url/i.test(out)) {
    writeFileSync(stateFile, JSON.stringify({ lastPostedDate: today, lastMovieId: movie.id, at: new Date().toISOString() }, null, 2));
    console.log('Recorded as posted. Verify joint FIDE TV × Nollywood Vibes header; connector posts cannot add collaborators.');
  } else {
    console.log('No published result confirmed — NOT recorded. Check the Page before retrying.');
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((e) => { console.error(e.message); process.exit(1); });
}
