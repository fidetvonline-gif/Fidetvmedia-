import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Play,
  ArrowRight,
  Video,
  Shield,
  X,
  Monitor,
  BarChart3,
  Radio,
  Award,
  Tv,
  ExternalLink,
} from 'lucide-react';
import { format } from 'date-fns';
import { SEO } from '@/components/SEO';
import { parseResponseJson } from '@/lib/api';
import { getHighQualityImage } from '@/lib/utils';
import { getClientContentImage } from '@/lib/imageValidator';
import { supabase } from '@/lib/supabase';
import { PortfolioItem, News } from '@/types';
import OptimizedImage from '@/components/OptimizedImage';
import { DEFAULT_CHANNELS } from '@/constants/channels';
import UniversalPlayer from '@/components/streaming/UniversalPlayer';
import { YouTubeVideoPlayer } from '@/components/YouTubeVideoPlayer';
import { newsSyncService } from '@/services/newsSyncService';
import AUTO_BLOGS from '@/data/auto_blogs.json';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';
import FideTVFacebookLive from '@/components/FideTVFacebookLive';
import { TESTIMONIALS } from '@/data/testimonials';

function formatNewsDateTime(dateValue?: string): string {
  if (!dateValue) return 'Recent';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return format(parsed, 'MMM d, yyyy · HH:mm');
}


/* ------------------------------------------------------------------ */
/* Site-settings images (hero + advertise promo) — no-flash loading    */
/*                                                                     */
/* Flash cause: heroImageUrl started as '' so the first render showed */
/* the hardcoded default Unsplash picture; when the async Supabase    */
/* site_settings fetch resolved, setHeroImageUrl swapped in the real  */
/* hero — a visible default -> real image flash on every load.        */
/*                                                                     */
/* Fix: never render a placeholder/default that will be swapped.      */
/*  - The last known URL is cached in localStorage and read           */
/*    synchronously on first render, so repeat visits paint the real  */
/*    image immediately (index.html preloads that same cached URL).   */
/*  - First visit (no cache): the frame stays on its dark background  */
/*    until settings resolve, then the real image blur-ups in.        */
/*  - A changed URL is preloaded/decoded off-screen first and only    */
/*    swapped in once ready; the default is shown only when settings  */
/*    confirm there is no custom image (or time out, after which a    */
/*    late response only updates the cache — never a visible swap).   */
/* ------------------------------------------------------------------ */
const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=1200';
// Black Nigerian professionals with a laptop (Pexels 30678212) — replaces the
// previous default stock photo of two white men at laptops.
const DEFAULT_ADVERTISE_IMAGE =
  'https://images.pexels.com/photos/30678212/pexels-photo-30678212.jpeg?auto=compress&cs=tinysrgb&w=1200';
const HERO_IMAGE_CACHE_KEY = 'fidetv:hero_image_url';
const ADVERTISE_IMAGE_CACHE_KEY = 'fidetv:advertise_promo_image_url';

function readCachedImage(key: string): string {
  try {
    return window.localStorage.getItem(key) || '';
  } catch {
    return '';
  }
}

function cacheImage(key: string, url: string) {
  try {
    if (url) window.localStorage.setItem(key, url);
  } catch {
    /* storage unavailable (private mode etc.) — image still displays */
  }
}

/** Preload + decode off-screen so a swap never paints a half-loaded image. */
function preloadImage(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = 'high';
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(true)).catch(() => resolve(true));
      } else {
        resolve(true);
      }
    };
    img.onerror = () => resolve(false);
    img.src = url;
  });
}

export default function Home() {
  const [certUrl, setCertUrl] = useState('');
  const [smedanUrl, setSmedanUrl] = useState('');
  const [playingVideo, setPlayingVideo] = useState<PortfolioItem | null>(null);
  const [featuredPortfolio, setFeaturedPortfolio] = useState<PortfolioItem[]>([]);
  const [latestNews, setLatestNews] = useState<News[]>(() => {
    const cached = newsSyncService.getNews();
    if (cached && cached.length > 0) return cached.slice(0, 3);
    return (AUTO_BLOGS as any[]).slice(0, 3);
  });
  const [displayedChannels, setDisplayedChannels] = useState<any[]>([]);
  const [displayedVideos, setDisplayedVideos] = useState<PortfolioItem[]>([]);

  // Synchronous cache read: first paint is already the real image (repeat
  // visits) or an empty dark frame (first visit) — never the default picture.
  const [heroImageUrl, setHeroImageUrl] = useState<string>(() =>
    readCachedImage(HERO_IMAGE_CACHE_KEY)
  );
  const [advertisePromoImageUrl, setAdvertisePromoImageUrl] = useState<string>(() =>
    readCachedImage(ADVERTISE_IMAGE_CACHE_KEY)
  );
  const [heroImageLoaded, setHeroImageLoaded] = useState(false);
  const [advertiseImageLoaded, setAdvertiseImageLoaded] = useState(false);
  const heroDisplayedRef = useRef(heroImageUrl);
  const advertiseDisplayedRef = useRef(advertisePromoImageUrl);
  const [channels, setChannels] = useState<any[]>([]);
  const [loadingChannels, setLoadingChannels] = useState(true);
  const [loadingPortfolio, setLoadingPortfolio] = useState(true);

  useEffect(() => {
    if (channels.length > 0) {
      const rotate = () => {
        const shuffled = [...channels].sort(() => 0.5 - Math.random());
        setDisplayedChannels(shuffled.slice(0, 3));
      };
      rotate();
      const interval = setInterval(rotate, 120000);
      return () => clearInterval(interval);
    }
  }, [channels]);

  useEffect(() => {
    if (featuredPortfolio.length > 0) {
      const rotate = () => {
        const shuffled = [...featuredPortfolio].sort(() => 0.5 - Math.random());
        setDisplayedVideos(shuffled.slice(0, 3));
      };
      rotate();
      const interval = setInterval(rotate, 120000);
      return () => clearInterval(interval);
    }
  }, [featuredPortfolio]);

  useEffect(() => {
    fetchCertificates();
    fetchFeaturedPortfolio();
    fetchLatestNews();
    fetchSiteSettings();
    fetchTvChannels();

    newsSyncService.init();
    const unsubNews = newsSyncService.subscribe((updatedNews) => {
      if (updatedNews && updatedNews.length > 0) {
        setLatestNews(updatedNews.slice(0, 3));
      }
    });

    return () => {
      unsubNews();
    };
  }, []);

  const fetchTvChannels = async () => {
    try {
      setLoadingChannels(true);
      let list: any[] = [];
      try {
        const res = await fetch('/api/channels?limit=24');
        if (res.ok) {
          const payload = await parseResponseJson(res);
          const candidate = Array.isArray(payload) ? payload : payload?.channels || [];
          if (Array.isArray(candidate) && candidate.length > 0) {
            list = candidate;
          }
        }
      } catch {}

      if (list.length === 0) {
        try {
          const staticRes = await fetch('/data/channels.json');
          if (staticRes.ok) {
            const payload = await parseResponseJson(staticRes);
            const candidate = Array.isArray(payload) ? payload : payload?.channels || [];
            if (Array.isArray(candidate) && candidate.length > 0) {
              list = candidate.slice(0, 24);
            }
          }
        } catch {}
      }

      if (list.length > 0) {
        const mappedChannels = list.map((ch: any) => ({
          id: ch.id,
          name: ch.name,
          category: ch.category || 'Broadcast',
          thumbnail: ch.thumbnail || ch.logo || '',
          url: ch.url,
          icon: Tv,
          isLive: ch.is_active ?? true,
        }));
        setChannels(mappedChannels);
        return;
      }
      setChannels(DEFAULT_CHANNELS);
    } catch (err) {
      console.error('Error fetching tv channels:', err);
      setChannels(DEFAULT_CHANNELS);
    } finally {
      setLoadingChannels(false);
    }
  };

  const fetchSiteSettings = async () => {
    // Apply one settings image without ever flashing a placeholder:
    // same URL as displayed -> nothing; new URL -> preload, then swap;
    // no custom URL -> default only if nothing is displayed yet.
    const applyImage = async (
      customUrl: string | undefined,
      fallbackUrl: string,
      cacheKey: string,
      displayedRef: { current: string },
      setUrl: (url: string) => void,
      setLoaded: (loaded: boolean) => void,
      allowVisibleSwap: boolean
    ) => {
      if (customUrl) {
        cacheImage(cacheKey, customUrl);
        if (customUrl === displayedRef.current) return;
        if (!allowVisibleSwap) return; // late response: cache only, no flash
        const ready = await preloadImage(customUrl);
        if (!ready && displayedRef.current) return; // keep current image
        displayedRef.current = customUrl;
        setLoaded(ready);
        setUrl(customUrl);
      } else if (!displayedRef.current) {
        displayedRef.current = fallbackUrl;
        setLoaded(false);
        setUrl(fallbackUrl);
      }
    };

    // If settings hang, show the default after 6s rather than an empty frame
    // forever — and treat any later response as cache-only so the picture
    // the visitor is already looking at never swaps under them.
    let timedOut = false;
    const timer = window.setTimeout(() => {
      timedOut = true;
      if (!heroDisplayedRef.current) {
        heroDisplayedRef.current = DEFAULT_HERO_IMAGE;
        setHeroImageLoaded(false);
        setHeroImageUrl(DEFAULT_HERO_IMAGE);
      }
      if (!advertiseDisplayedRef.current) {
        advertiseDisplayedRef.current = DEFAULT_ADVERTISE_IMAGE;
        setAdvertiseImageLoaded(false);
        setAdvertisePromoImageUrl(DEFAULT_ADVERTISE_IMAGE);
      }
    }, 6000);

    try {
      const { data, error } = await supabase.from('site_settings').select('key, value').limit(50);
      window.clearTimeout(timer);
      if (!error && data) {
        const settings = data.reduce((acc: any, curr: any) => {
          acc[curr.key] = curr.value;
          return acc;
        }, {});
        await Promise.all([
          applyImage(
            settings.hero_image_url,
            DEFAULT_HERO_IMAGE,
            HERO_IMAGE_CACHE_KEY,
            heroDisplayedRef,
            setHeroImageUrl,
            setHeroImageLoaded,
            !timedOut
          ),
          applyImage(
            settings.advertise_promo_image_url,
            DEFAULT_ADVERTISE_IMAGE,
            ADVERTISE_IMAGE_CACHE_KEY,
            advertiseDisplayedRef,
            setAdvertisePromoImageUrl,
            setAdvertiseImageLoaded,
            !timedOut
          ),
        ]);
      } else if (!heroDisplayedRef.current) {
        // Settings unavailable and nothing cached: default is the final image.
        heroDisplayedRef.current = DEFAULT_HERO_IMAGE;
        setHeroImageUrl(DEFAULT_HERO_IMAGE);
      }
    } catch (err) {
      window.clearTimeout(timer);
      console.error('Error fetching site settings', err);
      if (!heroDisplayedRef.current) {
        heroDisplayedRef.current = DEFAULT_HERO_IMAGE;
        setHeroImageUrl(DEFAULT_HERO_IMAGE);
      }
    }
  };

  const fetchLatestNews = async () => {
    try {
      const liveItems = await newsSyncService.refreshNews();
      if (liveItems && liveItems.length > 0) {
        setLatestNews(liveItems.slice(0, 3));
        return;
      }
      const response = await fetch('/api/news?limit=3');
      const data = await parseResponseJson(response);
      if (Array.isArray(data) && data.length > 0) {
        setLatestNews(
          data.slice(0, 3).map((item: any) => ({
            id: item.id || `news-${Math.random().toString(36).substring(2, 7)}`,
            slug: item.slug || item.id,
            title: item.title,
            excerpt: item.excerpt || item.description,
            description: item.description || item.excerpt,
            content: '',
            category: item.category || 'Editorial',
            image_url:
              item.image_url ||
              item.urlToImage ||
              'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800',
            created_at: item.created_at || item.publishedAt || new Date().toISOString(),
            profiles: item.profiles || { username: 'FideTV News Desk' },
          })) as News[]
        );
      }
    } catch (err) {
      console.warn('News fetch notice:', err);
    }
  };

  const fetchFeaturedPortfolio = async () => {
    try {
      setLoadingPortfolio(true);

      let ytVideos: any[] = [];
      try {
        const ytResponse = await fetch('/api/youtube/content', { cache: 'no-store' });
        ytVideos = await parseResponseJson(ytResponse);
        if (!Array.isArray(ytVideos)) ytVideos = [];
      } catch (err) {
        console.error('Error fetching YouTube content:', err);
      }

      const { data: portfolioData } = await supabase
        .from('portfolio_items')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(24);

      const map = new Map<string, PortfolioItem>();

      ytVideos.forEach((yt: any) => {
        const id = yt.youtube_id || yt.id;
        if (id) {
          map.set(id, {
            id,
            title: yt.title,
            category: yt.category || 'Broadcast',
            image_url: yt.image || yt.image_url,
            video_url: yt.stream_url || yt.video_url,
            youtube_id: id,
            description: yt.description,
            is_featured: true,
            created_at: yt.created_at || yt.publishedAt || new Date().toISOString(),
          });
        }
      });

      if (portfolioData) {
        portfolioData.forEach((p: any) => {
          const id = p.youtube_id || p.id;
          if (id && !map.has(id)) {
            map.set(id, {
              id: p.id,
              title: p.title,
              category: p.category || 'Broadcast',
              image_url: p.image_url,
              video_url: p.video_url,
              youtube_id: p.youtube_id,
              description: p.description,
              is_featured: p.is_featured,
              created_at: p.created_at,
            });
          }
        });
      }

      const allFeatured = Array.from(map.values());

      if (allFeatured.length > 0) {
        setFeaturedPortfolio(allFeatured);
      } else {
        const defaultShows: any = [
          {
            id: '1',
            title: 'Emeritus director of information addresses campus leadership',
            category: 'Campus Matters',
            image_url: 'https://img.youtube.com/vi/0D-zn6YAqCY/maxresdefault.jpg',
            youtube_id: '0D-zn6YAqCY',
            description: 'Campus Matters interview broadcast',
            is_featured: true,
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            title: 'Studio Session: Street & Cultural Desk Roundtable',
            category: 'Interviews',
            image_url: 'https://img.youtube.com/vi/VyxGvAzBQGY/maxresdefault.jpg',
            youtube_id: 'VyxGvAzBQGY',
            description: 'Interview broadcast',
            is_featured: true,
            created_at: new Date().toISOString(),
          },
          {
            id: '3',
            title: 'Relationship Desk Special Episode',
            category: 'Features',
            image_url: 'https://img.youtube.com/vi/w24bsyvgMjs/maxresdefault.jpg',
            youtube_id: 'w24bsyvgMjs',
            description: 'Feature interview',
            is_featured: true,
            created_at: new Date().toISOString(),
          },
        ];
        setFeaturedPortfolio(defaultShows as PortfolioItem[]);
      }
    } catch {
      // ignore
    } finally {
      setLoadingPortfolio(false);
    }
  };

  const fetchCertificates = async () => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    if (!supabaseUrl || supabaseUrl.includes('placeholder')) {
      return;
    }

    const cac = supabase.storage.from('event-thumbnails').getPublicUrl('cac_certificate').data.publicUrl;
    const smedan = supabase.storage.from('event-thumbnails').getPublicUrl('smedan_certificate').data.publicUrl;

    try {
      const resCac = await fetch(cac, { method: 'HEAD', credentials: 'include' });
      if (resCac.ok) {
        setCertUrl(cac + '?t=' + Date.now());
      }
    } catch {}

    try {
      const resSmedan = await fetch(smedan, { method: 'HEAD', credentials: 'include' });
      if (resSmedan.ok) {
        setSmedanUrl(smedan + '?t=' + Date.now());
      }
    } catch {}
  };

  const serviceCards = [
    {
      title: 'Video & Film Coverage',
      description: 'Multi-camera HD recording for weddings, conferences, civic events, and documentaries.',
      icon: Video,
    },
    {
      title: 'Live Broadcast Streaming',
      description: 'Dedicated multi-platform streaming to FideTV Live, YouTube, and diaspora audiences.',
      icon: Radio,
    },
    {
      title: 'Web Engineering',
      description: 'Fast, responsive websites and web applications built cleanly for businesses and organizations.',
      icon: Monitor,
    },
    {
      title: 'Brand & Media Campaigns',
      description: 'Commercial spots, sponsored articles, and visual campaigns across the FideTV network.',
      icon: BarChart3,
    },
  ];

  const testimonials = TESTIMONIALS;

  const liveGridItems = loadingChannels
    ? Array(3).fill({})
    : displayedChannels.length > 0
      ? displayedChannels
      : channels.slice(0, 3);

  const featuredVideoItems = loadingPortfolio
    ? Array(3).fill({})
    : displayedVideos.length > 0
      ? displayedVideos
      : featuredPortfolio.slice(0, 3);

  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA]">
      <FideTVFacebookLive variant="banner" />
      <SEO
        title="FideTV Media – We Build, Broadcast & Grow Brands Online"
        description="FideTV is an innovative media agency — live TV, news and production, breaking Nigerian news, live streaming services, video production, and web design by FideTV Media."
        url="/"
        schemaType="home"
      />

      {/* Video Player Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/90 p-4 sm:p-6"
            onClick={() => setPlayingVideo(null)}
          >
            <div
              className="relative w-full max-w-5xl aspect-video bg-[#0B0E13] rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                aria-label="Close video player"
                className="absolute top-3 right-3 z-50 min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA] transition-colors duration-150 ease-out"
              >
                <X className="w-5 h-5" />
              </button>
              {playingVideo?.youtube_id ? (
                <YouTubeVideoPlayer
                  videoId={playingVideo.youtube_id}
                  autoPlay={true}
                  className="w-full h-full"
                />
              ) : (
                <UniversalPlayer
                  channel={{ url: playingVideo?.video_url, name: playingVideo?.title }}
                  autoPlay={true}
                  muted={false}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO */}
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
                Digital Broadcast Network · CAC &amp; SMEDAN Registered
              </p>
              <h1 className="text-[36px] sm:text-[44px] md:text-[56px] font-display font-bold leading-[1.12] tracking-tight text-[#F5F7FA]">
                We Build, Broadcast & Grow Brands Online.
              </h1>
              <p className="text-base text-[#9AA3AF] leading-[1.55] max-w-xl">
                FideTV Media Studio is a digital agency for websites & software, live TV & event streaming, movies & video production, daily news, FideSpace meetings and brand growth — everything your audience needs, in one place.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/live"
                  id="hero-watch-live-btn"
                  className="min-h-[44px] px-6 inline-flex items-center justify-center gap-2.5 bg-[#E10600] hover:bg-[#C70500] text-[#F5F7FA] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch Live</span>
                </Link>
                <Link
                  to="/movies"
                  id="hero-services-btn"
                  className="min-h-[44px] px-6 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] hover:bg-[#E5E7EB] text-[#0B0E13] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out"
                >
                  <span>Movies playlist</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/fidespace"
                  className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#9AA3AF] hover:text-[#3B82F6] transition-colors duration-150 ease-out"
                >
                  <span>FideSpace</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="pt-6 border-t border-[#1E242E] grid grid-cols-3 gap-4 sm:gap-6 max-w-lg">
                <div>
                  <p className="text-[24px] sm:text-[28px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                    Live TV
                  </p>
                  <p className="text-xs text-[#9AA3AF] mt-1">Broadcast, News & Services</p>
                </div>
                <div>
                  <p className="text-[18px] sm:text-[20px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                    BN 3647744
                  </p>
                  <p className="text-xs text-[#008751] font-medium mt-1">CAC Registered</p>
                </div>
                <div>
                  <p className="text-[18px] sm:text-[20px] font-display font-semibold text-[#F5F7FA] leading-[1.15] tabular-nums">
                    SUIN28515358
                  </p>
                  <p className="text-xs text-[#008751] font-medium mt-1">SMEDAN Certified</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              {/* Hero picture: show the full image / full length — no crop.
                  The frame centres the picture and lets it keep its natural
                  aspect ratio (object-contain) instead of forcing it into a
                  16:9 aspect-video box with object-cover, which cut off the
                  top/bottom. Height is capped responsively so a tall/portrait
                  picture still fits the slide on mobile and desktop. */}
              <div className="relative flex items-center justify-center min-h-[340px] sm:min-h-[460px] lg:min-h-[560px] bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden">
                {/* No placeholder/default swap: the <img> exists only once
                    the real URL is known (cache or settings). Blur-up is
                    the same image sharpening in, over the dark frame. */}
                {heroImageUrl && (
                  <img
                    src={heroImageUrl}
                    alt="FideTV Media live broadcast studio desk"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    ref={(el) => {
                      if (el?.complete && el.naturalWidth > 0) setHeroImageLoaded(true);
                    }}
                    onLoad={() => setHeroImageLoaded(true)}
                    className={`block w-auto max-w-full h-auto max-h-[520px] sm:max-h-[620px] lg:max-h-[720px] object-contain object-center mx-auto transition-[opacity,filter,transform] duration-500 ease-out ${
                      heroImageLoaded
                        ? 'opacity-100 blur-0 scale-100'
                        : 'opacity-0 blur-md scale-[1.02]'
                    }`}
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-[#E10600] text-[#F5F7FA] text-xs font-semibold">
                    LIVE
                  </span>
                  <span className="px-2.5 py-1 rounded-[6px] bg-[#12161D] border border-[#1E242E] text-xs font-medium text-[#F5F7FA]">
                    Live Channels
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#F5F7FA]">FideTV Master Control</p>
                    <p className="text-xs text-[#9AA3AF]">Live Broadcast Desk · 24/7 Network</p>
                  </div>
                  <Link
                    to="/live"
                    aria-label="Open live broadcast desk"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center bg-[#E10600] hover:bg-[#C70500] text-[#F5F7FA] rounded-[6px] transition-colors duration-150 ease-out"
                  >
                    <Play className="w-4 h-4 fill-current" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Live featured channels */}
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                Live featured channels
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                Active international, African, and Nigerian television streams ready to play.
              </p>
            </div>
            <Link
              to="/live"
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out shrink-0"
            >
              <span>All Channels</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <SectionErrorBoundary sectionName="Live Channels">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {liveGridItems.map((ch, i) => (
                <Link
                  key={ch.id || i}
                  to={ch.id ? `/live?channel=${ch.id}` : '/live'}
                  className="group flex flex-col bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] overflow-hidden transition-colors duration-150 ease-out"
                >
                  <div className="aspect-video w-full relative bg-[#171D27] overflow-hidden">
                    <OptimizedImage
                      src={ch.thumbnail}
                      fallbackText={ch.name}
                      alt={ch.name || 'Live Broadcast Channel'}
                      loading="lazy"
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E10600] text-[#F5F7FA] text-xs font-semibold">
                        LIVE
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-xs text-[#9AA3AF]">{ch.category || 'Broadcast'}</p>
                    <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25] line-clamp-1">
                      {ch.name || 'Loading channel...'}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </SectionErrorBoundary>
        </div>
      </section>

      {/* 3. News updates */}
      {latestNews.length > 0 && (
        <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div className="space-y-2">
                <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                  News updates
                </h2>
                <p className="text-sm text-[#9AA3AF]">
                  Reporting and dispatches published from the FideTV News Desk.
                </p>
              </div>
              <Link
                to="/news"
                className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out shrink-0"
              >
                <span>All News</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <SectionErrorBoundary sectionName="News updates">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {latestNews.map((item) => (
                  <Link
                    key={item.id}
                    to={`/news/${item.slug || item.id}`}
                    className="group flex flex-col bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] overflow-hidden transition-colors duration-150 ease-out"
                  >
                    <div className="aspect-video w-full relative bg-[#171D27] overflow-hidden">
                      <img
                        src={getHighQualityImage(
                          item.image_url || (item as any).cover_image,
                          item.category,
                          item.title
                        )}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = getClientContentImage(item.title, item.category);
                        }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-xs text-[#9AA3AF]">
                        {item.category || 'Editorial'} · {formatNewsDateTime(item.created_at)}
                      </p>
                      <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25] line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </SectionErrorBoundary>
          </div>
        </section>
      )}

      {/* 4. SERVICES */}
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                Services
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                Broadcast, production, and web delivery across Nigeria.
              </p>
            </div>
            <Link
              to="/movies"
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out shrink-0"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceCards.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#12161D] border border-[#1E242E] rounded-[8px] flex flex-col justify-between gap-4"
              >
                <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
                  <item.icon className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#9AA3AF] leading-[1.55]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Movies playlist & Featured Work */}
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                Movies playlist & Featured Work
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                Original studio recordings, interviews, and broadcast segments.
              </p>
            </div>
            <Link
              to="/content"
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out shrink-0"
            >
              <span>All Productions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <SectionErrorBoundary sectionName="Movies playlist & Featured Work">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredVideoItems.map((show, i) => (
                <button
                  key={show.id || i}
                  type="button"
                  onClick={() => (show.youtube_id || show.video_url) && setPlayingVideo(show)}
                  className="group text-left flex flex-col bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] overflow-hidden transition-colors duration-150 ease-out"
                >
                  <div className="aspect-video w-full relative bg-[#171D27] overflow-hidden">
                    <OptimizedImage
                      src={show.image_url}
                      fallbackText={show.title}
                      alt={show.title || 'Featured Production'}
                      loading="lazy"
                      className="w-full h-full"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-11 h-11 rounded-[6px] bg-[#0B0E13]/85 border border-[#1E242E] text-[#F5F7FA] inline-flex items-center justify-center">
                        <Play className="w-4 h-4 fill-current" />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className="text-xs text-[#9AA3AF]">
                      {show.category || 'FideTV Originals'}
                      {show.created_at ? ` · ${formatNewsDateTime(show.created_at)}` : ''}
                    </p>
                    <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25] line-clamp-2">
                      {show.title || 'Loading production...'}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </SectionErrorBoundary>
        </div>
      </section>

      {/* 6. PROOF */}
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                Verified Credentials & Client Feedback
              </h2>
              <p className="text-sm text-[#9AA3AF]">
                Licensed operations with documented commercial registration and regulatory certification.
              </p>
            </div>
            <Link
              to="/about"
              className="min-h-[44px] px-5 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out shrink-0"
            >
              <span>Company Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-[#12161D] border border-[#1E242E] rounded-[8px] flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#008751]">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">
                      CAC Registered
                    </h3>
                    <p className="text-xs text-[#9AA3AF]">Corporate Affairs Commission · BN 3647744</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#008751]/15 border border-[#008751]/40 text-[#008751] text-xs font-semibold">
                  Verified NG
                </span>
              </div>
              <p className="text-sm text-[#9AA3AF]">
                Registered for commercial media production, broadcasting, and software engineering in Nigeria.
              </p>
              {certUrl && (
                <a
                  href={certUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#3B82F6] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>View CAC Document</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <div className="p-6 bg-[#12161D] border border-[#1E242E] rounded-[8px] flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#008751]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">
                      SMEDAN Certified
                    </h3>
                    <p className="text-xs text-[#9AA3AF]">SMEDAN Registration · SUIN28515358</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-[6px] bg-[#008751]/15 border border-[#008751]/40 text-[#008751] text-xs font-semibold">
                  Verified NG
                </span>
              </div>
              <p className="text-sm text-[#9AA3AF]">
                Accredited Small and Medium Enterprises Development Agency of Nigeria partner entity.
              </p>
              {smedanUrl && (
                <a
                  href={smedanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#3B82F6] hover:underline inline-flex items-center gap-1.5"
                >
                  <span>View SMEDAN Certificate</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 bg-[#12161D] border border-[#1E242E] rounded-[8px] flex flex-col justify-between gap-6"
              >
                <p className="text-sm text-[#F5F7FA] leading-[1.55]">{t.quote}</p>
                <div className="flex items-center gap-3 pt-4 border-t border-[#1E242E]">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="w-10 h-10 rounded-full object-cover object-top border border-[#1E242E] bg-[#171D27]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F7FA]">{t.name}</p>
                    <p className="text-xs text-[#9AA3AF]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ADVERTISE */}
      <section className="py-12 md:py-[72px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-[28px] md:text-[40px] font-display font-semibold leading-[1.15] text-[#F5F7FA]">
                Advertise across the FideTV network
              </h2>
              <p className="text-base text-[#9AA3AF] leading-[1.55]">
                Book display placements, pre-roll stream spots, and sponsored editorial coverage across our live broadcast pages and news wire.
              </p>
              <div className="pt-1">
                <Link
                  to="/fidespace"
                  className="min-h-[44px] px-6 inline-flex items-center justify-center gap-2 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out"
                >
                  <span>Request Rate Card</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-video bg-[#171D27] border border-[#1E242E] rounded-[8px] overflow-hidden">
                {advertisePromoImageUrl && (
                  <img
                    src={advertisePromoImageUrl}
                    alt="FideTV Advertising & Commercial Placements"
                    loading="lazy"
                    decoding="async"
                    ref={(el) => {
                      if (el?.complete && el.naturalWidth > 0) setAdvertiseImageLoaded(true);
                    }}
                    onLoad={() => setAdvertiseImageLoaded(true)}
                    className={`w-full h-full object-cover transition-[opacity,filter] duration-500 ease-out ${
                      advertiseImageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
                    }`}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-sm font-semibold text-[#F5F7FA]">Commercial Placements</p>
                  <p className="text-xs text-[#9AA3AF]">
                    Homepage banners, live channel slates, and sponsored dispatches.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
// Restored previous slide homepage: Movies playlist, Live featured channels, News updates, FideSpace.

