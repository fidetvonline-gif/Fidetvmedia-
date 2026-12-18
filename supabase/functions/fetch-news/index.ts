import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
const NEWS_SOURCES = [
  { name: 'Channels Television Nigeria', url: 'https://www.channelstv.com/feed/', category: 'National News' },
  { name: 'Vanguard Nigeria News', url: 'https://www.vanguardngr.com/feed/', category: 'Nigerian News' },
  { name: 'Punch Nigeria Wire', url: 'https://punchng.com/feed/', category: 'News' },
  { name: 'Premium Times', url: 'https://www.premiumtimesng.com/feed', category: 'Nigerian News' },
  { name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', category: 'World' },
  { name: 'CNN', url: 'http://rss.cnn.com/rss/edition.rss', category: 'World' },
  { name: 'The Guardian', url: 'https://www.theguardian.com/world/rss', category: 'World' },
  { name: 'Tech & Digital Innovation', url: 'https://feeds.bbci.co.uk/news/technology/rss.xml', category: 'Technology' },
  { name: 'Entertainment & Arts Wire', url: 'https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml', category: 'Entertainment' },
  { name: 'Media Tech Disruptions', url: 'https://techcrunch.com/feed/', category: 'Technology' }
];
function tag(xml: string, name: string) { const m = xml.match(new RegExp('<' + name + '[^>]*>([\s\S]*?)</' + name + '>', 'i')); return m ? m[1].split('<![CDATA[').join('').split(']]>').join('').trim() : ''; } function clean(s: string) { return (s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim(); }
function clean(s: string) { return (s || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); } Deno.serve(async (_req) => {
  const items: any[] = [];
  for (const source of NEWS_SOURCES) {
    try {
      const resp = await fetch(source.url, { headers: { 'User-Agent': 'Mozilla/5.0 FideTVBot/1.0' }, signal: AbortSignal.timeout(10000) });
      if (!resp.ok) continue;
      const xml = await resp.text();
      const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || [];
      for (const block of blocks.slice(0, 12)) {
        const url = clean(tag(block, 'link'));
        if (!url.startsWith('http')) continue;
        const description = clean(tag(block, 'description')).slice(0, 600);
        const content = clean(tag(block, 'content:encoded') || tag(block, 'description')).slice(0, 20000);
        const img = block.match(/<media:content[^>]*url="([^"]+)"/i) || block.match(/<enclosure[^>]*url="([^"]+)"/i);
        items.push({ url, source_name: source.name, title: clean(tag(block, 'title')).slice(0, 300), description, content, category: clean(tag(block, 'category')) || source.category, image_url: img ? img[1] : '', status: 'pending' });
      }
    } } catch (e) { console.error('Error fetching ' + source.name, e); }
  }
  } const { error } = await supabase.from('news_queue').upsert(items, { onConflict: 'url', ignoreDuplicates: true });
  if (error) return new Response(JSON.stringify({ success: false, error }), { status: 500 });
  return new Response(JSON.stringify({ success: true, added: items.length }), { status: 200 });
});
