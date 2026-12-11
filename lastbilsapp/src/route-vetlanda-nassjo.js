const vb='https://vetlandabk.se/foreningen/historia/';
const speed='https://elitspeedway.com/vetlanda/';
const disc='https://vetlanda.se/uppleva-och-gora/aktorer/vetlanda-discgolf';
const eif='https://friweb.vetlanda.se/forening/visapublik.aspx?id=EIF';
const ok='https://www.okbavern.se/om-oss';
const goif='https://friweb.vetlanda.se/forening/visapublik.aspx?id=BGOIK';
const enduro='https://friweb.vetlanda.se/forening/';
const rune='https://www.stensjonsif.se/sida/87956/runeplan';
const sif='https://www.stensjonsif.se/sida/106362/bli-medlem';
const nif='https://www.svenskalag.se/nassjoif/sida/67703/historik';
const basket='https://www.sblherr.se/game-center/o0ghwx1qgf/tshxzd8cqh/?state=pre-game';
const q=(id,q,a,correct,fact,source)=>({id,q,a,correct,fact,source});
const stop=(id,name,lat,lon,radius,easy,family,tricky)=>[id,{id,name,lat,lon,radius,bank:{easy:[easy],family:[family],tricky:[tricky]}}];
export const vetlandaNassjoPlaces=Object.fromEntries([
 stop('sport-vetlanda','Vetlanda',57.4289,15.0776,4.2,
  q('bandy','Vilken sport spelar Vetlanda BK?',['Handboll','Bandy','Ishockey'],1,'Vetlanda BK har tre SM-guld i bandy.',vb),
  q('disc','I vilket friluftsområde ligger Vetlandas discgolfbana?',['Illharjen','Källängsparken','Östanå'],2,'Discgolfbanan ligger i Östanå, vid Grumlan.',disc),
  q('speedway','Vilket av de här åren vann Vetlanda SM-guld i speedway?',['2015','2016','2017'],0,'Vetlanda vann 2015, året efter guldet 2014.',speed)),
 stop('sport-ekenassjon','Ekenässjön',57.490,15.013,3.8,
  q('football','Vilken bollsport finns hos Ekenässjöns IF?',['Fotboll','Bandy','Volleyboll'],0,'Ekenässjöns IF har fotboll och gymnastik.',eif),
  q('orient','Vilken sport ägnar sig OK Bävern i Ekenässjön och Björköby åt?',['Längdskidor','Orientering','Mountainbike'],1,'OK Bävern orienterar i trakterna kring Ekenässjön och Björköby.',ok),
  q('gym','Vilken verksamhet har Ekenässjöns IF utöver fotboll?',['Fäktning','Simning','Gymnastik'],2,'Gymnastik och fotboll är föreningens verksamhetsgrenar.',eif)),
 stop('sport-bjorkoby','Björköby',57.5178,14.9049,4,
  q('racket','Vilken racketsport finns i Björkö GOIF?',['Badminton','Tennis','Squash'],1,'Björkö GOIF har tennis, fotboll och motion.',goif),
  q('enduro','Vilken motorsport förknippas med Björkö Enduroklubb?',['Rally','Speedway','Enduro'],2,'Björkö Enduroklubb är listad som enduroförening i Vetlanda kommun.',enduro),
  q('bavern','Vilken orienteringsklubb är verksam kring Björköby?',['OK Bävern','OK Ekorren','OK Räven'],0,'OK Bävern har verksamhet för både unga och vuxna.',ok)),
 stop('sport-stensjon','Stensjön',57.58238,14.82236,4.3,
  q('sport','Vilken sport spelas på Runeplan i Stensjön?',['Fotboll','Basket','Bandy'],0,'Stensjöns IF spelar fotboll på Runeplan.',rune),
  q('pitch','Vad heter Stensjöns IF:s idrottsplats?',['Björkvallen','Runeplan','Stenvallen'],1,'Runeplan är uppkallad efter föreningens löpare Rune Gunnarsson.',rune),
  q('year','Vilket år invigdes Runeplan i Stensjön?',['1932','1942','1952'],2,'Runeplan invigdes 1952, efter ungefär ett årtiondes arbete med idrottsplatsen.',rune)),
 stop('sport-nassjo','Nässjö',57.65222,14.69444,6,
  q('basket','Vilken sport spelas när Nässjö möter Borås i SBL?',['Bandy','Basket','Handboll'],1,'SBL står för Svenska Basketligan.',basket),
  q('arena','Vad heter hallen där Nässjö Basket spelar hemma mot Borås i SBL?',['Höglandsrinken','Runeplan','Sporthallen'],2,'Sporthallen i Nässjö står som spelplats i ligans matchcenter.',basket),
  q('ice','Var spelades bandyfinalen när Nässjö IF tog SM-guld 1949?',['På en frusen sjö vid Eksjö','I en ishall i Nässjö','På Studenternas i Uppsala'],0,'Nässjö vann med 7–1 mot Edsbyn på Perstorpsgölen vid Eksjö. Det var den sista SM-finalen på sjöis.',nif)),
]);
export const vetlandaNassjoIds=Object.keys(vetlandaNassjoPlaces);
