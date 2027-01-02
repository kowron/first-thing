// Dokąd odpływa krew z oka (t. V, s. 536, 556–557, 560; spisy dokąd z rejestru – t. V, dawne wydanie, s. 473–474)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-zyly-oczne', tytul: 'Dokąd odpływa krew z oka', la: null, zyly: true,
  drzewo: `
    zatoka-jamista
      zyla-srodkowa-siatkowki [1]
      zyla-oczna-gorna [pien]
        zyla-nosowo-czolowa [1]
        zyla-lzowa [1]
        zyly-wirowate
        zyly-rzeskowe-przednie
      zyla-oczna-dolna
  `,
  karty: {
    'zyly-wirowate': { opis: 'Każda spływa do żyły ocznej po swojej stronie: górnej albo dolnej.', zrodlo: 't. V, s. 556', konce: false },
    'zyly-rzeskowe-przednie': { opis: 'Spływają i do górnej, i do dolnej ocznej.', zrodlo: 't. V, s. 557', konce: false },      // drzewko pokazuje jedno ujście, więc wiersza „Uchodzi do” nie dajemy
  },
});
