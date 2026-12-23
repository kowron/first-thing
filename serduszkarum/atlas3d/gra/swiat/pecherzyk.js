// Przewód pęcherzykowy z zastawką spiralną (kręty tunel) i pęcherzyk żółciowy: jezioro gęstej, złotej żółci, wysokie, siatkowate fałdy; ściana wciąga wodę, a po sygnale z jelita (cholecystokinina) mięśniówka się kurczy.
import * as THREE from 'three'; import { mieszaj, materialZolci, materialSciany, barwa, szum, cl, gl, lerp, TAU, kr, MIARA, V, kule, ziarno, kafle } from './watroba-tkanka.js'; import { krata } from '../silnik/kafle.js'; import { C, sciana, faldyPodluzne, nastrojZolci } from './przewod-zolciowy.js'; const { cos, sin, exp, abs, max, min, hypot, pow, PI, sqrt, floor } = Math;
export const uKat = { value: 0 }, uCck = { value: 0 }, uWodaP = { value: 0 }; // skurcz 0–1, sygnał CCK biegnący naczyniami 0–1, wchłanianie wody
const G = { dno: barwa('#8a4a1c'), bok: barwa('#d9823a'), gora: barwa('#ffcf86'), brzeg: barwa('#ffe2ae') };
// siatka fałdów pęcherzyka: grzbiety na granicach komórek kraty (dwie wielkości)
const K1 = krata(12, 61, 1.15, .85), K2 = krata(26, 67, 1.1, .85), o1 = {}, o2 = {}; const siatka = (s, th, w) => { const n = 12, x = (s - w.s0) / 34, y = (th / TAU + .5); K1.szukaj(x * n + .35 * szum(x * 9, y * 9, 9), y * n + .35 * szum(x * 9 + 4, y * 9, 9), o1); K2.szukaj(x * 26, y * 26, o2); const g1 = exp(-((o1.e / .17) ** 2)), g2 = exp(-((o2.e / .2) ** 2)); return [g1, g2 * (1 - g1), o1.id] };
export const pecherzyk = {
  id: 'pecherzyk', n: 'Pęcherzyk żółciowy', miara: u => lerp(8.4, 6.4, gl(.75, 1, u)), gest: .30, ln: 156, margines: .8, szew: 3, nastroj: { uMgla: '#d98c34', uGlow: '#ffdc82', uGest: .026, uNieboG: '#ffe2ac', uNieboD: '#8c4422', uKolKlucz: '#fff0c4', uKolLat: '#ffd68a', uWodaK: '#c98a14' },
  relief(s, th, w) { const [a, b] = siatka(s, th, w), f = lerp(1, .55, gl(1.0, .2, abs(kr(th)))) * gl(0, .12, w.u), k = w.k; return k * f * (1.05 * a + .40 * b) + k * .10 * szum(s / (k * .8), th * 20 / TAU, 20) },
  barwa(s, th, i, k, m, w) { const g = cl(.42 - i.zag * 1.1), t = gl(.80, 1, w.u); mieszaj(k, g < .5 ? G.dno : G.bok, g < .5 ? G.bok : G.gora, g < .5 ? g * 2 : g * 2 - 1); const q = cl(-i.zag * 2.2); mieszaj(k, k, G.brzeg, q * .7); if (t) { const a = [...k], b = m[3]; sciana(s, th, i, k, m, w); mieszaj(k, a, k, t) } m[0] = q; m[2] = .7; m[3] = t },
  material: o => materialSciany({ ...o, plyn: true, kafel: 'pola', skala: .30, sila: .55, rowek: '#8a4a1c', def: { DZIURY: 1 }, zmienne: { uCck, uWodaP, uKat }, funkcje: 'uniform float uCck,uWodaP,uKat; float swP;', tresc: `
 float gz=smoothstep(.12,.62,t.b); vec4 r3=texture2D(tRozne,vUv.xy*vec2(.30,7.)*uO); alb*=mix(.82,1.10,gz); alb*=.82+.34*r.r; float bl=smoothstep(9.,2.5,odl);
 // naczynia blaszki właściwej prześwitują przez nabłonek; po posiłku niosą cholecystokininę
 float na=smoothstep(.30,.75,r2.b)*(1.-vMix.r*.6); alb=mix(alb,alb*vec3(.92,.42,.36),na*.55); float imp=pow(max(0.,sin(vUv.x*.55+vUv.y*.35-uCzas*3.4)),14.); swP=na*imp*uCck*1.8;
 // wysoki nabłonek: aksamit z drobnych komórek na grzbietach fałdów, z bliska widać ich szczyty; woda odchodzi między komórkami jako chłodne iskry
 float ks=smoothstep(.35,.62,texture2D(tRozne,vUv.xy*vec2(.62,13.)*uO).g); alb=mix(alb,alb*1.16+vec3(.03,.02,0.),ks*bl*.5); float isk=smoothstep(.66,.74,texture2D(tRozne,vUv.xy*vec2(.41,9.)*uO+vec2(0.,uCzas*.012)).g)*bl; alb=mix(alb,vec3(.78,.93,1.),isk*uWodaP*.55); swP+=isk*uWodaP*.35; mokro=1.15; ao*=mix(.90,1.03,gz); prze*=.9;`, po: `c+=(swP>1.?vec3(1.,.72,.62):vec3(1.,.80,.62))*swP*.55;` }),
  plyn: { barwa: '#d99a18', poziom: (s, w) => lerp(-.20, .12, uKat.value * .0) * w.rm * gl(.0, .10, w.u) * gl(1.06, .72, w.u) - w.r * lerp(0, .90, gl(.70, .90, w.u)) },
  karty: [{ karta: 'k-16-pecherzyk', u: .70, th: -.85 }, { karta: 'k-16-pecherzyk-sciana', u: .55, th: .95 }, { karta: 'k-16-pecherzyk-nablonek', u: .40, th: -1.05 }, { karta: 'k-16-zageszczanie', u: .28, th: 1.05 }, { karta: 'k-16-cck', u: .16, th: -1.0 }, { karta: 'k-16-kamica', u: .08, th: .9 }], wejscia: [], zapis: [{ u: .66, th: .9, n: 'brzeg jeziora żółci' }], groza: [],
};
// zastawka spiralna: ciągły grzbiet śrubowy; na podłodze niski (hop!), po bokach i na sklepieniu wysoki
const SK = 3.05, faza = s => TAU * s / SK;
export const przewodPecherzykowy = {
  id: 'przewod-pecherzykowy', n: 'Przewód pęcherzykowy: zastawka spiralna', miara: () => 5.0, gest: .22, ln: 92, margines: .55, szew: 2.4, nastroj: { ...nastrojZolci, uMgla: '#e59a52', uGlow: '#ffdf98', uGest: .050 },
  relief(s, th, w) { const x = s - w.s0, f = kr(th, faza(x)), sr = gl(0, 5, x) * gl(0, 3.5, w.s1 - s), nis = lerp(.30, 1, gl(.35, 1.25, abs(kr(th)))), d = f / TAU * SK; const g = exp(-pow(abs(d) / .34, 2.4)); return w.r * .66 * sr * nis * g * (1 + .08 * cos(th * 5 + s)) + faldyPodluzne(s, th, w, .05) },
  barwa(s, th, i, k, m, w) { sciana(s, th, i, k, m, w, 1000, .6); const x = s - w.s0, d = abs(kr(th, faza(x)) / TAU * SK), g = exp(-((d / .22) ** 2)) * gl(0, 5, x) * gl(0, 3.5, w.s1 - s); mieszaj(k, k, barwa('#ffd9ac'), g * .55) }, material: o => materialZolci(o),
  karty: [{ karta: 'k-16-przewod-pecherzykowy', u: .60, th: -.6 }], wejscia: [], zapis: [{ u: .80, th: 0, n: 'w przewodzie pęcherzykowym' }], groza: [],
};
export default pecherzyk;
