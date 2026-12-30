// Zbiorniki podpajęczynówkowe na przekroju pośrodkowym (t. IV, s. 463, 465). Granice zbiorników orientacyjne; zbiornik dołu bocznego – na przekroju czołowym.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import mozg from '../plytki/mozgowie-posrodkowe.js';
import czolowy from '../plytki/polkule-suteczkowate.js';

export default przekroj({
  id: 's-zbiorniki', tytul: 'Zbiorniki podpajęczynówkowe', la: 'cisternae subarachnoideales', temat: ['zbiorniki-podpajeczynowkowe'],
  siatka: 2,
  obok: [
    { p: mozg, napis: 'przekrój pośrodkowy', pola: [
      ['zbiornik-mozdzkowo-rdzeniowy', 'cz', [[63, 55], [74, 56], [88, 61], [80, 71], [68, 77], [62, 74]], { w: [72, 65] }],
      ['zbiornik-mostu', 'cz', [[17, 27], [24, 29], [29, 42], [37, 51], [45, 60], [48, 72], [40, 68], [26, 55], [18, 42], [14, 32]], { w: [28, 49] }],
      ['zbiornik-miedzykonarowy', 'n1', [[11, 17], [18, 15], [24, 21], [23, 28], [15, 30], [10, 25]], { w: [17, 22] }],
      ['zbiornik-skrzyzowania', 'cz', [[-9, 11], [1, 9], [9, 14], [9, 23], [1, 28], [-8, 22]], { w: [0, 19] }],
      ['zbiornik-blaszki-krancowej', 'n1', [[-12, -8], [-4, -5], [-3, 8], [-10, 10], [-15, 3]], { w: [-9, 1] }],
      ['zbiornik-ciala-modzelowatego', 'cz', pas([[-22, 0], [-25, -18], [-14, -33], [4, -40], [26, -42], [46, -37], [56, -24], [56, -12]], [4, 4.6, 5, 5, 5, 5, 4.4, 4]), { w: [10, -41] }],
      ['zbiornik-podnamiotowy', 'n3', pas([[62, 3], [76, 8], [90, 15], [102, 24]], [3.4, 4, 4, 3]), { w: [84, 12], n: 'zbiornik podnamiotowy|(u noworodka)' }],
      ['zbiornik-zyly-wielkiej-mozgu', 'n1', [[46, -13], [56, -13], [64, -5], [60, 1], [52, 0], [45, -6]], { w: [55, -6] }],
      ['zbiornik-okalajacy', 'n2', pas([[22, 14], [30, 8], [40, 6], [48, 8]], [5, 6, 6, 5]), { w: [34, 7] }],
      ['tetnica-podstawna', 'tet', pas([[26, 54], [22, 44], [19, 34], [19, 25]], [2.6, 2.6, 2.4, 2.2]), { w: [21, 38], cienkie: 1 }],
      ['zyla-wielka-mozgu', 'zyl', pas([[44, -10], [52, -9], [60, -3]], [2.6, 3, 2.6]), { w: [59, -3], cienkie: 1 }],
      ['miejsce-naklucia-podpotylicznego', 0, elipsa(84, 66, 3, 3), { w: [84, 66] }],
      ['zbiornik-podstawny', 0, elipsa(5, 33, 4, 4), { w: [5, 33] }],
    ] },
    { p: czolowy, skala: .5, napis: 'przekrój czołowy: dół boczny', pola: [
      ['zbiornik-dolu-bocznego-mozgu', 'cz', [[58, -14], [68, -24], [82, -18], [96, -8], [98, 2], [86, 6], [72, 2], [62, 14], [54, 20], [50, 16], [60, 4], [66, -8]], { w: [78, -8] }],
    ] },
  ],
});
