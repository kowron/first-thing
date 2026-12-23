# GRA-WZOR – dziennik
- start 14:16 UTC
- 14:25 tory: gra/tory/tor_zoladek.json (przełyk, żołądek, dwunastnica, czcze, kręte; liczy gra/narzedzia/tor_zoladek.py). Brodawka: tor_watroba kończy się w s=84 mm osi dwunastnicy (4,7 mm od osi) – zgodne.
- Układ kodu: gra/silnik/{rura,tkanka,kafle}.js (matematyka rury, materiały, kafle tekstur), gra/swiat/<kraina>.js, gra/gra.js (ruch, kamera, wejścia, pętla), gra/panel.js (karty, mapa, sterowanie), gra/podglad/gra.html + narzedzia/buduj_gre.mjs.
- Pomysły nośne: przestrzeń rysowania = wysokość maskotki 1 (świat dzielony przez skalę k, liczby podwójne w JS), więc zmniejszanie 700× bez cięcia; ruch w rurze (s, x, y) na „podłodze” rury; ściana odkształcana w cieniowaniu falą robaczkową i zwieraczem (ta sama funkcja w JS do kolizji).
- 14:40 działa całość: ruch, kamera, pływanie, karty, zejście do dołeczka (zmniejszanie ok. 550×), gruczoł, przejście w głąb ściany; oglądanie: bash gra/narzedzia/p.sh pc|tel|tab nazwa 'js|js' (sceny w gra/podglad/r/sceny*.txt). Trwa dopracowywanie wyglądu.
