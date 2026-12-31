// Narząd spiralny w powiększeniu – wycinek podkładu „przewod-slimakowy” (pola z napisem poza wycinkiem tracą nazwę)
import P from './przewod-slimakowy.js';
const pole = [-56, -34, 88, 40], wOkno = q => q.w && q.w[0] > pole[0] && q.w[0] < pole[2] && q.w[1] > pole[1] && q.w[1] < pole[3];
export default { ...P, id: 'narzad-spiralny', nazwa: 'Narząd spiralny', pole, skala: 4.6,
  malarz: { ...P.malarz, brzeg: 0, okno: 4 },   // wycinek: bez kreski krawędzi (przy uciętym brzegu wychodziła przerywana), rogi zaokrąglone
  pola: P.pola.map(q => (q.cel && !wOkno(q) ? { ...q, cel: undefined } : q)) };
