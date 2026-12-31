// Paznokieć w przekroju – korzeń, podłoże, zatoka (t. V, s. 356–360)
import { narzad } from '../rdzen/klocki.js';
import wzdluz from '../plytki/paznokiec-wzdluz.js';
import poprzecznie from '../plytki/paznokiec-poprzecznie.js';

export default narzad({ id: 's-paznokiec-przekroj', tytul: 'Paznokieć w przekroju', la: 'unguis', temat: ['paznokcie'], siatka: 1, obok: [{ p: wzdluz, skala: 1.25, napis: 'wzdłuż palca' }, { p: poprzecznie, skala: 1.05, napis: 'w poprzek, boczna połowa' }], grupy: { paznokcie: ['cialo-paznokcia', 'czesc-wolna-paznokcia', 'korzen-paznokcia'] } });
