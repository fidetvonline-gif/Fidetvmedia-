import React, { useState, useEffect } from 'react';
import { SEO } from '@/components/SEO';
import { Award, Target, Heart, CheckCircle, ExternalLink } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function About() {
  const [certUrl, setCertUrl] = useState('');
  const [smedanUrl, setSmedanUrl] = useState('');

  useEffect(() => {
    fetchCertificates();
  }, []);

  const fetchCertificates = async () => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    if (!supabaseUrl || supabaseUrl.includes('placeholder')) {
      return;
    }

    const {
      data: { publicUrl: cacUrl },
    } = supabase.storage.from('event-thumbnails').getPublicUrl('cac_certificate');

    const {
      data: { publicUrl: sUrl },
    } = supabase.storage.from('event-thumbnails').getPublicUrl('smedan_certificate');

    try {
      const res = await fetch(cacUrl, { method: 'HEAD', credentials: 'include' });
      if (res.ok) setCertUrl(cacUrl + '?t=' + Date.now());
    } catch {}

    try {
      const res = await fetch(sUrl, { method: 'HEAD', credentials: 'include' });
      if (res.ok) setSmedanUrl(sUrl + '?t=' + Date.now());
    } catch {}
  };

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="About FideTV Media – Certified Broadcasting & Digital Agency"
        description="Learn about FideTV Media, a CAC and SMEDAN registered Nigerian digital broadcasting network and creative media studio in Akwa Ibom, Nigeria."
        url="/about"
      />

      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
              Uyo, Akwa Ibom, Nigeria
            </p>
            <h1 className="text-[40px] md:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.15]">
              Broadcasting and creative engineering under one roof.
            </h1>
            <p className="text-base text-[#9AA3AF] leading-[1.55]">
              FideTV Media combines live broadcast streaming, independent news publishing, and commercial software production for clients across Nigeria and the diaspora.</p><h2 className="text-[24px] font-display font-bold text-[#F5F7FA]">Ownership & Editorial Accountability</h2><p className="text-base text-[#9AA3AF] leading-[1.55]">FideTV Media is the operator and publisher of fidetv.online, based in Uyo, Akwa Ibom State, Nigeria. The business is registered with the Corporate Affairs Commission (CAC BN 3647744) and certified by SMEDAN (SUIN28515358), as shown in the registration details on this page. Editorial responsibility for this site rests with FideTV Media management and its news desk; we do not publish under invented bylines or claim team members we have not named.</p><p className="text-base text-[#9AA3AF] leading-[1.55]">Our original studio, production and client work is produced by FideTV Media. News coverage includes reporting and material from agencies and other sources, which should be attributed to its source; sponsored or promotional content must be labelled as such. Readers, sources and rights holders can reach the editorial desk at fidetvonline@gmail.com for corrections, attribution questions, and copyright or takedown requests, as set out in our <a href="/policies" className="text-[#F5F7FA] underline">Legal & Policies</a> page. General enquiries: <a href="/contact" className="text-[#F5F7FA] underline">Contact FideTV Media</a>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 bg-[#12161D] rounded-[8px] border border-[#1E242E] space-y-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#008751]" />
                  <h2 className="text-sm font-semibold text-[#F5F7FA]">CAC Registered</h2>
                </div>
                <p className="text-xs text-[#9AA3AF] leading-relaxed">
                  Corporate Affairs Commission · BN 3647744
                </p>
                {certUrl && (
                  <a
                    href={certUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#3B82F6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="p-5 bg-[#12161D] rounded-[8px] border border-[#1E242E] space-y-3">
                <div className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-[#008751]" />
                  <h2 className="text-sm font-semibold text-[#F5F7FA]">SMEDAN Certified</h2>
                </div>
                <p className="text-xs text-[#9AA3AF] leading-relaxed">
                  Enterprise Verification · SUIN28515358
                </p>
                {smedanUrl && (
                  <a
                    href={smedanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#3B82F6] hover:underline inline-flex items-center gap-1"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#1E242E]">
              <div>
                <p className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] tabular-nums">
                  9,528
                </p>
                <p className="text-xs text-[#9AA3AF] mt-1">Active Live Channels</p>
              </div>
              <div>
                <p className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] tabular-nums">
                  450+
                </p>
                <p className="text-xs text-[#9AA3AF] mt-1">Completed Productions</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-video rounded-[8px] overflow-hidden border border-[#1E242E] bg-[#12161D] relative">
              <img
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1600"
                alt="Video production studio equipment (illustrative photo)"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] leading-[1.15]">
              Operating Principles
            </h2>
            <p className="text-base text-[#9AA3AF]">
              Dependable execution across live video coverage, editorial publishing, and web delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Reliability',
                description: 'Consistent broadcast uptime, clear timelines, and redundant streaming setups.',
                icon: Award,
              },
              {
                title: 'Community Access',
                description: 'Connecting Akwa Ibom audiences and Nigerian diaspora communities worldwide.',
                icon: Heart,
              },
              {
                title: 'Technical Craft',
                description: 'Modern web performance paired with clean studio audio and multi-camera video.',
                icon: Target,
              },
            ].map((val, i) => (
              <div key={i} className="p-6 bg-[#12161D] border border-[#1E242E] rounded-[8px] space-y-4">
                <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center text-[#3B82F6]">
                  <val.icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">{val.title}</h3>
                  <p className="text-sm text-[#9AA3AF] leading-[1.55]">{val.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
