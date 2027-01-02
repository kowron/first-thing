# GRA – KAMERA (diamentowy generał, 24.12)
- 07:08 start; praca na kopii gra_dk; budowy cache/pt/dk0 (= n5), dk1…
- Narzędzia: kam_ucieka.js (miary: podkład, gładka jasna plama, tył ścian/brył, coś bliżej niż 0,45), kam_wsz.sh (wszystkie światy), kam_ark.py (arkusz najgorszych), kam_kadr.js (jeden kadr + co w nim jest), kam_zywa.js (biegnąca gra: rozmiar, obrót, jakość, pauza).
- ZNALEZIONE (pkt 4): każda zmiana rozmiaru okna (obrót, pełny ekran, pasek przeglądarki) czyściła płótno PO narysowaniu klatki → pusta klatka, a w pauzie albo przy otwartym oknie pusty ekran na stałe. Naprawione w gra.js (rysuje od razu, nie czyści bez potrzeby).
- 07:42 wgrana 1. partia do gra/: gra.js, silnik/kamera.js (nowy), silnik/tkanka.js, narzędzia kam_*.js i pt_kamera.js (budowa próbna na aktualnym gra/ przeszła).
- 07:56 wgrana całość (budowa próbna na aktualnym gra/, razem ze zmienioną fizyka.js: przechodzi). Moja ostatnia budowa: cache/pt/dk8.
## Co było przyczyną
1. Zęby: maskotka idzie rowkiem między językiem a zębami, ząb stoi tuż obok kamery i jako gładka, biała płaszczyzna zajmuje pół ekranu. To jest „w połowie biały ekran”.
2. Zmiana rozmiaru okna czyściła płótno już po narysowaniu klatki: pusta klatka, a w pauzie pusty ekran na stałe (sprawdzone na biegnącej grze: przed: 5 z 6 zmian rozmiaru dawało puste płótno, teraz 0).
3. Kamera była promieniem (5 równoległych linii), skracała się gwałtownie i stawała 0,2 od ściany.
## Co zmienione
- silnik/kamera.js (nowy): kulka na sprężynie z zapasem 0,42; ściany ją odpychają, ślizga się po nich, w bok najwyżej 0,40 odległości (w pionie 0,30); droga od głowy do kamery zawsze wolna. Stan: c.q, c.bu, c.bv → c.bx; c.hw = punkt nad głową. Kierunek patrzenia bez zmian.
- gra.js: brył (zęby, komórki, kamienie, włókna, krwinki) bliżej niż 1,0–1,4 wysokości nie widać, rozpływają się; ściany świata zostają (rozróżnia je znak objętości siatki: `cialo` w kamera.js). Przezroczyste materiały gasną alfą.
- gra.js: szkliwo z bliska ma prążki i pasma (SZKLIWO, dopisywane do materiału z atrybutem aH), żeby ząb nie był gładką bielą.
- gra.js: maskotka znika według prawdziwej odległości kamery od ciała (c.dc < 0,7), więc patrząc stromo w górę widać świat, a nie futro na cały ekran.
- tkanka.js: gęsty sok oglądany stromo z góry przepuszcza widok dna.
- Rozmiar płótna: bez zbędnego czyszczenia i z natychmiastowym rysowaniem.
## Pomiary
- Wszystkie światy, 67 zestawów, to samo ziarno: „coś bliżej niż 0,45 na ponad 35% ekranu” 0,32% kadrów → 0; ściana między głową a kamerą 0,05% → 0; gładka plama ponad pół ekranu 0,11% → 0; goły podkład ponad 15% ekranu: 0 i 0. „Przed” tylko na tablecie; „po” tablet i telefon (budowa dk6, ta sama kamera co na końcu, bez szkliwa).
- Usta s 10–22, dwa ziarna: jasna plama ponad 35% ekranu 2,2% kadrów → 0 (dk8).
- pt_kamera.js tab (gora, cienkie, zrazik, kosmek, grube; dk8): 93 miejsca, różnica kąta 0°, kamera w ścianie 0. Maskotka bliżej niż 0,6 (czyli niewidoczna) w 30% pomiarów – to patrzenie stromo w górę.
- Koszt kamery 0,06–0,37 ms na klatkę (klatka bez rysowania 0,87 → 1,10 ms). Drżenie w marszu: średnio z 6 miejsc 95. centyl 0,012 → 0,008, największe 0,117 → 0,077.
- Bot: cała droga przewodu i narządy bez błędów i utknięć (dk6).
## Zostało
- W przejściach (S.przej) kamera jedzie po dawnej drodze, bez kulki; doszło tylko rozpływanie brył.
- Kulka nie liczy kopii (krwinki, kosmki, małe komórki) ani brył oznaczonych „ozdoba”: przez nie przechodzi, ale się rozpływają.
- Blady róż w przestrzeni wrotnej to rozmyty z bliska rysunek ściany żyły (przestrzen-wrotna.js), nie dziura.
- Miara „tyły” bywa fałszywa (siateczka, przejścia, kopie); patrzeć na kadr.
- PROJEKT.md dział 0 „Kamera” opisuje jeszcze starą zasadę – do poprawienia przez koordynatora.
GOTOWE
