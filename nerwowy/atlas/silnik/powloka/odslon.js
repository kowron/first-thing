// „Pokaż na postaci”: gdy wybrany nerw chowa się za pełną bryłą (np. n. odwodzący za gałką), obraca widok tam, gdzie go widać.
// Silnik daje mapę zasłonięć tylko dla bieżącego ujęcia, więc inne kąty sprawdzamy tu promieniami od oka do punktów nerwu.
import { os } from '../src/rury.js';
import { rownowazne } from '../src/obrot.js';

const R = Math.PI / 180, OBROTY = [-45, 45, -80, 80, -115, 115, 180];
const stoi = (ms) => new Promise(r => setTimeout(r, ms));

/** do 24 punktów z osi wybranych odcinków */
function punkty(A) {
  const W = [];
  for (const e of A.D.E) { if (!e || A.rola[e.nr] !== 1) continue; const q = os(e); for (let i = 0; i < q.n; i += Math.max(1, Math.floor(q.n / 16))) W.push([q.P[3 * i], q.P[3 * i + 1], q.P[3 * i + 2], q.r[i]]); }
  return W.length > 24 ? W.filter((_, i) => i % Math.ceil(W.length / 24) === 0) : W;
}

/** czy między okiem a punktem (nie dalej niż `do_`) stoi któryś trójkąt */
function zaslania(A, B, o, P, d, do_) {
  const c = A.kulaBryly(o, B), h = [c[0] - P[0], c[1] - P[1], c[2] - P[2]], t = h[0] * d[0] + h[1] * d[1] + h[2] * d[2];
  if (h[0] ** 2 + h[1] ** 2 + h[2] ** 2 - t * t > c[3] ** 2 || t - c[3] > do_) return false;
  const V = o.pak.poz, I = o.pak.idx, s = [P[0] - B.o3[0], P[1] - B.o3[1], P[2] - B.o3[2]];
  for (let i = o.t[0]; i < o.t[0] + o.t[1]; i += 3) {
    const u = 3 * I[i], v = 3 * I[i + 1], w = 3 * I[i + 2], ax = V[v] - V[u], ay = V[v + 1] - V[u + 1], az = V[v + 2] - V[u + 2], bx = V[w] - V[u], by = V[w + 1] - V[u + 1], bz = V[w + 2] - V[u + 2];
    const px = d[1] * bz - d[2] * by, py = d[2] * bx - d[0] * bz, pz = d[0] * by - d[1] * bx, det = ax * px + ay * py + az * pz; if (Math.abs(det) < 1e-9) continue;
    const sx = s[0] - V[u], sy = s[1] - V[u + 1], sz = s[2] - V[u + 2], m = (sx * px + sy * py + sz * pz) / det; if (m < 0 || m > 1) continue;
    const qx = sy * az - sz * ay, qy = sz * ax - sx * az, qz = sx * ay - sy * ax, n = (d[0] * qx + d[1] * qy + d[2] * qz) / det; if (n < 0 || m + n > 1) continue;
    const l = (bx * qx + by * qy + bz * qz) / det; if (l > 0 && l < do_) return true;
  }
  return false;
}

/** jaka część punktów jest w wolnym polu ekranu i nic jej nie zasłania, gdy patrzeć z ujęcia u pod kątem (az, el) */
function widac(A, pkt, bryly, u, az, el) {
  const K = A.K, a = az * R, e = el * R, D = K.odleglosc(u.skala), f = u.skala * D, F = [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], X = [Math.cos(a), Math.sin(a), 0], Y = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], P = u.cel.map((c, i) => c - F[i] * D);
  let ile = 0;
  for (const [x, y, z, r] of pkt) {
    const h = [x - P[0], y - P[1], z - P[2]], l = Math.hypot(...h), d = h.map(v => v / l), gl = h[0] * F[0] + h[1] * F[1] + h[2] * F[2], sx = K.cx + (h[0] * X[0] + h[1] * X[1]) * f / gl, sy = K.cy - (h[0] * Y[0] + h[1] * Y[1] + h[2] * Y[2]) * f / gl;
    if (sx < 8 || sx > K.W - 8 || sy < 8 || sy > K.H - 8) continue;
    if (!bryly.some(([B, o]) => zaslania(A, B, o, P, d, l - r - 4))) ile++;
  }
  return ile / pkt.length;
}

/** dokąd patrzy kamera: cel trwającego lotu albo bieżące ujęcie */
const ujecie = K => K.lot ? { ...rownowazne(K.lot.b.az, K.lot.b.el), cel: K.lot.b.cel, skala: 1 / K.lot.b.w } : { ...K.prosty(), cel: K.cel, skala: K.skala };

/** gdy w tym ujęciu nerwu prawie nie widać, przestawia kamerę (także w trakcie lotu) na najbliższy kąt, pod którym go widać */
function popraw(A) {
  const pkt = punkty(A); if (pkt.length < 3) return;
  const bryly = [...A.bl.values()].filter(B => B.kpC > .5).map(B => [B, A.lodDla(B)]).filter(x => x[1]);   // kpC: krycie docelowe, bryła mogła się jeszcze nie rozjaśnić
  const u = ujecie(A.K), teraz = widac(A, pkt, bryly, u, u.az, u.el); if (teraz >= .5) return;
  const W = []; for (const de of [0, 30]) for (const da of [0, ...OBROTY]) if (da || de) W.push({ az: u.az + da, el: Math.min(70, u.el + de), obrot: Math.abs(da) + de * 1.5 });
  for (const w of W) w.ile = widac(A, pkt, bryly, u, w.az, w.el);
  const naj = Math.max(...W.map(w => w.ile)); if (naj < teraz + .2) return;
  const w = W.filter(w => w.ile >= naj * .85).sort((a, b) => a.obrot - b.obrot)[0], a = w.az * R, e = w.el * R;
  // pod nowym kątem struktura rzuca się inaczej: środek i powiększenie liczymy od nowa, żeby nie wyszła za krawędź (bliżej niż dotąd nie podjeżdżamy)
  const r = A.ramka(A.punktyWyboru(), [Math.cos(a), Math.sin(a), 0], [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)]);
  A.K.lec({ az: w.az, el: w.el, cel: r.cel, skala: Math.min(u.skala, Math.max(A.K.calosc(), r.pas)) }, A.bez ? 0 : 900);
}

let ostatni = 0;
export async function odslon(A) {
  const wyb = A.wyb, K = A.K; if (!wyb) return;
  const moj = ++ostatni; let reka = false; const kolko = () => { reka = true; };            // ktoś sam rusza widok (palec albo kółko): nie przeszkadzamy
  const dalej = () => moj === ostatni && !reka && !K.pal.size && !A.koniec && !!A.wyb && A.wyb.klucz === wyb.klucz;
  // czekamy, aż coś się stanie, a nie ustalony czas: paczki mogą iść długo, a na słabym urządzeniu sam lot do okolicy trwa kilkanaście sekund
  const az = async (spelnione) => { for (let i = 0, ile = 0; i < 1200; i++) { await stoi(100); if (!dalej()) return false; ile = spelnione() ? ile + 1 : 0; if (ile >= 3) return true; } return false; };
  A.el.addEventListener('wheel', kolko, { passive: true });
  try {
    // w okolicy widoczność brył nie zależy od przybliżenia, więc liczymy od razu dla celu lotu, gdy tylko przyjdą paczki
    if (A.sk) { if (!await az(() => !A.wToku.size)) return; popraw(A); }
    if (!await az(() => !A.wToku.size && !K.leci())) return; popraw(A);                       // drugi raz po dolocie: poza okolicą warstwy zmieniają się z przybliżeniem
  } finally { A.el.removeEventListener('wheel', kolko); }
}
