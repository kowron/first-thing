// WZÓR: SPLOT. Pełny przykład do naśladowania: s/s-splot-ramienny.js.
// Ten wzór to mały wycinek splotu ramiennego (t. V, s. 36–38, 44, 62, 68–70): dwa korzenie, pień, pęczek, cztery nerwy.
// Barwa nici = korzeń (z1 najwyższy, jasny … z5 najniższy, ciemny; przy większej liczbie korzeni także półtony z12, z23, z34, z45).
// Liczba nici = udział korzenia w nerwie; gdy Bochenek go nie podaje – po jednej.
import { schemat } from '../rdzen/klocki.js';

// tu wpisz korzenie: skrót → [identyfikator, ton, y na rdzeniu]
const KORZENIE = { C8: ['nerwy-szyjne.c8', 'z4', 260], Th1: ['nerwy-piersiowe.th1', 'z5', 470] };
// tu wpisz nerwy: skrót używany w tym pliku → [identyfikator, korzenie]
const NERWY = { lok: ['nerw-lokciowy', 'C8 Th1'], skp: ['nerw-skorny-przysrodkowy-przedramienia', 'C8 Th1'], skr: ['nerw-skorny-przysrodkowy-ramienia', 'C8 Th1'], pp: ['nerw-piersiowy-przysrodkowy', 'C8 Th1'] };
const ILE = { 'C8>lok': 2 };                                              // tu wpisz, gdzie jest więcej niż jedna nić

/** nić = z którego korzenia, przez jakie odcinki, do którego nerwu; zawsze od rdzenia ku obwodowi */
const nici = () => Object.entries(NERWY).flatMap(([nerw, [cel, korzenie]]) => korzenie.split(' ').flatMap(k => Array.from({ length: ILE[`${k}>${nerw}`] || 1 }, (_, i) => (
  { id: `${k}-${nerw}${i || ''}`, skr: nerw, cel, ton: KORZENIE[k][1], war: 1, droga: [k, 'pien', 'peczek', nerw] }))));

/** odcinek: os – punkty od rdzenia ku obwodowi; kol – kolejność nici w poprzek, od góry (skrót, cel albo id nici); cel – struktura, którą ten odcinek jest; os3d – oś tego samego odcinka na ciele */
const kol = ['lok', 'skp', 'skr', 'pp'];
const odcinki = () => ({
  C8: { os: [[98, 260], [220, 262]], kol, os3d: 'galaz-brzuszna-nerwu-rdzeniowego#8' }, Th1: { os: [[98, 470], [220, 466]], kol, os3d: 'galaz-brzuszna-nerwu-rdzeniowego#9' },
  pien: { os: [[360, 366], [480, 366]], kol, cel: 'pien-dolny-splotu-ramiennego', os3d: 'pien-dolny-splotu-ramiennego' }, peczek: { os: [[620, 370], [740, 370]], kol, cel: 'peczek-przysrodkowy-splotu-ramiennego', os3d: 'peczek-przysrodkowy-splotu-ramiennego' },
  lok: { os: [[880, 240], [1000, 226]], os3d: 'nerw-lokciowy' }, skp: { os: [[880, 366], [1000, 366]], os3d: 'nerw-skorny-przysrodkowy-przedramienia' }, skr: { os: [[880, 480], [1000, 500]], os3d: 'nerw-skorny-przysrodkowy-ramienia' },
  pp: { os: [[772, 520], [776, 640]], os3d: 'nerw-piersiowy-przysrodkowy' },
});

export default schemat({
  id: 's-wzor-splot', rodzina: 'splot',                                   // tu wpisz identyfikator sceny z dane/sceny_*.json
  tytul: 'Wzór: splot', la: 'plexus brachialis',                          // tu wpisz krótki tytuł (do ok. 30 znaków) i łacinę z rejestru
  temat: ['splot-ramienny'],                                              // tu wpisz, o czym jest schemat; karta tej struktury otworzy go w pierwszej kolejności
  umie: ['przetnij'],
  rysuj(R) {
    R.nici({ szer: 5.4, przerwa: .3, odcinki: odcinki(), nici: nici() });
    // rdzeń kręgowy z lewej: segmenty z podpisami
    R.slup({ x: 40, od: 110, doo: 620, segmenty: Object.entries(KORZENIE).map(([k, [cel, , y]]) => [k, y, cel, k]) });
    // nagłówki kolumn: [x od, x do, tekst, identyfikator (można pominąć), odcinki]
    R.naglowki(98, [[112, 340, 'korzenie', 'korzenie-splotu-ramiennego', ['C8', 'Th1']], [340, 560, 'pień'], [560, 820, 'pęczek'], [820, 1016, 'nerwy']]);
    // nazwy wzdłuż odcinków, jak nazwy rzek na mapie: bok −1 nad nićmi (domyślnie), 1 pod nimi
    R.rzeka('pien', 'pień dolny', { cel: 'pien-dolny-splotu-ramiennego' }); R.rzeka('peczek', 'pęczek przyśrodkowy', { cel: 'peczek-przysrodkowy-splotu-ramiennego' });
    // długie nerwy: krążek z kropkami siada sam na końcu odcinka, nazwa i łacina po prawej (odstęp między końcami co najmniej 52)
    R.koniec('nerw-lokciowy', { odcinek: 'lok', nazwa: 'n. łokciowy', la: 'n. ulnaris' });
    R.koniec('nerw-skorny-przysrodkowy-przedramienia', { odcinek: 'skp', nazwa: 'n. skórny przyśr. przedramienia', la: 'n. cutaneus antebrachii medialis' });
    R.koniec('nerw-skorny-przysrodkowy-ramienia', { odcinek: 'skr', nazwa: 'n. skórny przyśr. ramienia', la: 'n. cutaneus brachii medialis' });
    // krótkie nerwy: u góry albo u dołu; nx, ny – miejsce nazwy, kot: 'middle' – nazwa wyśrodkowana
    R.koniec('nerw-piersiowy-przysrodkowy', { odcinek: 'pp', nazwa: 'n. piersiowy przyśrodkowy', klasa: 'nap-m', kot: 'middle', nx: 776, ny: 680 });
  },
  // karty: tylko to, czego nie ma w rejestrze, a jest w Bochenku: porusza, czuje, pobudza, opis, zrodlo. Mięśnie z pola „miesnie” sceny dołączają się same.
  // z polem tytul – własna karta zamiast karty z rejestru (korzenie splotu)
  karty: { 'nerwy-szyjne.c8': { tytul: 'Korzeń C8', la: 'radix plexus brachialis', segmenty: ['C8'], zrodlo: 't. V, s. 36' }, 'nerwy-piersiowe.th1': { tytul: 'Korzeń Th1', la: 'radix plexus brachialis', segmenty: ['Th1'], zrodlo: 't. V, s. 36' } },
  // poCieciu: co pokazać po przecięciu odcinka, gdy Bochenek opisuje porażenie; bez wpisu karta układa się sama (które nerwy zostają bez włókien)
  poCieciu: { 'pien-dolny-splotu-ramiennego': { tytul: 'Zespół dolny (Klumpkego)', zrodlo: 't. V, s. 40', wiersze: [{ znak: 'ruch', tytul: 'Nie działają', lista: ['mięśnie przedramienia i palców, zginacze bardziej niż prostowniki'], otwarte: true }, { znak: 'czucie', tytul: 'Gorzej czuje', zdanie: 'przyśrodkowa strona ramienia, przedramienia i ręki' }] } },
  // bez: { 'identyfikator': 'powód' },                                   // struktury z listy sceny, których świadomie nie ma na rysunku
});
