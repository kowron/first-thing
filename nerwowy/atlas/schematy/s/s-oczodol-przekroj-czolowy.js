// Oczodół w przekroju – co nad gałką, co obok, co pod nią (t. V, s. 174–177, 183–191, 540, 568–574; t. V (dawne wydanie), s. 269–270, 473–474)
import { przekroj } from '../rdzen/klocki.js';
import podklad from '../plytki/oczodol-czolowy.js';

export default przekroj({
  id: 's-oczodol-przekroj-czolowy', tytul: 'Oczodół w przekroju', la: 'orbita', temat: ['oczodol'],
  podklad,
  bez: { 'zwoj-rzeskowy': 'leży głębiej, za tym przekrojem' },
  dodaj: [['tetnica-oczna', -22, -9], ['nerw-odwodzacy', 17, 7]],
});
