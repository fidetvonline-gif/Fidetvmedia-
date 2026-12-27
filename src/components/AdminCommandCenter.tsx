// FideTV Admin Command Center — drop into existing Admin overview (see APPLY.md).
// PIN gate: set VITE_ADMIN_PIN_HASH? No — PIN stored hashed in localStorage on first setup; server stats via /api/admin (ADMIN_PIN env optional).
import {useEffect,useState} from 'react';
const S:any={card:{background:'#101827',border:'1px solid #22304a',borderRadius:16,padding:16,color:'#fff'},btn:{background:'#e11d48',color:'#fff',border:0,padding:'10px 16px',borderRadius:999,fontWeight:800,cursor:'pointer',textDecoration:'none',display:'inline-block'},chip:{background:'#1e293b',color:'#fff',border:'1px solid #334155',padding:'8px 14px',borderRadius:999,textDecoration:'none',fontWeight:700,display:'inline-block'}};
async function sha(t:string){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
export default function AdminCommandCenter(){
 const [ok,setOk]=useState(sessionStorage.getItem('fidetv-admin-ok')==='1'),[pin,setPin]=useState(''),[msg,setMsg]=useState(''),[d,setD]=useState<any>(null),[err,setErr]=useState('');
 const hasPin=!!localStorage.getItem('fidetv-admin-pin-hash');
 useEffect(()=>{if(!ok)return;(async()=>{try{
   const [health,movies,news,channels]=await Promise.all(['/api/health','/api/movies','/api/news?limit=5','/api/channels?featured=1'].map(u=>fetch(u).then(r=>r.json()).catch(()=>null)));
   setD({health,movies:Array.isArray(movies)?movies:movies?.movies||[],news:Array.isArray(news)?news:news?.articles||[],channels:channels?.channels||[],total:channels?.total});
 }catch{setErr('Stats could not load — check APIs below.')}})()},[ok]);
 const submit=async()=>{if(pin.length<4){setMsg('PIN must be at least 4 digits.');return}
   const h=await sha(pin);
   if(!hasPin){localStorage.setItem('fidetv-admin-pin-hash',h);sessionStorage.setItem('fidetv-admin-ok','1');setOk(true);setMsg('Admin PIN set.')}
   else if(h===localStorage.getItem('fidetv-admin-pin-hash')){sessionStorage.setItem('fidetv-admin-ok','1');setOk(true)}
   else setMsg('Wrong PIN.');};
 if(!ok)return <section style={{...S.card,maxWidth:420,margin:'24px auto'}}><h2>🔐 FideTV Admin</h2>
   <p style={{color:'#94a3b8'}}>{hasPin?'Enter your admin PIN.':'First time: create an admin PIN (4+ digits). Stored hashed on this device only.'}</p>
   <input type="password" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()} placeholder="Admin PIN" style={{width:'100%',boxSizing:'border-box',padding:14,borderRadius:12,border:'1px solid #334155',background:'#0f172a',color:'#fff',fontSize:18,marginBottom:12}}/>
   <button style={S.btn} onClick={submit}>{hasPin?'Unlock Admin':'Set PIN & Open'}</button>{msg&&<p style={{color:'#fda4af'}}>{msg}</p>}</section>;
 const stats=[['Site health',d?.health?.ok?'✅ Online':'Checking…'],['Movies live',d?d.movies.length:'…'],['Latest news loaded',d?d.news.length:'…'],['Featured live channels',d?d.channels.length:'…']];
 const links:[string,string][]=[['🎬 Movies','/movies'],['📺 Live TV','/live'],['📰 News','/news'],['🎥 FideSpace','/fidespace'],['⬇️ FideSave','/fidesave'],['📱 Download App','/download'],['💬 WhatsApp Manager','https://whatsapp.fidetv.online/'],['📘 FIDE TV Page','https://www.facebook.com/profile.php?id=101086298763881'],['🎭 Nollywood Vibes','https://www.facebook.com/profile.php?id=111280965214714'],['📝 FideTv Blog Page','https://www.facebook.com/profile.php?id=100227588468337'],['🐙 GitHub Repo','https://github.com/fidetvonline-gif/Fidetvmedia-'],['☁️ Cloudflare','https://dash.cloudflare.com/']];
 return <section style={{display:'grid',gap:16}}>
  <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:10}}><h2 style={{margin:0}}>🎛️ FideTV Command Center</h2>
  <button style={S.chip} onClick={()=>{sessionStorage.removeItem('fidetv-admin-ok');setOk(false)}}>Lock</button></div>
  {err&&<p style={{color:'#fda4af'}}>{err}</p>}
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:12}}>{stats.map(([k,v])=><div key={k} style={S.card}><p style={{color:'#94a3b8',margin:0}}>{k}</p><h3 style={{fontSize:28,margin:'6px 0 0'}}>{v}</h3></div>)}</div>
  <div style={S.card}><h3>⚡ Quick actions</h3><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{links.map(([k,u])=><a key={k} style={S.chip} href={u} target={u.startsWith('http')?'_blank':undefined} rel="noreferrer">{k}</a>)}</div></div>
  <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:12}}>
   <div style={S.card}><h3>📰 Latest news / Blog queue</h3><p style={{color:'#94a3b8',fontSize:13}}>Blog auto-posts every 2 hours (up to 10). Latest stories:</p>
    {(d?.news||[]).slice(0,5).map((n:any,i:number)=><p key={i}><a style={{color:'#fb7185'}} href={n.url||n.link||'/news'}>{n.title||n.headline}</a></p>)||<p>Loading…</p>}</div>
   <div style={S.card}><h3>🎬 Latest movies</h3>{(d?.movies||[]).slice(0,5).map((m:any,i:number)=><p key={i}><a style={{color:'#fb7185'}} href={'/movies/watch/'+(m.slug||'')}>{m.title}</a></p>)}</div>
   <div style={S.card}><h3>📺 Featured live</h3>{(d?.channels||[]).slice(0,8).map((c:any)=><p key={c.id} style={{display:'flex',gap:8,alignItems:'center'}}>{c.logo&&<img src={c.logo} alt="" style={{width:28,height:28,borderRadius:8,objectFit:'cover'}}/>}{c.name}</p>)}</div>
  </div>
  <div style={S.card}><h3>⚙️ Settings & safety</h3><p style={{color:'#94a3b8'}}>PIN is device-local (hashed). For server protection set <code>ADMIN_PIN</code> in Cloudflare env for <code>/api/admin</code>. Never share PIN/tokens in chat. Existing Admin tabs below (events, bookings, channels, ads, streaming) remain unchanged.</p>
  <button style={S.chip} onClick={()=>{localStorage.removeItem('fidetv-admin-pin-hash');sessionStorage.removeItem('fidetv-admin-ok');setOk(false)}}>Reset PIN on this device</button></div>
 </section>;
}
