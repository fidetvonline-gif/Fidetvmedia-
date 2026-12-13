import React, { useState, useEffect } from 'react';
import { SEO } from '@/components/SEO';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ArrowLeft, Search, Download, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import OptimizedImage from '@/components/OptimizedImage';
import UniversalPlayer from '@/components/streaming/UniversalPlayer';
import { YouTubeVideoPlayer } from '@/components/YouTubeVideoPlayer';
import { parseResponseJson } from '@/lib/api';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';

export default function Content() {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dbContent, setDbContent] = useState<any[]>([]);
  const [playingVideo, setPlayingVideo] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastError, setLastError] = useState<string | null>(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const extractYtId = (url: string) => {
    if (!url) return '';
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[7].length === 11 ? match[7] : '';
  };

  const fetchContent = async () => {
    setLoading(true);
    try {
      const ytResponse = await fetch('/api/youtube/content', { cache: 'no-store' });
      let ytVideos = await parseResponseJson(ytResponse);

      if (!Array.isArray(ytVideos)) {
        ytVideos = [];
      }

      const { data: portfolioData } = await supabase
        .from('portfolio_items')
        .select('*')
        .order('created_at', { ascending: false });

      const formattedPortfolio = portfolioData
        ? portfolioData.map((item) => {
            const ytId = extractYtId(item.youtube_id);
            return {
              id: item.id,
              title: item.title,
              category: item.category || 'General Content',
              image: item.image_url,
              type: 'video',
              youtube_id: ytId || item.youtube_id,
              stream_url: item.video_url,
              description: item.description,
            };
          })
        : [];

      const allContentMap = new Map();
      ytVideos.forEach((yt: any) => {
        allContentMap.set(yt.youtube_id, yt);
      });
      formattedPortfolio.forEach((p) => {
        if (!allContentMap.has(p.youtube_id)) {
          allContentMap.set(p.youtube_id, p);
        }
      });

      setDbContent(Array.from(allContentMap.values()));
    } catch (err) {
      console.error('Error fetching content:', err);
      const { data: portfolioData } = await supabase
        .from('portfolio_items')
        .select('*')
        .order('created_at', { ascending: false });

      setDbContent(
        portfolioData
          ? portfolioData.map((item) => ({
              id: item.id,
              title: item.title,
              category: item.category || 'General Content',
              image: item.image_url,
              type: 'video',
              youtube_id: extractYtId(item.youtube_id) || item.youtube_id,
              stream_url: item.video_url,
              description: item.description,
            }))
          : []
      );
    }
    setLoading(false);
  };

  const categories = [
    'all',
    'Campus Matters',
    'Love Affairs',
    'Live Events',
    'Commercial',
    'Corporate',
    'Interviews',
    'General Content',
  ];

  const filteredContent = dbContent.filter((item) => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Content Hub – Video Releases & Broadcast Archives"
        description="Browse FideTV Media's official video production catalog, including documentaries, interviews, commercials, and event broadcasts."
        url="/content"
      />

      {/* Header & Filters */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-[#9AA3AF] hover:text-[#3B82F6] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
                FideTV Production Archive
              </p>
              <h1 className="text-[40px] md:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.15]">
                Content Hub
              </h1>
              <p className="text-base text-[#9AA3AF]">
                Original studio recordings, event broadcasts, and feature interviews.
              </p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
              <input
                type="text"
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] bg-[#12161D] border border-[#1E242E] rounded-[6px] pl-10 pr-4 text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  'min-h-[44px] px-4 rounded-[6px] text-xs font-medium whitespace-nowrap border transition-colors duration-150 ease-out capitalize',
                  filter === cat
                    ? 'bg-[#F5F7FA] text-[#0B0E13] border-[#F5F7FA] font-semibold'
                    : 'bg-[#12161D] text-[#9AA3AF] border-[#1E242E] hover:border-[#3B82F6] hover:text-[#F5F7FA]'
                )}
              >
                {cat === 'all' ? 'All Videos' : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 md:py-[72px]">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video rounded-[8px] bg-[#12161D] border border-[#1E242E]" />
            ))}
          </div>
        ) : filteredContent.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[8px] overflow-hidden transition-colors duration-150 ease-out"
              >
                <div className="relative aspect-video bg-[#171D27] overflow-hidden">
                  <OptimizedImage
                    src={item.image}
                    fallbackText={item.title}
                    alt={item.title}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
                  <button
                    type="button"
                    onClick={() => setPlayingVideo(item)}
                    aria-label={`Play ${item.title}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="w-11 h-11 rounded-[6px] bg-[#0B0E13]/85 border border-[#1E242E] text-[#F5F7FA] inline-flex items-center justify-center">
                      <Play className="w-4 h-4 fill-current" />
                    </span>
                  </button>
                </div>

                <div className="p-4 flex flex-col justify-between gap-3 flex-grow">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#9AA3AF]">{item.category}</p>
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(item)}
                      className="text-left"
                    >
                      <h2 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25] line-clamp-2">
                        {item.title}
                      </h2>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-[#1E242E] flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => setPlayingVideo(item)}
                      className="text-[#3B82F6] hover:underline font-medium"
                    >
                      Watch Video
                    </button>
                    <Link
                      to={`/fidesave?url=${encodeURIComponent(
                        item.youtube_id
                          ? `https://www.youtube.com/watch?v=${item.youtube_id}`
                          : item.stream_url || ''
                      )}`}
                      className="text-[#9AA3AF] hover:text-[#F5F7FA] inline-flex items-center gap-1"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 bg-[#12161D] rounded-[8px] border border-[#1E242E] space-y-2">
            <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">No videos found</h2>
            <p className="text-sm text-[#9AA3AF]">Try clearing the search input or changing category filters.</p>
          </div>
        )}
      </section>

      {/* Video Modal */}
      <AnimatePresence>
        {playingVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setPlayingVideo(null)}
          >
            <div
              className="relative w-full max-w-5xl aspect-video bg-[#0B0E13] rounded-[8px] overflow-hidden shadow-2xl border border-[#1E242E]"
              onClick={(e) => e.stopPropagation()}
            >
              {playingVideo.youtube_id || playingVideo.stream_url ? (
                playingVideo.youtube_id ? (
                  <YouTubeVideoPlayer
                    videoId={playingVideo.youtube_id}
                    autoPlay={true}
                    className="w-full h-full"
                    onError={(msg) => {
                      setLastError(getFriendlyErrorMessage(msg, 'player', 'ContentPlayer'));
                    }}
                  />
                ) : (
                  <UniversalPlayer
                    channel={{ url: playingVideo.stream_url, name: playingVideo.title }}
                    autoPlay={true}
                    muted={false}
                  />
                )
              ) : (
                <img src={playingVideo.image} alt={playingVideo.title} className="w-full h-full object-contain" />
              )}

              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                aria-label="Close video player"
                className="absolute top-3 right-3 z-50 min-h-[44px] min-w-[44px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-[#F5F7FA] rounded-[6px] inline-flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Playback Fallback Notice */}
      {lastError && (
        <div className="fixed bottom-20 md:bottom-6 right-4 z-[3000] max-w-sm bg-[#12161D] border border-[#1E242E] rounded-[8px] p-4 shadow-2xl space-y-3">
          <p className="text-xs font-medium text-[#F5F7FA]">Playback Notice</p>
          <p className="text-xs text-[#9AA3AF] break-words">{lastError}</p>
          <div className="flex gap-2">
            {playingVideo?.youtube_id && (
              <a
                href={`https://www.youtube.com/watch?v=${playingVideo.youtube_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 inline-flex items-center justify-center bg-[#171D27] border border-[#1E242E] rounded-[6px] text-xs font-medium text-[#F5F7FA]"
              >
                Open Source
              </a>
            )}
            <button
              type="button"
              onClick={() => setLastError(null)}
              className="min-h-[44px] px-4 bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] text-xs font-semibold"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
