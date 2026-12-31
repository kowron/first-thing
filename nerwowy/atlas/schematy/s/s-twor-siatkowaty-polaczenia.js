// Twór siatkowaty – w środku pień, dokoła rdzeń, kora, móżdżek i wzgórze; co przychodzi i co wychodzi (t. IV, s. 111, 168–171, 221–223, 245, 392)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-twor-siatkowaty-polaczenia', tytul: 'Twór siatkowaty', la: 'formatio reticularis', temat: ['twor-siatkowaty'],
  plansza: 'bok',
  uklad: `
    | kora-mozgu = kora mózgu |
    wzgorze = wzgórze i niskowzgórze | |
    | twor-siatkowaty |
    | |
    | | mozdzek = móżdżek
    | |
    | rdzen-kregowy = rdzeń kręgowy |
  `,
  polaczenia: `
    kora-mozgu -> twor-siatkowaty : droga-korowo-siatkowa [1]
    twor-siatkowaty -> wzgorze : uklad-siatkowaty-pobudzajacy [x3 1]
    wzgorze -> kora-mozgu : uklad-siatkowaty-pobudzajacy [x3]
    twor-siatkowaty -> mozdzek : droga-siatkowo-mozdzkowa [1]
    mozdzek -> twor-siatkowaty
    rdzen-kregowy -> twor-siatkowaty : droga-rdzeniowo-siatkowa [x2 czucie 1]
    twor-siatkowaty -> rdzen-kregowy : drogi-siatkowo-rdzeniowe [x3 ruch 1]
  `,
  grupy: { 'droga-siatkowo-rdzeniowa-przysrodkowa': ['drogi-siatkowo-rdzeniowe'], 'droga-siatkowo-rdzeniowa-boczna': ['drogi-siatkowo-rdzeniowe'], 'droga-mozdzkowo-siatkowa-dolna': ['mozdzek'], 'droga-mozdzkowo-siatkowa-srodkowa': ['mozdzek'], 'droga-mozdzkowo-siatkowa-gorna': ['mozdzek'], 'jadro-boczne-rdzenia-przedluzonego': ['twor-siatkowaty'], 'jadro-olbrzymiokomorkowe': ['twor-siatkowaty'], 'jadro-miejsca-sinawego': ['twor-siatkowaty'], 'jadra-szwu': ['twor-siatkowaty'] },
  karty: {
    'twor-siatkowaty': { opis: 'Przez cały pień mózgu; dostaje włókna z rdzenia, kory i móżdżku, wysyła do rdzenia, móżdżku i – układem pobudzającym – w górę.', zrodlo: 't. IV, s. 168–171' },
    'uklad-siatkowaty-pobudzajacy': { opis: 'Zbiera bocznice długich dróg wstępujących i przez wzgórze i niskowzgórze pobudza korę (przebudzenie, czuwanie).', zrodlo: 't. IV, s. 245' },
    'mozdzek': { opis: 'Do tworu siatkowatego dochodzą drogi móżdżkowo-siatkowe: dolna, środkowa i górna.', zrodlo: 't. IV, s. 222–223' },
  },
});
