# Rewizja rejestrów i scen

Rejestry struktur i pliki scen są jednym zbiorem: każda struktura ma jeden pełny wpis, każdy odsyłacz trafia, każda scena wspólna jest opisana raz. Pilnuje tego sprawdzian – uruchamiać po każdej zmianie w `dane/rejestr_*` albo `dane/sceny_*`:

```bash
python3 narzedzia/kontrola_rejestrow.py             # 0 błędów albo lista
python3 narzedzia/kontrola_rejestrow.py --popraw    # przelicza pola wynikowe (sceny, wspolne, odsylacze, liczniki) i pliki .md
python3 narzedzia/kolejka.py                        # potem kolejka
```

## 1. Liczby

| | przed | po |
|---|---|---|
| pełne wpisy (razem z powtórkami) | 2997 | 2966 |
| struktury | 2965 | 2966 |
| identyfikatory z dwoma pełnymi wpisami | 32 | 0 |
| odsyłacze | 1111 | 1158 |
| odsyłacze do złego rejestru | 25 | 0 |
| sceny wspólne: różne fale / formy / listy bez zapowiedzi | 5 / 16 / 2 | 0 / 0 / 0 |
| schematy bez rycin i bez wyjaśnienia | 13 | 0 |

Doszła jedna struktura (`zatoka-tylna-jamy-bebenkowej`), nie wypadła żadna.

| świat | pełne wpisy | odsyłacze | okolice 3D (fale 1/2/3) | widoki | schematy (fale 1/2/3) | wycofane |
|---|---|---|---|---|---|---|
| obwodowy | 732 | 52 | 21 (14/7/0) | 10 | 78 (49/23/6) | 7 |
| pien | 242 | 137 | 5 (5/0/0) | 15 | 34 (13/15/6) | 2 |
| kresomozgowie | 377 | 101 | 9 (7/2/0) | 34 | 31 (16/11/4) | 1 |
| miedzymozgowie | 178 | 133 | 4 (3/1/0) | 12 | 30 (15/14/1) | 1 |
| drogi-opony | 285 | 291 | 7 (2/5/0) | 14 | 44 (23/17/4) | 5 |
| rdzen | 139 | 107 | 2 (1/1/0) | 4 | 21 (10/6/5) | 1 |
| mozdzek | 141 | 57 | 3 (1/2/0) | 9 | 14 (5/6/3) | 1 |
| oko | 270 | 82 | 3 (2/1/0) | 6 | 33 (18/13/2) | 1 |
| ucho | 386 | 64 | 4 (3/1/0) | 9 | 30 (14/12/4) | 2 |
| smak-wech | 71 | 112 | 1 (0/1/0) | 0 | 8 (6/2/0) | 2 |
| skora | 145 | 22 | 1 (0/1/0) | 1 | 17 (1/9/7) | 0 |
| **razem** | 2966 | 1158 | 60 (38/22/0) | 114 | 340 (170/128/42) | 23 |

Scena wspólna liczy się raz, u gospodarza.

**Ile nazw ze spisu `lacina.json` jest w atlasie** (nazwy bez powtórek w obrębie świata, razem z drugimi nazwami):

| część | świat | nazw | w atlasie |
|---|---|---|---|
| ośrodkowy | rdzeń kręgowy | 115 | 100% |
| | pień mózgu | 176 | 94,9% |
| | móżdżek | 99 | 100% |
| | międzymózgowie | 126 | 97,6% |
| | kresomózgowie | 285 | 97,2% |
| | drogi, naczynia i opony | 188 | 100% |
| obwodowy | nerwy rdzeniowe, splot szyjny i ramienny | 145 | 93,8% |
| | splot lędźwiowo-krzyżowy | 89 | 89,9% |
| | nerwy czaszkowe | 256 | 91,0% |
| | układ autonomiczny | 129 | 95,3% |
| zmysły | powłoka wspólna | 108 | 99,1% |
| | czucie, smak i węch | 21 | 95,2% |
| | ucho | 387 | 90,2% |
| | oko | 213 | 97,7% |

Razem 2225 z 2337 nazw (95,2%).

## 2. Powtórki i przeniesienia

- **25 struktur z obwodowego i pnia → pień**: jądra nerwów III–XII (17), kolano nerwu twarzowego, skrzyżowanie nerwów bloczkowych, droga korowo-jądrowa, dół międzykonarowy, wzgórek nerwu twarzowego, trójkąt nerwu podjęzykowego, bruzdy boczne przednia i tylna. To, pod którym nerwem stały w obwodowym, zostało w nowym polu `nerwy`.
- **2 struktury z obwodowego i kresomózgowia → kresomózgowie**: opuszka i pasmo węchowe. Struktura nadrzędna: węchomózgowie.
- **5 struktur z dróg i oka → oko**: fotoreceptory, komórki dwubiegunowe, komórki wzrokowo-zwojowe, pole widzenia, tętnica oczna.
- Wędzidełko zasłony rdzeniowej górnej przeszło z obwodowego do **móżdżku** (część stropu komory czwartej, bryła do zbudowania).
- Zatoka jamista przeszła z obwodowego do **dróg, naczyń i opon**: była pod „nerwami czaszkowymi”, a to zatoka opony twardej. Trzy jej ściany mają ją teraz jako strukturę nadrzędną. Okolica główna bez zmian (`o-podstawa-czaszki`).
- Zostający wpis przejął drugie nazwy, strony, kierunki, niższy poziom i stan bryły. Dodatkowo przeszły do pełnych wpisów wiadomości zapisane dotąd tylko przy cudzych odsyłaczach: strony i nazwy siatek (m.in. korzenie, zwój rdzeniowy, ogon koński, nerwy II, VII i VIII, struna bębenkowa).

**Drogi móżdżku** nie miały powtórek; podział zostaje: drogi do i z móżdżku w rejestrze móżdżku (tam opisuje je Bochenek i tam są ich schematy), rdzeniowo-móżdżkowe w rejestrze dróg (razem z innymi drogami rdzenia), oliwkowo-móżdżkowe w pniu. Nazwy zbiorcze móżdżku wskazują wszystkie.

## 3. Zgłoszone poprawki

| zgłoszenie | co zrobiono |
|---|---|
| wstęga przedsionkowa | druga nazwa drogi przedsionkowo-wzgórzowej, strona 278 |
| sznur boczny, pęczki smukły i klinowaty, bruzdy boczne i pośrednia tylna | okolica główna `o-rdzen-kregowy`; zostają też tematem `o-pien-mozgu`; w uwadze bryła osobno dla rdzenia przedłużonego i kręgowego |
| konary w bryle mostu | uwaga przy moście i trzech konarach: środkowe i górne są już w naszej bryle, dolny trzeba przedłużyć |
| zatoki międzyjamiste | strona poprawiona: t. V (dawne wydanie), s. 472; tak samo błędny tom przy zatoce jamistej |
| jądra swoiste i nieswoiste wzgórza | drugie nazwy (do szukania) jąder specyficznych i niespecyficznych |
| neurony kojarzeniowe, sploty nerwowe autonomiczne | dopisane jako drugie nazwy, ze stronami |
| droga węchowa | pierwszym neuronem są `komorki-wechowe`, także w krokach schematu |
| część większa i mniejsza nerwu trójdzielnego | siatki Z-Anatomy nazwane korzeniami to jądra: usunięte ze źródeł; część większa – bryła częściowa, mniejsza – do zbudowania |
| okolica węchowa | łacina *regio olfactoria*, druga nazwa, s. 377–378, gotowa bryła |
| nerw językowo-gardłowy | zatoka tętnicy szyjnej i kłębek szyjny na schemacie i przy gałęzi zatoki |
| pętla gamma | doszły cztery części wrzeciona mięśniowego |
| rzęsy | obie liczby rzęs dolnych (s. 559 i 349) w uwadze, bez rozstrzygania |
| zatoka tylna jamy bębenkowej | osobny mały wpis ściany tylnej z uwagą „nazwa spoza podręcznika”; to nie jest zatoka bębenkowa |
| jądra przedsionkowe z Z-Anatomy | sprawdzone: żaden wpis ich nie wskazuje, przy jądrach stoi ostrzeżenie |
| `s-ucho` | tytuł „Unerwienie ucha – czyj jest który kawałek” |
| fale `s-nerw-wzrokowy`, `s-oko-i-powieki`, `s-zatoka-jamista`, `s-ucho`, `o-nos-i-podniebienie` | przyjęta niższa |
| odsyłacze międzymózgowia do dróg, naczyń, móżdżku i rdzenia | wszystkie sprawdzone: nazwy, łacina i strony zgodne, poprawiony jeden rejestr i jedna strona |

Poza listą: sześć struktur stało w okolicach 3D, choć miały „tylko schemat” (jądro pośrednio-boczne, jądro krzyżowe przywspółczulne, droga korowo-jądrowa, pętla soczewkowa, pęczek tyłozgięty, wędzidełko) – mają teraz okolicę i stan bryły; pierścień ścięgnisty wspólny ma gotową bryłę (FJ1291), a był opisany jako samo miejsce. Tej samej struktury pod dwiema nazwami w różnych światach nie znaleziono (porównane polskie i łacińskie nazwy oraz strony).

**Ryciny.** Z 13 scen bez rycin cztery dostały numery (`s-czesc-srodscienna`, `s-narzady-dwa-uklady`, `s-tetnice-ucha`, `s-trabka-dziecko-i-dorosly`), pozostałych rycin u Bochenka nie ma. Pole `uklad_z_opisu` mówi, co trzeba złożyć z opisu – mają je 25 sceny czynne; po narysowaniu obejrzeć je uważniej.

## 4. Sceny wspólne

Opis (tytuł, forma, fala, podpisy, ryciny, uwagi) stoi u gospodarza. W pozostałych plikach ta sama treść, pole `plik_glowny` i lista `dopisane`. Przy zmianie poprawiać gospodarza, potem `--popraw`.

| scena | gospodarz | dopisuje (ile struktur) | forma | fala |
|---|---|---|---|---|
| `o-nos-i-podniebienie` | obwodowy | smak-wech (3) | 3d | 2 |
| `s-ogon-konski` | obwodowy | rdzen (6) | widok w `o-tulow` | 2 |
| `s-wyjscia-z-mozgowia` | obwodowy | pien (11) | widok w `o-podstawa-czaszki` | 1 |
| `s-jadra-nerwow-czaszkowych` | pien | obwodowy (0) | widok w `o-jadra-nerwow-czaszkowych` | 1 |
| `s-zatoka-jamista` | obwodowy | drogi-opony (12) | Przekrój | 1 |
| `s-szczelina-oczodolowa` | obwodowy | oko (9) | Przekrój | 2 |
| `s-nerw-wzrokowy` | obwodowy | oko (11) | Drzewko nerwu | 1 |
| `s-nerwy-galki-ocznej` | obwodowy | oko (10) | Drzewko nerwu | 1 |
| `s-nerw-przedsionkowo-slimakowy` | obwodowy | ucho (10) | Drzewko nerwu | 2 |
| `s-gruczol-lzowy` | obwodowy | oko (4) | Droga | 1 |
| `s-oko-autonomiczne` | obwodowy | oko (10) | Droga | 1 |
| `s-jezyk` | obwodowy | smak-wech (6) | Mapa skóry | 2 |
| `s-nos` | obwodowy | smak-wech (3) | Mapa skóry | 2 |
| `s-oko-i-powieki` | obwodowy | oko (18) | Przekrój narządu | 1 |
| `s-ucho` | obwodowy | ucho (12) | Przekrój narządu | 2 |
| `s-tetnice-pnia` | pien | drogi-opony (3) | widok w `o-tetnice-mozgowia` | 1 |
| `s-strefy-tetnic-pnia` | pien | drogi-opony (4) | Przekrój | 3 |
| `s-konary-wzgorza` | miedzymozgowie | kresomozgowie (0) | widok w `o-wzgorze` | 2 |
| `s-droga-wechowa` | kresomozgowie | drogi-opony (1) | Droga | 2 |
| `s-uklad-pozapiramidowy` | kresomozgowie | drogi-opony (9) | Schemat połączeń | 1 |
| `s-drogi-rdzenia-na-przekroju` | drogi-opony | rdzen (12) | Przekrój | 1 |
| `o-skora` | skora | smak-wech (0) | 3d | 2 |

Jedna bryła, budowana raz (pole `wspolna_bryla_z`): `o-oczodol` + `o-miesnie-oka`; `o-kosc-skroniowa` + `o-jama-bebenkowa` + `o-blednik` + `o-ucho`.

### Pary podobnych scen

Żadna para nie okazała się tą samą sceną, więc żaden identyfikator nie zniknął. „Rysować razem” = wpis w tabeli `RAZEM` w `narzedzia/kolejka.py` albo zdanie w pliku scen. `s-przekroj-czolowy-ciala-suteczkowate` i `s-przekroj-czolowy-miedzymozgowia` zostają dwiema scenami na jednej płytce: cała półkula i sam środek w większym kadrze.

| scena | scena | decyzja |
|---|---|---|
| `s-drogi-rdzenia-na-przekroju` | `s-trzy-sznury` | różne; druga to tabela – wycofana |
| `s-kora-mozdzku-warstwy` | `s-kora-mozdzku-obwod` | różne (budowa / połączenia), te same komórki – rysować razem |
| `s-jadra-nerwow-czaszkowych` | `s-jadra-tablica` | różne; druga to tabela – wycofana |
| `s-receptory-skory` | `s-receptory-co-odbieraja` | różne; druga to tabela – wycofana |
| `s-wzgorze-jadra` | `s-wzgorze-trzy-przekroje` | różne (widok całości / trzy przekroje) |
| `s-zatoki-uklad` | `s-zatoki-w-oponie` | różne (układ dopływów / położenie w czaszce) |
| `s-czesc-srodkowa-komory` | `s-komora-trzecia-strop` | różne tematy na tym samym cięciu czołowym – rysować razem |
| `s-nerw-twarzowy` | `s-nerw-twarzowy-uszkodzenia` | różne; drugi korzysta z nici gotowego pierwszego |
| `s-jadra-nerwu-trojdzielnego` | `s-droga-czucia-z-twarzy` | różne (cztery jądra / trzy neurony) |
| `s-jadra-przedsionkowe-polaczenia` | `s-droga-przedsionkowa` | różne (które jądro dokąd / cała droga od receptora) |
| `s-oko-autonomiczne` | `s-miesnie-gladkie-oka` | różne; druga to tabela – wycofana |
| `s-oczodol-przekroj-czolowy` | `s-szczelina-oczodolowa` | różne cięcia: za gałką i przez szczyt oczodołu |
| `s-torebka-wewnetrzna-czesci` | `s-torebka-somatotopia` | różne (widok sześciu części / kolejność części ciała) |
| `s-trabka-sluchowa` | `s-trabka-sluchowa-miesnie` | różne, wspólny przekrój części chrzęstnej – rysować razem |
| `s-droga-wzrokowa` | `s-droga-wzrokowa-uszkodzenia` | różne, ta sama droga z miejscami cięcia – rysować razem |
| `s-dno-przewodu-sluchowego-wewnetrznego` | `s-nerw-przedsionkowo-slimakowy` | różne (miejsce / nerw) |
| `s-przekroj-wzgorki-gorne` | `s-przekroj-wzgorki-dolne` | różne poziomy |
| `s-uklad-pozapiramidowy` | `s-piramidowe-a-pozapiramidowe` | różne; druga to tabela – wycofana |
| `s-ruchy-galki` | `s-szczelina-oczodolowa` | różne (kierunki ruchu / przejścia nerwów) |
| `s-drogi-rdzenia-na-przekroju` | `s-drogi-wlasne` | różne: długie drogi i pas dróg własnych na tej samej gotowej płytce |
| `s-droga-wzrokowa` | `s-droga-wzrokowa-odwzorowanie` | różne (przebieg / ćwiartki siatkówki) |
| `s-uklad-pozapiramidowy` | `s-drogi-pozapiramidowe` | różne (ośrodki / drogi do rdzenia) |
| `s-nerwy-galki-ocznej` | `s-ruchy-galki` | różne (nerwy / kierunki ruchu) |
| `s-przekroj-posrodkowy` | `s-miedzymozgowie-przekroj-posrodkowy` | różne kadry tego samego rysunku – rysować razem |
| `s-tetnice-pnia` | `s-tetnice-mozgowia-drzewko` | różne (widok pnia / całe drzewko) |
| `s-uklad-pozapiramidowy` | `s-wspolna-droga-koncowa` | różne |
| `s-czesc-srodkowa-komory` | `s-przekroj-czolowy-miedzymozgowia` | różne (dno komory / całe międzymózgowie) |
| `s-somatotopia-rdzenia` | `s-trzy-sznury` | różne; druga to tabela – wycofana |
| `s-tetnice-pnia` | `s-strefy-tetnic-pnia` | różne (tętnice z zewnątrz / strefy na przekrojach) |
| `s-droga-przedsionkowa` | `s-droga-przedsionkowo-rdzeniowa` | różne (całość / jedna droga) |
| `s-brodawki-jezyka` | `s-jezyk` | różne (budowa brodawek / pola nerwów) |
| `s-splot-naczyniowkowy` | `s-sploty-naczyniowkowe` | różne (komora boczna / wszystkie komory) |
| `s-torebka-wewnetrzna-czesci` | `s-torebka-wewnetrzna-drogi` | różne (widok części / drogi na przekroju) |
| `s-torebka-wewnetrzna-drogi` | `s-torebka-somatotopia` | różne, ten sam przekrój torebki – rysować razem |
| `s-drogi-rdzenia-na-przekroju` | `s-przekroj-rdzenia` | różne (drogi / rogi i sznury) na tej samej gotowej płytce |
| `s-drogi-rdzenia-na-przekroju` | `s-drogi-na-poziomach` | różne (jeden poziom / cztery poziomy) |
| `s-pien-z-boku` | `s-wyjscia-z-mozgowia` | różne widoki; para pojawiła się po uzupełnieniu listy gospodarza |
| `s-petla-gamma` | `s-wrzeciono-miesniowe` | różne (odruch / budowa), to samo wrzeciono – rysować razem |

## 5. Powierzchnie pokazuje 3D, schematy są proste

Zasada (pole `zasada` w opisie każdego pliku scen): powierzchnie, położenie i otwory pokazuje atlas 3D; schemat jest prosty i dotyczy jednej struktury albo jednej myśli; tabel do czytania nie rysujemy.

- **Widok** (114) – dawna tablica powierzchni. Lista `widoki` w pliku scen, `rodzaj: "widok"`, pole `okolica` wskazuje okolicę 3D, `podpisy` i `struktury` to jego zestaw podpisów, `styl` mówi, jak odsłonić bryły (powierzchnia / szkło / miejsca / pola). Okolica wymienia swoje widoki w polu `widoki`. Robi je autor okolicy; paczek nie mają.
- **Wycofana** (23) – tabela do czytania. Lista `wycofane`, z powodem; poza kolejką. Przywrócenie: przenieść wpis na listę `schematy` i usunąć `rodzaj` i `powod`.
- **Tabele, w których był prosty schemat** (20), zostały schematami.
- **Narządy zmysłów**: siedem plansz zostaje jako Przekrój narządu, bo w okolicy narządu jest mniej niż dwie trzecie ich struktur: `s-malzowina-uszna`, `s-chrzastka-malzowiny`, `s-miesnie-malzowiny`, `s-blona-bebenkowa-z-zewnatrz`, `s-blednik-na-powierzchni-piramidy`, `s-zatoka-i-klebek-szyjny`, `s-paznokiec-z-gory`.

### Wyjątki w ośrodkowym i obwodowym (pole `wyjatek`)

| plansza | czego nie da się pokazać w 3D |
|---|---|
| `s-przysadka-hormony` Hormony przysadki – który płat, co pobudza, co go hamuje | hormonów i sprzężenia zwrotnego nie widać na bryłach |
| `s-podzial-ukladu-nerwowego` Podział układu nerwowego – ośrodkowy, obwodowy, autonomiczny | podział na części jest umowny i nie ma jednego miejsca na postaci |
| `s-pecherzyki-mozgowia` Trzy pęcherzyki, potem pięć – co z którego powstaje | pęcherzyki są tylko u zarodka, a postać jest dorosła |
| `s-typy-neuronow` Typy neuronów – cztery sposoby podziału | kształtu pojedynczych komórek nerwowych nie widać na postaci 3D |
| `s-od-jadra-do-drogi` Jądro, pole, blaszka, pęczek, droga – co jest czym | jądro, pole, blaszka, pęczek i droga to pojęcia, nie miejsca – w 3D widać tylko ich przykłady |

### Widoki według okolicy

| okolica | fala | widoki |
|---|---|---|
| `o-podstawa-czaszki` | 1 | 3: `s-wyjscia-z-mozgowia`, `s-otwory-podstawy-czaszki`, `s-otwor-szyjny` |
| `o-splot-ramienny` | 1 | 1: `s-przejscia-konczyny-gornej` |
| `o-splot-ledzwiowo-krzyzowy` | 1 | 2: `s-posladek`, `s-przejscia-konczyny-dolnej` |
| `o-pien-mozgu` | 1 | 4: `s-pien-podzial`, `s-pien-od-przodu`, `s-pien-od-tylu`, `s-pien-z-boku` |
| `o-dol-rownolegloboczny` | 1 | 2: `s-dol-rownolegloboczny`, `s-dol-co-pod-spodem` |
| `o-jadra-nerwow-czaszkowych` | 1 | 5: `s-jadra-nerwow-czaszkowych`, `s-jadra-nerwu-trojdzielnego`, `s-jadra-nerwu-okoruchowego`, `s-jadra-nerwu-przedsionkowo-slimakowego`, `s-jadro-nerwu-podjezykowego` |
| `o-wnetrze-pnia` | 1 | 3: `s-twor-siatkowaty`, `s-osrodki-tworu-siatkowatego`, `s-trzy-przekazniki` |
| `o-polkule-z-zewnatrz` | 1 | 7: `s-platy-i-granice`, `s-powierzchnia-gorno-boczna`, `s-plat-czolowy`, `s-powierzchnie-i-brzegi`, `s-plat-ciemieniowy`, `s-plat-skroniowy`, `s-plat-potyliczny` |
| `o-polkula-przysrodkowa` | 1 | 4: `s-powierzchnia-przysrodkowa`, `s-kresomozgowie-srodkowe`, `s-przegroda`, `s-zakrety-pod-platem` |
| `o-podstawa-mozgowia` | 1 | 4: `s-powierzchnia-dolna-polkuli`, `s-podstawa-mozgowia`, `s-wechomozgowie`, `s-hak` |
| `o-osrodki-korowe` | 1 | 8: `s-osrodki-korowe`, `s-kora-ruchowa-i-czuciowa`, `s-osrodki-mowy`, `s-kora-wzrokowa`, `s-kora-sluchowa`, `s-kora-smakowa`, `s-mapa-pol`, `s-kora-nowa-stara-dawna` |
| `o-jadra-podstawne` | 1 | 2: `s-cialo-prazkowane`, `s-torebka-wewnetrzna-czesci` |
| `o-komora-boczna` | 1 | 3: `s-komora-boczna-czesci`, `s-dno-komory-bocznej`, `s-splot-naczyniowkowy` |
| `o-uklad-limbiczny` | 1 | 2: `s-uklad-limbiczny`, `s-plat-limbiczny` |
| `o-miedzymozgowie` | 1 | 3: `s-miedzymozgowie-od-dolu`, `s-miedzymozgowie-od-gory`, `s-wzgorze-powierzchnie` |
| `o-wzgorze` | 1 | 3: `s-wzgorze-jadra`, `s-wzgorze-i-kora`, `s-konary-wzgorza` |
| `o-podwzgorze` | 1 | 2: `s-podwzgorze-jadra`, `s-podwzgorze-czynnosci` |
| `o-tetnice-mozgowia` | 1 | 8: `s-tetnice-pnia`, `s-kolo-tetnicze`, `s-tetnica-przednia-mozgu`, `s-tetnica-srodkowa-mozgu`, `s-tetnica-tylna-mozgu`, `s-obszary-tetnic-mozgu`, `s-tetnice-miedzymozgowia`, `s-tetnice-mozdzku` |
| `o-zatoki-i-wypustki` | 1 | 3: `s-wypustki-opony-twardej`, `s-zatoki-w-oponie`, `s-naczynia-opony-twardej` |
| `o-rdzen-kregowy` | 1 | 3: `s-rdzen-w-calosci`, `s-neuromery-a-kregi`, `s-rdzen-powierzchnia` |
| `o-mozdzek` | 1 | 6: `s-mozdzek-od-gory`, `s-mozdzek-od-dolu`, `s-placiki-pary`, `s-mozdzek-od-przodu`, `s-platy-mozdzku`, `s-mozdzek-pola-czucia` |
| `o-galka-oczna` | 1 | 2: `s-dno-oka`, `s-twardowka` |
| `o-miesnie-oka` | 1 | 2: `s-miesnie-galki`, `s-przyczepy-miesni` |
| `o-jama-bebenkowa` | 1 | 7: `s-jama-bebenkowa-szesc-scian`, `s-jama-bebenkowa-sciana-przysrodkowa`, `s-jama-bebenkowa-sciana-boczna`, `s-jama-bebenkowa-przod-i-tyl`, `s-kosteczki-sluchowe`, `s-kosteczki-stawy-i-wiezadla`, `s-miesnie-kosteczek` |
| `o-blednik` | 1 | 2: `s-blednik-kostny`, `s-kanaly-polkoliste` |
| `o-reka` | 2 | 1: `s-nerwy-reki` |
| `o-tulow` | 2 | 2: `s-ogon-konski`, `s-galezie-grzbietowe` |
| `o-stopa` | 2 | 1: `s-nerwy-stopy` |
| `o-wyspa` | 2 | 1: `s-wyspa` |
| `o-wlokna-polkul` | 2 | 3: `s-peczki-kojarzeniowe`, `s-cialo-modzelowate`, `s-spoidla` |
| `o-komora-trzecia` | 2 | 3: `s-komora-trzecia-zachylki`, `s-nadwzgorze`, `s-narzady-podwysciolkowe` |
| `o-zyly-mozgowia` | 2 | 3: `s-zyly-powierzchowne`, `s-zyla-podstawna`, `s-zyly-mozdzku` |
| `o-opony-i-naczynia-rdzenia` | 2 | 1: `s-wiezadlo-zabkowane` |
| `o-komory-i-zbiorniki` | 2 | 1: `s-komory-uklad` |
| `o-wnetrze-rdzenia` | 2 | 1: `s-osrodki-autonomiczne-rdzenia` |
| `o-komora-czwarta` | 2 | 3: `s-komora-czwarta-strop`, `s-komora-czwarta-zachylki-otwory`, `s-splot-komory-czwartej` |
| `o-powieki-i-lzy` | 2 | 2: `s-tarczka`, `s-kat-przysrodkowy-oka` |
| `o-skora` | 2 | 1: `s-rzezba-skory` |

Najbliższa, ale nie w pełni pasująca okolica (uwaga przy widoku): `s-osrodki-autonomiczne-rdzenia`, `s-komory-uklad`, `s-tetnice-mozdzku`.

Mapy skóry i mięśni: skórę powierzchni ciała (pola nerwów, dermatomy, pola Heada) i mięśnie barwione według nerwu pokazuje postać 3D – 9 scen stało się widokami (6 ze stylem „pola”, 3 ze stylem „mięśnie według nerwu”).
Pola unerwienia w narządzie i na błonie (język, jama nosowa, zęby, opona twarda, przepona z błonami surowiczymi) zostają schematami; zostają też cztery plansze skóry, które nie są mapami unerwienia (bruzdy i kaletki, linie napięcia, gruczoły, włosy).
Po tej zmianie: 123 widoki, 331 schematów, w tym 9 z rodziny Mapa skóry (jedna paczka).

### Tabele, które zostały schematami

- `s-cztery-zwoje` → Drzewko nerwu
- `s-dwa-skrzyzowania` → Schemat połączeń
- `s-trzy-rodzaje-wlokien` → Przekrój
- `s-wzgorze-specyficzne` → Schemat połączeń
- `s-pecherzyki-mozgowia` → Schemat połączeń
- `s-typy-neuronow` → Schemat połączeń
- `s-ruchy-galki` → Schemat połączeń
- `s-wzgorki` → Schemat połączeń
- `s-przysadka-hormony` → Schemat połączeń
- `s-podzial-ukladu-nerwowego` → Schemat połączeń
- `s-od-jadra-do-drogi` → Schemat połączeń
- `s-czopki-i-preciki` → Przekrój narządu
- `s-otwieranie-oka` → Przekrój narządu
- `s-blona-bebenkowa-naczynia-i-nerwy` → Przekrój narządu
- `s-trabka-dziecko-i-dorosly` → Przekrój narządu
- `s-skora-dwa-typy` → Przekrój narządu
- `s-gruczoly-skory` → Przekrój narządu
- `s-cykl-wlosa` → Przekrój narządu
- `s-z-rdzenia-do-rdzenia-przedluzonego` → Przekrój
- `s-poziom-uszkodzenia` → Schemat połączeń

### Sceny wycofane

| scena | świat | powód |
|---|---|---|
| `s-segmenty` | obwodowy | wykres 85 struktur do przeszukiwania; segmenty są na karcie każdego nerwu i na schematach splotów |
| `s-ulozenie-reki` | obwodowy | cztery obrazki do porównywania; skutek uszkodzenia jest na karcie nerwu |
| `s-ulozenie-nogi` | obwodowy | cztery obrazki do porównywania; skutek uszkodzenia jest na karcie nerwu |
| `s-porownanie-konczyn` | obwodowy | porównanie dwóch gotowych układów: ręki i stopy |
| `s-nerwy-stawow` | obwodowy | zestawienie czterech stawów; nerwy są na kartach i w okolicach |
| `s-dwanascie-nerwow` | obwodowy | tabela do czytania; każdy nerw ma własny schemat, a wyjścia i otwory są w widokach podstawy czaszki |
| `s-narzady-dwa-uklady` | obwodowy | tabela do czytania; drogi do narządów pokazuje `s-autonomiczny-przeglad` |
| `s-jadra-tablica` | pien | tabela do czytania; jądra pokazuje widok `s-jadra-nerwow-czaszkowych` |
| `s-srodmozgowie-dwa-poziomy` | pien | powtarza dwa przekroje: `s-przekroj-wzgorki-dolne` i `s-przekroj-wzgorki-gorne` |
| `s-podzialy-kory` | kresomozgowie | pięć określeń do czytania; pola pokazuje widok `s-mapa-pol` |
| `s-wzgorze-uszkodzenie` | miedzymozgowie | tabela objawów do czytania |
| `s-podzial-drog` | drogi-opony | tabela do czytania; każda droga ma własny schemat, a grupy są w spisie |
| `s-drogi-czucia-porownanie` | drogi-opony | tabela do czytania; trzy drogi mają własne schematy |
| `s-drogi-zmyslow-porownanie` | drogi-opony | porównanie dróg, które mają własne schematy |
| `s-piramidowe-a-pozapiramidowe` | drogi-opony | tabela do czytania; oba układy obok siebie pokazuje `s-uklad-pozapiramidowy` (piramidowy cienką linią) |
| `s-opony-rdzen-a-mozgowie` | drogi-opony | tabela do czytania; różnice widać na dwóch przekrojach: `s-opony-rdzenia-przekroj` i `s-opony-mozgowia-przekroj` |
| `s-trzy-sznury` | rdzen | tabela do czytania; te same drogi na miejscu pokazuje `s-drogi-rdzenia-na-przekroju` |
| `s-mozdzek-uszkodzenie` | mozdzek | tabela objawów do czytania |
| `s-miesnie-gladkie-oka` | oko | tabela do czytania; drogi do tych mięśni pokazuje `s-oko-autonomiczne` |
| `s-okienka-ucha` | ucho | tabela do czytania; okienka widać na ścianie przyśrodkowej jamy bębenkowej (widok `s-jama-bebenkowa-sciana-przysrodkowa`) |
| `s-blednik-co-w-czym` | ucho | tabela do czytania; część kostną pokazuje widok `s-blednik-kostny`, błoniastą `s-blednik-bloniasty`, a pary są na karcie (pole „odpowiednik”) |
| `s-receptory-co-odbieraja` | smak-wech | tabela do czytania; receptory w skórze pokazuje `s-receptory-skory`, a co odbierają – karta (pole „odbiera”) |
| `s-skad-impuls` | smak-wech | tabela do czytania; każdy zmysł ma własną drogę |

**Wycofane później – zastąpione spacerem po uchu** (16 scen świata `ucho`; okolica `o-jama-bebenkowa` jest teraz spacerem, pole `spacer`): dziewięć widoków (`s-jama-bebenkowa-szesc-scian`, `s-jama-bebenkowa-sciana-przysrodkowa`, `s-jama-bebenkowa-sciana-boczna`, `s-jama-bebenkowa-przod-i-tyl`, `s-kosteczki-sluchowe`, `s-kosteczki-stawy-i-wiezadla`, `s-miesnie-kosteczek`, `s-blednik-kostny`, `s-kanaly-polkoliste`) i siedem schematów (`s-przewod-sluchowy-zewnetrzny`, `s-blona-bebenkowa-z-zewnatrz`, `s-jama-bebenkowa-strop-i-dno`, `s-jama-bebenkowa-pietra`, `s-jama-sutkowa`, `s-przedsionek-blednika`, `s-kanal-miesniowo-trabkowy`). Ich struktury są na liście spaceru.

Struktury, które stały tylko na wycofanych tabelach, mają nowe miejsce: `pola-mieloarchitektoniczne`, `pola-mielogenetyczne`, `pola-glioarchitektoniczne`, `pola-angioarchitektoniczne` → `s-mapa-pol`; `pajeczynowka-i-opona-miekka-lacznie` → `s-opony-mozgowia-przekroj`; `miesnie-wewnetrzne-galki-ocznej`, `miesnie-gladkie-oczodolu` → `s-oko-autonomiczne`; `grzebien-okienka-slimaka` → `s-jama-bebenkowa-sciana-przysrodkowa`; `miesien-gladki-strzemiaczka` → `s-kosteczki-stawy-i-wiezadla`; `wiezadla-blednika` → `s-blednik-bloniasty`.

**Co to zmienia w rejestrach.** `gdzie` wynika teraz ze scen: `3d` – okolice i widoki, `schemat` – tylko schematy, `oba`. 187 struktur, które dotąd były tylko na planszach, trafia do 3D: 135 to miejsca do podpisania na istniejących bryłach, 52 nie mają bryły (na początek wystarczy podpis). Mają uwagę „dochodzi z widoku okolicy”.

### Schematy według rodziny i fali

| rodzina | fala 1 | fala 2 | fala 3 | razem |
|---|---|---|---|---|
| Przekrój | 40 | 34 | 14 | 88 |
| Przekrój narządu | 32 | 34 | 7 | 73 |
| Droga | 26 | 19 | 6 | 51 |
| Drzewko nerwu | 31 | 9 | 1 | 41 |
| Schemat połączeń | 20 | 17 | 3 | 40 |
| Mapa skóry | 5 | 6 | 7 | 18 |
| Drzewko naczyń | 5 | 6 | 2 | 13 |
| Obieg | 4 | 3 | 1 | 8 |
| Splot | 7 | 0 | 1 | 8 |
| **razem** | 170 | 128 | 42 | 340 |

Trzy są gotowe jako wzory. Pozostałe 337 dzieli się na **20 paczek**: jedna rodzina, do 20 schematów, światy i fale mieszane, w paczce porządek według świata i stron książki.

## 6. Słowniki i pola dla silnika

Jedne słowniki dla wszystkich plików: `forma`, `rodzaj` (było 249 słów, jest 202: liczba pojedyncza, „grupa …” przy nazwach zbiorczych), `gdzie`, `model`, `model_zrodlo`, `wlokna`. Spis w `narzedzia/kontrola_rejestrow.py`; nowe słowo dopisuje się tam świadomie. Trzynaście schematów dostało inną rodzinę według propozycji z `schematy/RODZINY.md`.

`sceny` w pełnym wpisie obejmuje teraz cały atlas, a `wspolne` mówi, w których częściach jest odsyłacz.

Pola, które ma tylko część światów (każde opisane w `opis` swojego pliku):

| pole | gdzie | co z nim zrobić |
|---|---|---|
| `nerwy` | pień, móżdżek | jądro albo miejsce → nerw; na karcie odsyłacz „należy do nerwu”, a przy nerwie „jego jądra” |
| `neurony`, `ktory_neuron`, `skrzyzowanie`, `przebieg`, `przewodzi` | drogi, móżdżek (częściowo rdzeń, oko) | karta drogi: neurony po kolei, strona skrzyżowania, piętra |
| `miejsce`, `pola_kory` | kresomózgowie | ośrodek → zakręty, na których go namalować; numery pól |
| `czesci_ciala` | kresomózgowie (wpisy i sceny) | napisy w kolejności, bez postaci |
| `pietro` | pień, międzymózgowie | piętro na karcie, filtr w spisie |
| `segmenty`, `na_przekrojach`, `unerwia` | obwodowy, rdzeń | karta; `unerwia` to nazwy mięśni |
| `czesc_ucha`, `za_sciana`, `laczy`, `zamyka`, `odpowiednik` | ucho (`odpowiednik` też skóra) | odsyłacze na karcie: co za ścianą, co staw łączy, część kostna ↔ błoniasta |
| `warstwa` | oko, ucho, węch, skóra | numer warstwy w jej narządzie |
| `unerwienie`, `przyczepy`, `czynnosc` | zmysły (`przyczepy` też opony) | karta mięśnia; `unerwienie` to identyfikatory |
| `zaopatruje` | drogi i oko – słowa, ucho i skóra – identyfikatory | karta tętnicy |
| `odbiera`, `lezy_w`, `uchodzi_do` | smak i węch, skóra | karta receptora i gruczołu |
| `zawiera` | drogi, rdzeń, oko | lista „co w środku” |
| `nazwa_spoza_podrecznika` | ucho | dopisek na karcie |
| `uszkodzenia`, `ciecia`, `glebokosc`, `neuromery`, `ustawienie_modelu`, `miesnie` | sceny | bez zmian, opisane w plikach scen |
| `skr` | wszystkie oprócz pnia i obwodowego | krótki napis na rysunek |

## 7. Prośby do autorów innych plików

- **Silnik i autor mechanizmu widoków**: brać `widoki` z plików scen (`okolica`, `podpisy`, `struktury`, `styl`); przy okolicy lista identyfikatorów jest w polu `widoki`. Pole `nerwy` pokazać na karcie jądra i nerwu.
- **Schematy**: scena wspólna w `schematy/dane.mjs` bierze `tryb` od gospodarza, więc schematy wspólne ze Zmysłami trafiają tylko do trybu „uklad”; powinny być w obu (w kolejce mają `tryb: "oba"`). Na karcie zadania pokazać `uklad_z_opisu` i `wyjatek`. `RODZINY.md` opisuje jeszcze dwie rodziny tablic.
- **`BRIEF_OKOLICA.md`**: dopisać, że autor okolicy robi też jej widoki i że struktury z widoków mają w rejestrze jej okolicę.
- **`WIZJA.md`, punkt 8**: rodzina „Tablica powierzchni” nie jest już schematem.
- Do rozważenia według tej samej zasady: 18 schematów rodziny Mapa skóry – pola nerwów na skórze kończyn silnik już maluje na postaci.
