# GRA-BUDOWA-6 (jelita)
02:26 start: przeczytane zasady, dziennik B3, książka s. 335–346; kopia gra_b6
02:35 wszystkie trzy miejsca stoją w budowie próbnej (cache/pt/b6), wejścia i skrypt b6_wpnij.py działają; pierwsze zrzuty obejrzane
02:39 bot: polip 120/122 s, naczynie 106/187 s, sploty utknięcie w pętli żyły (poprawiam); spacer obejrzany, idzie dopracowanie wyglądu
02:44 bot przechodzi wszystkie trzy w obie strony; cienie pod bryłami, wejścia dopasowane do ściany, stropy i żyły poprawione
02:51 nowe pierwsze widoki okrężnicy i splotu, schody w dół przed polipem; bot 120–163 s w obie strony; budżet do 191 tys. trójkątów, 35 rysowań
02:55 wejścia klatka po klatce: okrężnica i odbyt w porządku; lakteal leży w osi kosmka, więc wejście przenoszę ze ściany (nabłonka) na sam lakteal
02:56 wejście do lakteala: maskotka podpływa do naczynia w osi kosmka i wchodzi przez jego ścianę; wyjście wraca w to samo miejsce
03:00 nowe pliki skopiowane do gra/ (niewpięte); próba wpięcia na czystej kopii: 16 z 16, drugi raz bez zmian

## Co jest gotowe (pliki leżą w gra/, jeszcze NIEWPIĘTE)
`swiat/naczynie-mleczowe.js`, `swiat/polip-i-uchylek.js`, `swiat/sploty-odbytu.js`, `swiat/nowe-6.js` (rejestr), `swiat/nowe-6-klocki.js`, `tresc/podpisy_B6.json`, `narzedzia/b6_*`. Budowa do obejrzenia: `cache/pt/b6/calosc2.html`; zrzuty: `gra_b6/podglad/pt/p14.jpg` (wszystkie trzy), `sp_*.jpg` (spacer, starsza wersja), wejścia: `gra_b6/podglad/prz/e_*.jpg`.

## WPIĘCIE
`python3 gra/narzedzia/b6_wpnij.py gra` → `trasa_licz2.mjs` → `n1_domy.py` → `tematy_licz.mjs --2` → budowa. Na świeżej kopii gra/ razem z b4_wpnij.py: 16 z 16, drugi raz nic nie zmienia, gra się buduje, bot przechodzi. Z b5_wpnij.py nie próbowane (porównałem tylko teksty, nie nachodzą na siebie).
Skrypt zmienia: mikro.js, kosmek-wnetrze.js, okreznica.js, kanal-odbytu.js, gra.js (skok z mapy; pole `R` w wejściu = odległość od osi, żeby wejście mogło leżeć na strukturze w środku), nauka.js (`bezPradu`: bez przyspieszania na pustych odcinkach), panel/dane.js, n1_domy.py, podpisy.json, struktury_kart.json. Pola `kraina` w kartach nie ruszałem.

## Miejsca
| miejsce | skala, długość | wejście → wyjście | w co się gra | kuleczki |
|---|---|---|---|---|
| naczynie-mleczowe | 0,8 µm, 384 | kosmek-wnetrze s 66, wprost na lakteal w osi kosmka → „Wróć do wnętrza kosmka” | co 6 s skurcz mięśniówki niesie z chylomikronami; stopnie, wały komórek mięśniowych, przecisk u nasady kosmka i przez blaszkę mięśniową | k-jc-kosmek-naczynia s 64, k-jc-blaszka s 253 |
| polip-i-uchylek | 0,3 mm, 356 | okrężnica zstępująca u .655 → „Wróć do zdrowej okrężnicy” | zejście progami, skoki po małych polipach, 10 stopni na duży polip, fala co 12 s ku szyi uchyłka, przecisk, wspinaczka po grudkach | k-d-rak s 177, k-d-uchylki s 334 |
| sploty-odbytu | 0,1 mm, 352 | kanał odbytu mm 8,2 → „Wróć do kanału odbytu” | slalom między pętlami żył, przeskoki, co 11 s rośnie ciśnienie i przejście się zwęża, przecisk między zwieraczami | k-d-slupy s 117, k-d-odbytnica s 182 |

## Książka
- Rozdz. 15 NIE mówi o figurach podziału ani o coraz bardziej nierównym nabłonku w polipie, więc tego nie ma; polip to rozrośnięty nabłonek z ujściami gruczołów (s. 343). Zastawek w naczyniu chłonnym też nie opisuje – nie ma ich.
- Wymyślone na potrzeby gry: grzybkowaty kształt małych polipów, przezroczystość ścian, położenie polipa blisko uchyłka, przestrzeń do chodzenia między żyłami. „Szyja uchyłka” to nazwa opisowa, w książce jej nie ma.

## Sprawdzone
- Bot tam/z powrotem: 109/190 s, 120/123 s, 157/164 s; nie utknął.
- Zderzenia: naczynie 1 próg na 19 680 prób; polip 1 blokada i 3 progi na 22 728; sploty 2 blokady, 1 próg i 206 „przenikań” na 18 736 – wszystkie 80 wypisanych miejsc to próby zaczęte wewnątrz zamkniętej żyły (maskotka z niej wychodzi, w żadnym nie wchodzi).
- Budżet: telefon do 177 tys. trójkątów, tablet do 191 tys., do 44 rysowań (44 w okrężnicy przy wejściu, w nowych miejscach do 31). Prawdziwego telefonu nie było.

## Wątpliwości
- Bot potrzebuje 2–3 minut; czy człowiekowi wyjdzie 5–7 minut, nie wiadomo. Najkrótsze jest naczynie mleczowe.
- Na stopniach polipa trafiają się jasne, kanciaste odblaski.
- Wchodząc do lakteala, przez ułamek sekundy widać jego kremową ścianę z bliska.
- Podpisy sprawdzone z tekstem Junqueiry; na zrzutach widziałem tylko część.
03:03 BUDOWA-6 GOTOWA
