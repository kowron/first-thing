# Szkiełko — gra w rozpoznawanie preparatów histologicznych

Plan projektu. Ten dokument jest źródłem prawdy dla wyglądu i zachowania aplikacji.
Nazwa „Szkiełko" jest robocza.

## 1. Cel

Student widzi zdjęcie preparatu histologicznego i ma rozpoznać, co to za preparat.
Docelowo ok. 80–100 preparatów (15 zajęć × ok. 6 preparatów), każdy w 2–3 wersjach
(atlas Junqueiry, atlas z Zabrza, rysunki z zeszytu). Aplikacja ma być przede wszystkim
**piękna, jasna i spokojna** — narzędzie, do którego chce się wracać przed kolokwium.

Prawdziwych preparatów **jeszcze nie ma**. Aplikacja powstaje z danymi demonstracyjnymi
i musi być zbudowana tak, żeby dodanie preparatu oznaczało wyłącznie: wrzucenie plików
obrazów + dopisanie wpisu w jednym pliku danych.

> **Uwaga do logiki gry (do zaprojektowania później, na razie NIE wdrażać):** na egzaminie
> trzeba nie tylko rozpoznać tkankę, ale też podać **2 szczegóły charakterystyczne** i uzasadnić,
> po czym się ją rozpoznało. Obecna logika (wybór z 4 / wpisz nazwę) jest tymczasowa.
> Docelowa logika powstanie, gdy właściciel opisze przebieg egzaminu. Do tego czasu pracujemy
> tylko nad wyglądem: animacje, tło, dopracowanie, wygoda.

## 2. Technologia

- Vite + React + TypeScript, strona w pełni statyczna (bez backendu, bez kont).
- Postęp gracza w `localStorage`.
- Czcionki hostowane lokalnie przez `@fontsource-variable/*` (bez zapytań do Google).
- Testy logiki gry: Vitest. Bez ciężkich bibliotek UI — własny CSS (zmienne CSS + moduły
  lub zwykłe pliki CSS). Bez Tailwinda.
- Routing: `react-router` w trybie hash (`/#/gra`), żeby działało na dowolnym hostingu statycznym.
- `base: './'` w konfiguracji Vite.
- Cały interfejs po polsku, z poprawnymi polskimi znakami.

## 3. Język wizualny

### Idea

Szkiełko wygląda jak drukowany atlas naukowy: arkusze w kolorze kości słoniowej z ziarnem
i miękkim światłem, typografia w roli głównej, kilka mocnych atramentów użytych oszczędnie
i zdjęcia preparatów oprawione jak tablice w książce. Jedyne fotografie w aplikacji to zdjęcia
preparatów z `public/preparaty/`. Poza nimi materiałem są wyłącznie krój pisma, papier, kolor,
linie, ramki, abstrakcyjne światło i ruch — żadnych ilustracji ani rysunków udających tkanki.
Paleta jest jasna; trybu ciemnego nie ma.

### Kolory (zmienne CSS w `:root`, `src/style/podstawy.css`)

| Zmienna | Wartość | Zastosowanie |
|---|---|---|
| `--papier` | `#faf5ec` | kolor papieru (tło `html`, wypełnienia) |
| `--papier-tlo` | `#faf6ee` | podkład „światła na papierze” pod stroną i pod listwami |
| `--papier-jasny` | `#fffdf8` | karton passe-partout, arkusze, wklejki, szkiełka |
| `--papier-2` | `#f3ebdf` | tor przełącznika, pola nieaktywne |
| `--papier-3` | `#e9dfd0` | etykieta na znaczniku szkiełka |
| `--tusz` | `#231828` | tekst główny — śliwkowa czerń, nigdy czysta czerń |
| `--tusz-2` | `#54445a` | tekst pomocniczy, kapitaliki |
| `--tusz-3` | `#6b5b68` | podpisy, kropki prowadzące (kontrast ≥ 4,5:1 na papierze) |
| `--linia` | `#ddd0c2` | cienkie linie podziału |
| `--linia-mocna` | `#b5a291` | druga kreska podwójnej linii, obwódki tablic |
| `--karmin` | `#a3123f` | kolor główny: przyciski, numery rozdziałów, zaznaczenie, fokus, „do powtórki” |
| `--karmin-ciemny` | `#850d33` | najechanie i wciśnięcie |
| `--karmin-mgla` | `#f6dfe3` | zaznaczenie tekstu, jasne tła |
| `--zielen` | `#23634a` | dobra odpowiedź, „opanowane” |
| `--zloto`, `--zloto-tusz`, `--zloto-mgla` | `#b4862c`, `#7a560e`, `#f5e9cf` | „w nauce” i seria trafień (`--zloto-tusz` dla tekstu) |
| `--folia`, `--folia-obrecz` | gradienty złota | złocenie — tylko obręcz lupy, medal wyniku i licznik pełnego pudełka |

Zasady:
- Nasycony kolor tylko w akcjach, numerach i informacji zwrotnej; zdjęcie preparatu zawsze
  wygrywa kolorem. Jasny tekst tylko na karminie (i na tuszu w odnośniku „przejdź do treści”).
- Kontrast tekstu min. 4,5:1, widoczny fokus (`:focus-visible`: karminowy kontur 2 px
  z odstępem i jasną obwódką), cele dotyku min. 44 px.

### Typografia

- **Cormorant Garamond** (`--szeryf`, zmienna, z kursywą): tytuły w dużych stopniach, numery
  rozdziałów, liczby w statystykach, odpowiedzi i nazwy preparatów. Drugie słowo tytułu
  kursywą w karminie („Atlas *preparatów*”, „Rejestr *postępu*”, „Errata *do powtórki*”).
- **EB Garamond** (`--tekst`, zmienna, z kursywą): tekst, podpisy rycin, kapitaliki
  (wersaliki 12,5 px, rozstrzelone 0,16 em, waga 560).
- Obie hostowane lokalnie przez `@fontsource-variable/*`.
- Cyfry nautyczne (`oldstyle-nums`) w tekście i spisie, tabelaryczne w statystykach.
- Elementy książki: inicjał na starcie, żywa pagina z podwójną linią, folio „Tablica 12 z 33”,
  podpisy „Ryc. 1a.” z numerem kapitalikami, liczby rzymskie rozdziałów.
- Polska drobna typografia: cudzysłowy „ ”, półpauza i pauza, twarda spacja po
  jednoliterowych słowach. Teksty z danych przechodzą przez `sierotki()`
  (`src/komponenty/typografia.ts`): myślnik i kropka środkowa nie zaczynają wiersza, skrót
  trzyma się liczby („s. 65”), liczba rzymska — poprzedniego słowa, złożenia z łącznikiem
  („Vatera-Pacciniego”) nie łamią się na łączniku.

### Materiały

- **Papier.** `body::before` to światło (`--swiatlo`: ciepła jasność z lewej góry, fiolet,
  róż i słoma w odległych rogach) na `--papier-tlo`; `body::after` to faktura (`--chmury`
  i `--ziarno`, szum SVG, mnożenie). Listwy przyklejone do brzegu okna (żywa pagina, pasek
  rundy, dolna nawigacja) mają ten sam papier w skali okna, więc treść chowa się pod nimi
  bez smug.
- **Linie.** Podwójna linia (1,25 px tuszu + 0,75 px `--linia-mocna`) pod paginą i tytułami;
  kropki prowadzące jak w spisie treści — zaczynają się tam, gdzie kończy się ostatni wiersz
  tytułu (`.prowadnica` w rodzicu `.z-prowadnica`).
- **Tablice.** Zdjęcie naklejone na karton `--papier-jasny` z wytłoczonym śladem płyty
  i passe-partout; warstwowe cienie `--cien-kartka` / `--cien-wysoki` (światło z lewej góry).
  Prawie bez zaokrągleń — to arkusze, nie karty aplikacji.
- **Zakładki i wstążki.** Indeks na krawędzi (zakładki z liczbami rzymskimi) w atlasie,
  karminowa wstążka nad aktywną pozycją nawigacji i przy zaznaczonych rozdziałach.
- **Szkiełko** (komponent `Szkielko`): szkiełko mikroskopowe 3:1 z etykietą i plamką
  w kolorze stanu (zielona — opanowany, złota — w nauce, pusta — nowy; karminowa kropka —
  ostatnia pomyłka). Służy jako znacznik postępu i wypełnia „pudełka”.

### Ruch

- Przejście między ekranami: kartka odsłania się od prawego brzegu, a wzdłuż krawędzi
  przesuwa się miękki cień (`kartka-wejscie`, `kartka-cien`).
- Wejścia etapami: tytuły wynurzają się (`wynurz`), linie rysują się (`rysuj`), wiersze
  i tablice pojawiają się po kolei; liczby odliczają do wartości (`Liczba`).
- Gra: bibułka unosi się znad tablicy przy nowym pytaniu (`bibulka`), atrament podkreśla
  lub przekreśla odpowiedź (`kreska-rysuj`), pieczęć spada z dociskiem kartonu
  (`pieczec-odbicie`, `docisk`).
- Podsumowanie: medal osiada (`medal-wejscie`), łuki pytań rysują się (`luk-rysuj`),
  errata zostaje wklejona (`wklejka`). Start: lupa wjeżdża i łapie ostrość (`lupa-ostrosc`),
  na precyzyjnym wskaźniku idzie za kursorem.
- Dotyk: tablice unoszą się z głębszym cieniem i błyskiem światła, przyciski się wciskają.
  Efekty najechania tylko dla `(hover: hover)`, z odpowiednikiem przy `:focus-visible`.
- `prefers-reduced-motion: reduce`: animacje i przejścia skrócone do 1 ms, bez cienia
  kartki, liczby od razu w wartości końcowej, lupa nieruchoma.

### Motyw każdego ekranu

- **Start** — tytuł „Co widać pod mikroskopem?” ze złoconą lupą powiększającą „skope”;
  „Spis treści” rozdziałów z kropkami prowadzącymi, wyliczeniem preparatów i rzędem szkiełek;
  zaznaczony rozdział dostaje wstążkę, a u dołu pojawia się pasek wyboru.
- **Gra** — otwarta książka: na lewej stronie tablica z ryciną, podpisem i przyciskami
  powiększenia w ramie, pośrodku grzbiet; na prawej pytanie i odpowiedzi złożone jak hasła
  spisu (litera, kropki, numer klawisza). Werdykt to pieczęć „Rozpoznano” albo „Do powtórki”.
- **Podsumowanie** — złocony medal z napisem na obwodzie i łukiem na każde pytanie;
  pod nim wklejona errata „jest / powinno być”.
- **Atlas** — indeks książki: wielki tytuł z odliczaną liczbą tablic, zakładki rozdziałów,
  filtr grup jako wiersz indeksu, nagłówki rozdziałów jak pozycje spisu i katalog naklejonych
  tablic. „Ukryj nazwy” zamienia go w sprawdzian (luka zamiast nazwy).
- **Szczegóły tablicy** — rozkładówka z folio i strzałkami do sąsiednich tablic; po lewej
  przyklejona tablica, po prawej rozdział, nazwa w dużym stopniu (zależnym od długości),
  stan ze szkiełkiem, „Po czym poznać” (tylko gdy są cechy) i ryciny a, b, c.
- **Postęp** — rejestr: duże odliczane liczby, statystyki z kropkami prowadzącymi, podziałka
  stanów, „Pudełka z preparatami” jako wgłębione tace szkiełek (pełne pudełko — złocony
  licznik), „Najczęściej mylone” i zerowanie za oknem potwierdzenia.

Układ: treść do 1240 px (`--szerokosc`), marginesy 56 / 40 / 20 px (`--margines`). Od 719 px
w dół nawigacja schodzi do dolnej listwy. Bez poziomego przewijania od 360 do 1440 px.

## 4. Ekrany

Nawigacja: górny pasek (logo po lewej; „Graj", „Atlas", „Postęp" po prawej); na telefonie
dolny pasek z trzema ikonami. Pasek jest lekki: przezroczyste tło z rozmyciem, cienka linia u dołu.

### 4.1 Start (`/`)

1. Powitanie: duży nagłówek Frauncesem („Co widać pod mikroskopem?"), zdanie opisu,
   główny przycisk **„Zacznij rundę"** oraz obok drugorzędny „Powtórz moje błędy"
   (nieaktywny, jeśli nie ma błędów). Po prawej dekoracyjna kompozycja z 2–3 szkiełek
   pod lekkim kątem (SVG) — na telefonie pod spodem, mniejsza.
2. Pasek ogólnego postępu: „Opanowane 12 z 84 preparatów" + cienki pasek w trzech kolorach stanów.
3. **Zajęcia** — siatka kart (3 kolumny desktop, 2 tablet, 1 telefon). Karta zajęć:
   numer („Zajęcia 3") małą pigułką, tytuł tematu Frauncesem, pod spodem rząd szkiełek —
   po jednym na preparat, w kolorze stanu. Karty są zaznaczalne (kliknięcie = wybór,
   stan zaznaczenia: obramowanie `--hema`, tło `--hema-mgla`, znaczek ✓ w rogu).
   Gdy coś jest zaznaczone, u dołu ekranu pojawia się pływający pasek:
   „Wybrano 3 zajęć · 18 preparatów — **Graj z wybranych**".
4. Ustawienia rundy (lekka sekcja nad lub pod siatką): tryb (segmentowany przełącznik:
   „Wybór z 4" / „Wpisz nazwę"), długość rundy (10 / 20 / wszystkie).

### 4.2 Gra (`/gra`)

Układ desktop: dwie kolumny — po lewej (ok. 62%) zdjęcie, po prawej pytanie i odpowiedzi.
Telefon: zdjęcie na górze (pełna szerokość), odpowiedzi pod spodem.

- Górny pasek rundy: przycisk wyjścia (×), postęp jako rząd kropek/segmentów
  (zielona = dobrze, koralowa = źle, fioletowa obwódka = bieżące), licznik „4 / 10",
  seria poprawnych z ikonką w kolorze `--zloto` (gdy ≥ 3).
- **Podgląd preparatu**: biała karta, promień 24 px, zdjęcie wypełnia kartę (`object-fit: contain`
  na tle `--papier-2`), proporcje 4:3. Powiększanie: kółko myszy / uszczypnięcie / przyciski
  + i − oraz „dopasuj" w rogu; przeciąganie przesuwa. Dwuklik = powiększ ×2.
  Podpis źródła (np. „Atlas Zabrze") jest **ukryty do czasu odpowiedzi**, jeśli mógłby
  zdradzić odpowiedź — pokazujemy go dopiero w panelu wyjaśnienia.
- Pytanie: „Co to za preparat?" (Fraunces 26 px).
- Tryb „Wybór z 4": cztery duże przyciski odpowiedzi (jedna kolumna), każdy z literą A–D
  w kółku. Klawisze 1–4 lub A–D wybierają odpowiedź.
- Tryb „Wpisz nazwę": pole tekstowe + przycisk „Sprawdź" (Enter). Porównanie odpowiedzi
  ignoruje wielkość liter, polskie znaki, nadmiarowe spacje i myślniki; akceptuje aliasy
  z danych; dopuszcza drobną literówkę (odległość edycyjna ≤ 2 przy nazwach ≥ 8 znaków).
  Jest też link „Nie wiem" (liczy się jako błąd).
- Po odpowiedzi:
  - dobra: wybrany przycisk → tło `--trichrom-mgla`, obramowanie `--trichrom`, ikona ✓;
  - zła: wybrany → `--koral-mgla` / `--koral` z ikoną ×, poprawny → jak wyżej na zielono;
    pozostałe przyciski bledną;
  - pojawia się **panel wyjaśnienia** (wsuwa się od dołu kolumny): nazwa preparatu
    (Fraunces 26), chipy: barwienie, zajęcia, źródło obrazu; lista „Po czym poznać"
    (2–4 punkty z danych); miniatury pozostałych wersji tego preparatu (kliknięcie
    podmienia zdjęcie w podglądzie); przycisk **„Dalej"** (Enter / spacja).
- Wybór fałszywych odpowiedzi: najpierw preparaty wskazane w danych jako „mylone",
  potem z tej samej grupy tkanek, potem z tych samych zajęć, na końcu losowe.
- Dobór pytań: losowo spośród wybranego zakresu, z większą wagą dla preparatów słabo
  opanowanych; ta sama pozycja nie powtarza się w rundzie; wersja zdjęcia losowana.

### 4.3 Podsumowanie rundy (`/gra` po ostatnim pytaniu)

Duży wynik („8 / 10") Frauncesem w pierścieniu postępu, jedno zdanie komentarza
(spokojne, bez infantylizmu), lista pomyłek: miniatura, „Twoja odpowiedź" (koral),
„Poprawna" (zieleń). Przyciski: **„Powtórz błędy"**, „Nowa runda", „Wróć na start".

### 4.4 Atlas (`/atlas`)

Galeria wszystkich preparatów do spokojnego przeglądania: filtry-chipy (zajęcia, grupa
tkanek), wyszukiwarka, przełącznik **„Ukryj nazwy"** (wtedy karta pokazuje nazwę dopiero
po kliknięciu — samodzielna powtórka). Karta: miniatura 4:3, nazwa, chip zajęć, liczba wersji.
Kliknięcie otwiera widok szczegółów (modal lub podstrona `/atlas/:id`) z tym samym
podglądem z powiększaniem, wszystkimi wersjami i cechami rozpoznawczymi.

### 4.5 Postęp (`/postep`)

Liczby ogólne (opanowane / w nauce / nowe, skuteczność, liczba rund), „pudełka" wszystkich
zajęć ze szkiełkami, lista „Najczęściej mylone" (5–10 pozycji), przycisk „Wyzeruj postęp"
(z potwierdzeniem).

## 5. Dane i logika

### 5.1 Pliki

- `src/dane/zajecia.ts` — lista zajęć `{ nr, tytul }`.
- `src/dane/preparaty.ts` — lista preparatów (typowana).
- `public/preparaty/<id>/<plik>` — obrazy (docelowo WebP/JPEG, dłuższy bok ok. 1600 px).
- `README.md` — krótka instrukcja po polsku: jak uruchomić, jak dodać preparat.

### 5.2 Typy

```ts
type Zrodlo = 'junqueira' | 'zabrze' | 'zeszyt' | 'inne';

type Obraz = {
  plik: string;            // ścieżka względem public/preparaty/
  zrodlo: Zrodlo;
  opis?: string;           // np. „ryc. 4-12"
  powiekszenie?: string;   // np. „400×"
};

type Preparat = {
  id: string;              // slug, np. „nablonek-jednowarstwowy-plaski"
  nazwa: string;
  aliasy?: string[];       // inne akceptowane odpowiedzi w trybie wpisywania
  zajecia: number;
  grupa: string;           // np. „Tkanka nabłonkowa"
  barwienie?: string;      // np. „HE"
  cechy?: string[];        // „Po czym poznać"
  mylone?: string[];       // id preparatów łatwych do pomylenia
  obrazy: Obraz[];         // 1–3 wersje
};
```

### 5.3 Stan opanowania (na preparat, w `localStorage`)

Poziom 0–3: `0` nowy (plamka `--linia`), `1`–`2` w nauce (`--alcjan`), `3` opanowany
(`--trichrom`). Dobra odpowiedź: +1 (maks. 3). Zła: spadek do 1 i licznik błędów +1
(ostatni błąd oznacza szkiełko kropką `--koral`). Zapisywane też: liczba prób, liczba
błędów, data ostatniej próby, z czym pomylono. Klucz `szkielko:v1`; odczyt odporny na
brak/uszkodzenie danych.

### 5.4 Dane demonstracyjne

Do czasu dostarczenia prawdziwych zdjęć: ok. 12 pozycji w 3 przykładowych zajęciach,
**bez żadnych obrazów**. W aplikacji nie ma i nie będzie generowanych rycin — jedyne
obrazy preparatów to pliki dostarczone przez właściciela (atlas z Zabrza, Junqueira,
rysunki z grupy seminaryjnej). Tam, gdzie pliku brakuje, widać spokojny pusty stan:
płaskie tło `--papier-2`, cienka przerywana ramka, mała ikona i napis „Miejsce na
zdjęcie preparatu". Na stronie startowej dyskretna pigułka „Wersja demonstracyjna —
dane przykładowe". Dane demo nie zawierają treści merytorycznych z podręczników.

## 6. Jakość

- Responsywność: 360 px → 1440 px bez poziomego przewijania; cele dotykowe ≥ 44 px.
- Pełna obsługa klawiatury w grze (1–4 / A–D, Enter, Esc = wyjście z potwierdzeniem).
- Semantyczny HTML, `alt` na obrazach nie zdradza odpowiedzi w trakcie pytania.
- `npm run build` bez błędów i ostrzeżeń TypeScript; `npm test` zielone.
