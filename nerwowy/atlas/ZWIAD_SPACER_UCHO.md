# Zwiad: „spacer po uchu” na silniku gry

Sam odczyt kodu i dzienników. Gry nie uruchamiałem. Zmierzyłem tylko wagę paczek (próbne sklejenie esbuild poza repozytorium). Ścieżki gry są względem `serduszkarum/atlas3d/`.

## Werdykt

- **Droga (a):** silnik gry jako osobny ekran „Wejdź do ucha”, ładowany na żądanie. Atlas przekazuje mu siatki ucha i pokazuje karty.
- **Strona:** 1–2 nowe pliki, ok. 0,75 MB kodu (ok. 0,22 MB po spakowaniu) plus ewentualnie wnętrze ucha.
- **Praca:** 5–9 godz. jednego autora przy modelu z gotowym wnętrzem do chodzenia; bez niego +2–4 godz.
- **Zalecane cięcie:** chodzić po przewodzie, jamie i przedsionku, a kanały i ślimak oglądać z przedsionka (ew. jeden kanał jako przejażdżka). Zmniejsza to największe ryzyka.

## 1. Jak silnik przyjmuje świat

**Kontrakt.** Mały świat to moduł w `gra/swiat/` z funkcją `zbuduj(...)`, która oddaje `{ru, g, karty, wejscia, kraina(s), rysuj?, rytm?}` (`gra/PROJEKT.md` §0; rejestr `gra/swiat/mikro.js`). Sam taki plik nie wystarczy na osobny spacer: `Gra.otworz` w `gra/gra.js` na sztywno buduje całą trasę pokarmową (`calosc(...)`), a mikroświat otwiera się tylko z niej. Trzeba napisać:

1. plik świata ucha (oś trasy, siatki, skala, miejsca kart);
2. małą własną pętlę zamiast `gra.js` (ruch, kamera, rysowanie) na modułach `gra/silnik/`. `gra.js` ma ok. 200 bardzo gęstych linii (71 KB) i 14 różnych odwołań do świata trasy (`J.*`), więc wycinanie go byłoby gorsze niż napisanie 150–250 linii z przeniesionymi funkcjami `ruch`, `kamera`, `rysunek`;
3. skrypt budowania (wzór `gra/narzedzia/buduj_gre.mjs`).

**Geometria i kolizja.** Potrzebne są dwie rzeczy naraz:

- **Oś** – obiekt `Rura` (`gra/silnik/rura.js`, klasa `Rura`). Z niej biorą się „dół”, pozycja (s, x, y), skala maskotki i końce świata. Ramę przenosi wzdłuż osi, więc „podłoga” obraca się razem z trasą (pionową pętlę da się przejść).
- **Ściany** – dowolne trójkąty. `gra/silnik/fizyka.js`, funkcja `bryly` i klasa `Siatka`, bierze każdą nieprzezroczystą siatkę świata i buduje kratkę przestrzenną. Maskotka **może chodzić po komorze o nieregularnych ścianach**, nie tylko po rurze. Sala jamy ustnej działa właśnie tak (`gra/swiat/sala.js`, funkcja `podepnij`).

Warunki dla ścian (`fizyka.js`, funkcje `wolne`, `naPewno`, `krok`):

- wnętrze musi być zamknięte, z normalnymi do środka albo `DoubleSide`; przez dziurę „strażnik” cofa maskotkę w ostatnie dobre miejsce;
- funkcja podłogi osi (`ru.y`) musi w przybliżeniu zgadzać się z siatką (start i przenoszenie, `osadz`);
- ciało to kula o promieniu 0,36 wysokości, więc przejście musi mieć ok. 0,75 szerokości i ponad 1 wysokość maskotki;
- wchodzi na stok do ok. 56°, próg do 0,4 wysokości (stała `F`).

**Rozgałęzień jedna oś nie ma.** Trzy kanały i ślimak wychodzące z przedsionka to osobne światy z przejściem między nimi albo tylko widok.

**Kamera** (`gra/silnik/kamera.js`, `kamera().krok`): kulka o promieniu 0,42 wysokości na sprężynie, ślizga się po tych samych trójkątach, domyślnie 3,4 wysokości za maskotką. Kierunek ustawia tylko palec. W ciasnocie podjeżdża, a `gra.js` (`rysunek`) robi maskotkę przezroczystą i przechodzi w widok z jej oczu.

## 2. Co da się wyłączyć

Przełącznika w opcjach nie znalazłem. Są to osobne pliki, podpięte na sztywno w `gra/gra.js`:

| Mechanika | Pliki | Miejsce w `gra.js` | Wyjęcie |
|---|---|---|---|
| zagrożenia, wrogowie, przegrana, punkty zapisu | `gra/wyzwania.js`, `gra/wrogowie/` | `wyzwania(...)`, ok. l. 172–173 (owija `krok`, `ruch`, `rysunek`, `wejdz`) | łatwe |
| zbieranie, tematy, zegar świata | `gra/tematy.js`, `gra/panel/tematy*.js` | `tematy(...)` l. 37 oraz wywołania `TEM.*` w pętli, `ruch`, `rytm`, `znaki`, `idz` | wplecione |
| nauka i pytania | `gra/nauka.js`, `gra/panel/nauka-*.js` | `P.nau.swiat(...)` ok. l. 175; tworzone w `gra/panel.js` | łatwe w `gra.js`, związane z panelem |
| zapis postępu | `gra/panel/magazyn.js` (`localStorage`) | panel, `jakosc.js`, `podpisy.js` | wystarczy nie wołać |

W nowej małej pętli żadnej z nich się po prostu nie importuje. `gra/panel.js` (mapa, dziennik, kolejka kart) też nie jest potrzebny; gałkę i przeciąganie widoku można przenieść z jego obsługi `pointerdown`/`pointermove` (kilkadziesiąt linii).

## 3. Pokazywanie struktur

Gotowego „dotknij bryły → karta” **nie ma**. Są części:

- `gra/podpisy.js`: kropka, linia i nazwa przy strukturach w pobliżu; krótkie stuknięcie **nazwy** pokazuje jedno zdanie (`gorT`, `opis`). Dane z `gra/tresc/podpisy.json`, punkty liczone osobnym skryptem.
- `gra/nauka.js` (ok. l. 111): rozpoznaje stuknięcie w obraz (mniej niż 11 px i 500 ms) i dobiera najbliższy punkt podpisu.
- `gra.js`, `rysunek`: karta wyskakuje po zbliżeniu się na 3,6 wysokości.
- `gra/panel/preparaty.json` to zdjęcia preparatów – tu zbędne.

Do napisania: stuknięcie → promień (`THREE.Raycaster`) w siatki z identyfikatorem struktury → `na.karta(id)`, ok. 40–60 linii. Kartę najprościej pokazać kartą atlasu (`nerwowy/atlas/silnik/powloka/karta.js`), z danych rejestru.

## 4. Maskotka

- Jeden plik `gra/maskotki/maskotka.js` (664 linie, 82 KB źródła; **54 KB po sklejeniu, 23 KB po spakowaniu**, bez three.js). Nie importuje nic i nie ma plików obrazów; teksturę włosów liczy sama (`teksturaWlosow`).
- `maskotka(THREE, opcje)` → `{obj, krok(dt, stan), zwolnij(), warstwy(n)}`; `obj` ma wysokość 1, stopy w y = 0, przód −Z.
- Potrzebuje three.js i dwóch świateł sceny (`lights: true`).
- **Skalowanie:** maskotki się nie powiększa. Świat dzieli się przez jej skalę `k` w mm (`PROJEKT.md` §1; w `Rura`: `k = promień / miara(s)`). „Większy pluszak” to mniejsza `miara`. Skalę można płynnie zmieniać wzdłuż trasy.
- **Da się wziąć bez reszty gry.**

## 5. Waga i liczba plików

Źródła z gry dla jednego świata bez mechanik:

| Część | Pliki | Źródło | Po sklejeniu / po spakowaniu |
|---|---|---|---|
| silnik: `rura`, `fizyka`, `kamera`, `tkanka`, `kafle`, `pozniej`, `jakosc` (+ `panel/magazyn.js`) | 8 | ok. 108 KB | 68 / 31 KB |
| maskotka | 1 | 82 KB | 54 / 23 KB |
| three.js (tylko używane części) | biblioteka | – | ok. 540 / 135 KB |
| razem zmierzone | 9 | ok. 190 KB | **664 / 190 KB** |
| nowy kod (pętla, świat, sterowanie, styl) – szacunek | 2–3 | – | 40–80 / 15–25 KB |

Opcjonalnie `panel/obrot.js` i `panel/mysz.js` (razem ok. 6 KB).

- **Na stronie:** jeden `ucho.js` ze wszystkim w środku. Geometria: 0 nowych plików, jeśli atlas przekaże rozkodowane tablice ze swoich paczek (`silnik/src/dekoder.js`, `rozpakuj` oddaje `poz`, `nor`, `idx`, `obiekty`); 1 plik, jeśli wnętrze do chodzenia będzie osobne (rząd 0,2–0,6 MB, szacunek).
- **Biblioteki:** tylko three.js, wbudowane w paczkę.
- **Sieć:** w sklejonym silniku z maskotką nie ma `fetch` ani `XMLHttpRequest`. Jest `new Worker` z adresu `blob:` (`silnik/kafle.js`, `zacznijKafle`); gdy się nie uda, liczy na głównym wątku. Czy strona-artefakt go przepuszcza – **nie ustalone**.
- `fizyka.js` importuje `swiat/usta-material.js` (tylko `RUCH`, `NAG`). Przy budowaniu trzeba podstawić dwulinijkową zaślepkę (sklejenie z nią przechodzi).
- Próbny pomiar nie obejmuje `gra.js`, `panel.js` ani treści; cała gra to 3,6–4,5 MB (`gra/podglad/`).

## 6. (a) osobny ekran czy (b) przeniesienie do silnika atlasu

**Za (a):**
- ruch, kolizja, kamera i maskotka działają i były poprawiane po próbach właściciela;
- ładuje się tylko po wejściu, 1 plik, silnik atlasu zostaje prawie nietknięty (`uspij(true)` na czas spaceru);
- jest wzór osadzenia gry w atlasie (`dziennik/GRA-WEJSCIE.md`, ok. 1 godz.).

**Za (b):** jeden kontekst WebGL, mniej o ok. 550 KB, gotowe w atlasie nazwy, karty i wybieranie struktur.

**Przeciw (b):** maskotka stoi na three.js (`ShaderMaterial` z wstawkami świateł i tonów, `InstancedBufferGeometry`, `DataTexture`, kwaterniony, macierze), a fizyka i kamera na `THREE.Vector3` i `THREE.Mesh`. To przepisanie, szacuję +4–8 godz. i ryzyko, że pluszak będzie wyglądał inaczej. Wygląd atlasu (kule materiałowe, porcelana – `silnik/src/wyglad.js`) i tak nie daje żądanego realizmu.

**Polecam (a).** Granica między nimi: atlas → geometria z identyfikatorami; spacer → atlas: `karta(id)`, `wyjdz()`.

## 7. Wygląd

- Światło jest wspólne: `gra/silnik/tkanka.js`, `GLSL_SW` (`swiatlo2`, `zamgl`, `wyjscie`): światło kierunkowe, „latarenka”, góra/dół, mokry połysk, prześwit czerwieni, mgła. Bez cieni rzucanych i bez odbić otoczenia.
- **Da się uzyskać wiarygodną kość i śluzówkę:** `mokro` i `prze` są per wierzchołek (kość: niski połysk, bez prześwitu; śluzówka: mokra, z prześwitem), barwy z wierzchołków, mgłę można prawie wyłączyć (`uGest`).
- **Na sztywno w shaderze:** ciepły, różowy cień w zagłębieniach, czerwona barwa prześwitu, podbicie nasycenia 1,16. Dla kości potrzebna własna kopia `GLSL_SW` z tym wyłączonym.
- `materialSciany` wymaga atrybutów siatki-rury (`aT`, `aOs`, `aBar`, `aMix`, `aUv`). Dla siatek z modelu trzeba nowego, krótkiego materiału na tych samych funkcjach, z fakturą kości liczoną w kodzie (jak `kafle.js`) i zacienieniem zagłębień policzonym przy budowaniu.
- Efekt to realistyczny model anatomiczny, nie fotografia.

## 8. Szacunek

**Z dzienników** (jeden autor = jeden wykonawca):

| Praca | Czas | Źródło |
|---|---|---|
| 4 małe krainy z gotowym silnikiem i klockami | 45–60 min, ok. 11–15 min na krainę | `dziennik/GRA-BUDOWA-1.md`, `-3.md` |
| 3 małe krainy | ok. 35–45 min | `-4.md`, `-5.md`, `-6.md` |
| sala nie będąca rurą (jama ustna) z mikroświatami | ok. 1 godz. 10 min | `GRA-SWIAT-USTA.md` |
| późniejsze poprawki: fizyka, kamera | po 35–50 min | `GRA-FIZYKA.md`, `GRA-KAMERA.md` |

Małe krainy były proceduralne i w gotowej pętli, więc ucho będzie droższe: nowa pętla, obce siatki, inny materiał.

| Spacer po uchu | godz. |
|---|---|
| pętla, sterowanie, ładowanie z atlasu | 1–1,5 |
| świat: oś, siatki, skala, przejścia przez wąskie miejsca | 2–3 |
| materiały i światło | 1–1,5 |
| dotknięcie → karta | 0,5–1 |
| próby na rozmiarach tabletu i telefonu, poprawki | 1–2 |
| **razem** | **5–9** |

Zależy od: czy model daje zamknięte wnętrze z nazwanymi częściami (bez tego +2–4 godz.), czy kanały i ślimak mają być przechodzone pieszo (+2–3 godz.), ile poprawek po próbie na tablecie. Budowa samego modelu ucha nie jest wliczona.

## 9. Trzy ryzyka

1. **Model z atlasu to nie wnętrze do chodzenia.** Siatki ucha to bryły do oglądania z zewnątrz. Skrzynka jamy bębenkowej z sześcioma ścianami jest dopiero do zbudowania, kość w ciele jest lita, a `scala-vestibuli` łączy przedsionek z trzema kanałami i wymaga podziału (`dane/sceny_ucho.json`, `o-jama-bebenkowa`, `o-blednik`). Spacer potrzebuje szczelnej skorupy z otworami między częściami. Trzeba to wpisać w zlecenie modelu od razu.
2. **Ciasnota i rozgałęzienia.** W siatkach źródłowych: przewód słuchowy średnio ok. 4,7 mm, błędnik ok. 1,1–1,5 mm; jama między błoną a ścianą przyśrodkową miejscami 2–3 mm. Przy pluszaku ok. 1 mm jama jest w sam raz, ale kanały są za wąskie: skala musiałaby tam maleć do ok. 0,4 mm. Okienka są zamknięte (strzemiączko, błona), więc przez nie prowadzi przeskok, nie chodzenie. Kosteczki w środku jamy to przeszkody, na których łatwo się zaklinować.
3. **Kamera i płynność w małej komorze.** Kamera będzie często spadać do widoku z oczu maskotki, a kosteczki będą ją zasłaniać (trzeba przenieść wycinanie `KOLO` z `gra.js`). Płynność na tablecie z Androidem: **nie ustalona**; obciążają futro (do 28 warstw), materiał pełnoekranowy i atlas trzymany w pamięci. Pomaga `silnik/jakosc.js`, ale potrzebna wczesna próba na urządzeniu.

**Rada do budowy:** przy wczytaniu powiększyć model ok. 10 razy. Silnik ma stałe w milimetrach (krok osi 0,5 i okno wygładzania skali 10 w `Rura`, kratka od 0,3 w `bryly`), dobrane do narządów wielokrotnie większych niż ucho.

## Nie ustalone (trzeba uruchomić)

- zachowanie fizyki na siatkach ucha przy tak małych wymiarach – próba: sama jama z kulą zastępczą (`silnik/maskotka_zast.js`);
- płynność na tablecie z Androidem – `?miernik=1` w atlasie i licznik w grze;
- `Worker` z `blob:` w stronie-artefakcie;
- dokładne prześwity jamy w kilku przekrojach (tu tylko średnie z objętości i pola).
