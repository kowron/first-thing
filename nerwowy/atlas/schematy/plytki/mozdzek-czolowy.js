// Móżdżek w przekroju czołowym przez jądra: robak pośrodku, po bokach półkule, drzewiasta istota biała w korze, jądra w ciele rdzennym.
// Kształt z wiedzy ogólnej; położenie jąder porównane z opisem w podręczniku (t. IV, s. 215), ryciny nie przerysowywano.
import { podklad, elipsa, pas, symetria, drzewkoZycia } from '../rdzen/klocki.js';

const PRAWA = [[0, -34], [14, -42], [36, -52], [66, -54], [92, -44], [114, -26], [124, -2], [120, 24], [104, 44], [78, 56], [48, 56], [26, 48], [12, 34], [0, 36]], OBR = symetria(PRAWA);
const PNIE = [[[34, -22], [30, -38], [28, -50]], [[48, -24], [56, -38], [62, -52]], [[62, -18], [80, -32], [94, -42]], [[68, -6], [92, -14], [114, -24]], [[68, 4], [94, 4], [120, 6]], [[64, 14], [86, 24], [108, 38]], [[56, 22], [68, 38], [80, 52]], [[42, 22], [44, 40], [46, 52]], [[26, 18], [22, 32], [22, 44]]];
const R = PNIE.map(P => P.map(([x, y]) => [-x, y])), SR = [[[0, -8], [4, -22], [6, -34]], [[0, -8], [-4, -22], [-8, -36]], [[0, 16], [0, 24], [0, 34]]];
const zab = Array.from({ length: 81 }, (_, i) => { const a = -2.5 + 5 * i / 80, f = 2.2 * Math.sin(i / 80 * Math.PI * 17) * Math.min(1, i / 8, (80 - i) / 8); return [Math.round((45 + (14 + f) * Math.cos(a)) * 10) / 10, Math.round((3 + (13 + f) * Math.sin(a)) * 10) / 10]; });

export default podklad({
  id: 'mozdzek-czolowy', nazwa: 'Móżdżek', poziom: 'przekrój czołowy', la: 'cerebellum', str: '215, 218', bezOdbicia: 1,
  pole: [-128, -58, 128, 60], malarz: { okno: 4, naczynka: 0.4 }, obrys: OBR,
  pola: [
    { b: 'mozdzek', k: OBR, jeden: 1, galezie: drzewkoZycia([...PNIE, ...R, ...SR], OBR, { gr: 2.6, co: 7, dl: 18, odstep: 5.4 }) },
    ['cialo-rdzenne', 'wl', symetria([[0, -12], [22, -26], [46, -30], [68, -20], [76, 0], [68, 18], [48, 28], [24, 26], [8, 20], [0, 18]]), { w: [-70, -8], miekko: 4, brzeg: null, wl: 'wzdluz' }],
    ['jadro-zebate', 'sz2', pas(zab, 3), { w: [59, 3], cienkie: 1, miekko: .6 }],
    [0, 'sz2', pas(zab.map(([x, y]) => [-x, y]), 3), { cienkie: 1, miekko: .6 }],
    ['jadro-wierzchu', 'sz', elipsa(8, 8, 5.4, 4.8), { w: [8, 8] }],
    [0, 'sz', elipsa(-8, 8, 5.4, 4.8)],
    ['kora-mozdzku', 0, pas([[64, -52], [92, -42], [112, -25], [120, -2], [116, 22]], 8), { w: [112, -22] }],
  ],
});
