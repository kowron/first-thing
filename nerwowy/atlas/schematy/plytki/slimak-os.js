// Ślimak przecięty wzdłuż osi: wrzecionko, blaszka spiralna, trzy przestrzenie w każdym zakręcie, zwój spiralny. Własny rysunek; wrzecionko i blaszka spiralna porównane z opisem (t. V, s. 445), reszta z wiedzy ogólnej.
import { elipsa, pas, podklad, przesun, symetria } from '../rdzen/klocki.js';
// jeden przecięty zakręt po prawej stronie osi: x0, y0 – brzeg wrzecionka, s – wielkość
const ZAKR = [[17, 62, 1], [-14, 58, .9], [15, 24, .82], [-12, 18, .74], [10, -10, .62]], w = (x, z, L) => L.map(([a, b]) => [x + z * a, b]);
const cz = ZAKR.map(([x0, y0, s]) => { const z = Math.sign(x0), q = L => L.map(([a, b]) => [Math.round((x0 + z * a * s) * 10) / 10, Math.round((y0 + b * s) * 10) / 10]); return { sp: q([[4, -4], [10, -20], [28, -26], [46, -20], [50, -8], [20, -3]]), sb: q([[4, 4], [24, 4], [48, 6], [50, 12], [40, 24], [22, 26], [8, 18]]), ps: q([[22, -2], [47, -20], [52, -10], [51, 4], [30, 3]]), wi: q([[46, -21], [54, -16], [56, 0], [53, 12], [48, 6], [51, -4]]), bl: q([[-2, -1], [12, -2], [25, -1], [25, 3], [12, 3], [-2, 2]]), ns: q([[29, 2], [33, -3], [39, -4], [42, 2]]), zw: q([[-3, 0]])[0], re: q([[22, -3], [47, -21]]), pp: q([[25, -2], [34, -6], [41, -5]]), pod: q([[24, 3], [49, 5]]), s, nr: q([[-4, 0], [10, .5], [24, 1]]) }; });
const stojacy = podklad({
  id: 'slimak-os', nazwa: 'Ślimak', poziom: 'przekrój wzdłuż osi', la: 'cochlea', str: 't. V, s. 444–455', bezOdbicia: 1,
  tlo: [['kosc', [[0, -52], [30, -46], [52, -26], [64, 2], [78, 26], [86, 56], [82, 88], [60, 104], [26, 108], [-26, 108], [-58, 102], [-80, 84], [-82, 54], [-72, 26], [-58, 0], [-46, -28], [-28, -46]], { wl: 'wzdluz', sila: .8 }], ['nerw', pas([[0, 150], [0, 120], [0, 96]], [30, 28, 24], { prosty: 1 })]],
  pola: [
    ['slimak', 0, [[0, -52], [52, -26], [78, 26], [86, 56], [60, 104], [-58, 102], [-82, 54], [-46, -28]], { w: [70, 96] }], ['wrzecionko', 'gabczasta', [[-7, -6], [0, -14], [7, -6], [10, 20], [17, 50], [20, 80], [16, 100], [-16, 100], [-18, 80], [-14, 50], [-9, 18]], { w: [1, 16], peczki: .6 }],
    ['schody-przedsionka', 'ciecz', cz.map(q => q.sp), { kol: '#AFC3CB', brzeg: ['#7A5245', .7, .5], w: [ZAKR[0][0] + 28, ZAKR[0][1] - 15] }], ['schody-bebenka', 'ciecz', cz.map(q => q.sb), { kol: '#AFC3CB', brzeg: ['#7A5245', .7, .5], w: [ZAKR[0][0] + 26, ZAKR[0][1] + 15] }], ['przewod-slimakowy', 'ciecz', cz.map(q => q.ps), { w: [ZAKR[0][0] + 45, ZAKR[0][1] - 8], kol: '#B9A9CC' }], ['wiezadlo-spiralne-slimaka', 'laczna', cz.map(q => q.wi), { w: [ZAKR[0][0] + 54, ZAKR[0][1]] }],
    ['blaszka-spiralna-kostna', 'kosc', cz.map(q => q.bl), { w: [ZAKR[2][0] + 9, ZAKR[2][1]] }], ['narzad-spiralny', 'zwoj', cz.map(q => q.ns), { w: [ZAKR[0][0] + 36, ZAKR[0][1] - 1], kol: '#C48A86' }], ['zwoj-spiralny', 'zwoj', cz.map(q => elipsa(q.zw[0], q.zw[1], 4.2 * q.s, 5.4 * q.s)), { w: [ZAKR[1][0] + 3, ZAKR[1][1]] }], ['kanal-spiralny-wrzecionka', 0, cz.map(q => elipsa(q.zw[0], q.zw[1], 5.6 * q.s, 7 * q.s)), { w: [ZAKR[0][0] - 3, ZAKR[0][1] + 4] }],
    ['szpara-osklepka', 'ciecz', [[-10, -22], [0, -30], [12, -24], [10, -16], [0, -18]], { w: [0, -24] }], ['osklepek-slimaka', 0, [[-34, -40], [0, -53], [34, -42], [20, -30], [-18, -30]], { w: [18, -42] }], ['czesc-slimakowa-nerwu-przedsionkowo-slimakowego', 0, pas([[0, 150], [0, 110]], 28), { w: [0, 132] }], ['podstawa-slimaka', 0, pas([[-54, 103], [54, 105]], 8), { w: [-46, 101] }], ['pasmo-spiralne-dziurkowate', 0, elipsa(0, 100, 17, 5), { w: [8, 101] }],
    ['zakret-podstawny-slimaka', 0, [elipsa(43, 62, 34, 28), elipsa(-37, 58, 31, 26)], { w: [74, 72] }], ['zakret-srodkowy-slimaka', 0, [elipsa(36, 24, 27, 22), elipsa(-30, 18, 24, 20)], { w: [-48, 24] }], ['zakret-szczytowy-slimaka', 0, elipsa(26, -10, 21, 17), { w: [40, -8] }],
  ],
  wierzch: [...cz.flatMap(q => [['pasma', q.re, { szer: 1.4 * q.s, ile: 2, sila: .9, kol: '#EFE6E6', cale: 1 }], ['laczna', pas(q.pp, 2 * q.s), { kol: '#E8DCE4' }], ['pasma', q.pod, { szer: 2 * q.s, ile: 3, sila: .9, kol: '#E9DDC8', cale: 1 }], ['pasma', q.nr, { szer: 3.4 * q.s, ile: 5, sila: .9, kol: '#F4E8D2' }]]), ['pasma', [[0, 110], [2, 70], [2, 20], [0, -4]], { szer: [22, 16, 9, 4], ile: 16, sila: .6 }]],
});

// ten sam przekrój położony na boku (oś pozioma, szczyt w prawo) – stojący za bardzo przypominał pień z oknami
const P = ([x, y]) => [-y, x];
const obroc = k => (!k || typeof k !== 'object' ? k : k.d ? { ...k, tr: 'rotate(90)' + (k.tr ? ' ' + k.tr : ''), s: k.s && P(k.s), os: k.os && k.os.map(P), g: k.g && [-k.g[3], k.g[0], -k.g[1], k.g[2]] }
  : k.e ? { e: [-k.e[1], k.e[0], k.e[3], k.e[2], k.e[4]] } : typeof k[0]?.[0] === 'number' ? k.map(P) : k.map(obroc));
const warstwa = ([t, k, o]) => [t, obroc(k), o];
export const bokiem = {
  ...stojacy, id: 'slimak-os-bokiem', tlo: stojacy.tlo.map(warstwa), wierzch: stojacy.wierzch.map(warstwa),
  pola: stojacy.pola.map(q => ({ ...q, k: obroc(q.k), kilka: obroc(q.kilka), w: q.w && P(q.w) })),
};
export default stojacy;
