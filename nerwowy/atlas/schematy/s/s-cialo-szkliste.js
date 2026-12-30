// Ciało szkliste – kształt i miejsca przyczepu (t. V, s. 553–554)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import galka from '../plytki/galka-oczna.js';

export default przekroj({
  id: 's-cialo-szkliste', tytul: 'Ciało szkliste', la: 'corpus vitreum', temat: ['cialo-szkliste'],
  podklad: galka,
  bez: ['komora-przednia-galki-ocznej', 'zrenica', 'jadro-soczewki', 'obwodka-rzeskowa', 'miesien-prosty-boczny', 'miesien-prosty-przysrodkowy', 'kat-teczowkowo-rogowkowy', 'blaszka-sitowa-twardowki', 'miesien-rzeskowy', 'wyrostki-rzeskowe', 'czesc-plaska-ciala-rzeskowego', 'twardowka', 'naczyniowka', 'rogowka', 'rabek-rogowki', 'teczowka', 'nerw-wzrokowy', 'plamka-zolta', 'dolek-srodkowy'],
  pola: [
    ['dol-ciala-szklistego', 'n3', pas([[-33, -30], [-27, -16], [-25, 0], [-27, 16], [-33, 30]], [3, 5, 6, 5, 3]), { w: [-25, -6] }],
    ['kanal-ciala-szklistego', 'ru', pas([[-26, 2], [0, 7], [30, 9], [55, 16], [79, 26]], [3, 3.6, 3.6, 3.6, 3]), { w: [30, 9], cienkie: 1 }],
    ['podstawa-ciala-szklistego', 'n1', pas([[-33, -62], [-24, -70], [-13, -76]], [7, 9, 7]), { w: [-21, -71] }],
    [0, 'n1', pas([[-33, 62], [-24, 70], [-13, 76]], [7, 9, 7])],
    ['wiezadlo-szklisto-torebkowe', 'cz', pas([[-34, -22], [-31, -15]], [4, 4]), { w: [-33, -19] }],
    [0, 'cz', pas([[-34, 22], [-31, 15]], [4, 4])],
    ['blona-szklista', 'ws', pas([[-6, -76], [20, -76], [50, -62], [68, -44], [76, -24], [79, -6], [78, 14]], Array(7).fill(4)), { w: [62, -50], cienkie: 1 }],
    ['zrab-szklisty', 'pw', elipsa(20, -42, 16, 10), { w: [20, -42] }],
    ['ciecz-szklista', 'cz', elipsa(30, 46, 20, 13), { w: [30, 46] }],
  ],
});
