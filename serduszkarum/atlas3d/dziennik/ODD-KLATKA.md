# ODD-KLATKA
01:35 UTC start. Plan: odd_src/klatka.py (części: rury → segmenty i paczka → łatki powierzchni → opłucna → linie/punkty/węzły).
01:37 GOTOWE: odd_src/kl_rury.py (tchawica + oskrzela, 20 drzew segmentowych), kl_pole.py (woksele, cache/odd_kl_pole.npz), kl_pluca.py (podział na segmenty, przycinanie łatek, izolinie). Szczeliny własne (te z cialo/modele.py dawały płat środkowy 9 cm3). Dalej: naczynia, tchawica z chrząstkami, łatki płuc, opłucna, linie, składanie klatka.py.
01:45 GOTOWE w kodzie: kl_naczynia.py, kl_tchawica.py, kl_oplucna.py (cache/odd_kl_opl.pkl), klatka.py (składanie wszystkiego + paczka). Przebudowa: `python3 odd_src/klatka.py` (w tle, log logi/klatka_odd.log). Podgląd: `odd_src/_podglad.py` (-z opl,dod).
