# Raport: żyły – region brzuch (38 id, komplet; 589 egzemplarzy, ok. 11 tys. punktów)
Skrypty: `zyly_src/brzuch.py` (ż. główna dolna i dopływy) + dołączane `brzuch_wrotna.py` (układ wrotny) i `_brzuch_narz.py` (pomocnicy). Osie bazy: `_brzuch_osie.py` → `cache/brzuch_zyly_osie.json`.
Budowa: `OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 zyly_src/brzuch.py` (ok. 25 s; `--szybko` = bez rozsuwania). Kontrola: `python3 lib/zyly.py sprawdz brzuch`, `_brzuch_kolizje.py [próg]` (prawdziwe lustro), `_brzuch_wezly.py` (węzły), podgląd w barwach `_brzuch_pod.py`.

**Z bazy (osie sprawdzone z książką):** żż. wątrobowe z dopływami, gałęzie ż. wrotnej w wątrobie, ż. krezkowa dolna (górna połowa), ż. nadnerczowa lewa.
**Wzdłuż gotowych tętnic, po jednej żyle:** jelita czczego i krętego (14 pni i zamknięte piętra łuków), krętniczo-okrężnicza, wyrostka, okrężnicze, esicze, odbytnicza górna, żołądkowe, żołądkowo-sieciowe, trzustkowo-dwunastnicze, pęcherzykowa, lędźwiowe (nad tętnicami, lewe za aortą).
**Własne:** ż. główna dolna (r 10 → 13,4), pień ż. wrotnej (r 5,7–6,4) i krezkowej górnej, śledzionowa (prosta, za trzustką, pod tętnicą, przed aortą między pniem trzewnym a krezkową górną) z 6 żyłami wnęki, nerkowe z 6 gałęziami i zespoleniem z żż. nieparzystymi, nadnerczowa prawa, przeponowe (po dwie przy tętnicy, jeden pień przy ujściu), jądrowe/jajnikowe (jeden pień → dwie żyły z łącznikami → splot; `plec` m cz 1–9, k cz 11 i wyżej), splot wiciowaty / jajnikowy (romboidalna siatka 6 pasm), przedodźwiernikowa, przypępkowe (pień w więzadle obłym + 8 żył skórnych promieniście, 3,4 mm pod skórą).

**Świadome decyzje**
- `z-wrotna` jest osobnym korzeniem (`od='z-przedsionek-prawy'`), zaczyna się podziałem we wnęce.
- Zlanie żż. biodrowych wspólnych: (−19,5; −106,8; 936), 12 mm poniżej podziału aorty.
- Pień ż. wrotnej ma ok. 6 cm (książka 8–10): w modelu odległość od szyjki trzustki do wnęki jest mniejsza. Średnica ok. 12,5 mm (książka 15–20) – grubsza przecinałaby ż. główną dolną i t. wątrobową.
- Ż. główna dolna przy przedsionku ma średnicę 27 mm (książka 30–32), u początku 20 mm (zgodnie).
- Ż. nerkowa lewa krzyżuje aortę na z ≈ 1022 (niżej niż chrząstka L1/L2, z ≈ 1040), bo dopiero tam jest miejsce między aortą a t. krezkową górną.
- Ż. pęcherzykowa uchodzi do ż. wrotnej (jak w danych; wg książki to ok. 10%), dodane 3 gałązki wprost do wątroby (częstszy wariant).
- Ż. nadnerczowa prawa: własna, krótka, wprost do ż. głównej; baza prowadziła ją 6 cm w dół.

**Znane ograniczenia**
- `sprawdz`: 3 pozycje: ż. lędźwiowa I L i P ocierają się o trzon do 2 mm (między aortą a kością w modelu nie ma szczeliny), drobna żyłka jelitowa cz 155 ma załamanie 73°.
- Zderzenia z tętnicami: lista w `cache/zb_kol.txt`. Najgłębsze: tylne tętnice trzustkowo-dwunastnicze i prawa t. nerkowa wchodzą w obrys ż. głównej dolnej, t. trzustkowo-dwunastnicza dolna w ż. krezkową górną. W samym układzie żył niewidoczne, widać je przy włączonych „Tętnicach obok”.
- Łuk przedni trzustkowo-dwunastniczy: końce ż. górnej i dolnej mijają się o 2,6 mm.

**Propozycje dla tętnic (nieruszane):** gałęzie tylne łuku trzustkowo-dwunastniczego (`tt-trzustkowo-dwunastnicze-gorne` cz 2, `t-trzustkowo-dwunastnicza-dolna` cz 3) przesunąć 3–5 mm do przodu, w głowę trzustki; `t-sledzionowa` cz 2 i 3 mają 1–2 mm (urwane gałęzie wnęki) – przedłużyć do śledziony.
