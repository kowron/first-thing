// Opuszka węchowa na blaszce sitowej w przekroju strzałkowym, małe powiększenie: warstwy ułożone koncentrycznie, z tyłu pasmo węchowe. Przód po lewej.
// Własny rysunek; położenie na oponach nad kością sitową i koncentryczne warstwy sprawdzone z opisem (t. IV, s. 361–362). Kształt z wiedzy ogólnej.
import { elipsa, pas, podklad } from '../rdzen/klocki.js';
import { losuj, r1 } from '../rdzen/komorki.js';
const l = losuj(13), O = (d, x = 0) => [[-84 + d, 6], [-72 + d, -16 + d], [-30, -28 + d], [24, -24 + d], [66 - d * .4, -13 + d * .8], [92 - d + x, -8 + d * .5], [92 - d + x, 4 - d * .4], [60 - d * .4, 14 - d * .7], [20, 24 - d], [-34, 26 - d], [-72 + d, 20 - d * .8]], OTW = [-74, -56, -38, -20, -2, 16, 34, 52];
export default podklad({
  id: 'opuszka-podluznie', nazwa: 'Opuszka węchowa', poziom: 'przekrój strzałkowy', la: 'bulbus olfactorius', str: '361–362', bezOdbicia: 1, pole: [-112, -66, 128, 92], malarz: { okno: 6, naczynka: 0 },
  tlo: [['kora', [[-140, -90], [160, -90], [160, -34], [90, -38], [40, -44], [-40, -48], [-100, -42], [-140, -46]], {}], ['plyn', [[-140, -44], [-100, -40], [-40, -46], [40, -42], [90, -36], [160, -32], [160, 34], [-140, 34]], { gladkosc: 0 }], ['swiatlo', [[-140, 70], [160, 70], [160, 120], [-140, 120]], { gladkosc: 0 }]],
  pola: [
    [0, 'opona', [[-140, 30], [160, 30], [160, 35], [-140, 35]], { gladkosc: 0 }], ['blaszka-sitowa', 'kosc', [[-140, 34], [160, 34], [160, 47], [-140, 47]], { gladkosc: 0, w: [84, 41], wl: 0 }], ['okolica-wechowa-blony-sluzowej-nosa', 'sluz', [[-140, 46], [160, 46], [160, 72], [-140, 72]], { gladkosc: 0, w: [84, 60], kol: '#CF8C80' }], [0, 'laczna', OTW.map(x => [[x - 2.6, 33], [x + 2.6, 33], [x + 2.6, 48], [x - 2.6, 48]]), { gladkosc: 0 }],
    ['nerwy-wechowe', 'nerw', OTW.flatMap(x => [-1, 0, 1].map(j => pas([[r1(x + j * 6 + l() * 3), 66], [x + j * 1.4, 50], [x + j * .8, 38], [r1(x * .94 + j * 5), 24 + Math.abs(x) * .03]], [.8, 1.6, 1.7, .9]))), { w: [16, 41], kol: '#EFD39A' }],
    ['opuszka-wechowa', 'wl', O(0), { w: [-62, -10], kol: '#E9CDBB', wl: 'wzdluz', brzeg: ['#8E6355', .6, .4] }], [0, 'sz2', O(4), { kol: '#D5AEB0', brzeg: null }], [0, 'sz', O(8), { kol: '#E9D2C9', brzeg: null }], [0, 'sz', O(12.5), { kol: '#B78E95', brzeg: null, neurony: 5, neuron: .5 }], ['pasmo-wechowe', 'wl', [[-30, -3], [10, -6], [60, -7], [96, -10], [170, -12], [170, 4], [96, 6], [60, 6], [10, 5], [-30, 4]], { w: [106, -2], kol: '#F4E8DA', wl: 0, miekko: 1.6 }],
  ],
});
