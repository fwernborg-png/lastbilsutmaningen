// Crossing on riksväg 23 near Loshult: 56.506453 N, 14.126489 E.
// Intersection of OSRM road geometry and the Landskapsgränser layer (feature 223):
// https://geodata.skelleftea.se/arcgis/rest/services/Historiska_kartor/Historiska_gr%C3%A4nser_ext/MapServer/3
// Pins are on the road, 3.4 km northbound / 2.6 km southbound past the crossing.
// Even at the closest point of the border, the forward/reverse pins are ~1.96/2.58 km away.
const symbols = 'https://www.lansstyrelsen.se/download/18.840e7ca163033c061f4d7c7/1526068697249/landskapsymboler_alla.pdf#page=1';
const q = (id, question, a, correct, fact, source, more) => ({
  id, q: question, a, correct, fact, source, ...(more ? { more } : {}),
});

export const landscapeCrossing = {
  afterForward: 'osby',
  afterReverse: 'almhult',
  forward: {
    id: 'smaland', name: 'Småland', lat: 56.534982, lon: 14.145321, radius: 1,
    bank: {
      easy: [
        q('smaland-utter', 'Vilket djur är Smålands landskapsdjur?', ['Utter', 'Bäver', 'Grävling'], 0,
          'Uttern är Smålands landskapsdjur.', 'https://www.lansstyrelsen.se/jonkoping/om-oss/vara-tjanster/publikationer/2017/barmarksinventering-av-utter-i-jonkopings-lan-2013-2014.html'),
        q('smaland-astrid', 'Vem växte upp på gården Näs nära Vimmerby?', ['Selma Lagerlöf', 'Astrid Lindgren', 'Tove Jansson'], 1,
          'Astrid Lindgren föddes på gården Näs 1907.', 'https://astridlindgrensnas.se/barndomshemmet/om-garden-nas/'),
      ],
      family: [
        q('smaland-linnea', 'Vad heter Smålands landskapsblomma?', ['Gullviva', 'Blåsippa', 'Linnea'], 2,
          'Linnea är Smålands landskapsblomma.', 'https://www.nrm.se/fakta-om-naturen/vaxter/landvaxter/junivaxter/linnea',
          'Den trivs ofta i mossrik granskog och blommar i juni och juli.'),
        q('smaland-rashult', 'Vilken vetenskapsman föddes i Råshult nära Älmhult?', ['Carl von Linné', 'Anders Celsius', 'Alfred Nobel'], 0,
          'Carl von Linné föddes i Råshult 1707.', 'https://www.lansstyrelsen.se/kronoberg/om-oss/vara-tjanster/publikationer/2015/rashult---fordjupad-beskrivning-av-en-kulturmiljo-av-riksintresse.html'),
      ],
      tricky: [
        q('smaland-mal', 'Vilken är Smålands landskapsfisk?', ['Gös', 'Mal', 'Braxen'], 1,
          'Malen är Smålands landskapsfisk.', symbols),
        q('smaland-taltrast', 'Vilken fågel är Smålands landskapsfågel?', ['Smålom', 'Domherre', 'Taltrast'], 2,
          'Taltrasten är Smålands landskapsfågel.', symbols),
      ],
    },
  },
  reverse: {
    id: 'skane', name: 'Skåne', lat: 56.484273, lon: 14.113095, radius: 1,
    bank: {
      easy: [
        q('skane-kronhjort', 'Vilket djur är Skånes landskapsdjur?', ['Rådjur', 'Kronhjort', 'Dovhjort'], 1,
          'Kronhjorten är Skånes landskapsdjur.', 'https://www.lansstyrelsen.se/skane/djur/jakt-och-vilt/kronhjortsjakt.html'),
        q('skane-oresundsbron', 'Vilken dansk stad har en fast förbindelse till Malmö över Öresund?', ['Aarhus', 'Odense', 'Köpenhamn'], 2,
          'Öresundsförbindelsen går mellan Malmö och Köpenhamn.', 'https://www.oresundsbron.com/sv/priser'),
      ],
      family: [
        q('skane-prastkrage', 'Vad heter Skånes landskapsblomma?', ['Prästkrage', 'Linnea', 'Liljekonvalj'], 0,
          'Prästkrage är Skånes landskapsblomma.', 'https://www.nrm.se/fakta-om-naturen/vaxter/landvaxter/junivaxter/prastkrage',
          'Den blommar i juni och juli.'),
        q('skane-stenshuvud', 'Vilken skånsk nationalpark har ett berg med utsikt över Östersjön?', ['Dalby Söderskog', 'Stenshuvud', 'Söderåsen'], 1,
          'Från toppen på Stenshuvud ser du ut över Östersjön.', 'https://www.lansstyrelsen.se/skane/besoksmal/nationalparker/stenshuvuds-nationalpark'),
      ],
      tricky: [
        q('skane-flinta', 'Vilken bergart är Skånes landskapssten?', ['Granit', 'Sandsten', 'Flinta'], 2,
          'Flinta är Skånes landskapssten.', symbols),
        q('skane-bokskogslopare', 'Vilken är Skånes landskapsinsekt?', ['Bokskogslöpare', 'Bålgeting', 'Getingbock'], 0,
          'Bokskogslöparen är Skånes landskapsinsekt.', 'https://www.trelleborg.se/kommun-politik/fakta-om-kommunen/kommun-och-landskapssymboler/',
          'Den är en skalbagge som hör hemma i bokskog.'),
      ],
    },
  },
};
