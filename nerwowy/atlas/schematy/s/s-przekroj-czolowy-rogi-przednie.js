// Przekrój czołowy przez rogi przednie (t. IV, s. 378–379, 382)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-rogi-przednie.js';

export default przekroj({
  id: 's-przekroj-czolowy-rogi-przednie', tytul: 'Przez rogi przednie', la: null, temat: ['przegroda-przezroczysta'],
  podklad,
  grupy: { 'glowa-jadra-ogoniastego': ['jadro-ogoniaste'], 'rog-przedni-komory-bocznej': ['komora-boczna'] },
  dodaj: [['blaszki-przegrody-przezroczystej', 2, -24], ['jama-przegrody-przezroczystej', 0, -18], ['peczek-podspoidlowy', 17, -34], ['pasmo-wechowe', 14, 34]],
});
