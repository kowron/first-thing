# Atlas 3D na stronie Serduszkarum – jak złożyć, wstawić i opublikować
**Najkrócej:** `bash T3/silnik/wstaw3d_do_R.sh` (składa wszystko, wkłada `app_atlas2.js/.css` do `serduszkarum/tools`, buduje `site/index.html`, kopiuje pliki do `site/atlas/3d/`), potem `python3 -I anatomium/build_hub.py` i publikacja. Skrypt nie rusza gita i nic nie wysyła. `ZLOZ_OPCJE="--bez-sklejania --bez-rysowania-plansz"` przyspiesza, gdy dane się nie zmieniły.
**Publikacja:** oprócz dotychczasowych plików `atlas/*` (256) dochodzi `atlas/3d/**` – 103 pliki, 13 MB (`app3d.js/.css`, `atlas3d.js`, `dane3d.json`, `plansze3d.js/.css`, katalogi `cialo/` i `plansze/`). Jedno wysłanie mieści najwyżej 256 plików, więc `atlas/3d/**` trzeba dosłać drugim (pliki pominięte w kolejnym wysłaniu zostają).
**Próba bez repozytorium:** `python3 silnik/zloz3d.py --strona` → `T3/proba_site/index.html` (`node silnik/serwer3d.js`, adres `/proba_site/index.html`).

## Co robi zloz3d.py
sklej regionów → `widoki.py` (kierunki patrzenia) → spakowane dane (`pakuj_dane.py`: 1,8 MB → 183 KB) → żyły / układ oddechowy, gdy są `dane3d_zyly.json` / `dane3d_odd.json` → ciało → plansze (`buduj_plansze.js` przerysowuje tylko zmienione ujęcia) → panel + silnik + osadzenie. Po zmianie w `atlas3d_src/` albo `cialo/materialy.js`: najpierw `node silnik/buduj.mjs`.

## Jak to działa na stronie
- Strona działu cięższa o 4 KB; pliki 3D pobierają się dopiero po otwarciu atlasu. Tętnice pojawiają się od razu, ciało wyłania się wokół nich.
- Układy: na człowieku zawsze jeden naraz (Tętnice / Żyły / Oddechowy, bez „Wszystko”). Układ bez danych 3D otwiera atlas 2D. Bez grafiki 3D (WebGL 2) od razu atlas 2D.
- `otworzAtlas('t-pachowa')`, `otworzAtlas('tablica:reka')`, `data-atlas="…"` – jak dotąd. Stan: `naczyniarum:mapa-tetnic:a3`.

## Testy i podgląd
`node silnik/testy3d.js [--szybko]` (45), `node silnik/testy_panel.js --strona --prawda` (185), `node silnik/plansze_src/testy_plansz.js`, `python3 spr_wym.py` (wymienianka). Przegląd scenariuszy: `node silnik/przeglad.js katalog nazwa="js" …` + `silnik/arkusz.py`; klatki ruchu: `node silnik/film3.js`; czas do pierwszego obrazu: `node silnik/czas.js [--mb 10]`.
