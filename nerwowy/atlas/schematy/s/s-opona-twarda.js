// Unerwienie czuciowe opony twardej: podstawa czaszki od środka i opona rdzenia (t. IV, s. 460; t. V, s. 10, 186, 190, 198, 229, 240). Pola orientacyjne.
import { narzad, elipsa } from '../rdzen/klocki.js';
import podstawa from '../plytki/opona-podstawa.js';
import kregoslup from '../plytki/kregoslup-przekroj.js';

const otw = (x, y) => [elipsa(x, y, 3.4, 3.4), elipsa(-x, y, 3.4, 3.4)];

export default narzad({
  id: 's-opona-twarda', tytul: 'Czucie opony twardej', la: 'dura mater', temat: ['opona-twarda'],
  obok: [
    { p: podstawa, napis: 'podstawa czaszki od góry:|z lewej namiot, z prawej bez niego', skala: 1.6, pola: [
      ['nerw-oczny', 0, [elipsa(13.8, -35, 2.6, 3.6), elipsa(-13.8, -35, 2.6, 3.6)], { w: [13.8, -35], ukryte: 1 }],
      ['nerw-szczekowy', 0, otw(19.6, -30), { w: [-19.6, -30], ukryte: 1 }],
      ['nerw-zuchwowy', 0, otw(28, -25), { w: [28, -25], ukryte: 1 }],
      ['otwor-kolcowy', 0, otw(36.4, -20.6), { w: [-36.4, -20.6], ukryte: 1 }],
      ['nerw-bledny', 0, elipsa(33.4, 11.6, 4, 3), { w: [33.4, 11.6], ukryte: 1 }],
      ['nerw-podjezykowy', 0, elipsa(18, 7.4, 2.6, 2.6), { w: [18.2, 7.6], ukryte: 1 }],
    ] },
    { p: kregoslup, napis: 'kanał kręgowy w przekroju', skala: .6 },
  ],
  bez: ['jama-nadtwardowkowa', 'blaszka-zewnetrzna-opony-twardej', 'sploty-zylne-kregowe-wewnetrzne', 'pochewka-korzeniowa', 'jama-podpajeczynowkowa-rdzenia-kregowego', 'pajeczynowka-rdzenia-kregowego', 'blaszka-wewnetrzna-opony-twardej', 'jama-podtwardowkowa', 'przegroda-miedzykorzeniowa', 'wiezadlo-zabkowane', 'opona-miekka-rdzenia-kregowego', 'przegroda-tylna', 'korzen-grzbietowy', 'korzen-brzuszny', 'nici-korzeniowe', 'zwoj-rdzeniowy', 'galaz-grzbietowa-nerwu-rdzeniowego', 'galaz-przysrodkowa-galezi-grzbietowej', 'galaz-boczna-galezi-grzbietowej', 'galaz-brzuszna-nerwu-rdzeniowego', 'galezie-laczace-biale', 'galezie-laczace-szare', 'zwoje-pnia-wspolczulnego'],
});
