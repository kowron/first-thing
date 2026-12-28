// Droga korowo-rdzeniowa (piramidowa) – „droga przez piętra”. Bochenek, t. IV, s. 104–108, 239, 391; do porównania ryc. 80–82 i 241–242 (s. 105–107, 390–391).
// Nici liczą: 20 nici drogi bocznej (kończą się 11 : 4 : 5, czyli 55%, 20% i 25%) i 3 nici drogi przedniej (ok. 13% całości – w granicach 10–20%).
import { schemat } from '../rdzen/klocki.js';
import polkule, { naKorze } from '../plytki/polkule-tylna-odnoga.js';
import srodmozgowie from '../plytki/srodmozgowie-wzgorki-gorne.js';
import most from '../plytki/most-wzgorek-twarzowy.js';
import oliwki from '../plytki/rdzen-przedluzony-oliwki.js';
import skrzyzowanie from '../plytki/skrzyzowanie-piramid.js';
import szyjna from '../plytki/rdzen-kregowy-szyjny.js';
import piersiowa from '../plytki/rdzen-kregowy-piersiowy.js';
import ledzwiowa from '../plytki/rdzen-kregowy-ledzwiowy.js';

const BOCZNA = 'droga-korowo-rdzeniowa-boczna', PRZEDNIA = 'droga-korowo-rdzeniowa-przednia', KANAL = 'kanal-srodkowy-rdzenia-kregowego', DROGI = [BOCZNA, PRZEDNIA, 'drogi-korowo-rdzeniowe'];

export default schemat({
  id: 's-droga-korowo-rdzeniowa', rodzina: 'droga', tytul: 'Droga korowo-rdzeniowa', la: 'tractus corticospinalis', temat: ['drogi-korowo-rdzeniowe'], umie: ['impuls'],
  // strona: −1 – droga biegnie po lewej stronie obrazu, 1 – po prawej (po skrzyżowaniu)
  pietra: [
    { id: 'kora', stoi: true, y: 202, strona: -1, plytka: polkule, duzaSkala: .84, napis: 'kora', tytul: 'Kora i torebka wewnętrzna', podtytul: 'przekrój czołowy półkul', str: '104, 391',
      opis: ['Większość włókien zaczyna się w **zakręcie przedśrodkowym**.', 'Przez **wieniec promienisty** schodzą do **torebki wewnętrznej** – w przedniej części jej tylnej odnogi.'],
      dodaj: [{ n: 'zakręt przedśrodkowy', cel: 'zakret-przedsrodkowy', x: 88, y: -100, wazne: 1 }, { n: 'wieniec promienisty', cel: 'wieniec-promienisty', x: 92, y: -56, wazne: 1 }, { n: 'torebka wewnętrzna, odnoga tylna', cel: 'odnoga-tylna-torebki-wewnetrznej', x: 55, y: 4, wazne: 1 }, { n: 'kora ruchowa', cel: 'kora-ruchowa', x: 62, y: -106, poziom: 2, przy: ['zakret-przedsrodkowy', ...DROGI] }],
      nad: (g, el) => el('path', { d: 'M96 -92C92 -66 80 -44 62 -22C56 -6 52 14 47 40', fill: 'none', stroke: '#C42B55', 'stroke-width': 7, opacity: .16, 'stroke-linecap': 'round' }, g) },
    { id: 'srod', y: 350, strona: -1, plytka: srodmozgowie, drogi: ['odnogi-mozgu'], napis: 'śródmózgowie', tytul: 'Śródmózgowie', podtytul: 'na wysokości wzgórków górnych', str: '239', opis: ['Droga zajmuje **3/5 odnogi mózgu**.', 'Po obu jej stronach, w przyśrodkowej i bocznej 1/5, biegną włókna korowo-mostowe.'] },
    { id: 'most', y: 416, strona: -1, plytka: most, drogi: ['peczki-podluzne-mostu'], napis: 'most', tytul: 'Most', podtytul: 'na wysokości wzgórka twarzowego', str: '104, 159–161', opis: ['W części brzusznej wiązka rozdziela się na **pęczki podłużne**, między którymi leżą jądra mostu.'],
      dodaj: [{ n: 'część brzuszna mostu', cel: 'czesc-brzuszna-mostu', x: 128, y: 62, poziom: 2, przy: ['peczki-podluzne-mostu', 'jadra-mostu'] }] },
    { id: 'oliw', y: 483, strona: -1, plytka: oliwki, drogi: ['piramida-rdzenia-przedluzonego'], napis: 'rdzeń przedłużony', tytul: 'Rdzeń przedłużony', podtytul: 'przez jądra oliwki', str: '105', opis: ['Włókna zbierają się z powrotem w jedną wiązkę – tworzy ona **piramidę** na przedniej powierzchni.'] },
    { id: 'skrz', y: 554, strona: 1, plytka: skrzyzowanie, drogi: ['skrzyzowanie-piramid'], napis: 'skrzyżowanie piramid', tytul: 'Skrzyżowanie piramid', podtytul: 'na granicy z rdzeniem kręgowym', str: '105, 108', opis: ['**80–90%** włókien przechodzi na drugą stronę – to droga **boczna**.', '**10–20%** zostaje po swojej stronie – to droga **przednia**.', 'Uszkodzenie powyżej tego miejsca osłabia przeciwną stronę ciała, a w rdzeniu – tę samą.'] },
    { id: 'szyj', y: 627, strona: 1, plytka: szyjna, drogi: [BOCZNA, PRZEDNIA], bez: [KANAL], napis: 'część szyjna', tytul: 'Rdzeń, część szyjna', podtytul: 'zgrubienie szyjne', str: '106–107', opis: ['Droga boczna leży w tylnej części sznura bocznego. Tu kończy się **55%** jej włókien.', 'Droga przednia leży przy szczelinie pośrodkowej; zwykle kończy się tutaj albo w części piersiowej.'],
      dodaj: [{ n: 'neurony pośredniczące', cel: 'neurony-posredniczace', x: 38, y: -4, poziom: 2, przy: [BOCZNA, 'jadra-ruchowe'] }, { n: 'sznur boczny', cel: 'sznur-boczny', x: 110, y: 0, poziom: 3, przy: [BOCZNA] }, { n: 'sznur przedni', cel: 'sznur-przedni', x: 34, y: 68, poziom: 3, przy: [PRZEDNIA] }, { n: 'boczna|nieskrzyżowana', cel: 'droga-korowo-rdzeniowa-boczna-nieskrzyzowana', x: -82, y: -24, dol: true, wazne: 1, poziom: 3, przy: [BOCZNA, 'drogi-korowo-rdzeniowe'] }] },
    { id: 'pier', y: 690, strona: 1, plytka: piersiowa, drogi: [BOCZNA, PRZEDNIA], napis: 'część piersiowa', tytul: 'Rdzeń, część piersiowa', podtytul: 'segment Th5', str: '106', opis: ['Kończy się **20%** włókien drogi bocznej.', 'Od zewnątrz przykrywa ją droga rdzeniowo-móżdżkowa tylna.'] },
    { id: 'ledz', y: 746, strona: 1, plytka: ledzwiowa, drogi: [BOCZNA], bez: [KANAL], napis: 'część lędźwiowa', tytul: 'Rdzeń, część lędźwiowa', podtytul: 'zgrubienie lędźwiowe', str: '106', opis: ['Zostało **25%** włókien. Droga boczna leży tu najbliżej powierzchni.', 'Jej koniec wypada zwykle na wysokości **trzeciego segmentu krzyżowego**.'] },
  ],
  // neuron II: komórka w rogu przednim, korzeń brzuszny, mięsień; przy końcu – ile włókien drogi bocznej tu się kończy
  neurony: [['szyj', 640, '55%', 'mięśnie kończyny górnej'], ['pier', 701, '20%', 'mięśnie tułowia'], ['ledz', 756, '25%', 'mięśnie kończyny dolnej']].map(([p, y, ile, doCzego]) => ({ pietro: p, grupa: p, y, ile, doCzego, cel: 'korzen-brzuszny', komorka: 'jadra-ruchowe' })),
  niciDrogi(T) {
    const N = [], O = {}, CX = T.w.x, Y = id => T.pietro(id).y;
    for (let i = 0; i < 23; i++) {
      const kon = i < 3 ? 'przod' : i < 14 ? 'szyj' : i < 18 ? 'pier' : 'ledz';      // 3 nieskrzyżowane; 11, 4 i 5 skrzyżowanych
      // na korze: kończyna dolna najbliżej szczeliny, wyżej tułów, bocznie kończyna górna
      const mie = kon === 'ledz' ? .30 + (i - 18) * .022 : kon === 'pier' ? .425 + (i - 14) * .022 : kon === 'szyj' ? .52 + (i - 3) * .022 : .78 + i * .022, a = naKorze(mie, 7), b = naKorze(mie, 24);
      O['k' + i] = { os: [[CX - a[0], Y('kora') + a[1]], [CX - b[0], Y('kora') + b[1]]], sila: .5, pietro: 'kora' };
      N.push({ id: 'n' + i, nr: i, grupa: kon, cel: kon === 'przod' ? PRZEDNIA : BOCZNA, ton: kon === 'ledz' ? 'ruch3' : kon === 'pier' ? 'ruch2' : 'ruch', droga: ['k' + i, 'tor', 'srod', 'most', 'oliw', ...(kon === 'przod' ? ['skrzP', 'szyjP', ...(i === 0 ? ['pierP'] : [])] : ['skrzA', 'skrz', 'szyj', ...(kon === 'szyj' ? [] : ['pier']), ...(kon === 'ledz' ? ['ledz'] : [])])] });
    }
    const kol = N.map(n => n.id), rev = [...kol].reverse(), [ox] = T.miejsce('oliw');
    Object.assign(O, {
      tor: { os: [[CX - 62, Y('kora') - 18], [CX - 53, Y('kora') + 6], [CX - 47, Y('kora') + 34]], kol: rev, ciasno: .66, sila: .5, pietro: 'kora' },
      srod: T.odcinek('srod', { ciasno: .82, kol: rev }), most: T.odcinek('most', { kol: rev }), oliw: T.odcinek('oliw', { ciasno: .62, kol: rev }),
      skrzA: { os: [[ox + 2, Y('skrz') - 26], [CX - 10, Y('skrz') - 6]], kol: rev, ciasno: .62, pietro: 'skrz' }, skrz: { os: [[CX + 10, Y('skrz') + 7], [CX + 24, Y('skrz') + 20]], kol: rev, ciasno: .62, pietro: 'skrz' }, skrzP: { os: [[ox + 6, Y('skrz') + 2], [CX - 8, Y('skrz') + 24]], kol, ciasno: .8, pietro: 'skrz' },
      szyj: T.odcinek('szyj', { ciasno: .5, kol: rev }), pier: T.odcinek('pier', { ciasno: .62, kol: rev }), ledz: T.odcinek('ledz', { kol: rev }), szyjP: T.odcinek('szyj', { droga: PRZEDNIA, ciasno: .8, dl: 7, kol }), pierP: T.odcinek('pier', { droga: PRZEDNIA, dl: 6 }),
    });
    return { nici: N, odcinki: O };
  },
});
