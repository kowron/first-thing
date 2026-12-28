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
import { el } from './nici.js';
const r1 = x => Math.round(x * 10) / 10;
/** gładka zamknięta krzywa przez punkty → ścieżka */
export function zamk(P, s = 1) { const n = P.length, k = s / 6; let d = `M${P[0][0]} ${P[0][1]}`; for (let i = 0; i < n; i++) { const a = P[(i - 1 + n) % n], b = P[i], c = P[(i + 1) % n], e = P[(i + 2) % n]; d += `C${r1(b[0] + (c[0] - a[0]) * k)} ${r1(b[1] + (c[1] - a[1]) * k)} ${r1(c[0] - (e[0] - b[0]) * k)} ${r1(c[1] - (e[1] - b[1]) * k)} ${c[0]} ${c[1]}`; } return d + 'Z'; }
const odbicie = P => P.map(([x, y]) => [-x, y]).reverse();
/** prawa połowa → cały kształt */
export const symetria = P => [...P, ...odbicie(P).filter(([x]) => x < -.5)];
export const elipsa = (x, y, a, b, k = 0) => ({ e: [x, y, a, b, k] });

export const BARWY = { sz: 'url(#sch-p-sz)', sz2: 'url(#sch-p-sz2)', szH: 'url(#sch-p-szH)', cz: 'url(#sch-p-cz)', ru: 'url(#sch-p-ru)', pw: 'url(#sch-p-pw)', ws: 'url(#sch-p-ws)', pl: 'url(#sch-p-pl)', ci: 'url(#sch-p-ci)', wl: 'url(#sch-p-wl)', odn: '#FFFDF6', rubin: 'url(#sch-p-rubin)', spoidlo: '#FFF7E3', kora: 'url(#sch-p-szH)' };
/** blada wersja barwy drogi: ta sama droga po drugiej stronie, o której teraz nie mowa */
const BLADE = { ruch: '#F3C6D1', czucie: '#C8DBF6', wspol: '#BCE4D6', przyw: '#FBD8B4', z2: '#FBE6B4' };

const ksztalt = (g, k, a) => k.e ? el('ellipse', { cx: k.e[0], cy: k.e[1], rx: k.e[2], ry: k.e[3], transform: k.e[4] ? `rotate(${k.e[4]} ${k.e[0]} ${k.e[1]})` : null, ...a }, g) : el('path', { d: zamk(k, a.gladkosc), ...a, gladkosc: null }, g);
const lustro = k => k.e ? { e: [-k.e[0], k.e[1], k.e[2], k.e[3], -k.e[4]] } : odbicie(k);
/** środek pola po prawej – tam siada kropka odnośnika */
export function srodekPola(q, cale) {
  if (q.w) return q.w; const k = q.kilka ? q.kilka[0] : q.k, z = !cale && q.strona === -1 ? -1 : 1; if (typeof k === 'function') return [0, 0]; if (k.e) return [k.e[0] * z, k.e[1]];
  let x = 0, y = 0; for (const p of k) { x += p[0]; y += p[1]; } x /= k.length; y /= k.length; return [cale ? x : Math.max(3, x) * z, y];
}

/** droga na płytce: z listy drogi albo zwykłe pole o tym identyfikatorze (pęczek smukły, wstęga przyśrodkowa) */
export function drogaNaPlytce(p, id) { const d = (p.drogi || {})[id]; if (d) return d; const q = p.pola.find(s => s.cel === id && s.k); return q ? { n: q.n, k: q.k, kilka: q.kilka, w: srodekPola(q, p.bezOdbicia), os: srodekPola(q, p.bezOdbicia), srodek: q.srodek } : null; }

let nr = 0;
/** Rysuje płytkę. o: { strona: −1 | 1 – po której stronie obrazu biegnie omawiana droga; duzy – więcej światła i linii; ton – barwa drogi; drogi: ['droga-…'] – które zaznaczyć; cele – pola do dotykania } */
export function rysujPlytke(g, p, { strona = 1, duzy = false, ton = 'ruch', drogi = [], cele = false } = {}) {
  const q = el('g', { class: 'tkanki' }, g), d = zamk(p.obrys, p.gladkosc);
  if (p.kora) return rysujKore(q, p, d, { duzy, cele });
  el('path', { d, fill: 'url(#sch-p-plyta)', stroke: '#fff', 'stroke-width': duzy ? 5 : 4, class: 'plyta' }, q); el('path', { d, fill: 'none', stroke: '#A893CF', 'stroke-width': duzy ? 1.4 : 2 }, q);
  for (const s of p.pola) pole(q, s, { duzy, cele, cale: p.bezOdbicia });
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
  for (const k of s.kilka || [s.k]) { if (cale || s.strona !== -1) ksztalt(h, k, a); if (!cale && s.strona !== 1) ksztalt(h, lustro(k), a); }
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
  const L = p.pola.filter(s => s.n && !s.bezNazwy && !bez.includes(s.cel) && !drogi.includes(s.cel) && (!tylko || tylko.includes(s.cel))).map(s => { const [x, y] = srodekPola(s, p.bezOdbicia); return { n: s.n, cel: s.cel, x, y, poziom: s.poziom }; });
  for (const id of drogi) { const s = drogaNaPlytce(p, id); if (!s || !s.n || bez.includes(id)) continue; const [x, y] = srodekPola(s, p.bezOdbicia), z = p.bezOdbicia ? 1 : s.nieskrzyzowana ? -strona : strona; L.push({ n: s.n, cel: id, x: x * z, y, wazne: 1, dol: s.podpis === 'dol' || (z < 0 && !s.nieskrzyzowana), poziom: s.poziom }); }
  return L.sort((a, b) => a.y - b.y);
}
