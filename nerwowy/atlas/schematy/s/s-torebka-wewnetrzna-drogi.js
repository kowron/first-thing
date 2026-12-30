// Torebka wewnętrzna – co którędy biegnie (t. IV, s. 390–392). Kropki w swoich częściach, położenie orientacyjne.
import { przekroj, elipsa } from '../rdzen/klocki.js';
import poziomo from '../plytki/jadra-poziomo.js';
import czolowo from '../plytki/miedzymozgowie-wzgorze.js';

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
    ] },
    { p: czolowo, napis: 'przekrój czołowy: część podsoczewkowa', pola: [
      ['czesc-podsoczewkowa-torebki-wewnetrznej', 0, elipsa(70, 17, 17, 7), { w: [60, 17] }],
      K('promienistosc-sluchowa', 'ws', 76, 17, 4.6),
      K('droga-skroniowo-mostowa', 'ru', 86, 18, 4.6),
    ] },
  ],
  dodaj: [['wlokna-korowo-prazkowiowe', 45, -20], ['glowa-jadra-ogoniastego', 24, -36], ['jadro-soczewkowate', 58, -2], ['czesc-nadsoczewkowa-torebki-wewnetrznej', 56, 16], ['wlokna-rzutowe', 33, 14],
    ['polaczenia-kory-z-jadrem-czerwiennym', 52, 30], ['polaczenia-kory-z-istota-czarna', 46, 33], ['polaczenia-kory-z-galka-blada', 44, 18], ['promienistosc-wzgorza', 46, 40], ['droga-korowo-niskowzgorzowa', 52, 42],
    ['droga-korowo-siatkowa', 30, 10], ['drogi-korowo-mostowe', 42, -22], ['droga-ciemieniowo-mostowa', 62, 55], ['droga-potyliczno-mostowa', 70, 68], ['droga-korowo-pokrywowa', 60, 68]],
});
