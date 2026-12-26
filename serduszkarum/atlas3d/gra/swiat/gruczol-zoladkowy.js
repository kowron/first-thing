// Wnętrze dołeczka i gruczołu żołądkowego właściwego (1 jednostka = wysokość maskotki ≈ 8 µm, tyle co krwinka czerwona).
// Tunel zamknięty dookoła, zbudowany z komórek: śluzowe powierzchniowe → macierzyste (cieśń) → śluzowe szyjki i okładzinowe → główne, okładzinowe i dokrewne (dno).
import * as THREE from 'three'; import { Rura, szum, cl, gl, lerp, TAU, ziarno } from '../silnik/rura.js'; import { komorka, kafle, GLSL_KRATA } from '../silnik/kafle.js'; import { W, barwa, materialSciany } from '../silnik/tkanka.js'; import { siatkiRury, siatkaPozniej, pusta } from '../silnik/pozniej.js'; import ROZ from '../tresc/rozmieszczenie.json';
const { cos, sin, hypot, min, max, exp, abs, floor, PI } = Math; export const KAFEL = 18; // jednostek na kafel z komórkami 10×10
export const GLSL_KOM = GLSL_KRATA + `uniform sampler2D tKom; uniform vec3 uBrz; uniform float uWar;
struct Kom{ vec3 k,j,z; float gj,rj,pl,zi,sw; };
Kom typKom(float s,float id){ Kom q; float duza=step(.72,id);
  // śluzowa powierzchniowa: jasna, spieniona, jądro przy podstawie
  q.k=vec3(1.,.50,.44); q.j=vec3(.46,.12,.44); q.z=vec3(1.,.84,.74); q.gj=.55; q.rj=.40; q.pl=.8; q.zi=.55; q.sw=.10;
  if(uWar>.5){ // gruczoły śluzowe odźwiernika i wpustu: głębokie dołeczki, kręte cewki z jasnych komórek śluzowych, w odźwierniku dużo komórek G (gastryna, złote) i D (somatostatyna, zielonkawe)
   if(s>24.&&s<29.){ q.k=vec3(.50,.50,.92); q.j=vec3(.20,.09,.50); q.z=q.k; q.gj=.25; q.rj=.50; q.zi=0.; q.sw=.06; }
   else if(s>=29.){ q.k=vec3(.93,.62,.80); q.j=vec3(.42,.16,.52); q.z=vec3(1.,.92,.97); q.gj=.95; q.rj=.32; q.zi=.85; q.sw=.05; }
   if(s>26.&&id>.12&&id<(uWar<1.5?.24:.15)){ q.k=vec3(1.,.60,.14); q.j=vec3(.44,.12,.18); q.z=vec3(1.,.28,.06); q.gj=.3; q.rj=.38; q.zi=1.; q.sw=.17; }
   if(uWar<1.5&&s>26.&&id>=.24&&id<.30){ q.k=vec3(.46,.78,.62); q.j=vec3(.10,.28,.32); q.z=vec3(.10,.52,.44); q.gj=.3; q.rj=.38; q.zi=1.; q.sw=.15; }
   return q; }
  if(s>14.&&s<19.5){ q.k=vec3(.50,.50,.92); q.j=vec3(.20,.09,.50); q.z=q.k; q.gj=.25; q.rj=.50; q.zi=0.; q.sw=.06; }          // macierzyste
  else if(s>=19.5&&s<31.){ q.k=vec3(.90,.48,.72); q.j=vec3(.36,.12,.50); q.z=vec3(1.,.82,.94); q.gj=.5; q.rj=.36; q.zi=.6; }        // śluzowe szyjki
  else if(s>=31.){ q.k=vec3(.30,.22,.74); q.j=vec3(.15,.05,.36); q.z=vec3(.74,.55,1.); q.gj=.45; q.rj=.42; q.zi=.75; q.sw=.05; }          // główne
  float okl=duza*step(17.5,s)*(1.-step(52.,s)*step(.86,id)); if(okl>.5){ q.k=vec3(1.,.19,.24); q.j=vec3(.27,.04,.32); q.z=vec3(1.,.52,.44); q.gj=.30; q.rj=.46; q.pl=1.; q.zi=.35; q.sw=.13; } // okładzinowe
  if(s>36.&&id>.135&&id<.20){ q.k=vec3(1.,.55,.12); q.j=vec3(.44,.12,.18); q.z=vec3(1.,.24,.06); q.gj=.3; q.rj=.38; q.zi=1.; q.sw=.16; }                                   // dokrewne
  return q; }
void komorki(vec2 uv,float sKier,float sPocz,vec3 V,vec3 T,vec3 B,inout vec3 N,inout vec3 Nw,inout vec3 alb,inout float ao,inout float mokro,inout float prze,out float swieci){
  vec4 k=krata(tKom,uv/${KAFEL.toFixed(1)}); vec2 of=k.xy*1.8; float e=k.z, id=k.w; float s=sPocz>-900.?(sKier+of.x):-1.; Kom q=typKom(s,id); vec2 p=-of;
  vec3 Vt=vec3(dot(V,T),dot(V,B),max(dot(V,N),.35)); vec2 par=Vt.xy/Vt.z; par*=min(1.,1.1/max(length(par),.01)); vec2 jt=(vec2(fract(id*17.3),fract(id*29.7))-.5)*.3;
  float ob=smoothstep(.0,.55,e); N=normalize(N+(T*p.x+B*p.y)*.42*(1.-.5*ob)); Nw=N;
  vec4 zz=texture2D(tRozne,uv*.17-par*.05+id), z2=texture2D(tRozne,uv*.40-par*.07); float ziar=smoothstep(.50,.64,z2.g); 
  vec3 c=mix(q.k,q.z,ziar*q.zi*.7*smoothstep(.1,.5,e)); c*=.80+.42*zz.r; c=mix(c,q.z,smoothstep(.45,1.,e)*.28);
  vec2 pj=p-par*q.gj-jt; pj.x*=q.pl; float dj=length(pj), mk=smoothstep(.03,.16,e), jad=smoothstep(q.rj,q.rj*.84,dj)*mk, brz=(smoothstep(q.rj*1.35,q.rj*.95,dj)-smoothstep(q.rj,q.rj*.84,dj))*mk; float chr=.70+.6*smoothstep(.4,.7,texture2D(tRozne,pj*.30+id).g); 
  c=mix(c,q.z,brz*.45); c=mix(c,q.j*chr*1.35,jad*.90); float jd=smoothstep(.13,.08,length(pj-vec2(.08,.05))); c=mix(c,q.j*.35,jd*jad*.8);
  float gran=smoothstep(.13,.015,e); c=mix(c,c*vec3(.62,.26,.34),gran*.8); ao*=mix(.52,1.,smoothstep(0.,.34,e)); alb=c; prze=.95; mokro=.9*mk+.1; swieci=q.sw*(1.-gran)*(1.-jad*.8); }
`;
/** czasza ślepego dna: od ilu jednostek przed końcem, promień krzywizny, przesunięcie w kaflu komórek */
export const DNO = { z: 2.2, r: 3.4, x: 5.3, y: 3.1 };
export function materialKomorek(o = {}) {
  return materialSciany({ ...o, dziury: !o.lata, def: { BEZKAFLA: 1, ...(o.def || {}) }, zmienne: { tKom: { value: kafle.komorki() }, uBrz: { value: o.brzeg || new THREE.Vector3(1, .5, .44) }, uWar: { value: o.wariant || 0 }, uLK: { value: o.koniec || 1e6 } }, funkcje: GLSL_KOM + 'uniform float uLK;', tresc: `float sw; float zK=uLK-vUv.z; vec2 uvK=vUv.xy; vec3 TK=T,BK=B; float kK=zK-${DNO.z.toFixed(2)}-.26*sin(vTh*5.+1.)-.12*sin(vTh*11.); if(kK<0.){ /* ślepe dno: komórki ułożone na czaszy jak na dnie miseczki; dawniej zbiegały się promieniście w jeden punkt */ float ro=${DNO.r.toFixed(2)}*acos(clamp(1.-zK/${DNO.r.toFixed(2)},0.,1.)), cK=cos(vTh), sK=sin(vTh); uvK=ro*vec2(cK,sK)+vec2(${DNO.x.toFixed(2)},${DNO.y.toFixed(2)}); TK=-T*cK-B*sK; BK=-T*sK+B*cK; }
  komorki(uvK,vUv.z,${o.lata ? '-999.' : '0.'},V,TK,BK,N,Nw,alb,ao,mokro,prze,sw);  { float gK=smoothstep(.36,.04,abs(kK)); alb*=mix(vec3(1.),vec3(.34,.15,.25),gK*.94); sw*=1.-gK; } alb*=vBar; ${o.lata ? 'float kb=smoothstep(30.,58.,length(vUv.xy)+6.*(r.r-.5)); alb=mix(alb,uBrz*(.75+.5*r2.r),kb); Nw=N=normalize(mix(N,normalize(vN),kb)); ao=mix(ao,vMix.g,kb);' : ''}`, po: `c+=alb*sw*(1.6+.5*sin(uCzas*1.3+vUv.x*.4));` });
}
/** korzen: {poz (mm świata, liczby podwójne), kw} – ustawia silnik; tu tylko układ miejscowy: +Y = do światła żołądka, −Y = w głąb błony śluzowej, +Z = „góra” po wejściu */
export default {
  id: 'gruczol', n: 'Gruczoł żołądkowy właściwy', jedn: .008, lataR: 54, podpis: 'maskotka ma teraz wielkość krwinki', powrot: 'Wypłyń na powierzchnię', wroc: 'Wróć do gruczołu', koniec: -9, // jedn = mm na jednostkę
  zbuduj(jak, w) {
    const war = { odzwiernik: 1, wpust: 2 }[w.wariant] || 0, id = ['gruczol', 'gruczol-odzwiernikowy', 'gruczol-wpustowy'][war], n = [this.n, 'Gruczoł odźwiernikowy żołądka', 'Gruczoł wpustowy żołądka'][war], g = new THREE.Group(), ru = this.buduj(1, war), mat = materialKomorek({ obwod: ru.obwod, wariant: war, koniec: ru.L }), kl = w.kolor || [1, .5, .44], br = new THREE.Vector3(lerp(kl[0], 1, .45), lerp(kl[1], .52, .45), lerp(kl[2], .46, .45)), wM = w.mat?.uniforms; siatkiRury(ru, mat, 5, .25, 96, this.barwa, jak).forEach(m => g.add(m));
    const la = siatkaPozniej(pusta(materialKomorek({ lata: true, brzeg: br })), () => this.lata(jak)); g.add(la); if (wM?.uBrz) wM.uBrz.value.copy(br);
    return { id, koniec: war ? 12 : -9, ru, g, mat, karty: ROZ.filter(x => x.swiat == id), wejscia: war ? [] : this.wejscia.map(x => ({ ...x })), kraina: () => ({ n, k: this }), rysuj(G, S) { la.visible = G.sw.glowny || !!S.przej || G.s < 24 } };
  },
  nastroj: { uMgla: '#e98fa0', uGlow: '#ffd2c4', uGest: .046, uNieboG: '#ffd6da', uNieboD: '#7c2b58', uKolKlucz: '#ffeee4', uKolLat: '#ffdcb8', uWodaK: '#cfc45c' },
  buduj(gestosc = 1, war = 0) { const kre = war ? 2.1 : 1; let LK = 1e6;
    const os = []; for (let i = 0; i <= 24; i++) { const t = i / 24 * 62; os.push([1.9 * kre * sin(t / (war ? 8.5 : 13)) * gl(6, 24, t) + 3.2 * gl(44, 62, t) * sin((t - 44) / 13), -t - 2.55, 2.2 * kre * sin(t / (war ? 10 : 17) + .6) * gl(8, 26, t)]) }
    const rura = new Rura({ id: 'gruczol', os, gora: [0, 0, 1], wygladzR: 0, wygladzK: 0, krok: .2, obwod: KAFEL, miara: () => 1, r: (s, L) => { const b = [[0, 4.42], [2.5, 4.0], [8, 3.55], [14, 2.95], [18, 2.7], [30, 2.65], [44, 2.9], [56, 3.35], [64, 3.4]]; let i = 0; while (i < b.length - 2 && s > b[i + 1][0]) i++; const r = lerp(b[i][1], b[i + 1][1], gl(b[i][0], b[i + 1][0], s)), z = L - s; LK = L; return z < 3.4 ? r * Math.sqrt(max(.00001, 1 - (1 - z / 3.4) ** 2)) : r }, relief: (s, th) => { const z = LK - s, gz = z - DNO.z - .26 * sin(th * 5 + 1) - .12 * sin(th * 11), d = gz < 0, ro = d ? DNO.r * Math.acos(cl(1 - z / DNO.r)) : 0, o = d ? komorka((ro * cos(th) + DNO.x) / KAFEL, (ro * sin(th) + DNO.y) / KAFEL) : komorka(s / KAFEL, th / TAU + .5), duza = !war && o.id > .72 && s > 17.5 && !d; return (duza ? .72 : .46) * o.h * gl(0, 3, s) * gl(0, .42, abs(gz)) * gl(.01, .3, z) - .12 * gl(0, .2, z) } });
    rura.k.fill(1); for (let i = 0; i <= rura.n; i++) rura.su[i] = i * rura.ds; rura.margines = .34; return rura;
  },
  /** śluzówka wokół dołeczka: krajobraz komórek śluzowych z innymi dołeczkami; brzeg chowa się pod ścianę żołądka */
  *lata(rozdz = 1) {
    const r = ziarno(3), D = [[0, 0, 4.7]]; for (let i = 0; i < 900 && D.length < 40; i++) { const a = r() * TAU, q = Math.sqrt(r()) * 60, x = cos(a) * q, z = sin(a) * q; if (D.every(d => hypot(d[0] - x, d[1] - z) > 15.5)) D.push([x, z, 3.7 + r() * 1.3]) }
    const wys = (x, z) => { const q = hypot(x, z); let h = 1.5 + .8 * szum(x / 11 + 9, z / 11 + 9); for (let i = 0; i < D.length; i++) { const d = hypot(D[i][0] - x, D[i][1] - z), R = D[i][2]; if (d < R * 2.6) { const t = d / R; h += .9 * exp(-(((t - 1.55) / .5) ** 2)) - (i ? 7.5 : 9) * (1 - gl(.55, 1.28, t)) } } const o = komorka(x / KAFEL, z / KAFEL); return (h + .42 * o.h) * 1 - 2.6 * gl(50, 63, q) };
    const M = Math.round(200 * rozdz), Rg = [4.35]; while (Rg[Rg.length - 1] < 64) { const q = Rg[Rg.length - 1]; Rg.push(q + max(.34, q * .034) / rozdz) } const n = Rg.length, N = n * (M + 1), po = new Float32Array(3 * N), no = new Float32Array(3 * N), ta = new Float32Array(4 * N), uv = new Float32Array(3 * N), os = new Float32Array(4 * N), ba = new Float32Array(4 * N), mi = new Float32Array(4 * N), v = new THREE.Vector3();
    for (let i = 0; i < n; i++) { yield; for (let j = 0; j <= M; j++) { const a = j / M * TAU, q = i * (M + 1) + j, x = cos(a) * Rg[i], z = sin(a) * Rg[i], y = wys(x, z), e = .12, dx = (wys(x + e, z) - wys(x - e, z)) / (2 * e), dz = (wys(x, z + e) - wys(x, z - e)) / (2 * e); po.set([x, y, z], 3 * q); v.set(-dx, 1, -dz).normalize().toArray(no, 3 * q); v.set(1, dx, 0).normalize().toArray(ta, 4 * q); uv.set([x, z, y], 3 * q); os.set([0, 1, 0, 0], 4 * q); const g = gl(-8, .6, y); ba.set([lerp(.72, 1, g), lerp(.5, 1, g), lerp(.55, 1, g), 1], 4 * q); mi.set([0, lerp(.35, 1, g), .7, 0], 4 * q) } }
    const ix = []; for (let i = 0; i < n - 1; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = a + M + 1, d = c + 1; ix.push(a, b, c, b, d, c) } const ge = new THREE.BufferGeometry(), A = (k, x, y) => ge.setAttribute(k, new THREE.BufferAttribute(x, y)); A('position', po, 3); A('normal', no, 3); A('aT', ta, 4); A('aUv', uv, 3); A('aOs', os, 4); A('aBar', ba, 4); A('aMix', mi, 4); ge.setIndex(ix); ge.computeBoundingSphere(); return ge;
  },
  barwa(s, th, i, k, m) { const g = cl(1 - i.zag * .5, .6, 1); k[0] = k[1] = k[2] = g; m[2] = .8; m[1] = cl(m[1] * lerp(.7, 1, gl(0, 5, s)), 0, 1) },
  karty: [{ karta: 'k-proba-dolek', s: 8, th: -.8 }, { karta: 'k-proba-okladzinowe', s: 27, th: .8 }, { karta: 'k-proba-glowne', s: 47, th: -.8 }],
  wejscia: [{ id: 'w-glab', n: 'w głąb ściany', s: 53, th: .95, cel: 'sciana', przycisk: 'Przeciśnij się w głąb ściany' }, { id: 'do-okladzinowej', n: 'kanalik komórki okładzinowej', s: 31.1, th: -1.06, cel: 'komorka-okladzinowa', przycisk: 'Wejdź do kanalika komórki okładzinowej', zasieg: 2.6 }, { id: 'do-glownej', n: 'komórka główna', s: 45.5, th: -1.34, cel: 'komorka-glowna-wnetrze', przycisk: 'Wejdź do komórki głównej', zasieg: 2.6 }],
};
