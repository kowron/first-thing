// Ekran „Oko” (katalog oko/ obok paczek; opis: OPIS_TECHNICZNY.md, rozdział o rozkładanym oku): okolice o-galka-oczna i o-miesnie-oka z trybu Zmysły. Pliki pobiera dopiero po dotknięciu; na czas oglądania usypia postać.
// Tutaj jest góra ekranu, wejście i powrót; scena, napisy, suwak i karta: oko/src/ekran.js.
import { h, ik, guzik, Wielka, czekanie } from './ui.js';
import { rysujKarte } from './karta.js';
import SPIS from '../../oko/dane/spis.json';
const plik = (t, a) => new Promise((ok, zle) => { const e = document.createElement(t); e.onload = ok; e.onerror = () => { e.remove(); zle(Error('Nie udało się pobrać: ' + a)); }; if (t === 'link') { e.rel = 'stylesheet'; e.href = a; } else e.src = a; document.head.append(e); });
let wToku = null;
export class Oko {
  constructor(P) { this.P = P; const o = P.A.o; this.baza = o.oko === false ? null : o.oko || (o.baza || 'paczki/').replace(/paczki\/$/, 'oko/'); this.ekran = null; this.st = new Set(SPIS.st.map(x => x[0])); }
  get jest() { return !!this.baza; } get otwarty() { return !!this.el; } get id() { return SPIS.id; } /** okolice, które są tym ekranem: [identyfikator, tytuł, łacina, widok na wejściu] */
  get okolice() { return this.jest ? SPIS.ok : []; } okolica(id) { return this.okolice.find(x => x[0] === id); }
  /** struktury, które widać w oku: [identyfikator, nazwa, łacina, inne nazwy, poziom] – dla szukania */
  get spis() { return this.jest ? SPIS.st : []; }
  ma(id) { return this.jest && this.st.has(id); }
  /** skad = { okol, tryb } – okolica postaci, do której wróci strzałka */
  async otworz(struktura, widok, skad) {
    const P = this.P, A = P.A, v = A.o.wersja ? '?v=' + A.o.wersja : ''; if (!this.jest) return; this.wroc = null; if (this.el) { if (!this.ekran) return; if (struktura) this.ekran.wybierz(struktura, { skad: 'szukanie' }); else if (widok) this.ekran.widok(widok); return; } if (A.tryb !== 'zmysly') P.ustTryb('zmysly'); this.skad = skad || null;
    const el = this.el = h('section', { class: 'an-warstwa an-oko', role: 'region', 'aria-label': Wielka(SPIS.n) }), gora = this.gora = h('header', { class: 'an-gora' }), kciuk = this.kciuk = h('div', { class: 'an-pod-kciuk an-prawe' }); P.wyjmij(el); P.el.append(el);
    const nic = czekanie(); nic.classList.add('an-widac'); el.append(nic);
    try {
      await (wToku ||= Promise.all([plik('link', this.baza + 'oko.css' + v), plik('script', this.baza + 'oko.js' + v)]).catch(e => { wToku = null; throw e; })); if (this.el !== el) return; el.append(gora, kciuk); this.rysGore();
      const e = await self.AtlasOko.otworz(el, { motyw: A.mot, bez: A.bez, jezyk: () => A.napisy.jezyk, struktura, widok, ui: { h, rysujKarte }, przyciski: id => this.przyciski(id), dane: n => plik('script', this.baza + n + '.js' + v).then(() => self['OKO_' + n.toUpperCase()]), na: { wybor: () => this.rysGore(), widok: () => this.rysGore(), blad: e => { P.blad(e, true); P.komunikat('Nie udało się pobrać tej części oka. Sprawdź połączenie i spróbuj jeszcze raz.'); } } }); if (this.el !== el) { e.zwolnij(); return; } nic.remove(); this.ekran = e; A.uspij(true);
    } catch (e) { this.zamknij(); P.blad(e, true); P.komunikat('Nie udało się otworzyć oka. Sprawdź połączenie i spróbuj jeszcze raz.'); }
  }
  /** pod kartą: przejście na schemat, który pokazuje tę strukturę (gdy taki już jest), a przy nerwach – na postać, do okolicy nerwów oczodołu */
  przyciski(id) { const P = this.P, s = P.schematy.dla(id), g = (i, t, f) => h('button', { type: 'button', class: 'an-przejscie', onclick: f }, ik(i), t); return [s && g('schemat', 'Rozłóż na schemat', () => P.schematy.otworz(s.id, id)), P.jestNaPostaci(id) && g('postac', 'Pokaż na postaci', () => this.naPostaci(id))].filter(Boolean); }
  /** z oka do nerwów na postaci i strzałką z powrotem */
  naPostaci(id) { const P = this.P, w = { id, widok: this.ekran.st.wid }; this.zamknij(); P.ustTryb('uklad'); P.pokazNaPostaci(id).then(() => { this.wroc = w; }); }
  powrot() { const w = this.wroc, A = this.P.A; this.wroc = null; if (!w || !A.wyb || A.wyb.klucz !== w.id) return false; A.wybierz(null, { cicho: true }); this.P.hist.length = 0; this.P.poWyborze(); this.otworz(w.id, w.widok); return true; }
  /** góra ekranu jak na postaci w trybie Zmysły: powrót, tryb, kamee, schematy oka, szukanie */
  rysGore() {
    if (!this.el) return; const P = this.P, tel = P.tel, ok = this.ekran && this.ekran.dzial === 'oczodol' ? SPIS.ok[1][0] : SPIS.id, sch = P.schematy.okolicy(ok), gs = sch.length ? guzik('schemat', sch.length > 1 ? 'Schematy' : 'Schemat', () => (sch.length > 1 ? P.schematy.spisEkran(ok) : P.schematy.otworz(sch[0].id, null)), { class: 'an-gl' }) : null, karta = this.ekran && this.ekran.wybrana;
    this.gora.replaceChildren(...[guzik('wroc', '', () => P.cofnij(), { 'aria-label': 'Wróć' }), h('div', { class: 'an-tryby an-szklo', role: 'tablist', 'aria-label': 'Tryb atlasu' }, [['uklad', 'Układ nerwowy'], ['zmysly', 'Zmysły']].map(([k, n]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(k === 'zmysly'), onclick: () => { if (k === 'uklad') { this.zamknij(); P.ustTryb('uklad'); } } }, n))), h('span', { class: 'an-rozporka' }), P.kamee('oko'), !tel && gs, guzik('szukaj', '', () => P.szukaj.otworz(), { 'aria-label': 'Szukaj i spis' })].filter(Boolean)); this.kciuk.replaceChildren(...(tel && gs && !karta ? [gs] : []));
  }
  /** wołane, gdy powłoka się odświeża: po zamknięciu schematu postać pod okiem ma dalej spać, a napisy mogły zmienić język */
  rys() { if (!this.el) return; this.rysGore(); if (this.ekran) { if (!this.P.schematy.otwarty) this.P.A.uspij(true); this.ekran.odswiez(); } }
  motyw() { if (this.ekran) this.ekran.motyw(this.P.A.mot); }
  /** jeden krok wstecz: poprzednia część, zamknięcie karty, powrót do atlasu */
  cofnij() { if (!this.el) return false; if (this.ekran && this.ekran.cofnij()) return true; const s = this.skad; this.zamknij(); if (s) { this.P.ustTryb(s.tryb); this.P.A.lec(s.okol, 0); } return true; }
  zamknij() { if (!this.el) return; if (this.ekran) this.ekran.zwolnij(); this.ekran = this.skad = null; this.el.remove(); this.el = null; this.P.A.uspij(false); }
}
