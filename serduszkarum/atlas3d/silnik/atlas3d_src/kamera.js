// Kamera „obrotowego stolika”: stan = (azymut, wysokość, środek, ln skali). Skala = px na mm w miejscu oglądanym.
// Odległość nigdy nie spada poniżej D_MIN (dalsze przybliżanie zwęża kąt), więc kamera nie wchodzi do wnętrza ciała.
import * as T from 'three';
const D0 = 4200, D_MIN = 1150, RAD = Math.PI / 180, ogr = (x, a, b) => Math.min(b, Math.max(a, x));
const SR = [0, -92, 782], WYS = 1735, SZER = 930;                          // środek i wymiary postaci (mm)
const PUD = [[-430, 430], [-240, 110], [-75, 1640]];
export class Kamera {
  constructor(el, hak) {
    this.el = el; this.hak = hak; this.kam = new T.PerspectiveCamera(24, 1, 10, 9000); this.kam.matrixAutoUpdate = false; this.kam.up.set(0, 0, 1);
    this.az = 0; this.elw = 0; this.cel = SR.slice(); this.W = this.H = 1; this.mar = { lewy: 0, prawy: 0, gora: 0, dol: 0 }; this.marC = { ...this.mar }; this.lnS = 0; this.lnC = null; this.kot = null;
    this.v = { az: 0, el: 0, x: 0, y: 0 }; this.lot = null; this.pal = new Map(); this.R = [1, 0, 0]; this.U = [0, 0, 1]; this.F = [0, 1, 0]; this.P = [0, -D0, 800]; this.bezRuchu = false; this.gestem = false; this.licz();
    this.nasl = []; const on = (t, f, o) => { el.addEventListener(t, f, o); this.nasl.push(() => el.removeEventListener(t, f, o)); };
    on('pointerdown', e => this.dol(e)); on('pointermove', e => this.rusz(e)); on('pointerup', e => this.gora(e)); on('pointercancel', e => this.gora(e, true)); on('lostpointercapture', e => this.pal.has(e.pointerId) && this.gora(e, true));
    on('pointerleave', () => this.hak.najazd(null)); on('wheel', e => this.kolko(e), { passive: false }); on('contextmenu', e => e.preventDefault()); on('dblclick', e => e.preventDefault()); on('gesturestart', e => e.preventDefault());
  }
  get skala() { return Math.exp(this.lnS); }
  get m() { return this.skala / this.calosc(); }
  /** skala, przy której w wolnej części ekranu mieści się cały człowiek */
  calosc() { const m = this.marC; return Math.max(.05, Math.min((this.H - m.gora - m.dol) * .93 / WYS, (this.W - m.lewy - m.prawy) * .94 / SZER)); }
  srodekEkranu() { const m = this.mar; return [(m.lewy + this.W - m.prawy) / 2, (m.gora + this.H - m.dol) / 2]; }
  wolne() { const m = this.marC; return [Math.max(60, this.W - m.lewy - m.prawy), Math.max(60, this.H - m.gora - m.dol)]; }
  odleglosc(s = this.skala) { return Math.hypot(D0 * this.calosc() / s, D_MIN); }
  licz() {
    const a = this.az * RAD, e = this.elw * RAD, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e), s = this.skala, D = this.D = this.odleglosc(s), f = this.f = s * D, c = this.cel;
    this.R = [ca, sa, 0]; this.U = [-sa * se, ca * se, ce]; this.F = [-sa * ce, ca * ce, -se]; const { R, U, F } = this; this.P = [c[0] - F[0] * D, c[1] - F[1] * D, c[2] - F[2] * D];
    [this.cx, this.cy] = this.srodekEkranu(); const k = this.kam, near = Math.max(20, D - 1900), far = D + 2300; this.near = near; this.far = far;
    k.matrix.set(R[0], U[0], -F[0], this.P[0], R[1], U[1], -F[1], this.P[1], R[2], U[2], -F[2], this.P[2], 0, 0, 0, 1); k.matrixWorld.copy(k.matrix); k.matrixWorldInverse.copy(k.matrix).invert(); k.position.set(...this.P); k.matrixWorldNeedsUpdate = false;
    k.projectionMatrix.set(2 * f / this.W, 0, 1 - 2 * this.cx / this.W, 0, 0, 2 * f / this.H, 2 * this.cy / this.H - 1, 0, 0, 0, -(far + near) / (far - near), -2 * far * near / (far - near), 0, 0, -1, 0); k.projectionMatrixInverse.copy(k.projectionMatrix).invert();
  }
  /** punkt świata → out[x px, y px, głębokość mm] */
  rzut(x, y, z, o) { const { P, R, U, F } = this, a = x - P[0], b = y - P[1], c = z - P[2], d = a * F[0] + b * F[1] + c * F[2], k = this.f / Math.max(1, d); o[0] = this.cx + (a * R[0] + b * R[1]) * k; o[1] = this.cy - (a * U[0] + b * U[1] + c * U[2]) * k; o[2] = d; return o; }
  zEkranu(sx, sy, d) { const { P, R, U, F } = this, X = (sx - this.cx) / this.f * d, Y = -(sy - this.cy) / this.f * d; return [0, 1, 2].map(i => P[i] + R[i] * X + U[i] * Y + F[i] * d); }
  glebokosc(p) { const { P, F } = this; return (p[0] - P[0]) * F[0] + (p[1] - P[1]) * F[1] + (p[2] - P[2]) * F[2]; }
  /** ustaw środek tak, żeby punkt świata p był na ekranie w (sx,sy), dl = jego głębokość względem osi obrotu */
  przypnij(p, sx, sy, dl) { this.licz(); const { R, U, F } = this, Z = this.D + dl, X = (sx - this.cx) / this.f * Z, Y = -(sy - this.cy) / this.f * Z; for (let i = 0; i < 3; i++) this.cel[i] = p[i] - R[i] * X - U[i] * Y - F[i] * dl; this.licz(); }
  granice() { const c = this.calosc(); return [Math.log(c * .82), Math.log(Math.max(c * 14, Math.min(c * 75, 42)))]; }

  // ——— gesty ———
  poz(e) { const r = this.el.getBoundingClientRect(); return [(e.clientX - r.left) * (this.W / (r.width || 1)), (e.clientY - r.top) * (this.H / (r.height || 1))]; }
  dol(e) {
    if (e.pointerType === 'mouse' && e.button > 2) return; const p = this.poz(e); this.pal.set(e.pointerId, { x: p[0], y: p[1], x0: p[0], y0: p[1], t0: e.timeStamp, typ: e.pointerType, prz: e.button === 1 || e.button === 2 || e.shiftKey, cel: e.target });
    try { this.el.setPointerCapture(e.pointerId); } catch { /* syntetyczne zdarzenia */ }
    this.przerwij(); this.v = { az: 0, el: 0, x: 0, y: 0 }; if (this.pal.size === 1) { this.ruszone = false; this.kotOb = null; } else { this.ruszone = true; this.dwa = null; } this.tOst = e.timeStamp;
  }
  rusz(e) {
    const p = this.poz(e), q = this.pal.get(e.pointerId); if (!q) { if (e.pointerType !== 'touch') this.hak.najazd(p, e); return; }
    const dx = p[0] - q.x, dy = p[1] - q.y; if (!this.ruszone && Math.hypot(p[0] - q.x0, p[1] - q.y0) < (q.typ === 'touch' ? 9 : 4)) return;
    if (!this.ruszone) { this.ruszone = true; q.x = p[0]; q.y = p[1]; this.el.classList.add('ciag'); this.hak.najazd(null); this.hak.poczatek(); return; }
    q.x = p[0]; q.y = p[1]; const dt = Math.max(4, e.timeStamp - this.tOst); this.gestem = true;
    if (this.pal.size === 1) { this.tOst = e.timeStamp; if (q.prz) { this.hak.wlasny(); this.przesun(dx, dy); this.pred(dt, 0, 0, dx, dy); } else { const k = this.czulosc(); this.obrot(-dx * k, dy * k); this.pred(dt, -dx * k, dy * k, 0, 0); } }
    else if (this.pal.size === 2) { this.palce(e.timeStamp); this.hak.wlasny(); }
    this.hak.zadanie();
  }
  czulosc() { return ogr(205 / Math.min(this.W, this.H), .2, .52); }
  pred(dt, a, b, x, y) { const w = Math.min(1, dt / 45), v = this.v; v.az += (a / dt - v.az) * w; v.el += (b / dt - v.el) * w; v.x += (x / dt - v.x) * w; v.y += (y / dt - v.y) * w; }
  palce(t) {
    const [a, b] = [...this.pal.values()], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), k = Math.atan2(b.y - a.y, b.x - a.x), d = this.dwa;
    if (!d) { const p = this.hak.punktPod(mx, my); this.dwa = { mx, my, r, k, p, dl: this.glebokosc(p) - this.D }; return; }
    let dk = k - d.k; if (dk > Math.PI) dk -= 2 * Math.PI; if (dk < -Math.PI) dk += 2 * Math.PI; const [lo, hi] = this.granice(); let dl = Math.log(r / d.r); if ((this.lnS < lo && dl < 0) || (this.lnS > hi && dl > 0)) dl *= .25;
    this.lnS += dl; d.dl *= Math.min(1, Math.exp(-Math.abs(dl) * 1.2)); this.az += dk / RAD * .9; const dt = Math.max(4, t - this.tOst); this.tOst = t; this.pred(dt, 0, 0, mx - d.mx, my - d.my); this.przypnij(d.p, mx, my, d.dl); d.mx = mx; d.my = my; d.r = r; d.k = k; this.lnC = null;
  }
  gora(e, anul) {
    const q = this.pal.get(e.pointerId); if (!q) return; this.pal.delete(e.pointerId); try { this.el.releasePointerCapture(e.pointerId); } catch { /* */ }
    if (this.pal.size) { this.dwa = null; this.kotOb = null; for (const p of this.pal.values()) { p.x0 = p.x; p.y0 = p.y; } return; }
    this.el.classList.remove('ciag'); this.dwa = null; if (e.timeStamp - this.tOst > 90 || this.bezRuchu) this.v = { az: 0, el: 0, x: 0, y: 0 }; { const v = this.v; v.az = ogr(v.az, -.2, .2); v.el = ogr(v.el, -.12, .12); v.x = ogr(v.x, -2.2, 2.2); v.y = ogr(v.y, -2.2, 2.2); }
    if (!this.ruszone && !anul && e.timeStamp - q.t0 < 650) { this.v = { az: 0, el: 0, x: 0, y: 0 }; const o = this.ostKlik, p = [q.x0, q.y0], dwa = o && e.timeStamp - o.t < 340 && Math.hypot(o.p[0] - p[0], o.p[1] - p[1]) < 26; this.ostKlik = dwa ? null : { t: e.timeStamp, p }; if (e.button !== 2) this.hak.klik(p, q.typ, dwa, q.cel); }
    this.hak.zadanie();
  }
  kolko(e) {
    e.preventDefault(); const p = this.poz(e); let d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? 400 : 1); d = ogr(d, -240, 240) * (e.ctrlKey ? .0085 : .00165); if (this.lot) this.przerwij();
    this.hak.wlasny(); const [lo, hi] = this.granice(), k = this.kot, t = performance.now(); this.lnC = ogr((this.lnC ?? this.lnS) - d, lo, hi); this.v.x = this.v.y = 0;
    if (!k || t - k.t > 420 || Math.hypot(k.sx - p[0], k.sy - p[1]) > 10) { const q = this.hak.punktPod(p[0], p[1]); this.kot = { p: q, sx: p[0], sy: p[1], dl: this.glebokosc(q) - this.D, t }; } else k.t = t;
    this.gestem = true; if (this.bezRuchu) { this.krok(1e4); this.skok = true; } this.hak.zadanie();
  }
  przesun(dx, dy) { const s = this.skala, { R, U } = this; for (let i = 0; i < 3; i++) this.cel[i] -= (R[i] * dx - U[i] * dy) / s; this.licz(); }
  obrot(a, b) {
    if (!this.kotOb) { const p = this.hak.osObrotu(), o = this.rzut(p[0], p[1], p[2], []); this.kotOb = { p, sx: o[0], sy: o[1], dl: this.glebokosc(p) - this.D }; }
    let e = this.elw + b; if (e > 78) e = this.elw + b * Math.max(0, (90 - this.elw) / 24); if (e < -78) e = this.elw + b * Math.max(0, (90 + this.elw) / 24); this.elw = ogr(e, -88, 88); this.az = this.az + a; const k = this.kotOb; k.dl *= Math.exp(-(Math.abs(a) + Math.abs(b)) / 14); this.przypnij(k.p, k.sx, k.sy, k.dl);
  }
  // ——— ruch własny ———
  przerwij() { const l = this.lot; this.lot = null; this.lnC = null; this.kot = null; if (l) l.ok(false); }
  /** lot do {az, el, cel, skala}; droga łagodnie oddala się po drodze (van Wijk) */
  lec(B, czas) {
    const A = { az: this.az, el: this.elw, cel: this.cel.slice(), w: 1 / this.skala }; let da = B.az == null ? 0 : ((B.az - A.az + 540) % 360 + 360) % 360 - 180; const b = { az: A.az + da, el: B.el ?? A.el, cel: B.cel || A.cel, w: 1 / (B.skala || this.skala) }; this.przerwij(); this.v = { az: 0, el: 0, x: 0, y: 0 }; this.kotOb = null;
    if (this.bezRuchu || czas === 0) { this.az = b.az; this.elw = b.el; this.cel = b.cel.slice(); this.lnS = -Math.log(b.w); this.skok = true; this.licz(); this.hak.zadanie(); return Promise.resolve(true); }
    const d = Math.hypot(...b.cel.map((x, i) => x - A.cel[i])) * 1e-3, w0 = A.w, w1 = b.w, rho = 1.25, r2 = rho * rho, r4 = r2 * r2; let S, f;
    if (d < 1e-4) { S = Math.log(w1 / w0) / rho; f = t => [t, w0 * Math.exp(rho * t * S)]; }
    else { const b0 = (w1 * w1 - w0 * w0 + r4 * d * d) / (2 * w0 * r2 * d), b1 = (w1 * w1 - w0 * w0 - r4 * d * d) / (2 * w1 * r2 * d), q0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), q1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1); S = (q1 - q0) / rho; f = t => { const s = t * S; return [w0 / (r2 * d) * (Math.cosh(q0) * Math.tanh(rho * s + q0) - Math.sinh(q0)), w0 * Math.cosh(q0) / Math.cosh(rho * s + q0)]; }; }
    const T0 = czas || ogr(520 + 330 * Math.abs(S) + 3.2 * Math.abs(da), 620, 1900); return new Promise(ok => { this.lot = { A, b, f, t: 0, T: T0, ok }; this.hak.zadanie(); });
  }
  /** jeden krok ruchu; true = coś się jeszcze rusza */
  krok(dt) {
    let r = !!this.skok; this.skok = false; const M = this.mar, C = this.marC;       // skok: ustawienie bez lotu też trzeba narysować
    for (const k in C) if (M[k] !== C[k]) { const q = this.bezRuchu ? 1 : 1 - Math.exp(-dt / 110); M[k] += (C[k] - M[k]) * q; if (Math.abs(C[k] - M[k]) < .3) M[k] = C[k]; r = true; }
    if (this.lot) {
      const L = this.lot; L.t = Math.min(1, L.t + dt / L.T); const x = L.t, t = x < .5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2, e = .35 * (x * x * (3 - 2 * x)) + .65 * t, [u, w] = L.f(e); this.az = L.A.az + (L.b.az - L.A.az) * e; this.elw = L.A.el + (L.b.el - L.A.el) * e; for (let i = 0; i < 3; i++) this.cel[i] = L.A.cel[i] + (L.b.cel[i] - L.A.cel[i]) * u; this.lnS = -Math.log(w); r = true;
      if (L.t >= 1) { this.az = ((L.b.az + 180) % 360 + 360) % 360 - 180; this.elw = L.b.el; this.cel = L.b.cel.slice(); this.lnS = -Math.log(L.b.w); this.lot = null; L.ok(true); }
    } else {
      if (this.lnC != null) { const d = this.lnC - this.lnS, q = 1 - Math.exp(-dt / 62), k = this.kot; let x = d * q; if (Math.abs(d) < .0012) { x = d; this.lnC = null; } this.lnS += x; if (k) { k.dl *= Math.exp(-Math.abs(x) * 1.3); this.przypnij(k.p, k.sx, k.sy, k.dl); } r = true; }
      if (!this.pal.size) {
        const v = this.v, g = Math.exp(-dt / 290); if (Math.abs(v.az) + Math.abs(v.el) > .0035) { this.obrot(v.az * dt, v.el * dt); r = true; } else v.az = v.el = 0; if (Math.abs(v.x) + Math.abs(v.y) > .012) { this.przesun(v.x * dt, v.y * dt); r = true; } else v.x = v.y = 0; v.az *= g; v.el *= g; v.x *= g; v.y *= g;
        const [lo, hi] = this.granice(); if (this.lnC == null) { const l1 = Math.log(this.calosc()), z = this.lnS < l1 ? l1 : this.lnS > hi ? hi : null; if (z != null) { const q = 1 - Math.exp(-dt / 90); this.lnS += (z - this.lnS) * q; if (Math.abs(z - this.lnS) < .001) this.lnS = z; else r = true; } }
        // miękkie granice: im dalej, tym bliżej środka postaci; na całym człowieku – dokładnie pośrodku
        const luz = ogr((this.m - 1.02) / 1.1, 0, 1); for (let i = 0; i < 3; i++) { const a = SR[i] + (PUD[i][0] - SR[i]) * luz, b = SR[i] + (PUD[i][1] - SR[i]) * luz, c = this.cel[i], z = ogr(c, a, b); if (Math.abs(z - c) > .05) { const q = 1 - Math.exp(-dt / 150); this.cel[i] += (z - c) * q; if (Math.abs(z - this.cel[i]) < .3) this.cel[i] = z; r = true; } }
      }
    }
    this.licz(); return r;
  }
  wRuchu() { return !!this.lot || this.lnC != null || (this.pal.size && this.ruszone) || Math.abs(this.v.az) + Math.abs(this.v.el) + Math.abs(this.v.x) + Math.abs(this.v.y) > .004; }
  rozmiar(W, H) { const m = this.m; const pierw = this.W <= 1; this.W = Math.max(1, W); this.H = Math.max(1, H); if (pierw || !isFinite(m) || m <= 0) { this.lnS = Math.log(this.calosc()); this.cel = SR.slice(); } else this.lnS = Math.log(m * this.calosc()); this.licz(); }
  margines(m, od_razu) { const p = this.m; Object.assign(this.marC, m); if (od_razu || this.bezRuchu) Object.assign(this.mar, this.marC); if (p < 1.12 && !this.lot) this.lnC = Math.log(this.calosc() * Math.max(1, p)); else if (this.lot) { /* lot kończy się w nowym środku sam */ } this.hak.zadanie(); }
  zwolnij() { for (const f of this.nasl) f(); }
}
export const CALOSC = { cel: SR };
