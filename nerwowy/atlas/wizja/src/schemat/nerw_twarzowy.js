// Drzewko nerwu twarzowego (VII), prawego, widok z boku. Treść: Bochenek, obwodowy, s. 212–220, ryc. 107–109.
// Pień to trzy rodzaje nici: ruch (malina), czucie i smak (chaber), przywspółczulne (pomarańcz). Widać, które włókna odchodzą w której gałęzi i co zostaje.
import { Nici, definicje, el } from './nici.js'; import { pierscien, zwoj, wrzeciono, kropla, platek, kolbka, defZnakow, napis } from './znaki.js';
/** co widać po przecięciu (Bochenek, s. 219–220) – klucz: cel nici */
export const SKUTKI = {
  skal: ['gruczol', 'sucho w nosie po tej stronie, słabszy węch'], strzem: ['ruch', 'dźwięki są zbyt głośne, zwłaszcza niskie'], struna: ['czucie', 'brak smaku z przodu języka (dotyk zostaje – czuje go n. językowy)'],
  twarz: ['ruch', 'oko się nie zamyka, kąt ust opada, policzek wydyma się przy dmuchaniu'],
};
export const GALEZIE = {
  skal: { pl: 'nerw skalisty większy', la: 'nervus petrosus major', gr: 'w kanale', opis: 'Od kolanka przez rozwór kanału i otwór poszarpany do kanału skrzydłowego; razem z n. skalistym głębokim tworzy n. kanału skrzydłowego i dochodzi do zwoju skrzydłowo-podniebiennego.', przyw: ['gruczoł łzowy', 'gruczoły nosowe i podniebienne'], czucie: ['błona śluzowa tylnej części jamy nosowej i podniebienia'], str: '215–216' },
  strzem: { pl: 'nerw strzemiączkowy', la: 'nervus stapedius', gr: 'w kanale', opis: 'Od odcinka zstępującego, przy wyniosłości piramidowej jamy bębenkowej.', ruch: ['m. strzemiączkowy'], str: '216' },
  struna: { pl: 'struna bębenkowa', la: 'chorda tympani', gr: 'w kanale', opis: 'Odgałęzia się kawałek przed otworem rylcowo-sutkowym i zawraca w górę do ucha środkowego; tam mija kowadełko (odnogę długą) i młoteczek (rękojeść), z czaszki wydostaje się szczeliną skalisto-bębenkową, a w dole podskroniowym dołącza do nerwu językowego.', czucie: ['smak z przednich 2/3 języka'], przyw: ['ślinianka podżuchwowa', 'ślinianka podjęzykowa', 'gruczoły językowe'], str: '216–217' },
  uszny: { pl: 'nerw uszny tylny', la: 'nervus auricularis posterior', gr: 'po wyjściu', opis: 'Tuż za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku górze i ku tyłowi. Gałąź uszna i gałąź potyliczna.', ruch: ['mięśnie małżowiny usznej', 'brzusiec potyliczny m. potyliczno-czołowego'], str: '217–218' },
  dwub: { pl: 'gałąź dwubrzuścowa', la: 'ramus digastricus', gr: 'po wyjściu', opis: 'Ku dołowi; oddaje gałąź rylcowo-gnykową i gałąź łączącą z n. językowo-gardłowym.', ruch: ['brzusiec tylny m. dwubrzuścowego', 'm. rylcowo-gnykowy'], str: '218' },
  skron: { pl: 'gałęzie skroniowe', la: 'rami temporales', gr: 'splot przyuszniczy, gałąź górna', ruch: ['m. uszny przedni i częściowo górny', 'brzusiec czołowy m. potyliczno-czołowego', 'górna część m. okrężnego oka', 'm. marszczący brwi'], str: '218' },
  jarz: { pl: 'gałęzie jarzmowe', la: 'rami zygomatici', gr: 'splot przyuszniczy, gałąź górna', ruch: ['boczna i dolna część m. okrężnego oka', 'm. jarzmowy większy i mniejszy'], str: '218' },
  polic: { pl: 'gałęzie policzkowe', la: 'rami buccales', gr: 'splot przyuszniczy, gałąź górna', ruch: ['m. policzkowy', 'mięśnie nosa i wargi górnej'], str: '218–219' },
  brzez: { pl: 'gałąź brzeżna żuchwy', la: 'ramus marginalis mandibulae', gr: 'splot przyuszniczy, gałąź dolna', ruch: ['m. obniżacz wargi dolnej', 'm. bródkowy'], str: '219' },
  szyi: { pl: 'gałąź szyi', la: 'ramus colli', gr: 'splot przyuszniczy, gałąź dolna', ruch: ['m. szeroki szyi'], str: '219' },
};
const M = (cel, n, d) => Array.from({ length: n }, (_, i) => ({ id: `m-${cel}-${i}`, cel, ton: 'ruch', nr: i, war: 2, droga: ['jr', 'kol', 'mR', 'mR2', 'pw', ...d(i)] }));
const POS = (cel, ton, n, d) => Array.from({ length: n }, (_, i) => ({ id: `${ton[0]}-${cel}-${i}`, cel, ton, nr: i, war: 2, droga: [ton === 'czucie' ? 'jc' : 'jp', 'pos', 'pw', ...d(i)] }));
export function nici() {
  const kan = ['pw', 'gen', 'zst1'], d1 = ['gen', 'zst1', 'zst2', 'zst3', 'otw'];
  return [
    ...POS('skal', 'przyw', 2, i => ['skal', 'skal2', 'skz']), ...POS('skal', 'czucie', 1, i => ['skal', 'skal2', 'skz']),
    ...POS('struna', 'czucie', 2, i => ['gen', 'zst1', 'zst2', 'zst3', 'str1', 'str2', 'jez', 'jezS']), ...POS('struna', 'przyw', 2, i => ['gen', 'zst1', 'zst2', 'zst3', 'str1', 'str2', 'jez', 'jezZ']),
    ...M('strzem', 1, () => ['gen', 'zst1', 'strz']),
    ...M('skron', 2, () => [...d1, 'pien', 'gora', 'skron']), ...M('jarz', 2, () => [...d1, 'pien', 'gora', 'jarz']), ...M('polic', 2, () => [...d1, 'pien', 'gora', 'polic']),
    ...M('brzez', 1, () => [...d1, 'pien', 'dol', 'brzez']), ...M('szyi', 1, () => [...d1, 'pien', 'dol', 'szyi']),
    ...M('dwub', 2, i => [...d1, 'dwub', i ? 'dw2' : 'dw1']), ...M('uszny', 2, i => [...d1, 'uszny', i ? 'usz2' : 'usz1']),
  ];
}
const PNIA = ['skal', 'struna', 'strzem', 'skron', 'jarz', 'polic', 'brzez', 'szyi', 'dwub', 'uszny'];
export function odcinki() {
  const k = PNIA;
  return {
    jr: { os: [[148, 292], [136, 246], [112, 196]], kol: k, ciasno: .3, sila: .4 }, kol: { os: [[98, 158], [112, 132], [138, 136], [160, 164]], kol: k, ciasno: .3, sila: .5 }, mR: { os: [[190, 226], [222, 280], [252, 300]], kol: k, ciasno: .42 }, mR2: { os: [[286, 304], [316, 296]], kol: k, ciasno: .8 },
    jc: { os: [[212, 184], [230, 206]], kol: k, ciasno: .8 }, jp: { os: [[196, 236], [220, 242]], kol: k, ciasno: .8 }, pos: { os: [[262, 252], [312, 238]], kol: ['p-skal', 'skal', 'struna'], ciasno: 1 },
    pw: { os: [[384, 244], [440, 226], [472, 218]], kol: k }, gen: { os: [[552, 240], [562, 262], [556, 290]], kol: k, sila: .5 },
    zst1: { os: [[540, 322], [530, 344]], kol: k }, zst2: { os: [[512, 396], [506, 436]], kol: k }, zst3: { os: [[502, 466], [501, 492]], kol: k }, otw: { os: [[502, 548], [510, 584]], kol: k },
    skal: { os: [[580, 178], [660, 166]], kol: ['p-skal-0', 'p-skal-1', 'c-skal-0'] }, skal2: { os: [[720, 164], [860, 164]], kol: ['p-skal-0', 'p-skal-1', 'c-skal-0'] }, skz: { os: [[906, 164], [924, 164]], kol: ['p-skal-0', 'p-skal-1', 'c-skal-0'] },
    strz: { os: [[588, 372], [612, 372], [634, 368]], sila: .5 },
    str1: { os: [[556, 484], [588, 436], [634, 408]], kol: ['c-struna-0', 'c-struna-1', 'p-struna-0', 'p-struna-1'], sila: .5 }, str2: { os: [[700, 396], [760, 400]], kol: ['c-struna-0', 'c-struna-1', 'p-struna-0', 'p-struna-1'] }, jez: { os: [[812, 412], [858, 430]], kol: ['c-struna-0', 'c-struna-1', 'p-struna-0', 'p-struna-1'] },
    jezS: { os: [[920, 420], [1000, 384]] }, jezZ: { os: [[900, 456], [922, 466]] },
    pien: { os: [[578, 648], [650, 658], [700, 652]], kol: k }, gora: { os: [[762, 632], [806, 612]], kol: k }, dol: { os: [[762, 672], [806, 690]], kol: k },
    skron: { os: [[884, 566], [1000, 548]] }, jarz: { os: [[884, 602], [1000, 597]] }, polic: { os: [[884, 641], [1000, 646]] }, brzez: { os: [[884, 698], [1000, 695]] }, szyi: { os: [[876, 728], [1000, 744]] },
    dwub: { os: [[530, 658], [534, 684]], kol: k }, dw1: { os: [[554, 706], [566, 726]] }, dw2: { os: [[508, 706], [492, 726]] },
    uszny: { os: [[462, 622], [424, 626]], kol: k }, usz1: { os: [[382, 598], [370, 566]] }, usz2: { os: [[354, 640], [318, 626]] },
  };
}
export function rysuj(host) {
  const svg = el('svg', { viewBox: '0 0 1280 800', class: 'schemat drzewko', preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': 'Rozgałęzienia prawego nerwu twarzowego widziane z boku' }, host), D = definicje(svg); defZnakow(D);
  const S = new Nici(svg, { szer: 4.1, przerwa: .25, krok: 4, odcinki: odcinki(), nici: nici() }), O = S.o.odcinki;
  D.insertAdjacentHTML('beforeend', '<linearGradient id="g-kosc" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#FDFBFF"/><stop offset=".55" stop-color="#EFE8F8"/><stop offset="1" stop-color="#D9CCEC"/></linearGradient><filter id="f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>');
  const t = el('g', { class: 'tlo-schematu' }, svg), plyta = (d, f) => { const g = el('g', { filter: 'url(#f-cien2)' }, t); el('path', { d, fill: f, stroke: '#fff', 'stroke-width': 3.2, 'stroke-linejoin': 'round' }, g); el('path', { d, fill: 'none', stroke: '#C2B0DE', 'stroke-width': 1 }, t); };
  // most – szkiełko z przekrojem, prawa połowa; linia pośrodkowa z lewej
  plyta('M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z', 'url(#g-porc)'); el('path', { d: 'M52 122V392', stroke: '#B9A6DA', 'stroke-width': 1.3, 'stroke-dasharray': '1 5', 'stroke-linecap': 'round' }, t);
  // kość skroniowa: płyta porcelany z wyżłobionym kanałem i jamą bębenkową
  const KO = 'M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z'; plyta(KO, 'url(#g-kosc)');
  el('path', { d: 'M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z', fill: '#E1D5F1', filter: 'url(#f-wglab)' }, t);
  el('clipPath', { id: 'c-kosc' }, D).innerHTML = `<path d="${KO}"/>`; const OS = S.osDrogi(['pw', 'gen', 'zst1', 'zst2', 'zst3', 'otw']); el('path', { d: OS.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''), fill: 'none', stroke: '#D0C0E8', 'stroke-width': 106, 'stroke-linejoin': 'round', filter: 'url(#f-wglab)', 'clip-path': 'url(#c-kosc)' }, t);
  el('path', { d: 'M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z', fill: 'url(#g-porc)', opacity: .92, stroke: '#fff', 'stroke-width': 2, filter: 'url(#f-cien2)' }, t);   // ślinianka przyuszna
  const obcy = el('g', { class: 'obcy' }, t); for (const [w, c] of [[17, '#A995CE'], [14.5, '#E6DDF3'], [5, '#FFFFFF']]) el('path', { d: 'M868 300C862 350 868 400 902 422C934 440 966 424 1004 398', fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', opacity: w < 6 ? .8 : 1, transform: w < 6 ? 'translate(-2 -2)' : null }, obcy);
  const tyl = el('g', {}, svg), nit = el('g', {}, svg), przod = el('g', {}, svg), nap = el('g', { class: 'napisy' }, svg), pol = el('g', { class: 'pola' }, svg);
  const jad = el('g', { class: 'jadra' }, tyl); zwoj(jad, 150, 306, 25, 'ruch', { sp: .7, kat: -20 }); zwoj(jad, 124, 166, 12, 'zwoj', { sp: .95 });
  // za zwojami: linia przerywana; n. skalisty głęboki (współczulny) dołącza w kanale skrzydłowym
  const zaz = el('g', {}, nit), nitka = (d, ton, cel, dash) => { const g = el('g', { class: `nic ton-${ton}${dash ? ' zazwojowe' : ''}`, 'data-cel': cel }, zaz); if (!dash) el('path', { class: 'nb', d, 'stroke-width': 4.6 }, g); el('path', { class: 'ns', d, 'stroke-width': dash ? 3.3 : 3 }, g); if (!dash) el('path', { class: 'nj', d, 'stroke-width': 1.1 }, g); return g; };
  const dod = [nitka('M752 268C768 214 786 180 836 176L922 175', 'wspol', 'skal'), nitka('M922 170C962 188 982 222 1002 228', 'czucie', 'skal'), nitka('M950 156C976 138 988 124 1002 121', 'przyw', 'skal', 1), nitka('M954 166C976 170 988 174 1002 175', 'przyw', 'skal', 1), nitka('M950 466C970 466 984 456 1002 453', 'przyw', 'struna', 1), nitka('M948 474C968 484 984 498 1002 502', 'przyw', 'struna', 1)];
  S.rysuj(nit);
  for (const p of [[356, 250, -17, 88, 8], [502, 556, 88, 74, 8], [734, 164, 0, 17, 5.5], [812, 166, 0, 22, 5.5], [724, 397, 4, 20, 5.5]]) pierscien(tyl, przod, ...p);
  zwoj(przod, 574, 214, 27, 'czucie', { kr: .76, kat: 42, sp: .74 }); zwoj(przod, 938, 164, 19, 'pw'); zwoj(przod, 936, 470, 15, 'pw'); zwoj(przod, 204, 174, 14, 'czucie', { sp: .8, kat: 30 }); zwoj(przod, 182, 232, 13, 'pw', { sp: .8, kat: 10 });
  // końce: narządy
  kropla(przod, 1016, 122, .82); kropla(przod, 1016, 176, .82); platek(przod, 1016, 229, .86); platek(przod, 1016, 382, .86); kropla(przod, 1016, 454, .82); kropla(przod, 1016, 504, .82); for (const [x, y, k] of [[1012, 548, 90], [1012, 597, 90], [1012, 646, 90], [1012, 695, 90], [1012, 744, 90], [648, 367, 90], [570, 738, 24], [487, 738, -24], [366, 552, -16], [304, 621, -72]]) wrzeciono(przod, x, y, .8, k);
  // napisy
  const N = (x, y, kl, tx, kot, cel, a) => { const e = napis(nap, x, y, kl, tx, kot, a); if (cel) { e.dataset.cel = cel; e.classList.add('cel-n'); } return e; };
  N(1040, 127, 'nap-m ciemny', 'gruczoł łzowy', null, 'skal'); N(1040, 181, 'nap-m ciemny', 'gruczoły nosa i podniebienia', null, 'skal'); N(1040, 234, 'nap-m ciemny', 'błona śluzowa nosa i podniebienia', null, 'skal'); N(1040, 387, 'nap-m ciemny', 'smak: przednie 2/3 języka', null, 'struna'); N(1040, 459, 'nap-m ciemny', 'ślinianka podżuchwowa', null, 'struna'); N(1040, 509, 'nap-m ciemny', 'ślinianka podjęzykowa', null, 'struna');
  for (const [y, c, a, b] of [[548, 'skron', 'gg. skroniowe', 'czoło, m. okrężny oka u góry'], [597, 'jarz', 'gg. jarzmowe', 'm. okrężny oka, mm. jarzmowe'], [646, 'polic', 'gg. policzkowe', 'm. policzkowy, nos, warga górna'], [695, 'brzez', 'g. brzeżna żuchwy', 'warga dolna, m. bródkowy'], [744, 'szyi', 'g. szyi', 'm. szeroki szyi']]) { N(1040, y - 2, 'nap', a, null, c); N(1040, y + 15, 'nap-m', b, null, c); }
  N(790, 140, 'nap', 'n. skalisty większy', 'middle', 'skal'); 
  N(922, 112, 'nap-cz', ['zwój skrzydłowo-', 'podniebienny'], 'middle'); N(744, 290, 'nap-cz', 'n. skalisty głęboki', 'middle'); N(884, 314, 'nap-cz', 'n. językowy', 'start');
  N(798, 385, 'nap', 'struna bębenkowa', 'middle', 'struna', { transform: 'rotate(4 798 385)' }); N(918, 502, 'nap-cz', 'zwój podżuchwowy', 'middle'); 
  N(650, 346, 'nap', 'n. strzemiączkowy', 'middle', 'strzem', { style: 'font-size:14.5px' }); N(676, 464, 'nap-cz', 'jama bębenkowa', 'middle'); N(612, 236, 'nap-cz', 'zwój kolanka', 'start');
  N(338, 338, 'nap-cz', ['otwór słuchowy', 'wewnętrzny'], 'middle'); N(560, 566, 'nap-cz', 'otwór rylcowo-sutkowy', 'start'); N(740, 716, 'nap-cz', 'splot przyuszniczy', 'middle'); N(470, 132, 'nap-cz', 'kość skroniowa', 'middle'); N(68, 384, 'nap-cz', 'most');
  N(436, 666, 'nap', 'n. uszny tylny', 'end', 'uszny'); N(588, 772, 'nap-m ciemny', ['m. dwubrzuścowy,', 'brzusiec tylny'], 'middle', 'dwub', { wys: 15, y: 766 }); N(476, 766, 'nap-m ciemny', ['m. rylcowo-', '-gnykowy'], 'middle', 'dwub', { wys: 15 }); N(508, 692, 'nap', 'g. dwubrzuścowa', 'end', 'dwub');
  // legenda = trzy jądra, z których biorą się barwy
  const L = el('g', { class: 'legenda' }, nap); [['ruch', 'jądro n. twarzowego', 'ruch'], ['czucie', 'jądro pasma samotnego', 'czucie i smak'], ['pw', 'jądro ślinowe górne', 'gruczoły (przywspółczulne)'], ['zwoj', 'jądro n. odwodzącego', 'włókna ruchowe okrążają je']].forEach(([b, a, c], i) => { zwoj(L, 58, 444 + i * 41, 8.5, b, { sp: 1 }); napis(L, 77, 442 + i * 41, 'nap-m ciemny', a); napis(L, 77, 458 + i * 41, 'nap-m', c); });
  // pola dotyku
  for (const c in GALEZIE) for (const id of new Set(S.o.nici.filter(n => n.cel === c).flatMap(n => n.droga.slice(c === 'struna' ? -4 : c === 'skal' ? -3 : c === 'uszny' || c === 'dwub' ? -2 : -1)))) if (O[id]) el('path', { d: S.wzdluz(id, 0, 0), class: 'traf-l', 'data-cel': c, 'stroke-width': 30 }, pol);
  return { svg, S, O, dod };
}
