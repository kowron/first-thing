// Napisy na scenie: zawsze w wolnym miejscu po bokach, bez ramek; cienka linia prowadzi do kropki na strukturze.
// Limity (obie strony razem): telefon 4 / 5, tablet 7 / 8, komputer 10 / 14 – pierwsza liczba na wejściu do okolicy, druga po zbliżeniu.
// W ruchu napisy bledną i stoją w miejscu (rusza się tylko koniec linii); po zatrzymaniu układają się od nowa, tak żeby linie się nie krzyżowały.
const NS = 'http://www.w3.org/2000/svg';
const przecina = (a, b, c, d) => { const o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0; };
/** czy odcinek a–b przechodzi przez prostokąt (x, y – środek pionowy, w, h) */
const przezPole = (a, b, q) => { const x0 = q.x - 5, x1 = q.x + q.w + 5, y0 = q.y - q.h / 2 - 1, y1 = q.y + q.h / 2 + 1; let t0 = 0, t1 = 1; for (const [p, d, m, n] of [[a[0], b[0] - a[0], x0, x1], [a[1], b[1] - a[1], y0, y1]]) { if (Math.abs(d) < 1e-6) { if (p < m || p > n) return false; continue; } let u = (m - p) / d, v = (n - p) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false; } return true; };
/** długa nazwa łamie się na dwie równe linie: na telefonie od 20 znaków, gdzie indziej od 29 */
const zlam = t => { if (t.length < (innerWidth >= 700 ? 29 : 20)) return t; const m = t.length / 2, sp = [...t.matchAll(/ /g)].map(x => x.index).filter(i => i > 3).sort((a, b) => Math.abs(a - m) - Math.abs(b - m))[0]; return sp ? t.slice(0, sp) + '<br>' + t.slice(sp + 1) : t; };
export class Podpisy {
  constructor(S, host, { klik } = {}) { this.S = S; this.klik = klik; this.w = document.createElement('div'); this.w.className = 'podpisy'; this.svg = document.createElementNS(NS, 'svg'); this.w.append(this.svg); host.append(this.w); this.E = new Map(); this.lista = []; this.prawy = 0; this.L = [[], []];
    S.sluch.push(() => { const k = Object.values(S.k).join() + S.prz.x + S.prz.y; if (k !== this.kam) { if (this.kam) { this.w.classList.add('ruch'); clearTimeout(this.cz); this.cz = setTimeout(() => this.w.classList.remove('ruch'), 170); } this.kam = k; } this.ustaw(); }); }
  /** lista: [{id, t, la, p:[x,y,z], s: ±1 | 0 (0 = strona dobrana sama), kl}] */
  pokaz(lista) { this.lista = lista; const zyje = new Set(lista.map(l => l.id)); for (const [id, e] of this.E) if (!zyje.has(id)) { e.b.classList.add('znika'); e.g.classList.add('znika'); this.E.delete(id); setTimeout(() => { e.b.remove(); e.g.remove(); }, 260); }
    for (const l of lista) { let e = this.E.get(l.id); if (!e) { const b = document.createElement('button'); b.className = 'podpis ' + (l.kl || ''); b.innerHTML = `<span>${zlam(l.t)}</span>` + (l.la ? `<i lang="la">${l.la}</i>` : ''); b.addEventListener('click', () => this.klik && this.klik(l.id, l)); const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'odn ' + (l.kl || '')); g.innerHTML = '<path class="t"/><path/><circle r="4"/>'; this.svg.append(g); this.w.append(b); e = { b, g }; this.E.set(l.id, e); } e.l = l; e.szer = e.b.offsetWidth; e.wys = e.b.offsetHeight; }
    this.w.classList.remove('ruch'); this.uloz(); }
  /** układ na spoczynku: strony, kolejność, odstępy, bez krzyżowania */
  uloz() {
    const S = this.S, W = S.w - this.prawy, L = this.L = [[], []], tel = S.w < 700, mar = tel ? 10 : 26, g0 = this.gora || 84; if (!this.lista.length) return; if (tel) { this.ulozTel(); return; }
    for (const l of this.lista) { const e = this.E.get(l.id); if (!e) continue; const p = e.a = S.rzut(...l.p); if (p[0] < 4 || p[0] > W - 4 || p[1] < 4 || p[1] > S.h - 4) continue; const osx = l.s ? 0 : S.rzut(0, l.p[1], l.p[2])[0]; L[(l.s || 0) < 0 || !l.s && p[0] < osx - 4 ? 0 : 1].push(e); }
    const lim = tel ? 5 : Math.max(7, Math.min(12, Math.floor((S.h - 130) / 62))); if (L[1].length > lim && !this.lista[0].s) { L[1].sort((a, b) => a.a[0] - b.a[0]); L[0].push(...L[1].splice(0, L[1].length - lim)); }
    for (const k of [0, 1]) { const A = L[k].sort((a, b) => a.a[1] - b.a[1]), n = A.length, odst = tel ? 5 : 9; if (!n) continue; const mx = this.kol ? this.kol(k, W, A) : k ? W - mar : mar; let T;
      const rozstaw = () => { T = A.map(e => Math.max(g0, Math.min(S.h - 30, e.a[1]))); for (let it = 0; it < 30; it++) { for (let i = 1; i < n; i++) { const m = (A[i].wys + A[i - 1].wys) / 2 + odst, d = T[i] - T[i - 1]; if (d < m) { const q = (m - d) / 2; T[i - 1] -= q; T[i] += q; } } const nad = g0 - T[0]; if (nad > 0) T[0] += nad; const pod = T[n - 1] - (S.h - 26); if (pod > 0) T[n - 1] -= pod; } };
      const koniec = e => this.kol ? (k ? mx - 24 : mx + 24) : k ? mx - e.szer - 24 : mx + e.szer + 24; rozstaw();
      for (let it = 0; it < 14; it++) { let zm = false; for (let i = 0; i < n && !zm; i++) for (let j = i + 1; j < n && !zm; j++) if (przecina([koniec(A[i]), T[i]], A[i].a, [koniec(A[j]), T[j]], A[j].a)) { [A[i], A[j]] = [A[j], A[i]]; zm = true; } if (!zm) break; const ko = A.map(e => e.a[1]); T = null; rozstawStale(ko); }
      function rozstawStale() { const y = A.map(e => Math.max(g0, Math.min(S.h - 30, e.a[1]))).sort((a, b) => a - b); T = y; for (let it = 0; it < 30; it++) { for (let i = 1; i < n; i++) { const m = (A[i].wys + A[i - 1].wys) / 2 + odst, d = T[i] - T[i - 1]; if (d < m) { const q = (m - d) / 2; T[i - 1] -= q; T[i] += q; } } const nad = g0 - T[0]; if (nad > 0) T[0] += nad; const pod = T[n - 1] - (S.h - 26); if (pod > 0) T[n - 1] -= pod; } }
      A.forEach((e, i) => { const x = this.kol ? mx : k ? mx - e.szer : mx; e.k = k; e.x = x; e.y = T[i]; e.b.style.transform = `translate(${Math.round(this.kol && !k ? x - e.szer : x)}px, ${Math.round(e.y - e.wys / 2)}px)`; e.b.classList.toggle('lewy', !k && !!this.kol); }); }
    this.ustaw();
  }
  /** telefon: napis stoi przy lewej albo prawej krawędzi, na wysokości, gdzie nic nie leży; potem kilka rund poprawek, żeby linie się nie krzyżowały */
  ulozTel() {
    const S = this.S, Z = S.zajetosc(), y0 = this.gora || 82, y1 = S.h - (this.dol || 24), mar = 10, M = [], L = this.L = [[], []];
    for (const l of this.lista) { const e = this.E.get(l.id); if (!e) continue; e.a = S.rzut(...l.p); const w = e.szer, h = e.wys, K = [];
      for (const k of [0, 1]) { const pk = l.lustro ? [Math.abs(l.p[0]) * (k ? 1 : -1), l.p[1], l.p[2]] : l.p, a = l.lustro ? S.rzut(...pk) : e.a; if (a[0] < 4 || a[0] > S.w - 4 || a[1] < 60 || a[1] > y1 + 10) continue; for (let y = y0 + h / 2; y <= y1 - h / 2; y += 7) { if (!k && this.nic && y + h / 2 > S.h - this.nic) continue; const x = k ? S.w - mar - w : mar, kx = k ? x - 6 : x + w + 6; K.push({ k, x, y, w, h, kx, a, pk, ko: Z(x - 4, y - h / 2 + 3, x + w + 4, y + h / 2 - 3) * 520 + Math.abs(y - a[1]) * .8 + Math.abs(kx - a[0]) * .3 + ((k ? a[0] > x - 14 : a[0] < x + w + 14) ? 200 : 0) + (l.s && (l.s > 0) !== !!k ? 30 : 0) }); } }
      M.push({ e, K, w: null }); }
    const koszt = (c, ja) => { let ko = c.ko; for (const m of M) { const q = m.w; if (m === ja || !q) continue; if (q.k === c.k ? Math.abs(q.y - c.y) < (q.h + c.h) / 2 + 5 : Math.abs(q.y - c.y) < (q.h + c.h) / 2 + 2 && (c.k ? q.x + q.w > c.x - 8 : c.x + c.w > q.x - 8)) return 1e9; if (przecina([c.kx, c.y], c.a, [q.kx, q.y], q.a)) ko += 420; if (przezPole([c.kx, c.y], c.a, q)) ko += 420; if (przezPole([q.kx, q.y], q.a, c)) ko += 420; if (Math.hypot(q.a[0] - Math.max(c.x, Math.min(c.x + c.w, q.a[0])), q.a[1] - c.y) < c.h / 2 + 7) ko += 260; } return ko; };
    for (let r = 0; r < 5; r++) for (const m of M) { let naj = 1e9, w = null; m.w = null; for (const c of m.K) { if (c.ko >= naj) continue; const k = koszt(c, m); if (k < naj) { naj = k; w = c; } } m.w = w; }
    for (let i = 0; i < M.length; i++) for (let j = i + 1; j < M.length; j++) { const A = M[i], B = M[j]; if (!A.w || !B.w) continue; const a = A.w, b = B.w, przed = koszt(a, A) + koszt(b, B), a2 = A.K.find(c => c.k === b.k && Math.abs(c.y - b.y) < 7), b2 = B.K.find(c => c.k === a.k && Math.abs(c.y - a.y) < 7); if (!a2 || !b2) continue; A.w = a2; B.w = b2; if (koszt(a2, A) + koszt(b2, B) >= przed) { A.w = a; B.w = b; } }
    for (const { e, w } of M) { if (!w) continue; L[w.k].push(e); e.l.p = w.pk; e.k = w.k; e.x = w.x; e.y = w.y; e.b.style.transform = `translate(${Math.round(w.x)}px, ${Math.round(w.y - w.h / 2)}px)`; e.b.classList.toggle('lewy', !!w.k); }
    this.ustaw();
  }
  /** w każdej klatce: tylko końce linii idą za strukturą */
  ustaw() {
    const S = this.S, W = S.w - this.prawy; if (!this.lista.length) return; const w = new Set([...this.L[0], ...this.L[1]]);
    for (const l of this.lista) { const e = this.E.get(l.id); if (!e) continue; const p = e.a = S.rzut(...l.p), poza = !w.has(e) || p[0] < 4 || p[0] > W - 4 || p[1] < 4 || p[1] > S.h - 4; e.b.classList.toggle('poza', poza); e.g.classList.toggle('poza', poza); if (poza) continue; const k = e.k, tel = S.w < 700, xe = tel ? (k ? e.x - 4 : e.x + e.szer + 4) : this.kol ? (k ? e.x - 8 : e.x + 8) : k ? e.x - 8 : e.x + e.szer + 8, zl = xe + (k ? -1 : 1) * (tel ? 7 : 16), d = `M${xe} ${e.y}H${zl}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; for (const q of e.g.children) if (q.tagName === 'path') q.setAttribute('d', d); else { q.setAttribute('cx', p[0].toFixed(1)); q.setAttribute('cy', p[1].toFixed(1)); } }
  }
}
