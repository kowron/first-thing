// Podpisy: elementy HTML z cienkim odnośnikiem na płótnie. Nazwy stoją w dwóch równych kolumnach po bokach tego, co oglądamy (jak w atlasie),
// odnośniki się nie krzyżują; numerki siedzą przy samych naczyniach. Wybór i układ liczone kilka razy na sekundę z histerezą, położenie co klatkę
// (początek odnośnika jedzie razem z naczyniem, napis przesuwa się miękko).
import { punkt } from './dane.js';
const KOM = 11, ogr = (x, a, b) => Math.min(b, Math.max(a, x));
const DX = [20, 34, 54, 80, 112, 150, 195, 245, 300], DY = [0, -15, 15, -32, 32, -52, 52, -76, 76, -104, 104, -136, 136].map(y => [y, Math.abs(y) * .27]);
export class Podpisy {
  constructor(el, S) {
    this.S = S; this.el = document.createElement('div'); this.el.className = 'a3d-nap'; this.pl = document.createElement('canvas'); this.pl.className = 'a3d-linie'; this.c = this.pl.getContext('2d'); el.append(this.pl, this.el); this.m = new Map(); this.tryb = true; this.zak = null; this.t = 1e9; this.o = [0, 0, 0]; this.q = [0, 0, 0, 0]; this.lista = []; this.pusto = true;
  }
  rozmiar(W, H, dpr) { this.mas = null; this.W = W; this.H = H; this.d = Math.min(dpr, 2.5); this.pl.width = Math.round(W * this.d); this.pl.height = Math.round(H * this.d); this.t = 1e9; }
  /** po zmianie układu: wszystkie napisy od nowa */
  wyczysc() { for (const l of this.m.values()) l.e.remove(); this.m.clear(); this.lista.length = 0; this.zestaw = null; this.gen = null; this.kx = {}; this.t = 1e9; }
  odswiez() { const num = this.tryb === 'numerki'; for (const l of this.m.values()) { l.tekst = null; if (!!l.kolumna === num) { l.a = l.cel = 0; l.st = 0; l.zmien = null; l.kolumna = !num; } } this.t = 1e9; }
  tresc(l, st = l.st) {
    const S = this.S, zak = !!(this.zak && this.zak(l.id, l.str)), num = this.tryb === 'numerki', x = zak ? '?' : num ? String(S.numer(l.id, l.str)) : twarde(S.nazwa(l.id, l.str)), kl = 'a3d-n' + (zak ? ' zak' : num ? ' num' : '') + (l.akt ? ' akt' : '') + (l.rodz ? ' rodz' : '') + (l.p > 2 && !l.akt ? ' m2' : '') + (st < 0 ? ' pr' : '') + (l.tlo && !num && !zak ? ' tlo' : '');
    if (x !== l.tekst) { l.e.textContent = x; l.tekst = x; l.w = 0; } if (kl !== l.kl) { const wid = l.wid_; l.e.className = kl + (wid ? ' w' : ''); if (!l.kl || czyste(kl) !== czyste(l.kl)) l.w = 0; l.kl = kl; }
  }
  /** rozmiar plakietki dopasowany do złamanego tekstu */
  mierz(L) { if (!L.length) return; for (const l of L) l.e.style.width = ''; const z = L.map(l => { const r = document.createRange(); r.selectNodeContents(l.e); return [r.getBoundingClientRect().width, l.e.offsetWidth, l.e.offsetHeight, l.e.classList.contains('num') || l.e.classList.contains('zak') ? 0 : parseFloat(getComputedStyle(l.e).paddingLeft) || 0]; }); L.forEach((l, i) => { const [t, w, h, p] = z[i]; l.h = h; l.w = p ? Math.min(w, Math.ceil(t + 2 * p + 1)) : w; if (l.w < w) l.e.style.width = l.w + 'px'; }); }
  /** kandydaci: jedna pozycja na parę (id, strona); przy obu stronach w kadrze podpisujemy jedną */
  kandydaci(obie) {
    const { S, o, q } = this, { A, K, wz } = S, W = this.W, H = this.H, m = K.marC, x0 = m.lewy + 6, x1 = W - m.prawy - 6, y0 = m.gora + 8, y1 = H - m.dol - 8, [cx, cy] = K.srodekEkranu(), R = this.R = new Map(), dok = Math.hypot(x1 - x0, y1 - y0) / 2, glow = S.okol ? 0 : ogr((1.75 - K.m) / .5, 0, 1), sro = 13 + 36 * ogr((K.m - 1.9) / 2.2, 0, 1);
    for (const e of A.E) {
      const n = e.nr; if (wz[n] < .72 || S.ukryte(n)) continue; const prio = S.priorytet(n); if (prio < 0) continue;
      const kl = e.id + '|' + e.str; let w = R.get(kl); if (!w) R.set(kl, w = { kl, id: e.id, str: e.str, p: e.p, dl: 0, prio, pkt: [], st: 0 }); if (prio > w.prio) w.prio = prio;
      const ile = ogr(Math.round(e.dl * K.skala / 34), 2, 9); let pop = null;
      for (let i = 0; i <= ile; i++) { const f = .12 + .78 * i / ile, s = f * e.dl; punkt(e, s, q); K.rzut(q[0], q[1], q[2], o); const wid = o[0] > x0 && o[0] < x1 && o[1] > y0 && o[1] < y1 && o[2] > K.near;
        if (pop && (wid || pop.w)) w.dl += Math.hypot(o[0] - pop.x, o[1] - pop.y); pop = { x: o[0], y: o[1], w: wid }; if (wid) w.pkt.push({ n, s, f, x: o[0], y: o[1], h: S.zaslon(o, q[3]) || this.przykryte(o[0], o[1]) }); }
    }
    const L = [], calo = K.m < 2.2;
    for (const w of R.values()) {
      if (!w.pkt.length) continue; const l = this.m.get(w.kl); let nb = null, wid = 0;
      for (const p of w.pkt) { if (!p.h) wid++; let c = (p.h ? 26 : 0) + Math.abs(p.f - .52) * 26 - ogr(Math.abs(p.x - cx) * .02, 0, 12); if (l && l.a > .02 && l.n === p.n) c += Math.min(30, Math.abs(l.s - p.s) * K.skala * .10) - 16; const br = Math.min(p.x - x0, x1 - p.x, p.y - y0, y1 - p.y); if (br < 40) c += (40 - br) * .5; if (!nb || c < nb.c) nb = { c, p }; }
      w.k = nb.p; w.wid = wid / w.pkt.length; if (w.dl < 15 && w.prio < 400) continue;
      w.wart = w.prio + (glow && S.wyb == null ? glow * (S.A.glowne.get(w.id) || ((S.A.D[w.id] || {}).w || 0) * 9 - 24) : 0) + (S.okol && !S.wyb && !glow ? ((S.A.D[w.id] || {}).r === S.okol ? 15 : -14 - 34 * ogr((Math.hypot(w.k.x - cx, w.k.y - cy) / dok - .25) * 2.5, 0, 1)) : 0) + Math.min(34, w.dl * .085) + sro * (1 - Math.min(1, Math.hypot(w.k.x - cx, w.k.y - cy) / dok)) - (1 - w.wid) * 24 * (1 - .8 * glow) + (l && l.cel ? 15 : 0); if (w.prio < 400 && w.wid < .12) w.wart -= 30 * (1 - .8 * glow);
      L.push(w);
    }
    if (!obie) for (const w of L) if (w.str !== 'S' && w.prio < 400) { const d = R.get(w.id + '|' + (w.str === 'L' ? 'P' : 'L')); if (d && d.k && d.pkt.length && (d.wart > w.wart + (w.str === 'L' ? 26 : -14) || (calo && w.str === 'P'))) w.wart = -1; }
    return L.filter(w => w.wart > 0).sort((a, b) => b.wart - a.wart);
  }
  /** miejsca, w których płótno przykrywają elementy panelu (przyciski, karty) – podpisy je omijają */
  maska() {
    const t = performance.now(); if (this.mas && t - this.tm < 500) return; this.tm = t; const r = this.S.el.getBoundingClientRect(), k = this.W < 720 ? 17 : 30, nx = Math.ceil(this.W / k), ny = Math.ceil(this.H / k), M = new Uint8Array(nx * ny); let ile = 0;
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const e = document.elementFromPoint(r.left + Math.min(this.W - 1, (x + .5) * k), r.top + Math.min(this.H - 1, (y + .5) * k)); if (e && !this.S.el.contains(e) && !e.contains(this.S.el)) { M[y * nx + x] = 1; ile++; } } for (const e of (this.S.o.omijaj ? this.S.o.omijaj() : [])) { const q = e && e.getBoundingClientRect(); if (!q || !q.width || getComputedStyle(e).opacity < .3) continue; for (let y = Math.max(0, Math.floor((q.top - r.top - 4) / k)); y < ny && y * k < q.bottom - r.top + 4; y++) for (let x = Math.max(0, Math.floor((q.left - r.left - 4) / k)); x < nx && x * k < q.right - r.left + 4; x++) if (!M[y * nx + x]) { M[y * nx + x] = 1; ile++; } }       // tytuł i podpis źródła przepuszczają kliknięcia, ale napisy mają je omijać
    let sk = ile; for (let i = 0; i < M.length; i++) if (M[i]) sk = (sk * 31 + i) >>> 0; this.masSk = sk; this.mas = { k, nx, ny, M, ile };
  }
  /** podpis, którego kropka na naczyniu leży pod punktem – kropka należy do nazwy, nie do sąsiedniego naczynia */
  kropka(x, y, tol) { let nb = null; for (const l of this.lista) { const d = Math.hypot(l.x - x, l.y - y); if (d < tol && (!nb || d < nb.d)) nb = { d, id: l.id, str: l.str }; } return nb; }
  przykryte(x, y) { const m = this.mas; return !!(m && m.ile) && m.M[Math.floor(y / m.k) * m.nx + Math.floor(x / m.k)] === 1; }
  /** zajętość ekranu przez tętnice i ciało (sumy narastające) */
  siatka() {
    const { S, o } = this, { A, K, wz } = S, gw = this.gw = Math.ceil(this.W / KOM) + 1, gh = this.gh = Math.ceil(this.H / KOM) + 1, a = new Float32Array(gw * gh), D = S.G;
    for (const e of A.E) { const n = e.nr; if (wz[n] < .5 || S.ukryte(n)) continue; const g = S.przyg[n] > .5 ? .35 : 1.6, kr = Math.max(1, Math.floor(9 / (e.dl / e.n * K.skala + .01))); let px = 0, py = 0, ma = false; for (let i = 0; i < e.n; i += kr) { K.rzut(e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2], o); if (ma) { const d = Math.hypot(o[0] - px, o[1] - py), kk = Math.min(60, Math.ceil(d / 9)); for (let j = 1; j <= kk; j++) { const x = Math.floor((px + (o[0] - px) * j / kk) / KOM), y = Math.floor((py + (o[1] - py) * j / kk) / KOM); if (x >= 0 && y >= 0 && x < gw && y < gh) a[y * gw + x] = Math.max(a[y * gw + x], g); } } px = o[0]; py = o[1]; ma = true; } }
    const cia = D.jest && K.m < 2.4 ? .85 * ogr(2.4 - K.m, 0, 1) : 0; if (cia) for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (D.w_(x * KOM + 4, y * KOM + 4) < 1e8) a[y * gw + x] += cia;
    const m = this.mas; if (m && m.ile) for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) if (this.przykryte(x * KOM + KOM / 2, y * KOM + KOM / 2)) a[y * gw + x] += 9;
    const s = new Float32Array((gw + 1) * (gh + 1)); for (let y = 0; y < gh; y++) { let r = 0; for (let x = 0; x < gw; x++) { r += a[y * gw + x]; s[(y + 1) * (gw + 1) + x + 1] = s[y * (gw + 1) + x + 1] + r; } } this.sat = s;
  }
  suma(x, y, w, h) { const g = this.gw + 1, a = ogr(Math.floor(x / KOM), 0, this.gw), b = ogr(Math.ceil((x + w) / KOM), 0, this.gw), c = ogr(Math.floor(y / KOM), 0, this.gh), d = ogr(Math.ceil((y + h) / KOM), 0, this.gh), s = this.sat; return s[d * g + b] - s[c * g + b] - s[d * g + a] + s[c * g + a]; }
  uloz() { for (const _ of this.kroki()) { /* do końca */ } }
  /** układanie w kawałkach (generator), żeby w ruchu nie zatrzymywać klatki */
  kroki() { return this.tryb === 'numerki' ? this.krokiBlisko() : this.krokiKolumn(); }
  nowy(w) { let l = this.m.get(w.kl); if (!l) { const e = document.createElement('div'); e.className = 'a3d-n'; e.dataset.id = w.id; e.dataset.str = w.str; this.el.append(e); l = { kl: null, klucz: w.kl, id: w.id, str: w.str, e, a: 0, cel: 0, ox: 0, oy: 0, cx: 0, cy: 0, st: 0, w: 0, h: 0, tekst: null }; this.m.set(w.kl, l); } w.l = l; l.p = w.p; l.akt = w.prio >= 1000; l.rodz = w.prio >= 380 && w.prio < 400; return l; }
  /** wolny pas (góra, dół) dla kolumny leżącej między x0 a x1: bez miejsc zajętych przez przyciski i karty panelu */
  pas(x0, x1, y0, y1) {
    const m = this.mas; if (!m || !m.ile) return [y0, y1]; const a = Math.max(0, Math.floor(x0 / m.k)), b = Math.min(m.nx - 1, Math.floor(x1 / m.k)); let nb = null, od = y0; const zam = y => { if (!nb || y - od > nb[1] - nb[0]) nb = [od, y]; };
    for (let j = Math.floor(y0 / m.k); j < m.ny && j * m.k < y1; j++) { let z = false; for (let i = a; i <= b && !z; i++) z = m.M[j * m.nx + i] === 1; if (z) { if (j * m.k > od) zam(j * m.k); od = (j + 1) * m.k; } } if (y1 > od) zam(y1); return nb || [y0, y1];
  }
  /** nazwy w dwóch kolumnach: wybór (ważne pierwsze, po równo na obie strony) → szerokość kolumn → rozsunięcie w pionie → rozplątanie odnośników */
  *krokiKolumn() {
    const { S } = this, K = S.K, m = K.marC, W = this.W, tel = W < 720, X0 = m.lewy + (tel ? 5 : 12), X1 = W - m.prawy - (tel ? 5 : 12), Y0 = m.gora + (tel ? 6 : 12), Y1 = this.H - m.dol - (tel ? 6 : 12), [cx] = K.srodekEkranu(), rz = tel ? 27 : 31, jest = !(S.rozkl && S.rozkl.cel) && !S.wejscie && (this.tryb || S.wyb);
    const L = jest ? this.kandydaci(true) : [], uz = new Set(); yield; const maks = ogr(Math.floor((Y1 - Y0) / (rz * (tel ? 1.55 : 1.4))), 3, tel ? 8 : S.wyb ? 14 : 12) , B = { 1: [], [-1]: [] }, R = this.R, ids = new Set(), W_ = [], pasy = {}, bok = K.m > 1.9 && !S.wyb, [, cy] = K.srodekEkranu(); let obce = 0; for (const st of [1, -1]) { const k = this.kx && this.kx[st]; pasy[st] = k == null ? [Y0, Y1] : this.pas(st > 0 ? k : k - 96, st > 0 ? k + 96 : k, Y0, Y1); }
    for (const w of L) {
      if (!this.tryb && w.prio < 1000) break;       // bez napisów: podpisana tylko wybrana
      const wazny = w.prio >= 400; if (ids.has(w.id) || (S.okol && !wazny && ((S.A.D[w.id] || {}).r !== S.okol) && ++obce > 2)) continue; if (!wazny && ( (B[1].length >= maks && B[-1].length >= maks))) continue; let nb = null; const dr = w.prio < 1000 && w.str !== 'S' ? R.get(w.id + '|' + (w.str === 'L' ? 'P' : 'L')) : null, byl = q => { const l = this.m.get(q.kl); return l && l.cel ? l : null; }, jakis = byl(w) || (dr && byl(dr));
      for (const q of dr && dr.pkt.length && dr.wart > 0 ? [w, dr] : [w]) for (const st of [1, -1]) {
        const T = B[st]; if (T.length >= maks + (wazny ? 3 : 0)) continue; const l = byl(q), c0 = (jakis && !l ? 16 : 0) + (l && l.st === st ? -17 : l ? 8 : 0) + Math.max(0, T.length - B[-st].length) * 5.5 + (w.wart - q.wart) * .3;
        for (const p of q.pkt) { const zl = (cx - p.x) * st; let c = c0 + (p.h ? 24 : 0) + Math.abs(p.f - .5) * 20 + (K.m > 1.45 && !S.wyb ? Math.abs(p.x - cx) / (X1 - X0) * 40 : 0) + (zl > 0 ? 6 + zl * .2 : 0); if (l && l.st === st && l.n === p.n) c += Math.min(26, Math.abs(l.s - p.s) * K.skala * .09) - 9; for (const t of T) { const d = Math.abs(t.p.y - p.y); if (d < rz) c += 11 * (1 - d / rz) + (Math.hypot(t.p.x - p.x, d) < 13 ? 9 : 0); } const br = Math.min(p.y - Y0, Y1 - p.y, p.x - X0, X1 - p.x); if (br < 34) c += (34 - br) * .6; if (bok) c += Math.max(0, Math.hypot((p.x - cx) / (X1 - X0) * 2, (p.y - cy) / (Y1 - Y0) * 2) - .5) * 420;       // przy przybliżeniu podpisujemy to, na co patrzymy, nie brzegi kadru
          { const [g, d] = pasy[st]; c += Math.max(0, g + 10 - p.y, p.y - d + 10) * .22; } if (!nb || c < nb.c) nb = { c, q, p, st }; }
      }
      if (!nb || (!wazny && nb.c > 54 + w.wart * .5)) continue; ids.add(w.id); const x = { w: nb.q, p: nb.p, st: nb.st, prio: w.prio, wart: w.wart }; nb.q.prio = Math.max(nb.q.prio, w.prio); B[nb.st].push(x); W_.push(x);
    }
    yield; for (const x of W_) { x.l = this.nowy(x.w); x.l.stN = x.st; this.tresc(x.l, x.st); } this.mierz(W_.map(x => x.l).filter(l => !l.w)); yield;
    // kolumny stoją tuż za tym, co podpisujemy; gdy brak miejsca – przy brzegu wolnej części ekranu
    let b0 = 1e9, b1 = -1e9; for (const x of W_) for (const p of x.w.pkt) { if (p.x < b0) b0 = p.x; if (p.x > b1) b1 = p.x; }
    if (K.m < 1.9) { const a = K.az * Math.PI / 180, o = K.rzut(0, -92, K.cel[2], this.o), h = (Math.abs(Math.cos(a)) * 318 + Math.abs(Math.sin(a)) * 130) * K.skala; b0 = Math.min(b0, o[0] - h); b1 = Math.max(b1, o[0] + h); }       // na całej postaci kolumny stoją za obrysem rąk
    const od = tel ? 8 : K.m < 1.9 ? 20 : 38, KX = this.kx || (this.kx = {}), zost = W_.length > 0;
    for (const st of [1, -1]) { const T = B[st]; if (!T.length) continue; const wm = Math.max(...T.map(x => x.l.w)); let k = st > 0 ? Math.min(X1 - wm, Math.max(b1 + od, cx + 30)) : Math.max(X0 + wm, Math.min(b0 - od, cx - 30)); const s = KX[st]; if (s != null && Math.abs(s - k) < 20 && (st > 0 ? s + wm <= X1 : s - wm >= X0)) k = s; KX[st] = k; }
    const uloz = st => { const T = B[st]; if (!T.length) return; const k = KX[st], wm = Math.max(...T.map(x => x.l.w)), [g, d] = this.pas(st > 0 ? k : k - wm, st > 0 ? k + wm : k, Y0, Y1); let sum = T.reduce((a, x) => a + x.l.h + 5, -5); while (sum > d - g && T.length > 1) { let n = -1; T.forEach((x, i) => { if (x.prio < 1000 && (n < 0 || x.wart < T[n].wart)) n = i; }); if (n < 0) break; sum -= T[n].l.h + 5; T[n].won = true; T.splice(n, 1); } if (!T.length) return;
      rozsun(T, g, d); for (let r = 0; r < 40; r++) { let z = false; for (let i = 0; i < T.length - 1 && !z; i++) for (let j = i + 1; j < T.length && !z; j++) { const a = T[i], b = T[j]; if (przec(a.p.x, a.p.y, k - st * 12, a.y, b.p.x, b.p.y, k - st * 12, b.y)) { T[i] = b; T[j] = a; z = true; } } if (!z) break; rozsun(T, g, d); } };
    for (const st of [1, -1]) B[st].sort((a, b) => a.p.y - b.p.y); if (zost) { uloz(1); uloz(-1); }
    // odnośniki z obu stron nie powinny się mijać: jeśli się przecinają, zamieniamy strony
    for (let r = 0; r < 6; r++) { let z = null; for (const a of B[1]) for (const b of B[-1]) if (!z && przec(a.p.x, a.p.y, KX[1] - 12, a.y, b.p.x, b.p.y, KX[-1] + 12, b.y)) z = [a, b]; if (!z) break; const [a, b] = z; B[1][B[1].indexOf(a)] = b; B[-1][B[-1].indexOf(b)] = a; a.st = -1; b.st = 1; for (const x of z) { x.l.stN = x.st; this.tresc(x.l, x.st); } for (const st of [1, -1]) { B[st].sort((a, b) => a.p.y - b.p.y); const wm = Math.max(...B[st].map(x => x.l.w)); KX[st] = st > 0 ? Math.min(X1 - wm, KX[st]) : Math.max(X0 + wm, KX[st]); uloz(st); } }
    yield;
    for (const st of [1, -1]) for (const x of B[st]) { const l = x.l, k = x.p, nx = KX[st], ny = x.y; uz.add(l); l.kolumna = true; const D = S.G; if (D.jest && !K.wRuchu()) l.tlo = [.12, .5, .88].some(f => D.w_(st > 0 ? nx + l.w * f : nx - l.w * f, ny) < 1e8);
      if ((l.st !== st || l.n !== k.n) && l.a > .05 && !K.bezRuchu) { l.cel = 0; l.zmien = { st, nx, ny, n: k.n, s: k.s }; continue; } if (l.a < .05) { l.ox = nx; l.oy = ny; l.s = k.s; } l.zmien = null; l.st = st; l.cx = nx; l.cy = ny; l.n = k.n; l.sc = k.s; l.cel = 1; this.tresc(l); }
    for (const l of this.m.values()) if (!uz.has(l)) { l.cel = 0; l.zmien = null; }
    const z = [...uz].map(l => l.klucz).sort().join(); if (z !== this.zestaw) { this.zestaw = z; S.zmianaListy(); }
  }
  /** numerki: przy samym naczyniu */
  *krokiBlisko() {
    const { S } = this, K = S.K, m = K.marC, X0 = m.lewy + 8, X1 = this.W - m.prawy - 8, Y0 = m.gora + 8, Y1 = this.H - m.dol - 8, [cx] = K.srodekEkranu(), pole = Math.max(1, (X1 - X0) * (Y1 - Y0)), maks = this.tryb ? (this.tryb === 'numerki' ? Math.round(ogr(pole / 15000, 12, 60)) : Math.round(ogr(pole / 50000, 7, 24))) : 0;
    const dkr = .09 + .10 * ogr((K.m - 1.2) / 1.4, 0, 1), L = !(S.rozkl && S.rozkl.cel) && !S.wejscie && (this.tryb || S.wyb) ? this.kandydaci() : [], uz = new Set(), pud = [], dod = []; yield; this.siatka(); yield;
    for (const w of L) { const l = this.nowy(w); l.kolumna = false; if (dod.length < maks * 2.4 || w.prio >= 400) { dod.push(w); this.tresc(l); } }
    this.mierz(dod.map(w => w.l).filter(l => !l.w));
    let ile = 0, nr_ = 0; yield;
    for (const w of dod) {
      if (++nr_ % 5 === 0) yield;
      if (ile >= maks && w.prio < 400) break; const l = w.l, k = w.k, st0 = Math.abs(k.x - cx) < 34 && l.st ? l.st : k.x >= cx ? 1 : -1, bw = l.w + 4, bh = l.h; let nb = null; const bliz = this.tryb === 'numerki' || l.e.classList.contains('zak');
      for (const st of [st0, -st0]) for (let ix = 0; ix < DX.length + pud.length; ix++) {
        let dx; if (ix < DX.length) dx = bliz ? DX[ix] * .55 : DX[ix]; else { const p = pud[ix - DX.length]; if (p.st !== st) continue; dx = st > 0 ? p.x - k.x : k.x - (p.x + p.w); if (dx < 16 || dx > 330) continue; }
        const kx = dx * dkr + (st === st0 ? 0 : w.str === 'S' ? 14 : 70), x = st > 0 ? k.x + dx : k.x - dx - bw; if (x < X0 || x + bw > X1) continue;
        for (const [dy0, ky] of DY) { if (nb && kx + ky - 26 >= nb.c) break; const dy = bliz ? dy0 * .8 : dy0, y = k.y + dy - bh / 2; if (y < Y0 || y + bh > Y1) continue;
          let zl = false; for (const p of pud) if (x < p.x + p.w + 7 && x + bw + 7 > p.x && y < p.y + p.h + 2 && y + bh + 2 > p.y) { zl = true; break; } if (zl) continue;
          let c = kx + ky + this.suma(x - 2, y - 1, bw + 4, bh + 2) * (KOM * KOM * 34 / (bw * bh + 400)); if (nb && c - 26 >= nb.c) continue;
          const lx = st > 0 ? x : x + bw; for (const p of pud) { if (przec(k.x, k.y, lx, y + bh / 2, p.kx, p.ky, p.lx, p.ly)) c += 24; if (p.kx > x - 5 && p.kx < x + bw + 5 && p.ky > y - 3 && p.ky < y + bh + 3) c += 14; if (p.st === st && Math.abs((st > 0 ? x : x + bw) - (st > 0 ? p.x : p.x + p.w)) < 2) c -= 5; }
          if (l.cel && l.st === st) c -= Math.max(0, 13 - Math.hypot(st * dx - l.cx, dy - l.cy) * .5);
          if (!nb || c < nb.c) nb = { c, st, dx, dy, x, y, lx }; }
      }
      const prog = w.prio >= 400 ? 1e9 : 17 + w.wart * .42; if (!nb || nb.c > prog) continue; ile++;
      pud.push({ x: nb.x, y: nb.y, w: bw, h: bh, st: nb.st, kx: k.x, ky: k.y, lx: nb.lx, ly: nb.y + bh / 2 }); uz.add(l);
      const nx = nb.st * nb.dx, ny = nb.dy; if (l.st !== nb.st && l.a > .05 && !S.K.bezRuchu) { l.cel = 0; l.zmien = { st: nb.st, nx, ny, n: k.n, s: k.s }; continue; }     // zmiana strony: najpierw zgaś, potem pokaż po drugiej
      if (l.a < .05) { l.ox = nx; l.oy = ny; l.n = k.n; l.s = k.s; } l.zmien = null; l.st = nb.st; l.cx = nx; l.cy = ny; if (l.n !== k.n) { if (l.a > .05) { l.cel = 0; l.zmien = { st: nb.st, nx, ny, n: k.n, s: k.s }; continue; } l.n = k.n; l.s = k.s; } l.sc = k.s; l.cel = 1; l.wid = w.wid; this.tresc(l);
    }
    for (const l of this.m.values()) if (!uz.has(l)) { l.cel = 0; l.zmien = null; }
    const z = [...uz].map(l => l.klucz).sort().join(); if (z !== this.zestaw) { this.zestaw = z; S.zmianaListy(); }
  }
  /** co klatkę; zwraca true, gdy coś się jeszcze zmienia */
  klatka(dt, ruch) {
    const { S, o, q, c, d } = this, K = S.K, E = S.A.E, M = S.mot; let zyje = false; this.t += dt; if (this.t > (ruch ? this.co || 130 : 20) && (ruch || this.trzeba) && (!this.gen || !ruch)) { this.t = 0; this.trzeba = ruch; if (!ruch) this.maska(); this.gen = this.kroki(); this.cz = 0; }
    if (this.gen) { const t0 = performance.now(); let k; do k = this.gen.next(); while (!k.done && (!ruch || performance.now() - t0 < 2.5)); this.cz += performance.now() - t0; if (k.done) { this.gen = null; this.co = ogr(14 * this.cz, 130, 480); } else zyje = true; }       // w ruchu po ok. 2,5 ms na klatkę, na wolnym procesorze rzadziej
    c.setTransform(d, 0, 0, d, 0, 0); if (!this.pusto) c.clearRect(0, 0, this.W, this.H); this.pusto = true; const kr = K.bezRuchu ? 1 : 1 - Math.exp(-dt / 85), ka = K.bezRuchu ? 1 : 1 - Math.exp(-dt / 80); this.lista.length = 0; c.lineCap = 'round';
    for (const l of this.m.values()) {
      const da = l.cel - l.a; if (Math.abs(da) > .01) { l.a += da * ka; zyje = true; } else l.a = l.cel;
      if (l.a < .012 && !l.cel) { l.a = 0; if (l.zmien) { const z = l.zmien; l.zmien = null; Object.assign(l, { st: z.st, ox: z.nx, oy: z.ny, cx: z.nx, cy: z.ny, n: z.n, s: z.s, sc: z.s, cel: 1 }); this.tresc(l); if (!l.w) this.mierz([l]); zyje = true; } else { if (l.wid_) { l.e.classList.remove('w'); l.e.style.opacity = 0; l.wid_ = false; } continue; } }
      if (l.n == null) continue; const e = E[l.n]; if (l.sc != null && Math.abs(l.sc - l.s) > .05) { l.s += (l.sc - l.s) * kr; zyje = true; } if (Math.abs(l.cx - l.ox) + Math.abs(l.cy - l.oy) > .3) { l.ox += (l.cx - l.ox) * kr; l.oy += (l.cy - l.oy) * kr; zyje = true; } else { l.ox = l.cx; l.oy = l.cy; }
      punkt(e, l.s, q); K.rzut(q[0], q[1], q[2], o); const bx = l.kolumna ? 0 : o[0], by = l.kolumna ? 0 : o[1]; let x = l.st > 0 ? bx + l.ox : bx + l.ox - l.w, y = by + l.oy - l.h / 2; if (!ruch && !zyje) { x = Math.round(x); y = Math.round(y); }
      if (!l.wid_) { l.e.classList.add('w'); l.wid_ = true; } l.e.style.opacity = l.a.toFixed(3); l.e.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      const lx = l.st > 0 ? x + (l.akt || l.tlo ? 0 : 3) : x + l.w - (l.akt || l.tlo ? 0 : 3), ly = y + l.h / 2, sx = lx - l.st * Math.min(l.kolumna ? 14 : 9, Math.abs(lx - o[0]) * .3); this.pusto = false; c.globalAlpha = l.a;
      c.beginPath(); c.moveTo(o[0], o[1]); c.lineTo(sx, ly); c.lineTo(lx, ly); c.strokeStyle = M.wlosT; c.lineWidth = 3; c.stroke(); c.strokeStyle = l.akt ? M.zloto : M.wlos; c.lineWidth = l.akt ? 1.5 : 1; c.stroke();
      c.beginPath(); c.arc(o[0], o[1], l.akt ? 3.4 : 2.3, 0, 7); c.fillStyle = l.akt ? M.zloto : M.kropka; c.strokeStyle = M.wlosT; c.lineWidth = 1.5; c.stroke(); c.fill();
      if (l.cel) this.lista.push({ id: l.id, str: l.str, x: Math.round(o[0]), y: Math.round(o[1]), nr: this.tryb === 'numerki' ? S.numer(l.id, l.str) : undefined });
    }
    c.globalAlpha = 1; return zyje || this.trzeba;
  }
  zwolnij() { this.el.remove(); this.pl.remove(); }
}
const czyste = k => k.replace(/ (pr|rodz|tlo)(?= |$)/g, '');
/** rozsunięcie podpisów kolumny w pionie: jak najbliżej swoich miejsc, w podanej kolejności, bez nakładania (regresja izotoniczna) */
function rozsun(T, g, d) {
  const n = T.length, c = [0], O = 5; for (let i = 1; i < n; i++) c[i] = c[i - 1] + (T[i - 1].l.h + T[i].l.h) / 2 + O; const B = [];
  for (let i = 0; i < n; i++) { let b = { s: T[i].p.y - c[i], n: 1 }; while (B.length && B[B.length - 1].s / B[B.length - 1].n > b.s / b.n) { const a = B.pop(); b = { s: a.s + b.s, n: a.n + b.n }; } B.push(b); }
  const lo = g + T[0].l.h / 2, hi = d - T[n - 1].l.h / 2 - c[n - 1]; let i = 0; for (const b of B) for (let k = 0; k < b.n; k++, i++) T[i].y = ogr(b.s / b.n, lo, Math.max(lo, hi)) + c[i];
}
/** „t. ramienna” – skrót nie zostaje sam w wierszu */
export const twarde = t => String(t).replace(/(^|\s)(tt?|gg?|mm?|nn?|r|a|aa|rr)\. /g, '$1$2.\u00a0');
function przec(ax, ay, bx, by, cx, cy, dx, dy) { const o = (px, py, qx, qy, rx, ry) => (qx - px) * (ry - py) - (qy - py) * (rx - px); return o(ax, ay, bx, by, cx, cy) * o(ax, ay, bx, by, dx, dy) < 0 && o(cx, cy, dx, dy, ax, ay) * o(cx, cy, dx, dy, bx, by) < 0; }
