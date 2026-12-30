// Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju (t. IV, s. 66, 72–74)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import piersiowy from '../plytki/rdzen-piersiowy.js';
import ledzwiowy from '../plytki/rdzen-ledzwiowy.js';
import krzyzowy from '../plytki/rdzen-krzyzowy.js';

export default przekroj({
  id: 's-rdzen-na-czterech-poziomach', tytul: 'Cztery poziomy rdzenia', la: 'medulla spinalis', temat: ['istota-szara'],
  siatka: 2,
  obok: [
    { p: szyjny, napis: 'zgrubienie szyjne', pola: [['czesc-szyjna-rdzenia-kregowego', 0, elipsa(0, -88, 7, 6), { w: [0, -88] }]] },
    { p: piersiowy, napis: 'segment Th6', pola: [['czesc-piersiowa-rdzenia-kregowego', 0, elipsa(0, -88, 7, 6), { w: [0, -88] }]] },
    { p: ledzwiowy, napis: 'zgrubienie lędźwiowe', pola: [['czesc-ledzwiowa-rdzenia-kregowego', 0, elipsa(0, -88, 7, 6), { w: [0, -88] }]] },
    { p: krzyzowy, napis: 'segment S3', pola: [['czesc-krzyzowa-rdzenia-kregowego', 0, elipsa(0, -88, 7, 6), { w: [0, -88] }]] },
  ],
  bez: ['istota-posrednia-srodkowa', 'istota-posrednia-boczna', 'podstawa-rogu-tylnego', 'szyjka-rogu-tylnego', 'glowa-rogu-tylnego', 'szczyt-rogu-tylnego', 'blaszka-x-istoty-szarej', 'blaszka-vii-istoty-szarej', 'blaszka-viii-istoty-szarej', 'blaszka-ix-istoty-szarej', 'blaszka-vi-istoty-szarej', 'blaszka-v-istoty-szarej', 'blaszka-iv-istoty-szarej', 'blaszka-iii-istoty-szarej', 'blaszka-ii-istoty-szarej', 'blaszka-i-istoty-szarej', 'spoidlo-szare-tylne', 'spoidlo-szare-przednie', 'spoidlo-biale', 'jadro-wlasne-rogu-tylnego', 'istota-galaretowata', 'warstwa-brzezna', 'jadro-posrednio-boczne', 'jadro-posrednio-przysrodkowe', 'grupa-przysrodkowa-jader-ruchowych', 'grupa-boczna-jader-ruchowych', 'jadro-srodkowe-rogu-przedniego', 'jadro-przednio-przysrodkowe-rdzenia-kregowego', 'jadro-tylno-przysrodkowe-rdzenia-kregowego', 'jadro-przednio-boczne-rdzenia-kregowego', 'jadro-tylno-boczne-rdzenia-kregowego', 'jadro-zatylno-boczne', 'jadro-czesci-rdzeniowej-nerwu-dodatkowego', 'peczek-smukly', 'droga-grzbietowo-boczna', 'droga-rdzeniowo-mozdzkowa-tylna', 'droga-rdzeniowo-mozdzkowa-przednia', 'droga-rdzeniowo-wzgorzowa-boczna', 'droga-rdzeniowo-wzgorzowa-przednia', 'droga-korowo-rdzeniowa-boczna', 'droga-korowo-rdzeniowa-przednia', 'droga-czerwienno-rdzeniowa', 'droga-siatkowo-rdzeniowa-boczna', 'droga-oliwkowo-rdzeniowa', 'droga-rdzeniowo-oliwkowa', 'droga-przedsionkowo-rdzeniowa', 'droga-siatkowo-rdzeniowa-przysrodkowa', 'droga-pokrywowo-rdzeniowa', 'droga-rdzeniowo-pokrywowa', 'droga-rdzeniowo-siatkowa', 'droga-rdzeniowo-szyjna', 'peczek-wlasny-sznura-bocznego', 'peczek-wlasny-sznura-przedniego', 'peczek-wlasny-sznura-tylnego', 'peczek-miedzypeczkowy', 'przegroda-posrodkowa-tylna', 'przegroda-szyjna-posrednia', 'bruzda-posrodkowa-tylna-rdzenia-kregowego', 'bruzda-boczna-tylna', 'bruzda-posrednia-tylna', 'bruzda-boczna-przednia', 'jadro-piersiowe', 'peczek-przegrodowo-brzezny', 'jadro-krzyzowe-przywspolczulne'],
  grupy: { 'zgrubienie-szyjne': ['czesc-szyjna-rdzenia-kregowego'], 'zgrubienie-ledzwiowe': ['czesc-ledzwiowa-rdzenia-kregowego'] },
});
