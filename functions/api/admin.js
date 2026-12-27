// GET /api/admin — aggregate stats. If ADMIN_PIN env set, require header x-admin-pin.
export async function onRequest({request,env}){
  if(env?.ADMIN_PIN && request.headers.get('x-admin-pin')!==env.ADMIN_PIN)
    return Response.json({error:'unauthorized'},{status:401,headers:{'cache-control':'no-store'}});
  const origin=new URL(request.url).origin;
  const get=async p=>{try{const r=await fetch(origin+p);return r.ok?await r.json():null}catch{return null}};
  const [health,movies,news,channels]=await Promise.all([get('/api/health'),get('/api/movies'),get('/api/news?limit=5'),get('/api/channels?featured=1')]);
  const m=Array.isArray(movies)?movies:movies?.movies||[];
  const n=Array.isArray(news)?news:news?.articles||[];
  return Response.json({ok:true,ts:new Date().toISOString(),health:!!health?.ok,movies:m.length,news:n.length,featuredChannels:channels?.channels?.length||0,totalChannels:channels?.total||null,latestNews:n.slice(0,5).map(x=>x.title||x.headline),latestMovies:m.slice(0,5).map(x=>x.title)},{headers:{'cache-control':'no-store'}});
}
