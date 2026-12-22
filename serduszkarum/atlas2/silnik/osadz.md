# Osadzenie nowego atlasu (tętnice) w Serduszkarum
**Najkrócej:** `bash A/silnik/wstaw_do_R.sh` – składa atlas, nakłada łatki, buduje `serduszkarum/site` i kopiuje pliki tablic do `site/atlas/`. Potem `python3 -I anatomium/build_hub.py` i publikacja. Nic nie trzeba robić ręcznie. Próba bez ruszania repozytorium: `python3 A/silnik/zloz_atlas.py --strona` → `A/proba_site/` (obejrzeć: `node A/silnik/serwer.js`, adres `/proba_site/index.html`).

## Pliki silnika (A/silnik)
| plik | co robi |
|---|---|
| `atlas.js`, `atlas.css` | rdzeń: jedna tablica, kamera, trafianie, wybór z drogą krwi, dobór napisów |
| `app.js`, `app.css` | aplikacja: pasek, okolice i miniatury tablic, wyszukiwarka, okruszki, ster, opis, schemat, sprawdzian, numerki, stan |
| `osadzenie.js` | rejestracja w stronie (`NAPP['mapa-tetnic']`), przejścia ze starym atlasem (Żyły/Oddechowy/Wszystko), karta w notatce, `data-atlas` |
| `zloz_atlas.py` | tablice + silnik → `wyjscie/app_atlas2.js`, `.css`, `atlas/*` (JSON, dwa podkłady, miniatura), `dane.json`; bierze tylko gotowe tablice (JSON + oba podkłady) |
| `angielski.py`, `en_dod.json` | angielski jak w `build_site.py` (en_terms → lacina), potem FIPAT; własne tłumaczenia z „~” (w opisie: „tłum. własne”) |
| `latki.py`, `latki/*.patch` | zmiany w repozytorium (niżej) |
| `serwer.js`, `app.html`, `proba.html`, `zrzut.js`, `seria.js` | podgląd i zrzuty |
| `testy.js` | testy: PC 1440, tablet 820, telefon 390 i 320, łacina i angielski |

## Co zmieniają łatki
1. `serduszkarum/tools/build_site.py` – `NOTE_APPS` może mieć kilka plików JS/CSS; nowy atlas (`app_atlas2.*`) stoi za starym.
2. `serduszkarum/tools/template.html` – funkcja `ntAtl` i przycisk „W atlasie” przy tytułach notatek o tętnicach (`data-atlas`). Pominięcie tej łatki niczego nie psuje, znika tylko przycisk.
3. `anatomium/build_hub.py` – kopiuje `serduszkarum/site/atlas/` do `out/serduszkarum/atlas/`. **Bez niej tablice się nie wczytają w Ciałku.**

## Jak to działa na stronie
- Pliki tablic są doczytywane adresem **względnym** (`atlas/<tablica>.json`, `.tlo-1000.webp`, `.tlo-2000.webp`, `.min.webp`), tak jak `data.json` w Szpilkach – działa w ramce Ciałka. Przy publikacji trzeba dołączyć wszystkie pliki z `serduszkarum/atlas/`.
- Zakładka „Atlas”, dyrektywa `@app mapa-tetnic` i `data-act="app"` działają bez zmian. Otwarcie na naczyniu: `NAPP['mapa-tetnic'].open('t-pachowa')`, `otworzAtlas('t-pachowa')` albo element z `data-atlas="t-pachowa"` (tablica: `data-atlas="tablica:reka"`).
- Stary atlas zostaje w kodzie dla Żył, Oddechowego i „Wszystko”. „Tętnice” w starym atlasie albo wybór tętnicy z jego wyszukiwarki wraca do nowego. Gdy żyły i oddechowy będą gotowe: usunąć `app_mapa_tetnic.*` z `NOTE_APPS`, `mapa_zyl.json`/`mapa_odd.json` przejąć w `app.js`.
- Pamięć: `naczyniarum:mapa-tetnic:v2` (wspólny; stare zapisy działają, pole `cam` starego atlasu zostaje), `…:a2` (tablica, kadr, zakładka, arkusz), `…:uklad` (ostatni układ), `…:schem` (schemat: pole `desktop` jak dotąd).
- Język: `isF()` strony (ŁAC/ANG, w Ciałku `cialko:lang`).
- Po poprawkach w `data/mapa_tetnic.json` albo w tablicach wystarczy ponownie uruchomić `wstaw_do_R.sh`.

## Czego jeszcze pilnować przy składaniu
- `node A/silnik/testy.js` = „WSZYSTKO OK”; `zloz_atlas.py` wypisuje „naczynia bez rysunku” – przy komplecie 28 tablic ma być 0, a „brak:” puste.
- Żyły na tych samych podkładach: rdzeń rysuje `u:'v'` na niebiesko; dojdzie plik `<tablica>.zyly.json` i drugie drzewo.
