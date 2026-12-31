// Sploty śródścienne w ścianie jelita (t. V, s. 251, 261, 265–266)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import sciana from '../plytki/sciana-jelita.js';

const siec = (y, xs, a, b, fala = 2) => [...xs.map((x, i) => elipsa(x, y + (i % 2 ? 1 : -1), a, b)), pas([[-102, y], ...xs.map((x, i) => [x + 14, y + (i % 2 ? fala : -fala)]), [102, y]], Array(xs.length + 2).fill(1.3))];

export default przekroj({
  id: 's-czesc-srodscienna', tytul: 'Sploty w ścianie jelita', la: 'pars intramuralis', temat: ['czesc-srodscienna'],
  podklad: sciana,
  pola: [
    ['splot-podsluzowy', 'zwoj', siec(-3, [-84, -42, -6, 52], 7.4, 4.6, 4), { w: [-42, -2] }],
    ['splot-blony-miesniowej', 'zwoj', siec(43, [-70, -32, 8, 46, 80], 10, 3.8, 1), { w: [8, 42] }],
    ['splot-podsurowiczy', 'zwoj', siec(71, [-60, 4, 62], 6, 3, 1.4), { w: [4, 70] }],
    ['wlokna-przedzwojowe', 'n1', pas([[-18, 92], [-24, 76], [-30, 60], [-32, 45]], [2.4, 2.4, 2.2, 2]), { w: [-24, 80], cienkie: 1 }],
    ['nerw-bledny', 0, elipsa(-18, 90, 4, 4), { w: [-18, 90] }],
    ['wlokna-zazwojowe', 'n2', [pas([[46, 41], [52, 26], [49, 12], [52, -1]], [2, 2, 2, 2]), pas([[-42, -5], [-36, -22], [-34, -40], [-34, -56]], [1.8, 1.8, 1.6, 1.4])], { w: [49, 20], cienkie: 1 }],
  ],
  dodaj: [['zwoje-srodscienne', 80, 43], ['sploty-srodscienne', -84, -4], ['czesc-srodscienna', -70, 43]],
});
