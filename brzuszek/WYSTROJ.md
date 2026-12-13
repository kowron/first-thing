# Brzuszek – przekazanie samego wystroju

Dla sesji, która ma poprawić wygląd strony. Opis celowo nie narzuca kierunku – zawiera tylko fakty i ograniczenia.

## Co jest czym
- Strona to jeden plik HTML składany z szablonu: `tools/template.html` (cały CSS i JS) + dane z `data/`.
- Budowanie: `cd brzuszek && python3 -I tools/build_site.py --out site` → `site/index.html` + `site/fonts.css`.
- **Zmiany wyglądu robić w `tools/template.html` i w `data/gfx/`, nie w zbudowanym `site/index.html`** – inaczej przepadną przy następnym budowaniu (notatki i łacina będą dochodzić).
- Ryciny ozdobne i logo: `data/gfx/hero-zoladek.svg`, `hero-watroba.svg`, `hero-nerka.svg`, `logo.svg`; generator: `tools/gfx_brz.py` (silnik sztychu w `tools/gfx2.py`). Można je zastąpić dowolnymi innymi plikami SVG o tych nazwach (atrybuty `data-title`, `data-sub`, `data-legend=""` na `<svg>`).
- Kolory: zmienne w `:root` i `body[data-t="…"]` na początku szablonu, `.pc-*`, stała `PAL` w JS, tła `.bg .w-*`. Czcionki: `tools/fonts.css` (Fraunces, Plus Jakarta Sans – osadzone).
- Dla porównania: `../serduszkarum/` (poprzednia strona, którą użytkownik uważa za ładną).

## Czego nie ruszać
- Treści: `data/notatka/*.md`, `data/lacina.json`, `data/en_terms.json`, `data/bazum_src.md` (łacinę i angielski robi osobny agent).
- Logiki JS (postęp, zapis na koncie, dopiski, przełącznik ŁAC/ANG), nazw zakładek („Wiaderko z brzuszka”, „Wiaderko z 😏”, Łacina, Notatki).
- Kolorów stanów nauki: zielony = umiem, bursztyn = do powtórki, karmazyn z ✕ = źle (muszą pozostać rozróżnialne od koloru marki).

## Czego chce użytkownik (jego słowa)
- „Podobnie do Serduszkarum, tylko w innych kolorach i jeszcze ładniejsze”, „najlepiej w odcieniach zielonych”, „wizualny majstersztyk”.
- Nie różowo-fioletowo (kojarzy się z poprzednią stroną Czaszkarum) i nie „AI slop”.
- Ryciny ozdobne bez numerków, dokładne anatomicznie; później te same rysunki, z podpisami, trafią do notatek.
- Uczy się głównie na telefonie i tablecie – wszystko musi działać przy 320–400 px szerokości, bez przewijania w bok.

## Sprawdzenie
- Podgląd: otworzyć `site/index.html` lokalnie (przy pierwszym wejściu wybór języka). Widoki: `#bazum`, `#bazum-mp`, `#lacina`, `#notatki/zoladek`.
- Publikacja: ta sama strona https://claude.ai/artifact/AK7cTFxL6G3ewKa94sLTJP (plik `site/index.html` + `fonts.css`, możliwości `db` + `user`).
