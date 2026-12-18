// Shared full-text extraction: JSON-LD articleBody, og:description, article/main paragraphs.
function decode(s){return String(s||'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ');}
function clean(s){return decode(s).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();}
export async function extractFull(url,rss){
  let best=rss||'';
  try{
    const r=await fetch(url,{headers:{'user-agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36 FideTVBot/1.0',accept:'text/html'},signal:AbortSignal.timeout(8000)});
    if(!r.ok)if(clean(best).length<300){try{const u=new URL(url);let alt='';if(u.hostname.includes('premiumtimesng')){const slug=u.pathname.split('/').filter(Boolean).pop().replace(/\.html$/,'').replace(/^\d+-/,'');alt='https://www.premiumtimesng.com/wp-json/wp/v2/posts?slug='+encodeURIComponent(slug);}else if(u.hostname.includes('aljazeera')){alt=url+(url.includes('?')?'&':'?')+'output=1';}if(alt){const r2=await fetch(alt,{headers:{'user-agent':'Mozilla/5.0'},signal:AbortSignal.timeout(8000)});if(r2.ok){const t2=await r2.text();let cand='';try{const j=JSON.parse(t2);if(j[0]&&j[0].content)cand=clean(j[0].content.rendered);}catch(e){const ps=[...t2.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1])).filter(x=>x.length>60);cand=ps.join(' ');}if(cand.length>clean(best).length)best=cand;}}}catch(e){}} return clean(best).slice(0,20000);
    let html=(await r.text()).slice(0,1500000);const texts=[];const raw=html;html=html.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ');
    const ld=raw.match(/"articleBody"\s*:\s*"((?:\\.|[^"\\])*)"/);
    if(ld){try{texts.push(JSON.parse('"'+ld[1]+'"'));}catch(e){texts.push(ld[1]);}}
    const og=html.match(/property="og:description"[^>]*content="([^"]+)"/i)||html.match(/content="([^"]+)"[^>]*property="og:description"/i);
    if(og)texts.push(og[1]);
    const paras=[],re=/<p[^>]*>([\s\S]*?)<\/p>/gi;let m;
    while((m=re.exec(html))&&paras.join(' ').length<20000){const t=clean(m[1]);if(t.length>60&&!/Subscribe:|E-Paper|PunchNG Menu|-->|Detty December|window\.|addEventListener|Copyright|All rights reserved|Follow us on/.test(t))paras.push(t);}
    if(paras.length)texts.push(paras.join(' '));
    texts.forEach(function(t){t=clean(t);if(t.length>best.length)best=t;});
  }catch(e){}
  if(clean(best).length<300){try{const u=new URL(url);let alt='';if(u.hostname.includes('premiumtimesng')){const slug=u.pathname.split('/').filter(Boolean).pop().replace(/\.html$/,'').replace(/^\d+-/,'');alt='https://www.premiumtimesng.com/wp-json/wp/v2/posts?slug='+encodeURIComponent(slug);}else if(u.hostname.includes('aljazeera')){alt=url+(url.includes('?')?'&':'?')+'output=1';}if(alt){const r2=await fetch(alt,{headers:{'user-agent':'Mozilla/5.0'},signal:AbortSignal.timeout(8000)});if(r2.ok){const t2=await r2.text();let cand='';try{const j=JSON.parse(t2);if(j[0]&&j[0].content)cand=clean(j[0].content.rendered);}catch(e){const ps=[...t2.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x=>clean(x[1])).filter(x=>x.length>60);cand=ps.join(' ');}if(cand.length>clean(best).length)best=cand;}}}catch(e){}} return clean(best).slice(0,20000);
}
export async function backfillFull(env,url){
  const limit=Math.min(25,Math.max(1,parseInt(url.searchParams.get('limit')||'25',10)||25));const offset=Math.max(0,parseInt(url.searchParams.get('offset')||'0',10)||0);const force=url.searchParams.get('force')||'0';
  const res=await env.DB.prepare("SELECT id,slug,title,excerpt,description,content,source_url FROM news WHERE source_url IS NOT NULL AND ((length(coalesce(content,''))<300 OR excerpt LIKE '%Subscribe:%' OR content LIKE '%PunchNG Menu%') OR ?='1') ORDER BY published_at DESC LIMIT ? OFFSET ?").bind(force,limit,offset).all();
  let updated=0,skipped=0,supa=0;
  for(const row of res.results||[]){
    const nav=/Subscribe:|PunchNG Menu/.test(row.content||row.excerpt||'');const full=await extractFull(row.source_url,nav?'':(row.content||row.description||row.excerpt||''));
    if(full.length>=300&&(nav||force==='1'||full.length>(row.content||'').length)){
      await env.DB.prepare("UPDATE news SET content=?,excerpt=?,description=?,updated_at=datetime('now') WHERE id=?").bind(full,full.slice(0,280),full.slice(0,600),row.id).run();
      updated++;
      try{const pr={ok:false};if(false)await fetch('https://gdjbqqfekgzmylgwaaso.supabase.co/rest/v1/news?source_url=eq.'+encodeURIComponent(row.source_url),{method:'PATCH',headers:{Prefer:'return=representation',apikey:'sb_publishable_5wwzjE-XRemLDeU4XCxVKw_2F7yyhgr','content-type':'application/json',prefer:'return=minimal'},body:JSON.stringify({content:full,excerpt:full.slice(0,280),description:full.slice(0,600)})});if(pr.ok)supa++;}catch(e){}
    }else skipped++;
  }
  return{ok:true,checked:(res.results||[]).length,updated:updated,supabase_updated:supa,skipped:skipped};
}
