// Paczki danych i ich dociąganie. Paczka to zwykły plik .js: (self.ATLAS_P=self.ATLAS_P||[]).push(['nazwa',{…},'base64…'])
// – wczytuje się znacznikiem <script>, więc działa i na stronie, i z pliku otwartego z dysku (tam fetch jest zablokowany).
import { rozpakuj, rozprez } from './dekoder.js';
import { os } from './rury.js';

export class Paczki {
  constructor(baza, wersja = '') { this.baza = baza.replace(/\/?$/, '/'); this.w = wersja ? '?v=' + wersja : ''; this.ob = new Map(); }
  /** treść paczki; drugi raz ta sama paczka nie jest pobierana */
  wez(n) {
    if (this.ob.has(n)) return this.ob.get(n);
    const p = new Promise((ok, nie) => {
      const bierz = () => { const Q = self.ATLAS_P || (self.ATLAS_P = []), i = Q.findIndex(q => q[0] === n); if (i < 0) return false; ok(Q.splice(i, 1)[0]); return true; }; if (bierz()) return;
      const s = document.createElement('script'); s.src = this.baza + n + '.js' + this.w; s.async = true; s.onload = () => { if (!bierz()) nie(blad(n, 'plik jest pusty')); s.remove(); }; s.onerror = () => { s.remove(); this.ob.delete(n); nie(blad(n, 'nie udało się pobrać')); }; document.head.append(s);
    }); this.ob.set(n, p); return p;
  }
}
/** odbicie na prawą stronę: tułów, szyja i głowa modelu mają płaszczyznę pośrodkową x = −0,65 mm, kończyny i miednica x = 0 (tak samo w narzedzia/zbuduj.py) */
const g = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const odbijPunkt = p => [odbicieX(p[0], p[2]), p[1], p[2]];
export const odbicieX = (x, z) => -x - 1.3 * (1 - g(105, 150, Math.abs(x))) * g(950, 1010, z);
const blad = (n, co) => Object.assign(new Error(`Paczka „${n}”: ${co}.`), { kod: 'dane' });

/** Nerwy: paczka → struktury i odcinki. Punkty co 0,05 mm (różnice), promienie co 0,04 mm; prawa strona powstaje z odbicia. */
export async function rozpakujNerwy([nazwa, m, b64], D) {
  const z = await rozprez(b64), dv = new DataView(z.buffer, z.byteOffset, z.byteLength); let i = 0; const nowe = [];
  for (const s of m.st) { const k = s.cz != null ? s.id + '#' + s.cz : s.id; let S = D.st.get(k); if (!S) { S = { klucz: k, ...s, nry: { L: [], P: [], S: [] }, dzieci: new Set(), rodzice: [] }; D.st.set(k, S); } else Object.assign(S, s, { klucz: k }); S.jest = true; S.paczka = nazwa; }
  const klucze = m.st.map(s => (s.cz != null ? s.id + '#' + s.cz : s.id));
  for (const q of m.od) {
    const [n0, si, str, ile, pocz, odN, odU, kon, doN, doU, poz, para, odNP = -1, odUP = 0, doNP = -1, doUP = 0] = q, K = new Float32Array(3 * ile), r = new Float32Array(ile); let x = 0, y = 0, w = 0;
    for (let j = 0; j < ile; j++) { x += dv.getInt16(i, true); y += dv.getInt16(i + 2, true); w += dv.getInt16(i + 4, true); r[j] = dv.getUint8(i + 6) * .04; i += 7; K[3 * j] = x * .05; K[3 * j + 1] = y * .05; K[3 * j + 2] = w * .05; }
    const S = D.st.get(klucze[si]), dod = (nr, st, K2, odb) => {
      let a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let j = 0; j < ile; j++) for (let k = 0; k < 3; k++) { a[k] = Math.min(a[k], K2[3 * j + k]); b[k] = Math.max(b[k], K2[3 * j + k]); } const c = a.map((v, k) => (v + b[k]) / 2);
      const e = { nr, S, str: st, K: K2, r, rs: r.reduce((p, v) => p + v, 0) / ile, pocz, odN: odb && odNP >= 0 ? odNP : odN < 0 ? -1 : odN + (odb && para & 1 ? 1 : 0), odU: odb && odNP >= 0 ? odUP : odU, kon, doN: odb && doNP >= 0 ? doNP : doN < 0 ? -1 : doN + (odb && para & 2 ? 1 : 0), doU: odb && doNP >= 0 ? doUP : doU, zl: !!(para & 4), poziom: poz, b: [...c, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 2 + 3], pz: Math.min(4, poz), kom: Math.max(0, Math.floor((c[2] + 100) / 260)) * 4 + (c[0] < -130 ? 0 : c[0] > 130 ? 2 : 1), gr: S.gr };
      D.E[nr] = e; S.nry[st].push(nr); nowe.push(e);
    };
    if (str === 'LP') { D.para[n0] = n0 + 1; D.para[n0 + 1] = n0; const K2 = K.slice(); for (let j = 0; j < ile; j++) K2[3 * j] = odbicieX(K[3 * j], K[3 * j + 2]); dod(n0, 'L', K, false); dod(n0 + 1, 'P', K2, true); } else dod(n0, str, K, false);
  }
  for (const e of nowe) e.R = (e.odN >= 0 && D.E[e.odN]) || null; for (const e of nowe) { const o = os(e); e.dl = o.dl; }
  for (const k of klucze) { const S = D.st.get(k); S.rodzice = (S.od || []).map(o => (typeof o === 'string' ? o : o)); for (const r of S.rodzice) { const R = D.st.get(r); if (R) R.dzieci.add(k); } }
  for (const [k, S] of D.st) for (const r of S.rodzice || []) { const R = D.st.get(r); if (R) R.dzieci.add(k); }
  return nowe;
}

/** Bryły: paczka w formacie dekoder.js (JSON + strumienie) */
export async function rozpakujBryly([, m]) { return rozpakuj(m); }
