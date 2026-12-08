// Fast quizrutt: väg 32 till Mjölby, därefter väg 50 via Bergslagen.
// Ortspunkterna är för frågesportens radie, inte för navigation.
const question = (id, q, a, correct, fact, source, more) => ({
  id, q, a, correct, fact, source, ...(more ? {more} : {}),
});
const place = (id, name, lat, lon, levels) => ({
  id, name, lat, lon, bank: Object.fromEntries(
    Object.entries(levels).map(([level, items]) => [
      level, items.map((item, i) => question(id + ':' + level + ':' + (i + 1), ...item)),
    ])
  ),
});

const motalaCanal = 'https://www.gotakanal.se/sv/kanalorterna/motala';
const locks = 'https://www.gotakanal.se/sv/se-gora/sevardheter/slussar-broar/borenshults-slussar';
const ride = 'https://www.vatternrundan.se/sv/var-historia';
const askHarbor = 'https://www.visitaskersund.se/inspiration-gora/skona-stunder-i-askersund';
const castle = 'https://www.visitaskersund.se/gora/smultronstallen/stjernsunds-slott';
const church = 'https://www.visitaskersund.se/gora/kultur/kyrkor/landskyrkan';
const oreCastle = 'https://www.lansstyrelsen.se/orebro/besoksmal/kulturmiljoer/orebro-slott.html';
const oreTower = 'https://www.orebro.se/kultur--fritid/kultur--sevardheter/vattentornet-svampen.html';
const oreClub = 'https://oskfotboll.se/om-orebro-sk/';
const linde = 'https://www.lindesberg.se/kommun-och-politik/kommunfakta/om-kommunen/fakta';
const lindeLake = 'https://www.lindesberg.se/forskola-skola-och-utbildning/lindeskolan---lindesbergs-gymnasium';
const volley = 'https://www.laget.se/LindesbergVolley/Event/Month/2026/10/23?eventId=30515345';
const kopTown = 'https://ljusnarsberg.se/visit-kopparberg/visit-kopparberg/se-och-gora/besoksmal/kopparberg';
const kopCourt = 'https://www.lansstyrelsen.se/orebro/besoksmal/kulturmiljoer/tingshuset-i-kopparberg.html';
const kopTrail = 'https://ljusnarsberg.se/visit-kopparberg/visit-kopparberg/se-och-gora/besoksmal/kopparstigen';
const lud = 'https://www.visitdalarna.se/resmal/ludvika';
const poet = 'https://www.visitdalarna.se/gora/sevardheter/skattlosbergs-och-luossastugan';
const energy = 'https://www.ludvika.se/jobb-och-foretagande/foretagande/fakta-om-naringslivet';
const jussi = 'https://www.borlange.se/uppleva-och-gora/kultur/jussi-bjorling';
const domnarvet = 'https://www.borlange.se/kommun-och-politik/kommunarkiv/historisk-information-om-borlange/domnarvet';
const brage = 'https://www.borlange.se/uppleva-och-gora/idrott-motion-och-friluftsliv/fotbollsplaner-och-idrottsplatser';

export const vetlandaFalunPlaces = {
  motala: place('motala', 'Motala', 58.53706, 15.03649, {
    easy: [
      ['Vilken sport utövar man i Vätternrundan?', ['Löpning', 'Cykling', 'Simning'], 1, 'Vätternrundan går på cykel med start och mål i Motala.', ride],
      ['Vad händer i en av Borenshults slussar när en båt ska upp till nästa nivå?', ['Vattennivån i slussen höjs', 'Båten dras upp på en ramp', 'En lyftplattform höjer båten'], 0, 'När vatten släpps in stiger båten med vattenytan.', locks],
    ],
    family: [
      ['Vilken kanal når Vättern vid Motala?', ['Kinda kanal', 'Dalslands kanal', 'Göta kanal'], 2, 'Motala växte fram kring arbetet med Göta kanal.', motalaCanal],
      ['Vem kopplas till både Göta kanal och Motala Verkstad?', ['Alfred Nobel', 'Baltzar von Platen', 'Anders Celsius'], 1, 'Baltzar von Platen lät inrätta en mekanisk verkstad i Motala.', motalaCanal],
    ],
    tricky: [
      ['Hur många slussar sitter ihop i Borenshults slusstrappa?', ['Tre', 'Fyra', 'Fem'], 2, 'Fem slussar tar båtarna sammanlagt 15,3 meter upp eller ner.', locks],
      ['Vilket år cyklades den första officiella Vätternrundan?', ['1966', '1976', '1986'], 0, 'Premiärloppet 1966 startade och gick i mål i Motala.', ride],
    ],
  }),
  askersund: place('askersund', 'Askersund', 58.87988, 14.90230, {
    easy: [
      ['Vid norra änden av vilken stor sjö ligger Askersund?', ['Mälaren', 'Vänern', 'Vättern'], 2, 'Askersund ligger vid Vätterns norra ände.', askHarbor],
    ],
    family: [
      ['Vilket slott ligger på en udde söder om Askersund?', ['Stjernsunds slott', 'Läckö slott', 'Gripsholms slott'], 0, 'Stjernsunds slott ligger på en udde i Alsen.', castle],
      ['Vilken sjö har man utsikt över vid Stjernsunds slott?', ['Hjälmaren', 'Alsen', 'Tisaren'], 1, 'Alsen ligger mellan Askersunds stad och herrgårdslandskapet vid Stjernsund.', castle],
    ],
    tricky: [
      ['Varför heter den gamla kyrkan Landskyrkan?', ['En ny kyrka på landsbygden ersatte stadens gamla kyrka', 'Den äldre kyrkplatsen hamnade utanför den nya stadsgränsen', 'Två landsförsamlingar byggde den som gemensam sockenkyrka'], 1, 'Kyrkan fanns redan när Askersund fick stadsprivilegier 1643 och kom att ligga utanför gränsen.', church],
    ],
  }),
  orebro: place('orebro', 'Örebro', 59.27412, 15.20660, {
    easy: [
      ['Vad kallas vattentornet i norra Örebro som invigdes 1958?', ['Svampen', 'Kronan', 'Kupan'], 0, 'Svampen känns igen på sin breda topp på en smal pelare.', oreTower],
      ['Vad står bokstaven K för i namnet ÖSK?', ['Kommitté', 'Krets', 'Klubb'], 2, 'ÖSK står för Örebro Sportklubb.', oreClub],
    ],
    family: [
      ['Vilken å rinner runt holmen där Örebro slott ligger?', ['Fyrisån', 'Svartån', 'Motala ström'], 1, 'Slottet ligger på en liten ö i Svartån.', oreCastle],
      ['Vad användes den breda toppen på Örebros landmärke Svampen ursprungligen till?', ['Den rymde en vattenreservoar', 'Den fungerade som spannmålssilo', 'Den var en radiostudio'], 0, 'Svampen byggdes som vattentorn och togs i bruk 1958.', oreTower],
    ],
    tricky: [
      ['Vilket år bildades Örebro Sportklubb?', ['1918', '1928', '1908'], 2, 'Örebro Sportklubb bildades på Kafé National den 28 oktober 1908.', oreClub],
      ['Vilket uppdrag har en lång koppling till Örebro slott, som har fungerat som bostad sedan 1764?', ['Länets landshövding', 'Riksdagens talman', 'Universitetets rektor'], 0, 'Sedan 1764 har slottet fungerat som residens för länets landshövding.', oreCastle],
    ],
  }),
  lindesberg: place('lindesberg', 'Lindesberg', 59.59202, 15.23040, {
    easy: [
      ['I vilken hall spelar Lindesberg Volley hemmamatcher?', ['Idrottshuset i Örebro', 'Lindesberg Arena', 'Karlbergshallen i Köping'], 1, 'Lindesberg Arena är platsen för hemmamatcher med Lindesberg Volley.', volley],
    ],
    family: [
      ['Vilken sjö har Lindeskolan utsikt över?', ['Lindesjön', 'Råsvalen', 'Usken'], 0, 'Lindeskolan ligger nära centrala Lindesberg, vid Lindesjön.', lindeLake],
      ['Vilken metall har länge präglat traktens bergsbruk?', ['Guld', 'Aluminium', 'Järn'], 2, 'Hyttor och järngruvor formade historien i den här delen av Bergslagen.', linde],
    ],
    tricky: [
      ['Vad hette kyrkbyn innan orten fick stadsprivilegier och bytte namn till Lindesberg?', ['Lindehamn', 'Lindesås', 'Lindesfors'], 1, 'Lindesås fick stadsprivilegier 1643 och döptes om till Lindesberg.', linde],
    ],
  }),
  kopparberg: place('kopparberg', 'Kopparberg', 59.87597, 14.99436, {
    easy: [
      ['Vad användes huset på platsen för Kopparbergs tingshus till först?', ['Som samlingslokal för gruvdriften', 'Som lager för handelsvaror', 'Som kontor för järnvägen'], 0, 'På platsen byggdes en gruvstuga redan 1641.', kopCourt],
    ],
    family: [
      ['Vilken del av traktens historia möter man längs Kopparstigen?', ['Skogsflottningen', 'Järnvägsbygget', 'Gruvdriften'], 2, 'Kopparstigen går förbi spår från den äldre gruvdriften.', kopTrail],
      ['Vilken kommun har Kopparberg som centralort?', ['Ludvika kommun', 'Ljusnarsbergs kommun', 'Hallsbergs kommun'], 1, 'Kopparberg är centralort i Ljusnarsberg.', kopTown],
    ],
    tricky: [
      ['Vilket år byggdes huset i centrala Kopparberg om till tingshus?', ['1893', '1843', '1863'], 0, 'Vid en större ombyggnad 1893 fick huset funktionen som tingshus.', kopCourt],
    ],
  }),
  ludvika: place('ludvika', 'Ludvika', 60.14959, 15.18776, {
    easy: [
      ['Vilken sjö ligger intill Ludvika?', ['Vänern', 'Vättern', 'Väsman'], 2, 'Väsman är en av sjöarna som präglar Ludvikas omgivningar.', lud],
    ],
    family: [
      ['Vilken svensk poet förknippas med Ludvikatrakten?', ['Fröding', 'Dan Andersson', 'Bellman'], 1, 'Dan Anderssons minnesstuga Luossastugan ligger i Skattlösberg i Ludvika kommun.', poet],
    ],
    tricky: [
      ['Vad hette företaget som kommunen beskriver som föregångare till Hitachi Energys verksamhet i Ludvika?', ['Elektriska Aktiebolaget Magnet', 'Ludvika Mekaniska Verkstad', 'Stora Kopparbergs Bergslags AB'], 0, 'Kommunen spårar Ludvikas långa historia inom kraftöverföring till Elektriska Aktiebolaget Magnet.', energy],
      ['Vilket verk skrev Dan Andersson enligt Visit Dalarna när han bodde i Luossastugan?', ['Dikter på vers och prosa', 'Nils Holgerssons underbara resa', 'Kolarhistorier'], 2, 'Familjen Andersson bodde i Luossastugan 1912–1915.', poet],
    ],
  }),
  borlange: place('borlange', 'Borlänge', 60.48580, 15.43714, {
    easy: [
      ['Vilket lag har Domnarvsvallen i Borlänge som hemmaplan?', ['Sandvikens IF', 'IK Brage', 'Gefle IF'], 1, 'IK Brages fotbollslag har Domnarvsvallen som hemmaplan.', brage],
      ['Vad var Borlängeprofilen Jussi Björling känd för?', ['Sång', 'Skidåkning', 'Filmregi'], 0, 'Jussi Björling blev internationellt känd som operatenor.', jussi],
    ],
    family: [
      ['Vilken älv rinner förbi Domnarvet i Borlänge?', ['Ljungan', 'Klarälven', 'Dalälven'], 2, 'Domnarvet växte fram vid en fors på Dalälvens östra sida.', domnarvet],
      ['Vad kallades Jussi Björlings sångstämma?', ['Bas', 'Tenor', 'Baryton'], 1, 'Borlänges berömde tenor har både torg och staty uppkallade efter sig.', jussi],
    ],
    tricky: [
      ['Vilka två samhällen gick samman när Borlänge stad bildades 1944?', ['Domnarvet och Borlänge köping', 'Falun och Stora Tuna', 'Säter och Domnarvet'], 0, 'Domnarvets kommun gick samman med Borlänge köping den 1 januari 1944.', domnarvet],
      ['Var ligger Jussi Björling begravd?', ['Vika kyrkogård', 'Stora Tuna kyrkogård', 'Falu skogskyrkogård'], 1, 'Jussi Björling är begravd på Stora Tuna kyrkogård i Borlänge.', jussi],
    ],
  }),
};

export const vetlandaFalunIds = [
  'vetlanda', 'eksjo', 'tranas', 'mjolby', 'motala', 'askersund', 'orebro',
  'lindesberg', 'kopparberg', 'ludvika', 'borlange', 'falun',
];
