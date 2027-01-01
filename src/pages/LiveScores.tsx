import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SEO } from '@/components/SEO';
import { LiveScoresBanner } from '@/components/FeaturedBanners';
import {
  diffFollowedMatches,
  dueReminders,
  matchKey,
  type FollowMatch,
  type ScoreEvent,
} from './liveScoresNotify';

// Live football scores. Data comes from /api/live-scores (a Cloudflare
// Pages Function proxying ESPN, cached 25s). One batch request loads
// every league for the chosen date; scores then update on their own
// every 30 seconds — no refresh button, no page reload. Tapping a
// match opens its detail (scorers, cards, substitutions, stats,
// lineups) from the same feed, and choosing a league shows its table.
//
// All league slugs were verified against the live ESPN API on
// 2027-01-01. Competitions out of season honestly show no matches.

type Team = {
  id: string | null;
  name: string;
  shortName: string | null;
  abbreviation: string | null;
  logo: string | null;
  score: string | null;
  winner: boolean;
  form: string | null;
};

type MatchDetailLine = {
  type: string;
  clock: string | null;
  teamId: string | null;
  player: string | null;
  penalty: boolean;
  ownGoal: boolean;
  redCard: boolean;
  yellowCard: boolean;
  scoringPlay: boolean;
};

type Match = {
  id: string;
  league: string;
  leagueName: string;
  label: string;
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
  venueCity: string | null;
  attendance: number | null;
  details: MatchDetailLine[];
};

type DetailEvent = {
  type: string;
  clock: string | null;
  team: string | null;
  text: string | null;
  players: string[];
  scoringPlay: boolean;
};

type MatchDetail = {
  id: string;
  state: string;
  venue: string | null;
  venueCity: string | null;
  attendance: number | null;
  events: DetailEvent[];
  stats: { label: string; home: string | null; away: string | null }[];
  lineups: {
    homeAway: string | null;
    team: string | null;
    formation: string | null;
    starters: { name: string | null; jersey: string | null; position: string | null }[];
    substitutes: { name: string | null; jersey: string | null; position: string | null }[];
  }[];
};

type StandingRow = {
  position: number;
  team: string;
  shortName: string | null;
  logo: string | null;
  played: string | null;
  won: string | null;
  drawn: string | null;
  lost: string | null;
  goalsFor: string | null;
  goalsAgainst: string | null;
  goalDifference: string | null;
  points: string | null;
  note: string | null;
};

type StandingGroup = { name: string; season: string | null; rows: StandingRow[] };

type Tab = 'live' | 'fixtures' | 'results';

const LEAGUE_GROUPS: { name: string; leagues: { slug: string; label: string }[] }[] = [
  {
    name: 'Top leagues',
    leagues: [
      { slug: 'eng.1', label: 'Premier League' },
      { slug: 'esp.1', label: 'La Liga' },
      { slug: 'ita.1', label: 'Serie A' },
      { slug: 'ger.1', label: 'Bundesliga' },
      { slug: 'fra.1', label: 'Ligue 1' },
      { slug: 'ned.1', label: 'Eredivisie' },
      { slug: 'por.1', label: 'Primeira Liga' },
      { slug: 'sco.1', label: 'Scottish Premiership' },
      { slug: 'tur.1', label: 'Turkish Süper Lig' },
      { slug: 'bel.1', label: 'Belgian Pro League' },
      { slug: 'eng.2', label: 'Championship' },
    ],
  },
  {
    name: 'Europe and cups',
    leagues: [
      { slug: 'uefa.champions', label: 'Champions League' },
      { slug: 'uefa.europa', label: 'Europa League' },
      { slug: 'uefa.europa.conf', label: 'Conference League' },
      { slug: 'eng.fa', label: 'FA Cup' },
      { slug: 'eng.league_cup', label: 'Carabao Cup' },
      { slug: 'esp.copa_del_rey', label: 'Copa del Rey' },
      { slug: 'ita.coppa_italia', label: 'Coppa Italia' },
      { slug: 'ger.dfb_pokal', label: 'DFB-Pokal' },
      { slug: 'fra.coupe_de_france', label: 'Coupe de France' },
    ],
  },
  {
    name: 'Nigeria and Africa',
    leagues: [
      { slug: 'nga.1', label: 'NPFL (Nigeria)' },
      { slug: 'caf.nations', label: 'AFCON' },
      { slug: 'caf.champions', label: 'CAF Champions League' },
      { slug: 'caf.confed', label: 'CAF Confederation Cup' },
      { slug: 'rsa.1', label: 'South African Premiership' },
      { slug: 'gha.1', label: 'Ghana Premier League' },
    ],
  },
  {
    name: 'Rest of the world',
    leagues: [
      { slug: 'usa.1', label: 'MLS' },
      { slug: 'mex.1', label: 'Liga MX' },
      { slug: 'bra.1', label: 'Brazilian Serie A' },
      { slug: 'arg.1', label: 'Argentine Primera' },
    ],
  },
  {
    name: 'International',
    leagues: [
      { slug: 'fifa.world', label: 'World Cup' },
      { slug: 'uefa.euro', label: 'European Championship' },
    ],
  },
];

const LEAGUES = LEAGUE_GROUPS.flatMap((g) => g.leagues);
// Core leagues also load the previous day, so a match that kicked off
// late at night in Nigeria is still on the Live tab after midnight.
const CORE_LEAGUES = [
  'eng.1', 'esp.1', 'ita.1', 'ger.1', 'fra.1',
  'uefa.champions', 'uefa.europa', 'nga.1', 'caf.nations',
];

const TIME_ZONE = 'Africa/Lagos';
const REFRESH_MS = 30_000;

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

function shiftDateParam(digits: string, days: number): string {
  const date = new Date(
    Date.UTC(Number(digits.slice(0, 4)), Number(digits.slice(4, 6)) - 1, Number(digits.slice(6, 8)) + days),
  );
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}`;
}

function dateParamToInput(digits: string): string {
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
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

function formatDayLabel(digits: string): string {
  const date = new Date(Date.UTC(Number(digits.slice(0, 4)), Number(digits.slice(4, 6)) - 1, Number(digits.slice(6, 8))));
  return new Intl.DateTimeFormat('en-NG', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function statusText(match: Match, selectedDate: string): { text: string; live: boolean } {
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
  const day = lagosDay(match.date);
  if (day && day !== selectedDate) {
    return {
      text: `${formatDayLabel(day).replace(/ \d{4}$/, '')}, ${formatKickoff(match.date)}`,
      live: false,
    };
  }
  return { text: formatKickoff(match.date), live: false };
}

function scorersFor(match: Match, team: Team | null): string {
  if (!team?.id) return '';
  return match.details
    .filter((d) => d.scoringPlay && String(d.teamId) === String(team.id) && d.player)
    .map((d) => `${d.player} ${d.clock || ''}${d.penalty ? ' (pen)' : ''}${d.ownGoal ? ' (og)' : ''}`.trim())
    .join(' · ');
}

function TeamRow({ match, team }: { match: Match; team: Team | null }) {
  if (!team) return null;
  const dimmed = match.state === 'post' && !team.winner;
  const scorers = scorersFor(match, team);
  return (
    <div className="py-1">
      <div className="flex items-center gap-2.5 min-w-0">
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
            team.winner && match.state === 'post' ? 'font-semibold' : 'font-medium'
          }`}
        >
          {team.name}
        </span>
        <span
          className={`ml-auto pl-4 text-sm tabular-nums ${
            dimmed ? 'text-[#9AA3AF]' : 'text-[#F5F7FA]'
          } ${match.state === 'pre' ? 'font-normal text-[#9AA3AF]' : 'font-semibold'}`}
        >
          {team.score ?? '–'}
        </span>
      </div>
      {scorers && <p className="pl-[30px] text-xs text-[#9AA3AF] mt-0.5">{scorers}</p>}
    </div>
  );
}

function MatchDetailPanel({ match }: { match: Match }) {
  const [detail, setDetail] = useState<MatchDetail | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const loadDetail = async () => {
      try {
        const res = await fetch(
          `/api/live-scores?league=${match.league}&event=${match.id}`,
          { headers: { accept: 'application/json' } },
        );
        if (!res.ok) throw new Error('unavailable');
        const data = await res.json();
        if (!cancelled) setDetail(data);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    loadDetail();
    // A live match detail updates on its own, like the scores list.
    const timer = match.state === 'in' ? setInterval(loadDetail, REFRESH_MS) : null;
    return () => {
      cancelled = true;
      if (timer) clearInterval(timer);
    };
  }, [match.id, match.league, match.state]);

  if (failed) {
    return <p className="px-4 py-4 text-sm text-[#9AA3AF]">Match details are unavailable right now.</p>;
  }
  if (!detail) {
    return <p className="px-4 py-4 text-sm text-[#9AA3AF]">Loading match details…</p>;
  }

  const hasLineups = detail.lineups.some((l) => l.starters.length > 0);
  return (
    <div className="px-4 py-4 space-y-5 bg-[#12161D]">
      {(detail.venue || detail.attendance) && (
        <p className="text-sm text-[#9AA3AF]">
          {[detail.venue, detail.venueCity].filter(Boolean).join(', ')}
          {detail.attendance ? ` · Attendance ${detail.attendance.toLocaleString('en-NG')}` : ''}
        </p>
      )}

      {detail.events.length > 0 ? (
        <div>
          <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">Match events</h3>
          <ul className="space-y-1.5">
            {detail.events.map((event, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="w-12 shrink-0 tabular-nums text-[#9AA3AF]">{event.clock || ''}</span>
                <span className={event.scoringPlay ? 'font-semibold text-[#F5F7FA]' : 'text-[#F5F7FA]'}>
                  {event.type}
                  {event.players.length > 0 ? ` — ${event.players.join(', ')}` : ''}
                  {event.team ? <span className="text-[#9AA3AF]"> ({event.team})</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-sm text-[#9AA3AF]">
          {match.state === 'pre'
            ? 'Scorers, cards and substitutions will appear here once the match starts.'
            : 'No match events have been reported for this game yet.'}
        </p>
      )}

      {detail.stats.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">Match stats</h3>
          <table className="w-full text-sm">
            <tbody>
              {detail.stats.map((stat) => (
                <tr key={stat.label} className="border-t border-[#1E242E]">
                  <td className="py-1.5 pr-3 tabular-nums font-medium">{stat.home ?? '–'}</td>
                  <td className="py-1.5 text-center text-[#9AA3AF]">{stat.label}</td>
                  <td className="py-1.5 pl-3 text-right tabular-nums font-medium">{stat.away ?? '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {hasLineups ? (
        <div className="grid gap-6 sm:grid-cols-2">
          {detail.lineups.map((lineup, i) => (
            <div key={i}>
              <h3 className="text-sm font-semibold text-[#F5F7FA]">
                {lineup.team || 'Team'}
                {lineup.formation ? <span className="font-normal text-[#9AA3AF]"> · {lineup.formation}</span> : null}
              </h3>
              <ul className="mt-2 space-y-1 text-sm text-[#F5F7FA]">
                {lineup.starters.map((player, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="w-7 shrink-0 tabular-nums text-[#9AA3AF]">{player.jersey || ''}</span>
                    <span>{player.name}</span>
                    {player.position && <span className="text-[#9AA3AF]">{player.position}</span>}
                  </li>
                ))}
              </ul>
              {lineup.substitutes.length > 0 && (
                <>
                  <p className="mt-3 text-xs font-medium text-[#9AA3AF]">Substitutes</p>
                  <ul className="mt-1 space-y-1 text-sm text-[#9AA3AF]">
                    {lineup.substitutes.map((player, j) => (
                      <li key={j} className="flex gap-2">
                        <span className="w-7 shrink-0 tabular-nums">{player.jersey || ''}</span>
                        <span>{player.name}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-[#9AA3AF]">Lineups have not been announced for this match yet.</p>
      )}
    </div>
  );
}

function MatchRow({
  match,
  selectedDate,
  open,
  onToggleOpen,
  pinned,
  reminded,
  onPin,
  onRemind,
}: {
  match: Match;
  selectedDate: string;
  open: boolean;
  onToggleOpen: () => void;
  pinned: boolean;
  reminded: boolean;
  onPin: () => void;
  onRemind: () => void;
}) {
  const status = statusText(match, selectedDate);
  const actionClass = (active: boolean) =>
    `min-h-[44px] min-w-[40px] inline-flex items-center justify-center text-base rounded-[6px] transition-colors ${
      active ? 'text-[#E10600]' : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
    }`;
  return (
    <li className="bg-[#0B0E13]">
      <div className="grid grid-cols-[64px_1fr_auto] sm:grid-cols-[100px_1fr_auto] gap-2 items-center px-3 sm:px-4 py-2">
        <span
          className={`text-xs sm:text-sm tabular-nums ${
            status.live ? 'text-[#E10600] font-semibold' : 'text-[#9AA3AF]'
          }`}
        >
          {status.live && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#E10600] mr-1.5 align-middle" aria-hidden="true" />
          )}
          {status.text}
        </span>
        <button
          type="button"
          aria-expanded={open}
          onClick={onToggleOpen}
          className="min-w-0 text-left py-1"
        >
          <TeamRow match={match} team={match.home} />
          <TeamRow match={match} team={match.away} />
        </button>
        <span className="flex items-center">
          <button
            type="button"
            aria-pressed={pinned}
            aria-label={pinned ? 'Unpin this match' : 'Pin this match to the top'}
            title={pinned ? 'Unpin match' : 'Pin match'}
            onClick={onPin}
            className={actionClass(pinned)}
          >
            {pinned ? '📌' : '📍'}
          </button>
          <button
            type="button"
            aria-pressed={reminded}
            aria-label={reminded ? 'Remove reminder for this match' : 'Remind me about this match'}
            title={reminded ? 'Reminder on' : 'Set reminder'}
            onClick={onRemind}
            className={actionClass(reminded)}
          >
            {reminded ? '🔔' : '🔕'}
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? 'Hide match details' : 'Show match details'}
            onClick={onToggleOpen}
            className="min-h-[44px] min-w-[32px] text-xs text-[#9AA3AF]"
          >
            {open ? '▲' : '▼'}
          </button>
        </span>
      </div>
      {open && (
        <div className="border-t border-[#1E242E]">
          <MatchDetailPanel match={match} />
        </div>
      )}
    </li>
  );
}

type Toast = ScoreEvent & { toastId: number };
type StoredFollow = {
  pinned: string[];
  reminders: string[];
  meta: Record<string, FollowMatch>;
  notified: string[];
};
const FOLLOW_KEY = 'fidetv_scores_follow_v1';

function loadFollow(): StoredFollow {
  try {
    const raw = localStorage.getItem(FOLLOW_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        pinned: Array.isArray(parsed.pinned) ? parsed.pinned : [],
        reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
        meta: parsed.meta && typeof parsed.meta === 'object' ? parsed.meta : {},
        notified: Array.isArray(parsed.notified) ? parsed.notified : [],
      };
    }
  } catch {
    // storage unavailable: pin/reminder simply will not persist
  }
  return { pinned: [], reminders: [], meta: {}, notified: [] };
}

function toFollowMatch(match: Match): FollowMatch {
  return {
    id: match.id,
    league: match.league,
    label: match.label,
    date: match.date,
    state: match.state,
    statusDetail: match.statusDetail,
    clock: match.clock,
    home: match.home ? { name: match.home.name, score: match.home.score } : null,
    away: match.away ? { name: match.away.name, score: match.away.score } : null,
  };
}

/** Real device notification via the service worker (falls back to the
 *  Notification constructor). Only ever called after the visitor has
 *  granted permission with the button below. */
async function showDeviceNotification(event: ScoreEvent) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const options: NotificationOptions = {
    body: event.body,
    icon: '/icon-192.svg',
    tag: `fidetv-score-${event.key}-${event.kind}`,
    data: { url: '/live?category=Sports' },
  };
  try {
    const registration = await navigator.serviceWorker?.ready;
    if (registration) {
      await registration.showNotification(`FideTV · ${event.title}`, options);
      return;
    }
    throw new Error('no service worker');
  } catch {
    try {
      new Notification(`FideTV · ${event.title}`, options);
    } catch {
      // browser refused; the in-page pop-up still shows
    }
  }
}

export default function LiveScores() {
  const today = lagosDateParam(0);
  const [selectedDate, setSelectedDate] = useState(today);
  const [matches, setMatches] = useState<Match[]>([]);
  const [tab, setTab] = useState<Tab>('live');
  const [leagueFilter, setLeagueFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [partialFailure, setPartialFailure] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [openMatch, setOpenMatch] = useState<string | null>(null);
  const [standings, setStandings] = useState<StandingGroup[] | null>(null);
  const [standingsLoading, setStandingsLoading] = useState(false);
  const hasData = useRef(false);
  const choseTab = useRef(false);
  const [follow, setFollow] = useState<StoredFollow>(loadFollow);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [permission, setPermission] = useState<string>(
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported',
  );
  const prevMatches = useRef<Map<string, FollowMatch>>(new Map());
  const followRef = useRef(follow);
  followRef.current = follow;

  useEffect(() => {
    try {
      localStorage.setItem(FOLLOW_KEY, JSON.stringify(follow));
    } catch {
      // ignore storage restrictions
    }
  }, [follow]);

  const pushEvents = useCallback((events: ScoreEvent[]) => {
    if (events.length === 0) return;
    setToasts((current) => [
      ...current,
      ...events.map((event, i) => ({ ...event, toastId: Date.now() + i })),
    ]);
    events.forEach((event) => void showDeviceNotification(event));
  }, []);

  // Pop-ups + device notifications for pinned/reminded matches, driven
  // by the same 30-second poll. First sighting only seeds the baseline.
  useEffect(() => {
    if (matches.length === 0) return;
    const current = followRef.current;
    const followed = new Set([...current.pinned, ...current.reminders]);
    const asFollow = matches.map(toFollowMatch);
    pushEvents(diffFollowedMatches(prevMatches.current, asFollow, followed));
    prevMatches.current = new Map(asFollow.map((m) => [matchKey(m), m]));
    // Keep stored meta fresh so pinned matches survive refresh/date change.
    setFollow((state) => {
      const meta = { ...state.meta };
      let changed = false;
      for (const match of asFollow) {
        const key = matchKey(match);
        if ((state.pinned.includes(key) || state.reminders.includes(key)) &&
            JSON.stringify(meta[key]) !== JSON.stringify(match)) {
          meta[key] = match;
          changed = true;
        }
      }
      return changed ? { ...state, meta } : state;
    });
    const due = dueReminders(
      asFollow,
      new Set(current.reminders),
      new Set(current.notified),
      Date.now(),
    );
    if (due.length > 0) {
      pushEvents(due);
      setFollow((state) => ({
        ...state,
        notified: [...state.notified, ...due.map((e) => `${e.key}:${e.kind}`)].slice(-100),
      }));
    }
  }, [matches, pushEvents]);

  // Toasts dismiss themselves.
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(
      () => setToasts((current) => current.slice(1)),
      9000,
    );
    return () => clearTimeout(timer);
  }, [toasts]);

  const toggleFollow = (match: Match, kind: 'pinned' | 'reminders') => {
    const key = matchKey(match);
    setFollow((state) => {
      const list = state[kind].includes(key)
        ? state[kind].filter((k) => k !== key)
        : [...state[kind], key];
      return { ...state, [kind]: list, meta: { ...state.meta, [key]: toFollowMatch(match) } };
    });
  };

  const enableNotifications = async () => {
    if (!('Notification' in window)) {
      setPermission('unsupported');
      return;
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === 'granted') {
        pushEvents([
          {
            kind: 'kickoff',
            key: 'test',
            title: 'Notifications on',
            body: 'Pin a match or tap the bell and FideTV will alert you here on this device.',
          },
        ]);
      }
    } catch {
      setPermission(Notification.permission);
    }
  };

  const isToday = selectedDate === today;

  const load = useCallback(async () => {
    const leagues = LEAGUES.map((l) => l.slug).join(',');
    const alsoPrev = isToday ? `&alsoPrev=${CORE_LEAGUES.join(',')}` : '';
    try {
      const res = await fetch(`/api/live-scores?leagues=${leagues}&date=${selectedDate}${alsoPrev}`, {
        headers: { accept: 'application/json' },
      });
      if (!res.ok) throw new Error('unavailable');
      const data = await res.json();
      if (!Array.isArray(data?.matches)) throw new Error('unexpected');
      setMatches(data.matches);
      setPartialFailure(data.partialFailure === true);
      setError(null);
      setLastUpdated(new Date());
      hasData.current = true;
    } catch {
      if (!hasData.current) {
        setError('Scores could not be loaded right now. This page keeps trying automatically.');
      }
    } finally {
      setLoading(false);
    }
  }, [selectedDate, isToday]);

  // Scores update on their own: poll every 30 seconds in place (no
  // page reload, no refresh button), and catch up immediately when
  // the tab becomes visible again. Past/future dates do not poll.
  useEffect(() => {
    setLoading(true);
    hasData.current = false;
    load();
    if (!isToday) return;
    const timer = setInterval(() => {
      if (!document.hidden) load();
    }, REFRESH_MS);
    const onVisible = () => {
      if (!document.hidden) load();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [load, isToday]);

  // Standings for the chosen league.
  useEffect(() => {
    if (leagueFilter === 'all') {
      setStandings(null);
      return;
    }
    let cancelled = false;
    setStandingsLoading(true);
    fetch(`/api/live-scores?league=${leagueFilter}&standings=1`, {
      headers: { accept: 'application/json' },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('unavailable'))))
      .then((data) => {
        if (!cancelled) setStandings(Array.isArray(data.groups) ? data.groups : []);
      })
      .catch(() => {
        if (!cancelled) setStandings([]);
      })
      .finally(() => {
        if (!cancelled) setStandingsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [leagueFilter]);

  const counts = useMemo(
    () => ({
      live: matches.filter((m) => m.state === 'in').length,
      fixtures: matches.filter((m) => m.state === 'pre' && lagosDay(m.date) === selectedDate).length,
      results: matches.filter((m) => m.state === 'post').length,
    }),
    [matches, selectedDate],
  );

  // Land on Fixtures when nothing is live, instead of an empty screen.
  useEffect(() => {
    if (!loading && !choseTab.current) {
      choseTab.current = true;
      if (counts.live === 0 && counts.fixtures > 0) setTab('fixtures');
      else if (counts.live === 0 && counts.fixtures === 0 && counts.results > 0) setTab('results');
    }
  }, [loading, counts]);

  const visible = useMemo(() => {
    let list = matches;
    if (tab === 'live') list = list.filter((m) => m.state === 'in');
    else if (tab === 'fixtures')
      list = list.filter((m) => m.state === 'pre' && lagosDay(m.date) === selectedDate);
    else list = list.filter((m) => m.state === 'post');
    if (leagueFilter !== 'all') list = list.filter((m) => m.league === leagueFilter);
    const time = (m: Match) => (m.date ? new Date(m.date).getTime() : 0);
    return [...list].sort((a, b) => (tab === 'results' ? time(b) - time(a) : time(a) - time(b)));
  }, [matches, tab, leagueFilter, selectedDate]);

  const grouped = useMemo(
    () =>
      LEAGUES.map((league) => ({
        ...league,
        matches: visible.filter((m) => m.league === league.slug),
      })).filter((group) => group.matches.length > 0),
    [visible],
  );

  // Banner line: a real match from the same feed — live first, then
  // tonight's next kickoff, then today's. Never invented.
  const bannerLine = useMemo(() => {
    const teams = (match: Match) =>
      `${match.home?.name || 'To be confirmed'} v ${match.away?.name || 'To be confirmed'}`;
    const live = matches
      .filter((m) => m.state === 'in')
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''))[0];
    if (live) {
      const score =
        live.home?.score != null && live.away?.score != null
          ? ` ${live.home.score}–${live.away.score}`
          : '';
      const clock = live.clock ? ` · ${live.clock}` : '';
      return `Live now: ${teams(live)}${score} · ${live.label}${clock}`;
    }
    const upcoming = matches
      .filter((m) => m.state === 'pre' && lagosDay(m.date) === today && m.date)
      .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    const lagosHour = (iso: string) =>
      Number(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: TIME_ZONE,
          hour: '2-digit',
          hourCycle: 'h23',
        }).format(new Date(iso)),
      );
    const tonight = upcoming.find((m) => lagosHour(m.date as string) >= 17);
    if (tonight) {
      return `Tonight: ${teams(tonight)} · ${tonight.label} · ${formatKickoff(tonight.date)} Nigeria time`;
    }
    if (upcoming[0]) {
      return `Today: ${teams(upcoming[0])} · ${upcoming[0].label} · ${formatKickoff(upcoming[0].date)} Nigeria time`;
    }
    if (loading) return 'Loading today’s matches…';
    return 'No matches scheduled today in the leagues we cover — check Results for the latest scores.';
  }, [matches, loading, today]);

  // Truthful structured data: today's real fixtures/live matches only.
  const structuredData = useMemo(() => {
    const events = matches
      .filter((m) => m.date && lagosDay(m.date) === today && m.home && m.away)
      .slice(0, 10)
      .map((m) => ({
        '@type': 'SportsEvent',
        name: `${m.home?.name} v ${m.away?.name}`,
        startDate: m.date,
        sport: 'Football',
        ...(m.venue
          ? { location: { '@type': 'Place', name: m.venue, ...(m.venueCity ? { address: m.venueCity } : {}) } }
          : {}),
        homeTeam: { '@type': 'SportsTeam', name: m.home?.name },
        awayTeam: { '@type': 'SportsTeam', name: m.away?.name },
        organizer: { '@type': 'Organization', name: m.label },
      }));
    if (events.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Football fixtures and live scores today',
      itemListElement: events.map((event, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: event,
      })),
    };
  }, [matches, today]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'live', label: 'Live', count: counts.live },
    { id: 'fixtures', label: isToday ? 'Today' : 'Fixtures', count: counts.fixtures },
    { id: 'results', label: 'Results', count: counts.results },
  ];

  const emptyText =
    tab === 'live'
      ? 'No matches are live right now.'
      : tab === 'fixtures'
        ? `No matches are scheduled on ${formatDayLabel(selectedDate)} in the leagues we cover.`
        : `No finished matches to show for ${formatDayLabel(selectedDate)}.`;

  const selectedLeagueLabel = LEAGUES.find((l) => l.slug === leagueFilter)?.label;

  // Pinned matches stay at the top, using live data when the match is
  // in today's feed and the stored snapshot otherwise.
  const pinnedMatches = useMemo(() => {
    const byKey = new Map(matches.map((m) => [matchKey(m), m]));
    return follow.pinned
      .map((key) => {
        const live = byKey.get(key);
        if (live) return live;
        const meta = follow.meta[key];
        if (!meta) return null;
        return {
          ...meta,
          leagueName: meta.label,
          statusName: null,
          statusDescription: null,
          period: null,
          venue: null,
          venueCity: null,
          attendance: null,
          details: [],
          home: meta.home
            ? { id: null, name: meta.home.name, shortName: null, abbreviation: null, logo: null, score: meta.home.score, winner: false, form: null }
            : null,
          away: meta.away
            ? { id: null, name: meta.away.name, shortName: null, abbreviation: null, logo: null, score: meta.away.score, winner: false, form: null }
            : null,
        } as Match;
      })
      .filter((m): m is Match => m !== null);
  }, [follow.pinned, follow.meta, matches]);

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Live Football Scores Today – Premier League, La Liga, Champions League, AFCON & NPFL"
        description="Live football scores, today's fixtures, results, scorers and league tables: Premier League, La Liga, Serie A, Bundesliga, Champions League, Europa League, FA Cup, AFCON and NPFL, in Nigerian time. Updates automatically."
        url="/live-scores"
        image="/og-live-scores.png"
      />
      {structuredData && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
        </Helmet>
      )}

      <section className="py-8 md:py-12 border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <LiveScoresBanner matchLine={bannerLine} />
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              to="/live?category=Sports"
              className="min-h-[44px] px-4 inline-flex items-center justify-center bg-[#E10600] hover:bg-[#C10500] text-white text-sm font-semibold rounded-[6px] transition-colors"
            >
              Watch live games
            </Link>
            <Link
              to="/live"
              className="min-h-[44px] px-4 inline-flex items-center justify-center border border-[#1E242E] hover:border-[#9AA3AF] text-[#F5F7FA] text-sm font-semibold rounded-[6px] transition-colors"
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
              {isToday ? ' · Updates automatically' : ''}
            </p>
          </div>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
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

            <div className="ml-auto flex flex-wrap items-center gap-2">
              <button
                type="button"
                aria-label="Previous day"
                onClick={() => setSelectedDate(shiftDateParam(selectedDate, -1))}
                className="min-h-[44px] min-w-[44px] px-2 text-sm border border-[#1E242E] rounded-[6px] text-[#9AA3AF] hover:text-[#F5F7FA] hover:border-[#9AA3AF] transition-colors"
              >
                ←
              </button>
              <label className="sr-only" htmlFor="scores-date">Choose a date</label>
              <input
                id="scores-date"
                type="date"
                value={dateParamToInput(selectedDate)}
                min={dateParamToInput(shiftDateParam(today, -30))}
                max={dateParamToInput(shiftDateParam(today, 30))}
                onChange={(e) => {
                  if (e.target.value) setSelectedDate(e.target.value.replace(/-/g, ''));
                }}
                className="min-h-[44px] px-2 text-sm bg-[#12161D] border border-[#1E242E] rounded-[6px] text-[#F5F7FA] [color-scheme:dark]"
              />
              <button
                type="button"
                aria-label="Next day"
                onClick={() => setSelectedDate(shiftDateParam(selectedDate, 1))}
                className="min-h-[44px] min-w-[44px] px-2 text-sm border border-[#1E242E] rounded-[6px] text-[#9AA3AF] hover:text-[#F5F7FA] hover:border-[#9AA3AF] transition-colors"
              >
                →
              </button>
              {!isToday && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(today)}
                  className="min-h-[44px] px-3 text-sm font-medium border border-[#1E242E] rounded-[6px] text-[#F5F7FA] hover:border-[#E10600] transition-colors"
                >
                  Today
                </button>
              )}
            </div>
          </div>

          <p className="mt-4 text-sm text-[#9AA3AF]">{formatDayLabel(selectedDate)} · Nigerian time</p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <label className="text-sm text-[#9AA3AF]" htmlFor="scores-league">
              League
            </label>
            <select
              id="scores-league"
              value={leagueFilter}
              onChange={(e) => setLeagueFilter(e.target.value)}
              className="min-h-[44px] px-3 text-sm bg-[#12161D] border border-[#1E242E] rounded-[6px] text-[#F5F7FA] max-w-full"
            >
              <option value="all">All leagues</option>
              {LEAGUE_GROUPS.map((group) => (
                <optgroup key={group.name} label={group.name}>
                  {group.leagues.map((league) => (
                    <option key={league.slug} value={league.slug}>
                      {league.label}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            {leagueFilter === 'all' && (
              <p className="text-sm text-[#9AA3AF]">Choose a league to see its table.</p>
            )}
          </div>

          <div className="mt-5 border border-[#1E242E] rounded-[4px] px-4 py-4">
            <p className="text-sm font-semibold text-[#F5F7FA]">Pin a match, get alerts on this device</p>
            <p className="text-sm text-[#9AA3AF] mt-1">
              Tap 📍 to pin a match to the top, 🔕 to set a reminder. You get a pop-up here and a
              notification on this device at kickoff, for goals, half-time and full-time — while
              FideTV is open in your browser. If you close the tab completely, alerts cannot
              arrive until you open FideTV again.
            </p>
            {permission === 'granted' ? (
              <p className="text-sm text-[#F5F7FA] mt-3">🔔 Device notifications are on for this browser.</p>
            ) : permission === 'denied' ? (
              <p className="text-sm text-[#9AA3AF] mt-3">
                Notifications are blocked for this site in your browser settings. Pop-ups on this
                page will still show.
              </p>
            ) : permission === 'unsupported' ? (
              <p className="text-sm text-[#9AA3AF] mt-3">
                This browser does not support device notifications. Pop-ups on this page will still show.
              </p>
            ) : (
              <button
                type="button"
                onClick={enableNotifications}
                className="mt-3 min-h-[44px] px-4 inline-flex items-center justify-center bg-[#E10600] hover:bg-[#C10500] text-white text-sm font-semibold rounded-[6px] transition-colors"
              >
                Turn on device notifications
              </button>
            )}
          </div>

          {pinnedMatches.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display font-semibold text-base mb-3">📌 Pinned matches</h2>
              <ul className="divide-y divide-[#1E242E] border border-[#E10600]/50 rounded-[4px] overflow-hidden">
                {pinnedMatches.map((match) => (
                  <MatchRow
                    key={`pinned:${match.league}:${match.id}`}
                    match={match}
                    selectedDate={selectedDate}
                    open={openMatch === `pinned:${match.league}:${match.id}`}
                    onToggleOpen={() =>
                      setOpenMatch(
                        openMatch === `pinned:${match.league}:${match.id}`
                          ? null
                          : `pinned:${match.league}:${match.id}`,
                      )
                    }
                    pinned
                    reminded={follow.reminders.includes(matchKey(match))}
                    onPin={() => toggleFollow(match, 'pinned')}
                    onRemind={() => toggleFollow(match, 'reminders')}
                  />
                ))}
              </ul>
            </div>
          )}

          {partialFailure && !error && (
            <p className="text-sm text-[#9AA3AF] mt-5">
              Some leagues could not be loaded just now. The scores below may be incomplete.
            </p>
          )}

          {loading ? (
            <p className="text-[#9AA3AF] mt-10">Loading scores…</p>
          ) : error && matches.length === 0 ? (
            <div className="mt-10 border border-[#1E242E] rounded-[4px] px-4 py-6">
              <p className="text-[#F5F7FA] font-medium">Scores are unavailable right now.</p>
              <p className="text-sm text-[#9AA3AF] mt-1">{error}</p>
            </div>
          ) : grouped.length === 0 ? (
            <div className="mt-10 border border-[#1E242E] rounded-[4px] px-4 py-6">
              <p className="text-[#F5F7FA] font-medium">{emptyText}</p>
              <p className="text-sm text-[#9AA3AF] mt-1">
                {leagueFilter !== 'all'
                  ? 'Try All leagues, or another date.'
                  : tab === 'live'
                    ? 'Check Today for upcoming kickoffs, or Results for finished matches.'
                    : 'Try another date — fixtures and results are available 30 days each way.'}
              </p>
            </div>
          ) : (
            grouped.map((group) => (
              <div key={group.slug} className="mt-8 first:mt-6">
                <h2 className="font-display font-semibold text-base mb-3">{group.label}</h2>
                <ul className="divide-y divide-[#1E242E] border border-[#1E242E] rounded-[4px] overflow-hidden">
                  {group.matches.map((match) => (
                    <MatchRow
                      key={`${match.league}:${match.id}`}
                      match={match}
                      selectedDate={selectedDate}
                      open={openMatch === `${match.league}:${match.id}`}
                      onToggleOpen={() =>
                        setOpenMatch(openMatch === `${match.league}:${match.id}` ? null : `${match.league}:${match.id}`)
                      }
                      pinned={follow.pinned.includes(matchKey(match))}
                      reminded={follow.reminders.includes(matchKey(match))}
                      onPin={() => toggleFollow(match, 'pinned')}
                      onRemind={() => toggleFollow(match, 'reminders')}
                    />
                  ))}
                </ul>
              </div>
            ))
          )}

          {leagueFilter !== 'all' && (
            <section className="mt-12" aria-label={`${selectedLeagueLabel} standings`}>
              <h2 className="font-display font-semibold text-xl">
                {selectedLeagueLabel} table
              </h2>
              {standingsLoading ? (
                <p className="text-[#9AA3AF] mt-4">Loading table…</p>
              ) : !standings || standings.length === 0 ? (
                <p className="text-sm text-[#9AA3AF] mt-4">
                  No league table is available for this competition right now.
                </p>
              ) : (
                standings.map((group) => (
                  <div key={group.name} className="mt-5">
                    {standings.length > 1 && (
                      <h3 className="text-sm font-semibold text-[#F5F7FA] mb-2">{group.name}</h3>
                    )}
                    <div className="overflow-x-auto border border-[#1E242E] rounded-[4px]">
                      <table className="w-full min-w-[560px] text-sm">
                        <thead>
                          <tr className="text-left text-xs text-[#9AA3AF] border-b border-[#1E242E]">
                            <th className="px-3 py-2 font-medium">#</th>
                            <th className="px-3 py-2 font-medium">Team</th>
                            <th className="px-2 py-2 font-medium text-right">P</th>
                            <th className="px-2 py-2 font-medium text-right">W</th>
                            <th className="px-2 py-2 font-medium text-right">D</th>
                            <th className="px-2 py-2 font-medium text-right">L</th>
                            <th className="px-2 py-2 font-medium text-right">GD</th>
                            <th className="px-3 py-2 font-medium text-right">Pts</th>
                          </tr>
                        </thead>
                        <tbody>
                          {group.rows.map((row) => (
                            <tr key={`${row.position}-${row.team}`} className="border-b border-[#1E242E] last:border-0">
                              <td className="px-3 py-2 tabular-nums text-[#9AA3AF]">{row.position}</td>
                              <td className="px-3 py-2">
                                <span className="flex items-center gap-2 min-w-0">
                                  {row.logo && (
                                    <img
                                      src={row.logo}
                                      alt=""
                                      width={18}
                                      height={18}
                                      loading="lazy"
                                      className="w-[18px] h-[18px] shrink-0 object-contain"
                                      onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                      }}
                                    />
                                  )}
                                  <span className="truncate font-medium">{row.team}</span>
                                </span>
                              </td>
                              <td className="px-2 py-2 text-right tabular-nums">{row.played ?? '–'}</td>
                              <td className="px-2 py-2 text-right tabular-nums">{row.won ?? '–'}</td>
                              <td className="px-2 py-2 text-right tabular-nums">{row.drawn ?? '–'}</td>
                              <td className="px-2 py-2 text-right tabular-nums">{row.lost ?? '–'}</td>
                              <td className="px-2 py-2 text-right tabular-nums">{row.goalDifference ?? '–'}</td>
                              <td className="px-3 py-2 text-right tabular-nums font-semibold">{row.points ?? '–'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ))
              )}
            </section>
          )}

          <div className="mt-12 border-t border-[#1E242E] pt-6 text-sm text-[#9AA3AF] space-y-2">
            <p>
              Live scores, fixtures and results for the Premier League, La Liga, Serie A,
              Bundesliga, Ligue 1, Champions League, Europa League, FA Cup, AFCON and the NPFL —
              plus 20 more competitions. Kickoff times are in Nigerian time, and scores update
              automatically every 30 seconds. Tap any match for scorers, cards, lineups and stats.
            </p>
            <p>
              Watching the game?{' '}
              <Link to="/live?category=Sports" className="text-[#F5F7FA] font-medium hover:underline">
                Watch live games on FideTV
              </Link>{' '}
              ·{' '}
              <Link to="/news" className="text-[#F5F7FA] font-medium hover:underline">
                Latest football news
              </Link>{' '}
              ·{' '}
              <Link to="/tools" className="text-[#F5F7FA] font-medium hover:underline">
                Free file tools
              </Link>
            </p>
            <p className="text-xs">Scores from ESPN.</p>
          </div>
        </div>
      </section>
      {toasts.length > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 space-y-2" role="status" aria-live="polite">
          {toasts.map((toast) => (
            <div key={toast.toastId} className="bg-[#12161D] border border-[#E10600] rounded-[4px] px-4 py-3 flex gap-3 items-start">
              <span aria-hidden="true">🔔</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-[#F5F7FA]">{toast.title}</span>
                <span className="block text-sm text-[#9AA3AF]">{toast.body}</span>
                <Link to="/live?category=Sports" className="block text-sm font-semibold text-[#F5F7FA] mt-1 hover:underline">Watch live games →</Link>
              </span>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setToasts((c) => c.filter((t) => t.toastId !== toast.toastId))}
                className="min-h-[32px] min-w-[32px] text-[#9AA3AF] hover:text-[#F5F7FA]"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
