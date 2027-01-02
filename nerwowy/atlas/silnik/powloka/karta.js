// Karta struktury (WIZJA, p. 10). Treść bierze się wyłącznie z danych: rejestru struktur, pliku okolicy (pola nerwu i `karta`) i scen. Wiersz, na który nie ma danych, się nie pojawia.
// Tą samą kartą posługują się schematy (P.karta, P.wybrano w UMOWA_SCHEMATY.md): opis = {tytul, la, segmenty, skad, opis, uwaga, wiersze: [{znak, tytul, zdanie, lista, otwarte, na}], zrodlo}.
import { h, ik, ZNAK, Wielka, ile } from './ui.js';

const KOLEJ = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8', 'Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12', 'L1', 'L2', 'L3', 'L4', 'L5', 'S1', 'S2', 'S3', 'S4', 'S5', 'Co'], INDEKS = '₀₁₂₃₄₅₆₇₈₉';
const WLOKNA = { r: 'ruchowe', c: 'czuciowe', w: 'współczulne', p: 'przywspółczulne', s: 'smakowe' };
const twarda = t => (typeof t === 'string' ? t.replace(/(^|[\s(])(nn?|gg?|zww?|mm?|tt?|żż?|k|s|w|z|i|o|u|a)(\.?) /g, '$1$2$3\u00a0') : t);                 // skrót ani jedna litera nie zostają na końcu wiersza
const lista = L => (L.length < 2 ? L[0] || '' : L.slice(0, -1).join(', ') + ' i ' + L[L.length - 1]);
/** 'C5–C7, Th1' → ['C5', 'C6', 'C7', 'Th1'] */
export function segmenty(t) { const W = []; for (const cz of String(t || '').replace(/[()]/g, '').split(/[,;]\s*/)) { const [a, b] = cz.trim().split(/[–-]/), i = KOLEJ.indexOf(a), j = KOLEJ.indexOf(b || a); if (i < 0 || j < i) return []; for (let k = i; k <= j; k++) W.push(KOLEJ[k]); } return W; }
/** segmenty serii: wszystkich członów razem, od góry, ciągi sklejone w zakresy („Th1–Th11”, „C5–C7, Th1”); gdy któregoś nie da się odczytać – null */
export function zakres(teksty) {
  const M = new Set(); for (const t of teksty) { if (!t) continue; const L = segmenty(t); if (!L.length) return null; for (const s of L) M.add(KOLEJ.indexOf(s)); }
  const C = []; for (const i of [...M].sort((a, b) => a - b)) { const o = C[C.length - 1]; if (o && o[1] === i - 1) o[1] = i; else C.push([i, i]); }
  return C.map(([a, b]) => (a === b ? KOLEJ[a] : KOLEJ[a] + '–' + KOLEJ[b])).join(', ') || null;
}
/** krążki segmentów w barwach korzeni: splot ramienny ma stałe pięć złot (C5 najjaśniejszy … Th1 najciemniejszy), pozostałe od najwyższego do najniższego */
function krazki(t) {
  const L = Array.isArray(t) ? t : segmenty(t), ram = L.length && L.every(s => ['C5', 'C6', 'C7', 'C8', 'Th1'].includes(s)), pis = s => s.replace(/\d+/, d => [...d].map(x => INDEKS[x]).join('')); if (!L.length || L.length > 6) return t && !Array.isArray(t) ? h('div', { class: 'an-segmenty' }, h('b', {}, /^[IVX]+$/.test(t) ? 'nerw czaszkowy ' + t : t)) : null;
  return h('div', { class: 'an-segmenty' }, L.map((s, i) => h('b', { class: 'an-s' + (ram ? ['C5', 'C6', 'C7', 'C8', 'Th1'].indexOf(s) + 1 : L.length < 2 ? 2 : Math.round(1 + 4 * i / (L.length - 1))) }, pis(s))));
}
/** nazwy mięśni z brył: „mięsień trójgłowy ramienia, głowa długa” → „m. trójgłowy ramienia” (raz) */
const miesien = n => n.replace(/^mięsień /, 'm. ').replace(/^mięśnie /, 'mm. ').replace(/,\s*(głowa|część|brzusiec|warstwa|pas|odnoga|włókna)\b.*$/, '');
const strony = s => (s ? (/^\s*(t\.|tom)/.test(s) ? s : 't. V, s. ' + String(s).replace(/^s\. /, '')) : null);   // samo miejsce (tom i strona), bez nazwisk

/** opis karty dla struktur L (jedna, seria albo części nazwy zbiorczej G) */
export function opisStruktury(A, { L, G, klucz }) {
  const D = A.D, sp = D.spis, S = L[0], K = (G || S).karta || {}, ser = L.length > 1 && !G, nz = s => s.nazwa || s.pl, bezPowt = T => { const M = new Map(); for (const s of T) if (s && !M.has(s.pl + (s.nazwa || ''))) M.set(s.pl + (s.nazwa || ''), s); return [...M.values()]; }, odn = s => ({ t: Wielka(nz(s)), id: s.klucz }), W = [];
  const rodz = G ? [] : bezPowt([...new Set(L.flatMap(s => s.rodzice || []))].filter(k => !L.some(s => s.klucz === k)).map(k => D.st.get(k))), dz = G ? [] : bezPowt([...new Set(L.flatMap(s => [...(s.dzieci || [])]))].map(k => D.st.get(k)).filter(s => s && s.id !== S.id)).sort((a, b) => a.poziom - b.poziom), wl = [...new Set((S.wlokna || '').split(''))].map(x => WLOKNA[x]).filter(Boolean), bryla = S.rodzaj === 'bryla';
  // mięśnie: spis z Bochenka (dane scen), a gdy go nie ma – nazwy unerwianych brył
  const mi = K.miesnie || (G || S).mies || [...new Set(L.flatMap(s => s.miesnie || []).map(m => miesien((sp.nazwyB || {})[m] || m)))]; if (K.porusza || (mi.length && !G)) { const kr = mi.slice(0, 2).join(', '), z = K.porusza || (mi.length < 3 ? lista(mi) : kr.length < 44 ? kr + ` i ${ile(mi.length - 2, 'inny', 'inne', 'innych')}` : ile(mi.length, 'mięsień', 'mięśnie', 'mięśni')); W.push({ znak: 'ruch', tytul: 'Porusza', zdanie: z, lista: mi.length > 2 || (K.porusza && mi.length) ? mi : null, na: () => A.pokazCo('ruch') }); }
  const pola = !G && A.wyb && A.wyb.klucz === klucz && (A.wyb.pola || []).length; if (K.czuje || pola) W.push({ znak: 'czucie', tytul: 'Czuje', zdanie: K.czuje || 'pole zaznaczone na skórze', na: pola ? () => A.pokazCo('czucie') : null }); if (K.pobudza) W.push({ znak: 'gruczol', tytul: 'Pobudza', zdanie: [].concat(K.pobudza)[0], lista: [].concat(K.pobudza).slice(1) });
  if (G) W.push({ znak: S && S.rodzaj === 'bryla' ? 'czesci' : 'galaz', tytul: 'Części', zdanie: ile(bezPowt(L).length, 'część', 'części', 'części'), lista: bezPowt(L).map(odn) });
  if (S.p && rodz.length) W.push({ znak: 'trasa', tytul: 'Przechodzi tędy', zdanie: rodz.length > 1 ? ile(rodz.length, 'nerw', 'nerwy', 'nerwów') : null, lista: rodz.map(odn), otwarte: rodz.length < 4 });
  const skl = !G && (bryla || S.rodzaj === 'miejsce') ? [...D.st.values(), ...D.grupy.values()].filter(x => x.nal && x.nal[0] === S.id && x.klucz !== S.klucz) : [], gal = [...dz.filter(s => !s.p), ...skl.filter(x => !dz.includes(x))], miej = dz.filter(s => s.p && !skl.includes(s)); if (gal.length) W.push({ znak: bryla ? 'czesci' : 'galaz', tytul: bryla ? 'Części' : 'Gałęzie', zdanie: gal.length === 1 ? nz(gal[0]) : bryla ? ile(gal.length, 'część', 'części', 'części') : ile(gal.length, 'gałąź', 'gałęzie', 'gałęzi'), lista: gal.map(odn) }); const nal = (G || (L.length === 1 ? S : {})).nal; if (nal) W.push({ znak: 'nalezy', tytul: 'Należy do', lista: [A.jest(nal[0]) ? { t: Wielka(nal[1]), id: nal[0] } : Wielka(nal[1])], otwarte: true }); else if (bryla && rodz.length) W.push({ znak: 'nalezy', tytul: 'Należy do', lista: rodz.map(odn), otwarte: true });
  if (K.droga && K.droga.length) W.push({ znak: 'trasa', tytul: 'Którędy biegnie', zdanie: K.droga[0] + (K.droga.length > 1 ? '…' : ''), lista: K.droga.length > 1 ? K.droga : null }); else if (miej.length) W.push({ znak: 'trasa', tytul: 'Biegnie przez', zdanie: miej.length === 1 ? nz(miej[0]) : lista(miej.slice(0, 2).map(nz)).length < 58 && miej.length === 2 ? lista(miej.map(nz)) : ile(miej.length, 'miejsce', 'miejsca', 'miejsc'), lista: miej.map(odn) });
  if (K.uszkodzenie) W.push({ znak: 'brak', tytul: 'Po uszkodzeniu', zdanie: K.uszkodzenie });
  const zr = rodz.filter(s => !(S.seg && (s.cz != null || s.rodzaj === 'korzen'))), skad = [K.skad || (!S.p && !bryla && zr.length ? lista(zr.slice(0, 4).map(nz)) : null), wl.length && !G ? 'włókna ' + lista(wl) : null].filter(Boolean);
  return { tytul: Wielka(G ? G.pl : ser ? S.pl : nz(S)), la: ((G || S).la || '').replace(/^~/, ''), segmenty: G ? null : (ser && zakres(L.map(s => s.segr || s.seg))) || S.segr || S.seg, skad, uwaga: K.uwaga, opis: K.opis, wiersze: W, zrodlo: strony(K.strony || (G || S).s) };
}
/** opis karty dla struktury, która jest tylko w rejestrze (na schemacie, nie na postaci); R = id → [pl, la, skr, segmenty, włókna, strona, rodzic, inne nazwy] */
export function opisZRejestru(R, id) {
  const q = R && R[id]; if (!q) return null; const rodz = q[6] && R[q[6]], dz = Object.keys(R).filter(k => R[k][6] === id); return { tytul: Wielka(q[0]), la: q[1] || '', segmenty: q[3] || null, skad: [rodz && rodz[0], q[4] && 'włókna ' + q[4]].filter(Boolean), wiersze: dz.length ? [{ znak: 'galaz', tytul: 'Gałęzie i części', zdanie: dz.length === 1 ? R[dz[0]][0] : ile(dz.length, 'pozycja', 'pozycje', 'pozycji'), lista: dz.map(k => ({ t: Wielka(R[k][0]), id: k })) }] : [], zrodlo: strony(q[5]) };
}

/** wypełnia element karty; o = {zamknij, dalej(id), przyciski: [elementy]} */
export function rysujKarte(el, d, o) {
  const punkt = x => h('li', {}, typeof x === 'string' ? twarda(x) : x.id ? h('button', { type: 'button', class: 'an-odsylacz', onclick: () => o.dalej(x.id) }, x.t) : x.t), wiersz = w => {
    const L = w.lista && w.lista.length ? w.lista : null, stoi = !L && !w.na, e = h('details', { class: 'an-co' + (L ? '' : ' an-stoi'), open: w.otwarte && L ? true : null }, h('summary', { html: ZNAK[w.znak] || ZNAK.czesci, tabindex: stoi ? -1 : null }, h('h3', {}, w.tytul), w.zdanie && h('p', {}, twarda(w.zdanie)), L && ik('nizej')), L && h('ul', {}, L.map(punkt))); if (stoi || !L) e.addEventListener('click', z => { if (z.target.closest('summary')) z.preventDefault(); }); if (w.na) e.addEventListener('click', z => { if (z.target.closest('summary')) w.na(); }); return e; };
  const tr = h('div', { class: 'an-tresc', tabindex: -1 }, d.segmenty || (d.skad && d.skad.length) || d.uwaga ? h('div', { class: 'an-skad' }, krazki(d.segmenty), [].concat(d.skad || []).map(t => h('p', {}, twarda(t))), d.uwaga && h('p', { class: 'an-uwaga' }, d.uwaga)) : null, d.opis && h('p', { class: 'an-opis' }, d.opis), (d.wiersze || []).map(wiersz), d.zrodlo && h('p', { class: 'an-zrodlo' }, String(d.zrodlo).replace(/^\s*Boch\w*,\s*/, '')));   // jedno miejsce wyświetlania źródła: bez nazwisk, także gdy ktoś je dopisał
  el.replaceChildren(h('button', { type: 'button', class: 'an-zamknij', 'aria-label': 'Zamknij', onclick: o.zamknij }, ik('zamknij')), h('h2', { class: d.tytul.length > 42 ? 'an-dlugi' : null }, d.tytul), ...(d.la ? [h('p', { class: 'an-la', lang: 'la' }, d.la)] : []), tr, ...(o.przyciski && o.przyciski.length ? [h('div', { class: 'an-przejscia' }, o.przyciski)] : []));
}
