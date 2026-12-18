const API='https://fidetv-test-api.fidetvonline.workers.dev';
const FALLBACK='https://fidetv.online/og-share.jpg';
function imgFrom(html){const m=String(html||'').match(/<img[^>]+src=["']([^"']+)["']/i);return m?m[1]:'';}
function abs(u,base){try{return new URL(u,base).href;}catch(e){return FALLBACK;}}
export async function onRequest(context){
 const slug=context.params.slug;
 const page=await context.env.ASSETS.fetch(new URL('/',context.request.url));
 let post=null;
 try{const r=await fetch(API+'/api/news/posts/'+encodeURIComponent(slug));if(r.ok){const d=await r.json();post=d.post||d;}}catch(e){}
 if(!post||!post.title)return page;
 const url='https://fidetv.online/news/'+slug;
 let image=post.image_url||(Array.isArray(post.image_urls)&&post.image_urls[0])||imgFrom(post.content)||imgFrom(post.description)||FALLBACK;
 image=abs(image,post.source_url||url);
 const title=post.title+' | FideTV Media';
 const desc=String(post.excerpt||post.description||post.title).replace(/<[^>]+>/g,'').slice(0,300);
 const set=(sel,val)=>({element(el){el.setAttribute('content',val);}});
 return new HTMLRewriter()
  .on('title',{element(el){el.setInnerContent(title);}})
  .on('meta[property="og:title"]',set('',title))
  .on('meta[property="og:description"]',set('',desc))
  .on('meta[property="og:image"]',set('',image))
  .on('meta[property="og:url"]',set('',url))
  .on('meta[property="og:type"]',set('','article'))
  .on('meta[name="twitter:title"]',set('',title))
  .on('meta[name="twitter:description"]',set('',desc))
  .on('meta[name="twitter:image"]',set('',image))
  .on('meta[name="description"]',set('',desc))
  .on('head',{element(el){el.append('<meta property="og:image:alt" content="'+title.replace(/"/g,'')+'">',{html:true});}})
  .transform(page);
}
