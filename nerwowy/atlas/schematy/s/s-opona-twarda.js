// Unerwienie czuciowe opony twardej: podstawa czaszki od środka i opona rdzenia (t. V, s. 10, 186, 190, 198, 229, 240). Pola orientacyjne.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import czaszka from '../plytki/podstawa-czaszki.js';
import kregoslup from '../plytki/kregoslup-przekroj.js';

const obie = k => [k, k.map(([x, y]) => [-x, y])];
const pole = (x, y, a, b, kat = 0) => [elipsa(x, y, a, b, kat), elipsa(-x, y, a, b, -kat)];
const otw = (x, y) => [elipsa(x, y, 3, 3), elipsa(-x, y, 3, 3)];
const nitka = pkt => obie(pkt).map(p => pas(p, p.map(() => 1.6)));

export default narzad({
  id: 's-opona-twarda', tytul: 'Czucie opony twardej', la: 'dura mater', temat: ['opona-twarda'],
  obok: [
    { p: czaszka, skala: 1.3, pola: [
      ['nerw-oczny', 'n1', pole(30, -84, 19, 17), { w: [-30, -88], brzeg: null }],
      ['galaz-oponowa-srodkowa', 'ws', pole(42, -36, 14, 9, -12), { w: [-44, -38], brzeg: null }],
      ['galaz-oponowa-nerwu-zuchwowego', 'pw', pole(60, -4, 11, 22, -10), { w: [-60, -4], brzeg: null }],
      ['galaz-namiotu', 'cz', obie([[14, -6], [36, 8], [58, 22], [66, 50], [52, 76], [28, 90], [4, 94]]).map(p => pas(p, p.map(() => 8))), { w: [-64, 54] }],
      ['galaz-oponowa-nerwu-blednego', 'ru', pole(38, 56, 15, 17, 25), { w: [-38, 56], brzeg: null }],
      ['galaz-oponowa-nerwu-podjezykowego', 'n3', [elipsa(0, -7, 9, 6), ...pole(20, 6, 5, 11, 25)], { w: [0, -7], brzeg: null }],
      ['nerwy-szyjne', 'n2', [pas([[-27, 20], [-24, 44], [0, 56], [24, 44], [27, 20]], [8, 9, 11, 9, 8])], { w: [0, 56] }],
      [0, 'nerw', [...nitka([[14, -46], [24, -68], [30, -84]]), ...nitka([[20, -30], [30, -35], [42, -36]]), ...nitka([[29, -26], [46, -16], [58, -4]]), ...nitka([[31, 24], [34, 40], [38, 54]]), ...nitka([[18, -36], [14, -20], [14, -6]])], { cienkie: 1 }],
      ['nerw-szczekowy', 'zwoj', otw(20, -30), { w: [-20, -30] }],
      ['nerw-zuchwowy', 'zwoj', otw(29, -26), { w: [29, -26] }],
      ['otwor-kolcowy', 'zwoj', otw(35, -17), { w: [-35, -17] }],
      ['nerw-bledny', 'zwoj', otw(30, 23), { w: [-30, 23] }],
      ['nerw-podjezykowy', 'zwoj', otw(19, 13), { w: [19, 13] }],
    ] },
    { p: kregoslup, skala: .72 },
  ],
  bez: ['jama-nadtwardowkowa', 'blaszka-zewnetrzna-opony-twardej', 'sploty-zylne-kregowe-wewnetrzne', 'pochewka-korzeniowa', 'jama-podpajeczynowkowa-rdzenia-kregowego', 'pajeczynowka-rdzenia-kregowego', 'blaszka-wewnetrzna-opony-twardej', 'jama-podtwardowkowa', 'przegroda-miedzykorzeniowa', 'wiezadlo-zabkowane', 'opona-miekka-rdzenia-kregowego', 'przegroda-tylna', 'korzen-grzbietowy', 'korzen-brzuszny', 'nici-korzeniowe', 'zwoj-rdzeniowy', 'galaz-grzbietowa-nerwu-rdzeniowego', 'galaz-przysrodkowa-galezi-grzbietowej', 'galaz-boczna-galezi-grzbietowej', 'galaz-brzuszna-nerwu-rdzeniowego', 'galezie-laczace-biale', 'galezie-laczace-szare', 'zwoje-pnia-wspolczulnego'],
});
