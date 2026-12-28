// Rdzeń przedłużony przez jądra oliwki. Własny rysunek; do porównania ryc. 104 (t. IV, s. 153).
import { symetria, elipsa } from '../rdzen/klocki.js';
/** pofałdowany worek jądra oliwki, otwarty wnęką ku środkowi; s – strona */
const worek = s => { const P = [], n = 46, X = (a, R) => [s * (82 + Math.cos(a) * R * 1.05), 31 + Math.sin(a) * R * .86], f = i => -2.62 + i / n * 5.1; for (let i = 0; i <= n; i++) { const a = f(i); P.push(X(a, 27 + 3.6 * Math.sin(a * 7.5))); } for (let i = n; i >= 0; i--) { const a = f(i); P.push(X(a, 20.5 + 3.6 * Math.sin(a * 7.5))); } return P; };
export default {
  nazwa: 'Rdzeń przedłużony', poziom: 'przez jądra oliwki', la: 'medulla oblongata', str: '152–158',
  obrys: symetria([[0, -62], [14, -82], [44, -98], [72, -92], [104, -76], [122, -44], [118, -8], [128, 24], [122, 58], [92, 78], [66, 96], [34, 104], [8, 96], [0, 58]]),
  pola: [
    { cel: 'jadro-nerwu-podjezykowego', n: 'jądro n. podjęzykowego', b: 'ru', k: elipsa(14, -56, 8, 10) },
    { cel: 'jadro-grzbietowe-nerwu-blednego', n: 'jądro grzbietowe n. błędnego', b: 'pw', k: elipsa(33, -66, 8, 7) },
    { cel: 'jadro-pasma-samotnego', n: 'jądro pasma samotnego', b: 'cz', k: elipsa(52, -62, 8, 8) },
    { cel: 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', n: 'jądro pasma rdzeniowego n. V', b: 'cz', k: elipsa(88, -36, 11, 18, -14) },
    { cel: 'jadro-dwuznaczne', n: 'jądro dwuznaczne', b: 'ru', k: elipsa(62, -10, 5, 6) },
    { cel: 'wstega-przysrodkowa', n: 'wstęga przyśrodkowa', b: 'cz', k: [[3, -34], [15, -34], [18, 10], [16, 50], [4, 52]] },
    { cel: 'jadro-oliwki', n: 'jądro oliwki', b: 'sz', k: worek, gladkosc: .9, w: [100, 14] },
    { cel: 'piramida-rdzenia-przedluzonego', n: 'piramida', bezNazwy: 1, b: 'odn', k: [[8, 64], [30, 60], [58, 74], [54, 90], [32, 98], [10, 92]] },
    { cel: 'konar-dolny-mozdzku', n: 'konar dolny móżdżku', b: 'wl', k: [[92, -72], [108, -58], [112, -34], [104, -22], [100, -48]] },
  ],
  drogi: { 'piramida-rdzenia-przedluzonego': { n: 'piramida', k: [[10, 67], [30, 64], [54, 75], [50, 87], [32, 94], [12, 89]], os: [32, 80], w: [34, 80] } },
};
