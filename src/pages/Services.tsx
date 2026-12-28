import { Link } from 'react-router-dom';
import { useRef,useState } from 'react';
// Latest trailer from FideTV Movies API (2026-12-22), oEmbed-verified embeddable.
// Previous FideTV intro ID r8u0lN4UQhU returns oEmbed 404 / unavailable.
const SHOWREEL='yW3DHx51x-o'; // THE LEGEND OF ZELDA - Official Movie Trailer (Sony Pictures Entertainment)
const WA='https://wa.me/2348124323608?text=';
const groups=[
 {icon:'🌐',title:'Websites & Software',items:[
  ['Landing Page','from ₦120,000','1 page, mobile-first, WhatsApp CTA, basic SEO'],
  ['Business Website','from ₦250,000','3–5 pages, contact/booking, Google-ready, 30-day support'],
  ['E-commerce Store','from ₦450,000','Products, payments, WhatsApp orders, training'],
  ['Custom Web App / Portal','from ₦800,000','Logins, dashboards, databases — quoted per scope'],
  ['Website Care & Hosting','from ₦30,000/mo','Updates, backups, small edits, uptime checks']]},
 {icon:'📺',title:'Livestream & Broadcast',items:[
  ['Basic Livestream','from ₦150,000/event','1 camera, HD, Facebook/YouTube, up to 3 hours'],
  ['Standard Livestream','from ₦300,000/event','2 cameras, graphics/lower-thirds, up to 5 hours'],
  ['Premium Broadcast','from ₦500,000/event','Multi-camera, full production, recording + highlights'],
  ['Church / Weekly Stream','from ₦60,000/service','Single-camera weekly service stream']]},
 {icon:'🎬',title:'Video & Content',items:[
  ['Short Video / Reel Edit','from ₦30,000','Captions, branding, vertical + horizontal versions'],
  ['Event Coverage (Photo+Video)','from ₦250,000','Highlight film + edited photos'],
  ['Commercial / Promo Video','from ₦250,000','Script support, shoot, edit, 2 revisions'],
  ['Podcast / Studio Show','from ₦100,000/episode','Record, edit, publish-ready files']]},
 {icon:'📱',title:'Social Media & Branding',items:[
  ['Social Media Management','from ₦80,000/mo','12 posts, captions, scheduling, monthly report'],
  ['Growth Social Package','from ₦150,000/mo','20 posts + reels, community replies, strategy'],
  ['Logo Design','from ₦80,000','Concepts, revisions, full file pack'],
  ['Brand Identity','from ₦250,000','Logo, colours, fonts, templates, mini guide'],
  ['Flyer / Graphics','from ₦15,000/design','Print + digital files']]}];
export default function Services(){const [muted,setMuted]=useState(true);const box=useRef<HTMLDivElement>(null);const src=`https://www.youtube-nocookie.com/embed/${SHOWREEL}?autoplay=1&mute=${muted?1:0}&playsinline=1&loop=1&playlist=${SHOWREEL}&rel=0&modestbranding=1`;return <main className="mx-auto max-w-6xl px-4 py-14 text-white">
 <p className="text-red-400 font-bold">FIDETV MEDIA STUDIO</p>
 <h1 className="text-4xl md:text-5xl font-black mt-2">We Build, Broadcast & Grow Brands Online.</h1>
 <section className="mt-8 max-w-2xl"><h2 className="font-bold mb-2">🎬 Studio Showreel</h2><div ref={box} className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-zinc-800"><iframe key={src} src={src} title="FideTV Studio Showreel" className="absolute inset-0 h-full w-full" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/><div className="absolute bottom-2 right-2 flex gap-2"><button onClick={()=>setMuted(!muted)} className="rounded-full bg-black/70 px-3 py-1 text-sm font-bold">{muted?'🔇 Unmute':'🔊 Mute'}</button><button onClick={()=>box.current?.requestFullscreen?.()} aria-label="Expand showreel" className="rounded-full bg-black/70 px-3 py-1 text-sm font-bold">⛶ Expand</button></div></div><p className="text-zinc-500 text-sm mt-2">Plays automatically muted — tap Unmute for sound, Expand for fullscreen.</p></section>
 <p className="mt-4 text-zinc-300 max-w-3xl">Real Nigerian starting prices — final quote confirmed before work starts, based on scope. 50% deposit to start, balance on delivery. Based in Akwa Ibom, serving Nigeria & diaspora clients online.</p>
 {groups.map(g=><section key={g.title} className="mt-12"><h2 className="text-2xl font-bold">{g.icon} {g.title}</h2>
 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">{g.items.map(([n,p,d])=><article key={n} className="rounded-2xl bg-zinc-900 border border-zinc-800 p-5">
 <h3 className="font-bold text-lg">{n}</h3><p className="text-red-400 font-black text-xl mt-1">{p}</p><p className="text-zinc-400 mt-2">{d}</p>
 <a className="inline-block mt-4 rounded-full bg-green-600 px-4 py-2 font-bold" href={WA+encodeURIComponent(`Hello FideTV, I want ${n} (${p}). Please send details.`)} target="_blank" rel="noreferrer">Book on WhatsApp</a></article>)}</div></section>)}
 <section className="mt-14 rounded-3xl bg-zinc-900 p-8 text-center"><h2 className="text-2xl font-black">Not sure which package?</h2><p className="text-zinc-400 mt-2">Tell us your goal and budget — we recommend honestly, no pressure.</p>
 <div className="mt-5 flex gap-3 justify-center flex-wrap"><a className="rounded-full bg-green-600 px-6 py-3 font-bold" href={WA+encodeURIComponent('Hello FideTV, I need advice on your services.')} target="_blank" rel="noreferrer">Chat on WhatsApp</a><Link className="rounded-full bg-white text-black px-6 py-3 font-bold" to="/contact">Contact form</Link></div></section>
</main>}
