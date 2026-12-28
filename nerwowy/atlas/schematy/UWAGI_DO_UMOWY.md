# Uwagi do umowy między powłoką a schematami

Dla osoby scalającej. Umowy ani powłoki nie zmieniałem. Trzy gotowe schematy działają w prawdziwym atlasie bez tych poprawek, ale pierwsze dwie widać na ekranie i warto je zrobić przed następną stroną roboczą.

## Do poprawienia po stronie powłoki

1. **Karta otwarta przez powłokę nie ma tego, co dodaje schemat.** Gdy strukturę wybiera powłoka (wejście z `wybrana`, odsyłacz na karcie, „Wróć”), karta pokazuje same dane z rejestru, a po dotknięciu tej samej struktury na rysunku – także wiersze ze schematu („Włókna biegną do”, „Czuje”, „Po uszkodzeniu”). Schemat ma na to metodę `dodatki(id)`, która zwraca to samo, co przychodzi w `P.wybrano`. Wystarczy jeden wiersz na początku `kartaStruktury(a, id, dod)` w `silnik/powloka/schematy.js`: `dod ??= a.x?.dodatki?.(id);`
2. **Tablet w pionie: karta zasłania to, co wybrano.** Umowa (p. 5) i `ekran.karta` mówią „arkusz od dołu”, a na ekranie schematu karta wysuwa się z prawej jak w poziomie, więc wstęga przesuwa wybrany nerw prosto pod nią (widać na `s-splot-ramienny` → nerw pośrodkowy w 800 × 1280). Wystarczy dopisać w `powloka.css`:

   ```css
   .an-kartka.an-pion:not(.an-tel) > .an-karta { left: 14px; right: 14px; top: auto; bottom: 14px; width: auto; max-height: 42%; transform: translateY(40px); }
   .an-kartka.an-pion:not(.an-tel) > .an-karta.an-jest { transform: none; }
   ```

   Sprawdzone na kopii atlasu: wybrany nerw jest wtedy zawsze nad kartą.
3. **Trzy przyciski nie mieszczą się na telefonie.** „Przetnij”, „Puść impuls” i „Na postaci” razem są szersze niż 390 px. Dlatego schemat ma mieć jedną czynność (instrukcja i kontrola tego pilnują); gdyby kiedyś miały być obie, powłoka musi pokazać same ikony.
4. **Miniatury przy ponad 400 schematach.** Jedna to 300–750 elementów rysunku. Spis rysuje je dopiero, gdy się zbliżają, i to działa; przy długim spisie warto też czyścić te, które odjechały (`el.replaceChildren()`), bo po przewinięciu całości zostałoby na stronie ok. 200 tysięcy elementów.

## Co schemat robi inaczej, niż mówi umowa

5. `o.wersja` przychodzi jako sama wersja, a w umowie jest „dopisek ?v=…”. Schematy przyjmują obie postaci. Warto poprawić zdanie w umowie.
6. Wpis w `spis.js` ma jedno dodatkowe pole `p` – nazwę paczki, w której leży rysunek. Powłoka może je pominąć.
7. Wiersze „Porusza”, „Czuje”, „Pobudza”, „Którędy biegnie”, „Po uszkodzeniu” mają `gdyBrak: true`: jeśli powłoka ma własny, pełniejszy wiersz o tym samym tytule, niech zostawi swój.
8. Korzenie splotu dostają własną kartę (`P.karta({ id: 'nerwy-szyjne.c5', tytul: 'Korzeń C5', … })`). Pole `id` pozwala przyciskowi „Na postaci” pokazać właściwy element serii.
9. Wspólne wzorniki (barwy, cienie) leżą raz, w ukrytym `<svg id="sch-wzorniki">` na końcu `body`, i zostają po zamknięciu schematu.
10. Miniatura to `<div class="sch-mini">`; nie musi leżeć w `.an-schemat`, bo style obejmują obie klasy.
11. Pod paskiem tytułu na wstędze schemat sam kładzie jasny zanik (102 px), żeby przesuwany rysunek nie mieszał się z tytułem; powłoka nie musi tam niczego dodawać.
12. Schemat-droga ma własne przyciski na rysunku („Wyżej”, „Niżej”, lista pięter). Zmiana piętra to nie krok „Wróć”.

## Rozwijanie nerwu na schemat (umowa, p. 8) – strona schematu jest gotowa

- `nici()` zwraca `[{ id, cel, os: ['pien-gorny-splotu-ramiennego', …], wezly: [0–1, …], XY: [x, y, …], r, ton, war, nr }]`: którymi osiami na ciele biegnie nić, w którym miejscu rysunku kończy się każda z nich i cała nić w px pojemnika. `krycie(k)` ustawia przezroczystość całego rysunku.
- Splot ramienny ma przypisanie dla wszystkich 44 nici i 34 osi (przeniesione z `wizja/src/przejscie.js` na dzisiejsze identyfikatory). Sprawdzone z silnikiem: 32 osie dostępne od razu. Dwie – `nerw-podobojczykowy` i `nerw-podlopatkowy-gorny` (poziom 4) – silnik oddaje dopiero po dociągnięciu dokładnej paczki okolicy, więc przejście musi ją najpierw wczytać.
- Autorzy następnych splotów wpisują osie od razu (pole `os3d`; klucze są na karcie zadania). Drzewka i drogi na początek wchodzą zwykłym przenikaniem.

## Do rozstrzygnięcia przed wzorem „Tablica powierzchni”

Schemat dostaje pojemnik **nad** sceną 3D i nie może jej ustawić. Jeśli tablice mają być zatrzymanym kadrem silnika, umowa potrzebuje polecenia w rodzaju `P.kadr({ okolica, kamera, warstwy, bryly })` → obraz albo przezroczysty pojemnik nad zatrzymaną sceną, oraz `P.rzut(id)` → miejsce struktury na ekranie (do odnośników) i trafienie struktury pod palcem. Silnik wszystkie te rzeczy ma u siebie; brakuje tylko wejścia dla schematu.
