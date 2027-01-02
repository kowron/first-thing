// Początek nerwu wzrokowego – tarcza, blaszka sitowa, pochewki (t. V, s. 168–169, 512–513, 538–543, 555)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/tarcza-nerwu.js';

export default narzad({
  id: 's-tarcza-nerwu', tytul: 'Początek nerwu wzrokowego', la: 'discus nervi optici', temat: ['nerw-wzrokowy'], podklad,
  grupy: { 'opona-twarda-mozgowia': ['pochewka-zewnetrzna-nerwu-wzrokowego'], 'pajeczynowka-mozgowia': ['pochewka-srodkowa-nerwu-wzrokowego'], 'opona-miekka-mozgowia': ['pochewka-wewnetrzna-nerwu-wzrokowego'], 'jama-podpajeczynowkowa-mozgowia': ['przestrzen-podpajeczynowkowa-nerwu-wzrokowego'] },
});
