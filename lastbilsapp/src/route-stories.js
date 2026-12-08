const story=(text,...sources)=>({text,sources});
export const routeStories={
 'veberod:family:veberod:family:1':story(
  'Fälad är ett äldre ord för gemensam betesmark. När byarnas djur slutade beta lika mycket på Romeleåsen började delar av landskapet växa igen med hassel. I Dörröds fälad har man öppnat upp en del av den gamla betesmarken och låtit hassellunden bredvid vara kvar. På en kort promenad går det alltså att se två helt olika resultat av hur marken har skötts.',
  'https://lund.se/uppleva-och-gora/natur-lekplatser-och-parker/naturomraden/veberods-naturomraden'),
 'sjobo:family:sjobo:family:1':story(
  'Piratens pappa var stins i Vollsjö. Själv arbetade Piraten som advokat, men i Tranås började han skriva Bombi Bitt och jag, som kom ut 1932. Stationshuset där han växte upp är rivet, men den gamla banvaktsstugan står kvar och rymmer museet. Utanför finns figurer ur böckerna, bland annat Bombi Bitt och katten Skorpan.',
  'https://www.piratensallskapet.se/vem-var-piraten/','https://www.piratensallskapet.se/piratenmuseet/','https://www.piratensallskapet.se/wp-content/uploads/2024/01/Piraten-vanartig-son.pdf#page=18'),
 'sjobo:family:sjobo:family:2':story(
  'Sjöbo har både en sommarmarknad och en höstmarknad. Höstens Mikaeli marknad hörde ihop med skörden. När äpplena var plockade och säden tröskad kunde man sälja sådant gården hade gott om och köpa kläder inför vintern. Sjöbo kommun berättar att flera av sommarens marknadshandlare har återkommit i årtionden, och att traditionen i vissa familjer har gått vidare till nästa generation.',
  'https://www.sjobo.se/uppleva-och-gora/sjobo-och-mikaeli-marknad.html'),
 'horby:family:horby:family:1':story(
  'Vid Ringsjön rymmer Fulltofta både våtmarker och gamla ekar. En av ekarnas mer ovanliga invånare är läderbaggen, en stor skalbagge som lever i gamla ihåliga träd. Vill man hellre spana efter större djur finns en fågelplattform vid Gäddängen, nära sjöns strand. Samma reservat bjuder alltså på två väldigt olika världar: livet inne i träden och fågellivet ute vid vattnet.',
  'https://www.lansstyrelsen.se/skane/besoksmal/naturreservat/horby/fulltofta.html'),
 'hoor:family:hoor:family:1':story(
  'H 65 hade förlorat två raka cupfinaler när klubben gick till final igen 2025. Den här gången stod Skuru för motståndet i Alingsås. Det var bara två måls skillnad i paus, men Höör drog ifrån och vann med 30–18. Cassandra Tollbring gjorde tio av målen när klubben tog sitt första guld i Svenska cupen.',
  'https://handbollsligan.se/damligan/hoor-tog-hem-cupguldet/'),
 'hassleholm:family:hassleholm:family:1':story(
  'Föreställ dig att växa upp i ett hus där din släkt bott i över trehundra år. Så såg Hovdalas historia ut för familjen Ehrenborg, som bodde här från 1665 till 1981. Slottets historia berättas inte bara i paradvåningen. Titta också efter porttornet, stallet, köksträdgården och orangeriet: byggnader och miljöer med helt olika uppgifter i vardagen.',
  'https://turism.hassleholm.se/h/besok-hovdala-slott/guidade-turer','https://turism.hassleholm.se/h/besok-hovdala-slott/butik-och-information'),
 'osby:family:osby:family:1':story(
  'BRIO började inte med leksakståg, utan med träkorgar. I katalogen från 1907 dök företagets första leksak upp: en liten häst som tillverkades lokalt och kom att kallas Osbyhästen. När BRIO fyllde hundra år öppnade de ett leksaksmuseum i sina gamla lagerlokaler i Osby. Det är därifrån dagens Lekoseum har vuxit fram.',
  'https://www.lekoseum.se/tidslinje/','https://www.lekoseum.se/announcement/1907-2/'),
 'almhult:family:almhult:family:1':story(
  'Före varuhuset fanns en möbelutställning i en nedlagd snickerifabrik. Den öppnade 1953 för att kunderna skulle kunna prova möblerna i stället för att bara se dem i en postorderkatalog. När utställningen blev för trång byggde IKEA nytt på andra sidan gatan. Titta på gamla bilder av byggnaden: de stora pelarna formades som bokstaven V.',
  'https://www.ikeamuseum.com/sv/utforska/berattelsen-om-ikea/det-forsta-ikea-varuhuset/'),
 'vaxjo:family:vaxjo:family:1':story(
  'Närmare 1,3 miljoner svenskar lämnade landet för USA och Kanada under perioden 1846 till 1930, enligt Utvandrarnas hus. I Växjö finns inte bara föremål och dokument om deras resor. Svenska Emigrantinstitutet har också omkring tre tusen ljudband med intervjuer med svenskamerikaner. På så sätt finns deras egna röster kvar, inte bara siffror över hur många som reste.',
  'https://www.kulturparkensmaland.se/utvandrarnas-hus/','https://www.kulturparkensmaland.se/svenska-emigrantinstitutet/'),
 'korsberga:family:korsberga:family:1':story(
  'Dagens kyrka är mycket nyare än platsen den står på. En tidigare stenkyrka låg ungefär fyrtio meter söderut. När den beskrevs som sprucken krävde biskop Esaias Tegnér att en ny skulle byggas. Den nya kyrkan började användas redan 1856, innan den var helt färdig, och hade från början plats för närmare tusen sittande.',
  'https://www.svenskakyrkan.se/vetlanda-pastorat/korsberga-kyrka'),
 'vetlanda:family:final':story(
  'Det första guldet blev inte det sista. Nästa gång Vetlanda vann finalen var 1991, då laget slog Västerås med 4–2. Året därpå väntade Boltic igen. Det stod 2–2 i paus, men Vetlanda vann med 4–3 och försvarade sitt guld. De tre mästartitlarna kom alltså inom sju bandysäsonger.',
  'https://svenskbandy.se/svenska-mastare-herrar'),
};

// Platsberättelser kompletterar de mer specifika texterna ovan när en annan fråga lottas.
export const routePlaceStories={
 veberod:story(
  'Titta efter rött tegel nästa gång du går genom Veberöd. När järnvägen kom i slutet av 1800-talet växte det gamla samhället kring kyrkan och bäcken. Lunds bevaringsprogram beskriver hur det under stationssamhällets tid byggdes många bostadshus i rött tegel. Tegeltillverkning var också en av Veberöds egna industrier. Husens fasader berättar alltså något om både hur orten växte och vad människor arbetade med här.',
  'https://bevaringsprogram.lund.se/wiki/Omr%C3%A5desindelning_Veber%C3%B6d','https://bevaringsprogram.lund.se/wiki/Veber%C3%B6d_-_Industrimilj%C3%B6er_i_Lunds_kommun'),
 sjobo:story(
  'På Kulturens Östarp i Sjöbo kommun är det inte bara föremålen som berättar historia. Själva gårdarna gör det också: Gamlegård visar en gårdsmiljö från 1800-talet, medan Brödragården hör hemma i 1900-talet. På området finns också en väderkvarn som användes för att mala säd. Den som tittar efter kvarnen, trädgården och de gamla lantrasdjuren kan föreställa sig hur arbetet på en gård hängde ihop.',
  'https://www.kulturen.com/vara-besoksmal/kulturens-ostarp/','https://www.kulturen.com/wp-content/uploads/2024/07/besokskarta-ostarp-2024-sv-till-webb.pdf#page=1'),
 horby:story(
  'Victoria Benedictsson bodde i Hörby under senare delen av 1800-talet. När Hörby museum öppnade igen efter ett flerårigt uppehåll 2026 fick hon plats i flera utställningar, inte bara i en särskild författarhörna. Bland annat knyter museet ihop hennes texter med hur järnvägen förändrade Hörby. Det blir ett sätt att se en och samma ort både genom en författares blick och genom de stora förändringar hon levde mitt i.',
  'https://www.horby.se/nyheter/horby-museum-har-oppnat-igen-efter-sex-och-ett-halvt-ar/'),
 hoor:story(
  'Föreställ dig vad som händer med en strand när vattnet sjunker en och en halv meter. Det var ungefär så mycket Ringsjön sänktes 1883, för att människor skulle få mer mark att odla. Sjön brukar delas in i Västra Ringsjön, Östra Ringsjön och Sätoftasjön. På dagens karta möter man alltså inte bara naturens form, utan också resultatet av ett beslut om hur landskapet skulle användas.',
  'https://www.lansstyrelsen.se/download/18.51340eae1864b7149a8e4f6/1676556359322/Fulltofta_Ringsjon_bevarandeplan.pdf#page=4',
  'https://www.hoor.se/uppleva-gora/idrott-motion-och-friluftsliv/friluftsliv-och-motion/fiske/ringsjon/'),
 hassleholm:story(
  'Hässleholm är ett exempel på en stad som växte fram kring järnvägen. När Södra stambanan drogs genom trakten på 1860-talet knöts den nordskånska skogsbygden närmare andra delar av landet. Runt stationen växte en ny stad fram. På en promenad från stationen kan man därför tänka tvärtom mot många äldre städer: här kom järnvägen inte till en färdig stad. Den blev en anledning till att staden alls byggdes.',
  'https://www.hassleholm.se/download/18.28c96a201840e272ce56acc/1667225629076/Kulturmilj%C3%B6strategier%20f%C3%B6r%20H%C3%A4ssleholms%20kommun.pdf'),
 osby:story(
  'På Lekoseum kan en Barbie-utställning också berätta Osbys industrihistoria. BRIO förde Barbie till Skandinavien, samtidigt som företagets egen historia var tätt knuten till leksakstillverkning i bland annat Osby och Killeberg. Det är därför museet rymmer två olika berättelser om vad som hamnade i våra leksakslådor: saker som tillverkades i trakten och saker som kom hit från andra delar av världen.',
  'https://www.lekoseum.se/nytt-2025-europas-storsta-barbie-utstallning/','https://www.lekoseum.se/om-lekoseum/'),
 almhult:story(
  'IKEA:s möbelutställning lockade besökare till Älmhult redan innan varuhuset fanns. Ingvar Kamprad bjöd de tidiga besökarna på kaffe och kaka. När det blev vanligare att folk reste långt öppnades ett motell i Älmhult 1964. Vid invigningen gick Kamprad trots sin höjdskräck upp på motelltaket för att tala till besökarna. Det som började med att folk ville provsitta möbler hade alltså också skapat ett behov av någonstans att sova.',
  'https://ikeamuseum.com/sv/utforska/berattelsen-om-ikea/kann-dig-som-hemma/'),
 vaxjo:story(
  'Ett SM-guld kan avgöras av en enda puck. I finalserien 2015 gick den avgörande matchen mellan Växjö och Skellefteå till förlängning. Drygt tio minuter in gjorde Tuomas Kiiskinen 3–2 och Växjö Lakers tog sitt första SM-guld. För den som bara känner till Växjö som en etablerad hockeyort är det lätt att missa hur tydlig gräns den där pucken drog: före målet hade klubben aldrig vunnit ett SM.',
  'https://www.vaxjolakers.se/article/xg7asv5-4af7d/view'),
 korsberga:story(
  'Namnet Korsberga skrevs som Corsbjerg år 1310. Vetlanda pastorat återger en möjlig förklaring: en spricka i berggrunden uppfattades som korsformad. Det är en teori, inte ett säkert facit. Säkrare är var dagens kyrka finns i förhållande till den äldre stenkyrkan. Den äldre byggnaden låg ungefär fyrtio meter längre söderut. Även en kort förflyttning på kartan kan rymma flera hundra års lokalhistoria.',
  'https://www.svenskakyrkan.se/vetlanda-pastorat/korsberga-kyrka'),
 vetlanda:story(
  'Boro Vetlanda har fostrat flera spelare som nådde NHL. En av dem är Johan Franzén, född i Vetlanda. Han gick vidare till Detroit Red Wings och vann Stanley Cup med laget 2008. En annan spelare som gick genom föreningen är Erik Karlsson. För en ung hockeyspelare är det en rolig tanke: två internationella karriärer passerade samma lokala klubb i början.',
  'https://www.nhl.com/player/johan-franzen-8471309/bio','https://www.nhl.com/sv/news/vasbyaffar-unik-i-svensk-hockey-340145298'),
 falun:story(
  'Det största raset i Falu gruvas historia kom vid midsommar 1687. När berget gav vika bildades Stora Stöten, det väldiga öppna sår i marken som man kan se än i dag. Raset betydde slutet på gruvans verkliga storhetstid, men inte slutet för själva gruvdriften. Verksamheten fortsatte i ytterligare ett par hundra år. Det öppna dagbrottet är alltså bara det mest synliga kapitlet i en mycket längre historia.',
  'https://www.falugruva.se/berattelse/storsta-raset-i-gruvans-historia/','https://www.falugruva.se/evenemang/falu-gruva-efter-storhetstiden/'),
 hofors:story(
  'I Hofors finns en stålhistoria med rötter i mitten av 1500-talet, men råvaran i dagens stålverk är till stor del gamla stålföremål. Skrot smälts om, och på samma industriområde kan stålet sedan formas till exempelvis rör och ringar. En sådan ring kan bli del av ett lager som får en maskin att snurra. Det du först ser som en enkel stålring kan i nästa led få en ganska precis uppgift.',
  'https://www.ovako.com/en/contact/production-sites/hofors/','https://www.ovako.com/en/newsevents/news--press-releases/ovako-inaugurates-sek-300-million-investment-in-hofors-2463171'),
 storvik:story(
  'En gammal Storvikskalender beskriver ett litet samhälle år 1875: förutom gårdarna fanns stationshuset och ett par hus för järnvägens personal. Men när Norra stambanan nådde hit mötte den Gävle–Dala järnväg. Stationen hamnade vid Lillvik, och snart byggdes järnvägshotell, tingshus och apotek. I det gamla fotografiet av stationen och hotellet kan man nästan se hur en tågbytesplats blivit ett centrum.',
  'https://sandviken.se/kommunochpolitik/omsandvikenskommun/kommunenshistoria.8777.html',
  'https://sandviken.se/download/18.263b91e6150f761127f6af1/1465460726528/Storvikskalendern_1921_OCR_.pdf#page=2'),
 sandviken:story(
  'Namnet Sandvik har en historia som började före fabriken i Sandviken. Industrimannen Göran Fredrik Göransson trodde på Henry Bessemers sätt att tillverka stål men fick först arbeta vidare med metoden. År 1858 lyckades han i Edskens masugn i Gästrikland. Steget från ett lovande patent till stål som faktiskt gick att tillverka där blev en viktig del av historien bakom företaget som senare blev Sandvik.',
  'https://www.tekniskamuseet.se/lar-dig-mer/svenska-uppfinnare-och-innovatorer/goran-fredrik-goransson-stalindustrin/','https://www.tekniskamuseet.se/lar-dig-mer/100-innovationer/metallbearbetning/'),
 valbo:story(
  'Valbo är lätt att förknippa med köpcentrumet, men nere vid Gavleån finns en helt annan sida av orten. Mackmyra brukspark hör till en gammal järnbruksmiljö. I parken kan man gå längs kastanjeallén och följa en ljudguide som hjälper en att upptäcka spåren från brukstiden. Längs samma å finns också en kort paddlingssträcka. Det blir ett sätt att se den gamla bruksmiljön från vattnet i stället för från vägen.',
  'https://www.gavle.se/kultur-och-fritid/natur-och-friluftsliv/parker-och-natur/parker/mackmyra-brukspark/',
  'https://www.gavle.se/kultur-och-fritid/natur-och-friluftsliv/paddla-i-gavle/paddla-i-mackmyra-park/'),
 gavle:story(
  'Den första Gävlebocken började inte på Slottstorget utan i familjen Gavlens stuga i Trödje utanför staden. Brandmän från Gävle hjälpte till med bygget och bocken restes på torget inför julen 1966. Det som började med en julbock byggd lokalt blev en tradition som bockbyggare från kommunen håller vid liv. Stommen och arbetet att klä den med halm är en del av historien, inte bara hur den ser ut när den står färdig.',
  'https://www.visitgavle.se/sv/sa-byggs-gavlebocken','https://www.visitgavle.se/sv/gavlebockens-historia'),
};
