// Gałka oczna w przekroju – trzy błony i to, co w środku (t. V, s. 507–509, 544). Prawa gałka z góry, przód w lewo: u góry strona skroni, u dołu nosa.
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/galka-oczna.js';

export default narzad({
  id: 's-galka-przekroj', tytul: 'Gałka oczna w przekroju', la: 'bulbus oculi', temat: ['galka-oczna', 'narzad-wzroku'], podklad,
  grupy: { 'blona-wloknista-galki-ocznej': ['twardowka', 'rogowka'], 'blona-naczyniowa-galki-ocznej': ['naczyniowka', 'cialo-rzeskowe', 'teczowka'], 'zawartosc-galki-ocznej': ['soczewka', 'cialo-szkliste', 'komora-przednia-galki-ocznej', 'komora-tylna-galki-ocznej'] },
});
