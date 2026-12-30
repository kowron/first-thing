// Jądro zębate z bliska: dwie blaszki, wnęka, dojście z kory i wyjście konarem górnym (t. IV, s. 209, 215–216)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import caly from '../plytki/mozdzek-jadra.js';
import jadro, { woreczek, OD, DO } from '../plytki/jadro-zebate-z-bliska.js';

export default przekroj({
  id: 's-jadro-zebate', tytul: 'Jądro zębate z bliska', la: 'nucleus dentatus', temat: ['jadro-zebate'],
  siatka: 2,
  obok: [
    { p: caly, skala: .8, napis: 'gdzie leży' },
    { p: jadro, skala: 1.2, napis: 'w powiększeniu', pola: [
      ['blaszka-gorno-boczna-jadra-zebatego', 'n1', pas(woreczek(OD, .5, 60).map(([x, y]) => [6 + (x - 6) * 1.2, 10 + (y - 10) * 1.2]), 2.6), { w: [39, -18] }],
      ['blaszka-dolno-przysrodkowa-jadra-zebatego', 'n3', pas(woreczek(.5, DO, 60).map(([x, y]) => [6 + (x - 6) * 1.2, 10 + (y - 10) * 1.2]), 2.6), { w: [-4, 49] }],
      ['polaczenia-kory-mozdzku-z-jego-jadrami', 0, elipsa(27, -30, 5, 6), { w: [27, -30] }],
    ] },
  ],
});
