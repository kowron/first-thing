// Skąd krew ma ucho: tętnice trzech części (t. V, s. 398, 405, 413, 434–435, 478)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-tetnice-ucha', tytul: 'Skąd krew ma ucho', la: null,
  drzewo: `
    tetnica-skroniowa-powierzchowna
      galezie-uszne-przednie
    tetnica-uszna-tylna
      galezie-uszne-tylne
      tetnica-rylcowo-sutkowa [1]
        tetnica-bebenkowa-tylna
        galaz-strzemiaczkowa [1]
        galezie-sutkowe-do-komorek-sutkowych [1]
    tetnica-szczekowa
      tetnica-uszna-gleboka
      tetnica-bebenkowa-przednia
      tetnica-oponowa-srodkowa [1]
        tetnica-bebenkowa-gorna
        galaz-skalista [1]
          galezie-skalisto-luskowe [1]
      tetnica-kanalu-skrzydlowego [1]
    tetnica-gardlowa-wstepujaca [1]
      tetnica-bebenkowa-dolna
    tetnica-szyjna-wewnetrzna [1]
      galaz-szyjno-bebenkowa [1]
    tetnica-dolna-przednia-mozdzku [1]
      tetnica-blednika
  `,
  grupy: { 'tetnice-bebenkowe': ['tetnica-bebenkowa-przednia', 'tetnica-bebenkowa-tylna', 'tetnica-bebenkowa-gorna', 'tetnica-bebenkowa-dolna'] },
  bez: {
    'zyla-uszna-tylna': 'drzewko ma jedną barwę i jeden kierunek – żył nie da się narysować razem z tętnicami',
    'zyly-przeduszne': 'jak wyżej – żył nie da się narysować razem z tętnicami',
  },
});
