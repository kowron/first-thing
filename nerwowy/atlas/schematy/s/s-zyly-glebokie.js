// Żyła wielka mózgu: z czego powstaje i dokąd uchodzi (t. IV, s. 438–440, 444–445)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-zyly-glebokie', tytul: 'Żyła wielka mózgu', la: 'venae cerebri', zyly: true,
  drzewo: `
    zatoka-prosta
      zatoka-strzalkowa-dolna [1]
      zyla-wielka-mozgu [pien]
        zyla-podstawna
        plat-ciala-modzelowatego = płat ciała modzelowatego [miejsce]
        zyla-wewnetrzna-mozgu [pien]
          zyla-przegrody-przezroczystej
          zyla-wzgorzowo-prazkowiowa
          otwor-miedzykomorowy [miejsce]
          zyla-naczyniowkowa
  `,
});
