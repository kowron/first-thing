// Koniec palca od strony grzbietowej, lekko skosem: blaszka z obłączkiem, wał z trzech stron, pasek obrąbka i wolny brzeg. Czubek palca u góry.
// Własny rysunek; części i ich położenie sprawdzone z opisem (t. V, s. 356–360).
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
export const PALEC = [[-64, 150], [-66, 90], [-70, 30], [-68, -20], [-58, -68], [-36, -100], [-4, -112], [30, -106], [56, -78], [68, -30], [70, 30], [64, 90], [60, 150]];
export const BL = [[-44, 24], [-47, -14], [-44, -56], [-26, -72], [0, -77], [28, -73], [46, -56], [50, -12], [46, 26], [28, 38], [0, 42], [-28, 37]];
export const cialo = [
  [0, 'skora', PALEC, { kol: '#E2AC90', brzeg: ['#A06B58', 1.2, .5], miekko: .8, obwod: ['#A8694F', 16, .75] }], [0, 'skora', elipsa(4, -30, 44, 66), { kol: '#EFC2A8', brzeg: null, miekko: 16 }],
  [0, 'skora', [pas([[-40, 104], [-10, 98], [30, 101], [44, 106]], 1.6), pas([[-44, 116], [-6, 110], [34, 113], [48, 118]], 1.8), pas([[-38, 127], [0, 122], [40, 126]], 1.6)], { kol: '#B9785E', brzeg: null, miekko: 1, wys: -1 }],
  ['wal-paznokcia', 'skora', pas([[-49, -52], [-54, -14], [-51, 28], [-32, 48], [0, 54], [32, 48], [53, 28], [57, -12], [52, -52]], [3, 9, 13, 15, 16, 15, 13, 9, 3]), { kol: '#EDBBA0', brzeg: null, miekko: 2.6, wys: 3, w: [54, 4] }],
];
export default podklad({
  id: 'paznokiec-od-gory', nazwa: 'Paznokieć', poziom: 'od strony grzbietowej, czubek palca u góry', la: 'unguis', str: 't. V, s. 356–360', bezOdbicia: 1, pole: [-78, -118, 78, 134], malarz: { naczynka: 0, okno: 8 },
  pola: [
    ['opuszki-palcow', 0, [[-54, -72], [-34, -100], [-4, -112], [30, -106], [54, -78], [28, -78], [0, -82], [-28, -76]], { w: [-14, -98] }], ...cialo,
    ['korzen-paznokcia', 0, [[-40, 32], [0, 44], [40, 32], [38, 58], [0, 66], [-38, 58]], { w: [-14, 56] }], ['paznokcie', 'paznokiec', BL, { kol: '#EFB9A8', brzeg: ['#A8705C', 1, .55], wys: 1.6, w: [-38, 4], miekko: .6 }], [0, 'paznokiec', [[-6, -70], [16, -68], [20, 20], [4, 30], [-8, 18]], { kol: '#FBE3D8', brzeg: null, miekko: 9, kryc: .8 }], ['cialo-paznokcia', 0, [[-45, 20], [-46, -50], [48, -50], [48, 20], [0, 26]], { w: [30, -22] }],
    ['oblaczek', 'paznokiec', [[-26, 36], [-22, 22], [-8, 14], [10, 14], [24, 22], [28, 36], [0, 41]], { kol: '#FFF6EE', brzeg: null, miekko: 1.8, w: [2, 26] }], ['czesc-wolna-paznokcia', 'paznokiec', [[-44, -54], [-46, -62], [-28, -78], [0, -84], [30, -80], [48, -62], [46, -54], [28, -66], [0, -71], [-26, -66]], { kol: '#FAF1E4', brzeg: ['#A8856C', .8, .5], miekko: .5, wys: 2, w: [22, -74] }], ['obrabek-naskorkowy-paznokcia', 'rogowa', pas([[-46, 24], [-28, 37], [0, 42.5], [28, 38], [47, 25]], [2.4, 4.4, 5, 4.4, 2.4]), { kol: '#F3D7C0', w: [-20, 40], wys: 2, brzeg: ['#B4866E', .5, .4] }],
  ],
  wierzch: [['pasma', Array.from({ length: 22 }, (_, i) => { const x = -40 + i * 4; return [[x * .92, 30 - Math.abs(x) * .16], [x * 1.02, -10], [x * .98, -64 + Math.abs(x) * .14]]; }), { grub: .5, sila: .3, kol: '#FFFFFF', cien: '#C08A78' }]],
});
