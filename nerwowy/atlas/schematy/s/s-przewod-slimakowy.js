// Jeden zakręt ślimaka – trójkąt przewodu ślimakowego (t. V, s. 386, 449, 454–456, 462–465, 467, 469, 471, 473, 479)
import { narzad } from '../rdzen/klocki.js';
import podklad from '../plytki/przewod-slimakowy.js';

export default narzad({
  id: 's-przewod-slimakowy', tytul: 'Przewód ślimakowy', la: 'ductus cochlearis', temat: ['przewod-slimakowy'],
  podklad,
  dodaj: [['grzebien-przedsionkowy', 101, -70], ['grzebien-podstawny', 100, 22]],
});
