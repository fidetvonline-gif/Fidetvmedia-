// Pin / reminder / notification logic for Live Scores.
//
// Honest limits: there is no push server, so device notifications are
// shown by the page/service worker while FideTV is open in the browser
// (including a background tab). If the tab/app is fully closed, no
// notification can arrive — that would need a Web Push server with
// VAPID keys and stored subscriptions. We never claim otherwise.

export type FollowMatch = {
  id: string;
  league: string;
  label: string;
  date: string | null;
  state: 'pre' | 'in' | 'post';
  statusDetail: string | null;
  clock: string | null;
  home: { name: string; score: string | null } | null;
  away: { name: string; score: string | null } | null;
};

export type ScoreEvent = {
  kind: 'kickoff' | 'goal' | 'half-time' | 'full-time' | 'reminder-15' | 'reminder-kickoff';
  key: string;
  title: string;
  body: string;
};

export const matchKey = (m: { league: string; id: string }) => `${m.league}:${m.id}`;

export function matchTitle(m: FollowMatch): string {
  return `${m.home?.name || 'To be confirmed'} v ${m.away?.name || 'To be confirmed'}`;
}

export function scoreLine(m: FollowMatch): string {
  if (m.home?.score == null || m.away?.score == null) return matchTitle(m);
  return `${m.home.name} ${m.home.score}–${m.away.score} ${m.away.name}`;
}

function isHalfTime(m: FollowMatch): boolean {
  return m.state === 'in' && (/half/i.test(m.statusDetail || '') || m.statusDetail === 'HT');
}

/** Events between two polls for followed (pinned or reminded) matches. */
export function diffFollowedMatches(
  prev: Map<string, FollowMatch>,
  next: FollowMatch[],
  followed: Set<string>,
): ScoreEvent[] {
  const events: ScoreEvent[] = [];
  for (const match of next) {
    const key = matchKey(match);
    if (!followed.has(key)) continue;
    const before = prev.get(key);
    if (!before) continue; // first sighting: seed only, never notify
    if (before.state === 'pre' && match.state === 'in') {
      events.push({ kind: 'kickoff', key, title: 'Match started', body: `${matchTitle(match)} · ${match.label}. Watch live sports on FideTV.` });
    }
    const scoreChanged =
      before.home?.score !== match.home?.score || before.away?.score !== match.away?.score;
    if (scoreChanged && match.state !== 'pre' && before.state !== 'pre') {
      events.push({
        kind: 'goal',
        key,
        title: 'Goal!',
        body: `${scoreLine(match)}${match.clock ? ` · ${match.clock}` : ''} · ${match.label}`,
      });
    }
    if (!isHalfTime(before) && isHalfTime(match)) {
      events.push({ kind: 'half-time', key, title: 'Half-time', body: `${scoreLine(match)} · ${match.label}` });
    }
    if (before.state === 'in' && match.state === 'post') {
      events.push({ kind: 'full-time', key, title: 'Full-time', body: `${scoreLine(match)} · ${match.label}` });
    }
  }
  return events;
}

/** 15-minutes-before and at-kickoff reminders due right now. */
export function dueReminders(
  matches: FollowMatch[],
  reminded: Set<string>,
  alreadyNotified: Set<string>,
  now: number,
): ScoreEvent[] {
  const events: ScoreEvent[] = [];
  for (const match of matches) {
    const key = matchKey(match);
    if (!reminded.has(key) || !match.date || match.state !== 'pre') continue;
    const kickoff = new Date(match.date).getTime();
    if (Number.isNaN(kickoff)) continue;
    const mins = (kickoff - now) / 60000;
    if (mins <= 15 && mins > 0 && !alreadyNotified.has(`${key}:reminder-15`)) {
      events.push({
        kind: 'reminder-15',
        key,
        title: 'Kickoff in about 15 minutes',
        body: `${matchTitle(match)} · ${match.label}`,
      });
    }
    if (mins <= 0 && mins > -30 && !alreadyNotified.has(`${key}:reminder-kickoff`)) {
      events.push({
        kind: 'reminder-kickoff',
        key,
        title: 'Kickoff time',
        body: `${matchTitle(match)} · ${match.label}`,
      });
    }
  }
  return events;
}
