# Uwagi do umowy między powłoką a schematami

Dla osoby scalającej i autorów wzorcowych. Umowy ani powłoki sam nie zmieniałem.

## Załatwione po stronie powłoki (umowa, p. 10)

Karta otwarta przez powłokę pyta schemat o `dodatki(id)` · na tablecie w pionie karta wysuwa się od dołu (przedtem zasłaniała wybrany nerw) · przy trzech przyciskach na telefonie zostają same ikony · miniatury poza ekranem znikają ze strony · `P.karta({ id, … })` ustawia cel przycisku „Na postaci” · jest obraz sceny 3D dla tablic powierzchni (`P.zdjecie`). Sprawdzone z trzema schematami w prawdziwym atlasie.

## Co warto wiedzieć o schematach, a czego w umowie nie ma

1. Wpis w `spis.js` ma jedno dodatkowe pole `p` – nazwę paczki, w której leży rysunek. Identyfikatory struktur są w pliku zapisane raz i podstawiane przy wczytaniu; po wczytaniu `self.ATLAS_SCHEMATY` wygląda dokładnie jak w umowie.
2. Wspólne wzorniki (barwy, cienie) leżą raz, w ukrytym `<svg id="sch-wzorniki">` na końcu `body`, i zostają po zamknięciu schematu.
3. Miniatura to `<div class="sch-mini">`; nie musi leżeć w `.an-schemat`, bo style obejmują obie klasy.
4. Pod paskiem tytułu na wstędze schemat sam kładzie jasny zanik (102 px), żeby przesuwany rysunek nie mieszał się z tytułem. Powłoka nie musi tam niczego dodawać.
5. Schemat-droga ma własne przyciski na rysunku („Wyżej”, „Niżej”, lista pięter). Zmiana piętra to nie krok „Wróć”.
6. Zdjęcie sceny przychodzi z opóźnieniem, a `rysuj(R)` rysuje od razu. Wzór tablicy powierzchni musi więc najpierw położyć nazwy i pustą kartkę, a obraz i odnośniki dołożyć, gdy będą gotowe (`R.P.zdjecie`), i sprawdzić, czy schematu w międzyczasie nie zamknięto.

## Rozwijanie nerwu na schemat (umowa, p. 8) – strona schematu jest gotowa

- `nici()` zwraca `[{ id, cel, os: ['pien-gorny-splotu-ramiennego', …], wezly: [0–1, …], XY: [x, y, …], r, ton, war, nr }]`: którymi osiami na ciele biegnie nić, w którym miejscu rysunku kończy się każda z nich i cała nić w px pojemnika. `krycie(k)` ustawia przezroczystość całego rysunku.
- Splot ramienny ma przypisanie dla wszystkich 44 nici i 34 osi (przeniesione z `wizja/src/przejscie.js` na dzisiejsze identyfikatory). Sprawdzone z silnikiem: 32 osie dostępne od razu. Dwie – `nerw-podobojczykowy` i `nerw-podlopatkowy-gorny` (poziom 4) – silnik oddaje dopiero po dociągnięciu dokładnej paczki okolicy, więc przejście musi ją najpierw wczytać.
- Autorzy następnych splotów wpisują osie od razu (pole `os3d`; klucze są na karcie zadania). Drzewka i drogi na początek wchodzą zwykłym przenikaniem.
