// Nazwane miejsca skóry: bruzdy, szew krocza, okolica guziczna i kaletki podskórne (t. V, s. 309–310). Punkty orientacyjne na postaci.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import przod from '../plytki/cialo-przod.js';
import tyl from '../plytki/cialo-tyl.js';

const linia = (pkt, gr = 1.4) => pas(pkt, pkt.map(() => gr));
const obie = pkt => [linia(pkt), linia(pkt.map(([x, y]) => [-x, y]))];
const para = (x, y, a, b) => [elipsa(x, y, a, b), elipsa(-x, y, a, b)];

export default narzad({
  id: 's-skora-bruzdy-szwy-kaletki', tytul: 'Bruzdy, szwy i kaletki skóry', la: null, temat: ['skora'],
  obok: [
    { p: przod, napis: 'z przodu', pola: [
      ['bruzdy-powiek', 'pw', obie([[3, -151.5], [6, -153], [9, -151.5]]), { w: [-6, -152], cienkie: 1 }],
      ['bruzda-nosowo-wargowa', 'n1', obie([[2.6, -143], [5.6, -139], [7, -134]]), { w: [-6, -138], cienkie: 1 }],
      ['bruzda-brodkowo-wargowa', 'n2', linia([[-5, -132.5], [0, -131], [5, -132.5]], 1.8), { w: [0, -131], cienkie: 1 }],
      ['kaletka-podskorna-wynioslosci-krtaniowej', 'ws', elipsa(0, -121, 3.4, 4), { w: [0, -121] }],
      ['bruzdy-i-faldy-stawowe', 'n3', [...obie([[36, -52], [42, -50], [48, -53]]), ...obie([[49, -7], [54, -5], [59, -7]])], { w: [-42, -50], cienkie: 1 }],
      ['podskorne-kaletki-maziowe', 'ws', para(15, 66, 6, 7), { w: [-15, 66] }],
      ['szwy-skory', 'cz', linia([[0, -112], [0, -70], [0, -34]], 2), { w: [0, -76], cienkie: 1 }],
    ] },
    { p: tyl, napis: 'z tyłu', pola: [
      ['kaletka-podskorna-krzyzowa-i-guziczna', 'ws', elipsa(0, -19, 6, 7), { w: [0, -19] }],
      ['gladzizna-guziczna', 'n2', elipsa(0, -3, 6, 6.5), { w: [0, -3] }],
      ['dolek-guziczny', 'pw', elipsa(0, 9, 2.8, 3.2), { w: [0, 9] }],
      ['wiezadlo-ogonowe', 'sciegno', linia([[3, -12], [7, -7], [10, -3]], 2.4), { w: [8, -6], cienkie: 1 }],
      ['szew-krocza', 'n1', linia([[0, 15], [0, 21], [0, 27]], 2.6), { w: [0, 22], cienkie: 1 }],
    ] },
  ],
});
