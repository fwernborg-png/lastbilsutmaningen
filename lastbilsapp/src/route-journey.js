import {landscapeCrossing} from './route-landscape-questions.js';

const toBonus=(p,origin)=>({...p,id:'landskap-'+p.id,kind:'landscape',origin:{lat:origin.lat,lon:origin.lon,radius:origin.radius}});
const forward=toBonus(landscapeCrossing.forward,landscapeCrossing.reverse);
const reverse=toBonus(landscapeCrossing.reverse,landscapeCrossing.forward);
export const landscapePlaces={[forward.id]:forward,[reverse.id]:reverse};

// E4 landskapsgräns near Yxenhult: 56.404700 N, 13.539684 E.
// Feature 223 (same landscape geometry as Rv 23); pins ~2.8 km either side along E4.
const e4North={...landscapeCrossing.forward,lat:56.426994,lon:13.560134};
const e4South={...landscapeCrossing.reverse,lat:56.386082,lon:13.509990};
const rv23={afterForward:landscapeCrossing.afterForward,afterReverse:landscapeCrossing.afterReverse,forward,reverse};
const e4={afterForward:'orkelljunga',afterReverse:'markaryd',forward:toBonus(e4North,e4South),reverse:toBonus(e4South,e4North)};
const byCorridor=new Map([
 ['veberod-vetlanda',rv23],['lund-vetlanda-lodde',e4],
]);

export function withLandscape(stops,corridorId){
 const cross=byCorridor.get(corridorId);
 if(!cross)return stops;
 return stops.flatMap((stop,i)=>{
   const next=stops[i+1]?.id;
   if(stop.id===cross.afterForward&&next===cross.afterReverse)return [stop,cross.forward];
   if(stop.id===cross.afterReverse&&next===cross.afterForward)return [stop,cross.reverse];
   return [stop];
 });
}
