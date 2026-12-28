// Droga korowo-rdzeniowa (piramidowa) – „droga przez piętra”. Treść: Bochenek, ośrodkowy, s. 104–108, 239, 391, 413, ryc. 80–82.
// Nici liczą: 20 nici drogi bocznej (kończą się 11 : 4 : 5, czyli 55%, 20% i 25%) i 3 nici drogi przedniej (ok. 13% całości – w granicach 10–20%).
import { Nici, definicje, el, sciezka } from './nici.js'; import { PRZEKROJE, przekroj, defPrzekrojow, zamk } from './przekroje.js'; import { polkule, naKorze, JADRA } from './polkule.js'; import { zwoj, wrzeciono, defZnakow, napis } from './znaki.js';
const CX = 392, SK = .62, KAT = .37;
export const PIETRA = ['kora', 'srod', 'most', 'oliw', 'skrz', 'szyj', 'pier', 'ledz'];
const Y = { kora: 202, srod: 350, most: 416, oliw: 483, skrz: 554, szyj: 627, pier: 690, ledz: 746 };
export const OPIS = {
  kora: ['Kora i torebka wewnętrzna', 'przekrój czołowy półkul', ['Większość włókien zaczyna się w **zakręcie przedśrodkowym**.', 'Przez **wieniec promienisty** schodzą do **torebki wewnętrznej** – w przedniej części jej tylnej odnogi.'], '104, 391'],
  srod: ['Śródmózgowie', 'na wysokości wzgórków górnych', ['Droga zajmuje **3/5 odnogi mózgu**.', 'Po obu jej stronach, w przyśrodkowej i bocznej 1/5, biegną włókna korowo-mostowe.'], '239'],
  most: ['Most', 'na wysokości wzgórka twarzowego', ['W części brzusznej wiązka rozdziela się na **pęczki podłużne**, między którymi leżą jądra mostu.'], '104, 159–161'],
  oliw: ['Rdzeń przedłużony', 'przez jądra oliwki', ['Włókna zbierają się z powrotem w jedną wiązkę – tworzy ona **piramidę** na przedniej powierzchni.'], '105'],
  skrz: ['Skrzyżowanie piramid', 'na granicy z rdzeniem kręgowym', ['**80–90%** włókien przechodzi na drugą stronę – to droga **boczna**.', '**10–20%** zostaje po swojej stronie – to droga **przednia**.', 'Uszkodzenie powyżej tego miejsca osłabia przeciwną stronę ciała, a w rdzeniu – tę samą.'], '105, 108'],
  szyj: ['Rdzeń, część szyjna', 'zgrubienie szyjne', ['Droga boczna leży w tylnej części sznura bocznego. Tu kończy się **55%** jej włókien.', 'Droga przednia leży przy szczelinie pośrodkowej; zwykle kończy się tutaj albo w części piersiowej.'], '106–107'],
  pier: ['Rdzeń, część piersiowa', '', ['Kończy się **20%** włókien drogi bocznej.', 'Od zewnątrz przykrywa ją droga rdzeniowo-móżdżkowa tylna.'], '106'],
  ledz: ['Rdzeń, część lędźwiowa', 'zgrubienie lędźwiowe', ['Zostało **25%** włókien. Droga boczna leży tu najbliżej powierzchni.', 'Jej koniec wypada zwykle na wysokości **trzeciego segmentu krzyżowego**.'], '106'],
};
const poz = (id, z, os = 'os') => { const o = PRZEKROJE[id][os]; return [CX + z * o[0] * SK, Y[id] + o[1] * SK * KAT]; };
export function dane() {
  const N = [], O = {}, pion = ([x, y], c, dl = 9) => ({ os: [[x, y - dl], [x, y + dl]], ciasno: c, sila: .46 });
  for (let i = 0; i < 23; i++) {
    const kon = i < 3 ? 'przod' : i < 14 ? 'szyj' : i < 18 ? 'pier' : 'ledz';      // 3 nieskrzyżowane; 11, 4 i 5 skrzyżowanych
    // na korze: kończyna dolna najbliżej szczeliny, wyżej tułów, bocznie kończyna górna
    const mie = kon === 'ledz' ? .30 + (i - 18) * .022 : kon === 'pier' ? .425 + (i - 14) * .022 : kon === 'szyj' ? .52 + (i - 3) * .022 : .78 + i * .022, a = naKorze(mie, 7), b = naKorze(mie, 24); O['k' + i] = { os: [[CX - a[0], Y.kora + a[1]], [CX - b[0], Y.kora + b[1]]], sila: .5 };
    N.push({ id: 'n' + i, nr: i, cel: kon, ton: kon === 'ledz' ? 'ruch3' : kon === 'pier' ? 'ruch2' : 'ruch', droga: ['k' + i, 'tor', 'srod', 'most', 'oliw', ...(kon === 'przod' ? ['skrzP', 'szyjP', ...(i === 0 ? ['pierP'] : [])] : ['skrzA', 'skrz', 'szyj', ...(kon === 'szyj' ? [] : ['pier']), ...(kon === 'ledz' ? ['ledz'] : [])])] });
  }
  const kol = N.map(n => n.id), rev = [...kol].reverse();
  O.tor = { os: [[CX - 62, Y.kora - 18], [CX - 53, Y.kora + 6], [CX - 47, Y.kora + 34]], kol: rev, ciasno: .66, sila: .5 };
  O.srod = { ...pion(poz('srod', -1), .82), kol: rev }; O.most = { ...pion(poz('most', -1), 1), kol: rev }; O.oliw = { ...pion(poz('oliw', -1), .62), kol: rev };
  const [ox, oy] = poz('oliw', -1); O.skrzA = { os: [[ox + 2, Y.skrz - 26], [CX - 10, Y.skrz - 6]], kol: rev, ciasno: .62 }; O.skrz = { os: [[CX + 10, Y.skrz + 7], [CX + 24, Y.skrz + 20]], kol: rev, ciasno: .62 }; O.skrzP = { os: [[ox + 6, Y.skrz + 2], [CX - 8, Y.skrz + 24]], kol, ciasno: .8 };
  O.szyj = { ...pion(poz('szyj', 1), .5), kol: rev }; O.pier = { ...pion(poz('pier', 1), .62), kol: rev }; O.ledz = { ...pion(poz('ledz', 1), 1), kol: rev }; O.szyjP = { ...pion(poz('szyj', -1, 'os2'), .8, 7), kol }; O.pierP = { ...pion(poz('pier', -1, 'os2'), 1, 6) };
  return { nici: N, odcinki: O };
}
export function rysuj(host) {
  const svg = el('svg', { viewBox: '0 0 1280 800', class: 'schemat pietra', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': 'Droga korowo-rdzeniowa przez piętra ośrodkowego układu nerwowego' }, host), D = definicje(svg); defZnakow(D); defPrzekrojow(D);
  D.insertAdjacentHTML('beforeend', '<linearGradient id="p-bok" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3B1E0"/><stop offset=".35" stop-color="#EDE5F7"/><stop offset=".6" stop-color="#DDD0EF"/><stop offset="1" stop-color="#B29DD6"/></linearGradient>');
  const S = new Nici(svg, { szer: 2.3, przerwa: .2, krok: 4, ...dane() }), stos = el('g', { class: 'stos' }, svg), E = {}; S.kaw = [];
  const kawalek = (r, od, doo) => { const g = el('g', { class: 'nici' }, r), c = el('g', { class: 'nici-cien' }, g); for (const n of S.o.nici) { const a = od.map(k => n.znacz[k]).find(Boolean), b = doo.map(k => n.znacz[k]).find(Boolean); if (!b && !doo.includes('*')) { continue; } const i0 = a ? Math.round((a[0] + a[1]) / 2) : 0, i1 = b ? Math.round((b[0] + b[1]) / 2) : n.P.length - 1; if (i1 - i0 < 2) continue; if (!a && od[0] !== '*') continue; const d = sciezka(n.P.slice(i0, i1 + 1)); el('path', { d, 'stroke-width': S.o.szer + 6 }, c); const e = el('g', { class: `nic ton-${n.ton}`, 'data-cel': n.cel }, g); el('path', { class: 'nb', d, 'stroke-width': S.o.szer + .5 }, e); el('path', { class: 'ns', d, 'stroke-width': S.o.szer - .8 }, e); el('path', { class: 'nj', d, 'stroke-width': S.o.szer * .26 }, e); S.kaw.push({ n, e, k: doo[0] }); } return g; };
  const plytka = id => { const g = el('g', { class: 'pietro', 'data-poziom': id, tabindex: 0, role: 'button', 'aria-label': OPIS[id][0] }, stos), t = `translate(${CX} ${Y[id]}) scale(${SK} ${SK * KAT})`, d = zamk(PRZEKROJE[id].obrys); el('path', { d, transform: `translate(${CX} ${Y[id] + 13}) scale(${SK * 1.05} ${SK * KAT * 1.12})`, fill: '#5A3E9A', opacity: .13, class: 'cien-p' }, g); el('path', { d, transform: `translate(${CX} ${Y[id] + 7}) scale(${SK} ${SK * KAT})`, fill: 'url(#p-bok)', stroke: '#A893CF', 'stroke-width': 1.6 }, g); przekroj(el('g', { transform: t }, g), id, { strona: ['szyj', 'pier', 'ledz', 'skrz'].includes(id) ? 1 : -1 }); return E[id] = g; };
  // neuron II: komórka w rogu przednim, korzeń brzuszny, mięsień
  const neuron2 = (id, x1, y1) => { const R = PRZEKROJE[id].rog, x = CX + R[0] * SK, y = Y[id] + R[1] * SK * KAT, g = el('g', { class: 'neuron2', 'data-cel': id }, stos), d = `M${x} ${y}C${x + 26} ${y + 16} ${x + 52} ${y1} ${x1 - 74} ${y1}L${x1 - 14} ${y1}`; const e = el('g', { class: 'nic ton-ruch3', 'data-cel': id }, g); el('path', { class: 'nb', d, 'stroke-width': 5.6 }, e); el('path', { class: 'ns', d, 'stroke-width': 4 }, e); el('path', { class: 'nj', d, 'stroke-width': 1.3 }, e); zwoj(g, x, y, 6.5, 'ruch', { sp: .8 }); wrzeciono(g, x1, y1, .82, 90); return g; };
  // malujemy od dołu: niższe szkiełko, nici nad nim, wyższe szkiełko…
  plytka('ledz'); neuron2('ledz', 566, 756); kawalek(stos, ['pier'], ['ledz']); plytka('pier'); neuron2('pier', 566, 701); kawalek(stos, ['szyj'], ['pier']); kawalek(stos, ['szyjP'], ['pierP']); plytka('szyj'); neuron2('szyj', 566, 640);
  kawalek(stos, ['skrzP'], ['szyjP']); kawalek(stos, ['skrz'], ['szyj']); plytka('skrz'); kawalek(stos, ['oliw'], ['skrzP']); kawalek(stos, ['oliw'], ['skrz']); plytka('oliw'); kawalek(stos, ['most'], ['oliw']); plytka('most'); kawalek(stos, ['srod'], ['most']); plytka('srod');
  const kg = E.kora = el('g', { class: 'pietro', 'data-poziom': 'kora', tabindex: 0, role: 'button', 'aria-label': OPIS.kora[0], filter: 'url(#f-cien2)' }, stos); polkule(el('g', { transform: `translate(${CX} ${Y.kora})` }, kg)); kawalek(stos, ['*'], ['srod']);
  return { svg, S, E, stos, Y, CX, SK, KAT, poz };
}
