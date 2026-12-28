// PRZEKRÓJ – jedna płytka na wprost, po prawej kolumna nazw z odnośnikami. Schemat podaje samą płytkę; rozmieszczenie liczy się samo.
//   przekroj: { plytka, strona, drogi: ['droga-…'], ton, tylko: [cel], bez: [cel], dodaj: [{ n, cel, x, y }], pol: false – w pionie cała płytka (domyślnie prawa połowa, bo lewa jest jej odbiciem), dopisz(R, m) }
import { Ekran } from './ekran.js';
import { el } from './nici.js';

const granice = p => { const x = p.obrys.map(q => q[0]), y = p.obrys.map(q => q[1]); return { x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...y), y1: Math.max(...y) }; };
/** ile wierszy zajmie kolumna nazw i gdzie stanie płytka */
export function rysujPrzekroj(R, q, { x, y, skala, nx, yo, krok, wys, szerokosc, wysWiersza, pol }) {
  const o = { x, y, skala, strona: q.strona ?? 1, drogi: q.drogi || [], ton: q.ton, tylko: q.tylko, bez: q.bez, dodaj: q.dodaj || [] }, g = R.plytka(q.plytka, o);
  if (pol) { const b = granice(q.plytka), id = R.id('pol'), f = R.id('brzeg'); el('linearGradient', { id: f, x1: 0, x2: 1 }, R.defs).innerHTML = '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/>'; const m = el('mask', { id, maskUnits: 'userSpaceOnUse', x: x - 40, y: 0, width: 2000, height: 4000 }, R.defs); el('rect', { x: x - 26, y: 0, width: 26, height: 4000, fill: `url(#${f})` }, m); el('rect', { x: x - .5, y: 0, width: 2000, height: 4000, fill: '#fff' }, m); const w = el('g', { mask: `url(#${id})` }); g.replaceWith(w); w.append(g); void b; }
  R.odnosniki(q.plytka, { ...o, nx, yo, krok, wys, szerokosc, wysWiersza, pod: { min: x } }); q.dopisz?.(R, { x, y, skala });
}
export class EkranPrzekroju extends Ekran {
  ukladNa(e) {
    const q = this.spec.przekroj, b = granice(q.plytka), sz = b.x1 - b.x0, wy = b.y1 - b.y0, dol = (q.drogi || []).length ? 44 : 0, ile = q.plytka.pola.filter(s => s.n && !s.bezNazwy && !(q.bez || []).includes(s.cel)).length + (q.dodaj || []).length;
    if (!e || !this.czyWstega(e)) { const skala = q.skala || Math.min(700 / sz, 610 / wy, 2.7), x = 60 + sz * skala / 2, prawo = x + b.x1 * skala; return { klucz: 'caly', rysuj: R => rysujPrzekroj(R, q, { x, y: 440 - (b.y0 + b.y1) / 2 * skala - dol / 2, skala, nx: Math.max(880, prawo + 90), yo: 436, krok: Math.min(50, Math.max(34, wy * skala / Math.max(1, ile))), wys: 660, szerokosc: 32, wysWiersza: 17 }) }; }
    // pion: płytka po lewej, nazwy po prawej, wszystko w szerokości ekranu
    const tel = e.urz === 'telefon', W = Math.round(e.w), pol = tel && q.pol !== false && b.x0 < -20 && !q.plytka.bezOdbicia && !q.plytka.pola.some(s => s.strona === -1), kol = tel ? 158 : 236, skala = Math.min((W - kol - (pol ? 74 : 62)) / (pol ? b.x1 + 14 : sz), (tel ? 480 : 640) / wy), H = Math.max(e.h - e.wolne.y - 74, 420), krok = tel ? 36 : 40, wys = Math.max(H - 40, ile * 30), ph = Math.max(H, wys + 40);
    return { klucz: `pion${W}x${Math.round(ph)}`, pion: 1, pole: [0, 0, W, ph], rysuj: R => rysujPrzekroj(R, q, { x: pol ? 34 : 24 + sz * skala / 2, y: Math.min(ph / 2, wy * skala / 2 + 140) - (b.y0 + b.y1) / 2 * skala, skala, nx: W - kol, yo: Math.min(ph / 2, wy * skala / 2 + 140), krok, wys, szerokosc: tel ? 20 : 28, wysWiersza: 15, pol }) };
  }
}
