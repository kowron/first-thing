// Błędnik błoniasty w kostnym, widok z boku, schematycznie (przód po lewej). Własny rysunek; części i ich połączenia porównane z opisem
// w podręczniku (t. V, s. 452–456); ryciny nie przerysowywano.
import { podklad, elipsa, pas } from '../rdzen/klocki.js';

const gl = (p, n = 8) => p.slice(0, -1).flatMap((_, i) => { const [a, b, c, d] = [p[i - 1] || p[i], p[i], p[i + 1], p[i + 2] || p[i + 1]]; return [...Array(n)].map((__, j) => { const t = j / n, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3); return [f(0), f(1)]; }); }).concat([p.at(-1)]);
/** przesunięcie łuku od jego środka – przewód leży w kanale mimośrodowo, przy obwodzie wypukłym */
const od = (p, [cx, cy], d) => p.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1; return [x + d * (x - cx) / l, y + d * (y - cy) / l]; });
const PRZEDNI = gl([[-2, -24], [-8, -56], [8, -88], [34, -96], [50, -78], [50, -52], [46, -40]]);
const TYLNY = gl([[46, -40], [62, -62], [90, -68], [108, -46], [108, -14], [88, 12], [60, 22]]);
const BOCZNY = gl([[8, -14], [30, -30], [64, -32], [88, -20], [84, -6], [60, -2], [36, -2]]);
const WSPOLNA = gl([[46, -40], [40, -26], [32, -12]]);
const SLIMAK = [...Array(71)].map((_, i) => { const t = i / 70 * 4.9 * Math.PI, r = 37 - 31 * i / 70; return [-78 + r * Math.cos(t), 38 + r * Math.sin(t)]; });
const DUCT = '#A9799F', KOSC = '#EDE2CC', PLYN = '#CFDCDD';
const kanal = (p, s, kosc, plyn) => [[0, 'kosc', pas(p, kosc), { kol: KOSC, brzeg: null, miekko: .6 }], [0, 'plyn', pas(p, plyn), { kol: PLYN, brzeg: null, miekko: .5 }]];
const przewod = (cel, p, g, w, o = {}) => [cel, 'm-nablonek', pas(p, g), { kol: DUCT, miekko: .4, w, ...o }];
const pl = [-4, -26], ba = (cel, x, y, obr, w) => [cel, 'm-nablonek', elipsa(x, y, 9.5, 7.5, obr), { kol: DUCT, w: w || [x, y] }];

export default podklad({
  id: 'blednik-bloniasty', nazwa: 'Błędnik błoniasty', poziom: 'widok z boku, schematycznie', la: 'labyrinthus membranaceus', str: '452–456', bezOdbicia: 1, pole: [-126, -108, 122, 88], malarz: { okno: 4, naczynka: 0 },
  pola: [
    // błędnik kostny: kanały, przedsionek i ślimak, wypełnione przychłonką
    ...kanal(PRZEDNI, 1, 15, 11.5), ...kanal(TYLNY, 1, 15, 11.5), ...kanal(BOCZNY, 1, 14, 10.5), ...kanal(WSPOLNA, 1, 15, 11),
    ['blednik-kostny', 'kosc', elipsa(4, 2, 46, 36, -12), { kol: KOSC, w: [-12, -30] }], ...kanal(SLIMAK.slice(0, 36), 1, 17, 13.5), ...kanal(SLIMAK.slice(34), 1, 13, 10),
    ['przedsionek', 'plyn', elipsa(4, 2, 40, 30, -12), { kol: PLYN, w: [-24, -14] }], ['przychlonka', 0, elipsa(14, 24, 14, 6, -10), { w: [20, 25] }],
    [0, 'kosc', pas([[2, 16], [24, 34], [52, 54], [78, 66]], [8, 7, 7, 9]), { kol: KOSC, brzeg: null }], [0, 'opona', elipsa(86, 68, 25, 15, 18), { brzeg: null }],
    // przewody błoniaste
    przewod('przewod-polkolisty-przedni', od(PRZEDNI, [22, -56], 2.2), 5, [8, -89]), przewod('przewod-polkolisty-tylny', od(TYLNY, [74, -24], 2.2), 5, [108, -34]),
    przewod('przewod-polkolisty-boczny', od(BOCZNY, [54, -16], 1.8), 4.6, [70, -31]), przewod('odnoga-bloniasta-wspolna', WSPOLNA, 6.6, [42, -28]),
    przewod('odnoga-bloniasta-pojedyncza', gl([[60, -2], [46, -2], [34, -3]]), 6.4, [50, -2]),
    ['lagiewka', 'm-nablonek', elipsa(14, -12, 27, 13, 14), { kol: DUCT, w: [20, -14] }],
    ['zachylek-gorny-lagiewki', 'm-nablonek', elipsa(-4, -19, 10, 8, 20), { kol: '#B488AA', brzeg: null, w: [-8, -20] }], ['zatoka-tylna-lagiewki', 'm-nablonek', elipsa(34, -5, 9, 6.5, 14), { kol: '#B488AA', brzeg: null, w: [37, -6] }],
    ba('banka-bloniasta', -4, -30, 70), ba(0, 6, -16, 30), ba(0, 54, 21, -20),
    ['woreczek', 'm-nablonek', elipsa(-20, 18, 13, 16, -18), { kol: DUCT, w: [-20, 14] }],
    ['plamka-lagiewki', 'm-geste', pas([[4, -5], [16, -2], [28, -2]], [2.5, 3.6, 2.5]), { kol: '#5E3B62', brzeg: null, w: [14, -3] }], ['plamka-woreczka', 'm-geste', pas([[-28, 12], [-30, 20], [-26, 27]], [2.5, 3.6, 2.5]), { kol: '#5E3B62', brzeg: null, w: [-29, 21] }],
    ['grzebien-bankowy', 'm-geste', elipsa(-7, -31, 3, 5.4, -20), { kol: '#5E3B62', brzeg: null, w: [-7, -32] }], [0, 'm-geste', elipsa(56, 23, 3, 5, 60), { kol: '#5E3B62', brzeg: null }], [0, 'm-geste', elipsa(8, -16, 2.6, 4.6, -60), { kol: '#5E3B62', brzeg: null }],
    przewod('przewod-lagiewkowo-woreczkowy', gl([[10, -1], [8, 8], [2, 15]]), 3.4, [8, 8], { cienkie: 1 }),
    przewod('przewod-srodchlonki', gl([[-10, 14], [2, 17], [24, 34], [52, 54], [76, 65]]), 4, [38, 44]),
    ['worek-srodchlonki', 'm-nablonek', elipsa(88, 69, 17, 9, 20), { kol: DUCT, w: [90, 70] }],
    przewod('przewod-laczacy', gl([[-26, 30], [-32, 38], [-42, 41]]), 3.4, [-31, 37], { cienkie: 1 }),
    przewod('przewod-slimakowy', SLIMAK.slice(1), [6, 4.4], [-78, 7]),
    ['katnica-przedsionkowa', 'm-nablonek', elipsa(-40.5, 34, 6, 8.5, 10), { kol: DUCT, w: [-40, 31] }], ['katnica-osklepkowa', 'm-nablonek', elipsa(...SLIMAK.at(-1), 5, 5), { kol: DUCT, w: SLIMAK.at(-1).map(Math.round) }],
    ['wiezadla-blednika', 0, elipsa(30, -92, 7, 8), { w: [32, -95] }],
  ],
  // beleczki zawieszające przewody w kanałach
  wierzch: [[[PRZEDNI, 12], [PRZEDNI, 20], [PRZEDNI, 28], [PRZEDNI, 34], [TYLNY, 14], [TYLNY, 22], [TYLNY, 30], [BOCZNY, 12], [BOCZNY, 22]]].flat().map(([p, i]) => { const [x, y] = p[i], [a, b] = p[i + 2], l = Math.hypot(a - x, b - y) || 1, nx = -(b - y) / l, ny = (a - x) / l; return ['pasma', [[x - nx * 5.6, y - ny * 5.6], [x + nx * 5.6, y + ny * 5.6]], { szer: 2.2, ile: 2, sila: .55, kol: '#B9A89C' }]; }),
  drogi: {},
});
