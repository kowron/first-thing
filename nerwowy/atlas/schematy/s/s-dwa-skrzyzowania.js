// Dwa skrzyżowania rdzenia przedłużonego: niżej ruch (piramid), tuż nad nim czucie głębokie (wstęg); po prawej strona kory i wzgórza, po lewej strona ciała (t. IV, s. 105–107, 147, 151–152)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-dwa-skrzyzowania', tytul: 'Dwa skrzyżowania rdzenia', la: 'medulla oblongata', temat: ['rdzen-przedluzony'],
  plansza: 'pien', kadr: [-90, 18], strona: { 'jadro-brzuszne-tylno-boczne': 1 },
  uklad: `
    | | | jadro-brzuszne-tylno-boczne = wzgórze: jądro brzuszne tylno-boczne
    | | skrzyzowanie-wsteg [czucie] |
    jadro-klinowate [czucie] | jadro-smukle [czucie] | | piramida-rdzenia-przedluzonego = piramida [ruch]
    peczek-klinowaty [czucie] | peczek-smukly [czucie] | skrzyzowanie-piramid [ruch] |
    droga-korowo-rdzeniowa-boczna = droga korowo-rdzeniowa boczna [ruch] | | | droga-korowo-rdzeniowa-przednia = droga korowo-rdzeniowa przednia [ruch]
  `,
  polaczenia: `
    peczek-klinowaty -> jadro-klinowate [czucie]
    peczek-smukly -> jadro-smukle [czucie]
    jadro-klinowate -> skrzyzowanie-wsteg : wlokna-lukowate-wewnetrzne [x2 czucie]
    jadro-smukle -> skrzyzowanie-wsteg : wlokna-lukowate-wewnetrzne [x2 czucie]
    skrzyzowanie-wsteg -> jadro-brzuszne-tylno-boczne : wstega-przysrodkowa [x4 czucie 1]
    piramida-rdzenia-przedluzonego -> skrzyzowanie-piramid [x5 ruch]
    skrzyzowanie-piramid -> droga-korowo-rdzeniowa-boczna [x5 ruch]
    piramida-rdzenia-przedluzonego -> droga-korowo-rdzeniowa-przednia [x1 ruch]
  `,
  grupy: { 'rdzen-kregowy': ['droga-korowo-rdzeniowa-boczna', 'droga-korowo-rdzeniowa-przednia', 'peczek-smukly', 'peczek-klinowaty'], 'szczelina-posrodkowa-przednia-rdzenia-przedluzonego': ['piramida-rdzenia-przedluzonego'] },
  karty: {
    'skrzyzowanie-piramid': { opis: '80–90% włókien korowo-rdzeniowych przechodzi na drugą stronę (droga boczna); reszta biegnie dalej po tej samej stronie (droga przednia).', zrodlo: 't. IV, s. 105, 147' },
    'skrzyzowanie-wsteg': { opis: 'Włókna z jąder smukłego i klinowatego (łukowate wewnętrzne) przechodzą za piramidami na drugą stronę i tworzą wstęgę przyśrodkową.', zrodlo: 't. IV, s. 151–152' },
  },
});
