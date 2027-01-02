// Osłony oczodołu – okostna, przegroda, pochewka gałki i tłuszcz (t. V, s. 571–573)
import { narzad } from '../rdzen/klocki.js';
import oczodol from '../plytki/oczodol-bok.js';

export default narzad({
  id: 's-oczodol-powiezie', tytul: 'Osłony oczodołu', la: 'orbita', temat: ['oczodol'],
  podklad: oczodol,
  grupy: { 'powiezie-oczodolu': ['okostna-oczodolu', 'przegroda-oczodolowa', 'pochewka-galki-ocznej', 'powiezie-miesniowe-oczodolu'] },
  dodaj: [['lejek-miesniowy', 110, -18], ['zyly-wirowate', 62, -52]],
});
