// Rozkodowanie danych naczyń zapisanych przez silnik/pakuj_dane.py ({v:2, z}); starszy zapis {v:1, e:[…]} przechodzi bez zmian.
import { rozprez } from 'cialo-modul';
export async function rozkodujDane(j) {
  if (!j || !j.z) return j; const u = await rozprez(j.z), dl = new DataView(u.buffer, u.byteOffset).getUint32(0, true), M = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + dl))); let i = 4 + dl;
  const li = () => { let x = 0, k = 1, b; do { b = u[i++]; x += (b & 127) * k; k *= 128; } while (b > 127); return x % 2 ? -(x + 1) / 2 : x / 2; };
  const e = M.map(m => { const { n, nr, ...c } = m, os = new Int32Array(3 * n), r = new Array(nr || n); for (let a = 0; a < 3; a++) { let p = 0, q = 0; for (let k = 0; k < n; k++) { const x = li() + (k > 1 ? 2 * p - q : p); q = p; p = x; os[3 * k + a] = x; } } let p = 0; for (let k = 0; k < r.length; k++) r[k] = p += li(); return { ...c, os, r }; });
  const { z, n, ...reszta } = j; return { ...reszta, v: 1, e };
}
