# Uwagi do umowy między powłoką a schematami

Dla osoby scalającej. Umowy ani powłoki sam nie zmieniałem.

## Do zrobienia w powłoce: schematy wspólne dwóch trybów

Schemat wspólny Układu nerwowego i Zmysłów (w kolejce `tryb: "oba"`) ma w spisie, oprócz `tryb` gospodarza, pole `tryby: ['uklad', 'zmysly']`. Żeby pokazywał się w obu trybach, powłoka musi na nie patrzeć:

- `silnik/powloka/schematy.js`, `wTrybie()`: `this.spis.filter(s => (s.tryby || [s.tryb || 'uklad']).includes(this.P.A.tryb))`;
- `silnik/powloka/szukaj.js` i `przejdz()` w `powloka.js`: gdy bieżący tryb jest na liście `tryby`, wynik szukania nie przełącza trybu.

## Załatwione po stronie powłoki (umowa, p. 10)

Karta otwarta przez powłokę pyta schemat o `dodatki(id)` · na tablecie w pionie karta wysuwa się od dołu (przedtem zasłaniała wybrany nerw) · przy trzech przyciskach na telefonie zostają same ikony · miniatury poza ekranem znikają ze strony · `P.karta({ id, … })` ustawia cel przycisku „Na postaci” · jest obraz sceny 3D (`P.zdjecie`) – schematy z niego nie korzystają, bo tablic nie będzie. Sprawdzone z trzema schematami w prawdziwym atlasie.

## Co warto wiedzieć o schematach, a czego w umowie nie ma

1. Wpis w `spis.js` ma jedno dodatkowe pole `p` – nazwę paczki, w której leży rysunek. Identyfikatory struktur są w pliku zapisane raz i podstawiane przy wczytaniu; po wczytaniu `self.ATLAS_SCHEMATY` wygląda dokładnie jak w umowie.
2. Wspólne wzorniki (barwy, cienie) leżą raz, w ukrytym `<svg id="sch-wzorniki">` na końcu `body`, i zostają po zamknięciu schematu.
3. Miniatura to `<div class="sch-mini">`; nie musi leżeć w `.an-schemat`, bo style obejmują obie klasy.
4. Cały schemat mieści się w oknie zaraz po otwarciu, w każdym rozmiarze; na wąskim ekranie układa się inaczej niż na szerokim. Karta z boku zmniejsza rysunek tak, żeby nie zasłoniła żadnej nazwy.
5. Schemat-droga ma własne przyciski na rysunku („Wyżej”, „Niżej”, lista pięter). Zmiana piętra to nie krok „Wróć”.
6. Szkice (`// SZKIC` w pierwszym wierszu pliku) nie trafiają do `wyjscie/`.

## Rozwijanie nerwu na schemat (umowa, p. 8) – strona schematu jest gotowa

- `nici()` zwraca `[{ id, cel, os: ['pien-gorny-splotu-ramiennego', …], wezly: [0–1, …], XY: [x, y, …], r, ton, war, nr }]`: którymi osiami na ciele biegnie nić, w którym miejscu rysunku kończy się każda z nich i cała nić w px pojemnika. `krycie(k)` ustawia przezroczystość całego rysunku.
- Splot ramienny ma przypisanie dla wszystkich 44 nici i 34 osi (przeniesione z `wizja/src/przejscie.js` na dzisiejsze identyfikatory). Sprawdzone z silnikiem: 32 osie dostępne od razu. Dwie – `nerw-podobojczykowy` i `nerw-podlopatkowy-gorny` (poziom 4) – silnik oddaje dopiero po dociągnięciu dokładnej paczki okolicy, więc przejście musi ją najpierw wczytać.
- Drzewka i sploty z danych podają jako oś identyfikator struktury (`os3d`), więc rozwijanie zadziała tam, gdzie silnik ma oś o tej nazwie. Drogi, przekroje i połączenia wchodzą zwykłym przenikaniem.
