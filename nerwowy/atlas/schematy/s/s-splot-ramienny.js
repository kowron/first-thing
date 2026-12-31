// Splot ramienny (lewy, od przodu). Źródło: t. V, s. 36–46 i 83–84; do porównania ryc. 19–21 (s. 37, 41).
// Każda nić = włókna z jednego korzenia do jednego nerwu; odcień złota mówi, z którego korzenia. Koniec nerwu pokazuje na przekroju, z czego się składa.
import { schemat, waskiSplot } from '../rdzen/klocki.js';

const SP = '-splotu-ramiennego', KORZEN = { C5: 'nerwy-szyjne.c5', C6: 'nerwy-szyjne.c6', C7: 'nerwy-szyjne.c7', C8: 'nerwy-szyjne.c8', Th1: 'nerwy-piersiowe.th1' }, TON = { C5: 'z1', C6: 'z2', C7: 'z3', C8: 'z4', Th1: 'z5' };
/** skrót używany w tym pliku → identyfikator, korzenie (s. 83–84, ryc. 19), co porusza, co czuje */
const NERWY = {
  grzb: ['nerw-grzbietowy-lopatki', 'C5', ['m. dźwigacz łopatki', 'mm. równoległoboczne']], podob: ['nerw-podobojczykowy', 'C5', ['m. podobojczykowy']], nadl: ['nerw-nadlopatkowy', 'C5 C6', ['m. nadgrzebieniowy', 'm. podgrzebieniowy']],
  dlugi: ['nerw-piersiowy-dlugi', 'C5 C6 C7', ['m. zębaty przedni']], pb: ['nerw-piersiowy-boczny', 'C5 C6 C7', ['m. piersiowy większy', 'm. piersiowy mniejszy']], pp: ['nerw-piersiowy-przysrodkowy', 'C8 Th1', ['m. piersiowy mniejszy', 'm. piersiowy większy']],
  podl: ['nerwy-podlopatkowe', 'C5 C6 C7', ['m. podłopatkowy', 'm. obły większy']], pgrz: ['nerw-piersiowo-grzbietowy', 'C6 C7 C8', ['m. najszerszy grzbietu']],
  ms: ['nerw-miesniowo-skorny', 'C5 C6 C7', ['m. kruczo-ramienny', 'm. dwugłowy ramienia', 'm. ramienny'], ['boczna strona przedramienia']],
  pach: ['nerw-pachowy', 'C5 C6', ['m. naramienny', 'm. obły mniejszy'], ['nad m. naramiennym']],
  prom: ['nerw-promieniowy', 'C5 C6 C7 C8 Th1', ['mięśnie tylne ramienia i przedramienia', 'm. ramienno-promieniowy', 'mm. prostowniki promieniowe nadgarstka', 'm. odwracacz', 'm. odwodziciel długi kciuka'], ['tył ramienia i przedramienia', 'boczna część grzbietu ręki']],
  po: ['nerw-posrodkowy', 'C5 C6 C7 C8 Th1', ['mięśnie przednie przedramienia (bez łokciowych)', 'mięśnie kłębu kciuka (bez przywodziciela i głowy głębokiej zginacza krótkiego)', 'mm. glistowate I i II'], ['boczna część dłoni']],
  lok: ['nerw-lokciowy', 'C8 Th1', ['m. zginacz łokciowy nadgarstka', 'przyśrodkowa część zginacza głębokiego palców', 'mięśnie kłębu palca V', 'mm. międzykostne', 'm. przywodziciel kciuka', 'm. zginacz krótki kciuka – głowa głęboka', 'm. dłoniowy krótki', 'mm. glistowate III i IV'], ['przyśrodkowa część ręki'], 'Na ryc. 19 dochodzi do niego także włókno C₇ z pęczka bocznego.'],
  skp: ['nerw-skorny-przysrodkowy-przedramienia', 'C8 Th1', [], ['przyśrodkowa strona przedramienia']], skr: ['nerw-skorny-przysrodkowy-ramienia', 'C8 Th1', [], ['przyśrodkowa strona ramienia']],
};
// ile nici z korzenia do nerwu (grubość na rysunku); bez wpisu 1
const ILE = { 'C5>pach': 2, 'C6>ms': 2, 'C7>prom': 2, 'C8>lok': 2, 'C7>po': 2 }, TYL = ['pach', 'prom', 'podl', 'pgrz'];
function droga(k, c) {
  const pien = { C5: 'pg', C6: 'pg', C7: 'ps', C8: 'pd', Th1: 'pd' }[k], r = 'C5C6C7'.includes(k) ? [k, k + 'b'] : [k];
  if (c === 'grzb') return ['C5', 'C5b', 'grzb']; if (c === 'dlugi') return [k, 'dl' + k, 'dlugi']; if (c === 'podob' || c === 'nadl') return [...r, 'pg', c];
  if (TYL.includes(c)) return [...r, pien, pien + 't', 'pt', c];
  if (c === 'po') return pien === 'pd' ? [k, 'pd', 'pdp', 'pp_', 'pp2', 'poP', 'po'] : [...r, pien, pien + 'p', 'pb_', 'poB', 'po'];
  if (c === 'pb' || c === 'ms') return [...r, pien, pien + 'p', 'pb_', c];
  return [k, 'pd', 'pdp', 'pp_', ...(c === 'pp' ? [] : ['pp2']), c];
}
function nici() {
  const N = []; let nr = 0;
  for (const c in NERWY) for (const k of NERWY[c][1].split(' ')) for (let i = 0; i < (ILE[k + '>' + c] || 1); i++) N.push({ id: `${k}-${c}${i || ''}`, skr: c, cel: NERWY[c][0], korzen: k, nr: nr++, ton: TON[k], droga: droga(k, c), war: c === 'dlugi' ? -2 : TYL.includes(c) ? -1 : 1 });
  return N;
}
/** os3d – oś tego samego odcinka na ciele (klucze silnika); potrzebne do rozwijania nerwu na schemat */
function odcinki() {
  const X0 = 98, K = { C5: 200, C6: 292, C7: 402, C8: 518, Th1: 604 }, korzen = nr => 'galaz-brzuszna-nerwu-rdzeniowego#' + nr;
  return {
    C5b: { os: [[244, K.C5 + 4], [304, 216]], kol: ['grzb', 'podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl'] }, C6b: { os: [[244, K.C6 - 6], [304, 266]], kol: ['nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz'] }, C7b: { os: [[244, K.C7 - 1], [304, K.C7 - 2]], kol: ['pb', 'ms', 'po', 'prom', 'podl', 'pgrz'] },
    C5: { os: [[X0, K.C5], [192, K.C5 + 1]], kol: ['grzb', 'podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'dlugi'], os3d: korzen(5) }, C6: { os: [[X0, K.C6], [192, K.C6 - 1]], kol: ['nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz', 'dlugi'], os3d: korzen(6) }, C7: { os: [[X0, K.C7], [192, K.C7]], kol: ['pb', 'ms', 'po', 'prom', 'podl', 'pgrz', 'dlugi'], os3d: korzen(7) },
    C8: { os: [[X0, K.C8], [214, K.C8 + 4], [300, 538]], kol: ['prom', 'pgrz', 'po', 'lok', 'skp', 'skr', 'pp'], os3d: korzen(8) }, Th1: { os: [[X0, K.Th1], [214, K.Th1 - 4], [300, 584]], kol: ['prom', 'po', 'lok', 'skp', 'skr', 'pp'], os3d: korzen(9) },
    pg: { os: [[366, 240], [446, 243]], kol: ['podob', 'nadl', 'pb', 'ms', 'po', 'pach', 'prom', 'podl', 'pgrz'], cel: 'pien-gorny' + SP, os3d: 'pien-gorny' + SP }, ps: { os: [[366, 400], [446, 399]], kol: ['pb', 'ms', 'po', 'prom', 'podl', 'pgrz'], cel: 'pien-srodkowy' + SP, os3d: 'pien-srodkowy' + SP }, pd: { os: [[366, 562], [446, 564]], kol: ['prom', 'pgrz', 'po', 'lok', 'skp', 'skr', 'pp'], cel: 'pien-dolny' + SP, os3d: 'pien-dolny' + SP },
    pgp: { os: [[530, 238], [576, 240]], kol: ['pb', 'ms', 'po'], os3d: 'czesc-przednia-pni' + SP + '#1' }, psp: { os: [[522, 370], [572, 320]], kol: ['pb', 'ms', 'po'], os3d: 'czesc-przednia-pni' + SP + '#2' }, pdp: { os: [[530, 574], [576, 582]], kol: ['po', 'lok', 'skp', 'skr', 'pp'], os3d: 'czesc-przednia-pni' + SP + '#3' },
    pgt: { os: [[522, 286], [572, 326]], kol: ['pach', 'prom', 'podl', 'pgrz'], os3d: 'czesc-tylna-pni' + SP + '#1' }, pst: { os: [[530, 411], [576, 410]], kol: ['prom', 'podl', 'pgrz'], os3d: 'czesc-tylna-pni' + SP + '#2' }, pdt: { os: [[524, 528], [574, 480]], kol: ['prom', 'pgrz'], os3d: 'czesc-tylna-pni' + SP + '#3' },
    pb_: { os: [[670, 252], [776, 252]], kol: ['pb', 'ms', 'po'], cel: 'peczek-boczny' + SP, os3d: 'peczek-boczny' + SP }, pt: { os: [[670, 396], [744, 392]], kol: ['pach', 'prom', 'podl', 'pgrz'], cel: 'peczek-tylny' + SP, os3d: 'peczek-tylny' + SP }, pp_: { os: [[640, 592], [700, 594]], kol: ['po', 'lok', 'skp', 'skr', 'pp'], cel: 'peczek-przysrodkowy' + SP, os3d: 'peczek-przysrodkowy' + SP }, pp2: { os: [[748, 588], [800, 588]], kol: ['po', 'lok', 'skp', 'skr'] },
    ms: { os: [[880, 200], [940, 178], [1000, 170]], kol: ['C5-ms', 'C6-ms', 'C6-ms1', 'C7-ms'], os3d: 'nerw-miesniowo-skorny' }, pach: { os: [[850, 346], [930, 288], [1000, 268]], os3d: 'nerw-pachowy' }, prom: { os: [[846, 386], [930, 376], [1000, 372]], os3d: 'nerw-promieniowy' },
    poB: { os: [[862, 344], [896, 404]], kol: ['C5-po', 'C6-po', 'C7-po', 'C7-po1'], cel: 'korzen-boczny-nerwu-posrodkowego', os3d: 'korzen-boczny-nerwu-posrodkowego' }, poP: { os: [[866, 552], [896, 524]], kol: ['C8-po', 'Th1-po'], cel: 'korzen-przysrodkowy-nerwu-posrodkowego', os3d: 'korzen-przysrodkowy-nerwu-posrodkowego' }, po: { os: [[952, 480], [1000, 478]], kol: ['C5-po', 'C6-po', 'C7-po', 'C7-po1', 'C8-po', 'Th1-po'], os3d: 'nerw-posrodkowy' },
    lok: { os: [[930, 576], [1000, 575]], kol: ['C8-lok', 'C8-lok1', 'Th1-lok'], os3d: 'nerw-lokciowy' }, skp: { os: [[886, 620], [940, 634], [1000, 638]], os3d: 'nerw-skorny-przysrodkowy-przedramienia' }, skr: { os: [[880, 636], [940, 678], [1000, 694]], os3d: 'nerw-skorny-przysrodkowy-ramienia' },
    grzb: { os: [[322, 176], [350, 142]], os3d: 'nerw-grzbietowy-lopatki' }, podob: { os: [[480, 190], [506, 142]], os3d: 'nerw-podobojczykowy' }, nadl: { os: [[512, 208], [590, 182], [636, 142]], os3d: 'nerw-nadlopatkowy' }, pb: { os: [[814, 212], [838, 176], [846, 142]], os3d: 'nerw-piersiowy-boczny' },
    dlC5: { os: [[262, 304], [296, 392]] }, dlC6: { os: [[254, 352], [294, 440]] }, dlC7: { os: [[250, 460], [292, 530]] }, dlugi: { os: [[316, 640], [322, 724]], os3d: 'nerw-piersiowy-dlugi' },
    pp: { os: [[712, 638], [722, 680], [723, 724]], os3d: 'nerw-piersiowy-przysrodkowy' }, podl: { os: [[790, 470], [806, 560], [818, 680], [820, 724]], os3d: 'nerw-podlopatkowy-gorny' }, pgrz: { os: [[812, 452], [862, 540], [918, 640], [944, 724]], os3d: 'nerw-piersiowo-grzbietowy' },
  };
}
const DLUGIE = { ms: ['n. mięśniowo-skórny', 'n. musculocutaneus'], pach: ['n. pachowy', 'n. axillaris'], prom: ['n. promieniowy', 'n. radialis'], po: ['n. pośrodkowy', 'n. medianus'], lok: ['n. łokciowy', 'n. ulnaris'], skp: ['n. skórny przyśr. przedramienia', 'n. cutaneus antebrachii medialis'], skr: ['n. skórny przyśr. ramienia', 'n. cutaneus brachii medialis'] };
const KROTKIE = { grzb: ['n. grzbietowy łopatki', 350, 116], podob: ['n. podobojczykowy', 506, 116], nadl: ['n. nadłopatkowy', 636, 116], pb: ['n. piersiowy boczny', 846, 116], dlugi: ['n. piersiowy długi', 322, 762], pp: ['n. piersiowy przyśrodkowy', 676, 762], podl: ['nn. podłopatkowe', 828, 762], pgrz: ['n. piersiowo-grzbietowy', 980, 762] };

const korzen = (k, s) => ({ tytul: 'Korzeń ' + k, la: 'radix plexus brachialis', segmenty: [k], zrodlo: 't. V, s. 36–37, 83–84' });
// telefon i tablet w pionie: ten sam splot ułożony z danych, nerwy w jednej kolumnie
const PION = waskiSplot({ korzenie: 'C5 C6 C7 C8 Th1', pnie: { ['pien-gorny' + SP]: 'C5 C6', ['pien-srodkowy' + SP]: 'C7', ['pien-dolny' + SP]: 'C8 Th1' }, nerwy: `
  nerw-grzbietowy-lopatki: C5 [1]
  nerw-piersiowy-dlugi: C5 C6 C7 [1]
  nerw-podobojczykowy: C5 / pien [1]
  nerw-nadlopatkowy: C5 C6 / pien [1]
  nerw-piersiowy-boczny: C5 C6 C7 / pien peczek-boczny${SP} [1]
  nerw-miesniowo-skorny: C5 C6x2 C7 / pien peczek-boczny${SP} [1]
  nerw-pachowy: C5x2 C6 / pien peczek-tylny${SP} [1]
  nerwy-podlopatkowe: C5 C6 C7 / pien peczek-tylny${SP} [1]
  nerw-promieniowy: C5 C6 C7x2 C8 Th1 / pien peczek-tylny${SP} [1]
  nerw-piersiowo-grzbietowy: C6 C7 C8 / pien peczek-tylny${SP} [1]
  nerw-posrodkowy: C5 C6 C7x2 / pien peczek-boczny${SP} [1]
  nerw-posrodkowy: C8 Th1 / pien peczek-przysrodkowy${SP} [1]
  nerw-piersiowy-przysrodkowy: C8 Th1 / pien peczek-przysrodkowy${SP} [1]
  nerw-lokciowy: C8x2 Th1 / pien peczek-przysrodkowy${SP} [1]
  nerw-skorny-przysrodkowy-przedramienia: C8 Th1 / pien peczek-przysrodkowy${SP} [1]
  nerw-skorny-przysrodkowy-ramienia: C8 Th1 / pien peczek-przysrodkowy${SP} [1]` });
export default schemat({
  ...PION, id: 's-splot-ramienny', rodzina: 'splot', tytul: 'Splot ramienny', la: 'plexus brachialis', temat: ['splot-ramienny'], umie: ['przetnij'], pole: [0, -34, 1280, 822],
  // czego nie ma na wąskim rysunku i co wtedy świeci zamiast tego
  naWaskim: { ['korzenie' + SP]: Object.values(KORZEN).join(' '), ['czesc-przednia-pni' + SP]: `peczek-boczny${SP} peczek-przysrodkowy${SP}`, ['czesc-tylna-pni' + SP]: 'peczek-tylny' + SP, 'korzen-boczny-nerwu-posrodkowego': 'nerw-posrodkowy', 'korzen-przysrodkowy-nerwu-posrodkowego': 'nerw-posrodkowy', 'szczelina-tylna-miesni-pochylych': Object.values(KORZEN).join(' '), 'nerw-podlopatkowy-gorny': 'nerwy-podlopatkowe', 'nerw-podlopatkowy-dolny': 'nerwy-podlopatkowe', 'nerw-podlopatkowy-srodkowy': 'nerwy-podlopatkowe' },
  rysuj(R) {
    R.nici({ szer: 5.4, przerwa: .3, odcinki: odcinki(), nici: nici() });
    R.slup({ x: 40, od: 76, doo: 720, segmenty: [['C5', 200], ['C6', 292], ['C7', 402], ['C8', 518], ['Th1', 604]].map(([k, y]) => [k, y, KORZEN[k], k]) });
    // tętnica pachowa: przed pęczkiem tylnym, za widełkami nerwu pośrodkowego
    R.tetnica([[596, 512], [680, 494], [800, 496], [920, 520], [1010, 540]], { napis: 'tętnica pachowa', od: .156, r: R.podNicmi(1) });
    R.naglowki(84, [[112, 330, 'korzenie', 'korzenie' + SP, ['C5', 'C6', 'C7', 'C8', 'Th1']], [330, 486, 'pnie', 'pnie' + SP, ['pg', 'ps', 'pd']], [486, 616, [['części przednie', 'czesc-przednia-pni' + SP, ['pgp', 'psp', 'pdp']], ['części tylne', 'czesc-tylna-pni' + SP, ['pgt', 'pst', 'pdt']]]], [616, 846, 'pęczki'], [846, 1016, 'nerwy']]);
    // nazwy jak rzeki
    R.rzeka('pg', 'pień górny', { cel: 'pien-gorny' + SP }); R.rzeka('ps', 'pień środkowy', { cel: 'pien-srodkowy' + SP }); R.rzeka('pd', 'pień dolny', { cel: 'pien-dolny' + SP, bok: 1 });
    R.rzeka('pb_', 'pęczek boczny', { cel: 'peczek-boczny' + SP }); R.rzeka('pt', 'pęczek tylny', { cel: 'peczek-tylny' + SP }); R.rzeka('pp_', 'pęczek przyśrodkowy', { cel: 'peczek-przysrodkowy' + SP, bok: 1, dx: -42 });
    R.napis(918, 424, 'nap-os', 'korzeń boczny', { cel: 'korzen-boczny-nerwu-posrodkowego', obrys: true, poziom: 2 }); R.napis(908, 545, 'nap-os', 'korzeń przyśrodkowy', { cel: 'korzen-przysrodkowy-nerwu-posrodkowego', obrys: true, poziom: 2 });
    R.napis(400, 470, 'nap-cz', ['szczelina tylna', 'mm. pochyłych'], { cel: 'szczelina-tylna-miesni-pochylych', kot: 'middle', poziom: 2, przy: ['korzenie' + SP, 'pnie' + SP, 'pien-gorny' + SP, 'pien-srodkowy' + SP, 'pien-dolny' + SP, ...Object.values(KORZEN)] });
    // nerwy: przekrój na końcu i nazwa
    for (const c in DLUGIE) R.koniec(NERWY[c][0], { odcinek: c, nazwa: DLUGIE[c][0], la: DLUGIE[c][1] });
    for (const c in KROTKIE) R.koniec(NERWY[c][0], { odcinek: c, nazwa: KROTKIE[c][0], nx: KROTKIE[c][1], ny: KROTKIE[c][2], kot: 'middle', klasa: 'nap-m' });
    R.napis(823, 778, 'nap-m', 'górny', { cel: 'nerw-podlopatkowy-gorny', nici: 'podl', kot: 'end', poziom: 2 }); R.napis(828, 778, 'nap-m', 'i dolny', { cel: 'nerw-podlopatkowy-dolny', nici: 'podl', poziom: 2 });
  },
  karty: {
    ...Object.fromEntries(Object.values(NERWY).map(([id, , porusza, czuje, opis]) => [id, { porusza, czuje, opis }])),
    ...Object.fromEntries(Object.keys(KORZEN).map(k => [KORZEN[k], korzen(k)])),
    ['pien-gorny' + SP]: { opis: 'Z korzeni C5 i C6.' }, ['pien-srodkowy' + SP]: { opis: 'Przedłużenie C7.' }, ['pien-dolny' + SP]: { opis: 'Z korzeni C8 i Th1.' },
    ['peczek-boczny' + SP]: { opis: 'Z części przednich pnia górnego i środkowego.' }, ['peczek-tylny' + SP]: { opis: 'Powstaje z tylnych podziałów całej trójki pni.' }, ['peczek-przysrodkowy' + SP]: { opis: 'To przedni podział pnia dolnego, biegnący dalej.' },
  },
  // zespoły porażeń: s. 39–40
  poCieciu: {
    ['pien-gorny' + SP]: { tytul: 'Zespół Erba-Duchenne’a (typ górny)', zrodlo: 't. V, s. 39–40', wiersze: [{ znak: 'ruch', tytul: 'Nie działają', lista: ['m. naramienny', 'przednia grupa mięśni ramienia', 'niekiedy m. nadgrzebieniowy, m. obły mniejszy i m. odwracacz'], otwarte: true }, { znak: 'czucie', tytul: 'Gorzej czuje', zdanie: 'boczna strona ramienia i przedramienia' }, { znak: 'brak', tytul: 'Jak to widać', zdanie: 'Ręka zwisa przywiedziona i nawrócona.' }] },
    ['pien-srodkowy' + SP]: { tytul: 'Zespół środkowy', zrodlo: 't. V, s. 40', wiersze: [{ znak: 'ruch', tytul: 'Nie działają', lista: ['słabsze prostowanie w łokciu', 'słabsze prostowniki ręki i palców'], otwarte: true }, { znak: 'czucie', tytul: 'Gorzej czuje', zdanie: 'wąski pas na grzbiecie przedramienia i ręki' }, { znak: 'brak', tytul: 'Jak to widać', zdanie: 'Sam zdarza się rzadko – zwykle razem z pniem górnym albo dolnym.' }] },
    ['pien-dolny' + SP]: { tytul: 'Zespół dolny (Klumpkego)', zrodlo: 't. V, s. 40', wiersze: [{ znak: 'ruch', tytul: 'Nie działają', lista: ['mięśnie przedramienia i palców, zginacze bardziej niż prostowniki'], otwarte: true }, { znak: 'czucie', tytul: 'Gorzej czuje', zdanie: 'przyśrodkowa strona ramienia, przedramienia i ręki' }, { znak: 'brak', tytul: 'Jak to widać', zdanie: 'Podobny do porażenia n. pośrodkowego i n. łokciowego naraz; ręka zasiniona, zmiany paznokci.' }] },
  },
});
