import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SEO } from '@/components/SEO';

type AppItem = { name: string; purpose: string; url: string; label: string; note?: string; internal?: boolean };
const groups: { title: string; apps: AppItem[] }[] = [
  { title: 'FideTV products', apps: [
    { name: 'FideTV', purpose: 'Live TV, news, movies and studio services.', url: '/', label: 'fidetv.online', internal: true },
    { name: 'FideTV Live', purpose: 'Watch live Nigerian and international channels.', url: '/live', label: 'fidetv.online/live', internal: true },
    { name: 'FideTV Movies', purpose: 'Browse and watch movies inside FideTV.', url: '/movies', label: 'fidetv.online/movies', internal: true },
    { name: 'FideSpace', purpose: 'Online meeting rooms with camera, microphone and chat.', url: '/fidespace', label: 'fidetv.online/fidespace', internal: true },
    { name: 'FideTV App Download', purpose: 'Download page for the FideTV Android app.', url: '/download', label: 'fidetv.online/download', internal: true, note: 'Page live; opening on a device is still being confirmed.' },
  ]},
  { title: 'Tools and platforms', apps: [
    { name: 'Attendix', purpose: 'Biometric attendance for institutions, companies and parastatals.', url: 'https://attendixv2.fidetv.online', label: 'attendixv2.fidetv.online' },
    { name: 'UKADA Ride', purpose: 'Okada and keke ride booking in Ukana, Akwa Ibom.', url: 'https://ukada.fidetv.online', label: 'ukada.fidetv.online' },
    { name: 'SpicyCircle', purpose: 'Truth-or-Dare party game for groups and couples.', url: 'https://spicycircle.fidetv.online', label: 'spicycircle.fidetv.online' },
    { name: 'FideTV WhatsApp Manager', purpose: 'Manage WhatsApp TV contacts and broadcasts.', url: 'https://whatsapp.fidetv.online', label: 'whatsapp.fidetv.online' },
    { name: 'Style Hub', purpose: 'Fashion storefront built by FideTV.', url: 'https://fashionstore.fidetv.online', label: 'fashionstore.fidetv.online' },
    { name: 'Fidelis Sibe Portfolio', purpose: 'Projects and work by Fidelis Emmanuel Sibe.', url: 'https://fidelissibe.fidetv.online', label: 'fidelissibe.fidetv.online' },
  ]},
  { title: 'Client work', apps: [
    { name: "God's Palace Evangelical Ministry Worldwide", purpose: 'Church website and ministry app built for the client.', url: 'https://godspalaceevangelicalministryworldwide.org', label: 'godspalaceevangelicalministryworldwide.org' },
  ]},
];

export default function Apps() {
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO title="Our Apps – Applications Built by FideTV" description="All live applications built by Fidelis Emmanuel Sibe and FideTV Media Studio, in one place." url="/apps" />
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <h1 className="font-display font-bold text-3xl md:text-4xl">Our Apps</h1>
          <p className="text-[#9AA3AF] mt-3 max-w-[640px] leading-relaxed">Every live application built by Fidelis Emmanuel Sibe and FideTV Media Studio, listed in one place.</p>
        </div>
      </section>
      {groups.map((group) => (
        <section key={group.title} className="py-10 border-b border-[#1E242E]">
          <div className="max-w-[900px] mx-auto px-4 sm:px-6">
            <h2 className="font-display font-semibold text-lg mb-4">{group.title}</h2>
            <ul className="divide-y divide-[#1E242E] border border-[#1E242E] rounded-lg overflow-hidden">
              {group.apps.map((app) => {
                const inner = (<>
                  <span className="min-w-0">
                    <span className="block font-medium">{app.name}</span>
                    <span className="block text-sm text-[#9AA3AF] mt-0.5">{app.purpose}</span>
                    {app.note && <span className="block text-xs text-[#9AA3AF] mt-1">{app.note}</span>}
                    <span className="block text-xs text-[#3B82F6] mt-1 break-all">{app.label}</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-[#9AA3AF]" aria-hidden="true" />
                </>);
                const cls = 'flex items-center justify-between gap-4 px-4 py-4 min-h-[44px] hover:bg-[#12161D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3B82F6] transition-colors';
                return <li key={app.name}>{app.internal
                  ? <Link to={app.url} className={cls}>{inner}</Link>
                  : <a href={app.url} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>}</li>;
              })}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
