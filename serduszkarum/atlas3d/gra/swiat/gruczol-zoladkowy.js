// Wnętrze dołeczka i gruczołu żołądkowego właściwego (1 jednostka = wysokość maskotki ≈ 8 µm, tyle co krwinka czerwona).
// Tunel zamknięty dookoła, zbudowany z komórek: śluzowe powierzchniowe → macierzyste (cieśń) → śluzowe szyjki i okładzinowe → główne, okładzinowe i dokrewne (dno).
import * as THREE from 'three'; import { Rura, szum, cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { komorka, kafle } from '../silnik/kafle.js'; import { W, barwa, materialSciany } from '../silnik/tkanka.js';
const { cos, sin, hypot, min, max, exp, abs, floor, PI } = Math; export const KAFEL = 18; // jednostek na kafel z komórkami 10×10
export const GLSL_KOM = `uniform sampler2D tKom; uniform float uRytm;
struct Kom{ vec3 k,j,z; float gj,rj,pl,zi,sw; };
Kom typKom(float s,float id){ Kom q; float duza=step(.72,id);
  // śluzowa powierzchniowa: jasna, spieniona, jądro przy podstawie
  q.k=vec3(1.,.70,.60); q.j=vec3(.52,.18,.52); q.z=vec3(1.,.93,.88); q.gj=1.05; q.rj=.34; q.pl=.8; q.zi=.35; q.sw=.10;
  if(s>14.&&s<19.5){ q.k=vec3(.62,.58,.92); q.j=vec3(.26,.12,.52); q.z=q.k; q.gj=.45; q.rj=.46; q.zi=0.; q.sw=.05; }          // macierzyste
  else if(s>=19.5&&s<31.){ q.k=vec3(.93,.72,.86); q.j=vec3(.40,.16,.52); q.z=vec3(1.,.90,.97); q.gj=1.; q.rj=.33; q.zi=.45; }        // śluzowe szyjki
  else if(s>=31.){ q.k=vec3(.42,.33,.80); q.j=vec3(.20,.09,.42); q.z=vec3(.80,.62,1.); q.gj=.9; q.rj=.40; q.zi=.9; q.sw=.05; }          // główne
  float okl=duza*step(17.5,s)*(1.-step(52.,s)*step(.86,id)); if(okl>.5){ q.k=vec3(1.,.30,.34); q.j=vec3(.34,.08,.36); q.z=vec3(1.,.62,.55); q.gj=.55; q.rj=.40; q.pl=1.; q.zi=.2; q.sw=.12; } // okładzinowe
  if(s>36.&&id>.135&&id<.20){ q.k=vec3(1.,.66,.18); q.j=vec3(.48,.17,.22); q.z=vec3(1.,.36,.10); q.gj=.4; q.rj=.34; q.zi=1.; q.sw=.16; }                                   // dokrewne
  return q; }
void komorki(vec2 uv,float sKier,float sPocz,vec3 V,vec3 T,vec3 B,inout vec3 N,inout vec3 alb,inout float ao,inout float mokro,inout float prze,out float swieci){
  vec4 k=texture2D(tKom,uv/${KAFEL.toFixed(1)}); vec2 of=(k.xy-.5)*2.4*1.8; float e=k.b, id=k.a; float s=sPocz>-900.?(sKier+of.x):-1.; Kom q=typKom(s,id);
  vec3 Vt=vec3(dot(V,T),dot(V,B),max(dot(V,N),.28)); vec2 par=Vt.xy/Vt.z, p=-of; vec2 jt=(vec2(fract(id*17.3),fract(id*29.7))-.5)*.35;
  vec4 zz=texture2D(tRozne,uv*.21-par*.05+id); vec4 z2=texture2D(tRozne,uv*.55-par*.09); float ziar=smoothstep(.52,.66,z2.g); 
  vec3 c=mix(q.k,q.z,ziar*q.zi*.85); c*=.86+.3*zz.r; c=mix(c,q.z,smoothstep(.75,1.,e)*.12);
  vec2 pj=p-par*q.gj*-1.-jt; pj.x*=q.pl; float dj=length(pj), jad=smoothstep(q.rj,q.rj*.82,dj), brz=smoothstep(q.rj*1.25,q.rj*.95,dj)-jad; float chr=.75+.55*smoothstep(.4,.7,texture2D(tRozne,pj*.35+id).g); 
  c=mix(c,q.j*chr*1.25,jad*.86); c=mix(c,c*1.18,brz*.35); float jd=smoothstep(.11,.06,length(pj-vec2(.08,.05))); c=mix(c,q.j*.4,jd*jad*.7);
  float gran=smoothstep(.16,.02,e); c=mix(c,c*vec3(.55,.28,.36),gran*.85); ao*=mix(.45,1.,smoothstep(0.,.3,e)); alb=c; prze=.95; mokro=.95; swieci=q.sw*(1.-gran)*(1.-jad*.7); }
`;
export function materialKomorek(o = {}) {
  return materialSciany({ ...o, def: { BEZKAFLA: 1, ...(o.def || {}) }, zmienne: { tKom: { value: kafle.komorki() }, uRytm: { value: 0 } }, funkcje: GLSL_KOM, tresc: `float sw; komorki(vUv.xy,vUv.z,${o.lata ? '-999.' : '0.'},V,T,B,N,alb,ao,mokro,prze,sw); alb*=vBar;`, po: `c+=alb*sw*(1.6+.5*sin(uCzas*1.3+vUv.x*.4));` });
}
/** korzen: {poz (mm świata, liczby podwójne), kw} – ustawia silnik; tu tylko układ miejscowy: +Y = do światła żołądka, −Y = w głąb błony śluzowej, +Z = „góra” po wejściu */
export default {
  id: 'gruczol', n: 'Gruczoł żołądkowy właściwy', jedn: .008, // mm na jednostkę
  nastroj: { uMgla: '#e98fa0', uGlow: '#ffd2c4', uGest: .046, uNieboG: '#ffd6da', uNieboD: '#7c2b58', uKolKlucz: '#ffeee4', uKolLat: '#ffdcb8', uWodaK: '#cfc45c' },
  buduj(gestosc = 1) {
    const os = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * 62; os.push([1.9 * sin(t / 13) * gl(6, 24, t) + 3.2 * gl(44, 62, t) * sin((t - 44) / 13), -t + 1.2, 2.2 * sin(t / 17 + .6) * gl(8, 26, t)]) }
    const rura = new Rura({ id: 'gruczol', os, gora: [0, 0, 1], wygladzR: 0, wygladzK: 0, krok: .2, obwod: KAFEL, miara: () => 1, r: (s, L) => { const b = [[0, 4.9], [2.5, 4.2], [8, 3.55], [14, 2.95], [18, 2.7], [30, 2.65], [44, 2.9], [56, 3.35], [64, 3.4]]; let i = 0; while (i < b.length - 2 && s > b[i + 1][0]) i++; const r = lerp(b[i][1], b[i + 1][1], gl(b[i][0], b[i + 1][0], s)), z = L - s; return z < 3.4 ? r * Math.sqrt(max(.0004, 1 - (1 - z / 3.4) ** 2)) : r }, relief: (s, th) => { const o = komorka(s / KAFEL, th / TAU + .5), duza = o.id > .72 && s > 17.5; return (duza ? .72 : .46) * o.h * gl(0, 3, s) - .12 } });
    rura.k.fill(1); for (let i = 0; i <= rura.n; i++) rura.su[i] = i * rura.ds; rura.margines = .34; return rura;
  },
  /** śluzówka wokół dołeczka: krajobraz komórek śluzowych z innymi dołeczkami; brzeg chowa się pod ścianę żołądka */
  lata(rozdz = 1) {
    const r = ziarno(3), D = [[0, 0, 4.7]]; for (let i = 0; i < 900 && D.length < 40; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 66, x = cos(a) * q, z = sin(a) * q; if (D.every(d => hypot(d[0] - x, d[1] - z) > 15.5)) D.push([x, z, 3.7 + r() * 1.3]) }
    const wys = (x, z) => { const q = hypot(x, z); let h = 1.5 + .8 * szum(x / 11 + 9, z / 11 + 9); for (let i = 0; i < D.length; i++) { const d = hypot(D[i][0] - x, D[i][1] - z), R = D[i][2]; if (d < R * 2.6) { const t = d / R; h += .9 * exp(-(((t - 1.55) / .5) ** 2)) - (i ? 7.5 : 9) * (1 - gl(.55, 1.28, t)) } } const o = komorka(x / KAFEL, z / KAFEL); return (h + .42 * o.h) * 1 - 9 * gl(48, 64, q) };
    const M = Math.round(200 * rozdz), Rg = [4.35]; while (Rg[Rg.length - 1] < 64) { const q = Rg[Rg.length - 1]; Rg.push(q + max(.34, q * .034) / rozdz) } const n = Rg.length, N = n * (M + 1), po = new Float32Array(3 * N), no = new Float32Array(3 * N), ta = new Float32Array(4 * N), uv = new Float32Array(3 * N), os = new Float32Array(4 * N), ba = new Float32Array(4 * N), mi = new Float32Array(4 * N), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) for (let j = 0; j <= M; j++) { const a = j / M * TAU, q = i * (M + 1) + j, x = cos(a) * Rg[i], z = sin(a) * Rg[i], y = wys(x, z), e = .12, dx = (wys(x + e, z) - wys(x - e, z)) / (2 * e), dz = (wys(x, z + e) - wys(x, z - e)) / (2 * e); po.set([x, y, z], 3 * q); v.set(-dx, 1, -dz).normalize().toArray(no, 3 * q); v.set(1, dx, 0).normalize().toArray(ta, 4 * q); uv.set([x, z, y], 3 * q); os.set([0, 1, 0, 0], 4 * q); const g = gl(-8, .6, y); ba.set([lerp(.72, 1, g), lerp(.5, 1, g), lerp(.55, 1, g), 1], 4 * q); mi.set([0, lerp(.35, 1, g), .7, 0], 4 * q) }
    const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; ix.push(a, b, c, b, d, c) } const ge = new THREE.BufferGeometry(), A = (k, x, y) => ge.setAttribute(k, new THREE.BufferAttribute(x, y)); A('position', po, 3); A('normal', no, 3); A('aT', ta, 4); A('aUv', uv, 3); A('aOs', os, 4); A('aBar', ba, 4); A('aMix', mi, 4); ge.setIndex(ix); ge.computeBoundingSphere(); return ge;
  },
  barwa(s, th, i, k, m) { const g = cl(1 - i.zag * .5, .6, 1); k[0] = k[1] = k[2] = g; m[2] = .8; m[1] = cl(m[1] * lerp(.7, 1, gl(0, 5, s)), 0, 1) },
  karty: [{ karta: 'k-proba-dolek', s: 8, th: -.8 }, { karta: 'k-proba-okladzinowe', s: 27, th: .8 }, { karta: 'k-proba-glowne', s: 47, th: -.8 }],
  wejscia: [{ id: 'w-glab', n: 'w głąb ściany', s: 53, th: .95, cel: 'sciana', przycisk: 'Przeciśnij się w głąb ściany' }],
};
