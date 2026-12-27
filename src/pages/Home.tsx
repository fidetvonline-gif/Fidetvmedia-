import React,{useEffect,useMemo,useState} from 'react';
import {Link} from 'react-router-dom';
type Movie={id:string;title:string;channel:string;thumbnail:string;views?:number;kind?:string;region?:string;category?:string;publishedAt?:string};
type Article={id?:string;slug?:string;title:string;excerpt?:string;description?:string;image?:string;cover?:string;publishedAt?:string;created_at?:string;category?:string};
type Channel={id:string;name:string;category?:string;logo?:string;country?:string};
const fmt=(n=0)=>n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':''+n;
export default function Home(){
 const [movies,setMovies]=useState<Movie[]>([]),[news,setNews]=useState<Article[]>([]),[channels,setChannels]=useState<Channel[]>([]),[total,setTotal]=useState(0),[playing,setPlaying]=useState<number|null>(null),[err,setErr]=useState('');
 useEffect(()=>{(async()=>{
  const get=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw 0;return r.json()};
  try{const [m,n,c]=await Promise.allSettled([get('/api/movies'),get('/api/news?limit=6'),get('/api/channels?limit=12')]);
   if(m.status==='fulfilled')setMovies(m.value.movies||m.value||[]);
   if(n.status==='fulfilled')setNews(Array.isArray(n.value)?n.value:n.value.articles||[]);
   if(c.status==='fulfilled'){setChannels(c.value.channels||[]);setTotal(c.value.total||0)}
  }catch{setErr('Some live updates could not load. Please refresh.')}
 })()},[]);
 const trending=useMemo(()=>[...movies].sort((a,b)=>(b.views||0)-(a.views||0)).slice(0,5),[movies]);
 const day=movies.length?movies[new Date().getDate()%movies.length]:null;
 const cur=playing!==null?movies[playing]:null;
 const share=(t:string,u:string)=>`https://wa.me/?text=${encodeURIComponent(t+' '+u)}`;
 const S:any={page:{background:'#070b14',color:'#fff',minHeight:'100vh',fontFamily:'system-ui'},wrap:{maxWidth:1240,margin:'0 auto',padding:'20px 16px 48px'},grid:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16},card:{background:'#101827',border:'1px solid #22304a',borderRadius:18,overflow:'hidden'},btn:{display:'inline-block',background:'#e11d48',color:'#fff',padding:'11px 18px',borderRadius:999,fontWeight:800,textDecoration:'none',border:0,cursor:'pointer'},ghost:{display:'inline-block',background:'#1e293b',color:'#fff',padding:'11px 18px',borderRadius:999,fontWeight:700,textDecoration:'none'}};
 return <main style={S.page}><div style={S.wrap}>
  <section style={{padding:'42px 0 28px'}}><p style={{color:'#fb7185',fontWeight:900,letterSpacing:2}}>● FIDETV LIVE UPDATES</p>
  <h1 style={{fontSize:'clamp(36px,7vw,72px)',lineHeight:1.02,margin:'10px 0'}}>Movies, Live TV & News — updated in one place.</h1>
  <p style={{color:'#cbd5e1',fontSize:18,maxWidth:760}}>Latest Nollywood movies, breaking stories and live channels, refreshed automatically from FideTV sections.</p>
  <div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:20}}><Link style={S.btn} to="/movies">▶ Watch Movies</Link><Link style={S.ghost} to="/live">📺 Live TV{total?` (${total.toLocaleString()} channels)`:''}</Link><Link style={S.ghost} to="/news">📰 Latest News</Link><a style={S.ghost} target="_blank" href={share('Watch movies, live TV and news on FideTV','https://fidetv.online/')}>WhatsApp Share</a></div>
  {err&&<p style={{color:'#fda4af'}}>{err}</p>}</section>

  {day&&<section style={{...S.card,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',marginBottom:28}}>
   <img src={day.thumbnail} alt="" style={{width:'100%',height:'100%',minHeight:260,objectFit:'cover'}} loading="lazy"/>
   <div style={{padding:26}}><p style={{color:'#fbbf24',fontWeight:900}}>🎬 MOVIE OF THE DAY</p><h2>{day.title}</h2><p style={{color:'#94a3b8'}}>{day.channel} · {fmt(day.views)} views</p>
   <button style={S.btn} onClick={()=>setPlaying(movies.indexOf(day))}>▶ Play now</button>{' '}<a style={S.ghost} target="_blank" href={share(day.title,'https://fidetv.online/movies')}>Share</a></div></section>}

  <h2>🔥 Trending Movies</h2><div style={S.grid}>{trending.map((m,i)=><article key={m.id} style={S.card}>
   <img src={m.thumbnail} alt="" style={{width:'100%',aspectRatio:'16/9',objectFit:'cover'}} loading="lazy"/>
   <div style={{padding:14}}><b>#{i+1} {m.kind==='trailer'?'Trailer':'Full Movie'}</b><h3 style={{fontSize:16}}>{m.title}</h3><p style={{color:'#94a3b8'}}>{m.channel} · {fmt(m.views)} views</p>
   <button style={S.btn} onClick={()=>setPlaying(movies.indexOf(m))}>▶ Play</button></div></article>)}</div>
  <p><Link style={S.ghost} to="/movies">All Movies →</Link></p>

  <h2 style={{marginTop:36}}>📰 Latest News</h2><div style={S.grid}>{news.slice(0,6).map((a,i)=><article key={a.slug||i} style={S.card}>
   {(a.image||a.cover)&&<img src={a.image||a.cover} alt="" style={{width:'100%',aspectRatio:'16/9',objectFit:'cover'}} loading="lazy"/>}
   <div style={{padding:14}}><small style={{color:'#fb7185',fontWeight:800}}>{a.category||'NEWS'}</small><h3 style={{fontSize:17}}>{a.title}</h3><p style={{color:'#94a3b8'}}>{(a.excerpt||a.description||'').slice(0,140)}…</p>
   <Link style={S.ghost} to={a.slug?`/news/${a.slug}`:'/news'}>Read full story</Link></div></article>)}</div>

  <h2 style={{marginTop:36}}>📺 Live TV Featured</h2><div style={S.grid}>{channels.slice(0,8).map(c=><Link key={c.id} to="/live" style={{...S.card,padding:16,color:'#fff',textDecoration:'none'}}>
   {c.logo&&<img src={c.logo} alt="" style={{height:44,objectFit:'contain'}} loading="lazy"/>}<h3 style={{fontSize:16}}>{c.name}</h3><p style={{color:'#94a3b8'}}>{c.category||'Live'} {c.country?`· ${c.country}`:''}</p><b style={{color:'#fb7185'}}>● Watch live</b></Link>)}</div>

  <h2 style={{marginTop:36}}>More on FideTV</h2><div style={S.grid}>
   {[['🎥 FideSpace','Meetings, watch parties, polls & whiteboard','/fidespace'],['💾 FideSave','Preview media and save your direct files','/fidesave'],['🛠 Services','Websites, livestreaming & media production','/services'],['📱 Download App','Get FideTV on your phone','/download']].map(x=><Link key={x[2]} to={x[2]} style={{...S.card,padding:20,color:'#fff',textDecoration:'none'}}><h3>{x[0]}</h3><p style={{color:'#94a3b8'}}>{x[1]}</p><b>Open →</b></Link>)}
  </div>
  <section style={{...S.card,padding:24,marginTop:28}}><h2>Follow FideTV</h2><p style={{color:'#cbd5e1'}}>Daily movies, news and entertainment on our Pages — no inflated numbers, just fresh updates.</p>
  <div style={{display:'flex',gap:10,flexWrap:'wrap'}}><a style={S.ghost} target="_blank" href="https://facebook.com/Fidetvmedia">FIDE TV Facebook</a><a style={S.ghost} target="_blank" href="https://www.instagram.com/fidelissibe/">Instagram</a><a style={S.ghost} target="_blank" href="https://www.tiktok.com/@fidelissibe">TikTok</a></div></section>
 </div>
 {cur&&<div role="dialog" aria-label="Movie playlist player" style={{position:'fixed',inset:0,background:'rgba(0,0,0,.92)',zIndex:50,padding:16,overflow:'auto'}}>
  <div style={{maxWidth:1100,margin:'0 auto'}}><div style={{display:'flex',justifyContent:'space-between',gap:10}}><h3>🎬 {cur.title}</h3><button style={S.ghost} onClick={()=>setPlaying(null)}>✕ Close</button></div>
  <iframe key={cur.id} title={cur.title} src={`https://www.youtube-nocookie.com/embed/${cur.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`} style={{width:'100%',aspectRatio:'16/9',border:0,borderRadius:16}} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>
  <div style={{display:'flex',gap:10,marginTop:12,flexWrap:'wrap'}}><button style={S.ghost} onClick={()=>setPlaying(p=>p!==null?(p-1+movies.length)%movies.length:p)}>⏮ Previous</button>
  <button style={S.btn} onClick={()=>setPlaying(p=>p!==null?(p+1)%movies.length:p)}>Next ⏭</button>
  <a style={S.ghost} target="_blank" href={share(cur.title,'https://fidetv.online/movies')}>WhatsApp Share</a></div>
  <h4>Up next</h4>{movies.slice((playing||0)+1,(playing||0)+6).map(m=><button key={m.id} onClick={()=>setPlaying(movies.indexOf(m))} style={{display:'block',width:'100%',textAlign:'left',background:'#101827',color:'#fff',border:'1px solid #22304a',borderRadius:12,padding:12,marginBottom:8,cursor:'pointer'}}>{m.title} — {m.channel}</button>)}
  </div></div>}
 </main>;
}
