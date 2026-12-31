// Miejsce tarczy nerwu wzrokowego w polu widzenia (t. V, s. 509, 532)
import { polaczenia } from '../rdzen/klocki.js';
import GALKA from '../plytki/galka-oczna.js';

export default polaczenia({
  id: 's-plamka-slepa', rodzina: 'droga', tytul: 'Plamka ślepa', la: null, temat: ['plamka-slepa'],
  plansza: { plytka: GALKA, margines: 340 }, przez: { '~bok>tarcza-nerwu-wzrokowego': [[-46, -3]] }, klamra: ['pole-widzenia'], gdzie: { '~punkt': [-210, -2], '~bok': [-206, -50], 'dolek-srodkowy': [84, -7, 0], 'tarcza-nerwu-wzrokowego': [83, 27, [4, 8]], '~w': [150, -22], 'plamka-slepa': [150, 22, 0] }, tory: { 'os-widzenia': [[-210, -2], [-46, -2]] },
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
