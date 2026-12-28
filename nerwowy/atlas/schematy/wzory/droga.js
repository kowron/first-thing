// WZÓR: DROGA PRZEZ PIĘTRA. Pełny przykład w dół (kora → mięsień, skrzyżowanie, neuron II poza stosem): s/s-droga-korowo-rdzeniowa.js.
// Ten wzór biegnie w górę: czucie z dolnej części ciała pęczkiem smukłym (t. IV, s. 98–99, 152, 279), trzy neurony.
// Kolejność pracy: 1. płytki (plytki/), 2. piętra i ich opisy, 3. nici – neuron po neuronie, 4. kontrola.
// Nici biegną w kierunku przewodzenia. Barwa = czynność; odcienie (czucie, czucie2, czucie3) = części tej samej drogi albo kolejne neurony.
import { schemat } from '../rdzen/klocki.js';
import polkule, { naKorze } from '../plytki/polkule-tylna-odnoga.js';
import srodmozgowie from '../plytki/srodmozgowie-wzgorki-gorne.js';
import oliwki from '../plytki/rdzen-przedluzony-oliwki.js';
import skrzyzowanie from '../plytki/skrzyzowanie-piramid.js';
import ledzwiowa from '../plytki/rdzen-kregowy-ledzwiowy.js';

const SMUKLY = 'peczek-smukly', JADRO = 'jadro-smukle', WSTEGA = 'wstega-przysrodkowa', WZGORZE = 'jadro-brzuszne-tylno-boczne', KOROWE = 'wlokna-wzgorzowo-korowe', ILE = 9;

export default schemat({
  id: 's-wzor-droga', rodzina: 'droga', ton: 'czucie',                    // tu wpisz identyfikator sceny; ton – barwa drogi na płytkach
  tytul: 'Wzór: droga', la: 'tractus spinobulbaris',                      // tu wpisz krótki tytuł (do ok. 30 znaków) i łacinę z rejestru
  temat: ['drogi-rdzeniowo-opuszkowe'], umie: ['impuls'],
  // PIĘTRA od góry do dołu. y – wysokość w stosie (między leżącymi płytkami co najmniej 55), strona: −1 lewa strona obrazu, 1 prawa, stoi: true – przekrój na wprost (kora),
  // drogi – pole płytki, którym droga tędy biegnie (to pole zostaje wyróżnione), kula – przełączenie na następny neuron (z – punkt płytki; bez z: środek drogi),
  // opis – 1–3 krótkie zdania z Bochenka, **pogrubienie** na jednym słowie; dodaj – nazwy miejsc, które nie są osobnym polem płytki; bez – pola bez nazwy
  pietra: [
    { id: 'kora', stoi: true, y: 202, strona: -1, plytka: polkule, duzaSkala: .84, napis: 'kora', tytul: 'Wzgórze i kora', podtytul: 'przekrój czołowy półkul', str: '99, 279', opis: ['Neuron trzeci zaczyna się we **wzgórzu**, a jego włókna biegną do kory.'],
      kula: { z: [36, 6], cel: WZGORZE }, dodaj: [{ n: 'jądro brzuszne tylno-boczne', cel: WZGORZE, x: 36, y: 6, wazne: 1 }] },
    { id: 'srod', y: 362, strona: -1, plytka: srodmozgowie, drogi: [WSTEGA], napis: 'śródmózgowie', tytul: 'Śródmózgowie', podtytul: 'na wysokości wzgórków górnych', str: '99', opis: ['Neuron drugi biegnie we **wstędze przyśrodkowej** do wzgórza.'] },
    { id: 'oliw', y: 452, strona: -1, plytka: oliwki, drogi: [WSTEGA], napis: 'rdzeń przedłużony', tytul: 'Rdzeń przedłużony', podtytul: 'przez jądra oliwki', str: '99, 152', opis: ['Po skrzyżowaniu wstęg włókna zaginają się ku górze jako **wstęga przyśrodkowa**.'] },
    { id: 'jadro', y: 548, strona: 1, plytka: skrzyzowanie, drogi: [JADRO], kula: { cel: JADRO }, napis: 'jądro smukłe', tytul: 'Jądro smukłe', podtytul: 'dolna część rdzenia przedłużonego', str: '98–99, 152', opis: ['Tu kończy się neuron pierwszy, a zaczyna **drugi**. Jego włókna przechodzą na drugą stronę.'] },
    { id: 'ledz', y: 676, strona: 1, plytka: ledzwiowa, drogi: [SMUKLY], napis: 'część lędźwiowa', tytul: 'Rdzeń, część lędźwiowa', podtytul: 'zgrubienie lędźwiowe', str: '98–99', opis: ['Włókna z korzeni grzbietowych biegną w górę **pęczkiem smukłym**, po tej samej stronie.'] },
  ],
  // NEURONY POZA STOSEM. doRdzenia: true – od skóry przez zwój do rdzenia (droga czuciowa); bez tego – od komórki w rogu przednim do mięśnia (droga ruchowa).
  // grupa – do których nici należy (pole grupa nici), z – miejsce na płytce, zwoj: [x, y], doCzego – napis przy końcu, ile – liczba przed napisem
  neurony: [{ pietro: 'ledz', grupa: 'I', doRdzenia: true, z: [20, -66], y: 716, zwoj: [480, 712], znak: 'skora', ton: 'czucie3', barwa: 'czucie', cel: 'korzen-grzbietowy', komorka: 'zwoj-rdzeniowy', doCzego: 'dolna część ciała' }],
  /** NICI I ODCINKI. T.odcinek('piętro', { gore, ciasno, kol }) – odcinek stojący na płytce w miejscu drogi (gore: true – nici biegną w górę); T.miejsce('piętro') – ten punkt [x, y].
   *  Inne odcinki (skrzyżowanie, wzgórze, kora) mają własną oś i pole pietro. dalej – nić, na którą się ta przełącza: iskra impulsu przeskoczy na nią. */
  niciDrogi(T) {
    const N = [], O = {}, X = T.w.x, K = T.pietro('kora').y, gore = true, nr = Array.from({ length: ILE }, (_, i) => i), [jx, jy] = T.miejsce('jadro'), [ox] = T.miejsce('oliw'), [wx, wy] = T.punkt('kora', [36, 6], -1);
    for (const i of nr) {
      N.push({ id: 'a' + i, nr: i, grupa: 'I', cel: SMUKLY, ton: 'czucie3', dalej: 'b' + i, droga: ['ledz', 'jadro'] }, { id: 'b' + i, nr: i, grupa: 'II', cel: WSTEGA, ton: 'czucie', dalej: 'c' + i, droga: ['krzyz', 'oliw', 'srod', 'wzg'] }, { id: 'c' + i, nr: i, grupa: 'III', cel: KOROWE, ton: 'czucie2', droga: ['pocz', 'k' + i] });
      const a = naKorze(.29 + i * .02, 26), b = naKorze(.29 + i * .02, 7); O['k' + i] = { os: [[X - a[0], K + a[1]], [X - b[0], K + b[1]]], sila: .5, pietro: 'kora' };
    }
    Object.assign(O, {
      ledz: T.odcinek('ledz', { gore, ciasno: .7 }), jadro: T.odcinek('jadro', { gore, ciasno: .7 }),                                                      // neuron I: w górę po tej samej stronie
      krzyz: { os: [[jx - 1, jy + 3], [jx - 9, jy + 12], [ox - 3, jy + 5]], ciasno: .3, pietro: 'jadro' }, oliw: T.odcinek('oliw', { gore, ciasno: .7 }), srod: T.odcinek('srod', { gore, ciasno: .8 }), wzg: { os: [[wx - 4, wy + 30], [wx, wy + 4]], ciasno: .6, pietro: 'kora' },   // neuron II: łuk ku przodowi na drugą stronę, potem w górę
      pocz: { os: [[wx, wy - 4], [wx - 10, wy - 40]], ciasno: .6, pietro: 'kora' },                                                                          // neuron III: ze wzgórza do kory
    });
    return { nici: N, odcinki: O };
  },
});
