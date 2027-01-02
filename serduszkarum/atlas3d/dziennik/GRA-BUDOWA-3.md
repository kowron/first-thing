# GRA-BUDOWA-3 – cztery nowe miejsca świata (23:14–23:59 UTC)

**Stan:** wnętrze enterocytu, splot Auerbacha, między kolonocytami, wyrostek od środka – wszystkie zbudowane, przechodzone botem w obie strony, z podpisami i wejściami. Nic nie zostało zamknięte.
Budowa do obejrzenia: `cache/pt/b3/calosc2.html` (gra z 23:15 UTC + te cztery miejsca, karty stare). Zrzuty: `gra_b3/podglad/pt/` (`por_tab.jpg` = nowe obok najlepszych istniejących, `sp_*.jpg` = spacer botem co 20–24 jednostki na telefonie, `p1_tab.jpg`, `p2_tab.jpg`), wejścia klatka po klatce: `gra_b3/podglad/prz/b3*.jpg`.

## Pliki (nowe, leżą już w gra/swiat/, nikt ich jeszcze nie importuje)
`enterocyt.js`, `splot-nerwowy.js`, `miedzy-kolonocytami.js`, `sciana-wyrostka.js`, `nowe-3-klocki.js` (wspólne bryły i wzory), `nowe-3.js` (rejestr). Korzystają z `nowe-1-klocki.js` i `nowe-2-klocki.js` grup 1 i 2 – te pliki muszą być w gra/swiat/ (są, zgodne z moją próbą).

## WPIĘCIE – jedno polecenie, najlepiej po skryptach grup 1 i 2
`python3 gra_b3/narzedzia/b3_wpnij.py gra` (sprawdzone razem ze skryptami grup 1 i 2 na świeżej kopii gra/: 11 z 11, gra się buduje, splot i wyrostek przechodzone; drugi raz nic nie robi; gdy stary tekst nie pasuje, wypisuje „RĘCZNIE”). Co robi:
1. `swiat/mikro.js`: `...nowe3` z `./nowe-3.js`.
2. Wejścia:
   - `swiat/czcze.js`: `{ id: 'enterocyt', n: 'rąbek szczoteczkowy enterocytu', mm: 130, th: .36, cel: 'enterocyt', przycisk: 'Wciśnij się między mikrokosmki', zasieg: 2.9 }`
   - `swiat/krypta-jelitowa.js`: `{ id: 'nerw', n: 'nerw biegnący do mięśniówki', s: 36, th: -1.0, cel: 'splot-nerwowy', przycisk: 'Idź wzdłuż nerwu do mięśniówki', zasieg: 2.8 }`
   - `swiat/okreznica.js` (okrężnica zstępująca): `{ id: 'miedzy-komorki', n: 'szczelina między kolonocytami', u: .46, th: .05, cel: 'miedzy-kolonocytami', przycisk: 'Wciśnij się z wodą między komórki', zasieg: 2.9 }`
   - `swiat/wyrostek.js`: `{ id: 'krypta-w', n: 'krypta wyrostka między grudkami', mm: 45.4, th: .12, cel: 'sciana-wyrostka', przycisk: 'Wejdź do krypty między grudkami', zasieg: 2.8 }`
3. `gra.js`: trzy zmiany takie same jak u grupy 2 (koniec, z którego wraca się do rodzica; skok do miejsca 2. stopnia; rodzic nie rysuje się w środku dziecka), do tego podgląd w tle bierze najbliższe wejście, a skok z mapy zna `splot-nerwowy`.
4. `tresc/podpisy.json`: 45 struktur `b3-*` i ich miejsca z `gra_b3/podpisy_B3.json`. Po puszczeniu podpisy_licz.mjs dopisać jeszcze raz: `node gra_b3/narzedzia/b3_podpisy.js wstaw gra/tresc/podpisy.json`.
5. **Ręcznie:** `gra_b3/struktury_kart_B3.json` → dopisać do `tresc2/struktury_kart.json` (co świeci przy której karcie).
Potem: `trasa_licz2.mjs`, `tematy_licz.mjs --2`, budowa.

## Spokojne miejsca na kuleczki (pole `spokojne` w modułach: s, promień) i karty
| świat | miejsce | s | temat z projektu → karta wpisana w module |
|---|---|---|---|
| enterocyt | prześwit u podstawy mikrokosmków | 84 | Trzy piętra powierzchni → k-jc-mikrokosmki; Glikokaliks → k-jc-cukry-bialka |
| | zatoka między zbiornikami siateczki | 194 | Tłuszcz: wejście i odbudowa → k-jc-tluszcze |
| | pod aparatem Golgiego | 240 | Chylomikron → k-jc-chylomikrony |
| | między włośniczką a lakteal | 382 | Dwie drogi z komórki → k-jc-dwie-drogi |
| splot-nerwowy | przy zwoju podśluzowym | 50 | Meissner a Auerbach → k-ogol-uklad-jelitowy |
| | kieszeń za pęczkiem mięśni | 191 | Dwie warstwy → **brak nowej karty** (stoi stara k-jc-miesniowa) |
| | w dużym zwoju | 283 | Kto rządzi perystaltyką → **brak nowej karty** (stoi stara k-jc-auerbach); Gdy splotu brakuje → k-ogol-hirschsprung |
| | pod błoną surowiczą | 424 | Wzdłuż przewodu → **brak nowej karty** (stoi stara k-ogol-miesniowka) |
| miedzy-kolonocytami | zatoczka pod połączeniami | 108 | Kolonocyt a enterocyt → k-d-kolonocyt-enterocyt |
| | poszerzenie między wypustkami | 180 | Sód pierwszy, woda druga → k-d-kolonocyt |
| | pod komórką kubkową | 262 | Gruczoł jelita grubego → k-d-gruczoly |
| | blaszka właściwa | 340 | Polipy i rak → k-d-rak; Uchyłki → k-d-uchylki |
| sciana-wyrostka | dno krypty | 50 | Rakowiak → k-rakowiak |
| | przystanek IgA | 94 | Droga IgA → k-ogol-malt |
| | blaszka właściwa, z dala od makrofaga | 131 | Skąd tyle limfocytów → k-d-malt |
| | jasny środek grudki | 272 | Porównanie → k-d-wyrostek |

## Co się dzieje
- **enterocyt:** micele opadają między mikrokosmki, w rurkach siateczki rosną krople tłuszczu; egzocytoza co 6,5 s popycha w szczelinie w dół (`pchnij`).
- **splot-nerwowy:** co 15 s fala błysków w sieci neuronów, po niej kurczy się warstwa okrężna (zacieśnia korytarz), potem podłużna; nic nie szkodzi. Drugi koniec ma „Wróć do krypty”.
- **miedzy-kolonocytami:** co 6,5 s pompy wyrzucają sód (pomarańczowy), 1,5 s później rusza woda (niebieska) i prąd mocniej znosi.
- **sciana-wyrostka:** IgA płynie od komórek plazmatycznych, przejeżdża przez komórkę w pęcherzyku i dostaje złotą klamrę (komponenta sekrecyjna); jeden makrofag na odcinku 142–198.

## Sprawdzone
- Bot w obie strony: czasy tam/z powrotem 134/137 s, 145/154 s, 98/178 s (pod prąd), 95/95 s; nigdzie nie utknął.
- Zderzenia: 14 uwag na 32 320 prób (3 blokady, 1 próg, 10 przenikań, głównie przy wypustkach neuronów). Po tej próbie przesunąłem jeszcze gałązki nerwu w tkance podśluzowej; potem poszedł tam już tylko bot.
- Płynność (telefon, grafika programowa, ostatnia budowa): 25–184 tys. trójkątów, do 27 rysowań – w granicach. Czas klatki 155–327 ms, a kosmek-wnetrze w tym samym przebiegu 185–261 ms, więc najcięższe miejsca (szczyty kolonocytów, przy zwoju Meissnera, blaszka właściwa wyrostka) są do ok. 1,3 raza wolniejsze. Na prawdziwym telefonie nie sprawdzone.
- Podpisy: strony i zdania z tekstu Junqueiry i spisów faktów; na zrzutach widziałem tylko część z nich.

## Uproszczenia i wątpliwości
- Mikrokosmki stoją rzadziej niż w naturze, zwoje są bliżej siebie, śluz i szczeliny szersze (opisane w nagłówkach plików).
- Podpis „mitochondria” między kolonocytami powołuje się na s. 369–370 (nabłonek pęcherzyka żółciowego), bo przy kolonocytach książka o nich nie mówi. Podpis „połączenie szczytów komórek” – s. 338 (zdanie o enterocytach). Kto kontroluje treść, niech zdecyduje, czy zostają.
- „Wróć do krypty” z końca splotu cofa całą drogę, ok. 10 s.
- **Dla grupy 2:** (a) `Formy.kula` z nowe-1-klocki.js przy `fala` > 0 robi na biegunie widoczną gwiazdkę; poprawna wersja to `kulka` w nowe-3-klocki.js. (b) `lataR: 60` przy `jedn: .0003` (komorka-dokrewna) może odsłaniać tło wokół otworu przy wchodzeniu, tak było u mnie; pomaga `lataD` i `RD` z nowe-3-klocki.js.
- Narzędzia: gra_b3/narzedzia/ `b3.sh` (budowa, zrzuty), `b3_bot.js`, `b3_spacer.js`, `b3_zderzenia.js`, `b3_plyn.js`, `b3_prz.sh`.
