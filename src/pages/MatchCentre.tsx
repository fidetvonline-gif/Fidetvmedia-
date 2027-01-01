import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';

type Team = { name: string; shortName?: string | null; score?: string | null; logo?: string | null } | null;
type Match = {
  id: string; league: string; leagueName: string; date: string | null;
  state: 'pre' | 'in' | 'post'; statusDetail: string | null; clock: string | null;
  home: Team; away: Team; venue: string | null;
};

const LEAGUES = 'nga.1,caf.nations,caf.champions,caf.confed,eng.1,uefa.champions';
const NIGERIAN = ['nigeria', 'super eagles'];

function lagosDate(offset = 0) {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const g = (t: string) => Number(p.find((x) => x.type === t)?.value);
  const d = new Date(Date.UTC(g('year'), g('month') - 1, g('day') + offset));
  return `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
}
function timeWAT(iso: string | null) {
  if (!iso) return '';
  return new Intl.DateTimeFormat('en-NG', { timeZone: 'Africa/Lagos', hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
}
const isNigerian = (m: Match) =>
  m.league === 'nga.1' || NIGERIAN.some((n) => `${m.home?.name} ${m.away?.name}`.toLowerCase().includes(n));

export default function MatchCentre() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dataSaver, setDataSaver] = useState(() => localStorage.getItem('fidetv-data-saver') === '1');
  const [votes, setVotes] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('fidetv-predictions') || '{}'); } catch { return {}; }
  });

  useEffect(() => {
    let alive = true;
    const load = async () => {
      try {
        const days = [lagosDate(0), lagosDate(1), lagosDate(2)];
        const all: Match[] = [];
        for (const date of days) {
          const res = await fetch(`/api/live-scores?leagues=${LEAGUES}&date=${date}`);
          if (!res.ok) throw new Error('scores unavailable');
          const data = await res.json();
          all.push(...(data.matches || []));
        }
        if (alive) { setMatches(all); setError(''); }
      } catch {
        if (alive) setError('Scores could not load right now. Check your connection and reopen this page.');
      } finally { if (alive) setLoading(false); }
    };
    load();
    const t = setInterval(load, dataSaver ? 120_000 : 30_000);
    return () => { alive = false; clearInterval(t); };
  }, [dataSaver]);

  const sorted = useMemo(() => [...matches].sort((a, b) => {
    const rank = (m: Match) => (m.state === 'in' ? 0 : isNigerian(m) ? 1 : m.state === 'pre' ? 2 : 3);
    return rank(a) - rank(b) || String(a.date).localeCompare(String(b.date));
  }), [matches]);

  const vote = (id: string, pick: string) => {
    const next = { ...votes, [id]: pick };
    setVotes(next);
    localStorage.setItem('fidetv-predictions', JSON.stringify(next));
  };

  const shareCard = (m: Match) => {
    const line = `${m.home?.name} ${m.home?.score ?? ''} - ${m.away?.score ?? ''} ${m.away?.name}`.trim();
    const text = `${line}\n${m.leagueName} · ${m.state === 'in' ? `Live ${m.clock || ''}` : timeWAT(m.date) + ' WAT'}\nFollow on FideTV Match Centre: https://fidetv.online/match-centre`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO title="Nigerian Match Centre – NPFL, Super Eagles Scores & Watch Live"
        description="NPFL and Super Eagles first: live scores, fixtures, watch live sports TV, WhatsApp score sharing and fan predictions. No betting, just football."
        url="/match-centre" image="/og-live-scores.png" />
      <section className="py-8 md:py-12 border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="w-10 h-[3px] bg-[#E10600]" />
          <h1 className="font-display font-bold text-3xl md:text-4xl mt-4">Nigerian Match Centre</h1>
          <p className="text-[#9AA3AF] mt-2 max-w-[620px]">NPFL and Super Eagles first, then the big leagues Nigerians follow. Scores and live sports TV in one place.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-sm font-medium">
            <Link className="text-[#E10600] hover:underline" to="/live?category=Sports">Watch live games</Link>
            <Link className="hover:underline" to="/live-scores">All live scores</Link>
            <label className="flex items-center gap-2 cursor-pointer text-[#9AA3AF]">
              <input type="checkbox" checked={dataSaver} className="accent-[#E10600] w-4 h-4"
                onChange={(e) => { setDataSaver(e.target.checked); localStorage.setItem('fidetv-data-saver', e.target.checked ? '1' : '0'); }} />
              Data saver (updates every 2 minutes, no logos)
            </label>
          </div>
        </div>
      </section>
      <section className="max-w-[900px] mx-auto px-4 sm:px-6 py-8">
        {loading && <p className="text-[#9AA3AF]">Loading matches…</p>}
        {error && <p className="text-[#9AA3AF]">{error}</p>}
        {!loading && !error && sorted.length === 0 && (
          <p className="text-[#9AA3AF]">No NPFL, Super Eagles or featured matches in the next three days. <Link className="text-[#E10600] hover:underline" to="/live-scores">See all fixtures</Link>.</p>
        )}
        <div className="divide-y divide-[#1E242E] border-y border-[#1E242E]">
          {sorted.map((m) => (
            <article key={m.id} className="py-4">
              <p className="text-xs uppercase tracking-wide text-[#9AA3AF]">
                {m.leagueName}{isNigerian(m) ? ' · Nigeria' : ''} · {m.state === 'in' ? `Live ${m.clock || m.statusDetail || ''}` : m.state === 'post' ? 'Full time' : `${timeWAT(m.date)} WAT`}
              </p>
              <div className="flex items-center justify-between gap-4 mt-2">
                <div className="min-w-0">
                  {[m.home, m.away].map((t, i) => (
                    <p key={i} className="flex items-center gap-2 font-medium truncate">
                      {!dataSaver && t?.logo && <img src={t.logo} alt="" className="w-5 h-5 object-contain" loading="lazy" />}
                      {t?.name || 'TBC'}
                    </p>
                  ))}
                </div>
                <div className="text-right font-display font-bold text-xl">
                  <p>{m.home?.score ?? '–'}</p><p>{m.away?.score ?? '–'}</p>
                </div>
              </div>
              {m.venue && <p className="text-xs text-[#9AA3AF] mt-1">{m.venue}</p>}
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm">
                <Link className="text-[#E10600] hover:underline font-medium" to="/live?category=Sports">Watch</Link>
                <button type="button" className="hover:underline" onClick={() => shareCard(m)}>Share score on WhatsApp</button>
              </div>
              {m.state === 'pre' && (
                <div className="mt-3">
                  <p className="text-sm text-[#9AA3AF]">Your prediction — for fun, no betting:</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[m.home?.name || 'Home', 'Draw', m.away?.name || 'Away'].map((pick) => (
                      <button key={pick} type="button" onClick={() => vote(m.id, pick)}
                        className={`px-3 py-2 text-sm border rounded-[4px] min-h-[44px] ${votes[m.id] === pick ? 'border-[#E10600] text-white' : 'border-[#2A323E] text-[#9AA3AF] hover:text-white'}`}>
                        {pick}
                      </button>
                    ))}
                  </div>
                  {votes[m.id] && <p className="text-xs text-[#9AA3AF] mt-2">You picked {votes[m.id]}. Saved on this device.</p>}
                </div>
              )}
            </article>
          ))}
        </div>
        <p className="text-sm text-[#9AA3AF] mt-6">Scores update automatically. Prediction picks stay on your device — FideTV does not run betting.</p>
      </section>
    </div>
  );
}
