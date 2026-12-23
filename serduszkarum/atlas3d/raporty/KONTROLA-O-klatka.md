# KONTROLA-O-klatka – raport (23.12, 07:43–08:45 UTC)
Region „klatka” układu oddechowego: 211 pozycji (z nowym splotem płucnym), wszystkie z miejscem na modelu; `python3 lib/odd.py sprawdz klatka` – 0 uwag; 114 tys. trójkątów, ok. 0,48 MB. Tekst: Bochenek t. IV, s. 67–158. Wszystkie 34 pozycje wymienianki z tego regionu pokazane.

## Co było źle i zostało poprawione
| Co | Było | Jest (książka) |
|---|---|---|
| szczelina skośna | w linii pachowej na V żebrze, w sutkowej nad V żebrem | Th3 → wzdłuż IV żebra → 4. przestrzeń (pachowa) → 5. przestrzeń (sutkowa) → chrząstka VI (przymostkowa); s. 154–155. Przyśrodkowo od górno-tylnego do dolnego brzegu wnęki (s. 105–106) |
| szczelina pozioma | odchodziła za linią pachową | odchodzi od skośnej w linii pachowej środkowej, 4. przestrzeń, do IV chrząstki |
| płuco lewe z przodu | brzeg 3–4 cm od mostka, brak wcięcia i języczka | brzeg 1–1,5 cm od linii opłucnej, wcięcie sercowe na wys. 4.–5. przestrzeni, języczek (s. 95, 106, 153) |
| dolna linia graniczna opłucnej | sutkowa: 6. przestrzeń; kręgosłup: dół Th12; nie łączyła się z przednią | 7. przestrzeń / 9. przestrzeń–X żebro / XI żebro / połowa Th12, po lewej 4 mm niżej, ciągła z przednią (s. 149–152) |
| zachyłek żebrowo-przeponowy | ok. 6 cm, z przodu schodki | ok. 8 cm nieco za linią pachową (prawy 8,4, lewy 7,9), przy mostku ok. 3 cm (książka 2), gładki (s. 143) |
| brzeg dolny płuca | łopatkowa: IX żebro | 9. przestrzeń; sutkowa VI chrząstka, pachowa VIII żebro (s. 154) |
| rozdwojenie tchawicy | ostroga 8 mm za nisko, oskrzele prawe pod kątem 61°, lewe 6,9 cm | ostroga na dole Th4; prawe 33° i ok. 2 cm, lewe 45° i ok. 5 cm (s. 76–77, 101) |
| odejścia w płacie dolnym prawym | oskrzele 6 powyżej środkowego, 7 na jego wysokości | 6 – 0,5 cm poniżej, 7 – ok. 1,2 cm poniżej, 8 – 1 cm niżej, 9 i 10 razem (s. 105) |
| oskrzela i tętnice segmentowe | część wychodziła poza swój segment lub płuco (7 lewe 2,4 cm) | oskrzela wszystkie we własnych segmentach (`wsun`); z tętnic jedna (języczka górna) wychodzi o 2 mm |
| segment 7 | lewy większy od prawego | prawy 52, lewy 38 cm³ (s. 113) |
| bruzda dla przełyku (płuco prawe) | tylko nad łukiem ż. nieparzystej | pionowo między bruzdą ż. nieparzystej a wnęką i więzadłem (s. 93) |
| więzadło płucne | zwężało się ku dołowi | rozszerza się ku dołowi (s. 149) |
| kąt i zachyłek przeponowo-śródpiersiowy | 3 cm z tyłu | wzdłuż pola śródpiersiowego przepony (s. 148) |
| ostroga tchawicy | pałeczka przed tchawicą | listewka między wejściami do oskrzeli, pokazana w przekroju |
| naczynia płucne | wchodziły w oskrzela do 6 mm (34 miejsca) | odsunięte (`rozsun`); zostają 2–3 miejsca do 2 mm |

Uroda i czytelność: zasklepione szczeliny i dołki płuc przy kręgosłupie, gładkie brzegi łatek, tchawica przechodzi w oskrzela bez lejka, naczynia korzenia z zaokrąglonymi końcami, światło tchawicy w przekrojach (`swiatlo-tchawicy`). Po wyborze „płuca”, „opłucna”, „naczynia płuc”, „układ oddechowy” widać główne części zamiast kłębowiska linii (sceny `SC`, `tlo_` w odd_src/klatka.py); kąty opłucnej nie dublują linii granicznych.

## Nowe węzły
Z tego regionu: `o-splot-plucny` – narysowany (6 włókien wokół oskrzela każdej strony), dopisany do przydzial_odd.json. Chrząstka klinowata i przewód nosowo-łzowy są w regionie „glowa”.

## Obejrzane
Wszystkie 211 pozycji w silniku, komputer 1280×760, noc, strony na przemian (podglad/kog/_A00–_A10.jpg). Wyrywkowo: telefon 390×780 noc (kotel/_T, _U), tablet 820×1180 dzień (kotab/_T) – po 10 widoków. Po ostatniej galerii doszły drobne zmiany (ostroga jako łatka, kąty ukryte bez wyboru, gładsze naczynia); obejrzane na wybranych zrzutach (kotel/_U, kog2/_N), nie na pełnej galerii. Testy `silnik/testy_odd.js` 20/20 (przed ostatnim wygładzeniem naczyń).

## Zostaje
1. Płat dolny lewy (883 cm³) wyraźnie większy od górnego (498); Bochenek: „mniej więcej tej samej wielkości”. Wynika ze szczeliny poprowadzonej wg żeber w tej klatce piersiowej.
2. Płuca większe niż w książce (ok. 1,5 i 1,7 l wobec 740 i 870 cm³) – wypełniają klatkę modelu.
3. Brzeg dolny przy kręgosłupie 1–2 cm nad wyrostkiem kolczystym Th10; w linii przymostkowej prawej o 2 mm nad chrząstką VI.
4. Wnęka lewa ma wąską szparę w łatce, korzeń płuca ciemne obwódki na końcach naczyń; brzegi zrazików i przegród międzyzrazikowych lekko poszarpane.
5. Gałąź oskrzelowa przednia lewa kończy się ok. 1 cm od tchawicy, nie dochodzi do oskrzela (dane z tetnice/klatka.json).
6. Prawdziwego telefonu nie sprawdzano (tylko emulacja).

## Przebudowa
`bash cache/ko/bud.sh --od-nowa` (ok. 1 min; bez `--od-nowa` 25 s), potem `python3 lib/odd.py sklej`. Miary: `python3 cache/ko/miara.py`, `miara2.py`, `w_seg.py`, `obj.py`; galeria: `python3 cache/ko/galeria.py 3 [id…]`. Kopia sprzed kontroli: cache/kopia_ko.
