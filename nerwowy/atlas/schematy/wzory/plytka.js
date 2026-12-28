// WZÓR: PŁYTKA PRZEKROJU. Skopiuj do plytki/<nazwa>.js. Jedna płytka = jeden plik; używają jej i przekroje, i drogi.
// Układ jak u Bochenka: tył u góry, przód u dołu. Punkt [0, 0] w osi ciała, x w prawo, y w dół; prawa połowa ma ok. 90–170 jednostek szerokości. Rysuje się tylko prawą połowę.
// Własny rysunek: rycinę porównujesz okiem (układ, proporcje, sąsiedztwo), nie odrysowujesz jej.
import { symetria, elipsa } from '../rdzen/klocki.js';

export default {
  nazwa: 'Nazwa przekroju', poziom: 'na wysokości …', la: null, str: 't. IV, s. …',      // tu wpisz
  // przekrój bez symetrii (pośrodkowy, narząd): bezOdbicia: 1, a obrys i pola podajesz w całości, bez symetria()
  // obrys prawej połowy: od środka z tyłu (u góry), dokoła, do środka z przodu (u dołu)
  obrys: symetria([[0, -70], [30, -84], [80, -76], [116, -30], [118, 20], [88, 66], [40, 90], [0, 78]]),
  // pola od najniższej warstwy do najwyższej. cel – identyfikator z rejestru, n – napis (skrócony: n., g., m.), b – barwa, k – kształt po prawej
  // b: sz, sz2, szH istota szara · cz czucie · ru ruch · pw przywspółczulne · ws współczulne · pl płyn · ci istota czarna · rubin jądro czerwienne · wl włókna · odn odnoga, piramida
  pola: [
    { cel: 'identyfikator-1', n: 'jądro …', b: 'ru', k: elipsa(20, -48, 9, 8) },                         // elipsa(x, y, pół szerokości, pół wysokości, obrót)
    { cel: 'identyfikator-2', n: 'wstęga …', b: 'cz', k: [[4, -30], [16, -28], [18, 20], [6, 24]] },     // [[x, y]…] – gładka zamknięta krzywa
    { cel: 'identyfikator-3', n: 'kanał środkowy', b: 'pl', srodek: 1, k: elipsa(0, -10, 4, 5) },        // srodek: 1 – leży w linii pośrodkowej, jest jedno
    // { cel, n, b, strona: -1, k: … }                                                                    // pole tylko po lewej (1 – tylko po prawej); kształt i tak podajesz jak dla prawej
    // { cel, n, ukryte: 1, k: DUZE_POLE, ytnij: [-90, -14], b: 'szH', srodek: 1, w: [52, -54] }         // część większego pola (róg tylny w istocie szarej): widać ją po wybraniu; w – miejsce kropki
  ],
  // drogi: pola zaznaczane tylko wtedy, gdy schemat drogi o to poprosi; os – którędy przechodzą nici. Każde zwykłe pole też może być drogą.
  drogi: {},
};
