import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SEO } from '@/components/SEO';
import { HOW_TO_CATEGORIES, HowToCategory, HowToGuide } from '@/data/howToMeta';

type LightGuide = Pick<HowToGuide, 'slug' | 'title' | 'category' | 'summary'>;
type FullGuide = HowToGuide & { relatedLight?: LightGuide[] };
function shardFor(slug: string) { let h = 0; for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0; return h % 512; }
let indexCache: LightGuide[] | null = null;
async function loadIndex(): Promise<LightGuide[]> {
  if (indexCache) return indexCache;
  const r = await fetch('/howto/index.json');
  if (!r.ok) throw new Error('index');
  const data = await r.json();
  // Compact format: { categories, guides: [slug, title, categoryIndex, summary] }
  indexCache = Array.isArray(data)
    ? data
    : data.guides.map((g: [string, string, number, string]) => ({
        slug: g[0], title: g[1], category: data.categories[g[2]], summary: g[3],
      }));
  return indexCache!;
}

// Flat editorial design: red rule, strong type, ruled rows.
// No banner cards, pills, gradients or glass (Fidelis anti-AI rule).

const ART: Record<HowToCategory, { label: string; glyph: string }> = {
  'Money & Banks': { label: '₦', glyph: 'M4 20h40M8 20V10m8 10V10m8 10V10m8 10V10m8 10V10M4 10l20-6 20 6z' },
  'Phone & Data': { label: 'SIM', glyph: 'M16 6h16v36H16zM22 36h4' },
  'School & JAMB': { label: 'A+', glyph: 'M6 16l18-8 18 8-18 8zM14 20v10c0 3 20 3 20 0V20' },
  'Government & NIN': { label: 'ID', glyph: 'M6 12h36v24H6zM14 20a4 4 0 1 0 0.01 0M10 32c2-4 10-4 12 0M28 20h10M28 27h10' },
  'Business': { label: 'CAC', glyph: 'M10 42V18l14-8 14 8v24M18 42V30h12v12' },
  'Tech & Tools': { label: 'PDF', glyph: 'M14 4h14l8 8v32H14zM28 4v8h8' },
  'Health & Safety': { label: '+', glyph: 'M24 8v32M8 24h32' },
  'Home & Utilities': { label: 'HOME', glyph: 'M8 24L24 8l16 16M14 22v18h20V22' },
  'Travel': { label: 'GO', glyph: 'M6 34L42 14l-8 20-8-8zM26 26l-6 12' },
  'Jobs & CV': { label: 'CV', glyph: 'M14 4h20v40H14zM20 16h8M20 24h8M20 32h5' },
  'Food & Cooking': { label: 'COOK', glyph: 'M10 22h28M12 22a12 10 0 0 1 24 0M24 8v4M8 34h32M14 40h20' },
};

function GuideArt({ category, title }: { category: HowToCategory; title: string }) {
  const art = ART[category];
  return (
    <svg viewBox="0 0 400 180" role="img" aria-label={title} className="block h-auto w-full bg-[#12161D]">
      <rect x="0" y="0" width="400" height="180" fill="#12161D" />
      <rect x="0" y="176" width="400" height="4" fill="#E10600" />
      <g transform="translate(56,52) scale(1.6)" fill="none" stroke="#F5F7FA" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d={art.glyph} />
      </g>
      <text x="168" y="96" fill="#F5F7FA" fontSize="34" fontWeight="800" fontFamily="inherit">{art.label}</text>
      <text x="168" y="124" fill="#9AA3AF" fontSize="15" fontFamily="inherit">{category}</text>
    </svg>
  );
}

function GuideRow({ guide }: { guide: LightGuide }) {
  return (
    <li className="border-b border-[#1E242E]">
      <Link to={`/how-to/${guide.slug}`} className="grid gap-4 py-5 sm:grid-cols-[220px_1fr] sm:items-center">
        <GuideArt category={guide.category} title={guide.title} />
        <span>
          <span className="text-[13px] font-medium text-[#9AA3AF]">{guide.category}</span>
          <span className="mt-1 block font-display text-xl font-bold leading-snug text-[#F5F7FA]">{guide.title}</span>
          <span className="mt-1 block text-sm leading-relaxed text-[#9AA3AF]">{guide.summary}</span>
        </span>
      </Link>
    </li>
  );
}

export function HowToHub() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | HowToCategory>('All');
  const [shown, setShown] = useState(30);
  const [all, setAll] = useState<LightGuide[]>(indexCache || []);
  const [loadError, setLoadError] = useState(false);
  useEffect(() => { loadIndex().then(setAll).catch(() => setLoadError(true)); }, []);
  const visible = useMemo(() => all.filter((g) =>
    (category === 'All' || g.category === category) &&
    (!query || `${g.title} ${g.summary} ${g.category}`.toLowerCase().includes(query.toLowerCase()))
  ), [query, category, all]);

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="How To Guides Nigeria, Step-by-Step Answers"
        description="Plain step-by-step guides for Nigeria: check bank balance, buy data, JAMB and WAEC results, NIN, BVN, CAC business registration and more. Checked against official sources."
        url="/how-to"
      />
      <section className="border-b border-[#1E242E] py-8 md:py-12">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <div className="h-[3px] w-10 bg-[#E10600]" aria-hidden="true" />
          <h1 className="mt-4 font-display text-4xl font-bold leading-none tracking-tight md:text-5xl">How To</h1>
          <p className="mt-3 max-w-[560px] text-base leading-relaxed text-[#9AA3AF]">
            Step-by-step answers for everyday Nigerian problems, banks, phone and data, school, NIN, business, tech, health, home, travel and jobs. Checked against official sources.
          </p>
          <label className="mt-6 block max-w-[520px]">
            <span className="sr-only">Search guides</span>
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setShown(30); }}
              placeholder="Search, try “check balance”, “JAMB”, “NIN”"
              className="w-full border border-[#1E242E] bg-[#12161D] px-3 py-3 text-base outline-none placeholder:text-[#6B7280] focus:border-[#E10600]"
            />
          </label>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Guide categories">
            {(['All', ...HOW_TO_CATEGORIES] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCategory(c); setShown(30); }}
                aria-pressed={category === c}
                className={`min-h-[44px] border-b-2 text-sm font-semibold ${category === c ? 'border-[#E10600] text-[#F5F7FA]' : 'border-transparent text-[#9AA3AF] hover:text-[#F5F7FA]'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="py-6">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          {loadError ? <p className="py-8 text-[#9AA3AF]">Guides could not load. Please refresh the page.</p> : !all.length ? <p className="py-8 text-[#9AA3AF]">Loading guides…</p> : visible.length ? (
            <><p className="text-sm text-[#9AA3AF]">{visible.length} guides</p><ul>{visible.slice(0, shown).map((g) => <GuideRow key={g.slug} guide={g} />)}</ul>{shown < visible.length ? <button type="button" onClick={() => setShown(shown + 30)} className="mt-6 min-h-[44px] border border-[#1E242E] px-5 font-semibold">Show more guides</button> : null}</>
          ) : (
            <p className="py-8 text-[#9AA3AF]">No guide matches “{query}” yet. Try “balance”, “data” or “result”.</p>
          )}
          <p className="mt-8 border-t border-[#1E242E] pt-4 text-sm text-[#9AA3AF]">
            More on FideTV: <Link className="font-semibold text-[#F5F7FA] underline" to="/tools">free file tools</Link>,{' '}
            <Link className="font-semibold text-[#F5F7FA] underline" to="/live-scores">live scores</Link>,{' '}
            <Link className="font-semibold text-[#F5F7FA] underline" to="/live">live TV</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}

export function HowToGuidePage() {
  const { slug } = useParams();
  const [guide, setGuide] = useState<FullGuide | null | undefined>(undefined);
  useEffect(() => {
    let live = true;
    setGuide(undefined);
    fetch(`/howto/shards/${shardFor(slug || '')}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('shard'))))
      .then((arr: FullGuide[]) => { if (live) setGuide(arr.find((g) => g.slug === slug) || null); })
      .catch(() => { if (live) setGuide(null); });
    return () => { live = false; };
  }, [slug]);
  if (guide === undefined) {
    return <div className="bg-[#0B0E13] px-4 py-16 text-[#F5F7FA]"><div className="mx-auto max-w-[760px]"><p className="text-[#9AA3AF]">Loading guide…</p></div></div>;
  }
  if (!guide) {
    return (
      <div className="bg-[#0B0E13] px-4 py-16 text-[#F5F7FA]">
        <div className="mx-auto max-w-[760px]">
          <h1 className="font-display text-3xl font-bold">Guide not found</h1>
          <p className="mt-3 text-[#9AA3AF]">That guide does not exist yet. <Link className="font-semibold text-[#F5F7FA] underline" to="/how-to">Browse all How To guides</Link>.</p>
        </div>
      </div>
    );
  }
  const related = guide.relatedLight || [];
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        name: guide.title,
        description: guide.summary,
        step: guide.steps.map((s, i) => ({
          '@type': 'HowToStep', position: i + 1, name: s.heading, text: s.body,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };
  return (
    <div className="bg-[#0B0E13] pb-16 text-[#F5F7FA]">
      <SEO title={guide.title} description={guide.summary} url={`/how-to/${guide.slug}`} type="article" />
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <article className="mx-auto max-w-[760px] px-4 pt-8 sm:px-6 md:pt-12">
        <p className="text-sm text-[#9AA3AF]">
          <Link to="/how-to" className="font-semibold text-[#F5F7FA] underline">How To</Link> · {guide.category}
        </p>
        <div className="mt-5 h-[3px] w-10 bg-[#E10600]" aria-hidden="true" />
        <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight">{guide.title}</h1>
        <p className="mt-3 text-base leading-relaxed text-[#9AA3AF]">{guide.summary}</p>
        <p className="mt-3 text-[13px] text-[#9AA3AF]">Steps checked {guide.checked} against the official sources linked below.</p>
        <div className="mt-6"><GuideArt category={guide.category} title={guide.title} /></div>

        <h2 className="mt-10 font-display text-2xl font-bold">Steps</h2>
        <ol className="mt-4">
          {guide.steps.map((step, i) => (
            <li key={i} className="grid grid-cols-[44px_1fr] gap-3 border-b border-[#1E242E] py-5">
              <span className="font-display text-2xl font-bold text-[#E10600]">{i + 1}</span>
              <span>
                <span className="block font-semibold">{step.heading}</span>
                <span className="mt-1 block leading-relaxed text-[#C9D1DB]">{step.body}</span>
                {(guide.images || []).filter((im) => im.step === i).map((im) => (
                  <figure key={im.src} className="mt-4">
                    <img src={im.src} alt={im.alt} loading="lazy" className="block h-auto w-full border border-[#1E242E]" />
                    <figcaption className="mt-2 text-[13px] text-[#9AA3AF]">{im.caption}</figcaption>
                  </figure>
                ))}
              </span>
            </li>
          ))}
        </ol>

        {guide.notes?.length ? (
          <>
            <h2 className="mt-10 font-display text-2xl font-bold">Good to know</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-[#C9D1DB]">
              {guide.notes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          </>
        ) : null}

        <div className="mt-10 border-l-[3px] border-[#E10600] py-1 pl-4">
          <p className="font-semibold">Stay safe</p>
          <p className="mt-1 text-sm leading-relaxed text-[#9AA3AF]">
            Never share your PIN, OTP, password or BVN with anyone, no bank, network or government office will ask for them by phone, SMS or social media.
          </p>
        </div>

        <h2 className="mt-10 font-display text-2xl font-bold">Questions</h2>
        <div className="mt-2">
          {guide.faqs.map((f, i) => (
            <div key={i} className="border-b border-[#1E242E] py-4">
              <h3 className="font-semibold">{f.q}</h3>
              <p className="mt-1 leading-relaxed text-[#C9D1DB]">{f.a}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-10 font-display text-2xl font-bold">Official sources</h2>
        <ul className="mt-3 space-y-2">
          {guide.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-[#F5F7FA] underline">{s.label}</a>
            </li>
          ))}
        </ul>

        {related.length ? (
          <>
            <h2 className="mt-10 font-display text-2xl font-bold">Related guides</h2>
            <ul>{related.map((g) => <GuideRow key={g.slug} guide={g} />)}</ul>
          </>
        ) : null}

        <p className="mt-10 border-t border-[#1E242E] pt-4 text-sm text-[#9AA3AF]">
          Also on FideTV: <Link className="font-semibold text-[#F5F7FA] underline" to="/tools">free file tools</Link>,{' '}
          <Link className="font-semibold text-[#F5F7FA] underline" to="/live-scores">live scores</Link>,{' '}
          <Link className="font-semibold text-[#F5F7FA] underline" to="/live">watch live TV</Link>.
        </p>
      </article>
    </div>
  );
}
