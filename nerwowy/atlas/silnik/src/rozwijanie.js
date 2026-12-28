// Wejście dla schematów: nerw, który odkleja się od ciała i układa w schemat (WIZJA, p. 9; umowa: UMOWA_SCHEMATY.md, p. 8).
// Silnik daje tylko położenie osi na ekranie, krycie ciała i znak po każdej klatce; samo układanie nici należy do schematów.
import { os } from './rury.js';

export class Rozwijanie {
  constructor(A) { this.A = A; this.f = new Set(); }
  /** osie nerwu w mm: [{klucz, str, n, P: [x,y,z,…], r: [mm…], s: [mm…], D0}] */
  os(id, str) { return this.A.osNerwu(id, str); }
  /** te same osie na ekranie, w px od lewego górnego rogu atlasu: [{klucz, n, XY: [x,y,…], r: [px…], u: [0…1]}] */
  naEkranie(id, str) { const K = this.A.K, q = [0, 0, 0]; return this.os(id, str).map(o => { const XY = new Float32Array(2 * o.n), r = new Float32Array(o.n), u = new Float32Array(o.n), dl = o.s[o.n - 1] || 1; for (let i = 0; i < o.n; i++) { K.rzut(o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2], q); XY[2 * i] = q[0]; XY[2 * i + 1] = q[1]; r[i] = o.r[i] * K.f / Math.max(1, q[2]); u[i] = o.s[i] / dl; } return { klucz: o.klucz, n: o.n, XY, r, u }; }); }
  /** krycie całej postaci (bryły, skóra, cień): 1 – zwykły obraz, 0 – samo tło i nerwy */
  cialo(k) { if (k != null) { this.A.cialoK = Math.min(1, Math.max(0, k)); this.A.brud = true; this.A.zadanie(); } return this.A.cialoK; }
  /** krycie samych podanych nerwów (gdy zastąpiły je nici); bez listy – wszystkich. null oddaje sterowanie silnikowi */
  nerwy(k, L) { const A = this.A; if (k == null) A.nerwyK = null; else { A.nerwyK = A.nerwyK || new Map(); const S = L ? new Set(L) : null; for (const e of A.D.E) if (e && (!S || S.has(e.S.id) || S.has(e.S.klucz))) A.nerwyK.set(e.nr, k); } A.przelicz(); A.zadanie(); }
  /** f() po każdej narysowanej klatce; zwraca funkcję, która to odłącza */
  poKlatce(f) { this.f.add(f); return () => this.f.delete(f); }
  klatka() { for (const f of this.f) f(); }
}

/** oś odcinka (używa jej też okno szukania punktów) */
export { os };
