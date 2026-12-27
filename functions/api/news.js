const dec=s=>(s||'').replace(/<!\[CDATA\[|\]\]>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
const tag=(x,t)=>dec((x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`))||[])[1]);
export async function onRequestGet({request}){
 const limit=Math.min(50,Math.max(1,+new URL(request.url).searchParams.get('limit')||10));
 try{
  const r=await fetch(new URL('/feed',request.url)); const xml=await r.text();
  const items=[...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0,limit).map(m=>{const x=m[1],link=tag(x,'link');
   return{id:link.split('/').pop(),slug:link.split('/').pop(),title:tag(x,'title'),description:tag(x,'description'),excerpt:tag(x,'description'),category:tag(x,'category')||'News',image_url:(x.match(/<media:content[^>]+url="([^"]+)"/)||x.match(/<enclosure[^>]+url="([^"]+)"/)||[])[1]||'',created_at:tag(x,'pubDate'),url:link};});
  return Response.json(items,{headers:{'cache-control':'public,max-age=300'}});
 }catch{return Response.json([],{headers:{'cache-control':'no-store'}});}
}
