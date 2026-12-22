# Szkiełko — rozpoznawanie preparatów histologicznych i fiszki

Plan projektu. Ten dokument jest źródłem prawdy dla wyglądu i zachowania aplikacji.
Nazwa „Szkiełko” jest robocza.

## 1. Cel

Student widzi zdjęcie preparatu histologicznego i ma rozpoznać, co to za preparat.
Docelowo ok. 80–100 preparatów (15 zajęć × ok. 6 preparatów), każdy w 2–3 wersjach
(atlas Junqueiry, atlas z Zabrza, rysunki z zeszytu). Aplikacja ma być przede wszystkim
**piękna, jasna i spokojna** — narzędzie, do którego chce się wracać przed kolokwium.

Dziś są w niej 33 preparaty (100 zdjęć) i fiszki do wszystkich 23 rozdziałów Junqueiry. Dodanie
preparatu oznacza wyłącznie: wrzucenie plików obrazów + dopisanie wpisu w jednym pliku danych.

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

### Idea: kalejdoskop

Szkiełko leży pod mikroskopem, ale kolorowe szkiełko jest też w kalejdoskopie. Prawdziwe zdjęcie
preparatu odbite w lustrach układa się w ornament: nerka w lilie, skóra w storczyki, mięsień
w granatową porcelanę. Tak wygląda histologia na początku: ładny wzór, z którego nic nie wynika.
Nauka to chwila, w której lustra się rozsuwają i widać tkankę.

- **Wzór** to ozdoba i znak tego, czego jeszcze nie znasz: rewersy kart, okładki talii, szkiełka
  ćwiczeń, Start.
- **Zdjęcie** to prawda. Wszędzie, gdzie się rozpoznaje albo uczy (gra, atlas, fiszka ze zdjęciem),
  jest całe i nieodbite.
- **Otwarcie luster**: wzór ustępuje falą od środka i zostaje prawdziwe zdjęcie. Na Starcie robi to
  przycisk „Pokaż zdjęcie”, w grze każde nowe pytanie (ok. 1 s; odpowiadać można od razu).
- **Postęp to liczba luster**: preparat nieznany jest pełnym wzorem, na poziomie 1 ma trzy lustra, na
  poziomie 2 jedno, a opanowany to samo zdjęcie (`SzkielkoPreparatu`). Obok zawsze stoi liczba,
  słowo albo miernik, więc wzór nigdy nie jest jedyną informacją.
- **Fiszki to karty do gry.** Leżą na zielonym stole, każda ma własny, niepowtarzalny wzór
  z preparatu swojego rozdziału, a talia jest tak gruba, ile ma kart.
- **Ton**: aplikacja mówi, co widać, i się nie zachwala („To jest nerka.”, „To są fiszki.”, „Pudło”).

### Skąd biorą się wzory (`src/wzory/`)

- Wyłącznie z plików w `public/preparaty/`, liczone w przeglądarce. W repozytorium nie ma żadnych
  gotowych ornamentów, a zdjęć się nie zmienia. Niczego, co udaje tkankę, komórkę albo rycinę, nie
  rysujemy; rysowany jest tylko znak (rozeta z ciętych szkiełek) i ikony.
- `katalog.ts` mówi, który wycinek („klin”) którego zdjęcia daje który wzór. Klin leży zawsze tam,
  gdzie nie ma nadrukowanych podpisów (`czyste`), więc wzór nie zdradza nazwy i nie ma w nim liter.
  Na Start wolno brać tylko zdjęcia całkiem bez napisów (`calyCzysty`). Pilnuje tego
  `katalog.test.ts`.
- Rozdziały i ćwiczenia mają wzory wybrane ręcznie, karty i poziomy losowane raz na zawsze z klucza
  karty. Dalszy poziom ma drobniejszy wzór, bo i fakty są drobniejsze. Rozdział bez wpisu dostaje
  wzór wylosowany.
- `silnik.ts` rysuje shaderem WebGL2 na jednym wspólnym płótnie; gdy WebGL nie ma, składa ten sam
  wzór z trójkątów w canvas 2D. Wzór wczytuje zdjęcie dopiero blisko ekranu i trzyma w pamięci sam
  wycinek. Gdy zdjęcia brakuje, zostaje gładki kolor.
- Tekst nigdy nie leży wprost na wzorze: tytuł stoi na białej tabliczce, numer na sześciokącie
  (kształt komórki luster), odpowiedź w białym oknie.

### Kolory (zmienne CSS w `:root`, `src/style/podstawy.css`)

| Zmienna | Wartość | Zastosowanie |
|---|---|---|
| `--biel` | `#ffffff` | karta, stolik mikroskopu, tło Rozpoznawania, Atlasu i Postępu |
| `--stol` | `#aee5b8` | karciany stół: wszystkie ekrany Fiszek, połowa Startu, „Twoja runda” |
| `--lisc` | `#07452f` | tekst, główne przyciski, zaznaczenie, kontur fokusu (na bieli 11,0:1, na stole 7,7:1) |
| `--lisc-2` | `#2d5846` | tekst pomocniczy (na bieli 8,1:1, na stole 5,7:1) |
| `--mgla`, `--mgla-2` | `#e6f6e8`, `#c6e8cc` | spokojne powierzchnie i puste paski na bieli |
| `--trawa` | `#0f7a45` | dobrze, „umiem” |
| `--eozyna` | `#c3134f` | źle, „jeszcze nie”, ostatnia pomyłka |
| `--barwa` | z `katalog.ts` | barwnik talii: wyróżnione słowa w odpowiedzi i numer w rogu karty |

- Zieleń, bo to jedyna barwa, której nie ma w preparatach: interfejs nie miesza się z tkanką, a róż
  i fiolet należą do zdjęć. Jest też dopełnieniem eozyny i kolorem karcianego stolika.
- Każdy rozdział ma swój barwnik. W nauce całego kolokwium zmienia się on razem z kartą, więc od razu
  widać, z którego rozdziału jest pytanie.
- Trawa i eozyna tylko w informacji zwrotnej, zawsze z ikoną (✓ / ×) albo słowem.
- Tylko jasny motyw. Kontrast tekstu min. 4,5:1 (barwniki sprawdza test).

### Typografia

- Jeden krój: **Commissioner** (zmienny, `@fontsource-variable/commissioner`), deklaracje
  w `src/style/pismo.css`; do `dist/` trafiają podzbiory latin, latin-ext i grecki (α, β, γ
  w odpowiedziach; pobiera się dopiero, gdy jest potrzebny).
- Tytuły, liczby i pytania: grubość 750–800 i osie `FLAR`/`VOLM` na 100 (`--rzezba`), czyli litery
  z rozszerzonymi, rzeźbionymi końcówkami jak na kartach do gry. Tekst do czytania: 400, osie na 0.
- Wielkość pisma na karcie zależy od długości tekstu (hasło, krótka, średnia, długa), szerokości
  karty (`cqi`) i najdłuższego słowa, żeby nic nie pękło w środku wyrazu.
- Polska drobna typografia: cudzysłowy „ ”, półpauza, twarde spacje po jednoliterowych słowach.
  Teksty z danych przechodzą przez `sierotki()` (`src/komponenty/typografia.ts`).
- Wszystko wyrównane do lewej, małymi literami, bez wersalików i etykiet nad nagłówkami.

### Kształty

- Karta do gry: proporcja 5:7 (rewersy) albo szeroka (nauka), białe obrzeże, promień 11–22 px, pod
  spodem krawędzie kart. Tylko karty mają cień.
- Sześciokąt: szkiełko preparatu, tabliczka z numerem, klawisz odpowiedzi, aktywna pozycja menu na
  telefonie, punktor listy.
- Zdjęcie w grze i w szczegółach atlasu dochodzi do krawędzi okna.

### Ruch

- Start: tuba raz się obraca i staje; potem wzór rusza się tylko za wskaźnikiem albo przewijaniem.
- Najechanie na talię lub szkiełko (i fokus z klawiatury): wzór waha się o 15°, talia lekko się unosi.
- Fiszka idzie za palcem albo myszą i lekko się przechyla; odwraca się w 3D, a po zaznaczeniu odlatuje na swój stos: „jeszcze nie” po lewej, „umiem”
  po prawej (na telefonie poza ekran).
- `prefers-reduced-motion: reduce`: bez obrotów, fal i lotów; wszystko przełącza się od razu.

### Układ i nawigacja

- Treść do 1280 px (lista fiszek do 1480), marginesy 56 / 32 / 16 px. Bez poziomego przewijania od
  360 px. Cele dotyku min. 44 px.
- Górny pasek: znak i „Szkiełko”, para „Rozpoznawanie” i „Fiszki”, po prawej lżejsze „Atlas”
  i „Postęp”. Na telefonie dolna listwa z czterema ikonami. Na ekranach Fiszek tło strony i paska to
  stół (klasa `na-stole` na `<html>`).
- **Tryb skupienia**: w trakcie rundy i nauki nawigacja znika, zostaje pasek tej czynności.
- Podpowiedzi klawiszy tylko tam, gdzie jest klawiatura i miejsce.

## 4. Ekrany

Adresy: `/` Start, `/rozpoznawanie` ustawienia rundy, `/gra` runda i jej podsumowanie,
`/fiszki` przegląd talii, `/fiszki/:id` nauka z talii zdjęć albo widok rozdziału z pytaniami,
`/fiszki/:id/nauka` nauka z rozdziału (`?poziom=<kod>&kliniczne=1&tryb=powtorka`), `/atlas`, `/atlas/:id`, `/postep`.
Nieznany adres pokazuje Start. Nawigację opisuje sekcja 3 („Układ i nawigacja”).

### 4.1 Start (`/`)

Jedna scena z dwóch równych połów (na telefonie i tablecie w pionie jedna pod drugą):

1. **Rozpoznawanie**: żywy kalejdoskop z prawdziwego zdjęcia, pytanie „Co to za tkanka?” i jedno zdanie
   o grze. „Pokaż zdjęcie” (albo kliknięcie wzoru) odsłania zdjęcie, odpowiedź („To jest nerka.”), nazwę
   i link do atlasu; „Następny preparat” wraca do wzoru. „Zagraj: 10 pytań” (od razu, z zapisanymi
   ustawieniami) i „Wybierz temat”. Na telefonie pod spodem wystają karty drugiej połowy.
   Pierwsze wejście pokazuje nerkę, następne losowy preparat.
2. **Fiszki**: trzy karty na stole; wierzchnia to następna krótka karta z talii do nauki (pytanie do
   70, odpowiedź do 90 znaków, bo tyle mieści się na niej także na telefonie), można ją odwrócić
   kliknięciem, spacją albo Enterem. „Zacznij poziom 1” (od razu nauka) i „Wybierz rozdział”.
   W niskim oknie laptopa karty stoją obok tekstu, a nie nad nim.
3. Pod spodem **wstęga 33 szkiełek**, po jednym na preparat, zdanie z liczbami i „Zobacz postęp”,
   a na samym dole mała zwijana notka „Źródła” (`Zrodla`; opisy książek są w `src/dane/zrodla.ts`).

### 4.2 Rozpoznawanie (`/rozpoznawanie`)

- „Twoja runda”: tryb („Wybór z 4” / „Wpisuję nazwę”), długość (10 / 20 / wszystkie), opis
  rundy słowami, **„Zacznij rundę”** i „Powtórz błędy” z licznikiem (tylko gdy są błędy).
- „Z których ćwiczeń?”: osiem szkiełek-przełączników (`aria-pressed`), każde z rozetą z preparatu
  tego ćwiczenia, numerem, tytułem i liczbą preparatów. Bez zaznaczenia pytania są ze wszystkich
  ćwiczeń; po zaznaczeniu reszta blednie. „Wyczyść wybór”. Na telefonie u dołu
  zawsze jest pasek z opisem rundy i „Zacznij rundę”, więc panel nie powtarza przycisku.

### 4.3 Gra (`/gra`)

Układ od 1100 px: dwie kolumny — po lewej zdjęcie (przyklejone przy przewijaniu), po prawej
pytanie i odpowiedzi. Tablet w pionie i telefon: zdjęcie na całą szerokość, pytanie pod nim.

- Pasek rundy: „Zakończ” (Esc; z potwierdzeniem), segment na pytanie (zieleń — dobrze,
  eozyna — źle, liść i większy — bieżące), licznik „4 z 10”, seria trafień od 3 z rzędu.
- **Podgląd preparatu** (`Podglad`): okno o proporcjach zdjęcia, zawsze widać je całe. Nowe zdjęcie
  wchodzi przez kalejdoskop (`FalaOtwarcia`): przez chwilę widać tylko wzór.
  Powiększanie: kółko myszy / uszczypnięcie / przyciski + i −, „dopasuj”; przeciąganie
  przesuwa; dwuklik = powiększ ×2. Podpis źródła jest **ukryty do czasu odpowiedzi**
  („Źródło zdjęcia zobaczysz po odpowiedzi.”). Tak samo podpisy na zdjęciu: w pytaniu widać wersję
  bez tych, które zdradzają odpowiedź, a po odpowiedzi oryginał nakłada się na nią w tym samym
  miejscu i powiększeniu (zob. 6.1).
- Pytanie: „Co to za preparat?”.
- Tryb „Wybór z 4”: cztery duże przyciski w jednej kolumnie, każdy z numerem klawisza.
  Klawisze 1–4 lub A–D wybierają odpowiedź.
- Tryb „Wpisz nazwę”: pole tekstowe + „Sprawdź” (Enter) i „Nie wiem” (liczy się jako błąd).
  Porównanie ignoruje wielkość liter, polskie znaki, nadmiarowe spacje i myślniki; akceptuje
  aliasy z danych; dopuszcza drobną literówkę (odległość edycyjna ≤ 2 przy nazwach ≥ 8 znaków).
- Po odpowiedzi: wybrana odpowiedź na zielono z ✓ albo w eozynie z ×, poprawna na zielono,
  pozostałe bledną; na zdjęciu znak „Dobrze” / „Pudło”. Panel wyjaśnienia: szkiełko preparatu
  z tyloma lustrami, ile zostało po tej odpowiedzi, werdykt, nazwa,
  **„Narząd: …” (dopiero teraz)**, ćwiczenie i barwienie, „Po czym poznać” (gdy są cechy),
  miniatury pozostałych zdjęć preparatu (kliknięcie podmienia zdjęcie) i **„Dalej”** (Enter);
  gdy panel nie mieści się w oknie, przycisk trzyma się jego dołu.
  Gdy panel jest poniżej ekranu, strona sama do niego przewija.
- Wybór fałszywych odpowiedzi: najpierw preparaty wskazane w danych jako „mylone”, potem
  z tej samej grupy tkanek, potem z tych samych zajęć, na końcu losowe.
- Dobór pytań: losowo spośród wybranego zakresu, z większą wagą dla preparatów słabo
  opanowanych; ta sama pozycja nie powtarza się w rundzie; wersja zdjęcia losowana.

### 4.4 Podsumowanie rundy (`/gra` po ostatnim pytaniu)

Wraca nawigacja (pozycja „Rozpoznawanie”). Wynik „Rozpoznane: 8 z 10” z trybem rundy, jedno
zdanie, przyciski **„Powtórz błędy”** (z licznikiem), „Nowa runda”, „Wróć na start”. Pod nimi
szkiełka pytań po kolei: rozpoznane pokazują zdjęcie, pomylone zostają wzorem, zawsze z ✓ / ×. „Do
powtórki”: duże zdjęcie, „Twoja odpowiedź” (przekreślona), poprawna nazwa i „Zobacz w atlasie”.

### 4.5 Atlas (`/atlas`, `/atlas/:id`)

Wyszukiwarka (nazwa albo narząd), przełącznik **„Ukryj nazwy”** (wtedy nazwy znikają,
wyszukiwanie jest wyłączone, a kliknięcie zdjęcia odsłania nazwę — samodzielna powtórka;
wybór zapamiętuje przeglądarka; zakryte zdjęcie nie ma też zdradzających podpisów), filtr ćwiczeń („Wszystkie”, 1–8). Filtr grup tkanek pokazuje
się tylko wtedy, gdy grupy w danych różnią się od tytułów ćwiczeń — w obecnych danych są takie
same, więc go nie ma. Sekcje według ćwiczeń jako mozaika: jeden duży kadr w proporcjach zdjęcia
(podpisy się nie ucinają), obok i pod nim mniejsze; przy każdym nazwa, „Narząd: …”, miernik
opanowania i liczba zdjęć.

Na dole notka **„Skąd są zdjęcia”**: książka, autorzy, uczelnia, link do licencji CC BY 4.0 i informacja,
że zdjęcia są wycięte z książki, a wzory i wersje bez podpisów na zdjęciu to ich przeróbki. Pod wstępem prowadzi do niej „Autorzy
i licencja zdjęć”. Wymaga jej licencja, tak samo jak nazwiska w podpisie pod zdjęciem
(„Brzozowa-Zasada i in., Przewodnik, Ryc. 4a, s. 25”; `NAZWY_ZRODEL` w `src/dane/typy.ts`), więc nie
wolno ich usunąć. Zdjęcia z innego źródła potrzebują własnego podpisu w obu miejscach.

Szczegóły (`/atlas/:id`): „← Atlas”, strzałki do sąsiednich preparatów („3 z 33”), ten sam
podgląd z powiększaniem i podpisem źródła, ćwiczenie, nazwa, narząd, stan („W nauce. Prób: 6,
błędów: 4.”), „Po czym poznać” (gdy są cechy) i zdjęcia a, b, c.

### 4.6 Postęp (`/postep`)

Ma w kilka sekund powiedzieć, gdzie jestem, co się nie trzyma i co zostało, a z każdego miejsca przejść
do nauki. Kolejność:

1. **Teraz**: kawałek stołu z talią, na której stanęła nauka (`taliaDoNauki`): „Umiesz 74 z 166 kart”, duży
   pasek, poziom i ile w nim zostało, wynik całego kolokwium (gdy ma więcej rozdziałów). „Ucz się dalej”
   otwiera od razu karty z tego poziomu, obok „Powtórz „jeszcze nie””. Na początku zamiast zera stoi
   liczba kart pierwszego poziomu, a gdy wszystko umiane: „Umiesz wszystkie fiszki” i powtórka talii,
   której najdłużej nie było. Po nauce „+12 kart od otwarcia strony” (liczone w pamięci, nie zapisuje się).
2. **Do czego wrócić**: najwyżej 4 talie. Najpierw te z kartami „jeszcze nie” (z tematami, w których jest ich
   najwięcej), potem nieruszane od 7 dni (`doPowrotu`). Pusta lista się nie pokazuje.
3. **Fiszki do kolokwiów**: kolokwia, w nich rozdziały z paskiem, poziomem i dniem ostatniej nauki.
   Wiersz prowadzi prosto do nauki obecnego poziomu, a umiana talia do przeglądu. „Ucz się całego” przy
   kolokwiach z kilkoma rozdziałami. Pod spodem „Pozostałe rozdziały” i „Fiszki ze zdjęciami”: zaczęte
   widać, niezaczęte są zwinięte. Suma wszystkich kart to tylko drobny wiersz na końcu.
4. **Rozpoznawanie preparatów** ma własny język: jeden sześciokąt na preparat, wypełniony w 1/3, 2/3 albo
   cały (poziom 1–3), w eozynie, gdy ostatnio była pomyłka. „Ćwicz te, które zostały”, „Powtórz błędy”.
   Ćwiczenie rozwija się i pokazuje szkiełka preparatów (im mniej luster, tym pewniej) oraz „Ćwicz tylko
   to”. Otwarte jest jedno naraz, na wejściu ostatnio ćwiczone. Dalej do 4 najczęściej mylonych.
5. „Wyzeruj postęp” — po potwierdzeniu czyści poziomy, statystyki rund, historię pomyłek i zaznaczenia
   w fiszkach.

Zdjęcia pobierają się dopiero przy przewijaniu, a te ze zwiniętych części po ich otwarciu. Ekran nie
pokazuje historii dni ani prognoz, bo takich danych nie zapisujemy.

## 5. Fiszki

Fiszki są drugą, równorzędną czynnością obok Rozpoznawania: osobna pozycja w nawigacji i połowa
Startu. Materiał jest podzielony na kolokwia, w nich na rozdziały, a w rozdziałach na poziomy.
**Rozdział to najmniejsza talia**: zawsze można uczyć się jednego, a obok jest nauka całego kolokwium.


Pierwszy poziom rozdziału to „Podsumowanie” (podsumowanie z książki i pojęcia na start). Wyjątek: rozdziały 2
i 3 (cytoplazma, jądro) zaczynają się od „Junqueira, którą znasz z liceum”. To materiał z książki, który był już
w liceum, do powtórzenia przed czytaniem; podsumowania tam nie ma. Nie usuwać ani nie rozpraszać tego poziomu.

### 5.1 Lista talii (`/fiszki`)

- Na górze talia do nauki rozłożona w wachlarz: „Teraz” (albo „Na początek”), nazwa,
  ścieżka poziomów (`SciezkaPoziomow`: umiane z ptaszkiem, następny pełny) i główny przycisk
  „Zacznij poziom N” / „Dokończ poziom N”, który od razu otwiera naukę. Krok wybiera `nastepnyKrok`
  (`src/fiszki/krok.ts`): pierwszy zaczęty i nieskończony poziom, inaczej pierwszy nieskończony. To talia, w której ostatnio zaznaczono kartę (także całe
  kolokwium), o ile nie jest cała umiana; inaczej pierwsza po kolei z kartami do nauki.
- „Kolokwia”, „Inne rozdziały”, „Preparaty”: przyciski, które przewijają do części listy.
- **„Pytania do kolokwiów”**: kreska spina rozdziały jednego kolokwium. Rozdział to rewers z numerem,
  „Rozdz. 5”, tytuł i **pasek postępu** (zob. 5.5) z „umiesz 47 z 171, do powtórki 3” (przed pierwszą nauką
  „171 kart, 5 poziomów”). Gdy kolokwium ma więcej niż jeden rozdział, obok jest „Całe kolokwium”. Kolokwium,
  którego rozdziały nie
  mają jeszcze kart, pokazuje „Brak fiszek”.
- **„Pozostałe rozdziały”**: rozdziały bez kolokwium, według numerów, w tej samej siatce.
- **„Preparaty na fiszkach”**: talie ćwiczeń 1–8 leżą awersem do góry, jak asy.
- Siatka ma 7 kolumn (od 1300 px), 5, 4, a na telefonie 3, więc 23 rozdziały widać w kilku ekranach.
  Rozdział bez kart nigdzie się nie pokazuje.

### 5.2 Rozdział (`/fiszki/rozdz-12`) i całe kolokwium (`/fiszki/kol-3`)

Ten sam widok (`FiszkiRozdzial`), zwykła strona z nawigacją:

- „← Wszystkie rozdziały”, okładka (kolokwium: okładki jego rozdziałów), tytuł, skąd jest („Kolokwium 3,
  rozdz. 5 Junqueiry”; nazwa kolokwium prowadzi do nauki całości), liczba kart i ile umiesz.
- Ścieżka poziomów i ten sam główny przycisk co na liście („Zacznij poziom 1”), „Powtórz „jeszcze nie””
  z licznikiem (tylko gdy są takie karty), wyłącznik „Tylko kliniczne (N)” (w adresie
  `?kliniczne=1`; zmienia liczby na stronie i zakres każdej nauki).
- „5 poziomów, coraz głębiej”: poziomy idą od ogółu do szczegółu i leżą jak kolumna w **pasjansie**: każda karta na poprzedniej,
  wzór na każdej następnej jest drobniejszy, z ostatniej widać całą. Obok karty stoi „Poziom 3”, tytuł poziomu
  („Jak nerka robi mocz”), jedno zdanie, co w nim jest, i stan nauki; cały wiersz jest linkiem.
  Tytuły są w jednej linii z tytułem rozdziału. Poziom bez kart klinicznych przy włączonym filtrze ma
  pustą kartę i nie jest linkiem.
- W kolokwium poziom zbiera karty ze wszystkich rozdziałów, więc zamiast jednego tytułu wymienia
  tytuły tego poziomu w każdym z nich. Tytuł wspólny dla rozdziałów („Podsumowanie”) staje się
  tytułem poziomu, a pod nim są same numery rozdziałów.
- Poziom, od którego teraz zacząć, ma tabliczkę „zacznij tutaj” / „tu jesteś” / „teraz ten”. Pod poziomami
  link „Cały rozdział w jednej rundzie”, a w kolokwium jeszcze „Albo jeden rozdział” z osobnymi taliami.
- Na telefonie okładka stoi obok tytułu, żeby pierwszy poziom był widoczny bez przewijania; ścieżkę
  zastępuje tam sam pasjans.
- Na dole „Zacznij rozdział od nowa” / „Zacznij całe kolokwium od nowa” (z potwierdzeniem).

### 5.3 Nauka (`/fiszki/:id` dla zdjęć, `/fiszki/:id/nauka` dla pytań)

- Tryb skupienia: pasek z „← Fiszki” / „← Rozdział” / „← Kolokwium”, nazwą zakresu („Rozdz. 19:
  układ moczowy · Jak nerka robi mocz · kliniczne”, na telefonie „3. Jak nerka robi mocz”),
  „Umiesz 2 z 9” i — tylko przy zdjęciach — „Zacznij od nowa”.
- Pasek sesji: segment na kartę (trawa — umiem, eozyna — wróci w tej rundzie, większy — bieżąca); powyżej
  40 kart jeden ciągły pasek w tych samych kolorach.
- Sesja to karty, których jeszcze nie umiesz; gdy umiesz wszystkie — cały zakres. Zdjęcia idą
  w losowej kolejności, pytania poziom po poziomie, od ogółu do szczegółu, w poziomie jak w pliku.
  W całym kolokwium: pierwszy poziom każdego rozdziału, potem drugi i tak dalej. Tryb powtórki: tylko
  karty, przy których ostatnio wybrano „jeszcze nie”.
- **Przebieg rundy** (`src/fiszki/runda.ts`): „umiem” zdejmuje kartę z rundy, „jeszcze nie” wkłada ją
  z powrotem po 4–8 innych, a gdy zostało ich mniej, na koniec. Ostatnia karta z „jeszcze nie” wraca od
  razu. Runda kończy się dopiero, gdy każda karta dostała „umiem”. Przy powracającej karcie jest dopisek
  „Ta karta wraca.”.
- **Przesuwanie** to główny sposób zaznaczania: w prawo „umiem”, w lewo „jeszcze nie”, także przed
  odwróceniem. W trakcie na karcie pojawia się plakietka z odpowiedzią. Karta odlatuje, gdy minie próg
  (28% szerokości, najwyżej 110 px) albo zostanie machnięta; inaczej wraca. Dotknięcie odwraca, ruch
  w pionie przewija stronę. Decyzje: `src/fiszki/gest.ts` (z testami); ruch: `src/ekrany/usePrzesuwanie.ts`,
  który zmienia tylko `transform` i `opacity`, bez renderowania Reacta.
- Przy pierwszym użyciu pod kartą jest krótka podpowiedź, a na telefonie karta raz się zakołysze. Znika po
  pierwszym przesunięciu albo po 5 kartach (klucz `szkielko:przesuwanie`).
- Karta z pytaniem: przód biały, w rogach numer rozdziału i jego szkiełko (dolny obrócony), temat,
  znacznik „Kliniczne”, pytanie. Tył: ramka z wzoru tej jednej karty i białe okno: pytanie małym
  pismem, pod nim odpowiedź; wyróżnione słowa w barwniku rozdziału. Wiersze „– …” są listą.
- Karta ze zdjęciem: przód — całe zdjęcie bez zdradzających podpisów; tył — to samo zdjęcie z podpisami, nazwa, „Narząd: …” i ćwiczenie.
- Karta rośnie razem z odpowiedzią; na telefonie przewija się strona, a przyciski zostają na dole.
- Pod kartą widać resztę talii, po bokach (od 1160 px) dwa stosy: „Wrócą” i „Umiem”. Karta
  odlatuje na swój stos; na jego wierzchu leży rewers ostatniej karty.
- Przyciski są dodatkiem: najpierw „Pokaż odpowiedź”, po odwróceniu „Jeszcze nie” i „Umiem”. Kliknięcie karty też
  ją odwraca. Pod kartą: ile kart z zakresu już umiesz.
- Klawiatura: spacja / Enter — odwraca (w obie strony); po odwróceniu 1 albo ← — „jeszcze
  nie”, 2 albo → — „umiem”. Karta jest przełącznikiem (`role="button"`, `aria-pressed`);
  kiedy przycisk pod fokusem znika, fokus trafia na kartę.
- Koniec sesji: „Runda skończona.” albo „Cała talia umiana.” / „Wszystko umiane.”, wynik,
  „Przećwicz te, które wracały” z liczbą kart albo „Przejrzyj … jeszcze raz”. Zdjęcia: karty leżą
  odkryte. Pytania: wachlarz umianych kart, lista „Te karty wracały” (same
  pytania) i „Dalej: jak nerka robi mocz” (następny poziom), a po ostatnim „Następny rozdział” z tego
  kolokwium.

### 5.4 Dane i postęp

- **Talie ze zdjęć** tworzą się same z `src/dane/preparaty.ts` (`src/fiszki/talie.ts`): jedna
  talia na ćwiczenie (id `preparaty-<nr>`), jedna karta na zdjęcie; id karty to ścieżka pliku.
- **Talie z pytaniami**: karty w `src/dane/fiszki-karty.ts` — plik generowany przez
  `npm run fiszki:import -- <katalog>` z plików `cards*.js` (instrukcja w `README.md`), nie
  do ręcznej edycji. Ręcznie pisane metadane w `src/dane/fiszki.ts`: `TALIE_ROZDZIALOW` (wszystkie
  rozdziały, id `rozdz-<nr>`), `KOLOKWIA`, `OPISY_POZIOMOW_TALII` (tytuł i opis każdego poziomu). Id karty
  to klucz z pliku. Liczba poziomów wynika z kodów w danych: 1, 2, 3… od ogółu do szczegółu.
- **Przeniesienie rozdziału do kolokwium** to dopisanie jego id do listy `talie` w `KOLOKWIA`.
  „Pozostałe rozdziały” liczą się same: to wszystkie, których nie ma w żadnym kolokwium.
- **HTML w kartach**: `src/fiszki/html.ts` parsuje `<b> <i> <sub> <sup> <br>` do drzewa,
  `src/komponenty/TekstKarty.tsx` składa z niego elementy Reacta (bez `innerHTML`); inne
  znaczniki, atrybuty i nieznane encje wychodzą jako tekst. Testy w `src/fiszki/html.test.ts`.
- **Postęp** — `src/fiszki/postep.ts`, klucz `szkielko:fiszki:v1`, osobno od postępu
  rozpoznawania (logika gry w `src/logika` jest nietknięta). Dla każdego rozdziału: lista kart
  „umiem”, lista „jeszcze nie” (do powtórki) i czas ostatniego zaznaczenia; do tego talia, z której
  ostatnio szła nauka (rozdział albo kolokwium). Nauka całego kolokwium zapisuje każdą kartę w jej
  rozdziale, więc oba sposoby widzą ten sam postęp.
- Przy odczycie postęp układa się według obecnego podziału: karta, która przeszła do innej talii,
  zabiera swoje zaznaczenie (`uporzadkujPostep`). Dawne id talii tłumaczy `DAWNE_TALIE`
  (`rozdz-2-3` to dziś całe Kolokwium 1), więc stare adresy i zapisy działają. Karta usunięta przy
  imporcie nie psuje statystyk. Odczyt odporny na brak i uszkodzenie danych; testy
  w `src/fiszki/postep.test.ts` i `talie.test.ts`.
- Karty trafiają do osobnego pliku JS przy budowaniu (`vite.config.ts`), więc nowy import
  zmienia tylko ten plik.

### 5.5 Jak pokazujemy postęp

Wszędzie tak samo (lista talii, widok rozdziału, Postęp): `PasekPostepu` i `StanKart`.

- Jedna część paska to jeden poziom, tak długa, ile ma kart. Przy samym poziomie i talii zdjęć pasek jest w jednej
  części. Pusty pasek widać też przed nauką, więc od razu wiadomo, że rozdział ma poziomy.
- Pełna trawa to „umiem”, cienka kreska w eozynie za nią to „jeszcze nie”, reszta czeka. Obok zawsze stoją liczby.
- „Umiesz wszystkie” z ptaszkiem, gdy nic nie zostało; całe kolokwium dostaje znaczek „całe umiane”.
- Po nauce pasek rośnie od stanu, który ostatnio było widać.
- Liczenie: `src/fiszki/bilans.ts` (testy obok). „Poziom 3 z 5” to pierwszy poziom, w którym zostały karty.

## 6. Dane i logika

### 6.1 Pliki

- `src/dane/zajecia.ts` — lista zajęć `{ nr, tytul }`.
- `src/dane/preparaty.ts` — lista preparatów (typowana, typy w `src/dane/typy.ts`).
- `src/dane/fiszki.ts` — metadane fiszek z pytaniami; `src/dane/fiszki-karty.ts` — karty (generowane; zob. 5.4).
- `public/preparaty/<id>/<plik>` — obrazy (JPEG lub WebP, dłuższy bok do ok. 1800 px).
- `public/preparaty-pytania/<id>/<plik>` — wersje do pytania: ten sam obraz z zamalowanym tekstem
  podpisów, które zdradzają odpowiedź. `public/preparaty-mini/<id>/<plik>` — miniatury oryginałów
  (dłuższy bok 480 px). Oba katalogi zrobiono z `public/preparaty/` poza aplikacją i tak samo jak on
  nie są w repozytorium. Lista wersji do pytania i adresy: `src/dane/wersje.ts`. Gdy pliku brakuje,
  widać oryginał.
- `src/logika/` — reguły gry i postęp rozpoznawania; `src/fiszki/` — talie i postęp fiszek;
  `src/wzory/` — silnik i katalog wzorów (zob. 3).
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

Poziom 0–3: `0` nowy, `1`–`2` w nauce, `3` opanowany. W interfejsie poziom to liczba
luster w szkiełku preparatu (zob. 3) i miernik z trzech szkiełek. Dobra odpowiedź: +1 (maks. 3). Zła: spadek do 1
i licznik błędów +1 (ostatni błąd daje oznaczenie „ostatnio pomyłka” w eozynie). Zapisywane
też: liczba prób, liczba błędów, data ostatniej próby, z czym pomylono. Klucz `szkielko:v1`;
odczyt odporny na brak/uszkodzenie danych.

### 6.4 Brak zdjęć

W aplikacji nie ma i nie będzie generowanych rycin — jedyne obrazy preparatów to pliki
dostarczone przez właściciela. Tam, gdzie pliku brakuje albo nie da się go wczytać, widać
spokojny pusty stan „Miejsce na zdjęcie preparatu”, a w miejscu wzoru gładki kolor. Dane nie zawierają treści merytorycznych
spoza przewodnika.

## 7. Jakość

- Responsywność: 360 px → 1440 px bez poziomego przewijania; cele dotykowe ≥ 44 px.
- Pełna obsługa klawiatury w grze (1–4 / A–D, Enter, Esc = wyjście z potwierdzeniem)
  i w fiszkach (spacja / Enter, 1 / 2, strzałki); przesuwanie ma zawsze zamiennik w przyciskach i klawiszach.
- Kontrast tekstu ≥ 4,5:1, widoczny fokus, `prefers-reduced-motion` szanowane.
- Semantyczny HTML, `alt` na obrazach nie zdradza odpowiedzi w trakcie pytania.
- `npm run build` bez błędów i ostrzeżeń TypeScript; `npm test` zielone.
