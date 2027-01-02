// Błędnik błoniasty – części i połączenia (t. V, s. 452–456)
import { narzad } from '../rdzen/klocki.js';
import blednik from '../plytki/blednik-bloniasty.js';

export default narzad({
  id: 's-blednik-bloniasty', tytul: 'Błędnik błoniasty', la: 'labyrinthus membranaceus', temat: ['blednik-bloniasty'],
  podklad: blednik,
  grupy: { 'przewody-polkoliste': ['przewod-polkolisty-przedni', 'przewod-polkolisty-tylny', 'przewod-polkolisty-boczny'] },
});
