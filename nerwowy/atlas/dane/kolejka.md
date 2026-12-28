# Kolejka budowy scen atlasu

Plik generowany: `python3 narzedzia/kolejka.py` (z katalogu atlasu). Nie poprawiać ręcznie. Pełne dane: `kolejka.json`; niezgodności do rewizji: `kolejka_uwagi.md`.

**537 pozycji: 60 okolic 3D i 477 schematów.** Gotowe jako wzór: 3; okolice w postaci podstawowej: 21; do zrobienia od początku: 513.

## Rachunek

| plik | okolice 3D | schematy | razem |
|---|---|---|---|
| sceny_obwodowy.json | 21 | 96 | 117 |
| sceny_pien.json | 5 | 52 | 57 |
| sceny_kresomozgowie.json | 9 | 67 | 76 |
| sceny_miedzymozgowie.json | 4 | 43 | 47 |
| sceny_drogi-opony.json | 7 | 68 | 75 |
| sceny_rdzen.json | 2 | 28 | 30 |
| sceny_mozdzek.json | 3 | 24 | 27 |
| sceny_oko.json | 3 | 46 | 49 |
| sceny_ucho.json | 4 | 43 | 47 |
| sceny_smak-wech.json | 3 | 12 | 15 |
| sceny_skora.json | 1 | 18 | 19 |
| **suma wpisów w plikach** | 62 | 497 | 559 |
| powtórki (ta sama scena w kolejnym pliku) | -2 | -20 | -22 |
| **pozycje w kolejce** | 60 | 477 | 537 |

Powtórki: 22 scen w 2 plikach. Rachunek: 559 − 22 = 537.

## Świat × fala

Scena wspólna liczy się raz, w świecie głównym (`swiat`).

### Okolice 3D

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 14 | 7 | 0 | 21 | 0 |
| pien | 5 | 0 | 0 | 5 | 0 |
| kresomozgowie | 7 | 2 | 0 | 9 | 0 |
| miedzymozgowie | 3 | 1 | 0 | 4 | 0 |
| drogi-opony | 2 | 5 | 0 | 7 | 0 |
| rdzen | 1 | 1 | 0 | 2 | 0 |
| mozdzek | 1 | 2 | 0 | 3 | 0 |
| oko | 2 | 1 | 0 | 3 | 0 |
| ucho | 3 | 1 | 0 | 4 | 0 |
| smak-wech | 0 | 1 | 0 | 1 | 0 |
| skora | 0 | 1 | 0 | 1 | 0 |
| **razem** | 38 | 22 | 0 | 60 | 0 |

### Schematy

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 51 | 36 | 8 | 95 | 2 |
| pien | 21 | 24 | 6 | 51 | 0 |
| kresomozgowie | 35 | 24 | 7 | 66 | 0 |
| miedzymozgowie | 23 | 17 | 3 | 43 | 0 |
| drogi-opony | 34 | 24 | 5 | 63 | 1 |
| rdzen | 13 | 8 | 5 | 26 | 0 |
| mozdzek | 11 | 9 | 4 | 24 | 0 |
| oko | 23 | 15 | 2 | 40 | 0 |
| ucho | 23 | 14 | 4 | 41 | 0 |
| smak-wech | 7 | 3 | 0 | 10 | 0 |
| skora | 1 | 10 | 7 | 18 | 0 |
| **razem** | 242 | 184 | 51 | 477 | 3 |

## Rodzina × fala

| rodzina | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| Okolica 3D | 38 | 22 | 0 | 60 | 0 |
| Splot | 7 | 0 | 1 | 8 | 1 |
| Drzewko nerwu | 30 | 9 | 1 | 40 | 1 |
| Droga | 26 | 19 | 6 | 51 | 1 |
| Przekrój | 39 | 35 | 14 | 88 | 0 |
| Tablica powierzchni | 66 | 45 | 7 | 118 | 0 |
| Mapa skóry | 5 | 6 | 7 | 18 | 0 |
| Schemat połączeń | 15 | 13 | 2 | 30 | 0 |
| Drzewko naczyń | 5 | 6 | 2 | 13 | 0 |
| Tablica porównawcza | 15 | 23 | 6 | 44 | 0 |
| Obieg | 4 | 3 | 1 | 8 | 0 |
| Przekrój narządu | 30 | 25 | 4 | 59 | 0 |
| **razem** | 280 | 206 | 51 | 537 | 3 |

### Rodziny przypisane regułą dla form

Te formy nie nazywają rodziny same; przypisanie z tabeli `FORMA_RODZINA` w skrypcie.

| forma | rodzina | odmiana | schematów |
|---|---|---|---|
| mapa mięśni | Mapa skóry | pola unerwienia | 3 |
| narząd | Mapa skóry | pola unerwienia | 3 |
| mapa | Tablica powierzchni | pola | 10 |
| mapa jąder | Tablica powierzchni | szklana | 10 |
| miejsca | Tablica powierzchni | miejsca | 5 |

## Tryb

| tryb | okolice 3D | schematy |
|---|---|---|
| układ nerwowy | 47 | 329 |
| zmysły | 9 | 109 |
| oba | 4 | 39 |

## Trud

**`trud` 1–4** to suma punktów z cech, które da się policzyć z plików:

| cecha | schemat | okolica 3D |
|---|---|---|
| wzór / stan | rodzina z gotowym wzorem (Droga, Drzewko nerwu, Splot) 0 · „Przekrój” z płytką, która już jest w `przekroje.js` 1 · każda inna rodzina i „do ustalenia” 2 | jest w postaci podstawowej 0 · do zrobienia 1 |
| liczba struktur | do 18: 0 · 19–28: 1 · od 29: 2 | do 40: 0 · 41–55: 1 · od 56: 2 |
| praca według autora | mała 0 · średnia 1 · duża 2 | mała 0 · średnia 1 · duża 2 |
| budowanie od zera | brak potrzebnej płytki przekroju (zapisany w pliku) +1 | bryły do zbudowania + połowa częściowych: poniżej 5: 0 · od 5: 1 · od 15: 2 · od 30: 3 |

Suma 0–1 → **trud 1**, 2–3 → **2**, 4 → **3**, 5 i więcej → **4**. Schemat z `trud` 1 jest więc zawsze w rodzinie z gotowym wzorem albo na gotowej płytce.

### Rozkład

| trud | okolice 3D | schematy | razem | fala 1 | fala 2 | fala 3 |
|---|---|---|---|---|---|---|
| 1 | 8 | 43 | 51 | 23 | 21 | 7 |
| 2 | 17 | 233 | 250 | 97 | 115 | 38 |
| 3 | 11 | 129 | 140 | 94 | 43 | 3 |
| 4 | 24 | 72 | 96 | 66 | 27 | 3 |

| trud | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| 1 | 23 | 21 | 7 | 51 | 1 |
| 2 | 97 | 115 | 38 | 250 | 0 |
| 3 | 94 | 43 | 3 | 140 | 2 |
| 4 | 66 | 27 | 3 | 96 | 0 |
| **razem** | 280 | 206 | 51 | 537 | 3 |

### Po 10 przykładów z każdej klasy

Wybrane równo z całej klasy (po identyfikatorze), bez gotowych wzorów. „pkt” = punkty w kolejności z tabeli wzoru.

#### trud 1 (51 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jezyk` | Okolica 3D | mała | 13 | 1 / 1 | 1+0+0+0 | Język – gdzie jest smak |
| `o-stopa` | Okolica 3D | mała | 28 | 2 / 2 | 0+0+0+0 | Stopa |
| `s-droga-przedsionkowo-rdzeniowa` | Droga | mała | 11 | – | 0+0+0+0 | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| `s-drogi-rdzeniowe-krotsze` | Droga | mała | 15 | – | 0+0+0+0 | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| `s-jadro-nerwu-bloczkowego` | Droga | mała | 13 | – | 0+0+0+0 | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| `s-nerw-pachowy` | Drzewko nerwu | mała | 7 | – | 0+0+0+0 | Nerw pachowy |
| `s-nerw-wzrokowy` | Drzewko nerwu | mała | 16 | – | 0+0+0+0 | Nerw wzrokowy (II) – od gałki do pasma |
| `s-pecherz-moczowy` | Droga | średnia | 17 | – | 0+0+1+0 | Pęcherz moczowy – zatrzymanie i opróżnienie |
| `s-pola-forela` | Droga | mała | 15 | – | 0+0+0+0 | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| `s-wzgorze-ruch` | Droga | średnia | 18 | – | 0+0+1+0 | Ruch przez wzgórze – z gałki bladej i z móżdżku |

#### trud 2 (250 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-twarz` | Okolica 3D | średnia | 44 | 8 / 7 | 0+1+1+1 | Twarz i skóra głowy – nerwy powierzchowne |
| `s-droga-przedsionkowa` | Droga | średnia | 26 | – | 0+1+1+0 | Droga przedsionkowa – od błędnika w pięć stron |
| `s-jadra-mostu` | Droga | średnia | 24 | – | 0+1+1+0 | Z kory do móżdżku – przesiadka w moście |
| `s-kora-nowa-stara-dawna` | Tablica powierzchni | mała | 23 | – | 2+1+0+0 | Kora nowa, stara i dawna – gdzie która leży |
| `s-nerw-promieniowy` | Drzewko nerwu | średnia | 21 | – | 0+1+1+0 | Nerw promieniowy |
| `s-pien-w-plasterkach` | Droga | średnia | 30 | – | 0+2+1+0 | Pień w plasterkach – osiem przekrojów od dołu do góry |
| `s-przekroj-wzgorki-dolne` | Przekrój | średnia | 28 | – | 1+1+1+0 | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| `s-skrzyzowania-pnia` | Droga | średnia | 24 | – | 0+1+1+0 | Co krzyżuje się w pniu i na jakiej wysokości |
| `s-trabka-sluchowa-miesnie` | Przekrój narządu | mała | 16 | – | 2+0+0+0 | Kto otwiera trąbkę słuchową |
| `s-wzrokowe-drogi-odruchowe` | Droga | średnia | 19 | – | 0+1+1+0 | Odgałęzienia drogi wzrokowej – cztery drogi, które nie idą do kory |

#### trud 3 (140 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-srodmozgowie` | Okolica 3D | średnia | 53 | 5 / 6 | 1+1+1+1 | Śródmózgowie – odnogi, nakrywka, pokrywa |
| `s-czucie-glebokie` | Przekrój narządu | średnia | 21 | – | 2+1+1+0 | Czucie głębokie – gdzie leżą receptory |
| `s-jadra-tablica` | Tablica porównawcza | mała | 35 | – | 2+2+0+0 | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra |
| `s-miesnie-gladkie-oka` | Tablica porównawcza | średnia | 25 | – | 2+1+1+0 | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| `s-nerwy-miedzyzebrowe` | Przekrój | średnia | 20 | – | 2+1+1+0 | Nerwy międzyżebrowe – między mięśniami i do skóry |
| `s-peczki-kojarzeniowe` | Tablica powierzchni | średnia | 23 | – | 2+1+1+0 | Długie pęczki kojarzeniowe – sześć połączeń w jednej półkuli |
| `s-przedsionek-blednika` | Przekrój narządu | średnia | 25 | – | 2+1+1+0 | Przedsionek od środka – dwa zachyłki i to, co się w nim otwiera |
| `s-splot-naczyniowkowy` | Tablica powierzchni | średnia | 26 | – | 2+1+1+0 | Splot naczyniówkowy komory bocznej – którędy wchodzi |
| `s-tetnice-mozgowia-drzewko` | Drzewko naczyń | średnia | 20 | – | 2+1+1+0 | Tętnice mózgowia – z dwóch źródeł do wszystkich gałęzi |
| `s-wzgorki` | Tablica porównawcza | średnia | 27 | – | 2+1+1+0 | Wzgórki górne dla wzroku, dolne dla słuchu |

#### trud 4 (96 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jadra-podstawne` | Okolica 3D | duża | 65 | 6 / 5 | 1+2+2+1 | Jądra podstawne i torebka wewnętrzna w przezroczystej półkuli |
| `o-podwzgorze` | Okolica 3D | średnia | 56 | 8 / 8 | 1+2+1+1 | Podwzgórze i przysadka – jądra i drogi |
| `s-blednik-kostny` | Tablica powierzchni | średnia | 30 | – | 2+2+1+0 | Błędnik kostny – przedsionek, trzy kanały, ślimak |
| `s-jama-bebenkowa-przod-i-tyl` | Tablica powierzchni | średnia | 30 | – | 2+2+1+0 | Ściana przednia i tylna jamy bębenkowej |
| `s-miesnie-konczyny-dolnej` | Mapa skóry | duża | 19 | – | 2+1+2+0 | Mięśnie kończyny dolnej w kolorach nerwów |
| `s-osrodki-korowe` | Tablica powierzchni | duża | 45 | – | 2+2+2+0 | Co gdzie leży w korze – ośrodki |
| `s-powierzchnia-gorno-boczna` | Tablica powierzchni | duża | 49 | – | 2+2+2+0 | Powierzchnia górno-boczna – bruzdy i zakręty |
| `s-przekroj-poziomy` | Przekrój | duża | 36 | – | 2+2+2+0 | Przekrój poziomy przez jądra podstawne |
| `s-strefy-tetnic-pnia` | Przekrój | średnia | 43 | – | 2+2+1+0 | Który kawałek przekroju zaopatruje która tętnica |
| `s-wzgorze-jadra` | Tablica powierzchni | duża | 30 | – | 2+2+2+0 | Jądra wzgórza – mapa |

## Sceny wspólne dla kilku światów

215 scen należy do co najmniej dwóch światów (pliki, pole `wspolny`, `opis.schematy_w_innych_plikach`) albo do obu trybów; 22 z nich ma wpis w więcej niż jednym pliku. Każdą buduje się raz.

| id | fala | trud | świat główny | pozostałe światy | tryb | wpis w plikach |
|---|---|---|---|---|---|---|
| `s-uklad-pozapiramidowy` | 1 | 4 | kresomozgowie | pien, miedzymozgowie, drogi-opony, rdzen | układ nerwowy | 2 |
| `s-droga-wechowa` | 2 | 2 | kresomozgowie | obwodowy, drogi-opony, smak-wech | oba | 2 |
| `s-oko-autonomiczne` | 1 | 2 | obwodowy | drogi-opony, rdzen, oko | oba | 2 |
| `s-ogon-konski` | 2 | 2 | obwodowy | drogi-opony, rdzen | układ nerwowy | 2 |
| `s-zatoka-jamista` | 1 | 2 | obwodowy | drogi-opony, oko | układ nerwowy | 2 |
| `o-nos-i-podniebienie` | 2 | 1 | obwodowy | smak-wech | oba | 2 |
| `o-skora` | 2 | 4 | skora | smak-wech | zmysły | 2 |
| `s-drogi-rdzenia-na-przekroju` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 2 |
| `s-gruczol-lzowy` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-jadra-nerwow-czaszkowych` | 1 | 4 | pien | obwodowy | układ nerwowy | 2 |
| `s-jezyk` | 2 | 3 | obwodowy | smak-wech | oba | 2 |
| `s-konary-wzgorza` | 2 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 2 |
| `s-nerw-przedsionkowo-slimakowy` | 2 | 2 | obwodowy | ucho | oba | 2 |
| `s-nerw-wzrokowy` | 1 | 1 | obwodowy | oko | oba | 2 |
| `s-nerwy-galki-ocznej` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-nos` | 2 | 4 | obwodowy | smak-wech | oba | 2 |
| `s-oko-i-powieki` | 1 | 4 | obwodowy | oko | oba | 2 |
| `s-strefy-tetnic-pnia` | 3 | 4 | pien | drogi-opony | układ nerwowy | 2 |
| `s-szczelina-oczodolowa` | 2 | 3 | obwodowy | oko | oba | 2 |
| `s-tetnice-pnia` | 1 | 4 | pien | drogi-opony | układ nerwowy | 2 |
| `s-ucho` | 2 | 4 | obwodowy | ucho | oba | 2 |
| `s-wyjscia-z-mozgowia` | 1 | 4 | obwodowy | pien | układ nerwowy | 2 |
| `s-komora-trzecia-polaczenia` | 2 | 2 | miedzymozgowie | pien, kresomozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-komory-uklad` | 1 | 3 | drogi-opony | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-krazenie-plynu` | 1 | 4 | drogi-opony | kresomozgowie, miedzymozgowie, mozdzek, ucho | układ nerwowy | 1 |
| `s-pecherzyki-mozgowia` | 1 | 3 | rdzen | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-podstawa-mozgowia` | 1 | 4 | kresomozgowie | obwodowy, pien, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `o-komora-boczna` | 1 | 4 | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-ciala-kolankowate` | 1 | 3 | miedzymozgowie | drogi-opony, oko, ucho | oba | 1 |
| `s-dermatomy` | 2 | 3 | obwodowy | rdzen, smak-wech, skora | układ nerwowy | 1 |
| `s-droga-czucia-z-twarzy` | 1 | 1 | drogi-opony | obwodowy, pien, smak-wech | układ nerwowy | 1 |
| `s-droga-korowo-rdzeniowa` | 1 | 1 | drogi-opony | pien, kresomozgowie, rdzen | układ nerwowy | 1 |
| `s-droga-wzrokowa` | 1 | 2 | drogi-opony | obwodowy, miedzymozgowie, oko | oba | 1 |
| `s-drogi-zmyslow-porownanie` | 2 | 2 | drogi-opony | oko, ucho, smak-wech | oba | 1 |
| `s-jadra-przedsionkowe-polaczenia` | 1 | 3 | pien | drogi-opony, mozdzek, ucho | oba | 1 |
| `s-komora-boczna-czesci` | 1 | 2 | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-konary-mozdzku` | 1 | 4 | mozdzek | pien, drogi-opony, rdzen | układ nerwowy | 1 |
| `s-mozdzek-trzy-czesci` | 1 | 4 | mozdzek | pien, kresomozgowie, rdzen | oba | 1 |
| `s-podzial-ukladu-nerwowego` | 2 | 2 | rdzen | obwodowy, pien, kresomozgowie | układ nerwowy | 1 |
| `s-polaczenia-prazkowia` | 1 | 3 | kresomozgowie | pien, miedzymozgowie, drogi-opony | układ nerwowy | 1 |
| `s-promienistosci` | 2 | 2 | kresomozgowie | drogi-opony, oko, ucho | oba | 1 |
| `s-przekroj-posrodkowy` | 2 | 4 | kresomozgowie | pien, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-sploty-naczyniowkowe` | 2 | 3 | drogi-opony | kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-torebka-wewnetrzna-drogi` | 1 | 4 | kresomozgowie | pien, miedzymozgowie, drogi-opony | układ nerwowy | 1 |
| `s-cialo-suteczkowate` | 1 | 2 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-droga-przedsionkowa` | 2 | 2 | drogi-opony | pien, ucho | oba | 1 |
| `s-droga-sluchowa` | 1 | 2 | drogi-opony | pien, ucho | oba | 1 |
| `s-droga-smakowa` | 1 | 1 | drogi-opony | pien, smak-wech | oba | 1 |
| `s-drogi-autonomiczne` | 3 | 1 | drogi-opony | obwodowy, rdzen | układ nerwowy | 1 |
| `s-drogi-czucia-porownanie` | 1 | 4 | drogi-opony | rdzen, smak-wech | układ nerwowy | 1 |
| `s-drogi-domozdzkowe` | 2 | 4 | mozdzek | pien, rdzen | układ nerwowy | 1 |
| `s-drogi-odmozdzkowe` | 2 | 4 | mozdzek | pien, miedzymozgowie | układ nerwowy | 1 |
| `s-drogi-pozapiramidowe` | 1 | 2 | drogi-opony | pien, rdzen | układ nerwowy | 1 |
| `s-drogi-rdzeniowo-mozdzkowe` | 1 | 1 | drogi-opony | rdzen, mozdzek | układ nerwowy | 1 |
| `s-jadra-mostu` | 2 | 2 | pien | drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-jadra-rdzenia` | 1 | 3 | rdzen | obwodowy, drogi-opony | układ nerwowy | 1 |
| `s-kanal-srodkowy` | 3 | 2 | rdzen | pien, drogi-opony | układ nerwowy | 1 |
| `s-kolankowate-warstwy` | 2 | 2 | miedzymozgowie | drogi-opony, oko | oba | 1 |
| `s-komora-czwarta-sciany` | 1 | 2 | mozdzek | pien, drogi-opony | układ nerwowy | 1 |
| `s-komora-trzecia-strop` | 2 | 3 | miedzymozgowie | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-kora-sluchowa` | 2 | 2 | kresomozgowie | drogi-opony, ucho | oba | 1 |
| `s-kora-wzrokowa` | 2 | 2 | kresomozgowie | drogi-opony, oko | oba | 1 |
| `s-luk-odruchowy` | 1 | 2 | rdzen | obwodowy, smak-wech | oba | 1 |
| `s-mozdzek-uszkodzenie` | 1 | 2 | mozdzek | pien, rdzen | układ nerwowy | 1 |
| `s-nadwzgorze-polaczenia` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-nerw-jezykowo-gardlowy` | 1 | 2 | obwodowy | ucho, smak-wech | układ nerwowy | 1 |
| `s-od-jadra-do-drogi` | 2 | 2 | rdzen | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-odruch-zrenicy` | 2 | 1 | pien | drogi-opony, oko | oba | 1 |
| `s-osrodki-autonomiczne-rdzenia` | 2 | 3 | rdzen | obwodowy, skora | układ nerwowy | 1 |
| `s-peczek-podluzny-przysrodkowy` | 1 | 1 | pien | oko, ucho | oba | 1 |
| `s-petla-gamma` | 3 | 1 | rdzen | drogi-opony, smak-wech | oba | 1 |
| `s-pien-a-uklad-limbiczny` | 3 | 2 | pien | kresomozgowie, miedzymozgowie | układ nerwowy | 1 |
| `s-podwzgorze-dochodzace` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-podwzgorze-odprowadzajace` | 1 | 3 | miedzymozgowie | pien, rdzen | układ nerwowy | 1 |
| `s-powieka-przekroj` | 1 | 4 | oko | obwodowy, skora | zmysły | 1 |
| `s-przekroj-rdzenia` | 1 | 3 | rdzen | obwodowy, pien | układ nerwowy | 1 |
| `s-przysadka-sasiedztwo` | 2 | 2 | miedzymozgowie | obwodowy, drogi-opony | oba | 1 |
| `s-skora-calego-ciala` | 3 | 4 | obwodowy | smak-wech, skora | układ nerwowy | 1 |
| `s-splot-naczyniowkowy` | 2 | 3 | kresomozgowie | miedzymozgowie, drogi-opony | układ nerwowy | 1 |
| `s-tarcza-nerwu` | 2 | 3 | oko | obwodowy, drogi-opony | zmysły | 1 |
| `s-trzy-pasy-mozdzku` | 2 | 3 | mozdzek | pien, miedzymozgowie | układ nerwowy | 1 |
| `s-wejscie-korzenia-grzbietowego` | 1 | 2 | rdzen | obwodowy, drogi-opony | układ nerwowy | 1 |
| `s-wzgorze-czucie` | 2 | 1 | miedzymozgowie | drogi-opony, rdzen | układ nerwowy | 1 |
| `s-wzgorze-ruch` | 2 | 1 | miedzymozgowie | kresomozgowie, mozdzek | układ nerwowy | 1 |
| `s-wzgorze-wejscia-wyjscia` | 1 | 4 | miedzymozgowie | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-wzrokowe-drogi-odruchowe` | 2 | 2 | drogi-opony | pien, oko | oba | 1 |
| `s-zbiorniki` | 1 | 3 | drogi-opony | pien, mozdzek | układ nerwowy | 1 |
| `s-zyly-glebokie` | 1 | 3 | drogi-opony | kresomozgowie, miedzymozgowie | układ nerwowy | 1 |
| `s-brzeg-powieki` | 2 | 2 | oko | skora | zmysły | 1 |
| `s-cztery-zwoje` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-dno-komory-bocznej` | 2 | 4 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-dol-rownolegloboczny` | 1 | 4 | pien | mozdzek | układ nerwowy | 1 |
| `s-droga-czerwienno-rdzeniowa` | 2 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-korowo-jadrowa` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-droga-oliwkowo-rdzeniowa` | 3 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-pokrywowo-rdzeniowa` | 3 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-przedsionkowo-rdzeniowa` | 2 | 1 | drogi-opony | pien | oba | 1 |
| `s-droga-rdzeniowo-wzgorzowa` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-droga-wzrokowa-odwzorowanie` | 2 | 1 | drogi-opony | oko | oba | 1 |
| `s-droga-wzrokowa-uszkodzenia` | 1 | 1 | drogi-opony | oko | oba | 1 |
| `s-drogi-na-poziomach` | 3 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-drogi-rdzeniowe-krotsze` | 3 | 1 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-drogi-rdzeniowo-opuszkowe` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-drogi-siatkowo-rdzeniowe` | 2 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-drogi-wlasne` | 1 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-dwa-neurony` | 1 | 1 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-dwa-neurony-ruchowe` | 1 | 1 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-dwa-skrzyzowania` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-galezie-laczace` | 1 | 2 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-galezie-srodkowe-i-korowe` | 1 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-gardlo-i-podniebienie` | 2 | 2 | obwodowy | ucho | układ nerwowy | 1 |
| `s-gdzie-krzyzuja-sie-drogi` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-istota-czarna` | 1 | 2 | pien | kresomozgowie | układ nerwowy | 1 |
| `s-jadra-mozdzku` | 1 | 2 | mozdzek | pien | układ nerwowy | 1 |
| `s-jadra-nerwu-okoruchowego` | 2 | 2 | pien | oko | układ nerwowy | 1 |
| `s-jadra-nerwu-przedsionkowo-slimakowego` | 2 | 3 | pien | ucho | oba | 1 |
| `s-jadro-czerwienne` | 2 | 3 | pien | mozdzek | układ nerwowy | 1 |
| `s-kolo-tetnicze` | 1 | 2 | drogi-opony | miedzymozgowie | układ nerwowy | 1 |
| `s-komora-czwarta-strop` | 1 | 3 | mozdzek | pien | układ nerwowy | 1 |
| `s-komora-czwarta-zachylki-otwory` | 1 | 2 | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-konar-srodkowy-peczki` | 3 | 2 | mozdzek | pien | układ nerwowy | 1 |
| `s-kora-smakowa` | 2 | 2 | kresomozgowie | smak-wech | oba | 1 |
| `s-krag-limbiczny` | 2 | 1 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-kresomozgowie-srodkowe` | 1 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-miedzymozgowie-przekroj-posrodkowy` | 2 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-miesnie-galki` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-miesnie-gladkie-oka` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-mozdzek-od-dolu` | 1 | 4 | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-mozdzek-od-przodu` | 2 | 3 | mozdzek | pien | układ nerwowy | 1 |
| `s-mozdzek-pola-czucia` | 3 | 2 | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-mozdzek-polozenie` | 2 | 2 | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-naczynia-opony-twardej` | 2 | 2 | drogi-opony | obwodowy | układ nerwowy | 1 |
| `s-naklucia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-nerw-oczny` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-nerw-rdzeniowy` | 1 | 3 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-nerw-twarzowy` | 1 | 3 | obwodowy | ucho | układ nerwowy | 1 |
| `s-nerwy-miedzyzebrowe` | 2 | 3 | obwodowy | skora | układ nerwowy | 1 |
| `s-nerwy-w-galce` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-nerwy-wechowe` | 3 | 1 | obwodowy | smak-wech | oba | 1 |
| `s-neuromery-a-kregi` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-niskowzgorzowe-polaczenia` | 2 | 2 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-obszary-tetnic-mozgu` | 1 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-oczodol-powiezie` | 2 | 3 | oko | drogi-opony | zmysły | 1 |
| `s-oczodol-przekroj-czolowy` | 1 | 4 | oko | obwodowy | zmysły | 1 |
| `s-odplyw-zylny` | 2 | 2 | drogi-opony | oko | układ nerwowy | 1 |
| `s-oliwka` | 2 | 3 | pien | mozdzek | układ nerwowy | 1 |
| `s-opona-twarda` | 3 | 2 | obwodowy | drogi-opony | układ nerwowy | 1 |
| `s-opony-rdzen-a-mozgowie` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-opony-rdzenia-przekroj` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-opuszka-wechowa` | 3 | 2 | kresomozgowie | smak-wech | oba | 1 |
| `s-otwieranie-oka` | 2 | 2 | oko | obwodowy | zmysły | 1 |
| `s-otwor-szyjny` | 2 | 3 | obwodowy | ucho | układ nerwowy | 1 |
| `s-otwory-podstawy-czaszki` | 1 | 4 | obwodowy | ucho | układ nerwowy | 1 |
| `s-pecherz-moczowy` | 2 | 1 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-pien-podzial` | 1 | 3 | pien | rdzen | układ nerwowy | 1 |
| `s-piramidowe-a-pozapiramidowe` | 1 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-plamka-slepa` | 3 | 1 | oko | drogi-opony | zmysły | 1 |
| `s-podzial-drog` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-pola-forela` | 2 | 1 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-pola-heada` | 2 | 2 | obwodowy | skora | układ nerwowy | 1 |
| `s-polaczenia-ciala-migdalowatego` | 2 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-poziom-uszkodzenia` | 3 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-przekroj-czolowy-miedzymozgowia` | 1 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-przewod-sluchowy-zewnetrzny` | 2 | 3 | ucho | skora | zmysły | 1 |
| `s-rdzen-powierzchnia` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rdzen-w-calosci` | 1 | 2 | rdzen | pien | układ nerwowy | 1 |
| `s-receptory-co-odbieraja` | 1 | 2 | smak-wech | skora | zmysły | 1 |
| `s-receptory-skory` | 1 | 3 | smak-wech | skora | zmysły | 1 |
| `s-robak-przekroj` | 1 | 4 | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-rog-boczny-rdzenia` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rog-tylny-rdzenia` | 2 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-ruchy-galki` | 1 | 2 | oko | obwodowy | zmysły | 1 |
| `s-segmenty` | 2 | 3 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-siatkowka-warstwy` | 1 | 4 | oko | drogi-opony | zmysły | 1 |
| `s-sklepienie` | 1 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-skora-glowy` | 1 | 4 | obwodowy | skora | układ nerwowy | 1 |
| `s-somatotopia-rdzenia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-splot-komory-czwartej` | 2 | 2 | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-spoidla` | 2 | 3 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-spojowka` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-tetnica-oczna` | 2 | 3 | oko | drogi-opony | zmysły | 1 |
| `s-tetnica-przednia-mozgu` | 1 | 3 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnica-srodkowa-mozgu` | 1 | 3 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnica-tylna-mozgu` | 1 | 3 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnice-miedzymozgowia` | 2 | 4 | miedzymozgowie | drogi-opony | układ nerwowy | 1 |
| `s-tetnice-mozdzku` | 2 | 2 | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-tetnice-rdzenia` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-tetnice-rdzenia-przekroj` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-torebka-somatotopia` | 1 | 2 | kresomozgowie | drogi-opony | układ nerwowy | 1 |
| `s-trzy-rodzaje-wlokien` | 1 | 3 | kresomozgowie | rdzen | układ nerwowy | 1 |
| `s-trzy-sznury` | 2 | 3 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-uklad-limbiczny` | 1 | 4 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-uklad-wrotny-przysadki` | 1 | 2 | miedzymozgowie | drogi-opony | układ nerwowy | 1 |
| `s-unaczynienie-jader-i-torebki` | 2 | 2 | kresomozgowie | drogi-opony | układ nerwowy | 1 |
| `s-wechomozgowie` | 1 | 3 | kresomozgowie | smak-wech | oba | 1 |
| `s-wiezadlo-zabkowane` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-worek-oponowy` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wspolczulny-szyja-i-glowa` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-wspolna-droga-koncowa` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wstegi` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-wypustki-opony-twardej` | 1 | 2 | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-wzgorki` | 2 | 3 | pien | ucho | oba | 1 |
| `s-wzgorze-i-kora` | 1 | 3 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-zatoka-i-klebek-szyjny` | 2 | 2 | smak-wech | obwodowy | zmysły | 1 |
| `s-zwoj-podzuchwowy` | 1 | 1 | obwodowy | smak-wech | układ nerwowy | 1 |
| `s-zwoj-rzeskowy` | 1 | 1 | obwodowy | oko | układ nerwowy | 1 |
| `s-zwoj-uszny` | 1 | 2 | obwodowy | ucho | układ nerwowy | 1 |
| `s-zyly-mozdzku` | 3 | 2 | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-zyly-oczne` | 3 | 2 | oko | drogi-opony | zmysły | 1 |
| `s-zyly-powierzchowne` | 2 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-zyly-rdzenia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `o-drogi-zmyslow` | 2 | 1 | drogi-opony | – | oba | 1 |
| `o-kosc-skroniowa` | 2 | 4 | obwodowy | – | oba | 1 |
| `o-oczodol` | 1 | 2 | obwodowy | – | oba | 1 |
| `s-typy-neuronow` | 1 | 3 | rdzen | – | oba | 1 |

## Zależności zapisane w plikach

Zdania przepisane z pól `uwagi`, `tlo`, `gotowe`, `wspolna_bryla_z` i `opis.wspolny_rysunek`. „← ze sceny” = zdanie stoi przy innej scenie, ale tej dotyczy.

### brakuje płytki (4 scen)

- `s-drogi-na-poziomach`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-jadra-rdzenia`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-rdzen-na-czterech-poziomach`: Czwartej płytki – krzyżowej – nie ma jeszcze w przekroje.js.
- `s-rdzen-na-czterech-poziomach`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-robak-przekroj`: Nowa płytka do przekroje.js.

### kolejność: co przed czym (15 scen)

- `o-drogi-dlugie` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-opony-i-naczynia-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-tulow` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-uklad-autonomiczny`: Składa się z gotowych części szyi, klatki, brzucha i miednicy – najpierw one.
- `o-wnetrze-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `s-gruczoly-skory`: Buduje się z gotowych warstw `s-skora-warstwy`.
- `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-porownanie-konczyn`: Buduje się z dwóch gotowych schematów: ręki i stopy.
- `s-przekroj-posrodkowy` ← ze sceny `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-skora-dwa-typy`: Składa się z gotowych warstw `s-skora-warstwy` w dwóch ustawieniach.
- `s-skora-naczynia`: Buduje się z gotowych warstw `s-skora-warstwy`; warstwy cichną.
- `s-skora-warstwy` ← ze sceny `s-wlos-przekroj`: Buduje się z gotowych warstw `s-skora-warstwy`, włos powiększony.
- `s-skora-warstwy` ← ze sceny `s-gruczoly-skory`: Buduje się z gotowych warstw `s-skora-warstwy`.
- `s-skora-warstwy` ← ze sceny `s-skora-naczynia`: Buduje się z gotowych warstw `s-skora-warstwy`; warstwy cichną.
- `s-skora-warstwy` ← ze sceny `s-skora-dwa-typy`: Składa się z gotowych warstw `s-skora-warstwy` w dwóch ustawieniach.
- `s-srodmozgowie-dwa-poziomy`: Buduje się z dwóch gotowych przekrojów (7 i 8), z suwakiem między nimi.
- `s-wlos-przekroj`: Buduje się z gotowych warstw `s-skora-warstwy`, włos powiększony.

### rozbudowa istniejącego (2 scen)

- `o-galka-oczna`: Rozbudować, nie robić od nowa.
- `s-droga-korowo-rdzeniowa`: Nie rysować od nowa.
- `s-droga-korowo-rdzeniowa`: Schemat już istnieje jako wzór rodziny „Droga” (we wzorcu: „#droga”).
- `s-droga-korowo-rdzeniowa`: już istnieje: nerwowy/atlas/wizja/src/schemat/droga_korowo.js

### zbudować raz (31 scen)

- `o-blednik` ← ze sceny `o-kosc-skroniowa`: wspólna bryła z o-blednik
- `o-blednik` ← ze sceny `o-ucho`: wspólna bryła z o-blednik
- `o-blednik` ← ze sceny `o-jama-bebenkowa`: wspólna bryła z o-blednik
- `o-blednik`: wspólna bryła z o-jama-bebenkowa
- `o-blednik`: wspólna bryła z o-kosc-skroniowa
- `o-blednik`: wspólna bryła z o-ucho
- `o-jama-bebenkowa`: Ta sama bryła co w `o-kosc-skroniowa` z części obwodowej: zbudować raz i pokazać w dwóch trybach – tam na pierwszym planie są nerwy, tutaj ściany i kosteczki.
- `o-jama-bebenkowa`: wspólna bryła z o-blednik
- `o-jama-bebenkowa` ← ze sceny `o-kosc-skroniowa`: wspólna bryła z o-jama-bebenkowa
- `o-jama-bebenkowa` ← ze sceny `o-ucho`: wspólna bryła z o-jama-bebenkowa
- `o-jama-bebenkowa` ← ze sceny `o-blednik`: wspólna bryła z o-jama-bebenkowa
- `o-jama-bebenkowa`: wspólna bryła z o-kosc-skroniowa
- `o-jama-bebenkowa`: wspólna bryła z o-ucho
- `o-kosc-skroniowa`: Jedna bryła kości z uchem – zbudować raz.
- `o-kosc-skroniowa` ← ze sceny `o-jama-bebenkowa`: Ta sama bryła co w `o-kosc-skroniowa` z części obwodowej: zbudować raz i pokazać w dwóch trybach – tam na pierwszym planie są nerwy, tutaj ściany i kosteczki.
- `o-kosc-skroniowa`: wspólna bryła z o-blednik
- `o-kosc-skroniowa`: wspólna bryła z o-jama-bebenkowa
- `o-kosc-skroniowa` ← ze sceny `o-ucho`: wspólna bryła z o-kosc-skroniowa
- `o-kosc-skroniowa` ← ze sceny `o-jama-bebenkowa`: wspólna bryła z o-kosc-skroniowa
- `o-kosc-skroniowa` ← ze sceny `o-blednik`: wspólna bryła z o-kosc-skroniowa
- `o-kosc-skroniowa`: wspólna bryła z o-ucho
- `o-miesnie-oka`: Zbudować raz (najlepiej razem albo zaraz po `o-oczodol`) i pokazać w dwóch trybach: w Układzie nerwowym na pierwszym planie są nerwy, w Zmysłach mięśnie.
- `o-miesnie-oka` ← ze sceny `o-oczodol`: wspólna bryła z o-miesnie-oka
- `o-miesnie-oka`: wspólna bryła z o-oczodol
- `o-oczodol`: Jedna bryła oczodołu – zbudować raz.
- `o-oczodol` ← ze sceny `o-miesnie-oka`: Zbudować raz (najlepiej razem albo zaraz po `o-oczodol`) i pokazać w dwóch trybach: w Układzie nerwowym na pierwszym planie są nerwy, w Zmysłach mięśnie.
- `o-oczodol`: wspólna bryła z o-miesnie-oka
- `o-oczodol` ← ze sceny `o-miesnie-oka`: wspólna bryła z o-oczodol
- `o-trabka-sluchowa`: wspólna bryła z o-ucho
- `o-ucho`: wspólna bryła z o-blednik
- `o-ucho`: wspólna bryła z o-jama-bebenkowa
- `o-ucho`: wspólna bryła z o-kosc-skroniowa
- `o-ucho` ← ze sceny `o-kosc-skroniowa`: wspólna bryła z o-ucho
- `o-ucho` ← ze sceny `o-jama-bebenkowa`: wspólna bryła z o-ucho
- `o-ucho` ← ze sceny `o-blednik`: wspólna bryła z o-ucho
- `o-ucho` ← ze sceny `o-trabka-sluchowa`: wspólna bryła z o-ucho
- `s-akomodacja` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-ciecz-wodnista` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-droga-korowo-jadrowa`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-droga-wechowa`: Wspólny z drogami nerwowymi i Zmysłami – buduje się raz.
- `s-gruczoly-skory` ← ze sceny `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.
- `s-kat-teczowkowo-rogowkowy` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-konary-wzgorza`: Wspólny z kresomózgowiem – buduje się raz.
- `s-krag-limbiczny`: Wspólny z międzymózgowiem – buduje się raz.
- `s-neuromery-a-kregi`: Ten sam rysunek podstawowy co „Trzydzieści jeden par i ogon koński” (rdzeń w kanale z boku) – narysować raz, zmienić tylko warstwę: tutaj numery i przesunięcie, tam korzenie.
- `s-odruch-zrenicy`: Wspólny ze Zmysłami i drogami nerwowymi – buduje się raz.
- `s-ogon-konski` ← ze sceny `s-neuromery-a-kregi`: Ten sam rysunek podstawowy co „Trzydzieści jeden par i ogon koński” (rdzeń w kanale z boku) – narysować raz, zmienić tylko warstwę: tutaj numery i przesunięcie, tam korzenie.
- `s-podstawa-mozgowia`: Wspólny z pniem i międzymózgowiem – buduje się raz.
- `s-promienistosci`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-przekroj-posrodkowy`: Obraz wspólny dla kilku części atlasu – buduje się raz; ta lista obejmuje tylko główne części.
- `s-receptory-skory` ← ze sceny `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.
- `s-receptory-skory`: Ten sam rysunek podstawowy co `s-skora-warstwy` – słupek narysować raz, tutaj warstwy cichną, a na pierwszy plan wychodzą ciałka na złotych niciach.
- `s-skora-dwa-typy` ← ze sceny `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.
- `s-skora-naczynia` ← ze sceny `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.
- `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.
- `s-skora-warstwy` ← ze sceny `s-receptory-skory`: Ten sam rysunek podstawowy co `s-skora-warstwy` – słupek narysować raz, tutaj warstwy cichną, a na pierwszy plan wychodzą ciałka na złotych niciach.
- `s-splot-naczyniowkowy`: Wspólny z międzymózgowiem i naczyniami – buduje się raz.
- `s-torebka-wewnetrzna-drogi`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-uklad-pozapiramidowy`: Wspólny z pniem i rdzeniem – buduje się raz.
- `s-unaczynienie-jader-i-torebki`: Należy też do części o naczyniach – buduje się raz, tam mogą dojść szczegóły.
- `s-wlos-przekroj` ← ze sceny `s-skora-warstwy`: Słupek narysować raz i tak, żeby dało się go użyć ponownie: najpierw bierze go `s-receptory-skory`, w drugiej fali `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory` i `s-skora-dwa-typy` – zmieniają tylko pierwszy plan.

### wspólny rysunek lub bryła (40 scen)

- `o-drogi-zmyslow`: Wspólna z trybem Zmysły: ta sama scena, dwa wejścia.
- `o-jadra-podstawne` ← ze sceny `o-miedzymozgowie`: Wspólna granica z okolicami „o-pien-mozgu” i „o-jadra-podstawne”.
- `o-miedzymozgowie`: Wspólna granica z okolicami „o-pien-mozgu” i „o-jadra-podstawne”.
- `o-miesnie-oka`: To samo miejsce co `o-oczodol` z części obwodowej: ta sama bryła oczodołu, te same mięśnie i nerwy.
- `o-oczodol` ← ze sceny `o-miesnie-oka`: To samo miejsce co `o-oczodol` z części obwodowej: ta sama bryła oczodołu, te same mięśnie i nerwy.
- `o-pien-mozgu` ← ze sceny `o-miedzymozgowie`: Wspólna granica z okolicami „o-pien-mozgu” i „o-jadra-podstawne”.
- `o-pien-mozgu`: Wspólna z okolicą „o-podstawa-czaszki” (wyjścia nerwów).
- `o-podstawa-czaszki` ← ze sceny `o-podstawa-mozgowia`: Ta sama bryła mózgowia co w okolicy o-podstawa-czaszki, gdzie głównym tematem są wyjścia nerwów; tu – zakręty i węchomózgowie.
- `o-podstawa-czaszki` ← ze sceny `o-pien-mozgu`: Wspólna z okolicą „o-podstawa-czaszki” (wyjścia nerwów).
- `o-podstawa-czaszki`: Wspólna ze zleceniem dla mózgowia: pień i powierzchnia podstawna.
- `o-podstawa-mozgowia`: Ta sama bryła mózgowia co w okolicy o-podstawa-czaszki, gdzie głównym tematem są wyjścia nerwów; tu – zakręty i węchomózgowie.
- `s-akomodacja` ← ze sceny `s-kat-teczowkowo-rogowkowy`: Skurcz mięśnia rzęskowego otwiera szczeliny (s. 520, 545) – przełącznik wspólny z `s-akomodacja`.
- `s-chrzastka-malzowiny` ← ze sceny `s-miesnie-malzowiny`: Ten sam rysunek podstawowy co „Chrząstka ucha z obu stron”.
- `s-droga-wzrokowa`: Ten sam schemat służy trybowi Zmysły.
- `s-drogi-na-poziomach`: Te same płytki i ta sama skala co w `s-rdzen-na-czterech-poziomach`; tutaj istota szara jest tłem.
- `s-dwa-skrzyzowania`: Wspólny z drogami nerwowymi.
- `s-jadra-nerwu-przedsionkowo-slimakowego`: Wspólny ze Zmysłami: tu kończy się nerw, a zaczynają droga słuchowa i przedsionkowa.
- `s-jadra-przedsionkowe-polaczenia`: Wspólny z drogami nerwowymi i ze Zmysłami.
- `s-jezyk`: Wspólny ze Zmysłami (smak).
- `s-kat-teczowkowo-rogowkowy`: Skurcz mięśnia rzęskowego otwiera szczeliny (s. 520, 545) – przełącznik wspólny z `s-akomodacja`.
- `s-komora-czwarta-sciany`: zarys móżdżku z drzewem życia – ta sama płytka co w „s-robak-przekroj”
- `s-komora-czwarta-sciany`: „s-robak-przekroj” i „s-komora-czwarta-sciany” korzystają z jednej płytki przekroju pośrodkowego.
- `s-miedzymozgowie-przekroj-posrodkowy`: Ten sam zarys służy schematom podziału, ścian i zachyłków komory.
- `s-miesnie-malzowiny`: Ten sam rysunek podstawowy co „Chrząstka ucha z obu stron”.
- `s-narzady-podwysciolkowe`: Tło: ten sam przekrój pośrodkowy co przy ścianach komory.
- `s-nerw-przedsionkowo-slimakowy`: Wspólny ze Zmysłami; dalszy ciąg dróg słuchowej i przedsionkowej w części ośrodkowej.
- `s-nerw-wzrokowy`: Wspólny ze Zmysłami; dalszy ciąg drogi wzrokowej tam i w części ośrodkowej.
- `s-nerwy-wechowe`: Wspólny ze Zmysłami; dalszy ciąg drogi węchowej w części ośrodkowej.
- `s-neuromery-a-kregi` ← ze sceny `s-ogon-konski`: Rysunek podstawowy wspólny z `s-neuromery-a-kregi`.
- `s-ogon-konski`: Rysunek podstawowy wspólny z `s-neuromery-a-kregi`.
- `s-oko-i-powieki`: Wspólny ze Zmysłami.
- `s-placiki-pary` ← ze sceny `s-platy-mozdzku`: Rysunek wspólny z „s-placiki-pary”, zmienia się tylko barwa.
- `s-placiki-pary`: „s-placiki-pary” i „s-platy-mozdzku” to jeden rysunek rozwiniętego móżdżku w dwóch barwieniach
- `s-plamka-w-przekroju`: Ten sam słupek warstw co w `s-siatkowka-warstwy`, z tymi samymi numerami; tutaj warstwy uginają się ku brzegom.
- `s-platy-mozdzku`: Rysunek wspólny z „s-placiki-pary”, zmienia się tylko barwa.
- `s-platy-mozdzku`: „s-placiki-pary” i „s-platy-mozdzku” to jeden rysunek rozwiniętego móżdżku w dwóch barwieniach
- `s-podstawa-mozgowia`: Tu nazwy części mózgowia; miejsca wyjścia nerwów są na schemacie s-wyjscia-z-mozgowia (ten sam obrys, żeby dało się przełączać).
- `s-polaczenia-prazkowia`: Wspólny z pniem i międzymózgowiem.
- `s-przekroj-czolowy-ciala-suteczkowate` ← ze sceny `s-przekroj-czolowy-miedzymozgowia`: To samo cięcie co „s-przekroj-czolowy-ciala-suteczkowate” z kresomózgowia, tylko sam środek i większy – jedna płytka przekroju, dwa kadry.
- `s-przekroj-czolowy-miedzymozgowia`: To samo cięcie co „s-przekroj-czolowy-ciala-suteczkowate” z kresomózgowia, tylko sam środek i większy – jedna płytka przekroju, dwa kadry.
- `s-przysadka-plat-tylny`: Ten sam zarys i ta sama skala co na schemacie układu wrotnego, żeby dało się je przełączać: tu włókna do samego płata, tam włókna tylko do lejka i dalej naczynia.
- `s-rdzen-na-czterech-poziomach` ← ze sceny `s-drogi-na-poziomach`: Te same płytki i ta sama skala co w `s-rdzen-na-czterech-poziomach`; tutaj istota szara jest tłem.
- `s-robak-przekroj` ← ze sceny `s-komora-czwarta-sciany`: zarys móżdżku z drzewem życia – ta sama płytka co w „s-robak-przekroj”
- `s-robak-przekroj`: „s-robak-przekroj” i „s-komora-czwarta-sciany” korzystają z jednej płytki przekroju pośrodkowego.
- `s-siatkowka-warstwy` ← ze sceny `s-plamka-w-przekroju`: Ten sam słupek warstw co w `s-siatkowka-warstwy`, z tymi samymi numerami; tutaj warstwy uginają się ku brzegom.
- `s-ucho`: Wspólny ze Zmysłami.
- `s-wyjscia-z-mozgowia` ← ze sceny `s-podstawa-mozgowia`: Tu nazwy części mózgowia; miejsca wyjścia nerwów są na schemacie s-wyjscia-z-mozgowia (ten sam obrys, żeby dało się przełączać).
- `s-wyjscia-z-mozgowia`: Wspólny ze schematem pnia mózgu w części ośrodkowej.

## Paczki dla wykonawców

230 paczek, w nich 474 schematów do zrobienia; okolice 3D paczek nie mają. Identyfikator paczki pochodzi od jej pierwszego schematu; zbudowane i oddane schematy znikają z paczek bez przetasowania reszty. Liczba schematów w paczce: 1 – 62 paczek, 2 – 108 paczek, 3 – 44 paczek, 4 – 16 paczek.

Zasada: ta sama rodzina, świat główny i fala; do 4 schematów; suma `trud` do 8; dobierane po największym udziale wspólnych struktur albo stron książki (przy remisie – po sąsiednich stronach). Sceny `razem_z` są zawsze razem, także wbrew tym granicom (patrz kolumna „uwagi”).

### Liczba paczek: rodzina × fala

| rodzina | fala 1 | fala 2 | fala 3 | paczek | schematów |
|---|---|---|---|---|---|
| Splot | 2 | 0 | 1 | 3 | 7 |
| Drzewko nerwu | 10 | 3 | 1 | 14 | 39 |
| Droga | 9 | 7 | 3 | 19 | 50 |
| Przekrój | 17 | 13 | 7 | 37 | 84 |
| Tablica powierzchni | 32 | 20 | 4 | 56 | 116 |
| Mapa skóry | 3 | 3 | 2 | 8 | 18 |
| Schemat połączeń | 9 | 8 | 2 | 19 | 29 |
| Drzewko naczyń | 3 | 4 | 2 | 9 | 13 |
| Tablica porównawcza | 9 | 11 | 5 | 25 | 41 |
| Obieg | 3 | 3 | 1 | 7 | 7 |
| Przekrój narządu | 12 | 12 | 3 | 27 | 54 |
| Przekrój + Schemat połączeń | 0 | 1 | 0 | 1 | 2 |
| Przekrój + Tablica porównawcza | 1 | 0 | 0 | 1 | 2 |
| Przekrój narządu + Obieg | 1 | 0 | 0 | 1 | 4 |
| Przekrój narządu + Tablica porównawcza | 1 | 0 | 0 | 1 | 3 |
| Tablica porównawcza + Tablica powierzchni | 1 | 0 | 0 | 1 | 2 |
| Tablica powierzchni + Przekrój | 1 | 0 | 0 | 1 | 3 |
| **razem** | 114 | 85 | 31 | 230 | 474 |

### Lista paczek

| paczka | rodzina | świat | fala | schematy | suma trud | strony | uwagi |
|---|---|---|---|---|---|---|---|
| `p-splot-szyjny` | Splot | obwodowy | 1 | `s-splot-szyjny`, `s-splot-ledzwiowy`, `s-splot-krzyzowy` | 6 | t. V, s. 24–36, 95–105, 116–118, 145–146 | – |
| `p-splot-sercowy` | Splot | obwodowy | 1 | `s-splot-sercowy`, `s-splot-trzewny`, `s-splot-podbrzuszny-dolny` | 7 | t. V, s. 233–235, 272–273, 278, 281–283, 286–294 | – |
| `p-nerwy-krotkie-ramienne` | Drzewko nerwu | obwodowy | 1 | `s-nerwy-krotkie-ramienne`, `s-nerw-miesniowo-skorny`, `s-nerw-posrodkowy`, `s-nerw-lokciowy` | 7 | t. V, s. 40–68, 83–84 | – |
| `p-nerw-promieniowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-promieniowy`, `s-nerw-udowy`, `s-nerw-zaslonowy` | 4 | t. V, s. 70–82, 105–116 | – |
| `p-nerw-kulszowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-kulszowy`, `s-nerw-piszczelowy`, `s-nerw-strzalkowy` | 6 | t. V, s. 121–142 | – |
| `p-nerw-wzrokowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-wzrokowy`, `s-nerw-szczekowy`, `s-zwoj-skrzydlowo-podniebienny` | 6 | t. IV, s. 402–408; t. V, s. 168–170, 190–198, 270, 275–276, 538–543 | – |
| `p-nerwy-galki-ocznej` | Drzewko nerwu | obwodowy | 1 | `s-nerwy-galki-ocznej`, `s-nerw-oczny`, `s-zwoj-rzeskowy`, `s-zwoj-podzuchwowy` | 7 | t. IV, s. 183, 240–242, 254–258; t. V, s. 173–180, 185–190, 202–203, 221, 271, 275–276, 570–571 | – |
| `p-nerw-trojdzielny` | Drzewko nerwu | obwodowy | 1 | `s-nerw-trojdzielny`, `s-nerw-zuchwowy`, `s-zwoj-uszny` | 8 | t. IV, s. 184–187; t. V, s. 181–212, 224, 277 | – |
| `p-nerw-jezykowo-gardlowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-jezykowo-gardlowy`, `s-nerw-bledny`, `s-nerw-dodatkowy`, `s-nerw-podjezykowy` | 7 | t. IV, s. 175–178; t. V, s. 221–242, 277 | – |
| `p-autonomiczny-przeglad` | Drzewko nerwu | obwodowy | 1 | `s-autonomiczny-przeglad`, `s-dwa-neurony` | 4 | t. IV, s. 116–119; t. V, s. 248–256, 295 | – |
| `p-pien-wspolczulny` | Drzewko nerwu | obwodowy | 1 | `s-pien-wspolczulny`, `s-wspolczulny-szyja-i-glowa` | 6 | t. V, s. 256–260, 266–275, 278–281, 283–286, 290–291 | – |
| `p-splot-bebenkowy` | Drzewko nerwu | ucho | 1 | `s-splot-bebenkowy` | 2 | t. V, s. 222–224, 407, 409, 432, 434–435 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-gruczol-lzowy` | Droga | obwodowy | 1 | `s-gruczol-lzowy`, `s-slinianki`, `s-oko-autonomiczne`, `s-galezie-laczace` | 8 | t. IV, s. 116–119, 256; t. V, s. 18, 176, 186–190, 195, 202–207, 221, 224, 256–260, 270–277, 524, 557–558, 560, 566, 571 | – |
| `p-pien-w-plasterkach` | Droga | pien | 1 | `s-pien-w-plasterkach`, `s-kolano-nerwu-twarzowego`, `s-wstegi`, `s-peczek-podluzny-przysrodkowy` | 6 | t. IV, s. 122, 145–165, 182–184, 186, 238–251, 279, 410; t. V, s. 179, 213 | – |
| `p-jadra-ix-x-xi` | Droga | pien | 1 | `s-jadra-ix-x-xi`, `s-droga-korowo-jadrowa` | 4 | t. IV, s. 141, 148, 157, 159, 171–173, 175–178, 239–240, 391–392, 413–414; t. V, s. 221–222, 227–228, 237–238 | – |
| `p-sklepienie` | Droga | kresomozgowie | 1 | `s-sklepienie` | 2 | t. IV, s. 313, 338–341, 375, 395 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przysadka-plat-tylny` | Droga | miedzymozgowie | 1 | `s-przysadka-plat-tylny`, `s-uklad-wrotny-przysadki` | 3 | t. IV, s. 287, 293–294; t. V (dawne wydanie), s. 68–70 | – |
| `p-gdzie-krzyzuja-sie-drogi` | Droga | drogi-opony | 1 | `s-gdzie-krzyzuja-sie-drogi`, `s-drogi-rdzeniowo-opuszkowe`, `s-drogi-rdzeniowo-mozdzkowe`, `s-dwa-neurony-ruchowe` | 6 | t. IV, s. 85–87, 95, 97–108, 114–115, 151–152, 162, 220–221, 279, 401–402, 412–414 | – |
| `p-droga-rdzeniowo-wzgorzowa` | Droga | drogi-opony | 1 | `s-droga-rdzeniowo-wzgorzowa`, `s-droga-czucia-z-twarzy`, `s-droga-wzrokowa`, `s-droga-wzrokowa-uszkodzenia` | 6 | t. IV, s. 86–88, 92–97, 158, 163, 184–187, 279, 393, 401–408; t. V, s. 168–170, 526–527 | zawiera sceny „razem_z” |
| `p-droga-sluchowa` | Droga | drogi-opony | 1 | `s-droga-sluchowa`, `s-droga-smakowa`, `s-drogi-pozapiramidowe` | 5 | t. IV, s. 78, 109–114, 163, 169, 177–178, 180, 250, 279, 358–359, 390, 394, 409–411; t. V, s. 375–377, 480–481 | – |
| `p-luk-odruchowy` | Droga | rdzen | 1 | `s-luk-odruchowy` | 2 | t. IV, s. 1–2, 89–92 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-nerw-rdzeniowy` | Przekrój | obwodowy | 1 | `s-nerw-rdzeniowy`, `s-zatoka-jamista` | 5 | t. V, s. 10–24, 174–176, 179, 185, 190, 271; t. V (dawne wydanie), s. 471–473 | – |
| `p-przekroj-oliwki` | Przekrój | pien | 1 | `s-przekroj-oliwki`, `s-przekroj-mostu-dolny` | 8 | t. IV, s. 142, 145–146, 152–167, 175–178, 182–184 | – |
| `p-przekroj-wzgorki-gorne` | Przekrój | pien | 1 | `s-przekroj-wzgorki-gorne`, `s-srodmozgowie-warstwy` | 5 | t. IV, s. 233, 238–248, 251, 255–258 | – |
| `p-hipokamp-przekroj` | Przekrój | kresomozgowie | 1 | `s-hipokamp-przekroj`, `s-rog-dolny`, `s-rog-tylny` | 8 | t. IV, s. 340–341, 370–374, 394–395, 398 | – |
| `p-rog-przedni` | Przekrój | kresomozgowie | 1 | `s-rog-przedni`, `s-przekroj-poziomy` | 6 | t. IV, s. 334, 380–381, 385, 388–389 | – |
| `p-czesc-srodkowa-komory` | Przekrój | kresomozgowie + miedzymozgowie | 1 | `s-czesc-srodkowa-komory`, `s-komora-trzecia-strop` | 6 | t. IV, s. 266–267, 271, 334–338, 427, 438–439 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-przekroj-czolowy-ciala-suteczkowate` | Przekrój | kresomozgowie + miedzymozgowie | 1 | `s-przekroj-czolowy-ciala-suteczkowate`, `s-przekroj-czolowy-miedzymozgowia` | 8 | t. IV, s. 266–267, 272–274, 290–292, 296–298, 375–376 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-przedmurze-i-torebki` | Przekrój | kresomozgowie | 1 | `s-przedmurze-i-torebki`, `s-budowa-polkuli` | 4 | t. IV, s. 342, 375, 381, 385–386, 388–389, 398, 400 | – |
| `p-miedzymozgowie-podzial` | Przekrój | miedzymozgowie | 1 | `s-miedzymozgowie-podzial`, `s-podwzgorze-podzial`, `s-niskowzgorze` | 7 | t. IV, s. 134, 263–264, 270, 286–287, 296–299 | – |
| `p-wzgorze-blaszki` | Przekrój | miedzymozgowie | 1 | `s-wzgorze-blaszki`, `s-komora-trzecia-sciany` | 5 | t. IV, s. 268–275, 299 | – |
| `p-drogi-rdzenia-na-przekroju` | Przekrój + Tablica porównawcza | drogi-opony + rdzen | 1 | `s-drogi-rdzenia-na-przekroju`, `s-trzy-sznury` | 6 | t. IV, s. 71–72, 89–90, 92–114 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-galezie-srodkowe-i-korowe` | Przekrój | drogi-opony | 1 | `s-galezie-srodkowe-i-korowe`, `s-opony-rdzenia-przekroj` | 5 | t. IV, s. 420–421, 429, 435–436, 444–451, 461, 468, 470–471 | – |
| `p-opony-mozgowia-przekroj` | Przekrój | drogi-opony | 1 | `s-opony-mozgowia-przekroj`, `s-odplyw-plynu`, `s-zbiorniki` | 8 | t. IV, s. 445, 453, 460–467, 470–473 | – |
| `p-przekroj-rdzenia` | Przekrój | rdzen | 1 | `s-przekroj-rdzenia`, `s-drogi-wlasne` | 5 | t. IV, s. 68–72, 87, 89–90, 100–101, 113–114, 121 | – |
| `p-jadra-rdzenia` | Przekrój | rdzen | 1 | `s-jadra-rdzenia`, `s-blaszki-istoty-szarej`, `s-rog-boczny-rdzenia` | 7 | t. IV, s. 69, 71, 73, 76–81, 95, 116–119, 121; t. V, s. 254–256 | – |
| `p-rdzen-na-czterech-poziomach` | Przekrój | rdzen | 1 | `s-rdzen-na-czterech-poziomach`, `s-drogi-na-poziomach` | 5 | t. IV, s. 66, 72–74, 98, 101–103, 106–107 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-robak-przekroj` | Przekrój | mozdzek | 1 | `s-robak-przekroj`, `s-jadra-mozdzku`, `s-komora-czwarta-sciany` | 8 | t. IV, s. 128, 138, 143, 198–199, 204–205, 215–217, 225–229 | zawiera sceny „razem_z” |
| `p-oczodol-przekroj-czolowy` | Przekrój | oko | 1 | `s-oczodol-przekroj-czolowy` | 4 | t. V, s. 174–177, 183–191, 540, 568–574; t. V (dawne wydanie), s. 269–270, 473–474 | – |
| `p-wyjscia-z-mozgowia` | Tablica powierzchni | obwodowy + kresomozgowie | 1 | `s-wyjscia-z-mozgowia`, `s-podstawa-mozgowia` | 8 | t. IV, s. 123–127, 138–144, 234, 237, 314, 327; t. V, s. 161–165, 244–246 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-otwory-podstawy-czaszki` | Tablica powierzchni | obwodowy | 1 | `s-otwory-podstawy-czaszki` | 4 | t. V, s. 163–165, 244–246 | – |
| `p-pien-podzial` | Tablica powierzchni | pien | 1 | `s-pien-podzial`, `s-twor-siatkowaty` | 6 | t. IV, s. 122, 134, 137–138, 142, 152, 154, 157, 163, 165–168, 233, 238–239, 243–245 | – |
| `p-pien-od-przodu` | Tablica powierzchni | pien | 1 | `s-pien-od-przodu`, `s-pien-od-tylu` | 8 | t. IV, s. 138–143, 233–237 | – |
| `p-dol-rownolegloboczny` | Tablica powierzchni | pien | 1 | `s-dol-rownolegloboczny`, `s-tetnice-pnia` | 8 | t. IV, s. 143–146, 422–426, 433–434 | – |
| `p-jadra-nerwow-czaszkowych` | Tablica powierzchni | pien | 1 | `s-jadra-nerwow-czaszkowych`, `s-jadra-nerwu-trojdzielnego` | 7 | t. IV, s. 141, 145, 148, 163, 171–187, 254–258, 279; t. V, s. 181–183, 242–247 | – |
| `p-platy-i-granice` | Tablica powierzchni | kresomozgowie | 1 | `s-platy-i-granice`, `s-powierzchnia-gorno-boczna` | 6 | t. IV, s. 314, 316–323 | – |
| `p-powierzchnia-przysrodkowa` | Tablica powierzchni | kresomozgowie | 1 | `s-powierzchnia-przysrodkowa`, `s-plat-czolowy` | 8 | t. IV, s. 319–320, 323–327, 330–331 | – |
| `p-powierzchnia-dolna-polkuli` | Tablica powierzchni | kresomozgowie | 1 | `s-powierzchnia-dolna-polkuli`, `s-wyspa` | 7 | t. IV, s. 314, 327–332, 360 | – |
| `p-osrodki-korowe` | Tablica powierzchni | kresomozgowie | 1 | `s-osrodki-korowe`, `s-kora-ruchowa-i-czuciowa` | 7 | t. IV, s. 353–360, 366, 411–412 | – |
| `p-osrodki-mowy` | Tablica powierzchni | kresomozgowie | 1 | `s-osrodki-mowy`, `s-wechomozgowie`, `s-peczki-kojarzeniowe` | 8 | t. IV, s. 356, 359, 361–366, 396–398 | – |
| `p-uklad-limbiczny` | Tablica powierzchni | kresomozgowie | 1 | `s-uklad-limbiczny`, `s-plat-limbiczny` | 7 | t. IV, s. 360–361, 368–371, 374–375 | – |
| `p-komora-boczna-czesci` | Tablica powierzchni | kresomozgowie | 1 | `s-komora-boczna-czesci`, `s-cialo-prazkowane` | 5 | t. IV, s. 131–132, 332, 334, 340–341, 379–382 | – |
| `p-cialo-modzelowate` | Tablica powierzchni | kresomozgowie | 1 | `s-cialo-modzelowate`, `s-kresomozgowie-srodkowe` | 6 | t. IV, s. 270, 286, 312–313, 369–370, 395 | – |
| `p-torebka-wewnetrzna-czesci` | Tablica powierzchni + Przekrój | kresomozgowie | 1 | `s-torebka-wewnetrzna-czesci`, `s-torebka-wewnetrzna-drogi`, `s-torebka-somatotopia` | 9 | t. IV, s. 388–394 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”); suma trud ponad 8 (z powodu „razem_z”) |
| `p-miedzymozgowie-od-dolu` | Tablica powierzchni | miedzymozgowie | 1 | `s-miedzymozgowie-od-dolu`, `s-komora-trzecia-zachylki` | 5 | t. IV, s. 123–126, 130–131, 264–265, 268, 270–271, 432 | – |
| `p-miedzymozgowie-od-gory` | Tablica powierzchni | miedzymozgowie | 1 | `s-miedzymozgowie-od-gory`, `s-nadwzgorze` | 6 | t. IV, s. 263, 265–268, 285, 334; t. V (dawne wydanie), s. 56 | – |
| `p-wzgorze-jadra` | Tablica powierzchni | miedzymozgowie | 1 | `s-wzgorze-jadra`, `s-wzgorze-i-kora` | 7 | t. IV, s. 274–284 | – |
| `p-podwzgorze-jadra` | Tablica powierzchni | miedzymozgowie | 1 | `s-podwzgorze-jadra`, `s-podwzgorze-czynnosci` | 7 | t. IV, s. 287–296, 298 | – |
| `p-kolo-tetnicze` | Tablica powierzchni | drogi-opony | 1 | `s-kolo-tetnicze`, `s-tetnica-przednia-mozgu`, `s-tetnica-srodkowa-mozgu` | 8 | t. IV, s. 426, 428–433, 435–437 | – |
| `p-tetnica-tylna-mozgu` | Tablica powierzchni | drogi-opony | 1 | `s-tetnica-tylna-mozgu`, `s-obszary-tetnic-mozgu` | 5 | t. IV, s. 423, 426–428, 435–438 | – |
| `p-wypustki-opony-twardej` | Tablica powierzchni | drogi-opony | 1 | `s-wypustki-opony-twardej`, `s-komory-uklad` | 5 | t. IV, s. 130–132, 455–458, 472 | – |
| `p-rdzen-w-calosci` | Tablica powierzchni | rdzen | 1 | `s-rdzen-w-calosci`, `s-rdzen-powierzchnia` | 4 | t. IV, s. 58–64, 66–67, 71–72, 120–121 | – |
| `p-neuromery-a-kregi` | Tablica powierzchni | rdzen + obwodowy | 1 | `s-neuromery-a-kregi`, `s-ogon-konski` | 4 | t. IV, s. 61, 65–67, 121; t. V, s. 10–14 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-mozdzek-od-gory` | Tablica powierzchni | mozdzek | 1 | `s-mozdzek-od-gory`, `s-mozdzek-od-dolu` | 7 | t. IV, s. 195–196, 198–204 | – |
| `p-komora-czwarta-strop` | Tablica powierzchni | mozdzek | 1 | `s-komora-czwarta-strop`, `s-komora-czwarta-zachylki-otwory` | 5 | t. IV, s. 130–132, 140, 143, 197, 225–230, 236, 466; t. V, s. 178 | – |
| `p-dno-oka` | Tablica powierzchni | oko | 1 | `s-dno-oka`, `s-miesnie-galki` | 6 | t. V, s. 512, 526, 534–538, 540, 568–571 | – |
| `p-tarczka` | Tablica powierzchni | oko | 1 | `s-tarczka`, `s-kat-przysrodkowy-oka` | 5 | t. V, s. 558–560, 562, 566–567, 571–573 | – |
| `p-malzowina-uszna` | Tablica powierzchni | ucho | 1 | `s-malzowina-uszna`, `s-blona-bebenkowa-z-zewnatrz`, `s-kosteczki-sluchowe` | 7 | t. V, s. 381, 386–389, 399–402, 414–417, 435–436 | – |
| `p-jama-bebenkowa-szesc-scian` | Tablica powierzchni | ucho | 1 | `s-jama-bebenkowa-szesc-scian`, `s-jama-bebenkowa-sciana-przysrodkowa` | 7 | t. V, s. 407–413, 435–436, 439, 444 | – |
| `p-jama-bebenkowa-sciana-boczna` | Tablica powierzchni | ucho | 1 | `s-jama-bebenkowa-sciana-boczna`, `s-jama-bebenkowa-przod-i-tyl` | 8 | t. V, s. 411–413, 415, 421, 424, 436 | – |
| `p-kosteczki-stawy-i-wiezadla` | Tablica powierzchni | ucho | 1 | `s-kosteczki-stawy-i-wiezadla`, `s-miesnie-kosteczek` | 7 | t. V, s. 383, 409, 413, 417–421, 435–437 | – |
| `p-blednik-kostny` | Tablica powierzchni | ucho | 1 | `s-blednik-kostny`, `s-kanaly-polkoliste` | 6 | t. V, s. 385–386, 438–446, 450–451, 453, 458 | – |
| `p-skora-konczyny-gornej` | Mapa skóry | obwodowy | 1 | `s-skora-konczyny-gornej`, `s-miesnie-konczyny-gornej` | 8 | t. V, s. 68–70, 82–86 | – |
| `p-skora-konczyny-dolnej` | Mapa skóry | obwodowy | 1 | `s-skora-konczyny-dolnej`, `s-miesnie-konczyny-dolnej` | 8 | t. V, s. 146–150 | – |
| `p-skora-glowy` | Mapa skóry | obwodowy | 1 | `s-skora-glowy` | 4 | t. V, s. 26–29, 155, 207–210 | – |
| `p-jadra-przedsionkowe-polaczenia` | Schemat połączeń | pien | 1 | `s-jadra-przedsionkowe-polaczenia`, `s-istota-czarna` | 5 | t. IV, s. 111–112, 179, 181–182, 220, 222, 240–243, 249–250, 278, 383–384, 392 | – |
| `p-jadra-podstawne-podzial` | Schemat połączeń | kresomozgowie | 1 | `s-jadra-podstawne-podzial`, `s-polaczenia-prazkowia` | 5 | t. IV, s. 298, 375, 379–386, 393 | – |
| `p-uklad-pozapiramidowy` | Schemat połączeń | kresomozgowie | 1 | `s-uklad-pozapiramidowy` | 4 | t. IV, s. 109–112, 356, 382–385, 392–393 | – |
| `p-ciala-kolankowate` | Schemat połączeń | miedzymozgowie | 1 | `s-ciala-kolankowate`, `s-wzgorze-wejscia-wyjscia` | 7 | t. IV, s. 259, 265, 267, 276–284, 382–383, 393, 406, 410–411 | – |
| `p-nadwzgorze-polaczenia` | Schemat połączeń | miedzymozgowie | 1 | `s-nadwzgorze-polaczenia`, `s-podwzgorze-dochodzace` | 6 | t. IV, s. 247, 285–286, 292–293, 384, 387, 408 | – |
| `p-podwzgorze-odprowadzajace` | Schemat połączeń | miedzymozgowie | 1 | `s-podwzgorze-odprowadzajace`, `s-cialo-suteczkowate` | 5 | t. IV, s. 264, 274, 290–294, 298, 361 | – |
| `p-wejscie-korzenia-grzbietowego` | Schemat połączeń | rdzen | 1 | `s-wejscie-korzenia-grzbietowego` | 2 | t. IV, s. 58, 86–89, 94, 99 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-trzy-czesci` | Schemat połączeń | mozdzek | 1 | `s-mozdzek-trzy-czesci`, `s-konary-mozdzku` | 8 | t. IV, s. 103, 158, 161–162, 182, 197–198, 203–204, 215, 218–225, 229 | – |
| `p-nerwy-w-galce` | Schemat połączeń | oko | 1 | `s-nerwy-w-galce` | 3 | t. V, s. 176, 187–189, 512, 514–515, 521, 524–525, 557–558 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-tetnice-rdzenia` | Drzewko naczyń | drogi-opony | 1 | `s-tetnice-rdzenia`, `s-tetnice-mozgowia-drzewko` | 5 | t. IV, s. 414–418, 420–432, 444 | – |
| `p-zyly-glebokie` | Drzewko naczyń | drogi-opony | 1 | `s-zyly-glebokie`, `s-zatoki-uklad` | 6 | t. IV, s. 438–440, 444–445, 453, 456–457; t. V (dawne wydanie), s. 468–473 | – |
| `p-naczynia-galki` | Drzewko naczyń | oko | 1 | `s-naczynia-galki` | 3 | t. V, s. 515, 520–524, 536–537, 550–551, 555–557 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-cztery-zwoje` | Tablica porównawcza | obwodowy | 1 | `s-cztery-zwoje` | 3 | t. V, s. 189, 193–197, 202–207, 264, 275–277 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-dwa-skrzyzowania` | Tablica porównawcza | pien | 1 | `s-dwa-skrzyzowania` | 2 | t. IV, s. 105–107, 138, 147, 151–152 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-trzy-rodzaje-wlokien` | Tablica porównawcza | kresomozgowie | 1 | `s-trzy-rodzaje-wlokien` | 3 | t. IV, s. 389–390, 394, 396–398 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-wzgorze-specyficzne` | Tablica porównawcza | miedzymozgowie | 1 | `s-wzgorze-specyficzne` | 2 | t. IV, s. 283–285 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-podzial-drog` | Tablica porównawcza | drogi-opony | 1 | `s-podzial-drog`, `s-piramidowe-a-pozapiramidowe`, `s-opony-rdzen-a-mozgowie` | 7 | t. IV, s. 21–22, 89, 92–93, 104, 108–114, 355–356, 384–385, 390, 401, 412, 445, 448–453, 460–461, 467–473 | – |
| `p-drogi-czucia-porownanie` | Tablica porównawcza | drogi-opony | 1 | `s-drogi-czucia-porownanie` | 4 | t. IV, s. 92–104, 401–402 | – |
| `p-pecherzyki-mozgowia` | Tablica porównawcza | rdzen | 1 | `s-pecherzyki-mozgowia`, `s-typy-neuronow` | 6 | t. IV, s. 2, 5–6, 9, 21, 24–25, 75–76, 130, 134 | – |
| `p-placiki-pary` | Tablica porównawcza + Tablica powierzchni | mozdzek | 1 | `s-placiki-pary`, `s-platy-mozdzku` | 7 | t. IV, s. 194, 198–204 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-mozdzek-uszkodzenie` | Tablica porównawcza | mozdzek | 1 | `s-mozdzek-uszkodzenie` | 2 | t. IV, s. 100, 188, 224–225, 385 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-ruchy-galki` | Tablica porównawcza | oko | 1 | `s-ruchy-galki`, `s-miesnie-gladkie-oka` | 5 | t. V, s. 173–174, 176, 189, 271, 273–275, 518–521, 524, 557–558, 560, 568, 570–571, 573 | – |
| `p-krazenie-plynu` | Obieg | drogi-opony | 1 | `s-krazenie-plynu` | 4 | t. IV, s. 132, 227–228, 466–469, 473 | – |
| `p-droga-lez` | Obieg | oko | 1 | `s-droga-lez` | 3 | t. V, s. 219, 558, 560, 563–568 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-srodchlonka-i-przychlonka` | Obieg | ucho | 1 | `s-srodchlonka-i-przychlonka` | 3 | t. V, s. 381, 383–385, 438, 455–457, 473–476, 505–506 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-oko-i-powieki` | Przekrój narządu | obwodowy | 1 | `s-oko-i-powieki` | 4 | t. V, s. 173–180, 185–193, 218, 271, 512, 560–561, 564, 566, 568, 570–571 | – |
| `p-galka-przekroj` | Przekrój narządu | oko | 1 | `s-galka-przekroj`, `s-sciana-galki` | 7 | t. V, s. 507–509, 511–513, 515, 517, 525–527, 544 | – |
| `p-rogowka` | Przekrój narządu | oko | 1 | `s-rogowka`, `s-soczewka`, `s-spojowka` | 7 | t. V, s. 509–512, 546–553, 559–564, 566 | – |
| `p-przedni-odcinek` | Przekrój narządu + Obieg | oko | 1 | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | 11 | t. V, s. 513–514, 518, 520–522, 525, 544–546, 551–553, 556–557, 564 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”); suma trud ponad 8 (z powodu „razem_z”) |
| `p-cialo-rzeskowe` | Przekrój narządu | oko | 1 | `s-cialo-rzeskowe`, `s-teczowka`, `s-siatkowka-czesci` | 8 | t. V, s. 515, 517–526, 535–536, 557–558 | – |
| `p-siatkowka-warstwy` | Przekrój narządu | oko | 1 | `s-siatkowka-warstwy`, `s-plamka-w-przekroju` | 6 | t. V, s. 526–536, 538 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-powieka-przekroj` | Przekrój narządu | oko | 1 | `s-powieka-przekroj` | 4 | t. V, s. 558–561, 571–572 | – |
| `p-ucho-przekroj` | Przekrój narządu | ucho | 1 | `s-ucho-przekroj`, `s-blona-bebenkowa-warstwy` | 6 | t. V, s. 380–386, 396, 399–401, 404, 407, 435, 438 | – |
| `p-jama-bebenkowa-strop-i-dno` | Przekrój narządu | ucho | 1 | `s-jama-bebenkowa-strop-i-dno`, `s-trabka-sluchowa`, `s-trabka-sluchowa-miesnie` | 7 | t. V, s. 383, 408–409, 413, 424, 427–432, 434–437 | zawiera sceny „razem_z” |
| `p-dno-przewodu-sluchowego-wewnetrznego` | Przekrój narządu | ucho | 1 | `s-dno-przewodu-sluchowego-wewnetrznego`, `s-slimak-przekroj`, `s-przewod-slimakowy` | 8 | t. V, s. 386, 440–441, 444–449, 451, 454–456, 462–465, 467, 469, 471, 473, 479–482 | – |
| `p-blednik-bloniasty` | Przekrój narządu | ucho | 1 | `s-blednik-bloniasty`, `s-plamki-i-grzebienie` | 6 | t. V, s. 383–386, 438, 451–462, 473, 481–482 | – |
| `p-receptory-skory` | Przekrój narządu + Tablica porównawcza | smak-wech + skora | 1 | `s-receptory-skory`, `s-receptory-co-odbieraja`, `s-skora-warstwy` | 9 | t. V, s. 302–303, 313, 319–329, 362–369 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”); suma trud ponad 8 (z powodu „razem_z”) |
| `p-czucie-glebokie` | Przekrój narządu | smak-wech | 1 | `s-czucie-glebokie`, `s-wrzeciono-miesniowe` | 5 | t. IV, s. 84–85; t. V, s. 369–375 | – |
| `p-brodawki-jezyka` | Przekrój narządu | smak-wech | 1 | `s-brodawki-jezyka`, `s-kubek-smakowy`, `s-okolica-wechowa` | 7 | t. III (dawne wydanie), s. 103, 106–109; t. IV, s. 361–363; t. V, s. 166–168, 375–380 | – |
| `p-petla-szyjna` | Drzewko nerwu | obwodowy | 2 | `s-petla-szyjna`, `s-nerw-przeponowy`, `s-nerw-pachowy` | 3 | t. V, s. 30–35, 45–46, 241 | – |
| `p-nerw-sromowy` | Drzewko nerwu | obwodowy | 2 | `s-nerw-sromowy`, `s-nerw-przedsionkowo-slimakowy` | 3 | t. IV, s. 178–181; t. V, s. 142–145, 170–173, 480–482 | – |
| `p-nerwy-krtani` | Drzewko nerwu | obwodowy | 2 | `s-nerwy-krtani`, `s-gardlo-i-podniebienie`, `s-sploty-na-aorcie`, `s-czesc-przywspolczulna` | 7 | t. V, s. 196, 199, 202, 224–227, 230–237, 254, 263–265, 272, 275–277, 286–294 | – |
| `p-nerw-twarzowy-uszkodzenia` | Droga | obwodowy | 2 | `s-nerw-twarzowy-uszkodzenia`, `s-pecherz-moczowy` | 3 | t. IV, s. 116–119, 240, 413–414; t. V, s. 219–220, 292–297 | – |
| `p-jadro-nerwu-bloczkowego` | Droga | pien | 2 | `s-jadro-nerwu-bloczkowego`, `s-odruch-zrenicy` | 2 | t. IV, s. 237, 254–255, 257–258, 408; t. V, s. 174–176, 178 | – |
| `p-skrzyzowania-pnia` | Droga | pien | 2 | `s-skrzyzowania-pnia`, `s-jadra-mostu`, `s-uklad-siatkowaty-pobudzajacy` | 5 | t. IV, s. 105, 110–111, 151–152, 156, 159–163, 171, 221, 239, 245, 247–248, 251, 253, 255, 284–285, 392 | – |
| `p-droga-wechowa` | Droga | kresomozgowie | 2 | `s-droga-wechowa`, `s-krag-limbiczny`, `s-promienistosci` | 5 | t. IV, s. 276, 284, 294, 338–340, 361–366, 375, 393–394, 397, 406, 410–412 | – |
| `p-wzgorze-czucie` | Droga | miedzymozgowie | 2 | `s-wzgorze-czucie`, `s-wzgorze-ruch`, `s-pola-forela` | 3 | t. IV, s. 277–279, 285, 298, 383, 393, 401–402, 411 | – |
| `p-droga-wzrokowa-odwzorowanie` | Droga | drogi-opony | 2 | `s-droga-wzrokowa-odwzorowanie`, `s-wzrokowe-drogi-odruchowe` | 3 | t. IV, s. 235, 287, 392, 403, 405–408 | – |
| `p-droga-przedsionkowa` | Droga | drogi-opony | 2 | `s-droga-przedsionkowa`, `s-droga-czerwienno-rdzeniowa`, `s-drogi-siatkowo-rdzeniowe`, `s-droga-przedsionkowo-rdzeniowa` | 5 | t. IV, s. 109–114, 169, 180–182, 220, 245–250; t. V, s. 481–482 | – |
| `p-nerwy-miedzyzebrowe` | Przekrój | obwodowy | 2 | `s-nerwy-miedzyzebrowe`, `s-przekroje-konczyny-gornej`, `s-przekroje-konczyny-dolnej` | 7 | t. V, s. 47, 52–55, 62–63, 72–73, 79, 89–95, 107–111, 114, 120, 123–127, 135–137 | – |
| `p-szczelina-oczodolowa` | Przekrój | obwodowy | 2 | `s-szczelina-oczodolowa`, `s-czesc-srodscienna` | 5 | t. V, s. 175–179, 185–188, 255–256, 265–266, 540, 568–569 | – |
| `p-przekroj-skrzyzowanie-piramid` | Przekrój | pien | 2 | `s-przekroj-skrzyzowanie-piramid`, `s-przekroj-skrzyzowanie-wsteg`, `s-oliwka` | 7 | t. IV, s. 105, 112, 138, 140, 146–152, 154–157, 221 | – |
| `p-przekroj-mostu-srodkowy` | Przekrój | pien | 2 | `s-przekroj-mostu-srodkowy`, `s-przekroj-wzgorki-dolne`, `s-odnoga-mozgu`, `s-osrodki-tworu-siatkowatego` | 8 | t. IV, s. 111, 162–165, 169–171, 184–186, 238–251, 254–255, 391–392 | – |
| `p-przekroj-posrodkowy` | Przekrój | kresomozgowie + miedzymozgowie | 2 | `s-przekroj-posrodkowy`, `s-miedzymozgowie-przekroj-posrodkowy` | 8 | t. IV, s. 127–131, 260–271, 299, 312–313 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-cialo-migdalowate` | Przekrój | kresomozgowie | 2 | `s-cialo-migdalowate`, `s-unaczynienie-jader-i-torebki` | 4 | t. IV, s. 340, 386–387, 429–431, 435–436 | – |
| `p-przekroj-czolowy-skrzyzowanie` | Przekrój | kresomozgowie | 2 | `s-przekroj-czolowy-skrzyzowanie`, `s-przekroj-czolowy-rogi-przednie` | 7 | t. IV, s. 376–379, 382, 394 | – |
| `p-wzgorze-trzy-przekroje` | Przekrój | miedzymozgowie | 2 | `s-wzgorze-trzy-przekroje`, `s-przekroj-czolowy-guz` | 8 | t. IV, s. 275–280, 287–290 | – |
| `p-szyszynka` | Przekrój | miedzymozgowie | 2 | `s-szyszynka`, `s-przysadka-budowa`, `s-przysadka-sasiedztwo` | 6 | t. IV, s. 265, 268, 271, 286, 288, 293–294, 405, 457; t. V, s. 174–176, 179, 185; t. V (dawne wydanie), s. 56–62, 66–68 | – |
| `p-somatotopia-rdzenia` | Przekrój | drogi-opony | 2 | `s-somatotopia-rdzenia`, `s-tetnice-rdzenia-przekroj`, `s-sploty-naczyniowkowe` | 7 | t. IV, s. 94–95, 98, 103, 106, 158, 162, 227–228, 271, 334–338, 418–419, 424, 426–427, 429, 471 | – |
| `p-ziarnistosci` | Przekrój | drogi-opony | 2 | `s-ziarnistosci`, `s-worek-oponowy`, `s-naklucia`, `s-przestrzenie-okolonaczyniowe` | 8 | t. IV, s. 58, 66, 421, 425, 445–451, 460–461, 463, 465–467, 471, 473; t. V (dawne wydanie), s. 468, 470 | – |
| `p-jadra-rogu-przedniego` | Przekrój | rdzen | 2 | `s-jadra-rogu-przedniego`, `s-rog-tylny-rdzenia` | 4 | t. IV, s. 70–71, 76–79 | – |
| `p-mozdzek-polozenie` | Przekrój | mozdzek | 2 | `s-mozdzek-polozenie` | 2 | t. IV, s. 122–123, 128–129, 195–196, 202, 225, 455–457 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-kora-mozdzku-warstwy` | Przekrój + Schemat połączeń | mozdzek | 2 | `s-kora-mozdzku-warstwy`, `s-kora-mozdzku-obwod` | 5 | t. IV, s. 204–214, 217, 221–222 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-galezie-grzbietowe` | Tablica powierzchni | obwodowy | 2 | `s-galezie-grzbietowe`, `s-posladek`, `s-przejscia-konczyny-dolnej` | 8 | t. V, s. 19–23, 101–102, 107–110, 113–114, 117–121, 127–128, 134–135, 142 | – |
| `p-nerwy-reki` | Tablica powierzchni | obwodowy | 2 | `s-nerwy-reki`, `s-przejscia-konczyny-gornej` | 6 | t. V, s. 37–38, 43, 45–47, 55–59, 62–65, 73, 78–80, 85 | – |
| `p-nerwy-stopy` | Tablica powierzchni | obwodowy | 2 | `s-nerwy-stopy`, `s-otwor-szyjny` | 6 | t. V, s. 128–132, 135–138, 148–150, 222, 227–229, 238, 270 | – |
| `p-pien-z-boku` | Tablica powierzchni | pien | 2 | `s-pien-z-boku`, `s-jadra-nerwu-okoruchowego`, `s-trzy-przekazniki` | 7 | t. IV, s. 139, 141–143, 166–169, 234–237, 241–244, 255–258; t. V, s. 173–176 | – |
| `p-dol-co-pod-spodem` | Tablica powierzchni | pien | 2 | `s-dol-co-pod-spodem`, `s-jadra-nerwu-przedsionkowo-slimakowego`, `s-jadro-nerwu-podjezykowego` | 8 | t. IV, s. 143–146, 158–159, 163, 171–182; t. V, s. 170–173, 240 | – |
| `p-powierzchnie-i-brzegi` | Tablica powierzchni | kresomozgowie | 2 | `s-powierzchnie-i-brzegi`, `s-plat-ciemieniowy`, `s-plat-skroniowy`, `s-plat-potyliczny` | 8 | t. IV, s. 314, 318, 320–323, 325–327, 330 | – |
| `p-kora-wzrokowa` | Tablica powierzchni | kresomozgowie | 2 | `s-kora-wzrokowa`, `s-kora-sluchowa`, `s-kora-smakowa` | 6 | t. IV, s. 322, 342, 348–349, 353, 357–360, 394, 406, 411 | – |
| `p-mapa-pol` | Tablica powierzchni | kresomozgowie | 2 | `s-mapa-pol` | 4 | t. IV, s. 351–352 | – |
| `p-przegroda` | Tablica powierzchni | kresomozgowie | 2 | `s-przegroda`, `s-spoidla` | 7 | t. IV, s. 312–313, 334, 367–368, 394–395 | – |
| `p-dno-komory-bocznej` | Tablica powierzchni | kresomozgowie | 2 | `s-dno-komory-bocznej`, `s-splot-naczyniowkowy` | 7 | t. IV, s. 332–341, 427, 429, 439 | – |
| `p-wzgorze-powierzchnie` | Tablica powierzchni | miedzymozgowie | 2 | `s-wzgorze-powierzchnie`, `s-konary-wzgorza` | 6 | t. IV, s. 265–267, 272–274, 282–283, 299, 381–382, 393 | – |
| `p-tetnice-miedzymozgowia` | Tablica powierzchni | miedzymozgowie | 2 | `s-tetnice-miedzymozgowia` | 4 | t. IV, s. 427–429, 432, 435; t. V (dawne wydanie), s. 70 | – |
| `p-tetnice-mozdzku` | Tablica powierzchni | drogi-opony | 2 | `s-tetnice-mozdzku`, `s-naczynia-opony-twardej`, `s-wiezadlo-zabkowane` | 6 | t. IV, s. 424–426, 434, 458–461, 470, 472–473 | – |
| `p-zyly-powierzchowne` | Tablica powierzchni | drogi-opony | 2 | `s-zyly-powierzchowne`, `s-zyla-podstawna`, `s-zatoki-w-oponie` | 7 | t. IV, s. 440–443, 455–457; t. V (dawne wydanie), s. 466–473 | – |
| `p-osrodki-autonomiczne-rdzenia` | Tablica powierzchni | rdzen | 2 | `s-osrodki-autonomiczne-rdzenia` | 3 | t. IV, s. 80, 116–120; t. V, s. 254, 295–296 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-od-przodu` | Tablica powierzchni | mozdzek | 2 | `s-mozdzek-od-przodu`, `s-splot-komory-czwartej` | 5 | t. IV, s. 197–199, 201–202, 227–228, 424–426, 466 | – |
| `p-twardowka` | Tablica powierzchni | oko | 2 | `s-twardowka`, `s-przyczepy-miesni` | 4 | t. V, s. 508–509, 511–514, 556, 569–570 | – |
| `p-chrzastka-malzowiny` | Tablica powierzchni | ucho | 2 | `s-chrzastka-malzowiny`, `s-miesnie-malzowiny` | 4 | t. V, s. 388–394, 398 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-zatoka-i-klebek-szyjny` | Tablica powierzchni | smak-wech | 2 | `s-zatoka-i-klebek-szyjny` | 2 | t. V, s. 224, 374–375 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-rzezba-skory` | Tablica powierzchni | skora | 2 | `s-rzezba-skory`, `s-paznokiec-z-gory` | 4 | t. V, s. 308, 319, 325, 332, 356–360 | – |
| `p-jezyk` | Mapa skóry | obwodowy | 2 | `s-jezyk`, `s-miesnie-glowy-i-szyi` | 7 | t. III (dawne wydanie), s. 103, 106–108; t. IV, s. 411; t. V, s. 21, 30–32, 202, 207–208, 210, 217, 219, 221, 225–226, 230–236, 239, 241–246 | – |
| `p-nos` | Mapa skóry | obwodowy | 2 | `s-nos`, `s-zeby-dziasla-podniebienie` | 8 | t. IV (dawne wydanie), s. 4, 14, 21–23; t. V, s. 166–168, 188, 191–198, 200–204, 209–210, 377–380 | – |
| `p-dermatomy` | Mapa skóry | obwodowy | 2 | `s-dermatomy`, `s-pola-heada` | 5 | t. V, s. 154–160, 297–298 | – |
| `p-slupy-jader` | Schemat połączeń | pien | 2 | `s-slupy-jader` | 3 | t. IV, s. 31, 171–174, 177, 183 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-jadro-czerwienne` | Schemat połączeń | pien | 2 | `s-jadro-czerwienne`, `s-twor-siatkowaty-polaczenia` | 6 | t. IV, s. 110–111, 156, 168–169, 221–223, 245–248, 392 | – |
| `p-polaczenia-hipokampa` | Schemat połączeń | kresomozgowie | 2 | `s-polaczenia-hipokampa`, `s-polaczenia-ciala-migdalowatego` | 4 | t. IV, s. 334, 370, 374–375, 387–388, 395 | – |
| `p-niskowzgorzowe-polaczenia` | Schemat połączeń | miedzymozgowie | 2 | `s-niskowzgorzowe-polaczenia` | 2 | t. IV, s. 297, 383, 385, 392 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-wspolna-droga-koncowa` | Schemat połączeń | drogi-opony | 2 | `s-wspolna-droga-koncowa` | 2 | t. IV, s. 78, 84, 107–109, 111–112 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-komorki-rdzenia` | Schemat połączeń | rdzen | 2 | `s-komorki-rdzenia`, `s-uklad-wlasny-rdzenia` | 4 | t. IV, s. 75–76, 78–79, 89–92, 121 | – |
| `p-trzy-pasy-mozdzku` | Schemat połączeń | mozdzek | 2 | `s-trzy-pasy-mozdzku`, `s-drogi-odmozdzkowe` | 7 | t. IV, s. 182, 188, 209, 217–218, 222–223, 247–248, 277–278, 385 | – |
| `p-drogi-domozdzkowe` | Schemat połączeń | mozdzek | 2 | `s-drogi-domozdzkowe` | 4 | t. IV, s. 158–159, 161–162, 169, 182, 218–222 | – |
| `p-zyly-rdzenia` | Drzewko naczyń | drogi-opony | 2 | `s-zyly-rdzenia`, `s-splyw-zatok` | 4 | t. IV, s. 419–420, 449; t. V (dawne wydanie), s. 468–471 | – |
| `p-naczynia-powiek` | Drzewko naczyń | oko | 2 | `s-naczynia-powiek`, `s-tetnica-oczna` | 5 | t. V, s. 540, 555, 560, 563–564, 566, 570; t. V (dawne wydanie), s. 269–274 | – |
| `p-tetnice-ucha` | Drzewko naczyń | ucho | 2 | `s-tetnice-ucha` | 4 | t. V, s. 398, 405, 407, 409, 412–413, 432, 434–435, 476, 478 | – |
| `p-sutek-naczynia` | Drzewko naczyń | skora | 2 | `s-sutek-naczynia` | 2 | t. V, s. 93–94, 343 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-segmenty` | Tablica porównawcza | obwodowy | 2 | `s-segmenty`, `s-ulozenie-reki`, `s-ulozenie-nogi` | 7 | t. V, s. 24–37, 42, 46, 59–61, 66–68, 80–84, 95–98, 112–113, 116, 118–119, 125, 132–134, 141, 146–148 | – |
| `p-dwanascie-nerwow` | Tablica porównawcza | obwodowy | 2 | `s-dwanascie-nerwow`, `s-narzady-dwa-uklady` | 5 | t. V, s. 161–165, 242–247, 253, 261–265 | – |
| `p-jadra-tablica` | Tablica porównawcza | pien | 2 | `s-jadra-tablica`, `s-wzgorki`, `s-srodmozgowie-dwa-poziomy` | 8 | t. IV, s. 148, 171–187, 235–237, 239, 242–243, 246–258, 408, 410; t. V, s. 242–247 | – |
| `p-podzialy-kory` | Tablica porównawcza | kresomozgowie | 2 | `s-podzialy-kory` | 2 | t. IV, s. 350–353 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przysadka-hormony` | Tablica porównawcza | miedzymozgowie | 2 | `s-przysadka-hormony` | 2 | t. IV, s. 293–294; t. V (dawne wydanie), s. 68–69 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-drogi-zmyslow-porownanie` | Tablica porównawcza | drogi-opony | 2 | `s-drogi-zmyslow-porownanie` | 2 | t. IV, s. 402–412 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-podzial-ukladu-nerwowego` | Tablica porównawcza | rdzen | 2 | `s-podzial-ukladu-nerwowego`, `s-od-jadra-do-drogi` | 4 | t. IV, s. 3–4, 20–22, 122; t. V, s. 248–250 | – |
| `p-czopki-i-preciki` | Tablica porównawcza | oko | 2 | `s-czopki-i-preciki`, `s-otwieranie-oka` | 4 | t. V, s. 177, 218–219, 271, 273, 526–527, 530–532, 535, 559–560, 571, 573 | – |
| `p-blona-bebenkowa-naczynia-i-nerwy` | Tablica porównawcza | ucho | 2 | `s-blona-bebenkowa-naczynia-i-nerwy`, `s-okienka-ucha`, `s-trabka-dziecko-i-dorosly`, `s-blednik-co-w-czym` | 8 | t. V, s. 383–386, 396, 400, 405, 407, 409–411, 419–420, 431, 436, 439, 441, 451–456, 472–474, 499 | – |
| `p-skad-impuls` | Tablica porównawcza | smak-wech | 2 | `s-skad-impuls` | 2 | t. V, s. 361–362, 375–379 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-skora-dwa-typy` | Tablica porównawcza | skora | 2 | `s-skora-dwa-typy`, `s-gruczoly-skory` | 4 | t. V, s. 307, 310, 313, 319, 327–329, 331–338 | – |
| `p-komora-trzecia-polaczenia` | Obieg | miedzymozgowie | 2 | `s-komora-trzecia-polaczenia` | 2 | t. IV, s. 130–132, 268, 270–271, 466 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-odplyw-zylny` | Obieg | drogi-opony | 2 | `s-odplyw-zylny` | 2 | t. IV, s. 438, 440, 442–445; t. V (dawne wydanie), s. 464, 466–468, 474 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-droga-dzwieku` | Obieg | ucho | 2 | `s-droga-dzwieku` | 3 | t. V, s. 380–381, 405, 420–421, 433, 471–472 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-ucho` | Przekrój narządu | obwodowy | 2 | `s-ucho` | 4 | t. V, s. 28, 199, 205, 209, 217–219, 222–224, 229–230 | – |
| `p-warstwy-kory` | Przekrój narządu | kresomozgowie | 2 | `s-warstwy-kory` | 3 | t. IV, s. 342–349 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-kolankowate-warstwy` | Przekrój narządu | miedzymozgowie | 2 | `s-kolankowate-warstwy` | 2 | t. IV, s. 280–281, 406 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-galka-osie` | Przekrój narządu | oko | 2 | `s-galka-osie`, `s-cialo-szkliste` | 4 | t. V, s. 508–509, 512, 535, 544, 546, 553–554 | – |
| `p-tarcza-nerwu` | Przekrój narządu | oko | 2 | `s-tarcza-nerwu`, `s-oczodol-powiezie` | 6 | t. V, s. 168–169, 507–508, 512–513, 536, 538–543, 555, 571–574 | – |
| `p-brzeg-powieki` | Przekrój narządu | oko | 2 | `s-brzeg-powieki`, `s-gruczol-lzowy-polozenie`, `s-woreczek-lzowy` | 6 | t. V, s. 558–560, 564–568, 572 | – |
| `p-przewod-sluchowy-zewnetrzny` | Przekrój narządu | ucho | 2 | `s-przewod-sluchowy-zewnetrzny`, `s-faldy-i-zachylki-jamy-bebenkowej` | 6 | t. V, s. 390–391, 394–397, 399, 421–423, 437 | – |
| `p-jama-bebenkowa-pietra` | Przekrój narządu | ucho | 2 | `s-jama-bebenkowa-pietra`, `s-kanal-miesniowo-trabkowy`, `s-jama-sutkowa` | 6 | t. V, s. 407–408, 411–415, 419–420, 422–427, 429, 436–437, 443–444 | – |
| `p-przedsionek-blednika` | Przekrój narządu | ucho | 2 | `s-przedsionek-blednika`, `s-narzad-spiralny` | 7 | t. V, s. 385, 439–442, 445, 447–450, 455, 462, 464–471, 473, 478, 480 | – |
| `p-cialka-czuciowe-z-bliska` | Przekrój narządu | smak-wech | 2 | `s-cialka-czuciowe-z-bliska` | 2 | t. V, s. 364–367 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-naskorek-warstwy` | Przekrój narządu | skora | 2 | `s-naskorek-warstwy`, `s-skora-naczynia`, `s-wlos-przekroj` | 8 | t. V, s. 309, 312, 319–324, 326–327, 334, 336–337, 343–352, 356, 368 | – |
| `p-sutek-przekroj` | Przekrój narządu | skora | 2 | `s-sutek-przekroj`, `s-paznokiec-przekroj` | 4 | t. V, s. 338–342, 356–360 | – |
| `p-sploty-klatki` | Splot | obwodowy | 3 | `s-sploty-klatki` | 2 | t. V, s. 229, 235, 272, 278–283 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-nerwy-wechowe` | Drzewko nerwu | obwodowy | 3 | `s-nerwy-wechowe` | 1 | t. V, s. 165–168 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-drogi-rdzeniowe-krotsze` | Droga | drogi-opony | 3 | `s-drogi-rdzeniowe-krotsze`, `s-droga-pokrywowo-rdzeniowa`, `s-droga-oliwkowo-rdzeniowa`, `s-drogi-autonomiczne` | 4 | t. IV, s. 93, 95–97, 104, 109, 111–114, 116–120, 158 | – |
| `p-petla-gamma` | Droga | rdzen | 3 | `s-petla-gamma` | 1 | t. IV, s. 76, 84–85, 111; t. V, s. 371–373 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-plamka-slepa` | Droga | oko | 3 | `s-plamka-slepa` | 1 | t. IV, s. 405, 407; t. V, s. 535–536 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przekroj-nerwu` | Przekrój | obwodowy | 3 | `s-przekroj-nerwu` | 2 | t. V, s. 3–8 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przekroj-mostu-gorny` | Przekrój | pien | 3 | `s-przekroj-mostu-gorny`, `s-zespoly-uszkodzen-pnia` | 6 | t. IV, s. 165–168, 187–188, 227, 258 | – |
| `p-wodociag` | Przekrój | pien | 3 | `s-wodociag`, `s-strefy-tetnic-pnia` | 6 | t. IV, s. 143, 237–238, 243, 258, 433–434 | – |
| `p-zakret-i-bruzda` | Przekrój | kresomozgowie | 3 | `s-zakret-i-bruzda`, `s-srodek-polowalny` | 4 | t. IV, s. 314–316, 342, 388, 396 | – |
| `p-wzgorze-srodek` | Przekrój | miedzymozgowie | 3 | `s-wzgorze-srodek`, `s-narzady-podwysciolkowe` | 4 | t. IV, s. 145, 271–275, 282, 284, 297 | – |
| `p-kanal-srodkowy` | Przekrój | rdzen | 3 | `s-kanal-srodkowy`, `s-wlokna-zstepujace-sznura-tylnego` | 4 | t. IV, s. 68, 71, 74–75, 81, 87, 100–101 | – |
| `p-jadro-zebate` | Przekrój | mozdzek | 3 | `s-jadro-zebate`, `s-drogi-wlasne-mozdzku` | 4 | t. IV, s. 215–218, 222 | – |
| `p-kora-nowa-stara-dawna` | Tablica powierzchni | kresomozgowie | 3 | `s-kora-nowa-stara-dawna`, `s-zakrety-pod-platem`, `s-hak` | 6 | t. IV, s. 327, 331, 345, 350, 365–366, 370–371, 373–374 | – |
| `p-zyly-mozdzku` | Tablica powierzchni | drogi-opony | 3 | `s-zyly-mozdzku` | 2 | t. IV, s. 443–444 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-pola-czucia` | Tablica powierzchni | mozdzek | 3 | `s-mozdzek-pola-czucia` | 2 | t. IV, s. 223–224 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-blednik-na-powierzchni-piramidy` | Tablica powierzchni | ucho | 3 | `s-blednik-na-powierzchni-piramidy` | 2 | t. V, s. 406, 409, 411, 439–441, 446–447, 450, 456, 506 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-opona-twarda` | Mapa skóry | obwodowy | 3 | `s-opona-twarda`, `s-przepona-oplucna-otrzewna`, `s-skora-calego-ciala` | 8 | t. IV, s. 460; t. V, s. 18–24, 32–35, 91–95, 156–157, 186, 190, 198, 229, 235, 240 | – |
| `p-skora-bruzdy-szwy-kaletki` | Mapa skóry | skora | 3 | `s-skora-bruzdy-szwy-kaletki`, `s-linie-napiecia`, `s-gruczoly-skory-miejsca`, `s-wlosy-rodzaje` | 8 | t. V, s. 306, 309–310, 316, 326, 329–330, 334–337, 340, 348–349, 356 | – |
| `p-pien-a-uklad-limbiczny` | Schemat połączeń | pien | 3 | `s-pien-a-uklad-limbiczny` | 2 | t. IV, s. 167–168, 178, 243–244, 247, 286, 292–293 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-konar-srodkowy-peczki` | Schemat połączeń | mozdzek | 3 | `s-konar-srodkowy-peczki` | 2 | t. IV, s. 159–162, 221 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-zyly-oczne` | Drzewko naczyń | oko | 3 | `s-zyly-oczne` | 2 | t. V, s. 536, 540, 556–557, 560, 566; t. V (dawne wydanie), s. 473–474, 477 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-naczynia-blednika` | Drzewko naczyń | ucho | 3 | `s-naczynia-blednika` | 3 | t. V, s. 447, 476–480 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-porownanie-konczyn` | Tablica porównawcza | obwodowy | 3 | `s-porownanie-konczyn`, `s-nerwy-stawow` | 5 | t. V, s. 87–89, 151–154 | – |
| `p-z-rdzenia-do-rdzenia-przedluzonego` | Tablica porównawcza | pien | 3 | `s-z-rdzenia-do-rdzenia-przedluzonego` | 3 | t. IV, s. 146–152 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-wzgorze-uszkodzenie` | Tablica porównawcza | miedzymozgowie | 3 | `s-wzgorze-uszkodzenie` | 2 | t. IV, s. 277, 285, 435 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-poziom-uszkodzenia` | Tablica porównawcza | rdzen | 3 | `s-poziom-uszkodzenia` | 2 | t. IV, s. 59, 66, 78, 114–115 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-cykl-wlosa` | Tablica porównawcza | skora | 3 | `s-cykl-wlosa` | 2 | t. V, s. 352–354 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-skora-cieplo` | Obieg | skora | 3 | `s-skora-cieplo` | 2 | t. V, s. 304, 333, 343, 345–347 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-prazki-kory` | Przekrój narządu | kresomozgowie | 3 | `s-prazki-kory`, `s-opuszka-wechowa` | 4 | t. IV, s. 342, 349–350, 361–364, 396, 412 | – |
| `p-slimak-rozwiniety` | Przekrój narządu | ucho | 3 | `s-slimak-rozwiniety` | 2 | t. V, s. 445–446, 454, 464–465, 467, 472 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-wlos-oslonki` | Przekrój narządu | skora | 3 | `s-wlos-oslonki` | 2 | t. V, s. 350–352 | jeden schemat: brak partnera, który mieści się w zasadach |

## Kolejka

Porządek: fala, potem okolice przed schematami, świat, miejsce w pliku. Zależności przy pozycji – w `kolejka.json`.

### Fala 1 (280)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `o-cala-postac` | obwodowy | Okolica 3D | 3d | 1 | mała | 31 | jest w postaci podstawowej | – | – | – | Cała postać – główne nerwy |
| 2 | `o-podstawa-czaszki` | obwodowy | Okolica 3D | 3d | 3 | średnia | 62 | jest w postaci podstawowej | – | `o-pien-mozgu`, `o-podstawa-mozgowia` | `o-pien-mozgu`, `o-podstawa-mozgowia` | Podstawa mózgowia i czaszki – wyjścia nerwów czaszkowych |
| 3 | `o-oczodol` | obwodowy | Okolica 3D | 3d | 2 | średnia | 46 | jest w postaci podstawowej | – | `o-miesnie-oka` | `o-miesnie-oka` | Oczodół |
| 4 | `o-twarz` | obwodowy | Okolica 3D | 3d | 2 | średnia | 44 | jest w postaci podstawowej | – | – | – | Twarz i skóra głowy – nerwy powierzchowne |
| 5 | `o-twarz-gleboka` | obwodowy | Okolica 3D | 3d | 4 | duża | 67 | jest w postaci podstawowej | – | – | – | Szczęka, żuchwa i język – okolice głębokie twarzy |
| 6 | `o-szyja-splot-szyjny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 36 | jest w postaci podstawowej | – | – | – | Szyja – splot szyjny, nerw dodatkowy i kark |
| 7 | `o-szyja-gleboka` | obwodowy | Okolica 3D | 3d | 4 | duża | 62 | jest w postaci podstawowej | – | – | – | Szyja – nerwy IX, X i XII, krtań, gardło i pień współczulny |
| 8 | `o-splot-ramienny` | obwodowy | Okolica 3D | 3d | 1 | mała | 43 | jest w postaci podstawowej | – | – | – | Splot ramienny, jama pachowa i bark |
| 9 | `o-ramie-i-przedramie` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | – | – | Ramię i przedramię |
| 10 | `o-klatka-piersiowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 44 | jest w postaci podstawowej | – | – | – | Klatka piersiowa – nerw przeponowy, nerw błędny, sploty i pień współczulny |
| 11 | `o-jama-brzuszna` | obwodowy | Okolica 3D | 3d | 4 | duża | 48 | jest w postaci podstawowej | – | – | – | Jama brzuszna – sploty na aorcie i pnie błędne |
| 12 | `o-splot-ledzwiowo-krzyzowy` | obwodowy | Okolica 3D | 3d | 1 | mała | 42 | jest w postaci podstawowej | – | – | – | Splot lędźwiowy i krzyżowy |
| 13 | `o-udo` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | – | – | Udo |
| 14 | `o-podudzie` | obwodowy | Okolica 3D | 3d | 1 | mała | 26 | jest w postaci podstawowej | – | – | – | Podudzie |
| 15 | `o-pien-mozgu` | pien | Okolica 3D | 3d | 4 | średnia | 79 | do zrobienia | – | `o-podstawa-czaszki`, `o-podstawa-mozgowia` | `o-podstawa-czaszki`, `o-miedzymozgowie` | Pień mózgu z zewnątrz i wyjścia nerwów |
| 16 | `o-dol-rownolegloboczny` | pien | Okolica 3D | 3d | 3 | średnia | 41 | do zrobienia | – | – | – | Dół równoległoboczny – dno komory czwartej |
| 17 | `o-jadra-nerwow-czaszkowych` | pien | Okolica 3D | 3d | 4 | duża | 70 | do zrobienia | – | – | – | Jądra nerwów czaszkowych w przezroczystym pniu |
| 18 | `o-wnetrze-pnia` | pien | Okolica 3D | 3d | 4 | duża | 66 | do zrobienia | – | – | – | Wnętrze pnia – wstęgi, pęczki, jądra własne i twór siatkowaty |
| 19 | `o-srodmozgowie` | pien | Okolica 3D | 3d | 3 | średnia | 53 | do zrobienia | – | – | – | Śródmózgowie – odnogi, nakrywka, pokrywa |
| 20 | `o-polkule-z-zewnatrz` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 64 | do zrobienia | – | – | – | Półkule mózgu z zewnątrz – płaty, bruzdy i zakręty |
| 21 | `o-polkula-przysrodkowa` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 62 | do zrobienia | – | – | – | Półkula od strony przyśrodkowej |
| 22 | `o-podstawa-mozgowia` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 50 | do zrobienia | – | `o-podstawa-czaszki`, `o-pien-mozgu` | `o-podstawa-czaszki` | Podstawa mózgu – zakręty od spodu i węchomózgowie |
| 23 | `o-osrodki-korowe` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 64 | do zrobienia | – | – | – | Ośrodki kory – mapa na półkulach |
| 24 | `o-jadra-podstawne` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 65 | do zrobienia | – | – | `o-miedzymozgowie` | Jądra podstawne i torebka wewnętrzna w przezroczystej półkuli |
| 25 | `o-komora-boczna` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 56 | do zrobienia | – | – | – | Komora boczna i splot naczyniówkowy |
| 26 | `o-uklad-limbiczny` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | – | – | Układ limbiczny – hipokamp, sklepienie i płat limbiczny |
| 27 | `o-miedzymozgowie` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 45 | do zrobienia | – | – | `o-pien-mozgu`, `o-jadra-podstawne` | Międzymózgowie z zewnątrz – od dołu, od góry i od tyłu |
| 28 | `o-wzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 58 | do zrobienia | – | – | – | Jądra wzgórza i niskowzgórze |
| 29 | `o-podwzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | – | – | Podwzgórze i przysadka – jądra i drogi |
| 30 | `o-tetnice-mozgowia` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 78 | do zrobienia | – | – | – | Tętnice mózgowia – koło tętnicze i trzy tętnice mózgu |
| 31 | `o-zatoki-i-wypustki` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 57 | do zrobienia | – | – | – | Zatoki opony twardej i jej wypustki |
| 32 | `o-rdzen-kregowy` | rdzen | Okolica 3D | 3d | 2 | średnia | 37 | do zrobienia | – | – | `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie`, `o-tulow` | Rdzeń kręgowy w kanale – kształt, odcinki i koniec |
| 33 | `o-mozdzek` | mozdzek | Okolica 3D | 3d | 4 | średnia | 65 | do zrobienia | – | – | – | Móżdżek z zewnątrz – robak, półkule, płaciki, szczeliny |
| 34 | `o-galka-oczna` | oko | Okolica 3D | 3d | 4 | średnia | 78 | do zrobienia | – | – | – | Gałka oczna – rozłożona jak obiektyw |
| 35 | `o-miesnie-oka` | oko | Okolica 3D | 3d | 2 | średnia | 54 | do zrobienia | – | `o-oczodol` | `o-oczodol` | Oczodół – mięśnie oka i to, co między nimi |
| 36 | `o-ucho` | ucho | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | `o-jama-bebenkowa`, `o-blednik`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-jama-bebenkowa`, `o-blednik`, `o-trabka-sluchowa` | Ucho – trzy części wzdłuż drogi dźwięku |
| 37 | `o-jama-bebenkowa` | ucho | Okolica 3D | 3d | 4 | duża | 94 | do zrobienia | – | `o-ucho`, `o-blednik`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-ucho`, `o-blednik` | Jama bębenkowa – kosteczki, mięśnie, ściany |
| 38 | `o-blednik` | ucho | Okolica 3D | 3d | 4 | średnia | 66 | do zrobienia | – | `o-ucho`, `o-jama-bebenkowa`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-ucho`, `o-jama-bebenkowa` | Błędnik – kostny ze szkła, błoniasty w środku |
| 39 | `s-nerw-rdzeniowy` | obwodowy | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-nerw-rdzeniowy` | – | – | Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie |
| 40 | `s-splot-szyjny` | obwodowy | Splot | Splot | 2 | średnia | 30 | do zrobienia | `p-splot-szyjny` | – | – | Splot szyjny – pętle, nerwy skóry i nerwy mięśni |
| 41 | `s-splot-ramienny` | obwodowy | Splot | Splot | 3 | duża | 38 | gotowa jako wzór | – | – | – | Splot ramienny – korzenie, pnie, pęczki, nerwy |
| 42 | `s-nerwy-krotkie-ramienne` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 21 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerwy krótkie splotu ramiennego – który do którego mięśnia |
| 43 | `s-splot-ledzwiowy` | obwodowy | Splot | Splot | 2 | średnia | 29 | do zrobienia | `p-splot-szyjny` | – | – | Splot lędźwiowy – sześć długich nerwów |
| 44 | `s-splot-krzyzowy` | obwodowy | Splot | Splot | 2 | średnia | 26 | do zrobienia | `p-splot-szyjny` | – | – | Splot krzyżowy i guziczny |
| 45 | `s-nerw-miesniowo-skorny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 7 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw mięśniowo-skórny |
| 46 | `s-nerw-posrodkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 19 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw pośrodkowy |
| 47 | `s-nerw-lokciowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw łokciowy |
| 48 | `s-nerw-promieniowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 21 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw promieniowy |
| 49 | `s-skora-konczyny-gornej` | obwodowy | Mapa skóry | Mapa skóry | 4 | duża | 27 | do zrobienia | `p-skora-konczyny-gornej` | – | – | Skóra kończyny górnej – mapa pól |
| 50 | `s-miesnie-konczyny-gornej` | obwodowy | Mapa skóry | Mapa mięśni | 4 | duża | 21 | do zrobienia | `p-skora-konczyny-gornej` | – | – | Mięśnie kończyny górnej w kolorach nerwów |
| 51 | `s-nerw-udowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 17 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw udowy i nerw udowo-goleniowy |
| 52 | `s-nerw-zaslonowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 11 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw zasłonowy |
| 53 | `s-nerw-kulszowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 19 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw kulszowy – dwa nerwy w jednym |
| 54 | `s-nerw-piszczelowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 28 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw piszczelowy |
| 55 | `s-nerw-strzalkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 22 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw strzałkowy wspólny i nerw łydkowy |
| 56 | `s-skora-konczyny-dolnej` | obwodowy | Mapa skóry | Mapa skóry | 4 | duża | 32 | do zrobienia | `p-skora-konczyny-dolnej` | – | – | Skóra kończyny dolnej – mapa pól |
| 57 | `s-miesnie-konczyny-dolnej` | obwodowy | Mapa skóry | Mapa mięśni | 4 | duża | 19 | do zrobienia | `p-skora-konczyny-dolnej` | – | – | Mięśnie kończyny dolnej w kolorach nerwów |
| 58 | `s-wyjscia-z-mozgowia` | obwodowy | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 39 | do zrobienia | `p-wyjscia-z-mozgowia` | `s-podstawa-mozgowia` | `s-podstawa-mozgowia` | Dwanaście par na podstawie mózgowia |
| 59 | `s-otwory-podstawy-czaszki` | obwodowy | Tablica powierzchni | Miejsca | 4 | duża | 49 | do zrobienia | `p-otwory-podstawy-czaszki` | – | – | Podstawa czaszki – którędy wychodzi który nerw |
| 60 | `s-zatoka-jamista` | obwodowy | Przekrój | Przekrój | 2 | mała | 23 | do zrobienia | `p-nerw-rdzeniowy` | – | – | Zatoka jamista – nerwy w ścianie i w środku |
| 61 | `s-nerw-wzrokowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 16 | do zrobienia | `p-nerw-wzrokowy` | – | – | Nerw wzrokowy (II) – od gałki do pasma |
| 62 | `s-nerwy-galki-ocznej` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 32 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| 63 | `s-nerw-trojdzielny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 46 | do zrobienia | `p-nerw-trojdzielny` | – | – | Nerw trójdzielny (V) – trzy gałęzie na jednym rysunku |
| 64 | `s-nerw-oczny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 37 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Nerw oczny (V1) |
| 65 | `s-nerw-szczekowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 49 | do zrobienia | `p-nerw-wzrokowy` | – | – | Nerw szczękowy (V2) |
| 66 | `s-nerw-zuchwowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 55 | do zrobienia | `p-nerw-trojdzielny` | – | – | Nerw żuchwowy (V3) |
| 67 | `s-nerw-twarzowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 38 | gotowa jako wzór | – | – | – | Nerw twarzowy (VII) – od pnia mózgu do mięśni wyrazowych |
| 68 | `s-nerw-jezykowo-gardlowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 30 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw językowo-gardłowy (IX) |
| 69 | `s-nerw-bledny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 51 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw błędny (X) – głowa, szyja, klatka, brzuch |
| 70 | `s-nerw-dodatkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw dodatkowy (XI) |
| 71 | `s-nerw-podjezykowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw podjęzykowy (XII) |
| 72 | `s-cztery-zwoje` | obwodowy | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 28 | do zrobienia | `p-cztery-zwoje` | – | – | Cztery zwoje głowy obok siebie |
| 73 | `s-zwoj-rzeskowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 13 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Zwój rzęskowy |
| 74 | `s-zwoj-skrzydlowo-podniebienny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 32 | do zrobienia | `p-nerw-wzrokowy` | – | – | Zwój skrzydłowo-podniebienny |
| 75 | `s-zwoj-podzuchwowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 13 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Zwój podżuchwowy (i podjęzykowy) |
| 76 | `s-zwoj-uszny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 20 | do zrobienia | `p-nerw-trojdzielny` | – | – | Zwój uszny |
| 77 | `s-gruczol-lzowy` | obwodowy | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-gruczol-lzowy` | – | – | Droga do gruczołu łzowego |
| 78 | `s-slinianki` | obwodowy | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-gruczol-lzowy` | – | – | Drogi do trzech ślinianek |
| 79 | `s-oko-autonomiczne` | obwodowy | Droga | Droga | 2 | średnia | 30 | do zrobienia | `p-gruczol-lzowy` | – | – | Źrenica i powieka – co zwęża, a co rozszerza |
| 80 | `s-oko-i-powieki` | obwodowy | Przekrój narządu | Przekrój narządu | 4 | średnia | 43 | do zrobienia | `p-oko-i-powieki` | – | – | Oko i powieki – wszystkie nerwy naraz |
| 81 | `s-skora-glowy` | obwodowy | Mapa skóry | Mapa skóry | 4 | duża | 33 | do zrobienia | `p-skora-glowy` | – | – | Skóra głowy, szyi i małżowiny – mapa pól |
| 82 | `s-autonomiczny-przeglad` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 38 | do zrobienia | `p-autonomiczny-przeglad` | – | – | Układ autonomiczny – całość na jednym rysunku |
| 83 | `s-dwa-neurony` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-autonomiczny-przeglad` | – | – | Dwa neurony – przed zwojem i za zwojem |
| 84 | `s-galezie-laczace` | obwodowy | Droga | Droga | 2 | średnia | 21 | do zrobienia | `p-gruczol-lzowy` | – | – | Gałęzie łączące – biała wchodzi, szara wraca |
| 85 | `s-pien-wspolczulny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 37 | do zrobienia | `p-pien-wspolczulny` | – | – | Pień współczulny od czaszki do kości guzicznej |
| 86 | `s-wspolczulny-szyja-i-glowa` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 48 | do zrobienia | `p-pien-wspolczulny` | – | – | Część szyjna pnia i droga współczulna do głowy |
| 87 | `s-splot-sercowy` | obwodowy | Splot | Splot | 2 | średnia | 24 | do zrobienia | `p-splot-sercowy` | – | – | Splot sercowy – cztery źródła z góry |
| 88 | `s-splot-trzewny` | obwodowy | Splot | Splot | 3 | duża | 39 | do zrobienia | `p-splot-sercowy` | – | – | Splot trzewny – korzenie, zwoje, sploty na tętnicach |
| 89 | `s-splot-podbrzuszny-dolny` | obwodowy | Splot | Splot | 2 | średnia | 27 | do zrobienia | `p-splot-sercowy` | – | – | Splot podbrzuszny dolny – miednica męska i żeńska |
| 90 | `s-pien-podzial` | pien | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-pien-podzial` | – | – | Trzy piętra pnia – położenie i granice |
| 91 | `s-pien-od-przodu` | pien | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 38 | do zrobienia | `p-pien-od-przodu` | – | – | Pień od przodu – powierzchnia brzuszna |
| 92 | `s-pien-od-tylu` | pien | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 35 | do zrobienia | `p-pien-od-przodu` | – | – | Pień od tyłu – powierzchnia grzbietowa |
| 93 | `s-dol-rownolegloboczny` | pien | Tablica powierzchni | Tablica powierzchni | 4 | duża | 32 | do zrobienia | `p-dol-rownolegloboczny` | – | – | Dół równoległoboczny – granice i pola |
| 94 | `s-pien-w-plasterkach` | pien | Droga | Droga | 2 | średnia | 30 | do zrobienia | `p-pien-w-plasterkach` | – | – | Pień w plasterkach – osiem przekrojów od dołu do góry |
| 95 | `s-przekroj-oliwki` | pien | Przekrój | Przekrój | 4 | duża | 40 | do zrobienia | `p-przekroj-oliwki` | – | – | Przekrój 3 – rdzeń przedłużony przez oliwki |
| 96 | `s-przekroj-mostu-dolny` | pien | Przekrój | Przekrój | 4 | duża | 37 | do zrobienia | `p-przekroj-oliwki` | – | – | Przekrój 4 – most na wysokości wzgórka nerwu twarzowego |
| 97 | `s-przekroj-wzgorki-gorne` | pien | Przekrój | Przekrój | 4 | duża | 31 | do zrobienia | `p-przekroj-wzgorki-gorne` | – | – | Przekrój 8 – śródmózgowie na wysokości wzgórków górnych |
| 98 | `s-jadra-nerwow-czaszkowych` | pien | Tablica powierzchni | Mapa jąder | 4 | duża | 52 | do zrobienia | `p-jadra-nerwow-czaszkowych` | – | – | Jądra nerwów czaszkowych w pniu mózgu |
| 99 | `s-jadra-nerwu-trojdzielnego` | pien | Tablica powierzchni | Mapa jąder | 3 | średnia | 23 | do zrobienia | `p-jadra-nerwow-czaszkowych` | – | – | Nerw trójdzielny – cztery jądra na trzech piętrach |
| 100 | `s-kolano-nerwu-twarzowego` | pien | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-pien-w-plasterkach` | – | – | Nerwy VI i VII w moście – włókna jednego obchodzą jądro drugiego |
| 101 | `s-jadra-ix-x-xi` | pien | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-jadra-ix-x-xi` | – | – | Nerwy IX, X i XI – wspólne jądra |
| 102 | `s-droga-korowo-jadrowa` | pien | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-jadra-ix-x-xi` | – | – | Droga korowo-jądrowa – które jądra dostają włókna z obu stron, a które z jednej |
| 103 | `s-wstegi` | pien | Droga | Droga | 2 | średnia | 32 | do zrobienia | `p-pien-w-plasterkach` | – | – | Cztery wstęgi – czucie w drodze do wzgórza |
| 104 | `s-dwa-skrzyzowania` | pien | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-dwa-skrzyzowania` | – | – | Dwa skrzyżowania rdzenia przedłużonego – piramid i wstęg |
| 105 | `s-peczek-podluzny-przysrodkowy` | pien | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-pien-w-plasterkach` | – | – | Pęczek podłużny przyśrodkowy – od przedsionka do mięśni oka |
| 106 | `s-jadra-przedsionkowe-polaczenia` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-jadra-przedsionkowe-polaczenia` | – | – | Jądra przedsionkowe – cztery jądra, pięć kierunków |
| 107 | `s-istota-czarna` | pien | Schemat połączeń | Schemat połączeń | 2 | średnia | 17 | do zrobienia | `p-jadra-przedsionkowe-polaczenia` | – | – | Istota czarna – dwie warstwy i wymiana z prążkowiem |
| 108 | `s-srodmozgowie-warstwy` | pien | Przekrój | Przekrój | 1 | mała | 16 | do zrobienia | `p-przekroj-wzgorki-gorne` | – | – | Śródmózgowie – z czego się składa |
| 109 | `s-twor-siatkowaty` | pien | Tablica powierzchni | Mapa jąder | 3 | średnia | 24 | do zrobienia | `p-pien-podzial` | – | – | Twór siatkowaty – zasięg i najważniejsze jądra |
| 110 | `s-tetnice-pnia` | pien | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 35 | do zrobienia | `p-dol-rownolegloboczny` | – | – | Tętnice pnia mózgu |
| 111 | `s-platy-i-granice` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 20 | do zrobienia | `p-platy-i-granice` | – | – | Płaty mózgu i ich granice |
| 112 | `s-powierzchnia-gorno-boczna` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | duża | 49 | do zrobienia | `p-platy-i-granice` | – | – | Powierzchnia górno-boczna – bruzdy i zakręty |
| 113 | `s-powierzchnia-przysrodkowa` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | duża | 33 | do zrobienia | `p-powierzchnia-przysrodkowa` | – | – | Powierzchnia przyśrodkowa – sześć bruzd i zakręty między nimi |
| 114 | `s-powierzchnia-dolna-polkuli` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 31 | do zrobienia | `p-powierzchnia-dolna-polkuli` | – | – | Powierzchnia dolna półkuli – bruzdy i zakręty |
| 115 | `s-podstawa-mozgowia` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 31 | do zrobienia | `p-wyjscia-z-mozgowia` | `s-wyjscia-z-mozgowia` | `s-wyjscia-z-mozgowia` | Podstawa mózgowia – co widać od spodu |
| 116 | `s-plat-czolowy` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 29 | do zrobienia | `p-powierzchnia-przysrodkowa` | – | – | Płat czołowy – trzy powierzchnie |
| 117 | `s-wyspa` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 24 | do zrobienia | `p-powierzchnia-dolna-polkuli` | – | – | Wyspa – piąty płat pod wieczkami |
| 118 | `s-osrodki-korowe` | kresomozgowie | Tablica powierzchni | Mapa | 4 | duża | 45 | do zrobienia | `p-osrodki-korowe` | – | – | Co gdzie leży w korze – ośrodki |
| 119 | `s-kora-ruchowa-i-czuciowa` | kresomozgowie | Tablica powierzchni | Mapa | 3 | średnia | 24 | do zrobienia | `p-osrodki-korowe` | – | – | Ruch przed bruzdą środkową, czucie za nią – kolejność części ciała |
| 120 | `s-osrodki-mowy` | kresomozgowie | Tablica powierzchni | Mapa | 2 | mała | 17 | do zrobienia | `p-osrodki-mowy` | – | – | Mowa – dwa ośrodki w półkuli dominującej |
| 121 | `s-wechomozgowie` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-osrodki-mowy` | – | – | Węchomózgowie od spodu – od opuszki do haka |
| 122 | `s-uklad-limbiczny` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | duża | 35 | do zrobienia | `p-uklad-limbiczny` | – | – | Układ limbiczny – pięć grup |
| 123 | `s-plat-limbiczny` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 24 | do zrobienia | `p-uklad-limbiczny` | – | – | Płat limbiczny – pas obwodowy i dośrodkowy |
| 124 | `s-hipokamp-przekroj` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 27 | do zrobienia | `p-hipokamp-przekroj` | – | – | Hipokamp w przekroju – kora zwinięta w literę S |
| 125 | `s-sklepienie` | kresomozgowie | Droga | Droga | 2 | średnia | 21 | do zrobienia | `p-sklepienie` | – | – | Sklepienie – z hipokampa do ciała suteczkowatego |
| 126 | `s-komora-boczna-czesci` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 19 | do zrobienia | `p-komora-boczna-czesci` | – | – | Komora boczna – trzy rogi i część środkowa |
| 127 | `s-rog-przedni` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-rog-przedni` | – | – | Róg przedni – trzy ściany |
| 128 | `s-czesc-srodkowa-komory` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-czesc-srodkowa-komory` | `s-komora-trzecia-strop` | – | Część środkowa komory – pięć tworów na dnie |
| 129 | `s-rog-dolny` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-hipokamp-przekroj` | – | – | Róg dolny – dwie skośne ściany |
| 130 | `s-rog-tylny` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 19 | do zrobienia | `p-hipokamp-przekroj` | – | – | Róg tylny – ostroga ptasia i obicie |
| 131 | `s-jadra-podstawne-podzial` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-jadra-podstawne-podzial` | – | – | Jądra podstawne – kto z kim |
| 132 | `s-cialo-prazkowane` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-komora-boczna-czesci` | – | – | Ciało prążkowane – podkowa jądra ogoniastego dookoła soczewkowatego |
| 133 | `s-przekroj-poziomy` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 36 | do zrobienia | `p-rog-przedni` | – | – | Przekrój poziomy przez jądra podstawne |
| 134 | `s-przekroj-czolowy-ciala-suteczkowate` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 49 | do zrobienia | `p-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-miedzymozgowia` | `s-przekroj-czolowy-miedzymozgowia` | Przekrój czołowy przez ciała suteczkowate |
| 135 | `s-przedmurze-i-torebki` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-przedmurze-i-torebki` | – | – | Od skorupy do wyspy – przedmurze między dwiema torebkami |
| 136 | `s-polaczenia-prazkowia` | kresomozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 28 | do zrobienia | `p-jadra-podstawne-podzial` | – | – | Połączenia prążkowia – obwód przez gałkę bladą i wzgórze |
| 137 | `s-uklad-pozapiramidowy` | kresomozgowie | Schemat połączeń | Schemat połączeń | 4 | średnia | 39 | do zrobienia | `p-uklad-pozapiramidowy` | – | – | Układ pozapiramidowy – ośrodki od kory po rdzeń kręgowy |
| 138 | `s-budowa-polkuli` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | `p-przedmurze-i-torebki` | – | – | Z czego zbudowana jest półkula – kora, istota biała, jądra, komora |
| 139 | `s-trzy-rodzaje-wlokien` | kresomozgowie | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 23 | do zrobienia | `p-trzy-rodzaje-wlokien` | – | – | Trzy rodzaje włókien – rzutowe, spoidłowe, kojarzeniowe |
| 140 | `s-peczki-kojarzeniowe` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 23 | do zrobienia | `p-osrodki-mowy` | – | – | Długie pęczki kojarzeniowe – sześć połączeń w jednej półkuli |
| 141 | `s-cialo-modzelowate` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 30 | do zrobienia | `p-cialo-modzelowate` | – | – | Ciało modzelowate – części i promienistość |
| 142 | `s-kresomozgowie-srodkowe` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | `p-cialo-modzelowate` | – | – | Kresomózgowie środkowe – mała część między półkulami |
| 143 | `s-torebka-wewnetrzna-czesci` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-torebka-wewnetrzna-czesci` | `s-torebka-wewnetrzna-drogi`, `s-torebka-somatotopia` | – | Torebka wewnętrzna – sześć części |
| 144 | `s-torebka-wewnetrzna-drogi` | kresomozgowie | Przekrój | Przekrój | 4 | średnia | 32 | do zrobienia | `p-torebka-wewnetrzna-czesci` | `s-torebka-wewnetrzna-czesci`, `s-torebka-somatotopia` | – | Torebka wewnętrzna – co którędy biegnie |
| 145 | `s-torebka-somatotopia` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-torebka-wewnetrzna-czesci` | `s-torebka-wewnetrzna-czesci`, `s-torebka-wewnetrzna-drogi` | – | Torebka wewnętrzna – kolejność części ciała |
| 146 | `s-miedzymozgowie-podzial` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 23 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Międzymózgowie – z czego się składa |
| 147 | `s-miedzymozgowie-od-dolu` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | `p-miedzymozgowie-od-dolu` | – | – | Międzymózgowie od dołu – ciała suteczkowate, guz z lejkiem, skrzyżowanie |
| 148 | `s-miedzymozgowie-od-gory` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 26 | do zrobienia | `p-miedzymozgowie-od-gory` | – | – | Międzymózgowie od góry – wzgórze i to, co na nim leży |
| 149 | `s-ciala-kolankowate` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-ciala-kolankowate` | – | – | Ciała kolankowate – boczne dla wzroku, przyśrodkowe dla słuchu |
| 150 | `s-wzgorze-blaszki` | miedzymozgowie | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-wzgorze-blaszki` | – | – | Blaszka rdzenna dzieli wzgórze – siedem grup jąder |
| 151 | `s-wzgorze-jadra` | miedzymozgowie | Tablica powierzchni | Mapa jąder | 4 | duża | 30 | do zrobienia | `p-wzgorze-jadra` | – | – | Jądra wzgórza – mapa |
| 152 | `s-wzgorze-wejscia-wyjscia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 4 | duża | 47 | do zrobienia | `p-ciala-kolankowate` | – | – | Co dochodzi do jąder wzgórza i dokąd one wysyłają |
| 153 | `s-wzgorze-i-kora` | miedzymozgowie | Tablica powierzchni | Mapa | 3 | średnia | 21 | do zrobienia | `p-wzgorze-jadra` | – | – | Jądro wzgórza i jego pole kory |
| 154 | `s-wzgorze-specyficzne` | miedzymozgowie | Tablica porównawcza | Tablica porównawcza | 2 | mała | 17 | do zrobienia | `p-wzgorze-specyficzne` | – | – | Jądra specyficzne i niespecyficzne |
| 155 | `s-komora-trzecia-sciany` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 27 | do zrobienia | `p-wzgorze-blaszki` | – | – | Komora trzecia – sześć ścian |
| 156 | `s-komora-trzecia-zachylki` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 23 | do zrobienia | `p-miedzymozgowie-od-dolu` | – | – | Zachyłki komory trzeciej – trzy z przodu, dwa z tyłu, szósty nie zawsze |
| 157 | `s-nadwzgorze` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-miedzymozgowie-od-gory` | – | – | Nadwzgórze – trójkąt uzdeczki, dwa spoidła i szyszynka |
| 158 | `s-nadwzgorze-polaczenia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 22 | do zrobienia | `p-nadwzgorze-polaczenia` | – | – | Jądra uzdeczki – prążek rdzenny wchodzi, pęczek tyłozgięty wychodzi |
| 159 | `s-podwzgorze-podzial` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 21 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Podwzgórze – trzy odcinki od przodu do tyłu, dwie części od środka do boku |
| 160 | `s-podwzgorze-jadra` | miedzymozgowie | Tablica powierzchni | Mapa jąder | 4 | duża | 31 | do zrobienia | `p-podwzgorze-jadra` | – | – | Jądra podwzgórza na ścianie komory trzeciej |
| 161 | `s-podwzgorze-dochodzace` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 23 | do zrobienia | `p-nadwzgorze-polaczenia` | – | – | Co dochodzi do podwzgórza |
| 162 | `s-podwzgorze-odprowadzajace` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-podwzgorze-odprowadzajace` | – | – | Dokąd wysyła podwzgórze |
| 163 | `s-cialo-suteczkowate` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | `p-podwzgorze-odprowadzajace` | – | – | Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa |
| 164 | `s-podwzgorze-czynnosci` | miedzymozgowie | Tablica powierzchni | Mapa | 3 | średnia | 20 | do zrobienia | `p-podwzgorze-jadra` | – | – | Co gdzie reguluje podwzgórze |
| 165 | `s-przysadka-plat-tylny` | miedzymozgowie | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-przysadka-plat-tylny` | – | – | Podwzgórze i płat tylny – dwa hormony jadą włóknami |
| 166 | `s-uklad-wrotny-przysadki` | miedzymozgowie | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-przysadka-plat-tylny` | – | – | Podwzgórze i płat przedni – hormony przez układ wrotny |
| 167 | `s-niskowzgorze` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 20 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Niskowzgórze warstwa po warstwie – między wzgórzem a odnogą mózgu |
| 168 | `s-przekroj-czolowy-miedzymozgowia` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 43 | do zrobienia | `p-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-ciala-suteczkowate` | Przekrój czołowy międzymózgowia – na wysokości ciał suteczkowatych |
| 169 | `s-podzial-drog` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 3 | mała | 29 | do zrobienia | `p-podzial-drog` | – | – | Drogi nerwowe – trzy grupy |
| 170 | `s-drogi-rdzenia-na-przekroju` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 46 | do zrobienia | `p-drogi-rdzenia-na-przekroju` | `s-trzy-sznury` | – | Przekrój rdzenia – która droga w którym sznurze |
| 171 | `s-drogi-czucia-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 32 | do zrobienia | `p-drogi-czucia-porownanie` | – | – | Trzy drogi z rdzenia w górę – do wzgórza, do opuszki, do móżdżku |
| 172 | `s-gdzie-krzyzuja-sie-drogi` | drogi-opony | Droga | Droga | 2 | duża | 22 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Trzy drogi, trzy miejsca skrzyżowania |
| 173 | `s-droga-rdzeniowo-wzgorzowa` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-droga-rdzeniowo-wzgorzowa` | – | – | Drogi rdzeniowo-wzgórzowe – ból i temperatura z boku, dotyk z przodu |
| 174 | `s-drogi-rdzeniowo-opuszkowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty |
| 175 | `s-drogi-rdzeniowo-mozdzkowe` | drogi-opony | Droga | Droga | 1 | średnia | 17 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Drogi rdzeniowo-móżdżkowe – tylna i przednia |
| 176 | `s-droga-czucia-z-twarzy` | drogi-opony | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-droga-rdzeniowo-wzgorzowa` | – | – | Czucie z twarzy – trzy neurony nerwu trójdzielnego |
| 177 | `s-droga-wzrokowa` | drogi-opony | Droga | Droga | 2 | duża | 28 | do zrobienia | `p-droga-rdzeniowo-wzgorzowa` | `s-droga-wzrokowa-uszkodzenia` | – | Droga wzrokowa – cztery neurony od siatkówki do kory |
| 178 | `s-droga-wzrokowa-uszkodzenia` | drogi-opony | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-droga-rdzeniowo-wzgorzowa` | `s-droga-wzrokowa` | – | Uszkodzona droga wzrokowa – co znika z pola widzenia |
| 179 | `s-droga-sluchowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-sluchowa` | – | – | Droga słuchowa – od ślimaka do zakrętów poprzecznych |
| 180 | `s-droga-smakowa` | drogi-opony | Droga | Droga | 1 | mała | 18 | do zrobienia | `p-droga-sluchowa` | – | – | Droga smakowa – trzy nerwy, jedno jądro |
| 181 | `s-droga-korowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 19 | gotowa jako wzór | – | – | – | Droga korowo-rdzeniowa – od kory do rogu przedniego |
| 182 | `s-dwa-neurony-ruchowe` | drogi-opony | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Neuron ośrodkowy i obwodowy – dwa ogniwa ruchu dowolnego |
| 183 | `s-piramidowe-a-pozapiramidowe` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | `p-podzial-drog` | – | – | Układ piramidowy i pozapiramidowy obok siebie |
| 184 | `s-drogi-pozapiramidowe` | drogi-opony | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-droga-sluchowa` | – | – | Sześć dróg z pnia do rdzenia |
| 185 | `s-tetnice-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 18 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice rdzenia – krew z góry i z boków |
| 186 | `s-tetnice-mozgowia-drzewko` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice mózgowia – z dwóch źródeł do wszystkich gałęzi |
| 187 | `s-kolo-tetnicze` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-kolo-tetnicze` | – | – | Koło tętnicze mózgu |
| 188 | `s-tetnica-przednia-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-kolo-tetnicze` | – | – | Tętnica przednia mózgu – łuk dokoła ciała modzelowatego |
| 189 | `s-tetnica-srodkowa-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-kolo-tetnicze` | – | – | Tętnica środkowa mózgu – z głębi bruzdy bocznej na powierzchnię |
| 190 | `s-tetnica-tylna-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-tetnica-tylna-mozgu` | – | – | Tętnica tylna mózgu – dokoła śródmózgowia do kory wzrokowej |
| 191 | `s-obszary-tetnic-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-tetnica-tylna-mozgu` | – | – | Trzy tętnice na trzech powierzchniach – kto co zaopatruje |
| 192 | `s-galezie-srodkowe-i-korowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | `p-galezie-srodkowe-i-korowe` | – | – | Dwa rodzaje gałęzi – w głąb do jąder i na powierzchnię do kory |
| 193 | `s-zyly-glebokie` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-zyly-glebokie` | – | – | Żyła wielka mózgu – z czego powstaje i dokąd uchodzi |
| 194 | `s-zatoki-uklad` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 22 | do zrobienia | `p-zyly-glebokie` | – | – | Zatoki opony twardej – grupa górna i dolna |
| 195 | `s-wypustki-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | `p-wypustki-opony-twardej` | – | – | Wypustki opony twardej – sierp, namiot, mniejszy sierp i przepona |
| 196 | `s-opony-mozgowia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 22 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Od skóry do kory – opony na szczycie głowy |
| 197 | `s-opony-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | `p-galezie-srodkowe-i-korowe` | – | – | Rdzeń w kanale kręgowym – opony i trzy przestrzenie |
| 198 | `s-opony-rdzen-a-mozgowie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 23 | do zrobienia | `p-podzial-drog` | – | – | Opony rdzenia i mózgowia – co się różni |
| 199 | `s-komory-uklad` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 23 | do zrobienia | `p-wypustki-opony-twardej` | – | – | Komory mózgowia – cztery komory i przejścia między nimi |
| 200 | `s-krazenie-plynu` | drogi-opony | Obieg | Obieg | 4 | duża | 22 | do zrobienia | `p-krazenie-plynu` | – | – | Płyn mózgowo-rdzeniowy – od splotów do ziarnistości |
| 201 | `s-odplyw-plynu` | drogi-opony | Przekrój | Przekrój | 2 | mała | 8 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Trzy drogi odpływu płynu |
| 202 | `s-zbiorniki` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Zbiorniki podpajęczynówkowe |
| 203 | `s-rdzen-w-calosci` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | `p-rdzen-w-calosci` | – | – | Rdzeń kręgowy w całości – dwa zgrubienia, stożek i nić |
| 204 | `s-neuromery-a-kregi` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 16 | do zrobienia | `p-neuromery-a-kregi` | `s-ogon-konski` | `s-ogon-konski` | Neuromery a kręgi – dlaczego dolne leżą tak wysoko |
| 205 | `s-rdzen-powierzchnia` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-rdzen-w-calosci` | – | – | Powierzchnia rdzenia – bruzdy, sznury i korzenie |
| 206 | `s-przekroj-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 35 | do zrobienia | `p-przekroj-rdzenia` | – | – | Przekrój rdzenia – rogi w środku, sznury dookoła |
| 207 | `s-jadra-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 28 | do zrobienia | `p-jadra-rdzenia` | – | – | Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy |
| 208 | `s-blaszki-istoty-szarej` | rdzen | Przekrój | Przekrój | 2 | mała | 24 | do zrobienia | `p-jadra-rdzenia` | – | – | Dziesięć blaszek – ta sama istota szara, inny podział |
| 209 | `s-rog-boczny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 20 | do zrobienia | `p-jadra-rdzenia` | – | – | Róg boczny – skąd wychodzi układ współczulny |
| 210 | `s-rdzen-na-czterech-poziomach` | rdzen | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-drogi-na-poziomach` | `s-drogi-na-poziomach` | Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju |
| 211 | `s-wejscie-korzenia-grzbietowego` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | `p-wejscie-korzenia-grzbietowego` | – | – | Dwie wiązki korzenia grzbietowego – tu rozchodzą się rodzaje czucia |
| 212 | `s-drogi-wlasne` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-przekroj-rdzenia` | – | – | Drogi własne rdzenia – pas tuż przy istocie szarej |
| 213 | `s-luk-odruchowy` | rdzen | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-luk-odruchowy` | – | – | Łuk odruchowy – prosty z dwóch neuronów, złożony z wielu |
| 214 | `s-pecherzyki-mozgowia` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 27 | do zrobienia | `p-pecherzyki-mozgowia` | – | – | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| 215 | `s-typy-neuronow` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 20 | do zrobienia | `p-pecherzyki-mozgowia` | – | – | Typy neuronów – cztery sposoby podziału |
| 216 | `s-mozdzek-od-gory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-mozdzek-od-gory` | – | – | Móżdżek od góry – płaciki, szczeliny, wcięcia |
| 217 | `s-mozdzek-od-dolu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 34 | do zrobienia | `p-mozdzek-od-gory` | – | – | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| 218 | `s-placiki-pary` | mozdzek | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 38 | do zrobienia | `p-placiki-pary` | `s-platy-mozdzku` | `s-platy-mozdzku` | Rozwinięty móżdżek – płacik robaka i jego para w półkuli |
| 219 | `s-mozdzek-trzy-czesci` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-mozdzek-trzy-czesci` | – | – | Móżdżek dawny, stary i nowy – z czym połączony i za co odpowiada |
| 220 | `s-mozdzek-uszkodzenie` | mozdzek | Tablica porównawcza | Tablica porównawcza | 2 | mała | 16 | do zrobienia | `p-mozdzek-uszkodzenie` | – | – | Uszkodzony móżdżek – równowaga, napięcie, współpraca mięśni |
| 221 | `s-robak-przekroj` | mozdzek | Przekrój | Przekrój | 4 | średnia | 33 | do zrobienia | `p-robak-przekroj` | `s-komora-czwarta-sciany` | `s-komora-czwarta-sciany` | Drzewo życia – robak przecięty pośrodku |
| 222 | `s-jadra-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-robak-przekroj` | – | – | Jądra móżdżku – cztery, od boku ku środkowi |
| 223 | `s-konary-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-mozdzek-trzy-czesci` | – | – | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| 224 | `s-komora-czwarta-sciany` | mozdzek | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `p-robak-przekroj` | `s-robak-przekroj` | `s-robak-przekroj` | Komora czwarta – namiot nad dołem równoległobocznym |
| 225 | `s-komora-czwarta-strop` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-komora-czwarta-strop` | – | – | Strop komory czwartej – z czego jest uszyty |
| 226 | `s-komora-czwarta-zachylki-otwory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 27 | do zrobienia | `p-komora-czwarta-strop` | – | – | Zachyłki i otwory komory czwartej – którędy wypływa płyn |
| 227 | `s-galka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-galka-przekroj` | – | – | Gałka oczna w przekroju – trzy błony i to, co w środku |
| 228 | `s-sciana-galki` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-galka-przekroj` | – | – | Ściana gałki – warstwa po warstwie, od twardówki do siatkówki |
| 229 | `s-rogowka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 18 | do zrobienia | `p-rogowka` | – | – | Rogówka – pięć warstw i jej brzeg |
| 230 | `s-przedni-odcinek` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-przedni-odcinek` | `s-ciecz-wodnista`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` | Komory oka – co je ogranicza |
| 231 | `s-ciecz-wodnista` | oko | Obieg | Obieg | 3 | średnia | 24 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek` | Ciecz wodnista – skąd się bierze i którędy odpływa |
| 232 | `s-cialo-rzeskowe` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | `p-cialo-rzeskowe` | – | – | Ciało rzęskowe – obrączka, wieniec i mięsień |
| 233 | `s-teczowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-cialo-rzeskowe` | – | – | Tęczówka – z przodu i w przekroju |
| 234 | `s-soczewka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 20 | do zrobienia | `p-rogowka` | – | – | Soczewka – powierzchnie i warstwy |
| 235 | `s-akomodacja` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek`, `s-kat-teczowkowo-rogowkowy` | Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt |
| 236 | `s-siatkowka-czesci` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-cialo-rzeskowe` | – | – | Siatkówka – część, która widzi, i część ślepa |
| 237 | `s-siatkowka-warstwy` | oko | Przekrój narządu | Przekrój narządu | 4 | duża | 23 | do zrobienia | `p-siatkowka-warstwy` | `s-plamka-w-przekroju` | `s-plamka-w-przekroju` | Dziesięć warstw siatkówki i trzy neurony |
| 238 | `s-dno-oka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-dno-oka` | – | – | Dno oka – tarcza, plamka i cztery gałęzie naczyń |
| 239 | `s-miesnie-galki` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 21 | do zrobienia | `p-dno-oka` | – | – | Mięśnie oka – skąd dokąd |
| 240 | `s-ruchy-galki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | średnia | 16 | do zrobienia | `p-ruchy-galki` | – | – | Który mięsień w którą stronę kieruje oko |
| 241 | `s-oczodol-przekroj-czolowy` | oko | Przekrój | Przekrój | 4 | duża | 30 | do zrobienia | `p-oczodol-przekroj-czolowy` | – | – | Oczodół w przekroju – co nad gałką, co obok, co pod nią |
| 242 | `s-miesnie-gladkie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 25 | do zrobienia | `p-ruchy-galki` | – | – | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| 243 | `s-powieka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-powieka-przekroj` | – | – | Powieka w przekroju – cztery warstwy i brzeg |
| 244 | `s-tarczka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-tarczka` | – | – | Tarczka – szkielet powieki |
| 245 | `s-spojowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 28 | do zrobienia | `p-rogowka` | – | – | Spojówka – trzy części i worek między nimi |
| 246 | `s-kat-przysrodkowy-oka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 16 | do zrobienia | `p-tarczka` | – | – | Kąt przyśrodkowy oka – fałd, mięsko, jeziorko i dwa punkty |
| 247 | `s-droga-lez` | oko | Obieg | Obieg | 3 | średnia | 25 | do zrobienia | `p-droga-lez` | – | – | Droga łez – z gruczołu do nosa |
| 248 | `s-naczynia-galki` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 24 | do zrobienia | `p-naczynia-galki` | – | – | Naczynia gałki ocznej – dwa osobne układy |
| 249 | `s-nerwy-w-galce` | oko | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-nerwy-w-galce` | – | – | Nerwy w gałce ocznej – czucie, zwężanie, rozszerzanie |
| 250 | `s-ucho-przekroj` | ucho | Przekrój narządu | Przekrój narządu | 4 | duża | 30 | do zrobienia | `p-ucho-przekroj` | – | – | Ucho w przekroju czołowym – zewnętrzne, środkowe, wewnętrzne |
| 251 | `s-malzowina-uszna` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | mała | 26 | do zrobienia | `p-malzowina-uszna` | – | – | Małżowina uszna od strony bocznej |
| 252 | `s-blona-bebenkowa-z-zewnatrz` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | mała | 26 | do zrobienia | `p-malzowina-uszna` | – | – | Błona bębenkowa od zewnątrz – części, ćwiartki, co prześwieca |
| 253 | `s-blona-bebenkowa-warstwy` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 18 | do zrobienia | `p-ucho-przekroj` | – | – | Trzy warstwy błony bębenkowej i dwa kierunki włókien |
| 254 | `s-jama-bebenkowa-szesc-scian` | ucho | Tablica powierzchni | Tablica powierzchni | 4 | duża | 41 | do zrobienia | `p-jama-bebenkowa-szesc-scian` | – | – | Jama bębenkowa – pudełko o sześciu ścianach |
| 255 | `s-jama-bebenkowa-sciana-przysrodkowa` | ucho | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 26 | do zrobienia | `p-jama-bebenkowa-szesc-scian` | – | – | Ściana przyśrodkowa jamy bębenkowej – wzgórek, dwa okienka, dwie wyniosłości |
| 256 | `s-jama-bebenkowa-sciana-boczna` | ucho | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 33 | do zrobienia | `p-jama-bebenkowa-sciana-boczna` | – | – | Ściana boczna jamy bębenkowej od środka |
| 257 | `s-jama-bebenkowa-przod-i-tyl` | ucho | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 30 | do zrobienia | `p-jama-bebenkowa-sciana-boczna` | – | – | Ściana przednia i tylna jamy bębenkowej |
| 258 | `s-jama-bebenkowa-strop-i-dno` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 23 | do zrobienia | `p-jama-bebenkowa-strop-i-dno` | – | – | Strop i dno jamy bębenkowej – mózg nad, żyła pod |
| 259 | `s-splot-bebenkowy` | ucho | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-splot-bebenkowy` | – | – | Nerw bębenkowy i splot na wzgórku – czucie jamy bębenkowej |
| 260 | `s-kosteczki-sluchowe` | ucho | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-malzowina-uszna` | – | – | Młoteczek, kowadełko, strzemiączko – części |
| 261 | `s-kosteczki-stawy-i-wiezadla` | ucho | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 30 | do zrobienia | `p-kosteczki-stawy-i-wiezadla` | – | – | Łańcuch kosteczek – dwa stawy i siedem umocowań |
| 262 | `s-miesnie-kosteczek` | ucho | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 21 | do zrobienia | `p-kosteczki-stawy-i-wiezadla` | – | – | Dwa mięśnie ucha środkowego – napinacz i strzemiączkowy |
| 263 | `s-trabka-sluchowa` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 20 | do zrobienia | `p-jama-bebenkowa-strop-i-dno` | `s-trabka-sluchowa-miesnie` | – | Trąbka słuchowa – od jamy bębenkowej do gardła |
| 264 | `s-trabka-sluchowa-miesnie` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-jama-bebenkowa-strop-i-dno` | `s-trabka-sluchowa` | – | Kto otwiera trąbkę słuchową |
| 265 | `s-blednik-kostny` | ucho | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 30 | do zrobienia | `p-blednik-kostny` | – | – | Błędnik kostny – przedsionek, trzy kanały, ślimak |
| 266 | `s-kanaly-polkoliste` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-blednik-kostny` | – | – | Trzy kanały półkoliste – trzy płaszczyzny, pięć ujść |
| 267 | `s-dno-przewodu-sluchowego-wewnetrznego` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 24 | do zrobienia | `p-dno-przewodu-sluchowego-wewnetrznego` | – | – | Dno przewodu słuchowego wewnętrznego – cztery pola i otwór pojedynczy |
| 268 | `s-blednik-bloniasty` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 28 | do zrobienia | `p-blednik-bloniasty` | – | – | Błędnik błoniasty – części i połączenia |
| 269 | `s-srodchlonka-i-przychlonka` | ucho | Obieg | Obieg | 3 | średnia | 27 | do zrobienia | `p-srodchlonka-i-przychlonka` | – | – | Śródchłonka i przychłonka – gdzie są, skąd, dokąd |
| 270 | `s-plamki-i-grzebienie` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-blednik-bloniasty` | – | – | Plamki i grzebienie – pięć czujników równowagi |
| 271 | `s-slimak-przekroj` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 26 | do zrobienia | `p-dno-przewodu-sluchowego-wewnetrznego` | – | – | Ślimak przecięty wzdłuż osi |
| 272 | `s-przewod-slimakowy` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 27 | do zrobienia | `p-dno-przewodu-sluchowego-wewnetrznego` | – | – | Jeden zakręt ślimaka – trójkąt przewodu ślimakowego |
| 273 | `s-receptory-skory` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-receptory-skory` | `s-receptory-co-odbieraja`, `s-skora-warstwy` | `s-skora-warstwy` | Receptory skóry – co leży w której warstwie |
| 274 | `s-receptory-co-odbieraja` | smak-wech | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-receptory-skory` | `s-receptory-skory`, `s-skora-warstwy` | – | Dotyk, ucisk, ciepło, zimno, ból – który receptor co odbiera |
| 275 | `s-czucie-glebokie` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-czucie-glebokie` | – | – | Czucie głębokie – gdzie leżą receptory |
| 276 | `s-wrzeciono-miesniowe` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | mała | 11 | do zrobienia | `p-czucie-glebokie` | – | – | Wrzeciono mięśniowe i wrzeciono ścięgna |
| 277 | `s-brodawki-jezyka` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | średnia | 12 | do zrobienia | `p-brodawki-jezyka` | – | – | Brodawki języka – które mają kubki i gdzie |
| 278 | `s-kubek-smakowy` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | mała | 9 | do zrobienia | `p-brodawki-jezyka` | – | – | Kubek smakowy – od otworka do włókna nerwu |
| 279 | `s-okolica-wechowa` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-brodawki-jezyka` | – | – | Okolica węchowa – od śluzu przez blaszkę sitową do opuszki |
| 280 | `s-skora-warstwy` | skora | Przekrój narządu | Przekrój narządu | 4 | średnia | 29 | do zrobienia | `p-receptory-skory` | `s-receptory-skory`, `s-receptory-co-odbieraja` | `s-receptory-skory`, `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory`, `s-skora-dwa-typy` | Skóra w przekroju – naskórek, skóra właściwa, tkanka podskórna |

### Fala 2 (206)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 281 | `o-nos-i-podniebienie` | obwodowy | Okolica 3D | 3d | 1 | mała | 31 | jest w postaci podstawowej | – | – | – | Jama nosowa i podniebienie |
| 282 | `o-kosc-skroniowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 50 | jest w postaci podstawowej | – | `o-ucho`, `o-jama-bebenkowa`, `o-blednik`, `o-trabka-sluchowa` | `o-jama-bebenkowa`, `o-blednik`, `o-ucho` | Kość skroniowa – nerwy VII i VIII, jama bębenkowa |
| 283 | `o-reka` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | – | – | Ręka |
| 284 | `o-tulow` | obwodowy | Okolica 3D | 3d | 3 | średnia | 44 | jest w postaci podstawowej | – | – | `o-rdzen-kregowy` | Tułów – nerwy rdzeniowe, międzyżebrowe i grzbiet |
| 285 | `o-miednica-i-krocze` | obwodowy | Okolica 3D | 3d | 4 | duża | 55 | jest w postaci podstawowej | – | – | – | Miednica i krocze – nerw sromowy i splot podbrzuszny dolny |
| 286 | `o-stopa` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | – | – | Stopa |
| 287 | `o-uklad-autonomiczny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 52 | jest w postaci podstawowej | – | – | – | Układ autonomiczny – pień współczulny i sploty od szyi do miednicy |
| 288 | `o-wyspa` | kresomozgowie | Okolica 3D | 3d | 2 | średnia | 29 | do zrobienia | – | – | – | Wyspa i wieczka – bruzda boczna otwarta |
| 289 | `o-wlokna-polkul` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 60 | do zrobienia | – | – | – | Istota biała – ciało modzelowate, spoidła i pęczki włókien |
| 290 | `o-komora-trzecia` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 49 | do zrobienia | – | – | – | Komora trzecia i nadwzgórze |
| 291 | `o-zyly-mozgowia` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 42 | do zrobienia | – | – | – | Żyły mózgowia – głębokie, powierzchowne i żyły móżdżku |
| 292 | `o-opony-i-naczynia-rdzenia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 42 | do zrobienia | – | – | `o-rdzen-kregowy` | Rdzeń w kanale kręgowym – opony, tętnice i żyły |
| 293 | `o-komory-i-zbiorniki` | drogi-opony | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | – | – | Komory, zbiorniki i droga płynu w przezroczystej głowie |
| 294 | `o-drogi-dlugie` | drogi-opony | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | – | `o-rdzen-kregowy` | Drogi nerwowe w szklanym mózgowiu i rdzeniu – po jednej |
| 295 | `o-drogi-zmyslow` | drogi-opony | Okolica 3D | 3d | 1 | mała | 30 | do zrobienia | – | – | – | Droga wzrokowa i słuchowa w szklanym mózgowiu |
| 296 | `o-wnetrze-rdzenia` | rdzen | Okolica 3D | 3d | 4 | duża | 55 | do zrobienia | – | – | `o-rdzen-kregowy` | Wnętrze rdzenia – słupy istoty szarej i drogi własne |
| 297 | `o-mozdzek-wnetrze` | mozdzek | Okolica 3D | 3d | 2 | średnia | 36 | do zrobienia | – | – | – | Wnętrze móżdżku – jądra, istota biała i trzy konary |
| 298 | `o-komora-czwarta` | mozdzek | Okolica 3D | 3d | 2 | mała | 34 | do zrobienia | – | – | – | Komora czwarta i jej strop |
| 299 | `o-powieki-i-lzy` | oko | Okolica 3D | 3d | 4 | duża | 69 | do zrobienia | – | – | – | Powieki i droga łez |
| 300 | `o-trabka-sluchowa` | ucho | Okolica 3D | 3d | 2 | średnia | 26 | do zrobienia | – | `o-ucho`, `o-jama-bebenkowa`, `o-blednik`, `o-kosc-skroniowa` | `o-ucho` | Trąbka słuchowa i mięśnie, które ją otwierają |
| 301 | `o-jezyk` | smak-wech | Okolica 3D | 3d | 1 | mała | 13 | do zrobienia | – | – | – | Język – gdzie jest smak |
| 302 | `o-skora` | skora | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | – | – | Skóra – klocek z rozsuwanymi warstwami |
| 303 | `s-ogon-konski` | obwodowy | Tablica powierzchni | Tablica powierzchni | 2 | mała | 20 | do zrobienia | `p-neuromery-a-kregi` | `s-neuromery-a-kregi` | `s-neuromery-a-kregi` | Trzydzieści jeden par i ogon koński |
| 304 | `s-segmenty` | obwodowy | Tablica porównawcza | Tablica porównawcza | 3 | mała | 85 | do zrobienia | `p-segmenty` | – | – | Linijka segmentów C1–Co1 – skąd wychodzi który nerw |
| 305 | `s-nerwy-miedzyzebrowe` | obwodowy | Przekrój | Przekrój | 3 | średnia | 20 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Nerwy międzyżebrowe – między mięśniami i do skóry |
| 306 | `s-galezie-grzbietowe` | obwodowy | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 15 | do zrobienia | `p-galezie-grzbietowe` | – | – | Gałęzie grzbietowe – kark, grzbiet, pośladek |
| 307 | `s-petla-szyjna` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 11 | do zrobienia | `p-petla-szyjna` | – | – | Pętla szyjna i nerw podjęzykowy |
| 308 | `s-nerw-przeponowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 12 | do zrobienia | `p-petla-szyjna` | – | – | Nerw przeponowy – od szyi do przepony |
| 309 | `s-nerw-pachowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 7 | do zrobienia | `p-petla-szyjna` | – | – | Nerw pachowy |
| 310 | `s-nerwy-reki` | obwodowy | Tablica powierzchni | Tablica powierzchni | 4 | duża | 37 | do zrobienia | `p-nerwy-reki` | – | – | Ręka – trzy nerwy i nerwy palców |
| 311 | `s-przekroje-konczyny-gornej` | obwodowy | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Ramię i przedramię w przekroju – gdzie leży nerw |
| 312 | `s-przejscia-konczyny-gornej` | obwodowy | Tablica powierzchni | Miejsca | 2 | mała | 14 | do zrobienia | `p-nerwy-reki` | – | – | Kończyna górna – ciasne miejsca, przez które idą nerwy |
| 313 | `s-ulozenie-reki` | obwodowy | Tablica porównawcza | Tablica porównawcza | 2 | mała | 7 | do zrobienia | `p-segmenty` | – | – | Ręka i łopatka po uszkodzeniu nerwu |
| 314 | `s-posladek` | obwodowy | Tablica powierzchni | Miejsca | 3 | średnia | 19 | do zrobienia | `p-galezie-grzbietowe` | – | – | Otwór nad- i podgruszkowy – co wychodzi na pośladek |
| 315 | `s-nerwy-stopy` | obwodowy | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 28 | do zrobienia | `p-nerwy-stopy` | – | – | Stopa – nerwy podeszwy, grzbietu i palców |
| 316 | `s-nerw-sromowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 18 | do zrobienia | `p-nerw-sromowy` | – | – | Nerw sromowy – krocze męskie i żeńskie |
| 317 | `s-przekroje-konczyny-dolnej` | obwodowy | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Udo i podudzie w przekroju – gdzie leży nerw |
| 318 | `s-przejscia-konczyny-dolnej` | obwodowy | Tablica powierzchni | Miejsca | 3 | średnia | 24 | do zrobienia | `p-galezie-grzbietowe` | – | – | Kończyna dolna – ciasne miejsca, przez które idą nerwy |
| 319 | `s-ulozenie-nogi` | obwodowy | Tablica porównawcza | Tablica porównawcza | 2 | mała | 7 | do zrobienia | `p-segmenty` | – | – | Kończyna dolna po uszkodzeniu nerwu |
| 320 | `s-dwanascie-nerwow` | obwodowy | Tablica porównawcza | Tablica porównawcza | 3 | mała | 34 | do zrobienia | `p-dwanascie-nerwow` | – | – | Dwanaście nerwów w jednej tablicy – skąd, którędy, dokąd |
| 321 | `s-szczelina-oczodolowa` | obwodowy | Przekrój | Przekrój | 3 | średnia | 24 | do zrobienia | `p-szczelina-oczodolowa` | – | – | Szczyt oczodołu – kto przez pierścień, kto obok |
| 322 | `s-otwor-szyjny` | obwodowy | Tablica powierzchni | Miejsca | 3 | średnia | 19 | do zrobienia | `p-nerwy-stopy` | – | – | Otwór szyjny – IX z przodu, X i XI z tyłu |
| 323 | `s-nerw-twarzowy-uszkodzenia` | obwodowy | Droga | Droga | 2 | średnia | 22 | do zrobienia | `p-nerw-twarzowy-uszkodzenia` | – | – | Nerw twarzowy – gdzie uszkodzony, co przestaje działać |
| 324 | `s-nerw-przedsionkowo-slimakowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 29 | do zrobienia | `p-nerw-sromowy` | – | – | Nerw przedsionkowo-ślimakowy (VIII) |
| 325 | `s-nerwy-krtani` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 18 | do zrobienia | `p-nerwy-krtani` | – | – | Nerwy krtani – górny, wsteczny prawy i lewy |
| 326 | `s-jezyk` | obwodowy | Mapa skóry | Mapa skóry | 3 | średnia | 25 | do zrobienia | `p-jezyk` | – | – | Język – czucie, smak i ruch |
| 327 | `s-nos` | obwodowy | Mapa skóry | Mapa skóry | 4 | średnia | 30 | do zrobienia | `p-nos` | – | – | Jama nosowa – ściana boczna i przegroda |
| 328 | `s-zeby-dziasla-podniebienie` | obwodowy | Mapa skóry | Narząd | 4 | średnia | 31 | do zrobienia | `p-nos` | – | – | Zęby, dziąsła i podniebienie |
| 329 | `s-gardlo-i-podniebienie` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 20 | do zrobienia | `p-nerwy-krtani` | – | – | Gardło i podniebienie miękkie – splot gardłowy |
| 330 | `s-ucho` | obwodowy | Przekrój narządu | Przekrój narządu | 4 | średnia | 35 | do zrobienia | `p-ucho` | – | – | Unerwienie ucha – czyj jest który kawałek |
| 331 | `s-miesnie-glowy-i-szyi` | obwodowy | Mapa skóry | Mapa mięśni | 4 | duża | 27 | do zrobienia | `p-jezyk` | – | – | Mięśnie głowy i szyi w kolorach nerwów |
| 332 | `s-dermatomy` | obwodowy | Mapa skóry | Mapa skóry | 3 | duża | 10 | do zrobienia | `p-dermatomy` | – | – | Dermatomy – skóra podzielona na segmenty |
| 333 | `s-sploty-na-aorcie` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-nerwy-krtani` | – | – | Od splotu trzewnego do miednicy |
| 334 | `s-czesc-przywspolczulna` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 25 | do zrobienia | `p-nerwy-krtani` | – | – | Część przywspółczulna – cztery nerwy głowy i kość krzyżowa |
| 335 | `s-czesc-srodscienna` | obwodowy | Przekrój | Przekrój | 2 | mała | 9 | do zrobienia | `p-szczelina-oczodolowa` | – | – | Część śródścienna – sploty w ścianie jelita |
| 336 | `s-narzady-dwa-uklady` | obwodowy | Tablica porównawcza | Tablica porównawcza | 2 | mała | 22 | do zrobienia | `p-dwanascie-nerwow` | – | – | Narząd po narządzie – co robi każda z dwóch części |
| 337 | `s-pecherz-moczowy` | obwodowy | Droga | Droga | 1 | średnia | 17 | do zrobienia | `p-nerw-twarzowy-uszkodzenia` | – | – | Pęcherz moczowy – zatrzymanie i opróżnienie |
| 338 | `s-pola-heada` | obwodowy | Mapa skóry | Mapa skóry | 2 | mała | 6 | do zrobienia | `p-dermatomy` | – | – | Pola Heada – gdzie na skórze odzywa się narząd |
| 339 | `s-pien-z-boku` | pien | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 28 | do zrobienia | `p-pien-z-boku` | – | – | Pień z boku – od odnogi mózgu do bruzdy za oliwką |
| 340 | `s-dol-co-pod-spodem` | pien | Tablica powierzchni | Mapa jąder | 3 | średnia | 26 | do zrobienia | `p-dol-co-pod-spodem` | – | – | Co leży pod dnem komory – pole po polu |
| 341 | `s-przekroj-skrzyzowanie-piramid` | pien | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `p-przekroj-skrzyzowanie-piramid` | – | – | Przekrój 1 – skrzyżowanie piramid |
| 342 | `s-przekroj-skrzyzowanie-wsteg` | pien | Przekrój | Przekrój | 2 | średnia | 27 | do zrobienia | `p-przekroj-skrzyzowanie-piramid` | – | – | Przekrój 2 – skrzyżowanie wstęg |
| 343 | `s-przekroj-mostu-srodkowy` | pien | Przekrój | Przekrój | 2 | średnia | 26 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Przekrój 5 – most na wysokości nerwu trójdzielnego |
| 344 | `s-przekroj-wzgorki-dolne` | pien | Przekrój | Przekrój | 2 | średnia | 28 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| 345 | `s-slupy-jader` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 27 | do zrobienia | `p-slupy-jader` | – | – | Zasada układu jąder – słupy ruchowe, pas przywspółczulny i pas czuciowy |
| 346 | `s-jadra-tablica` | pien | Tablica porównawcza | Tablica porównawcza | 3 | mała | 35 | do zrobienia | `p-jadra-tablica` | – | – | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra |
| 347 | `s-jadra-nerwu-okoruchowego` | pien | Tablica powierzchni | Mapa jąder | 2 | średnia | 17 | do zrobienia | `p-pien-z-boku` | – | – | Jądra nerwu okoruchowego – która grupa komórek dla którego mięśnia |
| 348 | `s-jadro-nerwu-bloczkowego` | pien | Droga | Droga | 1 | mała | 13 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| 349 | `s-jadra-nerwu-przedsionkowo-slimakowego` | pien | Tablica powierzchni | Mapa jąder | 3 | średnia | 24 | do zrobienia | `p-dol-co-pod-spodem` | – | – | Jądra nerwu VIII – ślimakowe i przedsionkowe |
| 350 | `s-jadro-nerwu-podjezykowego` | pien | Tablica powierzchni | Mapa jąder | 2 | średnia | 17 | do zrobienia | `p-dol-co-pod-spodem` | – | – | Jądro nerwu podjęzykowego i jego sąsiedzi |
| 351 | `s-skrzyzowania-pnia` | pien | Droga | Droga | 2 | średnia | 24 | do zrobienia | `p-skrzyzowania-pnia` | – | – | Co krzyżuje się w pniu i na jakiej wysokości |
| 352 | `s-odnoga-mozgu` | pien | Przekrój | Przekrój | 2 | średnia | 16 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Odnoga mózgu – kolejność dróg |
| 353 | `s-oliwka` | pien | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | `p-przekroj-skrzyzowanie-piramid` | – | – | Oliwka – pofałdowany woreczek i jego połączenia |
| 354 | `s-jadra-mostu` | pien | Droga | Droga | 2 | średnia | 24 | do zrobienia | `p-skrzyzowania-pnia` | – | – | Z kory do móżdżku – przesiadka w moście |
| 355 | `s-jadro-czerwienne` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 22 | do zrobienia | `p-jadro-czerwienne` | – | – | Jądro czerwienne – skąd dostaje i dokąd wysyła |
| 356 | `s-wzgorki` | pien | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 27 | do zrobienia | `p-jadra-tablica` | – | – | Wzgórki górne dla wzroku, dolne dla słuchu |
| 357 | `s-srodmozgowie-dwa-poziomy` | pien | Tablica porównawcza | Tablica porównawcza | 2 | mała | 20 | do zrobienia | `p-jadra-tablica` | – | – | Śródmózgowie na dwóch wysokościach – co się zmienia |
| 358 | `s-odruch-zrenicy` | pien | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Odruch źrenicy na światło – dlaczego zwężają się obie |
| 359 | `s-twor-siatkowaty-polaczenia` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 23 | do zrobienia | `p-jadro-czerwienne` | – | – | Twór siatkowaty – skąd dostaje i dokąd wysyła |
| 360 | `s-uklad-siatkowaty-pobudzajacy` | pien | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-skrzyzowania-pnia` | – | – | Układ siatkowaty pobudzający – jak budzi się kora |
| 361 | `s-osrodki-tworu-siatkowatego` | pien | Przekrój | Przekrój | 2 | średnia | 16 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Ośrodki w tworze siatkowatym – krążenie, oddech, sen, napięcie mięśni |
| 362 | `s-trzy-przekazniki` | pien | Tablica powierzchni | Mapa jąder | 2 | średnia | 17 | do zrobienia | `p-pien-z-boku` | – | – | Serotonina, noradrenalina, dopamina – gdzie są komórki i dokąd wysyłają |
| 363 | `s-powierzchnie-i-brzegi` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 13 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Półkula z trzech stron – powierzchnie, brzegi i bieguny |
| 364 | `s-plat-ciemieniowy` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 22 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| 365 | `s-plat-skroniowy` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 19 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat skroniowy – z boku, od góry i od spodu |
| 366 | `s-plat-potyliczny` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat potyliczny – klinek, zakręt językowaty i trzy zakręty z boku |
| 367 | `s-przekroj-posrodkowy` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 44 | do zrobienia | `p-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | Mózgowie przecięte pośrodku |
| 368 | `s-kora-wzrokowa` | kresomozgowie | Tablica powierzchni | Mapa | 2 | mała | 17 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora wzrokowa dokoła bruzdy ostrogowej |
| 369 | `s-kora-sluchowa` | kresomozgowie | Tablica powierzchni | Mapa | 2 | mała | 16 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora słuchowa – zakręty ukryte w bruździe bocznej |
| 370 | `s-kora-smakowa` | kresomozgowie | Tablica powierzchni | Mapa | 2 | mała | 12 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora smakowa – w wieczku, pod polem czucia twarzy |
| 371 | `s-warstwy-kory` | kresomozgowie | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | `p-warstwy-kory` | – | – | Sześć warstw kory – co która odbiera i wysyła |
| 372 | `s-podzialy-kory` | kresomozgowie | Tablica porównawcza | Tablica porównawcza | 2 | mała | 13 | do zrobienia | `p-podzialy-kory` | – | – | Pięć sposobów podziału kory na pola |
| 373 | `s-mapa-pol` | kresomozgowie | Tablica powierzchni | Mapa | 4 | duża | 27 | do zrobienia | `p-mapa-pol` | – | – | Mapa pól kory – numery i dziewięć okolic |
| 374 | `s-droga-wechowa` | kresomozgowie | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-droga-wechowa` | – | – | Droga węchowa – dwa neurony od nosa do kory |
| 375 | `s-krag-limbiczny` | kresomozgowie | Droga | Droga | 1 | mała | 17 | do zrobienia | `p-droga-wechowa` | – | – | Krąg limbiczny – z hipokampa z powrotem do hipokampa |
| 376 | `s-przegroda` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 29 | do zrobienia | `p-przegroda` | – | – | Przegroda – dwie blaszki między rogami przednimi |
| 377 | `s-polaczenia-hipokampa` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-polaczenia-hipokampa` | – | – | Połączenia hipokampa – cztery drogi |
| 378 | `s-cialo-migdalowate` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 21 | do zrobienia | `p-cialo-migdalowate` | – | – | Ciało migdałowate – dwie grupy jąder |
| 379 | `s-polaczenia-ciala-migdalowatego` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-polaczenia-hipokampa` | – | – | Połączenia ciała migdałowatego |
| 380 | `s-dno-komory-bocznej` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 4 | duża | 33 | do zrobienia | `p-dno-komory-bocznej` | – | – | Komory boczne od góry – po zdjęciu ciała modzelowatego |
| 381 | `s-splot-naczyniowkowy` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 26 | do zrobienia | `p-dno-komory-bocznej` | – | – | Splot naczyniówkowy komory bocznej – którędy wchodzi |
| 382 | `s-przekroj-czolowy-skrzyzowanie` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 34 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez skrzyżowanie wzrokowe i spoidło przednie |
| 383 | `s-przekroj-czolowy-rogi-przednie` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez rogi przednie |
| 384 | `s-unaczynienie-jader-i-torebki` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 19 | do zrobienia | `p-cialo-migdalowate` | – | – | Kto zaopatruje jądra podstawne i torebkę wewnętrzną |
| 385 | `s-spoidla` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 23 | do zrobienia | `p-przegroda` | – | – | Trzy spoidła – co łączy prawą półkulę z lewą |
| 386 | `s-promienistosci` | kresomozgowie | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-droga-wechowa` | – | – | Promienistość wzrokowa i słuchowa – od ciał kolankowatych do kory |
| 387 | `s-kolankowate-warstwy` | miedzymozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 9 | do zrobienia | `p-kolankowate-warstwy` | – | – | Sześć warstw ciała kolankowatego bocznego – które oko do której |
| 388 | `s-wzgorze-powierzchnie` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 21 | do zrobienia | `p-wzgorze-powierzchnie` | – | – | Wzgórze – dwa bieguny i cztery powierzchnie |
| 389 | `s-wzgorze-trzy-przekroje` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 24 | do zrobienia | `p-wzgorze-trzy-przekroje` | – | – | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |
| 390 | `s-wzgorze-czucie` | miedzymozgowie | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-wzgorze-czucie` | – | – | Czucie całego ciała we wzgórzu – twarz przyśrodkowo, noga bocznie |
| 391 | `s-wzgorze-ruch` | miedzymozgowie | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-wzgorze-czucie` | – | – | Ruch przez wzgórze – z gałki bladej i z móżdżku |
| 392 | `s-konary-wzgorza` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 30 | do zrobienia | `p-wzgorze-powierzchnie` | – | – | Cztery konary wzgórza – z torebki do płatów |
| 393 | `s-komora-trzecia-polaczenia` | miedzymozgowie | Obieg | Obieg | 2 | mała | 13 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Skąd płyn wpływa do komory trzeciej i dokąd wypływa |
| 394 | `s-komora-trzecia-strop` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-czesc-srodkowa-komory` | `s-czesc-srodkowa-komory` | – | Strop komory trzeciej – tkanka naczyniówkowa i splot |
| 395 | `s-szyszynka` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-szyszynka` | – | – | Szyszynka z bliska – na czym wisi |
| 396 | `s-przysadka-budowa` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-szyszynka` | – | – | Przysadka – dwa płaty z dwóch zawiązków |
| 397 | `s-przysadka-hormony` | miedzymozgowie | Tablica porównawcza | Tablica porównawcza | 2 | mała | 9 | do zrobienia | `p-przysadka-hormony` | – | – | Hormony przysadki – który płat, co pobudza, co go hamuje |
| 398 | `s-przysadka-sasiedztwo` | miedzymozgowie | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-szyszynka` | – | – | Przysadka w siodle tureckim – kto leży dookoła |
| 399 | `s-niskowzgorzowe-polaczenia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 16 | do zrobienia | `p-niskowzgorzowe-polaczenia` | – | – | Jądro niskowzgórzowe – z kim jest połączone |
| 400 | `s-pola-forela` | miedzymozgowie | Droga | Droga | 1 | mała | 15 | do zrobienia | `p-wzgorze-czucie` | – | – | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| 401 | `s-przekroj-czolowy-guz` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 29 | do zrobienia | `p-wzgorze-trzy-przekroje` | – | – | Przekrój czołowy przez guz popielaty – jądra podwzgórza dookoła komory |
| 402 | `s-miedzymozgowie-przekroj-posrodkowy` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 37 | do zrobienia | `p-przekroj-posrodkowy` | `s-przekroj-posrodkowy` | `s-przekroj-posrodkowy` | Międzymózgowie w przekroju pośrodkowym – wszystko z bliska |
| 403 | `s-tetnice-miedzymozgowia` | miedzymozgowie | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 35 | do zrobienia | `p-tetnice-miedzymozgowia` | – | – | Tętnice międzymózgowia – która część z której gałęzi |
| 404 | `s-somatotopia-rdzenia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Kto leży na brzegu – kolejność części ciała w drogach rdzenia |
| 405 | `s-droga-wzrokowa-odwzorowanie` | drogi-opony | Droga | Droga | 1 | średnia | 13 | do zrobienia | `p-droga-wzrokowa-odwzorowanie` | – | – | Cztery ćwiartki siatkówki – gdzie są w nerwie, paśmie, ciele kolankowatym i korze |
| 406 | `s-wzrokowe-drogi-odruchowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-droga-wzrokowa-odwzorowanie` | – | – | Odgałęzienia drogi wzrokowej – cztery drogi, które nie idą do kory |
| 407 | `s-droga-przedsionkowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga przedsionkowa – od błędnika w pięć stron |
| 408 | `s-drogi-zmyslow-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 18 | do zrobienia | `p-drogi-zmyslow-porownanie` | – | – | Wzrok i słuch – ten sam plan, inne przystanki |
| 409 | `s-wspolna-droga-koncowa` | drogi-opony | Schemat połączeń | Schemat połączeń | 2 | mała | 18 | do zrobienia | `p-wspolna-droga-koncowa` | – | – | Wspólna droga końcowa – wszystkie rozkazy przez jedną komórkę |
| 410 | `s-droga-czerwienno-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga czerwienno-rdzeniowa |
| 411 | `s-drogi-siatkowo-rdzeniowe` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-przedsionkowa` | – | – | Drogi siatkowo-rdzeniowe – jedna pobudza, druga hamuje |
| 412 | `s-droga-przedsionkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| 413 | `s-tetnice-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Wnętrze rdzenia – gałęzie środkowe i obwodowe |
| 414 | `s-zyly-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 13 | do zrobienia | `p-zyly-rdzenia` | – | – | Żyły rdzenia – z istoty szarej do splotów w kanale |
| 415 | `s-tetnice-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | `p-tetnice-mozdzku` | – | – | Trzy tętnice móżdżku |
| 416 | `s-zyly-powierzchowne` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 14 | do zrobienia | `p-zyly-powierzchowne` | – | – | Żyły powierzchowne mózgu – górne, dolne i dwie zespalające |
| 417 | `s-zyla-podstawna` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 13 | do zrobienia | `p-zyly-powierzchowne` | – | – | Żyła podstawna i koło żylne mózgu |
| 418 | `s-odplyw-zylny` | drogi-opony | Obieg | Obieg | 2 | średnia | 17 | do zrobienia | `p-odplyw-zylny` | – | – | Od kory do żyły szyjnej – którędy wraca krew |
| 419 | `s-zatoki-w-oponie` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | `p-zyly-powierzchowne` | – | – | Zatoki na swoich miejscach – w sierpie, namiocie i na podstawie czaszki |
| 420 | `s-splyw-zatok` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 8 | do zrobienia | `p-zyly-rdzenia` | – | – | Spływ zatok – co wpada, co wypada |
| 421 | `s-naczynia-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 12 | do zrobienia | `p-tetnice-mozdzku` | – | – | Tętnice opony twardej – trzy wejścia do czaszki |
| 422 | `s-ziarnistosci` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-ziarnistosci` | – | – | Ziarnistość pajęczynówki z bliska – cztery warstwy |
| 423 | `s-worek-oponowy` | drogi-opony | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-ziarnistosci` | – | – | Dolny koniec – gdzie kończy się rdzeń, gdzie worek |
| 424 | `s-wiezadlo-zabkowane` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-tetnice-mozdzku` | – | – | Więzadło ząbkowane – jak wisi rdzeń |
| 425 | `s-naklucia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-ziarnistosci` | – | – | Dwa nakłucia – lędźwiowe i podpotyliczne, warstwa po warstwie |
| 426 | `s-przestrzenie-okolonaczyniowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 7 | do zrobienia | `p-ziarnistosci` | – | – | Naczynie wchodzi do mózgu – płaszcz z płynu dokoła tętniczki |
| 427 | `s-sploty-naczyniowkowe` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| 428 | `s-jadra-rogu-przedniego` | rdzen | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-jadra-rogu-przedniego` | – | – | Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi |
| 429 | `s-rog-tylny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-jadra-rogu-przedniego` | – | – | Róg tylny z bliska – warstwa po warstwie |
| 430 | `s-komorki-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 15 | do zrobienia | `p-komorki-rdzenia` | – | – | Trzy rodzaje komórek rdzenia – dokąd idzie ich akson |
| 431 | `s-trzy-sznury` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | mała | 30 | do zrobienia | `p-drogi-rdzenia-na-przekroju` | `s-drogi-rdzenia-na-przekroju` | – | Trzy sznury – co biegnie w górę, co w dół, co zostaje w rdzeniu |
| 432 | `s-uklad-wlasny-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | `p-komorki-rdzenia` | – | – | Układ własny – jak jeden korzeń porusza kilka segmentów |
| 433 | `s-osrodki-autonomiczne-rdzenia` | rdzen | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | `p-osrodki-autonomiczne-rdzenia` | – | – | Ośrodki autonomiczne – który segment dla którego narządu |
| 434 | `s-podzial-ukladu-nerwowego` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | `p-podzial-ukladu-nerwowego` | – | – | Podział układu nerwowego – ośrodkowy, obwodowy, autonomiczny |
| 435 | `s-od-jadra-do-drogi` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 12 | do zrobienia | `p-podzial-ukladu-nerwowego` | – | – | Jądro, pole, blaszka, pęczek, droga – co jest czym |
| 436 | `s-mozdzek-polozenie` | mozdzek | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-mozdzek-polozenie` | – | – | Móżdżek w tylnym dole czaszki – co go otacza |
| 437 | `s-mozdzek-od-przodu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 28 | do zrobienia | `p-mozdzek-od-przodu` | – | – | Móżdżek od przodu, odcięty od pnia – przecięte konary i zasłony |
| 438 | `s-platy-mozdzku` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | mała | 31 | do zrobienia | `p-placiki-pary` | `s-placiki-pary` | `s-placiki-pary` | Cztery płaty móżdżku – trzy trzonu i jeden osobny |
| 439 | `s-trzy-pasy-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 25 | do zrobienia | `p-trzy-pasy-mozdzku` | – | – | Trzy pasy kory – każdy ma swoje jądro i swój cel |
| 440 | `s-kora-mozdzku-warstwy` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-kora-mozdzku-warstwy` | `s-kora-mozdzku-obwod` | – | Kora móżdżku – trzy warstwy i ich komórki |
| 441 | `s-kora-mozdzku-obwod` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-kora-mozdzku-warstwy` | `s-kora-mozdzku-warstwy` | – | Jak działa kora móżdżku – dwa wejścia, jedno wyjście |
| 442 | `s-drogi-domozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 44 | do zrobienia | `p-drogi-domozdzkowe` | – | – | Co wchodzi do móżdżku – siedem dróg starych, dwie nowe |
| 443 | `s-drogi-odmozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 29 | do zrobienia | `p-trzy-pasy-mozdzku` | – | – | Co wychodzi z móżdżku – konarem dolnym i górnym |
| 444 | `s-splot-komory-czwartej` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | `p-mozdzek-od-przodu` | – | – | Splot naczyniówkowy komory czwartej – litera T |
| 445 | `s-twardowka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 20 | do zrobienia | `p-twardowka` | – | – | Twardówka z zewnątrz – gdzie jest gruba, a gdzie ma otwory |
| 446 | `s-galka-osie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-galka-osie` | – | – | Bieguny, równik i osie gałki |
| 447 | `s-cialo-szkliste` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-galka-osie` | – | – | Ciało szkliste – do czego się przyczepia |
| 448 | `s-kat-teczowkowo-rogowkowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-akomodacja` | `s-akomodacja`, `s-przedni-odcinek` | Kąt tęczówkowo-rogówkowy z bliska |
| 449 | `s-czopki-i-preciki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-czopki-i-preciki` | – | – | Czopki i pręciki – czym się różnią i gdzie są |
| 450 | `s-plamka-w-przekroju` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-siatkowka-warstwy` | `s-siatkowka-warstwy` | `s-siatkowka-warstwy` | Dołek środkowy w przekroju – dlaczego widzi najostrzej |
| 451 | `s-tarcza-nerwu` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-tarcza-nerwu` | – | – | Początek nerwu wzrokowego – tarcza, blaszka sitowa, pochewki |
| 452 | `s-przyczepy-miesni` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | `p-twardowka` | – | – | Linie przyczepów na gałce |
| 453 | `s-oczodol-powiezie` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | `p-tarcza-nerwu` | – | – | Osłony oczodołu – okostna, przegroda, pochewka gałki i tłuszcz |
| 454 | `s-brzeg-powieki` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 22 | do zrobienia | `p-brzeg-powieki` | – | – | Brzeg powieki z bliska |
| 455 | `s-otwieranie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 20 | do zrobienia | `p-czopki-i-preciki` | – | – | Kto podnosi powiekę, a kto ją zamyka |
| 456 | `s-naczynia-powiek` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 20 | do zrobienia | `p-naczynia-powiek` | – | – | Tętnice powiek i spojówki – dwa łuki i dwie grupy gałązek |
| 457 | `s-gruczol-lzowy-polozenie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-brzeg-powieki` | – | – | Gruczoł łzowy – gdzie leży i co go dzieli |
| 458 | `s-woreczek-lzowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | `p-brzeg-powieki` | – | – | Kanaliki, woreczek i przewód nosowo-łzowy |
| 459 | `s-tetnica-oczna` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 26 | do zrobienia | `p-naczynia-powiek` | – | – | Tętnica oczna i jej gałęzie |
| 460 | `s-droga-dzwieku` | ucho | Obieg | Obieg | 3 | średnia | 27 | do zrobienia | `p-droga-dzwieku` | – | – | Jak dźwięk dochodzi do narządu spiralnego |
| 461 | `s-chrzastka-malzowiny` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | mała | 21 | do zrobienia | `p-chrzastka-malzowiny` | `s-miesnie-malzowiny` | `s-miesnie-malzowiny` | Chrząstka ucha z obu stron |
| 462 | `s-przewod-sluchowy-zewnetrzny` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 20 | do zrobienia | `p-przewod-sluchowy-zewnetrzny` | – | – | Przewód słuchowy zewnętrzny – dwie części, dwa zgięcia, sąsiedzi |
| 463 | `s-blona-bebenkowa-naczynia-i-nerwy` | ucho | Tablica porównawcza | Tablica porównawcza | 2 | mała | 17 | do zrobienia | `p-blona-bebenkowa-naczynia-i-nerwy` | – | – | Błona bębenkowa – naczynia i nerwy z dwóch stron |
| 464 | `s-jama-bebenkowa-pietra` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 23 | do zrobienia | `p-jama-bebenkowa-pietra` | – | – | Trzy piętra jamy bębenkowej |
| 465 | `s-okienka-ucha` | ucho | Tablica porównawcza | Tablica porównawcza | 2 | mała | 15 | do zrobienia | `p-blona-bebenkowa-naczynia-i-nerwy` | – | – | Dwa okienka – co je zamyka i dokąd prowadzą |
| 466 | `s-faldy-i-zachylki-jamy-bebenkowej` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-przewod-sluchowy-zewnetrzny` | – | – | Fałdy błony śluzowej i zachyłki błony bębenkowej |
| 467 | `s-trabka-dziecko-i-dorosly` | ucho | Tablica porównawcza | Tablica porównawcza | 2 | mała | 11 | do zrobienia | `p-blona-bebenkowa-naczynia-i-nerwy` | – | – | Trąbka słuchowa dziecka i dorosłego |
| 468 | `s-kanal-miesniowo-trabkowy` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-jama-bebenkowa-pietra` | – | – | Kanał mięśniowo-trąbkowy – dwa piętra |
| 469 | `s-jama-sutkowa` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 17 | do zrobienia | `p-jama-bebenkowa-pietra` | – | – | Jama sutkowa i komórki – sześć ścian i ich sąsiedzi |
| 470 | `s-przedsionek-blednika` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | `p-przedsionek-blednika` | – | – | Przedsionek od środka – dwa zachyłki i to, co się w nim otwiera |
| 471 | `s-blednik-co-w-czym` | ucho | Tablica porównawcza | Tablica porównawcza | 2 | mała | 24 | do zrobienia | `p-blona-bebenkowa-naczynia-i-nerwy` | – | – | Co w czym – błędnik kostny i błoniasty obok siebie |
| 472 | `s-narzad-spiralny` | ucho | Przekrój narządu | Przekrój narządu | 4 | duża | 29 | do zrobienia | `p-przedsionek-blednika` | – | – | Narząd spiralny – komórki słuchowe i ich podpory |
| 473 | `s-tetnice-ucha` | ucho | Drzewko naczyń | Drzewko naczyń | 4 | średnia | 35 | do zrobienia | `p-tetnice-ucha` | – | – | Skąd krew ma ucho – trzy części, trzy zestawy tętnic |
| 474 | `s-cialka-czuciowe-z-bliska` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | średnia | 12 | do zrobienia | `p-cialka-czuciowe-z-bliska` | – | – | Ciałka czuciowe z bliska – co jest w torebce |
| 475 | `s-zatoka-i-klebek-szyjny` | smak-wech | Tablica powierzchni | Tablica powierzchni | 2 | mała | 11 | do zrobienia | `p-zatoka-i-klebek-szyjny` | – | – | Zatoka i kłębek szyjny – ciśnienie i skład krwi |
| 476 | `s-skad-impuls` | smak-wech | Tablica porównawcza | Tablica porównawcza | 2 | mała | 17 | do zrobienia | `p-skad-impuls` | – | – | Gdzie zaczyna się impuls – węch, smak, słuch, wzrok, dotyk |
| 477 | `s-naskorek-warstwy` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 14 | do zrobienia | `p-naskorek-warstwy` | – | – | Naskórek – pięć warstw od dna do powierzchni |
| 478 | `s-skora-dwa-typy` | skora | Tablica porównawcza | Tablica porównawcza | 2 | mała | 13 | do zrobienia | `p-skora-dwa-typy` | – | `s-skora-warstwy` | Dwa typy skóry – tułów i dłoń |
| 479 | `s-rzezba-skory` | skora | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 10 | do zrobienia | `p-rzezba-skory` | – | – | Listewki i bruzdy – skąd bierze się odcisk palca |
| 480 | `s-skora-naczynia` | skora | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-naskorek-warstwy` | – | `s-skora-warstwy` | Naczynia skóry – trzy piętra tętnic, dwa piętra żył |
| 481 | `s-gruczoly-skory` | skora | Tablica porównawcza | Tablica porównawcza | 2 | średnia | 13 | do zrobienia | `p-skora-dwa-typy` | – | `s-skora-warstwy` | Trzy rodzaje gruczołów skóry – potowy, wielki kłębkowaty, łojowy |
| 482 | `s-sutek-przekroj` | skora | Przekrój narządu | Przekrój narządu | 2 | średnia | 14 | do zrobienia | `p-sutek-przekroj` | – | – | Gruczoł sutkowy – od żebra do brodawki |
| 483 | `s-sutek-naczynia` | skora | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 11 | do zrobienia | `p-sutek-naczynia` | – | – | Sutek – trzy źródła krwi, cztery drogi chłonki |
| 484 | `s-wlos-przekroj` | skora | Przekrój narządu | Przekrój narządu | 3 | średnia | 19 | do zrobienia | `p-naskorek-warstwy` | – | `s-skora-warstwy` | Włos w skórze – mieszek, gruczoł łojowy, mięsień przywłosowy |
| 485 | `s-paznokiec-przekroj` | skora | Przekrój narządu | Przekrój narządu | 2 | średnia | 16 | do zrobienia | `p-sutek-przekroj` | – | – | Paznokieć w przekroju – korzeń, podłoże, zatoka |
| 486 | `s-paznokiec-z-gory` | skora | Tablica powierzchni | Tablica powierzchni | 2 | mała | 9 | do zrobienia | `p-rzezba-skory` | – | – | Paznokieć z góry – co widać na palcu |

### Fala 3 (51)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 487 | `s-przekroj-nerwu` | obwodowy | Przekrój | Przekrój | 2 | mała | 4 | do zrobienia | `p-przekroj-nerwu` | – | – | Nerw w przekroju – osłonki i pęczki |
| 488 | `s-porownanie-konczyn` | obwodowy | Tablica porównawcza | Tablica porównawcza | 2 | mała | 23 | do zrobienia | `p-porownanie-konczyn` | – | – | Kończyna górna i dolna obok siebie |
| 489 | `s-nerwy-stawow` | obwodowy | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 27 | do zrobienia | `p-porownanie-konczyn` | – | – | Nerwy czterech dużych stawów |
| 490 | `s-nerwy-wechowe` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 6 | do zrobienia | `p-nerwy-wechowe` | – | – | Nerwy węchowe (I) |
| 491 | `s-opona-twarda` | obwodowy | Mapa skóry | Narząd | 2 | mała | 13 | do zrobienia | `p-opona-twarda` | – | – | Opona twarda – skąd ma czucie |
| 492 | `s-przepona-oplucna-otrzewna` | obwodowy | Mapa skóry | Narząd | 2 | średnia | 15 | do zrobienia | `p-opona-twarda` | – | – | Przepona, opłucna, osierdzie i otrzewna |
| 493 | `s-skora-calego-ciala` | obwodowy | Mapa skóry | Mapa skóry | 4 | duża | 43 | do zrobienia | `p-opona-twarda` | – | – | Skóra całego ciała – nerwy z przodu i z tyłu |
| 494 | `s-sploty-klatki` | obwodowy | Splot | Splot | 2 | średnia | 21 | do zrobienia | `p-sploty-klatki` | – | – | Splot płucny, przełykowy i aortowy |
| 495 | `s-przekroj-mostu-gorny` | pien | Przekrój | Przekrój | 2 | średnia | 20 | do zrobienia | `p-przekroj-mostu-gorny` | – | – | Przekrój 6 – górny brzeg mostu |
| 496 | `s-z-rdzenia-do-rdzenia-przedluzonego` | pien | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 23 | do zrobienia | `p-z-rdzenia-do-rdzenia-przedluzonego` | – | – | Od rdzenia kręgowego do rdzenia przedłużonego – jak istota szara rozpada się na jądra |
| 497 | `s-wodociag` | pien | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-wodociag` | – | – | Wodociąg mózgu – co łączy i co leży dokoła |
| 498 | `s-pien-a-uklad-limbiczny` | pien | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | `p-pien-a-uklad-limbiczny` | – | – | Śródmózgowie i układ limbiczny – co je łączy |
| 499 | `s-strefy-tetnic-pnia` | pien | Przekrój | Przekrój | 4 | średnia | 43 | do zrobienia | `p-wodociag` | – | – | Który kawałek przekroju zaopatruje która tętnica |
| 500 | `s-zespoly-uszkodzen-pnia` | pien | Przekrój | Przekrój | 4 | duża | 31 | do zrobienia | `p-przekroj-mostu-gorny` | – | – | Uszkodzenia pnia – nerw po tej samej stronie, kończyny po przeciwnej |
| 501 | `s-zakret-i-bruzda` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 9 | do zrobienia | `p-zakret-i-bruzda` | – | – | Zakręt i bruzda w przekroju – kora ukryta w głębi |
| 502 | `s-prazki-kory` | kresomozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | `p-prazki-kory` | – | – | Prążki i promienie – włókna w korze |
| 503 | `s-kora-nowa-stara-dawna` | kresomozgowie | Tablica powierzchni | Mapa | 2 | mała | 23 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Kora nowa, stara i dawna – gdzie która leży |
| 504 | `s-opuszka-wechowa` | kresomozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-prazki-kory` | – | – | Opuszka węchowa – pięć warstw i kłębuszek |
| 505 | `s-zakrety-pod-platem` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 16 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Pod płatem ciała modzelowatego – gdzie kończy się pas dośrodkowy |
| 506 | `s-hak` | kresomozgowie | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Hak zakrętu hipokampa z bliska |
| 507 | `s-srodek-polowalny` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | `p-zakret-i-bruzda` | – | – | Środek półowalny – cięcie nad ciałem modzelowatym |
| 508 | `s-wzgorze-srodek` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-wzgorze-srodek` | – | – | Małe jądra: przy komorze, w blaszce i na obrzeżu |
| 509 | `s-wzgorze-uszkodzenie` | miedzymozgowie | Tablica porównawcza | Tablica porównawcza | 2 | mała | 9 | do zrobienia | `p-wzgorze-uszkodzenie` | – | – | Uszkodzone wzgórze – które jądro, jaki objaw |
| 510 | `s-narzady-podwysciolkowe` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 9 | do zrobienia | `p-wzgorze-srodek` | – | – | Małe narządy pod wyściółką komór |
| 511 | `s-drogi-rdzeniowe-krotsze` | drogi-opony | Droga | Droga | 1 | mała | 15 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| 512 | `s-droga-pokrywowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 9 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Droga pokrywowo-rdzeniowa |
| 513 | `s-droga-oliwkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Droga oliwkowo-rdzeniowa i jej sąsiadka w drugą stronę |
| 514 | `s-drogi-autonomiczne` | drogi-opony | Droga | Droga | 1 | mała | 12 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Rozkazy dla narządów wewnętrznych – z pnia i podwzgórza do rdzenia |
| 515 | `s-zyly-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-zyly-mozdzku` | – | – | Żyły móżdżku – trzy grupy i ich zatoki |
| 516 | `s-poziom-uszkodzenia` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-poziom-uszkodzenia` | – | – | Im wyżej, tym więcej – przecięcie rdzenia na czterech wysokościach |
| 517 | `s-kanal-srodkowy` | rdzen | Przekrój | Przekrój | 2 | mała | 13 | do zrobienia | `p-kanal-srodkowy` | – | – | Kanał środkowy – od komory czwartej do nici końcowej |
| 518 | `s-drogi-na-poziomach` | rdzen | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | Te same drogi na czterech poziomach – co ubywa ku dołowi |
| 519 | `s-wlokna-zstepujace-sznura-tylnego` | rdzen | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-kanal-srodkowy` | – | – | Przecinek, pasek, owal, trójkąt – włókna zstępujące sznura tylnego |
| 520 | `s-petla-gamma` | rdzen | Droga | Droga | 1 | mała | 17 | do zrobienia | `p-petla-gamma` | – | – | Mięsień i dwie komórki ruchowe – alfa kurczy, gamma napina czujnik |
| 521 | `s-mozdzek-pola-czucia` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-mozdzek-pola-czucia` | – | – | Dwie mapy ciała na korze móżdżku |
| 522 | `s-jadro-zebate` | mozdzek | Przekrój | Przekrój | 2 | mała | 12 | do zrobienia | `p-jadro-zebate` | – | – | Jądro zębate z bliska – woreczek z wnęką |
| 523 | `s-konar-srodkowy-peczki` | mozdzek | Schemat połączeń | Schemat połączeń | 2 | mała | 12 | do zrobienia | `p-konar-srodkowy-peczki` | – | – | Trzy pęczki konaru środkowego |
| 524 | `s-drogi-wlasne-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-jadro-zebate` | – | – | Drogi własne – włókna, które nie wychodzą z móżdżku |
| 525 | `s-plamka-slepa` | oko | Droga | Droga | 1 | mała | 8 | do zrobienia | `p-plamka-slepa` | – | – | Plamka ślepa – czego nie widzi jedno oko |
| 526 | `s-zyly-oczne` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 15 | do zrobienia | `p-zyly-oczne` | – | – | Dokąd odpływa krew z oka |
| 527 | `s-miesnie-malzowiny` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | mała | 22 | do zrobienia | `p-chrzastka-malzowiny` | `s-chrzastka-malzowiny` | `s-chrzastka-malzowiny` | Mięśnie i więzadła małżowiny |
| 528 | `s-blednik-na-powierzchni-piramidy` | ucho | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 16 | do zrobienia | `p-blednik-na-powierzchni-piramidy` | – | – | Gdzie błędnik widać na powierzchni kości |
| 529 | `s-slimak-rozwiniety` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 15 | do zrobienia | `p-slimak-rozwiniety` | – | – | Ślimak rozwinięty – wysokie tony u podstawy, niskie u szczytu |
| 530 | `s-naczynia-blednika` | ucho | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 27 | do zrobienia | `p-naczynia-blednika` | – | – | Naczynia błędnika – jedna tętnica, trzy drogi żył |
| 531 | `s-skora-bruzdy-szwy-kaletki` | skora | Mapa skóry | Mapa skóry | 2 | średnia | 14 | do zrobienia | `p-skora-bruzdy-szwy-kaletki` | – | – | Nazwane miejsca skóry – bruzdy, szwy, dołek i kaletki |
| 532 | `s-linie-napiecia` | skora | Mapa skóry | Mapa skóry | 2 | mała | 6 | do zrobienia | `p-skora-bruzdy-szwy-kaletki` | – | – | Linie napięcia skóry – którędy ciąć |
| 533 | `s-skora-cieplo` | skora | Obieg | Obieg | 2 | mała | 9 | do zrobienia | `p-skora-cieplo` | – | – | Ciepło i zimno – jak skóra przestawia krew |
| 534 | `s-gruczoly-skory-miejsca` | skora | Mapa skóry | Mapa skóry | 2 | mała | 10 | do zrobienia | `p-skora-bruzdy-szwy-kaletki` | – | – | Gruczoły skóry, które mają własne nazwy – gdzie leżą |
| 535 | `s-wlos-oslonki` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 13 | do zrobienia | `p-wlos-oslonki` | – | – | Włos w poprzek – dziewięć osłonek od rdzenia do torebki |
| 536 | `s-cykl-wlosa` | skora | Tablica porównawcza | Tablica porównawcza | 2 | mała | 6 | do zrobienia | `p-cykl-wlosa` | – | – | Cykl włosa – wzrost, zanik, spoczynek |
| 537 | `s-wlosy-rodzaje` | skora | Mapa skóry | Mapa skóry | 2 | mała | 13 | do zrobienia | `p-skora-bruzdy-szwy-kaletki` | – | – | Rodzaje włosów i kierunki, w których rosną |
