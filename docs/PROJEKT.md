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

Kolory pochodzą z samej histologii: **barwienie hematoksyliną i eozyną (HE)** — fiolet
hematoksyliny i róż eozyny — na ciepłej bieli papieru. Dodatkowe akcenty z innych barwień:
zieleń trichromu, błękit alcjanu, koral oranżu G. Wszystko jasne, miękkie, dużo powietrza.
Zdjęcie preparatu jest zawsze najważniejszym elementem ekranu; interfejs nie może z nim
konkurować kolorem (dlatego tła są prawie białe, a nasycony kolor pojawia się tylko
w akcjach i informacji zwrotnej).

### Kolory (zmienne CSS w `:root`)

| Zmienna | Wartość | Zastosowanie |
|---|---|---|
| `--papier` | `#FDFAF7` | tło strony |
| `--papier-2` | `#F7F1EE` | tło sekcji, pola nieaktywne |
| `--biel` | `#FFFFFF` | karty |
| `--tusz` | `#2B2140` | tekst główny (głęboki bakłażan, nigdy czysta czerń) |
| `--tusz-2` | `#6B6180` | tekst pomocniczy |
| `--tusz-3` | `#A29AB3` | podpisy, placeholdery |
| `--linia` | `#ECE4E8` | cienkie obramowania |
| `--hema` | `#6A52C7` | kolor główny: przyciski, linki, zaznaczenie |
| `--hema-ciemna` | `#5641B0` | hover/active koloru głównego |
| `--hema-mgla` | `#EFEBFB` | jasne tło elementów zaznaczonych |
| `--eozyna` | `#F0709B` | akcent dekoracyjny (plamy, ikony, podkreślenia) |
| `--eozyna-mgla` | `#FDEBF1` | jasne różowe tła |
| `--trichrom` | `#2FA98C` | poprawna odpowiedź, opanowane |
| `--trichrom-mgla` | `#E3F6F0` | tło poprawnej odpowiedzi |
| `--koral` | `#E9764A` | błędna odpowiedź (ciepły koral, nie agresywna czerwień) |
| `--koral-mgla` | `#FDEEE6` | tło błędnej odpowiedzi |
| `--alcjan` | `#5AA9E6` | informacja, „w trakcie nauki" |
| `--alcjan-mgla` | `#E8F3FC` | tło informacji |
| `--zloto` | `#F5B942` | seria poprawnych odpowiedzi, wyróżnienia |

Zasady:
- Biały tekst wolno kłaść tylko na `--hema` / `--hema-ciemna`. Na różu, zieleni, koralu
  i złocie tekst jest w kolorze `--tusz` albo te kolory występują jako obramowanie/ikona
  na jasnym tle `*-mgla`. Kontrast tekstu min. 4.5:1.
- Tło strony: `--papier` plus dwie–trzy bardzo delikatne, rozmyte „krople barwnika"
  (radialne gradienty różu i fioletu, krycie 6–10%) w rogach — jak plama barwnika na bibule.
  Nieruchome, nie mogą utrudniać czytania.
- Bez trybu ciemnego. Aplikacja jest celowo jasna.

### Typografia

- Nagłówki i nazwy preparatów: **Fraunces** (zmienna, szeryfowa, miękka), waga 500–600,
  lekko ujemny tracking w dużych rozmiarach.
- Interfejs i tekst: **Plus Jakarta Sans** (zmienna), wagi 400/500/600/700.
- Skala: 13 / 15 / 17 (bazowy) / 20 / 26 / 34 / 48 px. Interlinia 1.5 dla tekstu, 1.15 dla nagłówków.
- Liczby w statystykach: `font-variant-numeric: tabular-nums`.

### Kształt, cień, ruch

- Promienie: karty 20 px, przyciski i pola 14 px, „pigułki"/chipy w pełni zaokrąglone,
  ramka zdjęcia preparatu 24 px.
- Cienie miękkie, zabarwione fioletem, nigdy szare:
  mały `0 1px 2px rgba(43,33,64,.05)`, średni `0 8px 24px rgba(106,82,199,.09)`,
  duży `0 20px 48px rgba(106,82,199,.14)`.
- Odstępy na siatce 4 px (4, 8, 12, 16, 24, 32, 48, 64). Maks. szerokość treści 1120 px.
- Ruch: 160–240 ms, `ease-out`; drobne (uniesienie karty o 2 px, pojawienie panelu od dołu).
  Bez konfetti i efektów „kasynowych". Szanuj `prefers-reduced-motion`.
- Widoczny `:focus-visible` (pierścień 3 px `--hema` z odstępem 2 px) na wszystkim, co klikalne.

### Motyw przewodni: szkiełko

Szkiełko mikroskopowe (prostokąt 3:1 z matową etykietą po lewej i okrągłą plamką
barwnika pod szkiełkiem nakrywkowym) jest znakiem graficznym aplikacji:
- logo (SVG, szkiełko + napis „Szkiełko" Frauncesem),
- znaczniki postępu: każdy preparat to małe szkiełko, którego plamka przyjmuje kolor
  stanu opanowania (patrz 5.3),
- zajęcia pokazywane jako „pudełko na preparaty" — rząd małych szkiełek.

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
