// Tętnice rdzenia: z góry od tętnicy kręgowej, z boków gałęzie rdzeniowe (t. IV, s. 414–418, 423)
import { naczynia } from '../rdzen/klocki.js';

export default naczynia({
  id: 's-tetnice-rdzenia', tytul: 'Tętnice rdzenia', la: null,
  drzewo: `
    tetnica-kregowa
      tetnica-rdzeniowa-tylna
        galaz-zespalajaca-lukowata
        wieniec-naczyniowy
      tetnica-rdzeniowa-przednia
        tetnica-koncowa
    galezie-rdzeniowe
      galaz-przednia-kanalu-kregowego [1]
      galaz-tylna-kanalu-kregowego [1]
      tetnica-korzeniowa-przednia
        tetnica-korzeniowa-wielka
      tetnica-korzeniowa-tylna
  `,
});
