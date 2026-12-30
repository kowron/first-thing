// Nerw twarzowy (VII), prawy, widok z boku. Bochenek, t. V, s. 212–220; do porównania ryc. 107–109 (s. 213–216).
// Pień to trzy rodzaje nici: ruch (malina), czucie i smak (chaber), przywspółczulne (pomarańcz). Widać, które włókna odchodzą w której gałęzi i co zostaje.
import { schemat, waskieDrzewko } from '../rdzen/klocki.js';

const VII = '-nerwu-twarzowego', SKAL = 'nerw-skalisty-wiekszy', STRUNA = 'struna-bebenkowa', DWUB = 'galaz-dwubrzuscowa', RYLC = 'galaz-rylcowo-gnykowa';
const ID = { skal: SKAL, struna: STRUNA, strzem: 'nerw-strzemiaczkowy', skron: 'galezie-skroniowe' + VII, jarz: 'galezie-jarzmowe' + VII, polic: 'galezie-policzkowe' + VII, brzez: 'galaz-brzezna-zuchwy', szyi: 'galaz-szyi', dwub: DWUB, rylc: RYLC, uszny: 'nerw-uszny-tylny' }, TWARZ = ['skron', 'jarz', 'polic', 'brzez', 'szyi'].map(k => ID[k]);
const karty = {
  [SKAL]: { opis: 'Od kolanka przez rozwór kanału i otwór poszarpany do kanału skrzydłowego; razem z n. skalistym głębokim tworzy n. kanału skrzydłowego i dochodzi do zwoju skrzydłowo-podniebiennego.', czuje: ['błona śluzowa tylnej części jamy nosowej i podniebienia'], pobudza: ['gruczoł łzowy', 'gruczoły nosowe i podniebienne'], zrodlo: 't. V, s. 215–216' },
  [ID.strzem]: { opis: 'Od odcinka zstępującego, przy wyniosłości piramidowej jamy bębenkowej.', porusza: ['m. strzemiączkowy'], zrodlo: 't. V, s. 216' },
  [STRUNA]: { opis: 'Odgałęzia się kawałek przed otworem rylcowo-sutkowym i zawraca w górę do ucha środkowego; tam mija kowadełko (odnogę długą) i młoteczek (rękojeść), z czaszki wydostaje się szczeliną skalisto-bębenkową, a w dole podskroniowym dołącza do nerwu językowego.', czuje: ['smak z przednich 2/3 języka'], pobudza: ['ślinianka podżuchwowa', 'ślinianka podjęzykowa', 'gruczoły językowe'], zrodlo: 't. V, s. 216–217' },
  [ID.uszny]: { opis: 'Tuż za otworem rylcowo-sutkowym, przed wyrostkiem sutkowatym ku górze i ku tyłowi. Gałąź uszna i gałąź potyliczna.', porusza: ['mięśnie małżowiny usznej', 'brzusiec potyliczny m. potyliczno-czołowego'], zrodlo: 't. V, s. 217–218' },
  [DWUB]: { opis: 'Ku dołowi; oddaje gałąź rylcowo-gnykową i gałąź łączącą z n. językowo-gardłowym.', porusza: ['brzusiec tylny m. dwubrzuścowego', 'm. rylcowo-gnykowy'], konce: false, zrodlo: 't. V, s. 218' }, [RYLC]: { porusza: ['m. rylcowo-gnykowy'], zrodlo: 't. V, s. 218' },
  [ID.skron]: { porusza: ['m. uszny przedni i częściowo górny', 'brzusiec czołowy m. potyliczno-czołowego', 'górna część m. okrężnego oka', 'm. marszczący brwi'], zrodlo: 't. V, s. 218' }, [ID.jarz]: { porusza: ['boczna i dolna część m. okrężnego oka', 'm. jarzmowy większy i mniejszy'], zrodlo: 't. V, s. 218' },
  [ID.polic]: { porusza: ['m. policzkowy', 'mięśnie nosa i wargi górnej'], zrodlo: 't. V, s. 218–219' }, [ID.brzez]: { porusza: ['m. obniżacz wargi dolnej', 'm. bródkowy'], zrodlo: 't. V, s. 219' }, [ID.szyi]: { porusza: ['m. szeroki szyi'], zrodlo: 't. V, s. 219' },
};
const M = (k, n, d) => Array.from({ length: n }, (_, i) => ({ id: `m-${k}-${i}`, skr: k, cel: ID[k], ton: 'ruch', nr: i, war: 2, droga: ['jr', 'kol', 'mR', 'mR2', 'pw', ...d(i)] }));
const POS = (k, ton, n, d) => Array.from({ length: n }, (_, i) => ({ id: `${ton[0]}-${k}-${i}`, skr: k, cel: ID[k], ton, nr: i, war: 2, droga: [ton === 'czucie' ? 'jc' : 'jp', 'pos', 'pw', ...d(i)] }));
function nici() {
  const d1 = ['gen', 'zst1', 'zst2', 'zst3', 'otw'];
  return [
    ...POS('skal', 'przyw', 2, () => ['skal', 'skal2', 'skz']), ...POS('skal', 'czucie', 1, () => ['skal', 'skal2', 'skz']),
    ...POS('struna', 'czucie', 2, () => ['gen', 'zst1', 'zst2', 'zst3', 'str1', 'str2', 'jez', 'jezS']), ...POS('struna', 'przyw', 2, () => ['gen', 'zst1', 'zst2', 'zst3', 'str1', 'str2', 'jez', 'jezZ']),
    ...M('strzem', 1, () => ['gen', 'zst1', 'strz']),
    ...M('skron', 2, () => [...d1, 'pien', 'gora', 'skron']), ...M('jarz', 2, () => [...d1, 'pien', 'gora', 'jarz']), ...M('polic', 2, () => [...d1, 'pien', 'gora', 'polic']),
    ...M('brzez', 1, () => [...d1, 'pien', 'dol', 'brzez']), ...M('szyi', 1, () => [...d1, 'pien', 'dol', 'szyi']),
    ...M('dwub', 1, () => [...d1, 'dwub', 'dw1']), ...M('rylc', 1, () => [...d1, 'dwub', 'dw2']), ...M('uszny', 2, i => [...d1, 'uszny', i ? 'usz2' : 'usz1']),
  ];
}
function odcinki() {
  const k = ['skal', 'struna', 'strzem', 'skron', 'jarz', 'polic', 'brzez', 'szyi', 'dwub', 'rylc', 'uszny'], sk = ['p-skal-0', 'p-skal-1', 'c-skal-0'], st = ['c-struna-0', 'c-struna-1', 'p-struna-0', 'p-struna-1'];
  return {
    jr: { os: [[148, 292], [136, 246], [112, 196]], kol: k, ciasno: .3, sila: .4 }, kol: { os: [[98, 158], [112, 132], [138, 136], [160, 164]], kol: k, ciasno: .3, sila: .5, cel: 'kolano' + VII }, mR: { os: [[190, 226], [222, 280], [252, 300]], kol: k, ciasno: .42 }, mR2: { os: [[286, 304], [316, 296]], kol: k, ciasno: .8 },
    jc: { os: [[212, 184], [230, 206]], kol: k, ciasno: .8 }, jp: { os: [[196, 236], [220, 242]], kol: k, ciasno: .8 }, pos: { os: [[262, 252], [312, 238]], kol: ['skal', 'struna'], ciasno: 1, cel: 'nerw-posredni' },
    pw: { os: [[384, 244], [440, 226], [472, 218]], kol: k }, gen: { os: [[552, 240], [562, 262], [556, 290]], kol: k, sila: .5, cel: 'kolanko' + VII },
    zst1: { os: [[540, 322], [530, 344]], kol: k }, zst2: { os: [[512, 396], [506, 436]], kol: k }, zst3: { os: [[502, 466], [501, 492]], kol: k }, otw: { os: [[502, 548], [510, 584]], kol: k },
    skal: { os: [[580, 178], [660, 166]], kol: sk }, skal2: { os: [[720, 164], [860, 164]], kol: sk }, skz: { os: [[906, 164], [924, 164]], kol: sk }, strz: { os: [[588, 372], [612, 372], [634, 368]], sila: .5 },
    str1: { os: [[556, 484], [588, 436], [634, 408]], kol: st, sila: .5 }, str2: { os: [[700, 396], [760, 400]], kol: st }, jez: { os: [[812, 412], [858, 430]], kol: st }, jezS: { os: [[920, 420], [1000, 384]] }, jezZ: { os: [[900, 456], [922, 466]] },
    pien: { os: [[578, 648], [650, 658], [700, 652]], kol: k, cel: 'splot-przyuszniczy' }, gora: { os: [[762, 632], [806, 612]], kol: k, cel: 'galaz-gorna-splotu-przyuszniczego' }, dol: { os: [[762, 672], [806, 690]], kol: k, cel: 'galaz-dolna-splotu-przyuszniczego' },
    skron: { os: [[884, 566], [1000, 548]] }, jarz: { os: [[884, 602], [1000, 597]] }, polic: { os: [[884, 641], [1000, 646]] }, brzez: { os: [[884, 698], [1000, 695]] }, szyi: { os: [[876, 728], [1000, 744]] },
    dwub: { os: [[530, 658], [534, 684]], kol: k, cel: DWUB }, dw1: { os: [[554, 706], [566, 726]] }, dw2: { os: [[508, 706], [492, 726]] }, uszny: { os: [[462, 622], [424, 626]], kol: k }, usz1: { os: [[382, 598], [370, 566]], cel: 'galaz-uszna-nerwu-usznego-tylnego' }, usz2: { os: [[354, 640], [318, 626]], cel: 'galaz-potyliczna-nerwu-usznego-tylnego' },
  };
}
const KOSC = 'M376 158C402 114 490 92 582 102C664 110 726 132 736 192C744 240 734 300 738 356C742 420 726 468 670 498C624 522 580 528 554 552C538 570 476 570 460 548C436 516 418 470 400 420C374 350 348 220 376 158Z', KANAL = ['pw', 'gen', 'zst1', 'zst2', 'zst3', 'otw'];

// telefon i tablet w pionie: ten sam nerw ułożony z danych
const PION = waskieDrzewko(`
  < jadro-nerwu-twarzowego
  < jadro-slinowe-gorne [p1]
  < jadro-pasma-samotnego [c1 s1]
  nerw-twarzowy
    przewod-sluchowy-wewnetrzny
    zwoj-kolanka
    nerw-skalisty-wiekszy [^ 1]
      zwoj-skrzydlowo-podniebienny > gruczoł łzowy, gruczoły nosa i podniebienia [p2 gruczol 1]
    nerw-strzemiaczkowy [^ 1 r1]
    struna-bebenkowa [^ 1]
      zwoj-podzuchwowy > ślinianki podżuchwowa i podjęzykowa [p2 gruczol 1]
      nerw-jezykowy > smak: przednie 2/3 języka [s1 skora 1]
    otwor-rylcowo-sutkowy
    nerw-uszny-tylny [v 1 r1]
    galaz-dwubrzuscowa [v 1 r1]
    splot-przyuszniczy [pien]
      galezie-skroniowe-nerwu-twarzowego [1]
      galezie-jarzmowe-nerwu-twarzowego [1]
      galezie-policzkowe-nerwu-twarzowego [1]
      galaz-brzezna-zuchwy [1]
      galaz-szyi [1]`);
export default schemat({
  ...PION, id: 's-nerw-twarzowy', rodzina: 'drzewko', tytul: 'Nerw twarzowy', la: 'nervus facialis (VII)', temat: ['nerw-twarzowy'], umie: ['przetnij'],
  // czego nie ma na wąskim rysunku i co wtedy świeci zamiast tego
  naWaskim: {
    'nerw-posredni': 'jadro-slinowe-gorne jadro-pasma-samotnego', 'jadro-nerwu-odwodzacego': 'jadro-nerwu-twarzowego', 'kolano-nerwu-twarzowego': 'jadro-nerwu-twarzowego', 'kat-mozdzkowo-mostowy': 'przewod-sluchowy-wewnetrzny', 'pole-nerwu-twarzowego': 'przewod-sluchowy-wewnetrzny', 'kanal-nerwu-twarzowego': 'zwoj-kolanka', 'kolanko-nerwu-twarzowego': 'zwoj-kolanka', 'galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym': 'zwoj-kolanka',
    'rozwor-kanalu-nerwu-skalistego-wiekszego': 'nerw-skalisty-wiekszy', 'bruzda-nerwu-skalistego-wiekszego': 'nerw-skalisty-wiekszy', 'otwor-poszarpany': 'nerw-skalisty-wiekszy', 'nerw-skalisty-gleboki': 'nerw-skalisty-wiekszy', 'szczelina-skalisto-bebenkowa': 'struna-bebenkowa', 'galaz-uszna-nerwu-usznego-tylnego': 'nerw-uszny-tylny', 'galaz-potyliczna-nerwu-usznego-tylnego': 'nerw-uszny-tylny', 'galaz-rylcowo-gnykowa': 'galaz-dwubrzuscowa',
    'galaz-gorna-splotu-przyuszniczego': 'galezie-skroniowe-nerwu-twarzowego galezie-jarzmowe-nerwu-twarzowego galezie-policzkowe-nerwu-twarzowego', 'galaz-dolna-splotu-przyuszniczego': 'galaz-brzezna-zuchwy galaz-szyi', 'petla-szyjna-powierzchowna': 'galaz-szyi',
  },
  rysuj(R) {
    R.nici({ szer: 4.1, przerwa: .25, krok: 4, odcinki: odcinki(), nici: nici() });
    // tło: most (prawa połowa, linia pośrodkowa z lewej), kość skroniowa z wyżłobionym kanałem i jamą bębenkową, ślinianka przyuszna, n. językowy
    R.plyta('M44 112C84 84 140 84 182 104C226 126 252 160 262 206C272 262 262 316 232 350C196 390 118 408 44 402Z'); R.linia('M52 122V392');
    R.plyta(KOSC, { z: 'kosc' }); R.wneka('M592 318C620 298 682 302 706 332C722 358 712 420 682 438C644 456 604 442 588 410C576 382 576 334 592 318Z'); R.kanal(KANAL, { szer: 106, przytnij: KOSC });
    R.plyta('M632 592C690 560 782 562 826 588C860 612 860 668 842 706C818 744 730 744 678 722C622 700 588 628 632 592Z', { kr: .92, obrys: 2, linia: false });
    R.rurka('M868 300C862 350 868 400 902 422C934 440 966 424 1004 398', { cel: 'nerw-jezykowy', odcinek: 'jez' });
    // jądra: dwa pod nićmi (włókna z jednego wychodzą, drugie okrążają), dwa nad nimi
    R.zwoj(150, 306, 25, 'ruch', { cel: 'jadro' + VII, odcinek: 'jr', w: 'spod', sp: .7, kat: -20 }); R.zwoj(124, 166, 12, 'zwoj', { cel: 'jadro-nerwu-odwodzacego', przy: 'kolano' + VII, w: 'spod', sp: .95 });
    // za zwojami linia przerywana; n. skalisty głęboki (współczulny) dołącza w kanale skrzydłowym
    R.nitka('M752 268C768 214 786 180 836 176L922 175', 'wspol', { cel: 'nerw-skalisty-gleboki' }); R.nitka('M922 170C962 188 982 222 1002 228', 'czucie', { cel: SKAL, po: 'c-skal-0' });
    for (const [d, c, po] of [['M950 156C976 138 988 124 1002 121', SKAL, 'p-skal-0'], ['M954 166C976 170 988 174 1002 175', SKAL, 'p-skal-1'], ['M950 466C970 466 984 456 1002 453', STRUNA, 'p-struna-0'], ['M948 474C968 484 984 498 1002 502', STRUNA, 'p-struna-1']]) R.nitka(d, 'przyw', { cel: c, po, przerywana: true });
    // otwory kostne
    R.pierscien(356, 250, -17, 88, { cel: 'przewod-sluchowy-wewnetrzny', odcinek: 'pw', grub: 8 }); R.pierscien(502, 556, 88, 74, { cel: 'otwor-rylcowo-sutkowy', odcinek: 'otw', grub: 8 });
    R.pierscien(734, 164, 0, 17, { cel: 'rozwor-kanalu-nerwu-skalistego-wiekszego', odcinek: 'skal2', grub: 5.5 }); R.pierscien(812, 166, 0, 22, { cel: 'otwor-poszarpany', odcinek: 'skal2', grub: 5.5 }); R.pierscien(724, 397, 4, 20, { cel: 'szczelina-skalisto-bebenkowa', odcinek: 'str2', grub: 5.5 });
    // zwoje i jądra nad nićmi
    R.zwoj(574, 214, 27, 'czucie', { cel: 'zwoj-kolanka', nici: ['c-skal-0', 'c-struna-0', 'c-struna-1'], kr: .76, kat: 42, sp: .74 }); R.zwoj(938, 164, 19, 'pw', { cel: 'zwoj-skrzydlowo-podniebienny', nici: ['skal', 'nerw-skalisty-gleboki'] }); R.zwoj(936, 470, 15, 'pw', { cel: 'zwoj-podzuchwowy', odcinek: 'jezZ' });
    R.zwoj(204, 174, 14, 'czucie', { cel: 'jadro-pasma-samotnego', odcinek: 'jc', sp: .8, kat: 30 }); R.zwoj(182, 232, 13, 'pw', { cel: 'jadro-slinowe-gorne', odcinek: 'jp', sp: .8, kat: 10 });
    // końce: narządy
    R.koniec(SKAL, { znak: 'gruczol', x: 1016, y: 122, tylko: 'p-skal-0', nazwa: 'gruczoł łzowy', klasa: 'nap-m ciemny' }); R.koniec(SKAL, { znak: 'gruczol', x: 1016, y: 176, tylko: 'p-skal-1', nazwa: 'gruczoły nosa i podniebienia', klasa: 'nap-m ciemny' }); R.koniec(SKAL, { znak: 'skora', x: 1016, y: 229, tylko: 'c-skal-0', nazwa: 'błona śluzowa nosa i podniebienia', klasa: 'nap-m ciemny' });
    R.koniec(STRUNA, { znak: 'skora', x: 1016, y: 382, tylko: ['c-struna-0', 'c-struna-1'], nazwa: 'smak: przednie 2/3 języka', klasa: 'nap-m ciemny' }); R.koniec(STRUNA, { znak: 'gruczol', x: 1016, y: 454, tylko: 'p-struna-0', nazwa: 'ślinianka podżuchwowa', klasa: 'nap-m ciemny' }); R.koniec(STRUNA, { znak: 'gruczol', x: 1016, y: 504, tylko: 'p-struna-1', nazwa: 'ślinianka podjęzykowa', klasa: 'nap-m ciemny' });
    for (const [k, y, nazwa, opis] of [['skron', 548, 'gg. skroniowe', 'czoło, m. okrężny oka u góry'], ['jarz', 597, 'gg. jarzmowe', 'm. okrężny oka, mm. jarzmowe'], ['polic', 646, 'gg. policzkowe', 'm. policzkowy, nos, warga górna'], ['brzez', 695, 'g. brzeżna żuchwy', 'warga dolna, m. bródkowy'], ['szyi', 744, 'g. szyi', 'm. szeroki szyi']]) R.koniec(ID[k], { znak: 'miesien', x: 1012, y, nazwa, opis });
    R.miesien(648, 367, { cel: ID.strzem }); R.miesien(570, 738, { cel: DWUB, kat: 24 }); R.miesien(487, 738, { cel: RYLC, kat: -24 }); R.miesien(366, 552, { cel: 'galaz-uszna-nerwu-usznego-tylnego', kat: -16 }); R.miesien(304, 621, { cel: 'galaz-potyliczna-nerwu-usznego-tylnego', kat: -72 });
    // nazwy gałęzi
    R.napis(790, 140, 'nap', 'n. skalisty większy', { cel: SKAL, kot: 'middle' }); R.napis(798, 385, 'nap', 'struna bębenkowa', { cel: STRUNA, kot: 'middle', kat: 4 }); R.napis(650, 346, 'nap', 'n. strzemiączkowy', { cel: ID.strzem, kot: 'middle', style: 'font-size:14.5px' });
    R.napis(436, 666, 'nap', 'n. uszny tylny', { cel: ID.uszny, kot: 'end', odcinek: 'uszny' }); R.napis(508, 692, 'nap', 'g. dwubrzuścowa', { cel: DWUB, kot: 'end' }); R.napis(588, 766, 'nap-m ciemny', ['m. dwubrzuścowy,', 'brzusiec tylny'], { cel: DWUB, kot: 'middle', wys: 15 }); R.napis(476, 766, 'nap-m ciemny', ['m. rylcowo-', '-gnykowy'], { cel: RYLC, kot: 'middle', wys: 15 });
    R.napis(295, 220, 'nap', 'n. pośredni', { cel: 'nerw-posredni', kat: -15, kot: 'middle', style: 'font-size:13.6px' });
    // części rysunku i miejsca po drodze
    R.napis(470, 132, 'nap-cz', 'kość skroniowa', { kot: 'middle' }); R.napis(68, 384, 'nap-cz', 'most'); R.napis(676, 464, 'nap-cz', 'jama bębenkowa', { kot: 'middle' });
    R.napis(338, 338, 'nap-cz', ['przewód słuchowy', 'wewnętrzny'], { cel: 'przewod-sluchowy-wewnetrzny', kot: 'middle' }); R.napis(560, 566, 'nap-cz', 'otwór rylcowo-sutkowy', { cel: 'otwor-rylcowo-sutkowy' }); R.napis(740, 716, 'nap-cz', 'splot przyuszniczy', { cel: 'splot-przyuszniczy', kot: 'middle' });
    R.napis(612, 236, 'nap-cz', 'zwój kolanka', { cel: 'zwoj-kolanka' }); R.napis(604, 268, 'nap-cz', 'kolanko', { cel: 'kolanko' + VII }); R.rzeka('zst2', 'kanał n. twarzowego', { cel: 'kanal' + VII, odcinek: KANAL.slice(0, 5), klasa: 'nap-cz', odst: 22, bok: 1, obrys: false });
    R.napis(922, 112, 'nap-cz', ['zwój skrzydłowo-', 'podniebienny'], { cel: 'zwoj-skrzydlowo-podniebienny', kot: 'middle' }); R.napis(744, 290, 'nap-cz', 'n. skalisty głęboki', { cel: 'nerw-skalisty-gleboki', kot: 'middle' }); R.napis(884, 314, 'nap-cz', 'n. językowy', { cel: 'nerw-jezykowy' }); R.napis(918, 502, 'nap-cz', 'zwój podżuchwowy', { cel: 'zwoj-podzuchwowy', kot: 'middle' });
    // szczegóły: pokazują się dopiero po dotknięciu tego, do czego należą
    R.napis(118, 110, 'nap-cz', 'kolano', { cel: 'kolano' + VII, kot: 'middle', poziom: 2 }); R.napis(296, 396, 'nap-cz', ['kąt móżdżkowo-', '-mostowy'], { cel: 'kat-mozdzkowo-mostowy', odcinek: ['mR2', 'pos'], kot: 'middle', poziom: 2 });
    R.napis(430, 166, 'nap-cz', 'pole n. twarzowego', { cel: 'pole' + VII, odcinek: 'pw', kat: -15, kot: 'middle', poziom: 3 }); R.napis(734, 191, 'nap-m', 'rozwór kanału', { cel: 'rozwor-kanalu-nerwu-skalistego-wiekszego', kot: 'end', poziom: 3 }); R.napis(774, 191, 'nap-m', 'bruzda', { cel: 'bruzda-nerwu-skalistego-wiekszego', odcinek: 'skal2', kot: 'middle', poziom: 3 }); R.napis(808, 206, 'nap-m', 'otwór poszarpany', { cel: 'otwor-poszarpany', poziom: 3 });
    R.napis(716, 432, 'nap-m', 'szczelina skalisto-bębenkowa', { cel: 'szczelina-skalisto-bebenkowa', kot: 'middle', poziom: 3 }); R.napis(386, 550, 'nap-m', 'g. uszna', { cel: 'galaz-uszna-nerwu-usznego-tylnego', poziom: 3 }); R.napis(294, 648, 'nap-m', 'g. potyliczna', { cel: 'galaz-potyliczna-nerwu-usznego-tylnego', kot: 'end', poziom: 3 }); R.napis(476, 722, 'nap-m', 'g. rylcowo-gnykowa', { cel: RYLC, kot: 'end', poziom: 2 });
    R.napis(770, 610, 'nap-m', 'g. górna', { cel: 'galaz-gorna-splotu-przyuszniczego', kot: 'end', poziom: 2 }); R.napis(770, 696, 'nap-m', 'g. dolna', { cel: 'galaz-dolna-splotu-przyuszniczego', kot: 'end', poziom: 2 });
    const LACZ = 'galaz-laczaca-nerwu-twarzowego-ze-splotem-bebenkowym'; R.nitka('M588 236C600 262 604 290 640 312', 'przyw', { cel: LACZ, poziom: 3 }); R.napis(648, 316, 'nap-m', 'g. łącząca', { cel: LACZ, przy: 'zwoj-kolanka', poziom: 3 });
    R.napis(1040, 776, 'nap-m', 'pętla szyjna powierzchowna', { cel: 'petla-szyjna-powierzchowna', przy: ID.szyi, poziom: 2 });
    // trzy jądra, z których biorą się barwy, i to, które włókna ruchowe okrążają
    R.spis(58, 444, [{ barwa: 'ruch', n: 'jądro n. twarzowego', opis: 'ruch', cel: 'jadro' + VII }, { barwa: 'czucie', n: 'jądro pasma samotnego', opis: 'czucie i smak', cel: 'jadro-pasma-samotnego' }, { barwa: 'pw', n: 'jądro ślinowe górne', opis: 'gruczoły (przywspółczulne)', cel: 'jadro-slinowe-gorne' }, { barwa: 'zwoj', n: 'jądro n. odwodzącego', opis: 'włókna ruchowe okrążają je', cel: 'jadro-nerwu-odwodzacego' }]);
  },
  karty,
  // co widać po przecięciu: s. 219–220
  poCieciu({ cale }) {
    const tw = TWARZ.filter(c => cale.includes(c)), W = [], w = (znak, tytul, zdanie) => W.push({ znak, tytul, zdanie });
    if (tw.length) w('ruch', 'Mięśnie wyrazowe', tw.length === 5 ? 'oko się nie zamyka, kąt ust opada, policzek wydyma się przy dmuchaniu' : tw.flatMap(c => karty[c].porusza).join(', ')); if (cale.includes(STRUNA)) w('czucie', 'Smak i ślina', 'brak smaku z przodu języka (dotyk zostaje – czuje go n. językowy); słabsze wydzielanie ślinianek');
    if (cale.includes(ID.strzem)) w('ruch', 'M. strzemiączkowy', 'dźwięki są zbyt głośne, zwłaszcza niskie'); if (cale.includes(SKAL)) w('gruczol', 'Łzy i nos', 'bez pobudzenia gruczołu łzowego; sucho w nosie po tej stronie, słabszy węch'); if (!W.length) w('ruch', 'Nie działa', cale.flatMap(c => karty[c]?.porusza || []).join(', '));
    return { tytul: 'Czego zabraknie', wiersze: W, zrodlo: 't. V, s. 219–220' };
  },
});
