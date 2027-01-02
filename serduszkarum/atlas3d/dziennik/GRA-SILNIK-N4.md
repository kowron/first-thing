# GRA-SILNIK-N4 (24.12, start 3:34)
- 03:43 w kopii gra_zs: nowy strażnik (silnik/jakosc.js), budowa świata w czasie ładowania i w pauzie, linijka o płynności w pauzie, dymek znika przy zmianie miejsca, podpisy nie pod kartą, szerszy obraz przy ścianie z tyłu; sprawdzam (budowa cache/pt/sn4_1)
- 03:48 PARTIA 1 wgrana do T3/gra: gra.js, nauka.css, panel.js, panel/ustawienia.js, podpisy.js, silnik/jakosc.js. Wejścia w 18 miejsc od zera (nic wcześniej niezbudowane): najdłuższa klatka 13–27 ms, maskotka czeka przed otworem najwyżej 0,6 s; karta 28,7% na 1440×810 i 1180×820, 30,4% na 844×390
- 03:51 PARTIA 2 wgrana: szerszy obraz (do 11°), gdy ściana przysuwa kamerę (5 starych kuleczek obejrzanych), po przeniesieniu znika też tabliczka z poprzedniego miejsca
- 03:53 PARTIA 3 wgrana: silnik/rura.js – budowa ścian w tle po jednym pierścieniu; kawałków dłuższych niż 4 ms: jelito cienkie 87 → 28, grube 74 → 3, wyrostek 30 → 4 (ta sama maszyna, obciążona)
- 03:57 PARTIA 4 wgrana (gra.js, podpisy.js). Budowa z T3/gra działa: 54 z 54 przejść między światami, wpust, odźwiernik i zastawka krętniczo-kątnicza marszem, 18 wejść w ścianę tam i z powrotem

## Raport
Wgrane do T3/gra: gra.js, nauka.css, panel.js, panel/ustawienia.js, podpisy.js, silnik/jakosc.js, silnik/rura.js. Moja kopia budowy: cache/pt/sn4_7.
**1. Płynność (prawdziwego telefonu i tabletu nadal nikt nie zmierzył; to, co niżej, jest z komputera i z symulacji)**
- Strażnik jakości napisany od nowa: patrzy na średnią klatkę z sekundy bez dwóch najdłuższych (jedno zacięcie nie psuje grafiki), schodzi poniżej ok. 46 kl./s (było 40), przy bardzo słabej płynności od razu o 2–3 stopnie; po ciężkim miejscu wraca do lepszej grafiki (dawniej w symulacji zostawał nisko); zapamiętuje stopień do następnej gry; nie psuje grafiki, gdy telefon w trybie oszczędzania sam trzyma 30 kl./s.
- Zmiana rozdzielczości wchodzi tuż przed narysowaniem klatki (dawniej po niej, więc jedna klatka mogła być pusta) i nie przelicza układu strony.
- Reszta świata buduje się w czasie ekranu ładowania (12 z 29 światów zamiast 1) i w otwartej pauzie; ładowanie na tej maszynie 3,7 s wobec 3,1 s.
- Ściany w tle po jednym pierścieniu: kawałków ponad 4 ms w jelicie cienkim 28 zamiast 87, w grubym 3 zamiast 74.
- Wejście w miejsce, które nie zdążyło się zbudować: maskotka czeka przed otworem (do 1,3 s na obciążonej maszynie), obraz się nie zatrzymuje; dawniej wszystko liczyło się w jednej klatce.
- Podpisy struktur nie każą co klatkę przeliczać układu strony (0,39 → 0,11–0,17 ms na klatkę).
- Programy cieniujące 4 sprawdzonych miejsc są gotowe przed wejściem (raz 1 mały program w przejściu, 10 ms).
**2. Pauza:** na dole „Płynność: 57 kl./s, najmniej 41 · grafika 5 z 6”. Pierwsza liczba = ostatnie ok. 20 s grania (bez pauzy), „najmniej” = najgorsze 3 s tej gry, grafika 6 z 6 = pełna, 1 z 6 = najniższa. Na telefonie poziomo przyciski pauzy są w dwóch kolumnach, więc linijkę widać bez przewijania.
**3. Dymek** znika przy każdej zmianie miejsca; po przeniesieniu („Zabierz mnie tam”, mapa) znika też tabliczka Bochenka z poprzedniego miejsca. Przy otwartej karcie dymek jest obok niej, a nie pod nią.
**4. Karta:** 28,7% na 1440×810 i 1180×820, 30,4% na 844×390. Na 1440×810 zwykły komputer miał to już w próbie 11; poprawiony jest duży ekran dotykowy (27,8%, obejrzany).
**5. Podpisy** nie wchodzą pod kartę, pytanie, napis o temacie ani strzałkę; w pauzie i dzienniku są schowane (27 kart na trzech ekranach: 0 podpisów pod kartą).
**6. Kamera** przy ścianie z tyłu: odległość bez zmian (tam naprawdę jest ściana), ale obraz rozszerza się do 11°, więc maskotka nie zasłania widoku. Sterowania palcem nie ruszałem.
**Zostaje**
- Założenie nowego miejsca (sama „od razu” liczona część w plikach swiat/*) to jedna klatka 30–60 ms na komputerze, na telefonie może ponad 100 ms: enterocyt, polip, ściana przełyku. Teraz dzieje się częściej, gdy maskotka stoi. Rozbicie wymaga zmian w plikach światów.
- Zatoki wątroby: do ok. 200 tys. trójkątów w przejściu; mój limit dał tylko 2–6%, bo to stałe siatki zrazika.
SILNIK-N4 GOTOWE
