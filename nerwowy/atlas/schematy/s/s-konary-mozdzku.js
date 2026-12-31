// Trzy konary móżdżku: co wchodzi (jasne) i co wychodzi (ciemne); górnym wychodzi prawie wszystko, z wyjątkiem drogi rdzeniowo-móżdżkowej przedniej (t. IV, s. 219–223)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-konary-mozdzku', tytul: 'Trzy konary móżdżku', la: 'pedunculi cerebellares', temat: ['konary-mozdzku'],
  plansza: { na: 'mozdzek', margines: 215 }, kadr: [-82, 14], strona: { 'droga-mostowo-mozdzkowa': 1, 'droga-oliwkowo-mozdzkowa': 1, 'droga-rdzeniowo-mozdzkowa-przednia': 1 }, gdzie: { 'droga-siatkowo-mozdzkowa': [4.4, -42, -52], 'droga-przedsionkowo-mozdzkowa': [5, -46, -39.6], 'droga-klinowo-mozdzkowa': [6.6, -49, -55] },
  tabela: 1,
  uklad: `
    droga-rdzeniowo-mozdzkowa-przednia = rdzeniowo-móżdżkowa przednia | konar-gorny-mozdzku = konar górny | droga-mozdzkowo-siatkowa-gorna = móżdżkowo-siatkowa górna
    | skrzyzowanie-konarow-gornych-mozdzku = skrzyżowanie konarów górnych | droga-mozdzkowo-czerwienna = móżdżkowo-czerwienna
    | | droga-mozdzkowo-wzgorzowa = móżdżkowo-wzgórzowa
    | |
    droga-mostowo-mozdzkowa = mostowo-móżdżkowa | konar-srodkowy-mozdzku = konar środkowy | droga-mozdzkowo-siatkowa-srodkowa = móżdżkowo-siatkowa środkowa
    | |
    droga-rdzeniowo-mozdzkowa-tylna = rdzeniowo-móżdżkowa tylna | |
    droga-klinowo-mozdzkowa = klinowo-móżdżkowa | | droga-mozdzkowo-przedsionkowa = móżdżkowo-przedsionkowa
    droga-oliwkowo-mozdzkowa = oliwkowo-móżdżkowa | konar-dolny-mozdzku = konar dolny | droga-mozdzkowo-siatkowa-dolna = móżdżkowo-siatkowa dolna
    droga-przedsionkowo-mozdzkowa = przedsionkowo-móżdżkowa | |
    droga-siatkowo-mozdzkowa = siatkowo-móżdżkowa | |
  `,
  ramki: {
    'peczki-mozdzkowo-opuszkowe': ['droga-mozdzkowo-przedsionkowa', 'droga-mozdzkowo-siatkowa-dolna'],
  },
  polaczenia: `
    droga-rdzeniowo-mozdzkowa-przednia -> konar-gorny-mozdzku [z2]
    konar-gorny-mozdzku -> skrzyzowanie-konarow-gornych-mozdzku [z5 x4]
    skrzyzowanie-konarow-gornych-mozdzku -> droga-mozdzkowo-czerwienna [z5 x3]
    skrzyzowanie-konarow-gornych-mozdzku -> droga-mozdzkowo-wzgorzowa [z5 x3]
    konar-gorny-mozdzku -> droga-mozdzkowo-siatkowa-gorna [z5]
    droga-mostowo-mozdzkowa -> konar-srodkowy-mozdzku [z2 x4]
    konar-srodkowy-mozdzku -> droga-mozdzkowo-siatkowa-srodkowa [z5 x1 przer]
    droga-rdzeniowo-mozdzkowa-tylna -> konar-dolny-mozdzku [z2]
    droga-klinowo-mozdzkowa -> konar-dolny-mozdzku [z2]
    droga-oliwkowo-mozdzkowa -> konar-dolny-mozdzku [z2 x3]
    droga-przedsionkowo-mozdzkowa -> konar-dolny-mozdzku [z2]
    droga-siatkowo-mozdzkowa -> konar-dolny-mozdzku [z2]
    konar-dolny-mozdzku -> droga-mozdzkowo-przedsionkowa [z5]
    konar-dolny-mozdzku -> droga-mozdzkowo-siatkowa-dolna [z5]
  `,
  grupy: {
    'drogi-doprowadzajace-mozdzku': ['droga-rdzeniowo-mozdzkowa-przednia', 'droga-mostowo-mozdzkowa', 'droga-rdzeniowo-mozdzkowa-tylna', 'droga-klinowo-mozdzkowa', 'droga-oliwkowo-mozdzkowa', 'droga-przedsionkowo-mozdzkowa', 'droga-siatkowo-mozdzkowa'],
    'drogi-odprowadzajace-mozdzku': ['droga-mozdzkowo-czerwienna', 'droga-mozdzkowo-wzgorzowa', 'droga-mozdzkowo-siatkowa-gorna', 'droga-mozdzkowo-siatkowa-srodkowa', 'droga-mozdzkowo-przedsionkowa', 'droga-mozdzkowo-siatkowa-dolna'],
    'cialo-przypowrozkowe': ['droga-przedsionkowo-mozdzkowa'], 'peczek-haczykowaty-mozdzku': ['peczki-mozdzkowo-opuszkowe'], 'drogi-rdzeniowo-mozdzkowe': ['droga-rdzeniowo-mozdzkowa-przednia', 'droga-rdzeniowo-mozdzkowa-tylna'],
    'konary-mozdzku': ['konar-gorny-mozdzku', 'konar-srodkowy-mozdzku', 'konar-dolny-mozdzku'],
  },
  karty: {
    'konar-gorny-mozdzku': { opis: 'Droga odprowadzająca: włókna z jądra zębatego, czopowatego i kulkowatego do jądra czerwiennego, wzgórza i tworu siatkowatego. Wyjątek: tędy wchodzi droga rdzeniowo-móżdżkowa przednia.', zrodlo: 't. IV, s. 103, 222' },
    'konar-srodkowy-mozdzku': { opis: 'Zasadniczo włókna mostowo-móżdżkowe – w trzech pęczkach: górnym, dolnym i głębokim.', zrodlo: 't. IV, s. 221' },
    'konar-dolny-mozdzku': { opis: 'Wchodzą tędy drogi z rdzenia kręgowego i przedłużonego oraz z przedsionka; wychodzą pęczki móżdżkowo-opuszkowe. Droga przedsionkowo-móżdżkowa biegnie w przyśrodkowej części – ciele przypowrózkowym.', zrodlo: 't. IV, s. 220–222' },
    'droga-siatkowo-mozdzkowa': { opis: 'Biegnie przeważnie przez konar dolny, częściowo też przez środkowy i górny.', zrodlo: 't. IV, s. 221' },
    'droga-mozdzkowo-siatkowa-srodkowa': { opis: 'Istnieje prawdopodobnie.', zrodlo: 't. IV, s. 223' },
    'peczki-mozdzkowo-opuszkowe': { opis: 'Połączenia filogenetycznie stare z jądra wierzchu i kory móżdżku dawnego; większość włókien z przeciwległego jądra wierzchu okrąża konar górny jako pęczek haczykowaty.', zrodlo: 't. IV, s. 222' },
    'skrzyzowanie-konarow-gornych-mozdzku': { opis: 'Większość włókien konaru górnego przechodzi w śródmózgowiu na stronę przeciwległą.', zrodlo: 't. IV, s. 222, 248' },
  },
});
