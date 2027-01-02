// Tętnice mózgowia: szyjna wewnętrzna i kręgowa z podstawną (t. IV, s. 421–432, 444; t. V, s. 478)
// Tętnica błędnika stoi dwa razy, bo odchodzi od podstawnej albo od dolnej przedniej móżdżku (t. IV, s. 425).
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-tetnice-mozgowia-drzewko', tytul: 'Tętnice mózgowia', la: null,
  drzewo: `
    tetnica-szyjna-wewnetrzna
      tetnica-oczna [1]
      tetnica-laczaca-tylna
      tetnica-naczyniowkowa-przednia
      tetnica-srodkowa-mozgu [pien]
      tetnica-przednia-mozgu
        tetnica-laczaca-przednia [1]
    tetnica-kregowa
      tetnica-rdzeniowa-tylna [1]
      tetnica-dolna-tylna-mozdzku
      tetnica-rdzeniowa-przednia [1]
      tetnica-podstawna [pien]
        tetnica-dolna-przednia-mozdzku
          tetnica-blednika > od dolnej przedniej móżdżku [1]
        tetnica-blednika > albo wprost od podstawnej [1]
        galezie-do-mostu
        tetnica-gorna-mozdzku
        tetnica-tylna-mozgu
  `,
});
