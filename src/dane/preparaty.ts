import type { Preparat } from './typy';

/*
 * Lista preparatów.
 *
 * Dane pochodzą z książki „Przewodnik do ćwiczeń z histologii. Semestr I”
 * (M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch; Śląski Uniwersytet
 * Medyczny w Katowicach, licencja CC BY 4.0). Zajęcia to „Ćwiczenia” z tej książki,
 * a wpis to jedna rycina z preparatem (Ryc. 1–34; wyjątek: Ryc. 21 i 32, oba „Rdzeń
 * kręgowy”, są jednym wpisem). Nazwy, numery zajęć i grupy
 * są przepisane z książki; opis zdjęcia to numer ryciny i numer strony książki.
 * Zdjęcia leżą w public/preparaty/<id>/ (ten katalog nie trafia do repozytorium).
 *
 * Żeby dodać kolejny preparat:
 *   1. wrzuć zdjęcia do public/preparaty/<id>/ (np. 1.jpg, 2.webp),
 *   2. dopisz poniżej jeden wpis, np.:
 *
 *   {
 *     id: 'nablonek-jednowarstwowy-szescienny',
 *     nazwa: 'Nabłonek jednowarstwowy sześcienny',
 *     aliasy: ['…'],
 *     zajecia: 1,
 *     grupa: 'Tkanka nabłonkowa',
 *     barwienie: 'HE',
 *     cechy: ['…', '…'],
 *     mylone: ['…'],
 *     obrazy: [
 *       { plik: 'nablonek-jednowarstwowy-szescienny/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 1a, s. 13', powiekszenie: '400×' },
 *     ],
 *   },
 *
 * Pola aliasy, barwienie, cechy, mylone i powiekszenie są opcjonalne. Jeśli pliku
 * obrazu brakuje, aplikacja pokazuje pusty stan.
 */

const GRUPA_NABLONKOWA = 'Tkanka nabłonkowa';
const GRUPA_LACZNA = 'Tkanka łączna właściwa';
const GRUPA_PODPOROWE = 'Tkanki łączne podporowe';
const GRUPA_KREW = 'Krew';
const GRUPA_MIESNIOWA_NERWOWA = 'Tkanka mięśniowa i nerwowa';
const GRUPA_KRWIONOSNY = 'Układ krwionośny';
const GRUPA_LIMFATYCZNY = 'Układ limfatyczny';
const GRUPA_NERWOWY_ZMYSLY = 'Układ nerwowy i narządy zmysłów';

export const PREPARATY: Preparat[] = [
  // Ćwiczenie 1 — Tkanka nabłonkowa (Ryc. 1–5)
  {
    id: 'nablonek-jednowarstwowy-szescienny',
    nazwa: 'Nabłonek jednowarstwowy sześcienny',
    zajecia: 1,
    grupa: GRUPA_NABLONKOWA,
    obrazy: [
      { plik: 'nablonek-jednowarstwowy-szescienny/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 1a, s. 13' },
      { plik: 'nablonek-jednowarstwowy-szescienny/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 1b, s. 14' },
      { plik: 'nablonek-jednowarstwowy-szescienny/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 1c, s. 15' },
    ],
  },
  {
    id: 'nablonek-jednowarstwowy-walcowaty',
    nazwa: 'Nabłonek jednowarstwowy walcowaty',
    zajecia: 1,
    grupa: GRUPA_NABLONKOWA,
    obrazy: [
      { plik: 'nablonek-jednowarstwowy-walcowaty/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 2a, s. 17' },
      { plik: 'nablonek-jednowarstwowy-walcowaty/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 2b, s. 18' },
      { plik: 'nablonek-jednowarstwowy-walcowaty/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 2c, s. 19' },
    ],
  },
  {
    id: 'nablonek-wielorzedowy',
    nazwa: 'Nabłonek wielorzędowy',
    zajecia: 1,
    grupa: GRUPA_NABLONKOWA,
    obrazy: [
      { plik: 'nablonek-wielorzedowy/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 3a, s. 21' },
      { plik: 'nablonek-wielorzedowy/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 3b, s. 22' },
      { plik: 'nablonek-wielorzedowy/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 3c, s. 23' },
    ],
  },
  {
    id: 'nablonek-wielowarstwowy-szescienny',
    // Podpis ryciny: „Nabłonek wielowarstwowy sześcienny (nabłonek przejściowy)”;
    // w liście preparatów ćwiczenia i w opisach na zdjęciach: „Nabłonek przejściowy”.
    nazwa: 'Nabłonek wielowarstwowy sześcienny (nabłonek przejściowy)',
    aliasy: ['Nabłonek wielowarstwowy sześcienny', 'Nabłonek przejściowy'],
    zajecia: 1,
    grupa: GRUPA_NABLONKOWA,
    obrazy: [
      { plik: 'nablonek-wielowarstwowy-szescienny/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 4a, s. 25' },
      { plik: 'nablonek-wielowarstwowy-szescienny/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 4b, s. 26' },
      { plik: 'nablonek-wielowarstwowy-szescienny/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 4c, s. 27' },
    ],
  },
  {
    id: 'nablonek-wielowarstwowy-plaski',
    nazwa: 'Nabłonek wielowarstwowy płaski',
    zajecia: 1,
    grupa: GRUPA_NABLONKOWA,
    obrazy: [
      { plik: 'nablonek-wielowarstwowy-plaski/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 5a, s. 29' },
      { plik: 'nablonek-wielowarstwowy-plaski/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 5b, s. 30' },
      { plik: 'nablonek-wielowarstwowy-plaski/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 5c, s. 31' },
    ],
  },
  // Ćwiczenie 2 — Tkanka łączna właściwa (Ryc. 6–8)
  {
    id: 'tkanka-embrionalna-dojrzala',
    nazwa: 'Tkanka embrionalna dojrzała',
    zajecia: 2,
    grupa: GRUPA_LACZNA,
    obrazy: [
      { plik: 'tkanka-embrionalna-dojrzala/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 6a, s. 39' },
      { plik: 'tkanka-embrionalna-dojrzala/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 6b, s. 40' },
    ],
  },
  {
    id: 'tkanka-tluszczowa-zolta',
    nazwa: 'Tkanka tłuszczowa żółta',
    zajecia: 2,
    grupa: GRUPA_LACZNA,
    obrazy: [
      { plik: 'tkanka-tluszczowa-zolta/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 7a, s. 42' },
      { plik: 'tkanka-tluszczowa-zolta/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 7b, s. 43' },
    ],
  },
  {
    id: 'tkanka-tluszczowa-brunatna',
    nazwa: 'Tkanka tłuszczowa brunatna',
    zajecia: 2,
    grupa: GRUPA_LACZNA,
    obrazy: [
      { plik: 'tkanka-tluszczowa-brunatna/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 8a, s. 45' },
      { plik: 'tkanka-tluszczowa-brunatna/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 8b, s. 46' },
    ],
  },
  // Ćwiczenie 3 — Tkanki łączne podporowe (Ryc. 9–12)
  {
    id: 'tkanka-chrzestna-szklista',
    nazwa: 'Tkanka chrzęstna szklista',
    zajecia: 3,
    grupa: GRUPA_PODPOROWE,
    obrazy: [
      { plik: 'tkanka-chrzestna-szklista/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 9a, s. 55' },
      { plik: 'tkanka-chrzestna-szklista/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 9b, s. 56' },
    ],
  },
  {
    id: 'tkanka-kostna-szlif-podluzny',
    nazwa: 'Tkanka kostna – szlif podłużny',
    aliasy: ['Tkanka kostna'], // podpisy rycin 10a i 10b: „Tkanka kostna.”
    zajecia: 3,
    grupa: GRUPA_PODPOROWE,
    obrazy: [
      { plik: 'tkanka-kostna-szlif-podluzny/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 10a, s. 58' },
      { plik: 'tkanka-kostna-szlif-podluzny/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 10b, s. 59' },
    ],
  },
  {
    id: 'kostnienie-na-podlozu-lacznotkankowym',
    nazwa: 'Kostnienie na podłożu łącznotkankowym',
    zajecia: 3,
    grupa: GRUPA_PODPOROWE,
    obrazy: [
      { plik: 'kostnienie-na-podlozu-lacznotkankowym/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 11a, s. 61' },
      { plik: 'kostnienie-na-podlozu-lacznotkankowym/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 11b, s. 62' },
      { plik: 'kostnienie-na-podlozu-lacznotkankowym/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 11c, s. 63' },
    ],
  },
  {
    id: 'kostnienie-na-podlozu-chrzestnym',
    nazwa: 'Kostnienie na podłożu chrzęstnym',
    zajecia: 3,
    grupa: GRUPA_PODPOROWE,
    obrazy: [
      { plik: 'kostnienie-na-podlozu-chrzestnym/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 12a, s. 65' },
      { plik: 'kostnienie-na-podlozu-chrzestnym/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 12b, s. 66' },
      { plik: 'kostnienie-na-podlozu-chrzestnym/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 12c, s. 67' },
    ],
  },
  // Ćwiczenie 4 — Krew (Ryc. 13–14)
  {
    id: 'krew-zaby',
    nazwa: 'Krew żaby',
    zajecia: 4,
    grupa: GRUPA_KREW,
    obrazy: [
      { plik: 'krew-zaby/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 13a, s. 73' },
      { plik: 'krew-zaby/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 13b, s. 74' },
      { plik: 'krew-zaby/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 13c, s. 75' },
    ],
  },
  {
    id: 'krew-czlowieka',
    nazwa: 'Krew człowieka',
    zajecia: 4,
    grupa: GRUPA_KREW,
    obrazy: [
      { plik: 'krew-czlowieka/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 14a, s. 77' },
      { plik: 'krew-czlowieka/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 14b, s. 78' },
      { plik: 'krew-czlowieka/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 14c, s. 79' },
    ],
  },
  // Ćwiczenie 5 — Tkanka mięśniowa i nerwowa (Ryc. 15–22)
  {
    id: 'tkanka-miesniowa-gladka',
    nazwa: 'Tkanka mięśniowa gładka',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'tkanka-miesniowa-gladka/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 15a, s. 91' },
      { plik: 'tkanka-miesniowa-gladka/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 15b, s. 92' },
      { plik: 'tkanka-miesniowa-gladka/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 15c, s. 93' },
    ],
  },
  {
    id: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa',
    nazwa: 'Tkanka mięśniowa poprzecznie prążkowana szkieletowa',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 16a, s. 95' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 16b, s. 96' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 16b, s. 96' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/4.jpg', zrodlo: 'zabrze', opis: 'Ryc. 16c, s. 97' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-szkieletowa/5.jpg', zrodlo: 'zabrze', opis: 'Ryc. 16c, s. 97' },
    ],
  },
  {
    id: 'tkanka-miesniowa-poprzecznie-prazkowana-serca',
    nazwa: 'Tkanka mięśniowa poprzecznie prążkowana serca',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-serca/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 17a, s. 99' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-serca/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 17b, s. 100' },
      { plik: 'tkanka-miesniowa-poprzecznie-prazkowana-serca/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 17c, s. 101' },
    ],
  },
  {
    id: 'wrzeciono-miesniowe',
    nazwa: 'Wrzeciono mięśniowe',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'wrzeciono-miesniowe/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 18a, s. 103' },
      { plik: 'wrzeciono-miesniowe/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 18b, s. 104' },
      { plik: 'wrzeciono-miesniowe/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 18c, s. 105' },
    ],
  },
  {
    id: 'uklad-bodzco-przewodzacy-serca',
    nazwa: 'Układ bodźco-przewodzący serca',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'uklad-bodzco-przewodzacy-serca/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 19a, s. 107' },
      { plik: 'uklad-bodzco-przewodzacy-serca/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 19b, s. 108' },
      { plik: 'uklad-bodzco-przewodzacy-serca/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 19c, s. 109' },
    ],
  },
  {
    id: 'pien-nerwowy',
    nazwa: 'Pień nerwowy',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'pien-nerwowy/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 20a, s. 111' },
      { plik: 'pien-nerwowy/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 20b, s. 112' },
      { plik: 'pien-nerwowy/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 20c, s. 113' },
    ],
  },
  {
    id: 'rdzen-kregowy',
    nazwa: 'Rdzeń kręgowy',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'rdzen-kregowy/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 21a, s. 115' },
      { plik: 'rdzen-kregowy/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 21b, s. 116' },
      { plik: 'rdzen-kregowy/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 21c, s. 117' },
      // Ten sam preparat wraca w Ćwiczeniu 8 jako Ryc. 32 „Rdzeń kręgowy” — książka
      // nie odróżnia ich nazwą, więc to jeden wpis (zajęcia 5, pierwsze wystąpienie).
      { plik: 'rdzen-kregowy/4.jpg', zrodlo: 'zabrze', opis: 'Ryc. 32a, s. 177' },
      { plik: 'rdzen-kregowy/5.jpg', zrodlo: 'zabrze', opis: 'Ryc. 32b, s. 178' },
      { plik: 'rdzen-kregowy/6.jpg', zrodlo: 'zabrze', opis: 'Ryc. 32c, s. 179' },
    ],
  },
  {
    id: 'cialko-blaszkowate-vatera-pacciniego',
    nazwa: 'Ciałko blaszkowate Vatera-Pacciniego',
    zajecia: 5,
    grupa: GRUPA_MIESNIOWA_NERWOWA,
    obrazy: [
      { plik: 'cialko-blaszkowate-vatera-pacciniego/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 22a, s. 119' },
      { plik: 'cialko-blaszkowate-vatera-pacciniego/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 22b, s. 120' },
      { plik: 'cialko-blaszkowate-vatera-pacciniego/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 22c, s. 121' },
    ],
  },
  // Ćwiczenie 6 — Układ krwionośny (Ryc. 23–24)
  {
    id: 'aorta-wlokna-sprezyste',
    nazwa: 'Aorta – włókna sprężyste',
    zajecia: 6,
    grupa: GRUPA_KRWIONOSNY,
    obrazy: [
      { plik: 'aorta-wlokna-sprezyste/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 23a, s. 128' },
      { plik: 'aorta-wlokna-sprezyste/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 23b, s. 129' },
      { plik: 'aorta-wlokna-sprezyste/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 23c, s. 130' },
    ],
  },
  {
    id: 'zyla-i-tetnica',
    nazwa: 'Żyła i tętnica',
    zajecia: 6,
    grupa: GRUPA_KRWIONOSNY,
    obrazy: [
      { plik: 'zyla-i-tetnica/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 24a, s. 132' },
      { plik: 'zyla-i-tetnica/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 24b, s. 133' },
      { plik: 'zyla-i-tetnica/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 24c, s. 134' },
      { plik: 'zyla-i-tetnica/4.jpg', zrodlo: 'zabrze', opis: 'Ryc. 24c, s. 134' },
    ],
  },
  // Ćwiczenie 7 — Układ limfatyczny (Ryc. 25–29)
  {
    id: 'grasica',
    nazwa: 'Grasica',
    zajecia: 7,
    grupa: GRUPA_LIMFATYCZNY,
    obrazy: [
      { plik: 'grasica/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 25a, s. 142' },
      { plik: 'grasica/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 25b, s. 143' },
      { plik: 'grasica/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 25c, s. 144' },
    ],
  },
  {
    id: 'grasica-inwolucyjna',
    nazwa: 'Grasica inwolucyjna',
    zajecia: 7,
    grupa: GRUPA_LIMFATYCZNY,
    obrazy: [
      { plik: 'grasica-inwolucyjna/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 26a, s. 146' },
      { plik: 'grasica-inwolucyjna/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 26b, s. 147' },
      { plik: 'grasica-inwolucyjna/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 26c, s. 148' },
    ],
  },
  {
    id: 'wezel-chlonny',
    nazwa: 'Węzeł chłonny',
    zajecia: 7,
    grupa: GRUPA_LIMFATYCZNY,
    obrazy: [
      { plik: 'wezel-chlonny/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 27a, s. 150' },
      { plik: 'wezel-chlonny/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 27b, s. 151' },
      { plik: 'wezel-chlonny/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 27c, s. 152' },
    ],
  },
  {
    id: 'sledziona',
    nazwa: 'Śledziona',
    zajecia: 7,
    grupa: GRUPA_LIMFATYCZNY,
    obrazy: [
      { plik: 'sledziona/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 28a, s. 154' },
      { plik: 'sledziona/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 28b, s. 155' },
    ],
  },
  {
    id: 'migdalek',
    nazwa: 'Migdałek',
    zajecia: 7,
    grupa: GRUPA_LIMFATYCZNY,
    obrazy: [
      { plik: 'migdalek/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 29a, s. 157' },
      { plik: 'migdalek/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 29b, s. 158' },
      { plik: 'migdalek/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 29c, s. 159' },
    ],
  },
  // Ćwiczenie 8 — Układ nerwowy i narządy zmysłów (Ryc. 30–34; Ryc. 32 jest we wpisie rdzen-kregowy)
  {
    id: 'kora-mozgu',
    nazwa: 'Kora mózgu',
    zajecia: 8,
    grupa: GRUPA_NERWOWY_ZMYSLY,
    obrazy: [
      { plik: 'kora-mozgu/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 30a, s. 169' },
      { plik: 'kora-mozgu/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 30b, s. 170' },
      { plik: 'kora-mozgu/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 30c, s. 171' },
      { plik: 'kora-mozgu/4.jpg', zrodlo: 'zabrze', opis: 'Ryc. 30c, s. 171' },
    ],
  },
  {
    id: 'kora-mozdzku',
    nazwa: 'Kora móżdżku',
    zajecia: 8,
    grupa: GRUPA_NERWOWY_ZMYSLY,
    obrazy: [
      { plik: 'kora-mozdzku/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 31a, s. 173' },
      { plik: 'kora-mozdzku/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 31b, s. 174' },
      { plik: 'kora-mozdzku/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 31c, s. 175' },
    ],
  },
  {
    id: 'oko',
    nazwa: 'Oko',
    zajecia: 8,
    grupa: GRUPA_NERWOWY_ZMYSLY,
    obrazy: [
      { plik: 'oko/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 33a, s. 181' },
      { plik: 'oko/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 33b, s. 182' },
      { plik: 'oko/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 33c, s. 183' },
    ],
  },
  {
    id: 'powieka',
    nazwa: 'Powieka',
    zajecia: 8,
    grupa: GRUPA_NERWOWY_ZMYSLY,
    obrazy: [
      { plik: 'powieka/1.jpg', zrodlo: 'zabrze', opis: 'Ryc. 34a, s. 185' },
      { plik: 'powieka/2.jpg', zrodlo: 'zabrze', opis: 'Ryc. 34b, s. 186' },
      { plik: 'powieka/3.jpg', zrodlo: 'zabrze', opis: 'Ryc. 34c, s. 187' },
    ],
  },
];
