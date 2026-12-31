// Ciało kolankowate boczne w przekroju czołowym: sześć warstw istoty szarej rozdzielonych istotą białą. Warstwy 1 i 2 leżą u dołu, z dużymi komórkami; cztery następne układają się nad nimi łukami. Bok po prawej.
// Własny rysunek; liczba, położenie i numery warstw, ich oko, jądro dodatkowe i warstwa niepewna sprawdzone z opisem (t. IV, s. 280–281). Kształt ogólny z wiedzy ogólnej.
import { pas, podklad } from '../rdzen/klocki.js';
import { miedzy, r1 } from '../rdzen/komorki.js';
const DOL = [[-94, 58], [-66, 46], [-26, 34], [22, 33], [62, 44], [98, 60]], GORA = [[-94, 58], [-104, 26], [-88, -16], [-50, -48], [0, -60], [50, -48], [90, -14], [106, 28], [98, 60]], M = miedzy(DOL, GORA);
const warstwa = (a, b, zap = .05) => { const d = [], g = []; for (let i = 0; i <= 46; i++) { const t = i / 46, s = M.dl * (zap + (1 - 2 * zap) * t), k = Math.sin(Math.min(1, t * 7, (1 - t) * 7) * Math.PI / 2), sr = (a + b) / 2, f = .012 * Math.sin(t * 19 + a * 30); d.push(M.f(s, sr + (a - sr) * k + f)); g.push(M.f(s, sr + (b - sr) * k + f * .6)); } return [...d, ...g.reverse()]; };
const W = [[1, .02, .135], [2, .175, .285], [3, .335, .455], [4, .50, .625], [5, .67, .79], [6, .835, .985]], PRZECIW = [1, 4, 6], O = { gladkosc: 0, miekko: .9, brzeg: ['#8E6355', .5, .35] };
const F = { kol: '#FFF8EC', cien: '#AF9079', grub: .5 };
export default podklad({
  id: 'cialo-kolankowate-boczne', nazwa: 'Ciało kolankowate boczne', poziom: 'przekrój czołowy', la: 'corpus geniculatum laterale', str: '280–281', bezOdbicia: 1, pole: [-160, -122, 160, 116], malarz: { okno: 6 },
  znaki: W.map(([n, a, b]) => { const [x, y] = M.f(M.dl * .5, (a + b) / 2); return [x, y, String(n)]; }),
  tlo: [['bi', [[-190, -150], [190, -150], [190, 150], [-190, 150]], { gladkosc: 0, wl: { linie: [[[-160, 96], [-60, 70], [40, 66], [160, 92]], [[-110, 40], [-90, -30], [0, -74], [92, -28], [114, 44]], [[60, -120], [120, -60], [170, 0]]] } }], ['sz2', [[-190, 6], [-150, -8], [-122, 14], [-116, 50], [-132, 84], [-190, 92]], { neurony: 1 }]],
  pola: [
    ['promienistosc-wzrokowa', 0, [[40, -122], [160, -122], [160, 40], [122, 30], [112, -14], [84, -50], [40, -68]], { w: [128, -72] }], ['korzen-boczny-pasma-wzrokowego', 0, [[-96, 66], [-26, 42], [22, 41], [98, 68], [120, 100], [60, 116], [-70, 116], [-120, 96]], { w: [40, 86] }],
    ['warstwa-niepewna', 'sz2', pas([[44, -80], [84, -60], [112, -26], [124, 14], [122, 44]], [7, 6, 5, 4.4, 3]), { w: [116, -14], neurony: 1 }], ['jadro-dodatkowe-ciala-kolankowatego-bocznego', 'sz2', [[-52, -78], [-30, -94], [8, -100], [42, -90], [54, -76], [34, -76], [4, -82], [-28, -74]], { w: [-12, -90], neurony: 1.6 }],
    ['cialo-kolankowate-boczne', 0, M.obrys, { gladkosc: 0, w: [-99, 30] }], ['jadro-glowne-ciala-kolankowatego-bocznego', 0, M.obrys, { gladkosc: 0, w: [M.f(M.dl * .8, .56)[0], M.f(M.dl * .8, .56)[1]] }],
    ...W.map(([n, a, b]) => [0, 'sz', warstwa(a, b, [0, .10, .13, .15, .13, .105, .08][n]), { ...O, kol: PRZECIW.includes(n) ? '#B28277' : '#C8AC8C', neurony: n < 3 ? 2.4 : 3.4, neuron: n < 3 ? 1.35 : .62, neuron_barwa: '#5E3A36' }]),
  ],
  wierzch: [
    ...[-60, -30, 0, 30, 60].map((x, i) => ['pasma', [[x * 1.6 + 6, 122], [x * 1.3, 92], [x * 1.05, 62], [x, 44]], { szer: [22, 18, 16, 14], ile: 9, sila: .5, ...F }]), ...[[30, -66], [60, -46], [88, -18]].map(([x, y], i) => ['pasma', [[x, y], [x + 26, y - 22], [x + 58, y - 34 + i * 10], [x + 100, y - 30 + i * 22]], { szer: [10, 16, 22, 28], ile: 10, sila: .5, ...F }]),
    ...[-62, -34, -6, 22, 50].map(x => ['pasma', [M.f(M.dl * (.5 + x / 170), .0), M.f(M.dl * (.5 + x / 176), .4), M.f(M.dl * (.5 + x / 182), .99)], { szer: [2, 3, 3], ile: 2, sila: .42, ...F, grub: .38 }]),
  ],
});
