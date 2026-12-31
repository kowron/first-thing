// Dwie krańcowe odmiany kory heterotypowej jako wąskie słupy: bezziarnista (piramidy zamiast warstw ziarnistych) i ziarnista (same ziarna).
// Różnice porównane z opisem w podręczniku (t. IV, s. 348); rysunek komórek jak na podkładzie sześciu warstw, ryciny nie przerysowywano.
import { elipsa, podklad } from '../rdzen/klocki.js';

const P = (y0, y1) => [[-48, y0], [48, y0], [48, y1], [-48, y1]];
const pir = (x, y, s) => [[x, y - 6 * s], [x + 1.6 * s, y - 1.6 * s], [x + 4 * s, y + 4 * s], [x, y + 3.2 * s], [x - 4 * s, y + 4 * s], [x - 1.6 * s, y - 1.6 * s]];

export default ziarnista => {
  let z = ziarnista ? 5 : 23;
  const los = () => (z = (z * 16807) % 2147483647) / 2147483647;
  const siej = (n, y0, y1, d) => { const L = []; for (let i = 0; i < n * 30 && L.length < n; i++) { const x = -43 + los() * 86, y = y0 + los() * (y1 - y0); if (L.every(q => Math.hypot(q[0] - x, q[1] - y) > d)) L.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]); } return L; };
  const ziarna = ziarnista ? [...siej(90, 30, 100, 5), ...siej(80, 104, 176, 5), ...siej(20, 184, 214, 8)] : [];
  const piramidy = ziarnista ? siej(5, 140, 172, 18).map(([x, y]) => pir(x, y, .8)) : [...siej(34, 34, 112, 10).map(([x, y]) => pir(x, y, .7 + (y - 30) / 200)), ...siej(9, 116, 134, 10).map(([x, y]) => pir(x, y, 1)), ...siej(7, 146, 176, 18).map(([x, y]) => pir(x, y, 1.9))];
  const wrz = siej(ziarnista ? 6 : 14, 188, 216, 11);
  return podklad({
    id: ziarnista ? 'kora-ziarnista' : 'kora-bezziarnista', nazwa: ziarnista ? 'Kora ziarnista' : 'Kora bezziarnista', poziom: 'pod mikroskopem', la: ziarnista ? 'cortex granularis' : 'cortex agranularis', str: '348', bezOdbicia: 1,
    pole: [-48, -10, 48, 246], malarz: { okno: 5, naczynka: 0 },
    pola: [
      [0, 'plyn', P(-24, -2), { gladkosc: 0 }], [0, 'miekka', P(-4, 1), { gladkosc: 0 }],
      [0, 'm-splotowate', P(0, 220), { gladkosc: 0, brzeg: null, kol: ziarnista ? '#E4C8CC' : '#EAD3D0' }],
      [ziarnista ? 'kora-ziarnista' : 'kora-bezziarnista', 0, P(2, 220), { gladkosc: 0, w: [0, 120] }],
      [0, 'm-wlokniste', P(220, 262), { gladkosc: 0, brzeg: null, wl: 90, kol: '#EFDFD6', drugi: '#F7EEE6' }],
      ...(ziarna.length ? [[0, 'm-geste', ziarna.map(([x, y]) => elipsa(x, y, 1.8, 2)), { kol: '#8D668C', brzeg: null, miekko: .3 }]] : []),
      [0, 'm-komorka', piramidy, { kol: '#A8788C', jadro: '#5D3F63', peczki: .7, brzeg: ['#74465A', .5, .4], miekko: .3, wys: .5 }],
      [0, 'm-komorka', wrz.map(([x, y]) => elipsa(x, y, 1.9, 4.6, los() * 60 - 30)), { kol: '#A17A92', peczki: .4, miekko: .3, brzeg: null }],
      [0, 'm-komorka', siej(3, 8, 22, 24).map(([x, y]) => elipsa(x, y, 4, 1.7)), { kol: '#A17A92', peczki: .4, miekko: .3, brzeg: null }],
    ],
  });
};
