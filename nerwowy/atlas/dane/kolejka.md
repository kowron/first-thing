# Kolejka budowy scen atlasu

Plik generowany: `python3 narzedzia/kolejka.py` (z katalogu atlasu). Nie poprawiać ręcznie. Pełne dane: `kolejka.json`; niezgodności do rewizji: `kolejka_uwagi.md`.

**462 pozycji: 54 okolic 3D i 408 schematów.** Gotowe jako wzór: 3; okolice w postaci podstawowej: 21; do zrobienia od początku: 438.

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
| **suma wpisów w plikach** | 54 | 424 | 478 |
| powtórki (ta sama scena w kolejnym pliku) | 0 | -16 | -16 |
| **pozycje w kolejce** | 54 | 408 | 462 |

Powtórki: 16 scen w 2 plikach. Rachunek: 478 − 16 = 462.

## Świat × fala

Scena wspólna liczy się raz, w świecie głównym (`swiat`).

### Okolice 3D

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 14 | 6 | 1 | 21 | 0 |
| pien | 5 | 0 | 0 | 5 | 0 |
| kresomozgowie | 7 | 2 | 0 | 9 | 0 |
| miedzymozgowie | 3 | 1 | 0 | 4 | 0 |
| drogi-opony | 2 | 5 | 0 | 7 | 0 |
| rdzen | 1 | 1 | 0 | 2 | 0 |
| mozdzek | 1 | 2 | 0 | 3 | 0 |
| oko | 2 | 1 | 0 | 3 | 0 |
| **razem** | 35 | 18 | 1 | 54 | 0 |

### Schematy

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 50 | 35 | 9 | 94 | 2 |
| pien | 22 | 24 | 6 | 52 | 0 |
| kresomozgowie | 35 | 25 | 7 | 67 | 0 |
| miedzymozgowie | 23 | 16 | 3 | 42 | 0 |
| drogi-opony | 34 | 24 | 5 | 63 | 1 |
| rdzen | 13 | 8 | 5 | 26 | 0 |
| mozdzek | 11 | 9 | 4 | 24 | 0 |
| oko | 23 | 15 | 2 | 40 | 0 |
| **razem** | 211 | 156 | 41 | 408 | 3 |

## Rodzina × fala

| rodzina | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| Okolica 3D | 35 | 18 | 1 | 54 | 0 |
| Splot | 7 | 0 | 1 | 8 | 1 |
| Drzewko nerwu | 26 | 6 | 1 | 33 | 1 |
| Droga | 25 | 18 | 6 | 49 | 1 |
| Przekrój | 37 | 33 | 13 | 83 | 0 |
| Tablica powierzchni | 54 | 42 | 6 | 102 | 0 |
| Mapa skóry | 5 | 7 | 4 | 16 | 0 |
| Schemat połączeń | 22 | 18 | 2 | 42 | 0 |
| Drzewko naczyń | 5 | 4 | 1 | 10 | 0 |
| Tablica porównawcza | 15 | 16 | 5 | 36 | 0 |
| Obieg | 3 | 1 | 0 | 4 | 0 |
| Przekrój narządu | 12 | 11 | 2 | 25 | 0 |
| **razem** | 246 | 174 | 42 | 462 | 3 |

### Rodziny przypisane regułą dla form

Te formy nie nazywają rodziny same; przypisanie z tabeli `FORMA_RODZINA` w skrypcie.

| forma | rodzina | odmiana | schematów |
|---|---|---|---|
| schemat nerwu | Drzewko nerwu | – | 5 |
| schemat zwoju | Drzewko nerwu | – | 4 |
| mapa mięśni | Mapa skóry | pola unerwienia | 3 |
| narząd | Mapa skóry | pola unerwienia | 7 |
| warstwy | Przekrój narządu | – | 4 |
| schemat budowy | Schemat połączeń | – | 5 |
| układ | Schemat połączeń | – | 10 |
| linijka | Tablica porównawcza | – | 1 |
| porównanie | Tablica porównawcza | – | 13 |
| tablica | Tablica porównawcza | – | 4 |
| mapa | Tablica powierzchni | pola | 10 |
| mapa jąder | Tablica powierzchni | szklana | 10 |
| mapa nerwów | Tablica powierzchni | – | 2 |
| miejsca | Tablica powierzchni | miejsca | 7 |
| widok | Tablica powierzchni | – | 40 |

## Tryb

| tryb | okolice 3D | schematy |
|---|---|---|
| układ nerwowy | 48 | 330 |
| zmysły | 3 | 40 |
| oba | 3 | 38 |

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
| 1 | 7 | 42 | 49 | 22 | 19 | 8 |
| 2 | 15 | 188 | 203 | 84 | 91 | 28 |
| 3 | 11 | 114 | 125 | 80 | 42 | 3 |
| 4 | 21 | 64 | 85 | 60 | 22 | 3 |

| trud | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| 1 | 22 | 19 | 8 | 49 | 1 |
| 2 | 84 | 91 | 28 | 203 | 0 |
| 3 | 80 | 42 | 3 | 125 | 2 |
| 4 | 60 | 22 | 3 | 85 | 0 |
| **razem** | 246 | 174 | 42 | 462 | 3 |

### Po 10 przykładów z każdej klasy

Wybrane równo z całej klasy (po identyfikatorze), bez gotowych wzorów. „pkt” = punkty w kolejności z tabeli wzoru.

#### trud 1 (49 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-nos-i-podniebienie` | Okolica 3D | mała | 28 | 1 / 1 | 0+0+0+0 | Jama nosowa i podniebienie |
| `s-droga-czerwienno-rdzeniowa` | Droga | mała | 10 | – | 0+0+0+0 | Droga czerwienno-rdzeniowa |
| `s-droga-smakowa` | Droga | mała | 18 | – | 0+0+0+0 | Droga smakowa – trzy nerwy, jedno jądro |
| `s-drogi-rdzeniowe-krotsze` | Droga | mała | 15 | – | 0+0+0+0 | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| `s-kolano-nerwu-twarzowego` | Droga | średnia | 18 | – | 0+0+1+0 | Nerwy VI i VII w moście – włókna jednego obchodzą jądro drugiego |
| `s-nerw-podjezykowy` | Drzewko nerwu | średnia | 16 | – | 0+0+1+0 | Nerw podjęzykowy (XII) |
| `s-nerw-zaslonowy` | Drzewko nerwu | mała | 11 | – | 0+0+0+0 | Nerw zasłonowy |
| `s-peczek-podluzny-przysrodkowy` | Droga | średnia | 18 | – | 0+0+1+0 | Pęczek podłużny przyśrodkowy – od przedsionka do mięśni oka |
| `s-pola-forela` | Droga | mała | 15 | – | 0+0+0+0 | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| `s-wzgorze-ruch` | Droga | średnia | 18 | – | 0+0+1+0 | Ruch przez wzgórze – z gałki bladej i z móżdżku |

#### trud 2 (203 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-szyja-splot-szyjny` | Okolica 3D | średnia | 36 | 15 / 5 | 0+0+1+2 | Szyja – splot szyjny, nerw dodatkowy i kark |
| `s-drogi-pozapiramidowe` | Droga | średnia | 20 | – | 0+1+1+0 | Sześć dróg z pnia do rdzenia |
| `s-jadra-podstawne-podzial` | Schemat połączeń | mała | 19 | – | 2+1+0+0 | Jądra podstawne – kto z kim |
| `s-kresomozgowie-srodkowe` | Tablica powierzchni | mała | 17 | – | 2+0+0+0 | Kresomózgowie środkowe – mała część między półkulami |
| `s-nerwy-galki-ocznej` | Drzewko nerwu | średnia | 32 | – | 0+2+1+0 | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| `s-plat-ciemieniowy` | Tablica powierzchni | mała | 22 | – | 2+1+0+0 | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| `s-przekroj-skrzyzowanie-piramid` | Przekrój | średnia | 23 | – | 1+1+1+0 | Przekrój 1 – skrzyżowanie piramid |
| `s-slinianki` | Droga | średnia | 25 | – | 0+1+1+0 | Drogi do trzech ślinianek |
| `s-uklad-wlasny-rdzenia` | Schemat połączeń | średnia | 18 | – | 2+0+1+0 | Układ własny – jak jeden korzeń porusza kilka segmentów |
| `s-zakret-i-bruzda` | Przekrój | mała | 9 | – | 2+0+0+0 | Zakręt i bruzda w przekroju – kora ukryta w głębi |

#### trud 3 (125 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-srodmozgowie` | Okolica 3D | średnia | 53 | 5 / 6 | 1+1+1+1 | Śródmózgowie – odnogi, nakrywka, pokrywa |
| `s-cztery-zwoje` | Tablica porównawcza | średnia | 28 | – | 2+1+1+0 | Cztery zwoje głowy obok siebie |
| `s-jadra-rdzenia` | Przekrój | średnia | 28 | – | 1+1+1+1 | Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy |
| `s-miesnie-gladkie-oka` | Tablica porównawcza | średnia | 25 | – | 2+1+1+0 | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| `s-nerwy-miedzyzebrowe` | Przekrój | średnia | 20 | – | 2+1+1+0 | Nerwy międzyżebrowe – między mięśniami i do skóry |
| `s-pecherzyki-mozgowia` | Tablica porównawcza | średnia | 27 | – | 2+1+1+0 | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| `s-przedni-odcinek` | Przekrój narządu | średnia | 22 | – | 2+1+1+0 | Komory oka – co je ogranicza |
| `s-sploty-naczyniowkowe` | Przekrój | średnia | 19 | – | 2+1+1+0 | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| `s-torebka-wewnetrzna-czesci` | Tablica powierzchni | średnia | 19 | – | 2+1+1+0 | Torebka wewnętrzna – sześć części |
| `s-wzgorki` | Tablica porównawcza | średnia | 27 | – | 2+1+1+0 | Wzgórki górne dla wzroku, dolne dla słuchu |

#### trud 4 (85 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jama-brzuszna` | Okolica 3D | duża | 48 | 30 / 4 | 0+1+2+3 | Jama brzuszna – sploty na aorcie i pnie błędne |
| `o-podwzgorze` | Okolica 3D | średnia | 56 | 8 / 8 | 1+2+1+1 | Podwzgórze i przysadka – jądra i drogi |
| `s-autonomiczny-przeglad` | Schemat połączeń | duża | 38 | – | 2+2+2+0 | Układ autonomiczny – całość na jednym rysunku |
| `s-jadra-nerwow-czaszkowych` | Tablica powierzchni | duża | 52 | – | 2+2+2+0 | Jądra nerwów czaszkowych w pniu mózgu |
| `s-mozdzek-od-dolu` | Tablica powierzchni | średnia | 34 | – | 2+2+1+0 | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| `s-pien-od-tylu` | Tablica powierzchni | średnia | 35 | – | 2+2+1+0 | Pień od tyłu – powierzchnia grzbietowa |
| `s-powierzchnia-gorno-boczna` | Tablica powierzchni | duża | 49 | – | 2+2+2+0 | Powierzchnia górno-boczna – bruzdy i zakręty |
| `s-przekroj-oliwki` | Przekrój | duża | 40 | – | 1+2+2+0 | Przekrój 3 – rdzeń przedłużony przez oliwki |
| `s-skora-konczyny-gornej` | Mapa skóry | duża | 27 | – | 2+1+2+0 | Skóra kończyny górnej – mapa pól |
| `s-wzgorze-jadra` | Tablica powierzchni | duża | 30 | – | 2+2+2+0 | Jądra wzgórza – mapa |

## Sceny wspólne dla kilku światów

196 scen należy do co najmniej dwóch światów (pliki, pole `wspolny`, `opis.schematy_w_innych_plikach`) albo do obu trybów; 16 z nich ma wpis w więcej niż jednym pliku. Każdą buduje się raz.

| id | fala | trud | świat główny | pozostałe światy | tryb | wpis w plikach |
|---|---|---|---|---|---|---|
| `s-uklad-pozapiramidowy` | 1 | 4 | kresomozgowie | pien, miedzymozgowie, drogi-opony, rdzen | układ nerwowy | 2 |
| `s-oko-autonomiczne` | 1 | 2 | obwodowy | drogi-opony, rdzen, oko | oba | 2 |
| `s-droga-wechowa` | 2 | 2 | kresomozgowie | obwodowy, drogi-opony | oba | 2 |
| `s-ogon-konski` | 2 | 2 | obwodowy | drogi-opony, rdzen | układ nerwowy | 2 |
| `s-zatoka-jamista` | 1 | 2 | obwodowy | drogi-opony, oko | układ nerwowy | 2 |
| `s-drogi-rdzenia-na-przekroju` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 2 |
| `s-gruczol-lzowy` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-jadra-nerwow-czaszkowych` | 1 | 4 | pien | obwodowy | układ nerwowy | 2 |
| `s-konary-wzgorza` | 2 | 4 | kresomozgowie | miedzymozgowie | układ nerwowy | 2 |
| `s-nerw-wzrokowy` | 1 | 1 | obwodowy | oko | oba | 2 |
| `s-nerwy-galki-ocznej` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-oko-i-powieki` | 1 | 4 | obwodowy | oko | oba | 2 |
| `s-strefy-tetnic-pnia` | 3 | 4 | pien | drogi-opony | układ nerwowy | 2 |
| `s-szczelina-oczodolowa` | 2 | 3 | obwodowy | oko | oba | 2 |
| `s-tetnice-pnia` | 1 | 4 | pien | drogi-opony | układ nerwowy | 2 |
| `s-wyjscia-z-mozgowia` | 1 | 4 | pien | obwodowy | układ nerwowy | 2 |
| `s-komora-trzecia-polaczenia` | 2 | 2 | miedzymozgowie | pien, kresomozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-komory-uklad` | 1 | 3 | drogi-opony | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-pecherzyki-mozgowia` | 1 | 3 | rdzen | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-podstawa-mozgowia` | 1 | 4 | kresomozgowie | obwodowy, pien, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `o-komora-boczna` | 1 | 4 | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-droga-korowo-rdzeniowa` | 1 | 1 | drogi-opony | pien, kresomozgowie, rdzen | układ nerwowy | 1 |
| `s-droga-wzrokowa` | 1 | 2 | drogi-opony | obwodowy, miedzymozgowie, oko | oba | 1 |
| `s-komora-boczna-czesci` | 1 | 2 | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-konary-mozdzku` | 1 | 4 | mozdzek | pien, drogi-opony, rdzen | układ nerwowy | 1 |
| `s-krazenie-plynu` | 1 | 4 | drogi-opony | kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-mozdzek-trzy-czesci` | 1 | 4 | mozdzek | pien, kresomozgowie, rdzen | oba | 1 |
| `s-podzial-ukladu-nerwowego` | 2 | 2 | rdzen | obwodowy, pien, kresomozgowie | układ nerwowy | 1 |
| `s-polaczenia-prazkowia` | 1 | 3 | kresomozgowie | pien, miedzymozgowie, drogi-opony | układ nerwowy | 1 |
| `s-przekroj-posrodkowy` | 2 | 4 | kresomozgowie | pien, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-sploty-naczyniowkowe` | 2 | 3 | drogi-opony | kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-torebka-wewnetrzna-drogi` | 1 | 4 | kresomozgowie | pien, miedzymozgowie, drogi-opony | układ nerwowy | 1 |
| `s-ciala-kolankowate` | 1 | 3 | miedzymozgowie | drogi-opony, oko | oba | 1 |
| `s-cialo-suteczkowate` | 1 | 2 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-droga-czucia-z-twarzy` | 1 | 1 | drogi-opony | obwodowy, pien | układ nerwowy | 1 |
| `s-drogi-autonomiczne` | 3 | 1 | drogi-opony | obwodowy, rdzen | układ nerwowy | 1 |
| `s-drogi-domozdzkowe` | 2 | 4 | mozdzek | pien, rdzen | układ nerwowy | 1 |
| `s-drogi-odmozdzkowe` | 2 | 4 | mozdzek | pien, miedzymozgowie | układ nerwowy | 1 |
| `s-drogi-pozapiramidowe` | 1 | 2 | drogi-opony | pien, rdzen | układ nerwowy | 1 |
| `s-drogi-rdzeniowo-mozdzkowe` | 1 | 1 | drogi-opony | rdzen, mozdzek | układ nerwowy | 1 |
| `s-jadra-mostu` | 2 | 2 | pien | drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-jadra-przedsionkowe-polaczenia` | 1 | 3 | pien | drogi-opony, mozdzek | oba | 1 |
| `s-jadra-rdzenia` | 1 | 3 | rdzen | obwodowy, drogi-opony | układ nerwowy | 1 |
| `s-kanal-srodkowy` | 3 | 2 | rdzen | pien, drogi-opony | układ nerwowy | 1 |
| `s-kolankowate-warstwy` | 2 | 2 | miedzymozgowie | drogi-opony, oko | oba | 1 |
| `s-komora-czwarta-sciany` | 1 | 2 | mozdzek | pien, drogi-opony | układ nerwowy | 1 |
| `s-komora-trzecia-strop` | 2 | 3 | miedzymozgowie | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-kora-wzrokowa` | 2 | 2 | kresomozgowie | drogi-opony, oko | oba | 1 |
| `s-mozdzek-uszkodzenie` | 1 | 2 | mozdzek | pien, rdzen | układ nerwowy | 1 |
| `s-nadwzgorze-polaczenia` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-od-jadra-do-drogi` | 2 | 2 | rdzen | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-odruch-zrenicy` | 2 | 1 | pien | drogi-opony, oko | oba | 1 |
| `s-pien-a-uklad-limbiczny` | 3 | 2 | pien | kresomozgowie, miedzymozgowie | układ nerwowy | 1 |
| `s-podwzgorze-dochodzace` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-podwzgorze-odprowadzajace` | 1 | 3 | miedzymozgowie | pien, rdzen | układ nerwowy | 1 |
| `s-promienistosci` | 2 | 2 | kresomozgowie | drogi-opony, oko | oba | 1 |
| `s-przekroj-rdzenia` | 1 | 3 | rdzen | obwodowy, pien | układ nerwowy | 1 |
| `s-przysadka-sasiedztwo` | 2 | 2 | miedzymozgowie | obwodowy, drogi-opony | oba | 1 |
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
| `s-cztery-zwoje` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-dermatomy` | 2 | 3 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-dno-komory-bocznej` | 2 | 4 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-dol-rownolegloboczny` | 1 | 4 | pien | mozdzek | układ nerwowy | 1 |
| `s-droga-czerwienno-rdzeniowa` | 2 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-korowo-jadrowa` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-droga-oliwkowo-rdzeniowa` | 3 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-pokrywowo-rdzeniowa` | 3 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-droga-przedsionkowa` | 2 | 2 | drogi-opony | pien | oba | 1 |
| `s-droga-przedsionkowo-rdzeniowa` | 2 | 1 | drogi-opony | pien | oba | 1 |
| `s-droga-rdzeniowo-wzgorzowa` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-droga-sluchowa` | 1 | 2 | drogi-opony | pien | oba | 1 |
| `s-droga-smakowa` | 1 | 1 | drogi-opony | pien | oba | 1 |
| `s-droga-wzrokowa-odwzorowanie` | 2 | 1 | drogi-opony | oko | oba | 1 |
| `s-droga-wzrokowa-uszkodzenia` | 1 | 1 | drogi-opony | oko | oba | 1 |
| `s-drogi-czucia-porownanie` | 1 | 4 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-drogi-na-poziomach` | 3 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-drogi-rdzeniowe-krotsze` | 3 | 1 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-drogi-rdzeniowo-opuszkowe` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-drogi-siatkowo-rdzeniowe` | 2 | 1 | drogi-opony | pien | układ nerwowy | 1 |
| `s-drogi-wlasne` | 1 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-drogi-zmyslow-porownanie` | 2 | 2 | drogi-opony | oko | oba | 1 |
| `s-dwa-neurony` | 1 | 2 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-dwa-neurony-ruchowe` | 1 | 1 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-dwa-skrzyzowania` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-galezie-laczace` | 1 | 2 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-galezie-srodkowe-i-korowe` | 1 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-gdzie-krzyzuja-sie-drogi` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-istota-czarna` | 1 | 2 | pien | kresomozgowie | układ nerwowy | 1 |
| `s-jadra-mozdzku` | 1 | 2 | mozdzek | pien | układ nerwowy | 1 |
| `s-jadra-nerwu-okoruchowego` | 2 | 2 | pien | oko | układ nerwowy | 1 |
| `s-jadro-czerwienne` | 2 | 3 | pien | mozdzek | układ nerwowy | 1 |
| `s-kolo-tetnicze` | 1 | 2 | drogi-opony | miedzymozgowie | układ nerwowy | 1 |
| `s-komora-czwarta-strop` | 1 | 3 | mozdzek | pien | układ nerwowy | 1 |
| `s-komora-czwarta-zachylki-otwory` | 1 | 2 | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-konar-srodkowy-peczki` | 3 | 2 | mozdzek | pien | układ nerwowy | 1 |
| `s-kora-sluchowa` | 2 | 2 | kresomozgowie | drogi-opony | oba | 1 |
| `s-krag-limbiczny` | 2 | 1 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-kresomozgowie-srodkowe` | 1 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-luk-odruchowy` | 1 | 2 | rdzen | obwodowy | oba | 1 |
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
| `s-nerwy-w-galce` | 1 | 3 | oko | obwodowy | zmysły | 1 |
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
| `s-osrodki-autonomiczne-rdzenia` | 2 | 3 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-otwieranie-oka` | 2 | 2 | oko | obwodowy | zmysły | 1 |
| `s-pecherz-moczowy` | 2 | 1 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-peczek-podluzny-przysrodkowy` | 1 | 1 | pien | oko | oba | 1 |
| `s-petla-gamma` | 3 | 1 | rdzen | drogi-opony | oba | 1 |
| `s-pien-podzial` | 1 | 3 | pien | rdzen | układ nerwowy | 1 |
| `s-piramidowe-a-pozapiramidowe` | 1 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-plamka-slepa` | 3 | 1 | oko | drogi-opony | zmysły | 1 |
| `s-podzial-drog` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-pola-forela` | 2 | 1 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-polaczenia-ciala-migdalowatego` | 2 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-powieka-przekroj` | 1 | 4 | oko | obwodowy | zmysły | 1 |
| `s-poziom-uszkodzenia` | 3 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-przekroj-czolowy-miedzymozgowia` | 1 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-rdzen-powierzchnia` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rdzen-w-calosci` | 1 | 2 | rdzen | pien | układ nerwowy | 1 |
| `s-robak-przekroj` | 1 | 4 | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-rog-boczny-rdzenia` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rog-tylny-rdzenia` | 2 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-ruchy-galki` | 1 | 2 | oko | obwodowy | zmysły | 1 |
| `s-segmenty` | 2 | 3 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-siatkowka-warstwy` | 1 | 4 | oko | drogi-opony | zmysły | 1 |
| `s-sklepienie` | 1 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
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
| `s-wiezadlo-zabkowane` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-worek-oponowy` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wspolczulny-szyja-i-glowa` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-wspolna-droga-koncowa` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wstegi` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-wypustki-opony-twardej` | 1 | 2 | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-wzgorze-i-kora` | 1 | 3 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-zwoj-rzeskowy` | 1 | 1 | obwodowy | oko | układ nerwowy | 1 |
| `s-zyly-mozdzku` | 3 | 2 | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-zyly-oczne` | 3 | 2 | oko | drogi-opony | zmysły | 1 |
| `s-zyly-powierzchowne` | 2 | 2 | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-zyly-rdzenia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `o-drogi-zmyslow` | 2 | 1 | drogi-opony | – | oba | 1 |
| `o-kosc-skroniowa` | 2 | 4 | obwodowy | – | oba | 1 |
| `o-oczodol` | 1 | 2 | obwodowy | – | oba | 1 |
| `s-jadra-nerwu-przedsionkowo-slimakowego` | 2 | 3 | pien | – | oba | 1 |
| `s-jezyk` | 2 | 3 | obwodowy | – | oba | 1 |
| `s-kora-smakowa` | 2 | 2 | kresomozgowie | – | oba | 1 |
| `s-nerw-przedsionkowo-slimakowy` | 2 | 2 | obwodowy | – | oba | 1 |
| `s-nerwy-wechowe` | 3 | 1 | obwodowy | – | oba | 1 |
| `s-opuszka-wechowa` | 3 | 2 | kresomozgowie | – | oba | 1 |
| `s-typy-neuronow` | 1 | 3 | rdzen | – | oba | 1 |
| `s-ucho` | 3 | 3 | obwodowy | – | oba | 1 |
| `s-wechomozgowie` | 1 | 3 | kresomozgowie | – | oba | 1 |
| `s-wzgorki` | 2 | 3 | pien | – | oba | 1 |

## Zależności zapisane w plikach

Zdania przepisane z pól `uwagi`, `tlo`, `gotowe`, `wspolna_bryla_z` i `opis.wspolny_rysunek`. „← ze sceny” = zdanie stoi przy innej scenie, ale tej dotyczy.

### brakuje płytki (4 scen)

- `s-drogi-na-poziomach`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-jadra-rdzenia`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-rdzen-na-czterech-poziomach`: Czwartej płytki – krzyżowej – nie ma jeszcze w przekroje.js.
- `s-rdzen-na-czterech-poziomach`: płytki przekrojów z przekroje.js: część szyjna, piersiowa, lędźwiowa (krzyżową trzeba dorysować)
- `s-robak-przekroj`: Nowa płytka do przekroje.js.

### kolejność: co przed czym (10 scen)

- `o-drogi-dlugie` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-opony-i-naczynia-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-tulow` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-uklad-autonomiczny`: Składa się z gotowych części szyi, klatki, brzucha i miednicy – najpierw one.
- `o-wnetrze-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-porownanie-konczyn`: Buduje się z dwóch gotowych schematów: ręki i stopy.
- `s-przekroj-posrodkowy` ← ze sceny `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-srodmozgowie-dwa-poziomy`: Buduje się z dwóch gotowych przekrojów (7 i 8), z suwakiem między nimi.

### rozbudowa istniejącego (2 scen)

- `o-galka-oczna`: Rozbudować, nie robić od nowa.
- `s-droga-korowo-rdzeniowa`: Nie rysować od nowa.
- `s-droga-korowo-rdzeniowa`: Schemat już istnieje jako wzór rodziny „Droga” (we wzorcu: „#droga”).
- `s-droga-korowo-rdzeniowa`: już istnieje: nerwowy/atlas/wizja/src/schemat/droga_korowo.js

### zbudować raz (22 scen)

- `o-miesnie-oka`: Zbudować raz (najlepiej razem albo zaraz po `o-oczodol`) i pokazać w dwóch trybach: w Układzie nerwowym na pierwszym planie są nerwy, w Zmysłach mięśnie.
- `o-miesnie-oka`: wspólna bryła z o-oczodol
- `o-oczodol` ← ze sceny `o-miesnie-oka`: Zbudować raz (najlepiej razem albo zaraz po `o-oczodol`) i pokazać w dwóch trybach: w Układzie nerwowym na pierwszym planie są nerwy, w Zmysłach mięśnie.
- `o-oczodol` ← ze sceny `o-miesnie-oka`: wspólna bryła z o-oczodol
- `s-akomodacja` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-ciecz-wodnista` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-droga-korowo-jadrowa`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-droga-wechowa`: Wspólny z drogami nerwowymi i Zmysłami – buduje się raz.
- `s-jadra-nerwow-czaszkowych`: Ten sam schemat co w sceny_obwodowy.json – buduje się raz; tu lista pełniejsza.
- `s-kat-teczowkowo-rogowkowy` ← ze sceny `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-konary-wzgorza`: Ten sam schemat jest w scenach kresomózgowia (tam też kroki) – buduje się raz.
- `s-konary-wzgorza`: Wspólny z międzymózgowiem – buduje się raz.
- `s-krag-limbiczny`: Wspólny z międzymózgowiem – buduje się raz.
- `s-neuromery-a-kregi`: Ten sam rysunek podstawowy co „Trzydzieści jeden par i ogon koński” (rdzeń w kanale z boku) – narysować raz, zmienić tylko warstwę: tutaj numery i przesunięcie, tam korzenie.
- `s-odruch-zrenicy`: Wspólny ze Zmysłami i drogami nerwowymi – buduje się raz.
- `s-ogon-konski` ← ze sceny `s-neuromery-a-kregi`: Ten sam rysunek podstawowy co „Trzydzieści jeden par i ogon koński” (rdzeń w kanale z boku) – narysować raz, zmienić tylko warstwę: tutaj numery i przesunięcie, tam korzenie.
- `s-podstawa-mozgowia`: Wspólny z pniem i międzymózgowiem – buduje się raz.
- `s-promienistosci`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-przedni-odcinek`: Rysunek podstawowy dla czterech schematów: `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` i ten – narysować raz, zmieniać warstwę.
- `s-przekroj-posrodkowy`: Obraz wspólny dla kilku części atlasu – buduje się raz; ta lista obejmuje tylko główne części.
- `s-splot-naczyniowkowy`: Wspólny z międzymózgowiem i naczyniami – buduje się raz.
- `s-torebka-wewnetrzna-drogi`: Wspólny z drogami nerwowymi – buduje się raz.
- `s-uklad-pozapiramidowy`: Wspólny z pniem i rdzeniem – buduje się raz.
- `s-unaczynienie-jader-i-torebki`: Należy też do części o naczyniach – buduje się raz, tam mogą dojść szczegóły.
- `s-wyjscia-z-mozgowia`: Ten sam schemat co w sceny_obwodowy.json – buduje się raz; tu lista uzupełniona o miejsca na pniu.

### wspólny rysunek lub bryła (39 scen)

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
- `s-wyjscia-z-mozgowia`: Wspólny ze schematem pnia mózgu w części ośrodkowej; nerw bloczkowy wychodzi z tyłu – potrzebna mała wstawka.
- `s-zatoka-jamista`: Plansza wspólna z częścią obwodową: tam nerwy, tu ściany, tętnica, dopływy i odpływy.

## Paczki dla wykonawców

193 paczek, w nich 405 schematów do zrobienia; okolice 3D paczek nie mają. Identyfikator paczki pochodzi od jej pierwszego schematu; zbudowane i oddane schematy znikają z paczek bez przetasowania reszty. Liczba schematów w paczce: 1 – 44 paczek, 2 – 100 paczek, 3 – 35 paczek, 4 – 14 paczek.

Zasada: ta sama rodzina, świat główny i fala; do 4 schematów; suma `trud` do 8; dobierane po największym udziale wspólnych struktur albo stron książki (przy remisie – po sąsiednich stronach). Sceny `razem_z` są zawsze razem, także wbrew tym granicom (patrz kolumna „uwagi”).

### Liczba paczek: rodzina × fala

| rodzina | fala 1 | fala 2 | fala 3 | paczek | schematów |
|---|---|---|---|---|---|
| Splot | 2 | 0 | 1 | 3 | 7 |
| Drzewko nerwu | 7 | 2 | 1 | 10 | 32 |
| Droga | 9 | 6 | 3 | 18 | 48 |
| Przekrój | 16 | 14 | 7 | 37 | 82 |
| Tablica powierzchni | 27 | 17 | 4 | 48 | 101 |
| Mapa skóry | 3 | 4 | 2 | 9 | 16 |
| Schemat połączeń | 12 | 10 | 2 | 24 | 42 |
| Drzewko naczyń | 3 | 2 | 1 | 6 | 10 |
| Tablica porównawcza | 9 | 8 | 4 | 21 | 34 |
| Obieg | 2 | 1 | 0 | 3 | 3 |
| Przekrój narządu | 5 | 5 | 1 | 11 | 22 |
| Przekrój + Tablica porównawcza | 1 | 0 | 0 | 1 | 2 |
| Przekrój narządu + Obieg | 1 | 0 | 0 | 1 | 4 |
| Tablica porównawcza + Tablica powierzchni | 1 | 0 | 0 | 1 | 2 |
| **razem** | 98 | 69 | 26 | 193 | 405 |

### Lista paczek

| paczka | rodzina | świat | fala | schematy | suma trud | strony | uwagi |
|---|---|---|---|---|---|---|---|
| `p-splot-szyjny` | Splot | obwodowy | 1 | `s-splot-szyjny`, `s-splot-ledzwiowy`, `s-splot-krzyzowy` | 6 | t. V, s. 24–36, 95–105, 116–118, 145–146 | – |
| `p-splot-sercowy` | Splot | obwodowy | 1 | `s-splot-sercowy`, `s-splot-trzewny`, `s-splot-podbrzuszny-dolny` | 7 | t. V, s. 233–235, 272–273, 278, 281–283, 286–294 | – |
| `p-nerwy-krotkie-ramienne` | Drzewko nerwu | obwodowy | 1 | `s-nerwy-krotkie-ramienne`, `s-nerw-miesniowo-skorny`, `s-nerw-posrodkowy`, `s-nerw-lokciowy` | 7 | t. V, s. 40–68, 83–84 | – |
| `p-nerw-promieniowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-promieniowy`, `s-nerw-udowy`, `s-nerw-zaslonowy` | 4 | t. V, s. 70–82, 105–116 | – |
| `p-nerw-kulszowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-kulszowy`, `s-nerw-piszczelowy`, `s-nerw-strzalkowy`, `s-nerw-wzrokowy` | 7 | t. IV, s. 402–408; t. V, s. 121–142, 168–170, 538–543 | – |
| `p-nerwy-galki-ocznej` | Drzewko nerwu | obwodowy | 1 | `s-nerwy-galki-ocznej`, `s-zwoj-rzeskowy`, `s-zwoj-podzuchwowy`, `s-wspolczulny-szyja-i-glowa` | 7 | t. IV, s. 183, 240–242, 254–258; t. V, s. 173–180, 188–189, 202–203, 221, 266–276, 570–571 | – |
| `p-nerw-trojdzielny` | Drzewko nerwu | obwodowy | 1 | `s-nerw-trojdzielny`, `s-nerw-zuchwowy`, `s-zwoj-uszny` | 8 | t. IV, s. 184–187; t. V, s. 181–212, 224, 277 | – |
| `p-nerw-oczny` | Drzewko nerwu | obwodowy | 1 | `s-nerw-oczny`, `s-nerw-szczekowy`, `s-zwoj-skrzydlowo-podniebienny` | 8 | t. V, s. 185–198, 270, 275–276 | – |
| `p-nerw-jezykowo-gardlowy` | Drzewko nerwu | obwodowy | 1 | `s-nerw-jezykowo-gardlowy`, `s-nerw-bledny`, `s-nerw-dodatkowy`, `s-nerw-podjezykowy` | 7 | t. IV, s. 175–178; t. V, s. 221–242, 277 | – |
| `p-gruczol-lzowy` | Droga | obwodowy | 1 | `s-gruczol-lzowy`, `s-slinianki`, `s-oko-autonomiczne`, `s-galezie-laczace` | 8 | t. IV, s. 116–119, 256; t. V, s. 18, 176, 186–190, 195, 202–207, 221, 224, 256–260, 270–277, 524, 557–558, 560, 566, 571 | – |
| `p-kolano-nerwu-twarzowego` | Droga | pien | 1 | `s-kolano-nerwu-twarzowego`, `s-droga-korowo-jadrowa`, `s-wstegi` | 5 | t. IV, s. 145, 151–152, 158–159, 162–163, 171–173, 182–184, 186, 239–240, 248, 251, 279, 391–392, 410, 413–414; t. V, s. 179, 213 | – |
| `p-jadra-ix-x-xi` | Droga | pien | 1 | `s-jadra-ix-x-xi`, `s-peczek-podluzny-przysrodkowy` | 3 | t. IV, s. 141, 148, 157–158, 163, 175–178, 182, 244, 248–250; t. V, s. 221–222, 227–228, 237–238 | – |
| `p-sklepienie` | Droga | kresomozgowie | 1 | `s-sklepienie` | 2 | t. IV, s. 313, 338–341, 375, 395 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przysadka-plat-tylny` | Droga | miedzymozgowie | 1 | `s-przysadka-plat-tylny`, `s-uklad-wrotny-przysadki` | 3 | t. IV, s. 287, 293–294; t. V (dawne wydanie), s. 68–70 | – |
| `p-gdzie-krzyzuja-sie-drogi` | Droga | drogi-opony | 1 | `s-gdzie-krzyzuja-sie-drogi`, `s-droga-rdzeniowo-wzgorzowa`, `s-drogi-rdzeniowo-opuszkowe`, `s-drogi-rdzeniowo-mozdzkowe` | 7 | t. IV, s. 86–88, 92–106, 108, 114–115, 151–152, 158, 162–163, 220–221, 279, 401–402 | – |
| `p-droga-czucia-z-twarzy` | Droga | drogi-opony | 1 | `s-droga-czucia-z-twarzy`, `s-droga-sluchowa`, `s-droga-smakowa` | 4 | t. IV, s. 163, 177–178, 180, 184–187, 250, 279, 358–359, 390, 394, 402, 409–411; t. V, s. 375–377, 480–481 | – |
| `p-droga-wzrokowa` | Droga | drogi-opony | 1 | `s-droga-wzrokowa`, `s-droga-wzrokowa-uszkodzenia`, `s-dwa-neurony-ruchowe`, `s-drogi-pozapiramidowe` | 6 | t. IV, s. 78, 85–86, 107–114, 169, 393, 402–408, 412–414; t. V, s. 168–170, 526–527 | – |
| `p-luk-odruchowy` | Droga | rdzen | 1 | `s-luk-odruchowy` | 2 | t. IV, s. 1–2, 89–92 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-nerw-rdzeniowy` | Przekrój | obwodowy | 1 | `s-nerw-rdzeniowy`, `s-zatoka-jamista` | 5 | t. V, s. 10–24, 174–176, 179, 185, 190, 271; t. V (dawne wydanie), s. 471–473 | – |
| `p-przekroj-oliwki` | Przekrój | pien | 1 | `s-przekroj-oliwki`, `s-przekroj-mostu-dolny` | 8 | t. IV, s. 142, 145–146, 152–167, 175–178, 182–184 | – |
| `p-przekroj-wzgorki-gorne` | Przekrój | pien | 1 | `s-przekroj-wzgorki-gorne`, `s-srodmozgowie-warstwy` | 5 | t. IV, s. 233, 238–248, 251, 255–258 | – |
| `p-hipokamp-przekroj` | Przekrój | kresomozgowie | 1 | `s-hipokamp-przekroj`, `s-rog-dolny`, `s-rog-tylny` | 8 | t. IV, s. 340–341, 370–374, 394–395, 398 | – |
| `p-rog-przedni` | Przekrój | kresomozgowie | 1 | `s-rog-przedni`, `s-czesc-srodkowa-komory` | 5 | t. IV, s. 334–336, 338 | – |
| `p-przekroj-poziomy` | Przekrój | kresomozgowie | 1 | `s-przekroj-poziomy`, `s-przedmurze-i-torebki`, `s-budowa-polkuli` | 8 | t. IV, s. 342, 375, 380–381, 385–386, 388–389, 398, 400 | – |
| `p-przekroj-czolowy-ciala-suteczkowate` | Przekrój | kresomozgowie + miedzymozgowie | 1 | `s-przekroj-czolowy-ciala-suteczkowate`, `s-przekroj-czolowy-miedzymozgowia` | 8 | t. IV, s. 266–267, 272–274, 290–292, 296–298, 375–376 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-torebka-wewnetrzna-drogi` | Przekrój | kresomozgowie | 1 | `s-torebka-wewnetrzna-drogi`, `s-torebka-somatotopia` | 6 | t. IV, s. 389–394 | – |
| `p-miedzymozgowie-podzial` | Przekrój | miedzymozgowie | 1 | `s-miedzymozgowie-podzial`, `s-komora-trzecia-sciany`, `s-niskowzgorze` | 8 | t. IV, s. 134, 263–264, 268–271, 296–299 | – |
| `p-drogi-rdzenia-na-przekroju` | Przekrój + Tablica porównawcza | drogi-opony + rdzen | 1 | `s-drogi-rdzenia-na-przekroju`, `s-trzy-sznury` | 6 | t. IV, s. 71–72, 89–90, 92–114 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-galezie-srodkowe-i-korowe` | Przekrój | drogi-opony | 1 | `s-galezie-srodkowe-i-korowe`, `s-opony-rdzenia-przekroj` | 5 | t. IV, s. 420–421, 429, 435–436, 444–451, 461, 468, 470–471 | – |
| `p-opony-mozgowia-przekroj` | Przekrój | drogi-opony | 1 | `s-opony-mozgowia-przekroj`, `s-odplyw-plynu`, `s-zbiorniki` | 8 | t. IV, s. 445, 453, 460–467, 470–473 | – |
| `p-przekroj-rdzenia` | Przekrój | rdzen | 1 | `s-przekroj-rdzenia`, `s-drogi-wlasne` | 5 | t. IV, s. 68–72, 87, 89–90, 100–101, 113–114, 121 | – |
| `p-jadra-rdzenia` | Przekrój | rdzen | 1 | `s-jadra-rdzenia`, `s-blaszki-istoty-szarej`, `s-rog-boczny-rdzenia` | 7 | t. IV, s. 69, 71, 73, 76–81, 95, 116–119, 121; t. V, s. 254–256 | – |
| `p-rdzen-na-czterech-poziomach` | Przekrój | rdzen | 1 | `s-rdzen-na-czterech-poziomach`, `s-drogi-na-poziomach` | 5 | t. IV, s. 66, 72–74, 98, 101–103, 106–107 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-robak-przekroj` | Przekrój | mozdzek | 1 | `s-robak-przekroj`, `s-jadra-mozdzku`, `s-komora-czwarta-sciany` | 8 | t. IV, s. 128, 138, 143, 198–199, 204–205, 215–217, 225–229 | zawiera sceny „razem_z” |
| `p-oczodol-przekroj-czolowy` | Przekrój | oko | 1 | `s-oczodol-przekroj-czolowy` | 4 | t. V, s. 174–177, 183–191, 540, 568–574; t. V (dawne wydanie), s. 269–270, 473–474 | – |
| `p-otwory-podstawy-czaszki` | Tablica powierzchni | obwodowy | 1 | `s-otwory-podstawy-czaszki` | 4 | t. V, s. 163–165, 244–246 | – |
| `p-pien-podzial` | Tablica powierzchni | pien | 1 | `s-pien-podzial`, `s-twor-siatkowaty` | 6 | t. IV, s. 122, 134, 137–138, 142, 152, 154, 157, 163, 165–168, 233, 238–239, 243–245 | – |
| `p-pien-od-przodu` | Tablica powierzchni | pien | 1 | `s-pien-od-przodu`, `s-pien-od-tylu` | 8 | t. IV, s. 138–143, 233–237 | – |
| `p-wyjscia-z-mozgowia` | Tablica powierzchni | pien + kresomozgowie | 1 | `s-wyjscia-z-mozgowia`, `s-podstawa-mozgowia` | 8 | t. IV, s. 123–127, 138–144, 234, 237, 314, 327; t. V, s. 161–165, 244–246 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-dol-rownolegloboczny` | Tablica powierzchni | pien | 1 | `s-dol-rownolegloboczny`, `s-tetnice-pnia` | 8 | t. IV, s. 143–146, 422–426, 433–434 | – |
| `p-jadra-nerwow-czaszkowych` | Tablica powierzchni | pien | 1 | `s-jadra-nerwow-czaszkowych`, `s-jadra-nerwu-trojdzielnego` | 7 | t. IV, s. 141, 145, 148, 163, 171–187, 254–258, 279; t. V, s. 181–183, 242–247 | – |
| `p-platy-i-granice` | Tablica powierzchni | kresomozgowie | 1 | `s-platy-i-granice`, `s-powierzchnia-gorno-boczna` | 6 | t. IV, s. 314, 316–323 | – |
| `p-powierzchnia-przysrodkowa` | Tablica powierzchni | kresomozgowie | 1 | `s-powierzchnia-przysrodkowa`, `s-plat-czolowy` | 8 | t. IV, s. 319–320, 323–327, 330–331 | – |
| `p-powierzchnia-dolna-polkuli` | Tablica powierzchni | kresomozgowie | 1 | `s-powierzchnia-dolna-polkuli`, `s-komora-boczna-czesci` | 6 | t. IV, s. 131–132, 314, 327–332, 334, 340–341 | – |
| `p-wyspa` | Tablica powierzchni | kresomozgowie | 1 | `s-wyspa`, `s-plat-limbiczny` | 6 | t. IV, s. 331–332, 360, 368–371 | – |
| `p-osrodki-korowe` | Tablica powierzchni | kresomozgowie | 1 | `s-osrodki-korowe`, `s-kora-ruchowa-i-czuciowa` | 7 | t. IV, s. 353–360, 366, 411–412 | – |
| `p-osrodki-mowy` | Tablica powierzchni | kresomozgowie | 1 | `s-osrodki-mowy`, `s-wechomozgowie`, `s-peczki-kojarzeniowe` | 8 | t. IV, s. 356, 359, 361–366, 396–398 | – |
| `p-cialo-prazkowane` | Tablica powierzchni | kresomozgowie | 1 | `s-cialo-prazkowane`, `s-torebka-wewnetrzna-czesci` | 6 | t. IV, s. 379–382, 388–389 | – |
| `p-cialo-modzelowate` | Tablica powierzchni | kresomozgowie | 1 | `s-cialo-modzelowate`, `s-kresomozgowie-srodkowe` | 6 | t. IV, s. 270, 286, 312–313, 369–370, 395 | – |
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
| `p-skora-konczyny-gornej` | Mapa skóry | obwodowy | 1 | `s-skora-konczyny-gornej`, `s-miesnie-konczyny-gornej` | 8 | t. V, s. 68–70, 82–86 | – |
| `p-skora-konczyny-dolnej` | Mapa skóry | obwodowy | 1 | `s-skora-konczyny-dolnej`, `s-miesnie-konczyny-dolnej` | 8 | t. V, s. 146–150 | – |
| `p-skora-glowy` | Mapa skóry | obwodowy | 1 | `s-skora-glowy` | 4 | t. V, s. 26–29, 155, 207–210 | – |
| `p-autonomiczny-przeglad` | Schemat połączeń | obwodowy | 1 | `s-autonomiczny-przeglad`, `s-dwa-neurony` | 6 | t. IV, s. 116–119; t. V, s. 248–256, 295 | – |
| `p-pien-wspolczulny` | Schemat połączeń | obwodowy | 1 | `s-pien-wspolczulny` | 4 | t. V, s. 256–260, 266–268, 278–281, 283–286, 290–291 | – |
| `p-pien-w-plasterkach` | Schemat połączeń | pien | 1 | `s-pien-w-plasterkach` | 4 | t. IV, s. 122, 146–165, 238–248 | – |
| `p-jadra-przedsionkowe-polaczenia` | Schemat połączeń | pien | 1 | `s-jadra-przedsionkowe-polaczenia`, `s-istota-czarna` | 5 | t. IV, s. 111–112, 179, 181–182, 220, 222, 240–243, 249–250, 278, 383–384, 392 | – |
| `p-uklad-limbiczny` | Schemat połączeń | kresomozgowie | 1 | `s-uklad-limbiczny`, `s-jadra-podstawne-podzial` | 6 | t. IV, s. 360–361, 374–375, 379–382, 385–386 | – |
| `p-polaczenia-prazkowia` | Schemat połączeń | kresomozgowie | 1 | `s-polaczenia-prazkowia`, `s-uklad-pozapiramidowy` | 7 | t. IV, s. 109–112, 298, 356, 382–385, 392–393 | – |
| `p-ciala-kolankowate` | Schemat połączeń | miedzymozgowie | 1 | `s-ciala-kolankowate`, `s-nadwzgorze-polaczenia`, `s-podwzgorze-podzial` | 8 | t. IV, s. 247, 259, 264–265, 267, 270, 280–281, 285–287, 298, 384, 406, 410 | – |
| `p-wzgorze-blaszki` | Schemat połączeń | miedzymozgowie | 1 | `s-wzgorze-blaszki`, `s-wzgorze-wejscia-wyjscia` | 6 | t. IV, s. 272–284, 299, 382–383, 393, 410–411 | – |
| `p-podwzgorze-dochodzace` | Schemat połączeń | miedzymozgowie | 1 | `s-podwzgorze-dochodzace`, `s-podwzgorze-odprowadzajace`, `s-cialo-suteczkowate` | 8 | t. IV, s. 264, 274, 290–294, 298, 361, 387, 408 | – |
| `p-wejscie-korzenia-grzbietowego` | Schemat połączeń | rdzen | 1 | `s-wejscie-korzenia-grzbietowego` | 2 | t. IV, s. 58, 86–89, 94, 99 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-trzy-czesci` | Schemat połączeń | mozdzek | 1 | `s-mozdzek-trzy-czesci`, `s-konary-mozdzku` | 8 | t. IV, s. 103, 158, 161–162, 182, 197–198, 203–204, 215, 218–225, 229 | – |
| `p-nerwy-w-galce` | Schemat połączeń | oko | 1 | `s-nerwy-w-galce` | 3 | t. V, s. 176, 187–189, 512, 514–515, 521, 524–525, 557–558 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-tetnice-rdzenia` | Drzewko naczyń | drogi-opony | 1 | `s-tetnice-rdzenia`, `s-tetnice-mozgowia-drzewko` | 5 | t. IV, s. 414–418, 420–432, 444 | – |
| `p-zyly-glebokie` | Drzewko naczyń | drogi-opony | 1 | `s-zyly-glebokie`, `s-zatoki-uklad` | 6 | t. IV, s. 438–440, 444–445, 453, 456–457; t. V (dawne wydanie), s. 468–473 | – |
| `p-naczynia-galki` | Drzewko naczyń | oko | 1 | `s-naczynia-galki` | 3 | t. V, s. 515, 520–524, 536–537, 550–551, 555–557 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-cztery-zwoje` | Tablica porównawcza | obwodowy | 1 | `s-cztery-zwoje`, `s-oko-i-powieki` | 7 | t. V, s. 173–180, 185–197, 202–207, 218, 264, 271, 275–277, 512, 560–561, 564, 566, 568, 570–571 | – |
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
| `p-galka-przekroj` | Przekrój narządu | oko | 1 | `s-galka-przekroj`, `s-sciana-galki` | 7 | t. V, s. 507–509, 511–513, 515, 517, 525–527, 544 | – |
| `p-rogowka` | Przekrój narządu | oko | 1 | `s-rogowka`, `s-soczewka`, `s-spojowka` | 7 | t. V, s. 509–512, 546–553, 559–564, 566 | – |
| `p-przedni-odcinek` | Przekrój narządu + Obieg | oko | 1 | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | 11 | t. V, s. 513–514, 518, 520–522, 525, 544–546, 551–553, 556–557, 564 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”); suma trud ponad 8 (z powodu „razem_z”) |
| `p-cialo-rzeskowe` | Przekrój narządu | oko | 1 | `s-cialo-rzeskowe`, `s-teczowka`, `s-siatkowka-czesci` | 8 | t. V, s. 515, 517–526, 535–536, 557–558 | – |
| `p-siatkowka-warstwy` | Przekrój narządu | oko | 1 | `s-siatkowka-warstwy`, `s-plamka-w-przekroju` | 6 | t. V, s. 526–536, 538 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-powieka-przekroj` | Przekrój narządu | oko | 1 | `s-powieka-przekroj` | 4 | t. V, s. 558–561, 571–572 | – |
| `p-petla-szyjna` | Drzewko nerwu | obwodowy | 2 | `s-petla-szyjna`, `s-nerw-przeponowy`, `s-nerw-pachowy`, `s-nerwy-krtani` | 4 | t. V, s. 30–35, 45–46, 230–237, 241 | – |
| `p-nerw-sromowy` | Drzewko nerwu | obwodowy | 2 | `s-nerw-sromowy`, `s-nerw-przedsionkowo-slimakowy` | 3 | t. IV, s. 178–181; t. V, s. 142–145, 170–173, 480–482 | – |
| `p-nerw-twarzowy-uszkodzenia` | Droga | obwodowy | 2 | `s-nerw-twarzowy-uszkodzenia`, `s-pecherz-moczowy` | 3 | t. IV, s. 116–119, 240, 413–414; t. V, s. 219–220, 292–297 | – |
| `p-jadro-nerwu-bloczkowego` | Droga | pien | 2 | `s-jadro-nerwu-bloczkowego`, `s-jadra-mostu`, `s-odruch-zrenicy`, `s-uklad-siatkowaty-pobudzajacy` | 5 | t. IV, s. 159–162, 171, 221, 237, 239, 245, 254–255, 257–258, 284–285, 392, 408; t. V, s. 174–176, 178 | – |
| `p-droga-wechowa` | Droga | kresomozgowie | 2 | `s-droga-wechowa`, `s-krag-limbiczny`, `s-promienistosci` | 5 | t. IV, s. 276, 284, 294, 338–340, 361–366, 375, 393–394, 397, 406, 410–412 | – |
| `p-wzgorze-czucie` | Droga | miedzymozgowie | 2 | `s-wzgorze-czucie`, `s-wzgorze-ruch`, `s-pola-forela` | 3 | t. IV, s. 277–279, 285, 298, 383, 393, 401–402, 411 | – |
| `p-droga-wzrokowa-odwzorowanie` | Droga | drogi-opony | 2 | `s-droga-wzrokowa-odwzorowanie`, `s-wzrokowe-drogi-odruchowe` | 3 | t. IV, s. 235, 287, 392, 403, 405–408 | – |
| `p-droga-przedsionkowa` | Droga | drogi-opony | 2 | `s-droga-przedsionkowa`, `s-droga-czerwienno-rdzeniowa`, `s-drogi-siatkowo-rdzeniowe`, `s-droga-przedsionkowo-rdzeniowa` | 5 | t. IV, s. 109–114, 169, 180–182, 220, 245–250; t. V, s. 481–482 | – |
| `p-nerwy-miedzyzebrowe` | Przekrój | obwodowy | 2 | `s-nerwy-miedzyzebrowe`, `s-przekroje-konczyny-gornej`, `s-przekroje-konczyny-dolnej` | 7 | t. V, s. 47, 52–55, 62–63, 72–73, 79, 89–95, 107–111, 114, 120, 123–127, 135–137 | – |
| `p-szczelina-oczodolowa` | Przekrój | obwodowy | 2 | `s-szczelina-oczodolowa`, `s-czesc-srodscienna` | 5 | t. V, s. 175–179, 185–188, 255–256, 265–266, 540, 568–569 | – |
| `p-przekroj-skrzyzowanie-piramid` | Przekrój | pien | 2 | `s-przekroj-skrzyzowanie-piramid`, `s-przekroj-skrzyzowanie-wsteg` | 4 | t. IV, s. 105, 138, 140, 146–152 | – |
| `p-przekroj-mostu-srodkowy` | Przekrój | pien | 2 | `s-przekroj-mostu-srodkowy`, `s-przekroj-wzgorki-dolne`, `s-odnoga-mozgu` | 6 | t. IV, s. 162–165, 184–186, 238–251, 254–255, 391–392 | – |
| `p-przekroj-posrodkowy` | Przekrój | kresomozgowie + miedzymozgowie | 2 | `s-przekroj-posrodkowy`, `s-miedzymozgowie-przekroj-posrodkowy` | 8 | t. IV, s. 127–131, 260–271, 299, 312–313 | zawiera sceny „razem_z”; mieszana (z powodu „razem_z”) |
| `p-cialo-migdalowate` | Przekrój | kresomozgowie | 2 | `s-cialo-migdalowate`, `s-unaczynienie-jader-i-torebki` | 4 | t. IV, s. 340, 386–387, 429–431, 435–436 | – |
| `p-przekroj-czolowy-skrzyzowanie` | Przekrój | kresomozgowie | 2 | `s-przekroj-czolowy-skrzyzowanie`, `s-przekroj-czolowy-rogi-przednie` | 7 | t. IV, s. 376–379, 382, 394 | – |
| `p-wzgorze-trzy-przekroje` | Przekrój | miedzymozgowie | 2 | `s-wzgorze-trzy-przekroje` | 4 | t. IV, s. 275–280 | – |
| `p-komora-trzecia-strop` | Przekrój | miedzymozgowie | 2 | `s-komora-trzecia-strop`, `s-szyszynka` | 5 | t. IV, s. 266–268, 271, 286, 334–338, 427, 438–439; t. V (dawne wydanie), s. 56–59 | – |
| `p-przysadka-budowa` | Przekrój | miedzymozgowie | 2 | `s-przysadka-budowa`, `s-przysadka-sasiedztwo`, `s-przekroj-czolowy-guz` | 8 | t. IV, s. 265, 287–290, 293–294, 405, 457; t. V, s. 174–176, 179, 185; t. V (dawne wydanie), s. 59–62, 66–68 | – |
| `p-somatotopia-rdzenia` | Przekrój | drogi-opony | 2 | `s-somatotopia-rdzenia`, `s-tetnice-rdzenia-przekroj`, `s-sploty-naczyniowkowe` | 7 | t. IV, s. 94–95, 98, 103, 106, 158, 162, 227–228, 271, 334–338, 418–419, 424, 426–427, 429, 471 | – |
| `p-ziarnistosci` | Przekrój | drogi-opony | 2 | `s-ziarnistosci`, `s-worek-oponowy`, `s-naklucia`, `s-przestrzenie-okolonaczyniowe` | 8 | t. IV, s. 58, 66, 421, 425, 445–451, 460–461, 463, 465–467, 471, 473; t. V (dawne wydanie), s. 468, 470 | – |
| `p-jadra-rogu-przedniego` | Przekrój | rdzen | 2 | `s-jadra-rogu-przedniego`, `s-rog-tylny-rdzenia` | 4 | t. IV, s. 70–71, 76–79 | – |
| `p-mozdzek-polozenie` | Przekrój | mozdzek | 2 | `s-mozdzek-polozenie`, `s-kora-mozdzku-warstwy` | 4 | t. IV, s. 122–123, 128–129, 195–196, 202, 204–213, 225, 455–457 | – |
| `p-galezie-grzbietowe` | Tablica powierzchni | obwodowy | 2 | `s-galezie-grzbietowe`, `s-posladek`, `s-przejscia-konczyny-dolnej` | 8 | t. V, s. 19–23, 101–102, 107–110, 113–114, 117–121, 127–128, 134–135, 142 | – |
| `p-nerwy-reki` | Tablica powierzchni | obwodowy | 2 | `s-nerwy-reki`, `s-przejscia-konczyny-gornej` | 6 | t. V, s. 37–38, 43, 45–47, 55–59, 62–65, 73, 78–80, 85 | – |
| `p-nerwy-stopy` | Tablica powierzchni | obwodowy | 2 | `s-nerwy-stopy`, `s-otwor-szyjny` | 6 | t. V, s. 128–132, 135–138, 148–150, 222, 227–229, 238, 270 | – |
| `p-pien-z-boku` | Tablica powierzchni | pien | 2 | `s-pien-z-boku`, `s-osrodki-tworu-siatkowatego`, `s-trzy-przekazniki` | 7 | t. IV, s. 111, 139, 141–143, 166–171, 234–237, 241–245 | – |
| `p-dol-co-pod-spodem` | Tablica powierzchni | pien | 2 | `s-dol-co-pod-spodem`, `s-jadro-nerwu-podjezykowego` | 5 | t. IV, s. 143–146, 158–159, 163, 171–178, 180–181; t. V, s. 240 | – |
| `p-jadra-nerwu-okoruchowego` | Tablica powierzchni | pien | 2 | `s-jadra-nerwu-okoruchowego`, `s-jadra-nerwu-przedsionkowo-slimakowego` | 5 | t. IV, s. 146, 159, 178–182, 255–258; t. V, s. 170–176 | – |
| `p-powierzchnie-i-brzegi` | Tablica powierzchni | kresomozgowie | 2 | `s-powierzchnie-i-brzegi`, `s-plat-ciemieniowy`, `s-plat-skroniowy`, `s-plat-potyliczny` | 8 | t. IV, s. 314, 318, 320–323, 325–327, 330 | – |
| `p-kora-wzrokowa` | Tablica powierzchni | kresomozgowie | 2 | `s-kora-wzrokowa`, `s-kora-sluchowa`, `s-kora-smakowa` | 6 | t. IV, s. 322, 342, 348–349, 353, 357–360, 394, 406, 411 | – |
| `p-mapa-pol` | Tablica powierzchni | kresomozgowie | 2 | `s-mapa-pol`, `s-konary-wzgorza` | 8 | t. IV, s. 282–283, 351–352, 381–382, 393 | – |
| `p-przegroda` | Tablica powierzchni | kresomozgowie | 2 | `s-przegroda`, `s-spoidla` | 7 | t. IV, s. 312–313, 334, 367–368, 394–395 | – |
| `p-dno-komory-bocznej` | Tablica powierzchni | kresomozgowie | 2 | `s-dno-komory-bocznej`, `s-splot-naczyniowkowy` | 7 | t. IV, s. 332–341, 427, 429, 439 | – |
| `p-wzgorze-powierzchnie` | Tablica powierzchni | miedzymozgowie | 2 | `s-wzgorze-powierzchnie`, `s-tetnice-miedzymozgowia` | 6 | t. IV, s. 265–267, 272–274, 299, 427–429, 432, 435; t. V (dawne wydanie), s. 70 | – |
| `p-tetnice-mozdzku` | Tablica powierzchni | drogi-opony | 2 | `s-tetnice-mozdzku`, `s-naczynia-opony-twardej`, `s-wiezadlo-zabkowane` | 6 | t. IV, s. 424–426, 434, 458–461, 470, 472–473 | – |
| `p-zyly-powierzchowne` | Tablica powierzchni | drogi-opony | 2 | `s-zyly-powierzchowne`, `s-zyla-podstawna`, `s-zatoki-w-oponie` | 7 | t. IV, s. 440–443, 455–457; t. V (dawne wydanie), s. 466–473 | – |
| `p-osrodki-autonomiczne-rdzenia` | Tablica powierzchni | rdzen | 2 | `s-osrodki-autonomiczne-rdzenia` | 3 | t. IV, s. 80, 116–120; t. V, s. 254, 295–296 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-od-przodu` | Tablica powierzchni | mozdzek | 2 | `s-mozdzek-od-przodu`, `s-splot-komory-czwartej` | 5 | t. IV, s. 197–199, 201–202, 227–228, 424–426, 466 | – |
| `p-twardowka` | Tablica powierzchni | oko | 2 | `s-twardowka`, `s-przyczepy-miesni` | 4 | t. V, s. 508–509, 511–514, 556, 569–570 | – |
| `p-jezyk` | Mapa skóry | obwodowy | 2 | `s-jezyk`, `s-gardlo-i-podniebienie` | 6 | t. IV, s. 411; t. V, s. 196, 199, 202, 210, 217, 221, 224–227, 230, 233–234, 236, 241, 272 | – |
| `p-nos` | Mapa skóry | obwodowy | 2 | `s-nos`, `s-zeby-dziasla-podniebienie` | 7 | t. V, s. 166–168, 188, 191–198, 200–204, 209–210 | – |
| `p-miesnie-glowy-i-szyi` | Mapa skóry | obwodowy | 2 | `s-miesnie-glowy-i-szyi` | 4 | t. V, s. 21, 30–32, 207–208, 219, 226, 230–236, 239, 241–246 | – |
| `p-dermatomy` | Mapa skóry | obwodowy | 2 | `s-dermatomy`, `s-pola-heada` | 5 | t. V, s. 154–160, 297–298 | – |
| `p-sploty-na-aorcie` | Schemat połączeń | obwodowy | 2 | `s-sploty-na-aorcie`, `s-czesc-przywspolczulna` | 6 | t. V, s. 254, 263–265, 275–277, 286–294 | – |
| `p-slupy-jader` | Schemat połączeń | pien | 2 | `s-slupy-jader` | 3 | t. IV, s. 31, 171–174, 177, 183 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-skrzyzowania-pnia` | Schemat połączeń | pien | 2 | `s-skrzyzowania-pnia`, `s-jadro-czerwienne` | 6 | t. IV, s. 105, 110–111, 151–152, 156, 161–163, 223, 245–248, 251, 253, 255, 392 | – |
| `p-oliwka` | Schemat połączeń | pien | 2 | `s-oliwka`, `s-twor-siatkowaty-polaczenia` | 6 | t. IV, s. 111–112, 154–157, 168–169, 221–223, 392 | – |
| `p-polaczenia-hipokampa` | Schemat połączeń | kresomozgowie | 2 | `s-polaczenia-hipokampa`, `s-polaczenia-ciala-migdalowatego` | 4 | t. IV, s. 334, 370, 374–375, 387–388, 395 | – |
| `p-komora-trzecia-polaczenia` | Schemat połączeń | miedzymozgowie | 2 | `s-komora-trzecia-polaczenia`, `s-niskowzgorzowe-polaczenia` | 4 | t. IV, s. 130–132, 268, 270–271, 297, 383, 385, 392, 466 | – |
| `p-wspolna-droga-koncowa` | Schemat połączeń | drogi-opony | 2 | `s-wspolna-droga-koncowa` | 2 | t. IV, s. 78, 84, 107–109, 111–112 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-komorki-rdzenia` | Schemat połączeń | rdzen | 2 | `s-komorki-rdzenia`, `s-uklad-wlasny-rdzenia` | 4 | t. IV, s. 75–76, 78–79, 89–92, 121 | – |
| `p-trzy-pasy-mozdzku` | Schemat połączeń | mozdzek | 2 | `s-trzy-pasy-mozdzku`, `s-drogi-odmozdzkowe` | 7 | t. IV, s. 182, 188, 209, 217–218, 222–223, 247–248, 277–278, 385 | – |
| `p-kora-mozdzku-obwod` | Schemat połączeń | mozdzek | 2 | `s-kora-mozdzku-obwod`, `s-drogi-domozdzkowe` | 7 | t. IV, s. 158–159, 161–162, 169, 182, 206–214, 217–222 | – |
| `p-zyly-rdzenia` | Drzewko naczyń | drogi-opony | 2 | `s-zyly-rdzenia`, `s-splyw-zatok` | 4 | t. IV, s. 419–420, 449; t. V (dawne wydanie), s. 468–471 | – |
| `p-naczynia-powiek` | Drzewko naczyń | oko | 2 | `s-naczynia-powiek`, `s-tetnica-oczna` | 5 | t. V, s. 540, 555, 560, 563–564, 566, 570; t. V (dawne wydanie), s. 269–274 | – |
| `p-segmenty` | Tablica porównawcza | obwodowy | 2 | `s-segmenty`, `s-ulozenie-reki`, `s-ulozenie-nogi` | 7 | t. V, s. 24–37, 42, 46, 59–61, 66–68, 80–84, 95–98, 112–113, 116, 118–119, 125, 132–134, 141, 146–148 | – |
| `p-dwanascie-nerwow` | Tablica porównawcza | obwodowy | 2 | `s-dwanascie-nerwow`, `s-narzady-dwa-uklady` | 5 | t. V, s. 161–165, 242–247, 253, 261–265 | – |
| `p-jadra-tablica` | Tablica porównawcza | pien | 2 | `s-jadra-tablica`, `s-wzgorki`, `s-srodmozgowie-dwa-poziomy` | 8 | t. IV, s. 148, 171–187, 235–237, 239, 242–243, 246–258, 408, 410; t. V, s. 242–247 | – |
| `p-podzialy-kory` | Tablica porównawcza | kresomozgowie | 2 | `s-podzialy-kory` | 2 | t. IV, s. 350–353 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przysadka-hormony` | Tablica porównawcza | miedzymozgowie | 2 | `s-przysadka-hormony` | 2 | t. IV, s. 293–294; t. V (dawne wydanie), s. 68–69 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-drogi-zmyslow-porownanie` | Tablica porównawcza | drogi-opony | 2 | `s-drogi-zmyslow-porownanie` | 2 | t. IV, s. 402–412 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-podzial-ukladu-nerwowego` | Tablica porównawcza | rdzen | 2 | `s-podzial-ukladu-nerwowego`, `s-od-jadra-do-drogi` | 4 | t. IV, s. 3–4, 20–22, 122; t. V, s. 248–250 | – |
| `p-czopki-i-preciki` | Tablica porównawcza | oko | 2 | `s-czopki-i-preciki`, `s-otwieranie-oka` | 4 | t. V, s. 177, 218–219, 271, 273, 526–527, 530–532, 535, 559–560, 571, 573 | – |
| `p-odplyw-zylny` | Obieg | drogi-opony | 2 | `s-odplyw-zylny` | 2 | t. IV, s. 438, 440, 442–445; t. V (dawne wydanie), s. 464, 466–468, 474 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-warstwy-kory` | Przekrój narządu | kresomozgowie | 2 | `s-warstwy-kory` | 3 | t. IV, s. 342–349 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-kolankowate-warstwy` | Przekrój narządu | miedzymozgowie | 2 | `s-kolankowate-warstwy` | 2 | t. IV, s. 280–281, 406 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-galka-osie` | Przekrój narządu | oko | 2 | `s-galka-osie`, `s-cialo-szkliste` | 4 | t. V, s. 508–509, 512, 535, 544, 546, 553–554 | – |
| `p-tarcza-nerwu` | Przekrój narządu | oko | 2 | `s-tarcza-nerwu`, `s-oczodol-powiezie` | 6 | t. V, s. 168–169, 507–508, 512–513, 536, 538–543, 555, 571–574 | – |
| `p-brzeg-powieki` | Przekrój narządu | oko | 2 | `s-brzeg-powieki`, `s-gruczol-lzowy-polozenie`, `s-woreczek-lzowy` | 6 | t. V, s. 558–560, 564–568, 572 | – |
| `p-sploty-klatki` | Splot | obwodowy | 3 | `s-sploty-klatki` | 2 | t. V, s. 229, 235, 272, 278–283 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-nerwy-wechowe` | Drzewko nerwu | obwodowy | 3 | `s-nerwy-wechowe` | 1 | t. V, s. 165–168 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-drogi-rdzeniowe-krotsze` | Droga | drogi-opony | 3 | `s-drogi-rdzeniowe-krotsze`, `s-droga-pokrywowo-rdzeniowa`, `s-droga-oliwkowo-rdzeniowa`, `s-drogi-autonomiczne` | 4 | t. IV, s. 93, 95–97, 104, 109, 111–114, 116–120, 158 | – |
| `p-petla-gamma` | Droga | rdzen | 3 | `s-petla-gamma` | 1 | t. IV, s. 76, 84–85, 111; t. V, s. 371–373 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-plamka-slepa` | Droga | oko | 3 | `s-plamka-slepa` | 1 | t. IV, s. 405, 407; t. V, s. 535–536 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przekroj-nerwu` | Przekrój | obwodowy | 3 | `s-przekroj-nerwu` | 2 | t. V, s. 3–8 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-przekroj-mostu-gorny` | Przekrój | pien | 3 | `s-przekroj-mostu-gorny`, `s-zespoly-uszkodzen-pnia` | 6 | t. IV, s. 165–168, 187–188, 227, 258 | – |
| `p-wodociag` | Przekrój | pien | 3 | `s-wodociag`, `s-strefy-tetnic-pnia` | 6 | t. IV, s. 143, 237–238, 243, 258, 433–434 | – |
| `p-zakret-i-bruzda` | Przekrój | kresomozgowie | 3 | `s-zakret-i-bruzda`, `s-srodek-polowalny` | 4 | t. IV, s. 314–316, 342, 388, 396 | – |
| `p-wzgorze-srodek` | Przekrój | miedzymozgowie | 3 | `s-wzgorze-srodek` | 2 | t. IV, s. 272–275, 282, 284, 297 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-kanal-srodkowy` | Przekrój | rdzen | 3 | `s-kanal-srodkowy`, `s-wlokna-zstepujace-sznura-tylnego` | 4 | t. IV, s. 68, 71, 74–75, 81, 87, 100–101 | – |
| `p-jadro-zebate` | Przekrój | mozdzek | 3 | `s-jadro-zebate`, `s-drogi-wlasne-mozdzku` | 4 | t. IV, s. 215–218, 222 | – |
| `p-kora-nowa-stara-dawna` | Tablica powierzchni | kresomozgowie | 3 | `s-kora-nowa-stara-dawna`, `s-zakrety-pod-platem`, `s-hak` | 6 | t. IV, s. 327, 331, 345, 350, 365–366, 370–371, 373–374 | – |
| `p-narzady-podwysciolkowe` | Tablica powierzchni | miedzymozgowie | 3 | `s-narzady-podwysciolkowe` | 2 | t. IV, s. 145, 271–272 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-zyly-mozdzku` | Tablica powierzchni | drogi-opony | 3 | `s-zyly-mozdzku` | 2 | t. IV, s. 443–444 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-mozdzek-pola-czucia` | Tablica powierzchni | mozdzek | 3 | `s-mozdzek-pola-czucia` | 2 | t. IV, s. 223–224 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-ucho` | Mapa skóry | obwodowy | 3 | `s-ucho`, `s-opona-twarda` | 5 | t. IV, s. 460; t. V, s. 18, 28, 186, 190, 198–199, 205, 209, 217–219, 222–224, 229–230, 240 | – |
| `p-przepona-oplucna-otrzewna` | Mapa skóry | obwodowy | 3 | `s-przepona-oplucna-otrzewna`, `s-skora-calego-ciala` | 6 | t. V, s. 19–24, 32–35, 91–95, 156–157, 235 | – |
| `p-pien-a-uklad-limbiczny` | Schemat połączeń | pien | 3 | `s-pien-a-uklad-limbiczny` | 2 | t. IV, s. 167–168, 178, 243–244, 247, 286, 292–293 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-konar-srodkowy-peczki` | Schemat połączeń | mozdzek | 3 | `s-konar-srodkowy-peczki` | 2 | t. IV, s. 159–162, 221 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-zyly-oczne` | Drzewko naczyń | oko | 3 | `s-zyly-oczne` | 2 | t. V, s. 536, 540, 556–557, 560, 566; t. V (dawne wydanie), s. 473–474, 477 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-porownanie-konczyn` | Tablica porównawcza | obwodowy | 3 | `s-porownanie-konczyn`, `s-nerwy-stawow` | 5 | t. V, s. 87–89, 151–154 | – |
| `p-z-rdzenia-do-rdzenia-przedluzonego` | Tablica porównawcza | pien | 3 | `s-z-rdzenia-do-rdzenia-przedluzonego` | 3 | t. IV, s. 146–152 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-wzgorze-uszkodzenie` | Tablica porównawcza | miedzymozgowie | 3 | `s-wzgorze-uszkodzenie` | 2 | t. IV, s. 277, 285, 435 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-poziom-uszkodzenia` | Tablica porównawcza | rdzen | 3 | `s-poziom-uszkodzenia` | 2 | t. IV, s. 59, 66, 78, 114–115 | jeden schemat: brak partnera, który mieści się w zasadach |
| `p-prazki-kory` | Przekrój narządu | kresomozgowie | 3 | `s-prazki-kory`, `s-opuszka-wechowa` | 4 | t. IV, s. 342, 349–350, 361–364, 396, 412 | – |

## Kolejka

Porządek: fala, potem okolice przed schematami, świat, miejsce w pliku. Zależności przy pozycji – w `kolejka.json`.

### Fala 1 (246)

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
| 36 | `s-nerw-rdzeniowy` | obwodowy | Przekrój | przekrój | 3 | średnia | 19 | do zrobienia | `p-nerw-rdzeniowy` | – | – | Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie |
| 37 | `s-splot-szyjny` | obwodowy | Splot | splot | 2 | średnia | 30 | do zrobienia | `p-splot-szyjny` | – | – | Splot szyjny – pętle, nerwy skóry i nerwy mięśni |
| 38 | `s-splot-ramienny` | obwodowy | Splot | splot | 3 | duża | 38 | gotowa jako wzór | – | – | – | Splot ramienny – korzenie, pnie, pęczki, nerwy |
| 39 | `s-nerwy-krotkie-ramienne` | obwodowy | Drzewko nerwu | schemat nerwu | 2 | średnia | 21 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerwy krótkie splotu ramiennego – który do którego mięśnia |
| 40 | `s-splot-ledzwiowy` | obwodowy | Splot | splot | 2 | średnia | 29 | do zrobienia | `p-splot-szyjny` | – | – | Splot lędźwiowy – sześć długich nerwów |
| 41 | `s-splot-krzyzowy` | obwodowy | Splot | splot | 2 | średnia | 26 | do zrobienia | `p-splot-szyjny` | – | – | Splot krzyżowy i guziczny |
| 42 | `s-nerw-miesniowo-skorny` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 7 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw mięśniowo-skórny |
| 43 | `s-nerw-posrodkowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw pośrodkowy |
| 44 | `s-nerw-lokciowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 24 | do zrobienia | `p-nerwy-krotkie-ramienne` | – | – | Nerw łokciowy |
| 45 | `s-nerw-promieniowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 21 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw promieniowy |
| 46 | `s-skora-konczyny-gornej` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 27 | do zrobienia | `p-skora-konczyny-gornej` | – | – | Skóra kończyny górnej – mapa pól |
| 47 | `s-miesnie-konczyny-gornej` | obwodowy | Mapa skóry | mapa mięśni | 4 | duża | 21 | do zrobienia | `p-skora-konczyny-gornej` | – | – | Mięśnie kończyny górnej w kolorach nerwów |
| 48 | `s-nerw-udowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 17 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw udowy i nerw udowo-goleniowy |
| 49 | `s-nerw-zaslonowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 11 | do zrobienia | `p-nerw-promieniowy` | – | – | Nerw zasłonowy |
| 50 | `s-nerw-kulszowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw kulszowy – dwa nerwy w jednym |
| 51 | `s-nerw-piszczelowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 28 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw piszczelowy |
| 52 | `s-nerw-strzalkowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 22 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw strzałkowy wspólny i nerw łydkowy |
| 53 | `s-skora-konczyny-dolnej` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 32 | do zrobienia | `p-skora-konczyny-dolnej` | – | – | Skóra kończyny dolnej – mapa pól |
| 54 | `s-miesnie-konczyny-dolnej` | obwodowy | Mapa skóry | mapa mięśni | 4 | duża | 19 | do zrobienia | `p-skora-konczyny-dolnej` | – | – | Mięśnie kończyny dolnej w kolorach nerwów |
| 55 | `s-otwory-podstawy-czaszki` | obwodowy | Tablica powierzchni | miejsca | 4 | duża | 49 | do zrobienia | `p-otwory-podstawy-czaszki` | – | – | Podstawa czaszki – którędy wychodzi który nerw |
| 56 | `s-zatoka-jamista` | obwodowy | Przekrój | przekrój | 2 | mała | 23 | do zrobienia | `p-nerw-rdzeniowy` | – | – | Zatoka jamista – nerwy w ścianie i w środku |
| 57 | `s-nerw-wzrokowy` | obwodowy | Drzewko nerwu | schemat nerwu | 1 | mała | 16 | do zrobienia | `p-nerw-kulszowy` | – | – | Nerw wzrokowy (II) – od gałki do pasma |
| 58 | `s-nerwy-galki-ocznej` | obwodowy | Drzewko nerwu | schemat nerwu | 2 | średnia | 32 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| 59 | `s-nerw-trojdzielny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 46 | do zrobienia | `p-nerw-trojdzielny` | – | – | Nerw trójdzielny (V) – trzy gałęzie na jednym rysunku |
| 60 | `s-nerw-oczny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 37 | do zrobienia | `p-nerw-oczny` | – | – | Nerw oczny (V1) |
| 61 | `s-nerw-szczekowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 49 | do zrobienia | `p-nerw-oczny` | – | – | Nerw szczękowy (V2) |
| 62 | `s-nerw-zuchwowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 55 | do zrobienia | `p-nerw-trojdzielny` | – | – | Nerw żuchwowy (V3) |
| 63 | `s-nerw-twarzowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 38 | gotowa jako wzór | – | – | – | Nerw twarzowy (VII) – od pnia mózgu do mięśni wyrazowych |
| 64 | `s-nerw-jezykowo-gardlowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 28 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw językowo-gardłowy (IX) |
| 65 | `s-nerw-bledny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 51 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw błędny (X) – głowa, szyja, klatka, brzuch |
| 66 | `s-nerw-dodatkowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 16 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw dodatkowy (XI) |
| 67 | `s-nerw-podjezykowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 16 | do zrobienia | `p-nerw-jezykowo-gardlowy` | – | – | Nerw podjęzykowy (XII) |
| 68 | `s-cztery-zwoje` | obwodowy | Tablica porównawcza | porównanie | 3 | średnia | 28 | do zrobienia | `p-cztery-zwoje` | – | – | Cztery zwoje głowy obok siebie |
| 69 | `s-zwoj-rzeskowy` | obwodowy | Drzewko nerwu | schemat zwoju | 1 | mała | 13 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Zwój rzęskowy |
| 70 | `s-zwoj-skrzydlowo-podniebienny` | obwodowy | Drzewko nerwu | schemat zwoju | 2 | średnia | 32 | do zrobienia | `p-nerw-oczny` | – | – | Zwój skrzydłowo-podniebienny |
| 71 | `s-zwoj-podzuchwowy` | obwodowy | Drzewko nerwu | schemat zwoju | 1 | mała | 13 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Zwój podżuchwowy (i podjęzykowy) |
| 72 | `s-zwoj-uszny` | obwodowy | Drzewko nerwu | schemat zwoju | 2 | średnia | 20 | do zrobienia | `p-nerw-trojdzielny` | – | – | Zwój uszny |
| 73 | `s-gruczol-lzowy` | obwodowy | Droga | droga | 2 | średnia | 26 | do zrobienia | `p-gruczol-lzowy` | – | – | Droga do gruczołu łzowego |
| 74 | `s-slinianki` | obwodowy | Droga | droga | 2 | średnia | 25 | do zrobienia | `p-gruczol-lzowy` | – | – | Drogi do trzech ślinianek |
| 75 | `s-oko-autonomiczne` | obwodowy | Droga | droga | 2 | średnia | 30 | do zrobienia | `p-gruczol-lzowy` | – | – | Źrenica i powieka – co zwęża, a co rozszerza |
| 76 | `s-oko-i-powieki` | obwodowy | Tablica porównawcza | narząd | 4 | średnia | 43 | do zrobienia | `p-cztery-zwoje` | – | – | Oko i powieki – wszystkie nerwy naraz |
| 77 | `s-skora-glowy` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 33 | do zrobienia | `p-skora-glowy` | – | – | Skóra głowy, szyi i małżowiny – mapa pól |
| 78 | `s-autonomiczny-przeglad` | obwodowy | Schemat połączeń | układ | 4 | duża | 38 | do zrobienia | `p-autonomiczny-przeglad` | – | – | Układ autonomiczny – całość na jednym rysunku |
| 79 | `s-dwa-neurony` | obwodowy | Schemat połączeń | schemat budowy | 2 | średnia | 16 | do zrobienia | `p-autonomiczny-przeglad` | – | – | Dwa neurony – przed zwojem i za zwojem |
| 80 | `s-galezie-laczace` | obwodowy | Droga | droga | 2 | średnia | 21 | do zrobienia | `p-gruczol-lzowy` | – | – | Gałęzie łączące – biała wchodzi, szara wraca |
| 81 | `s-pien-wspolczulny` | obwodowy | Schemat połączeń | układ | 4 | duża | 37 | do zrobienia | `p-pien-wspolczulny` | – | – | Pień współczulny od czaszki do kości guzicznej |
| 82 | `s-wspolczulny-szyja-i-glowa` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 48 | do zrobienia | `p-nerwy-galki-ocznej` | – | – | Część szyjna pnia i droga współczulna do głowy |
| 83 | `s-splot-sercowy` | obwodowy | Splot | splot | 2 | średnia | 24 | do zrobienia | `p-splot-sercowy` | – | – | Splot sercowy – cztery źródła z góry |
| 84 | `s-splot-trzewny` | obwodowy | Splot | splot | 3 | duża | 39 | do zrobienia | `p-splot-sercowy` | – | – | Splot trzewny – korzenie, zwoje, sploty na tętnicach |
| 85 | `s-splot-podbrzuszny-dolny` | obwodowy | Splot | splot | 2 | średnia | 27 | do zrobienia | `p-splot-sercowy` | – | – | Splot podbrzuszny dolny – miednica męska i żeńska |
| 86 | `s-pien-podzial` | pien | Tablica powierzchni | widok | 3 | średnia | 27 | do zrobienia | `p-pien-podzial` | – | – | Trzy piętra pnia – położenie i granice |
| 87 | `s-pien-od-przodu` | pien | Tablica powierzchni | widok | 4 | średnia | 38 | do zrobienia | `p-pien-od-przodu` | – | – | Pień od przodu – powierzchnia brzuszna |
| 88 | `s-pien-od-tylu` | pien | Tablica powierzchni | widok | 4 | średnia | 35 | do zrobienia | `p-pien-od-przodu` | – | – | Pień od tyłu – powierzchnia grzbietowa |
| 89 | `s-wyjscia-z-mozgowia` | pien | Tablica powierzchni | widok | 4 | średnia | 39 | do zrobienia | `p-wyjscia-z-mozgowia` | `s-podstawa-mozgowia` | `s-podstawa-mozgowia` | Dwanaście par na podstawie mózgowia |
| 90 | `s-dol-rownolegloboczny` | pien | Tablica powierzchni | widok | 4 | duża | 32 | do zrobienia | `p-dol-rownolegloboczny` | – | – | Dół równoległoboczny – granice i pola |
| 91 | `s-pien-w-plasterkach` | pien | Schemat połączeń | układ | 4 | średnia | 30 | do zrobienia | `p-pien-w-plasterkach` | – | – | Pień w plasterkach – osiem przekrojów od dołu do góry |
| 92 | `s-przekroj-oliwki` | pien | Przekrój | przekrój | 4 | duża | 40 | do zrobienia | `p-przekroj-oliwki` | – | – | Przekrój 3 – rdzeń przedłużony przez oliwki |
| 93 | `s-przekroj-mostu-dolny` | pien | Przekrój | przekrój | 4 | duża | 37 | do zrobienia | `p-przekroj-oliwki` | – | – | Przekrój 4 – most na wysokości wzgórka nerwu twarzowego |
| 94 | `s-przekroj-wzgorki-gorne` | pien | Przekrój | przekrój | 4 | duża | 31 | do zrobienia | `p-przekroj-wzgorki-gorne` | – | – | Przekrój 8 – śródmózgowie na wysokości wzgórków górnych |
| 95 | `s-jadra-nerwow-czaszkowych` | pien | Tablica powierzchni | mapa jąder | 4 | duża | 52 | do zrobienia | `p-jadra-nerwow-czaszkowych` | – | – | Jądra nerwów czaszkowych w pniu mózgu |
| 96 | `s-jadra-nerwu-trojdzielnego` | pien | Tablica powierzchni | mapa jąder | 3 | średnia | 23 | do zrobienia | `p-jadra-nerwow-czaszkowych` | – | – | Nerw trójdzielny – cztery jądra na trzech piętrach |
| 97 | `s-kolano-nerwu-twarzowego` | pien | Droga | droga | 1 | średnia | 18 | do zrobienia | `p-kolano-nerwu-twarzowego` | – | – | Nerwy VI i VII w moście – włókna jednego obchodzą jądro drugiego |
| 98 | `s-jadra-ix-x-xi` | pien | Droga | droga | 2 | średnia | 20 | do zrobienia | `p-jadra-ix-x-xi` | – | – | Nerwy IX, X i XI – wspólne jądra |
| 99 | `s-droga-korowo-jadrowa` | pien | Droga | droga | 2 | średnia | 20 | do zrobienia | `p-kolano-nerwu-twarzowego` | – | – | Droga korowo-jądrowa – które jądra dostają włókna z obu stron, a które z jednej |
| 100 | `s-wstegi` | pien | Droga | droga | 2 | średnia | 32 | do zrobienia | `p-kolano-nerwu-twarzowego` | – | – | Cztery wstęgi – czucie w drodze do wzgórza |
| 101 | `s-dwa-skrzyzowania` | pien | Tablica porównawcza | porównanie | 2 | mała | 14 | do zrobienia | `p-dwa-skrzyzowania` | – | – | Dwa skrzyżowania rdzenia przedłużonego – piramid i wstęg |
| 102 | `s-peczek-podluzny-przysrodkowy` | pien | Droga | droga | 1 | średnia | 18 | do zrobienia | `p-jadra-ix-x-xi` | – | – | Pęczek podłużny przyśrodkowy – od przedsionka do mięśni oka |
| 103 | `s-jadra-przedsionkowe-polaczenia` | pien | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | `p-jadra-przedsionkowe-polaczenia` | – | – | Jądra przedsionkowe – cztery jądra, pięć kierunków |
| 104 | `s-istota-czarna` | pien | Schemat połączeń | połączenia | 2 | średnia | 17 | do zrobienia | `p-jadra-przedsionkowe-polaczenia` | – | – | Istota czarna – dwie warstwy i wymiana z prążkowiem |
| 105 | `s-srodmozgowie-warstwy` | pien | Przekrój | przekrój | 1 | mała | 16 | do zrobienia | `p-przekroj-wzgorki-gorne` | – | – | Śródmózgowie – z czego się składa |
| 106 | `s-twor-siatkowaty` | pien | Tablica powierzchni | mapa jąder | 3 | średnia | 24 | do zrobienia | `p-pien-podzial` | – | – | Twór siatkowaty – zasięg i najważniejsze jądra |
| 107 | `s-tetnice-pnia` | pien | Tablica powierzchni | widok | 4 | średnia | 35 | do zrobienia | `p-dol-rownolegloboczny` | – | – | Tętnice pnia mózgu |
| 108 | `s-platy-i-granice` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 20 | do zrobienia | `p-platy-i-granice` | – | – | Płaty mózgu i ich granice |
| 109 | `s-powierzchnia-gorno-boczna` | kresomozgowie | Tablica powierzchni | widok | 4 | duża | 49 | do zrobienia | `p-platy-i-granice` | – | – | Powierzchnia górno-boczna – bruzdy i zakręty |
| 110 | `s-powierzchnia-przysrodkowa` | kresomozgowie | Tablica powierzchni | widok | 4 | duża | 33 | do zrobienia | `p-powierzchnia-przysrodkowa` | – | – | Powierzchnia przyśrodkowa – sześć bruzd i zakręty między nimi |
| 111 | `s-powierzchnia-dolna-polkuli` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 31 | do zrobienia | `p-powierzchnia-dolna-polkuli` | – | – | Powierzchnia dolna półkuli – bruzdy i zakręty |
| 112 | `s-podstawa-mozgowia` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 31 | do zrobienia | `p-wyjscia-z-mozgowia` | `s-wyjscia-z-mozgowia` | `s-wyjscia-z-mozgowia` | Podstawa mózgowia – co widać od spodu |
| 113 | `s-plat-czolowy` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 29 | do zrobienia | `p-powierzchnia-przysrodkowa` | – | – | Płat czołowy – trzy powierzchnie |
| 114 | `s-wyspa` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 24 | do zrobienia | `p-wyspa` | – | – | Wyspa – piąty płat pod wieczkami |
| 115 | `s-osrodki-korowe` | kresomozgowie | Tablica powierzchni | mapa | 4 | duża | 45 | do zrobienia | `p-osrodki-korowe` | – | – | Co gdzie leży w korze – ośrodki |
| 116 | `s-kora-ruchowa-i-czuciowa` | kresomozgowie | Tablica powierzchni | mapa | 3 | średnia | 24 | do zrobienia | `p-osrodki-korowe` | – | – | Ruch przed bruzdą środkową, czucie za nią – kolejność części ciała |
| 117 | `s-osrodki-mowy` | kresomozgowie | Tablica powierzchni | mapa | 2 | mała | 17 | do zrobienia | `p-osrodki-mowy` | – | – | Mowa – dwa ośrodki w półkuli dominującej |
| 118 | `s-wechomozgowie` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 27 | do zrobienia | `p-osrodki-mowy` | – | – | Węchomózgowie od spodu – od opuszki do haka |
| 119 | `s-uklad-limbiczny` | kresomozgowie | Schemat połączeń | układ | 4 | duża | 35 | do zrobienia | `p-uklad-limbiczny` | – | – | Układ limbiczny – pięć grup |
| 120 | `s-plat-limbiczny` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 24 | do zrobienia | `p-wyspa` | – | – | Płat limbiczny – pas obwodowy i dośrodkowy |
| 121 | `s-hipokamp-przekroj` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 27 | do zrobienia | `p-hipokamp-przekroj` | – | – | Hipokamp w przekroju – kora zwinięta w literę S |
| 122 | `s-sklepienie` | kresomozgowie | Droga | droga | 2 | średnia | 21 | do zrobienia | `p-sklepienie` | – | – | Sklepienie – z hipokampa do ciała suteczkowatego |
| 123 | `s-komora-boczna-czesci` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 19 | do zrobienia | `p-powierzchnia-dolna-polkuli` | – | – | Komora boczna – trzy rogi i część środkowa |
| 124 | `s-rog-przedni` | kresomozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | `p-rog-przedni` | – | – | Róg przedni – trzy ściany |
| 125 | `s-czesc-srodkowa-komory` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 23 | do zrobienia | `p-rog-przedni` | – | – | Część środkowa komory – pięć tworów na dnie |
| 126 | `s-rog-dolny` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 25 | do zrobienia | `p-hipokamp-przekroj` | – | – | Róg dolny – dwie skośne ściany |
| 127 | `s-rog-tylny` | kresomozgowie | Przekrój | przekrój | 2 | mała | 19 | do zrobienia | `p-hipokamp-przekroj` | – | – | Róg tylny – ostroga ptasia i obicie |
| 128 | `s-jadra-podstawne-podzial` | kresomozgowie | Schemat połączeń | układ | 2 | mała | 19 | do zrobienia | `p-uklad-limbiczny` | – | – | Jądra podstawne – kto z kim |
| 129 | `s-cialo-prazkowane` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 19 | do zrobienia | `p-cialo-prazkowane` | – | – | Ciało prążkowane – podkowa jądra ogoniastego dookoła soczewkowatego |
| 130 | `s-przekroj-poziomy` | kresomozgowie | Przekrój | przekrój | 4 | duża | 36 | do zrobienia | `p-przekroj-poziomy` | – | – | Przekrój poziomy przez jądra podstawne |
| 131 | `s-przekroj-czolowy-ciala-suteczkowate` | kresomozgowie | Przekrój | przekrój | 4 | duża | 49 | do zrobienia | `p-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-miedzymozgowia` | `s-przekroj-czolowy-miedzymozgowia` | Przekrój czołowy przez ciała suteczkowate |
| 132 | `s-przedmurze-i-torebki` | kresomozgowie | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | `p-przekroj-poziomy` | – | – | Od skorupy do wyspy – przedmurze między dwiema torebkami |
| 133 | `s-polaczenia-prazkowia` | kresomozgowie | Schemat połączeń | połączenia | 3 | średnia | 28 | do zrobienia | `p-polaczenia-prazkowia` | – | – | Połączenia prążkowia – obwód przez gałkę bladą i wzgórze |
| 134 | `s-uklad-pozapiramidowy` | kresomozgowie | Schemat połączeń | układ | 4 | średnia | 39 | do zrobienia | `p-polaczenia-prazkowia` | – | – | Układ pozapiramidowy – ośrodki od kory po rdzeń kręgowy |
| 135 | `s-budowa-polkuli` | kresomozgowie | Przekrój | przekrój | 2 | mała | 18 | do zrobienia | `p-przekroj-poziomy` | – | – | Z czego zbudowana jest półkula – kora, istota biała, jądra, komora |
| 136 | `s-trzy-rodzaje-wlokien` | kresomozgowie | Tablica porównawcza | porównanie | 3 | średnia | 23 | do zrobienia | `p-trzy-rodzaje-wlokien` | – | – | Trzy rodzaje włókien – rzutowe, spoidłowe, kojarzeniowe |
| 137 | `s-peczki-kojarzeniowe` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 23 | do zrobienia | `p-osrodki-mowy` | – | – | Długie pęczki kojarzeniowe – sześć połączeń w jednej półkuli |
| 138 | `s-cialo-modzelowate` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 30 | do zrobienia | `p-cialo-modzelowate` | – | – | Ciało modzelowate – części i promienistość |
| 139 | `s-kresomozgowie-srodkowe` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 17 | do zrobienia | `p-cialo-modzelowate` | – | – | Kresomózgowie środkowe – mała część między półkulami |
| 140 | `s-torebka-wewnetrzna-czesci` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 19 | do zrobienia | `p-cialo-prazkowane` | – | – | Torebka wewnętrzna – sześć części |
| 141 | `s-torebka-wewnetrzna-drogi` | kresomozgowie | Przekrój | przekrój | 4 | średnia | 32 | do zrobienia | `p-torebka-wewnetrzna-drogi` | – | – | Torebka wewnętrzna – co którędy biegnie |
| 142 | `s-torebka-somatotopia` | kresomozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | `p-torebka-wewnetrzna-drogi` | – | – | Torebka wewnętrzna – kolejność części ciała |
| 143 | `s-miedzymozgowie-podzial` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 23 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Międzymózgowie – z czego się składa |
| 144 | `s-miedzymozgowie-od-dolu` | miedzymozgowie | Tablica powierzchni | widok | 3 | średnia | 20 | do zrobienia | `p-miedzymozgowie-od-dolu` | – | – | Międzymózgowie od dołu – ciała suteczkowate, guz z lejkiem, skrzyżowanie |
| 145 | `s-miedzymozgowie-od-gory` | miedzymozgowie | Tablica powierzchni | widok | 3 | średnia | 26 | do zrobienia | `p-miedzymozgowie-od-gory` | – | – | Międzymózgowie od góry – wzgórze i to, co na nim leży |
| 146 | `s-ciala-kolankowate` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | `p-ciala-kolankowate` | – | – | Ciała kolankowate – boczne dla wzroku, przyśrodkowe dla słuchu |
| 147 | `s-wzgorze-blaszki` | miedzymozgowie | Schemat połączeń | schemat budowy | 2 | średnia | 17 | do zrobienia | `p-wzgorze-blaszki` | – | – | Blaszka rdzenna dzieli wzgórze – siedem grup jąder |
| 148 | `s-wzgorze-jadra` | miedzymozgowie | Tablica powierzchni | mapa jąder | 4 | duża | 30 | do zrobienia | `p-wzgorze-jadra` | – | – | Jądra wzgórza – mapa |
| 149 | `s-wzgorze-wejscia-wyjscia` | miedzymozgowie | Schemat połączeń | połączenia | 4 | duża | 47 | do zrobienia | `p-wzgorze-blaszki` | – | – | Co dochodzi do jąder wzgórza i dokąd one wysyłają |
| 150 | `s-wzgorze-i-kora` | miedzymozgowie | Tablica powierzchni | mapa | 3 | średnia | 21 | do zrobienia | `p-wzgorze-jadra` | – | – | Jądro wzgórza i jego pole kory |
| 151 | `s-wzgorze-specyficzne` | miedzymozgowie | Tablica porównawcza | porównanie | 2 | mała | 17 | do zrobienia | `p-wzgorze-specyficzne` | – | – | Jądra specyficzne i niespecyficzne |
| 152 | `s-komora-trzecia-sciany` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 27 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Komora trzecia – sześć ścian |
| 153 | `s-komora-trzecia-zachylki` | miedzymozgowie | Tablica powierzchni | widok | 2 | mała | 23 | do zrobienia | `p-miedzymozgowie-od-dolu` | – | – | Zachyłki komory trzeciej – trzy z przodu, dwa z tyłu, szósty nie zawsze |
| 154 | `s-nadwzgorze` | miedzymozgowie | Tablica powierzchni | widok | 3 | średnia | 19 | do zrobienia | `p-miedzymozgowie-od-gory` | – | – | Nadwzgórze – trójkąt uzdeczki, dwa spoidła i szyszynka |
| 155 | `s-nadwzgorze-polaczenia` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 22 | do zrobienia | `p-ciala-kolankowate` | – | – | Jądra uzdeczki – prążek rdzenny wchodzi, pęczek tyłozgięty wychodzi |
| 156 | `s-podwzgorze-podzial` | miedzymozgowie | Schemat połączeń | schemat budowy | 2 | mała | 21 | do zrobienia | `p-ciala-kolankowate` | – | – | Podwzgórze – trzy odcinki od przodu do tyłu, dwie części od środka do boku |
| 157 | `s-podwzgorze-jadra` | miedzymozgowie | Tablica powierzchni | mapa jąder | 4 | duża | 31 | do zrobienia | `p-podwzgorze-jadra` | – | – | Jądra podwzgórza na ścianie komory trzeciej |
| 158 | `s-podwzgorze-dochodzace` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 23 | do zrobienia | `p-podwzgorze-dochodzace` | – | – | Co dochodzi do podwzgórza |
| 159 | `s-podwzgorze-odprowadzajace` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | `p-podwzgorze-dochodzace` | – | – | Dokąd wysyła podwzgórze |
| 160 | `s-cialo-suteczkowate` | miedzymozgowie | Schemat połączeń | połączenia | 2 | mała | 22 | do zrobienia | `p-podwzgorze-dochodzace` | – | – | Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa |
| 161 | `s-podwzgorze-czynnosci` | miedzymozgowie | Tablica powierzchni | mapa | 3 | średnia | 20 | do zrobienia | `p-podwzgorze-jadra` | – | – | Co gdzie reguluje podwzgórze |
| 162 | `s-przysadka-plat-tylny` | miedzymozgowie | Droga | droga | 1 | średnia | 15 | do zrobienia | `p-przysadka-plat-tylny` | – | – | Podwzgórze i płat tylny – dwa hormony jadą włóknami |
| 163 | `s-uklad-wrotny-przysadki` | miedzymozgowie | Droga | droga | 2 | średnia | 19 | do zrobienia | `p-przysadka-plat-tylny` | – | – | Podwzgórze i płat przedni – hormony przez układ wrotny |
| 164 | `s-niskowzgorze` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 20 | do zrobienia | `p-miedzymozgowie-podzial` | – | – | Niskowzgórze warstwa po warstwie – między wzgórzem a odnogą mózgu |
| 165 | `s-przekroj-czolowy-miedzymozgowia` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 43 | do zrobienia | `p-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-ciala-suteczkowate` | Przekrój czołowy międzymózgowia – na wysokości ciał suteczkowatych |
| 166 | `s-podzial-drog` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 3 | mała | 29 | do zrobienia | `p-podzial-drog` | – | – | Drogi nerwowe – trzy grupy |
| 167 | `s-drogi-rdzenia-na-przekroju` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 46 | do zrobienia | `p-drogi-rdzenia-na-przekroju` | `s-trzy-sznury` | – | Przekrój rdzenia – która droga w którym sznurze |
| 168 | `s-drogi-czucia-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 32 | do zrobienia | `p-drogi-czucia-porownanie` | – | – | Trzy drogi z rdzenia w górę – do wzgórza, do opuszki, do móżdżku |
| 169 | `s-gdzie-krzyzuja-sie-drogi` | drogi-opony | Droga | Droga | 2 | duża | 22 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Trzy drogi, trzy miejsca skrzyżowania |
| 170 | `s-droga-rdzeniowo-wzgorzowa` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Drogi rdzeniowo-wzgórzowe – ból i temperatura z boku, dotyk z przodu |
| 171 | `s-drogi-rdzeniowo-opuszkowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty |
| 172 | `s-drogi-rdzeniowo-mozdzkowe` | drogi-opony | Droga | Droga | 1 | średnia | 17 | do zrobienia | `p-gdzie-krzyzuja-sie-drogi` | – | – | Drogi rdzeniowo-móżdżkowe – tylna i przednia |
| 173 | `s-droga-czucia-z-twarzy` | drogi-opony | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-droga-czucia-z-twarzy` | – | – | Czucie z twarzy – trzy neurony nerwu trójdzielnego |
| 174 | `s-droga-wzrokowa` | drogi-opony | Droga | Droga | 2 | duża | 28 | do zrobienia | `p-droga-wzrokowa` | – | – | Droga wzrokowa – cztery neurony od siatkówki do kory |
| 175 | `s-droga-wzrokowa-uszkodzenia` | drogi-opony | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-droga-wzrokowa` | – | – | Uszkodzona droga wzrokowa – co znika z pola widzenia |
| 176 | `s-droga-sluchowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-czucia-z-twarzy` | – | – | Droga słuchowa – od ślimaka do zakrętów poprzecznych |
| 177 | `s-droga-smakowa` | drogi-opony | Droga | Droga | 1 | mała | 18 | do zrobienia | `p-droga-czucia-z-twarzy` | – | – | Droga smakowa – trzy nerwy, jedno jądro |
| 178 | `s-droga-korowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 19 | gotowa jako wzór | – | – | – | Droga korowo-rdzeniowa – od kory do rogu przedniego |
| 179 | `s-dwa-neurony-ruchowe` | drogi-opony | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-droga-wzrokowa` | – | – | Neuron ośrodkowy i obwodowy – dwa ogniwa ruchu dowolnego |
| 180 | `s-piramidowe-a-pozapiramidowe` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | `p-podzial-drog` | – | – | Układ piramidowy i pozapiramidowy obok siebie |
| 181 | `s-drogi-pozapiramidowe` | drogi-opony | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-droga-wzrokowa` | – | – | Sześć dróg z pnia do rdzenia |
| 182 | `s-tetnice-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 18 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice rdzenia – krew z góry i z boków |
| 183 | `s-tetnice-mozgowia-drzewko` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice mózgowia – z dwóch źródeł do wszystkich gałęzi |
| 184 | `s-kolo-tetnicze` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-kolo-tetnicze` | – | – | Koło tętnicze mózgu |
| 185 | `s-tetnica-przednia-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-kolo-tetnicze` | – | – | Tętnica przednia mózgu – łuk dokoła ciała modzelowatego |
| 186 | `s-tetnica-srodkowa-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-kolo-tetnicze` | – | – | Tętnica środkowa mózgu – z głębi bruzdy bocznej na powierzchnię |
| 187 | `s-tetnica-tylna-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-tetnica-tylna-mozgu` | – | – | Tętnica tylna mózgu – dokoła śródmózgowia do kory wzrokowej |
| 188 | `s-obszary-tetnic-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-tetnica-tylna-mozgu` | – | – | Trzy tętnice na trzech powierzchniach – kto co zaopatruje |
| 189 | `s-galezie-srodkowe-i-korowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | `p-galezie-srodkowe-i-korowe` | – | – | Dwa rodzaje gałęzi – w głąb do jąder i na powierzchnię do kory |
| 190 | `s-zyly-glebokie` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-zyly-glebokie` | – | – | Żyła wielka mózgu – z czego powstaje i dokąd uchodzi |
| 191 | `s-zatoki-uklad` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 22 | do zrobienia | `p-zyly-glebokie` | – | – | Zatoki opony twardej – grupa górna i dolna |
| 192 | `s-wypustki-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | `p-wypustki-opony-twardej` | – | – | Wypustki opony twardej – sierp, namiot, mniejszy sierp i przepona |
| 193 | `s-opony-mozgowia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 22 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Od skóry do kory – opony na szczycie głowy |
| 194 | `s-opony-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | `p-galezie-srodkowe-i-korowe` | – | – | Rdzeń w kanale kręgowym – opony i trzy przestrzenie |
| 195 | `s-opony-rdzen-a-mozgowie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 23 | do zrobienia | `p-podzial-drog` | – | – | Opony rdzenia i mózgowia – co się różni |
| 196 | `s-komory-uklad` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 23 | do zrobienia | `p-wypustki-opony-twardej` | – | – | Komory mózgowia – cztery komory i przejścia między nimi |
| 197 | `s-krazenie-plynu` | drogi-opony | Obieg | Obieg | 4 | duża | 22 | do zrobienia | `p-krazenie-plynu` | – | – | Płyn mózgowo-rdzeniowy – od splotów do ziarnistości |
| 198 | `s-odplyw-plynu` | drogi-opony | Przekrój | Przekrój | 2 | mała | 8 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Trzy drogi odpływu płynu |
| 199 | `s-zbiorniki` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-opony-mozgowia-przekroj` | – | – | Zbiorniki podpajęczynówkowe |
| 200 | `s-rdzen-w-calosci` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | `p-rdzen-w-calosci` | – | – | Rdzeń kręgowy w całości – dwa zgrubienia, stożek i nić |
| 201 | `s-neuromery-a-kregi` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 16 | do zrobienia | `p-neuromery-a-kregi` | `s-ogon-konski` | `s-ogon-konski` | Neuromery a kręgi – dlaczego dolne leżą tak wysoko |
| 202 | `s-rdzen-powierzchnia` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | `p-rdzen-w-calosci` | – | – | Powierzchnia rdzenia – bruzdy, sznury i korzenie |
| 203 | `s-przekroj-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 35 | do zrobienia | `p-przekroj-rdzenia` | – | – | Przekrój rdzenia – rogi w środku, sznury dookoła |
| 204 | `s-jadra-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 28 | do zrobienia | `p-jadra-rdzenia` | – | – | Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy |
| 205 | `s-blaszki-istoty-szarej` | rdzen | Przekrój | Przekrój | 2 | mała | 24 | do zrobienia | `p-jadra-rdzenia` | – | – | Dziesięć blaszek – ta sama istota szara, inny podział |
| 206 | `s-rog-boczny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 20 | do zrobienia | `p-jadra-rdzenia` | – | – | Róg boczny – skąd wychodzi układ współczulny |
| 207 | `s-rdzen-na-czterech-poziomach` | rdzen | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-drogi-na-poziomach` | `s-drogi-na-poziomach` | Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju |
| 208 | `s-wejscie-korzenia-grzbietowego` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | `p-wejscie-korzenia-grzbietowego` | – | – | Dwie wiązki korzenia grzbietowego – tu rozchodzą się rodzaje czucia |
| 209 | `s-drogi-wlasne` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-przekroj-rdzenia` | – | – | Drogi własne rdzenia – pas tuż przy istocie szarej |
| 210 | `s-luk-odruchowy` | rdzen | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-luk-odruchowy` | – | – | Łuk odruchowy – prosty z dwóch neuronów, złożony z wielu |
| 211 | `s-pecherzyki-mozgowia` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 27 | do zrobienia | `p-pecherzyki-mozgowia` | – | – | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| 212 | `s-typy-neuronow` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 20 | do zrobienia | `p-pecherzyki-mozgowia` | – | – | Typy neuronów – cztery sposoby podziału |
| 213 | `s-mozdzek-od-gory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-mozdzek-od-gory` | – | – | Móżdżek od góry – płaciki, szczeliny, wcięcia |
| 214 | `s-mozdzek-od-dolu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 34 | do zrobienia | `p-mozdzek-od-gory` | – | – | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| 215 | `s-placiki-pary` | mozdzek | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 38 | do zrobienia | `p-placiki-pary` | `s-platy-mozdzku` | `s-platy-mozdzku` | Rozwinięty móżdżek – płacik robaka i jego para w półkuli |
| 216 | `s-mozdzek-trzy-czesci` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-mozdzek-trzy-czesci` | – | – | Móżdżek dawny, stary i nowy – z czym połączony i za co odpowiada |
| 217 | `s-mozdzek-uszkodzenie` | mozdzek | Tablica porównawcza | Tablica porównawcza | 2 | mała | 16 | do zrobienia | `p-mozdzek-uszkodzenie` | – | – | Uszkodzony móżdżek – równowaga, napięcie, współpraca mięśni |
| 218 | `s-robak-przekroj` | mozdzek | Przekrój | Przekrój | 4 | średnia | 33 | do zrobienia | `p-robak-przekroj` | `s-komora-czwarta-sciany` | `s-komora-czwarta-sciany` | Drzewo życia – robak przecięty pośrodku |
| 219 | `s-jadra-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-robak-przekroj` | – | – | Jądra móżdżku – cztery, od boku ku środkowi |
| 220 | `s-konary-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-mozdzek-trzy-czesci` | – | – | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| 221 | `s-komora-czwarta-sciany` | mozdzek | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `p-robak-przekroj` | `s-robak-przekroj` | `s-robak-przekroj` | Komora czwarta – namiot nad dołem równoległobocznym |
| 222 | `s-komora-czwarta-strop` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | `p-komora-czwarta-strop` | – | – | Strop komory czwartej – z czego jest uszyty |
| 223 | `s-komora-czwarta-zachylki-otwory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 27 | do zrobienia | `p-komora-czwarta-strop` | – | – | Zachyłki i otwory komory czwartej – którędy wypływa płyn |
| 224 | `s-galka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-galka-przekroj` | – | – | Gałka oczna w przekroju – trzy błony i to, co w środku |
| 225 | `s-sciana-galki` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-galka-przekroj` | – | – | Ściana gałki – warstwa po warstwie, od twardówki do siatkówki |
| 226 | `s-rogowka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 18 | do zrobienia | `p-rogowka` | – | – | Rogówka – pięć warstw i jej brzeg |
| 227 | `s-przedni-odcinek` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-przedni-odcinek` | `s-ciecz-wodnista`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` | Komory oka – co je ogranicza |
| 228 | `s-ciecz-wodnista` | oko | Obieg | Obieg | 3 | średnia | 24 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek` | Ciecz wodnista – skąd się bierze i którędy odpływa |
| 229 | `s-cialo-rzeskowe` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | `p-cialo-rzeskowe` | – | – | Ciało rzęskowe – obrączka, wieniec i mięsień |
| 230 | `s-teczowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-cialo-rzeskowe` | – | – | Tęczówka – z przodu i w przekroju |
| 231 | `s-soczewka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 20 | do zrobienia | `p-rogowka` | – | – | Soczewka – powierzchnie i warstwy |
| 232 | `s-akomodacja` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek`, `s-kat-teczowkowo-rogowkowy` | Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt |
| 233 | `s-siatkowka-czesci` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-cialo-rzeskowe` | – | – | Siatkówka – część, która widzi, i część ślepa |
| 234 | `s-siatkowka-warstwy` | oko | Przekrój narządu | Przekrój narządu | 4 | duża | 23 | do zrobienia | `p-siatkowka-warstwy` | `s-plamka-w-przekroju` | `s-plamka-w-przekroju` | Dziesięć warstw siatkówki i trzy neurony |
| 235 | `s-dno-oka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | `p-dno-oka` | – | – | Dno oka – tarcza, plamka i cztery gałęzie naczyń |
| 236 | `s-miesnie-galki` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 21 | do zrobienia | `p-dno-oka` | – | – | Mięśnie oka – skąd dokąd |
| 237 | `s-ruchy-galki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | średnia | 16 | do zrobienia | `p-ruchy-galki` | – | – | Który mięsień w którą stronę kieruje oko |
| 238 | `s-oczodol-przekroj-czolowy` | oko | Przekrój | Przekrój | 4 | duża | 30 | do zrobienia | `p-oczodol-przekroj-czolowy` | – | – | Oczodół w przekroju – co nad gałką, co obok, co pod nią |
| 239 | `s-miesnie-gladkie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 25 | do zrobienia | `p-ruchy-galki` | – | – | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| 240 | `s-powieka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-powieka-przekroj` | – | – | Powieka w przekroju – cztery warstwy i brzeg |
| 241 | `s-tarczka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | `p-tarczka` | – | – | Tarczka – szkielet powieki |
| 242 | `s-spojowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 28 | do zrobienia | `p-rogowka` | – | – | Spojówka – trzy części i worek między nimi |
| 243 | `s-kat-przysrodkowy-oka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 16 | do zrobienia | `p-tarczka` | – | – | Kąt przyśrodkowy oka – fałd, mięsko, jeziorko i dwa punkty |
| 244 | `s-droga-lez` | oko | Obieg | Obieg | 3 | średnia | 25 | do zrobienia | `p-droga-lez` | – | – | Droga łez – z gruczołu do nosa |
| 245 | `s-naczynia-galki` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 24 | do zrobienia | `p-naczynia-galki` | – | – | Naczynia gałki ocznej – dwa osobne układy |
| 246 | `s-nerwy-w-galce` | oko | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-nerwy-w-galce` | – | – | Nerwy w gałce ocznej – czucie, zwężanie, rozszerzanie |

### Fala 2 (174)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 247 | `o-kosc-skroniowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 50 | jest w postaci podstawowej | – | – | – | Kość skroniowa – nerwy VII i VIII, jama bębenkowa |
| 248 | `o-reka` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | – | – | Ręka |
| 249 | `o-tulow` | obwodowy | Okolica 3D | 3d | 3 | średnia | 44 | jest w postaci podstawowej | – | – | `o-rdzen-kregowy` | Tułów – nerwy rdzeniowe, międzyżebrowe i grzbiet |
| 250 | `o-miednica-i-krocze` | obwodowy | Okolica 3D | 3d | 4 | duża | 55 | jest w postaci podstawowej | – | – | – | Miednica i krocze – nerw sromowy i splot podbrzuszny dolny |
| 251 | `o-stopa` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | – | – | Stopa |
| 252 | `o-uklad-autonomiczny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 52 | jest w postaci podstawowej | – | – | – | Układ autonomiczny – pień współczulny i sploty od szyi do miednicy |
| 253 | `o-wyspa` | kresomozgowie | Okolica 3D | 3d | 2 | średnia | 29 | do zrobienia | – | – | – | Wyspa i wieczka – bruzda boczna otwarta |
| 254 | `o-wlokna-polkul` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 60 | do zrobienia | – | – | – | Istota biała – ciało modzelowate, spoidła i pęczki włókien |
| 255 | `o-komora-trzecia` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 49 | do zrobienia | – | – | – | Komora trzecia i nadwzgórze |
| 256 | `o-zyly-mozgowia` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 42 | do zrobienia | – | – | – | Żyły mózgowia – głębokie, powierzchowne i żyły móżdżku |
| 257 | `o-opony-i-naczynia-rdzenia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 42 | do zrobienia | – | – | `o-rdzen-kregowy` | Rdzeń w kanale kręgowym – opony, tętnice i żyły |
| 258 | `o-komory-i-zbiorniki` | drogi-opony | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | – | – | Komory, zbiorniki i droga płynu w przezroczystej głowie |
| 259 | `o-drogi-dlugie` | drogi-opony | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | – | `o-rdzen-kregowy` | Drogi nerwowe w szklanym mózgowiu i rdzeniu – po jednej |
| 260 | `o-drogi-zmyslow` | drogi-opony | Okolica 3D | 3d | 1 | mała | 30 | do zrobienia | – | – | – | Droga wzrokowa i słuchowa w szklanym mózgowiu |
| 261 | `o-wnetrze-rdzenia` | rdzen | Okolica 3D | 3d | 4 | duża | 55 | do zrobienia | – | – | `o-rdzen-kregowy` | Wnętrze rdzenia – słupy istoty szarej i drogi własne |
| 262 | `o-mozdzek-wnetrze` | mozdzek | Okolica 3D | 3d | 2 | średnia | 36 | do zrobienia | – | – | – | Wnętrze móżdżku – jądra, istota biała i trzy konary |
| 263 | `o-komora-czwarta` | mozdzek | Okolica 3D | 3d | 2 | mała | 34 | do zrobienia | – | – | – | Komora czwarta i jej strop |
| 264 | `o-powieki-i-lzy` | oko | Okolica 3D | 3d | 4 | duża | 69 | do zrobienia | – | – | – | Powieki i droga łez |
| 265 | `s-ogon-konski` | obwodowy | Tablica powierzchni | układ | 2 | mała | 20 | do zrobienia | `p-neuromery-a-kregi` | `s-neuromery-a-kregi` | `s-neuromery-a-kregi` | Trzydzieści jeden par i ogon koński |
| 266 | `s-segmenty` | obwodowy | Tablica porównawcza | linijka | 3 | mała | 85 | do zrobienia | `p-segmenty` | – | – | Linijka segmentów C1–Co1 – skąd wychodzi który nerw |
| 267 | `s-nerwy-miedzyzebrowe` | obwodowy | Przekrój | przekrój | 3 | średnia | 20 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Nerwy międzyżebrowe – między mięśniami i do skóry |
| 268 | `s-galezie-grzbietowe` | obwodowy | Tablica powierzchni | widok | 2 | średnia | 15 | do zrobienia | `p-galezie-grzbietowe` | – | – | Gałęzie grzbietowe – kark, grzbiet, pośladek |
| 269 | `s-petla-szyjna` | obwodowy | Drzewko nerwu | schemat nerwu | 1 | mała | 11 | do zrobienia | `p-petla-szyjna` | – | – | Pętla szyjna i nerw podjęzykowy |
| 270 | `s-nerw-przeponowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 12 | do zrobienia | `p-petla-szyjna` | – | – | Nerw przeponowy – od szyi do przepony |
| 271 | `s-nerw-pachowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 7 | do zrobienia | `p-petla-szyjna` | – | – | Nerw pachowy |
| 272 | `s-nerwy-reki` | obwodowy | Tablica powierzchni | mapa nerwów | 4 | duża | 37 | do zrobienia | `p-nerwy-reki` | – | – | Ręka – trzy nerwy i nerwy palców |
| 273 | `s-przekroje-konczyny-gornej` | obwodowy | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Ramię i przedramię w przekroju – gdzie leży nerw |
| 274 | `s-przejscia-konczyny-gornej` | obwodowy | Tablica powierzchni | miejsca | 2 | mała | 14 | do zrobienia | `p-nerwy-reki` | – | – | Kończyna górna – ciasne miejsca, przez które idą nerwy |
| 275 | `s-ulozenie-reki` | obwodowy | Tablica porównawcza | porównanie | 2 | mała | 7 | do zrobienia | `p-segmenty` | – | – | Ręka i łopatka po uszkodzeniu nerwu |
| 276 | `s-posladek` | obwodowy | Tablica powierzchni | miejsca | 3 | średnia | 19 | do zrobienia | `p-galezie-grzbietowe` | – | – | Otwór nad- i podgruszkowy – co wychodzi na pośladek |
| 277 | `s-nerwy-stopy` | obwodowy | Tablica powierzchni | mapa nerwów | 3 | średnia | 28 | do zrobienia | `p-nerwy-stopy` | – | – | Stopa – nerwy podeszwy, grzbietu i palców |
| 278 | `s-nerw-sromowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 18 | do zrobienia | `p-nerw-sromowy` | – | – | Nerw sromowy – krocze męskie i żeńskie |
| 279 | `s-przekroje-konczyny-dolnej` | obwodowy | Przekrój | przekrój | 2 | średnia | 15 | do zrobienia | `p-nerwy-miedzyzebrowe` | – | – | Udo i podudzie w przekroju – gdzie leży nerw |
| 280 | `s-przejscia-konczyny-dolnej` | obwodowy | Tablica powierzchni | miejsca | 3 | średnia | 24 | do zrobienia | `p-galezie-grzbietowe` | – | – | Kończyna dolna – ciasne miejsca, przez które idą nerwy |
| 281 | `s-ulozenie-nogi` | obwodowy | Tablica porównawcza | porównanie | 2 | mała | 7 | do zrobienia | `p-segmenty` | – | – | Kończyna dolna po uszkodzeniu nerwu |
| 282 | `s-dwanascie-nerwow` | obwodowy | Tablica porównawcza | tablica | 3 | mała | 34 | do zrobienia | `p-dwanascie-nerwow` | – | – | Dwanaście nerwów w jednej tablicy – skąd, którędy, dokąd |
| 283 | `s-szczelina-oczodolowa` | obwodowy | Przekrój | miejsca | 3 | średnia | 24 | do zrobienia | `p-szczelina-oczodolowa` | – | – | Szczyt oczodołu – kto przez pierścień, kto obok |
| 284 | `s-otwor-szyjny` | obwodowy | Tablica powierzchni | miejsca | 3 | średnia | 19 | do zrobienia | `p-nerwy-stopy` | – | – | Otwór szyjny – IX z przodu, X i XI z tyłu |
| 285 | `s-nerw-twarzowy-uszkodzenia` | obwodowy | Droga | droga | 2 | średnia | 22 | do zrobienia | `p-nerw-twarzowy-uszkodzenia` | – | – | Nerw twarzowy – gdzie uszkodzony, co przestaje działać |
| 286 | `s-nerw-przedsionkowo-slimakowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | `p-nerw-sromowy` | – | – | Nerw przedsionkowo-ślimakowy (VIII) |
| 287 | `s-nerwy-krtani` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 18 | do zrobienia | `p-petla-szyjna` | – | – | Nerwy krtani – górny, wsteczny prawy i lewy |
| 288 | `s-jezyk` | obwodowy | Mapa skóry | narząd | 3 | średnia | 19 | do zrobienia | `p-jezyk` | – | – | Język – czucie, smak i ruch |
| 289 | `s-nos` | obwodowy | Mapa skóry | narząd | 3 | średnia | 27 | do zrobienia | `p-nos` | – | – | Jama nosowa – ściana boczna i przegroda |
| 290 | `s-zeby-dziasla-podniebienie` | obwodowy | Mapa skóry | narząd | 4 | średnia | 31 | do zrobienia | `p-nos` | – | – | Zęby, dziąsła i podniebienie |
| 291 | `s-gardlo-i-podniebienie` | obwodowy | Mapa skóry | narząd | 3 | średnia | 20 | do zrobienia | `p-jezyk` | – | – | Gardło i podniebienie miękkie – splot gardłowy |
| 292 | `s-miesnie-glowy-i-szyi` | obwodowy | Mapa skóry | mapa mięśni | 4 | duża | 27 | do zrobienia | `p-miesnie-glowy-i-szyi` | – | – | Mięśnie głowy i szyi w kolorach nerwów |
| 293 | `s-dermatomy` | obwodowy | Mapa skóry | mapa skóry | 3 | duża | 10 | do zrobienia | `p-dermatomy` | – | – | Dermatomy – skóra podzielona na segmenty |
| 294 | `s-sploty-na-aorcie` | obwodowy | Schemat połączeń | układ | 3 | średnia | 24 | do zrobienia | `p-sploty-na-aorcie` | – | – | Od splotu trzewnego do miednicy |
| 295 | `s-czesc-przywspolczulna` | obwodowy | Schemat połączeń | układ | 3 | średnia | 25 | do zrobienia | `p-sploty-na-aorcie` | – | – | Część przywspółczulna – cztery nerwy głowy i kość krzyżowa |
| 296 | `s-czesc-srodscienna` | obwodowy | Przekrój | przekrój | 2 | mała | 9 | do zrobienia | `p-szczelina-oczodolowa` | – | – | Część śródścienna – sploty w ścianie jelita |
| 297 | `s-narzady-dwa-uklady` | obwodowy | Tablica porównawcza | tablica | 2 | mała | 22 | do zrobienia | `p-dwanascie-nerwow` | – | – | Narząd po narządzie – co robi każda z dwóch części |
| 298 | `s-pecherz-moczowy` | obwodowy | Droga | droga | 1 | średnia | 17 | do zrobienia | `p-nerw-twarzowy-uszkodzenia` | – | – | Pęcherz moczowy – zatrzymanie i opróżnienie |
| 299 | `s-pola-heada` | obwodowy | Mapa skóry | mapa skóry | 2 | mała | 6 | do zrobienia | `p-dermatomy` | – | – | Pola Heada – gdzie na skórze odzywa się narząd |
| 300 | `s-pien-z-boku` | pien | Tablica powierzchni | widok | 3 | średnia | 28 | do zrobienia | `p-pien-z-boku` | – | – | Pień z boku – od odnogi mózgu do bruzdy za oliwką |
| 301 | `s-dol-co-pod-spodem` | pien | Tablica powierzchni | mapa jąder | 3 | średnia | 26 | do zrobienia | `p-dol-co-pod-spodem` | – | – | Co leży pod dnem komory – pole po polu |
| 302 | `s-przekroj-skrzyzowanie-piramid` | pien | Przekrój | przekrój | 2 | średnia | 23 | do zrobienia | `p-przekroj-skrzyzowanie-piramid` | – | – | Przekrój 1 – skrzyżowanie piramid |
| 303 | `s-przekroj-skrzyzowanie-wsteg` | pien | Przekrój | przekrój | 2 | średnia | 27 | do zrobienia | `p-przekroj-skrzyzowanie-piramid` | – | – | Przekrój 2 – skrzyżowanie wstęg |
| 304 | `s-przekroj-mostu-srodkowy` | pien | Przekrój | przekrój | 2 | średnia | 26 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Przekrój 5 – most na wysokości nerwu trójdzielnego |
| 305 | `s-przekroj-wzgorki-dolne` | pien | Przekrój | przekrój | 2 | średnia | 28 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| 306 | `s-slupy-jader` | pien | Schemat połączeń | schemat budowy | 3 | średnia | 27 | do zrobienia | `p-slupy-jader` | – | – | Zasada układu jąder – słupy ruchowe, pas przywspółczulny i pas czuciowy |
| 307 | `s-jadra-tablica` | pien | Tablica porównawcza | tablica | 3 | mała | 35 | do zrobienia | `p-jadra-tablica` | – | – | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra |
| 308 | `s-jadra-nerwu-okoruchowego` | pien | Tablica powierzchni | mapa jąder | 2 | średnia | 17 | do zrobienia | `p-jadra-nerwu-okoruchowego` | – | – | Jądra nerwu okoruchowego – która grupa komórek dla którego mięśnia |
| 309 | `s-jadro-nerwu-bloczkowego` | pien | Droga | droga | 1 | mała | 13 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| 310 | `s-jadra-nerwu-przedsionkowo-slimakowego` | pien | Tablica powierzchni | mapa jąder | 3 | średnia | 24 | do zrobienia | `p-jadra-nerwu-okoruchowego` | – | – | Jądra nerwu VIII – ślimakowe i przedsionkowe |
| 311 | `s-jadro-nerwu-podjezykowego` | pien | Tablica powierzchni | mapa jąder | 2 | średnia | 17 | do zrobienia | `p-dol-co-pod-spodem` | – | – | Jądro nerwu podjęzykowego i jego sąsiedzi |
| 312 | `s-skrzyzowania-pnia` | pien | Schemat połączeń | układ | 3 | średnia | 24 | do zrobienia | `p-skrzyzowania-pnia` | – | – | Co krzyżuje się w pniu i na jakiej wysokości |
| 313 | `s-odnoga-mozgu` | pien | Przekrój | przekrój | 2 | średnia | 16 | do zrobienia | `p-przekroj-mostu-srodkowy` | – | – | Odnoga mózgu – kolejność dróg |
| 314 | `s-oliwka` | pien | Schemat połączeń | schemat budowy | 3 | średnia | 21 | do zrobienia | `p-oliwka` | – | – | Oliwka – pofałdowany woreczek i jego połączenia |
| 315 | `s-jadra-mostu` | pien | Droga | droga | 2 | średnia | 24 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Z kory do móżdżku – przesiadka w moście |
| 316 | `s-jadro-czerwienne` | pien | Schemat połączeń | połączenia | 3 | średnia | 22 | do zrobienia | `p-skrzyzowania-pnia` | – | – | Jądro czerwienne – skąd dostaje i dokąd wysyła |
| 317 | `s-wzgorki` | pien | Tablica porównawcza | porównanie | 3 | średnia | 27 | do zrobienia | `p-jadra-tablica` | – | – | Wzgórki górne dla wzroku, dolne dla słuchu |
| 318 | `s-srodmozgowie-dwa-poziomy` | pien | Tablica porównawcza | porównanie | 2 | mała | 20 | do zrobienia | `p-jadra-tablica` | – | – | Śródmózgowie na dwóch wysokościach – co się zmienia |
| 319 | `s-odruch-zrenicy` | pien | Droga | droga | 1 | mała | 14 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Odruch źrenicy na światło – dlaczego zwężają się obie |
| 320 | `s-twor-siatkowaty-polaczenia` | pien | Schemat połączeń | połączenia | 3 | średnia | 23 | do zrobienia | `p-oliwka` | – | – | Twór siatkowaty – skąd dostaje i dokąd wysyła |
| 321 | `s-uklad-siatkowaty-pobudzajacy` | pien | Droga | droga | 1 | mała | 14 | do zrobienia | `p-jadro-nerwu-bloczkowego` | – | – | Układ siatkowaty pobudzający – jak budzi się kora |
| 322 | `s-osrodki-tworu-siatkowatego` | pien | Tablica powierzchni | miejsca | 2 | średnia | 16 | do zrobienia | `p-pien-z-boku` | – | – | Ośrodki w tworze siatkowatym – krążenie, oddech, sen, napięcie mięśni |
| 323 | `s-trzy-przekazniki` | pien | Tablica powierzchni | mapa jąder | 2 | średnia | 17 | do zrobienia | `p-pien-z-boku` | – | – | Serotonina, noradrenalina, dopamina – gdzie są komórki i dokąd wysyłają |
| 324 | `s-powierzchnie-i-brzegi` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 13 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Półkula z trzech stron – powierzchnie, brzegi i bieguny |
| 325 | `s-plat-ciemieniowy` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 22 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| 326 | `s-plat-skroniowy` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 19 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat skroniowy – z boku, od góry i od spodu |
| 327 | `s-plat-potyliczny` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 17 | do zrobienia | `p-powierzchnie-i-brzegi` | – | – | Płat potyliczny – klinek, zakręt językowaty i trzy zakręty z boku |
| 328 | `s-przekroj-posrodkowy` | kresomozgowie | Przekrój | przekrój | 4 | duża | 44 | do zrobienia | `p-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | Mózgowie przecięte pośrodku |
| 329 | `s-kora-wzrokowa` | kresomozgowie | Tablica powierzchni | mapa | 2 | mała | 17 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora wzrokowa dokoła bruzdy ostrogowej |
| 330 | `s-kora-sluchowa` | kresomozgowie | Tablica powierzchni | mapa | 2 | mała | 16 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora słuchowa – zakręty ukryte w bruździe bocznej |
| 331 | `s-kora-smakowa` | kresomozgowie | Tablica powierzchni | mapa | 2 | mała | 12 | do zrobienia | `p-kora-wzrokowa` | – | – | Kora smakowa – w wieczku, pod polem czucia twarzy |
| 332 | `s-warstwy-kory` | kresomozgowie | Przekrój narządu | warstwy | 3 | średnia | 24 | do zrobienia | `p-warstwy-kory` | – | – | Sześć warstw kory – co która odbiera i wysyła |
| 333 | `s-podzialy-kory` | kresomozgowie | Tablica porównawcza | porównanie | 2 | mała | 13 | do zrobienia | `p-podzialy-kory` | – | – | Pięć sposobów podziału kory na pola |
| 334 | `s-mapa-pol` | kresomozgowie | Tablica powierzchni | mapa | 4 | duża | 27 | do zrobienia | `p-mapa-pol` | – | – | Mapa pól kory – numery i dziewięć okolic |
| 335 | `s-droga-wechowa` | kresomozgowie | Droga | droga | 2 | średnia | 24 | do zrobienia | `p-droga-wechowa` | – | – | Droga węchowa – dwa neurony od nosa do kory |
| 336 | `s-krag-limbiczny` | kresomozgowie | Droga | droga | 1 | mała | 17 | do zrobienia | `p-droga-wechowa` | – | – | Krąg limbiczny – z hipokampa z powrotem do hipokampa |
| 337 | `s-przegroda` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 29 | do zrobienia | `p-przegroda` | – | – | Przegroda – dwie blaszki między rogami przednimi |
| 338 | `s-polaczenia-hipokampa` | kresomozgowie | Schemat połączeń | połączenia | 2 | mała | 19 | do zrobienia | `p-polaczenia-hipokampa` | – | – | Połączenia hipokampa – cztery drogi |
| 339 | `s-cialo-migdalowate` | kresomozgowie | Przekrój | przekrój | 2 | mała | 21 | do zrobienia | `p-cialo-migdalowate` | – | – | Ciało migdałowate – dwie grupy jąder |
| 340 | `s-polaczenia-ciala-migdalowatego` | kresomozgowie | Schemat połączeń | połączenia | 2 | mała | 19 | do zrobienia | `p-polaczenia-hipokampa` | – | – | Połączenia ciała migdałowatego |
| 341 | `s-dno-komory-bocznej` | kresomozgowie | Tablica powierzchni | widok | 4 | duża | 33 | do zrobienia | `p-dno-komory-bocznej` | – | – | Komory boczne od góry – po zdjęciu ciała modzelowatego |
| 342 | `s-splot-naczyniowkowy` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 26 | do zrobienia | `p-dno-komory-bocznej` | – | – | Splot naczyniówkowy komory bocznej – którędy wchodzi |
| 343 | `s-przekroj-czolowy-skrzyzowanie` | kresomozgowie | Przekrój | przekrój | 4 | duża | 34 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez skrzyżowanie wzrokowe i spoidło przednie |
| 344 | `s-przekroj-czolowy-rogi-przednie` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 23 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez rogi przednie |
| 345 | `s-unaczynienie-jader-i-torebki` | kresomozgowie | Przekrój | przekrój | 2 | mała | 19 | do zrobienia | `p-cialo-migdalowate` | – | – | Kto zaopatruje jądra podstawne i torebkę wewnętrzną |
| 346 | `s-spoidla` | kresomozgowie | Tablica powierzchni | widok | 3 | średnia | 23 | do zrobienia | `p-przegroda` | – | – | Trzy spoidła – co łączy prawą półkulę z lewą |
| 347 | `s-konary-wzgorza` | kresomozgowie | Tablica powierzchni | widok | 4 | średnia | 30 | do zrobienia | `p-mapa-pol` | – | – | Cztery konary wzgórza – z torebki do płatów |
| 348 | `s-promienistosci` | kresomozgowie | Droga | droga | 2 | średnia | 25 | do zrobienia | `p-droga-wechowa` | – | – | Promienistość wzrokowa i słuchowa – od ciał kolankowatych do kory |
| 349 | `s-kolankowate-warstwy` | miedzymozgowie | Przekrój narządu | warstwy | 2 | mała | 9 | do zrobienia | `p-kolankowate-warstwy` | – | – | Sześć warstw ciała kolankowatego bocznego – które oko do której |
| 350 | `s-wzgorze-powierzchnie` | miedzymozgowie | Tablica powierzchni | widok | 2 | mała | 21 | do zrobienia | `p-wzgorze-powierzchnie` | – | – | Wzgórze – dwa bieguny i cztery powierzchnie |
| 351 | `s-wzgorze-trzy-przekroje` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 24 | do zrobienia | `p-wzgorze-trzy-przekroje` | – | – | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |
| 352 | `s-wzgorze-czucie` | miedzymozgowie | Droga | droga | 1 | średnia | 15 | do zrobienia | `p-wzgorze-czucie` | – | – | Czucie całego ciała we wzgórzu – twarz przyśrodkowo, noga bocznie |
| 353 | `s-wzgorze-ruch` | miedzymozgowie | Droga | droga | 1 | średnia | 18 | do zrobienia | `p-wzgorze-czucie` | – | – | Ruch przez wzgórze – z gałki bladej i z móżdżku |
| 354 | `s-komora-trzecia-polaczenia` | miedzymozgowie | Schemat połączeń | układ | 2 | mała | 13 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Skąd płyn wpływa do komory trzeciej i dokąd wypływa |
| 355 | `s-komora-trzecia-strop` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 25 | do zrobienia | `p-komora-trzecia-strop` | – | – | Strop komory trzeciej – tkanka naczyniówkowa i splot |
| 356 | `s-szyszynka` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | `p-komora-trzecia-strop` | – | – | Szyszynka z bliska – na czym wisi |
| 357 | `s-przysadka-budowa` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 15 | do zrobienia | `p-przysadka-budowa` | – | – | Przysadka – dwa płaty z dwóch zawiązków |
| 358 | `s-przysadka-hormony` | miedzymozgowie | Tablica porównawcza | tablica | 2 | mała | 9 | do zrobienia | `p-przysadka-hormony` | – | – | Hormony przysadki – który płat, co pobudza, co go hamuje |
| 359 | `s-przysadka-sasiedztwo` | miedzymozgowie | Przekrój | przekrój | 2 | średnia | 17 | do zrobienia | `p-przysadka-budowa` | – | – | Przysadka w siodle tureckim – kto leży dookoła |
| 360 | `s-niskowzgorzowe-polaczenia` | miedzymozgowie | Schemat połączeń | połączenia | 2 | mała | 16 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Jądro niskowzgórzowe – z kim jest połączone |
| 361 | `s-pola-forela` | miedzymozgowie | Droga | droga | 1 | mała | 15 | do zrobienia | `p-wzgorze-czucie` | – | – | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| 362 | `s-przekroj-czolowy-guz` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 29 | do zrobienia | `p-przysadka-budowa` | – | – | Przekrój czołowy przez guz popielaty – jądra podwzgórza dookoła komory |
| 363 | `s-miedzymozgowie-przekroj-posrodkowy` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 37 | do zrobienia | `p-przekroj-posrodkowy` | `s-przekroj-posrodkowy` | `s-przekroj-posrodkowy` | Międzymózgowie w przekroju pośrodkowym – wszystko z bliska |
| 364 | `s-tetnice-miedzymozgowia` | miedzymozgowie | Tablica powierzchni | widok | 4 | średnia | 35 | do zrobienia | `p-wzgorze-powierzchnie` | – | – | Tętnice międzymózgowia – która część z której gałęzi |
| 365 | `s-somatotopia-rdzenia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Kto leży na brzegu – kolejność części ciała w drogach rdzenia |
| 366 | `s-droga-wzrokowa-odwzorowanie` | drogi-opony | Droga | Droga | 1 | średnia | 13 | do zrobienia | `p-droga-wzrokowa-odwzorowanie` | – | – | Cztery ćwiartki siatkówki – gdzie są w nerwie, paśmie, ciele kolankowatym i korze |
| 367 | `s-wzrokowe-drogi-odruchowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-droga-wzrokowa-odwzorowanie` | – | – | Odgałęzienia drogi wzrokowej – cztery drogi, które nie idą do kory |
| 368 | `s-droga-przedsionkowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga przedsionkowa – od błędnika w pięć stron |
| 369 | `s-drogi-zmyslow-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 18 | do zrobienia | `p-drogi-zmyslow-porownanie` | – | – | Wzrok i słuch – ten sam plan, inne przystanki |
| 370 | `s-wspolna-droga-koncowa` | drogi-opony | Schemat połączeń | Schemat połączeń | 2 | mała | 18 | do zrobienia | `p-wspolna-droga-koncowa` | – | – | Wspólna droga końcowa – wszystkie rozkazy przez jedną komórkę |
| 371 | `s-droga-czerwienno-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga czerwienno-rdzeniowa |
| 372 | `s-drogi-siatkowo-rdzeniowe` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-przedsionkowa` | – | – | Drogi siatkowo-rdzeniowe – jedna pobudza, druga hamuje |
| 373 | `s-droga-przedsionkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-przedsionkowa` | – | – | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| 374 | `s-tetnice-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Wnętrze rdzenia – gałęzie środkowe i obwodowe |
| 375 | `s-zyly-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 13 | do zrobienia | `p-zyly-rdzenia` | – | – | Żyły rdzenia – z istoty szarej do splotów w kanale |
| 376 | `s-tetnice-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | `p-tetnice-mozdzku` | – | – | Trzy tętnice móżdżku |
| 377 | `s-zyly-powierzchowne` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 14 | do zrobienia | `p-zyly-powierzchowne` | – | – | Żyły powierzchowne mózgu – górne, dolne i dwie zespalające |
| 378 | `s-zyla-podstawna` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 13 | do zrobienia | `p-zyly-powierzchowne` | – | – | Żyła podstawna i koło żylne mózgu |
| 379 | `s-odplyw-zylny` | drogi-opony | Obieg | Obieg | 2 | średnia | 17 | do zrobienia | `p-odplyw-zylny` | – | – | Od kory do żyły szyjnej – którędy wraca krew |
| 380 | `s-zatoki-w-oponie` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | `p-zyly-powierzchowne` | – | – | Zatoki na swoich miejscach – w sierpie, namiocie i na podstawie czaszki |
| 381 | `s-splyw-zatok` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 8 | do zrobienia | `p-zyly-rdzenia` | – | – | Spływ zatok – co wpada, co wypada |
| 382 | `s-naczynia-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 12 | do zrobienia | `p-tetnice-mozdzku` | – | – | Tętnice opony twardej – trzy wejścia do czaszki |
| 383 | `s-ziarnistosci` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-ziarnistosci` | – | – | Ziarnistość pajęczynówki z bliska – cztery warstwy |
| 384 | `s-worek-oponowy` | drogi-opony | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-ziarnistosci` | – | – | Dolny koniec – gdzie kończy się rdzeń, gdzie worek |
| 385 | `s-wiezadlo-zabkowane` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-tetnice-mozdzku` | – | – | Więzadło ząbkowane – jak wisi rdzeń |
| 386 | `s-naklucia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-ziarnistosci` | – | – | Dwa nakłucia – lędźwiowe i podpotyliczne, warstwa po warstwie |
| 387 | `s-przestrzenie-okolonaczyniowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 7 | do zrobienia | `p-ziarnistosci` | – | – | Naczynie wchodzi do mózgu – płaszcz z płynu dokoła tętniczki |
| 388 | `s-sploty-naczyniowkowe` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-somatotopia-rdzenia` | – | – | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| 389 | `s-jadra-rogu-przedniego` | rdzen | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-jadra-rogu-przedniego` | – | – | Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi |
| 390 | `s-rog-tylny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-jadra-rogu-przedniego` | – | – | Róg tylny z bliska – warstwa po warstwie |
| 391 | `s-komorki-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 15 | do zrobienia | `p-komorki-rdzenia` | – | – | Trzy rodzaje komórek rdzenia – dokąd idzie ich akson |
| 392 | `s-trzy-sznury` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | mała | 30 | do zrobienia | `p-drogi-rdzenia-na-przekroju` | `s-drogi-rdzenia-na-przekroju` | – | Trzy sznury – co biegnie w górę, co w dół, co zostaje w rdzeniu |
| 393 | `s-uklad-wlasny-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | `p-komorki-rdzenia` | – | – | Układ własny – jak jeden korzeń porusza kilka segmentów |
| 394 | `s-osrodki-autonomiczne-rdzenia` | rdzen | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | `p-osrodki-autonomiczne-rdzenia` | – | – | Ośrodki autonomiczne – który segment dla którego narządu |
| 395 | `s-podzial-ukladu-nerwowego` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | `p-podzial-ukladu-nerwowego` | – | – | Podział układu nerwowego – ośrodkowy, obwodowy, autonomiczny |
| 396 | `s-od-jadra-do-drogi` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 12 | do zrobienia | `p-podzial-ukladu-nerwowego` | – | – | Jądro, pole, blaszka, pęczek, droga – co jest czym |
| 397 | `s-mozdzek-polozenie` | mozdzek | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-mozdzek-polozenie` | – | – | Móżdżek w tylnym dole czaszki – co go otacza |
| 398 | `s-mozdzek-od-przodu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 28 | do zrobienia | `p-mozdzek-od-przodu` | – | – | Móżdżek od przodu, odcięty od pnia – przecięte konary i zasłony |
| 399 | `s-platy-mozdzku` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | mała | 31 | do zrobienia | `p-placiki-pary` | `s-placiki-pary` | `s-placiki-pary` | Cztery płaty móżdżku – trzy trzonu i jeden osobny |
| 400 | `s-trzy-pasy-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 25 | do zrobienia | `p-trzy-pasy-mozdzku` | – | – | Trzy pasy kory – każdy ma swoje jądro i swój cel |
| 401 | `s-kora-mozdzku-warstwy` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-mozdzek-polozenie` | – | – | Kora móżdżku – trzy warstwy i ich komórki |
| 402 | `s-kora-mozdzku-obwod` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-kora-mozdzku-obwod` | – | – | Jak działa kora móżdżku – dwa wejścia, jedno wyjście |
| 403 | `s-drogi-domozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 44 | do zrobienia | `p-kora-mozdzku-obwod` | – | – | Co wchodzi do móżdżku – siedem dróg starych, dwie nowe |
| 404 | `s-drogi-odmozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 29 | do zrobienia | `p-trzy-pasy-mozdzku` | – | – | Co wychodzi z móżdżku – konarem dolnym i górnym |
| 405 | `s-splot-komory-czwartej` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | `p-mozdzek-od-przodu` | – | – | Splot naczyniówkowy komory czwartej – litera T |
| 406 | `s-twardowka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 20 | do zrobienia | `p-twardowka` | – | – | Twardówka z zewnątrz – gdzie jest gruba, a gdzie ma otwory |
| 407 | `s-galka-osie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-galka-osie` | – | – | Bieguny, równik i osie gałki |
| 408 | `s-cialo-szkliste` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-galka-osie` | – | – | Ciało szkliste – do czego się przyczepia |
| 409 | `s-kat-teczowkowo-rogowkowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-przedni-odcinek` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-akomodacja` | `s-akomodacja`, `s-przedni-odcinek` | Kąt tęczówkowo-rogówkowy z bliska |
| 410 | `s-czopki-i-preciki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-czopki-i-preciki` | – | – | Czopki i pręciki – czym się różnią i gdzie są |
| 411 | `s-plamka-w-przekroju` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-siatkowka-warstwy` | `s-siatkowka-warstwy` | `s-siatkowka-warstwy` | Dołek środkowy w przekroju – dlaczego widzi najostrzej |
| 412 | `s-tarcza-nerwu` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-tarcza-nerwu` | – | – | Początek nerwu wzrokowego – tarcza, blaszka sitowa, pochewki |
| 413 | `s-przyczepy-miesni` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | `p-twardowka` | – | – | Linie przyczepów na gałce |
| 414 | `s-oczodol-powiezie` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | `p-tarcza-nerwu` | – | – | Osłony oczodołu – okostna, przegroda, pochewka gałki i tłuszcz |
| 415 | `s-brzeg-powieki` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 22 | do zrobienia | `p-brzeg-powieki` | – | – | Brzeg powieki z bliska |
| 416 | `s-otwieranie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 20 | do zrobienia | `p-czopki-i-preciki` | – | – | Kto podnosi powiekę, a kto ją zamyka |
| 417 | `s-naczynia-powiek` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 20 | do zrobienia | `p-naczynia-powiek` | – | – | Tętnice powiek i spojówki – dwa łuki i dwie grupy gałązek |
| 418 | `s-gruczol-lzowy-polozenie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-brzeg-powieki` | – | – | Gruczoł łzowy – gdzie leży i co go dzieli |
| 419 | `s-woreczek-lzowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | `p-brzeg-powieki` | – | – | Kanaliki, woreczek i przewód nosowo-łzowy |
| 420 | `s-tetnica-oczna` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 26 | do zrobienia | `p-naczynia-powiek` | – | – | Tętnica oczna i jej gałęzie |

### Fala 3 (42)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 421 | `o-nos-i-podniebienie` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | – | – | Jama nosowa i podniebienie |
| 422 | `s-przekroj-nerwu` | obwodowy | Przekrój | przekrój | 2 | mała | 4 | do zrobienia | `p-przekroj-nerwu` | – | – | Nerw w przekroju – osłonki i pęczki |
| 423 | `s-porownanie-konczyn` | obwodowy | Tablica porównawcza | porównanie | 2 | mała | 23 | do zrobienia | `p-porownanie-konczyn` | – | – | Kończyna górna i dolna obok siebie |
| 424 | `s-nerwy-stawow` | obwodowy | Tablica porównawcza | porównanie | 3 | średnia | 27 | do zrobienia | `p-porownanie-konczyn` | – | – | Nerwy czterech dużych stawów |
| 425 | `s-nerwy-wechowe` | obwodowy | Drzewko nerwu | schemat nerwu | 1 | mała | 6 | do zrobienia | `p-nerwy-wechowe` | – | – | Nerwy węchowe (I) |
| 426 | `s-ucho` | obwodowy | Mapa skóry | narząd | 3 | średnia | 23 | do zrobienia | `p-ucho` | – | – | Ucho – małżowina, przewód słuchowy, jama bębenkowa |
| 427 | `s-opona-twarda` | obwodowy | Mapa skóry | narząd | 2 | mała | 13 | do zrobienia | `p-ucho` | – | – | Opona twarda – skąd ma czucie |
| 428 | `s-przepona-oplucna-otrzewna` | obwodowy | Mapa skóry | narząd | 2 | średnia | 15 | do zrobienia | `p-przepona-oplucna-otrzewna` | – | – | Przepona, opłucna, osierdzie i otrzewna |
| 429 | `s-skora-calego-ciala` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 43 | do zrobienia | `p-przepona-oplucna-otrzewna` | – | – | Skóra całego ciała – nerwy z przodu i z tyłu |
| 430 | `s-sploty-klatki` | obwodowy | Splot | splot | 2 | średnia | 21 | do zrobienia | `p-sploty-klatki` | – | – | Splot płucny, przełykowy i aortowy |
| 431 | `s-przekroj-mostu-gorny` | pien | Przekrój | przekrój | 2 | średnia | 20 | do zrobienia | `p-przekroj-mostu-gorny` | – | – | Przekrój 6 – górny brzeg mostu |
| 432 | `s-z-rdzenia-do-rdzenia-przedluzonego` | pien | Tablica porównawcza | porównanie | 3 | średnia | 23 | do zrobienia | `p-z-rdzenia-do-rdzenia-przedluzonego` | – | – | Od rdzenia kręgowego do rdzenia przedłużonego – jak istota szara rozpada się na jądra |
| 433 | `s-wodociag` | pien | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | `p-wodociag` | – | – | Wodociąg mózgu – co łączy i co leży dokoła |
| 434 | `s-pien-a-uklad-limbiczny` | pien | Schemat połączeń | połączenia | 2 | średnia | 18 | do zrobienia | `p-pien-a-uklad-limbiczny` | – | – | Śródmózgowie i układ limbiczny – co je łączy |
| 435 | `s-strefy-tetnic-pnia` | pien | Przekrój | przekrój | 4 | średnia | 43 | do zrobienia | `p-wodociag` | – | – | Który kawałek przekroju zaopatruje która tętnica |
| 436 | `s-zespoly-uszkodzen-pnia` | pien | Przekrój | przekrój | 4 | duża | 31 | do zrobienia | `p-przekroj-mostu-gorny` | – | – | Uszkodzenia pnia – nerw po tej samej stronie, kończyny po przeciwnej |
| 437 | `s-zakret-i-bruzda` | kresomozgowie | Przekrój | przekrój | 2 | mała | 9 | do zrobienia | `p-zakret-i-bruzda` | – | – | Zakręt i bruzda w przekroju – kora ukryta w głębi |
| 438 | `s-prazki-kory` | kresomozgowie | Przekrój narządu | warstwy | 2 | mała | 19 | do zrobienia | `p-prazki-kory` | – | – | Prążki i promienie – włókna w korze |
| 439 | `s-kora-nowa-stara-dawna` | kresomozgowie | Tablica powierzchni | mapa | 2 | mała | 23 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Kora nowa, stara i dawna – gdzie która leży |
| 440 | `s-opuszka-wechowa` | kresomozgowie | Przekrój narządu | warstwy | 2 | mała | 16 | do zrobienia | `p-prazki-kory` | – | – | Opuszka węchowa – pięć warstw i kłębuszek |
| 441 | `s-zakrety-pod-platem` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 16 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Pod płatem ciała modzelowatego – gdzie kończy się pas dośrodkowy |
| 442 | `s-hak` | kresomozgowie | Tablica powierzchni | widok | 2 | mała | 17 | do zrobienia | `p-kora-nowa-stara-dawna` | – | – | Hak zakrętu hipokampa z bliska |
| 443 | `s-srodek-polowalny` | kresomozgowie | Przekrój | przekrój | 2 | mała | 11 | do zrobienia | `p-zakret-i-bruzda` | – | – | Środek półowalny – cięcie nad ciałem modzelowatym |
| 444 | `s-wzgorze-srodek` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 17 | do zrobienia | `p-wzgorze-srodek` | – | – | Małe jądra: przy komorze, w blaszce i na obrzeżu |
| 445 | `s-wzgorze-uszkodzenie` | miedzymozgowie | Tablica porównawcza | porównanie | 2 | mała | 9 | do zrobienia | `p-wzgorze-uszkodzenie` | – | – | Uszkodzone wzgórze – które jądro, jaki objaw |
| 446 | `s-narzady-podwysciolkowe` | miedzymozgowie | Tablica powierzchni | miejsca | 2 | mała | 9 | do zrobienia | `p-narzady-podwysciolkowe` | – | – | Małe narządy pod wyściółką komór |
| 447 | `s-drogi-rdzeniowe-krotsze` | drogi-opony | Droga | Droga | 1 | mała | 15 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| 448 | `s-droga-pokrywowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 9 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Droga pokrywowo-rdzeniowa |
| 449 | `s-droga-oliwkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Droga oliwkowo-rdzeniowa i jej sąsiadka w drugą stronę |
| 450 | `s-drogi-autonomiczne` | drogi-opony | Droga | Droga | 1 | mała | 12 | do zrobienia | `p-drogi-rdzeniowe-krotsze` | – | – | Rozkazy dla narządów wewnętrznych – z pnia i podwzgórza do rdzenia |
| 451 | `s-zyly-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-zyly-mozdzku` | – | – | Żyły móżdżku – trzy grupy i ich zatoki |
| 452 | `s-poziom-uszkodzenia` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | `p-poziom-uszkodzenia` | – | – | Im wyżej, tym więcej – przecięcie rdzenia na czterech wysokościach |
| 453 | `s-kanal-srodkowy` | rdzen | Przekrój | Przekrój | 2 | mała | 13 | do zrobienia | `p-kanal-srodkowy` | – | – | Kanał środkowy – od komory czwartej do nici końcowej |
| 454 | `s-drogi-na-poziomach` | rdzen | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | Te same drogi na czterech poziomach – co ubywa ku dołowi |
| 455 | `s-wlokna-zstepujace-sznura-tylnego` | rdzen | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-kanal-srodkowy` | – | – | Przecinek, pasek, owal, trójkąt – włókna zstępujące sznura tylnego |
| 456 | `s-petla-gamma` | rdzen | Droga | Droga | 1 | mała | 13 | do zrobienia | `p-petla-gamma` | – | – | Mięsień i dwie komórki ruchowe – alfa kurczy, gamma napina czujnik |
| 457 | `s-mozdzek-pola-czucia` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | `p-mozdzek-pola-czucia` | – | – | Dwie mapy ciała na korze móżdżku |
| 458 | `s-jadro-zebate` | mozdzek | Przekrój | Przekrój | 2 | mała | 12 | do zrobienia | `p-jadro-zebate` | – | – | Jądro zębate z bliska – woreczek z wnęką |
| 459 | `s-konar-srodkowy-peczki` | mozdzek | Schemat połączeń | Schemat połączeń | 2 | mała | 12 | do zrobienia | `p-konar-srodkowy-peczki` | – | – | Trzy pęczki konaru środkowego |
| 460 | `s-drogi-wlasne-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-jadro-zebate` | – | – | Drogi własne – włókna, które nie wychodzą z móżdżku |
| 461 | `s-plamka-slepa` | oko | Droga | Droga | 1 | mała | 8 | do zrobienia | `p-plamka-slepa` | – | – | Plamka ślepa – czego nie widzi jedno oko |
| 462 | `s-zyly-oczne` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 15 | do zrobienia | `p-zyly-oczne` | – | – | Dokąd odpływa krew z oka |
