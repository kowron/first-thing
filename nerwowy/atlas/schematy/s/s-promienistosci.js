// Promienistości z ciał kolankowatych do kory (t. IV, s. 393–394)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-promienistosci', rodzina: 'droga', tytul: 'Wzrokowa i słuchowa', la: null, temat: ['promienistosc-wzrokowa', 'promienistosc-sluchowa'],
  plansza: 'gora', tory: { 'promienistosc-wzrokowa': [], 'promienistosc-sluchowa': [] }, gdzie: { 'rog-dolny-komory-bocznej': [33, -22, -8], 'rog-tylny-komory-bocznej': [26, -70, 8], 'zakrety-skroniowe-poprzeczne': [46, -21, 13, [6, 3.4, 3]] },
  uklad: `
    cialo-kolankowate-boczne | | cialo-kolankowate-przysrodkowe
    | trojkatne-pole-wernickego |
    czesc-zasoczewkowa-torebki-wewnetrznej | | czesc-podsoczewkowa-torebki-wewnetrznej
    kolano-skroniowe | rog-dolny-komory-bocznej |
    warstwa-strzalkowa-zewnetrzna | rog-tylny-komory-bocznej |
    kolano-potyliczne | | zakrety-skroniowe-poprzeczne
    pole-prazkowe | |
  `,
  polaczenia: `
    cialo-kolankowate-boczne -> trojkatne-pole-wernickego : promienistosc-wzrokowa [czucie x3 1]
    cialo-kolankowate-przysrodkowe -> trojkatne-pole-wernickego : promienistosc-sluchowa [z4 x3 1]
    trojkatne-pole-wernickego -> czesc-zasoczewkowa-torebki-wewnetrznej [czucie x3]
    czesc-zasoczewkowa-torebki-wewnetrznej -> kolano-skroniowe [czucie x3]
    kolano-skroniowe -> warstwa-strzalkowa-zewnetrzna [czucie x3]
    warstwa-strzalkowa-zewnetrzna -> kolano-potyliczne [czucie x3]
    kolano-potyliczne -> pole-prazkowe [czucie x3]
    trojkatne-pole-wernickego -> czesc-podsoczewkowa-torebki-wewnetrznej [z4 x3]
    czesc-podsoczewkowa-torebki-wewnetrznej -> zakrety-skroniowe-poprzeczne [z4 x3]
  `,
});
