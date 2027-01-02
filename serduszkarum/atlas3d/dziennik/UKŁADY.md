# Dziennik: UKŁADY
23:10 UTC start (nikt wcześniej nie zaczął). Przeczytane PLAN, USTALENIA, dzienniki; teraz kod silnika, panelu i plansz.
23:14 UTC kopia plików sprzed zmian: cache/kopia_ukl; plan: silnik (barwy, impuls do serca, sceny żył, tętnice w tle) → panel (PR/JAK, słowa, schemat serca) → plansze żył → awaryjne plansze + limit plików → testy
23:20 UTC silnik: barwy żył (3. odcień = wrotny), impuls do serca przez wątrobę, sceny SCENY_Z z mięśniami pod żyłami skórnymi, a.obok() – działa na danych próbnych (cache/ukl_proba.py; PROBNE_Z=1). Dalej: kadr zatok, panel.
23:24 UTC panel: strony (PR 15 par), słowa, okruszki do serca, nazwy wg płci, schemat serca dla żył (przedsionek prawy/lewy), barwy kol3 – działa na próbnych. Teraz: przełącznik tętnice obok, legenda barw, schemat przejścia przez wątrobę, potem plansze.
23:30 UTC tętnice obok (a.obok, przycisk „Tętnice” w doku), legenda, schemat wątroby – działa. Teraz plansze żył: ujecia_zyly.js, buduj_plansze.js --uklad z (katalog wyjscie/plansze/z, cache/plansze_z).
23:36 UTC scenariusz plansz żył gotowy (37 ujęć, świetnie wygląda na próbnych); sklej: poprawione pętle od=self. Teraz plansze3d.js: słowa/barwy żył, tryb bez WebGL.
23:41 UTC próbne plansze żył zbudowane (38 ujęć, 199 s); testy panelu rozszerzone (--zyly) – przechodzą na atrapie; osadzenie/zloz3d/wstaw: awaryjne plansze, usuwanie plików 2D. Teraz oglądam plansze i dopracowuję.
23:52 UTC testy: testy3d.js --tylko zyly (8), testy_panel.js --zyly, testy_linkow.js (wszystkie przyciski „W atlasie”, z WebGL i bez). Limit: 248 plików atlasu zamiast 309 (cała strona ok. 434).
23:58 UTC testy_linkow: 112 celów z notatek działa z WebGL i bez (2×254, dwie usterki poprawione: przedsionek, wyszukiwarka 2D). Dalej: zatoki na prawdziwych danych, testy plansz żył, testy strony, dokumentacja.
00:04 UTC sceny zatok: podstawa czaszki od góry, półkula zdjęta przy zatoce strzałkowej dolnej – spektakularne; testy linków i plansz rozszerzone; osadz3d.md nowe.
00:10 UTC strona próbna z prawdziwym silnikiem 10/10; sprawdzenie WebGL tylko raz (wcześniej 18 s czekania na zajętą kartę). W tle pełne testy panelu i silnika.
00:16 UTC próba wstaw3d_do_R.sh na kopii repozytorium OK: 310 plików w hub/out (było 371), atlas 248. testy_panel 214/214. W tle testy silnika i przebudowa plansz z prawdziwymi: brzuch, klatka, zatoki, glowa.
00:22 UTC sploty: cała sieć wyrasta (rola 8 = droga każdej części do pnia), sploty pośrodkowe bez podziału na stronę; kręgosłup jak szkło. Ponawiam testy silnika.
00:27 UTC oczodół: scena od góry bez stropu, ż. oczna dolna i środkowa siatkówki z boku bez ściany bocznej; linki bez WebGL 254/254, silnik 52/52.
00:37 UTC rozłożony schemat: podpis dalszego ciągu po wolnej stronie; w dzień napisy nad wątrobą na jasnych tabliczkach; plansze żył 903/905 (brak tylko 3 zastępczych), panel żył 39/39.
00:42 UTC panel tętnic 214/214 po zmianach; kg v1 w podglądzie: plansze 6 i 8 dostrojone, dodany dół łokciowy prawy (typ N).
00:47 UTC plansze żył z prawdziwymi 5 regionami: 39 ujęć, wszystkie podpisane; miednica+kd ruszyły 00:28.
00:58 UTC kropki podpisów na widocznym kawałku nazwanego naczynia (zaslonki w podpisy.js); łuki: żyły śródstopia po stronie wypukłej; plansza 7a od przyśrodka (cała ż. odpiszczelowa); legenda barw także na tablecie i telefonie; kd v1 w podglądzie świetne.
01:03 UTC wszystkie regiony mają pliki (miednica v1); pierwsza pełna budowa na prawdziwych danych w toku; żyły jednej płci same przełączają ciało.
01:06 UTC pierwsza pełna budowa na prawdziwych danych OK: 279/279 żył, 182 pliki plansz, 250 plików atlasu; testy w toku.
01:12 UTC testy na prawdziwych danych: silnik 52/53 (nowy test kropek poprawiony, grupa żyły 10/10), panel żył 41/41, plansze żył 905/905, plansze tętnic 901/901. Budowa z ostatnimi danymi regionów.
01:20 UTC(zegar dziennika) KOMPLET regionów: 279/279 żył, 4338 egzemplarzy, 0 uwag; pasek krwi według rysunku (łokieć L typ M, P typ N; sploty pośrodkowe); końcowe testy w toku.
01:25 UTC(zegar dziennika) KONIEC: silnik 53/53, panel tętnic 218/218, panel żył 43/43, strona 10/10, plansze żył 905/905, plansze tętnic 901/901, linki 259/259 z WebGL i bez; wyjscie/ gotowe do wstawienia, nic nie opublikowane.
KONIEC (01:17 UTC wg date): plansze tętnic 4 i 5 przerysowane po poprawce sklej, 901/901; linki 259/259 z WebGL i bez (puszczać pojedynczo – równolegle test gubi cele).
