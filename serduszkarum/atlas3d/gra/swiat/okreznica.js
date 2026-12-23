// Okrężnica: gładka, lśniąca błona śluzowa bez kosmków, trzy taśmy przebijające przez ścianę, między nimi wypuklenia przedzielone fałdami półksiężycowatymi; ujścia prostych krypt z bliska.
import * as THREE from 'three'; import { szum, cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { kafle } from '../silnik/kafle.js'; import { barwa, materialSciany } from '../silnik/tkanka.js'; import { kr } from './ciag.js'; import { mieszaj, kule, ujscia } from './jelito-tkanka.js';
const { cos, sin, exp, abs, hypot, min, max, floor, pow, sqrt, PI } = Math, C = { dno: barwa('#b8505f'), bok: barwa('#ee9c90'), gora: barwa('#ffd2c0'), tas: barwa('#ffe6d2'), pol: barwa('#e8707a') };
export const TASMA = TAU / 3, polana = (s, th, w) => { let f = 1; for (const p of w.polany || []) f *= gl(p.r * .8, p.r * 1.3, hypot(s - p.s, kr(th, p.th) * w.r)); return f };
/** rzędy fałdów: rz[0..2] = rosnące położenia [mm] na całym jelicie grubym (z atlasu); rząd 0 na prawo od taśmy podłogowej, 1 na lewo, 2 na sklepieniu */
export function kieszenie(s, th, w, H = 7.2, Bk = 3.4) {
  const F = w.rzedy; if (!F) return 0; const ta = abs(kr(th, 0)), rz = ta > TASMA ? 2 : kr(th, 0) > 0 ? 0 : 1, a = rz == 2 ? (ta - PI) / (TASMA / 2) : (ta - TASMA / 2) / (TASMA / 2), L = F[rz], e = cl(cos(a * PI / 2)); let i = 0, j = L.length - 1; while (j - i > 1) { const m = (i + j) >> 1; L[m] > s ? j = m : i = m }
  const l = L[i], p = L[j], x = cl((s - l) / max(1, p - l)), wyp = -Bk * pow(e, .8) * pow(sin(PI * x), .75) * gl(4, 14, p - l), gr = 1.55 + .25 * sin(i * 7.7), ob = gl(1, .55, abs(a)), łuk = 2.2 * (1 - e); let h = wyp; for (const f of [l, p]) { const d = abs(s - f - łuk * sin(f)) / gr; if (d < 3) h = max(h, H * (.82 + .3 * sin(f * 1.9)) * ob * exp(-pow(d, 2.2)) + wyp * .2) } return h }
export const wTasmie = th => { let d = 9; for (const t of [0, TASMA, -TASMA]) d = min(d, abs(kr(th, t))); return gl(.27, .15, d) };
export function reliefGrube(s, th, w, H, B) { const p = polana(s, th, w); return kieszenie(s, th, w, H, B) * p + .95 * wTasmie(th) + .30 * szum(s / 7, th / TAU * 14, 14) + .10 * szum(s / 1.6, th / TAU * 60, 60) }
export function barwaGrube(s, th, i, k, m, w) { const g = cl(.46 - i.zag * 1.0); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); m[3] = wTasmie(th); mieszaj(k, k, C.tas, m[3] * .38); m[2] = cl(.5 + g * .5) }
export const materialGrube = (o, dod = {}) => materialSciany({ ...o, dziury: true, def: { BEZKAFLA: 1, ...(dod.def || {}) }, zmienne: { tDo: { value: kafle.dolki() }, tWl: { value: kafle.wlokna() }, ...(dod.zmienne || {}) }, funkcje: `uniform sampler2D tDo,tWl; ${dod.funkcje || ''}`, tresc: `float tas=vMix.a, bl=smoothstep(9.,2.5,odl), sr=smoothstep(22.,6.,odl); vec4 w1=texture2D(tWl,vUv.xy*vec2(.045,.20));
 // drobne ujścia krypt (z bliska) i delikatne poprzeczne rowki
 vec2 nn=(w1.xy-.5)*vec2(.4,1.2)*tas*sr; vec4 f1=texture2D(tRozne,vUv.xy*vec2(.21,9.*uO.y)+.21); nn+=(f1.rg-.5)*.34*sr; Nw=normalize(N+(T*nn.x+B*nn.y)*.35); N=normalize(N+T*nn.x+B*nn.y); alb*=.84+.32*r.r; alb*=.95+.10*f1.g;
 // naczynia prześwitujące przez cienką błonę: drzewka tętniczek i żyłek
 vec4 n1=texture2D(tRozne,vUv.xy*vec2(.040,2.*uO.y)+.13), n2=texture2D(tRozne,vUv.xy*vec2(.094,4.*uO.y)+.57); float na=smoothstep(.55,.95,n1.b)*.75, nb=smoothstep(.62,.95,n2.b)*.5; alb=mix(alb,alb*vec3(.90,.46,.50),na*sr*(1.-tas*.6)); alb=mix(alb,alb*vec3(.80,.52,.72),nb*sr*(1.-tas*.6)*smoothstep(.4,.6,n1.r));
 // taśma: jaśniejsze pasmo podłużnych włókien pod śluzówką
 alb*=mix(1.,.86+.34*w1.b,tas); mokro*=1.2; prze*=.8; ${dod.tresc || ''}`, po: dod.po || '' });
// uchyłek w esicy i polip w zstępującej: wskoczenie do kieszeni / omijanie
export default {
  id: 'okreznica', n: 'Okrężnica', miara: u => 5.5, gest: (a, b, w) => [w.q.polip, w.q.uchylek].some(p => p && b > p.s - 9 && a < p.s + 9) ? .12 : .24, ln: 156, margines: .42, szew: 6,
  nastroj: { uMgla: '#f7c0aa', uGlow: '#ffe8cc', uGest: .029, uNieboG: '#ffe6da', uNieboD: '#b8566a', uKolKlucz: '#fff6e8', uKolLat: '#ffe2bc', uWodaK: '#e8c88a' },
  relief(s, th, w) { let h = reliefGrube(s, th, w, w.q.id == 'okreznica-esowata' ? 5.6 : 7.2, w.q.id == 'okreznica-esowata' ? 2.4 : 3.6); const p = w.q.polip; if (p) { const d = hypot(s - p.s, kr(th, p.th) * w.r); h = max(h * gl(3.5, 9, d) + 0, 0 * h) ; h += 4.3 * pow(max(0, 1 - (d / 3.5) ** 2), .55) * (1 + .07 * sin(s * 2.6) * sin(th * 38)) - .5 * exp(-(((d - 4.1) / .7) ** 2)) } const y = w.q.uchylek; if (y) { const d = hypot(s - y.s, kr(th, y.th) * w.r); h = h * gl(4, 10, d) + .9 * exp(-(((d - 5.6) / 1.3) ** 2)) - 5.2 * gl(5.2, 3.0, d) } return h },
  barwa(s, th, i, k, m, w) { barwaGrube(s, th, i, k, m, w); const p = w.q.polip; if (p) { const d = hypot(s - p.s, kr(th, p.th) * w.r); mieszaj(k, k, C.pol, gl(3.6, 2.4, d) * .75) } m[2] = cl(m[2] + (1 - polana(s, th, w)) * .2) },
  material: o => materialGrube(o), rozsiew: [ujscia(13, polana)],
  karty: w => ({ 'okreznica-wstepujaca': [['k-boch-d-wstepujaca', .10, -.18], ['k-d-haustry', .24, .55], ['k-d-tasmy', .46, 0], ['k-d-woda', .80, -.55]], 'okreznica-poprzeczna': [['k-boch-d-zgiecie-prawe', .04, .2], ['k-boch-d-poprzeczna', .49, -.35], ['k-d-malt', .66, .5], ['k-boch-d-zgiecie-lewe', .955, 0]], 'okreznica-zstepujaca': [['k-boch-d-zstepujaca', .06, .25], ['k-d-rak', .70, -.15]], 'okreznica-esowata': [['k-boch-d-esowata', .03, -.2], ['k-d-uchylki', .335, .30], ['k-d-tab-grube', .88, -.2]] }[w.q.id] || []).map(([karta, u, th]) => ({ karta, u, th })),
  wejscia: w => w.q.id == 'okreznica-poprzeczna' ? [{ id: 'krypta-ok', n: 'gruczoł jelitowy okrężnicy', u: .225, th: .05, cel: 'krypta-okreznicy', przycisk: 'Zejdź do gruczołu', zasieg: 2.9 }] : [],
  zapis: [{ u: .02, th: 0 }, { u: .5, th: 0 }], przystanki: [.02, .5],
};
