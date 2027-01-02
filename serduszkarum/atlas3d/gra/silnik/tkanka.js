// Materiały: wspólne światło (klucz + latarenka + otoczenie + prześwit), mgła z poświatą w głębi, wilgotny połysk, cień maskotki.
import * as THREE from 'three'; import { kafle } from './kafle.js';
const v3 = (...a) => new THREE.Vector3(...a), kol = h => { const c = new THREE.Color(h); return v3(c.r, c.g, c.b) }; export const barwa = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b] };
// wspólne zmienne świata (jedna kopia dla wszystkich materiałów)
export const W = { uCzas: { value: 0 }, uOkno: { value: 0 }, uMask: { value: v3() }, uCien: { value: .5 }, uKlucz: { value: v3(.3, .8, .4).normalize() }, uGora: { value: v3(0, 1, 0) }, uLat: { value: v3(0, 3, 0) }, uCel: { value: v3(0, 0, -1) }, uMgla: { value: kol('#f0a08c') }, uGlow: { value: kol('#ffdcb8') }, uGest: { value: .03 }, uNieboG: { value: kol('#ffd9cc') }, uNieboD: { value: kol('#a03a44') }, uKolKlucz: { value: kol('#fff0dc') }, uKolLat: { value: kol('#ffd9a8') }, uWodaK: { value: kol('#c9c25a') }, uPodWoda: { value: 0 }, uSok: { value: 0 }, tRozne: { value: null }, uEksp: { value: 1.25 }, uKontr: { value: .50 } };
export const nastroj = o => { for (const k in o) typeof o[k] == 'number' ? W[k].value = o[k] : W[k].value.copy(kol(o[k])) };
export const GLSL_ODK = `uniform vec4 uFale[4]; float zwez(float s, float th, out float pch){ float f=1.; pch=0.; for(int i=0;i<4;i++){ vec4 w=uFale[i]; float x=(s-w.x)*w.y; if(w.z>0. && abs(x)<3.){ float e=exp(-x*x); float a=w.z*e*(1.+w.w*.22*cos(th*7.)); f*=1.-a; pch+=2.*x*w.y*a; } } return max(f,.03); }\n`;
export const GLSL_SW = `uniform vec3 uMask,uKlucz,uGora,uLat,uCel,uMgla,uGlow,uNieboG,uNieboD,uKolKlucz,uKolLat,uWodaK; uniform float uCzas,uCien,uGest,uPodWoda,uSok,uEksp,uKontr; uniform sampler2D tRozne;
vec3 swiatlo2(vec3 a, vec3 N, vec3 Nw, vec3 V, vec3 P, float ao, float mokro, float prze){
  float h=dot(N,uGora)*.5+.5, d=dot(N,uKlucz), w=max((d+.4)/1.4,0.); w*=w; { float cg=1.-min(ao,1.); a*=mix(vec3(1.),vec3(.96,.70,.74),min(1.,cg*1.25)); } // w zagłębieniach światło przechodzi przez tkankę: cień jest ciepły i nasycony, a nie szary
  vec3 c=a*(mix(uNieboD*.62,uNieboG*.60,h*h*(3.-2.*h))*ao*ao+uKolKlucz*w*mix(.30,1.,ao)*1.45);
  c+=a*vec3(1.,.30,.22)*prze*smoothstep(-.9,.05,d)*smoothstep(.55,-.05,d)*.55*ao;
  vec3 l=uLat-P; float q=dot(l,l); l*=inversesqrt(q); float at=1./(1.+q*.035);
  c+=a*uKolLat*max(dot(N,l)*.8+.2,0.)*at*ao*1.0;
  float nv=max(dot(N,V),0.), fr=(1.-nv)*(1.-nv)*(1.-nv); c+=a*prze*fr*uNieboG*.9*ao;
  vec3 R=reflect(-V,Nw); float okno=smoothstep(.25,.95,dot(R,uGora)), p2=max(dot(Nw,normalize(uKlucz+V)),0.), q2=max(dot(Nw,normalize(l+V)),0.); p2*=p2; q2*=q2; float p4=p2*p2, p16=p4*p4, q16=q2*q2; p16*=p16; q16*=q16; q16*=q16; float sp=p16*p16, sl=q16*q16; sp*=sp; sp*=sp*p2; sl*=sl*q16*at; // potęgi 130, 80 i 22
  c+=mokro*ao*(uNieboG*okno*(.045+.55*fr)+uKolKlucz*(sp*1.25+p16*p4*p2*.11)+uKolLat*sl*1.1);
  float cd=length(P-uMask); c*=1.-uCien*exp(-cd*cd*2.6); return c; }
vec3 swiatlo(vec3 a, vec3 N, vec3 V, vec3 P, float ao, float mokro, float prze){ return swiatlo2(a,N,N,V,P,ao,mokro,prze); }
vec3 zamgl(vec3 c, vec3 P){ vec3 D=P-cameraPosition; float d=length(D); D/=d; float g=max(dot(D,uCel),0.); float g3=g*g*g, g7=g3*g3*g; vec3 m=uMgla*mix(vec3(.66,.52,.58),vec3(1.06,1.04,1.02),smoothstep(-.75,.55,dot(D,uGora)))+uGlow*(g7*g7*.50+g3*.14); float xg=d*uGest, sg=sqrt(xg), f=1.-exp(-xg*sg*sqrt(sg)); if(f>.45){ vec2 ts=textureLod(tRozne,D.xy*.55+D.zx*vec2(.38,.30)+vec2(uCzas*.0045,-uCzas*.003),2.).rg; float sm=smoothstep(.30,.72,ts.r*.8+ts.g*.2); m*=mix(vec3(1.),mix(vec3(.70,.58,.66),vec3(1.30,1.24,1.17),sm),smoothstep(.45,.90,f)); } // w dali płyną miękkie smugi
  if(uPodWoda>0.){ float e=1.-exp(-d*.085); c=mix(c,c*uWodaK*1.25,uPodWoda*min(1.,d*.10)); m=mix(m,uWodaK*.92+uGlow*pow(g,5.)*.30,uPodWoda*.8); f=mix(f,max(f,e*.92),uPodWoda);
    if(uSok>0.){ float gr=dot(D,uGora), q=uPodWoda*uSok, x=d/2.8; vec3 ms=uWodaK*mix(vec3(.60,.52,.46),vec3(1.04,1.03,1.02),smoothstep(-.75,.85,gr))+uGlow*(pow(max(gr,0.),4.)*.16+pow(g,6.)*.10); m=mix(m,ms,q); f=mix(f,max(f,1.-exp(-x*x)),q); } } return mix(c,m,f); } // uSok: gęsty, mętny sok żołądkowy – świetlista mgła, jaśniejsza ku powierzchni
vec3 wyjscie(vec3 c){ c=1.-exp(-c*uEksp); c=mix(c,c*c*(3.-2.*c),uKontr*min(c*3.,1.)); /* kontrast bez gaszenia najciemniejszych miejsc */ float l=dot(c,vec3(.3,.59,.11)); return max(mix(vec3(l),c,1.16),0.); }
`;
const VERT = `attribute vec4 aT,aOs,aBar,aMix; attribute vec3 aUv;
#ifdef PLYN
attribute float aPoz; varying float vPoz;
#endif
varying vec3 vP,vN,vT,vBar,vUv; varying vec4 vMix; varying float vTh;
void main(){ float pch; float f=zwez(aUv.z,aOs.w,pch); vec3 os=position+aOs.xyz; vec3 p=os-aOs.xyz*f; float R=length(aOs.xyz);
 vec3 N=normalize(normal), T=normalize(aT.xyz); N=normalize(N+T*R*pch*f*step(.001,pch*pch)); T=normalize(T-N*dot(N,T));
 vec4 w=modelMatrix*vec4(p,1.); mat3 m=mat3(modelMatrix); vP=w.xyz; vN=normalize(m*N); vT=normalize(m*T); vBar=aBar.rgb*aBar.rgb; vMix=aMix; vUv=aUv; vTh=aOs.w;
 #ifdef PLYN
 vPoz=aPoz;
 #endif
 gl_Position=projectionMatrix*viewMatrix*w; }`;
/** Ściana. kafel/kafel2: mapy powierzchni (kafel2 mieszany przez aMix.a), skala: ile kafli na jednostkę uv, tresc: wstawka GLSL (zmienia alb, N, mokro, prze, ao). */
/** prześwit na linii wzroku: ząb, dziąsło, krtań – a gdy ściana zaciska się na maskotce (uOkno → 1), także ona – robi się sitem, tylko wokół maskotki i tylko gdy naprawdę coś zasłania */
export const GLSL_OKNO = 'uniform float uOkno; void okno(vec3 p){}\n'; // dawne „okno” wokół maskotki: zastąpione przez KOLO w gra.js (jedno dla wszystkich materiałów)
export function materialSciany(o = {}) {
  const u = { ...W, uFale: { value: o.fale || [0, 1, 2, 3].map(() => new THREE.Vector4(-999, 1, 0, 0)) }, tA: { value: o.kafel ? kafle[o.kafel]() : null }, tB: { value: kafle[o.kafel2 || o.kafel || 'pola']() }, tC: { value: o.kafel3 ? kafle[o.kafel3]() : null }, uSk: { value: new THREE.Vector4(o.skala || .125, o.skala2 || o.skala || .125, o.sila ?? 1, o.sila2 ?? o.sila ?? 1) }, uZbl: { value: 0 }, uZblM: { value: 0 }, uBrz: { value: o.brzeg || v3(1, .5, .44) }, uDziury: { value: [0, 1, 2].map(() => new THREE.Vector4(-999, 0, 0, 0)) }, uObw: { value: o.obwod || 24 }, uFar: { value: kol(o.rowek || '#a8323c') }, ...(o.zmienne || {}) }; u.tRozne.value ||= kafle.rozne();
  return new THREE.ShaderMaterial({ uniforms: u, side: o.strona ?? THREE.FrontSide, defines: { ...(o.plyn ? { PLYN: 1 } : {}), ...(o.kafel3 ? { ZBLIZ: 1 } : {}), ...(o.kafel2 ? { DWA: 1 } : {}), ...(o.dziury ? { DZIURY: 1 } : {}), ...(o.def || {}) }, vertexShader: GLSL_ODK + VERT, fragmentShader: `${GLSL_SW} uniform sampler2D tA,tB,tC; uniform vec4 uSk; uniform float uZbl,uZblM,uObw;${o.kafel3 ? ' uniform vec3 uBrz;' : ''} uniform vec4 uDziury[3]; uniform vec3 uFar;
#ifdef PLYN
varying float vPoz;
#endif
varying vec3 vP,vN,vT,vBar,vUv; varying vec4 vMix; varying float vTh;
${GLSL_OKNO}${o.funkcje || ''}
void main(){ if(uOkno>.01) okno(vP); vec3 V=normalize(cameraPosition-vP), N=normalize(vN), T=normalize(vT-N*dot(vN,vT)), B=cross(T,N); float ao=vMix.g, mokro=.55+.45*vMix.b, prze=vMix.b; vec3 alb=vBar,Nw=N; float brzeg=0., odl=length(cameraPosition-vP);
 #ifdef DZIURY
 for(int i=0;i<3;i++){ vec4 z=uDziury[i]; if(z.z>0.){ vec2 d=vUv.xy-z.xy; d.y-=uObw*floor(d.y/uObw+.5); float a=length(d*vec2(1.,z.w)); if(a<z.z) discard; brzeg=max(brzeg,smoothstep(z.z*2.1,z.z,a)); } }
 #endif
 vec4 t=vec4(.5,.5,.5,0.); float w=vMix.a;
 #ifndef BEZKAFLA
 t=texture2D(tA,vUv.xy*uSk.x); vec2 nn=(t.xy-.5)*2.*uSk.z;
 #ifdef DWA
 vec4 b=texture2D(tB,vUv.xy*uSk.y); nn=mix(nn,(b.xy-.5)*2.*uSk.w,w); t=mix(t,b,w);
 #endif
 Nw=normalize(N+(T*nn.x+B*nn.y)*.45); N=normalize(N+T*nn.x+B*nn.y);
 #endif
 vec2 uO=vec2(1.,1./uObw); vec4 r=texture2D(tRozne,vUv.xy*vec2(.031,1.)*uO), r2=texture2D(tRozne,vUv.xy*vec2(.12,floor(uObw*.13+.5))*uO);
 ${o.tresc || `float gz=smoothstep(.12,.62,t.b); alb=mix(alb*mix(vec3(1.),uFar*1.9,.24),alb*1.04,gz); alb*=.80+.42*r.r; alb=mix(alb,alb*vec3(.92,.50,.56),r2.b*.42*smoothstep(.35,.7,r.r)); ao*=mix(.92,1.02,gz); prze*=.6+.8*r.r;`}
 #ifdef ZBLIZ
 if(uZbl>0.){ vec4 z=texture2D(tC,vUv.xy*uZbl); N=normalize(N+(T*(z.x-.5)+B*(z.y-.5))*1.7); ao*=mix(.45,1.,smoothstep(.1,.6,z.b)); alb=mix(alb,uBrz*(.75+.5*r2.r),uZblM); alb=mix(alb*uFar*.9,alb,smoothstep(.0,.55,z.b)); }
 #endif
 brzeg*=1.-uZblM; alb=mix(alb,alb*uFar*.55,brzeg); ao*=1.-.55*brzeg;
 #ifdef PLYN
 float pod=smoothstep(.12,-.05,vPoz), kau=0.; mokro=mix(mokro,.3,pod); if(pod>.01) kau=texture2D(tRozne,vUv.xy*.11+vec2(uCzas*.02,uCzas*.013)).a*texture2D(tRozne,vUv.xy*.083-vec2(uCzas*.017,uCzas*.021)).a; alb=mix(alb,alb*mix(vec3(1.),uWodaK*1.5,.40),pod); 
 #endif
 vec3 c=swiatlo2(alb,N,Nw,V,vP,ao,mokro,prze);
 #ifdef PLYN
 c+=pod*kau*uKolKlucz*alb*2.6*max(dot(N,uGora),0.); c+=smoothstep(.16,.02,abs(vPoz-.03))*vec3(.10,.09,.05);
 #endif
 ${o.po || ''}
 gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);
 #include <colorspace_fragment>
}` });
}
/** Tło za wszystkim: ta sama mgła i poświata, więc koniec widoczności nie ma krawędzi. */
export function tlo() { const m = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.ShaderMaterial({ uniforms: W, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; gl_Position.z=gl_Position.w*.99999; }`, fragmentShader: GLSL_SW + `varying vec3 vP; void main(){ gl_FragColor=vec4(zamgl(uMgla,cameraPosition+normalize(vP-cameraPosition)*400.),1.);\n#include <colorspace_fragment>\n}` })); m.renderOrder = 9; /* rysowane po ścianach, na samym końcu głębi: liczy się tylko tam, gdzie nic go nie zasłania */ m.frustumCulled = false; return m }
/** rozsiew ustępuje: 0 = kosmek leży (stoi tuż przy kamerze albo na drodze jej wzroku do maskotki), 1 = stoi normalnie. b – nasada, m – kierunek (jednostkowy), H – wysokość; wymaga uniform uGora */
export const GLSL_USTAP = `float ustap(vec3 b, vec3 m, float H){ vec3 o=b+m*H*.55-cameraPosition, c=uGora*.55-cameraPosition; float t=clamp(dot(o,c)/max(dot(c,c),.01),0.,.90), d=length(o-c*t), z=max(0.,H-.35)*.5; return min(smoothstep(.30+z,.85+z,d),smoothstep(.55+z,1.30+z,length(o))); }\n`;
/** Kosmki (jedno rysowanie na odcinek i poziom szczegółu): kołyszą się, rozchylają przed maskotką. */
export function materialKosmkow(o = {}) {
  return new THREE.ShaderMaterial({ uniforms: { ...W, uFale: { value: o.fale }, uK1: { value: kol(o.dol || '#b8434a') }, uK2: { value: kol(o.gora || '#ffc2a4') }, uZlot: { value: kol('#f3c35c') }, uNiv: { value: 1 } }, side: THREE.FrontSide,
    vertexShader: GLSL_ODK + `uniform vec3 uMask; uniform float uCzas; attribute vec4 aI0,aI1,aI2,aI3; varying vec3 vP,vN; varying vec4 vI; varying float vH;
void main(){ float t=position.y, pch; vec3 n=normalize(aI1.xyz); float f=zwez(aI2.w,0.,pch); vec3 baza=aI0.xyz+aI3.xyz*(1.-f)*aI2.z; vec3 x=normalize(cross(n,vec3(.31,.77,.55))), z=cross(n,x); float c=cos(aI2.x), s=sin(aI2.x); vec3 X=x*c+z*s, Z=z*c-x*s;
 float h=aI1.w, w=aI0.w; vec3 p=baza+(X*position.x+Z*position.z)*w+n*t*h; vec3 N=normalize(X*normal.x+Z*normal.z+n*normal.y*.55);
 vec4 b=modelMatrix*vec4(baza,1.), q=modelMatrix*vec4(p,1.); vec3 m=normalize(mat3(modelMatrix)*n); float H=length(mat3(modelMatrix)*n)*h; float fa=aI2.x*3.+dot(b.xyz,vec3(.9,.7,.8));
 vec3 od=normalize(mat3(modelMatrix)*X)*sin(uCzas*1.6+fa)*.10+normalize(mat3(modelMatrix)*Z)*cos(uCzas*1.15+fa*1.7)*.08; vec3 d=b.xyz-uMask; d-=m*dot(d,m); float l=length(b.xyz-uMask), nac=smoothstep(1.05,.25,l); od+=normalize(d+1e-4)*nac*1.15; q.xyz+=(od*t*t-m*nac*t*t*.42)*H;
 vP=q.xyz; vN=normalize(mat3(modelMatrix)*N+od*.6*t); vI=vec4(t,aI2.y,aI2.x,nac); vH=pch; gl_Position=projectionMatrix*viewMatrix*q; }`,
    fragmentShader: GLSL_SW + `uniform vec3 uK1,uK2,uZlot; varying vec3 vP,vN; varying vec4 vI; varying float vH; void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float t=vI.x; vec3 a=mix(uK1*.55,uK1*1.35,smoothstep(0.,.45,t)); a=mix(a,uK2,smoothstep(.25,1.05,t)); a*=.74+.42*vI.y; float ao=mix(.22,1.,smoothstep(0.,.8,t));
 float gob=smoothstep(.80,.9,texture2D(tRozne,vec2(vI.z*2.1+dot(N,vec3(.5,.2,.7))*.35,t*.45+vI.y)).g); a=mix(a,vec3(1.,.95,.86),gob*.55*smoothstep(.1,.4,t));
 vec3 c=swiatlo(a,N,V,vP,ao,.75,1.); float nv=max(dot(N,V),0.); c+=vec3(1.,.25,.2)*pow(nv,2.)*.10*ao; c+=uGlow*pow(1.-nv,2.)*.42*ao*a; c=mix(c,c*vec3(1.08,.86,.86),.6*(1.-nv)*t); gl_FragColor=vec4(zamgl(wyjscie(c),vP),1.);
 #include <colorspace_fragment>
}` });
}
/** bryła kosmka: listek (dwunastnica) albo palec; w: spłaszczenie; boki × piętra */
export function bryla_kosmka(boki, T, plaski = .55, szer = .5, garb = .12) { // T: wysokości pięter
  const p = [], n = [], ix = [], pr = t => szer * (t < .5 ? .90 + .16 * t : .98 * Math.sqrt(Math.max(0, 1 - ((t - .5) / .5) ** 3.4))) * (1 + .35 * Math.exp(-t * 11));
  for (const t of T) { const r = pr(t), sp = Math.max(0, (pr(t - .02) - pr(t + .02)) / .04) * .55; for (let j = 0; j < boki; j++) { const a = j / boki * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); p.push(x * r + garb * t * t, t, z * r * plaski); const nx = x * plaski, l = Math.hypot(nx, z) || 1; n.push(nx / l, sp, z / l) } }
  p.push(garb, .985, 0); n.push(.1, 2.2, 0); const pi = T.length, top = pi * boki; for (let i = 0; i < pi; i++) for (let j = 0; j < boki; j++) { const a = i * boki + j, b = i * boki + (j + 1) % boki; if (i < pi - 1) ix.push(a, b, a + boki, b, b + boki, a + boki); else ix.push(a, b, top) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
}
/** Ciecz: poziome lustro w ramie rury; głębokość na brzegu miękko znika. o.gesty (0–1) = nieprzezroczysty, mętny sok: gładki mus z pianką i bąbelkami przy brzegu (< 1: rzednie). */
export function materialCieczy(o = {}) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, defines: o.gesty ? { GESTY: 1 } : {}, uniforms: { ...W, uK: { value: kol(o.barwa || '#c8bf55') }, uGe: { value: o.gesty || 0 }, uSk: { value: o.skala || .14 } }, vertexShader: `attribute float aGl; attribute vec2 aUw; attribute vec3 aGora; uniform float uCzas; varying vec3 vP,vG0; varying float vG; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vG=aGl; vU=aUw; vG0=normalize(mat3(modelMatrix)*aGora); gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + `uniform vec3 uK; uniform float uSk,uGe; varying vec3 vP,vG0; varying float vG; varying vec2 vU;
#ifdef GESTY
 vec2 los(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.xx+p.yx)*p.xy); }
 /** bąbelki: komórki siatki, każdy powoli rośnie i pęka; zwraca (krążek, połysk) */
 vec2 bable(vec2 u, float gdzie){ vec2 i=floor(u), f=fract(u)-.5; vec2 h=los(i), h2=los(i+17.); float cykl=fract(uCzas*(.05+.06*h2.x)+h2.y), r=(.12+.24*h.x)*smoothstep(0.,.35,cykl)*step(cykl,.96)*step(1.-gdzie,h2.x); vec2 q=f-(h-.5)*.45; float d=length(q); if(r<.02) return vec2(0.); return vec2(smoothstep(r,r*.80,d)*(.45+.55*smoothstep(r*.35,r*.95,d)), smoothstep(r*.32,0.,length(q-vec2(-.32,.36)*r))); }
#endif
 void main(){ if(vG<0.) discard; vec3 V=normalize(cameraPosition-vP), G=normalize(vG0); if(dot(G,V)<0. && uPodWoda<.4) discard; float od=length(cameraPosition-vP), zan=1./(1.+od*.10); vec2 a=texture2D(tRozne,vU*uSk+vec2(uCzas*.018,uCzas*.011)).rg, b=texture2D(tRozne,vU*uSk*2.3-vec2(uCzas*.022,-uCzas*.015)).rg; vec2 n=(a+b-1.); 
 vec2 md=vP.xz-uMask.xz; float ml=length(vP-uMask); vec3 T1=normalize(cross(G,vec3(.37,.21,.9))),T2=cross(G,T1); float fala=sin(ml*7.-uCzas*7.)*exp(-ml*1.1)*.5; vec3 N=normalize(G+T1*(n.x*.5*zan+fala*.4)+T2*(n.y*.5*zan+fala*.4)); float strona=sign(dot(G,V)); if(strona<0.) N=-N;
 float fr=pow(1.-max(dot(N,V),0.),4.); vec3 R=reflect(-V,N); float okno=smoothstep(.2,.9,abs(dot(R,G))), sp=pow(max(dot(N,normalize(uKlucz+V)),0.),160.); vec3 l=normalize(uLat-vP); float sl=pow(max(dot(N,normalize(l+V)),0.),90.)/(1.+dot(uLat-vP,uLat-vP)*.03);
 vec3 c=uK*(uNieboG*.40+.10)+uK*uKolKlucz*.25+(uNieboG*okno*.45+uMgla*.75)*fr+uKolKlucz*sp*.75+uKolLat*sl*.5; float g=smoothstep(0.,.9,vG); float pian=smoothstep(.17,.02,vG)*(.35+.65*smoothstep(.45,.7,a.r)); c=mix(c,uNieboG*1.25,pian*.40);
 float al;
 #ifdef GESTY
 { vec2 q=vU*.95; q+=.75*sin(q.yx*.62+uCzas*.16+a.rg*.8); vec2 sf=.62*zan*1.35*vec2(cos(q.x*1.05+uCzas*.42)*.6+cos(dot(q,vec2(.62,1.24))+uCzas*.31)*.5, cos(q.y*.92-uCzas*.36)*.6+cos(dot(q,vec2(-1.12,.74))-uCzas*.27)*.5); // spokojna, gęsta fala
   vec3 M=normalize(G+T1*(sf.x*.55+fala*.22)+T2*(sf.y*.55+fala*.22)); float st=strona; if(st<0.) M=-M;
   float nv=max(dot(M,V),0.), wr=dot(st<0.?-M:M,uKlucz)*.5+.5, brz=smoothstep(1.2,.1,vG), h2=max(dot(M,normalize(uKlucz+V)),0.); vec3 li=normalize(uLat-vP);
   vec3 k2=mix(uK*vec3(.97,.84,.70),uK*vec3(1.09,1.10,1.16),smoothstep(-.9,.9,sf.x+sf.y)); // fale: ciepłe doliny, jaśniejsze grzbiety
   c=k2*(uNieboG*.36+uKolKlucz*wr*wr*.62)+uK*uKolLat*max(dot(M,li),0.)*.16/(1.+dot(uLat-vP,uLat-vP)*.03);
   c+=uKolKlucz*(pow(h2,22.)*.24+pow(h2,150.)*.34)+uNieboG*smoothstep(.1,.95,dot(reflect(-V,M),G))*.05+uNieboG*pow(1.-nv,4.)*.16;
   float pia=smoothstep(.70,.05,vG+(a.r-.5)*.7); vec2 bb=bable(vU*3.2,brz*.85), b2=bable(vU*6.5+9.,brz); float bx=max(bb.x,b2.x*.8); c=mix(c,vec3(1.22,1.06,.80),pia*.75); c=mix(c,uK*vec3(1.12,1.10,1.06)*1.12,bx*.55)+vec3(1.,.97,.88)*max(bb.y,b2.y*.7)*.45;
   if(st<0.) c=uK*1.15+uGlow*(.22+.30*pow(nv,3.)+.12*(sf.x+sf.y)); // od spodu: jasny sufit prowadzi do powierzchni
   al=mix(smoothstep(0.,.55,vG)*.80,1.,uGe)*smoothstep(0.,.05,vG)*smoothstep(0.,.03,abs(dot(G,V))); if(st<0.) al*=.90; else { vec3 L0=normalize(uGora*.45-cameraPosition); float od2=length(cross(V,L0))*length(cameraPosition); al*=1.-.62*smoothstep(1.05,.45,od2)*smoothstep(.72,1.05,dot(vP,G)); al*=1.-.46*smoothstep(.40,.92,dot(G,V))*smoothstep(16.,6.,od); } /* zanurzoną maskotkę widać przez cieńszą warstwę */ /* patrząc stromo z góry widać przez sok dno, a nie samą taflę na całym ekranie */ c=zamgl(wyjscie(c),vP); gl_FragColor=vec4(c,al); }
 #else
 al=mix(.08,.46,g); al=max(al,fr*.85)*smoothstep(0.,.06,vG); al=max(al,pian*.35); al*=smoothstep(0.,.16,dot(G,V)); if(strona<0.) al=.35+.4*fr; c=zamgl(wyjscie(c),vP); gl_FragColor=vec4(c,min(1.,al+min(.5,sp*.5+sl*.4)));
 #endif
 #include <colorspace_fragment>
}` });
}
/** Drobinki w powietrzu/cieczy: pudełko zawija się wokół maskotki, zero pracy procesora. */
export function drobinki(ile = 130, bok = 16) {
  const p = new Float32Array(ile * 3), q = new Float32Array(ile); for (let i = 0; i < ile; i++) { p[3 * i] = Math.random(); p[3 * i + 1] = Math.random(); p[3 * i + 2] = Math.random(); q[i] = Math.random() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aQ', new THREE.BufferAttribute(q, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...W, uBok: { value: bok }, uPrzes: { value: v3() }, uPx: { value: 500 }, uK: { value: kol('#ffe6c4') }, uIle: { value: 1 } }, vertexShader: `attribute float aQ; uniform float uBok,uCzas,uPx; uniform vec3 uPrzes,uGora; varying float vA; void main(){ vec3 p=fract(position+uPrzes+vec3(sin(uCzas*.21+aQ*40.),cos(uCzas*.17+aQ*31.),sin(uCzas*.13+aQ*23.))*.03+uGora*uCzas*.006*(.4+aQ)); p=(p-.5)*uBok; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; vA=smoothstep(uBok*.5,uBok*.3,length(p))*smoothstep(.6,2.,d)*(.35+.65*pow(.5+.5*sin(uCzas*(.8+aQ)+aQ*60.),3.)); gl_PointSize=uPx*(.018+.032*aQ*aQ*aQ)/max(d,.5); }`,
    fragmentShader: `varying float vA; uniform vec3 uK; uniform float uIle; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.0,r); gl_FragColor=vec4(uK,(a*a*.55+smoothstep(.35,.1,r)*.5)*vA*uIle*.8);\n#include <colorspace_fragment>\n}` }); const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}
