// Cztery brodawki języka w przekroju, we wspólnej podziałce: nitkowate, grzybowate, liściaste, okolona. Własny rysunek; położenie kubków smakowych,
// gruczołów i nerwów porównane z opisem w podręczniku (t. V, s. 375–376); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const PROFIL = [[-168, 0], [-150, 0], [-145, -28], [-141, -46], [-138, -28], [-133, 0], [-127, 0], [-122, -32], [-118, -50], [-114, -32], [-109, 0], [-101, 0], [-97, -26], [-93, -40], [-89, -26], [-85, 0],
  [-72, 0], [-66, -9], [-73, -28], [-66, -42], [-50, -48], [-34, -42], [-27, -28], [-34, -9], [-28, 0],
  [-10, 0], [-10, -36], [-4, -43], [2, -36], [3, 10], [6, 13], [9, 10], [10, -36], [16, -43], [22, -36], [23, 10], [26, 13], [29, 10], [30, -36], [36, -43], [42, -36], [42, 0],
  [60, 0], [66, -7], [73, -8], [77, -2], [80, 26], [85, 31], [90, 26], [90, -22], [96, -32], [115, -35], [134, -32], [140, -22], [140, 26], [145, 31], [150, 26], [153, -2], [158, -8], [165, -7], [170, 0], [184, 0]];
const PRZEKROJ = [...PROFIL, [184, 100], [-168, 100]];
const rdzen = k => [0, 'wlasciwa', k, { kol: '#E3A79F', brzeg: null, miekko: 1.6 }];
const kubek = (x, y, obr) => [[0, 'naskorek', elipsa(x, y, 4.3, 6.2, obr), { kol: '#F3DDD2', brzeg: ['#8E4A52', .6, .6], miekko: .2 }], [0, 'm-geste', elipsa(x, y, 2, 3.6, obr), { kol: '#8E5A7A', brzeg: null, miekko: .5 }]];
const KUBKI = [[-59, -44.5, -12], [-48, -46.5, 2], [1, -12, 90], [11, -20, 90], [11, -4, 90], [21, -14, 90], [31, -18, 90], [91.5, -10, 90], [91.5, 5, 90], [91.5, 19, 90], [138.5, -8, 90], [138.5, 8, 90]];
const gron = (x, y) => [[0, 0], [8, 5], [-8, 5], [2, 11], [-5, -5], [9, -4]].map(([dx, dy]) => elipsa(x + dx, y + dy, 5.4, 4.6));
let z = 5; const los = () => (z = (z * 16807) % 2147483647) / 2147483647;

export default podklad({
  id: 'brodawki-przekroj', nazwa: 'Brodawki języka', poziom: 'przekrój, we wspólnej podziałce', la: 'papillae linguales', str: '375–376', bezOdbicia: 1, pole: [-172, -60, 188, 108], malarz: { okno: 4, naczynka: 0 },
  pola: [
    [0, 'sluz', PRZEKROJ, { gladkosc: .45, kol: '#D9827E', brzeg: ['#8E5257', .6, .35], miekko: .5 }],
    // zrogowaciałe wierzchołki brodawek nitkowatych
    [0, 'rogowa', [pas([[-141, -46], [-139, -56]], [5, 1.5]), pas([[-118, -50], [-116, -61]], [5.5, 1.5]), pas([[-93, -40], [-91, -50]], [5, 1.5])], { kol: '#EAD6C6', miekko: .5 }],
    rdzen([[-168, 12], [-150, 11], [-141, -22], [-133, 11], [-127, 11], [-118, -26], [-109, 11], [-101, 11], [-93, -18], [-85, 11], [-62, 10], [-60, -8], [-65, -27], [-60, -35], [-50, -38], [-40, -35], [-35, -27], [-42, -8], [-40, 10],
      [-6, 12], [-4, -30], [-2, 22], [12, 24], [16, -30], [19, 24], [32, 22], [36, -30], [40, 12], [62, 11], [70, 4], [73, 34], [84, 42], [98, 36], [99, -18], [115, -23], [131, -18], [132, 36], [146, 42], [157, 34], [162, 5], [184, 11], [184, 72], [-168, 72]]),
    [0, 'miesienp', [[-168, 72], [-100, 66], [-20, 74], [70, 68], [184, 74], [184, 100], [-168, 100]], { brzeg: null, miekko: 3 }],
    ...KUBKI.flatMap(([x, y, o]) => kubek(x, y, o)),
    // gruczoły surowicze i ich przewody do dna rowka
    ['gruczoly-surowicze-jezyka', 'gruczol', [...gron(62, 58), ...gron(169, 56), ...gron(30, 56)], { w: [62, 60], miekko: .6 }],
    [0, 'przewod', [pas([[64, 52], [72, 40], [83, 29]], 3.4), pas([[167, 50], [158, 40], [147, 29]], 3.4), pas([[30, 49], [27, 30], [26, 13]], 3)], { miekko: .4 }],
    // nerwy: struna bębenkowa do grzybowatych, językowo-gardłowy do liściastych i okolonej
    ['struna-bebenkowa', 'nerw', pas([[-168, 56], [-110, 50], [-70, 46], [-52, 36]], [6, 5.4, 5, 4]), { w: [-124, 51] }],
    ['galezie-jezykowe-nerwu-jezykowo-gardlowego', 'nerw', pas([[184, 66], [150, 68], [118, 60], [108, 46]], [7, 6, 5, 4]), { w: [150, 68] }],
    ['splot-nerwowy-pod-brodawkami', 'nerw', [pas([[108, 46], [88, 46], [60, 40], [40, 36], [16, 36], [-4, 34]], [3.4, 2.6, 2.4, 2, 2, 1.8]), pas([[108, 46], [102, 20], [100, -10]], [2.6, 1.8, 1.2]), pas([[108, 46], [126, 30], [129, -8]], [2.6, 1.8, 1.2]), pas([[16, 36], [16, 6], [16, -24]], [1.8, 1.4, 1]), pas([[-4, 34], [-4, 0]], [1.6, 1]), pas([[36, 34], [36, -14]], [1.6, 1]), pas([[-52, 36], [-51, 4], [-50, -30]], [3.4, 2.2, 1.2]), pas([[-51, 8], [-59, -26]], [1.6, 1]), pas([[-50, 8], [-43, -26]], [1.6, 1])], { w: [60, 40], cienkie: 1 }],
    // nazwane brodawki i szczegóły – same miejsca do dotknięcia
    ['brodawki-nitkowate', 0, elipsa(-117, -26, 36, 26), { w: [-118, -40] }], ['brodawki-grzybowate', 0, elipsa(-50, -24, 22, 24), { w: [-50, -26] }],
    ['brodawki-lisciaste', 0, elipsa(16, -20, 24, 24), { w: [16, -34] }], ['brodawki-okolone', 0, elipsa(115, -18, 24, 18), { w: [115, -24] }],
    ['rowek-brodawki-okolonej', 0, pas([[83, -4], [83, 14], [85, 28]], 7), { w: [83, 9] }], ['kubki-smakowe', 0, elipsa(138.5, 2, 7, 17), { w: [139, -1] }],
  ],
  // podbrodawki tkanki łącznej i drobne włókna
  wierzch: Array.from({ length: 34 }, () => { const x = -166 + los() * 348, y = 30 + los() * 32; return ['pasma', [[x, y], [x + 8 + los() * 12, y + (los() - .5) * 6]], { szer: 2.4, ile: 3, sila: .45, kol: '#F2CFC6' }]; }),
  drogi: {},
});
