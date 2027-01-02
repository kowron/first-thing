// Opuszka węchowa – pięć warstw i kłębuszek (t. IV, s. 361–364)
import { narzad } from '../rdzen/klocki.js';
import podluznie from '../plytki/opuszka-podluznie.js';
import warstwy from '../plytki/opuszka-warstwy.js';

export default narzad({
  id: 's-opuszka-wechowa', tytul: 'Opuszka węchowa', la: 'bulbus olfactorius', temat: ['opuszka-wechowa'],
  siatka: 2,
  obok: [{ p: podluznie, skala: 1.1, napis: 'na blaszce sitowej, przód po lewej' }, { p: warstwy, skala: 1.18, napis: 'warstwy w powiększeniu, nos u dołu' }],
});
