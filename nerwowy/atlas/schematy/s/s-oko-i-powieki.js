// Oko i powieki – wszystkie nerwy naraz (t. V, s. 173–180, 185–193, 218, 271, 560–571)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/oczodol-nerwy.js';

export default narzad({
  id: 's-oko-i-powieki', tytul: 'Nerwy oka i powiek', la: 'nervi orbitae', temat: ['oczodol'], podklad,
  grupy: { powieki: ['powieka-gorna', 'powieka-dolna'], spojowka: ['spojowka-powiek', 'spojowka-galki-ocznej'], 'narzad-lzowy': ['gruczol-lzowy'], 'narzady-dodatkowe-oka': ['powieka-gorna', 'powieka-dolna', 'spojowka-powiek', 'gruczol-lzowy'], 'miesnie-galki-ocznej': ['miesien-prosty-gorny', 'miesien-prosty-dolny', 'miesien-skosny-dolny'] },
  bez: { 'woreczek-lzowy': 'leży przyśrodkowo, poza tym przekrojem – jest na planszy dróg łzowych', 'przewod-nosowo-lzowy': 'leży przyśrodkowo, poza tym przekrojem – jest na planszy dróg łzowych' },
});
