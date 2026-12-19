import React from 'react';
import { SEO } from '@/components/SEO';

export default function Policies() {
  const sections = [
    {
      title: "Privacy Policy",
      content: "At FideTV, we take your privacy seriously. This policy describes how we collect, use, and protect your personal information when you use our platform. We collect data such as your username, email, and usage patterns to improve our services. We do not sell your personal data to third parties. You may contact fidetvonline@gmail.com to ask what personal data we hold about you, or to request correction or deletion of that data, subject to any legal obligation to retain it."
    },
    {
      title: "Terms of Service",
      content: "By using FideTV, you agree to comply with our terms. You are responsible for any content you post or share through the platform, and you must only share content you have the right to share. We reserve the right to remove any content or suspend accounts that violate these terms or applicable laws."
    },
    {
      title: "Broadcast & Community Standards",
      content: "FideTV operates as a broadcast network and creative media agency from Uyo, Akwa Ibom, Nigeria. Harassment, hate speech, copyright infringement, and spam are strictly prohibited across all channels and submissions."
    },
    {
      title: "Cookies, Analytics & Advertising",
      content: "FideTV uses cookies and similar technologies to operate the site, remember preferences, measure audience with Google Analytics, and, if approved, serve and measure advertising through Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on prior visits to this and other websites. You can opt out of personalised advertising through Google Ads Settings, and control or delete cookies in your browser settings. Disabling cookies may affect some features. Questions: fidetvonline@gmail.com."
    },
    {
      title: "Copyright, Trademarks & Takedown Requests",
      content: "Channel names, logos, programme titles, images, and other third-party material shown on FideTV remain the property of their respective owners, and their appearance here does not imply endorsement by those owners. If you are a rights holder and believe material on this site infringes your rights, email fidetvonline@gmail.com with the page address, a description of the material, and evidence of your rights. We will review the request and remove or disable access to material where appropriate."
    },
    {
      title: "Editorial Standards, Corrections & Sponsored Content",
      content: "FideTV publishes original reporting, studio and client work, and news material from agencies and other sources. Agency and syndicated material should be attributed to its source, and readers who spot an error can request a correction by emailing fidetvonline@gmail.com with the page address and the correction sought. Paid promotional articles, sponsored posts, and other advertising content must be clearly labelled as sponsored or promotional so readers can distinguish them from editorial content."
    },
    {
      title: "Third-Party Channels & Streams",
      content: "Some live channels and streams listed on FideTV are provided by third parties and remain subject to those providers' terms and rights. Availability, quality, and regional access may change without notice. Rights holders who want a channel listing reviewed should contact fidetvonline@gmail.com using the takedown process above."
    }
  ];

  return (
    <div className="py-12 md:py-[72px] max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Legal, Privacy Policy & Broadcast Standards"
        description="Read FideTV Media's privacy policy, terms of service, copyright and takedown process, editorial standards, and broadcast community standards for Nigeria and global viewers."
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
          <p className="text-[14px] text-[#9AA3AF]">Last updated: December 19, 2026</p>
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
