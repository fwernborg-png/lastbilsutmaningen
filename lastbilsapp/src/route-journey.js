import {landscapeCrossing} from './route-landscape-questions.js';

const toBonus=(p,origin)=>({...p,id:'landskap-'+p.id,kind:'landscape',origin:{lat:origin.lat,lon:origin.lon,radius:origin.radius}});
const forward=toBonus(landscapeCrossing.forward,landscapeCrossing.reverse);
const reverse=toBonus(landscapeCrossing.reverse,landscapeCrossing.forward);
export const landscapePlaces={[forward.id]:forward,[reverse.id]:reverse};

export function withLandscape(stops,corridorId){
 if(corridorId!=='veberod-vetlanda')return stops;
 return stops.flatMap((stop,i)=>{
   const next=stops[i+1]?.id;
   if(stop.id===landscapeCrossing.afterForward&&next===landscapeCrossing.afterReverse)return [stop,forward];
   if(stop.id===landscapeCrossing.afterReverse&&next===landscapeCrossing.afterForward)return [stop,reverse];
   return [stop];
 });
}
