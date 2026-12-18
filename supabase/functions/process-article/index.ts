import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { load } from 'https://esm.sh/cheerio@1.0.0';
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
function clean(s: string) { return String(s || '').replace(/\s+/g, ' ').trim(); }
async function extractFull(url: string, rss: string) {
  let best = rss || '';
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 FideTVBot/1.0', accept: 'text/html' }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) return { text: best.slice(0, 20000), title: '', image: '' };
    const html = (await r.text()).slice(0, 1500000);
    const $ = load(html);
    const texts: string[] = [];
    $('script[type="application/ld+json"]').each((_, el) => { try { const j = JSON.parse($(el).text()); const arr = Array.isArray(j) ? j : [j]; arr.forEach((x: any) => { if (x.articleBody) texts.push(x.articleBody); if (Array.isArray(x['@graph'])) x['@graph'].forEach((y: any) => { if (y.articleBody) texts.push(y.articleBody); }); }); } catch (_) {} });
    const og = $('meta[property="og:description"]').attr('content'); if (og) texts.push(og);
    const paras = $('article p, main p, .entry-content p, .article-body p, p').map((_, el) => clean($(el).text())).get().filter((t: string) => t.length > 60);
    if (paras.length) texts.push(paras.join('\n\n'));
    texts.forEach((t) => { t = clean(t); if (t.length > best.length) best = t; });
    return { text: best.slice(0, 20000), title: clean($('h1').text()) || $('meta[property="og:title"]').attr('content') || '', image: $('meta[property="og:image"]').attr('content') || '' };
  } catch (_) { return { text: best.slice(0, 20000), title: '', image: '' }; }
}
Deno.serve(async (_req) => {
  const { data: job, error: claimError } = await supabase.rpc('claim_news_job');
  if (claimError) return new Response(JSON.stringify({ success: false, message: 'Claim error' }), { status: 500 });
  if (!job || job.length === 0) return new Response(JSON.stringify({ success: false, message: 'No jobs available' }), { status: 200 });
  const article = job[0];
  try {
    const rss = clean((article as any).content || (article as any).description || (article as any).excerpt || '');
    const got = await extractFull(article.url, rss);
    const title = got.title || (article as any).title || 'Untitled';
    const content = got.text;
    const rawSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').substring(0, 80) || `article-${Date.now()}`;
    const { data: ex } = await supabase.from('news').select('slug').eq('source_url', article.url).maybeSingle(); const slug = ex?.slug || (article as any).slug || `${rawSlug}-${Math.random().toString(36).substring(2, 7)}`;
    const excerpt = content ? content.substring(0, 280).trim() : '';
    const { error: insertError } = await supabase.from('news').upsert({ title, excerpt, description: content.substring(0, 600), content: content.substring(0, 20000), image_url: got.image || 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?q=80&w=800', slug, is_published: true, category: (article as any).category || 'Global News & Culture', source_name: (article as any).source_name || 'FideTV Wire', source_url: article.url, read_time: '4 min read', created_at: new Date().toISOString() }, { onConflict: 'slug' });
    if (insertError) throw insertError;
    if (content.length < 300) {
      await supabase.from('news_queue').update({ status: 'failed' }).eq('id', article.id);
      return new Response(JSON.stringify({ success: true, slug, content_length: content.length, retry: true }), { status: 200 });
    }
    await supabase.from('news_queue').delete().eq('id', article.id);
    return new Response(JSON.stringify({ success: true, slug, content_length: content.length }), { status: 200 });
  } catch (e) {
    await supabase.from('news_queue').update({ status: 'failed' }).eq('id', article.id);
    return new Response(JSON.stringify({ success: false, message: String(e) }), { status: 500 });
  }
});
