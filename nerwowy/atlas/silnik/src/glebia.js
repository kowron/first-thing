// Mapa głębi: mały obrazek odległości do najbliższej pełnej bryły, liczony po zatrzymaniu kamery i odczytywany w tle.
// Dzięki niej wiadomo, co jest pod palcem (oś przybliżania) i które miejsca nerwów są zasłonięte (napisy).
import { Bufor } from './gl.js';
const PODZ = 5;
export class Glebia {
  constructor(A) { this.A = A; this.jest = false; this.nr = 0; }
  zeruj() { this.b = null; this.jest = false; this.wToku = null; }
  rozmiar() { if (this.b) { this.b.zwolnij(); this.b = null; } this.jest = false; }
  nieaktualna() { this.stara = true; }
  klucz_() { const K = this.A.K; return [K.az, K.elw, K.ro, K.lnS, ...K.cel, K.mar.prawy, K.mar.dol].map(v => v.toFixed(3)).join(); }
  /** czy pomiar dotyczy tego, co widać teraz */
  swieza() { return this.jest && !this.stara && this.klucz === this.klucz_(); }
  czeka() { return !!this.t || !!this.wToku; }
  zaplanuj(zaraz) { const k = this.klucz_(); if (this.wToku || (this.jest && k === this.klucz && !this.stara)) return; clearTimeout(this.t); this.t = setTimeout(() => { this.t = 0; this.licz(this.klucz_()); }, zaraz ? 20 : 70); }
  licz(klucz, wRuchu) {
    const A = this.A, { gl, K } = A; if (A.koniec || A.utrata || (K.wRuchu() && !wRuchu) || this.wToku) return; this.tL = performance.now(); const kam = { P: K.P, R: K.R, U: K.U, F: K.F, f: K.f, cx: K.cx, cy: K.cy, cel: K.cel.slice(), D: K.D }; const w = Math.max(8, Math.ceil(K.W / PODZ)), h = Math.max(8, Math.ceil(K.H / PODZ)); if (!this.b) this.b = new Bufor(gl, w, h); const z = [Math.max(K.blisko, K.D - 1300), K.D + 1300]; this.stara = false; this.klucz = null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.b.f); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); A.P.glebia.uzyj().daj({ ...A.prze.uni, uPV: K.PV, uV: K.V, uStan: A.sB.tex, uZakres: z }); A.bryly(A.P.glebia, A.listaBryl(B => B.kp > .5));
    const pb = gl.createBuffer(), n = w * h * 4; gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.bufferData(gl.PIXEL_PACK_BUFFER, n, gl.STREAM_READ); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null); const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); const nr = ++this.nr; let ile = 0; const g = { x: K.W, y: K.H };
    const czekaj = () => { if (A.koniec || A.utrata) return; const s = gl.clientWaitSync(f, 0, 0); if (s === gl.TIMEOUT_EXPIRED && ile++ < 120) { this.wToku = setTimeout(czekaj, 8); return; } this.wToku = null; gl.deleteSync(f); if (nr === this.nr && s !== gl.WAIT_FAILED) { const t = new Uint8Array(n); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, t); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); this.d = t; this.w0 = w; this.h0 = h; this.W = g.x; this.H = g.y; this.z = z; this.jest = true; this.klucz = klucz; this.kam = kam; A.napisy.trzeba = true; A.zadanie(); } gl.deleteBuffer(pb); }; this.wToku = setTimeout(czekaj, 4);
  }
  /** odległość (mm od kamery) najbliższej pełnej bryły w punkcie ekranu; Infinity = tło albo brak pomiaru */
  w(x, y) { if (!this.jest) return Infinity; const i = Math.floor(x / this.W * this.w0), j = this.h0 - 1 - Math.floor(y / this.H * this.h0); if (i < 0 || j < 0 || i >= this.w0 || j >= this.h0) return Infinity; const q = (j * this.w0 + i) * 4, b = this.d; if (!b[q + 3]) return Infinity; return this.z[0] + (b[q] / 255 + b[q + 1] / 65025 + b[q + 2] / 16581375) * (this.z[1] - this.z[0]); }
  /** czy pełna bryła zasłania punkt (x, y, z) w mm o więcej niż tol. Punkt rzuca się tą kamerą, z której zrobiono pomiar, więc odpowiedź jest dobra także w trakcie ruchu, gdy pomiar jest sprzed chwili */
  zaslania(x, y, z, tol) { if (!this.jest) return false; const { P, R, U, F, f, cx, cy } = this.kam, a = x - P[0], b = y - P[1], c = z - P[2], d = a * F[0] + b * F[1] + c * F[2], k = f / Math.max(1, d); return this.w(cx + (a * R[0] + b * R[1] + c * R[2]) * k, cy - (a * U[0] + b * U[1] + c * U[2]) * k) < d - tol; }
  /** przelicza punkt bieżącego ekranu na ekran z chwili pomiaru (przesunięcie i skala) */
  naPomiar() { if (!this.jest) return null; const K = this.A.K, q = this.kam, o = K.rzut(...q.cel, [0, 0, 0]), s = (q.f / q.D) / (K.f / Math.max(1, o[2])); return (x, y) => this.w(q.cx + (x - o[0]) * s, q.cy + (y - o[1]) * s); }
  /** w ruchu: nowy pomiar, gdy obraz od poprzedniego wyraźnie się obrócił albo powiększył */
  wRuchu(t) { const K = this.A.K, q = this.kam; if (this.czeka() || (this.tL && t - this.tL < 380)) return; if (q && K.F[0] * q.F[0] + K.F[1] * q.F[1] + K.F[2] * q.F[2] > .993 && Math.abs(Math.log(K.f / K.D * q.D / q.f)) < .5) return; this.licz(this.klucz_(), true); }
  zwolnij() { clearTimeout(this.t); clearTimeout(this.wToku); if (this.b) this.b.zwolnij(); }
}
