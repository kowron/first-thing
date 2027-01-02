// Szczyt oczodołu – kto przez pierścień, kto obok (t. V, s. 161, 168, 175, 186–187)
import { narzad } from '../rdzen/klocki.js';
import szczyt from '../plytki/szczyt-oczodolu.js';

export default narzad({
  id: 's-szczelina-oczodolowa', tytul: 'Szczyt oczodołu', la: null, temat: ['nerw-oczny'],
  podklad: szczyt,
  grupy: { 'nerw-okoruchowy': ['galaz-gorna-nerwu-okoruchowego', 'galaz-dolna-nerwu-okoruchowego'], 'nerw-oczny': ['nerw-lzowy', 'nerw-czolowy', 'nerw-nosowo-rzeskowy'] },
});
