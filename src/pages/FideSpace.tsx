import React,{useEffect,useRef,useState} from 'react';
import {useNavigate,useParams} from 'react-router-dom';
import {supabase} from '../lib/supabase';
const ICE={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},{urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'}]};
type Peer={id:string;name:string;stream?:MediaStream};
export default function FideSpace(){
 const {room:roomParam}=useParams();const nav=useNavigate();
 const [name,setName]=useState(localStorage.getItem('fidespace-name')||'');
 const [room,setRoom]=useState(roomParam||'');const [joined,setJoined]=useState(false);const [peers,setPeers]=useState<Peer[]>([]);const [muted,setMuted]=useState(false);const [camOff,setCamOff]=useState(false);const [err,setErr]=useState('');const [copied,setCopied]=useState(false);
 const localRef=useRef<HTMLVideoElement|null>(null);const streamRef=useRef<MediaStream|null>(null);const pcs=useRef(new Map<string,RTCPeerConnection>());const chanRef=useRef<any>(null);const myId=useRef(Math.random().toString(36).slice(2,10));
 const invite=room?location.origin+'/fidespace/'+room:'';
 const send=(event:string,payload:any)=>chanRef.current?.send({type:'broadcast',event,payload:{...payload,from:myId.current,name}});
 const makePc=(id:string,pname:string)=>{if(pcs.current.has(id))return pcs.current.get(id)!;const pc=new RTCPeerConnection(ICE);pcs.current.set(id,pc);
  streamRef.current?.getTracks().forEach(t=>pc.addTrack(t,streamRef.current!));
  pc.ontrack=e=>setPeers(prev=>{const ex=prev.find(p=>p.id===id);if(ex)return prev.map(p=>p.id===id?{...p,stream:e.streams[0]}:p);return[...prev,{id,name:pname,stream:e.streams[0]}];});
  pc.onicecandidate=e=>{if(e.candidate)send('ice',{to:id,candidate:e.candidate});};
  pc.onconnectionstatechange=()=>{if(['failed','disconnected','closed'].includes(pc.connectionState))setPeers(prev=>prev.filter(p=>p.id!==id));};
  return pc;};
 const join=async(r:string)=>{if(!name.trim()){setErr('Enter a display name first.');return;}localStorage.setItem('fidespace-name',name.trim());setErr('');
  try{const s=await navigator.mediaDevices.getUserMedia({video:true,audio:true});streamRef.current=s;if(localRef.current)localRef.current.srcObject=s;}catch(e:any){try{const s=await navigator.mediaDevices.getUserMedia({audio:true});streamRef.current=s;setErr('Joined audio-only (no camera): '+(e?.message||e));}catch{setErr('Joined without camera/mic: '+(e?.message||e));}}
  setRoom(r);setJoined(true);nav('/fidespace/'+r,{replace:true});
  const ch=supabase.channel('fidespace-'+r,{config:{broadcast:{self:false}}});chanRef.current=ch;
  ch.on('broadcast',{event:'hello'},async({payload}:any)=>{const pc=makePc(payload.from,payload.name);const offer=await pc.createOffer();await pc.setLocalDescription(offer);send('offer',{to:payload.from,sdp:offer});});
  ch.on('broadcast',{event:'offer'},async({payload}:any)=>{if(payload.to!==myId.current)return;const pc=makePc(payload.from,payload.name);await pc.setRemoteDescription(payload.sdp);const ans=await pc.createAnswer();await pc.setLocalDescription(ans);send('answer',{to:payload.from,sdp:ans});});
  ch.on('broadcast',{event:'answer'},async({payload}:any)=>{if(payload.to!==myId.current)return;const pc=pcs.current.get(payload.from);if(pc&&!pc.currentRemoteDescription)await pc.setRemoteDescription(payload.sdp);});
  ch.on('broadcast',{event:'ice'},async({payload}:any)=>{if(payload.to!==myId.current)return;const pc=pcs.current.get(payload.from);try{if(pc)await pc.addIceCandidate(payload.candidate);}catch{}});
  ch.on('broadcast',{event:'bye'},({payload}:any)=>{pcs.current.get(payload.from)?.close();pcs.current.delete(payload.from);setPeers(prev=>prev.filter(p=>p.id!==payload.from));});
  await ch.subscribe(async(status:string)=>{if(status==='SUBSCRIBED')send('hello',{});});};
 const create=()=>join(Math.random().toString(36).slice(2,8));
 const leave=()=>{send('bye',{});pcs.current.forEach(pc=>pc.close());pcs.current.clear();streamRef.current?.getTracks().forEach(t=>t.stop());if(chanRef.current)supabase.removeChannel(chanRef.current);setPeers([]);setJoined(false);nav('/fidespace');};
 const toggle=(kind:string)=>{streamRef.current?.getTracks().filter(t=>t.kind===kind).forEach(t=>t.enabled=!t.enabled);if(kind==='audio')setMuted(!muted);else setCamOff(!camOff);};
 const share=async()=>{try{const s=await (navigator.mediaDevices as any).getDisplayMedia({video:true});const track=s.getVideoTracks()[0];pcs.current.forEach(pc=>{const sender=pc.getSenders().find(x=>x.track?.kind==='video');sender?.replaceTrack(track);});if(localRef.current)localRef.current.srcObject=s;track.onended=()=>{const cam=streamRef.current?.getVideoTracks()[0];pcs.current.forEach(pc=>{const sender=pc.getSenders().find(x=>x.track?.kind==='video');if(cam)sender?.replaceTrack(cam);});if(localRef.current&&streamRef.current)localRef.current.srcObject=streamRef.current;};}catch{}};
 useEffect(()=>()=>{pcs.current.forEach(pc=>pc.close());streamRef.current?.getTracks().forEach(t=>t.stop());},[]);
 const btn={padding:'10px 16px',borderRadius:10,border:0,cursor:'pointer',fontWeight:700} as React.CSSProperties;
 return(<div style={{maxWidth:1100,margin:'0 auto',padding:24,color:'inherit'}}>
  <h1 style={{fontSize:36,marginBottom:6}}>FideSpace</h1><p style={{opacity:.85}}>Your own FideTV meeting space. Display name only — no account needed. Create a room and share the invite link.</p>
  {err&&<p style={{color:'#f87171'}}>{err}</p>}
  {!joined?(<div style={{display:'grid',gap:12,maxWidth:460,marginTop:24}}>
   <input aria-label="Display name" placeholder="Your display name" value={name} onChange={e=>setName(e.target.value)} style={{padding:12,borderRadius:10}} />
   <button style={{...btn,background:'#e11d48',color:'#fff'}} onClick={create}>Create new room</button>
   <div style={{display:'flex',gap:8}}><input aria-label="Room code" placeholder="Room code" value={room} onChange={e=>setRoom(e.target.value.trim())} style={{flex:1,padding:12,borderRadius:10}} /><button style={btn} onClick={()=>room&&join(room)}>Join room</button></div>
  </div>):(<div>
   <div style={{display:'flex',flexWrap:'wrap',gap:8,alignItems:'center',margin:'16px 0'}}><strong>Room: {room}</strong><input readOnly value={invite} style={{flex:1,minWidth:240,padding:10,borderRadius:8}} /><button style={btn} onClick={async()=>{await navigator.clipboard.writeText(invite);setCopied(true);}}>{copied?'Copied!':'Copy invite link'}</button></div>
   <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:14}}>
    <figure style={{margin:0}}><video ref={localRef} autoPlay playsInline muted style={{width:'100%',aspectRatio:'16/9',background:'#000',borderRadius:14,objectFit:'cover'}} /><figcaption>{name} (you)</figcaption></figure>
    {peers.map(p=><figure key={p.id} style={{margin:0}}><video autoPlay playsInline ref={el=>{if(el&&p.stream&&el.srcObject!==p.stream)el.srcObject=p.stream;}} style={{width:'100%',aspectRatio:'16/9',background:'#000',borderRadius:14,objectFit:'cover'}} /><figcaption>{p.name}</figcaption></figure>)}
   </div>
   {peers.length===0&&<p style={{opacity:.8}}>Waiting for others to join with your invite link…</p>}
   <div style={{display:'flex',flexWrap:'wrap',gap:10,marginTop:18}}>
    <button style={btn} onClick={()=>toggle('audio')}>{muted?'Unmute':'Mute'}</button>
    <button style={btn} onClick={()=>toggle('video')}>{camOff?'Camera on':'Camera off'}</button>
    <button style={btn} onClick={share}>Share screen</button>
    <button style={{...btn,background:'#dc2626',color:'#fff'}} onClick={leave}>Leave</button>
   </div></div>)}
 </div>);
}
