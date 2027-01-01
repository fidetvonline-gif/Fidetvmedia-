// GET /api/live-scores?league=eng.1[&date=YYYYMMDD]
// Cloudflare Pages Function proxying ESPN's public soccer scoreboard,
// returning a small normalised payload (the raw ESPN response is large).
// Cached 45s in the Cache API + Cache-Control, so a busy page does not
// hammer ESPN. Only allowlisted leagues are proxied.
//
// Verified against the live ESPN API on 2027-01-01: all eight slugs below
// return HTTP 200 with leagues[0].slug matching the request. Note
// caf.nations (AFCON) and nga.1 (NPFL) are valid but out of season right
// now, so a current-date request honestly returns zero matches for them.

const LEAGUES = {
  'eng.1': 'Premier League',
  'esp.1': 'La Liga',
  'ita.1': 'Serie A',
  'ger.1': 'Bundesliga',
  'fra.1': 'Ligue 1',
  'uefa.champions': 'Champions League',
  'caf.nations': 'AFCON',
  'nga.1': 'NPFL (Nigeria)',
};

const CACHE_SECONDS = 45;

function json(body, status = 200, cacheable = false) {
  return Response.json(body, {
    status,
    headers: {
      'cache-control': cacheable
        ? `public, max-age=${CACHE_SECONDS}, s-maxage=${CACHE_SECONDS}`
        : 'no-store',
    },
  });
}

// Accept YYYYMMDD or YYYY-MM-DD; return YYYYMMDD or null when invalid.
// Dates are kept near today: this endpoint serves live/today/results,
// and a tight window stops cache-busting abuse of the upstream.
function normaliseDate(raw) {
  if (!raw) return null;
  const digits = raw.replace(/-/g, '');
  if (!/^\d{8}$/.test(digits)) return undefined;
  const year = Number(digits.slice(0, 4));
  const month = Number(digits.slice(4, 6));
  const day = Number(digits.slice(6, 8));
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return undefined;
  }
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diffDays = Math.round((date.getTime() - todayUtc) / 86400000);
  if (diffDays < -7 || diffDays > 7) return undefined;
  return digits;
}

function team(competitor, state) {
  if (!competitor) return null;
  return {
    name: competitor.team?.displayName || competitor.team?.name || 'To be confirmed',
    shortName: competitor.team?.shortDisplayName || null,
    abbreviation: competitor.team?.abbreviation || null,
    logo: competitor.team?.logo || null,
    // ESPN reports "0" before kickoff; that is not a real score yet.
    score: state === 'pre' ? null : competitor.score ?? null,
    winner: competitor.winner === true,
  };
}

function normaliseEvent(event, league, leagueName) {
  const competition = event.competitions?.[0] || {};
  const competitors = competition.competitors || [];
  const state = event.status?.type?.state || 'pre'; // pre | in | post
  return {
    id: String(event.id),
    league,
    leagueName,
    date: event.date || null, // ISO kickoff, UTC
    state,
    statusName: event.status?.type?.name || null,
    statusDetail: event.status?.type?.shortDetail || null,
    statusDescription: event.status?.type?.description || null,
    clock: event.status?.displayClock || null,
    period: event.status?.period ?? null,
    home: team(competitors.find((c) => c.homeAway === 'home') || competitors[0], state),
    away: team(competitors.find((c) => c.homeAway === 'away') || competitors[1], state),
    venue: competition.venue?.fullName || null,
  };
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed.' }, 405);
  }

  const url = new URL(request.url);
  const league = (url.searchParams.get('league') || 'eng.1').toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(LEAGUES, league)) {
    return json(
      { error: 'That league is not available here.', leagues: Object.keys(LEAGUES) },
      400,
    );
  }

  const date = normaliseDate(url.searchParams.get('date') || url.searchParams.get('dates'));
  if (date === undefined) {
    return json({ error: 'Please use a recent date in YYYYMMDD format.' }, 400);
  }

  // Cache key is normalised so ?date=2027-01-01 and ?date=20270101 share.
  const cacheKey = new Request(
    `${url.origin}/api/live-scores?league=${league}${date ? `&date=${date}` : ''}`,
  );
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }

  const upstream =
    `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard` +
    (date ? `?dates=${date}` : '');

  let data;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(upstream, {
      signal: controller.signal,
      headers: { accept: 'application/json' },
      cf: { cacheTtl: CACHE_SECONDS, cacheEverything: true },
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    data = await res.json();
  } catch {
    return json(
      { error: 'Scores are unavailable right now. Please try again shortly.' },
      502,
    );
  }

  const leagueName = data.leagues?.[0]?.name || LEAGUES[league];
  const matches = (Array.isArray(data.events) ? data.events : []).map((event) =>
    normaliseEvent(event, league, leagueName),
  );

  const response = json(
    {
      league,
      leagueName,
      label: LEAGUES[league],
      date: date || null,
      source: 'ESPN',
      fetchedAt: new Date().toISOString(),
      matches,
    },
    200,
    true,
  );

  if (cache) {
    const put = cache.put(cacheKey, response.clone());
    if (context.waitUntil) context.waitUntil(put);
    else await put.catch(() => {});
  }
  return response;
}
