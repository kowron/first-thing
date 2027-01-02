/* ATLAS 3D – silnik (three.js). Globalnie: Atlas3D.otworz(el, opcje) → Promise<atlas>
   opcje: dane (obiekt | adres dane3d.json), cialo (adres katalogu ze spis.json | null), drzewo {id:{n,la,od,gr,u,r}}, nazwa(id,str)→tekst, numer(id,str)→liczba, motyw, plec, stan, wejscie (false = bez animacji otwarcia),
          uklad ('t'|'z'|'o'), omijaj()→[elementy leżące na płótnie, których podpisy nie mają zasłaniać], wstepne:{'spis.json': obietnica…}, dane przyjmuje też zapis skompresowany v2,
          na:{wybor(id,str,skad)→false zatrzymuje, najazd(id|null,str), kamera(stan), widoczne(lista), gotowe(paczka, n, razem), rozklad(czy), blad(e)}   (e.kod: 'brak-webgl' | 'utrata' | 'dane')
   atlas: uklad(k,{dane,drzewo}) (tętnice/żyły/oddechowy – jeden naraz, kamera zostaje) obok(k|null,{dane,drzewo}) (blade naczynia innego układu w tle, nieklikalne) wybierz leć/lec widok obroc przybliz warstwy glebokosc podswietl podpisy zakryj rozwin plec motyw margines widoczne stan ustaw rozklad rozmiar zamknij – opis w PLAN.md i USTALENIA.md
   układ oddechowy ('o', dane z lib/odd.py: e rury i linie, b bryły, pk punkty, sc sceny, paczki siatek odd-*): moduły odd.js i przekroj.js; wybór działa na id bryły, łatki, linii, punktu i pozycji zbiorczej (wszystkie części naraz), scena może ciąć ciało płaszczyzną z zamkniętym przekrojem (a.tnij([nx,ny,nz,d] | null))
   suwak głębokości: 0 skóra+mięśnie · .25 mięśnie · .5 mięśnie głębokie · .75 kości i narządy (domyślnie) · 1 same tętnice */
import * as T from 'three';
import { przygotuj, para, droga, punkt, KOLA, PIEN, drugie } from './dane.js';
import { MOTYWY, CSS, barwyUkladu } from './motyw.js';
import { rozkodujDane } from './dane2.js';
import { Rury } from './rury.js';
import { Kamera, CALOSC } from './kamera.js';
import { Soczewka } from './soczewka.js';
import { Cialo, Glebia, rozpakuj } from './cialo.js';
import { Tlo } from './tlo.js';
import { Podpisy } from './podpisy.js';
import { najlepszyWidok } from './widok.js';
import { Rozklad } from './rozklad.js';
import { Oddechowy, ustawRozpakuj } from './odd.js';
import { Pokarmowy } from './pok.js';
import { Odkrywanie } from './odkryj.js';
const ogr = (x, a, b) => Math.min(b, Math.max(a, x)), sm = (a, b, x) => { x = ogr((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
/** rozpiętość punktów na ekranie w mm względem c: [lewo, prawo, góra, dół] */
const pudlo = (P, R, U, c) => { let a = 1e9, b = -1e9, d = 1e9, e = -1e9; for (const p of P) { const X = p[0] - c[0], Y = p[1] - c[1], Z = p[2] - c[2], x = X * R[0] + Y * R[1] + Z * R[2], y = -(X * U[0] + Y * U[1] + Z * U[2]); if (x < a) a = x; if (x > b) b = x; if (y < d) d = y; if (y > e) e = y; } return [a, b, d, e]; };
/** najmniejsze przesunięcie w jednej osi: punkt t (px od środka) w środkowej części ±sr·w, całość (a…b mm przy skali s) w kadrze, jeśli się mieści */
const najm = (t, a, b, w, s, sr) => { let v = ogr(t, -sr * w, sr * w); const l = v + a * s, p = v + b * s, z = .45 * w; if (p - l <= 2 * z) { if (p > z) v -= p - z; else if (l < -z) v -= l + z; } return ogr(v, -.36 * w, .36 * w); };
export { rozkodujDane }; ustawRozpakuj(rozpakuj);
export const OKOLICE = {                                                 // cel, azymut, wysokość, szer. i wys. kadru w mm
  nos: [[0, -146, 1499], -90, 0, 122, 112], krtan: [[0, -107, 1408], 32, 6, 96, 96], tchawica: [[2, -95, 1318], 0, 3, 190, 230], pluca: [[2, -110, 1228], 0, 3, 330, 330], oplucna: [[2, -110, 1210], 0, 3, 360, 370], srodpiersie: [[2, -98, 1240], 70, 4, 236, 270],
  usta: [[0, -146, 1452], -90, 2, 128, 124], gardlo: [[0, -92, 1432], -90, 2, 118, 168], przelyk: [[4, -96, 1262], 20, 3, 210, 320], zoladek: [[34, -128, 1098], 4, 4, 236, 220], jelita: [[0, -120, 985], 0, 3, 300, 330], watroba: [[-16, -112, 1108], 0, 4, 270, 220], otrzewna: [[4, -120, 1020], 0, 4, 320, 400], odbytnica: [[0, -52, 838], -38, 4, 150, 178],       /* układ pokarmowy */
  calosc: null, glowa: [[4, -88, 1492], 32, 4, 330, 400], kg: [[285, -78, 1050], 14, 4, 420, 860], klatka: [[4, -168, 1228], 0, 3, 420, 420], brzuch: [[0, -72, 1020], 0, 3, 360, 380], miednica: [[0, -122, 848], 0, 6, 350, 300], kd: [[105, -70, 395], 16, 4, 380, 960],
};
/* barwy naczyń w tle innego układu: czytelne, ale blade */
const tloUkl = (m, k) => { const B = barwyUkladu(m, k); return k === 't' ? { ...B, tlum: m === 'noc' ? '#d85a4e' : '#d0665b', tlumMoc: .92 } : k === 'z' ? { ...B, tlum: m === 'noc' ? '#4a6fb8' : '#6f8fc9', tlumMoc: .92 } : B; };
const pobierz = async a => { const r = await fetch(a); if (!r.ok) throw Object.assign(new Error('Nie udało się wczytać: ' + a), { kod: 'dane' }); return r.json(); };

class Atlas {
  constructor(el, o, dane) {
    this.el = el; this.o = o; this.na = o.na || {}; this.bez = matchMedia('(prefers-reduced-motion: reduce)').matches; el.classList.add('a3d'); if (!document.getElementById('a3d-css')) { const s = document.createElement('style'); s.id = 'a3d-css'; s.textContent = CSS; document.head.append(s); }
    let R; try { R = this.R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', stencil: false }); } catch (e) { throw Object.assign(new Error('Ta przeglądarka nie potrafi pokazać modelu 3D (brak WebGL 2).'), { kod: 'brak-webgl', powod: e }); }
    R.autoClear = false; R.toneMapping = T.NeutralToneMapping; R.info.autoReset = false; el.prepend(R.domElement);
    this.socz = new Soczewka(); this.zas = new Map(); this.wstaw(dane, o.drzewo, o.uklad || 't');
    this.nazwaF = o.nazwa || ((id) => (this.A.D[id] && this.A.D[id].n) || id); this.numF = o.numer || null;
    this.K = new Kamera(el, { zadanie: () => this.zadanie(), klik: (p, typ, dwa, cel, lot) => this.klik(p, typ, dwa, cel, lot), najazd: (p, e) => this.najazdNa(p, e), poczatek: () => { this.oglPocz = true; if (this.na.ruch) this.na.ruch(); }, nacisk: p => { const t = this.traf(p[0], p[1], 22); if (t) this.ustNaj(t.n, null); }, oddal: () => { const K = this.K, s = K.skala / 2.3; K.lec(s < K.calosc() * 1.12 ? { cel: CALOSC.cel, skala: K.calosc() } : { skala: s }, 460); }, lupa: (p, wyb) => this.lupa(p, wyb), wlasny: () => { if (!this.trzymaOkol()) this.okol = null; }, punktPod: (x, y) => this.punktPod(x, y), osObrotu: () => this.osObrotu() }); this.K.bezRuchu = this.bez;
    this.tlo = new Tlo(); this.C = new Cialo(this.socz, o.motyw || 'noc'); this.G = new Glebia(); this.napisy = new Podpisy(el, this); this.dym = document.createElement('div'); this.dym.className = 'a3d-dym'; el.append(this.dym);
    this.C.uklad(this.ukl, this.A.poId.has('pien-plucny'), this.A.poId.has('z-glowna-gorna')); this.rozw = false; this.pl = o.plec || 'm'; this.C.plec = this.pl; this.diskS = 0; this.brud = true; this.klatek = 0; this.jakosc = 0; this.czasy = []; this.fr = new T.Frustum(); this.mx = new T.Matrix4(); this.oN = null; this.ost3 = [0, 0, 0];
    this.ustMotyw(o.motyw || 'noc'); this.rozmiar(); this.progi(true);
    R.domElement.addEventListener('webglcontextlost', this.fUtr = e => { e.preventDefault(); this.utr = true; clearTimeout(this.tUtr); this.tUtr = setTimeout(() => this.utr && !this.graSp /* [gra] */ && this.blad(Object.assign(new Error('Karta graficzna przerwała rysowanie modelu 3D.'), { kod: 'utrata' })), 2500); });
    R.domElement.addEventListener('webglcontextrestored', this.fWr = () => { this.utr = false; clearTimeout(this.tUtr); this.rozmiar(); this.rury.wyslij(); this.zadanie(); });
    if (typeof ResizeObserver === 'function') { this.ob = new ResizeObserver(() => this.rozmiar()); this.ob.observe(el); } this.fWid = () => { if (!document.hidden) this.zadanie(); }; document.addEventListener('visibilitychange', this.fWid);
    if (o.stan) this.ustaw(o.stan); else if (o.wejscie !== false && !this.bez) { this.wejscie = { t: 0 }; this.K.az = -34; this.K.lnS -= .10; this.K.licz(); }
    this.zadanie();
  }
  // ——— układy: tętnice (t), żyły (z), oddechowy (o) – zawsze jeden naraz, w tym samym ciele i tej samej kamerze ———
  zbuduj(ukl, dane, drzewo) { const t0 = performance.now(), A = Object.assign(przygotuj(dane, drzewo, this.o.tylko && this.o.tylko[ukl]), { k: ukl }), rury = new Rury(A, this.socz), sc = s => { const x = new T.Scene(); x.matrixWorldAutoUpdate = false; x.add(s); return x; }, z = { A, rury, s: [rury.rury, rury.tlum, rury.duch, rury.posw].map(sc), ms: Math.round(performance.now() - t0) }; this.zas.set(ukl, z); return z; }
  /** naczynia układu do rysowania (raz zbudowane zostają w pamięci) i czysty stan egzemplarzy */
  wstaw(dane, drzewo, ukl) {
    const z = this.zas.get(ukl) || this.zbuduj(ukl, dane, drzewo);
    this.ukl = ukl; this.el.classList.toggle('uz', ukl === 'z'); this.el.classList.toggle('uo', ukl === 'o'); this.el.classList.toggle('up', ukl === 'p'); this.czekaO = null; this.scT = this.scU = this.scP = this.scS = this.scOk = null; this.odkW = null; this.odkG = 0; if (this.tnO) this.tnO.cel = 0; z.rury.u.uImpS.value.set(...(ukl === 'o' ? [900, 7000] : [160, 9000])); this.A = z.A; this.rury = z.rury; z.rury.u.uKier.value = ukl === 'z' || ukl === 'p' ? -1 : 1; [this.sR, this.sT, this.sD, this.sP] = z.s; this.czasBud = z.ms; const N = this.N = this.A.E.length; for (const k of ['wz', 'wzC', 'przyg', 'wyr', 'naj', 'zlo']) this[k] = new Float32Array(N); for (const k of ['rola', 'zlC', 'wyrJest']) this[k] = new Uint8Array(N);
    for (let n = 0; n < N; n++) { for (let k = 0; k < 4; k++) this.rury.ust(n, 0, k, 0); this.rury.ust(n, 1, 1, -1); this.rury.ust(n, 1, 3, 0); } this.rury.wyslij(); this.numery = new Map(); [...this.A.poId.keys()].forEach((k, i) => this.numery.set(k, i + 1)); this.wyb = null; this.krazki = []; this.imp = null; this.najN = -1; this.najZ = null; this.najK = ''; this.wzS = null; if (this.lup) this.lupa(null);
  }
  /** przełączenie układu: naczynia cofają się do serca, na ich miejscu wyrastają naczynia nowego układu; kamera zostaje. o = {dane (obiekt | adres | obietnica), drzewo, nazwa, numer} – potrzebne tylko za pierwszym razem */
  async uklad(k, o = {}) {
    if (!k || (k === this.ukl && !this.org)) return this.ukl; if (this.org && k === this.ukl) { this.orgKoniec(); this.ukl = ''; } const nr = this.uNr = (this.uNr || 0) + 1; let d = null; if (!this.zas.has(k)) { d = await o.dane; if (typeof d === 'string') d = await pobierz(d); d = await rozkodujDane(d); if (!d || !Array.isArray(d.e)) return false; } if (this.koniec || nr !== this.uNr) return false; if (d) this.zbuduj(k, d, o.drzewo);       // siatki nowego układu powstają, zanim stary zacznie się chować – bez pustego szkieletu
    if (this.org) this.orgKoniec(); if (this.rozkl) this.rozkladKoniec(); if (this.scOk) this.scenaOkolicy(null); if (this.wyb) this.wybierz(null); this.podswietl(null); this.obok(null); this.koniecWejscia(); if (!this.bez && this.klatek) await new Promise(ok => { this.wejscie = { t: 0, T: 460, kier: -1, ok }; this.napisy.trzeba = true; this.zadanie(); }); if (this.koniec || nr !== this.uNr) return false;
    if (o.nazwa) this.nazwaF = o.nazwa; if (o.para) this.paraF = o.para; if (o.numer) this.numF = o.numer; this.wejscie = null; this.wejF = null; this.napisy.wyczysc(); this.wstaw(d, o.drzewo, k); this.C.uklad(k, this.A.poId.has('pien-plucny'), this.A.poId.has('z-glowna-gorna')); this.C.oczy = false; if (this.A.odd) this.wczytajOdd(); this.barwy(this.mNazwa, this.mNazwa, 0); this.progi(this.bez); if (!this.bez) this.wejscie = { t: 0, T: 1500 }; this.mOst = null; this.gotGl = false; this.napisy.trzeba = true; this.brud = true; this.zadanie(); return k;
  }
  /** wejście: krew od razu rozpływa się od serca po całym drzewie (nie czeka na wczytanie ciała), postać obraca się do przodu; pierwszy gest kończy je od razu */
  krokWejscia(dt) {
    const w = this.wejscie; if (!w || w.stoi) return false; if (w.kier === -1) { w.t += dt; const x = Math.min(1, w.t / w.T); this.wejF = Math.pow(1 - x, 1.5) * 1900; if (x >= 1) { w.stoi = true; w.ok(); } return true; }
    if (this.wyb || (this.K.pal.size && !w.T)) return this.koniecWejscia(); if (!w.t && !w.T) this.K.lec({ az: 0, el: 0, cel: CALOSC.cel, skala: this.K.calosc() }, 2300); w.t += dt; const T0 = w.T || 2300, x = Math.min(1, w.t / T0), f = (1 - Math.pow(1 - x, 1.7)) * 1900; if (x >= 1) return this.koniecWejscia(); this.wejF = f; return true;
  }
  /** każdy wybór, gest i lot z panelu kończy animację otwarcia */
  koniecWejscia() { if (this.wejscie) { if (this.wejscie.ok) this.wejscie.ok(); this.wejscie = null; this.wejF = null; this.rosnie = true; this.napisy.trzeba = true; this.brud = true; } return true; }
  blad(e) { if (this.na.blad) this.na.blad(e); else console.error(e); }
  nazwa(id, str) { const x = this.A.odk && !this.org && (!this.wyb || (this.odkS && this.odkS.has(id) && this.wyb.id !== id)) && this.A.odk.n[id]; return x || this.nazwaF(id, str); }
  rozkoduj(d) { return rozkodujDane(d); }
  numer(id, str) { return this.numF ? this.numF(id, str) : this.numery.get(id); }
  // ——— wczytywanie ciała ———
  async wczytajCialo(adres) {
    if (!adres) return; adres = adres.replace(/\/?$/, '/'); let sp; try { sp = await this.plik(adres, 'spis.json'); } catch (e) { this.blad(e); return; } const zr = sp.paczki || sp, L = (Array.isArray(zr) ? zr : Object.entries(zr).map(([n, q]) => ({ ...q, n }))).map(p => typeof p === 'string' ? { n: p } : p); this.adresC = adres; const nn = p => p.n || p.nazwa || ''; this.odloz = L.filter(p => nn(p) === 'zyly').map(p => ({ ...p, adres })); const zw = L.filter(p => nn(p) !== 'zyly' && !/^(odd|pok)-/.test(nn(p))); if (this.A.odd) { await this.wczytajPaczki(zw.slice(0, 1), adres); this.wczytajOdd(); await this.wczytajPaczki(zw.slice(1), adres); } else await this.wczytajPaczki(zw, adres);       // paczki odd-* dopiero po włączeniu układu oddechowego
  }
  /** plik ciała; panel może zacząć pobieranie wcześniej, razem z silnikiem (opcja wstepne:{nazwa: obietnica JSON}) */
  async plik(adres, n) { const w = this.o.wstepne && this.o.wstepne[n]; if (w) { this.o.wstepne[n] = null; try { return await w; } catch { /* spróbuj zwyczajnie */ } } return pobierz(adres + n); }
  async wczytajPaczki(L, adres) {
    let n = this.C.paczki.length ? 1 : 0; const pocz = n;
    for (const p of L) { if (this.koniec) return; const nz = p.n || p.nazwa || p.id || p.pak || p.plik; try { const j = await this.plik(adres, p.plik || nz + '.json'); if (this.koniec) return; const d = await rozpakuj(j); if (this.koniec) return; const pk = this.C.dodaj(d, nz); await this.skompiluj(pk); if (this.koniec) return; if (!n && this.bez) this.C.krok(0, true); n++; /* ciało wyłania się wokół już płynącej krwi */ this.brud = true; this.gotGl = false; this.zadanie(); if (this.wyb) this.C.przelicz(); if (this.na.gotowe) this.na.gotowe(nz, n - pocz, L.length); } catch (e) { this.blad(Object.assign(e, { kod: e.kod || 'dane' })); } await new Promise(r => setTimeout(r, 30)); }
  }
  /** shadery nowej paczki kompilują się w tle, zanim ją pokażemy – bez przycięcia obrazu */
  async skompiluj(p) { const { R, C, K } = this; try { if (R.compileAsync) await Promise.race([Promise.all([R.compileAsync(C.pelne, K.kam), R.compileAsync(C.szklo, K.kam), R.compileAsync(C.skora, K.kam)]), new Promise(r => setTimeout(r, 4000))]); } catch { /* skompilują się przy pierwszym rysowaniu */ } p.gotowe = true; C.zmiana = true; this.brud = true; }
  // ——— rozmiar, jakość ———
  rozmiar() {
    if (this.koniec || this.graSp /* [gra] */) return; const W = this.el.clientWidth || 1, H = this.el.clientHeight || 1, d = Math.min(window.devicePixelRatio || 1, 2); if (W === this.K.W && H === this.K.H && d === this.dprM) return; this.dprM = d; this.K.rozmiar(W, H); this.R.setPixelRatio(d); this.R.setSize(W, H, false); this.dpr = d; this.socz.rozmiar(W, H, d); this.G.rozmiar(W, H); this.napisy.rozmiar(W, H, d); this.napisy.trzeba = true; this.brud = true; this.gotGl = false; this.odnowR(); this.zadanie();
  }
  ustDpr(d) { if (Math.abs(d - this.dpr) < .01) return; this.dpr = d; this.R.setPixelRatio(d); this.socz.u.uSoczE.value.set(Math.floor(this.K.W * d), Math.floor(this.K.H * d)); this.brud = true; }
  ustMotyw(m) {
    const p = this.mNazwa, n = MOTYWY[m] ? m : 'noc'; this.mNazwa = n; this.mot = MOTYWY[n]; this.el.classList.toggle('noc', n === 'noc'); this.el.classList.toggle('dzien', n === 'dzien'); this.mPrz = p && p !== n && !this.bez && this.klatek ? { a: p, b: n, t: 0 } : null; this.barwy(this.mPrz ? p : n, n, 0); this.napisy.trzeba = true; this.zadanie();
  }
  barwy(a, b, t) { const wl = this.o.barwy || {}, A = { ...barwyUkladu(a, this.ukl), ...wl[a] }, B = { ...barwyUkladu(b, this.ukl), ...wl[b] }; this.rury.motyw(A, B, t); if (this.ob2) { const k = this.ob2.k; this.ob2.z.rury.motyw(tloUkl(a, k), tloUkl(b, k), t); } this.tlo.motyw(A, B, t); this.C.motyw(a, b, t); const s = q => q === 'noc' ? .34 : .42; this.socz.u.uSzklo.value = s(a) + (s(b) - s(a)) * t; this.brud = true; }
  krokMotywu(dt) { const p = this.mPrz; if (!p) return false; p.t = Math.min(1, p.t + dt / 420); if (p.t >= 1) { this.mPrz = null; this.barwy(p.b, p.b, 0); } else this.barwy(p.a, p.b, sm(0, 1, p.t)); return true; }
  // ——— stan naczyń ———
  /** cele wzrostu z powiększenia i wyboru */
  /** o ile bardziej trzeba przybliżyć, zanim naczynie wyrośnie: na małym ekranie i w gęstym układzie żylnym później, a im dalej od środka kadru, tym później
      (najpierw dorasta to, na co patrzymy; rodzic nigdy później niż jego gałąź). Wynik w logarytmie powiększenia, w buforze A.ods */
  odsun(A, k) {
    const K = this.K, { E, kolej } = A, c = K.cel, [fw, fh] = K.wolne(K.marB), sk = K.skala / (Math.min(fw, fh) / 2), G = A.ods || (A.ods = new Float32Array(E.length)), b = Math.log(k === "z" ? 1.3 : k === "t" ? 1.08 : 1) + Math.log(ogr(.40 / K.calosc(), 1, 1.16)); this.celO = [c[0], c[1], c[2]]; G.fill(9);
    for (let i = kolej.length - 1; i >= 0; i--) { const n = kolej[i], e = E[n], d = Math.max(0, Math.hypot(e.b[0] - c[0], e.b[1] - c[1], e.b[2] - c[2]) - e.b[3] * .45) * sk, w = Math.min(G[n], b + (e.zyl ? .16 : 0) + ogr((d - .62) * .8, 0, .95)); G[n] = w; if (e.rod >= 0 && w < G[e.rod]) G[e.rod] = w; } return G;
  }
  odjechal() { const a = this.celO, c = this.K.cel; return !a || Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]) * this.K.skala > 22; }
  progi(odRazu) {
    if (this.scOk && !this.wyb && this.K.m < 1.5 && !this.K.lot) this.scenaOkolicy(null); this.krokOdkryj(); const odkW = this.odkW && this.odkW.size ? this.odkW : null; if (this.A.odd) { this.okO = this.okolicaO(); if (this.A.zost) this.dociagnij(); } const { E, kolej } = this.A, lm = Math.log(Math.max(.01, this.K.m)); const cof = this.wyb && !this.rozw ? .95 : 0, bezOk = this.wyb && !this.rozw ? this.C.bezOk : null, ods = this.odsun(this.A, this.ukl), wzS = this.wyb && this.wzS;       // przy wyborze drobne niezwiązane gałęzie chowają się wcześniej
    for (const n of kolej) { const e = E[n], rola = this.rola[n]; let g = this.rozw || e.m0 <= 0 || rola || this.zlC[n] ? 1 : ogr((lm - cof - ods[n] - e.l0) * e.lk, 0, 1); if (this.A.odd && ((!rola && !this.zlC[n] && this.najN !== n && !this.widacO(e)) || (this.scU && !this.zlC[n] && (rola !== 5 || this.scWl) && this.scU.test(e.id)))) g = 0; if (this.scP && e.br && this.A.k === 'p' && this.scP.has(e.br.ob)) g = 1; if (odkW && odkW.has(n)) g = 1; if (this.org) g = this.org.zb.has(n) || rola ? 1 : 0; if (this.org && g && this.org.blisko && this.org.blisko.has(n) && !this.zlC[n]) g = ogr((lm - Math.log(this.org.m0) - .16) / .22, 0, 1); if (e.pusta || (this.graP && !e.br && !this.wPrzewodzie(e)) /* [gra] */) g = 0; if (e.plec && e.plec !== this.pl) g = 0; if (bezOk && (!rola || rola === 2) && bezOk.includes(e.okol)) g = 0; if (wzS && g < wzS[n]) g = Math.max(g, Math.min(wzS[n], lm >= this.lmS - .03 ? 1 : ogr((lm - ods[n] - e.l0) * e.lk, 0, 1))); if (g > 0 && e.rod >= 0 && !(e.m0 <= 0)) { const w = this.wz[e.rod]; if (!odRazu && w < e.ul - .015) g = 0; } this.wzC[n] = g; if (odRazu) { this.wz[n] = g; this.rury.ust(n, 0, 0, g * g * (3 - 2 * g)); } } if (odRazu) this.rury.wyslij(); if (this.A.odd) this.kryciaO();
  }
  krokStanu(dt) {
    const org = this.org, N = this.N, R = this.rury, uk = this.rozkl ? this.rozkl.zbior : null, od = this.bez, q1 = od ? 1 : 1 - Math.exp(-dt / 135), q2 = od ? 1 : 1 - Math.exp(-dt / 105), mx = dt / 430, jestW = !!this.wyb, jest = jestW || !!org, wej = this.wejscie ? this.wejF || 0 : null; let z = false;
    for (let n = 0; n < N; n++) {
      let c = this.wzC[n], g = this.wz[n]; if (wej != null) { const e = this.A.E[n]; c = Math.min(c, ogr((wej - e.d0) / e.dl, 0, 1)); g = c; if (this.wz[n] !== g) { this.wz[n] = g; R.ust(n, 0, 0, g); z = true; } }
      if (g !== c) { let d = (c - g) * q1; if (!od) d = ogr(d, -mx, mx); g += d; if (Math.abs(c - g) < .002) g = c; this.wz[n] = g; R.ust(n, 0, 0, uk && uk.has(n) ? 0 : g * g * (3 - 2 * g)); z = true; }
      const r = this.rola[n], cp = Math.fround(jest && (r < 4 || r >= 7) && !this.zlC[n] ? (r === 7 ? .74 : r === 10 ? .66 : org && r < 4 && r > 1 ? (jestW ? .66 : .52) : r === 3 ? .30 : r === 2 ? .12 : this.najN === n ? .45 : 1) : 0), cw = Math.fround(r === 5 ? 1 : r === 4 ? .5 : r === 6 ? .3 : r === 2 ? .22 : r === 10 ? .16 : 0), cz = this.zlC[n], cn = this.najN === n || (this.najZ && this.najZ.has(n)) ? 1 : 0;
      let v = this.przyg[n]; if (v !== cp) { v += (cp - v) * q2; if (Math.abs(cp - v) < .01) v = cp; this.przyg[n] = v; R.ust(n, 0, 1, v); z = true; }
      v = this.wyr[n]; if (v !== cw) { v += (cw - v) * q2; if (Math.abs(cw - v) < .01) v = cw; this.wyr[n] = v; R.ust(n, 0, 2, v); z = true; } v = this.naj[n]; if (v !== cn) { v += (cn - v) * (od ? 1 : 1 - Math.exp(-dt / 60)); if (Math.abs(cn - v) < .01) v = cn; this.naj[n] = v; R.ust(n, 0, 3, v); z = true; }
      v = this.zlo[n]; if (v !== cz) { v += (cz - v) * q2; if (Math.abs(cz - v) < .01) v = cz; this.zlo[n] = v; R.ust(n, 1, 3, v); z = true; } this.wyrJest[n] = this.wyr[n] > .3 || this.naj[n] > .02 || this.zlo[n] > .02 ? 1 : 0;
    }
    if (z) R.wyslij(); return z;
  }
  krokImpulsu(dt) {
    const I = this.imp, u = this.rury.u; if (!I) { u.uImpM.value = 0; this.C.blask(null); return false; } I.t += dt; const f = I.t / I.T, cy = Math.floor(f); if (cy >= I.razy) { this.imp = null; u.uImpM.value = 0; this.C.blask(null); return true; } const zy = u.uKier.value < 0;
    u.uImp.value = zy ? I.dl + 60 - (f - cy) * (I.dl + 420) : -60 + (f - cy) * (I.dl + 420); u.uImpM.value = sm(0, .06, f - cy) * (cy === I.razy - 1 ? 1 - .3 * (f - cy) : 1);
    if (I.oddech) { const c = cy % 2, x = f - cy, y = .5 - .5 * Math.cos(Math.PI * x); u.uImp.value = -160 + (c ? 1 - y : y) * (I.dl + 320); u.uImpM.value = .38 * sm(0, .12, x) * (1 - sm(.86, 1, x)) * (cy >= 2 ? .72 : 1); return true; }       // wdech w głąb drzewa, wydech z powrotem; dwa oddechy i cisza
    if (I.blysk) for (const [w, s, sz] of I.blysk) { const d = (u.uImp.value - s) / sz; this.C.blask(w, u.uImpM.value * (d > 0 === zy ? Math.exp(-d * d) : Math.exp(-d * d * .16))); } return true;
  }
  ukryte(n) { return !!(this.rozkl && this.rozkl.ukryte(n)); }
  priorytet(n) { const e = this.A.E[n], r = this.rola[n]; if (r === 6 && this.wyb && this.tow && this.tow.has(e.id)) return this.napisy.zak ? -1 : 640; if (this.org && this.org.gal.has(e.id) && !this.zlC[n] && this.najN !== n && (r === 4 || r === 10) && !this.galazkiP()) return -1; if (this.org && !this.wyb) return this.zlC[n] || this.najN === n ? 700 : r === 4 ? 520 - (this.org.kol.get(e.id) || 0) * 3 - e.cz * .5 : r === 2 && e.p < 2 ? (this.napisy.zak ? -1 : 250 - e.gl) : -1; if (this.org && r === 10) return this.zlC[n] || this.najN === n ? 700 : this.napisy.zak ? -1 : 210; if (this.A.odd) { const w = e.wag || 0; if (this.wyb && this.odkG && (!r || r === 9) && this.odkMozna(e)) return 312; if (this.wyb) return r === 5 ? (this.wyb.grupa ? (this.wyb.nry.length > 12 ? 360 : 640) + w : 1000) : this.zlC[n] || this.najN === n ? 700 : r === 4 ? 520 + w - (e.kol > 7 && e.kol < 12 ? 60 : 0) : r === 3 ? 390 : r === 9 ? (this.napisy.zak ? -1 : 240 + w) : -1; if (this.zlC[n]) return 700; if (this.odkG && e.odw) return 40 + e.odw * .5; return (this.odkG ? (this.okol && this.okol !== 'calosc' && !this.wOkol((this.A.D[e.id] || {}).r, this.okol) ? .2 : .6) : 1) * [0, 62, 46, 32, 20][e.p] - (e.kol > 7 ? 14 : 0) + (e.br && !e.lt ? 6 : 0) + w * .7; } if (this.wyb) { if (r === 5) return 1000; if (this.zlC[n] || this.najN === n) return 700; if (r === 4) return 520 - e.ul * 20; if (r === 3) return 390; if (r === 6) return this.napisy.zak ? -1 : 300; if (r === 7) return 200; return -1; } if (this.zlC[n]) return 700; return [0, 62, 46, 32, 20][e.p]; }
  zaslon(o, r) { const g = this.G.w_(o[0], o[1]); return g < o[2] - r - 3.5; }
  // ——— soczewka ———
  krokSoczewki(dt) {
    const K = this.K, [fw, fh] = K.wolne(), mn = Math.min(fw, fh), od = this.bez, L = []; let r = false; { const v = this.C.uSk.value; v.x = 1 - .86 * sm(1.5, 4.2, K.m); v.y = .93 * (1 - sm(.02, .25, this.C.gl)) * (1 - .25 * sm(2, 5, K.m)); } { const kor = this.krazki.some(g => g.sila > .01); this.C.kosciCale(this.wyb ? !!this.C.kc || this.diskS < .04 : kor && !!this.C.kc); } const chce = sm(1.75, 3.3, K.m) * (this.wyb || this.C.kc ? .0 : 1) * (this.ognT ? 1 : 0) * (this.A.odd || this.org ? 0 : 1) * (this.C.gl > .97 ? 0 : 1) * (this.rozkl ? 0 : 1); const d = chce - this.diskS; if (Math.abs(d) > .002) { this.diskS += d * (od ? 1 : 1 - Math.exp(-dt / 160)); r = true; } else this.diskS = chce;
    if (this.diskS > .01) L.push({ x: K.cel[0], y: K.cel[1], z: K.cel[2], R: mn * (.30 + .05 * sm(3, 9, K.m)), zapas: 7 / Math.max(1, K.m * .35) + 1.5, sila: this.diskS });
    const sk = K.skala, gr = 9 + 27 * sk;       // wykrój wzdłuż tętnicy: stała szerokość na ekranie, z daleka węższa, zawsze szerszy od samego naczynia
    for (const g of this.krazki) { const c = (this.wyb && !this.C.kc ? 0 : g.cel) - g.sila; if (this.wyb && !this.C.kc) r = true; if (Math.abs(c) > .003) { g.sila += od ? c : ogr(c * (1 - Math.exp(-dt / 190)), -dt / 260, dt / 520); r = true; } else g.sila = g.cel; const si = g.sila * g.sila * (3 - 2 * g.sila); for (const k of g.L) L.push({ x: k.x, y: k.y, z: k.z, zapas: k.zapas, R: Math.min(k.R0, gr) + k.r * 1.25 * sk, sila: si }); }
    this.krazki = this.krazki.filter(g => g.cel || g.sila > .004); this.socz.ustaw(L); return r;
  }
  /** krążki wykroju wzdłuż wybranej tętnicy i początków jej gałęzi */
  korytarz() {
    for (const g of this.krazki) g.cel = 0; if (!this.wyb || this.C.bezSocz || this.A.odd) return; const L = [], q = [0, 0, 0, 0], K = this.K, E = this.A.E, sk = Math.max(.2, this.skalaCel || K.skala), dod = (n, s0, s1, R0) => { const e = E[n], kr = Math.max(3, (s1 - s0) / 60, R0 / 3 / sk); for (let s = s0; s <= s1 + .01; s += kr) { punkt(e, s, q); L.push({ x: q[0], y: q[1], z: q[2], R0, r: q[3], zapas: q[3] + 1.6 }); } };
    const R0 = ogr(Math.min(...K.wolne()) * .085, 30, 74); for (const n of this.wyb.nry) dod(n, 0, E[n].dl, R0); { const g = this.wyb.gl, d2 = drugie(this.A, g); if (d2 >= 0) for (const n of [E[g].rod, d2]) dod(n, Math.max(0, E[n].dl - 32), E[n].dl, R0 * .8); }       /* oba źródła naczynia środkowego odsłonięte tak samo */ for (const n of this.wyb.gal) dod(n, 0, Math.min(E[n].dl, Math.max(30, E[n].dl * .55)), R0 * .62); while (L.length > 190) for (let i = L.length - 1; i > 0; i -= 2) L.splice(i, 1); this.krazki.push({ sila: 0, cel: 1, L });
  }
  // ——— trafianie ———
  /** najlepsze naczynie pod punktem ekranu: {n, s (mm), d (px), z, zasl} | null */
  traf(x, y, tol, wys) {
    const K = this.K, E = this.A.E, o = this.oT || (this.oT = [0, 0, 0]); let nb = null, wyn = -1e9;
    for (const e of E) {
      const n = e.nr, g = this.wz[n]; if (g < .25 || e.br || this.ukryte(n)) continue; K.rzut(e.b[0], e.b[1], e.b[2], o); const kr = K.f / Math.max(1, o[2]); if (o[2] < K.near || Math.hypot(o[0] - x, o[1] - y) > e.b[3] * kr * 1.05 + tol + 6) continue;
      let ax = 0, ay = 0, az = 0, nd = 1e9, ns = 0, nz = 0, nr_ = 0; const smax = e.dl * g;
      for (let i = 0; i < e.n; i++) { if (e.s[i] > smax && i) break; K.rzut(e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2], o); if (i) { const dx = o[0] - ax, dy = o[1] - ay, l = dx * dx + dy * dy, t = l > 1e-6 ? ogr(((x - ax) * dx + (y - ay) * dy) / l, 0, 1) : 0, d = Math.hypot(ax + dx * t - x, ay + dy * t - y), z = az + (o[2] - az) * t, rp = Math.max(1.2, e.r[i] * K.f / Math.max(1, z)); if (d - rp < nd) { nd = d - rp; ns = e.s[i - 1] + (e.s[i] - e.s[i - 1]) * t; nz = z; nr_ = e.r[i]; } } ax = o[0]; ay = o[1]; az = o[2]; }
      if (nd > tol) continue; const d = Math.max(0, nd), zasl = this.zaslon([x, y, nz], nr_), w = -d * 1.6 - (zasl ? 7 : 0) - nz * .02 * (wys || 1) - (this.wyb && this.przyg[n] > .6 ? 6 : 0) + (e.rs < 1.2 ? 1.2 : 0) + (e.dl < 40 && e.gl ? (tol > 16 ? 9 : 4) : 0); if (w > wyn) { wyn = w; nb = { n, s: ns, d, z: nz, zasl }; }
    }
    if (this.A.odd && !this.rozkl) { const b = this.trafBryle(x, y); if (b && (!nb || !(nb.d <= Math.min(5, tol) && (b.szklo || nb.z < b.z + 2.5) && !(this.wyb && this.rola[b.n] && !this.rola[nb.n])))) return b; }
    return nb;
  }
  /** punkt świata pod kursorem: tętnica, potem powierzchnia ciała, w ostateczności płaszczyzna osi obrotu */
  punktPod(x, y) { const K = this.K, t = this.traf(x, y, 26); this.ognT = !!t; if (t) return K.zEkranu(x, y, t.z); let g = this.gotGl ? this.G.w_(x, y) : Infinity; if (!isFinite(g)) g = K.D; if (K.m < 1.6) g = K.D + (g - K.D) * sm(1, 1.6, K.m); return K.zEkranu(x, y, g); }
  osObrotu() {
    const K = this.K, os = [0, -92, K.cel[2]]; if (K.m < 1.35) return os; const [cx, cy] = K.srodekEkranu(); let p = null; const o = [0, 0, 0];
    if (this.wyb) { const kr = Math.min(...K.wolne()); let nb = kr * .38; for (const n of this.wyb.nry) { const e = this.A.E[n]; for (let i = 0; i < e.n; i += 2) { K.rzut(e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2], o); const d = Math.hypot(o[0] - cx, o[1] - cy); if (d < nb) { nb = d; p = [e.P[3 * i], e.P[3 * i + 1], e.P[3 * i + 2]]; } } } }       // to miejsce wybranego naczynia, które jest najbliżej środka kadru
    if (!p) { const t = this.traf(cx, cy, Math.min(...K.wolne()) * .13); this.ognT = !!t; if (t) { punkt(this.A.E[t.n], t.s, this.q4 || (this.q4 = [0, 0, 0, 0])); p = this.q4.slice(0, 3); } } if (!p) { const g = this.gotGl ? this.G.w_(cx, cy) : Infinity; p = isFinite(g) ? K.zEkranu(cx, cy, g + 12) : K.cel.slice(); }
    const w = sm(1.35, 2.2, K.m); return p.map((v, i) => os[i] + (v - os[i]) * w);
  }
  /** lot: palec dotknął ekranu w trakcie lotu kamery – takie dotknięcie tła tylko zatrzymuje */
  klik(p, typ, dwa, cel, lot) {
    if (typ === 'touch' && this.najN >= 0) this.ustNaj(-1);
    const nap = cel && cel.closest && cel.closest('.a3d-n'); let id = null, str = null, t = null; const kr = !nap && !this.rozkl ? this.napisy.kropka(p[0], p[1], typ === 'touch' ? 14 : 7) : null; if (nap) { id = nap.dataset.id; str = nap.dataset.str; } else if (kr) { id = kr.id; str = kr.str; } else { t = this.rozkl ? this.rozkl.traf(p[0], p[1], typ === 'touch' ? 18 : 8) : this.traf(p[0], p[1], typ === 'touch' ? 22 : 8); if (t) { const e = this.A.E[t.n]; id = e.id; str = e.str; } }
    clearTimeout(this.tKlik); if (dwa) { const q = this.punktPod(p[0], p[1]); this.K.lec({ cel: q, skala: Math.min(Math.exp(this.K.granice()[1]), this.K.skala * 2.4) }, 620); return; }
    if (!id && this.rozkl && this.rozkl.cel) { this.rozklad(null); return; }       // klik w tło najpierw składa schemat
    if (id) { if (this.na.wybor && this.na.wybor(id, str, nap ? 'podpis' : 'cialo') === false) return; this.wybierz(id, { str, miejsce: this.miejsce(t, id, str) }); }
    else if (typ === 'touch' && this.wyb && !this.rozkl && (lot || this.traf(p[0], p[1], 38))) return;       // palec tuż obok naczynia to nie „dotknięcie tła”: karta zostaje
    else this.tKlik = setTimeout(() => { if (this.koniec) return; if (this.na.wybor && this.na.wybor(null, null, 'tlo') === false) return; this.wybierz(null); }, typ === 'touch' ? 0 : 330);
  }
  /** dotknięte miejsce naczynia {n, p: [x,y,z], r}: z trafienia albo z kropki podpisu */
  miejsce(t, id, str) { let n = t && t.n, s = t && t.s; if (!t) { const l = this.napisy.m.get(id + '|' + str); if (!l || l.n == null) return null; n = l.n; s = l.s; } const e = this.A.E[n]; if (!e || e.pusta) return null; if (e.br) { const i = 3 * ogr(Math.round(s || 0), 0, e.n - 1); return { n, p: t && t.pt ? t.pt.slice() : [e.P[i], e.P[i + 1], e.P[i + 2]], r: 0 }; } if (!e.r || !(e.dl > 0)) return null; const p = [0, 0, 0, 0]; punkt(e, ogr(s || 0, 0, e.dl), p); return { n, p: p.slice(0, 3), r: p[3] }; }
  /** lupa pod przytrzymanym palcem: powiększony wycinek obrazu nad palcem, nazwa naczynia, po puszczeniu – wybór. p = null kończy */
  lupa(p, wyb) {
    let l = this.lup; if (!p) { if (!l) return; this.lup = null; l.e.remove(); this.ustNaj(-1); if (wyb && l.n >= 0) { const e = this.A.E[l.n]; if (this.na.wybor && this.na.wybor(e.id, e.str, 'lupa') === false) return; this.wybierz(e.id, { str: e.str, miejsce: this.miejsce(l.t, e.id, e.str) }); } return; }
    if (this.rozkl || this.wejscie) return false; if (!l) { const e = document.createElement('div'), c = document.createElement('canvas'), b = document.createElement('b'); e.className = 'a3d-lupa'; e.append(c, b); this.el.append(e); const S = 148, d = Math.min(3, window.devicePixelRatio || 1); c.width = c.height = Math.round(S * d); l = this.lup = { e, c, b, S, d, n: -1, x: 0, y: 0, k: 2.3 }; this.dym.classList.remove('w'); }
    l.x = p[0]; l.y = p[1]; const t = l.t = this.traf(p[0], p[1], 13), n = t ? t.n : -1; if (n !== l.n || !l.b.textContent) { l.n = n; this.ustNaj(n, null); const e = n >= 0 ? this.A.E[n] : null; l.b.textContent = e ? (this.napisy.zak && this.napisy.zak(e.id, e.str) ? '?' : this.nazwa(e.id, e.str)) : 'przesuń palec na naczynie'; l.e.classList.toggle('jest', !!e); }
    const { W, H } = this.K, S = l.S, w = l.b.offsetWidth, gora = p[1] - S - 62 > 4, x = ogr(p[0] - S / 2, 6, W - S - 6), y = gora ? p[1] - S - 62 : ogr(p[1] - S / 2, 6, H - S - 40); l.e.style.transform = `translate(${gora ? x : p[0] < W / 2 ? Math.min(W - S - 6, p[0] + 58) : Math.max(6, p[0] - S - 58)}px,${y}px)`; void w; this.brud = true; this.zadanie(); return true;
  }
  rysujLupe() { const l = this.lup, c = l.c.getContext('2d'), Z = this.R.domElement, sk = Z.width / this.K.W, b = l.S / l.k, N = l.c.width; c.fillStyle = this.mNazwa === 'dzien' ? '#f6ecdd' : '#1d1311'; c.fillRect(0, 0, N, N); c.imageSmoothingQuality = 'high'; c.drawImage(Z, (l.x - b / 2) * sk, (l.y - b / 2) * sk, b * sk, b * sk, 0, 0, N, N); c.strokeStyle = this.mNazwa === 'dzien' ? '#3d2b20' : '#fff3e2'; c.lineWidth = 1.5 * l.d; c.beginPath(); c.arc(N / 2, N / 2, 7 * l.d, 0, 7); c.stroke(); }
  najazdNa(p, e) {
    if (!p) { this.ustNaj(-1); if (this.rozkl) this.rozkl.najedz(-1); return; } if (this.K.wRuchu()) return; if (this.rozkl) { const q = this.rozkl.traf(p[0], p[1], 7); this.rozkl.najedz(q ? q.k : -1); this.ustNaj(q ? q.n : -1, null); return; } const nap = e && e.target && e.target.closest && e.target.closest('.a3d-n'); let n = -1; if (nap) { const q = para(this.A, nap.dataset.id, nap.dataset.str, this.pl); n = q.nry.length ? q.nry[0] : -1; } else { const k = this.napisy.kropka(p[0], p[1], 7), q = k && para(this.A, k.id, k.str, this.pl), t = q && q.nry.length ? { n: q.nry[0] } : this.traf(p[0], p[1], 7); n = t ? t.n : -1; } this.ustNaj(n, nap ? null : p);
  }
  ustNaj(n, p) {
    if (n !== this.najN) { this.najN = n; if (this.A.odd) this.rosnie = true; const e = n >= 0 ? this.A.E[n] : null; this.najZ = e ? new Set(para(this.A, e.id, e.str, this.pl).nry) : null; this.el.classList.toggle('nad', n >= 0); const kl = e ? e.id + '|' + e.str : ''; if (kl !== this.najK) { this.najK = kl; if (this.na.najazd) this.na.najazd(e ? e.id : null, e ? e.str : null); } this.zadanie(); }
    if (n >= 0 && p) { const e = this.A.E[n], l = this.napisy.m.get(e.id + '|' + e.str), zak = this.napisy.zak && this.napisy.zak(e.id, e.str); if (l && l.cel && this.napisy.tryb === true) this.dym.classList.remove('w'); else { this.dym.textContent = zak ? '?' : this.nazwa(e.id, e.str); this.dym.classList.add('w'); const w = this.dym.offsetWidth; this.dym.style.transform = `translate(${ogr(p[0] + 14, 4, this.K.W - w - 6)}px,${ogr(p[1] - 34, 4, this.K.H - 34)}px)`; } } else this.dym.classList.remove('w');
  }
  // ——— API ———
  /** kadr po wyborze: samo naczynie z początkami gałęzi, w wolnej części ekranu (nad kartą).
      m = {n, p, r}: dotknięte miejsce – kąt zostaje, a skala nigdy nie maleje: widoczne naczynie najwyżej lekko się przesuwa, drobne przybliża się, aż będzie wyraźne.
      Bez m (wyszukiwarka, schemat, strzałki): widoczne naczynie też zostaje, a do niewidocznego kamera leci z najlepszej strony i wolno jej oddalić tylko tyle, ile trzeba. */
  kadruj(nry, gal, m) {
    const K = this.K, E = this.A.E, q = [0, 0, 0, 0], o = [0, 0, 0], P = [], wl = m && !E[m.n].splot ? [m.n] : nry; K.licz(); K.kotP = null;
    const dod = (n, dl) => { const e = E[n], k = Math.max(2, Math.min(40, Math.ceil(dl / 6))); for (let i = 0; i <= k; i++) { punkt(e, dl * i / k, q); P.push([q[0], q[1], q[2], 1]); } }; let dl = 0; for (const n of wl) { dod(n, E[n].dl); dl = Math.max(dl, E[n].dl); } const wlasne = P.length; for (const n of gal) if (wl.includes(E[n].rod) || !m) dod(n, Math.min(E[n].dl, ogr(dl * .12, 4, 22)));
    if (m) return this.kadrDotyk(P, m); const [fw, fh] = K.wolne(), kr = Math.min(fw, fh), M = K.marC, cx = (M.lewy + K.W - M.prawy) / 2, cy = (M.gora + K.H - M.dol) / 2, hi = Math.exp(K.granice()[1]), srodek = [0, 0, 0]; for (let i = 0; i < wlasne; i++) for (let k = 0; k < 3; k++) srodek[k] += P[i][k] / wlasne;
    K.rzut(srodek[0], srodek[1], srodek[2], o); const sa = K.f / Math.max(1, o[2]), tx = o[0] - cx, ty = o[1] - cy, [x0, x1, y0, y1] = pudlo(P, K.R, K.U, srodek), roz = Math.max(4, x1 - x0, y1 - y0), gr = 2 * Math.max(.12, ...nry.map(n => E[n].r[E[n].r.length >> 1]));
    const [az, el] = this.C.widokSc || najlepszyWidok(this.A, nry, P, E[nry[0]], K.az), kier = (a, e) => [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], rad = Math.PI / 180, f = kier(az * rad, el * rad), zg = f[0] * K.F[0] + f[1] * K.F[1] + f[2] * K.F[2]; let w = 0; for (let i = 0; i < wlasne; i++) { K.rzut(P[i][0], P[i][1], P[i][2], o); if (Math.abs(o[0] - cx) < fw * .5 && Math.abs(o[1] - cy) < fh * .5) w++; }
    if (!K.lot && w >= wlasne * .85 && zg > .4 && roz * sa <= .98 * Math.max(fw, fh) && (roz * sa >= .4 * kr || gr * sa >= 7.5) && gr * sa >= 2) { return this.posun(najm(tx, x0, x1, fw, sa, .3) - tx, najm(ty, y0, y1, fh, sa, .3) - ty, sa); }
    const a = az * rad, e = el * rad, R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], [u0, u1, v0, v1] = pudlo(P, R, U, srodek), s = ogr(Math.min(.74 * fw / Math.max(6, u1 - u0), .74 * fh / Math.max(6, v1 - v0), 46 / gr), Math.min(K.calosc(), K.calosc(M)), hi), X = (u0 + u1) / 2, Y = (v0 + v1) / 2; this.skalaCel = s;
    return K.lec({ az, el, cel: [0, 1, 2].map(i => srodek[i] + R[i] * X - U[i] * Y), skala: s });
  }
  /** przesunięcie obrazu o (dx,dy) px bez zmiany skali i kąta */
  posun(dx, dy, sa) { const { R, U, cel, skala } = this.K, d = Math.hypot(dx, dy); this.skalaCel = skala; if (d < 2) return Promise.resolve(true); return this.K.lec({ cel: cel.map((c, i) => c - (R[i] * dx - U[i] * dy) / sa), skala }, ogr(260 + d * 1.1, 300, 620)); }
  /** kadr po dotknięciu: P – punkty tego, co wybrano, m = {p, r} – dotknięte miejsce (r = 0: bryła). Kąt zostaje, skala nie maleje */
  kadrDotyk(P, m) {
    const K = this.K, [fw, fh] = K.wolne(), kr = Math.min(fw, fh), M = K.marC, c = m.p, o = [0, 0, 0]; K.licz(); K.kotP = null; K.rzut(c[0], c[1], c[2], o); const tx = o[0] - (M.lewy + K.W - M.prawy) / 2, ty = o[1] - (M.gora + K.H - M.dol) / 2, sa = K.f / Math.max(1, o[2]), { R, U } = K, [x0, x1, y0, y1] = pudlo(P, R, U, c), roz = Math.max(4, x1 - x0, y1 - y0), gr = m.r ? 2 * Math.max(.12, m.r) : 0;
    if (gr ? (roz * sa >= .45 * kr || gr * sa >= 7.5) && gr * sa >= 2.2 : roz * sa >= .32 * kr) return this.posun(najm(tx, x0, x1, fw, sa, .25) - tx, najm(ty, y0, y1, fh, sa, .25) - ty, sa);
    const s = this.skalaCel = Math.min(Math.max(K.skala, sa, gr ? Math.min(.64 * kr / roz, ogr(10 + gr, 12, 26) / gr) : .64 * kr / roz, gr ? 3.2 / gr : 0), Math.max(Math.exp(K.granice()[1]), K.skala)), sr = (a, b, w) => { const l = (b - a) * s <= .9 * w ? .3 : .2; return ogr(-(a + b) / 2 * s, -l * w, l * w); }, x = sr(x0, x1, fw), y = sr(y0, y1, fh);
    return K.lec({ cel: c.map((v, i) => v - R[i] * x / s + U[i] * y / s), skala: s });
  }
  wybierz(id, { str, lot = true, miejsce } = {}) {
    if (this.org && id != null && !this.org.jest(id)) return false;
    clearTimeout(this.tKlik); this.okol = null; if (id == null) { this.wzS = null; this.odkS = null; this.czekaO = null; if (this.A.odd) { this.tnij(null); this.scU = this.scP = this.scS = this.scOk = null; this.C.scenaO(null); this.mOst = null; } if (!this.wyb) return true; if (this.rozkl) this.rozklad(null); this.wyb = null; this.oczy(null); this.rola.fill(0); this.imp = null; this.drogaZero(); if (this.org) this.roleOrg(); this.korytarz(); this.napisy.trzeba = true; this.zadanie(); return true; } if (this.A.odd) return this.wybierzO(id, { str, lot, miejsce });
    const p = para(this.A, id, str, this.pl); if (!p.nry.length) return false; if (this.wyb && this.wyb.id === id && this.wyb.str === p.str) { if (lot) this.kadruj(p.nry, this.wyb.gal, miejsce); this.zadanie(); return true; } if (this.rozkl) this.rozklad(null);
    const E = this.A.E, zbior = new Set(p.nry), gal = KOLA[id] ? KOLA[id].gal.flatMap(i => (this.A.poId.get(i) || []).filter(n => !E[n].cz)) : []; if (!KOLA[id]) for (const n of p.nry) for (const d of E[n].dz) if (!zbior.has(d) && (!E[d].plec || E[d].plec === this.pl) && (!this.org || this.org.wid.has(d))) gal.push(d);
    if (!KOLA[id]) for (const n of p.nry) if (E[n].str !== 'S') for (const d of E[n].rod >= 0 || E[n].id ? (this.sr2 && this.sr2.A === this.A ? this.sr2 : (this.sr2 = { A: this.A, m: E.filter(e => e.str === 'S').map(e => [e.nr, drugie(this.A, e.nr)]).filter(q => q[1] >= 0) })).m : []) if (d[1] === n && !zbior.has(d[0]) && !gal.includes(d[0]) && (!this.org || this.org.wid.has(d[0]))) gal.push(d[0]);       /* t. kręgowa prawa też przechodzi w t. podstawną */ const pietra = gal.slice(); for (let i = 0; i < gal.length && gal.length < 900; i++) for (const d of E[gal[i]].dz) if (E[d].id === E[gal[i]].id && (E[d].p <= 3 || E[d].splot) && (!this.org || this.org.wid.has(d)) && !zbior.has(d) && (!E[d].plec || E[d].plec === this.pl)) gal.push(d);       // np. kolejne piętra łuków jelitowych, arkada brzeżna
    if (!this.wzS) { this.wzS = this.wzC.slice(); this.lmS = Math.log(Math.max(.01, this.K.m)); }       // to, co było widać przed wyborem, zostaje
    this.oczy(id, p.str); this.rola.fill(0); const dalej = gal.slice(); for (let i = 0; i < dalej.length && dalej.length < 900; i++) { const g = E[dalej[i]], kr = PIEN(g); if (g.ciag || kr) for (const d of g.dz) if (E[d].ul > (kr ? .4 : .94) && !this.rola[d] && !zbior.has(d) && (!E[d].plec || E[d].plec === this.pl) && (!this.org || this.org.wid.has(d))) { this.rola[d] = 6; dalej.push(d); } }       /* gałąź nie kończy się kikutem: krótki pień z tym, na co się dzieli, a naczynie z własnym przedłużeniem */ const dr2 = [], gl = p.nry.reduce((a, b) => E[b].cz < E[a].cz ? b : a, p.nry[0]), D = droga(this.A, gl); for (const q of D) this.rola[q.nr] = 2; for (const q of D) { const d2 = drugie(this.A, q.nr); if (d2 >= 0) { for (const w of droga(this.A, d2)) if (!this.rola[w.nr]) { this.rola[w.nr] = 2; dr2.push([w, q.od]); } if (q.nr === gl) this.rola[d2] = 3; } } if (E[gl].rod >= 0) this.rola[E[gl].rod] = 3; for (const n of gal) this.rola[n] = 4; for (const n of p.nry) this.rola[n] = 5; for (const n of [...p.nry, ...gal]) for (let c = E[n].rod, i = 0; c >= 0 && i < 40 && !this.rola[c]; c = E[c].rod, i++) this.rola[c] = 8; this.tow = null; if (this.ukl === 'r' && this.paraF) { const po = this.tow = new Set(), wez = (i, st, gl) => { const q = this.paraF(i); if (!q) return; if (gl) po.add(q); for (const n of para(this.A, q, st, this.pl).nry) if (!this.rola[n] || this.rola[n] === 8) { this.rola[n] = 6; p.nry.includes(n) || dod6.push(n); } }, dod6 = []; wez(id, p.str, 1); for (const i of new Set(gal.map(n => E[n].id))) wez(i, p.str); for (const n of dod6) for (let c = E[n].rod, i = 0; c >= 0 && i < 40 && !this.rola[c]; c = E[c].rod, i++) this.rola[c] = 8; }       /* razem: naczynie towarzyszące (i towarzyszące gałęziom) zostaje wyraźne */ if (this.org) this.roleOrgW(p.nry);       /* droga każdej części (np. splotu) do pnia: blada, ale wyrośnięta – bez niej część by się nie pokazała */ for (const i of this.C.tloN || []) for (const n of this.A.poId.get(i) || []) if (!this.rola[n] || this.rola[n] === 8) this.rola[n] = 7;
    const q = [0, 0, 0, 0]; punkt(E[gl], E[gl].dl * .45, q); this.wyb = { id, str: p.str, nry: p.nry, gal, gl, droga: D, srodek: miejsce ? miejsce.p : q.slice(0, 3) };
    this.drogaZero(); let kon = 0; for (const w of D) { this.rury.ust(w.nr, 1, 0, w.od); this.rury.ust(w.nr, 1, 1, w.do); kon = w.od + w.do; } for (const [w] of dr2) { this.rury.ust(w.nr, 1, 0, w.od); this.rury.ust(w.nr, 1, 1, w.do); } const od0 = D[D.length - 1].od, zy = this.ukl === 'z' || (this.ukl === 'r' && id[0] === 'z'); if (this.ukl === 'r') { this.rury.u.uKier.value = zy ? -1 : 1; this.el.classList.toggle('uz', zy); } for (const n of p.nry) if (n !== gl) { this.rury.ust(n, 1, 0, zy ? E[n].d0 : od0); if (zy) kon = Math.max(kon, E[n].d0 + E[n].dl); this.rury.ust(n, 1, 1, E[n].dl); } let dal = kon; for (const n of gal) { this.rury.ust(n, 1, 0, E[n].d0); this.rury.ust(n, 1, 1, E[n].dl); dal = Math.max(dal, E[n].d0 + Math.min(E[n].dl, 150)); } this.rury.wyslij();
    this.imp = this.bez ? null : { t: lot ? -350 : 0, T: ogr(900 + dal * 1.15, 1300, zy ? 3000 : 2600), razy: 3, dl: dal, blysk: zy ? this.blyski(D, id) : null }; this.skalaCel = null; if (lot) { const k = !miejsce && KOLA[id]; if (k) { const [fw, fh] = this.K.wolne(); this.skalaCel = Math.min(fw * .8 / k.mm[0], fh * .8 / k.mm[1]); this.K.lec({ az: k.widok[0], el: k.widok[1], cel: k.cel, skala: this.skalaCel }); } else this.kadruj(p.nry, pietra, miejsce); } this.korytarz(); this.napisy.trzeba = true; this.zadanie(); return true;
  }
  /** żyły: narządy rozjaśniające się, gdy dociera do nich krew – wątroba (układ wrotny) i przedsionek, do którego uchodzi */
  blyski(D, id) { const L = [[/^z-plucn/.test(id) ? /^przedsionek-lewy/ : /^przedsionek-prawy/, 0, 46]]; if (D.wrotna) L.push([/^watroba/, this.A.wrotny.srodek, 80]); return L; }
  /** gałki oczne pokazujemy w czaszce tylko przy naczyniach ocznych i ich gałęziach */
  oczy(id, str) { if (this.A.odd || this.org) return; let j = false; for (let i = id, n = 0; i && n < 20; n++) { if (/^(t-oczna|z-oczna-(gorna|dolna)|z-srodkowa-siatkowki)$/.test(i)) { j = true; break; } i = this.A.D[i] && this.A.D[i].od; } this.C.narzadDla(id); this.C.scena(id, str || 'S', id && (this.A.D[id] || {}).r); if (j !== !!this.C.oczy) { this.C.oczy = j; this.C.przelicz(); this.gotGl = false; } }
  drogaZero() { for (let n = 0; n < this.N; n++) this.rury.ust(n, 1, 1, -1); this.rury.wyslij(); }
  /** kadr na naczynia (z początkiem i pierwszymi odcinkami gałęzi) */
  lotDo(nry, gal, D, czas) {
    const E = this.A.E, K = this.K, [fw, fh] = K.wolne(), P = [], q = [0, 0, 0, 0], dod = (n, a, b, w) => { const e = E[n], k = Math.max(2, Math.min(24, Math.ceil((b - a) / 8))); for (let i = 0; i <= k; i++) { punkt(e, a + (b - a) * i / k, q); P.push([q[0], q[1], q[2], w]); } }; let dl = 0; for (const n of nry) { dod(n, 0, E[n].dl, 1); dl = Math.max(dl, E[n].dl); } for (const n of gal) dod(n, 0, Math.min(E[n].dl, Math.max(18, dl * .30, dl < 70 ? Math.min(110, E[n].dl * .7) : 0)), .7);       // krótki pień: kadr obejmuje też spory odcinek gałęzi
    for (const id of this.C.kadrZ || []) for (const n of this.A.poId.get(id) || []) dod(n, 0, E[n].dl, .4);       // scena wymaga szerszego kadru (np. wątroba przy układzie wrotnym)
    const gl = E[nry[0]], [az, el] = this.C.widokSc || najlepszyWidok(this.A, nry, P, gl, K.az), a = az * Math.PI / 180, e = el * Math.PI / 180, R = [Math.cos(a), Math.sin(a), 0], U = [-Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], F = [-Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)], il = (p, v) => p[0] * v[0] + p[1] * v[1] + p[2] * v[2];
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z = 0; for (const p of P) { const x = il(p, R), y = il(p, U); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); z += il(p, F) / P.length; } const X = (x0 + x1) / 2, Y = (y0 + y1) / 2, cel = [0, 1, 2].map(i => R[i] * X + U[i] * Y + F[i] * z), c = K.calosc(), kr = Math.max(...nry.map(n => E[n].r[0]));
    const sk = ogr(Math.min(fw * .60 / Math.max(14, x1 - x0), fh * .66 / Math.max(14, y1 - y0), 44 / kr, Math.min(fw, fh) / (62 + 1.15 * Math.max(x1 - x0, y1 - y0)), this.C.kadrMin ? Math.min(fw, fh * 1.15) / this.C.kadrMin : 1e9), c * 1.02, Math.min(c * 34, 26)); this.skalaCel = sk; return K.lec({ az, el, cel, skala: sk }, czas);
  }
  lec(co, { czas, str } = {}) {
    this.koniecWejscia();
    this.ognT = ['klatka', 'brzuch', 'miednica'].includes(co); this.okol = typeof co === 'string' && OKOLICE[co] ? co : null; if (this.A.odd) { this.mOst = null; this.scenaOkolicy(this.okol); } this.napisy.trzeba = true; if (co === 'calosc' || co == null) return this.K.lec({ az: Math.abs(((this.K.az + 180) % 360 + 360) % 360 - 180) < 60 ? 0 : this.K.az, el: 0, cel: CALOSC.cel, skala: this.K.calosc() }, czas); const O = typeof co === 'string' && OKOLICE[co]; if (O) { const [fw, fh] = this.K.wolne(), s = Math.min(fw * .86 / O[3], fh * .88 / O[4]); return this.K.lec({ cel: O[0], az: O[1], el: O[2], skala: Math.max(s, this.K.calosc()) }, czas); }
    const N = [].concat(co).flatMap(id => para(this.A, id, str, this.pl).nry); if (!N.length) return Promise.resolve(false); if (this.A.odd) { this.lotDoO(N, [], czas); return Promise.resolve(true); } return this.lotDo(N, [], null, czas);
  }
  widok(n, { czas } = {}) { this.koniecWejscia(); const V = { przod: [0, 0], tyl: [180, 0], lewy: [90, 0], prawy: [-90, 0], gora: [null, 80], dol: [null, -70] }[n]; if (V) return this.K.lec({ az: V[0] == null ? this.K.az : V[0], el: V[1] }, czas ?? 700); }
  obroc(dAz, dEl = 0) { this.koniecWejscia(); const K = this.K, b = K.lot ? K.lot.b : { az: K.az, el: K.elw, cel: K.cel, w: 1 / K.skala }; return K.lec({ az: b.az + dAz, el: ogr(b.el + dEl, -88, 88), cel: b.cel.slice(), skala: 1 / b.w }, 420); }
  przybliz(k) { this.koniecWejscia(); const K = this.K, b = K.lot ? K.lot.b : { az: K.az, el: K.elw, cel: K.cel, w: 1 / K.skala }, [lo, hi] = K.granice(); return K.lec({ az: b.az, el: b.el, cel: b.cel.slice(), skala: ogr(k / b.w, Math.max(Math.exp(lo), K.calosc()), Math.exp(hi)) }, 380); }
  warstwy(w) { if (w) { if (w.zyly > 0 && this.odloz && this.odloz.length) { const o = this.odloz; this.odloz = null; this.wczytajPaczki(o, o[0].adres); } Object.assign(this.C.war, w); this.C.przelicz(); this.gotGl = false; this.zadanie(); } return { ...this.C.war }; }
  glebokosc(d) { if (d != null) { this.C.gl = ogr(d, 0, 1); this.C.przelicz(); this.gotGl = false; this.zadanie(); } return this.C.gl; }
  podswietl(ids, { str } = {}) { this.zlC.fill(0); for (const id of ids || []) for (const n of para(this.A, id, str || (this.wyb && this.wyb.str), this.pl).nry) this.zlC[n] = 1; this.rosnie = true; this.napisy.trzeba = true; this.zadanie(); }
  podpisy(t = true) { this.napisy.tryb = t; this.napisy.odswiez(); this.napisy.trzeba = true; this.zadanie(); }
  zakryj(fn) { this.napisy.zak = fn || null; this.napisy.odswiez(); this.napisy.trzeba = true; this.zadanie(); }
  rozwin(t = true) { this.rozw = !!t; this.zadanie(); }
  /** blade naczynia innego układu w tle (np. tętnice obok żył): bez podpisów i bez klikania; null = schowaj. o = {dane, drzewo} – potrzebne tylko za pierwszym razem */
  async obok(k, o = {}) {
    if (!k || k === this.ukl) { if (this.ob2) { this.ob2.cel = 0; this.zadanie(); } this.obNr = (this.obNr || 0) + 1; return null; } const nr = this.obNr = (this.obNr || 0) + 1; if (this.ob2 && this.ob2.k === k) { this.ob2.cel = 1; this.zadanie(); return k; }
    if (!this.zas.has(k)) { let d = await o.dane; if (typeof d === 'string') d = await pobierz(d); d = await rozkodujDane(d); if (this.koniec || nr !== this.obNr || !d || !Array.isArray(d.e)) return null; this.zbuduj(k, d, o.drzewo); }
    const z = this.zas.get(k), N = z.A.E.length; for (let n = 0; n < N; n++) { for (const i of [0, 2, 3]) z.rury.ust(n, 0, i, 0); z.rury.ust(n, 0, 1, 1); z.rury.ust(n, 1, 1, -1); z.rury.ust(n, 1, 3, 0); } z.rury.wyslij(); this.ob2 = { k, z, wz: new Float32Array(N), jeden: new Float32Array(N).fill(1), zero: new Uint8Array(N), t: 0, cel: 1 }; this.barwy(this.mNazwa, this.mNazwa, 0); this.zadanie(); return k;
  }
  /** wzrost i krycie naczyń w tle; te same progi powiększenia co w układzie głównym, tylko trochę późniejsze; bez mnożnika żył (A.prog), bo w tle żyły mają wyglądać jak dotąd */
  krokObok(dt) {
    const b = this.ob2; if (!b) return false; let r = false; const od = this.bez; if (b.t !== b.cel) { b.t = od ? b.cel : ogr(b.t + (b.cel ? dt / 420 : -dt / 300), 0, 1); r = true; if (!b.t && !b.cel) { this.ob2 = null; this.brud = true; return true; } }
    const { E, kolej } = b.z.A, lm = Math.log(Math.max(.01, this.K.m)), q = od ? 1 : 1 - Math.exp(-dt / 140), ods = this.odsun(b.z.A, b.k), op = .28 - Math.log(b.z.A.prog); let z = false; for (const n of kolej) { const e = E[n]; let c = e.m0 <= 0 ? 1 : ogr((lm - op - ods[n] - e.l0) * e.lk, 0, 1); if ((e.plec && e.plec !== this.pl) || (e.rod >= 0 && c && b.wz[e.rod] < e.ul - .02)) c = 0; c = Math.fround(c); let g = b.wz[n]; if (g === c) continue; g += (c - g) * q; if (Math.abs(c - g) < .004) g = c; b.wz[n] = g; b.z.rury.ust(n, 0, 0, g * g * (3 - 2 * g)); z = true; } if (z) b.z.rury.wyslij(); return r || z;
  }
  plec(p) { if (p) { const zm = p !== this.pl && this.wyb ? this.wyb : null; this.pl = p; this.C.plec = p; if (zm) { this.wyb = null; this.rozkl && this.rozkladKoniec(); if (!this.wybierz(zm.id, { str: zm.str })) this.wybierz(null); } this.C.przelicz(); this.gotGl = false; this.napisy.trzeba = true; this.zadanie(); } return this.pl; }
  motyw(m) { if (m && m !== this.mNazwa) this.ustMotyw(m); return this.mNazwa; }
  krec(dx, dy, dt) { this.koniecWejscia(); this.okol = null; this.K.krec(dx, dy, dt); }
  pusc() { this.K.pusc(); }
  /** stoj: obraz się nie rusza, zmienia się tylko wolny obszar; baz: marginesy bez karty naczynia */
  margines(m, stoj, baz) {
    this.K.margines(m, false, stoj, baz); this.napisy.trzeba = true; this.odnowR(); this.zadanie();
    clearTimeout(this.tMas); this.tMas = setTimeout(() => { const N = this.napisy; if (this.koniec || this.utr || this.sen) return; const s = N.masSk; N.tm = -1e9; N.maska(); if (N.masSk !== s) { N.trzeba = true; this.zadanie(); } }, 700);       // przyciski i karta zatrzymały się po swojej animacji: napisy jeszcze raz je omijają
  }
  widoczne() { return this.napisy.lista.map(l => ({ ...l })); }
  zmianaListy() { this.listaZm = true; }
  kam() { const K = this.K; return { az: +(((K.az + 180) % 360 + 360) % 360 - 180).toFixed(2), el: +K.elw.toFixed(2), skala: +K.skala.toFixed(4), powiekszenie: +K.m.toFixed(3), srodek: K.cel.map(x => +x.toFixed(1)), okolica: this.okol || null, w_ruchu: K.wRuchu() }; }
  stan() { return { uklad: this.org ? 'p' : this.ukl, narzad: this.org ? { id: this.org.id, u: this.org.u } : null, kamera: this.kam(), wybor: this.wyb ? { id: this.wyb.id, str: this.wyb.str } : null, warstwy: { ...this.C.war }, glebokosc: this.C.gl, plec: this.pl, motyw: this.mNazwa, rozklad: !!(this.rozkl && this.rozkl.cel), rozwin: this.rozw, podpisy: this.napisy.tryb, ...this.kam() }; }
  ustaw(s) { if (!s) return; this.koniecWejscia(); if (s.motyw) this.motyw(s.motyw); if (s.plec) this.plec(s.plec); if (s.warstwy) this.warstwy(s.warstwy); if (s.glebokosc != null) this.glebokosc(s.glebokosc); if (s.rozwin != null) this.rozwin(s.rozwin); if (s.podpisy != null) this.podpisy(s.podpisy); if (s.kamera) this.okol = null; if (s.wybor !== undefined) this.wybierz(s.wybor && s.wybor.id, { str: s.wybor && s.wybor.str, lot: false }); const k = s.kamera; if (k) this.K.lec({ az: k.az, el: k.el, cel: k.srodek, skala: ogr((k.powiekszenie || 1) * this.K.calosc(), ...this.K.granice().map(Math.exp)) }, 0); this.zadanie(); }
  /** „rozłóż na schemat”; null = złóż z powrotem. opc: {strony:{idGałęzi: 1 prawa | -1 lewa}, kier: 1 pień od góry w dół | -1 w górę} */
  rozklad(id, opc) {
    if (id == null || id === false) { if (this.rozkl && this.rozkl.cel) { this.rozkl.cel = 0; this.rozkl.najedz(-1); if (this.wyb) this.korytarz(); this.zglosR(false); this.zadanie(); } return true; }
    if (this.A.odd && !(this.A.poId.get(typeof id === 'string' ? id : (this.wyb || {}).id) || []).some(n => !this.A.E[n].br && !this.A.E[n].lin && !this.A.E[n].pier && this.A.E[n].dz.length)) return false; if (typeof id === 'string' && !(this.wyb && this.wyb.id === id) && !this.wybierz(id)) return false; if (!this.wyb) return false; if (this.rozkl) { if (this.rozkl.wyb === this.wyb) { this.rozkl.cel = 1; this.zglosR(true); this.zadanie(); return true; } this.rozkladKoniec(); }
    this.opcR = opc; this.rozkl = new Rozklad(this, this.wyb, opc); for (const n of this.rozkl.zbior) this.rury.ust(n, 0, 0, 0); this.rury.wyslij(); for (const g of this.krazki) g.cel = 0; this.imp = null; this.napisy.trzeba = true; this.brud = true; this.zglosR(true); this.zadanie(); return true;
  }
  zglosR(x) { if (this.na.rozklad) this.na.rozklad(x); }
  /** po zmianie okna lub panelu układ schematu liczy się od nowa */
  odnowR() { const r = this.rozkl; if (!r || !r.cel || r.wyb !== this.wyb) return; const t = r.t; r.zwolnij(); this.rozkl = new Rozklad(this, this.wyb, this.opcR); this.rozkl.t = t; for (const n of this.rozkl.zbior) this.rury.ust(n, 0, 0, 0); this.rury.wyslij(); this.brud = true; }
  rozkladKoniec() { const r = this.rozkl; this.rozkl = null; if (!r) return; for (const n of r.zbior) { const g = this.wz[n]; this.rury.ust(n, 0, 0, g * g * (3 - 2 * g)); } this.rury.wyslij(); r.zwolnij(); this.napisy.trzeba = true; this.brud = true; this.zadanie(); }
  // ——— pętla ———
  /** zasłonięty innym ekranem (atlas 2D): żadnych klatek, dopóki nie wróci */
  spij(tak) { this.sen = !!tak; if (this.sen) { cancelAnimationFrame(this.raf); this.raf = 0; } else { this.oN = null; this.brud = true; this.zadanie(); } }
  zadanie() { this.praca = true; if (this.raf || this.koniec || this.utr || this.sen) return; this.raf = requestAnimationFrame(t => this.klatka(t)); }
  klatka(t) {
    this.raf = 0; if (this.koniec || this.utr) return; const po = this.oN == null, dt = po ? 16 : Math.max(1, t - this.oN); this.oN = t; const dk = Math.min(dt, 500), K = this.K; this.praca = false; const we = this.krokWejscia(dk) | this.krokMotywu(dk);
    const ruch = K.krok(dk) | (K.pal.size && K.gestem ? 1 : 0), m = K.m; if (m !== this.mOst || this.odjechal() || this.rozw !== this.rwO || this.wyb !== this.wyO || this.pl !== this.plO || this.rosnie) { this.mOst = m; this.rwO = this.rozw; this.wyO = this.wyb; this.plO = this.pl; this.progi(); }
    const st = this.krokStanu(dk); this.rosnie = st; const ci = this.C.krok(dk, this.bez), so = this.krokSoczewki(dk) | this.krokCiecia(dk), im = this.krokImpulsu(dk) | this.krokObok(dk); const ro = this.rozkl ? this.rozkl.krok(dk) : false, zywe = !!(ruch || st || ci || so || im || ro || we);
    if (zywe || this.brud) { if (zywe && po && this.dprR) this.ustDpr(Math.min(this.dprM, this.dprR)); if (zywe && !po) this.pomiar(dt); this.rysuj(); }
    if (ruch || st || ci || so) this.gotGl = false; const np = this.napisy.klatka(dk, !!(ruch || st)); if (this.listaZm) { this.listaZm = false; if (this.na.widoczne) this.na.widoczne(this.widoczne()); }
    if (this.na.kamera && (ruch || !this.kamD)) { this.kamD = !ruch; this.na.kamera(this.kam()); } K.gestem = false;
    if (zywe || np || this.praca) this.zadanie(); else this.cisza();
  }
  /** po zatrzymaniu: pełna ostrość, pomiar głębi, ostateczny układ podpisów – i koniec pracy */
  cisza() {
    if (this.na.kamera && !this.kamD) { this.kamD = true; this.na.kamera(this.kam()); } if (this.dpr !== this.dprM) { this.ustDpr(this.dprM); this.rysuj(); } this.czasy.length = 0; this.oN = null;
    // karty panelu dojeżdżają na miejsce jeszcze chwilę po zatrzymaniu kamery: jeśli zasłaniają teraz co innego, podpisy układają się raz jeszcze
    clearTimeout(this.tMas); this.tMas = setTimeout(() => { if (this.koniec || this.raf || this.utr) return; const n = this.napisy, s = n.masSk; n.mas = null; n.maska(); if (n.masSk !== s) { n.trzeba = true; n.t = 1e9; this.zadanie(); } }, 640);
    if (!this.gotGl && !this.glT) this.glT = setTimeout(async () => { this.glT = 0; if (this.koniec || this.utr || this.raf) return; const ok = await this.G.licz(this.R, this.C, this.K, this.socz); if (this.koniec || !ok || this.raf) return; this.gotGl = true; this.napisy.trzeba = true; this.napisy.t = 1e9; this.zadanie(); }, 40);
  }
  /** wolny sprzęt: w ruchu mniejsza rozdzielczość (pamiętana na następny gest), po zatrzymaniu zawsze pełna */
  pomiar(dt) { const c = this.czasy; c.push(dt); if (c.length < 9) return; c.sort((a, b) => a - b); const s = c[4]; c.length = 0; if (s > 26 && this.dpr > .62) { this.dprR = Math.max(.6, this.dpr * (s > 55 ? .62 : .82)); this.ustDpr(this.dprR); } else if (s < 13 && this.dprR && this.dprR < this.dprM) this.dprR = Math.min(this.dprM, this.dprR * 1.12); }
  rysuj() {
    const { R, K, rury, C, socz } = this, u = rury.u, d = this.dpr, W = K.W; this.brud = false; this.klatek++; R.info.reset();
    { const c = this.mot.tlumA * (this.C.tlumK ?? 1); this.tA = this.bez || this.tA == null ? c : this.tA + (c - this.tA) * .12; u.uTlumA.value = this.tA; } u.uPx.value = K.f * d; u.uGrub.value = (W < 720 ? .95 : 1.1) * d; u.uObrys.value = (W < 720 ? .85 : .9) * d; rury.matP.uniforms.uNad.value = 11 * d; u.uEkr.value.set(W * d, K.H * d); this.fr.setFromProjectionMatrix(this.mx.multiplyMatrices(K.kam.projectionMatrix, K.kam.matrixWorldInverse)); rury.odsiej(this.fr, this.wz, this.wyrJest, this.przyg, K.skala * d * 1.25); socz.rysuj(R, K); C.odsiej(K, this.fr); const prz = this.ustawCiecie(); this.tlo.ustaw(K);
    const o2 = this.ob2 && this.ob2.t > .004 && !(this.rozkl && this.rozkl.t > .9) ? this.ob2 : null; if (o2) { const v = o2.z.rury.u; v.uPx.value = u.uPx.value; v.uGrub.value = u.uGrub.value; v.uObrys.value = u.uObrys.value; v.uEkr.value.copy(u.uEkr.value); v.uImpM.value = 0; v.uTlumA.value = (this.wyb ? .30 : .56) * o2.t; o2.z.rury.odsiej(this.fr, o2.wz, o2.zero, o2.jeden, K.skala * d * 1.25); }
    R.clear(); R.render(this.tlo.scena, K.kam); R.render(C.pelne, K.kam); if (prz) { R.render(C.prz.scW, K.kam); R.render(C.prz.scP, K.kam); } if (o2 && o2.z.rury.tlum.visible) R.render(o2.z.s[1], K.kam); R.render(this.sD, K.kam); if (rury.posw.visible) R.render(this.sP, K.kam); R.render(this.sR, K.kam); if (rury.tlum.visible) R.render(this.sT, K.kam); if (C.jestSzklo) R.render(C.szklo, K.kam); R.render(C.skora, K.kam); if (this.rozkl) this.rozkl.rysuj(R); if (this.lup) this.rysujLupe();
  }
  diag() { return { klatki: this.klatek, trojkaty: this.R.info.render.triangles, wywolania: this.R.info.render.calls, dpr: this.dpr, egz: this.N, rury: this.rury.nt, pierscieni: this.rury.pier, budowa_ms: this.czasBud, wierzch: this.rury.nv, cialo: this.C.trojkaty, praca: !!(this.raf || this.glT || this.laduje), wyrosle: this.wz.reduce((a, x) => a + (x > .5), 0) }; }
  zamknij() {
    if (this.koniec) return; this.koniec = true; cancelAnimationFrame(this.raf); if (this.rozkl) { this.rozkl.zwolnij(); this.rozkl = null; } clearTimeout(this.glT); clearTimeout(this.tMas); clearTimeout(this.tKlik); clearTimeout(this.tUtr); if (this.ob) this.ob.disconnect(); document.removeEventListener('visibilitychange', this.fWid); const c = this.R.domElement; c.removeEventListener('webglcontextlost', this.fUtr); c.removeEventListener('webglcontextrestored', this.fWr);
    this.K.zwolnij(); for (const z of this.zas.values()) z.rury.zwolnij(); this.socz.zwolnij(); this.C.zwolnij(); this.G.zwolnij(); this.tlo.zwolnij(); this.napisy.zwolnij(); this.dym.remove(); this.R.dispose(); this.R.forceContextLoss(); c.remove(); this.el.classList.remove('a3d', 'noc', 'dzien', 'nad', 'ciag');
  }
}
Object.assign(Atlas.prototype, Oddechowy, Pokarmowy, Odkrywanie); Atlas.prototype['leć'] = Atlas.prototype.lec;
export async function otworz(el, o = {}) {
  const na = o.na || {}; try { const dane = await rozkodujDane(typeof o.dane === 'string' ? await pobierz(o.dane) : o.dane); if (!dane || !Array.isArray(dane.e)) throw Object.assign(new Error('Brak danych naczyń.'), { kod: 'dane' }); const a = new Atlas(el, o, dane); a.laduje = !!o.cialo; a.wczytajCialo(o.cialo).finally(() => { a.laduje = false; }); return a; } catch (e) { if (na.blad) na.blad(e); throw e; }
}
