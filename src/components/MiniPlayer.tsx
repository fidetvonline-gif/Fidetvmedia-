import React,{useEffect,useRef,useState} from 'react';
import {useLocation,useNavigate} from 'react-router-dom';
type Ch={name:string;url:string;logo?:string};
export default function MiniPlayer(){
 const loc=useLocation();const nav=useNavigate();const vid=useRef<HTMLVideoElement|null>(null);
 const [ch,setCh]=useState<Ch|null>(()=>{try{return JSON.parse(sessionStorage.getItem('fidetv-mini')||'null');}catch{return null;}});
 const [closed,setClosed]=useState(false);
 useEffect(()=>{const h=(e:any)=>{setCh(e.detail);setClosed(false);try{sessionStorage.setItem('fidetv-mini',JSON.stringify(e.detail));}catch{}};window.addEventListener('fidetv:mini',h);return()=>window.removeEventListener('fidetv:mini',h);},[]);
 useEffect(()=>{const v=vid.current;if(!v||!ch||closed||loc.pathname.startsWith('/live'))return;let hls:any;const url=ch.url;
  if(v.canPlayType('application/vnd.apple.mpegurl')||!/\.m3u8/i.test(url)){v.src=url;v.play().catch(()=>{});}
  else{import('hls.js').then(m=>{const H=m.default;if(H.isSupported()){hls=new H();hls.loadSource(url);hls.attachMedia(v);v.play().catch(()=>{});}else{v.src=url;}}).catch(()=>{v.src=url;});}
  return()=>{try{hls&&hls.destroy();}catch{}};
 },[ch,closed,loc.pathname]);
 if(!ch||closed||loc.pathname.startsWith('/live'))return null;
 const pip=async()=>{try{const v:any=vid.current;if(v&&document.pictureInPictureEnabled)await v.requestPictureInPicture();}catch{}};
 return(<div style={{position:'fixed',right:16,bottom:16,width:320,maxWidth:'86vw',zIndex:9999,background:'#000',borderRadius:12,overflow:'hidden',boxShadow:'0 12px 40px rgba(0,0,0,.55)',border:'1px solid rgba(255,255,255,.25)'}}>
  <div style={{display:'flex',alignItems:'center',gap:8,padding:'6px 8px',background:'#111',color:'#fff',fontSize:13}}>
   <span style={{flex:1,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>● {ch.name}</span>
   <button aria-label="Picture in picture" onClick={pip} style={{background:'none',border:0,color:'#fff',cursor:'pointer'}}>PiP</button>
   <button aria-label="Expand live TV" onClick={()=>nav('/live')} style={{background:'none',border:0,color:'#fff',cursor:'pointer',fontSize:16}}>⛶</button>
   <button aria-label="Close mini player" onClick={()=>{setClosed(true);try{sessionStorage.removeItem('fidetv-mini');}catch{}}} style={{background:'none',border:0,color:'#fff',cursor:'pointer',fontSize:18}}>×</button>
  </div>
  <video ref={vid} controls autoPlay playsInline muted={false} style={{width:'100%',aspectRatio:'16/9',display:'block',background:'#000'}} />
 </div>);
}
