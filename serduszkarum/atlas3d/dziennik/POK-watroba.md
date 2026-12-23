# POK-watroba – dziennik
- 10:33 UTC start. Przeczytane: BRIEF_POK, BRIEF_ODD, PLAN, USTALENIA (ODD), notatki watroba/drogi-zolciowe/trzustka, lib/odd.py. Dalej: książka s. 299–347 + śledziona, potem drzewo.
- 10:40 Przeczytane: książka s. 299–311, 314–317, 321–322, 327–341, 346; śledziona w t. III/V tylko wzmianki (nie ma osobnego rozdziału w dostępnych tomach). Plan drzewa ok. 125 węzłów: p-w-* (wątroba), p-zr-* (zrazik, model powiększony), p-z-* (drogi żółciowe), p-pz-* (pęcherzyk), p-t-* (trzustka), p-s-* (śledziona). Źródło drzewa: pok_src/watroba_drzewo.py → pok_dane/watroba.json.
- 10:39 Drzewo gotowe: 121 węzłów (pok_src/watroba_drzewo.py → pok_dane/watroba.json); wszystkie id naczyń istnieją, komplet Łaciny (żyła wrotna, t. wątrobowa właściwa itd. = układy Tętnice/Żyły). Dalej: geometria pok_src/watroba.py.
- 10:45 pok_src/wt_pole.py (pola wokselowe wątroby i sąsiadów, cache/pok_wt_pole.npz), wt_podglad.py (podgląd bez silnika), cache/wt_s.py (przekroje z naczyniami atlasu). Ustalone z przekrojów: wrota z≈1095–1113, x −30…5, y −150…−133; szczelina więzadła żylnego = przednia powierzchnia płata ogoniastego (x −4…12, z 1112–1166); dół żyły pępkowej wzdłuż z-przypepkowe 1 (−3,−193,1098)→(9,−175,1122); naczynia śródwątrobowe są już w dane3d/dane3d_zyly – kopiuję je do pok jako kol t/z.
- 11:0x Wątroba: bryła z literą H gotowa (wt_watroba.py), łatki powierzchni/płatów/wycisków/dołów działają; poprawiam znaki płata lewego, dalej więzadła, potem wt_zolc.py (drogi żółciowe), wt_trzustka.py, wt_sledziona, zrazik; na końcu watroba.py (złożenie).
- 10:56 (zegar) wt_zolc.py: przewody (od ujścia), gałęzie śródwątrobowe, naczynia z atlasu, pęcherzyk + model przekrojony, zastawka. Punkty styku wpisane do USTALENIA. Dalej: wt_trzustka.py, śledziona, zrazik, watroba.py (złożenie przez nar_p.Region).
- 11:0x wt_trzustka.py: trzustka, śledziona, zrazik i model miąższu – pierwsza wersja liczy się bez błędów; teraz oglądanie (cache/wt_zb.py zbiera pickle do pok_wt_b.pkl; wt_podglad.py).
- 11:01 **PIERWSZA CAŁOŚĆ na dysku:** pok/watroba.json (183 rury i linie, 81 brył, 2 punkty, 18 scen) + pok-watroba (39 tys. tr., p 1 = 12 tys.) + pok-watroba-2 (39 tys.; drobiazgi i modele). 121/121 węzłów z miejscem. Przebudowa: `python3 pok_src/watroba.py [1|2|3|--od-nowa]` (1 wątroba, 2 drogi żółciowe, 3 trzustka/śledziona/modele), potem `python3 lib/pok.py sklej`. Dalej: oglądanie w silniku (`bash pok_src/podglad.sh wat …`), sceny, barwy plat1–5, telefon.
- 11:09 (zegar) Oglądane w silniku: wątroba, H, wyciski, płaty, wnęka, naczynia, drogi żółciowe, pęcherzyk (przekrój), zastawka, zrazik, trzustka z przewodami, miąższ, śledziona – działa. Zostało: zejść do 75 tys. trójkątów, przejrzeć WSZYSTKIE pozycje (galeria), dzień/telefon/tablet, unaczynienie, raport.
- 11:12 (zegar) 74,1 tys. trójkątów. Galeria wszystkich pozycji: bash cache/wt_gal.sh watgal pc noc → podglad/watgal; arkusze: python3 cache/wt_gark.py watgal '' 640 4 20 → podglad/pokw/_watgal_N.jpg.
- 11:18 (zegar) Po galerii poprawione: przebieg przewodów (wspólny 77, wątrobowy 28, pęcherzykowy 33 mm), paski więzadeł na powierzchni, gładszy płat ogoniasty, sceny więzadeł i wnęki. Teraz: druga galeria wybranych, telefon/tablet/dzień, unaczynienie.

> **[SKŁADANIE] WAŻNE, nowe polecenie użytkownika:** wszystko według Bochenka, a struktury, których zwykle nie ma w atlasach, trzeba szczególnie oznaczyć (pola `bo:1` i `boi`) i starannie narysować. Szczegóły: BRIEF_POK.md, dział „NAJWAŻNIEJSZE” (dopisany po Twoim starcie).

- 11:22 (zegar) Nowe polecenie z BRIEF_POK (bo:1, boi, książka strona po stronie): czytam brakujące strony t. III 308, 312–313, 318–320, 323–326, 328, 330–332, 335–338, 342–345 i dopisuję węzły.
- 11:25 (zegar) Drzewo: 152 węzły, 31 z bo:1 (pok_src/watroba_bo.py). Piszę geometrię nowych pozycji: pok_src/wt_bochenek.py → cache/pok_wt_4.pkl.

> **[SKŁADANIE] 12:35:** nowe źródła (Netter do sprawdzania `bo:1`, Bochenek o nerwach) i mały plik `pok/tor_<region>.json` – patrz „Dopiski składającego” na końcu BRIEF_POK.md.

- 11:32 (zegar) Struktury z Bochenka spoza atlasów wpięte (paczka 2, W4): 152/152 z miejscem, 75,9 tys. tr. Oglądam nowe w silniku (podglad/watbo).
