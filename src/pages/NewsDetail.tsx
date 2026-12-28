import { SEO } from '@/components/SEO';
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { News, Comment } from '@/types';
import { ArrowLeft, Share2, Heart, MessageCircle, Send } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import { cn, getHighQualityImage } from '@/lib/utils';
import { getClientContentImage } from '@/lib/imageValidator';
import AUTO_BLOGS from '@/data/auto_blogs.json';
import { safeLocalStorage } from '@/lib/storage';
import { newsSyncService } from '@/services/newsSyncService';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';
import InlineAd from '@/components/InlineAd';

const STATIC_RELEASE_POST: News = {
  id: 'fidetv-release-v2',
  slug: 'major-release-v2',
  title: 'FideTV Major Release: Expanded Live Broadcast Catalog & Mobile Optimization',
  excerpt:
    'A platform update delivering our expanded live broadcast catalog, faster mobile navigation, and reliable wire syndication.',
  description:
    'A platform update delivering our expanded live broadcast catalog, faster mobile navigation, and reliable wire syndication.',
  content: `FideTV Media Hub has completed a major infrastructure and broadcast catalog release from our studio in Akwa Ibom, Nigeria.

### Live Broadcast Catalog
FideTV provides access to 9,528 active broadcast streams spanning Nigerian television, African news, sports, music, and international networks on the **Live** section.

### Mobile Experience
Navigation and article grids have been restructured for mobile viewports with 44px touch targets and direct access to live channels and breaking news.`,
  category: 'Platform Updates',
  author_id: 'admin',
  is_published: true,
  image_url:
    'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800&auto=format&fit=crop',
  created_at: '2026-05-23T12:00:00Z',
  profiles: {
    username: 'fidetv_admin',
    avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=fidetv_admin',
  } as any,
};

function formatDateTime(dateValue?: string): string {
  if (!dateValue) return 'Recent';
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return format(parsed, 'MMM d, yyyy · HH:mm');
}

export default function NewsDetail() {
  const { slug } = useParams();
  const [item, setItem] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [relatedNews, setRelatedNews] = useState<News[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [user, setUser] = useState<any>(null);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  }, []);

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator
        .share({
          title: item?.title,
          url: url,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(url);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2000);
    }
  };

  useEffect(() => {
    if (slug) {
      fetchNewsDetail();
    }
  }, [slug]);

  const normalizeSlug = (s: string) => {
    return s
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const fetchNewsDetail = async () => {
    setLoading(true);
    setNotFound(false);

    if (slug === 'major-release-v2' || slug === 'fidetv-release-v2') {
      setItem(STATIC_RELEASE_POST);
      setLikesCount(142);
      setLoading(false);
      fetchRelatedNews('fidetv-release-v2');
      return;
    }

    try {
      const targetSlug = slug || '';
      const normalizedTarget = normalizeSlug(targetSlug);

      const liveArticles: any[] = [];
      let match = liveArticles.find(
        (p) =>
          p.slug === targetSlug ||
          p.id === targetSlug ||
          (p.slug && normalizeSlug(p.slug) === normalizedTarget) ||
          (p.title && normalizeSlug(p.title) === normalizedTarget)
      );

      if (!match && Array.isArray(AUTO_BLOGS)) {
        match = (AUTO_BLOGS as any[]).find(
          (p) =>
            p.slug === targetSlug ||
            p.id === targetSlug ||
            (p.slug && normalizeSlug(p.slug) === normalizedTarget) ||
            (p.title && normalizeSlug(p.title) === normalizedTarget)
        );
      }

      if (!match) {
        try {
          const local = safeLocalStorage.getItem('fidetv_live_blogs_v3');
          if (local) {
            const parsed = JSON.parse(local);
            if (Array.isArray(parsed)) {
              match = parsed.find(
                (p: any) =>
                  p.slug === targetSlug ||
                  p.id === targetSlug ||
                  (p.slug && normalizeSlug(p.slug) === normalizedTarget) ||
                  (p.title && normalizeSlug(p.title) === normalizedTarget)
              );
            }
          }
        } catch {}
      }

      if (match && match.content && match.content.trim().length > 40) {
        setItem(match);
        const related = (liveArticles.length > 0 ? liveArticles : (AUTO_BLOGS as any[]))
          .filter((p) => p.id !== match.id)
          .slice(0, 3);
        setRelatedNews(related);
        setLoading(false);
        fetchComments(match.id);
        fetchLikes(match.id);
        return;
      }

      if (match) {
        setItem(match);
        const related = (liveArticles.length > 0 ? liveArticles : (AUTO_BLOGS as any[]))
          .filter((p) => p.id !== match.id)
          .slice(0, 3);
        setRelatedNews(related);
      }

      try {
        const endpoints = [
          `${import.meta.env.VITE_NEWS_API_BASE || ''}/api/news/posts/${encodeURIComponent(targetSlug)}`,
          `/api/news/${encodeURIComponent(targetSlug)}`,
          `/api/blog/posts/${encodeURIComponent(targetSlug)}`,
        ];
        for (const ep of endpoints) {
          const apiRes = await fetch(ep);
          if (apiRes.ok) {
            const apiData = await apiRes.json();
            if (apiData && apiData.post) {
              setItem(apiData.post);
              setRelatedNews(apiData.relatedPosts || []);
              fetchComments(apiData.post.id);
              fetchLikes(apiData.post.id);
              setLoading(false);
              return;
            }
          }
        }
      } catch (err) {
        console.warn('[NewsDetail] API fetch warning:', err);
      }

      try {
        const SINGLE_ARTICLE_COLUMNS =
          'id, slug, title, excerpt, description, content, category, tags, image_url, image_urls, read_time, source_name, author_id, is_published, created_at';
        let dbData: any = null;
        let dbError: any = null;

        const bySlugRes = await supabase
          .from('news')
          .select(SINGLE_ARTICLE_COLUMNS)
          .eq('slug', targetSlug)
          .eq('is_published', true)
          .limit(1)
          .maybeSingle();

        dbData = bySlugRes.data;
        dbError = bySlugRes.error;

        if (!dbData && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(targetSlug)) {
          const byIdRes = await supabase
            .from('news')
            .select(SINGLE_ARTICLE_COLUMNS)
            .eq('id', targetSlug)
            .eq('is_published', true)
            .limit(1)
            .maybeSingle();
          dbData = byIdRes.data;
          dbError = byIdRes.error;
        }

        if (dbData && !dbError) {
          const formatted: News = {
            id: dbData.id,
            slug: dbData.slug || dbData.id,
            title: dbData.title,
            excerpt: dbData.excerpt || dbData.description || '',
            description: dbData.description || dbData.excerpt || '',
            content: dbData.content || dbData.description || dbData.excerpt || '',
            category: dbData.category || 'News',
            tags: dbData.tags || ['Broadcasting', 'News'],
            image_url: dbData.image_url || getHighQualityImage(undefined, dbData.category, dbData.title),
            image_urls: dbData.image_urls || (dbData.image_url ? [dbData.image_url] : []),
            author_id: dbData.author_id || 'fidetv_admin',
            is_published: true,
            created_at: dbData.created_at || new Date().toISOString(),
            profiles: {
              id: dbData.author_id || 'fidetv_admin',
              username: 'FideTV News Desk',
              avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=FideTV_NewsDesk',
              created_at: dbData.created_at || new Date().toISOString(),
            },
          };
          setItem(formatted);
          fetchComments(dbData.id);
          fetchLikes(dbData.id);
          fetchRelatedNews(dbData.id);
          setLoading(false);
          return;
        }
      } catch (dbErr) {
        console.warn('[NewsDetail] Supabase direct query warning:', dbErr);
      }

      if (match) {
        setLoading(false);
        fetchComments(match.id);
        fetchLikes(match.id);
        return;
      }

      setNotFound(true);
    } catch (err) {
      console.error('[NewsDetail] Unexpected error in fetchNewsDetail:', err);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedNews = async (currentId: string) => {
    try {
      const cachedList = newsSyncService.getNews().filter((n) => n.id !== currentId);
      if (cachedList.length >= 3) {
        setRelatedNews(cachedList.slice(0, 3));
        return;
      }
      const res = await fetch(`${import.meta.env.VITE_NEWS_API_BASE || ''}/api/news/posts?limit=4`);
      if (res.ok) {
        const payload = await res.json();
        const posts = Array.isArray(payload) ? payload : Array.isArray(payload?.posts) ? payload.posts : [];
        const filtered = posts.filter((p: any) => p.id !== currentId).slice(0, 3);
        if (filtered.length > 0) {
          setRelatedNews(filtered);
          return;
        }
      }
      const { data } = await supabase
        .from('news')
        .select('id, slug, title, excerpt, category, image_url, created_at')
        .eq('is_published', true)
        .neq('id', currentId)
        .order('created_at', { ascending: false })
        .limit(3);
      if (data) setRelatedNews(data as any);
    } catch {}
  };

  const fetchComments = async (newsId: string) => {
    const { data } = await supabase
      .from('comments')
      .select('*, profiles(username, avatar_url, is_verified)')
      .eq('post_id', `news_${newsId}`)
      .order('created_at', { ascending: true });
    if (data) setComments(data as any);
  };

  const fetchLikes = async (newsId: string) => {
    try {
      const { count } = await supabase
        .from('news_likes')
        .select('*', { count: 'exact', head: true })
        .eq('news_id', newsId);
      if (count !== null) setLikesCount(count);
    } catch {}
  };

  const handleLike = async () => {
    if (!user || !item) return;
    try {
      const { error } = await supabase.from('news_likes').insert({ news_id: item.id, user_id: user.id });
      if (!error) {
        setIsLiked(true);
        setLikesCount((prev) => prev + 1);
      }
    } catch {}
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !item || !newComment.trim()) return;
    setSubmittingComment(true);
    const { error } = await supabase.from('comments').insert({
      post_id: `news_${item.id}`,
      author_id: user.id,
      content: newComment,
    });
    if (!error) {
      setNewComment('');
      fetchComments(item.id);
    }
    setSubmittingComment(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0B0E13] flex flex-col items-center justify-center p-8 space-y-4">
        <div className="w-8 h-8 border-2 border-[#1E242E] border-t-[#3B82F6] rounded-full animate-spin" />
        <p className="text-sm text-[#9AA3AF]">Loading article...</p>
      </div>
    );
  }

  if (notFound || !item) {
    const liveArticles: any[] = [];
    if (liveArticles.length > 0) {
      setItem(liveArticles[0]);
      setNotFound(false);
    } else if (false) {
      setItem(AUTO_BLOGS[0] as any);
      setNotFound(false);
    } else {
      return (
        <div className="min-h-screen bg-[#0B0E13] flex flex-col items-center justify-center p-8 space-y-4 text-center">
          <p className="text-sm text-[#9AA3AF]">Article unavailable.</p>
          <Link
            to="/news"
            className="min-h-[44px] px-5 inline-flex items-center justify-center bg-[#F5F7FA] text-[#0B0E13] text-sm font-semibold rounded-[6px]"
          >
            Back to News
          </Link>
        </div>
      );
    }
  }

  const articleContent =
    item.content && item.content.trim().length > 40
      ? item.content
      : `${item.excerpt || item.description}\n\n---\n\n### Story Overview\n\n${item.description || item.excerpt || 'Official reporting from the FideTV News Desk.'}\n\n---\n\n### Broadcast Desk Notes\n\n* **Category**: ${item.category || 'News'}\n* **Source**: FideTV News Desk`;

  const rawCoverImage = item.image_url || (item as any).cover_image;
  const normalizedCoverInput =
    typeof rawCoverImage === 'string' && rawCoverImage.trim().startsWith('/')
      ? `https://fidetv.online${rawCoverImage.trim()}`
      : rawCoverImage;
  const resolvedCoverImage = getHighQualityImage(normalizedCoverInput, item.category, item.title);

  return (
    <div className="min-h-screen bg-[#0B0E13] text-[#F5F7FA] pb-20">
      <SEO
        title={item.title}
        description={item.excerpt || item.description}
        image={resolvedCoverImage}
        url={`/news/${item.slug || item.id}`}
        type="article"
        publishedTime={item.created_at}
        author={item.profiles?.username || 'FideTV News Desk'}
        tags={item.tags || []}
      />

      <div
        className="fixed top-0 left-0 h-0.5 bg-[#3B82F6] z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 md:pt-14">
        <div className="max-w-[760px] mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/news"
              className="min-h-[44px] px-4 inline-flex items-center gap-2 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-sm font-medium text-[#F5F7FA] transition-colors duration-150"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All News</span>
            </Link>

            <span className="text-xs text-[#9AA3AF]">
              {item.category || 'Editorial'} · {formatDateTime(item.created_at)}
            </span>
          </div>

          <h1 className="text-[28px] sm:text-[40px] font-display font-bold text-[#F5F7FA] leading-[1.15]">
            {item.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-[#1E242E]">
            <div className="flex items-center gap-3">
              <img
                src={item.profiles?.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=FideTV'}
                className="w-10 h-10 rounded-full object-cover border border-[#1E242E] bg-[#171D27]"
                alt="Author"
              />
              <div>
                <p className="text-sm font-semibold text-[#F5F7FA]">
                  {item.profiles?.username || 'FideTV News Desk'}
                </p>
                <p className="text-xs text-[#9AA3AF]">{formatDateTime(item.created_at)}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleLike}
                className={cn(
                  'min-h-[44px] px-4 rounded-[6px] bg-[#12161D] border text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150',
                  isLiked
                    ? 'border-[#3B82F6] text-[#3B82F6]'
                    : 'border-[#1E242E] text-[#9AA3AF] hover:border-[#3B82F6] hover:text-[#F5F7FA]'
                )}
              >
                <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
                <span className="tabular-nums">{likesCount}</span>
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="min-h-[44px] px-4 rounded-[6px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-sm font-medium text-[#F5F7FA] inline-flex items-center gap-2 transition-colors duration-150"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedNotice ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>

          <div className="w-full aspect-video rounded-[8px] overflow-hidden border border-[#1E242E] bg-[#12161D]">
            <img
              src={getHighQualityImage(item.image_url || (item as any).cover_image, item.category, item.title)}
              className="w-full h-full object-cover"
              alt={item.title}
              onError={(e) => {
                e.currentTarget.src = getClientContentImage(item.title, item.category);
              }}
            />
          </div>

          {(item.excerpt || item.description) && (
            <div className="p-5 rounded-[8px] bg-[#12161D] border border-[#1E242E]">
              <p className="text-base sm:text-[18px] text-[#F5F7FA] leading-[1.55]">
                {item.excerpt || item.description}
              </p>
            </div>
          )}
<InlineAd slot="" variant="in-article" />
          <article className="prose prose-invert max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ node, ...props }) => (
                  <h2
                    className="text-[28px] font-display font-semibold text-[#F5F7FA] mt-10 mb-4 leading-[1.15]"
                    {...props}
                  />
                ),
                h2: ({ node, ...props }) => (
                  <h2
                    className="text-[28px] font-display font-semibold text-[#F5F7FA] mt-10 mb-4 leading-[1.15]"
                    {...props}
                  />
                ),
                h3: ({ node, ...props }) => (
                  <h3
                    className="text-[20px] font-display font-semibold text-[#F5F7FA] mt-8 mb-3 leading-[1.2]"
                    {...props}
                  />
                ),
                p: ({ node, ...props }) => (
                  <p className="text-[#F5F7FA]/90 text-base leading-[1.6] mb-5" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul className="list-disc pl-6 space-y-2 text-[#F5F7FA]/90 my-5" {...props} />
                ),
                ol: ({ node, ...props }) => (
                  <ol className="list-decimal pl-6 space-y-2 text-[#F5F7FA]/90 my-5" {...props} />
                ),
                li: ({ node, ...props }) => <li className="text-base" {...props} />,
                blockquote: ({ node, ...props }) => (
                  <blockquote
                    className="border-l-2 border-[#3B82F6] pl-4 py-1 my-6 text-[#9AA3AF] bg-[#12161D] rounded-r-[6px]"
                    {...props}
                  />
                ),
                strong: ({ node, ...props }) => <strong className="font-semibold text-[#F5F7FA]" {...props} />,
                a: ({ node, ...props }) => (
                  <a className="text-[#3B82F6] hover:underline font-medium" target="_blank" rel="noopener noreferrer" {...props} />
                ),
              }}
            >
              {articleContent}
            </ReactMarkdown>
          </article>
<InlineAd slot="" />
          {/* Comments */}
          <SectionErrorBoundary sectionName="Article Comments">
            <section className="space-y-6 pt-8 border-t border-[#1E242E]">
              <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA] flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5 text-[#3B82F6]" />
                <span>Comments ({comments.length})</span>
              </h2>

              {user ? (
                <form onSubmit={handleComment} className="space-y-3">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Write a comment..."
                    rows={3}
                    className="w-full p-3.5 rounded-[6px] bg-[#12161D] border border-[#1E242E] text-[#F5F7FA] text-sm placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] resize-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={submittingComment || !newComment.trim()}
                      className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] inline-flex items-center gap-2 disabled:opacity-40"
                    >
                      <Send className="w-4 h-4" />
                      <span>Post Comment</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="p-5 rounded-[8px] bg-[#12161D] border border-[#1E242E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-sm text-[#9AA3AF]">Sign in to join the discussion.</p>
                  <Link
                    to="/auth"
                    className="min-h-[44px] px-5 inline-flex items-center justify-center bg-[#F5F7FA] text-[#0B0E13] text-sm font-semibold rounded-[6px]"
                  >
                    Sign In
                  </Link>
                </div>
              )}

              <div className="space-y-3">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-4 rounded-[8px] bg-[#12161D] border border-[#1E242E] space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={comment.profiles?.avatar_url || 'https://api.dicebear.com/7.x/bottts/svg?seed=user'}
                          className="w-7 h-7 rounded-full border border-[#1E242E]"
                          alt="User"
                        />
                        <span className="text-xs font-semibold text-[#F5F7FA]">
                          {comment.profiles?.username || 'Reader'}
                        </span>
                      </div>
                      <span className="text-xs text-[#9AA3AF]">
                        {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm text-[#F5F7FA]/90">{comment.content}</p>
                  </div>
                ))}
              </div>
            </section>
          </SectionErrorBoundary>
        </div>

        {/* Related Reports */}
        {relatedNews.length > 0 && (
          <SectionErrorBoundary sectionName="Related Articles">
            <section className="space-y-6 pt-12 mt-12 border-t border-[#1E242E]">
              <h2 className="text-[20px] md:text-[28px] font-display font-semibold text-[#F5F7FA]">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/news/${rel.slug || rel.id}`}
                    className="group flex flex-col rounded-[8px] bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] overflow-hidden transition-colors duration-150"
                  >
                    <div className="aspect-video w-full bg-[#171D27] overflow-hidden">
                      <img
                        src={getHighQualityImage(rel.image_url, rel.category, rel.title)}
                        className="w-full h-full object-cover"
                        alt={rel.title}
                        onError={(e) => {
                          e.currentTarget.src = getClientContentImage(rel.title, rel.category);
                        }}
                      />
                    </div>
                    <div className="p-4 space-y-1.5">
                      <p className="text-xs text-[#9AA3AF]">
                        {rel.category || 'Editorial'} · {formatDateTime(rel.created_at)}
                      </p>
                      <h3 className="text-[16px] font-display font-semibold text-[#F5F7FA] leading-[1.25] line-clamp-2">
                        {rel.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </SectionErrorBoundary>
        )}
      </div>
    </div>
  );
}
