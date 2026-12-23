# POK-NACZYNIA – unaczynienie narządów układu pokarmowego (23.12, 12:37–13:20 UTC)

## Wynik
`pok/naczynia.json` (657 KB; w atlas.json spakowany, ok. 80 KB po kompresji): tętnice 622 nowe odcinki i 413 zmienionych, żyły 413 nowych i 420 zmienionych; 60 nowych pozycji drzewa z opisami (35 tętnic, 25 żył), łaciną, stronami i angielskim. Atlas Serduszkarum i jego dane (`dane3d.json`, `dane3d_zyly.json`) bez zmian.

Przebudowa: `python3 pok_src/naczynia.py [--siatki]` (12 s), potem `python3 silnik/zloz_pok.py`. **Po każdej zmianie geometrii narządów albo pól `nacz`: `python3 lib/pok.py sklej` → `naczynia.py --siatki` → `zloz_pok.py`** (gałązki układają się na powierzchni aktualnych narządów). Kontrola: `python3 cache/nacz/stat2.py`.
Pliki: `pok_src/nacz_lib.py` (model, zapis różnic), `nacz_brzuch.py`, `nacz_glowa.py`, `nacz_opisy.py`.

## (1) Wątpliwości – rozstrzygnięte (pole `rozstrzygniecie` w FLAGI-NACZYNIA.json)
1. Liczba tt. jelitowych: zostają obie liczby (III: 12–20, V: 10–18); na modelu 14.
2. Żż. trzustkowo-dwunastnicze: według t. V (górna przednia → ż. żołądkowo-sieciowa prawa, górna tylna → ż. wrotna, dolna → krezkowa górna).
3. Gg. trzustkowe t. śledzionowej: opis „3–5” (III) zostaje; t. V „większa liczba”, na modelu 13 i osobno t. trzustkowa wielka.
4. Tt. wątrobowe dodatkowe: nie rysowane (zmienność).
5. Gałęzie „bez osobnego id” były narysowane jako część rodzica – dostały własne id, nic się nie dubluje.
6. Gg. przełykowe aorty: III 4–5, V 4–7; na modelu 5.
7. Głowa: pola `nacz` porównane z t. V s. 288–290, 295, 298–299, 313, 478–481 – bez błędów. Nieczytelny plik tekstowy s. 291 i niecałe s. 284–286, 292, 480, 482–485 – tych stron nie porównano.

## (2) Narysowane (44 z 44 pozycji naczynia_braki.json ma pole `stan`; 2 poza zakresem)
- Żołądek: po obu stronach krzywizn gałązki na przednią i tylną ścianę, gg. wpustowe, przełykowe, sieciowe; tt. i żż. osobno.
- Trzustka, dwunastnica, śledziona: gg. trzustkowe, t. trzustkowa wielka, gg. dwunastnicze i trzustkowe obu łuków, gg. sieciowe t. śledzionowej, 6 gg. śledzionowych.
- Wątroba, pęcherzyk: g. płata ogoniastego (t.), g. płata czworobocznego (ż.), g. powierzchowna i głęboka t. pęcherzykowej, żż. pęcherzykowe głębokie, żż. wrotne dodatkowe (sieciowe, przeponowe).
- Jelito cienkie: 173 miejsca z rozdwajającą się tętniczką prostą na nowych pętlach (co 12 mm), dodatkowe łuki dla 10 odcinków, do których arkady atlasu nie sięgały.
- Jelito grube: osobne gałęzie t. krętniczo-okrężniczej i tt. okrężniczych, łuk i gałązki całej esicy, żż. zaotrzewnowe; odbytnica: wszystkie trzy tętnice, splot i żyły dociągnięte do nowej ściany, gałązki t. krzyżowej pośrodkowej.
- Głowa i szyja: gałązka do każdego otworu wierzchołka korzenia i między zęby (tt. i żż.), ślinianki, język, podniebienie (z nowymi żż. podniebiennymi, III 133), migdałek, gardło, przełyk szyjny.

## (3) Kontrola w silniku
Obejrzane na komputerze: żołądek, jelito cienkie, okrężnica, esica, jelito ślepe, odbytnica, wątroba, trzustka, dwunastnica, śledziona, pęcherzyk, przełyk, gardło, podniebienie, język, zęby, dziąsła, wargi, migdałek, ślinianki; na telefonie: żołądek, jelito cienkie, wątroba, zęby, język, ślinianki, przełyk, okrężnica zstępująca, krezka i pojedyncze gałęzie; na tablecie: wyrostek, żołądek, gardło i część brzuszna przełyku (tętnice), wyrostek, ślinianki, okrężnica, zęby, gardło, jelito cienkie, odbytnica, trzustka (żyły). Zrzuty: `podglad/nacz/`.
Pomiar końców: żołądek, trzustka, jelito cienkie, odbytnica, przełyk, język, podniebienie, wyrostek – 99–100% na powierzchni lub w narządzie; poza ścianą kończą się tylko naczynia, które mają iść dalej (łuki, zespolenia, żyły do wątroby).

## Zmiany we wspólnych plikach
- `silnik/app3d.js`: `dolacz` przyjmuje wpis `zam:[id, strona, część]` i spakowany dodatek. `silnik/zloz_pok.py`: łączy `nacz` z dodatku (pola `td`, `zd`), pakuje dodatek.
- `silnik/atlas3d_src/main.js`, `pok.js`: drobne gałązki świecą razem z narządem, ale podpisują się dopiero po przybliżeniu 1,35× (na telefonie bez tłoku); spis na karcie się nie wydłuża. Kopie sprzed zmian: `cache/nacz/*.przed`.
- `silnik/testy_pok.js`: gałązki dodatkowe nie muszą być w spisie, muszą być narysowane.

## Testy
- `testy_pok --tylko dane,naczynia,uklady,szukaj --ekran tel`: 110/113 (stan końcowy). `--tylko naczynia --ekran pc`: 455/457 (przebieg z 13:07, przed ostatnią przebudową). Wszystkie niepowodzenia to dwa pierwsze punkty z „Zostaje dla składającego”.
- `testy_panel` (panel Serduszkarum na tym samym silniku): 218/218. `testy3d` i `testy_linkow` nie puszczałem.
- Po drodze naprawione: `zloz_pok.py` gubił id wpisów `zam` (znikały np. tt. odbytnicze); jeden trójkąt zerowej wielkości w siatce gardła dawał błędną liczbę i żyły przestawały się wczytywać – skrypt teraz to omija, a błędnej osi nie zapisze.

## Zostaje dla składającego
- `p-wargi` nie ma własnej bryły (region usta) – po „Tętnice/Żyły” warg nie widać pod naczyniami.
- Jama ustna, tętnice, telefon: 9 podpisów zamiast najwyżej 8.
- Region zębów i otrzewnej był w trakcie pracy: po ich zakończeniu puścić przebudowę (wyżej).
- **Atlas Serduszkarum (opublikowany), nie ruszałem:** 2 z 6 gg. śledzionowych t. śledzionowej to kikuty (2,4 i 0,7 mm). W pokarmowym poprawione.
