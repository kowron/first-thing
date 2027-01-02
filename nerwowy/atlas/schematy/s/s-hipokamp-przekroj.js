// Hipokamp w przekroju – kora zwinięta w literę S (t. IV, s. 340–341, 370–374)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/hipokamp.js';

export default przekroj({
  id: 's-hipokamp-przekroj', tytul: 'Hipokamp w przekroju', la: 'hippocampus', temat: ['hipokamp'],
  podklad,
  dodaj: [['pola-hipokampa', -56, -8], ['przypodkladka', 55, 66]],
  grupy: { 'czesc-przednia-bruzdy-pobocznej': ['bruzda-poboczna'], 'warstwy-kory-zakretu-zebatego': ['zakret-zebaty'], 'warstwy-kory-hipokampa': ['hipokamp'] },
});
