// Włos w skórze: mieszek, gruczoł łojowy i mięsień przywłosowy (t. V, s. 348–352, 368). Wycinek słupka skóry.
import { narzad, pas, elipsa } from '../rdzen/klocki.js';
import { skora } from '../plytki/skora.js';

const wycinek = skora({ id: 'skora-wlos', nazwa: 'Włos w skórze', pole: [-100, -96, 16, 232] });
export default narzad({
  id: 's-wlos-przekroj', tytul: 'Włos w skórze', la: 'pili', temat: ['wlosy'],
  podklad: wycinek,
  bez: ['warstwa-zrogowaciala', 'warstwa-jasna', 'warstwa-ziarnista', 'warstwa-kolczysta', 'warstwa-podstawna', 'warstwa-brodawkowa', 'warstwa-podbrodawkowa', 'warstwa-siateczkowata', 'brodawki-skory', 'sople-naskorkowe', 'tetnicza-siec-powieziowa', 'tetnicza-siec-skorna', 'tetnicza-siec-podbrodawkowa', 'petle-naczyniowe-brodawek', 'przewod-potowy', 'cialo-gruczolu-potowego', 'gruczoly-potowe', 'otwor-potowy', 'cialka-dotykowe', 'cialka-blaszkowate', 'siec-nerwowa-podbrodawkowa', 'nerwy-skory', 'powiez-powierzchowna'],
  pola: [
    ['zakonczenia-nerwowe-wlosa', 'nerw', [pas([[-72, 134], [-60, 128], [-52, 130]], [2.2, 2.2, 2]), pas([[-73, 144], [-62, 139], [-54, 141]], [2.2, 2.2, 2]), pas([[-52, 130], [-30, 160], [-14, 190], [-6, 216]], [2.2, 2, 2, 2.4])], { w: [-60, 134], cienkie: 1 }],
    ['kanal-wlosa', 0, pas([[-46, 4], [-48, 28]], 5), { w: [-47, 20] }],
    ['gesia-skorka', 'skora', [[-20, 0], [-14, -6], [-6, -8], [2, -5], [8, 0]], { w: [-5, -6] }],
  ],
  dodaj: [['narzad-wlosowy', -63, 116], ['macierz-wlosa', -68, 189]],
});
