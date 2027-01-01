import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Featured banners for /tools and /live-scores, plus the matching
// homepage cards. One visual language across all three places:
// flat dark surface, one red accent, plain labelled tiles / league
// names as text. No pill badges, no icon grids, no invented stats.

const FILE_TYPES: { label: string; detail: string }[] = [
  { label: 'PDF', detail: 'merge · split · compress' },
  { label: 'Word', detail: 'to and from PDF' },
  { label: 'Excel', detail: 'sheets and CSV' },
  { label: 'JPG', detail: 'resize · compress' },
  { label: 'MP4', detail: 'video and audio' },
];

export const SCORE_LEAGUES = [
  'Premier League',
  'La Liga',
  'Serie A',
  'Bundesliga',
  'Ligue 1',
  'Champions League',
  'AFCON',
  'NPFL',
];

function FileTypeTiles({ compact = false }: { compact?: boolean }) {
  return (
    <ul
      aria-label="File types you can work with"
      className={`grid grid-cols-5 ${compact ? 'gap-1.5' : 'gap-2'}`}
    >
      {FILE_TYPES.map((type) => (
        <li
          key={type.label}
          className={`border border-[#1E242E] bg-[#0B0E13] rounded-[6px] text-center ${
            compact ? 'px-1 py-2.5' : 'px-2 py-4'
          }`}
        >
          <span
            className={`block font-display font-bold text-[#F5F7FA] ${
              compact ? 'text-sm' : 'text-base sm:text-lg'
            }`}
          >
            {type.label}
          </span>
          {!compact && (
            <span className="mt-1 hidden text-[11px] leading-snug text-[#9AA3AF] sm:block">
              {type.detail}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ToolsBanner() {
  return (
    <div className="border border-[#1E242E] border-l-4 border-l-[#E10600] bg-[#12161D] rounded-[8px] px-5 py-8 sm:px-8 md:py-10">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h1 className="font-display font-bold text-4xl leading-[1.1] md:text-5xl">
            Free File Tools
          </h1>
          <p className="mt-3 max-w-[520px] text-base leading-relaxed text-[#9AA3AF]">
            Convert, compress and edit — files never leave your phone.
          </p>
        </div>
        <div className="md:w-[340px]">
          <FileTypeTiles />
        </div>
      </div>
    </div>
  );
}

export function LiveScoresBanner({ matchLine }: { matchLine: string }) {
  return (
    <div className="border border-[#1E242E] border-l-4 border-l-[#E10600] bg-[#12161D] rounded-[8px] px-5 py-8 sm:px-8 md:py-10">
      <h1 className="font-display font-bold text-4xl leading-[1.1] md:text-5xl">
        Live Scores
      </h1>
      <p className="mt-3 max-w-[640px] text-base leading-relaxed text-[#9AA3AF]">
        {SCORE_LEAGUES.join(' · ')}
      </p>
      <p className="mt-5 border-t border-[#1E242E] pt-4 text-sm font-medium text-[#F5F7FA]" aria-live="polite">
        {matchLine}
      </p>
    </div>
  );
}

export function FeaturedCards() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Link
        to="/tools"
        className="group block border border-[#1E242E] border-l-4 border-l-[#E10600] bg-[#12161D] rounded-[8px] px-5 py-6 transition-colors duration-150 ease-out hover:border-[#9AA3AF] hover:border-l-[#E10600] sm:px-6"
      >
        <h3 className="font-display text-[26px] font-bold leading-[1.15] text-[#F5F7FA]">
          Free File Tools
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9AA3AF]">
          Convert, compress and edit — files never leave your phone.
        </p>
        <div className="mt-5">
          <FileTypeTiles compact />
        </div>
        <span className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F5F7FA]">
          Open the tools
          <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>

      <Link
        to="/live-scores"
        className="group block border border-[#1E242E] border-l-4 border-l-[#E10600] bg-[#12161D] rounded-[8px] px-5 py-6 transition-colors duration-150 ease-out hover:border-[#9AA3AF] hover:border-l-[#E10600] sm:px-6"
      >
        <h3 className="font-display text-[26px] font-bold leading-[1.15] text-[#F5F7FA]">
          Live Scores
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9AA3AF]">
          {SCORE_LEAGUES.join(' · ')}
        </p>
        <p className="mt-5 border-t border-[#1E242E] pt-4 text-sm text-[#9AA3AF]">
          Today&apos;s fixtures, live scores and results in Nigerian time.
        </p>
        <span className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F5F7FA]">
          See today&apos;s matches
          <ArrowRight className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>
    </div>
  );
}
