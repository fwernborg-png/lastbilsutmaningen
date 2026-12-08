// Curated, fixed driving corridor: 11 through Veberöd–Sjöbo, 13 via Hörby and Höör,
// 23 via Hässleholm, Osby, Älmhult and Växjö to Nottebäck, 31 via Korsberga.
const L={
 veberod:'https://lund.se/uppleva-och-gora/natur-lekplatser-och-parker/naturomraden/veberods-naturomraden',
 vaif:'https://www.vaif.se/',
 mill:'https://bevaringsprogram.lund.se/wiki/Hasslem%C3%B6lla_1%3A1',
 market:'https://www.sjobo.se/uppleva-och-gora/sjobo-och-mikaeli-marknad.html',
 markets:'https://www.sjobo.se/download/18.e31632017657ed50c245abb/1608288377072/Djurmarknader%20-%20svensk%20text.pdf',
 piraten:'https://www.sjobo.se/uppleva-och-gora/kultur-i-sjobo/sjobos-kulturplatser.html',
 fulltofta:'https://www.lansstyrelsen.se/skane/besoksmal/naturreservat/horby/fulltofta.html',
 east:'https://www.lansstyrelsen.se/skane/besoksmal/naturreservat/horby/ostra-fulltofta.html',
 zoo:'https://www.skanesdjurpark.se/om-parken',
 hoor:'https://www.hoor.se/uppleva-gora/idrott-motion-och-friluftsliv/friluftsliv-och-motion/fiske/ringsjon/',
 h65:'https://svenskhandboll.se/nyheter/svenska-cupen-nyhetsarkiv/2024-02-08-ola-mansson-final4-ar-prioriterat-av-spelarna',
 h65cup:'https://handbollsligan.se/damligan/hoor-tog-hem-cupguldet/',
 hovdala:'https://turism.hassleholm.se/h/besok-hovdala-slott/hitta-hit-och-parkering',
 rail:'https://turism.hassleholm.se/bygga-bo-och-miljo/stadsutveckling-oversiktsplan-och-detaljplaner/oversiktsplan-och-detaljplaner/strategier-och-amnesspecifika-handlingsplaner/kulturmiljoplan-for-hassleholms-stad',
 hhistory:'https://www.hassleholm.se/download/18.28c96a201840e272ce56acc/1667225629076/Kulturmilj%C3%B6strategier%20f%C3%B6r%20H%C3%A4ssleholms%20kommun.pdf',
 lek:'https://www.lekoseum.se/om-lekoseum/',
 trains:'https://www.lekoseum.se/',
 dolls:'https://www.lekoseum.se/nytt-2025-europas-storsta-barbie-utstallning/',
 ikea:'https://ikeamuseum.com/sv/om/om-museet/',
 first:'https://www.ikeamuseum.com/sv/utforska/berattelsen-om-ikea/det-forsta-ikea-varuhuset/',
 hotel:'https://ikeamuseum.com/sv/utforska/berattelsen-om-ikea/kann-dig-som-hemma/',
 cathedral:'https://www.svenskakyrkan.se/platser/12870-vaxjo-stads-och-domkyrkoforsamling-vaxjo-domkyrka',
 cathedralHistory:'https://www.svenskakyrkan.se/vaxjo/vaxjo-domkyrka/historia',
 migration:'https://www.kulturparkensmaland.se/utvandrarnas-hus/',
 lakers:'https://www.vaxjolakers.se/article/xg7asv5-4af7d/view',
 marsh:'https://www.lansstyrelsen.se/jonkoping/besoksmal/naturreservat/stora-och-lilla-fly.html',
 kchurch:'https://www.svenskakyrkan.se/vetlanda-pastorat/korsberga-kyrka',
 parish:'https://www.svenskakyrkan.se/vetlanda-pastorat/korsberga-forsamling',
};
const place=(id,name,lat,lon,banks)=>({id,name,lat,lon,bank:Object.fromEntries(
 ['easy','family','tricky'].map((level,i)=>[level,banks[i].map(([q,a,correct,fact,more,source],j)=>({id:id+':'+level+':'+(j+1),q,a,correct,fact,more,source}))])
)});
export const veberodVetlandaPlaces = {
 veberod:place('veberod','Veberöd',55.6332,13.4941,[
  [
   ['Vilken sport spelar Veberöds AIF?',['Ishockey','Fotboll','Handboll'],1,'Veberöds AIF spelar fotboll.','Klubben arrangerar också Romelecupen.',L.vaif],
   ['Vad var Hasslemölla utanför Veberöd?',['En vattenkvarn','En väderkvarn','Ett mejeri'],0,'Hasslemölla var en vattenkvarn.','Vattnets rörelse kunde driva kvarnen.',L.mill],
  ],[
   ['Vad heter höjdområdet nära Veberöd?',['Kullaberg','Söderåsen','Romeleåsen'],2,'Romeleåsen sträcker sig förbi Veberöd.','På åsen ligger bland annat Dörröds fälad.',L.veberod],
   ['Vad hittar man söder om Idala utanför Veberöd?',['Kärr med vassruggar','Betesmark och bäckraviner','En plan bokskog utan bäckar'],1,'Söder om Idala finns betesmark som genomkorsas av bäckraviner.','I området finns även skog där djur betar.',L.veberod],
  ],[
   ['Vilket naturområde ligger uppe på Romeleåsen mellan Genarp och Veberöd?',['Dörröds fälad','Fulltofta','Stenshuvud'],0,'Dörröds fälad ligger mellan Genarp och Veberöd.','Här möts bäckar, höjder och öppna betesmarker.',L.veberod],
   ['Från vilket håll kommer bäcken vid Hasslemölla enligt Lunds bevaringsprogram?',['Från Öresund i väster','Från Ringsjön i norr','Från Romeleåsen i söder'],2,'Bäcken rinner norrut från Romeleåsen.','Hasslemölla ligger vid bäcken öster om Veberöd.',L.mill],
  ],
 ]),
 sjobo:place('sjobo','Sjöbo',55.6348,13.6825,[
  [
   ['Vilken återkommande sommartradition lockar många till Sjöbo?',['En musikfestival','En sommarmarknad','En hantverksmässa'],1,'Sjöbo har en välkänd sommarmarknad.','Den hålls på marknadsplatsen i centrala Sjöbo.',L.market],
   ['Vad för slags plats är Kulturens Östarp i Sjöbo kommun?',['Ett friluftsmuseum','Ett konstgalleri','En botanisk trädgård'],0,'Kulturens Östarp är ett friluftsmuseum.','Sjöbo kommun lyfter det som en av traktens kulturplatser.',L.piraten],
  ],[
   ['Vilken författare har ett museum om sitt liv i Vollsjö?',['Astrid Lindgren','Selma Lagerlöf','Fritiof Nilsson Piraten'],2,'Piratenmuseet berättar om Fritiof Nilsson Piraten.','Vollsjö ligger i Sjöbo kommun.',L.piraten],
   ['Under vilket århundrade började Sjöbo sommarmarknad?',['1700-talet','1800-talet','1900-talet'],1,'Sommarmarknaden började 1864.','Marknaden är fortfarande ett välkänt sommarnöje.',L.market],
  ],[
   ['Vilket år startade Sjöbo sommarmarknad?',['1864','1894','1924'],0,'Sjöbo kommun anger 1864 som startår.','Det var under senare delen av 1800-talet.',L.market],
   ['Varför flyttades Sjöbos sommarmarknad från augusti till juli?',['För att sammanfalla med Mikaeli marknad','För att undvika en krock med en grannorts marknad','För att augustidatumet krockade med skörden'],2,'Marknaden hölls först i augusti men flyttades eftersom den störde skörden.','Kommunens lokalhistoriska text beskriver också de gamla djurmarknaderna.',L.markets],
  ],
 ]),
 horby:place('horby','Hörby',55.8492,13.6459,[
  [
   ['Var i Fulltofta kan man börja en vandring och få tips om lederna?',['Vid Höörs station','Vid Fulltofta Naturcentrum','Vid Hörby museum'],1,'Fulltofta Naturcentrum är en utgångspunkt för flera vandringsleder.','Från naturcentrum kan man gå mot bland annat gamla betesmarker.',L.fulltofta],
   ['Vilka riktigt gamla träd kan man upptäcka i Fulltofta?',['Ekar','Bokar','Lindar'],0,'Fulltofta har flera gamla jätteekar.','En del av dem är ihåliga och rymmer liv för olika smådjur.',L.fulltofta],
  ],[
   ['Vilken sjö ligger Fulltoftas naturreservat vid?',['Vombsjön','Finjasjön','Ringsjön'],2,'Fulltofta gård och Fulltofta-Häggenäs ligger vid Ringsjön.','Vid Gäddängen finns en plats där man kan spana efter fåglar.',L.fulltofta],
   ['Vilken typ av skog dominerar i reservatet Östra Fulltofta?',['Fjällbjörkskog','Ädellövskog','Kusttallskog'],1,'Östra Fulltofta domineras av ädellövskog.','Reservatet ligger på sluttningen mot Ringsjön.',L.east],
  ],[
   ['Vad heter den gamla jätteeken som står vid vägen innan Fiskarehus i Fulltofta?',['Gäddeeken','Slottsboken','Hörbylinden'],0,'Den stora eken heter Gäddeeken.','I samma område finns också den gamla eken Treklöften.',L.fulltofta],
   ['Vilken av dessa fåglar nämner länsstyrelsen från Östra Fulltofta?',['Kungsfågel','Fiskgjuse','Spillkråka'],2,'Spillkråkan nämns i beskrivningen av Östra Fulltofta.','Spillkråkan är en hackspett.',L.east],
  ],
 ]),
 hoor:place('hoor','Höör',55.933,13.541,[
  [
   ['Vilken del av världen kommer de vilda djurarter som Skånes Djurpark visar från?',['Norden','Afrika','Sydamerika'],0,'Skånes Djurpark fokuserar på djur som hör hemma i Norden.','Parken ligger norr om Höör.',L.zoo],
   ['Vilket av djuren är Nordens största hjortdjur och finns i Skånes Djurpark?',['Rådjur','Dovhjort','Älg'],2,'Älg är ett av djuren i Skånes Djurpark.','Här finns också bland annat björn och varg.',L.zoo],
  ],[
   ['I vilken sport tävlar Höörs HK H 65?',['Fotboll','Handboll','Innebandy'],1,'Höörs HK H 65 är en handbollsklubb.','Damlaget tog SM-guld säsongen 2016/17.',L.h65],
   ['Hur många delar brukar Ringsjön delas in i?',['Tre','Två','Fem'],0,'Ringsjön brukar delas in i tre delar.','De är Västra Ringsjön, Östra Ringsjön och Sätoftasjön.',L.hoor],
  ],[
   ['När öppnade Skånes Djurpark för första gången?',['1925','1952','1985'],1,'Djurparken öppnade 1952.','Den ligger några kilometer norr om Höör.',L.zoo],
   ['Vilken säsong tog Höörs HK H 65 sitt första cupguld enligt Handbollsligan?',['2016/17','2020/21','2024/25'],2,'Höör tog sitt första cupguld säsongen 2024/25.','Det ska inte blandas ihop med lagets SM-guld 2017.',L.h65cup],
  ],
 ]),
 hassleholm:place('hassleholm','Hässleholm',56.1691,13.8013,[
  [
   ['Vilket färdsätt var särskilt viktigt när Hässleholm växte fram?',['Båt','Tåg','Flyg'],1,'Järnvägen var viktig när Hässleholm växte fram.','Staden utvecklades till en järnvägsknut.',L.rail],
   ['Vad finns i Hovdala söder om Hässleholm?',['Ett slott','En väderkvarn','En klosterruin'],0,'Hovdala slott ligger söder om Hässleholm.','Det är ungefär sju kilometer från staden.',L.hovdala],
  ],[
   ['Vilken sjö ligger nära Hovdala slott?',['Ringsjön','Bolmen','Finjasjön'],2,'Hovdala ligger nära Finjasjöns södra del.','Slottet ligger ute på Hovdalafältet.',L.hovdala],
   ['Vilken stambana hade betydelse för att Hässleholm växte fram?',['Norra stambanan','Södra stambanan','Stambanan genom övre Norrland'],1,'Hässleholm grundades när Södra stambanan drogs fram.','Järnvägen band samman den nordskånska skogsbygden med andra orter.',L.hhistory],
  ],[
   ['Under vilket årtionde drogs Södra stambanan fram i trakten enligt kommunens kulturmiljöstrategier?',['1860-talet','1810-talet','1930-talet'],0,'Kommunens kulturmiljöstrategier anger 1860-talet.','Järnvägen bidrog till att forma staden i norra Skåne.',L.hhistory],
   ['Från vilket år daterar kommunens kulturmiljöstrategier Hovdalas gamla porttorn?',['1450','1750','1600'],2,'Kulturmiljöstrategierna anger år 1600 för porttornet.','Tornet har historiska spår från skånska kriget.',L.hhistory],
  ],
 ]),
 osby:place('osby','Osby',56.3892,14.0375,[
  [
   ['Vad samlar och visar museet Lekoseum i Osby?',['Skånska hantverksverktyg','Leksaker','Gamla spelautomater'],1,'Lekoseum är ett leksaksmuseum.','Här finns både utställningar och möjlighet att leka.',L.lek],
   ['Vilken klassisk leksak från BRIO går att leka med på Lekoseum?',['Tåg','Racerbilar','Byggkranar'],0,'Museet har klassisk BRIO-tåglek.','Besökare kan bygga och köra leksakståg.',L.trains],
  ],[
   ['Vilket leksaksföretags historia ligger bakom Lekoseum i Osby?',['Lego','Ravensburger','BRIO'],2,'BRIO öppnade museet vid sitt hundraårsjubileum.','Företagets gamla leksaker har blivit en del av museets samlingar.',L.lek],
   ['Vilken känd docka finns bland Lekoseums utställningar?',['Skrållan','Barbie','Monster High'],1,'Lekoseum har en stor Barbie-utställning.','Museet berättar om hur BRIO förde Barbie till Skandinavien.',L.dolls],
  ],[
   ['Vilket år öppnade leksaksmuseet i Osby?',['1984','1974','1994'],0,'Museet öppnade 1984, då BRIO firade sitt hundraårsjubileum.','Så småningom blev det ett museum för fler leksaksmärken.',L.lek],
   ['Vilken fabriksort nämner Lekoseum tillsammans med Osby i berättelsen om BRIO:s leksaker?',['Båstad','Höör','Killeberg'],2,'Lekoseum nämner både Osby och Killeberg.','Även lokala underleverantörer var del av leksakshistorien.',L.lek],
  ],
 ]),
 almhult:place('almhult','Älmhult',56.5581,14.1784,[
  [
   ['Vilket möbelföretag har ett museum i Älmhult?',['Jysk','IKEA','Mio'],1,'IKEA Museum ligger i Älmhult.','Museet finns i byggnaden som rymde det första varuhuset.',L.ikea],
   ['Var höll IKEA sin första permanenta möbelutställning innan varuhuset i Älmhult öppnade?',['I en nedlagd snickerifabrik','I ett gammalt stationshus','I en ombyggd spannmålslada'],0,'Den första möbelutställningen i Älmhult öppnade 1953 i en nedlagd snickerifabrik.','Fem år senare invigdes varuhuset på andra sidan gatan.',L.first],
  ],[
   ['När öppnade det första IKEA-varuhuset i Älmhult?',['1948','1968','1958'],2,'Det första varuhuset öppnade 1958.','På platsen finns i dag IKEA Museum.',L.first],
   ['Vem tog initiativet till IKEA:s första varuhus i Älmhult?',['Alfred Nobel','Ingvar Kamprad','Ivar Kreuger'],1,'Ingvar Kamprad drev fram IKEA:s första varuhus.','Älmhult är en central plats i företagets historia.',L.first],
  ],[
   ['Vilket år öppnade IKEA Museum i det gamla varuhuset?',['2016','1998','2008'],0,'IKEA Museum öppnade 2016.','Det första varuhuset hade öppnat i samma hus 1958.',L.ikea],
   ['Vilken arkitekt ritade det första IKEA-varuhuset i Älmhult?',['Ralph Erskine','Gunnar Asplund','Claes Knutson'],2,'Den lokala arkitekten Claes Knutson ritade varuhuset.','Huset stod klart 1958.',L.first],
  ],
 ]),
 vaxjo:place('vaxjo','Växjö',56.89,14.7538,[
  [
   ['Vilken sport spelar Växjö Lakers?',['Basket','Ishockey','Fotboll'],1,'Växjö Lakers spelar ishockey.','Klubben tog sitt första SM-guld 2015.',L.lakers],
   ['Hur många höga tornspiror har Växjö domkyrka?',['Två','En','Fyra'],0,'Domkyrkan känns igen på två tornspiror.','Den röda färgen är också ett kännetecken.',L.cathedral],
  ],[
   ['Till vilka två länder flyttade de svenskar vars resor står i centrum på Utvandrarnas hus i Växjö?',['Australien och Nya Zeeland','Brasilien och Argentina','USA och Kanada'],2,'Utvandrarnas hus berättar om den svenska utvandringen till USA och Kanada.','Museet bevarar bland annat brev och fotografier från dem som reste.',L.migration],
   ['Vilken färg kännetecknar Växjö domkyrkas puts?',['Vit','Röd','Gul'],1,'Domkyrkan har röd puts.','Tillsammans med de dubbla tornspirorna är den lätt att känna igen.',L.cathedral],
  ],[
   ['Vilket år tog Växjö Lakers sitt första SM-guld?',['2015','2005','2025'],0,'Växjö Lakers tog sitt första SM-guld 2015.','Guldet avgjordes i en förlängning.',L.lakers],
   ['Vem slog in det guldavgörande målet för Växjö Lakers 2015?',['Elias Pettersson','Robert Rosén','Tuomas Kiiskinen'],2,'Tuomas Kiiskinen gjorde det avgörande 3–2-målet.','Målet kom drygt tio minuter in i förlängningsperioden.',L.lakers],
  ],
 ]),
 korsberga:place('korsberga','Korsberga',57.3064,15.1270,[
  [
   ['Vilken kommun ligger det här Korsberga i?',['Växjö','Vetlanda','Sjöbo'],1,'Det här Korsberga ligger i Vetlanda kommun.','Församlingen ligger intill riksväg 31.',L.parish],
   ['Vad finns nära riksväg 31 mellan Korsberga och Lenhovda?',['Ett naturreservat med myrar','Ett naturreservat med bokskog','Ett naturreservat med sandhedar'],0,'Stora och Lilla Fly är ett naturreservat med myrar.','Myrarna är tallbevuxna.',L.marsh],
  ],[
   ['Vad var den tidigast kända kyrkan i Korsberga byggd av?',['Tegel','Gråsten','Trä'],2,'Den första kyrkan var av trä.','Den ersattes av en stenbyggnad i början av 1300-talet.',L.kchurch],
   ['Vad är en spång, som man kan gå på vid Stora och Lilla Fly?',['En stig täckt med grus','En gång av plankor över blöt mark','En gång över marken på stenblock'],1,'En spång är en smal gångbro, här längs blöt myrmark.','Längs reservatets led kan man gå mellan myrar och skog.',L.marsh],
  ],[
   ['Vilket år nämns sockennamnet Korsberga första gången i skrift enligt pastoratet?',['1310','1510','1710'],0,'År 1310 skrevs namnet Corsbjerg.','Pastoratet tror att namnet har samband med en korsformad spricka i berget.',L.kchurch],
   ['Vilken biskop krävde att den gamla kyrkan i Korsberga skulle ersättas?',['Nathan Söderblom','Olaus Petri','Esaias Tegnér'],2,'Biskop Esaias Tegnér krävde att en ny kyrka skulle byggas.','Grundstenen till den nuvarande kyrkan lades 1855.',L.kchurch],
  ],
 ]),
};
export const veberodVetlandaIds=['veberod','sjobo','horby','hoor','hassleholm','osby','almhult','vaxjo','korsberga','vetlanda'];

