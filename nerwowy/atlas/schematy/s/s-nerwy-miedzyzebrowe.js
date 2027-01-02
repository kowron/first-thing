// Nerwy międzyżebrowe w ścianie klatki i na tułowiu (t. V, s. 89–95; gałąź grzbietowa s. 10). Przebieg nitek schematyczny.
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import klatka from '../plytki/klatka-polowa.js';
import cialo from '../plytki/cialo-przod.js';

const nitka = (p, gr = 1.8) => pas(p, p.map(() => gr));
const nerw = (cel, linie, w, gr) => [cel, 'nerw', linie.map(p => nitka(p, gr)), { w, cienkie: 1 }];
// żebra od strony prawej (po lewej stronie obrazu): od boku ku przodowi
const zebra = [[-31, -103, -4, -98], [-33, -94, -4, -88], [-32, -85, -4, -77], [-30, -77, -4, -67], [-29, -69, -4, -57], [-28, -61, -3, -48]];
const luk = ([x0, y0, x1, y1]) => [[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 + 3], [x1, y1]];

export default przekroj({
  id: 's-nerwy-miedzyzebrowe', tytul: 'Nerwy międzyżebrowe', la: 'nervi intercostales', temat: ['nerwy-miedzyzebrowe'],
  obok: [
    { p: klatka, napis: 'przekrój poziomy', pola: [
      nerw('nerwy-piersiowe', [[[42, 38], [34, 36], [24, 36]]], [30, 36], 4),
      nerw('galaz-grzbietowa-nerwu-rdzeniowego', [[[24, 36], [20, 46], [24, 58], [28, 68]]], [21, 50], 2.8),
      nerw('galaz-brzuszna-nerwu-rdzeniowego', [[[24, 36], [14, 40], [4, 42]]], [13, 40], 3.6),
      nerw('nerwy-miedzyzebrowe', [[[4, 42], [-24, 41], [-48, 30], [-62, 8], [-62, -14], [-50, -32], [-30, -43], [-4, -47], [24, -46], [40, -44]]], [-40, -38], 3.4),
      nerw('galezie-skorne-boczne-piersiowe', [[[-62, 4], [-72, 1], [-84, 0]]], [-72, 1], 2.4),
      nerw('galaz-przednia-galezi-skornej-bocznej', [[[-84, 0], [-87, -12], [-83, -26]]], [-86, -18], 1.8),
      nerw('galaz-tylna-galezi-skornej-bocznej', [[[-84, 0], [-86, 12], [-80, 25]]], [-85, 15], 1.8),
      nerw('galezie-skorne-przednie-nerwow-miedzyzebrowych', [[[40, -44], [43, -56], [38, -68]]], [42, -60], 2.4),
      nerw('galezie-miesniowe-nerwow-miedzyzebrowych', [[[-48, 30], [-60, 34], [-66, 26]], [[-30, -43], [-44, -52], [-54, -44]], [[-4, -47], [-12, -57], [-24, -58]]], [-60, 34], 1.4),
      nerw('galezie-oplucnowe-nerwow-miedzyzebrowych', [[[-24, 41], [-22, 34], [-14, 30]], [[-62, -14], [-52, -14], [-49, -6]]], [-17, 31], 1.3),
      ['zwoje-piersiowe', 'zwoj', elipsa(24, 20, 4.4, 5.4), { w: [24, 20] }],
      nerw('galezie-laczace-biale', [[[20, 37], [19, 28], [23, 23]]], [19, 29], 1.4),
      nerw('galezie-laczace-szare', [[[27, 23], [30, 30], [28, 35]]], [30, 30], 1.4),
    ] },
    { p: cialo, napis: 'z przodu', pola: [
      nerw('nerwy-miedzyzebrowe', zebra.map(luk), [-16, -63], 1.3),
      nerw('nerw-podzebrowy', [[[-28, -52], [-17, -39], [-4, -26]]], [-13, -35], 1.6),
      nerw('nerw-miedzyzebrowo-ramienny', [[[-31, -100], [-39, -90], [-41, -76], [-42, -62]]], [-41, -74], 1.4),
      ['galezie-skorne-boczne-brzuszne', 'pw', [-55, -47, -39, -31].map((y, i) => elipsa(-27 + i * .6, y, 2, 2)), { w: [-26, -47] }],
      ['galezie-skorne-przednie-nerwow-miedzyzebrowych', 'pw', [-95, -84, -73, -62, -51, -40].map(y => elipsa(-3.6, y, 1.7, 1.7)), { w: [-3.6, -51] }],
      ['galezie-otrzewnowe', 'ws', elipsa(-10, -18, 4.4, 4.4), { w: [-10, -18] }],
    ] },
  ],
});
