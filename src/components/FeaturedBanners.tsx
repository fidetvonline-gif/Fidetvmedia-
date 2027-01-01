import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Section headings for /tools and /live-scores, plus homepage entries.
// Editorial, flat: no banner card, no tiles, no badges. A red rule,
// the heading, one plain line, then a ruled text row. (Fidelis,
// Jan 2027: the boxed banner cards read as AI-generated.)

export const SCORE_LEAGUES = [
  'Premier League', 'La Liga', 'Serie A', 'Bundesliga',
  'Ligue 1', 'Champions League', 'AFCON', 'NPFL',
];

const FILE_TYPES = 'PDF · Word · Excel · JPG · MP4 · ZIP';

function Heading({ title, line, meta }: { title: string; line: string; meta: string }) {
  return (
    <div>
      <div className="h-[3px] w-10 bg-[#E10600]" aria-hidden="true" />
      <h1 className="mt-4 font-display text-4xl font-bold leading-none tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-3 max-w-[560px] text-base leading-relaxed text-[#9AA3AF]">{line}</p>
      <p className="mt-5 border-t border-[#1E242E] pt-3 text-sm text-[#9AA3AF]">{meta}</p>
    </div>
  );
}

export function ToolsBanner() {
  return (
    <Heading
      title="Free File Tools"
      line="Convert, compress and edit files in your browser. Nothing is uploaded."
      meta={FILE_TYPES}
    />
  );
}

export function LiveScoresBanner({ matchLine }: { matchLine: string }) {
  return (
    <div>
      <Heading
        title="Live Scores"
        line="Fixtures, live scores and results in Nigerian time."
        meta={SCORE_LEAGUES.join(' · ')}
      />
      <p className="mt-3 text-sm font-medium text-[#F5F7FA]" aria-live="polite">{matchLine}</p>
    </div>
  );
}

export function FeaturedCards() {
  const entries = [
    { to: '/tools', title: 'Free File Tools', line: 'Convert, compress and edit — files never leave your phone.', meta: FILE_TYPES, cta: 'Open the tools' },
    { to: '/live-scores', title: 'Live Scores', line: "Today's fixtures, live scores and results in Nigerian time.", meta: SCORE_LEAGUES.join(' · '), cta: "See today's matches" },
    { to: '/how-to', title: 'How-To Guides', line: 'Step-by-step answers for banks, data, JAMB, NIN and everyday problems.', meta: 'Money · Phone · School · Government', cta: 'Read the guides' },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x md:divide-[#1E242E]">
      {entries.map((e, i) => (
        <Link key={e.to} to={e.to} className={`group block border-t-[3px] border-t-[#E10600] py-6 ${i === 0 ? 'md:pr-8' : i === entries.length - 1 ? 'mt-8 md:mt-0 md:pl-8' : 'mt-8 md:mt-0 md:px-8'}`}>
          <h3 className="font-display text-[26px] font-bold leading-tight text-[#F5F7FA]">{e.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#9AA3AF]">{e.line}</p>
          <p className="mt-4 text-[13px] text-[#9AA3AF]">{e.meta}</p>
          <span className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F5F7FA]">
            {e.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
