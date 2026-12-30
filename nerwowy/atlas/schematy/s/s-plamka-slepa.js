// Miejsce tarczy nerwu wzrokowego w polu widzenia (t. V, s. 509, 532)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-plamka-slepa', rodzina: 'droga', tytul: 'Plamka ślepa', la: null, temat: ['plamka-slepa'],
  uklad: `
    ~punkt = punkt, na który / patrzysz | | ~bok = punkt z boku, / od strony skroni
    | |
    dolek-srodkowy | | tarcza-nerwu-wzrokowego
    ~w = widzisz ostro | | plamka-slepa
  `,
  polaczenia: `
    ~punkt -> dolek-srodkowy : os-widzenia [czucie x3 1]
    ~bok -> tarcza-nerwu-wzrokowego [czucie x3]
    dolek-srodkowy -> ~w [czucie x3]
    tarcza-nerwu-wzrokowego -> plamka-slepa [z2 przer x3]
  `,
  ramki: { 'pole-widzenia': ['~punkt', '~bok'] },
});
