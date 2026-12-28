// WZÓR: PRZEKRÓJ. Jedna płytka na wprost, po prawej kolumna nazw; rozmieszczenie na tablecie i telefonie liczy się samo.
// Najpierw płytka: plytki/<nazwa>.js (wzór: wzory/plytka.js; gotowe: ls plytki/). Potem ten plik.
import { schemat } from '../rdzen/klocki.js';
import plytka from '../plytki/rdzen-przedluzony-oliwki.js';                // tu wpisz swoją płytkę

export default schemat({
  id: 's-wzor-przekroj', rodzina: 'przekroj',                             // tu wpisz identyfikator sceny z dane/sceny_*.json
  tytul: 'Wzór: przekrój', la: 'medulla oblongata',                       // tu wpisz krótki tytuł (do ok. 30 znaków) i łacinę z rejestru
  temat: ['rdzen-przedluzony'],                                           // tu wpisz, o czym jest schemat
  przekroj: {
    plytka,
    // drogi: ['piramida-rdzenia-przedluzonego'], ton: 'ruch', strona: 1,  // pole wyróżnione mocną barwą po jednej stronie (strona: −1 lewa na obrazie, 1 prawa)
    // bez: ['identyfikator'],                                            // pole, które zostaje na rysunku bez nazwy
    // dodaj: [{ n: 'nazwa miejsca', cel: 'identyfikator', x: 40, y: 10 }],   // nazwa miejsca, które nie jest osobnym polem; x, y w układzie płytki
    // pol: false,                                                        // na telefonie cała płytka; domyślnie prawa połowa, bo lewa jest jej odbiciem
  },
  // karty: { 'identyfikator': { opis: '…', zrodlo: 't. IV, s. …' } },
});
