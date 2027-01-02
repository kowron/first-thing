// Śródmózgowie – z czego się składa (t. IV, s. 233, 238–240)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/pien-8-wzgorki-gorne.js';

export default przekroj({
  id: 's-srodmozgowie-warstwy', tytul: 'Śródmózgowie od środka', la: 'mesencephalon', temat: ['srodmozgowie'],
  podklad,
  grupy: { 'konary-mozgu': ['odnogi-mozgu', 'istota-czarna', 'nakrywka-srodmozgowia'] },
});
