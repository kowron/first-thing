# Zakładka „Notatki” – opis techniczny

Jak pisać źródła: `FORMAT.md`. Wymagania właściciela: `../UWAGI_DO_NOTATEK.md`, `DECYZJE.md`. Wygląd: `wizja/zakladka-notatki.jpg`.

## 1. Pliki i składanie

| Plik | Co to jest |
|---|---|
| `rozdzialy/*.md`, `ryciny/*` | źródła; `_probny.md` i `ryciny/proba-*` – treść próbna |
| `czytnik.py` | czytanie formatu i danych atlasu oraz bazy; wspólne dla obu poleceń |
| `sprawdz.py` | błędy, uwagi, wskaźniki, ściągawki (`--okolice`, `--schematy`, `--struktury`, `--baza`) |
| `zbuduj.py` | źródła → `../robocza/final/notatki/` (`--probny`, `--bez-blednych`, `--do KATALOG`) |
| `../robocza/final/src/notatki.js`, `notatki.css` | zakładka: układy, tekst, tematy, automat ryciny, zapis miejsca |
| `../robocza/final/src/notatki_rycina.js` | okienko ryciny: obraz, schemat, plansza; jedna scena 3D |
| `../atlas/silnik/src/pamiec.js` | `atlas.oproznij(trójkąty)` – oddawanie paczek, których okolica nie potrzebuje |
| `proby/zakladka.mjs` | próba całej zakładki na czterech ekranach i pamięci |
| `proby/rozdzialy.mjs` | każdy rozdział na tablecie i telefonie: tabele, surowe znaki, szerokość, konsola, każda rycina na ekranie narysowana |
| `proby/ryciny.mjs` | arkusz wszystkich rycin rozdziału tak, jak widać je w panelu – do kontroli treści |

Kolejność: `python3 notatki/zbuduj.py` → `python3 robocza/final/zbuduj.py` → `python3 atlas/narzedzia/zbuduj.py wydanie` (bierze także katalog `notatki/`). Po zmianie samej treści wystarczy pierwsze polecenie i podmiana katalogu `notatki/`.

**Treść próbna.** Bez `--probny` nie wchodzi na stronę. Usunięcie: skasować `rozdzialy/_probny.md` i `ryciny/proba-*`; próba `proby/zakladka.mjs` korzysta z niej, więc do testów warto ją zostawić.

## 2. Co dostaje przeglądarka

- `notatki/spis.js` → `NOTATKI_SPIS = { w: wersja, r: [{ id, t, sub, zrodlo, dzial, sek: [{ id, p, t, male, baza }] }] }` – pobierany po wejściu w zakładkę, zawsze świeży.
- `notatki/r-<rozdział>.js` → `NOTATKI_R[id] = { sek, ryc, kol }`:
  - `sek`: `{ id, p (2 albo 3), t, s (strony), male, baza: ["08-43"], tez: […], html }` – gotowy HTML podrozdziału;
  - `ryc`: id → `{ r: 'plansza'|'schemat'|'obraz', podpis, nalezy, … }`; rysunek SVG siedzi w `svg`, plik WebP w `plik`, `brak: 1` – rycina jeszcze nie narysowana;
  - `kol`: kolejność rycin dla strzałek.
- **Odpowiedzi Bazy z notatek:** dla pytania zebrać `sek` z tym numerem w `baza` (razem z następującymi po niej `p: 3`, aż do kolejnej `p: 2`), potem te z `tez`; z HTML wyjąć `figure.nt-kot`.

Strony działu z innych zakładek mogą otworzyć notatki na miejscu: `NotatkiDzialu.otworz('12-rdzen', 'korzenie')`; `#notatki` w adresie otwiera zakładkę.

## 3. Układy

| Układ | Kiedy | Co gdzie |
|---|---|---|
| bok | od 1000 px szerokości i ekran poziomy od 700 px | lewa kolumna stoi (góra: tematy, dół: rycina), tekst po prawej przewija się ze stroną |
| pion | 700–999 px, ekran wyższy niż szerszy | tekst na całą szerokość, rycina w pasie na dole, tematy pod przyciskiem |
| tel | poniżej 700 px albo poniżej 430 px wysokości | ryciny w tekście, tematy pod przyciskiem |

Noc (księżyc przy tematach) dotyczy tylko tej zakładki – reszta strony roboczej nie ma trybu nocnego.

### Tabele, mała czcionka, tematy
- Składanie daje zwykłą tabelę w `.nt-tab`; skrypt po otwarciu rozdziału wyjmuje tytuł nad nią i sprawdza, czy się mieści (`oprawTabele`, `miaryTabel` – ponownie przy zmianie szerokości tekstu).
- Mieści się: zwykła, nagłówek rubryk stoi u góry ekranu (`position: sticky`). 2–3 rubryki za szerokie: klasa `ciasna` – drobniejszy druk i dzielenie długich słów miękkimi łącznikami (`sylaby`), bez przewijania. 4–5 rubryk: `wszerz` – własne pole przewijane w bok, pierwsza rubryka stoi, cień po prawej (`nt-wiecej`) znika na końcu. Nad polem leży kopia nagłówka, bo w przewijanym polu nie przykleiłby się do ekranu.
- Mała czcionka: 70% zwykłej, nie mniej niż 12,5 px (telefon 13 px), interlinia 1,6, akapit do 54 em. Zmienne `--n-maly`, `--n-min`.
- Lista tematów zaczyna się zawsze od całego wiersza. U góry strony ma miejsce na co najmniej jeden temat kosztem ryciny; na ekranie niższym niż 700 px pojawia się dopiero po przewinięciu nagłówka strony.
- Telefon: „Tematy” to pasek przy dolnej krawędzi z nazwą czytanego podrozdziału; tekst kończy się nad nim.
- Pod rysunkami i schematami jest pasek 26 px na znak powiększenia (`.nt-okno.rys`); na planszach 3D znak leży w rogu, który atlas omija z nazwami.
- Przed i po: `wizja/zakladka-poprawki.jpg`.

## 4. Automat ryciny

- Miejsce czytania to wysokość ok. 1/5 ekranu od góry; przy samym końcu rozdziału zjeżdża w dół, żeby krótkie ostatnie podrozdziały też miały swoją chwilę.
- Rycina dla miejsca: ostatnia minięta w tym podrozdziale, przed pierwszą – pierwsza w nim. Podrozdział bez własnej: najbliższa wyżej, która ma go w `nalezy`, potem najbliższa niżej, potem ryciny podrozdziału nadrzędnego; gdy nic nie pasuje, zostaje poprzednia.
- Strzałki ← → (także na klawiaturze) idą po kolei przez ryciny rozdziału. Po przełączeniu na niepasującą automat stoi. Włącza się, gdy strzałka trafi na **którąkolwiek** pasującą do czytanego podrozdziału. Gdy stoi, strzałka w stronę właściwej ryciny jest wypełniona. Przejście do innego rozdziału włącza automat.

## 5. Plansze z atlasu

- Te same pliki co zakładka Atlas, bez kopii: katalog `atlas/` obok strony, numer wersji z `atlas/wersja.js`. Notatki zapisują tylko id okolicy, widoku, warstwy i struktur. Po zmianie nazwy widoku w atlasie `sprawdz.py` pokaże błąd – warto go uruchomić po każdym scaleniu atlasu.
- Jedna scena (`powloka: false`) na całą zakładkę. Nie dostaje zdarzeń dotyku, więc nie da się jej obrócić. Powstaje przy pierwszej planszy; gdy przez 40 s nie ma planszy na ekranie albo wychodzi się z zakładki, znika razem z pamięcią karty graficznej.
- Po ustawieniu okolicy `oproznij(700 tys. trójkątów)` oddaje paczki, których ta okolica nie używa. Potrzebne dla bieżącej okolicy zostają, nawet gdy jest ich więcej.
- Pola `nazwy`, `rozsun` zmieniają opis okolicy tylko w tej scenie i tylko na czas ryciny. `nazwy` mają pierwszeństwo; gdy zostaje miejsce, atlas dopisuje własne.
- Telefon: scena wędruje do planszy najbliższej środka ekranu, gdy przewijanie stanie; w opuszczonej zostaje nieruchomy obraz. Plansza przewinięta w trakcie wczytywania nie zostawia niepełnego obrazu. Gdy na ekranie są dwie plansze naraz, scena po pierwszej zachodzi na chwilę do drugiej (`druga()` w `notatki.js`).
- Schematy nie potrzebują silnika: `schematy.js`, `atlas.css` i paczka rysunków. W panelu używają układu na wąski tablet, lekko pomniejszonego; osiem schematów-wież (drogi przez piętra) ma jeden układ i w panelu drobniejsze napisy.
- Ekran „Oko” (`o-galka-oczna`, `o-miesnie-oka`) ma w atlasie osobny silnik. Format go jeszcze nie przyjmuje – do dorobienia przed zmysłami.

**Ile to waży** (po spakowaniu, pobierane raz): 
| Co | Kiedy | Ile |
|---|---|---|
| tekst rozdziału z rycinami SVG | otwarcie rozdziału | 7–20 KB |
| schematy: kod i pierwszy rysunek | pierwszy schemat | ok. 660 KB, następne tylko swój rysunek |
| silnik, lekkie ciało i pierwsza okolica | pierwsza plansza | ok. 2,3 MB |
| następna okolica | pierwszy raz w niej | ok. 1–1,2 MB; kolejna rycina z tej samej okolicy nic |

Zdjęcia przekrojów pobierają się tylko dla widoków, których rycina używa. Powtórnie otwarta okolica bierze pliki z pamięci przeglądarki.

## 6. Próby

`python3 notatki/zbuduj.py --probny --do TMP`, podłożyć jako `notatki/` w wydaniu, potem `node notatki/proby/zakladka.mjs WYDANIE [katalog na zrzuty]`.

Ostatni przebieg (Chromium bez karty graficznej, więc czasy tylko do porównań), 1660×842, 1054×535, 840×1344, 360×780, prawdziwe zdarzenia dotyku: wszystko przeszło.

| | |
|---|---|
| tekst po dotknięciu zakładki | 0,2–0,35 s |
| pierwsza plansza gotowa | 3,3–3,7 s |
| zmiana planszy na inną okolicę, mediana i najdłuższa | 2,2 i 4,5 s |
| pamięć po 20, 40 i 60 zmianach plansz (20 okolic w kółko) | 86, 84, 83 MB; 836 tys. trójkątów, 12 paczek – bez wzrostu |

Starsze próby strony działu i atlasu przed i po: bez różnic (`wym`, `lac`, `skoki`, `odslon`, `wszedzie`, `osadzenie`, `nazwiska`). `baza.js`, `baza2.js` i `osadzenie.mjs` kończą się przedwcześnie także na starej stronie – opisują dawny wygląd zakładki Atlas.

Wszystkie rozdziały: `node notatki/proby/rozdzialy.mjs WYDANIE [zrzuty] [rozdział …]` (`EKRAN=tablet|telefon`, `LIMIT` sekund na rozdział). Rozdziały próbne nie są potrzebne. Przelatuje rozdział w dół i w górę, więc wykrywa też plansze, których wczytywanie przerwano.

## 7. Ograniczenia

- Nie sprawdzone na prawdziwym tablecie, w Safari ani w aplikacji; płynności z prawdziwą kartą graficzną nie zmierzono.
- Strona ma limit 512 plików: atlas to dziś 283, każdy rozdział 1, każda rycina WebP 1 (SVG siedzi w rozdziale).
- Układ tekstu liczy się przy otwarciu rozdziału; obraz wstawiony poza `@rycina` mógłby przesunąć miejsca czytania.
