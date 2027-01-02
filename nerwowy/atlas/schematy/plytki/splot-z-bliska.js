// Fragment splotu naczyniówkowego w powiększeniu: kosmki z rdzeniem opony miękkiej i naczyniami włosowatymi, pokryte nabłonkiem.
// Kosmkowata, palczasto rozgałęziona postać porównana z opisem w podręczniku (t. IV, s. 271, 335); układ warstw kosmka z wiedzy ogólnej, ryciny nie przerysowywano.
import { podklad, elipsa } from '../rdzen/klocki.js';

// kosmek: zarys falisty wokół linii łamanej (grubość r), ten sam ruch dla nabłonka i rdzenia
const fala = (os, r, f) => {
  const g = [], d = [];
  os.forEach(([x, y], i) => {
    const [ax, ay] = os[Math.max(0, i - 1)], [bx, by] = os[Math.min(os.length - 1, i + 1)], L = Math.hypot(bx - ax, by - ay) || 1, nx = -(by - ay) / L, ny = (bx - ax) / L;
    const k = r * (i === os.length - 1 ? .8 : 1) * (1 + f * Math.sin(i * 2.3 + x));
    g.push([x + nx * k, y + ny * k]); d.unshift([x - nx * k, y - ny * k]);
  });
  const [x, y] = os.at(-1), [px, py] = os.at(-2), L = Math.hypot(x - px, y - py) || 1;
  return [...g, [x + (x - px) / L * r, y + (y - py) / L * r], ...d];
};
const OSIE = [
  [[0, 44], [-2, 30], [-10, 20], [-20, 14], [-30, 16], [-39, 10]], [[-10, 20], [-12, 6], [-22, -4], [-24, -16], [-34, -24]], [[-12, 6], [-4, -6], [-8, -20], [-2, -30], [-8, -41]],
  [[-2, 30], [8, 18], [8, 2], [16, -8], [12, -22], [20, -36]], [[8, 18], [22, 12], [28, 0], [40, -4]], [[16, -8], [28, -18], [36, -30]], [[22, 12], [32, 24], [42, 22]], [[-2, 30], [-16, 32], [-28, 36]],
];

export default podklad({
  id: 'splot-z-bliska', nazwa: 'Splot w powiększeniu', poziom: 'kosmki splotu', la: 'plexus choroideus', str: '271, 335', bezOdbicia: 1,
  pole: [-52, -52, 52, 48], malarz: { okno: 3, naczynka: 0 },
  pola: [
    [0, 'jama', elipsa(0, -4, 50, 46)],
    ...OSIE.map((o, i) => [i === 1 ? 'blaszka-naczyniowkowo-nablonkowa' : 0, 'sluz', fala(o, 6.6, .16), { w: [-27, -17], brzeg: ['#7a443c', .9, .55] }]),
    ...OSIE.map((o, i) => [i === 0 ? 'opona-miekka-mozgowia' : 0, 'opona', fala(o, 3.1, .2), { w: [-3, 36] }]),
    ...OSIE.flatMap((o, i) => o.slice(1).map(([x, y], j) => [0, (i + j) % 3 ? 'tet' : 'zyl', elipsa(x + ((j % 2) ? 1 : -1), y, 1.7, 1.5)])),
    [0, 'zyl', elipsa(1, 40, 4.5, 4)], [0, 'tet', elipsa(-4, 32, 2.6, 2.4)],
  ],
});
