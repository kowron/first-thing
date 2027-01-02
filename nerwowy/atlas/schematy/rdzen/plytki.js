// PŁYTKI – szkiełka przekrojów. Ta sama płytka leży pochylona w stosie (droga przez piętra) i stoi na wprost, podpisana (przekrój).
// Jedna płytka = jeden plik w katalogu plytki/; opis pól niżej. Tył u góry, przód u dołu; współrzędne od osi ciała (x w prawo). Rysuje się prawą połowę, lewa powstaje z odbicia.
//
//   export default {
//     nazwa: 'Śródmózgowie', poziom: 'na wysokości wzgórków górnych', str: '239–248',
//     obrys: symetria([[0,-84], …]),
//     pola: [ { cel, n, b, k, w?, srodek?, bezNazwy? }, … ],     od najniższej warstwy do najwyższej
//     drogi: { 'droga-…': { k, os: [x,y], w? } },                pola zaznaczane na życzenie schematu (droga, która tędy biegnie)
//   }
//   k – kształt: [[x,y]…] (gładka zamknięta krzywa) · elipsa(x, y, a, b, obrót) · [kształt, kształt…] w polu „kilka” · funkcja strona => punkty
//   b – barwa: sz, sz2, szH istota szara · cz czucie · ru ruch · pw przywspółczulne · ws współczulne · pl płyn · ci istota czarna · rubin · wl włókna · odn odnoga, piramida
//   w – gdzie stoi kropka odnośnika (domyślnie środek pola) · srodek: 1 – pole leży w linii pośrodkowej, więc jest jedno
//   strona: 1 albo −1 – pole tylko po prawej albo tylko po lewej (np. po jednej stronie jądra, po drugiej drogi) · bezOdbicia: 1 przy całej płytce – rysunek podany w całości, bez odbijania (przekrój pośrodkowy, narząd)
//   ukryte: 1 – część większego pola (róg przedni w całej istocie szarej): widać ją dopiero po wybraniu; ytnij: [y od, y do, x od?] – który kawałek kształtu k
import { el, kl } from './nici.js';
const r1 = x => Math.round(x * 10) / 10;
/** gładka zamknięta krzywa przez punkty → ścieżka */
export function zamk(P, s = 1) { const n = P.length, k = s / 6; let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 0; i < n; i++) { const a = P[(i - 1 + n) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += `C${r1(b[0] + (c[0] - a[0]) * k)} ${r1(b[1] + (c[1] - a[1]) * k)} ${r1(c[0] - (e[0] - b[0]) * k)} ${r1(c[1] - (e[1] - b[1]) * k)} ${c[0]} ${c[1]}`; } return d + 'Z'; }
const odbicie = P => P.map(([x, y]) => [-x, y]).reverse();
/** prawa połowa → cały kształt */
export const symetria = P => [...P, ...odbicie(P).filter(([x]) => x < -.5)];
export const elipsa = (x, y, a, b, k = 0) => ({ e: [x, y, a, b, k] });
const kat = (x, y, r, a) => [r1(x + r * Math.cos(a * Math.PI / 180)), r1(y + r * Math.sin(a * Math.PI / 180))];
/** pierścień albo jego wycinek: promień wewnętrzny i zewnętrzny, kąty w stopniach (0 – w prawo, 90 – w dół) */
export function pierscien(x, y, r1_, r2, od = 0, doo = 360) {
  const m = (od + doo) / 2, s = kat(x, y, (r1_ + r2) / 2, doo - od >= 360 ? 0 : m); if (doo - od >= 360) return { d: `M${x + r2} ${y}A${r2} ${r2} 0 1 1 ${x - r2} ${y}A${r2} ${r2} 0 1 1 ${x + r2} ${y}ZM${x + r1_} ${y}A${r1_} ${r1_} 0 1 0 ${x - r1_} ${y}A${r1_} ${r1_} 0 1 0 ${x + r1_} ${y}Z`, s, g: [x - r2, y - r2, x + r2, y + r2] };
  const d = doo - od > 180 ? 1 : 0, a = kat(x, y, r2, od), b = kat(x, y, r2, doo), c = kat(x, y, r1_, doo), e = kat(x, y, r1_, od); return { d: `M${a}A${r2} ${r2} 0 ${d} 1 ${b}L${c}A${r1_} ${r1_} 0 ${d} 0 ${e}Z`, s, g: [x - r2, y - r2, x + r2, y + r2] };
}
/** pas wzdłuż gładkiej linii przez punkty: ściana, błona, kanał, naczynie. szer – liczba albo [na początku, …, na końcu]; prosty: 1 – ścięte końce */
export function pas(P, szer = 8, { prosty = 0 } = {}) {
  const Q = [], n = P.length; for (let i = 0; i < n - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(n - 1, i + 2)], m = Math.max(4, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / 5)); for (let j = i ? 1 : 0; j <= m; j++) { const t = j / m, t2 = t * t, t3 = t2 * t; Q.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - e[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + e[k]) * t3))); } }
  const W = [].concat(szer), sz = t => { const u = t * (W.length - 1), i = Math.min(W.length - 2, Math.floor(u)); return W.length < 2 ? W[0] : W[i] + (W[i + 1] - W[i]) * (u - i); }, L = [], R = [], N = Q.length - 1; Q.forEach((q, i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(N, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / d, y = (b[0] - a[0]) / d, h = sz(i / N) / 2; L.push([r1(q[0] + x * h), r1(q[1] + y * h)]); R.unshift([r1(q[0] - x * h), r1(q[1] - y * h)]); });
  const h0 = r1(sz(0) / 2), h1 = r1(sz(1) / 2), X = [...L, ...R].map(p => p[0]), Y = [...L, ...R].map(p => p[1]); return { cienki: Math.max(...W) < 12 ? 1 : 0, d: `M${L.join('L')}${prosty ? 'L' : `A${h1} ${h1} 0 0 0 `}${R.join('L')}${prosty ? '' : `A${h0} ${h0} 0 0 0 ${L[0]}`}Z`, s: Q[N >> 1].map(r1), os: Q.filter((_, i) => i % 3 === 0 || i === N).map(q => q.map(r1)), g: [Math.min(...X), Math.min(...Y), Math.max(...X), Math.max(...Y)] };
}
/** kilka–kilkadziesiąt drobnych pęczków w obrębie elipsy (pęczki podłużne mostu, zraziki): lista kształtów do pola „kilka”; zawsze ten sam układ */
export function gniazda(x, y, a, b, ile = 9, r = 4) { const W = []; let z = Math.round(Math.abs(x * 7 + y * 13 + ile)) + 1; const los = () => (z = (z * 16807) % 2147483647) / 2147483647; for (let i = 0; i < ile * 40 && W.length < ile; i++) { const k = los() * 2 * Math.PI, q = Math.sqrt(los()), rr = r * (.65 + los() * .7), px = x + a * q * Math.cos(k), py = y + b * q * Math.sin(k); if (W.every(w => Math.hypot(w.e[0] - px, w.e[1] - py) > (Math.max(w.e[2], w.e[3]) + rr) * .86)) W.push(elipsa(r1(px), r1(py), r1(rr * (1 + los() * .5)), r1(rr * (.75 + los() * .3)), Math.round(los() * 50 - 25))); } return W; }
/** podkład ze zdjęcia przekroju z wolumenu (plytki/wolumen/*.js) i własne pola: dodaj – jak pola w podklad(), nazwy – krótkie nazwy na płytce drogi, bez – pola, których tu nie pokazujemy */
export const zWolumenu = (w, { nazwy = {}, bez = [], dodaj = [], ...o } = {}) => ({ ...w, ...o, pola: [...w.pola.filter(q => !bez.includes(q.cel)).map(q => (nazwy[q.cel] ? { ...q, n: nazwy[q.cel] } : q)), ...podklad({ pola: dodaj }).pola] });
/** brzeg półkuli jako linia: t 0–1 od szczeliny podłużnej do bruzdy bocznej, w – ile w głąb kory */
export const linijka = (P, [cx, cy]) => { const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return (t, w = 5) => { const d = Math.max(0, Math.min(.9999, t)) * D.at(-1), i = Math.max(0, D.findIndex(x => x > d) - 1), u = (d - D[i]) / (D[i + 1] - D[i]), x = P[i][0] + (P[i + 1][0] - P[i][0]) * u, y = P[i][1] + (P[i + 1][1] - P[i][1]) * u, r = Math.hypot(x - cx, y - cy); return [x - (x - cx) / r * w, y - (y - cy) / r * w]; }; };
const wiele = k => Array.isArray(k) && !!(k[0]?.e || k[0]?.d || Array.isArray(k[0]?.[0]));
/** gałązki istoty białej móżdżku: pnie: [[punkty], …] od środka ku korze; same rozgałęziają się na boki, aż do obrysu. Wynik do opcji galezie tkanki „mozdzek” */
export function drzewkoZycia(pnie, obrys, { gr = 3.2, co = 7, dl = 13, odstep = 5 } = {}) {
  let z = 7, nr = 0; const los = () => (z = (z * 16807) % 2147483647) / 2147483647, W = [], S = new Map(), kl = (x, y) => Math.floor(x / 6) + ',' + Math.floor(y / 6), zajmij = (x, y, n) => { const k = kl(x, y); (S.get(k) || S.set(k, []).get(k)).push([x, y, n]); };
  const w = (x, y) => { let c = false; for (let i = 0, j = obrys.length - 1; i < obrys.length; j = i++) { const [a, b] = obrys[i], [d, e] = obrys[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
  /** czy w pobliżu jest cudza gałązka (rodzic liczy się dopiero dalej od rozwidlenia) */
  const tlok = (x, y, ja, rodzic, o, s) => { const a = Math.floor(x / 6), b = Math.floor(y / 6); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [u, v, n] of S.get(a + i + ',' + (b + j)) || []) if (n !== ja && (n !== rodzic || s > o * 1.5) && Math.hypot(u - x, v - y) < o) return true; return false; };
  const gesto = P => { const Q = []; for (let i = 0; i < P.length - 1; i++) { const n = Math.max(1, Math.round(Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 1.2)); for (let k = 0; k < n; k++) Q.push([P[i][0] + (P[i + 1][0] - P[i][0]) * k / n, P[i][1] + (P[i + 1][1] - P[i][1]) * k / n]); } return [...Q, P.at(-1)]; };
  const galaz = (x, y, kat, d, g, rodzic, o) => { const ja = ++nr, P = [[r1(x), r1(y)]]; let k = kat; for (let s = 1.2; s < d; s += 1.2) { k += (los() - .5) * .13; const nx = x + 1.2 * Math.cos(k), ny = y + 1.2 * Math.sin(k); if (!w(nx + 2 * Math.cos(k), ny + 2 * Math.sin(k)) || tlok(nx, ny, ja, rodzic, o, s)) break; x = nx; y = ny; P.push([r1(x), r1(y)]); } if (P.length < 3) return null; for (const [a, b] of P) zajmij(a, b, ja); W.push([P, r1(g)]); return { P, ja }; };
  const boczne = ({ P, ja }, g, krok, d, o, od0 = 0) => { let od = krok * .8 + od0, s = 1; const N = []; for (let i = 1; i < P.length - 1; i++) { od -= Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (od > 0) continue; od = krok * (.45 + los() * .15); const a = Math.atan2(P[i + 1][1] - P[i - 1][1], P[i + 1][0] - P[i - 1][0]), n = galaz(P[i][0], P[i][1], a + s * (.95 + los() * .3), d * (.75 + los() * .6), g, ja, o); if (n) N.push(n); s = -s; } return N; };
  const T = pnie.map(p => { const P = gesto(p), ja = ++nr; for (const [a, b] of P) zajmij(a, b, ja); W.push([P.map(q => q.map(r1)), gr]); return { P, ja }; });
  const D = [0, 1, 2].flatMap(i => T.flatMap(p => boczne(p, gr * .42, co * [1, .7, .5][i], dl * [1, .8, .6][i], odstep, i ? 0 : co))), M = D.flatMap(p => boczne(p, gr * .28, co * .75, dl * .5, odstep * .86)); M.forEach(p => boczne(p, gr * .22, co * .6, dl * .3, odstep * .8)); return W;
}
/** opis podkładu w krótkiej postaci: pola: [identyfikator, tkanka albo 0 (samo miejsce do dotknięcia), kształt, { opcje }]; n – krótka nazwa na płytce drogi */
export const podkladPole = q => (Array.isArray(q) ? { cel: q[0] || undefined, b: q[1] || undefined, ...(wiele(q[2]) ? { kilka: q[2] } : { k: q[2] }), ...q[3] } : q);
export const podklad = o => ({ ...o, pola: o.pola.filter(Boolean).map(podkladPole) });
/** kształt przesunięty i przeskalowany (gdy kilka płytek leży obok siebie) */
export const przesun = (k, x, y, s = 1) => (k.d ? { ...k, tr: `translate(${r1(x)} ${r1(y)}) scale(${s})` + (k.tr ? ' ' + k.tr : ''), s: k.s && [k.s[0] * s + x, k.s[1] * s + y] } : k.e ? { e: [k.e[0] * s + x, k.e[1] * s + y, k.e[2] * s, k.e[3] * s, k.e[4]] } : k.map(p => [p[0] * s + x, p[1] * s + y]));
/** kształt rozciągnięty w pionie (klocek warstw na wysokim ekranie) */
export const rozciagnij = (k, f) => (k.d ? { ...k, tr: `scale(1 ${r1(f * 100) / 100})`, s: k.s && [k.s[0], k.s[1] * f], g: k.g && [k.g[0], k.g[1] * f, k.g[2], k.g[3] * f] } : k.e ? { e: [k.e[0], k.e[1] * f, k.e[2], k.e[3] * f, k.e[4]] } : k.map(p => [p[0], p[1] * f]));
const zlozGranice = (p, f) => { const G = p.czesci.map(c => { const g = f(c.p), s = c.s || 1; return { x0: g.x0 * s + c.x, x1: g.x1 * s + c.x, y0: g.y0 * s + c.y, y1: g.y1 * s + c.y }; }); return { x0: Math.min(...G.map(g => g.x0)), x1: Math.max(...G.map(g => g.x1)), y0: Math.min(...G.map(g => g.y0)), y1: Math.max(...G.map(g => g.y1)) }; };
/** prostokąt, w którym mieści się płytka: { x0, y0, x1, y1 } */
export function granice(p) { const X = [], Y = [], daj = k => { if (!k || typeof k === 'function') return; if (k.g) { X.push(k.g[0], k.g[2]); Y.push(k.g[1], k.g[3]); } else if (k.e) { X.push(k.e[0] - k.e[2], k.e[0] + k.e[2]); Y.push(k.e[1] - k.e[3], k.e[1] + k.e[3]); } else for (const q of k) { X.push(q[0]); Y.push(q[1]); } }; if (p.czesci) return zlozGranice(p, granice); if (p.pole) return { x0: p.pole[0], y0: p.pole[1], x1: p.pole[2], y1: p.pole[3] }; for (const o of p.obrysy || (p.obrys ? [p.obrys] : [])) daj(o); if (!X.length) { for (const q of p.pola) (q.kilka || [q.k]).forEach(daj); if (!p.bezOdbicia) X.push(...X.map(x => -x)); } return { x0: Math.min(...X), x1: Math.max(...X), y0: Math.min(...Y), y1: Math.max(...Y) }; }

/** jak wyżej, ale z tym, co na malowanej płytce wystaje poza obrys (korzenie, naczynia); 9 jednostek brzegu obrazu to miejsce na cień */
export function granicePelne(p) { if (p.czesci) return zlozGranice(p, granicePelne); const b = granice(p), o = p.id && !p.pole && OBRAZY.get(p.id); if (!o) return b; const [x0, y0, x1, y1] = o.g, r = p.razy || 1; return { x0: Math.min(b.x0, x0 + 9), x1: Math.max(b.x1, x1 - 9), y0: Math.min(b.y0, y0 * r + 9), y1: Math.max(b.y1, y1 * r - 12) }; }

export const BARWY = { sz: 'url(#sch-p-sz)', sz2: 'url(#sch-p-sz2)', szH: 'url(#sch-p-szH)', cz: 'url(#sch-p-cz)', ru: 'url(#sch-p-ru)', pw: 'url(#sch-p-pw)', ws: 'url(#sch-p-ws)', pl: 'url(#sch-p-pl)', ci: 'url(#sch-p-ci)', wl: 'url(#sch-p-wl)', odn: '#FFFDF6', rubin: 'url(#sch-p-rubin)', spoidlo: '#FFF7E3', kora: 'url(#sch-p-szH)', ...Object.fromEntries(['kosc', 'chrzastka', 'miesien', 'tluszcz', 'skora', 'naskorek', 'sluz', 'gruczol', 'laczna', 'naczyniowka', 'siatkowka', 'szklo', 'swiatlo', 'tet', 'zyl', 'wlos', 'barwnik', 'nerw', 'wlokno'].map(b => [b, `url(#sch-p-${b})`])) };
/** blada wersja barwy drogi: ta sama droga po drugiej stronie, o której teraz nie mowa */
const BLADE = { ruch: '#F3C6D1', czucie: '#C8DBF6', wspol: '#BCE4D6', przyw: '#FBD8B4', z2: '#FBE6B4' };

const ksztalt = (g, k, a) => k.d ? el('path', { ...a, d: k.d, transform: k.tr || null, gladkosc: null }, g) : k.e ? el('ellipse', { cx: k.e[0], cy: k.e[1], rx: k.e[2], ry: k.e[3], transform: k.e[4] ? `rotate(${k.e[4]} ${k.e[0]} ${k.e[1]})` : null, ...a }, g) : el('path', { d: zamk(k, a.gladkosc), ...a, gladkosc: null }, g);
const lustro = k => k.d ? { ...k, tr: 'scale(-1 1)' + (k.tr ? ' ' + k.tr : ''), s: k.s && [-k.s[0], k.s[1]] } : k.e ? { e: [-k.e[0], k.e[1], k.e[2], k.e[3], -k.e[4]] } : odbicie(k);
/** środek pola po prawej – tam siada kropka odnośnika */
export function srodekPola(q, cale) {
  if (q.w) return q.w; const k = q.kilka ? q.kilka[0] : q.k, z = !cale && q.strona === -1 ? -1 : 1; if (typeof k === 'function') return [0, 0]; if (k.d) return k.s ? [cale ? k.s[0] : Math.abs(k.s[0]) * z, k.s[1]] : [0, 0]; if (k.e) return [k.e[0] * z, k.e[1]];
  let x = 0, y = 0; for (const p of k) { x += p[0]; y += p[1]; } x /= k.length; y /= k.length; return [cale ? x : Math.max(3, x) * z, y];
}

/** droga na płytce: z listy drogi albo zwykłe pole o tym identyfikatorze (pęczek smukły, wstęga przyśrodkowa) */
export function drogaNaPlytce(p, id) { const d = (p.drogi || {})[id]; if (d) return d; const q = p.pola.find(s => s.cel === id && (s.k || s.kilka)); return q ? { n: q.n, k: q.k, kilka: q.kilka, w: srodekPola(q, p.bezOdbicia), os: srodekPola(q, p.bezOdbicia), srodek: q.srodek } : null; }

let nr = 0;
/** podkłady: obrazy tkanki wczytane z paczek p-*.js; id płytki → { url, g: [x0, y0, x1, y1] } */
export const OBRAZY = new Map();
export const malowana = p => !!p.id && OBRAZY.has(p.id);
/** akcent wybranego pola: barwa czynności albo ametyst */
const AKCENT = { cz: 'cz', ru: 'ru', pw: 'pw', ws: 'ws', zl: 'zl', ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(i => ['n' + i, 'n' + i])), pl: 'pl', jama: 'pl', tet: 'ru', krew: 'ru' };
const polePow = k => (k.e ? Math.PI * k.e[2] * k.e[3] : k.d ? (k.g ? (k.g[2] - k.g[0]) * (k.g[3] - k.g[1]) * .5 : 0) : Array.isArray(k) ? Math.abs(k.reduce((a, p, i) => { const q = k[(i + 1) % k.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2 : 0);
/** malowana płytka: obraz tkanki, a na nim niewidoczne pola do dotykania. Strefa (pole dołożone przez schemat bez własnej tkanki) ma cienką granicę i lekkie zabarwienie */
function rysujMalowana(q, p, { duzy, cele }) {
  const { url, g } = OBRAZY.get(p.id); q.setAttribute('class', q.getAttribute('class') + ' ' + kl('malowana')); if (!duzy && p.obrys) el('path', { d: zamk(p.obrys, p.gladkosc), fill: 'none', stroke: 'none', class: 'plyta' }, q);
  el('image', { href: url, x: g[0], y: g[1] * (p.razy || 1), width: g[2] - g[0], height: (g[3] - g[1]) * (p.razy || 1), preserveAspectRatio: 'none', class: 'tkanka' }, q); if (!cele && !p.pola.some(s => s.strefa)) return;
  // mniejsze pole leży na większym, więc palec trafia w szczegół, a obok niego – w całość
  let str = q; if (p.sylwetka && p.pola.some(s => s.strefa)) { const id = `sch-ytnij-${++nr}`; el('path', { d: p.sylwetka }, el('clipPath', { id }, q)); str = el('g', { 'clip-path': `url(#${id})`, class: 'malowana' }, q); }
  for (const s of p.pola.filter(s => (s.cel || s.strefa) && (s.k || s.kilka) && (cele || s.strefa)).map(s => [s, (s.kilka || [s.k]).reduce((a, k) => a + polePow(k), 0)]).sort((a, b) => b[1] - a[1]).map(q => q[0])) { const h = el('g', { class: 'pole ak-' + (s.ak || AKCENT[s.b] || 'am') + (s.strefa ? ' strefa' : '') + (s.strefa && !s.b ? ' pusta' : ''), 'data-cel': cele ? s.cel : null }, s.strefa ? str : q), L = s.kilka || [s.k], bok = p.bezOdbicia || s.srodek;
    for (const k of L) for (const w of k.cienki || s.cienkie ? [{ class: 'zapas' }, {}] : [{}]) { const a = { ...w, gladkosc: s.gladkosc ?? p.gladkosc, 'fill-rule': 'evenodd' }; if (s.ytnij) { const id = `sch-ytnij-${++nr}`, c = el('clipPath', { id }, h), [y0, y1, x0 = 0] = s.ytnij; for (const x of x0 ? [-400, x0] : [-400]) el('rect', { x, y: y0, width: x0 ? 400 - x0 : 800, height: y1 - y0 }, c); a['clip-path'] = `url(#${id})`; } if (bok) { ksztalt(h, s.srodek && !p.bezOdbicia && Array.isArray(k) ? symetria(k) : k, a); continue; } if (s.strona !== -1) ksztalt(h, k, a); if (s.strona !== 1) ksztalt(h, lustro(k), a); } }
}
/** Rysuje płytkę. o: { strona: −1 | 1 – po której stronie obrazu biegnie omawiana droga; duzy – więcej światła i linii; ton – barwa drogi; drogi: ['droga-…'] – które zaznaczyć; cele – pola do dotykania } */
export function rysujPlytke(g, p, { strona = 1, duzy = false, ton = 'ruch', drogi = [], cele = false } = {}) {
  if (p.czesci) { for (const c of p.czesci) rysujPlytke(el('g', { transform: `translate(${c.x} ${c.y})` + (c.s ? ` scale(${c.s})` : '') }, g), c.p, { strona, duzy, ton, drogi, cele }); return g; }
  const q = el('g', { class: 'tkanki' }, g), d = p.obrys && zamk(p.obrys, p.gladkosc);
  const mal = malowana(p); if (mal) rysujMalowana(q, p, { duzy, cele }); else if (p.kora) return rysujKore(q, p, d, { duzy, cele });
  if (!mal) for (const d of (p.obrysy || (p.obrys ? [p.obrys] : [])).map(o => zamk(o, p.gladkosc))) { el('path', { d, fill: 'url(#sch-p-plyta)', stroke: '#fff', 'stroke-width': duzy ? 5 : 4, class: 'plyta' }, q); el('path', { d, fill: 'none', stroke: '#A893CF', 'stroke-width': duzy ? 1.4 : 2 }, q); }
  if (!mal) for (const s of p.pola) pole(q, s, { duzy, cele, cale: p.bezOdbicia });
  const dr = el('g', { class: 'drogi' }, q);
  for (const id of drogi) {
    const s = drogaNaPlytce(p, id); if (!s) continue; const h = cele ? el('g', { class: 'pole wazne', 'data-cel': id }, dr) : dr;
    if (s.rysuj) { s.rysuj(h, { el, strona, ton, blada: BLADE[ton] }); continue; }
    // nieskrzyżowana część drogi zostaje po swojej stronie: na obrazie leży po przeciwnej niż skrzyżowana
    const z0 = s.nieskrzyzowana ? -strona : strona, K = s.kilka || [s.k];
    if (p.bezOdbicia) { for (const k of K) ksztalt(h, k, { fill: `url(#sch-d-${ton})`, stroke: '#fff', 'stroke-width': 1.4 }); continue; }
    for (const z of [-z0, z0]) for (const k of K) ksztalt(h, z > 0 ? k : lustro(k), z === z0 ? { fill: `url(#sch-d-${ton})`, stroke: '#fff', 'stroke-width': s.nieskrzyzowana ? 1.2 : 1.4 } : { fill: BLADE[ton], stroke: '#fff', 'stroke-width': 1.2, opacity: .75 });
  }
  return q;
}
function pole(q, s, { duzy, cele, cale }) {
  const h = cele && s.cel ? el('g', { class: 'pole' + (s.ukryte ? ' ukryte' : ''), 'data-cel': s.cel }, q) : q; if (s.ukryte && !(cele && s.cel)) return;
  const a = { fill: BARWY[s.b] || s.b, stroke: s.b === 'odn' ? '#E3D3A6' : '#fff', 'stroke-opacity': .85, 'stroke-width': s.b === 'odn' ? 1 : 1.3, gladkosc: s.gladkosc };
  if (s.ytnij) { const id = `sch-ytnij-${++nr}`, c = el('clipPath', { id }, h), [y0, y1, x0 = 0] = s.ytnij; for (const x of x0 ? [-400, x0] : [-400]) el('rect', { x, y: y0, width: x0 ? 400 - x0 : 800, height: y1 - y0 }, c); a['clip-path'] = `url(#${id})`; }
  if (typeof s.k === 'function') { for (const z of [-1, 1]) ksztalt(h, s.k(z), { ...a, stroke: '#8E74C4', 'stroke-width': .9, 'stroke-opacity': null }); return; }
  if (s.srodek && !cale) { ksztalt(h, s.k.e ? s.k : symetria(s.k), a); if (s.b === 'szH' && duzy) el('path', { d: zamk(symetria(s.k)), fill: 'none', stroke: '#8E74C4', 'stroke-width': .8, 'clip-path': a['clip-path'] }, h); return; }
  for (const k of s.kilka || [s.k]) for (const w of s.wz || (k.cienki && cele && s.cel) ? [...(k.cienki && cele && s.cel ? [{ fill: 'none', stroke: '#000', 'stroke-width': 13, 'stroke-opacity': 0, 'pointer-events': 'stroke' }] : []), a, ...(s.wz ? [{ fill: `url(#sch-w-${s.wz})`, 'pointer-events': 'none', gladkosc: s.gladkosc }] : [])] : [a]) { if (cale || s.strona !== -1) ksztalt(h, k, w); if (!cale && s.strona !== 1) ksztalt(h, lustro(k), w); }
}
/** przekrój półkul: istota szara jako wstęga wzdłuż brzegu */
function rysujKore(q, p, d, { duzy, cele }) {
  const id = `sch-kora-${++nr}`; el('path', { d }, el('clipPath', { id }, q)); el('path', { d, fill: '#fff', stroke: '#fff', 'stroke-width': 5, class: 'plyta' }, q); el('path', { d, fill: 'url(#sch-p-plyta)' }, q);
  el('path', { d, fill: 'none', stroke: 'url(#sch-p-szH)', 'stroke-width': 15, 'clip-path': `url(#${id})` }, q); el('path', { d, fill: 'none', stroke: '#8E74C4', 'stroke-width': 1.2 }, q);
  for (const s of p.pola) { if (!s.k) continue; const h = cele && s.cel ? el('g', { class: 'pole', 'data-cel': s.cel }, q) : q, a = { fill: BARWY[s.b] || s.b, stroke: '#fff', 'stroke-width': 1.2 }; if (s.srodek) ksztalt(h, s.k.e ? s.k : symetria(s.k), a); else for (const k of [s.k, lustro(s.k)]) ksztalt(h, k, a); }
  return q;
}

/** podpisy płytki: [{ n, cel, x, y, wazne, poziom }] – pola z nazwą i zaznaczone drogi; punkty w układzie płytki */
export function podpisyPlytki(p, { strona = 1, drogi = [], bez = [], tylko = null } = {}) {
  if (p.czesci) { const M = new Map(); for (const [cz, c] of p.czesci.entries()) for (const q of podpisyPlytki(c.p, { strona, drogi, bez, tylko })) { const k = q.cel || q.n, w = { ...q, x: q.x * (c.s || 1) + c.x, y: q.y * (c.s || 1) + c.y, dol: 0, cz }; if (M.has(k)) (M.get(k).inne ||= []).push([w.x, w.y]); else M.set(k, w); } return [...M.values()].sort((a, b) => a.y - b.y); }
  const L = p.pola.filter(s => s.n && !s.bezNazwy && !bez.includes(s.cel) && !drogi.includes(s.cel) && (!tylko || tylko.includes(s.cel))).map(s => { const [x, y] = srodekPola(s, p.bezOdbicia); return { n: s.n, cel: s.cel, x, y, poziom: s.poziom, cicho: s.cicho, srodek: s.srodek }; });
  for (const id of drogi) { const s = drogaNaPlytce(p, id); if (!s || !s.n || bez.includes(id)) continue; const [x, y] = srodekPola(s, p.bezOdbicia), z = p.bezOdbicia ? 1 : s.nieskrzyzowana ? -strona : strona; L.push({ n: s.n, cel: id, x: x * z, y, wazne: 1, dol: s.podpis === 'dol' || (z < 0 && !s.nieskrzyzowana), poziom: s.poziom }); }
  return L.sort((a, b) => a.y - b.y);
}
