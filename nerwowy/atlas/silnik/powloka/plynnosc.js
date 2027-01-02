// Wejście do „Pomiaru płynności” – tylko w wydaniu roboczym (wyłącznik: PRZYCISK_POMIARU w narzedzia/zbuduj.py). Tu jest sam przycisk
// na ekranie startowym; pomiar (pomiar/pomiar.js → pliki pomiar.js i pomiar.css obok atlas.js) pobiera się dopiero po dotknięciu.
import { h } from './ui.js';

const plik = (t, a) => new Promise((ok, zle) => { const e = document.createElement(t); e.onload = ok; e.onerror = () => { e.remove(); zle(Error('Nie udało się pobrać: ' + a)); }; if (t === 'link') { e.rel = 'stylesheet'; e.href = a; } else e.src = a; document.head.append(e); });
let wToku = null;
export class Plynnosc {
  constructor(P) {
    this.P = P; const o = P.A.o; this.baza = (o.baza || 'paczki/').replace(/paczki\/$/, ''); this.akt = null; this.trwa = false;
    this.el = h('button', { type: 'button', class: 'an-pom-wejscie an-szklo', onclick: () => this.otworz() }, 'Pomiar płynności'); P.el.append(this.el); P.wyjmij(this.el);
  }
  /** przycisk stoi tylko na ekranie startowym: cała postać układu nerwowego, nic nie wybrane */
  rys() { const A = this.P.A; this.el.hidden = !(A.tryb === 'uklad' && !(A.sk && A.okolicaTeraz()) && !A.wyb); }
  async otworz() {
    if (this.akt || this.trwa) return; this.trwa = true; const P = this.P, v = P.A.o.wersja ? '?v=' + P.A.o.wersja : '';
    try {
      await (wToku ||= Promise.all([plik('link', this.baza + 'pomiar.css' + v), plik('script', this.baza + 'pomiar.js' + v)]).catch(e => { wToku = null; throw e; }));
      if (P.el.isConnected) this.akt = self.AtlasPomiar.start(P, () => { this.akt = null; P.rys(); });
    } catch (e) { P.blad(e, true); P.komunikat('Nie udało się otworzyć pomiaru. Sprawdź połączenie i spróbuj jeszcze raz.'); }
    this.trwa = false;
  }
  /** „wstecz” w czasie pomiaru przerywa go, na ekranie wyniku – zamyka wynik */
  cofnij() { return !!this.akt && this.akt.cofnij(); }
  zwolnij() { if (this.akt) this.akt.zwolnij(); this.el.remove(); }
}
