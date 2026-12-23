// Odbytnica: szeroka bańka z trzema poprzecznymi fałdami po przemian z lewej i prawej (środkowy, Kohlrauscha, największy); taśmy rozchodzą się w jednolitą warstwę.
import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa } from '../silnik/tkanka.js'; import { kr } from './ciag.js'; import { mieszaj, ujscia } from './jelito-tkanka.js'; import { materialGrube, wTasmie, reliefGrube } from './okreznica.js';
const { exp, abs, pow, sin, cos, max } = Math, C = { dno: barwa('#a83c55'), bok: barwa('#ea8b84'), gora: barwa('#ffc6b4') };
export default {
  id: 'odbytnica', n: 'Odbytnica', miara: u => lerp(5.5, 5.1, u), gest: .22, ln: 156, margines: .42, szew: 6,
  nastroj: { uMgla: '#f3ab9b', uGlow: '#ffe6c4', uGest: .030, uNieboG: '#ffdcd2', uNieboD: '#ac445e', uKolKlucz: '#fff2e4', uKolLat: '#ffdcb4', uWodaK: '#e8c88a' },
  relief(s, th, w) { let h = 0; const x = s - w.s0, zn = gl(26, 4, x); if (zn) h = reliefGrube(s, th, w, 3.2 * zn, 2.0 * zn) * zn; for (const f of w.poprzeczne || []) { const d = s - f.s - 2.2 * cos(kr(th, f.th)), a = abs(kr(th, f.th)); if (abs(d) < 8) h = max(h, f.h * gl(1.75, .85, a) * (.42 + .58 * gl(.2, 1.3, abs(kr(th, 0)))) * exp(-pow(abs(d) / 2.0, 2.4)) * (1 + .04 * sin(th * 11))) } return h + .75 * wTasmie(th) * gl(40, 12, x) + .55 * szum(s / 9, th / TAU * 9, 9) * gl(4, 20, x) + .10 * szum(s / 1.6, th / TAU * 60, 60) + 1.0 * gl(.80, 1, w.u) * (.5 + .5 * cos(8 * th)) },
  barwa(s, th, i, k, m, w) { const g = cl(.46 - i.zag * 1.05); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); m[3] = wTasmie(th) * gl(42, 8, s - w.s0) * .8; m[2] = cl(.5 + g * .5) },
  material: o => materialGrube(o), rozsiew: [ujscia(13, (s, th, w) => gl(w.s1 + 4, w.s1 - 6, s))],
  karty: [{ karta: 'k-boch-d-odbytnica', u: .05, th: .2 }, { karta: 'k-d-odbytnica', u: .36, th: -.3 }, { karta: 'k-boch-d-kohlrausch', u: .60, th: .3 }], wejscia: [], zapis: [{ u: .06, th: 0 }], przystanki: [.04],
};
