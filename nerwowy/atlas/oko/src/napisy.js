// Napisy części po wybraniu warstwy: w dwóch kolumnach po bokach bryły, cienka linia prowadzi do kropki na widocznym miejscu. W ruchu bledną i stoją, a po zatrzymaniu układają się od nowa.
const NS = 'http://www.w3.org/2000/svg';
export class NapisyCzesci {
  /** o: { h, klik(id), slowa(id) → [nazwa, łacina], punkty(id) → [Vector3 w układzie świata], srodek() → {x, y, r} w pikselach, prawy() – ile zajmuje karta z prawej, gora(), dol() } */
  constructor(S, nap, svg, o) { this.S = S; this.nap = nap; this.svg = svg; this.o = o; this.L = []; this.E = new Map(); this.stan = ''; S.sluch.push(() => this.klatka()); }
  /** które nazwy pokazać; wyb – ta, która jest wybrana */
  ustaw(L, wyb) { this.L = L; this.wyb = wyb; for (const [id, e] of this.E) if (!L.includes(id)) this.usun(id, e); this.zaraz(); }
  usun(id, e) { this.E.delete(id); e.b.classList.add('an-oko-poza'); e.g.classList.add('an-oko-poza'); setTimeout(() => { e.b.remove(); e.g.remove(); }, 260); }
  zaraz(ms = 160) { clearTimeout(this.t); this.nap.classList.toggle('an-oko-ruch', this.L.length > 0); this.t = setTimeout(() => this.uloz(), ms); }
  klatka() { if (!this.L.length) return; const s = this.S, k = [...Object.values(s.k), s.prz.x, s.prz.y, s.w, s.h].map(v => v.toFixed(2)).join() + this.o.odcisk(); if (k !== this.stan) { this.stan = k; this.zaraz(); } for (const e of this.E.values()) if (e.v) this.linia(e); }
  linia(e) { const p = this.S.ekran(e.v), x = e.s > 0 ? e.x - 6 : e.x + e.w + 6, y = e.y + e.h0, z = x + (p[0] - x) * .28; const d = `M${x.toFixed(1)} ${y.toFixed(1)}H${(e.s > 0 ? Math.min(x, Math.max(z, x - 22)) : Math.max(x, Math.min(z, x + 22))).toFixed(1)}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`; for (const q of e.g.children) if (q.tagName === 'path') q.setAttribute('d', d); else { q.setAttribute('cx', p[0].toFixed(1)); q.setAttribute('cy', p[1].toFixed(1)); } }
  uloz() {
    const S = this.S, { h } = this.o; if (!this.L.length || S.koniec) { this.nap.classList.remove('an-oko-ruch'); return; } const widac = S.glebokosci(), C = this.o.srodek(), pr = S.w - this.o.prawy(), waski = S.w < 700, br = waski ? 8 : 18, odst = waski ? 12 : 34, W = [], ile = this.o.ile ? this.o.ile() : 99, tylko = this.o.widoczne && this.o.widoczne();
    for (const id of this.L) {
      if (W.length >= ile) break; const P = this.o.punkty(id).map(v => { const p = S.ekran(v); return { v, x: p[0], y: p[1], w: widac(p) && (!this.o.wKadrze || this.o.wKadrze(p)) }; }), V = P.filter(p => p.w); if (!P.length || (tylko && !V.length && id !== this.wyb)) continue; let e = this.E.get(id); const [t, la] = this.o.slowa(id), wyb = id === this.wyb, tx = t + '|' + la + wyb + waski; if (!e) { const b = h('button', { type: 'button', class: 'an-oko-n an-oko-c an-oko-poza', onclick: () => this.o.klik(id) }, h('span'), h('i', { lang: 'la' })), g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'an-oko-o an-oko-poza'); g.innerHTML = '<path class="t"/><path/><circle r="4"/>'; this.svg.append(g); this.nap.append(b); e = { b, g, id }; this.E.set(id, e); }
      if (e.tx !== tx) { e.tx = tx; e.b.firstChild.textContent = t; e.b.lastChild.textContent = wyb ? la : ''; e.b.lastChild.hidden = !(wyb && la); e.b.classList.toggle('an-oko-wyb', wyb); e.g.classList.toggle('an-oko-wyb', wyb); }
      e.V = V.length ? V : P; e.zakryty = !V.length; const xs = e.V.map(p => p.x); e.sx = xs.reduce((a, b) => a + b, 0) / xs.length; e.zak = Math.max(...xs) - Math.min(...xs); W.push(e);
    }
    for (const [id, e] of this.E) if (!W.includes(e)) this.usun(id, e); if (!W.length) { this.nap.classList.remove('an-oko-ruch'); return; }
    // strona: punkt idzie tam, gdzie leży; pierścień – tam, gdzie luźniej
    const N = { '-1': 0, 1: 0 }, ma = Math.ceil(W.length / 2) + (W.length > 4 ? 1 : 0); for (const e of W) { const q = (e.sx - C.x) / C.r; e.wag = e.zak < 26 ? Math.max(.4, Math.abs(q)) : Math.abs(q); e.str = Math.abs(q) < (e.zak < 26 ? .02 : .22) ? 0 : Math.sign(q); } for (const e of [...W].sort((a, b) => !!b.str - !!a.str || b.wag - a.wag)) { let s = e.str || (N[1] < N[-1] ? 1 : -1); if (N[s] >= ma) s = -s; e.s = s; N[s]++; }
    for (const s of [-1, 1]) {
      const T = W.filter(e => e.s === s); if (!T.length) continue; const kr = s > 0 ? Math.min((C.p ?? C.x + C.r) + odst, pr - br - 96) : Math.max((C.l ?? C.x - C.r) - odst, br + 96), mx = s > 0 ? pr - br - kr : kr - br; for (const e of T) { e.b.style.maxWidth = Math.max(92, Math.min(mx, 250)) + 'px'; e.b.style.textAlign = s > 0 ? 'left' : 'right'; e.w = e.b.offsetWidth; e.h = e.b.offsetHeight; e.x = s > 0 ? Math.min(kr, pr - br - e.w) : Math.max(br, kr - e.w); e.h0 = (waski ? 4 : 7) + (e.id === this.wyb ? 11 : 9); }
      const g = this.o.gora(), d = this.o.dol();
      // kolumna musi się zmieścić nad kartą i przełącznikiem: z braku miejsca odpadają nazwy z końca listy (wybrana zostaje)
      while (T.length > 1 && T.reduce((a, e) => a + e.h + 2, -2) > d - g) { const [e] = T.splice(T[T.length - 1].id === this.wyb ? T.length - 2 : T.length - 1, 1); W.splice(W.indexOf(e), 1); this.usun(e.id, e); }
      const wys = T.reduce((a, e) => a + e.h, 0), od = Math.max(2, Math.min(30, (Math.min(d - g, C.r * 2.1) - wys) / Math.max(1, T.length - 1))), cal = wys + od * (T.length - 1); let y = Math.max(g, Math.min(d - cal, C.y - cal / 2)); const M = T.map(e => 0); for (let i = 0; i < T.length; i++) { M[i] = y; y += T[0].h + od; }
      // miejsca w kolumnie: od przypadkowego ułożenia zamieniamy pary, dopóki linie się skracają i rozplątują; pierścień przy każdej zamianie wybiera sobie najlepszy punkt
      const punkt = (e, i, reszta) => { const my = M[i] + e.h0; let naj = null; for (let k = 0; k < e.V.length; k += Math.max(1, e.V.length >> 5)) { const p = e.V[k], ko = Math.abs(p.y - my) + (e.zak < 26 ? 0 : -s * (p.x - C.x) * .55) + reszta.reduce((a, q) => { const D = Math.hypot(q.x - p.x, q.y - p.y); return a + (D < 26 ? (26 - D) * 5 : 0) + ((q.y - p.y) * (q.my - my) < -8 ? 90 : 0); }, 0); if (!naj || ko < naj.ko) naj = { ko, x: p.x, y: p.y, v: p.v, my }; } return naj; };
      const licz = R => { const z = []; let ko = 0; for (const e of [...R.keys()].sort((a, b) => a.zak - b.zak)) { const p = punkt(e, R.get(e), z); z.push(p); p.e = e; ko += p.ko; } return { ko, z }; }; let R = new Map([...T].sort((a, b) => a.V.reduce((q, p) => q + p.y, 0) / a.V.length - b.V.reduce((q, p) => q + p.y, 0) / b.V.length).map((e, i) => [e, i])), naj = licz(R);
      for (let zm = true, r = 0; zm && r < 6; r++) { zm = false; for (let a = 0; a < T.length; a++) for (let b = a + 1; b < T.length; b++) { const N = new Map(R); N.set(T[a], R.get(T[b])); N.set(T[b], R.get(T[a])); const w = licz(N); if (w.ko < naj.ko - 1) { R = N; naj = w; zm = true; } } } for (const p of naj.z) { p.e.v = p.v; p.e.i = R.get(p.e); }
      let yy = null; for (const e of T.sort((a, b) => a.i - b.i)) { e.y = yy == null ? M[0] : yy; yy = e.y + e.h + od; }
    }
    for (const e of W) { e.b.style.transform = `translate(${Math.round(e.x)}px, ${Math.round(e.y)}px)`; this.linia(e); e.b.classList.remove('an-oko-poza'); e.g.classList.remove('an-oko-poza'); } this.nap.classList.remove('an-oko-ruch');
  }
  zwolnij() { clearTimeout(this.t); }
}
