const source={falun:'https://whc.unesco.org/en/list/1027/',lugnet:'https://www.lugnet.se/aktiviteter/backhoppning-och-nok.html',ovako:'https://www.ovako.com/en/contact/production-sites/hofors/',hofors:'https://www.visithofors.se/aktuellt/motionssimochbadkalas.5.178255071579da5c9dc35384.html',storvik:'https://sandviken.se/kommunochpolitik/omsandvikenskommun/kommunenshistoria.8777.html',storbad:'https://sandviken.se/storviksbadet',arena:'https://goranssonarena.se/arenan/mer-om-arenan/',sandvik:'https://www.home.sandvik/se/om-oss/sandvik-i-korthet/historia/grundaren-av-sandvik/',valbo:'https://www.visitgavle.se/sv/valbo-kopcentrum-valbo-kopstad',park:'https://www.gavle.se/kultur-och-fritid/natur-och-friluftsliv/parker-och-natur/parker/mackmyra-brukspark/',valbad:'https://www.visitgavle.se/sv/valbobadet',bock:'https://www.gavle.se/bo-och-uppleva/gavlebocken/',brynas:'https://www.brynas.se/historia',lok:'https://www.jarnvagsmuseet.se/utforska/samlingar/fordon'};
const q=(id,q,a,correct,fact,key,more)=>({id,q,a,correct,fact,source:source[key],more});
const place=(id,name,lat,lon,easy,family,tricky)=>({id,name,lat,lon,bank:{easy:[easy],family:[family],tricky:[tricky]}});
export const falunGavlePlaces={
 falun:place('falun','Falun',60.60687,15.63009,
 q('copper','Vilken metall blev Falu gruva känd för?',['Guld','Koppar','Aluminium'],1,'På 1600-talet var gruvan en av världens viktigaste kopparproducenter.','falun'),
 q('lugnet','På Lugnet kan man tävla i nordisk kombination. Vilken gren kombineras då med längdskidåkning?',['Backhoppning','Skidskytte','Storslalom'],0,'Nordisk kombination består av backhoppning och längdskidåkning.','lugnet'),
 q('unesco','Vilket år kom gruvområdet i Falun med på Unescos världsarvslista?',['1985','1993','2001'],2,'Världsarvet omfattar både gruvan och miljöer i landskapet omkring den.','falun')),
 hofors:place('hofors','Hofors',60.541313,16.286807,
 q('steel','Vilket material görs till bland annat rör och ringar vid Ovakos bruk i Hofors?',['Koppar','Aluminium','Stål'],2,'På stålverket görs bland annat stålrör och stålringar.','ovako'),
 q('swim','Hur lång är motionsbassängen i Hoforshallen?',['25 meter','20 meter','50 meter'],0,'Motionsbassängen är 25 meter lång. Simhallen har också en mindre bassäng för simundervisning.','hofors'),
 q('steel-century','Till vilket århundrade går ståltillverkningens historia i Hofors tillbaka, enligt Ovako?',['1200-talet','1500-talet','1800-talet'],1,'Stålverket anger rötter kring mitten av 1500-talet.','ovako')),
 storvik:place('storvik','Storvik',60.578700,16.537272,
 q('swim','Hur badar man vid Storviksbadet på sommaren?',['I bassänger utomhus','I en sjö vid en badbrygga','I bassänger inomhus'],0,'Storviksbadet är ett kommunalt friluftsbad med flera utomhusbassänger.','storbad'),
 q('rail','Vad gjorde Storvik till en järnvägsknut?',['Två järnvägar gick parallellt förbi orten','Två järnvägar möttes vid orten','Ett smalspår bytte spårvidd här'],1,'Norra stambanan anslöt till Gävle–Dala järnväg vid Storvik.','storvik'),
 q('rail-year','Vilket år drogs Norra stambanan genom Storvik?',['1865','1905','1875'],2,'När stambanan kom 1875 samlades järnvägarnas stationsområde vid Lillvik.','storvik')),
 sandviken:place('sandviken','Sandviken',60.628637,16.776467,
 q('bandy','Vilken sport spelar Sandvikens AIK i Göransson Arena?',['Bandy','Ishockey','Curling'],0,'Göransson Arena är hemmaarena för Sandvikens AIK:s bandylag.','arena'),
 q('arena','Vad heter idrottsområdet där Göransson Arena i Sandviken ligger?',['Lugnet','Jernvallen','Olympia'],1,'Arenan på Jernvallen invigdes 2009 och används också för konserter.','arena'),
 q('founder','Vem köpte Högbo bruk och lade grunden till företaget Sandvik?',['Henry Bessemer','Alfred Nobel','Göran Fredrik Göransson'],2,'Göransson förvärvade Högbo bruk, vilket ledde fram till ett nytt bolag 1862.','sandvik')),
 valbo:place('valbo','Valbo',60.633798,17.002749,
 q('shops','Vilket köpcentrum ligger längs E16 ungefär en mil väster om Gävle?',['Kupolen','Valbo Köpcentrum','Birsta City'],1,'Valbo Köpcentrum ligger vid E16 i Valbo.','valbo'),
 q('park','Vad för slags bruk hör Mackmyra brukspark till?',['Ett järnbruk','Ett pappersbruk','Ett glasbruk'],0,'Parken är en del av den bevarade järnbruksmiljön i Valbo.','park'),
 q('pool','Hur lång är bassängen på Valbobadet?',['12 meter','25 meter','16 meter'],2,'Bassängen i Valbo Sportcentrum har höj- och sänkbar botten.','valbad')),
 gavle:place('gavle','Gävle',60.673160,17.141932,
 q('goat-material','Vilket naturmaterial täcker Gävlebocken utanpå?',['Vass','Halm','Granris'],1,'Julbocken kläs i halm.','bock'),
 q('brynas','Vad heter Gävleklubben som bildades 1912 och blev berömd för ishockey?',['Brynäs IF','Leksands IF','Timrå IK'],0,'Brynäs började inte med ishockey direkt. Klubben beskriver sina första hockeyvintrar kring 1940.','brynas'),
 q('lok','Vilket ånglok från 1856 kan man se på Järnvägsmuseet i Gävle?',['Prins Eugen','Prins Wilhelm','Prins August'],2,'Prins August köptes in till den nya Södra stambanan 1856.','lok')),
};
export const falunGavleIds=['falun','hofors','storvik','sandviken','valbo','gavle'];
