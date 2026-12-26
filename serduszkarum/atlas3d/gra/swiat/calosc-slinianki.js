// Wersja 2 w całości: trasa rozdz. 15 + wątroba (calosc-watroba.js) + trzustka (calosc-trzustka.js) + trzy wielkie ślinianki; bez zmian w cudzych plikach. W gra.js wystarczy importować calosc stąd.
import { calosc as calosc3 } from './calosc-trzustka.js'; import { sliniankiKroki } from './slinianki.js';
export function calosc(o) { return zSliniankami(calosc3(o), o) }
/** dokłada do gotowego J światy ślinianek: wejścia w `gora` (brodawka przyusznicza i podjęzykowa), po jednym kroku na klatkę po reszcie trasy. Gdy J już je ma, nie robi nic. */
export function zSliniankami(J, o) {
  const k0 = J.krok, d0 = J.dolacz, opis = Object.getOwnPropertyDescriptor(J, 'gotowe'); let wlasne = J.gotowe, sl = null, kr = null; const jest = () => opis.get ? opis.get() : wlasne, mam = () => !!sl || !!J.swiaty['sl-przyuszny'];
  Object.defineProperty(J, 'gotowe', { configurable: true, get: () => jest() && mam(), set: v => { opis.set ? opis.set(v) : wlasne = v } });
  const zlacz = w => { const p0 = J.przejscia, s0 = J.sasiedzi, a0 = J.auto, o0 = J.otwarte; Object.assign(J.swiaty, w.swiaty); J.lista.push(...w.lista); J.przejscia = Object.assign({}, p0, w.przejscia); J.stanSlinianek = w.stan; J.sasiedzi = (sw, s) => [...(sw.id in w.swiaty ? [] : s0(sw, s)), ...w.sasiedzi(sw, s)]; J.auto = G => (G.sw.id in w.swiaty ? null : a0(G)) || w.auto(G); J.otwarte = q => o0?.(q) || w.otwarte(q); for (const x of w.lista) o.naNowy?.(x) };
  const krokS = () => { if (mam()) return true; kr ||= sliniankiKroki({ tor: o.dane.slinianki, jakosc: o.jakosc, telefon: o.telefon, gora: J.swiaty.gora }); const q = kr.next(); if (q.done) { sl = q.value; zlacz(sl) } return mam() };
  J.krok = () => { if (!jest()) { k0(); return false } return krokS() }; J.dolacz = () => { d0(); while (!krokS()); }; return J;
}
