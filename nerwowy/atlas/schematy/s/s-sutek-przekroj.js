// Gruczoł sutkowy – od żebra do brodawki (t. V, s. 338–342)
import { narzad } from '../rdzen/klocki.js';
import przekroj from '../plytki/sutek.js';
import platy from '../plytki/sutek-platy.js';
import klatka from '../plytki/klatka-zatoka-sutkowa.js';

export default narzad({
  id: 's-sutek-przekroj', tytul: 'Gruczoł sutkowy', la: 'glandula mammaria', temat: ['gruczol-sutkowy'], siatka: 3,
  obok: [{ p: przekroj, skala: 1.12, napis: 'przekrój strzałkowy' }, { p: platy, skala: .86, napis: 'płaty od przodu' }, { p: klatka, skala: 1, napis: 'zatoka między sutkami' }],
  grupy: { 'gruczol-sutkowy': ['cialo-sutka', 'cialo-tluszczowe-sutka'], 'komorki-mioepitelialne': ['pecherzyki-gruczolu-sutkowego'] },
});
