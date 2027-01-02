// Spływ zatok: dwie zatoki dochodzą, trzy odchodzą (t. V, dawne wydanie, s. 468–471)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-splyw-zatok', tytul: 'Spływ zatok', la: 'confluens sinuum', zyly: true,
  drzewo: `
    < zatoka-poprzeczna-opony-twardej = z. poprzeczna prawa
    < zatoka-poprzeczna-opony-twardej = z. poprzeczna lewa
    < zatoka-potyliczna
    splyw-zatok
      zatoka-strzalkowa-gorna
      zatoka-prosta
  `,
  karty: {
    'splyw-zatok': { opis: 'W pełni wykształcony rzadko (ok. 10%). Zatoka strzałkowa górna często skręca w jedną z poprzecznych, częściej w prawą.' },
  },
});
