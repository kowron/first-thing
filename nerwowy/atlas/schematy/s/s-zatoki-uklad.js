// Zatoki opony twardej: grupa górna i dolna (t. IV, s. 453–457; spisy skąd i dokąd z rejestru – t. V, dawne wydanie, s. 468–473)
// Zatoka jamista stoi dwa razy, bo odpływa skalistą dolną i górną. Splot podstawny – dwa razy: u góry przy skalistej dolnej i jamistej, u dołu przy splotach kręgowych.
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-zatoki-uklad', tytul: 'Zatoki opony twardej', la: 'sinus durae matris', zyly: true,
  drzewo: `
    zyla-szyjna-wewnetrzna
      zatoki-brzezne [1]
        zatoka-potyliczna
      zatoka-esowata
        zatoka-skalista-gorna
          zatoka-jamista
        zatoka-poprzeczna-opony-twardej [miejsce]
        splyw-zatok [pien]
          zatoka-strzalkowa-gorna
          zatoka-prosta
            zatoka-strzalkowa-dolna
            zyla-wielka-mozgu [1]
      zatoka-skalista-dolna
        splot-podstawny > łączy się też z zatoką jamistą
        zatoka-jamista
          zatoka-klinowo-ciemieniowa
          zatoki-miedzyjamiste > łączą obie zatoki jamiste
          zyla-oczna-gorna [1]
    sploty-zylne-kregowe-wewnetrzne [1]
      splot-podstawny
  `,
});
