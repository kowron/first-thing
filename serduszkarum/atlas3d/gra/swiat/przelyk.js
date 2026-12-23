// Przełyk: sześć podłużnych fałdów błony śluzowej zamyka światło w gwiazdkę; fałdy rozsuwają się przed maskotką i schodzą za nią, fala robaczkowa niesie w dół, wpust otwiera się na chwilę.
import * as THREE from 'three'; import { szum, cl, gl, lerp, TAU } from '../silnik/rura.js'; import { barwa, materialSciany } from '../silnik/tkanka.js';
const { cos, sin, abs, exp, min, max } = Math, C = { rowek: barwa('#c75a5c'), bok: barwa('#ec9a8d'), grzb: barwa('#ffd3c4'), zol: barwa('#d2494c') }, NF = 6, mieszaj = (o, a, b, t) => { for (let i = 0; i < 3; i++) o[i] = lerp(a[i], b[i], t) };
export const faza = s => .9 * sin(s * .043) + .35 * sin(s * .117);
// zwinięcie: uZw = (s maskotki, zasięg w tył, zasięg w przód, siła); uPuls = (s, 1/szerokość, siła, kąt) – tętno aorty w zwężeniu środkowym
export const GLSL_ZWOJ = `uniform vec4 uZw,uPuls; float faza_(float s){ return .9*sin(s*.043)+.35*sin(s*.117); }
float zwoj(float s, float th, out vec2 d){ float x=s-uZw.x, o=x<0.?smoothstep(uZw.y*1.9,uZw.y,-x):smoothstep(uZw.z*2.3,uZw.z,x), z=uZw.w*(1.-o), a=${NF}.*th+faza_(s), c=cos(a); float f=1.-z*(.56+.27*c); d=vec2(z*.27*${NF}.*sin(a),0.); float e=(s-uPuls.x)*uPuls.y, q=uPuls.z*exp(-e*e); f-=q*max(0.,cos(th-uPuls.w)); return max(f,.10); }
`;
export const stan = { uZw: { value: new THREE.Vector4(-1e4, 7, 7, 0) }, uPuls: { value: new THREE.Vector4(-1e4, .2, 0, 0) } };
export function zwoj(s, th) { const u = stan.uZw.value, x = s - u.x, g1 = (a, b, t) => gl(a, b, t), o = x < 0 ? (u.y ? 1 - g1(u.y, u.y * 1.9, -x) : 0) : 1 - g1(u.z, u.z * 2.3, x), z = u.w * (1 - o), p = stan.uPuls.value, e = (s - p.x) * p.y; return max(.10, 1 - z * (.56 + .27 * cos(NF * th + faza(s))) - p.z * exp(-e * e) * max(0, cos(th - p.w))) }
export default {
  id: 'przelyk', n: 'Przełyk', gest: .34, ln: 120, margines: .34,
  nastroj: { uMgla: '#ee9c8e', uGlow: '#ffe0b8', uGest: .052, uNieboG: '#ffd9cb', uNieboD: '#a83c50', uKolKlucz: '#fff0de', uKolLat: '#ffdcb0', uWodaK: '#efe2c0' },
  // [mm] fałdy: miękkie wałki o wysokości ok. 1/4 promienia, drobne zmarszczki poprzeczne
  relief(s, th, w) { const a = NF * th + faza(s), H = w.r * .27 * gl(w.s0 - 1, w.s0 + 13, s) * lerp(.8, 1.1, .5 + .5 * szum(s / 19, 3.3)), c = .5 + .5 * cos(a); let h = H * (c * c * .85 + .3 * c - .12) + .10 * w.r * szum(s / 9, th / TAU * 5 + 20, 5) * gl(w.s0, w.s0 + 10, s); return h + .07 * szum(s / 1.7, th / TAU * 9, 9) },
  przekroj: (s, th, w) => 1 + .05 * cos(2 * th + s / 40) * gl(w.s0, w.s0 + 12, s),
  barwa(s, th, i, k, m, w) { const g = cl(.55 - i.zag * 1.05); mieszaj(k, g < .5 ? C.rowek : C.bok, g < .5 ? C.bok : C.grzb, g < .5 ? g * 2 : g * 2 - 1); m[2] = cl(.45 + g * .4) },
  material(o) {
    const m = materialSciany({ ...o, kafel: 'pola', kafel2: 'wlokna', skala: .16, sila: .20, rowek: '#c8565a', zmienne: { ...stan, uZlinia: { value: o.zlinia || 1e6 } }, funkcje: 'uniform float uZlinia;',
      tresc: `float zg=vUv.z-uZlinia+1.7*abs(fract(vTh*1.4+.08*sin(vTh*3.))*2.-1.)-.85+(r2.g-.5)*1.6; float zol=smoothstep(-.10,.10,zg); vec4 wl=texture2D(tB,vec2(vTh*.95,vUv.x*.10)*vec2(1.,1.)), lu=texture2D(tRozne,vUv.xy*vec2(.30,.17)); float gz=smoothstep(.12,.62,t.b);
       alb*=.90+.20*r.r; alb*=mix(.95,1.05,wl.b); alb=mix(alb,alb*vec3(.86,.42,.46),r2.b*.34*smoothstep(.4,.75,r.r)*(1.-zol)); alb=mix(alb,vec3(1.,.93,.90)*alb+.03,smoothstep(.60,.80,lu.g)*.35*(1.-zol)); mokro=min(1.,mokro+.15);
       vec4 zz=texture2D(tA,vUv.xy*.55); alb=mix(alb,vec3(.70,.115,.10)*(.62+.75*smoothstep(.1,.7,zz.b)),zol); N=normalize(N+(T*(zz.x-.5)+B*(zz.y-.5))*zol*1.5); Nw=mix(Nw,N,zol*.7); ao*=mix(1.,mix(.6,1.,smoothstep(.1,.6,zz.b)),zol); alb=mix(alb,vec3(1.,.86,.80)*.85,smoothstep(.55,.0,abs(zg))*(1.-zol)*.5);` });
    m.vertexShader = GLSL_ZWOJ + m.vertexShader.replace('vec3 os=position', 'vec2 dz; float zf=zwoj(aUv.z,aOs.w,dz); f*=zf; vec3 os=position').replace('vec4 w=modelMatrix', 'vec3 rh=-normalize(aOs.xyz), tt=cross(rh,normalize(aT.xyz)); N=normalize(N+tt*dz.x/zf*.9); vec4 w=modelMatrix'); m.vertexShader = m.vertexShader.replace('vMix=aMix;', 'vMix=aMix; vMix.g*=mix(.50,1.,smoothstep(.15,.95,f));'); return m },
  // u = ułamek długości przełyku (Junqueira 325–327; zwężenia: Bochenek)
  karty: [{ karta: 'k-boch-zwezenie-gorne', mm: -3, x: 0 }, { karta: 'k-boch-przelyk-szyjny', u: .035, x: -2 }, { karta: 'k-przelyk-wejscie', u: .07, x: 2 }, { karta: 'k-przelyk-faldy', u: .115, x: -2 }, { karta: 'k-przelyk-nablonek', u: .16, x: 2 }, { karta: 'k-przelyk-gruczoly', u: .20, x: -2 }, { karta: 'k-boch-przelyk-piersiowy', u: .29, x: 0 }, { karta: 'k-przelyk-polykanie', u: .355, x: 2 }, { karta: 'k-boch-zwezenie-srodkowe', u: .425, x: 0 }, { karta: 'k-boch-zwezenie-dolne', u: .885, x: 0 }, { karta: 'k-przelyk-refluks', u: .92, x: -2 }, { karta: 'k-boch-przelyk-brzuszny', u: .945, x: 2 }, { karta: 'k-przelyk-gruczoly-wpustowe', u: .965, x: -2 }, { karta: 'k-wpust-granica', u: .982, x: 2 }],
  wejscia: [{ id: 'gruczol-przelyku-gora', n: 'ujście gruczołu przełykowego', u: .215, th: .55, cel: 'sciana-przelyku', miesnie: 0, przycisk: 'Wejdź w głąb ściany' }, { id: 'gruczol-przelyku-srodek', n: 'ujście gruczołu przełykowego', u: .52, th: -.5, cel: 'sciana-przelyku', miesnie: 1, przycisk: 'Wejdź w głąb ściany' }, { id: 'gruczol-przelyku-dol', n: 'ujście gruczołu przełykowego', u: .78, th: .5, cel: 'sciana-przelyku', miesnie: 2, przycisk: 'Wejdź w głąb ściany' }],
  ruch: { okres: 9, predkosc: 11, wpust: { okres: 9, otwarty: [.44, .80] } },
};
