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
| Drzewko nerwu | 21 | 5 | 0 | 26 | 1 |
| Droga | 25 | 18 | 6 | 49 | 1 |
| Przekrój | 37 | 33 | 13 | 83 | 0 |
| Tablica powierzchni | 19 | 13 | 2 | 34 | 0 |
| Mapa skóry | 3 | 2 | 1 | 6 | 0 |
| Schemat połączeń | 14 | 12 | 2 | 28 | 0 |
| Drzewko naczyń | 5 | 4 | 1 | 10 | 0 |
| Tablica porównawcza | 11 | 6 | 1 | 18 | 0 |
| Obieg | 3 | 1 | 0 | 4 | 0 |
| Przekrój narządu | 12 | 9 | 0 | 21 | 0 |
| do ustalenia | 54 | 53 | 14 | 121 | 0 |
| **razem** | 246 | 174 | 42 | 462 | 3 |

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
| 1 | 7 | 38 | 45 | 20 | 18 | 7 |
| 2 | 15 | 189 | 204 | 83 | 92 | 29 |
| 3 | 11 | 116 | 127 | 82 | 42 | 3 |
| 4 | 21 | 65 | 86 | 61 | 22 | 3 |

| trud | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| 1 | 20 | 18 | 7 | 45 | 1 |
| 2 | 83 | 92 | 29 | 204 | 0 |
| 3 | 82 | 42 | 3 | 127 | 2 |
| 4 | 61 | 22 | 3 | 86 | 0 |
| **razem** | 246 | 174 | 42 | 462 | 3 |

### Po 10 przykładów z każdej klasy

Wybrane równo z całej klasy (po identyfikatorze), bez gotowych wzorów. „pkt” = punkty w kolejności z tabeli wzoru.

#### trud 1 (45 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-nos-i-podniebienie` | Okolica 3D | mała | 28 | 1 / 1 | 0+0+0+0 | Jama nosowa i podniebienie |
| `o-stopa` | Okolica 3D | mała | 28 | 2 / 2 | 0+0+0+0 | Stopa |
| `s-droga-przedsionkowo-rdzeniowa` | Droga | mała | 11 | – | 0+0+0+0 | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| `s-drogi-autonomiczne` | Droga | mała | 12 | – | 0+0+0+0 | Rozkazy dla narządów wewnętrznych – z pnia i podwzgórza do rdzenia |
| `s-dwa-neurony-ruchowe` | Droga | mała | 14 | – | 0+0+0+0 | Neuron ośrodkowy i obwodowy – dwa ogniwa ruchu dowolnego |
| `s-nerw-miesniowo-skorny` | Drzewko nerwu | mała | 7 | – | 0+0+0+0 | Nerw mięśniowo-skórny |
| `s-nerw-sromowy` | Drzewko nerwu | średnia | 18 | – | 0+0+1+0 | Nerw sromowy – krocze męskie i żeńskie |
| `s-odruch-zrenicy` | Droga | mała | 14 | – | 0+0+0+0 | Odruch źrenicy na światło – dlaczego zwężają się obie |
| `s-plamka-slepa` | Droga | mała | 8 | – | 0+0+0+0 | Plamka ślepa – czego nie widzi jedno oko |
| `s-uklad-siatkowaty-pobudzajacy` | Droga | mała | 14 | – | 0+0+0+0 | Układ siatkowaty pobudzający – jak budzi się kora |

#### trud 2 (204 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-szyja-splot-szyjny` | Okolica 3D | średnia | 36 | 15 / 5 | 0+0+1+2 | Szyja – splot szyjny, nerw dodatkowy i kark |
| `s-drogi-pozapiramidowe` | Droga | średnia | 20 | – | 0+1+1+0 | Sześć dróg z pnia do rdzenia |
| `s-jadra-rogu-przedniego` | Przekrój | średnia | 13 | – | 2+0+1+0 | Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi |
| `s-kresomozgowie-srodkowe` | do ustalenia | mała | 17 | – | 2+0+0+0 | Kresomózgowie środkowe – mała część między półkulami |
| `s-nerwy-galki-ocznej` | Drzewko nerwu | średnia | 32 | – | 0+2+1+0 | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| `s-plat-ciemieniowy` | do ustalenia | mała | 22 | – | 2+1+0+0 | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| `s-przekroj-skrzyzowanie-piramid` | Przekrój | średnia | 23 | – | 1+1+1+0 | Przekrój 1 – skrzyżowanie piramid |
| `s-slinianki` | Droga | średnia | 25 | – | 0+1+1+0 | Drogi do trzech ślinianek |
| `s-uklad-wlasny-rdzenia` | Schemat połączeń | średnia | 18 | – | 2+0+1+0 | Układ własny – jak jeden korzeń porusza kilka segmentów |
| `s-zakret-i-bruzda` | Przekrój | mała | 9 | – | 2+0+0+0 | Zakręt i bruzda w przekroju – kora ukryta w głębi |

#### trud 3 (127 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-srodmozgowie` | Okolica 3D | średnia | 53 | 5 / 6 | 1+1+1+1 | Śródmózgowie – odnogi, nakrywka, pokrywa |
| `s-cztery-zwoje` | do ustalenia | średnia | 28 | – | 2+1+1+0 | Cztery zwoje głowy obok siebie |
| `s-jadra-tablica` | do ustalenia | mała | 35 | – | 2+2+0+0 | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra |
| `s-miesnie-gladkie-oka` | Tablica porównawcza | średnia | 25 | – | 2+1+1+0 | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| `s-nerwy-miedzyzebrowe` | Przekrój | średnia | 20 | – | 2+1+1+0 | Nerwy międzyżebrowe – między mięśniami i do skóry |
| `s-pecherzyki-mozgowia` | Tablica porównawcza | średnia | 27 | – | 2+1+1+0 | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| `s-przejscia-konczyny-dolnej` | do ustalenia | średnia | 24 | – | 2+1+1+0 | Kończyna dolna – ciasne miejsca, przez które idą nerwy |
| `s-sploty-naczyniowkowe` | Przekrój | średnia | 19 | – | 2+1+1+0 | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| `s-trzy-pasy-mozdzku` | Schemat połączeń | średnia | 25 | – | 2+1+1+0 | Trzy pasy kory – każdy ma swoje jądro i swój cel |
| `s-wzgorze-i-kora` | do ustalenia | średnia | 21 | – | 2+1+1+0 | Jądro wzgórza i jego pole kory |

#### trud 4 (86 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jama-brzuszna` | Okolica 3D | duża | 48 | 30 / 4 | 0+1+2+3 | Jama brzuszna – sploty na aorcie i pnie błędne |
| `o-podwzgorze` | Okolica 3D | średnia | 56 | 8 / 8 | 1+2+1+1 | Podwzgórze i przysadka – jądra i drogi |
| `s-autonomiczny-przeglad` | do ustalenia | duża | 38 | – | 2+2+2+0 | Układ autonomiczny – całość na jednym rysunku |
| `s-konary-mozdzku` | Schemat połączeń | średnia | 31 | – | 2+2+1+0 | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| `s-mozdzek-od-dolu` | Tablica powierzchni | średnia | 34 | – | 2+2+1+0 | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| `s-pien-w-plasterkach` | do ustalenia | średnia | 30 | – | 2+2+1+0 | Pień w plasterkach – osiem przekrojów od dołu do góry |
| `s-powierzchnia-gorno-boczna` | do ustalenia | duża | 49 | – | 2+2+2+0 | Powierzchnia górno-boczna – bruzdy i zakręty |
| `s-przekroj-posrodkowy` | Przekrój | duża | 44 | – | 2+2+2+0 | Mózgowie przecięte pośrodku |
| `s-strefy-tetnic-pnia` | Przekrój | średnia | 43 | – | 2+2+1+0 | Który kawałek przekroju zaopatruje która tętnica |
| `s-wzgorze-trzy-przekroje` | Przekrój | duża | 24 | – | 2+1+2+0 | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |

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
| `s-zwoj-rzeskowy` | 1 | 2 | obwodowy | oko | układ nerwowy | 1 |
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
| `s-nerwy-wechowe` | 3 | 2 | obwodowy | – | oba | 1 |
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

### kolejność: co przed czym (5 scen)

- `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-uklad-autonomiczny`: Składa się z gotowych części szyi, klatki, brzucha i miednicy – najpierw one.
- `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-porownanie-konczyn`: Buduje się z dwóch gotowych schematów: ręki i stopy.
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

## Kolejka

Porządek: fala, potem okolice przed schematami, świat, miejsce w pliku. Zależności przy pozycji – w `kolejka.json`.

### Fala 1 (246)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `o-cala-postac` | obwodowy | Okolica 3D | 3d | 1 | mała | 31 | jest w postaci podstawowej | – | Cała postać – główne nerwy |
| 2 | `o-podstawa-czaszki` | obwodowy | Okolica 3D | 3d | 3 | średnia | 62 | jest w postaci podstawowej | `o-pien-mozgu`, `o-podstawa-mozgowia` | Podstawa mózgowia i czaszki – wyjścia nerwów czaszkowych |
| 3 | `o-oczodol` | obwodowy | Okolica 3D | 3d | 2 | średnia | 46 | jest w postaci podstawowej | `o-miesnie-oka` | Oczodół |
| 4 | `o-twarz` | obwodowy | Okolica 3D | 3d | 2 | średnia | 44 | jest w postaci podstawowej | – | Twarz i skóra głowy – nerwy powierzchowne |
| 5 | `o-twarz-gleboka` | obwodowy | Okolica 3D | 3d | 4 | duża | 67 | jest w postaci podstawowej | – | Szczęka, żuchwa i język – okolice głębokie twarzy |
| 6 | `o-szyja-splot-szyjny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 36 | jest w postaci podstawowej | – | Szyja – splot szyjny, nerw dodatkowy i kark |
| 7 | `o-szyja-gleboka` | obwodowy | Okolica 3D | 3d | 4 | duża | 62 | jest w postaci podstawowej | – | Szyja – nerwy IX, X i XII, krtań, gardło i pień współczulny |
| 8 | `o-splot-ramienny` | obwodowy | Okolica 3D | 3d | 1 | mała | 43 | jest w postaci podstawowej | – | Splot ramienny, jama pachowa i bark |
| 9 | `o-ramie-i-przedramie` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | Ramię i przedramię |
| 10 | `o-klatka-piersiowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 44 | jest w postaci podstawowej | – | Klatka piersiowa – nerw przeponowy, nerw błędny, sploty i pień współczulny |
| 11 | `o-jama-brzuszna` | obwodowy | Okolica 3D | 3d | 4 | duża | 48 | jest w postaci podstawowej | – | Jama brzuszna – sploty na aorcie i pnie błędne |
| 12 | `o-splot-ledzwiowo-krzyzowy` | obwodowy | Okolica 3D | 3d | 1 | mała | 42 | jest w postaci podstawowej | – | Splot lędźwiowy i krzyżowy |
| 13 | `o-udo` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | Udo |
| 14 | `o-podudzie` | obwodowy | Okolica 3D | 3d | 1 | mała | 26 | jest w postaci podstawowej | – | Podudzie |
| 15 | `o-pien-mozgu` | pien | Okolica 3D | 3d | 4 | średnia | 79 | do zrobienia | `o-podstawa-czaszki`, `o-miedzymozgowie` | Pień mózgu z zewnątrz i wyjścia nerwów |
| 16 | `o-dol-rownolegloboczny` | pien | Okolica 3D | 3d | 3 | średnia | 41 | do zrobienia | – | Dół równoległoboczny – dno komory czwartej |
| 17 | `o-jadra-nerwow-czaszkowych` | pien | Okolica 3D | 3d | 4 | duża | 70 | do zrobienia | – | Jądra nerwów czaszkowych w przezroczystym pniu |
| 18 | `o-wnetrze-pnia` | pien | Okolica 3D | 3d | 4 | duża | 66 | do zrobienia | – | Wnętrze pnia – wstęgi, pęczki, jądra własne i twór siatkowaty |
| 19 | `o-srodmozgowie` | pien | Okolica 3D | 3d | 3 | średnia | 53 | do zrobienia | – | Śródmózgowie – odnogi, nakrywka, pokrywa |
| 20 | `o-polkule-z-zewnatrz` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 64 | do zrobienia | – | Półkule mózgu z zewnątrz – płaty, bruzdy i zakręty |
| 21 | `o-polkula-przysrodkowa` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 62 | do zrobienia | – | Półkula od strony przyśrodkowej |
| 22 | `o-podstawa-mozgowia` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 50 | do zrobienia | `o-podstawa-czaszki` | Podstawa mózgu – zakręty od spodu i węchomózgowie |
| 23 | `o-osrodki-korowe` | kresomozgowie | Okolica 3D | 3d | 3 | średnia | 64 | do zrobienia | – | Ośrodki kory – mapa na półkulach |
| 24 | `o-jadra-podstawne` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 65 | do zrobienia | `o-miedzymozgowie` | Jądra podstawne i torebka wewnętrzna w przezroczystej półkuli |
| 25 | `o-komora-boczna` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 56 | do zrobienia | – | Komora boczna i splot naczyniówkowy |
| 26 | `o-uklad-limbiczny` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | Układ limbiczny – hipokamp, sklepienie i płat limbiczny |
| 27 | `o-miedzymozgowie` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 45 | do zrobienia | `o-pien-mozgu`, `o-jadra-podstawne` | Międzymózgowie z zewnątrz – od dołu, od góry i od tyłu |
| 28 | `o-wzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 58 | do zrobienia | – | Jądra wzgórza i niskowzgórze |
| 29 | `o-podwzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | Podwzgórze i przysadka – jądra i drogi |
| 30 | `o-tetnice-mozgowia` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 78 | do zrobienia | – | Tętnice mózgowia – koło tętnicze i trzy tętnice mózgu |
| 31 | `o-zatoki-i-wypustki` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 57 | do zrobienia | – | Zatoki opony twardej i jej wypustki |
| 32 | `o-rdzen-kregowy` | rdzen | Okolica 3D | 3d | 2 | średnia | 37 | do zrobienia | `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie`, `o-tulow` | Rdzeń kręgowy w kanale – kształt, odcinki i koniec |
| 33 | `o-mozdzek` | mozdzek | Okolica 3D | 3d | 4 | średnia | 65 | do zrobienia | – | Móżdżek z zewnątrz – robak, półkule, płaciki, szczeliny |
| 34 | `o-galka-oczna` | oko | Okolica 3D | 3d | 4 | średnia | 78 | do zrobienia | – | Gałka oczna – rozłożona jak obiektyw |
| 35 | `o-miesnie-oka` | oko | Okolica 3D | 3d | 2 | średnia | 54 | do zrobienia | `o-oczodol` | Oczodół – mięśnie oka i to, co między nimi |
| 36 | `s-nerw-rdzeniowy` | obwodowy | Przekrój | przekrój | 3 | średnia | 19 | do zrobienia | – | Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie |
| 37 | `s-splot-szyjny` | obwodowy | Splot | splot | 2 | średnia | 30 | do zrobienia | – | Splot szyjny – pętle, nerwy skóry i nerwy mięśni |
| 38 | `s-splot-ramienny` | obwodowy | Splot | splot | 3 | duża | 38 | gotowa jako wzór | – | Splot ramienny – korzenie, pnie, pęczki, nerwy |
| 39 | `s-nerwy-krotkie-ramienne` | obwodowy | do ustalenia | schemat nerwu | 3 | średnia | 21 | do zrobienia | – | Nerwy krótkie splotu ramiennego – który do którego mięśnia |
| 40 | `s-splot-ledzwiowy` | obwodowy | Splot | splot | 2 | średnia | 29 | do zrobienia | – | Splot lędźwiowy – sześć długich nerwów |
| 41 | `s-splot-krzyzowy` | obwodowy | Splot | splot | 2 | średnia | 26 | do zrobienia | – | Splot krzyżowy i guziczny |
| 42 | `s-nerw-miesniowo-skorny` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 7 | do zrobienia | – | Nerw mięśniowo-skórny |
| 43 | `s-nerw-posrodkowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | – | Nerw pośrodkowy |
| 44 | `s-nerw-lokciowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 24 | do zrobienia | – | Nerw łokciowy |
| 45 | `s-nerw-promieniowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 21 | do zrobienia | – | Nerw promieniowy |
| 46 | `s-skora-konczyny-gornej` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 27 | do zrobienia | – | Skóra kończyny górnej – mapa pól |
| 47 | `s-miesnie-konczyny-gornej` | obwodowy | do ustalenia | mapa mięśni | 4 | duża | 21 | do zrobienia | – | Mięśnie kończyny górnej w kolorach nerwów |
| 48 | `s-nerw-udowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 17 | do zrobienia | – | Nerw udowy i nerw udowo-goleniowy |
| 49 | `s-nerw-zaslonowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 11 | do zrobienia | – | Nerw zasłonowy |
| 50 | `s-nerw-kulszowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | – | Nerw kulszowy – dwa nerwy w jednym |
| 51 | `s-nerw-piszczelowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 28 | do zrobienia | – | Nerw piszczelowy |
| 52 | `s-nerw-strzalkowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 22 | do zrobienia | – | Nerw strzałkowy wspólny i nerw łydkowy |
| 53 | `s-skora-konczyny-dolnej` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 32 | do zrobienia | – | Skóra kończyny dolnej – mapa pól |
| 54 | `s-miesnie-konczyny-dolnej` | obwodowy | do ustalenia | mapa mięśni | 4 | duża | 19 | do zrobienia | – | Mięśnie kończyny dolnej w kolorach nerwów |
| 55 | `s-otwory-podstawy-czaszki` | obwodowy | do ustalenia | miejsca | 4 | duża | 49 | do zrobienia | – | Podstawa czaszki – którędy wychodzi który nerw |
| 56 | `s-zatoka-jamista` | obwodowy | Przekrój | przekrój | 2 | mała | 23 | do zrobienia | – | Zatoka jamista – nerwy w ścianie i w środku |
| 57 | `s-nerw-wzrokowy` | obwodowy | Drzewko nerwu | schemat nerwu | 1 | mała | 16 | do zrobienia | – | Nerw wzrokowy (II) – od gałki do pasma |
| 58 | `s-nerwy-galki-ocznej` | obwodowy | Drzewko nerwu | schemat nerwu | 2 | średnia | 32 | do zrobienia | – | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| 59 | `s-nerw-trojdzielny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 46 | do zrobienia | – | Nerw trójdzielny (V) – trzy gałęzie na jednym rysunku |
| 60 | `s-nerw-oczny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 37 | do zrobienia | – | Nerw oczny (V1) |
| 61 | `s-nerw-szczekowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 49 | do zrobienia | – | Nerw szczękowy (V2) |
| 62 | `s-nerw-zuchwowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 55 | do zrobienia | – | Nerw żuchwowy (V3) |
| 63 | `s-nerw-twarzowy` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 38 | gotowa jako wzór | – | Nerw twarzowy (VII) – od pnia mózgu do mięśni wyrazowych |
| 64 | `s-nerw-jezykowo-gardlowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 28 | do zrobienia | – | Nerw językowo-gardłowy (IX) |
| 65 | `s-nerw-bledny` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 51 | do zrobienia | – | Nerw błędny (X) – głowa, szyja, klatka, brzuch |
| 66 | `s-nerw-dodatkowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 16 | do zrobienia | – | Nerw dodatkowy (XI) |
| 67 | `s-nerw-podjezykowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 16 | do zrobienia | – | Nerw podjęzykowy (XII) |
| 68 | `s-cztery-zwoje` | obwodowy | do ustalenia | porównanie | 3 | średnia | 28 | do zrobienia | – | Cztery zwoje głowy obok siebie |
| 69 | `s-zwoj-rzeskowy` | obwodowy | do ustalenia | schemat zwoju | 2 | mała | 13 | do zrobienia | – | Zwój rzęskowy |
| 70 | `s-zwoj-skrzydlowo-podniebienny` | obwodowy | do ustalenia | schemat zwoju | 4 | średnia | 32 | do zrobienia | – | Zwój skrzydłowo-podniebienny |
| 71 | `s-zwoj-podzuchwowy` | obwodowy | do ustalenia | schemat zwoju | 2 | mała | 13 | do zrobienia | – | Zwój podżuchwowy (i podjęzykowy) |
| 72 | `s-zwoj-uszny` | obwodowy | do ustalenia | schemat zwoju | 3 | średnia | 20 | do zrobienia | – | Zwój uszny |
| 73 | `s-gruczol-lzowy` | obwodowy | Droga | droga | 2 | średnia | 26 | do zrobienia | – | Droga do gruczołu łzowego |
| 74 | `s-slinianki` | obwodowy | Droga | droga | 2 | średnia | 25 | do zrobienia | – | Drogi do trzech ślinianek |
| 75 | `s-oko-autonomiczne` | obwodowy | Droga | droga | 2 | średnia | 30 | do zrobienia | – | Źrenica i powieka – co zwęża, a co rozszerza |
| 76 | `s-oko-i-powieki` | obwodowy | Tablica porównawcza | narząd | 4 | średnia | 43 | do zrobienia | – | Oko i powieki – wszystkie nerwy naraz |
| 77 | `s-skora-glowy` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 33 | do zrobienia | – | Skóra głowy, szyi i małżowiny – mapa pól |
| 78 | `s-autonomiczny-przeglad` | obwodowy | do ustalenia | układ | 4 | duża | 38 | do zrobienia | – | Układ autonomiczny – całość na jednym rysunku |
| 79 | `s-dwa-neurony` | obwodowy | do ustalenia | schemat budowy | 2 | średnia | 16 | do zrobienia | – | Dwa neurony – przed zwojem i za zwojem |
| 80 | `s-galezie-laczace` | obwodowy | Droga | droga | 2 | średnia | 21 | do zrobienia | – | Gałęzie łączące – biała wchodzi, szara wraca |
| 81 | `s-pien-wspolczulny` | obwodowy | do ustalenia | układ | 4 | duża | 37 | do zrobienia | – | Pień współczulny od czaszki do kości guzicznej |
| 82 | `s-wspolczulny-szyja-i-glowa` | obwodowy | Drzewko nerwu | drzewko | 3 | duża | 48 | do zrobienia | – | Część szyjna pnia i droga współczulna do głowy |
| 83 | `s-splot-sercowy` | obwodowy | Splot | splot | 2 | średnia | 24 | do zrobienia | – | Splot sercowy – cztery źródła z góry |
| 84 | `s-splot-trzewny` | obwodowy | Splot | splot | 3 | duża | 39 | do zrobienia | – | Splot trzewny – korzenie, zwoje, sploty na tętnicach |
| 85 | `s-splot-podbrzuszny-dolny` | obwodowy | Splot | splot | 2 | średnia | 27 | do zrobienia | – | Splot podbrzuszny dolny – miednica męska i żeńska |
| 86 | `s-pien-podzial` | pien | do ustalenia | widok | 3 | średnia | 27 | do zrobienia | – | Trzy piętra pnia – położenie i granice |
| 87 | `s-pien-od-przodu` | pien | do ustalenia | widok | 4 | średnia | 38 | do zrobienia | – | Pień od przodu – powierzchnia brzuszna |
| 88 | `s-pien-od-tylu` | pien | do ustalenia | widok | 4 | średnia | 35 | do zrobienia | – | Pień od tyłu – powierzchnia grzbietowa |
| 89 | `s-wyjscia-z-mozgowia` | pien | do ustalenia | widok | 4 | średnia | 39 | do zrobienia | `s-podstawa-mozgowia` | Dwanaście par na podstawie mózgowia |
| 90 | `s-dol-rownolegloboczny` | pien | do ustalenia | widok | 4 | duża | 32 | do zrobienia | – | Dół równoległoboczny – granice i pola |
| 91 | `s-pien-w-plasterkach` | pien | do ustalenia | układ | 4 | średnia | 30 | do zrobienia | – | Pień w plasterkach – osiem przekrojów od dołu do góry |
| 92 | `s-przekroj-oliwki` | pien | Przekrój | przekrój | 4 | duża | 40 | do zrobienia | – | Przekrój 3 – rdzeń przedłużony przez oliwki |
| 93 | `s-przekroj-mostu-dolny` | pien | Przekrój | przekrój | 4 | duża | 37 | do zrobienia | – | Przekrój 4 – most na wysokości wzgórka nerwu twarzowego |
| 94 | `s-przekroj-wzgorki-gorne` | pien | Przekrój | przekrój | 4 | duża | 31 | do zrobienia | – | Przekrój 8 – śródmózgowie na wysokości wzgórków górnych |
| 95 | `s-jadra-nerwow-czaszkowych` | pien | do ustalenia | mapa jąder | 4 | duża | 52 | do zrobienia | – | Jądra nerwów czaszkowych w pniu mózgu |
| 96 | `s-jadra-nerwu-trojdzielnego` | pien | do ustalenia | mapa jąder | 3 | średnia | 23 | do zrobienia | – | Nerw trójdzielny – cztery jądra na trzech piętrach |
| 97 | `s-kolano-nerwu-twarzowego` | pien | Droga | droga | 1 | średnia | 18 | do zrobienia | – | Nerwy VI i VII w moście – włókna jednego obchodzą jądro drugiego |
| 98 | `s-jadra-ix-x-xi` | pien | Droga | droga | 2 | średnia | 20 | do zrobienia | – | Nerwy IX, X i XI – wspólne jądra |
| 99 | `s-droga-korowo-jadrowa` | pien | Droga | droga | 2 | średnia | 20 | do zrobienia | – | Droga korowo-jądrowa – które jądra dostają włókna z obu stron, a które z jednej |
| 100 | `s-wstegi` | pien | Droga | droga | 2 | średnia | 32 | do zrobienia | – | Cztery wstęgi – czucie w drodze do wzgórza |
| 101 | `s-dwa-skrzyzowania` | pien | do ustalenia | porównanie | 2 | mała | 14 | do zrobienia | – | Dwa skrzyżowania rdzenia przedłużonego – piramid i wstęg |
| 102 | `s-peczek-podluzny-przysrodkowy` | pien | Droga | droga | 1 | średnia | 18 | do zrobienia | – | Pęczek podłużny przyśrodkowy – od przedsionka do mięśni oka |
| 103 | `s-jadra-przedsionkowe-polaczenia` | pien | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | – | Jądra przedsionkowe – cztery jądra, pięć kierunków |
| 104 | `s-istota-czarna` | pien | Schemat połączeń | połączenia | 2 | średnia | 17 | do zrobienia | – | Istota czarna – dwie warstwy i wymiana z prążkowiem |
| 105 | `s-srodmozgowie-warstwy` | pien | Przekrój | przekrój | 1 | mała | 16 | do zrobienia | – | Śródmózgowie – z czego się składa |
| 106 | `s-twor-siatkowaty` | pien | do ustalenia | mapa jąder | 3 | średnia | 24 | do zrobienia | – | Twór siatkowaty – zasięg i najważniejsze jądra |
| 107 | `s-tetnice-pnia` | pien | Tablica powierzchni | widok | 4 | średnia | 35 | do zrobienia | – | Tętnice pnia mózgu |
| 108 | `s-platy-i-granice` | kresomozgowie | do ustalenia | widok | 2 | mała | 20 | do zrobienia | – | Płaty mózgu i ich granice |
| 109 | `s-powierzchnia-gorno-boczna` | kresomozgowie | do ustalenia | widok | 4 | duża | 49 | do zrobienia | – | Powierzchnia górno-boczna – bruzdy i zakręty |
| 110 | `s-powierzchnia-przysrodkowa` | kresomozgowie | do ustalenia | widok | 4 | duża | 33 | do zrobienia | – | Powierzchnia przyśrodkowa – sześć bruzd i zakręty między nimi |
| 111 | `s-powierzchnia-dolna-polkuli` | kresomozgowie | do ustalenia | widok | 4 | średnia | 31 | do zrobienia | – | Powierzchnia dolna półkuli – bruzdy i zakręty |
| 112 | `s-podstawa-mozgowia` | kresomozgowie | do ustalenia | widok | 4 | średnia | 31 | do zrobienia | `s-wyjscia-z-mozgowia` | Podstawa mózgowia – co widać od spodu |
| 113 | `s-plat-czolowy` | kresomozgowie | do ustalenia | widok | 4 | średnia | 29 | do zrobienia | – | Płat czołowy – trzy powierzchnie |
| 114 | `s-wyspa` | kresomozgowie | do ustalenia | widok | 3 | średnia | 24 | do zrobienia | – | Wyspa – piąty płat pod wieczkami |
| 115 | `s-osrodki-korowe` | kresomozgowie | do ustalenia | mapa | 4 | duża | 45 | do zrobienia | – | Co gdzie leży w korze – ośrodki |
| 116 | `s-kora-ruchowa-i-czuciowa` | kresomozgowie | do ustalenia | mapa | 3 | średnia | 24 | do zrobienia | – | Ruch przed bruzdą środkową, czucie za nią – kolejność części ciała |
| 117 | `s-osrodki-mowy` | kresomozgowie | do ustalenia | mapa | 2 | mała | 17 | do zrobienia | – | Mowa – dwa ośrodki w półkuli dominującej |
| 118 | `s-wechomozgowie` | kresomozgowie | do ustalenia | widok | 3 | średnia | 27 | do zrobienia | – | Węchomózgowie od spodu – od opuszki do haka |
| 119 | `s-uklad-limbiczny` | kresomozgowie | do ustalenia | układ | 4 | duża | 35 | do zrobienia | – | Układ limbiczny – pięć grup |
| 120 | `s-plat-limbiczny` | kresomozgowie | do ustalenia | widok | 3 | średnia | 24 | do zrobienia | – | Płat limbiczny – pas obwodowy i dośrodkowy |
| 121 | `s-hipokamp-przekroj` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 27 | do zrobienia | – | Hipokamp w przekroju – kora zwinięta w literę S |
| 122 | `s-sklepienie` | kresomozgowie | Droga | droga | 2 | średnia | 21 | do zrobienia | – | Sklepienie – z hipokampa do ciała suteczkowatego |
| 123 | `s-komora-boczna-czesci` | kresomozgowie | do ustalenia | widok | 2 | mała | 19 | do zrobienia | – | Komora boczna – trzy rogi i część środkowa |
| 124 | `s-rog-przedni` | kresomozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | – | Róg przedni – trzy ściany |
| 125 | `s-czesc-srodkowa-komory` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 23 | do zrobienia | – | Część środkowa komory – pięć tworów na dnie |
| 126 | `s-rog-dolny` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 25 | do zrobienia | – | Róg dolny – dwie skośne ściany |
| 127 | `s-rog-tylny` | kresomozgowie | Przekrój | przekrój | 2 | mała | 19 | do zrobienia | – | Róg tylny – ostroga ptasia i obicie |
| 128 | `s-jadra-podstawne-podzial` | kresomozgowie | do ustalenia | układ | 2 | mała | 19 | do zrobienia | – | Jądra podstawne – kto z kim |
| 129 | `s-cialo-prazkowane` | kresomozgowie | do ustalenia | widok | 3 | średnia | 19 | do zrobienia | – | Ciało prążkowane – podkowa jądra ogoniastego dookoła soczewkowatego |
| 130 | `s-przekroj-poziomy` | kresomozgowie | Przekrój | przekrój | 4 | duża | 36 | do zrobienia | – | Przekrój poziomy przez jądra podstawne |
| 131 | `s-przekroj-czolowy-ciala-suteczkowate` | kresomozgowie | Przekrój | przekrój | 4 | duża | 49 | do zrobienia | `s-przekroj-czolowy-miedzymozgowia` | Przekrój czołowy przez ciała suteczkowate |
| 132 | `s-przedmurze-i-torebki` | kresomozgowie | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | – | Od skorupy do wyspy – przedmurze między dwiema torebkami |
| 133 | `s-polaczenia-prazkowia` | kresomozgowie | Schemat połączeń | połączenia | 3 | średnia | 28 | do zrobienia | – | Połączenia prążkowia – obwód przez gałkę bladą i wzgórze |
| 134 | `s-uklad-pozapiramidowy` | kresomozgowie | Schemat połączeń | układ | 4 | średnia | 39 | do zrobienia | – | Układ pozapiramidowy – ośrodki od kory po rdzeń kręgowy |
| 135 | `s-budowa-polkuli` | kresomozgowie | Przekrój | przekrój | 2 | mała | 18 | do zrobienia | – | Z czego zbudowana jest półkula – kora, istota biała, jądra, komora |
| 136 | `s-trzy-rodzaje-wlokien` | kresomozgowie | do ustalenia | porównanie | 3 | średnia | 23 | do zrobienia | – | Trzy rodzaje włókien – rzutowe, spoidłowe, kojarzeniowe |
| 137 | `s-peczki-kojarzeniowe` | kresomozgowie | do ustalenia | widok | 3 | średnia | 23 | do zrobienia | – | Długie pęczki kojarzeniowe – sześć połączeń w jednej półkuli |
| 138 | `s-cialo-modzelowate` | kresomozgowie | do ustalenia | widok | 4 | średnia | 30 | do zrobienia | – | Ciało modzelowate – części i promienistość |
| 139 | `s-kresomozgowie-srodkowe` | kresomozgowie | do ustalenia | widok | 2 | mała | 17 | do zrobienia | – | Kresomózgowie środkowe – mała część między półkulami |
| 140 | `s-torebka-wewnetrzna-czesci` | kresomozgowie | do ustalenia | widok | 3 | średnia | 19 | do zrobienia | – | Torebka wewnętrzna – sześć części |
| 141 | `s-torebka-wewnetrzna-drogi` | kresomozgowie | Przekrój | przekrój | 4 | średnia | 32 | do zrobienia | – | Torebka wewnętrzna – co którędy biegnie |
| 142 | `s-torebka-somatotopia` | kresomozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | – | Torebka wewnętrzna – kolejność części ciała |
| 143 | `s-miedzymozgowie-podzial` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 23 | do zrobienia | – | Międzymózgowie – z czego się składa |
| 144 | `s-miedzymozgowie-od-dolu` | miedzymozgowie | do ustalenia | widok | 3 | średnia | 20 | do zrobienia | – | Międzymózgowie od dołu – ciała suteczkowate, guz z lejkiem, skrzyżowanie |
| 145 | `s-miedzymozgowie-od-gory` | miedzymozgowie | do ustalenia | widok | 3 | średnia | 26 | do zrobienia | – | Międzymózgowie od góry – wzgórze i to, co na nim leży |
| 146 | `s-ciala-kolankowate` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | – | Ciała kolankowate – boczne dla wzroku, przyśrodkowe dla słuchu |
| 147 | `s-wzgorze-blaszki` | miedzymozgowie | do ustalenia | schemat budowy | 2 | średnia | 17 | do zrobienia | – | Blaszka rdzenna dzieli wzgórze – siedem grup jąder |
| 148 | `s-wzgorze-jadra` | miedzymozgowie | do ustalenia | mapa jąder | 4 | duża | 30 | do zrobienia | – | Jądra wzgórza – mapa |
| 149 | `s-wzgorze-wejscia-wyjscia` | miedzymozgowie | Schemat połączeń | połączenia | 4 | duża | 47 | do zrobienia | – | Co dochodzi do jąder wzgórza i dokąd one wysyłają |
| 150 | `s-wzgorze-i-kora` | miedzymozgowie | do ustalenia | mapa | 3 | średnia | 21 | do zrobienia | – | Jądro wzgórza i jego pole kory |
| 151 | `s-wzgorze-specyficzne` | miedzymozgowie | do ustalenia | porównanie | 2 | mała | 17 | do zrobienia | – | Jądra specyficzne i niespecyficzne |
| 152 | `s-komora-trzecia-sciany` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 27 | do zrobienia | – | Komora trzecia – sześć ścian |
| 153 | `s-komora-trzecia-zachylki` | miedzymozgowie | do ustalenia | widok | 2 | mała | 23 | do zrobienia | – | Zachyłki komory trzeciej – trzy z przodu, dwa z tyłu, szósty nie zawsze |
| 154 | `s-nadwzgorze` | miedzymozgowie | do ustalenia | widok | 3 | średnia | 19 | do zrobienia | – | Nadwzgórze – trójkąt uzdeczki, dwa spoidła i szyszynka |
| 155 | `s-nadwzgorze-polaczenia` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 22 | do zrobienia | – | Jądra uzdeczki – prążek rdzenny wchodzi, pęczek tyłozgięty wychodzi |
| 156 | `s-podwzgorze-podzial` | miedzymozgowie | do ustalenia | schemat budowy | 2 | mała | 21 | do zrobienia | – | Podwzgórze – trzy odcinki od przodu do tyłu, dwie części od środka do boku |
| 157 | `s-podwzgorze-jadra` | miedzymozgowie | do ustalenia | mapa jąder | 4 | duża | 31 | do zrobienia | – | Jądra podwzgórza na ścianie komory trzeciej |
| 158 | `s-podwzgorze-dochodzace` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 23 | do zrobienia | – | Co dochodzi do podwzgórza |
| 159 | `s-podwzgorze-odprowadzajace` | miedzymozgowie | Schemat połączeń | połączenia | 3 | średnia | 24 | do zrobienia | – | Dokąd wysyła podwzgórze |
| 160 | `s-cialo-suteczkowate` | miedzymozgowie | Schemat połączeń | połączenia | 2 | mała | 22 | do zrobienia | – | Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa |
| 161 | `s-podwzgorze-czynnosci` | miedzymozgowie | do ustalenia | mapa | 3 | średnia | 20 | do zrobienia | – | Co gdzie reguluje podwzgórze |
| 162 | `s-przysadka-plat-tylny` | miedzymozgowie | Droga | droga | 1 | średnia | 15 | do zrobienia | – | Podwzgórze i płat tylny – dwa hormony jadą włóknami |
| 163 | `s-uklad-wrotny-przysadki` | miedzymozgowie | Droga | droga | 2 | średnia | 19 | do zrobienia | – | Podwzgórze i płat przedni – hormony przez układ wrotny |
| 164 | `s-niskowzgorze` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 20 | do zrobienia | – | Niskowzgórze warstwa po warstwie – między wzgórzem a odnogą mózgu |
| 165 | `s-przekroj-czolowy-miedzymozgowia` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 43 | do zrobienia | `s-przekroj-czolowy-ciala-suteczkowate` | Przekrój czołowy międzymózgowia – na wysokości ciał suteczkowatych |
| 166 | `s-podzial-drog` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 3 | mała | 29 | do zrobienia | – | Drogi nerwowe – trzy grupy |
| 167 | `s-drogi-rdzenia-na-przekroju` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 46 | do zrobienia | – | Przekrój rdzenia – która droga w którym sznurze |
| 168 | `s-drogi-czucia-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 32 | do zrobienia | – | Trzy drogi z rdzenia w górę – do wzgórza, do opuszki, do móżdżku |
| 169 | `s-gdzie-krzyzuja-sie-drogi` | drogi-opony | Droga | Droga | 2 | duża | 22 | do zrobienia | – | Trzy drogi, trzy miejsca skrzyżowania |
| 170 | `s-droga-rdzeniowo-wzgorzowa` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | – | Drogi rdzeniowo-wzgórzowe – ból i temperatura z boku, dotyk z przodu |
| 171 | `s-drogi-rdzeniowo-opuszkowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | – | Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty |
| 172 | `s-drogi-rdzeniowo-mozdzkowe` | drogi-opony | Droga | Droga | 1 | średnia | 17 | do zrobienia | – | Drogi rdzeniowo-móżdżkowe – tylna i przednia |
| 173 | `s-droga-czucia-z-twarzy` | drogi-opony | Droga | Droga | 1 | średnia | 18 | do zrobienia | – | Czucie z twarzy – trzy neurony nerwu trójdzielnego |
| 174 | `s-droga-wzrokowa` | drogi-opony | Droga | Droga | 2 | duża | 28 | do zrobienia | – | Droga wzrokowa – cztery neurony od siatkówki do kory |
| 175 | `s-droga-wzrokowa-uszkodzenia` | drogi-opony | Droga | Droga | 1 | średnia | 15 | do zrobienia | – | Uszkodzona droga wzrokowa – co znika z pola widzenia |
| 176 | `s-droga-sluchowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | – | Droga słuchowa – od ślimaka do zakrętów poprzecznych |
| 177 | `s-droga-smakowa` | drogi-opony | Droga | Droga | 1 | mała | 18 | do zrobienia | – | Droga smakowa – trzy nerwy, jedno jądro |
| 178 | `s-droga-korowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 19 | gotowa jako wzór | – | Droga korowo-rdzeniowa – od kory do rogu przedniego |
| 179 | `s-dwa-neurony-ruchowe` | drogi-opony | Droga | Droga | 1 | mała | 14 | do zrobienia | – | Neuron ośrodkowy i obwodowy – dwa ogniwa ruchu dowolnego |
| 180 | `s-piramidowe-a-pozapiramidowe` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | – | Układ piramidowy i pozapiramidowy obok siebie |
| 181 | `s-drogi-pozapiramidowe` | drogi-opony | Droga | Droga | 2 | średnia | 20 | do zrobienia | – | Sześć dróg z pnia do rdzenia |
| 182 | `s-tetnice-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 18 | do zrobienia | – | Tętnice rdzenia – krew z góry i z boków |
| 183 | `s-tetnice-mozgowia-drzewko` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | – | Tętnice mózgowia – z dwóch źródeł do wszystkich gałęzi |
| 184 | `s-kolo-tetnicze` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | – | Koło tętnicze mózgu |
| 185 | `s-tetnica-przednia-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | – | Tętnica przednia mózgu – łuk dokoła ciała modzelowatego |
| 186 | `s-tetnica-srodkowa-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | – | Tętnica środkowa mózgu – z głębi bruzdy bocznej na powierzchnię |
| 187 | `s-tetnica-tylna-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | – | Tętnica tylna mózgu – dokoła śródmózgowia do kory wzrokowej |
| 188 | `s-obszary-tetnic-mozgu` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | – | Trzy tętnice na trzech powierzchniach – kto co zaopatruje |
| 189 | `s-galezie-srodkowe-i-korowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | – | Dwa rodzaje gałęzi – w głąb do jąder i na powierzchnię do kory |
| 190 | `s-zyly-glebokie` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | – | Żyła wielka mózgu – z czego powstaje i dokąd uchodzi |
| 191 | `s-zatoki-uklad` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 22 | do zrobienia | – | Zatoki opony twardej – grupa górna i dolna |
| 192 | `s-wypustki-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | – | Wypustki opony twardej – sierp, namiot, mniejszy sierp i przepona |
| 193 | `s-opony-mozgowia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 22 | do zrobienia | – | Od skóry do kory – opony na szczycie głowy |
| 194 | `s-opony-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | – | Rdzeń w kanale kręgowym – opony i trzy przestrzenie |
| 195 | `s-opony-rdzen-a-mozgowie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 23 | do zrobienia | – | Opony rdzenia i mózgowia – co się różni |
| 196 | `s-komory-uklad` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 23 | do zrobienia | – | Komory mózgowia – cztery komory i przejścia między nimi |
| 197 | `s-krazenie-plynu` | drogi-opony | Obieg | Obieg | 4 | duża | 22 | do zrobienia | – | Płyn mózgowo-rdzeniowy – od splotów do ziarnistości |
| 198 | `s-odplyw-plynu` | drogi-opony | Przekrój | Przekrój | 2 | mała | 8 | do zrobienia | – | Trzy drogi odpływu płynu |
| 199 | `s-zbiorniki` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | – | Zbiorniki podpajęczynówkowe |
| 200 | `s-rdzen-w-calosci` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | mała | 17 | do zrobienia | – | Rdzeń kręgowy w całości – dwa zgrubienia, stożek i nić |
| 201 | `s-neuromery-a-kregi` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 16 | do zrobienia | `s-ogon-konski` | Neuromery a kręgi – dlaczego dolne leżą tak wysoko |
| 202 | `s-rdzen-powierzchnia` | rdzen | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 18 | do zrobienia | – | Powierzchnia rdzenia – bruzdy, sznury i korzenie |
| 203 | `s-przekroj-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 35 | do zrobienia | – | Przekrój rdzenia – rogi w środku, sznury dookoła |
| 204 | `s-jadra-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 28 | do zrobienia | – | Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy |
| 205 | `s-blaszki-istoty-szarej` | rdzen | Przekrój | Przekrój | 2 | mała | 24 | do zrobienia | – | Dziesięć blaszek – ta sama istota szara, inny podział |
| 206 | `s-rog-boczny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 20 | do zrobienia | – | Róg boczny – skąd wychodzi układ współczulny |
| 207 | `s-rdzen-na-czterech-poziomach` | rdzen | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `s-drogi-na-poziomach` | Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju |
| 208 | `s-wejscie-korzenia-grzbietowego` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | – | Dwie wiązki korzenia grzbietowego – tu rozchodzą się rodzaje czucia |
| 209 | `s-drogi-wlasne` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | – | Drogi własne rdzenia – pas tuż przy istocie szarej |
| 210 | `s-luk-odruchowy` | rdzen | Droga | Droga | 2 | średnia | 19 | do zrobienia | – | Łuk odruchowy – prosty z dwóch neuronów, złożony z wielu |
| 211 | `s-pecherzyki-mozgowia` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 27 | do zrobienia | – | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| 212 | `s-typy-neuronow` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 20 | do zrobienia | – | Typy neuronów – cztery sposoby podziału |
| 213 | `s-mozdzek-od-gory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | – | Móżdżek od góry – płaciki, szczeliny, wcięcia |
| 214 | `s-mozdzek-od-dolu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 4 | średnia | 34 | do zrobienia | – | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| 215 | `s-placiki-pary` | mozdzek | Tablica porównawcza | Tablica porównawcza | 4 | średnia | 38 | do zrobienia | `s-platy-mozdzku` | Rozwinięty móżdżek – płacik robaka i jego para w półkuli |
| 216 | `s-mozdzek-trzy-czesci` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | – | Móżdżek dawny, stary i nowy – z czym połączony i za co odpowiada |
| 217 | `s-mozdzek-uszkodzenie` | mozdzek | Tablica porównawcza | Tablica porównawcza | 2 | mała | 16 | do zrobienia | – | Uszkodzony móżdżek – równowaga, napięcie, współpraca mięśni |
| 218 | `s-robak-przekroj` | mozdzek | Przekrój | Przekrój | 4 | średnia | 33 | do zrobienia | `s-komora-czwarta-sciany` | Drzewo życia – robak przecięty pośrodku |
| 219 | `s-jadra-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | – | Jądra móżdżku – cztery, od boku ku środkowi |
| 220 | `s-konary-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | – | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| 221 | `s-komora-czwarta-sciany` | mozdzek | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `s-robak-przekroj` | Komora czwarta – namiot nad dołem równoległobocznym |
| 222 | `s-komora-czwarta-strop` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 27 | do zrobienia | – | Strop komory czwartej – z czego jest uszyty |
| 223 | `s-komora-czwarta-zachylki-otwory` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 27 | do zrobienia | – | Zachyłki i otwory komory czwartej – którędy wypływa płyn |
| 224 | `s-galka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | – | Gałka oczna w przekroju – trzy błony i to, co w środku |
| 225 | `s-sciana-galki` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | – | Ściana gałki – warstwa po warstwie, od twardówki do siatkówki |
| 226 | `s-rogowka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 18 | do zrobienia | – | Rogówka – pięć warstw i jej brzeg |
| 227 | `s-przedni-odcinek` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` | Komory oka – co je ogranicza |
| 228 | `s-ciecz-wodnista` | oko | Obieg | Obieg | 3 | średnia | 24 | do zrobienia | `s-przedni-odcinek` | Ciecz wodnista – skąd się bierze i którędy odpływa |
| 229 | `s-cialo-rzeskowe` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | – | Ciało rzęskowe – obrączka, wieniec i mięsień |
| 230 | `s-teczowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | – | Tęczówka – z przodu i w przekroju |
| 231 | `s-soczewka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 20 | do zrobienia | – | Soczewka – powierzchnie i warstwy |
| 232 | `s-akomodacja` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `s-przedni-odcinek`, `s-kat-teczowkowo-rogowkowy` | Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt |
| 233 | `s-siatkowka-czesci` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | – | Siatkówka – część, która widzi, i część ślepa |
| 234 | `s-siatkowka-warstwy` | oko | Przekrój narządu | Przekrój narządu | 4 | duża | 23 | do zrobienia | `s-plamka-w-przekroju` | Dziesięć warstw siatkówki i trzy neurony |
| 235 | `s-dno-oka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 19 | do zrobienia | – | Dno oka – tarcza, plamka i cztery gałęzie naczyń |
| 236 | `s-miesnie-galki` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 21 | do zrobienia | – | Mięśnie oka – skąd dokąd |
| 237 | `s-ruchy-galki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | średnia | 16 | do zrobienia | – | Który mięsień w którą stronę kieruje oko |
| 238 | `s-oczodol-przekroj-czolowy` | oko | Przekrój | Przekrój | 4 | duża | 30 | do zrobienia | – | Oczodół w przekroju – co nad gałką, co obok, co pod nią |
| 239 | `s-miesnie-gladkie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 3 | średnia | 25 | do zrobienia | – | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy |
| 240 | `s-powieka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | – | Powieka w przekroju – cztery warstwy i brzeg |
| 241 | `s-tarczka` | oko | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 22 | do zrobienia | – | Tarczka – szkielet powieki |
| 242 | `s-spojowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 28 | do zrobienia | – | Spojówka – trzy części i worek między nimi |
| 243 | `s-kat-przysrodkowy-oka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 16 | do zrobienia | – | Kąt przyśrodkowy oka – fałd, mięsko, jeziorko i dwa punkty |
| 244 | `s-droga-lez` | oko | Obieg | Obieg | 3 | średnia | 25 | do zrobienia | – | Droga łez – z gruczołu do nosa |
| 245 | `s-naczynia-galki` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 24 | do zrobienia | – | Naczynia gałki ocznej – dwa osobne układy |
| 246 | `s-nerwy-w-galce` | oko | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | – | Nerwy w gałce ocznej – czucie, zwężanie, rozszerzanie |

### Fala 2 (174)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|
| 247 | `o-kosc-skroniowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 50 | jest w postaci podstawowej | – | Kość skroniowa – nerwy VII i VIII, jama bębenkowa |
| 248 | `o-reka` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | Ręka |
| 249 | `o-tulow` | obwodowy | Okolica 3D | 3d | 3 | średnia | 44 | jest w postaci podstawowej | – | Tułów – nerwy rdzeniowe, międzyżebrowe i grzbiet |
| 250 | `o-miednica-i-krocze` | obwodowy | Okolica 3D | 3d | 4 | duża | 55 | jest w postaci podstawowej | – | Miednica i krocze – nerw sromowy i splot podbrzuszny dolny |
| 251 | `o-stopa` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | Stopa |
| 252 | `o-uklad-autonomiczny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 52 | jest w postaci podstawowej | – | Układ autonomiczny – pień współczulny i sploty od szyi do miednicy |
| 253 | `o-wyspa` | kresomozgowie | Okolica 3D | 3d | 2 | średnia | 29 | do zrobienia | – | Wyspa i wieczka – bruzda boczna otwarta |
| 254 | `o-wlokna-polkul` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 60 | do zrobienia | – | Istota biała – ciało modzelowate, spoidła i pęczki włókien |
| 255 | `o-komora-trzecia` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 49 | do zrobienia | – | Komora trzecia i nadwzgórze |
| 256 | `o-zyly-mozgowia` | drogi-opony | Okolica 3D | 3d | 3 | średnia | 42 | do zrobienia | – | Żyły mózgowia – głębokie, powierzchowne i żyły móżdżku |
| 257 | `o-opony-i-naczynia-rdzenia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 42 | do zrobienia | – | Rdzeń w kanale kręgowym – opony, tętnice i żyły |
| 258 | `o-komory-i-zbiorniki` | drogi-opony | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | Komory, zbiorniki i droga płynu w przezroczystej głowie |
| 259 | `o-drogi-dlugie` | drogi-opony | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | Drogi nerwowe w szklanym mózgowiu i rdzeniu – po jednej |
| 260 | `o-drogi-zmyslow` | drogi-opony | Okolica 3D | 3d | 1 | mała | 30 | do zrobienia | – | Droga wzrokowa i słuchowa w szklanym mózgowiu |
| 261 | `o-wnetrze-rdzenia` | rdzen | Okolica 3D | 3d | 4 | duża | 55 | do zrobienia | – | Wnętrze rdzenia – słupy istoty szarej i drogi własne |
| 262 | `o-mozdzek-wnetrze` | mozdzek | Okolica 3D | 3d | 2 | średnia | 36 | do zrobienia | – | Wnętrze móżdżku – jądra, istota biała i trzy konary |
| 263 | `o-komora-czwarta` | mozdzek | Okolica 3D | 3d | 2 | mała | 34 | do zrobienia | – | Komora czwarta i jej strop |
| 264 | `o-powieki-i-lzy` | oko | Okolica 3D | 3d | 4 | duża | 69 | do zrobienia | – | Powieki i droga łez |
| 265 | `s-ogon-konski` | obwodowy | Tablica powierzchni | układ | 2 | mała | 20 | do zrobienia | `s-neuromery-a-kregi` | Trzydzieści jeden par i ogon koński |
| 266 | `s-segmenty` | obwodowy | do ustalenia | linijka | 3 | mała | 85 | do zrobienia | – | Linijka segmentów C1–Co1 – skąd wychodzi który nerw |
| 267 | `s-nerwy-miedzyzebrowe` | obwodowy | Przekrój | przekrój | 3 | średnia | 20 | do zrobienia | – | Nerwy międzyżebrowe – między mięśniami i do skóry |
| 268 | `s-galezie-grzbietowe` | obwodowy | do ustalenia | widok | 2 | średnia | 15 | do zrobienia | – | Gałęzie grzbietowe – kark, grzbiet, pośladek |
| 269 | `s-petla-szyjna` | obwodowy | do ustalenia | schemat nerwu | 2 | mała | 11 | do zrobienia | – | Pętla szyjna i nerw podjęzykowy |
| 270 | `s-nerw-przeponowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 12 | do zrobienia | – | Nerw przeponowy – od szyi do przepony |
| 271 | `s-nerw-pachowy` | obwodowy | Drzewko nerwu | drzewko | 1 | mała | 7 | do zrobienia | – | Nerw pachowy |
| 272 | `s-nerwy-reki` | obwodowy | do ustalenia | mapa nerwów | 4 | duża | 37 | do zrobienia | – | Ręka – trzy nerwy i nerwy palców |
| 273 | `s-przekroje-konczyny-gornej` | obwodowy | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | – | Ramię i przedramię w przekroju – gdzie leży nerw |
| 274 | `s-przejscia-konczyny-gornej` | obwodowy | do ustalenia | miejsca | 2 | mała | 14 | do zrobienia | – | Kończyna górna – ciasne miejsca, przez które idą nerwy |
| 275 | `s-ulozenie-reki` | obwodowy | do ustalenia | porównanie | 2 | mała | 7 | do zrobienia | – | Ręka i łopatka po uszkodzeniu nerwu |
| 276 | `s-posladek` | obwodowy | do ustalenia | miejsca | 3 | średnia | 19 | do zrobienia | – | Otwór nad- i podgruszkowy – co wychodzi na pośladek |
| 277 | `s-nerwy-stopy` | obwodowy | do ustalenia | mapa nerwów | 3 | średnia | 28 | do zrobienia | – | Stopa – nerwy podeszwy, grzbietu i palców |
| 278 | `s-nerw-sromowy` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 18 | do zrobienia | – | Nerw sromowy – krocze męskie i żeńskie |
| 279 | `s-przekroje-konczyny-dolnej` | obwodowy | Przekrój | przekrój | 2 | średnia | 15 | do zrobienia | – | Udo i podudzie w przekroju – gdzie leży nerw |
| 280 | `s-przejscia-konczyny-dolnej` | obwodowy | do ustalenia | miejsca | 3 | średnia | 24 | do zrobienia | – | Kończyna dolna – ciasne miejsca, przez które idą nerwy |
| 281 | `s-ulozenie-nogi` | obwodowy | do ustalenia | porównanie | 2 | mała | 7 | do zrobienia | – | Kończyna dolna po uszkodzeniu nerwu |
| 282 | `s-dwanascie-nerwow` | obwodowy | do ustalenia | tablica | 3 | mała | 34 | do zrobienia | – | Dwanaście nerwów w jednej tablicy – skąd, którędy, dokąd |
| 283 | `s-szczelina-oczodolowa` | obwodowy | Przekrój | miejsca | 3 | średnia | 24 | do zrobienia | – | Szczyt oczodołu – kto przez pierścień, kto obok |
| 284 | `s-otwor-szyjny` | obwodowy | do ustalenia | miejsca | 3 | średnia | 19 | do zrobienia | – | Otwór szyjny – IX z przodu, X i XI z tyłu |
| 285 | `s-nerw-twarzowy-uszkodzenia` | obwodowy | Droga | droga | 2 | średnia | 22 | do zrobienia | – | Nerw twarzowy – gdzie uszkodzony, co przestaje działać |
| 286 | `s-nerw-przedsionkowo-slimakowy` | obwodowy | Drzewko nerwu | drzewko | 2 | średnia | 19 | do zrobienia | – | Nerw przedsionkowo-ślimakowy (VIII) |
| 287 | `s-nerwy-krtani` | obwodowy | Drzewko nerwu | drzewko | 1 | średnia | 18 | do zrobienia | – | Nerwy krtani – górny, wsteczny prawy i lewy |
| 288 | `s-jezyk` | obwodowy | do ustalenia | narząd | 3 | średnia | 19 | do zrobienia | – | Język – czucie, smak i ruch |
| 289 | `s-nos` | obwodowy | do ustalenia | narząd | 3 | średnia | 27 | do zrobienia | – | Jama nosowa – ściana boczna i przegroda |
| 290 | `s-zeby-dziasla-podniebienie` | obwodowy | do ustalenia | narząd | 4 | średnia | 31 | do zrobienia | – | Zęby, dziąsła i podniebienie |
| 291 | `s-gardlo-i-podniebienie` | obwodowy | do ustalenia | narząd | 3 | średnia | 20 | do zrobienia | – | Gardło i podniebienie miękkie – splot gardłowy |
| 292 | `s-miesnie-glowy-i-szyi` | obwodowy | do ustalenia | mapa mięśni | 4 | duża | 27 | do zrobienia | – | Mięśnie głowy i szyi w kolorach nerwów |
| 293 | `s-dermatomy` | obwodowy | Mapa skóry | mapa skóry | 3 | duża | 10 | do zrobienia | – | Dermatomy – skóra podzielona na segmenty |
| 294 | `s-sploty-na-aorcie` | obwodowy | do ustalenia | układ | 3 | średnia | 24 | do zrobienia | – | Od splotu trzewnego do miednicy |
| 295 | `s-czesc-przywspolczulna` | obwodowy | do ustalenia | układ | 3 | średnia | 25 | do zrobienia | – | Część przywspółczulna – cztery nerwy głowy i kość krzyżowa |
| 296 | `s-czesc-srodscienna` | obwodowy | Przekrój | przekrój | 2 | mała | 9 | do zrobienia | – | Część śródścienna – sploty w ścianie jelita |
| 297 | `s-narzady-dwa-uklady` | obwodowy | do ustalenia | tablica | 2 | mała | 22 | do zrobienia | – | Narząd po narządzie – co robi każda z dwóch części |
| 298 | `s-pecherz-moczowy` | obwodowy | Droga | droga | 1 | średnia | 17 | do zrobienia | – | Pęcherz moczowy – zatrzymanie i opróżnienie |
| 299 | `s-pola-heada` | obwodowy | Mapa skóry | mapa skóry | 2 | mała | 6 | do zrobienia | – | Pola Heada – gdzie na skórze odzywa się narząd |
| 300 | `s-pien-z-boku` | pien | do ustalenia | widok | 3 | średnia | 28 | do zrobienia | – | Pień z boku – od odnogi mózgu do bruzdy za oliwką |
| 301 | `s-dol-co-pod-spodem` | pien | do ustalenia | mapa jąder | 3 | średnia | 26 | do zrobienia | – | Co leży pod dnem komory – pole po polu |
| 302 | `s-przekroj-skrzyzowanie-piramid` | pien | Przekrój | przekrój | 2 | średnia | 23 | do zrobienia | – | Przekrój 1 – skrzyżowanie piramid |
| 303 | `s-przekroj-skrzyzowanie-wsteg` | pien | Przekrój | przekrój | 2 | średnia | 27 | do zrobienia | – | Przekrój 2 – skrzyżowanie wstęg |
| 304 | `s-przekroj-mostu-srodkowy` | pien | Przekrój | przekrój | 2 | średnia | 26 | do zrobienia | – | Przekrój 5 – most na wysokości nerwu trójdzielnego |
| 305 | `s-przekroj-wzgorki-dolne` | pien | Przekrój | przekrój | 2 | średnia | 28 | do zrobienia | – | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| 306 | `s-slupy-jader` | pien | do ustalenia | schemat budowy | 3 | średnia | 27 | do zrobienia | – | Zasada układu jąder – słupy ruchowe, pas przywspółczulny i pas czuciowy |
| 307 | `s-jadra-tablica` | pien | do ustalenia | tablica | 3 | mała | 35 | do zrobienia | – | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra |
| 308 | `s-jadra-nerwu-okoruchowego` | pien | do ustalenia | mapa jąder | 2 | średnia | 17 | do zrobienia | – | Jądra nerwu okoruchowego – która grupa komórek dla którego mięśnia |
| 309 | `s-jadro-nerwu-bloczkowego` | pien | Droga | droga | 1 | mała | 13 | do zrobienia | – | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| 310 | `s-jadra-nerwu-przedsionkowo-slimakowego` | pien | do ustalenia | mapa jąder | 3 | średnia | 24 | do zrobienia | – | Jądra nerwu VIII – ślimakowe i przedsionkowe |
| 311 | `s-jadro-nerwu-podjezykowego` | pien | do ustalenia | mapa jąder | 2 | średnia | 17 | do zrobienia | – | Jądro nerwu podjęzykowego i jego sąsiedzi |
| 312 | `s-skrzyzowania-pnia` | pien | do ustalenia | układ | 3 | średnia | 24 | do zrobienia | – | Co krzyżuje się w pniu i na jakiej wysokości |
| 313 | `s-odnoga-mozgu` | pien | Przekrój | przekrój | 2 | średnia | 16 | do zrobienia | – | Odnoga mózgu – kolejność dróg |
| 314 | `s-oliwka` | pien | do ustalenia | schemat budowy | 3 | średnia | 21 | do zrobienia | – | Oliwka – pofałdowany woreczek i jego połączenia |
| 315 | `s-jadra-mostu` | pien | Droga | droga | 2 | średnia | 24 | do zrobienia | – | Z kory do móżdżku – przesiadka w moście |
| 316 | `s-jadro-czerwienne` | pien | Schemat połączeń | połączenia | 3 | średnia | 22 | do zrobienia | – | Jądro czerwienne – skąd dostaje i dokąd wysyła |
| 317 | `s-wzgorki` | pien | do ustalenia | porównanie | 3 | średnia | 27 | do zrobienia | – | Wzgórki górne dla wzroku, dolne dla słuchu |
| 318 | `s-srodmozgowie-dwa-poziomy` | pien | do ustalenia | porównanie | 2 | mała | 20 | do zrobienia | – | Śródmózgowie na dwóch wysokościach – co się zmienia |
| 319 | `s-odruch-zrenicy` | pien | Droga | droga | 1 | mała | 14 | do zrobienia | – | Odruch źrenicy na światło – dlaczego zwężają się obie |
| 320 | `s-twor-siatkowaty-polaczenia` | pien | Schemat połączeń | połączenia | 3 | średnia | 23 | do zrobienia | – | Twór siatkowaty – skąd dostaje i dokąd wysyła |
| 321 | `s-uklad-siatkowaty-pobudzajacy` | pien | Droga | droga | 1 | mała | 14 | do zrobienia | – | Układ siatkowaty pobudzający – jak budzi się kora |
| 322 | `s-osrodki-tworu-siatkowatego` | pien | do ustalenia | miejsca | 2 | średnia | 16 | do zrobienia | – | Ośrodki w tworze siatkowatym – krążenie, oddech, sen, napięcie mięśni |
| 323 | `s-trzy-przekazniki` | pien | do ustalenia | mapa jąder | 2 | średnia | 17 | do zrobienia | – | Serotonina, noradrenalina, dopamina – gdzie są komórki i dokąd wysyłają |
| 324 | `s-powierzchnie-i-brzegi` | kresomozgowie | do ustalenia | widok | 2 | mała | 13 | do zrobienia | – | Półkula z trzech stron – powierzchnie, brzegi i bieguny |
| 325 | `s-plat-ciemieniowy` | kresomozgowie | do ustalenia | widok | 2 | mała | 22 | do zrobienia | – | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| 326 | `s-plat-skroniowy` | kresomozgowie | do ustalenia | widok | 2 | mała | 19 | do zrobienia | – | Płat skroniowy – z boku, od góry i od spodu |
| 327 | `s-plat-potyliczny` | kresomozgowie | do ustalenia | widok | 2 | mała | 17 | do zrobienia | – | Płat potyliczny – klinek, zakręt językowaty i trzy zakręty z boku |
| 328 | `s-przekroj-posrodkowy` | kresomozgowie | Przekrój | przekrój | 4 | duża | 44 | do zrobienia | – | Mózgowie przecięte pośrodku |
| 329 | `s-kora-wzrokowa` | kresomozgowie | do ustalenia | mapa | 2 | mała | 17 | do zrobienia | – | Kora wzrokowa dokoła bruzdy ostrogowej |
| 330 | `s-kora-sluchowa` | kresomozgowie | do ustalenia | mapa | 2 | mała | 16 | do zrobienia | – | Kora słuchowa – zakręty ukryte w bruździe bocznej |
| 331 | `s-kora-smakowa` | kresomozgowie | do ustalenia | mapa | 2 | mała | 12 | do zrobienia | – | Kora smakowa – w wieczku, pod polem czucia twarzy |
| 332 | `s-warstwy-kory` | kresomozgowie | do ustalenia | warstwy | 3 | średnia | 24 | do zrobienia | – | Sześć warstw kory – co która odbiera i wysyła |
| 333 | `s-podzialy-kory` | kresomozgowie | do ustalenia | porównanie | 2 | mała | 13 | do zrobienia | – | Pięć sposobów podziału kory na pola |
| 334 | `s-mapa-pol` | kresomozgowie | do ustalenia | mapa | 4 | duża | 27 | do zrobienia | – | Mapa pól kory – numery i dziewięć okolic |
| 335 | `s-droga-wechowa` | kresomozgowie | Droga | droga | 2 | średnia | 24 | do zrobienia | – | Droga węchowa – dwa neurony od nosa do kory |
| 336 | `s-krag-limbiczny` | kresomozgowie | Droga | droga | 1 | mała | 17 | do zrobienia | – | Krąg limbiczny – z hipokampa z powrotem do hipokampa |
| 337 | `s-przegroda` | kresomozgowie | do ustalenia | widok | 4 | średnia | 29 | do zrobienia | – | Przegroda – dwie blaszki między rogami przednimi |
| 338 | `s-polaczenia-hipokampa` | kresomozgowie | Schemat połączeń | połączenia | 2 | mała | 19 | do zrobienia | – | Połączenia hipokampa – cztery drogi |
| 339 | `s-cialo-migdalowate` | kresomozgowie | Przekrój | przekrój | 2 | mała | 21 | do zrobienia | – | Ciało migdałowate – dwie grupy jąder |
| 340 | `s-polaczenia-ciala-migdalowatego` | kresomozgowie | Schemat połączeń | połączenia | 2 | mała | 19 | do zrobienia | – | Połączenia ciała migdałowatego |
| 341 | `s-dno-komory-bocznej` | kresomozgowie | do ustalenia | widok | 4 | duża | 33 | do zrobienia | – | Komory boczne od góry – po zdjęciu ciała modzelowatego |
| 342 | `s-splot-naczyniowkowy` | kresomozgowie | do ustalenia | widok | 3 | średnia | 26 | do zrobienia | – | Splot naczyniówkowy komory bocznej – którędy wchodzi |
| 343 | `s-przekroj-czolowy-skrzyzowanie` | kresomozgowie | Przekrój | przekrój | 4 | duża | 34 | do zrobienia | – | Przekrój czołowy przez skrzyżowanie wzrokowe i spoidło przednie |
| 344 | `s-przekroj-czolowy-rogi-przednie` | kresomozgowie | Przekrój | przekrój | 3 | średnia | 23 | do zrobienia | – | Przekrój czołowy przez rogi przednie |
| 345 | `s-unaczynienie-jader-i-torebki` | kresomozgowie | Przekrój | przekrój | 2 | mała | 19 | do zrobienia | – | Kto zaopatruje jądra podstawne i torebkę wewnętrzną |
| 346 | `s-spoidla` | kresomozgowie | do ustalenia | widok | 3 | średnia | 23 | do zrobienia | – | Trzy spoidła – co łączy prawą półkulę z lewą |
| 347 | `s-konary-wzgorza` | kresomozgowie | do ustalenia | widok | 4 | średnia | 30 | do zrobienia | – | Cztery konary wzgórza – z torebki do płatów |
| 348 | `s-promienistosci` | kresomozgowie | Droga | droga | 2 | średnia | 25 | do zrobienia | – | Promienistość wzrokowa i słuchowa – od ciał kolankowatych do kory |
| 349 | `s-kolankowate-warstwy` | miedzymozgowie | do ustalenia | warstwy | 2 | mała | 9 | do zrobienia | – | Sześć warstw ciała kolankowatego bocznego – które oko do której |
| 350 | `s-wzgorze-powierzchnie` | miedzymozgowie | do ustalenia | widok | 2 | mała | 21 | do zrobienia | – | Wzgórze – dwa bieguny i cztery powierzchnie |
| 351 | `s-wzgorze-trzy-przekroje` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 24 | do zrobienia | – | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |
| 352 | `s-wzgorze-czucie` | miedzymozgowie | Droga | droga | 1 | średnia | 15 | do zrobienia | – | Czucie całego ciała we wzgórzu – twarz przyśrodkowo, noga bocznie |
| 353 | `s-wzgorze-ruch` | miedzymozgowie | Droga | droga | 1 | średnia | 18 | do zrobienia | – | Ruch przez wzgórze – z gałki bladej i z móżdżku |
| 354 | `s-komora-trzecia-polaczenia` | miedzymozgowie | do ustalenia | układ | 2 | mała | 13 | do zrobienia | – | Skąd płyn wpływa do komory trzeciej i dokąd wypływa |
| 355 | `s-komora-trzecia-strop` | miedzymozgowie | Przekrój | przekrój | 3 | średnia | 25 | do zrobienia | – | Strop komory trzeciej – tkanka naczyniówkowa i splot |
| 356 | `s-szyszynka` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 16 | do zrobienia | – | Szyszynka z bliska – na czym wisi |
| 357 | `s-przysadka-budowa` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 15 | do zrobienia | – | Przysadka – dwa płaty z dwóch zawiązków |
| 358 | `s-przysadka-hormony` | miedzymozgowie | do ustalenia | tablica | 2 | mała | 9 | do zrobienia | – | Hormony przysadki – który płat, co pobudza, co go hamuje |
| 359 | `s-przysadka-sasiedztwo` | miedzymozgowie | Przekrój | przekrój | 2 | średnia | 17 | do zrobienia | – | Przysadka w siodle tureckim – kto leży dookoła |
| 360 | `s-niskowzgorzowe-polaczenia` | miedzymozgowie | Schemat połączeń | połączenia | 2 | mała | 16 | do zrobienia | – | Jądro niskowzgórzowe – z kim jest połączone |
| 361 | `s-pola-forela` | miedzymozgowie | Droga | droga | 1 | mała | 15 | do zrobienia | – | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| 362 | `s-przekroj-czolowy-guz` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 29 | do zrobienia | – | Przekrój czołowy przez guz popielaty – jądra podwzgórza dookoła komory |
| 363 | `s-miedzymozgowie-przekroj-posrodkowy` | miedzymozgowie | Przekrój | przekrój | 4 | duża | 37 | do zrobienia | `s-przekroj-posrodkowy` | Międzymózgowie w przekroju pośrodkowym – wszystko z bliska |
| 364 | `s-tetnice-miedzymozgowia` | miedzymozgowie | do ustalenia | widok | 4 | średnia | 35 | do zrobienia | – | Tętnice międzymózgowia – która część z której gałęzi |
| 365 | `s-somatotopia-rdzenia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | – | Kto leży na brzegu – kolejność części ciała w drogach rdzenia |
| 366 | `s-droga-wzrokowa-odwzorowanie` | drogi-opony | Droga | Droga | 1 | średnia | 13 | do zrobienia | – | Cztery ćwiartki siatkówki – gdzie są w nerwie, paśmie, ciele kolankowatym i korze |
| 367 | `s-wzrokowe-drogi-odruchowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | – | Odgałęzienia drogi wzrokowej – cztery drogi, które nie idą do kory |
| 368 | `s-droga-przedsionkowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | – | Droga przedsionkowa – od błędnika w pięć stron |
| 369 | `s-drogi-zmyslow-porownanie` | drogi-opony | Tablica porównawcza | Tablica porównawcza | 2 | mała | 18 | do zrobienia | – | Wzrok i słuch – ten sam plan, inne przystanki |
| 370 | `s-wspolna-droga-koncowa` | drogi-opony | Schemat połączeń | Schemat połączeń | 2 | mała | 18 | do zrobienia | – | Wspólna droga końcowa – wszystkie rozkazy przez jedną komórkę |
| 371 | `s-droga-czerwienno-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | – | Droga czerwienno-rdzeniowa |
| 372 | `s-drogi-siatkowo-rdzeniowe` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | – | Drogi siatkowo-rdzeniowe – jedna pobudza, druga hamuje |
| 373 | `s-droga-przedsionkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | – | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| 374 | `s-tetnice-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | – | Wnętrze rdzenia – gałęzie środkowe i obwodowe |
| 375 | `s-zyly-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 13 | do zrobienia | – | Żyły rdzenia – z istoty szarej do splotów w kanale |
| 376 | `s-tetnice-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 17 | do zrobienia | – | Trzy tętnice móżdżku |
| 377 | `s-zyly-powierzchowne` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 14 | do zrobienia | – | Żyły powierzchowne mózgu – górne, dolne i dwie zespalające |
| 378 | `s-zyla-podstawna` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 13 | do zrobienia | – | Żyła podstawna i koło żylne mózgu |
| 379 | `s-odplyw-zylny` | drogi-opony | Obieg | Obieg | 2 | średnia | 17 | do zrobienia | – | Od kory do żyły szyjnej – którędy wraca krew |
| 380 | `s-zatoki-w-oponie` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | – | Zatoki na swoich miejscach – w sierpie, namiocie i na podstawie czaszki |
| 381 | `s-splyw-zatok` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 8 | do zrobienia | – | Spływ zatok – co wpada, co wypada |
| 382 | `s-naczynia-opony-twardej` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | średnia | 12 | do zrobienia | – | Tętnice opony twardej – trzy wejścia do czaszki |
| 383 | `s-ziarnistosci` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | – | Ziarnistość pajęczynówki z bliska – cztery warstwy |
| 384 | `s-worek-oponowy` | drogi-opony | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | – | Dolny koniec – gdzie kończy się rdzeń, gdzie worek |
| 385 | `s-wiezadlo-zabkowane` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | – | Więzadło ząbkowane – jak wisi rdzeń |
| 386 | `s-naklucia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | – | Dwa nakłucia – lędźwiowe i podpotyliczne, warstwa po warstwie |
| 387 | `s-przestrzenie-okolonaczyniowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 7 | do zrobienia | – | Naczynie wchodzi do mózgu – płaszcz z płynu dokoła tętniczki |
| 388 | `s-sploty-naczyniowkowe` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | – | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| 389 | `s-jadra-rogu-przedniego` | rdzen | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | – | Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi |
| 390 | `s-rog-tylny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | – | Róg tylny z bliska – warstwa po warstwie |
| 391 | `s-komorki-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 15 | do zrobienia | – | Trzy rodzaje komórek rdzenia – dokąd idzie ich akson |
| 392 | `s-trzy-sznury` | rdzen | Tablica porównawcza | Tablica porównawcza | 3 | mała | 30 | do zrobienia | – | Trzy sznury – co biegnie w górę, co w dół, co zostaje w rdzeniu |
| 393 | `s-uklad-wlasny-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | – | Układ własny – jak jeden korzeń porusza kilka segmentów |
| 394 | `s-osrodki-autonomiczne-rdzenia` | rdzen | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 20 | do zrobienia | – | Ośrodki autonomiczne – który segment dla którego narządu |
| 395 | `s-podzial-ukladu-nerwowego` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 19 | do zrobienia | – | Podział układu nerwowego – ośrodkowy, obwodowy, autonomiczny |
| 396 | `s-od-jadra-do-drogi` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 12 | do zrobienia | – | Jądro, pole, blaszka, pęczek, droga – co jest czym |
| 397 | `s-mozdzek-polozenie` | mozdzek | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | – | Móżdżek w tylnym dole czaszki – co go otacza |
| 398 | `s-mozdzek-od-przodu` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | średnia | 28 | do zrobienia | – | Móżdżek od przodu, odcięty od pnia – przecięte konary i zasłony |
| 399 | `s-platy-mozdzku` | mozdzek | Tablica powierzchni | Tablica powierzchni | 3 | mała | 31 | do zrobienia | `s-placiki-pary` | Cztery płaty móżdżku – trzy trzonu i jeden osobny |
| 400 | `s-trzy-pasy-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 25 | do zrobienia | – | Trzy pasy kory – każdy ma swoje jądro i swój cel |
| 401 | `s-kora-mozdzku-warstwy` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | – | Kora móżdżku – trzy warstwy i ich komórki |
| 402 | `s-kora-mozdzku-obwod` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | – | Jak działa kora móżdżku – dwa wejścia, jedno wyjście |
| 403 | `s-drogi-domozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 44 | do zrobienia | – | Co wchodzi do móżdżku – siedem dróg starych, dwie nowe |
| 404 | `s-drogi-odmozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 29 | do zrobienia | – | Co wychodzi z móżdżku – konarem dolnym i górnym |
| 405 | `s-splot-komory-czwartej` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | – | Splot naczyniówkowy komory czwartej – litera T |
| 406 | `s-twardowka` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 20 | do zrobienia | – | Twardówka z zewnątrz – gdzie jest gruba, a gdzie ma otwory |
| 407 | `s-galka-osie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | – | Bieguny, równik i osie gałki |
| 408 | `s-cialo-szkliste` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | – | Ciało szkliste – do czego się przyczepia |
| 409 | `s-kat-teczowkowo-rogowkowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `s-akomodacja`, `s-przedni-odcinek` | Kąt tęczówkowo-rogówkowy z bliska |
| 410 | `s-czopki-i-preciki` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | – | Czopki i pręciki – czym się różnią i gdzie są |
| 411 | `s-plamka-w-przekroju` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `s-siatkowka-warstwy` | Dołek środkowy w przekroju – dlaczego widzi najostrzej |
| 412 | `s-tarcza-nerwu` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | – | Początek nerwu wzrokowego – tarcza, blaszka sitowa, pochewki |
| 413 | `s-przyczepy-miesni` | oko | Tablica powierzchni | Tablica powierzchni | 2 | mała | 18 | do zrobienia | – | Linie przyczepów na gałce |
| 414 | `s-oczodol-powiezie` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | – | Osłony oczodołu – okostna, przegroda, pochewka gałki i tłuszcz |
| 415 | `s-brzeg-powieki` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 22 | do zrobienia | – | Brzeg powieki z bliska |
| 416 | `s-otwieranie-oka` | oko | Tablica porównawcza | Tablica porównawcza | 2 | mała | 20 | do zrobienia | – | Kto podnosi powiekę, a kto ją zamyka |
| 417 | `s-naczynia-powiek` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 20 | do zrobienia | – | Tętnice powiek i spojówki – dwa łuki i dwie grupy gałązek |
| 418 | `s-gruczol-lzowy-polozenie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | – | Gruczoł łzowy – gdzie leży i co go dzieli |
| 419 | `s-woreczek-lzowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | – | Kanaliki, woreczek i przewód nosowo-łzowy |
| 420 | `s-tetnica-oczna` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 26 | do zrobienia | – | Tętnica oczna i jej gałęzie |

### Fala 3 (42)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|
| 421 | `o-nos-i-podniebienie` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | Jama nosowa i podniebienie |
| 422 | `s-przekroj-nerwu` | obwodowy | Przekrój | przekrój | 2 | mała | 4 | do zrobienia | – | Nerw w przekroju – osłonki i pęczki |
| 423 | `s-porownanie-konczyn` | obwodowy | do ustalenia | porównanie | 2 | mała | 23 | do zrobienia | – | Kończyna górna i dolna obok siebie |
| 424 | `s-nerwy-stawow` | obwodowy | do ustalenia | porównanie | 3 | średnia | 27 | do zrobienia | – | Nerwy czterech dużych stawów |
| 425 | `s-nerwy-wechowe` | obwodowy | do ustalenia | schemat nerwu | 2 | mała | 6 | do zrobienia | – | Nerwy węchowe (I) |
| 426 | `s-ucho` | obwodowy | do ustalenia | narząd | 3 | średnia | 23 | do zrobienia | – | Ucho – małżowina, przewód słuchowy, jama bębenkowa |
| 427 | `s-opona-twarda` | obwodowy | do ustalenia | narząd | 2 | mała | 13 | do zrobienia | – | Opona twarda – skąd ma czucie |
| 428 | `s-przepona-oplucna-otrzewna` | obwodowy | do ustalenia | narząd | 2 | średnia | 15 | do zrobienia | – | Przepona, opłucna, osierdzie i otrzewna |
| 429 | `s-skora-calego-ciala` | obwodowy | Mapa skóry | mapa skóry | 4 | duża | 43 | do zrobienia | – | Skóra całego ciała – nerwy z przodu i z tyłu |
| 430 | `s-sploty-klatki` | obwodowy | Splot | splot | 2 | średnia | 21 | do zrobienia | – | Splot płucny, przełykowy i aortowy |
| 431 | `s-przekroj-mostu-gorny` | pien | Przekrój | przekrój | 2 | średnia | 20 | do zrobienia | – | Przekrój 6 – górny brzeg mostu |
| 432 | `s-z-rdzenia-do-rdzenia-przedluzonego` | pien | do ustalenia | porównanie | 3 | średnia | 23 | do zrobienia | – | Od rdzenia kręgowego do rdzenia przedłużonego – jak istota szara rozpada się na jądra |
| 433 | `s-wodociag` | pien | Przekrój | przekrój | 2 | mała | 14 | do zrobienia | – | Wodociąg mózgu – co łączy i co leży dokoła |
| 434 | `s-pien-a-uklad-limbiczny` | pien | Schemat połączeń | połączenia | 2 | średnia | 18 | do zrobienia | – | Śródmózgowie i układ limbiczny – co je łączy |
| 435 | `s-strefy-tetnic-pnia` | pien | Przekrój | przekrój | 4 | średnia | 43 | do zrobienia | – | Który kawałek przekroju zaopatruje która tętnica |
| 436 | `s-zespoly-uszkodzen-pnia` | pien | Przekrój | przekrój | 4 | duża | 31 | do zrobienia | – | Uszkodzenia pnia – nerw po tej samej stronie, kończyny po przeciwnej |
| 437 | `s-zakret-i-bruzda` | kresomozgowie | Przekrój | przekrój | 2 | mała | 9 | do zrobienia | – | Zakręt i bruzda w przekroju – kora ukryta w głębi |
| 438 | `s-prazki-kory` | kresomozgowie | do ustalenia | warstwy | 2 | mała | 19 | do zrobienia | – | Prążki i promienie – włókna w korze |
| 439 | `s-kora-nowa-stara-dawna` | kresomozgowie | do ustalenia | mapa | 2 | mała | 23 | do zrobienia | – | Kora nowa, stara i dawna – gdzie która leży |
| 440 | `s-opuszka-wechowa` | kresomozgowie | do ustalenia | warstwy | 2 | mała | 16 | do zrobienia | – | Opuszka węchowa – pięć warstw i kłębuszek |
| 441 | `s-zakrety-pod-platem` | kresomozgowie | do ustalenia | widok | 2 | mała | 16 | do zrobienia | – | Pod płatem ciała modzelowatego – gdzie kończy się pas dośrodkowy |
| 442 | `s-hak` | kresomozgowie | do ustalenia | widok | 2 | mała | 17 | do zrobienia | – | Hak zakrętu hipokampa z bliska |
| 443 | `s-srodek-polowalny` | kresomozgowie | Przekrój | przekrój | 2 | mała | 11 | do zrobienia | – | Środek półowalny – cięcie nad ciałem modzelowatym |
| 444 | `s-wzgorze-srodek` | miedzymozgowie | Przekrój | przekrój | 2 | mała | 17 | do zrobienia | – | Małe jądra: przy komorze, w blaszce i na obrzeżu |
| 445 | `s-wzgorze-uszkodzenie` | miedzymozgowie | do ustalenia | porównanie | 2 | mała | 9 | do zrobienia | – | Uszkodzone wzgórze – które jądro, jaki objaw |
| 446 | `s-narzady-podwysciolkowe` | miedzymozgowie | do ustalenia | miejsca | 2 | mała | 9 | do zrobienia | – | Małe narządy pod wyściółką komór |
| 447 | `s-drogi-rdzeniowe-krotsze` | drogi-opony | Droga | Droga | 1 | mała | 15 | do zrobienia | – | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| 448 | `s-droga-pokrywowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 9 | do zrobienia | – | Droga pokrywowo-rdzeniowa |
| 449 | `s-droga-oliwkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | – | Droga oliwkowo-rdzeniowa i jej sąsiadka w drugą stronę |
| 450 | `s-drogi-autonomiczne` | drogi-opony | Droga | Droga | 1 | mała | 12 | do zrobienia | – | Rozkazy dla narządów wewnętrznych – z pnia i podwzgórza do rdzenia |
| 451 | `s-zyly-mozdzku` | drogi-opony | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | – | Żyły móżdżku – trzy grupy i ich zatoki |
| 452 | `s-poziom-uszkodzenia` | rdzen | Tablica porównawcza | Tablica porównawcza | 2 | mała | 14 | do zrobienia | – | Im wyżej, tym więcej – przecięcie rdzenia na czterech wysokościach |
| 453 | `s-kanal-srodkowy` | rdzen | Przekrój | Przekrój | 2 | mała | 13 | do zrobienia | – | Kanał środkowy – od komory czwartej do nici końcowej |
| 454 | `s-drogi-na-poziomach` | rdzen | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `s-rdzen-na-czterech-poziomach` | Te same drogi na czterech poziomach – co ubywa ku dołowi |
| 455 | `s-wlokna-zstepujace-sznura-tylnego` | rdzen | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | – | Przecinek, pasek, owal, trójkąt – włókna zstępujące sznura tylnego |
| 456 | `s-petla-gamma` | rdzen | Droga | Droga | 1 | mała | 13 | do zrobienia | – | Mięsień i dwie komórki ruchowe – alfa kurczy, gamma napina czujnik |
| 457 | `s-mozdzek-pola-czucia` | mozdzek | Tablica powierzchni | Tablica powierzchni | 2 | mała | 12 | do zrobienia | – | Dwie mapy ciała na korze móżdżku |
| 458 | `s-jadro-zebate` | mozdzek | Przekrój | Przekrój | 2 | mała | 12 | do zrobienia | – | Jądro zębate z bliska – woreczek z wnęką |
| 459 | `s-konar-srodkowy-peczki` | mozdzek | Schemat połączeń | Schemat połączeń | 2 | mała | 12 | do zrobienia | – | Trzy pęczki konaru środkowego |
| 460 | `s-drogi-wlasne-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | – | Drogi własne – włókna, które nie wychodzą z móżdżku |
| 461 | `s-plamka-slepa` | oko | Droga | Droga | 1 | mała | 8 | do zrobienia | – | Plamka ślepa – czego nie widzi jedno oko |
| 462 | `s-zyly-oczne` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 15 | do zrobienia | – | Dokąd odpływa krew z oka |
