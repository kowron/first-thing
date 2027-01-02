# Funkcje obecnego atlasu (lista kontrolna dla SILNIKA; źródła R/atlas/src/*.js)
**Okno i pasek** (60_ui.js): „Wróć”; pełny ekran w stronie (dialog, Tab krąży w środku, Escape: opis → sprawdzian → zamknij); pasek okolic: Całość + 6 okolic (wybrany przycisk przewija się w pole widzenia); blokada szczypania strony na iOS; krótkie podpowiedzi u dołu (2,6 s).
**Wyszukiwarka**: po każdym słowie, bez polskich znaków i wielkości liter, polskie i łacińskie nazwy; klawisz `/`; strzałki + Enter (pierwszy wynik domyślny), Escape; także grupy gałęzi (rozwija i pokazuje naczynie-rodzica); wybór otwiera naczynie i do niego leci.
**Układy**: Tętnice / Żyły / Oddechowy / Wszystko (wyciszony układ blady; wybór z innego układu przełącza tryb sam).
**Szczegóły**: „Rozwiń wszystko” (z liczbą naczyń) / „Zwiń” (same pnie), każde naczynie osobno: „Rozwiń/Zwiń gałęzie na mapie”; poziomy szczegółów też z przybliżenia.
**Opisy na rycinie**: Podpisy (z odnośnikami, nie zasłaniają naczyń ani przycisków) / Numerki (dotknięcie pokazuje nazwę; legenda numerków w panelu na PC).
**Sprawdź się**: znaki zapytania zamiast nazw, dotknięcie odsłania; licznik „Odsłonięte a z b”; „Odsłoń wszystkie”, „Od nowa”; „Sprawdź się z gałęzi (dopływów)” z opisu jednego naczynia; w sprawdzianie nazwy zasłonięte także w schemacie; wyklucza się z Numerkami.
**Opis** (panel na PC, arkusz na telefonie z dwoma progami, przeciągany palcem): nazwa, łacina/angielski (`cialko:lang`), droga krwi (tętnice od serca; żyły do serca), „Odchodzi od / Uchodzi do” + grupa + „przedłużenie”, „Drugie źródło” (`zr2`), „Współtworzy” (`do` i odwrotnie), „Dalej jak” (`jak`), opis `i`, „Tworzą je” (`tworza`), „Zespolenie” (`zesp`, węzeł typu `kolo`), Gałęzie/Dopływy z liczbą, podzielone na grupy (`typ: grupa`, z opisem `d`), „dalej:” przy przedłużeniu (`u: dalej`), przyciski: rozwiń/zwiń, Tablica X, Pokaż na rycinie, Sprawdź się z gałęzi; źródło „Bochenek …, s. …” (gdy brak strony własnej: „(rozdział)”). Bez wyboru – legenda.
**Legenda**: numerki, linia przerywana (odcinek zakryty), przecięty koniec, kolory układów.
**Podświetlenie** (47_hl.js): wybrane naczynie z poświatą, gałęzie lekko zabarwione, droga krwi ciemniejszym konturem, reszta wyszarzona; najechanie myszą: cienka poświata i nazwa; pierścień wskazujący tablicę, w której jest wybór; najechanie w schemacie podświetla na rycinie i odwrotnie. Trzy warianty wyglądu (`_t.hl`).
**Tablice**: litery tablic, kółka „tu jest tablica”, tytuły, dotknięcie = przelot.
**Kamera** (50_camera.js): mysz, kółko, szczypanie, dwuklik, bezwładność; +, −, dopasuj; klawisze + − 0, strzałki.
**Schemat rozgałęzień** (55_schem.js): zwijana karta z rysunkiem drzewka (stan osobno dla telefonu/tabletu/komputera, klucz `naczyniarum:mapa-tetnic:schem`); ognisko = wybrane naczynie albo to, na które patrzy kamera; przodkowie skracani „… (N) …”, rodzeństwo, gałęzie po właściwej stronie pnia i w kolejności z ryciny, przedłużenie w dół, łuki zespoleń, strzałki kierunku krwi, **poziomy orientacyjne** (landmarks.js: np. „brzeg dolny m. piersiowego większego”), „pokaż więcej”, wstecz; kliknięcie wiersza wybiera naczynie; żyły strzałką do serca.
**Pamięć stanu**: `naczyniarum:mapa-tetnic:v2` (kamera, wybór, tryb szczegółów, układ, podpisy, sprawdzian z odsłoniętymi) – stare zapisy mają działać; `…:diag` – licznik diagnostyczny.
**Wejścia**: karta-podgląd w notatce (rysuje się dopiero przy zbliżeniu do ekranu, po czcionkach); otwarcie z notatek i innych zakładek na konkretnym naczyniu; rejestracja aplikacji (90_api.js).
**Interfejs testowy `_t`** (90_api.js): pos, poss, geo, state, vis, act, sys, sysOf, nzyl, path, hit, panel, lab, look, sel, reg, plate, fly, cam, ident, nart, shown, cover, inPlate, plates, boxOf, dump, hits, labov, diag, budget, hl, find, pick, vel, gesture, schem, schemLayout, schemSvg, schemSet, schemAct, schemBack, schemAuto, schemScore, lmk, labels. Zależne od starego płótna (hl, budget, labov, vel) wystarczy zastąpić odpowiednikiem.
**Oddechowy** (70_odd.js): obszary, linie, znaczniki; stuknięcie schodzi w głąb stosu obszarów – etap 2.
Dostępność: etykiety przycisków, `aria-pressed`, widoczny fokus, ograniczenie ruchu (`prefers-reduced-motion`). Przeczytane tylko nagłówki i komentarze – szczegóły zachowania sprawdź w kodzie.

## Stan w nowym atlasie (SILNIK, 22.12 – sprawdzone z R/atlas/src i testami A/silnik/testy.js)
| funkcja starego atlasu | nowy atlas |
|---|---|
| Wróć, okno na całą stronę, Tab w środku, Escape (okno → wybór → sprawdzian → zamknij), Wstecz przeglądarki | jest; Escape zamyka najpierw otwarte okno wyboru/menu |
| pasek okolic | jest; okolica z kilkoma tablicami otwiera okno z miniaturami; na telefonie przycisk z nazwą tablicy |
| wyszukiwarka (`/`, strzałki, Enter, Escape, grupy) | jest; dodatkowo nazwy angielskie i nazwy tablic |
| Tętnice / Żyły / Oddechowy / Wszystko | jest (SILNIK2): PC przełącznik w pasku, telefon przycisk z kropką układu; ta sama tablica i kadr; naczynie o tej samej nazwie przejmuje wybór; wybór z innego układu przełącza tryb; w trybie Żyły tętnice blade |
| Oddechowy: obszary, linie, znaczniki, zejście w głąb stosu | jest: punkt > linia > stos obszarów, pierwsze dotknięcie ≥ 70 px, następne głębiej, podpowiedź w opisie; złota obwódka, reszta przygaszona |
| żyły: „Uchodzi do”, „Dopływy”, droga do serca, schemat ze strzałkami do pnia | jest; okruszki czytane od wybranej żyły do serca |
| oddechowy: „Czynność”, „Naczynia”, numer segmentu | jest |
| Rozwiń wszystko / Zwiń / rozwiń gałęzie jednego naczynia | jest (Zwiń = same pnie; Rozwiń = wszystkie drobiazgi i podpisy bez przybliżania) |
| Podpisy / Numerki + legenda numerków | jest (legenda w zakładce „Tablica”, także na telefonie) |
| Sprawdź się, z gałęzi, Odsłoń wszystkie, Od nowa, licznik, nazwy zasłonięte w schemacie | jest; licznik dotyczy całej tablicy, odsłonięte nazwy zbierają się na liście |
| opis (wszystkie pola: skąd, grupa, przedłużenie, drugie źródło, współtworzy, dalej jak, tworzą je, zespolenie, gałęzie w grupach, źródło) | jest; dodatkowo ster ↑ ← → ↓ z nazwami i „3. z 7” |
| droga krwi | okruszki nad ryciną + poświata od serca; dodatkowo „poprzednio oglądane” |
| Tablica X, Pokaż na rycinie | jest |
| legenda | jest (zakładka „Tablica”, przycisk Legenda) |
| podświetlenie wyboru, gałęzi, drogi; najechanie; synchronizacja ze schematem | jest; trzy warianty wyglądu (`hl`) pominięte – został jeden, ten z wzorca |
| kamera: mysz, kółko, szczypanie, dwuklik, bezwładność, + − 0 | jest; strzałki chodzą po drzewie (plan), Shift+strzałki przesuwają |
| schemat rozgałęzień: przodkowie „⋯ N”, rodzeństwo, „pokaż więcej”, strona i kolejność z ryciny, przedłużenie, zespolenia, poziomy orientacyjne, ognisko = to, na co patrzy kamera, zwijanie zapamiętane | jest; zawsze obok ryciny (od 1560 px osobna kolumna), łuki zespoleń zastąpione wierszem „⇄ zespolenie: …” |
| pamięć stanu, stare zapisy | jest |
| karta w notatce, otwarcie na naczyniu | jest; dodatkowo przycisk „W atlasie” przy tytułach notatek |
| `_t` | jest (te same nazwy); `hl`, `budget`, `diag`, `vel`, `perf` bez treści – dotyczyły starego płótna |
