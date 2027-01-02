// Móżdżek dawny, stary i nowy: skąd dostaje drogę, z jakich płatów się składa i z którym jądrem się łączy (t. IV, s. 204, 215, 220–221)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-mozdzek-trzy-czesci', tytul: 'Dawny, stary, nowy', la: null, temat: ['mozdzek'],
  plansza: { na: 'mozdzek', margines: 215, dno: -68 }, kadr: [-76, 9], strona: { 'plat-srodkowy-mozdzku': 1, 'jadro-zebate': 1 }, klamra: ['mozdzek-dawny', 'mozdzek-stary', 'mozdzek-nowy'], gdzie: { 'jadra-mostu': [6.6, -27.5, -29, [4.4, 5, 5]] },
  tabela: 1,
  uklad: `
    jadra-przedsionkowe = jądra przedsionkowe | droga-przedsionkowo-mozdzkowa = przedsionkowo-móżdżkowa | plat-grudkowo-klaczkowy = płat grudkowo-kłaczkowy
    | | jadro-wierzchu = jądro wierzchu
    | |
    rdzen-kregowy = rdzeń kręgowy | drogi-rdzeniowo-mozdzkowe = rdzeniowo-móżdżkowe | plat-przedni-mozdzku = płat przedni
    | | plat-tylny-mozdzku = płat tylny
    | |
    jadra-mostu = jądra mostu | droga-mostowo-mozdzkowa = mostowo-móżdżkowa | plat-srodkowy-mozdzku = płat środkowy
    | | jadro-zebate = jądro zębate
  `,
  ramki: {
    'mozdzek-dawny': ['plat-grudkowo-klaczkowy', 'jadro-wierzchu'],
    'mozdzek-stary': ['plat-przedni-mozdzku', 'plat-tylny-mozdzku'],
    'mozdzek-nowy': ['plat-srodkowy-mozdzku', 'jadro-zebate'],
  },
  polaczenia: `
    jadra-przedsionkowe -> droga-przedsionkowo-mozdzkowa [z2 x3]
    droga-przedsionkowo-mozdzkowa -> mozdzek-dawny [z2 x3]
    rdzen-kregowy -> drogi-rdzeniowo-mozdzkowe [z2 x3]
    drogi-rdzeniowo-mozdzkowe -> mozdzek-stary [z2 x3]
    jadra-mostu -> droga-mostowo-mozdzkowa [z4 x4]
    droga-mostowo-mozdzkowa -> mozdzek-nowy [z4 x4]
  `,
  karty: { 'mozdzek-stary': { opis: 'Dochodzą tu też włókna drogi mostowo-móżdżkowej – kończy się ona w całej korze móżdżku oprócz płata grudkowo-kłaczkowego.', zrodlo: 't. IV, s. 221' } },
  grupy: {
    'grudka': ['plat-grudkowo-klaczkowy'], 'klaczek': ['plat-grudkowo-klaczkowy'], 'szczelina-tylno-boczna': ['plat-grudkowo-klaczkowy'], 'zwoj-przedsionkowy': ['jadra-przedsionkowe'],
    'placik-prosty': ['mozdzek-stary'], 'szczelina-pierwsza': ['plat-przedni-mozdzku'], 'szczelina-zapiramidowa': ['plat-tylny-mozdzku'], 'trzon-mozdzku': ['mozdzek-stary', 'mozdzek-nowy'],
    'droga-klinowo-mozdzkowa': ['drogi-rdzeniowo-mozdzkowe'], 'drogi-doprowadzajace-mozdzku-filogenetycznie-stare': ['droga-przedsionkowo-mozdzkowa', 'drogi-rdzeniowo-mozdzkowe'],
    'drogi-doprowadzajace-mozdzku-filogenetycznie-nowe': ['droga-mostowo-mozdzkowa'], 'kora-mozgu': ['jadra-mostu'], 'drogi-korowo-mostowe': ['jadra-mostu'], 'jadro-oliwki': ['mozdzek-nowy'], 'droga-oliwkowo-mozdzkowa': ['mozdzek-nowy'],
  },
});
