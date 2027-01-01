// Wybór: trafianie palcem (także w bardzo cienkie nerwy), droga od korzeni do końca, unerwiane mięśnie i pola skóry, impuls, kadrowanie.
import { ogr, SRODEK } from './kamera.js';
import { os, suma } from './rury.js';
import { odbijPunkt } from './dane.js';

const KOLEJ = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5', 'Co'];
/** 'C5–C7, Th1' → zbiór numerów odcinków rdzenia */
export function odcinki(t) { if (!t) return null; const W = new Set(); for (const cz of t.split(/[,;]\s*/)) { const [a, b] = cz.trim().split(/[–-]/), i = KOLEJ.indexOf(a), j = KOLEJ.indexOf(b || a); if (i >= 0) for (let k = i; k <= Math.max(i, j); k++) W.add(k); } return W.size ? W : null; }
const zawarte = (a, b) => { if (!a || !b) return true; for (const x of a) if (!b.has(x)) return false; return true; };                    // pętla splotu należy do drogi nerwu tylko wtedy, gdy łączy jego własne korzenie
const wspolne = (a, b) => { if (!a || !b) return true; for (const x of a) if (b.has(x)) return true; return false; };

const NIC = [];
const BLISKO = .32, DO_TYLU = 2.5;                                              // kadr po wyborze: ile krótszego boku wolnego pola ma zająć drobna struktura i ile razy najwyżej kamera podchodzi względem kadru okolicy
export const Wybor = {
  /** nerw pod punktem ekranu: {e, d (px od brzegu rury), s (mm od początku), p (punkt)} albo null */
  traf(x, y, prom = 22) {
    const K = this.K, E = this.D.E, o = [0, 0, 0], q = [0, 0, 0]; let nb = null, nw = 1e9;
    for (const e of E) {
      if (!e || this.wz[e.nr] < .35) continue; if (!K.wKadrze(e.b, prom / K.skala)) continue; const r = os(e), P = r.P, dl = r.dl * this.wz[e.nr]; let naj = 1e9, sN = 0, gl = 0, rN = 0; K.rzut(P[0], P[1], P[2], o);
      for (let i = 1; i < r.n && r.s[i - 1] <= dl; i++) { K.rzut(P[3 * i], P[3 * i + 1], P[3 * i + 2], q); const dx = q[0] - o[0], dy = q[1] - o[1], l = dx * dx + dy * dy || 1e-6, t = ogr(((x - o[0]) * dx + (y - o[1]) * dy) / l, 0, 1), d = Math.hypot(o[0] + dx * t - x, o[1] + dy * t - y); if (d < naj) { naj = d; sN = r.s[i - 1] + (r.s[i] - r.s[i - 1]) * t; gl = o[2] + (q[2] - o[2]) * t; rN = r.r[i - 1]; } o[0] = q[0]; o[1] = q[1]; o[2] = q[2]; }
      const px = K.f / Math.max(1, gl), d = Math.max(0, naj - rN * px); if (d > prom) continue; const g = this.glebia.w(x, y), zas = g < gl - 4;                          // schowany za kością: wolno trafić, ale widoczne mają pierwszeństwo
      const w = d + (zas ? 9 : 0) + (gl - K.D) * .012 + ((this.wyb ? !this.rola[e.nr] : this.prz[e.nr] > .5) ? 7 : 0) + (e.poziom - 1) * 1.1 - (this.rola[e.nr] ? 2 : 0); if (w < nw) { nw = w; nb = { e, d, s: sN, gl, zas }; }
    }
    if (nb) nb.p = K.zEkranu(x, y, nb.gl); return nb;
  },
  nacisk(p) { const t = this.traf(p[0], p[1], 24); this.najazdNa(t ? t.e : null); clearTimeout(this.tNac); this.tNac = setTimeout(() => this.najazdNa(null), 650); },
  najazd(p, e) { if (!p) { this.najazdNa(null); return; } const n = e.target.closest && e.target.closest('[data-napis]'); const t = n ? null : this.traf(p[0], p[1], 9); this.najazdNa(n ? { S: this.D.st.get(n.dataset.napis), str: n.dataset.str } : t ? t.e : null); this.el.classList.toggle('an-nad', !!(t || n)); },
  najazdNa(e) { const k = e && e.S ? e.S.klucz + '|' + e.str : ''; if (k === this.najK) return; this.najK = k; this.najC.fill(0); if (e && e.S) for (const n of [...(e.S.nry[e.str] || []), ...e.S.nry.S]) this.najC[n] = 1; this.na.najazd && this.na.najazd(e && e.S ? e.S : null, e && e.str); this.zadanie(); },
  klik(p, typ, dwa, cel) {
    const n = cel && cel.closest && cel.closest('[data-napis]'); if (dwa && !n && this.pusteTlo(p)) { this.przywrocUjecie(); return; }               // dwa stuknięcia w tło: z powrotem ujęcie bieżącego widoku
    if (dwa) { const w = this.punktPod(p[0], p[1]); this.K.lec({ cel: [0, 1, 2].map(i => this.K.cel[i] + (w[i] - this.K.cel[i]) * .75), skala: Math.min(this.K.skala * 2.1, Math.exp(this.K.granice()[1])) }, 460); return; }
    if (n && n.dataset.dokad != null) { const e = [...this.napisy.M.values()].find(q => q.el === n), d = e && e.dokad; if (Array.isArray(d)) this.lec(d[0], d[1]); else if (d) this.lec(d); else this.wybierz(n.dataset.napis, { skad: 'spis' }); return; }
    if (n) { this.wybierz(n.dataset.napis, { str: n.dataset.str, skad: 'napis' }); return; } if (this.mapaS > .5 && !this.wyb) { const q = this.polePod(p[0], p[1]); if (q) { this.wybierz(q, { str: 'L', skad: 'model' }); return; } } const t = this.traf(p[0], p[1], typ === 'touch' ? (this.urz === 'telefon' ? 26 : 20) : 11);
    // dotknięcie samego mózgowia na postaci wchodzi w jego okolicę (okolice.json, pole warstwy); nerw ma pierwszeństwo tylko wtedy, gdy palec jest naprawdę na nim
    const wejscia = !this.sk && !this.wyb && this.tryb === 'uklad' && (this.D.spis.okolice['o-cala-postac'] || {}).warstwy; if (wejscia && (!t || t.d > 8)) { const c = this.trafBryle(p[0], p[1]), dz = c && !c.wl && wejscia[c.war]; if (dz) { this.lec(dz); return; } }
    if (t) { this.wybierz(t.e.S.klucz, { str: t.e.str, skad: 'model', p: t.p }); return; }
    const b = this.malePole(p, this.trafBryle(p[0], p[1]), typ); if (b && this.brylaStruktura(b)) { const N = this.nazwyBryly(b); if (N.length > 1 && this.sk && (this.widokTeraz() || {}).cykl) { const i = N.findIndex(S => this.wyb && S.klucz === this.wyb.klucz); this.wybierz(N[(i + 1) % N.length].klucz, { str: b.str === 'S' ? undefined : b.str, skad: 'model' }); return; }                    // pas skóry wspólny dla kilku narządów (pola Heada): kolejne dotknięcia przechodzą po nich
      const nap = N.find(S => [...this.napisy.M.values()].some(e => e.cel && e.S.klucz === S.klucz)), k = nap && !(this.wyb && this.wyb.klucz === nap.klucz) ? nap.klucz : this.brylaStruktura(b); this.wybierz(k, { str: b.str === 'S' ? undefined : b.str, skad: 'model' }); return; }
    if (this.wyb && !this.traf(p[0], p[1], 40)) this.wybierz(null, { skad: 'tlo' }); else if (this.na.bryla) this.na.bryla(b ? { id: b.id, n: b.n, la: b.la, str: b.str } : null, p);
  },
  lupa(p, wyb) { if (!p) { const l = this.lupE; this.lupE = null; this.najazdNa(null); this.na.lupa && this.na.lupa(null); if (wyb && l) this.wybierz(l.S.klucz, { str: l.str, skad: 'lupa' }); return true; } const t = this.traf(p[0], p[1], 40); this.lupE = t ? t.e : null; this.najazdNa(this.lupE); this.na.lupa && this.na.lupa({ x: p[0], y: p[1], S: t && t.e.S, str: t && t.e.str }); return true; },
  /** pod palcem nic nie ma: ani nerwu, ani pełnej bryły, a na całej postaci także skóry (w okolicy blade otoczenie to już tło) */
  pusteTlo(p) { return !this.traf(p[0], p[1], 24) && !this.trafBryle(p[0], p[1], !this.sk); },
  przywrocUjecie() { this.lec(this.sk ? this.okol : 'calosc'); },
  /** mapa skóry: pole, które na ekranie jest mniejsze niż opuszka palca (S4, S5), łapie dotyk także tuż obok siebie; b – bryła dokładnie pod palcem */
  malePole(p, b, typ) {
    if (typ !== 'touch' || !b || b.mat !== 'pole') return b; const K = this.K, q = [], prom = B => K.skala * Math.max(B.b[3], ...((this.D.st.get(this.brylaStruktura(B)) || {}).bryly || []).map(i => { const C = this.bl.get(i + '|' + B.str) || this.bl.get(i + '|S'); return C ? C.b[3] : 0; })), male = B => B.mat === 'pole' && B.kp > .5 && B.b[3] * K.skala < 24 && prom(B) < 24;                    // liczy się cała struktura, a nie jej drobny tylny skrawek
    if (![...this.bl.values()].some(B => male(B) && (K.rzut(...B.b.slice(0, 3), q), Math.hypot(q[0] - p[0], q[1] - p[1]) < 24 + 13))) return b;
    const m = male(b), r0 = prom(b); for (const r of m ? [6] : [6, 12]) for (let i = 0; i < 8; i++) { const c = this.trafBryle(p[0] + r * Math.cos(i * Math.PI / 4), p[1] + r * Math.sin(i * Math.PI / 4)); if (c && c !== b && male(c) && (!m || prom(c) < .6 * r0)) return c; } return b;                    // samo drobne pole ustępuje tylko dużo drobniejszemu sąsiadowi (S4 – S5)
  },
  /** bryła pod punktem ekranu (promień przez kule i trójkąty najbliższych brył widocznych w pełni) */
  trafBryle(x, y, zeSkora) {
    const K = this.K, a = K.P, b = K.zEkranu(x, y, 1000), d = b.map((v, i) => v - a[i]), l = Math.hypot(...d); for (let i = 0; i < 3; i++) d[i] /= l; let nb = null, nt = 1e9; const L = []; for (const B of this.bl.values()) { if (B.war === 'skora' ? !zeSkora : B.kp < .5 && B.kd < .35) continue; const o = this.lodDla(B); if (!o) continue; const c = this.kulaBryly(o, B), h = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], t = h[0] * d[0] + h[1] * d[1] + h[2] * d[2], r2 = h[0] ** 2 + h[1] ** 2 + h[2] ** 2 - t * t; if (r2 < c[3] ** 2) L.push([t - c[3], o, B]); }
    L.sort((p, q) => p[0] - q[0]); for (const [t0, o, B] of L) { if (t0 > nt) break; const P = o.pak.poz, I = o.pak.idx, o3 = B.o3; for (let i = o.t[0]; i < o.t[0] + o.t[1]; i += 3) { const u = 3 * I[i], v = 3 * I[i + 1], w = 3 * I[i + 2], e1x = P[v] - P[u], e1y = P[v + 1] - P[u + 1], e1z = P[v + 2] - P[u + 2], e2x = P[w] - P[u], e2y = P[w + 1] - P[u + 1], e2z = P[w + 2] - P[u + 2], px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x, det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-9) continue; const f = 1 / det, sx = a[0] - o3[0] - P[u], sy = a[1] - o3[1] - P[u + 1], sz = a[2] - o3[2] - P[u + 2], uu = f * (sx * px + sy * py + sz * pz); if (uu < 0 || uu > 1) continue; const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x, vv = f * (d[0] * qx + d[1] * qy + d[2] * qz); if (vv < 0 || uu + vv > 1) continue; const t = f * (e2x * qx + e2y * qy + e2z * qz); if (t > 1 && t < nt) { const h = [a[0] + d[0] * t, a[1] + d[1] * t, a[2] + d[2] * t]; if (this.tnie && !B.wid && !B.cale) { const T = this.prze.uni.uTnij; if (T[0] * h[0] + T[1] * h[1] + T[2] * h[2] + T[3] > 0) continue; } nt = t; nb = B; nb.pkt = h; } } }
    return nb;
  },
  brylaStruktura(B) { const z = this.wMies(); if (z && z.naN.has(B.id)) return z.naN.get(B.id); const N = this.nazwyBryly(B), S = (this.sk && N.find(S => this.sk.has(S.klucz))) || N[0]; return S && !S.grupa ? S.klucz : null; },
  /** bryły struktury, które liczą się w tej okolicy zmysłów (albo dowolnej z polem moje=1): gdy ma tu własny kształt (skóra przy uchu i klocek skóry na dłoni), obrazy z innych okolic nie biorą udziału w zaznaczeniu ani w kadrze; moje=2: tak samo ta część własnego kształtu, którą bieżący widok chowa (odcinek opony pokazany na innej planszy) */
  brylyTu(S) {
    if (this.naPreparacie(S)) { const Z = this.okolicaTeraz().zostan; return S.bryly.filter(b => this.plyty.has(b) || Z.includes(b)); }
    const z = this.wMies(), mj = this.sk && (this.widokTeraz() || {}).miejsca, ob = mj && typeof mj === 'object' ? Object.keys(mj).filter(m => mj[m].includes(S.id)).flatMap(m => ((this.D.st.get(m) || {}).bryly || []).filter(b => (this.cechy[b] || {}).tw && this.wSwoim(b))) : [], L = [...(S.bryly || []).filter(b => this.wSwoim(b)), ...((z && z.nM.get(S.klucz || S.id)) || []), ...ob], q = this.sk && this.okolicaTeraz(); if (!q || (q.tryb !== 'zmysly' && !q.moje && !q.podstawa) || L.length < 2 || !this.gdzieBryla) return L; const k = '-' + this.okol.slice(2), moje = L.filter(b => !this.plyty.has(b) && (this.gdzieBryla.get(b) || []).some(p => p.startsWith('bryly-') && p.endsWith(k)));
    // okolice mózgowia: świeci ten obraz struktury, który właśnie widać, a nie kawałki przygotowane dla innych widoków i okolic
    if (q.podstawa && !q.moje && q.tryb !== 'zmysly') { const B = b => this.bl.get(b + '|L') || this.bl.get(b + '|S'), N = L.filter(b => !this.plyty.has(b)), W = N.filter(b => { const x = B(b); if (!x) return false; const t = this.tloWlasnej(x); return t != null ? t !== 'brak' : !x.baza; }), V = W.length ? W : moje.length ? moje.slice(0, 1) : N.filter(b => (B(b) || {}).baza); return V.length ? L.filter(b => this.plyty.has(b) || V.includes(b)) : L; }
    if (q.moje === 2) { const w = this.widokTeraz(), t = b => ((w && w.tlo) || {})[b] ?? (q.tlo || {})[b], V = moje.filter(b => t(b) !== 'brak'), P = L.filter(b => this.poleTu(b, w)); if (V.length || P.length) return L.filter(b => this.plyty.has(b) || V.includes(b)); } return moje.length ? L.filter(b => this.plyty.has(b) || moje.includes(b)) : L;
  },
  /** wszystkie nazwy bryły, od najwęższej: struktury (np. głowa jądra ogoniastego), potem nazwy zbiorcze (jądro ogoniaste, jądra podstawne) */
  nazwyBryly(B) {
    const z = this.wMies(); if (z && z.naN.has(B.id)) { const S = this.D.st.get(z.naN.get(B.id)) || this.D.grupy.get(z.naN.get(B.id)); return S ? [S] : NIC; }
    const m = this.D.brylaSt || (this.D.brylaSt = new Map()); if (m.ile !== this.D.st.size) { m.clear(); m.ile = this.D.st.size; const dod = (b, S) => { const L = m.get(b) || m.set(b, []).get(b); if (!L.includes(S)) L.push(S); }, ile = S => (S.bryly || []).filter(b => !this.plyty.has(b)).length || 1; for (const S of [...this.D.st.values()].sort((a, b) => ile(a) - ile(b))) if (S.bryly) for (const b of S.bryly) dod(b, S); for (const G of [...this.D.grupy.values()].sort((a, b) => a.czl.length - b.czl.length)) { for (const b of G.bryly || []) dod(b, G); for (const k of G.czl) for (const b of (this.D.st.get(k) || {}).bryly || []) dod(b, G); } }
    return m.get(B.id) || NIC;
  },
  /** punkt modelu pod palcem: nerw albo powierzchnia bryły, a w pustce – płaszczyzna środka kadru */
  punktPod(x, y) { const t = this.traf(x, y, 14); if (t) return t.p; const g = this.glebia.w(x, y); return this.K.zEkranu(x, y, isFinite(g) ? g : this.K.D); },
  /** oś obracania: wybrany nerw, jeśli jest w kadrze, a poza tym to, co leży pośrodku ekranu */
  osObrotu() { const K = this.K, [sx, sy] = K.srodekEkranu(); if (K.m < 1.35) return SRODEK.slice(); if (this.wyb && this.wyb.b && K.wKadrze(this.wyb.b)) { const o = K.rzut(...this.wyb.b.slice(0, 3), []); if (o[0] > 0 && o[0] < K.W && o[1] > 0 && o[1] < K.H) return this.wyb.b.slice(0, 3); } const g = this.glebia.w(sx, sy); return isFinite(g) ? K.zEkranu(sx, sy, g + 12 / Math.max(.3, K.m / 3)) : K.cel.slice(); },

  // ——— wybór ———
  /** struktury kryjące się pod kluczem (jedna, seria albo części nazwy zbiorczej): {L, G, klucz} albo null */
  znajdz(k) { const D = this.D, G = D.grupy.get(k); if (G) return { G, L: G.czl.map(x => D.st.get(x)).filter(Boolean), klucz: k }; if (D.st.has(k)) return { L: [D.st.get(k)], klucz: k }; if (k.includes('.')) { const [i, c] = [k.slice(0, k.indexOf('.')), k.slice(k.indexOf('.') + 1).toLowerCase()], S = [...D.st.values()].find(s => s.id === i && (String(s.cz) === c || String(s.ozn || '').toLowerCase().replace('–', '-') === c)); if (S) return { L: [S], klucz: S.klucz }; } const L = [...D.st.values()].filter(s => s.id === k); return L.length ? { L, klucz: L.length === 1 ? L[0].klucz : k } : null; },
  jest(k) { return !!this.znajdz(k); },
  /** to samo, ale z dociągniętą paczką nerwów, więc ze wszystkimi polami (włókna, mięśnie, strona Bochenka…) */
  async szczegoly(k) { const y = this.znajdz(k); if (!y) return null; await Promise.all([...new Set(y.L.filter(s => !s.jest && s.pak).map(s => s.pak))].map(p => this.wczytaj(p))); return y; },
  /** co podkreślić u wybranego nerwu: 'czucie' (pełne pole skóry, blade mięśnie), 'ruch' (odwrotnie), null – zwykle */
  pokazCo(co) { this.wybM = co === 'czucie' ? .14 : null; this.wypelnijPole(co === 'czucie' ? 1 : null); this.tloCele(); this.zadanie(); },
  /** klucz struktury (id albo id#numer), albo samo id serii (wszystkie numery), albo null */
  async wybierz(k, o = {}) {
    if (k && !this.D.st.has(k) && k.includes('.')) { const [i, c] = [k.slice(0, k.indexOf('.')), k.slice(k.indexOf('.') + 1).toLowerCase()], S = [...this.D.st.values()].find(s => s.id === i && (String(s.cz) === c || String(s.ozn || '').toLowerCase().replace('–', '-') === c)); if (S) k = S.klucz; }
    const G = k && this.D.grupy.get(k); if (k && !G && !this.D.st.has(k)) { const S = [...this.D.st.values()].filter(s => s.id === k); if (!S.length) { if (!o.cicho) this.blad(new Error('Nie ma struktury: ' + k)); return false; } if (S.length === 1) k = S[0].klucz; }
    if (this.na.wybor && !o.cicho && this.na.wybor(k ? G || (!this.samoPole(k) && this.D.st.get(k)) || this.seria(k) : null, { str: o.str, skad: o.skad }) === false) return false;
    if (k && !this.wyb) this.kadrPrzed = this.sk ? { okol: this.okol, wid: this.wid, gleb: this.gleb, ...this.poza() } : null; const kp = this.kadrPrzed, tuPo = !k && this.wyb && this.sk && (o.skad === 'karta' || (o.skad === 'tlo' && !!this.ostKadr)), wroc = tuPo && (kp && kp.okol === this.okol && kp.wid === this.wid ? kp : { gleb: this.gleb, ro: 0, ...this.kadrOkolicy(this.okolicaTeraz()) }); if (!k) this.kadrPrzed = null;                    // po zamknięciu karty kamera wraca do kadru sprzed wyboru (a gdy wybór sam otworzył ten widok – do kadru widoku); dotknięcie tła nie zabiera ujęcia, które ktoś sam sobie ustawił
    if (!k) { this.wyb = null; this.wybM = null; this.rola.fill(0); this.wyrC.fill(0); this.przygas(); this.oknoC = 0; this.imp = null; this.obszar(null); if (tuPo) { this.K.lec({ az: wroc.az, el: wroc.el, ro: wroc.ro, cel: wroc.cel, skala: wroc.skala }, 700); if (wroc.gleb !== this.gleb && this.wezlyGl().some(g => g.id === wroc.gleb)) { this.gleb = wroc.gleb; this.na.glebokosc && this.na.glebokosc(this.wezelGl()); } } this.przelicz(); this.zadanie(); return true; }
    const S = this.D.st.get(k), L = G ? this.czesciTu(G.czl.map(x => this.D.st.get(x)).filter(Boolean)) : S && !this.samoPole(k) ? [S] : [...this.D.st.values()].filter(s => s.id === k); await Promise.all([...new Set([...L.filter(s => !s.jest && s.pak && !this.naPreparacie(s)).map(s => s.pak), ...L.flatMap(s => (this.sk && this.tryb === 'zmysly' && this.sk.has(s.klucz) ? this.brylyTu(s) : this.doWczytania(s, L))).filter(b => this.wSwoim(b) || this.naPreparacieBryla(b)).flatMap(b => (this.gdzieBryla.get(b) || []).filter(p => !(this.D.spis.paczki[p].lod > 0)))])].map(p => this.wczytaj(p))); let str = o.str; if (str !== 'L' && str !== 'P') str = this.wyb && this.wyb.str !== 'S' ? this.wyb.str : this.K.F[1] < 0 ? (this.K.cel[0] < -20 ? 'P' : 'L') : this.K.cel[0] < -20 ? 'P' : 'L';
    const maBryle = s => (s.bryly || []).some(b => this.bl.has(b + '|' + str) || this.bl.has(b + '|S')); if (L.every(s => !s.nry[str].length && !s.nry.S.length && !s.p && !maBryle(s))) str = L.some(s => s.nry.L.length) ? 'L' : L.some(s => s.nry.P.length) ? 'P' : 'S'; this.wybM = null; this.wyb = { klucz: k, str, L, grupa: G || null }; if (this.sk && !L.some(s => this.sk.has(s.klucz)) && !(this.wMies() && this.wMies().nM.has(k))) this.ustOkolice(null); if (!this.sk) { const m = this.mapaCala(L); if (m) { this.kadr = 'o-cala-postac'; this.ustOkolice(this.kadr, m); this.okM = Math.max(1, this.kadrOkolicy(this.okolicaTeraz()).skala / this.K.calosc()); } } const wd = this.sk && this.widokDla(G ? [...L, G] : L, o); if (wd != null) { this.ustWidok(wd, { lot: o.lot }); const dlugi = (this.okolicaTeraz() || {}).moje === 2 && !(this.widokTeraz() || {}).ciecie; o = { ...o, skad: dlugi ? 'spis' : 'widok', zWidoku: dlugi }; } else if (this.sk) this.ustCiecie((this.widokTeraz() || {}).ciecie || null, o.lot === false);                    // wejście do okolicy przez szukanie (ustOkolice) nie ustawia płaszczyzny jej widoku – bez niej nie ma rysunku przekroju
    const wg = this.sk && this.wezelDla(L); if (wg != null) this.glebokosc(wg); const wm = this.wezelMiejsca(L); if (wm) { this.glebokosc(wm); o = { ...o, lot: false }; } else if (this.sk && (this.zWidokiem(this.okolicaTeraz()) || {}).stoj && o.lot !== false) { this.K.lec(this.kadrOkolicy(this.okolicaTeraz()), this.W.ruch.lot); this.stoiPo = true; o = { ...o, lot: false }; } else this.stoiPo = false;                    // stoj=1: wybór nie odjeżdża z kadru widoku; do drobnej struktury tylko podchodzi (podejdz)
    this.pokazWybor(); if (!o.cicho) this.impulsPusc(); if (o.lot !== false) this.kadruj(o); else if (this.stoiPo) this.podejdz(1.9); this.przelicz(); this.zadanie(); return true;
  },
  /** wybrane miejsce (otwór, kanał) w widoku, którego nić prowadzi po miejscach (nic= i kadry= z pod=): węzeł, w którym je widać z bliska; null = zwykły kadr */
  wezelMiejsca(L) { const w = this.sk && this.widokTeraz(); if (!w || !w.kadry || !w.miejsca || L.length !== 1 || !L[0].p) return null; const ma = g => ((w.kadry[g.id] || {}).pod || []).includes(L[0].id), W = this.wezlyGl(), g = W.find(g => g.id === this.gleb && ma(g)) || W.find(ma); return g ? g.id : null; },
  /** nazwa serii (gałęzie skórne boczne Th7, Th8…), która bez numeru jest tylko polem na mapie skóry: wybór i podpis dotyczą wtedy całej serii razem z tym polem */
  samoPole(k) { const S = this.D.st.get(k); return !!(S && S.cz == null && S.bryly && S.bryly.length && !S.p && !(S.nry.L.length + S.nry.P.length + S.nry.S.length) && S.bryly.every(b => (this.cechy[b] || {}).tw) && [...this.D.st.values()].some(s => s.id === k && s !== S)); },
  /** wszystkie numery jednej serii (np. nerwy międzyżebrowe I–XI) jako jedna pozycja */
  seria(k) { const S = [...this.D.st.values()].filter(s => s.id === k), a = S[0]; return a ? { id: k, klucz: k, pl: a.pl, la: a.la, skr: a.pl, okolica: a.okolica, poziom: a.poziom, seria: true, czl: S.map(s => s.klucz) } : { id: k, seria: true }; },
  /** role odcinków: 1 wybrany, 2 droga od korzeni, 3 dalsze gałęzie; reszta przygasa */
  pokazWybor() {
    const y = this.wyb, E = this.D.E, R = this.rola; R.fill(0); const s = this.sN, wpad = this.D.wpad || [], gal = this.D.gal || []; let b = null; const wlasne = []; for (const S of y.L) if (!this.naPreparacie(S)) for (const n of [...(S.nry[y.str] || []), ...S.nry.S]) wlasne.push(n); const seg = odcinki(y.L.map(S => S.seg).filter(Boolean).join(', '));      // seria i nazwa zbiorcza: droga od korzeni wszystkich członów
    const ust = (n, r, a, c) => { if (R[n] === 1) return; if (R[n] === 2 && r === 2) { a = Math.min(a, this.odM[n]); c = Math.max(c, this.doM[n]); } R[n] = r; this.odM[n] = a; this.doM[n] = c; };
    // rodzic: gałąź odchodzi w ułamku odU; przedłużenie bierze go do końca; przy zlaniu kilku korzeni należy do drogi tylko wtedy, gdy ma te same odcinki rdzenia
    const rodzic = (e, gl) => { const Q = e.odN >= 0 && E[e.odN]; if (Q && (!e.zl || wspolne(seg, odcinki(Q.S.seg)))) wGore(e.odN, e.pocz === 1 && e.odU > .5 ? Q.dl : Q.dl * e.odU, gl); };
    const wGore = (n, do_, gl) => { if (gl > 40) return; const e = E[n]; ust(n, R[n] === 1 ? 1 : 2, 0, do_); rodzic(e, gl + 1); for (const q of wpad[n] || []) if (E[q].kon === 2 || E[q].kon === 1) if ((E[q].S.rodzaj === 'petla' ? zawarte(odcinki(E[q].S.seg), seg) : wspolne(seg, odcinki(E[q].S.seg))) && E[q].doU < .6) wGore(q, E[q].dl, gl + 1); };
    const wDol = (n, gl) => { if (gl > 40) return; for (const q of gal[n] || []) if (!R[q]) { ust(q, 3, 0, E[q].dl); wDol(q, gl + 1); } };
    for (const n of wlasne) { R[n] = 1; this.odM[n] = 0; this.doM[n] = E[n].dl; b = b ? suma(b, E[n].b) : E[n].b.slice(); } for (const n of wlasne) { const e = E[n]; rodzic(e, 0); for (const q of wpad[n] || []) if ((E[q].S.rodzaj === 'petla' ? zawarte(odcinki(E[q].S.seg), seg) : wspolne(seg, odcinki(E[q].S.seg))) && E[q].doU < .6) wGore(q, E[q].dl, 0); } for (const n of wlasne) wDol(n, 0);
    // miejsce (otwór, kanał): świeci nerw, który przez nie przechodzi
    for (const S of y.L) if (!this.naPreparacie(S) && (S.p || S.rodzaj === 'pole')) for (const k of [...(S.rodzice || []), ...(((this.sk && (this.widokTeraz() || {}).miejsca) || {})[S.id] || [])]) { const Q = this.D.st.get(k); if (Q) for (const n of [...(Q.nry[y.str] || []), ...Q.nry.S]) { ust(n, 2, 0, E[n].dl); rodzic(E[n], 0); } }
    y.b = b; y.czaszkowy = y.L.some(S => /^[IVX]+$/.test((S.seg || '').trim())); this.oknoC = (this.W.okno.wlaczone || this.oknoOk) && b ? 1 : 0;
    for (const e of E) if (e) { const n = e.nr, r = R[n]; this.wyrC[n] = r ? 1 : 0; s.ust(n, 8, r ? this.odM[n] : 0); s.ust(n, 9, r ? this.doM[n] : e.dl); s.ust(n, 10, this.W.grubosc.poziomy[r === 1 || r === 2 ? 1 : e.poziom] || 1); s.ust(n, 7, r ? e.D0 : -1); } this.przygas();
    // unerwiane mięśnie: własne i wszystkich gałęzi
    const mi = new Set(), poz = new Set(), strony = y.str === 'S' ? ['L', 'P', 'S'] : [y.str, 'S']; const zb = S => { for (const m of S.miesnie || []) for (const q of strony) mi.add(m + '|' + q); }; y.L.filter(S => !this.naPreparacie(S)).forEach(zb); for (let n = 0; n < R.length; n++) if (R[n] === 3 && E[n]) zb(E[n].S);
    if (mi.size / strony.length > this.W.poWyborze.miesniNajwyzej) mi.clear(); y.miesnie = mi; for (const m of mi) for (const p of (this.gdzieBryla && this.gdzieBryla.get(m.split('|')[0])) || []) if (!(this.D.spis.paczki[p].lod > 0)) poz.add(p); y.pakMiesni = poz; y.bryly = new Set([...y.L, ...(y.grupa ? [y.grupa] : [])].flatMap(S => this.brylyTu(S).flatMap(b => (this.plyty.has(b) || this.sk && this.okolicaTeraz().moje === 2 ? ['L', 'P', 'S'] : strony).map(q => b + '|' + q))));        // na przekroju i w długim preparacie (moje=2) świecą obie strony
    for (const S of y.L) if (S.p && !this.naPreparacie(S)) { const q = this.punktMiejsca(S, y.str); y.b = y.b ? suma(y.b, [...q, S.prom || 6]) : [...q, S.prom || 6]; }
    this.obszar(y); this.tloCele(); for (const B of this.brylyKadru(y, strony)) y.b = y.b ? suma(y.b, B.b) : B.b.slice(); this.dociagnij();
  },
  /** czy wybraną strukturę widać w bieżącej okolicy: bryła, którą ten widok pokazuje, pole na jego przekroju, nerw, miejsce albo pole skóry (po tloCele) */
  widacWybrana() { const y = this.wyb, w = this.sk && this.widokTeraz(); return !!y && ([...y.bryly].some(k => { const B = this.bl.get(k); return B && (B.wid ? this.poleTu(B.id, w) : B.kpC > 0 || B.kdC > 0); }) || y.L.some(S => S.p || [...(S.nry[y.str] || []), ...S.nry.S].some(n => this.wzC[n] >= .35)) || !!(y.pola && y.pola.length && !(w && w.naturalne))); },
  /** bryły, na których paczki czeka wybór: w okolicy, która liczy tylko własne obrazy (pole moje=), wystarczą jej własne – nazwa zbiorcza potrafi mieć obrazy w trzydziestu paczkach innych okolic, a karta czekała na wszystkie. Części, których w tej okolicy nie ma, i tak się tu nie pokażą */
  doWczytania(S, L) { if (this.sk && !this.sk.has(S.klucz) && L.some(x => this.sk.has(x.klucz))) return []; const q = this.sk && this.sk.has(S.klucz) && this.okolicaTeraz(), k = q && q.moje && '-' + this.okol.slice(2), M = k ? (S.bryly || []).filter(b => (this.gdzieBryla.get(b) || []).some(p => p.endsWith(k))) : []; return M.length ? M : S.bryly || []; },
  /** bryły wybranej struktury, z których liczy się kadr i oś obracania: te, które po wyborze naprawdę widać (po tloCele); dopiero gdy nie widać żadnej – wszystkie. Struktura miewa kilka obrazów na różnych planszach, a środek między nimi to puste miejsce */
  brylyKadru(y, strony = [y.str, 'S']) { const W = y.L.flatMap(S => this.brylyTu(S)).flatMap(b => strony.map(q => this.bl.get(b + '|' + q))).filter(B => B && !B.wid), V = W.filter(B => B.kpC > 0 || B.kdC > 0); return V.length ? V : W; },
  /** pola skóry wybranego nerwu i jego gałęzi */
  obszar(y) {
    const mapa = !!y && !!(this.wMies() || this.wNat) || !!y && [...y.bryly].some(k => (this.bl.get(k) || {}).mat === 'pole'), W = new Set(y && !mapa ? y.L.flatMap(S => S.skora || []) : []); if (y && !y.grupa && !mapa) this.D.E.forEach((e, n) => { if (e && this.rola[n] === 3) for (const x of e.S.skora || []) W.add(x); }); const L = [...W]; if (y) y.pola = L; this.poleC = 0; this.poleW = null;
    if (L.length && this.polaGotowe() && this.pola.wybierz(L)) { this.poleC = 1; this.poleStr = y.str === 'S' ? [1, -1] : [y.str === 'P' ? -1 : 1]; } this.brud = true;
  },
  /** zagęszczona skóra pod polami powstaje raz, przy pierwszej potrzebie albo w wolnej chwili */
  polaGotowe() { if (this.pola.n) return true; const P = this.pakiB.find(p => p.nor); return !!(P && this.D.spis.skora && this.pola.przygotuj(P, this.D.spis.skora)); },
  /** jak mocno wypełnić pole wybranego nerwu: 0–1; bez argumentu – zwykłe lekkie wypełnienie */
  wypelnijPole(k) { this.poleW = k ?? null; this.brud = true; this.zadanie(); },
  mapaCel(odRazu) { this.mapaC = this.mapaPol && this.tryb === 'uklad' && this.polaGotowe() && this.pola.mapa() ? 1 : 0; if (odRazu) this.mapaS = this.mapaC; },
  /** nerw, którego pole skóry leży pod punktem ekranu */
  polePod(x, y) { const K = this.K, a = K.P, b = K.zEkranu(x, y, 1000), d = b.map((v, i) => v - a[i]), l = Math.hypot(...d), h = this.pola.traf(a, d.map(v => v / l)), n = h && this.pola.wPunkcie(...h), q = n && this.D.spis.skora[n]; return q && q.n && this.D.st.has(q.n) ? q.n : null; },
  /** impuls: jasna fala biegnie od korzeni do końca wybranego nerwu, raz, i gaśnie */
  impulsPusc() { if (this.bez || !this.wyb) return; const E = this.D.E; let a = 1e9, b = 0; for (let n = 0; n < E.length; n++) if (E[n] && this.rola[n]) { a = Math.min(a, E[n].D0 + this.odM[n]); b = Math.max(b, E[n].D0 + this.doM[n]); } if (b > a) this.imp = { t: 0, a: a - 30, b: b + 60, s: a - 30, m: 0, T: ogr(700 + (b - a) * 1.6, 1100, this.W.ruch.impuls) }; },
  krokImpulsu(dt) { const i = this.imp; if (!i) return false; i.t += dt; const x = i.t / i.T; if (x >= 1) { this.imp = null; return true; } i.s = i.a + (i.b - i.a) * (x * x * (3 - 2 * x)); i.m = Math.min(1, x * 6, (1 - x) * 5); return true; },
  /** środek i powiększenie, przy których punkty P mieszczą się w wolnym polu ekranu z marginesem, patrząc tak, że w prawo biegnie R, a w górę U */
  ramka(P, R, U) {
    const [fw, fh] = this.K.wolne(), mn = this.otoczenie() * 3.75 /* 30 mm, w małej okolicy odpowiednio mniej */; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const c = P.reduce((q, p) => q.map((v, i) => v + p[i] / P.length), [0, 0, 0]); for (const p of P) { const d = p.map((v, i) => v - c[i]), x = d[0] * R[0] + d[1] * R[1] + d[2] * R[2], z = d[0] * U[0] + d[1] * U[1] + d[2] * U[2]; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, z); y1 = Math.max(y1, z); }
    return { cel: [0, 1, 2].map(i => c[i] + R[i] * (x0 + x1) / 2 + U[i] * (y0 + y1) / 2), pas: Math.min(fw * (this.urz === 'telefon' ? .84 : .62) / Math.max(mn, x1 - x0), fh * .84 / Math.max(mn, y1 - y0)) };
  },
  /** jaka część powierzchni wybranej struktury mieści się w kadrze k (0–1), gdy w prawo biegnie R, a w górę U; sam nerw, bez bryły – 1 */
  wKadrzeWidoku(y, k, R, U) { const [fw, fh] = this.K.wolne(), a = fw / 2 / k.skala, b = fh / 2 / k.skala, rz = (d, V) => d[0] * V[0] + d[1] * V[1] + d[2] * V[2]; let n = 0, w = 0; for (const B of this.brylyKadru(y)) { const o = this.lodDla(B); if (!o) continue; const P = o.pak.poz, [v0, m] = o.w, kr = Math.max(1, Math.floor(m / 60)); for (let i = v0; i < v0 + m; i += kr) { const d = [0, 1, 2].map(j => P[3 * i + j] + B.o3[j] - k.cel[j]); n++; if (Math.abs(rz(d, R)) < a && Math.abs(rz(d, U)) < b) w++; } } return n ? w / n : 1; },
  /** kadr po wyborze: nigdy nie oddala bardziej, niż trzeba; z modelu – najwyżej lekkie przesunięcie; ze spisu – lot z najlepszej strony */
  kadruj(o = {}) {
    const y = this.wyb, K = this.K; if (!y) return; const wd = this.widokTeraz();
    // struktura znana tu tylko z przekroju (albo bez własnego kształtu) nie ma z czego liczyć kadru: wybrana spoza okolicy – albo gdy jej pola nie ma na ekranie – prowadzi do kadru widoku, inaczej kamera zostałaby tam, gdzie była (cała postać, pusty ekran)
    if (!y.b && this.sk && o.skad === 'spis') { const P = y.L.flatMap(S => this.brylyTu(S)).filter(b => this.poleTu(b, wd)).flatMap(b => ['L', 'P', 'S'].map(q => this.bl.get(b + '|' + q))).filter(Boolean); if (o.nowa || (P.length && !P.some(B => K.wKadrze(B.b))) || K.m < .5 * this.okM) { this.ostKadr = { o, t: performance.now() }; K.lec(this.kadrOkolicy(this.okolicaTeraz()), this.W.ruch.lot); } this.podejdz(1.9); return; }
    if (!y.b || wd && wd.ciecie && o.skad !== 'spis' || o.skad === 'widok') { if (!this.ostKadr || this.ostKadr.o !== o) this.ostKadr = { o, t: performance.now() }; this.podejdz(1.9); return; }                 // na przekroju obraz stoi w miejscu; tylko do drobnego pola kamera podchodzi
    y.zGalka = !!o.cele && this.okol === 'o-oczodol';   // „Pokaż na postaci” w oczodole: nerw ma być w kadrze razem z gałką, przy której leży
    if (!this.ostKadr || this.ostKadr.o !== o) this.ostKadr = { o, t: performance.now() }; const [fw, fh] = K.wolne(), P0 = this.punktyWyboru(); if (!P0.length) return; const tuK = this.wKadrzeOkolicy(P0, o), P = tuK ? tuK.P : P0; const S = y.L[0]; let az = K.az, el = K.elw;
    // odsyłacz z karty do czegoś, co już w połowie widać, zachowuje się jak dotknięcie: kąt i powiększenie zostają, najwyżej lekko przesunie
    if (o.skad === 'karta') { const [sx, sy] = K.srodekEkranu(), q = [0, 0, 0], w = P.filter(p => { K.rzut(...p, q); return Math.abs(q[0] - sx) < fw * .5 && Math.abs(q[1] - sy) < fh * .5; }).length; if (w >= P.length * .5) o = { ...o, skad: 'napis' }; }
    // długi preparat (moje=2): kość jest zdjęta tylko z jednej strony, więc na strukturę wybraną ze szukania albo z listy patrzymy tak, jak widok – albo pod kątem, który dla niej podaje pole katy={struktura: [az, el]}
    const dl = this.sk && this.okolicaTeraz().moje === 2 ? this.okolicaTeraz() : null, zDotyku = o.skad === 'model' || o.skad === 'napis' || o.skad === 'lupa';
    if (dl && !zDotyku) { const q = this.zWidokiem(dl), kt = { ...dl.katy, ...(this.widokTeraz() || {}).katy }[S.id]; [az, el] = kt || [q.az || 0, q.el || 0]; }
    else if (o.skad !== 'model' && o.skad !== 'napis' && o.skad !== 'lupa' && S.widok) { az = S.widok[0] * (y.str === 'P' ? -1 : 1); el = S.widok[1] || 0; }
    else if (o.nowa) { const q = this.okolicaTeraz(); if (q && q.podstawa && q.el != null) { az = q.az || 0; el = q.el; } }   // wejście z szukania do okolicy mózgowia: patrzymy tak, jak ona (podstawa mózgu – od dołu)
    const a = az * Math.PI / 180, e = el * Math.PI / 180, zModelu = zDotyku, R = zModelu ? K.R : [Math.cos(a), Math.sin(a), 0], U = zModelu ? K.U : [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)];    // dotknięcie z modelu zostawia obrót i przechył
    const { cel, pas: pas0 } = this.ramka(P, R, U), pas = tuK ? Math.max(tuK.sam ? Math.min(pas0, tuK.skala * 1.25) : pas0, tuK.skala * .9) : pas0;
    const blis = this.skalaBliska(R, U);
    // nerw, który tylko przechodzi przez okolicę i wypełnia ją całą: zostaje kadr okolicy (sam nerw biegnie dalej poza ekran)
    if (tuK && tuK.sam && !zModelu && blis < tuK.skala * 1.25 && pas0 < tuK.skala * 1.25) { K.lec({ ...this.kadrOkolicy(this.okolicaTeraz()), az, el }, this.W.ruch.lot); return; }
    // długa droga w okolicy mózgowia (od kory po rdzeń): zamiast oddalać się do całej postaci, zostajemy w kadrze widoku – widać, gdzie droga biegnie, a resztę pokazuje nić głębokości
    if (!zModelu && this.sk && !y.zGalka && (this.okolicaTeraz() || {}).podstawa && this.okolicaTeraz().moje !== 2 && pas < .55 * this.okM * K.calosc() && this.wKadrzeWidoku(y, this.kadrOkolicy(this.okolicaTeraz()), R, U) > .02) { K.lec(this.kadrOkolicy(this.okolicaTeraz()), this.W.ruch.lot); return; }
    // tak samo struktura ciągnąca się przez cały długi preparat (opona, korzenie, tętnica rdzeniowa): zostaje kadr widoku, jeśli ją w nim widać; inaczej oddaliłaby kamerę na cały kręgosłup
    if (!zModelu && dl && pas < .8 * this.okM * K.calosc()) { const k = this.kadrOkolicy(dl), kt = { ...k, az, el }; if (this.wKadrzeWidoku(y, kt, R, U) > .06) { K.lec(kt, this.W.ruch.lot); return; } }
    const odsun = this.ciasnoObok(), mniej = odsun && this.zWidokiem(this.okolicaTeraz()).ciasno || 1;          // ciasno=.75: preparat też trochę mniejszy, żeby kolumna nazw stanęła obok niego
    if (zModelu) { const o2 = K.rzut(...cel, []), [sx, sy] = K.srodekEkranu(), wid = Math.abs(o2[0] - sx) < fw * .28 && Math.abs(o2[1] - sy) < fh * .3, maly = this.sk && blis > K.skala * 1.3 ? Math.min(blis, K.skala * 2.6) : 0; if (wid && K.skala >= pas * .72 && !maly && !odsun) return; const sk2 = Math.max(K.skala, maly, Math.min(pas, K.skala * 1.9)), c2 = K.skala > pas * 1.15 && !maly ? [0, 1, 2].map(i => K.cel[i] + ((o.p ? o.p[i] : cel[i]) - K.cel[i]) * .6) : cel; K.lec({ cel: odsun ? c2.map((v, i) => v + R[i] * 100 / sk2) : c2, skala: sk2 }, 620); return; }
    K.lec({ az, el, cel: odsun ? cel.map((v, i) => v + R[i] * 100 / pas) : cel, skala: Math.max(K.calosc(), this.malaOkolica() ? this.okM * K.calosc() * .75 : 0, Math.min(pas, Math.max(K.calosc() * 9, this.sk && y.L.some(s => this.sk.has(s.klucz)) ? Math.max(this.kadrPrzed && this.kadrPrzed.okol === this.okol ? Math.min(K.skala, this.kadrPrzed.skala) : K.skala, this.okM * K.calosc() * 1.15) : 0)), blis) * mniej }, this.W.ruch.lot);          // w okolicy drobna struktura nie odsuwa kamery, a w małej okolicy nic nie wyprowadza kadru poza nią
  },
  /** jak bardzo podejść do drobnej struktury: skala, przy której zajmuje ona BLISKO krótszego boku wolnego pola – ale nie więcej niż DO_TYLU razy bliżej niż kadr okolicy, żeby zostało otoczenie. 0 – struktura jest dość duża sama z siebie */
  skalaBliska(R, U) {
    if (!this.sk) return 0; const y = this.wyb, q = this.punktyPowierzchni(y), k = this.kadrOkolicy(this.okolicaTeraz()).skala; if (!q.length) return 0; const [fw, fh] = this.K.wolne(), sz = V => { const L = q.map(p => p[0] * V[0] + p[1] * V[1] + p[2] * V[2]).sort((a, b) => a - b), n = L.length - 1; return L[Math.round(n * .98)] - L[Math.round(n * .02)]; }, d = Math.max(.5, sz(R), sz(U));
    return Math.min(BLISKO * Math.min(fw, fh) / d, k * DO_TYLU);
  },
  /** punkty tego, co wybrane (bez otoczenia): powierzchnia brył albo oś nerwu; pole na przekroju też się liczy */
  punktyPowierzchni(y) {
    const W = [], wd = this.sk && this.widokTeraz(); let L = this.brylyKadru(y).filter(B => B.kpC > 0 || B.kdC > 0); const pola = y.L.flatMap(S => this.brylyTu(S)).filter(b => this.poleTu(b, wd)).flatMap(b => ['L', 'P', 'S'].map(q => this.bl.get(b + '|' + q))).filter(Boolean); if (pola.length) L = pola;
    for (const B of L) { const o = this.lodDla(B); if (!o) continue; const P = o.pak.poz, [v0, n] = o.w, kr = Math.max(1, Math.floor(n / Math.max(12, 240 / L.length))); for (let i = v0; i < v0 + n; i += kr) W.push([P[3 * i] + B.o3[0], P[3 * i + 1] + B.o3[1], P[3 * i + 2] + B.o3[2]]); }
    if (!W.length) return this.punktyWyboru(); if (!pola.length) for (const S of y.L) if (!this.naPreparacie(S)) for (const n of [...(S.nry[y.str] || []), ...S.nry.S]) { const o = os(this.D.E[n]); for (let i = 0; i < o.n; i += 4) W.push([o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2]]); } return W;
  },
  /** kadr zostaje taki, jak ustawił go widok (przekrój, stoj=1), chyba że wybrana struktura jest w nim drobna: wtedy kamera podchodzi pod tym samym kątem, najwyżej ile razy */
  podejdz(ile) {
    const y = this.wyb, K = this.K; if (!y || !this.sk || (this.okolicaTeraz() || {}).id === 'o-cala-postac' || this.okol === 'o-cala-postac') return; const p = this.poza(), k0 = this.kadrOkolicy(this.okolicaTeraz()), a = p.az * Math.PI / 180, e = p.el * Math.PI / 180, R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], P = this.punktyPowierzchni(y); if (!P.length) return;
    const s = Math.min(this.skalaBliska(R, U), k0.skala * ile); if (s < p.skala * 1.25) return; const sr = V => { const L = P.map(q => q[0] * V[0] + q[1] * V[1] + q[2] * V[2]).sort((a, b) => a - b); return (L[Math.round((L.length - 1) * .02)] + L[Math.round((L.length - 1) * .98)]) / 2; }, d = V => sr(V) - (p.cel[0] * V[0] + p.cel[1] * V[1] + p.cel[2] * V[2]), x = d(R), z = d(U), m = 1 - (1 - .8) * Math.min(1, p.skala / s);
    K.lec({ cel: p.cel.map((v, i) => v + (R[i] * x + U[i] * z) * m), skala: s, ...(K.lot ? { az: p.az, el: p.el, ro: p.ro } : {}) }, this.W.ruch.lot * .8);
  },
  /** obok=1, ciasno=1 albo okolica wysoka i wąska (kończyna) na telefonie trzymanym poziomo z otwartą kartą: preparat odsuwa się w lewo, a kilka napisów staje w jednej kolumnie między nim a kartą (z dwóch stron się nie mieszczą) */
  ciasnoObok() { return !!(this.wyb && this.sk && this.urz !== 'telefon' && this.K.H < 480 && (z => z.obok || z.ciasno || (this.tryb === 'uklad' && !z.podstawa && z.wys > z.szer * 1.3))(this.zWidokiem(this.okolicaTeraz()))); },
  /** okolica z polem wyborTu=1 (ręka, udo, podudzie, splot): nerw, który tylko przez nią przechodzi, dostaje kadr z tej części, która w niej leży – a nie z całego przebiegu od kręgosłupa. {P: punkty, skala: kadr okolicy} albo null */
  wKadrzeOkolicy(P0, o) {
    const q = this.sk && this.okolicaTeraz(), y = this.wyb; if (!q || !(q.wyborTu ?? (this.tryb === 'uklad' && !q.podstawa && q.moje !== 2 && this.okol !== 'o-cala-postac')) || /^(model|napis|lupa)$/.test(o.skad || '')) return null; const k = this.kadrOkolicy(q), z = this.zWidokiem(q), a = k.az * Math.PI / 180, C = z.cel, s = y.str === 'P' ? -1 : 1, w = this.urz === 'telefon' && z.tel ? { ...z, ...z.tel } : z, sz = w.szer * .55, wy = w.wys * .52;
    const P = this.punktyWyboru(40).filter(p => { const d = [p[0] * s - C[0], p[1] - C[1], p[2] - C[2]]; return Math.abs(d[0] * Math.cos(a) + d[1] * Math.sin(a)) < sz && Math.abs(d[2]) < wy; }); return P.length > 2 && P.length ? { P, skala: k.skala, sam: !q.wyborTu } : null;
  },
  /** okolica z polem dookola= jest zamkniętym preparatem: struktura, która ma w nim własną bryłę, świeci tylko nią – bez nici, gałęzi i mięśni z reszty ciała i bez punktu podanego przez inną okolicę */
  naPreparacie(S) { const q = this.sk && this.okolicaTeraz(); return !!(q && q.dookola && q.zostan) && (S.bryly || []).some(b => q.zostan.includes(b)); },
  /** bryła z innego widoku tego samego preparatu (pole tylko=): przed wyborem trzeba poczekać na jej paczkę, bo wybór dopiero ten widok otworzy */
  naPreparacieBryla(b) { const q = this.sk && this.okolicaTeraz(); return !!(q && q.dookola && q.zostan && q.zostan.includes(b) && (this.cechy[b] || {}).tw); },
  /** nazwa zbiorcza wybrana na takim preparacie: tylko te jej części, które na nim są (powłoka wspólna przy uchu to skóra i tkanka podskórna, a nie klocek skóry z dłoni) */
  czesciTu(L) { const T = L.filter(S => this.naPreparacie(S)); return T.length ? T : L; },
  punktMiejsca(S, str) {
    if (this.sk && S.bryly) for (const b of S.bryly) if ((this.cechy[b] || {}).tw && this.wSwoim(b)) { const B = this.bl.get(b + '|' + str) || this.bl.get(b + '|S'); if (B) return [0, 1, 2].map(i => B.b[i] + B.o3[i]); }                    // miejsce z obręczą w tym widoku: kropka staje w środku obręczy
    return str === 'P' && S.strona !== 'S' ? odbijPunkt(S.p) : S.p; },
  /** punkty, które mają się zmieścić w kadrze: bryła z otoczeniem (żeby było widać, gdzie leży), cały nerw z dalszym ciągiem i droga od splotu; drobna gałązka (krótsza niż .4 tej drogi) dostaje kadr dla siebie, a droga wychodzi poza ekran */
  punktyWyboru(gesto = 8) {
    const y = this.wyb, E = this.D.E, W = [], D = [], ot = this.otoczenie(), dod = (T, n, a = 0, b = 1e9) => { const o = os(E[n]), k = Math.max(1, Math.floor(o.n / gesto)); for (let i = 0; i < o.n; i += k) if (o.s[i] >= a - 1 && o.s[i] <= b + 1) T.push([o.P[3 * i], o.P[3 * i + 1], o.P[3 * i + 2]]); if (o.dl >= a && o.dl <= b + 1) T.push([o.P[3 * o.n - 3], o.P[3 * o.n - 2], o.P[3 * o.n - 1]]); };
    const wK = new Set(this.brylyKadru(y));
    for (const S of y.L) {
      const tu = this.naPreparacie(S); if (S.p && !tu) { const q = this.punktMiejsca(S, y.str), r = (S.prom || 6) * 5; for (const d of [[r, 0, 0], [-r, 0, 0], [0, 0, r], [0, 0, -r]]) W.push(d.map((v, i) => q[i] + v)); } if (!tu) for (const n of [...(S.nry[y.str] || []), ...S.nry.S]) dod(W, n);
      for (const b of [...this.brylyTu(S), ...(y.zGalka ? ['twardowka', 'rogowka'] : [])]) for (const q of [y.str, 'S']) { const B = this.bl.get(b + '|' + q); if (B && !B.wid && (wK.has(B) || y.zGalka)) for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) W.push(d.map((v, i) => B.b[i] + B.o3[i] + v * Math.max(ot, B.b[3] * 1.5))); }
    }
    if (this.W.poWyborze.kadr !== 'przebieg' || y.grupa || y.L[0].p) return W;
    const dalej = n => { const e = E[n]; return !!e && (this.rola[n] === 1 || (this.rola[n] === 3 && (e.poziom <= y.L[0].poziom || (e.odN >= 0 && (e.pocz === 1 || e.odU > .93) && dalej(e.odN))))); };             // gałęzie, na które nerw się dzieli na końcu, są jego dalszym ciągiem (n. promieniowy aż do ręki)
    E.forEach((e, n) => { if (!e || /^(korzen|zwoj)$/.test(e.S.rodzaj) || e.S.id === 'pien-nerwu-rdzeniowego') return; if (this.rola[n] === 3 && dalej(n)) dod(W, n); else if (this.rola[n] === 2) dod(D, n, this.odM[n], this.doM[n]); });
    const roz = T => { let d = 0; for (let k = 0; k < 3; k++) { let a = 1e9, b = -1e9; for (const q of T) { a = Math.min(a, q[k]); b = Math.max(b, q[k]); } d = Math.max(d, b - a); } return d; }; return D.length && W.length && roz(W) < .4 * roz(W.concat(D)) ? W : W.concat(D);
  },
};
