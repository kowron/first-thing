// DRZEWKO NERWU i DRZEWKO NACZYŃ – rysunek z samych danych (tekst.js). Pień biegnie z lewej w prawo, gałęzie odchodzą w górę i w dół w kolejności z danych, a końce stoją w jednej kolumnie.
// Układ nigdy się nie krzyżuje: kto odchodzi pierwszy, dochodzi najdalej od pnia. Na każdy ekran układ liczy się osobno, tak żeby całość mieściła się w oknie.
// Autor poprawia tylko kolejność, stronę (^ v) i napisy.
import { schemat } from '../opis.js';
import { naWiersze } from '../kartka.js';
import { Nici } from '../nici.js';
import { Rury } from '../rury.js';
import { geometria, promien, rozmiar, pienP, promienP } from './naczynia.js';
import { czytaj } from './tekst.js';
import { przytnij, ileNaraz, odmien, napisZwinietej } from './rozwijanie.js';
import { Peczki, ulozTory, OSLONKA } from '../peczki.js';

const TYPY = ['tet', 'zyl', 'zat', 'chl'];   // rodzaje naczyń: tętnica, żyła, zatoka opony, naczynia chłonne
const TON = { r: 'ruch', p: 'przyw', w: 'wspol', s: 'czucie2', c: 'czucie' }, KULA = { r: 'ruch', c: 'czucie', s: 'czucie', p: 'pw', w: 'ws' }, og = (x, a, b) => Math.max(a, Math.min(b, x)), suma = (L, f) => L.reduce((a, q) => a + f(q), 0);
export const drzewko = o => zTekstu(o, { rodzina: 'drzewko', umie: ['przetnij'] });
/** naczynia; zyly: true – krew płynie od gałęzi do pnia */
export const naczynia = o => zTekstu(o, { rodzina: 'naczynia', umie: [], naczynie: o.zyly ? 'zyl' : 'tet' });
function zTekstu(o, dom) { const D = czytaj(o.drzewo), w = { ...dom, ...o }; return schemat({ ...dom, temat: [D.pnie[0].id], ...o, idy: D.idy, rysuj(R) { rysujDrzewo(R, w); o.dopisz?.(R); }, waski(R, pole) { rysujDrzewo(R, w, pole); } }); }

/** schemat narysowany ręcznie na kartce dostaje układ na wąski ekran z danych: ...waskieDrzewko(`…`) */
export const waskieDrzewko = (drzewo, o = {}) => ({ idy: czytaj(drzewo).idy, waski(R, pole) { rysujDrzewo(R, { ...o, drzewo }, pole); } });

/** szerokość napisu w jednostkach kartki */
export function miarka(R) { const M = new Map(); let e = null; return { m(t, kl) { if (!t) return 0; const k = kl + '|' + t; if (!M.has(k)) { e ||= R.el('text', { x: 0, y: -999 }, R.napisy); e.setAttribute('class', 'sch-t ' + kl.split(' ').map(x => 'sch-' + x).join(' ')); e.textContent = t; M.set(k, e.getComputedTextLength() || t.length * (/nap-m|nap-la/.test(kl) ? 6.4 : 7.3)); } return M.get(k); }, koniec() { e?.remove(); } }; }
/** „g. dłoniowa n. pośrodkowego” przy n. pośrodkowym → „g. dłoniowa”: nazwa pnia nie powtarza się przy każdej gałęzi */
const goly = t => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, ''), rdzen = s => s.slice(0, Math.max(3, s.length - 3));
export function skroc(n, q) { for (let p = q.nad; p; p = p.nad) { const S = goly(p.pelna || '').split(' ').filter(Boolean), W = n.split(' '), G = W.map(goly); if (!S.length) continue; for (let i = 1; i + S.length <= W.length; i++) if (S.every((s, k) => (s.length < 4 ? G[i + k] === s : G[i + k].slice(0, rdzen(s).length) === rdzen(s)))) { const w = [...W.slice(0, i - (i > 1 && /^(od|z|ze)$/.test(G[i - 1]) ? 1 : 0)), ...W.slice(i + S.length)]; return w.length > 1 ? w.join(' ') : n; } } return n; }
/** tyle nazw, ile się mieści, i ile jeszcze zostało (całość jest na karcie) */
export const kilka = (L, n) => { const N = L.map(x => x.split(' – ')[0]), W = []; for (const x of N) if ([...W, x].join(', ').length <= (W.length + 1 < N.length ? n - 9 : n)) W.push(x); else break; return !W.length ? (N.length > 1 ? null : N[0]) : W.length < N.length ? `${W.join(', ')} i ${N.length - W.length} inne` : W.join(', '); };

/** co jest czym: gałęzie, miejsca, zwoje, włókna, liczba nici, strony */
function model(R, o, pole) {
  const D = czytaj(o.drzewo), I = R.spec.dane?.struktury || {}, nacz = o.naczynie, W = [], sztywne = q => [...q.fl].some(y => /^[rpwsc]\d+$/.test(y));
  const opisz = (q, gl, odz) => {
    const [n = q.id, la, wl, ro = 'n', schowana, zap, rodzaj] = I[q.id] || [], f = q.fl;
    // rodzaj naczynia: uwaga w wierszu (idzie też na gałęzie), rejestr, a bez nich – domyślny schematu; krew i chłonka płyną od pnia albo ku niemu
    if (nacz) { q.jawny = TYPY.find(t => f.has(t)) || odz; q.typ = q.jawny || rodzaj || nacz; q.kier = q.typ === 'tet' ? 'od' : 'do'; } q.pelna = q.id ? n : ''; q.gleb = gl; q.napis = q.n || skroc(n, q); q.la = la || null; q.w = [...'rpwsc'].filter(k => (sztywne(q) ? [...f].some(x => x[0] === k && /^[rpwsc]\d+$/.test(x)) : (wl || '').includes(k)));
    q.ro = f.has('miejsce') ? 'm' : f.has('zwoj') && q.dz.length ? 'z' : f.has('galaz') ? 'n' : ro; q.ukryte = f.has('2') || (!f.has('1') && !!schowana && !(nacz && q.ro !== 'm')); /* nazwę naczynia widać od razu */ q.drobna = q.ukryte; /* na drzewku nerwu: gałąź, nie miejsce, ma nazwę zawsze – drobna idzie mniejszym pismem i pierwsza do pozycji „+ n dalsze” */ if (!nacz && q.ro !== 'm') q.ukryte = false; q.zap = zap || null; q.mies = (R.spec.dane?.miesnie || {})[q.id] || null; q.dz.forEach(x => opisz(x, gl + 1, q.jawny));
    // zwój bez gałęzi leży na pniu; to, co wpisano pod miejscem, należy do pnia
    for (const x of q.dz) if (x.ro === 'z' && !x.dz.length && q.id && q.ro !== 'z' && !x.cel && !['galaz', 'zwoj', 'gruczol'].some(f => x.fl.has(f))) { x.ro = 'm'; x.kula = 1; W.splice(W.indexOf(x), 1); } for (const x of q.dz.filter(x => x.ro === 'm')) if (x.dz.length) { q.dz.splice(q.dz.indexOf(x) + 1, 0, ...x.dz); x.dz.forEach(y => { y.nad = q; }); x.dz = []; } q.miejsca = q.dz.filter(x => x.ro === 'm'); q.gal = q.dz.filter(x => x.ro !== 'm'); if (q.ro !== 'm' && q.id) W.push(q);
  };
  const pewne = D.pnie.filter(q => q.dz.length || !(q.fl.has('miejsce') || (I[q.id] || [])[3] === 'm')); for (const q of D.pnie) if (!pewne.includes(q)) { pewne[0].dz.unshift(q); q.nad = pewne[0]; }
  const pien = pewne.length === 1 ? pewne[0] : { id: null, fl: new Set(), dz: pewne }, P = D.poczatki; opisz(pien, 0); const gal = W.slice(); for (const q of P) { q.nad = pewne[0]; opisz(q, 0); } if (P.length === 1 && P[0].miejsca.length) { pien.miejsca = [...P[0].miejsca, ...pien.miejsca]; pien.dz = [...P[0].miejsca, ...pien.dz]; P[0].miejsca.forEach(x => { x.nad = pien; }); P[0].miejsca = []; } W.splice(0, W.length, ...gal);
  // duży nerw: na ekranie zostaje to, co da się przeczytać (rozwijanie.js); W – od nowa, w tej samej kolejności
  let widok = null; if (!nacz) { widok = przytnij(pien, R.widok, ileNaraz(pole)); if (widok.duze) { const V = []; (function idz(q) { q.miejsca.forEach(x => V.push(x)); q.gal.forEach(idz); if (q.id) V.push(q); })(pien); W.splice(0, W.length, ...V.filter(q => q.ro !== 'm' && !q.zbior)); for (const q of V) if (q.zbior) W.push(q); } }
  const liscie = W.filter(q => !q.gal.length), ile = (q, k, x) => { const f = [...q.fl].find(y => y[0] === k && /^[rpwsc]\d+$/.test(y)); return f && !q.zwiniety ? +f.slice(1) : x; }; let baza = 2;
  const policz = () => suma(liscie, q => { q.nici = nacz ? [[nacz, q.ukryte ? 1 : 2]] : (q.w.length ? (q.drobna && !sztywne(q) && !q.zwiniety ? q.w.slice(0, 1) : q.w) : ['c']).map(k => [TON[k], q.zbior ? 1 : ile(q, k, q.zwiniety ? (q.w.length > 2 ? 1 : 2) : q.drobna || q.w.length > 1 ? Math.max(1, baza - 1) : baza)]); return q.ile = suma(q.nici, x => x[1]); }); let T = policz(); if (T < 9 && !nacz) { baza = 3; T = policz(); } else if (T > 30 && nacz) { baza = 1; T = policz(); }
  // strony: kto odchodzi pierwszy, idzie najdalej od pnia; bez uwag ^ v – tak, żeby po obu stronach było po równo
  const bok = q => (q.fl.has('^') ? -1 : q.fl.has('v') ? 1 : 0), strony = w => {
    const K = w.gal, n = K.length; w.waga = n ? 0 : w.ukryte || (!nacz && w.drobna && !w.zwiniety) ? 1 : 2; if (!n) return; K.forEach(strony); w.ile = suma(K, k => k.ile); const z = K[n - 1], sr = !w.id ? null : K.find(k => k.fl.has('pien')) || (n === 1 || (n > 2 && !bok(z) && !z.zbior && (z.gal.length || n % 2)) ? z : null), G = [], P2 = []; let g = 0, d = 0;
    if (!w.id) G.push(...K); else for (const k of K) if (k !== sr) { k.b = bok(k) || (g <= d ? -1 : 1); if (k.b < 0) { G.push(k); g += k.waga; } else { P2.unshift(k); d += k.waga; } } if (sr) sr.b = 0; Object.assign(w, { sr, G, P: P2, bloki: [...G, ...(sr ? [sr] : []), ...P2], waga: suma(K, k => k.waga) });
  }; strony(pien); return { D, W, P, pien, liscie, T, nacz, widok };
}

/** nazwa w kolumnie; w ciasnym układzie (telefon) długa łamie się nawet na trzy wiersze */
const lamNazwe = (t, n, cias) => { const w = naWiersze(t, n); return !cias || t.includes('|') || Math.max(...w.map(x => x.length)) <= n + 3 ? w : t.split(' ').reduce((L, s) => { const i = L.length - 1; if (i >= 0 && (L[i] + ' ' + s).length <= n + 2) L[i] += ' ' + s; else L.push(s); return L; }, []); };
/** wszystkie położenia; pole { w, h, tel } – px, w których całość ma się zmieścić (ekran w pionie, telefon) */
function uklad(M, o, mi, pole) {
  const { W, P, pien, liscie, T, nacz } = M, waski = !!pole, zn = (waski ? (pole.pion ? 18 : pole.tel ? 23 : 30) : 32) - (M.wezej || 0), cias = M.ciasno ? 1 : 0, MAKS = nacz ? 1e9 : waski ? (pole.tel ? 8 - 2 * cias : 10) : 10, Tn = Math.min(T, MAKS), szer = nacz ? og((waski ? 44 : 58) / T, 1.4, 3.4) : waski ? og((pole.tel ? 74 - 22 * cias : 110) / Tn, 2, 4.1) : og(150 / Tn, 2.6, 4.1), skok = szer + (nacz ? 0 : szer * .06), wielu = P.length > 1 || (P.length === 1 && !pien.id);
  // naczynie, od którego odchodzi pień: na wąskim ekranie biegnie z góry, żeby jego nazwa miała wolne miejsce nad rysunkiem i stała przy nim
  const zPionu = nacz && waski && P.length === 1 && !wielu, srodek = true;     // nazwa rozwidlenia, która nie mieści się na odcinku, stoi tuż za nim, we własnym wierszu
  let U; for (const gest of [0, 1, 2]) {
    // ——— treść wierszy i ich wysokość ———
    for (const q of liscie) { const cel = q.fl.has('nerw') ? null : q.cel, t = (!nacz && cel) || q.napis, male = q.ukryte || (!nacz && q.drobna && !q.zwiniety); q.t1 = lamNazwe(t, male ? zn + 6 - 4 * cias : zn, cias); const auto = () => (q.zap && kilka(q.zap, zn + 8)) || (q.mies && kilka(q.mies, zn + 8));
      // przy nerwie duży jest cel (mięsień, skóra), a nerw pod nim; przy naczyniu – nazwa naczynia, a cel („> dokąd”, wpisany przez autora, więc nie ginie w ścisku) mniejszym pismem pod nią
      const d = q.ukryte ? null : nacz && cel ? (cel === q.napis ? null : cel) : gest > 1 ? null : cel ? (cel === q.napis ? null : q.napis) : male ? null : auto(); q.t2 = !d ? null : cias && d.length > 19 ? naWiersze(d, 19) : d.length <= zn + 10 ? d : nacz && cel ? naWiersze(d, zn + 8) : null; q.t3 = !male && !gest && !q.t2 && q.la && q.la.length <= zn + 8 && !(pole?.tel && liscie.length > 9) ? q.la : null; q.kl = male ? 'nap-m ciemny' : 'nap'; q.tresc = q.t1.length * (male ? 15 : 16) + (q.t2 ? 15 * [].concat(q.t2).length : q.t3 ? 15 : 0);
      // zwinięta gałąź i pozycja zbiorcza: pod nazwą plakietka „+ n …”
      q.plakietka = q.zbior ? q.napis : q.zwiniety ? napisZwinietej(q.zwiniety) : null; if (q.plakietka) { if (q.zbior) q.t1 = []; q.t2 = q.t3 = null; q.tresc = q.t1.length * 16 + 23; } }
    const L = [], zbierz = w => { if (!w.gal.length) { L.push(w); return; }
      // nazwa pnia, która nie mieści się przy nim, dostaje własny wiersz: u nerwów nad gałęziami (w kolumnie nazw), u naczyń na wysokości pnia – stoi w jego rozwidleniu
      if (w.glowka) { const linie = M.lamKol ? naWiersze(w.napis, 22 - 5 * cias) : [w.napis]; w.wiersz = { gl: w, linie, tresc: (!nacz && w !== pien && M.widok?.duze ? 46 : 21) + 15 * (linie.length - 1) }; }   /* rozwinięta gałąź: pod nazwą w kolumnie stoi jeszcze „zwiń” */ if (w.glowka && !srodek) L.push(w.wiersz); if (w.glowka && srodek) { w.G.forEach(zbierz); L.push(w.wiersz); if (w.sr) zbierz(w.sr); w.P.forEach(zbierz); } else w.bloki.forEach(zbierz); }; zbierz(pien);
    // kilka wierszy „<” przy jednym pniu: jego wiersze muszą dać w pionie tyle miejsca, ile te naczynia z nazwami
    for (const q of L) q.nad0 = q.pod0 = 0; if (nacz && wielu) for (const w of pien.id ? [pien] : pien.gal) { const G = P.filter((_, i) => pienP(M, i) === w); if (G.length < 2) continue; const moje = [], licz = z => (z.gal.length ? z.bloki.forEach(licz) : moje.push(z)); licz(w); const chce = suma(G, q => 16 * naWiersze(q.napis, 17).length + (waski ? 30 : 46)), ma = suma(moje, q => q.tresc + 24); if (chce > ma) moje[0].nad0 = moje.at(-1).pod0 = (chce - ma) / 2; }
    const n = L.length, tr = suma(L, q => q.tresc + q.nad0 + q.pod0), brzeg = waski ? 14 : 48;
    // ——— skala: px na jednostkę (wąski ekran) albo wielkość kartki ———
    const maly = !waski && tr + n * 14 < 330; let k = 1, pw = maly ? 1120 : 1280, ph = maly ? 700 : 800, gora = waski ? (zPionu ? 46 : 12) : 112, odst; /* małe drzewko na telefonie (z luźnymi odstępami zajmowało mniej niż pół ekranu): większe litery i wiersze rozsunięte na wysokość, zamiast wąskiego paska pośrodku */ const luzne = !!pole?.tel && (!!pole.pion || tr + n * 34 + gora + brzeg < pole.h * .6); if (waski) { k = og(pole.h / (tr + n * 20 + gora + brzeg), pole.tel ? .822 : .8, luzne ? 1.15 : pole.tel ? .96 : 1.2); ph = pole.h / k; pw = pole.w / k; } odst = (ph - gora - brzeg - tr) / n; if (odst < 5 && gest < 2) continue; if (odst < 4) { ph += (4 - odst) * n; odst = 4; } const g = Math.min(odst, luzne ? og((pole.h * .66 - tr) / n, 60, 170) : waski ? 34 : 30), wolne = ph - gora - brzeg - tr - n * g; let y = gora + wolne / 2; for (const q of L) { q.y = y + q.nad0 + (q.tresc + g) / 2; y += q.tresc + g + q.nad0 + q.pod0; }
    // grubość naczyń: tyle, żeby między wierszami został oddech
    const R1 = nacz ? og(.088 * (L.length > 1 ? (L.at(-1).y - L[0].y) / (L.length - 1) : 60), waski ? 2.5 : 2.8, waski ? 3.9 : 4.4) : 0;
    const yPnia = w => { if (!w.gal.length) return w.y; w.gal.forEach(yPnia); if (!w.id) return w.y = w.gal[0].y; if (w.sr) return w.y = w.sr.y; if (srodek && w.glowka) return w.y = w.wiersz.y; const ost = q => { while (q.gal.length) q = q.bloki.at(-1); return q.y; }, pie = q => { while (q.gal.length) q = q.bloki[0]; return q.y; }, a = w.G.length ? ost(w.G.at(-1)) : null, b = w.P.length ? pie(w.P[0]) : null; return w.y = a != null && b != null ? (a + b) / 2 : a != null ? a + 34 : b - 34; }; yPnia(pien);
    // ——— w poziomie: napis pnia, potem miejsca i odejścia po kolei; s – ile luzu ———
    const szK = pole?.pion ? 46 : 8 + Math.max(...liscie.map(q => Math.max(...q.t1.map(t => mi.m(t, q.kl)), ...[].concat(q.t2 || []).map(t => mi.m(t, 'nap-m')), mi.m(q.t3, 'nap-la'))), ...L.filter(q => q.linie).map(q => Math.max(...q.linie.map(t => mi.m(t, 'nap'))) - 22), ...liscie.filter(q => q.plakietka).map(q => mi.m(q.plakietka, 'nap-m') + 14)), prawy = waski ? 12 - 2 * cias : 40, rurka = P.length === 1 && !wielu && !'jzsk'.includes(P[0].ro), X0 = pole?.pion ? 74 : waski ? (wielu ? (nacz ? og(Math.max(...P.flatMap(q => naWiersze(q.napis, 17).map(t => mi.m(t, 'nap-m ciemny')))) + 40 - 16 * cias, 108 - 16 * cias, 190) : 108 - 23 * cias) : P.length ? (rurka ? 30 : 42) : 14) : wielu ? 218 : rurka ? 78 : P.length ? 122 : 48; let KON = waski ? pw - prawy - szK - 28 + 4 * cias : og(pw - prawy - szK - 32, pw * .6, pw * .79);
    const luk = (dy, s) => (waski ? og(.34 * Math.abs(dy), 34, 110) * (.7 + .3 * Math.min(1, s)) : og(.5 * Math.abs(dy), 58, 215) * (.62 + .38 * Math.min(1, s))), pol = q => Math.max(...naWiersze(q.napis, 18).map(t => mi.m(t, 'nap-m ciemny'))) / 2, m1 = waski ? .5 : 1, R0 = pole?.tel ? 13 - 4 * cias : 20;
    const rozstaw = (w, x, s) => {
      w.x = x; if (!w.id) return Math.max(...w.gal.map(q => rozstaw(q, nacz && wielu && !P.some((_, i) => pienP(M, i) === q) ? (waski ? 14 : 100) : x, s)));   /* pień bez „<” nie potrzebuje miejsca po lewej */ if (!w.gal.length) { let z = x + 16 * m1; for (const q of w.miejsca) { const h = (waski ? 6 : pol(q)) + 8; q.x = z + h; q.str = w.b < 0 ? -1 : 1; z = q.x + h; } return z; }
      if (waski) {
        let p = x + (w.ro === 'z' ? 14 : nacz && !w.nad ? 18 : 2); for (const q of w.miejsca.filter(q => w.dz.indexOf(q) < w.dz.indexOf(w.gal[0]) || w.gal.length === 1)) { q.x = p + 9 - 2 * cias; q.str = 1; p = q.x + (q.kula ? 22 - 4 * cias : 9 - 2 * cias); } const tor = { [-1]: p, 1: p }, L = []; let maks = 0; const reszta = w.miejsca.filter(q => q.x == null || q.przebieg !== s);
        for (const q of w.gal) if (q.b) { const th = nacz ? 2 * promien(q.typ, rozmiar(q), R1) : Math.min(MAKS, q.ile) * skok + 2 * OSLONKA, r = og(.5 * Math.abs(q.y - w.y), 3, R0), xl = tor[q.b] + r + th / 2 + 3 * s; q.xd = xl - r; q.tor = Math.abs(q.y - w.y) > 2 * r + 4 ? xl : null; q.r = r; tor[q.b] = xl + th / 2 + 3 - r; L.push(q); maks = Math.max(maks, rozstaw(q, xl + r + 3, s)); }
        for (const q of w.miejsca) if (!(q.x >= x)) { q.x = Math.max(tor[-1], tor[1]) + 4; q.str = 1; } if (w.sr) { w.sr.xd = Math.max(p, tor[-1] + 4, tor[1] + 4); w.sr.tor = null; maks = Math.max(maks, rozstaw(w.sr, w.sr.xd + 8, s)); } void L; void reszta; return Math.max(maks, tor[-1] + R0, tor[1] + R0);
      }
      let p = x + (w.ro === 'z' ? 18 : 0) + (w.glowka || waski ? 8 : mi.m(w.napis, 'nap') + 20 + 14 * s), maks = 0; const ost = { [-1]: -1e9, 1: -1e9 }, zaj = { [-1]: p - 6, 1: x };
      for (const q of w.dz) if (q.ro === 'm') { const h = waski ? 8 : pol(q) + 8, g1 = Math.max(ost[-1] + h + 40, zaj[-1] + h), d1 = Math.max(ost[1] + h + 40, zaj[1] + h), str = d1 <= Math.max(g1, p) + 6 ? 1 : -1; q.x = Math.max(p + 20 * s * m1, waski ? 0 : str > 0 ? d1 : g1); q.str = str; if (!waski) zaj[str] = q.x + h + 6; p = q.x + (q.kula ? 30 + 16 * m1 : 16); } else { const b = q.b; q.xd = b ? Math.max(p + 34 * s * m1, zaj[b] - 12) : p + 24 * s * m1; if (b) ost[b] = q.xd; p = q.xd; const dalej = b || Math.abs(q.y - w.y) > 6 ? q.xd + luk(q.y - w.y, s) : q.xd + 12; maks = Math.max(maks, rozstaw(q, dalej, s)); }
      return Math.max(maks, p);
    };
    const kon = waski ? 14 : 30; let a = waski ? .1 : .3, b = 2.6; if (rozstaw(pien, X0, a) > KON - kon) { const s0 = waski ? .1 : .45, brak = rozstaw(pien, X0, s0) - (KON - kon); if (brak > 0) { pw += brak; KON += brak; if (waski) ph = Math.max(ph, pw * pole.h / pole.w); } a = s0; } for (let i = 0; i < 22; i++) { const s = (a + b) / 2; if (rozstaw(pien, X0, s) <= KON - kon) a = s; else b = s; } rozstaw(pien, X0, a);
    U = { pion: !!pole?.pion, pw, ph, KON, X0, L, waski, wielu, rurka, szer, skok, pol, gest, R1, MAKS, szczyt: zPionu ? L[0].y - L[0].tresc / 2 - 24 : null }; break;
  }
  // ——— odcinki i nici ———
  const LEWA = waski ? 26 : 100; if (P[0]) P[0].y = pien.y;
  /** kilka początków stoi jeden pod drugim po lewej; gr – ile miejsca zajmuje to, co z każdego wychodzi */
  const ustawPoczatki = (gr, przy = () => pien) => { const kr = waski ? 11 : 18; for (const w of new Set(P.map((_, i) => przy(i)))) { const G = P.map((_, i) => i).filter(i => przy(i) === w), od = G.map(i => Math.max(kr, gr[i] / 2) + (waski ? 14 : 24) + naWiersze(P[i].napis, 17).length * 16); let py = og(w.y - suma(G.map((i, j) => (j ? Math.max(kr, gr[i] / 2) + od[j - 1] : 0)), x => x) / 2, waski ? 30 : 112 + od[0] - 24, 1e4); G.forEach((i, j) => { if (j) py += od[j - 1] + Math.max(kr, gr[i] / 2); P[i].y = py; P[i].gr = gr[i] / 2; }); } };
  if (nacz) { if (wielu) ustawPoczatki(P.map((_, i) => 2 * promienP(M, i, U.R1)), i => pienP(M, i)); U.rury = geometria(M, { ...U, LEWA }); return U; }
  const O = {}, N = [], { KON } = U, kol = []; const wKol = w => (w.gal.length ? w.bloki.forEach(wKol) : w.nici.forEach(([, n], j) => { for (let i = 0; i < n; i++) kol.push(`${w.id}~${j}${i}`); })); wKol(pien);
  const prowadz = (w, trasa) => {
    if (!w.id) { w.gal.forEach(q => prowadz(q, trasa)); return; } if (!w.gal.length) { w.odc = [[w.id, w.x, KON, w.y]]; O[w.id] = { os: [[w.x, w.y], [KON, w.y]], kol, cel: w.id, os3d: w.id, sila: .45 }; w.nici.forEach(([ton, n], j) => { for (let i = 0; i < n; i++) N.push({ id: `${w.id}~${j}${i}`, skr: w.id, cel: w.id, ton, war: 1, droga: [...trasa, w.id] }); }); return; }
    let { x, y } = w, tr = trasa, reszta = w.ile; w.odc = []; (waski ? w.gal.slice().sort((a, b) => (a === w.sr) - (b === w.sr) || a.xd - b.xd) : w.gal).forEach((q, i) => { const id = `${w.id}:${i}`, xb = Math.max(x + 6, q.xd); O[id] = { os: [[x, y], [xb, y]], kol, cel: w.id, os3d: w.id, sila: .45 }; w.odc.push([id, x, xb, y]); tr = [...tr, id]; let dalej = tr; if (q.tor) { const ip = `${q.id}|`, kr = Math.sign(q.y - w.y); O[ip] = { os: [[q.tor, w.y + kr * q.r], [q.tor, q.y - kr * q.r]], kol, cel: q.id, os3d: q.id, sila: .5 }; dalej = [...tr, ip]; } prowadz(q, dalej); const przed = Math.min(MAKS, reszta); reszta -= q.ile; y += -q.b * (przed - Math.min(MAKS, reszta)) * skok / 2; x = q.xd + 8; });      // pęczek chudnie dopiero, gdy zostaje mniej nici niż miejsc
  }; prowadz(pien, []);
  // kilka początków: nici rozdzielają się między nie według rodzaju włókien
  if (wielu) { P.forEach((q, i) => { O['pocz' + i] = { os: [[LEWA, 0], [LEWA + (waski ? 18 : 34) + (q.miejsca.length ? (waski ? 14 : 30) : 0), 0]], kol, cel: q.id, os3d: q.id, nerw: !('jzsk'.includes(q.ro) || !q.ro) }; }); /* nerw dołączający z boku ma osłonkę, jądro i zwój – nie */ const razem = N.slice().sort((a, b) => kol.indexOf(a.id) - kol.indexOf(b.id)); /* kilka pni obok siebie: początek zasila tylko pień, pod którym stoi w tekście */ const czyj = new Map(); (pien.id ? [pien] : pien.gal).forEach(w => (function idz(q) { czyj.set(q.id, w); q.gal.forEach(idz); })(w)); razem.forEach(n => { const k = Object.keys(TON).find(q => TON[q] === n.ton), tu = czyj.get(n.cel), swoje = P.map((q, j) => [q, j]).filter(([, j]) => pienP(M, j) === tu), pas = swoje.filter(([q]) => !q.w.length || q.w.includes(k)), L = pas.length ? pas : swoje, tej = razem.filter(z => z.ton === n.ton && czyj.get(z.cel) === tu); if (!L.length) return; n.droga.unshift('pocz' + L[Math.min(L.length - 1, Math.floor(tej.indexOf(n) / tej.length * L.length))][1]); });
    const gr = P.map((_, i) => Math.min(MAKS, N.filter(n => n.droga[0] === 'pocz' + i).length) * skok); ustawPoczatki(gr, pien.id ? undefined : i => pienP(M, i)); P.forEach((q, i) => { const id = 'pocz' + i; if (gr[i]) for (const p of O[id].os) p[1] = q.y; else delete O[id]; }); }
  // miejsca w pęczkach: tyle, ile nici, ale w pniu najwyżej MAKS, na końcu gałęzi 6
  const nrKol = new Map(kol.map((id, i) => [id, i])), konce = new Set(liscie.map(q => q.id)), N0 = N.slice().sort((a, b) => nrKol.get(a.id) - nrKol.get(b.id));
  ulozTory(O, N0, id => (konce.has(id) ? Math.min(6, MAKS) : MAKS), skok); for (const id in O) if (id.startsWith('rozwin:')) delete O[id].os3d;
  U.nici = { szer, przerwa: skok - szer, krok: 5, odcinki: O, nici: N }; void W; return U;
}

/** rozmijanie napisów: z kilku miejsc wygrywa to, w którym napis nie leży na niciach, na innym napisie ani poza kartką */
/** włókna za zwojem (znak „~” przy odcinku) są kreskowane od początku tego odcinka aż do końca – linia ciągła przed zwojem, przerywana za zwojem */
function kreskuj(S, M) {
  const za = new Set(), kule = []; (function idz(q) { if (q.id && q.fl.has('~')) za.add(q.id); if (q.ro === 'z' && q.x != null) kule.push([q.x + 4, q.y, q.fl.has('~'), q.id]); for (const x of q.miejsca) { if (x.kula || x.fl.has('~')) kule.push([x.x, q.y, x.fl.has('~'), q.id]); idz(x); } q.gal.forEach(idz); })(M.pien);
  if (!za.size && !kule.some(k => k[2])) return S;
  for (const n of S.o.nici) {
    const k = n.droga.find(id => za.has(id.split(':')[0])), start = k && n.znacz[k] ? n.S[n.znacz[k][0]] || 0 : null; let kulka = null;
    // ostatnia kulka zwoju przed odcinkiem ze znakiem (albo kulka ze znakiem) – od niej zaczynają się kreski
    for (const [x, y, wlasna, kto] of kule) { if (!n.droga.some(d => d.split(':')[0] === kto)) continue; let j = -1, d = 24; n.P.forEach((p, i) => { const e = Math.hypot(p[0] - x, p[1] - y); if (e < d) { d = e; j = i; } }); if (j < 0) continue; if (start != null ? n.S[j] < start + 1 : wlasna) kulka = Math.max(kulka ?? 0, n.S[j]); }
    const od = kulka ?? start;
    if (od == null) continue; const D = [od.toFixed(1), 4]; for (let x = od + 4; x < n.dl + 30; x += 13) D.push(9, 4); for (const e of n.E) for (const p of e.children) { p.style.strokeDasharray = D.join(' '); p.style.strokeLinecap = 'butt'; }
  }
  return S;
}

function ustawNapisy(M, U, mi) {
  const { W, P, nacz } = M, kopia = O => Object.fromEntries(Object.entries(O).map(([k, q]) => [k, { ...q }])), S = nacz ? new Rury({ odcinki: kopia(U.rury.odcinki) }) : new Nici({ ...U.nici, nici: U.nici.nici.map(n => ({ ...n })), odcinki: kopia(U.nici.odcinki) }), PKT = nacz ? S.punkty : S.o.nici.flatMap(n => n.P.filter((_, i) => i % 2 === 0)), ZAJ = [], brak = []; U.gr = id => (S.o.odcinki[id]?.szer || 0) / 2 + (nacz ? 0 : OSLONKA);
  const zw = w => (M.widok?.duze && w !== M.pien ? mi.m('zwiń', 'nap-m') + 22 : 0);     // obok nazwy rozwiniętej gałęzi stoi plakietka „zwiń”
  const tlok = b => Math.min(40, suma(PKT, p => (p[0] > b[0] && p[0] < b[2] && p[1] > b[1] - 3 && p[1] < b[3] + 3 ? 1 : 0))) + suma(ZAJ, c => (b[0] < c[2] + 3 && b[2] > c[0] - 3 && b[1] < c[3] + 2 && b[3] > c[1] - 2 ? 60 : 0)) + (b[0] < 4 || b[2] > U.pw - 4 || b[3] > U.ph - 4 || b[1] < (U.waski ? 2 : 86) ? 200 : 0), wybierz = (K, zapisz = true) => { let naj = null; for (const [box, kara, dane] of K) { const c = tlok(box); if (!naj || c * 10 + kara < naj.c) naj = { c: c * 10 + kara, zle: c, box, ...dane }; if (!c) break; } if (zapisz && naj.zle < 60) ZAJ.push(naj.box); return naj; };
  for (const q of U.L) if (!q.gl?.napis) ZAJ.push([U.KON - 6, q.y - q.tresc / 2 - (nacz ? 4 : 0), U.pw, q.y + q.tresc / 2 + (nacz ? 3 : 0)]);     // u naczyń z zapasem na wysokie i niskie litery     // wiersz z nazwą pnia naczynia nie ma nazwy w kolumnie
  P.forEach((q, i) => { if (U.szczyt != null) { const sz = mi.m(q.napis, 'nap-m ciemny'); q.et = { x: 6, y: U.szczyt + 12, L: [q.napis], kot: 'start', kula: false, id: 'pocz0', zle: 0 }; ZAJ.push([6, U.szczyt, 6 + sz, U.szczyt + 15]); return; } const id = S.o.odcinki['pocz' + i] ? 'pocz' + i : M.pien.id ? M.pien.odc[0][0] : null, kula = 'jzsk'.includes(q.ro) || !q.ro, obok = kula || U.wielu, /* przy kilku początkach nazwa stoi przy swoim */ r = U.waski ? (U.wielu ? 10 : 13) : U.wielu ? 18 : 26, L = naWiersze(q.napis, 17), sz = Math.max(...L.map(t => mi.m(t, 'nap-m ciemny'))), x = U.waski ? (kula ? 20 : 34) : U.wielu ? 94 : 88, gr = q.gr ?? (id ? U.gr(id) : 0), K = [], hy = L.length * 15; for (const [xs, kara] of nacz && U.waski && U.wielu ? [[8 + sz / 2, 0]] : [[Math.max(kula ? x : 30 + sz / 2, 8 + sz / 2), 0], [8 + sz / 2, 1]]) for (const s of kula ? [1, -1] : [-1, 1]) for (const d of [0, 10, 22]) { const y0 = obok ? (s > 0 ? q.y + Math.max(nacz ? 0 : r, gr) + 7 + d : q.y - Math.max(nacz ? 0 : r, gr) - 9 - hy - d) : s < 0 ? q.y - (U.waski ? 66 : 136) - hy - d : q.y + (U.waski ? 56 : 120) + d; K.push([[xs - sz / 2, y0, xs + sz / 2, y0 + hy], kara + d * .1 + (s === 1 ? 0 : 2), { x: xs, y: y0 + 12 }]); } q.et = { ...wybierz(K), L, kula, r, x0: x, id }; });
  P.forEach((q, i) => { const id = 'pocz' + i, o = S.o.odcinki[id]; if (!o) return; q.miejsca.forEach((m, k) => { const t = (k + 1) / (q.miejsca.length + .35), x = o.os[0][0] + (o.os[1][0] - o.os[0][0]) * t, gr = U.gr(id), L = naWiersze(m.napis, 14), h = Math.max(...L.map(z => mi.m(z, 'nap-m ciemny'))) / 2, hy = L.length * 15, K = [];
    for (const str of [-1, 1]) for (const d of [0, 12, 26]) for (const dx of [0, 24, -24, 46]) { const y0 = str > 0 ? q.y + gr + 8 + d : q.y - gr - 8 - hy - d; K.push([[x + dx - h, y0, x + dx + h, y0 + hy], d * .2 + Math.abs(dx) * .2, { x: x + dx, y: y0 + 12 }]); } m.et = { ...wybierz(K), L, t, id }; }); });
  const potem = [], miejsca = w => {
    for (const q of w.miejsca) { const o1 = w.odc.find(z => q.x <= z[2]) || w.odc.at(-1), [id, xa, xb, yy] = o1, gr = U.gr(id) || 8, L = naWiersze(q.napis, U.pion ? 12 : 18); let h = U.pol(q), hy = L.length * 15, et = null; const szukaj = (L, h, hy, kara, DY = [0, 14], DX = [0, 14, -14, 30, -30, 48, -48, 70]) => { const K = []; for (const str of [q.str, -q.str]) for (const dx of DX) for (const d of DY) { const y0 = str > 0 ? yy + gr + 14 + d : yy - gr - 12 - hy - d; K.push([[q.x + dx - h, y0, q.x + dx + h, y0 + hy], kara + Math.abs(dx) * .2 + d * .3 + (str === q.str ? 0 : 3), { x: q.x + dx, y: y0 + 12 }]); } return { ...wybierz(K, false), L }; };
      et = szukaj(L, h, hy, 0); if (et.zle && !nacz) { const L2 = naWiersze(q.napis, 8), e2 = szukaj(L2, Math.max(...L2.map(t => mi.m(t, 'nap-m'))) / 2, L2.length * 15, 3); if (e2.zle < et.zle) et = e2;
        if (et.zle) { const e3 = szukaj(L2, Math.max(...L2.map(t => mi.m(t, 'nap-m'))) / 2 + 6, L2.length * 15 + 6, 9, [28, 44, 66, 90], [0, 20, -20, 40, -40, 70]); if (!e3.zle) et = e3; } }     // nazwa otworu nie mieści się obok: łamie się węziej i może stanąć trochę dalej
      if (et.zle < 60) ZAJ.push(et.box); q.et = { ...et, id, t: (q.x - xa) / Math.max(1, xb - xa), gr, yy }; if (q.et.zle) q.ukryte = true; }
  };
  for (const w of W) {
    // nazwa w rozwidleniu: na prawo od ostatniego odejścia gałęzi (na wąskim ekranie – za pionowymi torami)
    if (w.gal.length && w.glowka) { const gr = U.gr(w.odc[0][0]), xk = w.sr ? w.x - 5 : Math.max(...w.odc.map(z => z[2]), ...w.gal.map(q => q.tor ?? q.xd)), K = [];
      for (const [L, kara] of [[[w.napis], 0], [naWiersze(w.napis, 12), 3]]) { if (kara && L.length < 2) continue; const s = Math.max(...L.map(t => mi.m(t, 'nap'))) + (nacz ? 0 : zw(w)), h = 15 * L.length;
        for (const [y0, kp] of w.sr ? [[w.y - gr - h - 3, 0], [w.y + gr + 3, .5], ...(nacz ? [[w.wiersz.y - h / 2, 3]] : [[w.y - gr - h - 19, 2], [w.y + gr + 19, 2.5]])] : [[w.y - h / 2, 0]]) for (const dx of (w.sr && !nacz ? [9, 16, 26, 40, 58, 80, -30, -60, -100] : [9, 16, 26, 40, 58, 80, 110])) for (const dy of [0, -6, 6]) { const x = Math.max(4, Math.min(xk + dx, U.KON - 8 - s)); K.push([[x, y0 + dy, x + s, y0 + dy + h], kara + kp + dx * .1 + Math.abs(dy) * .3 + (xk + dx - x) * .1, { x, y: y0 + dy + 12, L, s }]); } }
      w.et = wybierz(K, false); if (w.et.zle > (nacz ? 0 : 1)) { w.et = null; ZAJ.push([U.KON, w.wiersz.y - (w.wiersz.tresc > 21 ? 21 : 8), U.KON + 10 + mi.m(w.napis, 'nap'), w.wiersz.y + (w.wiersz.tresc > 21 ? 24 : 8)]); } else ZAJ.push(w.et.box); }     // nie mieści się przy pniu: nazwa idzie do kolumny, z cienkim odnośnikiem
    if (w.gal.length && !w.glowka && !(U.waski && w === M.pien)) { const [id, , , yy] = w.odc[0], s = mi.m(w.napis, 'nap') + (nacz ? 0 : zw(w)), x0 = w.x + (w.ro === 'z' ? 26 : 10) + s / 2, gr = U.gr(id), K = []; for (const b of [-1, 1]) for (const dx of [0, 12, -10, 26, 44, 66]) { const y0 = b < 0 ? yy - gr - 21 : yy + gr + 7; K.push([[x0 + dx - s / 2, y0, x0 + dx + s / 2, y0 + 15], dx * .2 + (b > 0 ? 4 : 0), { x: x0 + dx, y: y0 + 12 }]); } w.et = wybierz(K); if (w.et.zle && w !== M.pien) brak.push(w); }
    if (nacz) miejsca(w); else potem.push(w);     // na drzewku nerwu nazwy otworów idą po wszystkich nazwach gałęzi i plakietkach
  }
  potem.forEach(miejsca);
  return brak;
}

/** nerw bez rozgałęzień na telefonie: poziomy łańcuch był wąskim paskiem na pustym ekranie – idzie z góry na dół */
const lancuch = (R, o, pole) => !!pole?.tel && pole.h > pole.w * 1.25 && !o.naczynie && (M => M.liscie.length === 1 && M.P.length <= 1 && !M.widok?.duze)(model(R, o, pole));
/** zamiana osi gotowego rysunku (x ↔ y): nici, pierścienie i znaki obracają się razem, a napisy stoją prosto – po bokach pnia, nad początkiem i pod końcem */
function naPion(R, os, X0, KON) {
  const T = 'matrix(0 1 1 0 0 0)', [, , pw, ph] = R.pole, B = new Map();
  for (const e of R.svg.querySelectorAll('text')) { let b = e.getBBox(); const t = e.textContent;
    if (!e.children.length && b.width > os - 36 && t.includes(' ') && b.x + b.width / 2 > X0 - 8 && b.x + b.width / 2 < KON + 6) { e.textContent = ''; naWiersze(t, Math.ceil(t.length / 2) + 1).forEach((w, i) => { R.el('tspan', { x: e.getAttribute('x'), ...(i ? { dy: 15 } : {}) }, e).textContent = w; }); b = e.getBBox(); }   /* długa nazwa z boku pnia łamie się, zamiast na nim leżeć */
    const x = e.getAttribute('x'), k = e.parentNode; if (!b.width) continue; let M = B.get(k); if (!M) B.set(k, M = []); let q = M.find(z => Math.abs(z.x - +x) < 2); if (!q) M.push(q = { x: +x, T: [] }); q.T.push([e, b]); }
  const L = [...B.values()].flat().map(q => { const y0 = Math.min(...q.T.map(([, b]) => b.y)), y1 = Math.max(...q.T.map(([, b]) => b.y + b.height)), x0 = Math.min(...q.T.map(([, b]) => b.x)), x1 = Math.max(...q.T.map(([, b]) => b.x + b.width)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, gdzie = cx > KON + 6 ? 'pod' : cx < X0 - 8 ? 'nad' : cy < os ? 'lewo' : 'prawo'; return { ...q, y0, h: y1 - y0, w: x1 - x0, cx, gdzie }; });
  const dol = {}; for (const q of L.sort((a, b) => a.cx - b.cx)) { const bok = q.gdzie === 'lewo' || q.gdzie === 'prawo';
    const kot = bok ? (q.gdzie === 'lewo' ? 'end' : 'start') : 'middle'; let X = q.gdzie === 'lewo' ? os - 30 : q.gdzie === 'prawo' ? os + 30 : os, Y = q.gdzie === 'pod' ? KON + 48 : q.gdzie === 'nad' ? Math.max(6, X0 - 30 - q.h) : Math.max(q.cx - q.h / 2, 4);
    if (bok) X = q.gdzie === 'lewo' ? Math.max(X, q.w + 4) : Math.min(X, ph - q.w - 4); Y = Math.max(Y, dol[q.gdzie] ?? -1e9); dol[q.gdzie] = Y + q.h + 8;
    for (const [e] of q.T) { const dy = Y - q.y0; e.setAttribute('transform', T); e.style.textAnchor = kot; e.setAttribute('x', X); for (const t of e.querySelectorAll('tspan[x]')) t.setAttribute('x', X); e.setAttribute('y', +e.getAttribute('y') + dy); for (const t of e.querySelectorAll('tspan[y]')) t.setAttribute('y', +t.getAttribute('y') + dy); } }
  const g = R.el('g', { transform: T, class: 'obrot' }); for (const c of [...R.svg.children]) if (c !== R.defs && c !== g) g.append(c); R.svg.append(g); R.obrot = g;
  const wys = Math.max(pw, ...Object.values(dol).map(y => y + 6)); R.pole = [0, 0, Math.ceil(ph), Math.ceil(wys)]; R.svg.setAttribute('viewBox', R.pole.join(' '));
}
export function rysujDrzewo(R, o, pole = null) {
  if (pole && !pole.pion && lancuch(R, o, pole)) pole = { ...pole, w: pole.h - 20, h: pole.w, pion: true };
  const M = model(R, o, pole), mi = miarka(R); if (pole) for (const w of M.W) if (w.gal.length && w !== M.pien && !w.sr) w.glowka = 1;     /* pień naczynia, który biegnie dalej, ma nazwę przy sobie */ let U; for (let i = 0; i < 11; i++) {
    U = uklad(M, o, mi, pole);
    // za szeroko, żeby litery były czytelne: nazwy najgłębszych pni idą do kolumny nazw, a na wąskim ekranie nazwy łamią się wcześniej
    if (i < 5 && !pole && U.pw > 1370) { const K = M.W.filter(w => w.gal.length && w !== M.pien && !w.glowka), g = Math.max(...K.map(w => w.gleb)); if (K.length) { K.filter(w => w.gleb === g).forEach(w => { w.glowka = 1; }); continue; } } if (i < 5 && pole && pole.w / U.pw < (pole.tel ? .85 : .95) && (M.wezej || 0) < 8) { M.wezej = (M.wezej || 0) + 4; continue; }
    if (i < 8 && pole?.tel && pole.w / U.pw < .822 && M.ciasno && !M.lamKol) { M.lamKol = true; continue; }       // nadal za szeroko na telefon: łamią się też nazwy w kolumnie
    if (i < 8 && pole?.tel && pole.w / U.pw < .822 && !M.ciasno) { M.ciasno = true; continue; }       // najmniejsze litery wyszłyby poniżej 11 px: cieńsze nici, ciaśniejsze odstępy i węższy początek
    const brak = ustawNapisy(M, U, mi); if (!brak.length) break; brak.forEach(w => { w.glowka = 1; });
  }
  const { nacz, W, P, liscie } = M, { KON } = U; if (U.pw !== 1280 || U.ph !== 800) { R.pole = [0, 0, Math.ceil(U.pw), Math.ceil(U.ph)]; R.svg.setAttribute('viewBox', R.pole.join(' ')); } if (nacz) { R.rury(U.rury); R.naczynia = pokrewienstwo(M); } else kreskuj(R.zestawNa(new Peczki(U.nici)), M); R.pien = M.pien.id;
  for (const q of P) for (const m of q.miejsca) if (m.et) { R.otwor(m.et.id, m.et.t, { cel: m.id }); R.napis(m.et.x, m.et.y, 'nap-m ciemny', m.et.L, { cel: m.id, kot: 'middle', wys: 15, obrys: true, poziom: m.et.zle ? 3 : 1 }); }
  for (const q of P) { const { L, kula, r, x0, id, x, y, zle, kot = 'middle' } = q.et, a1 = { cel: q.id, odcinek: id }; if (kula) R.zwoj(x0, q.y, r, !nacz && q.w.length === 1 ? KULA[q.w[0]] : 'zwoj', { ...a1, w: 'spod' }); else if (!nacz && !U.wielu) { const d = U.waski ? .5 : 1, xs = x0 - (U.waski ? 8 : 24) - 12 * d, wyg = `M${xs - 14 * d} ${q.y - 112 * d}C${xs + 8 * d} ${q.y - 50 * d} ${xs + 8 * d} ${q.y + 50 * d} ${xs - 14 * d} ${q.y + 112 * d}`; R.rurka(wyg, { ...a1, w: 'spod', szer: 17 * (U.waski ? .7 : 1) }); } R.napis(x, y, 'nap-m ciemny', L, { ...a1, kot: kot === 'start' ? undefined : kot, wys: 15, obrys: true, poziom: zle ? 3 : 1 }); }
  for (const w of W) {
    if (w.gal.length) { const id = w.odc[0][0]; if (w.ro === 'z') R.zwoj(w.x + 4, w.y, og(w.ile * U.skok * .62, 9, 24), w.w.length === 1 ? KULA[w.w[0]] : 'zwoj', { cel: w.id, odcinek: id }); const zwin = !nacz && M.widok?.duze && w !== M.pien, dz = zwin ? mi.m('zwiń', 'nap-m') + 22 : 0, zwijak = (x, y) => zwin && plakietka(R, grupaRozwin(R, 'zwin:' + w.id, 'Zwiń: ' + w.napis), x, y, 'zwiń', 'zwin');
      if (w.glowka && w.et) { R.napis(w.et.x, w.et.y, 'nap', w.et.L, { cel: w.id, odcinek: id, wys: 15, obrys: true }); zwijak(w.et.x + Math.max(...w.et.L.map(t => mi.m(t, 'nap'))) + 8, w.et.y - 5); } else if (w.glowka) { const li = w.wiersz.linie, n = li.length - 1, yn = w.wiersz.y + (zwin ? -6 : 5) - n * 7.5; R.napis(KON + 8, yn, 'nap nap-gl', n ? li : w.napis, { cel: w.id, odcinek: id, ...(n ? { wys: 15 } : {}) }); R.linia(w.sr ? `M${KON + 3} ${w.wiersz.y}H${w.x + 7}V${w.y - U.gr(id) - 2}` : `M${KON + 3} ${w.y}H${Math.max(...w.odc.map(z => z[2])) + 6}`, { cel: w.id, odcinek: id }); zwijak(KON + 8, yn + 19 + n * 15); } else if (w.et) { const x = w.et.x - dz / 2; R.napis(x, w.et.y, 'nap', w.napis, { cel: w.id, odcinek: id, kot: 'middle', obrys: true, poziom: w.et.zle ? 3 : w.ukryte ? 2 : 1 }); zwijak(x + mi.m(w.napis, 'nap') / 2 + 8, w.et.y - 5); } }
    for (const q of w.miejsca) { const { id, t, gr, yy, L, x, y } = q.et; if (q.kula) R.zwoj(q.x, yy, og(gr + 4, 9, 24), q.w.length === 1 ? KULA[q.w[0]] : 'zwoj', { cel: q.id, odcinek: id }); else if (!nacz) R.otwor(id, og(t, 0, 1), { cel: q.id }); else R.zwiaz(q.id, { odcinek: id }); R.napis(x, y, 'nap-m ciemny', L, { cel: q.id, odcinek: q.kula ? id : null, kot: 'middle', wys: 15, obrys: true, poziom: q.et.zle ? 3 : q.ukryte ? 2 : 1 }); }
  }
  for (const q of liscie) {
    const k = new Set(q.w), znak = nacz ? null : [...q.fl].find(x => ['miesien', 'skora', 'gruczol', 'staw', 'zwoj'].includes(x)) || (q.fl.has('nerw') ? 'krazek' : /stawow/.test(q.pelna) ? 'staw' : k.size === 1 && k.has('r') ? 'miesien' : /gruczo|ślin/.test([...q.t1, ...[].concat(q.t2 || []), q.pelna].join(' ')) && (k.has('p') || k.has('w')) ? 'gruczol' : ['s', 'z'].includes(q.ro) ? 'zwoj' : k.size && [...k].every(x => x === 'c' || x === 's') ? 'skora' : 'krazek'), a1 = { cel: q.id, odcinek: q.id, poziom: q.ukryte ? 2 : 1, wys: q.ukryte ? 15 : 16 }, dol = q.t2 || q.t3, w1 = q.ukryte ? 15 : 16, y0 = q.y - q.tresc / 2 + 12, x = KON + (nacz ? 12 : 34);
    if (q.plakietka) {     // zwinięta gałąź albo pozycja „+ n dalsze”: krążek z plusem i plakietka; pozycja zbiorcza nie jest strukturą – dotknięta tylko rozwija
      const g = q.zbior ? grupaRozwin(R, q.id, 'Rozwiń: ' + q.napis) : R.cel(q.id, { odcinek: q.id }); plus(R, g, KON + 13, q.y);
      if (q.t1.length) R.napis(x, y0, q.kl, q.t1, a1); plakietka(R, g, x, q.zbior ? q.y : y0 + q.t1.length * w1 + 4, q.plakietka, '', mi.m(q.plakietka, 'nap-m')); continue; }
    if (znak) R.koniec(q.id, { odcinek: q.id, znak, skala: znak === 'zwoj' ? 9 : undefined }); R.napis(x, y0, q.kl, q.t1, a1); if (dol) R.napis(x, y0 + q.t1.length * w1 - 1, q.t2 ? 'nap-m' : 'nap-la', dol, Array.isArray(dol) ? { ...a1, wys: 15 } : a1);
  }
  // dla ekranu i kontroli: co rozwija każda pozycja, czego nie widać i jaki widok to pokaże
  if (!nacz) { const widok = M.widok, zb = W.filter(q => q.zbior); R.duze = !!widok?.duze; R.schowane = widok?.schowane || new Map(); R.rozwijalne = widok?.rozwijalne || new Map();
    R.widoki = new Map(zb.map(q => [q.id, q.widok])); R.zbiorcze = new Map(zb.map(q => [q.id, q.zbior])); if (R.duze) for (const w of W) if (w.gal.length && w !== M.pien) R.widoki.set('zwin:' + w.id, (n => (n && n !== M.pien && n.id ? { otw: n.id } : null))(widok.nad.get(w.id)));
    R.zakonczenia = liscie.map(q => q.id); R.ileNaraz = ileNaraz(pole); }
  mi.koniec(); if (pole?.pion) naPion(R, M.pien.y, U.X0, U.KON);
}
/** plakietka przy gałęzi (dotyk: cała, z zapasem) */
function plakietka(R, g, x, y, t, klasa, szer) {
  const e = R.el('g', { class: 'plakietka' + (klasa ? ' ' + klasa : '') }, g), w = (szer || 0) + 18, rect = R.el('rect', { x, y: y - 10, height: 20, rx: 10 }, e), tekst = R.el('text', { x: x + 9, y: y + 4.6, class: 't' }, e); tekst.textContent = t;
  rect.setAttribute('width', Math.round(Math.max(w, tekst.getComputedTextLength() + 18))); R.el('rect', { x: x - 6, y: y - 16, width: +rect.getAttribute('width') + 12, height: 32, class: 'traf' }, e); return e;
}
/** koniec zwiniętej gałęzi: krążek z plusem */
function plus(R, g, x, y) { const e = R.el('g', { class: 'plus', transform: `translate(${x} ${y})` }, g); R.el('circle', { r: 9.5 }, e); R.el('path', { d: 'M-4.5 0H4.5M0-4.5V4.5' }, e); R.el('circle', { r: 16, class: 'traf' }, e); }
/** przycisk, który nie jest strukturą („+ 4 dalsze”, „zwiń”) */
function grupaRozwin(R, klucz, opis) { const k = 'rozwin ' + klucz; let g = R.grupyCeli.get(k); if (!g) R.grupyCeli.set(k, g = R.el('g', { class: 'rozwin', 'data-rozwin': klucz, tabindex: 0, role: 'button', 'aria-label': opis }, R.napisy)); return g; }
/** dla karty naczynia: co od niego odchodzi (w żyłach – co do niego uchodzi), do czego samo uchodzi i co zaopatruje; miejsc (otworów, płatów) tu nie ma */
function pokrewienstwo(M) {
  const { W, P } = M, o = {};
  for (const q of W) o[q.id] = { zyla: q.typ !== 'tet', galezie: (q.gal || []).map(x => x.id), ujscie: q.nad?.id ? [q.nad.id] : P.filter((_, i) => pienP(M, i) === q).map(x => x.id), zap: q.zap || [] };
  for (const [i, q] of P.entries()) if (!o[q.id]) o[q.id] = { zyla: q.typ !== 'tet', galezie: [pienP(M, i).id], ujscie: [], zap: [] };
  return o;
}
