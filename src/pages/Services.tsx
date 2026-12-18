import React, { useState, useEffect } from 'react';
import { SEO } from '@/components/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Video,
  Play,
  Camera,
  Mic,
  Radio,
  Zap,
  ArrowRight,
  CheckCircle2,
  X,
  Monitor,
  Smartphone,
  Layout,
  Cpu,
  BarChart3,
  Globe,
} from 'lucide-react';
import ReactPlayer from 'react-player';
import { supabase } from '@/lib/supabase';
import { Service } from '@/types';
import FAQ from '@/components/FAQ';
import { YouTubeVideoPlayer } from '@/components/YouTubeVideoPlayer';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

const Player = ReactPlayer as any;

const ICON_MAP: Record<string, any> = {
  Video,
  Radio,
  Camera,
  Mic,
  Zap,
  Monitor,
  Smartphone,
  Layout,
  Cpu,
  BarChart3,
  Globe,
};

export default function Services() {
  const [showShowreel, setShowShowreel] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [showreelUrl, setShowreelUrl] = useState('https://www.youtube.com/watch?v=0D-zn6YAqCY');
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchServices();
    fetchShowreel();
    checkAdmin();
  }, []);

  const fetchShowreel = async () => {
    const { data } = await supabase
      .from('site_settings')
      .select('value')
      .eq('key', 'showreel_url')
      .single();

    if (data?.value) {
      setShowreelUrl(data.value);
    }
  };

  const checkAdmin = async () => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (['fidetvonline@gmail.com', 'fidelissibe@gmail.com'].includes(session?.user?.email || '')) {
      setIsAdmin(true);
    }
  };

  const seedServices = async () => {
    if (!confirm('Import current default services?')) return;

    const defaultServices = [
      {
        title: 'Digital Engineering',
        icon: 'Monitor',
        description:
          'Custom web applications and corporate websites engineered for reliability and fast load times.',
        features: ['Responsive Web Design', 'Custom API Architecture', 'Cloud Deployment', 'Accessible Interfaces'],
        price: 'Starting at ₦1,800,000',
        order_index: 0,
      },
      {
        title: 'Mobile & Hub Platforms',
        icon: 'Smartphone',
        description:
          'Cross-platform web and mobile platforms designed for synchronized publishing and streaming.',
        features: ['iOS & Android Delivery', 'Live Feed Integration', 'Structured Navigation', 'Store Packaging'],
        price: 'Starting at ₦2,500,000',
        order_index: 1,
      },
      {
        title: 'Brand Advertising',
        icon: 'BarChart3',
        description:
          'Targeted display placements and sponsored editorial campaigns across the FideTV network.',
        features: ['Homepage Placements', 'Live Slate Spots', 'Campaign Reporting', 'Media Planning'],
        price: 'Starting at ₦1,000,000',
        order_index: 2,
      },
      {
        title: 'Commercial Production',
        icon: 'Video',
        description:
          'Multi-camera filming, documentaries, and corporate video production for events and brands.',
        features: ['4K Narrative Filming', 'Color Grading', 'Motion Graphics', 'Studio Sound Mixing'],
        price: 'Starting at ₦3,000,000',
        order_index: 3,
      },
      {
        title: 'Live Broadcast Streaming',
        icon: 'Radio',
        description:
          'Dedicated live broadcasting for weddings, conferences, churches, and civic programs.',
        features: ['Multi-Region Delivery', 'Live Viewer Chat', 'Broadcast Switching', 'On-Site Engineering'],
        price: 'Starting at ₦2,200,000',
        order_index: 4,
      },
      {
        title: 'Brand Identity Systems',
        icon: 'Layout',
        description:
          'Cohesive visual systems, digital guidelines, and broadcast packages for growing organizations.',
        features: ['Design Systems', 'Brand Guidelines', 'Digital Asset Kits', 'Market Positioning'],
        price: 'Starting at ₦1,500,000',
        order_index: 5,
      },
      {
        title: 'Studio Shows & Podcasts',
        icon: 'Mic',
        description:
          'End-to-end show setup, recording, and post-production for regular creator and corporate series.',
        features: ['Multi-Camera Setup', 'Audio Engineering', 'Guest Coordination', 'Post-Production'],
        price: 'Starting at ₦1,200,000',
        order_index: 6,
      },
      {
        title: 'Editorial & Media Strategy',
        icon: 'Globe',
        description:
          'Long-term content schedules, distribution planning, and audience growth systems.',
        features: ['Distribution Planning', 'Content Roadmaps', 'Syndication Setup', 'Audience Reporting'],
        price: 'Starting at ₦2,000,000',
        order_index: 7,
      },
    ];

    const { error } = await supabase.from('services').insert(defaultServices);
    if (error) {
      console.error('[Services seed error]', error);
      alert(getFriendlyErrorMessage(error, 'services', 'SeedServices'));
    } else {
      alert('Services seeded successfully!');
      fetchServices();
    }
  };

  const fetchServices = async () => {
    const { data } = await supabase.from('services').select('*').order('order_index');
    if (data) setServices(data);
    setLoading(false);
  };

  const fallbackServices = [
    {
      id: 'd1',
      title: 'Digital Engineering',
      icon: 'Monitor',
      description:
        'Custom web applications and corporate websites engineered for reliability and fast load times.',
      features: ['Responsive Web Design', 'Custom API Architecture', 'Cloud Deployment', 'Accessible Interfaces'],
      price: 'Starting at ₦1,800,000',
    },
    {
      id: 'd2',
      title: 'Mobile & Hub Platforms',
      icon: 'Smartphone',
      description:
        'Cross-platform web and mobile platforms designed for synchronized publishing and streaming.',
      features: ['iOS & Android Delivery', 'Live Feed Integration', 'Structured Navigation', 'Store Packaging'],
      price: 'Starting at ₦2,500,000',
    },
    {
      id: 'd3',
      title: 'Brand Advertising',
      icon: 'BarChart3',
      description:
        'Targeted display placements and sponsored editorial campaigns across the FideTV network.',
      features: ['Homepage Placements', 'Live Slate Spots', 'Campaign Reporting', 'Media Planning'],
      price: 'Starting at ₦1,000,000',
    },
    {
      id: 'd4',
      title: 'Commercial Production',
      icon: 'Video',
      description:
        'Multi-camera filming, documentaries, and corporate video production for events and brands.',
      features: ['4K Narrative Filming', 'Color Grading', 'Motion Graphics', 'Studio Sound Mixing'],
      price: 'Starting at ₦3,000,000',
    },
    {
      id: 'd5',
      title: 'Live Broadcast Streaming',
      icon: 'Radio',
      description:
        'Dedicated live broadcasting for weddings, conferences, churches, and civic programs.',
      features: ['Multi-Region Delivery', 'Live Viewer Chat', 'Broadcast Switching', 'On-Site Engineering'],
      price: 'Starting at ₦2,200,000',
    },
    {
      id: 'd6',
      title: 'Brand Identity Systems',
      icon: 'Layout',
      description:
        'Cohesive visual systems, digital guidelines, and broadcast packages for growing organizations.',
      features: ['Design Systems', 'Brand Guidelines', 'Digital Asset Kits', 'Market Positioning'],
      price: 'Starting at ₦1,500,000',
    },
    {
      id: 'd7',
      title: 'Studio Shows & Podcasts',
      icon: 'Mic',
      description:
        'End-to-end show setup, recording, and post-production for regular creator and corporate series.',
      features: ['Multi-Camera Setup', 'Audio Engineering', 'Guest Coordination', 'Post-Production'],
      price: 'Starting at ₦1,200,000',
    },
    {
      id: 'd8',
      title: 'Editorial & Media Strategy',
      icon: 'Globe',
      description:
        'Long-term content schedules, distribution planning, and audience growth systems.',
      features: ['Distribution Planning', 'Content Roadmaps', 'Syndication Setup', 'Audience Reporting'],
      price: 'Starting at ₦2,000,000',
    },
  ];

  const displayServices = services.length > 0 ? services : loading ? [] : fallbackServices;

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Video Production Nigeria, Live Streaming Akwa Ibom & Web Design"
        description="Commission commercial video production in Nigeria, live streaming services in Akwa Ibom, and responsive web design from FideTV Media."
        url="/services"
        schemaType="services"
      />

      {/* Showreel Modal */}
      <AnimatePresence>
        {showShowreel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-6"
            onClick={() => setShowShowreel(false)}
          >
            <div
              className="relative w-full max-w-5xl aspect-video bg-[#0B0E13] rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowShowreel(false)}
                aria-label="Close showreel"
                className="absolute top-3 right-3 z-50 min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA]"
              >
                <X className="w-5 h-5" />
              </button>
              {showreelUrl.includes('youtube.com') || showreelUrl.includes('youtu.be') ? (
                <YouTubeVideoPlayer videoId={showreelUrl} autoPlay={true} className="w-full h-full" />
              ) : (
                <Player url={showreelUrl} width="100%" height="100%" playing controls />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
            FideTV Creative Agency · Production &amp; Digital Studio
          </p>
          <h1 className="text-[40px] md:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.15] max-w-3xl">
            Production, live broadcasting, and web engineering.
          </h1>
          <p className="text-base text-[#9AA3AF] max-w-2xl leading-[1.55]">
            Clear scopes, dedicated technical crews, and documented project pricing for organizations across Nigeria and abroad.
          </p>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <SectionErrorBoundary sectionName="Production & Engineering Packages">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {loading ? (
              Array(4)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="bg-[#12161D] rounded-[8px] p-8 h-[340px] border border-[#1E242E]"
                  />
                ))
            ) : displayServices.length > 0 ? (
              displayServices.map((service) => {
                const Icon = ICON_MAP[service.icon || 'Video'] || Video;
                return (
                  <div
                    key={service.id}
                    className="bg-[#12161D] rounded-[8px] p-6 sm:p-8 flex flex-col justify-between border border-[#1E242E] hover:border-[#3B82F6] transition-colors duration-150 ease-out"
                  >
                    <div className="space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="w-11 h-11 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center text-[#3B82F6]">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h2 className="text-[20px] md:text-[28px] font-display font-semibold text-[#F5F7FA] leading-[1.2]">
                          {service.title}
                        </h2>
                        <p className="text-sm text-[#9AA3AF] leading-[1.55]">{service.description}</p>
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#1E242E]">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-[#F5F7FA]">
                            <CheckCircle2 className="w-4 h-4 text-[#12805C] shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#1E242E] flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                      <div>
                        <p className="text-xs text-[#9AA3AF]">Estimated rate</p>
                        <p className="text-[20px] font-display font-semibold text-[#F5F7FA] tabular-nums">
                          {service.price}
                        </p>
                      </div>
                      <Link
                        to="/booking"
                        className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] font-semibold text-sm rounded-[6px] inline-flex items-center justify-center transition-colors duration-150"
                      >
                        Book Service
                      </Link>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full p-8 bg-[#12161D] border border-[#1E242E] rounded-[8px] space-y-4">
                <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
                  Service catalog updating
                </h2>
                <p className="text-sm text-[#9AA3AF]">Direct project inquiries remain open.</p>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={seedServices}
                    className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] font-semibold text-sm rounded-[6px]"
                  >
                    Deploy Service Catalog
                  </button>
                )}
              </div>
            )}
          </div>
        </SectionErrorBoundary>
        </div>
      </section>

      {/* Production Capabilities */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[28px] md:text-[40px] font-display font-semibold text-[#F5F7FA] leading-[1.15]">
              Built for broadcast reliability
            </h2>
            <p className="text-base text-[#9AA3AF] leading-[1.55]">
              Every project pairs clean technical delivery with direct editorial and engineering oversight.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Automated Syndication', desc: 'Scheduled content pipelines across web and RSS.' },
                { title: 'Multi-Camera Coverage', desc: 'On-site switching for conferences and ceremonies.' },
                { title: 'Fast Web Builds', desc: 'Accessible interfaces tuned for mobile networks.' },
                { title: 'Measured Campaigns', desc: 'Clear impression tracking for brand sponsors.' },
              ].map((item, i) => (
                <div key={i} className="p-4 bg-[#12161D] rounded-[8px] border border-[#1E242E] space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">{item.title}</h3>
                  <p className="text-xs text-[#9AA3AF] leading-[1.5]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-video rounded-[8px] overflow-hidden border border-[#1E242E] bg-[#12161D]">
              <img
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1600"
                alt="FideTV Production Set"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 space-y-3">
                <h3 className="text-[20px] md:text-[28px] font-display font-semibold text-[#F5F7FA]">
                  Watch Studio Showreel
                </h3>
                <div>
                  <button
                    type="button"
                    onClick={() => setShowShowreel(true)}
                    className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] font-semibold text-sm rounded-[6px] inline-flex items-center gap-2 transition-colors duration-150"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Play Showreel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FAQ />
        </div>
      </section>
    </div>
  );
}
