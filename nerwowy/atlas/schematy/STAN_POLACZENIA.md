# Schematy połączeń, splot szyjny i obieg: stan pracy

Paczki: `p-slupy-jader` (39), `p-splot-szyjny` (6), `p-komora-trzecia-polaczenia` (7). Stan każdej: `node zeszyt.mjs <paczka> --po 0`.

## Gotowe
- `p-slupy-jader`: **32 z 39** (`node zeszyt.mjs p-slupy-jader --po 0`).
- Zostało 7: `s-konar-srodkowy-peczki`, `s-drogi-odmozdzkowe`, `s-mozdzek-trzy-czesci`, `s-kora-mozdzku-obwod` (uzgodnić z `s-kora-mozdzku-warstwy`), `s-trzy-pasy-mozdzku`, `s-ruchy-galki`, `s-nerwy-w-galce`.
- `p-splot-szyjny` (6) i `p-komora-trzecia-polaczenia` (7): **niezaczęte**.
- `s-slupy-jader`: pasy jako rysunek `narzad`, nie węzły. `s-uklad-pozapiramidowy`: bez przełącznika „po uszkodzeniu” (kod go nie ma) – objawy w kartach.

## Zmiany we wspólnym kodzie (opis zapisu: nagłówek `rdzen/rodziny/polaczenia.js`)
- `ramki` (także zagnieżdżone, nazwa z obwiednią), `#2` – ta sama struktura w drugim miejscu, `tabela: 1` (wąski ekran; `rdzen/ekran.js` czyta `skalaMin`), `ukladSzeroki`, rysunki komórek i tkanek nad napisem, `przer`, szersze szukanie miejsca na nazwę drogi.
- Karta w schematach połączeń i obiegu: osobno „Włókna biegną z / do” (obieg: „Dopływa z / Płynie do”). Przedtem pod „biegną do” stał początek kreski. `bezKoncow: 1` wyłącza te wiersze.
- `rdzen/wzorniki.js`: kółka `ciemna`, `rdzawa`.

## Braki (kod i instrukcja)
- `BRIEF_SCHEMAT.md` §6 nie wymienia jeszcze: `tabela`, `ukladSzeroki`, `#2`, zagnieżdżonych ramek, rysunków komórek, `bezKoncow`, `umie: []`.
- Nie ma: zarysów (mózgowie z boku, przekrój w tle), przełącznika dwóch stanów, stopniowego odsłaniania.

## Nie sprawdzone
- Widok nocny tylko wyrywkowo.
- **Zaległa kontrola regresji**: pozostałe rodziny (drzewka, naczynia, przekroje itd.) nie były sprawdzane po zmianach w `rdzen/ekran.js`, `schematy.css`, `wzorniki.js`. Schematy połączeń i obiegu (39 gotowych): `kontrola.mjs --szybko` – 0 błędów.
- Ryciny otwierane tylko dla części schematów.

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
12. Jądra uzdeczki: jeden węzeł „podwzgórze i pole przedwzrokowe”; wzgórki górne wskazane przez grupę.
13. Ciała kolankowate: korzeń przyśrodkowy pasma narysowany cienko, innym kolorem.
14. Wejścia i wyjścia wzgórza: dwukierunkowość połączeń z korą tylko w karcie (scena prosiła o jeden znak przy tytule); nie ma odsłaniania po sześć pęczków.
15. Wzgórze specyficzne i niespecyficzne: na telefonie układ pionowy zamiast lewo/prawo; jądra środkowo-pośrodkowe i siatkowate bez kresek.
16. Niskowzgórze: kreska gałka blada → jądro niskowzgórzowe tylko w jedną stronę (odwrotna w karcie); przeciwległe jądro jako drugi węzeł.
17. Wspólna droga końcowa: korzeń grzbietowy wprost do komórek ruchowych (t. IV, s. 90–92).
18. Podwzgórze – dochodzące: pęczki rozmieszczone wg tekstu s. 292; jądro pasma samotnego w pęczku podłużnym grzbietowym.
19. Podwzgórze – odprowadzające: cele pęczka przyśrodkowego → nakrywka; podłużnego i dróg siatkowych → jądra nerwów czaszkowych.
20. Przysadka: działania hormonów jako napisy na płatach; płat przedni tylko z t. IV s. 294 (starego t. V nie ma); brak narządów docelowych.
21. Typy neuronów: ramki użyte jako klasyfikacja. Podział układu nerwowego: ośrodki w mózgowiu i rdzeniu jako powtórzone węzły.
22. Korzeń grzbietowy w rdzeniu: włókna z wiązki przyśrodkowej do jąder narysowane równorzędnie (w tekście: większość biegnie sznurem tylnym).
23. Poziom uszkodzenia: mięśnie międzyżebrowe Th1–Th12 wg s. 115, a karta nerwów międzyżebrowych (z rejestru) pokazuje Th1–Th11.
24. Komórki rdzenia: komórka spoidłowa poprowadzona przez spoidło białe tylko do dróg rdzeniowo-mózgowych.
25. Układ własny: komórka sznurowa, wewnętrzna i spoidłowa w ramce „neurony pośredniczące”; „ruchowe innych pięter” jako jeden węzeł.
26. Konary móżdżku: droga móżdżkowo-siatkowa górna od konaru wprost (bez skrzyżowania – włókna zstępujące); siatkowo-móżdżkowa tylko do konaru dolnego (reszta w karcie).
27. Drogi domóżdżkowe: drogi siatkowa i jądrowa do „kory móżdżku” (książka nie podaje płata); węzeł „kora poza płatem grudkowo-kłaczkowym” ma identyfikator móżdżku; zarysu mózgowia z boku nie ma.

## Następny krok (po wznowieniu)
1. `node kontrola.mjs wszystko --zrzuty` – zaległa regresja po zmianach we wspólnym kodzie; obejrzeć po jednym z każdej rodziny (także noc).
2. `node zeszyt.mjs p-slupy-jader` – ostatnie 7, potem `p-splot-szyjny` i `p-komora-trzecia-polaczenia`.
3. Dopisać zdania w `../BRIEF_SCHEMAT.md` §6.
