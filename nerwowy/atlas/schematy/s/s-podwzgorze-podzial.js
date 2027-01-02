// Podwzgórze – trzy odcinki od przodu do tyłu, dwie części od środka do boku (t. IV, s. 270, 287). Granice orientacyjne.
import { przekroj, elipsa, pas } from '../rdzen/klocki.js';
import posrodek from '../plytki/miedzymozgowie-posrodkowe.js';
import dol from '../plytki/podwzgorze-od-dolu.js';

export default przekroj({
  id: 's-podwzgorze-podzial', tytul: 'Podział podwzgórza', la: 'hypothalamus', temat: ['podwzgorze'],
  siatka: 2,
  obok: [
    { p: posrodek, napis: 'z boku: trzy odcinki', pola: [
      ['czesc-wzrokowa-podwzgorza', 'n1', [[1, -2], [15, -3], [17, 20], [10, 40], [-1, 38], [-2, 16]], { w: [6, 12] }],
      ['czesc-guzowa-podwzgorza', 'n2', [[17, -3], [32, -1], [33, 22], [30, 40], [16, 50], [10, 40], [17, 20]], { w: [23, 26] }],
      ['czesc-suteczkowa-podwzgorza', 'n3', [[34, -1], [52, 2], [50, 22], [48, 34], [40, 40], [31, 38], [33, 22]], { w: [42, 14] }],
      ['bruzda-podwzgorzowa', 0, pas([[11, -13], [28, -2], [52, -1], [74, -2], [88, -3]], [2, 3, 3, 2, 1.4]), { w: [66, -2] }],
      ['skrzyzowanie-wzrokowe', 'nerw', elipsa(0, 47, 8, 5.5, -15), { w: [0, 47] }],
      ['ciala-suteczkowate', 'sz', elipsa(41, 34, 6.5, 5.5), { w: [41, 34] }],
      ['guz-popielaty', 0, elipsa(25, 44, 6, 5), { w: [25, 44] }],
      [0, 'pk', pas([[14, 48], [14, 60], [15, 70]], [6, 3.4, 3.4])],
      [0, 'gruczol', elipsa(16, 78, 11, 9)],
    ] },
    { p: dol, napis: 'od dołu: prawa połowa', pola: [
      ['czesc-przysrodkowa-podwzgorza', 'ws', [[0, -28], [24, -25], [30, -4], [28, 30], [26, 58], [14, 66], [0, 64]], { w: [8, 20] }],
      ['czesc-boczna-podwzgorza', 'cz', [[27, -25], [46, -20], [56, 4], [58, 40], [46, 62], [28, 58], [31, 28], [33, -4]], { w: [44, 14] }],
    ] },
  ],
});
