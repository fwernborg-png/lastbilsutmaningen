const q=(id,q,a,correct,fact,source,more)=>({id,q,a,correct,fact,source,more});
const place=(id,name,lat,lon,easy,family,tricky)=>({id,name,lat,lon,bank:{easy:[easy],family:[family],tricky:[tricky]}});
const bandy='https://svenskbandy.se/svenska-mastare-herrar';
const jonas='https://svenskbandy.se/nyheter/2025/joel-broberg-utsedd-till-arets-spelare-herr-ett-otroligt-kvitto-pa-en-magisk-sasong';
const eksjo='https://eksjo.se/download/18.1d2a7c7616342fe18ec9ff42/1527161473291/Kulturhistoriskt%2520handlingsprogram%2520del%25201.pdf#page=24';
const gunnar='https://sok.se/idrottare/idrottare/g/gunnar-lindstrom.html';
const tranas='https://tranas.se/uppleva-och-gora/fritid-och-friluftsliv/batliv-hamnar-och-vattensport/fiska/';
const eriksberg='https://tranas.se/uppleva-och-gora/konst-och-kultur/eriksbergs-museum/';
const mjolby='https://www.mjolby.se/uppleva-och-gora/arkiv-och-slaktforskning/lokalhistoria';
const malmslatt='https://www.linkoping.se/contentassets/dbb8135d179b497e867382870e9357d9/bilaga-1_sammanfattat-planeringsunderlag.pdf#page=5';
const flight='https://flygvapenmuseum.se/utstallning/hemliga-handlingar/';
const nkpg='https://visit.norrkoping.se/se-och-gora/museum-och-gallerier/museum-och-gallerier/arbetets-museum';
const liedholm='https://ifknorrkoping.se/125-ifk-are-nils-liedholm/';
const guest='https://sormlandsmuseum.se/program/visning-gastabud/';
const karl='https://sormlandsmuseum.se/utforska/nykopingshus/hertig-karl2/hertig-karl/';
const vabis='https://www.scania.com/group/en/home/about-scania/heritage/corporate-milestones/1891-vabis-is-established.html';
const scania='https://www.scania.com/group/en/home/about-scania/heritage/corporate-milestones/1911-scania-vabis-is-created.html';
const vasa='https://www.vasamuseet.se/skola/i-klassrummet/berattelsen-om-vasa/las-berattelsen-om-vasa';
const mondo='https://sok.se/idrottare/idrottare/a/armand-duplantis.html';
const uni='https://www.uu.se/om-uu/historia';
const gustavianum='https://www.uu.se/om-uu/historia/historiska-kulturmiljoer/gustavianums-historia';
export const vetlandaGavlePlaces=Object.fromEntries([
 place('vetlanda','Vetlanda',57.4289,15.0776,
  q('bandy','I vilken sport har Vetlanda BK vunnit SM-guld?',['Ishockey','Bandy','Handboll'],1,'Vetlanda BK har vunnit SM i bandy.',bandy,'1986 slog Vetlanda IF Boltic med 2–1 i finalen. Laget tog nya SM-guld 1991 och 1992.'),
  q('final','Vilket lag besegrade Vetlanda BK i bandyfinalen 1986?',['Västerås SK','Sandvikens AIK','IF Boltic'],2,'Vetlanda slog IF Boltic med 2–1.',bandy),
  q('claesson','Vilken Vetlandaspelare utsågs till Årets spelare i svensk herrbandy både 1990/91 och 1991/92?',['Jonas Claesson','Per Fosshaug','Stefan ”Lillis” Jonsson'],0,'Bandyförbundets utmärkelse gick båda åren till Jonas Claesson.',jonas)),
 place('eksjo','Eksjö',57.6658,14.9712,
  q('houses','Vilket byggnadsmaterial präglar gårdarna i Gamla stan i Eksjö?',['Tegel','Natursten','Trä'],2,'De äldre trähusen präglar Gamla stan i Eksjö.',eksjo),
  q('spjut','I vilken gren tog Eksjöbon Gunnar Lindström OS-silver i Paris 1924?',['Diskus','Spjut','Längdhopp'],1,'Gunnar Lindström kom tvåa i spjutkastning.',gunnar,'Efter OS kastade han 66,62 meter hemma i Eksjö, ett nytt världsrekord. Han tävlade även i OS 1920 och 1928.'),
  q('fire','Vilket år drabbades södra delen av Eksjös stadskärna av en stor stadsbrand?',['1856','1816','1896'],0,'Branden ödelade den södra stadsdelen 1856.',eksjo)),
 place('tranas','Tranås',58.0372,14.9782,
  q('sommen','Vilken sjö ligger intill Tranås?',['Vättern','Sommen','Bolmen'],1,'Sommen ligger delvis i Tranås kommun.',tranas),
  q('river','Vilken å passerar genom centrala Tranås?',['Svartån','Nissan','Lagan'],0,'Svartån slingrar sig genom centrala Tranås.',tranas),
  q('industry','Vilken lokal industri får en egen utställning på Eriksbergs museum i Tranås?',['Glasindustrin','Varvsindustrin','Pälsindustrin'],2,'Museet visar maskiner och verktyg från Tranås pälsindustri.',eriksberg)),
 place('mjolby','Mjölby',58.3254,15.1239,
  q('mills','Vilken verksamhet präglade det medeltida Mjölby vid Svartån?',['Mjölkvarnar','Sågverk','Järnbruk'],0,'Mjölby växte fram som kvarnby där bönder kunde mala sin säd.',mjolby),
  q('power','Vilken å gav kraft åt kvarnarna i Mjölby?',['Göta kanal','Svartån','Motala ström'],1,'Kvarnarna låg vid Svartåns forsar och fall.',mjolby),
  q('merge','Vilken närliggande stad blev en del av Mjölby kommun 1971?',['Vadstena','Motala','Skänninge'],2,'Skänninge stad ingick i den nya kommunen.',mjolby)),
 place('linkoping','Linköping',58.4109,15.6216,
  q('museum','Över vilket hav försvann flygplanet som bärgades och nu visas på Flygvapenmuseum?',['Östersjön','Nordsjön','Bottenviken'],0,'Den svenska DC-3:an försvann över Östersjön 1952.', 'https://flygvapenmuseum.se/utstallning/flygplanet-som-forsvann-2/'),
  q('malmslatt','I vilken ort strax väster om Linköping ligger Flygvapenmuseum?',['Ljungsbro','Malmslätt','Linghem'],1,'Flygvapenmuseum ligger i Malmslätt.',malmslatt),
  q('dc3','Vilken flygplanstyp visas i Flygvapenmuseums utställning ”Hemliga handlingar”?',['Junkers Ju 52','Lockheed Electra','Douglas DC-3'],2,'Utställningen visar en bärgad DC-3.',flight,'Planet försvann 1952. Det skulle dröja över femtio år innan vraket återfanns.')),
 place('norrkoping','Norrköping',58.5878,16.1924,
  q('river','Vilket vattendrag går genom Norrköpings industrilandskap?',['Motala ström','Fyrisån','Gavleån'],0,'Motala ström rinner genom industrilandskapet.',nkpg),
  q('strykjarn','Vilket smeknamn har huset där Arbetets museum ligger?',['Strykjärnet','Kaffekvarnen','Vävspolen'],0,'Arbetets museum ligger i Strykjärnet.',nkpg,'Huset byggdes 1916–1917 och var från början ett bomullsväveri.'),
  q('milan','Vilken italiensk klubb värvade Nils Liedholm och Gunnar Nordahl från IFK Norrköping 1949?',['Juventus','Inter','AC Milan'],2,'Både Liedholm och Nordahl hamnade i AC Milan 1949.',liedholm)),
 place('nykoping','Nyköping',58.7533,17.0097,
  q('castle','Vilka bjöd kung Birger till festen på Nyköpingshus 1317?',['Sina söner','Sina bröder','Sina kusiner'],1,'Kung Birger tog emot sina bröder Erik och Valdemar, men festkvällen slutade med att de fängslades.',guest),
  q('birger','Vilken kung bjöd in sina två bröder till Nyköpings gästabud?',['Birger','Magnus Eriksson','Karl IX'],0,'Kung Birger tog emot bröderna Erik och Valdemar 1317.',guest),
  q('hertig','Som vilken kung blev hertigen Karl, som bott på Nyköpingshus, känd?',['Karl X Gustav','Karl XI','Karl IX'],2,'Hertigen blev kung Karl IX och kröntes 1607.',karl)),
 place('sodertalje','Södertälje',59.1956,17.6281,
  q('company','Vilken lastbilstillverkare har historiska rötter i Södertälje?',['Volvo','Scania','DAF'],1,'Scania har rötter i Södertäljes Vagnfabriks Aktiebolag.',vabis),
  q('rail','Vad tillverkade Vabis i Södertälje från början?',['Personbilar','Lastbilar','Järnvägsvagnar'],2,'Vabis grundades som tillverkare av järnvägsvagnar.',vabis,'Fabriken byggdes intill en järnvägsknut nära Södertälje kanal, med förbindelse till både Östersjön och Mälaren.'),
  q('merge','I vilken stad låg det Scania som gick ihop med Södertäljebaserade Vabis 1911?',['Malmö','Göteborg','Västerås'],0,'Scania låg i Malmö när bolagen gick ihop.',scania)),
 place('stockholm','Stockholm',59.3293,18.0227,
  q('vasa','Vilket stort skepp sjönk på sin första resa i Stockholm 1628?',['Götheborg','Vasa','Kronan'],1,'Vasa sjönk under sin jungfrufärd.',vasa),
  q('bargning','Vilket år bärgades Vasa?',['1901','1931','1961'],2,'Vasa lyftes till ytan i april 1961.',vasa),
  q('becko','Vilken holme låg nära platsen där Vasa sjönk?',['Beckholmen','Skeppsholmen','Långholmen'],0,'Vasa förliste vid Beckholmen.',vasa,'Skeppet låg på botten i 333 år före bärgningen.')),
 place('uppsala','Uppsala',59.8586,17.6945,
  q('mondo','Vilken gren tävlar Upsala IF:s Armand ”Mondo” Duplantis i?',['Stavhopp','Höjdhopp','Tresteg'],0,'Armand Duplantis tävlar i stavhopp.',mondo,'I Paris 2024 försvarade han sitt OS-guld och satte världsrekord med 6,25 meter.'),
  q('uni','Vilket år grundades Uppsala universitet, Sveriges första universitet?',['1377','1477','1577'],1,'Uppsala universitet grundades 1477.',uni),
  q('rudbeck','Vem lät bygga den anatomiska teatern i Gustavianum?',['Carl von Linné','Anders Celsius','Olof Rudbeck den äldre'],2,'Olof Rudbeck den äldre lät bygga teatern 1662–1663.',gustavianum)),
].map(p=>[p.id,p]));
export const vetlandaGavleIds=['vetlanda','eksjo','tranas','mjolby','linkoping','norrkoping','nykoping','sodertalje','stockholm','uppsala','gavle'];

const forngarden='https://vetlanda.se/uppleva-och-gora/aktorer/njudungs-hembygdsmuseum';
const speedway='https://ta.svemo.se/Public/Pages/TeamSections.aspx?Branch=Speedway&PageType=Sections&Season=2012&Serie=Elitserien&TeamId=62&language=sv-se';
const museum='https://eksjo.se/underwebbar/eksjo-museum/om-museet/museets-historia';
const hult='https://eksjo.se/kommun-och-politik/kommunfakta-och-statistik/eksjo-och-andra-tatorter';
const v=vetlandaGavlePlaces.vetlanda.bank;
v.easy.push(
 q('speedway','Vad heter motorsporten som Elit Vetlanda tävlade i?',['Rally','Go-kart','Speedway'],2,'Elit Vetlanda tävlade i speedway.',speedway),
 q('forngarden','Vilken miljö möter besökare på Njudungs hembygdsmuseum i Vetlanda?',['Äldre hus samlade i en park','En bevarad järnvägsstation','Ett gammalt bruk med smedja'],0,'Hembygdsmuseet visar äldre hus och inventarier i Forngården.',forngarden)
);
v.family.push(
 q('sm-year','Vilket år vann Vetlanda BK sitt första SM-guld i bandy?',['1976','1986','1996'],1,'Vetlanda vann sin första SM-final 1986.',bandy),
 q('school','Vilket museum finns i samma park som Njudungs hembygdsmuseum?',['Ett skolmuseum','Ett glasbruksmuseum','Ett järnvägsmuseum'],0,'Vetlanda museums skolmuseum ligger också i Forngårdsparken.',forngarden)
);
v.tricky.push(
 q('champions','Under vilka två år i rad blev Vetlanda BK svenska mästare i bandy?',['1986 och 1987','1991 och 1992','1994 och 1995'],1,'Vetlanda vann SM både 1991 och 1992.',bandy),
 q('rider','Vilken speedwayförare finns i Elit Vetlandas elitserietrupp 2012?',['Anders Michanek','Ove Fundin','Tomas H Jonasson'],2,'Tomas H Jonasson finns med i Svemos förarlista för laget 2012.',speedway)
);
const e=vetlandaGavlePlaces.eksjo.bank;
e.easy.push(
 q('old-town','Vilken del av Eksjös stadskärna förstördes i den stora branden 1856?',['Den södra delen','Den norra delen','Både norra och södra delen'],0,'Branden förstörde den södra stadsdelen, medan den äldre trästaden i norr klarade sig.',eksjo),
 q('gunnar-medal','Vilken medalj tog Eksjös spjutkastare Gunnar Lindström i Paris 1924?',['Guld','Silver','Brons'],1,'Gunnar Lindström kom tvåa i spjut.',gunnar)
);
e.family.push(
 q('museum-person','Vilken konstnärs verk lade grunden till samlingen på Eksjö museum?',['John Bauer','Carl Larsson','Albert Engström'],2,'En samlare av Albert Engström donerade verk på 1960-talet.',museum),
 q('tannery','Vad användes Eksjö museums tegelbyggnad till från början?',['Garveri','Bryggeri','Kvarn'],0,'Tegelhuset uppfördes 1900 åt Felix Aschans läderfabrik och dess garveri.',museum)
);
e.tricky.push(
 q('record','Hur långt kastade Gunnar Lindström när han satte världsrekord hemma i Eksjö 1924?',['62,62 meter','66,62 meter','70,62 meter'],1,'Hans världsrekordkast i Eksjö mätte 66,62 meter.',gunnar),
 q('engstrom-hult','I vilken ort i Eksjö kommun finns Albert Engströms föräldrahem?',['Mariannelund','Ingatorp','Hult'],2,'Engströmsgården är hans föräldrahem och ligger i Hult.',hult)
);
