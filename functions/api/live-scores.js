// GET /api/live-scores — football scores proxied from ESPN's public
// soccer API, normalised to a small payload. Modes:
//   ?league=eng.1[&date=YYYYMMDD]        one league scoreboard
//   ?leagues=eng.1,esp.1&date=YYYYMMDD   batch scoreboard (one client
//                                        request; server fans out)
//        [&alsoPrev=eng.1,esp.1]         also fetch the previous day
//                                        for these leagues (late-night
//                                        Lagos kickoffs)
//   ?league=eng.1&event=401878730        match detail: scorers, cards,
//                                        substitutions, stats, lineups
//   ?league=eng.1&standings=1            league table
//
// Every slug below was verified against the live ESPN API on
// 2027-01-01 (HTTP 200 with the league name shown). Competitions out
// of season honestly return zero matches. Responses are cached at the
// edge (scores 25s so 30s polling stays fresh, tables 1h) so a busy
// page does not hammer ESPN. Batch size is capped well under the
// Workers free-plan subrequest limit.

const LEAGUES = {
  // Top European leagues
  'eng.1': 'Premier League',
  'esp.1': 'La Liga',
  'ita.1': 'Serie A',
  'ger.1': 'Bundesliga',
  'fra.1': 'Ligue 1',
  'ned.1': 'Eredivisie',
  'por.1': 'Primeira Liga',
  'sco.1': 'Scottish Premiership',
  'tur.1': 'Turkish Süper Lig',
  'bel.1': 'Belgian Pro League',
  'eng.2': 'Championship',
  // European competitions and cups
  'uefa.champions': 'Champions League',
  'uefa.europa': 'Europa League',
  'uefa.europa.conf': 'Conference League',
  'eng.fa': 'FA Cup',
  'eng.league_cup': 'Carabao Cup',
  'esp.copa_del_rey': 'Copa del Rey',
  'ita.coppa_italia': 'Coppa Italia',
  'ger.dfb_pokal': 'DFB-Pokal',
  'fra.coupe_de_france': 'Coupe de France',
  // Africa and Nigeria
  'nga.1': 'NPFL (Nigeria)',
  'caf.nations': 'AFCON',
  'caf.champions': 'CAF Champions League',
  'caf.confed': 'CAF Confederation Cup',
  'rsa.1': 'South African Premiership',
  'gha.1': 'Ghana Premier League',
  // Rest of the world
  'usa.1': 'MLS',
  'mex.1': 'Liga MX',
  'bra.1': 'Brazilian Serie A',
  'arg.1': 'Argentine Primera',
  // International
  'fifa.world': 'World Cup',
  'uefa.euro': 'European Championship',
};

const SCORE_CACHE_SECONDS = 25;
const TABLE_CACHE_SECONDS = 3600;

function json(body, status = 200, cacheSeconds = 0) {
  return Response.json(body, {
    status,
    headers: {
      'cache-control': cacheSeconds
        ? `public, max-age=${cacheSeconds}, s-maxage=${cacheSeconds}`
        : 'no-store',
    },
  });
}

// Accept YYYYMMDD or YYYY-MM-DD; return YYYYMMDD, null when absent,
// undefined when invalid or too far from today (fixtures/results
// window; also stops cache-busting abuse of the upstream).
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
  if (diffDays < -30 || diffDays > 30) return undefined;
  return digits;
}

function shiftDate(digits, days) {
  const date = new Date(
    Date.UTC(Number(digits.slice(0, 4)), Number(digits.slice(4, 6)) - 1, Number(digits.slice(6, 8)) + days),
  );
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`;
}

async function fetchJson(url, cacheSeconds) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { accept: 'application/json' },
      cf: { cacheTtl: cacheSeconds, cacheEverything: true },
    });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function team(competitor, state) {
  if (!competitor) return null;
  return {
    id: competitor.team?.id || competitor.id || null,
    name: competitor.team?.displayName || competitor.team?.name || 'To be confirmed',
    shortName: competitor.team?.shortDisplayName || null,
    abbreviation: competitor.team?.abbreviation || null,
    logo: competitor.team?.logo || null,
    // ESPN reports "0" before kickoff; that is not a real score yet.
    score: state === 'pre' ? null : competitor.score ?? null,
    winner: competitor.winner === true,
    form: competitor.form || null,
  };
}

// Scorers and cards that ride along with the scoreboard, so a match
// row can show who scored without a second request.
function matchDetails(competition) {
  const details = Array.isArray(competition.details) ? competition.details : [];
  return details
    .filter((d) => d.scoringPlay || d.redCard || d.yellowCard)
    .map((d) => ({
      type: d.type?.text || (d.scoringPlay ? 'Goal' : 'Card'),
      clock: d.clock?.displayValue || null,
      teamId: d.team?.id || null,
      player: d.athletesInvolved?.[0]?.displayName || null,
      penalty: d.penaltyKick === true,
      ownGoal: d.ownGoal === true,
      redCard: d.redCard === true,
      yellowCard: d.yellowCard === true,
      scoringPlay: d.scoringPlay === true,
    }));
}

function normaliseEvent(event, league, leagueName) {
  const competition = event.competitions?.[0] || {};
  const competitors = competition.competitors || [];
  const state = event.status?.type?.state || 'pre'; // pre | in | post
  return {
    id: String(event.id),
    league,
    leagueName,
    label: LEAGUES[league],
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
    venueCity: competition.venue?.address?.city || null,
    attendance: competition.attendance || null,
    details: matchDetails(competition),
  };
}

async function scoreboard(league, date) {
  const upstream =
    `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard` +
    (date ? `?dates=${date}` : '');
  const data = await fetchJson(upstream, SCORE_CACHE_SECONDS);
  const leagueName = data.leagues?.[0]?.name || LEAGUES[league];
  return (Array.isArray(data.events) ? data.events : []).map((event) =>
    normaliseEvent(event, league, leagueName),
  );
}

const STAT_LABELS = {
  possessionPct: 'Possession %',
  totalShots: 'Shots',
  shotsOnTarget: 'Shots on target',
  wonCorners: 'Corners',
  foulsCommitted: 'Fouls',
  offsides: 'Offsides',
  saves: 'Saves',
  yellowCards: 'Yellow cards',
  redCards: 'Red cards',
  totalPasses: 'Passes',
  accuratePasses: 'Accurate passes',
  passPct: 'Pass accuracy',
};

async function matchDetail(league, eventId) {
  const data = await fetchJson(
    `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/summary?event=${encodeURIComponent(eventId)}`,
    SCORE_CACHE_SECONDS,
  );
  const headerComp = data.header?.competitions?.[0] || {};
  const competitors = headerComp.competitors || [];
  const state = headerComp.status?.type?.state || 'pre';
  const home = competitors.find((c) => c.homeAway === 'home') || competitors[0];
  const away = competitors.find((c) => c.homeAway === 'away') || competitors[1];

  const events = (Array.isArray(data.keyEvents) ? data.keyEvents : [])
    .filter((e) =>
      /goal|penalty|card|substitution|var/i.test(e.type?.text || ''),
    )
    .map((e) => ({
      type: e.type?.text || 'Event',
      clock: e.clock?.displayValue || null,
      team: e.team?.displayName || null,
      text: e.text || e.shortText || null,
      players: (e.participants || [])
        .map((p) => p.athlete?.displayName)
        .filter(Boolean),
      scoringPlay: e.scoringPlay === true,
    }));

  const boxTeams = data.boxscore?.teams || [];
  const statFor = (teamId, name) => {
    const entry = boxTeams.find((t) => String(t.team?.id) === String(teamId));
    const stat = entry?.statistics?.find((s) => s.name === name);
    return stat ? stat.displayValue : null;
  };
  const stats = Object.entries(STAT_LABELS)
    .map(([name, label]) => ({
      label,
      home: statFor(home?.team?.id || home?.id, name),
      away: statFor(away?.team?.id || away?.id, name),
    }))
    .filter((s) => s.home !== null || s.away !== null);

  const lineups = (Array.isArray(data.rosters) ? data.rosters : []).map((r) => ({
    homeAway: r.homeAway || null,
    team: r.team?.displayName || null,
    formation: r.formation || null,
    starters: (r.roster || [])
      .filter((p) => p.starter)
      .map((p) => ({
        name: p.athlete?.displayName || null,
        jersey: p.jersey || null,
        position: p.position?.abbreviation || p.position?.name || null,
      })),
    substitutes: (r.roster || [])
      .filter((p) => !p.starter)
      .map((p) => ({
        name: p.athlete?.displayName || null,
        jersey: p.jersey || null,
        position: p.position?.abbreviation || p.position?.name || null,
      })),
  }));

  return {
    id: String(eventId),
    league,
    label: LEAGUES[league],
    state,
    statusDetail: headerComp.status?.type?.shortDetail || null,
    clock: headerComp.status?.displayClock || null,
    date: headerComp.date || null,
    home: team(home, state),
    away: team(away, state),
    venue: data.gameInfo?.venue?.fullName || null,
    venueCity: data.gameInfo?.venue?.address?.city || null,
    attendance: data.gameInfo?.attendance || null,
    events,
    stats,
    lineups,
    source: 'ESPN',
    fetchedAt: new Date().toISOString(),
  };
}

async function standings(league) {
  const data = await fetchJson(
    `https://site.api.espn.com/apis/v2/sports/soccer/${league}/standings`,
    TABLE_CACHE_SECONDS,
  );
  const groups = (Array.isArray(data.children) ? data.children : []).map((child) => {
    const entries = child.standings?.entries || [];
    return {
      name: child.name || data.name || LEAGUES[league],
      season: child.standings?.seasonDisplayName || null,
      rows: entries.map((entry, index) => {
        const stat = (name) =>
          entry.stats?.find((s) => s.name === name)?.displayValue ?? null;
        return {
          position: Number(stat('rank')) || index + 1,
          team: entry.team?.displayName || entry.team?.name || 'To be confirmed',
          shortName: entry.team?.shortDisplayName || null,
          logo: entry.team?.logos?.[0]?.href || null,
          played: stat('gamesPlayed'),
          won: stat('wins'),
          drawn: stat('ties'),
          lost: stat('losses'),
          goalsFor: stat('pointsFor'),
          goalsAgainst: stat('pointsAgainst'),
          goalDifference: stat('pointDifferential'),
          points: stat('points'),
          note: entry.note?.description || null,
        };
      }),
    };
  }).filter((g) => g.rows.length > 0);
  return {
    league,
    label: LEAGUES[league],
    leagueName: data.name || LEAGUES[league],
    groups,
    source: 'ESPN',
    fetchedAt: new Date().toISOString(),
  };
}

function parseLeagueList(raw) {
  if (!raw) return [];
  return [...new Set(raw.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean))]
    .filter((slug) => Object.prototype.hasOwnProperty.call(LEAGUES, slug))
    .slice(0, 40);
}

export async function onRequest(context) {
  const { request } = context;
  if (request.method !== 'GET') {
    return json({ error: 'Method not allowed.' }, 405);
  }

  const url = new URL(request.url);
  const date = normaliseDate(url.searchParams.get('date') || url.searchParams.get('dates'));
  if (date === undefined) {
    return json({ error: 'Please use a recent date in YYYYMMDD format.' }, 400);
  }

  try {
    // Batch scoreboard: many leagues, one client request.
    const batch = parseLeagueList(url.searchParams.get('leagues'));
    if (batch.length > 0) {
      const alsoPrev = date
        ? parseLeagueList(url.searchParams.get('alsoPrev')).filter((slug) => batch.includes(slug))
        : [];
      const jobs = [
        ...batch.map((league) => scoreboard(league, date)),
        ...alsoPrev.map((league) => scoreboard(league, shiftDate(date, -1))),
      ];
      const results = await Promise.allSettled(jobs);
      const byKey = new Map();
      let failures = 0;
      for (const result of results) {
        if (result.status !== 'fulfilled') {
          failures++;
          continue;
        }
        for (const match of result.value) byKey.set(`${match.league}:${match.id}`, match);
      }
      if (failures === jobs.length) {
        return json({ error: 'Scores are unavailable right now. Please try again shortly.' }, 502);
      }
      return json(
        {
          date: date || null,
          leagues: batch,
          partialFailure: failures > 0,
          source: 'ESPN',
          fetchedAt: new Date().toISOString(),
          matches: [...byKey.values()],
        },
        200,
        SCORE_CACHE_SECONDS,
      );
    }

    const league = (url.searchParams.get('league') || 'eng.1').toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(LEAGUES, league)) {
      return json(
        { error: 'That league is not available here.', leagues: Object.keys(LEAGUES) },
        400,
      );
    }

    const eventId = url.searchParams.get('event');
    if (eventId) {
      if (!/^\d+$/.test(eventId)) return json({ error: 'Invalid match.' }, 400);
      return json(await matchDetail(league, eventId), 200, SCORE_CACHE_SECONDS);
    }

    if (url.searchParams.get('standings')) {
      return json(await standings(league), 200, TABLE_CACHE_SECONDS);
    }

    const matches = await scoreboard(league, date);
    return json(
      {
        league,
        leagueName: matches[0]?.leagueName || LEAGUES[league],
        label: LEAGUES[league],
        date: date || null,
        source: 'ESPN',
        fetchedAt: new Date().toISOString(),
        matches,
      },
      200,
      SCORE_CACHE_SECONDS,
    );
  } catch {
    return json({ error: 'Scores are unavailable right now. Please try again shortly.' }, 502);
  }
}
