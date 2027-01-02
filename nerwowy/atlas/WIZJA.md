# Wizja atlasu układu nerwowego i zmysłów

Ten plik mówi, jak atlas ma wyglądać i działać. Jest napisany tak, żeby autor okolicy albo schematu nie musiał o nic pytać. Wszystko, co tu opisane, działa we wzorcu – najpierw go otwórz, potem czytaj.

| Co obejrzeć | Gdzie |
|---|---|
| Działający wzorzec całego atlasu | `wizja/index.html` (przez lokalny serwer; wersja nocna: `?m=noc`) |
| Wzornik: barwy, kroje, nici, znaki, karta, przyciski | `wizja/wzornik.html` |
| Najmniejszy schemat do skopiowania | `wizja/src/schemat/wzor.js` |
| Zmienne i klasy | `wizja/src/styl/zmienne.css`, `atlas.css`, `schemat.css` |
| Biblioteka rysowania schematów | `wizja/src/schemat/nici.js`, `znaki.js`, `przekroje.js`, `polkule.js` |
| Trzy skończone schematy | splot ramienny (`#splot`), nerw twarzowy (`#vii`), droga korowo-rdzeniowa (`#droga`) |
| Złożenie po zmianach w `src/` | `node wizja/zbuduj.mjs /ścieżka/do/node_modules` (esbuild i three) |

---

## 1. Myśl przewodnia

**Złota nić w porcelanie i ametyście.** Ciało jest z porcelany i szkła. Kolor ma tylko układ nerwowy.

- **złoto = włókna** (nerwy, sploty, drogi, spoidła),
- **ametyst = komórki** (mózgowie, jądra, zwoje, istota szara),
- **porcelana i szkło = reszta ciała** – kości, skóra, osłony; są po to, żeby było wiadomo, gdzie jesteśmy,
- **woda = płyn** (komory, przestrzenie).

Ta sama nić biegnie przez cały atlas: na postaci jest nerwem, na schemacie wstęgą nici, w przekroju kropką. Barwa znaczy wszędzie to samo.

**Zasada pustej sceny.** Na spoczynku na ekranie leżą najwyżej cztery rzeczy do dotknięcia: powrót (z trybem albo tytułem), „Schemat”, szukanie i nić głębokości. Reszta wyrasta z tego, co wybrane, i znika, gdy się ją zamknie. W atlasie jest wszystko, ale nigdy naraz.

---

## 2. Barwy i ich znaczenie

Wszystkie barwy są w `zmienne.css`. Nowej barwy nie dodaje się w pliku okolicy ani schematu.

| Zmienna | Barwa | Znaczenie |
|---|---|---|
| `--z1` … `--z5` | `#F9DB8D` `#F1BE4C` `#E09B2F` `#C67A2C` `#A65C2E` | pięć złot = kolejne korzenie splotu, od najwyższego (jasny) do najniższego (ciemny) |
| `--z2` | `#F1BE4C` | nerw bez podziału na korzenie |
| `--ametyst` | `#6A4BA3` | mózgowie, jądra, zwoje; także przyciski i linie okolic |
| `--ruch` / `--ruch-j` | `#C42B55` / `#D9486F` | ruch, mięsień |
| `--czucie` / `--czucie-j` | `#2C6BC9` / `#4384DC` | czucie, skóra |
| `--wspol` / `--wspol-j` | `#1F9470` / `#2FAA85` | włókna współczulne |
| `--przyw` / `--przyw-j` | `#D96A0B` / `#F08C2E` | włókna przywspółczulne, gruczoł |
| `--plyn` | `#7CC7DC` | płyn, komory |
| `--sliwka` | `#2A1A47` | tekst (nigdy czerń) |
| `--wrzos` | `#57467A` | łacina, drugi plan |
| `--nitka` | `#CBBCE6` | linie i ramki |

Zasady:

1. **Barwy czynności** (malina, chaber, zieleń, pomarańcz) wchodzą tylko tam, gdzie mowa o czynności: w drzewku nerwu, w drodze, w przekroju, w karcie. Splot i postać są złote. Tak jest też na rycinach Bochenka: czucie niebieskie, ruch czerwony, współczulne zielone.
2. **Linia ciągła = przed zwojem, przerywana = za zwojem.**
3. Wielkość wybrana zostaje w pełnej barwie, reszta **cichnie** (krycie 0,13 na schemacie; porcelanowa nić na postaci). Nic nie miga i nic nie dostaje obwódki.
4. Drugi odcień tej samej barwy służy do rozróżnienia podgrup (np. trzy malinowe odcienie w drodze: włókna do części szyjnej, piersiowej, lędźwiowej).
5. Cień jest zawsze fioletowy, nigdy szary: `rgba(74, 46, 136, …)`.
6. Kontrast tekstu na tle: co najmniej 4,5 : 1.

**Uwaga: nowe okolice robi się z tkanki, nie ze szkła – punkt 20.** Odcienie poniżej są teraz akcentami: pełne dopiero po wybraniu.

**Jądra w głębi mózgowia** mają odcienie od fiołka do różu, żeby sąsiednie się nie zlewały: jądro ogoniaste `#9A78EA`, skorupa `#C584DF`, gałka blada `#EFB3DC`, wzgórze `#8088EA`, hipokamp `#B4A9F1`, ciało migdałowate `#A85BB0`, podwzgórze `#D6B9EF`. Nowe jądro: weź odcień z tego przedziału, różny od obu sąsiadów. Nie używaj błękitu (to czucie) ani złota (to włókna).

---

## 3. Kroje i wielkości

Dwa kroje, te same co w dziale: **Ysabeau** (tytuły, okolice, łacina) i **Atkinson Hyperlegible** (wszystko, co się czyta).

| Element | Krój i waga | Tablet i komputer | Telefon |
|---|---|---|---|
| Tytuł ekranu | Ysabeau 330 | 31 px | 25 px (dłuższy niż 16 znaków: 21,5) |
| Tytuł karty | Ysabeau 330 | 29 px | 29 px |
| Łacina pod tytułem | Ysabeau pochyła 500, wrzos | 17–17,5 px | 15 px |
| Nazwa okolicy na postaci | Ysabeau 520 | 20 px | 17,5 px |
| Nazwa nerwu na postaci | Atkinson 600 | 15,5 px | 14 px |
| Nazwa wybranej struktury na scenie | Ysabeau 560 + łacina | 19 px | 17 px |
| Wiersz karty – nagłówek | Atkinson 600 | 16 px | 16 px |
| Wiersz karty – treść | Atkinson 400 | 15,5 px / 1,34 | 15,5 px |
| Źródło | Atkinson 400, wrzos | 13,5 px | 13,5 px |
| Schemat: nazwa celu | Atkinson 600 (`.nap`) | 16 px | ok. 14 px |
| Schemat: nazwa wzdłuż nici | Atkinson 600 (`.nap-os`), brąz | 13,5 px | ok. 12 px |
| Schemat: szczegół | Atkinson 500 (`.nap-m`) | 13,6–14,4 px | ok. 12 px |
| Schemat: część rysunku | Ysabeau 500 (`.nap-cz`) | 14,5 px | ok. 12,5 px |

- Nazwy polskie skracamy tylko tak: n., nn., m., mm., g., gg., t., ż. Łacina zawsze kursywą i zawsze pod polską nazwą.
- Zdanie na przycisku i w karcie zaczyna się wielką literą, napis na scenie małą.
- Nie wersalikujemy. Nie podkreślamy. Pogrubienie tylko na liczbie albo jednym słowie, które niesie sens.

---

## 4. Siatka i odstępy

| | Telefon (< 700 px) | Tablet | Komputer (≥ 1400 px) |
|---|---|---|---|
| Margines ekranu | 12 px | 20 px | 20 px |
| Góra ekranu | powrót + tytuł (albo tryb) + szukanie | to samo + „Schemat” po prawej | jak tablet |
| Główny przycisk („Schemat”, „Przetnij”, „Na postaci”) | **na dole po prawej, pod kciukiem** | u góry po prawej | u góry po prawej |
| Karta | arkusz od dołu, najwyżej 47% wysokości | po prawej, szer. 316 px, odstęp 18 px, od 84 px w dół | jak tablet |
| Nić głębokości | lewy dolny róg, 48 × 196 px (trzy węzły: 148) | to samo | to samo |
| Pole dotyku | najmniej 48 × 48 px (węzeł głębokości 48 × 44) | to samo | to samo |

- Zaokrąglenia: przycisk 24 px, karta 28 px, okno szukania 30 px. Nic nie ma ostrego rogu.
- **Szkło** (`.szklo`) leży na scenie i służy do dotykania. **Mleko** (`.mleko`) służy do czytania. Nie ma trzeciego rodzaju płytki.
- Odstęp między przyciskami 14 px, na telefonie 10 px.
- Tablet **nie jest** małym komputerem: ma własny próg i własne limity napisów. Próg dla tabletu to szerokość poniżej 1400 px przy wysokości poniżej 1000 px albo szerokość poniżej 1000 px.

---

## 5. Postać 3D

### Skąd bierze się wygląd

Światło jest **upieczone w kulach materiałowych** (`wizja/dane/matcap/`): porcelana, złoto, ametyst, mięsień – po jednej na dzień i na noc. Policzyliśmy je w studiu światła z dużym miękkim oknem z lewej u góry i liliową poświatą z dołu. Tablet płaci za nie jednym odczytem obrazka, a wygląda to jak render.

Do tego dochodzą trzy rzeczy, bez których obraz robi się plastikowy:

1. **Zacienienie zakamarków** policzone z góry i zapisane w bryle; barwione na fiolet (`#8D74BE` w dzień, `#140A2C` w nocy), nigdy na szaro.
2. **Miękki cień nerwu** na tym, co pod nim leży (liczony na bieżąco, promień 5,5 mm, przesunięty w prawo w dół, siła 0,62). To on sprawia, że nerw leży na kości, a nie jest na niej namalowany.
3. **Cisza kształtów**: bryły są gładkie. Wielokąty widoczne na obrysie to błąd.

### Nerw

- Rurka prowadzona po osi. Promień od 5,4 mm (n. kulszowy) do 0,2 mm (najdrobniejsze gałązki); zwęża się ku obwodowi; gałąź wychodzi z pnia płynnie, bez kolanka.
- **Nigdy nie znika z daleka**: najmniejsza grubość na ekranie to 2 px dla głównych pni, 1,6 px dla gałęzi i ok. 1,2 px dla drobnych gałązek.
- Z bliska (gdy ma ponad ok. 6 px grubości) widać pęczki włókien i poprzeczny połysk jedwabiu.
- Brzeg jest o jedną trzecią ciemniejszy niż środek – dzięki temu złoto trzyma się na jasnym tle bez obrysu.
- Za kością nerw prześwituje jako blada nić (krycie 0,20; wybrany 0,46). Nie trzeba niczego chować, żeby go zobaczyć.
- **Lepsze są własne rurki po osiach, nie gotowe siatki z modeli** – patrz punkt 12.

### Reszta ciała

| Warstwa | Na całej postaci | W okolicy | Po wybraniu nerwu |
|---|---|---|---|
| Czaszka mózgowa | szkło 0,13 | szkło 0,1–0,2 | bez zmian |
| Twarzoczaszka | szkło 0,34 | porcelana | bez zmian |
| Żebra i mostek | szkło 0,24 | porcelana; szkło 0,2, gdy zasłaniają temat | bez zmian |
| Kręgosłup | szkło 0,42 | porcelana albo szkło 0,5 | bez zmian |
| Obojczyk | szkło 0,55 | szkło 0,42 | bez zmian |
| Kończyny | porcelana | porcelana | bez zmian |
| Skóra | cienkie szkło, sam brzeg | o połowę słabsza | o połowę słabsza |
| Mięśnie | tylko na głębokości „mięśnie” | to samo | te, które nerw zaopatruje: różowe szkło 0,5 |
| Pole skóry | tylko na głębokości „skóra” | to samo | błękitny obrys 2,6 px, wypełnienie 0,22; po dotknięciu „Czuje” pełne |

### Nić głębokości

Jedna nić z czterema węzłami w lewym dolnym rogu. Podpisany jest tylko węzeł, na którym stoimy.

- **nerwy** – same nerwy i zarys ciała,
- **kości** – ustawienie wyjściowe,
- **mięśnie** – różowe szkło **po lewej stronie ciała**, prawa zostaje odsłonięta,
- **skóra** – mapa skórna: pola nerwów w błękitach fajansu z białą fugą, także po lewej stronie.

Zasada połowy: to, co zasłania, pokazujemy po jednej stronie. Druga strona zawsze zostaje z samymi nerwami, więc zawsze widać jedno i drugie.

### Kamera i poziomy zbliżenia

- Kąt widzenia 20° (spokojna perspektywa, bez zniekształceń). Cała postać: odległość 5420 mm, obrót 26°, lekko z góry (4°). **Nigdy na wprost**: mózgowie widziane dokładnie z przodu przypomina maskę.
- Okolica ma stały kadr wejściowy zapisany w danych (`OKOLICE` w `dane_karty.js`). Dobierz go tak, żeby struktury z listy napisów były odsłonięte, a jedna trzecia ekranu po stronie napisów była pusta.
- Co widać, zależy od odległości: ponad 3300 mm – pnie główne; do 1500 – także gałęzie pierwszego rzędu; do 760 – drugiego rzędu; bliżej – wszystko. W danych atlasu to pole `poziom`.
- Ruch: jeden palec obraca, dwa przybliżają i przesuwają, dwa szybkie dotknięcia przybliżają. Po puszczeniu ciało jeszcze chwilę płynie.

### Wybranie nerwu

1. Reszta nerwów zamienia się w porcelanowe nici (0,42 s). Wybrany zostaje złoty z całym rozgałęzieniem. Pień, od którego odchodzi, świeci tylko od rdzenia do miejsca odejścia.
2. Kamera leci do najlepszego ujęcia (1,3 s): cały nerw w kadrze, nie bliżej niż 880 mm. Ujęcie jest zapisane przy nerwie, nie liczone przypadkiem. Obraz przesuwa się w lewo tyle, żeby między nerwem a kartą zmieściły się nazwy (od 13 do 30% szerokości).
3. Pojawiają się jego mięśnie i pole skóry.
4. Raz przebiega impuls od rdzenia do końców (1,7 s).
5. Wysuwa się karta. Nić głębokości i „Schemat” znikają – na ekranie zostaje powrót, nerw, jego nazwy i karta.

---

## 6. Napisy na scenie

**Ile naraz** (cała postać / wejście do okolicy / po zbliżeniu):

| Telefon | Tablet | Komputer |
|---|---|---|
| 5 / 4 / 5 | 9 / 7 / 8 | 9 / 10 / 14 |

To są górne granice. Listy `podpisy` z rejestru są dłuższe – bierzemy z nich początek.

**Jak:**

- Bez ramek i tła. Czytelność daje jasna poświata wokół liter (w nocy ciemna) i to, że napis stoi w pustym miejscu.
- Cienka linia (1,1 px) prowadzi do kropki (8 px) na strukturze. Kropka zawsze siada na widocznym kawałku, nigdy na zasłoniętym.
- Tablet i komputer: napisy w dwóch równych kolumnach po bokach tematu. Telefon: przy krawędziach ekranu, na wysokości, gdzie nic nie leży. Długa nazwa łamie się na dwie linie (telefon od 20 znaków, reszta od 29).
- Napisy stoją poza całym wybranym nerwem, nigdy na nim.
- Linie się nie krzyżują i nie przechodzą przez cudzy napis.
- W ruchu napisy bledną do jednej piątej i stoją w miejscu. Po zatrzymaniu układają się na nowo.
- Gdy wybrany jest nerw, jego gałęzie nazywamy krótko: „g. głęboka”, nie „g. głęboka n. promieniowego”.
- Na całej postaci są tylko nazwy okolic (Ysabeau). Nazwy nerwów (Atkinson) pojawiają się dopiero w okolicy.

---

## 7. Mózgowie i rdzeń

> Wygląd struktur i przekrojów w 3D określa **punkt 20** (tkanka); ma pierwszeństwo przed tym, co niżej o ametyście, emalii i złocie.

- Trzy węzły głębokości: **kora → jądra → komory**. W „jądrach” kora staje się szkłem (krycie 0,20) i zostaje na miejscu, więc zawsze widać, gdzie leży to, co w środku.
- Szkło kory rysujemy **jedną warstwą** (tylko powierzchnia najbliżej oka). Szkło z wieloma warstwami wygląda jak brudny lód.
- Spoidła i drogi są złote, z delikatnym prążkowaniem wzdłuż włókien. Jądra są emaliowane, komory z wody.
- Po wybraniu jednego jądra pozostałe zostają jako ślad (krycie 0,2).
- Naraz pokazujemy najwyżej ósemkę nazwanych brył. Reszta jest, ale milczy, dopóki się do niej nie zbliżymy.
- **Przekroje w 3D** wyglądają jak plaster prawdziwego mózgu (punkt 20). **Przekroje na schematach** są rysowane. Wszystkie korzystają z tych samych płytek (`przekroje.js`: śródmózgowie, most, rdzeń przedłużony, skrzyżowanie piramid, część szyjna, piersiowa, lędźwiowa; `polkule.js`: przekrój czołowy półkul). Potrzebujesz innego poziomu – dodaj płytkę do tego pliku, nie rysuj własnej w schemacie.
- W przekroju na schemacie istota szara jest ametystowa, biała porcelanowa, pola czucia chabrowe, ruchu malinowe. Lewa połowa bez napisów, prawa z napisami w jednej kolumnie.

---

## 8. Schematy: język nici

Wszystkie schematy mówią jednym językiem. Kto zrozumie jeden, czyta następne bez legendy.

### Zasady

1. **Nerw to pęczek nici.** Każda nić ma początek, drogę i koniec. Żadna się nie urywa.
2. **Liczba nici coś znaczy**: korzenie, udział włókien (droga korowo-rdzeniowa: 11 + 4 + 5 = 55, 20 i 25%) albo przewagę ruchu czy czucia. Jeśli liczba nic nie znaczy, daj trzy nici.
3. **Barwa nici** mówi albo o korzeniu, albo o czynności. Nigdy o obu naraz.
4. **Każda nić kończy się znakiem**: wrzecionko = mięsień, płatek = skóra lub śluzówka, kropla = gruczoł, kula = zwój albo jądro, krążek z kropkami = przecięty koniec nerwu (kropki pokazują, z których korzeni ma włókna).
5. **Otwór kostny to pierścień**, przez który nici naprawdę przechodzą: tył pod nićmi, przód nad nimi.
6. **Nazwa nerwu biegnie wzdłuż niego**, jak nazwa rzeki na mapie, bez kreski. Kreski są tylko w przekrojach.
7. Kość, kanał i narząd to spokojne kształty z porcelany pod spodem.
8. Rysunek idzie od lewej (ośrodek) do prawej (obwód) albo od góry (kora) do dołu (rdzeń).

### Wymiary (pole rysunku 1280 × 800)

| Element | Wartość |
|---|---|
| Nić w splocie | 5,4 px + przerwa 0,3 |
| Nić w drzewku nerwu | 4,1 px + przerwa 0,25 |
| Nić w drodze przez piętra | 2,3 px + przerwa 0,2 |
| Budowa nici | ciemny brzeg, barwa, jasny refleks (0,26 szerokości) i cień pęczka |
| Treść rysunku | x 36–1240, y 84–760; lewy górny róg (do 330 × 76) jest zajęty przez tytuł |
| Odstęp między końcami nerwów | najmniej 52 px (nazwa + łacina) |
| Odstęp między wierszami napisów w przekroju | do 38 px |
| Pole dotyku na nici | nić + 18 px |

### Rodziny schematów

| Rodzaj | Układ | Barwa | Wzór |
|---|---|---|---|
| **Splot** | rdzeń z lewej jako ametystowa kolumna z segmentami; pnie, części, pęczki; długie nerwy na prawej krawędzi, krótkie u góry i u dołu | złoto według korzeni | `splot_ramienny.js` |
| **Drzewko nerwu** | jądra z lewej, potem kanał i otwory jako pierścienie, zwoje, cele na prawej krawędzi | czynność | `nerw_twarzowy.js` |
| **Droga** | stos płytek widzianych z góry, droga przechodzi przez wszystkie; obok na wprost to piętro, na którym jesteś; „winda” z nazwami pięter | czynność; odcienie = części drogi | `droga_korowo.js` |
| **Przekrój** | jedna płytka na wprost, kolumna nazw po prawej | istota szara, biała, pola czynności | `przekroje.js` |
| **Tablica powierzchni** | bryła 3D zatrzymana w stałym ujęciu na białej kartce; nazwy w dwóch kolumnach; pola (płaty, zakręty) w sąsiadujących odcieniach ametystu z białą fugą | ametyst | ta sama metoda co mapa skóry |
| **Mapa skóry** | postać na głębokości „skóra”; kończyna na kartce tylko wtedy, gdy trzeba pokazać przód i tył obok siebie | błękity fajansu, biała fuga | wzorzec, głębokość „skóra” |
| **Schemat połączeń** | kule (jądra) rozstawione tak, jak leżą w mózgowiu; między nimi nici; koniec nici to kolbka; droga główna gruba, poboczne po 1–2 nici | czynność; pobudzanie – kolbka jasna, hamowanie – kolbka ciemna | klocki z `znaki.js` |

### Co umie każdy schemat

- **Dotknięcie** nerwu, korzenia albo nazwy odcinka: jego nici zostają, reszta cichnie, wysuwa się karta.
- **„Przetnij”** (sploty i drzewka): dotykasz miejsca, dalej nici szarzeją, a karta mówi, co przestaje działać. Tam, gdzie Bochenek opisuje zespół porażenia, karta podaje jego nazwę i objawy.
- **„Puść impuls”** (drogi): iskra biegnie od początku do końca, a obok zmieniają się piętra.
- **„Na postaci”**: powrót do ciała z tym samym nerwem wybranym.

### Na mniejszym ekranie

- **Tablet w poziomie**: cały schemat naraz. Gdy wysuwa się karta, rysunek zmniejsza się dokładnie tyle, żeby końce nerwów zostały obok niej.
- **Telefon i tablet w pionie**: schemat jest **wstęgą** – ma pełną wysokość i przesuwa się w bok, od rdzenia ku nerwom. Napisów nie zmniejszamy. Po wybraniu wstęga sama przesuwa się do końca nerwu, nad kartę.
- **Droga w pionie**: wieża i lista pięter u góry, duży przekrój pod nimi, opis na dole.

### Jak zrobić nowy schemat

1. Skopiuj `wzor.js`. Wpisz odcinki (oś kawałka drogi i kolejność nici), nici (cel, droga, barwa), znaki i napisy.
2. `data-cel` = identyfikator struktury z rejestru. Dzięki temu schemat i postać podświetlają się nawzajem.
3. Najpierw ułóż drogi tak, żeby było jak najmniej skrzyżowań, potem dopisz nazwy. Jeśli nazwa się nie mieści, przesuń drogę, nie zmniejszaj liter.
4. Obejrzyj w 1280 × 800, 800 × 1280 i 390 × 844; dotknij każdego celu; przetnij w trzech miejscach.
5. Własne wzorniki w `<defs>` (przycięcia, maski, przejścia barw) nazywaj z przedrostkiem schematu, np. `droga-kora`. Kilka schematów leży w atlasie naraz i jednakowe nazwy się mylą.

---

## 9. Schemat i postać to jedno

- **Rozwinięcie.** Po dotknięciu „Rozłóż na schemat” kości i skóra gasną, a nerwy rozplatają się na nici i same układają się w schemat (2,1 s). Ostatni obraz 3D pokrywa się co do piksela z rysunkiem, więc zamiany nie widać. W drugą stronę tak samo (1,9 s).
- Żeby schemat umiał się rozwijać, każdemu jego odcinkowi trzeba przypisać oś nerwu na ciele (tabela `OS` w `przejscie.js`). Tego wymagamy od splotów. Drzewka i drogi mogą na początek wchodzić zwykłym przenikaniem.
- To, co wybrane, przechodzi razem z użytkownikiem w obie strony.
- Kto ma w systemie włączone ograniczenie ruchu, dostaje zwykłe przenikanie.

---

## 10. Karta struktury

Kolejność wierszy jest stała. Wiersz bez treści się nie pojawia.

1. Tytuł: pełna polska nazwa. Pod nią łacina.
2. Skąd: krążki segmentów w swoich złotach i jedno zdanie („pęczek tylny splotu ramiennego”).
3. **Porusza** – jedno zdanie; pełna lista mięśni po dotknięciu.
4. **Czuje** – jedno zdanie; dotknięcie wypełnia pole na skórze.
5. **Gałęzie** – ile; lista po dotknięciu, każda prowadzi do swojej karty.
6. **Którędy biegnie** – pierwszy odcinek; reszta w punktach po dotknięciu.
7. **Po uszkodzeniu** – co widać.
8. „Bochenek, s. …”.
9. Jeden przycisk: „Rozłóż na schemat” albo „Pokaż na postaci”.

Zwinięta karta mieści się na tablecie bez przewijania. Wiersz ma najwyżej 60 znaków, punkt listy najwyżej 90. Dla jądra, komory czy warstwy oka karta jest krótsza: jedno zdanie, gdzie leży, i najwyżej dwa bloki („Części”, „Należy do”).

---

## 11. Poruszanie się po atlasie

- **Dwa tryby** u góry: Układ nerwowy | Zmysły. W trybie Zmysły zamiast nich dochodzi pięć kamei: Oko, Ucho, Węch, Smak, Skóra.
- Droga jest zawsze ta sama: cała postać → okolica → struktura → schemat. Strzałka wstecz cofa o jeden krok.
- **Szukanie** jest jedno na cały atlas i zarazem jest spisem: puste pole pokazuje okolice i schematy. Rozumie polski bez ogonków i łacinę. Wynik od razu prowadzi na miejsce.
- **Spis schematów**: trzy kolumny (Sploty, Nerwy czaszkowe, Drogi; kolejne grupy pod nimi). Gotowy schemat ma miniaturę z prawdziwego rysunku.

### Zmysły

Wzór: gałka oczna **rozłożona wzdłuż osi jak obiektyw**. Suwak ją składa i rozkłada. Ściana ma okno od strony widza, więc po złożeniu widać trzy błony i dno oka. Barwy błon trzymają się reguły: włóknista – porcelana, naczyniowa – burgund, nerwowa – ametyst, włókna nerwu – złoto, ośrodki przezroczyste – szkło. Na telefonie oś staje pionowo.

Ten sam pomysł dla reszty:

- **Ucho**: trzy części jedna za drugą wzdłuż drogi dźwięku; ślimak do rozwinięcia w prostą wstęgę.
- **Węch i smak**: zbliżenie od narządu do komórki, trzy kroki jedną nicią głębokości.
- **Skóra**: klocek z rozsuwanymi warstwami; receptory to ametystowe kule na złotych niciach.

Gałki ocznej nie pokazujemy na wprost. Patrzymy z boku, żeby nie patrzyła na nas.

---

## 12. Rurki czy gotowe siatki

**Ładniejsze są własne rurki prowadzone po osiach nerwów** i to one są założeniem całego wyglądu. Gotowa siatka daje kształt, ale nie daje: jednakowej grubości z daleka, pęczków z bliska, płynnych odejść gałęzi, impulsu, wyrastania nerwów przy otwarciu ani rozwijania na schemat. Do tego gotowe siatki z różnych źródeł mają różną gładkość i widać szwy.

Jeśli jakiegoś nerwu nie da się poprowadzić po osi, siatka może zostać z tym samym złotym materiałem i cieniem. Wtedy ten jeden nerw traci impuls, wyrastanie i rozwijanie. Z tych samych osi korzystają schematy, więc każdy nerw głównego i pierwszego rzędu musi mieć oś.

---

## 13. Dzień czy noc

Zrobione są obie wersje tego samego ekranu, z jednego kodu.

- **Dzień** – jasna, porcelanowa scena. **Polecana jako wersja główna.** Pasuje do reszty strony, napisy czyta się bez ramek, a przejście na kartkę schematu nie błyska. Żaden znany atlas tak nie wygląda.
- **Noc** – głęboki ametyst i świecące złoto. Bardziej efektowna na pierwszy rzut oka, dobra wieczorem. Gorzej czyta się drobne nazwy, a schemat (biała kartka) po ciemnej scenie razi.

Propozycja: dzień na stałe, noc jako przełącznik. Koszt nocy to drugi komplet czterech kul i kilkanaście linii stylu. Schematy zostają jasne w obu wersjach.

---

## 14. Ruch

| Co | Czas |
|---|---|
| Przenikanie ekranów | 0,32 s |
| Karta | 0,42 s, `cubic-bezier(.3,.9,.3,1)` |
| Zmiana głębokości, przygaszanie | 0,4–0,5 s |
| Lot kamery | 1,3 s |
| Rozwinięcie na schemat | 2,1 s |
| Wyrastanie nerwów przy pierwszym otwarciu | 2,4 s, tylko raz |

Nic nie rusza się samo poza pierwszym otwarciem. Każdy inny ruch odpowiada na dotknięcie.

---

## 15. Czego nie robimy

- Żadnych twarzy ani stworków, także przypadkiem: mózgowia i oka nie pokazujemy na wprost, a skóra twarzy jest zawsze ze szkła.
- Napisów w ramkach i na czarnych paskach.
- Pasków z kilkunastoma przyciskami. Piąty przycisk na ekranie znaczy, że coś trzeba schować.
- Dwóch kart naraz.
- Tętnic i żył jako rur przez całe ciało. Naczynie pojawia się tylko jako punkt orientacyjny: blady, bez obrysu (np. t. pachowa w splocie).
- Szarych cieni, czerni, błyszczącego plastiku, siatki trójkątów na obrysie.
- Barw czynności jako ozdoby.
- Tęczy: każdy nerw innego koloru.
- Legend tłumaczących barwy. Jeśli rysunek ich wymaga, rysunek jest zły. (Spis jąder obok mostu w nerwie twarzowym to podpisy, nie legenda.)
- Pomniejszania liter, żeby coś się zmieściło.
- Skracania treści bez śladu: jeśli czegoś nie ma w karcie, ma być po dotknięciu.

---

## 16. Silnik musi umieć

**Obraz**

1. Kule materiałowe zamiast świateł (dzień i noc), zacienienie zapisane w wierzchołkach.
2. Nerwy jako rurki z osi, z najmniejszą grubością liczoną w pikselach ekranu.
3. Miękki cień nerwów na innych bryłach i bladą nić nerwu za kością.
4. Krycie osobno dla każdego obiektu, bez przebudowy całej sceny; szkło w jednej warstwie.
5. Pole skóry z równym obrysem w pikselach i mapę wszystkich pól naraz.
6. Obiekty tylko po lewej stronie (mięśnie, skóra).

**Ruch**

7. Lot kamery do kadru zapisanego w danych; ujęcie zapisane przy każdym nerwie.
8. Przesunięcie środka obrazu, gdy obok leży karta.
9. Impuls i wyrastanie wzdłuż osi (każdy punkt osi zna swoją drogę od rdzenia).
10. Rozwijanie nici na schemat: ta sama nić w 3D i na rysunku, z położeniem liczonym z prawdziwego miejsca rysunku na ekranie.

**Napisy i dotyk**

11. Limity osobno dla telefonu, tabletu i komputera.
12. Kropkę tylko na odsłoniętym miejscu; linie bez krzyżowania; na telefonie szukanie pustego miejsca.
13. Trafianie palcem w cienki nerw z zapasem 20 px (telefon 26) i z pierwszeństwem dla tego, co bliżej oka.
14. Jeden identyfikator struktury na postaci, w schemacie, w karcie i w szukaniu.
15. Gałęzie brać z rejestru, nie z tego, że osie się stykają. W modelach n. sromowy styka się z n. kulszowym, a n. mięśniowo-skórny z n. pośrodkowym, choć nimi nie są. Lista takich par: `NIE_GALAZ` w `dane_karty.js`.

**Lekkość**

16. Rysowanie tylko wtedy, gdy coś się zmienia. W ruchu mniejsza rozdzielczość, na spoczynku pełna.
17. Rysowanie tylko tego, co w kadrze. Cel: do 500 tys. trójkątów na klatkę na tablecie, do 10 poleceń rysowania. Wzorzec ma 670–860 tys. i to jest górna granica, nie cel.
18. Najpierw nerwy, kości i skóra; mięśnie i pola skóry dochodzą po pierwszym obrazie. Pierwszy obraz do 2 s.
19. Ustawienie „mniej ruchu” w systemie wyłącza loty, impuls, wyrastanie i rozwijanie.

---

## 17. Na granicy wykonalności

Warte próby, ale atlas jest kompletny i bez nich. Obok – co zrobić, jeśli się nie uda.

| Pomysł | Ryzyko | Zamiast tego |
|---|---|---|
| **Rozwijanie na schemat** dla każdego splotu (dla ramiennego działa) | trzeba ręcznie przypisać osie do odcinków; ok. 25 na splot | zwykłe przenikanie |
| **Przejdź wzdłuż nerwu**: kamera płynie od rdzenia do końca, po drodze odsłania to, co mija | ujęcia trzeba sprawdzić ręcznie, nerw chowa się za kością | punkty „Którędy biegnie” podświetlane po kolei |
| **„Przetnij” na ciele**: dotykasz nerwu na postaci, a mięśnie i skóra za cięciem gasną | trzeba znać kolejność gałęzi wzdłuż nerwu | cięcie tylko na schemacie |
| **Prawdziwy przekrój mózgowia** przesuwany palcem | ciężkie dla tabletu, brzegi cięcia trzeba domknąć | rysowane płytki |
| **Ślimak rozwijany w prostą wstęgę** | wymaga własnej bryły z osi | osobny rysunek |
| **Cały pień z jądrami w 3D i drogami naraz** | tłok | płytki + jedna droga naraz |

---

## 18. Co we wzorcu jest tylko próbą

- Pola skóry są namalowane w przybliżeniu, żeby pokazać wygląd. Prawdziwe granice ustala autor okolicy według Bochenka.
- Mięśnie są tylko po lewej stronie i tylko te, które ma przypisane nerw.
- Pełne karty ma dziewięć nerwów, dziesięć struktur mózgowia i dziewięć warstw oka. Pozostałe nerwy mają nazwę i gałęzie.
- Ucho, węch, smak i skóra to na razie tylko kamee w pasku.
- Tablica powierzchni i schemat połączeń są opisane, ale nie mają jeszcze gotowego wzoru.

---

## 19. Zanim oddasz okolicę albo schemat

- [ ] Obejrzane w 1280 × 800, 800 × 1280, 390 × 844 i 1440 × 900.
- [ ] Na spoczynku najwyżej cztery rzeczy do dotknięcia.
- [ ] Napisów nie więcej niż w tabeli z punktu 6; żaden nie leży na innym ani na ważnej strukturze.
- [ ] Zmrużone oczy: pierwsza rzecz, którą widać, to temat ekranu.
- [ ] Każda barwa znaczy to, co w punkcie 2.
- [ ] Nic nie przypomina twarzy ani stworka – obejrzane także w miniaturze.
- [ ] Każda informacja ma stronę Bochenka.
- [ ] Wybranie, zamknięcie i powrót działają z każdego miejsca.

---

## 20. Tkanka: realne struktury wyglądają jak prawdziwy narząd

Obowiązuje każdą nową okolicę. Szkło jest motywem strony, a nie materiałem narządów: w atlasie ma go być **ok. 40%**.

| Szkło | Tkanka |
|---|---|
| ramki, karty, przyciski, przełącznik, nić głębokości | jądra, kora, pień, móżdżek, rdzeń, nerwy, naczynia, narządy zmysłów |
| to, przez co się patrzy: zarys półkul wokół jąder (krycie .10–.16) | **wszystko, na co się patrzy** |

### Co robi z bryły narząd

Wzorem jest wątroba ze starszego atlasu. Pięć rzeczy naraz; gdy brakuje jednej, wychodzi plastik albo kolorowanka:

1. **Jedna naturalna barwa** z tabeli niżej, lekko złamana (nigdy czysty kolor z palety strony).
2. **Drobne plamki i ziarno**, jaśniejsze i ciemniejsze o kilka procent – żadna powierzchnia nie jest równa.
3. **Matowe, miękkie światło** z góry z lewej; zagłębienia ciemnieją na ciepły brąz, nie na fiolet.
4. **Wilgotny połysk rozbity na ziarnie**: małe, połamane bliki zamiast gładkiego lustra.
5. **Żadnej poświaty na brzegu** i żadnej przezroczystości.

Robi to jeden materiał: `tkanka` (`silnik/src/tkanka.js`; siła światła i połysku: `motywy.*.tkanka` w `wyglad.js`).

### Barwy tkanek

Pełna lista i jedyne miejsce zmian: `TKANKI` w `narzedzia/mozgowie_tkanka.py`.

| Tkanka | Barwa | | Tkanka | Barwa |
|---|---|---|---|---|
| kora na przekroju | `#C6A194` | | istota biała półkul | `#F3E4D6` |
| kora z zewnątrz | `#CFA898` | | torebka wewnętrzna, ciało modzelowate | `#F9EFE4` |
| skorupa, jądro ogoniaste | `#AB8273` | | gałka blada boczna / przyśrodkowa | `#CBA290` / `#D3AF9B` |
| wzgórze (jądra boczne) | `#C8A391` | | wzgórze: przyśrodkowe / przednie | `#B99281` / `#B58E7D` |
| przedmurze | `#B08A7D` | | ciało migdałowate, hipokamp | `#BF998B` |
| istota czarna | `#6A5650` | | jądro czerwienne | `#D0957F` |
| pień z zewnątrz | `#E3CDBA` | | móżdżek z zewnątrz | `#C89E8D` |
| komora (w głębi) | `#3B2826` | | splot naczyniówkowy | `#CF9184` na `#6B3230` |

Nowa struktura: weź barwę sąsiada o podobnej budowie i zmień jasność o 3–6%. Istota szara zawsze ciemniejsza od białej, im więcej włókien, tym jaśniej.

### Podział ma być bardzo widoczny – ale nie kolorami

W tej kolejności:

1. różnica jasności taka jak w preparacie (skorupa – gałka blada – torebka wewnętrzna);
2. cienka, czysta granica: ciemniejszy brzeg jądra, jasna blaszka między jądrami;
3. inna materia: włókna w istocie białej, pęczki w skorupie i gałce, ziarno w korze;
4. dopiero gdy dwa szare jądra 3D nadal się zlewają – domieszka akcentu, najwyżej 28%;
5. podpisy.

**Pełna barwa akcentu wchodzi tylko na strukturę dotkniętą albo wybraną.** Reszta zostaje naturalna, lekko przygaszona. Tęcza pól na przekroju jest błędem.

### Przekrój

Cały plaster jest naturalny, po obu stronach, a mózg za nim – z tkanki. Zanim pokażesz obraz, zapytaj: czy to mogłoby być zdjęcie z atlasu preparatów? Porównaj z ryciną Bochenka: ten sam układ, te same różnice jasności.

Wzór: widoki `przekrój czołowy` i `przekrój poziomy` w `o-jadra-podstawne`; przed i po: `wizja/przekroj-przed-po.png`.

![Przekroje przed zmianą i po niej](wizja/przekroj-przed-po.png)

Bryły z tkanki (próba na okolicy w budowie): barwy naturalne z domieszką akcentu, pola kory zabarwione, a nie zamalowane, szkłem tylko sąsiedzi w tle.

![Bryły z materiału „tkanka”](wizja/tkanka-przyklad.jpg)
