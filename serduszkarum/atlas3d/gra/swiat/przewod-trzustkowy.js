// (Nazwy: Junqueira mówi „międzypłacikowe, wewnątrzpłacikowe”; dawniej „-zrazikowe”.)
// Przewód trzustkowy: główny (mm atlasu, od ogona do bańki; perłoworóżowy, z przejrzystym zasadowym sokiem i jodełką dopływów) oraz – w skali 1 jednostka = 1 µm – przewód międzyzrazikowy i wewnątrzzrazikowy, które zwężają się ku wstawce. Bez przewodów prążkowanych (Junqueira s. 356).
import { mieszaj, materialPrzewodu, ileKom, barwa, szum, cl, gl, lerp, TAU, kr, MIARA, reliefKom, lejek, lejekT, kropleSoku } from './gruczol-tkanka.js'; const { cos, exp, abs, max, min, hypot, PI, sin } = Math;
export const C = { dno: barwa('#8a2a48'), bok: barwa('#e07678'), gora: barwa('#ffbeac'), perla: barwa('#ffdac8'), sok: barwa('#c8ecf6') };
/** komórki walcowate i sześcienne: jasne, okrągłe jądro bliżej podstawy, im szerszy przewód, tym wyższe */
export const TYPY_T = `q.k=vec3(1.,.74,.68); q.j=vec3(.48,.22,.58); q.z=vec3(1.,.94,.86); q.gj=.62; q.rj=.40; q.zi=.34; q.sw=.06; q.rs=.30; if(id>.88){ q.k=vec3(1.,.84,.74); q.sw=.10; } if(i2>.94){ q.j=vec3(.36,.18,.62); q.rj=.46; }`;
export const nastrojT = { uMgla: '#b65264', uGlow: '#ffc49c', uGest: .029, uNieboG: '#ffe2d8', uNieboD: '#78284e', uKolKlucz: '#fff8ee', uKolLat: '#ffe6c8', uWodaK: '#9fd4dc' };
export function sciana(s, th, i, k, m, w, um = 1000, wil = .8) { const g = cl(.48 - i.zag * 1.3); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); const z = szum(s / (w.r * 6) + 3, th * 3 / TAU, 3); mieszaj(k, k, C.perla, .28 * gl(-.1, .6, z)); m[0] = ileKom(w.r, um); m[2] = cl(.45 + g * .5); m[3] = wil * gl(2.5, .2, abs(kr(th))) }
const faldy = (s, th, w, f, n = 7) => { const r = w.r; return r * f * (.5 + .5 * cos(th * n + 1.3 * szum(s / (r * 3.4), th * 5 / TAU, 5) * 2.2)) ** 1.8 * (1 + .5 * szum(s / (r * 2.3) + 5, th * 4 / TAU, 4)) + r * .04 * szum(s / (r * .6), th * 13 / TAU, 13) };
const ustaw = L => (w, s, th) => { let t = lejekT(s, th, w, L(w)); return t };
const wspolne = { miara: () => MIARA, gest: .42, ln: 72, margines: .5, szew: 2, nastroj: nastrojT, material: o => materialPrzewodu({ ...o, typy: TYPY_T, sok: '#45c2ee', moc: .55 }), groza: [], przystanki: [] };
/** drugi, węższy przewód: od przewodu głównego przez głowę do brodawki mniejszej dwunastnicy */
export const dodatkowy = { ...wspolne, id: 'przewod-dodatkowy', n: 'Przewód trzustkowy dodatkowy', nastroj: { ...nastrojT, uMgla: '#ac4a56', uGlow: '#ffc096', uGest: .033 }, relief: (s, th, w) => faldy(s, th, w, .11, 6), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w, 1000, .8); mieszaj(k, k, C.dno, .5 * gl(3, .3, w.s1 - s)) }, karty: [{ karta: 'b-brodawka-mniejsza', u: .80, th: -.8 }, { karta: 'k-16-trzustka-regulacja', u: .40, th: .8 }], wejscia: [], zapis: [{ u: .5, th: 0, n: 'w przewodzie dodatkowym' }] };
const dop = w => (w.dop || []).filter(o => o.s > w.s0 - 3 && o.s < w.s1 + 3);
const zLejkami = (f, um) => ({ relief: (s, th, w) => faldy(s, th, w, f) + lejek(s, th, w, w._d ||= dop(w)) + (w.wej || []).reduce((a, o) => a + wal(s, th, w, o), 0), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w, um); const t = max(.3 * lejekT(s, th, w, w._d ||= dop(w)), (w.wej || []).reduce((a, o) => max(a, gl(o.r * 2.2, o.r, hypot(s - o.s, kr(th, o.th) * w.r)) * .7), 0)); mieszaj(k, k, C.dno, t * .75); m[1] *= 1 - .6 * t; const st = struga(s, th, w, w._d); mieszaj(k, k, C.sok, st * .55); m[2] = max(m[2], st); m[1] = min(1, m[1] + .25 * st) } });
/** strużka soku z każdego dopływu spływa po ścianie do strumienia na dnie i skręca z prądem */
const struga = (s, th, w, L) => { let t = 0; for (const o of L) { const a = kr(o.th), b = kr(th); if (b * a <= 0 || abs(b) > abs(a)) continue; const u = 1 - abs(b) / abs(a), sr = o.s + o.r * .5 * u + 1.4 * u * u + .05 * sin(b * 9); t = max(t, exp(-(((s - sr) / (.10 + .10 * u)) ** 2)) * gl(0, .10, u)) } return t };
/** miękki wał wokół prawdziwego otworu */
export const wal = (s, th, w, o) => { const d = hypot(s - o.s, kr(th, o.th) * w.r); return o.r * .45 * exp(-(((d - o.r * 1.5) / (o.r * .42)) ** 2)) };
/** ogon i trzon: od ślepego początku do okolicy szyjki */
export const ogon = { ...wspolne, id: 'trzustka-ogon', n: 'Przewód trzustkowy: ogon i trzon', ...zLejkami(.085, 1000),
  karty: [{ karta: 'k-16-trzustka', u: .93, th: -.8 }, { karta: 'k-16-trzustka-budowa', u: .74, th: .8 }, { karta: 'k-16-trzustka-torebka', u: .55, th: -.8 }, { karta: 'k-16-rak-trzustki', u: .36, th: .8 }, { karta: 'b-ogon-trzustki', u: .10, th: -.8 }], zapis: [{ u: .12, th: 0, n: 'w ogonie trzustki' }, { u: .6, th: 0, n: 'w trzonie trzustki' }] };
/** głowa: od szyjki do bańki; ujście przewodu dodatkowego i wejście do przewodu międzyzrazikowego */
export const glowa = { ...wspolne, id: 'trzustka-glowa', n: 'Przewód trzustkowy: głowa', ...zLejkami(.10, 1000),
  karty: [{ karta: 'b-trzustka', u: .94, th: .8 }, { karta: 'k-16-przewod-trzustkowy', u: .80, th: -.8 }, { karta: 'k-16-sok-trzustkowy', u: .60, th: .8 }, { karta: 'k-16-enzymy-trzustkowe', u: .40, th: -.8 }, { karta: 'b-przewod-dodatkowy', u: .12, th: .8 }], zapis: [{ u: .82, th: 0, n: 'przy ujściu przewodu trzustkowego' }] };
// ——— 1 jednostka = 1 µm
const N1 = { ...nastrojT, uMgla: '#a64a68', uGlow: '#ffc4a4', uGest: .017, uNieboG: '#f2c0bc', uNieboD: '#6c2656', uKolKlucz: '#ffe4d8' };
export const miedzyplacikowy = { ...wspolne, id: 'przewod-miedzyplacikowy', n: 'Przewód międzypłacikowy trzustki', gest: .34, ln: 80, szew: 6, nastroj: N1, dodatki: kropleSoku,
  relief: (s, th, w) => reliefKom(s, th, w, .22, 11) + faldy(s, th, w, .05, 6), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w, 1, .7); m[0] = cl(Math.log2(max(10, TAU * w.r / 11)) / 14); m[3] = .7 * gl(2.4, .2, abs(kr(th))) },
  karty: [{ karta: 'k-16-przewody-miedzyplacikowe', u: .62, th: -.8 }, { karta: 'k-16-sekretyna', u: .22, th: .8 }], zapis: [{ u: .5, th: 0, n: 'w przewodzie międzypłacikowym' }] };
export const wewnatrzplacikowy = { ...miedzyplacikowy, id: 'przewod-wewnatrzplacikowy', n: 'Przewód wewnątrzpłacikowy trzustki', gest: .30, ln: 84, nastroj: { ...N1, uMgla: '#b05470', uGest: .034 },
  relief: (s, th, w) => reliefKom(s, th, w, .30, 10) + w.r * .05 * szum(s / (w.r * 1.8), th * 4 / TAU, 4) - w.r * .02 + wstep(s, th, w), barwa: (s, th, i, k, m, w) => { sciana(s, th, i, k, m, w, 1, .65); m[0] = cl(Math.log2(max(10, TAU * w.r / 10)) / 14); m[3] = .65 * gl(2.4, .2, abs(kr(th))); const t = lejekT(s, th, w, w.wst || []); mieszaj(k, k, C.dno, t * .8); m[1] *= 1 - .6 * t },
  karty: [{ karta: 'k-16-przewody-wewnatrzplacikowe', u: .55, th: .8 }], zapis: [] };
const wstep = (s, th, w) => lejek(s, th, w, w.wst || []) + w.r * .24 * exp(-(((s - w.s0 - .6) / 1.5) ** 2));
export default glowa;
