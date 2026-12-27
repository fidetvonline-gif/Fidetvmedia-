import { useState } from 'react';
import { Check, Link2, Share2, Users } from 'lucide-react';
import { shareLinks, watchPartyUrl, type Movie } from '@/data/movies';

const btn =
  'inline-flex min-h-[40px] items-center gap-1.5 px-3 rounded-[6px] border border-[#1E242E] text-xs font-semibold text-[#F5F7FA] hover:border-[#3B82F6]';

export default function MovieShare({ movie, compact = false }: { movie: Movie; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const links = shareLinks(movie);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };
  const native = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: movie.title, text: links.text, url: links.url }); } catch { /* dismissed */ }
    } else copy();
  };
  return (
    <div className="flex flex-wrap gap-2" aria-label={`Share ${movie.title}`}>
      <a className={`${btn} !bg-[#25D366] !text-black !border-[#25D366]`} href={links.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
      <a className={btn} href={links.facebook} target="_blank" rel="noreferrer">Facebook</a>
      <a className={btn} href={links.x} target="_blank" rel="noreferrer">X</a>
      <button type="button" className={btn} onClick={copy}>
        {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
        {copied ? 'Copied' : 'Copy link'}
      </button>
      {!compact && (
        <>
          <button type="button" className={btn} onClick={native}><Share2 className="w-3.5 h-3.5" /> Share</button>
          <a className={`${btn} !bg-[#E10600] !border-[#E10600] text-white`} href={watchPartyUrl(movie)}>
            <Users className="w-3.5 h-3.5" /> Watch Party
          </a>
        </>
      )}
    </div>
  );
}
