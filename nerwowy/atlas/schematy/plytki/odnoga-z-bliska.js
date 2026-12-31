// Sam półksiężyc odnogi mózgu w powiększeniu: istota biała pasm i istota czarna od strony nakrywki. Lewa strona rysunku – przyśrodkowa.
// Kształt i kolejność pasm porównane z opisem w podręczniku (t. IV, s. 239–240); ryciny nie przerysowywano.
import { podklad, pas } from '../rdzen/klocki.js';

const DW = [[-150, -20], [-110, 10], [-55, 40], [0, 50], [55, 40], [110, 10], [150, -20]], ZW = [[-156, -6], [-122, 56], [-64, 98], [0, 110], [64, 98], [122, 58], [156, -8]];
const na = (L, t) => { const n = L.length - 1, i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i; return [L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]; };
/** wycinek półksiężyca między t0 a t1 (0 – brzeg przyśrodkowy, 1 – boczny) */
export const pasmo = (t0, t1) => { const K = 8, T = Array.from({ length: K + 1 }, (_, i) => t0 + (t1 - t0) * i / K); return [...T.map(t => na(DW, t)), ...T.slice().reverse().map(t => na(ZW, t))]; };
export const punkt = (t, r = .5) => { const a = na(DW, t), b = na(ZW, t); return [Math.round(a[0] + (b[0] - a[0]) * r), Math.round(a[1] + (b[1] - a[1]) * r)]; };

export default podklad({
  id: 'odnoga-z-bliska', nazwa: 'odnoga mózgu w powiększeniu', poziom: 0, la: 'crus cerebri', str: '239–240', bezOdbicia: 1,
  pole: [-190, -90, 190, 130], malarz: { okno: 5, naczynka: 0.5 },
  pola: [
    ['odnogi-mozgu', 'bi', pasmo(0, 1), { w: [0, 108], wl: 0 }],
    ['istota-czarna', 'sz2', [[-152, -22], [-108, -4], [-55, 20], [0, 28], [55, 20], [108, -4], [152, -22], [150, -18], [110, 12], [55, 42], [0, 52], [-55, 42], [-110, 12], [-150, -18]], { w: [0, 40] }],
    ['nakrywka-srodmozgowia', 'pk', [[-150, -24], [-124, -62], [-60, -74], [0, -78], [60, -74], [124, -62], [150, -24], [108, -6], [55, 18], [0, 26], [-55, 18], [-108, -6]], { w: [0, -40] }],
  ],
});
