// KOMÓRKI – pomocnik do rysunków „pod mikroskopem”: rzędy komórek na dowolnej linii, jądra tam, gdzie mają stać, wypustki, rozsiane komórki.
// Wszystko liczy się z ziarna, więc rysunek za każdym razem wychodzi ten sam. Wyniki to listy kształtów do pól: ['id', 'm-cialo', R.ciala], [0, 'm-jadro', R.jadra].
import { elipsa, pas } from './plytki.js';
export const r1 = v => Math.round(v * 100) / 100;
export const losuj = (ziarno = 7) => { let z = ziarno % 2147483646 + 1; for (let i = 0; i < 5; i++) z = (z * 16807) % 2147483647; return () => (z = (z * 16807) % 2147483647) / 2147483647; };

/** gładka krzywa przez punkty jako gęsta łamana – ta sama, którą rysuje malarz */
export function gladka(P, krok = 1.5) {
  if (P.length < 3) { const [a, b] = P, n = Math.max(2, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / krok)); return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); }
  const W = [P[0]]; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / krok)); for (let j = 1; j <= n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; W.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t3))); } } return W;
}
/** miara wzdłuż linii: dl – długość, f(s, w) – punkt w odległości s od początku i w od linii (dodatnie w: na lewo od kierunku, przy linii w prawo – ku górze) */
export function miara(P, krok) {
  const L = gladka(P, krok), D = [0]; for (let i = 1; i < L.length; i++) D.push(D[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); const dl = D.at(-1);
  const f = (s, w = 0) => { const q = Math.max(0, Math.min(dl, s)); let i = 1; while (i < D.length - 1 && D[i] < q) i++; const a = L[i - 1], b = L[i], t = (q - D[i - 1]) / Math.max(1e-6, D[i] - D[i - 1]), p = L[Math.max(0, i - 3)], k = L[Math.min(L.length - 1, i + 2)], dx = k[0] - p[0], dy = k[1] - p[1], d = Math.hypot(dx, dy) || 1, z = s - q; return [r1(a[0] + (b[0] - a[0]) * t + dy / d * w + dx / d * z), r1(a[1] + (b[1] - a[1]) * t - dx / d * w + dy / d * z)]; };
  return { dl, f, kat: s => { const [a, b] = [f(s - 1), f(s + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; }, L };
}
/** rząd komórek na linii. szer – szerokość, wys – wysokość (liczba albo funkcja miejsca), od – odsunięcie od linii, jadro: [wysokość środka 0–1, pół szer., pół wys.] albo 0, czubek – zwężenie u góry (0–.9), bok – przesunięcie początku */
export function rzad(P, { szer = 5, wys = 10, od = 0, jadro = [.35, 1.5, 2.6], czubek = 0, los = losuj(3), nier = .10, luz = .25, bok = 0, faluj = .06 } = {}) {
  const M = miara(P), ciala = [], jadra = [], srodki = [], h = typeof wys === 'function' ? wys : () => wys, o = typeof od === 'function' ? od : () => od; const n = Math.max(1, Math.round((M.dl - bok) / szer)), sz = (M.dl - bok) / n;
  for (let i = 0; i < n; i++) {
    const s = bok + (i + .5) * sz + (los() - .5) * sz * nier, H = h(s) * (1 + (los() - .5) * 2 * faluj), a = sz / 2 - luz / 2, g = a * (1 - czubek), d = o(s), z = (los() - .5) * sz * nier * 1.6;
    ciala.push([[-a, .02], [-a * 1.02 + z * .4, .5], [-g + z, .96], [g + z, .96], [a * 1.02 + z * .4, .5], [a, .02]].map(([u, v]) => M.f(s + u, d + v * H)));
    if (jadro) { const v = jadro[0] + (los() - .5) * .14, [x, y] = M.f(s + z * v, d + v * H); jadra.push(elipsa(x, y, jadro[1] * (.9 + los() * .2), jadro[2] * (.9 + los() * .2), r1(M.kat(s)))); }
    srodki.push([s, H, d, z]);
  }
  return { ciala, jadra, srodki, M };
}
/** płaskie komórki w kilku rzędach jedna na drugiej: każdy rząd [grubość, szerokość komórki] od linii na zewnątrz; coraz bardziej spłaszczone; razy(s) – mnożnik grubości w danym miejscu */
export function pokrycie(P, rzedy, { los = losuj(5), od = 0, jadro = 1, razy = () => 1, luz = .2 } = {}) {
  const W = { ciala: [], jadra: [], wys: od }; for (const [i, [g, sz, j = [.5, sz * .24, Math.min(g * .30, sz * .22)]]] of rzedy.entries()) { const o0 = W.wys, R = rzad(P, { szer: sz, wys: s => g * 1.03 * razy(s), od: s => od + (o0 - od) * razy(s), jadro: jadro && j, los, nier: .22, luz, bok: i % 2 ? 0 : -sz / 2 }); W.ciala.push(...R.ciala); W.jadra.push(...R.jadra); W.wys += g; } return W;
}
/** wielobok o nierównych bokach (komórka wieloboczna, grudka, kryształ) */
export const brylka = (x, y, a, b, los, n = 7, nier = .3) => { const f = los() * 6.28; return Array.from({ length: n }, (_, i) => { const u = f + i / n * Math.PI * 2 + (los() - .5) * .5; return [r1(x + a * Math.cos(u) * (1 - nier / 2 + los() * nier)), r1(y + b * Math.sin(u) * (1 - nier / 2 + los() * nier))]; }); };
export const wsrod = (P, x, y) => { let w = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, d] = P[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) w = !w; } return w; };
/** miejsca rozsiane po polu w odstępach co najmniej `odstep` (nie w kratkę); f(x, y) – mnożnik odstępu */
export function rozsiej(P, odstep, los = losuj(9), { f = () => 1, bez = () => false, ile = 4000 } = {}) {
  const X = P.map(q => q[0]), Y = P.map(q => q[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), W = []; let brak = 0;
  while (W.length < ile && brak < 260) { const x = x0 + los() * (x1 - x0), y = y0 + los() * (y1 - y0); if (!wsrod(P, x, y) || bez(x, y)) { brak += .2; continue; } const o = odstep * f(x, y); if (W.some(([a, b]) => (a - x) ** 2 + (b - y) ** 2 < o * o)) { brak++; continue; } brak = 0; W.push([r1(x), r1(y)]); } return W;
}
/** rozgałęziona wypustka: lista zwężających się pasów; kat w stopniach (−90 – do góry) */
export function wypustka(x, y, kat, dl, { gr = 2, poziomy = 3, rozwarcie = 34, skrot = .72, ile = 2, los = losuj(11), krzywizna = 10, koniec = .35 } = {}) {
  const W = []; const rosnij = (x, y, k, d, g, p) => { const k2 = k + (los() - .5) * krzywizna * 2, r = a => a * Math.PI / 180, m = [x + Math.cos(r(k)) * d * .5, y + Math.sin(r(k)) * d * .5], e = [m[0] + Math.cos(r(k2)) * d * .5, m[1] + Math.sin(r(k2)) * d * .5], g2 = Math.max(koniec, g * .66); W.push(pas([[r1(x), r1(y)], m.map(r1), e.map(r1)], [r1(g), r1((g + g2) / 2), r1(g2)])); if (p > 1) for (let i = 0; i < ile; i++) rosnij(e[0], e[1], k2 + (i - (ile - 1) / 2) * rozwarcie * (.7 + los() * .6) * (ile > 1 ? 2 / (ile - 1) / (ile > 2 ? 1 : 2) : 1) + (ile === 1 ? 0 : (los() - .5) * 12), d * skrot * (.8 + los() * .4), g2, p - 1); };
  rosnij(x, y, kat, dl, gr, poziomy); return W;
}
/** ciało komórki piramidowej albo gwiaździstej z miejscem na jądro */
export const neuron = (x, y, a, b, { kat = 0, los = losuj(3) } = {}) => { const c = Math.cos(kat * Math.PI / 180), s = Math.sin(kat * Math.PI / 180); return [[0, -1.25], [.34, -.5], [.86, .45], [1.02, .82], [.42, .72], [-.42, .72], [-1.02, .82], [-.86, .45], [-.34, -.5]].map(([u, v]) => { const p = u * a * (.94 + los() * .12), q = v * b; return [r1(x + p * c - q * s), r1(y + p * s + q * c)]; }); };
/** falista linia (granica z brodawkami, włókienko) */
export const fala = (x0, x1, y, wys, dl, { krok = 3, los = losuj(4), nier = .4 } = {}) => { const f1 = los() * 6, f2 = los() * 6, L = []; for (let x = x0; x <= x1 + .01; x += krok) L.push([r1(x), r1((typeof y === 'function' ? y(x) : y) + wys * (Math.sin(x / dl * 6.283 + f1) + nier * Math.sin(x / dl * 2.7 * 6.283 + f2)))]); return L; };
/** miara między dwiema liniami (podstawa i powierzchnia, w tym samym kierunku): f(s, v) – v = 0 na podstawie, 1 na powierzchni; nie zawija się w zagłębieniach */
export function miedzy(dol, gora) { const a = miara(dol), b = miara(gora), f = (s, v = 0) => { const [x, y] = a.f(s), [p, q] = b.f(s / a.dl * b.dl); return [r1(x + (p - x) * v), r1(y + (q - y) * v)]; }; return { dl: a.dl, f, kat: a.kat, gr: s => { const [x, y] = f(s, 0), [p, q] = f(s, 1); return Math.hypot(p - x, q - y); }, L: a.L, obrys: [...a.L, ...[...b.L].reverse()] }; }
/** nabłonek między podstawą a powierzchnią: rzędy od dołu [część grubości, szerokość komórki, [środek jądra 0–1, pół szer., pół wys.] | 0]; zwraca ciala, jadra i obrys (podbarwienie między komórkami) */
export function nablonek(dol, gora, rzedy, { los = losuj(5), luz = .2, nier = .2, gdzie = () => true, falowanie = .05 } = {}) {
  const M = miedzy(dol, gora), suma = rzedy.reduce((a, q) => a + q[0], 0), W = { ciala: [], jadra: [], obrys: M.obrys, M }; let v = 0;
  for (const [i, [g, sz, j]] of rzedy.entries()) { const v0 = v / suma, v1 = (v + g) / suma, n = Math.max(1, Math.round(M.dl / sz)), k = M.dl / n; v += g;
    for (let c = i % 2 ? -.5 : 0; c < n + .5; c++) { const s = (c + .5) * k + (los() - .5) * k * nier, a = (k - luz) / 2, z = (los() - .5) * k * nier * 1.4, u0 = v0 + (los() - .5) * falowanie * (i ? 1 : 0) * (v1 - v0) * 2, u1 = v1 + (los() - .5) * falowanie * (v1 - v0) * 2, p = (d, u) => M.f(Math.max(0, Math.min(M.dl, s + d)), u); if (!gdzie(...p(0, v0))) continue;
      W.ciala.push([p(-a, u0), p(-a + z * .4, (u0 + u1) / 2), p(-a + z, u1), p(z, u1), p(a + z, u1), p(a + z * .4, (u0 + u1) / 2), p(a, u0), p(0, u0)]); if (j) { const q = j[0] + (los() - .5) * .14, [x, y] = p(z * q, u0 + (u1 - u0) * q); W.jadra.push(elipsa(x, y, r1(j[1] * (.88 + los() * .24)), r1(j[2] * (.88 + los() * .24)), r1(M.kat(s)))); } } }
  return W;
}
