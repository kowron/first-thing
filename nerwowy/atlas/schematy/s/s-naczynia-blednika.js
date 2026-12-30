// Naczynia błędnika – jedna tętnica, trzy drogi żył (t. V, s. 447, 476–480)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-naczynia-blednika', tytul: 'Naczynia błędnika', la: 'vasa labyrinthi', temat: ['naczynia-blednika'],
  drzewo: `
    < tetnica-dolna-przednia-mozdzku                     // najczęściej od niej
    tetnica-blednika
      tetnica-przedsionkowa
      tetnica-przedsionkowo-slimakowa
        galaz-przedsionkowa-tetnicy-przedsionkowo-slimakowej
        galaz-slimakowa-tetnicy-przedsionkowo-slimakowej
      tetnica-slimakowa
    zatoka-skalista-dolna                                // dwie drogi żył uchodzą tu (albo do opuszki żyły szyjnej)
      zyla-wodociagu-przedsionka
      zyla-kanalika-slimaka
        zyla-wrzecionka-wspolna
          zyla-spiralna-przednia
          zyla-spiralna-tylna
        zyla-przedsionkowo-slimakowa
          zyla-przedsionkowa-przednia
          zyla-przedsionkowa-tylna
          zyla-okienka-okraglego
    zatoka-skalista-gorna
      zyly-blednika
  `,
  karty: {
    'tetnica-blednika': { opis: 'Zwykle oddaje ją przednia dolna tętnica móżdżku, czasem wprost tętnica podstawna. Zwykle dzieli się na trzy gałęzie, czasem na dwie.' },
    'zyla-kanalika-slimaka': { opis: 'Główna droga odpływu ze ślimaka i przedsionka. Żyły błędnika są bardzo zmienne.' },
    'zyly-blednika': { opis: 'Droga zapasowa, przez przewód słuchowy wewnętrzny.' },
  },
});
