// Jama nosowa w przekroju strzałkowym (przód po lewej): ściana boczna z trzema małżowinami albo przegroda (chrząstka i kość pod śluzówką).
// Własny rysunek z wiedzy ogólnej, proporcje przybliżone; ryciny nie przerysowywano.
import { podklad, pas, elipsa } from '../rdzen/klocki.js';

// obrys jamy: przedsionek – grzbiet nosa – strop (blaszka sitowa) – trzon klinowy – nozdrza tylne – dno (podniebienie)
export const OBRYS = [[-84, 30], [-86, 20], [-64, -2], [-40, -28], [-18, -54], [-4, -60], [30, -60], [44, -52], [52, -40], [66, -30], [70, -16], [70, 20], [66, 36], [30, 38], [-20, 38], [-50, 39], [-62, 43], [-76, 40]];
const MALZ = [
  [[8, -34], [20, -42], [36, -41], [52, -34], [56, -27], [44, -27], [28, -30], [16, -30]],
  [[-32, -6], [-18, -18], [4, -22], [28, -19], [48, -13], [62, -6], [60, -1], [44, -3], [28, 1], [6, -3], [-12, -3]],
  [[-54, 17], [-38, 8], [-12, 8], [20, 11], [48, 13], [65, 18], [62, 23], [44, 23], [24, 28], [0, 24], [-24, 25], [-44, 24]],
];
const rama = [
  [0, 'kosc', pas([[-90, 18], [-64, -6], [-40, -32], [-18, -59], [-10, -65]], [3, 6, 7, 7, 6]), {}],
  [0, 'kosc', pas([[-8, -63], [12, -63], [32, -63]], [5, 4.6, 5]), {}],
  [0, 'kosc', [[30, -68], [62, -72], [86, -52], [90, -20], [76, -14], [66, -32], [52, -43], [40, -56]], {}],
  [0, 'jama', elipsa(66, -50, 13, 11, -20), {}],
  [0, 'kosc', pas([[-48, 46], [-10, 45], [30, 45], [52, 43]], [13, 10, 9, 7]), {}],
  [0, 'sluz', pas([[52, 41], [68, 45], [78, 56]], [9, 9, 6]), {}],
  [0, 'skora', pas([[-92, 20], [-93, 32], [-86, 42], [-74, 45], [-62, 45]], [6, 8, 8, 8, 6]), {}],
];

export default function jamaNosowa(strona) {
  const boczna = strona === 'boczna';
  return podklad({
    id: 'jama-nosowa-' + strona, nazwa: boczna ? 'Ściana boczna' : 'Przegroda', poziom: 'przód po lewej', la: 'cavitas nasi', str: 't. V', bezOdbicia: 1,
    pole: [-100, -92, 94, 62], malarz: { okno: 4, naczynka: .25 },
    pola: [
      [0, 'sluz', OBRYS, { kol: '#D98F88' }],
      [0, 'skora', [[-84, 30], [-85, 20], [-68, 4], [-54, 20], [-58, 40], [-76, 40]], { miekko: 2, brzeg: null }],   // przedsionek
      [0, 'sluz', [[-14, -53], [-4, -59], [30, -59], [44, -51], [40, -42], [24, -38], [8, -38], [-4, -42]], { kol: '#D9B278', miekko: 2.4, brzeg: null }],
      ...(boczna ? MALZ.map(m => [0, 'sluz', m.map(([x, y]) => [x, y + 3.6]), { kol: '#9C5552', miekko: 2.6, brzeg: null }]) : []),
      ...(boczna ? MALZ.map(m => [0, 'sluz', m, { kol: '#E5A59C', brzeg: ['#8A4E4A', 1.1, .8] }])
        : [[0, 'chrzastka', [[-62, 6], [-40, -22], [-18, -48], [-8, -30], [8, -6], [26, 14], [-16, 30], [-46, 34]], { miekko: 4, brzeg: null }],
          [0, 'kosc', [[-6, -54], [30, -55], [46, -44], [30, -26], [10, -12], [-8, -32]], { miekko: 4, brzeg: null, kol: '#E4C3AE' }],
          [0, 'kosc', [[46, -40], [64, -26], [66, 30], [-10, 36], [-14, 31], [24, 16], [40, -8]], { miekko: 4, brzeg: null, kol: '#E2BCA8' }]]),
      ...rama,
    ],
  });
}
