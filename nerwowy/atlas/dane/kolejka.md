# Kolejka budowy scen atlasu

Plik generowany: `python3 narzedzia/kolejka.py` (z katalogu atlasu). Nie poprawiać ręcznie. Pełne dane: `kolejka.json`; niezgodności do rewizji: `kolejka_uwagi.md`.

**514 pozycji: 60 okolic 3D, 123 widoków tych okolic i 331 schematów.** Gotowe jako wzór: 3; okolice w postaci podstawowej: 21; do zrobienia od początku: 39 okolic i 328 schematów.

Powierzchnie i miejsca pokazuje 3D (widoki okolic), schematy są proste i dotyczą jednej struktury albo jednej myśli.

## Rachunek

| plik | okolice 3D | widoki | schematy | razem |
|---|---|---|---|---|
| sceny_obwodowy.json | 21 | 20 | 69 | 110 |
| sceny_pien.json | 5 | 16 | 34 | 55 |
| sceny_kresomozgowie.json | 9 | 35 | 31 | 75 |
| sceny_miedzymozgowie.json | 4 | 12 | 30 | 46 |
| sceny_drogi-opony.json | 7 | 15 | 48 | 70 |
| sceny_rdzen.json | 2 | 5 | 22 | 29 |
| sceny_mozdzek.json | 3 | 9 | 14 | 26 |
| sceny_oko.json | 3 | 6 | 39 | 48 |
| sceny_ucho.json | 4 | 9 | 32 | 45 |
| sceny_smak-wech.json | 3 | 0 | 10 | 13 |
| sceny_skora.json | 1 | 1 | 17 | 19 |
| **suma wpisów w plikach** | 62 | 128 | 346 | 536 |
| powtórki (ta sama scena w kolejnym pliku) | -2 | -5 | -15 | -22 |
| **pozycje w kolejce** | 60 | 123 | 331 | 514 |

Rachunek: 536 − 22 = 514. Poza kolejką stoi 23 scen wycofanych (lista `wycofane` w plikach scen, z powodami).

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

### Widoki okolic

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 7 | 11 | 1 | 19 | 0 |
| pien | 8 | 7 | 0 | 15 | 0 |
| kresomozgowie | 19 | 12 | 3 | 34 | 0 |
| miedzymozgowie | 8 | 3 | 1 | 12 | 0 |
| drogi-opony | 7 | 6 | 1 | 14 | 0 |
| rdzen | 3 | 1 | 0 | 4 | 0 |
| mozdzek | 5 | 3 | 1 | 9 | 0 |
| oko | 4 | 2 | 0 | 6 | 0 |
| ucho | 9 | 0 | 0 | 9 | 0 |
| skora | 0 | 1 | 0 | 1 | 0 |
| **razem** | 70 | 46 | 7 | 123 | 0 |

### Schematy

| świat | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| obwodowy | 44 | 20 | 5 | 69 | 2 |
| pien | 13 | 15 | 6 | 34 | 0 |
| kresomozgowie | 16 | 11 | 4 | 31 | 0 |
| miedzymozgowie | 15 | 14 | 1 | 30 | 0 |
| drogi-opony | 23 | 17 | 4 | 44 | 1 |
| rdzen | 10 | 6 | 5 | 21 | 0 |
| mozdzek | 5 | 6 | 3 | 14 | 0 |
| oko | 18 | 13 | 2 | 33 | 0 |
| ucho | 14 | 12 | 4 | 30 | 0 |
| smak-wech | 6 | 2 | 0 | 8 | 0 |
| skora | 1 | 9 | 7 | 17 | 0 |
| **razem** | 165 | 125 | 41 | 331 | 3 |

## Rodzina × fala

| rodzina | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| Okolica 3D | 38 | 22 | 0 | 60 | 0 |
| Widok okolicy | 70 | 46 | 7 | 123 | 0 |
| Splot | 7 | 0 | 1 | 8 | 1 |
| Drzewko nerwu | 31 | 9 | 1 | 41 | 1 |
| Droga | 26 | 19 | 6 | 51 | 1 |
| Przekrój | 40 | 34 | 14 | 88 | 0 |
| Mapa skóry | 0 | 3 | 6 | 9 | 0 |
| Schemat połączeń | 20 | 17 | 3 | 40 | 0 |
| Drzewko naczyń | 5 | 6 | 2 | 13 | 0 |
| Obieg | 4 | 3 | 1 | 8 | 0 |
| Przekrój narządu | 32 | 34 | 7 | 73 | 0 |
| **razem** | 273 | 193 | 48 | 514 | 3 |

### Rodziny przypisane regułą dla form

Te formy nie nazywają rodziny same; przypisanie z tabeli `FORMA_RODZINA` w skrypcie.

| forma | rodzina | odmiana | schematów |
|---|---|---|---|
| narząd | Mapa skóry | pola unerwienia | 3 |

## Tryb

| tryb | okolice 3D | widoki | schematy |
|---|---|---|---|
| układ nerwowy | 47 | 102 | 210 |
| zmysły | 9 | 16 | 88 |
| oba | 4 | 5 | 33 |

## Trud

**`trud` 1–4** to suma punktów z cech, które da się policzyć z plików:

| cecha | schemat | okolica 3D |
|---|---|---|
| wzór / stan | rodzina z gotowym wzorem (Droga, Drzewko nerwu, Splot) 0 · „Przekrój” z płytką, która już jest w `przekroje.js` 1 · każda inna rodzina i „do ustalenia” 2 | jest w postaci podstawowej 0 · do zrobienia 1 |
| liczba struktur | do 18: 0 · 19–28: 1 · od 29: 2 | do 40: 0 · 41–55: 1 · od 56: 2 |
| praca według autora | mała 0 · średnia 1 · duża 2 | mała 0 · średnia 1 · duża 2 |
| budowanie od zera | brak potrzebnej płytki przekroju (zapisany w pliku) +1 | bryły do zbudowania + połowa częściowych: poniżej 5: 0 · od 5: 1 · od 15: 2 · od 30: 3 |
| widoki | – | liczba widoków tej okolicy: do 2: 0 · 3–6: 1 · od 7: 2 |

Suma 0–1 → **trud 1**, 2–3 → **2**, 4 → **3**, 5 i więcej → **4**. Schemat z `trud` 1 jest więc zawsze w rodzinie z gotowym wzorem albo na gotowej płytce. Widok nie ma własnego `trud` – liczy się w swojej okolicy.

### Rozkład

| trud | okolice 3D | schematy | razem | fala 1 | fala 2 | fala 3 |
|---|---|---|---|---|---|---|
| 1 | 8 | 43 | 51 | 23 | 21 | 7 |
| 2 | 15 | 174 | 189 | 79 | 80 | 30 |
| 3 | 4 | 79 | 83 | 57 | 24 | 2 |
| 4 | 33 | 35 | 68 | 44 | 22 | 2 |

| trud | fala 1 | fala 2 | fala 3 | razem | w tym gotowe |
|---|---|---|---|---|---|
| 1 | 23 | 21 | 7 | 51 | 1 |
| 2 | 79 | 80 | 30 | 189 | 0 |
| 3 | 57 | 24 | 2 | 83 | 2 |
| 4 | 44 | 22 | 2 | 68 | 0 |
| **razem** | 203 | 147 | 41 | 391 | 3 |

### Po 10 przykładów z każdej klasy

Wybrane równo z całej klasy (po identyfikatorze), bez gotowych wzorów. „pkt” = punkty w kolejności z tabeli wzoru.

#### trud 1 (51 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jezyk` | Okolica 3D | mała | 13 | 1 / 1 | 1+0+0+0+0 | Język – gdzie jest smak |
| `o-stopa` | Okolica 3D | mała | 28 | 2 / 2 | 0+0+0+0+0 | Stopa |
| `s-droga-przedsionkowo-rdzeniowa` | Droga | mała | 11 | – | 0+0+0+0 | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| `s-drogi-rdzeniowe-krotsze` | Droga | mała | 15 | – | 0+0+0+0 | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| `s-jadro-nerwu-bloczkowego` | Droga | mała | 13 | – | 0+0+0+0 | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| `s-nerw-pachowy` | Drzewko nerwu | mała | 7 | – | 0+0+0+0 | Nerw pachowy |
| `s-nerw-wzrokowy` | Drzewko nerwu | mała | 16 | – | 0+0+0+0 | Nerw wzrokowy (II) – od gałki do pasma |
| `s-pecherz-moczowy` | Droga | średnia | 17 | – | 0+0+1+0 | Pęcherz moczowy – zatrzymanie i opróżnienie |
| `s-pola-forela` | Droga | mała | 15 | – | 0+0+0+0 | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| `s-wzgorze-ruch` | Droga | średnia | 18 | – | 0+0+1+0 | Ruch przez wzgórze – z gałki bladej i z móżdżku |

#### trud 2 (189 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-trabka-sluchowa` | Okolica 3D | średnia | 26 | 6 / 0 | 1+0+1+1+0 | Trąbka słuchowa i mięśnie, które ją otwierają |
| `s-cykl-wlosa` | Przekrój narządu | mała | 6 | – | 2+0+0+0 | Cykl włosa – wzrost, zanik, spoczynek |
| `s-galezie-srodkowe-i-korowe` | Przekrój | mała | 18 | – | 2+0+0+0 | Dwa rodzaje gałęzi – w głąb do jąder i na powierzchnię do kory |
| `s-kanal-srodkowy` | Przekrój | mała | 13 | – | 2+0+0+0 | Kanał środkowy – od komory czwartej do nici końcowej |
| `s-nerw-kulszowy` | Drzewko nerwu | średnia | 19 | – | 0+1+1+0 | Nerw kulszowy – dwa nerwy w jednym |
| `s-otwieranie-oka` | Przekrój narządu | mała | 20 | – | 2+1+0+0 | Kto podnosi powiekę, a kto ją zamyka |
| `s-przekroj-wzgorki-dolne` | Przekrój | średnia | 28 | – | 1+1+1+0 | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| `s-skrzyzowania-pnia` | Droga | średnia | 24 | – | 0+1+1+0 | Co krzyżuje się w pniu i na jakiej wysokości |
| `s-tetnice-rdzenia-przekroj` | Przekrój | mała | 10 | – | 2+0+0+0 | Wnętrze rdzenia – gałęzie środkowe i obwodowe |
| `s-wzgorze-srodek` | Przekrój | mała | 17 | – | 2+0+0+0 | Małe jądra: przy komorze, w blaszce i na obrzeżu |

#### trud 3 (83 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `s-akomodacja` | Przekrój narządu | średnia | 23 | – | 2+1+1+0 | Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt |
| `s-droga-lez` | Obieg | średnia | 25 | – | 2+1+1+0 | Droga łez – z gruczołu do nosa |
| `s-komora-trzecia-sciany` | Przekrój | średnia | 27 | – | 2+1+1+0 | Komora trzecia – sześć ścian |
| `s-nerw-rdzeniowy` | Przekrój | średnia | 19 | – | 2+1+1+0 | Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie |
| `s-okolica-wechowa` | Przekrój narządu | średnia | 23 | – | 2+1+1+0 | Okolica węchowa – od śluzu przez blaszkę sitową do opuszki |
| `s-podwzgorze-odprowadzajace` | Schemat połączeń | średnia | 24 | – | 2+1+1+0 | Dokąd wysyła podwzgórze |
| `s-rdzen-na-czterech-poziomach` | Przekrój | średnia | 19 | – | 1+1+1+1 | Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju |
| `s-sploty-naczyniowkowe` | Przekrój | średnia | 19 | – | 2+1+1+0 | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| `s-trabka-sluchowa` | Przekrój narządu | średnia | 20 | – | 2+1+1+0 | Trąbka słuchowa – od jamy bębenkowej do gardła |
| `s-wzgorki` | Schemat połączeń | średnia | 27 | – | 2+1+1+0 | Wzgórki górne dla wzroku, dolne dla słuchu |

#### trud 4 (68 pozycji)

| id | rodzina | praca | struktur | bryły do zbud. / częśc. | pkt | tytuł |
|---|---|---|---|---|---|---|
| `o-jadra-nerwow-czaszkowych` | Okolica 3D | duża | 70 | 21 / 16 | 1+2+2+2+1 | Jądra nerwów czaszkowych w przezroczystym pniu |
| `o-miednica-i-krocze` | Okolica 3D | duża | 55 | 33 / 2 | 0+1+2+3+0 | Miednica i krocze – nerw sromowy i splot podbrzuszny dolny |
| `o-podwzgorze` | Okolica 3D | średnia | 56 | 8 / 8 | 1+2+1+1+0 | Podwzgórze i przysadka – jądra i drogi |
| `o-tetnice-mozgowia` | Okolica 3D | średnia | 78 | 1 / 3 | 1+2+1+0+2 | Tętnice mózgowia – koło tętnicze i trzy tętnice mózgu |
| `o-wzgorze` | Okolica 3D | średnia | 58 | 12 / 9 | 1+2+1+2+1 | Jądra wzgórza i niskowzgórze |
| `s-konary-mozdzku` | Schemat połączeń | średnia | 31 | – | 2+2+1+0 | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| `s-oko-i-powieki` | Przekrój narządu | średnia | 43 | – | 2+2+1+0 | Oko i powieki – wszystkie nerwy naraz |
| `s-przekroj-oliwki` | Przekrój | duża | 40 | – | 1+2+2+0 | Przekrój 3 – rdzeń przedłużony przez oliwki |
| `s-skora-warstwy` | Przekrój narządu | średnia | 29 | – | 2+2+1+0 | Skóra w przekroju – naskórek, skóra właściwa, tkanka podskórna |
| `s-wzgorze-trzy-przekroje` | Przekrój | duża | 24 | – | 2+1+2+0 | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |

## Sceny wspólne dla kilku światów

205 scen należy do co najmniej dwóch światów (pliki, pole `wspolny`, `opis.schematy_w_innych_plikach`) albo do obu trybów; 22 z nich ma wpis w więcej niż jednym pliku. Każdą buduje się raz.

| id | fala | trud | świat główny | pozostałe światy | tryb | wpis w plikach |
|---|---|---|---|---|---|---|
| `s-uklad-pozapiramidowy` | 1 | 4 | kresomozgowie | pien, miedzymozgowie, drogi-opony, rdzen | układ nerwowy | 2 |
| `s-droga-wechowa` | 2 | 2 | kresomozgowie | obwodowy, drogi-opony, smak-wech | oba | 2 |
| `s-oko-autonomiczne` | 1 | 2 | obwodowy | drogi-opony, rdzen, oko | oba | 2 |
| `s-ogon-konski` | 2 | – | obwodowy | drogi-opony, rdzen | układ nerwowy | 2 |
| `s-zatoka-jamista` | 1 | 2 | obwodowy | drogi-opony, oko | układ nerwowy | 2 |
| `o-nos-i-podniebienie` | 2 | 1 | obwodowy | smak-wech | oba | 2 |
| `o-skora` | 2 | 4 | skora | smak-wech | zmysły | 2 |
| `s-drogi-rdzenia-na-przekroju` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 2 |
| `s-gruczol-lzowy` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-jadra-nerwow-czaszkowych` | 1 | – | pien | obwodowy | układ nerwowy | 2 |
| `s-jezyk` | 2 | 3 | obwodowy | smak-wech | oba | 2 |
| `s-konary-wzgorza` | 2 | – | miedzymozgowie | kresomozgowie | układ nerwowy | 2 |
| `s-nerw-przedsionkowo-slimakowy` | 2 | 2 | obwodowy | ucho | oba | 2 |
| `s-nerw-wzrokowy` | 1 | 1 | obwodowy | oko | oba | 2 |
| `s-nerwy-galki-ocznej` | 1 | 2 | obwodowy | oko | oba | 2 |
| `s-nos` | 2 | 4 | obwodowy | smak-wech | oba | 2 |
| `s-oko-i-powieki` | 1 | 4 | obwodowy | oko | oba | 2 |
| `s-strefy-tetnic-pnia` | 3 | 4 | pien | drogi-opony | układ nerwowy | 2 |
| `s-szczelina-oczodolowa` | 2 | 3 | obwodowy | oko | oba | 2 |
| `s-tetnice-pnia` | 1 | – | pien | drogi-opony | układ nerwowy | 2 |
| `s-ucho` | 2 | 4 | obwodowy | ucho | oba | 2 |
| `s-wyjscia-z-mozgowia` | 1 | – | obwodowy | pien | układ nerwowy | 2 |
| `s-komora-trzecia-polaczenia` | 2 | 2 | miedzymozgowie | pien, kresomozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-komory-uklad` | 1 | – | drogi-opony | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-krazenie-plynu` | 1 | 4 | drogi-opony | kresomozgowie, miedzymozgowie, mozdzek, ucho | układ nerwowy | 1 |
| `s-pecherzyki-mozgowia` | 1 | 3 | rdzen | pien, kresomozgowie, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `s-podstawa-mozgowia` | 1 | – | kresomozgowie | obwodowy, pien, miedzymozgowie, mozdzek | układ nerwowy | 1 |
| `o-komora-boczna` | 1 | 4 | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
| `s-ciala-kolankowate` | 1 | 3 | miedzymozgowie | drogi-opony, oko, ucho | oba | 1 |
| `s-dermatomy` | 2 | – | obwodowy | rdzen, smak-wech, skora | układ nerwowy | 1 |
| `s-droga-czucia-z-twarzy` | 1 | 1 | drogi-opony | obwodowy, pien, smak-wech | układ nerwowy | 1 |
| `s-droga-korowo-rdzeniowa` | 1 | 1 | drogi-opony | pien, kresomozgowie, rdzen | układ nerwowy | 1 |
| `s-droga-wzrokowa` | 1 | 2 | drogi-opony | obwodowy, miedzymozgowie, oko | oba | 1 |
| `s-jadra-przedsionkowe-polaczenia` | 1 | 3 | pien | drogi-opony, mozdzek, ucho | oba | 1 |
| `s-komora-boczna-czesci` | 1 | – | kresomozgowie | miedzymozgowie, drogi-opony, mozdzek | układ nerwowy | 1 |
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
| `s-kora-sluchowa` | 2 | – | kresomozgowie | drogi-opony, ucho | oba | 1 |
| `s-kora-wzrokowa` | 2 | – | kresomozgowie | drogi-opony, oko | oba | 1 |
| `s-luk-odruchowy` | 1 | 2 | rdzen | obwodowy, smak-wech | oba | 1 |
| `s-nadwzgorze-polaczenia` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-nerw-jezykowo-gardlowy` | 1 | 2 | obwodowy | ucho, smak-wech | układ nerwowy | 1 |
| `s-od-jadra-do-drogi` | 2 | 2 | rdzen | kresomozgowie, drogi-opony | układ nerwowy | 1 |
| `s-odruch-zrenicy` | 2 | 1 | pien | drogi-opony, oko | oba | 1 |
| `s-osrodki-autonomiczne-rdzenia` | 2 | – | rdzen | obwodowy, skora | układ nerwowy | 1 |
| `s-peczek-podluzny-przysrodkowy` | 1 | 1 | pien | oko, ucho | oba | 1 |
| `s-petla-gamma` | 3 | 1 | rdzen | drogi-opony, smak-wech | oba | 1 |
| `s-pien-a-uklad-limbiczny` | 3 | 2 | pien | kresomozgowie, miedzymozgowie | układ nerwowy | 1 |
| `s-podwzgorze-dochodzace` | 1 | 3 | miedzymozgowie | pien, kresomozgowie | układ nerwowy | 1 |
| `s-podwzgorze-odprowadzajace` | 1 | 3 | miedzymozgowie | pien, rdzen | układ nerwowy | 1 |
| `s-powieka-przekroj` | 1 | 4 | oko | obwodowy, skora | zmysły | 1 |
| `s-przekroj-rdzenia` | 1 | 3 | rdzen | obwodowy, pien | układ nerwowy | 1 |
| `s-przysadka-sasiedztwo` | 2 | 2 | miedzymozgowie | obwodowy, drogi-opony | oba | 1 |
| `s-skora-calego-ciala` | 3 | – | obwodowy | smak-wech, skora | układ nerwowy | 1 |
| `s-splot-naczyniowkowy` | 2 | – | kresomozgowie | miedzymozgowie, drogi-opony | układ nerwowy | 1 |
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
| `s-cztery-zwoje` | 1 | 2 | obwodowy | oko | układ nerwowy | 1 |
| `s-dno-komory-bocznej` | 2 | – | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-dol-rownolegloboczny` | 1 | – | pien | mozdzek | układ nerwowy | 1 |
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
| `s-jadra-nerwu-okoruchowego` | 2 | – | pien | oko | układ nerwowy | 1 |
| `s-jadra-nerwu-przedsionkowo-slimakowego` | 2 | – | pien | ucho | oba | 1 |
| `s-jadro-czerwienne` | 2 | 3 | pien | mozdzek | układ nerwowy | 1 |
| `s-kolo-tetnicze` | 1 | – | drogi-opony | miedzymozgowie | układ nerwowy | 1 |
| `s-komora-czwarta-strop` | 1 | – | mozdzek | pien | układ nerwowy | 1 |
| `s-komora-czwarta-zachylki-otwory` | 1 | – | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-konar-srodkowy-peczki` | 3 | 2 | mozdzek | pien | układ nerwowy | 1 |
| `s-kora-smakowa` | 2 | – | kresomozgowie | smak-wech | oba | 1 |
| `s-krag-limbiczny` | 2 | 1 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-kresomozgowie-srodkowe` | 1 | – | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-miedzymozgowie-przekroj-posrodkowy` | 2 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-miesnie-galki` | 1 | – | oko | obwodowy | zmysły | 1 |
| `s-mozdzek-od-dolu` | 1 | – | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-mozdzek-od-przodu` | 2 | – | mozdzek | pien | układ nerwowy | 1 |
| `s-mozdzek-pola-czucia` | 3 | – | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-mozdzek-polozenie` | 2 | 2 | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-naczynia-opony-twardej` | 2 | – | drogi-opony | obwodowy | układ nerwowy | 1 |
| `s-naklucia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-nerw-oczny` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-nerw-rdzeniowy` | 1 | 3 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-nerw-twarzowy` | 1 | 3 | obwodowy | ucho | układ nerwowy | 1 |
| `s-nerwy-miedzyzebrowe` | 2 | 3 | obwodowy | skora | układ nerwowy | 1 |
| `s-nerwy-w-galce` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-nerwy-wechowe` | 3 | 1 | obwodowy | smak-wech | oba | 1 |
| `s-neuromery-a-kregi` | 1 | – | rdzen | obwodowy | układ nerwowy | 1 |
| `s-niskowzgorzowe-polaczenia` | 2 | 2 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-obszary-tetnic-mozgu` | 1 | – | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-oczodol-powiezie` | 2 | 3 | oko | drogi-opony | zmysły | 1 |
| `s-oczodol-przekroj-czolowy` | 1 | 4 | oko | obwodowy | zmysły | 1 |
| `s-odplyw-zylny` | 2 | 2 | drogi-opony | oko | układ nerwowy | 1 |
| `s-oliwka` | 2 | 3 | pien | mozdzek | układ nerwowy | 1 |
| `s-opona-twarda` | 3 | 2 | obwodowy | drogi-opony | układ nerwowy | 1 |
| `s-opony-rdzenia-przekroj` | 1 | 3 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-opuszka-wechowa` | 3 | 2 | kresomozgowie | smak-wech | oba | 1 |
| `s-otwieranie-oka` | 2 | 2 | oko | obwodowy | zmysły | 1 |
| `s-otwor-szyjny` | 2 | – | obwodowy | ucho | układ nerwowy | 1 |
| `s-otwory-podstawy-czaszki` | 1 | – | obwodowy | ucho | układ nerwowy | 1 |
| `s-pecherz-moczowy` | 2 | 1 | obwodowy | rdzen | układ nerwowy | 1 |
| `s-pien-podzial` | 1 | – | pien | rdzen | układ nerwowy | 1 |
| `s-plamka-slepa` | 3 | 1 | oko | drogi-opony | zmysły | 1 |
| `s-pola-forela` | 2 | 1 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-pola-heada` | 2 | – | obwodowy | skora | układ nerwowy | 1 |
| `s-polaczenia-ciala-migdalowatego` | 2 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-poziom-uszkodzenia` | 3 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-przekroj-czolowy-miedzymozgowia` | 1 | 4 | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-przewod-sluchowy-zewnetrzny` | 2 | 3 | ucho | skora | zmysły | 1 |
| `s-rdzen-powierzchnia` | 1 | – | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rdzen-w-calosci` | 1 | – | rdzen | pien | układ nerwowy | 1 |
| `s-receptory-skory` | 1 | 3 | smak-wech | skora | zmysły | 1 |
| `s-robak-przekroj` | 1 | 4 | mozdzek | kresomozgowie | układ nerwowy | 1 |
| `s-rog-boczny-rdzenia` | 1 | 2 | rdzen | obwodowy | układ nerwowy | 1 |
| `s-rog-tylny-rdzenia` | 2 | 2 | rdzen | drogi-opony | układ nerwowy | 1 |
| `s-ruchy-galki` | 1 | 2 | oko | obwodowy | zmysły | 1 |
| `s-siatkowka-warstwy` | 1 | 4 | oko | drogi-opony | zmysły | 1 |
| `s-sklepienie` | 1 | 2 | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-skora-glowy` | 1 | – | obwodowy | skora | układ nerwowy | 1 |
| `s-somatotopia-rdzenia` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-splot-komory-czwartej` | 2 | – | mozdzek | drogi-opony | układ nerwowy | 1 |
| `s-spoidla` | 2 | – | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-spojowka` | 1 | 3 | oko | obwodowy | zmysły | 1 |
| `s-tetnica-oczna` | 2 | 3 | oko | drogi-opony | zmysły | 1 |
| `s-tetnica-przednia-mozgu` | 1 | – | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnica-srodkowa-mozgu` | 1 | – | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnica-tylna-mozgu` | 1 | – | drogi-opony | kresomozgowie | układ nerwowy | 1 |
| `s-tetnice-miedzymozgowia` | 2 | – | miedzymozgowie | drogi-opony | układ nerwowy | 1 |
| `s-tetnice-mozdzku` | 2 | – | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-tetnice-rdzenia` | 1 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-tetnice-rdzenia-przekroj` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-torebka-somatotopia` | 1 | 2 | kresomozgowie | drogi-opony | układ nerwowy | 1 |
| `s-trzy-rodzaje-wlokien` | 1 | 3 | kresomozgowie | rdzen | układ nerwowy | 1 |
| `s-uklad-limbiczny` | 1 | – | kresomozgowie | miedzymozgowie | układ nerwowy | 1 |
| `s-uklad-wrotny-przysadki` | 1 | 2 | miedzymozgowie | drogi-opony | układ nerwowy | 1 |
| `s-unaczynienie-jader-i-torebki` | 2 | 2 | kresomozgowie | drogi-opony | układ nerwowy | 1 |
| `s-wechomozgowie` | 1 | – | kresomozgowie | smak-wech | oba | 1 |
| `s-wiezadlo-zabkowane` | 2 | – | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-worek-oponowy` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wspolczulny-szyja-i-glowa` | 1 | 3 | obwodowy | oko | układ nerwowy | 1 |
| `s-wspolna-droga-koncowa` | 2 | 2 | drogi-opony | rdzen | układ nerwowy | 1 |
| `s-wstegi` | 1 | 2 | pien | drogi-opony | układ nerwowy | 1 |
| `s-wypustki-opony-twardej` | 1 | – | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-wzgorki` | 2 | 3 | pien | ucho | oba | 1 |
| `s-wzgorze-i-kora` | 1 | – | miedzymozgowie | kresomozgowie | układ nerwowy | 1 |
| `s-zatoka-i-klebek-szyjny` | 2 | 2 | smak-wech | obwodowy | zmysły | 1 |
| `s-zwoj-podzuchwowy` | 1 | 1 | obwodowy | smak-wech | układ nerwowy | 1 |
| `s-zwoj-rzeskowy` | 1 | 1 | obwodowy | oko | układ nerwowy | 1 |
| `s-zwoj-uszny` | 1 | 2 | obwodowy | ucho | układ nerwowy | 1 |
| `s-zyly-mozdzku` | 3 | – | drogi-opony | mozdzek | układ nerwowy | 1 |
| `s-zyly-oczne` | 3 | 2 | oko | drogi-opony | zmysły | 1 |
| `s-zyly-powierzchowne` | 2 | – | drogi-opony | kresomozgowie | układ nerwowy | 1 |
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

### kolejność: co przed czym (13 scen)

- `o-drogi-dlugie` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-opony-i-naczynia-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-tulow` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `o-uklad-autonomiczny`: Składa się z gotowych części szyi, klatki, brzucha i miednicy – najpierw one.
- `o-wnetrze-rdzenia` ← ze sceny `o-rdzen-kregowy`: Tę samą bryłę potrzebują: `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie` (rejestr dróg) i `o-tulow` (część obwodowa) – zbudować raz, przed nimi.
- `s-gruczoly-skory`: Buduje się z gotowych warstw `s-skora-warstwy`.
- `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-przekroj-posrodkowy` ← ze sceny `s-miedzymozgowie-przekroj-posrodkowy`: Środek planszy „s-przekroj-posrodkowy” z kresomózgowia w większym kadrze – to samo tło rysunku, budować po niej.
- `s-skora-dwa-typy`: Składa się z gotowych warstw `s-skora-warstwy` w dwóch ustawieniach.
- `s-skora-naczynia`: Buduje się z gotowych warstw `s-skora-warstwy`; warstwy cichną.
- `s-skora-warstwy` ← ze sceny `s-wlos-przekroj`: Buduje się z gotowych warstw `s-skora-warstwy`, włos powiększony.
- `s-skora-warstwy` ← ze sceny `s-gruczoly-skory`: Buduje się z gotowych warstw `s-skora-warstwy`.
- `s-skora-warstwy` ← ze sceny `s-skora-naczynia`: Buduje się z gotowych warstw `s-skora-warstwy`; warstwy cichną.
- `s-skora-warstwy` ← ze sceny `s-skora-dwa-typy`: Składa się z gotowych warstw `s-skora-warstwy` w dwóch ustawieniach.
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
- `s-placiki-pary`: „s-placiki-pary” i „s-platy-mozdzku” to dwa widoki tej samej bryły móżdżku w dwóch barwieniach
- `s-plamka-w-przekroju`: Ten sam słupek warstw co w `s-siatkowka-warstwy`, z tymi samymi numerami; tutaj warstwy uginają się ku brzegom.
- `s-platy-mozdzku`: Rysunek wspólny z „s-placiki-pary”, zmienia się tylko barwa.
- `s-platy-mozdzku`: „s-placiki-pary” i „s-platy-mozdzku” to dwa widoki tej samej bryły móżdżku w dwóch barwieniach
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

## Widoki okolic

Widok = ujęcie okolicy 3D z własnym zestawem podpisów i odsłonięciem (pola `podpisy`, `struktury`, `styl` w pliku scen). Robi go autor okolicy.

| okolica | fala okolicy | widoków | widoki (fala) |
|---|---|---|---|
| `o-cala-postac` | 1 | 2 | `s-dermatomy` (2), `s-skora-calego-ciala` (3) |
| `o-podstawa-czaszki` | 1 | 3 | `s-wyjscia-z-mozgowia` (1), `s-otwory-podstawy-czaszki` (1), `s-otwor-szyjny` (2) |
| `o-oczodol` | 1 | 0 | – |
| `o-twarz` | 1 | 2 | `s-skora-glowy` (1), `s-miesnie-glowy-i-szyi` (2) |
| `o-twarz-gleboka` | 1 | 0 | – |
| `o-szyja-splot-szyjny` | 1 | 0 | – |
| `o-szyja-gleboka` | 1 | 0 | – |
| `o-splot-ramienny` | 1 | 1 | `s-przejscia-konczyny-gornej` (2) |
| `o-ramie-i-przedramie` | 1 | 2 | `s-skora-konczyny-gornej` (1), `s-miesnie-konczyny-gornej` (1) |
| `o-klatka-piersiowa` | 1 | 0 | – |
| `o-jama-brzuszna` | 1 | 0 | – |
| `o-splot-ledzwiowo-krzyzowy` | 1 | 2 | `s-posladek` (2), `s-przejscia-konczyny-dolnej` (2) |
| `o-udo` | 1 | 1 | `s-miesnie-konczyny-dolnej` (1) |
| `o-podudzie` | 1 | 1 | `s-skora-konczyny-dolnej` (1) |
| `o-pien-mozgu` | 1 | 4 | `s-pien-podzial` (1), `s-pien-od-przodu` (1), `s-pien-od-tylu` (1), `s-pien-z-boku` (2) |
| `o-dol-rownolegloboczny` | 1 | 2 | `s-dol-rownolegloboczny` (1), `s-dol-co-pod-spodem` (2) |
| `o-jadra-nerwow-czaszkowych` | 1 | 5 | `s-jadra-nerwow-czaszkowych` (1), `s-jadra-nerwu-trojdzielnego` (1), `s-jadra-nerwu-okoruchowego` (2), `s-jadra-nerwu-przedsionkowo-slimakowego` (2), `s-jadro-nerwu-podjezykowego` (2) |
| `o-wnetrze-pnia` | 1 | 3 | `s-twor-siatkowaty` (1), `s-osrodki-tworu-siatkowatego` (2), `s-trzy-przekazniki` (2) |
| `o-srodmozgowie` | 1 | 0 | – |
| `o-polkule-z-zewnatrz` | 1 | 7 | `s-platy-i-granice` (1), `s-powierzchnia-gorno-boczna` (1), `s-plat-czolowy` (1), `s-powierzchnie-i-brzegi` (2), `s-plat-ciemieniowy` (2), `s-plat-skroniowy` (2), `s-plat-potyliczny` (2) |
| `o-polkula-przysrodkowa` | 1 | 4 | `s-powierzchnia-przysrodkowa` (1), `s-kresomozgowie-srodkowe` (1), `s-przegroda` (2), `s-zakrety-pod-platem` (3) |
| `o-podstawa-mozgowia` | 1 | 4 | `s-powierzchnia-dolna-polkuli` (1), `s-podstawa-mozgowia` (1), `s-wechomozgowie` (1), `s-hak` (3) |
| `o-osrodki-korowe` | 1 | 8 | `s-osrodki-korowe` (1), `s-kora-ruchowa-i-czuciowa` (1), `s-osrodki-mowy` (1), `s-kora-wzrokowa` (2), `s-kora-sluchowa` (2), `s-kora-smakowa` (2), `s-mapa-pol` (2), `s-kora-nowa-stara-dawna` (3) |
| `o-jadra-podstawne` | 1 | 2 | `s-cialo-prazkowane` (1), `s-torebka-wewnetrzna-czesci` (1) |
| `o-komora-boczna` | 1 | 3 | `s-komora-boczna-czesci` (1), `s-dno-komory-bocznej` (2), `s-splot-naczyniowkowy` (2) |
| `o-uklad-limbiczny` | 1 | 2 | `s-uklad-limbiczny` (1), `s-plat-limbiczny` (1) |
| `o-miedzymozgowie` | 1 | 3 | `s-miedzymozgowie-od-dolu` (1), `s-miedzymozgowie-od-gory` (1), `s-wzgorze-powierzchnie` (2) |
| `o-wzgorze` | 1 | 3 | `s-wzgorze-jadra` (1), `s-wzgorze-i-kora` (1), `s-konary-wzgorza` (2) |
| `o-podwzgorze` | 1 | 2 | `s-podwzgorze-jadra` (1), `s-podwzgorze-czynnosci` (1) |
| `o-tetnice-mozgowia` | 1 | 8 | `s-tetnice-pnia` (1), `s-kolo-tetnicze` (1), `s-tetnica-przednia-mozgu` (1), `s-tetnica-srodkowa-mozgu` (1), `s-tetnica-tylna-mozgu` (1), `s-obszary-tetnic-mozgu` (1), `s-tetnice-miedzymozgowia` (2), `s-tetnice-mozdzku` (2) |
| `o-zatoki-i-wypustki` | 1 | 3 | `s-wypustki-opony-twardej` (1), `s-zatoki-w-oponie` (2), `s-naczynia-opony-twardej` (2) |
| `o-rdzen-kregowy` | 1 | 3 | `s-rdzen-w-calosci` (1), `s-neuromery-a-kregi` (1), `s-rdzen-powierzchnia` (1) |
| `o-mozdzek` | 1 | 6 | `s-mozdzek-od-gory` (1), `s-mozdzek-od-dolu` (1), `s-placiki-pary` (1), `s-mozdzek-od-przodu` (2), `s-platy-mozdzku` (2), `s-mozdzek-pola-czucia` (3) |
| `o-galka-oczna` | 1 | 2 | `s-dno-oka` (1), `s-twardowka` (2) |
| `o-miesnie-oka` | 1 | 2 | `s-miesnie-galki` (1), `s-przyczepy-miesni` (2) |
| `o-ucho` | 1 | 0 | – |
| `o-jama-bebenkowa` | 1 | 7 | `s-jama-bebenkowa-szesc-scian` (1), `s-jama-bebenkowa-sciana-przysrodkowa` (1), `s-jama-bebenkowa-sciana-boczna` (1), `s-jama-bebenkowa-przod-i-tyl` (1), `s-kosteczki-sluchowe` (1), `s-kosteczki-stawy-i-wiezadla` (1), `s-miesnie-kosteczek` (1) |
| `o-blednik` | 1 | 2 | `s-blednik-kostny` (1), `s-kanaly-polkoliste` (1) |
| `o-nos-i-podniebienie` | 2 | 0 | – |
| `o-kosc-skroniowa` | 2 | 0 | – |
| `o-reka` | 2 | 1 | `s-nerwy-reki` (2) |
| `o-tulow` | 2 | 3 | `s-ogon-konski` (2), `s-galezie-grzbietowe` (2), `s-pola-heada` (2) |
| `o-miednica-i-krocze` | 2 | 0 | – |
| `o-stopa` | 2 | 1 | `s-nerwy-stopy` (2) |
| `o-uklad-autonomiczny` | 2 | 0 | – |
| `o-wyspa` | 2 | 1 | `s-wyspa` (1) |
| `o-wlokna-polkul` | 2 | 3 | `s-peczki-kojarzeniowe` (1), `s-cialo-modzelowate` (1), `s-spoidla` (2) |
| `o-komora-trzecia` | 2 | 3 | `s-komora-trzecia-zachylki` (1), `s-nadwzgorze` (1), `s-narzady-podwysciolkowe` (3) |
| `o-zyly-mozgowia` | 2 | 3 | `s-zyly-powierzchowne` (2), `s-zyla-podstawna` (2), `s-zyly-mozdzku` (3) |
| `o-opony-i-naczynia-rdzenia` | 2 | 1 | `s-wiezadlo-zabkowane` (2) |
| `o-komory-i-zbiorniki` | 2 | 1 | `s-komory-uklad` (1) |
| `o-drogi-dlugie` | 2 | 0 | – |
| `o-drogi-zmyslow` | 2 | 0 | – |
| `o-wnetrze-rdzenia` | 2 | 1 | `s-osrodki-autonomiczne-rdzenia` (2) |
| `o-mozdzek-wnetrze` | 2 | 0 | – |
| `o-komora-czwarta` | 2 | 3 | `s-komora-czwarta-strop` (1), `s-komora-czwarta-zachylki-otwory` (1), `s-splot-komory-czwartej` (2) |
| `o-powieki-i-lzy` | 2 | 2 | `s-tarczka` (1), `s-kat-przysrodkowy-oka` (1) |
| `o-trabka-sluchowa` | 2 | 0 | – |
| `o-jezyk` | 2 | 0 | – |
| `o-skora` | 2 | 1 | `s-rzezba-skory` (2) |

## Sceny wycofane (23)

Poza kolejką. Wpis stoi w pliku scen na liście `wycofane`, więc da się go przywrócić.

| id | świat | tytuł | powód |
|---|---|---|---|
| `s-segmenty` | obwodowy | Linijka segmentów C1–Co1 – skąd wychodzi który nerw | wykres 85 struktur do przeszukiwania; segmenty są na karcie każdego nerwu i na schematach splotów |
| `s-ulozenie-reki` | obwodowy | Ręka i łopatka po uszkodzeniu nerwu | cztery obrazki do porównywania; skutek uszkodzenia jest na karcie nerwu |
| `s-ulozenie-nogi` | obwodowy | Kończyna dolna po uszkodzeniu nerwu | cztery obrazki do porównywania; skutek uszkodzenia jest na karcie nerwu |
| `s-porownanie-konczyn` | obwodowy | Kończyna górna i dolna obok siebie | porównanie dwóch gotowych układów: ręki i stopy |
| `s-nerwy-stawow` | obwodowy | Nerwy czterech dużych stawów | zestawienie czterech stawów; nerwy są na kartach i w okolicach |
| `s-dwanascie-nerwow` | obwodowy | Dwanaście nerwów w jednej tablicy – skąd, którędy, dokąd | tabela do czytania; każdy nerw ma własny schemat, a wyjścia i otwory są w widokach podstawy czaszki |
| `s-narzady-dwa-uklady` | obwodowy | Narząd po narządzie – co robi każda z dwóch części | tabela do czytania; drogi do narządów pokazuje `s-autonomiczny-przeglad` |
| `s-jadra-tablica` | pien | Jądra nerwów III–XII w jednej tablicy – piętro, włókna, wspólne jądra | tabela do czytania; jądra pokazuje widok `s-jadra-nerwow-czaszkowych` |
| `s-srodmozgowie-dwa-poziomy` | pien | Śródmózgowie na dwóch wysokościach – co się zmienia | powtarza dwa przekroje: `s-przekroj-wzgorki-dolne` i `s-przekroj-wzgorki-gorne` |
| `s-podzialy-kory` | kresomozgowie | Pięć sposobów podziału kory na pola | pięć określeń do czytania; pola pokazuje widok `s-mapa-pol` |
| `s-wzgorze-uszkodzenie` | miedzymozgowie | Uszkodzone wzgórze – które jądro, jaki objaw | tabela objawów do czytania |
| `s-podzial-drog` | drogi-opony | Drogi nerwowe – trzy grupy | tabela do czytania; każda droga ma własny schemat, a grupy są w spisie |
| `s-drogi-czucia-porownanie` | drogi-opony | Trzy drogi z rdzenia w górę – do wzgórza, do opuszki, do móżdżku | tabela do czytania; trzy drogi mają własne schematy |
| `s-drogi-zmyslow-porownanie` | drogi-opony | Wzrok i słuch – ten sam plan, inne przystanki | porównanie dróg, które mają własne schematy |
| `s-piramidowe-a-pozapiramidowe` | drogi-opony | Układ piramidowy i pozapiramidowy obok siebie | tabela do czytania; oba układy obok siebie pokazuje `s-uklad-pozapiramidowy` (piramidowy cienką linią) |
| `s-opony-rdzen-a-mozgowie` | drogi-opony | Opony rdzenia i mózgowia – co się różni | tabela do czytania; różnice widać na dwóch przekrojach: `s-opony-rdzenia-przekroj` i `s-opony-mozgowia-przekroj` |
| `s-trzy-sznury` | rdzen | Trzy sznury – co biegnie w górę, co w dół, co zostaje w rdzeniu | tabela do czytania; te same drogi na miejscu pokazuje `s-drogi-rdzenia-na-przekroju` |
| `s-mozdzek-uszkodzenie` | mozdzek | Uszkodzony móżdżek – równowaga, napięcie, współpraca mięśni | tabela objawów do czytania |
| `s-miesnie-gladkie-oka` | oko | Mięśnie gładkie oka i oczodołu – sześć mięśni, dwa układy | tabela do czytania; drogi do tych mięśni pokazuje `s-oko-autonomiczne` |
| `s-okienka-ucha` | ucho | Dwa okienka – co je zamyka i dokąd prowadzą | tabela do czytania; okienka widać na ścianie przyśrodkowej jamy bębenkowej (widok `s-jama-bebenkowa-sciana-przysrodkowa`) |
| `s-blednik-co-w-czym` | ucho | Co w czym – błędnik kostny i błoniasty obok siebie | tabela do czytania; część kostną pokazuje widok `s-blednik-kostny`, błoniastą `s-blednik-bloniasty`, a pary są na karcie (pole „odpowiednik”) |
| `s-receptory-co-odbieraja` | smak-wech | Dotyk, ucisk, ciepło, zimno, ból – który receptor co odbiera | tabela do czytania; receptory w skórze pokazuje `s-receptory-skory`, a co odbierają – karta (pole „odbiera”) |
| `s-skad-impuls` | smak-wech | Gdzie zaczyna się impuls – węch, smak, słuch, wzrok, dotyk | tabela do czytania; każdy zmysł ma własną drogę |

## Paczki dla wykonawców

20 paczek, w nich 328 schematów do zrobienia; okolice 3D i ich widoki paczek nie mają (widoki robi autor okolicy). Zasada: jedna rodzina, do 20 schematów, światy i fale mogą się mieszać; w paczce porządek według świata i stron książki. Identyfikator paczki pochodzi od jej pierwszego schematu; zbudowane i oddane schematy znikają z paczek bez przetasowania reszty.

| paczka | rodzina | świat | schematów | fale (ile) | suma trud | schematy | uwagi |
|---|---|---|---|---|---|---|---|
| `p-splot-szyjny` | Splot | obwodowy | 7 | 1: 6, 3: 1 | 15 | `s-splot-szyjny`, `s-splot-krzyzowy`, `s-splot-ledzwiowy`, `s-sploty-klatki`, `s-splot-sercowy`, `s-splot-trzewny`, `s-splot-podbrzuszny-dolny` | – |
| `p-dwa-neurony` | Drzewko nerwu | obwodowy | 20 | 1: 16, 2: 4 | 32 | `s-dwa-neurony`, `s-nerw-bledny`, `s-nerw-podjezykowy`, `s-nerw-dodatkowy`, `s-nerw-jezykowo-gardlowy`, `s-nerw-przedsionkowo-slimakowy`, `s-nerwy-galki-ocznej`, `s-nerw-trojdzielny`, `s-nerw-wzrokowy`, `s-petla-szyjna`, `s-nerw-przeponowy`, `s-nerwy-krotkie-ramienne`, `s-nerw-pachowy`, `s-nerw-miesniowo-skorny`, `s-nerw-posrodkowy`, `s-nerw-lokciowy`, `s-nerw-promieniowy`, `s-nerw-udowy`, `s-nerw-zaslonowy`, `s-nerw-kulszowy` | – |
| `p-nerw-piszczelowy` | Drzewko nerwu | obwodowy + ucho | 20 | 1: 14, 2: 5, 3: 1 | 41 | `s-nerw-piszczelowy`, `s-nerw-strzalkowy`, `s-nerw-sromowy`, `s-nerwy-wechowe`, `s-zwoj-rzeskowy`, `s-nerw-oczny`, `s-cztery-zwoje`, `s-nerw-szczekowy`, `s-zwoj-skrzydlowo-podniebienny`, `s-gardlo-i-podniebienie`, `s-nerw-zuchwowy`, `s-zwoj-podzuchwowy`, `s-zwoj-uszny`, `s-nerwy-krtani`, `s-autonomiczny-przeglad`, `s-czesc-przywspolczulna`, `s-pien-wspolczulny`, `s-wspolczulny-szyja-i-glowa`, `s-sploty-na-aorcie`, `s-splot-bebenkowy` | – |
| `p-oko-autonomiczne` | Droga | obwodowy + pien | 17 | 1: 10, 2: 7 | 28 | `s-oko-autonomiczne`, `s-pecherz-moczowy`, `s-nerw-twarzowy-uszkodzenia`, `s-galezie-laczace`, `s-gruczol-lzowy`, `s-slinianki`, `s-skrzyzowania-pnia`, `s-pien-w-plasterkach`, `s-jadra-ix-x-xi`, `s-kolano-nerwu-twarzowego`, `s-peczek-podluzny-przysrodkowy`, `s-wstegi`, `s-droga-korowo-jadrowa`, `s-jadra-mostu`, `s-uklad-siatkowaty-pobudzajacy`, `s-jadro-nerwu-bloczkowego`, `s-odruch-zrenicy` | – |
| `p-krag-limbiczny` | Droga | kresomozgowie + miedzymozgowie + drogi-opony | 16 | 1: 9, 2: 6, 3: 1 | 24 | `s-krag-limbiczny`, `s-sklepienie`, `s-droga-wechowa`, `s-promienistosci`, `s-wzgorze-ruch`, `s-wzgorze-czucie`, `s-przysadka-plat-tylny`, `s-uklad-wrotny-przysadki`, `s-pola-forela`, `s-drogi-pozapiramidowe`, `s-dwa-neurony-ruchowe`, `s-droga-rdzeniowo-wzgorzowa`, `s-drogi-rdzeniowo-opuszkowe`, `s-drogi-rdzeniowo-mozdzkowe`, `s-drogi-rdzeniowe-krotsze`, `s-gdzie-krzyzuja-sie-drogi` | – |
| `p-droga-oliwkowo-rdzeniowa` | Droga | drogi-opony + rdzen + oko | 17 | 1: 6, 2: 6, 3: 5 | 22 | `s-droga-oliwkowo-rdzeniowa`, `s-droga-czerwienno-rdzeniowa`, `s-droga-pokrywowo-rdzeniowa`, `s-droga-przedsionkowo-rdzeniowa`, `s-drogi-siatkowo-rdzeniowe`, `s-droga-przedsionkowa`, `s-drogi-autonomiczne`, `s-droga-czucia-z-twarzy`, `s-droga-sluchowa`, `s-droga-smakowa`, `s-wzrokowe-drogi-odruchowe`, `s-droga-wzrokowa`, `s-droga-wzrokowa-uszkodzenia`, `s-droga-wzrokowa-odwzorowanie`, `s-luk-odruchowy`, `s-petla-gamma`, `s-plamka-slepa` | `s-petla-gamma` uzgodnić z `s-wrzeciono-miesniowe` (ten sam rysunek, inna paczka) |
| `p-przekroj-nerwu` | Przekrój | obwodowy + pien | 18 | 1: 4, 2: 9, 3: 5 | 47 | `s-przekroj-nerwu`, `s-nerw-rdzeniowy`, `s-przekroje-konczyny-gornej`, `s-nerwy-miedzyzebrowe`, `s-przekroje-konczyny-dolnej`, `s-zatoka-jamista`, `s-szczelina-oczodolowa`, `s-czesc-srodscienna`, `s-przekroj-skrzyzowanie-piramid`, `s-oliwka`, `s-przekroj-mostu-dolny`, `s-strefy-tetnic-pnia`, `s-wodociag`, `s-przekroj-oliwki`, `s-z-rdzenia-do-rdzenia-przedluzonego`, `s-przekroj-skrzyzowanie-wsteg`, `s-przekroj-mostu-srodkowy`, `s-przekroj-mostu-gorny` | – |
| `p-zespoly-uszkodzen-pnia` | Przekrój | pien + kresomozgowie + miedzymozgowie | 18 | 1: 10, 2: 6, 3: 2 | 51 | `s-zespoly-uszkodzen-pnia`, `s-srodmozgowie-warstwy`, `s-przekroj-wzgorki-dolne`, `s-odnoga-mozgu`, `s-przekroj-wzgorki-gorne`, `s-przekroj-posrodkowy`, `s-miedzymozgowie-przekroj-posrodkowy`, `s-zakret-i-bruzda`, `s-czesc-srodkowa-komory`, `s-komora-trzecia-strop`, `s-rog-przedni`, `s-cialo-migdalowate`, `s-hipokamp-przekroj`, `s-rog-dolny`, `s-rog-tylny`, `s-budowa-polkuli`, `s-przekroj-czolowy-ciala-suteczkowate`, `s-przekroj-czolowy-miedzymozgowia` | – |
| `p-przekroj-czolowy-skrzyzowanie` | Przekrój | kresomozgowie + miedzymozgowie | 16 | 1: 9, 2: 6, 3: 1 | 42 | `s-przekroj-czolowy-skrzyzowanie`, `s-przekroj-czolowy-rogi-przednie`, `s-przekroj-poziomy`, `s-przedmurze-i-torebki`, `s-srodek-polowalny`, `s-torebka-wewnetrzna-drogi`, `s-torebka-somatotopia`, `s-trzy-rodzaje-wlokien`, `s-unaczynienie-jader-i-torebki`, `s-miedzymozgowie-podzial`, `s-niskowzgorze`, `s-podwzgorze-podzial`, `s-przysadka-budowa`, `s-przysadka-sasiedztwo`, `s-komora-trzecia-sciany`, `s-szyszynka` | – |
| `p-wzgorze-blaszki` | Przekrój | miedzymozgowie + drogi-opony | 17 | 1: 7, 2: 9, 3: 1 | 43 | `s-wzgorze-blaszki`, `s-wzgorze-srodek`, `s-wzgorze-trzy-przekroje`, `s-przekroj-czolowy-guz`, `s-worek-oponowy`, `s-drogi-rdzenia-na-przekroju`, `s-somatotopia-rdzenia`, `s-sploty-naczyniowkowe`, `s-tetnice-rdzenia-przekroj`, `s-galezie-srodkowe-i-korowe`, `s-przestrzenie-okolonaczyniowe`, `s-naklucia`, `s-opony-mozgowia-przekroj`, `s-opony-rdzenia-przekroj`, `s-zbiorniki`, `s-ziarnistosci`, `s-odplyw-plynu` | – |
| `p-rdzen-na-czterech-poziomach` | Przekrój | rdzen + mozdzek + oko | 19 | 1: 10, 2: 4, 3: 5 | 45 | `s-rdzen-na-czterech-poziomach`, `s-drogi-na-poziomach`, `s-kanal-srodkowy`, `s-przekroj-rdzenia`, `s-rog-boczny-rdzenia`, `s-rog-tylny-rdzenia`, `s-drogi-wlasne`, `s-jadra-rdzenia`, `s-jadra-rogu-przedniego`, `s-blaszki-istoty-szarej`, `s-wlokna-zstepujace-sznura-tylnego`, `s-mozdzek-polozenie`, `s-komora-czwarta-sciany`, `s-robak-przekroj`, `s-jadra-mozdzku`, `s-kora-mozdzku-warstwy`, `s-jadro-zebate`, `s-drogi-wlasne-mozdzku`, `s-oczodol-przekroj-czolowy` | `s-kora-mozdzku-warstwy` uzgodnić z `s-kora-mozdzku-obwod` (ten sam rysunek, inna paczka) |
| `p-jezyk` | Mapa skóry | obwodowy + skora | 9 | 2: 3, 3: 6 | 23 | `s-jezyk`, `s-opona-twarda`, `s-przepona-oplucna-otrzewna`, `s-nos`, `s-zeby-dziasla-podniebienie`, `s-wlosy-rodzaje`, `s-skora-bruzdy-szwy-kaletki`, `s-linie-napiecia`, `s-gruczoly-skory-miejsca` | – |
| `p-slupy-jader` | Schemat połączeń | pien + kresomozgowie + miedzymozgowie | 20 | 1: 13, 2: 6, 3: 1 | 54 | `s-slupy-jader`, `s-dwa-skrzyzowania`, `s-jadro-czerwienne`, `s-jadra-przedsionkowe-polaczenia`, `s-twor-siatkowaty-polaczenia`, `s-pien-a-uklad-limbiczny`, `s-wzgorki`, `s-istota-czarna`, `s-uklad-pozapiramidowy`, `s-polaczenia-prazkowia`, `s-polaczenia-ciala-migdalowatego`, `s-polaczenia-hipokampa`, `s-jadra-podstawne-podzial`, `s-nadwzgorze-polaczenia`, `s-ciala-kolankowate`, `s-cialo-suteczkowate`, `s-wzgorze-wejscia-wyjscia`, `s-wzgorze-specyficzne`, `s-podwzgorze-dochodzace`, `s-podwzgorze-odprowadzajace` | – |
| `p-przysadka-hormony` | Schemat połączeń | miedzymozgowie + drogi-opony + rdzen + mozdzek + oko | 20 | 1: 7, 2: 11, 3: 2 | 53 | `s-przysadka-hormony`, `s-niskowzgorzowe-polaczenia`, `s-wspolna-droga-koncowa`, `s-typy-neuronow`, `s-podzial-ukladu-nerwowego`, `s-od-jadra-do-drogi`, `s-pecherzyki-mozgowia`, `s-wejscie-korzenia-grzbietowego`, `s-poziom-uszkodzenia`, `s-komorki-rdzenia`, `s-uklad-wlasny-rdzenia`, `s-konary-mozdzku`, `s-drogi-domozdzkowe`, `s-konar-srodkowy-peczki`, `s-drogi-odmozdzkowe`, `s-mozdzek-trzy-czesci`, `s-kora-mozdzku-obwod`, `s-trzy-pasy-mozdzku`, `s-ruchy-galki`, `s-nerwy-w-galce` | `s-kora-mozdzku-obwod` uzgodnić z `s-kora-mozdzku-warstwy` (ten sam rysunek, inna paczka) |
| `p-tetnice-rdzenia` | Drzewko naczyń | drogi-opony + oko + ucho + skora | 13 | 1: 5, 2: 6, 3: 2 | 34 | `s-tetnice-rdzenia`, `s-zyly-rdzenia`, `s-tetnice-mozgowia-drzewko`, `s-zyly-glebokie`, `s-zatoki-uklad`, `s-splyw-zatok`, `s-naczynia-galki`, `s-zyly-oczne`, `s-tetnica-oczna`, `s-naczynia-powiek`, `s-tetnice-ucha`, `s-naczynia-blednika`, `s-sutek-naczynia` | – |
| `p-komora-trzecia-polaczenia` | Obieg | miedzymozgowie + drogi-opony + oko + ucho + skora | 8 | 1: 4, 2: 3, 3: 1 | 22 | `s-komora-trzecia-polaczenia`, `s-krazenie-plynu`, `s-odplyw-zylny`, `s-droga-lez`, `s-ciecz-wodnista`, `s-droga-dzwieku`, `s-srodchlonka-i-przychlonka`, `s-skora-cieplo` | `s-ciecz-wodnista` uzgodnić z `s-przedni-odcinek` (ten sam rysunek, inna paczka); `s-ciecz-wodnista` uzgodnić z `s-akomodacja` (ten sam rysunek, inna paczka); `s-ciecz-wodnista` uzgodnić z `s-kat-teczowkowo-rogowkowy` (ten sam rysunek, inna paczka) |
| `p-ucho` | Przekrój narządu | obwodowy + kresomozgowie + miedzymozgowie + oko | 18 | 1: 8, 2: 8, 3: 2 | 50 | `s-ucho`, `s-oko-i-powieki`, `s-prazki-kory`, `s-warstwy-kory`, `s-opuszka-wechowa`, `s-kolankowate-warstwy`, `s-tarcza-nerwu`, `s-otwieranie-oka`, `s-galka-przekroj`, `s-oczodol-powiezie`, `s-galka-osie`, `s-rogowka`, `s-sciana-galki`, `s-spojowka`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja`, `s-przedni-odcinek`, `s-cialo-rzeskowe` | `s-kat-teczowkowo-rogowkowy` uzgodnić z `s-ciecz-wodnista` (ten sam rysunek, inna paczka); `s-akomodacja` uzgodnić z `s-ciecz-wodnista` (ten sam rysunek, inna paczka); `s-przedni-odcinek` uzgodnić z `s-ciecz-wodnista` (ten sam rysunek, inna paczka) |
| `p-teczowka` | Przekrój narządu | oko + ucho | 18 | 1: 11, 2: 7 | 48 | `s-teczowka`, `s-siatkowka-czesci`, `s-czopki-i-preciki`, `s-siatkowka-warstwy`, `s-plamka-w-przekroju`, `s-cialo-szkliste`, `s-soczewka`, `s-brzeg-powieki`, `s-powieka-przekroj`, `s-woreczek-lzowy`, `s-gruczol-lzowy-polozenie`, `s-ucho-przekroj`, `s-malzowina-uszna`, `s-blednik-bloniasty`, `s-trabka-sluchowa`, `s-trabka-sluchowa-miesnie`, `s-plamki-i-grzebienie`, `s-przedsionek-blednika` | – |
| `p-przewod-slimakowy` | Przekrój narządu | ucho | 18 | 1: 6, 2: 9, 3: 3 | 42 | `s-przewod-slimakowy`, `s-slimak-przekroj`, `s-chrzastka-malzowiny`, `s-miesnie-malzowiny`, `s-przewod-sluchowy-zewnetrzny`, `s-blona-bebenkowa-warstwy`, `s-trabka-dziecko-i-dorosly`, `s-blona-bebenkowa-z-zewnatrz`, `s-blona-bebenkowa-naczynia-i-nerwy`, `s-blednik-na-powierzchni-piramidy`, `s-jama-bebenkowa-pietra`, `s-jama-bebenkowa-strop-i-dno`, `s-kanal-miesniowo-trabkowy`, `s-jama-sutkowa`, `s-faldy-i-zachylki-jamy-bebenkowej`, `s-dno-przewodu-sluchowego-wewnetrznego`, `s-slimak-rozwiniety`, `s-narzad-spiralny` | – |
| `p-wrzeciono-miesniowe` | Przekrój narządu | smak-wech + skora | 19 | 1: 7, 2: 10, 3: 2 | 45 | `s-wrzeciono-miesniowe`, `s-okolica-wechowa`, `s-zatoka-i-klebek-szyjny`, `s-receptory-skory`, `s-skora-warstwy`, `s-cialka-czuciowe-z-bliska`, `s-czucie-glebokie`, `s-brodawki-jezyka`, `s-kubek-smakowy`, `s-skora-dwa-typy`, `s-wlos-przekroj`, `s-naskorek-warstwy`, `s-skora-naczynia`, `s-gruczoly-skory`, `s-sutek-przekroj`, `s-wlos-oslonki`, `s-cykl-wlosa`, `s-paznokiec-przekroj`, `s-paznokiec-z-gory` | `s-wrzeciono-miesniowe` uzgodnić z `s-petla-gamma` (ten sam rysunek, inna paczka) |

## Kolejka

Porządek: fala, potem okolice, ich widoki i schematy, świat, miejsce w pliku. Zależności przy pozycji – w `kolejka.json`.

### Fala 1 (273)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `o-cala-postac` | obwodowy | Okolica 3D | 3d | 1 | mała | 31 | jest w postaci podstawowej | – | – | – | Cała postać – główne nerwy |
| 2 | `o-podstawa-czaszki` | obwodowy | Okolica 3D | 3d | 4 | średnia | 62 | jest w postaci podstawowej | – | `o-pien-mozgu`, `o-podstawa-mozgowia` | `o-pien-mozgu`, `o-podstawa-mozgowia` | Podstawa mózgowia i czaszki – wyjścia nerwów czaszkowych |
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
| 20 | `o-polkule-z-zewnatrz` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 64 | do zrobienia | – | – | – | Półkule mózgu z zewnątrz – płaty, bruzdy i zakręty |
| 21 | `o-polkula-przysrodkowa` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 62 | do zrobienia | – | – | – | Półkula od strony przyśrodkowej |
| 22 | `o-podstawa-mozgowia` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 50 | do zrobienia | – | `o-podstawa-czaszki`, `o-pien-mozgu` | `o-podstawa-czaszki` | Podstawa mózgu – zakręty od spodu i węchomózgowie |
| 23 | `o-osrodki-korowe` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 64 | do zrobienia | – | – | – | Ośrodki kory – mapa na półkulach |
| 24 | `o-jadra-podstawne` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 65 | do zrobienia | – | – | `o-miedzymozgowie` | Jądra podstawne i torebka wewnętrzna w przezroczystej półkuli |
| 25 | `o-komora-boczna` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 56 | do zrobienia | – | – | – | Komora boczna i splot naczyniówkowy |
| 26 | `o-uklad-limbiczny` | kresomozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | – | – | Układ limbiczny – hipokamp, sklepienie i płat limbiczny |
| 27 | `o-miedzymozgowie` | miedzymozgowie | Okolica 3D | 3d | 2 | mała | 45 | do zrobienia | – | – | `o-pien-mozgu`, `o-jadra-podstawne` | Międzymózgowie z zewnątrz – od dołu, od góry i od tyłu |
| 28 | `o-wzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 58 | do zrobienia | – | – | – | Jądra wzgórza i niskowzgórze |
| 29 | `o-podwzgorze` | miedzymozgowie | Okolica 3D | 3d | 4 | średnia | 56 | do zrobienia | – | – | – | Podwzgórze i przysadka – jądra i drogi |
| 30 | `o-tetnice-mozgowia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 78 | do zrobienia | – | – | – | Tętnice mózgowia – koło tętnicze i trzy tętnice mózgu |
| 31 | `o-zatoki-i-wypustki` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 57 | do zrobienia | – | – | – | Zatoki opony twardej i jej wypustki |
| 32 | `o-rdzen-kregowy` | rdzen | Okolica 3D | 3d | 3 | średnia | 37 | do zrobienia | – | – | `o-wnetrze-rdzenia`, `o-opony-i-naczynia-rdzenia`, `o-drogi-dlugie`, `o-tulow` | Rdzeń kręgowy w kanale – kształt, odcinki i koniec |
| 33 | `o-mozdzek` | mozdzek | Okolica 3D | 3d | 4 | średnia | 65 | do zrobienia | – | – | – | Móżdżek z zewnątrz – robak, półkule, płaciki, szczeliny |
| 34 | `o-galka-oczna` | oko | Okolica 3D | 3d | 4 | średnia | 78 | do zrobienia | – | – | – | Gałka oczna – rozłożona jak obiektyw |
| 35 | `o-miesnie-oka` | oko | Okolica 3D | 3d | 2 | średnia | 54 | do zrobienia | – | `o-oczodol` | `o-oczodol` | Oczodół – mięśnie oka i to, co między nimi |
| 36 | `o-ucho` | ucho | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | `o-jama-bebenkowa`, `o-blednik`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-jama-bebenkowa`, `o-blednik`, `o-trabka-sluchowa` | Ucho – trzy części wzdłuż drogi dźwięku |
| 37 | `o-jama-bebenkowa` | ucho | Okolica 3D | 3d | 4 | duża | 94 | do zrobienia | – | `o-ucho`, `o-blednik`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-ucho`, `o-blednik` | Jama bębenkowa – kosteczki, mięśnie, ściany |
| 38 | `o-blednik` | ucho | Okolica 3D | 3d | 4 | średnia | 66 | do zrobienia | – | `o-ucho`, `o-jama-bebenkowa`, `o-kosc-skroniowa`, `o-trabka-sluchowa` | `o-kosc-skroniowa`, `o-ucho`, `o-jama-bebenkowa` | Błędnik – kostny ze szkła, błoniasty w środku |
| 39 | `s-wyjscia-z-mozgowia` | obwodowy | Widok okolicy | widok w `o-podstawa-czaszki` | – | średnia | 39 | do zrobienia | – | `s-podstawa-mozgowia` | `s-podstawa-mozgowia` | Dwanaście par na podstawie mózgowia |
| 40 | `s-otwory-podstawy-czaszki` | obwodowy | Widok okolicy | widok w `o-podstawa-czaszki` | – | duża | 49 | do zrobienia | – | – | – | Podstawa czaszki – którędy wychodzi który nerw |
| 41 | `s-skora-konczyny-gornej` | obwodowy | Widok okolicy | widok w `o-ramie-i-przedramie` | – | duża | 27 | do zrobienia | – | – | – | Skóra kończyny górnej – mapa pól |
| 42 | `s-miesnie-konczyny-gornej` | obwodowy | Widok okolicy | widok w `o-ramie-i-przedramie` | – | duża | 21 | do zrobienia | – | – | – | Mięśnie kończyny górnej w kolorach nerwów |
| 43 | `s-skora-konczyny-dolnej` | obwodowy | Widok okolicy | widok w `o-podudzie` | – | duża | 32 | do zrobienia | – | – | – | Skóra kończyny dolnej – mapa pól |
| 44 | `s-miesnie-konczyny-dolnej` | obwodowy | Widok okolicy | widok w `o-udo` | – | duża | 19 | do zrobienia | – | – | – | Mięśnie kończyny dolnej w kolorach nerwów |
| 45 | `s-skora-glowy` | obwodowy | Widok okolicy | widok w `o-twarz` | – | duża | 33 | do zrobienia | – | – | – | Skóra głowy, szyi i małżowiny – mapa pól |
| 46 | `s-pien-podzial` | pien | Widok okolicy | widok w `o-pien-mozgu` | – | średnia | 27 | do zrobienia | – | – | – | Trzy piętra pnia – położenie i granice |
| 47 | `s-pien-od-przodu` | pien | Widok okolicy | widok w `o-pien-mozgu` | – | średnia | 38 | do zrobienia | – | – | – | Pień od przodu – powierzchnia brzuszna |
| 48 | `s-pien-od-tylu` | pien | Widok okolicy | widok w `o-pien-mozgu` | – | średnia | 35 | do zrobienia | – | – | – | Pień od tyłu – powierzchnia grzbietowa |
| 49 | `s-dol-rownolegloboczny` | pien | Widok okolicy | widok w `o-dol-rownolegloboczny` | – | duża | 32 | do zrobienia | – | – | – | Dół równoległoboczny – granice i pola |
| 50 | `s-jadra-nerwow-czaszkowych` | pien | Widok okolicy | widok w `o-jadra-nerwow-czaszkowych` | – | duża | 52 | do zrobienia | – | – | – | Jądra nerwów czaszkowych w pniu mózgu |
| 51 | `s-jadra-nerwu-trojdzielnego` | pien | Widok okolicy | widok w `o-jadra-nerwow-czaszkowych` | – | średnia | 23 | do zrobienia | – | – | – | Nerw trójdzielny – cztery jądra na trzech piętrach |
| 52 | `s-twor-siatkowaty` | pien | Widok okolicy | widok w `o-wnetrze-pnia` | – | średnia | 24 | do zrobienia | – | – | – | Twór siatkowaty – zasięg i najważniejsze jądra |
| 53 | `s-tetnice-pnia` | pien | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 35 | do zrobienia | – | – | – | Tętnice pnia mózgu |
| 54 | `s-platy-i-granice` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | mała | 20 | do zrobienia | – | – | – | Płaty mózgu i ich granice |
| 55 | `s-powierzchnia-gorno-boczna` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | duża | 49 | do zrobienia | – | – | – | Powierzchnia górno-boczna – bruzdy i zakręty |
| 56 | `s-powierzchnia-przysrodkowa` | kresomozgowie | Widok okolicy | widok w `o-polkula-przysrodkowa` | – | duża | 33 | do zrobienia | – | – | – | Powierzchnia przyśrodkowa – sześć bruzd i zakręty między nimi |
| 57 | `s-powierzchnia-dolna-polkuli` | kresomozgowie | Widok okolicy | widok w `o-podstawa-mozgowia` | – | średnia | 31 | do zrobienia | – | – | – | Powierzchnia dolna półkuli – bruzdy i zakręty |
| 58 | `s-podstawa-mozgowia` | kresomozgowie | Widok okolicy | widok w `o-podstawa-mozgowia` | – | średnia | 31 | do zrobienia | – | `s-wyjscia-z-mozgowia` | `s-wyjscia-z-mozgowia` | Podstawa mózgowia – co widać od spodu |
| 59 | `s-plat-czolowy` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | średnia | 29 | do zrobienia | – | – | – | Płat czołowy – trzy powierzchnie |
| 60 | `s-wyspa` | kresomozgowie | Widok okolicy | widok w `o-wyspa` | – | średnia | 24 | do zrobienia | – | – | – | Wyspa – piąty płat pod wieczkami |
| 61 | `s-osrodki-korowe` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | duża | 45 | do zrobienia | – | – | – | Co gdzie leży w korze – ośrodki |
| 62 | `s-kora-ruchowa-i-czuciowa` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | średnia | 24 | do zrobienia | – | – | – | Ruch przed bruzdą środkową, czucie za nią – kolejność części ciała |
| 63 | `s-osrodki-mowy` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | mała | 17 | do zrobienia | – | – | – | Mowa – dwa ośrodki w półkuli dominującej |
| 64 | `s-wechomozgowie` | kresomozgowie | Widok okolicy | widok w `o-podstawa-mozgowia` | – | średnia | 27 | do zrobienia | – | – | – | Węchomózgowie od spodu – od opuszki do haka |
| 65 | `s-uklad-limbiczny` | kresomozgowie | Widok okolicy | widok w `o-uklad-limbiczny` | – | duża | 35 | do zrobienia | – | – | – | Układ limbiczny – pięć grup |
| 66 | `s-plat-limbiczny` | kresomozgowie | Widok okolicy | widok w `o-uklad-limbiczny` | – | średnia | 24 | do zrobienia | – | – | – | Płat limbiczny – pas obwodowy i dośrodkowy |
| 67 | `s-komora-boczna-czesci` | kresomozgowie | Widok okolicy | widok w `o-komora-boczna` | – | mała | 19 | do zrobienia | – | – | – | Komora boczna – trzy rogi i część środkowa |
| 68 | `s-cialo-prazkowane` | kresomozgowie | Widok okolicy | widok w `o-jadra-podstawne` | – | średnia | 19 | do zrobienia | – | – | – | Ciało prążkowane – podkowa jądra ogoniastego dookoła soczewkowatego |
| 69 | `s-peczki-kojarzeniowe` | kresomozgowie | Widok okolicy | widok w `o-wlokna-polkul` | – | średnia | 23 | do zrobienia | – | – | – | Długie pęczki kojarzeniowe – sześć połączeń w jednej półkuli |
| 70 | `s-cialo-modzelowate` | kresomozgowie | Widok okolicy | widok w `o-wlokna-polkul` | – | średnia | 30 | do zrobienia | – | – | – | Ciało modzelowate – części i promienistość |
| 71 | `s-kresomozgowie-srodkowe` | kresomozgowie | Widok okolicy | widok w `o-polkula-przysrodkowa` | – | mała | 17 | do zrobienia | – | – | – | Kresomózgowie środkowe – mała część między półkulami |
| 72 | `s-torebka-wewnetrzna-czesci` | kresomozgowie | Widok okolicy | widok w `o-jadra-podstawne` | – | średnia | 19 | do zrobienia | – | – | – | Torebka wewnętrzna – sześć części |
| 73 | `s-miedzymozgowie-od-dolu` | miedzymozgowie | Widok okolicy | widok w `o-miedzymozgowie` | – | średnia | 20 | do zrobienia | – | – | – | Międzymózgowie od dołu – ciała suteczkowate, guz z lejkiem, skrzyżowanie |
| 74 | `s-miedzymozgowie-od-gory` | miedzymozgowie | Widok okolicy | widok w `o-miedzymozgowie` | – | średnia | 26 | do zrobienia | – | – | – | Międzymózgowie od góry – wzgórze i to, co na nim leży |
| 75 | `s-wzgorze-jadra` | miedzymozgowie | Widok okolicy | widok w `o-wzgorze` | – | duża | 30 | do zrobienia | – | – | – | Jądra wzgórza – mapa |
| 76 | `s-wzgorze-i-kora` | miedzymozgowie | Widok okolicy | widok w `o-wzgorze` | – | średnia | 21 | do zrobienia | – | – | – | Jądro wzgórza i jego pole kory |
| 77 | `s-komora-trzecia-zachylki` | miedzymozgowie | Widok okolicy | widok w `o-komora-trzecia` | – | mała | 23 | do zrobienia | – | – | – | Zachyłki komory trzeciej – trzy z przodu, dwa z tyłu, szósty nie zawsze |
| 78 | `s-nadwzgorze` | miedzymozgowie | Widok okolicy | widok w `o-komora-trzecia` | – | średnia | 19 | do zrobienia | – | – | – | Nadwzgórze – trójkąt uzdeczki, dwa spoidła i szyszynka |
| 79 | `s-podwzgorze-jadra` | miedzymozgowie | Widok okolicy | widok w `o-podwzgorze` | – | duża | 31 | do zrobienia | – | – | – | Jądra podwzgórza na ścianie komory trzeciej |
| 80 | `s-podwzgorze-czynnosci` | miedzymozgowie | Widok okolicy | widok w `o-podwzgorze` | – | średnia | 20 | do zrobienia | – | – | – | Co gdzie reguluje podwzgórze |
| 81 | `s-kolo-tetnicze` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 18 | do zrobienia | – | – | – | Koło tętnicze mózgu |
| 82 | `s-tetnica-przednia-mozgu` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 19 | do zrobienia | – | – | – | Tętnica przednia mózgu – łuk dokoła ciała modzelowatego |
| 83 | `s-tetnica-srodkowa-mozgu` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 22 | do zrobienia | – | – | – | Tętnica środkowa mózgu – z głębi bruzdy bocznej na powierzchnię |
| 84 | `s-tetnica-tylna-mozgu` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 22 | do zrobienia | – | – | – | Tętnica tylna mózgu – dokoła śródmózgowia do kory wzrokowej |
| 85 | `s-obszary-tetnic-mozgu` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 18 | do zrobienia | – | – | – | Trzy tętnice na trzech powierzchniach – kto co zaopatruje |
| 86 | `s-wypustki-opony-twardej` | drogi-opony | Widok okolicy | widok w `o-zatoki-i-wypustki` | – | średnia | 17 | do zrobienia | – | – | – | Wypustki opony twardej – sierp, namiot, mniejszy sierp i przepona |
| 87 | `s-komory-uklad` | drogi-opony | Widok okolicy | widok w `o-komory-i-zbiorniki` | – | średnia | 23 | do zrobienia | – | – | – | Komory mózgowia – cztery komory i przejścia między nimi |
| 88 | `s-rdzen-w-calosci` | rdzen | Widok okolicy | widok w `o-rdzen-kregowy` | – | mała | 17 | do zrobienia | – | – | – | Rdzeń kręgowy w całości – dwa zgrubienia, stożek i nić |
| 89 | `s-neuromery-a-kregi` | rdzen | Widok okolicy | widok w `o-rdzen-kregowy` | – | średnia | 16 | do zrobienia | – | `s-ogon-konski` | `s-ogon-konski` | Neuromery a kręgi – dlaczego dolne leżą tak wysoko |
| 90 | `s-rdzen-powierzchnia` | rdzen | Widok okolicy | widok w `o-rdzen-kregowy` | – | średnia | 18 | do zrobienia | – | – | – | Powierzchnia rdzenia – bruzdy, sznury i korzenie |
| 91 | `s-mozdzek-od-gory` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | średnia | 27 | do zrobienia | – | – | – | Móżdżek od góry – płaciki, szczeliny, wcięcia |
| 92 | `s-mozdzek-od-dolu` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | średnia | 34 | do zrobienia | – | – | – | Móżdżek od dołu – robak w dolince, migdałki, kłaczki |
| 93 | `s-placiki-pary` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | średnia | 38 | do zrobienia | – | `s-platy-mozdzku` | `s-platy-mozdzku` | Rozwinięty móżdżek – płacik robaka i jego para w półkuli |
| 94 | `s-komora-czwarta-strop` | mozdzek | Widok okolicy | widok w `o-komora-czwarta` | – | średnia | 27 | do zrobienia | – | – | – | Strop komory czwartej – z czego jest uszyty |
| 95 | `s-komora-czwarta-zachylki-otwory` | mozdzek | Widok okolicy | widok w `o-komora-czwarta` | – | mała | 27 | do zrobienia | – | – | – | Zachyłki i otwory komory czwartej – którędy wypływa płyn |
| 96 | `s-dno-oka` | oko | Widok okolicy | widok w `o-galka-oczna` | – | średnia | 19 | do zrobienia | – | – | – | Dno oka – tarcza, plamka i cztery gałęzie naczyń |
| 97 | `s-miesnie-galki` | oko | Widok okolicy | widok w `o-miesnie-oka` | – | średnia | 21 | do zrobienia | – | – | – | Mięśnie oka – skąd dokąd |
| 98 | `s-tarczka` | oko | Widok okolicy | widok w `o-powieki-i-lzy` | – | średnia | 22 | do zrobienia | – | – | – | Tarczka – szkielet powieki |
| 99 | `s-kat-przysrodkowy-oka` | oko | Widok okolicy | widok w `o-powieki-i-lzy` | – | mała | 16 | do zrobienia | – | – | – | Kąt przyśrodkowy oka – fałd, mięsko, jeziorko i dwa punkty |
| 100 | `s-jama-bebenkowa-szesc-scian` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | duża | 41 | do zrobienia | – | – | – | Jama bębenkowa – pudełko o sześciu ścianach |
| 101 | `s-jama-bebenkowa-sciana-przysrodkowa` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 27 | do zrobienia | – | – | – | Ściana przyśrodkowa jamy bębenkowej – wzgórek, dwa okienka, dwie wyniosłości |
| 102 | `s-jama-bebenkowa-sciana-boczna` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 33 | do zrobienia | – | – | – | Ściana boczna jamy bębenkowej od środka |
| 103 | `s-jama-bebenkowa-przod-i-tyl` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 30 | do zrobienia | – | – | – | Ściana przednia i tylna jamy bębenkowej |
| 104 | `s-kosteczki-sluchowe` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 22 | do zrobienia | – | – | – | Młoteczek, kowadełko, strzemiączko – części |
| 105 | `s-kosteczki-stawy-i-wiezadla` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 31 | do zrobienia | – | – | – | Łańcuch kosteczek – dwa stawy i siedem umocowań |
| 106 | `s-miesnie-kosteczek` | ucho | Widok okolicy | widok w `o-jama-bebenkowa` | – | średnia | 21 | do zrobienia | – | – | – | Dwa mięśnie ucha środkowego – napinacz i strzemiączkowy |
| 107 | `s-blednik-kostny` | ucho | Widok okolicy | widok w `o-blednik` | – | średnia | 30 | do zrobienia | – | – | – | Błędnik kostny – przedsionek, trzy kanały, ślimak |
| 108 | `s-kanaly-polkoliste` | ucho | Widok okolicy | widok w `o-blednik` | – | średnia | 18 | do zrobienia | – | – | – | Trzy kanały półkoliste – trzy płaszczyzny, pięć ujść |
| 109 | `s-nerw-rdzeniowy` | obwodowy | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-przekroj-nerwu` | – | – | Nerw rdzeniowy – dwa korzenie, pień, cztery gałęzie |
| 110 | `s-splot-szyjny` | obwodowy | Splot | Splot | 2 | średnia | 30 | do zrobienia | `p-splot-szyjny` | – | – | Splot szyjny – pętle, nerwy skóry i nerwy mięśni |
| 111 | `s-splot-ramienny` | obwodowy | Splot | Splot | 3 | duża | 38 | gotowa jako wzór | – | – | – | Splot ramienny – korzenie, pnie, pęczki, nerwy |
| 112 | `s-nerwy-krotkie-ramienne` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 21 | do zrobienia | `p-dwa-neurony` | – | – | Nerwy krótkie splotu ramiennego – który do którego mięśnia |
| 113 | `s-splot-ledzwiowy` | obwodowy | Splot | Splot | 2 | średnia | 29 | do zrobienia | `p-splot-szyjny` | – | – | Splot lędźwiowy – sześć długich nerwów |
| 114 | `s-splot-krzyzowy` | obwodowy | Splot | Splot | 2 | średnia | 26 | do zrobienia | `p-splot-szyjny` | – | – | Splot krzyżowy i guziczny |
| 115 | `s-nerw-miesniowo-skorny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 7 | do zrobienia | `p-dwa-neurony` | – | – | Nerw mięśniowo-skórny |
| 116 | `s-nerw-posrodkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 19 | do zrobienia | `p-dwa-neurony` | – | – | Nerw pośrodkowy |
| 117 | `s-nerw-lokciowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-dwa-neurony` | – | – | Nerw łokciowy |
| 118 | `s-nerw-promieniowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 21 | do zrobienia | `p-dwa-neurony` | – | – | Nerw promieniowy |
| 119 | `s-nerw-udowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 17 | do zrobienia | `p-dwa-neurony` | – | – | Nerw udowy i nerw udowo-goleniowy |
| 120 | `s-nerw-zaslonowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 11 | do zrobienia | `p-dwa-neurony` | – | – | Nerw zasłonowy |
| 121 | `s-nerw-kulszowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 19 | do zrobienia | `p-dwa-neurony` | – | – | Nerw kulszowy – dwa nerwy w jednym |
| 122 | `s-nerw-piszczelowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 28 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw piszczelowy |
| 123 | `s-nerw-strzalkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 22 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw strzałkowy wspólny i nerw łydkowy |
| 124 | `s-zatoka-jamista` | obwodowy | Przekrój | Przekrój | 2 | mała | 23 | do zrobienia | `p-przekroj-nerwu` | – | – | Zatoka jamista – nerwy w ścianie i w środku |
| 125 | `s-nerw-wzrokowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 16 | do zrobienia | `p-dwa-neurony` | – | – | Nerw wzrokowy (II) – od gałki do pasma |
| 126 | `s-nerwy-galki-ocznej` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 32 | do zrobienia | `p-dwa-neurony` | – | – | Nerwy ruchowe oka (III, IV, VI) – który mięsień czyj |
| 127 | `s-nerw-trojdzielny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 46 | do zrobienia | `p-dwa-neurony` | – | – | Nerw trójdzielny (V) – trzy gałęzie na jednym rysunku |
| 128 | `s-nerw-oczny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 37 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw oczny (V1) |
| 129 | `s-nerw-szczekowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 49 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw szczękowy (V2) |
| 130 | `s-nerw-zuchwowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 55 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw żuchwowy (V3) |
| 131 | `s-nerw-twarzowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 38 | gotowa jako wzór | – | – | – | Nerw twarzowy (VII) – od pnia mózgu do mięśni wyrazowych |
| 132 | `s-nerw-jezykowo-gardlowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 30 | do zrobienia | `p-dwa-neurony` | – | – | Nerw językowo-gardłowy (IX) |
| 133 | `s-nerw-bledny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 51 | do zrobienia | `p-dwa-neurony` | – | – | Nerw błędny (X) – głowa, szyja, klatka, brzuch |
| 134 | `s-nerw-dodatkowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-dwa-neurony` | – | – | Nerw dodatkowy (XI) |
| 135 | `s-nerw-podjezykowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-dwa-neurony` | – | – | Nerw podjęzykowy (XII) |
| 136 | `s-cztery-zwoje` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 28 | do zrobienia | `p-nerw-piszczelowy` | – | – | Cztery zwoje głowy obok siebie |
| 137 | `s-zwoj-rzeskowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 13 | do zrobienia | `p-nerw-piszczelowy` | – | – | Zwój rzęskowy |
| 138 | `s-zwoj-skrzydlowo-podniebienny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 32 | do zrobienia | `p-nerw-piszczelowy` | – | – | Zwój skrzydłowo-podniebienny |
| 139 | `s-zwoj-podzuchwowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 13 | do zrobienia | `p-nerw-piszczelowy` | – | – | Zwój podżuchwowy (i podjęzykowy) |
| 140 | `s-zwoj-uszny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 20 | do zrobienia | `p-nerw-piszczelowy` | – | – | Zwój uszny |
| 141 | `s-gruczol-lzowy` | obwodowy | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-oko-autonomiczne` | – | – | Droga do gruczołu łzowego |
| 142 | `s-slinianki` | obwodowy | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-oko-autonomiczne` | – | – | Drogi do trzech ślinianek |
| 143 | `s-oko-autonomiczne` | obwodowy | Droga | Droga | 2 | średnia | 32 | do zrobienia | `p-oko-autonomiczne` | – | – | Źrenica i powieka – co zwęża, a co rozszerza |
| 144 | `s-oko-i-powieki` | obwodowy | Przekrój narządu | Przekrój narządu | 4 | średnia | 43 | do zrobienia | `p-ucho` | – | – | Oko i powieki – wszystkie nerwy naraz |
| 145 | `s-autonomiczny-przeglad` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 38 | do zrobienia | `p-nerw-piszczelowy` | – | – | Układ autonomiczny – całość na jednym rysunku |
| 146 | `s-dwa-neurony` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 16 | do zrobienia | `p-dwa-neurony` | – | – | Dwa neurony – przed zwojem i za zwojem |
| 147 | `s-galezie-laczace` | obwodowy | Droga | Droga | 2 | średnia | 21 | do zrobienia | `p-oko-autonomiczne` | – | – | Gałęzie łączące – biała wchodzi, szara wraca |
| 148 | `s-pien-wspolczulny` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 37 | do zrobienia | `p-nerw-piszczelowy` | – | – | Pień współczulny od czaszki do kości guzicznej |
| 149 | `s-wspolczulny-szyja-i-glowa` | obwodowy | Drzewko nerwu | Drzewko nerwu | 3 | duża | 48 | do zrobienia | `p-nerw-piszczelowy` | – | – | Część szyjna pnia i droga współczulna do głowy |
| 150 | `s-splot-sercowy` | obwodowy | Splot | Splot | 2 | średnia | 24 | do zrobienia | `p-splot-szyjny` | – | – | Splot sercowy – cztery źródła z góry |
| 151 | `s-splot-trzewny` | obwodowy | Splot | Splot | 3 | duża | 39 | do zrobienia | `p-splot-szyjny` | – | – | Splot trzewny – korzenie, zwoje, sploty na tętnicach |
| 152 | `s-splot-podbrzuszny-dolny` | obwodowy | Splot | Splot | 2 | średnia | 27 | do zrobienia | `p-splot-szyjny` | – | – | Splot podbrzuszny dolny – miednica męska i żeńska |
| 153 | `s-pien-w-plasterkach` | pien | Droga | Droga | 2 | średnia | 30 | do zrobienia | `p-oko-autonomiczne` | – | – | Pień w plasterkach – osiem przekrojów od dołu do góry |
| 154 | `s-przekroj-oliwki` | pien | Przekrój | Przekrój | 4 | duża | 40 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 3 – rdzeń przedłużony przez oliwki |
| 155 | `s-przekroj-mostu-dolny` | pien | Przekrój | Przekrój | 4 | duża | 37 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 4 – most na wysokości wzgórka nerwu twarzowego |
| 156 | `s-przekroj-wzgorki-gorne` | pien | Przekrój | Przekrój | 4 | duża | 31 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Przekrój 8 – śródmózgowie na wysokości wzgórków górnych |
| 157 | `s-kolano-nerwu-twarzowego` | pien | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-oko-autonomiczne` | – | – | Nerwy VI i VII w moście – włókna jednego obchodzą jądro drugiego |
| 158 | `s-jadra-ix-x-xi` | pien | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-oko-autonomiczne` | – | – | Nerwy IX, X i XI – wspólne jądra |
| 159 | `s-droga-korowo-jadrowa` | pien | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-oko-autonomiczne` | – | – | Droga korowo-jądrowa – które jądra dostają włókna z obu stron, a które z jednej |
| 160 | `s-wstegi` | pien | Droga | Droga | 2 | średnia | 32 | do zrobienia | `p-oko-autonomiczne` | – | – | Cztery wstęgi – czucie w drodze do wzgórza |
| 161 | `s-dwa-skrzyzowania` | pien | Schemat połączeń | Schemat połączeń | 2 | mała | 14 | do zrobienia | `p-slupy-jader` | – | – | Dwa skrzyżowania rdzenia przedłużonego – piramid i wstęg |
| 162 | `s-peczek-podluzny-przysrodkowy` | pien | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-oko-autonomiczne` | – | – | Pęczek podłużny przyśrodkowy – od przedsionka do mięśni oka |
| 163 | `s-jadra-przedsionkowe-polaczenia` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-slupy-jader` | – | – | Jądra przedsionkowe – cztery jądra, pięć kierunków |
| 164 | `s-istota-czarna` | pien | Schemat połączeń | Schemat połączeń | 2 | średnia | 17 | do zrobienia | `p-slupy-jader` | – | – | Istota czarna – dwie warstwy i wymiana z prążkowiem |
| 165 | `s-srodmozgowie-warstwy` | pien | Przekrój | Przekrój | 1 | mała | 16 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Śródmózgowie – z czego się składa |
| 166 | `s-hipokamp-przekroj` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 27 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Hipokamp w przekroju – kora zwinięta w literę S |
| 167 | `s-sklepienie` | kresomozgowie | Droga | Droga | 2 | średnia | 21 | do zrobienia | `p-krag-limbiczny` | – | – | Sklepienie – z hipokampa do ciała suteczkowatego |
| 168 | `s-rog-przedni` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Róg przedni – trzy ściany |
| 169 | `s-czesc-srodkowa-komory` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-komora-trzecia-strop` | – | Część środkowa komory – pięć tworów na dnie |
| 170 | `s-rog-dolny` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Róg dolny – dwie skośne ściany |
| 171 | `s-rog-tylny` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 19 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Róg tylny – ostroga ptasia i obicie |
| 172 | `s-jadra-podstawne-podzial` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-slupy-jader` | – | – | Jądra podstawne – kto z kim |
| 173 | `s-przekroj-poziomy` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 36 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój poziomy przez jądra podstawne |
| 174 | `s-przekroj-czolowy-ciala-suteczkowate` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 49 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-przekroj-czolowy-miedzymozgowia` | `s-przekroj-czolowy-miedzymozgowia` | Przekrój czołowy przez ciała suteczkowate |
| 175 | `s-przedmurze-i-torebki` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Od skorupy do wyspy – przedmurze między dwiema torebkami |
| 176 | `s-polaczenia-prazkowia` | kresomozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 28 | do zrobienia | `p-slupy-jader` | – | – | Połączenia prążkowia – obwód przez gałkę bladą i wzgórze |
| 177 | `s-uklad-pozapiramidowy` | kresomozgowie | Schemat połączeń | Schemat połączeń | 4 | średnia | 39 | do zrobienia | `p-slupy-jader` | – | – | Układ pozapiramidowy – ośrodki od kory po rdzeń kręgowy |
| 178 | `s-budowa-polkuli` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Z czego zbudowana jest półkula – kora, istota biała, jądra, komora |
| 179 | `s-trzy-rodzaje-wlokien` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Trzy rodzaje włókien – rzutowe, spoidłowe, kojarzeniowe |
| 180 | `s-torebka-wewnetrzna-drogi` | kresomozgowie | Przekrój | Przekrój | 4 | średnia | 32 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | `s-torebka-somatotopia` | – | Torebka wewnętrzna – co którędy biegnie |
| 181 | `s-torebka-somatotopia` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | `s-torebka-wewnetrzna-drogi` | – | Torebka wewnętrzna – kolejność części ciała |
| 182 | `s-miedzymozgowie-podzial` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 23 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Międzymózgowie – z czego się składa |
| 183 | `s-ciala-kolankowate` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-slupy-jader` | – | – | Ciała kolankowate – boczne dla wzroku, przyśrodkowe dla słuchu |
| 184 | `s-wzgorze-blaszki` | miedzymozgowie | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-wzgorze-blaszki` | – | – | Blaszka rdzenna dzieli wzgórze – siedem grup jąder |
| 185 | `s-wzgorze-wejscia-wyjscia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 4 | duża | 47 | do zrobienia | `p-slupy-jader` | – | – | Co dochodzi do jąder wzgórza i dokąd one wysyłają |
| 186 | `s-wzgorze-specyficzne` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 17 | do zrobienia | `p-slupy-jader` | – | – | Jądra specyficzne i niespecyficzne |
| 187 | `s-komora-trzecia-sciany` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 27 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Komora trzecia – sześć ścian |
| 188 | `s-nadwzgorze-polaczenia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 22 | do zrobienia | `p-slupy-jader` | – | – | Jądra uzdeczki – prążek rdzenny wchodzi, pęczek tyłozgięty wychodzi |
| 189 | `s-podwzgorze-podzial` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 21 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Podwzgórze – trzy odcinki od przodu do tyłu, dwie części od środka do boku |
| 190 | `s-podwzgorze-dochodzace` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 23 | do zrobienia | `p-slupy-jader` | – | – | Co dochodzi do podwzgórza |
| 191 | `s-podwzgorze-odprowadzajace` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 3 | średnia | 24 | do zrobienia | `p-slupy-jader` | – | – | Dokąd wysyła podwzgórze |
| 192 | `s-cialo-suteczkowate` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | `p-slupy-jader` | – | – | Ciało suteczkowate – sklepienie wchodzi, jeden pęczek wychodzi i dzieli się na dwa |
| 193 | `s-przysadka-plat-tylny` | miedzymozgowie | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-krag-limbiczny` | – | – | Podwzgórze i płat tylny – dwa hormony jadą włóknami |
| 194 | `s-uklad-wrotny-przysadki` | miedzymozgowie | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-krag-limbiczny` | – | – | Podwzgórze i płat przedni – hormony przez układ wrotny |
| 195 | `s-niskowzgorze` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 20 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Niskowzgórze warstwa po warstwie – między wzgórzem a odnogą mózgu |
| 196 | `s-przekroj-czolowy-miedzymozgowia` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 43 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-przekroj-czolowy-ciala-suteczkowate` | `s-przekroj-czolowy-ciala-suteczkowate` | Przekrój czołowy międzymózgowia – na wysokości ciał suteczkowatych |
| 197 | `s-drogi-rdzenia-na-przekroju` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 46 | do zrobienia | `p-wzgorze-blaszki` | – | – | Przekrój rdzenia – która droga w którym sznurze |
| 198 | `s-gdzie-krzyzuja-sie-drogi` | drogi-opony | Droga | Droga | 2 | duża | 22 | do zrobienia | `p-krag-limbiczny` | – | – | Trzy drogi, trzy miejsca skrzyżowania |
| 199 | `s-droga-rdzeniowo-wzgorzowa` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-krag-limbiczny` | – | – | Drogi rdzeniowo-wzgórzowe – ból i temperatura z boku, dotyk z przodu |
| 200 | `s-drogi-rdzeniowo-opuszkowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-krag-limbiczny` | – | – | Drogi rdzeniowo-opuszkowe – pęczek smukły i klinowaty |
| 201 | `s-drogi-rdzeniowo-mozdzkowe` | drogi-opony | Droga | Droga | 1 | średnia | 17 | do zrobienia | `p-krag-limbiczny` | – | – | Drogi rdzeniowo-móżdżkowe – tylna i przednia |
| 202 | `s-droga-czucia-z-twarzy` | drogi-opony | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Czucie z twarzy – trzy neurony nerwu trójdzielnego |
| 203 | `s-droga-wzrokowa` | drogi-opony | Droga | Droga | 2 | duża | 28 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | `s-droga-wzrokowa-uszkodzenia` | – | Droga wzrokowa – cztery neurony od siatkówki do kory |
| 204 | `s-droga-wzrokowa-uszkodzenia` | drogi-opony | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | `s-droga-wzrokowa` | – | Uszkodzona droga wzrokowa – co znika z pola widzenia |
| 205 | `s-droga-sluchowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga słuchowa – od ślimaka do zakrętów poprzecznych |
| 206 | `s-droga-smakowa` | drogi-opony | Droga | Droga | 1 | mała | 18 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga smakowa – trzy nerwy, jedno jądro |
| 207 | `s-droga-korowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 19 | gotowa jako wzór | – | – | – | Droga korowo-rdzeniowa – od kory do rogu przedniego |
| 208 | `s-dwa-neurony-ruchowe` | drogi-opony | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-krag-limbiczny` | – | – | Neuron ośrodkowy i obwodowy – dwa ogniwa ruchu dowolnego |
| 209 | `s-drogi-pozapiramidowe` | drogi-opony | Droga | Droga | 2 | średnia | 20 | do zrobienia | `p-krag-limbiczny` | – | – | Sześć dróg z pnia do rdzenia |
| 210 | `s-tetnice-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 18 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice rdzenia – krew z góry i z boków |
| 211 | `s-tetnice-mozgowia-drzewko` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice mózgowia – z dwóch źródeł do wszystkich gałęzi |
| 212 | `s-galezie-srodkowe-i-korowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 18 | do zrobienia | `p-wzgorze-blaszki` | – | – | Dwa rodzaje gałęzi – w głąb do jąder i na powierzchnię do kory |
| 213 | `s-zyly-glebokie` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 20 | do zrobienia | `p-tetnice-rdzenia` | – | – | Żyła wielka mózgu – z czego powstaje i dokąd uchodzi |
| 214 | `s-zatoki-uklad` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 22 | do zrobienia | `p-tetnice-rdzenia` | – | – | Zatoki opony twardej – grupa górna i dolna |
| 215 | `s-opony-mozgowia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-wzgorze-blaszki` | – | – | Od skóry do kory – opony na szczycie głowy |
| 216 | `s-opony-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | `p-wzgorze-blaszki` | – | – | Rdzeń w kanale kręgowym – opony i trzy przestrzenie |
| 217 | `s-krazenie-plynu` | drogi-opony | Obieg | Obieg | 4 | duża | 22 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Płyn mózgowo-rdzeniowy – od splotów do ziarnistości |
| 218 | `s-odplyw-plynu` | drogi-opony | Przekrój | Przekrój | 2 | mała | 8 | do zrobienia | `p-wzgorze-blaszki` | – | – | Trzy drogi odpływu płynu |
| 219 | `s-zbiorniki` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-wzgorze-blaszki` | – | – | Zbiorniki podpajęczynówkowe |
| 220 | `s-przekroj-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 35 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Przekrój rdzenia – rogi w środku, sznury dookoła |
| 221 | `s-jadra-rdzenia` | rdzen | Przekrój | Przekrój | 3 | średnia | 28 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Jądra rdzenia – z przodu ruch, z tyłu czucie, pośrodku narządy |
| 222 | `s-blaszki-istoty-szarej` | rdzen | Przekrój | Przekrój | 2 | mała | 24 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Dziesięć blaszek – ta sama istota szara, inny podział |
| 223 | `s-rog-boczny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 20 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Róg boczny – skąd wychodzi układ współczulny |
| 224 | `s-rdzen-na-czterech-poziomach` | rdzen | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-drogi-na-poziomach` | `s-drogi-na-poziomach` | Szyja, klatka, lędźwie, krzyż – po czym poznać poziom przekroju |
| 225 | `s-wejscie-korzenia-grzbietowego` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 22 | do zrobienia | `p-przysadka-hormony` | – | – | Dwie wiązki korzenia grzbietowego – tu rozchodzą się rodzaje czucia |
| 226 | `s-drogi-wlasne` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Drogi własne rdzenia – pas tuż przy istocie szarej |
| 227 | `s-luk-odruchowy` | rdzen | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Łuk odruchowy – prosty z dwóch neuronów, złożony z wielu |
| 228 | `s-pecherzyki-mozgowia` | rdzen | Schemat połączeń | Schemat połączeń | 3 | średnia | 27 | do zrobienia | `p-przysadka-hormony` | – | – | Trzy pęcherzyki, potem pięć – co z którego powstaje |
| 229 | `s-typy-neuronow` | rdzen | Schemat połączeń | Schemat połączeń | 3 | średnia | 20 | do zrobienia | `p-przysadka-hormony` | – | – | Typy neuronów – cztery sposoby podziału |
| 230 | `s-mozdzek-trzy-czesci` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-przysadka-hormony` | – | – | Móżdżek dawny, stary i nowy – z czym połączony i za co odpowiada |
| 231 | `s-robak-przekroj` | mozdzek | Przekrój | Przekrój | 4 | średnia | 33 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-komora-czwarta-sciany` | `s-komora-czwarta-sciany` | Drzewo życia – robak przecięty pośrodku |
| 232 | `s-jadra-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Jądra móżdżku – cztery, od boku ku środkowi |
| 233 | `s-konary-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 31 | do zrobienia | `p-przysadka-hormony` | – | – | Trzy konary móżdżku – co którym wchodzi i wychodzi |
| 234 | `s-komora-czwarta-sciany` | mozdzek | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-robak-przekroj` | `s-robak-przekroj` | Komora czwarta – namiot nad dołem równoległobocznym |
| 235 | `s-galka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-ucho` | – | – | Gałka oczna w przekroju – trzy błony i to, co w środku |
| 236 | `s-sciana-galki` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-ucho` | – | – | Ściana gałki – warstwa po warstwie, od twardówki do siatkówki |
| 237 | `s-rogowka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 18 | do zrobienia | `p-ucho` | – | – | Rogówka – pięć warstw i jej brzeg |
| 238 | `s-przedni-odcinek` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-ucho` | `s-ciecz-wodnista`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy`, `s-akomodacja` | Komory oka – co je ogranicza |
| 239 | `s-ciecz-wodnista` | oko | Obieg | Obieg | 3 | średnia | 24 | do zrobienia | `p-komora-trzecia-polaczenia` | `s-przedni-odcinek`, `s-akomodacja`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek` | Ciecz wodnista – skąd się bierze i którędy odpływa |
| 240 | `s-cialo-rzeskowe` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | `p-ucho` | – | – | Ciało rzęskowe – obrączka, wieniec i mięsień |
| 241 | `s-teczowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-teczowka` | – | – | Tęczówka – z przodu i w przekroju |
| 242 | `s-soczewka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 20 | do zrobienia | `p-teczowka` | – | – | Soczewka – powierzchnie i warstwy |
| 243 | `s-akomodacja` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-ucho` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-kat-teczowkowo-rogowkowy` | `s-przedni-odcinek`, `s-kat-teczowkowo-rogowkowy` | Patrzę daleko, patrzę blisko – jak soczewka zmienia kształt |
| 244 | `s-siatkowka-czesci` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-teczowka` | – | – | Siatkówka – część, która widzi, i część ślepa |
| 245 | `s-siatkowka-warstwy` | oko | Przekrój narządu | Przekrój narządu | 4 | duża | 23 | do zrobienia | `p-teczowka` | `s-plamka-w-przekroju` | `s-plamka-w-przekroju` | Dziesięć warstw siatkówki i trzy neurony |
| 246 | `s-ruchy-galki` | oko | Schemat połączeń | Schemat połączeń | 2 | średnia | 16 | do zrobienia | `p-przysadka-hormony` | – | – | Który mięsień w którą stronę kieruje oko |
| 247 | `s-oczodol-przekroj-czolowy` | oko | Przekrój | Przekrój | 4 | duża | 30 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Oczodół w przekroju – co nad gałką, co obok, co pod nią |
| 248 | `s-powieka-przekroj` | oko | Przekrój narządu | Przekrój narządu | 4 | średnia | 31 | do zrobienia | `p-teczowka` | – | – | Powieka w przekroju – cztery warstwy i brzeg |
| 249 | `s-spojowka` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 28 | do zrobienia | `p-ucho` | – | – | Spojówka – trzy części i worek między nimi |
| 250 | `s-droga-lez` | oko | Obieg | Obieg | 3 | średnia | 25 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Droga łez – z gruczołu do nosa |
| 251 | `s-naczynia-galki` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 24 | do zrobienia | `p-tetnice-rdzenia` | – | – | Naczynia gałki ocznej – dwa osobne układy |
| 252 | `s-nerwy-w-galce` | oko | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-przysadka-hormony` | – | – | Nerwy w gałce ocznej – czucie, zwężanie, rozszerzanie |
| 253 | `s-ucho-przekroj` | ucho | Przekrój narządu | Przekrój narządu | 4 | duża | 30 | do zrobienia | `p-teczowka` | – | – | Ucho w przekroju czołowym – zewnętrzne, środkowe, wewnętrzne |
| 254 | `s-malzowina-uszna` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 26 | do zrobienia | `p-teczowka` | – | – | Małżowina uszna od strony bocznej |
| 255 | `s-blona-bebenkowa-z-zewnatrz` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 26 | do zrobienia | `p-przewod-slimakowy` | – | – | Błona bębenkowa od zewnątrz – części, ćwiartki, co prześwieca |
| 256 | `s-blona-bebenkowa-warstwy` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 18 | do zrobienia | `p-przewod-slimakowy` | – | – | Trzy warstwy błony bębenkowej i dwa kierunki włókien |
| 257 | `s-jama-bebenkowa-strop-i-dno` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 23 | do zrobienia | `p-przewod-slimakowy` | – | – | Strop i dno jamy bębenkowej – mózg nad, żyła pod |
| 258 | `s-splot-bebenkowy` | ucho | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw bębenkowy i splot na wzgórku – czucie jamy bębenkowej |
| 259 | `s-trabka-sluchowa` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 20 | do zrobienia | `p-teczowka` | `s-trabka-sluchowa-miesnie` | – | Trąbka słuchowa – od jamy bębenkowej do gardła |
| 260 | `s-trabka-sluchowa-miesnie` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-teczowka` | `s-trabka-sluchowa` | – | Kto otwiera trąbkę słuchową |
| 261 | `s-dno-przewodu-sluchowego-wewnetrznego` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 24 | do zrobienia | `p-przewod-slimakowy` | – | – | Dno przewodu słuchowego wewnętrznego – cztery pola i otwór pojedynczy |
| 262 | `s-blednik-bloniasty` | ucho | Przekrój narządu | Przekrój narządu | 4 | średnia | 29 | do zrobienia | `p-teczowka` | – | – | Błędnik błoniasty – części i połączenia |
| 263 | `s-srodchlonka-i-przychlonka` | ucho | Obieg | Obieg | 3 | średnia | 27 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Śródchłonka i przychłonka – gdzie są, skąd, dokąd |
| 264 | `s-plamki-i-grzebienie` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-teczowka` | – | – | Plamki i grzebienie – pięć czujników równowagi |
| 265 | `s-slimak-przekroj` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 26 | do zrobienia | `p-przewod-slimakowy` | – | – | Ślimak przecięty wzdłuż osi |
| 266 | `s-przewod-slimakowy` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 27 | do zrobienia | `p-przewod-slimakowy` | – | – | Jeden zakręt ślimaka – trójkąt przewodu ślimakowego |
| 267 | `s-receptory-skory` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-wrzeciono-miesniowe` | `s-skora-warstwy` | `s-skora-warstwy` | Receptory skóry – co leży w której warstwie |
| 268 | `s-czucie-glebokie` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Czucie głębokie – gdzie leżą receptory |
| 269 | `s-wrzeciono-miesniowe` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | mała | 11 | do zrobienia | `p-wrzeciono-miesniowe` | `s-petla-gamma` | – | Wrzeciono mięśniowe i wrzeciono ścięgna |
| 270 | `s-brodawki-jezyka` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | średnia | 12 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Brodawki języka – które mają kubki i gdzie |
| 271 | `s-kubek-smakowy` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | mała | 9 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Kubek smakowy – od otworka do włókna nerwu |
| 272 | `s-okolica-wechowa` | smak-wech | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Okolica węchowa – od śluzu przez blaszkę sitową do opuszki |
| 273 | `s-skora-warstwy` | skora | Przekrój narządu | Przekrój narządu | 4 | średnia | 29 | do zrobienia | `p-wrzeciono-miesniowe` | `s-receptory-skory` | `s-receptory-skory`, `s-skora-naczynia`, `s-wlos-przekroj`, `s-gruczoly-skory`, `s-skora-dwa-typy` | Skóra w przekroju – naskórek, skóra właściwa, tkanka podskórna |

### Fala 2 (193)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 274 | `o-nos-i-podniebienie` | obwodowy | Okolica 3D | 3d | 1 | mała | 31 | jest w postaci podstawowej | – | – | – | Jama nosowa i podniebienie |
| 275 | `o-kosc-skroniowa` | obwodowy | Okolica 3D | 3d | 4 | duża | 50 | jest w postaci podstawowej | – | `o-ucho`, `o-jama-bebenkowa`, `o-blednik`, `o-trabka-sluchowa` | `o-jama-bebenkowa`, `o-blednik`, `o-ucho` | Kość skroniowa – nerwy VII i VIII, jama bębenkowa |
| 276 | `o-reka` | obwodowy | Okolica 3D | 3d | 2 | średnia | 38 | jest w postaci podstawowej | – | – | – | Ręka |
| 277 | `o-tulow` | obwodowy | Okolica 3D | 3d | 4 | średnia | 44 | jest w postaci podstawowej | – | – | `o-rdzen-kregowy` | Tułów – nerwy rdzeniowe, międzyżebrowe i grzbiet |
| 278 | `o-miednica-i-krocze` | obwodowy | Okolica 3D | 3d | 4 | duża | 55 | jest w postaci podstawowej | – | – | – | Miednica i krocze – nerw sromowy i splot podbrzuszny dolny |
| 279 | `o-stopa` | obwodowy | Okolica 3D | 3d | 1 | mała | 28 | jest w postaci podstawowej | – | – | – | Stopa |
| 280 | `o-uklad-autonomiczny` | obwodowy | Okolica 3D | 3d | 2 | średnia | 52 | jest w postaci podstawowej | – | – | – | Układ autonomiczny – pień współczulny i sploty od szyi do miednicy |
| 281 | `o-wyspa` | kresomozgowie | Okolica 3D | 3d | 2 | średnia | 29 | do zrobienia | – | – | – | Wyspa i wieczka – bruzda boczna otwarta |
| 282 | `o-wlokna-polkul` | kresomozgowie | Okolica 3D | 3d | 4 | duża | 60 | do zrobienia | – | – | – | Istota biała – ciało modzelowate, spoidła i pęczki włókien |
| 283 | `o-komora-trzecia` | miedzymozgowie | Okolica 3D | 3d | 3 | mała | 49 | do zrobienia | – | – | – | Komora trzecia i nadwzgórze |
| 284 | `o-zyly-mozgowia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 42 | do zrobienia | – | – | – | Żyły mózgowia – głębokie, powierzchowne i żyły móżdżku |
| 285 | `o-opony-i-naczynia-rdzenia` | drogi-opony | Okolica 3D | 3d | 4 | średnia | 42 | do zrobienia | – | – | `o-rdzen-kregowy` | Rdzeń w kanale kręgowym – opony, tętnice i żyły |
| 286 | `o-komory-i-zbiorniki` | drogi-opony | Okolica 3D | 3d | 2 | średnia | 40 | do zrobienia | – | – | – | Komory, zbiorniki i droga płynu w przezroczystej głowie |
| 287 | `o-drogi-dlugie` | drogi-opony | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | – | `o-rdzen-kregowy` | Drogi nerwowe w szklanym mózgowiu i rdzeniu – po jednej |
| 288 | `o-drogi-zmyslow` | drogi-opony | Okolica 3D | 3d | 1 | mała | 30 | do zrobienia | – | – | – | Droga wzrokowa i słuchowa w szklanym mózgowiu |
| 289 | `o-wnetrze-rdzenia` | rdzen | Okolica 3D | 3d | 4 | duża | 55 | do zrobienia | – | – | `o-rdzen-kregowy` | Wnętrze rdzenia – słupy istoty szarej i drogi własne |
| 290 | `o-mozdzek-wnetrze` | mozdzek | Okolica 3D | 3d | 2 | średnia | 36 | do zrobienia | – | – | – | Wnętrze móżdżku – jądra, istota biała i trzy konary |
| 291 | `o-komora-czwarta` | mozdzek | Okolica 3D | 3d | 2 | mała | 34 | do zrobienia | – | – | – | Komora czwarta i jej strop |
| 292 | `o-powieki-i-lzy` | oko | Okolica 3D | 3d | 4 | duża | 69 | do zrobienia | – | – | – | Powieki i droga łez |
| 293 | `o-trabka-sluchowa` | ucho | Okolica 3D | 3d | 2 | średnia | 26 | do zrobienia | – | `o-ucho`, `o-jama-bebenkowa`, `o-blednik`, `o-kosc-skroniowa` | `o-ucho` | Trąbka słuchowa i mięśnie, które ją otwierają |
| 294 | `o-jezyk` | smak-wech | Okolica 3D | 3d | 1 | mała | 13 | do zrobienia | – | – | – | Język – gdzie jest smak |
| 295 | `o-skora` | skora | Okolica 3D | 3d | 4 | duża | 62 | do zrobienia | – | – | – | Skóra – klocek z rozsuwanymi warstwami |
| 296 | `s-ogon-konski` | obwodowy | Widok okolicy | widok w `o-tulow` | – | mała | 20 | do zrobienia | – | `s-neuromery-a-kregi` | `s-neuromery-a-kregi` | Trzydzieści jeden par i ogon koński |
| 297 | `s-galezie-grzbietowe` | obwodowy | Widok okolicy | widok w `o-tulow` | – | średnia | 15 | do zrobienia | – | – | – | Gałęzie grzbietowe – kark, grzbiet, pośladek |
| 298 | `s-nerwy-reki` | obwodowy | Widok okolicy | widok w `o-reka` | – | duża | 37 | do zrobienia | – | – | – | Ręka – trzy nerwy i nerwy palców |
| 299 | `s-przejscia-konczyny-gornej` | obwodowy | Widok okolicy | widok w `o-splot-ramienny` | – | mała | 14 | do zrobienia | – | – | – | Kończyna górna – ciasne miejsca, przez które idą nerwy |
| 300 | `s-posladek` | obwodowy | Widok okolicy | widok w `o-splot-ledzwiowo-krzyzowy` | – | średnia | 19 | do zrobienia | – | – | – | Otwór nad- i podgruszkowy – co wychodzi na pośladek |
| 301 | `s-nerwy-stopy` | obwodowy | Widok okolicy | widok w `o-stopa` | – | średnia | 28 | do zrobienia | – | – | – | Stopa – nerwy podeszwy, grzbietu i palców |
| 302 | `s-przejscia-konczyny-dolnej` | obwodowy | Widok okolicy | widok w `o-splot-ledzwiowo-krzyzowy` | – | średnia | 24 | do zrobienia | – | – | – | Kończyna dolna – ciasne miejsca, przez które idą nerwy |
| 303 | `s-otwor-szyjny` | obwodowy | Widok okolicy | widok w `o-podstawa-czaszki` | – | średnia | 19 | do zrobienia | – | – | – | Otwór szyjny – IX z przodu, X i XI z tyłu |
| 304 | `s-miesnie-glowy-i-szyi` | obwodowy | Widok okolicy | widok w `o-twarz` | – | duża | 27 | do zrobienia | – | – | – | Mięśnie głowy i szyi w kolorach nerwów |
| 305 | `s-dermatomy` | obwodowy | Widok okolicy | widok w `o-cala-postac` | – | duża | 10 | do zrobienia | – | – | – | Dermatomy – skóra podzielona na segmenty |
| 306 | `s-pola-heada` | obwodowy | Widok okolicy | widok w `o-tulow` | – | mała | 6 | do zrobienia | – | – | – | Pola Heada – gdzie na skórze odzywa się narząd |
| 307 | `s-pien-z-boku` | pien | Widok okolicy | widok w `o-pien-mozgu` | – | średnia | 28 | do zrobienia | – | – | – | Pień z boku – od odnogi mózgu do bruzdy za oliwką |
| 308 | `s-dol-co-pod-spodem` | pien | Widok okolicy | widok w `o-dol-rownolegloboczny` | – | średnia | 26 | do zrobienia | – | – | – | Co leży pod dnem komory – pole po polu |
| 309 | `s-jadra-nerwu-okoruchowego` | pien | Widok okolicy | widok w `o-jadra-nerwow-czaszkowych` | – | średnia | 17 | do zrobienia | – | – | – | Jądra nerwu okoruchowego – która grupa komórek dla którego mięśnia |
| 310 | `s-jadra-nerwu-przedsionkowo-slimakowego` | pien | Widok okolicy | widok w `o-jadra-nerwow-czaszkowych` | – | średnia | 24 | do zrobienia | – | – | – | Jądra nerwu VIII – ślimakowe i przedsionkowe |
| 311 | `s-jadro-nerwu-podjezykowego` | pien | Widok okolicy | widok w `o-jadra-nerwow-czaszkowych` | – | średnia | 17 | do zrobienia | – | – | – | Jądro nerwu podjęzykowego i jego sąsiedzi |
| 312 | `s-osrodki-tworu-siatkowatego` | pien | Widok okolicy | widok w `o-wnetrze-pnia` | – | średnia | 16 | do zrobienia | – | – | – | Ośrodki w tworze siatkowatym – krążenie, oddech, sen, napięcie mięśni |
| 313 | `s-trzy-przekazniki` | pien | Widok okolicy | widok w `o-wnetrze-pnia` | – | średnia | 17 | do zrobienia | – | – | – | Serotonina, noradrenalina, dopamina – gdzie są komórki i dokąd wysyłają |
| 314 | `s-powierzchnie-i-brzegi` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | mała | 13 | do zrobienia | – | – | – | Półkula z trzech stron – powierzchnie, brzegi i bieguny |
| 315 | `s-plat-ciemieniowy` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | mała | 22 | do zrobienia | – | – | – | Płat ciemieniowy – zakręt zaśrodkowy i dwa płaciki |
| 316 | `s-plat-skroniowy` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | mała | 19 | do zrobienia | – | – | – | Płat skroniowy – z boku, od góry i od spodu |
| 317 | `s-plat-potyliczny` | kresomozgowie | Widok okolicy | widok w `o-polkule-z-zewnatrz` | – | mała | 17 | do zrobienia | – | – | – | Płat potyliczny – klinek, zakręt językowaty i trzy zakręty z boku |
| 318 | `s-kora-wzrokowa` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | mała | 17 | do zrobienia | – | – | – | Kora wzrokowa dokoła bruzdy ostrogowej |
| 319 | `s-kora-sluchowa` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | mała | 16 | do zrobienia | – | – | – | Kora słuchowa – zakręty ukryte w bruździe bocznej |
| 320 | `s-kora-smakowa` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | mała | 12 | do zrobienia | – | – | – | Kora smakowa – w wieczku, pod polem czucia twarzy |
| 321 | `s-mapa-pol` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | duża | 31 | do zrobienia | – | – | – | Mapa pól kory – numery i dziewięć okolic |
| 322 | `s-przegroda` | kresomozgowie | Widok okolicy | widok w `o-polkula-przysrodkowa` | – | średnia | 29 | do zrobienia | – | – | – | Przegroda – dwie blaszki między rogami przednimi |
| 323 | `s-dno-komory-bocznej` | kresomozgowie | Widok okolicy | widok w `o-komora-boczna` | – | duża | 33 | do zrobienia | – | – | – | Komory boczne od góry – po zdjęciu ciała modzelowatego |
| 324 | `s-splot-naczyniowkowy` | kresomozgowie | Widok okolicy | widok w `o-komora-boczna` | – | średnia | 26 | do zrobienia | – | – | – | Splot naczyniówkowy komory bocznej – którędy wchodzi |
| 325 | `s-spoidla` | kresomozgowie | Widok okolicy | widok w `o-wlokna-polkul` | – | średnia | 23 | do zrobienia | – | – | – | Trzy spoidła – co łączy prawą półkulę z lewą |
| 326 | `s-wzgorze-powierzchnie` | miedzymozgowie | Widok okolicy | widok w `o-miedzymozgowie` | – | mała | 21 | do zrobienia | – | – | – | Wzgórze – dwa bieguny i cztery powierzchnie |
| 327 | `s-konary-wzgorza` | miedzymozgowie | Widok okolicy | widok w `o-wzgorze` | – | średnia | 30 | do zrobienia | – | – | – | Cztery konary wzgórza – z torebki do płatów |
| 328 | `s-tetnice-miedzymozgowia` | miedzymozgowie | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 35 | do zrobienia | – | – | – | Tętnice międzymózgowia – która część z której gałęzi |
| 329 | `s-tetnice-mozdzku` | drogi-opony | Widok okolicy | widok w `o-tetnice-mozgowia` | – | średnia | 17 | do zrobienia | – | – | – | Trzy tętnice móżdżku |
| 330 | `s-zyly-powierzchowne` | drogi-opony | Widok okolicy | widok w `o-zyly-mozgowia` | – | średnia | 14 | do zrobienia | – | – | – | Żyły powierzchowne mózgu – górne, dolne i dwie zespalające |
| 331 | `s-zyla-podstawna` | drogi-opony | Widok okolicy | widok w `o-zyly-mozgowia` | – | mała | 13 | do zrobienia | – | – | – | Żyła podstawna i koło żylne mózgu |
| 332 | `s-zatoki-w-oponie` | drogi-opony | Widok okolicy | widok w `o-zatoki-i-wypustki` | – | średnia | 20 | do zrobienia | – | – | – | Zatoki na swoich miejscach – w sierpie, namiocie i na podstawie czaszki |
| 333 | `s-naczynia-opony-twardej` | drogi-opony | Widok okolicy | widok w `o-zatoki-i-wypustki` | – | średnia | 12 | do zrobienia | – | – | – | Tętnice opony twardej – trzy wejścia do czaszki |
| 334 | `s-wiezadlo-zabkowane` | drogi-opony | Widok okolicy | widok w `o-opony-i-naczynia-rdzenia` | – | mała | 12 | do zrobienia | – | – | – | Więzadło ząbkowane – jak wisi rdzeń |
| 335 | `s-osrodki-autonomiczne-rdzenia` | rdzen | Widok okolicy | widok w `o-wnetrze-rdzenia` | – | średnia | 20 | do zrobienia | – | – | – | Ośrodki autonomiczne – który segment dla którego narządu |
| 336 | `s-mozdzek-od-przodu` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | średnia | 28 | do zrobienia | – | – | – | Móżdżek od przodu, odcięty od pnia – przecięte konary i zasłony |
| 337 | `s-platy-mozdzku` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | mała | 31 | do zrobienia | – | `s-placiki-pary` | `s-placiki-pary` | Cztery płaty móżdżku – trzy trzonu i jeden osobny |
| 338 | `s-splot-komory-czwartej` | mozdzek | Widok okolicy | widok w `o-komora-czwarta` | – | mała | 18 | do zrobienia | – | – | – | Splot naczyniówkowy komory czwartej – litera T |
| 339 | `s-twardowka` | oko | Widok okolicy | widok w `o-galka-oczna` | – | mała | 20 | do zrobienia | – | – | – | Twardówka z zewnątrz – gdzie jest gruba, a gdzie ma otwory |
| 340 | `s-przyczepy-miesni` | oko | Widok okolicy | widok w `o-miesnie-oka` | – | mała | 18 | do zrobienia | – | – | – | Linie przyczepów na gałce |
| 341 | `s-rzezba-skory` | skora | Widok okolicy | widok w `o-skora` | – | średnia | 10 | do zrobienia | – | – | – | Listewki i bruzdy – skąd bierze się odcisk palca |
| 342 | `s-nerwy-miedzyzebrowe` | obwodowy | Przekrój | Przekrój | 3 | średnia | 20 | do zrobienia | `p-przekroj-nerwu` | – | – | Nerwy międzyżebrowe – między mięśniami i do skóry |
| 343 | `s-petla-szyjna` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 11 | do zrobienia | `p-dwa-neurony` | – | – | Pętla szyjna i nerw podjęzykowy |
| 344 | `s-nerw-przeponowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 12 | do zrobienia | `p-dwa-neurony` | – | – | Nerw przeponowy – od szyi do przepony |
| 345 | `s-nerw-pachowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 7 | do zrobienia | `p-dwa-neurony` | – | – | Nerw pachowy |
| 346 | `s-przekroje-konczyny-gornej` | obwodowy | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-przekroj-nerwu` | – | – | Ramię i przedramię w przekroju – gdzie leży nerw |
| 347 | `s-nerw-sromowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 18 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerw sromowy – krocze męskie i żeńskie |
| 348 | `s-przekroje-konczyny-dolnej` | obwodowy | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `p-przekroj-nerwu` | – | – | Udo i podudzie w przekroju – gdzie leży nerw |
| 349 | `s-szczelina-oczodolowa` | obwodowy | Przekrój | Przekrój | 3 | średnia | 24 | do zrobienia | `p-przekroj-nerwu` | – | – | Szczyt oczodołu – kto przez pierścień, kto obok |
| 350 | `s-nerw-twarzowy-uszkodzenia` | obwodowy | Droga | Droga | 2 | średnia | 22 | do zrobienia | `p-oko-autonomiczne` | – | – | Nerw twarzowy – gdzie uszkodzony, co przestaje działać |
| 351 | `s-nerw-przedsionkowo-slimakowy` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 29 | do zrobienia | `p-dwa-neurony` | – | – | Nerw przedsionkowo-ślimakowy (VIII) |
| 352 | `s-nerwy-krtani` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | średnia | 18 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerwy krtani – górny, wsteczny prawy i lewy |
| 353 | `s-jezyk` | obwodowy | Mapa skóry | Mapa skóry | 3 | średnia | 25 | do zrobienia | `p-jezyk` | – | – | Język – czucie, smak i ruch |
| 354 | `s-nos` | obwodowy | Mapa skóry | Mapa skóry | 4 | średnia | 30 | do zrobienia | `p-jezyk` | – | – | Jama nosowa – ściana boczna i przegroda |
| 355 | `s-zeby-dziasla-podniebienie` | obwodowy | Mapa skóry | Narząd | 4 | średnia | 31 | do zrobienia | `p-jezyk` | – | – | Zęby, dziąsła i podniebienie |
| 356 | `s-gardlo-i-podniebienie` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 20 | do zrobienia | `p-nerw-piszczelowy` | – | – | Gardło i podniebienie miękkie – splot gardłowy |
| 357 | `s-ucho` | obwodowy | Przekrój narządu | Przekrój narządu | 4 | średnia | 35 | do zrobienia | `p-ucho` | – | – | Unerwienie ucha – czyj jest który kawałek |
| 358 | `s-sploty-na-aorcie` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 24 | do zrobienia | `p-nerw-piszczelowy` | – | – | Od splotu trzewnego do miednicy |
| 359 | `s-czesc-przywspolczulna` | obwodowy | Drzewko nerwu | Drzewko nerwu | 2 | średnia | 25 | do zrobienia | `p-nerw-piszczelowy` | – | – | Część przywspółczulna – cztery nerwy głowy i kość krzyżowa |
| 360 | `s-czesc-srodscienna` | obwodowy | Przekrój | Przekrój | 2 | mała | 9 | do zrobienia | `p-przekroj-nerwu` | – | – | Część śródścienna – sploty w ścianie jelita |
| 361 | `s-pecherz-moczowy` | obwodowy | Droga | Droga | 1 | średnia | 17 | do zrobienia | `p-oko-autonomiczne` | – | – | Pęcherz moczowy – zatrzymanie i opróżnienie |
| 362 | `s-przekroj-skrzyzowanie-piramid` | pien | Przekrój | Przekrój | 2 | średnia | 23 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 1 – skrzyżowanie piramid |
| 363 | `s-przekroj-skrzyzowanie-wsteg` | pien | Przekrój | Przekrój | 2 | średnia | 27 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 2 – skrzyżowanie wstęg |
| 364 | `s-przekroj-mostu-srodkowy` | pien | Przekrój | Przekrój | 2 | średnia | 26 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 5 – most na wysokości nerwu trójdzielnego |
| 365 | `s-przekroj-wzgorki-dolne` | pien | Przekrój | Przekrój | 2 | średnia | 28 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Przekrój 7 – śródmózgowie na wysokości wzgórków dolnych |
| 366 | `s-slupy-jader` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 27 | do zrobienia | `p-slupy-jader` | – | – | Zasada układu jąder – słupy ruchowe, pas przywspółczulny i pas czuciowy |
| 367 | `s-jadro-nerwu-bloczkowego` | pien | Droga | Droga | 1 | mała | 13 | do zrobienia | `p-oko-autonomiczne` | – | – | Nerw bloczkowy – cały się krzyżuje i wychodzi z tyłu |
| 368 | `s-skrzyzowania-pnia` | pien | Droga | Droga | 2 | średnia | 24 | do zrobienia | `p-oko-autonomiczne` | – | – | Co krzyżuje się w pniu i na jakiej wysokości |
| 369 | `s-odnoga-mozgu` | pien | Przekrój | Przekrój | 2 | średnia | 16 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Odnoga mózgu – kolejność dróg |
| 370 | `s-oliwka` | pien | Przekrój | Przekrój | 3 | średnia | 21 | do zrobienia | `p-przekroj-nerwu` | – | – | Oliwka – pofałdowany woreczek i jego połączenia |
| 371 | `s-jadra-mostu` | pien | Droga | Droga | 2 | średnia | 24 | do zrobienia | `p-oko-autonomiczne` | – | – | Z kory do móżdżku – przesiadka w moście |
| 372 | `s-jadro-czerwienne` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 22 | do zrobienia | `p-slupy-jader` | – | – | Jądro czerwienne – skąd dostaje i dokąd wysyła |
| 373 | `s-wzgorki` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 27 | do zrobienia | `p-slupy-jader` | – | – | Wzgórki górne dla wzroku, dolne dla słuchu |
| 374 | `s-odruch-zrenicy` | pien | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-oko-autonomiczne` | – | – | Odruch źrenicy na światło – dlaczego zwężają się obie |
| 375 | `s-twor-siatkowaty-polaczenia` | pien | Schemat połączeń | Schemat połączeń | 3 | średnia | 23 | do zrobienia | `p-slupy-jader` | – | – | Twór siatkowaty – skąd dostaje i dokąd wysyła |
| 376 | `s-uklad-siatkowaty-pobudzajacy` | pien | Droga | Droga | 1 | mała | 14 | do zrobienia | `p-oko-autonomiczne` | – | – | Układ siatkowaty pobudzający – jak budzi się kora |
| 377 | `s-przekroj-posrodkowy` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 44 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-miedzymozgowie-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | Mózgowie przecięte pośrodku |
| 378 | `s-warstwy-kory` | kresomozgowie | Przekrój narządu | Przekrój narządu | 3 | średnia | 24 | do zrobienia | `p-ucho` | – | – | Sześć warstw kory – co która odbiera i wysyła |
| 379 | `s-droga-wechowa` | kresomozgowie | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-krag-limbiczny` | – | – | Droga węchowa – dwa neurony od nosa do kory |
| 380 | `s-krag-limbiczny` | kresomozgowie | Droga | Droga | 1 | mała | 17 | do zrobienia | `p-krag-limbiczny` | – | – | Krąg limbiczny – z hipokampa z powrotem do hipokampa |
| 381 | `s-polaczenia-hipokampa` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-slupy-jader` | – | – | Połączenia hipokampa – cztery drogi |
| 382 | `s-cialo-migdalowate` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 21 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Ciało migdałowate – dwie grupy jąder |
| 383 | `s-polaczenia-ciala-migdalowatego` | kresomozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-slupy-jader` | – | – | Połączenia ciała migdałowatego |
| 384 | `s-przekroj-czolowy-skrzyzowanie` | kresomozgowie | Przekrój | Przekrój | 4 | duża | 34 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez skrzyżowanie wzrokowe i spoidło przednie |
| 385 | `s-przekroj-czolowy-rogi-przednie` | kresomozgowie | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przekrój czołowy przez rogi przednie |
| 386 | `s-unaczynienie-jader-i-torebki` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 19 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Kto zaopatruje jądra podstawne i torebkę wewnętrzną |
| 387 | `s-promienistosci` | kresomozgowie | Droga | Droga | 2 | średnia | 25 | do zrobienia | `p-krag-limbiczny` | – | – | Promienistość wzrokowa i słuchowa – od ciał kolankowatych do kory |
| 388 | `s-kolankowate-warstwy` | miedzymozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 9 | do zrobienia | `p-ucho` | – | – | Sześć warstw ciała kolankowatego bocznego – które oko do której |
| 389 | `s-wzgorze-trzy-przekroje` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 24 | do zrobienia | `p-wzgorze-blaszki` | – | – | Wzgórze w trzech przekrojach czołowych – przód, środek, tył |
| 390 | `s-wzgorze-czucie` | miedzymozgowie | Droga | Droga | 1 | średnia | 15 | do zrobienia | `p-krag-limbiczny` | – | – | Czucie całego ciała we wzgórzu – twarz przyśrodkowo, noga bocznie |
| 391 | `s-wzgorze-ruch` | miedzymozgowie | Droga | Droga | 1 | średnia | 18 | do zrobienia | `p-krag-limbiczny` | – | – | Ruch przez wzgórze – z gałki bladej i z móżdżku |
| 392 | `s-komora-trzecia-polaczenia` | miedzymozgowie | Obieg | Obieg | 2 | mała | 13 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Skąd płyn wpływa do komory trzeciej i dokąd wypływa |
| 393 | `s-komora-trzecia-strop` | miedzymozgowie | Przekrój | Przekrój | 3 | średnia | 25 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-czesc-srodkowa-komory` | – | Strop komory trzeciej – tkanka naczyniówkowa i splot |
| 394 | `s-szyszynka` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Szyszynka z bliska – na czym wisi |
| 395 | `s-przysadka-budowa` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przysadka – dwa płaty z dwóch zawiązków |
| 396 | `s-przysadka-hormony` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 9 | do zrobienia | `p-przysadka-hormony` | – | – | Hormony przysadki – który płat, co pobudza, co go hamuje |
| 397 | `s-przysadka-sasiedztwo` | miedzymozgowie | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Przysadka w siodle tureckim – kto leży dookoła |
| 398 | `s-niskowzgorzowe-polaczenia` | miedzymozgowie | Schemat połączeń | Schemat połączeń | 2 | mała | 16 | do zrobienia | `p-przysadka-hormony` | – | – | Jądro niskowzgórzowe – z kim jest połączone |
| 399 | `s-pola-forela` | miedzymozgowie | Droga | Droga | 1 | mała | 15 | do zrobienia | `p-krag-limbiczny` | – | – | Pola Forela – jak włókna z gałki bladej skręcają do wzgórza |
| 400 | `s-przekroj-czolowy-guz` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 29 | do zrobienia | `p-wzgorze-blaszki` | – | – | Przekrój czołowy przez guz popielaty – jądra podwzgórza dookoła komory |
| 401 | `s-miedzymozgowie-przekroj-posrodkowy` | miedzymozgowie | Przekrój | Przekrój | 4 | duża | 37 | do zrobienia | `p-zespoly-uszkodzen-pnia` | `s-przekroj-posrodkowy` | `s-przekroj-posrodkowy` | Międzymózgowie w przekroju pośrodkowym – wszystko z bliska |
| 402 | `s-somatotopia-rdzenia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | `p-wzgorze-blaszki` | – | – | Kto leży na brzegu – kolejność części ciała w drogach rdzenia |
| 403 | `s-droga-wzrokowa-odwzorowanie` | drogi-opony | Droga | Droga | 1 | średnia | 13 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Cztery ćwiartki siatkówki – gdzie są w nerwie, paśmie, ciele kolankowatym i korze |
| 404 | `s-wzrokowe-drogi-odruchowe` | drogi-opony | Droga | Droga | 2 | średnia | 19 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Odgałęzienia drogi wzrokowej – cztery drogi, które nie idą do kory |
| 405 | `s-droga-przedsionkowa` | drogi-opony | Droga | Droga | 2 | średnia | 26 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga przedsionkowa – od błędnika w pięć stron |
| 406 | `s-wspolna-droga-koncowa` | drogi-opony | Schemat połączeń | Schemat połączeń | 2 | mała | 18 | do zrobienia | `p-przysadka-hormony` | – | – | Wspólna droga końcowa – wszystkie rozkazy przez jedną komórkę |
| 407 | `s-droga-czerwienno-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga czerwienno-rdzeniowa |
| 408 | `s-drogi-siatkowo-rdzeniowe` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Drogi siatkowo-rdzeniowe – jedna pobudza, druga hamuje |
| 409 | `s-droga-przedsionkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 11 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga przedsionkowo-rdzeniowa – prostowniki po tej samej stronie |
| 410 | `s-tetnice-rdzenia-przekroj` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-wzgorze-blaszki` | – | – | Wnętrze rdzenia – gałęzie środkowe i obwodowe |
| 411 | `s-zyly-rdzenia` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 13 | do zrobienia | `p-tetnice-rdzenia` | – | – | Żyły rdzenia – z istoty szarej do splotów w kanale |
| 412 | `s-odplyw-zylny` | drogi-opony | Obieg | Obieg | 2 | średnia | 17 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Od kory do żyły szyjnej – którędy wraca krew |
| 413 | `s-splyw-zatok` | drogi-opony | Drzewko naczyń | Drzewko naczyń | 2 | mała | 8 | do zrobienia | `p-tetnice-rdzenia` | – | – | Spływ zatok – co wpada, co wypada |
| 414 | `s-ziarnistosci` | drogi-opony | Przekrój | Przekrój | 2 | mała | 10 | do zrobienia | `p-wzgorze-blaszki` | – | – | Ziarnistość pajęczynówki z bliska – cztery warstwy |
| 415 | `s-worek-oponowy` | drogi-opony | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-wzgorze-blaszki` | – | – | Dolny koniec – gdzie kończy się rdzeń, gdzie worek |
| 416 | `s-naklucia` | drogi-opony | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-wzgorze-blaszki` | – | – | Dwa nakłucia – lędźwiowe i podpotyliczne, warstwa po warstwie |
| 417 | `s-przestrzenie-okolonaczyniowe` | drogi-opony | Przekrój | Przekrój | 2 | mała | 7 | do zrobienia | `p-wzgorze-blaszki` | – | – | Naczynie wchodzi do mózgu – płaszcz z płynu dokoła tętniczki |
| 418 | `s-sploty-naczyniowkowe` | drogi-opony | Przekrój | Przekrój | 3 | średnia | 19 | do zrobienia | `p-wzgorze-blaszki` | – | – | Sploty naczyniówkowe – w których komorach i z czego zbudowane |
| 419 | `s-jadra-rogu-przedniego` | rdzen | Przekrój | Przekrój | 2 | średnia | 13 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Róg przedni w pięciu segmentach – gdzie leżą komórki dla ręki i nogi |
| 420 | `s-rog-tylny-rdzenia` | rdzen | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Róg tylny z bliska – warstwa po warstwie |
| 421 | `s-komorki-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 15 | do zrobienia | `p-przysadka-hormony` | – | – | Trzy rodzaje komórek rdzenia – dokąd idzie ich akson |
| 422 | `s-uklad-wlasny-rdzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | `p-przysadka-hormony` | – | – | Układ własny – jak jeden korzeń porusza kilka segmentów |
| 423 | `s-podzial-ukladu-nerwowego` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 19 | do zrobienia | `p-przysadka-hormony` | – | – | Podział układu nerwowego – ośrodkowy, obwodowy, autonomiczny |
| 424 | `s-od-jadra-do-drogi` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 12 | do zrobienia | `p-przysadka-hormony` | – | – | Jądro, pole, blaszka, pęczek, droga – co jest czym |
| 425 | `s-mozdzek-polozenie` | mozdzek | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Móżdżek w tylnym dole czaszki – co go otacza |
| 426 | `s-trzy-pasy-mozdzku` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 25 | do zrobienia | `p-przysadka-hormony` | – | – | Trzy pasy kory – każdy ma swoje jądro i swój cel |
| 427 | `s-kora-mozdzku-warstwy` | mozdzek | Przekrój | Przekrój | 2 | średnia | 17 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-kora-mozdzku-obwod` | – | Kora móżdżku – trzy warstwy i ich komórki |
| 428 | `s-kora-mozdzku-obwod` | mozdzek | Schemat połączeń | Schemat połączeń | 3 | średnia | 21 | do zrobienia | `p-przysadka-hormony` | `s-kora-mozdzku-warstwy` | – | Jak działa kora móżdżku – dwa wejścia, jedno wyjście |
| 429 | `s-drogi-domozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 44 | do zrobienia | `p-przysadka-hormony` | – | – | Co wchodzi do móżdżku – siedem dróg starych, dwie nowe |
| 430 | `s-drogi-odmozdzkowe` | mozdzek | Schemat połączeń | Schemat połączeń | 4 | średnia | 29 | do zrobienia | `p-przysadka-hormony` | – | – | Co wychodzi z móżdżku – konarem dolnym i górnym |
| 431 | `s-galka-osie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-ucho` | – | – | Bieguny, równik i osie gałki |
| 432 | `s-cialo-szkliste` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-teczowka` | – | – | Ciało szkliste – do czego się przyczepia |
| 433 | `s-kat-teczowkowo-rogowkowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-ucho` | `s-przedni-odcinek`, `s-ciecz-wodnista`, `s-akomodacja` | `s-akomodacja`, `s-przedni-odcinek` | Kąt tęczówkowo-rogówkowy z bliska |
| 434 | `s-czopki-i-preciki` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 14 | do zrobienia | `p-teczowka` | – | – | Czopki i pręciki – czym się różnią i gdzie są |
| 435 | `s-plamka-w-przekroju` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-teczowka` | `s-siatkowka-warstwy` | `s-siatkowka-warstwy` | Dołek środkowy w przekroju – dlaczego widzi najostrzej |
| 436 | `s-tarcza-nerwu` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 22 | do zrobienia | `p-ucho` | – | – | Początek nerwu wzrokowego – tarcza, blaszka sitowa, pochewki |
| 437 | `s-oczodol-powiezie` | oko | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | `p-ucho` | – | – | Osłony oczodołu – okostna, przegroda, pochewka gałki i tłuszcz |
| 438 | `s-brzeg-powieki` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 22 | do zrobienia | `p-teczowka` | – | – | Brzeg powieki z bliska |
| 439 | `s-otwieranie-oka` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 20 | do zrobienia | `p-ucho` | – | – | Kto podnosi powiekę, a kto ją zamyka |
| 440 | `s-naczynia-powiek` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 20 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnice powiek i spojówki – dwa łuki i dwie grupy gałązek |
| 441 | `s-gruczol-lzowy-polozenie` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-teczowka` | – | – | Gruczoł łzowy – gdzie leży i co go dzieli |
| 442 | `s-woreczek-lzowy` | oko | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | `p-teczowka` | – | – | Kanaliki, woreczek i przewód nosowo-łzowy |
| 443 | `s-tetnica-oczna` | oko | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 26 | do zrobienia | `p-tetnice-rdzenia` | – | – | Tętnica oczna i jej gałęzie |
| 444 | `s-droga-dzwieku` | ucho | Obieg | Obieg | 3 | średnia | 27 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Jak dźwięk dochodzi do narządu spiralnego |
| 445 | `s-chrzastka-malzowiny` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 21 | do zrobienia | `p-przewod-slimakowy` | `s-miesnie-malzowiny` | `s-miesnie-malzowiny` | Chrząstka ucha z obu stron |
| 446 | `s-przewod-sluchowy-zewnetrzny` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 20 | do zrobienia | `p-przewod-slimakowy` | – | – | Przewód słuchowy zewnętrzny – dwie części, dwa zgięcia, sąsiedzi |
| 447 | `s-blona-bebenkowa-naczynia-i-nerwy` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 17 | do zrobienia | `p-przewod-slimakowy` | – | – | Błona bębenkowa – naczynia i nerwy z dwóch stron |
| 448 | `s-jama-bebenkowa-pietra` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 23 | do zrobienia | `p-przewod-slimakowy` | – | – | Trzy piętra jamy bębenkowej |
| 449 | `s-faldy-i-zachylki-jamy-bebenkowej` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 21 | do zrobienia | `p-przewod-slimakowy` | – | – | Fałdy błony śluzowej i zachyłki błony bębenkowej |
| 450 | `s-trabka-dziecko-i-dorosly` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 11 | do zrobienia | `p-przewod-slimakowy` | – | – | Trąbka słuchowa dziecka i dorosłego |
| 451 | `s-kanal-miesniowo-trabkowy` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-przewod-slimakowy` | – | – | Kanał mięśniowo-trąbkowy – dwa piętra |
| 452 | `s-jama-sutkowa` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 17 | do zrobienia | `p-przewod-slimakowy` | – | – | Jama sutkowa i komórki – sześć ścian i ich sąsiedzi |
| 453 | `s-przedsionek-blednika` | ucho | Przekrój narządu | Przekrój narządu | 3 | średnia | 25 | do zrobienia | `p-teczowka` | – | – | Przedsionek od środka – dwa zachyłki i to, co się w nim otwiera |
| 454 | `s-narzad-spiralny` | ucho | Przekrój narządu | Przekrój narządu | 4 | duża | 29 | do zrobienia | `p-przewod-slimakowy` | – | – | Narząd spiralny – komórki słuchowe i ich podpory |
| 455 | `s-tetnice-ucha` | ucho | Drzewko naczyń | Drzewko naczyń | 4 | średnia | 35 | do zrobienia | `p-tetnice-rdzenia` | – | – | Skąd krew ma ucho – trzy części, trzy zestawy tętnic |
| 456 | `s-cialka-czuciowe-z-bliska` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | średnia | 12 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Ciałka czuciowe z bliska – co jest w torebce |
| 457 | `s-zatoka-i-klebek-szyjny` | smak-wech | Przekrój narządu | Przekrój narządu | 2 | mała | 11 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Zatoka i kłębek szyjny – ciśnienie i skład krwi |
| 458 | `s-naskorek-warstwy` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 14 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Naskórek – pięć warstw od dna do powierzchni |
| 459 | `s-skora-dwa-typy` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 13 | do zrobienia | `p-wrzeciono-miesniowe` | – | `s-skora-warstwy` | Dwa typy skóry – tułów i dłoń |
| 460 | `s-skora-naczynia` | skora | Przekrój narządu | Przekrój narządu | 3 | średnia | 23 | do zrobienia | `p-wrzeciono-miesniowe` | – | `s-skora-warstwy` | Naczynia skóry – trzy piętra tętnic, dwa piętra żył |
| 461 | `s-gruczoly-skory` | skora | Przekrój narządu | Przekrój narządu | 2 | średnia | 13 | do zrobienia | `p-wrzeciono-miesniowe` | – | `s-skora-warstwy` | Trzy rodzaje gruczołów skóry – potowy, wielki kłębkowaty, łojowy |
| 462 | `s-sutek-przekroj` | skora | Przekrój narządu | Przekrój narządu | 2 | średnia | 14 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Gruczoł sutkowy – od żebra do brodawki |
| 463 | `s-sutek-naczynia` | skora | Drzewko naczyń | Drzewko naczyń | 2 | średnia | 11 | do zrobienia | `p-tetnice-rdzenia` | – | – | Sutek – trzy źródła krwi, cztery drogi chłonki |
| 464 | `s-wlos-przekroj` | skora | Przekrój narządu | Przekrój narządu | 3 | średnia | 19 | do zrobienia | `p-wrzeciono-miesniowe` | – | `s-skora-warstwy` | Włos w skórze – mieszek, gruczoł łojowy, mięsień przywłosowy |
| 465 | `s-paznokiec-przekroj` | skora | Przekrój narządu | Przekrój narządu | 2 | średnia | 16 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Paznokieć w przekroju – korzeń, podłoże, zatoka |
| 466 | `s-paznokiec-z-gory` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 9 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Paznokieć z góry – co widać na palcu |

### Fala 3 (48)

| nr | id | świat | rodzina | forma | trud | praca | struktur | stan | paczka | razem z | zależne od / wspólne z | tytuł |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 467 | `s-skora-calego-ciala` | obwodowy | Widok okolicy | widok w `o-cala-postac` | – | duża | 43 | do zrobienia | – | – | – | Skóra całego ciała – nerwy z przodu i z tyłu |
| 468 | `s-kora-nowa-stara-dawna` | kresomozgowie | Widok okolicy | widok w `o-osrodki-korowe` | – | mała | 23 | do zrobienia | – | – | – | Kora nowa, stara i dawna – gdzie która leży |
| 469 | `s-zakrety-pod-platem` | kresomozgowie | Widok okolicy | widok w `o-polkula-przysrodkowa` | – | mała | 16 | do zrobienia | – | – | – | Pod płatem ciała modzelowatego – gdzie kończy się pas dośrodkowy |
| 470 | `s-hak` | kresomozgowie | Widok okolicy | widok w `o-podstawa-mozgowia` | – | mała | 17 | do zrobienia | – | – | – | Hak zakrętu hipokampa z bliska |
| 471 | `s-narzady-podwysciolkowe` | miedzymozgowie | Widok okolicy | widok w `o-komora-trzecia` | – | mała | 9 | do zrobienia | – | – | – | Małe narządy pod wyściółką komór |
| 472 | `s-zyly-mozdzku` | drogi-opony | Widok okolicy | widok w `o-zyly-mozgowia` | – | mała | 12 | do zrobienia | – | – | – | Żyły móżdżku – trzy grupy i ich zatoki |
| 473 | `s-mozdzek-pola-czucia` | mozdzek | Widok okolicy | widok w `o-mozdzek` | – | mała | 12 | do zrobienia | – | – | – | Dwie mapy ciała na korze móżdżku |
| 474 | `s-przekroj-nerwu` | obwodowy | Przekrój | Przekrój | 2 | mała | 4 | do zrobienia | `p-przekroj-nerwu` | – | – | Nerw w przekroju – osłonki i pęczki |
| 475 | `s-nerwy-wechowe` | obwodowy | Drzewko nerwu | Drzewko nerwu | 1 | mała | 6 | do zrobienia | `p-nerw-piszczelowy` | – | – | Nerwy węchowe (I) |
| 476 | `s-opona-twarda` | obwodowy | Mapa skóry | Narząd | 2 | mała | 13 | do zrobienia | `p-jezyk` | – | – | Opona twarda – skąd ma czucie |
| 477 | `s-przepona-oplucna-otrzewna` | obwodowy | Mapa skóry | Narząd | 2 | średnia | 15 | do zrobienia | `p-jezyk` | – | – | Przepona, opłucna, osierdzie i otrzewna |
| 478 | `s-sploty-klatki` | obwodowy | Splot | Splot | 2 | średnia | 21 | do zrobienia | `p-splot-szyjny` | – | – | Splot płucny, przełykowy i aortowy |
| 479 | `s-przekroj-mostu-gorny` | pien | Przekrój | Przekrój | 2 | średnia | 20 | do zrobienia | `p-przekroj-nerwu` | – | – | Przekrój 6 – górny brzeg mostu |
| 480 | `s-z-rdzenia-do-rdzenia-przedluzonego` | pien | Przekrój | Przekrój | 3 | średnia | 23 | do zrobienia | `p-przekroj-nerwu` | – | – | Od rdzenia kręgowego do rdzenia przedłużonego – jak istota szara rozpada się na jądra |
| 481 | `s-wodociag` | pien | Przekrój | Przekrój | 2 | mała | 14 | do zrobienia | `p-przekroj-nerwu` | – | – | Wodociąg mózgu – co łączy i co leży dokoła |
| 482 | `s-pien-a-uklad-limbiczny` | pien | Schemat połączeń | Schemat połączeń | 2 | średnia | 18 | do zrobienia | `p-slupy-jader` | – | – | Śródmózgowie i układ limbiczny – co je łączy |
| 483 | `s-strefy-tetnic-pnia` | pien | Przekrój | Przekrój | 4 | średnia | 43 | do zrobienia | `p-przekroj-nerwu` | – | – | Który kawałek przekroju zaopatruje która tętnica |
| 484 | `s-zespoly-uszkodzen-pnia` | pien | Przekrój | Przekrój | 4 | duża | 31 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Uszkodzenia pnia – nerw po tej samej stronie, kończyny po przeciwnej |
| 485 | `s-zakret-i-bruzda` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 9 | do zrobienia | `p-zespoly-uszkodzen-pnia` | – | – | Zakręt i bruzda w przekroju – kora ukryta w głębi |
| 486 | `s-prazki-kory` | kresomozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 19 | do zrobienia | `p-ucho` | – | – | Prążki i promienie – włókna w korze |
| 487 | `s-opuszka-wechowa` | kresomozgowie | Przekrój narządu | Przekrój narządu | 2 | mała | 16 | do zrobienia | `p-ucho` | – | – | Opuszka węchowa – pięć warstw i kłębuszek |
| 488 | `s-srodek-polowalny` | kresomozgowie | Przekrój | Przekrój | 2 | mała | 11 | do zrobienia | `p-przekroj-czolowy-skrzyzowanie` | – | – | Środek półowalny – cięcie nad ciałem modzelowatym |
| 489 | `s-wzgorze-srodek` | miedzymozgowie | Przekrój | Przekrój | 2 | mała | 17 | do zrobienia | `p-wzgorze-blaszki` | – | – | Małe jądra: przy komorze, w blaszce i na obrzeżu |
| 490 | `s-drogi-rdzeniowe-krotsze` | drogi-opony | Droga | Droga | 1 | mała | 15 | do zrobienia | `p-krag-limbiczny` | – | – | Cztery krótsze drogi w górę – do pokrywy, tworu siatkowatego, szyi i oliwki |
| 491 | `s-droga-pokrywowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 9 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga pokrywowo-rdzeniowa |
| 492 | `s-droga-oliwkowo-rdzeniowa` | drogi-opony | Droga | Droga | 1 | mała | 10 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Droga oliwkowo-rdzeniowa i jej sąsiadka w drugą stronę |
| 493 | `s-drogi-autonomiczne` | drogi-opony | Droga | Droga | 1 | mała | 12 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Rozkazy dla narządów wewnętrznych – z pnia i podwzgórza do rdzenia |
| 494 | `s-poziom-uszkodzenia` | rdzen | Schemat połączeń | Schemat połączeń | 2 | mała | 14 | do zrobienia | `p-przysadka-hormony` | – | – | Im wyżej, tym więcej – przecięcie rdzenia na czterech wysokościach |
| 495 | `s-kanal-srodkowy` | rdzen | Przekrój | Przekrój | 2 | mała | 13 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Kanał środkowy – od komory czwartej do nici końcowej |
| 496 | `s-drogi-na-poziomach` | rdzen | Przekrój | Przekrój | 2 | średnia | 15 | do zrobienia | `p-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | `s-rdzen-na-czterech-poziomach` | Te same drogi na czterech poziomach – co ubywa ku dołowi |
| 497 | `s-wlokna-zstepujace-sznura-tylnego` | rdzen | Przekrój | Przekrój | 2 | mała | 15 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Przecinek, pasek, owal, trójkąt – włókna zstępujące sznura tylnego |
| 498 | `s-petla-gamma` | rdzen | Droga | Droga | 1 | mała | 17 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | `s-wrzeciono-miesniowe` | – | Mięsień i dwie komórki ruchowe – alfa kurczy, gamma napina czujnik |
| 499 | `s-jadro-zebate` | mozdzek | Przekrój | Przekrój | 2 | mała | 12 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Jądro zębate z bliska – woreczek z wnęką |
| 500 | `s-konar-srodkowy-peczki` | mozdzek | Schemat połączeń | Schemat połączeń | 2 | mała | 12 | do zrobienia | `p-przysadka-hormony` | – | – | Trzy pęczki konaru środkowego |
| 501 | `s-drogi-wlasne-mozdzku` | mozdzek | Przekrój | Przekrój | 2 | mała | 16 | do zrobienia | `p-rdzen-na-czterech-poziomach` | – | – | Drogi własne – włókna, które nie wychodzą z móżdżku |
| 502 | `s-plamka-slepa` | oko | Droga | Droga | 1 | mała | 8 | do zrobienia | `p-droga-oliwkowo-rdzeniowa` | – | – | Plamka ślepa – czego nie widzi jedno oko |
| 503 | `s-zyly-oczne` | oko | Drzewko naczyń | Drzewko naczyń | 2 | mała | 15 | do zrobienia | `p-tetnice-rdzenia` | – | – | Dokąd odpływa krew z oka |
| 504 | `s-miesnie-malzowiny` | ucho | Przekrój narządu | Przekrój narządu | 2 | mała | 22 | do zrobienia | `p-przewod-slimakowy` | `s-chrzastka-malzowiny` | `s-chrzastka-malzowiny` | Mięśnie i więzadła małżowiny |
| 505 | `s-blednik-na-powierzchni-piramidy` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 16 | do zrobienia | `p-przewod-slimakowy` | – | – | Gdzie błędnik widać na powierzchni kości |
| 506 | `s-slimak-rozwiniety` | ucho | Przekrój narządu | Przekrój narządu | 2 | średnia | 15 | do zrobienia | `p-przewod-slimakowy` | – | – | Ślimak rozwinięty – wysokie tony u podstawy, niskie u szczytu |
| 507 | `s-naczynia-blednika` | ucho | Drzewko naczyń | Drzewko naczyń | 3 | średnia | 27 | do zrobienia | `p-tetnice-rdzenia` | – | – | Naczynia błędnika – jedna tętnica, trzy drogi żył |
| 508 | `s-skora-bruzdy-szwy-kaletki` | skora | Mapa skóry | Mapa skóry | 2 | średnia | 14 | do zrobienia | `p-jezyk` | – | – | Nazwane miejsca skóry – bruzdy, szwy, dołek i kaletki |
| 509 | `s-linie-napiecia` | skora | Mapa skóry | Mapa skóry | 2 | mała | 6 | do zrobienia | `p-jezyk` | – | – | Linie napięcia skóry – którędy ciąć |
| 510 | `s-skora-cieplo` | skora | Obieg | Obieg | 2 | mała | 9 | do zrobienia | `p-komora-trzecia-polaczenia` | – | – | Ciepło i zimno – jak skóra przestawia krew |
| 511 | `s-gruczoly-skory-miejsca` | skora | Mapa skóry | Mapa skóry | 2 | mała | 10 | do zrobienia | `p-jezyk` | – | – | Gruczoły skóry, które mają własne nazwy – gdzie leżą |
| 512 | `s-wlos-oslonki` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 13 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Włos w poprzek – dziewięć osłonek od rdzenia do torebki |
| 513 | `s-cykl-wlosa` | skora | Przekrój narządu | Przekrój narządu | 2 | mała | 6 | do zrobienia | `p-wrzeciono-miesniowe` | – | – | Cykl włosa – wzrost, zanik, spoczynek |
| 514 | `s-wlosy-rodzaje` | skora | Mapa skóry | Mapa skóry | 2 | mała | 13 | do zrobienia | `p-jezyk` | – | – | Rodzaje włosów i kierunki, w których rosną |
