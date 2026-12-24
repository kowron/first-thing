# GRA-KONTROLA-S2 (24.12)
- Sprawdzone wszystkie 137 pytań z tresc2/pytania_S2.json: najpierw własne rozstrzygnięcie każdej odpowiedzi ze stron 314–372 (skany: s. 334 tab. 15-1, 339 ryc. 15-25, 341, 347 tab. 15-2, 352), potem klucz. **Klucz zgadza się wszędzie, liter nie zmieniałem.** Usunięte: 0. Poprawiona treść w 13 pytaniach, sama strona w 12 (razem 25).
- Kopia sprzed kontroli: cache/ks2/przed.json. Skrypty: cache/ks2 (pyt.py, klucz.py, str.py, popraw.py).
- **UWAGA: od teraz źródłem jest gra/tresc2/pytania_S2.json.** Ponowne puszczenie cache/pyt2/zbuduj.py cofnęłoby poprawki (cache/pyt2/s2/*.txt ich nie zna).

## Zmiany treści
- usta-3: „w całkowicie ukształtowanym zębie” → „w zębie dorosłego człowieka”. Podpis ryc. 15-10 (s. 324) mówi, że zębina powstaje do pełnego ukształtowania zęba, a s. 321, że przez dorosłe życie; dawna treść dawała się podważyć.
- przelyk-1: polecenie mówi teraz o błonie mięśniowej i osłonie (blaszka mięśniowa śluzówki jest gładka także u góry, s. 326–327).
- przelyk-2 C: „w śluzówce przy żołądku” → „skupiają się przy żołądku” (tekst s. 325 i tab. 15-2: śluzówka; podpis ryc. 15-14b, s. 328: poniżej blaszki mięśniowej – książka sprzeczna).
- przelyk-3 D i wyjaśnienie: niezręczne „prawidłowa nazwa” (s. 325).
- przelyk-7 C: „cała jego błona mięśniowa” – dolny odcinek piersiowy też ma same mięśnie gładkie (s. 326); wyjaśnienie dopasowane.
- zoladek-6 C: fałsz dało się obronić (wśród komórek szyjki są progenitorowe, s. 329, a progenitorowe idą w głąb, s. 327); nowy, jednoznaczny fałsz.
- zoladek-8 B: błąd językowy („Obie” o kwasie i pepsynie).
- dwunastnica-10 A: „Niektóre z tych płacików” odsyłało do zdania D, które stoi niżej (s. 342).
- czcze-10 C: „przy ujściu krypty” – podpis ryc. 15-26 (s. 340) umieszcza tam komórki macierzyste, kolejność była niepewna; teraz „właśnie wychodzą z krypty”.
- krete-2 D: „peptyd YY hamuje głód” jest fałszem według tab. 15-1, ale prawdą poza książką; teraz „pobudza insulinę” (s. 334).
- krete-4 A: „IgA… rozkładają enzymy” czytało się w dwie strony; odwrócony szyk (s. 316).
- krete-2 C, slinianki-8 C: same wyjaśnienia (nieostre „tylko przy nim”; „ślinienie zaczyna się od krwi” przeczyło pobudzeniu przez nerwy, s. 354).
- okreznica-10 C: „ten sam zestaw komórek” – macierzyste są tylko w dolnej trzeciej gruczołów (s. 343); teraz nazwane kubkowe i absorpcyjne.

## Same strony
przelyk-2 i -6, zoladek-6 i -10 (mięśniaki s. 335, nie 334), czcze-3 i -12, katnica-4, okreznica-1 i -7 (fala taśm s. 349), odbyt-8, watroba-5 (przypadek s. 372), trzustka-6 i -9, slinianki-5 (s. 372).

## Stan
- Na świat: usta 12, ślinianki 12, przełyk 8, żołądek 12, dwunastnica 11, wątroba 12, drogi żółciowe 11, trzustka 12, czcze 12, kręte 8, kątnica 8, okrężnica 11, odbyt 8.
- Litery (102 kolokwium): A 18, B 17, C 17, D 17, E 16, F 17.
- na_pytania.mjs (już z obsługą S2): 649 pytań, 0 błędów. Dosłownych powtórek dawnych pytań nie ma; bliskie tematem: czcze-4, slinianki-6 i -9, zoladek-6 (inne połączenie faktów, zostają).
- Dla wpinającego: 33 pytania mają tylko „karta” (bez „karty”). Budowa zrobiona przed 7:35 ma jeszcze pytania sprzed kontroli – złożyć od nowa. Dobór pytań na świat (obsługa S2 od NAUKI) już działa: pierwsze powtórzenie najwcześniej w 3. próbie (odbyt).
