// WERSJA 2 (cała gra): trasa rozdziału 15 (calosc.js, bez zmian) + ślinianki, drogi żółciowe z wątrobą i trzustka. To samo API co calosc.js; budowa gry podstawia ten plik zamiast calosc.js (narzedzia/buduj_gre.mjs --wersja2).
// Każdy narząd = część {kroki(J,o) → generator dający {swiaty, lista, przejscia, sasiedzi, auto, otwarte, stan}}. Najpierw reszta trasy, potem części po kolei, po kroku na klatkę (kolejność świata na liście = numer w skokach z mapy, więc jest stała).
import { calosc as trasa } from './calosc.js'; import { watrobaKroki } from './watroba.js'; import { trzustkaKroki } from './trzustka.js'; import { sliniankiKroki } from './slinianki.js';
const CZESCI = [
  { id: 'slinianki', stan: 'stanSlinianek', kroki: (J, o) => sliniankiKroki({ tor: o.dane.slinianki, jakosc: o.jakosc, telefon: o.telefon, gora: J.swiaty.gora }) },
  { id: 'watroba', stan: 'stanWatroby', kroki: (J, o) => watrobaKroki({ tor: o.dane.watroba, jakosc: o.jakosc, telefon: o.telefon, dwunastnica: J.swiaty.cienkie }) },
  { id: 'trzustka', stan: 'stanTrzustki', kroki: (J, o) => trzustkaKroki({ tor: o.dane.trzustka, jakosc: o.jakosc, telefon: o.telefon, zolc: J.swiaty.zolc, dwunastnica: J.swiaty.cienkie }) }];
const proba = f => { try { return f() } catch { return null } };
export function calosc(o) {
  const J = trasa(o), k1 = J.krok, d1 = J.dolacz; let trasaJest = J.gotowe, nr = 0, praca = null;
  // „gotowe” dopiero, gdy są wszystkie narządy; trasa.gotowe ustawia sobie samo calosc.js
  Object.defineProperty(J, 'gotowe', { configurable: true, get: () => trasaJest && nr >= CZESCI.length, set: v => { trasaJest = v } });
  Object.defineProperty(J, 'trasaGotowa', { get: () => trasaJest });
  const zlacz = (c, w) => { const p0 = J.przejscia, s0 = J.sasiedzi, a0 = J.auto, t0 = J.otwarte, moj = sw => sw.id in w.swiaty; Object.assign(J.swiaty, w.swiaty); J.lista.push(...w.lista); J.przejscia = Object.assign({}, p0, w.przejscia); J[c.stan] = w.stan;
    J.sasiedzi = (sw, s) => [...(moj(sw) ? [] : s0(sw, s)), ...w.sasiedzi(sw, s)]; J.auto = G => (moj(G.sw) ? null : a0(G)) || w.auto(G); J.otwarte = q => t0(q) || w.otwarte(q); for (const x of w.lista) { x.czesc = c.id; o.naNowy?.(x) }
    // małe światy, które dopiero przejście przystawia do ściany: raz na zapas, żeby skok z mapy i znacznik miały dobre miejsce w ciele
    for (const x of w.lista) if (x.korzen.skala != 1) for (const q in w.przejscia) { if (x.korzen.poz.lengthSq()) break; proba(w.przejscia[q]) } };
  const krokCz = () => { const c = CZESCI[nr]; if (!c) return true; praca ||= c.kroki(J, o); const q = praca.next(); if (q.done) { zlacz(c, q.value); praca = null; nr++ } return nr >= CZESCI.length };
  J.krok = () => { if (!trasaJest) { k1(); return false } return krokCz() };
  J.dolacz = () => { d1(); while (!krokCz()); };
  return J;
}
