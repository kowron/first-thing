# Kontrola anatomii schematów – plik postępu

**Po przerwaniu zacznij od pierwszej pozycji bez werdyktu** (kolejność: regresja → połączenia 1–45 → drzewka 1–21 → naczynia); każda pozycja z werdyktem jest już zapisana w repozytorium razem z poprawką.

Zapis: lista i numer · schemat · werdykt (`zgodne` / `poprawione` / `nierozstrzygnięte`) · strona Bochenka · jedno zdanie. „t. IV” = ośrodkowy układ nerwowy, „t. V” = obwodowy i zmysły.

Wynik: 324 z 324 schematów mają werdykt – 274 zgodne, 44 poprawione, 6 nierozstrzygniętych. Zakres: połączenia, kolejność, unerwienie, naczynia, warstwy i podpisy porównane z tekstem; na rysunkach tkanek i przekrojach mózgowia sprawdzona kolejność i sąsiedztwo struktur, nie kształty ani proporcje.

## 0. Kontrola regresji (starsze rodziny po zmianach we wspólnym kodzie)
- Pełny przebieg `node kontrola.mjs wszystko` (bez `--szybko`, czysta kopia stanu `ba40840`): **324 z 324 bez błędów**. Uwagi, które nie są błędami: ciasne pola dotyku 12–24 px (telefon 133 schematy, pion 104, tablet 89), 48 napisów innych niż nazwa w rejestrze (przejrzane – wszystkie wskazują właściwą strukturę).
- **Po tym przebiegu wspólny kod układu się zmienił** (`0cf6031` i następne) i próba 20 schematów na stanie `c311e9b` pokazała dwa nowe błędy – patrz „Do zrobienia po kontroli”. Reszty schematów na nowym układzie nie sprawdzałem.

## Połączenia (`STAN_POLACZENIA.md`, 45 pozycji)
1. `s-slupy-jader` · zgodne · t. IV, s. 135, 171–174 · Kolejność pasów od linii pośrodkowej (tylno-przyśrodkowy, autonomiczny, przednio-boczny, bruzda graniczna, krańcowe) i dopisek „głębiej” odpowiadają tekstowi; ryciny 117–118 nie oglądałem.
2. `s-jadro-czerwienne` · zgodne · t. IV, s. 245–248 · Części, skrzyżowania i cele dróg jak w tekście; drogi czerwienno-siatkowa i czerwienno-oliwkowa słusznie od całego jądra, bo książka nie wskazuje części.
3. `s-jadra-przedsionkowe-polaczenia` · zgodne · t. IV, s. 111–112, 181–182, 249–250, 278 · Wszystkie siedem połączeń ma pokrycie w tekście; droga do wzgórza słusznie przerywana (książka: „nie stwierdzona dokładnie”), wspólny węzeł jąder III, IV i VI odpowiada zdaniu o pęczku podłużnym przyśrodkowym.
4. `s-twor-siatkowaty-polaczenia` · zgodne · t. IV, s. 168–170, 245 · Dopływy z rdzenia, kory i móżdżku oraz odpływy do rdzenia, móżdżku i w górę są w tekście; układ pobudzający przez niskowzgórze i jądra wzgórza do kory – tak jak na s. 245 (książka dodaje jeszcze układ limbiczny, czego schemat nie rysuje).
5. `s-dwa-skrzyzowania` · zgodne · t. IV, s. 105–106, 147, 151–152, 279 · Oba skrzyżowania, odsetek 80–90% i koniec wstęgi przyśrodkowej w jądrze brzusznym tylno-bocznym są w tekście; pokazanie jednej strony to wybór rysunku, nie anatomii.
6. `s-pien-a-uklad-limbiczny` · poprawione · t. IV, s. 244, 247, 292–293 · Dopisana karta pęczka przyśrodkowego przodomózgowia: włókna w obu kierunkach, wstępujące z nakrywki konarów (książka nie nazywa jądra), zstępujące z układu limbicznego, kory węchowej i przegrody; rysunek bez zmian (kreska bez grotu do pola nakrywkowego brzusznego oznacza nakrywkę). Pozostałe połączenia zgodne.
7. `s-wzgorki` · zgodne · t. IV, s. 250–254, 408 · Dopływy i odpływy obu wzgórków, ramiona i skrzyżowanie grzbietowe nakrywki jak w tekście; pasmo wzrokowe do okolicy przedpokrywowej potwierdza opis odruchu źrenicy (s. 408); jednakowa barwa wzroku i słuchu to sprawa wyglądu.
8. `s-istota-czarna` · zgodne · t. IV, s. 241–243, 383–384 · Książka wyprowadza włókna do prążkowia z „istoty czarnej” jako całości, więc kreska od całej ramki jest właściwa; dopływy (prążkowie, gałka blada, kora, jądro niskowzgórzowe) są w tekście.
9. `s-polaczenia-prazkowia` · poprawione · t. IV, s. 382–384 · Węzeł „pierwotna kora ruchowa” zmieniony na „kora ruchowa” (książka: najwięcej włókien z kory ruchowej, powrót do kory ruchowej i przedruchowej) i dopisana jego karta; włókna wzgórzowo-prążkowiowe od jąder śródblaszkowych z jądrem środkowo-pośrodkowym w grupie – zgodne z tekstem.
10. `s-polaczenia-hipokampa` · zgodne · t. IV, s. 292, 374–375 · Sklepienie zaczyna się w hipokampie i wnika do ciała suteczkowatego (grot słuszny), do jąder przednich wzgórza książka nie podaje kierunku (kreska bez grotu słuszna), aksony z przegrody kończą się w hipokampie, a sklepienie łączy hipokamp z przegrodą (oba groty do przyjęcia).
11. `s-uklad-pozapiramidowy` · poprawione · t. IV, s. 242, 247, 356, 382–383, 392 · Początek włókien do prążkowia, gałki bladej, istoty czarnej, jądra czerwiennego i tworu siatkowatego zmieniony z „kora przedruchowa” na „kora mózgu” (tyle mówi książka; korowo-siatkowa z płata czołowego, korowo-prążkowiowe najwięcej z kory ruchowej) z nową kartą; kora przedruchowa świeci teraz przez grupę, choć scena chciała jej napisu od razu – do decyzji właściciela, czy wrócić do napisu „kora przedruchowa”.
12. `s-nadwzgorze-polaczenia` · zgodne · t. IV, s. 285–286 · Pięć źródeł prążka rdzennego, włókna z gałki bladej, pęczek tyłozgięty i udział w obu spoidłach jak w tekście; wspólny węzeł „podwzgórze i pole przedwzrokowe” odpowiada zdaniu o przedniej części podwzgórza i polu przedwzrokowym.
13. `s-ciala-kolankowate` · zgodne · t. IV, s. 267, 280–281 · Korzenie pasma, oba ramiona i obie promienistości jak w tekście; książka wiąże słuch przede wszystkim z częścią drobnokomórkową – jest to w karcie, a kreski idą do całego ciała (dopuszczalne uogólnienie).

14. `s-wzgorze-wejscia-wyjscia` · zgodne · t. IV, s. 276–284 · Połączenia z korą są obustronne; karta to mówi.
15. `s-wzgorze-specyficzne` · zgodne · t. IV, s. 284 · Jądra środkowo-pośrodkowe i siatkowate słusznie bez kresek do kory.
16. `s-niskowzgorzowe-polaczenia` · zgodne · t. IV, s. 297, 383, 392.
17. `s-wspolna-droga-koncowa` · zgodne · t. IV, s. 78, 87, 90–92.
18. `s-podwzgorze-dochodzace` · zgodne · t. IV, s. 292.
19. `s-podwzgorze-odprowadzajace` · zgodne · t. IV, s. 293–294.
20. `s-przysadka-hormony` · zgodne · t. IV, s. 293–294 · Lista hormonów pobudzanych i hamowanych jak w tekście.
21. `s-typy-neuronow`, `s-podzial-ukladu-nerwowego` · zgodne · t. IV, s. 2–6, 75–76.
22. `s-wejscie-korzenia-grzbietowego` · zgodne · t. IV, s. 86–88 · Równa grubość kresek to wybór rysunku; główna część włókien idzie sznurem tylnym.
23. `s-poziom-uszkodzenia` · poprawione · t. IV, s. 66, 115; t. V, s. 91–95 · Książka ma oba zapisy: mięśnie międzyżebrowe Th1–Th12, a nerwy międzyżebrowe Th1–Th11 i podżebrowy.
24. `s-komorki-rdzenia` · zgodne · t. IV, s. 75–76.
25. `s-uklad-wlasny-rdzenia` · zgodne · t. IV, s. 87–91.
26. `s-konary-mozdzku` · zgodne · t. IV, s. 219–223.
27. `s-drogi-domozdzkowe` · zgodne · t. IV, s. 220–221 · Część włókien rdzeniowych i klinowych kończy się także w grudce.
28. `s-konar-srodkowy-peczki` · zgodne · t. IV, s. 221.
29. `s-drogi-odmozdzkowe` · poprawione · t. IV, s. 222–223, 247 · Dwie drogi wychodzące mają teraz po dwa cele. Włókna do jądra czerwiennego wychodzą z wszystkich jąder móżdżku oprócz jądra wierzchu i tak jest w podpisie.
30. `s-mozdzek-trzy-czesci` · zgodne · t. IV, s. 204, 215, 220–221.
31. `s-kora-mozdzku-obwod` · zgodne · t. IV, s. 209–214, 221–222 · Pochodzenie włókien pnących s. 212 zostawia otwarte, s. 221–222 wiąże je z oliwką.
32. `s-ruchy-galki` · zgodne · t. V, s. 570.
33. `s-nerwy-w-galce` · zgodne · t. V, s. 188–189, 271, 557.
34–38. Splot szyjny, krzyżowy, sercowy, trzewny i podbrzuszny dolny – werdykty w działach nerwów i układu autonomicznego.
39. `s-komora-trzecia-polaczenia` · zgodne · t. IV, s. 268.
40. `s-krazenie-plynu` · zgodne · t. IV, s. 228, 466, 473 · Otwory boczne prowadzą po prostu do jamy podpajęczynówkowej; kanał środkowy bywa u dorosłych zarośnięty.
41. `s-odplyw-zylny` · poprawione · t. IV, s. 440–444 · Żyły móżdżku przełączone na zatokę poprzeczną; żyły dolne mózgu wpadają też do skalistych i prostej.
42. `s-ciecz-wodnista` · zgodne · t. V, s. 545.
43. `s-droga-dzwieku` · zgodne · t. V, s. 405, 446.
44. `s-srodchlonka-i-przychlonka` · zgodne · t. V, s. 474–475.
45. `s-skora-cieplo` · poprawione · t. V, s. 326, 344–346 · Splot żylny ustawiony nad siecią tętniczą.

## Rodziny z twardymi faktami (każda pozycja, z tabelami podręcznika)

### Nerwy rdzeniowe, splot szyjny i ramienny
- `s-nerw-rdzeniowy` · zgodne · t. V, s. 10–24 · Dwa korzenie, pień i cztery gałęzie jak w tekście.
- `s-splot-szyjny` · zgodne · t. V, s. 24–36 · Pętle C1–C4, korzenie wszystkich nerwów i cele gałęzi (połączenia 34: uszny wielki przeważnie z C3, poprzeczny szyi z C3 albo z sąsiedniej pętli, nadobojczykowe C3–C4, przeponowy głównie C4 z domieszką C3 i C5) mają pokrycie w tekście.
- `s-petla-szyjna` · zgodne · t. V, s. 30–32 · Gałąź górna z C1–C2 przez nerw podjęzykowy, dolna z C2–C3 wprost ze splotu, podział mięśni jak w książce.
- `s-nerw-przeponowy` · poprawione · t. V, s. 32–36 · Do karty dopisane czucie z opłucnej, osierdzia i otrzewnej (przedtem karta mówiła tylko o ruchu); przebieg i gałęzie zgodne.
- `s-splot-ramienny` · poprawione · t. V, s. 36–46, 83–84 · Korzenie, pnie, pęczki i trzy zespoły zgodne; w kartach dopisana głowa głęboka zginacza krótkiego kciuka (n. łokciowy, wyłączona z n. pośrodkowego) i mięsień dłoniowy krótki.
- `s-nerwy-krotkie-ramienne` · zgodne · t. V, s. 40–46, 83–84 · Osiem nerwów krótkich i ich mięśnie jak w streszczeniu i tabeli (dźwigacz łopatki stoi na karcie).
- `s-nerw-pachowy` · zgodne · t. V, s. 45–46 · Otwór czworoboczny, dwa mięśnie, gałąź międzyguzkowa i skóra zgodne.
- `s-nerw-miesniowo-skorny` · zgodne · t. V, s. 47–51 · Trzy mięśnie, staw łokciowy i dwie gałęzie skórne zgodne.
- `s-nerw-posrodkowy` · zgodne · t. V, s. 51–58, 84 · Podział mięśni i palców jak w tekście; mięśnie glistowate I i II dostają gałęzie z pierwszego i drugiego nerwu wspólnego.
- `s-nerw-lokciowy` · poprawione · t. V, s. 62–66, 84 · Napis „zginacze przedramienia” był za szeroki (nerw zaopatruje tylko zginacz łokciowy nadgarstka i przyśrodkową część głębokiego palców) – zawężony; reszta zgodna.
- `s-nerw-promieniowy` · zgodne · t. V, s. 70–81, 83 · Kolejność gałęzi, bruzda i podział mięśni zgodne; nerw skórny boczny dolny ramienia rzeczywiście niestały.
- `s-przekroje-konczyny-gornej` · zgodne · t. V, s. 51–55, 62–63, 73 · Położenie nerwów względem mięśni i tętnicy ramiennej zgodne z opisem powrózka i bruzd.
- `s-nerwy-miedzyzebrowe` · zgodne · t. V, s. 89–95 · Gałęzie, mięśnie i nerw międzyżebrowo-ramienny (Th2, bywa Th3) zgodne.

### Splot lędźwiowy i krzyżowy
- `s-splot-ledzwiowy` · zgodne · t. V, s. 97–116, 146 · Korzenie sześciu nerwów długich i gałęzi krótkich zgodne z opisem nerwów (tabela na s. 146 podaje dla nerwu udowego szerszy zakres; przyjęty opis główny L2–L4).
- `s-splot-krzyzowy` · zgodne · t. V, s. 116–146 · Korzenie wszystkich gałęzi zgodne; nerw sromowy z S2–S4 (s. 142 – opis główny; przypis na s. 117 mówi o splocie sromowym z S4–S5), splot guziczny S4, S5, Co.
- `s-nerw-udowy` · zgodne · t. V, s. 105–113 · Kolejność gałęzi i nerw udowo-goleniowy zgodne.
- `s-nerw-zaslonowy` · zgodne · t. V, s. 113–116 · Gałąź przednia i tylna z właściwymi przywodzicielami; grzebieniowy słusznie tylko na karcie (gałąź niestała).
- `s-nerw-kulszowy` · zgodne · t. V, s. 121–125 · Składniki, mięśnie zginacze i głowa krótka od składnika strzałkowego zgodne.
- `s-nerw-piszczelowy` · poprawione · t. V, s. 126–134 · Gałąź powierzchowna nerwu podeszwowego bocznego wyglądała na wyłącznie skórną – dopisane na kartach mięśnie wszystkich czterech gałęzi podeszwowych.
- `s-nerw-strzalkowy` · poprawione · t. V, s. 134–142 · Dopisane, które palce zaopatruje nerw skórny grzbietowy przyśrodkowy (paluch, II i III) i pośredni (III–V); reszta zgodna.
- `s-nerw-sromowy` · poprawione · t. V, s. 142–145 · Karta mówiła o podziale tylko na nerwy krocza; książka dzieli go na nerwy kroczowe i nerw grzbietowy prącia (łechtaczki), który ma też własne mięśnie – dopisane.
- `s-przekroje-konczyny-dolnej` · zgodne · t. V, s. 107–114, 120–127 · Położenie nerwów między warstwami przywodzicieli i zginaczy zgodne.

### Nerwy czaszkowe i zwoje głowy (z tabelą t. V, s. 244–246)
- `s-nerwy-wechowe` · zgodne · t. V, s. 165–168 · Liczba nerwów, blaszka sitowa i opuszka jak w tekście.
- `s-nerw-wzrokowy` · zgodne · t. V, s. 168–170 · Cztery odcinki z długościami, tętnica oczna poniżej i bocznie, częściowe skrzyżowanie.
- `s-nerwy-galki-ocznej` · poprawione · t. V, s. 173–180 · Mięśnie, jądra i porażenia zgodne; na kartach dopisane, że III i VI przechodzą przez pierścień ścięgnisty, a IV obok niego, i że VI biegnie wewnątrz zatoki jamistej (rysunek pokazywał pierścień tylko przy III).
- `s-szczelina-oczodolowa` · poprawione · t. V, s. 175, 177 (ryc. 89), 186–187 · Żyła oczna górna stała przyśrodkowo od nerwów, a leży najbardziej z boku – przestawiona; kolejność nerwów w pierścieniu i poza nim zgodna.
- `s-zatoka-jamista` · zgodne · t. V, s. 175–179, 185, 190 · III, IV, V1 i V2 w ścianie bocznej, VI w środku, poniżej i z boku tętnicy.
- `s-nerw-trojdzielny` · zgodne · t. V, s. 181–185 · Trzy gałęzie, otwory i korzeń ruchowy tylko do V3.
- `s-nerw-oczny` · poprawione · t. V, s. 185–190 · Gałąź górna nerwu łzowego daje czucie gruczołu i kąta oka, a dolna doprowadza włókna wydzielnicze z nerwu jarzmowego – na rysunku obie były czuciowe; dopisana zatoka klinowa przy nerwie sitowym tylnym.
- `s-nerw-szczekowy` · zgodne · t. V, s. 190–198 · Otwór okrągły, trzy gałęzie, dolna szczelina oczodołowa i splot zębowy górny zgodne.
- `s-nerw-zuchwowy` · poprawione · t. V, s. 198–208 · Struna bębenkowa niesie smak i włókna wydzielnicze, narysowany był sam smak – dodana nić przywspółczulna; mięśnie i otwory zgodne.
- `s-opona-twarda` · poprawione · t. IV, s. 460; t. V, s. 190 · **Dół przedni czaszki był przypisany nerwowi ocznemu, a książka daje go gałęzi oponowej nerwu szczękowego (V2)**; V1 unerwia namiot – pole przełożone. Nowa wersja rysunku (inny autor, `40e9ab3`) obejrzana: podział pól nadal zgodny z książką.
- `s-zeby-dziasla-podniebienie` · zgodne · t. V, s. 192–204, 210 · Podział zębów, dziąseł i podniebienia, z granicą przy kłach, zgodny.
- `s-nos` · zgodne · t. V, s. 188, 193–196, 209 · Nerwy ściany bocznej i przegrody zgodne; tory umowne.
- `s-nerw-twarzowy` · zgodne · t. V, s. 212–221 · Kolejność gałęzi, trzy rodzaje włókien i mięśnie wszystkich gałęzi zgodne.
- `s-nerw-twarzowy-uszkodzenia` · zgodne · t. V, s. 215–221 · Kolejność odejść w kanale zgodna.
- `s-gruczol-lzowy`, `s-slinianki` · zgodne · t. V, s. 186–187, 217, 221, 224, 275–277 · Obie drogi krok po kroku jak w zestawieniach na końcu rozdziałów.
- `s-nerw-przedsionkowo-slimakowy` · zgodne · t. V, s. 170–173 · Gałąź górna i dolna z właściwymi nerwami; korzeń górny przedsionkowy, dolny ślimakowy.
- `s-dno-przewodu-sluchowego-wewnetrznego` · zgodne · t. V, s. 447–448, 482 · Cztery pola i otwór pojedynczy na właściwych miejscach.
- `s-nerw-jezykowo-gardlowy` · zgodne · t. V, s. 221–227 · Zwoje, nerw bębenkowy i dalsze gałęzie zgodne.
- `s-splot-bebenkowy` · zgodne · t. V, s. 217, 222–224 · Trzy dopływy i trzy odpływy zgodne.
- `s-nerw-bledny` · zgodne · t. V, s. 227–236 · Wszystkie gałęzie czterech odcinków i podział pni błędnych zgodne.
- `s-nerwy-krtani` · poprawione · t. V, s. 230–235 · Na kartę nerwu krtaniowego dolnego dopisane czucie poniżej szpary głośni i wyjątek mięśnia pierścienno-tarczowego; poprawiona strona źródła.
- `s-nerw-dodatkowy` · poprawione · t. V, s. 30, 238–239 · Końce gałęzi zewnętrznej miały nazwy i karty gałęzi splotu szyjnego – teraz stoją tam mięśnie, z opisem podwójnego unerwienia.
- `s-nerw-podjezykowy` · poprawione · t. V, s. 240–242 · Połączenia ze zwojem szyjnym górnym i nerwem językowym doprowadzają włókna – dopisane na kartach, bo na rysunku wyglądają jak odpływy.
- `s-gardlo-i-podniebienie` · poprawione · t. V, s. 226, 230 · Gałęzie gardłowe nerwu IX były pokazane jako czysto czuciowe – dopisane włókna ruchowe (zwieracz górny).
- `s-cztery-zwoje`, `s-zwoj-rzeskowy`, `s-zwoj-skrzydlowo-podniebienny`, `s-zwoj-podzuchwowy` · zgodne · t. V, s. 176, 189, 195–197, 202–203 · Trzy korzenie, jedno przełączenie i gałęzie zgodne.
- `s-zwoj-uszny` · poprawione · t. V, s. 205–207 · Gałąź łącząca z nerwem policzkowym była opisana jako czucie, a książka daje jej włókna wydzielnicze dla gruczołów policzka.

### Układ autonomiczny
- `s-dwa-neurony`, `s-galezie-laczace`, `s-czesc-przywspolczulna`, `s-autonomiczny-przeglad` · zgodne · t. V, s. 250–259, 263, 275–277, 291–292 · Ośrodki, zwoje i przełączenia zgodne z opisem i tabelą działania.
- `s-pien-wspolczulny` · zgodne · t. V, s. 256–258, 266–291 · Liczby zwojów i poziomy nerwów trzewnych (większy 6–10, mniejszy 10–11) zgodne.
- `s-wspolczulny-szyja-i-glowa` · zgodne · t. V, s. 267–274 · Cztery zwoje, pętla podobojczykowa i gałęzie zgodne.
- `s-oko-autonomiczne` · poprawione · t. V, s. 189, 271 · Włókna współczulne urywały się w zwoju rzęskowym; w książce idą dalej nerwami rzęskowymi krótkimi do rozwieracza – dorysowane. Druga droga, przez splot oczny i nerwy rzęskowe długie, zgodna.
- `s-splot-sercowy` · poprawione · t. V, s. 281–283 · Dopływy i odpływy zgodne; dopisane, co wchodzi do części powierzchownej, a co do głębokiej.
- `s-sploty-klatki`, `s-splot-trzewny`, `s-splot-podbrzuszny-dolny` · zgodne · t. V, s. 235, 280–294 · Dopływy i sploty wtórne zgodne; splot nasieniowodowy ma w książce trzy źródła, narysowane jest jedno (sterczowy).
- `s-sploty-na-aorcie` · poprawione · t. V, s. 286–292 · Na kartę dopisane pozostałe cele nerwów trzewnych lędźwiowych; do narządów miednicy idą też włókna przywspółczulne (rysowały się tylko współczulne).
- `s-pecherz-moczowy` · poprawione · t. V, s. 295–296 · Od splotu podbrzusznego do pęcherza idą oba rodzaje włókien, a rysowały się po kolei tylko współczulne i tylko przywspółczulne. Segmenty: współczulny Th11–L3, przywspółczulny S2–S5 (ryc. 135); jądro krzyżowe przywspółczulne to S2–S4 (s. 291) – oba zapisy są w książce i oba zostają przy swoich strukturach.

### Rdzeń kręgowy
- `s-drogi-rdzeniowo-opuszkowe`, `s-droga-korowo-rdzeniowa`, `s-dwa-neurony-ruchowe`, `s-droga-czerwienno-rdzeniowa`, `s-droga-pokrywowo-rdzeniowa`, `s-drogi-siatkowo-rdzeniowe`, `s-droga-przedsionkowo-rdzeniowa`, `s-drogi-pozapiramidowe`, `s-drogi-autonomiczne` · zgodne · t. IV, s. 97–99, 104–113, 120, 151–152, 239–247, 390 · Początek, strona, poziom skrzyżowania i koniec dróg jak w tekście.
- `s-droga-rdzeniowo-wzgorzowa` · poprawione · t. IV, s. 93–97 · Droga przednia przechodzi na drugą stronę spoidłem białym – poprawiony opis przejścia.
- `s-drogi-rdzeniowo-mozdzkowe` · poprawione · t. IV, s. 101–104 · Droga przednia szła do zasłony przed konarem górnym; książka daje kolejność: konar górny, zasłona górna, robak.
- `s-droga-oliwkowo-rdzeniowa` · nierozstrzygnięte · t. IV, s. 104, 112, 156 · Książka nie podaje strony; rysunek po tej samej stronie zostaje jako umowny.
- `s-droga-korowo-jadrowa` · zgodne · t. IV, s. 240, 391, 413–414 · Jądro nerwu XII i dolna część jądra VII tylko z przeciwległej półkuli, reszta obustronnie.
- `s-droga-czucia-z-twarzy` · zgodne · t. IV, s. 163, 184–186.
- `s-drogi-rdzenia-na-przekroju`, `s-gdzie-krzyzuja-sie-drogi`, `s-drogi-rdzeniowe-krotsze`, `s-somatotopia-rdzenia`, `s-drogi-wlasne`, `s-drogi-na-poziomach` · zgodne · t. IV, s. 89–98, 106, 113–114 · Położenie dróg w sznurach i układ części ciała jak w opisie.
- `s-wlokna-zstepujace-sznura-tylnego` · poprawione · t. IV, s. 101 · Napis przy przekroju mówi „część piersiowa” zamiast jednego segmentu.
- `s-poziom-uszkodzenia` · poprawione · t. IV, s. 66, 115 · Zgrubienie lędźwiowe to L1–L5 i S1–S3, część krzyżowa 5 neuromerów i guziczny.
- `s-luk-odruchowy`, `s-petla-gamma` (s. 76, 84–85), `s-wspolna-droga-koncowa`, `s-uklad-wlasny-rdzenia`, `s-komorki-rdzenia`, `s-wejscie-korzenia-grzbietowego` · zgodne · t. IV, s. 75–76, 86–92, 108.
- `s-jadra-rdzenia`, `s-jadra-rogu-przedniego`, `s-blaszki-istoty-szarej`, `s-rog-tylny-rdzenia`, `s-rog-boczny-rdzenia` · zgodne · t. IV, s. 76–81.

### Móżdżek i pień mózgu
- `s-jadra-mozdzku`, `s-jadro-zebate`, `s-drogi-wlasne-mozdzku`, `s-robak-przekroj`, `s-mozdzek-polozenie`, `s-trzy-pasy-mozdzku`, `s-mozdzek-trzy-czesci`, `s-kora-mozdzku-obwod`, `s-drogi-domozdzkowe`, `s-konary-mozdzku`, `s-konar-srodkowy-peczki`, `s-jadra-mostu`, `s-oliwka` · zgodne · t. IV, s. 103, 156, 161–162, 203–223.
- `s-drogi-odmozdzkowe` · poprawione · t. IV, s. 222 · Ciało przypowrózkowe i pęczek haczykowaty prowadzą włókna i do jąder przedsionkowych, i do tworu siatkowatego; rysunek przypisywał każdemu tylko jeden cel.
- `s-przekroj-mostu-dolny`, `s-przekroj-mostu-srodkowy`, `s-przekroj-mostu-gorny` (oraz wszystkie schematy z tymi przekrojami) · poprawione · t. IV, s. 163 · Kolejność wstęg od linii pośrodkowej: przyśrodkowa, trójdzielna, rdzeniowa, boczna; trójdzielna stała po złej stronie przyśrodkowej, a na środkowym przekroju zamienione były rdzeniowa i boczna.
- `s-przekroj-skrzyzowanie-piramid`, `s-przekroj-skrzyzowanie-wsteg`, `s-przekroj-oliwki`, `s-przekroj-wzgorki-dolne`, `s-przekroj-wzgorki-gorne`, `s-pien-w-plasterkach`, `s-wstegi`, `s-skrzyzowania-pnia`, `s-zespoly-uszkodzen-pnia`, `s-srodmozgowie-warstwy` · zgodne · t. IV, s. 146–163, 187–188, 238–258 · Obejrzane osiem przekrojów pnia obok tekstu.
- `s-jadra-ix-x-xi`, `s-jadro-nerwu-bloczkowego`, `s-peczek-podluzny-przysrodkowy`, `s-kolano-nerwu-twarzowego`, `s-uklad-siatkowaty-pobudzajacy` · zgodne · t. IV, s. 148, 176–184, 237, 245, 248–255.
- `s-odnoga-mozgu` · poprawione po zgłoszeniu z notatek · t. IV, s. 239–240 · Skrajne piąte części dla dróg korowo-mostowych, środek dla korowo-rdzeniowej; korowo-jądrowa przyśrodkowa na samym końcu, boczna przy tylnym brzegu (ryc. 156).
- `s-strefy-tetnic-pnia` · zgodne · t. IV, s. 433–434 · Trzy strefy opuszki i śródmózgowia, dwie w moście; granice orientacyjne.
- `s-wodociag`, `s-komora-czwarta-sciany` · zgodne · t. IV, s. 225–228, 237–238.

### Drogi zmysłów
- `s-droga-wzrokowa`, `s-droga-wzrokowa-odwzorowanie`, `s-wzrokowe-drogi-odruchowe`, `s-promienistosci` · zgodne · t. IV, s. 281, 292, 393–394, 402–408 · Skrzyżowanie włókien nosowych, plamka i ćwiartki na kolejnych stacjach jak w tekście. Promienistość wzrokowa wchodzi też do części podsoczewkowej torebki.
- `s-droga-wzrokowa-uszkodzenia` · zgodne · t. IV, s. 404–408 · Ubytek po uszkodzeniu samego skrzyżowania wynika z przebiegu włókien i odwróconego obrazu; książka nie opisuje go osobnym zdaniem.
- `s-odruch-zrenicy` · zgodne · t. IV, s. 408; t. V, s. 176, 275 · Poprawione źródło w pliku.
- `s-droga-sluchowa` · poprawione · t. IV, s. 163, 180, 409–410 · Dopisany trzeci neuron w jądrach ciała czworobocznego, oliwki górnej i wstęgi bocznej; włókien skrzyżowanych i nieskrzyżowanych jest mniej więcej po równo; część wstęgi bocznej omija wzgórek dolny.
- `s-droga-smakowa` · poprawione · t. IV, s. 411 · Włókna smakowe były rysowane barwą przywspółczulną, a są czuciowe.
- `s-droga-wechowa` · poprawione · t. IV, s. 361–365, 411–412 · Komórki pędzelkowate wysyłały impuls do mitralnych; w książce oba rodzaje odbierają go w kłębuszkach i oba wysyłają aksony do pasma węchowego.
- `s-droga-przedsionkowa` · poprawione · t. IV, s. 180–182 · Droga do wzgórza nie jest potwierdzona – teraz linia przerywana i wyjaśnienie na karcie.

### Międzymózgowie i jądra półkul
- `s-wzgorze-czucie` · poprawione · t. IV, s. 278–279, 411 · Wstęga trójdzielna kończyła się w jądrze łukowatym dodatkowym, a to część smakowa; teraz twarz dochodzi do całego jądra tylno-przyśrodkowego, a smak do jego części przyśrodkowej.
- `s-wzgorze-ruch`, `s-wzgorze-specyficzne`, `s-wzgorze-wejscia-wyjscia`, `s-wzgorze-blaszki`, `s-wzgorze-srodek`, `s-wzgorze-trzy-przekroje`, `s-kolankowate-warstwy` · zgodne · t. IV, s. 274–285, 382–384.
- `s-pola-forela`, `s-niskowzgorze`, `s-niskowzgorzowe-polaczenia` · zgodne · t. IV, s. 296–298, 383, 385, 392.
- `s-podwzgorze-dochodzace`, `s-podwzgorze-odprowadzajace`, `s-podwzgorze-podzial`, `s-cialo-suteczkowate` · zgodne · t. IV, s. 286–294.
- `s-przysadka-hormony`, `s-przysadka-plat-tylny`, `s-uklad-wrotny-przysadki` · zgodne · t. IV, s. 293–294.
- `s-przysadka-budowa` · nierozstrzygnięte · t. IV, s. 264–265 · Sąsiedztwo zgodne; części płatów książka odsyła do tomu, którego tu nie ma.
- `s-krag-limbiczny`, `s-sklepienie`, `s-cialo-migdalowate`, `s-polaczenia-ciala-migdalowatego`, `s-hipokamp-przekroj` · zgodne · t. IV, s. 292, 340–341, 361, 371–375, 386–388.
- `s-jadra-podstawne-podzial`, `s-przedmurze-i-torebki`, `s-torebka-somatotopia`, `s-torebka-wewnetrzna-drogi` · zgodne · t. IV, s. 375, 379–392.
- `s-komora-trzecia-sciany`, `s-komora-trzecia-polaczenia`, `s-komora-trzecia-strop`, `s-czesc-srodkowa-komory`, `s-rog-przedni`, `s-rog-dolny`, `s-rog-tylny`, `s-sploty-naczyniowkowe` · zgodne · t. IV, s. 268–271, 334–341.
- `s-przekroj-czolowy-guz`, `s-przekroj-czolowy-ciala-suteczkowate`, `s-przekroj-czolowy-miedzymozgowia`, `s-przekroj-posrodkowy`, `s-miedzymozgowie-przekroj-posrodkowy`, `s-miedzymozgowie-podzial` · zgodne · t. IV, s. 262–299 · Przekroje obejrzane; układ jąder i torebki jak na rycinach opisanych w tekście.

### Półkule, kora i pojęcia ogólne
- `s-warstwy-kory`, `s-prazki-kory`, `s-zakret-i-bruzda`, `s-budowa-polkuli`, `s-trzy-rodzaje-wlokien`, `s-srodek-polowalny` · zgodne · t. IV, s. 342–352, 375, 388–400 · Kolejność sześciu warstw, dwa prążki i szeroki prążek kory wzrokowej jak w tekście.
- `s-przekroj-poziomy`, `s-przekroj-czolowy-rogi-przednie`, `s-przekroj-czolowy-skrzyzowanie` · zgodne · t. IV, s. 376–394.
- `s-kora-mozdzku-warstwy` · zgodne · t. IV, s. 204–213.
- `s-pecherzyki-mozgowia`, `s-od-jadra-do-drogi`, `s-podzial-ukladu-nerwowego`, `s-typy-neuronow` · zgodne · t. IV, s. 2–6, 20–25, 35–41, 52–54, 75–76.
- `s-przekroj-nerwu` · zgodne · t. V, s. 3–8.
- `s-szyszynka` · zgodne · t. IV, s. 268, 271 · Blaszka górna do spoidła uzdeczek, dolna do spoidła tylnego, dwa zachyłki.
- `s-przysadka-sasiedztwo` · zgodne · t. IV, s. 264–265, 405, 457; t. V, s. 175–179.

### Opony i kanał kręgowy
- `s-opony-mozgowia-przekroj`, `s-opony-rdzenia-przekroj` · zgodne · t. IV, s. 445–453, 460–466, 470–471.
- `s-worek-oponowy`, `s-naklucia` · zgodne · t. IV, s. 449–451, 461, 463 · Rdzeń do granicy L1 i L2, worek do S2–S3, nakłucie poniżej L2.
- `s-kanal-srodkowy`, `s-przekroj-rdzenia`, `s-rdzen-na-czterech-poziomach`, `s-z-rdzenia-do-rdzenia-przedluzonego` · zgodne · t. IV, s. 58, 66–75, 146–152.

### Oko
- `s-ruchy-galki` · zgodne · t. V, s. 570 · Podnoszenie, przywodzenie, odwodzenie i obrót każdego mięśnia oraz jego nerw jak w tekście (połączenia 32).
- `s-nerwy-w-galce` · zgodne · t. V, s. 188–189, 271, 557–558 · Przy opisie gałki nerwy rzęskowe długie są czuciowe, przy zwoju szyjnym górnym prowadzą też włókna współczulne – oba zapisy są na rysunku (połączenia 33).
- `s-tetnica-oczna`, `s-naczynia-galki`, `s-naczynia-powiek`, `s-zyly-oczne` · zgodne · t. V, s. 521–524, 536, 540, 555–557, 560, 563–564, 566, 570.
- `s-ciecz-wodnista` · zgodne · t. V, s. 514, 544–545 · Wchłanianie przez tęczówkę jest w książce poboczne (połączenia 42).
- `s-oczodol-przekroj-czolowy` · poprawione · t. V, s. 190–191 · Nerw jarzmowy był podpisany na dnie oczodołu po stronie nosa, a biegnie po ścianie bocznej – błędny odcinek z modelu 3D usunięty.
- `s-gruczol-lzowy-polozenie`, `s-droga-lez`, `s-woreczek-lzowy`, `s-otwieranie-oka`, `s-powieka-przekroj`, `s-brzeg-powieki`, `s-spojowka` · zgodne · t. V, s. 558–568, 571.
- `s-galka-przekroj`, `s-galka-osie`, `s-sciana-galki`, `s-rogowka`, `s-kat-teczowkowo-rogowkowy`, `s-przedni-odcinek`, `s-teczowka`, `s-cialo-rzeskowe`, `s-akomodacja`, `s-soczewka`, `s-cialo-szkliste` · zgodne · t. V, s. 507–526, 544–554.
- `s-siatkowka-warstwy`, `s-siatkowka-czesci`, `s-czopki-i-preciki`, `s-plamka-w-przekroju`, `s-plamka-slepa`, `s-tarcza-nerwu` · zgodne · t. V, s. 525–543.
- `s-oczodol-powiezie`, `s-oko-i-powieki` · zgodne · t. V, s. 173–193, 560–573.

### Ucho
- `s-ucho` · poprawione · t. V, s. 28, 205, 398–399 · Pole nerwu potylicznego mniejszego jest na rysunku od boku, a książka daje mu górną część małżowiny od strony głowy – dopisane na karcie.
- `s-trabka-dziecko-i-dorosly` · poprawione · t. V, s. 429, 431, 499 · Książka podaje dwie wersje: noworodek – część kostna dwa razy dłuższa od chrzęstnej (s. 499), dziecko – część kostna krótsza niż u dorosłego (s. 431). Rysunek dotyczy noworodka, więc zostaje zapis ze s. 499; druga wersja jest na karcie.
- `s-tetnice-ucha`, `s-naczynia-blednika` · zgodne · t. V, s. 398, 405–407, 434–435, 476–480 · Żyły błędnika są zmienne; pokazane są typowe ujścia.
- `s-trabka-sluchowa`, `s-trabka-sluchowa-miesnie`, `s-blona-bebenkowa-warstwy`, `s-blona-bebenkowa-naczynia-i-nerwy`, `s-faldy-i-zachylki-jamy-bebenkowej`, `s-malzowina-uszna`, `s-chrzastka-malzowiny`, `s-miesnie-malzowiny`, `s-ucho-przekroj` · zgodne · t. V, s. 380–407, 413, 427–432.
- `s-blednik-bloniasty`, `s-blednik-na-powierzchni-piramidy`, `s-slimak-przekroj`, `s-slimak-rozwiniety`, `s-przewod-slimakowy`, `s-narzad-spiralny`, `s-plamki-i-grzebienie` · zgodne · t. V, s. 438–473.
- `s-srodchlonka-i-przychlonka`, `s-droga-dzwieku` · zgodne · t. V, s. 405, 446, 473–476 · Kierunek ruchu przychłonki umowny; dwie teorie śródchłonki rozdzielone (połączenia 43, 44).

### Smak, węch, skóra i czucie głębokie
- `s-jezyk`, `s-brodawki-jezyka`, `s-kubek-smakowy` · zgodne · t. V, s. 202, 210, 226, 375–377.
- `s-okolica-wechowa`, `s-opuszka-wechowa` · zgodne · t. IV, s. 361–364; t. V, s. 166–168, 377–379.
- `s-receptory-skory` · poprawione · t. V, s. 364–368 · Ciałka Ruffiniego i buławkowate leżały w warstwie siateczkowatej, która według książki nie ma własnych zakończeń – przeniesione do podbrodawkowej.
- `s-skora-naczynia`, `s-skora-cieplo` (i słupek skóry na pozostałych schematach) · poprawione · t. V, s. 326, 344–346 · Splot żylny podbrodawkowy leży płycej niż sieć tętnicza – kolejność była odwrotna.
- `s-cykl-wlosa` · poprawione · t. V, s. 348, 350 · Gruczoł łojowy i mięsień przywłosowy stoją po tej samej stronie mieszka, mięsień niżej – gruczoł był po przeciwnej.
- `s-skora-warstwy`, `s-skora-dwa-typy`, `s-naskorek-warstwy`, `s-cialka-czuciowe-z-bliska`, `s-gruczoly-skory`, `s-gruczoly-skory-miejsca`, `s-skora-bruzdy-szwy-kaletki`, `s-wlos-przekroj`, `s-wlos-oslonki`, `s-wlosy-rodzaje`, `s-paznokiec-przekroj`, `s-paznokiec-z-gory`, `s-sutek-przekroj` · zgodne · t. V, s. 302–360.
- `s-sutek-naczynia` · zgodne · t. V, s. 343 · Trzy źródła tętnic i cztery drogi chłonki jak w tekście; wspólny pień chłonny to uproszczenie rysunku.
- `s-linie-napiecia` · nierozstrzygnięte · t. V, s. 329 · Zasada zgodna; przebiegu linii na ciele książka nie rozpisuje, więc rysunek zostaje orientacyjny.
- `s-czucie-glebokie`, `s-wrzeciono-miesniowe`, `s-zatoka-i-klebek-szyjny` · zgodne · t. V, s. 224, 369–375; t. IV, s. 84–85.
- `s-przepona-oplucna-otrzewna`, `s-czesc-srodscienna` · zgodne · t. V, s. 32–34, 94, 235, 251, 261–266.

## Drzewka (`STAN_DRZEWKA.md`, 21 pozycji)
1. `s-nerw-bledny` · zgodne · t. V, s. 233 · Książka dopuszcza trzy miejsca odejścia gałęzi sercowej, w tym pień nerwu krtaniowego górnego.
2. `s-nerw-bledny` · zgodne · t. V, s. 236 · Granica na początku ostatniej trzeciej części poprzecznicy.
3. `s-nerw-podjezykowy` · poprawione · t. V, s. 241 · Kierunek włókien dopisany na kartach dwóch połączeń; C1–C2 zgodne.
4. `s-nerw-dodatkowy` · zgodne · t. V, s. 238 · Gałąź wewnętrzna głównie z części czaszkowej, zewnętrzna z rdzeniowej.
5. `s-nerw-przeponowy` · zgodne · t. V, s. 32–34 · Jeden rysunek dla obu stron; różnica przebiegu jest na karcie.
6. `s-nerw-sromowy` · zgodne · t. V, s. 142–145 · Gałęzie do dźwigacza odbytu i m. guzicznego nie opuszczają miednicy, więc słusznie stoją przed otworem.
7. `s-nerw-promieniowy` · zgodne · t. V, s. 75 · Nerw skórny boczny dolny ramienia jest w książce opisany jako niestały.
8. `s-nerw-piszczelowy`, `s-nerw-strzalkowy` · zgodne · t. V, s. 126–128, 133 · Nerw łydkowy zaczyna się w książce od połączenia z gałęzią łączącą strzałkową.
9. `s-nerw-posrodkowy` · zgodne · t. V, s. 58 · Gałęzie do glistowatych odchodzą od nerwów dłoniowych wspólnych I i II.
10. `s-nerw-zuchwowy` · poprawione · t. V, s. 200–202 · Struna dochodzi do nerwu językowego; dodane włókna wydzielnicze, kierunek jest w napisie i na karcie.
11. `s-nerw-oczny` · zgodne · t. V, s. 188, 271 · Opis nerwu mówi o czuciu; włókna współczulne z splotu ocznego dołączają się do długich rzęskowych – pokazuje je schemat drogi do oka.
12. `s-splot-bebenkowy` · zgodne · t. V, s. 217, 223–224 · Gałązka nerwu twarzowego wchodzi do splotu i dalej biegnie nerwem skalistym mniejszym do zwoju usznego, więc przyjęcie włókien przywspółczulnych jest zasadne; książka nie nazywa ich wprost.
13. `s-zwoj-podzuchwowy` · zgodne · t. V, s. 202–203 · Ślinianka podjęzykowa przez gałąź podjęzykową.
14. `s-gardlo-i-podniebienie` · zgodne · t. V, s. 199, 207 · Nerw napinacza podniebienia odchodzi od V3; w innym miejscu książka wyprowadza jego włókna ze splotu gardłowego – oba zdania są na karcie.
15. `s-zwoj-skrzydlowo-podniebienny` · zgodne · t. V, s. 187, 191 · Droga do gruczołu łzowego wraca do nerwu szczękowego.
16. `s-czesc-przywspolczulna` · zgodne · t. V, s. 275–276 · Wspólny liść obejmuje gruczoły wymienione razem w książce.
17. `s-dwa-neurony` · nierozstrzygnięte · t. V, s. 252 · Książka podaje tylko miejsce ciała komórki (zwój rdzeniowy), nie zakończenia w rdzeniu; „róg tylny” zostaje jako uproszczenie.
18. `s-pien-wspolczulny` · zgodne · t. V, s. 267–268 · Zwój dolny zwykle złączony w gwiaździsty; zwój kręgowy bywa w połowie przypadków.
19. `s-pien-wspolczulny` · zgodne · t. V, s. 280 · Nerw trzewny najniższy jest niestały i często włącza się do mniejszego.
20. `s-autonomiczny-przeglad` · zgodne · t. V, s. 254–259 · Uproszczenie bez błędu: zwoje pnia i przedkręgowe rozdzielone tak jak w książce.
21. `s-sploty-na-aorcie` · poprawione · t. V, s. 286, 290 · Pozostałe cele nerwów trzewnych lędźwiowych dopisane na karcie.

## Naczynia (`STAN_NACZYNIA.md`, miejsca niepewne)

Miejsca niepewne z listy:
1. Sutek · zgodne · t. V, s. 343 · Trzy źródła tętnic i cztery kierunki chłonki; wspólny pień chłonny jest uproszczeniem.
2. Błędnik · zgodne · t. V, s. 476–480 · Zatoki skaliste jako typowe ujścia, opuszka żyły szyjnej na karcie.
3. Spływ zatok (`s-splyw-zatok`) · nierozstrzygnięte · t. IV, s. 456–457 · Opis odmian jest w tomie, którego tu nie ma; w tekście zgadza się położenie zatok strzałkowej górnej, prostej i poprzecznych.

`s-zatoki-uklad` · poprawione po zgłoszeniu z notatek · t. IV, s. 453–457; t. III, s. 471–473 · Jamista łączy się z obiema skalistymi, międzyjamiste spinają obie jamiste, splot podstawny łączy się z jamistą i skalistą dolną.

Pozostałe schematy naczyń mózgowia i rdzenia:
- `s-tetnice-mozgowia-drzewko` · poprawione po zgłoszeniu z notatek · t. IV, s. 421–432, 444 · Tętnica błędnika ma dwa możliwe początki: od podstawnej albo od dolnej przedniej móżdżku (s. 425).
- `s-galezie-srodkowe-i-korowe`, `s-unaczynienie-jader-i-torebki` · zgodne · t. IV, s. 427–436 · Zakresy: głowa jądra ogoniastego i odnoga przednia – przednia; jądro soczewkowate i większość torebki – środkowa; część odnogi tylnej i ogon – naczyniówkowa przednia.
- `s-tetnice-rdzenia`, `s-tetnice-rdzenia-przekroj`, `s-zyly-rdzenia` · zgodne · t. IV, s. 414–420.
- `s-zyly-glebokie` · zgodne · t. IV, s. 438–440 · Żyła podstawna uchodzi do żyły wielkiej tylko czasem.
- `s-odplyw-zylny` · poprawione · t. IV, s. 440–444, 456–457 · Żyły móżdżku wpadały tylko do zatoki prostej, a to rzadsza droga; główny odpływ prowadzi do zatoki poprzecznej (dopisane też skaliste i esowata).
- `s-krazenie-plynu`, `s-odplyw-plynu`, `s-zbiorniki`, `s-ziarnistosci`, `s-przestrzenie-okolonaczyniowe` · zgodne · t. IV, s. 228, 447, 463–467, 473.

## Okolice 3D – dla autorów
Kontroler nie zmieniał plików okolic. Kolejno: okolica i struktura – co się nie zgadza – co mówi książka.
1. **`dane/nerwy/_wspolne.py`, tabela `ODCINEK`** (używana przez całą postać, drogi długie i korzenie): neuromery S1–S3 leżą przy trzonie L1. Według t. IV, s. 66–67 zgrubienie lędźwiowe obejmuje wszystkie neuromery lędźwiowe i S1–S3 i mieści się na wysokości dwóch ostatnich kręgów piersiowych; przy L1 leży dopiero stożek (S4, S5 i guziczny). Trzeba podnieść S1–S3 do dolnej części Th12. **Zrobione** (48b624d): tabela od L1 w dół jak `neuromery` ze scen (L1–L5 1127…1093, S1–S3 1087…1075 – dolna połowa trzonu Th12, S4–Co przy L1); przeliczone `rdzeniowe` i `drogi_dlugie`.
2. **`o-drogi-dlugie`, `korowo-jadrowa`**: jądro nerwu XII i dolna część jądra nerwu VII dostają włókna tylko z przeciwległej półkuli, a na modelu – z obu (t. IV, s. 413–414). Brakuje celów: jąder nerwów III, IV i VI (przód kolana torebki) oraz nerwu XI (s. 391, 413). Początek: dolna trzecia zakrętu przedśrodkowego (s. 391).
3. **`o-drogi-dlugie`, `rdzeniowo-mozdzkowe`**: droga przednia idzie najpierw konarem górnym, potem przez zasłonę rdzeniową górną do robaka (t. IV, s. 103); część włókien z odcinka szyjnego może nie przechodzić na drugą stronę (s. 104).
4. **`o-drogi-dlugie`, `oliwkowo-rdzeniowa`**: strony książka nie podaje (t. IV, s. 104, 112, 156). Zostawić, ale na karcie zaznaczyć, że jest umowna; droga zbiera się po bocznej stronie oliwki i sięga części szyjnej.
5. **`o-drogi-dlugie`, `siatkowo-rdzeniowe`**: poziomu skrzyżowania drogi bocznej książka nie podaje (t. IV, s. 111) – na karcie jako umowny. Tak samo dolny koniec drogi czerwienno-rdzeniowej (s. 110) i przyśrodkowej przedsionkowo-rdzeniowej (s. 111–112).
6. **`o-drogi-zmyslow`, `nerw-trojdzielny`**: we wstędze trójdzielnej są też włókna nieskrzyżowane z jądra czuciowego głównego (t. IV, s. 186), a na modelu przechodzą wszystkie. W moście wstęga trójdzielna leży bezpośrednio z boku wstęgi przyśrodkowej (s. 163). → **poprawione**: w drogach czuciowych w `e816270` (położenie i włókna nieskrzyżowane), we wnętrzu pnia (`o-wnetrze-pnia`) położenie w `5c12bf0`.
7. **`o-drogi-zmyslow`, `sluchowa`**: włókna przechodzą przez jądra ciała czworobocznego, oliwki górnej i wstęgi bocznej bez przerwy, a tam kończy się drugi neuron i zaczyna trzeci (t. IV, s. 163, 409–410). Skrzyżowanych i nieskrzyżowanych jest mniej więcej po równo.
8. **`o-twarz-gleboka` (i `o-oczodol`, jeśli używa tej bryły), `nerw jarzmowy`** (bryła źródłowa „Left zygomatic nerve”, początek 15, −131, 1516): w połowie oczodołu nerw leży na dnie po stronie nosa (ok. x 16, z 1511), a powinien wejść szczeliną oczodołową dolną i biec po ścianie bocznej (t. V, s. 190). Lepiej poprowadzić go od nowa. Przy okazji sprawdzić, czy w szczelinie górnej żyła oczna górna leży najbardziej z boku (t. V, s. 177, 186).
9. **Opona twarda, dół przedni czaszki** (jeśli jest pokazane czucie): gałąź oponowa nerwu szczękowego, nie nerw oczny (t. IV, s. 460; t. V, s. 190).
10. **`o-skora`** (sprawdzone na wysokościach brył): `cialka-ruffiniego` leżą w warstwie siateczkowatej, a `cialka-bulawkowate` w tkance podskórnej – książka daje oba do warstwy podbrodawkowej (t. V, s. 364–367). `splot-zylny-podbrodawkowy` jest 1 mm głębiej niż tętnicza sieć podbrodawkowa, a powinien być płycej (s. 326).
11. **`o-wnetrze-rdzenia`, tabela `JADRA` w `dane/nerwy/_rdzen_przekroj.py`** – ryc. 60 (t. IV, s. 77) jest na obrazie strony czytelna i pokazuje: na C5 jądra przednio-przyśrodkowe, przednio-boczne, tylno-boczne i środkowe; na C8 przednio-przyśrodkowe, tylno-boczne i zatylno-boczne; na Th6 oba przyśrodkowe; na L4 tylno-przyśrodkowe, przednio-boczne, tylno-boczne i środkowe; na S1 przednio-boczne, tylno-boczne, zatylno-boczne i środkowe. Do poprawy zasięgi: przednio-boczne kończy się przed C8 (jest C5–C8), przednio-przyśrodkowe przed L4 (jest do L4), tylno-przyśrodkowego nie ma na C5 i C8 (jest od C5). Pole `na_przekrojach` w rejestrze jest zgodne z ryciną.

Rozbieżności w książce – co przyjąć:
- nici korzenia brzusznego: 5–10 (t. IV, s. 64, główny opis), nie 3–8 (t. V, s. 13);
- ośrodek pęcherza: S2–S5 (t. V, s. 296) przy pęcherzu, a jądro krzyżowe przywspółczulne S2–S4 (t. V, s. 291; t. IV, s. 80) przy części krzyżowej – oba zapisy zostają przy swoich strukturach;
- trąbka słuchowa: dla noworodka s. 499, dla starszego dziecka s. 431 (t. V);
- więzadło ząbkowane: sięga mniej więcej trzeciego **nerwu** lędźwiowego (t. IV, s. 470), a ten odcinek rdzenia leży przy Th12 – ostatni ząbek przy Th12–L1 w modelu jest więc zgodny; ząbków jest 17–23.

Sprawdzone i zgodne: dermatomy całego ciała (t. V, s. 155–160, ryc. 77 i 78; pas po bocznej stronie goleni jest na jednej rycinie S1, na drugiej S2 – zostaje S1), drogi wzrokowa, smakowa i korowo-rdzeniowa.

## Do zrobienia po kontroli (nie przez kontrolera)
Żaden schemat nie wymaga przerysowania układu – wszystkie znalezione błędy dały się poprawić w danych. Do uzupełnienia, gdy będzie tom z opisem przysadki i zatok: `s-przysadka-budowa`, `s-zatoki-uklad`, `s-splyw-zatok`.

**Dzień i noc przy otwartym schemacie – nie działa.** Po zmianie na noc obwódka ekranu i tytuł ciemnieją, a kartka schematu zostaje jasna (tytuł staje się nieczytelny); działa dopiero po zamknięciu i ponownym otwarciu. Przyczyna: `silnik/powloka/powloka.js`, wpis `lacz('motyw', …)` powiadamia tylko oko. Naprawa: dodać tam `this.schematy.motyw()`, a w `silnik/powloka/schematy.js` metodę `motyw() { const a = this.akt; if (a && a.x && a.x.motyw) a.x.motyw(this.P.A.mot); }`. Wywołane ręcznie na próbnej stronie przełącza kartkę poprawnie w obie strony. W `UMOWA_SCHEMATY.md` (p. 4 i 5) zapis, że kartka zostaje jasna w nocy, jest nieaktualny.

**Drogi piętrami przestają działać po dojściu kroju pisma (od `0cf6031`).** → **poprawione** (`9ad00f9`). `rdzen/ekran.js`: po `document.fonts.ready` rysunek jest składany od nowa przez `narysuj(this.uklad)`, a układ dróg piętrami nie ma funkcji `rysuj`; plansza zostaje wyczyszczona i pojawia się błąd w konsoli, dotyk nie wybiera struktur. Dotyczy: `s-droga-korowo-rdzeniowa`, `s-droga-rdzeniowo-wzgorzowa`, `s-droga-czucia-z-twarzy`, `s-droga-sluchowa`, `s-droga-czerwienno-rdzeniowa`, `s-droga-pokrywowo-rdzeniowa`, `s-drogi-rdzeniowo-opuszkowe`, `s-dwa-neurony-ruchowe` (pierwsze cztery uruchomione i zepsute, pozostałe mają ten sam układ). Naprawa sprawdzona w czystej kopii (trzy z tych schematów bez błędów): w warunku na początku tej funkcji dodać `!this.uklad?.rysuj ||`, a potem zbudować paczki od nowa.

**`s-wzgorze-wejscia-wyjscia`** w pionie: cyfra „6” zachodzi 8 px na nić (od `0cf6031`). → **poprawione** (`c206196`).
