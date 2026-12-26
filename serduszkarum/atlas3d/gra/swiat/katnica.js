// Jelito ślepe (kątnica): przestronny ślepy worek pod zastawką, szerokie wypuklenia, u dołu wąskie ujście wyrostka.
import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa } from '../silnik/tkanka.js'; import { kr } from './ciag.js'; import { mieszaj } from './jelito-tkanka.js'; import { ujscia } from './jelito-tkanka.js'; import { reliefGrube, barwaGrube, materialGrube } from './okreznica.js'; import { wargi, barwaWarg, zWargami } from './zastawka.js';
const { exp, hypot, cos, abs } = Math, WY = barwa('#ffc3b4'), CI = barwa('#a23a54');
export default {
  id: 'katnica', n: 'Jelito ślepe', miara: u => 5.6, gest: (a, b, w) => a < w.zastawka.s + 13 && b > w.zastawka.s - 13 ? .115 : .19, ln: 192, margines: .42, szew: 1.5,
  nastroj: { uMgla: '#c4685e', uGlow: '#ffd2a2', uGest: .025, uNieboG: '#ffdccf', uNieboD: '#8c2c4c', uKolKlucz: '#fff5e6', uKolLat: '#ffe0b8', uWodaK: '#e8c88a' },
  relief(s, th, w) { let h = reliefGrube(s, th, w, 6.4, 3.4); const y = w.wyrostek; if (y) { const d = hypot(s - y.s, kr(th, y.th) * w.r); h = h * gl(4, 11, d) + 1.7 * exp(-(((d - 3.9) / 1.2) ** 2)) * (1 + .22 * cos(kr(th, y.th) * w.r > 0 ? 1 : -1)) - 1.2 * gl(3.0, 1.6, d) } return wargi(s, th, w, h) },
  barwa(s, th, i, k, m, w) { barwaGrube(s, th, i, k, m, w); const y = w.wyrostek; if (y) { const d = hypot(s - y.s, kr(th, y.th) * w.r); mieszaj(k, k, WY, gl(6.5, 4, d) * .6); mieszaj(k, k, CI, gl(3.4, 2.1, d) * .7); m[3] *= gl(4, 8, d) } barwaWarg(s, th, k, m, w) },
  material: o => zWargami(materialGrube(o)), rozsiew: [ujscia(13, (s, th, w) => { const y = w.wyrostek, d = y ? hypot(s - y.s, kr(th, y.th) * w.r) : 9, z = w.zastawka, e = hypot((s - z.s), kr(th, z.th) * w.r * .6); return gl(3, 5, d) * gl(4, 8, e) })],
  karty: w => [{ karta: 'k-d-zastawka', s: w.zastawka.s - 9, th: .55 }, { karta: 'k-boch-d-zastawka', s: w.zastawka.s + 9, th: .62 }, { karta: 'k-boch-d-katnica', s: w.zastawka.s - 17, th: -.30 }, { karta: 'k-d-grube', s: w.zastawka.s + 2, th: -.62 }, { karta: 'k-d-sluzowka', s: w.zastawka.s - 27, th: -.9 }, { karta: 'k-boch-d-wyrostek', s: w.wyrostek.s + 7.5, th: w.wyrostek.th - .30 }],
  wejscia: w => [{ id: 'do-wyrostka', n: 'ujście wyrostka', s: w.wyrostek.s, th: w.wyrostek.th, rura: 'wyrostek', przycisk: 'Wciśnij się do wyrostka', zasieg: 2.7 }, { id: 'zastawka', n: 'zastawka krętniczo-kątnicza', s: w.zastawka.s, th: w.zastawka.th, zamkniete: 1, przycisk: 'Wróć przez zastawkę', zasieg: 2.2 }],
  zapis: [{ u: .86, th: 0 }], przystanki: [],
};
