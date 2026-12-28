// Wejście silnika. Globalnie: AtlasNerwowy.otworz(element, opcje) → Promise<Atlas>. Opis opcji i poleceń: OPIS_TECHNICZNY.md
import { Atlas, WARSTWY } from './atlas.js';
import { WYGLAD } from './wyglad.js';
import { panel } from '../panel.js';
export { Atlas, WYGLAD, WARSTWY, panel };
/** opcje: {baza: 'paczki/', wersja, tryb: 'uklad'|'zmysly', motyw, panel: true (gotowa obsługa z panel.js; bez tego samo płótno i podpisy), wyglad:{…}, warstwy:{…}, stan, wejscie:false, nazwa(S, jezyk), na:{wybor, najazd, gotowe, kamera, warstwy, motyw, bryla, lupa, blad}} */
export async function otworz(el, o = {}) { const a = new Atlas(el, o); if (o.panel) o.zanim = () => { a.panel = panel(a, el); }; try { await a.otworz(); } catch (e) { if (o.na && o.na.blad) o.na.blad(e); throw e; } return a; }
