// WEJŚCIE – to, co widzi powłoka atlasu: self.AtlasSchematy (UMOWA_SCHEMATY.md, p. 3). Paczki z rysunkami dociągają się same przy pierwszym otwarciu schematu.
import * as klocki from './klocki.js';
import { Ekran } from './ekran.js';
import { EkranDrogi } from './ekran_droga.js';
import { EkranPrzekroju } from './ekran_przekroj.js';
import { h } from './ekran.js';
import { OBRAZY } from './plytki.js';

const ja = document.currentScript?.src || '', BAZA = ja.replace(/[^/]*$/, ''), WERSJA = (ja.match(/\?.*$/) || [''])[0];   // paczki leżą obok tego pliku
const S = new Map(), W = new Map();
const klasa = s => (s.pietra ? EkranDrogi : s.przekroj ? EkranPrzekroju : Ekran);
const blad = (t, kod) => Object.assign(new Error(t), { kod });

/** paczka rysunków to zwykły skrypt, który woła AtlasSchematy.dodaj([…]) – działa także z dysku */
function paczka(n, baza, wersja) {
  baza = (baza || BAZA).replace(/([^/])$/, '$1/'); wersja = !wersja ? WERSJA : wersja[0] === '?' ? wersja : '?v=' + wersja;
  if (!W.has(n)) W.set(n, new Promise((ok, nie) => { const s = document.createElement('script'); s.src = baza + n + '.js' + wersja; s.async = true; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); W.delete(n); nie(blad(`Nie udało się pobrać rysunku (${n}).`, 'siec')); }; document.head.append(s); }));
  return W.get(n);
}
async function wez(id, o = {}) {
  const w = (self.ATLAS_SCHEMATY || []).find(q => q.id === id); if (S.has(id) && !w?.o) return S.get(id); if (!w || !w.p) throw blad(`Nie ma schematu „${id}”.`, 'brak');
  await Promise.all([w.p, ...(w.o || [])].map(n => paczka(n, o.baza, o.wersja))); if (!S.has(id)) throw blad(`W paczce „${w.p}” nie ma schematu „${id}”.`, 'brak'); return S.get(id);
}
self.AtlasSchematy = {
  wersja: 1, klocki,
  /** wołają to paczki */
  dodaj(L) { for (const s of L) S.set(s.id, s); },
  /** podkłady przekrojów: { id płytki: { url, g } } */
  obrazy(O) { for (const id in O) OBRAZY.set(id, O[id]); },
  async otworz(el, o) { try { const s = await wez(o.id, o); return new (klasa(s))(el, o, s); } catch (e) { o.P?.blad?.(e); throw e; } },
  /** mały, nieklikalny rysunek (pole 1280 : 800). o.zdjecie – to samo polecenie co P.zdjecie, dla schematów z obrazem bryły */
  async miniatura(id, el, o = {}) {
    let s; try { s = await wez(id); } catch { return false; } const w = h('div', { class: 'mini', 'aria-hidden': 'true' }); el.append(w);
    const r = new (klasa(s))(w, { ruch: false, P: { zdjecie: o.zdjecie } }, s);
    // w spisie leży ich naraz dużo: bez cieni, połysku, ukrytych szczegółów i pól dotyku, których w tej wielkości i tak nie widać
    r.w.querySelectorAll('.sch-opis-pietra, .sch-ster, .sch-pietra, .sch-pietro-nazwa, .sch-nici-cien, .sch-nj, .sch-szcz, .sch-szcz-nic, .sch-traf, .sch-ukryte').forEach(e => e.remove()); for (const n in r.nasluch) r.w.removeEventListener(n, r.nasluch[n]); r.w.querySelectorAll('[tabindex]').forEach(e => e.removeAttribute('tabindex')); if (s.miniatura) r.R.svg.setAttribute('viewBox', s.miniatura.join(' ')); return true;
  },
};
