import {variants,deeper} from './route-sports.js';
export const levels={
 easy:{label:'Lätt',description:'En varmstart'},
 family:{label:'Familj',description:'Alla kan vara med'},
 tricky:{label:'Klurig',description:'För den pålästa'},
};

const park='https://www.lunduniversity.lu.se/about-university/visit-lund-university/campus-locations';
const university='https://www.lu.se/node/9163';
const fortress='https://www.sfv.se/vara-fastigheter/sverige/skane-lan/landskrona-citadell';
const tycho='https://www.landskrona.se/uppleva-och-gora/kultur/tycho-brahe-museet/pa-museet/utstallningar/';
const tower='https://media.helsingborg.se/uploads/networks/4/sites/151/2017/04/rapport_riksintressen_och_regleringar_fortydligande_riksintresse_kulturmiljo_helsingborg_stadsplan2017.pdf#page=14';
const angelholm='https://www.engelholm.se/download/18.2dd38c4218cedba15273104/1710253022811/%25C3%2596P%25202035%2520Del%25201%2520antagen%2520KF%2520170828%2520vers001.pdf#page=16';
const halmstadBeach='https://www.halmstad.se/upplevaochgora/idrottmotionochfriluftsliv/friluftslivochmotion/badplatserstranderochaventyrsbad/stranderochbadplatser.n1372.html';
const halmstadCastle='https://www.halmstad.se/download/18.5c29421119988ff29994fd9c/1759158369793/Kulturmilj%C3%B6program%20f%C3%B6r%20Halmstads%20stad.pdf#page=109';
const skrea='https://falkenberg.se/se-gora/platser/skrea-strand/';
const tullbron='https://kommun.falkenberg.se/document/bygga-bo-och-miljo/bygglov/2843-kulturmiljoeprogram-falkenberg-stad/file#page=30';
const kallbad='https://visitvarberg.se/uppleva/spa/kallbadhuset';
const bocksten='https://museumhalland.se/bockstensmannen/';
const tjolo='https://kungsbacka.se/download/18.7fb1ff91800450f18320ac6/1650980082432/Naturv%25C3%25A5rdsplan.pdf#page=182';
const gota='https://goteborg.se/wps/portal?uri=gbglnk%3A20221026144542801';
const liseberg='https://www.liseberg.se/om-liseberg';

const q=(q,a,correct,fact,source)=>({q,a,correct,fact,source});
export const questions={
 Lund:{
  family:q('Vad heter parken mellan domkyrkan och universitetets huvudbyggnad?',['Universitetsparken','Lundagård','Stadsparken'],1,'I Lundagård ligger också Kungshuset, universitetets tidigare huvudbyggnad.',park),
  tricky:q('Vilket år grundades Lunds universitet?',['1646','1686','1666'],2,'Universitetet grundades 1666. Invigningen hölls två år senare.',university),
 },
 Landskrona:{
  family:q('Vad kallas fästningen med vallgrav vid Landskronas kust?',['Citadellet','Kärnan','Bohus fästning'],0,'Citadellet byggdes för att kontrollera trafiken genom Öresund.',fortress),
  tricky:q('Vad hette Tycho Brahes underjordiska observatorium på Ven?',['Uraniborg','Stjärneborg','Svanholm'],1,'Tycho Brahe anlade Stjärneborg som en mer skyddad plats för sina observationer.',tycho),
 },
 Helsingborg:{
  family:q('Vad heter det medeltida tornet som blickar ut över Helsingborg?',['Rådhustornet','S:ta Maria kyrkas torn','Kärnan'],2,'Kärnan är den del av den medeltida borgen som finns kvar.',tower),
  tricky:q('Under vilket århundrade byggdes stentornet Kärnan som vi ser i dag?',['1300-talet','1200-talet','1500-talet'],0,'Det fyrkantiga tornet ersatte ett äldre, runt försvarstorn.',tower),
 },
 Ängelholm:{
  family:q('Vilken å slingrar sig genom centrala Ängelholm?',['Vege å','Rönne å','Lagan'],1,'Rönne å passerar Ängelholm på väg ut mot Skälderviken.',angelholm),
  tricky:q('Vilken dansk kung gav Ängelholm stadsprivilegier 1516?',['Hans','Fredrik I','Kristian II'],2,'Ängelholm fick stadsprivilegier under Kristian II:s tid.',angelholm),
 },
 Halmstad:{
  family:q('Vilken badstrand ligger ungefär åtta kilometer väster om Halmstad?',['Skrea strand','Apelviken','Tylösand'],2,'Tylösand ligger vid Tylöbukten, väster om stadskärnan.',halmstadBeach),
  tricky:q('Vilken svensk kung mötte Danmarks Christian IV på Halmstads slott 1619?',['Gustav II Adolf','Karl IX','Karl X Gustav'],0,'När kungarna möttes var Halmstads slott färdigbyggt.',halmstadCastle),
 },
 Falkenberg:{
  family:q('Vad heter den långa sandstranden nära centrala Falkenberg?',['Skrea strand','Vallersvik','Tylösand'],0,'Skrea strand är ett av Falkenbergs mest kända badställen.',skrea),
  tricky:q('Vilket år stod stenvalvsbron Tullbron över Ätran klar?',['1721','1761','1801'],1,'Den byggdes i stället för en träbro vid en smal passage över Ätran.',tullbron),
 },
 Varberg:{
  family:q('Vad heter badbyggnaden på pelare nära Varbergs fästning?',['Varmbadhuset','Kallbadhuset','Kurhuset'],1,'Det nuvarande kallbadhuset är det tredje på platsen.',kallbad),
  tricky:q('Under vilket årtionde hittades Bockstensmannen i mossen?',['1910-talet','1920-talet','1930-talet'],2,'Två barn hittade Bockstensmannen sommaren 1936.',bocksten),
 },
 Kungsbacka:{
  family:q('Vilket slott ligger på en halvö i Kungsbackafjorden?',['Tjolöholms slott','Gunnebo slott','Nääs slott'],0,'Tjolöholms slott ligger på en halvö i fjorden.',tjolo),
  tricky:q('Vilken engelsk stil förknippas med Tjolöholms slott?',['Georgiansk','Tudor','Regency'],1,'Arkitekturen hämtar inspiration från Tudortiden.',tjolo),
 },
 Göteborg:{
  family:q('Vilken älv går mellan centrala Göteborg och Hisingen?',['Nordre älv','Säveån','Göta älv'],2,'Hisingsbron går över Göta älv.',gota),
  tricky:q('Vilket år öppnade Liseberg?',['1923','1903','1943'],0,'Parken öppnade 1923 i samband med Göteborgs 300-årsfirande.',liseberg),
 },
};
export const validLevel=key=>Object.hasOwn(levels,key)?key:'family';
export function atLevel(town,key){
 const tier=validLevel(key);
 return tier==='easy'?town:{...town,...questions[town.name]?.[tier]};
}

export function poolFor(town,key){
 const tier=validLevel(key);
 const baseId=(town.historyId??town.id??town.name)+':'+tier;
 if(town.bank)return (town.bank[tier]??[]).map(question=>({...town,...question,id:baseId+':'+question.id,placeId:town.id}));
 const base={...atLevel(town,tier),id:baseId,placeId:town.id,more:deeper[baseId]};
 const extra=(variants[town.name]?.[tier]??[]).map(question=>({...town,...question,id:baseId+':'+question.id,placeId:town.id}));
 return town.name==='Göteborg'?[...extra.slice(0,1),base,...extra.slice(1)]:[base,...extra];
}
