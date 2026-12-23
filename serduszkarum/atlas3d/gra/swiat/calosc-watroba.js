// Wersja 2: cała trasa (calosc.js, bez zmian) + wątroba i drogi żółciowe w tej samej grze. Ten sam zapis co calosc.js; wystarczy w gra.js importować calosc stąd.
import { calosc as calosc1 } from './calosc.js'; import { watrobaKroki } from './watroba.js';
export function calosc(o) {
  const J = calosc1(o), k0 = J.krok, d0 = J.dolacz, ot0 = J.otwarte; let g0 = J.gotowe, wt = null, kr = null;
  // „gotowe” dopiero, gdy dołączone są też światy wątroby; budują się po kroku na klatkę, zaraz po reszcie trasy
  Object.defineProperty(J, 'gotowe', { get: () => g0 && !!wt, set: v => { g0 = v } });
  const zlacz = () => { const p0 = J.przejscia, s0 = J.sasiedzi, a0 = J.auto; Object.assign(J.swiaty, wt.swiaty); J.lista.push(...wt.lista); J.przejscia = Object.assign(wt.przejscia, { ...p0, ...wt.przejscia }); J.stanWatroby = wt.stan;
    J.sasiedzi = (sw, s) => [...(sw.id in wt.swiaty ? [] : s0(sw, s)), ...wt.sasiedzi(sw, s)]; J.auto = G => (G.sw.id in wt.swiaty ? null : a0(G)) || wt.auto(G); J.otwarte = w => ot0(w) || wt.otwarte(w); for (const x of wt.lista) o.naNowy?.(x) };
  const krokW = () => { kr ||= watrobaKroki({ tor: o.dane.watroba, jakosc: o.jakosc, telefon: o.telefon, dwunastnica: J.swiaty.cienkie }); const q = kr.next(); if (q.done && !wt) { wt = q.value; zlacz() } return !!wt };
  J.krok = () => { if (wt) return true; if (!g0) { k0(); return false } return krokW() }; J.dolacz = () => { d0(); while (!wt) krokW() }; return J;
}
