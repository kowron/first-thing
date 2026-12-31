// Chrząstka ucha z obu stron (t. V, s. 388–392)
import { narzad } from '../rdzen/klocki.js';
import bok from '../plytki/chrzastka-ucha-bok.js';
import tyl from '../plytki/chrzastka-ucha-tyl.js';

export default narzad({
  id: 's-chrzastka-malzowiny', tytul: 'Chrząstka ucha', la: 'cartilago auris externae', temat: ['malzowina-uszna'],
  siatka: 2,
  obok: [{ p: bok, napis: 'od boku, przód po lewej' }, { p: tyl, napis: 'od strony głowy, przód po prawej' }],
  grupy: { 'chrzastka-ucha-zewnetrznego': ['chrzastka-malzowiny-usznej', 'chrzastka-przewodu-sluchowego', 'blaszka-skrawka'], 'wynioslosc-muszli': ['wynioslosc-muszli', 'muszla-malzowiny'], 'wynioslosc-dolka-trojkatnego': ['wynioslosc-dolka-trojkatnego', 'dol-trojkatny'], 'wynioslosc-czolenka': ['wynioslosc-czolenka', 'czolenko'], 'powierzchnia-przysrodkowa-malzowiny': ['chrzastka-malzowiny-usznej'] },
});
