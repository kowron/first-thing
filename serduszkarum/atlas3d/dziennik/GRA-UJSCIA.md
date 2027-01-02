07:09 start UJSCIA
07:20 (1) lejki zrośnięte ze ścianą wgrane: swiat/ujscie.js (nowy), ciag.js, watroba.js, watroba-tkanka.js, przewod-watrobowy.js, narzedzia/uj_zdj.js; pustka 0 na 12 ujęciach, zderzenie na zwężeniu; połysk (4) bez łusek
## Co zrobione (dla następnych)
- **swiat/ujscie.js** (nowy): `sw.ujscie({s, th, r, kier?, sw?, faldy?})` w każdym świecie z ciag.js = ślepe ujście: kołnierz leży na ścianie (te same komórki, barwy i normalne), lejek zwęża się do 0,27 (dopływy 0,20) wysokości maskotki i skręca. Ściana pod łatą wgniata się na zewnątrz, więc nie ma ani pustki, ani niewidzialnej ściany; maskotka wchodzi do zwężenia i tam staje (2,05 z 2,29 głębokości). Buduje się w tle razem z kawałkiem ściany.
- Z polem `rk` (promień prawdziwej rury) i `nr` (numer otworu) robi zaokrągloną wargę otworu, do którego się wchodzi: przewód pęcherzykowy, trzustkowy, dodatkowy.
- Lejki: lewy przewód wątrobowy, odnoga przewodów wewnątrzwątrobowych, 16 dopływów przewodu trzustkowego, 15 dopływów ślinianek. Dopływy żył wątrobowych: stożek w reliefie, bez światła bijącego z dna.
- Istniejące przejścia (pęcherzykowy, trzustkowy, dodatkowy) ruszają też same, gdy maskotka wskoczy w otwór (`wOtworze` w watroba-tkanka.js); przycisk zostaje. Nowych wejść ani tuneli brak.
- Połysk żółci: odbicie liczone po gładkiej ścianie (watroba-tkanka.js), bez białych łusek.
- Nazwy „Wątroba · …” w plikach światów, trasa_licz2.json i tresc/rozmieszczenie_tematy2.json (id bez zmian).
- Dymek w wątrobie: raz na gracza (`brzuszek:gra:watroba`). UWAGA: gra.js nie odbiera dziś `S.dymek` (żaden świat nie pokazuje swoich dymków, np. „Jelito dało znak”); ten jeden napis idzie prosto do `.gra-dymek`. Podmiana dla gra.js: `if (S.dymek) { P.dymek?.(S.dymek); S.dymek = null }` w `krok`.
- narzedzia/uj_zdj.js: patrzy prosto w każde ujście z przodu i z boków, PUSTKA=1 maluje podkład na zielono.
- Próby (budowa uj2/uj3): n3_wejscia źle 0; w2_bot narzady i narzady kuleczki bez błędów, wszystkie kuleczki z miejsc na trasie zebrane; pt_karty wszystko ok. Zdjęcia przed/po: cache/pt/uj/film.jpg.
07:38 GOTOWE
