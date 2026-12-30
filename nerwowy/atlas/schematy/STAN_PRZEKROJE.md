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
