// Nerw pachowy – z pęczka tylnego przez otwór czworoboczny do mięśni i skóry barku (t. V, s. 45–46)
import { drzewko } from '../rdzen/klocki.js';

export default drzewko({
  id: 's-nerw-pachowy', tytul: 'Nerw pachowy', la: 'nervus axillaris',
  drzewo: `
    < peczek-tylny-splotu-ramiennego = pęczek tylny
    nerw-pachowy
      galezie-stawowe-nerwu-pachowego > staw ramienny [^ staw c1]
      otwor-czworoboczny [miejsce 1]
      galezie-miesniowe-nerwu-pachowego > m. naramienny i m. obły mniejszy [pien miesien r4]
      galaz-miedzyguzkowa > okostna kości ramiennej [c1]
      nerw-skorny-boczny-ramienia > skóra barku i ramienia [v skora c3]
  `,
  karty: {
    'nerw-pachowy': { opis: 'Biegnie tuż przy torebce stawu ramiennego i przez otwór czworoboczny na tylną stronę. Porażenie prawie znosi odwodzenie w stawie ramiennym.', zrodlo: 't. V, s. 45–46' },
  },
});
