import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';

// Live football scores. Data comes from /api/live-scores (a Cloudflare
// Pages Function proxying ESPN, cached 45s). When that function is not
// available — e.g. plain `vite dev` locally, where the route returns the
// SPA shell — the page falls back to fetching ESPN directly and parsing
// the raw scoreboard shape.
//
// Today and yesterday (Africa/Lagos) are both loaded so the tabs are
// honest: Live = in progress now, Today = kicking off today in Lagos,
// Results = finished matches from today and yesterday.

type Team = {
  name: string;
  shortName: string | null;
  abbreviation: string | null;
  logo: string | null;
  score: string | null;
  winner: boolean;
};

type Match = {
  id: string;
  league: string;
  leagueName: string;
  date: string | null;
  state: 'pre' | 'in' | 'post';
  statusName: string | null;
  statusDetail: string | null;
  statusDescription: string | null;
  clock: string | null;
  period: number | null;
  home: Team | null;
  away: Team | null;
  venue: string | null;
};

type Tab = 'live' | 'today' | 'results';

const LEAGUES: { slug: string; label: string }[] = [
  { slug: 'eng.1', label: 'Premier League' },
  { slug: 'esp.1', label: 'La Liga' },
  { slug: 'ita.1', label: 'Serie A' },
  { slug: 'ger.1', label: 'Bundesliga' },
  { slug: 'fra.1', label: 'Ligue 1' },
  { slug: 'uefa.champions', label: 'Champions League' },
  { slug: 'caf.nations', label: 'AFCON' },
  { slug: 'nga.1', label: 'NPFL (Nigeria)' },
];

const TIME_ZONE = 'Africa/Lagos';
const REFRESH_MS = 60_000;

/** YYYYMMDD for a Lagos calendar day, offset from today. */
function lagosDateParam(offsetDays: number): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const date = new Date(Date.UTC(get('year'), get('month') - 1, get('day') + offsetDays));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`;
}

/** Lagos calendar day (YYYYMMDD) an ISO kickoff falls on. */
function lagosDay(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value || '';
  return `${get('year')}${get('month')}${get('day')}`;
}

function formatKickoff(iso: string | null): string {
  if (!iso) return 'Time to be confirmed';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Time to be confirmed';
  return new Intl.DateTimeFormat('en-NG', {
    timeZone: TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

function formatDayAndKickoff(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const day = new Intl.DateTimeFormat('en-NG', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
  return `${day}, ${formatKickoff(iso)}`;
}

// --- Raw ESPN fallback parsing (mirrors functions/api/live-scores.js) ---

function parseRawTeam(competitor: any, state: string): Team | null {
  if (!competitor) return null;
  return {
    name: competitor.team?.displayName || competitor.team?.name || 'To be confirmed',
    shortName: competitor.team?.shortDisplayName || null,
    abbreviation: competitor.team?.abbreviation || null,
    logo: competitor.team?.logo || null,
    score: state === 'pre' ? null : competitor.score ?? null,
    winner: competitor.winner === true,
  };
}

function parseRawScoreboard(data: any, league: string): Match[] {
  const leagueName = data?.leagues?.[0]?.name || league;
  const events = Array.isArray(data?.events) ? data.events : [];
  return events.map((event: any) => {
    const competition = event.competitions?.[0] || {};
    const competitors = competition.competitors || [];
    const state = event.status?.type?.state || 'pre';
    return {
      id: String(event.id),
      league,
      leagueName,
      date: event.date || null,
      state,
      statusName: event.status?.type?.name || null,
      statusDetail: event.status?.type?.shortDetail || null,
      statusDescription: event.status?.type?.description || null,
      clock: event.status?.displayClock || null,
      period: event.status?.period ?? null,
      home: parseRawTeam(
        competitors.find((c: any) => c.homeAway === 'home') || competitors[0],
        state,
      ),
      away: parseRawTeam(
        competitors.find((c: any) => c.homeAway === 'away') || competitors[1],
        state,
      ),
      venue: competition.venue?.fullName || null,
    } as Match;
  });
}

async function fetchLeagueDay(league: string, dateParam: string): Promise<Match[]> {
  try {
    const res = await fetch(`/api/live-scores?league=${league}&date=${dateParam}`, {
      headers: { accept: 'application/json' },
    });
    if (!res.ok) throw new Error('proxy unavailable');
    const data = await res.json(); // throws when local dev returns the SPA shell
    if (!Array.isArray(data?.matches)) throw new Error('unexpected response');
    return data.matches as Match[];
  } catch {
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${league}/scoreboard?dates=${dateParam}`,
      { headers: { accept: 'application/json' } },
    );
    if (!res.ok) throw new Error('scores unavailable');
    return parseRawScoreboard(await res.json(), league);
  }
}

// --- Presentation helpers ---

function statusText(match: Match, tab: Tab): { text: string; live: boolean } {
  if (match.state === 'in') {
    const detail = match.statusDetail || '';
    if (/half/i.test(detail) || detail === 'HT') return { text: 'HT', live: true };
    return { text: match.clock || detail || 'Live', live: true };
  }
  if (match.state === 'post') {
    return { text: match.statusDetail || 'FT', live: false };
  }
  if (match.statusName && /POSTPONED|CANCELED|CANCELLED/.test(match.statusName)) {
    return { text: match.statusDescription || match.statusDetail || 'Postponed', live: false };
  }
  // In Results a not-yet-started match should not appear; everywhere else
  // show the Lagos kickoff, with the day when it is not today.
  const today = lagosDateParam(0);
  const day = lagosDay(match.date);
  return {
    text: day === today || tab === 'today' ? formatKickoff(match.date) : formatDayAndKickoff(match.date),
    live: false,
  };
}

function TeamRow({ team, state }: { team: Team | null; state: Match['state'] }) {
  if (!team) return null;
  const dimmed = state === 'post' && !team.winner;
  return (
    <div className="flex items-center gap-2.5 min-w-0 py-1">
      {team.logo ? (
        <img
          src={team.logo}
          alt=""
          width={20}
          height={20}
          loading="lazy"
          className="w-5 h-5 shrink-0 object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <span className="w-5 h-5 shrink-0" aria-hidden="true" />
      )}
      <span
        className={`truncate text-sm ${dimmed ? 'text-[#9AA3AF]' : 'text-[#F5F7FA]'} ${
          team.winner && state === 'post' ? 'font-semibold' : 'font-medium'
        }`}
      >
        {team.name}
      </span>
      <span
        className={`ml-auto pl-4 text-sm tabular-nums ${
          dimmed ? 'text-[#9AA3AF]' : 'text-[#F5F7FA]'
        } ${state === 'pre' ? 'font-normal text-[#9AA3AF]' : 'font-semibold'}`}
      >
        {team.score ?? '–'}
      </span>
    </div>
  );
}

export default function LiveScores() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [tab, setTab] = useState<Tab>('live');
  const [leagueFilter, setLeagueFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [partialFailure, setPartialFailure] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const hasData = useRef(false);

  const load = useCallback(async () => {
    if (hasData.current) setRefreshing(true);
    const days = [lagosDateParam(-1), lagosDateParam(0)];
    const requests = LEAGUES.flatMap((league) =>
      days.map((day) => fetchLeagueDay(league.slug, day)),
    );
    const results = await Promise.allSettled(requests);
    const fulfilled = results.filter(
      (r): r is PromiseFulfilledResult<Match[]> => r.status === 'fulfilled',
    );

    if (fulfilled.length === 0) {
      setError('Scores could not be loaded right now. Please check your connection and try again.');
      setLoading(false);
      setRefreshing(false);
      return;
    }

    const byKey = new Map<string, Match>();
    for (const result of fulfilled) {
      for (const match of result.value) {
        byKey.set(`${match.league}:${match.id}`, match);
      }
    }
    setMatches([...byKey.values()]);
    setPartialFailure(fulfilled.length < results.length);
    setError(null);
    setLastUpdated(new Date());
    hasData.current = true;
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(() => {
      if (!document.hidden) load();
    }, REFRESH_MS);
    return () => clearInterval(timer);
  }, [load]);

  const counts = useMemo(() => {
    const today = lagosDateParam(0);
    return {
      live: matches.filter((m) => m.state === 'in').length,
      today: matches.filter((m) => lagosDay(m.date) === today).length,
      results: matches.filter((m) => m.state === 'post').length,
    };
  }, [matches]);

  // Land on Today when nothing is live, instead of an empty first screen.
  const choseTab = useRef(false);
  useEffect(() => {
    if (!loading && !choseTab.current) {
      choseTab.current = true;
      if (counts.live === 0 && counts.today > 0) setTab('today');
      else if (counts.live === 0 && counts.today === 0 && counts.results > 0) setTab('results');
    }
  }, [loading, counts]);

  const visible = useMemo(() => {
    const today = lagosDateParam(0);
    let list = matches;
    if (tab === 'live') list = list.filter((m) => m.state === 'in');
    else if (tab === 'today')
      list = list.filter((m) => lagosDay(m.date) === today);
    else list = list.filter((m) => m.state === 'post');
    if (leagueFilter !== 'all') list = list.filter((m) => m.league === leagueFilter);
    const time = (m: Match) => (m.date ? new Date(m.date).getTime() : 0);
    return [...list].sort((a, b) => (tab === 'results' ? time(b) - time(a) : time(a) - time(b)));
  }, [matches, tab, leagueFilter]);

  const grouped = useMemo(
    () =>
      LEAGUES.map((league) => ({
        ...league,
        matches: visible.filter((m) => m.league === league.slug),
      })).filter((group) => group.matches.length > 0),
    [visible],
  );

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'live', label: 'Live', count: counts.live },
    { id: 'today', label: 'Today', count: counts.today },
    { id: 'results', label: 'Results', count: counts.results },
  ];

  const emptyText =
    tab === 'live'
      ? 'No matches are live right now.'
      : tab === 'today'
        ? 'No matches are scheduled today in the leagues we cover.'
        : 'No finished matches to show from today or yesterday.';

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Live Football Scores – Premier League, La Liga, AFCON & NPFL"
        description="Live football scores, today's fixtures and latest results from the Premier League, La Liga, Serie A, Bundesliga, Ligue 1, Champions League, AFCON and the NPFL, in Nigerian time."
        url="/live-scores"
      />

      <section className="py-10 md:py-14 border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <h1 className="font-display font-bold text-3xl md:text-4xl">Live Scores</h1>
          <p className="text-[#9AA3AF] mt-3 max-w-[640px] leading-relaxed">
            Football scores, fixtures and results in Nigerian time. Scores refresh every minute.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to="/live"
              className="min-h-[44px] px-4 inline-flex items-center justify-center bg-[#E10600] hover:bg-[#C10500] text-white text-sm font-semibold rounded-[6px] transition-colors"
            >
              Watch live TV
            </Link>
            <p className="text-sm text-[#9AA3AF]" aria-live="polite">
              {lastUpdated
                ? `Last updated ${new Intl.DateTimeFormat('en-NG', {
                    timeZone: TIME_ZONE,
                    hour: 'numeric',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true,
                  }).format(lastUpdated)} (Nigeria)`
                : loading
                  ? 'Loading scores…'
                  : 'Not updated yet'}
              {refreshing ? ' · Refreshing…' : ''}
            </p>
            <button
              type="button"
              onClick={load}
              disabled={loading || refreshing}
              className="min-h-[44px] px-3 text-sm font-medium text-[#F5F7FA] border border-[#1E242E] hover:border-[#E10600] rounded-[6px] transition-colors disabled:opacity-50"
            >
              Refresh
            </button>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div role="tablist" aria-label="Score views" className="flex gap-6 border-b border-[#1E242E]">
            {tabs.map((item) => (
              <button
                key={item.id}
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`min-h-[44px] -mb-px border-b-2 text-sm font-semibold transition-colors ${
                  tab === item.id
                    ? 'border-[#E10600] text-[#F5F7FA]'
                    : 'border-transparent text-[#9AA3AF] hover:text-[#F5F7FA]'
                }`}
              >
                {item.label}
                {!loading && <span className="ml-1.5 font-normal text-[#9AA3AF]">{item.count}</span>}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-5" aria-label="Filter by league">
            {[{ slug: 'all', label: 'All leagues' }, ...LEAGUES].map((league) => (
              <button
                key={league.slug}
                onClick={() => setLeagueFilter(league.slug)}
                aria-pressed={leagueFilter === league.slug}
                className={`min-h-[44px] px-3.5 text-sm font-medium rounded-[6px] border transition-colors ${
                  leagueFilter === league.slug
                    ? 'bg-[#171D27] border-[#E10600] text-[#F5F7FA]'
                    : 'border-[#1E242E] text-[#9AA3AF] hover:text-[#F5F7FA] hover:border-[#9AA3AF]'
                }`}
              >
                {league.label}
              </button>
            ))}
          </div>

          {partialFailure && !error && (
            <p className="text-sm text-[#9AA3AF] mt-5">
              Some leagues could not be loaded just now. The scores below may be incomplete.
            </p>
          )}

          {loading ? (
            <p className="text-[#9AA3AF] mt-10">Loading scores…</p>
          ) : error && matches.length === 0 ? (
            <div className="mt-10 border border-[#1E242E] rounded-lg px-4 py-6">
              <p className="text-[#F5F7FA] font-medium">Scores are unavailable right now.</p>
              <p className="text-sm text-[#9AA3AF] mt-1">{error}</p>
              <button
                type="button"
                onClick={load}
                className="mt-4 min-h-[44px] px-4 inline-flex items-center justify-center bg-[#E10600] hover:bg-[#C10500] text-white text-sm font-semibold rounded-[6px] transition-colors"
              >
                Try again
              </button>
            </div>
          ) : grouped.length === 0 ? (
            <div className="mt-10 border border-[#1E242E] rounded-lg px-4 py-6">
              <p className="text-[#F5F7FA] font-medium">{emptyText}</p>
              <p className="text-sm text-[#9AA3AF] mt-1">
                {leagueFilter !== 'all'
                  ? 'Try All leagues, or check another view.'
                  : tab === 'live'
                    ? 'Check Today for upcoming kickoffs, or Results for finished matches.'
                    : 'New fixtures will appear here as they are scheduled.'}
              </p>
              {tab === 'live' && (
                <button
                  type="button"
                  onClick={() => setTab('today')}
                  className="mt-4 min-h-[44px] px-4 inline-flex items-center justify-center border border-[#1E242E] hover:border-[#E10600] text-sm font-semibold rounded-[6px] transition-colors"
                >
                  See today&apos;s matches
                </button>
              )}
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.slug} className="mt-8 first:mt-6">
                <h2 className="font-display font-semibold text-base mb-3">{group.label}</h2>
                <ul className="divide-y divide-[#1E242E] border border-[#1E242E] rounded-lg overflow-hidden">
                  {group.matches.map((match) => {
                    const status = statusText(match, tab);
                    return (
                      <li
                        key={`${match.league}:${match.id}`}
                        className="grid grid-cols-[76px_1fr] sm:grid-cols-[110px_1fr] gap-3 items-center px-4 py-3 bg-[#0B0E13] hover:bg-[#12161D] transition-colors"
                      >
                        <span
                          className={`text-xs sm:text-sm tabular-nums ${
                            status.live ? 'text-[#E10600] font-semibold' : 'text-[#9AA3AF]'
                          }`}
                        >
                          {status.live && (
                            <span
                              className="inline-block w-1.5 h-1.5 rounded-full bg-[#E10600] mr-1.5 align-middle"
                              aria-hidden="true"
                            />
                          )}
                          {status.text}
                          {tab === 'results' && (
                            <span className="block mt-0.5 text-xs text-[#9AA3AF]">
                              {formatDayAndKickoff(match.date)}
                            </span>
                          )}
                        </span>
                        <span className="min-w-0">
                          <TeamRow team={match.home} state={match.state} />
                          <TeamRow team={match.away} state={match.state} />
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          )}

          <p className="text-xs text-[#9AA3AF] mt-10">
            Scores from ESPN. Kickoff times are shown in Nigerian time (Africa/Lagos).
          </p>
        </div>
      </section>
    </div>
  );
}
