import React from 'react';
import { SEO } from '@/components/SEO';

export default function Policies() {
  const sections = [
    {
      title: "Privacy Policy",
      content: "At FideTV, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information when you use our platform. We collect data such as your username, email, and activity on the site to provide and improve our services. We do not sell your personal data to third parties."
    },
    {
      title: "Terms of Service",
      content: "By using FideTV, you agree to comply with our terms. You are responsible for any content you post or share through the platform. We reserve the right to remove any content or suspend accounts that violate our guidelines or engage in unlawful activity."
    },
    {
      title: "Broadcast & Community Standards",
      content: "FideTV operates as a broadcast network and creative media agency from Uyo, Akwa Ibom, Nigeria. Harassment, hate speech, copyright infringement, and spam are strictly prohibited across all channels and submissions." }, { title: "Cookies, Analytics & Advertising", content: "FideTV uses cookies and similar technologies to run the site, remember preferences, and understand how visitors use our pages. We use Google Analytics 4 (measurement ID G-7Y924BEQRF) to collect aggregated usage data such as pages visited, device and browser type, and approximate location; this data helps us improve FideTV and is processed by Google under its privacy policy. We may display advertising through Google AdSense; Google and its partners may use cookies to serve ads based on your prior visits to this and other websites. You can control or delete cookies in your browser settings, opt out of personalized advertising through Google Ads Settings (adssettings.google.com), and opt out of Google Analytics with the Google Analytics opt-out browser add-on. Blocking cookies may affect some site features. For questions about cookies, analytics, or advertising on FideTV, contact fidetvonline@gmail.com.""
    }
  ];

  return (
    <div className="py-12 md:py-[72px] max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Legal, Privacy Policy & Broadcast Standards"
        description="Read FideTV Media's privacy policy, terms of service, and broadcast community standards for Nigeria and global viewers."
        url="/policies"
      />
      <div className="max-w-[760px] space-y-10">
        <div className="space-y-3">
          <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
            Legal Documentation
          </span>
          <h1 className="text-[40px] sm:text-[48px] font-display font-bold text-[#F5F7FA] leading-[1.1] tracking-tight">
            Legal & Policies
          </h1>
          <p className="text-[14px] text-[#9AA3AF]">Last updated: December 13, 2026</p>
        </div>

        <div className="space-y-6">
          {sections.map((section, i) => (
            <div key={i} className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-8 space-y-3">
              <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">{section.title}</h2>
              <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
