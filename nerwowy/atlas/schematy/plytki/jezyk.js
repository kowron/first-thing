// Język od góry: brodawki okolone przed bruzdą graniczną, bruzda pośrodkowa, otwór ślepy domalowane na bryle naszego języka. Rozmieszczenie brodawek z wiedzy ogólnej (rzeźbę języka opisuje tom, którego tu nie ma).
import { elipsa, podklad, symetria } from '../rdzen/klocki.js';
import W from './wolumen/jezyk-gora.js';
const V = [[0, -19], [-9, -22.5], [9, -22.5], [-18, -26.5], [18, -26.5], [-27, -31.5], [27, -31.5], [-35, -37], [35, -37]], G = []; for (let y = -10; y < 74; y += 9) for (let x = -44; x <= 44; x += 11) { const a = x + Math.sin(y * 3.1 + x) * 3, b = y + Math.cos(x * 2.3 + y) * 3; if ((a / 49) ** 2 + ((b - 5) / 76) ** 2 < .82) G.push(elipsa(Math.round(a), Math.round(b), 1.1, 1.1)); }
export default podklad({
  ...W, id: 'jezyk', zdjecie: { ...W.zdjecie, z: W.id }, nazwa: 'Język', poziom: 'od góry', la: 'lingua', str: 't. V, s. 210, 226, 375–376',
  pola: [['brodawki-okolone', 'sluz', V.map(([x, y]) => elipsa(x, y, 3.6, 3.2)), { w: [27, -31.5], kol: '#C97A70', wys: 1.6, brzeg: ['#7C332E', .9, .75] }], ['brodawki-grzybowate', 'sluz', G, { w: [22, 44], kol: '#C2564E', wys: .8, brzeg: null, miekko: .8 }], ['brodawki-nitkowate', 0, symetria([[0, -8], [30, -14], [40, 10], [32, 50], [0, 64]]), { w: [-20, 20] }], ['brodawki-lisciaste', 0, [elipsa(-50, -14, 4, 12), elipsa(50, -14, 4, 12)], { w: [50, -14] }]],
  wierzch: [['pasma', [[0, -10], [.5, 20], [0, 70]], { szer: 1.4, ile: 2, sila: .55, kol: '#8A3F3A', cien: '#8A3F3A' }], ['pasma', [[-42, -46], [-22, -33], [0, -24], [22, -33], [42, -46]], { szer: 1.6, ile: 2, sila: .6, kol: '#7C332E', cien: '#7C332E' }], ['jama', elipsa(0, -26, 1.6, 1.4)]],
});
