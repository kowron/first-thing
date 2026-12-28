// Odkrywanie przy zbliżaniu: na całej postaci tylko główne pnie, im bliżej, tym więcej gałęzi. Tu też decyzja, co z tła widać i które paczki trzeba dociągnąć.
import { ogr, sm } from './kamera.js';

export const Odkrywanie = {
  /** cele: ile z każdego odcinka ma być widać przy tym przybliżeniu i wyborze */
  przelicz(odRazu) {
    if (this.koniec || !this.K) return; const K = this.K, O = this.W.odkrywanie, E = this.D.E, lm = Math.log(Math.max(.01, K.m)); this.wezS = K.skala; this.celS = K.cel.slice();
    const [fw, fh] = K.wolne(K.marB), sk = K.skala / (Math.min(fw, fh) / 2), c = K.cel, urz = this.urz === 'telefon' ? O.telefon : this.urz === 'tablet' ? O.tablet : 1, prog = this.D.prog || (this.D.prog = new Float32Array(this.wz.length)); prog.fill(9);
    // próg w logarytmie przybliżenia; dalej od środka kadru – później, ale rodzic nigdy nie później niż jego gałąź
    if (!this.D.kolej || this.D.zmiana) { this.D.kolej = E.filter(Boolean).map(e => e.nr).sort((a, b) => E[b].D0 - E[a].D0); this.D.zmiana = false; }
    for (const n of this.D.kolej) { const e = E[n], m0 = O.progi[e.poziom] || 0; let w = m0 ? Math.log(m0 * urz) + ogr((Math.max(0, Math.hypot(e.b[0] - c[0], e.b[1] - c[1], e.b[2] - c[2]) - e.b[3] * .5) * sk - .7) * O.odSrodka, 0, .9) : -9; if (w < prog[n]) prog[n] = w; w = prog[n]; if (e.odN >= 0 && w < prog[e.odN]) prog[e.odN] = w; const wp = this.D.wpad[n]; if (wp) for (const q of wp) if (E[q].poziom <= e.poziom + 1 && w < prog[q]) prog[q] = w; }
    const dr = Math.log(O.dorasta), ok = this.okolicaTeraz(); this.odjazd(ok); const zb = this.sk, lo = zb ? lm - Math.log(this.okM) : 0, po = ok && ok.poziom >= 3 ? { 1: 0, 2: 0, 3: 0, 4: ok.poziom > 3 ? 0 : O.wOkolicy[3] } : O.wOkolicy;
    this.widBryl = q => (!zb ? q <= 1 : (po[q] || 0) <= 0 || lo > Math.log(po[q]) + dr * .5);
    for (const e of E) if (e) { const n = e.nr; let g = this.tryb !== 'uklad' && e.S.tryb !== this.tryb ? 0 : prog[n] < -5 ? 1 : sm(prog[n], prog[n] + dr, lm);
      // okolica: jej własne struktury od razu, drobniejsze przy dalszym zbliżaniu; z reszty ciała zostają tylko główne pnie, przygaszone
      if (zb) { const p0 = po[e.poziom] || 0; g = zb.has(e.S.klucz) ? (p0 <= 0 ? 1 : sm(Math.log(p0), Math.log(p0) + dr, lo)) : e.poziom === 1 ? 1 : 0; } if (this.wyb) { const r = this.rola[n]; if (r) g = 1; else { const rs = this.W.poWyborze.reszta; g = rs === 'brak' ? 0 : rs === 'glowne' ? (e.poziom === 1 ? g : 0) : g; } } if (this.tylkoPnie && e.poziom > this.tylkoPnie) g = 0; this.wzC[n] = g; if (odRazu && this.wejF == null) { this.wz[n] = g; this.sN.ust(n, 0, g); } }
    this.lodWys = this.lodWys ? K.m > 1.9 : K.m > 2.2; this.tloCele(odRazu); this.dociagnij(); this.napisy.trzeba = true; this.glebia.nieaktualna();
  },
  okolicaTeraz() { return this.okol && this.D.spis && this.D.spis.okolice[this.okol]; },
  /** kto odjedzie od okolicy (oddali albo przesunie kadr daleko w bok), wraca do całej postaci bez pytania */
  odjazd(q) { if (!q || !this.sk || this.K.leci()) return; const K = this.K, d = Math.hypot(K.cel[0] - q.cel[0], K.cel[1] - q.cel[1], K.cel[2] - q.cel[2]), r = Math.max(q.szer, q.wys || q.szer); if (K.m < Math.min(1.3, this.okM * .5)) this.ustOkolice(null); else if (!this.wyb && (d > r * .8 + 40 || K.m < this.okM * .5)) this.ustOkolice(this.W.odkrywanie.samaOkolica ? this.okolicaPod(this.okol) : null); },
  /** po zatrzymaniu kamery: kto sam przybliżył ciało palcami, jest już w jakiejś okolicy – pokazujemy jej nerwy, a resztę wyciszamy */
  spoczynek() { if (this.W.odkrywanie.samaOkolica && !this.okol && !this.wyb && this.tryb === 'uklad' && this.K.m > this.W.odkrywanie.progi[2] * 1.1) { const n = this.okolicaPod(); if (n) { this.ustOkolice(n); this.przelicz(); } } },
  ustOkolice(id) {
    const q = id && this.D.spis && (this.D.spis.okolice || {})[id], n = q ? id : null; if (n === this.okol) return; this.okol = n; const kl = this.D.spis ? this.D.spis.st : []; this.sk = q && q.st && n !== 'o-cala-postac' ? new Set(q.st.map(i => (kl[i].cz != null ? kl[i].id + '#' + kl[i].cz : kl[i].id))) : null;
    this.podp = null; if (q) { const [w, h] = this.K.wolne(); this.okM = Math.max(1, Math.min(w / q.szer, h / (q.wys || q.szer)) / this.K.calosc()); } const t = q && q.tlo; if (this.tloPrzed && !t) { Object.assign(this.warstwy, this.tloPrzed); this.tloPrzed = null; } if (t) { if (!this.tloPrzed) this.tloPrzed = { ...this.warstwy }; else Object.assign(this.warstwy, this.tloPrzed); Object.assign(this.warstwy, t); } if (t || this.tloPrzed === null) this.na.warstwy && this.na.warstwy({ ...this.warstwy }); this.przygas(); this.napisy.trzeba = true; this.na.okolica && this.na.okolica(n, q || null);
  },
  /** okolica najbliższa temu, na co patrzy kamera (do podpowiedzi w panelu) */
  okolicaPod(bez) { const K = this.K, W = this.D.spis && this.D.spis.okolice; if (!W || K.m < 1.4) return null; const [w, h] = K.wolne(), sz = w / K.skala, wy = h / K.skala; let nb = null, nw = 1e9; for (const [id, q] of Object.entries(W)) { if (id === 'o-cala-postac' || id === bez || !(q.st || []).length) continue; const dx = Math.min(Math.abs(q.cel[0] - K.cel[0]), Math.abs(-q.cel[0] - K.cel[0])), d = Math.hypot(dx, q.cel[1] - K.cel[1], q.cel[2] - K.cel[2]) / Math.max(sz, wy), r = Math.abs(Math.log(Math.max(q.szer / sz, (q.wys || q.szer) / wy))), v = d * 1.6 + r; if (v < nw) { nw = v; nb = id; } } return nw < 1.1 ? nb : null; },
  /** co ma być przygaszone: przy wyborze – wszystko poza drogą wybranego nerwu, w okolicy – to, co do niej nie należy */
  przygas() { const R = this.rola, w = !!this.wyb, sk = this.sk; for (const e of this.D.E) if (e) this.przC[e.nr] = w ? (R[e.nr] ? 0 : 1) : sk && !sk.has(e.S.klucz) ? 1 : 0; },
  odjechal() { const a = this.celS, c = this.K.cel; return !a || Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) * this.K.skala > 26; },
  /** krycie brył: warstwa + wyjątki po wyborze (unerwiane mięśnie, struktura-bryła) */
  tloCele(odRazu) {
    const w = this.warstwy, y = this.wyb, mi = y && y.miesnie, zmLod = this.lodOst !== this.lodWys; this.lodOst = this.lodWys;
    for (const B of this.bl.values()) {
      let s = w[B.id] || w[B.war] || 'brak', wy = 0, pr = 0; if (y) { const swoj = mi && mi.has(B.k), sam = y.bryly && y.bryly.has(B.k); if (swoj || sam) { s = swoj && B.war === 'miesien' && this.W.poWyborze.miesnie === 'duch' ? 'duch' : 'pelny'; wy = swoj ? 1 : 0; } else if (B.war === 'miesien' && s === 'pelny' && mi && mi.size) s = 'duch'; if (!swoj && !sam && B.war === 'mozg' && y.bryly && y.bryly.size) { s = s === 'brak' ? s : 'duch'; pr = 1; } if (!sam && B.war === 'mozg' && s === 'pelny' && y.czaszkowy) s = 'duch'; }
      // własne bryły okolicy (jądra, drogi, narządy zmysłów) widać tylko w niej i dopiero od swojego poziomu; w niej są pełne także wtedy, gdy ich warstwa jest szkłem
      if (B.wl) { const S = this.D.st.get(this.brylaStruktura(B)); if (S && S.poziom > 1 && !(y && y.bryly && y.bryly.has(B.k))) s = this.sk && this.sk.has(S.klucz) && this.widBryl && this.widBryl(S.poziom) && s !== 'brak' ? w[B.id] || (y ? 'duch' : 'pelny') : 'brak'; }
      if (!y && B.str === 'P' && s !== 'brak' && this.W.jednaStrona.includes(B.war)) s = 'brak';
      if (this.tryb !== 'uklad' && !(this.trybTlo && this.trybTlo(B))) s = B.war === 'skora' ? 'duch' : 'brak';
      B.kpC = s === 'pelny' ? 1 : 0; B.kdC = s === 'duch' ? (wy ? 1 : (this.W.krycieDucha[B.id] ?? this.W.krycieDucha[B.war] ?? 1) * (B.war === 'skora' && (y || this.okol) ? this.W.krycieDucha.skoraZBliska ?? 1 : 1)) : 0; B.wC = wy; B.pC = pr; if (zmLod && B.lod[1]) B.zmLod = true; if (odRazu) { B.kp = B.kpC; B.kd = B.kdC; B.w = wy; B.p = pr; B.zmLod = true; }
    }
  },
  /** paczki potrzebne przy tym, co teraz widać: dokładniejsze kości, mięśnie, narządy, drobne nerwy okolicy */
  dociagnij(cel, mC) {
    const sp = this.D.spis; if (!sp || !this.gotoweWejscie()) return; const K = this.K; if (!cel && !K.leci() && (K.pal.size || K.wRuchu())) { this.dociag = true; return; } this.dociag = false; const m = mC || K.m, c = cel || K.cel, chce = [];     // w trakcie gestu nic nie wczytujemy (rozpakowanie zatrzymałoby obraz); przy locie – od razu to, co będzie potrzebne na miejscu
    for (const [n, p] of Object.entries(sp.paczki)) {
      if (this.gotowe.has(n) || this.wToku.has(n)) continue; if (p.tryb && p.tryb !== this.tryb) continue; const wid = cel || !p.b || K.wKadrze(p.b), blisko = !p.b || Math.hypot(p.b[0] * (p.lustro && c[0] < 0 ? -1 : 1) - c[0], p.b[1] - c[1], p.b[2] - c[2]) < p.b[3] + 160 / Math.max(.4, m / 3);
      if (p.typ === 'nerwy') { if (m > (p.od || 1.5) && wid && blisko) chce.push([n, 1]); continue; }
      const war = (p.war || []).some(w => (this.warstwy[w] && this.warstwy[w] !== 'brak') || (w === 'kosc' && ['czaszka', 'kregoslup', 'klatka'].some(x => this.warstwy[x] !== 'brak'))) || (this.wyb && this.wyb.pakMiesni && this.wyb.pakMiesni.has(n)) || (p.id || []).some(id => this.warstwy[id] && this.warstwy[id] !== 'brak'); if (war && (p.od ? (m > p.od && wid && blisko) || (this.sk && (p.id || []).some(id => this.sk.has(id))) : !p.lod || (m > 1.75 && wid && blisko))) chce.push([n, p.lod || p.od ? 2 : 0]);
    }
    chce.sort((a, b) => a[1] - b[1]); for (const [n] of chce.slice(0, 2)) this.wczytaj(n).then(() => this.dociagnij(cel, mC), () => {});
  },
  gotoweWejscie() { return this.D.spis.wejscie.every(n => this.gotowe.has(n)); },

  // ——— wejście: impuls rozchodzi się od mózgowia i rdzenia, nerwy wyrastają ku obwodowi ———
  krokWejscia(dt) { const w = this.wejscie; if (!w) return false; w.t += dt; const x = Math.min(1, w.t / w.T); this.wejF = (1 - Math.pow(1 - x, 1.8)) * 1500; if (x >= 1) this.koniecWejscia(); return true; },
  wzW(e) { const f = this.wejF, g = ogr((f - e.D0) / Math.max(1, e.dl), 0, 1), W = this.wejB || (this.wejB = new Float32Array(this.wz.length)); W[e.nr] = Math.min(this.wzC[e.nr], g * (this.wzC[e.nr] > .5 ? 1 : 0)); return W; },
  koniecWejscia() { if (this.wejscie) { this.wejscie = null; this.wejF = null; this.napisy.trzeba = true; this.brud = true; this.zadanie(); } },
};
