- 02:25 start (POPRAWKI): czytam PROJEKT.md i GRA.md
- 02:26 „sople” = szew podniebienia i fałdy poprzeczne (rysuje je cieniowanie, usta-material.js mapaFaldow): poprawiam kształt
- 02:27 szew i fałdy podniebienne poprawione i obejrzane; przedsionek: odtworzone utknięcie w (s 51,5, x ±27,9, dno −18,3), szukam przyczyny
- 02:29 przedsionek: skok przy ścianie działa też przy stukaniu (gra.js), wychodzi się z każdego punktu; fala przełyku nie odsuwa od wejść (było 30–90 mm, jest do 5); teraz prezębina
- 02:29 prezębina poszerzona (promień 2,5 → 3,5); teraz zasłona „szczelina”
- 02:31 szczelina: zamiast zasłony prawdziwy otwór w ścianie (gra.js KOLO.uOtw), oba światy narysowane; oglądam klatki wszystkich przejść
- 02:32 otwór działa: 4 pierwsze przejścia obejrzane (drugi świat widać przez dziurę, bez zasłony); oglądam pozostałe
- 02:34 31 z 39 przejść przez ścianę obejrzane: wszędzie widać drugi świat przez otwór, bez zasłony; okienko zatoki: tarcza gaśnie przy wchodzeniu
- 02:34 pęcherzyk ⇄ nabłonek: widać komórki, do których się leci; przycisk znika przy wejściu. Teraz ciemne miejsca (splot, mikrokosmki)
- 02:37 mikrokosmki rozjaśnione u podstawy (3 miejsca), splot nerwowy w porządku; przy ujściu przewodu międzypłacikowego widać ścianę przewodu głównego zamiast mgły (gęstość mgły na mm w przejściach). Teraz płynność
- 02:40 płynność: trójkąty, rysowania i procesor jak w etapie 1 (enterocyt 212 tys. – za dużo), siatki 23 → 39 MB, programów 116 → 156; sprawdzam koszt cieniowania i kompilację na starcie
- 02:45 płynność: start, cieniowanie, kroki budowy w tle bez pogorszenia; enterocyt odchudzony. Teraz jądro hepatocytu i sprawdziany końcowe
- 02:47 UWAGA: podpisy_licz.mjs wyrzuca podpisy 12 nowych miejsc (dopisane osobno) – po przebiegu przywróciłem dotychczasowy tresc/podpisy.json; miejsca podpisów w starych światach nie zmieniły się ani o włos
- 02:50 bot usta → odbyt: przeszedł bez utknięć; trzy zgłoszenia bota w innych miejscach (bańka → przewód trzustkowy, splot nerwowy s 326, gruczoł wpustowy) porównuję z próbą 10
- 02:51 dwa prawdziwe miejsca zacięcia, były już w próbie 10: bańka → przewód trzustkowy (przycisk za daleko) i splot nerwowy s 325 (przeszkoda na środku drogi); poprawiam
- 02:52 splot nerwowy: pęczek tworzy łuk nad drogą, przejście wolne; wejście z bańki do przewodu trzustkowego ma większy zasięg przycisku; puszczam bota: narządy, zejścia
- 02:54 zejścia 21/21, narządy bez zacięć; przyciski wejść w ścianę przełyku dostępne przez całą falę; mierzę trójkąty w przejściach (dwa światy naraz)

## Raport (02:58)
Budowa: cache/pt/r1.out.js (sha1 b66123e7, katalog cache/pt/r1/). Tekstów kart i pytań nie ruszałem.
**Zrobione i sprawdzone**
- Przedsionek ust: odtworzone utknięcie (s 51,5, x ±27,9 przy ostatnim zębie; krótki skok był za niski). Skok przy ścianie działa teraz także przy stukaniu; z 11 prób z przedsionka 11 wyjść (przedtem 5).
- Fala przełyku: stojąc przy wejściu w ścianę, maskotka była odnoszona o 11–90 mm, teraz zostaje tam, gdzie stanęła (36 prób, najdalej 7 mm od wejścia, przycisk w zasięgu); przycisk gruczołu wpustowego jest dostępny przez cały czas (przedtem znikał w fali).
- Dwa zacięcia znalezione po drodze (były już w próbie 10): splot nerwowy s 325 (pęczek nerwowy leżał w poprzek drogi, teraz tworzy łuk), wejście z bańki do przewodu trzustkowego (przycisk o włos poza zasięgiem).
- Prezębina: korytarz szerszy (promień 2,5 → 3,5 wysokości).
- Zasłona „szczelina” usunięta wszędzie: w ścianie otwiera się otwór, przez który widać drugi świat. Obejrzane arkusze klatek z 31 z 39 przejść; nieobejrzane bliźniacze: 3 okienka zatok, 4 przejścia ślinianek podszczękowej i podjęzykowej, drugie wyjście z nabłonka pęcherzyka.
- „Sople” = szew podniebienia i fałdy poprzeczne podniebienia (prawdziwe, Bochenek III 122), źle narysowane cieniowaniem: szew kończył się czarnym czubkiem, a fałdy wyglądały jak poroże. Teraz niski szew bez końca i 4 pary łagodnych fałdów. Podpis „fałdy podniebienne poprzeczne” był; szwu nie podpisałem, bo nie ma go w spisie podpisów ani w Junqueirze.
- Światło: podstawy mikrokosmków w 3 miejscach jaśniejsze, splot nerwowy dobry; przy ujściu przewodu międzypłacikowego widać ścianę przewodu głównego.
- Boty na telefonie: usta → odbyt, zejścia 21, narządy – bez utknięć (droga na ostatecznej budowie; zejścia, narządy i pt_karty.js tuż przed ostatnimi zmianami zasięgu przycisków i fali w przełyku); pt_karty.js bez uwag.
**Płynność (próba 10 / r1 wobec etapu 1, komputer bez karty graficznej):** start podobny, trójkąty i rysowania w starych miejscach takie same, praca procesora ok. 1 ms na klatkę, najdłuższy krok budowy w tle 72 ms (było 174), koszt cieniowania bez pogorszenia. Siatki po całej grze 23 → 39 MB, bez wzrostu w kolejnych rundach. Enterocyt był za ciężki (212 tys. trójkątów), jest do 167 tys. Przyczyny „lagów” z tabletu ta próba NIE pokazuje.
**Zostaje**
- Jądro hepatocytu i drogi żółciowe: maskotka wchodzi w nie w ok. 0,1% pchnięć na ułamek wysokości; próba krótkiej poprawki nic nie dała, cofnięta.
- W przejściach między komórkami rysują się dwa światy naraz: przez 1–2 s do 214 tys. trójkątów (założona granica 180).
- pt_plyn.js przerywa się tu po czasie na obu budowach, więc płynności kamery nie zmierzyłem (kamery nie zmieniałem).
- podpisy_licz.mjs gubi podpisy nowych miejsc – opis w PROJEKT.md 0e; tresc/podpisy.json jest taki jak w próbie 10.
- Nie sprawdzone: prawdziwy telefon i tablet; nowe przejścia oglądane tylko w układzie telefonu.

POPRAWKI GOTOWE
