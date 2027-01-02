// Dwa neurony – przed zwojem i za zwojem (współczulny i przywspółczulny), obok drogi ruchowej do mięśnia i drogi czuciowej z narządu (t. V, s. 254–262)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-dwa-neurony', tytul: 'Dwa neurony', la: 'systema nervosum autonomicum', temat: ['neuron-odsrodkowy'],
  drzewo: `
    < jadra-ruchowe = rdzeń: róg przedni [r1]
    neuron-obwodowy-drogi-ruchowej = jeden neuron > mięsień szkieletowy [miesien r2]
    < jadro-posrednio-boczne = rdzeń: róg boczny [w1]
    wlokna-przedzwojowe = włókno przedzwojowe
      zwoje-pnia-wspolczulnego = zwój pnia [zwoj ~ ^]
        galezie-laczace-szare = g. łącząca szara > naczynia i gruczoły [~ w2]
      zwoje-przedkregowe = zwój przedkręgowy lub pośredni [zwoj ~ v]
        wlokna-zazwojowe = włókno zazwojowe > narząd [~ w2]
    < jadro-krzyzowe-przywspolczulne = rdzeń krzyżowy [p1]
    nerwy-trzewne-miedniczne = włókno przedzwojowe
      zwoje-srodscienne = zwój w ścianie narządu > narząd [zwoj p1]
    < rog-tylny-rdzenia-kregowego = rdzeń: róg tylny [c1]
    korzen-grzbietowy = korzeń grzbietowy
      zwoj-rdzeniowy = zwój rdzeniowy [zwoj]
        wlokna-dosrodkowe-trzewne = włókno czuciowe > narząd [c1]
  `,
  grupy: { 'korzen-brzuszny': ['wlokna-przedzwojowe'], 'galezie-laczace-biale': ['wlokna-przedzwojowe'], 'wlokna-zazwojowe': ['galezie-laczace-szare'], 'zwoje-posrednie': ['zwoje-przedkregowe'], 'zwoje-przywspolczulne-nerwow-czaszkowych': ['zwoje-srodscienne'],
    'luk-odruchowy-autonomiczny': ['wlokna-dosrodkowe-trzewne', 'korzen-grzbietowy', 'zwoj-rdzeniowy', 'wlokna-przedzwojowe', 'wlokna-zazwojowe'] },
  karty: {
    'wlokna-przedzwojowe': { opis: 'Pierwszy neuron: ciało w rdzeniu lub pniu mózgu, włókno kończy się w zwoju (linia ciągła).', zrodlo: 't. V, s. 251' },
    'wlokna-zazwojowe': { opis: 'Drugi neuron: ciało w zwoju, włókno biegnie do narządu (linia przerywana).', zrodlo: 't. V, s. 251' },
    'zwoje-pnia-wspolczulnego': { opis: 'Zwoje po obu stronach kręgosłupa; tu włókno przedzwojowe przełącza się na drugi neuron.', zrodlo: 't. V, s. 250' },
    'zwoje-przedkregowe': { opis: 'Zwoje w splotach do przodu od kręgosłupa. Po drodze bywają też małe, zmienne zwoje pośrednie – w przebiegu nerwów i w gałęziach łączących.', zrodlo: 't. V, s. 250–251' },
    'galezie-laczace-szare': { opis: 'Włókna zazwojowe z pnia wracają do nerwów rdzeniowych i z nimi biegną do naczyń i gruczołów.', zrodlo: 't. V, s. 258' },
    'zwoje-srodscienne': { opis: 'Zwoje w ścianie narządu – należą głównie do części przywspółczulnej.', zrodlo: 't. V, s. 251' },
    'neuron-obwodowy-drogi-ruchowej': { opis: 'Do mięśnia szkieletowego idzie jeden neuron – bez przełączenia w zwoju.', zrodlo: 't. V, s. 251' },
    'wlokna-dosrodkowe-trzewne': { opis: 'Włókno czuciowe z narządu; ciało komórki leży w zwoju rdzeniowym (także w zwojach nerwów czaszkowych). Tworzy ramię dośrodkowe odruchów trzewnych.', zrodlo: 't. V, s. 252' },
    'zwoj-rdzeniowy': { opis: 'Tu leżą ciała komórek włókien czuciowych z narządów.', zrodlo: 't. V, s. 252' },
  },
});
