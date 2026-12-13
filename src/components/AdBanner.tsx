import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { ExternalLink, Tv, Smartphone, Calendar, Megaphone, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdBannerProps {
  placement: string;
  className?: string;
}

const placementSizing: Record<string, { minHeight: string; borderRadius: string; wrapperClass: string }> = {
  'Community Sidebar': {
    minHeight: 'min-h-[240px]',
    borderRadius: 'rounded-[8px]',
    wrapperClass: 'w-full max-w-sm mx-auto'
  },
  'Home Portfolio Bottom': {
    minHeight: 'min-h-[160px] md:min-h-[120px]',
    borderRadius: 'rounded-[8px]',
    wrapperClass: 'w-full max-w-[1200px] mx-auto'
  },
  'Home News Bottom': {
    minHeight: 'min-h-[160px] md:min-h-[120px]',
    borderRadius: 'rounded-[8px]',
    wrapperClass: 'w-full max-w-[1200px] mx-auto'
  },
  'News Page Top': {
    minHeight: 'min-h-[140px] md:min-h-[108px]',
    borderRadius: 'rounded-[8px]',
    wrapperClass: 'w-full max-w-[1200px] mx-auto'
  },
  'Admin Dashboard Top': {
    minHeight: 'min-h-[96px] md:min-h-[84px]',
    borderRadius: 'rounded-[8px]',
    wrapperClass: 'w-full max-w-[1200px]'
  }
};

const defaultSizing = {
  minHeight: 'min-h-[96px]',
  borderRadius: 'rounded-[8px]',
  wrapperClass: 'w-full'
};

export default function AdBanner({ placement, className }: AdBannerProps) {
  const [ad, setAd] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAd();
  }, [placement]);

  const fetchAd = async () => {
    try {
      const { data, error } = await supabase
        .from('ad_units')
        .select('*')
        .eq('is_active', true)
        .eq('name', placement)
        .single();

      if (!error && data) {
        setAd(data);
      } else {
        setAd(null);
      }
    } catch (err) {
      console.error('Error fetching ad:', err);
      setAd(null);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 100);
    }
  };

  const sizing = placementSizing[placement] || defaultSizing;

  return (
    <div
      className={cn(
        "relative w-full flex flex-col justify-center",
        sizing.minHeight,
        sizing.wrapperClass,
        className
      )}
    >
      {loading ? (
        <div
          id="ad-banner-loading-skeleton"
          className={cn(
            "bg-[#12161D] border border-[#1E242E] flex items-center justify-center gap-2 p-6 text-center select-none w-full h-full",
            sizing.borderRadius
          )}
        >
          <Tv className="w-4 h-4 text-[#9AA3AF]" />
          <span className="text-[12px] text-[#9AA3AF]">Loading placement...</span>
        </div>
      ) : ad ? (
        (ad.platform === 'android' || ad.platform === 'ios') && ad.ad_type !== 'native' ? (
          <div
            id={`ad-banner-db-mobile-${ad.id}`}
            className={cn(
              "bg-[#12161D] border border-[#1E242E] p-6 text-center space-y-2 flex flex-col justify-center items-center w-full h-full",
              sizing.borderRadius
            )}
          >
            <span className="inline-flex items-center gap-1.5 text-[12px] text-[#3B82F6] font-medium">
              <Smartphone className="w-3.5 h-3.5" /> Mobile Placement
            </span>
            <h4 className="text-[16px] font-semibold text-[#F5F7FA] font-display">{ad.name}</h4>
            <p className="text-[12px] text-[#9AA3AF]">Active on {ad.platform} ({ad.ad_type}).</p>
          </div>
        ) : ad.image_url ? (
          <a
            href={ad.target_url || '#'}
            target={ad.target_url ? "_blank" : "_self"}
            rel="noopener noreferrer"
            className={cn(
              "w-full h-full overflow-hidden relative group block border border-[#1E242E] hover:border-[#3B82F6] transition-colors duration-150 bg-[#12161D]",
              sizing.borderRadius
            )}
          >
            <img
              src={ad.image_url}
              alt={ad.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-end p-5">
              <div className="flex items-center gap-2 text-[#F5F7FA]">
                <span className="text-[12px] font-semibold bg-[#F5F7FA] text-[#0B0E13] px-3 py-1.5 rounded-[6px]">Visit Link</span>
                <ExternalLink className="w-4 h-4" />
              </div>
            </div>
            <div className="absolute top-3 right-3 bg-[#0B0E13]/85 px-2.5 py-1 rounded-[6px] text-[11px] font-medium text-[#9AA3AF] border border-[#1E242E]">
              Sponsored
            </div>
          </a>
        ) : (
          <div
            id={`ad-banner-db-fallback-${ad.id}`}
            className={cn(
              "w-full bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] transition-colors duration-150 flex flex-col sm:flex-row items-center justify-between p-5 sm:p-6 gap-4 h-full",
              sizing.borderRadius
            )}
          >
            <div className="flex items-center gap-4 text-left w-full sm:w-auto">
              <div className="w-11 h-11 bg-[#171D27] rounded-[6px] flex items-center justify-center border border-[#1E242E] text-[#3B82F6] shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="text-[12px] text-[#3B82F6] font-medium block">Sponsored Campaign</span>
                <p className="text-[16px] font-semibold text-[#F5F7FA] font-display truncate">{ad.name}</p>
              </div>
            </div>
            {ad.target_url && (
              <a
                href={ad.target_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white rounded-[6px] text-[14px] font-semibold transition-colors duration-150 w-full sm:w-auto text-center shrink-0"
              >
                Learn More
              </a>
            )}
          </div>
        )
      ) : (
        (() => {
          if (placement === 'Community Sidebar') {
            return (
              <div
                id="ad-banner-fallback-community"
                className={cn(
                  "bg-[#12161D] border border-[#1E242E] p-6 text-left space-y-4 flex flex-col justify-between w-full h-full",
                  sizing.borderRadius
                )}
              >
                <div className="space-y-1.5">
                  <span className="text-[12px] font-medium text-[#3B82F6]">Live Network</span>
                  <h4 className="text-[18px] font-semibold text-[#F5F7FA] font-display">FideTV Live Streams</h4>
                  <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Watch 9,528 channels and regional programming anytime.</p>
                </div>
                <Link to="/live" className="inline-flex items-center justify-center w-full min-h-[44px] bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] text-[14px] font-semibold transition-colors duration-150">
                  Watch Live
                </Link>
              </div>
            );
          }

          if (placement === 'Home Portfolio Bottom') {
            return (
              <div
                id="ad-banner-fallback-portfolio"
                className={cn(
                  "w-full bg-[#12161D] border border-[#1E242E] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 h-full",
                  sizing.borderRadius
                )}
              >
                <div className="flex items-start md:items-center gap-4 text-left">
                  <div className="w-11 h-11 bg-[#171D27] rounded-[6px] flex items-center justify-center text-[#3B82F6] border border-[#1E242E] shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 max-w-xl">
                    <span className="text-[12px] font-medium text-[#3B82F6] block">FideTV Production</span>
                    <h4 className="text-[18px] font-display font-semibold text-[#F5F7FA]">Multi-Camera Live Event Coverage</h4>
                    <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Book broadcast-grade crew and live streaming for conferences, civic events, and brand launches.</p>
                  </div>
                </div>
                <Link to="/booking" className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] rounded-[6px] transition-colors duration-150 shrink-0 w-full md:w-auto">
                  Book Coverage
                </Link>
              </div>
            );
          }

          if (placement === 'Home News Bottom') {
            return (
              <div
                id="ad-banner-fallback-homenews"
                className={cn(
                  "w-full bg-[#12161D] border border-[#1E242E] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 h-full",
                  sizing.borderRadius
                )}
              >
                <div className="flex items-start md:items-center gap-4 text-left">
                  <div className="w-11 h-11 bg-[#171D27] rounded-[6px] flex items-center justify-center text-[#3B82F6] border border-[#1E242E] shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 max-w-xl">
                    <span className="text-[12px] font-medium text-[#3B82F6] block">Web App</span>
                    <h4 className="text-[18px] font-display font-semibold text-[#F5F7FA]">Install the FideTV App</h4>
                    <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Access live TV streams and breaking news directly from your home screen.</p>
                  </div>
                </div>
                <Link to="/download" className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold text-[14px] rounded-[6px] transition-colors duration-150 shrink-0 w-full md:w-auto">
                  Install App
                </Link>
              </div>
            );
          }

          if (placement === 'News Page Top') {
            return (
              <div
                id="ad-banner-fallback-newstop"
                className={cn(
                  "w-full bg-[#12161D] border border-[#1E242E] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 h-full",
                  sizing.borderRadius
                )}
              >
                <div className="flex items-start md:items-center gap-4 text-left">
                  <div className="w-10 h-10 bg-[#171D27] rounded-[6px] flex items-center justify-center text-[#3B82F6] border border-[#1E242E] shrink-0">
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[16px] sm:text-[18px] font-display font-semibold text-[#F5F7FA]">Advertise with FideTV Media</h4>
                    <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Reach viewers across Akwa Ibom, Nigeria and our 9,528-channel broadcast platform.</p>
                  </div>
                </div>
                <Link to="/advertise" className="inline-flex items-center justify-center min-h-[44px] px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold text-[14px] rounded-[6px] transition-colors duration-150 shrink-0 w-full md:w-auto">
                  Explore Campaigns
                </Link>
              </div>
            );
          }

          if (placement === 'Admin Dashboard Top') {
            return (
              <div
                id="ad-banner-fallback-admintop"
                className={cn(
                  "w-full bg-[#12161D] border border-[#1E242E] p-5 flex items-center justify-between gap-4 h-full",
                  sizing.borderRadius
                )}
              >
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 bg-[#171D27] rounded-[6px] flex items-center justify-center border border-[#1E242E] text-[#3B82F6] shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-[14px] font-semibold text-[#F5F7FA] font-display">Administrative Console</h5>
                    <p className="text-[12px] text-[#9AA3AF]">Manage channels, news articles, and broadcast placements.</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#171D27] border border-[#008751] text-[#12805C] text-[12px] font-medium shrink-0">
                  Active
                </span>
              </div>
            );
          }

          return (
            <div
              id="ad-banner-generic-fallback"
              className={cn(
                "w-full bg-[#12161D] border border-[#1E242E] flex items-center justify-between px-6 py-4 text-left h-full",
                sizing.borderRadius
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Tv className="w-5 h-5 text-[#9AA3AF] shrink-0" />
                <div className="text-left min-w-0">
                  <span className="text-[12px] text-[#9AA3AF] block">FideTV Media Network</span>
                  <p className="text-[14px] font-semibold text-[#F5F7FA] font-display truncate">{placement}</p>
                </div>
              </div>
              <span className="text-[12px] border border-[#1E242E] px-2.5 py-1 rounded-[6px] bg-[#171D27] font-medium text-[#9AA3AF] shrink-0">
                Sponsored
              </span>
            </div>
          );
        })()
      )}
    </div>
  );
}
