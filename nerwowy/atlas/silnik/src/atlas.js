// ATLAS UKŁADU NERWOWEGO – silnik. Składa klatkę obrazu, pilnuje stanu i udostępnia proste polecenia (opis: OPIS_TECHNICZNY.md).
import { Program, Siatka, Stan, Bufor, kontekst, liniowy, teksturaObrazu } from './gl.js';
import { KULE, KULA, teksturaKul } from './kule.js';
import { CienNerwow } from './cien.js';
import { Kamera, SRODEK, ogr, sm } from './kamera.js';
import { Rury, PROGRAMY, KOL_STANU, os, zwezenie } from './rury.js';
import { Paczka, PROGRAMY_B, KOL_BRYL } from './bryly.js';
import { Przekroj } from './przekroj.js';
import { Tlo, Linie } from './tlo.js';
import { Paczki, rozpakujNerwy, rozpakujBryly } from './dane.js';
import { WYGLAD, naloz, urzadzenie } from './wyglad.js';
import { Wybor } from './wybor.js';
import { Odkrywanie } from './odkrywanie.js';
import { Napisy } from './napisy.js';
import { Glebia } from './glebia.js';

// czaszka i kręgosłup to osobne warstwy: wystarczy je ustawić na „duch”, żeby było widać mózgowie i rdzeń
const CZASZKA = /^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|nosowa|podniebienna|jarzmowa)|malzowina-dolna|lemiesz|szczeka|zuchwa|zeby-|malzowina-uszna|chrzastki-nosa)/, KREGOSLUP = /^(kreg-|krazki-|kosc-krzyzowa)/, KLATKA = /^(zebro-|chrzastka-zebrowa|chrzastki-zebrowe|rekojesc-mostka|trzon-mostka|mostek|wyrostek-mieczykowaty)/;
export const WARSTWY = { kosc: ['kosc', 'chrzastka'], miesien: ['miesien', 'sciegno'], narzad: ['narzad', 'zenskie'], naczynie: ['zyla', 'naczynie'], mozg: ['mozg', 'rdzen'], oko: ['oko'], skora: ['skora'] };
const WARSTWA = Object.fromEntries(Object.entries(WARSTWY).flatMap(([w, g]) => g.map(x => [x, w])));
const MAKS_NERWOW = 6000, MAKS_BRYL = 1400;
const kopia = x => JSON.parse(JSON.stringify(x));

export class Atlas {
  constructor(el, o = {}) {
    this.el = el; this.o = o; this.na = o.na || {}; this.W = naloz(kopia(WYGLAD), o.wyglad || {}); this.bez = matchMedia('(prefers-reduced-motion: reduce)').matches; el.classList.add('an'); this.plotno = document.createElement('canvas'); this.plotno.className = 'an-plotno'; el.prepend(this.plotno);
    this.D = { st: new Map(), E: [], para: [], spis: null, grupy: new Map() }; this.okol = null; this.sk = null; this.okM = 1; this.paczki = new Paczki(o.baza || 'paczki/', o.wersja); this.gotowe = new Set(); this.wToku = new Map(); this.bl = new Map(); this.pakiB = []; this.rury = []; this.tryb = o.tryb || 'uklad';
    this.wz = new Float32Array(MAKS_NERWOW); this.wzC = new Float32Array(MAKS_NERWOW); this.prz = new Float32Array(MAKS_NERWOW); this.przC = new Float32Array(MAKS_NERWOW); this.wyr = new Float32Array(MAKS_NERWOW); this.wyrC = new Float32Array(MAKS_NERWOW); this.naj = new Float32Array(MAKS_NERWOW); this.najC = new Float32Array(MAKS_NERWOW); this.odM = new Float32Array(MAKS_NERWOW); this.doM = new Float32Array(MAKS_NERWOW); this.rola = new Uint8Array(MAKS_NERWOW);
    this.warstwy = { ...this.W.warstwy, ...(o.warstwy || {}) }; this.wyb = null; this.brud = true; this.klatek = 0; this.czasy = []; this.oknoS = 0; this.oknoC = 0; this.imp = null; this.tnie = null;
    this.stworzGL();
    this.K = new Kamera(el, {
      zadanie: () => this.zadanie(), klik: (p, typ, dwa, cel, lot) => this.klik(p, typ, dwa, cel, lot), najazd: (p, e) => this.najazd(p, e), poczatek: () => { this.koniecWejscia(); this.na.gest && this.na.gest(); }, nacisk: p => this.nacisk(p),
      oddal: () => this.oddal(), lupa: (p, wyb) => this.lupa(p, wyb), wlasny: () => { this.kadr = this.ostKadr = null; }, punktPod: (x, y) => this.punktPod(x, y), osObrotu: () => this.osObrotu(),
    }); this.K.bezRuchu = this.bez; this.K.el0 = this.W.kamera.el;
    this.napisy = new Napisy(this); this.glebia = new Glebia(this); this.motyw(o.motyw || this.W.motyw, true); this.rozmiar();
    if (typeof ResizeObserver === 'function') { this.ob = new ResizeObserver(() => this.rozmiar()); this.ob.observe(el); } document.addEventListener('visibilitychange', this.fWid = () => { if (!document.hidden) this.zadanie(); });
    if (o.stan) this.ustaw(o.stan); else if (!this.bez && o.wejscie !== false) { this.K.az = this.W.kamera.az - 40; this.K.elw = this.W.kamera.el; this.K.licz(); } else { this.K.az = this.W.kamera.az; this.K.elw = this.W.kamera.el; this.K.licz(); }
    this.zadanie();
  }

  // ——— karta graficzna ———
  stworzGL() {
    const gl = this.gl = kontekst(this.plotno, { zachowaj: this.o.zachowaj }); this.P = {}; for (const [n, [vs, fs, d, a]] of Object.entries({ ...PROGRAMY, ...PROGRAMY_B })) this.P[n] = new Program(gl, n, vs, fs, d, a);
    this.sN = new Stan(gl, MAKS_NERWOW, KOL_STANU); this.sB = new Stan(gl, MAKS_BRYL, KOL_BRYL); this.tlo = new Tlo(gl); this.linie = new Linie(gl); this.prze = new Przekroj(gl); this.kule = teksturaObrazu(gl); this.kuleM = 0; this.kuleZ = null; this.cien = new CienNerwow(gl); this.pusta = teksturaObrazu(gl); this.maska = null; gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.vertexAttrib1f(4, -1); gl.vertexAttrib4f(3, 0, 0, 0, 0);
    this.plotno.addEventListener('webglcontextlost', this.fUtr = e => { e.preventDefault(); this.utrata = true; cancelAnimationFrame(this.raf); this.raf = 0; });
    this.plotno.addEventListener('webglcontextrestored', this.fWr = () => { this.odtworz(); });
  }
  /** po utracie karty graficznej (częste na tabletach po uśpieniu) wszystko buduje się od nowa z danych, które już są w pamięci */
  async odtworz() {
    const byly = [...this.gotowe]; this.plotno.removeEventListener('webglcontextlost', this.fUtr); this.plotno.removeEventListener('webglcontextrestored', this.fWr); this.gotowe.clear(); this.wToku.clear(); this.bl.clear(); this.pakiB = []; this.rury = []; this.maska = null; this.D.E = []; this.D.para = []; this.D.kolej = null; this.D.prog = null; this.D.wpad = []; this.D.gal = []; const wyb = this.wyb && [this.wyb.klucz, this.wyb.str]; this.wyb = null; this.rola.fill(0); this.wyrC.fill(0); this.oknoC = this.oknoS = 0; for (const S of this.D.st.values()) { S.nry = { L: [], P: [], S: [] }; S.jest = false; } this.utrata = false;
    this.stworzGL(); this.barwy(); this.napisy.wyczysc(); this.glebia.zeruj(); this.rozmiar(true); for (const n of byly) await this.wczytaj(n); if (wyb) await this.wybierz(wyb[0], { str: wyb[1], lot: false, cicho: true }); this.przelicz(true); this.zadanie();
  }

  // ——— dane ———
  /** pierwsze wejście: spis, nerwy i lekkie ciało; reszta dociąga się sama, gdy jest potrzebna */
  async otworz() {
    const [, sp] = await this.paczki.wez('spis'); this.D.spis = sp; for (const s of sp.st) { const k = s.cz != null ? s.id + '#' + s.cz : s.id; if (!this.D.st.has(k)) this.D.st.set(k, { klucz: k, ...s, nry: { L: [], P: [], S: [] }, dzieci: new Set(), rodzice: s.od || [] }); }
    const kl = sp.st.map(s => (s.cz != null ? s.id + '#' + s.cz : s.id)); for (const g of sp.gr || []) this.D.grupy.set(g.id, { klucz: g.id, ...g, cz: undefined, grupa: true, czl: g.cz.map(i => kl[i]) });
    this.gdzieBryla = new Map(); for (const [n, p] of Object.entries(sp.paczki)) if (p.typ === 'bryly') for (const id of p.id || []) { const a = this.gdzieBryla.get(id) || []; a.push(n); this.gdzieBryla.set(id, a); }
    await Promise.all(sp.wejscie.map(n => this.wczytaj(n))); this.start(); return this;
  }
  start() { if (this.o.zanim) this.o.zanim(this); this.K.lnS = Math.log(this.K.calosc()); if (!this.bez && this.o.wejscie !== false && !this.o.stan) { this.wejscie = { t: 0, T: this.W.ruch.wejscie }; this.K.lec({ az: this.W.kamera.az, el: this.W.kamera.el, cel: SRODEK, skala: this.K.calosc(), cal: true }, this.W.ruch.wejscie * 1.15); } this.przelicz(true); this.na.gotowe && this.na.gotowe(this); this.tZap = setTimeout(() => this.zapas(), 2600); }
  /** w wolnej chwili dociąga małe paczki nerwów, żeby wejście w okolicę nie musiało na nie czekać */
  zapas() { if (this.koniec) return; const sp = this.D.spis, n = Object.keys(sp.paczki).find(k => sp.paczki[k].typ === 'nerwy' && !this.gotowe.has(k) && !this.wToku.has(k) && (!sp.paczki[k].tryb || sp.paczki[k].tryb === this.tryb)); if (!n) return; const dalej = () => { this.tZap = setTimeout(() => this.zapas(), 500); }; if (this.K.wRuchu() || this.K.pal.size || document.hidden || this.ukryty) dalej(); else this.wczytaj(n).then(dalej, () => {}); }
  wczytaj(n) {
    if (this.gotowe.has(n)) return Promise.resolve(); if (this.wToku.has(n)) return this.wToku.get(n);
    const p = (async () => {
      try {
        const q = await this.paczki.wez(n); if (this.koniec) return; const typ = q[1].typ;
        if (typ === 'nerwy') { const L = await rozpakujNerwy(q, this.D); if (this.koniec) return; this.D.zmiana = true; this.wezly(); this.rury.push(new Rury(this.gl, L, this.D.E)); for (const e of L) this.stanOdcinka(e); if (this.wyb) this.pokazWybor(); else this.przygas(); }
        else if (typ === 'bryly') { const d = await rozpakujBryly(q); if (this.koniec) return; const nr0 = this.pakiB.reduce((a, p) => a + p.ob.length, 0), P = new Paczka(this.gl, n, d, nr0); P.lod = q[1].lod || 0; this.pakiB.push(P); for (const o of P.ob) this.dodajBryle(o, P); }
        this.gotowe.add(n); this.wToku.delete(n); this.przelicz(); this.brud = true; this.glebia.nieaktualna(); this.na.paczka && this.na.paczka(n); this.zadanie();
      } catch (e) { this.wToku.delete(n); this.blad(e); throw e; }
    })(); this.wToku.set(n, p); p.catch(() => {}); return p;
  }
  /** odległość każdego odcinka od ośrodkowego układu nerwowego (impuls i animacja wejścia) oraz lista odcinków wpadających do innych */
  wezly() {
    const E = this.D.E, wpad = this.D.wpad = [], gal = this.D.gal = []; for (const e of E) if (e) { e.D0 = -1; e.R = (e.odN >= 0 && E[e.odN]) || null; if (e.kon && e.doN >= 0) (wpad[e.doN] || (wpad[e.doN] = [])).push(e.nr); if (e.odN >= 0) (gal[e.odN] || (gal[e.odN] = [])).push(e.nr); }
    const licz = (e, gl) => { if (e.D0 >= 0 || gl > 60) return Math.max(0, e.D0); e.D0 = 0; const R = e.odN >= 0 && E[e.odN]; if (R) e.D0 = licz(R, gl + 1) + R.dl * e.odU; else if (wpad[e.nr]) e.D0 = Math.max(...wpad[e.nr].map(n => licz(E[n], gl + 1) + E[n].dl)); return e.D0; }; for (const e of E) if (e) licz(e, 0);
  }
  stanOdcinka(e) {
    const s = this.sN, n = e.nr, w = this.W.motywy[this.mot].nerwy, S = e.S, auto = /[wp]/.test(S.wlokna || '') && !/[rc]/.test(S.wlokna || ''); let b = w.barwa;
    if (w.wedlug === 'wlokna') { const v = S.wlokna || 'rc', r = v.includes('r'), c = v.includes('c'); b = v === 's' ? w.wlokna.smakowe : r && c ? w.wlokna.mieszane : r ? w.wlokna.ruchowe : c ? w.wlokna.czuciowe : v.includes('p') ? w.wlokna.przywspolczulne : v.includes('w') ? w.wlokna.wspolczulne : w.wlokna.mieszane; } else if (S.rodzaj === 'zwoj') b = w.zwoje; else if (auto) b = w.autonomiczne;
    const kul = this.W.kule.wlaczone && this.kuleM, zl = b === w.barwa || (auto && b === w.autonomiczne), k = kul && zl ? liniowy(auto ? this.W.kule.nerwAutonomiczny : '#FFFFFF') : kul && S.rodzaj === 'zwoj' ? [1, 1, 1] : liniowy(b); s.ust(n, 11, zl ? KULA.zloto : S.rodzaj === 'zwoj' ? KULA.ametyst : KULA.porcelana); s.ust(n, 0, this.wz[n]); s.ust(n, 1, this.prz[n]); s.ust(n, 2, this.wyr[n]); s.ust(n, 3, this.naj[n]); for (let i = 0; i < 3; i++) s.ust(n, 4 + i, k[i]); s.ust(n, 7, -1); s.ust(n, 8, 0); s.ust(n, 9, e.dl); s.ust(n, 10, this.W.grubosc.poziomy[e.poziom] || 1); s.ust(n, 12, e.dl); s.ust(n, 13, e.kon === 0 ? 1 : 0); s.ust(n, 14, e.pocz === 0 ? 1 : 0); s.ust(n, 15, zwezenie(e));
  }
  dodajBryle(o, P) {
    const k = o.id + '|' + o.str; let B = this.bl.get(k); if (!B) { B = { k, id: o.id, str: o.str, n: o.n, la: o.la, g: o.g, war: CZASZKA.test(o.id) ? 'czaszka' : KREGOSLUP.test(o.id) ? 'kregoslup' : KLATKA.test(o.id) ? 'klatka' : WARSTWA[o.g] || 'narzad', mat: o.mat, wl: P.nazwa.startsWith('bryly-'), b: o.b, kp: 0, kd: 0, w: 0, p: 0, kpC: 0, kdC: 0, wC: 0, pC: 0, lod: [] }; this.bl.set(k, B); } B.lod[P.lod] = o; o.B = B; B.zmLod = true; this.stanBryly(o);
  }
  stanBryly(o) {
    const s = this.sB, n = o.nr, T = this.W.motywy[this.mot].bryly, m = T[o.mat] || T[o.g] || T.narzad, q = this.W.kule, kul = q.wlaczone && this.kuleM, km = T[o.mat] ? o.mat : o.g, b = liniowy(kul ? q.barwy[km] || '#FFFFFF' : m.barwa), c = kul ? [1, 3, 5].map(i => parseInt(m.cien.slice(i, i + 2), 16) / 255) : liniowy(m.cien), sc = liniowy(m.sciegno || '#ffffff'); for (let i = 0; i < 3; i++) { s.ust(n, 4 + i, b[i]); s.ust(n, 8 + i, c[i]); s.ust(n, 12 + i, sc[i]); } s.ust(n, 7, m.polysk); s.ust(n, 11, m.chropowatosc); s.ust(n, 15, (m.sciegno && o.pak && (o.g === 'miesien' || o.g === 'sciegno') ? 1 : 0) + 2 * KULA[q.material[km] || 'porcelana']);
  }
  blad(e) { if (this.na.blad) this.na.blad(e); else console.error(e); }

  // ——— wygląd ———
  /** zmiana ustawień wyglądu na żywo; bez argumentu zwraca bieżące */
  wyglad(z) { if (!z) return this.W; naloz(this.W, z); if (z.warstwy) Object.assign(this.warstwy, z.warstwy); this.barwy(); this.napisy.styl(); this.rozmiar(true); this.przelicz(); this.brud = true; this.zadanie(); return this.W; }
  motyw(m, odRazu) { if (!m) return this.mot; this.mot = this.W.motywy[m] ? m : 'dzien'; this.el.classList.toggle('an-dzien', this.mot === 'dzien'); this.el.classList.toggle('an-noc', this.mot === 'noc'); this.barwy(); if (this.napisy) this.napisy.styl(); this.na.motyw && this.na.motyw(this.mot); if (!odRazu) this.zadanie(); return this.mot; }
  barwy() {
    const m = this.W.motywy[this.mot], n = m.nerwy, L = liniowy, d = m.duch, s = m.duchSkory; this.uTlo = { srodek: L(m.tlo.srodek), brzeg: L(m.tlo.brzeg), promien: m.tlo.promien, cien: L(m.tlo.cien), cienMoc: m.tlo.cienMoc };
    this.uSw = { uSwiatlo: m.swiatlo.kier, uSwiatlo2: m.swiatlo.kier2, uNiebo: L(m.swiatlo.niebo), uZiemia: L(m.swiatlo.ziemia), uJasn: m.swiatlo.jasnosc * 1.15, uJasnB: m.swiatlo.jasnosc };
    this.uNe = { ...this.uSw, uKuleM: this.W.kule.wlaczone ? this.kuleM : 0, uNoc: this.mot === 'noc' ? 1 : 0, uWyrozn: L(m.wybrany.barwa), uPrzygas: L(m.przygaszone.barwa), uPrzygM: m.przygaszone.moc, uBladeA: m.przygaszone.krycie, uCienN: L(n.cien).map((v, i) => Math.min(1.6, v / Math.max(.05, L(n.barwa)[i]))), uPolysk: n.polysk, uChrop: n.chropowatosc, uBrzeg: n.brzeg, uObrysM: n.obrys, uWlokna: n.wlokienka, uWlGest: n.wlokienkaGestosc, uPrzezA: m.przezKosc.krycie, uPrzezK: m.przezKosc.kreski, uImpB: L(m.impuls.barwa), uImpD: m.impuls.dlugosc, uPoswB: L(m.wybrany.poswiata), uPoswM: m.wybrany.poswiataMoc };
    this.uBr = { ...this.uSw, uAO: m.cienWZaglebieniach, uKrzyw: m.krzywizna, uBrzegB: m.brzeg, uWyroznB: L(m.wyroznionaBryla.barwa), uWyroznM: m.wyroznionaBryla.moc, uPrzygasB: L(m.przygaszonaBryla.barwa), uPrzygasM: m.przygaszonaBryla.moc, uKuleM: this.W.kule.wlaczone ? this.kuleM : 0, uObszarB: L(m.obszarSkory.barwa), uObszarW: m.obszarSkory.krycie };
    this.cienNb = [1, 3, 5].map(i => parseInt(m.cienNerwu.barwa.slice(i, i + 2), 16) / 255);
    this.uDu = { uDuch: [d.krycieSrodka, d.krycieBrzegu, d.ostrosc, 0], uDuchB: L(d.barwa), uDuchBrz: L(d.brzeg), uDuchBarwa: d.barwaBryly, uDuchSw: d.swiatlo }; this.uDs = { uDuch: [s.krycieSrodka, s.krycieBrzegu, s.ostrosc, 0], uDuchB: L(s.barwa), uDuchBrz: L(s.brzeg), uDuchBarwa: s.barwaBryly, uDuchSw: s.swiatlo };
    for (const e of this.D.E) if (e) this.stanOdcinka(e); for (const P of this.pakiB) for (const o of P.ob) this.stanBryly(o); this.wczytajKule(); if (this.wyb) this.pokazWybor(); this.brud = true;
  }
  /** kule materiałowe bieżącego motywu; dopóki się nie wczytają (chwila), działa zwykłe cieniowanie */
  wczytajKule() { const z = this.W.kule.wlaczone && KULE[this.mot]; if (!z || this.kuleZ === z) return; this.kuleZ = z; teksturaKul(this.gl, z).then(t => { if (this.koniec || this.kuleZ !== z) return; this.gl.deleteTexture(this.kule); this.kule = t; this.kuleM = 1; this.barwy(); this.zadanie(); }, () => {}); }
  /** jak pokazać warstwy tła: {kosc:'pelny'|'duch'|'brak', miesien:…, narzad:…, naczynie:…, mozg:…, oko:…, skora:…} */
  /** …można też podać pojedynczą bryłę, np. {obojczyk:'duch'}; zmiana całej warstwy kasuje takie wyjątki */
  tloCiala(z) { if (z) { for (const k of Object.keys(this.warstwy)) if (!(k in z)) { const B = this.bl.get(k + '|L') || this.bl.get(k + '|S'); if (B && B.war in z && z[B.war] !== this.warstwy[B.war]) delete this.warstwy[k]; } Object.assign(this.warstwy, z); this.dociagnij(); this.przelicz(); this.na.warstwy && this.na.warstwy({ ...this.warstwy }); this.zadanie(); } return { ...this.warstwy }; }
  /** przekrój: {n:[x,y,z], d} (znika strona, w którą pokazuje n) · {os:'x'|'y'|'z', poz:mm, strona:1|-1} · null */
  przekroj(p) { let q = p; if (p && p.os) { const i = 'xyz'.indexOf(p.os), s = p.strona || 1, n = [0, 0, 0]; n[i] = s; q = { n, d: -s * p.poz, nerwy: p.nerwy }; } this.tnie = q ? { ...q, wej: p } : null; this.prze.ustaw(q); this.glebia.nieaktualna(); this.napisy.trzeba = true; this.brud = true; this.zadanie(); return this.tnie; }
  /** okno: czy to, co zasłania wybrany nerw, ma przygasać */
  okno(tak) { if (tak != null) { this.W.okno.wlaczone = !!tak; this.oknoC = tak && this.wyb ? 1 : 0; this.zadanie(); } return this.W.okno.wlaczone; }

  // ——— rozmiar i jakość ———
  rozmiar(wymus) {
    if (this.koniec || this.utrata) return; this.ukryty = !this.el.clientWidth || !this.el.clientHeight; if (this.ukryty) return; const W = this.el.clientWidth, H = this.el.clientHeight, d = Math.min(window.devicePixelRatio || 1, this.W.jakosc.gestosc); if (!wymus && W === this.K.W && H === this.K.H && d === this.dprM) { this.brud = true; this.zadanie(); return; } this.dprM = d; this.urz = this.o.urzadzenie || urzadzenie(W, H); this.el.dataset.urz = this.urz; this.K.rozmiar(W, H); this.ustGestosc(d); if (this.napisy) this.napisy.rozmiar(); if (this.glebia) this.glebia.rozmiar(); this.przelicz(); this.brud = true; this.na.rozmiar && this.na.rozmiar(this.urz); this.zadanie();
    // obrót tabletu: okolica i wybrany nerw układają się w nowym kadrze, chyba że ktoś już sam przesunął obraz
    const st = W / H, by = this.stosunek; this.stosunek = st; if (by && Math.abs(Math.log(st / by)) > .25) { if (this.wyb && this.ostKadr) this.kadruj({ ...this.ostKadr.o, skad: 'spis' }); else if (!this.wyb && this.kadr) this.lec(this.kadr, 500); }
  }
  ustGestosc(d) { d = Math.round(d * 20) / 20; const w = Math.max(1, Math.round(this.K.W * d)), h = Math.max(1, Math.round(this.K.H * d)); this.dpr = d; if (this.plotno.width !== w || this.plotno.height !== h) { this.plotno.width = w; this.plotno.height = h; } this.brud = true; }
  /** gdy klatki trwają za długo, na czas ruchu spada gęstość pikseli; po zatrzymaniu obraz wraca do pełnej ostrości */
  pomiar(dt) {
    const J = this.W.jakosc; if (dt > 4 && dt < 200) { this.czasy.push(dt); if (this.czasy.length > 14) this.czasy.shift(); } if (this.czasy.length < 9) return; const s = this.czasy.slice().sort((a, b) => a - b)[this.czasy.length >> 1], t = performance.now(); if (t - (this.tJ || 0) < 260) return;
    if (s > J.celMs * 1.18 && this.dpr > J.najmniej) { this.dprR = Math.max(J.najmniej, this.dpr * Math.max(.72, Math.sqrt(J.celMs / s))); this.ustGestosc(this.dprR); this.tJ = t; this.czasy.length = 0; } else if (s < J.celMs * .62 && this.dpr < Math.min(this.dprM, J.gestoscWRuchu) - .04) { this.dprR = Math.min(this.dprM, this.dpr * 1.12); this.ustGestosc(this.dprR); this.tJ = t; this.czasy.length = 0; }
  }

  // ——— klatka ———
  zadanie() { if (!this.raf && !this.koniec && !this.utrata && !this.ukryty) this.raf = requestAnimationFrame(t => this.klatka(t)); }
  klatka(t) {
    this.raf = 0; if (this.koniec || this.utrata || document.hidden) return; const dt = ogr(t - (this.tO || t - 16), 1, 60), czysta = t - (this.tO || 0); this.tO = t; const p0 = performance.now(); let zywe = false;
    const ruch = this.K.krok(dt); if (ruch || this.K.gestem) { this.K.gestem = false; this.brud = true; zywe = zywe || ruch; this.tRuch = t; if ((this.wezS !== this.K.skala || this.odjechal()) && (!ruch && !this.K.pal.size || t - (this.tPrzel || 0) > 70)) { this.tPrzel = t; this.przelicz(); } else if (this.wezS !== this.K.skala) zywe = true; }
    if (this.krokWejscia(dt)) zywe = true; if (this.krokStanow(dt)) { zywe = true; this.brud = true; } if (this.krokImpulsu(dt)) { zywe = true; this.brud = true; }
    if (this.napisy.krok(dt, t)) zywe = true;
    // dokładne siatki nerwów powstają po trochu, dopiero gdy kamera jest blisko
    this.lekko = this.K.skala * this.dprM < this.W.jakosc.lekkaSiatka; if (!this.lekko && !this.wejscie) { const kl = czysta < 900 ? czysta : 16, ms = this.K.wRuchu() || this.K.pal.size ? ogr(kl * .1, 2, 6) : ogr(kl * .6, 10, 160); let zost = ms; for (const R of this.rury) { const s = performance.now(); if (R.dokladaj(this.K, this.wzC, zost, this.K.skala * this.dprM)) { zywe = true; this.brud = true; break; } const d = performance.now() - s; if (d > .5) this.brud = true; zost -= d; if (zost < 1) { zywe = true; break; } } }
    const wRuchu = this.K.wRuchu() || this.K.pal.size > 0 && this.K.ruszone; if (wRuchu && czysta < 200) this.pomiar(czysta); else if (!wRuchu && !zywe) { this.czasy.length = 0; if (this.dpr < this.dprM - .01 && !this.K.pal.size) { clearTimeout(this.tO2); this.tO2 = setTimeout(() => { if (!this.K.wRuchu() && !this.K.pal.size) { this.ustGestosc(this.dprM); this.zadanie(); } }, 140); } }
    if (this.brud) { this.rysuj(); this.brud = false; this.klatek++; this.na.kamera && this.na.kamera(this.K); } this.msJS = performance.now() - p0;
    if (zywe || this.K.wRuchu()) this.zadanie(); else { this.tO = 0; if (!this.K.pal.size) { if (this.dociag) this.dociagnij(); this.spoczynek(); } this.glebia.zaplanuj(); }
  }
  krokStanow(dt) {
    const f = 1 - Math.exp(-dt / (this.bez ? 1 : 130)), fw = 1 - Math.exp(-dt / (this.bez ? 1 : 210)), s = this.sN; let r = false; const E = this.D.E;
    const daz = (A, C, n, k, kol) => { const d = C[n] - A[n]; if (d === 0) return; A[n] = Math.abs(d) < .004 ? C[n] : A[n] + d * k; s.ust(n, kol, A[n]); r = true; };
    for (let n = 0; n < E.length; n++) if (E[n]) { daz(this.wz, this.wejF != null ? this.wzW(E[n]) : this.wzC, n, this.wejF != null ? 1 : fw, 0); daz(this.prz, this.przC, n, f, 1); daz(this.wyr, this.wyrC, n, f, 2); daz(this.naj, this.najC, n, f * 1.6 > 1 ? 1 : f * 1.6, 3); }
    const fb = 1 - Math.exp(-dt / (this.bez ? 1 : this.W.ruch.warstwa / 3.2)), b = this.sB; for (const B of this.bl.values()) { let z = false; for (const [a, c] of [['kp', 'kpC'], ['kd', 'kdC'], ['w', 'wC'], ['p', 'pC']]) { const d = B[c] - B[a]; if (d) { B[a] = Math.abs(d) < .006 ? B[c] : B[a] + d * fb; z = true; } } if (z || B.zmLod) { r = true; B.zmLod = false; const akt = this.lodDla(B); for (const o of B.lod) if (o) { const j = o === akt; b.ust(o.nr, 0, j ? B.kp : 0); b.ust(o.nr, 1, B.w); b.ust(o.nr, 2, B.p); b.ust(o.nr, 3, j ? B.kd : 0); } } }
    const d = this.oknoC - this.oknoS; if (d) { this.oknoS = Math.abs(d) < .01 ? this.oknoC : this.oknoS + d * f; r = true; } if (r) this.napisy.trzeba = true; return r;
  }
  lodDla(B) { return (this.lodWys && B.lod[1]) || B.lod[0] || B.lod[1]; }

  rysuj() {
    const { gl, K, P, uNe, uBr } = this; this.sN.wyslij(); this.sB.wyslij(); const w = this.plotno.width, h = this.plotno.height, px = K.f, prz = this.prze.uni, sel = this.wyb && this.oknoS > .01 && this.wyb.b; this.wywolan = 0; Siatka.trojkaty = 0;
    // głębokości wokół wybranego nerwu (okno i mapa głębi)
    let zakr = [K.D - 400, K.D + 400]; if (sel) { const g = K.glebokosc(sel), r = sel[3] + 30; zakr = [g - r, g + r]; if (!this.maska || Math.abs(this.maska.w - Math.ceil(K.W / 5)) > 1 || Math.abs(this.maska.h - Math.ceil(K.H / 5)) > 1) { if (this.maska) this.maska.zwolnij(); this.maska = new Bufor(gl, Math.ceil(K.W / 5), Math.ceil(K.H / 5)); gl.bindTexture(gl.TEXTURE_2D, this.maska.tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.maska.f); gl.viewport(0, 0, this.maska.w, this.maska.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); P.maska.uzyj().daj({ ...uNe, ...prz, uTnijM: 0, uPV: K.PV, uV: K.V, uStan: this.sN.tex, uPx: px / 5, uMinPx: 1, uGrub: 1, uObwodka: this.W.okno.promienPx[this.urz] / 5, uZakres: zakr }); this.nerwy(P.maska, n => this.wyr[n] > .3); }
    // miękki cień nerwów na kościach; na całej postaci byłby cieńszy niż piksel, więc go nie liczymy
    const pMm = K.skala * this.dpr, mc = this.W.jakosc.cienNerwu ? sm(.85, 1.7, pMm) * this.W.motywy[this.mot].cienNerwu.moc : 0; let cien = 0; if (mc > 0 && this.cien.ok) for (const B of this.bl.values()) if (B.kp > .5) { cien = mc; break; }
    if (cien && !this.cien.licz(w, h, K, ogr(5.5 * pMm, 2, 30), () => { P.glebiaN.uzyj().daj({ ...uNe, ...prz, uPV: K.PV, uV: K.V, uStan: this.sN.tex, uPx: px * this.dpr / 2, uMinPx: this.W.grubosc.minPx[this.urz] * this.dpr / 2, uGrub: this.W.grubosc.mnoznik, uObwodka: 0 }); const l = this.lekko; this.lekko = true; this.nerwy(P.glebiaN); this.lekko = l; })) cien = 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); this.tlo.rysuj(K, this.uTlo);
    const wsp = { ...prz, uPV: K.PV, uV: K.V }, uB = { ...uBr, ...wsp, uStan: this.sB.tex, uKule: this.kule, uCienT: cien ? this.cien.tex : this.pusta, uCienD: K.D, uCienNe: cien, uCienNb: this.cienNb, uMaska: this.maska && sel ? this.maska.tex : this.pusta, uOkno: sel ? this.oknoS * this.W.okno.moc : 0, uZakres: zakr, uEkran: [w, h], uObszarK: this.W.motywy[this.mot].obszarSkory.obrysPx * this.dpr, uObszarM: this.obszarS > .01 ? this.obszarS * this.W.motywy[this.mot].obszarSkory.moc : 0 };
    // 1. bryły pełne (gdy działa „okno” albo coś się pojawia – przezroczystość przez pokrycie próbek, bez sortowania)
    const przy = sel ? B => Math.hypot(B.b[0] - sel[0], B.b[1] - sel[1], B.b[2] - sel[2]) < B.b[3] + sel[3] + 25 : () => false, wOknie = sel ? this.listaBryl(B => B.kp > .002 && przy(B)) : [];
    const pel = this.listaBryl(B => B.kp >= .995 && !przy(B)), prze = this.listaBryl(B => B.kp > .002 && (B.kp < .995 || przy(B))); if (this.tnie) gl.disable(gl.CULL_FACE);
    if (pel.length) { P.bryly.uzyj().daj(uB); this.bryly(P.bryly, pel); } if (prze.length) { gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); P.brylyOkno.uzyj().daj(uB); this.bryly(P.brylyOkno, prze); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
    if (this.tnie) { gl.enable(gl.CULL_FACE); this.zamknijCiecie(pel.concat(prze), wsp); }
    // 2. nerwy: najpierw odcinki schowane za bryłami (blado), potem widoczne
    const mn = this.W.grubosc, uN = { ...uNe, ...wsp, uTnijM: this.tnie && this.tnie.nerwy === 'cale' ? 0 : prz.uTnijM, uStan: this.sN.tex, uPx: px * this.dpr, uMinPx: mn.minPx[this.urz] * this.dpr, uGrub: mn.mnoznik, uObwodka: 0, uObrysG: this.W.motywy[this.mot].nerwy.obrysPx * this.dpr, uKule: this.kule, uImp: this.imp ? this.imp.s : 0, uImpM: this.imp ? this.imp.m * this.W.motywy[this.mot].impuls.moc : 0 };
    const bl = (a = gl.SRC_ALPHA, b = gl.ONE_MINUS_SRC_ALPHA) => { gl.enable(gl.BLEND); gl.blendFuncSeparate(a, b, gl.ZERO, gl.ONE); gl.depthMask(false); }, kb = () => { gl.disable(gl.BLEND); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); };
    if (uNe.uPrzezA > .01 && (pel.length || prze.length)) { bl(); gl.depthFunc(gl.GREATER); P.nerwyPrzez.uzyj().daj(uN); const l = this.lekko; this.lekko = l || K.skala * this.dpr < 9; this.nerwy(P.nerwyPrzez); this.lekko = l; kb(); }
    if ((this.wyb || this.sk) && uNe.uBladeA < .98) { P.nerwy.uzyj().daj(uN); this.nerwy(P.nerwy, n => this.przC[n] < .5 || this.prz[n] < .5); bl(); P.nerwyBlade.uzyj().daj(uN); this.nerwy(P.nerwyBlade, n => !(this.przC[n] < .5 || this.prz[n] < .5)); kb(); } else { P.nerwy.uzyj().daj(uN); this.nerwy(P.nerwy); }
    if (this.wyb && uNe.uPoswM > .01) { bl(); gl.disable(gl.DEPTH_TEST); P.poswiata.uzyj().daj({ ...uN, uObwodka: this.W.motywy[this.mot].wybrany.poswiataPx * this.dpr, uObrysG: 0 }); this.nerwy(P.poswiata, n => this.wyr[n] > .01); gl.enable(gl.DEPTH_TEST); kb(); P.nerwy.uzyj().daj(uN); gl.depthFunc(gl.LEQUAL); this.nerwy(P.nerwy, n => this.wyr[n] > .01); }
    // 3. szkło w „oknie” wokół wybranego nerwu, potem duchy, od wewnątrz na zewnątrz; z każdej warstwy tylko najbliższa powierzchnia
    if (wOknie.length) { gl.colorMask(false, false, false, false); P.szkloPuste.uzyj().daj(uB); this.bryly(P.szkloPuste, wOknie); gl.colorMask(true, true, true, true); bl(); gl.depthFunc(gl.LEQUAL); P.szklo.uzyj().daj({ ...uB, ...this.uDu }); this.bryly(P.szklo, wOknie); kb(); }
    for (const war of ['mozg', 'kregoslup', 'klatka', 'kosc', 'czaszka', 'naczynie', 'narzad', 'oko', 'miesien', 'skora']) {
      const L = this.listaBryl(B => B.kd > .004 && B.war === war); if (!L.length) continue; if (this.tnie) gl.disable(gl.CULL_FACE); gl.colorMask(false, false, false, false); P.pusty.uzyj().daj(uB); this.bryly(P.pusty, L); gl.colorMask(true, true, true, true);
      bl(); gl.depthFunc(gl.LEQUAL); P.duch.uzyj().daj({ ...uB, ...(war === 'skora' ? this.uDs : this.uDu) }); this.bryly(P.duch, L); kb(); if (this.tnie) gl.enable(gl.CULL_FACE);
    }
    // 4. odnośniki napisów
    this.linie.czysc(); this.napisy.linie(this.linie, this.dpr); this.linie.rysuj(w, h); this.trKl = Siatka.trojkaty;
  }
  /** bryły do narysowania: [paczka, zakresy, uObszar] */
  listaBryl(war) { const W = [], T = this.tnie && this.prze.uni.uTnij; for (const P of this.pakiB) { const Z = []; for (const o of P.ob) { const B = o.B; if (this.lodDla(B) !== o || !war(B) || !this.K.wKadrze(o.b)) continue; if (T && T[0] * o.b[0] + T[1] * o.b[1] + T[2] * o.b[2] + T[3] > o.b[3]) continue; Z.push(o.t); } if (Z.length) W.push([P, Z]); } return W; }
  bryly(prog, L) { for (const [P, Z] of L) { prog.daj({ uNr0: P.nr0 }); if (!P.maZ) this.gl.vertexAttrib1f(4, -1); this.wywolan += P.s.rysuj(Z); } }
nerwy(prog, tylko) { const L = this.lekko; for (const R of this.rury) this.wywolan += R.rysuj(this.K, this.wz, tylko && (n => this.wz[n] > .0005 && tylko(n)), L, this.K.skala * this.dpr); }
  zamknijCiecie(L, wsp) {
    const T = this.W.motywy[this.mot].bryly, gr = {}, pl = this.prze.uni.uTnij; for (const [P, Z] of L)                                      // domyka się tylko to, co płaszczyzna naprawdę przecina
      for (const o of P.ob) if (Z.includes(o.t) && Math.abs(pl[0] * o.b[0] + pl[1] * o.b[1] + pl[2] * o.b[2] + pl[3]) < o.b[3]) { const g = o.mat && T[o.mat] ? o.mat : T[o.g] ? o.g : 'narzad'; ((gr[g] || (gr[g] = new Map())).get(P) || (gr[g].set(P, []), gr[g].get(P))).push(o.t); }
    for (const [g, m] of Object.entries(gr)) { const b = liniowy(T[g].barwa), c = liniowy(T[g].cien), k = b.map((v, i) => v * .8 + c[i] * .2); this.P.pelnyPusty.uzyj().daj({ ...wsp, uStan: this.sB.tex }); this.prze.zamknij(this.K, () => { this.P.pelnyPusty.uzyj(); this.bryly(this.P.pelnyPusty, [...m]); }, { uBarwa: k, uBarwa2: c, uKresk: this.W.przekroj.kreski, uMm: this.W.przekroj.kreskiMm }); }
  }

  /** tryb: 'uklad' (układ nerwowy) albo 'zmysly'; ciało zostaje to samo, zmienia się to, co jest pokazane i nazwane */
  ustTryb(t) { if (t === this.tryb) return; this.tryb = t; this.wybierz(null, { cicho: true }); this.ustOkolice(null); this.przelicz(); this.na.tryb && this.na.tryb(t); this.zadanie(); }

  // ——— kamera z zewnątrz ———
  /** gotowe spojrzenia: przod, tyl, lewy, prawy, gora, dol */
  widok(n) { const [az, el] = { przod: [this.W.kamera.az, this.W.kamera.el], tyl: [180, 0], lewy: [90, 0], prawy: [-90, 0], gora: [0, 82], dol: [0, -82] }[n]; return this.K.lec({ az, el }, this.bez ? 0 : 700); }
  /** lot: 'calosc' | {cel:[x,y,z], szer, wys (mm), az, el} | nazwa okolicy ze spisu; o: czas w ms albo {czas, az, el} – inne ujęcie tej samej okolicy */
  lec(c, o) { const { czas, ...uj } = typeof o === 'object' && o ? o : { czas: o }; if (c === 'calosc' || c === 'o-cala-postac') { this.kadr = null; this.ustOkolice(null); const k = this.W.kamera; return this.K.lec({ az: Math.abs(this.K.az) > 95 ? 180 - k.az : k.az, el: k.el, cel: SRODEK, skala: this.K.calosc(), cal: true }, czas || this.W.ruch.lot); } if (typeof c === 'string') { const q = (this.D.spis.okolice || {})[c]; if (!q) return Promise.resolve(false); if (this.wyb && c !== this.okol && !this.wyb.L.some(S => (q.st || []).some(i => this.D.spis.st[i].id === S.id))) this.wybierz(null, { cicho: false, skad: 'okolica' }); this.kadr = c; this.ustOkolice(c); return this.lec({ cel: q.cel, szer: q.szer, wys: q.wys, az: q.az, el: q.el, ...uj }, czas); } const [w, h] = this.K.wolne(), skala = Math.min(w / (c.szer || 300), h / (c.wys || c.szer || 300)); this.dociagnij(c.cel, skala / this.K.calosc()); return this.K.lec({ az: c.az, el: c.el, cel: c.cel, skala }, czas || this.W.ruch.lot); }
  /** osie nerwu w mm (np. dla rysunku, który ma wyrosnąć z postaci): [{P: [x,y,z,…], r: [promień,…], D0: droga od rdzenia, str}] */
  osNerwu(k, str) { const S = this.D.st.get(k), G = this.D.grupy.get(k); return (G ? G.czl.map(x => this.D.st.get(x)) : S ? [S] : []).filter(Boolean).flatMap(s => ['L', 'P', 'S'].filter(q => !str || q === str || q === 'S').flatMap(q => s.nry[q].map(n => { const e = this.D.E[n], o = os(e); return { klucz: s.klucz, str: q, n: o.n, P: o.P, r: o.r, s: o.s, D0: e.D0 }; }))); }
  /** punkt w mm → [x px, y px, odległość od oka w mm]; z powrotem: K.zEkranu(x, y, odległość) */
  naEkran(p) { return this.K.rzut(p[0], p[1], p[2], [0, 0, 0]); }
  oddal() { const K = this.K, s = K.skala / 2.3; K.lec(s < K.calosc() * 1.12 ? { cel: SRODEK, skala: K.calosc() } : { skala: s }, 460); }
  /** ile miejsca zajmują nakładki: {gora, dol, lewy, prawy} w px; zaraz po wyborze (karta wysuwa się chwilę później) kadr liczy się jeszcze raz */
  margines(m, o = {}) { this.K.margines(m, o.odRazu, o.stoj, o.baz); if (this.wyb && this.ostKadr && performance.now() - this.ostKadr.t < 900) this.kadruj(this.ostKadr.o); this.napisy.trzeba = true; this.zadanie(); }
  stan() { const K = this.K; return { az: +K.az.toFixed(1), el: +K.elw.toFixed(1), cel: K.cel.map(v => +v.toFixed(1)), m: +K.m.toFixed(3), wyb: this.wyb && [this.wyb.klucz, this.wyb.str], warstwy: { ...this.warstwy }, motyw: this.mot, tryb: this.tryb, okolica: this.okol, przekroj: this.tnie && this.tnie.wej }; }
  ustaw(s) { const K = this.K; K.przerwij(); if (s.motyw) this.motyw(s.motyw); if (s.warstwy) this.tloCiala(s.warstwy); if (s.az != null) K.az = s.az; if (s.el != null) K.elw = s.el; if (s.cel) K.cel = s.cel.slice(); if (s.m) K.lnS = Math.log(s.m * K.calosc()); K.skok = true; K.licz(); if ('przekroj' in s) this.przekroj(s.przekroj); if ('okolica' in s) this.ustOkolice(s.okolica); this.przelicz(true); if ('wyb' in s) this.wybierz(s.wyb && s.wyb[0], { str: s.wyb && s.wyb[1], lot: false }); this.zadanie(); }
  /** liczby do testów i pomiarów */
  diag() { return { klatek: this.klatek, wywolan: this.wywolan, trojkatyKlatki: Math.round(this.trKl || 0), ms: +(this.msJS || 0).toFixed(2), dpr: this.dpr, urz: this.urz, trojkatyNerwow: this.rury.reduce((a, r) => a + r.nt, 0), trojkatyBryl: this.pakiB.reduce((a, p) => a + p.nt, 0), odcinkow: this.D.E.filter(Boolean).length, praca: !!this.raf || !!this.wejscie, paczki: [...this.gotowe] }; }
  zwolnij() { this.koniec = true; cancelAnimationFrame(this.raf); clearTimeout(this.tO2); clearTimeout(this.tZap); if (this.ob) this.ob.disconnect(); document.removeEventListener('visibilitychange', this.fWid); this.K.zwolnij(); this.napisy.zwolnij(); this.glebia.zwolnij(); for (const r of this.rury) r.zwolnij(); for (const p of this.pakiB) p.zwolnij(); this.cien.zwolnij(); const x = this.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); this.plotno.remove(); this.el.classList.remove('an', 'an-dzien', 'an-noc'); }
}
Object.assign(Atlas.prototype, Wybor, Odkrywanie);
