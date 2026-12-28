// FideTV Admin Command Center — tabs: Overview/Content/Live/Movies/News/Pages/System.
// PIN gate (hashed, device-local) + real stats from /api/admin + local audit log.
import {useCallback,useEffect,useRef,useState} from 'react';
import {supabase} from '@/lib/supabase';
import FacebookLiveAdminToggle from '@/components/FacebookLiveAdminToggle';
import DirectStreamAdmin from '@/components/DirectStreamAdmin';import AdminDownloads from '@/components/AdminDownloads';
const C:any={card:{background:'#101827',border:'1px solid #22304a',borderRadius:16,padding:16,color:'#fff'},
btn:{background:'#e11d48',color:'#fff',border:0,padding:'10px 16px',borderRadius:999,fontWeight:800,cursor:'pointer'},
chip:{background:'#1e293b',color:'#fff',border:'1px solid #334155',padding:'8px 14px',borderRadius:999,textDecoration:'none',fontWeight:700,display:'inline-block',cursor:'pointer'},
tab:{background:'transparent',color:'#94a3b8',border:'1px solid #334155',padding:'9px 16px',borderRadius:999,fontWeight:800,cursor:'pointer',textTransform:'capitalize'},
tabOn:{background:'#e11d48',color:'#fff',border:'1px solid #e11d48',padding:'9px 16px',borderRadius:999,fontWeight:800,cursor:'pointer',textTransform:'capitalize'},
muted:{color:'#94a3b8'},link:{color:'#fb7185',textDecoration:'none'}};
const TABS=['overview','write blog','live','movies','downloads','news','pages','system'] as const;
async function sha(t:string){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function audit(action:string){try{const k='fidetv-admin-audit';const log=JSON.parse(localStorage.getItem(k)||'[]');log.unshift({at:new Date().toISOString(),action});localStorage.setItem(k,JSON.stringify(log.slice(0,100)))}catch{}}
const LINKS:[string,string][]=[['🎬 Movies','/movies'],['📺 Live TV','/live'],['📰 News','/news'],['🎥 FideSpace','/fidespace'],['⬇️ FideSave','/fidesave'],['📱 Download','/download'],['💬 WhatsApp Manager','https://whatsapp.fidetv.online/'],['🐙 GitHub','https://github.com/fidetvonline-gif/Fidetvmedia-'],['☁️ Cloudflare','https://dash.cloudflare.com/'],['📊 Analytics','https://analytics.google.com/']];

function BlogComposer(){
 const [title,setTitle]=useState(''),[body,setBody]=useState(''),[img,setImg]=useState(''),[imgName,setImgName]=useState(''),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false),[urlInput,setUrlInput]=useState('');
 const fileRef=useRef<HTMLInputElement>(null);
 // Compress to max 1600px JPEG so upload + local fallback both succeed
 const compress=(f:File)=>new Promise<{blob:Blob,dataUrl:string}>((res,rej)=>{
  const url=URL.createObjectURL(f);const im=new Image();
  im.onload=()=>{const scale=Math.min(1,1600/Math.max(im.width,im.height));
   const c=document.createElement('canvas');c.width=Math.round(im.width*scale);c.height=Math.round(im.height*scale);
   c.getContext('2d')!.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
   c.toBlob(b=>b?res({blob:b,dataUrl:c.toDataURL('image/jpeg',0.82)}):rej(new Error('compress failed')),'image/jpeg',0.82)};
  im.onerror=()=>rej(new Error('This image format cannot be read here (HEIC?). Convert to JPG/PNG and try again.'));im.src=url});
 const uploadBlob=async(blob:Blob,name:string)=>{
  const {data:{session}}=await supabase.auth.getSession();
  if(!session)throw new Error('not signed in — sign in at /auth first, then upload again');
  const path='blog/'+Date.now()+'-'+name.replace(/[^a-z0-9.]+/gi,'-').replace(/\.[^.]+$/,'')+'.jpg';
  let lastErr:any=null;
  for(const bucket of ['event-thumbnails','blog-images','news-images']){
   const {error}=await supabase.storage.from(bucket).upload(path,blob,{contentType:'image/jpeg',cacheControl:'31536000',upsert:false});
   if(!error)return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
   lastErr=error; if(!/bucket|not found/i.test(error.message||''))break;
  }
  throw lastErr||new Error('storage unavailable')};
 const pick=async(f:File|undefined)=>{if(!f)return;
  if(f.size>15*1024*1024){setMsg('Image too large (max 15MB).');return}
  setImgName(f.name);setBusy(true);setMsg('Preparing featured image…');
  try{const {blob,dataUrl}=await compress(f);setImg(dataUrl); // preview immediately
   try{const url=await uploadBlob(blob,f.name);setImg(url);setMsg('Featured image uploaded ✓')}
   catch(e:any){setMsg('Preview ready ✓ — cloud upload failed: '+(e?.message||e)+'. Image is kept in the draft on this device; tap Retry upload after signing in.')}
  }catch(e:any){setMsg(e?.message||'Could not read that image.')}
  finally{setBusy(false);if(fileRef.current)fileRef.current.value=''}};
 const retry=async()=>{if(!img.startsWith('data:')){setMsg('Featured image already uploaded ✓');return}
  setBusy(true);try{const blob=await(await fetch(img)).blob();const url=await uploadBlob(blob,imgName||'cover.jpg');setImg(url);setMsg('Featured image uploaded ✓')}
  catch(e:any){setMsg('Upload failed: '+(e?.message||e))}finally{setBusy(false)}};
 const saveDraft=()=>{try{const draft={title,body,image:img,savedAt:new Date().toISOString()};
  const all=JSON.parse(localStorage.getItem('fidetv-blog-drafts')||'[]');all.unshift(draft);
  localStorage.setItem('fidetv-blog-drafts',JSON.stringify(all.slice(0,20)));
  audit('Blog draft saved: '+title);setMsg('Draft saved ✓ with featured image — copy caption or download, then post to FideTv Blog.')}
  catch{setMsg('Draft too large for this device — upload the image to cloud first (Retry upload), then save.')}};
 const caption=`🔥 Just in from FideTv Blog!\n📰 ${title}\n${body}\n👉 Read more on FideTV: https://fidetv.online/news\nFollow @FIDE TV for more updates.\n#FideTV #News`;
 const download=()=>{const html=`<!doctype html><title>${title}</title><h1>${title}</h1>${img?`<img src="${img}" style="max-width:100%">`:''}<p>${body.replace(/\n/g,'<br>')}</p>`;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=(title||'fidetv-blog').replace(/[^a-z0-9]+/gi,'-')+'.html';a.click()};
 const inp:any={width:'100%',boxSizing:'border-box',padding:14,borderRadius:12,border:'1px solid #334155',background:'#0f172a',color:'#fff',fontSize:16,marginBottom:12};
 return <div style={C.card}><h3>✍️ Write blog post</h3>
  <input style={inp} value={title} onChange={e=>setTitle(e.target.value)} placeholder="Headline"/>
  <textarea style={{...inp,minHeight:150}} value={body} onChange={e=>setBody(e.target.value)} placeholder="Write the full story… (paste a YouTube or MP4 link on its own line and it will play inside the article)"/>
  <label style={{display:'block',border:'2px dashed #334155',borderRadius:14,padding:18,textAlign:'center',cursor:'pointer',marginBottom:12,color:'#e2e8f0',fontWeight:700}}>
   {busy?'Uploading featured image…':img?'✅ Featured image set — tap to change':'📷 Tap to upload Featured Image'}
   <input ref={fileRef} type="file" accept="image/*,.heic,.heif" onChange={e=>pick(e.target.files?.[0])} style={{display:'none'}}/>
  </label>
  {img&&<img src={img} alt="Featured image preview" style={{width:'100%',maxHeight:340,objectFit:'cover',borderRadius:14,marginBottom:12}}/>}
  {imgName&&<p style={C.muted}>Featured image: {imgName}</p>}
  <div style={{display:'flex',gap:8,marginBottom:12}}>
   <input style={{...inp,marginBottom:0,flex:1}} value={urlInput} onChange={e=>setUrlInput(e.target.value)} placeholder="…or paste image URL"/>
   <button style={C.chip} onClick={()=>{if(/^https?:\/\//.test(urlInput)){setImg(urlInput);setMsg('Featured image set from URL ✓')}}}>Use URL</button>
   {img.startsWith('data:')&&<button style={C.chip} disabled={busy} onClick={retry}>Retry upload</button>}
  </div>
  <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
   <button style={C.btn} disabled={busy||!title} onClick={saveDraft}>Save draft</button>
   <button style={C.chip} onClick={()=>{navigator.clipboard.writeText(caption);setMsg('Caption copied ✓')}}>Copy Facebook caption</button>
   <button style={C.chip} onClick={download}>Download post</button>
   <a style={C.chip} href="https://www.facebook.com/profile.php?id=100227588468337" target="_blank" rel="noreferrer">Publish on FideTv Blog Page</a>
  </div>{msg&&<p style={{color:'#fda4af',wordBreak:'break-all'}}>{msg}</p>}
  <p style={C.muted}>Featured image uploads immediately (compressed) to Supabase storage when signed in; if cloud upload fails the preview/draft still keeps it on this device with a Retry button. Nothing publishes automatically.</p></div>;
}

export default function AdminCommandCenter(){
 const [ok,setOk]=useState(sessionStorage.getItem('fidetv-admin-ok')==='1'),[pin,setPin]=useState(''),[msg,setMsg]=useState(''),
 [d,setD]=useState<any>(null),[err,setErr]=useState(''),[tab,setTab]=useState<string>('overview'),[loading,setLoading]=useState(false);
 const hasPin=!!localStorage.getItem('fidetv-admin-pin-hash');
 const load=useCallback(async()=>{setLoading(true);try{const r=await fetch('/api/admin',{cache:'no-store'});if(!r.ok)throw new Error('admin api '+r.status);setD(await r.json());setErr('')}catch{setErr('Admin stats could not load — check System tab / APIs.')}setLoading(false)},[]);
 useEffect(()=>{if(ok)load()},[ok,load]);
 const submit=async()=>{if(pin.length<4){setMsg('PIN must be at least 4 digits.');return}const h=await sha(pin);
  if(!hasPin){localStorage.setItem('fidetv-admin-pin-hash',h);sessionStorage.setItem('fidetv-admin-ok','1');setOk(true);audit('PIN created + unlocked')}
  else if(h===localStorage.getItem('fidetv-admin-pin-hash')){sessionStorage.setItem('fidetv-admin-ok','1');setOk(true);audit('Unlocked')}
  else{setMsg('Wrong PIN.');audit('Wrong PIN attempt')}};
 if(!ok)return <section style={{...C.card,maxWidth:420,margin:'24px auto'}}><h2>🔐 FideTV Admin</h2>
  <p style={C.muted}>{hasPin?'Enter your admin PIN.':'First time: create an admin PIN (4+ digits). Stored hashed on this device only.'}</p>
  <input type="password" inputMode="numeric" value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()} placeholder="Admin PIN" style={{width:'100%',boxSizing:'border-box',padding:14,borderRadius:12,border:'1px solid #334155',background:'#0f172a',color:'#fff',fontSize:18,marginBottom:12}}/>
  <button style={C.btn} onClick={submit}>{hasPin?'Unlock Admin':'Set PIN & Open'}</button>{msg&&<p style={{color:'#fda4af'}}>{msg}</p>}</section>;
 const stats:[string,any][]=[['Site health',d?(d.health?'✅ Online':'⚠️ Check'):'…'],['Health checks',d?`${d.healthyChecks}/${d.totalChecks}`:'…'],
 ['Movies live',d?.movies??'…'],['Movie channels',d?.movieChannels??'…'],['Featured live',d?.featuredChannels??'…'],['Working live (est.)','~4,700'],['Latest news',d?.news??'…'],['Covers ready',d?`${d.channelsWithCover}/${d.featuredChannels}`:'…']];
 const breakdown=(o:any)=>Object.entries(o||{}).map(([k,v]:any)=><p key={k} style={{display:'flex',justifyContent:'space-between'}}><span>{k}</span><b>{v}</b></p>);
 const auditLog=(()=>{try{return JSON.parse(localStorage.getItem('fidetv-admin-audit')||'[]')}catch{return[]}})();
 return <section style={{display:'grid',gap:16}}>
  <div style={{display:'flex',justifyContent:'space-between',flexWrap:'wrap',gap:10,alignItems:'center'}}>
   <h2 style={{margin:0}}>🎛️ FideTV Command Center</h2>
   <div style={{display:'flex',gap:8}}><button style={C.chip} onClick={()=>{audit('Refreshed stats');load()}}>{loading?'Refreshing…':'↻ Refresh'}</button>
   <button style={C.chip} onClick={()=>{audit('Locked');sessionStorage.removeItem('fidetv-admin-ok');setOk(false)}}>Lock</button></div></div>
  {err&&<p style={{color:'#fda4af'}}>{err}</p>}
  <nav style={{display:'flex',gap:8,flexWrap:'wrap'}}>{TABS.map(t=><button key={t} style={tab===t?C.tabOn:C.tab} onClick={()=>{setTab(t);audit('Tab: '+t)}}>{t}</button>)}</nav>

  {tab==='overview'&&<><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(170px,1fr))',gap:12}}>
    {stats.map(([k,v])=><div key={k} style={C.card}><p style={{...C.muted,margin:0}}>{k}</p><h3 style={{fontSize:26,margin:'6px 0 0'}}>{v}</h3></div>)}</div>
   <div style={C.card}><h3>⚡ Quick actions</h3><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{LINKS.map(([k,u])=><a key={k} style={C.chip} href={u} target={u.startsWith('http')?'_blank':undefined} rel="noreferrer" onClick={()=>audit('Quick action: '+k)}>{k}</a>)}</div>
   <p style={C.muted}>Updated: {d?.ts?new Date(d.ts).toLocaleString():'…'}</p></div></>}

  {tab==='write blog'&&<BlogComposer/>}

  {tab==='live'&&<><FacebookLiveAdminToggle/><DirectStreamAdmin/><div style={C.card}><h3>📺 Featured live channels ({d?.featuredChannels??'…'})</h3>
   {(d?.featuredLive||[]).map((c:any)=><p key={c.name} style={{display:'flex',gap:10,alignItems:'center'}}>{c.logo&&<img src={c.logo} alt="" style={{width:34,height:34,borderRadius:9,objectFit:'cover'}}/>}<span style={{flex:1}}>{c.name} <small style={C.muted}>{c.category}</small></span>{c.official&&<a style={C.link} href={c.official} target="_blank" rel="noreferrer">Official</a>}</p>)}
   <a style={C.chip} href="/live">Manage / watch Live TV</a></div></>}

  {tab==='movies'&&<div style={C.card}><h3>🎬 Latest movies ({d?.movies??'…'} live)</h3>
   {(d?.latestMovies||[]).map((m:any,i:number)=><p key={i}><a style={C.link} href={m.url}>{m.title}</a> <small style={C.muted}>{m.channel} · {m.region} · {m.kind}</small></p>)}
   <a style={C.chip} href="/movies">Open Movies / playlist</a></div>}

  {tab==='downloads'&&<AdminDownloads/>}{tab==='news'&&<div style={C.card}><h3>📰 Latest news + Blog autopost</h3>
   {(d?.latestNews||[]).map((n:any,i:number)=><p key={i}><a style={C.link} href={n.url}>{n.title}</a></p>)}
   <p style={C.muted}>Auto-post: {d?.blog?.cadence} to {d?.blog?.page}. Approval cards may appear.</p>
   <div style={{display:'flex',gap:8,flexWrap:'wrap'}}><a style={C.chip} href="/news">Open News</a>
   <a style={C.chip} href="https://www.facebook.com/profile.php?id=100227588468337" target="_blank" rel="noreferrer">Blog Page</a></div></div>}

  {tab==='pages'&&<div style={C.card}><h3>📘 Facebook Pages</h3>
   {(d?.pages||[]).map((p:any)=><p key={p.id} style={{display:'flex',justifyContent:'space-between'}}><span>{p.name}</span>
    <a style={C.link} href={'https://www.facebook.com/profile.php?id='+p.id} target="_blank" rel="noreferrer">Open Page</a></p>)}
   <p style={C.muted}>FIDE TV posts collaborate with Nollywood Vibes by default. Codextreme excluded.</p></div>}

  {tab==='system'&&<><div style={C.card}><h3>🩺 Endpoint health checks</h3>
    {(d?.checks||[]).map((c:any)=><p key={c.path} style={{display:'flex',justifyContent:'space-between'}}><code>{c.path}</code><span>{c.ok?'✅':'❌'} {c.status} · {c.ms}ms</span></p>)}
    <p style={C.muted}>{d?.system?.runtime}. Server PIN protection: {d?.system?.pinProtected?'on (ADMIN_PIN set)':'off — set ADMIN_PIN in Cloudflare env'}.</p></div>
   <div style={C.card}><h3>🧾 Audit log (this device)</h3>
    {auditLog.slice(0,15).map((a:any,i:number)=><p key={i} style={C.muted}>{new Date(a.at).toLocaleString()} — {a.action}</p>)}
    <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
     <button style={C.chip} onClick={()=>{localStorage.removeItem('fidetv-admin-audit');audit('Audit cleared');load()}}>Clear audit log</button>
     <button style={C.chip} onClick={()=>{localStorage.removeItem('fidetv-admin-pin-hash');sessionStorage.removeItem('fidetv-admin-ok');setOk(false)}}>Reset PIN on this device</button></div>
    <p style={C.muted}>Never share PIN/tokens in chat. Existing Admin sections below remain unchanged.</p></div></>}
 </section>;
}
