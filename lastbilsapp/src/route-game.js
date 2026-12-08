import { stopsFor,placeBank,defaultCorridor } from './route-corridors.js';
import { poolFor,validLevel } from './route-levels.js';
import {withLandscape,landscapePlaces} from './route-journey.js';

const RADIUS=10;
const MAX_FIX_ACCURACY=1000;
const BORDER_PAIR_WINDOW=15*60*1000;
export const QUIET_INTERVAL=15*60*1000;
const byDistance=(a,b)=>a.km-b.km;
function radiusFor(route,i){
 const t=route[i];
 const next=[route[i-1],route[i+1]].filter(Boolean).map(n=>distanceKm(t.lat,t.lon,n.lat,n.lon));
 return Math.min(t.radius??RADIUS,...next.map(km=>km*.48));
}
const valid=(value,min,max)=>Number.isFinite(value)&&value>=min&&value<=max;
export function routeBetween(from,to,corridorId=defaultCorridor){
 const towns=stopsFor(corridorId);
 if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=towns.length||to>=towns.length)return [];
 return from<to?towns.slice(from,to+1):towns.slice(to,from+1).reverse();
}
export function distanceKm(lat1,lon1,lat2,lon2){
 const r=Math.PI/180,n=Math.sin((lat2-lat1)*r/2)**2+Math.cos(lat1*r)*Math.cos(lat2*r)*Math.sin((lon2-lon1)*r/2)**2;
 return 6371*2*Math.asin(Math.sqrt(Math.max(0,Math.min(1,n))));
}
export const initial={phase:'setup',mode:null,route:[],results:[],active:null,selection:null,status:'',player:'Familjen'};
const firstPending=g=>g.results.findIndex(x=>x==='pending');
const shouldWatch=(g)=>g.phase==='ride'&&g.mode==='gps';
function reveal(g,index,skipEarlier=false,at=null){
 if(g.active!==null||g.results[index]!=='pending')return g;
 const results=skipEarlier?g.results.map((v,i)=>i<index&&v==='pending'?'passed':v):g.results;
 return {...g,lastShownAt:Number.isFinite(at)?at:g.lastShownAt,active:index,selection:null,results,status:g.route[index].kind==='landscape'?'Landskapsbonus: välkomna till '+g.route[index].name+'!':'Nu kommer en fråga om '+g.route[index].name+'.'};
}
export function summary(game){
 const answered=game.results.filter(x=>x==='correct'||x==='incorrect').length;
 return {answered,score:game.results.filter(x=>x==='correct').length,passed:game.results.filter(x=>x==='passed').length};
}
export function play(g,event){
 switch(event.type){
  case 'start':{
   const level=validLevel(event.level);const route=withLandscape(routeBetween(event.from,event.to,event.corridorId),event.corridorId).map(t=>chooseQuestion(poolFor(t,level),event.seen));if(!route.length||route.some(t=>!t)||!['gps','demo'].includes(event.mode))return g;
   return {...initial,phase:'ride',route,armedBonus:null,queuedBonus:null,pace:event.pace==='quiet'?'quiet':'all',lastShownAt:null,mode:event.mode,level,player:event.player?.trim()||'Familjen',results:route.map(()=> 'pending'),status:event.mode==='gps'?'Väntar på platsåtkomst och GPS…':'Tryck för att simulera första orten.'};
  }
  case 'position':{
   if(!shouldWatch(g))return g;
   const {latitude,longitude,accuracy}=event.position??{};
   if(!valid(latitude,-90,90)||!valid(longitude,-180,180)||!valid(accuracy,0,MAX_FIX_ACCURACY))return g.active!==null?g:{...g,status:'GPS-signalen är osäker. Väntar på bättre position.'};
   const uncertainty=accuracy/1000;
   const at=Number.isFinite(event.at)?event.at:null;
   // A selected route alone is not evidence that the car crossed a border.
   // Observe the origin-side road pin first, then the destination-side pin.
   const bonus=g.route.findIndex((t,i)=>t.kind==='landscape'&&g.results[i]==='pending');
   if(bonus>=0&&g.queuedBonus!==bonus){
     const t=g.route[bonus];
     const kmFrom=distanceKm(latitude,longitude,t.origin.lat,t.origin.lon);
     const kmTo=distanceKm(latitude,longitude,t.lat,t.lon);
     const armed=g.armedBonus===bonus&&(at===null||!Number.isFinite(g.armedAt)||at-g.armedAt<=BORDER_PAIR_WINDOW);
     if(armed&&kmTo+uncertainty<=radiusFor(g.route,bonus))g={...g,queuedBonus:bonus};
     else if(kmFrom+uncertainty<=t.origin.radius)g={...g,armedBonus:bonus,armedAt:at};
   }
   if(g.active!==null)return g;
   if(g.pace==='quiet'&&Number.isFinite(g.lastShownAt)&&at!==null&&at-g.lastShownAt<QUIET_INTERVAL){
     return {...g,status:'Lugnt tempo. Nästa fråga kommer tidigast efter 15 minuter och nära ett nytt stopp.'};
   }
   if(g.queuedBonus!==null&&g.results[g.queuedBonus]==='pending'){
     const queued=g.queuedBonus;
     return reveal({...g,queuedBonus:null},queued,true,at);
   }
   const candidates=g.route.map((t,i)=>({i,kind:t.kind,km:distanceKm(latitude,longitude,t.lat,t.lon),radius:radiusFor(g.route,i)}))
    .filter(x=>x.kind!=='landscape'&&g.results[x.i]==='pending').sort(byDistance);
   const closest=candidates[0];
   if(!closest)return g;
   const inside=candidates.find(x=>x.km+uncertainty<=x.radius);
   if(inside)return reveal(g,inside.i,true,at);
   const nearEdge=candidates.some(x=>x.km<=x.radius);
   return {...g,status:nearEdge?'Nära '+g.route[closest.i].name+'. Väntar på säkrare GPS-position.':'Närmaste väntande ort: '+g.route[closest.i].name+' ('+Math.round(closest.km)+' km fågelvägen).'};
  }
  case 'gps-paused':
   return shouldWatch(g)?{...g,status:'GPS pausad. Öppna sidan igen för att fortsätta.'}:g;
  case 'gps-resumed':
   return shouldWatch(g)?{...g,status:'Väntar på en ny GPS-position…'}:g;
  case 'gps-error':
   if(!shouldWatch(g))return g;
   if(event.code===1||event.code==='unsupported')return {...g,mode:'manual',armedBonus:null,armedAt:null,status:event.code===1?'Platsåtkomst nekades. Fortsätt manuellt eller tillåt plats för webbplatsen och försök igen.':'GPS är inte tillgänglig här. Ni kan fortsätta manuellt.'};
   return {...g,status:'Svag GPS just nu. Vänta på nästa position eller fortsätt manuellt.'};
  case 'manual':
   return g.phase==='ride'?{...g,mode:'manual',armedBonus:null,armedAt:null,status:'Manuellt läge. Öppna nästa ort när ni vill.'}:g;
  case 'gps-retry':
   return g.phase==='ride'?{...g,mode:'gps',status:'Försöker få GPS-position igen…'}:g;
  case 'next':
   return g.phase==='ride'&&g.mode!=='gps'?reveal(g,firstPending(g)):g;
  case 'answer':{
   if(g.phase!=='ride'||g.active===null||g.selection!==null||!Number.isInteger(event.choice)||event.choice<0||event.choice>2)return g;
   const results=g.results.map((v,i)=>i===g.active?(event.choice===g.route[i].correct?'correct':'incorrect'):v);
   return {...g,selection:event.choice,results};
  }
  case 'continue':{
   if(g.active===null||g.selection===null)return g;
   if(firstPending(g)<0)return {...g,phase:'finish',active:null,selection:null,status:''};
   return {...g,active:null,selection:null,status:g.mode==='gps'?'Fortsätt resan. Nästa ort dyker upp när ni närmar er.':'Öppna nästa ort när ni är redo.'};
  }
  case 'finish':
   return g.phase==='ride'?{...g,phase:'finish',active:null,selection:null,status:''}:g;
  case 'reset':
   return initial;
  default:return g;
 }
}

const questionKey=id=>id.split(':').slice(0,2).join(':');
export function chooseQuestion(pool,seen={}){
 const ids=seen[questionKey(pool[0].id)]??[];
 return pool.find(q=>!ids.includes(q.id))??(pool.length>1&&pool[0].id===ids.at(-1)?pool[1]:pool[0]);
}
export function recordQuestion(seen,question,level){
 const place=placeBank[question.placeId]??landscapePlaces[question.placeId]??Object.values(placeBank).find(t=>t.name===question.name);
 if(!place)return seen;
 const pool=poolFor(place,level);
 if(pool.length<2)return seen;
 const key=questionKey(question.id);
 const ids=(seen[key]??[]).filter(id=>pool.some(q=>q.id===id));
 if(ids.length===pool.length)return {...seen,[key]:[question.id]};
 if(ids.includes(question.id))return seen;
 return {...seen,[key]:[...ids,question.id]};
}
