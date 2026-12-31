// Kanał środkowy od komory czwartej po nić końcową i jego ściana z bliska (t. IV, s. 58, 68, 75)
import { przekroj, pas, elipsa } from '../rdzen/klocki.js';
import wzdluz, { zBliska } from '../plytki/rdzen-wzdluz.js';

export default przekroj({
  id: 's-kanal-srodkowy', tytul: 'Kanał środkowy', la: 'canalis centralis', temat: ['rdzen-kregowy'],
  obok: [
    { p: wzdluz, napis: 'rdzeń wzdłuż', pola: [
      ['komora-czwarta', 0, elipsa(0, -142, 8, 10), { w: [0, -142] }],
      ['kanal-srodkowy-rdzenia-przedluzonego', 0, pas([[0, -120], [0, -108]], 9), { w: [0, -114] }],
      ['kanal-srodkowy-rdzenia-kregowego', 0, pas([[0, -80], [0, -10], [0, 50]], [10, 10, 10]), { w: [0, -16] }],
      ['stozek-rdzeniowy', 0, [[-18, 80], [-10, 96], [-4, 108], [4, 108], [10, 96], [18, 80]], { w: [9, 94] }],
      ['komora-koncowa', 0, elipsa(0, 80, 6, 13), { w: [0, 78] }],
      ['nic-koncowa', 0, pas([[0, 110], [-1, 128], [1, 146], [0, 158]], [10, 9, 9, 8]), { w: [0, 134] }],
    ] },
    { p: zBliska, napis: 'ściana kanału', skala: 1.15, pola: [
      ['istota-galaretowata-srodkowa', 0, elipsa(0, 0, 33, 30), { w: [22, -17] }],
      ['wysciolka', 0, elipsa(0, 0, 21, 18), { w: [-16, 0] }],
      ['plyn-mozgowo-rdzeniowy', 0, elipsa(0, 0, 10.4, 8.6), { w: [0, 0] }],
      ['spoidlo-szare-przednie', 0, elipsa(0, 34, 26, 5), { w: [-18, 34] }],
      ['spoidlo-szare-tylne', 0, elipsa(0, -33, 26, 5), { w: [-18, -33] }],
      ['istota-posrednia-srodkowa', 0, elipsa(50, 0, 14, 16), { w: [50, 0] }],
      ['przegroda-posrodkowa-tylna', 0, pas([[0, -72], [0, -44]], 9), { w: [0, -60] }],
    ] },
  ],
});
