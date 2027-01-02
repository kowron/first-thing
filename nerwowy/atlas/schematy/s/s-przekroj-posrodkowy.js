// Mózgowie przecięte pośrodku (t. IV, s. 137, 195, 225, 233, 260, 268, 312–313, 326, 367)
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import posrodek from '../plytki/mozgowie-posrodkowe.js';

export default przekroj({
  id: 's-przekroj-posrodkowy', tytul: 'Mózgowie przecięte pośrodku', la: null, temat: ['kresomozgowie-srodkowe'],
  podklad: posrodek,
  pola: [
    ['przegroda-przezroczysta', 0, elipsa(3, -27, 8, 6, -20), { w: [2, -28] }],
    ['komora-trzecia', 0, elipsa(13, -3, 6, 6), { w: [13, -4] }],
    ['skrzyzowanie-wzrokowe', 0, elipsa(1, 14, 4, 3.5), { w: [1, 14] }],
    ['zakret-czolowy-przysrodkowy', 0, elipsa(-52, -40, 14, 20, 30), { w: [-52, -40] }],
    ['placik-okolosrodkowy', 0, elipsa(46, -86, 14, 10), { w: [42, -84] }],
    ['przedklinek', 0, elipsa(80, -62, 12, 14), { w: [80, -62] }],
  ],
  dodaj: [['kolano-ciala-modzelowatego', -28, -12], ['pien-ciala-modzelowatego', 16, -40], ['plat-ciala-modzelowatego', 50, -18], ['dziob-ciala-modzelowatego', -18, -3],
    ['ciala-suteczkowate', 17, 9], ['lejek', 7, 20], ['otwor-miedzykomorowy', 9, -14], ['spoidlo-tylne', 36, -5], ['blaszka-pokrywy', 47, 3],
    ['bruzda-ostrogowa', 112, -14], ['bruzda-ciemieniowo-potyliczna', 96, -48], ['bruzda-obreczy', 6, -68]],
});
