// Wejście atlasu. Globalnie: AtlasNerwowy.otworz(element, opcje) → Promise<Atlas>. Opis opcji i poleceń: OPIS_TECHNICZNY.md
import { Atlas, WARSTWY } from './atlas.js';
import { WYGLAD } from './wyglad.js';
import { Powloka } from '../powloka/powloka.js';
import * as ui from '../powloka/ui.js';
export { Atlas, WYGLAD, WARSTWY, Powloka, ui };
/** opcje: {baza: 'paczki/', schematy: 'schematy/', wersja, tryb: 'uklad'|'zmysly', motyw, powloka: true (przyciski, karta, szukanie; false – samo płótno i napisy), miernik, wyglad:{…}, warstwy:{…}, stan, wejscie:false, nazwa(S, jezyk), na:{wyjscie, wybor, najazd, okolica, schemat, gotowe, kamera, glebokosc, motyw, bryla, lupa, blad}} */
export async function otworz(el, o = {}) {
  const a = new Atlas(el, o), pow = o.powloka, nic = pow && ui.h('div', { class: 'an-wczytanie', html: '<svg viewBox="0 0 240 60" role="img" aria-label="Wczytuję"><path pathLength="1" d="M4 44C60 44 70 16 120 16S180 44 236 44"/></svg>' }); if (nic) el.append(nic);
  if (pow) o.zanim = () => { a.powloka = new Powloka(a, el, o); nic.style.opacity = 0; setTimeout(() => nic.remove(), 450); };
  a.tOtwarcia = performance.now(); try { await a.otworz(); } catch (e) { if (nic) nic.remove(); if (o.na && o.na.blad) o.na.blad(e); throw e; } a.tGotowy = performance.now(); return a;          // dwa czasy dla „Pomiaru płynności”
}
