// Nerwy jako gładkie rury. Jedna siatka na paczkę; stan każdego odcinka (wyrośnięcie, przygaszenie, wyróżnienie, barwa) siedzi w małej teksturze.
// Rozgałęzienie: rura gałęzi przecina powierzchnię rodzica, a wzdłuż linii przecięcia powstaje zaokrąglone przejście (łuk paraboliczny styczny do obu powierzchni) – nie ma szwu ani kikuta.
import { gesto, ramka, wMiejscu, odRodzica } from './krzywe.js';
import { Siatka, STAN_GLSL, SRGB_GLSL } from './gl.js';
import { TNIJ_GLSL } from './przekroj.js';
import { KULA_GLSL } from './kule.js';

export const KOL_STANU = 4;                                                  // czwórki liczb na odcinek: [wzrost, przygaszenie poza zakresem, należy do wybranego, najazd] [barwa rgb, droga od rdzenia] [od, do (mm należące do wybranego), grubość ×, numer kuli materiałowej] [długość, koniec wolny?, początek wolny?, zwężenie]
const ATR = ['aP', 'aN', 'aT', 'aQ'];

const VS = `${STAN_GLSL}
in vec3 aP;in vec4 aN;in vec4 aT;in vec3 aQ;
uniform mat4 uPV,uV;uniform sampler2D uStan;uniform float uPx,uMinPx,uGrub,uObwodka;uniform vec2 uGrW;
out vec3 vP;out vec3 vN;out vec3 vT;out vec4 vA;out float vF;flat out vec4 vS;flat out vec4 vB;flat out vec3 vH;out vec3 vW;
void main(){
 int nr=int(aQ.z+.5);vec4 a=stan(uStan,nr,${KOL_STANU},0),b=stan(uStan,nr,${KOL_STANU},1),c=stan(uStan,nr,${KOL_STANU},2),d=stan(uStan,nr,${KOL_STANU},3);
 vec4 e=uV*vec4(aP,1.);float px=uPx/max(1.,-e.z);                                          // piksele na mm w tym miejscu
 float r=aQ.x,s=aQ.y,g=a.x,rp=r*px;
 // cienkie nerwy nie znikają: na ekranie mają co najmniej uMinPx, a z bliska – prawdziwą grubość; wybrany jest odrobinę grubszy, przygaszony cieńszy
 float mn=uMinPx*c.z*(1.+.3*a.w),R=sqrt(rp*rp+mn*mn)*uGrub*mix(1.,uGrW.x,a.z)*mix(1.,uGrW.y,a.y*(1.-a.z))*mix(.55,1.,smoothstep(0.,.8,g))+uObwodka;
 float zw=d.w*max(r,R/px),kon=g*(d.x+(d.y>.5?0.:zw*1.05)),t=clamp((kon-s)/max(zw,.01),0.,1.),t0=d.z>.5?clamp(s/max(zw,.01),0.,1.):1.,kap=sqrt(max(0.,1.-(1.-t)*(1.-t)))*sqrt(max(0.,1.-(1.-t0)*(1.-t0)));
 vec3 n=normalize(aN.xyz+1e-5),p=aP+n*((R/px)*kap-r);e=uV*vec4(p,1.);
 // koniec i początek są zaokrąglone, więc normalna skręca tam ku czubkowi
 vec3 nk=kap<.999?normalize(n*max(kap,.02)*px/R+normalize(aT.xyz+1e-5)*((1.-t)-(1.-t0))/max(zw,.01)):n;
 vP=e.xyz;vW=p;vN=mat3(uV)*nk;vT=mat3(uV)*aT.xyz;vA=vec4(R*kap,s,aN.w,px);vS=a;vB=b;vH=vec3(c.xy,c.w);vF=smoothstep(.4,4.,min(s,max(0.,d.x-s))/max(r,.05));
 gl_Position=uPV*vec4(p,1.);if(g<=.0005)gl_Position=vec4(2.,2.,2.,1.);}`;

const WSPOLNE = `${SRGB_GLSL}${TNIJ_GLSL}
in vec3 vP;in vec3 vN;in vec3 vT;in vec4 vA;in float vF;flat in vec4 vS;flat in vec4 vB;flat in vec3 vH;in vec3 vW;out vec4 wy;
uniform vec3 uSwiatlo,uSwiatlo2,uNiebo,uZiemia,uNajazd,uDuchN,uCienN;uniform float uDuchM,uJasn,uPolysk,uChrop,uBrzeg,uWlokna,uWlGest,uImp,uImpM,uImpD;uniform vec3 uImpB;
// czy to miejsce należy do wybranego nerwu albo do drogi, którą do niego biegną włókna (między odM a doM)
float wyrozn(){float m=vS.z;if(m<=0.)return 0.;float s=vA.y,q=min(3.,.12*(vH.y-vH.x)+.01);return m*smoothstep(vH.x-q,vH.x,s)*(1.-smoothstep(vH.y,vH.y+q,s));}
float impuls(){if(uImpM<=0.||vB.w<0.)return 0.;float d=vB.w+vA.y-uImp;return uImpM*exp(-d*d/(uImpD*uImpD));}`;

const FS = `${WSPOLNE}${KULA_GLSL}uniform float uKuleM,uNoc,uPrzygasN;uniform vec4 uPrzygasT;
#ifdef PRZEZ
uniform float uPrzezA,uPrzezW,uPrzezJ;
#endif
void main(){tnij(vW);
 vec3 V=normalize(-vP),T=normalize(vT),n0=normalize(vN),N=n0,B=normalize(cross(T,n0)),c,p;float R=max(vA.x,.5),nv=clamp(dot(n0,V),0.,1.),w=wyrozn(),prz=vS.y*(1.-w);
 if(uKuleM>0.){                                                                                 // jedwabny sznur: światło z kuli, a z bliska pęczki włókien i poprzeczny połysk
  float bl=smoothstep(3.2,9.,R)*vF,q=vA.z*6.28318,o=sin(q*7.+vA.y*.035)*.55+sin(q*13.-vA.y*.05+1.7)*.3+sin(q*23.+vA.y*.02)*.15,do_=cos(q*7.+vA.y*.035)*.55+cos(q*13.-vA.y*.05+1.7)*.45+cos(q*23.+vA.y*.02)*.4;
  N=normalize(n0+B*do_*.30*bl);N=normalize(mix(N,normalize(V+vec3(-.12,.22,0.)),smoothstep(1.7,.7,R)*.75));      // bardzo cienkie nici: równa barwa zamiast migotania
  c=kula(vH.z,N,V);c*=pow(1.-.16*bl*(.5-.5*o),2.2);c+=.05*bl*smoothstep(.2,1.,sin(vA.y*.55+sin(q*3.+vA.y*.04)*1.6+sin(vA.y*.13)*2.));
  c*=pow(mix(1.,uBrzeg>0.?uBrzeg:mix(.62,.9,uNoc),pow(1.-nv,2.6)),2.2)*vB.rgb;p=kula(0.,N,V);                    // ciemniejszy brzeg trzyma nerw na jasnym tle bez obrysu
 }else{
  float wl=uWlokna*smoothstep(7.,26.,R);if(wl>.001){float f=vA.z*6.2832*uWlGest+sin(vA.y*.11+vB.x*9.)*1.6;N=normalize(N+B*(sin(f)*.6+sin(f*2.31+vA.y*.07)*.4)*wl);}
  vec3 L=normalize(uSwiatlo),H=normalize(L+V);float d=clamp((dot(N,L)+.45)/1.45,0.,1.);c=vB.rgb*(mix(uZiemia,uNiebo,N.y*.5+.5)*.55+d*d*(3.-2.*d)*uJasn+clamp(dot(N,normalize(uSwiatlo2)),0.,1.)*.18);
  c=mix(c,c*uCienN*1.25,(1.-d)*.55);c+=pow(max(dot(N,H),0.),mix(90.,14.,uChrop))*uPolysk*smoothstep(1.2,5.,R)*mix(vec3(1.),vB.rgb,.25);c=mix(c,vB.rgb*.98,smoothstep(3.,1.,R)*.7);p=vec3(.75+.2*d);
 }
 p=mix(p,uDuchN,uDuchM);if(uPrzygasN>0.){float l=dot(c,vec3(.3,.55,.15));p=mix(p,mix(mix(vec3(l)*1.15,c,.42)*uPrzygasT.w,uPrzygasT.rgb,.18),uPrzygasN);}c=mix(c,p,prz);c=mix(c,uNajazd,vS.w*.45);c=mix(c,uImpB,clamp(impuls()*w,0.,1.));
#ifdef PRZEZ
 wy=vec4(sr(mix(c,uDuchN,.55*(1.-uPrzezJ))),mix(uPrzezA,uPrzezW,w)*(1.-prz*.7));
#else
 wy=vec4(sr(c),1.);
#endif
}`;
// maska „okna”: zapis głębokości wybranego nerwu do małego bufora (dla przygaszania tego, co go zasłania)
const FM = `${WSPOLNE}uniform vec2 uZakres;
void main(){float w=wyrozn();if(w<.3)discard;float z=clamp((-vP.z-uZakres.x)/(uZakres.y-uZakres.x),0.,1.),g=clamp(dot(normalize(vN),normalize(-vP)),0.,1.);wy=vec4(smoothstep(0.,.8,g)*min(1.,w*1.6),z,0.,1.);}`;

export const PROGRAMY = { nerwy: [VS, FS, {}, ATR], nerwyPrzez: [VS, FS, { PRZEZ: 1 }, ATR], maska: [VS, FM, {}, ATR], glebiaN: [VS, `${WSPOLNE}void main(){tnij(vW);if(vS.y>.5&&wyrozn()<.5)discard;wy=vec4(1.);}`, {}, ATR] };

const boki0 = r => (r > 1.9 ? 14 : r > 1.1 ? 12 : r > .6 ? 10 : 8), boki = e => e.M || (e.M = (e.pocz === 1 || e.S.rodzaj === 'zwoj') && e.R ? boki(e.R) * (e.S.rodzaj === 'zwoj' && boki(e.R) < 9 ? 2 : 1) : boki0(e.rs));               // przedłużenie ma tyle boków co rodzic: krawędzie trafiają w krawędzie
const LEJ = 5, W1 = new Float32Array(13), W2 = new Float32Array(6), W3 = new Float32Array(6);

/** na ilu promieniach domyka się wolny koniec: zwój kończy się wrzecionowato, nerw – krótko */
export const zwezenie = e => (e.S.rodzaj === 'zwoj' ? 1.2 : 2.2);

/** zwój: równo rozstawione pierścienie i promień wygładzony wzdłuż osi, żeby obrys był okrągły */
function wrzeciono(o) {
  const n = 13, P = new Float32Array(3 * n), r = new Float32Array(n), s = new Float32Array(n); let a = 0; for (let i = 0; i < n; i++) { const x = o.dl * i / (n - 1); while (a < o.n - 2 && o.s[a + 1] < x) a++; const t = Math.max(0, Math.min(1, (x - o.s[a]) / (o.s[a + 1] - o.s[a] || 1))); for (let k = 0; k < 3; k++) P[3 * i + k] = o.P[3 * a + k] + (o.P[3 * a + 3 + k] - o.P[3 * a + k]) * t; r[i] = o.r[a] + (o.r[a + 1] - o.r[a]) * t; s[i] = x; }
  for (let j = 0; j < 3; j++) { const q = r.slice(); for (let i = 1; i < n - 1; i++) r[i] = q[i - 1] * .25 + q[i] * .5 + q[i + 1] * .25; } return { P, r, s, n, dl: o.dl };
}

/** osie odcinków potrzebne do budowy i do trafiania palcem: e.o = {P, r, s, n, dl, T, N, B} */
export function os(e) { if (e.o) return e.o; let n0 = null; if ((e.pocz === 1 || e.S.rodzaj === 'zwoj') && e.R) { const o = os(e.R), w = wMiejscu(o, e.odU * o.dl, new Float32Array(13)); n0 = [w[7], w[8], w[9]]; } let o = gesto(e.K, e.r, Math.max(.02, Math.min(.09, (e.b && e.b[2] > 1380 ? .03 : .055) * e.r[0]))); if (e.S.rodzaj === 'zwoj') o = wrzeciono(o); return (e.o = ramka(o, n0)); }     // przedłużenie nerwu przejmuje ustawienie włókien od rodzica

/** jeden odcinek → pierścienie wierzchołków; zwraca {wiersze: [[P, N, T, r, s] × boki+1], …} */
function odcinek(e, E, wy) {
  const o = os(e), M = boki(e), C = [], S = [], r0 = e.r[0]; for (let q = 0; q <= M; q++) { C.push(Math.cos(q / M * 2 * Math.PI)); S.push(Math.sin(q / M * 2 * Math.PI)); }
  const wiersz = f => { for (let q = 0; q <= M; q++) f(q, C[q], S[q]); wy.wiersze++; };
  const dopisz = (x, y, z, nx, ny, nz, tx, ty, tz, r, s, q) => { wy.P.push(x, y, z); wy.N.push(nx, ny, nz, q / M); wy.T.push(tx, ty, tz); wy.Q.push(r, s, e.nr); };
  /** punkt na powierzchni rury: miejsce s, kąt (c, si) */
  const naRurze = (s, c, si) => { const w = wMiejscu(o, s, W1); let nx = w[7] * c + w[10] * si, ny = w[8] * c + w[11] * si, nz = w[9] * c + w[12] * si; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; return [w[0] + nx * w[3], w[1] + ny * w[3], w[2] + nz * w[3], nx, ny, nz, w[4], w[5], w[6], w[3]]; };
  // miejsce, w którym tworząca (c, si) wychodzi z rodzica R, licząc od końca „zn” (1 = początek gałęzi, −1 = koniec wchodzący w inny nerw)
  const wyjscie = (R, u, zn, c, si) => {
    const X = os(R), sr = u * X.dl, gr = 5 * Math.max(...R.r) + 26; let i0 = 0, i1 = X.n - 1; while (i0 < i1 - 1 && X.s[i0 + 1] < sr - gr) i0++; while (i1 > i0 + 1 && X.s[i1 - 1] > sr + gr) i1--;
    const f = t => { const p = naRurze(zn > 0 ? t : o.dl - t, c, si); return odRodzica(X, p[0], p[1], p[2], W2, i0, i1)[0]; }, mx = Math.min(o.dl * .46, 34), krok = Math.max(.12, r0 * .3); let ost = -1; for (let t = 0; t <= mx; t += krok) if (f(t) < 0) ost = t;
    if (ost < 0) return { t: 0, X, i0, i1 }; if (ost + krok > mx) return null; let a = ost, b = ost + krok; for (let k = 0; k < 9; k++) { const m = (a + b) / 2; f(m) < 0 ? a = m : b = m; } return { t: b, X, i0, i1 };
  };
  /** lej: zaokrąglone przejście powierzchni rodzica w powierzchnię gałęzi; zwraca miejsca s, od których zaczyna się zwykła rura */
  const lej = (R, u, zn) => {
    const G = [], zag = 1.25 * (1 - Math.cos(Math.PI / boki(R)));                                        // rodzic też jest wielobokiem, więc brzeg leja chowa się pod jego ściankę
     for (let q = 0; q <= M; q++) { const g = wyjscie(R, u, zn, C[q], S[q]); if (!g) return null; G.push(g); }
    const kon = [], wier = Array.from({ length: LEJ }, () => []);
    for (let q = 0; q <= M; q++) {
      const g = G[q], sI = zn > 0 ? g.t : o.dl - g.t, p = naRurze(sI, C[q], S[q]), d = odRodzica(g.X, p[0], p[1], p[2], W2, g.i0, g.i1), np = [d[1], d[2], d[3]], nb = [p[3], p[4], p[5]], T = [p[6] * zn, p[7] * zn, p[8] * zn], rp = d[4], k = Math.min(1.25 * p[9], .8 * rp + .25), cs = np[0] * nb[0] + np[1] * nb[1] + np[2] * nb[2];
      let ea, eb; if (cs > .985) { ea = [-T[0], -T[1], -T[2]]; eb = T; } else { ea = nb.map((v, i) => v - np[i] * cs); eb = np.map((v, i) => v - nb[i] * cs); const la = Math.hypot(...ea) || 1, lb = Math.hypot(...eb) || 1; ea = ea.map(v => v / la); eb = eb.map(v => v / lb); if (eb[0] * T[0] + eb[1] * T[1] + eb[2] * T[2] < .2) { const m = [eb[0] + T[0] * 1.2, eb[1] + T[1] * 1.2, eb[2] + T[2] * 1.2], c1 = m[0] * nb[0] + m[1] * nb[1] + m[2] * nb[2]; for (let i = 0; i < 3; i++) m[i] -= nb[i] * c1; const l = Math.hypot(...m) || 1; eb = m.map(v => v / l); } }
      const ka = k, tb = k * Math.max(.25, eb[0] * T[0] + eb[1] * T[1] + eb[2] * T[2]), sB = zn > 0 ? Math.min(o.dl * .5, sI + tb) : Math.max(o.dl * .5, sI - tb), B = naRurze(sB, C[q], S[q]), A = [p[0] + ea[0] * ka, p[1] + ea[1] * ka, p[2] + ea[2] * ka], dA = odRodzica(g.X, A[0], A[1], A[2], W3, g.i0, g.i1);
      for (let i = 0; i < 3; i++) A[i] -= dA[1 + i] * (dA[0] + zag * rp + .012); const nA = [dA[1], dA[2], dA[3]];                                   // brzeg leja leży na powierzchni rodzica i ma jej normalną
      for (let m = 0; m < LEJ; m++) { const t = m / (LEJ - 1), a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t, zt = Math.max(0, (t - .3) / .7), z = zt * zt * (3 - 2 * zt); let n = [0, 1, 2].map(i => nA[i] * (1 - z) + B[3 + i] * z); const l = Math.hypot(...n) || 1; n = n.map(v => v / l); wier[m].push([A[0] * a + p[0] * b + B[0] * c, A[1] * a + p[1] * b + B[1] * c, A[2] * a + p[2] * b + B[2] * c, n[0], n[1], n[2], p[6], p[7], p[8], p[9], zn > 0 ? Math.max(0, sB - (1 - t) * k * .5) : Math.min(o.dl, sB + (1 - t) * k * .5)]); }
      kon.push(sB);
    }
    return { wier, kon };
  };
  const zapisz = W => { W.forEach((v, q) => dopisz(v[0], v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8], v[9], v[10], q)); wy.wiersze++; };
  const A = e.pocz === 2 && E[e.odN] ? lej(E[e.odN], e.odU, 1) : null, B = e.kon === 2 && E[e.doN] ? lej(E[e.doN], e.doU, -1) : null;
  const sA = A ? Math.max(...A.kon) : 0, sB = B ? Math.min(...B.kon) : o.dl; let sr = [];
  // pierścienie zwykłej rury: tam, gdzie oś się wygina albo zmienia się promień; na prostych rzadko
  let ost = sA; const zostaw = s => { if (s > sA + r0 * .4 && s < sB - r0 * .4) sr.push(s); };
  for (let i = 1; i < o.n - 1; i++) { const s = o.s[i]; if (s - ost >= Math.max(.25, o.r[i] * .5)) { zostaw(s); ost = s; } }
  sr.sort((a, b) => a - b); sr = sr.filter((s, i) => !i || s - sr[i - 1] > .12 * r0);
  // zaokrąglone czubki: gęstsze pierścienie tam, gdzie rura się domyka (długość domknięcia: zwezenie() promieni)
  const zk = o.r[o.n - 1] * zwezenie(e), zp = r0 * zwezenie(e); if (!e.kon && o.dl > zk * 1.5) sr = sr.filter(s => s < o.dl - zk * 1.1).concat([1.02, .7, .42, .2, .07, .015].map(f => o.dl - f * zk).filter(s => s > sA + r0 * .4)); if (!e.pocz && o.dl > zp * 1.5) sr = [.015, .07, .2, .42, .7, 1.02].map(f => f * zp).filter(s => s < sB - r0 * .4).concat(sr.filter(s => s > zp * 1.1));
  if (A) A.wier.forEach(zapisz); else wiersz((q, c, s) => { const p = naRurze(0, c, s); dopisz(p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], p[9], 0, q); });
  if (A && sr.length) for (const f of [.34, .67]) wiersz((q, c, s) => { const x = A.kon[q] + (sr[0] - A.kon[q]) * f, p = naRurze(x, c, s); dopisz(...p, x, q); });
  for (const s of sr) wiersz((q, c, si) => { const p = naRurze(s, c, si); dopisz(...p, s, q); });
  if (B && (sr.length || A)) for (const f of [.34, .67]) wiersz((q, c, s) => { const a = sr.length ? sr[sr.length - 1] : A.kon[q], x = a + (B.kon[q] - a) * f, p = naRurze(x, c, s); dopisz(...p, x, q); });
  if (B) B.wier.slice().reverse().forEach(zapisz); else wiersz((q, c, s) => { const p = naRurze(o.dl, c, s); dopisz(p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], p[9], o.dl, q); });
  return M;
}

/** lekka siatka na dalekie widoki: pięć boków, pierścienie tylko na zakrętach, bez zaokrąglonych przejść (z daleka i tak ich nie widać) */
const BOKI0 = 5;
function odcinek0(e, wy) {
  const o = os(e), S = [0]; let kat = 0, ost = 0; for (let i = 1; i < o.n - 1; i++) { const a = 3 * i - 3, b = 3 * i; kat += Math.acos(Math.max(-1, Math.min(1, o.T[a] * o.T[b] + o.T[a + 1] * o.T[b + 1] + o.T[a + 2] * o.T[b + 2]))); if (kat > .2 || o.s[i] - ost > 60) { if (o.dl - o.s[i] > .8) S.push(o.s[i]); kat = 0; ost = o.s[i]; } } if (!e.kon && o.dl > 6 * o.r[o.n - 1]) S.push(o.dl - zwezenie(e) * o.r[o.n - 1]); S.push(o.dl); if (!e.pocz && o.dl > 6 * e.r[0]) S.push(zwezenie(e) * e.r[0]); S.sort((a, b) => a - b);
  for (const s of S) { const w = wMiejscu(o, s, W1); for (let q = 0; q <= BOKI0; q++) { const c = Math.cos(q / BOKI0 * 2 * Math.PI), si = Math.sin(q / BOKI0 * 2 * Math.PI), nx = w[7] * c + w[10] * si, ny = w[8] * c + w[11] * si, nz = w[9] * c + w[12] * si; wy.P.push(w[0] + nx * w[3], w[1] + ny * w[3], w[2] + nz * w[3]); wy.N.push(nx, ny, nz, q / BOKI0); wy.T.push(w[4], w[5], w[6]); wy.Q.push(w[3], s, e.nr); } }
  return S.length;
}

const siatka = (gl, wy, I) => { const nv = wy.P.length / 3, N = new Int8Array(4 * nv), T = new Int8Array(4 * nv); for (let i = 0; i < nv; i++) for (let k = 0; k < 4; k++) { N[4 * i + k] = Math.round(127 * wy.N[4 * i + k]); if (k < 3) T[4 * i + k] = Math.round(127 * Math.max(-1, Math.min(1, wy.T[3 * i + k]))); } return new Siatka(gl, [[new Float32Array(wy.P), 3], [N, 4, gl.BYTE, true], [T, 4, gl.BYTE, true], [new Float32Array(wy.Q), 3]], nv > 65535 ? new Uint32Array(I) : new Uint16Array(I)); };
const pusto = () => ({ P: [], N: [], T: [], Q: [], wiersze: 0 });

const MOSTEK = 6000, MOSTEK_D = 6000;                                         // najdłuższa przerwa (w indeksach siatki lekkiej i dokładnej), którą opłaca się narysować razem z sąsiadami zamiast osobnym poleceniem
/** zakresy odcinków kawałka, które już wyrosły (odcinki leżą w siatce po kolei); pole: 'trk' – dokładna siatka, 'trk0' – lekka. Niewyrosłych shader i tak nie rysuje, więc nie ma po co ich posyłać */
function wyrosle(k, wzrost, pole, mostek, K) { const Z = []; for (const e of k.L) { if (wzrost[e.nr] <= .0005 || (K && !K.wKadrze(e.b, 6))) continue; const o = Z[Z.length - 1], [p, n] = e[pole]; if (o && p - o[0] - o[1] <= mostek) o[1] = p + n - o[0]; else Z.push([p, n]); } return Z; }
/** skleja zakresy lekkiej siatki przez krótkie przerwy, w których żaden odcinek jeszcze nie wyrósł: shader i tak wyrzuca je w całości, więc obraz jest ten sam */
function zszyj(Z, kolej, wzrost) {
  const W = []; let i = 0;
  for (const z of Z) {
    if (!z[1]) continue; const o = W[W.length - 1]; if (!o) { W.push([z[0], z[1]]); continue; }
    const kon = o[0] + o[1]; if (z[0] - kon <= MOSTEK) { while (i < kolej.length && kolej[i].trk0[0] < kon) i++; let j = i; while (j < kolej.length && kolej[j].trk0[0] < z[0] && wzrost[kolej[j].nr] <= .0005) j++;
      if (j >= kolej.length || kolej[j].trk0[0] >= z[0]) { o[1] = z[0] + z[1] - o[0]; continue; } }
    W.push([z[0], z[1]]);
  }
  return W;
}
const PROG_DOKL = 3;                                                          // dokładna siatka dopiero wtedy, gdy nerw ma na ekranie taki promień (px); cieńszy wygląda tak samo z pięcioma bokami
/** Nerwy jednej paczki. L = odcinki do zbudowania (z numerami), E = wszystkie znane odcinki (rodzice mogą być w innej paczce).
    Lekka siatka powstaje od razu. Dokładna – dopiero gdy jest potrzebna, kawałkami (okolica ciała × poziom), po kilka milisekund na klatkę, zaczynając od tego, co widać. */
export class Rury {
  constructor(gl, L, E) {
    this.gl = gl; this.L = L; this.E = E; const cien = e => (e.rs > 1.15 ? 0 : 1), kolej = this.kolej = L.slice().sort((a, b) => a.pz - b.pz || a.kom - b.kom || cien(a) - cien(b) || a.nr - b.nr), wy = pusto(), I = []; this.kaw = []; this.nt = 0; let kw = null;
    for (const e of kolej) {
      const key = e.pz * 1e4 + e.kom * 2 + cien(e), v0 = wy.P.length / 3, n = odcinek0(e, wy), i0 = I.length; for (let j = 0; j < n - 1; j++) for (let q = 0; q < BOKI0; q++) { const a = v0 + j * (BOKI0 + 1) + q, b = a + BOKI0 + 1; I.push(a, a + 1, b, a + 1, b + 1, b); } e.trk0 = [i0, I.length - i0]; e.trk = null;
      if (!kw || kw.key !== key || kw.L.length > 24) { kw = { key, od: i0, ile: 0, L: [], rm: 0, b: null, s: null, wy: null, gdzie: 0 }; this.kaw.push(kw); } kw.ile = I.length - kw.od; kw.L.push(e); kw.rm = Math.max(kw.rm, e.rs); kw.b = kw.b ? suma(kw.b, e.b) : e.b.slice();
    }
    this.s0 = siatka(gl, wy, I);
  }
  /** dokładne siatki tego, co widać; najwyżej ms milisekund; zwraca, czy coś jeszcze zostało */
  dokladaj(K, wzrost, ms, pmm) {
    const t0 = performance.now(); for (const k of this.kaw) {
      if (k.s || k.rm * pmm < PROG_DOKL || !K.wKadrze(k.b, 6) || !k.L.some(e => wzrost[e.nr] > .0005)) continue; if (!k.wy) { k.wy = pusto(); k.I = []; }
      while (k.gdzie < k.L.length) { const e = k.L[k.gdzie], w = k.wy, v0 = w.P.length / 3, w0 = w.wiersze, M = odcinek(e, this.E, w), n = w.wiersze - w0, i0 = k.I.length; for (let j = 0; j < n - 1; j++) for (let q = 0; q < M; q++) { const a = v0 + j * (M + 1) + q, b = a + M + 1; k.I.push(a, a + 1, b, a + 1, b + 1, b); } e.trk = [i0, k.I.length - i0]; k.gdzie++; if (performance.now() - t0 > ms) return true; }
      k.s = siatka(this.gl, k.wy, k.I); this.nt += k.I.length / 3; k.nI = k.I.length; k.wy = k.I = null; if (performance.now() - t0 > ms) return true;
    }
    return false;
  }
  /** rysuje to, co jest w kadrze i już wyrosło; tylko – warunek na numer odcinka; lekko – lekka siatka; kawalki – tylko te kawałki siatki, w których jest taki odcinek (cały kawałek to jedno polecenie); zwraca liczbę wywołań karty */
  rysuj(K, wzrost, tylko, lekko, pmm, kawalki) {
    const Z0 = []; let w = 0; for (const k of this.kaw) {
      if (!K.wKadrze(k.b, 6)) continue; const dok = !lekko && k.s && k.rm * pmm >= PROG_DOKL; if (!tylko) { if (!k.L.some(e => wzrost[e.nr] > .0005 && (!kawalki || kawalki(e.nr)))) continue; if (dok) w += k.s.rysuj(wyrosle(k, wzrost, 'trk', MOSTEK_D, K)); else Z0.push(...wyrosle(k, wzrost, 'trk0', 0)); continue; }
      const Z = dok ? [] : Z0; for (const e of k.L) if (tylko(e.nr)) Z.push(dok ? e.trk : e.trk0); if (dok && Z.length) w += k.s.rysuj(Z);
    } return Z0.length ? w + this.s0.rysuj(zszyj(Z0, this.kolej, wzrost)) : w;
  }
  zwolnij() { this.s0.zwolnij(); for (const k of this.kaw) if (k.s) k.s.zwolnij(); }
}
export function suma(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], d = Math.hypot(dx, dy, dz); if (d + b[3] <= a[3]) return a; if (d + a[3] <= b[3]) return b.slice(); const R = (d + a[3] + b[3]) / 2, t = (R - a[3]) / (d || 1); return [a[0] + dx * t, a[1] + dy * t, a[2] + dz * t, R]; }
