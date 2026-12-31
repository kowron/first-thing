// Jądro czerwienne – najwięcej włókien z móżdżku (przez konar górny i jego skrzyżowanie); drobnokomórkowa do wzgórza, wielkokomórkowa do rdzenia (t. IV, s. 110, 245–248)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadro-czerwienne', tytul: 'Jądro czerwienne', la: 'nucleus ruber', temat: ['jadro-czerwienne'],
  plansza: { na: 'mozdzek', dno: -70, margines: 215 }, kadr: [-78, 24], obrys: ['jadro-czerwienne'], strona: { 'jadra-mozdzku': 1 }, gdzie: { 'twor-siatkowaty': [5, -40, -40, [1.8, 2, 8], -12] },
  uklad: `
    jadro-brzuszne-posrednie = wzgórze: jądro brzuszne pośrednie | |
    | czesc-drobnokomorkowa-jadra-czerwiennego = część drobnokomórkowa | twor-siatkowaty
    | czesc-wielkokomorkowa-jadra-czerwiennego = część wielkokomórkowa [ruch] | jadro-oliwki
    skrzyzowanie-konarow-gornych-mozdzku = skrzyżowanie konarów górnych | skrzyzowanie-brzuszne-nakrywki = skrzyżowanie brzuszne nakrywki [ruch] |
    jadra-mozdzku = jądra móżdżku | rdzen-kregowy |
  `,
  ramki: { 'jadro-czerwienne': ['czesc-drobnokomorkowa-jadra-czerwiennego', 'czesc-wielkokomorkowa-jadra-czerwiennego'] },
  polaczenia: `
    jadra-mozdzku -> skrzyzowanie-konarow-gornych-mozdzku : konar-gorny-mozdzku [x5 1]
    skrzyzowanie-konarow-gornych-mozdzku -> jadro-czerwienne : konar-gorny-mozdzku [x5]
    czesc-drobnokomorkowa-jadra-czerwiennego -> jadro-brzuszne-posrednie [x4]
    czesc-wielkokomorkowa-jadra-czerwiennego -> skrzyzowanie-brzuszne-nakrywki [x2 ruch]
    skrzyzowanie-brzuszne-nakrywki -> rdzen-kregowy : droga-czerwienno-rdzeniowa [x2 ruch 1]
    jadro-czerwienne -> twor-siatkowaty : droga-czerwienno-siatkowa [1]
    jadro-czerwienne -> jadro-oliwki : droga-czerwienno-oliwkowa [1]
  `,
  grupy: { 'jadra-mozdzku': ['konar-gorny-mozdzku'], 'droga-mozdzkowo-czerwienna': ['konar-gorny-mozdzku'], 'jadro-zebate': ['jadra-mozdzku'], wzgorze: ['jadro-brzuszne-posrednie'] },
  karty: {
    'jadro-czerwienne': { opis: 'Najwięcej włókien dostaje z móżdżku – przez konary górne, po skrzyżowaniu (ze wszystkich jąder móżdżku poza jądrem wierzchu). Przypuszcza się też włókna z kory, istoty czarnej, tworu siatkowatego i wzgórków górnych.', zrodlo: 't. IV, s. 247' },
    'czesc-wielkokomorkowa-jadra-czerwiennego': { opis: 'Stara, u człowieka mała, dolna część jądra; z niej zaczyna się droga czerwienno-rdzeniowa.', zrodlo: 't. IV, s. 245–247' },
    'czesc-drobnokomorkowa-jadra-czerwiennego': { opis: 'Nowa, u człowieka niemal całe jądro; włókna wstępujące, głównie do jądra brzusznego pośredniego wzgórza.', zrodlo: 't. IV, s. 245–247' },
  },
});
