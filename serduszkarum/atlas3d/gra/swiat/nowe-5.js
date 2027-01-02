// Rejestr nowych miejsc grupy 5 (BUDOWA-5): mikroświat komórki głównej (cel wejścia → moduł). Pęcherzyk z kamieniami i żyła wrotna to duże światy rozdziału 16: dopisuje je watroba.js przez swiatyWatroby5().
import glowna from './komorka-glowna-wnetrze.js'; import kamienie from './kamienie-zolciowe.js'; import wrotnaZyla from './zyla-wrotna.js'; import { jakoSwiat } from './nowe-2-klocki.js';
export default { 'komorka-glowna-wnetrze': glowna };
/** dwa światy przy drogach żółciowych; mm na jednostkę dobrane do świata, z którego się wchodzi */
export const kamienieSwiat = o => { const q = jakoSwiat(kamienie, .8, o); q.pcha = true; return q };
export const wrotnaSwiat = o => { const q = jakoSwiat(wrotnaZyla, .012, o); q.pcha = true; return q };
