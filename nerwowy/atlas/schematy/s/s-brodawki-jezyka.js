// Brodawki języka – które mają kubki i gdzie (t. V, s. 375–377)
import { narzad } from '../rdzen/klocki.js';
import przekrojBrodawek from '../plytki/brodawki-przekroj.js';
import jezyk from '../plytki/jezyk.js';

export default narzad({
  id: 's-brodawki-jezyka', tytul: 'Brodawki języka', la: 'papillae linguales', temat: ['narzad-smaku'],
  obok: [{ p: przekrojBrodawek, napis: 'przekrój: kubki smakowe to jasne pąki w nabłonku' }, { p: jezyk, napis: 'gdzie stoją', skala: .7 }],
});
