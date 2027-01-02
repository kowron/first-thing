// Udo i podudzie w przekroju – gdzie leży nerw (t. V, s. 107–111, 114, 120, 123–127, 135–137)
import { przekroj, elipsa } from '../rdzen/klocki.js';
import udoPrzekroj from '../plytki/udo-przekroj.js';
import podudziePrzekroj from '../plytki/podudzie-przekroj.js';

export default przekroj({
  id: 's-przekroje-konczyny-dolnej', tytul: 'Nerwy uda i goleni', la: 'nervus ischiadicus', temat: ['nerw-kulszowy'],
  obok: [{ p: udoPrzekroj, napis: 'przekrój poprzeczny w połowie długości', pola: [['galaz-przednia-nerwu-zaslonowego', 'nerwp', elipsa(-72, -16, 3.6799999999999997, 3.2), { w: [-72, -16], ak: 'cz' }], ['galaz-tylna-nerwu-zaslonowego', 'nerwp', elipsa(-56, 8, 3.6799999999999997, 3.2), { w: [-56, 8], ak: 'cz' }]] }, { p: podudziePrzekroj, napis: 'przekrój poprzeczny', pola: [['nerw-lydkowy', 'nerwp', elipsa(-10, 118, 3.6799999999999997, 3.2), { w: [-10, 118], ak: 'cz' }]] }],
});
