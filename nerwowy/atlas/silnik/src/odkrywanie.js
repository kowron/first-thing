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
    const dr = Math.log(O.dorasta); for (const e of E) if (e) { const n = e.nr; let g = this.tryb !== 'uklad' && e.S.tryb !== this.tryb ? 0 : prog[n] < -5 ? 1 : sm(prog[n], prog[n] + dr, lm); if (this.wyb) { const r = this.rola[n]; if (r) g = 1; else if (e.poziom > 2 && !this.wyb.szeroko) g = Math.min(g, prog[n] < lm - .7 ? 1 : 0); } if (this.tylkoPnie && e.poziom > this.tylkoPnie) g = 0; this.wzC[n] = g; if (odRazu && this.wejF == null) { this.wz[n] = g; this.sN.ust(n, 0, g); } }
    this.lodWys = this.lodWys ? K.m > 1.9 : K.m > 2.2; this.tloCele(odRazu); this.dociagnij(); this.napisy.trzeba = true; this.glebia.nieaktualna();
  },
  odjechal() { const a = this.celS, c = this.K.cel; return !a || Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) * this.K.skala > 26; },
  /** krycie brył: warstwa + wyjątki po wyborze (unerwiane mięśnie, struktura-bryła) */
  tloCele(odRazu) {
    const w = this.warstwy, y = this.wyb, mi = y && y.miesnie, zmLod = this.lodOst !== this.lodWys; this.lodOst = this.lodWys;
    for (const B of this.bl.values()) {
      let s = w[B.war] || 'brak', wy = 0, pr = 0; if (y) { const swoj = mi && mi.has(B.k), sam = y.bryly && y.bryly.has(B.k); if (swoj || sam) { s = 'pelny'; wy = swoj ? 1 : .8; } else if (B.war === 'miesien' && s === 'pelny' && mi && mi.size) s = 'duch'; if (!swoj && !sam && B.war === 'mozg' && y.bryly && y.bryly.size) { s = s === 'brak' ? s : 'duch'; pr = 1; } }
      if (this.tryb !== 'uklad' && !(this.trybTlo && this.trybTlo(B))) s = B.war === 'skora' ? 'duch' : 'brak';
      B.kpC = s === 'pelny' ? 1 : 0; B.kdC = s === 'duch' ? 1 : 0; B.wC = wy; B.pC = pr; if (zmLod && B.lod[1]) B.zmLod = true; if (odRazu) { B.kp = B.kpC; B.kd = B.kdC; B.w = wy; B.p = pr; B.zmLod = true; }
    }
  },
  /** paczki potrzebne przy tym, co teraz widać: dokładniejsze kości, mięśnie, narządy, drobne nerwy okolicy */
  dociagnij() {
    const sp = this.D.spis; if (!sp || !this.gotoweWejscie()) return; const K = this.K, m = K.m, chce = [];
    for (const [n, p] of Object.entries(sp.paczki)) {
      if (this.gotowe.has(n) || this.wToku.has(n)) continue; if (p.tryb && p.tryb !== this.tryb) continue; const wid = !p.b || K.wKadrze(p.b), blisko = !p.b || Math.hypot(p.b[0] * (p.lustro && K.cel[0] < 0 ? -1 : 1) - K.cel[0], p.b[1] - K.cel[1], p.b[2] - K.cel[2]) < p.b[3] + 160 / Math.max(.4, m / 3);
      if (p.typ === 'nerwy') { if (m > (p.od || 1.5) && wid && blisko) chce.push([n, 1]); continue; }
      const war = (p.war || []).some(w => (this.warstwy[w] && this.warstwy[w] !== 'brak') || (w === 'kosc' && (this.warstwy.czaszka !== 'brak' || this.warstwy.kregoslup !== 'brak'))) || (this.wyb && this.wyb.pakMiesni && this.wyb.pakMiesni.has(n)); if (war && (!p.lod || (m > 1.75 && wid && blisko))) chce.push([n, p.lod ? 2 : 0]);
    }
    chce.sort((a, b) => a[1] - b[1]); for (const [n] of chce.slice(0, 2)) this.wczytaj(n).then(() => this.dociagnij(), () => {});
  },
  gotoweWejscie() { return this.D.spis.wejscie.every(n => this.gotowe.has(n)); },

  // ——— wejście: impuls rozchodzi się od mózgowia i rdzenia, nerwy wyrastają ku obwodowi ———
  krokWejscia(dt) { const w = this.wejscie; if (!w) return false; w.t += dt; const x = Math.min(1, w.t / w.T); this.wejF = (1 - Math.pow(1 - x, 1.8)) * 1500; if (x >= 1) this.koniecWejscia(); return true; },
  wzW(e) { const f = this.wejF, g = ogr((f - e.D0) / Math.max(1, e.dl), 0, 1), W = this.wejB || (this.wejB = new Float32Array(this.wz.length)); W[e.nr] = Math.min(this.wzC[e.nr], g * (this.wzC[e.nr] > .5 ? 1 : 0)); return W; },
  koniecWejscia() { if (this.wejscie) { this.wejscie = null; this.wejF = null; this.napisy.trzeba = true; this.brud = true; this.zadanie(); } },
};
