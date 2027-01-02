# GRA-TRESC-F (rozdz. 16: trzustka) – dziennik
- start: STOP_NOWYCH nie istnieje. Przeczytane GRA.md, BRIEF_GRA.md, skany pdf 366–370, świat trzustki (id i położenia kart).
- Granice po nagłówkach: F = od nagłówka TRZUSTKA (s. 355, pdf 366, prawa szpalta) do nagłówka WĄTROBA (s. 360). Czyli s. 355–359 (pdf 366–370). Ryc. 16-6 (s. 356) należy do E.
- Pliki: gra/narzedzia/tresc16_F_{fakty,karty,gen}.py -> gra/tresc/{lista16_F,karty16_F}.json. STAN: piszę fakty i karty.

## ZAKOŃCZONE
- gra/tresc/lista16_F.json: 92 fakty (J16-F001…F092), 89 w kartach (96,7%); waga 1: 64/64, waga 2: 21/21, waga 3: 4/7 (bez karty 3 pozycje: dane techniczne zdjęć ryc. 16-8, 16-9a, 16-10).
- gra/tresc/karty16_F.json: 27 kart (J 23, B 4), pole "swiat" w 22 (bez: rak trzustki i tabliczki B); kr max 25 słów, wi 63–78; 0 błędów generatora, 0 ciągów >=6 słów z książki. Generator: python3 -I gra/narzedzia/tresc16_F_gen.py
- Id i położenia = znaczniki z krain trzustki; kraina = id odcinka.

## DLA SCALENIA / NASTĘPCY
- (1) panel/dane.js: dodać KRAINY trzustka-glowa, trzustka-ogon, przewod-dodatkowy, przewod-miedzyplacikowy, przewod-wewnatrzplacikowy, wstawka-trzustki, pecherzyk-trzustkowy, miedzy-pecherzykami, wyspa-obwod (i dla rozdz. 20: wyspa-srodek, naczynie-wyspy), inaczej karty są odsiewane; zaimportować karty16_F.
- (2) Jedna nowa karta bez znacznika: b-trzustka -> w swiat/przewod-trzustkowy.js, odcinek glowa: { karta: 'b-trzustka', u: .95, th: .8 }.
- (3) BRAKUJE 9 kart z krain, bo to rozdz. 20 (poza zleceniem F): k-20-komorki-a, -b, -d, -pp, k-20-naczynia-wyspy, k-20-hormony-wyspy, k-20-cukrzyca, k-20-okienka, k-20-krew-z-wyspy. Potrzebne osobne zlecenie (Junqueira rozdz. 20, s. 455–459, pdf 466–470) albo usunięcie znaczników. Dwie karty k-20-wyspy-gdzie i k-20-wyspa są już napisane tylko z rozdz. 16 (s. 356–358) – autor rozdz. 20 niech je rozszerzy, nie dubluje.

## DLA KONTROLI (miejsca do uwagi)
- Junqueira (s. 355): trzustka ma cienką torebkę; Bochenek III 335: brak własnej torebki. Zgodnie z zasadą użytkownika w karcie jest wersja Junqueiry, tabliczki B o torebce milczą.
- Sok: Junqueira ok. 1,5 l/dobę (w karcie), Bochenek III 335 ok. 1 l.
- Karta o raku trzustki stoi w krainie ogona (znacznik świata), choć guz najczęściej jest w głowie – tekst to mówi.
- Gdy ziarna/CCK: opis egzocytozy (zlanie błony ziarna z błoną komórki) to ogólna cytologia, nie wprost z tych stron.
