// Komora trzecia – sześć ścian (t. IV, s. 268–271). Linie ścian orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import posrodek from '../plytki/miedzymozgowie-posrodkowe.js';
import strop from '../plytki/komory-strop.js';

export default przekroj({
  id: 's-komora-trzecia-sciany', tytul: 'Sześć ścian komory trzeciej', la: 'ventriculus tertius', temat: ['komora-trzecia'],
  siatka: 2,
  obok: [
    { p: posrodek, napis: 'przekrój pośrodkowy', skala: 1.25, pola: [
      ['sciana-boczna-komory-trzeciej', 'cz', [[14, -16], [40, -24], [70, -22], [86, -10], [82, -4], [52, 4], [34, 24], [18, 34], [8, 26], [8, 4]], { w: [30, 8] }],
      ['sciana-gorna-komory-trzeciej', 'ru', pas([[10, -26], [24, -42], [50, -47], [74, -40], [90, -28]], [4, 5, 5, 5, 4]), { w: [62, -45] }],
      ['sciana-przednia-komory-trzeciej', 'ws', pas([[6, -20], [1, -4], [-3, 14], [-2, 34], [0, 42]], [4, 5, 5, 5, 4]), { w: [-3, 20] }],
      ['sciana-dolna-komory-trzeciej', 'pw', pas([[1, 46], [14, 53], [26, 44], [40, 34], [58, 16]], [4, 5, 5, 5, 4]), { w: [32, 40] }],
      ['sciana-tylna-komory-trzeciej', 'n1', pas([[92, -28], [88, -18], [92, -8], [86, 2]], [4, 5, 5, 4]), { w: [90, -18] }],
      ['bruzda-podwzgorzowa', 'sz2', pas([[11, -13], [28, -2], [52, -1], [74, -2], [88, -3]], [1.4, 2.2, 2.2, 1.6, 1]), { w: [62, -2], cienkie: 1 }],
      ['zrost-miedzywzgorzowy', 'sz', elipsa(48, -22, 9, 7), { w: [48, -22] }],
      ['otwor-miedzykomorowy', 'jama', elipsa(9, -23, 4, 6.5, 20), { w: [9, -23] }],
      ['blaszka-krancowa', 'bi', pas([[1, 4], [-3, 18], [-2, 32], [-2, 40]], [3, 2.6, 2.4, 2.6]), { w: [-3, 27] }],
      ['skrzyzowanie-wzrokowe', 'nerw', elipsa(0, 47, 8, 5.5, -15), { w: [0, 47] }],
      ['spoidlo-przednie', 0, elipsa(-1, 1, 4, 4), { w: [-1, 1] }],
      ['spoidlo-tylne', 'bi', elipsa(89, -7, 3.4, 3.4), { w: [89, -7] }],
      ['tkanka-naczyniowkowa-komory-trzeciej', 'splot', pas([[14, -30], [30, -43], [52, -47], [70, -40], [86, -29]], [1.6, 2.4, 2.4, 2.4, 1.6]), { w: [28, -42], cienkie: 1 }],
      ['ciala-suteczkowate', 'sz', elipsa(43, 32, 7, 6), { w: [43, 32] }],
    ] },
    { p: strop, napis: 'czołowy: ściany boczne' , pola: [['sciana-boczna-komory-trzeciej', 'cz', pas([[7, -8], [6, 12], [5.4, 30], [9, 46]], [3, 3, 3, 3]), { w: [6, 20] }]] },
  ],
});
