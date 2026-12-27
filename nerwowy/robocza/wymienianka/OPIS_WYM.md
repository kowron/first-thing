# Zakładka Wymienianka (wersja końcowa)

Stoi na aktualnej ramie ze `strona/` (Baza końcowa, przeniesiona 27.12). `OPIS.md` obok to kopia opisu Bazy.

## Pliki
- `src/wym.js` – cała zakładka; buduje zawartość `<section id="p-wymienianka">`. Spis części na początku pliku.
- `src/wym.css` – wygląd. Klasy `wym-` i kilka wspólnych klocków ze `styl.css`: `.gora .znacznik .stoi .pasek .czesci .suwak .postep .rurka .koralik .przejdz .dalej .ostatnie .komplet .brak .stad .szklo .tafla`. Kolory tylko ze zmiennych strony; odcienie pochodne to `--wym-*` w części 1.
- `src/wym_dane.js` – 10 przykładowych kart z Serduszkarum.
- `robocze/` – sprawdzanie: `test.js` (przeklikuje całość), `oddaj.js` (zrzuty), `przed/` (poprzednia wersja).

## Co może student
- Wybrać część (strona ją pamięta), ćwiczyć kartę, talię, część, cały dział albo „Nie umiem”; losowa kolejność; tylko karty z bazy; wrócić do przerwanej sesji; wyzerować postęp (dwa stuknięcia).
- Na karcie: „Pokaż listę” albo stuknięcie w numer (jedna pozycja), potem „Umiem” / „Jeszcze nie”. Zasady nauki bez zmian: pierwsza pomyłka – karta wraca po 4 następnych; druga w tej samej sesji – „Nie umiem”; wychodzi stamtąd, gdy w tym zestawie jest dobrze od razu.
- Zobaczyć postęp każdej talii, przegląd wszystkich kart (kratka = karta) i zasady na dole strony.
- Systemowe „wstecz” zamyka sesję albo przegląd, a odświeżenie strony w trakcie sesji wraca do tej samej karty (adresy `#wymienianka-sesja`, `#wymienianka-przeglad`).
- Klawiatura: spacja/Enter, → lub 1, ← lub 2, Esc.

## Elementy i klasy
- **Lista** `.wym-lista`: `.pasek` (części, `.wym-do-planu`, postęp), `.wym-przerwana`, `.wym-przyklad`, `.wym-uklad` = `.wym-akcje` (`.wym-start`, `.wym-glowny`) + `.wym-talie` (`.wym-talia` = `.wym-komora` + nagłówek + `.wym-wiersz`) + `.wym-reszta` (`.wym-ramka`), na dole `.wym-zasady`.
- **Komora** `.wym-komora` (`--u` umiem, `--m` umiem i do powtórki): odpowiednik `.miodek`, napełnia się ametystem. Ciecz sięga najwyżej pod napis; pełna (`.wym-pelna`) dopiero przy komplecie. Na telefonie ma w środku rurkę.
- **Przegląd** `.wym-plan`: `.wym-plansza` > `.wym-rzad` > `.wym-kratka[data-stan]` (obwódka `data-nieumiem` = w „Nie umiem”), z boku `.wym-bilans` i `.wym-wskazana` (na tablecie pionowo i telefonie wysuwa się od dołu).
- **Sesja** `.wym-ses`: `.wym-belka`, `.wym-karta` = `.wym-przod` (`.wym-pytanie`, `.wym-ilosc`, `.wym-pod`, `.wym-dok` z przyciskami) + `.wym-tyl` (`ol.wym-poz`: zakryta `.wym-szybka`, odsłonięta `.wym-odkryta`; na końcu wnęka `.wym-zm` z niestałymi). Odmiany: `.wym-malo` (do 5 pozycji, większe pismo), `.wym-dwie` (razem ponad 7, dwie kolumny), `.wym-otwarta`.
- **Wynik** `.wym-wynik`: `.wym-nagroda` (tylko gdy tą sesją domknęła się talia) i `.wym-bilans-sesji`. Komunikaty: `.wym-dymek`.
- „w bazie”: `.wym-baza`, kropla miodu z tą samą zmienną `--sila` co w Bazie.
- Układ: telefon – jedna kolumna; od 700 px – tablet pionowo; od 1000 px oraz na telefonie poziomo karta stoi obok listy, zajmuje całą wysokość ekranu i ma przyciski w sobie; gdzie indziej przyciski leżą na dole ekranu.
- Na czas sesji `body.wym-sesja` chowa `.naglowek` i `.scena` oraz zmniejsza odstępy `.strona` (reguły w `wym.css`).

## Wstawki w plikach wspólnych
`src/strona.html`:
1. po `<link rel="stylesheet" href="styl.css">` nowy wiersz:
   `<link rel="stylesheet" href="wym.css"><!-- WYM -->`
2. wiersz przycisku `z-wymienianka` ZASTĄPIONY (bez `data-pusto`, inne `aria-controls`):
   `<button role="tab" id="z-wymienianka" aria-controls="p-wymienianka" aria-selected="false" tabindex="-1">Wymienianka</button><!-- WYM -->`
3. przed `<section id="p-pusto" …>` nowy wiersz (musi stać ZA `p-baza`, bo `skrypt.js` bierze pierwszy `.pasek`, `.czesci` itd. na stronie):
   `<section id="p-wymienianka" role="tabpanel" aria-labelledby="z-wymienianka" hidden></section><!-- WYM -->`
4. po `<script src="skrypt.js"></script>` dwa wiersze:
   `<script src="wym_dane.js"></script><!-- WYM -->`
   `<script src="wym.js"></script><!-- WYM -->`

`zbuduj.py`, w funkcji `zloz`, jeden wiersz przed wklejaniem skryptów:
`html = re.sub(r'<link rel="stylesheet" href="wym\.css">', lambda m: f'<style>\n{czytaj("wym.css")}</style>', html)   # WYM`

`skrypt.js`, `styl.css`, `dane.js`, `odpowiedzi.js`, `grafika/`, `kroje/` – **bez zmian**. `wym.js` obserwuje `aria-selected` przycisku `z-wymienianka`; gdy jest zaznaczony, pokazuje swój panel i chowa `#p-baza`. Musi być wczytany po `skrypt.js`.

## Do poprawy we wspólnej ramie (nie ruszone)
`styl.css`, reguła `.pasek::after { inset: -36px }`: rozmyta warstwa wystaje poza ekran, więc przeglądarka uważa stronę za szerszą: na telefonie o 20 px (410 zamiast 390), na tablecie pionowo o 4 px. Na zrzutach tego nie widać, ale na prawdziwym telefonie strona może dać się przesunąć albo pomniejszyć. Dotyczy też Bazy. Wystarczy w tej regule: `inset: -36px calc(-1*var(--bok))` i `clip-path: inset(36px var(--bok) round var(--r))` (także `-webkit-clip-path`). W Wymieniance jest to już poprawione u siebie, w `wym.css`, część 2; po poprawce w ramie tamtą regułę można usunąć.

## Podmiana danych
`window.NERWOWY_WYM` to dokładnie zawartość `wym.json` (`{secs:[{id,name,pc,lead,decks:[{id,name,la,pg,cards:[…]}]}]}`). Trzy `secs` = Ośrodkowy, Obwodowy, Narządy zmysłów. Z katalogu `src/`:

    python3 -c "import sys;print('window.NERWOWY_WYM_PRZYKLAD = false;\nwindow.NERWOWY_WYM = '+open(sys.argv[1],encoding='utf-8').read().strip()+';')" /ścieżka/wym.json > wym_dane.js
    cd .. && python3 zbuduj.py

- `PRZYKLAD = false` usuwa wszystkie napisy o kartach przykładowych.
- Liczby pozycji i zmiennych liczy strona (4. pole pozycji = 1).
- Pole dodatkowe, nieobowiązkowe: `"ile": 5` przy karcie z `bz` – zamiast „w bazie” widać „5× w bazie”, a miód ma tę samą gęstość co w Bazie.
- Zapis: `localStorage`, klucz `nerwowy-wym` (układ jak w Serduszkarum, doszło `cz` – wybrana część); wpisy o nieistniejących kartach są przy starcie usuwane.

## Nadal pominięte względem Ciałka
Angielskie nazwy (przełącznik ŁAC/ANG), rycina obok listy, konfetti i wibracje.
