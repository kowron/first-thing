// Dwunastnica: gładka opuszka, dalej fałdy okrężne (półksiężyce), wszędzie las listkowatych kosmków; brodawka większa z porcjami żółci.
import * as THREE from 'three'; import { szum, cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { barwa, materialSciany, materialKosmkow, bryla_kosmka } from '../silnik/tkanka.js';
const { cos, exp, abs, hypot, min, max, floor, pow } = Math, C = { dno: barwa('#8f2c3d'), bok: barwa('#d9705f'), gora: barwa('#ffb592'), br: barwa('#ffb09a') }, mieszaj = (o, a, b, t) => { for (let i = 0; i < 3; i++) o[i] = lerp(a[i], b[i], t) };
const F = (() => { const r = ziarno(8), a = []; let s = 31; while (s < 400) { a.push({ s, th: r() * TAU, sz: 1.55 + r() * .75, h: 2.1 + r() * 1.2, sk: (r() - .5) * 2.6 }); s += 6.2 + r() * 3.4 } return a })();
const kr = (a, b) => { let d = a - b; return d - TAU * Math.round(d / TAU) };
export default {
  id: 'dwunastnica', n: 'Dwunastnica', miara: u => lerp(5.2, 6.2, gl(0, .2, u)), kafel: 'kosmki', gest: .27, ln: 144, margines: 1.02,
  nastroj: { uMgla: '#f6b088', uGlow: '#ffe09a', uGest: .034, uNieboG: '#ffd8bc', uNieboD: '#b0444c', uKolKlucz: '#fff3d6', uKolLat: '#ffd79a', uWodaK: '#d6b64a' },
  relief(s, th, w) { // fałdy okrężne: 1/2–2/3 obwodu, do kilku mm, od części zstępującej; opuszka gładka
    const x = s - w.s0, p = w.brodawka; let h = 0; for (const f of F) { const d = x - f.s; if (abs(d) > 6) continue; const a = kr(th, f.th), t = gl(f.sz, f.sz * .55, abs(a)); if (t) h = max(h, f.h * t * exp(-(((d - f.sk * cos(a * 1.3) - .5 * szum(th * 2, f.s)) / 1.05) ** 2)) * (1 + .12 * cos(th * 16 + f.s))) }
    if (p) { const a = kr(th, p.th) * w.r, d = s - p.s, q = hypot(d, a), wyc = gl(9, 5, q); h *= 1 - wyc; const kapt = 2.0 * exp(-(((d + 4.6 - a * a * .06) / .95) ** 2)) * gl(5.5, 2.5, abs(a)), wzg = 3.5 * exp(-pow(q / 2.75, 3.2)), podl = 1.5 * exp(-((a / 1.3) ** 2)) * gl(1, 4, d) * gl(17, 8, d); h = max(h, kapt, wzg, podl); h -= 1.5 * gl(.95, .2, q) }
    return h + .22 * szum(s / 3, th * 30 / TAU, 30) },
  barwa(s, th, i, k, m, w) { const g = cl(.4 - i.zag * 1.2); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); const p = w.brodawka; if (p) { const q = hypot(s - p.s, kr(th, p.th) * w.r); mieszaj(k, k, C.br, gl(4, 2.6, q) * .85); m[1] *= 1 - .8 * gl(.8, .2, q) } m[2] = cl(.35 + g * .5) },
  material: o => materialSciany({ ...o, kafel: 'kosmki', skala: .2, sila: 1.0, rowek: '#8e2438', tresc: `float bl=smoothstep(7.,19.,odl), gz=smoothstep(.05,.75,t.b); N=normalize(mix(normalize(vN),N,.25+.75*bl)); Nw=N; alb=mix(alb*mix(vec3(.42,.20,.26),vec3(.62,.34,.36),gz),mix(alb*vec3(.50,.26,.30),alb*1.12,gz),bl); alb*=.80+.42*r.r; ao*=mix(.62,mix(.40,1.05,gz),bl); mokro*=.35+.65*bl;` }),
  // kosmki 0,5–1 mm: ok. 1/3 wysokości maskotki – jak wysoka trawa, przez którą się biegnie
  rozsiew: [{ typ: 'kosmek', gestosc: 12.5, wys: [.44, .74], szer: [.17, .29], sektory: 7, lod: [[4.6, 1, () => bryla_kosmka(7, [0, .5, .78, .93], .5)], [9.5, .8, () => bryla_kosmka(5, [0, .62, .91], .52, .55)], [16, .5, () => bryla_kosmka(4, [0, .72], .6, .66)], [27, .28, () => bryla_kosmka(3, [0, .66], .7, .9)]], filtr: (s, th, w) => { const p = w.brodawka, q = p ? hypot(s - p.s, kr(th, p.th) * w.r) : 9; return gl(w.zwieracz + .5, w.zwieracz + 4, s) * (q < 3.1 ? 0 : 1) }, material: o => materialKosmkow({ ...o, dol: '#ac3442', gora: '#ffb096' }) }],
  karty: [{ karta: 'k-proba-opuszka', u: .10, th: -.3 }, { karta: 'k-proba-kosmki', u: .30, th: .3 }, { karta: 'k-proba-brodawka', brodawka: true }], wejscia: [],
};
