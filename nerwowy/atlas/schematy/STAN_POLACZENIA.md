# Schematy połączeń, splot szyjny i obieg: stan pracy

Paczki: `p-slupy-jader` (39), `p-splot-szyjny` (6), `p-komora-trzecia-polaczenia` (7). Stan każdej: `node zeszyt.mjs <paczka> --po 0`.

## Gotowe
- p-slupy-jader: `s-slupy-jader` (pasy jako rysunek `narzad`, nie węzły), `s-dwa-skrzyzowania`, `s-jadro-czerwienne`, `s-jadra-przedsionkowe-polaczenia`, `s-twor-siatkowaty-polaczenia`, `s-pien-a-uklad-limbiczny`, `s-wzgorki`, `s-istota-czarna`, `s-polaczenia-prazkowia`, `s-polaczenia-ciala-migdalowatego`, `s-polaczenia-hipokampa`, `s-uklad-pozapiramidowy` (bez przełącznika „po uszkodzeniu” – kod go nie ma; objawy w kartach).

## Zmiany we wspólnym kodzie
- `rdzen/rodziny/polaczenia.js`, `rdzen/schematy.css`: `ramki` – obwódka z nazwą wokół węzłów jednej struktury; połączenie może iść od/do ramki. Bez `ramki` rysunek bez zmian.
- Ten sam plik: uwaga `przer` (linia przerywana – połączenie niepewne); nazwa drogi z [1], która leżała na linii, szuka dalszych miejsc (do porównania z dawnymi schematami).

## Lista „do sprawdzenia” (anatomia)
1. Słupy jąder: słup przednio-boczny narysowany bledszym pasem obok i pod autonomicznym (w książce: głębiej, w bocznej części nakrywki).
2. Jądro czerwienne: drogi czerwienno-siatkowa i czerwienno-oliwkowa poprowadzone od całego jądra (książka nie mówi, z której części); kora, istota czarna itd. tylko w karcie.
3. Jądra przedsionkowe: rdzeniowa tylko od jądra bocznego (częściowo dolne i przyśrodkowe – w karcie); włókna zwoju do móżdżku tylko w karcie; jeden węzeł dla III, IV i VI; droga do wzgórza przerywana.
4. Twór siatkowaty: połączenie móżdżek → twór bez nazwy; układ pobudzający przez „wzgórze i niskowzgórze” do kory.
5. Dwa skrzyżowania: pokazana jedna strona; węzeł końcowy „jądro brzuszne tylno-boczne” nie jest na liście sceny.
6. Pień a układ limbiczny: pęczek przyśrodkowy przodomózgowia poprowadzony między polem nakrywkowym brzusznym a podwzgórzem, bez grotu (książka: włókna z nakrywki w obie strony, nie nazywa tego pola).
7. Wzgórki: barwy wzroku i słuchu takie same (czuciowe) – w atlasie nie ma dziś osobnych barw tych zmysłów; droga pokrywowo-siatkowa tylko w karcie.
8. Istota czarna: włókna dopaminowe poprowadzone od całej istoty czarnej, nie od samej warstwy zbitej (książka mówi o dopaminie w warstwie zbitej, ale nie, że droga wychodzi tylko z niej).
9. Połączenia prążkowia: włókna wzgórzowo-prążkowiowe tylko od jąder śródblaszkowych (jądro środkowo-pośrodkowe w tej samej grupie).
10. Hipokamp: sklepienie do jąder przednich wzgórza bez grotu, do ciał suteczkowatych z grotem, z przegrodą w obie strony.
11. Układ pozapiramidowy: włókna kory do prążkowia, gałki, istoty czarnej i jądra czerwiennego poprowadzone z kory przedruchowej (książka: z kory mózgu / płata czołowego).

## Następny krok
`node zeszyt.mjs p-slupy-jader` – kolejne pięć.
