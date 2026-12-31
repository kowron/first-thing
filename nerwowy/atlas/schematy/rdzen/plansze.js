// PLANSZE DRÓG – wspólne podkłady i jedna tabela miejsc dla wszystkich schematów połączeń (rodziny/plansza.js).
// Układ mm jest jeden: x od linii pośrodkowej, y do przodu, z w górę od spoidła przedniego. Każdy podkład jest tylko innym rzutem tych samych punktów, więc strukturę opisuje się raz.
// Środki i obrysy struktur widocznych w wolumenie liczy malarz/drogi.py (plytki/wolumen/kotwice.js); jądra pnia, których wolumen nie ma, są niżej – poziom i sąsiedztwo według opisu (t. IV), milimetry z wiedzy ogólnej.
import TYL from '../plytki/wolumen/mozgowie-od-tylu.js';
import PIEN from '../plytki/wolumen/pien-od-tylu.js';
import BOK from '../plytki/wolumen/mozgowie-z-boku.js';
import PIEN_BOK from '../plytki/wolumen/pien-z-boku.js';
import OBRYSY from '../plytki/wolumen/kotwice.js';

// przekrój rdzenia pod pniem: gotowy obraz płytki rdzen-szyjny i jej obrys (ten sam co OBRYS_C w plytki/_rdzen.js; całej płytki tu nie wczytujemy, bo ten plik jest w rdzeniu)
const RDZEN = { id: 'rdzen-szyjny', gotowy: 1, obrys: [[0, -72], [5, -77], [22, -82], [47, -80], [71, -71], [79, -65], [99, -50], [116, -24], [121, 6], [114, 35], [96, 58], [70, 73], [44, 81], [20, 84], [8, 80], [4, 72], [3, 58], [3, 40], [2.6, 27], [0, 23]] };

/** os: 'x' – widok od tyłu (lewa strona ciała po lewej), 'y' – z boku, przód po lewej; dno – gdzie kończy się rdzeń (tam staje jego przekrój) */
export const PLANSZE = {
  tyl: { p: TYL, os: 'x', rdzen: RDZEN, dno: -101 }, pien: { p: PIEN, os: 'x', rdzen: RDZEN, dno: -84 },
  bok: { p: BOK, os: 'y', dno: -104 }, 'pien-bok': { p: PIEN_BOK, os: 'y' },
};

/** identyfikator: [x, y, z, promienie mm (rx, ry, rz) albo jeden, pochylenie] – x dodatnie; stronę wybiera schemat */
const RECZNE = {
  // kora: miejsce na przekroju (od tyłu) i na przyśrodkowej powierzchni (z boku)
  'kora-mozgu': [20, 34, 62, [5, 7, 4], 40], 'pierwotna-kora-ruchowa': [38, -26, 78, [8, 7, 4], -4], 'zakret-przedsrodkowy': [38, -26, 78, [8, 7, 4], -4], 'kora-przedruchowa': [24, 6, 74, [7, 7, 4], 12], 'plat-czolowy': [20, 44, 52, [7, 7, 4], 46], 'uklad-limbiczny': [6, 23, 14, [3, 6, 8], -28],
  // śródmózgowie
  'jadra-nerwu-okoruchowego': [1.4, -32.5, -1.5, [1.5, 1.7, 3]], 'jadro-nerwu-bloczkowego': [1.3, -36.5, -8, [1.3, 1.4, 1.5]], 'jadra-ciala-suteczkowatego': [2.6, -11.6, -9.6, [2, 2.4, 2.2]], 'cialo-suteczkowate': [2.6, -11.6, -9.6, [2, 2.4, 2.2]], 'jadro-srodmiazszowe': [6, -28, 4.6, [1.5, 1.6, 1.9]], 'istota-szara-srodkowa-srodmozgowia': [2, -36.5, -3.5, [2.4, 2.2, 5.5], -24],
  'pole-nakrywkowe-brzuszne': [3.4, -19.5, -7.5, [2, 2.6, 2]], 'jadro-miedzykonarowe': [0, -23.5, -12.5, [1.6, 1.7, 2.3], -20], 'jadro-grzbietowe-szwu': [0, -37.5, -12.5, [1.3, 1.5, 3.2], -24], 'jadro-posrodkowe-szwu': [0, -34, -18, [1, 1.4, 4], -20],
  // most
  'jadro-grzbietowe-nakrywki': [1.8, -41, -17.5, [1.4, 1.5, 1.8]], 'miejsce-sinawe': [4.4, -43, -20.5, [1.1, 1.1, 3]], 'jadro-ruchowe-nerwu-trojdzielnego': [6.4, -40, -24, [1.7, 1.7, 2.4]], 'jadro-nerwu-odwodzacego': [2.6, -43.5, -34, [1.6, 1.5, 1.7]], 'jadro-nerwu-twarzowego': [6.2, -39, -38, [1.8, 1.6, 2.6]], 'jadro-slinowe-gorne': [4.6, -42.5, -39, [1, 1, 1.6]], 'jadra-mostu': [8, -27.5, -29, [6, 5, 7]],
  // rdzeń przedłużony
  'jadra-przedsionkowe': [8, -45.5, -40.5, [2.6, 1.8, 6.5], -8], 'jadro-dwuznaczne': [5.4, -41.5, -50, [1.1, 1.2, 5]], 'jadro-grzbietowe-nerwu-blednego': [3, -48.3, -50.5, [1.1, 1, 4.4]], 'jadro-pasma-samotnego': [4.3, -47.8, -50, [1.2, 1.2, 6], 8], 'jadro-nerwu-podjezykowego': [1.7, -47.6, -51.5, [1.1, 1.1, 5]], 'jadro-smukle': [1.8, -51, -60, [1.2, 1, 3.4]], 'jadro-klinowate': [4.2, -50.5, -58, [1.5, 1.1, 4]],
  'twor-siatkowaty': [4.8, -38, -33, [2.6, 3.2, 15], -14], 'jadro-nadrdzeniowe': [3.4, -47, -73, [1.2, 1.2, 5.5]], 'nerw-przedsionkowo-slimakowy': [17, -37, -42.5, [0, 0, 0]],
  'rdzen-kregowy': [3.2, -51, -101, [1.4, 1.4, 1.4]],
};
/** całość złożona z osobnych części: każda ma swój kształt */
const CALOSCI = { prazkowie: ['skorupa', 'jadro-ogoniaste'] };
export const kotwica = id => { const r = RECZNE[id], C = CALOSCI[id], w = OBRYSY[C ? C[0] : id]; if (C) return { s: w[0], tyl: w[1], bok: w[2], reszta: C.slice(1).map(c => ({ tyl: OBRYSY[c][1], bok: OBRYSY[c][2] })) }; if (r) { const [x, y, z, q = 1.6, kat = 0] = r; return { s: [x, y, z], r: Array.isArray(q) ? q : [q, q, q], kat, tyl: w?.[1] }; } return w && { s: w[0], tyl: w[1], bok: w[2] }; };

/** Którędy biegną drogi. Punkty od początku do końca; x dodatnie – strona, z której droga wychodzi, ujemne – po skrzyżowaniu. pas: 1 – długi pęczek, do którego inne drogi dołączają i z którego odchodzą po drodze. */
export const TORY = {
  'drogi-korowo-rdzeniowe': [[35, -12, 52], [28, -13, 32], [21, -14, 13], [16.8, -16, 0], [13.4, -18, -11], [7.5, -25, -28], [3.6, -36, -50], [2.2, -39, -59], [-2.4, -44, -67], [-4.8, -49, -78], [-4.6, -50, -92]],
  'droga-czerwienno-rdzeniowa': [[2.2, -23, -9.5], [-2.6, -25, -13], [-7.4, -34, -24], [-8.6, -41, -44], [-6.2, -45, -62], [-3.8, -48, -80]],                                      // skrzyżowanie brzuszne nakrywki (s. 247)
  'drogi-siatkowo-rdzeniowe': [[3.6, -43, -56], [2.4, -45, -68], [2, -47, -84]],
  'droga-przedsionkowo-rdzeniowa': [[7.2, -43, -55], [5.2, -45, -68], [4.4, -47, -84]],
  'droga-korowo-siatkowa': [[20.4, 6, 48], [20.2, -8, 27], [16.2, -14, 11], [11.8, -19, -7], [9.2, -28, -19]],
  'wlokna-korowo-prazkowiowe': [[26.6, 6, 48], [28.4, 2, 25]],
  'polaczenia-kory-z-galka-blada': [[24.4, 4, 48], [24.8, 0, 26], [21.6, -4, 12]],
  'polaczenia-kory-z-istota-czarna': [[22.4, 0, 48], [22.4, -8, 27], [18, -14, 11], [14, -17, 0]],
  'polaczenia-kory-z-jadrem-czerwiennym': [[18.2, -4, 48], [18.2, -10, 28], [14.4, -15, 13], [10, -20, 5]],
  'peczek-przysrodkowy-przodomozgowia': [[5, 1, -8.5], [5, -5, -9.5], [4.6, -12.5, -9.6], [4, -16.5, -8.8]],
  'peczek-podluzny-grzbietowy': [[1.4, -14, .5], [1.4, -22, 2], [1.6, -30, 1]],
  'peczek-tylozgiety': [[3, -27, 3], [3, -26.5, -3], [1.4, -25, -8.5]],
  'droga-suteczkowo-miedzykonarowa': [[2, -15.5, -14.5], [1.2, -19.5, -15]],
  'peczek-podluzny-przysrodkowy': { pas: 1, p: [[4.2, -30.5, 3], [3.9, -33, -2], [3.3, -36, -8], [2.2, -39, -16], [1.4, -41.5, -24], [1.1, -43.6, -33], [1.1, -45, -44], [1.1, -45.6, -56], [1.4, -45.4, -66], [1.8, -46.4, -76], [1.9, -47.6, -86]] },
};
/** oś pnia i międzymózgowia: tędy biegną długie połączenia, które nie mają w opisie własnej nazwy drogi (od rdzenia przedłużonego do okolicy przegrody) */
export const OS = [[3.4, -47, -66], [3.6, -44, -54], [3.8, -40, -42], [3.8, -36.5, -30], [3.8, -32.5, -19], [4, -28, -10.5], [4.8, -20, -5.5], [5.6, -11, -4], [5.8, -3, -3], [5.5, 4, -.5], [5, 10, 4], [5, 16, 8]];
export const tor = id => { const t = TORY[id]; return !t ? null : Array.isArray(t) ? { p: t } : t; };
