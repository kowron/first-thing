03:34 start SZLIF-A; kopia gra_za
03:44 splot: nowa sieć z pola odległości (klasa Zywe w nowe-6-klocki.js), droga jak koryto rzeki; bot 123 s w obie strony bez postojów; teraz polipy i grudki
03:51 pierwsza partia wgrana (splot, polipy, grudki); boty: prowadzony i idący prosto przechodzą oba miejsca w obie strony
03:56 druga partia wgrana (szyja uchyłka, połysk, stopnie)
04:01 trzecia partia wgrana (szybsza budowa siatek, żywe miejsca podpisów)
04:03 czwarta partia wgrana (komórki nabłonka z bliska, włókienka ściany żył)

## Co zrobione (pliki w gra/swiat: nowe-6-klocki.js, sploty-odbytu.js, polip-i-uchylek.js; nowe-6.js bez zmian)
- **Klasa `Zywe`** (nowe-6-klocki.js): gładkie ciała z pola odległości w układzie rury (s, x, y). `rura(punkty, promień(t))` = gałąź, `bryla(środek, półosie, {ply})` = elipsoida (ply = spłaszczony wierzch), `do(g, materialZywy(z, wzór), typ)`. Osobne gałęzie zlewają się na szerokości `k`, cień w zagłębieniach i przy ścianie jest liczony w wierzchołkach, siatka powstaje w tle po kawałku (26 jednostek). Zderzenia biorą te same trójkąty. Nadaje się do innych miejsc (naczynia, guzki, grudki).
- **Splot żylny:** sieć krętych, rozdętych żył; po obu stronach drogi pnie, na nich korkociągi, nad drogą 11 łuków, gałęzie do ścian. Droga wije się jak koryto rzeki (`XC(s)`, szerokość 8–10 maskotek), te same wzory liczy podłoga, więc jaśniejsza ścieżka leży tam, gdzie da się iść; snop światła na każdym zakręcie. W poprzek 6 żył do przeskoczenia i 4 podwójne. Przy wzroście ciśnienia żyły nabrzmiewają i jaśnieją.
- **Polipy:** zrazikowate główki na szypułach, które przechodzą w śluzówkę; każdy próg dużego polipa to rząd obłych zrazików; podłoga polipa bez kanciastych ścianek i ostrych odblasków; zniknęły szpary w podłodze przed polipem (stary błąd: inna liczba boków w sąsiednich odcinkach). Szyja uchyłka: gładkie pierścienie.
- **Grudki kału:** zlepione z kilku obłych brył, każda inna, wierzch łagodnie spłaszczony.
- **Podpisy splotu** bierze teraz żywy świat (`podpisyM`): sploty-odbytu.js usuwa przy starcie swój wpis z listy zapisanej w podpisy.json (stare miejsca nie pasowały do nowych żył). Pliku podpisy.json nie ruszałem.

## Sprawdzone (budowa z T3/gra: cache/pt/za_wsp)
- Bot prowadzony i bot idący cały czas prosto (skacze, gdy stoi): oba miejsca w obie strony bez postoju, 115–126 s. Naczynie mleczowe (wspólne klocki): bez zmian.
- Wejścia i wyjścia obu miejsc: 0 błędów. Skok po grudkach: cały ciąg 6 grudek, lądowanie na wierzchu.
- Zderzenia: splot 19 856 prób, 0 blokad, 0 progów, 5 przeniknięć (wszystkie między zwieraczami, s ok. 201–203); polip 22 936 prób, 0 blokad, 1 próg, 7 przeniknięć (pierścień szyi uchyłka). Mierzone na ostatecznej budowie z T3/gra.
- Telefon: splot do 169 tys. trójkątów i 37 rysowań, polip do 141 tys. i 24. Tablet: splot do ok. 199 tys. (dwa zmierzone miejsca; przedtem do 191 tys.).
- Budowa świata naraz (skok z mapy, komputer testowy): splot ok. 3,1 s (było 2,1), polip bez zmian. Na prawdziwym telefonie nie mierzone.

SZLIF-A GOTOWE
