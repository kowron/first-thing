# POK-watroba – wątroba, drogi żółciowe, trzustka, śledziona
> Uwaga (POPRAWKI-watroba): rozdział „Śledziona” JEST w t. V s. 89–106; dział zrobiono od nowa, lista zmian w USTALENIA.md.

## Co jest
- `pok_dane/watroba.json`: 152 pozycji z opisami, odsyłaczami i stronami; unaczynienie przy 17 pozycjach (przy każdym narządzie). Skrypty: `pok_src/watroba_drzewo.py` + `pok_src/watroba_bo.py`.
- `pok/watroba.json` + paczki `pok-watroba` (p 1–2) i `pok-watroba-2` (modele, struktury drobne): 74 900 trójkątów, 343 KB, widoczne od razu 11 736. Każda pozycja ma miejsce na modelu (152/152).
- `pok/tor_watroba.json`: 8 torów światła (przewody żółciowe, pęcherzyk, oba przewody trzustki), styki 0,0 mm.
- `pok_dane/naczynia_braki.json`: dopisane dwie tętnice wątrobowe dodatkowe (t. III s. 319).

## Jak odtworzyć
`python3 pok_src/watroba_drzewo.py` → `python3 pok_src/watroba.py --od-nowa` (ok. 2 min, puszczać w tle) → `python3 pok_src/wt_tor.py` → `python3 lib/pok.py sklej` → `python3 lib/pok.py sprawdz watroba`.
Po zmianie samej części: `watroba.py 1` (wątroba), `2` (drogi żółciowe), `3` (trzustka, śledziona, modele), `4` (struktury drobne; liczą się też same po 1–3).

## Sprawdzone
- Wymiary: wątroba 1343 cm³, pęcherzyk ok. 10 × 3,4 cm, przewód żółciowy wspólny 77 mm (książka ok. 7 cm), wątrobowy 28 mm (2–6 cm), pęcherzykowy 33 mm (ok. 4 cm), trzustka 58 cm³.
- Galeria wszystkich 152 pozycji na komputerze (noc) obejrzana na arkuszach; potem poprawione i obejrzane ponownie: powierzchnia górna, więzadła, przyczep sieci mniejszej, fałd szyjki, barwa żył wrotnych dodatkowych.
- Telefon: 12 widoków w dzień i 8 w nocy; tablet 10 w nocy. Unaczynienie w panelu: wątroba, trzustka (tętnice i żyły), pęcherzyk i śledziona (tętnice).
- `lib/pok.py sprawdz watroba`: 3 uwagi, wszystkie to odsyłacze do pozycji regionu `otrzewna`, którego jeszcze nie ma.
- NIE sprawdzone: prawdziwy telefon (tylko przeglądarka bez karty graficznej), pełna galeria w trybie dziennym, żyły pęcherzyka i śledziony w panelu.

## Do zrobienia przez innych
1. **SILNIK-P, ważne:** wybór pozycji, której cała geometria leży w niedoczytanej paczce, zostawia stary obraz, a karta już pokazuje nową pozycję. Powtarza się na ekranie telefonu: `pick('p-w-zyly-wrotne-dodatkowe')`, potem `pick('p-zr-zrazik')`. Przyczyna: `wybierzO` w `odd.js` ustawia `czekaO` i wraca, a `dociagnij()` rusza dopiero przy ruchu kadru. Samo `zadanie()` nie pomaga; `dociagnij()` zaraz po wyborze pomaga (sprawdzone z zewnątrz, pliku nie zmieniałem). Dotyczy każdego regionu z paczką `-2`.
2. **SILNIK-P, drobne:** `lib/pok.py sklej` bierze `pok/tor_*.json` za region (nie psuje wyniku, ale wypisuje `tor_watroba` wśród regionów). Kropki w spisie części przy żyłach dorzecza wrotnego są niebieskie, a na modelu morskie. „Dno” z Łaciny (fundus pęcherzyka) łączy się z dnem żołądka zamiast z `p-pz-dno`.
3. **otrzewna:** założyć id `p-wiezadlo-watrobno-dwunastnicze`, `p-siec-mniejsza`, `p-zachylek-sledzionowy`.

## Wątpliwości
- **Położenie umowne** (książka podaje istnienie i okolicę, nie miejsce co do milimetra): pozycje oznaczone tak w liście niżej. Liczba i dokładny przebieg bruzd, żył wrotnych dodatkowych, naczyń zbaczających, gruczołów i przewodów śluzówki są moim rysunkiem według opisu.
- Granice odcinków rzutu bocznego (płuco ok. z 1118, opłucna ok. z 1061) wzięte z modelu ciała, nie z książki.
- Szczelina boczna lewa: książka mówi tylko, że bywa i że częstsza jest prawa.
- Żyła Burowa: górny odcinek poprowadzony wzdłuż istniejących żył przypępkowych atlasu.
- **Śledziona:** opracowana ze wzmianek w t. III (176–177, 180, 210, 229–231, 340) i z t. V. Rozdziału o samej śledzionie nie znalazłem w dostępnych tekstach (t. III s. 10–347, t. IV, t. V s. 160–545; szukanie w tekście z rozpoznawania) – lista jej części może być niepełna.
- Strona 308 t. III nie ma tekstu z rozpoznawania; ryc. 197 odczytana ze skanu.
- Nazwy angielskie z tyldą to własne tłumaczenia (brak w FIPAT).

## Lista kontrolna: struktura – strona – stan
Strony bez numeru tomu: t. III. Tom V bez dopisku: naczynia.

| struktura | strona | stan |
|---|---|---|
| wątroba – hepar | 299–323 | jest: bryła/łatka |
| · powierzchnia górna – facies superior | 301–302 | jest: bryła/łatka |
| · · wycisk sercowy – impressio cardiaca | 301–302 | jest: bryła/łatka |
| · · bruzdy przeponowe | 302 | jest: bryła/łatka, położenie umowne |
| · · bruzdy żebrowe | 302 | jest: bryła/łatka, położenie umowne |
| · · pole wątrobowe nadpępcza | 311–312 | jest: bryła/łatka, położenie umowne |
| · powierzchnia dolna – facies inferior | 302–306 | jest: bryła/łatka |
| · · bruzdy w kształcie litery H | 302–304 | jest: grupa (z części) |
| · · · dół strzałkowy lewy – fossa sagittalis sinistra | 302–303 | jest: grupa (z części) |
| · · · · dół żyły pępkowej – fossa venae umbilicalis | 302 | jest: bryła/łatka |
| · · · · dół przewodu żylnego – fossa ductus venosi | 302 | jest: bryła/łatka |
| · · · doły strzałkowe prawe – fossae sagittales dextrae | 303 | jest: grupa (z części) |
| · · · · dół pęcherzyka żółciowego – fossa vesicae felleae | 303 | jest: bryła/łatka |
| · · · · dół żyły głównej – fossa venae cavae | 303 | jest: bryła/łatka |
| · · · · · więzadło żyły głównej – lig. venae cavae | 303 | jest: bryła/łatka, położenie umowne |
| · · · wnęka (wrota) wątroby – porta hepatis s. hilus hepatis | 303–304 | jest: bryła/łatka |
| · · · · żyła wrotna – v. portae | 304, 319; V 536–540 | jest: rura |
| · · · · tętnica wątrobowa właściwa – a. hepatica propria | 304, 319; V 376 | jest: rura |
| · · wyciski – impressiones | 304–306 | jest: grupa (z części) |
| · · · wycisk przełykowy – impressio oesophagea | 305 | jest: bryła/łatka |
| · · · wycisk żołądkowy – impressio gastrica | 305 | jest: bryła/łatka |
| · · · wycisk odźwiernikowy – impressio pylorica | 305 | jest: bryła/łatka |
| · · · wycisk dwunastniczy – impressio duodenalis | 305 | jest: bryła/łatka |
| · · · wycisk okrężniczy – impressio colica | 305 | jest: bryła/łatka |
| · · · wycisk nerkowy – impressio renalis | 305 | jest: bryła/łatka |
| · · · wycisk nadnerczowy – impressio suprarenalis | 305–306 | jest: bryła/łatka |
| · · · grzebień między wyciskiem okrężniczym a nerkowym – crista colicorenalis | 306 | jest: linia |
| · · guz sieciowy – tuber omentale | 306 | jest: bryła/łatka |
| · powierzchnia tylna – facies posterior | 306 | jest: bryła/łatka |
| · miejsca bez otrzewnej | 309–310 | jest: bryła/łatka |
| · brzegi wątroby | 301–302, 306 | jest: grupa (z części) |
| · · brzeg przedni – margo anterior | 302, 311 | jest: linia |
| · · · wcięcie pępkowe – incisura umbilicalis | 302 | jest: punkt |
| · · · wcięcie pęcherzyka żółciowego – incisura vesicae felleae | 302 | jest: punkt |
| · · brzeg tylny – margo posterior | 301, 306 | jest: linia |
| · płaty wątroby | 306–309 | jest: grupa (z części) |
| · · płat prawy – lobus hepatis dexter | 307 | jest: bryła/łatka |
| · · płat lewy – lobus hepatis sinister | 307 | jest: bryła/łatka |
| · · · przyczepek włóknisty – appendix fibrosa | 307 | jest: bryła/łatka |
| · · · · naczynia zbaczające wątroby – vasa aberrantia hepatis | 307, 318, 330 | jest: rura, model powiększony, położenie umowne |
| · · płat czworoboczny – lobus quadratus | 307 | jest: bryła/łatka |
| · · płat ogoniasty – lobus caudatus s. Spigeli | 307 | jest: bryła/łatka |
| · · · wyrostek ogoniasty – processus caudatus | 307 | jest: bryła/łatka |
| · · · wyrostek brodawkowy – processus papillaris | 307 | jest: bryła/łatka |
| · · szczeliny boczne – fissurae laterales | 307–309 | jest: bryła/łatka, położenie umowne |
| · więzadła wątroby | 309–310 | jest: grupa (z części) |
| · · więzadło sierpowate wątroby – lig. falciforme hepatis | 309 | jest: bryła/łatka |
| · · · żyły przypępkowe – vv. parumbilicales | 320; V 542–543 | jest: rura |
| · · więzadło obłe wątroby – lig. teres hepatis | 302, 309 | jest: bryła/łatka |
| · · więzadło przewodu żylnego – lig. venosum s. Arantii | 302 | jest: bryła/łatka |
| · · więzadło wieńcowe wątroby – lig. coronarium hepatis | 309 | jest: bryła/łatka |
| · · · więzadło wątrobno-przeponowe – lig. hepatophrenicum | 309 | jest: bryła/łatka |
| · · · więzadło wątrobno-nerkowe – lig. hepatorenale | 309 | jest: bryła/łatka |
| · · · więzadło trójkątne prawe – lig. triangulare dextrum | 309 | jest: bryła/łatka |
| · · · więzadło trójkątne lewe – lig. triangulare sinistrum | 309 | jest: bryła/łatka |
| · · przyczep sieci mniejszej | 303, 309–310 | jest: linia |
| · torebka Glissona – capsula Glissoni | 306 | jest: bryła/łatka |
| · rozgałęzienia naczyń w wątrobie | 304, 318–321 | jest: bryła/łatka |
| · · gałęzie żyły wrotnej | 304, 319–320 | jest: rura |
| · · gałęzie tętnicy wątrobowej | 304, 319; V 379 | jest: rura |
| · · żyły wątrobowe z dopływami – vv. hepaticae | 321; V 529 | jest: rura |
| · · płaszczyzna podziału na część prawą i lewą | 304 | jest: bryła/łatka |
| · · żyły wrotne dodatkowe | 320 | jest: grupa (z części) |
| · · · żyły żołądkowo-wątrobowe | 320 | jest: rura, położenie umowne |
| · · · żyły przeponowe wątroby | 320 | jest: rura, położenie umowne |
| · · · żyły pęcherzykowe głębokie | 320, 326, 333 | jest: rura, położenie umowne |
| · · · żyła Burowa | 320 | jest: rura, położenie umowne |
| · zrazik wątroby – lobulus hepatis | 314–318 | jest: bryła/łatka, model powiększony |
| · · żyła śródzrazikowa – v. intralobularis s. centralis | 315 | jest: rura, model powiększony |
| · · żyła podzrazikowa – v. sublobularis | 315, 321 | jest: rura, model powiększony |
| · · żyła międzyzrazikowa – v. interlobularis | 314–315 | jest: rura, model powiększony |
| · · tętnica międzyzrazikowa – a. interlobularis | 314–315 | jest: rura, model powiększony |
| · · przewód żółciowy międzyzrazikowy – ductus biliferi | 317–318, 323 | jest: rura, model powiększony |
| · · tkanka międzyzrazikowa | 306, 314 | jest: bryła/łatka, model powiększony |
| · · naczynia włosowate zrazika | 315–316 | jest: bryła/łatka, model powiększony |
| · · beleczki wątrobowe | 316–317 | jest: bryła/łatka, model powiększony |
| · · kanaliki żółciowe | 317, 323 | jest: bryła/łatka, model powiększony |
| · · przewody początkowe (wstawki) żółciowe | 318 | jest: rura, model powiększony |
| · · komórki Browicza-Kupffera | 316, 318 | jest: bryła/łatka, model powiększony |
| · rzut wątroby na ścianę ciała | 311–312 | jest: grupa (z części) |
| · · trójkąt rzutu wątroby na przednią ścianę | 312 | jest: linia, położenie umowne |
| · · odcinek przeponowy rzutu bocznego | 312 | jest: bryła/łatka, położenie umowne |
| · · odcinek opłucnowy rzutu bocznego | 312 | jest: bryła/łatka, położenie umowne |
| · · odcinek płucny rzutu bocznego | 312 | jest: bryła/łatka, położenie umowne |
| drogi żółciowe | 317–318, 323–334 | jest: grupa (z części) |
| · drogi żółciowe wewnątrzwątrobowe | 317–318, 323 | jest: rura |
| · gałąź prawa przewodu wątrobowego | 304, 323–324 | jest: bryła/łatka |
| · gałąź lewa przewodu wątrobowego | 304, 323–324 | jest: bryła/łatka |
| · przewód wątrobowy – ductus hepaticus | 304, 323–324 | jest: bryła/łatka |
| · przewód pęcherzykowy – ductus cysticus | 329–330 | jest: rura |
| · · zastawka wężownicowata – valvula spiralis | 330 | jest: bryła/łatka |
| · przewód żółciowy wspólny – ductus choledochus | 324–325 | jest: rura |
| · · część naddwunastnicza | 324–325 | jest: bryła/łatka |
| · · część zadwunastnicza | 325 | jest: bryła/łatka |
| · · część trzustkowa | 325 | jest: bryła/łatka |
| · · część śródścienna | 325 | jest: bryła/łatka |
| · · uchyłek Vatera | 252, 325 | jest: bryła/łatka |
| · · zwieracz Oddiego – sphincter Oddi | 332 | jest: bryła/łatka |
| · · fałdy podłużne przewodu żółciowego wspólnego | 331 | jest: bryła/łatka, położenie umowne |
| · · gruczoły przewodów żółciowych | 331 | jest: bryła/łatka, model powiększony, położenie umowne |
| · pęcherzyk żółciowy – vesica fellea | 325–333 | jest: bryła/łatka |
| · · dno – fundus | 326 | jest: bryła/łatka |
| · · trzon – corpus | 326–327 | jest: bryła/łatka |
| · · szyjka – collum | 327 | jest: bryła/łatka |
| · · · wypuklenie szyjki | 327 | jest: bryła/łatka, położenie umowne |
| · · · fałd szyjki pęcherzyka | 327 | jest: bryła/łatka |
| · · · węzeł chłonny pęcherzykowy | 327, 334 | jest: bryła/łatka |
| · · tętnica pęcherzykowa – a. cystica | 333; V 376, 378 | jest: rura |
| · · ściana pęcherzyka | 330–331 | jest: grupa (z części) |
| · · · błona śluzowa – tunica mucosa | 330–331 | jest: bryła/łatka |
| · · · błona mięśniowa – tunica muscularis | 331 | jest: bryła/łatka |
| · · · błona surowicza – tunica serosa | 326, 328, 331 | jest: bryła/łatka |
| · · · głębokie przewody błony śluzowej | 331 | jest: bryła/łatka, model powiększony, położenie umowne |
| · · kąt wątrobno-pęcherzykowy | 328 | jest: linia, położenie umowne |
| · · punkt pęcherzyka żółciowego | 312, 328 | jest: punkt |
| trzustka – pancreas | 334–347 | jest: bryła/łatka |
| · głowa trzustki – caput pancreatis | 336, 339 | jest: bryła/łatka |
| · · wcięcie trzustki – incisura pancreatis | 336 | jest: linia |
| · · wyrostek haczykowaty – processus uncinatus | 336–337 | jest: bryła/łatka |
| · szyjka (cieśń) trzustki – collum s. isthmus pancreatis | 336, 339 | jest: bryła/łatka |
| · trzon trzustki – corpus pancreatis | 336, 339–340 | jest: bryła/łatka |
| · · powierzchnia przednia trzonu – facies anterior | 336, 339 | jest: bryła/łatka |
| · · powierzchnia tylna trzonu – facies posterior | 336, 340 | jest: bryła/łatka |
| · · powierzchnia dolna trzonu – facies inferior | 336, 339 | jest: bryła/łatka |
| · · brzeg górny – margo superior | 336, 340 | jest: linia |
| · · brzeg przedni – margo anterior | 336, 340 | jest: linia |
| · · brzeg dolny – margo inferior | 336, 340 | jest: linia |
| · · guz sieciowy – tuber omentale | 336 | jest: bryła/łatka |
| · ogon trzustki – cauda pancreatis | 336–340 | jest: bryła/łatka |
| · bruzda tętnicy śledzionowej | 337 | jest: bryła/łatka |
| · bruzda żyły śledzionowej | 337 | jest: bryła/łatka |
| · przewody trzustki | 340–342 | jest: grupa (z części) |
| · · przewód trzustkowy – ductus pancreaticus s. Wirsungi | 341 | jest: rura |
| · · · dopływy przewodu trzustkowego | 341 | jest: rura |
| · · · zwieracz przewodu trzustkowego | 341 | jest: bryła/łatka |
| · · przewód trzustkowy dodatkowy – ductus pancreaticus accessorius s. Santorini | 341–342 | jest: rura |
| · miąższ trzustki | 343–346 | jest: grupa (z części), model powiększony |
| · · pęcherzyki wydzielnicze | 343–345 | jest: bryła/łatka, model powiększony |
| · · wstawki | 343 | jest: bryła/łatka, model powiększony |
| · · wysepki Langerhansa | 345–346 | jest: bryła/łatka, model powiększony |
| · · komórki śródpęcherzykowe | 344–345 | jest: bryła/łatka, model powiększony |
| · blaszka Treitza | 338 | jest: bryła/łatka, położenie umowne |
| · rzut ujścia przewodu trzustkowego | 341 | jest: punkt |
| śledziona – lien | 176–177, 180, 210 | jest: bryła/łatka |
| · powierzchnia przeponowa | 176–177 | jest: bryła/łatka |
| · wnęka śledziony | 176–177, 210 | jest: bryła/łatka |
| · pole styczne z żołądkiem | 229, 231 | jest: bryła/łatka |
| · powierzchnia nerkowa | 210; IV 186 | jest: bryła/łatka |
| · miejsce styku z ogonem trzustki | 340 | jest: bryła/łatka |
| · koniec dolny | 180, 210, 284 | jest: bryła/łatka |
| · brzeg przedni | 176 | jest: linia |
| · brzeg tylny | 177 | jest: linia |

### Nazwane w książce, bez własnej pozycji
| struktura | strona | gdzie jest / dlaczego nie |
|---|---|---|
| komórki Rougeta, zrąb kratkowy zrazika | 316 | w opisie naczyń włosowatych; za drobne na model tej skali |
| fałdy przestrzenne (szczeliny rozwojowe) | 307–309 | w opisie szczelin bocznych; od nich nie do odróżnienia |
| wątroby dodatkowe, wątroba gorsetowata | 309 | odmiany, w opisie płatów |
| krezka pęcherzyka (vesica mobilis) | 326, 328 | odmiana, w opisie błony surowiczej |
| trzustka dodatkowa, trzustka pierścieniowata | 336–337 | odmiany, w opisie wyrostka haczykowatego i głowy |
| tętnice wątrobowe dodatkowe (dolna, górna) | 319 | zgłoszone do `naczynia_braki.json` |
| więzadła wątrobno-dwunastnicze i wątrobno-żołądkowe | 303, 309–310 | region otrzewna; tu linia ich przyczepu na wątrobie |
| naczynia i węzły chłonne wątroby, dróg żółciowych, trzustki | 321–322, 334, 346 | w polu unaczynienia; narysowany tylko węzeł pęcherzykowy |
