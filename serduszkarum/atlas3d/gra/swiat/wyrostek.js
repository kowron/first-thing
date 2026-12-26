// Wyrostek robaczkowy: wąski, kręty ślepy zaułek; grudki chłonne wypychają błonę śluzową z każdej strony, między nimi krótkie, rzadkie krypty.
import * as THREE from 'three'; import { szum, cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { barwa } from '../silnik/tkanka.js'; import { kr } from './ciag.js'; import { mieszaj, ujscia } from './jelito-tkanka.js'; import { materialGrube } from './okreznica.js';
const { cos, sin, exp, abs, hypot, max, pow, min, floor, sqrt, PI } = Math, C = { dno: barwa('#a83e55'), bok: barwa('#e8887f'), gora: barwa('#ffc4b2'), gr: barwa('#ffe0d0'), li: barwa('#cfa6dc') };
// grudki: pierścienie po 5, przesunięte o pół oczka
const G = (() => { const r = ziarno(71), a = []; let s = 5, j = 0; while (s < 84) { for (let i = 0; i < 5; i++) a.push({ s: s + (r() - .5) * .7, th: ((i + (j % 2) * .5) / 5) * TAU + (r() - .5) * .25, r: .98 + r() * .24, h: .50 + r() * .20 }); s += 2.1; j++ } return a })(), I = (() => { const o = []; let j = 0; for (let s = 0; s < 100; s++) { while (j < G.length && G[j].s < s - 2.4) j++; o.push(j) } return o })();
const gr = (s, th, w) => { let d = 9; for (let i = I[max(0, floor(s))]; i < G.length && G[i].s < s + 2.4; i++) d = min(d, hypot(s - G[i].s, kr(th, G[i].th) * w.r) / G[i].r); return d };
export default {
  id: 'wyrostek', n: 'Wyrostek robaczkowy', miara: u => lerp(4.2, 3.5, gl(0, .06, u)), gest: .16, ln: 120, margines: .36, grudki: gr,
  nastroj: { uMgla: '#ac4a5a', uGlow: '#ffc89c', uGest: .048, uNieboG: '#ffd6cc', uNieboD: '#701e48', uKolKlucz: '#fff0e4', uKolLat: '#ffdcb8', uWodaK: '#e8c88a' },
  przekroj: (s, th, w) => 1 + .07 * cos(2 * th + s / 9),
  relief(s, th, w) { const d = gr(s, th, w), p = gl(1, 4, s); return p * (d < 1 ? .62 * pow(1 - d * d, .8) : -.10 * gl(1, 1.4, d)) + .05 * szum(s * 1.6, th / TAU * 14, 14) },
  barwa(s, th, i, k, m, w) { const g = cl(.45 - i.zag * 1.2), d = gr(s, th, w); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); const t = gl(1.02, .35, d) * gl(1, 4, s); mieszaj(k, k, C.gr, t * .55); mieszaj(k, k, C.li, gl(.6, .1, d) * .42 * gl(1, 4, s)); m[3] = 0; m[2] = cl(.5 + g * .5) },
  material: o => materialGrube(o, { tresc: 'alb*=.95;' }), rozsiew: [ujscia(6, (s, th, w) => gl(.75, 1.05, gr(s, th, w)), { typ: 'ujscie-w', min: .10, max: .15, barwa: '#9c3450' })],
  karty: [{ karta: 'k-d-wyrostek', mm: 9, th: .5 }, { karta: 'k-d-wyrostek-rakowiak', mm: 44, th: -.5 }], wejscia: [{ id: 'z-wyrostka', n: 'powrót do jelita ślepego', mm: 2.2, th: 0, rura: 'grube', przycisk: 'Wróć do jelita ślepego', zasieg: 2.6 }, { id: 'krypta-w', n: 'krypta wyrostka między grudkami', mm: 45.4, th: .12, cel: 'sciana-wyrostka', przycisk: 'Wejdź do krypty między grudkami', zasieg: 2.8 }], zapis: [{ mm: 6, th: 0 }], przystanki: [],
};
