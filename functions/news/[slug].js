const API='https://fidetv-test-api.fidetvonline.workers.dev';
const FALLBACK='https://fidetv.online/og-share.jpg';
function imgFrom(h){const m=String(h||'').match(/<img[^>]+src=["']([^"']+)["']/i);return m?m[1]:'';}
export async function onRequest(context){
 const slug=context.params.slug;
 const page=await context.next();
 let post=null;
 try{const r=await fetch(API+'/api/news/posts/'+encodeURIComponent(slug));if(r.ok){const d=await r.json();post=d.post||d;}}catch(e){}
 if(!post||!post.title)return page;
 const url='https://fidetv.online/news/'+slug;
 let image=post.image_url||(Array.isArray(post.image_urls)&&post.image_urls[0])||imgFrom(post.content)||FALLBACK;
 try{image=new URL(image,post.source_url||url).href;}catch(e){image=FALLBACK;}
 const clean=v=>String(v).replace(/ — /g,', ').replace(/—/g,', ');
 const title=clean(post.title)+' | FideTV Media';
 const desc=clean(String(post.excerpt||post.description||post.title)).replace(/<[^>]+>/g,'').slice(0,300);
 const set=v=>({element(el){el.setAttribute('content',v);}});
 return new HTMLRewriter().on('title',{element(el){el.setInnerContent(title);}}).on('meta[property="og:title"]',set(title)).on('meta[property="og:description"]',set(desc)).on('meta[property="og:image"]',set(image)).on('meta[property="og:url"]',set(url)).on('meta[property="og:type"]',set('article')).on('meta[name="twitter:title"]',set(title)).on('meta[name="twitter:description"]',set(desc)).on('meta[name="twitter:image"]',set(image)).on('meta[name="description"]',set(desc)).transform(page);
}
