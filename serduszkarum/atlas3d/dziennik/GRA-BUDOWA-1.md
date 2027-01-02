# GRA-BUDOWA-1 – cztery nowe miejsca świata (22:30–23:30 UTC)

**Stan:** las brodawek języka, zawiązek zęba, żyła środkowa z żyłami wątrobowymi, siateczka gładka hepatocytu – wszystkie zbudowane, przechodzone w obie strony, z podpisami i przejściami. Nic nie zostało zamknięte.
Budowa do obejrzenia: `cache/pt/b1/calosc2.html` (gra z 23:15 UTC + te cztery miejsca, karty jeszcze stare). Zrzuty: `gra_b1/podglad/pt/` (`por.jpg` = nowe obok najlepszych istniejących, `kon.jpg`, `we7.jpg`, `sg2.jpg`).

## Pliki (nowe, leżą już w gra/swiat/, nikt ich jeszcze nie importuje)
`las-brodawek.js`, `zawiazek-zeba.js`, `zyly-watrobowe.js`, `siateczka-gladka.js`, `nowe-1-klocki.js` (wspólne bryły, materiał, snopy światła), `nowe-1.js` (rejestr dwóch mikroświatów).

## WPIĘCIE – jedno polecenie
`python3 gra_b1/narzedzia/b1_wepnij.py gra` (sprawdzone na kopii gra/ z 23:23 UTC; każda zmiana musi pasować dokładnie raz, inaczej skrypt mówi która i nic nie zapisuje; drugi raz nic nie robi). Jeśli WPIĘCIE-NAUKI zmieni te same linijki, wystarczą opisy niżej:
1. `gra.js`, doMikro: do mapy mikroświatów w mikroświatach dopisane `'wnetrze-zeba': 'zawiazek-zeba'` (skok z mapy do kuleczki).
2. `swiat/mikro.js`: `...nowe1` z `./nowe-1.js`.
3. `swiat/gora.js`, wejscia: `{ id: 'las', cel: 'las-brodawek', przycisk: 'Zejdź między brodawki' }` na grzbiecie języka, 17 mm przed brodawkami okolonymi.
4. `swiat/wnetrze-zeba.js`: `{ id: 'zawiazek', s: 139, th: .75, cel: 'zawiazek-zeba', przycisk: 'Zobacz ten ząb w zawiązku' }`; materiał ściany dostaje `dziury: true`, świat zwraca `mat: MT` (inaczej nie da się otworzyć ściany).
5. `swiat/watroba.js`: światy `zyly` i `siateczka`; przejścia `zyly`, `zrazik3`, `wrotna3`, `siateczka`, `hepatocyt2`, `siateczka2`, `hepatocyt3`; wejścia: w zraziku „Popłyń dalej żyłą środkową”, w hepatocycie „Wejdź do rurki siateczki gładkiej” (s 27) i „Wejdź do rurki od strony kanalika” (s 50,5).
6. `panel/rozdzial16.js`: do „placik” odcinki `zyla-srodkowa`, `zyla-zbiorcza`, `zyla-watrobowa`; do „hepatocyt-kr” odcinek `siateczka-gladka`.
7. `podpisy.js`: świat z `ru.przejrzysta` (siateczka gładka) – podpis widać przez błonę, zasięg 30.
8. `tresc/podpisy.json`: 39 nowych struktur (strony z Junqueiry) i miejsca, z `gra_b1/podpisy_B1.json` (skrypt dopisuje sam). Po puszczeniu podpisy_licz.mjs dopisać je jeszcze raz: `node gra_b1/narzedzia/b1_podpisy.js wstaw gra/tresc/podpisy.json`.
Potem: `trasa_licz2.mjs`, `tematy_licz.mjs --2`, budowa. Sieć rurek (świat `siateczka`) liczyć tak jak `zrazik`: miejsce ma `s` i `x`, nie sam `s`.

## Spokojne miejsca na kuleczki (pole `spokojne` / `SPOKOJ` w modułach)
| świat | miejsce | s, x | tematy z projektu |
|---|---|---|---|
| las-brodawek | polana między kępami nitkowatych | Q.polana − 1,5; 1 | Cztery brodawki |
| | pod kapeluszem brodawki grzybowatej | Q.grzyb + 21; 0 | Kto ma kubki, a kto nie |
| | sucha zatoczka w rowku (prąd tam nie znosi) | ZATOCZKA; −2 | Gruczoły von Ebnera |
| | kieszeń między pęczkami mięśni | Q.miesnie + 15; 1 | Rdzeń mięśniowy, Naloty na języku |
| zawiazek-zeba | wśród komórek narządu szkliwotwórczego | Q.narzad + 33; 0 | Zawiązki |
| | nisza przy szczytach ameloblastów | Q.szczelina + 7; 1 | Ameloblast |
| | próg gotowego szkliwa | Q.prog + 4; 2 | Szkliwo w liczbach, Odontoblast i prezębina |
| | brodawka zęba, przy naczyniu | Q.brodawka + 16; 1 | Kto od kogo pochodzi |
| zyly | zatoczka między ujściami zatok | 60; 1 | Żyła środkowa, Strefa III |
| | ostroga dwóch żył | 221; 5 | Trzy sposoby patrzenia |
| | kopuła na końcu | 402; 0 | Regeneracja, Stłuszczenie i rak |
| siateczka | rozdroże trzech rurek | 44; −58 | Enzymy siateczki gładkiej |
| | hala sprzęgania, przy ścianie | 91; −5 | Bilirubina przed i po, Żółtaczka |
| | wylot z widokiem na kanalik | 177; −1 | Droga bilirubiny dalej, Sąsiedzi za błoną |
W modułach stoją na razie STARE identyfikatory kart (żeby było co wyświetlić) – podmienić na nowe z tresc2.

## Sprawdzone
- Bot (sama gałka i skok) przeszedł każde miejsce tam i z powrotem bez utknięcia: 61 s, 58 s / 85 s pod prąd, 96 s, 68 s. Wszystkie wejścia i wyjścia działają w obie strony także w grze po PRZEJŚCIACH.
- Zderzenia (pt_zderzenia.js): żyły 0 błędów, zawiązek 0 na drodze (7 w ciasnej szparze nad progiem s ok. 283), las do końca rowka 8 przeniknięć i 3 blokady na 15,8 tys. prób, siateczka poza halą 0. W mięśniach języka sprawdzian pokazuje 80–100 „przeniknięć” na 4,5 tys. prób; położenia wskazują, że stawia maskotkę już wewnątrz pęczka i ona stamtąd wychodzi, ale nie potwierdziłem tego osobno. W hali siateczki kilka na wysokości ponad 8 maskotek, gdzie nie da się dojść.
- Płynność: telefon 30–146 tys. trójkątów, 10–40 rysowań, 1–3,5 ms procesora na klatkę (dwunastnica w tym samym pomiarze: 330 tys. / 80). Na prawdziwym telefonie niesprawdzone.
- Podpisy sprawdzone z tekstem s. 318–324 i 360–367.

## Do obejrzenia przez człowieka
- Rzadziej pokazują się podpisy: jądro hepatocytu, siateczka szorstka, obwódki zamykające, ujście do żyły głównej dolnej (daleko od drogi).
- „Popłyń z prądem krwi” niesie do s ok. 390; w kopule prąd zanika.
- Las: w jednym ciasnym przejściu kamera podchodzi blisko maskotki (ok. 1,5 s).
