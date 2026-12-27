// GET /api/admin — FideTV admin aggregate: real stats + endpoint health checks.
// If ADMIN_PIN env set, require header x-admin-pin. No secrets returned.
const CHECKS = ['/api/health','/api/movies','/api/news?limit=5','/api/channels?featured=1','/api/youtube/content','/feed','/sitemap.xml','/robots.txt'];
function countBy(arr,key){const o={};for(const x of arr||[]){const k=x?.[key]||'Other';o[k]=(o[k]||0)+1}return o}
export async function onRequest({request,env}){
  if(env?.ADMIN_PIN && request.headers.get('x-admin-pin')!==env.ADMIN_PIN)
    return Response.json({error:'unauthorized'},{status:401,headers:{'cache-control':'no-store'}});
  const origin=new URL(request.url).origin;
  const probe=async p=>{const t=Date.now();try{const r=await fetch(origin+p);const ms=Date.now()-t;
    let data=null; const ct=r.headers.get('content-type')||'';
    if(ct.includes('json')){try{data=await r.json()}catch{}} else {try{await r.text()}catch{}}
    return {path:p,status:r.status,ok:r.ok,ms,data};}catch(e){return {path:p,status:0,ok:false,ms:Date.now()-t,error:'unreachable'}}};
  const results=await Promise.all(CHECKS.map(probe));
  const byPath=Object.fromEntries(results.map(r=>[r.path,r]));
  const moviesRaw=byPath['/api/movies']?.data; const movies=Array.isArray(moviesRaw)?moviesRaw:moviesRaw?.movies||[];
  const newsRaw=byPath['/api/news?limit=5']?.data; const news=Array.isArray(newsRaw)?newsRaw:newsRaw?.articles||[];
  const ch=byPath['/api/channels?featured=1']?.data; const channels=ch?.channels||[];
  const checks=results.map(({data,...r})=>r);
  const healthy=checks.filter(c=>c.ok).length;
  return Response.json({
    ok:healthy===checks.length, ts:new Date().toISOString(),
    health:!!byPath['/api/health']?.data?.ok,
    checks, healthyChecks:healthy, totalChecks:checks.length,
    movies:movies.length, moviesByRegion:countBy(movies,'region'), moviesByKind:countBy(movies,'kind'),
    movieChannels:Object.keys(countBy(movies,'channel')).length,
    news:news.length, featuredChannels:channels.length, totalChannels:ch?.total||null,
    channelsByCategory:countBy(channels,'category'),
    channelsWithCover:channels.filter(c=>c.cover||c.logo).length,
    latestNews:news.slice(0,8).map(x=>({title:x.title||x.headline,url:x.url||x.link||'/news'})),
    latestMovies:movies.slice(0,8).map(x=>({title:x.title,channel:x.channel,region:x.region,kind:x.kind,url:x.watchUrl||'/movies'})),
    featuredLive:channels.slice(0,12).map(c=>({name:c.name,category:c.category,logo:c.logo||c.cover||null,official:c.official||c.fallback||null})),
    blog:{page:'FideTv Blog',pageId:'100227588468337',cadence:'every 2 hours, up to 10 stories',note:'Queue state lives in the autopost job; check Page for latest posts.'},
    pages:[
      {name:'FIDE TV',id:'101086298763881'},{name:'Nollywood Vibes',id:'111280965214714'},
      {name:'FideTv Blog',id:'100227588468337'}],
    system:{runtime:'Cloudflare Pages + Functions',cache:'admin no-store',pinProtected:!!env?.ADMIN_PIN}
  },{headers:{'cache-control':'no-store'}});
}
