// Ciała kolankowate – po lewej boczne (wzrok), po prawej przyśrodkowe (słuch): korzeń, ramię i promienistość każdego (t. IV, s. 267, 280–281)
import { polaczenia } from '../rdzen/klocki.js';

export default polaczenia({
  id: 's-ciala-kolankowate', tytul: 'Ciała kolankowate', la: 'corpora geniculata', temat: ['zawzgorze'],
  uklad: `
    kora-wzrokowa = kora wzrokowa | | kora-sluchowa = kora słuchowa
    | |
    | |
    | poduszka-wzgorza = poduszka wzgórza |
    | |
    cialo-kolankowate-boczne = ciało kolankowate boczne | | czesc-drobnokomorkowa-jadra-ciala-kolankowatego-przysrodkowego = część drobnokomórkowa
    | | czesc-wielkokomorkowa-jadra-ciala-kolankowatego-przysrodkowego = część wielkokomórkowa
    | |
    | |
    wzgorki-gorne = wzgórki górne | | wzgorki-dolne = wzgórki dolne
    | pasmo-wzrokowe = pasmo wzrokowe |
  `,
  ramki: { 'cialo-kolankowate-przysrodkowe': ['czesc-drobnokomorkowa-jadra-ciala-kolankowatego-przysrodkowego', 'czesc-wielkokomorkowa-jadra-ciala-kolankowatego-przysrodkowego'] },
  polaczenia: `
    pasmo-wzrokowe -> cialo-kolankowate-boczne : korzen-boczny-pasma-wzrokowego [x3 czucie 1]
    pasmo-wzrokowe -> cialo-kolankowate-przysrodkowe : korzen-przysrodkowy-pasma-wzrokowego [x1 1]
    cialo-kolankowate-boczne - wzgorki-gorne : ramie-wzgorka-gornego [x2 czucie 1]
    wzgorki-dolne -> cialo-kolankowate-przysrodkowe : ramie-wzgorka-dolnego [x3 czucie 1]
    cialo-kolankowate-boczne -> kora-wzrokowa : promienistosc-wzrokowa [x3 czucie 1]
    cialo-kolankowate-przysrodkowe -> kora-sluchowa : promienistosc-sluchowa [x3 czucie 1]
  `,
  grupy: {
    'jadro-glowne-ciala-kolankowatego-bocznego': ['cialo-kolankowate-boczne'], 'jadra-ciala-kolankowatego-bocznego': ['cialo-kolankowate-boczne'], 'jadro-ciala-kolankowatego-przysrodkowego': ['cialo-kolankowate-przysrodkowe'],
    'jadro-nadkolankowe': ['cialo-kolankowate-przysrodkowe'], 'zawzgorze': ['cialo-kolankowate-boczne', 'cialo-kolankowate-przysrodkowe'], 'wstega-boczna': ['ramie-wzgorka-dolnego'], 'jadro-wzgorka-dolnego': ['wzgorki-dolne'], 'odnogi-mozgu': ['pasmo-wzrokowe'],
  },
  karty: {
    'cialo-kolankowate-boczne': { opis: 'Podkorowy ośrodek wzroku. Jądro główne ma u człowieka sześć warstw szarych; do warstw dochodzą włókna tylko z jednej gałki ocznej: 2, 3, 5 – z tej samej, 1, 4, 6 – z przeciwnej.', zrodlo: 't. IV, s. 280–281' },
    'cialo-kolankowate-przysrodkowe': { opis: 'Podkorowy ośrodek słuchu. Na pograniczu z poduszką leży jądro nadkolankowe.', zrodlo: 't. IV, s. 280' },
    'czesc-drobnokomorkowa-jadra-ciala-kolankowatego-przysrodkowego': { opis: 'Uważana przede wszystkim za ośrodek słuchu: dochodzi tu ramię wzgórka dolnego, stąd włókna idą do kory słuchowej.', zrodlo: 't. IV, s. 280' },
    'korzen-przysrodkowy-pasma-wzrokowego': { opis: 'Dochodzi do ciała „słuchowego”, ale nie jest częścią drogi słuchowej; zawiera m.in. włókna spoideł nadwzrokowych.', zrodlo: 't. IV, s. 281' },
  },
});
