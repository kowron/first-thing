// Z opisu płytki (pola, tlo, wierzch) robi listę warstw dla malarza: same wielokąty w jednostkach rysunku. Krótkie barwy z plików danych → tkanki: TKANKI.
import { zamk, symetria, podkladPole } from '../rdzen/plytki.js';

/** krótka barwa → tkanka malarza; kilka nazw na to samo, żeby stare pliki i nowe skróty działały razem. Lista dla autora: BRIEF_SCHEMAT.md, p. 7 */
export const TKANKI = {
  sz: 'szara', sz2: 'szara-jasna', szH: 'szara', sg: 'galaretowata', ru: 'szara-ruch', cz: 'szara-czucie', pw: 'szara-auto', ws: 'szara-auto', ci: 'czarna', rubin: 'czerwienne', sinawe: 'sinawe', kora: 'kora', wl: 'wlokna', bi: 'biala', pk: 'peczek', odn: 'peczek', mi: 'mieszana', ts: 'siatkowata', zwoj: 'zwoj', splot: 'splot', mozdzek: 'mozdzek',
  pl: 'plyn', plyn: 'plyn', jama: 'jama', swiatlo: 'powietrze', opona: 'twardowka-opona', pajecza: 'pajecza', miekka: 'miekka', tet: 'tetnica', zyl: 'zyla', chl: 'chlonne', krew: 'krew', krewz: 'krew-zylna', scianat: 'sciana-tetnicy', scianaz: 'sciana-zyly',
  kosc: 'kosc', gabczasta: 'gabczasta', chrzastka: 'chrzastka', miesien: 'miesien', miesienp: 'miesien-przekroj', sciegno: 'sciegno', laczna: 'laczna', wlokno: 'powiez', powiez: 'powiez', tluszcz: 'tluszcz', skora: 'skora', wlasciwa: 'skora-wlasciwa', naskorek: 'naskorek', rogowa: 'rogowa', paznokiec: 'paznokiec', wlos: 'wlos', sluz: 'sluz', przewod: 'przewod', mieszek: 'mieszek', gruczol: 'gruczol', nerw: 'nerw', nerwp: 'nerw-przekroj',
  twardowka: 'twardowka', rogowka: 'rogowka', soczewka: 'soczewka', szkliste: 'szkliste', szklo: 'szkliste', ciecz: 'ciecz', naczyniowka: 'naczyniowka', siatkowka: 'siatkowka', teczowka: 'teczowka', barwnik: 'barwnik',
  ...Object.fromEntries(['m-nablonek', 'm-plaski', 'm-walcowaty', 'm-geste', 'm-rzadkie', 'm-wlokniste', 'm-splotowate', 'm-duze', 'm-komorka', 'm-cialo', 'm-jadro', 'm-slupki', 'pasma'].map(x => [x, x])),
};
const PELNE = new Set(Object.values(TKANKI));
export const malowane = b => (typeof b === 'string' ? TKANKI[b] || (PELNE.has(b) ? b : undefined) : undefined);

// ——— kształty → wielokąty ———
const bez = (a, b, c, d, t) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
function luk([x1, y1], r, duzy, zwrot, [x2, y2]) { const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 1e-6 || r < 1e-6) return [[x2, y2]]; r = Math.max(r, d / 2); const h = Math.sqrt(Math.max(0, r * r - d * d / 4)), z = (duzy ? 1 : 0) === (zwrot ? 1 : 0) ? -1 : 1, cx = (x1 + x2) / 2 - z * h * dy / d, cy = (y1 + y2) / 2 + z * h * dx / d; let a = Math.atan2(y1 - cy, x1 - cx), b = Math.atan2(y2 - cy, x2 - cx); if (zwrot && b < a) b += 2 * Math.PI; if (!zwrot && b > a) b -= 2 * Math.PI; const n = Math.max(3, Math.ceil(Math.abs(b - a) * r / 3)); return Array.from({ length: n }, (_, i) => { const t = a + (b - a) * (i + 1) / n; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }); }
/** ścieżka SVG (M L H V C A Z, liczby bezwzględne) → wielokąty */
export function zSciezki(d, tr = '') {
  const W = []; let P = null, p = [0, 0]; for (const [, z, r] of d.matchAll(/([MLHVCAZ])([^MLHVCAZ]*)/g)) { const n = (r.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number); if (z === 'Z') continue; if (z === 'M') { W.push(P = [[n[0], n[1]]]); p = P[0]; for (let i = 2; i < n.length; i += 2) P.push(p = [n[i], n[i + 1]]); }
    if (z === 'L') for (let i = 0; i < n.length; i += 2) P.push(p = [n[i], n[i + 1]]); if (z === 'H') for (const x of n) P.push(p = [x, p[1]]); if (z === 'V') for (const y of n) P.push(p = [p[0], y]);
    if (z === 'C') for (let i = 0; i < n.length; i += 6) { const q = n.slice(i, i + 6), m = Math.max(3, Math.min(24, Math.ceil(Math.hypot(q[4] - p[0], q[5] - p[1]) / 2))); for (let j = 1; j <= m; j++) P.push([bez(p[0], q[0], q[2], q[4], j / m), bez(p[1], q[1], q[3], q[5], j / m)]); p = [q[4], q[5]]; }
    if (z === 'A') for (let i = 0; i < n.length; i += 7) { const k = [n[i + 5], n[i + 6]]; for (const q of luk(p, n[i], n[i + 3], n[i + 4], k)) P.push(q); p = k; } }
  const T = [...String(tr).matchAll(/(translate|scale|rotate)\(([^)]*)\)/g)].map(m => [m[1], m[2].trim().split(/[\s,]+/).map(Number)]).reverse(); return W.map(P => P.map(q => T.reduce(([x, y], [f, a]) => { if (f === 'translate') return [x + a[0], y + (a[1] || 0)]; if (f === 'scale') return [x * a[0], y * (a[1] ?? a[0])]; const k = a[0] * Math.PI / 180, cx = a[1] || 0, cy = a[2] || 0; return [cx + (x - cx) * Math.cos(k) - (y - cy) * Math.sin(k), cy + (x - cx) * Math.sin(k) + (y - cy) * Math.cos(k)]; }, q)));
}
const odb = P => P.map(([x, y]) => [-x, y]), zaokr = W => W.map(P => P.map(([x, y]) => [Math.round(x * 100) / 100, Math.round(y * 100) / 100]));
/** jeden kształt → wielokąty; lustro – odbity względem osi */
export function wielokaty(k, { gladkosc, lustro } = {}) {
  let W; if (k.d) W = zSciezki(k.d, k.tr); else if (k.e) { const [x, y, a, b, r = 0] = k.e, n = Math.max(20, Math.ceil((a + b) * 1.2)), c = Math.cos(r * Math.PI / 180), s = Math.sin(r * Math.PI / 180); W = [Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n, u = a * Math.cos(t), v = b * Math.sin(t); return [x + u * c - v * s, y + u * s + v * c]; })]; } else W = zSciezki(zamk(k, gladkosc)); return lustro ? W.map(odb) : W;
}
/** gładka linia przez punkty – dla pasm włókien */
function linia(P) { if (P.length < 3) { const [a, b] = P, n = Math.max(6, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3)); return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); } const W = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)], m = Math.max(4, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 3)); for (let j = i ? 1 : 0; j <= m; j++) { const t = j / m, t2 = t * t, t3 = t2 * t; W.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t3))); } } return W; }
const galLustro = g => g.map(([P, w]) => [odb(P), w]);
const kierLustro = w => (typeof w === 'number' ? 180 - w : Array.isArray(w) ? [-w[0], w[1]] : w?.linie ? { linie: w.linie.map(odb) } : w);
const OPCJE = ['wl', 'kol', 'brzeg', 'miekko', 'wys', 'sila', 'gran', 'peczki', 'jasn', 'fala', 'kryc', 'odcien', 'obwod', 'relief', 'polysk', 'chwiej', 'szer', 'ile', 'cien', 'grub', 'zwez', 'cale', 'poza', 'zanik', 'grubosc', 'bok', 'galezie', 'kora', 'przegrody', 'neurony', 'jadro', 'jadra', 'neuron', 'neuron_barwa'];
const wpis = q => (Array.isArray(q) ? (typeof q[0] === 'string' && malowane(q[0]) && !(typeof q[1] === 'string') ? { ...podkladPole([0, q[0], q[1]]), ...q[2] } : podkladPole(q)) : q);

/** wszystkie warstwy płytki od najniższej; płytka bez żadnej tkanki → [] */
export function warstwyPlytki(p) {
  const W = [], dodaj = q => {
    q = wpis(q); const m = malowane(q.b); if (q.b && !m && !q.strefa && !/^(#|url)/.test(q.b)) throw new Error(`${p.id || p.nazwa}: nie ma tkanki „${q.b}”${q.cel ? ` (pole ${q.cel})` : ''}. Są: ${Object.keys(TKANKI).join(' ')}`); if (!m || q.ukryte || q.strefa || !(q.k || q.kilka) || typeof q.k === 'function') return; const o = Object.fromEntries(OPCJE.filter(x => q[x] !== undefined).map(x => [x, q[x]])), L = q.kilka || [q.k];
    const o0 = { ...o }; const jedna = (k, lustro) => { const o = { ...o0 }; if (k?.os && (o.wl === undefined || o.wl === 'wzdluz')) o.wl = { linie: [zSciezki('M' + k.os.map(p => p.join(' ')).join('L'), k.tr)[0]] }; const oo = lustro ? { ...o, ...(o.wl !== undefined ? { wl: kierLustro(o.wl) } : {}), ...(o.galezie ? { galezie: galLustro(o.galezie) } : {}) } : o; W.push({ m, k: zaokr(m === 'pasma' ? [lustro ? odb(linia(k)) : linia(k)] : wielokaty(k, { gladkosc: q.gladkosc ?? p.gladkosc, lustro })), ...(Object.keys(oo).length ? { o: oo } : {}) }); };
    if (q.kilka && m === 'pasma') { W.push({ m, k: zaokr(L.map(k => linia(k?.os || k))), o: { ...o0, zbior: 1 } }); return; }      // wiele osobnych włókien: każda linia raz
    if (q.kilka && (m === 'm-cialo' || m === 'm-jadro' || q.zbior)) { const o1 = { ...o0, zbior: 1 }; if (o1.wl === undefined) o1.wl = 0; W.push({ m, k: zaokr(L.flatMap(k => wielokaty(k, { gladkosc: q.gladkosc ?? .55 }))), o: o1 }); return; }      // komórki: wszystkie w jednej warstwie
    for (const k of L) { if (p.bezOdbicia || q.jeden) { jedna(k, false); continue; } if (q.srodek) { jedna(m !== 'pasma' && Array.isArray(k) ? symetria(k) : k, false); continue; } if (q.strona !== -1) jedna(k, false); if (q.strona !== 1) jedna(k, true); }
  };
  for (const q of p.tlo || []) dodaj(q); if (p.bryla && p.obrys) dodaj({ srodek: 1, jeden: 1, b: p.bryla, k: p.obrys, grubosc: 5, ...p.bryla_o }); for (const q of p.pola || []) if (!q.na) dodaj(q); for (const q of p.wierzch || []) dodaj(q); for (const q of p.pola || []) if (q.na) dodaj(q); return W;
}
/** granice obrazu: płytka z zapasem na korzenie i cień */
export function graniceObrazu(p, W) { const g = p.pole ? { x0: p.pole[0], y0: p.pole[1], x1: p.pole[2], y1: p.pole[3] } : (() => { const X = W.flatMap(w => w.k.flat()); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of X) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const s = Math.max(0, ...W.filter(w => w.m === 'pasma').map(w => Math.max(...[].concat(w.o?.szer || 6)) / 2)); return { x0: x0 - s, y0: y0 - s, x1: x1 + s, y1: y1 + s }; })(), z = p.malarz?.cien === 0 ? 2 : 9, gr = Math.max(p.malarz?.cien === 0 ? 0 : 8, ...W.map(w => w.o?.grubosc || 0)); return p.pole ? [g.x0 - 9, g.y0 - 9, g.x1 + 9, g.y1 + 13] : [g.x0 - z, g.y0 - z, g.x1 + z, g.y1 + z + gr].map(x => Math.round(x * 10) / 10); }
