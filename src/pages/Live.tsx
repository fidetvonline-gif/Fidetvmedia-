import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SEO } from '@/components/SEO';
import { parseResponseJson } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import LiveChat from '@/components/LiveChat';
import { BatchChannelImport } from '@/components/BatchChannelImport';
import { Users, Share2, Tv, RefreshCw, Signal, Activity, Video, X, Upload, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { DEFAULT_CHANNELS } from '@/constants/channels';
import { mergeChannels } from '@/lib/channelUtils';
import OptimizedImage from '@/components/OptimizedImage';
import UniversalPlayer from '@/components/streaming/UniversalPlayer';
import { preloadManager } from '../lib/preloadManager';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';

const formatChannelUrl = (url: string) => {
  if (!url) return '';
  if (url.length === 11 && !url.includes('/') && !url.includes('.')) {
    return `https://www.youtube.com/watch?v=${url}`;
  }
  return url;
};

export default function Live() {
  const [dbChannels, setDbChannels] = useState<any[]>([]);
  const [activeChannelId, setActiveChannelId] = useState<string>('');
  const [failedChannelIds, setFailedChannelIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [streamNotice, setStreamNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [directStreamUrl, setDirectStreamUrl] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedChannelIdFromQuery = params.get('ch') || params.get('channel');

    const init = async () => {
      setLoading(true);
      try {
        console.log('[Live] Initializing Signal Bridge...');
        const {
          data: { session },
          error: authError,
        } = await supabase.auth.getSession();

        if (authError) {
          console.warn('[Live] Auth state check warning:', authError.message);
        }

        if (['fidetvonline@gmail.com', 'fidelissibe@gmail.com'].includes(session?.user?.email || '')) {
          console.log('[Live] Administrator session verified.');
          setIsAdmin(true);
        }

        localStorage.removeItem('fidetv_channels_cache_v3');
        localStorage.removeItem('fidetv_channels_time_v3');
        localStorage.removeItem('fidetv_channels_cache_v4');
        localStorage.removeItem('fidetv_channels_time_v4');

        let channelsToUse: any[] = [];

        try {
          const apiRes = await fetch('/api/channels?limit=10000', { cache: 'no-cache' });
          if (apiRes.ok) {
            const apiData = await parseResponseJson(apiRes);
            const list = Array.isArray(apiData) ? apiData : apiData?.channels || apiData?.data || [];
            if (Array.isArray(list) && list.length > DEFAULT_CHANNELS.length) {
              channelsToUse = list;
            }
          }
        } catch (e) {
          console.warn('[Live] /api/channels fetch warning:', e);
        }

        if (channelsToUse.length < 600) {
          try {
            const staticRes = await fetch('/data/channels.json', { cache: 'no-cache' });
            if (staticRes.ok) {
              const staticData = await parseResponseJson(staticRes);
              const list = Array.isArray(staticData) ? staticData : staticData?.channels || [];
              if (Array.isArray(list) && list.length > channelsToUse.length) {
                channelsToUse = list;
              }
            }
          } catch (e) {
            console.warn('[Live] /data/channels.json fallback warning:', e);
          }
        }

        if (channelsToUse.length < 600) {
          try {
            const localRes = await fetch('/api/channels/local?limit=10000', { cache: 'no-cache' });
            if (localRes.ok) {
              const localData = await parseResponseJson(localRes);
              if (Array.isArray(localData?.channels) && localData.channels.length > channelsToUse.length) {
                channelsToUse = localData.channels;
              }
            }
          } catch (e) {
            console.warn('[Live] /api/channels/local fallback warning:', e);
          }
        }

        if (!channelsToUse || channelsToUse.length === 0) {
          channelsToUse = DEFAULT_CHANNELS;
        }

        setDbChannels(channelsToUse);

        try {
          const uniqueDomains = new Set<string>();
          channelsToUse.slice(0, 30).forEach((c: any) => {
            if (c.url) {
              const domain = new URL(c.url).origin;
              uniqueDomains.add(domain);
            }
          });
          uniqueDomains.forEach((domain) => preloadManager.preconnect(domain));
        } catch {}

        if (channelsToUse.length > 0) {
          const randomIndex = Math.floor(Math.random() * channelsToUse.length);
          setActiveChannelId(selectedChannelIdFromQuery || (channelsToUse.find((c: any) => String(c.name || '').toLowerCase().includes('bride tv')) || channelsToUse.find((c: any) => c.country === 'NG') || channelsToUse[0]).id);
        }

        try {
          const { data: settingsData } = await supabase
            .from('site_settings')
            .select('key, value')
            .eq('key', 'direct_stream_hls_url')
            .limit(1);
          if (settingsData) {
            const direct = settingsData.find((s: any) => s.key === 'direct_stream_hls_url')?.value;
            if (direct) setDirectStreamUrl(direct);
          }
        } catch {}
      } catch (err: any) {
        console.error('[Live] Signal Initialization Failure:', err);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const allChannels = useMemo(() => {
    const base = mergeChannels(DEFAULT_CHANNELS, dbChannels);

    if (directStreamUrl) {
      base.unshift({
        id: 'pro-direct',
        name: 'Direct Studio Stream',
        category: 'Pro Member',
        thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30',
        url: formatChannelUrl(directStreamUrl),
        icon: Video,
        description: 'Direct live stream from studio feed.',
        isLive: true,
      });
    }
    return base;
  }, [dbChannels, directStreamUrl]);

  const [visibleItemsPerCategory, setVisibleItemsPerCategory] = useState<Record<string, number>>({});
  const defaultChannelIds = useMemo(() => new Set(DEFAULT_CHANNELS.map((c) => c.id)), []);

  const filteredChannelsByCategory = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    const query = searchQuery.toLowerCase();

    allChannels.forEach((c) => {
      const nameMatch = c.name.toLowerCase().includes(query);
      const catMatch = (c.category || 'Live Channels').toLowerCase().includes(query);
      const countryMatch = (c.country || '').toLowerCase().includes(query);

      if (nameMatch || catMatch || countryMatch) {
        let cat = c.category || 'Live Channels';
        if (defaultChannelIds.has(c.id)) {
          cat = 'Featured';
        }
        if (!grouped[cat]) grouped[cat] = [];
        grouped[cat].push(c);
      }
    });

    return grouped;
  }, [allChannels, searchQuery, defaultChannelIds]);

  const sortedCategoryKeys = useMemo(() => {
    const important = [
      'Featured',
      'Nigerian TV',
      'African News',
      'International News',
      'Nollywood & African Movies',
      'International Movies',
      'Sports',
      'Nigerian Music',
      'African Music',
      'Gospel Music',
      'International Music',
    ];
    return Object.keys(filteredChannelsByCategory).sort((a, b) => {
      const aIdx = important.indexOf(a);
      const bIdx = important.indexOf(b);
      if (aIdx !== -1 && bIdx !== -1) return aIdx - bIdx;
      if (aIdx !== -1) return -1;
      if (bIdx !== -1) return 1;
      return a.localeCompare(b);
    });
  }, [filteredChannelsByCategory]);

  const activeChannel = useMemo(
    () => allChannels.find((c) => c.id === activeChannelId) || allChannels.find((c) => String(c.name || '').toLowerCase().includes('bride tv')) || allChannels.find((c) => c.country === 'NG') || allChannels[0],
    [allChannels, activeChannelId]
  );

  const liveViewerEstimate = useMemo(() => {
    const seed = (activeChannel?.name || 'FideTV').length;
    return 2400 + ((seed * 317) % 3600);
  }, [activeChannel?.name]);

  useEffect(()=>{const c:any=activeChannel;const url=c?.url||c?.stream_url||c?.streamUrl;if(c&&url)window.dispatchEvent(new CustomEvent('fidetv:mini',{detail:{name:c.name,url,logo:c.logo}}));},[activeChannel]);  const handleShare = async () => {
    const handleShare = async () => {    if (navigator.share) {
      try {
        await navigator.share({ title: `Watch ${activeChannel?.name} on FideTV`, url: window.location.href });
      } catch (e) {
        console.error(e);
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
    }
  };

  const handleChannelError = async (id: string) => {
    console.log(`[Live] Channel ${id} failed. Tracking for session blacklist.`);
    setFailedChannelIds((prev) => new Set(prev).add(id));
    setStreamNotice('Stream unavailable on this source. Switching to an active channel...');

    setTimeout(() => {
      setActiveChannelId((current) => {
        if (current === id) {
          const playableChannels = allChannels.filter((c) => !failedChannelIds.has(c.id) && c.id !== id);

          if (playableChannels.length === 0) {
            console.warn('[Live] All channels in current view failed. Resetting blacklist to try again.');
            setFailedChannelIds(new Set());
            return current;
          }

          const randomIndex = Math.floor(Math.random() * playableChannels.length);
          const nextChannel = playableChannels[randomIndex];

          console.log(`[Live] Auto-skipping to ${nextChannel.name}`);
          setStreamNotice(`Switched to ${nextChannel.name}.`);
          return nextChannel.id;
        }
        return current;
      });
    }, 2000);
  };

  const [scrolledPastPlayer, setScrolledPastPlayer] = useState(false);
  const playerSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!playerSectionRef.current) return;
      const rect = playerSectionRef.current.getBoundingClientRect();
      setScrolledPastPlayer(rect.bottom < 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const visibleCategoryKeys = useMemo(
    () =>
      selectedCategory === 'All'
        ? sortedCategoryKeys
        : sortedCategoryKeys.filter((cat) => cat === selectedCategory),
    [sortedCategoryKeys, selectedCategory]
  );

  if (loading) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#0B0E13] text-[#F5F7FA]">
        <SEO
          title="Watch Live TV Online – 9,528 Nigerian & Global Channels"
          description="Watch live Nigerian TV channels and global broadcasts online across news, sports, Nollywood movies, gospel, and music on FideTV Live."
          url="/live"
          schemaType="live"
        />
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-8">
          <div className="space-y-3">
            <div className="h-3 w-36 bg-[#12161D] border border-[#1E242E] rounded-[4px]" />
            <div className="h-9 w-72 sm:w-96 bg-[#12161D] border border-[#1E242E] rounded-[6px]" />
          </div>
          <div className="w-full aspect-video bg-[#12161D] border border-[#1E242E] rounded-[8px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-[#9AA3AF]">
              <div className="w-8 h-8 border-2 border-[#1E242E] border-t-[#3B82F6] rounded-full animate-spin" />
              <span className="text-sm">Loading live broadcast directory...</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {Array(8)
              .fill(0)
              .map((_, idx) => (
                <div
                  key={idx}
                  className="bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden"
                >
                  <div className="aspect-video bg-[#171D27]" />
                  <div className="p-3.5 space-y-2">
                    <div className="h-3 w-20 bg-[#171D27] rounded-[4px]" />
                    <div className="h-4 w-40 bg-[#171D27] rounded-[4px]" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#0B0E13] text-[#F5F7FA] relative">
      <SEO
        title="Watch Live TV Online – 9,528 Nigerian & Global Channels"
        description="Watch live Nigerian TV channels and global broadcasts online across news, sports, Nollywood movies, gospel, and music on FideTV Live."
        url="/live"
        schemaType="live"
      />

      {/* Mini Player Overlay */}
      <AnimatePresence>
        {scrolledPastPlayer && activeChannel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed bottom-20 md:bottom-6 right-4 md:right-6 w-[280px] md:w-80 aspect-video z-[100] bg-[#0B0E13] rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E]"
          >
            <div className="absolute top-0 left-0 w-full px-3 py-1.5 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none">
              <p className="text-xs font-medium text-[#F5F7FA] truncate">
                {activeChannel.name}
              </p>
            </div>
            <UniversalPlayer
              channel={activeChannel}
              autoPlay={true}
              muted={false}
              className="w-full h-full"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Player Stage */}
      <section ref={playerSectionRef} className="w-full border-b border-[#1E242E] py-8 md:py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
                FideTV Live Broadcast
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 bg-[#E10600] rounded-full text-xs font-semibold text-[#F5F7FA]">
                  LIVE
                </span>
                <h1 className="text-[28px] md:text-[40px] font-display font-semibold tracking-tight text-[#F5F7FA] leading-[1.15]">
                  {activeChannel?.name}
                </h1>
              </div>
              <p className="text-xs text-[#9AA3AF]">
                {activeChannel?.category || 'General'}
                {activeChannel?.country ? ` · ${activeChannel.country}` : ''}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share active channel"
                className="min-h-[44px] min-w-[44px] px-3 inline-flex items-center justify-center gap-2 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-sm font-medium text-[#F5F7FA] transition-colors duration-150 ease-out"
              >
                <Share2 className="w-4 h-4 text-[#9AA3AF]" />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={() => setRefreshKey((prev) => prev + 1)}
                aria-label="Reload stream"
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA] transition-colors duration-150 ease-out"
              >
                <RefreshCw className="w-4 h-4 text-[#9AA3AF]" />
              </button>
            </div>
          </div>

          {streamNotice && (
            <div
              role="status"
              className="flex items-center justify-between gap-3 px-4 py-3 bg-[#12161D] border border-[#1E242E] rounded-[8px] text-xs text-[#9AA3AF]"
            >
              <span>{streamNotice}</span>
              <button
                type="button"
                onClick={() => setStreamNotice(null)}
                aria-label="Dismiss stream notice"
                className="min-h-[32px] px-2 text-[#F5F7FA] hover:text-[#3B82F6] font-medium"
              >
                Dismiss
              </button>
            </div>
          )}

          <div className="w-full rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E] bg-[#0B0E13]">
            {activeChannel ? (
              <UniversalPlayer
                key={`${activeChannel.id}-${refreshKey}`}
                channel={activeChannel}
                muted={scrolledPastPlayer}
                onError={() => {
                  handleChannelError(activeChannel.id);
                }}
              />
            ) : (
              <div className="w-full aspect-video bg-[#12161D] flex flex-col items-center justify-center gap-3 text-[#9AA3AF]">
                <Signal className="w-10 h-10" />
                <p className="text-sm font-medium">No signal selected</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Channel Telemetry Strip */}
      <section className="py-8 border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-5 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[20px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                  {liveViewerEstimate.toLocaleString()}
                </p>
                <p className="text-xs text-[#9AA3AF]">Live Viewers</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
                <Tv className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[20px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                  {allChannels.length.toLocaleString()}
                </p>
                <p className="text-xs text-[#9AA3AF]">Active Channels</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#12805C]">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[20px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                  24/7
                </p>
                <p className="text-xs text-[#9AA3AF]">Continuous Feed</p>
              </div>
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsImportModalOpen(true)}
                className="min-h-[44px] px-4 inline-flex items-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] rounded-[6px] text-sm font-semibold transition-colors duration-150 ease-out"
              >
                <Upload className="w-4 h-4" />
                <span>Manage Channels</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Channel Catalog */}
      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <SectionErrorBoundary sectionName="Live Channel Directory">
            <div className="flex flex-col gap-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF] pointer-events-none" />
              <input
                type="text"
                aria-label="Search live TV channels"
                placeholder="Search Nigerian & international channels by name, category, or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-20 rounded-[6px] bg-[#12161D] border border-[#1E242E] text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear channel search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] px-2.5 rounded-[4px] bg-[#171D27] border border-[#1E242E] text-xs font-medium text-[#9AA3AF] hover:text-[#F5F7FA]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Channel categories">
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className={cn(
                  'whitespace-nowrap min-h-[44px] px-4 rounded-[6px] border text-xs font-medium transition-colors duration-150 ease-out shrink-0',
                  selectedCategory === 'All'
                    ? 'bg-[#F5F7FA] border-[#F5F7FA] text-[#0B0E13] font-semibold'
                    : 'bg-[#12161D] border-[#1E242E] hover:border-[#3B82F6] text-[#9AA3AF] hover:text-[#F5F7FA]'
                )}
              >
                All Categories
              </button>
              {sortedCategoryKeys.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'whitespace-nowrap min-h-[44px] px-4 rounded-[6px] border text-xs font-medium transition-colors duration-150 ease-out shrink-0',
                    selectedCategory === cat
                      ? 'bg-[#F5F7FA] border-[#F5F7FA] text-[#0B0E13] font-semibold'
                      : 'bg-[#12161D] border-[#1E242E] hover:border-[#3B82F6] text-[#9AA3AF] hover:text-[#F5F7FA]'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {visibleCategoryKeys.length === 0 ? (
            <div className="p-8 bg-[#12161D] border border-[#1E242E] rounded-[8px] space-y-4">
              <Tv className="w-8 h-8 text-[#9AA3AF]" />
              <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
                No matching channels found
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                No channels matched "{searchQuery}". Clear your search or switch back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            visibleCategoryKeys.map((category) => {
              const categoryChannels = filteredChannelsByCategory[category] || [];
              const visibleLimit = visibleItemsPerCategory[category] || (selectedCategory === 'All' ? 12 : 24);
              const shownChannels = categoryChannels.slice(0, visibleLimit);
              const hasMore = categoryChannels.length > visibleLimit;

              return (
                <div
                  key={category}
                  id={`cat-${category.replace(/\s+/g, '-')}`}
                  className="flex flex-col gap-5 scroll-mt-24"
                >
                  <div className="flex items-baseline justify-between border-b border-[#1E242E] pb-3">
                    <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
                      {category}
                    </h2>
                    <span className="text-xs text-[#9AA3AF] tabular-nums">
                      {categoryChannels.length.toLocaleString()} channels
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {shownChannels.map((channel) => {
                      const isSelected = activeChannelId === channel.id;
                      return (
                        <button
                          key={channel.id}
                          type="button"
                          onClick={() => {
                            setStreamNotice(null);
                            setActiveChannelId(channel.id);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          onMouseEnter={() => {
                            if (channel.url && (channel.stream_type === 'hls' || !channel.stream_type)) {
                              preloadManager.preloadStream(channel.url);
                            }
                          }}
                          className={cn(
                            'group flex flex-col bg-[#12161D] border rounded-[8px] overflow-hidden text-left transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-[#3B82F6]',
                            isSelected
                              ? 'border-[#3B82F6]'
                              : 'border-[#1E242E] hover:border-[#3B82F6]'
                          )}
                        >
                          <div className="w-full aspect-video relative bg-[#171D27] overflow-hidden">
                            <OptimizedImage
                              src={channel.thumbnail || channel.logo}
                              fallbackText={channel.name}
                              alt={channel.name}
                              loading="lazy"
                              className="w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute top-2.5 left-2.5">
                              <span className="px-2 py-0.5 bg-[#E10600] rounded-full text-[11px] font-semibold text-[#F5F7FA]">
                                LIVE
                              </span>
                            </div>
                          </div>

                          <div className="p-3.5 space-y-1">
                            <p className="text-xs text-[#9AA3AF] truncate">
                              {channel.country || channel.category || 'Broadcast'}
                            </p>
                            <h3 className="text-[16px] font-display font-semibold text-[#F5F7FA] leading-snug line-clamp-1">
                              {channel.name}
                            </h3>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {hasMore && (
                    <div className="flex justify-start pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleItemsPerCategory((prev) => ({
                            ...prev,
                            [category]: (prev[category] || (selectedCategory === 'All' ? 12 : 24)) + 24,
                          }))
                        }
                        className="min-h-[44px] px-5 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-sm font-semibold text-[#F5F7FA] transition-colors duration-150 ease-out"
                      >
                        Load more in {category}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
          </SectionErrorBoundary>
        </div>
      </section>

      {/* Global Chat Section */}
      <section className="pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[20px] md:text-[28px] font-display font-semibold text-[#F5F7FA]">
              Live Broadcast Chat
            </h2>
            <span className="px-2.5 py-1 bg-[#12805C]/15 border border-[#12805C]/40 rounded-[6px] text-xs font-medium text-[#12805C]">
              Active Room
            </span>
          </div>
          <SectionErrorBoundary sectionName="Live Discussion">
            <div className="h-[540px] w-full bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden">
              <LiveChat eventId={`ch_${activeChannelId}`} />
            </div>
          </SectionErrorBoundary>
        </div>
      </section>

      {/* Admin Import Modal */}
      {isAdmin && isImportModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-4 sm:p-6">
          <div className="w-full max-w-4xl max-h-[90vh] bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-8 flex flex-col relative overflow-hidden text-[#F5F7FA] shadow-2xl">
            <button
              type="button"
              onClick={() => setIsImportModalOpen(false)}
              aria-label="Close channel console"
              className="absolute top-4 right-4 min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA]"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-[20px] md:text-[28px] font-display font-semibold mb-6">
              Channel Ingest Console
            </h2>
            <div className="flex-grow overflow-y-auto pr-2">
              <BatchChannelImport
                onClose={() => setIsImportModalOpen(false)}
                onImportComplete={() => {
                  setIsImportModalOpen(false);
                  window.location.reload();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
  }
}

}
