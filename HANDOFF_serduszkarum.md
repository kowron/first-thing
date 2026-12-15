# Handoff: Serduszkarum (krwionośny + oddechowy) → Brzuszek (pokarmowy + moczowo-płciowy)

Notatka dla kolejnej sesji. Wszystko, co potrzebne do dalszej pracy bez historii czatu.

## 1. Co jest gdzie

| Co | Gdzie |
|---|---|
| Serduszkarum – opublikowana strona | https://claude.ai/artifact/2KNo9qSEC8jpVu71tZj3zr (publikacja: `site/index.html` + `fonts.css`) |
| Czaszkarum (poprzedni projekt) | https://claude.ai/artifact/W5xh5Vxd9EMYANLN4iKy4K |
| Źródła Serduszkarum | `serduszkarum/` w tym repozytorium (kopia z katalogu roboczego sesji) |
| Skany Bochenka, bajers, Netter | Dropbox użytkownika (link podaje użytkownik); **nie ma ich w repozytorium i nie wolno ich tu dodawać** |

Repozytorium jest **publiczne**: nie zapisywać skanów podręczników, tekstu z rozpoznania skanów (OCR), bajersa, zdjęć preparatów, bazy pytań z cudzymi odpowiedziami ani danych osobowych. Pracować tylko na gałęzi `ccr-79d058ec-io05az`, bez PR, chyba że użytkownik poprosi.

## 2. Budowanie i publikacja

```
cd serduszkarum
python3 -I tools/build_site.py --out site      # musi zakończyć się: "Latin terms in Bazum without English: 0", "MISSING ENGLISH … +0", bez WARNINGS
```
- Publikacja: narzędzie Artifact, `site/index.html` + `files: {"fonts.css": "site/fonts.css"}`, ten sam `url` (aktualizacja w miejscu). Strona ma zadeklarowane możliwości `db` + `user` (zapis postępu na koncie) – deklaracja przechodzi sama.
- Atlas (mapa naczyń / oddechowy): źródła silnika w `atlas/src/*.js`, składane przez `atlas/asm.sh` do `tools/app_mapa_tetnic.js|css` (ścieżki w skrypcie zakładają układ katalogu roboczego `work_mapa/max/`; po zmianie danych `data/mapa_*.json` trzeba złożyć ponownie).
- Testy w `tests/` (Playwright, ładują `file://…/site/index.html`; przy pierwszym wejściu trzeba kliknąć `#langbox [data-v=la]`).

## 3. Formaty danych

**`data/bazum_src.md`** – pytania z bazy z własnymi odpowiedziami.
- Nagłówek: `@cat id | nazwa | kolor`, `@sys id | Nazwa | cat,cat…` (osobna zakładka Bazum na układ), `@vol cat… | etykieta tomu`.
- Pytanie: `=== id`, potem `t:`, `cat:`, `pri:` (0–3), `grp:`, `read: strony | etykieta`, opcjonalnie `note:`, `en: łacina = English`.
- Treść: `## Nagłówek | s. X` i punkty `1. **hasło** – tekst`, zagnieżdżenia `   - …` (3 spacje na poziom); łacina w `*…*` (każda musi mieć angielski w `data/en_terms.json`, własne tłumaczenia z `~`).
- Nagłówek sekcji z `{drzewko}` na końcu rysuje zagnieżdżoną listę jako diagram drzewa.
- Kategorie `analog-*` = pytania analogiczne (na końcu listy, plakietka „analogiczne”).

**`data/notatka/*.md`** – notatki: `# Tytuł – podtytuł`, `@vol`, `## Dział (s. X–Y)`, `###`/`####` jednostki do odhaczania, punkty `- ! ważne / - zwykłe / - ~ szczegół`, `**hasło** – tekst`, łacina `*…*`.

**`data/lacina.json`** – słownictwo: `worlds[] → sections[] → items[{pl, la, en, spl?, sla?, sen?}]`. Klucz postępu = `pl|la`, więc ta sama para w dwóch trybach ma wspólny postęp. Tryb `preparaty` = „Na preparatach (źródło: bajers)”.

## 4. Zasady użytkownika (obowiązują dalej)

- Odpowiedzi krótkie, po polsku. Użytkownik jest studentem medycyny, uczy się głównie na telefonie/tablecie.
- **Tylko Bochenek.** Treść bezpośrednio z tekstu książki, nie z notatek (notatki tylko jako spis). Żadnych informacji z zewnątrz; błędów Bochenka nie poprawiać, chyba że użytkownik powie, że prowadzący wskazał błąd.
- Polskich nazw nie wymyślać. Łacina tak, jak podaje Bochenek (pisownia współczesna). Angielski tylko z FIPAT; własne tłumaczenia oznaczone `~`.
- Skany użytkownika to stare wydanie – nazwy mogą się różnić od jego książki (np. fałd kieszonki krtaniowej = fałd przedsionkowy). Gdy użytkownik cytuje nowe wydanie, przyjąć jego nazwy i dopisać starą w nawiasie.
- Zmienności/odmiany zawsze pomijać. Bez unerwienia (nerwy są po układzie nerwowym). Topografia tylko wtedy, gdy kluczowa i nie czysto topograficzna. Śródpiersie pominąć.
- W mięśniach krtani: bez przyczepów, za to dokładna czynność.
- Bazum = fiszka, nie notatka; odpowiedź ma jednak pokrywać zakres pytania (nie 7 zdań na 7 stron).
- Odpowiedzi z bazy pytań przygotowanych przez inne narzędzie (plik `baza.txt`, PDF-y bazy) – nie czytać.
- Podział pracy: Fable – merytoryka notatek i wygląd; Opus – łacina/angielski, ryciny, mechaniczne zmiany w kodzie; Sonnet – zadania czysto mechaniczne. Limity agentów: Sonnet do 6 naraz, Opus do 2, Fable 1 (nigdy dwóch Fable jednocześnie).
- Przed większą pracą pokazać plan i czekać na zatwierdzenie. Zatrzymywać się w czystych punktach.

## 5. Stan Serduszkarum (wersja 42)

- Bazum: 47 pytań krwionośny (42 + 5 analogicznych), 50 oddechowy (32 + 18 analogicznych). Stany pytania: nowe → „do powtórzenia” (znaczek) → „umiem” po drugim przerobieniu przy kolejnym otwarciu. Postęp Bazum jest tylko w przeglądarce (bez zapisu na koncie).
- Łacina: 5 trybów (serce, tętnice, żyły, oddechowy, na preparatach), szufladka = każda nazwa nietrafiona za pierwszym razem.
- Notatki: serce, naczynia, oddechowy; jednostki do odhaczania, „Rozwiń wszystkie”, dopiski rysikiem/tekstem.
- Wymienianka, Atlas (tętnice, żyły, oddechowy).
- Otwarte: postęp Bazum na koncie (zaproponowane, bez decyzji); nazwy z nowego wydania w notatce oddechowej; przyczepy mięśni w pytaniach analogicznych o chrząstkach krtani.

## 6. Następny projekt: „Brzuszek” – układ pokarmowy i moczowo-płciowy (zatwierdzony plan)

Tematy (ćwiczenia 19–22): schemat i budowa ogólna przewodu pokarmowego; jama ustna (wargi, policzki, zęby, język, okolica podjęzykowa), podniebienie, gruczoły jamy ustnej; gardło; przełyk; żołądek; jelito cienkie; jelito grube; wątroba, trzustka, drogi żółciowe; otrzewna; schemat układu moczowego, nerka, nefron, osłonki nerki, drogi wyprowadzające mocz, cewka moczowa męska i żeńska; narządy płciowe żeńskie i męskie.

- Osobna strona (nowy link), ten sam silnik, nowa nazwa bez „-rum” i nowa kolorystyka – ma być ładniejsza niż Serduszkarum (wygląd robi Fable).
- Zakładki: Bazum (pusta, pytań jeszcze nie ma), Łacina, Notatki. Wymienianka i Atlas – nie teraz.
- **Notatki = główny cel**: forma podręcznika do nauki bez książki, ok. 40% krótsza od Bochenka, z prawdziwym tłumaczeniem, przejrzysta, z jednostkami do chowania i dopiskami. Pomijać: histologię i cytologię (nabłonki itd.), zmienności, rozwój, unerwienie, większość przyczepów mięśni, większość „stosunków ogólnych”. Układ według tematów ćwiczeń. Najpierw rozdział próbny (żołądek) do akceptacji stylu.
- Ryciny: własne schematy (nie skany – prawa autorskie), rysuje Opus; treść ryciny ustala Fable.
- Łacina z podziałem na działy + tryb „Na preparatach (źródło: bajers)” dla obu układów: całość robi Opus (podpisy z bajersa → nazwy z Bochenka → angielski z FIPAT).
- Źródła: tom o układzie trawiennym (Dropbox: „Anatomia Człowieka - II - Układ Trawienny.pdf”) i część moczowo-płciowa tomu IV (ten sam plik co oddechowy).

## 7. Brzuszek – stan (13.12)

- Opublikowany: https://claude.ai/artifact/AK7cTFxL6G3ewKa94sLTJP (wersja 12; publikacja `site/index.html` + `fonts.css`, możliwości `db` + `user`).
- Źródła: `brzuszek/` (tools = silnik z nową kolorystyką, data = notatki, łacina, baza). Budowanie jak w p. 2.
- Nowe w silniku notatek: akapity (zwykła linia; pusta linia kończy akapit), ramki `>> ` (W skrócie), `>! ` (Zapamiętaj), `>? ` (Dlaczego tak?), własna etykieta `>! [Etykieta] tekst`, tabele `| a | b |` (2–5 kolumn, pierwszy wiersz = nagłówek). Wymienianka i Atlas są opcjonalne (bez `wym.json` zakładka znika). Bez pytań w bazie strona otwiera się na Notatkach.
- Gotowe: wygląd (śliwka + brzoskwinia, logo), rozdział próbny `data/notatka/zoladek.md` (czeka na akceptację stylu przez użytkownika), specyfikacje 4 rycin (`data/notatka/fig/specs.md`).
- Skan tomu trawiennego to wydanie z 1955 r. (t. III); nazwy bywają stare (np. t. trzewna, ż. wieńcowa żołądka, lymphonodi). Brakuje w nim stron 232–233 (błona mięśniowa żołądka).
- Wersja 3: Łacina 947 nazw w 6 działach (5 z Bochenka + „Na preparatach (źródło: bajers)”, 213 nazw), 4 ryciny żołądka (`data/notatka/fig/`, generator `brzuszek/figs/gen.py`), angielski dla notatki żołądka w `data/en_terms.json`.
- Do zrobienia: decyzja użytkownika co do stylu rozdziału próbnego i starych nazw łacińskich; pozostałe rozdziały notatek (Fable) + po każdym przebieg łaciny/angielskiego i ryciny (Opus); tablice tytułowe (hero-bazum, hero-lacina).
- Wersja 4 (wystrój po uwagach użytkownika): paleta zielona (kość słoniowa + zieleń sosnowa, `retheme2.py` → `retheme3.py`, jednorazowe), ryciny ozdobne bez numerów w stylu barwionego sztychu (`tools/gfx_brz.py` → `data/gfx/hero-zoladek|watroba|nerka.svg`, logo), zakładki „Wiaderko z brzuszka” i „Wiaderko z 😏” zamiast Bazum (mapa `BZTAB` w szablonie; `@sys pok`, `@sys mp`). Użytkownik: wystrój robi wyłącznie Fable, ma być „majstersztyk”, nie różowo-fioletowy (kojarzy się z Czaszkarum), najlepiej zielenie; te same rysunki później z podpisami do notatek. Notatki – kolejny dzień.
- Wersja 5 (14.12): wystrój „Wycinanki” zrobiony przez inną sesję na prośbę użytkownika (plik strony → `tools/template.html` + `tools/fonts.css`, skrypt `port_new.py`). Ten wystrój nie używa `data/gfx`; ryciny sztychowe z wersji 4 leżą w `gfx_v4/` (do wykorzystania z podpisami w notatkach). `WYSTROJ.md` jest nieaktualny co do kolorów – wygląd definiuje szablon.
- W toku: „Wiaderko” – odpowiedzi do 115 pytań z listy „Pytania Karmańskiego” (pokarmowy 62, moczowo-płciowy 53); zlecenie: `brief_bazum.md`. Bez pytań analogicznych i bez nowych notatek do odwołania. W części płciowej do 15 ukrytych dwuznacznych żartów (życzenie użytkownika).
- Wersja 6 (14.12): „Wiaderko” pełne – 115 pytań z listy „Pytania Karmańskiego” (pokarmowy 62, moczowo-płciowy 53), odpowiedzi z Bochenka (t. III, IV, naczynia z t. V) napisane przez agentów Opus wg `brief_bazum.md`; 11 pytań ma linię `note:` (Bochenek nie odpowiada w całości lub wcale). Części źródłowe i scalanie: `wiaderko/` (`merge_bz.py` skleja `bazum_head.md` + `bazum_pok.md` + `bazum_mp.md`, dopisuje `en_add_*.json` do `en_terms.json` i wstawia żarty z `zarty.json`). Żarty: 10 widocznych, czarnych dopisków w części płciowej (życzenie użytkownika) – usuwa się je, kasując wpisy w `zarty.json` i scalając ponownie. Składnia `{{tekst||ukryty}}` (dopisek po dotknięciu) jest w silniku, ale nieużywana.
- **Zmiana zasad (14.12, nadrzędna):** użytkownik: „treść jest twoja, zawsze, nieważne czy notatki, czy pytania… Opus ma nie mieć z tym nic wspólnego”. Odpowiedzi w Wiaderku i notatki pisze wyłącznie Fable, sam, wprost z tekstu Bochenka; Opus tylko słownik angielski (en_terms) i ryciny. Odpowiedzi Opusa (`wiaderko/bazum_pok.md`, `bazum_mp.md`) są wersjami roboczymi: na stronie mają adnotację „Wersja robocza…” i są zastępowane po tytule pytania przez pliki z `wiaderko/moje/*.md` (`merge_moje.py`; opcja `--bez-roboczych` usuwa robocze).
- Wersja 8: moje odpowiedzi – 8 ze 115 (żołądek, droga pokarmowa po łacinie, przedsionek jamy ustnej, cieśń gardzieli, wzór uzębienia, ślinianki, mięśnie języka, język – budowa i unaczynienie); moje notatki: przewod-ogolnie, jama-ustna, zeby, slinianki, jezyk, zoladek. Dalej w kolejności książki: podniebienie, gardło, przełyk, jelita, wątroba, trzustka, otrzewna, potem t. IV.
- Wersja 9: moje odpowiedzi 16/115 (doszły: podniebienie – mięśnie i budowa, unaczynienie podniebienia, ściany jamy ustnej, mięśnie gardła, gardło – ściany i wejście do krtani, unaczynienie gardła, ujście trąbki słuchowej, powięź gardłowo-podstawna); notatki: + podniebienie, gardlo. Następne: przełyk, jelita, wątroba, trzustka, otrzewna, potem t. IV.
- Wersja 10: moje odpowiedzi 24/115 (doszły: zespolenie przełykowe, zwężenia przełyku, części przełyku, przełyk – budowa i unaczynienie, zespolenia wrotno-systemowe, zespolenie odbytnicze, zespolenie pępkowe, krążenie wrotne); notatki: + przelyk. Zespolenia żyły wrotnej pisane z własnej notatki naczyniowej Serduszkarum (t. V).
- Wersja 11: moje odpowiedzi 31/115 (doszło jelito cienkie: różnice czcze/kręte, unaczynienie dwunastnicy, dwunastnica, unaczynienie jelita cienkiego, uchyłek Meckela, przejścia w jelicie cienkim, mikrokosmki); notatki: + jelito-cienkie.
- Wersja 12: moje odpowiedzi 42/115 (doszło jelito grube: unaczynienie jelita grubego + budowa okrężnicy, jelito grube a cienkie, okrężnica – położenie i okrężnica poprzeczna, kątnica a otrzewna, gałęzie esicze, odbytnica – budowa, unaczynienie odbytnicy, zwieracze odbytu, odgałęzienia tętnic krezkowych, granica krezkowej górnej i dolnej, zespolenia tętnicze przewodu pokarmowego); notatki: + jelito-grube.

### Brzuszek – wersja 14 (14.12)
- Układ pokarmowy skończony: 62/62 odpowiedzi i 15 rozdziałów notatek napisane bezpośrednio z Bochenka (t. III, 1955) przez główną sesję; szkice Opusa zostały tylko w części moczowo-płciowej (53, oznaczone „Wersja robocza”).
- Źródła odpowiedzi: `brzuszek/wiaderko/moje/pok-*.md`; notatki: `brzuszek/data/notatka/*.md`.
- Do zrobienia: część moczowo-płciowa (t. IV), kotwice żartów w `wiaderko/zarty.json`, jeden przebieg słownika angielskiego na końcu.

### Brzuszek – wersja 17 (14.12)
- Baza skończona: 115/115 odpowiedzi napisane bezpośrednio z Bochenka przez główną sesję (pokarmowy 62, moczowo-płciowy 53); szkiców Opusa już nie ma.
- Notatki mają układ podręcznikowy (spis treści z boku, szeroka kolumna tekstu, arkusz do druku) – `brzuszek/tools/template.html`, `build_site.py`.
- W formie podręcznikowej (proza) są na razie 2 rozdziały: `narzady-meskie.md`, `meskie-zewnetrzne.md`; pozostałe 17 czeka na przepisanie, a narządy żeńskie i dno miednicy na napisanie.
- Wytyczne użytkownika do notatek: podręcznik, szczegółowość jak Bochenek, bez unerwienia, zmienności, układu chłonnego, histologii i rozwoju; wszystko, o co pyta baza, musi być w tekście.

### Brzuszek – wersja 22 (14.12, wieczór)
- 12 z 23 rozdziałów notatek w formie podręcznikowej (wątroba–otrzewna oraz cała część moczowo-płciowa); rozdziały 1–11 układu pokarmowego czekają na przepisanie przez Fable (od środy, po resecie limitu).
- Słownik angielski uzupełniony (+151 haseł) – w trybie ANG nie zostaje już żaden termin bez tłumaczenia.
- Pytania w Wiaderkach: działami, w kolejności podręcznika, ze znacznikiem „N× w bazie”.

### Serduszkarum – wersja 43 (14.12)
- Bazum krwionośnego i oddechowego: pytania działami, w kolejności podręcznika (`@sort file`); pytania analogiczne wplecione w swoje działy (odznaka zostaje po `grp:`), osobne kategorie analogiczne zniknęły.
- Usunięte na prośbę: chłonka krtani, chłonka płuc, błona śluzowa krtani. Razem 94 pytania.
- Skrypt: `serduszkarum/work/reorder_ksiazka.py`. `tests/analog_test.js` zakłada stary układ (osobna kategoria) – 18 „błędów” jest oczekiwanych.

### Wersja 44 (15.12): pytanie `a-naglosnia` (Chrząstka nagłośniowa i nagłośnia) USUNIĘTE ze strony na prośbę – 93 pytania.
Treść zmienia Fable; uwagi, gdyby pytanie miało wrócić:
- We wstępie najpierw powiedzieć, że chrząstka nagłośniowa ma część nadgnykową i podgnykową.
- W „Części nadgnykowej” fałdy (nalewkowo-, gardłowo-, językowo-nagłośniowe) i dołki stoją jak elementy chrząstki – a to fałdy błony śluzowej. Rozdzielić: chrząstka osobno, błona śluzowa nagłośni i jej fałdy osobno, wyraźnie nazwane jako błona śluzowa.
- Fałdy należące do gardła/układu pokarmowego (gardłowo-, językowo-nagłośniowe, dołki) – według zgłoszenia nie są na to zaliczenie; zostawić tylko to, co Bochenek opisuje w rozdziale o krtani i co potrzebne do pytania (fałd nalewkowo-nagłośniowy jako brzeg wejścia do krtani).
