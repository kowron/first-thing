// NAUKA – stan i dobór pytań (bez ekranu i bez świata). Zapis: brzuszek:gra:nauka = { s: numer włączenia gry, p: { id pytania: [stopień, etap, ile razy, włączenie, temat, kiedy] }, k: { temat: { n, ok, komplet } }, cz: [karty przeczytane od ostatniego pytania], m: ile przystanków z pytaniem }.
// Stopień: 0 nowe, 1 prawie, 2 umiem. Dobrze za pierwszym razem = umiem. Źle: wraca w tej samej rundzie, aż będzie dobrze (prawie, etap 1), potem w następnym odcinku (etap 2), potem przy następnym włączeniu gry (umiem).
import { czytaj, zapisz, odkryte } from './magazyn.js';
import { BAZA, dzis } from './dane.js';
import { tematKarty, tematy, tematId } from './tematy.js';
import PYT from '../tresc2/pytania.json';

const TYPY = { ocen: 1, kolokwium: 1, roznica: 1, wyjatek: 1, liczba: 1, kolejnosc: 1 };
/** czy pytanie ma pełny, zgodny zapis (sprawdza też narzedzia/na_pytania.mjs) */
export function dobre(q) { const n = q.odp?.length || 0, w = Array.isArray(q.ok) ? q.ok : null; if (!q.id || !q.karta || !q.p || !TYPY[q.typ] || n < 2) return false; if (q.typ == 'ocen') return w?.length == n && w.every(v => typeof v == 'boolean'); if (q.typ == 'roznica') return q.z?.length == 2 && w?.length == n && w.every(v => v === 0 || v === 1 || v === 2); if (q.typ == 'kolejnosc') return true; const m = n + (q.typ == 'kolokwium' ? q.ef?.length || 0 : 0); return Number.isInteger(q.ok) && q.ok >= 0 && q.ok < m }
let POS = null, dla = null; const po = () => { if (dla == BAZA.karty) return POS; dla = BAZA.karty; POS = { L: [], k: {}, id: {} }; for (const q of PYT) { const k = dzis(q.karta); if (!BAZA.po[k] || !dobre(q)) continue; const x = { ...q, karta: k }; POS.L.push(x); POS.id[q.id] = x; (POS.k[k] ||= []).push(x) } return POS };
export const pytania = () => po().L, pytanieId = id => po().id[id] || null, pytaniaKarty = id => po().k[id] || [];

const N = () => { const n = czytaj('nauka', {}); n.s ||= 0; n.p ||= {}; n.k ||= {}; n.cz ||= []; n.m ||= 0; return n }, pisz = n => zapisz('nauka', n);
export const nauka = N, zapiszNauke = () => pisz(N());
/** nowe włączenie gry */
export const wlaczenie = () => { const n = N(); n.s++; pisz(n); return n.s };
/** odpowiedź: pierwsza = pierwsza próba tego pytania w tej rundzie */
export function odpowiedz(id, dobrze, pierwsza, temat = '') { const n = N(), a = n.p[id]; let st = 2, et = 0; if (!dobrze || !pierwsza) { st = 1; et = 1 } else if (a?.[0] == 1 && a[3] == n.s) { st = 1; et = a[1] == 1 && temat && temat != a[4] ? 2 : a[1] /* w tym samym odcinku nic się nie zmienia, w następnym czeka już tylko na nowe włączenie gry */ } n.p[id] = [st, et, (a?.[2] || 0) + 1, n.s, temat, Math.floor(Date.now() / 1000)]; pisz(n) }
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

const los = L => L[Math.floor(Math.random() * L.length)], mieszaj = L => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
/** pytanie o kartę: najpierw jeszcze niezadane, potem te „prawie”, potem najdawniejsze. kol = 'kolokwium' albo '' (wszystko poza kolokwium, o ile jest coś innego); nie = typ, którego lepiej teraz nie dawać */
export function oKarte(id, { kol = '', nie = '', bez = [] } = {}) { const p = N().p; let L = pytaniaKarty(id).filter(q => !bez.includes(q.id)); const w = L.filter(q => (q.typ == 'kolokwium') == (kol == 'kolokwium')); if (w.length) L = w; if (!L.length) return null; const waga = q => { const a = p[q.id]; return (a ? a[0] == 1 ? 10 : 20 + (a[5] || 0) / 1e10 : 0) + (q.trud || 1) + (q.typ == nie ? 2.5 : 0) }; return mieszaj(L).sort((a, b) => waga(a) - waga(b))[0] }
/** pytania, których termin minął: z wcześniejszego odcinka (etap 1) i z wcześniejszego włączenia gry (etap 1 i 2) */
export function zalegle(temat, tylkoDawne = false) { const n = N(), r = []; for (const id in n.p) { const a = n.p[id]; if (a[0] != 1) continue; const q = pytanieId(id); if (!q || !odkryte()[q.karta]) continue; const dawne = a[3] < n.s; if (dawne || !tylkoDawne && a[1] == 1 && a[4] != temat) r.push(q) } return r.sort((a, b) => n.p[a.id][5] - n.p[b.id][5]) }
/** najwyżej ile pytań z podanych kart, po jednym na kartę; pierwsze „prawie”, potem niesprawdzane, potem reszta; na końcu ułożone od łatwiejszych */
export function zestaw(karty, ile, kol = '') { const s = k => [1, 0, 2][stanKarty(k)] ?? 1, L = mieszaj(karty.filter(k => pytaniaKarty(k).length)).sort((a, b) => s(a) - s(b)); const W = []; let nie = ''; for (const k of L) { if (W.length >= ile) break; const q = oKarte(k, { kol, nie }); if (q) { W.push(q); nie = q.typ } } if (kol) W.sort((a, b) => (b.typ == kol) - (a.typ == kol)); return W.sort((a, b) => (a.trud || 1) - (b.trud || 1)) }
/** jedno wcześniejsze pytanie: zaległe, a gdy nic nie zalega – z karty zebranej dawniej niż ostatnio czytane */
export function wczesniejsze(temat, bez) { const z = zalegle(temat).find(q => !bez.includes(q.karta)); if (z) return z; const o = odkryte(), L = Object.keys(o).filter(id => pytaniaKarty(id).length && !bez.includes(id)); if (!L.length) return null; const s0 = L.filter(id => !stanKarty(id)), k = los(s0.length ? s0 : L); return oKarte(k) }
export const tematOd = id => BAZA.po[id] ? tematKarty(BAZA.po[id])?.id || '' : '';
export { mieszaj, tematy, tematId, BAZA };
