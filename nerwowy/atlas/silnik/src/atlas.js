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
import { Pola } from './pola.js';
import { Plaster, teksturaSzumu, wczytajZdjecie } from './tkanka.js';
import { Strumien } from './strumien.js';
import { Rozwijanie } from './rozwijanie.js';
import { Zdjecie } from './zdjecie.js';
import { Widoki } from './widoki.js';
import { Zaslony } from './zaslony.js';
import { Pamiec } from './pamiec.js';

// kości dzielą się na warstwy, bo każda zasłania co innego: czaszka mózgowa, twarzoczaszka, klatka piersiowa, kręgosłup, łopatka, obojczyk, reszta (miednica i kończyny)
const KOSCI = [['czaszka', /^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|podniebienna)$|malzowina-dolna|lemiesz)/], ['twarz', /^(szczeka|zuchwa|zeby-|kosc-(jarzmowa|nosowa)$|malzowina-uszna|chrzastki-nosa)/], ['kregoslup', /^(kreg-|krazki-|kosc-(krzyzowa|guziczna)$)/], ['klatka', /^(zebro-|chrzastka-zebrowa|chrzastki-zebrowe|rekojesc-mostka|trzon-mostka|mostek|wyrostek-mieczykowaty)/], ['lopatka', /^lopatka/], ['obojczyk', /^obojczyk/],
  ['kosci_reki', /^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)/], ['kosci_nogi', /^(kosc-(udowa|skokowa|pietowa|lodkowata|klinowata|szescienna|srodstopia)|piszczel|strzalka|rzepka|paliczek-stopy|trzeszczki)/]];
export const WARSTWY = { kosc: ['kosc', 'chrzastka'], miesien: ['miesien', 'sciegno'], narzad: ['narzad', 'zenskie'], naczynie: ['zyla', 'naczynie'], mozg: ['mozg', 'rdzen'], oko: ['oko'], skora: ['skora'] };
const WARSTWA = Object.fromEntries(Object.entries(WARSTWY).flatMap(([w, g]) => g.map(x => [x, w])));
export const KOSTNE = ['kosc', ...KOSCI.map(k => k[0])];
/** zwykła bryła postaci (nie własna bryła okolicy) – jej naturalne barwy: kość jak kość, mięsień jak mięsień (materiał tkanka zamiast porcelany). Gdy włączone jest natura.wlaczona (wyglad.js) – na całej postaci i we wszystkich okolicach obwodowych, w barwach motywy.*.natura; bez niego tylko w widokach z polem naturalne=1, w barwach z tej listy */
const NATURALNE = { kosc: '#E2D3BA', chrzastka: '#D3D8D4', miesien: '#9E554B', sciegno: '#E4DACB', narzad: '#BE8577', naczynie: '#B23A40', zyla: '#5D6EA6' };
const P0 = o => o.pak && o.pak.nazwa.startsWith('bryly-');
/** do której warstwy należy bryła */
export const warstwaBryly = (id, g) => { const w = WARSTWA[g] || 'narzad'; if (w !== 'kosc') return w; const k = KOSCI.find(([, r]) => r.test(id)); return k ? k[0] : 'kosc'; };
// szkło rysuje się grupami od środka ciała na zewnątrz; w każdej widać tylko powierzchnię najbliższą oka. Przed nimi idą bryły własne okolicy i te, którym okolica sama podała krycie – każda osobno (szklane jądro w szklanym mózgowiu, błony oka jedna w drugiej)
const SZKLO = [['mozg'], ['oko'], ['kregoslup'], ['klatka'], ['lopatka', 'obojczyk', 'kosc', 'kosci_reki', 'kosci_nogi'], ['czaszka', 'twarz'], ['naczynie', 'narzad'], ['miesien']], MAKS_OSOBNO = 14, ZARYS = { kora: 1, mozdzek: 1, pien: 1, 'szklo-kora': 1, 'szklo-mozdzek': 1, 'szklo-pien': 1 };
const MOSTEK_B = 15000;                                                        // najdłuższa taka przerwa, w indeksach
const MOSTEK_KADR = 2500;                                                      // bryła spoza kadru do tej długości idzie razem z sąsiadami (karta ją przycina), dłuższa – nie jest rysowana
const MAKS_NERWOW = 6000, MAKS_BRYL = 4096, MATERIAL = { wlokna: 1, plyn: 2, ciecie: 4, pasmo: 5, tkanka: 6, 'miesien-tk': 6, pole: 10 }, MAKS_ZDJEC = 4;
/** dwie barwy '#RRGGBB' zmieszane w proporcji k (0 – pierwsza): pola kory i płaty na tkance są zabarwione, a nie zamalowane */
const zmieszaj = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const kopia = x => JSON.parse(JSON.stringify(x));

const WSPOLNE_NAZWY = new Set(['istota-biala']);
export class Atlas {
  constructor(el, o = {}) {
    this.el = el; this.o = o; this.na = o.na || {}; this.W = naloz(kopia(WYGLAD), o.wyglad || {}); this.bez = matchMedia('(prefers-reduced-motion: reduce)').matches; el.classList.add('an'); this.plotno = document.createElement('canvas'); this.plotno.className = 'an-plotno'; el.prepend(this.plotno);
    this.D = { st: new Map(), E: [], para: [], spis: null, grupy: new Map() }; this.okol = null; this.sk = null; this.okM = 1; this.paczki = new Paczki(o.baza || 'paczki/', o.wersja); this.gotowe = new Set(); this.wToku = new Map(); this.bl = new Map(); this.pakiB = []; this.rury = []; this.tryb = o.tryb || 'uklad';
    this.wz = new Float32Array(MAKS_NERWOW); this.wzC = new Float32Array(MAKS_NERWOW); this.prz = new Float32Array(MAKS_NERWOW); this.przC = new Float32Array(MAKS_NERWOW); this.wyr = new Float32Array(MAKS_NERWOW); this.wyrC = new Float32Array(MAKS_NERWOW); this.naj = new Float32Array(MAKS_NERWOW); this.najC = new Float32Array(MAKS_NERWOW); this.odM = new Float32Array(MAKS_NERWOW); this.doM = new Float32Array(MAKS_NERWOW); this.rola = new Uint8Array(MAKS_NERWOW);
    this.warstwy = { ...(o.warstwy || {}) }; this.gleb = this.W.glebokoscStart; this.wezly_ = this.W.glebokosc; this.rozsuniecie = 1; this.wT = { ...this.W.szklo.calosc }; this.wyb = null; this.brud = true; this.klatek = 0; this.poleS = this.poleC = this.mapaS = this.mapaC = 0; this.cialoK = 1; this.czasy = []; this.oknoS = 0; this.oknoC = 0; this.imp = null; this.tnie = null; this.wid = null; this.ciecie = null; this.cechy = {}; this.plyty = new Map();
    this.stworzGL();
    this.K = new Kamera(el, {
      zadanie: () => this.zadanie(), zbliz: (c, H) => this.zblizenieMax(c, H), klik: (p, typ, dwa, cel, lot) => this.klik(p, typ, dwa, cel, lot), najazd: (p, e) => this.najazd(p, e), poczatek: () => { this.koniecWejscia(); this.na.gest && this.na.gest(); }, nacisk: p => this.nacisk(p),
      oddal: () => this.oddal(), lupa: (p, wyb) => this.lupa(p, wyb), wlasny: () => { this.kadr = this.ostKadr = null; }, punktPod: (x, y) => this.punktPod(x, y), osObrotu: () => this.osObrotu(),
    }); this.K.bezRuchu = this.bez; this.K.el0 = this.W.kamera.el;
    this.napisy = new Napisy(this); this.glebia = new Glebia(this); this.rozwijanie = new Rozwijanie(this); this.motyw(o.motyw || this.W.motyw, true); this.rozmiar();
    if (typeof ResizeObserver === 'function') { this.ob = new ResizeObserver(() => this.rozmiar()); this.ob.observe(el); } document.addEventListener('visibilitychange', this.fWid = () => { if (!document.hidden) this.zadanie(); });
    if (o.stan) this.ustaw(o.stan); else if (!this.bez && o.wejscie !== false) { this.K.az = this.W.kamera.az - 40; this.K.elw = this.W.kamera.el; this.K.licz(); } else { this.K.az = this.W.kamera.az; this.K.elw = this.W.kamera.el; this.K.licz(); }
    this.zadanie();
  }

  // ——— karta graficzna ———
  stworzGL() {
    const gl = this.gl = kontekst(this.plotno, { zachowaj: this.o.zachowaj }); this.P = {}; for (const [n, [vs, fs, d, a]] of Object.entries({ ...PROGRAMY, ...PROGRAMY_B })) this.P[n] = new Program(gl, n, vs, fs, d, a);
    this.sN = new Stan(gl, MAKS_NERWOW, KOL_STANU); this.sB = new Stan(gl, MAKS_BRYL, KOL_BRYL); this.tlo = new Tlo(gl); this.linie = new Linie(gl); this.prze = new Przekroj(gl); this.kule = teksturaObrazu(gl); this.kuleM = 0; this.kuleZ = null; this.cien = new CienNerwow(gl); this.pola = new Pola(gl); this.plaster = new Plaster(gl); this.strumien = new Strumien(gl); this.szum = teksturaSzumu(gl); this.zdjecia = new Map(); this.pusta = teksturaObrazu(gl); this.maska = null; gl.enable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.vertexAttrib4f(3, 0, 0, 0, 0);
    this.plotno.addEventListener('webglcontextlost', this.fUtr = e => { e.preventDefault(); this.utrata = true; cancelAnimationFrame(this.raf); this.raf = 0; });
    this.plotno.addEventListener('webglcontextrestored', this.fWr = () => { this.odtworz(); });
  }
  /** po utracie karty graficznej (częste na tabletach po uśpieniu) wszystko buduje się od nowa z danych, które już są w pamięci */
  async odtworz() {
    const byly = [...this.gotowe]; this.plotno.removeEventListener('webglcontextlost', this.fUtr); this.plotno.removeEventListener('webglcontextrestored', this.fWr); this.gotowe.clear(); this.wToku.clear(); this.bl.clear(); this.pakiB = []; this.rury = []; this.maska = null; this.poleS = this.mapaS = 0; this.D.E = []; this.D.para = []; this.D.kolej = null; this.D.prog = null; this.D.wpad = []; this.D.gal = []; const wyb = this.wyb && [this.wyb.klucz, this.wyb.str]; this.wyb = null; this.rola.fill(0); this.wyrC.fill(0); this.oknoC = this.oknoS = 0; for (const S of this.D.st.values()) { S.nry = { L: [], P: [], S: [] }; S.jest = false; } this.utrata = false;
    this.trzymaj = true; this.stworzGL(); if (this.tnie) this.prze.ustaw(this.tnie); this.barwy(); this.napisy.wyczysc(); this.glebia.zeruj(); this.rozmiar(true); for (const n of byly) await this.wczytaj(n); if (wyb) await this.wybierz(wyb[0], { str: wyb[1], lot: false, cicho: true }); this.przelicz(true); this.trzymaj = false; this.zadanie(); this.na.odbudowa && this.na.odbudowa();
  }

  // ——— dane ———
  /** pierwsze wejście: spis, nerwy i lekkie ciało; reszta dociąga się sama, gdy jest potrzebna */
  async otworz() {
    const [, sp] = await this.paczki.wez('spis'); this.D.spis = sp; for (const s of sp.st) { const k = s.cz != null ? s.id + '#' + s.cz : s.id; if (!this.D.st.has(k)) this.D.st.set(k, { klucz: k, ...s, nry: { L: [], P: [], S: [] }, dzieci: new Set(), rodzice: s.od || [] }); }
    const kl = sp.st.map(s => (s.cz != null ? s.id + '#' + s.cz : s.id)); for (const g of sp.gr || []) this.D.grupy.set(g.id, { klucz: g.id, ...g, cz: undefined, grupa: true, czl: g.cz.map(i => kl[i]) });
    this.cechy = sp.bw || {}; for (const [b, c] of Object.entries(this.cechy)) if (c.wid) this.plyty.set(b, c.wid[1]);                                       // cechy własnych brył: grupa (kora, pien…), a pole przekroju – widok, do którego należy, i miejsca na kropkę
    this.gdzieBryla = new Map(); for (const [n, p] of Object.entries(sp.paczki)) if (p.typ === 'bryly') for (const id of p.id || []) { const a = this.gdzieBryla.get(id) || []; a.push(n); this.gdzieBryla.set(id, a); }
    await Promise.all(sp.wejscie.map(n => this.wczytaj(n))); this.start(); return this;
  }
  start() { if (this.o.zanim) this.o.zanim(this); this.K.lnS = Math.log(this.K.calosc()); if (!this.bez && this.o.wejscie !== false && !this.o.stan) { this.wejscie = { t: 0, T: this.W.ruch.wejscie }; this.K.lec({ az: this.W.kamera.az, el: this.W.kamera.el, cel: SRODEK, skala: this.K.calosc(), cal: true }, this.W.ruch.wejscie * 1.15); } this.przelicz(true); this.na.gotowe && this.na.gotowe(this); this.tZap = setTimeout(() => this.zapas(), 2600); }
  /** w wolnej chwili dociąga małe paczki nerwów, żeby wejście w okolicę nie musiało na nie czekać */
  zapas() { if (this.koniec) return; const sp = this.D.spis, n = Object.keys(sp.paczki).find(k => sp.paczki[k].typ === 'nerwy' && !this.gotowe.has(k) && !this.wToku.has(k) && (!sp.paczki[k].tryb || sp.paczki[k].tryb === this.tryb)); const dalej = () => { this.tZap = setTimeout(() => this.zapas(), 500); }; if (!n) { if (!this.pola.n && !this.polaT) { if (this.K.wRuchu() || this.K.pal.size || this.ukryty) return dalej(); this.polaT = true; this.polaGotowe(); } return; } if (this.K.wRuchu() || this.K.pal.size || document.hidden || this.ukryty) dalej(); else this.wczytaj(n).then(dalej, () => {}); }
  wczytaj(n) {
    if (this.gotowe.has(n)) return Promise.resolve(); if (this.wToku.has(n)) return this.wToku.get(n);
    const p = (async () => {
      try {
        const q = await this.paczki.wez(n); if (this.koniec) return; const typ = q[1].typ;
        if (typ === 'nerwy') { const L = await rozpakujNerwy(q, this.D); if (this.koniec) return; this.D.zmiana = true; this.wezly(); this.rury.push(new Rury(this.gl, L, this.D.E)); for (const e of L) this.stanOdcinka(e); if (this.wyb) this.pokazWybor(); else this.przygas(); }
        // klucz ustawia bryły w paczce tak, żeby rysowane razem leżały obok siebie (mniej poleceń); paczek mózgowia nie rusza – u nich sąsiedztwo z pliku wychodzi lepiej
        else if (typ === 'bryly') { const d = await rozpakujBryly(q); if (this.koniec) return; const nr0 = this.wolnyNr(d.obiekty.length), P = new Paczka(this.gl, n, d, nr0, o => { if (/mozgowie/.test(n)) return ''; const w = warstwaBryly(o.id, o.g), g = SZKLO.findIndex(x => x.includes(w)); return [g < 0 ? SZKLO.length : g, w, +(o.str === 'P'), +(o.str === 'S'), o.g, o.id.split('-')[0]].join('|'); }); P.lod = q[1].lod || 0; this.pakiB.push(P); for (const o of P.ob) this.dodajBryle(o, P); }
        else if (typ === 'zdjecie') { const Z = await wczytajZdjecie(this.gl, q); if (this.koniec) return; this.zdjecia.set(n, Z); for (const [k, x] of this.zdjecia) if (this.zdjecia.size > MAKS_ZDJEC && this.D.spis.paczki[k].ok !== this.okol) { this.gl.deleteTexture(x.tex); this.zdjecia.delete(k); this.gotowe.delete(k); } }
        this.gotowe.add(n); this.wToku.delete(n); this.przelicz(); this.brud = true; this.glebia.nieaktualna(); this.na.paczka && this.na.paczka(n); this.zadanie();
      } catch (e) { this.wToku.delete(n); if ((this.D.spis.paczki[n] || {}).typ === 'zdjecie') { (this.zdjZle ||= new Set()).add(n); this.przelicz(); this.zadanie(); } this.blad(e); throw e; }
    })(); this.wToku.set(n, p); p.catch(() => {}); return p;
  }
  /** odległość każdego odcinka od ośrodkowego układu nerwowego (impuls i animacja wejścia) oraz lista odcinków wpadających do innych */
  wezly() {
    const E = this.D.E, wpad = this.D.wpad = [], gal = this.D.gal = []; for (const e of E) if (e) { e.D0 = -1; e.R = (e.odN >= 0 && E[e.odN]) || null; if (e.kon && e.doN >= 0) (wpad[e.doN] || (wpad[e.doN] = [])).push(e.nr); if (e.odN >= 0) (gal[e.odN] || (gal[e.odN] = [])).push(e.nr); }
    const licz = (e, gl) => { if (e.D0 >= 0 || gl > 60) return Math.max(0, e.D0); e.D0 = 0; const R = e.odN >= 0 && E[e.odN]; if (R) e.D0 = licz(R, gl + 1) + R.dl * e.odU; else if (wpad[e.nr]) e.D0 = Math.max(...wpad[e.nr].map(n => licz(E[n], gl + 1) + E[n].dl)); return e.D0; }; for (const e of E) if (e) licz(e, 0);
  }
  stanOdcinka(e) {
    const s = this.sN, n = e.nr; this.kolorOdcinka(e); s.ust(n, 0, this.wz[n]); s.ust(n, 1, this.prz[n]); s.ust(n, 2, this.wyr[n]); s.ust(n, 3, this.naj[n]); s.ust(n, 7, -1); s.ust(n, 8, 0); s.ust(n, 9, e.dl); s.ust(n, 10, this.W.grubosc.poziomy[e.poziom] || 1); s.ust(n, 12, e.dl); s.ust(n, 13, e.kon === 0 ? 1 : 0); s.ust(n, 14, e.pocz === 0 ? 1 : 0); s.ust(n, 15, zwezenie(e));
  }
  /** barwa nerwu: nadana przez widok (pole nerwyB=: trzy nerwy ręki w trzech odcieniach) albo zwykła. Nie rusza stanu wyboru */
  kolorOdcinka(e) {
    const s = this.sN, n = e.nr, w = this.W.motywy[this.mot].nerwy, S = e.S, wl = this.wNerB && (this.wNerB[S.klucz] || this.wNerB[S.id]), auto = /[wp]/.test(S.wlokna || '') && !/[rc]/.test(S.wlokna || ''); let b = wl || w.barwa;
    if (wl) { /* barwa z widoku */ } else if (w.wedlug === 'wlokna') { const v = S.wlokna || 'rc', r = v.includes('r'), c = v.includes('c'); b = v === 's' ? w.wlokna.smakowe : r && c ? w.wlokna.mieszane : r ? w.wlokna.ruchowe : c ? w.wlokna.czuciowe : v.includes('p') ? w.wlokna.przywspolczulne : v.includes('w') ? w.wlokna.wspolczulne : w.wlokna.mieszane; } else if (S.rodzaj === 'zwoj') b = w.zwoje; else if (auto) b = w.autonomiczne;
    const kul = this.W.kule.wlaczone && this.kuleM, zl = !wl && (b === w.barwa || (auto && b === w.autonomiczne)), k = kul && zl ? liniowy(auto ? this.W.kule.nerwAutonomiczny : '#FFFFFF') : kul && S.rodzaj === 'zwoj' && !wl ? [1, 1, 1] : liniowy(b); s.ust(n, 11, zl ? KULA.zloto : S.rodzaj === 'zwoj' && !wl ? KULA.ametyst : KULA.porcelana); if (wl && this.mot === 'noc') for (let i = 0; i < 3; i++) k[i] = k[i] * 3.4 + .22;                    // nocna porcelana jest ciemna: barwy z widoku dostają więcej światła
    for (let i = 0; i < 3; i++) s.ust(n, 4 + i, k[i]);
  }
  dodajBryle(o, P) {
    // dawna istota biała (paczka mozg) ma ten sam identyfikator co istota biała wspólnej podstawy, a to dwie różne bryły: dawna dostaje znak „~”
    if (!P.nazwa.startsWith('bryly-') && WSPOLNE_NAZWY.has(o.id)) o.id = '~' + o.id; const k = o.id + '|' + o.str; let B = this.bl.get(k); if (!B) { B = { k, id: o.id, str: o.str, n: o.n, la: o.la, g: o.g, war: warstwaBryly(o.id, o.g), o3: [0, 0, 0], mat: o.mat, wl: P.nazwa.startsWith('bryly-'), baza: P.nazwa.startsWith('bryly-mozgowie'), wspolna: P.nazwa === 'bryly-pien' || (this.D.spis.wejscie || []).includes(P.nazwa), ...(this.cechy[o.id] || {}), kt: o.kt, b: o.b, kp: 0, kd: 0, w: 0, p: 0, kpC: 0, kdC: 0, wC: 0, pC: 0, lod: [] }; this.bl.set(k, B); } B.lod[P.lod] = o; o.B = B; B.zmLod = true; this.stanBryly(o); if (B.wid || B.cale) this.sB.ust(o.nr, 19, 1);
  }
  stanBryly(o) {
    const wv = this.wBar && this.barwaWidoku(o), s = this.sB, n = o.nr, T = this.W.motywy[this.mot].bryly, NT = this.W.motywy[this.mot].natura, nat = !P0(o) && ((this.wNatP && (this.wNat || !wv) && this.W.natura.grupy.includes(o.g) && (NT.barwy[o.mat] || NT.barwy[o.g])) || (this.wNat && NATURALNE[o.g])), kostna = this.wNatP && nat && (o.g === 'kosc' || o.g === 'chrzastka'), mtk = o.mat === 'miesien-tk' || (nat && (o.g === 'miesien' || o.g === 'sciegno')), tkN = nat || (this.wTk || o.mat === 'tkanka' || o.mat === 'pole' || o.mat === 'miesien-tk') && (this.D.spis && this.D.spis.tkanki || {})[o.id], tk = tkN && wv ? zmieszaj(tkN, wv, this.wMies() ? .54 : .42) : tkN, wl = tk || wv || (this.D.spis && this.D.spis.barwy || {})[o.id], wloknista = tk && (o.mat === 'pasmo' || o.mat === 'wlokna'), mat = tk ? 'tkanka' : wv ? 'jadro' : T[o.mat] ? o.mat : T[o.g] ? o.g : 'narzad', m = T[mat], q = this.W.kule, kul = q.wlaczone && this.kuleM, j = Math.pow(m.jasnosc || 1, 2.2);
    const b = liniowy(wl || (kul ? q.barwy[mat] || '#FFFFFF' : m.barwa)).map(v => v * (kul ? j : 1)), c = [1, 3, 5].map(i => parseInt((kostna ? NT.cien : m.cien).slice(i, i + 2), 16) / 255), b2 = tk && (this.D.spis.tkanki2 || {})[o.id], zan = b2 === 'zanik', sc = liniowy((!zan && b2) || (mtk && '#E9DFD2') || m.sciegno || '#ffffff'); if (o.B) o.B.zanik = zan; for (let i = 0; i < 3; i++) { s.ust(n, 4 + i, b[i]); s.ust(n, 8 + i, c[i]); s.ust(n, 12 + i, sc[i]); }
    s.ust(n, 15, ((m.sciegno || mtk) && o.pak && (o.g === 'miesien' || o.g === 'sciegno') ? 1 : 0) + 2 * KULA[q.material[mat] || 'porcelana'] + 8 * (mat === 'wlokna' && this.D.spis && (this.D.spis.prazki || []).includes(o.id) ? 3 : tk && o.mat === 'pole' ? 10 : tk && o.B && o.B.obr ? 11 : zan ? 9 : b2 && !mtk ? 8 : wloknista ? 7 : MATERIAL[mat] || 0)); s.ust(n, 7, (o.B && o.B.mk) || (kostna ? NT.wilgoc : 0)); s.ust(n, 11, kostna ? NT.plamki : 0);                              // 11 – malowana powierzchnia (obraz okolicy), mk – wilgotność bryły
  }
  blad(e) { if (this.na.blad) this.na.blad(e); else console.error(e); }

  // ——— wygląd ———
  /** zmiana ustawień wyglądu na żywo; bez argumentu zwraca bieżące */
  wyglad(z) { if (!z) return this.W; naloz(this.W, z); if (z.warstwy) Object.assign(this.warstwy, z.warstwy); this.barwy(); this.napisy.styl(); this.rozmiar(true); this.przelicz(); this.brud = true; this.zadanie(); return this.W; }
  motyw(m, odRazu) { if (!m) return this.mot; this.mot = this.W.motywy[m] ? m : 'dzien'; this.el.classList.toggle('an-dzien', this.mot === 'dzien'); this.el.classList.toggle('an-noc', this.mot === 'noc'); this.barwy(); if (this.napisy) this.napisy.styl(); this.na.motyw && this.na.motyw(this.mot); if (!odRazu) this.zadanie(); return this.mot; }
  barwy() {
    const m = this.W.motywy[this.mot], n = m.nerwy, L = liniowy, S = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), kule = this.W.kule.wlaczone ? this.kuleM : 0;      // L – barwa liniowa, S – barwa ekranu
    this.uTlo = { uA: S(m.tlo.srodek), uB: S(m.tlo.pol), uC: S(m.tlo.brzeg), szer: m.tlo.szer, wys: m.tlo.wys, gora: m.tlo.gora, cien: S(m.tlo.cien), cienMoc: m.tlo.cienMoc };
    this.uSw = { uSwiatlo: m.swiatlo.kier, uSwiatlo2: m.swiatlo.kier2, uNiebo: L(m.swiatlo.niebo), uZiemia: L(m.swiatlo.ziemia), uJasn: m.swiatlo.jasnosc * 1.15, uJasnB: m.swiatlo.jasnosc };
    this.uNe = { ...this.uSw, uKuleM: kule, uNoc: this.mot === 'noc' ? 1 : 0, uNajazd: L(m.najazd), uDuchN: L(n.duch), uDuchM: n.duchMoc, uGrW: [this.W.grubosc.wybrany, this.W.grubosc.przygaszony], uCienN: L(n.cien).map((v, i) => Math.min(1.6, v / Math.max(.05, L(n.barwa)[i]))), uPolysk: n.polysk, uChrop: n.chropowatosc, uWlokna: n.wlokienka, uWlGest: n.wlokienkaGestosc, uPrzezA: m.przezKosc.krycie, uPrzezW: m.przezKosc.wybrany, uImpB: L(m.impuls.barwa), uImpD: m.impuls.dlugosc };
    this.uBr = { ...this.uSw, uKuleM: kule, uWyroznB: L(m.wyroznionaBryla.barwa), uWyroznM: m.wyroznionaBryla.moc, uPrzygasB: L(m.przygaszonaBryla.barwa), uPrzygasM: m.przygaszonaBryla.moc, uPrzygasT: [...L(m.przygaszonaBryla.tlo), m.przygaszonaBryla.jasnosc], uPrzygasO: m.przygaszonaBryla.odbarwienie, uSzum: this.szum, uTk: [m.tkanka.otoczenie, m.tkanka.swiatlo, m.tkanka.wilgoc, 0] }; this.uPlaster = { uPrzygasT: this.uBr.uPrzygasT, uPrzygasO: this.uBr.uPrzygasO, uTkB: L(m.tkanka.zdjecie), uSzum: this.szum, uTk: this.uBr.uTk };
    this.uSzklo = { uRodz: 0, uBlysk: m.szkloMozgu.blysk, uBlyskM: m.szkloMozgu.blyskMoc }; this.uSkora = { uRodz: 2, uBlysk: m.skora.blysk, uBlyskM: m.skora.blyskMoc, uSkoraB: S(m.skora.barwa), uSkoraM: m.skora.moc };
    const jeden = S(m.pole.barwa); this.uPole = { barwy: new Float32Array([...jeden, ...jeden, ...jeden, ...jeden, ...jeden, ...jeden]), fuga: [1, 1, 1], lin: m.pole.obrysPx }; this.uMapa = { barwy: new Float32Array(m.mapa.barwy.flatMap(S)), fuga: S(m.mapa.fuga), lin: m.mapa.fugaPx };
    this.cienNb = S(m.cienNerwu.barwa); for (const e of this.D.E) if (e) this.stanOdcinka(e); for (const P of this.pakiB) for (const o of P.ob) this.stanBryly(o); this.wczytajKule(); if (this.wyb) this.pokazWybor(); this.brud = true;
  }
  /** kule materiałowe bieżącego motywu; dopóki się nie wczytają (chwila), działa zwykłe cieniowanie */
  wczytajKule() { const z = this.W.kule.wlaczone && KULE[this.mot]; if (!z || this.kuleZ === z) return; this.kuleZ = z; teksturaKul(this.gl, z).then(t => { if (this.koniec || this.kuleZ !== z) return; this.gl.deleteTexture(this.kule); this.kule = t; this.kuleM = 1; this.barwy(); this.zadanie(); }, () => {}); }
  /** zmiany warstw z zewnątrz, nakładane na zwykły widok: {klatka: .3, miesien: 'duch', obojczyk: 'brak'}; null przywraca zwykły. Klucz: warstwa, bryła, struktura albo wzór „jadro-*”. Zwraca stan po złożeniu */
  tloCiala(z) {
    if (z) { for (const k of Object.keys(this.warstwy)) if (!(k in z)) { const B = this.bl.get(k + '|L') || this.bl.get(k + '|S'); if (B && B.war in z) delete this.warstwy[k]; } for (const k in z) if (z[k] == null) delete this.warstwy[k]; else this.warstwy[k] = z[k]; this.przelicz(); this.zadanie(); } return { ...this.wT };
  }
  /** węzły nici głębokości: zwykłe (skóra, mięśnie, kości, nerwy) albo własne okolicy, np. kora → jądra → komory */
  wezlyGl() { const q = this.okolicaTeraz(), w0 = q && this.sk && q.widoki && this.widokTeraz(), G = w0 && w0.nic ? w0.nic : q && this.sk && q.glebokosc && q.glebokosc.length ? q.glebokosc : null, v = G && this.widokTeraz(); return !G ? this.W.glebokosc : v && v.kadry ? G.filter(g => v.kadry[g.id]) : G; }
  /** okolica z glebokosc=[] nie ma nici głębokości (np. gałka oczna z samym suwakiem) */
  bezGl() { const q = this.okolicaTeraz(), v = this.widokTeraz(); return !!(q && this.sk && ((q.glebokosc && !q.glebokosc.length) || (v && v.gleb === false))); }
  wezelGl() { const W = this.wezlyGl(); return W.find(w => w.id === this.gleb) || W.find(w => w.start) || W[0]; }
  /** ustawia węzeł nici głębokości; bez argumentu – bieżący */
  /** po wyjściu z widoku z własną nicią (pole nic=) wraca węzeł wybrany wcześniej na zwykłej nici */
  naprawGl() { const W = this.wezlyGl(); if (W.length && !W.some(g => g.id === this.gleb)) this.gleb = W.some(g => g.id === this.glebOg) ? this.glebOg : W === this.W.glebokosc ? this.W.glebokoscStart : this.wezelStart(W); }
  glebokosc(id) {
    const wz = id != null && this.sk && this.wezlyGl().find(q => q.id === id); if (wz && wz.wybierz) { const L = [].concat(wz.wybierz), i = this.wyb ? L.indexOf(this.wyb.klucz) : -1; this.wybierz(L[(i + 1) % L.length], { skad: 'napis' }); return this.gleb; }                    // nić jako legenda (mięśnie według nerwów): węzeł wybiera nerw
    if (this.okol === 'o-cala-postac' && this.sk) { if (id != null && id !== 'skora') { this.wybierz(null, { cicho: true }); this.lec('calosc'); return this.glebokosc(id); } return this.gleb; }                    // cała postać: węzeł „skóra” to mapy skóry, pozostałe węzły z nich wychodzą
    if (id === 'skora' && !this.sk && !this.wyb && this.tryb === 'uklad' && this.K.m < 1.5) { const m = (this.D.spis.okolice['o-cala-postac'].widoki || [])[1]; if (m) { this.lec('o-cala-postac', { widok: m.id }); this.na.glebokosc && this.na.glebokosc(this.wezelGl()); return this.gleb; } }
    const w = id != null && this.wezlyGl().find(q => q.id === id); if (w && w.id !== this.gleb) { this.gleb = id; if (!this.wlasneGl && this.W.glebokosc.some(q => q.id === id)) this.glebOg = id; this.napisy.kolK = null; this.tloCele(); this.dociagnij(); this.napisy.trzeba = true; this.glebia.nieaktualna(); this.na.glebokosc && this.na.glebokosc(w); const v = this.sk && this.widokTeraz(); if (v && v.kadry) { const k = this.kadrOkolicy(this.okolicaTeraz()); this.okM = Math.max(1, k.skala / this.K.calosc()); this.K.lec(k, this.W.ruch.lot); } this.zadanie(); } return this.gleb; }
  /** co widać po złożeniu wszystkiego: cała postać → okolica → jej tlo → nić głębokości → zmiany z zewnątrz */
  zlozWarstwy() {
    const S = this.W.szklo, q = this.sk && this.okolicaTeraz(), v0 = q && this.widokTeraz(), kd = v0 && v0.kadry && v0.kadry[this.gleb], v = kd && kd.tlo ? { ...v0, tlo: { ...v0.tlo, ...kd.tlo } } : v0, g = (v && v.gleb === false) || (q && this.okol === 'o-cala-postac') ? {} : this.wezelGl(), w = { ...S.calosc, ...(q ? { ...S.okolica, ...(q.tlo || {}), ...((v && v.tlo) || {}) } : {}) }, zmiana = g.tlo || {}, N = this.W.natura;
    if (this.wNatP) { for (const k of KOSTNE) if (w[k] != null && w[k] !== 'pelny' && w[k] !== 'brak') w[k] = 'pelny'; if (!q || !v0 || !v0.id || v0 === (q.widoki || [])[0]) Object.assign(w, N.okolice[q ? this.okol : 'calosc']); }                    // kości zamiast szkła; wyjątki (co zdjąć, żeby było widać nerwy) są w jednym spisie: natura.okolice
    for (const k of Object.keys(w)) if (!(k in S.calosc)) { const B = this.bl.get(k + '|L') || this.bl.get(k + '|S'); if (B && B.war in zmiana) delete w[k]; }                              // „nerwy” chowa całą warstwę, więc i wyjątki okolicy
    if (q && !q.glebokosc && zmiana.skora) zmiana.skora !== S.calosc.skora && (w.skora = zmiana.skora); Object.assign(w, zmiana, (this.wybTlo(v) || {}).tlo, this.warstwy); this.wT = w; const wz = w => Object.keys(w || {}).filter(k => k.includes('*')).map(k => [new RegExp('^' + k.replace(/\*/g, '.*') + '$'), w[k]]); this.wzory = wz(w).filter(x => x[0].source !== '^.*$');                     // samo „*” (wszystko, czego nie wymieniono) dotyczy tylko własnych brył okolicy, nie szkieletu
     this.pietra = [this.warstwy, zmiana, v && v.tlo, q && q.tlo].filter(Boolean).map(t => [t, wz(t)]); this.mapaPol = !!g.pola && !this.wyb; return w;
  }
  /** rozsuwanie brył okolicy (pole rozsun= w widoku: bryła → przesunięcie w mm): 0 – złożona, 1 – rozłożona */
  rozsun(k) { if (k != null) { this.rozsuniecie = ogr(k, 0, 1); this.przesunBryly(); this.na.rozsun && this.na.rozsun(this.rozsuniecie); this.glebia.nieaktualna(); this.napisy.trzeba = true; this.brud = true; this.zadanie(); } return this.rozsuniecie; }
  przesunBryly() { const q = this.sk && this.okolicaTeraz(), R = q && q.rozsun, k = this.rozsuniecie, e = k * k * (3 - 2 * k); if (!R && !this.bylyPrzes) return; this.bylyPrzes = !!R; for (const B of this.bl.values()) { const v = R && !B.wid && (R[B.id] || R[this.brylaStruktura(B)]), zn = B.str === 'P' ? -1 : 1; B.o3 = v ? [v[0] * e * zn, v[1] * e, v[2] * e] : [0, 0, 0]; for (const o of B.lod) if (o) for (let i = 0; i < 3; i++) this.sB.ust(o.nr, 16 + i, B.o3[i]); } }
  /** kula (środek, promień) bryły razem z jej przesunięciem */
  kulaBryly(o, B) { const d = B.o3; return d[0] || d[1] || d[2] ? [o.b[0] + d[0], o.b[1] + d[1], o.b[2] + d[2], o.b[3]] : o.b; }
  /** przekrój: {n:[x,y,z], d} (znika strona, w którą pokazuje n) · {os:'x'|'y'|'z', poz:mm, strona:1|-1} · null */
  przekroj(p) { let q = p; if (p && p.os) { const i = 'xyz'.indexOf(p.os), s = p.strona || 1, n = [0, 0, 0]; n[i] = s; q = { n, d: -s * p.poz, nerwy: p.nerwy }; } this.tnie = q ? { ...q, wej: p } : null; this.prze.ustaw(q); this.glebia.nieaktualna(); this.napisy.trzeba = true; this.brud = true; this.zadanie(); return this.tnie; }
  /** okno: czy to, co zasłania wybrany nerw, ma przygasać */
  okno(tak) { if (tak != null) { this.W.okno.wlaczone = !!tak; this.oknoC = tak && this.wyb ? 1 : 0; this.zadanie(); } return this.W.okno.wlaczone; }

  // ——— rozmiar i jakość ———
  rozmiar(wymus) {
    if (this.koniec || this.utrata || this.zdjTrwa) return; this.ukryty = !this.el.clientWidth || !this.el.clientHeight; if (this.ukryty) return; const W = this.el.clientWidth, H = this.el.clientHeight, d = Math.min(window.devicePixelRatio || 1, this.W.jakosc.gestosc); if (!wymus && W === this.K.W && H === this.K.H && d === this.dprM) { this.brud = true; this.zadanie(); return; } this.dprM = d; this.urz = this.o.urzadzenie || urzadzenie(W, H); this.el.dataset.urz = this.urz; this.K.rozmiar(W, H); this.ustGestosc(d); if (this.napisy) this.napisy.rozmiar(); if (this.glebia) this.glebia.rozmiar(); this.przelicz(); this.brud = true; this.na.rozmiar && this.na.rozmiar(this.urz); this.zadanie();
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
  /** gdy postać przykrywa nieprzezroczysta kartka schematu, nic się nie rysuje */
  uspij(t) { this.spi = !!t; if (!t) { this.brud = true; this.zadanie(); } }
  zadanie() { if (!this.raf && !this.koniec && !this.utrata && !this.ukryty && !this.spi) this.raf = requestAnimationFrame(t => this.klatka(t)); }
  klatka(t) {
    this.raf = 0; if (this.koniec || this.utrata || document.hidden) return; const dt = ogr(t - (this.tO || t - 16), 1, 60), czysta = t - (this.tO || 0); this.tO = t; const p0 = performance.now(); let zywe = false;
    const ruch = this.K.krok(dt); if (ruch || this.K.gestem) { this.K.gestem = false; this.brud = true; zywe = zywe || ruch; this.tRuch = t; if ((this.wezS !== this.K.skala || this.odjechal()) && (!ruch && !this.K.pal.size || t - (this.tPrzel || 0) > 70)) { this.tPrzel = t; this.przelicz(); } else if (this.wezS !== this.K.skala) zywe = true; }
    if (this.krokZaslon()) zywe = true; if (this.krokWejscia(dt)) zywe = true; if (this.krokStanow(dt)) { zywe = true; this.brud = true; if (this.zmBryl) this.glebia.nieaktualna(); } if (this.krokImpulsu(dt)) { zywe = true; this.brud = true; } if (this.strumien.krok(dt, this)) { zywe = true; this.brud = true; } if (this.krokCiecia(dt)) { zywe = true; this.brud = true; this.glebia.nieaktualna(); }
    if (this.napisy.krok(dt, t)) zywe = true;
    // dokładne siatki nerwów powstają po trochu, dopiero gdy kamera jest blisko
    this.lekko = this.K.skala * this.dprM < this.W.jakosc.lekkaSiatka; if (!this.lekko && !this.wejscie) { const kl = czysta < 900 ? czysta : 16, ms = this.K.wRuchu() || this.K.pal.size ? ogr(kl * .1, 2, 6) : ogr(kl * .6, 10, 160); let zost = ms; for (const R of this.rury) { const s = performance.now(); if (R.dokladaj(this.K, this.wzC, zost, this.K.skala * this.dprM)) { zywe = true; this.brud = true; break; } const d = performance.now() - s; if (d > .5) this.brud = true; zost -= d; if (zost < 1) { zywe = true; break; } } }
    const wRuchu = this.K.wRuchu() || this.K.pal.size > 0 && this.K.ruszone; if (wRuchu && czysta < 200) this.pomiar(czysta); else if (!wRuchu && !zywe) { this.czasy.length = 0; if (this.dpr < this.dprM - .01 && !this.K.pal.size) { clearTimeout(this.tO2); this.tO2 = setTimeout(() => { if (!this.K.wRuchu() && !this.K.pal.size) { this.ustGestosc(this.dprM); this.zadanie(); } }, 140); } }
    if (this.brud) { this.rysuj(); this.brud = false; this.klatek++; this.na.kamera && this.na.kamera(this.K); } this.msJS = performance.now() - p0;
    if (zywe || this.K.wRuchu()) this.zadanie(); else { this.tO = 0; if (!this.K.pal.size) { if (this.dociag) this.dociagnij(); this.spoczynek(); } this.glebia.zaplanuj(); }
  }
  krokStanow(dt) {
    const f = 1 - Math.exp(-dt / (this.bez ? 1 : 130)), fw = 1 - Math.exp(-dt / (this.bez ? 1 : 210)), s = this.sN; let r = false; this.zmBryl = false; /* mapa głębi zależy tylko od brył: rosnące nerwy jej nie psują */ const E = this.D.E;
    const daz = (A, C, n, k, kol) => { const d = C[n] - A[n]; if (d === 0) return; A[n] = Math.abs(d) < .004 ? C[n] : A[n] + d * k; s.ust(n, kol, A[n]); r = true; };
    for (let n = 0; n < E.length; n++) if (E[n]) { daz(this.wz, this.wejF != null ? this.wzW(E[n]) : this.wzC, n, this.wejF != null ? 1 : fw, 0); daz(this.prz, this.przC, n, f, 1); daz(this.wyr, this.wyrC, n, f, 2); daz(this.naj, this.najC, n, f * 1.6 > 1 ? 1 : f * 1.6, 3); }
    const fb = 1 - Math.exp(-dt / (this.bez ? 1 : this.W.ruch.warstwa / 3.2)), b = this.sB; { const c = this.rozplywTeraz() ? 1 : 0, s = this.pasS || 0; if (s !== c) { this.pasS = this.bez || Math.abs(c - s) < .02 ? c : s + (c - s) * fb; r = true; } } for (const B of this.bl.values()) { let z = false; for (const [a, c] of [['kp', 'kpC'], ['kd', 'kdC'], ['w', 'wC'], ['p', 'pC']]) { const d = B[c] - B[a]; if (d) { B[a] = Math.abs(d) < .006 ? B[c] : B[a] + d * fb; z = true; } } if (z || B.zmLod) { r = this.zmBryl = true; B.zmLod = false; const akt = this.lodDla(B); for (const o of B.lod) if (o) { const j = o === akt; b.ust(o.nr, 0, j ? B.kp : 0); b.ust(o.nr, 1, B.w); b.ust(o.nr, 2, B.p); b.ust(o.nr, 3, j ? B.kd : 0); } } }
    for (const [a, c] of [['poleS', 'poleC'], ['mapaS', 'mapaC']]) { const d = this[c] - this[a]; if (d) { this[a] = Math.abs(d) < .006 ? this[c] : this[a] + d * fb; r = true; } } const d = this.oknoC - this.oknoS; if (d) { this.oknoS = Math.abs(d) < .01 ? this.oknoC : this.oknoS + d * f; r = true; } if (r) this.napisy.zmianaStanow(); else this.napisy.koniecZmian(); return r;
  }
  /** kształt bryły na teraz: dokładny z bliska, zgrubny z daleka i wtedy, gdy bryła jest tylko bladym szkłem w tle (pole lekka, ustawia je tloCele) */
  lodDla(B) { return (this.lodWys && !(B.lekka && B.lod[0]) && B.lod[1]) || B.lod[0] || B.lod[1]; }

  rysuj() {
    const { gl, K, P, uNe, uBr } = this; this.sN.wyslij(); this.sB.wyslij(); const w = this.plotno.width, h = this.plotno.height, px = K.f, prz = this.prze.uni, mot = this.W.motywy[this.mot], sel = this.wyb && this.oknoS > .01 && this.wyb.b, ck = this.cialoK; this.wywolan = 0; Siatka.trojkaty = 0;
    // „okno” (tylko gdy włączone): głębokość wybranego nerwu w małym buforze
    let zakr = [K.D - 400, K.D + 400]; if (sel) { const g = K.glebokosc(sel), r = sel[3] + 30; zakr = [g - r, g + r]; if (!this.maska || Math.abs(this.maska.w - Math.ceil(K.W / 5)) > 1 || Math.abs(this.maska.h - Math.ceil(K.H / 5)) > 1) { if (this.maska) this.maska.zwolnij(); this.maska = new Bufor(gl, Math.ceil(K.W / 5), Math.ceil(K.H / 5)); gl.bindTexture(gl.TEXTURE_2D, this.maska.tex); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.maska.f); gl.viewport(0, 0, this.maska.w, this.maska.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); P.maska.uzyj().daj({ ...uNe, ...prz, uTnijM: 0, uPV: K.PV, uV: K.V, uStan: this.sN.tex, uPx: px / 5, uMinPx: 1, uGrub: 1, uObwodka: this.W.okno.promienPx[this.urz] / 5, uZakres: zakr }); this.nerwy(P.maska, n => this.wyr[n] > .3); }
    // miękki cień nerwów na pełnych bryłach; na całej postaci byłby cieńszy niż piksel, więc go nie liczymy
    const pMm = K.skala * this.dpr, mc = this.W.jakosc.cienNerwu ? sm(.85, 1.7, pMm) * mot.cienNerwu.moc : 0; let cien = 0; if (mc > 0 && this.cien.ok && ck > .5) for (const B of this.bl.values()) if (B.kp > .5) { cien = mc; break; }
    if (cien && !this.cien.licz(w, h, K, ogr(5.5 * pMm, 2, 30), () => { P.glebiaN.uzyj().daj({ ...uNe, ...prz, uPV: K.PV, uV: K.V, uStan: this.sN.tex, uPx: px * this.dpr / 2, uMinPx: this.W.grubosc.minPx[this.urz] * this.dpr / 2, uGrub: this.W.grubosc.mnoznik, uObwodka: 0 }); const l = this.lekko; this.lekko = true; this.nerwy(P.glebiaN); this.lekko = l; })) cien = 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); const bt = this.bezTla ? 1 : 0; gl.clearColor(bt, bt, bt, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); if (!bt) this.tlo.rysuj(K, this.uTlo, this.dpr, ck * (1 - sm(1.15, 2.2, K.m)));
    const wsp = { ...prz, uPV: K.PV, uV: K.V }, uB = { ...uBr, ...wsp, uStan: this.sB.tex, uKule: this.kule, uCienT: cien ? this.cien.tex : this.pusta, uCienD: K.D, uCienNe: cien, uCienNb: this.cienNb, uObr: (this.obrazTeraz() || {}).tex || this.pusta, uObrM: (this.obrazTeraz() || {}).rz || 0, ...this.mrokTeraz(), uMaska: this.maska && sel ? this.maska.tex : this.pusta, uOkno: sel ? this.oknoS * this.W.okno.moc : 0, uZakres: zakr, uEkran: [w, h] };
    const bl = () => { gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); }, kb = () => { gl.disable(gl.BLEND); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); };
    // 1. porcelana: bryły pełne (gdy coś się pojawia albo działa „okno” – przezroczystość przez pokrycie próbek, bez sortowania)
    const przy = sel ? B => Math.hypot(B.b[0] - sel[0], B.b[1] - sel[1], B.b[2] - sel[2]) < B.b[3] + sel[3] + 25 : () => false, wOknie = sel ? this.listaBryl(B => B.kp > .002 && przy(B)) : [], zd = this.zdjTeraz(), wnetrze = zd && this.wT.kora === 'pelny' && this.plytaPelna() ? B => B.wl && !B.wid && !ZARYS[B.gr] && !B.wC : () => false, pel = ck < .995 ? [] : this.listaBryl(B => B.kp >= .995 && !B.zanik && !przy(B) && !(zd && B.wid) && !wnetrze(B)), prze = ck < .02 ? [] : this.listaBryl(B => B.kp > .002 && (ck < .995 || B.kp < .995 || B.zanik || przy(B)) && !(zd && B.wid)), plaster = zd && ck > .02 ? this.listaBryl(B => B.wid && B.kp > .002) : []; if (this.tnie) gl.disable(gl.CULL_FACE);                       // wnetrze: bryły w całości zakryte plastrem i korą – nie ma ich po co rysować
    if (plaster.length) { let kp = 0; for (const B of this.bl.values()) if (B.wid && B.kp > kp) kp = B.kp; this.wywolan += this.plaster.rysuj({ ...this.uPlaster, uPV: K.PV, uV: K.V, uStan: this.sB.tex }, zd, plaster, kp * ck, this.wyb ? 1 : 0, KOL_BRYL); }                                       // plaster pierwszy: to, co zasłania, nie jest już liczone
    if (pel.length) { P.bryly.uzyj().daj(uB); this.bryly(P.bryly, pel); } if (prze.length) { gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); P.brylyOkno.uzyj().daj(uB); this.bryly(P.brylyOkno, prze); gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); }
    if (this.tnie) { gl.enable(gl.CULL_FACE); if (!this.plytaPelna()) this.zamknijCiecie(pel.concat(prze), wsp); }
    // 2. nerwy: najpierw odcinki schowane za kością (blada nić; po wyborze tylko te, które do niego należą), potem widoczne
    const mn = this.W.grubosc, uN = { ...uNe, ...wsp, uTnijM: this.tnie && this.tnie.nerwy === 'cale' ? 0 : prz.uTnijM, uStan: this.sN.tex, uPx: px * this.dpr, uMinPx: mn.minPx[this.urz] * this.dpr, uGrub: mn.mnoznik, uObwodka: 0, uPrzygasN: this.wyb && this.sk ? .85 : 0, uBrzeg: this.wNatP ? mot.natura.brzegNerwu : 0, uPrzygasT: this.uBr.uPrzygasT, uKule: this.kule, uImp: this.imp ? this.imp.s : 0, uImpM: this.imp ? this.imp.m * mot.impuls.moc : 0 };
    if (uNe.uPrzezA > .01 && (pel.length || prze.length)) { bl(); gl.depthFunc(gl.GREATER); P.nerwyPrzez.uzyj().daj(this.wPrzez ? { ...uN, uPrzezW: this.wPrzez, uPrzezJ: 1 } : this.wNatP && this.sk ? { ...uN, uPrzezA: mot.natura.przezKosc, uPrzezJ: 1 } : { ...uN, uPrzezJ: 0 }); const l = this.lekko; this.lekko = l || K.skala * this.dpr < 16; this.nerwy(P.nerwyPrzez, null, this.wyb && this.sk ? n => this.wyr[n] > .02 : null); this.lekko = l; kb(); }
    P.nerwy.uzyj().daj(uN); this.nerwy(P.nerwy);
    // 3. szkło od wewnątrz na zewnątrz; z każdej grupy tylko powierzchnia najbliższa oka
    const szklo = (L, U) => { if (!L.length) return; if (this.tnie) gl.disable(gl.CULL_FACE); gl.colorMask(false, false, false, false); P.pusty.uzyj().daj(uB); this.bryly(P.pusty, L); gl.colorMask(true, true, true, true); bl(); P.duch.uzyj().daj({ ...uB, ...U }); this.bryly(P.duch, L); kb(); if (this.tnie) gl.enable(gl.CULL_FACE); };
    if (wOknie.length) { gl.colorMask(false, false, false, false); P.szkloPuste.uzyj().daj(uB); this.bryly(P.szkloPuste, wOknie); gl.colorMask(true, true, true, true); bl(); P.szklo.uzyj().daj({ ...uB, ...this.uSzklo }); this.bryly(P.szklo, wOknie); kb(); }
    if (ck > .02) { for (const f of this.wlasneSzklo()) szklo(this.listaBryl(f), this.uSzklo); for (const gr of SZKLO) szklo(this.listaBryl(B => B.kd > .004 && !B.osobno && gr.includes(B.war)), { ...this.uSzklo, uRodz: gr[0] === 'mozg' ? 1 : 0 }); }
    // 4. pola skóry i sama skóra
    const uP = { uPV: K.PV, uV: K.V, uKule: this.kule }; if (this.mapaS > .01) this.wywolan += this.pola.rysujMape(uP, { ...this.uMapa, kr: this.mapaS * ck, lin: this.uMapa.lin * this.dpr });
    if (this.poleS > .01) this.wywolan += this.pola.rysujPole(uP, { ...this.uPole, kr: this.poleS * ck, wyp: this.poleW ?? mot.pole.wypelnienie, lin: this.uPole.lin * this.dpr }, this.poleStr || [1]);
    if (ck > .02) szklo(this.listaBryl(B => B.kd > .004 && B.war === 'skora'), { ...this.uSkora, uSkoraM: this.uSkora.uSkoraM * ck });
    this.strumien.rysuj(this);                                                // ruch wzdłuż drogi: łzy, dźwięk (strumien.js)
    if (!bt && this.pasS > .01 && this.pasyE) this.tlo.pasy(this.uTlo, this.dpr, h, this.pasyE.gora, this.pasyE.dol, this.pasS);                    // pole rozplyw=1: preparat rozpływa się przed tytułem i paskiem widoków
    // 5. odnośniki napisów
    if (!bt) { this.linie.czysc(); this.napisy.linie(this.linie, this.dpr); this.linie.rysuj(w, h); } this.trKl = Siatka.trojkaty; this.rozwijanie.klatka();
  }
  /** szklane bryły podane osobno: każda jest własną grupą, od najdalszej do najbliższej. Części jednej powierzchni (zakręty kory, części torebki) i blady zarys prawej strony to po jednym szkle; gdy i tak jest ich za dużo, wnętrze idzie razem, a kora, móżdżek i pień – zawsze osobno */
  wlasneSzklo() {
    const sz = B => (ZARYS[B.gr] ? B.gr : B.tlem ? 'tlem' : B.str === 'P' && B.wl && this.prawaS ? 'prawa' : B.gr || B.id), G = new Map(); for (const B of this.bl.values()) if (B.osobno && B.kd > .004) { const o = this.lodDla(B), b = o && this.kulaBryly(o, B), k = sz(B); if (b) G.set(k, Math.min(G.get(k) ?? 1e9, this.K.glebokosc(b) - b[3])); }
    const na = ([k, v]) => v - (/^(szklo-|rdzen-kregowy)/.test(k) ? 1e6 : 0), L = [...G].sort((a, b) => na(b) - na(a)), jed = k => B => B.osobno && B.kd > .004 && sz(B) === k; if (G.size <= MAKS_OSOBNO) return L.map(([k]) => jed(k)); const zar = L.filter(([k]) => ZARYS[k]); return [B => B.osobno && B.kd > .004 && !ZARYS[sz(B)], ...zar.map(([k]) => jed(k))];
  }
  /** pole rozplyw= okolicy albo widoku (rdzeń, kręgosłup): preparat dłuższy niż ekran nie wchodzi pod tytuł ani pod pasek widoków */
  rozplywTeraz() { const q = this.sk && this.okolicaTeraz(), w = q && this.widokTeraz(); return !!q && (!!((w && w.rozplyw) ?? q.rozplyw) || this.pasWidokow() && (!!this.wyb || this.K.m < this.okM * 1.15)); }
  /** telefon poziomo, tablet i komputer z paskiem widoków (klasy ustawia powłoka): to, co w kadrze domyślnym wchodzi pod przyciski albo pasek, też się rozpływa; po przybliżeniu widać wszystko */
  pasWidokow() { return this.el.classList.contains('an-niski') || this.el.classList.contains('an-pas'); }
  pakPodstawy() { return this.pakPod ??= Object.keys(this.D.spis.paczki).find(n => /^bryly-mozgowie(-allen)?$/.test(n)) || ''; }
  /** zdjęcie powierzchni cięcia w bieżącym widoku: gotowa tekstura albo null (widok bez zdjęcia ma płaskie pola) */
  zdjTeraz() { const w = this.sk && this.widokTeraz(); return (w && w.zdj && this.zdjecia.get(w.zdj)) || null; }
  /** pole okolicy mrok={p: środek otworu, n: kierunek na zewnątrz, r: promień mm, s: siła 0–1, gleb: [węzły]}: wnętrze otworu (przewodu słuchowego) oglądane przez jego wejście ciemnieje z głębokością, a te same ściany widziane z innej strony zostają jasne */
  mrokTeraz() {
    const q = this.sk && this.okolicaTeraz(), m = q && q.mrok, w = m && this.widokTeraz(), V = this.K.V; if (!m || (w && (w.ciecie || w.rozsun)) || (m.gleb && !(w && w.gleb === false) && !m.gleb.includes(this.wezelGl().id))) return { uMrok: [0, 0, 0, 1], uMrokN: [0, 0, 0, 0] };
    const o = (a, d) => [0, 1, 2].map(i => V[i] * a[0] + V[4 + i] * a[1] + V[8 + i] * a[2] + V[12 + i] * d); return { uMrok: [...o(m.p, 1), m.r], uMrokN: [...o(m.n, 0), m.s] };
  }
  /** obraz kładziony na bryły okolicy (malowane powierzchnie cięcia preparatu): tekstura i wysokość rzeźby w mm albo null, dopóki się nie wczyta */
  obrazTeraz() { const q = this.sk && this.okolicaTeraz(), Z = q && q.obraz && this.zdjecia.get(q.obraz); return Z ? { tex: Z.tex, rz: Z.rz || .25 } : null; }
  /** rysunek przekroju już całkiem widać – nie trzeba domykać cięcia barwą tkanki */
  plytaPelna() { if (!this.naMiejscu()) return false; for (const B of this.bl.values()) if (B.wid && B.kp >= .995) return true; return false; }
  /** bryły do narysowania: [paczka, zakresy]; krótką przerwę z samych niewidocznych brył (krycie 0 – shader i tak je wyrzuca) rysuje razem z sąsiadami, żeby nie mnożyć poleceń */
  listaBryl(war) { const W = [], T = this.tnie && this.prze.uni.uTnij; for (const P of this.pakiB) { const Z = []; let przerwa = 0, czysta = false; for (const o of P.ob) { const B = o.B; if (this.lodDla(B) !== o || !war(B)) { if (czysta && this.sB.bierz(o.nr, 0) <= .002 && this.sB.bierz(o.nr, 3) <= .002) przerwa += o.t[1]; else czysta = false; continue; } const b = this.kulaBryly(o, B); if (!this.K.wKadrze(b) || (T && !B.wid && !B.cale && T[0] * b[0] + T[1] * b[1] + T[2] * b[2] + T[3] > b[3])) { if (czysta && o.t[1] <= MOSTEK_KADR) przerwa += o.t[1]; else czysta = false; continue; } if (czysta && przerwa && przerwa <= MOSTEK_B) Z.push([o.t[0] - przerwa, przerwa]); Z.push(o.t); przerwa = 0; czysta = true; } if (Z.length) W.push([P, Z]); } return W; }
  bryly(prog, L) { for (const [P, Z] of L) { prog.daj({ uNr0: P.nr0 }); this.wywolan += P.s.rysuj(Z); } }
  nerwy(prog, tylko, kawalki) { if (this.bezNerwow) return; const L = this.lekko; for (const R of this.rury) this.wywolan += R.rysuj(this.K, this.wz, tylko && (n => this.wz[n] > .0005 && tylko(n)), L, this.K.skala * this.dpr, kawalki); }
  /** barwa domknięcia cięcia po wyborze: to samo przygaszenie co w bryly.js (przygas) */
  przygaszona(c) { if (!this.wyb || !this.sk) return c; const [r, g, b, j] = this.uBr.uPrzygasT, o = this.uBr.uPrzygasO, lum = (x, y, z) => .3 * x + .55 * y + .15 * z, l = lum(...c), T = [r, g, b], tl = Math.max(.02, lum(r, g, b)); return c.map((v, i) => { const s = l * (.45 + .55 * T[i] / tl); return ((v + (s - v) * o) * j) * .84 + T[i] * .16; }); }
  zamknijCiecie(L, wsp) {
    const T = this.W.motywy[this.mot].bryly, gr = {}, pl = this.prze.uni.uTnij; for (const [P, Z] of L)                                      // domyka się tylko to, co płaszczyzna naprawdę przecina
      for (const o of P.ob) if (!o.B.wid && !o.B.cale && Z.includes(o.t) && Math.abs(pl[0] * o.b[0] + pl[1] * o.b[1] + pl[2] * o.b[2] + pl[3]) < o.b[3]) { const g = o.mat && T[o.mat] ? o.mat : T[o.g] ? o.g : 'narzad'; ((gr[g] || (gr[g] = new Map())).get(P) || (gr[g].set(P, []), gr[g].get(P))).push(o.t); }
    for (const [g, m] of Object.entries(gr)) { const tk = this.wNat ? { chrzastka: '#C6D1CC', miesien: '#A25247', plyn: '#C98F7C' }[g] || '#DDBF9C' : this.wTk && T.tkanka[g === 'plyn' ? 'jama' : g === 'mozg' || g === 'rdzen' || g === 'jadro' ? 'szara' : 'biala'], b = liniowy(tk || T[g].barwa), c = tk ? b : liniowy(T[g].cien), k = this.przygaszona(b.map((v, i) => v * .8 + c[i] * .2)); this.P.pelnyPusty.uzyj().daj({ ...wsp, uStan: this.sB.tex }); this.prze.zamknij(this.K, () => { this.P.pelnyPusty.uzyj(); this.bryly(this.P.pelnyPusty, [...m]); }, { uBarwa: k, uBarwa2: c, uKresk: this.W.przekroj.kreski, uMm: this.W.przekroj.kreskiMm }); }
  }

  /** tryb: 'uklad' (układ nerwowy) albo 'zmysly'; ciało zostaje to samo, zmienia się to, co jest pokazane i nazwane */
  ustTryb(t) { if (t === this.tryb) return; this.tryb = t; this.wybierz(null, { cicho: true }); this.ustOkolice(null); this.przelicz(); this.na.tryb && this.na.tryb(t); this.zadanie(); }

  // ——— kamera z zewnątrz ———
  /** gotowe spojrzenia: przod, tyl, lewy, prawy, gora, dol */
  widok(n) { const [az, el] = { przod: [this.W.kamera.az, this.W.kamera.el], tyl: [180, 0], lewy: [90, 0], prawy: [-90, 0], gora: [0, 82], dol: [0, -82] }[n]; return this.K.lec({ az, el }, this.bez ? 0 : 700); }
  /** kadr okolicy z danych (cel, szer, wys, az, el): na tablecie i komputerze temat odsuwa się od kolumny napisów (strona: 1 – napisy po prawej, -1 – po lewej, 0 – po obu); tel i pion – poprawki na wąskie ekrany */
  kadrOkolicy(q, uj = {}) {
    const [w, h] = this.K.wolne(), waski = this.urz === 'telefon', pion = h > w, z = this.zWidokiem(q), k = { ...z, ...(pion ? z.pion : null), ...(waski ? z.tel : this.K.H < 480 ? z.niski : null) /* telefon poziomo */, ...uj }, st = waski ? 0 : k.strona || 0, uzyt = waski ? 1 : st ? (pion ? .70 : .72) : pion ? .80 : .74, skala = Math.min(w * uzyt / k.szer, h * (waski ? .8 : .94) / (k.wys || k.szer)), a = k.az * Math.PI / 180, dx = st * Math.min(w * .11, 150) / skala;
    return { az: k.az, el: k.el, cel: [k.cel[0] + Math.cos(a) * dx, k.cel[1] + Math.sin(a) * dx, k.cel[2]], skala };
  }
  /** lot: 'calosc' | {cel:[x,y,z], szer, wys (mm), az, el} | nazwa okolicy ze spisu; o: czas w ms albo {czas, az, el} – inne ujęcie tej samej okolicy */
  lec(c, o) {
    const { czas, widok, ...uj } = typeof o === 'object' && o ? o : { czas: o }, T = czas ?? this.W.ruch.lot; if (c === 'calosc' || (c === 'o-cala-postac' && !widok)) { this.kadr = null; this.ustOkolice(null); this.przelicz(); const k = this.W.kamera; return this.K.lec({ az: Math.abs(this.K.prosty().az) > 95 ? 180 - k.az : k.az, el: k.el, cel: SRODEK, skala: this.K.calosc(), cal: true }, T); }
    if (typeof c === 'string') {
      const q = (this.D.spis.okolice || {})[c]; if (!q) return Promise.resolve(false); if (this.wyb && c !== this.okol && !this.wyb.L.some(S => (q.st || []).some(i => this.D.spis.st[i].id === S.id))) this.wybierz(null, { cicho: false, skad: 'okolica' });
      this.kadr = c; this.ustOkolice(c, widok); if (widok && this.widokiOkolicy().some(w => w.id === widok)) { this.wid = widok; this.napisy.kolK = null; } this.naprawGl(); const wd = this.widokTeraz(); if (wd && this.wyb && this.pozaWidokiem(wd)) this.wybierz(null, { skad: 'karta' });                    // wybrana struktura należy do innego widoku
      if (wd) { if (q.rozsun) { this.rozsuniecie = wd.rozsun ?? q.rozsunStart ?? 0; this.przesunBryly(); } this.ustCiecie(wd.ciecie || null, T === 0); this.na.widok && this.na.widok(wd); } const k = this.kadrOkolicy(q, uj); this.okM = Math.max(1, k.skala / this.K.calosc()); this.trzymaj = true; this.zlozWarstwy(); this.dociagnij(q.cel, k.skala / this.K.calosc()); const l = this.K.lec(k, T); this.przelicz(); this.trzymaj = false; return l;
    }
    const [w, h] = this.K.wolne(), skala = Math.min(w / (c.szer || 300), h / (c.wys || c.szer || 300)); this.dociagnij(c.cel, skala / this.K.calosc()); return this.K.lec({ az: c.az, el: c.el, cel: c.cel, skala }, T);
  }
  /** osie nerwu w mm (np. dla rysunku, który ma wyrosnąć z postaci): [{P: [x,y,z,…], r: [promień,…], D0: droga od rdzenia, str}] */
  osNerwu(k, str) { const S = this.D.st.get(k), G = this.D.grupy.get(k); return (G ? G.czl.map(x => this.D.st.get(x)) : S ? [S] : []).filter(Boolean).flatMap(s => ['L', 'P', 'S'].filter(q => !str || q === str || q === 'S').flatMap(q => s.nry[q].map(n => { const e = this.D.E[n], o = os(e); return { klucz: s.klucz, str: q, n: o.n, P: o.P, r: o.r, s: o.s, D0: e.D0 }; }))); }
  /** punkt w mm → [x px, y px, odległość od oka w mm]; z powrotem: K.zEkranu(x, y, odległość) */
  naEkran(p) { return this.K.rzut(p[0], p[1], p[2], [0, 0, 0]); }
  oddal() { const K = this.K, s = K.skala / 2.3; K.lec(s < K.calosc() * 1.12 ? { cel: SRODEK, skala: K.calosc() } : { skala: s }, 460); }
  /** ile miejsca zajmują nakładki: {gora, dol, lewy, prawy} w px; zaraz po wyborze (karta wysuwa się chwilę później) kadr liczy się jeszcze raz */
  margines(m, o = {}) { this.K.margines(m, o.odRazu, o.stoj, o.baz); if (this.wyb && this.wyb.bryly && this.ostKadr && performance.now() - this.ostKadr.t < 900) { this.odNowa = true; this.kadruj(this.ostKadr.o); this.odNowa = false; } this.napisy.trzeba = true; this.zadanie(); }
  stan() { const K = this.K; return { az: +K.az.toFixed(1), el: +K.elw.toFixed(1), ro: +K.ro.toFixed(1), cel: K.cel.map(v => +v.toFixed(1)), m: +K.m.toFixed(3), wyb: this.wyb && [this.wyb.klucz, this.wyb.str], warstwy: { ...this.warstwy }, glebokosc: this.gleb, motyw: this.mot, tryb: this.tryb, okolica: this.okol, widok: this.sk && this.widokiOkolicy().length ? this.wid : null, przekroj: this.tnie && !this.ciecie ? this.tnie.wej : null }; }
  ustaw(s) { const K = this.K; K.przerwij(); if (s.motyw) this.motyw(s.motyw); if (s.warstwy) this.warstwy = { ...s.warstwy }; if (s.tryb) this.tryb = s.tryb; K.ro = s.ro || 0; if (s.az != null) K.az = s.az; if (s.el != null) K.elw = s.el; if (s.cel) K.cel = s.cel.slice(); if (s.m) K.lnS = Math.log(s.m * K.calosc()); K.skok = true; K.licz(); if ('przekroj' in s) this.przekroj(s.przekroj); if ('okolica' in s) { this.ustOkolice(s.okolica); const wd = s.widok && this.widokiOkolicy().find(w => w.id === s.widok); if (wd) { this.wid = s.widok; this.ustCiecie(wd.ciecie || null, true); } } if (s.glebokosc) this.glebokosc(s.glebokosc); this.przelicz(true); if ('wyb' in s) this.wybierz(s.wyb && s.wyb[0], { str: s.wyb && s.wyb[1], lot: false }); this.zadanie(); }
  /** liczby do testów i pomiarów */
  diag() { return { klatek: this.klatek, wywolan: this.wywolan, trojkatyKlatki: Math.round(this.trKl || 0), ms: +(this.msJS || 0).toFixed(2), dpr: this.dpr, urz: this.urz, trojkatyNerwow: this.rury.reduce((a, r) => a + r.nt, 0), trojkatyBryl: this.pakiB.reduce((a, p) => a + p.nt, 0), odcinkow: this.D.E.filter(Boolean).length, praca: !!this.raf || !!this.wejscie, paczki: [...this.gotowe] }; }
  zwolnij() { this.koniec = true; if (this.powloka) this.powloka.zwolnij(); this.pola.zwolnij(); this.plaster.zwolnij(); this.strumien.zwolnij(); cancelAnimationFrame(this.raf); clearTimeout(this.tO2); clearTimeout(this.tZap); if (this.ob) this.ob.disconnect(); document.removeEventListener('visibilitychange', this.fWid); this.K.zwolnij(); this.napisy.zwolnij(); this.glebia.zwolnij(); for (const r of this.rury) r.zwolnij(); for (const p of this.pakiB) p.zwolnij(); this.cien.zwolnij(); const x = this.gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); this.plotno.remove(); this.el.classList.remove('an', 'an-dzien', 'an-noc'); }
}
Object.assign(Atlas.prototype, Wybor, Odkrywanie, Zdjecie, Widoki, Zaslony, Pamiec);
