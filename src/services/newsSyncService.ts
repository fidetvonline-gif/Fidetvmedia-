import { News as NewsType } from '@/types';
import { safeLocalStorage } from '@/lib/storage';
import { storyCover, storyImages } from '@/lib/articleMedia';
import AUTO_BLOGS from '@/data/auto_blogs.json';

type NewsChangeListener = (news: NewsType[]) => void;

export interface PaginatedNewsResponse {
  posts: NewsType[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories?: string[];
  lastSync?: string | null;
}

const CLIENT_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes client-side cache cooldown
const DEFAULT_PAGE_SIZE = 24;
const MAX_PAGE_SIZE = 30;
const NEWS_API_BASE = import.meta.env.VITE_NEWS_API_BASE || '';

class NewsSyncService {
  private static instance: NewsSyncService | null = null;
  private currentNews: NewsType[] = [];
  private listeners: Set<NewsChangeListener> = new Set();
  private isInitialized = false;
  private isSyncing = false;
  private lastSyncTime: string | null = null;
  private lastFetchedAt = 0;
  private pageCache = new Map<string, { data: PaginatedNewsResponse; fetchedAt: number }>();

  private constructor() {
    safeLocalStorage.removeItem('fidetv_live_blogs_v3');
    this.currentNews = this.loadInitialNews();
  }

  public static getInstance(): NewsSyncService {
    if (!NewsSyncService.instance) {
      NewsSyncService.instance = new NewsSyncService();
    }
    return NewsSyncService.instance;
  }

  private loadInitialNews(): NewsType[] {
    const seed = Array.isArray(AUTO_BLOGS) ? (AUTO_BLOGS as any[]) : [];
    return seed.slice(0, MAX_PAGE_SIZE).map((r) => this.formatListRecord(r));
  }

  /**
   * Initializes news service once per session using cached server API (no polling, no Supabase realtime).
   */
  public init() {
    if (this.isInitialized) return;
    this.isInitialized = true;
    void this.refreshNews(false);
  }

  private formatListRecord(record: any): NewsType {
    const slug =
      record.slug ||
      record.title
        ?.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') ||
      record.id;
    const excerpt = record.excerpt || record.description || '';
    return {
      id: record.id,
      slug,
      title: record.title,
      excerpt,
      description: record.description || excerpt,
      // List items intentionally omit full body content to minimize payload egress
      content: '',
      category: record.category || 'News',
      tags: Array.from(new Set(record.tags || ['Broadcasting', 'News'])),
      // Only the story's own media — never a stock stand-in picture.
      image_url: storyCover(record),
      image_urls: storyImages(record),
      video_url: record.video_url || undefined,
      youtube_id: record.youtube_id || undefined,
      source_url: record.source_url || undefined,
      author_id: record.author_id || 'fidetv_admin',
      is_published: record.is_published ?? true,
      created_at: record.created_at || record.published_at || new Date().toISOString(),
      read_time: record.read_time,
      source_name: record.source_name,
      profiles: record.profiles || {
        username: 'FideTV News Desk',
        avatar_url: 'https://api.dicebear.com/7.x/bottts/svg?seed=FideTV_NewsDesk',
      },
    } as NewsType;
  }

  /**
   * Fetch cached paginated news list from backend /api/news/posts (never queries Supabase directly).
   */
  public async fetchPaginatedNews(params?: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    force?: boolean;
  }): Promise<PaginatedNewsResponse> {
    const page = Math.max(1, params?.page || 1);
    const limit = Math.min(Math.max(1, params?.limit || DEFAULT_PAGE_SIZE), MAX_PAGE_SIZE);
    const category = params?.category && params.category !== 'All' ? params.category : '';
    const search = params?.search?.trim() || '';
    const force = Boolean(params?.force);

    const cacheKey = `${page}:${limit}:${category}:${search}`;
    const now = Date.now();
    const cached = this.pageCache.get(cacheKey);
    if (!force && cached && now - cached.fetchedAt < CLIENT_CACHE_TTL_MS) {
      return cached.data;
    }

    const qs = new URLSearchParams();
    qs.set('page', String(page));
    qs.set('limit', String(limit));
    if (category) qs.set('category', category);
    if (search) qs.set('search', search);
    if (force) qs.set('refresh', 'true');

    try {
      const res = await fetch(`/api/news/posts?${qs.toString()}`, force ? { cache: 'no-store' } : undefined);
      if (res.ok) {
        const data = await res.json();
        const rawPosts = Array.isArray(data?.posts) ? data.posts : Array.isArray(data) ? data : [];
        const formattedPosts = rawPosts.map((r: any) => this.formatListRecord(r));
        const total = typeof data?.total === 'number' ? data.total : formattedPosts.length;
        const totalPages =
          typeof data?.totalPages === 'number'
            ? data.totalPages
            : Math.max(1, Math.ceil(total / limit));

        const result: PaginatedNewsResponse = {
          posts: formattedPosts,
          total,
          page: typeof data?.page === 'number' ? data.page : page,
          limit,
          totalPages,
          categories: data?.categories,
          lastSync: data?.lastSync || new Date().toISOString(),
        };

        if (this.pageCache.size > 40) this.pageCache.clear();
        this.pageCache.set(cacheKey, { data: result, fetchedAt: now });

        if (!category && !search && page === 1 && formattedPosts.length > 0) {
          this.currentNews = formattedPosts;
          this.lastFetchedAt = now;
          this.lastSyncTime = result.lastSync || new Date().toISOString();
          this.notifyListeners();
        }

        return result;
      }
    } catch (e) {
      console.warn('[NewsSyncService] Cached /api/news/posts fetch warning:', e);
    }

    // Fallback to in-memory seed if API is unreachable
    const fallbackPool = this.currentNews.length > 0 ? this.currentNews : this.loadInitialNews();
    const total = fallbackPool.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    return {
      posts: fallbackPool.slice(start, start + limit),
      total,
      page,
      limit,
      totalPages,
    };
  }

  /**
   * Fetch cached news headlines from server API (respects 5-min client cache & 600s CDN cache).
   */
  public async refreshNews(force = false): Promise<NewsType[]> {
    const now = Date.now();
    if (!force && this.lastFetchedAt > 0 && now - this.lastFetchedAt < CLIENT_CACHE_TTL_MS && this.currentNews.length > 0) {
      return this.currentNews;
    }
    if (this.isSyncing && !force) return this.currentNews;
    this.isSyncing = true;

    try {
      const result = await this.fetchPaginatedNews({
        page: 1,
        limit: DEFAULT_PAGE_SIZE,
        force,
      });

      if (result.posts.length > 0) {
        this.currentNews = result.posts;
        this.lastFetchedAt = Date.now();
        this.lastSyncTime = result.lastSync || new Date().toISOString();
      } else if (this.currentNews.length === 0) {
        this.currentNews = this.loadInitialNews();
      }

      this.notifyListeners();
      return this.currentNews;
    } finally {
      this.isSyncing = false;
    }
  }

  /**
   * Manual admin/user refresh trigger via server sync endpoint.
   */
  public async triggerFullSync(): Promise<{ success: boolean; message: string; count: number }> {
    try {
      const res = await fetch(`${NEWS_API_BASE}/api/news/sync`, { method: 'POST' });
      const data = await res.json();
      this.pageCache.clear();
      await this.refreshNews(true);
      return {
        success: data.success ?? true,
        message: data.message || 'News synchronization completed successfully.',
        count: this.currentNews.length,
      };
    } catch (err: any) {
      await this.refreshNews(false);
      return {
        success: false,
        message: err.message || 'Sync failed',
        count: this.currentNews.length,
      };
    }
  }

  public getNews(): NewsType[] {
    return this.currentNews;
  }

  public getLastSyncTime(): string | null {
    return this.lastSyncTime;
  }

  public subscribe(listener: NewsChangeListener): () => void {
    this.listeners.add(listener);
    listener(this.currentNews);

    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((listener) => {
      try {
        listener(this.currentNews);
      } catch (e) {
        console.error('[NewsSyncService] Error in listener callback:', e);
      }
    });
  }

  public destroy() {
    this.listeners.clear();
    this.pageCache.clear();
    this.isInitialized = false;
  }
}

export const newsSyncService = NewsSyncService.getInstance();
