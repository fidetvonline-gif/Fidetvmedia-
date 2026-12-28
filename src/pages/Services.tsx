import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';

// Media/broadcast showreel: "Event Production Company Showreel" by K2 Productions
// (camera crews, multi-camera live broadcast, studio production), oEmbed-verified
// embeddable 2026-12-28. Replace with FideTV's own showreel footage when available.
const SHOWREEL = 'Hvbi2KQqk1o';
const WA = 'https://wa.me/2348124323608?text=';

type Service = {
  name: string;
  price: string;
  unit?: string;
  summary: string;
  features: string[];
  timeline: string;
  featured?: boolean;
};
type Group = { id: string; index: string; title: string; intro: string; items: Service[] };

const groups: Group[] = [
  {
    id: 'web', index: '01', title: 'Websites & Software',
    intro: 'Fast, mobile-first websites and platforms built to convert visitors into customers.',
    items: [
      { name: 'Landing Page', price: '120,000', summary: 'One focused page for a product, event or campaign.', timeline: '3–5 days', features: ['Mobile-first design', 'WhatsApp call-to-action', 'Basic SEO setup', 'Contact / lead form', '1 revision round'] },
      { name: 'Business Website', price: '250,000', summary: 'A complete online presence for your company or brand.', timeline: '1–2 weeks', featured: true, features: ['3–5 pages', 'Contact & booking forms', 'Google-ready SEO structure', 'WhatsApp integration', '30-day support after launch'] },
      { name: 'E-commerce Store', price: '450,000', summary: 'Sell products online with payments and WhatsApp orders.', timeline: '2–3 weeks', features: ['Product catalogue', 'Online payments', 'WhatsApp ordering', 'Order notifications', 'Store training session'] },
      { name: 'Custom Web App / Portal', price: '800,000', summary: 'Logins, dashboards and databases — scoped to your workflow.', timeline: 'Quoted per scope', features: ['User accounts & roles', 'Admin dashboard', 'Database design', 'API integrations', 'Testing & deployment'] },
      { name: 'Website Care & Hosting', price: '30,000', unit: '/month', summary: 'We keep your site updated, backed up and online.', timeline: 'Monthly plan', features: ['Updates & backups', 'Small content edits', 'Uptime checks', 'Security monitoring', 'Priority support'] },
    ],
  },
  {
    id: 'broadcast', index: '02', title: 'Livestream & Broadcast',
    intro: 'Professional live production for events, churches and brands — in Akwa Ibom and beyond.',
    items: [
      { name: 'Basic Livestream', price: '150,000', unit: '/event', summary: 'Clean single-camera HD stream for smaller events.', timeline: 'Up to 3 hours', features: ['1 camera, HD quality', 'Facebook / YouTube streaming', 'Clean audio feed', 'Stream title & description'] },
      { name: 'Standard Livestream', price: '300,000', unit: '/event', summary: 'Two cameras with graphics for a polished broadcast feel.', timeline: 'Up to 5 hours', featured: true, features: ['2 cameras, live switching', 'Graphics & lower-thirds', 'Facebook / YouTube streaming', 'Recording of the stream'] },
      { name: 'Premium Broadcast', price: '500,000', unit: '/event', summary: 'Full multi-camera production for major events.', timeline: 'Full event', features: ['Multi-camera production', 'Full graphics package', 'Recording + highlight edit', 'Dedicated production crew'] },
      { name: 'Church / Weekly Stream', price: '60,000', unit: '/service', summary: 'Reliable weekly service streaming, week after week.', timeline: 'Weekly', features: ['Single-camera setup', 'YouTube / Facebook live', 'Consistent weekly schedule', 'Monthly performance check'] },
    ],
  },
  {
    id: 'video', index: '03', title: 'Video & Content',
    intro: 'Video that holds attention — edited, captioned and ready for every platform.',
    items: [
      { name: 'Short Video / Reel Edit', price: '30,000', summary: 'Scroll-stopping short-form edits with captions.', timeline: '2–3 days', features: ['Captions & subtitles', 'Brand styling', 'Vertical + horizontal versions', 'Hook-first pacing'] },
      { name: 'Event Coverage', price: '250,000', summary: 'Photo and video coverage with a highlight film.', timeline: 'Delivery in 1 week', featured: true, features: ['Highlight film', 'Edited photo set', 'Same-week delivery', 'Social-ready clips'] },
      { name: 'Commercial / Promo Video', price: '250,000', summary: 'A promo that sells — from script support to final edit.', timeline: '1–2 weeks', features: ['Script support', 'Shoot & edit', '2 revision rounds', 'Platform-ready exports'] },
      { name: 'Podcast / Studio Show', price: '100,000', unit: '/episode', summary: 'Record, edit and publish a professional show.', timeline: 'Per episode', features: ['Studio recording', 'Full edit & cleanup', 'Publish-ready files', 'Short clips for socials'] },
    ],
  },
  {
    id: 'social', index: '04', title: 'Social Media & Branding',
    intro: 'Consistent content and a brand identity people remember.',
    items: [
      { name: 'Social Media Management', price: '80,000', unit: '/month', summary: 'Steady, professional posting without the stress.', timeline: 'Monthly plan', features: ['12 posts monthly', 'Captions & scheduling', 'Monthly performance report', 'Content calendar'] },
      { name: 'Growth Social Package', price: '150,000', unit: '/month', summary: 'More content, reels and active community management.', timeline: 'Monthly plan', featured: true, features: ['20 posts + reels', 'Community replies', 'Growth strategy', 'Monthly performance report'] },
      { name: 'Logo Design', price: '80,000', summary: 'A clean, memorable mark for your brand.', timeline: '5–7 days', features: ['Multiple concepts', 'Revision rounds', 'Full file pack (print + digital)', 'Colour & mono versions'] },
      { name: 'Brand Identity', price: '250,000', summary: 'Logo, colours, fonts and templates — a complete system.', timeline: '2 weeks', features: ['Logo suite', 'Colour & font system', 'Social templates', 'Mini brand guide'] },
      { name: 'Flyer / Graphics', price: '15,000', unit: '/design', summary: 'Sharp designs for print and digital.', timeline: '1–2 days', features: ['Print + digital files', 'On-brand layout', 'Fast turnaround'] },
    ],
  },
];

export default function Services() {
  const [muted, setMuted] = useState(true);
  const [open, setOpen] = useState<string | null>('Business Website');
  const box = useRef<HTMLDivElement>(null);
  const src = `https://www.youtube-nocookie.com/embed/${SHOWREEL}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&loop=1&playlist=${SHOWREEL}&rel=0&modestbranding=1`;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-16 text-white sm:px-8 md:py-24">
      {/* Header + showreel */}
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-red-500">FideTV Media Studio — Services</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            We Build, Broadcast<br />&amp; Grow Brands Online.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-zinc-400">
            Transparent starting prices in naira. Your final quote is confirmed before work
            begins — 50% deposit to start, balance on delivery. Based in Akwa Ibom,
            serving clients across Nigeria and the diaspora.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pricing" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200">View pricing</a>
            <a href={WA + encodeURIComponent('Hello FideTV, I need advice on your services.')} target="_blank" rel="noreferrer"
               className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-white/50">Talk to us</a>
          </div>
        </div>
        <div>
          <div ref={box} className="relative aspect-video overflow-hidden rounded-2xl bg-black ring-1 ring-white/10">
            <iframe key={src} src={src} title="FideTV Studio Showreel" className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button onClick={() => setMuted(!muted)}
                className="rounded-full bg-black/70 px-4 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black/90">
                {muted ? 'Unmute' : 'Mute'}
              </button>
              <button onClick={() => box.current?.requestFullscreen?.()} aria-label="Expand showreel"
                className="rounded-full bg-black/70 px-4 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-black/90">
                Expand
              </button>
            </div>
          </div>
          <p className="mt-3 text-xs tracking-wide text-zinc-500">Media &amp; broadcast production — plays automatically, muted. Unmute for sound, Expand for fullscreen.</p>
        </div>
      </div>

      {/* Category navigation */}
      <nav className="mt-20 flex flex-wrap gap-x-8 gap-y-3 border-y border-white/10 py-5">
        {groups.map(g => (
          <a key={g.id} href={`#${g.id}`} className="text-sm text-zinc-400 transition hover:text-white">
            <span className="mr-2 text-xs text-red-500">{g.index}</span>{g.title}
          </a>
        ))}
      </nav>

      {/* Pricing */}
      <div id="pricing" className="scroll-mt-24">
        {groups.map(g => (
          <section key={g.id} id={g.id} className="scroll-mt-24 pt-16">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                <span className="mr-3 align-middle text-sm font-medium text-red-500">{g.index}</span>{g.title}
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-500">{g.intro}</p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map(item => {
                const isOpen = open === item.name;
                return (
                  <article key={item.name}
                    className={`group flex flex-col rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                      item.featured
                        ? 'border-red-500/40 bg-white/[0.04] shadow-[0_20px_60px_-30px_rgba(239,68,68,0.45)]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'}`}>
                    {item.featured && (
                      <span className="mb-4 w-fit rounded-full bg-red-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                        Most popular
                      </span>
                    )}
                    <h3 className="text-lg font-semibold tracking-tight">{item.name}</h3>
                    <p className="mt-2 min-h-[3rem] text-sm leading-relaxed text-zinc-400">{item.summary}</p>

                    <p className="mt-5 flex items-baseline gap-1.5">
                      <span className="text-xs uppercase tracking-wider text-zinc-500">from</span>
                      <span className="text-3xl font-semibold tracking-tight">₦{item.price}</span>
                      {item.unit && <span className="text-sm text-zinc-500">{item.unit}</span>}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{item.timeline}</p>

                    <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                      <div className="overflow-hidden">
                        <ul className="space-y-2.5 border-t border-white/10 pt-5">
                          {item.features.map(f => (
                            <li key={f} className="flex gap-3 text-sm text-zinc-300">
                              <span aria-hidden className="mt-[9px] h-px w-3 shrink-0 bg-red-500" />{f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                      <button onClick={() => setOpen(isOpen ? null : item.name)} aria-expanded={isOpen}
                        className="text-sm font-medium text-zinc-300 underline-offset-4 transition hover:text-white hover:underline">
                        {isOpen ? 'Hide details' : 'View details'}
                        <span aria-hidden className={`ml-1.5 inline-block transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
                      </button>
                      <a href={WA + encodeURIComponent(`Hello FideTV, I want ${item.name} (from ₦${item.price}${item.unit ?? ''}). Please send details.`)}
                         target="_blank" rel="noreferrer"
                         className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                           item.featured ? 'bg-red-500 text-white hover:bg-red-400' : 'bg-white text-black hover:bg-zinc-200'}`}>
                        Book
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Closing CTA */}
      <section className="mt-24 rounded-3xl border border-white/10 bg-white/[0.02] px-6 py-14 text-center">
        <h2 className="text-3xl font-semibold tracking-tight">Not sure which package fits?</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
          Tell us your goal and budget. We will recommend honestly — no pressure, no inflated quote.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WA + encodeURIComponent('Hello FideTV, I need advice on your services.')} target="_blank" rel="noreferrer"
             className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition hover:bg-zinc-200">Chat on WhatsApp</a>
          <Link to="/contact" className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold transition hover:border-white/50">Contact form</Link>
        </div>
        <p className="mt-8 text-xs text-zinc-600">All prices are starting prices in Nigerian naira. Final quote confirmed in writing before work begins.</p>
      </section>
    </main>
  );
}
