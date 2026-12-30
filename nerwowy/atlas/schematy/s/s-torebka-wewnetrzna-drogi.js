// Torebka wewnętrzna – co którędy biegnie (t. IV, s. 390–392). Kropki w swoich częściach, położenie orientacyjne.
import { przekroj, elipsa } from '../rdzen/klocki.js';
import poziomo from '../plytki/jadra-poziomo.js';
import czolowo from '../plytki/miedzymozgowie-wzgorze.js';

const kr = (cel, x, y) => [cel, 0, elipsa(x, y, 2.6, 2.6), { w: [x, y] }];
const K = (cel, barwa, x, y, r = 4.6) => [cel, barwa, elipsa(x, y, r, r), { w: [x, y] }];

export default przekroj({
  id: 's-torebka-wewnetrzna-drogi', tytul: 'Którędy przez torebkę', la: 'capsula interna', temat: ['torebka-wewnetrzna'],
  siatka: 1,
  obok: [
    { p: poziomo, napis: 'przekrój poziomy', pola: [
      K('droga-czolowo-mostowa', 'ru', 39, -28),
      K('konar-wzgorza-przedni', 'cz', 30, -13),
      K('droga-korowo-jadrowa', 'ru', 24, 4),
      K('drogi-korowo-rdzeniowe', 'ru', 40, 25, 6.5),
      K('drogi-korowo-podkorowe', 'ru', 49, 38),
      K('konar-wzgorza-gorny', 'cz', 58, 47),
      K('konar-wzgorza-tylny', 'cz', 66, 62),
      kr('wlokna-korowo-prazkowiowe', 45, -20),
      kr('glowa-jadra-ogoniastego', 24, -36),
      kr('jadro-soczewkowate', 58, -2),
      kr('czesc-nadsoczewkowa-torebki-wewnetrznej', 56, 16),
      kr('wlokna-rzutowe', 33, 14),
    ] },
    { p: czolowo, napis: 'przekrój czołowy: część podsoczewkowa', pola: [
      ['czesc-podsoczewkowa-torebki-wewnetrznej', 0, elipsa(70, 17, 17, 7), { w: [60, 17] }],
      K('promienistosc-sluchowa', 'ws', 76, 17, 4.6),
      K('droga-skroniowo-mostowa', 'ru', 86, 18, 4.6),
    ] },
  ],
});
