// Paznokieć z góry – co widać na palcu (t. V, s. 356–360)
import { narzad } from '../rdzen/klocki.js';
import zGory from '../plytki/paznokiec-od-gory.js';
import bez from '../plytki/paznokiec-bez-blaszki.js';

export default narzad({ id: 's-paznokiec-z-gory', tytul: 'Paznokieć z góry', la: 'unguis', temat: ['paznokcie'], siatka: 2, obok: [{ p: zGory, skala: 1.2, napis: 'czubek palca u góry' }, { p: bez, skala: 1.2, napis: 'blaszka zdjęta' }] });
