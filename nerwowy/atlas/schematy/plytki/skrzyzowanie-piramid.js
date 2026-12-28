// Skrzyżowanie piramid – granica rdzenia przedłużonego i kręgowego. Własny rysunek; do porównania ryc. 80 i 100 (t. IV, s. 105, 148).
import { symetria, elipsa } from '../rdzen/klocki.js';
/** pasma włókien, które przechodzą na drugą stronę; omawiana strona mocniejsza */
function krzyz(g, { el, strona, ton, blada }) {
  const moc = `url(#sch-d-${ton})`, [barwa, jasna] = { czucie: ['#2C6BC9', '#BAD2F4'] }[ton] || ['#C42B55', '#F0B9C7'];
  for (const z of [strona, -strona]) for (let i = 0; i < 6; i++) { const o = i * 5.2; for (const [w, c] of z === strona ? [[4.4, '#fff'], [3.3, barwa]] : [[4.4, '#fff'], [3.3, jasna]]) el('path', { d: `M${-z * (31 - o * .55)} ${80 - o * .5}C${-z * (16 - o * .3)} ${56 - o} ${z * (2 + o * .4)} ${40 - o * .8} ${z * (50 + o * .8)} ${14 - o * 1.05}`, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, g); }
  for (const z of [-1, 1]) el('ellipse', { cx: z * 22, cy: 76, rx: 15, ry: 10, ...(z === -strona ? { fill: moc, stroke: '#fff' } : { fill: blada, stroke: '#fff', opacity: .8 }) }, g);
}
export default {
  nazwa: 'Skrzyżowanie piramid', poziom: 'granica rdzenia przedłużonego i kręgowego', la: 'decussatio pyramidum', str: '105, 147–148',
  obrys: symetria([[0, -84], [10, -94], [44, -92], [80, -72], [102, -34], [106, 8], [92, 50], [62, 82], [28, 94], [6, 86], [0, 48]]),
  pola: [
    { cel: 'jadro-smukle', n: 'jądro smukłe', b: 'cz', k: [[8, -74], [20, -80], [24, -56], [18, -30], [10, -34]] },
    { cel: 'jadro-klinowate', n: 'jądro klinowate', b: 'cz', k: [[36, -76], [50, -68], [44, -42], [30, -26], [30, -48]] },
    { cel: 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', n: 'jądro pasma rdzeniowego n. V', b: 'cz', k: elipsa(80, -28, 14, 12, 18) },
    { cel: 'istota-szara-srodkowa-rdzenia-przedluzonego', n: 'istota szara środkowa', b: 'sz2', srodek: 1, k: [[0, -28], [26, -24], [48, -12], [40, 2], [18, 2], [0, 6]] },
    { cel: 'kanal-srodkowy-rdzenia-przedluzonego', n: 'kanał środkowy', b: 'pl', srodek: 1, k: elipsa(0, -12, 3.4, 5) },
    { cel: 'rog-przedni-rdzenia-kregowego', n: 'róg przedni', b: 'sz', k: [[30, 14], [48, 12], [60, 26], [54, 46], [38, 50], [28, 32]] },
  ],
  drogi: { 'skrzyzowanie-piramid': { n: 'skrzyżowanie', rysuj: krzyz, os: [16, 68], w: [0, 40], podpis: 'dol' } },
};
