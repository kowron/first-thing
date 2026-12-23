// Rejestr mikroświatów jelit: cel wejścia → moduł {id, n, jedn (mm na jednostkę), lataR (promień łaty w jednostkach), nastroj|nastroje, podpis, zbuduj(jakosc, wejscie, rodzic) → {ru, g, karty, wejscia, kraina, rysuj?, rytm?}}
import krypta from './krypta-jelitowa.js'; import kosmek from './kosmek-wnetrze.js'; import grudka from './grudka-chlonna.js'; import kryptaOk from './krypta-okreznicy.js'; import sciana from './sciana-jelita.js';
export default { 'krypta-jelitowa': krypta, 'kosmek-wnetrze': kosmek, 'grudka-chlonna': grudka, 'krypta-okreznicy': kryptaOk, 'sciana-jelita': sciana };
