// Obszary unerwienia skóry. Obszar to kilka „pociągnięć pędzla” (odcinek z promieniem) opisanych w danych; sąsiednie nerwy wzajemnie wyznaczają sobie granice,
// więc brzegi są gładkie i pola nie zachodzą na siebie. Wartość liczy się na wierzchołkach skóry, a gładką krawędź rysuje karta graficzna.

/** P – paczka ze skórą, opis – nazwy pól do pokazania, pola: {nazwa: {k: [[x0,y0,z0,x1,y1,z1,r], …], obok: [nazwy sąsiadów]}} (strona lewa), str: strona ciała */
export function obszarNaSkorze(P, opis, pola, str) {
  const Z = new Float32Array(P.n).fill(-1), moje = opis.filter(n => pola[n]), K = [], S = []; if (!moje.length) return Z; const strony = str === 'S' ? [1, -1] : [str === 'P' ? -1 : 1];
  for (const zn of strony) { for (const n of moje) for (const k of pola[n].k) K.push([k[0] * zn, k[1], k[2], k[3] * zn, k[4], k[5], k[6]]); const obok = new Set(moje.flatMap(n => pola[n].obok || [])); for (const n of obok) if (!moje.includes(n) && pola[n]) for (const k of pola[n].k) S.push([k[0] * zn, k[1], k[2], k[3] * zn, k[4], k[5], k[6]]); }
  let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const k of K) for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], k[i] - k[6] * 1.6, k[3 + i] - k[6] * 1.6); hi[i] = Math.max(hi[i], k[i] + k[6] * 1.6, k[3 + i] + k[6] * 1.6); }
  const f = (L, x, y, z) => { let m = -1e9; for (const k of L) { const dx = k[3] - k[0], dy = k[4] - k[1], dz = k[5] - k[2], l = dx * dx + dy * dy + dz * dz || 1e-6; let t = ((x - k[0]) * dx + (y - k[1]) * dy + (z - k[2]) * dz) / l; t = t < 0 ? 0 : t > 1 ? 1 : t; const v = 1 - Math.hypot(x - k[0] - dx * t, y - k[1] - dy * t, z - k[2] - dz * t) / k[6]; if (v > m) m = v; } return m; };
  const p = P.poz; for (const o of P.ob) { if (o.g !== 'skora') continue; for (let i = o.w[0]; i < o.w[0] + o.w[1]; i++) { const x = p[3 * i], y = p[3 * i + 1], z = p[3 * i + 2]; if (x < lo[0] || x > hi[0] || y < lo[1] || y > hi[1] || z < lo[2] || z > hi[2]) continue; const a = f(K, x, y, z); if (a < -.6) continue; const b = S.length ? f(S, x, y, z) : -9; Z[i] = Math.min(a, a - b); } }
  return Z;
}
