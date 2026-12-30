// Włókna poprzeczne mostu w trzech pęczkach konaru środkowego: górny i dolny na powierzchnię dolną, głęboki na górną (t. IV, s. 221)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-konar-srodkowy-peczki', tytul: 'Pęczki konaru środkowego', la: null, temat: ['konar-srodkowy-mozdzku'],
  tabela: 1,
  uklad: `
    wlokna-poprzeczne-mostu = włókna poprzeczne górne | peczek-gorny-konaru-srodkowego-mozdzku = pęczek górny | powierzchnia-gorna-mozdzku = powierzchnia górna półkuli
    | |
    wlokna-poprzeczne-mostu#2 = włókna poprzeczne głębokie | peczek-gleboki-konaru-srodkowego-mozdzku = pęczek głęboki | powierzchnia-dolna-mozdzku = powierzchnia dolna półkuli
    | |
    wlokna-poprzeczne-mostu#3 = włókna poprzeczne dolne | peczek-dolny-konaru-srodkowego-mozdzku = pęczek dolny | powierzchnia-dolna-mozdzku#2 = powierzchnia dolna bliżej robaka
  `,
  ramki: { 'konar-srodkowy-mozdzku': ['peczek-gorny-konaru-srodkowego-mozdzku', 'peczek-gleboki-konaru-srodkowego-mozdzku', 'peczek-dolny-konaru-srodkowego-mozdzku'] },
  polaczenia: `
    wlokna-poprzeczne-mostu -> peczek-gorny-konaru-srodkowego-mozdzku [z2 x3]
    wlokna-poprzeczne-mostu#2 -> peczek-gleboki-konaru-srodkowego-mozdzku [z4 x4]
    wlokna-poprzeczne-mostu#3 -> peczek-dolny-konaru-srodkowego-mozdzku [z2 x3]
    peczek-gorny-konaru-srodkowego-mozdzku -> powierzchnia-dolna-mozdzku [z2 x3]
    peczek-gleboki-konaru-srodkowego-mozdzku -> powierzchnia-gorna-mozdzku [z4 x4]
    peczek-dolny-konaru-srodkowego-mozdzku -> powierzchnia-dolna-mozdzku#2 [z2 x3]
    peczek-gorny-konaru-srodkowego-mozdzku -> peczek-gleboki-konaru-srodkowego-mozdzku [z2 x1]
  `,
  grupy: { 'droga-mostowo-mozdzkowa': ['konar-srodkowy-mozdzku'], 'jadra-mostu': ['wlokna-poprzeczne-mostu'], 'most': ['wlokna-poprzeczne-mostu'], 'polkule-mozdzku': ['powierzchnia-gorna-mozdzku', 'powierzchnia-dolna-mozdzku'], 'robak-mozdzku': ['powierzchnia-dolna-mozdzku#2'] },
});
