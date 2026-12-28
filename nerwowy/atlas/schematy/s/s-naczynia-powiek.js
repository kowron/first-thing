// Tętnice powiek i spojówki (t. V, s. 560, 563–564)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-naczynia-powiek', tytul: 'Tętnice powiek i spojówki', la: null,
  drzewo: `
    tetnica-oczna [1]
      tetnica-lzowa
        tetnice-powiekowe-boczne
          luk-powiekowy-gorny
            tetnice-spojowkowe-tylne
          luk-powiekowy-dolny
      tetnice-rzeskowe-przednie
        tetnice-spojowkowe-przednie
      tetnica-nadbloczkowa
        tetnice-powiekowe-przysrodkowe > łuki powiekowe
  `,
});
