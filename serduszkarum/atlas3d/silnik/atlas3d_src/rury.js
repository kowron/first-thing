// Wszystkie tętnice w jednej siatce rur. Stan każdego egzemplarza (wzrost, przygaszenie, wyróżnienie, najazd, droga krwi) w małej teksturze – zmiana stanu nie rusza geometrii.
import * as T from 'three';
import { liniowy } from './motyw.js';
import { SOCZ_UNI, SOCZ_FUN } from './soczewka.js';
const KOL = 1024;                                                       // wierszy w teksturze stanu (kolejne egzemplarze → kolejne pary kolumn)
const VS = `precision highp float;precision highp int;
in vec3 aS;in vec4 aR;in vec4 aK;in vec4 aT;
#ifdef MORF
in vec3 aS2,aK2,aT2,aR2,aO1,aO2;uniform float uMorf,uMs,uDpr;uniform vec3 uMr,uMu,uMf,uMc;
#endif
uniform mat4 viewMatrix,projectionMatrix;uniform highp sampler2D uStan;uniform float uPx,uGrub,uObrys,uNad;uniform vec2 uEkr;
out vec3 vN;out vec3 vT;out vec3 vP;out vec3 vR;flat out vec4 vA;flat out vec4 vB;
void main(){int nr=int(aR.w+.5);ivec2 q=ivec2(2*(nr/${KOL}),nr%${KOL});vec4 a=texelFetch(uStan,q,0),b=texelFetch(uStan,q+ivec2(1,0),0);
 float r=aR.x,s=aR.y,dl=aR.z,g=a.x;
#ifdef PELNE
 if(a.y>.5)g=0.;
#endif
#ifdef TLUM
 if(a.y<=.5)g=0.;
#endif
 vec3 S=aS,K=aK.xyz,Tn=aT.xyz;
#ifdef MORF
 float mo=smoothstep(0.,1.,clamp(uMorf*1.5-aR2.y*.5,0.,1.));S=mix(aS,uMc+(uMr*aS2.x+uMu*aS2.y+uMf*aS2.z)*uMs,mo)-uMf*sin(mo*3.14159)*46.;
 {float m0=smoothstep(0.,1.,clamp(uMorf*1.5,0.,1.)),wz=1.-clamp(aR.y/aR.z,0.,1.);vec3 O2=uMc+(uMr*aO2.x+uMu*aO2.y+uMf*aO2.z)*uMs;S+=((O2-aO1)*(m0-mo)-uMf*(sin(m0*3.14159)-sin(mo*3.14159))*46.)*wz*wz;}       // początek gałęzi trzyma się pnia przez cały lot
 K=normalize(mix(aK.xyz,uMr*aK2.x+uMu*aK2.y+uMf*aK2.z,mo)+1e-5);Tn=normalize(mix(aT.xyz,uMr*aT2.x+uMu*aT2.y+uMf*aT2.z,mo)+1e-5);
#endif
 vec4 c=viewMatrix*vec4(S,1.);float px=uPx/max(1.,-c.z);                 // piksele na mm w tym miejscu
 float zw=r*2.6+3./px+1.;float kon=g*(dl+aT.w*zw*1.02);                  // aT.w=1: naczynie przechodzi w następne, koniec bez zwężenia

#ifdef MORF
 zw=aR2.x*(aR2.z>1.5?1.1:1.9);kon=dl+(abs(aR2.z-1.)<.1?zw*1.02:0.);r=mix(r,aR2.x*uDpr/px,mo);
#endif
 float t=clamp((kon-s)/zw,0.,1.),kap=sqrt(max(0.,1.-(1.-t)*(1.-t)));
#ifdef MORF
 if(aR2.z>1.5){float t0=clamp(s/zw,0.,1.);kap*=sqrt(max(0.,1.-(1.-t0)*(1.-t0)));}
#endif
 float rp=r*px,gr=uGrub*(1.+.35*a.z);rp=sqrt(rp*rp+gr*gr)*mix(.62,1.,smoothstep(0.,.8,g));
 rp=(rp+uObrys+uNad*(.35+.65*max(a.z,a.w)))*kap;
#ifdef TYLKO_WYR
 if(max(max(a.z,a.w),b.w)<.02)g=0.;
#endif
 vec3 p=S+K*(rp/px);vec4 e=viewMatrix*vec4(p,1.);vP=e.xyz;if(b.z>11.5&&b.z<13.5)e.xyz*=1.-2.2/max(9.,length(e.xyz));vN=mat3(viewMatrix)*K;vT=mat3(viewMatrix)*Tn;vR=vec3(max(rp,.001),s,px);vA=a;vB=b;
 gl_Position=projectionMatrix*e;if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`;
const WSP = `precision highp float;precision highp int;in vec3 vN;in vec3 vT;in vec3 vP;in vec3 vR;flat in vec4 vA;flat in vec4 vB;out vec4 wy;
uniform vec3 uZywy,uGleb,uObrysK,uTlum,uDuch,uDuchJ,uDuchT,uZloto,uPosw,uZywy2,uGleb2,uDuch2,uTlum2,uZywy3,uGleb3,uDuch3,uTlum3;uniform float uTlumM,uDuchM,uPoswM,uObrys,uImp,uImpM,uPolysk,uMgla,uKier;
vec3 odc(vec3 a,vec3 b,vec3 c){float k=mod(vB.z,4.);return k>1.5?c:mix(a,b,k);}
uniform vec3 uKX[7],uImpK;uniform vec2 uImpS;uniform vec4 uTnK;uniform float uTnM;
vec3 kX(){return uKX[int(clamp(vB.z-7.5,0.,6.))];}
vec3 oZ(){return vB.z>7.5?kX():odc(uZywy,uZywy2,uZywy3);}vec3 oG(){return vB.z>7.5?kX()*.30:odc(uGleb,uGleb2,uGleb3);}vec3 oT(){return vB.z>7.5?mix(kX(),uTlum,.55):odc(uTlum,uTlum2,uTlum3);}
vec3 sr(vec3 c){return mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));}
float bok(out vec3 N,out vec3 V){if(uTnM>.5&&dot(vP,uTnK.xyz)+uTnK.w<0.)discard;N=normalize(vN);V=normalize(-vP);vec3 t=normalize(vT);vec3 w=V-t*dot(V,t);float l=length(w);float c=l>.02?dot(N,w/l):1.;c=mix(1.,c,smoothstep(.05,.3,l));return sqrt(max(0.,1.-c*c));}
float impuls(){if(vB.y<0.||uImpM<=0.)return 0.;float s=vR.y;if(s>vB.y+2.)return 0.;float d=(vB.x+(vB.z>3.5&&vB.z<7.5?-s:s)-uImp)*uKier;return uImpM*(d>0.?exp(-d*d/uImpS.x):exp(-d*d/uImpS.y));}`;
const FS = WSP + `
#ifdef TLUM
${SOCZ_UNI}uniform float uTlumA;${SOCZ_FUN}
#endif
void main(){vec3 N,V;float x=bok(N,V);float R=max(vR.x,.6),ob=uObrys/R,aa=.75/R;float k=smoothstep(1.-ob-aa,1.-ob+aa,x)*smoothstep(1.,2.2,R);
 float prz=vA.y,wyr=vA.z,naj=vA.w;
 vec3 L=normalize(vec3(-.46,.66,.62)),L2=normalize(vec3(.8,-.15,.35)),H=normalize(L+V),Rf=reflect(-V,N);
 float d=clamp((dot(N,L)+.42)/1.42,0.,1.),d2=clamp(dot(N,L2)*.5+.5,0.,1.),fr=pow(1.-max(dot(N,V),0.),3.);
 vec3 zy=oZ(),gl=oG(),tk=oT();
 vec3 c=mix(gl*.55,zy,smoothstep(.05,.95,d))*(.62+.55*d)+gl*.25*d2;                         // miąższ: ciemny, nasycony cień i żywe światło
 float sp=pow(max(dot(N,H),0.),70.)*.95+pow(max(dot(N,H),0.),16.)*.20,okno=smoothstep(.50,.62,Rf.y)*smoothstep(.93,.80,Rf.y)*smoothstep(-.6,.1,-Rf.x+.25)*.20;
 c+=vec3(1.,.90,.84)*(sp+okno)*uPolysk*smoothstep(1.2,4.,R);c+=zy*fr*.25;
 c=mix(c,zy*1.02,smoothstep(3.2,1.1,R)*.72);                                                 // cienkie na ekranie: czysty kolor zamiast cieniowania
 float im=impuls();
 vec3 tl=mix(tk*(.55+.6*d),tk,smoothstep(3.,1.2,R));c=mix(c,tl,prz*uTlumM);
 c=mix(c,c*1.18+zy*.22,wyr*.7);c=mix(c,uZloto*(.75+.5*d),vB.w*.82);c+=uZloto*(naj*.22);c=mix(c,uImpK*1.5+.25,clamp(im,0.,1.)*.92);
 vec3 o=mix(uObrysK,tk*.35,prz*.5);c=mix(c,o,k*(1.-.35*im));
 float al=1.;
#ifdef TLUM
 al=mix(1.,uTlumA,clamp(prz*2.-1.,0.,1.))*mix(.16,1.,soczewka(vP))*(1.-.45*pow(max(1.-x,0.),2.)*smoothstep(3.,9.,R));   // niezwiązane naczynia: półprzezroczyste, przed oglądaną tętnicą prawie znikają
#endif
 wy=vec4(sr(c),al);}`;
const FD = WSP + `
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float R=max(vR.x,.6);
 float okr=13./vR.z,lg=log2(okr),f=fract(lg),o1=exp2(floor(lg)),q1=abs(fract(vR.y/o1)-.5)*2.,q2=abs(fract(vR.y/(o1*2.))-.5)*2.;float w=.5*vR.z*o1;   // kreski stałej wielkości na ekranie, płynnie przechodzące przy zoomie
 float k1=clamp((q1-.36)*w+.5,0.,1.),k2=clamp((q2-.36)*w*2.+.5,0.,1.),kr=mix(k1,k2,f);
 float im=impuls(),prz=vA.y,wyr=max(vA.z,max(vB.w,vA.w));float gr=1.35*uObrys/R,br=smoothstep(1.-gr*1.5,1.-gr*.9,x);br=mix(br,1.,smoothstep(3.4,1.8,R));   // brzegi kreskowane jak w podręczniku, środek ledwie zabarwiony
 float al=uDuchM*mix(1.,.16,prz)*mix(1.,1.35,wyr)*max(br*mix(mix(.22,.60,smoothstep(2.6,5.5,R/uObrys)),1.,kr),mix(.34,.24,smoothstep(3.,16.,R/uObrys))-.2*prz);
 vec3 c=mix(uDuch,mix(uDuchT,uDuchJ,smoothstep(2.6,5.5,R/uObrys)),br*kr);if(vB.z>7.5)c=mix(kX(),vec3(1.),.22)*mix(.45,1.,br*kr);else if(vB.z>.5&&vB.z<3.5||vB.z>4.5)c=odc(uDuch2,uDuch2,uDuch3)*mix(.45,1.,br*kr);c=mix(c,oT(),prz*.7);c=mix(c,oZ(),wyr*.35);c=mix(c,uZloto,vB.w*.8);c=mix(c,uImpK,im);al*=mix(mix(.42,1.,smoothstep(.9,3.2,R/uObrys)),1.,wyr);al=max(al,im*.85);
 float mc=smoothstep(.34,.6,vA.z);if(mc>0.){vec3 zy=oZ(),gg=oG();float dd=clamp((dot(N,normalize(vec3(-.46,.66,.62)))+.42)/1.42,0.,1.);vec3 cp=mix(gg*.8,zy,smoothstep(.05,.9,dd))*(.74+.42*dd);cp=mix(cp,uObrysK,smoothstep(1.-1.6*uObrys/R,1.-.7*uObrys/R,x)*smoothstep(1.,2.4,R)*.75);cp=mix(cp,uImpK*1.4,clamp(im,0.,1.)*.9);c=mix(c,cp,mc);al=mix(al,.74,mc);}       // wybrana tętnica z gałęziami: całe naczynie prześwituje przez kość, bez kresek i bez wycinania dziury
 wy=vec4(sr(c),clamp(al,0.,1.)*uMgla);}`;
const FP = WSP + `
void main(){vec3 N,V;float x=bok(N,V);if(!gl_FrontFacing)discard;float g=1.-x;float w=max(vA.z*.55,max(vA.w,vB.w*.9));float a=uPoswM*w*g*g*(.55+.45*g);vec3 c=mix(uPosw,uZloto,max(vB.w,vA.w*.45));wy=vec4(sr(c)*a,a*.35);}`;

/** ramka równoległa wzdłuż osi */
export function ramka(P, n) {
  const Tn = new Float32Array(3 * n), Nn = new Float32Array(3 * n), Bn = new Float32Array(3 * n); let nx = 0, ny = 0, nz = 0;
  for (let i = 0; i < n; i++) {
    const a = 3 * Math.max(0, i - 1), b = 3 * Math.min(n - 1, i + 1), i3 = 3 * i; let x = P[b] - P[a], y = P[b + 1] - P[a + 1], z = P[b + 2] - P[a + 2], l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l;
    if (!i) { if (Math.abs(z) < .9) { nx = y; ny = -x; nz = 0; } else { nx = 0; ny = z; nz = -y; } }
    const k = nx * x + ny * y + nz * z; nx -= k * x; ny -= k * y; nz -= k * z; l = Math.hypot(nx, ny, nz); if (l < 1e-4) { nx = y; ny = -x; nz = 1e-3; l = Math.hypot(nx, ny, nz) || 1; } nx /= l; ny /= l; nz /= l;
    Tn[i3] = x; Tn[i3 + 1] = y; Tn[i3 + 2] = z; Nn[i3] = nx; Nn[i3 + 1] = ny; Nn[i3 + 2] = nz; Bn[i3] = y * nz - z * ny; Bn[i3 + 1] = z * nx - x * nz; Bn[i3 + 2] = x * ny - y * nx;
  }
  return { Tn, Nn, Bn };
}
/** oś do rysowania: ucięta w miejscu przejścia w następne naczynie, wygładzona na zakrętach (środki Catmulla–Roma), przerzedzona na prostych */
function osRys(e) {
  let P = Array.from(e.P), r = Array.from(e.r), s = Array.from(e.s);
  if (e.kon < e.dl - .01) { let k = 1; while (k < s.length - 1 && s[k] < e.kon) k++; const t = (e.kon - s[k - 1]) / Math.max(1e-6, s[k] - s[k - 1]); for (let x = 0; x < 3; x++) P[3 * k + x] = P[3 * k - 3 + x] + (P[3 * k + x] - P[3 * k - 3 + x]) * t; r[k] = r[k - 1] + (r[k] - r[k - 1]) * t; s[k] = e.kon; P.length = 3 * k + 3; r.length = s.length = k + 1; }
  for (let runda = 0; runda < 2; runda++) {
    const n = s.length, kat = new Float32Array(n); if (n < 3) break; for (let i = 1; i < n - 1; i++) { const a = 3 * i - 3, b = 3 * i, c = 3 * i + 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[b], vy = P[c + 1] - P[b + 1], vz = P[c + 2] - P[b + 2]; kat[i] = Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy + uz * vz) / ((Math.hypot(ux, uy, uz) * Math.hypot(vx, vy, vz)) || 1)))); }
    const P2 = [], r2 = [], s2 = []; let dod = 0;
    for (let i = 0; i < n; i++) { P2.push(P[3 * i], P[3 * i + 1], P[3 * i + 2]); r2.push(r[i]); s2.push(s[i]); if (i < n - 1 && Math.max(kat[i], kat[i + 1]) > .20 && s[i + 1] - s[i] > .45 * r[i] + .2) { const a = 3 * Math.max(0, i - 1), b = 3 * i, c = b + 3, d = 3 * Math.min(n - 1, i + 2); for (let x = 0; x < 3; x++) { const p0 = i ? P[a + x] : 2 * P[b + x] - P[c + x], p3 = i < n - 2 ? P[d + x] : 2 * P[c + x] - P[b + x]; P2.push((-p0 + 9 * P[b + x] + 9 * P[c + x] - p3) / 16); } r2.push((r[i] + r[i + 1]) / 2); s2.push((s[i] + s[i + 1]) / 2); dod++; } }
    P = P2; r = r2; s = s2; if (!dod) break;
  }
  const n = s.length, W = [0]; let o = 0;
  for (let i = 1; i < n - 1; i++) {
    let zly = s[i + 1] - s[o] > Math.max(7, r[i] * 2) || i <= 1 || i >= n - 2;
    if (!zly) { const A = 3 * o, B = 3 * (i + 1), dx = P[B] - P[A], dy = P[B + 1] - P[A + 1], dz = P[B + 2] - P[A + 2], L = dx * dx + dy * dy + dz * dz || 1, tol = .02 + r[i] * .045;
      for (let j = o + 1; j <= i && !zly; j++) { const J = 3 * j, px = P[J] - P[A], py = P[J + 1] - P[A + 1], pz = P[J + 2] - P[A + 2], t = (px * dx + py * dy + pz * dz) / L; if (Math.hypot(px - t * dx, py - t * dy, pz - t * dz) > tol || Math.abs(r[j] - (r[o] + (r[i + 1] - r[o]) * t)) > .09 * r[j] + .03) zly = true; } }
    if (zly) { W.push(i); o = i; }
  }
  W.push(n - 1); const m = W.length, q = { n: m, P: new Float32Array(3 * m), r: new Float32Array(m), s: new Float32Array(m) }; W.forEach((i, j) => { q.P.set([P[3 * i], P[3 * i + 1], P[3 * i + 2]], 3 * j); q.r[j] = r[i]; q.s[j] = s[i]; });
  if (e.ciag && m > 1) { const A = 3 * m - 6, B = 3 * m - 3, l = Math.hypot(q.P[B] - q.P[A], q.P[B + 1] - q.P[A + 1], q.P[B + 2] - q.P[A + 2]) || 1, k = .5 * q.r[m - 1] / l; for (let x = 0; x < 3; x++) q.P[B + x] += (q.P[B + x] - q.P[A + x]) * k; q.r[m - 1] *= .985; }   // koniec wsunięty w następne naczynie: styk bez szpary
  return q;
}
export const boki = r => r > 6 ? 20 : r > 2.6 ? 16 : r > 1.2 ? 12 : 10;      // parzyste: wersja oszczędna bierze co drugi wierzchołek i co drugi pierścień
/** promień z miękkim rozszerzeniem przy odejściu od rodzica */
export function rozszerz(e, E, o = e) {
  const R = e.rod >= 0 ? E[e.rod] : null, r = Float32Array.from(o.r); if (!R) return r;
  let k = Math.min(R.n - 1, Math.round(e.ul * (R.n - 1))); const rp = R.r[k];
  if (e.r[0] < rp * .92 && e.ul < .985) for (let i = 0; i < o.n; i++) r[i] *= 1 + .55 * Math.exp(-Math.max(0, o.s[i] - rp * .85) / (.95 * e.r[0] + .25)); return r;
}

export class Rury {
  constructor(A, socz) {
    this.A = A; this.socz = socz; const E = A.E, N = E.length; this.N = N; const kol = Math.max(1, Math.ceil(N / KOL)); this.tab = new Float32Array(2 * kol * KOL * 4); this.kol = kol;
    this.tex = new T.DataTexture(this.tab, 2 * kol, KOL, T.RGBAFormat, T.FloatType); this.tex.magFilter = this.tex.minFilter = T.NearestFilter; this.tex.needsUpdate = true;
    for (let n = 0; n < N; n++) { this.ust(n, 1, 1, -1); this.ust(n, 1, 2, (E[n].kolS || E[n].kol) + (E[n].wst ? 4 : 0)); }                          // bez drogi krwi
    // kolejność: poziom pojawiania się, potem miejsce w ciele → kawałki do odrzucania poza kadrem i poniżej progu
    const poz = e => e.m0 <= 1 ? 0 : e.m0 < 2 ? 1 : e.m0 < 3.4 ? 2 : e.m0 < 6 ? 3 : 4, kom = e => Math.floor(e.b[2] / 260) * 16 + (e.b[0] < -150 ? 0 : e.b[0] > 150 ? 2 : 1), kol2 = E.filter(e => !e.br).map(e => e.nr).sort((a, b) => poz(E[a]) - poz(E[b]) || kom(E[a]) - kom(E[b]) || a - b);
    const osie = E.map(e => (e.br ? null : osRys(e))); let nv = 0, ni = 0, nl = 0; for (const e of E) { if (e.br) continue; const k = boki(e.rs), m = osie[e.nr].n; nv += (k + 1) * m; ni += 6 * k * (m - 1); nl += 3 * k * Math.ceil((m - 1) / 2); }
    const S = new Float32Array(3 * nv), Q = new Float32Array(4 * nv), K = new Int8Array(4 * nv), Z = new Int8Array(4 * nv), I = new Uint32Array(ni + nl); let v = 0, t = 0, l = ni; this.kaw = []; let kw = null;
    for (const nr of kol2) {
      const e = E[nr], O = osie[nr], m = O.n, k = boki(e.rs), { Tn, Nn, Bn } = ramka(O.P, m), rr = rozszerz(e, E, O), v0 = v, key = poz(e) * 1e4 + kom(e);
      if (!kw || kw.key !== key || t - kw.start > 90000) { kw = { key, start: t, count: 0, ls: l, lc: 0, rm: 0, m0: 1e9, nry: [], b: null, poz: poz(e) }; this.kaw.push(kw); }
      for (let j = 0; j < m; j++) { const i = j, i3 = 3 * i;
        for (let q = 0; q <= k; q++) { const a = q / k * 2 * Math.PI, c = Math.cos(a), s = Math.sin(a), v3 = 3 * v, v4 = 4 * v;
          S[v3] = O.P[i3]; S[v3 + 1] = O.P[i3 + 1]; S[v3 + 2] = O.P[i3 + 2]; Q[v4] = rr[i]; Q[v4 + 1] = O.s[i]; Q[v4 + 2] = e.kon; Q[v4 + 3] = nr;
          for (let x = 0; x < 3; x++) { K[v4 + x] = Math.round(127 * (c * Nn[i3 + x] + s * Bn[i3 + x])); Z[v4 + x] = Math.round(127 * Tn[i3 + x]); } Z[v4 + 3] = e.ciag ? 127 : 0; v++; } }
      for (let j = 0; j < m - 1; j++) for (let q = 0; q < k; q++) { const a = v0 + j * (k + 1) + q, b = a + k + 1; I[t++] = a; I[t++] = a + 1; I[t++] = b; I[t++] = a + 1; I[t++] = b + 1; I[t++] = b; }
      for (let j = 0; j < m - 1; j += 2) { const j2 = Math.min(m - 1, j + 2); for (let q = 0; q < k; q += 2) { const a = v0 + j * (k + 1) + q, b = v0 + j2 * (k + 1) + q; I[l++] = a; I[l++] = a + 2; I[l++] = b; I[l++] = a + 2; I[l++] = b + 2; I[l++] = b; } }
      kw.lc = l - kw.ls; kw.rm = Math.max(kw.rm, e.r[0]); kw.count = t - kw.start; kw.m0 = Math.min(kw.m0, e.m0); kw.nry.push(nr); kw.b = kw.b ? suma(kw.b, e.b) : e.b.slice(); e.trk = [t - 6 * k * (m - 1), 6 * k * (m - 1)];
    }
    this.nv = nv; this.nt = ni / 3; this.pier = osie.reduce((a, o) => a + (o ? o.n : 0), 0); const g = this.geo = new T.BufferGeometry();
    g.setAttribute('aS', new T.BufferAttribute(S, 3)); g.setAttribute('aR', new T.BufferAttribute(Q, 4)); g.setAttribute('aK', new T.BufferAttribute(K, 4, true)); g.setAttribute('aT', new T.BufferAttribute(Z, 4, true)); g.setIndex(new T.BufferAttribute(I, 1));
    this.u = { uStan: { value: this.tex }, uPx: { value: 1 }, uGrub: { value: 1 }, uObrys: { value: 1 }, uEkr: { value: new T.Vector2(1, 1) }, uZywy: { value: new T.Vector3() }, uGleb: { value: new T.Vector3() }, uObrysK: { value: new T.Vector3() }, uTlum: { value: new T.Vector3() }, uDuch: { value: new T.Vector3() }, uDuchJ: { value: new T.Vector3() }, uDuchT: { value: new T.Vector3() }, uZloto: { value: new T.Vector3() }, uPosw: { value: new T.Vector3() }, uZywy2: { value: new T.Vector3() }, uGleb2: { value: new T.Vector3() }, uDuch2: { value: new T.Vector3() }, uTlum2: { value: new T.Vector3() }, uZywy3: { value: new T.Vector3() }, uGleb3: { value: new T.Vector3() }, uDuch3: { value: new T.Vector3() }, uTlum3: { value: new T.Vector3() }, uKier: { value: 1 }, uKX: { value: Array.from({ length: 7 }, () => new T.Vector3(1, 1, 1)) }, uImpK: { value: new T.Vector3() }, uImpS: { value: new T.Vector2(160, 9000) }, uTnK: this.socz.u.uTnK, uTnM: this.socz.u.uTnM, uTlumM: { value: .8 }, uTlumA: { value: .4 }, uDuchM: { value: .6 }, uPoswM: { value: .7 }, uPolysk: { value: 1 }, uImp: { value: 0 }, uImpM: { value: 0 }, uMgla: { value: 1 } };
    this.mat = this.material('rury', { PELNE: 1 }); this.matT = this.material('tlum', { TLUM: 1 }); this.matD = this.material('duch'); this.matP = this.material('poswiata');
    const siatka = mat => { const h = new T.BufferGeometry(); for (const a in g.attributes) h.setAttribute(a, g.attributes[a]); h.setIndex(g.index); const s = new T.Mesh(h, [mat]); s.frustumCulled = false; s.matrixAutoUpdate = false; return s; };
    this.rury = siatka(this.mat); this.tlum = siatka(this.matT); this.duch = siatka(this.matD); this.posw = siatka(this.matP);
  }
  material(co, def = {}, uni = {}) {
    const wsp = { glslVersion: T.GLSL3, vertexShader: VS, uniforms: { ...this.u, ...uni, uNad: { value: co === 'poswiata' ? 13 : 0 } }, defines: { ...def, ...(co === 'poswiata' ? { TYLKO_WYR: 1 } : {}) } };
    if (co === 'rury') return new T.RawShaderMaterial({ ...wsp, fragmentShader: FS, side: T.FrontSide });
    const bl = { blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor, transparent: true, depthWrite: false };       // kanał alfa płótna zostaje 1 (inaczej prześwituje strona)
    if (co === 'tlum') { Object.assign(wsp.uniforms, this.socz.u, { uTlumA: this.u.uTlumA }); return new T.RawShaderMaterial({ ...wsp, ...bl, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, fragmentShader: FS, side: T.FrontSide }); }
    if (co === 'duch') return new T.RawShaderMaterial({ ...wsp, ...bl, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, fragmentShader: FD, depthFunc: T.GreaterDepth, side: T.FrontSide });
    return new T.RawShaderMaterial({ ...wsp, ...bl, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, fragmentShader: FP, depthTest: false, side: T.FrontSide });
  }
  /** barwy motywu; przy przejściu mieszanka m → n w stopniu t */
  motyw(m, n = m, t = 0) {
    const u = this.u, k = (a, p) => { const x = liniowy(m[p]), y = liniowy(n[p]); a.value.set(...x.map((v, i) => v + (y[i] - v) * t)); }, w = (a, p) => { a.value = m[p] + (n[p] - m[p]) * t; };
    k(u.uZywy, 'zywy'); k(u.uGleb, 'gleb'); k(u.uObrysK, 'obrys'); k(u.uTlum, 'tlum'); k(u.uDuch, 'duch'); k(u.uDuchJ, 'duchJ'); k(u.uDuchT, 'duchT'); k(u.uZloto, 'zloto'); k(u.uImpK, m.fala && n.fala ? 'fala' : 'zloto'); if (m.dod && n.dod) m.dod.forEach((h, i) => { const x = liniowy(h), y = liniowy(n.dod[i]); u.uKX.value[i].set(...x.map((v, j) => v + (y[j] - v) * t)); }); k(u.uPosw, 'poswiata'); k(u.uZywy2, 'zywy2'); k(u.uGleb2, 'gleb2'); k(u.uDuch2, 'duch2'); k(u.uTlum2, 'tlum2'); k(u.uZywy3, 'zywy3'); k(u.uGleb3, 'gleb3'); k(u.uDuch3, 'duch3'); k(u.uTlum3, 'tlum3'); w(u.uTlumM, 'tlumMoc'); w(u.uTlumA, 'tlumA'); w(u.uDuchM, 'duchMoc'); w(u.uPoswM, 'poswiataMoc'); w(u.uPolysk, 'polysk');
  }
  poz(nr, t, k) { return ((nr % KOL) * 2 * this.kol + 2 * Math.floor(nr / KOL) + t) * 4 + k; }
  ust(nr, t, k, x) { this.tab[this.poz(nr, t, k)] = x; }
  wyslij() { this.tex.needsUpdate = true; }
  /** wybór kawałków do narysowania: w kadrze i z choć jednym wyrośniętym naczyniem */
  odsiej(fr, wzrost, wyr, przyg, pxmm = 1e9) {
    const G = [], P = []; let tl = false; const s = new T.Sphere();
    for (const k of this.kaw) { let jest = false, w = false; for (const n of k.nry) if (wzrost[n] > .0005) { jest = true; if (przyg[n] > .5) tl = true; if (wyr[n]) w = true; }
      if (!jest) continue; s.center.set(k.b[0], k.b[1], k.b[2]); s.radius = k.b[3] + 12; if (!fr.intersectsSphere(s)) continue;
      const l = G[G.length - 1], osz = k.rm * pxmm < 4.2, st = osz ? k.ls : k.start, il = osz ? k.lc : k.count; if (l && l.start + l.count === st) l.count += il; else G.push({ start: st, count: il, materialIndex: 0 });
      if (w) for (const n of k.nry) if (wyr[n]) P.push({ start: this.A.E[n].trk[0], count: this.A.E[n].trk[1], materialIndex: 0 }); }
    this.rury.geometry.groups = G; this.tlum.geometry.groups = G; this.tlum.visible = tl && G.length > 0; this.duch.geometry.groups = G; this.posw.geometry.groups = P; this.rury.visible = this.duch.visible = G.length > 0; this.posw.visible = P.length > 0;
  }
  zwolnij() { for (const s of [this.rury, this.tlum, this.duch, this.posw]) s.geometry.dispose(); this.geo.dispose(); this.tex.dispose(); for (const m of [this.mat, this.matT, this.matD, this.matP]) m.dispose(); }
}
function suma(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d = Math.hypot(dx, dy, dz); if (d + b[3] <= a[3]) return a; if (d + a[3] <= b[3]) return b.slice(); const R = (d + a[3] + b[3]) / 2, t = (R - a[3]) / d; return [a[0] + dx * t, a[1] + dy * t, a[2] + dz * t, R]; }
