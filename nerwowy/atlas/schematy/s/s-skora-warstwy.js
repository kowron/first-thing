// Skóra w przekroju – naskórek, skóra właściwa, tkanka podskórna (t. V, s. 302–303, 319–329)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/skora.js';

export default narzad({
  id: 's-skora-warstwy', tytul: 'Skóra w przekroju', la: 'cutis', temat: ['skora', 'powloka-wspolna'], podklad,
  grupy: { 'naczynia-skory': ['tetnicza-siec-skorna', 'tetnicza-siec-podbrodawkowa', 'tetnicza-siec-powieziowa'], 'przydatki-skory': ['wlosy', 'gruczoly-lojowe', 'gruczoly-potowe', 'miesien-przywlosowy'], 'podsciolka-tluszczowa': ['tkanka-podskorna'] },
});
