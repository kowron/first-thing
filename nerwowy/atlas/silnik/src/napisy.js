// Napisy: niewiele naraz (osobne limity dla telefonu, tabletu i komputera), dwie spokojne kolumny z odnośnikami albo nazwy tuż przy nerwach.
// Wybór nazw liczy się kilka razy na sekundę i ma pamięć: nazwa, która już jest, zostaje, dopóki jej miejsce widać. Kropka odnośnika nigdy nie wskazuje miejsca zasłoniętego.
import { ogr } from './kamera.js';
import { liniowy } from './gl.js';
import { os } from './rury.js';

export class Napisy {
  constructor(A) { this.A = A; this.el = document.createElement('div'); this.el.className = 'an-napisy'; A.el.append(this.el); this.M = new Map(); this.trzeba = true; this.t0 = 0; this.jezyk = 'pl'; this.ukryte = false; this.styl(); }
  styl() {
    const A = this.A; if (!A.mot) return; const n = A.W.motywy[A.mot].napisy, W = A.W.napisy, u = A.urz || 'tablet', s = A.el.style; for (const [k, v] of Object.entries({ barwa: n.barwa, podpis: n.podpis, linia: n.linia, wybrany: n.wybrany, 'wybrany-tlo': n.wybranyTlo, halo: n.halo })) s.setProperty('--an-n-' + k, v); s.setProperty('--an-n-rozmiar', W.rozmiar[u] + 'px'); s.setProperty('--an-n-szer', W.szerokosc[u] + 'px'); s.setProperty('--an-n-czas', W.przejscie + 'ms'); this.kL = liniowy(n.linia); this.kK = liniowy(n.kropka); this.kW = liniowy(n.wybrany); this.mL = n.liniaMoc; for (const q of this.M.values()) q.w = 0; this.trzeba = true;
  }
  rozmiar() { this.styl(); }
  wyczysc() { for (const q of this.M.values()) q.el.remove(); this.M.clear(); this.trzeba = true; }
  pokaz(tak) { this.ukryte = !tak; this.trzeba = true; this.A.zadanie(); }
  tekst(S) { if (this.A.o.nazwa) { const t = this.A.o.nazwa(S, this.jezyk); if (t) return t; } return this.jezyk === 'la' ? S.la || S.pl : S.skr || S.nazwa || S.pl; }
  limit() { const [a, b] = this.A.W.napisy.ile[this.A.urz], m = this.A.K.m; return Math.round(a + (b - a) * ogr((m - 1.25) / 1.6, 0, 1)); }

  /** które struktury podpisać i gdzie zaczepić odnośnik */
  wybierz() {
    const A = this.A, { K, D } = A, W = new Map(), o = [0, 0, 0], mar = K.marC, x0 = mar.lewy + 6, x1 = K.W - mar.prawy - 6, y0 = mar.gora + 6, y1 = K.H - mar.dol - 6, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rw = (x1 - x0) / 2, rh = (y1 - y0) / 2, sel = A.wyb; if (this.ukryte || A.wejscie) return [];
    for (const e of D.E) {
      if (!e || A.wz[e.nr] < .55 || e.S.bezNapisu) continue; const rola = A.rola[e.nr]; if (sel && !rola) continue; if (!K.wKadrze(e.b)) continue; const r = os(e), P = r.P, kl = e.S.klucz + '|' + e.str, stary = this.M.get(kl); let dl = 0, naj = null, nw = -1e9, px = 0, py = 0;
      const kon = r.dl * A.wz[e.nr], krok = Math.max(1, Math.floor(r.n / 14)); for (let i = 0; i < r.n && r.s[i] <= kon; i += krok) {
        K.rzut(P[3 * i], P[3 * i + 1], P[3 * i + 2], o); const w = o[0] > x0 && o[0] < x1 && o[1] > y0 && o[1] < y1; if (i && w) dl += Math.min(90, Math.hypot(o[0] - px, o[1] - py)); px = o[0]; py = o[1]; if (!w) continue; const g = A.glebia.w(o[0], o[1]); if (g < o[2] - r.r[i] - 5) { continue; }
        if (A.tnie && A.tnie.nerwy !== 'cale') { const T = A.prze.uni.uTnij; if (T[0] * P[3 * i] + T[1] * P[3 * i + 1] + T[2] * P[3 * i + 2] + T[3] > 0) continue; }
        const sr = 1 - Math.hypot((o[0] - cx) / rw, (o[1] - cy) / rh) * .6, u = r.s[i] / r.dl, q = sr + (u > .12 && u < .9 ? .25 : 0) - Math.abs(u - .5) * .3 + (stary && stary.nr === e.nr && Math.abs(stary.i - i) <= krok ? .3 : 0); if (q > nw) { nw = q; naj = { i, x: o[0], y: o[1], g: o[2] }; }
      }
      if (!naj || (dl < 14 && !(rola === 1))) continue; const S = e.S, lm = Math.log(Math.max(1, K.m)), prog = Math.max(0, D.prog[e.nr]); let w = nw + ogr(dl / 150, 0, 1) * .7 + (stary ? .4 : 0) - (e.S.rodzaj === 'zwoj' ? .3 : 0);
      w += rola === 1 ? 9 : rola === 2 ? 1.2 - .1 * S.poziom : rola === 3 ? 1.5 - .25 * S.poziom : [0, 1.5, .95, .45, .15][S.poziom] - (lm > 1.1 ? (lm - 1.1) * (S.poziom < 2 ? .7 : 0) : 0) + (prog > 0 ? ogr(1 - Math.abs(lm - prog - .5), 0, 1) * .4 : 0); if (S.waga) w += S.waga;
      const p = W.get(S.klucz) || W.set(S.klucz, {}).get(S.klucz), z = { S, str: e.str, kl, nr: e.nr, i: naj.i, w, x: naj.x, y: naj.y, rola }; if (!p[e.str] || w > p[e.str].w) p[e.str] = z;
    }
    for (const B of A.bl.values()) if (Math.max(B.kp, B.kd) > .5) { const kl = A.brylaStruktura(B); if (!kl || (sel && !(sel.bryly && sel.bryly.has(B.k)))) continue; const S = D.st.get(kl); if (W.has(kl) || (S.poziom > 1 && K.m < (A.W.odkrywanie.progi[S.poziom] || 1))) continue; K.rzut(B.b[0], B.b[1], B.b[2], o); if (o[0] < x0 || o[0] > x1 || o[1] < y0 || o[1] > y1) continue; const g = A.glebia.w(o[0], o[1]); if (g < o[2] - B.b[3] * 1.05) continue; W.set(kl, { S: { S, str: B.str, kl: kl + '|' + B.str, B, w: [0, 1.7, 1, .5, .2][S.poziom] + ogr(B.b[3] * K.skala / 120, 0, .6) + (this.M.has(kl + '|' + B.str) ? .4 : 0) + (sel ? 6 : 0), x: o[0], y: o[1], rola: sel ? 1 : 0 } }); }
    // jedna nazwa z rodziny powtarzalnych (np. nn. międzyżebrowe I–XI) wystarczy, dopóki nie ma na nie miejsca
    // ta sama nazwa po lewej i prawej stronie ciała: jedna wystarczy – ta, której kolumna jest luźniejsza (a raz wybrana strona zostaje)
    const L = [], licz = [0, 0]; for (const p of [...W.values()].map(p => Object.values(p).sort((a, b) => b.w - a.w)).sort((a, b) => b[0].w - a[0].w)) { let q = p[0]; if (p.length > 1 && p[1].w > p[0].w - .75) { const st = p.find(z => this.M.has(z.kl)); q = st || p.find(z => (z.x < cx ? 0 : 1) === (licz[0] <= licz[1] ? 0 : 1)) || p[0]; } licz[q.x < cx ? 0 : 1]++; L.push(q); }
    const wyn = [], rodz = new Map(), mx = this.limit(), od = this.A.urz === 'telefon' ? 26 : 30; for (const q of L) { if (wyn.length >= mx) break; const f = q.S.cz != null ? q.S.id : null, il = f ? rodz.get(f) || 0 : 0; if (f && !sel && il >= (K.m > 3 ? 3 : 1)) continue; if (wyn.some(p => Math.hypot(p.x - q.x, p.y - q.y) < od * .5)) continue; wyn.push(q); if (f) rodz.set(f, il + 1); }
    return wyn;
  }
  uloz(L) {
    const A = this.A, { K } = A, W = A.W.napisy, m = K.marC, u = A.urz, ods = W.odstep[u], x0 = m.lewy + 10, x1 = K.W - m.prawy - 10, y0 = m.gora + 12, y1 = K.H - m.dol - 12, zyje = new Set();
    for (const q of L) { zyje.add(q.kl); let e = this.M.get(q.kl); if (!e) { e = { kl: q.kl, el: document.createElement('button'), a: 0, x: null, y: null, w: 0 }; e.el.type = 'button'; e.el.className = 'an-n'; e.el.dataset.napis = q.S.klucz; e.el.dataset.str = q.str; e.el.textContent = this.tekst(q.S); this.el.append(e.el); this.M.set(q.kl, e); } Object.assign(e, { nr: q.nr, i: q.i, S: q.S, str: q.str, B: q.B, cel: 1, rola: q.rola, ax: q.x, ay: q.y }); const t = this.tekst(q.S); if (e.el.textContent !== t) { e.el.textContent = t; e.w = 0; } e.el.classList.toggle('an-wyb', q.rola === 1); e.el.classList.toggle('an-dal', q.rola > 1); if (!e.w) { e.el.style.width = ''; const zk = document.createRange(); zk.selectNodeContents(e.el); let a = 1e9, b = 0; for (const p of zk.getClientRects()) { a = Math.min(a, p.left); b = Math.max(b, p.right); } const c = getComputedStyle(e.el); e.el.style.width = Math.ceil(b - a + parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) + 1) + 'px'; e.w = e.el.offsetWidth; e.h = e.el.offsetHeight; } }
    for (const [k, e] of this.M) if (!zyje.has(k)) e.cel = 0; const Z = L.map(q => this.M.get(q.kl)); if (W.uklad === 'przy') { this.przy(Z, x0, x1, y0, y1); return; }
    const pol = 330 * K.skala, cx = K.cx, waskie = K.m < 1.5, xs = Z.map(e => e.ax), lw = waskie ? Math.min(cx - pol * (Math.abs(Math.sin(K.az * Math.PI / 180)) > .7 ? .55 : 1), Math.min(...xs, cx) - 8) : Math.min(...xs, cx) - 10, pr = waskie ? 2 * cx - lw : Math.max(...xs, cx) + 10; const lewe = [], prawe = []; for (const e of Z.slice().sort((a, b) => a.ax - b.ax)) (e.strona && Math.abs(e.ax - cx) < 40 ? (e.strona < 0 ? lewe : prawe) : e.ax < cx ? lewe : prawe).push(e);
    while (lewe.length > prawe.length + 1) prawe.unshift(lewe.pop()); while (prawe.length > lewe.length + 1) lewe.push(prawe.shift());
    for (const [T, zn] of [[lewe, -1], [prawe, 1]]) {
      T.sort((a, b) => a.ay - b.ay); const g = 7, Y = T.map(e => e.ay), H = T.map(e => e.h), n = T.length; if (!n) continue; const s = H.map((h, i) => (i ? (H[i - 1] + h) / 2 + g : 0)); let suma = 0; const off = s.map(v => (suma += v)), bl = []; for (let i = 0; i < n; i++) { bl.push({ s: Y[i] - off[i], n: 1 }); while (bl.length > 1 && bl[bl.length - 2].s / bl[bl.length - 2].n > bl[bl.length - 1].s / bl[bl.length - 1].n) { const b = bl.pop(), a = bl[bl.length - 1]; a.s += b.s; a.n += b.n; } } const V = []; for (const b of bl) for (let k = 0; k < b.n; k++) V.push(b.s / b.n); const lo = y0 + H[0] / 2, hi = y1 - H[n - 1] / 2 - off[n - 1];
      T.forEach((e, i) => { const szw = e.w, brzeg = zn < 0 ? Math.max(x0 + szw, Math.min(lw - ods, cx - 20)) : Math.min(x1 - szw, Math.max(pr + ods, cx + 20)); e.strona = zn; e.tx = brzeg; e.ty = Math.max(lo, Math.min(hi, V[i])) + off[i]; });
      const kol = zn < 0 ? Math.max(...T.map(e => e.tx)) : Math.min(...T.map(e => e.tx)); T.forEach(e => { e.tx = zn < 0 ? Math.min(kol, Math.max(e.tx, x0 + e.w)) : Math.max(kol, Math.min(e.tx, x1 - e.w)); });
    }
  }
  /** nazwa tuż przy nerwie, bez kolumn */
  przy(Z, x0, x1, y0, y1) { const zaj = []; for (const e of Z) { let nb = null; for (const [dx, dy] of [[14, -14], [14, 14], [-14, -14], [-14, 14], [20, 0], [-20, 0], [14, -34], [-14, -34], [14, 34], [-14, 34]]) { const l = dx > 0 ? e.ax + dx : e.ax + dx - e.w, t = e.ay + dy - e.h / 2, r = l + e.w, b = t + e.h; if (l < x0 || r > x1 || t < y0 || b > y1) continue; if (zaj.some(z => l < z[2] + 6 && r > z[0] - 6 && t < z[3] + 3 && b > z[1] - 3)) continue; nb = [l, t, r, b, dx]; break; } if (!nb) { e.cel = 0; continue; } zaj.push(nb); e.strona = nb[4] > 0 ? 1 : -1; e.tx = e.strona > 0 ? nb[0] : nb[2]; e.ty = (nb[1] + nb[3]) / 2; } }
  krok(dt, t) {
    const A = this.A, K = A.K, ruch = K.wRuchu(), W = A.W.napisy; let r = false; if (this.trzeba && t - this.t0 > (ruch ? 170 : 40)) { this.t0 = t; this.trzeba = false; this.uloz(this.wybierz()); r = true; } else if (this.trzeba) r = true;
    const f = A.bez ? 1 : 1 - Math.exp(-dt / 85), fa = A.bez ? 1 : 1 - Math.exp(-dt / (W.przejscie / 2.6)), o = [0, 0, 0], ob = ruch && W.wRuchu !== 'zostaja' ? (W.wRuchu === 'znikaja' ? 0 : .45) : 1;
    for (const [k, e] of this.M) {
      if (e.B) K.rzut(e.B.b[0], e.B.b[1], e.B.b[2], o); else { const E = A.D.E[e.nr]; if (!E) { e.el.remove(); this.M.delete(k); continue; } const P = os(E).P, i = 3 * e.i; K.rzut(P[i], P[i + 1], P[i + 2], o); } e.ax = o[0]; e.ay = o[1];
      if (e.x == null) { e.x = e.tx; e.y = e.ty; } else { const dx = e.tx - e.x, dy = e.ty - e.y; if (Math.abs(dx) + Math.abs(dy) > .3) { e.x += dx * f; e.y += dy * f; r = true; } else { e.x = e.tx; e.y = e.ty; } } const c = e.cel * ob, d = c - e.a; if (Math.abs(d) > .01) { e.a += d * fa; r = true; } else e.a = c; if (!e.cel && e.a < .02) { e.el.remove(); this.M.delete(k); continue; }
      if (e.strona !== e.strS) { e.strS = e.strona; e.el.classList.toggle('an-lewy', e.strona < 0); } const x = e.strona < 0 ? e.x - e.w : e.x; const tr = `translate3d(${x.toFixed(1)}px,${(e.y - e.h / 2).toFixed(1)}px,0)`; if (tr !== e.tr) { e.el.style.transform = e.tr = tr; } const al = e.a.toFixed(2); if (al !== e.al) { e.el.style.opacity = e.al = al; e.el.style.pointerEvents = e.a > .5 ? '' : 'none'; }
    }
    if (r) A.brud = true; return r;
  }
  linie(L, dpr) { const W = this.A.W.napisy, y = W.uklad === 'przy'; for (const e of this.M.values()) { if (e.a < .03 || e.x == null) continue; const wy = e.rola === 1, k = wy ? this.kW : this.kL, m = this.mL * e.a * (e.rola > 1 ? .8 : 1), g = W.linia * dpr * (wy ? 1.35 : 1), zn = e.strona, lx = (e.x - zn * 5) * dpr, ly = e.y * dpr, kx = (e.x - zn * (y ? 7 : 16)) * dpr, ax = e.ax * dpr, ay = e.ay * dpr; if ((ax - lx) * zn < 0) { if ((ax - kx) * zn < 0) { L.linia(lx, ly, kx, ly, g, k, m); L.linia(kx, ly, ax, ay, g, k, m); } else L.linia(lx, ly, ax, ay, g, k, m); } L.kropka(ax, ay, (W.kropka + (wy ? .9 : 0) + 1.1) * dpr, [1, 1, 1], e.a * .9); L.kropka(ax, ay, (W.kropka + (wy ? .9 : 0)) * dpr, wy ? this.kW : this.kK, e.a); } }
  /** podpisane teraz struktury – do testów */
  lista() { return [...this.M.values()].filter(e => e.cel).map(e => ({ klucz: e.S.klucz, str: e.str, x: Math.round(e.x), y: Math.round(e.y), ax: Math.round(e.ax), ay: Math.round(e.ay), t: e.el.textContent })); }
  zwolnij() { this.el.remove(); }
}
