const loddeHistory = 'https://www.kavlinge.se/download/18.215fa9c6198cad3e915397/1756456412720/Antagande%20L%C3%B6ddek%C3%B6pinge%2037_3%20kulturmilj%C3%B6underlag.pdf#page=34';
const loddeMuseums = 'https://www.kavlinge.se/uppleva-och-gora/kultur/museer-och-lokalhistoria';
const loddeViking = 'https://evenemang.kavlinge.se/plats/vikingatider';
const vrigstadBank = 'https://savsjo.se/turism/nyhetsarkiv/nyheter/se-och-gora/2020-10-08-gamla-bankgarden-i-vrigstad.html';
const vrigstadHistory = 'https://vrigstad.savsjo.se/kommun-och-politik/om-kommunen/kommunens-historia.html';
const vrigstadOutdoor = 'https://hofgard.savsjo.se/kultur-och-fritid/friluftsliv-och-motion/elljusspar-och-motionsspar.html';
const savsjoRail = 'https://www.savsjo.se/download/18.68844408171e3ef922312465/1716465516017/Gestaltningsprogram%20f%C3%B6r%20S%C3%A4vsj%C3%B6%20stadsk%C3%A4rna.pdf#page=7';
const savsjoLine = 'https://savsjo.se/turism/nyhetsarkiv/nyheter/se-och-gora/2020-07-03-gamla-banvallen-pa-vetlandabanan.html';
const savsjoGarden = 'https://vrigstad.savsjo.se/turism/startsida/se-och-gora/savsjos-tradgard/historien-om-savsjos-tradgard.html';
const savsjoSquare = 'https://savsjo.se/turism/nyhetsarkiv/nyheter/se-och-gora/2022-05-11-tunneltorget-i-savsjo.html';
const q = (id,q,a,correct,fact,more,source) => ({id,q,a,correct,fact,more,source});
const place = (id,name,lat,lon,radius,easy,family,tricky) => [id,{id,name,lat,lon,radius,bank:{easy,family,tricky}}];

export const loddeVetlandaPlaces = Object.fromEntries([
  place('loddekopinge','Löddeköpinge',55.766242,13.005026,4,[
    q('outdoor','Vilken tid står i centrum på friluftsmuseet VikingaTider i Löddeköpinge?',['Vikingatiden','Stormaktstiden','Gustavianska tiden'],0,'Museet handlar om vikingatid och tidig medeltid.','Vid Lödde å fanns en verklig handelsplats under vikingatiden. Museet låter besökarna se miljöer inspirerade av det livet.',loddeViking),
    q('mill','Vilken sorts kvarn lyfter Kävlinge kommun fram i Löddeköpinge?',['Vattenkvarn','Väderkvarn','Ångkvarn'],1,'I Löddeköpinge finns en väderkvarn.','Kvarnen är ett av kommunens lokalhistoriska besöksmål.',loddeMuseums),
  ],[
    q('waterway','Vilket vattendrag var en viktig transportled för handeln i det vikingatida Löddeköpinge?',['Klingavälsån','Råån','Lödde å'],2,'Lödde å förband handelsplatsen med kusten.','Varor transporterades längs ån till hamnen Lödde kar, där de lastades om.',loddeHistory),
    q('trading','Vad var Löddeköpinge redan under vikingatiden?',['En handelsplats','Ett kalkbrott','En gruvby'],0,'Löddeköpinge var både handelsplats och fast bosättning.','Ån gav platsen en vattenväg mot Öresund, långt innan E6 gick förbi orten.',loddeHistory),
  ],[
    q('harbour','Vad hette hamnen vid Lödde å där handelsvaror lastades om?',['Barsebäckshamn','Lödde kar','Borstahusen'],1,'Kulturmiljöunderlaget kallar hamnen Lödde kar.','Från 800-talet till 1100-talet fungerade ån som en viktig transportled dit.',loddeHistory),
    q('centuries','Under vilka århundraden beskriver kulturmiljöunderlaget Lödde å som en viktig transportled till Lödde kar?',['1100–1400-talen','500–800-talen','800–1100-talen'],2,'Ån spelade den rollen omkring 800–1100-talen.','Vikingatidens handel och sjöfart hann sätta tydliga spår i ortens historia.',loddeHistory),
  ]),
  place('vrigstad','Vrigstad',57.353768,14.353391,3.8,[
    q('museum','Vilken verksamhet berättar Gamla Bankgården i Vrigstad om?',['Posten','Banken','Apoteket'],1,'Gamla Bankgården innehåller ett bankmuseum.','Där visas också ett hem som speglar början av 1900-talet.',vrigstadBank),
    q('walk','Vad ligger den korta motionsslingan i Vrigstad intill?',['Dammarna','Järnvägsstationen','En grusås'],0,'Den en kilometer långa slingan går vid dammarna.','Kommunen lyfter fram fågellivet trots att slingan ligger nära centrum.',vrigstadOutdoor),
  ],[
    q('neighbour','Vilken kommun tillhör Vrigstad sedan kommunreformen 1971?',['Vetlanda','Sävsjö','Värnamo'],1,'Vrigstad ingår i Sävsjö kommun.','Före sammanslagningen var Vrigstad en egen storkommun.', 'https://naringsliv.savsjo.se/kommun-och-politik/om-kommunen/kommunarkivet.html'),
    q('homes','Vad kan man se på Gamla Bankgården, utöver bankmiljön?',['Ett stationshus','En lanthandel','Ett hem från tidigt 1900-tal'],2,'Gamla Bankgården visar också hur ett småborgerligt hem kunde se ut.','Museet låter dig jämföra arbete och vardagsliv från ungefär samma tid.',vrigstadBank),
  ],[
    q('graves','Vad heter gravfältet utanför Vrigstad som Sävsjö kommun lyfter fram i sin historik?',['Biskopsbo','Anundshög','Vätteryd'],0,'Gravfältet ligger vid Biskopsbo.','Miljön har spår från flera skeden och ger en bild av hur länge människor levt i trakten.',vrigstadHistory),
    q('loop','Hur lång är den korta slingan vid Vrigstads dammar, enligt kommunens beskrivning?',['En halv kilometer','En kilometer','Två kilometer'],1,'Slingan är ungefär en kilometer lång.','Den ligger på gångavstånd från centrum och området har rikt fågelliv.',vrigstadOutdoor),
  ]),
  place('savsjo','Sävsjö',57.400956,14.667135,4,[
    q('growth','Vad fick stationssamhället Sävsjö att växa fram under 1800-talet?',['En ny älvhamn','Ett nytt sågverk','En ny järnväg'],2,'Järnvägen kom till Sävsjö 1864.','Tätorten växte upp vid stambanan mellan Malmö och Nässjö.',savsjoRail),
    q('old-path','Vad användes den gamla banvallen vid Sävsjö häradsväg till förr?',['Smalspårig järnväg','Kanaltrafik','Spårväg'],0,'Där gick en smalspårig järnväg.','I dag kan man gå eller cykla på den gamla banvallen.',savsjoLine),
  ],[
    q('garden','Vilket trafikslag gav plats åt de gröna ytor som blev en del av Sävsjös trädgård?',['Tåg','Buss','Spårvagn'],0,'Planteringarna kom till när järnvägsmiljön byggdes om.','Från början tänkte Banverket anlägga gräs. Kommunen valde i stället att satsa på perenner och andra planteringar.',savsjoGarden),
    q('town','Vilket år blev Sävsjö stad?',['1927','1947','1967'],1,'Sävsjö blev stad 1947.','Det hade då gått drygt åttio år sedan stambanan kom till orten.',savsjoRail),
  ],[
    q('rail-width','Vilken spårvidd hade den gamla smalspåriga Vetlandabanan?',['600 mm','891 mm','1 067 mm'],1,'Vetlandabanan hade 891 millimeters spårvidd.','Det var den vanligaste smalspåriga spårvidden i Sverige. Järnvägen togs ur bruk på 1960-talet.',savsjoLine),
    q('horses','Vad användes i stället för lok vid viss växling på Sävsjö station 1910–1931?',['En bensintraktor','En elektrisk vinsch','Hästar'],2,'Hästar användes till växlingen under perioden.','Att växla vagnar betyder att flytta dem mellan spår och sätta ihop eller dela ett tåg.',savsjoSquare),
  ]),
]);

export const loddeVetlandaStories = {
  loddekopinge:{text:'I Löddeköpinge gick den viktigaste vägen en gång på vattnet. Längs Lödde å transporterades varor till hamnen Lödde kar för omlastning. På VikingaTider i utkanten av orten kan man i dag upptäcka hur livet kan ha sett ut under vikingatid och tidig medeltid.',sources:[loddeHistory,loddeViking]},
  vrigstad:{text:'Gamla Bankgården i Vrigstad är både ett bankmuseum och en titt in i ett hem från början av 1900-talet. Vid dammarna går ett kort motionsspår med gott om fågelliv nära centrum.',sources:[vrigstadBank,vrigstadOutdoor]},
  savsjo:{text:'Sävsjö växte fram när järnvägen mellan Malmö och Nässjö kom hit 1864. Järnvägen präglar fortfarande orten, men den har också gett plats åt något oväntat: när trafikmiljön vid stationen byggdes om förvandlades de frigjorda ytorna till planteringar.',sources:[savsjoRail,savsjoGarden]},
};
