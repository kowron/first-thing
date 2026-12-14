# Warsztat – nowy wygląd Brzuszka

`../brzuszek.html` powstaje z oryginalnego pliku (`src/orig.html`) i z tego, co leży w `skin/`.
Treść – notatki, nazwy, dane i funkcje – jest brana z oryginału bez zmian. Zmienia się tylko wygląd.

## Budowanie

    node tools/split.js    # rozkłada oryginał na części (build/orig/)
    node tools/patch.js    # nakłada 24 poprawki wyglądu na skrypt (tools/patches.js) -> build/app.js
    node tools/build.js    # składa build/brzuszek.html

Wynik jest co do bajta taki sam jak `../brzuszek.html`.

## Co gdzie leży

- `skin/css/` – cały wygląd. `90-notes-legacy.css` to reguły kart notatek wycięte dosłownie
  z oryginału (`node tools/legacy.js`), dlatego notatki wyglądają tak jak dawniej.
- `skin/art.js` – wycinanki: generator roślinnych kompozycji, osobnej dla każdego „świata”.
- `skin/skin.js` – osadzenie wycinanek w nagłówku, ich ruch i samoczynne dopasowanie do długości tytułu.
- `skin/head.html`, `skin/body.html` – statyczna część strony.
- `tools/patches.js` – jedyne miejsca, w których zmienia się skrypt aplikacji (ikony, kolory,
  rozmieszczenie elementów). Każda poprawka musi trafić w dokładnie jedno miejsce oryginału,
  inaczej budowanie się zatrzymuje.
- `fonts/` – krój tytułów (Bricolage Grotesque, licencja OFL) przycięty do potrzebnych znaków.

Żeby nowy wygląd wychodził prosto z generatora (`build_site.py`), trzeba przenieść do jego szablonu
to samo: CSS ze `skin/css/`, dwa pliki JS ze `skin/` i poprawki z `tools/patches.js`.

## Sprawdzanie

Potrzebny jest Playwright z Chromium, a do `notesdiff` także Python z numpy i Pillow.

    node tools/notesdiff.js build/brzuszek.html    # karty notatek piksel po pikselu z oryginałem
    node tools/ntstyle.js build/brzuszek.html      # style obliczone wewnątrz kart notatek
    node tools/integrity.js                        # skrypt linia po linii z oryginałem
    node tools/integrity2.js                       # statyczny HTML

    node tools/mock.js build/brzuszek.html build/brzuszek.mock.html   # kopia z przykładowymi danymi
    node tools/shot2.js build/brzuszek.mock.html shots/s all          # zrzuty wszystkich widoków, błędy JS
    node tools/fitreport.js build/brzuszek.mock.html                  # dopasowanie wycinanek do tytułów
    node tools/artclear.js build/brzuszek.mock.html                   # czy wycinanka nie wchodzi pod tekst
    node tools/calm.js build/brzuszek.mock.html shots/calm 390 844    # tryb bez animacji
    node tools/brandfit.js build/brzuszek.html                        # nagłówek przy 29 szerokościach
