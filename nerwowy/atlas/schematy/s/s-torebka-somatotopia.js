// Torebka wewnętrzna – kolejność części ciała (t. IV, s. 390–391, ryc. 242): od kolana ku tyłowi
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/jadra-poziomo.js';

export default przekroj({
  id: 's-torebka-somatotopia', tytul: 'Kolejność w torebce', la: 'capsula interna', temat: ['torebka-wewnetrzna'],
  podklad,
  grupy: { 'galka-blada': ['galka-blada-boczna', 'galka-blada-przysrodkowa'] },
  dodaj: [
    ['droga-korowo-jadrowa', 27, -9, { n: 'oczy, krtań, gardło, podniebienie', od: 1 }], [null, 32, 3, { n: 'żuchwa, język, twarz, szyja' }],
    ['drogi-korowo-rdzeniowe', 36, 11, { n: 'palce ręki, ręka, przedramię, ramię, bark', od: 1 }], [null, 40, 19, { n: 'klatka piersiowa, brzuch' }], [null, 45, 26, { n: 'udo, podudzie, stopa,|pęcherz, odbytnica' }],
  ],
});
