// Przekrój czołowy przez ciała suteczkowate (t. IV, s. 375–376)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/polkule-suteczkowate.js';

export default przekroj({
  id: 's-przekroj-czolowy-ciala-suteczkowate', tytul: 'Przez ciała suteczkowate', la: null, temat: ['jadro-soczewkowate'],
  podklad,
  grupy: {
    'trzon-jadra-ogoniastego': ['jadro-ogoniaste'], 'trzon-sklepienia': ['sklepienie'],
    'torebka-wewnetrzna': ['odnoga-tylna-torebki-wewnetrznej', 'czesc-nadsoczewkowa-torebki-wewnetrznej', 'czesc-podsoczewkowa-torebki-wewnetrznej'],
    'galka-blada': ['galka-blada-boczna', 'galka-blada-przysrodkowa'],
  },
  dodaj: [['ciala-suteczkowate', 5, 15], ['zakret-hipokampa', 34, 48], ['istota-czarna', 17, 13], ['rog-dolny-komory-bocznej', 44, 30]],
});
