// Wejście do spaceru po uchu (katalog spacer/ obok paczek; opis: OPIS_TECHNICZNY.md, rozdział o spacerze). Pliki pobiera dopiero po dotknięciu, a na czas spaceru usypia atlas.
import { h } from './ui.js';
import SPIS from '../../spacer/dane/spis.json';
const plik = (t, a) => new Promise((ok, zle) => { const e = document.createElement(t); e.onload = ok; e.onerror = () => { e.remove(); zle(Error('Nie udało się pobrać: ' + a)); }; if (t === 'link') { e.rel = 'stylesheet'; e.href = a; } else e.src = a; document.head.append(e); });
let wToku = null;
export class Spacer {
  constructor(P) { this.P = P; const o = P.A.o; this.baza = o.spacer === false ? null : o.spacer || (o.baza || 'paczki/').replace(/paczki\/$/, 'spacer/'); this.ekran = null; }
  get jest() { return !!this.baza; } get otwarty() { return !!this.el; }
  /** struktury, które da się zobaczyć w spacerze: [identyfikator, nazwa, łacina, inne nazwy] – dla szukania */
  get spis() { return this.jest ? SPIS.st : []; } get zrodla() { return this.jest ? SPIS.zr : {}; }
  async otworz(struktura) {
    const P = this.P, A = P.A, v = A.o.wersja ? '?v=' + A.o.wersja : ''; if (!this.jest || this.el) return; const el = this.el = h('div', { class: 'an-warstwa an-spacer' }, h('p', { class: 'an-spacer-czeka' }, 'Wchodzę do ucha…')); P.wyjmij(el); P.el.append(el);
    try { await (wToku ||= Promise.all([plik('link', this.baza + 'spacer.css' + v), plik('script', this.baza + 'spacer.js' + v), plik('script', this.baza + 'ucho-dane.js' + v)]).catch(e => { wToku = null; throw e; })); if (this.el !== el) return; const s = await self.SpacerUcho.otworz(el, { jezyk: A.napisy.jezyk, struktura, na: { wyjscie: () => this.zamknij() } }); if (this.el !== el) { if (s) s.zwolnij(); return; } this.ekran = s; A.uspij(true); } catch (e) { this.zamknij(); P.blad(e, true); P.komunikat('Nie udało się wejść do ucha. Sprawdź połączenie i spróbuj jeszcze raz.'); }
  }
  /** jeden krok wstecz: zamknięcie karty, potem powrót do atlasu */
  cofnij() { if (!this.el) return false; if (!(this.ekran && this.ekran.cofnij())) this.zamknij(); return true; }
  zamknij() { if (!this.el) return; if (this.ekran) this.ekran.zwolnij(); this.ekran = null; this.el.remove(); this.el = null; this.P.A.uspij(false); }
}
