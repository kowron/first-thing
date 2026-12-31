// Jądro zębate w powiększeniu (przekrój poziomy, przód u góry, przyśrodek po lewej): pofałdowany woreczek z wnęką, z której wychodzi
// konar górny; u góry rąbek kory z komórkami gruszkowatymi. Układ porównany z opisem w podręczniku (t. IV, s. 215–216); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

export const OD = -2.2, DO = 3.0;
export const woreczek = (od, doo, n = 90) => Array.from({ length: n + 1 }, (_, i) => {
  const a = od + (doo - od) * i / n, u = (a - OD) / (DO - OD), f = (a < .5 ? 4.3 : 2.8) * Math.sin(u * Math.PI * 23) * Math.min(1, 7 * u, 7 * (1 - u));
  return [Math.round((6 + (33 + f) * Math.cos(a) - 4 * Math.sin(a)) * 10) / 10, Math.round((10 + (31 + f) * Math.sin(a) + 3 * Math.cos(a)) * 10) / 10];
});
const KOM = [[-30, -47], [-10, -49], [12, -48], [32, -46], [46, -42]];

export default podklad({
  id: 'jadro-zebate-z-bliska', nazwa: 'Jądro zębate', poziom: 'przekrój poziomy, przód u góry', la: 'nucleus dentatus', str: '215–216', bezOdbicia: 1,
  pole: [-60, -62, 60, 60], malarz: { okno: 3, naczynka: 0.3 },
  pola: [
    ['cialo-rdzenne', 'bi', [[-58, -40], [58, -40], [58, 58], [-58, 58]], { w: [-44, 30], wl: 'wzdluz' }],
    [0, 'sz2', [[-58, -60], [58, -60], [58, -38], [30, -41], [0, -43], [-30, -41], [-58, -38]]],
    ...KOM.map(([x, y], i) => [i === 1 ? 'komorki-gruszkowate' : 0, 'ci', elipsa(x, y, 2.6, 3.2), { w: [x, y] }]),
    ...KOM.map(([x, y], i) => [0, 'wlokno', pas([[x, y + 3], [x * .82 + 3, -34], [x * .7 + 4, -27 + (i === 0 || i === 4 ? 8 : 0)]], [1.2, 1, .8]), { cienkie: 1 }]),
    ['konar-gorny-mozdzku', 'mi', pas([[10, 16], [-6, 6], [-20, -8], [-36, -18], [-58, -28]], [6, 9, 10, 11, 12]), { w: [-42, -21], wl: 'wzdluz', brzeg: ['#9a8a6c', 1, .45] }],
    ['wneka-jadra-zebatego', 'bi', elipsa(-14, -2, 8, 12, 35), { w: [-15, -3], miekko: 3, brzeg: null }],
    ['jadro-zebate', 'sz2', pas(woreczek(OD, DO, 150), 3.6), { w: [39, 14], cienkie: 1 }],
  ],
});
