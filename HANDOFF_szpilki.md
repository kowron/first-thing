# Handoff: Szpilki + Czaszkarum → następny projekt: układ krwionośny

Notatka robocza dla kolejnej sesji. Nic tu nie jest jeszcze zbudowane dla układu krwionośnego —
materiałów (drugi tom Bochenka itd.) na razie nie ma; użytkownik je dostarczy.

**Status planu:** szczegóły układu krwionośnego (pkt 1 i 5) są wstępne — dokładny plan powstanie
dopiero po otrzymaniu nowego tomu Bochenka. Pewne są dwie rzeczy:
- **Czaszkarum (Bazum, Łacina, Wymienianka) działa bardzo dobrze** — to jest wzorzec do powielenia.
- **Szpilki wyszły źle** (pkt 4) — w kolejnej wersji zrobić je zgodnie z tamtymi uwagami.

---

## 1. Co ma powstać (układ krwionośny)

Nowa strona w stylu „Czaszkarum”, z tymi samymi trybami:

| Zakładka | Co robi |
|---|---|
| **Baza** | pytania z bazy egzaminacyjnej z odpowiedziami wg podręcznika (jak „Bazum”) |
| **Łacina / Angielski** | fiszki, wpisywanie, ABCD, „Naucz się”; nazwa zakładki zależy od trybu językowego |
| **Wymienianka** | ZROBIONA INACZEJ niż w Czaszkarum (patrz pkt 5) |
| **Szpilki** | zdjęcia preparatów ze szpilkami, tryb „Ucz się” (patrz pkt 3 i 4) |

**Kolorystyka:** „kolory Claude'a” — ciepły beż / ekri (jak domyślne strony Claude'a) połączony
z czerwienią. Czerwień spokojna, ceglasta/karminowa, NIE krzykliwa, nie jaskrawa.
Czyli: tło ekri, karty kremowe, akcent ciepła czerwień, ciemny brązowo-grafitowy tekst.
Zachować semantykę: zielony = dobrze, żółty = dobrze po błędzie, czerwony = tylko źle
(uważać, żeby czerwień akcentu nie myliła się z czerwienią „źle” — dać im wyraźnie różne odcienie
albo oznaczać błąd też ikoną).

**Język:** tryb łaciński (nazwy dokładnie wg Bochenka, t. II) i tryb angielski (nazwy wyłącznie
z FIPAT / z danych, które poda użytkownik). NIGDY nie tłumaczyć samemu. Brak nazwy w źródle →
pokazać oryginał i oznaczyć „brak w danych”, nie wymyślać.

---

## 2. Jak zbudowana jest Czaszkarum (wzorzec)

Artefakt w claude.ai należący do użytkownika, tytuł „Czaszka” (dawniej „Łacina czaszki wg Bochenka”),
przypięty. Znaleźć przez `Artifact list` i przeczytać `Artifact read` przed jakąkolwiek zmianą
(użytkownik edytuje go też z innych sesji — przy publikacji bywa konflikt wersji; scalić, nie nadpisywać).

**Pliki artefaktu:** `index.html` (~527 KB, cała aplikacja w jednym pliku, dane jako JSON w `<script>`),
`fonts.css` (czcionki base64: Fraunces Var — szeryf, łacina kursywą; Plus Jakarta Var — bezszeryf),
`szpilki.html`, `data.json`, `img/*` (Szpilki).

**Capabilities:** `db` + `user`. Postęp synchronizowany:
`window.claude.use('db')`, `use('user')` → dokument `data/users/{userId}/czaszkarum` (lub `-fipat`),
pole `json` = zserializowany stan; `onSnapshot` + debounce push (`initSync`, `merge`, `schedulePush`).
Lokalnie fallback na localStorage: `czaszkarum:v2` / `czaszkarum:fipat:v2`, UI `czaszkarum:ui`,
baza `czaszkarum:bazum:v1`, wymienianka `czaszkarum:wym:v1`, język `czaszkarum:lang` (`la`/`en`),
tryb `czaszkarum:mode` (`boch`/`fipat`). **Zapisy użytkownika są w tym artefakcie — nowe rzeczy
dokładamy DO niego (lub do nowego artefaktu krwionośnego), nigdy nie przenosimy go gdzie indziej.**

**Routing:** hash `#bazum[/id]`, `#lacina`, `#wym`, `#szpilki`; funkcje `go()`, `rerender()`,
`buildTop()` (pasek zakładek `.tabs` z wskaźnikiem `.ind`, `moveInd()`), `page()` renderuje do `#app`.

**Dane:**
- `DATASETS = {boch:[…], fipat:[…]}` — „światy” (`kosci`, `stawy`, `miesnie`), każdy ma `sections[]`
  z `items[]`: `{pl, la}` (boch) albo `{pl, la:<angielski>, id:<nr FIPAT>, k}` (fipat).
- `BZD = {cats:[{id,name,n}], q:[{id, cat, pri, grp, t, v:[warianty pytań z bazy], read:[[strony, opis]], a:[{h, s, ol, li:[…html…]}]}]}` — Bazum: pytania + odpowiedzi z numerami stron.
  `BZE` — angielskie odpowiedniki dla bazy.
- `WYD = {secs:[{id,name,pc,lead,decks:[{id,name,la,pg,base,cards:[{id,t,w,pg,items:[[pl,la,uwaga]],g,note,n}]}]}], total}` — Wymienianka;
  `WYE` — angielskie wersje kart.

**Tryby nauki w „Łacinie”:** fiszki (przeciąganie/odwracanie), wpisywanie (z diffem liter,
„przepisz poprawnie”), ABCD, „Naucz się” (rundy, checkpointy, kolejka błędów), combo, konfetti.
Wybór działów (sekcje z kółkami postępu), kierunek pl→la / la→pl.

**Styl:** tokeny na `:root` (`--paper`, `--ink*`, `--line*`, `--latin`, `--good/--bad/--gold`,
`--tis*` = kolor „świata”, zmieniany przez `body[data-t=…]` z animacją `@property`), szklane karty
(`backdrop-filter`), pływająca mgiełka w tle, pigułkowe przyciski, dok z przyciskami na dole,
tylko jasny motyw. Dla krwionośnego: ta sama struktura, inne wartości tokenów (pkt 1).

---

## 3. Szpilki — jak są zrobione teraz

- Zakładka „Szpilki” w Czaszkarum = `<iframe src="szpilki.html">` tworzony przy pierwszym otwarciu
  (diff w index.html ~20 linii: przycisk zakładki, `szpilki()`, `szSync()`, routing `#szpilki`).
  Iframe jest same-origin, więc czyta `czaszkarum:lang` i reaguje na event `storage`.
- `data.json`: tablica `{id, group, title, src, thumb, masks[], pins:[{n, x, y, pl, lat, en?, en_src?, mask?, conf?}]}`,
  współrzędne 0..1.
  - Typ A: zdjęcia podpisane przez nas (numerowane znaczniki), nazwy wg Bochenka ze stroną.
  - Typ B: strony odręcznych notatek („bajers”) — napis z kartki zakryty prostokątem `mask`
    (obraz NIE jest edytowany), szpilka na końcu kreski.
- Tryb „Ucz się” jak w Quizlecie: najpierw zdjęcie z podpisami → potem szpilka zaznacza się sama,
  wpisujesz → dobrze/źle → błędna wraca po ~3 innych → na końcu powtórka tych, które nie wyszły
  za 1. razem → podsumowanie.
- Pasek postępu, 4 stany: **zielony** = dobrze za 1. razem, **żółty** = dobrze dopiero po błędzie,
  **czerwony** = tylko źle (jeszcze nie trafione), **bez koloru** (tło) = jeszcze nie pytane.
- Dopasowanie odpowiedzi: bez wielkości liter i ogonków, skróty m./a./n./v./lig./proc.,
  odmiana („mięśnia”, „tętnicy”), alternatywy rozdzielone „/”, „,”, nawiasem; literówki
  (Levenshtein ≤1/≤2/≤3 zależnie od długości) = zaliczone z komunikatem „literówka – poprawnie: …”;
  inna cyfra/liczebnik rzymski = źle.
- Angielski: `add_en.py` przypisuje `en` tylko przy DOKŁADNYM dopasowaniu do danych FIPAT z Czaszkarum
  (pokrycie 41%); reszta: „brak w danych FIPAT”.
- **Błąd do uniknięcia:** po aktualizacji danych stary stan w localStorage schował przycisk „Zaczynam”
  (pomógł reset). W nowej wersji: wersjonować klucz stanu i walidować go względem aktualnych danych
  (inna liczba szpilek / brak id → odrzucić stan dla tego zdjęcia).

---

## 4. Co było ŹLE w Szpilkach (uwagi użytkownika) — w krwionośnym zrobić inaczej

1. **Za mało szpilek na zdjęcie.** Np. podstawa czaszki od dołu miała ~24–26 szpilek, a na takim
   preparacie jest ~100 nazw. Trzeba:
   - pociąć jedno zdjęcie na **kilka przybliżonych kadrów** (np. przedni‑przyśrodkowy,
     przedni‑boczny, tylny‑przyśrodkowy, tylny‑boczny — zależnie od preparatu),
   - na **każdym kadrze ~25 szpilek**, razem **≥70 na preparat**,
   - kadr = osobny „zestaw” w grze (łatwiej trafić, mniej nakładających się szpilek).
2. **Nie podpisywać dużych, ogólnych części.** Szpilka „część skalista” albo „dół środkowy czaszki”
   jest niedopuszczalna („pan by nas udupił”). Na części skalistej mają być konkretne małe struktury:
   kanał mięśniowo-trąbkowy, otwór słuchowy wewnętrzny, otwór zewnętrzny wodociągu przedsionka,
   dół podłukowy, na powierzchni przedniej bruzdy nerwu skalistego większego i mniejszego oraz
   rozwory ich kanałów itd. Analogicznie w krwionośnym: konkretne naczynia/gałęzie/struktury serca,
   nie „część X”.
3. **Tylko to, co widać na zdjęciu.** Struktur niewidocznych (np. przegroda kanału
   mięśniowo-trąbkowego, półkanały) nie zaznaczać — ale wszystko widoczne powinno dostać szpilkę.
4. Nazwy dokładnie wg podręcznika (Bochenek t. II) / FIPAT — bez własnych tłumaczeń.
5. Kontekst z egzaminu (przykład od koleżanki, kość skroniowa, powierzchnia tylna):
   wymagane rzeczy „do końca przewodu słuchowego wewnętrznego” — otwór słuchowy wewnętrzny,
   dół podłukowy, otwór zewnętrzny wodociągu przedsionka; NIE są wymagane szczegóły dna przewodu
   (pola, grzebień poprzeczny, otwór pojedynczy). Przy krwionośnym pytać, jaki zakres jest wymagany.

---

## 5. Wymienianka w krwionośnym — inaczej niż w Czaszkarum

W Czaszkarum jest za dużo kart typu „wymień części X”. W krwionośnym:
- **mniej kart, tylko struktury**: naczynie główne → **co od niego odchodzi** (gałęzie / dopływy),
  w kolejności wg podręcznika; serce → jego struktury (jamy, zastawki, naczynia wieńcowe itd.).
- **bez** kart „części żyły”, „części czegoś”, „odcinki” itp.

---

## 5a. Baza (pytania z bazy) w krwionośnym — uwagi do Bazum z Czaszkarum

1. **Odpowiedzi za długie** (w bazie czaszki). W krwionośnym odpowiedzi mają być wyraźnie krótsze —
   to, co trzeba powiedzieć na egzaminie, bez rozpisywania.
2. **Za dużo pytań przez duplikaty.** Pytania z różnych baz, które różnią się jednym słowem lub
   sformułowaniem, to TO SAMO pytanie — scalić w jedno (warianty brzmienia można trzymać w `v[]`
   tego jednego pytania), a nie przepisywać dwa razy z osobną odpowiedzią.
   Przed budową: zgrupować pytania po treści, nie po dosłownym brzmieniu.

## 6. Sposób pracy, który użytkownik chce

- Model główny = **doradca/nadzór** (Opus), wykonawca = **Sonnet na high** (strona, logika),
  transkrypcje/rozpoznawanie = **Opus medium, jeden agent na zadanie**,
  weryfikacja = **Fable low**, tylko tego, o co poprosi.
- **Krótkie wiadomości**, bez długich raportów.
- Małe zadanie = mała zmiana: np. „wrzuć małą stronę do dużej” znaczy dodać zakładkę do istniejącego
  artefaktu użytkownika (jego link, jego zapisy), minimalny diff, nie ruszać reszty.
- Nie zakładać, że trzeba wszystko weryfikować — jeśli użytkownik mówi „przepisz, jest dobrze”,
  to tylko przepisać.
- Repozytorium jest **publiczne** — nie wypychać zdjęć preparatów ani cudzych notatek;
  materiały trzymać w artefakcie / poza repo.

## 7. Narzędzia z tej sesji (do odtworzenia, nie są w repo)

`build.py` (scalanie danych A+B → data.json, kadrowanie, miniatury z zamaskowanymi napisami),
`add_en.py` (przypisanie nazw angielskich z danych Czaszkarum, tylko dokładne dopasowania),
`test_match.js`, `test_queue.js` (testy dopasowania odpowiedzi i kolejki „Ucz się”),
`recolor_*.py` (zamiana wartości kolorów bez ruszania logiki — przyda się do palety ekri+czerwień).
Szkielet logiki można też odzyskać z opublikowanego `szpilki.html` w artefakcie „Czaszka”.
