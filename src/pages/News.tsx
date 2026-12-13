import React, { useState, useEffect } from 'react';
import { SEO } from '@/components/SEO';
import { News as NewsType } from '@/types';
import {
  Newspaper,
  RefreshCw,
  Search,
  LayoutGrid,
  List as ListIcon,
  Columns,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import AdBanner from '@/components/AdBanner';
import { cn, getHighQualityImage } from '@/lib/utils';
import { getClientContentImage } from '@/lib/imageValidator';
import { useNewsSync } from '@/hooks/useNewsSync';
import { newsSyncService } from '@/services/newsSyncService';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';

const CORE_CATEGORIES = [
  'All',
  'Breaking & Global',
  'Broadcasting & Media',
  'Technology & AI',
  'Entertainment & Culture',
  'Creator Economy',
  'Sports & Live Events',
  'Platform Updates',
];

const matchesCategory = (category: string | undefined, selected: string) => {
  if (selected === 'All') return true;
  if (!category) return false;
  const c = category.toLowerCase().trim();
  const s = selected.toLowerCase().trim();
  if (c === s) return true;
  if (s.includes(c) || c.includes(s)) return true;
  if (s.includes('breaking') || s.includes('global')) {
    if (
      c.includes('global') ||
      c.includes('world') ||
      c.includes('news') ||
      c.includes('nigeria') ||
      c.includes('politics') ||
      c.includes('africa')
    )
      return true;
  }
  if (s.includes('broadcasting') || s.includes('media')) {
    if (
      c.includes('broadcast') ||
      c.includes('stream') ||
      c.includes('tv') ||
      c.includes('media') ||
      c.includes('journal')
    )
      return true;
  }
  if (s.includes('tech') || s.includes('ai')) {
    if (c.includes('tech') || c.includes('ai') || c.includes('digital') || c.includes('software')) return true;
  }
  if (s.includes('entertainment') || s.includes('culture')) {
    if (
      c.includes('entertainment') ||
      c.includes('music') ||
      c.includes('movie') ||
      c.includes('culture') ||
      c.includes('lifestyle')
    )
      return true;
  }
  if (s.includes('sports')) {
    if (c.includes('sport') || c.includes('football') || c.includes('fifa') || c.includes('match')) return true;
  }
  if (s.includes('creator')) {
    if (c.includes('creator') || c.includes('production') || c.includes('video') || c.includes('studio')) return true;
  }
  if (s.includes('platform')) {
    if (c.includes('platform') || c.includes('update') || c.includes('release')) return true;
  }
  return false;
};

const NEWS_PAGE_SIZE = 24;

function formatNewsDateTime(dateValue?: string): string {
  if (!dateValue) return 'Recent';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return format(parsed, 'MMM d, yyyy · HH:mm');
}

export default function News() {
  const { news, isSyncing, refreshNews } = useNewsSync();
  const [filteredNews, setFilteredNews] = useState<NewsType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<'magazine' | 'grid' | 'list'>('magazine');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStories, setTotalStories] = useState(0);
  const [loadingPage, setLoadingPage] = useState(false);

  const dynamicCategories = React.useMemo(() => {
    const set = new Set<string>(CORE_CATEGORIES);
    for (const item of news) {
      if (item.category && item.category.trim() && !set.has(item.category)) {
        if (item.category.length < 24) set.add(item.category);
      }
    }
    return Array.from(set);
  }, [news]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    let cancelled = false;
    const loadPage = async () => {
      setLoadingPage(true);
      try {
        const res = await newsSyncService.fetchPaginatedNews({
          page: currentPage,
          limit: NEWS_PAGE_SIZE,
          category: selectedCategory,
          search: searchQuery,
        });
        if (!cancelled) {
          if (res.posts.length > 0 || selectedCategory !== 'All' || searchQuery) {
            setFilteredNews(res.posts);
            setTotalPages(res.totalPages || 1);
            setTotalStories(res.total || res.posts.length);
          } else {
            let fallback = [...news];
            if (selectedCategory !== 'All') {
              fallback = fallback.filter((n) => matchesCategory(n.category, selectedCategory));
            }
            if (searchQuery) {
              const q = searchQuery.toLowerCase();
              fallback = fallback.filter(
                (n) => n.title.toLowerCase().includes(q) || n.excerpt?.toLowerCase().includes(q)
              );
            }
            setTotalStories(fallback.length);
            setTotalPages(Math.max(1, Math.ceil(fallback.length / NEWS_PAGE_SIZE)));
            const start = (currentPage - 1) * NEWS_PAGE_SIZE;
            setFilteredNews(fallback.slice(start, start + NEWS_PAGE_SIZE));
          }
        }
      } finally {
        if (!cancelled) setLoadingPage(false);
      }
    };

    loadPage();
    return () => {
      cancelled = true;
    };
  }, [currentPage, selectedCategory, searchQuery, news]);

  const featuredPost = filteredNews.length > 0 ? filteredNews[0] : null;
  const standardPosts = filteredNews.length > 1 ? filteredNews.slice(1) : [];
  const breakingNews = news.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Nigerian & Global News Wire – Breaking Headlines"
        description="Read breaking Nigerian news, technology, sports, and digital broadcasting updates from FideTV Media in Akwa Ibom, Nigeria."
        url="/news"
        schemaType="news"
      />

      {/* Breaking Ticker */}
      {breakingNews.length > 0 && (
        <div className="bg-[#12161D] border-b border-[#1E242E] py-2.5 px-4 overflow-hidden">
          <div className="max-w-[1200px] mx-auto flex items-center gap-4">
            <span className="px-2.5 py-0.5 rounded-full bg-[#E10600] text-[#F5F7FA] text-xs font-semibold shrink-0">
              Breaking
            </span>
            <div className="overflow-hidden whitespace-nowrap w-full flex items-center">
              <div className="inline-flex gap-8 animate-marquee text-xs font-medium text-[#F5F7FA]">
                {breakingNews.map((item, idx) => (
                  <Link
                    key={idx}
                    to={`/news/${item.slug || item.id}`}
                    className="hover:text-[#3B82F6] transition-colors duration-150 flex items-center gap-2"
                  >
                    <span>· {item.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Editorial Header */}
      <section className="py-12 md:py-[72px] border-b border-[#1E242E] bg-[#0B0E13]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">
              FideTV Editorial Desk
            </p>
            <h1 className="text-[40px] md:text-[56px] font-display font-bold leading-[1.15] text-[#F5F7FA]">
              FideTV News Wire
            </h1>
            <p className="text-base text-[#9AA3AF] leading-[1.55]">
              Verified dispatches across Nigeria, global media, technology, and sports.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {dynamicCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'min-h-[44px] px-4 rounded-[6px] text-xs font-medium whitespace-nowrap border transition-colors duration-150 ease-out',
                  selectedCategory === cat
                    ? 'bg-[#F5F7FA] text-[#0B0E13] border-[#F5F7FA] font-semibold'
                    : 'bg-[#12161D] text-[#9AA3AF] border-[#1E242E] hover:border-[#3B82F6] hover:text-[#F5F7FA]'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 space-y-10">
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-grow md:flex-grow-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
              <input
                type="text"
                aria-label="Search news headlines"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines..."
                className="min-h-[44px] pl-10 pr-16 rounded-[6px] bg-[#12161D] border border-[#1E242E] w-full md:w-72 text-sm text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-[#9AA3AF] hover:text-[#F5F7FA] bg-[#171D27] border border-[#1E242E] rounded-[4px]"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-1 bg-[#12161D] p-1 rounded-[6px] border border-[#1E242E]">
              <button
                type="button"
                onClick={() => setLayoutMode('magazine')}
                className={cn(
                  'min-h-[36px] px-3 rounded-[4px] text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150',
                  layoutMode === 'magazine'
                    ? 'bg-[#F5F7FA] text-[#0B0E13] font-semibold'
                    : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
                )}
              >
                <Columns className="w-3.5 h-3.5" />
                <span>Magazine</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                className={cn(
                  'min-h-[36px] px-3 rounded-[4px] text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150',
                  layoutMode === 'grid'
                    ? 'bg-[#F5F7FA] text-[#0B0E13] font-semibold'
                    : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('list')}
                className={cn(
                  'min-h-[36px] px-3 rounded-[4px] text-xs font-medium inline-flex items-center gap-1.5 transition-colors duration-150',
                  layoutMode === 'list'
                    ? 'bg-[#F5F7FA] text-[#0B0E13] font-semibold'
                    : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
                )}
              >
                <ListIcon className="w-3.5 h-3.5" />
                <span>List</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3">
            <span className="px-3 py-2 rounded-[6px] bg-[#12161D] border border-[#1E242E] text-xs text-[#9AA3AF] tabular-nums">
              {totalStories || filteredNews.length} stories · Page {currentPage}/{totalPages}
            </span>
            <button
              type="button"
              onClick={() => refreshNews(true)}
              disabled={isSyncing}
              aria-label="Refresh News Feed"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[6px] bg-[#12161D] border border-[#1E242E] text-[#F5F7FA] hover:border-[#3B82F6] transition-colors duration-150"
            >
              <RefreshCw className={cn('w-4 h-4', isSyncing && 'animate-spin')} />
            </button>
          </div>
        </div>

        {(isSyncing || loadingPage) && filteredNews.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-video rounded-[8px] bg-[#12161D] border border-[#1E242E]" />
            ))}
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="text-left p-8 bg-[#12161D] rounded-[8px] border border-[#1E242E] space-y-4">
            <Newspaper className="w-8 h-8 text-[#9AA3AF]" />
            <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">
              No matching articles found
            </h2>
            <p className="text-sm text-[#9AA3AF]">Adjust your category filter or search terms.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] text-sm font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <SectionErrorBoundary sectionName="News Dispatches">
            <div className="space-y-12">
            {/* MAGAZINE LAYOUT MODE */}
            {layoutMode === 'magazine' && (
              <div className="space-y-10">
                {featuredPost && (
                  <Link
                    to={`/news/${featuredPost.slug || featuredPost.id}`}
                    className="group block relative aspect-video rounded-[8px] overflow-hidden border border-[#1E242E] hover:border-[#3B82F6] bg-[#12161D] transition-colors duration-150 ease-out"
                  >
                    <img
                      src={getHighQualityImage(
                        featuredPost.image_url,
                        featuredPost.category,
                        featuredPost.title
                      )}
                      className="w-full h-full object-cover"
                      alt={featuredPost.title}
                      onError={(e) => {
                        e.currentTarget.src = getClientContentImage(featuredPost.title, featuredPost.category);
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-end p-6 sm:p-10 space-y-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="text-xs font-medium text-[#9AA3AF]">
                          {featuredPost.category || 'Editorial'} · {formatNewsDateTime(featuredPost.created_at)}
                        </span>
                      </div>
                      <h2 className="text-[24px] sm:text-[40px] font-display font-semibold text-[#F5F7FA] leading-[1.15] max-w-4xl">
                        {featuredPost.title}
                      </h2>
                    </div>
                  </Link>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {standardPosts.slice(0, 3).map((item, i) => (
                    <Link
                      key={`${item.id}-${i}`}
                      to={`/news/${item.slug || item.id}`}
                      className="group flex flex-col rounded-[8px] overflow-hidden border border-[#1E242E] hover:border-[#3B82F6] bg-[#12161D] transition-colors duration-150 ease-out"
                    >
                      <div className="aspect-video w-full bg-[#171D27] overflow-hidden">
                        <img
                          src={getHighQualityImage(item.image_url, item.category, item.title)}
                          className="w-full h-full object-cover"
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = getClientContentImage(item.title, item.category);
                          }}
                        />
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

                <div>
                  <AdBanner placement="Magazine Mid Banner" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {standardPosts.slice(3).map((item, idx) => (
                    <Link
                      key={`${item.id}-${idx}`}
                      to={`/news/${item.slug || item.id}`}
                      className="group flex flex-col rounded-[8px] overflow-hidden border border-[#1E242E] hover:border-[#3B82F6] bg-[#12161D] transition-colors duration-150 ease-out"
                    >
                      <div className="aspect-video w-full bg-[#171D27] overflow-hidden">
                        <img
                          src={getHighQualityImage(item.image_url, item.category, item.title)}
                          className="w-full h-full object-cover"
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = getClientContentImage(item.title, item.category);
                          }}
                        />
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
              </div>
            )}

            {/* GRID LAYOUT MODE */}
            {layoutMode === 'grid' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredNews.map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    to={`/news/${item.slug || item.id}`}
                    className="group flex flex-col rounded-[8px] overflow-hidden border border-[#1E242E] hover:border-[#3B82F6] bg-[#12161D] transition-colors duration-150 ease-out"
                  >
                    <div className="aspect-video w-full bg-[#171D27] overflow-hidden">
                      <img
                        src={getHighQualityImage(item.image_url, item.category, item.title)}
                        className="w-full h-full object-cover"
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = getClientContentImage(item.title, item.category);
                        }}
                      />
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
            )}

            {/* LIST LAYOUT MODE */}
            {layoutMode === 'list' && (
              <div className="space-y-4">
                {filteredNews.map((item, idx) => (
                  <Link
                    key={`${item.id}-${idx}`}
                    to={`/news/${item.slug || item.id}`}
                    className="group flex flex-col sm:flex-row gap-5 p-4 rounded-[8px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] transition-colors duration-150 ease-out"
                  >
                    <div className="w-full sm:w-64 aspect-video rounded-[6px] overflow-hidden shrink-0 bg-[#171D27]">
                      <img
                        src={getHighQualityImage(item.image_url, item.category, item.title)}
                        className="w-full h-full object-cover"
                        alt={item.title}
                        onError={(e) => {
                          e.currentTarget.src = getClientContentImage(item.title, item.category);
                        }}
                      />
                    </div>
                    <div className="flex flex-col justify-center space-y-2">
                      <p className="text-xs text-[#9AA3AF]">
                        {item.category || 'Editorial'} · {formatNewsDateTime(item.created_at)}
                      </p>
                      <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] leading-[1.25]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#3B82F6] font-medium">Read article</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-8 border-t border-[#1E242E]">
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={currentPage <= 1 || loadingPage}
                  className="min-h-[44px] px-5 rounded-[6px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-sm font-semibold text-[#F5F7FA] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150"
                >
                  Previous
                </button>
                <span className="text-sm text-[#9AA3AF] tabular-nums">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setCurrentPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  disabled={currentPage >= totalPages || loadingPage}
                  className="min-h-[44px] px-5 rounded-[6px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-sm font-semibold text-[#F5F7FA] disabled:opacity-40 disabled:pointer-events-none transition-colors duration-150"
                >
                  Next
                </button>
              </div>
            )}
            </div>
          </SectionErrorBoundary>
        )}
      </div>
    </div>
  );
}
