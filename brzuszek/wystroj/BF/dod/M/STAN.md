# Dodatek M – spokojniejszy wystrój (ok. 1/5 mniej ozdób)

Nakładka na N, L, W; ich plików nie zmienia. Powrót do wersji opublikowanej: składać bez M (`python3 zloz.py N L W`; kopia: `out/PRZED`).

## Składanie
`DANE=/ścieżka/data python3 dod/M/zloz_m.py N L W M` (z katalogu BF) → `out/NLWM/template.html`, `out/NLWM/site/`.
`zloz.py` przepuszcza tylko litery N, L, W, a M po cichu pomija, dlatego `zloz_m.py` uruchamia go bez zmian z dopuszczoną literą M. M musi stać na końcu. Można też dopisać 'M' do listy w `zloz.py` – wtedy wystarczy `python3 zloz.py N L W M`.

## Co zmieniono
- `kod.js`: plakaty mniejsze o 10–13%, nagłówki rozdziałów o 10%, spis i pytania o 8%; bez paproci na telefonie i w rozdziałach; 30 płatków gwiozdy na plakatach zamiast 48–75; kołysze się jeden narząd; mniejsza plansza między zestawami (dział „Pochwa, srom i łechtaczka” o 38%, jednobarwny schemat). Po zmniejszeniu rysunek sam sprawdza, czy nie wchodzi pod tekst.
- `styl.css`: cichsze barwy płatków, mniejsze miniatury i gwiozdki, koronka tylko w najładniejszych miejscach (ryciny, „Przeczytaj w Bochenku”, wiaderko, góra fiszki, plansza), reszta to cienka linia; prosta łodyga na liście pytań; krótsze gałązki w stopce.
- Bez zmian: nagrody, dyplom, rozkwitła roślina po opanowaniu całego Wiaderka, karta postępu i wynik.

## Sprawdzanie (`narz/`)
`bud.sh` składa · `z.js` zrzuty (z `UK=1` położenie tekstu) · `zderz.js` rysunek pod tekstem · `klik.js` te same dotknięcia przed i po → ten sam zapis · `por.py` arkusze porównawcze.
