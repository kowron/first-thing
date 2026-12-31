// Dokładna droga do kory i rozlane pobudzenie przez twór siatkowaty (t. IV, s. 160–170, 279–281)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-uklad-siatkowaty-pobudzajacy', rodzina: 'droga', tytul: 'Jak budzi się kora', la: null, temat: ['uklad-siatkowaty-pobudzajacy'],
  plansza: 'bok', klamra: ['wzgorze'], gdzie: { 'uklad-siatkowaty-pobudzajacy': [4, -31, -12] },
  uklad: `
    | kora-mozgu |
    jadro-brzuszne-tylne | | jadra-srodblaszkowe
    | | uklad-siatkowaty-pobudzajacy
    | | twor-siatkowaty
    wstega-przysrodkowa | wstega-boczna |
  `,
  polaczenia: `
    wstega-przysrodkowa -> jadro-brzuszne-tylne [czucie x3]
    jadro-brzuszne-tylne -> kora-mozgu [czucie x3]
    wstega-przysrodkowa -> twor-siatkowaty [czucie przer x1]
    wstega-boczna -> twor-siatkowaty [czucie przer x1]
    twor-siatkowaty -> uklad-siatkowaty-pobudzajacy [am x3]
    uklad-siatkowaty-pobudzajacy -> jadra-srodblaszkowe [am x3]
    jadra-srodblaszkowe -> kora-mozgu [am przer x3]
  `,
  ramki: { 'wzgorze': ['jadro-brzuszne-tylne'] },
});
