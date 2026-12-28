# Schematy połączeń, splot szyjny i obieg: stan pracy

Paczki: `p-slupy-jader` (39), `p-splot-szyjny` (6), `p-komora-trzecia-polaczenia` (7). Stan każdej: `node zeszyt.mjs <paczka> --po 0`.

## Gotowe
- p-slupy-jader: `s-slupy-jader` (pasy jako rysunek `narzad`, nie węzły), `s-dwa-skrzyzowania`, `s-jadro-czerwienne`, `s-jadra-przedsionkowe-polaczenia`, `s-twor-siatkowaty-polaczenia`.

## Zmiany we wspólnym kodzie
- `rdzen/rodziny/polaczenia.js`, `rdzen/schematy.css`: `ramki` – obwódka z nazwą wokół węzłów jednej struktury; połączenie może iść od/do ramki. Bez `ramki` rysunek bez zmian.
- Ten sam plik: uwaga `przer` (linia przerywana – połączenie niepewne); nazwa drogi z [1], która leżała na linii, szuka dalszych miejsc (do porównania z dawnymi schematami).

## Lista „do sprawdzenia” (anatomia)
1. Słupy jąder: słup przednio-boczny narysowany bledszym pasem obok i pod autonomicznym (w książce: głębiej, w bocznej części nakrywki).

## Następny krok
`node zeszyt.mjs p-slupy-jader` – kolejne pięć.
