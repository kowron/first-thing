# Szkiełko — rozpoznawanie preparatów histologicznych i fiszki

Plan projektu. Ten dokument jest źródłem prawdy dla wyglądu i zachowania aplikacji.
Nazwa „Szkiełko” jest robocza.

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

### Idea: ostrość

Histologii uczy się przy śrubie mikrometrycznej: na początku każdy preparat to różowa plama,
a z czasem ta sama plama robi się tkanką. Szkiełko jest zbudowane na tym jednym ruchu —
łapaniu ostrości.

- **Zdjęcie łapie ostrość**, kiedy się pojawia: klasa `.ostrzenie` w `src/style/podstawy.css`
  (rozmycie 14 px → 0 i lekkie przybliżenie, 900 ms). Tak wchodzi każde nowe zdjęcie w grze
  i w atlasie, każda nowa fiszka i oba kadry na Starcie. Tytuł Startu, wynik rundy i koniec
  sesji fiszek robią to samo z pismem (`.ostrzenie-pisma`: rozmycie i oś SHRP od 0 do 100).
- **Ostrość znaczy opanowanie.** Tam, gdzie zdjęcie jest znacznikiem postępu, jego ostrość
  mówi, jak pewnie rozpoznajesz preparat: poziom 0–3 to rozmycie 6 / 3,2 / 1,4 / 0 px
  (`--rozmycie-0` … `--rozmycie-3`). Tak działają: pasek ostrości na Starcie (jeden pasek
  na preparat), kafle ćwiczeń w Rozpoznawaniu, miniatury w Postępie, wierzch talii fiszek
  (ostrzejszy, gdy umiesz więcej kart) i pasek rundy w podsumowaniu (ostre — trafienia,
  rozmyte — pomyłki). Tam, gdzie się uczysz (gra, atlas, fiszka), zdjęcie jest zawsze ostre.
  Ostrość nigdy nie jest jedynym nośnikiem informacji: obok stoi liczba, słowo albo miernik
  z trzech kresek.
- **Zdjęcia są gwiazdą i źródłem koloru.** Interfejs jest biały, z granatowym atramentem
  i jednym jaskrawym kolorem — żółtym światłem lampy. Zdjęcie leży na „stoliku”
  (`--szklo-jasne`) z mieszaniem `multiply`, więc białe tło zdjęcia zlewa się ze stolikiem,
  a barwienie zostaje.
- **Ton**: jasno i z przymrużeniem oka („Na początku wszystko jest różowe.”, „Pudło”,
  „Tym razem nie.”), ale bez infantylizmu.
- Jedyne fotografie w aplikacji to pliki z `public/preparaty/`. Żadnych ilustracji, rysunków
  udających tkanki czy komórki, zdjęć stockowych ani obrazów z zewnętrznych adresów. Wolno:
  proste ikony funkcyjne i abstrakcyjne kształty (np. znak szkiełka w logo i favikonie:
  prostokąt, żółta etykieta, różowa plamka). Zdjęć nie przycina się, nie przerabia ani nie
  zmienia im nazw na dysku. Wiele ma nadrukowane opisy struktur — to znana sprawa.
- Tylko jasny motyw; trybu ciemnego nie ma.

### Kolory (zmienne CSS w `:root`, `src/style/podstawy.css`)

| Zmienna | Wartość | Zastosowanie |
|---|---|---|
| `--pole` | `#ffffff` | tło strony i kart |
| `--tusz` | `#241a57` | tekst, główne przyciski, kontur fokusu (na bieli 15,4:1) |
| `--tusz-2` | `#5c5683` | tekst pomocniczy, nieaktywne pozycje nawigacji (6,7:1) |
| `--tusz-wcisniety` | `#3a2f7c` | najechanie na główny przycisk |
| `--lampa` | `#ffdc4a` | światło lampy: „to jest teraz oświetlone” (zob. zasady) |
| `--lampa-jasna` | `#ffe98c` | spokojniejsze światło: notka „Nazwy są ukryte” w atlasie |
| `--eozyna` | `#be1f57` | zła odpowiedź, „jeszcze nie”, „ostatnio pomyłka” (6,0:1) |
| `--eozyna-mgla` | `#fde6ee` | tło złej odpowiedzi |
| `--zielen` | `#0f7a50` | dobra odpowiedź, „umiem” (5,4:1) |
| `--zielen-mgla` | `#e3f6ec` | tło dobrej odpowiedzi |
| `--szklo` | `#ecebf5` | puste segmenty pasków, tory |
| `--szklo-jasne` | `#f6f5fb` | stolik pod zdjęciem, najechanie na wiersz |
| `--linia` | `#dedcec` | linie podziału, obwódki kart |
| `--linia-mocna` | `#8e89ae` | obwódki pól i przycisków drugiego rzędu, przerywana ramka pustego miejsca |

Zasady:
- **Lampa = „oświetlone”**: aktywna pozycja nawigacji, wybrany filtr i kafel, bieżący segment
  w pasku rundy i sesji, wybrana miniatura, tył fiszki, zaznaczenie tekstu. Zawsze razem
  z drugim sygnałem (atramentowa kreska u dołu, obwódka, ptaszek, `aria-current` /
  `aria-pressed`), nigdy jako jedyna informacja. Na lampie tylko atrament (11,5:1).
- **Eozyna i zieleń tylko w informacji zwrotnej** (dobrze / źle, umiem / jeszcze nie,
  ostatnio pomyłka), zawsze z ikoną (✓ / ×) i słowem.
- Biały tekst tylko na atramencie, eozynie i zieleni.
- Kontrast tekstu min. 4,5:1. Fokus z klawiatury: atramentowy kontur 2,5 px z odstępem 3 px
  (`:focus-visible`), widoczny na bieli, lampie i zdjęciach.

### Typografia

- Jeden krój: **Geologica** (zmienny, `@fontsource-variable/geologica`). Własna deklaracja
  `@font-face` w `src/style/pismo.css` sprawia, że do `dist/` trafiają tylko podzbiory latin
  i latin-ext. Używane osie: grubość i **SHRP** (ostrość kształtu liter).
- Oś SHRP to typograficzne echo idei: tytuły i liczby mają `SHRP 100` (ostre zakończenia),
  drobne etykiety i klawisze — mniej, tekst ciągły — miękki krój.
- Skala typograficzna 1,25: `--t-1` … `--t7` (13,6–81 px). Tytuły stron grube (800),
  z ciasnym rozstrzałem; liczby w licznikach tabelaryczne (`.liczby`).
- Polska drobna typografia: cudzysłowy „ ”, półpauza, twarde spacje po jednoliterowych
  słowach. Teksty z danych przechodzą przez `sierotki()` (`src/komponenty/typografia.ts`).
  Nazwa wstawiona w środek zdania dostaje małą tylko pierwszą literę (`malaPierwsza()`),
  więc nazwiska zostają wielką literą („Vatera-Pacciniego”).

### Kształty

- Promień 3 px wszędzie — przyciski, pola, kafle, stolik. Jedyny wyjątek to fiszka: 12 px
  i miękki cień, bo to jedyny przedmiot, który bierze się do ręki (stosy talii: 6 px).
- Linie: 1 px `--linia` między wierszami, 1,5 px atramentu pod nagłówkami tabel.
- Pusty stan (np. kolumna pytań bez treści): przerywana ramka `--linia-mocna` i dwa zdania.

### Ruch

- Najechanie i wciśnięcie: 180 ms (`--ruch`, `--krzywa`).
- Fiszka odwraca się w 3D (`rotateY`, perspektywa 1800 px, 620 ms z lekkim przestrzeleniem).
  Po zaznaczeniu odjeżdża w prawo („umiem”) albo w lewo („jeszcze nie”) w 280 ms, a następna
  łapie ostrość.
- Gra: znak werdyktu na zdjęciu (`znak-wejscie`), panel wyjaśnienia wsuwa się
  (`wyjasnienie-wejscie`), seria trafień wskakuje (`seria-wejscie`). Okna potwierdzenia:
  `dialog-wejscie`.
- `prefers-reduced-motion: reduce`: wszystkie animacje i przejścia skrócone do 1 ms (zdjęcia
  od razu ostre, fiszka odwraca się bez obrotu i nie odjeżdża), bez płynnego przewijania.

### Układ i nawigacja

- Treść do 1280 px (`--szerokosc`), marginesy 48 / 32 / 16 px (`--margines`) dla szerokości
  od 1100 px, 720–1099 px i do 719 px. Bez poziomego przewijania od 360 do 1440 px.
- Górny pasek (64 px): znak szkiełka i „Szkiełko”, zaraz obok **para** — „Rozpoznawanie”
  i „Fiszki”, z ikonami, pogrubione; „Atlas” i „Postęp” po prawej, lżejsze. Aktywna pozycja:
  lampa, atramentowa kreska u dołu i `aria-current="page"`.
- Do 719 px nawigacja schodzi do dolnej listwy: cztery ikony z podpisami, para pierwsza.
- **Tryb skupienia**: w trakcie rundy (do podsumowania) i podczas nauki z fiszek nawigacja
  znika, a jej miejsce zajmuje pasek tej czynności (wyjście, postęp, licznik).
- Cele dotyku min. 44 px. Podpowiedzi klawiszy (`kbd`) tylko na ekranach z myszą — na
  dotykowych i do 719 px są ukryte.

### Motyw każdego ekranu

- **Start** — wielki tytuł „Na początku wszystko jest różowe.”, pod nim para dwóch równych
  pól: zdjęcie z pytaniem „Co to za preparat?” i prawdziwa fiszka do odwrócenia; na dole
  pasek ostrości wszystkich preparatów.
- **Rozpoznawanie** — runda po lewej (przełączniki, opis słowami, „Zacznij rundę”), po prawej
  kafle ćwiczeń z paskami ostrości.
- **Gra** — stolik ze zdjęciem (stały kadr 4:3) i pytanie obok; po odpowiedzi znak „Dobrze” /
  „Pudło” na zdjęciu, kolor tylko w odpowiedziach.
- **Podsumowanie** — „Rozpoznane: 4 z 10”, pasek rundy z ostrych i rozmytych miniatur, lista
  „Do powtórki”.
- **Fiszki** — pytania według kolokwiów obok zdjęć według ćwiczeń, talia jako stos kart
  z wyostrzającym się wierzchem; rozdział to lista poziomów; nauka to jedna duża karta na środku.
- **Atlas** — siatka zdjęć według ćwiczeń z wyszukiwarką i „Ukryj nazwy”; szczegóły to duży
  stolik z powiększaniem i nazwa obok.
- **Postęp** — jedno zdanie z liczbami, miniatury preparatów rozmyte według opanowania,
  talie fiszek, „Najczęściej mylone”, zerowanie.

## 4. Ekrany

Adresy: `/` Start, `/rozpoznawanie` ustawienia rundy, `/gra` runda i jej podsumowanie,
`/fiszki` przegląd talii, `/fiszki/:id` nauka z talii zdjęć albo widok rozdziału z pytaniami,
`/fiszki/:id/nauka` nauka z rozdziału (`?poziom=<kod>&kliniczne=1&tryb=powtorka`), `/atlas`, `/atlas/:id`, `/postep`.
Nieznany adres pokazuje Start. Nawigację opisuje sekcja 3 („Układ i nawigacja”).

### 4.1 Start (`/`)

1. Tytuł „Na początku wszystko jest różowe.” i dwa zdania wstępu.
2. **Para** — dwa równe pola obok siebie (na telefonie też obok siebie, węższe):
   - **Rozpoznawanie**: losowe zdjęcie bez nadrukowanych opisów z etykietą „Co to za
     preparat?”, jedno zdanie opisu, „Zacznij rundę” (od razu, z zapisanymi ustawieniami)
     i „Ustaw rundę” (→ `/rozpoznawanie`); pod spodem ustawienia słowami („10 pytań, wybór
     z czterech, wszystkie ćwiczenia”).
   - **Fiszki**: prawdziwa fiszka ze zdjęciem, którą można odwrócić kliknięciem, spacją albo
     Enterem („Kliknij, żeby odwrócić”), „Zacznij naukę” / „Ucz się dalej” (talia do nauki,
     zob. 5.1) i „Wszystkie talie”; pod spodem stan tej talii.
3. **Pasek ostrości**: jeden pasek na preparat, pogrupowany według ćwiczeń 1–8 i rozmyty według
   poziomu; zdanie z liczbami („Ostre: 7 z 33, w nauce: 9.”) i link „Zobacz postęp”.

### 4.2 Rozpoznawanie (`/rozpoznawanie`)

- „Twoja runda”: tryb („Wybór z 4” / „Wpisuję nazwę”), długość (10 / 20 / wszystkie), opis
  rundy słowami, **„Zacznij rundę”** i „Powtórz błędy” z licznikiem (nieaktywne, gdy nie ma
  błędów).
- „Z których ćwiczeń?”: osiem kafli-przełączników (`aria-pressed`) z numerem, tytułem, liczbą
  preparatów i paskiem ostrości. Bez zaznaczenia pytania są ze wszystkich ćwiczeń.
  „Wyczyść wybór”. Na telefonie przy zaznaczeniu u dołu pojawia się pasek z „Zacznij rundę”.

### 4.3 Gra (`/gra`)

Układ od 1100 px: dwie kolumny — po lewej zdjęcie (przyklejone przy przewijaniu), po prawej
pytanie i odpowiedzi. Tablet w pionie i telefon: zdjęcie na całą szerokość, pytanie pod nim.

- Pasek rundy: „Zakończ” (Esc; z potwierdzeniem), segment na pytanie (zieleń — dobrze,
  eozyna — źle, lampa z obwódką — bieżące), licznik „4 z 10”, seria trafień od 3 z rzędu.
- **Podgląd preparatu** (`Podglad`): stolik w stałym kadrze 4:3, zdjęcie `object-fit: contain`.
  Powiększanie: kółko myszy / uszczypnięcie / przyciski + i −, „dopasuj”; przeciąganie
  przesuwa; dwuklik = powiększ ×2. Podpis źródła jest **ukryty do czasu odpowiedzi**
  („Źródło zdjęcia zobaczysz po odpowiedzi.”).
- Pytanie: „Co to za preparat?”.
- Tryb „Wybór z 4”: cztery duże przyciski w jednej kolumnie, każdy z numerem klawisza.
  Klawisze 1–4 lub A–D wybierają odpowiedź.
- Tryb „Wpisz nazwę”: pole tekstowe + „Sprawdź” (Enter) i „Nie wiem” (liczy się jako błąd).
  Porównanie ignoruje wielkość liter, polskie znaki, nadmiarowe spacje i myślniki; akceptuje
  aliasy z danych; dopuszcza drobną literówkę (odległość edycyjna ≤ 2 przy nazwach ≥ 8 znaków).
- Po odpowiedzi: wybrana odpowiedź na zielono z ✓ albo na różowo z ×, poprawna na zielono,
  pozostałe bledną; na zdjęciu znak „Dobrze” / „Pudło”. Panel wyjaśnienia: werdykt, nazwa,
  **„Narząd: …” (dopiero teraz)**, ćwiczenie i barwienie, „Po czym poznać” (gdy są cechy),
  miniatury pozostałych zdjęć preparatu (kliknięcie podmienia zdjęcie) i **„Dalej”** (Enter).
  Gdy panel jest poniżej ekranu, strona sama do niego przewija.
- Wybór fałszywych odpowiedzi: najpierw preparaty wskazane w danych jako „mylone”, potem
  z tej samej grupy tkanek, potem z tych samych zajęć, na końcu losowe.
- Dobór pytań: losowo spośród wybranego zakresu, z większą wagą dla preparatów słabo
  opanowanych; ta sama pozycja nie powtarza się w rundzie; wersja zdjęcia losowana.

### 4.4 Podsumowanie rundy (`/gra` po ostatnim pytaniu)

Wraca nawigacja (pozycja „Rozpoznawanie”). Wynik „Rozpoznane: 8 z 10” z trybem rundy, jedno
zdanie, przyciski **„Powtórz błędy”** (z licznikiem), „Nowa runda”, „Wróć na start”. „Runda
po kolei”: miniatury pytań — ostre trafienia, rozmyte pomyłki — z numerem i ✓ / ×. „Do
powtórki”: miniatura, „Twoja odpowiedź” (przekreślona), poprawna nazwa i „Zobacz w atlasie”.

### 4.5 Atlas (`/atlas`, `/atlas/:id`)

Wyszukiwarka (nazwa albo narząd), przełącznik **„Ukryj nazwy”** (wtedy nazwy znikają,
wyszukiwanie jest wyłączone, a kliknięcie zdjęcia odsłania nazwę — samodzielna powtórka;
wybór zapamiętuje przeglądarka), filtr ćwiczeń („Wszystkie”, 1–8). Filtr grup tkanek pokazuje
się tylko wtedy, gdy grupy w danych różnią się od tytułów ćwiczeń — w obecnych danych są takie
same, więc go nie ma. Sekcje według ćwiczeń; kafel: zdjęcie, nazwa, „Narząd: …”, miernik
opanowania i liczba zdjęć.

Szczegóły (`/atlas/:id`): „← Atlas”, strzałki do sąsiednich preparatów („3 z 33”), ten sam
podgląd z powiększaniem i podpisem źródła, ćwiczenie, nazwa, narząd, stan („W nauce. Prób: 6,
błędów: 4.”), „Po czym poznać” (gdy są cechy) i zdjęcia a, b, c.

### 4.6 Postęp (`/postep`)

Zdanie z liczbami („Ostre: 8 z 33. W nauce: 16. Skuteczność: 63%, ukończone rundy: 7.”)
i stan fiszek („Fiszki: umiesz 12 z 100 kart.”). „Preparaty według ćwiczeń”: miniatury
rozmyte według poziomu (kliknięcie otwiera atlas), z oznaczeniem „ostatnio pomyłka”. „Fiszki”:
talie ze stosami i stanem. „Najczęściej mylone”. „Wyzeruj postęp” — po potwierdzeniu czyści
poziomy, statystyki rund, historię pomyłek i zaznaczenia w fiszkach.

## 5. Fiszki

Fiszki są drugą, równorzędną czynnością obok Rozpoznawania: osobna pozycja w nawigacji
i osobne pole na Starcie. Fiszka z tyłu mówi wprost to, czego w grze trzeba się domyślić.

### 5.1 Przegląd talii (`/fiszki`)

- Wstęp i pole „Na początek” albo „Ostatnio otwarta talia”: wierzch talii, nazwa, stan
  i „Zacznij naukę” / „Ucz się dalej”. Talia do nauki to ta, w której ostatnio zaznaczono
  kartę, o ile nie jest cała umiana; inaczej pierwsza po kolei talia z kartami do nauki
  (najpierw zdjęcia według ćwiczeń, potem pytania według kolokwiów).
- Dwie kolumny (od 1100 px obok siebie, węższe ekrany jedna pod drugą):
  - **„Pytania według kolokwiów”** (szersza): wiersz = kolokwium („Kol. 1” i temat), w nim
    talie rozdziałów: stos z numerem rozdziału na wierzchu (rozmyty tak jak zdjęcie, ostrzejszy,
    gdy umiesz więcej), „Rozdz. 12”, tytuł, „320 kart, umiesz 40, do powtórki 3” i cienki
    pasek opanowania (atrament na szkle, zawsze obok liczby). Kolokwium bez fiszek (Kol. 4
    i 5) ma przerywaną ramkę „Brak fiszek”. Na końcu „Później” — rozdziały na przyszłe kolokwia.
  - **„Zdjęcia preparatów”**: wiersz = ćwiczenie 1–8 i jego talia zdjęć (stos ze zdjęciem,
    liczba kart, stan). Na telefonie talia schodzi pod nazwę ćwiczenia.
- Cały wiersz talii jest linkiem. Nigdy nie pokazujemy udawanych kart.

### 5.2 Rozdział z pytaniami (`/fiszki/rozdz-12`)

- Zwykła strona z nawigacją: „← Wszystkie talie”, skąd jest talia („Kolokwium 6 · Junqueira,
  rozdz. 11”), tytuł, liczba kart i ile umiesz.
- Akcje: „Zacznij naukę” / „Ucz się dalej” (cały rozdział), „Powtórz „jeszcze nie”” z licznikiem
  (tylko gdy są takie karty), wyłącznik „Tylko kliniczne (N)” (w adresie `?kliniczne=1`;
  zmienia liczby na stronie i zakres każdej nauki).
- „Poziomy”: podsumowanie (znak „P”), potem „Poziom 1…n · największa … najmniejsza szansa”
  z krótkim opisem; przy każdym „umiesz 10 z 48, do powtórki 2” i pasek. Cały umiany poziom
  ma w znaku ptaszek. Poziom bez kart klinicznych przy włączonym filtrze nie jest linkiem.
  Rozdział bez poziomów (rozdz. 5, 6, 11) ma tylko przycisk nauki.
- Na dole „Zacznij rozdział od nowa” (z potwierdzeniem; zeruje tylko ten rozdział).

### 5.3 Nauka (`/fiszki/:id` dla zdjęć, `/fiszki/:id/nauka` dla pytań)

- Tryb skupienia: pasek z „← Fiszki” (zdjęcia) albo „← Rozdział” (pytania), nazwą zakresu
  („Rozdz. 16: narządy… · Poziom 2 · kliniczne”) i — tylko przy zdjęciach — „Zacznij od nowa”.
- Pasek sesji: segment na kartę (zieleń — umiem, eozyna — jeszcze nie, lampa — bieżąca)
  i „Karta 2 z 9”; powyżej 40 kart jeden ciągły pasek w tych samych kolorach.
- Sesja to karty, których jeszcze nie umiesz; gdy umiesz wszystkie — cały zakres. Zdjęcia idą
  w losowej kolejności, pytania w kolejności rozdziału (poziom po poziomie, w poziomie jak
  w pliku — podsumowanie zdanie po zdaniu, „wymień” przed elementami). Tryb powtórki: tylko
  karty, przy których ostatnio wybrano „jeszcze nie”.
- Karta ze zdjęciem: przód — zdjęcie, tył na lampie — ćwiczenie, nazwa i „Narząd: …”.
- Karta z pytaniem: przód — „Rozdz. 12 · temat”, znacznik „Kliniczne” w ramce, pytanie
  (dłuższe pytanie mniejszym pismem). Tył na lampie — pytanie małym pismem nad kreską,
  pod nim odpowiedź. Wielkość pisma odpowiedzi zależy od długości tekstu (do 70 znaków duża
  i ostra na środku, do 220 średnia, dłuższa — pismo do czytania, od góry) i od szerokości karty
  (`cqi`). Wiersze „– …” są listą z kreską atramentu i wiszącym wcięciem. Karta rośnie razem
  z odpowiedzią; na telefonie przewija się strona, przyciski są pod kartą.
- Najpierw „Pokaż odpowiedź”, po odwróceniu „Jeszcze nie” i „Umiem”. Kliknięcie karty też
  ją odwraca. Pod kartą: ile kart z zakresu już umiesz.
- Klawiatura: spacja / Enter — odwraca (w obie strony); po odwróceniu 1 albo ← — „jeszcze
  nie”, 2 albo → — „umiem”. Karta jest przełącznikiem (`role="button"`, `aria-pressed`);
  kiedy przycisk pod fokusem znika, fokus trafia na kartę.
- Koniec sesji: „Koniec sesji.” albo „Cała talia umiana.” / „Wszystko umiane.”, wynik,
  „Powtórz „jeszcze nie”” z liczbą kart albo „Przejrzyj … jeszcze raz”. Zdjęcia: klatki
  ostre / rozmyte i link do następnej talii. Pytania: lista „Jeszcze nie umiesz” (same pytania)
  i „Dalej: poziom N” do następnego poziomu tego rozdziału.

### 5.4 Dane i postęp

- **Talie ze zdjęć** tworzą się same z `src/dane/preparaty.ts` (`src/fiszki/talie.ts`): jedna
  talia na ćwiczenie (id `preparaty-<nr>`), jedna karta na zdjęcie; id karty to ścieżka pliku.
- **Talie z pytaniami**: karty w `src/dane/fiszki-karty.ts` — plik generowany przez
  `npm run fiszki:import -- <katalog>` z plików `cards*.js` (instrukcja w `README.md`), nie
  do ręcznej edycji. Ręcznie pisane metadane w `src/dane/fiszki.ts`: `TALIE_ROZDZIALOW`
  (id talii, rozdziały, tytuł), `KOLOKWIA`, `OPISY_POZIOMOW`. Jedna talia na rozdział
  (cytologia: rozdz. 2 i 3 razem); id talii `rozdz-<nr>`; id karty to klucz z pliku.
  Liczba poziomów wynika z kodów w danych (1 = podsumowanie, reszta rosnąco).
- **HTML w kartach**: `src/fiszki/html.ts` parsuje `<b> <i> <sub> <sup> <br>` do drzewa,
  `src/komponenty/TekstKarty.tsx` składa z niego elementy Reacta (bez `innerHTML`); inne
  znaczniki, atrybuty i nieznane encje wychodzą jako tekst. Testy w `src/fiszki/html.test.ts`.
- **Postęp** — `src/fiszki/postep.ts`, klucz `szkielko:fiszki:v1`, osobno od postępu
  rozpoznawania (logika gry w `src/logika` jest nietknięta). Dla każdej talii: lista kart
  „umiem”, lista „jeszcze nie” (do powtórki) i czas ostatniego zaznaczenia; do tego talia,
  w której zaznaczono ostatnio. Liczy się tylko karty, które są w talii, więc karta usunięta
  przy następnym imporcie nie psuje statystyk. Odczyt odporny na brak i uszkodzenie danych;
  testy w `src/fiszki/postep.test.ts`.
- Karty trafiają do osobnego pliku JS przy budowaniu (`vite.config.ts`), więc nowy import
  zmienia tylko ten plik.

## 6. Dane i logika

### 6.1 Pliki

- `src/dane/zajecia.ts` — lista zajęć `{ nr, tytul }`.
- `src/dane/preparaty.ts` — lista preparatów (typowana, typy w `src/dane/typy.ts`).
- `src/dane/fiszki.ts` — metadane fiszek z pytaniami; `src/dane/fiszki-karty.ts` — karty (generowane; zob. 5.4).
- `public/preparaty/<id>/<plik>` — obrazy (JPEG lub WebP, dłuższy bok do ok. 1800 px).
- `src/logika/` — reguły gry i postęp rozpoznawania; `src/fiszki/` — talie i postęp fiszek.
- `README.md` — krótka instrukcja po polsku: jak uruchomić, jak dodać preparat i jak zaimportować fiszki.

### 6.2 Typy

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
  narzad?: string;         // narząd, z którego pochodzi preparat (pokazywany po odpowiedzi)
  zajecia: number;
  grupa: string;           // np. „Tkanka nabłonkowa"
  barwienie?: string;      // np. „HE"
  cechy?: string[];        // „Po czym poznać"
  mylone?: string[];       // id preparatów łatwych do pomylenia
  obrazy: Obraz[];         // 1–3 wersje
};
```

### 6.3 Stan opanowania (na preparat, w `localStorage`)

Poziom 0–3: `0` nowy, `1`–`2` w nauce, `3` opanowany. W interfejsie poziom to ostrość
zdjęcia (zob. 3) i miernik z trzech kresek. Dobra odpowiedź: +1 (maks. 3). Zła: spadek do 1
i licznik błędów +1 (ostatni błąd daje oznaczenie „ostatnio pomyłka” w eozynie). Zapisywane
też: liczba prób, liczba błędów, data ostatniej próby, z czym pomylono. Klucz `szkielko:v1`;
odczyt odporny na brak/uszkodzenie danych.

### 6.4 Brak zdjęć

W aplikacji nie ma i nie będzie generowanych rycin — jedyne obrazy preparatów to pliki
dostarczone przez właściciela. Tam, gdzie pliku brakuje albo nie da się go wczytać, widać
spokojny pusty stan „Miejsce na zdjęcie preparatu”. Dane nie zawierają treści merytorycznych
spoza przewodnika.

## 7. Jakość

- Responsywność: 360 px → 1440 px bez poziomego przewijania; cele dotykowe ≥ 44 px.
- Pełna obsługa klawiatury w grze (1–4 / A–D, Enter, Esc = wyjście z potwierdzeniem)
  i w fiszkach (spacja / Enter, 1 / 2, strzałki).
- Kontrast tekstu ≥ 4,5:1, widoczny fokus, `prefers-reduced-motion` szanowane.
- Semantyczny HTML, `alt` na obrazach nie zdradza odpowiedzi w trakcie pytania.
- `npm run build` bez błędów i ostrzeżeń TypeScript; `npm test` zielone.
