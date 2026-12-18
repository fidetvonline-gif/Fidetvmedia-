const API='https://fidetv-test-api.fidetvonline.workers.dev';
const FALLBACK='https://fidetv.online/og-share.jpg';
const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function imgFrom(h){const m=String(h||'').match(/<img[^>]+src=["']([^"']+)["']/i);return m?m[1]:'';}
function setMeta(html,attr,key,val){const re=new RegExp('(<meta[^>]+'+attr+'=["']'+key.replace(/:/g,'\\:')+'["'][^>]*content=["'])[^"']*(["'])','i');if(re.test(html))return html.replace(re,'$1'+esc(val)+'$2');const re2=new RegExp('(<meta[^>]+content=["'])[^"']*(["'][^>]*'+attr+'=["']'+key+'["'])','i');return html.replace(re2,'$1'+esc(val)+'$2');}
export async function onRequest(context){
 const slug=context.params.slug;
 const asset=await context.env.ASSETS.fetch(new URL('/index.html',context.request.url));
 let html=await asset.text();
 let post=null;
 try{const r=await fetch(API+'/api/news/posts/'+encodeURIComponent(slug));if(r.ok){const d=await r.json();post=d.post||d;}}catch(e){}
 if(post&&post.title){
  const url='https://fidetv.online/news/'+slug;
  let image=post.image_url||(Array.isArray(post.image_urls)&&post.image_urls[0])||imgFrom(post.content)||FALLBACK;
  try{image=new URL(image,post.source_url||url).href;}catch(e){image=FALLBACK;}
  const title=post.title+' | FideTV Media';
  const desc=String(post.excerpt||post.description||post.title).replace(/<[^>]+>/g,'').slice(0,300);
  html=html.replace(/<title>[^<]*<\/title>/i,'<title>'+esc(title)+'</title>');
  html=setMeta(html,'property','og:title',title);
  html=setMeta(html,'property','og:description',desc);
  html=setMeta(html,'property','og:image',image);
  html=setMeta(html,'property','og:url',url);
  html=setMeta(html,'property','og:type','article');
  html=setMeta(html,'name','twitter:title',title);
  html=setMeta(html,'name','twitter:description',desc);
  html=setMeta(html,'name','twitter:image',image);
  html=setMeta(html,'name','description',desc);
 }
 return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'public, max-age=300'}});
}
