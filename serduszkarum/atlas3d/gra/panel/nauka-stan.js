// NAUKA – stan i dobór pytań (bez ekranu i bez świata). Zapis: brzuszek:gra:nauka = { s: numer włączenia gry, p: { id pytania: [stopień, etap, ile razy, włączenie, świat, kiedy] },
// w: { świat: { zal: kiedy zaliczone pytania, n: ile prób, ost: ile dobrych ostatnio, naj: najlepiej, uz: [id zadanych tu pytań], zle: [karty z ostatniej próby, do poprawy], a: 1 = proponowane po komplecie, b: 1 = proponowane przy wyjściu } }, (k, cz, m: zapis sprzed 24.12, nieużywany) }.
// Stopień: 0 nowe, 1 do powtórki, 2 umiem (dobrze za pierwszym razem). ŚWIAT ZALICZONY = wszystkie kuleczki i co najmniej 4 dobre z 5 pytań (decyzja użytkownika, 24.12, 8:12).
import { czytaj, zapisz, odkryte, ustawienia } from './magazyn.js';
import { BAZA, dzis } from './dane.js';
import { tematKarty, tematy, tematId, dokad } from './tematy.js'; import { dzisSwiat } from './tematy-lista.js';
import PYT from '../tresc2/pytania.json';

const TYPY = { ocen: 1, kolokwium: 1, roznica: 1, wyjatek: 1, liczba: 1, kolejnosc: 1 };
/** czy pytanie ma pełny, zgodny zapis (sprawdza też narzedzia/na_pytania.mjs) */
export function dobre(q) { const n = q.odp?.length || 0, w = Array.isArray(q.ok) ? q.ok : null; if (!q.id || !q.karta || !q.p || !TYPY[q.typ] || n < 2) return false; if (q.typ == 'ocen') return w?.length == n && w.every(v => typeof v == 'boolean'); if (q.typ == 'roznica') return q.z?.length == 2 && w?.length == n && w.every(v => v === 0 || v === 1 || v === 2); if (q.typ == 'kolejnosc') return true; const m = n + (q.typ == 'kolokwium' ? q.ef?.length || 0 : 0); return Number.isInteger(q.ok) && q.ok >= 0 && q.ok < m }
let POS = null, dla = null; const po = () => { if (dla == BAZA.karty) return POS; dla = BAZA.karty; POS = { L: [], k: {}, id: {} }; for (const q of PYT) { const k = dzis(q.karta); if (!BAZA.po[k] || !dobre(q)) continue; const inne = (q.karty || []).map(dzis).filter(i => i != k); if (POS.id[q.id] || inne.some(i => !BAZA.po[i])) continue; const x = { ...q, karta: k, karty: inne, ...(q.swiat ? { swiat: dzisSwiat(q.swiat) } : {}) }; POS.L.push(x); POS.id[q.id] = x; (POS.k[k] ||= []).push(x) } return POS };
export const pytania = () => po().L, pytanieId = id => po().id[id] || null, pytaniaKarty = id => po().k[id] || [];
/** gracz zebrał wszystkie karty, z których jest pytanie */ export const maKarty = q => { const o = odkryte(); return !!o[q.karta] && q.karty.every(k => o[k]) };

const N = () => { const n = czytaj('nauka', {}); n.s ||= 0; n.p ||= {}; n.w ||= {}; return n }, pisz = n => zapisz('nauka', n);
export const nauka = N;
/** nowe włączenie gry */
export const wlaczenie = () => { const n = N(); n.s++; pisz(n); return n.s };
/** odpowiedź: pierwsza = pierwsza próba tego pytania w tej rundzie */
export function odpowiedz(id, dobrze, pierwsza, temat = '') { const n = N(), a = n.p[id], st = dobrze && pierwsza ? 2 : 1; n.p[id] = [st, st == 1 ? 1 : 0, (a?.[2] || 0) + 1, n.s, temat, Math.floor(Date.now() / 1000)]; pisz(n) }
export const stopien = id => N().p[id]?.[0] || 0;
/** karta: 0 = jeszcze niesprawdzana, 1 = do powtórki, 2 = umiem (wszystkie zadane o niej pytania są już umiane) */
export function stanKarty(id) { const p = N().p; let r = 0; for (const q of pytaniaKarty(id)) { const a = p[q.id]; if (!a) continue; if (a[0] == 1) return 1; if (a[0] == 2) r = 2 } return r }

export const RODZ = [15, 16];
/** rozdział Junqueiry z numeru strony (15: 314–350, 16: 351–372) */
export const rozdzial = k => { for (const m of String(k.str || '').match(/\d+/g) || []) { if (m >= 314 && m <= 350) return 15; if (m >= 351 && m <= 372) return 16 } return 0 };
const licz = L => { let um = 0, pr = 0, ze = 0; const o = odkryte(); for (const k of L) { const s = stanKarty(k.id); if (s == 2) um++; else if (s == 1) pr++; if (o[k.id]) ze++ } return { n: L.length, umiem: um, prawie: pr, zebrane: ze } };
export const umiemRozdzial = r => licz(BAZA.karty.filter(k => k.zr == 'J' && rozdzial(k) == r));
export const umiemTemat = t => licz((typeof t == 'object' ? t : tematId(t))?.karty || []);
export const jestCoPytac = () => pytania().length > 0;

const mieszaj = L => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
/** pytanie o kartę: najpierw jeszcze niezadane, potem te „prawie”, potem najdawniejsze. kol = 'kolokwium' albo '' (wszystko poza kolokwium, o ile jest coś innego); nie = typ, którego lepiej teraz nie dawać */
export function oKarte(id, { kol = '', nie = '', bez = [] } = {}) { const p = N().p; let L = pytaniaKarty(id).filter(q => !bez.includes(q.id) && maKarty(q)); const w = L.filter(q => (q.typ == 'kolokwium') == (kol == 'kolokwium')); if (w.length) L = w; if (!L.length) return null; const waga = q => { const a = p[q.id]; return (a ? a[0] == 1 ? 10 : 20 + (a[5] || 0) / 1e10 : 0) + (q.trud || 1) + (q.typ == nie ? 2.5 : 0) + (q.swiat ? 6 : 0) /* te czekają na koniec świata */ }; return mieszaj(L).sort((a, b) => waga(a) - waga(b))[0] }
/** pytania do powtórki, od najdawniejszego */
export function zalegle() { const n = N(), r = []; for (const id in n.p) if (n.p[id][0] == 1) { const q = pytanieId(id); if (q && maKarty(q)) r.push(q) } return r.sort((a, b) => n.p[a.id][5] - n.p[b.id][5]) }
/** Powtórka: najwyżej ile pytań z podanych kart, po jednym na kartę; pierwsze „do powtórki”, potem niesprawdzane, potem reszta; na końcu ułożone od łatwiejszych */
export function zestaw(karty, ile, kol = '') { const s = k => [1, 0, 2][stanKarty(k)] ?? 1, L = mieszaj(karty.filter(k => pytaniaKarty(k).some(maKarty))).sort((a, b) => s(a) - s(b)); const W = []; let nie = ''; for (const k of L) { if (W.length >= ile) break; const q = oKarte(k, { kol, nie }); if (q) { W.push(q); nie = q.typ } } return W.sort((a, b) => (a.trud || 1) - (b.trud || 1)) }

// ——— 5 pytań na koniec świata
export const ILE = 5, PROG = 4;
let wl = () => ustawienia().pytania !== false; /** skąd brać wyłącznik pytań (panel podaje swoje, żywe ustawienia) */ export const ustawWylacznik = f => { wl = f };
/** czy pytania liczą się do zaliczenia: są w grze i nie wyłączono ich w ustawieniach */ export const pytaniaWl = () => jestCoPytac() && wl();
/** wspólny guzik „5 pytań” (lista światów, mapa): nauka.js wpisuje tu, co ma się stać */ export const start = { pytania: null, /** który świat ma być rozwinięty, gdy lista zaraz się otworzy */ cel: null };
/** wynik świata: { zal, n, ost, naj, uz, zle, a, b } */ export const wynik = id => N().w[id] || {};
export const zapiszWynik = (id, co) => { const n = N(); n.w[id] = { ...n.w[id], ...co }; pisz(n) };
/** ile kuleczek trzeba mieć, żeby zrobić pytania (z listy: pięć, a w małym świecie 60%); wyjście = propozycja przy wyjściu: zawsze 60% */
export const odIlu = (t, wyjscie = false) => { const n = t.karty.length, w = Math.ceil(.6 * n); return wyjscie ? w : Math.min(ILE, w) };
/** wszystkie pytania świata (bez względu na zebrane karty) */ export const pytaniaSwiata = t => { const K = new Set(t.karty.map(k => k.id)); return pytania().filter(q => q.swiat ? q.swiat == t.id : K.has(q.karta)) };
/** ile trudnych pytań z zebranych kart jeszcze tu nie padło */ export const swieze = t => { const uz = new Set(wynik(t.id).uz || []); return pytaniaSwiata(t).filter(q => (q.trud || 1) > 1 && maKarty(q) && !uz.has(q.id)).length };
/** Piątka na koniec świata: tylko z zebranych kart, każde pytanie z innej karty i w miarę możności z innego miejsca, co najmniej 3 typu A–F, same trudne (trud 2–3), najpierw jeszcze niezadane; z kart, które ostatnio nie wyszły, najwyżej 2. Czego w małym świecie brakuje, tego reguła odpuszcza w kolejności kosztów: miejsce, karta, powtórka pytania, łatwe pytanie */
export function piatka(t, ile = ILE) {
  const w = wynik(t.id), n = N(), uz = new Set(w.uz || []), zle = new Set(w.zle || []), P = mieszaj(pytaniaSwiata(t).filter(maKarty)), W = [], kart = q => [q.karta, ...(q.karty || [])], gdzie = q => dokad(q.karta);
  while (W.length < ile && W.length < P.length) { const kol = W.filter(q => q.typ == 'kolokwium').length, mus = 3 - kol >= ile - W.length, gl = new Set(W.map(q => q.karta)), ma = new Set(W.flatMap(kart)), zl = W.filter(q => zle.has(q.karta)).length, mm = new Set(W.map(q => gdzie(q)?.m)), kl = W.map(q => gdzie(q)?.klucz);
    const koszt = q => { const g = gdzie(q), a = n.p[q.id]; return (uz.has(q.id) || a?.[4] == t.id ? 1000 + (a?.[0] == 1 ? 0 : 150) + Math.max(0, 100 - (Date.now() / 1000 - (a?.[5] || 0)) / 3600) : a ? 40 : 0) + ((q.trud || 1) < 2 ? 1500 : 0) + (gl.has(q.karta) ? 300 : kart(q).some(k => ma.has(k)) ? 45 : 0) + (mus && q.typ != 'kolokwium' ? 600 : 0) + (q.typ == 'wyjatek' ? 120 : 0) + (q.typ == 'kolokwium' ? kol >= 3 ? 45 : 0 : W.some(z => z.typ == q.typ) ? 25 : 0) + (q.swiat ? -90 : 0) /* napisane na koniec świata: mają pierwszeństwo */ + (g && mm.has(g.m) ? 20 : 0) + 7 * kl.filter(k => k == g?.klucz).length + (zle.has(q.karta) ? zl < 2 ? -25 : 40 : 0) + Math.random() * 12 };
    let b = null, bk = 1e9; for (const q of P) if (!W.includes(q)) { const k = koszt(q); if (k < bk) { bk = k; b = q } } W.push(b) }
  return mieszaj(W).sort((a, b) => (a.trud || 1) - (b.trud || 1)) }
export const tematOd = id => BAZA.po[id] ? tematKarty(BAZA.po[id])?.id || '' : '';
export { mieszaj, tematy, tematId, BAZA };
