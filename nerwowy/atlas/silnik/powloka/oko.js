// Ekran „Oko” (katalog oko/ obok paczek; opis: OPIS_TECHNICZNY.md, rozdział o rozkładanym oku): okolica o-galka-oczna z trybu Zmysły. Pliki pobiera dopiero po dotknięciu; na czas oglądania usypia postać.
// Tutaj jest góra ekranu, wejście i powrót; scena, napisy, suwak i karta: oko/src/ekran.js.
import { h, ik, guzik, Wielka } from './ui.js';
import { rysujKarte } from './karta.js';
import SPIS from '../../oko/dane/spis.json';
const plik = (t, a) => new Promise((ok, zle) => { const e = document.createElement(t); e.onload = ok; e.onerror = () => { e.remove(); zle(Error('Nie udało się pobrać: ' + a)); }; if (t === 'link') { e.rel = 'stylesheet'; e.href = a; } else e.src = a; document.head.append(e); });
let wToku = null;
export class Oko {
  constructor(P) { this.P = P; const o = P.A.o; this.baza = o.oko === false ? null : o.oko || (o.baza || 'paczki/').replace(/paczki\/$/, 'oko/'); this.ekran = null; this.st = new Set(SPIS.st.map(x => x[0])); }
  get jest() { return !!this.baza; } get otwarty() { return !!this.el; } get id() { return SPIS.id; } get nazwa() { return SPIS.n; } get la() { return SPIS.la; }
  /** struktury, które widać w oku: [identyfikator, nazwa, łacina, inne nazwy, poziom] – dla szukania */
  get spis() { return this.jest ? SPIS.st : []; }
  ma(id) { return this.jest && this.st.has(id); }
  async otworz(struktura) {
    const P = this.P, A = P.A, v = A.o.wersja ? '?v=' + A.o.wersja : ''; if (!this.jest) return; if (this.el) { if (struktura && this.ekran) this.ekran.wybierz(struktura, { skad: 'szukanie' }); return; } if (A.tryb !== 'zmysly') P.ustTryb('zmysly');
    const el = this.el = h('section', { class: 'an-warstwa an-oko', role: 'region', 'aria-label': Wielka(SPIS.n) }), gora = this.gora = h('header', { class: 'an-gora' }), kciuk = this.kciuk = h('div', { class: 'an-pod-kciuk an-prawe' }); P.wyjmij(el); P.el.append(el);
    try {
      await (wToku ||= Promise.all([plik('link', this.baza + 'oko.css' + v), plik('script', this.baza + 'oko.js' + v)]).catch(e => { wToku = null; throw e; })); if (this.el !== el) return; el.append(gora, kciuk); this.rysGore();
      const e = await self.AtlasOko.otworz(el, { motyw: A.mot, bez: A.bez, jezyk: () => A.napisy.jezyk, struktura, ui: { h, rysujKarte }, przyciski: id => this.przyciski(id), dane: n => plik('script', this.baza + n + '.js' + v).then(() => self['OKO_' + n.toUpperCase()]), na: { wybor: () => this.rysGore(), blad: e => { P.blad(e, true); P.komunikat('Nie udało się pobrać tej części oka. Sprawdź połączenie i spróbuj jeszcze raz.'); } } }); if (this.el !== el) { e.zwolnij(); return; } this.ekran = e; A.uspij(true);
    } catch (e) { this.zamknij(); P.blad(e, true); P.komunikat('Nie udało się otworzyć oka. Sprawdź połączenie i spróbuj jeszcze raz.'); }
  }
  /** pod kartą: przejście na schemat, który pokazuje tę strukturę (gdy taki już jest) */
  przyciski(id) { const s = this.P.schematy.dla(id); return s ? [h('button', { type: 'button', class: 'an-przejscie', onclick: () => this.P.schematy.otworz(s.id, id) }, ik('schemat'), 'Rozłóż na schemat')] : []; }
  /** góra ekranu jak na postaci w trybie Zmysły: powrót, tryb, kamee, schematy oka, szukanie */
  rysGore() {
    if (!this.el) return; const P = this.P, tel = P.tel, sch = P.schematy.okolicy(SPIS.id), gs = sch.length ? guzik('schemat', sch.length > 1 ? 'Schematy' : 'Schemat', () => (sch.length > 1 ? P.schematy.spisEkran(SPIS.id) : P.schematy.otworz(sch[0].id, null)), { class: 'an-gl' }) : null, karta = this.ekran && this.ekran.wybrana;
    this.gora.replaceChildren(...[guzik('wroc', '', () => P.cofnij(), { 'aria-label': 'Wróć' }), h('div', { class: 'an-tryby an-szklo', role: 'tablist', 'aria-label': 'Tryb atlasu' }, [['uklad', 'Układ nerwowy'], ['zmysly', 'Zmysły']].map(([k, n]) => h('button', { type: 'button', role: 'tab', 'aria-selected': String(k === 'zmysly'), onclick: () => { if (k === 'uklad') { this.zamknij(); P.ustTryb('uklad'); } } }, n))), h('span', { class: 'an-rozporka' }), P.kamee('oko'), !tel && gs, guzik('szukaj', '', () => P.szukaj.otworz(), { 'aria-label': 'Szukaj i spis' })].filter(Boolean)); this.kciuk.replaceChildren(...(tel && gs && !karta ? [gs] : []));
  }
  /** wołane, gdy powłoka się odświeża: po zamknięciu schematu postać pod okiem ma dalej spać, a napisy mogły zmienić język */
  rys() { if (!this.el) return; this.rysGore(); if (this.ekran) { if (!this.P.schematy.otwarty) this.P.A.uspij(true); this.ekran.odswiez(); } }
  motyw() { if (this.ekran) this.ekran.motyw(this.P.A.mot); }
  /** jeden krok wstecz: poprzednia część, zamknięcie karty, powrót do atlasu */
  cofnij() { if (!this.el) return false; if (!(this.ekran && this.ekran.cofnij())) this.zamknij(); return true; }
  zamknij() { if (!this.el) return; if (this.ekran) this.ekran.zwolnij(); this.ekran = null; this.el.remove(); this.el = null; this.P.A.uspij(false); }
}
