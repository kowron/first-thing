# klatka – 41/41 id, 298 naczyń (lewe + osobne prawe tam, gdzie strony się różnią)
Skrypt `tetnice_src/klatka.py` → `tetnice/klatka.json`. Pomoce: `klatka_osie.py`, `klatka_serce_osie.py` (osie bazy), `klatka_aorta.py` (środki przekrojów aorty), `klatka_przekroj.py` (podpisane przekroje wszystkich siatek), `klatka_nar.py` (krawędzie żeber, rzuty), `klatka_kontrola.py` (skóra, prawdziwe kości, przenikanie grubych naczyń), `klatka_zlozone.py` (podgląd po sklejeniu).
Kontrola: `sprawdz klatka` – 7 uwag, wszystkie to m. czworoboczny błędnie zaliczony w klasy.json do kości (sprawdzone: do prawdziwych kości ≥ 0,7 mm). Naczynia te mają przez ten mięsień przechodzić: g. powierzchowna t. poprzecznej szyi (s. 316), gałązki skórne gg. grzbietowych (s. 362), g. barkowa t. nadłopatkowej (s. 316).
## Z bazy
aorta (jedna oś: wstępująca–łuk–piersiowa, środki przekrojów), tt. wieńcowe z gałęziami w bruzdach serca, szyjne wspólne (przedłużone do rozwidlenia), nadłopatkowa, poprzeczna szyi, nabrzuszna górna i mięśniowo-przeponowa (przebieg ogólny).
## Baza poprawiona według książki
- t. okalająca: w bazie urywa się i zostają luźne odcinki → jedno naczynie w bruździe wieńcowej, kończy się zstępując przed bruzdą międzykomorową tylną (s. 173)
- t. piersiowa wewnętrzna: baza za brzegiem mostka → 11–13 mm bocznie od niego, tuż za chrząstkami, przed m. poprzecznym klatki; podział w 6. przestrzeni (s. 310)
- pień tarczowo- i żebrowo-szyjny: przeniesione na nową oś t. podobojczykowej (region kg)
- t. nadłopatkowa: baza wchodzi w wyrostek kruczy i szyjkę łopatki → nad wcięciem łopatki, dołem nadgrzebieniowym, wokół podstawy grzebienia (s. 314)
- g. głęboka t. poprzecznej szyi: baza szła bocznie od dźwigacza → pod nim, potem przed mm. równoległobocznymi (s. 316)
- tt. międzyżebrowe tylne: baza ma jedną zlepioną siatkę → każda osobno przy dolnym brzegu swojego żebra (krawędź liczona z siatki), górne wstępują skośnie, prawe przed trzonami i za przełykiem (s. 361–362)
## Własne
gałęzie przegrodowe (przednie 10, tylne 8), przedsionkowe z gałązką do węzła zatokowo-przedsionkowego, gg. przeszywające 7, mostkowe (sieć tylna mostka), śródpiersiowe, grasicze, oskrzelowe obu źródeł, osierdziowo-przeponowa (L i P osobno), międzyżebrowe przednie (po 2 w przestrzeniach 1–6, po 1 w 7–10), gałęzie poboczne międzyżebrowych, grzbietowe i rdzeniowe III–XI, podżebrowa do ściany brzucha, przełykowe 5, osierdziowe 3, przeponowe górne, tarczowa dolna z gałęziami gruczołowymi, krtaniowa dolna, szyjna wstępująca, szyjna głęboka, międzyżebrowa najwyższa do 1. i 2. przestrzeni.
## Wątpliwości / do decyzji
1. Szczyt łuku aorty w bazie leży ok. 1 cm pod górnym brzegiem mostka (książka: 2–3 cm). Zostawione, bo serce i tchawica bazy są ustawione do tego łuku.
2. T. międzykomorowa przednia oddaje w modelu 4 lewe gałęzie komorowe z pnia (książka: 4–6).
3. Baza nie ma tarczycy, osierdzia, m. prostego brzucha, m. czworobocznego lędźwi i chrząstek 8.–10. żebra: przebieg wyznaczony z sąsiednich tworów, bez możliwości sprawdzenia z siatką.
4. Gg. międzyżebrowe przednie 7.–10. narysowane pojedynczo; książka mówi o przebiegu podobnym jak wyżej, bez liczby.
5. G. grzbietowa od t. podżebrowej i międzyżebrowej najwyższej (s. 318, 364) nie jest narysowana, bo w drzewie danych g-grzbietowa należy tylko do tt. międzyżebrowych tylnych.
## Poprawki danych: brak
## KONTROLA-2 (22:10)
Dodane: pień płucny, tt. płucne z gałęziami segmentowymi (osie z bazy: `klatka_plucne_osie.py`; `kol:1`), gg. grzbietowe i rdzeniowe od t. podżebrowej i międzyżebrowej najwyższej (dawna wątpliwość 5 zamknięta). Poprawione: kolejność X / XI / podżebrowa w ścianie brzucha, III międzyżebrowa lewa nie przechodzi przez łuk, gg. oskrzelowe lewe pod t. płucną, t. piersiowa wewnętrzna odchodzi przed pniem tarczowo-szyjnym, pień ramienno-głowowy bez uskoku, grasicze i śródpiersiowe nie wchodzą w wielkie pnie. Narzędzia: `_k2_kol.py <region> [próg]` (przenikanie rur po sklejeniu), `_k2_pod.py` (podgląd wielu regionów po sklejeniu).
