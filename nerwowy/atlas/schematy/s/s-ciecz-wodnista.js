// Ciecz wodnista: od wyrostków rzęskowych przez obie komory do kąta, zatoki żylnej twardówki i żył; cienki odpływ przez tęczówkę (t. V, s. 513–514, 544–545, 556–557)
import { obieg } from '../rdzen/klocki.js';
import KAT from '../plytki/oko-kat.js';

export default obieg({
  id: 's-ciecz-wodnista', tytul: 'Ciecz wodnista', la: 'humor aquosus', temat: ['ciecz-wodnista'],
  plansza: { plytka: KAT, margines: 330 }, gdzie: { 'wyrostki-rzeskowe': [-306, -314, [17, 14]], 'komora-tylna-galki-ocznej': [-342, -276, 0], zrenica: [-400, -194, 0], 'komora-przednia-galki-ocznej': [-432, -290, 0], 'kat-teczowkowo-rogowkowy': [-392, -352, 0], 'siateczka-beleczkowa': [-378, -386, 0], 'zatoka-zylna-twardowki': [-370, -416, 0], 'zyly-wodne': [-394, -442, 0], 'splot-nadtwardowkowy': [-345, -484, 0], 'zyly-rzeskowe-przednie': [-270, -541, 0], teczowka: [-384, -306, 0], 'przestrzen-przynaczyniowkowa': [-160, -516, 0] }, przez: { 'komora-tylna-galki-ocznej>zrenica': [[-366, -222]], 'zrenica>komora-przednia-galki-ocznej': [[-428, -206]], 'teczowka>przestrzen-przynaczyniowkowa': [[-364, -350], [-338, -418], [-262, -474]], 'teczowka>zyly-rzeskowe-przednie': [[-362, -352], [-340, -426], [-292, -508]] },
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
