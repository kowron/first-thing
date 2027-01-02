# PANEL – dziennik
19:48 start; przeczytane PLAN, BRIEF, atlas 2D (app.js, osadzenie.js, css). Doprecyzowania API dla SILNIKA zapisane w USTALENIA.md (wybór, az/el, numer, margines).
19:57 schemat3d.js: model z geometrii 3D + układ (kolumny, pasy części, granice) – pierwsze zrzuty w silnik/podglad
20:00 atrapa.js gotowa; schematy na prawdziwych danych glowa+kg wyglądają bardzo dobrze (podglad/s3.png). Dalej: app3d.js (powłoka).
20:08 app3d.js + app3d.css: tryptyk na PC działa na atrapie (podglad/p1.png); panel.html, serwer3d.js, zrzut3.js. Teraz: podpięcie prawdziwego silnika, telefon, poprawki.
20:13 PRAWDZIWY SILNIK DZIAŁA Z PANELEM (podglad/p3.png). panel.html domyślnie bierze wyjscie/atlas3d.js, ?atrapa=1 = atrapa. Dalej: telefon, dzień, sprawdzian, zloz3d.py, testy.
20:18 wszystkie rozmiary i okna na atrapie OK (podglad/ark*.png, film.png = lot schematu z karty do karty). Teraz zloz3d.py + osadzenie3d.js + testy_panel.js.
20:27 zloz3d.py + osadzenie3d.js działają (próbna strona T3/proba_site, +5,3 KB na stronie działu); testy_panel.js – kontrola schematów wszystkich tętnic; trwa pełny przebieg (podglad/testy.txt)
20:31 osadzenie na próbnej stronie: 9/9 testów; schematy: układ po obu stronach mierzony, dane klatka+brzuch wyglądają świetnie (podglad/s4.png)
20:36 Rozłóż na schemat z prawdziwym silnikiem OK (podglad/rozl.png, rozltel.png); USTALENIA: strony gałęzi przekazywane do rozklad(); zwarta karta, gdy schemat wysoki
20:40 przelot schematów w obie strony OK (film.png, film_w.png); teraz pełne testy w tle → podglad/testy.txt, potem prawdziwy silnik: sprawdzian, noc/dzień
20:45 pełne testy: 169/170 (ostatni przypadek poprawiony potem); oglądam prawdziwy silnik na telefonie i sprawdzian
20:51 miniatury rycin w przycisku, testy najechania, zmniejszanie plików (esbuild); ostatni pełny przebieg testów w tle → podglad/testy.txt
20:56 KONIEC PANELU. Testy: 178/178 (atrapa + próbna strona + prawdziwy silnik). Wyniki: silnik/schemat3d.js, app3d.js, app3d.css, osadzenie3d.js, zloz3d.py, testy_panel.js, seria3.js, film.js, panel.html, atrapa.js, serwer3d.js.
Przebudowa po nowych regionach: python3 silnik/zloz3d.py --strona (T3/wyjscie/atlas3d → site/atlas/3d, T3/wyjscie/app_atlas2.js → R/tools). Teraz zbudowane z 4 regionów (brzuch, glowa, kg, klatka).
