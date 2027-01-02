// Jądra podstawne w przekroju czołowym – części i ich wspólne nazwy: kto do czego należy (t. IV, s. 375, 379–382, 385–386)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-jadra-podstawne-podzial', tytul: 'Jądra podstawne', la: 'nuclei basales', temat: ['jadra-podstawne'],
  umie: [], plansza: { na: 'polkula', bezOsi: 1 }, kadr: [-30, 42, -62, 6], klamra: ['jadra-podstawne', 'cialo-prazkowane', 'prazkowie', 'jadro-soczewkowate', 'galka-blada'],
  uklad: `
    jadro-ogoniaste | skorupa | przedmurze [zwoj]
    galka-blada-boczna = gałka blada boczna [rdzawa] | galka-blada-przysrodkowa = gałka blada przyśrodkowa [rdzawa] | wzgorze = wzgórze – nie jest jądrem podstawnym [ciemna]
    jadro-pollezace = jądro półleżące (dno prążkowia) | cialo-migdalowate [zwoj] |
  `,
  ramki: {
    'galka-blada': ['galka-blada-boczna', 'galka-blada-przysrodkowa'], 'jadro-soczewkowate': ['skorupa', 'galka-blada'], 'prazkowie': ['jadro-ogoniaste', 'skorupa', 'jadro-pollezace'],
    'cialo-prazkowane': ['jadro-ogoniaste', 'jadro-soczewkowate'], 'jadra-podstawne': ['cialo-prazkowane', 'przedmurze', 'cialo-migdalowate'],
  },
  polaczenia: ``,
  grupy: {
    'glowa-jadra-ogoniastego': ['jadro-ogoniaste'], 'trzon-jadra-ogoniastego': ['jadro-ogoniaste'], 'ogon-jadra-ogoniastego': ['jadro-ogoniaste'],
    'blaszka-rdzenna-boczna-jadra-soczewkowatego': ['skorupa', 'galka-blada-boczna'], 'blaszka-rdzenna-przysrodkowa-jadra-soczewkowatego': ['galka-blada-boczna', 'galka-blada-przysrodkowa'], 'torebka-wewnetrzna': ['jadro-soczewkowate'],
  },
  karty: {
    'jadra-podstawne': { opis: 'Istota szara w głębi półkul: ciało prążkowane, przedmurze i ciało migdałowate.', zrodlo: 't. IV, s. 375' },
    'cialo-prazkowane': { opis: 'Jądro ogoniaste i jądro soczewkowate.', zrodlo: 't. IV, s. 379' },
    'prazkowie': { opis: 'Jądro ogoniaste + skorupa; histologicznie jednakowe.', zrodlo: 't. IV, s. 382' },
    'jadro-soczewkowate': { opis: 'Dwie różne części: skorupa (bocznie) i gałka blada (przyśrodkowo), przedzielone blaszką rdzenną boczną.', zrodlo: 't. IV, s. 382' },
    'jadro-pollezace': { opis: 'Odpowiada dnu prążkowia – przednio-dolnej części prążkowia.', zrodlo: 't. IV, s. 382' },
    'galka-blada-boczna': { opis: 'Od przyśrodkowej dzieli ją blaszka rdzenna przyśrodkowa.', zrodlo: 't. IV, s. 382' },
    'jadro-ogoniaste': { opis: 'Ma głowę, trzon i ogon. Od skorupy oddzielają je włókna torebki wewnętrznej.', zrodlo: 't. IV, s. 379–382' },
  },
});
