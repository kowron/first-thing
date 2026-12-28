// Tętnice gałki ocznej: układ siatkówkowy i rzęskowy (t. V, s. 521, 524, 536, 555–556)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-naczynia-galki', tytul: 'Naczynia gałki ocznej', la: null,
  drzewo: `
    tetnica-oczna [1]
      tetnica-srodkowa-siatkowki
      tetnice-rzeskowe-tylne-krotkie
        kolo-naczyniowe-nerwu-wzrokowego
      tetnice-rzeskowe-tylne-dlugie
        kolo-tetnicze-wieksze-teczowki
          kolo-tetnicze-mniejsze-teczowki
          tetnice-rzeskowe-wsteczne
      tetnice-rzeskowe-przednie > koło tętnicze większe
  `,
  bez: {
    'zyly-wirowate': 'drzewko ma jedną barwę i jeden kierunek – żyły są na schemacie „Dokąd odpływa krew z oka”',
    'zyla-srodkowa-siatkowki': 'jak wyżej – żyły są na schemacie „Dokąd odpływa krew z oka”',
    'zyly-rzeskowe-przednie': 'jak wyżej – żyły są na schemacie „Dokąd odpływa krew z oka”',
  },
});
