// Małżowina uszna od strony bocznej (t. V, s. 387–388)
import { narzad } from '../rdzen/klocki.js';
import malzowina from '../plytki/malzowina-rzezba.js';

export default narzad({
  id: 's-malzowina-uszna', tytul: 'Małżowina uszna', la: 'auricula', temat: ['malzowina-uszna'],
  podklad: malzowina,
  bez: { 'bruzda-tylna-malzowiny': 'leży na tylnej powierzchni małżowiny – od boku jej nie widać' },
  grupy: { 'muszla-malzowiny': ['lodka-muszli', 'jama-muszli'] },
  dodaj: [['obrabek-przedni', -29, -40], ['obrabek-gorny', 10, -77], ['obrabek-tylny', 52, -8], ['trzon-grobelki', 32, -6], ['odnoga-gorna-grobelki', 22, -52], ['odnoga-dolna-grobelki', -4, -39], ['odnogi-grobelki', 24, -34]],
});
