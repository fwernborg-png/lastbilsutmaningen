import {vetlandaNassjoPlaces,vetlandaNassjoIds} from './route-vetlanda-nassjo.js';
import {loddeVetlandaPlaces} from './route-lodde-vetlanda.js';
import {e4SouthPlaces,e4SouthIds} from './route-e4-south.js';
import {expandSharedBanks} from './route-shared-variants.js';
import {towns as west} from './route-questions.js';
import {vetlandaGavlePlaces,vetlandaGavleIds} from './route-vetlanda-gavle.js';

import {falunGavlePlaces,falunGavleIds} from './route-falun-gavle.js';

import {vetlandaFalunPlaces,vetlandaFalunIds} from './route-vetlanda-falun.js';

import {veberodVetlandaPlaces,veberodVetlandaIds} from './route-veberod-vetlanda.js';

const westIds=['lund','landskrona','helsingborg','angelholm','halmstad','falkenberg','varberg','kungsbacka','goteborg'];
const westBank=Object.fromEntries(west.map((town,i)=>[westIds[i],{...town,id:westIds[i],historyId:town.name}]));
const brynas='https://www.brynas.se/gulden';
const goat='https://www.gavle.se/bo-och-uppleva/gavlebocken/';
const gavle=falunGavlePlaces.gavle;
gavle.bank.family.push({id:'first-gold',q:'Vilket år tog Brynäs IF sitt första SM-guld i ishockey?',a:['1954','1964','1974'],correct:1,fact:'Brynäs IF tog sitt första SM-guld 1964.',more:'Brynäs gick obesegrat genom det årets slutspelsserie. Klubben tog sitt första guld året efter sitt första slutspel.',source:brynas});
gavle.bank.tricky.push({id:'goat-year',q:'Vilket år restes Gävlebocken för första gången?',a:['1956','1966','1976'],correct:1,fact:'Den första Gävlebocken sattes upp den 1 december 1966.',source:goat});
export const placeBank=expandSharedBanks({...westBank,...vetlandaGavlePlaces,...falunGavlePlaces,...vetlandaFalunPlaces,...veberodVetlandaPlaces,...e4SouthPlaces,...loddeVetlandaPlaces,...vetlandaNassjoPlaces});
export const defaultCorridor='lund-goteborg';
export const corridors={
 [defaultCorridor]:{label:'Lund–Göteborg',roads:'E6',ids:westIds},
 'vetlanda-nassjo-sport':{label:'Vetlanda–Nässjö · Sportquiz',roads:'Väg 31',ids:vetlandaNassjoIds},
 // E6 via Löddeköpinge, E4 via Värnamo och väg 127 via Vrigstad och Sävsjö.
 'lund-vetlanda-lodde':{label:'Lund–Vetlanda via Lödde',roads:'E6 → E4 → väg 127',ids:['lund','loddekopinge','landskrona','helsingborg','astorp','orkelljunga','markaryd','ljungby','varnamo','vrigstad','savsjo','vetlanda']},
 'veberod-vetlanda':{label:'Veberöd–Vetlanda',roads:'Väg 11 → 13 → 23 → 31',ids:veberodVetlandaIds},
 'vetlanda-falun':{label:'Vetlanda–Falun',roads:'Väg 32 → väg 50',ids:vetlandaFalunIds},
 'falun-gavle':{label:'Falun–Gävle',roads:'E16',ids:falunGavleIds},
 'vetlanda-gavle':{label:'Vetlanda–Gävle',roads:'Väg 32 → E4',ids:vetlandaGavleIds},
 'helsingborg-mjolby':{label:'Helsingborg–Mjölby',roads:'E4',ids:e4SouthIds},
};
export function stopsFor(corridorId=defaultCorridor){
 const ids=corridors[corridorId]?.ids??[];
 if(ids.some(id=>!Object.hasOwn(placeBank,id)))return [];
 return ids.map(id=>placeBank[id]);
}
