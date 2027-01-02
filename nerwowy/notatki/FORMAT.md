# Format źródeł notatek

Dla piszących i kontrolujących. Jeden plik tekstowy = jeden rozdział. Podstawa jest ta sama co w Brzuszku (nagłówki `#`, `**pogrubienie**`, `*łacina*`, tabele, wypunktowania), doszły: mała czcionka, znaczniki bazy z numerem pytania, ryciny trzech rodzajów i ich przydział do podrozdziałów.

```
nerwowy/notatki/
  rozdzialy/NN-nazwa.md      rozdziały; NN ustala kolejność (10-, 20-, … – zostaw luki)
  ryciny/<id>.svg            nowe ryciny statyczne (także .webp)
  rozdzialy/_probny.md       rozdział próbny – pokazuje każdy element w użyciu; do usunięcia
```

Sprawdzenie w czasie pisania: `python3 nerwowy/notatki/sprawdz.py rozdzialy/10-rdzen.md` (bez argumentu – wszystko). Każdy błąd ma numer wiersza. Ściągawki: `sprawdz.py --okolice rdzen`, `--schematy rdzen`, `--struktury stozek`, `--baza rdzen`.

## 1. Szkielet

```
# Rdzeń kręgowy – budowa zewnętrzna
@zrodlo t. IV, s. 268–290
@dzial 08

## Kształt i położenie (s. 268–270) {#ksztalt}
@baza 08-43
Zwykły akapit. Kolejne wiersze bez pustego wiersza między nimi łączą się w jeden akapit.

### Stożek rdzenia (s. 270) {#stozek}
Tekst…

### ~ Położenie (s. 271) {#polozenie}
Cały ten podrozdział jest małą czcionką.
```

| Wiersz | Znaczenie |
|---|---|
| `# Tytuł – podtytuł` | tytuł rozdziału, jeden, na początku; podtytuł nieobowiązkowy |
| `@zrodlo …` | tom i strony całego rozdziału, **bez autora i roku** |
| `@dzial 08` | część działu: 08 ośrodkowy, 09 obwodowy, 10 zmysły |
| `## Tytuł (s. …) {#id}` | podrozdział. Strony i `{#id}` nieobowiązkowe (bez niego id powstaje z tytułu). **Id nadaj sam tam, gdzie coś się do niego odwołuje** – wtedy zmiana tytułu niczego nie psuje |
| `### Tytuł (s. …) {#id}` | część podrozdziału; też ma id, ryciny i znaczniki |
| `#### Tytuł` | najmniejszy śródtytuł; nie ma go w spisie tematów, nie ma własnych rycin ani znaczników |

Id: małe litery bez polskich znaków, cyfry, myślniki. W obrębie rozdziału niepowtarzalne.

## 2. Tekst

- `**pogrubienie**` – nazwa struktury w miejscu, gdzie jest opisana; `*łacina*` – tylko nazwy łacińskie (strona pokazuje je innym krojem).
- `[słowo](#id)` – odnośnik do podrozdziału tego rozdziału, `[słowo](10-rdzen#id)` – innego rozdziału.
- Pusty wiersz kończy akapit, listę i tabelę.

### Dwie wielkości czcionki

Zwykła: to, co jest w bazie, co jest do niej analogiczne, i podstawy. Mała (o 31% mniejsza): topografia i rzeczy do poczytania.

| Zakres | Zapis |
|---|---|
| cały podrozdział | `### ~ Położenie` (albo `## ~ …`) – mały jest cały tekst aż do następnego nagłówka tego samego lub wyższego poziomu |
| kilka akapitów, lista, tabela | `@male` … `@/male`, każde w osobnym wierszu |
| jeden akapit | `~ Tekst akapitu…` |
| wstawka w zdaniu | `Zwykły tekst ~~(mały dopisek)~~ i dalej zwykły.` |

Mała czcionka nie zwalnia z rycin.

### Ramki

`>! [Nagłówek] tekst` (ważne) i `>? [Nagłówek] tekst` (wyjaśnienie „dlaczego tak”). Dalsze wiersze ramki zaczynają się od `> `. Ramki służą wyjaśnieniu, nigdy liście do wymieniania – ta stoi w tekście. Ramki „w skrócie” nie ma.

## 3. To, co się wymienia

**Lista** – pozycje ważne (z opisem) i drobne (sama nazwa) w jednym ciągu, w kolejności z książki:

```
- **tętnica kręgowa** (*a. vertebralis*) – opis ważnej gałęzi
  - gałęzie rdzeniowe (*rami spinales*) – gałąź gałęzi: wcięcie 2 spacje
    - ~ jeszcze głębiej: 4 spacje
- ~ gałęzie mięśniowe (*rami musculares*)
- **pień tarczowo-szyjny** (*truncus thyrocervicalis*) – opis
```

`- ` ważna, `- ~ ` drobna (mniejsza i lżejsza; ma nazwę, opis tylko wyjątkowo). `1. `, `2. ` zamiast `- ` tam, gdzie kolejność albo liczba jest do zapamiętania; numeracji nie wolno przerwać ani zacząć od innej liczby niż 1.

**Tabela** – pierwszy wiersz to nagłówek, 2–5 kolumn:

```
@tabela Sploty nerwów rdzeniowych
| Splot | Z czego powstaje | Co zaopatruje |
| **szyjny** (*plexus cervicalis*) | C1–C4 | skóra i mięśnie szyi |
| > nerw przeponowy (*n. phrenicus*) | C3–C5 | przepona |
| >> gałąź osierdziowa | | osierdzie |
| ~ nerw potyliczny mniejszy | C2 | |
```

Na początku pierwszej komórki: `>` – gałąź, `>>` – gałąź gałęzi, `>>>` – jeszcze głębiej (najwyżej trzy), `~` – pozycja drobna (cały wiersz mały); można łączyć w dowolnej kolejności: `> ~` i `~ >` to drobna gałąź, `>> ~` i `~ >>` – drobna gałąź gałęzi. Puste komórki wolno zostawić. `@tabela Tytuł` nieobowiązkowe.

## 4. Baza

```
## Budowa wewnętrzna (s. 272) {#budowa}
@baza 08-43 08-69
```

- `@baza` stoi zaraz pod nagłówkiem `##` albo `###` podrozdziału, **który jest odpowiedzią** (nie przy każdym, który ją muska). Strona pokazuje przy nagłówku „N× w bazie”; N to suma `ile` podanych pytań. Liczby nie wpisuje się ręcznie.
- Numer to `kod działu-numer` z `nerwowy/data/baza.json`; `sprawdz.py --baza słowo` wypisuje pasujące.
- Jedno pytanie ma w całych notatkach **dokładnie jedno** `@baza`. Gdy część odpowiedzi leży gdzie indziej, tam daje się `@baza-tez 08-43` – na stronie niewidoczne, ale odpowiedź Bazy zbierze się ze wszystkich takich miejsc (najpierw `@baza`, potem `@baza-tez` po kolei).
- Zakres znacznika: cały tekst pod nagłówkiem razem z jego częściami `###`.
- `sprawdz.py` wypisuje pytania działu, które nie mają jeszcze miejsca w notatkach.

## 5. Ryciny

Rycinę opisuje się **w miejscu, przy którym ma się pokazać**: po akapicie, który ilustruje. Na telefonie stoi dokładnie tam; na tablecie i komputerze pojawia się w panelu, gdy czytelnik dojdzie do tego miejsca.

```
@rycina rdzen-stozek | Stożek rdzenia i ogon koński (*conus medullaris, cauda equina*), od tyłu.
  rodzaj: plansza
  okolica: o-rdzen-kregowy
  widok: stozek
  nalezy: stozek, opony-dolne
```

- Pierwszy wiersz: id ryciny i podpis – po polsku, z łaciną głównej struktury; jedno–dwa zdania, co widać i skąd się patrzy. Bez lat i nazwisk.
- Opis to wiersze `pole: wartość` z wcięciem 2 spacji, zaraz pod spodem.
- `nalezy` – **lista podrozdziałów, do których rycina pasuje** (id z tego rozdziału). Podrozdział, w którym stoi, jest na liście zawsze, nie trzeba go wpisywać. Od tej listy zależy automat: w tych podrozdziałach rycina liczy się jako „pasująca do czytanego tekstu”. Podrozdział bez własnej ryciny dostaje najbliższą z tych, które go wymieniają i stoją wyżej, a gdy takiej nie ma – pierwszą niżej.
- Ta sama rycina drugi raz w tym rozdziale: samo `@rycina rdzen-stozek` (bez podpisu i opisu). Panel do niej wraca, a na telefonie stoi krótki odnośnik.

### (a) `rodzaj: plansza` – gotowy widok atlasu 3D

Panel pokazuje ustawiony widok, z nazwami; nie da się go obracać.

| Pole | Wartość |
|---|---|
| `okolica` | id okolicy atlasu (`sprawdz.py --okolice`) – wymagane |
| `widok` | widok okolicy, np. `przekroj-czolowy`; bez pola – pierwszy |
| `warstwa` | węzeł nici głębokości, np. `szara`; bez pola – początkowy |
| `nazwy` | id struktur do podpisania, w kolejności ważności; bez pola – te, które atlas podpisuje sam. W panelu mieści się 6–9 |
| `wyroznij` | id struktury zaznaczonej na złoto, reszta przygasa |
| `kadr` | poprawka ujęcia: `az=200 el=10 szer=60` (stopnie, mm); zbliżenie podaje się parą `szer=90 wys=74`, bo samo `szer` zwykle nic nie zmienia (rządzi mniejszy z dwóch wymiarów); tylko gdy gotowe ujęcie nie wystarcza |
| `suwak` | co robi suwak pod planszą – najwyżej jeden, patrz niżej |

Suwak, trzy odmiany:

| Zapis | Działanie |
|---|---|
| `suwak: rozsun` | złożone ↔ rozłożone. Okolice, które umieją to same, są oznaczone w `--okolice` słowem „rozsuwa”. Inne trzeba opisać: `rozsun: bryla=0,0,20; inna-bryla=15,0,0` (przesunięcie w mm: w lewo, do tyłu, w górę) |
| `suwak: warstwy` + `kroki: kanal „w kanale”; bez „bez kręgów”; szyja „odcinek szyjny”` | kolejne przystanki: węzeł nici albo `widok/węzeł`, albo `widok/` (sam widok); 2–6 przystanków z krótką nazwą w cudzysłowie. Widoki oznaczone w `--okolice` słowami „bez warstw” na węzły nie reagują – suwak byłby martwy (`sprawdz.py` to zgłasza) |
| `suwak: krycie` + `kryte: opona-twarda, pajeczynowka` | płynne znikanie podanych struktur (brył), żeby odsłonić to, co pod nimi; `napisy: „z oponą” „bez opony”` – podpisy końców |

### (b) `rodzaj: schemat` – rysunek z atlasu

| Pole | Wartość |
|---|---|
| `schemat` | id schematu (`sprawdz.py --schematy`) – wymagane |
| `wyroznij` | struktura zaznaczona od razu (musi być na schemacie) |

Schemat wybieraj taki, który da się czytać w panelu szerokości dłoni; gęsty też wolno – dotknięcie otwiera go na całym ekranie.

### (c) `rodzaj: obraz` – nowa rycina statyczna

Plik `ryciny/<id>.svg` (albo `.webp` do 300 KB). Pole nieobowiązkowe: `noc: jasna` – obraz nie ma nocnych barw, więc w nocy dostaje jasną kartkę.

SVG: `viewBox` od zera, proporcje między 4:3 a 1:1 (panel na tablecie ma ok. 4:3, na telefonie pełną szerokość), napisy jako `<text>` o wielkości co najmniej 1/38 szerokości rysunku, bez `<script>`, bez odwołań na zewnątrz, bez `font-family` (krój daje strona), identyfikatory w `<defs>` zaczynają się od id ryciny. Barwy przez zmienne strony, żeby noc działała sama: `var(--r-linia)`, `--r-tekst`, `--r-tlo`, `--r-szara` (istota szara), `--r-biala`, `--r-ruch`, `--r-czucie`, `--r-wspol`, `--r-przyw`, `--r-tetnica`, `--r-zyla`, `--r-plyn`, `--r-opona`, `--r-kosc`, `--r-akcent`.

**Ryciny w manierze Brzuszka** (od próby czterech: `rdzen-powierzchnia-numery`, `pecherzyki-mapa`, `trzy-czucia`, `podstawa-numery-a` i `-b`). `viewBox="0 0 380 wys"`, barwy tylko ze zmiennych `--fig-*` z wartością zapasową (`var(--fig-art,#b5443a)` itd.) i `currentColor`; tła się nie rysuje. Gdy w pliku jest `--fig-`, `zbuduj.py` sam podkłada rycinie jasną kartkę Brzuszka (stała `KARTKA`: papier i ciemny tusz), tę samą w dzień i w nocy – pola `noc:` się wtedy nie wpisuje. Cienie i błyski są liczone na jasny papier, po odwróceniu barw bryła robi się wklęsła. Skrypty, wspólne sylwetki i kontrola napisów w kroju strony: `ryciny/zrodla/` (`OPIS.md`). Wysokość najlepiej do ok. 400; wyższa rycina jest dobra na telefonie i na cały ekran, ale w panelu na tablecie robi się drobna.

Nazwy na rycinie: po polsku; łacina – w podpisie albo pod nazwą, pochyła (`font-style="italic"`).

### Ile rycin

Brzuszek miał 1,15 ryciny na 1000 słów; tu ma być o 25% więcej, czyli **co najmniej 1,44** w każdym rozdziale. W układzie nerwowym ok. 60% z atlasu (a + b), 40% nowych (c); w zmysłach 75/25. Oba wskaźniki wypisuje `sprawdz.py`.

## 6. Pojęcie przed definicją

```
@pojecie torebka wewnętrzna | torebki wewnętrznej, torebkę wewnętrzną, torebce wewnętrznej
```

W wierszu przed akapitem, który pojęcie wyjaśnia. Po kresce formy, w jakich występuje w tekście (podstawowa liczy się zawsze). Na stronie niewidoczne. `sprawdz.py` zgłasza każde użycie przed tym miejscem – także w rozdziałach o niższym numerze. Świadome użycie wcześniej: zrób z niego odnośnik `[torebka wewnętrzna](30-kresomozgowie#torebka)`. Oznaczaj pojęcia, bez których tekst jest niezrozumiały, nie każdą nazwę.

## 7. Czego nie wolno

Błąd (zatrzymuje budowanie): nieznane pole albo znacznik, rycina bez podpisu, okolica/widok/warstwa/struktura/schemat, których nie ma w atlasie, pytanie spoza bazy albo oznaczone dwa razy, powtórzone id, lata, nazwiska autorów podręczników, niezamknięte `**`, `*`, `~~`, `@male`, nierówna liczba komórek w tabeli.

Uwaga (strona i tak się składa): brak pliku nowej ryciny (na stronie pusta ramka z podpisem), odnośnik do rozdziału lub podrozdziału, którego jeszcze nie ma (na stronie zwykły tekst), pytanie, które ma na razie tylko `@baza-tez`, wymiary w cm i mm, podrozdział `##` bez żadnej ryciny, za mało rycin, pojęcie przed definicją, podpis bez łaciny, akapit dłuższy niż 130 słów, myślnik `-` zamiast `–`.

Repozytorium jest publiczne: własne słowa, bez przepisanych zdań, skanów i nazwisk.

## 8. Co z tego powstaje

`python3 nerwowy/notatki/zbuduj.py` składa `nerwowy/robocza/final/notatki/`: mały spis (`spis.js`) i po jednym pliku na rozdział; ryciny statyczne są w pliku rozdziału albo obok. Układ danych opisuje `OPIS.md`. Każdy podrozdział w danych ma id, strony, numery pytań i gotowy HTML, więc odpowiedzi Bazy można złożyć z nich bez ponownego czytania źródeł.
