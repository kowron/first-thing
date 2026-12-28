// Schemat splotu ramiennego (lewy, widok od przodu). Treść: Bochenek, obwodowy, s. 36–46, 83–84, ryc. 19–20 (s. 37).
// Każda nić = włókna z jednego korzenia do jednego nerwu; odcień złota mówi, z którego korzenia.
import { Nici, definicje, el } from './nici.js';
export const KORZENIE = ['C5', 'C6', 'C7', 'C8', 'Th1'];
/** cel → nazwa, łacina, segmenty (s. 83–84, ryc. 19), co porusza, co czuje, skąd odchodzi */
export const NERWY = {
  grzb: { pl: 'n. grzbietowy łopatki', la: 'n. dorsalis scapulae', seg: ['C5'], rzadko: 'C4, C6', m: ['m. dźwigacz łopatki', 'mm. równoległoboczne'], sk: [], str: 42 },
  podob: { pl: 'n. podobojczykowy', la: 'n. subclavius', seg: ['C5'], rzadko: 'C4, C6', m: ['m. podobojczykowy'], sk: [], str: 42 },
  nadl: { pl: 'n. nadłopatkowy', la: 'n. suprascapularis', seg: ['C5', 'C6'], rzadko: 'C4', m: ['m. nadgrzebieniowy', 'm. podgrzebieniowy'], sk: [], str: 43 },
  dlugi: { pl: 'n. piersiowy długi', la: 'n. thoracicus longus', seg: ['C5', 'C6', 'C7'], m: ['m. zębaty przedni'], sk: [], str: 42 },
  pb: { pl: 'n. piersiowy boczny', la: 'n. pectoralis lateralis', seg: ['C5', 'C6', 'C7'], m: ['m. piersiowy większy', 'm. piersiowy mniejszy'], sk: [], str: 44 },
  pp: { pl: 'n. piersiowy przyśrodkowy', la: 'n. pectoralis medialis', seg: ['C8', 'Th1'], m: ['m. piersiowy mniejszy', 'm. piersiowy większy'], sk: [], str: 44 },
  podl: { pl: 'nn. podłopatkowe', la: 'nn. subscapulares', seg: ['C5', 'C6', 'C7'], m: ['m. podłopatkowy', 'm. obły większy'], sk: [], str: 44 },
  pgrz: { pl: 'n. piersiowo-grzbietowy', la: 'n. thoracodorsalis', seg: ['C6', 'C7', 'C8'], m: ['m. najszerszy grzbietu'], sk: [], str: 44 },
  ms: { pl: 'n. mięśniowo-skórny', la: 'n. musculocutaneus', seg: ['C5', 'C6', 'C7'], m: ['m. kruczo-ramienny', 'm. dwugłowy ramienia', 'm. ramienny'], sk: ['boczna strona przedramienia'], str: 47 },
  pach: { pl: 'n. pachowy', la: 'n. axillaris', seg: ['C5', 'C6'], m: ['m. naramienny', 'm. obły mniejszy'], sk: ['nad m. naramiennym'], str: 45 },
  prom: { pl: 'n. promieniowy', la: 'n. radialis', seg: ['C5', 'C6', 'C7', 'C8', 'Th1'], m: ['mięśnie tylne ramienia i przedramienia', 'm. ramienno-promieniowy', 'mm. prostowniki promieniowe nadgarstka', 'm. odwracacz', 'm. odwodziciel długi kciuka'], sk: ['tył ramienia i przedramienia', 'boczna część grzbietu ręki'], str: 76 },
  po: { pl: 'n. pośrodkowy', la: 'n. medianus', seg: ['C5', 'C6', 'C7', 'C8', 'Th1'], m: ['mięśnie przednie przedramienia (bez łokciowych)', 'mięśnie kłębu kciuka (bez przywodziciela)', 'mm. glistowate I i II'], sk: ['boczna część dłoni'], str: 51 },
  lok: { pl: 'n. łokciowy', la: 'n. ulnaris', seg: ['C8', 'Th1'], uw: 'Na ryc. 19 dochodzi do niego także włókno C₇ z pęczka bocznego.', m: ['m. zginacz łokciowy nadgarstka', 'przyśrodkowa część zginacza głębokiego palców', 'mięśnie kłębu palca V', 'mm. międzykostne', 'm. przywodziciel kciuka', 'mm. glistowate III i IV'], sk: ['przyśrodkowa część ręki'], str: 62 },
  skp: { pl: 'n. skórny przyśrodkowy przedramienia', la: 'n. cutaneus antebrachii medialis', seg: ['C8', 'Th1'], m: [], sk: ['przyśrodkowa strona przedramienia'], str: 61 },
  skr: { pl: 'n. skórny przyśrodkowy ramienia', la: 'n. cutaneus brachii medialis', seg: ['C8', 'Th1'], m: [], sk: ['przyśrodkowa strona ramienia'], str: 60 },
};
const TON = { C5: 'z1', C6: 'z2', C7: 'z3', C8: 'z4', Th1: 'z5' };
// ile nici z korzenia do nerwu (grubość na rysunku); bez wpisu 1
const ILE = { 'C5>pach': 2, 'C6>ms': 2, 'C5>ms': 1, 'C7>prom': 2, 'C8>lok': 2, 'C6>prom': 1, 'C7>po': 2, 'C8>po': 1, 'C6>nadl': 1, 'C5>nadl': 1, 'Th1>lok': 1 };
const PRZED = ['pb', 'ms', 'po'], TYL = ['pach', 'prom', 'podl', 'pgrz'];
function droga(k, c) {
  const pien = { C5: 'pg', C6: 'pg', C7: 'ps', C8: 'pd', Th1: 'pd' }[k];
  const r = 'C5C6C7'.includes(k) ? [k, k + 'b'] : [k];
  if (c === 'grzb') return ['C5', 'C5b', 'grzb']; if (c === 'dlugi') return [k, 'dl' + k, 'dlugi'];
  if (c === 'podob') return [...r, 'pg', 'podob']; if (c === 'nadl') return [...r, 'pg', 'nadl'];
  if (TYL.includes(c)) return [...r, pien, pien + 't', 'pt', ...(c === 'pach' || c === 'prom' ? [c] : [c])];
  if (c === 'po') return pien === 'pd' ? [k, 'pd', 'pdp', 'pp_', 'pp2', 'poP', 'po'] : [...r, pien, pien + 'p', 'pb_', 'poB', 'po'];
  if (c === 'pb' || c === 'ms') return [...r, pien, pien + 'p', 'pb_', c];
  if (c === 'lok' && k === 'C7') return ['C7', 'C7b', 'ps', 'psp', 'pb_', 'lokC7', 'lok'];
  return [k, 'pd', 'pdp', 'pp_', ...(c === 'pp' ? [] : ['pp2']), c];
}
export function nici() {
  const N = []; let nr = 0;
  for (const c in NERWY) for (const k of NERWY[c].seg) { const ile = ILE[k + '>' + c] || 1; for (let i = 0; i < ile; i++) N.push({ id: `${k}-${c}${i || ''}`, cel: c, korzen: k, nr: nr++, ton: TON[k], droga: droga(k, c), war: c === 'dlugi' ? -2 : TYL.includes(c) ? -1 : 1 }); }
  return N;
}
export function odcinki() {
  const X0 = 98, K = { C5: 200, C6: 292, C7: 402, C8: 518, Th1: 604 };
  return {
    C5b: { os: [[244, K.C5 + 4], [304, 216]], kol: ['grzb', 'podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl'] },
    C6b: { os: [[244, K.C6 - 6], [304, 266]], kol: ['nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz'] },
    C7b: { os: [[244, K.C7 - 1], [304, K.C7 - 2]], kol: ['pb', 'ms', 'po', 'lok', 'prom', 'podl', 'pgrz'] },
    C5: { os: [[X0, K.C5], [192, K.C5 + 1]], kol: ['grzb', 'podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'dlugi'] },
    C6: { os: [[X0, K.C6], [192, K.C6 - 1]], kol: ['nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz', 'dlugi'] },
    C7: { os: [[X0, K.C7], [192, K.C7]], kol: ['pb', 'ms', 'po', 'lok', 'prom', 'podl', 'pgrz', 'dlugi'] },
    C8: { os: [[X0, K.C8], [214, K.C8 + 4], [300, 538]], kol: ['prom', 'pgrz', 'po', 'lok', 'skp', 'skr', 'pp'] },
    Th1: { os: [[X0, K.Th1], [214, K.Th1 - 4], [300, 584]], kol: ['prom', 'po', 'lok', 'skp', 'skr', 'pp'] },
    pg: { os: [[366, 240], [446, 243]], kol: ['podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz'] },
    ps: { os: [[366, 400], [446, 399]], kol: ['pb', 'ms', 'po', 'lok', 'prom', 'podl', 'pgrz'] },
    pd: { os: [[366, 562], [446, 564]], kol: ['prom', 'pgrz', 'po', 'lok', 'skp', 'skr', 'pp'] },
    pgp: { os: [[530, 238], [576, 240]], kol: ['pb', 'ms', 'po'] }, pgt: { os: [[522, 286], [572, 326]], kol: ['pach', 'prom', 'podl', 'pgrz'] },
    psp: { os: [[522, 370], [572, 320]], kol: ['pb', 'ms', 'po', 'lok'] }, pst: { os: [[530, 411], [576, 410]], kol: ['prom', 'podl', 'pgrz'] },
    pdt: { os: [[524, 528], [574, 480]], kol: ['prom', 'pgrz'] }, pdp: { os: [[530, 574], [576, 582]], kol: ['po', 'lok', 'skp', 'skr', 'pp'] },
    pb_: { os: [[670, 252], [776, 252]], kol: ['pb', 'ms', 'po', 'lok'] }, pt: { os: [[670, 396], [744, 392]], kol: ['pach', 'prom', 'podl', 'pgrz'] }, pp_: { os: [[640, 592], [700, 594]], kol: ['po', 'lok', 'skp', 'skr', 'pp'] }, pp2: { os: [[748, 588], [800, 588]], kol: ['po', 'lok', 'skp', 'skr'] },
    ms: { os: [[880, 200], [940, 178], [1000, 170]], kol: ['C5-ms', 'C6-ms', 'C6-ms1', 'C7-ms'] },
    pach: { os: [[850, 346], [930, 288], [1000, 268]] }, prom: { os: [[846, 386], [930, 376], [1000, 372]] },
    poB: { os: [[862, 344], [896, 404]], kol: ['C5-po', 'C6-po', 'C7-po', 'C7-po1'] }, poP: { os: [[866, 552], [896, 524]], kol: ['C8-po', 'Th1-po'] },
    po: { os: [[952, 480], [1000, 478]], kol: ['C5-po', 'C6-po', 'C7-po', 'C7-po1', 'C8-po', 'Th1-po'] },
    lokC7: { os: [[856, 412], [884, 500]] }, lok: { os: [[930, 576], [1000, 575]], kol: ['C7-lok', 'C8-lok', 'C8-lok1', 'Th1-lok'] },
    skp: { os: [[886, 620], [940, 634], [1000, 638]] }, skr: { os: [[880, 636], [940, 678], [1000, 694]] },
    grzb: { os: [[322, 176], [350, 142]] }, podob: { os: [[480, 190], [506, 142]] }, nadl: { os: [[512, 208], [590, 182], [636, 142]] }, pb: { os: [[814, 212], [838, 176], [846, 142]] },
    dlC5: { os: [[262, 304], [296, 392]] }, dlC6: { os: [[254, 352], [294, 440]] }, dlC7: { os: [[250, 460], [292, 530]] }, dlugi: { os: [[316, 640], [322, 724]] },
    pp: { os: [[712, 638], [722, 680], [723, 724]] }, podl: { os: [[790, 470], [806, 560], [818, 680], [820, 724]] }, pgrz: { os: [[812, 452], [862, 540], [918, 640], [944, 724]] },
  };
}
/** nazwy biegnące wzdłuż nici: odcinek, strona (−1 nad, 1 pod), tekst */
const RZEKI = [['pg', -1, 'pień górny'], ['ps', -1, 'pień środkowy'], ['pd', 1, 'pień dolny'], ['pb_', -1, 'pęczek boczny'], ['pt', -1, 'pęczek tylny'], ['pp_', 1, 'pęczek przyśrodkowy', -42]];
const NAPISY = { ms: [1032, 170], pach: [1032, 268], prom: [1032, 372], po: [1032, 478], lok: [1032, 575], skp: [1032, 638], skr: [1032, 694], grzb: [350, 116, 'middle'], podob: [506, 116, 'middle'], nadl: [636, 116, 'middle'], pb: [846, 116, 'middle'], dlugi: [322, 762, 'middle'], pp: [676, 762, 'middle'], podl: [828, 762, 'middle'], pgrz: [980, 762, 'middle'] };
const DLUGIE = ['ms', 'pach', 'prom', 'po', 'lok', 'skp', 'skr'];
/** przekrój nerwu na końcu nici: tyle punktów, ile nici, w odcieniach korzeni – widać skład nerwu */
export function przekroj(r, x, y, tony, R) {
  const n = tony.length, U = n === 1 ? [[0, 0]] : n <= 6 ? Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + i / n * 2 * Math.PI, q = n === 2 ? 4.4 : n === 3 ? 4.8 : n === 4 ? 5.2 : 5.9; return [Math.cos(a) * q, Math.sin(a) * q]; }) : [[0, 0], ...Array.from({ length: n - 1 }, (_, i) => { const a = i / (n - 1) * 2 * Math.PI; return [Math.cos(a) * 6.8, Math.sin(a) * 6.8]; })];
  const sk = R / 9.8, pr = Math.max(2.3, R * .25); const g = el('g', { class: 'przekroj', transform: `translate(${x} ${y})` }, r); el('circle', { r: R + 3.2, fill: '#fff', filter: 'url(#f-cien)' }, g); el('circle', { r: R + 1.6, fill: '#FBF3DF', stroke: '#B98A2C', 'stroke-width': 1.5 }, g);
  U.forEach((u, i) => el('circle', { cx: u[0] * sk * 1.02, cy: u[1] * sk * 1.02, r: pr, class: 'pk-' + tony[i] }, g)); return g;
}
export function rysuj(host) {
  const svg = el('svg', { viewBox: '0 -13 1280 800', class: 'schemat splot', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': 'Schemat splotu ramiennego lewego od przodu' }, host); definicje(svg);
  const S = new Nici(svg, { szer: 5.4, przerwa: .3, odcinki: odcinki(), nici: nici() }), O = S.o.odcinki;
  const tlo = el('g', { class: 'tlo-schematu' }, svg), Y = [200, 292, 402, 518, 604];
  // rdzeń kręgowy: ametystowy słup, segmenty podpisane na nim
  const rdz = el('g', { filter: 'url(#f-cien2)' }, tlo); el('path', { d: 'M40 92C40 76 108 76 108 92L108 704C108 720 40 720 40 704Z', fill: 'url(#g-ametyst)' }, rdz); el('path', { d: 'M58 88C64 84 72 84 74 90L74 706C72 712 62 712 58 706Z', fill: '#fff', opacity: .16 }, rdz);
  for (let i = 0; i < 4; i++) el('path', { d: `M41 ${(Y[i] + Y[i + 1]) / 2}q33 9 66 0`, stroke: '#fff', 'stroke-opacity': .45, fill: 'none', 'stroke-width': 1.2 }, tlo);
  S.rysuj(el('g', {}, svg)); svg.appendChild(tlo);
  // tętnica pachowa: przed pęczkiem tylnym, za widełkami nerwu pośrodkowego
  const t = el('g', { class: 'tetnica tlem' }); svg.querySelector('[data-w="1"]').before(t); const TP = sciezkaT([[596, 512], [680, 494], [800, 496], [920, 520], [1010, 540]]);
  el('linearGradient', { id: 'g-tzanik', x1: 0, x2: 1 }, svg.querySelector('defs')).innerHTML = '<stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".08" stop-color="#fff" stop-opacity=".12"/><stop offset=".3" stop-color="#fff"/><stop offset=".72" stop-color="#fff"/><stop offset=".93" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>';
  el('mask', { id: 'm-tet', maskUnits: 'userSpaceOnUse', x: 590, y: 440, width: 430, height: 140 }, svg.querySelector('defs')).innerHTML = '<rect x="590" y="440" width="430" height="140" fill="url(#g-tzanik)"/>';
  const tt = el('g', { mask: 'url(#m-tet)' }, t); for (const [w, c, o] of [[46, '#A94A5C', .22], [43, '#F3C9CE', .92], [30, '#F9DDE0', .9], [13, '#FFF4F4', .8]]) el('path', { d: TP, fill: 'none', stroke: c, 'stroke-width': w, opacity: o, transform: w < 30 ? 'translate(0 -6)' : null }, tt);
  el('path', { id: 'p-tet', d: sciezkaT([[596, 517], [680, 499], [800, 501], [920, 525]]), fill: 'none' }, t); const nt = el('text', { class: 'nap-os', style: 'fill:#9A4453;font-weight:500' }, t); el('textPath', { href: '#p-tet', startOffset: '20%' }, nt).textContent = 'tętnica pachowa';
  // korzenie – podpisy na rdzeniu
  const kg = el('g', { class: 'korzenie' }, svg); Y.forEach((y, i) => { const g = el('g', { class: 'cel korzen', 'data-korzen': KORZENIE[i], tabindex: 0, role: 'button' }, kg); el('rect', { x: 34, y: y - 26, width: 80, height: 52, class: 'traf' }, g); const q = el('text', { x: 70, y: y + 6, 'text-anchor': 'middle', class: 'nap-kor' }, g); q.innerHTML = KORZENIE[i][0] === 'T' ? 'Th<tspan dy="4" font-size="12">1</tspan>' : `C<tspan dy="4" font-size="12">${KORZENIE[i][1]}</tspan>`; });
  // nazwy jak rzeki
  const rz = el('g', { class: 'rzeki' }, svg); for (const [id, b, txt, dx = 0] of RZEKI) { const g = el('g', { class: 'cel odcinek', 'data-odcinek': id, tabindex: 0, role: 'button' }, rz), d = S.wzdluz(id, b, b < 0 ? 8 : 19); const q = O[id], a = q.P[0], z = q.P[q.P.length - 1], dl = Math.hypot(z[0] - a[0], z[1] - a[1]), k = Math.atan2(z[1] - a[1], z[0] - a[0]) * 180 / Math.PI, m = S.punkt(id, .5, b, b < 0 ? 8 : 19); m.x += dx; el('text', { x: m.x, y: m.y, 'text-anchor': 'middle', transform: `rotate(${Math.round(k * 10) / 10} ${m.x} ${m.y})`, class: 'nap-os obrys' }, g).textContent = txt; }
  const lin = el('g', { class: 'linijka' }, svg); for (const [a, b, t] of [[112, 330, 'korzenie'], [330, 486, 'pnie'], [486, 616, 'części'], [616, 846, 'pęczki'], [846, 1016, 'nerwy']]) { el('text', { x: (a + b) / 2, y: 84, 'text-anchor': 'middle', class: 'nap-cz' }, lin).textContent = t; if (a > 112) el('path', { d: `M${a} 70V92` }, lin); }
  // nerwy: przekrój na końcu i nazwa
  const ng = el('g', { class: 'nerwy' }, svg);
  for (const c in NERWY) {
    const g = el('g', { class: 'cel nerw' + (DLUGIE.includes(c) ? ' dlugi' : ' krotki'), 'data-cel': c, tabindex: 0, role: 'button', 'aria-label': NERWY[c].pl }, ng), q = O[c], k = q.P[q.P.length - 1], T = q.N.map(n => n.ton).sort(), [x, y, kot] = NAPISY[c], dl = DLUGIE.includes(c);
    const R = [0, 4.4, 6.6, 8.6, 11.2, 13.6, 16.4][T.length] || 16.4; przekroj(g, k[0] + (dl ? 5 : 0), k[1], T, R);
    if (dl) { el('text', { x, y: y - 1, class: 'nap' }, g).textContent = NERWY[c].pl.replace('n. skórny przyśrodkowy', 'n. skórny przyśr.'); el('text', { x, y: y + 17, class: 'nap-la' }, g).textContent = NERWY[c].la; el('rect', { x: 985, y: y - 26, width: 285, height: 54, class: 'traf' }, g); }
    else { el('text', { x, y, 'text-anchor': kot, class: 'nap-m' }, g).textContent = NERWY[c].pl; el('rect', { x: x - 72, y: y > 400 ? y - 50 : y - 18, width: 144, height: 56, class: 'traf' }, g); }
  }
  // niewidoczne, szerokie pola dotyku wzdłuż nici
  const tr = el('g', { class: 'pola' }); svg.querySelector('.korzenie').before(tr); for (const c in NERWY) for (const id of new Set(S.o.nici.filter(n => n.cel === c).flatMap(n => n.droga.slice(-1)))) el('path', { d: S.wzdluz(id, 0, 0), class: 'traf-l', 'data-cel': c, 'stroke-width': Math.max(26, O[id].szer + 12) }, tr);
  return { svg, S };
}
function sciezkaT(P) { let s = `M${P[0]}`; const Q = [P[0], ...P, P[P.length - 1]]; for (let i = 1; i < Q.length - 2; i++) { const [a, b, c, d] = [Q[i - 1], Q[i], Q[i + 1], Q[i + 2]]; s += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } return s; }
