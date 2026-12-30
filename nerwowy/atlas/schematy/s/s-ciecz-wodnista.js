// Ciecz wodnista: od wyrostków rzęskowych przez obie komory do kąta, zatoki żylnej twardówki i żył; cienki odpływ przez tęczówkę (t. V, s. 513–514, 544–545, 556–557)
import { obieg } from '../rdzen/klocki.js';

export default obieg({
  id: 's-ciecz-wodnista', tytul: 'Ciecz wodnista', la: 'humor aquosus', temat: ['ciecz-wodnista'],
  tabela: 1,
  uklad: `
    wyrostki-rzeskowe = wyrostki rzęskowe | |
    |
    komora-tylna-galki-ocznej = komora tylna | zrenica = źrenica | komora-przednia-galki-ocznej = komora przednia
    |
    | | kat-teczowkowo-rogowkowy = kąt tęczówkowo-rogówkowy
    |
    teczowka = tęczówka | | siateczka-beleczkowa = siateczka beleczkowa
    |
    przestrzen-przynaczyniowkowa = przestrzeń przynaczyniówkowa | | zatoka-zylna-twardowki = zatoka żylna twardówki
    |
    | | zyly-wodne = żyły wodne
    |
    | | splot-nadtwardowkowy = splot nadtwardówkowy
    |
    | | zyly-rzeskowe-przednie = żyły rzęskowe przednie
  `,
  polaczenia: `
    wyrostki-rzeskowe -> komora-tylna-galki-ocznej : ciecz-wodnista [1]
    komora-tylna-galki-ocznej -> zrenica
    zrenica -> komora-przednia-galki-ocznej
    komora-przednia-galki-ocznej -> kat-teczowkowo-rogowkowy
    kat-teczowkowo-rogowkowy -> siateczka-beleczkowa
    siateczka-beleczkowa -> zatoka-zylna-twardowki
    zatoka-zylna-twardowki -> zyly-wodne
    zyly-wodne -> splot-nadtwardowkowy
    splot-nadtwardowkowy -> zyly-rzeskowe-przednie
    komora-przednia-galki-ocznej -> teczowka
    teczowka -> przestrzen-przynaczyniowkowa
    teczowka -> zyly-rzeskowe-przednie
  `,
  grupy: {
    'cialo-rzeskowe': ['wyrostki-rzeskowe'], 'obwodka-rzeskowa': ['komora-tylna-galki-ocznej'], 'soczewka': ['komora-tylna-galki-ocznej'],
    'komory-galki-ocznej': ['komora-tylna-galki-ocznej', 'komora-przednia-galki-ocznej'], 'rogowka': ['komora-przednia-galki-ocznej'], 'twardowka': ['zatoka-zylna-twardowki'],
    'przestrzenie-kata-teczowkowo-rogowkowego': ['kat-teczowkowo-rogowkowy'], 'splot-srodtwardowkowy': ['zatoka-zylna-twardowki'], 'zatoki-teczowki': ['teczowka'],
    'zyla-oczna-gorna': ['zyly-rzeskowe-przednie'], 'zyla-oczna-dolna': ['zyly-rzeskowe-przednie'],
  },
});
