# Atlasy 3D (tętnice, żyły, oddechowy, pokarmowy) – skrót decyzji i doświadczeń

Skróty źródeł (ścieżki od `serduszkarum/atlas3d/`, liczba = wiersz): **U** USTALENIA.md, **S** STAN.md, **P** PLAN.md, **BO/BP/BR/BZ** BRIEF_ODD/POK/REGION/ZYLY.md, **OD** dziennik/POK-ODKRYWANIE.md. Nazwy plików `.js` to `silnik/atlas3d_src/`. „Właściciel” = jego słowa lub decyzja; reszta to ustalenia wykonawców.

## 1. Napisy i tłok

- Skarga na tętnice i żyły: „za dużo napisów na ekranie, chyba za dużo żył, gdy się nie przybliży, i napisy zbyt duże; na telefonie na pewno jest rozpierdol” (BO koniec; S 13).
- Obowiązuje (zastąpiło 15 napisów na telefonie i 24 na komputerze): **telefon 6–8, tablet 12, komputer 16** naraz, małe lekkie litery (BO koniec; BP „Uwagi użytkownika”; S 13). Zasadę „na całej postaci główne części, drobne po przybliżeniu” właściciel chwalił (BP).
- Dla nowego atlasu właściciel chce na tabletach jeszcze mniej niż dotąd, na komputerze może być tak samo (`nerwowy/atlas/ZLECENIE_WSPOLNE.md`).
- W kodzie limit liczy się na kolumnę (po dwie): progi szerokości to telefon < 720 px, „tablet” < 1000 px, powyżej jak komputer. Tablet 1280 px poziomo dostaje więc limit komputera (podpisy.js ok. w. 84).
- Telefon: 3 na kolumnę na całej postaci i po wyborze, 4 po przybliżeniu. Sprawdzian („Sprawdź się”) ma wyższe limity (tamże).
- Układ: dwie równe kolumny po bokach tego, co oglądane, cienkie odnośniki bez krzyżowania, wybór liczony kilka razy na sekundę z histerezą (nagłówek podpisy.js).
- Litery (motyw.js w. 37–50): komputer 12,5 px (waga 580), ≤ 1000 px 12 px, ≤ 719 px 10,8 px (waga 550, szerokość do 104 px). Wybrany 14 px (telefon 11,5) na czerwonym tle.
- Kropka promień 2,3 px (wybrana 3,4, złota), linia 1 px (1,5) z obwódką 3 px (podpisy.js w. 124–125). Kropkę i napis można dotknąć (main.js `klik`).
- **Kropka nigdy nie może wskazywać innego narządu** ani pustki; gdy części nie widać albo jest wygaszona, podpisu nie ma (U 497). Osiągnięte dla pokarmowego: 0 na obcym, 0 w pustce; oddechowy ma łagodniejszą zasadę i nie jest 0/0 (OD „GOTOWE”).
- Dwie nazwy nie powinny wskazywać tego samego miejsca; podpisy omijają przyciski i karty leżące na płótnie (podpisy.js; U 83, 132).
- Uwagi z przeglądu pokarmowego: napisy ucinane pod przyciskami po prawej, długie odnośniki krzyżujące się w pęku, pojedyncze zęby zamiast ważnych części (raporty/FLAGI-przeglad.json nr 7, 22, 23, 47). Dawne „zewnątrzotrzewnowe” obcinało się na telefonie (U 367).

## 2. Odkrywanie przy zbliżaniu

- Życzenie pierwotne: „jak dużego chłopka przybliżam, to płynnie mi się pokazują nowe tętnice” (P 5).
- Pierwsze podejście w pokarmowym zawiodło: części pojawiały się dopiero po kliknięciu („w atlasie pokarmowym nic prawie nie ma, ze 40 nazw”, S 51).
- Poprawka właściciela: „nie może być widać od razu, natomiast jak ja nawet przybliżam, to nie widać. Na tętnicach jest to doskonale” (U 496). **Wzór = tętnice**: cała postać – tylko główne rzeczy; wejście w okolicę – ok. 4–6 nazw; przybliżanie dokłada piętro po piętrze, oddalanie chowa, obracanie pokazuje drugą stronę. Zastąpiło miarę „≥ 6 na telefonie i 9 na komputerze po wejściu”.
- Miara celu: samym przybliżaniem i obracaniem ≥ 80% nazw widocznych z zewnątrz (U 496). Wynik: 14% → 92% (OD „GOTOWE”).
- Naczynia: ważność `p` 1–4; `p` 1 widać od razu, 2 od ok. 1,2–1,3×, 3 od ok. 2,2×, 4 od ok. 4,2× (U 85; dane.js w. 50–65). Bez `p` próg liczy się z promienia i długości.
- Naczynie wyrasta płynnie między progiem m a 1,42·m; gałąź rusza dopiero, gdy rodzic dorósł do miejsca jej odejścia (dane.js).
- Im dalej od środka kadru, tym później; na małym ekranie też nieco później (main.js `odsun`).
- Cała postać: tylko ok. 29 głównych pni (S 13; listy `PNIE`, `DRUGIE` w dane.js).
- Żyły same ruszają 15% później (właściciel: za dużo naraz; S 139). W trybie „Tętnice + Żyły” gałęzie dopiero przy 1,56× większym zbliżeniu (S 134).
- Bryły (oddechowy, pokarmowy): progi `p` 2/3/4 ≈ 1,22× / 2,1× / 3,7× (dane.js `PROG_O`).
- Pokarmowy/oddechowy – liczba nazw rośnie z powiększeniem (odkryj.js `odkIle`): w okolicy tel/tab/pc od 4/5/6 do 8/12/16; wejście 6 (tel 4); ×1 → ×3: 6 → 15; oddalenie wraca do 6 (OD „GOTOWE”).
- Problem: przy dużym zbliżeniu liczba nazw spadała (za rzadkie punkty zaczepienia) → dosiewanie punktów promieniami w kadrze (OD 20:35–20:50). Powyżej ok. ×3–4,5 nadal spada (OD „GOTOWE”).
- Części po wybraniu rodzica widać nadal: po wyborze to, co było widać przed nim, zostaje (main.js `wzS`).

## 3. Dotyk i kamera

- Skarga: „ciężko się poruszać na dotykowych ekranach” (U 239).
- **Jeden palec zawsze obraca**, w bok i w pionie, na każdym przybliżeniu. Zastąpiło jazdę wzdłuż ciała po przybliżeniu (właściciel; S 15; BP; kamera.js w. 51).
- **Dwa palce**: przybliżanie i przesuwanie; skręt dopiero po wyraźnym obrocie palców (ok. 15°) i nie przy szczypaniu (kamera.js; `latka_dotyk.py`).
- Stuknięcie dwoma palcami = oddalenie; dwa stuknięcia = przybliżenie; dwa stuknięcia z przeciągnięciem = zoom jednym palcem; przytrzymanie = lupa z nazwą (kamera.js w. 51–53).
- Dotknięcie w trakcie rozpędu tylko zatrzymuje; trzeci palec i nasada dłoni ignorowane; palec zostały po szczypaniu nie szarpie widokiem (tamże).
- Mysz i rysik: przeciąganie obraca, prawy przycisk przesuwa.
- **Wybór nigdy nie oddala** (właściciel; S 15; BP): kadr zostaje albo ustawia się idealnie na strukturę.
- Po dotknięciu: kąt zostaje, skala nie maleje, co najwyżej lekkie przesunięcie lub dobliżenie drobnej rzeczy. Z wyszukiwarki/schematu: widoczne zostaje; do niewidocznego lot z najlepszej strony, oddalenie tylko tyle, ile trzeba (`latka_dotyk2.py` `KADRUJ`).
- Kadr po wyborze: w wolnej części ekranu nad kartą; pomija części, które scena chowa (U 411).
- Wysunięcie karty nie zmienia powiększenia ani tego, co wyrosło (kamera.js `calosc`, `marB`).
- Przy otwartej karcie dotknięcie tuż obok naczynia (38 px) nie zamyka jej (`latka_dotyk2.py`).
- Kamera „obrotowego stolika”; nie wchodzi do wnętrza ciała (dalsze zbliżanie zwęża kąt) (kamera.js w. 1–2).
- `prefers-reduced-motion`: bez lotów i pulsu (P 42). Zmiana układu zostawia kamerę (P 63).
- Gładzik na laptopie: dwa palce przesuwają, rozsunięcie przybliża, przyciski „+”/„−”; osobny `silnik/gladzik.js`; Safari nie sprawdzone (S 141–142).

## 4. Wygląd

- Start: „dupy ten projekt nie urywa, przynajmniej jest przejrzyste, zrób to lepsze, dużo lepsze” (P 5). Przejrzystość = zaleta nr 1 (P 6).
- Po publikacji właściciel zadowolony („Jest super”, BO; „zachwycony”, BP).
- Dwa motywy: **noc** (domyślny; ciepła głęboka ciemność, nie granat z neonem; ciało jak rzeźba, tętnice krwiste z połyskiem) i **dzień** (kremowe tło) (P 42).
- „Wygląd atlasu zostaje ciemny jak jest”, starego 2D nie przywracać (właściciel; S 134).
- Barwy nocy (motyw.js `MOTYWY`): tło #33241f → #0d090a, tętnica #e0232c, głęboka #7d0a14, złoto wyboru #ffcf6b. Barwy brył: `KRYCIE_BAR`, `BARWY_O` (tamże).
- Krew odtlenowana niebieskofioletowa (P 64), układ wrotny morski, żyły płucne czerwone (U 170).
- Kości: kość słoniowa z cieniem w zagłębieniach; mięśnie: przygaszone wino z włóknem; skóra: szklista otoczka znikająca przy zbliżaniu (P 42).
- Kroje Plus Jakarta Sans / Fraunces; ruch miękki z bezwładnością (P 42).
- Po wyborze: niezwiązane naczynia półprzezroczyste, drobne się chowają, narząd wybranego naczynia wyraźnieje (U 57, 84).
- Narządy (pokarmowy): wybrany pełny, reszta układu szklista (10%), szkielet blaknie (U 258); dalszy ciąg przewodu krycie 0,28, żeby nie kończył się uciętym otworem (OD).
- **Układy zawsze osobno**: „nie wszystkie na raz, bo (…) będzie rozpiździel” (P 63). Wyjątek dodany później na prośbę: tryb „Tętnice + Żyły” (S 134).
- Żadnych twarzy ani postaci ułożonych z kości czy narządów (P 10; BP).
- Gałki oczne na całej postaci lepiej schowane (czaszka „patrzy”); widać je przy tętnicy ocznej (U 58, 72).
- Uwagi z przeglądu, co psuje wygląd: bryły wiszące w powietrzu z urwanymi końcami, płaskie „kartonowe” schematy, wybrana część, która nie świeci, gęsty krzak naczyń zakrywający narząd (FLAGI-przeglad.json nr 8, 13, 14, 46).

## 5. Karta struktury, spis, szukanie, tryby

- Klik w naczynie = lot, podświetlenie, droga krwi od serca i **dwa schematy**: jego gałęzie oraz gałęzie naczynia, od którego odchodzi, z nim zaznaczonym (właściciel; P 6).
- Strony gałęzi na schemacie 2D i 3D są te same (U 67). Klik w gałąź schematu = zwykły wybór.
- „Rozłóż na schemat”: naczynie odkleja się od ciała i prostuje w płaski schemat; pierwszy klik w tło tylko składa schemat (U 74; rozklad.js).
- Karta/panel: nazwa polska, łacińska, angielska (FIPAT, własne z `~`), opis, zespolenia, strony, wyszukiwarka, sprawdzian, numerki (P 39; BP).
- Bryły zamiast schematów mają „Należy do” i „Części” (`silnik/osadz3d.md`). Model powiększony: karta mówi „powiększenie ok. N×” (U 283, 330).
- Pokarmowy: przełącznik „Narząd · Tętnice · Żyły” z drzewkiem dopływu (`silnik/osadz_pok.md`); wcześniejsze „Naczynia chłonne i nerwy” usunięte.
- Spis części: przycisk „Spis · N” (na telefonie lewy dolny róg), rząd przycisków w dwa wiersze, żeby nie nachodził na ikony (U 499; OD 19:45).
- Szukanie zna inne nazwy z pola `alias` (U 252).
- Sprawdź się: „Nazwij”/„Wskaż”; poprawione: czyszczenie starego znacznika, na całej postaci pytania tylko o duże narządy, w okolicy tylko o widoczne, rodzaj gramatyczny (OD „Panel”).
- Powrót o jeden poziom: z podwidoku naczyń do narządu („‹ Wątroba”) (S 104).
- Płeć: przełącznik ciała; struktura tylko jednej płci po wyborze sama przełącza ciało, nazwy żeńskie inne (U 123, 171).
- „Sprawdź się”, numerki, ŁAC/ANG i noc/dzień działają także na planszach (P 47). Bez WebGL otwierają się plansze (osadz3d.md).

## 6. Plansze i schematy

- Właściciel: „plansze też mają być, natomiast zamiast 28 np. 8 różnych” (P 44–47). Zastąpiły dawne tablice 2D (te usunięte, S 16).
- Plansza = ujęcie główne + 1–3 mniejsze, komplet podpisów, klikalne, „Pokaż na człowieku” wraca w tym samym kadrze (P 47; U 121).
- Rysowane z tego samego modelu 3D (`silnik/buduj_plansze.js --uklad t|z|o|p`; scenariusze `silnik/plansze_src/ujecia*.js`); gotowe obrazy .webp, nie liczone w telefonie.
- Po każdej zmianie osi/brył przerysować (tylko zmienione ujęcia); na końcu wypisują „BEZ PODPISU” (U 118, 127).
- `--silnik` przerysowuje wszystko i bierze bieżący wygląd; plansze tętnic i żył mają zamrożoną ciemnię (osadz3d.md).
- Problemy: rysowanie trwa (pokarmowe 6–8 min, w tle); na wolnym łączu paczkowana plansza dochodzi później (np. 5,4 s zamiast 3,4 s; dziennik/POK-SILNIK-P.md); przegląd telefonu: w powiększonej planszy ok. 40 napisów, obraz malutki (FLAGI-przeglad.json nr 25; w źródłach nie znalazłem potwierdzenia naprawy).

## 7. Rury (naczynia)

- Dane `dane3d*.json`: `{v:1, e:[{i, s:'L'|'P'|'S', cz?, od:[nr egzemplarza rodzica, ułamek 0–1], dl, os:[mm·20], r:[mm·50], p?, widok?, plec?, w_kosci?, kol?}]}` (P 23; U 111). Na stronie spakowane `{v:2, z: base64(gzip)}`.
- Współrzędne mm: x+ = lewa strona ciała, y− = przód, z = góra (P 16).
- Region: skrypt Pythona (`lib/tetnice.py`, `lib/zyly.py`): `z_bazy` albo `dodaj` (punkty kontrolne z siatek, nie na oko), `sprawdz`, `sklej` (lustro lewej na prawą, dociągnięcie początku do osi rodzica) (BR). Po `sklej`: `silnik/widoki.py` (kierunki patrzenia; bez tego silnik zgaduje, U 81).
- Żyły: oś zaczyna się w UJŚCIU i biegnie na obwód; `od` = żyła, do której uchodzi (BZ 2).
- Zasady kształtu: promienie realne i ≤ rodzic, koniec zwężony, bez patyków i ostrych załamań, przedłużenia stykają się z tym samym promieniem (BR 4–5). Sploty = czytelna siatka oczek, nie kłębek (BZ 6).
- Silnik: wszystkie rury w jednej siatce, stan w teksturze (rury.js).
- **Pętle w `od`**: gałąź z `od=<to samo id>` wybierała samą siebie → osierocone naczynia; naprawione w `sklej` (U 152). Rozwidlenie zaczynać dokładnie w wierzchołku osi egzemplarza głównego (U 36).
- **Kikuty**: tępe końce za rozwidleniami – `tetnice_src/k3_odsun.py` `kikuty(R)` (U 125). Krótki pień rośnie razem z gałęziami, a po wyborze pokazuje się dalszy ciąg gałęzi (dane.js `PIEN`, main.js rola 6; S 133; skan `silnik/skan_kikuty.mjs`).
- **Szwy**: długie pnie żylne jako jedna wspólna krzywa (`zyly_src/mk_pnie.py`, U 174); szwy widać też na pętlach jelita z łączonych siatek (FLAGI-przeglad.json nr 58).
- **Przenikanie**: żyły odsuwać od tętnic (`rozsun`, `kolizje`; U 150–151); naczynie z naczyniem `k3_odsun.odsun` (U 125). `kolizje()` z `lib/zyly.py` daje fałszywe trafienia po prawej przez tętnice `lustro:false` (U 151).
- **Przez narządy/mięśnie**: tętnice zakryte lub przebite przez mięsień – poprawiano mięsień, nie tętnicę (U 104); rdzeń biegł przez trzony kręgów (U 90); tchawica wystawała przez chrząstkę (U 232).
- Ta sama struktura jako bryła ciała i rura migocze → bryłę ukryć (pień płucny, U 96).
- Naczynia kory leżą w bruzdach wyświetlanej siatki; po zmianie narządu końcówki naczyń trzeba dociągnąć na nowo (U 89, 294).

## 8. Budowanie, pliki, publikacja

- Silnik (`atlas3d_src/`): main.js (API `Atlas3D.otworz`, progi, wybór), kamera.js (gesty, loty), dane.js (egzemplarze, progi), rury.js, podpisy.js, odkryj.js (odkrywanie części), cialo.js (paczki, warstwy, sceny `SCENY*`), przekroj.js (cięcie z zamkniętą powierzchnią), odd.js (bryły, linie, punkty), pok.js (pokarmowy, unaczynienie), rozklad.js (schemat), soczewka.js, motyw.js (barwy, style napisów), tlo.js, widok.js.
- Panel: `silnik/app3d.js` + `.css`; schematy `schemat3d.js`; plansze `plansze3d.js`; ciało `cialo/dekoder.js`, `materialy.js`, `buduj.py`.
- Budowa: po zmianie `atlas3d_src` lub `materialy.js` → `node silnik/buduj.mjs` (esbuild → `silnik/wyjscie/atlas3d.js`, ok. 800 KB); całość `python3 silnik/zloz3d.py --strona` / `zloz_pok.py --strona`; do repozytorium `silnik/wstaw3d_do_R.sh`, `wstaw_pok_do_B.sh`; potem `anatomium/build_hub.py` (`silnik/osadz3d.md`, `osadz_pok.md`).
- Silnik i panel są wspólne: Brzuszek bierze je z `serduszkarum/atlas/3d/`, więc oba działy publikuje się razem (osadz_pok.md).
- Limity: **512 plików** na wersję strony (robocza granica 480); **256 pozycji** w jednym wywołaniu publikacji (pliki + usuwane) (S 9; osadz3d.md). Na stronie 305 plików przy ostatniej liczbie w źródłach (S 132).
- Paczki: tylko .json/.js/.webp (bez .bin/.glb/.wasm); siatki to base64(gzip) w JSON (P 26). Plansze pakowane w `p<nr>-<motyw>.json` (254 obrazy → 53 pliki). Dane tętnic 1,8 MB → 183 KB.
- Limity geometrii: ciało ≤ 9 MB, ≤ ok. 700 tys. trójkątów, podstawa ≤ 260 tys. (P 26); region pokarmowy ≤ 75 tys. i ≤ 550 KB (BP); oddechowy razem ≤ 1,6 MB (BO).
- Pliki pominięte w wysłaniu zostają na serwerze i liczą się do limitu – stare trzeba podać w `remove` (osadz3d.md).
- **Zepsute przy publikacji**: ręcznie rozwinięte wzory w `remove` skasowały 4 używane miniatury; listę brać dokładnie z planu publikacji i po publikacji porównać liczbę plików (S 47).
- Zamrożonej wersji z żyłami zaszkodziłaby nowa paczka `odd-klatka` dopisana do `cialo/wyjscie/spis.json` (U 206).
- Testy: `silnik/testy3d.js`, `testy_panel.js`, `testy_odd.js`, `testy_pok.js`, `testy_linkow.js`, `plansze_src/testy_plansz.js`; `spr_wym.py` – każda pozycja z wymienianki musi być narysowana (P 50–51).

## 9. Wydajność

- **W źródłach nie ma pomiaru płynności atlasu na prawdziwym telefonie ani tablecie**; „Nie sprawdzone na prawdziwym telefonie” (OD „GOTOWE”). Testy to rysowanie programowe (P 12).
- Bez pracy w bezczynności: 0 klatek po ustaniu ruchu (P 42; OD 22:33).
- Automatyczna rozdzielczość: przy klatkach > 26 ms spada (min. 0,6), przy < 13 ms wraca; gęstość pikseli najwyżej 2 (main.js `pomiar`).
- Uproszczanie rur: 569 tys. trójkątów, na całej postaci ok. 20 tys. (dziennik/SILNIK.md).
- Ciało: ok. 655 tys. trójkątów + żyły 23 tys., 2,4 MB; podstawa 833 kB ładuje się pierwsza, reszta doczytywana (U 75).
- Drobiazgi w osobnych paczkach (`-2`, `-3`) dopiero po zbliżeniu/wyborze (U 256).
- Strona działu cięższa tylko o kilka KB; 3D pobiera się po otwarciu, żyły po włączeniu układu (osadz3d.md).

## 10. Pułapki

- `zloz_pok.py` na początku opróżnia katalog wyjściowy; przerwany limitem czasu zostawia pusty atlas – puszczać w tle i nie dwa naraz (U 337).
- Równoczesny podgląd podczas składania może nie dostać danych (U 301).
- Próbna kopia z dowiązaniami nadpisała wspólne `wyjscie/` innym silnikiem (U 243).
- `zloz3d.py` potrafi przerysować wszystkie plansze; gdy nie trzeba: `--bez-rysowania-plansz` (OD „Do wiedzy”).
- Po teście z `--atrapa` trzeba zbudować jeszcze raz bez niej (U 77).
- Python z scipy bez `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1` zajmuje wszystkie rdzenie i jest wielokrotnie wolniejszy (U 38).
- Ponowne uruchomienie `*_drzewo.py` kasowało poprawki pól `nacz` (trzeba `cache/nacz/popraw.py`) (U 307).
- Bryły muszą być zamknięte; otwarte siatki wypadają z przekroju (U 191, 221); otwarta szpara powiek w skórze psuła przekrój głowy (U 231).
- Obiekt `bar:'jama'`/`'przewod'` wycina dziurę w każdym przekroju, nawet niewidoczny (U 329).
- Płaszczyzna pośrodkowa głowy to x = −0,65, nie 0 – odbite cięcie wpadało w przegrodę nosa (U 233).
- Obiekty tła bez wpisu `b` biorą barwę z `mat`, nie z `bar` (U 331).
- Wybór pozycji z niedoczytanej paczki zostawiał stary obraz (naprawione; U 289, 299).
- Przy ograniczonym ruchu kamera zmieniała się bez przerysowania obrazu (naprawione; U 88, SKŁADANIE).
- Sprawdzian „wewnątrz kości” zgłaszał mięśnie liczone jako kości (`klasy.json`) (U 37, 94).
- Prawa połowa czaszki bazy jest ok. 1 mm szersza – naczynia z lustra znikały w kości (U 52).
- Współrzędne i strony mm: rysować lewą, prawą z lustra tylko przy prawdziwej symetrii (BR 6; BO).
- Wygładzanie z dzieleniem przez zero dało `NaN` i niepoprawny JSON w przeglądarce (U 318).
- Kropki i nazwy „0 błędów” z miary sprawdzają geometrię, nie oko (OD „GOTOWE”).
- Test języka i „cisza” potrafiły nie przejść z winy testu lub obciążonej maszyny (OD „Testy”).
- Przegląd w skrypcie dostał uciętą listę uwag (16 tys. znaków) – podawać pełną z pliku (S 56).
- Katalog roboczy `S/t3d` jest tymczasowy; do repozytorium kopiuje `kopia.sh` (S 60).
