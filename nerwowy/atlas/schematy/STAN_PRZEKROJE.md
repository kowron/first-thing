# Przekroje, Przekrój narządu, Droga, Mapa skóry – stan prac nad wyglądem

Wygląd i klocki gotowe: rysunek ma wyglądać jak preparat (WIZJA.md, p. 20). Instrukcja dla autora: `../BRIEF_SCHEMAT.md`, p. 5 i 7.

## Jak to działa

- `malarz/malarz.py` maluje obraz tkanki z kształtów i nazw tkanek; `malarz/warstwy.mjs` zamienia opis płytki na warstwy; `podklady.mjs` pilnuje, żeby obrazy w `podklady/` były aktualne (woła go `zbuduj.mjs`, `kontrola.mjs`, `plytki.mjs`). Zmiana wyglądu malarza: podnieś `WERSJA` w `podklady.mjs`.
- Podkład = plik w `plytki/` z polem `id`: `bryla` + `pola` (z tkanką – malowane i dotykane, bez tkanki – samo miejsce) + `tlo` i `wierzch` (tylko malowane); `orient` – co jest podpisane na piętrze drogi.
- **Nagłówek podkładu mówi prawdę o źródle**: „porównane z ryc. N” tylko wtedy, gdy ktoś tę rycinę obejrzał obok podkładu; reszta to „z wiedzy ogólnej”. Numery stron w `str` pochodzą z rejestru struktur.
- Trzy źródła obrazów bez malowania ręcznego, wszystkie zapisują pola do `plytki/wolumen/`: `z_wolumenu.py` i `posrodkowy.py` (Allen Human Reference Atlas – 3D, CC BY 4.0), `z_modelu.py` i `z_ciala.py` (BodyParts3D, CC BY 4.0; nerwy z `dane/nerwy/gotowe`). Nowe cięcie = jeden wiersz w tabeli na górze skryptu.
- W budowaniu obrazy trafiają do paczek `p-*.js`; schemat wczytuje tylko swoje.

## Zrobione

- podkłady (spis: `node podklady.mjs`), wzorce we wszystkich czterech rodzinach, szkice z gotowym podkładem (`zeszyt.mjs`), obraz przed i po: `_robocze/przekroje-przed-po.png`

## Do rozważenia

- Paczek z obrazami może być najwyżej 19 (umowa: 40 plików na schematy); przy ok. 200 schematach jedna paczka urośnie do ok. 0,5 MB. Lepiej podnieść limit plików (stała `NAJWIECEJ_OBRAZOW` w `zbuduj.mjs`).
- Bez podkładu są jeszcze: zęby i ściana jelita, małżowina ze szczegółami, błona bębenkowa, błędnik błoniasty, kubek smakowy, okolica węchowa, sutek, paznokieć, ciałka czuciowe – rysuje się je z tkanek.

## Masowa produkcja 198 schematów – przebieg po paczkach

### Paczka 1 – zrobiona (37 z 37)

„Drogi”, które są schematami połączeń (bez podkładu). Czas: ok. 25 min. Arkusz: `_robocze/arkusz-paczka-1.png`. Zbudowanych schematów po paczce: 191, pominiętych przy budowie: 0, `kontrola.mjs wszystko` i `kontrola_tekst.mjs` czyste. Jedyna zmiana wspólnego kodu: w `rodziny/polaczenia.js` kreska może kończyć się na węźle-podpisie.

Do sprawdzenia w Bochenku (z wiedzy ogólnej albo z opisu sceny, nie czytane): unerwienie jądra n. podjęzykowego narysowane tylko ze strony przeciwnej (`s-droga-korowo-jadrowa`); układ węzłów w `s-jadro-nerwu-bloczkowego`, `s-petla-gamma`, `s-luk-odruchowy`.

### Paczki 2 i 3 – zrobione

- **Paczka 2** („prawie gotowe”, 45 schematów: 26 „Przekrój”, 10 „Droga” przez przekroje, 9 „Przekrój narządu”). Czas: ok. 50 min. Arkusz: `_robocze/arkusz-paczka-2.png`.
- **Paczka 3** („trochę dorysować” i odłożone, 27 schematów: 16 „Przekrój”, 11 „Przekrój narządu”). Czas: ok. 1 godz. Arkusz: `_robocze/arkusz-paczka-3.png`. Nowe podkłady własne (w `plytki/`): kora na włókna (cztery słupy), ściana gałki, błędnik błoniasty, małżowina z rzeźbą, błona bębenkowa i ściana jamy bębenkowej, brodawki języka, trąbka słuchowa (wzdłuż, w poprzek w dwóch stanach, ujście), spojówka pod mikroskopem, oczodół z boku, szczyt oczodołu, ziarnistość pajęczynówki.
- Po paczkach: 235 schematów zbudowanych, pominiętych przy budowie 0, `kontrola_tekst.mjs` 0 do przepisania. Paczki obrazów do ok. 300 KB (`NAJWIECEJ_OBRAZOW` 44, razem 52 pliki; umowa: najwyżej 70).
- Wspólny kod: `ekran_przekroj.js` – `siatka` (ile części w rzędzie), `rodziny/przekroj.js` – `skala` podkładu.
- Odłożone: `s-plamka-w-przekroju` (potrzebny własny podkład dołka) – w paczce 4.

Do sprawdzenia przez kogoś, kto zna anatomię (z wiedzy ogólnej, nie z przeczytanej strony): położenia dodanych strzałek gruczołów powiek i skóry, przestrzenie narządu spiralnego, położenie splotu żylnego i błony Descemeta na kącie, jąder ślimakowych i ciała kolankowatego przyśrodkowego na przekrojach, drogi pokrywowo-rdzeniowej w moście i rdzeniu przedłużonym; układ kostny i naczyń w nowych podkładach jest schematyczny. Obszary skórne nerwów na małżowinie i błonie narysowane orientacyjnie (opis słowny, bez ryciny).
