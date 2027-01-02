// Ciało rzęskowe: obrączka, wieniec i mięsień – widok od środka i przekrój (t. V, s. 515–521)
import { narzad, pas } from '../rdzen/klocki.js';
import pierscien from '../plytki/cialo-rzeskowe-od-srodka.js';
import kat from '../plytki/oko-kat.js';

export default narzad({
  id: 's-cialo-rzeskowe', tytul: 'Ciało rzęskowe', la: 'corpus ciliare', temat: ['cialo-rzeskowe'],
  siatka: 2,
  obok: [
    { p: pierscien, skala: 1.3, napis: 'od tyłu: wycinek pierścienia' },
    { p: kat, napis: 'w przekroju', pola: [
      ['wlokna-skosne-miesnia-rzeskowego', 'n1', pas([[-362, -378], [-322, -398], [-282, -424], [-244, -450]], [10, 14, 12, 8]), { w: [-300, -412] }],
      ['blaszka-nadnaczyniowkowa', 'n2', pas([[-330, -438], [-270, -478], [-210, -508], [-150, -532], [-100, -548]], [8, 9, 9, 9, 8]), { w: [-182, -518] }],
      ['warstwa-naczyniowa-ciala-rzeskowego', 'ru', pas([[-336, -352], [-290, -366], [-240, -406], [-194, -450], [-150, -482]], [14, 18, 18, 14, 10]), { w: [-224, -420] }],
      ['blaszka-podstawna-ciala-rzeskowego', 'ws', pas([[-316, -316], [-280, -330], [-250, -370], [-206, -424], [-156, -468]], [5, 5, 5, 5, 5]), { w: [-262, -354], cienkie: 1 }],
      ['blona-graniczna-wewnetrzna-ciala-rzeskowego', 'n3', pas([[-300, -292], [-270, -300], [-248, -346], [-204, -408], [-150, -458]], [4, 4, 4, 4, 4]), { w: [-214, -396], cienkie: 1 }],
      ['czesc-rzeskowa-siatkowki', 'cz', pas([[-308, -300], [-280, -302], [-260, -346], [-214, -412], [-160, -462]], [8, 8, 8, 8, 8]), { w: [-236, -382] }],
    ] },
  ],
});
