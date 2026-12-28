// Pola skóry: które miejsce czuje który nerw. Pole to kilka „pociągnięć pędzla” (odcinek z promieniem) opisanych w pliku okolicy (O.pole); sąsiednie pola same wyznaczają sobie granicę.
// Skóra pod polami jest raz zagęszczona, więc brzegi są gładkie. Dwa obrazy z tej samej siatki: pole wybranego nerwu (błękitny obrys i lekkie wypełnienie) oraz mapa wszystkich pól (fajans z białą fugą, tylko lewa strona ciała).
import { Program, Siatka, SRGB_GLSL } from './gl.js';
import { KULA_GLSL } from './kule.js';

const OCZKO = 9;                                                              // najdłuższy bok trójkąta po zagęszczeniu (mm)
const VS = `in vec3 aP;in vec4 aN;in float aV;in float aT;uniform mat4 uPV,uV;uniform float uMx;uniform vec3 uBarwy[6];out vec3 vP;out vec3 vN;out float vV;out float vX;flat out vec3 vB;
void main(){vec3 p=vec3(aP.x*uMx,aP.yz);vec4 e=uV*vec4(p,1.);vP=e.xyz;vN=mat3(uV)*vec3(aN.x*uMx,aN.yz);vV=aV;vX=aP.x;vB=uBarwy[int(aT+.5)];gl_Position=uPV*vec4(p,1.);}`;
const WSP = `${SRGB_GLSL}${KULA_GLSL}in vec3 vP;in vec3 vN;in float vV;in float vX;flat in vec3 vB;out vec4 wy;uniform float uKr,uLin,uWyp;uniform vec3 uFuga;`;
const FP = `${WSP}void main(){if(vX<-.65)discard;vec3 N=normalize(vN),V=normalize(-vP);float nv=clamp(dot(N,V),0.,1.),g=max(fwidth(vV),1e-5),w=smoothstep(-g,g,vV),b=1.-smoothstep(uLin*.55,uLin*.55+1.,abs(vV)/g);if(w+b<.01)discard;
 float bl=smoothstep(.8,1.,dot(sr(kula(1.,N,V)),vec3(.3,.5,.2)));vec3 c=mix(vB,vec3(1.),bl*.5*w);wy=vec4(c,clamp(w*uWyp*(.42+.5*pow(1.-nv,1.8))+b*mix(.62,.85,uWyp)+w*bl*.12,0.,.96)*uKr);}`;
const FM = `${WSP}void main(){if(vX<-.65)discard;vec3 N=normalize(vN),V=normalize(-vP);float g=max(fwidth(vV),1e-5),w=smoothstep(-g,g,vV),b=1.-smoothstep(uLin*.55,uLin*.55+1.,abs(vV)/g);if(w+b<.01)discard;
 vec3 s=sr(kula(0.,N,V));float bl=smoothstep(.8,1.,dot(s,vec3(.3,.5,.2))),br=1.-smoothstep(0.,5.5,vV/g);vec3 c=mix(vB,vec3(1.),.16)*mix(vec3(1.),s*1.08,.55);c=mix(c,vB*.80,br*.75);c=mix(c,vec3(1.),bl*.55);c=mix(c,uFuga,b*.95);wy=vec4(c,clamp(max(w*.88,b*.95),0.,.96)*uKr);}`;
const FZ = `${WSP}void main(){if(vX<-.65||vV<0.)discard;wy=vec4(0.);}`;
const ATR = ['aP', 'aN', 'aV', 'aT'];

export class Pola {
  constructor(gl) { this.gl = gl; this.pp = new Program(gl, 'pole skóry', VS, FP, {}, ATR); this.pm = new Program(gl, 'mapa skóry', VS, FM, {}, ATR); this.pz = new Program(gl, 'mapa skóry – głębia', VS, FZ, {}, ATR); this.n = 0; this.s = this.m = null; }
  /** P – paczka ze skórą, pola: {nazwa: {k: [[x0,y0,z0,x1,y1,z1,r], …], obok: […]}} (lewa strona) */
  przygotuj(P, pola) {
    if (this.n || !P || !P.nor) return !!this.n; const N = Object.keys(pola || {}); if (!N.length) return false; this.pola = pola; this.nazwy = N; this.ks = N.map(n => pola[n].k);
    const X = [], M = [], T = [], nr = new Int32Array(P.n).fill(-1), wart = new Float32Array(P.n).fill(-9), p = P.poz, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const K of this.ks) for (const k of K) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], k[i] - k[6] * 1.6, k[3 + i] - k[6] * 1.6); hi[i] = Math.max(hi[i], k[i] + k[6] * 1.6, k[3 + i] + k[6] * 1.6); }
    for (const o of P.ob) { if (o.g !== 'skora') continue; for (let i = o.w[0]; i < o.w[0] + o.w[1]; i++) { const x = p[3 * i], y = p[3 * i + 1], z = p[3 * i + 2]; if (x < -8 || x > hi[0] || y < lo[1] || y > hi[1] || z < lo[2] || z > hi[2]) continue; let m = -9; for (const K of this.ks) m = Math.max(m, maks(K, x, y, z)); wart[i] = m; }
      const we = i => { if (nr[i] < 0) { nr[i] = X.length / 3; X.push(p[3 * i], p[3 * i + 1], p[3 * i + 2]); M.push(P.nor[4 * i], P.nor[4 * i + 1], P.nor[4 * i + 2]); } return nr[i]; }; for (let i = o.t[0]; i < o.t[0] + o.t[1]; i += 3) { const a = P.idx[i], b = P.idx[i + 1], c = P.idx[i + 2]; if (Math.max(wart[a], wart[b], wart[c]) > -.4) T.push(we(a), we(b), we(c)); } }
    if (!T.length) return false; let t = T; const d2 = (a, b) => (X[3 * a] - X[3 * b]) ** 2 + (X[3 * a + 1] - X[3 * b + 1]) ** 2 + (X[3 * a + 2] - X[3 * b + 2]) ** 2, L = OCZKO * OCZKO;
    for (let r = 0; r < 5; r++) {                                              // dzielimy krawędzie, nie trójkąty – dzięki temu między sąsiadami nie ma szpar
      const E = new Map(), sr = (a, b) => { const k = a < b ? a * 1048576 + b : b * 1048576 + a; let m = E.get(k); if (m == null) { m = X.length / 3; X.push((X[3 * a] + X[3 * b]) / 2, (X[3 * a + 1] + X[3 * b + 1]) / 2, (X[3 * a + 2] + X[3 * b + 2]) / 2); const x = M[3 * a] + M[3 * b], y = M[3 * a + 1] + M[3 * b + 1], z = M[3 * a + 2] + M[3 * b + 2], l = Math.hypot(x, y, z) / 127 || 1; M.push(x / l, y / l, z / l); E.set(k, m); } return m; }, W = []; let zm = false;
      for (let i = 0; i < t.length; i += 3) { let a = t[i], b = t[i + 1], c = t[i + 2], x = d2(a, b) > L, y = d2(b, c) > L, z = d2(c, a) > L; const ile = x + y + z; if (!ile) { W.push(a, b, c); continue; } zm = true; if (ile === 3) { const p = sr(a, b), q = sr(b, c), s = sr(c, a); W.push(a, p, s, p, b, q, s, q, c, p, q, s); continue; }
        while (!(ile === 1 ? x : !z)) { [a, b, c] = [b, c, a]; [x, y, z] = [y, z, x]; } const p = sr(a, b); if (ile === 1) W.push(a, p, c, p, b, c); else { const q = sr(b, c); W.push(p, b, q, a, p, q, a, q, c); } } t = W; if (!zm) break; }
    this.n = X.length / 3; this.poz = new Float32Array(X); this.nor = new Int8Array(4 * this.n); for (let i = 0; i < this.n; i++) for (let k = 0; k < 3; k++) this.nor[4 * i + k] = Math.round(M[3 * i + k]); this.t = new Uint32Array(t); this.tony(); return true;
  }
  /** odcień każdego pola: inny niż u sąsiadów */
  tony() { const N = this.nazwy, T = this.ton = new Map(); for (const n of N) { const z = new Set([...(this.pola[n].obok || []), ...N.filter(m => (this.pola[m].obok || []).includes(n))].map(m => T.get(m))); let t = 0; const uz = [0, 0, 0, 0, 0, 0]; for (const v of T.values()) uz[v]++; const K = [0, 1, 2, 3, 4, 5].sort((a, b) => uz[a] - uz[b] || a - b); for (const k of K) if (!z.has(k)) { t = k; break; } T.set(n, t); } }
  siatka(I, V, tn) { const { gl } = this; return new Siatka(gl, [[this.poz, 3], [this.nor, 4, gl.BYTE, true], [V, 1], tn ? [tn, 1, gl.UNSIGNED_BYTE, false] : null], I); }
  /** pole wybranego nerwu: nazwy pól zlewają się w jedno, granicę wyznaczają sąsiedzi */
  wybierz(nazwy) {
    if (this.s) this.s.zwolnij(); this.s = null; const moje = nazwy.filter(n => this.pola && this.pola[n]); if (!moje.length || !this.n) return false; const K = moje.flatMap(n => this.pola[n].k), S = [...new Set(moje.flatMap(n => this.pola[n].obok || []))].filter(n => !moje.includes(n) && this.pola[n]).flatMap(n => this.pola[n].k), V = new Float32Array(this.n), p = this.poz, t = this.t, I = [];
    for (let i = 0; i < this.n; i++) { const x = p[3 * i], y = p[3 * i + 1], z = p[3 * i + 2], a = maks(K, x, y, z); V[i] = a < -.6 || !S.length ? a : Math.min(a, a - maks(S, x, y, z)); } for (let i = 0; i < t.length; i += 3) if (Math.max(V[t[i]], V[t[i + 1]], V[t[i + 2]]) > -.12) I.push(t[i], t[i + 1], t[i + 2]);
    if (!I.length) return false; this.s = this.siatka(new Uint32Array(I), V); return true;
  }
  /** mapa: każde pole to osobny kawałek siatki; na granicy trójkąt należy do obu sąsiadów, a każdy rysuje swoją stronę fugi */
  mapa() {
    if (this.m || !this.n) return !!this.m; const { n, poz: p, t, ks } = this, b1 = new Float32Array(n).fill(-9), b2 = new Float32Array(n).fill(-9), e = this.et = new Int16Array(n).fill(-1); for (let i = 0; i < n; i++) for (let k = 0; k < ks.length; k++) { const v = maks(ks[k], p[3 * i], p[3 * i + 1], p[3 * i + 2]); if (v > b1[i]) { b2[i] = b1[i]; b1[i] = v; e[i] = k; } else if (v > b2[i]) b2[i] = v; }
    const C = ks.map(() => []); for (let i = 0; i < t.length; i += 3) { if (Math.max(b1[t[i]], b1[t[i + 1]], b1[t[i + 2]]) < -.12) continue; const S = new Set([e[t[i]], e[t[i + 1]], e[t[i + 2]]]); for (const k of S) C[k].push(t[i], t[i + 1], t[i + 2]); }
    const X = [], M = [], V = [], W = [], I = [], nr = new Int32Array(n), zn = new Int32Array(n).fill(-1); C.forEach((T, k) => { const tn = this.ton.get(this.nazwy[k]); for (const i of T) { if (zn[i] !== k) { zn[i] = k; nr[i] = V.length; X.push(p[3 * i], p[3 * i + 1], p[3 * i + 2]); M.push(this.nor[4 * i], this.nor[4 * i + 1], this.nor[4 * i + 2], 0); const f = e[i] === k ? b1[i] : maks(ks[k], p[3 * i], p[3 * i + 1], p[3 * i + 2]); V.push(Math.min(f, f - (e[i] === k ? b2[i] : b1[i]))); W.push(tn); } I.push(nr[i]); } });
    const { gl } = this; this.m = new Siatka(gl, [[new Float32Array(X), 3], [new Int8Array(M), 4, gl.BYTE, true], [new Float32Array(V), 1], [new Uint8Array(W), 1, gl.UNSIGNED_BYTE, false]], new Uint32Array(I)); this.b1 = b1; return true;
  }
  /** U: wspólne ustawienia kamery i kul, o: {kr, lin, wyp, barwy (18 liczb), fuga}; strony: [1] lewa, [-1] prawa */
  rysujPole(U, o, strony) { if (!this.s) return 0; const { gl } = this; let w = 0; this.stan(true); for (const mx of strony) { gl.frontFace(mx < 0 ? gl.CW : gl.CCW); this.pp.uzyj().daj({ ...U, uMx: mx, uKr: o.kr, uLin: o.lin, uWyp: o.wyp, uBarwy: o.barwy, uFuga: o.fuga }); w += this.s.rysuj([[0, this.s.n]]); } gl.frontFace(gl.CCW); this.stan(false); return w; }
  rysujMape(U, o) { if (!this.m) return 0; const { gl } = this, u = { ...U, uMx: 1, uKr: o.kr, uLin: o.lin, uBarwy: o.barwy, uFuga: o.fuga }, Z = [[0, this.m.n]]; gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 2); gl.colorMask(false, false, false, false); this.pz.uzyj().daj(u); let w = this.m.rysuj(Z); gl.colorMask(true, true, true, true); gl.disable(gl.POLYGON_OFFSET_FILL); this.stan(true); this.pm.uzyj().daj(u); w += this.m.rysuj(Z); this.stan(false); return w; }
  stan(t) { const { gl } = this; if (t) { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); } else { gl.disable(gl.BLEND); gl.depthMask(true); } }
  /** które pole leży w punkcie skóry (współrzędne lewej strony) */
  wPunkcie(x, y, z) { let n = null, m = 0; (this.ks || []).forEach((K, k) => { const v = maks(K, x, y, z); if (v > m) { m = v; n = this.nazwy[k]; } }); return n; }
  /** promień z oka → punkt na zagęszczonej skórze lewej strony: [x, y, z] albo null */
  traf(a, d, dal) { const { poz: P, t: I } = this; let nt = dal || 1e9, w = null; if (!this.n) return null; for (let i = 0; i < I.length; i += 3) { const u = 3 * I[i], v = 3 * I[i + 1], q = 3 * I[i + 2], ax = P[v] - P[u], ay = P[v + 1] - P[u + 1], az = P[v + 2] - P[u + 2], bx = P[q] - P[u], by = P[q + 1] - P[u + 1], bz = P[q + 2] - P[u + 2], px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (det < 1e-9) continue; const f = 1 / det, sx = a[0] - P[u], sy = a[1] - P[u + 1], sz = a[2] - P[u + 2], uu = f * (sx * px + sy * py + sz * pz); if (uu < 0 || uu > 1) continue; const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax, vv = f * (d[0] * qx + d[1] * qy + d[2] * qz); if (vv < 0 || uu + vv > 1) continue; const s = f * (bx * qx + by * qy + bz * qz); if (s > 1 && s < nt) { nt = s; w = [a[0] + d[0] * s, a[1] + d[1] * s, a[2] + d[2] * s]; } } return w; }
  /** gdzie na ekranie widać każde pole: [{nazwa, p: [x,y,z], ile}], najszersze najpierw */
  miejsca(K, okno) {
    if (!this.mapa()) return []; const { poz: p, nor: N, et, b1 } = this, F = K.F, G = new Map(), o = [0, 0, 0]; for (let i = 0; i < this.n; i += 2) { if (b1[i] < .12 || (N[4 * i] * F[0] + N[4 * i + 1] * F[1] + N[4 * i + 2] * F[2]) > -50) continue; K.rzut(p[3 * i], p[3 * i + 1], p[3 * i + 2], o); if (o[0] < okno[0] || o[0] > okno[2] || o[1] < okno[1] || o[1] > okno[3]) continue; const g = G.get(et[i]) || G.set(et[i], []).get(et[i]); g.push([i, o[0], o[1]]); }
    const W = []; for (const [k, L] of G) { if (L.length < 10) continue; const sx = L.reduce((s, q) => s + q[1], 0) / L.length, sy = L.reduce((s, q) => s + q[2], 0) / L.length; let nb = null, nd = 1e9; for (const q of L) { const d = Math.hypot(q[1] - sx, q[2] - sy) - 60 * b1[q[0]]; if (d < nd) { nd = d; nb = q[0]; } } W.push({ nazwa: this.nazwy[k], p: [p[3 * nb], p[3 * nb + 1], p[3 * nb + 2]], ile: L.length }); } return W.sort((a, b) => b.ile - a.ile);
  }
  zwolnij() { for (const x of [this.s, this.m, this.pp, this.pm, this.pz]) if (x) x.zwolnij(); this.s = this.m = null; }
}
/** największa wartość „pędzla” w punkcie: 1 w osi, 0 na brzegu, ujemna na zewnątrz */
function maks(L, x, y, z) { let m = -9; for (const k of L) { const dx = k[3] - k[0], dy = k[4] - k[1], dz = k[5] - k[2], l = dx * dx + dy * dy + dz * dz || 1e-6; let t = ((x - k[0]) * dx + (y - k[1]) * dy + (z - k[2]) * dz) / l; t = t < 0 ? 0 : t > 1 ? 1 : t; const v = 1 - Math.hypot(x - k[0] - dx * t, y - k[1] - dy * t, z - k[2] - dz * t) / k[6]; if (v > m) m = v; } return m; }
