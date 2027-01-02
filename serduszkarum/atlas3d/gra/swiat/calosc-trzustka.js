// Wersja 2 w całości: trasa rozdz. 15 + wątroba (calosc-watroba.js) + trzustka i ślinianki, w tej samej grze i bez zmian w cudzych plikach. W gra.js wystarczy importować calosc stąd.
import { calosc as calosc2 } from './calosc-watroba.js'; import { trzustkaKroki } from './trzustka.js'; import { sliniankiKroki } from './slinianki.js';
export function calosc(o) { return zTrzustka(calosc2(o), o) }
/** dokłada do gotowego J światy trzustki (gdy jest `zolc`) i ślinianek (wejścia w `gora`, gdy jest); budują się po kroku na klatkę po reszcie trasy */
export function zTrzustka(J, o) {
  const k0 = J.krok, d0 = J.dolacz, ot0 = J.otwarte, opis = Object.getOwnPropertyDescriptor(J, 'gotowe'); let faza = 0, kr = null, wlasne = J.gotowe; const jest = () => opis.get ? opis.get() : wlasne;
  Object.defineProperty(J, 'gotowe', { configurable: true, get: () => jest() && faza > 1, set: v => { opis.set ? opis.set(v) : wlasne = v } });
  const zlacz = w => { const p0 = J.przejscia, s0 = J.sasiedzi, a0 = J.auto, o1 = J.otwarte; Object.assign(J.swiaty, w.swiaty); J.lista.push(...w.lista); J.przejscia = Object.assign({}, p0, w.przejscia); J.sasiedzi = (sw, s) => [...(sw.id in w.swiaty ? [] : s0(sw, s)), ...w.sasiedzi(sw, s)]; J.auto = G => (G.sw.id in w.swiaty ? null : a0(G)) || w.auto(G); J.otwarte = q => o1(q) || w.otwarte(q); for (const x of w.lista) o.naNowy?.(x) };
  const krokT = () => { if (faza > 1) return true; if (!kr) kr = faza ? sliniankiKroki({ tor: o.dane.slinianki, jakosc: o.jakosc, telefon: o.telefon, gora: J.swiaty.gora }) : trzustkaKroki({ tor: o.dane.trzustka, jakosc: o.jakosc, telefon: o.telefon, zolc: J.swiaty.zolc, dwunastnica: J.swiaty.cienkie }); const q = kr.next(); if (q.done) { zlacz(q.value); kr = null; faza++ } return faza > 1 };
  J.krok = () => { if (!jest()) { k0(); return false } return krokT() }; J.dolacz = () => { d0(); while (!krokT()); }; return J;
}
