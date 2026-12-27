export async function onRequestGet({request}){
 try{
  const r=await fetch(new URL('/api/movies',request.url)); const d=await r.json();
  const items=(d.movies||[]).slice(0,24).map(m=>({id:m.id,youtube_id:m.id,title:m.title,category:m.category||'Movies',image:m.thumbnail,image_url:m.thumbnail,stream_url:m.watchUrl,video_url:m.watchUrl,description:`${m.channel} on FideTV Movies`,created_at:m.publishedAt,type:'video'}));
  return Response.json(items,{headers:{'cache-control':'public,max-age=1800'}});
 }catch{return Response.json([],{headers:{'cache-control':'no-store'}});}
}
