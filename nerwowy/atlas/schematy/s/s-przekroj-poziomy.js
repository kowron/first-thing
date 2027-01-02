// Przekrój poziomy przez jądra podstawne (t. IV, s. 380–381, 385, 388–389)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-poziomy-jadra.js';

export default przekroj({
  id: 's-przekroj-poziomy', tytul: 'Przekrój poziomy przez jądra', la: null, temat: ['jadra-podstawne', 'torebka-wewnetrzna'],
  podklad,
  dodaj: [['glowa-jadra-ogoniastego', 17, -23], ['ogon-jadra-ogoniastego', 45, 48], ['rog-przedni-komory-bocznej', 12, -21], ['rog-tylny-komory-bocznej', 44, 57], ['slup-sklepienia', 2, 0]],
  grupy: { 'galka-blada': ['galka-blada-boczna', 'galka-blada-przysrodkowa'] },
});
