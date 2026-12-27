import React from 'react';
import { SEO } from '@/components/SEO';
import { Phone, Mail, MapPin, MessageCircle, Send, ArrowUpRight } from 'lucide-react';
import SupportWidget from '@/components/SupportWidget';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get('name') || ''); const email = String(fd.get('email') || '');
    const type = String(fd.get('type') || 'General'); const brief = String(fd.get('brief') || '');
    const subject = encodeURIComponent(`FideTV inquiry: ${type} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInquiry: ${type}\n\n${brief}`);
    window.location.href = `mailto:fidetvonline@gmail.com?subject=${subject}&body=${body}`;
  };

  const contactInfo = [
    { label: 'General Email', value: 'fidetvonline@gmail.com', icon: Mail, action: 'mailto:fidetvonline@gmail.com' },
    { label: 'Support Email', value: 'fidetvmedia@gmail.com', icon: Mail, action: 'mailto:fidetvmedia@gmail.com' },
    { label: 'WhatsApp', value: '08124323608', icon: MessageCircle, action: 'https://wa.me/2348124323608' },
    { label: 'Phone', value: '08124323608', icon: Phone, action: 'tel:08124323608' },
  ];

  const networkChannels = [
    {
      name: 'Official YouTube Channel',
      platform: 'YouTube',
      url: 'https://youtube.com/@fidetvmedia?si=JkdixDjpkGPah9ay',
    },
    {
      name: 'Official Facebook Group',
      platform: 'Facebook',
      url: 'https://facebook.com/groups/958459511868313/',
    },
    {
      name: 'Buy and Sell Forum',
      platform: 'Facebook',
      url: 'https://facebook.com/groups/2465411650373677/',
    },
    {
      name: 'Earn with FIDE TV',
      platform: 'Facebook',
      url: 'https://facebook.com/groups/245037673094842/',
    },
    {
      name: 'WhatsApp Channel',
      platform: 'WhatsApp',
      url: 'https://whatsapp.com/channel/0029Vae55YE1XquWMXqb1u1a',
    },
    {
      name: 'WhatsApp Group',
      platform: 'WhatsApp',
      url: 'https://chat.whatsapp.com/F9R8jKYTJD7LOX2rB0sAgT',
    },
  ];

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Contact Us – FideTV Studio & Broadcast Desk"
        description="Contact FideTV Media in Akwa Ibom, Nigeria for broadcast bookings, video production, advertising, and support."
        url="/contact"
      />

      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
                Production &amp; Broadcast Inquiries
              </p>
              <h1 className="text-[40px] md:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.15]">
                Contact the Studio
              </h1>
              <p className="text-base text-[#9AA3AF] leading-[1.55] max-w-lg">
                Reach our production, engineering, and commercial teams directly for event broadcasts, web projects, or sponsorship bookings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, i) => (
                <a
                  key={i}
                  href={info.action}
                  className="p-5 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] flex items-start justify-between gap-3 transition-colors duration-150"
                >
                  <div className="space-y-3">
                    <div className="w-9 h-9 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
                      <info.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9AA3AF]">{info.label}</p>
                      <p className="text-sm font-semibold text-[#F5F7FA] mt-0.5 break-all">{info.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#9AA3AF] shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#12161D] rounded-[8px] p-6 sm:p-8 border border-[#1E242E]">
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#F5F7FA]">Full Name</label>
                  <input
                    name="name" required
                    type="text"
                    placeholder="Your name"
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#F5F7FA]">Email Address</label>
                  <input
                    name="email" required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#F5F7FA]">Inquiry Type</label>
                  <select name="type" className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 text-sm text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6]">
                    <option>Strategic Partnership</option>
                    <option>Web & App Development</option>
                    <option>Video Production</option>
                    <option>Live Event Broadcasting</option>
                    <option>Advertising & Sponsorships</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-[#F5F7FA]">Project Brief</label>
                  <textarea
                    name="brief" required
                    placeholder="Tell us about your event, schedule, or project goals..."
                    className="w-full bg-[#171D27] border border-[#1E242E] rounded-[6px] p-4 text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] min-h-[140px] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] font-semibold text-sm rounded-[6px] inline-flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Network Channels */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA]">
              Official Channels
            </h2>
            <p className="text-sm text-[#9AA3AF]">Follow FideTV broadcasts and community updates across our verified accounts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {networkChannels.map((channel, i) => (
              <a
                key={i}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] flex items-center justify-between gap-4 transition-colors duration-150"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#3B82F6] font-medium">{channel.platform}</p>
                  <h3 className="text-base font-display font-semibold text-[#F5F7FA]">{channel.name}</h3>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#9AA3AF] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Headquarters */}
      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="p-6 sm:p-10 bg-[#12161D] rounded-[8px] border border-[#1E242E] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#008751] shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
                  Akwa Ibom Headquarters
                </h2>
                <p className="text-sm text-[#9AA3AF]">
                  Uyo, Akwa Ibom, Nigeria · Serving nationwide broadcasts and international clients.
                </p>
              </div>
            </div>
            <span className="px-3 py-1.5 rounded-[6px] bg-[#008751]/15 border border-[#008751]/40 text-xs font-semibold text-[#008751] shrink-0">
              Uyo, Akwa Ibom
            </span>
          </div>
        </div>
      </section>

      <SupportWidget />
    </div>
  );
}
