// Wejście silnika. Globalnie: AtlasNerwowy.otworz(element, opcje) → Promise<Atlas>. Opis opcji i poleceń: OPIS_TECHNICZNY.md
import { Atlas, WARSTWY } from './atlas.js';
import { WYGLAD } from './wyglad.js';
export { Atlas, WYGLAD, WARSTWY };
/** opcje: {baza: 'paczki/', wersja, tryb: 'uklad'|'zmysly', motyw, wyglad:{…}, warstwy:{…}, stan, wejscie:false, nazwa(S, jezyk), na:{wybor, najazd, gotowe, kamera, warstwy, motyw, bryla, lupa, blad}} */
export async function otworz(el, o = {}) { const a = new Atlas(el, o); try { await a.otworz(); } catch (e) { if (o.na && o.na.blad) o.na.blad(e); throw e; } return a; }
