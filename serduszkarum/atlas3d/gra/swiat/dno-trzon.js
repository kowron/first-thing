// Dno i trzon żołądka: wielka jama z podłużnymi, wężykowatymi fałdami, pola żołądkowe z dołeczkami, jeziorko soku na krzywiźnie większej.
import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa, materialSciany } from '../silnik/tkanka.js';
/** wygląd zwykły (jak w tkanka.js) + szczegół z bliska: drobna siatka nabłonka, cienkie naczynia i ostrzejszy, mokry połysk; bez tego podłoże tuż przy kamerze było rozmyte */
export const TRESC_ZOL = `float gz=smoothstep(.12,.62,t.b); alb=mix(alb*mix(vec3(1.),uFar*1.9,.24),alb*1.04,gz); alb*=.80+.42*r.r; alb=mix(alb,alb*vec3(.92,.50,.56),r2.b*.42*smoothstep(.35,.7,r.r)); ao*=mix(.92,1.02,gz); prze*=.6+.8*r.r;
 float bn=smoothstep(8.,1.6,odl); if(bn>.02){ vec4 q1=texture2D(tA,vUv.xy*vec2(.71,.77)+.13), q2=texture2D(tA,vUv.xy*vec2(2.1,2.3)+.57), q3=texture2D(tRozne,vUv.xy*vec2(.23,.31)+.2); vec2 d1=(q1.xy-.5)*.62+(q2.xy-.5)*.46; N=normalize(N+(T*d1.x+B*d1.y)*bn); Nw=normalize(Nw+(T*d1.x+B*d1.y)*bn*.55); alb*=mix(1.,.68+.34*q1.b+.26*q2.b,bn); alb=mix(alb,alb*vec3(.84,.38,.46),smoothstep(.42,.78,q3.b)*.55*bn); mokro=mix(mokro,1.15,bn*.7); }`;
const { cos, sin, abs, pow, exp, min, max, hypot, PI } = Math, C = { dno: barwa('#bd4453'), bok: barwa('#ec8f80'), gora: barwa('#ffc3ae'), wpust: barwa('#f3b7ae') }, mieszaj = (o, a, b, t) => { for (let i = 0; i < 3; i++) o[i] = lerp(a[i], b[i], t) };
/** fałdy podłużne: n grzbietów na obwodzie, wędrują na boki, łączą się i gubią (Bochenek III 236; Junqueira: rugae) */
export function faldy(s, th, n, faza = 0) {
  const a = th / TAU, w = .34 * sin(s / 13 + faza) + .22 * sin(s / 6.1 + 2 * faza + th) + .55 * szum(s / 26, a * 5 + 50, 5), f = a * n + w, g = f - Math.round(f), i = ((Math.round(f) % n) + n) % n, sila = cl(.72 + .55 * szum(s / 21 + i * 7.3, i * 3.1 + 90));
  let h = pow(.5 + .5 * cos(g * TAU), 1.25) * sila; const f2 = a * n * .5 + s / 17 + .3 * sin(s / 9), m = pow(.5 + .5 * cos(f2 * TAU), 7) * .55 * cl(.3 + szum(s / 15 + 40, a * 6, 6)); return h + m * (1 - h);
}
export default {
  id: 'dno-trzon', n: 'Dno i trzon żołądka', miara: u => lerp(8.6, 7.4, gl(.55, 1, u)), kafel: 'pola', gest: .36, ln: 160, margines: .45,
  nastroj: { uMgla: '#f2a48e', uGlow: '#ffd2a0', uGest: .024, uNieboG: '#ffcfc0', uNieboD: '#b04458', uKolKlucz: '#fff0da', uKolLat: '#ffd2a0', uWodaK: '#f8d79c' },
  przekroj: (s, th, w) => 1 + .10 * cos(2 * th + .5) * gl(0, .12, w.u) + .04 * szum(s / 30, th / TAU * 3 + 20, 3),
  relief(s, th, w) { const H = lerp(4.0, 5.4, .5 - .5 * cos(th)) * gl(.03, .16, w.u) * lerp(1, .78, gl(.7, 1, w.u)), a = 2 * faldy(s, th, 14, 1.3) - .5; let h = H * cl(a, -.2, 1.35) * .62 + .35 * szum(s / 5, th * 40 / TAU, 40); const q = w.wpust; if (q) { const d = this._dw(s, th, q), k = gl(q.r * 2.3, q.r * 1.5, d); h = h * (1 - k) + k * (2.6 * exp(-(((d - q.r * .78) / (q.r * .36)) ** 2)) * (1 + .18 * cos(q.kat * 9)) - 1.2 * gl(q.r * .5, 0, d)) } const f = w.wejscie; if (f) h *= 1 - .9 * exp(-((s - f.s) ** 2 + ((th - f.th) * w.r) ** 2) / 26); return h },
  _dw(s, th, q) { let d = th - q.th; d -= TAU * Math.round(d / TAU); const x = s - q.s, y = d * q.R; q.kat = Math.atan2(y, x); return hypot(x, y) },
  barwa(s, th, i, k, m, w) { const g = cl(.42 - i.zag * 1.5); mieszaj(k, g < .5 ? C.dno : C.bok, g < .5 ? C.bok : C.gora, g < .5 ? g * 2 : g * 2 - 1); const n = .93 + .12 * szum(s / 9, th * 20 / TAU, 20); for (let t = 0; t < 3; t++) k[t] *= n; const q = w.wpust; if (q && !q.otwor) { const d = this._dw(s, th, q), z = gl(q.r * 1.25, q.r * .8, d); mieszaj(k, k, C.wpust, z * .8); m[1] *= 1 - .75 * gl(q.r * .34, 0, d) } m[2] = cl(.35 + g * .5) },
  // sok żołądkowy: najgłębiej w środku trzonu, ku części odźwiernikowej brzeg
  plyn: { barwa: '#fbdda6', gesty: 1, poziom: (s, w) => -w.rm * 1.075 + w.km * 2.15 },
  material: o => materialSciany({ ...o, kafel: 'pola', kafel3: 'dolki', skala: .2, sila: .42, rowek: '#c04450', plyn: true, dziury: true, tresc: TRESC_ZOL }),
  karty: [{ karta: 'k-proba-dno', u: .17, th: .45 }, { karta: 'k-proba-faldy', u: .31, th: .30 }, { karta: 'k-proba-sok', u: .58, th: -.15 }, { karta: 'k-proba-sluz', u: .87, th: .35 }],
  wejscia: [{ id: 'dolek', n: 'dołeczek żołądkowy', u: .195, th: -.34, cel: 'gruczol', przycisk: 'Wskocz do dołeczka' }, { id: 'pod-sluz', n: 'warstwa śluzu', u: .85, th: .65, cel: 'pod-sluzem', przycisk: 'Zanurkuj pod śluz' }],
};
