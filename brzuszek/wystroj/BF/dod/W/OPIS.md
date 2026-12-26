# Dodatek W – Wiaderko, strona pytania i całość strony

Pomysł w jednym zdaniu: **każdy dział pytań to roślina** – gwiozda z narządem jest kwiatem, z niej schodzi łodyga, a każde pytanie to listek na tej łodydze.

## Co jest i gdzie
| Miejsce | Co widać | Kod |
|---|---|---|
| Lista pytań | gwiozda z narządem przy nagłówku działu (płatek = pytanie), łodyga wzdłuż karty kończąca się na ostatnim listku, stany jako listki: obrys / bursztyn / zieleń z ptaszkiem | `wGw`, `wDor`, `wLod`, `bzDot`; `.w-ini`, `.w-st`, `.w-d` |
| Pasek postępu | rozwinięta gwiozda: ząbek = pytanie (na telefonie dwa), opanowane są nacięte | `wPas`; `.bzp .bar` |
| Drobiazgi listy | znaczek „analogiczne” z bliźniaczym listkiem, zakładka na „Wróć tam, gdzie skończyłeś”, małe gwiozdy w bocznym spisie, tekst „Do tego 9 pytań analogicznych, które nie padły w bazie, ale odpowiadają tym, które padały” | `WAN`, `.bzlast:after`, `.w-toc`, `latki.py` |
| Strona pytania | gwiozda działu z narządem, którego dotyczy to pytanie; „Przeczytaj w Bochenku” na koronkowej serwetce; numery i podpunkty jako listki; listki na rozgałęzieniach drzewek; pasek z przyciskami jak brzeg wiaderka z koronką; na końcu pagina „pytanie 6 z 17” | `wyPyt`, `wMini`, `wFol`; `.rd`, `.bzt`, `.w-kr`, `.w-fol` |
| Cały dział | duża gwiozda na środku ekranu robi obrót i rozwija trzy wstęgi „umiem cały dział”; na liście i w nagłówku pytań gwiozda ze wstęgami, licznik na wstędze | `nagroda` (opakowana), `.nag.w-cd`, `.w-cal` |
| Całe Wiaderko | na plakacie zakwita paproć i kwiaty w wiaderku; dyplom na cały ekran „Umiem całe wiaderko” (do zrzutu i pokazania); wraca pod przyciskiem „Pokaż dyplom” | `wKwit`, `wDyp`, `.w-dyp`, `.w-dyb` |
| Przejścia | następne pytanie wchodzi z prawej, poprzednie z lewej; w obrębie działu gwiozda zostaje i tylko zmienia wielkość, a kartka z narządem otwiera się, gdy narząd jest inny | `bazum`, `page2` (opakowane); `.w-dal`, `.w-cof`, `.w-ta`, `.w-tn` |
| Całość | gwiozda w oknie wyboru języka, stopka z gałązkami, komunikat jako wstążka, puste wiaderko przy pustym wyszukiwaniu, plakat „Listy nazw” (gdy nie ma dodatku L) i zapasowy dla widoków bez kompozycji, w logo listek zamiast okrągłej kropki (wyglądała jak oko) | `langBox`, `colo`, `.toast`, `wWiad`, `WY.S.lista`, `WY.S.og` |
| Usunięte | cały kod starych roślin (`ART`, `COMP`, `wyPlan`, `wyComp` i ich style): nic go już nie używa, a układały się tam przypadkowe twarze | koniec `latki.py` (`wytnij`) |

## Pliki
`kod.js` i `styl.css` **powstają automatycznie** – nie edytować. Źródła: `src/1_lista.js`, `2_opanowane.js`, `3_drobne.js`, `4_calosc.js`, `src/styl.css`; motywy i koronki: `gen/`.
- Złożenie wszystkiego: `dod/W/narz/bud.sh N L W` (najpierw `zrob.py`, potem `zloz.py`). Samo `python3 zloz.py N L W` też działa, jeśli źródła się nie zmieniły. **W musi być ostatnie**, bo wycina stary kod po poprawkach N i L.
- Motywy: `gen/m_*.py` → `python3 dod/W/gen/run.py m_wnacz,m_wdno,m_wwst,m_wpkw` → `gen/motywy_w.json`; na stronę idą w zapisie zwartym.

## Jak rozwinąć
- **Nowe pytanie**: nic nie trzeba; narząd dobiera się z nazwy pytania (`WQM` – wzorce, `WQD` – które wzorce w którym dziale).
- **Nowy dział**: dostaje gwiozdę od razu (żołądek albo nerka); własny narząd dopisuje się w `WDZ`.
- **Inny widok z plakatem**: kompozycja w `WY.S[...]` i nazwa w `wyScene`.

## Sprawdzone
Szerokości 320, 390, 430, 820, 1180, 1280, 1440 bez przewijania w bok; na stronie pytania napisy i przyciski są dokładnie tam, gdzie w obecnej stronie (na liście: nagłówki działów odsunięte o gwiozdę, zmienione jedno zdanie na plakacie, a przy 390 px w 3 wierszach „analogicznych” strony schodzą do drugiej linii). Żadna gwiozda nie wchodzi pod tekst (wszystkie pytania, 4 szerokości, oba języki). Przeklikanie całej strony w Chromium i w silniku Safari (WebKit): 82 z 82 punktów, konsola czysta. Ograniczony ruch i druk w porządku. Nagrody i dyplom: 60 klatek/s przy 4-krotnym spowolnieniu.
Narzędzia: `narz/test.js` (przeklikanie), `uklad.js`, `mut.js`, `mapa.js` (pytanie → narząd), `gwiozdy.js`, `nag.js`, `dyp.js`, `czas2.js`, `plyn_nag.js`; `WK=1 bash ../C/pw/wk.sh dod/W/narz/test.js` uruchamia to samo w WebKit.

## Świadomie nie ruszałem
Danych, zapisu postępu, tras i nazw przycisków. Nie sprawdzone na prawdziwym iPhonie.
