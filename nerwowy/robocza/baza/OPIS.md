# Układ nerwowy – strona robocza, „Ametyst i miód” (szkło)

**Pliki.** `index.html` to samodzielny podgląd, `wzornik.html` pokazuje, jak będzie wyglądała odpowiedź (przykładowy tekst z Brzuszka). Źródła w `src/`: `strona.html` (szkielet), `styl.css`, `skrypt.js`, `dane.js` (184 pytania: część, treść, ile razy padło; lat nie ma nawet w danych), `odpowiedzi.js` (na razie pusty), `wzornik_strona.html`, `kroje/`, `grafika/`.
**Składanie:** `python3 zbuduj.py` (zwykły Python 3) wkleja wszystko do obu plików i pilnuje, żeby nie został żaden odnośnik do sieci. Nowa baza: `python3 src/narzedzia/przygotuj_dane.py <nerwowy.json>`, potem `zbuduj.py`.

## Co student może zrobić w Bazie
| W gotowych działach (Brzuszek, Serduszkarum) | Tutaj |
|---|---|
| kategorie z licznikami, pasek „Umiem x z y” | trzy części z liczbą pytań, rurka postępu osobno dla każdej części |
| kolejność w książce / kolejność częstości | tylko częstość – w danych nie ma kolejności z podręcznika |
| trzy stany: nowe, do powtórzenia, umiem | to samo: koralik pusty, do połowy, pełny; „do powtórki” ustawia się w otwartym pytaniu |
| pytanie otwiera się na osobnym widoku; poprzednie / następne; numer w kategorii; spis pytań obok | to samo; spis obok na tablecie poziomo i na komputerze |
| „Wróć tam, gdzie skończyłeś”, powrót w to samo miejsce listy | to samo (wiersz, z którego się wraca, na chwilę się rozświetla); działa też systemowe „wstecz” |
| nagroda po opanowaniu całości | tafla ametystu „Ośrodkowy: umiesz wszystko” z przejściem do pozostałych części |
| strony w Bochenku, przełącznik łacina/angielski, znacznik „analogiczne” | czeka na odpowiedzi; wygląd stron jest we wzorniku |
| – (tam nie ma) | szukanie w pytaniach, z podświetleniem trafień (było już w poprzedniej wersji) |

## Odpowiedzi
Wpis w `odpowiedzi.js`: numer pytania → HTML. Pytanie bez wpisu pokazuje „Odpowiedź jeszcze nie jest napisana”. Klocki (style w części 9 `styl.css`, wzór w `wzornik_strona.html`):
`<section><h3>Nagłówek <small>s. 99</small></h3> …</section>`, akapit `<p>`, lista `<ol>`/`<ul>` z podlistą, nazwa łacińska `<i lang="la">`, tabela `<div class="tabela"><table>`, rycina `<figure class="rycina">` z `<figcaption>`, rzecz najważniejsza `<p class="wazne">` (najwyżej jedna na sekcję), strony do przeczytania `<aside class="czytaj"><dl>`.

## Z czego składa się strona
- `.tlo` – nieruchome tło ze światłem skupionym w sieć (`swiatlo.webp`); `.scena > .mozg` – mózg i jego barwny cień.
- `.naglowek` – `.powrot`, `h1`, `.zakladki` z pręcikiem `.kreska`.
- `.szklo` – płyta: przejrzyste wypełnienie, cień z jasną smugą i krawędź `::before` z obrazu `krawedz.webp`, dzielonego na 9 pól. Obraz skaluje się razem z `--r`.
- `#w-lista` – `.pasek` (`.czesci`, `.szukaj`, `.postep`), `.nad-lista` („ostatnio otwarte” albo „umiesz wszystko”), `.lista > .grupa`: jedna tafla na każdą częstość, z lewej (na telefonie u góry) komora `.miodek` ze wspólną liczbą, dalej wiersze `.pytanie` = `.umiem` (koralik) + `.otworz` (treść). W długiej tafli liczba jedzie razem z ekranem.
- `#w-pytanie` – `.pasek` (`.wroc`, `.kroki`), `.znaki` („do powtórki”, „umiem”; na telefonie na dole ekranu), `.karta` (pytanie i odpowiedź), `.spis`.
- `#p-pusto` – puste zakładki.
- Progi szerokości: telefon do 699 px, tablet pionowo od 700, tablet poziomo i komputer od 1000.
- **Zapis w przeglądarce:** `nerwowy-umiem` (jak dotąd: lista numerów typu `08-1`), `nerwowy-powtorz` (tak samo), `nerwowy-baza` (wybrana część i ostatnio otwarte pytanie w każdej części). Otwarte pytanie ma adres `#pytanie-08-1`.

**Kolory:** zmienne na początku `styl.css`. Miód znaczy zawsze jedno: ile razy pytanie padło (10× najgęstszy, 1× prawie przezroczysty). Ametyst: to, co się klika i co już umiesz.
**Kroje** (SIL OFL, licencje obok plików): *Ysabeau* – tytuły, zakładki, liczby; jego odmiana pochyła – tylko nazwy łacińskie; *Atkinson Hyperlegible Next* – tekst. Razem ok. 51 KB.

## Zmiany we wspólnej ramie
Nazwy zmiennych, klas `.szklo` i `.tafla` oraz identyfikatory zakładek bez zmian. Zmieniło się:
- **`.szklo`**: bardziej przejrzyste wypełnienie, nowe cienie, a `::before` to teraz obraz krawędzi (`grafika/krawedz.webp`), nie gradient z maską. Kto używa `.szklo`, nie musi nic robić; nie należy nadpisywać jego `::before`. Zawartość panelu trzymać co najmniej 8 px od brzegu, bo tyle ma faza.
- **`.szklo` z rozmyciem tła** (`.pasek`, `.pusto`): rozmycie siedzi w `::after`, który wystaje poza płytę i jest do niej przycięty. Bez tego w Chrome pod paskiem było widać ostre litery. Nowy panel z rozmyciem najprościej dopisać do reguły `.pasek::after, .pusto::after` i do `.pasek, .pusto`.
- **Zmienne:** `--lawenda-cien` jest ciemniejsza (`#C6B8E0`). Nowe: `--miod-tekst`, `--ametyst-szklo` (wypełnienie przycisków), `--rowek` (linia między wierszami), `--ruch` (krzywa ruchu), `--pod-paskiem` (dolna krawędź przyklejonego paska).
- **`main { display: flow-root }`**: odstęp panelu od zakładek jest taki sam w każdej zakładce; margines górny panelu nie zlewa się już z marginesem zakładek.
- **Zakładki:** podkreślenie to jeden element `.kreska`, który `skrypt.js` przesuwa w `przesunKreske()`; stare `button::after` zniknęło. `wybierzZakladke()` trzeba wołać z przyciskiem zakładki, jak dotąd.
- **Mózg:** nowy render i mniejszy rozmiar, żeby móżdżek był w całości nad paskiem; rdzeń znika pod paskiem, nie wchodzi na listę.
- **Tło:** nowe światło (`swiatlo.webp`).
- **Zniknęły klasy** `.ile`, `.znane` i napis „umiem” w wierszu; doszły `.miodek` i `.koralik` (koralik ze stanem w `data-stan`: `nowe`, `powtorka`, `umiem`) – można ich użyć w innych zakładkach.
- **`zbuduj.py`** składa dwa pliki i umie wkleić SVG przez `<!-- wstaw: grafika/plik.svg -->`.

## Grafika
Własna bryła i render, bez cudzych modeli; skrypty w `src/rycina/`. `siatka.py` buduje półkulę i móżdżek (najważniejsze bruzdy zadane krzywymi, reszta zakrętów „wyrasta” z równania; spód płatów jest prawie gładki, żeby dolny brzeg był spokojny), `render.py` liczy w Blenderze (moduł `bpy` 5.3, Cycles, procesor) samo szkło i same włókna, `zloz.py` składa je w `mozg.webp` i `cien.webp`. `kaustyka.py` liczy światło w tle, `krawedz.py` krawędź szklanej płyty (odbicie okna, załamanie, światło skupione po drugiej stronie). Gotowe rendery leżą w `robocze/` (`s_fin.png`, `n_fin.png`). Całość od nowa, w `src/rycina/`:
```
python siatka.py
python render.py nerwy 1.3 64 nerwy.png
DOL=.8 python render.py szklo 1.3 60 szklo.png      # długo: kilkanaście minut na wolnym procesorze
python zloz.py szklo.png nerwy.png ../grafika 1000
python kaustyka.py ../grafika/swiatlo.webp
python krawedz.py ../grafika/krawedz.webp
```
Potrzebne: `pip install bpy numpy scipy scikit-image pillow imageio`.
