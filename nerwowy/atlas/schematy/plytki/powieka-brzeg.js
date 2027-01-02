// Brzeg powieki w powiększeniu – wycinek podkładu „powieka” (pola z napisem poza wycinkiem tracą nazwę)
import P from './powieka.js';
const pole = [-28, -44, 52, 30], wOkno = q => q.w && q.w[0] > pole[0] && q.w[0] < pole[2] && q.w[1] > pole[1] && q.w[1] < pole[3];
export default { ...P, id: 'powieka-brzeg', pole, skala: 7, pola: P.pola.map(q => (q.cel && !wOkno(q) ? { ...q, cel: undefined } : q)) };
