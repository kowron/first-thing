02:25 start, kopia gra_b4 zrobiona
02:34 trzy moduły w pierwszej wersji napisane, skrypt wpinający działa; próbna budowa
02:38 wszystkie trzy miejsca stoją i dają się oglądać (budowa cache/pt/b4); poprawiam jasność, kładki i rozstaw przewężeń
02:41 boty przechodzą wszystkie trzy w obie strony; usuwam miejsca, w których się klinują (kładki, zakręty wypustki)
02:44 podpisy, domy kart i kolejność liczenia działają na kopii; sprawdzam wejścia i dopracowuję wygląd
02:48 wejścia i wyjścia działają; poprawiony także stary błąd: ściany zęba znikały przy wchodzeniu daleko od początku
02:51 wygląd dopracowany (linie przyrostowe, struga i fala kwasu, wypustka), sprawdzian zderzeń w toku
02:56 próba na świeżej kopii gra/ przeszła (wpięcie, trasa, domy, tematy, budowa); przebudowuję przebieg wypustki, bo bot wchodził pod nią w ślepe kąty
02:57 kanalik: bot środkiem drogi 103 s tam i 162 s pod prąd bez utknięcia; ostatnia próba na świeżej kopii
02:59 pliki leżą w gra/ (nikt ich jeszcze nie importuje), wpięcie jednym poleceniem

# GRA-BUDOWA-4 – trzy miejsca do grania (stan na 03:03)
Wąwozy szkliwa, kanalik zębinowy, chory dolny przełyk: zbudowane, przechodzone w obie strony, z podpisami i wejściami. Budowa do obejrzenia: `cache/pt/b4k/calosc2.html` (próba 10 + grupy 4, 5 i 6 po pełnym liczeniu). Arkusze: `gra_b4/podglad/pt/ost_tab.jpg`, `ost_tel.jpg`, spacer `gra_b4/podglad/sp/*.jpg`, wejścia `gra_b4/podglad/prz/we.jpg`.

## Wpięcie
`python3 gra/narzedzia/b4_wpnij.py gra` (najpierw sprawdza wszystko, potem zapisuje; drugi raz nic nie robi; `--bez=przelyk-barretta` odłącza miejsce), potem trasa_licz2.mjs → n1_domy.py → tematy_licz.mjs --2 → budowa. Sprawdzone razem z b5_wpnij i b6_wpnij (kolejność 5, 4, 6, dwa razy).
Skrypt zmienia: mikro.js, wnetrze-zeba.js (dwa wejścia: s 162 i 188), przelyk.js (wejście u 0,905), gra.js (skok z mapy), nauka.js, panel/dane.js, n1_domy.py, podpisy.json, struktury_kart.json.
Dwie zmiany poza samym wpięciem:
- nauka.js: w miejscach z `graj: true` nie działa przyspieszanie na odcinkach bez kuleczek (maskotka biegła tam 10,7 zamiast 3,1 i przelatywała nad przeszkodami). To samo robi `bezPradu` u grup 5 i 6 – można kiedyś ujednolicić.
- wnetrze-zeba.js: przy wchodzeniu daleko od początku ściany zęba znikały (stary błąd, dotyczył też zawiązka); przycisk powrotu ma pełną nazwę „Wróć do wnętrza zęba”.

## Miejsca
| miejsce | droga | granie | karty |
|---|---|---|---|
| pryzmaty-szkliwa | 428 | wały z pryzmatów, stopnie po 1,3 wysokości, dwie szczeliny do przeciśnięcia, zejście i wyjście w poprzek pryzmatów | k-zab-slupki (s 163), k-zab-szkliwo (s 401) |
| kanalik-zebiny | 328 | płyn co 9 s niesie do przodu, potem cofa (4 zatoczki, gdzie słabnie); wypustka 9 razy przecina drogę; przewężenia i progi | k-zab-wypustki (s 173), k-zab-czucie (s 303) |
| przelyk-barretta | 341 | fala kwasu co 11,5 s spycha w tył; ratują suche fałdy albo skok; 7 nadżerek do przeskoczenia, stopnie, niewydolny zwieracz | k-przelyk-refluks (s 170) |

## Co mówi książka, a czego nie
- **Komórek kubkowych w przełyku Barretta NIE MA.** Junqueira (s. 325) pisze tylko o „zmianach metaplastycznych nabłonka wielowarstwowego płaskiego” i nie podaje, jaki nabłonek powstaje. Pokazany jest inny, drobnokomórkowy nabłonek z podpisem bez tego szczegółu. Walcowaty z dołkami jest dopiero za zwieraczem (s. 327, 348).
- **Kanalik prowadzi od środka zębiny ku miazdze, a nie od miazgi.** Włókna nerwowe wnikają do kanalików tylko w pobliżu komory (s. 321), więc żeby nerw był na końcu, wchodzi się od strony zębiny.
- Pryzmaty biegną wszędzie w jednym kierunku (s. 321: równolegle); „splecione” z polecenia znaczy zazębione, nie skrzyżowane. Prawdziwa skala: 1 wysokość maskotki = 1,5 µm.
- Uproszczenia: kanalik i przełyk mocno skrócone; w szkliwie droga jest szersza niż prawdziwa substancja międzypryzmatyczna; kierunek ruchu płynu nie jest przypisany do zimna ani ciepła, bo książka tego nie mówi.

## Sprawdzone (jeden przebieg)
- Bot idący środkiem drogi, tam/z powrotem: szkliwo 142/135 s, kanalik 102/166 s (z powrotem pod prąd), przełyk 138/76 s, bez utknięcia. Bot błądzący na boki klinuje się w kanaliku pod schodzącą wypustką; trzeba wtedy cofnąć się 2–3 kroki.
- Zderzenia (7–13 tys. prób): szkliwo 0 przeniknięć, kanalik najwyżej 6 (przy wypustce), przełyk 0. „Blokady” w przełyku to fala spychająca maskotkę; droga jest tam wolna.
- Budżet: telefon do 71 tys. trójkątów i 22 rysowań, tablet do 97 tys.; prawdziwy telefon niesprawdzony.
- Wejścia i wyjścia z obu końców (kanalik: z dalszego), skok z mapy do kuleczek.

## Do obejrzenia przez człowieka
- Czas samego grania: bot 2–2,5 min w jedną stronę; ile zajmie człowiekowi, nie wiadomo (cel 5–7 min może być za wysoki dla przełyku).
- Czy cofanie płynu i fala kwasu nie męczą (siły: kanalik +5,4/−3,3, przełyk −6,6 wysokości na sekundę).

03:03 BUDOWA-4 GOTOWA
