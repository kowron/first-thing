// WZÓR: DRZEWKO NERWU. Pełny przykład do naśladowania (jądra, kanał kostny, otwory, zwoje, włókna zazwojowe): s/s-nerw-twarzowy.js.
// Ten wzór: nerw strzałkowy wspólny (t. V, s. 134–141). Barwa nici = czynność: ruch, czucie, wspol, przyw (odcienie: ruch2, ruch3, czucie2, czucie3); nerw bez podziału – z2.
// Rysunek idzie od lewej (ośrodek) do prawej (obwód). Każda nić kończy się znakiem: miesien, skora, gruczol, zwoj.
import { schemat } from '../rdzen/klocki.js';

const WSP = 'nerw-strzalkowy-wspolny', GLEB = 'nerw-strzalkowy-gleboki', POW = 'nerw-strzalkowy-powierzchowny';
// tu wpisz gałęzie końcowe: skrót → [identyfikator nerwu, przez który odcinek, ile nici ruchowych, ile czuciowych, y końca, nazwa celu, szczegół]
const KONCE = {
  prost: [GLEB, 'gleb', 3, 0, 170, 'prostowniki goleni', 'i mięśnie grzbietu stopy'],
  palce: [GLEB, 'gleb', 0, 1, 270, 'brzegi palucha i palca II', 'zwrócone do siebie, grzbiet'],
  strz: [POW, 'pow', 2, 0, 470, 'mm. strzałkowe', 'długi i krótki'],
  grzb: [POW, 'pow', 0, 3, 580, 'grzbiet stopy', 'przez nn. skórne grzbietowe'],
};
const nici = () => Object.entries(KONCE).flatMap(([k, [cel, odc, ruch, czucie]]) => [...Array(ruch).fill('ruch'), ...Array(czucie).fill('czucie')].map((ton, nr) => ({ id: `${k}${nr}`, skr: k, cel, nr, ton, war: 1, droga: ['wsp', odc, k] })));
const kol = Object.keys(KONCE);
const odcinki = () => ({
  wsp: { os: [[90, 370], [330, 370]], kol, cel: WSP, os3d: WSP }, gleb: { os: [[500, 226], [690, 218]], kol, cel: GLEB, os3d: GLEB }, pow: { os: [[500, 516], [690, 524]], kol, cel: POW, os3d: POW },
  ...Object.fromEntries(Object.entries(KONCE).map(([k, q]) => [k, { os: [[880, q[4]], [1000, q[4]]] }])),
});

export default schemat({
  id: 's-wzor-drzewko', rodzina: 'drzewko',                               // tu wpisz identyfikator sceny z dane/sceny_*.json
  tytul: 'Wzór: drzewko nerwu', la: 'nervus peroneus communis',           // tu wpisz krótki tytuł (do ok. 30 znaków) i łacinę z rejestru
  temat: [WSP], umie: ['przetnij'],
  rysuj(R) {
    R.nici({ szer: 4.1, przerwa: .25, krok: 4, odcinki: odcinki(), nici: nici() });
    // tło pod nićmi: kość, narząd, kanał – spokojne kształty z porcelany; współrzędne [[x, y]…] albo ścieżka 'M…Z'
    R.plyta([[236, 300], [250, 276], [282, 270], [306, 292], [300, 350], [290, 430], [296, 520], [268, 540], [246, 520], [252, 420]], { z: 'kosc' }); R.napis(272, 570, 'nap-cz', 'szyjka strzałki', { kot: 'middle' });
    // otwór albo miejsce, przez które nici przechodzą: pierścień sam znajduje kąt i szerokość. cel – jeśli miejsce jest w rejestrze
    // R.otwor('wsp', .8, { cel: 'identyfikator-otworu' });
    // nazwy nerwów wzdłuż nici
    R.rzeka('wsp', 'n. strzałkowy wspólny', { cel: WSP, klasa: 'nap', t: .32 }); R.rzeka('gleb', 'n. strzałkowy głęboki', { cel: GLEB, klasa: 'nap' }); R.rzeka('pow', 'n. strzałkowy powierzchowny', { cel: POW, klasa: 'nap', bok: 1 });
    // końce: znak siada sam na końcu odcinka; tylko – które nici kończą się tym znakiem (gdy nerw ma kilka różnych końców)
    for (const [k, [cel, , ruch, , , nazwa, opis]] of Object.entries(KONCE)) R.koniec(cel, { odcinek: k, tylko: k, znak: ruch ? 'miesien' : 'skora', nazwa, opis });
    // szczegół (poziom_schemat 2 albo 3 w rejestrze): nazwa pojawia się dopiero po dotknięciu tego, do czego należy
    // R.napis(600, 250, 'nap-m', 'nazwa szczegółu', { cel: 'identyfikator', odcinek: 'gleb', poziom: 2 });
  },
  karty: { [WSP]: { opis: 'Owija się wokół szyjki strzałki, potem dzieli się na nerw powierzchowny i głęboki.', zrodlo: 't. V, s. 134–135' } },     // tu wpisz to, czego nie ma w rejestrze, a jest w Bochenku
  // poCieciu: { [WSP]: { tytul: '…', wiersze: [{ znak: 'brak', tytul: 'Jak to widać', zdanie: '…' }], zrodlo: 't. V, s. …' } },     // porażenie opisane w Bochenku; bez wpisu karta układa się sama
});
