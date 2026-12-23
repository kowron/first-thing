// Pęcherzyk trzustki i wstawka (1 jednostka = 1 µm; światło poszerzone, żeby dało się w nim stanąć): komora z wierzchołków piramidowych komórek pełnych ziaren zymogenu, u wylotu blade komórki śródpęcherzykowe, dalej wstawka. Bez komórek mioepitelialnych (Junqueira s. 356). Sekretyna → woda i HCO3⁻ z komórek śródpęcherzykowych i wstawki, cholecystokinina → egzocytoza ziaren.
import * as THREE from 'three'; import { V, kr, mieszaj, materialGruczolu, komorka3, mixR, barwa, szum, cl, gl, lerp, TAU, ziarno, MIARA, egzocytoza, strumien, kule } from './gruczol-tkanka.js'; const { sin, cos, min, max, abs, exp, sqrt, PI, pow, hypot } = Math;
export const LA = 36, LW = 62, ROZ = 6.6; // długość pęcherzyka i wstawki, średnica wierzchołka komórki
/** blada komórka śródpęcherzykowa? (ten sam warunek w cieniowaniu) */
const blada = (cz, id) => cz > LA - 3 || cz > 20 && id > lerp(1.02, .30, gl(20, 32, cz));
export const promienP = s => s < LA ? lerp(8.6, 5.0, gl(20, LA, s)) * (1 + .05 * sin(s * .5)) : lerp(5.0, 5.6, gl(LA, LA + LW, s)) + .25 * sin((s - LA) * .16);
export const C = { cien: barwa('#8c4a78'), pel: barwa('#ffffff'), kremT: barwa('#fff0dc') };
export const stan = { t: 0, sek: 0, cck: 0, dym: 0, wyb: 0 }, uFalaP = { value: new THREE.Vector4(-999, 1, 0, 0) };
const material = o => materialGruczolu({ ...o, rozm: ROZ, zmienne: { uSek: uSek, uCck: uCck }, funkcje: 'uniform float uSek,uCck;', typy: `
 float bld=max(step(${(LA - 3).toFixed(1)},s),step(20.,s)*step(mix(1.02,.30,smoothstep(20.,32.,s)),id));
 if(bld>.5){ q.g=vec3(1.,.93,.82); q.d=vec3(.98,.80,.66); q.z1=vec3(1.,.66,.46); q.z2=vec3(1.,.80,.60); q.j=vec3(.52,.26,.62); q.ges=0.; q.gle=4.2; q.gj=2.7; q.rj=1.75; q.sp=.80; q.rer=0.; q.prz=.3; q.mik=.15; q.sw=.05+.30*uSek; }
 else { q.g=vec3(1.,.64,.66); q.d=vec3(.52,.34,.82); q.z1=vec3(.82,.10,.32); q.z2=vec3(1.,.36,.36); q.j=vec3(.38,.18,.66); q.ges=mix(.96,.62,uCck*fract(id*13.7)); q.sk=mix(1.15,1.4,i2); q.rz=.42; q.gle=6.2; q.gj=9.4; q.rj=3.0; q.rer=.9; q.mik=.35; q.sw=.03+.10*uCck; }`,
  po: 'c=mix(c,c*vec3(.90,.97,1.06)+vec3(.02,.05,.07),uSek*.55);' });
const uSek = { value: 0 }, uCck = { value: 0 };
const relief = (s, th, w) => { const o = komorka3(s, th, w.r, ROZ), b = blada(o.cz * ROZ / 6.2, o.id); return o.h * (b ? s < LA + 1 ? 1.7 : .8 : 1.5) + (s < LA ? .7 * szum(s / 9 + 4, th * 3 / TAU, 3) : .22 * szum(s / 8, th * 3 / TAU, 3)) - .25 };
const bar = (s, th, i, k, m, w) => { const g = cl(1 - i.zag * .34, .58, 1.06); k[0] = g; k[1] = g * lerp(.93, 1, g); k[2] = g; m[0] = mixR(w.r, i.R); m[2] = .8; m[3] = 0 };
const nas = { uMgla: '#e58ca2', uGlow: '#f0bcb0', uGest: .030, uNieboG: '#ffe6ea', uNieboD: '#7a3a86', uKolKlucz: '#fff6ee', uKolLat: '#ffe6cc', uWodaK: '#a8d8e6' };
export const pecherzyk = { id: 'pecherzyk-trzustkowy', n: 'Pęcherzyk trzustkowy', miara: u => lerp(8.6, 4.8, gl(.5, 1, u)), gest: .26, ln: 116, margines: .5, szew: 3, nastroj: nas, relief, barwa: bar, material,
  karty: [{ karta: 'k-16-ziarna-zymogenu', s: 9, th: -.55 }, { karta: 'k-16-pecherzyk-trzustkowy', s: 15, th: .75 }, { karta: 'k-16-komorka-pecherzykowa', s: 20, th: -.85 }, { karta: 'k-16-cck-trzustka', s: 25, th: .55 }, { karta: 'k-16-komorki-srodpecherzykowe', s: 31, th: -.6 }], zapis: [{ s: 16, th: 0, n: 'w pęcherzyku trzustkowym' }], groza: [],
  wejscia: [{ id: 'miedzy-komorki', n: 'między komórkami pęcherzyka', s: 8.5, th: 1.05, rura: 'wyspa', przycisk: 'Przeciśnij się między komórkami ku wyspie', zasieg: 3.4, blask: .8 }],
  dodatki({ sw, ru, g, w, jakosc, telefon }) {
    const r = ziarno(31), n = telefon ? 46 : 80, L = []; while (L.length < n) { const s = 1.5 + r() * 26, th = (r() - .5) * TAU, o = komorka3(s, th, ru.promien(s), ROZ); if (blada(o.cz * ROZ / 6.2, o.id) || o.e < .16) continue; L.push({ s, th, r: .42 + r() * .24, f: r(), f2: r(), v: .07 + r() * .05 }) }
    const eg = egzocytoza(ru, L, 'zymogen', { mat: { po: 'c+=a*uGlow*pow(fr,2.)*.5;' } }); g.add(eg); const wo = strumien(ru, telefon ? 34 : 60, { t: 'wodor', r: .20, v: 3.4, q: [.15, .86], zas: 24, przezr: 1, mat: { przezr: 1, alfa: .85 }, los: 4 }), en = strumien(ru, telefon ? 40 : 76, { t: ['enzym', 'zymogen', 'enzym'], r: .16, v: 5.2, q: [.05, .85], zas: 24, los: 6 }); g.add(wo.im, en.im); let t0 = 0;
    return { rysuj(e, s) { const t = e.S.t, dt = cl(t - t0, 0, .1); t0 = t; const tu = s < LA + LW + 14; g.visible && 0; eg.visible = s < LA + 22; if (eg.visible) eg.rusz(t, .12 + .88 * stan.cck, s, 44); const k = ru.skala(s); wo.rusz(t, s, k, tu ? .25 + .75 * stan.sek : 0); en.rusz(t, s, k, tu ? stan.cck : 0) },
      rytm(S, G, dt) { uSek.value = stan.sek; uCck.value = stan.cck } } } };
export const wstawka = { ...pecherzyk, id: 'wstawka-trzustki', n: 'Wstawka trzustki', miara: () => 4.8, gest: .28, ln: 96, margines: .45, szew: 3, dodatki: null, nastroj: { ...nas, uMgla: '#f0b4a4', uGlow: '#f2ccb4', uGest: .042, uNieboD: '#9a5074' },
  karty: [{ karta: 'k-16-wstawka-trzustki', u: .35, th: .75 }, { karta: 'k-16-wodoroweglany', u: .70, th: -.75 }, { karta: 'k-16-ochrona-samotrawienie', u: .97, th: .7 }], zapis: [], wejscia: [] };
/** oś całego płacika: pęcherzyk (ślepy) → wstawka → przewód wewnątrzzrazikowy → międzyzrazikowy → ujście do przewodu głównego */
export const LI = 128, LM = 330, LP = LA + LW + LI + LM; export const torPlacika = () => { const os = [], r = [], kr_ = s => gl(LA, LA + 40, s); for (let i = 0; i <= LP / 2; i++) { const s = i / (LP / 2) * LP, a = kr_(s) * gl(LP, LP - 170, s); os.push([(9 * sin((s - LA) / 26) + 16 * sin(s / 74)) * a, (4.5 * sin((s - LA) / 19 + 1) + 8 * sin(s / 61)) * a, -s]); r.push(s < LA + LW ? promienP(s) : s < LA + LW + LI ? exp(lerp(Math.log(5.6), Math.log(19), gl(LA + LW, LA + LW + LI, s))) : exp(lerp(Math.log(19), Math.log(262), ((s - LA - LW - LI) / LM) ** 1.05))) } return { os, r } };
export const UL = [0, LA / LP, (LA + LW) / LP, (LA + LW + LI) / LP, 1];
/** pory: spokój → sekretyna (woda, HCO3⁻) → cholecystokinina (enzymy) → wyrzut do wstawki. Zwraca pęd */
export const PORY = { spokoj: 24, sek: 9, cck: 9 };
export function rytmTrzustki(S, G, dt, tu, wSrodku) { const s = stan; if (tu && s.byl === undefined) { s.byl = 1; s.t = PORY.spokoj - 9 } s.t += dt * (tu ? 1 : .35); const a = s.t - PORY.spokoj, b = a - PORY.sek, c = b - PORY.cck; s.sek = gl(0, 1.6, a) * gl(2, 0, c); s.cck = gl(0, 1.4, b) * gl(1, -1, c); if (tu && a > 0 && s.dym < 1) { s.dym = 1; S.dymek = 'Sekretyna z dwunastnicy! Blade komórki przy wylocie i wstawka leją wodę z wodorowęglanem.' } if (tu && b > 0 && s.dym < 2) { s.dym = 2; S.dymek = 'Cholecystokinina! Ziarna zymogenu suną do szczytu komórek i otwierają się do światła.' }
  if (tu && wSrodku && b > 5.5 && !s.wyb && !S.jazda && !S.przej) { s.wyb = 1; S.jazda = { cel: LA + LW * .72, t: 0, v: 4, vm: 13, moc: 0 }; G.radosc = 1 } if (c > 3) { s.t = 0; s.dym = 0; s.wyb = 0 } uSek.value = s.sek; uCck.value = s.cck }
export default pecherzyk;
