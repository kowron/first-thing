// Przekrój czołowy przez skrzyżowanie wzrokowe i spoidło przednie (t. IV, s. 376–377, 394)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-skrzyzowanie.js';

export default przekroj({
  id: 's-przekroj-czolowy-skrzyzowanie', tytul: 'Przez skrzyżowanie wzrokowe', la: null, temat: ['galka-blada'],
  podklad,
  grupy: { 'glowa-jadra-ogoniastego': ['jadro-ogoniaste'], 'rog-przedni-komory-bocznej': ['komora-boczna'] },
  dodaj: [['przegroda-przezroczysta', 1, -28], ['skrzyzowanie-wzrokowe', 2, 23], ['cialo-migdalowate', 42, 24], ['peczek-podspoidlowy', 19, -48]],
});
