// Materiały: wspólne światło (klucz + latarenka + otoczenie + prześwit), mgła z poświatą w głębi, wilgotny połysk, cień maskotki.
import * as THREE from 'three'; import { kafle } from './kafle.js';
const v3 = (...a) => new THREE.Vector3(...a), kol = h => { const c = new THREE.Color(h); return v3(c.r, c.g, c.b) }; export const barwa = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b] };
// wspólne zmienne świata (jedna kopia dla wszystkich materiałów)
export const W = { uCzas: { value: 0 }, uMask: { value: v3() }, uCien: { value: .5 }, uKlucz: { value: v3(.3, .8, .4).normalize() }, uGora: { value: v3(0, 1, 0) }, uLat: { value: v3(0, 3, 0) }, uCel: { value: v3(0, 0, -1) }, uMgla: { value: kol('#f0a08c') }, uGlow: { value: kol('#ffdcb8') }, uGest: { value: .03 }, uNieboG: { value: kol('#ffd9cc') }, uNieboD: { value: kol('#a03a44') }, uKolKlucz: { value: kol('#fff0dc') }, uKolLat: { value: kol('#ffd9a8') }, uWodaK: { value: kol('#c9c25a') }, uPodWoda: { value: 0 }, tRozne: { value: null }, uEksp: { value: 1.25 } };
export const nastroj = o => { for (const k in o) typeof o[k] == 'number' ? W[k].value = o[k] : W[k].value.copy(kol(o[k])) };
export const GLSL_ODK = `uniform vec4 uFale[4]; float zwez(float s, float th, out float pch){ float f=1.; pch=0.; for(int i=0;i<4;i++){ vec4 w=uFale[i]; float x=(s-w.x)*w.y; if(w.z>0. && abs(x)<3.){ float e=exp(-x*x); float a=w.z*e*(1.+w.w*.22*cos(th*7.)); f*=1.-a; pch+=2.*x*w.y*a; } } return max(f,.03); }\n`;
export const GLSL_SW = `uniform vec3 uMask,uKlucz,uGora,uLat,uCel,uMgla,uGlow,uNieboG,uNieboD,uKolKlucz,uKolLat,uWodaK; uniform float uCzas,uCien,uGest,uPodWoda,uEksp; uniform sampler2D tRozne;
vec3 swiatlo(vec3 a, vec3 N, vec3 V, vec3 P, float ao, float mokro, float prze){
  float h=dot(N,uGora)*.5+.5, d=dot(N,uKlucz), w=max((d+.4)/1.4,0.); w*=w;
  vec3 c=a*(mix(uNieboD,uNieboG,h)*ao+uKolKlucz*w*mix(.45,1.,ao)*1.05);
  c+=a*vec3(1.,.30,.22)*prze*smoothstep(-.9,.05,d)*smoothstep(.55,-.05,d)*.55*ao;
  vec3 l=uLat-P; float q=dot(l,l); l*=inversesqrt(q); float at=1./(1.+q*.035);
  c+=a*uKolLat*max(dot(N,l)*.8+.2,0.)*at*ao*.95;
  float nv=max(dot(N,V),0.), fr=pow(1.-nv,3.); c+=a*prze*fr*uNieboG*.9*ao;
  vec3 R=reflect(-V,N); float okno=smoothstep(.30,.95,dot(R,uGora)), sp=pow(max(dot(N,normalize(uKlucz+V)),0.),110.), sl=pow(max(dot(N,normalize(l+V)),0.),70.)*at;
  c+=mokro*ao*(uNieboG*okno*(.045+.55*fr)+uKolKlucz*sp*1.25+uKolLat*sl*1.1);
  float cd=length(P-uMask); c*=1.-uCien*exp(-cd*cd*2.6); return c; }
vec3 zamgl(vec3 c, vec3 P){ vec3 D=P-cameraPosition; float d=length(D); D/=d; float g=max(dot(D,uCel),0.); vec3 m=uMgla+uGlow*(pow(g,10.)*.55+pow(g,3.)*.18); float f=1.-exp(-pow(d*uGest,1.7)); 
  if(uPodWoda>0.){ float e=1.-exp(-d*.11); c=mix(c,c*uWodaK*1.7,uPodWoda*min(1.,d*.12)); m=mix(m,uWodaK*.8+uGlow*pow(g,6.)*.25,uPodWoda*.85); f=mix(f,max(f,e),uPodWoda); } return mix(c,m,f); }
vec3 wyjscie(vec3 c){ c=1.-exp(-c*uEksp); float l=dot(c,vec3(.3,.59,.11)); return max(mix(vec3(l),c,1.12),0.); }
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
export function materialSciany(o = {}) {
  const u = { ...W, uFale: { value: o.fale || [0, 1, 2, 3].map(() => new THREE.Vector4(-999, 1, 0, 0)) }, tA: { value: o.kafel ? kafle[o.kafel]() : null }, tB: { value: kafle[o.kafel2 || o.kafel || 'pola']() }, tC: { value: o.kafel3 ? kafle[o.kafel3]() : null }, uSk: { value: new THREE.Vector4(o.skala || .125, o.skala2 || o.skala || .125, o.sila ?? 1, o.sila2 ?? o.sila ?? 1) }, uZbl: { value: 0 }, uDziury: { value: [0, 1, 2].map(() => new THREE.Vector4(-999, 0, 0, 0)) }, uObw: { value: o.obwod || 24 }, uFar: { value: kol(o.rowek || '#a8323c') }, ...(o.zmienne || {}) }; u.tRozne.value ||= kafle.rozne();
  return new THREE.ShaderMaterial({ uniforms: u, side: o.strona ?? THREE.FrontSide, defines: { ...(o.plyn ? { PLYN: 1 } : {}), ...(o.kafel3 ? { ZBLIZ: 1 } : {}), ...(o.def || {}) }, vertexShader: GLSL_ODK + VERT, fragmentShader: `${GLSL_SW} uniform sampler2D tA,tB,tC; uniform vec4 uSk; uniform float uZbl,uObw; uniform vec4 uDziury[3]; uniform vec3 uFar;
#ifdef PLYN
varying float vPoz;
#endif
varying vec3 vP,vN,vT,vBar,vUv; varying vec4 vMix; varying float vTh;
${o.funkcje || ''}
void main(){ vec3 V=normalize(cameraPosition-vP), N=normalize(vN), T=normalize(vT-N*dot(vN,vT)), B=cross(N,T); float ao=vMix.g, mokro=.55+.45*vMix.b, prze=vMix.b; vec3 alb=vBar; float brzeg=0.;
 for(int i=0;i<3;i++){ vec4 z=uDziury[i]; if(z.z>0.){ vec2 d=vUv.xy-z.xy; d.y-=uObw*floor(d.y/uObw+.5); float a=length(d*vec2(1.,z.w)); if(a<z.z) discard; brzeg=max(brzeg,smoothstep(z.z*2.1,z.z,a)); } }
 vec4 t=vec4(.5,.5,.5,0.); float w=vMix.a;
 #ifndef BEZKAFLA
 vec4 a=texture2D(tA,vUv.xy*uSk.x), b=texture2D(tB,vUv.xy*uSk.y); vec3 na=vec3((a.xy-.5)*2.*uSk.z,0.), nb=vec3((b.xy-.5)*2.*uSk.w,0.); vec2 nn=mix(na.xy,nb.xy,w); t=mix(a,b,w);
 N=normalize(N+T*nn.x+B*nn.y);
 #endif
 vec4 r=texture2D(tRozne,vUv.xy*vec2(.031,.0416667)), r2=texture2D(tRozne,vUv.xy*.25);
 ${o.tresc || `alb=mix(alb*uFar*1.5,alb*1.08,smoothstep(.15,.75,t.b)); alb*=.86+.3*r.r; alb=mix(alb,alb*vec3(.86,.45,.5),r.b*.38); ao*=mix(.62,1.05,smoothstep(.1,.7,t.b));`}
 #ifdef ZBLIZ
 if(uZbl>0.){ vec4 z=texture2D(tC,vUv.xy*uZbl); N=normalize(N+(T*(z.x-.5)+B*(z.y-.5))*1.7); ao*=mix(.45,1.,smoothstep(.1,.6,z.b)); alb=mix(alb*uFar*.9,alb,smoothstep(.0,.55,z.b)); }
 #endif
 alb=mix(alb,alb*uFar*.55,brzeg); ao*=1.-.55*brzeg;
 #ifdef PLYN
 float pod=smoothstep(.12,-.05,vPoz); mokro=mix(mokro,.3,pod); float kau=texture2D(tRozne,vUv.xy*.11+vec2(uCzas*.02,uCzas*.013)).a*texture2D(tRozne,vUv.xy*.083-vec2(uCzas*.017,uCzas*.021)).a; alb=mix(alb,alb*mix(vec3(1.),uWodaK*1.55,.55),pod); 
 #endif
 vec3 c=swiatlo(alb,N,V,vP,ao,mokro,prze);
 #ifdef PLYN
 c+=pod*kau*uKolKlucz*alb*2.6*max(dot(N,uGora),0.); c+=smoothstep(.16,.02,abs(vPoz-.03))*vec3(.10,.09,.05);
 #endif
 ${o.po || ''}
 gl_FragColor=vec4(wyjscie(zamgl(c,vP)),1.);
 #include <colorspace_fragment>
}` });
}
/** Tło za wszystkim: ta sama mgła i poświata, więc koniec widoczności nie ma krawędzi. */
export function tlo() { const m = new THREE.Mesh(new THREE.SphereGeometry(100, 24, 16), new THREE.ShaderMaterial({ uniforms: W, side: THREE.BackSide, depthWrite: false, vertexShader: `varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: GLSL_SW + `varying vec3 vP; void main(){ gl_FragColor=vec4(wyjscie(zamgl(uMgla,cameraPosition+normalize(vP-cameraPosition)*400.)),1.);\n#include <colorspace_fragment>\n}` })); m.renderOrder = -10; m.frustumCulled = false; return m }
/** Kosmki (jedno rysowanie na odcinek i poziom szczegółu): kołyszą się, rozchylają przed maskotką. */
export function materialKosmkow(o = {}) {
  return new THREE.ShaderMaterial({ uniforms: { ...W, uFale: { value: o.fale }, uK1: { value: kol(o.dol || '#b8434a') }, uK2: { value: kol(o.gora || '#ffc2a4') }, uZlot: { value: kol('#f3c35c') }, uNiv: { value: 1 } }, side: THREE.FrontSide,
    vertexShader: GLSL_ODK + `uniform vec3 uMask; uniform float uCzas; attribute vec4 aI0,aI1,aI2; varying vec3 vP,vN; varying vec4 vI; varying float vH;
void main(){ float t=position.y, pch; vec3 n=normalize(aI1.xyz); float f=zwez(aI2.w,0.,pch); vec3 baza=aI0.xyz+n*(1.-f)*aI2.z; vec3 x=normalize(cross(n,vec3(.31,.77,.55))), z=cross(n,x); float c=cos(aI2.x), s=sin(aI2.x); vec3 X=x*c+z*s, Z=z*c-x*s;
 float h=aI1.w, w=aI0.w; vec3 p=baza+(X*position.x+Z*position.z)*w+n*t*h; vec3 N=normalize(X*normal.x+Z*normal.z+n*normal.y*.55);
 vec4 b=modelMatrix*vec4(baza,1.), q=modelMatrix*vec4(p,1.); vec3 m=normalize(mat3(modelMatrix)*n); float H=length(mat3(modelMatrix)*n)*h; float fa=aI2.x*3.+dot(b.xyz,vec3(.9,.7,.8));
 vec3 od=normalize(mat3(modelMatrix)*X)*sin(uCzas*1.6+fa)*.10+normalize(mat3(modelMatrix)*Z)*cos(uCzas*1.15+fa*1.7)*.08; vec3 d=b.xyz-uMask; d-=m*dot(d,m); float l=length(b.xyz-uMask), nac=smoothstep(1.05,.25,l); od+=normalize(d+1e-4)*nac*1.15; q.xyz+=(od*t*t-m*nac*t*t*.42)*H;
 vP=q.xyz; vN=normalize(mat3(modelMatrix)*N+od*.6*t); vI=vec4(t,aI2.y,aI2.x,nac); vH=pch; gl_Position=projectionMatrix*viewMatrix*q; }`,
    fragmentShader: GLSL_SW + `uniform vec3 uK1,uK2,uZlot; varying vec3 vP,vN; varying vec4 vI; varying float vH; void main(){ vec3 V=normalize(cameraPosition-vP),N=normalize(vN); float t=vI.x; vec3 a=mix(uK1,uK2,smoothstep(.0,.95,t)); a*=.82+.36*vI.y; float ao=mix(.30,1.,smoothstep(0.,.85,t));
 float gob=smoothstep(.80,.9,texture2D(tRozne,vec2(vI.z*2.1+dot(N,vec3(.5,.2,.7))*.35,t*.45+vI.y)).g); a=mix(a,vec3(1.,.95,.86),gob*.55*smoothstep(.1,.4,t));
 vec3 c=swiatlo(a,N,V,vP,ao,.75,1.); float sr=pow(max(dot(N,V),0.),2.5); c+=vec3(.95,.22,.2)*sr*.10*ao; gl_FragColor=vec4(wyjscie(zamgl(c,vP)),1.);
 #include <colorspace_fragment>
}` });
}
/** bryła kosmka: listek (dwunastnica) albo palec; w: spłaszczenie; boki × piętra */
export function bryla_kosmka(boki, pietra, plaski = .55, szer = .5) {
  const p = [], n = [], ix = [], prof = t => (szer * (1 - .28 * t)) * (t > .72 ? Math.sqrt(Math.max(0, 1 - ((t - .72) / .28) ** 2)) : 1) * (1 + .25 * Math.exp(-t * 9));
  for (let i = 0; i < pietra; i++) { const t = [0, .45, .8, .93][pietra == 1 ? 0 : pietra == 2 ? i * 2 : i] ?? .5, r = prof(t); for (let j = 0; j < boki; j++) { const a = j / boki * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); p.push(x * r, t, z * r * plaski); const l = Math.hypot(x * plaski, z) || 1; n.push(x * plaski / l, .15 + t * t * .6, z / l) } }
  p.push(0, 1, 0); n.push(0, 1.8, 0); const top = pietra * boki; for (let i = 0; i < pietra; i++) for (let j = 0; j < boki; j++) { const a = i * boki + j, b = i * boki + (j + 1) % boki; if (i < pietra - 1) ix.push(a, a + boki, b, b, a + boki, b + boki); else ix.push(a, top, b) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
}
/** Ciecz: poziome lustro w ramie rury; głębokość na brzegu miękko znika. */
export function materialCieczy(o = {}) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...W, uK: { value: kol(o.barwa || '#c8bf55') }, uSk: { value: o.skala || .14 } }, vertexShader: `attribute float aGl; attribute vec2 aUw; uniform float uCzas; varying vec3 vP; varying float vG; varying vec2 vU; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vG=aGl; vU=aUw; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: GLSL_SW + `uniform vec3 uK; uniform float uSk; varying vec3 vP; varying float vG; varying vec2 vU; void main(){ if(vG<0.) discard; vec3 V=normalize(cameraPosition-vP); vec2 a=texture2D(tRozne,vU*uSk+vec2(uCzas*.018,uCzas*.011)).rg, b=texture2D(tRozne,vU*uSk*2.3-vec2(uCzas*.022,-uCzas*.015)).rg; vec2 n=(a+b-1.); 
 vec2 md=vP.xz-uMask.xz; float ml=length(vP-uMask); vec3 T1=normalize(cross(uGora,vec3(.37,.21,.9))),T2=cross(uGora,T1); float fala=sin(ml*7.-uCzas*7.)*exp(-ml*1.1)*.5; vec3 N=normalize(uGora+T1*(n.x*.55+fala*.4)+T2*(n.y*.55+fala*.4)); float strona=sign(dot(uGora,V)); if(strona<0.) N=-N;
 float fr=pow(1.-max(dot(N,V),0.),4.); vec3 R=reflect(-V,N); float okno=smoothstep(.2,.9,abs(dot(R,uGora))), sp=pow(max(dot(N,normalize(uKlucz+V)),0.),160.); vec3 l=normalize(uLat-vP); float sl=pow(max(dot(N,normalize(l+V)),0.),90.)/(1.+dot(uLat-vP,uLat-vP)*.03);
 vec3 c=uK*(uNieboG*.42+.12)+uK*uKolKlucz*.25+(uNieboG*okno*.35+uMgla*.5)*fr+uKolKlucz*sp*1.8+uKolLat*sl*1.2; float g=smoothstep(0.,.9,vG); float pian=smoothstep(.17,.02,vG)*(.35+.65*smoothstep(.45,.7,a.r)); c=mix(c,uNieboG*.95,pian*.55);
 float al=mix(.12,.72,g); al=max(al,fr*.85)*smoothstep(0.,.06,vG); al=max(al,pian*.6); if(strona<0.) al=.35+.4*fr; c=zamgl(c,vP); gl_FragColor=vec4(wyjscie(c),min(1.,al+min(1.,sp+sl)));
 #include <colorspace_fragment>
}` });
}
/** Drobinki w powietrzu/cieczy: pudełko zawija się wokół maskotki, zero pracy procesora. */
export function drobinki(ile = 130, bok = 16) {
  const p = new Float32Array(ile * 3), q = new Float32Array(ile); for (let i = 0; i < ile; i++) { p[3 * i] = Math.random(); p[3 * i + 1] = Math.random(); p[3 * i + 2] = Math.random(); q[i] = Math.random() } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aQ', new THREE.BufferAttribute(q, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...W, uBok: { value: bok }, uPrzes: { value: v3() }, uPx: { value: 500 }, uK: { value: kol('#ffe6c4') }, uIle: { value: 1 } }, vertexShader: `attribute float aQ; uniform float uBok,uCzas,uPx; uniform vec3 uPrzes,uGora; varying float vA; void main(){ vec3 p=fract(position+uPrzes+vec3(sin(uCzas*.21+aQ*40.),cos(uCzas*.17+aQ*31.),sin(uCzas*.13+aQ*23.))*.03+uGora*uCzas*.006*(.4+aQ)); p=(p-.5)*uBok; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; vA=smoothstep(uBok*.5,uBok*.3,length(p))*smoothstep(.6,2.,d)*(.35+.65*pow(.5+.5*sin(uCzas*(.8+aQ)+aQ*60.),3.)); gl_PointSize=uPx*(.016+.03*aQ*aQ*aQ)/max(d,.5); }`,
    fragmentShader: `varying float vA; uniform vec3 uK; uniform float uIle; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.0,r); gl_FragColor=vec4(uK,(a*a*.55+smoothstep(.35,.1,r)*.5)*vA*uIle*.8);\n#include <colorspace_fragment>\n}` }); const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5; return o;
}
