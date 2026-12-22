# Dziennik: CIAŁO
19:42 start; przeczytany PLAN, BRIEF, lib/baza, lib/pokaz.
19:55 potok działa: siatki.py (sklejanie, zagęszczanie PN, wygładzanie cienką płytą, woksele), uprosc.mjs, swiatlo.py (ao/go/kr), koder.mjs ↔ dekoder.js, obiekty.py (spis), buduj.py. Pierwsza `podstawa` = sam szkielet: 201 tys. trójkątów, 609 kB. Dalej: materialy.js, strona testowa, skóra, serce, narządy.
UWAGA: numpy/scipy uruchamiać z OMP/OPENBLAS_NUM_THREADS=1 (inaczej 15× wolniej).
20:04 podstawa: szkielet+skóra+serce+płuca+narządy (271 tys. tr., 908 kB) + materialy.js – działa, wygląda dobrze. Teraz: narządy żeńskie (modele.py: zenskie), potem mięśnie (włókna), narządy, mózg.
20:09 zenskie gotowe (81 kB, zenskie.npz, opis w USTALENIA). Teraz mięśnie: współrzędne włókien (wlokna.py), spis mięśni, brakujące mięśnie modelowane z płatów.
20:17 paczki miesnie-kg, -kd, -tulow, -glowa zbudowane (włókna, ścięgna z geometrii), wygląd znakomity. Do poprawy: okluzja warstwami (głębokie za czarne), kierunki włókien płaskich mięśni (os_), dziąsła, mięśnie przebijające łopatkę/miednicę (opcja przed=), limity trójkątów (SK). Potem: mozg+oko, modele brakujących: żwacz, skroniowy, skrzydłowe, policzkowy, przyusznica, tarczyca, rdzeń, najszerszy, prosty/skośny wewn./poprzeczny brzucha, czworoboczny lędźwi, więzadło pachwinowe.
