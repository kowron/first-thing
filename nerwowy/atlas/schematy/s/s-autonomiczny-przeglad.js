// Układ autonomiczny w całości – po lewej droga współczulna, pośrodku narządy, po prawej przywspółczulna (t. V, s. 251–265)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-autonomiczny-przeglad', tytul: 'Układ autonomiczny', la: 'systema nervosum autonomicum', temat: ['uklad-nerwowy-autonomiczny'],
  uklad: `
    czesc-wspolczulna = część współczulna [ws] | | czesc-przywspolczulna = część przywspółczulna [pw]
    jadro-posrednio-boczne = róg boczny C8–L2 [ws] | | czesc-glowowa-ukladu-przywspolczulnego = nn. III, VII, IX [pw]
    pien-wspolczulny = pień współczulny [zwoj] | galka-oczna = oko i gruczoły głowy |
     | splot-sercowy = serce i płuca | nerw-bledny = n. błędny [pw]
    zwoje-przedkregowe = zwoje przedkręgowe [zwoj] | splot-trzewny = żołądek i jelita |
     | splot-podbrzuszny-dolny = pęcherz i narządy płciowe | nerwy-trzewne-miedniczne = nn. trzewne miedniczne [pw]
     | czesc-srodscienna = sploty w ścianach narządów |
  `,
  polaczenia: `
    jadro-posrednio-boczne -> pien-wspolczulny [x2 wspol]
    pien-wspolczulny -> galka-oczna [x2 wspol]
    pien-wspolczulny -> splot-sercowy [x2 wspol]
    pien-wspolczulny -> zwoje-przedkregowe [x2 wspol]
    zwoje-przedkregowe -> splot-trzewny [x2 wspol]
    zwoje-przedkregowe -> splot-podbrzuszny-dolny [x2 wspol]
    czesc-glowowa-ukladu-przywspolczulnego -> galka-oczna [x2 przyw]
    nerw-bledny -> splot-sercowy [x2 przyw]
    nerw-bledny -> splot-trzewny [x2 przyw]
    nerwy-trzewne-miedniczne -> splot-podbrzuszny-dolny [x2 przyw]
  `,
  grupy: {
    'czesc-krzyzowa-ukladu-przywspolczulnego': ['nerwy-trzewne-miedniczne'],
    'nerw-okoruchowy': ['czesc-glowowa-ukladu-przywspolczulnego'], 'nerw-twarzowy': ['czesc-glowowa-ukladu-przywspolczulnego'], 'nerw-jezykowo-gardlowy': ['czesc-glowowa-ukladu-przywspolczulnego'],
    'jadro-dodatkowe-nerwu-okoruchowego': ['czesc-glowowa-ukladu-przywspolczulnego'], 'jadro-slinowe-gorne': ['czesc-glowowa-ukladu-przywspolczulnego'], 'jadro-slinowe-dolne': ['czesc-glowowa-ukladu-przywspolczulnego'],
    'zwoj-rzeskowy': ['czesc-glowowa-ukladu-przywspolczulnego'], 'zwoj-skrzydlowo-podniebienny': ['czesc-glowowa-ukladu-przywspolczulnego'], 'zwoj-podzuchwowy': ['czesc-glowowa-ukladu-przywspolczulnego'], 'zwoj-uszny': ['czesc-glowowa-ukladu-przywspolczulnego'],
    'jadro-grzbietowe-nerwu-blednego': ['nerw-bledny'], 'jadro-krzyzowe-przywspolczulne': ['nerwy-trzewne-miedniczne'],
    'zwoj-szyjny-gorny': ['pien-wspolczulny'], 'zwoj-szyjno-piersiowy': ['pien-wspolczulny'], 'nerwy-sercowe-szyjne': ['pien-wspolczulny'],
    'nerw-trzewny-wiekszy': ['zwoje-przedkregowe'], 'nerw-trzewny-mniejszy': ['zwoje-przedkregowe'], 'nerwy-trzewne-ledzwiowe': ['zwoje-przedkregowe'],
    'zwoj-trzewny': ['zwoje-przedkregowe'], 'zwoj-krezkowy-gorny': ['zwoje-przedkregowe'],
    'splot-plucny': ['splot-sercowy'], 'splot-krezkowy-dolny': ['splot-trzewny'], 'sploty-ukladu-autonomicznego': ['splot-sercowy', 'splot-trzewny', 'splot-podbrzuszny-dolny'],
    'zwoje-srodscienne': ['czesc-srodscienna'],
  },
  karty: {
    'czesc-wspolczulna': { opis: 'Ośrodki w jądrze pośrednio-bocznym rdzenia (C8–L2); przełączenie w zwojach pnia i przedkręgowych.', zrodlo: 't. V, s. 251, 254' },
    'czesc-przywspolczulna': { opis: 'Ośrodki w pniu mózgu (n. III, VII, IX, X) i w rdzeniu krzyżowym; przełączenie blisko narządu lub w jego ścianie.', zrodlo: 't. V, s. 251, 263' },
    'czesc-glowowa-ukladu-przywspolczulnego': { opis: 'Zwoje: rzęskowy, skrzydłowo-podniebienny, podżuchwowy i uszny.', zrodlo: 't. V, s. 263, 275–277' },
    'nerw-bledny': { opis: 'Trzewa szyi, klatki piersiowej i większość jamy brzusznej – do okrężnicy poprzecznej.', zrodlo: 't. V, s. 277' },
    'nerwy-trzewne-miedniczne': { opis: 'Część krzyżowa: końcowe jelito, pęcherz, narządy płciowe.', zrodlo: 't. V, s. 292' },
    'galka-oczna': { tytul: 'Oko i gruczoły głowy', opis: 'Współczulnie rozszerza źrenicę i szparę powiekową; przywspółczulnie zwęża źrenicę i pobudza gruczoły łzowe i ślinowe.', zrodlo: 't. V, s. 263–265, 275' },
    'splot-sercowy': { tytul: 'Serce i płuca', opis: 'Współczulnie: szybsza i silniejsza praca serca, rozkurcz oskrzeli. Przywspółczulnie: wolniejsza praca serca, skurcz oskrzeli.', zrodlo: 't. V, s. 263, 265' },
    'splot-trzewny': { tytul: 'Żołądek i jelita', opis: 'Współczulnie hamuje perystaltykę i wydzielanie, przywspółczulnie pobudza.', zrodlo: 't. V, s. 263, 265' },
    'splot-podbrzuszny-dolny': { tytul: 'Pęcherz i narządy płciowe', opis: 'Współczulnie zatrzymuje mocz; przywspółczulnie pobudza oddawanie moczu i wywołuje wzwód.', zrodlo: 't. V, s. 263, 265, 292' },
    'czesc-srodscienna': { opis: 'Trzecia część układu: sploty śródścienne w ścianie narządów jamistych, np. serca, żołądka, jelit, pęcherza i macicy.', zrodlo: 't. V, s. 257' },
  },
});
