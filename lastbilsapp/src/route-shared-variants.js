const q=(id,q,a,correct,fact,source,more)=>({id,q,a,correct,fact,source,more});
const c={
 gruva:'https://www.falugruva.se/berattelse/storsta-raset-i-gruvans-historia/',
 rods:'https://www.falugruva.se/moderniallatider/',
 sista:'https://www.falugruva.se/berattelse/sista-salvan-avfyrades/',
 lugnet:'https://www.lugnet.se/om-lugnet.html',
 maja:'https://olympicteamsweden.se/idrottare/idrottare/m/maja-dahlqvist.html',
 gavle:'https://www.gavle.se/gavle-walk-of-fame/',
 nicklas:'https://sok.se/idrottare/idrottare/n/nicklas-backstrom.html',
 tag:'https://www.jarnvagsmuseet.se/utforska/tidslinje/1800-tal/1856---jarnvagen-invigs',
 tranas:'https://tranas.se/bo-miljo-och-trafik/naturvard/kommunens-skogar/naturreservat/',
 ek:'https://tranas.se/uppleva-och-gora/fritid-och-friluftsliv/naturreservat/',
 museum:'https://tranas.se/uppleva-och-gora/konst-och-kultur/eriksbergs-museum/',
 kittel:'https://sok.se/idrottare/idrottare/p/patrik-kittel.html',
 lovstad:'https://www.tranas.se/download/18.2bb07b7618b3a69b3e4a15/1774393305648/Plan_Utdrag%20ur%20Bevarandeplan%20Tran%C3%A5s%20gamla.pdf#page=5',
 mjolby:'https://www.mjolby.se/uppleva-och-gora/arkiv-och-slaktforskning/lokalhistoria',
 kvarn:'https://www.mjolby.se/download/18.54c5d1318acbd1f5c927d87/1699860410614/Utredning%20Marie%20Hagsten%20Byggnadsv%C3%A5rd%20%282021%29.%20Kvarnomr%C3%A5det%20i%20Mj%C3%B6lby%2C%20antikvarisk%20utredning.%20Siktf%C3%A4ltsanalys%20Kvarnomr%C3%A5det%20i%20Mj%C3%B6lby..pdf#page=6',
 mantorp:'https://www.mantorppark.com/om-mantorp-park/historia/',
 ridning:'https://www.mjolby.se/uppleva-och-gora/idrott-motion-och-friluftsliv/friluftsliv-och-motion/ridning',
};
export const sharedVariants={
 falun:{
  easy:[
   q('red-paint','Vilken färg förknippas med pigmentet från Falu Gruva?',['Röd','Blå','Vit'],0,'Rödmull från gruvan ger den röda färgen.',c.rods,'Ett tidigt uppdrag kom från Johan III. År 1573 ville han ha taken på slottet Tre Kronor målade med rödfärg från Falun.'),
   q('maja-sport','I vilken sport har Falun-Borlänge SK:s Maja Dahlqvist tagit OS-medaljer?',['Skidskytte','Längdskidor','Alpint'],1,'Maja Dahlqvist tävlar i längdskidor.',c.maja),
  ],
  family:[
   q('stora-stoten','Vad heter det stora dagbrottet vid Falu Gruva?',['Stora Stöten','Silversänkan','Kopparklyftan'],0,'Dagbrottet heter Stora Stöten.',c.gruva,'Den stora öppningen uppstod när delar av gruvan rasade ihop vid midsommar 1687.'),
   q('lugnet-event','Vilket världsmästerskap hölls på Lugnet 2015?',['Skid-VM','Ishockey-VM','Skidskytte-VM'],0,'Falun arrangerade nordiska skid-VM 2015.',c.lugnet),
  ],
  tricky:[
   q('last-mine','Vilket år gick de sista gruvarbetarna ner för att arbeta i Falu Gruva?',['1972','1982','1992'],2,'De sista gruvarbetarna gick ner i december 1992.',c.sista,'Brytningen i dagbrottet hade redan upphört 1979. Under gruvans sista år bröts flera olika metaller och svavel.'),
   q('maja-medal','Vilken medalj tog Maja Dahlqvist i den individuella OS-sprinten i Peking 2022?',['Brons','Silver','Guld'],1,'Hon tog silver i den individuella sprinten.',c.maja,'Vid sitt första OS tog hon medalj i alla tre grenar hon startade i: silver i sprint och sprintstafett samt brons i stafett.'),
  ],
 },
 gavle:{
  easy:[
   q('nickname','Vilket namn blev Gävlebon Joel Hägglund känd under i USA?',['Joe Hill','Bob Dylan','Woody Guthrie'],0,'Joel Hägglund kallade sig Joe Hill i Amerika.',c.gavle,'Hans barndomshem i Gamla Gefle är ett museum om hans liv.'),
   q('rail-type','Vilken typ av lok är Prins August på Järnvägsmuseet i Gävle?',['Ett diesellok','Ett ånglok','Ett ellok'],1,'Prins August är ett av statens första ånglok.',c.tag),
  ],
  family:[
   q('nicklas-team','Vilken NHL-klubb representerade Gävleprofilen Nicklas Bäckström vid OS i Sotji 2014?',['Boston Bruins','Chicago Blackhawks','Washington Capitals'],2,'Nicklas Bäckström spelade för Washington Capitals.',c.nicklas,'Han debuterade i OS i Vancouver 2010. Vid nästa OS blev Sverige tvåa i ishockey.'),
  ],
  tricky:[
   q('rail-origin','I vilken brittisk stad tillverkades Gävles museilok Prins August?',['Manchester','London','Edinburgh'],0,'Tillverkaren Beyer, Peacock & Co låg i Manchester.',c.tag,'Prins August är det bevarade exemplaret av de sex första ångloken som staten köpte från tillverkaren.'),
  ],
 },
 tranas:{
  easy:[
   q('illern','Vilket av de här är ett naturreservat i Tranås?',['Illern','Skuleskogen','Stenshuvud'],0,'Illern är ett av naturreservaten i Tranås kommun.',c.tranas),
   q('old-school','Vad var byggnaden som nu rymmer Eriksbergs museum i Tranås tidigare?',['En brandstation','En skola','En järnvägsstation'],1,'Byggnaden var Eriksbergs folkskola.',c.museum,'Skolan började använda byggnaden 1884 och höll till där i ungefär hundra år.'),
  ],
  family:[
   q('kittel','I vilken gren inom ridsporten har Tranås Ridklubbs Patrik Kittel tävlat i OS?',['Fälttävlan','Hoppning','Dressyr'],2,'Patrik Kittel tävlar i dressyr.',c.kittel),
   q('ekberg','Vilka två trädslag är Ekbergsparken i Tranås särskilt känd för?',['Ek och hassel','Bok och lind','Gran och tall'],0,'Ek och hassel präglar reservatet i centrala Tranås.',c.ek),
  ],
  tricky:[
   q('lovstad','Vad hette den mindre bebyggelse som föregick Tranås framväxt vid järnvägen?',['Lövstad','Hultstad','Ekstad'],0,'Orten hette Lövstad före stambanans utbyggnad.',c.lovstad,'Östra stambanan kom 1874. Tranås fick stadsrättigheter 1919.'),
   q('town-right','Vilket år fick Tranås stadsrättigheter?',['1889','1919','1949'],1,'Tranås fick stadsrättigheter 1919.',c.lovstad),
  ],
 },
 mjolby:{
  easy:[
   q('mantorp-motor','Vilken typ av bana invigdes vid Mantorp Park 1969?',['En motocrossbana','En speedwaybana','En asfalterad racingbana'],2,'Mantorp Park byggdes för racing på asfalt.',c.mantorp),
   q('eldslosa','Vilken idrott tränar man på anläggningen vid Eldslösa i Mjölby?',['Ridning','Curling','Bågskytte'],0,'Mjölbys ridsportanläggning ligger vid Eldslösa.',c.ridning),
  ],
  family:[
   q('rail-growth','Vad fick Mjölby att växa från 1873?',['En järnvägsanslutning','En ny väg över Svartån','En kanal för godstrafik'],0,'Järnvägen kom till Mjölby 1873.',c.mjolby,'Den gamla kvarnbyn blev också en järnvägsknut och växte när människor och varor kunde färdas med tåg.'),
   q('turbine','Vad ersatte kvarnarnas gamla vattenhjul i Mjölby mot slutet av 1800-talet?',['Ångpannor','Vattenturbiner','Vindsnurror'],1,'Kvarnarna gick över från hjul- till turbindrift.',c.kvarn),
  ],
  tricky:[
   q('track-year','Vilket år invigdes Mantorp Park?',['1959','1969','1979'],1,'Racingbanan i Mantorp invigdes 1969.',c.mantorp),
   q('town-year','Vilket år ombildades Mjölby municipalsamhälle till Mjölby stad?',['1890','1920','1950'],1,'Mjölby blev stad 1920.',c.mjolby),
  ],
 },
};
export function expandSharedBanks(places){
 return Object.fromEntries(Object.entries(places).map(([id,town])=>{
  const extras=sharedVariants[id];
  return [id,extras?{...town,bank:Object.fromEntries(Object.entries(town.bank).map(([level,old])=>[level,[...old,...(extras[level]??[])]]))}:town];
 }));
}
