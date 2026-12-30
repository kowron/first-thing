// Te same drogi na czterech poziomach – co ubywa ku dołowi (t. IV, s. 98, 101–103, 106–107)
import { przekroj } from '../rdzen/klocki.js';
import szyjny from '../plytki/rdzen-szyjny.js';
import piersiowy from '../plytki/rdzen-piersiowy.js';
import ledzwiowy from '../plytki/rdzen-ledzwiowy.js';
import krzyzowy from '../plytki/rdzen-krzyzowy.js';

export default przekroj({
  id: 's-drogi-na-poziomach', tytul: 'Drogi na czterech poziomach', la: 'substantia alba', temat: ['peczek-smukly'],
  siatka: 2,
  obok: [{ p: szyjny, napis: 'zgrubienie szyjne' }, { p: piersiowy, napis: 'segment Th6' }, { p: ledzwiowy, napis: 'zgrubienie lędźwiowe' }, { p: krzyzowy, napis: 'segment S3' }],
  bez: ['korzen-grzbietowy', 'korzen-brzuszny', 'rog-tylny-rdzenia-kregowego', 'istota-szara-posrednia', 'rog-przedni-rdzenia-kregowego', 'rog-boczny-rdzenia-kregowego', 'istota-posrednia-srodkowa', 'istota-posrednia-boczna', 'podstawa-rogu-tylnego', 'szyjka-rogu-tylnego', 'glowa-rogu-tylnego', 'szczyt-rogu-tylnego', 'blaszka-x-istoty-szarej', 'blaszka-vii-istoty-szarej', 'blaszka-viii-istoty-szarej', 'blaszka-ix-istoty-szarej', 'blaszka-vi-istoty-szarej', 'blaszka-v-istoty-szarej', 'blaszka-iv-istoty-szarej', 'blaszka-iii-istoty-szarej', 'blaszka-ii-istoty-szarej', 'blaszka-i-istoty-szarej', 'spoidlo-szare-tylne', 'spoidlo-szare-przednie', 'spoidlo-biale', 'twor-siatkowaty-rdzenia-kregowego', 'jadro-wlasne-rogu-tylnego', 'istota-galaretowata', 'warstwa-brzezna', 'jadro-posrednio-boczne', 'jadro-posrednio-przysrodkowe', 'jadra-ruchowe', 'grupa-przysrodkowa-jader-ruchowych', 'grupa-boczna-jader-ruchowych', 'jadro-srodkowe-rogu-przedniego', 'jadro-przednio-przysrodkowe-rdzenia-kregowego', 'jadro-tylno-przysrodkowe-rdzenia-kregowego', 'jadro-przednio-boczne-rdzenia-kregowego', 'jadro-tylno-boczne-rdzenia-kregowego', 'jadro-zatylno-boczne', 'jadro-czesci-rdzeniowej-nerwu-dodatkowego', 'przegroda-posrodkowa-tylna', 'przegroda-szyjna-posrednia', 'szczelina-posrodkowa-przednia-rdzenia-kregowego', 'kanal-srodkowy-rdzenia-kregowego', 'bruzda-posrodkowa-tylna-rdzenia-kregowego', 'bruzda-boczna-tylna', 'bruzda-posrednia-tylna', 'bruzda-boczna-przednia', 'jadro-piersiowe', 'jadro-krzyzowe-przywspolczulne'],
});
