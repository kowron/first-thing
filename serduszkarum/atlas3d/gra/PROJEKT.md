# GRA „Spacer po przewodzie pokarmowym” – projekt (WZOR, potem SCALENIE, 23.12)
Cała trasa rozdziału 15 w jednej grze, w obie strony, bez ekranów ładowania: wargi → gardło → przełyk → wpust → żołądek → odźwiernik → dwunastnica → czcze → kręte → zastawka → jelito grube → odbyt, do tego wyrostek i 14 zejść w głąb ściany.
**Budowa:** `node gra/narzedzia/buduj_gre.mjs` → `podglad/calosc.out.js` i taki sam `podglad/gra.out.js` (window.GRA, window.DANE); strona próbna `podglad/calosc.html`. Po zmianie torów, krain albo rozmieszczenia kart najpierw `node gra/narzedzia/trasa_licz.mjs --braki` (→ `trasa_licz.json`: kąty, miejsca na mapie, spis kart w mikroświatach, lista kart bez miejsca).

## 0. Jak to jest złożone (stan po scaleniu)
- **Duże światy** (`swiat/calosc.js`): `gora` (wargi → wpust), `cienkie` (żołądek + dwunastnica + czcze + kręte w JEDNEJ rurze), `grube`, `wyrostek` – wspólne milimetry atlasu. Wspólne API: `ru, g, K, karty, wejscia, wsp, przystanki, zapis, groza, kraina(s), ramka(w), otworz, zblizenie, rytm(S,g,dt), pchnij(g,S,dt), rysuj(e), dobuduj(s, ms, przód, tył, kier), unos?(g)`. Start buduje tylko `gora`; reszta dołącza się krokami w tle (`J.krok()`), a od razu (`J.dolacz()`), gdy ktoś skacze z mapy.
- **Przejścia** między światami (`J.przejscia`): wpust, przelyk (bąbel powietrza), zastawka, kretnica (pod prąd, tylko gdy otwarta), wyrostek, grube. Silnik zna jedno przejście „p” (`przejdz`): łuk w mm, wielkość wykładniczo, `dip` = ściśnięcie.
- **Mikroświaty** (`swiat/mikro.js`): moduł `{id, n, jedn, lataR, nastroj|nastroje, podpis, powrot, wroc, koniec, zbuduj(jakosc, wejscie, rodzic, telefon) → {id?, koniec?, ru, g, karty, wejscia, kraina(s), mat?, rysuj?, rytm?, groza?, zapis?}}`. Odmiana przez `wariant` w wejściu (gruczoł: dno | odzwiernik | wpust; ściana: cienkie | grube | zoladek).
- **Budowa w tle** (`silnik/pozniej.js`): ciężkie siatki odkłada się przez `siatkaPozniej(obiekt, () => generator)`; mikroświat przed maskotką powstaje po kilka ms na klatkę.
- **Tekstury** (`silnik/kafle.js`): liczone raz w dwóch wątkach w tle; bez wątków – na głównym.
- **Strażnik jakości** (`silnik/jakosc.js`): poniżej 40 kl./s schodzi po 6 stopniach (rozdzielczość, trójkąty, warstwy futra, drobinki), wraca powoli.
- **Karty:** miejsca w plikach krain albo w `tresc/rozmieszczenie.json` (żołądek, dwunastnica, gruczoły, ściana żołądka); treść `tresc/karty14_*.json`, `karty15_*.json`; zdjęcia preparatów `panel/preparaty.json` (przypięcie przez pole `karty`; ryc. 5c = rogówka, z ostrzeżeniem w tytule i opisie).
- **Kuleczki i tematy** (`tematy.js`, `panel/tematy.js`, `panel/tematy-lista.js`, `tematy.css`): karty Junqueiry leżą tylko w spokojnych miejscach policzonych regułą `node gra/narzedzia/tematy_licz.mjs [--2] [--raport]` → `tresc/rozmieszczenie_tematy.json` (puścić po zmianie torów, krain, zagrożeń albo kart, po trasa_licz.mjs). Pole `karty` krain to dalej miejsce struktury, z którego reguła liczy. Reguła: szeroko, sucho, płasko, poza zagrożeniami, zwieraczami, bramami i wejściami, najwyżej 6 kuleczek; dysze kwasu i chmurki IgA w zasięgu usuwa, teren makrofaga przycina. W grze: `S.spokoj` 0–1 (nic nie szkodzi i nie pcha, fale gasną), zegar świata `S.tw`/`S.tempo` (stoi przy otwartej karcie; `rytm`, `pchnij` i zagrożenia dostają go jako `S.t`), zbieranie z bliska (1,12 wysokości), kolejka kart (Q = następna), temat zaliczony po komplecie (`brzuszek:gra:tematy`; liczą się też karty odkryte dawniej). Tematy: klawisz T, licznik przy nazwie, dziennik, mapa.
- **Kamera** (gra.js, `kamera`, napisana od nowa 23.12, 23:00; zasada użytkownika: „robi to, co palec, i nic od siebie”): kierunek = `c.yaw`, `c.pit`, zmienia je tylko `P.we.dx/dy` (palec, mysz) w tej samej klatce, ±80° w pionie, 360° w bok, bez powrotu, dociągania i poprawek; rama `qR` (klatkaRury) obraca się tylko z ruchem maskotki. Kamera stoi na promieniu cofniętym z punktu nad głową (`c.h`); przeszkoda tylko skraca odległość `c.q` (`wolne`, pytanie do fizyki `FZ.droga`), skracanie w 2–4 klatki, wydłużanie łagodne. Bliżej niż 1,2 maskotka blednie, poniżej 0,6 znika. To, co ją zasłania, wycina miękkie koło `KOLO` (dopisane przez onBeforeCompile do każdego nieprzezroczystego materiału sceny; kosmki kładą się same). W przejściach reżyserowany kąt + ruch palca (`z.uy`). Gdy palec jest na ekranie (`P.we.palec`), nic ciężkiego nie liczy się w tle. Panel kuleczki przesuwa obraz (`P.zKarta` → `c.bok`), nie kąt. Sprawdzian: `pt_kamera.js poz|tab|pc [obraz] [szczegoly]` (≤ 2° różnicy; pole „kamera w ścianie” liczy jeszcze z dawnych map podłogi, nie z siatek), `pt_zywa.js tab` (prawdziwe zdarzenia palca), `pt_plyn.js`.
- **Kuleczka = cała karta** (`panel/karta.js`, `tematy.css`): po zebraniu okienko z prawej, ok. 2/7 powierzchni ekranu, z całym tekstem (wstęp, akapity, punkty, tabela, klinika, zdjęcie), „+1” i licznikiem tematu; strzałki do poprzednich, „Idę dalej” (Q) albo odejście; świat stoi (S.tempo 0), rozglądać się można. Pasek po odejściu otwiera pełne okno. Tabliczki Bochenka zostają krótkie.
- **Zagęszczone karty (tresc2):** litery części w `narzedzia/tresc2.json` (wtyczka podmienia karty15/16), potem `tematy_licz.mjs --2` (stare karty: `T2= MAKS=6 node …`) i budowa; pole `zast` przenosi miejsca, kolejność, preparaty, odnośniki i postęp graczy. Każda karta ma jedną kuleczkę (świat z największą liczbą dawnych kart). Sprawdzian `pt_karty.js`. Uwaga: przy starych kartach kuleczka k-zoladek-warstwy ma miejsce poprawione ręcznie (87.74, 6.1) – po ponownym policzeniu sprawdzić, czy da się do niej dojść.
- **Jama ustna i gardło:** `narzedzia/usta_wszystko.sh` (pole → siatka → mapy), potem `podpisy_licz.mjs` i tematy. Struktury na ścianach gardła wyrastają ze ściany i w niej zanikają (dział „struktury na ścianach gardła” w usta_pole.py). `pt_konce.js` szuka w światach struktur oderwanych od ściany i otwartych końców. Budowa próbna: `pt_buduj.sh nazwa` → cache/pt/nazwa; zrzuty: `pt_zdj.sh`.
- **Ruch przy ścianie:** `Rura.y` zwraca pierwsze przecięcie od podłogi, gdy fałd podłużny zawija się nad maskotkę; boczna granica z promienia pod kątem 1,2 i 1,42 rad; stopień w górę najwyżej 0,36 wysokości (w sali 0,55); wysokość na ziemi wygładzona.
- **Poziom** (`panel/obrot.js`): przy pionowym trzymaniu cała gra obrócona o 90°; zdarzenia dotyku zawsze przez `Ob.punkt(ev)`. **Mysz** (`panel/mysz.js`): chwytanie kursora, w ramce bez zgody przeciąganie.
- **Zagrożenia i zapis:** `wyzwania.js`, `wrogowie/*` (opis w USTALENIA.md). `X.latwo(id)`: pierwsze miejsce danego rodzaju zagrożenia 0,65, drugie 0,3 (pamięć `brzuszek:gra:spotkania`), po 2 przegranych w jednym miejscu 0,5, po 3 – 1.
- **Z atlasu:** `GRA.otworz(el, {...DANE, start: {tor, s, mm}, na: {wyjdz(m)}})`, `GRA.obrot()`, `zamknij()` (można dwa razy).
**Próby** (`gra/narzedzia/`): `calosc_bot.js poz|tab|pc droga|wstecz|zejscia`, `calosc_karty.js`, `calosc_kamera.js`, `calosc_przegrana.js`, `calosc_pamiec.js`, `calosc_obrot.js`, `calosc_mysz2.js`, `calosc_czas.js`, `mikro_czas.mjs`, `wyz_bot.js`; `calosc_kamera.js poz zaslona|slad=…|zdj=…|tylko=…`, `calosc_bot.js … utkniecia|trzy`, `calosc_uklad.js`, `calosc_oczami.js` (zwykły spacer ze zrzutami), `calosc_bot.js … kuleczki|postoj` (komplet na piechotę; 9 s w każdym spokojnym miejscu), `kul_panel.js poz|tab|pc`, `kul_zrzuty.js poz [wzór] [co ile]`, `calosc_wyciek.js`, `calosc_js.js` (jednorazowe pytanie do żywej gry); z atlasu: `gra/wejscie/zrzut.js tel gra/wejscie/sceny/k.txt`; zrzuty: `cs.sh tel|tab|pc nazwa kolumny szer "js@@js"`.

## 0b. Wersja 2: przewód + narządy rozdziału 16 (SCALENIE2)
- **Przełącznik budowania:** wersja 1 = `node gra/narzedzia/buduj_gre.mjs` (→ gra.out.js, bez zmian), wersja 2 = `node gra/narzedzia/buduj_gre2.mjs` (→ `podglad/calosc2.out.js`, strona `calosc2.html`). Ten sam silnik i panel; różnice nakłada przy budowaniu wtyczka `narzedzia/w2_wtyczka.mjs` z listy `narzedzia/w2_latki.mjs` (stary tekst → nowy). Łatka, która nie pasuje do zmienionego pliku, przerywa budowę – wtedy popraw ją w w2_latki.mjs.
- **Po zmianie torów, krain, zagrożeń albo kart:** `trasa_licz2.mjs --braki` (→ trasa_licz2.json, panel/kolej16.json), potem `tematy_licz.mjs --2` (→ tresc/rozmieszczenie_tematy2.json), potem budowa.
- **Świat** `swiat/calosc2.js`: trasa z calosc.js + części {slinianki, watroba, trzustka}; dołączają się po kroku, gdy maskotka stoi; `J.swiat(id)` buduje tylko tyle, ile trzeba; `x.czesc`, `x.przy`. 26 dużych światów; niewidoczne od 25 s oddają siatki (`zwolnij`). Światy o własnej skali: `korzen.skala ≠ 1`. `zrazik` = sieć korytarzy (`ru.F`, `ru.trzymaj`), karty/zapis/zagrożenia mają `x`.
- **Połączenia:** jama ustna ⇄ 3 przewody ślinianek ⇄ gruczoły ⇄ okolica ⇄ komórka przewodu prążkowanego; dwunastnica ⇄ brodawka większa ⇄ drogi żółciowe ⇄ pęcherzyk ⇄ nabłonek; drogi żółciowe ⇄ przewód międzypłacikowy ⇄ przestrzeń wrotna ⇄ zatoki ⇄ przestrzeń Dissego ⇄ hepatocyt → kanalik → przewód; bańka ⇄ przewód trzustkowy ⇄ płacik ⇄ wyspa ⇄ naczynie; przewód dodatkowy ⇄ brodawka mniejsza. Przejście przez ścianę: `zeSzczelina` (szczelina.js), rozwidlenie rur: `dojscie` (watroba-tkanka.js) prowadzi oś prostopadle do otworu.
- **Panel:** `panel/rozdzial16.js` (krainy dziennika, karty E–H i W, tory, obrysy, narząd w atlasie), `mapa16.json` (`narzedzia/mapa16.py`), wersja 1 ma w zamian `bez16.js`. **Zagrożenia:** `wrogowie/rozdzial16.js` (kupffer, lizozym).
- **Atlas:** `python3 gra/wejscie/zloz_gre.py --wersja2 [--buduj]` (osie2.json, łatki wejścia `w2_wejscie_latki.json`); atlas musi być zbudowany z `silnik/atlas3d_src/pok.js` z polem `tez` (pokazuje wątrobę, trzustkę i ślinianki, gdy niesie się maskotkę). Strona próbna: `gra/wejscie/strona2.sh` → proba_gra2; scena `sceny/n2.txt`.
- **Próby** (`W2R=katalog` = zamrożona budowa): `w2_bot.js poz narzady [kuleczki]`, `w2_kamera.js poz [zaslona] narzady`, `w2_programy.js`, `w2_ladowanie.js`, `w2_zagr.js`, `w2_pamiec2.js`, `w2_kroki.js`; po zmianach w calosc_*.js odśwież kopie: `w2_boty.sh`. Zestaw: `logi/w2/lane.sh`.

*Działy 1–9 niżej to opis odcinka wzorcowego; glowna.js, trasa.json „kraina po krainie” i podział pracy są już historią.*

## 1. Pomysł techniczny (dlaczego można zmniejszyć się 500 razy bez cięcia)
- **Rysujemy zawsze w jednostkach maskotki**: stoi w punkcie (0,0,0) i ma wysokość 1, a cały świat jest dzielony przez jej skalę `k` [mm]. Pozycje liczy JavaScript w liczbach podwójnej dokładności, karta graficzna dostaje już małe liczby. Dlatego przejście z 4 mm do 8 µm jest zwykłym ruchem.
- **`silnik/rura.js`**: świat to rury zamknięte dookoła. Punkt = (s wzdłuż osi, kąt `th`: 0 = podłoga, + w prawo, wysokość). Rama (T przód, B prawo, U góra) jest przenoszona równolegle, więc „dół” zawsze jest dolną ścianą. `R(s,th)` = promień − `relief` z falami; ta sama funkcja daje siatkę, kolizje i kamerę. `fale[4]` = zwężenia ruchome (perystaltyka, zwieracze), liczone też w cieniowaniu.
- **`swiat/glowna.js`** składa odcinki `trasa.json` w JEDNĄ rurę; krainy mieszają się na 5 mm, więc nie ma granic.
- **Mikroświaty** (gruczoł, krypta, warstwy ściany) to osobne rury w skali 1 jednostka = maskotka (≈ 8 µm), zakotwiczone w trójkącie ściany; łata śluzówki z dołeczkami łączy obie skale.

## 2. Ruch, kamera, sterowanie
| Co | Wartość |
|---|---|
| chód / bieg / pływanie | 3,1 / 5,6 / 2,7 wysokości na sekundę |
| skok | 1,7 wysokości; powtórzony w 0,45 s to niższy „hops”; bufor 0,16 s i 0,12 s po zejściu z krawędzi |
| stromo | do 69° wchodzi, stromiej ześlizguje się |
| kamera | 3,4 za maskotką (1,7–5,5 kółkiem), sama wraca za plecy po 1,1 s; ślizga się po ścianie (`dosun`), unosi się nad fałdem, który zasłania; przy zwieraczu podjeżdża |
| komputer | WASD/strzałki, mysz, spacja, Shift, C, E = wejście, F = „więcej” |
| dotyk | lewa połowa = gałka tam, gdzie kciuk; prawa = kamera; duży „Skok”, „Nurkuj” tylko w płynie, przycisk wejścia tylko w zasięgu |

**Skala:** `miara(u)` = ile wysokości maskotki ma promień światła. Brief mówi ok. 5; w wielkiej jamie żołądka dałem 8,6–7,4 (hala robi wrażenie, a spacer trwa dłużej), w kanale odźwiernika 4,4, w dwunastnicy 5,2–6,2, w gruczole 2,6–4.

## 3. Wygląd
- Jedno światło kierunkowe, latarenka nad maskotką, otoczenie góra/dół, prześwit (czerwień w cieniu), mokry połysk, mgła z poświatą w głębi. Barwy krainy w `nastroj`; przejście samo się miesza.
- Mapy powierzchni (`kafle.js`) liczą się raz przy starcie, zero plików. Nowa kraina wybiera kafel i barwy, nie pisze własnego światła.
- Prawdziwe proporcje: pola żołądkowe 2–5 mm, dołeczki co ok. 0,16 mm, kosmki 0,5–1,4 mm (do pasa maskotki, rozchylają się przed nią), fałdy okrężne co 6–10 mm, gruczoł z komórek 10–20 µm. Uproszczone świadomie: gruczoł krótszy (ok. 0,5 zamiast ok. 1 mm) i z szerszym światłem, kosmki rzadsze niż w naturze, na dole fałdy okrężne niższe, żeby dało się iść.
- Barwy komórek jak w H+E: okładzinowe różowe z jądrem w środku, główne fioletowe z ziarnami, śluzowe jasne, macierzyste niebieskawe, dokrewne złote.
- **Zakaz:** cięcia ścian, okna, pustka za ścianą. Każda rura ma zamknięte końce; tło za mgłą ma jej barwę.

## 4. Karty
Znak źródła zawsze w lewym górnym rogu: **Junqueira** = fioletowa zakładka z komórką, jasna zaokrąglona karta, przycisk „Więcej”; **Bochenek** = ciemnozielona tabliczka z pinezką, bez „więcej”. W świecie: fioletowa / zielona kropla. Karta wyskakuje w promieniu 3,6 wysokości, na telefonie po 8 s zwija się do paska. „Więcej” zatrzymuje grę. Treść bierze się z `tresc/karty15_*.json`, miejsca z `tresc/rozmieszczenie.json`: `{karta, kraina, u (0–1 wzdłuż krainy), th}` albo `{karta, swiat:'gruczol|sciana', s, th}`.

## 5. Przeszkody z czynności narządu (wzór: `ruch` w odzwiernik.js, `rytm()` w gra.js)
Co 11 s fala idzie przez część odźwiernikową, tuż przed nią zwieracz otwiera się na ok. 3 s. Zamknięty: miękkie odbicie. Kto jest w środku przy zamykaniu, zostaje wypchnięty dalej – nikt nie utyka, nie ma kar. Brodawka co 6,5 s wypuszcza porcję żółci (wejście do przewodu: wersja 2).

## 6. Budżet i pomiary (23.12)
Granice: telefon ≤ 200 tys. trójkątów i ≤ 60 rysowań, komputer ≤ 340 tys. i ≤ 85; praca procesora ≤ 2 ms na klatkę. Rozdzielczość sama schodzi i wraca zależnie od płynności.

| Zmierzone | żołądek | odźwiernik | dwunastnica | gruczoł | podśluzowa |
|---|---|---|---|---|---|
| telefon: trójkąty / rysowania | 40–47 tys. / 19 | 75–80 tys. / 45 | 177–185 tys. / 57 | 29 tys. / 16 | 47 tys. / 15 |
| tablet | 74–84 tys. / 21 | 101 tys. / 45 | 199 tys. / 56 | – | – |
| komputer | 115–180 tys. / 32 | 168–182 tys. / 64 | 250–337 tys. / 81 | 100–165 tys. / 22 | 130–170 tys. / 19 |

Procesor 0,3–1 ms na klatkę (przy obciążonym komputerze do 2,2). Klatki są tu mierzone na grafice PROGRAMOWEJ (390×780): gra 5,6–7,8 na sekundę, opublikowany atlas przy obracaniu 6,0 – czyli podobny ciężar. **Na prawdziwym telefonie jeszcze nie sprawdzone.** Start: 0,7 s liczenia + przygotowanie materiałów. Paczka 334 KB po spakowaniu (z three.js, maskotką i kartami; bez drugiego three.js w atlasie będzie mniejsza).

## 7. Jak dodać krainę (kontrakt)
Plik `swiat/<kraina>.js`: `{id, n, miara(u), gest, ln, margines, nastroj, relief(s,th,w) mm, przekroj?, barwa(s,th,i,k,m,w), material(o), plyn?, rozsiew?, karty, wejscia, ruch?}`; `w` = {s0, s1, u, r, k, …}. Wzory: gładka z fałdami i płynem = dno-trzon; zwieracz = odzwiernik; kosmki i brodawka = dwunastnica; tunel z komórek = gruczol-zoladkowy; warstwy = sciana-zoladka. Wpis w `trasa.json` i w `KRAINY` (gra.js).

Uwaga na zakręty: promień po wewnętrznej stronie nie może przekroczyć promienia zakrętu osi, inaczej ściana zawija się w siebie; pilnuje tego `R0`, a sprawdza `narzedzia/sceny/zawijanie.txt` (druga lista ma być pusta).

## 8. Podział reszty pracy
**Sonnet (każde z miarą):**
1. *Krainy proste* (po jednej): przelyk, wpust, czcze, krete, katnica, wyrostek, okreznica, odbytnica, gardlo. Miara: `zywa.js` bez błędów na trzech ekranach, budżet z pkt 6, bot z `narzedzia/sceny/bot.txt` 24 tys. kroków: 0 NaN, kamera poza ścianą < 0,5% klatek, maskotka przechodzi od końca do końca; 6 zrzutów na ekran.
2. *Mikroświaty z gotowych klocków:* krypta jelitowa, gruczoł przełykowy, gruczoł jelita grubego, kubek smakowy. Miara: rodzaje komórek, kolejność i udział zgodne z listą Junqueiry (tabelka: komórka – strona – gdzie).
3. *Rozmieszczenie kart:* wszystkie karty rozdziału, odstęp ≥ 3,5 wysokości, żadna w ścianie. Miara: 100% kart wag 1–2 na trasie, spis braków.
4. *Dziennik miejsc, ustawienia, preparaty w karcie, wersja angielska.*
5. *Testy i galerie* na 390×780, 820×1180, 1280×800.
**Opus:** jama ustna (nie jest zwykłą rurą: język, zęby, podniebienie), skrzyżowanie w gardle, wejście z przełyku z boku żołądka, zastawka krętniczo-kątnicza, składanie całości, osadzenie w atlasie, ocena wrażenia.

## 9. Do rozstrzygnięcia
- Trasa z przełyku wchodzi do żołądka Z BOKU (wpust), a dno jest ślepą kopułą; potrzebne wejście boczne o tej samej skali (mechanizm przejścia „p” w gra.js już to umie).
- Odcinki długie (jelito kręte 1,3 m w modelu): przelot z falą albo skrót z mapy.
