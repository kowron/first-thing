# Przekroje, Przekrój narządu, Droga, Mapa skóry – stan prac nad wyglądem

Zadanie: realistyczne podkłady (jak preparat, WIZJA.md p. 20), krótkie pliki danych, wzorce, instrukcja w `../BRIEF_SCHEMAT.md` p. 7.

## Jak to działa

- `malarz/malarz.py` maluje obraz tkanki z kształtów i nazw tkanek; `malarz/warstwy.mjs` zamienia opis płytki na warstwy; `podklady.mjs` pilnuje, żeby obrazy w `podklady/` były aktualne (woła go `zbuduj.mjs` i `kontrola.mjs`).
- Podkład = plik w `plytki/` z polem `id`: `bryla` + `pola` (z tkanką `b` – malowane i dotykane, bez `b` – sama strefa do dotykania) + `tlo` i `wierzch` (tylko malowane).
- Schemat: `przekroj({ …, podklad })`. Pokazuje tylko te pola podkładu, które są na liście struktur sceny; nazwy od razu – z listy „podpisy”.
- W budowaniu obrazy trafiają do paczek `p-*.js` (nie wszystkie naraz: schemat wczytuje swoje).

## Zrobione

- [x] malarz, budowanie, wyświetlanie, wybór z akcentem
- [x] rdzeń: szyjny, piersiowy, lędźwiowy, krzyżowy
- [x] pień: osiem poziomów `pien-1-piramidy` … `pien-8-wzgorki-gorne` (porównane z rycinami Bochenka)
- [x] półkule i międzymózgowie ze wspólnego wolumenu (`malarz/z_wolumenu.py`): obrazy i pola; ręczne dopiski jąder – w `plytki/<id>.js`
- [x] rodzina Droga na malowanych płytkach; wzorce: `s-drogi-rdzeniowo-opuszkowe` (czuciowa), `s-droga-czerwienno-rdzeniowa`, `s-droga-korowo-rdzeniowa`
- [x] obraz `_robocze/przekroje-przed-po.png` (skrypt `_robocze/przed-po.py`, lokalny)
