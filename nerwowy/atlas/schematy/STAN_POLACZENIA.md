# Schematy połączeń, splot szyjny i obieg: stan pracy

Paczki: `p-slupy-jader` (39), `p-splot-szyjny` (6), `p-komora-trzecia-polaczenia` (7). Stan każdej: `node zeszyt.mjs <paczka> --po 0`.

## Nowy wygląd: plansza dróg (projekt na trzech schematach, czeka na ocenę)

Ten sam zapis (`uklad`, `polaczenia`, `karty`) rysuje się na podkładzie anatomicznym, gdy schemat ma pole `plansza`. Bez niego wygląd zostaje po staremu. Obrazy: `_robocze/polaczenia-przed-po.png`, `polaczenia-noc.png`, `polaczenia-proba.png` (trzy inne schematy próbnie, tylko ze wskazanym podkładem; w `s/` nietknięte).

- **Podkłady** (`malarz/drogi.py`, z wolumenu Allen Human Reference Atlas – 3D, CC BY 4.0; rdzeń kręgowy dorysowany): `tyl` – półkule przecięte czołowo, przed nimi cały pień od tyłu; `pien` – sam pień od tyłu; `bok` – mózgowie przecięte pośrodku; `pien-bok` – zbliżenie międzymózgowia i pnia. `kadr: [z dołu, z góry]` wycina fragment z zanikającym brzegiem.
- **Jedna tabela miejsc** (`rdzen/plansze.js`): każda struktura ma punkt w mm (x od linii pośrodkowej, y do przodu, z w górę), a podkład jest tylko rzutem. Struktury z wolumenu mają prawdziwy obrys (`plytki/wolumen/kotwice.js`), jądra pnia są wpisane ręcznie w `RECZNE`, przebiegi dróg w `TORY` (x ujemne = po skrzyżowaniu; `pas: 1` = pęczek, do którego drogi dołączają po drodze). Długie połączenia bez nazwy biegną osią pnia (`OS`).
- **Rysunek** (`rdzen/rodziny/plansza.js`): wstęgi o grubości z `x1`–`x4`, komórka na początku, zakończenie na końcu, linia pośrodkowa i blada druga strona przy skrzyżowaniu, przekrój rdzenia na dole; węzeł, który sam jest drogą, staje się nazwą na wstędze. Nazwy same szukają miejsca.
- **Wyjątki w schemacie:** `gdzie: { id: [x, y, z] }`, `strona: { id: 1 }`, `kadr`, `[obie]` przy połączeniu.
- **Gdy brakuje miejsca struktury,** schemat nie powstaje, a komunikat podaje jej identyfikator.
- **Czego jeszcze nie ma:** `ramki` (całość z częściami) i `obieg` na planszy; schematy, które ich używają, muszą na razie zostać po staremu. Rdzeń na podkładach z boku nie ma przekroju.

Z opisem sprawdzone: skrzyżowanie brzuszne nakrywki dla drogi czerwienno-rdzeniowej (t. IV, s. 110, 247), skrzyżowanie drogi piramidowej bocznej (s. 107–108), położenie pęczka podłużnego przyśrodkowego względem jąder i obustronne włókna przedsionkowe (s. 248–250), jądro międzykonarowe, pole nakrywkowe brzuszne, jądra szwu i nakrywki (s. 167, 243–247), pęczki podwzgórza (s. 292–293). **Z wiedzy ogólnej:** wszystkie milimetry jąder wpisanych ręcznie, dokładne tory dróg w półkulach i w pniu, miejsce „układu limbicznego” (jeden punkt przy zakręcie obręczy), droga siatkowo-rdzeniowa pokazana tylko po tej samej stronie (książka: przyśrodkowa i boczna, boczna głównie skrzyżowana, s. 111), przedsionkowo-rdzeniowa tylko boczna, nieskrzyżowana (s. 112).

## Gotowe
- `p-slupy-jader`: **komplet** (39).
- `p-splot-szyjny`: **komplet** (6 – szyjny i krzyżowy jako splot z korzeniami; klatka piersiowa, sercowy, trzewny i podbrzuszny dolny jako schematy połączeń, bo to sploty bez korzeni).
- `p-komora-trzecia-polaczenia`: **komplet** (7).
- Regresja po zmianach wspólnego kodu (wszystkie 96 ówczesnych schematów): 96 ✓, jedna poprawka (przekrój rdzenia ucięty na telefonie). Schematy połączeń i obiegu sprawdzone ponownie po poprawce grotów.
- `s-slupy-jader`: pasy jako rysunek `narzad`, nie węzły. `s-uklad-pozapiramidowy`: bez przełącznika „po uszkodzeniu” (kod go nie ma).
- „Podział układu nerwowego”: na szerokim ekranie zwarty układ 2 × 2 (ośrodkowy, obwodowy, pas autonomiczny).

## Zmiany we wspólnym kodzie (opis zapisu: nagłówek `rdzen/rodziny/polaczenia.js`)
- `ramki` (także zagnieżdżone, nazwa z obwiednią), `#2` – ta sama struktura w drugim miejscu, `tabela: 1` (wąski ekran; `rdzen/ekran.js` czyta `skalaMin`), `ukladSzeroki`, rysunki komórek i tkanek nad napisem, `przer`, szersze szukanie miejsca na nazwę drogi.
- Karta w schematach połączeń i obiegu: osobno „Włókna biegną z / do” (obieg: „Dopływa z / Płynie do”). Przedtem pod „biegną do” stał początek kreski. `bezKoncow: 1` wyłącza te wiersze.
- `rdzen/wzorniki.js`: kółka `ciemna`, `rdzawa`.
- Węzeł `~klucz = napis` (sam podpis) i ` / ` jako łamanie wiersza w napisie węzła.
- Krótka kreska: punkt sterujący nie wychodzi poza końce (przedtem grot potrafił patrzeć w przeciwną stronę).
- Obieg: groty w kolorze odcinka (`[zyl]`, `[plyn2]`), drugi odcień płynu `plyn2`.
- `rdzen/rodziny/splot.js`: więcej miejsc i węższy wariant dla nazw pni i pęczków.
- `rdzen/ekran_przekroj.js`: ukryty podpis nie wychodzi nad płótno.

## Braki (kod)
- Nie ma: zarysów (mózgowie z boku, przekrój w tle), przełącznika dwóch stanów / wariantów (męska–żeńska, ciepło–zimno, trzy drogi dźwięku, dwie teorie śródchłonki), zamykania przewężenia palcem (płyn: „co puchnie”), stopniowego odsłaniania.
- W obiegu grubość rury i `[przer]` nie działają; cienką przerywaną linię daje dopiero barwa włókien (`[przyw przer x1]`).

## Nie sprawdzone
- Schematy nie mają widoku nocnego (kod go nie przełącza), więc nie ma czego oglądać.
- Ryciny otwierane tylko dla części schematów; dla splotu krzyżowego ryc. 50.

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
28. Konar środkowy: układ pęczków tylko z tekstu; górny → dolna, głęboki → górna część; wymiana włókien górny → głęboki cienką kreską.
29. Drogi odmóżdżkowe: włókna do jądra czerwiennego tylko z jądra zębatego; nieskrzyżowana nitka wstępująca podpisana „twór siatkowaty śródmózgowia”; siatkowa górna od konaru górnego przed skrzyżowaniem; pęczek haczykowaty z przeciwległego jądra wierzchu jako osobny węzeł.
30. Móżdżek – trzy części: płat tylny w starym, płat środkowy w nowym (nazewnictwo płatów nie jest powszechne); cienka kreska mostowo → stary.
31. Obwód kory móżdżku: źródła włókien kiciastych skrócone do „jądra mostu, rdzeń kręgowy”; duże komórki ziarniste hamują kłębuszki.
32. Ruchy gałki: dla mięśni skośnych książka nie nazywa działania głównego; ramiona pokazują złożenie góra/dół i przyśrodkowo/bocznie, obrót w napisie.
33. Nerwy w gałce: cienka nitka współczulna do mięśnia rzęskowego (s. 271); długie rzęskowe prowadzą współczulne wg s. 271.
34. Splot szyjny: uszny wielki i poprzeczny tylko z C3; nadobojczykowe C3–C4; przeponowy C3, C4 (podwójnie), C5.
35. Splot krzyżowy: sromowy S2–S4 wg ryc. 50 (przypis mówi o splocie sromowym „głównie z S4 i S5”); guziczny S4, S5, Co.
36. Splot sercowy: gałęzie błędnego i nerwy sercowe prowadzone do całego splotu; z niego do płucnego, wieńcowego i aortowego.
37. Splot trzewny: nerwy trzewne i lędźwiowe do całego splotu (nie do konkretnych zwojów); splot nerkowy bez osobnej nitki od nerwu najniższego.
38. Splot podbrzuszny dolny: obie płci na jednym rysunku; splot nasieniowodowy narysowany od sterczowego (dostaje też z pęcherzowego i samego splotu).
39. Komora trzecia: „wejście do wodociągu” jako osobny węzeł przed wodociągiem.
40. Krążenie płynu: otwory boczne komory czwartej do „jamy podpajęczynówkowej” bez wskazania zbiornika; kanał środkowy jako ślepa odnoga.
41. Odpływ żylny: żyły dolne tylko do zatoki poprzecznej; żyły móżdżku do zatoki prostej; zatoka skalista górna jako kreska jamista → esowata; spis dopływów zatok częściowo z rejestru (dawne wydanie, którego tu nie ma).
42. Ciecz wodnista: odpływ przez tęczówkę (krypty) tej samej grubości co główny, bo rury nie mają grubości.
43. Droga dźwięku: bez dróg przez powietrze jamy bębenkowej i przez kości czaszki oraz bez wielkości wychylenia strzemiączka.
44. Płyny błędnika: przychłonka narysowana od kanalika ślimaka przez schody bębenka do schodów przedsionka i zbiornika (tekst mówi o swobodnym rozchodzeniu się, kierunek przyjęty umownie); teoria promienista linią przerywaną.
45. Skóra: włókna autonomiczne do splotu żylnego i gruczołów potowych; „w cieple / w zimnie” jako same podpisy; naskórek tylko przez pętle brodawek.

## Następny krok
- Dozwolone rodziny z kolejki skończone (`dane/kolejka.json` ma poza nimi tylko Drogi, Przekroje, Przekroje narządu i Mapę skóry).
