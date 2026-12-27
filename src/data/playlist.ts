import type { Movie } from './movies';
export type RepeatMode='off'|'all'|'one';
export function nextIndex(i:number,len:number,repeat:RepeatMode,shuffle=false,rand=Math.random):number|null{
 if(len<=0)return null; if(repeat==='one')return i;
 if(shuffle&&len>1){let n=i;while(n===i)n=Math.floor(rand()*len);return n;}
 if(i+1<len)return i+1; return repeat==='all'?0:null;
}
export function prevIndex(i:number,len:number,repeat:RepeatMode):number|null{
 if(len<=0)return null; if(i>0)return i-1; return repeat==='all'?len-1:null;
}
export function embedParams(autoplay=true){return `rel=0&modestbranding=1&playsinline=1&enablejsapi=1${autoplay?'&autoplay=1':''}`;}
export function queueFrom(movies:Movie[],start:Movie):Movie[]{
 const i=movies.findIndex(m=>m.id===start.id);
 return i<0?[start,...movies]:[...movies.slice(i),...movies.slice(0,i)];
}
