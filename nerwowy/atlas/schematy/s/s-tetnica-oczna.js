// Tętnica oczna i jej gałęzie (t. V, s. 540, 555, 560, 566, 570)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-tetnica-oczna', tytul: 'Tętnica oczna i jej gałęzie', la: 'arteria ophthalmica',
  drzewo: `
    < tetnica-szyjna-wewnetrzna
    tetnica-oczna
      kanal-wzrokowy
      tetnica-srodkowa-siatkowki
      tetnica-lzowa > gruczoł łzowy
        tetnice-powiekowe-boczne
      tetnice-rzeskowe-tylne-krotkie
      tetnice-rzeskowe-tylne-dlugie
      galezie-miesniowe-tetnicy-ocznej
        tetnice-rzeskowe-przednie
      tetnica-nadoczodolowa
      tetnica-sitowa-tylna
      tetnica-sitowa-przednia
      tetnica-nadbloczkowa
        tetnice-powiekowe-przysrodkowe
      tetnica-grzbietowa-nosa [pien]
  `,
});
