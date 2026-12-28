// NAPISY NA SCENIE (WIZJA, p. 6): niewiele naraz, bez ramek, w wolnych miejscach. Tablet i komputer: dwie równe kolumny po bokach tematu; telefon: przy krawędziach, tam gdzie nic nie leży.
// Kropka siada tylko na widocznym kawałku. Linie się nie krzyżują. W ruchu napisy bledną i stoją w miejscu (idzie za ciałem tylko koniec linii); po zatrzymaniu układają się od nowa.
// Kolejność i liczba: początek listy `podpisy` z rejestru (dane/sceny_*.json), limity w wyglad.js.
import { ogr } from './kamera.js';
import { liniowy } from './gl.js';
import { os } from './rury.js';

const OCZKO = 8;                                                              // mapa zajętości ekranu: oczko w px
const przecina = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
/** czy odcinek a–b przechodzi przez prostokąt q = {x, y (środek), w, h} */
const przezPole = (a, b, q) => { const x0 = q.x - 5, x1 = q.x + q.w + 5, y0 = q.y - q.h / 2 - 1, y1 = q.y + q.h / 2 + 1; let t0 = 0, t1 = 1; for (const [p, d, m, n] of [[a[0], b[0] - a[0], x0, x1], [a[1], b[1] - a[1], y0, y1]]) { if (Math.abs(d) < 1e-6) { if (p < m || p > n) return false; continue; } let u = (m - p) / d, v = (n - p) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false; } return true; };
/** „splotu ramiennego” to „splot ramienny”: te same słowa, inna końcówka */
export const taSamaNazwa = (a, b) => { const A = a.toLowerCase().split(' '), B = b.toLowerCase().split(' '); return A.length === B.length && A.every((x, i) => { const y = B[i], m = Math.min(x.length, y.length); let k = 0; while (k < m && x[k] === y[k]) k++; return k >= 3 && k >= m - 3; }); };
const html = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export class Napisy {
  constructor(A) { this.A = A; this.el = document.createElement('div'); this.el.className = 'an-napisy'; A.el.append(this.el); this.M = new Map(); this.trzeba = true; this.jezyk = 'pl'; this.ukryte = false; this.zajete = []; this.rm = 1; this.tStop = 0; this.styl(); }
  styl() {
    const A = this.A; if (!A.mot) return; const n = A.W.motywy[A.mot].napisy, W = A.W.napisy, u = A.urz || 'tablet', s = A.el.style; for (const [k, v] of Object.entries({ barwa: n.barwa, podpis: n.podpis, poswiata: n.poswiata, rozmiar: W.rozmiar[u] + 'px', okolica: W.okolice[u] + 'px', wybrany: W.wybrany[u] + 'px', czas: W.przejscie + 'ms' })) s.setProperty('--an-n-' + k, v);
    this.b = { linia: liniowy(n.linia), liniaW: liniowy(n.liniaW), tasma: liniowy(n.tasma), nerw: liniowy(n.kropka), okolica: liniowy(n.okolica), pole: liniowy(n.pole), srodek: liniowy(n.srodek), wybranaSrodek: liniowy(n.wybranaSrodek), wybrana: liniowy(n.wybrana) }; this.mT = n.tasmaMoc; for (const q of this.M.values()) q.w = 0; this.trzeba = true;
  }
  rozmiar() { this.styl(); }
  wyczysc() { this.kolK = null; for (const q of this.M.values()) q.el.remove(); this.M.clear(); this.trzeba = true; }
  pokaz(tak) { this.ukryte = !tak; this.trzeba = true; this.A.zadanie(); }
  /** język nazw: 'pl' albo 'la' */
  ustJezyk(j) { this.jezyk = j; for (const q of this.M.values()) q.w = 0; this.trzeba = true; this.A.zadanie(); }
  /** nazwa na scenę: krótka, a w okolicy i po wyborze bez tego, co już wiadomo („g. głęboka”, nie „g. głęboka nerwu promieniowego”) */
  tekst(S, rola) {
    const A = this.A; let t = A.o.nazwa && A.o.nazwa(S, this.jezyk); if (!t && this.jezyk === 'la' && S.la) return S.la.replace(/^~/, ''); t = t || S.skr || S.nazwa || S.pl; const m = t.match(/^(\S+ .*?) ((?:nerwu|nerwów|n\.|splotu|pnia|pni) .+)$/);
    if (m) { const K = []; if (A.wyb && rola !== 1) K.push((A.wyb.grupa || A.wyb.L[0]).pl); const q = A.okolicaTeraz(); if (q && A.sk && q.n) K.push(q.n.split(/,| – | i /)[0]); const og = m[2].replace(/^n\. /, 'nerwu '); if (K.some(k => taSamaNazwa(og, k))) t = m[1]; }
    return t.replace(/(^|\s)(nn?|gg?|zww?|mm?|tt?|k)\. /g, '$1$2.\u00a0');                                                  // skrót nie zostaje sam na końcu wiersza
  }
  /** długa nazwa łamie się na dwie równe linie */
  zlam(t, lim) { if (t.length < lim) return html(t); const m = t.length / 2, sp = [...t.matchAll(/ /g)].map(x => x.index).filter(i => i > 3).sort((a, b) => Math.abs(a - m) - Math.abs(b - m))[0]; return sp ? html(t.slice(0, sp)) + '<br>' + html(t.slice(sp + 1)) : html(t); }
  limit() { const A = this.A, [a, b, c] = A.W.napisy.ile[A.urz], K = A.K; return A.wyb ? c : A.sk ? (K.m > A.okM * 1.28 ? c : b) : K.m < 1.4 ? a : c; }
  /** kolejność podpisów (z rejestru): id → miejsce na liście; na całej postaci tylko te nazwy */
  kolej() { const A = this.A, sp = A.D.spis, k = A.sk ? A.okol : A.K.m < 1.5 ? 'o-cala-postac' : null; if (this.kolK !== k && sp) { this.kolK = k; const q = k && sp.okolice[k], L = q && (this.nazwyOkolic(q) || q.pod); this.kolM = L ? new Map(L.map((x, i) => [x, i])) : null; } return this.kolM; }
  /** na całej postaci zamiast nazw nerwów mogą stać nazwy okolic: [[nazwa, struktura albo punkt [x,y,z], dokąd prowadzi], …] */
  nazwyOkolic(q) { if (!q || !q.nazwy || this.A.W.napisy.calosc !== 'okolice') return null; return q.nazwy.map(([, z], i) => (Array.isArray(z) ? 'nazwa:' + i : z)); }
  /** gdzie na ekranie może stać kropka: [x0, y0, x1, y1] */
  okno() { const K = this.A.K, m = K.marC; return [m.lewy + 8, 18, K.W - (this.podKarta() ? 0 : m.prawy) - 8, K.H - m.dol - 8]; }
  /** ekran pionowy: karta z boku nie sięga do dołu, więc napisy mogą stać pod nią */
  podKarta() { return this.zajete.some(r => r.karta); }
  zakryte(x, y) { for (const r of this.zajete) if (x > r.x - 3 && x < r.x + r.w + 3 && y > r.y - 3 && y < r.y + r.h + 3) return true; return false; }

  // ——— co podpisać i gdzie postawić kropkę ———
  zbierz() {
    const A = this.A, { K, D } = A; if (this.ukryte || A.wejscie || A.cialoK < .9) return []; const [x0, y0, x1, y1] = this.okno(), W = new Map(), o = [0, 0, 0], cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rw = (x1 - x0) / 2, rh = (y1 - y0) / 2, sel = A.wyb, kol = this.kolej(), cala = !A.sk && kol, czG = new Map(), zmysly = A.tryb !== 'uklad';
    if (zmysly && !A.sk && !sel) return this.zOkolic(x0, y0, x1, y1); if (A.mapaPol && !sel && A.pola.n) return this.zPol(x0, y0, x1, y1);
    if (kol && !sel) for (const [id] of kol) { let G = D.grupy.get(id); if (!G && !D.st.has(id) && !(A.sk && K.m > A.okM * 1.35)) { G = A.seria(id); if (G.czl && G.czl.length > 1) G.klucz = id; else G = null; } if (G) for (const k of G.czl) if (!czG.has(k)) czG.set(k, G); }
    const kolS = sel && sel.grupa && A.sk && A.okolicaTeraz().pod ? new Map(A.okolicaTeraz().pod.map((x, i) => [x, i])) : null, blisko0 = !sel && A.sk && K.m < A.okM * 1.28, rodz = sel && !sel.grupa ? new Set(sel.L.flatMap(s => s.rodzice || [])) : null, tnij = A.tnie && A.tnie.nerwy !== 'cale' ? A.prze.uni.uTnij : null;
    for (const e of D.E) {
      if (!e || A.wz[e.nr] < .55 || e.S.bezNapisu) continue; const rola = A.rola[e.nr]; if (sel ? !rola || (rola === 2 && !(rodz && rodz.has(e.S.klucz))) : A.sk && !A.sk.has(e.S.klucz)) continue; if (blisko0 && A.tlS && A.tlS.has(e.S.klucz)) continue; if (!K.wKadrze(e.b)) continue; const r = os(e), P = r.P, kl = e.S.klucz + '|' + e.str, stary = this.M.get(kl); let dl = 0, naj = -1e9, px = 0, py = 0; const T = [];
      const kon = r.dl * A.wz[e.nr], krok = Math.max(1, Math.floor(r.n / 18)); for (let i = 0; i < r.n && r.s[i] <= kon; i += krok) {
        if (rola === 2 && (r.s[i] < A.odM[e.nr] || r.s[i] > A.doM[e.nr])) continue; K.rzut(P[3 * i], P[3 * i + 1], P[3 * i + 2], o); const w = o[0] > x0 && o[0] < x1 && o[1] > y0 && o[1] < y1; if (i && w) dl += Math.min(90, Math.hypot(o[0] - px, o[1] - py)); px = o[0]; py = o[1]; if (!w || this.zakryte(o[0], o[1]) || A.glebia.w(o[0], o[1]) < o[2] - r.r[i] - 5) continue;
        if (tnij && tnij[0] * P[3 * i] + tnij[1] * P[3 * i + 1] + tnij[2] * P[3 * i + 2] + tnij[3] > 0) continue; const u = r.s[i] / r.dl, q = 1 - Math.hypot((o[0] - cx) / rw, (o[1] - cy) / rh) * .6 + (u > .12 && u < .9 ? .25 : 0) - Math.abs(u - .5) * .3 + (stary && stary.nr === e.nr && Math.abs(stary.i - i) <= krok ? .35 : 0); if (q > naj) naj = q; T.push({ x: o[0], y: o[1], q, i, nr: e.nr });
      }
      if (!T.length || (dl < (czG.has(e.S.klucz) ? 4 : 14) && rola !== 1)) continue; const S = e.S, lm = Math.log(Math.max(1, K.m)), prog = Math.max(0, D.prog[e.nr]); let w = naj + ogr(dl / 150, 0, 1) * .7 + (stary ? .4 : 0) - (S.rodzaj === 'zwoj' ? .3 : 0) - (A.tlS && A.tlS.has(S.klucz) && !sel ? 1.6 : 0);
      w += rola === 1 ? 9 : rola === 2 ? .4 : rola === 3 ? 1.5 - .25 * S.poziom : (kol && kol.has(S.id) ? 3.2 - kol.get(S.id) * .1 : 0) + [0, 1.5, .95, .45, .15][S.poziom] - (lm > 1.1 && !kol ? (lm - 1.1) * (S.poziom < 2 ? .7 : 0) : 0) + (prog > 0 ? ogr(1 - Math.abs(lm - prog - .5), 0, 1) * .4 : 0); if (S.waga) w += S.waga;
      const wpisz = (Q, wT, kT) => { const p = W.get(Q.klucz) || W.set(Q.klucz, {}).get(Q.klucz), z = p[e.str]; if (!z) p[e.str] = { S: Q, str: e.str, kl: kT, w: wT, T: T.slice(), rola: Q === S ? rola : sel ? 1 : 0 }; else { z.T.push(...T); if (wT > z.w) z.w = wT; } };
      if (sel && sel.grupa && rola === 1) { wpisz(sel.grupa, w + 1, sel.grupa.id + '|' + e.str); w += (kolS && kolS.has(S.id) ? 2.6 - kolS.get(S.id) * .1 : 0) - .25 * S.poziom - 8.2; } const G = czG.get(S.klucz); if (G) { const kG = G.id + '|' + e.str; wpisz(G, naj + ogr(dl / 150, 0, 1) * .7 + (this.M.has(kG) ? .5 : 0) + 4.7 - kol.get(G.id) * .1, kG); if (G.seria || (cala && !kol.has(S.id))) continue; } else if (cala && !sel && !kol.has(S.id)) continue; wpisz(S, w, kl);
    }
    const wKadrze = () => o[0] > x0 && o[0] < x1 && o[1] > y0 && o[1] < y1, jeden = (S, str, kl, w, x) => ({ S, str, kl, w, T: [{ x: o[0], y: o[1], q: 1 }], rola: sel ? 1 : 0, ...x });
    if (cala && !sel) { const q = D.spis.okolice['o-cala-postac'], N = this.nazwyOkolic(q); if (N) q.nazwy.forEach(([n, z], i) => { if (!Array.isArray(z)) return; K.rzut(z[0], z[1], z[2], o); if (!wKadrze() || A.glebia.w(o[0], o[1]) < o[2] - 16) return; const S = { klucz: N[i], id: N[i], pl: n, prom: 0, poziom: 1 }; W.set(S.klucz, { S: jeden(S, 'S', N[i], 4.6 - i * .1, { pkt: z }) }); }); }
    // miejsca bez własnej bryły (otwory, kanały, trójkąty): kropka w punkcie
    for (const S of D.st.values()) if (S.p) { const pr = A.W.odkrywanie.progi[S.poziom] || 0, wid = sel ? sel.L.includes(S) : A.sk ? A.sk.has(S.klucz) && K.m / A.okM >= (A.W.odkrywanie.wOkolicy[S.poziom] || 0) : K.m >= pr * 1.15; if (!wid) continue; for (const str of S.strona === 'S' ? ['S'] : ['L', 'P']) { if (sel && str !== 'S' && sel.str !== 'S' && str !== sel.str) continue; const q = A.punktMiejsca(S, str); K.rzut(q[0], q[1], q[2], o); if (!wKadrze() || A.glebia.w(o[0], o[1]) < o[2] - (S.prom || 6)) continue; const kl = S.klucz + '|' + str, w = (sel ? 9 : (kol && kol.has(S.id) ? 3 - kol.get(S.id) * .1 : 0) + [0, 1.2, .8, .4, .15][S.poziom] + (1 - Math.hypot((o[0] - cx) / rw, (o[1] - cy) / rh)) * .6) + (this.M.has(kl) ? .4 : 0), p = W.get(S.klucz) || W.set(S.klucz, {}).get(S.klucz); p[str] = jeden(S, str, kl, w, { pkt: q }); } }
    for (const B of A.bl.values()) if (B.kp > .5 || B.kd > .3) { const kl = A.brylaStruktura(B); if (!kl || (sel && !(sel.bryly && sel.bryly.has(B.k)))) continue; const S = D.st.get(kl); if ((cala && !sel && !kol.has(S.id)) || W.has(kl) || (!A.sk && S.poziom > 1 && K.m < (A.W.odkrywanie.progi[S.poziom] || 1))) continue; const T = this.punktyBryly(B, x0, y0, x1, y1); if (!T.length) continue; const kb = kl + '|' + B.str; W.set(kl, { S: { S, str: B.str, kl: kb, B, w: (kol && kol.has(S.id) && !sel ? 4.2 - kol.get(S.id) * .1 : 0) + [0, 1.7, 1, .5, .2][S.poziom] + ogr(B.b[3] * K.skala / 120, 0, .6) + (this.M.has(kb) ? .4 : 0) + (sel ? 6 : 0), T, rola: sel ? 1 : 0 } }); }
    // ta sama nazwa po obu stronach ciała: wystarczy jedna – ta, której strona ekranu jest luźniejsza (a raz wybrana zostaje)
    const nazwyC = cala && this.nazwyOkolic(D.spis.okolice['o-cala-postac']) ? new Map(D.spis.okolice['o-cala-postac'].nazwy.filter(n => n[4]).map(n => [n[1], n])) : null, L = [], licz = [0, 0], sx = q => q.T.reduce((s, t) => s + t.x, 0) / q.T.length; for (const p of [...W.values()].map(p => Object.values(p).sort((a, b) => b.w - a.w)).sort((a, b) => b[0].w - a[0].w)) { let q = p[0]; const wsk = nazwyC && !sel && nazwyC.get(q.S.id); if (wsk && p.length > 1) q = p.find(z => z.str === (wsk[4][0] < 0 ? 'P' : 'L')) || q; else if (p.length > 1 && p[1].w > p[0].w - .75) q = p.find(z => this.M.has(z.kl)) || p.find(z => (z.str === (cala ? (licz[1] <= licz[0] ? 'L' : 'P') : 'L'))) || p[0]; licz[sx(q) < cx ? 0 : 1]++; L.push(q); }
    return this.kropki(L, sel ? null : cala && this.nazwyOkolic(D.spis.okolice['o-cala-postac']));
  }
  /** wybór nazw po kolei ważności; każda kropka staje możliwie daleko od poprzednich. Z rodziny powtarzalnych (nn. międzyżebrowe I–XI) wystarczy jedna nazwa, dopóki nie ma miejsca na więcej */
  kropki(L, nazwyCal) {
    const A = this.A, K = A.K, wyn = [], rodz = new Map(), mx = this.limit(), min = A.urz === 'telefon' ? 13 : 15; for (const q of L) {
      if (wyn.length >= mx) break; const f = q.S.cz != null ? q.S.id : null, il = f ? rodz.get(f) || 0 : 0; if (f && !A.wyb && il >= (K.m > 3 ? 3 : 1)) continue; let nb = null, nw = -1e9; const wsk = nazwyCal && A.D.spis.okolice['o-cala-postac'].nazwy[nazwyCal.indexOf(q.S.id)], cel = wsk && wsk[4] && K.rzut(...wsk[4], []); if (cel) { let nd = 1e9; for (const t of q.T) { const d = Math.hypot(t.x - cel[0], t.y - cel[1]); if (d < nd) { nd = d; nb = t; } } } else for (const t of q.T) { let d = 150; for (const p of wyn) d = Math.min(d, Math.hypot(p.x - t.x, (p.y - t.y) * 1.4)); if (d < min && q.rola !== 1) continue; const w = t.q + d / 150 * .9; if (w > nw) { nw = w; nb = t; } } if (!nb) continue;
      const w = { ...q, x: nb.x, y: nb.y, nr: nb.nr, i: nb.i, v: nb.v, T: null }; if (q.rola === 1 && A.wyb && A.wyb.grupa && q.S !== A.wyb.grupa) w.rola = 3; w.rodz = w.rola === 1 ? 'wybrany' : A.wyb ? 'galaz' : 'nerw'; if (nazwyCal) { const i = nazwyCal.indexOf(q.S.id); if (i >= 0) { const [n, , d, s] = A.D.spis.okolice['o-cala-postac'].nazwy[i]; Object.assign(w, { n, dokad: d, kl: 'okolica:' + i, rodz: 'okolica', bok: s ? s * (Math.cos(K.az * Math.PI / 180) < 0 ? -1 : 1) : 0 }); } } else if (q.rodz) w.rodz = q.rodz; wyn.push(w); if (f) rodz.set(f, il + 1);
    } return wyn;
  }
  /** głębokość „skóra”: nazwy nerwów na ich polach */
  zPol(x0, y0, x1, y1) { const A = this.A, L = [], juz = new Set(); for (const m of A.pola.miejsca(A.K, [x0, y0, x1, y1])) { const q = A.D.spis.skora[m.nazwa], S = q && q.n && A.D.st.get(q.n), o = []; if (!S || juz.has(S.id) || (A.sk && !A.sk.has(S.klucz))) continue; juz.add(S.id); A.K.rzut(...m.p, o); L.push({ S, str: 'L', kl: 'pole:' + S.klucz, w: m.ile, pkt: m.p, T: [{ x: o[0], y: o[1], q: 1 }], rola: 0, rodz: 'pole' }); } return this.kropki(L); }
  /** tryb Zmysły bez wybranej okolicy: nazwy okolic, które już istnieją */
  zOkolic(x0, y0, x1, y1) { const A = this.A, L = [], o = []; for (const [id, q] of Object.entries(A.D.spis.okolice)) { if (q.tryb !== A.tryb || !(q.st || []).length) continue; A.K.rzut(...q.cel, o); if (o[0] < x0 || o[0] > x1 || o[1] < y0 || o[1] > y1) continue; L.push({ S: { klucz: id, id, pl: q.n }, n: q.n.split(' – ')[0].toLowerCase(), dokad: id, str: 'S', kl: 'okolica:' + id, w: 5 - L.length * .1, pkt: q.cel, T: [{ x: o[0], y: o[1], q: 1 }], rola: 0, rodz: 'okolica' }); } return this.kropki(L); }
  /** widoczne punkty bryły (jądro, płat, kość), do których może prowadzić linia */
  punktyBryly(B, x0, y0, x1, y1) { const A = this.A, K = A.K, ob = A.lodDla(B), T = [], o = [0, 0, 0], d = B.o3; if (!ob) return T; const P = ob.pak.poz, [v0, n] = ob.w, krok = Math.max(1, Math.floor(n / 160)), c = []; K.rzut(B.b[0] + d[0], B.b[1] + d[1], B.b[2] + d[2], c); const R = Math.max(8, B.b[3] * K.f / Math.max(1, c[2])); for (let i = v0; i < v0 + n; i += krok) { K.rzut(P[3 * i] + d[0], P[3 * i + 1] + d[1], P[3 * i + 2] + d[2], o); if (o[0] < x0 || o[0] > x1 || o[1] < y0 || o[1] > y1 || A.glebia.w(o[0], o[1]) < o[2] - 4) continue; T.push({ x: o[0], y: o[1], v: i, q: 1 - Math.hypot(o[0] - c[0], o[1] - c[1]) / R * .8 }); } return T.length > 4 || B.b[3] * K.skala < 12 ? T : []; }

  // ——— zajętość ekranu ———
  /** bryły, które są tu tematem (jądra i warstwy własne okolicy, wybrana część): f(x, y) dla punktów ich powierzchni na ekranie */
  poBrylach(f, wybrane) { const A = this.A, K = A.K, o = [0, 0, 0], bry = A.wyb && A.wyb.bryly; for (const B of A.bl.values()) { if (!(bry && bry.has(B.k)) && (wybrane || !B.wl || (B.kpC < .5 && B.kdC < .18))) continue; const ob = A.lodDla(B); if (!ob || !K.wKadrze(A.kulaBryly(ob, B))) continue; const P = ob.pak.poz, d = B.o3, [v0, n] = ob.w, krok = Math.max(1, Math.floor(n / 500)); for (let i = v0; i < v0 + n; i += krok) { K.rzut(P[3 * i] + d[0], P[3 * i + 1] + d[1], P[3 * i + 2] + d[2], o); f(o[0], o[1]); } } }
  /** ile w danym prostokącie leży nerwów i brył, o których mowa (1), kości (.4) i przycisków powłoki (9) – z małej siatki, licząc raz na ułożenie */
  zajetosc() {
    const A = this.A, K = A.K, w = Math.ceil(K.W / OCZKO) + 1, h = Math.ceil(K.H / OCZKO) + 1, Z = this.zs && this.zs.length === w * h ? this.zs.fill(0) : (this.zs = new Float32Array(w * h)), o = [0, 0, 0], g = A.glebia; if (g.jest) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (isFinite(g.w(i * OCZKO + 4, j * OCZKO + 4))) Z[j * w + i] = .4;
    for (const e of A.D.E) { if (!e || A.wz[e.nr] < .4 || !K.wKadrze(e.b)) continue; const r = os(e), P = r.P, m = (A.wyb ? A.rola[e.nr] : A.przC[e.nr] < .5) ? 1 : .35, kon = r.dl * A.wz[e.nr]; let px = null, py = 0; for (let i = 0; i < r.n && r.s[i] <= kon; i++) { K.rzut(P[3 * i], P[3 * i + 1], P[3 * i + 2], o); if (px != null) { const n = Math.min(60, Math.ceil(Math.hypot(o[0] - px, o[1] - py) / OCZKO)); for (let k = 1; k <= n; k++) { const x = Math.floor((px + (o[0] - px) * k / n) / OCZKO), y = Math.floor((py + (o[1] - py) * k / n) / OCZKO); if (x >= 0 && y >= 0 && x < w && y < h && Z[y * w + x] < m) Z[y * w + x] = m; } } px = o[0]; py = o[1]; } }
    this.poBrylach((x, y) => { const a = Math.floor(x / OCZKO), b = Math.floor(y / OCZKO); for (let j = b - 1; j <= b + 1; j++) for (let i = a - 1; i <= a + 1; i++) if (i >= 0 && j >= 0 && i < w && j < h) Z[j * w + i] = 1; });
    const I = this.zi && this.zi.length === (w + 1) * (h + 1) ? this.zi : (this.zi = new Float64Array((w + 1) * (h + 1))); for (let j = 0; j < h; j++) { let s = 0; for (let i = 0; i < w; i++) { s += Z[j * w + i]; I[(j + 1) * (w + 1) + i + 1] = I[j * (w + 1) + i + 1] + s; } }
    const kr = (v, m) => Math.max(0, Math.min(m, Math.round(v / OCZKO))), R = this.zajete; return (x0, y0, x1, y1) => { for (const r of R) if (x1 > r.x - 4 && x0 < r.x + r.w + 4 && y1 > r.y - 4 && y0 < r.y + r.h + 4) return 9; const a = kr(x0, w), b = Math.max(a + 1, kr(x1, w)), c = kr(y0, h), d = Math.max(c + 1, kr(y1, h)); return b > w || d > h ? 9 : (I[d * (w + 1) + b] - I[c * (w + 1) + b] - I[d * (w + 1) + a] + I[c * (w + 1) + a]) / ((b - a) * (d - c)); };
  }
  /** od lewej do prawej: ile ekranu zajmuje to, co wybrane – nerw z gałęziami albo bryła (napisy stają poza nim) */
  zakres() { const A = this.A, K = A.K, o = [0, 0, 0], [, y0, , y1] = this.okno(); let a = 1e9, b = -1e9; for (const e of A.D.E) if (e && (A.rola[e.nr] === 1 || A.rola[e.nr] === 3) && K.wKadrze(e.b)) { const r = os(e), P = r.P; for (let i = 0; i < r.n; i += 2) { K.rzut(P[3 * i], P[3 * i + 1], P[3 * i + 2], o); if (o[1] < y0 || o[1] > y1 || o[0] < 0 || o[0] > K.W) continue; a = Math.min(a, o[0]); b = Math.max(b, o[0]); } } this.poBrylach((x, y) => { if (y < y0 || y > y1 || x < 0 || x > K.W) return; a = Math.min(a, x); b = Math.max(b, x); }, true); return [a, b]; }

  // ——— układ ———
  uloz(L) {
    const A = this.A, W = A.W.napisy, u = A.urz, zyje = new Set(); for (const q of L) {
      zyje.add(q.kl); let e = this.M.get(q.kl); if (!e) { e = { kl: q.kl, el: document.createElement('button'), a: 0, x: null, y: null, w: 0 }; e.el.type = 'button'; e.el.dataset.napis = q.S.klucz; e.el.dataset.str = q.str; this.el.append(e.el); this.M.set(q.kl, e); }
      Object.assign(e, { nr: q.nr, i: q.i, v: q.v, S: q.S, str: q.str, B: q.B, pkt: q.pkt, cel: 1, rola: q.rola, rodz: q.rodz, ax: q.x, ay: q.y, dokad: q.dokad, bok: q.bok || 0 }); const wy = q.rodz === 'wybrany', t = q.n || this.tekst(q.S, q.rola), la = wy && this.jezyk === 'pl' && q.S.la ? q.S.la.replace(/^~/, '') : '', tr = q.rodz + '|' + t + '|' + la; if (e.tr0 !== tr) { e.tr0 = tr; e.w = 0; e.el.className = 'an-n an-' + q.rodz; e.strS = null; e.el.innerHTML = `<span${this.jezyk === 'la' && !q.n ? ' lang="la"' : ''}>${this.zlam(t, W.lam[u] - (wy ? 4 : 0))}</span>` + (la ? `<i lang="la">${this.zlam(la, W.lam[u])}</i>` : ''); }
      if (!e.w) { e.w = Math.ceil(e.el.offsetWidth) + 1; e.h = e.el.offsetHeight; }
    }
    for (const e of this.M.values()) if (e.dokad != null) e.el.dataset.dokad = ''; else delete e.el.dataset.dokad;
    for (const [k, e] of this.M) if (!zyje.has(k)) e.cel = 0; const Z = L.map(q => this.M.get(q.kl)); if (!Z.length) return; if (u === 'telefon') this.brzegi(Z); else this.kolumny(Z);
  }
  /** tablet i komputer: kolumny po bokach tematu; strona i odległość dobrane tak, żeby napisy nie leżały na nerwach ani na przyciskach */
  kolumny(Z) {
    const A = this.A, K = A.K, W = A.W.napisy, u = A.urz, m = K.marC, X0 = m.lewy + W.brzeg[u], X1 = K.W - (this.podKarta() ? 0 : m.prawy) - W.brzeg[u], Y0 = Math.max(m.gora, W.gora[u]), Y1 = K.H - m.dol - W.dol[u], g = W.odstep[u], pole = this.zajetosc(), q = A.sk && !A.wyb ? A.okolicaTeraz() : null, cala = !A.sk && !A.wyb && K.m < 1.5, wx = Math.max(...Z.map(e => e.w)), od = W.odTematu[u];
    let a = Math.min(...Z.map(e => e.ax)), b = Math.max(...Z.map(e => e.ax)); if (A.wyb) { const [p, r] = this.zakres(); if (p < r) { a = Math.min(a, p); b = Math.max(b, r); } } if (cala) { const o = K.rzut(0, -92, 900, []), r = Math.max(150, 330 * K.skala) - od; a = Math.min(a, o[0] - r); b = Math.max(b, o[0] + r); }
    // najlepsze miejsce kolumny k (0 lewa, 1 prawa): jak najbliżej tematu, ale na pustym
    const srodek = (a + b) / 2, kolumna = (k, T) => { const L = T.length ? T : Z, w = Math.max(...L.map(e => e.w)), pocz = k ? Math.min(b + od, X1 - w) : Math.max(a - od, X0 + w), kon = k ? X1 - w : X0 + w; let nb = pocz, nw = 1e9; for (let x = pocz; k ? x <= kon + .5 : x >= kon - .5; x += k ? 14 : -14) { let c = Math.abs(x - pocz) / 260; for (const e of L) { const y = ogr(e.ay, Y0 + e.h / 2, Y1 - e.h / 2); c += Math.min(1.5, pole(k ? x : x - e.w, y - e.h / 2 + 3, k ? x + e.w : x, y + e.h / 2 - 3)) * 4 / L.length; } if (c < nw) { nw = c; nb = x; } } return nb; };
    // y dla kolumny: jak najbliżej kropek, bez nakładania (regresja izotoniczna) i bez krzyżowania linii
    const pion = (T, k, X) => { let O = T.slice().sort((p, r) => p.ay - r.ay); const sz = Math.max(...O.map(e => e.w)), lx = k ? X : X - sz, px = k ? X + sz : X; let lo0 = Y0, hi0 = Y1; for (const r of this.zajete) if (r.y + r.h > Y0 && r.x < px + 6 && r.x + r.w > lx - 6) { if (r.y + r.h / 2 > K.H / 2) hi0 = Math.min(hi0, r.y - 8); else lo0 = Math.max(lo0, r.y + r.h + 8); }
      const licz = () => { const H = O.map(e => e.h), n = O.length, s = H.map((h, i) => (i ? (H[i - 1] + h) / 2 + g : 0)); let suma = 0; const off = s.map(v => (suma += v)), bl = []; for (let i = 0; i < n; i++) { bl.push([O[i].ay - off[i], 1]); while (bl.length > 1 && bl[bl.length - 2][0] / bl[bl.length - 2][1] > bl[bl.length - 1][0] / bl[bl.length - 1][1]) { const p = bl.pop(), r = bl[bl.length - 1]; r[0] += p[0]; r[1] += p[1]; } } const V = []; for (const [s0, ile] of bl) for (let i = 0; i < ile; i++) V.push(s0 / ile); const lo = lo0 + H[0] / 2, hi = Math.max(lo, hi0 - H[n - 1] / 2 - off[n - 1]); return V.map((v, i) => ogr(v, lo, hi) + off[i]); };
      let Y = licz(); const kx = k ? X - 24 : X + 24; for (let it = 0; it < 16; it++) { let zm = false; for (let i = 0; i < O.length && !zm; i++) for (let j = i + 1; j < O.length && !zm; j++) if (przecina([kx, Y[i]], [O[i].ax, O[i].ay], [kx, Y[j]], [O[j].ax, O[j].ay])) { [O[i], O[j]] = [O[j], O[i]]; zm = true; } if (!zm) break; Y = licz(); } return O.map((e, i) => [e, Y[i]]); };
    const pojemnosc = Math.max(1, Math.floor((Y1 - Y0) / (Z.reduce((s, e) => s + e.h, 0) / Z.length + g))), chce = q && q.strona; let str = Z.map(e => (e.bok ? (e.bok > 0 ? 1 : 0) : chce ? (chce > 0 ? 1 : 0) : e.ax < srodek ? 0 : 1)), X = [0, 0], wyn = null, koszt = 1e9;
    for (let r = 0; r < 4; r++) {
      const T = [0, 1].map(k => Z.filter((e, i) => str[i] === k)); X = [kolumna(0, T[0]), kolumna(1, T[1])]; const U = [0, 1].map(k => (T[k].length ? pion(T[k], k, X[k]) : [])); let c = 0; const ck = (e, k, y) => { const x = X[k]; return Math.min(3, pole(k ? x : x - e.w, y - e.h / 2 + 3, k ? x + e.w : x, y + e.h / 2 - 3)) * 1.5 + Math.abs(e.ax - x) / 520 + Math.abs(y - e.ay) / 260 + (chce && (chce > 0) !== !!k ? .55 : 0) + (e.strona && (e.strona > 0) !== !!k ? .12 : 0); }, kd = new Map(); for (const k of [0, 1]) for (const [e, y] of U[k]) { const w = ck(e, k, y); kd.set(e, w); c += w; }
      if (c < koszt - .01) { koszt = c; wyn = [U, X.slice()]; } else if (r) break;
      // kto stoi źle, a po drugiej stronie miałby lepiej, przechodzi; przepełniona kolumna oddaje najtańszych
      const lic = [T[0].length, T[1].length]; let zm = false; for (const [e, i] of Z.map((e, i) => [e, i]).sort((p, r) => kd.get(r[0]) - kd.get(p[0]))) { if (e.bok) continue; const k = str[i], d = 1 - k, tu = kd.get(e), tam = ck(e, d, ogr(e.ay, Y0, Y1)) + (lic[d] >= pojemnosc ? 9 : 0); if (tam < tu - .25 || (lic[k] > pojemnosc && tam < 9)) { str[i] = d; lic[k]--; lic[d]++; zm = true; } } if (!zm) break;
    }
    for (const k of [0, 1]) for (const [e, y] of wyn[0][k]) { e.strona = k ? 1 : -1; e.tx = wyn[1][k]; e.ty = y; }
  }
  /** telefon: napis przy lewej albo prawej krawędzi, na wysokości, gdzie nic nie leży; potem kilka rund poprawek, żeby linie się nie krzyżowały */
  brzegi(Z) {
    const A = this.A, K = A.K, W = A.W.napisy, m = K.marC, mar = W.brzeg.telefon, y0 = Math.max(m.gora, W.gora.telefon), y1 = K.H - m.dol - W.dol.telefon, pole = this.zajetosc(), M = Z.map(e => { const KN = []; for (const k of [0, 1]) for (let y = y0 + e.h / 2; y <= y1 - e.h / 2; y += 7) { const x = k ? K.W - m.prawy - mar - e.w : m.lewy + mar, kx = k ? x - 6 : x + e.w + 6, z = pole(x - 4, y - e.h / 2 + 3, x + e.w + 4, y + e.h / 2 - 3); if (z > 5) continue; KN.push({ k, x, y, w: e.w, h: e.h, kx, a: [e.ax, e.ay], ko: z * 520 + Math.abs(y - e.ay) * .8 + Math.abs(kx - e.ax) * .3 + ((k ? e.ax > x - 14 : e.ax < x + e.w + 14) ? 200 : 0) + ((e.bok || e.strona) && ((e.bok || e.strona) > 0) !== !!k ? 28 : 0) }); } return { e, KN, w: null }; });
    const koszt = (c, ja) => { let ko = c.ko; for (const p of M) { const q = p.w; if (p === ja || !q) continue; if (q.k === c.k ? Math.abs(q.y - c.y) < (q.h + c.h) / 2 + 5 : Math.abs(q.y - c.y) < (q.h + c.h) / 2 + 2 && (c.k ? q.x + q.w > c.x - 8 : c.x + c.w > q.x - 8)) return 1e9; if (przecina([c.kx, c.y], c.a, [q.kx, q.y], q.a)) ko += 420; if (przezPole([c.kx, c.y], c.a, q)) ko += 420; if (przezPole([q.kx, q.y], q.a, c)) ko += 420; if (Math.hypot(q.a[0] - ogr(q.a[0], c.x, c.x + c.w), q.a[1] - c.y) < c.h / 2 + 7) ko += 260; } return ko; };
    for (let r = 0; r < 5; r++) for (const p of M) { let nb = 1e9, w = null; p.w = null; for (const c of p.KN) { if (c.ko >= nb) continue; const k = koszt(c, p); if (k < nb) { nb = k; w = c; } } p.w = nb < 1e8 ? w : null; }
    for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const P = M[i], Q = M[j]; if (!P.w || !Q.w) continue; const a = P.w, b = Q.w, przed = koszt(a, P) + koszt(b, Q), a2 = P.KN.find(c => c.k === b.k && Math.abs(c.y - b.y) < 7), b2 = Q.KN.find(c => c.k === a.k && Math.abs(c.y - a.y) < 7); if (!a2 || !b2) continue; P.w = a2; Q.w = b2; if (koszt(a2, P) + koszt(b2, Q) >= przed) { P.w = a; Q.w = b; } }
    for (const { e, w } of M) { if (!w) { e.cel = 0; continue; } e.strona = w.k ? 1 : -1; e.tx = w.k ? w.x : w.x + e.w; e.ty = w.y; }
  }

  // ——— klatka ———
  krok(dt, t) {
    const A = this.A, K = A.K, W = A.W.napisy, ruch = K.wRuchu() || (K.pal.size > 0 && K.ruszone) || !!A.wejscie; let r = false; if (ruch) { this.tStop = 0; this.wRuchu = true; } else if (this.wRuchu) { this.wRuchu = false; this.trzeba = true; }
    // układamy dopiero po zatrzymaniu, gdy znana jest już mapa zasłonięć (liczy się w tle po ostatniej klatce)
    if (this.trzeba && !ruch) { if (!this.tStop) this.tStop = t; if (A.glebia.swieza() || t - this.tStop > 420) { this.trzeba = false; this.tStop = 0; this.uloz(this.zbierz()); r = true; } else if (!A.glebia.czeka()) { A.glebia.zaplanuj(true); r = true; } else r = true; }
    const f = A.bez ? 1 : 1 - Math.exp(-dt / 85), fa = A.bez ? 1 : 1 - Math.exp(-dt / (W.przejscie / 2.6)), o = [0, 0, 0], rc = ruch ? W.wRuchu : 1; if (this.rm !== rc) { this.rm = Math.abs(rc - this.rm) < .02 || A.bez ? rc : this.rm + (rc - this.rm) * fa; r = true; }
    for (const [k, e] of this.M) {
      if (e.pkt) K.rzut(e.pkt[0], e.pkt[1], e.pkt[2], o); else if (e.B) { const P = A.lodDla(e.B).pak.poz, d = e.B.o3, i = 3 * e.v; if (e.v != null && P[i] != null) K.rzut(P[i] + d[0], P[i + 1] + d[1], P[i + 2] + d[2], o); } else { const E = A.D.E[e.nr]; if (!E) { e.el.remove(); this.M.delete(k); continue; } const P = os(E).P, i = 3 * e.i; K.rzut(P[i], P[i + 1], P[i + 2], o); } e.ax = o[0]; e.ay = o[1];
      if (e.tx == null) continue; if (e.x == null || e.a < .03) { e.x = e.tx; e.y = e.ty; } else { const dx = e.tx - e.x, dy = e.ty - e.y; if (Math.abs(dx) + Math.abs(dy) > .3) { e.x += dx * f; e.y += dy * f; r = true; } else { e.x = e.tx; e.y = e.ty; } }
      const poza = e.ax < -20 || e.ax > K.W + 20 || e.ay < -20 || e.ay > K.H + 20, c = poza ? 0 : e.cel, d = c - e.a; if (Math.abs(d) > .01) { e.a += d * fa; r = true; } else e.a = c; if (!e.cel && e.a < .02) { e.el.remove(); this.M.delete(k); continue; }
      if (e.strona !== e.strS) { e.strS = e.strona; e.el.classList.toggle('an-lewy', A.urz === 'telefon' ? e.strona > 0 : e.strona < 0); } const x = e.strona < 0 ? e.x - e.w : e.x, tr = `translate3d(${x.toFixed(1)}px,${(e.y - e.h / 2).toFixed(1)}px,0)`; if (tr !== e.tr) { e.el.style.transform = e.tr = tr; } const al = (e.a * this.rm).toFixed(2); if (al !== e.al) { e.el.style.opacity = e.al = al; e.el.style.pointerEvents = e.a > .5 && !ruch ? '' : 'none'; }
    }
    if (r) A.brud = true; return r;
  }
  linie(L, dpr) {
    const W = this.A.W.napisy, b = this.b, tel = this.A.urz === 'telefon', kol = 7, odst = tel ? 5 : 8, Z = []; for (const e of this.M.values()) { const m = e.a * this.rm; if (m < .03 || e.x == null) continue; const zn = e.strona, lx = e.x - zn * odst, kx = lx - zn * (tel ? kol : 16); Z.push([e, m, zn, lx, kx]); }
    const rys = (e, zn, lx, kx, g, k, m) => { const s = dpr; if ((e.ax - kx) * zn < 0) { L.linia(lx * s, e.y * s, kx * s, e.y * s, g * s, k, m); L.linia(kx * s, e.y * s, e.ax * s, e.ay * s, g * s, k, m); } else L.linia(lx * s, e.y * s, e.ax * s, e.ay * s, g * s, k, m); };
    for (const [e, m, zn, lx, kx] of Z) rys(e, zn, lx, kx, W.tasma, b.tasma, this.mT * m); for (const [e, m, zn, lx, kx] of Z) rys(e, zn, lx, kx, W.linia * (e.rola === 1 ? 1.3 : 1), e.rola === 1 ? b.liniaW : b.linia, m);
    for (const [e, m] of Z) { const wy = e.rola === 1, x = e.ax * dpr, y = e.ay * dpr; if (e.S.p) L.kropka(x, y, Math.max(W.kropka + 4, (e.S.prom || 0) * this.A.K.f / Math.max(1, this.A.K.D)) * dpr, wy ? b.wybrana : b.nerw, m * .2); L.kropka(x, y, (W.kropka + W.pierscien / 2) * dpr, wy ? b.wybrana : b[e.rodz] || b.nerw, m); L.kropka(x, y, (W.kropka - W.pierscien / 2) * dpr, wy ? b.wybranaSrodek : b.srodek, m); }
  }
  /** podpisane teraz struktury – do testów */
  lista() { return [...this.M.values()].filter(e => e.cel && e.tx != null).map(e => ({ klucz: e.S.klucz, str: e.str, rodz: e.rodz, x: Math.round(e.strona < 0 ? e.tx - e.w : e.tx), y: Math.round(e.ty - e.h / 2), w: e.w, h: e.h, ax: Math.round(e.ax), ay: Math.round(e.ay), t: e.el.textContent })); }
  zwolnij() { this.el.remove(); }
}
