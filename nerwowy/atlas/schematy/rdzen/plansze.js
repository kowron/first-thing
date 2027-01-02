// PLANSZE DRÓG – wspólne podkłady i jedna tabela miejsc dla wszystkich schematów połączeń (rodziny/plansza.js).
// Układ mm jest jeden: x od linii pośrodkowej, y do przodu, z w górę od spoidła przedniego. Każdy podkład jest tylko innym rzutem tych samych punktów, więc strukturę opisuje się raz.
// Środki i obrysy struktur widocznych w wolumenie liczy malarz/drogi.py (plytki/wolumen/kotwice.js); jądra pnia, których wolumen nie ma, są niżej – poziom i sąsiedztwo według opisu (t. IV), milimetry z wiedzy ogólnej.
import TYL from '../plytki/wolumen/mozgowie-od-tylu.js';
import TYL_MOZDZEK from '../plytki/wolumen/mozgowie-od-tylu-mozdzek.js';
import POLKULA from '../plytki/wolumen/polkula-od-tylu.js';
import POLKULA_WZG from '../plytki/wolumen/polkula-wzgorze.js';
import PIEN from '../plytki/wolumen/pien-od-tylu.js';
import MOZDZEK from '../plytki/wolumen/mozdzek-od-tylu.js';
import BOK from '../plytki/wolumen/mozgowie-z-boku.js';
import PIEN_BOK from '../plytki/wolumen/pien-z-boku.js';
import LIMB from '../plytki/wolumen/limbiczny-z-boku.js';
import MOZDZEK_BOK from '../plytki/wolumen/mozdzek-z-boku.js';
import POWIERZCHNIA from '../plytki/wolumen/polkula-z-boku.js';
import GORA from '../plytki/wolumen/mozgowie-z-gory.js';
import OBRYSY from '../plytki/wolumen/kotwice.js';

// przekrój rdzenia pod pniem: gotowy obraz płytki rdzen-szyjny i jej obrys (ten sam co OBRYS_C w plytki/_rdzen.js; całej płytki tu nie wczytujemy, bo ten plik jest w rdzeniu)
const RDZEN = { id: 'rdzen-szyjny', gotowy: 1, obrys: [[0, -72], [5, -77], [22, -82], [47, -80], [71, -71], [79, -65], [99, -50], [116, -24], [121, 6], [114, 35], [96, 58], [70, 73], [44, 81], [20, 84], [8, 80], [4, 72], [3, 58], [3, 40], [2.6, 27], [0, 23]] };

/** os: 'x' – widok od tyłu (lewa strona ciała po lewej), 'z' – z góry, przód u góry, 'y' – z boku, przód po lewej; rzut – które obrysy z kotwice.js pasują do ryciny; dno – gdzie kończy się rdzeń (tam staje jego przekrój) */
export const PLANSZE = {
  tyl: { p: TYL, os: 'x', rzut: 't', rdzen: RDZEN, dno: -101 },                       // półkule przecięte czołowo i cały pień
  'tyl-mozdzek': { p: TYL_MOZDZEK, os: 'x', rzut: 't', rdzen: RDZEN, dno: -86 },       // to samo z móżdżkiem przeciętym na wysokości jego jąder
  polkula: { p: POLKULA, os: 'x', rzut: 't' },                                         // lewa półkula w zbliżeniu: jądra podstawne
  'polkula-wzgorze': { p: POLKULA_WZG, os: 'x', rzut: 'w' },                           // lewa półkula przecięta przez tylną część wzgórza
  pien: { p: PIEN, os: 'x', rzut: 't', rdzen: RDZEN, dno: -84 },
  mozdzek: { p: MOZDZEK, os: 'x', rzut: 't', rdzen: RDZEN, dno: -86 },
  bok: { p: BOK, os: 'y', rzut: 'b', dno: -104 }, 'pien-bok': { p: PIEN_BOK, os: 'y', rzut: 'b' },
  limbiczny: { p: LIMB, os: 'y', rzut: 'b' }, 'mozdzek-bok': { p: MOZDZEK_BOK, os: 'y', rzut: 'b' },
  powierzchnia: { p: POWIERZCHNIA, os: 'y', rzut: 'l' },                               // boczna powierzchnia lewej półkuli
  gora: { p: GORA, os: 'z', rzut: 'g' },                                               // półkule przecięte poziomo tuż nad pasmami wzrokowymi, widziane z góry
};

/** identyfikator: [x, y, z, promienie mm (rx, ry, rz) albo jeden, pochylenie] – x dodatnie; stronę wybiera schemat */
const RECZNE = {
  // kora: miejsce na przyśrodkowej powierzchni (z boku); na innych rzutach zakręt ma własny obrys
  'kora-mozgu': [20, 34, 62, [5, 7, 4], 40], 'pierwotna-kora-ruchowa': [38, -26, 78, [8, 7, 4], -4], 'kora-ruchowa': [38, -26, 78, [8, 7, 4], -4], 'zakret-przedsrodkowy': [38, -26, 78, [8, 7, 4], -4], 'kora-przedruchowa': [24, 6, 74, [7, 7, 4], 12], 'plat-czolowy': [20, 44, 52, [7, 7, 4], 46], 'kora-czuciowa': [44, -36, 80, [8, 6, 4], 8],
  // śródmózgowie
  'jadra-nerwu-okoruchowego': [1.4, -32.5, -1.5, [1.5, 1.7, 3]], 'jadro-dodatkowe-nerwu-okoruchowego': [1.2, -34.4, 1, [1, 1.1, 1.8]], 'jadro-nerwu-bloczkowego': [1.3, -36.5, -8, [1.3, 1.4, 1.5]], 'jadra-ciala-suteczkowatego': [2.6, -11.6, -9.6, [2, 2.4, 2.2]], 'cialo-suteczkowate': [2.6, -11.6, -9.6, [2, 2.4, 2.2]], 'ciala-suteczkowate': [2.6, -11.6, -9.6, [2, 2.4, 2.2]], 'jadro-srodmiazszowe': [6, -28, 4.6, [1.5, 1.6, 1.9]], 'istota-szara-srodkowa-srodmozgowia': [2, -36.5, -3.5, [2.4, 2.2, 5.5], -24],
  'pole-nakrywkowe-brzuszne': [3.4, -19.5, -7.5, [2, 2.6, 2]], 'jadro-miedzykonarowe': [0, -23.5, -12.5, [1.6, 1.7, 2.3], -20], 'jadro-grzbietowe-szwu': [0, -37.5, -12.5, [1.3, 1.5, 3.2], -24], 'jadro-posrodkowe-szwu': [0, -34, -18, [1, 1.4, 4], -20], 'nakrywka-srodmozgowia': [5, -28, -7.5, [3.4, 3.4, 4]], 'okolica-przedpokrywowa': [7, -30.5, 3.6, [2.7, 2.2, 1.7]],
  'czesc-drobnokomorkowa-jadra-czerwiennego': [5.4, -21, -3, [3, 3.4, 3]], 'czesc-wielkokomorkowa-jadra-czerwiennego': [5.2, -24, -8.6, [2.3, 2, 1.8]], 'warstwa-zbita-istoty-czarnej': [8.4, -22, -7.4, [4.6, 1.4, 1.5], 28], 'warstwa-siatkowata-istoty-czarnej': [11.6, -17.4, -10.2, [4.8, 1.7, 1.8], 28],
  'istota-szara-wzgorka-gornego': [4, -34.4, -.6, [2.4, 2, 1.7]], 'warstwy-wzgorka-gornego': [5.4, -36.6, 1.8, [3, 1, 1.2]], 'jadro-wzgorka-dolnego': [5, -37.6, -5.8, [2.3, 2.1, 1.9]], 'blaszki-rdzenne-jadra-wzgorka-dolnego': [8.2, -39.4, -6.6, [.9, .8, 1.9]], 'blaszka-pokrywy': [4.8, -36.4, -2.6, [3.6, 2.4, 5.2]],
  'jadro-spoidla-tylnego': [3, -29.5, 2.4, [1.2, 1.2, 1.2]], 'spoidlo-tylne': [0, -31, 3.6], 'spoidlo-uzdeczek': [0, -30, 8.2], 'jadro-uzdeczki-przysrodkowe': [1.9, -25.4, 6.4, [1.1, 1.8, 1.7]], 'jadro-uzdeczki-boczne': [4.4, -26.4, 9.6, [1.6, 2.2, 1.9]],
  // most
  'jadro-grzbietowe-nakrywki': [1.8, -41, -17.5, [1.4, 1.5, 1.8]], 'miejsce-sinawe': [4.4, -43, -20.5, [1.1, 1.1, 3]], 'jadro-miejsca-sinawego': [4.4, -43, -20.5, [1.1, 1.1, 3]], 'jadro-ruchowe-nerwu-trojdzielnego': [6.4, -40, -24, [1.7, 1.7, 2.4]], 'jadra-czuciowe-nerwu-trojdzielnego': [9, -41.5, -25.5, [1.4, 1.5, 3]], 'jadro-nerwu-odwodzacego': [2.6, -43.5, -34, [1.6, 1.5, 1.7]], 'jadro-nerwu-twarzowego': [6.2, -39, -38, [1.8, 1.6, 2.6]], 'jadro-slinowe-gorne': [4.6, -42.5, -39, [1, 1, 1.6]], 'jadro-slinowe-dolne': [4.2, -44.6, -44.4, [1, 1, 1.4]], 'jadra-mostu': [8, -27.5, -29, [6, 5, 7]], 'jadra-ciala-czworobocznego': [6.4, -34, -38, [1.6, 1.5, 2]], 'wzgorek-nerwu-twarzowego': [2.8, -44.6, -34, [2.1, 1.4, 2.4]],
  // rdzeń przedłużony
  'jadra-slimakowe': [10.4, -43.6, -42.6, [1.5, 1.4, 1.8]], 'jadra-przedsionkowe': [8, -45.5, -40.5, [2.6, 1.8, 6.5], -8], 'jadro-przedsionkowe-gorne': [7.2, -44.6, -34.6, [1.6, 1.4, 1.8]], 'jadro-przedsionkowe-boczne': [8.8, -44.8, -39, [1.4, 1.4, 1.9]], 'jadro-przedsionkowe-przysrodkowe': [4.8, -46, -41, [1.6, 1.2, 3.4]], 'jadro-przedsionkowe-dolne': [7.4, -46, -46, [1.3, 1.2, 3.4]],
  'jadro-dwuznaczne': [5.4, -41.5, -50, [1.1, 1.2, 5]], 'jadro-grzbietowe-nerwu-blednego': [3, -48.3, -50.5, [1.1, 1, 4.4]], 'jadro-pasma-samotnego': [4.3, -47.8, -50, [1.2, 1.2, 6], 8], 'jadro-nerwu-podjezykowego': [1.7, -47.6, -51.5, [1.1, 1.1, 5]], 'jadro-smukle': [1.8, -51, -60, [1.2, 1, 3.4]], 'jadro-klinowate': [4.2, -50.5, -58, [1.5, 1.1, 4]], 'jadro-klinowate-dodatkowe': [6.8, -49.5, -54.5, [1.3, 1, 2]], 'jadro-dodatkowe-przysrodkowe-oliwki': [3.6, -38.5, -50, [.9, 1, 3.6]], 'jadra-ruchowe-nerwow-czaszkowych': [2.4, -44, -34, [1.4, 1.5, 9]],
  'twor-siatkowaty': [4.8, -38, -33, [2.6, 3.2, 15], -14], 'czesc-torujaca-tworu-siatkowatego': [4.4, -38, -28, [2.3, 2.6, 8], -8], 'czesc-hamujaca-tworu-siatkowatego': [3.6, -42, -50, [2, 2.4, 6]], 'jadro-nadrdzeniowe': [3.4, -47, -73, [1.2, 1.2, 5.5]], 'nerw-przedsionkowo-slimakowy': [17, -37, -42.5, 0], 'rdzen-kregowy': [3.2, -51, -101, [1.4, 1.4, 1.4]], 'jadro-piersiowe': [2, -50.5, -84, [1, 1, 2.6]], 'rog-tylny-rdzenia-kregowego': [3.8, -52, -84, [1, 1, 2.6]], 'neurony-posredniczace': [3.4, -48, -78, [1.2, 1.2, 2.2]], 'jadra-ruchowe': [3.6, -46, -84, [1.2, 1.2, 2.2]],
  // móżdżek
  'jadro-zebate': [13.4, -57.5, -27.6, [4.8, 8, 4.4], 14], 'jadro-czopowate': [7.2, -55, -24.6, [1.3, 3, 1.9]], 'jadro-kulkowate': [5, -56, -28, [1.3, 2, 1.3]], 'jadro-wierzchu': [2.6, -54.5, -24.6, [1.4, 2.4, 1.6]], 'mozdzek': [33, -66, -33, [7, 9, 6]], 'plat-przedni-mozdzku': [14, -53, -17.8, [7.4, 7, 2.6], -16], 'plat-srodkowy-mozdzku': [38, -78, -31, [8, 10, 6]], 'plat-tylny-mozdzku': [10, -70, -50, [5, 6, 3.4]], 'plat-grudkowo-klaczkowy': [6.5, -50, -46, [3, 4, 3]], 'robak-mozdzku': [0, -64, -37, [2.6, 9, 7]], 'polkule-mozdzku': [40, -70, -27, [8, 9, 5]], 'kora-mozdzku': [26, -76, -45, [7, 8, 5]],
  'pas-przysrodkowy-mozdzku': [2.6, -66, -44, [2.2, 8, 9]], 'pas-posredni-mozdzku': [11, -68, -44, [4.4, 8, 6]], 'pas-boczny-mozdzku': [34, -70, -37, [11, 9, 7]],
  // międzymózgowie
  'jadra-srodblaszkowe': [7.4, -21.5, 7.4, [1.6, 4.6, 3.8]], 'jadro-lukowate-dodatkowe': [11.6, -22.4, 4.4, [1.8, 1.8, 1.8]], 'jadro-brzuszne-tylne': [15.6, -23.3, 7.6, [4.6, 3, 4]], 'jadro-siatkowate-wzgorza': [22, -17, 10, [1, 9, 7]],
  'czesc-drobnokomorkowa-jadra-ciala-kolankowatego-przysrodkowego': [17.4, -29.8, .4, [1.8, 2, 1.8]], 'czesc-wielkokomorkowa-jadra-ciala-kolankowatego-przysrodkowego': [14.4, -27.4, -2.4, [1.5, 1.4, 1.4]],
  'przysadka': [0, -5.4, -24.6, [3, 2.2, 2.4]],
  'pole-h-forela': [6.8, -14.4, -1.4, [1.6, 2, 1.3]], 'przegroda-przezroczysta': [1, 5, 16, [1, 6, 4.4], 14], 'jadra-nerwow-czaszkowych': [2.6, -44, -40, [1.4, 1.6, 8]],
  'pole-boczne-podwzgorza': [6.4, -7.5, -5.4, [1.7, 4.4, 2.2]], 'pole-przedwzrokowe': [3, .6, -7, [2, 2.2, 3]], 'jadro-skrzyzowania': [1.4, -2.4, -12.4, [.9, 1.1, 1]], 'jadro-nadwzrokowe': [5, -1.6, -9.6, [1.3, 1.9, 1.2]], 'jadro-przykomorowe': [1.6, -4.6, -3.4, [1, 1.5, 2.8]], 'jadro-lejka': [1.2, -7.4, -13, [1, 1.4, 1.2]], 'lejek': [0, -4.6, -17, 0], 'plat-przedni-przysadki': [0, 1, -25, [5, 3.4, 2.8]], 'plat-tylny-przysadki': [0, -5.4, -24.6, [3, 2.2, 2.4]], 'skrzyzowanie-wzrokowe': [0, .8, -13.6],
  // węchomózgowie i układ limbiczny
  'opuszka-wechowa': [3.4, 40, -30, [2.4, 5.4, 1.5], 8], 'trojkat-wechowy': [9, 8, -18.5], 'pierwotna-kora-wechowa': [20, -1, -18, [5, 4.4, 2.2]], 'wtorna-kora-wechowa': [20, -13, -27, [4, 6, 2.6]], 'istota-dziurkowana-przednia': [14.6, 2.7, -13.6, [4, 4.4, 1.3]], 'przegroda-kresomozgowia': [2.4, 5.6, .6, [1.6, 1.9, 4.4]], 'zakret-przykrancowy': [2.4, 6.4, -2, [1.6, 1.8, 4]], 'zakret-hipokampa': [22, -18, -25, [5, 12, 3], 6], 'podkladka': [22, -29, -18.4, [4, 6, 1.6], -20],
};
/** całość złożona z osobnych części (każda ma swój kształt) i druga nazwa tego samego miejsca */
const CALOSCI = { prazkowie: ['skorupa', 'jadro-ogoniaste'], 'cialo-prazkowane': ['skorupa', 'jadro-ogoniaste'], 'uklad-limbiczny': ['przegroda-kresomozgowia', 'zakret-obreczy', 'hipokamp', 'cialo-migdalowate'] }, INACZEJ = { 'jadra-poduszki': 'poduszka-wzgorza', 'jadro-ciala-kolankowatego-przysrodkowego': 'cialo-kolankowate-przysrodkowe', 'jadra-ciala-kolankowatego-bocznego': 'cialo-kolankowate-boczne' };
/** miejsce struktury na podkładzie o danym rzucie: s – środek (mm), r – promienie, o(rzut) – obrys, jeśli wolumen go zna */
export const kotwica = (id0, rz = 't') => {
  const id = INACZEJ[id0] || id0, r = RECZNE[id], C = CALOSCI[id], w = OBRYSY[C ? C[0] : id], o = n => (n === 'l' ? w?.l || (r ? null : w?.b) : w?.[n]); if (C) return { czesci: C };
  if (r && !w?.['s' + rz]) { const [x, y, z, q = 1.6, kat = 0] = r; return { s: [x, y, z], r: Array.isArray(q) ? q : [q, q, q], kat, o: n => (OBRYSY[id]?.s?.some(Boolean) && !RECZNE[id] ? o(n) : null) }; } return w && { s: w['s' + rz] || w.s, r: [2, 2, 2], o };
};

/** Którędy biegną drogi. Punkty od początku do końca; x dodatnie – strona, z której droga wychodzi, ujemne – po skrzyżowaniu. pas: 1 – długi pęczek, do którego inne drogi dołączają i z którego odchodzą po drodze. */
export const TORY = {
  'drogi-korowo-rdzeniowe': [[35, -12, 52], [28, -13, 32], [21, -14, 13], [16.8, -16, 0], [13.4, -18, -11], [7.5, -25, -28], [3.6, -36, -50], [2.2, -39, -59], [-2.4, -44, -67], [-4.8, -49, -78], [-4.6, -50, -92]],
  'droga-czerwienno-rdzeniowa': [[2.2, -23, -9.5], [-2.6, -25, -13], [-7.4, -34, -24], [-8.6, -41, -44], [-6.2, -45, -62], [-3.8, -48, -80]],                                      // skrzyżowanie brzuszne nakrywki (s. 110, 247)
  'droga-siatkowo-rdzeniowa-przysrodkowa': [[3.6, -43, -56], [2.4, -45, -68], [2, -47, -84]],                                                                                       // głównie nieskrzyżowana (s. 111, 169)
  'droga-siatkowo-rdzeniowa-boczna': [[1.6, -44, -57], [-2.6, -45, -63], [-5, -48, -74], [-5, -50, -86]],                                                                            // głównie skrzyżowana (s. 111)
  'droga-przedsionkowo-rdzeniowa': [[7.2, -43, -55], [5.2, -45, -68], [4.4, -47, -84]], 'droga-przedsionkowo-rdzeniowa-boczna': [[8, -43, -52], [5.4, -45, -66], [4.4, -47, -80]],     // boczna nieskrzyżowana, przyśrodkowa skrzyżowana (s. 112)
  'droga-przedsionkowo-rdzeniowa-przysrodkowa': [[3, -46, -51], [-1.4, -46, -58], [-2.2, -46, -68], [-2, -47, -80]],
  'droga-pokrywowo-rdzeniowa': [[4.6, -32, -5], [1.4, -28.5, -9], [-2, -30, -13], [-2.2, -38, -26], [-2, -43, -46], [-1.9, -46, -64], [-1.8, -47, -82]],                                // skrzyżowanie grzbietowe nakrywki (s. 111, 253)
  'droga-korowo-siatkowa': [[20.4, 6, 48], [20.2, -8, 27], [16.2, -14, 11], [11.8, -19, -7], [9.2, -28, -19]],
  'wlokna-korowo-prazkowiowe': [[26.6, 6, 48], [28.4, 2, 25]],
  'polaczenia-kory-z-galka-blada': [[24.4, 4, 48], [24.8, 0, 26], [21.6, -4, 12]],
  'polaczenia-kory-z-istota-czarna': [[22.4, 0, 48], [22.4, -8, 27], [18, -14, 11], [14, -17, 0]],
  'polaczenia-kory-z-jadrem-czerwiennym': [[18.2, -4, 48], [18.2, -10, 28], [14.4, -15, 13], [10, -20, 5]],
  'droga-korowo-niskowzgorzowa': [[20, 2, 48], [20, -8, 27], [15.6, -13, 9]],
  'peczek-przysrodkowy-przodomozgowia': [[5, 1, -8.5], [5, -5, -9.5], [4.6, -12.5, -9.6], [4, -16.5, -8.8]],
  'peczek-podluzny-grzbietowy': [[1.4, -14, .5], [1.4, -22, 2], [1.6, -30, 1]],
  'peczek-tylozgiety': [[3, -27, 3], [3, -26.5, -3], [1.4, -25, -8.5]],
  'droga-suteczkowo-miedzykonarowa': [[2, -15.5, -14.5], [1.2, -19.5, -15]],
  // móżdżek: konary i drogi (s. 101–104, 162, 220–223, 247–248)
  'konar-gorny-mozdzku': [[9.4, -50, -23.6], [7.6, -45.5, -19], [5, -40, -14]], 'skrzyzowanie-konarow-gornych-mozdzku': [[0, -31, -10.5]], 'skrzyzowanie-brzuszne-nakrywki': [[0, -24.5, -9]], 'konar-srodkowy-mozdzku': [[17, -40, -31]], 'konar-dolny-mozdzku': [[11.6, -47, -42]],
  'droga-mozdzkowo-wzgorzowa': [[-4.6, -27, -4.5], [-9, -22, 3]], 'droga-mozdzkowo-czerwienna': [[-3, -27.5, -8.4]], 'droga-mozdzkowo-siatkowa-gorna': [[10.4, -43, -24], [8.4, -41, -30]], 'cialo-przypowrozkowe': [[5.4, -51, -30], [8.4, -48, -34.6]], 'peczek-haczykowaty-mozdzku': [[0, -54, -20], [-7, -49, -16.6], [-13, -46, -21], [-12.8, -46, -33]],
  'droga-przedsionkowo-mozdzkowa': [[11, -47, -41], [11, -49, -45]], 'drogi-rdzeniowo-mozdzkowe': [[5.6, -48, -78], [8.6, -48, -60], [13.4, -47, -43], [17, -50, -28]], 'droga-klinowo-mozdzkowa': [[9.6, -48, -49], [15.6, -48, -38], [19.4, -52, -26]], 'droga-jadrowo-mozdzkowa': [[14, -44, -26], [21, -52, -33]], 'droga-siatkowo-mozdzkowa': [[10, -43, -48], [17, -48, -46]],
  'droga-pokrywowo-mozdzkowa': [[4.4, -42, -11], [2.6, -48, -20]], 'droga-oliwkowo-mozdzkowa-dodatkowa': [[-2, -41, -52], [-9, -44, -49], [-9.6, -49, -41]], 'droga-mostowo-mozdzkowa': [[2, -28, -29.5], [-8, -30, -30], [-17, -40, -31.5], [-26, -52, -32]], 'droga-oliwkowo-mozdzkowa': [[0, -41, -47.5], [-7, -43, -46.5], [-13, -46, -41], [-20, -52, -33]],
  'droga-rdzeniowo-mozdzkowa-tylna': [[5.4, -48, -78], [8.4, -48, -60], [12, -47, -44]], 'droga-rdzeniowo-mozdzkowa-przednia': [[-1, -50, -83], [-5.6, -47, -76], [-8.6, -44, -56], [-12, -38, -34], [-12.4, -40, -20]],
  'droga-oliwkowo-rdzeniowa': [[7.4, -41, -58], [5.4, -45, -68], [4.8, -47, -80]], 'droga-czerwienno-siatkowa': [[6.6, -26, -13]], 'droga-czerwienno-oliwkowa': [[8.4, -28, -16], [9.6, -34, -32]],
  // wstęgi i sznury tylne (s. 99, 151–152, 186)
  'peczek-smukly': [[1.6, -51.4, -84], [1.6, -51.4, -72]], 'peczek-klinowaty': [[3.8, -51, -84], [4, -51, -72]], 'wlokna-lukowate-wewnetrzne': [[2.4, -46, -58.4]], 'skrzyzowanie-wsteg': [[0, -42.5, -57.6]], 'wstega-przysrodkowa': [[-2.2, -39, -50], [-3.4, -36, -38], [-6, -32, -22], [-9.4, -29, -10], [-13.6, -26, 0]], 'skrzyzowanie-piramid': [[0, -42, -64.6]], 'piramida-rdzenia-przedluzonego': [[3.2, -36, -44], [3, -37.5, -56]],
  'droga-korowo-rdzeniowa-boczna': [[-3.6, -46, -70], [-4.8, -49, -80], [-4.8, -50, -88]], 'droga-korowo-rdzeniowa-przednia': [[1.2, -43, -68], [1.1, -45, -80], [1.1, -46, -88]],
  'wstega-boczna': [[7.6, -35, -30], [8.8, -37, -18], [7.6, -38.6, -10.4]], 'droga-przedsionkowo-wzgorzowa': [[6, -38, -28], [8, -32, -12], [10, -26, 0]], 'droga-przedsionkowo-siatkowa': [[6.6, -43, -46]],
  'droga-korowo-jadrowa': [[33, -10, 50], [25, -6, 28], [16.6, -3, 10], [13.6, -13, -4]], 'odnogi-mozgu': [[11.4, -19, -13]], 'kolano-torebki-wewnetrznej': [[15.6, -2, 10]],
  'droga-czolowo-mostowa': [[20, 8, 48], [17, 2, 24], [12.4, -12, 3]], 'droga-ciemieniowo-potyliczno-skroniowo-mostowa': [[46, -20, 2], [28, -22, 3], [18, -21, -5]], 'wlokna-poprzeczne-mostu': [[-2, -28, -29]],
  'wlokna-korzeniowe-nerwu-bloczkowego': [[3.6, -38.5, -9], [3.4, -41.6, -11.8]], 'skrzyzowanie-nerwow-bloczkowych': [[0, -43, -13.6]], 'nerw-bloczkowy': [[-4.6, -43.6, -15], [-11, -40, -17], [-18, -32, -16]],
  'droga-mozdzkowo-przedsionkowa': [[9.8, -46.5, -39]], 'droga-mozdzkowo-siatkowa-dolna': [[8.6, -45, -47]], 'droga-mozdzkowo-siatkowa-srodkowa': [[10, -38, -34]], 'wlokna-korzeniowe-nerwu-przedsionkowo-slimakowego': [[18, -37, -43], [12.6, -42, -41.6]], 'zaslona-rdzeniowa-gorna': [[-5, -46, -19]],
  // droga wzrokowa i słuchowa (s. 403–408, 393–394)
  'nerw-wzrokowy': [[25, 28, -14], [18, 18, -14], [8, 7, -14]], 'skrzyzowanie-wzrokowe': [[0, 0, -13]], 'pasmo-wzrokowe': [[7, -4, -11], [15, -10, -8], [21, -20, -4]], 'korzen-boczny-pasma-wzrokowego': [[22, -21, -4]], 'korzen-przysrodkowy-pasma-wzrokowego': [[15, -19, -5]],
  'kolano-skroniowe': [[31, -18, -4], [40, -12, -8], [45, -26, -5]], 'kolano-potyliczne': [[24, -84, 4]], 'warstwa-strzalkowa-zewnetrzna': [[42, -44, 0], [34, -68, 3]], 'promienistosc-wzrokowa': [[31, -18, -4], [40, -12, -8], [45, -26, -4], [42, -46, 0], [33, -70, 3], [22, -86, 5]], 'promienistosc-sluchowa': [[24, -24, 2], [36, -20, 6]], 'trojkatne-pole-wernickego': [[26, -26, 0]], 'czesc-zasoczewkowa-torebki-wewnetrznej': [[30, -22, 2]], 'czesc-podsoczewkowa-torebki-wewnetrznej': [[33, -19, 2]],
  'ramie-wzgorka-gornego': [[15, -31, 1]], 'ramie-wzgorka-dolnego': [[12, -34, -3]], 'droga-siatkowkowo-podwzgorzowa': [[4, -1.5, -12]], 'korzen-wzrokowy-podstawny': [[16, -14, -10], [15, -22, -11]], 'droga-siatkowkowo-pokrywowa': [[19, -22, -4], [17, -28, 0]], 'wlokna-z-siatkowki-do-okolicy-przedpokrywowej': [[13, -21, -3], [10, -27, 2]], 'droga-korowo-pokrywowa': [[20, -80, 6], [27, -58, 6], [22, -42, 5], [12, -38, 3]], 'nerw-okoruchowy': [[3, -26, -8], [7, -14, -14], [15, 6, -18], [25, 24, -20]],
  // międzymózgowie i układ limbiczny (s. 290–298, 342–347, 357–361, 374–375, 382–388)
  'peczek-niskowzgorzowy': [[15, -9.5, -1.4]], 'petla-soczewkowa': [[15.6, -5, -6], [9, -10, -5.4]], 'peczek-soczewkowy': [[15.6, -10, 2], [10, -13, 1.4]], 'peczek-wzgorzowy': [[8, -14, 4.6], [9, -11, 9]],
  'polaczenia-prazkowia-z-galka-blada': [], 'polaczenia-prazkowia-z-istota-czarna': [[21, -8, -7], [16, -13, -10.6]], 'wlokna-z-istoty-czarnej-do-prazkowia': [[14, -15, -5.4], [21, -8, -3.6]], 'wlokna-z-galki-bladej-do-istoty-czarnej': [[15.4, -11, -4.6]], 'wlokna-wzgorzowo-prazkowiowe': [[13, -18, 13], [19, -8, 17]],
  'sklepienie': [[26, -34, -6], [19, -42, 6], [9, -42, 17], [3, -30, 22], [2, -14, 23], [2, -3, 16], [2.4, -.5, 6], [2.6, -5, -3]], 'czesc-ukryta-slupa-sklepienia': [[2.4, -.8, 4], [2.6, -5, -3]], 'peczek-suteczkowo-wzgorzowy': [[3.4, -12, -3], [4.6, -11.6, 5]], 'peczek-suteczkowo-nakrywkowy': [[3.2, -15, -2.6], [3.6, -22, -4.4]], 'peczek-suteczkowy-glowny': [[3, -12.6, -5]], 'konar-ciala-suteczkowatego': [[3, -24, -10], [2.8, -17, -11]],
  'strzepek-hipokampa': [[26, -37, -3]], 'odnoga-sklepienia': [[15, -43, 9]], 'spoidlo-sklepienia': [[0, -40, 18]], 'trzon-sklepienia': [[2, -23, 23]], 'czesc-wolna-slupa-sklepienia': [[2, -3, 15.6]],
  'konar-wzgorza-przedni': [[6, 2, 14], [6, 12, 22]], 'obrecz': [[6, 33, 16], [6, 22, 32], [6, 0, 36], [6, -24, 36], [6, -44, 26], [12, -46, 8], [20, -36, -14]], 'wlokna-przeszywajace': [[24, -20, -21]], 'prazek-krancowy': [[28, -24, -8], [26, -38, 6], [19, -36, 20], [12, -18, 24], [8, -3, 14], [5, 1, 1]], 'droga-migdalowata-brzuszna': [[18, -2, -11], [10, -2, -9.4]],
  'prazek-rdzenny-wzgorza': [[3.4, 0, 2], [3.4, -8, 9.6], [3.4, -17, 11.6]], 'wlokna-z-galki-bladej-do-jader-uzdeczki': [[13, -9, 6], [8, -18, 12]], 'drogi-podwzgorzowo-siatkowe': [[4.4, -20, -9.6], [4.4, -30, -20]], 'polaczenia-podwzgorzowo-rdzeniowe': [[5, -22, -12], [5.4, -34, -30], [5, -44, -54]], 'drogi-podwzgorzowo-wzgorzowe': [[5, -9, 2]], 'droga-nadwzrokowo-przysadkowa': [[2, -3.4, -14], [0, -4.8, -18]], 'droga-przykomorowo-przysadkowa': [[1.6, -5.6, -9], [0, -5.6, -18]], 'droga-guzowo-przysadkowa': [[.6, -6, -15.4]],
  // węch i smak (s. 300–302, 364–368, 411–412)
  'pasmo-wechowe': [[4.6, 32, -28], [7, 20, -23], [8.4, 12, -19.6]], 'prazek-wechowy-boczny': [[13, 5, -17.4]], 'pasmo-samotne': [[5.4, -46, -46]], 'wlokna-z-jadra-pasma-samotnego-do-wzgorza': [[1.6, -45, -44], [-2, -41, -36], [-5, -33, -18], [-9, -27, -3]], 'wlokna-z-jadra-pasma-samotnego-do-podwzgorza': [[4.4, -36, -28], [5, -22, -8]],
  'otwor-miedzykomorowy': [[4, -2, 11]], 'wodociag-mozgu': [[0, -33, -2], [0, -37, -9], [0, -42, -17]],
  'peczek-podluzny-przysrodkowy': { pas: 1, p: [[4.2, -30.5, 3], [3.9, -33, -2], [3.3, -36, -8], [2.2, -39, -16], [1.4, -41.5, -24], [1.1, -43.6, -33], [1.1, -45, -44], [1.1, -45.6, -56], [1.4, -45.4, -66], [1.8, -46.4, -76], [1.9, -47.6, -86]] },
};
/** oś pnia i międzymózgowia: tędy biegną długie połączenia, które nie mają w opisie własnej nazwy drogi (od rdzenia przedłużonego do okolicy przegrody) */
export const OS = [[3.4, -47, -66], [3.6, -44, -54], [3.8, -40, -42], [3.8, -36.5, -30], [3.8, -32.5, -19], [4, -28, -10.5], [4.8, -20, -5.5], [5.6, -11, -4], [5.8, -3, -3], [5.5, 4, -.5], [5, 10, 4], [5, 16, 8]];
export const tor = id => { const t = TORY[id]; return !t || t.length === 0 ? null : Array.isArray(t) ? { p: t } : t; };
