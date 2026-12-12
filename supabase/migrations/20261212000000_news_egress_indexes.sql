-- Migration: Add published_at and egress-optimizing indexes for public.news
-- Idempotent: safe to run repeatedly in Supabase SQL Editor.

ALTER TABLE public.news
  ADD COLUMN IF NOT EXISTS published_at TIMESTAMP WITH TIME ZONE DEFAULT now();

UPDATE public.news
  SET published_at = COALESCE(published_at, created_at, now())
  WHERE published_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_news_published_at_desc
  ON public.news (published_at DESC);

CREATE INDEX IF NOT EXISTS idx_news_created_at_desc
  ON public.news (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_news_slug
  ON public.news (slug);

CREATE INDEX IF NOT EXISTS idx_news_category
  ON public.news (category);

CREATE INDEX IF NOT EXISTS idx_news_is_published_created_at_desc
  ON public.news (is_published, created_at DESC)
  WHERE is_published = true;

CREATE INDEX IF NOT EXISTS idx_news_is_published_category_created_at_desc
  ON public.news (is_published, category, created_at DESC)
  WHERE is_published = true;
