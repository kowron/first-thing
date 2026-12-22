# mozg – dziennik
21:13 start (nikt wcześniej nie zaczął)
21:15 przeczytane dane+książka; oglądnięta baza: mózg w bazie jest dobry (57 siatek), t. oczna bazy biegnie NAD oczodołem (zła), brak kanału szyjnego. Punkty kostne: tetnice_src/_mozg_przekroj.py. Osie bazy: cache/mozg_osie.json
21:17 plan: mózg = osie bazy jako prowadnice + drogi po powierzchni WYŚWIETLANEGO mózgu bruzdami (klasa Mapa: siatka promieni + dijkstra po dolinach); oczodół, kanał szyjny, rdzeniowe – własne. Pliki: tetnice_src/mozg.py (całość), mozg_narz.py (narzędzia)
21:22 GOTOWE (pierwszy przebieg, tetnice/mozg.json zapisane): szyjna wewn. + gałęzie kanału i zatoki, kręgowa, podstawna, koło, mózg, móżdżek, most, błędnik. Zostaje: oczodół (mozg_oczodol.py), rdzeniowe/oponowa/mięśniowe kręgowej (mozg_rdzen.py), potem polerowanie drobnych gałązek
21:25 oczodół gotowy (12 id, 1. przebieg); teraz mozg_rdzen.py
21:27 wszystkie 34 id są. UWAGA: rdzeń kręgowy w cialo (modele.rdzen) idzie przez TRZONY kręgów, nie kanał – tętnice rdzeniowe prowadzę po prawidłowej osi kanału, poprawkę dla CIAŁA zapiszę w USTALENIA
21:30 obejrzane na prawdziwym ciele (podglad/mozg_z1.png, zlecenie cache/mozg_z1.json) – bardzo dobrze; poprawiam: styk kręgowych z podstawną, symetria L/P powierzchni
21:32 ACA/PCA odsłonięte (szczelina, cysterna okalająca). Zostaje: kontrola pętli/kolizji, silnik, poprawka rdzenia dla CIAŁA, USTALENIA, raport
21:35 obejrzane w silniku (podglad/mozg_s1.png) – świetnie. Teraz: łatka modelu rdzenia (na kopii), USTALENIA, raport
21:39 KONIEC: raport w raporty/mozg.md, USTALENIA dopisane; łatka rdzenia: tetnice_src/mozg_popraw_rdzen.py + cache/mozg_poprawiony_rdzen.json (nie wgrana do cialo/)
