// Trzy drogi i trzy miejsca skrzyżowania: ruch, ból i czucie głębokie (t. IV, s. 69–71, 94, 106, 138, 152, 402)
import { przekroj } from '../rdzen/klocki.js';
import polkule from '../plytki/polkule-wzgorze.js';
import wstegi from '../plytki/pien-2-wstegi.js';
import piramidy from '../plytki/pien-1-piramidy.js';
import szyjny from '../plytki/rdzen-szyjny.js';

export default przekroj({
  id: 's-gdzie-krzyzuja-sie-drogi', tytul: 'Gdzie krzyżują się drogi', la: null, temat: ['droga-czucia-epikrytycznego'],
  siatka: 2,
  obok: [
    { p: polkule, napis: 'półkule' },
    { p: wstegi, napis: 'czucie głębokie: rdzeń przedłużony' },
    { p: piramidy, napis: 'ruch: granica z rdzeniem' },
    { p: szyjny, napis: 'ból: rdzeń, tuż po wejściu' },
  ],
  grupy: {
    'droga-czucia-epikrytycznego': ['peczek-smukly', 'peczek-klinowaty', 'jadro-smukle', 'jadro-klinowate', 'skrzyzowanie-wsteg', 'wstega-przysrodkowa'],
    'drogi-rdzeniowo-opuszkowe': ['peczek-smukly', 'peczek-klinowaty'],
    'drogi-korowo-rdzeniowe': ['droga-korowo-rdzeniowa-boczna', 'droga-korowo-rdzeniowa-przednia'],
  },
});
