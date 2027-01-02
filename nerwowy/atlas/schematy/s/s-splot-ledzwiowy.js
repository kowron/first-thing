// Splot lędźwiowy – sześć długich nerwów (t. V, s. 95–105)
import { splot } from '../rdzen/klocki.js';

export default splot({
  id: 's-splot-ledzwiowy', tytul: 'Splot lędźwiowy', la: 'plexus lumbalis', temat: ['splot-ledzwiowy'],
  korzenie: 'Th12 L1 L2 L3 L4',
  nerwy: `
    galezie-krotkie-splotu-ledzwiowego: Th12 L1 L2 L3 L4 [miesien 1]
    nerw-podzebrowy: Th12
    nerw-biodrowo-podbrzuszny: Th12 L1
    nerw-biodrowo-pachwinowy: L1
    nerw-plciowo-udowy: L1 L2
    nerw-skorny-boczny-uda: L2 L3
    nerw-udowy: L2 L3x2 L4x2
    nerw-zaslonowy: L2 L3 L4
    nerw-widelkowy: L4
    pien-ledzwiowo-krzyzowy: L4
  `,
  grupy: { 'galezie-miesniowe-nerwu-biodrowo-podbrzusznego': ['nerw-biodrowo-podbrzuszny'], 'galezie-miesniowe-nerwu-biodrowo-pachwinowego': ['nerw-biodrowo-pachwinowy'], 'petle-splotu-ledzwiowego': ['nerw-biodrowo-podbrzuszny', 'nerw-plciowo-udowy', 'nerw-skorny-boczny-uda', 'nerw-udowy'] },
});
