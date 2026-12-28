// Gałka oczna w przekroju – trzy błony i to, co w środku (t. V, s. 507–509, 544). Prawa gałka z góry, przód w lewo: u góry strona skroni, u dołu nosa.
import { narzad, pierscien, elipsa, pas } from '../rdzen/klocki.js';

export default narzad({
  id: 's-galka-przekroj', tytul: 'Gałka oczna w przekroju', la: 'bulbus oculi', temat: ['galka-oczna', 'narzad-wzroku'],
  pola: [
    ['nerw-wzrokowy', 'nerw', pas([[86, 22], [124, 32], [158, 38]], 22)],
    ['komora-przednia-galki-ocznej', 'pl', [[-78, -56], [-100, -32], [-109, 0], [-100, 32], [-78, 56], [-82, 0]]],
    ['cialo-szkliste', 'szklo', elipsa(12, 0, 66, 74)],
    ['twardowka', 'laczna', pierscien(0, 0, 92, 100, -140, 140)],
    ['naczyniowka', 'naczyniowka', pierscien(0, 0, 86, 92, -130, 130)],
    ['siatkowka', 'siatkowka', pierscien(0, 0, 79, 86, -125, 125)],
    ['rogowka', 'szklo', pas([[-76, -62], [-104, -36], [-114, 0], [-104, 36], [-76, 62]], 7)],
    ['komora-tylna-galki-ocznej', 'pl', [[-78, -50], [-68, -40], [-66, -30], [-76, -17]]], [null, 'pl', [[-78, 50], [-68, 40], [-66, 30], [-76, 17]]],
    ['cialo-rzeskowe', 'naczyniowka', [[-84, -58], [-66, -64], [-58, -46], [-70, -40]]], [null, 'naczyniowka', [[-84, 58], [-66, 64], [-58, 46], [-70, 40]]],
    ['teczowka', 'naczyniowka', pas([[-79, -52], [-80, -14]], [7, 4])], [null, 'naczyniowka', pas([[-79, 52], [-80, 14]], [7, 4])],
    ['soczewka', 'szklo', elipsa(-60, 0, 13, 30)],
    ['dolek-srodkowy', 'wl', elipsa(80, -16, 3, 7), { n: 'dołek środkowy (od skroni)' }],
    ['tarcza-nerwu-wzrokowego', 'nerw', elipsa(80, 21, 4, 11), { n: 'tarcza nerwu wzrokowego (od nosa)' }],
  ],
  dodaj: [['rabek-zebaty', -46, -68], ['zrenica', -80, 0], ['rabek-rogowki', -77, -63]],
  grupy: { 'blona-wloknista-galki-ocznej': ['twardowka', 'rogowka'], 'blona-naczyniowa-galki-ocznej': ['naczyniowka', 'cialo-rzeskowe', 'teczowka'], 'zawartosc-galki-ocznej': ['soczewka', 'cialo-szkliste', 'komora-przednia-galki-ocznej', 'komora-tylna-galki-ocznej'] },
});
