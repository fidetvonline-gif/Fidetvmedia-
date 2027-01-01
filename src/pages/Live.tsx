import {useEffect,useMemo,useRef,useState} from 'react';
import DirectStreamLive from '@/components/DirectStreamLive';
import FideTVFacebookLive from '@/components/FideTVFacebookLive';
import FEATURED_FALLBACK from '@/data/featured-live-channels.json';
type Channel={id:string;name:string;category?:string;country?:string;url:string;logo?:string;cover?:string;stream_type?:string;featured?:boolean;official?:string};
const S:any={page:{background:'#070b14',color:'#fff',minHeight:'100vh',fontFamily:'system-ui'},wrap:{maxWidth:1280,margin:'0 auto',padding:'18px 14px 56px'},card:{background:'#101827',border:'1px solid #22304a',borderRadius:16,padding:14,textAlign:'left',color:'#fff',cursor:'pointer',width:'100%'},chip:{background:'#1e293b',color:'#fff',border:'1px solid #334155',padding:'8px 14px',borderRadius:999,cursor:'pointer',fontWeight:700,whiteSpace:'nowrap'},btn:{background:'#e11d48',color:'#fff',border:0,padding:'10px 16px',borderRadius:999,fontWeight:800,cursor:'pointer',textDecoration:'none',display:'inline-block'}};
export default function Live(){
 const initialCat=(()=>{try{const c=new URLSearchParams(window.location.search).get('category');return c?c[0].toUpperCase()+c.slice(1).toLowerCase():'Featured'}catch{return 'Featured'}})();
 const [featured,setFeatured]=useState<Channel[]>([]),[all,setAll]=useState<Channel[]>([]),[cur,setCur]=useState<Channel|null>(null),[q,setQ]=useState(''),[cat,setCat]=useState(initialCat),[err,setErr]=useState(''),[note,setNote]=useState(''),[favs,setFavs]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('fidetv-live-favs')||'[]')}catch{return[]}});
 const videoRef=useRef<HTMLVideoElement>(null);
 const [pipNote,setPipNote]=useState('');
 // Pop-out: stays on screen when the visitor leaves the tab/app.
 // Direct streams use video PiP; YouTube embeds use Document PiP
 // where the browser supports it. Honest note otherwise.
 const popOut=async()=>{
   try{
     const v:any=videoRef.current;
     if(v&&document.pictureInPictureEnabled){await v.requestPictureInPicture();return}
     const dp:any=(window as any).documentPictureInPicture;
     if(dp&&cur){const win=await dp.requestWindow({width:420,height:240});
       win.document.body.style.cssText='margin:0;background:#000';
       const f=win.document.createElement('iframe');
       f.src=cur.url;f.style.cssText='width:100%;height:100%;border:0';
       f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;
       win.document.body.appendChild(f);return}
     setPipNote('Pop-out is not supported in this browser. Use fullscreen, or the FideTV app.');
   }catch{setPipNote('Pop-out could not start here. Use fullscreen, or the FideTV app.')}
 };
 useEffect(()=>{(async()=>{try{
   const bust='&_='+Date.now();const [f,a]=await Promise.all([fetch('/api/channels?featured=1'+bust,{cache:'no-store'}).then(r=>r.json()).catch(()=>({})),fetch('/api/channels?limit=10000'+bust,{cache:'no-store'}).then(r=>r.json()).catch(()=>({}))]);
   const fc=(f.channels?.length?f.channels:FEATURED_FALLBACK) as Channel[];const rest=(a.channels||[]).filter((c:Channel)=>!fc.some(x=>x.id===c.id));setFeatured(fc);setAll([...fc,...rest]);const pool=[...fc,...rest];const wanted=initialCat==='Featured'?fc[0]:pool.filter(c=>(c.category||'Live')===initialCat).sort((x,y)=>Number(y.id==='ng-sportytv')-Number(x.id==='ng-sportytv')||Number(!!y.featured)-Number(!!x.featured))[0];setCur(wanted||fc[0]||null);
 }catch{setErr('Live channels could not load. Please refresh.')}})()},[]);
 useEffect(()=>{ // HLS playback (native Safari + hls.js elsewhere)
   const v=videoRef.current;if(!v||!cur||cur.stream_type==='youtube')return;setNote('');
   if(v.canPlayType('application/vnd.apple.mpegurl')){v.src=cur.url;v.play().catch(()=>{});return}
   let hls:any,cancelled=false;
   // @ts-ignore optional dependency already bundled for streaming
   import('hls.js').then(m=>{if(cancelled)return;const H=m.default;if(H.isSupported()){hls=new H();hls.loadSource(cur.url);hls.attachMedia(v);hls.on(H.Events.ERROR,(_e:any,d:any)=>{if(d.fatal)setNote('This channel is resting right now — try another channel below.')});v.play().catch(()=>{})}else setNote('This channel is resting right now — try another channel below.')}).catch(()=>setNote('This channel is resting right now — try another channel below.'));
   return ()=>{cancelled=true;hls?.destroy()};
 },[cur]);
 const cats=useMemo(()=>['Featured','Sports','Favourites',...Array.from(new Set([...featured,...all].map(c=>c.category||'Live'))).filter(c=>c!=='Sports').slice(0,40)], [featured,all]);
 const list=useMemo(()=>{let base=cat==='Featured'?featured:cat==='Favourites'?all.filter(c=>favs.includes(c.id)):all.filter(c=>(c.category||'Live')===cat);
   if(q)base=all.filter(c=>c.name.toLowerCase().includes(q.toLowerCase()));base=[...base].sort((x,y)=>Number(y.id==='ng-sportytv')-Number(x.id==='ng-sportytv')||Number(!!y.featured)-Number(!!x.featured));return base.slice(0,120)},[cat,q,featured,all,favs]);
 const toggleFav=(id:string)=>{const n=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];setFavs(n);localStorage.setItem('fidetv-live-favs',JSON.stringify(n))};
 const grouped=useMemo(()=>{const g:Record<string,Channel[]>={};featured.forEach(c=>{(g[c.category||'Featured']??=[]).push(c)});const order=['Nigerian News','Sports'];return Object.fromEntries(Object.entries(g).sort((a,b)=>(order.indexOf(a[0])<0?99:order.indexOf(a[0]))-(order.indexOf(b[0])<0?99:order.indexOf(b[0]))))},[featured]);
 const Card=(c:Channel)=><div key={c.id} style={{...S.card,outline:cur?.id===c.id?'2px solid #e11d48':'none'}} onClick={()=>{setCur(c);window.scrollTo({top:0,behavior:'smooth'})}}>
   <div style={{position:'relative',height:110,borderRadius:12,overflow:'hidden',background:'linear-gradient(135deg,#1e293b,#7f1d1d)',display:'flex',alignItems:'center',justifyContent:'center'}}>
     {(c.cover||c.logo)?<img src={c.cover||c.logo} alt={c.name+' cover'} loading="lazy" onError={e=>{(e.target as HTMLImageElement).style.display='none'}} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}}/>:null}
     <span style={{fontSize:34,fontWeight:900,color:'#fff',textShadow:'0 2px 12px #000'}}>{c.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>
     <span style={{position:'absolute',top:8,left:8,background:'#e11d48',color:'#fff',fontSize:11,fontWeight:900,padding:'3px 8px',borderRadius:999}}>● LIVE</span></div>
   <h3 style={{fontSize:16,margin:'8px 0 4px'}}>{c.name}</h3><p style={{color:'#94a3b8',margin:0,fontSize:13}}>{c.category||'Live'}{c.country?` · ${c.country}`:''}</p>
   <div style={{display:'flex',justifyContent:'space-between',marginTop:8}}><b style={{color:'#fb7185'}}>● Watch live</b>
   <button aria-label="Favourite" onClick={e=>{e.stopPropagation();toggleFav(c.id)}} style={{background:'none',border:0,fontSize:18,cursor:'pointer'}}>{favs.includes(c.id)?'❤️':'🤍'}</button></div></div>;
 return <main style={S.page}><div style={S.wrap}>
  <p style={{color:'#fb7185',fontWeight:900,letterSpacing:2}}>● FIDETV LIVE TV</p>
  <h1 style={{fontSize:'clamp(32px,6vw,56px)',margin:'6px 0'}}>Watch Live TV</h1>
  <p style={{color:'#cbd5e1'}}>Nigerian news, Ghana, international news, sports, gospel, music & more — official live channels first. {all.length?`${all.length.toLocaleString()} channels`:''}</p>
  {err&&<p style={{color:'#fda4af'}}>{err}</p>}<DirectStreamLive/><FideTVFacebookLive/>
  {cur&&<section style={{background:'#000',borderRadius:20,overflow:'hidden',border:'1px solid #22304a'}}>
    {cur.stream_type==='youtube'
      ?<iframe key={cur.id} title={cur.name} src={cur.url} style={{width:'100%',aspectRatio:'16/9',border:0,display:'block'}} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen/>
      :<video key={cur.id} ref={videoRef} controls autoPlay playsInline style={{width:'100%',aspectRatio:'16/9',display:'block',background:'#000'}}/>}
    <div style={{padding:16,display:'flex',gap:10,flexWrap:'wrap',alignItems:'center',justifyContent:'space-between'}}>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>{(cur.logo||cur.cover)&&<img src={cur.logo||cur.cover} alt='' style={{width:52,height:52,borderRadius:12,objectFit:'cover'}}/>}<div><h2 style={{margin:0}}>{cur.name}</h2><p style={{color:'#94a3b8',margin:'4px 0 0'}}>{cur.category||'Live'}{cur.country?` · ${cur.country}`:''}{cur.stream_type==='youtube'?' · Official live broadcast':''}</p>{note&&<p style={{color:'#fbbf24'}}>{note}</p>}{pipNote&&<p style={{color:'#fbbf24'}}>{pipNote}</p>}</div></div>
      <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
        <button style={{...S.chip,borderRadius:6}} onClick={popOut}>Pop out — stays on screen</button>
        <button style={S.chip} onClick={()=>toggleFav(cur.id)}>{favs.includes(cur.id)?'❤️ Favourite':'🤍 Favourite'}</button>
        <a style={S.btn} target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent('Watch '+cur.name+' live on FideTV https://fidetv.online/live')}`}>WhatsApp Share</a>
        {cur.official&&<a style={S.chip} target="_blank" rel="noreferrer" href={cur.official}>Official site</a>}
      </div></div></section>}
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search channels…" style={{width:'100%',boxSizing:'border-box',margin:'22px 0 12px',padding:'14px 16px',borderRadius:999,border:'1px solid #334155',background:'#0f172a',color:'#fff',fontSize:16}}/>
  <div style={{display:'flex',gap:8,overflowX:'auto',paddingBottom:10}}>{cats.map(c=><button key={c} onClick={()=>{setCat(c);setQ('');try{const u=new URL(window.location.href);if(c==='Featured')u.searchParams.delete('category');else u.searchParams.set('category',c);window.history.replaceState(null,'',u)}catch{}}} style={{...S.chip,background:cat===c&&!q?'#e11d48':'#1e293b'}}>{c}</button>)}</div>
  {cat==='Featured'&&!q?Object.entries(grouped).map(([g,cs])=><section key={g}><h2 style={{marginTop:28}}>{g}</h2>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:14}}>{cs.map(Card)}</div></section>)
   :<><h2 style={{marginTop:24}}>{q?`Results for “${q}”`:cat}</h2>
    {list.length?<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(210px,1fr))',gap:14}}>{list.map(Card)}</div>
    :<p style={{color:'#94a3b8'}}>No channels here yet — try search or another category.</p>}</>}
 </div></main>;
}
