# POK-usta – dziennik
- 11:56 UTC start od zera. Czytam brief, narzędzia, notatki i t. III s. 21–38, 99–157.
- 11:55 Przeczytane: notatki jama-ustna, jezyk, podniebienie, gardlo; książka s. 30–38, 102–157. Teraz: baza siatek i gotowe części gardła z odd_src, potem usta_drzewo.py.
- 12:03 Zbadane siatki i przekroje (cache/us_prz.py → podglad/pu/s0,c,h). Plan: usta_drzewo.py (ok. 135 węzłów), potem us_pola.py (pola wokselowe: światło jamy ustnej, podniebienie miękkie, dziąsła, wargi), us_jezyk.py, us_gardlo.py, usta.py (złożenie).
- 12:04 DRZEWO GOTOWE: pok_dane/usta.json, 172 węzły (z 4 korzeniowymi), 13 z nacz; Łacina kompletna poza śliniankami (region zeby). Źródło: pok_src/usta_drzewo.py. Teraz geometria: pok_src/us_pola.py (pola wokselowe) → us_jezyk.py, us_gardlo.py → usta.py.
- 12:11 DZIAŁA pok_src/us_pola.py (50 s): jedno światło nos–usta–gardło–krtań, język z bruzdami, podniebienie miękkie, łuki, migdałek, wał trąbkowy itd. → cache/us_pola.pkl (podgląd: python3 cache/us_pp.py → podglad/pu/p1–p3.png, wygląda świetnie). Teraz pok_src/usta.py (złożenie: łatki, mięśnie, sceny).
- 12:23 PIERWSZA CAŁOŚĆ: pok_src/usta.py (27 s) → pok/usta.json + pok-usta, pok-usta-2 (139 tys. tr., do ścięcia do 75). Moduły us_usta, us_jezyk, us_gardlo. Teraz oglądanie w silniku i odchudzanie.
- 12:32 Geometria kompletna (wszystkie 172 pozycje z miejscem), 87 tys. tr. (cel 75). Obejrzane: przekrój strzałkowy ust i gardła znakomity; poprawiam sceny cieśni gardła i dna jamy ustnej; potem galeria wszystkich pozycji.
- 12:40 Sceny dna jamy ustnej (język uniesiony), mięśni wewnętrznych języka (płat czołowy), warg, policzków poprawione; leci galeria wszystkich pozycji (podglad/ug, bash cache/us_gal.sh). Zostało: poprawki po galerii, tor, raport, telefon/tablet/dzień, unaczynienie.
