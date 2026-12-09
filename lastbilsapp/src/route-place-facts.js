// SCB TAB5357, Folkmängd per statistisk tätort den 31 december 2025.
// Publicerad 2026-11-26; kod vid varje rad identifierar SCB:s geografiska avgränsning.
const populationSource = 'https://www.statistikdatabasen.scb.se/goto/sv/ssd/LandarealTatortN';
const year = 2025;

export const placeFacts = {
  loddekopinge: { population: 6652, year, populationSource }, // 1261TB109
  vrigstad: { population: 1447, year, populationSource }, // 0684TB104
  savsjo: { population: 5586, year, populationSource }, // 0684TC103
  veberod: { population: 5643, year, populationSource }, // 1281TB110
  sjobo: { // 1265TC105
    population: 8524, year, populationSource,
    person: 'Författaren Fritiof Nilsson Piraten föddes och växte upp i Vollsjö, en annan tätort i Sjöbo kommun.',
    personSource: 'https://www.lansstyrelsen.se/download/18.68fbc90d193243b379e48a34/1732527359201/2004%3A9%2099%20sk%C3%A5nska%20kulturmilj%C3%B6er.pdf#page=68',
  },
  horby: { // 1266TC101
    population: 7570, year, populationSource,
    person: 'Författaren Victoria Benedictsson bodde i Hörby under senare delen av 1800-talet.',
    personSource: 'https://www.horby.se/nyheter/horby-museum-har-oppnat-igen-efter-sex-och-ett-halvt-ar/',
  },
  hoor: { // 1267TC103
    population: 14267, year, populationSource,
    person: 'Landslagsspelaren Emma Lindqvist spelade handboll för H65 Höör 2016–2021.',
    personSource: 'https://handbollslandslaget.se/spelare/emmalindqvist/',
  },
  hassleholm: { // 1293TC105
    population: 19954, year, populationSource,
    person: 'Musikern Peps Persson spelade bland annat på Perrong 23 i Hässleholm.',
    personSource: 'https://kupen.hassleholm.se/download/18.1b15c51c14a4c971bbe2570/1427101042776/Kommunfullm%C3%A4ktige%20protokoll%202012-09-24.pdf#page=12',
  },
  osby: { // 1273TC104
    population: 7567, year, populationSource,
    person: 'Hockeybacken Joel Persson började sin hockeykarriär i Osby IK.',
    personSource: 'https://www.shl.se/article/39gas86-403dd/view',
  },
  almhult: { // 0765TC106
    population: 10860, year, populationSource,
    person: 'IKEA-grundaren Ingvar Kamprad invigde det första IKEA-varuhuset i Älmhult 1958.',
    personSource: 'https://ikeamuseum.com/sv/utforska/berattelsen-om-ikea/det-forsta-ikea-varuhuset/',
  },
  vaxjo: { // 0780TC110
    population: 75737, year, populationSource,
    person: 'Tennisspelaren Mats Wilander föddes och växte upp i Växjö.',
    personSource: 'https://www.atptour.com/es/players/mats-wilander/w023/bio',
  },
  korsberga: { population: 715, year, populationSource }, // 0685TB112 (Vetlanda kommun)
  vetlanda: { // 0685TC111
    population: 13847, year, populationSource,
    person: 'Hockeyspelaren Johan Franzén föddes i Vetlanda och vann Stanley Cup med Detroit 2008.',
    personSource: 'https://www.nhl.com/player/johan-franzen-8471309/bio',
  },

  lund: { population: 100641, year, populationSource }, // 1281TC105
  landskrona: { population: 34250, year, populationSource }, // 1282TC108
  helsingborg: { population: 117296, year, populationSource }, // 1283TC107
  angelholm: { population: 31293, year, populationSource }, // 1292TC111
  halmstad: { population: 73660, year, populationSource }, // 1380TC107
  falkenberg: { population: 29878, year, populationSource }, // 1382TC102
  varberg: { population: 39554, year, populationSource }, // 1383TC119
  kungsbacka: { population: 24071, year: 2020, historical: true, populationSource }, // 1384TC117: separately reported in 2020, no 2025 population for that boundary
  goteborg: { population: 684932, year, populationSource }, // 1480TC108
  eksjo: { population: 11051, year, populationSource }, // 0686TC102
  tranas: { population: 14387, year, populationSource }, // 0687TC104
  mjolby: { population: 14253, year, populationSource }, // 0586TC103
  linkoping: { population: 117605, year, populationSource }, // 0580TC111
  norrkoping: { population: 96809, year, populationSource }, // 0581TC116
  nykoping: { population: 40089, year, populationSource }, // 0480TC107
  sodertalje: { population: 78656, year, populationSource }, // 0181TC108
  stockholm: { population: 1674720, year, populationSource }, // 0180TC101
  uppsala: { population: 181881, year, populationSource }, // 0380TC125
  falun: { population: 40021, year, populationSource }, // 2080TC108
  hofors: { population: 5787, year, populationSource }, // 2104TC101
  storvik: { population: 2271, year, populationSource }, // 2181TB109
  sandviken: { population: 24157, year, populationSource }, // 2181TC108
  valbo: { population: 6842, year: 2020, historical: true, populationSource }, // 2180TB119: separately reported in 2020, no 2025 population for that boundary
  gavle: { population: 87579, year, populationSource }, // 2180TC108
  motala: { population: 30796, year, populationSource }, // 0583TC106
  askersund: { population: 4286, year, populationSource }, // 1882TC101
  orebro: { population: 130133, year, populationSource }, // 1880TC117
  lindesberg: { population: 9426, year, populationSource }, // 1885TC104
  kopparberg: { population: 2643, year, populationSource }, // 1864TC102
  ludvika: { population: 16062, year, populationSource }, // 2085TC110
  borlange: { population: 43942, year, populationSource }, // 2081TC101
  astorp: { population: 10084, year, populationSource }, // 1277TC104
  orkelljunga: { population: 5473, year, populationSource }, // 1257TC104
  markaryd: { population: 4999, year, populationSource }, // 0767TC101
  ljungby: { population: 16073, year, populationSource }, // 0781TC106
  varnamo: { population: 20329, year, populationSource, // 0683TC110
    person: 'Möbelformgivaren Bruno Mathsson föddes i Värnamo 1907.',
    personSource: 'https://kommun.varnamo.se/miniwebbar/digitalt-kulturarv/byggnadsminnen-och-kyrkliga-kulturminnen/byggnadsminnen-i-varnamo.html',
  }, // 0683TC110
  skillingaryd: { population: 4261, year, populationSource }, // 0665TC104
  jonkoping: { population: 105888, year, populationSource }, // 0680TC107
  granna: { population: 2668, year, populationSource }, // 0680TB106
  odeshog: { population: 2584, year, populationSource }, // 0509TC103
};
