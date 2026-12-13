import React from 'react';
import { SEO } from '@/components/SEO';
import {
  Target,
  MessageSquare,
  Globe,
  Zap,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  Users,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PlanProps {
  name: string;
  price: string;
  duration: string;
  features: string[];
  recommended?: boolean;
  type: 'daily' | 'weekly' | 'monthly';
}

function PlanCard({ name, price, duration, features, recommended, type }: PlanProps) {
  const getWhatsAppLink = () => {
    const message = `Hello FideTV! I'm interested in the ${name} (${duration}) advertising plan. Please provide more details on how to proceed with payment.`;
    return `https://wa.me/2348124323608?text=${encodeURIComponent(message)}`;
  };

  return (
    <div
      className={cn(
        'bg-[#12161D] p-6 sm:p-8 rounded-[8px] border flex flex-col justify-between h-full transition-colors duration-150 ease-out',
        recommended ? 'border-[#3B82F6]' : 'border-[#1E242E] hover:border-[#3B82F6]'
      )}
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
            {type === 'daily' ? (
              <Zap className="w-5 h-5" />
            ) : type === 'weekly' ? (
              <Target className="w-5 h-5" />
            ) : (
              <TrendingUp className="w-5 h-5" />
            )}
          </div>
          {recommended && (
            <span className="px-2.5 py-1 rounded-[6px] bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-xs font-semibold text-[#3B82F6]">
              Recommended
            </span>
          )}
        </div>

        <div className="space-y-1">
          <h3 className="text-[20px] font-display font-semibold text-[#F5F7FA]">{name}</h3>
          <p className="text-sm text-[#9AA3AF]">{duration} campaign visibility</p>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-[28px] md:text-[40px] font-display font-bold text-[#F5F7FA] tabular-nums">
            ₦{price}
          </span>
          <span className="text-xs text-[#9AA3AF]">/ {duration.toLowerCase()}</span>
        </div>

        <ul className="space-y-3 py-6 border-t border-[#1E242E]">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#12805C] shrink-0 mt-0.5" />
              <span className="text-sm text-[#9AA3AF]">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'min-h-[44px] w-full px-5 rounded-[6px] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors duration-150',
          recommended
            ? 'bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB]'
            : 'bg-[#171D27] text-[#F5F7FA] border border-[#1E242E] hover:border-[#3B82F6]'
        )}
      >
        <span>Select Plan</span>
        <ArrowRight className="w-4 h-4" />
      </a>
    </div>
  );
}

export default function Advertise() {
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Advertise on FideTV Media"
        description="Book display banners, sponsored news dispatches, and live broadcast spots across FideTV Media."
        url="/advertise"
      />

      {/* Hero Section */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
            FideTV Commercial Desk · Enterprise &amp; Broadcast Advertising
          </p>
          <h1 className="text-[40px] md:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.15] max-w-3xl">
            Advertise across FideTV Live and News
          </h1>
          <p className="text-base text-[#9AA3AF] leading-[1.55] max-w-2xl">
            Place campaigns across our 9,528-channel broadcast hub, homepage slots, news dispatches, and WhatsApp distribution lists.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl pt-2">
            <div className="flex items-center gap-3 p-4 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <Users className="w-5 h-5 text-[#3B82F6]" />
              <div>
                <div className="text-[18px] font-display font-semibold text-[#F5F7FA] tabular-nums">8,000+</div>
                <div className="text-xs text-[#9AA3AF]">WhatsApp Contacts</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <Globe className="w-5 h-5 text-[#008751]" />
              <div>
                <div className="text-[18px] font-display font-semibold text-[#F5F7FA] tabular-nums">9,528</div>
                <div className="text-xs text-[#9AA3AF]">Broadcast Channels</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <ShieldCheck className="w-5 h-5 text-[#12805C]" />
              <div>
                <div className="text-[18px] font-display font-semibold text-[#F5F7FA]">CAC Verified</div>
                <div className="text-xs text-[#9AA3AF]">BN 3647744</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="space-y-2">
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] leading-[1.15]">
              Campaign Packages
            </h2>
            <p className="text-sm text-[#9AA3AF]">Transparent daily, weekly, and monthly media rates.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PlanCard
              name="Flash Exposure"
              price="5,000"
              duration="Daily"
              type="daily"
              features={[
                '1 WhatsApp Status Post',
                'Sidebar Banner Rotation',
                'Standard Support',
                'Impression Summary',
              ]}
            />
            <PlanCard
              name="Momentum Growth"
              price="25,000"
              duration="Weekly"
              type="weekly"
              recommended
              features={[
                'Daily WhatsApp Status Posts',
                'Homepage & News Banner Slot',
                '1 Promotional Article',
                'Priority Slot Rotation',
                'Artwork Adaptation',
              ]}
            />
            <PlanCard
              name="Network Suite"
              price="75,000"
              duration="Monthly"
              type="monthly"
              features={[
                'Continuous WhatsApp Visibility',
                'Top Banner Real Estate',
                '4 Promotional News Posts',
                'Dedicated Account Contact',
                'Video Ad Placement',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Secondary Channels & Process */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-5">
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] leading-[1.15]">
              Additional Placements
            </h2>
            <p className="text-base text-[#9AA3AF] leading-[1.55]">
              Pair display inventory with sponsored dispatches and mobile status campaigns.
            </p>

            <div className="space-y-4">
              <div className="bg-[#12161D] p-5 rounded-[8px] border border-[#1E242E] flex items-start gap-4">
                <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#F5F7FA]">WhatsApp Broadcast</h3>
                  <p className="text-sm text-[#9AA3AF]">
                    Direct distribution to over 8,000 contacts across our regional community channels.
                  </p>
                </div>
              </div>

              <div className="bg-[#12161D] p-5 rounded-[8px] border border-[#1E242E] flex items-start gap-4">
                <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-[#3B82F6]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#F5F7FA]">Sponsored Brand Articles</h3>
                  <p className="text-sm text-[#9AA3AF]">
                    Dedicated editorial feature published in the FideTV News feed with permanent archive links.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#12161D] p-6 sm:p-8 rounded-[8px] border border-[#1E242E] space-y-6">
            <div className="space-y-1">
              <h3 className="text-[20px] font-display font-semibold text-[#F5F7FA]">Launch Workflow</h3>
              <p className="text-sm text-[#9AA3AF]">Three steps from booking to active placement.</p>
            </div>

            <div className="space-y-5">
              {[
                { step: 1, title: 'Select Package', desc: 'Choose the daily, weekly, or monthly schedule for your budget.' },
                { step: 2, title: 'Send Creative Assets', desc: 'Share flyers, video clips, or article copy over WhatsApp or email.' },
                { step: 3, title: 'Publish Live', desc: 'Placements go live across approved slots within 2 hours of confirmation.' },
              ].map((item) => (
                <div key={item.step} className="flex gap-3.5">
                  <div className="w-7 h-7 rounded-[6px] bg-[#171D27] border border-[#1E242E] text-[#F5F7FA] flex items-center justify-center text-xs font-semibold shrink-0 tabular-nums">
                    {item.step}
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-sm font-semibold text-[#F5F7FA]">{item.title}</div>
                    <div className="text-sm text-[#9AA3AF]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-[#1E242E] flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-[#F5F7FA]">Book Directly via WhatsApp</div>
                <div className="text-xs text-[#9AA3AF]">Typical turnaround: 2 hours</div>
              </div>
              <a
                href="https://wa.me/2348124323608"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] inline-flex items-center gap-2 transition-colors duration-150"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise CTA */}
      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-[#12161D] rounded-[8px] p-6 sm:p-10 border border-[#1E242E] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-[28px] font-display font-semibold text-[#F5F7FA]">
                Custom enterprise sponsorships
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                Request our current rate card or discuss multi-month live broadcast sponsorships.
              </p>
            </div>
            <a
              href="https://wa.me/2348124323608?text=Hello%20FideTV!%20I%20would%20like%20to%20request%20your%20advertising%20rate%20card%20and%20media%20kit."
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] font-semibold text-sm rounded-[6px] inline-flex items-center justify-center gap-2 shrink-0 transition-colors duration-150"
            >
              <span>Request Media Kit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
