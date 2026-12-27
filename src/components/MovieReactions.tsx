import { useEffect, useState } from 'react';
import type { Movie } from '@/data/movies';

const REACTIONS = [
  { key: 'love', label: '❤️ Love' },
  { key: 'fire', label: '🔥 Fire' },
  { key: 'wow', label: '😮 Wow' },
  { key: 'cry', label: '😢 Emotional' },
] as const;

interface Comment { name: string; text: string; at: number }

/** Reactions + comments. Works instantly on-device (localStorage) and syncs
 *  best-effort to /api/movie-engagement (D1 when bound). Never blocks playback. */
export default function MovieReactions({ movie }: { movie: Movie }) {
  const storeKey = `fidetv-movie-${movie.id}`;
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [mine, setMine] = useState<string>('');
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
      setCounts(saved.counts || {});
      setMine(saved.mine || '');
      setComments(saved.comments || []);
    } catch { /* fresh */ }
    fetch(`/api/movie-engagement?id=${encodeURIComponent(movie.id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.counts) setCounts((c) => ({ ...c, ...d.counts }));
        if (Array.isArray(d?.comments) && d.comments.length) setComments(d.comments);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [movie.id]);

  const persist = (next: { counts: Record<string, number>; mine: string; comments: Comment[] }) => {
    try { localStorage.setItem(storeKey, JSON.stringify(next)); } catch { /* private mode */ }
  };

  const react = (key: string) => {
    if (mine === key) return;
    const next = { ...counts };
    if (mine) next[mine] = Math.max(0, (next[mine] || 1) - 1);
    next[key] = (next[key] || 0) + 1;
    setCounts(next); setMine(key);
    persist({ counts: next, mine: key, comments });
    fetch('/api/movie-engagement', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: movie.id, type: 'reaction', reaction: key }),
    }).catch(() => {});
  };

  const comment = () => {
    const clean = text.trim().slice(0, 280);
    if (!clean) return;
    const entry = { name: name.trim().slice(0, 40) || 'FideTV fan', text: clean, at: Date.now() };
    const next = [entry, ...comments].slice(0, 50);
    setComments(next); setText('');
    persist({ counts, mine, comments: next });
    fetch('/api/movie-engagement', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: movie.id, type: 'comment', ...entry }),
    }).catch(() => {});
  };

  return (
    <section className="border border-[#1E242E] rounded-[8px] bg-[#10141B] p-5 space-y-4" aria-label="Reactions and comments">
      <h2 className="font-display font-semibold text-lg">What do you think?</h2>
      <div className="flex flex-wrap gap-2">
        {REACTIONS.map((r) => (
          <button key={r.key} type="button" onClick={() => react(r.key)} aria-pressed={mine === r.key}
            className={`min-h-[44px] px-4 rounded-full border text-sm font-semibold ${mine === r.key ? 'bg-[#E10600] border-[#E10600] text-white' : 'border-[#1E242E]'}`}>
            {r.label}{counts[r.key] ? ` · ${counts[r.key]}` : ''}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-[180px_1fr_auto] gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name (optional)" maxLength={40}
          className="min-h-[44px] px-3 bg-[#0B0E13] border border-[#1E242E] rounded-[6px] text-sm outline-none focus:border-[#3B82F6]" />
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Drop a comment…" maxLength={280}
          onKeyDown={(e) => e.key === 'Enter' && comment()}
          className="min-h-[44px] px-3 bg-[#0B0E13] border border-[#1E242E] rounded-[6px] text-sm outline-none focus:border-[#3B82F6]" />
        <button type="button" onClick={comment} className="min-h-[44px] px-5 bg-[#E10600] text-white text-sm font-semibold rounded-[6px]">Post</button>
      </div>
      {comments.length > 0 && (
        <ul className="space-y-3">
          {comments.map((c, i) => (
            <li key={`${c.at}-${i}`} className="text-sm">
              <span className="font-semibold">{c.name}</span>{' '}
              <span className="text-[#9AA3AF]">{new Date(c.at).toLocaleDateString('en-NG')}</span>
              <span className="block text-[#D7DCE3]">{c.text}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
