import type { Obraz, Preparat, Zrodlo } from './typy';

/*
 * Lista preparatów.
 *
 * Żeby dodać prawdziwy preparat:
 *   1. wrzuć zdjęcia do public/preparaty/<id>/ (np. 1.webp, 2.jpg),
 *   2. dopisz poniżej jeden wpis, np.:
 *
 *   {
 *     id: 'nablonek-jednowarstwowy-plaski',
 *     nazwa: 'Nabłonek jednowarstwowy płaski',
 *     aliasy: ['śródbłonek'],
 *     zajecia: 1,
 *     grupa: 'Tkanka nabłonkowa',
 *     barwienie: 'HE',
 *     cechy: ['…', '…'],
 *     mylone: ['nablonek-jednowarstwowy-szescienny'],
 *     obrazy: [
 *       { plik: 'nablonek-jednowarstwowy-plaski/1.webp', zrodlo: 'junqueira', opis: 'ryc. 4-2', powiekszenie: '400×' },
 *     ],
 *   },
 *
 * Wpisy z `demo: true` to dane przykładowe bez zdjęć — usuń je, gdy pojawią się
 * prawdziwe preparaty. Jeśli pliku obrazu brakuje, aplikacja pokazuje pusty stan.
 */

const GRUPA_NABLONKI = 'Tkanka nabłonkowa';
const GRUPA_LACZNA = 'Tkanka łączna właściwa';
const GRUPA_PODPOROWA = 'Tkanka chrzęstna i tłuszczowa';
const GRUPA_MIESNIOWA = 'Tkanka mięśniowa';
const GRUPA_NERWOWA = 'Tkanka nerwowa';

const ZRODLA_DEMO: Zrodlo[] = ['zabrze', 'junqueira', 'zeszyt'];

/**
 * Wpisy obrazów dla danych demonstracyjnych. Te pliki celowo nie istnieją —
 * aplikacja pokazuje w ich miejscu pusty stan „Miejsce na zdjęcie preparatu”.
 */
function demoObrazy(id: string, ile: number): Obraz[] {
  return Array.from({ length: ile }, (_, i) => ({
    plik: `${id}/${i + 1}.webp`,
    zrodlo: ZRODLA_DEMO[i % ZRODLA_DEMO.length],
    opis: 'wpis przykładowy',
  }));
}

const PRZYKLADOWE_CECHY = [
  'Przykładowa cecha rozpoznawcza 1',
  'Przykładowa cecha rozpoznawcza 2',
  'Przykładowa cecha rozpoznawcza 3',
];

export const PREPARATY: Preparat[] = [
  // Zajęcia 1 — Nabłonki (demo)
  {
    id: 'nablonek-jednowarstwowy-plaski',
    nazwa: 'Nabłonek jednowarstwowy płaski',
    aliasy: ['nabłonek płaski jednowarstwowy'],
    zajecia: 1,
    grupa: GRUPA_NABLONKI,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['nablonek-jednowarstwowy-szescienny'],
    obrazy: demoObrazy('nablonek-jednowarstwowy-plaski', 3),
    demo: true,
  },
  {
    id: 'nablonek-jednowarstwowy-szescienny',
    nazwa: 'Nabłonek jednowarstwowy sześcienny',
    aliasy: ['nabłonek sześcienny jednowarstwowy'],
    zajecia: 1,
    grupa: GRUPA_NABLONKI,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY.slice(0, 2),
    mylone: ['nablonek-jednowarstwowy-walcowaty', 'nablonek-jednowarstwowy-plaski'],
    obrazy: demoObrazy('nablonek-jednowarstwowy-szescienny', 2),
    demo: true,
  },
  {
    id: 'nablonek-jednowarstwowy-walcowaty',
    nazwa: 'Nabłonek jednowarstwowy walcowaty',
    aliasy: ['nabłonek jednowarstwowy cylindryczny'],
    zajecia: 1,
    grupa: GRUPA_NABLONKI,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['nablonek-jednowarstwowy-szescienny'],
    obrazy: demoObrazy('nablonek-jednowarstwowy-walcowaty', 3),
    demo: true,
  },
  {
    id: 'nablonek-wielowarstwowy-plaski',
    nazwa: 'Nabłonek wielowarstwowy płaski nierogowaciejący',
    aliasy: ['nabłonek wielowarstwowy płaski'],
    zajecia: 1,
    grupa: GRUPA_NABLONKI,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['nablonek-jednowarstwowy-plaski'],
    obrazy: demoObrazy('nablonek-wielowarstwowy-plaski', 2),
    demo: true,
  },

  // Zajęcia 2 — Tkanka łączna (demo)
  {
    id: 'tkanka-laczna-wiotka',
    nazwa: 'Tkanka łączna wiotka',
    aliasy: ['tkanka łączna luźna'],
    zajecia: 2,
    grupa: GRUPA_LACZNA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['tkanka-laczna-zbita-regularna'],
    obrazy: demoObrazy('tkanka-laczna-wiotka', 3),
    demo: true,
  },
  {
    id: 'tkanka-laczna-zbita-regularna',
    nazwa: 'Tkanka łączna zbita regularna',
    aliasy: ['tkanka łączna zbita o układzie regularnym'],
    zajecia: 2,
    grupa: GRUPA_LACZNA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY.slice(0, 2),
    mylone: ['miesien-gladki', 'tkanka-laczna-wiotka'],
    obrazy: demoObrazy('tkanka-laczna-zbita-regularna', 2),
    demo: true,
  },
  {
    id: 'tkanka-tluszczowa-zolta',
    nazwa: 'Tkanka tłuszczowa żółta',
    aliasy: ['tkanka tłuszczowa biała', 'tkanka tłuszczowa jednopęcherzykowa'],
    zajecia: 2,
    grupa: GRUPA_PODPOROWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    obrazy: demoObrazy('tkanka-tluszczowa-zolta', 2),
    demo: true,
  },
  {
    id: 'chrzastka-szklista',
    nazwa: 'Chrząstka szklista',
    zajecia: 2,
    grupa: GRUPA_PODPOROWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['tkanka-tluszczowa-zolta'],
    obrazy: demoObrazy('chrzastka-szklista', 1),
    demo: true,
  },

  // Zajęcia 3 — Tkanka mięśniowa i nerwowa (demo)
  {
    id: 'miesien-szkieletowy',
    nazwa: 'Mięsień szkieletowy',
    aliasy: ['tkanka mięśniowa poprzecznie prążkowana szkieletowa', 'mięsień poprzecznie prążkowany'],
    zajecia: 3,
    grupa: GRUPA_MIESNIOWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['miesien-sercowy'],
    obrazy: demoObrazy('miesien-szkieletowy', 3),
    demo: true,
  },
  {
    id: 'miesien-gladki',
    nazwa: 'Mięsień gładki',
    aliasy: ['tkanka mięśniowa gładka'],
    zajecia: 3,
    grupa: GRUPA_MIESNIOWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY.slice(0, 2),
    mylone: ['tkanka-laczna-zbita-regularna', 'nerw-obwodowy'],
    obrazy: demoObrazy('miesien-gladki', 2),
    demo: true,
  },
  {
    id: 'miesien-sercowy',
    nazwa: 'Mięsień sercowy',
    aliasy: ['tkanka mięśniowa poprzecznie prążkowana serca'],
    zajecia: 3,
    grupa: GRUPA_MIESNIOWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['miesien-szkieletowy'],
    obrazy: demoObrazy('miesien-sercowy', 2),
    demo: true,
  },
  {
    id: 'nerw-obwodowy',
    nazwa: 'Nerw obwodowy',
    aliasy: ['nerw'],
    zajecia: 3,
    grupa: GRUPA_NERWOWA,
    barwienie: 'HE',
    cechy: PRZYKLADOWE_CECHY,
    mylone: ['miesien-gladki'],
    obrazy: demoObrazy('nerw-obwodowy', 3),
    demo: true,
  },
];
