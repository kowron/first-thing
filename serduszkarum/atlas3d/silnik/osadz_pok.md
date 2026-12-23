# Atlas 3D układu pokarmowego w Brzuszku – jak złożyć, wstawić i opublikować
**Najkrócej:** `bash T3/silnik/wstaw3d_do_R.sh` (Serduszkarum: nowy silnik, panel i plansze w paczkach) → `bash T3/silnik/wstaw_pok_do_B.sh` (składa atlas, nakłada łatki na `brzuszek/tools` i `anatomium/build_hub.py`, buduje `brzuszek/site`, kopiuje `site/atlas/`) → `python3 -I anatomium/build_hub.py` → publikacja całości. Oba działy muszą iść na serwer RAZEM: Brzuszek bierze silnik, panel, ciało i osie naczyń z `../serduszkarum/atlas/3d/`.
**Limit plików:** plansze Serduszkarum są spakowane (`plansze/p<nr>-<motyw>.json`, `mini-<motyw>.json`; 254 obrazy → 53 pliki), więc `serduszkarum/atlas/3d` ma 74 pliki zamiast 278. Dawne osobne `.webp` trzeba USUNĄĆ z serwera – ich ścieżki dopisuje `wstaw3d_do_R.sh` do `T3/wyjscie/usun_z_serwera.json` (parametr `remove`; w jednym wywołaniu publikacji najwyżej 256 pozycji razem z plikami).
**Próba bez repozytorium:** `python3 silnik/zloz3d.py --bez-sklejania --bez-rysowania-plansz && python3 silnik/zloz_pok.py --strona` → `T3/proba_brz/{brzuszek,serduszkarum}`; `node silnik/serwer3d.js` → `/proba_brz/brzuszek/index.html`. Testy: `node silnik/testy_pok.js`.

## Pliki
- `brzuszek/atlas/`: `atlas.json` (drzewo narządów z opisami, przycięte drzewa tętnic i żył, unaczynienie, angielski, dane schematów, naczynia dorysowane), `dane3d_pok.json` (geometria), `pok-*.json` (siatki regionów; te z drobiazgami doczytują się po zbliżeniu albo wybraniu).
- `brzuszek/tools/app_atlas_pok.js|.css` (13 KB w stronie działu): zakładka „Atlas”, przyciski „W atlasie”, `otworzAtlas('p-zoladek')`, `'p-zoladek@t'` (od razu tętnice), `'p-zoladek@z'`, `'z-wrotna'`.
- Zapis w przeglądarce: `brzuszek:atlas:*`; język nazw `cialko:lang`.

## Jak to działa
- Trzy układy przełączane osobno: Pokarmowy · Tętnice · Żyły. Tętnice i żyły to dane Serduszkarum ograniczone (opcja silnika `tylko`) do naczyń z pól `nacz` i ich drogi do serca.
- **Unaczynienie:** karta narządu ma przełącznik „Narząd · Tętnice · Żyły”. Silnik: `a.unaczynienie(id, 't'|'z', {ids, str, dane, drzewo})`, powrót `a.unaczynienie(null)`; bryły układu pokarmowego zostają szkliste pod naczyniami (`C.podNaczyniami('p')`), kamera się nie rusza. Panel: stan `ORG` w app3d.js, pozycja `un-t-<narząd>` = wszystkie naczynia narządu z drzewkiem dopływu.
- Nowe miejsca w kodzie: `atlas3d_src/pok.js` (układ „p”: paczki, widoczność, krycie, unaczynienie), sceny `SCENY_P`, `SZKLO_P`, `KRYCIE_P` w `cialo.js`, barwy w `motyw.js`, klasy przekroju `GRUPA_P` w `przekroj.js`; panel: szukaj `POK`, `ORG`, `UN`; style na końcu `app3d.css` (skórka `data-sk=brzuszek`); ustawienia działu: `osadzenie_pok_opcje.js`; mapa przycisków w notatkach: `notatki_pok.py` (cele podane nazwami).
- Atlas w Serduszkarum tych rzeczy nie używa: bez opcji `uklady`, `unacz`, `tylko`, `barwy`, `skorka` panel i silnik działają jak dotąd.
