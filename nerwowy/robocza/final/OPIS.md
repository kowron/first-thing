# Układ nerwowy – cała strona działu z końcowym wystrojem

Baza, Wymienianka i Łacina w jednej stronie, z jednym wystrojem; do tego Atlas. Notatki są puste.

**Atlas** otwiera się na całym oknie po dotknięciu zakładki (albo przycisku „Otwórz atlas” w jej panelu) i dopiero wtedy pobiera swoje pliki z katalogu `atlas/`, który leży obok `index.html`. Strzałka na całej postaci, Escape i systemowe „wstecz” zamykają go z powrotem do zakładki, w głębi atlasu cofają o jeden krok. Zamknięty atlas nic nie rysuje. Obsługa: `src/atlas.js`; inne części strony mogą otworzyć go od razu na miejscu: `AtlasDzialu.otworz({ okolica: 'o-splot-ramienny' })` albo `{ struktura: 'nerw-promieniowy' }`. Pod przyciskiem zostają odnośniki do wzorca wyglądu (`atlas-wzor/index.html`, noc: `?m=noc`; pliki z `../../atlas/wizja/`); `#atlas` w adresie otwiera tę zakładkę (tak wraca się ze wzorca).

Komplet do wysłania (strona + `atlas/`) składa `python3 ../../atlas/narzedzia/zbuduj.py wydanie`; sama strona to `python3 zbuduj.py` tutaj.

## 1. Pliki i składanie

| Plik | Co to jest |
|---|---|
| `index.html` | gotowa strona, jeden samodzielny plik |
| `wzornik.html` | tak będzie wyglądała odpowiedź (przykładowy tekst z Brzuszka) |
| `zrzuty/`, `zrzuty/przed_po/` | zrzuty widoków; postęp na nich jest wymyślony |
| `src/strona.html`, `src/wzornik_strona.html` | szkielety obu stron |
| `src/styl.css` | wspólna rama i Baza; na początku spis części i wszystkie zmienne |
| `src/znaki.css`, `src/znaki.js` | medaliony tematów i to, który do czego należy |
| `src/wym.css`, `src/lacina.css` | wygląd Wymienianki (`.wym-…`) i Łaciny (`.lac-…`) |
| `src/skrypt.js`, `src/wym.js`, `src/lacina.js`, `src/atlas.js` | działanie: rama z Bazą, Wymienianka, Łacina, wejście do atlasu |
| `src/dane.js`, `src/odpowiedzi.js`, `src/wym_dane.js`, `src/lacina_dane.js` | dane |
| `src/grafika/`, `src/kroje/` | obrazy i kroje |
| `src/rycina/` | skrypty, z których powstały obrazy |
| `src/narzedzia/` | skrypty do podmiany danych i krojów |

**Składanie:** `python3 zbuduj.py` (zwykły Python 3, bez dodatków). Wkleja style, skrypty, kroje i obrazy do obu plików, dopisuje reguły dużych medalionów (`.zd-<id>`) i pilnuje, żeby nie został żaden odnośnik do sieci.

**Zasada techniczna:** obraz i `var()` nie mogą stać w tej samej deklaracji CSS. Wartość z `var()` przeglądarka rozbiera od nowa przy każdym elemencie, razem z całym obrazem wklejonym w środku. Dlatego `background-image` i `border-image-source` stoją osobno (wyjątki: `.tlo` i `.wym-glowny`, po jednym elemencie na stronie, oraz malutki `odcinek.svg`).

## 2. Zasada wyglądu

Trzy materiały:
- **szkło** (`.szklo`) – przejrzyste i błyszczące: mózg, pasek, przycisk „Ciałko”, koraliki, miód, przyciski z ametystu;
- **mleko** (`.tafla`, `.mleko`) – wszystko, co się czyta: nieprzejrzysta tafla z wąskim porcelanowym rantem, nic pod nią nie prześwituje;
- **kamea** (`.zn`, `.zd`, ozdoby) – biały relief na lawendzie: rysunki anatomiczne.

Motyw wspólny to **włókno nerwowe z osłonką**: sznur łączy koraliki, a odcinki osłonki są jednostkami postępu.
**Miód** znaczy tylko jedno: ile razy padło (w Wymieniance: że pytanie jest w bazie). **Ametyst**: to, co się klika, i to, co już umiesz. Lat nie ma nigdzie, także w danych. W znakach nie ma twarzy, postaci ani patrzących oczu; symetryczne pary okrągłych kształtów łatwo tak wyglądają w małym rozmiarze, więc nowe znaki trzeba sprawdzać przy 40–50 px.

## 3. Kroje i kolory

**Ysabeau** – tytuły, zakładki, liczby; jej odmiana pochyła – tylko nazwy łacińskie. **Atkinson Hyperlegible Next** – tekst. Oba na licencji SIL OFL (pliki licencji obok), razem ok. 51 KB.

| Zmienna | Wartość | Do czego |
|---|---|---|
| `--mgla`, `--lawenda`, `--lawenda-cien` | `#F6F3FA`, `#E5DEF0`, `#C6B8E0` | tło |
| `--ametyst`, `--ametyst-ciemny` | `#6A4BA3`, `#4B3182` | przyciski, zaznaczenia, „umiem” |
| `--sliwka`, `--wrzos` | `#2A1A47`, `#57467A` | tekst, tekst drugorzędny |
| `--miod`, `--miod-jasny`, `--miod-tekst` | `#EBB03E`, `#FCEBC2`, `#33200C` | „ile razy padło” |
| `--mleko`, `--mleko-wglab` | biel do `#F5F1FB`, `#EFE9F8` | tafle do czytania, wgłębienia |
| `--ametyst-szklo`, `--jasny-guzik` (+ `-cien`) | – | wypełnienia przycisków |
| `--rowek`, `--nitka` | – | linia między wierszami, włókno |
| `--lac-blad` | w `lacina.css` | pomyłka (tylko Łacina) |

Odcienie pochodne: `--wym-*` w `wym.css`, `--lac-*` w `lacina.css`.

## 4. Spis detali

| Detal | Gdzie | Skąd |
|---|---|---|
| **72 medaliony tematów**: 59 rysunków anatomicznych, 12 numerów nerwów czaszkowych na nerwie i szufladka | trzy części; każde ze 184 pytań; talie i karty; 14 światów i 69 saszetek; listy nazw, wyniki, puste zakładki | `rycina/znaki.py` → `grafika/znaki/`, `znaki_male.webp`; przydział w `znaki.js` |
| porcelanowy rant | każda tafla | `rycina/rant.py` → `rant.webp` |
| nerw pod zakładkami: kolbka pod każdą, osłonka na wybranej; chowa się za mózgiem | nagłówek | `.nerw-zakladek`, `.kreska` |
| świecąca okolica kory, inna w każdej zakładce: Baza – kora przedczołowa, Wymienianka (mówisz na głos) – ośrodek Broki, Atlas – kora wzrokowa, Łacina – ośrodek Wernickego, Notatki (czytasz) – zakręt kątowy | mózg | `.mysl` |
| błysk biegnący przez włókna mózgu po „umiem” | mózg, gdy go widać | `zloz.py` → `impuls.webp`, `impuls()` w `skrypt.js` |
| włókno między koralikami; dwie umiane rzeczy obok siebie łączy ametystowa osłonka, która narasta po „umiem” | lista pytań, talie, listy nazw | `.umiem::before/::after`, `.zrasta` |
| postęp z odcinków osłonki | wszystkie wskaźniki; w sesji Wymienianki od 8 do 26 kart jeden odcinek = jedna karta | `.rurka`, `odcinek.svg` |
| plaster miodu: komórek jest tyle, ile razy padło; na dnie długiej komory widać plaster | komory w Bazie, otwarte pytanie | `plaster()` w `skrypt.js`, `plaster.svg` |
| kropla miodu z liczbą | spis pytań, „Na ten sam temat” | `.kropla` |
| synapsa: impuls doszedł do kolbki, dalej jest szczelina | „Odpowiedź jeszcze nie jest napisana”, brak wyników, pusta szufladka | `rycina/ozdoby.py` → `szczelina.webp` |
| druza ametystu i światło przechodzące przez płytę | „umiesz wszystko” we wszystkich zakładkach | `rycina/druza.py` → `druza.webp`; `.polysk` |
| przekrój nerwu (pierścienie osłonek) | „Ćwicz tę część”, rzecz najważniejsza w odpowiedzi | `ozdoby.py` → `oslonki.webp` |
| relief neuronów w tle; pod tytułem i zakładkami gaśnie | cała strona | `ozdoby.py` → `tlo.webp`, zmienna `--spokoj` |
| ogon koński i przycisk „Na górę” | koniec strony | `ozdoby.py` → `ogon.webp`, `.koniec` |
| trzy medaliony; kartka notatek z rysunkiem kory | panel zakładki Atlas; pusta zakładka Notatki | `.pusto-obraz`, `ozdoby.py` → `kartka.webp` |
| szufladka katalogowa | „Nie umiem” i „Szufladka” | znak `szuflada` |
| koraliki = pozycje do wymienienia (po dziesięć w rzędzie), numery w koralikach na sznurze, włókno w zakrytych szybkach, podziałka komory (kreska = karta) | Wymienianka | `.sznur`, `.wym-nr`, `.wym-szybka::after`, `.wym-komora::before` |
| medalion saszetki na włóknie z osłonką, podziałka fiolki, koralik postępu na brzegu medalionu, rysunki trybów | Łacina | `.lac-ozdoba` (`wlokno.svg`), `.lac-fiolka::before`, `.lac-zznak`, `IK` w `lacina.js` |
| kolbka na początku sekcji, numery-koraliki na sznurze, książka przy „Przeczytaj” | odpowiedzi (`wzornik.html`) | `styl.css`, część 10 |

## 5. Elementy i klasy

**Wspólne** (`styl.css`): `.tlo`; `.scena > .mozg`; `.naglowek`, `.zakladki`, `.kreska`; `.szklo`, `.tafla`, `.mleko`; `.pasek` (`.czesci`, `.suwak`, `.szukaj`, `.postep`); `.koralik[data-stan]` (`nowe`, `powtorka`, `umiem`); `.rurka` (liczbę odcinków ustawia `--odcinkow`); `.sznur`; `.przejdz` (`.jasny`, `.cichy`); `.komplet` z `.polysk` i `.druza`; `.brak`, `.szczelina`; `.pusto`; `.koniec`.
Promień rogu ustawia `--r`; rant skaluje się razem z nim. Nie nadpisywać `::before` klas `.szklo` i `.tafla`. Zawartość trzymać co najmniej 8 px od brzegu szkła i 6 px od brzegu tafli.

**Znaki:** małe `NERWOWY_ZNAKI.maly(id)` → `.zn` (szerokość `--w`), duże `.duzy(id)` → `.zd`. Przydział: `.czesc(i)`, `.pytanie(numer)`, `.swiat(id)`, `.saszetka(id)`, `.talia(talia, część)`, `.karta(karta, talia, część)`; `.podobne(numer)` – pytania na ten sam temat.

**Baza:** `#w-lista` – `.nad-lista` („ostatnio otwarte” albo „umiesz wszystko”), `.lista > .grupa`: jedna tafla na każdą częstość = `.miodek` + wiersze `.pytanie` (`.umiem` + `.otworz`). `#w-pytanie` – `.wroc`, `.kroki`, `.znaki`, `.karta` (`.tytul`, `.odpowiedz` albo `.bez-odpowiedzi`, `.podobne`; `.nastepne` tylko na tablecie pionowo, gdzie nie ma spisu z boku), `.spis`.

**Wymienianka:** lista `.wym-lista` (`.wym-akcje` ze `.wym-start`, `.wym-talie > .wym-talia` = `.wym-komora` + `.wym-wiersz`, `.wym-reszta`, `.wym-zasady`); przegląd `.wym-plan` (`.wym-plansza > .wym-rzad > .wym-kratka`, `.wym-bilans`, `.wym-wskazana`); sesja `.wym-ses` (`.wym-belka`, `.wym-karta` = `.wym-przod` + `.wym-tyl`); wynik `.wym-wynik`. Odmiany karty: `.wym-malo` (do 5 pozycji), `.wym-dwie` (razem ponad 7), `.wym-ciasno` i `.wym-trzy` (długa lista, patrz `zmiesc()`), `.wym-bez-medalu` (nad liczbą nie ma miejsca na medalion).

**Łacina:** wybór `.lac-swiaty`, `.lac-swiat` (`.lac-fiolka`, `.lac-saszetki`), dolna belka `.lac-dok`; ćwiczenie w `.lac-okno` + `.lac-w-karta` / `-pisanie` / `-abcd` / `-wynik` / `-spis` (`.lac-gora`, `.lac-srodek`, `.lac-dol`); `.lac-plyta`, `.lac-karta`, `.lac-odp`, `.lac-plansza`, `.lac-komunikat`, `.lac-suma`, `.lac-blok`, `.lac-nazwa`. Przy klawiaturze ekranowej (poniżej 540 px wysokości) `.lac-niski` chowa ozdoby.

**Odpowiedź** (klocki pokazuje `wzornik.html`): `<section><h3>Nagłówek <small>s. 99</small></h3>…</section>`, `<p>`, `<ol>` / `<ul>` z podlistą, `<i lang="la">`, `<div class="tabela"><table>`, `<figure class="rycina">` z `<figcaption>`, `<p class="wazne">` (najwyżej jedna na sekcję), `<aside class="czytaj"><dl>`.

**Progi:** telefon do 699 px, tablet pionowo od 700, tablet poziomo i komputer od 1000; osobne poprawki dla 1000–1199 px (starsze tablety 1024 px).

**Zapis w przeglądarce** (klucze i format bez zmian): `nerwowy-umiem`, `nerwowy-powtorz`, `nerwowy-baza`, `nerwowy-wym`, `nerwowy-lacina`.

## 6. Znaki: lista identyfikatorów

Ośrodkowy: `rdzen rdzen_nerwy drogi pien dol pokrywa mozdzek mozdzek_bok jadro_zebate miedzymozgowie wzgorze przysadka komory spoidlo limbiczny polkula plat_czolowy platy_tylne przysrodkowa hipokamp kora prazkowie wlokna skrzyzowanie tetnice zatoki opony neuron receptor`
Obwodowy: `nerw splot kulszowy miedzyzebrowe pien_wsp splot_trzewny zwoj siec nIII nIV nV nV1 nV2 nV3 nVI nVII nIX nX nXI nXII`
Zmysły: `oko siatkowka przedni rzeskowe miesnie_oka powieka lzowy malzowina ucho ucho_przewod ucho_jama blona kosteczki trabka blednik blednik_przedsionek slimak skora gruczol wlos kubek wech`; ponadto `szuflada`.
Co jest na każdym z nich, mówi opis przy jego definicji w `rycina/znaki.py`.

## 7. Podmiana danych

- **Pytania:** `python3 src/narzedzia/przygotuj_dane.py <nerwowy.json>`. Nowym pytaniom trzeba dopisać znak w `znaki.js` (`PYTANIA`) i ewentualnie temat (`GRUPY`); bez tego dostają znak swojej części i nie mają listy „Na ten sam temat”.
- **Odpowiedzi:** wpis w `src/odpowiedzi.js`: numer pytania → HTML.
- **Wymienianka:** `python3 src/narzedzia/przygotuj_wymienianke.py <wym.json>` (format jak w Serduszkarum, trzy części; sprawdza powtórzone id i puste karty; znikają napisy o kartach przykładowych). Znak talii albo karty wskazuje pole `"znak"`, a bez niego strona dobiera go po słowach z nazwy. Teraz talie są z serca, więc ich znaki są przypadkowe. Pole `"ile": 5` przy karcie pokazuje „5× w bazie”.
- **Łacina:** `python3 src/narzedzia/przygotuj_lacine.py <lacina.json>`. Nowym saszetkom można dopisać znak w `znaki.js` (`SASZETKI`); bez tego dostają znak swojego świata.

Po każdej podmianie: `python3 zbuduj.py`.

## 8. Grafika od nowa

W katalogu `src/rycina/`; potrzebne `numpy scipy numba pillow imageio scikit-image`, a do dwóch renderów także `bpy` (Blender 5.3 jako moduł). Obcych modeli ani obrazów nie ma.

```
python3 znaki.py arkusz podglad.png [id …]        # podgląd znaków, także w małym rozmiarze
python3 znaki.py zapisz ../grafika                # wszystkie medaliony, ok. 45 s
python3 ozdoby.py ../grafika [szczelina oslonki tlo ogon kartka]
python3 rant.py ../grafika/rant.webp
python3 krawedz.py ../grafika/krawedz.webp        # szklany brzeg paska
python3 zloz.py wsad/szklo.png wsad/nerwy.png ../grafika 1000      # mozg.webp, cien.webp, impuls.webp

# rendery w Blenderze (długo: od kilku do kilkunastu minut na procesorze)
python3 siatka.py && python3 render.py nerwy 1.3 64 wsad/nerwy.png && DOL=.8 python3 render.py szklo 1.3 60 wsad/szklo.png
python3 druza.py druza.png 96 1 && python3 druza.py zapisz druza.png ../grafika/druza.webp
```

Nowy znak: funkcja z dekoratorem `@znak('opis')` w `znaki.py`, rysunek 400 × 320 z klocków z `kamea.py` (płytka, poduszka, rurka, nerw, kulka, rowek, dołek), potem `zapisz` i `zbuduj.py`.

## 9. Co zmieniło się względem wersji składowych

- **Mniej szkła:** tafle z tekstem zakrywały tło w 50–72% i miały grubą krawędź z tęczą; teraz zakrywają je całkiem i mają cienki rant. Przejrzysty i rozmyty został pasek.
- **Rama:** poprawiona szerokość paska (strona była na telefonie o 20 px, a na tablecie pionowo o 4 px za szeroka); przełącznik części i postęp mają w każdej zakładce te same miejsca i szerokości (na telefonie z dokładnością do 2 px).
- **Mózg:** jaśniejsza bruzda boczna (ta sama bryła, inne złożenie).
- **Baza:** pod pytaniem bez odpowiedzi są pytania na ten sam temat; na telefonie zniknęła strzałka w wierszu (cały wiersz otwiera pytanie), dzięki czemu pytań na 4 lub więcej wierszy jest 8 zamiast 14 (ekran 390 px).
- **Wymienianka:** gdy lista się nie mieści, maleją najpierw odstępy, potem pismo (najwyżej do 88%), a na końcu są trzy kolumny (pismo do 84%); na 1280 × 800 mieści się 18 pozycji z łaciną i uwagami, jeśli nie ma zmiennych (było 12); krótka lista wypełnia całą wysokość; po odsłonięciu listy przód karty stoi w miejscu; w przeglądzie doszły znaki, liczby i postęp każdej części.
- **Łacina:** tytuł świata stoi nad przyciskami, nie obok; postęp saszetki jest po prawej w dwóch piętrach, więc nazwa ma więcej miejsca; fiolka pokazuje co najmniej cienką warstwę, gdy umiesz choć jedną nazwę; na telefonie numer zestawu zostaje przy serii. Sprawdzanie odpowiedzi, zasady nauki i zapis bez zmian.
- **Usunięte:** `swiatlo.webp` i `kaustyka.py` (stare tło), `wstawki_lacina.py` (wszystko jest już w jednym miejscu).

## 10. Sprawdzone

Skrypty są w `testy/` (Playwright, Chrome bez okna; ścieżki w nich wskazują katalog roboczy, w którym powstały, więc przed uruchomieniem trzeba je poprawić).

- `zgodnosc.js`: sprawdzanie odpowiedzi w Łacinie zgodne z Ciałkiem, 37 332 próby, 0 różnic.
- `baza.js`, `baza2.js`, `wym.js`, `lac.js`: działanie trzech zakładek, „wstecz”, wznawianie, zapis; każda z 2337 nazw mieści się na fiszce na pięciu ekranach.
- `wszedzie.js`: 15 widoków na 13 rozmiarach ekranu – nic nie wystaje w bok, tekst nie jest ucięty, cele dotyku mają co najmniej 44 px, konsola bez błędów.
- `skoki.js`: między zakładkami pasek, przełącznik i postęp nie przesuwają się; `odslon.js`: karta nie skacze przy odsłonięciu, a wszystkie 10 kart mieści się na 1280 × 800 i 800 × 1280 bez przewijania.
- `plyn.js`, `slad.js`: płynność.

**Płynność** (Chrome bez karty graficznej, jeden rdzeń, ekran × 2, mediana z 9 powtórzeń; średni czas klatki w ms, w nawiasie 95. percentyl):

| | przed | po |
|---|---|---|
| przewijanie listy pytań, tablet poziomo | 24,2 (40,0) | 20,8 (37,3) |
| przewijanie listy pytań, tablet pionowo | 22,9 (40,3) | 19,8 (35,3) |
| odsłonięcie karty w Wymieniance | 17,3 (20,2) | 16,9 (17,3) |
| następna karta | 16,9 (17,1) | 16,5 (18,8) |
| odwrócenie fiszki w Łacinie | 16,1 (24,6) | 16,3 (24,2) |
| ocena fiszki | 20,0 (38,4) | 19,9 (40,6) |

Praca przeglądarki przy przewijaniu 120 klatek (`slad.js`): rysowanie 2094 → 1806 ms, rastrowanie 56 → 19 ms; przeliczanie stylów przy odsłonięciu karty 18 → 18 ms. Prawdziwy tablet ma kartę graficzną, więc liczby służą tylko do porównania obu wersji.

## 11. Słabe strony i rzeczy otwarte

- Nie sprawdzone na prawdziwym tablecie ani w Safari.
- Znaki talii w Wymieniance są przypadkowe, dopóki talie są z serca.
- Na starszym tablecie 1024 × 768 trzeba przewijać karty z więcej niż ok. 13 pozycjami (z przykładowych: jedną, 12 + 2).
- Przydział znaków do pytań i grupy „Na ten sam temat” są ułożone po tytułach pytań; warto, żeby przejrzał je ktoś, kto zna bazę.
- Rysunki na medalionach są uproszczone: to znaki rozpoznawcze, nie ryciny do nauki.
- `index.html` ma 2,9 MB; najwięcej ważą medaliony (ok. 1,2 MB) i tło (240 KB).
