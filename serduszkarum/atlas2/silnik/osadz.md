# Osadzenie nowego atlasu (tętnice, żyły, układ oddechowy) w Serduszkarum – stary atlas znika
**Najkrócej:** `bash A/silnik/wstaw_do_R.sh` – składa atlas, nakłada łatki (stary atlas wypada z budowy), buduje `serduszkarum/site` i kopiuje pliki tablic do `site/atlas/`. Potem `python3 -I anatomium/build_hub.py` i publikacja (index.html + fonts.css + wszystkie pliki `atlas/*`).
Z `USUN_STARY=1` skrypt dodatkowo kasuje źródła starego atlasu z repozytorium (`tools/app_mapa_tetnic.js`, `.css`, trzy pliki `app_mapa_*_layout.js`, katalog `serduszkarum/atlas`); lista: `USUN` w `latki.py`. Nic innego z nich nie korzysta (poziomy orientacyjne schematu są skopiowane do `A/silnik/linie.json`).
Warstwa, która nie przeszła jeszcze kontroli, może zostać pominięta: `ATLAS_POMIN="reka.zyly nos" bash …`. Brakujące tablice i warstwy atlas omija sam: nie ma ich na listach, w okolicach, w przejściach ani w przyciskach notatek.
Próba bez ruszania repozytorium: `python3 A/silnik/zloz_atlas.py --strona` → `A/proba_site/`; `node A/silnik/test_strony.js` = „WSZYSTKO OK”; podgląd: `node A/silnik/serwer.js`, adres `/proba_site/index.html`.

## Pliki silnika (A/silnik)
| plik | co robi |
|---|---|
| `atlas.js`, `atlas.css` | rdzeń: składanie warstw (`Atlas2.zloz`), kamera, trafianie (naczynia, sploty, obszary, linie, punkty), wybór z drogą krwi, dobór napisów, pasek przejść na telefonie |
| `app.js`, `app.css` | aplikacja: cztery tryby, okolice i miniatury zależne od układu, wyszukiwarka po wszystkim, okruszki, ster, opis, schemat, sprawdzian, numerki, legenda, stan |
| `osadzenie.js` | rejestracja w stronie (`NAPP['mapa-tetnic']`), karta w notatce, `data-atlas`, `zNazwy` (tytuł notatki → miejsce w atlasie; wyjątki w tabelach `TYT` i `TID`) |
| `zloz_atlas.py` | tablice + silnik + drzewa żył i oddechowego → `wyjscie/app_atlas2.js`, `.css`, `atlas/*`, `dane.json`; bierze tylko gotowe warstwy |
| `angielski.py`, `en_dod.json` | angielski: en_terms → lacina → FIPAT → własne tłumaczenia z „~” (w opisie „tłum. własne”) |
| `latki.py`, `latki/*.patch`, `wstaw_do_R.sh` | zmiany w repozytorium |
| `testy.js` (`--szybko`, `--jeden`), `test_strony.js` | testy: PC 1440, tablet 820, telefon 390 i 320, łacina i angielski, cztery tryby; osadzenie na stronie |
| `serwer.js`, `app.html`, `proba.html`, `zrzut.js`, `seria.js` | podgląd i zrzuty (`app.html?t=reka&u=v&id=…&en=1`) |

## Co zmieniają łatki (działają na stanie po etapie tętnic i sprzed niego)
1. `serduszkarum/tools/build_site.py` – `NOTE_APPS`: tylko `app_atlas2.js` / `.css`; dane nadal `mapa_tetnic.json` (sprawdza je `check_mapa`), żyły i układ oddechowy wchodzą w `app_atlas2.js`.
2. `serduszkarum/tools/template.html` – przycisk „W atlasie” przy tytułach notatek (jest od etapu tętnic, zmienia się tylko komentarz).
3. `anatomium/build_hub.py` – kopiowanie `serduszkarum/site/atlas/` (jest od etapu tętnic).

## Jak to działa na stronie
- Pliki tablic doczytują się adresem względnym `atlas/…`: `<t>.json` (tętnice), `<t>.zyly.json`, `<t>.odd.json`, `<t>.tlo-1000.webp`, `.tlo-2000.webp`, `.min.webp`, `.min-z.webp` (miniatura żył).
- Tryby: Tętnice / Żyły (tętnice blado, bez dotyku) / Oddechowy / Wszystko (tętnice i żyły żywe, wszystkie tablice). Zmiana trybu zostawia tablicę i kadr, a wybrane naczynie zamienia na to o tej samej nazwie w drugim układzie; gdy tablica nie ma danego układu – ostatnio oglądana w nim albo „Całość”. Wybór czegoś z innego układu (wyszukiwarka, odsyłacz) sam przełącza tryb.
- Otwarcie: `otworzAtlas('z-udowa')`, `otworzAtlas('tablica:serce@v')` (v żyły, o oddechowy, all), `data-atlas="o-krtan"`.
- Pamięć: `naczyniarum:mapa-tetnic:v2` (wspólny ze starym atlasem; stare zapisy, także z trybu Żyły i Oddechowy, wracają na miejsce), `…:a2` (tablica, kadr, zakładka, `u` tryb, `per` miejsce w każdym trybie), `…:schem`. Klucz `…:uklad` po starym atlasie jest czytany raz i usuwany.
- Język: `isF()` strony (ŁAC/ANG, w Ciałku `cialko:lang`).
- Po poprawkach w `data/mapa_*.json` albo w tablicach wystarczy ponownie uruchomić `wstaw_do_R.sh`.

## Czego pilnować przy składaniu
- `zloz_atlas.py` wypisuje: warstwy zaplanowane, których nie ma, i struktury bez rysunku (przy komplecie: „żadne” i 0), oraz nazwy bez angielskiego (ma być „żadnej”).
- `node A/silnik/testy.js` = „WSZYSTKO OK” po komplecie tablic; potem `zloz_atlas.py --strona` i `test_strony.js`.
- Nowy przycisk „W atlasie” dla tytułu notatki, który nie trafia sam: wpis w `TYT` (tablica) albo `TID` (id) w `osadzenie.js`; lista tytułów: `node A/silnik/test_strony.js -v`.
