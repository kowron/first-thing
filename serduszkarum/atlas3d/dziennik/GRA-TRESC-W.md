# GRA-TRESC-W (Junqueira rozdz. 20: wyspy trzustkowe, s. 455–459, pdf 466–470) – dziennik (złoty generał)
- start 18:47 UTC. STOP_NOWYCH nie istnieje. Przeczytane GRA.md, BRIEF_GRA.md, dzienniki światów, TRESC-F, świat gra/swiat/wyspa.js (id i położenia 11 kart k-20-…).
- Granice po nagłówkach: od „WYSPY TRZUSTKOWE” (s. 457) do „ROZPROSZONY UKŁAD NEUROENDOKRYNOWY” (s. 457) + ramka o cukrzycy, ryc. 20-17 (s. 458), tab. 20-4 (s. 459); z DNES tylko zdanie o wyspach i przewodach trzustki. s. 455–456 (pdf 466–467) to nadnercza – zero faktów o wyspach. Podsumowanie rozdz. 20 i reszta rozdziału pominięte.

## ZAKOŃCZONE
- Pliki: gra/narzedzia/tresc16_W_{fakty,karty,gen}.py -> gra/tresc/{lista16_W,karty16_W}.json (python3 -I gra/narzedzia/tresc16_W_gen.py).
- lista16_W: 89 faktów (J16-W001…W089), 85 w kartach (95,5%); waga 1: 55/55, waga 2: 29/29, waga 3: 1/5 (bez karty 4 pozycje: barwienia i powiększenia zdjęć ryc. 20-17a–d).
- karty16_W: 11 kart J (id i położenia = gra/swiat/wyspa.js), pole "swiat" w 11, kr 17–28 słów, wi 78–104; 0 błędów generatora, 0 ciągów >=6 słów z książki.

## DLA SCALENIA (SCALENIE2)
- (1) k-20-wyspy-gdzie i k-20-wyspa są też w karty16_F (szkic z rozdz. 16). Importować karty16_W PO karty16_F – ustawDane bierze ostatnią; moje wersje zawierają treść szkicu. Generator F po ponownym uruchomieniu zgłosi to zderzenie id (to nie błąd).
- (2) panel/dane.js: KRAINY miedzy-pecherzykami, wyspa-obwod, wyspa-srodek, naczynie-wyspy, inaczej karty są odsiewane.
- (3) Nowa zasada o kuleczkach (GRA.md, 19:50): k-20-okienka (s 26) i k-20-krew-z-wyspy (s 92) stoją w naczyniu z prądem – sprawdzić, czy to spokojne miejsce (w razie potrzeby prąd wyłączyć przy kuleczkach).
- (4) Pola "swiat" opisują też rzeczy, których świat może nie mieć (nerwy i neksusy, wskaźnik cukru, „cukrzyca”, komórki enteroendokrynowe) – propozycje, nie opis stanu.

## DLA KONTROLI (miejsca do uwagi)
- Tab. 20-4: łańcuchy insuliny książka nazywa α i β (zwykle: A i B) – w karcie wersja książki.
- „Komórek D znacznie mniej” i ok. 20% / 70% / 5–10% – z tekstu i tabeli.
- PP: „pobudza komórki główne, hamuje żółć, wodorowęglany, enzymy, motorykę” – wiersz tabeli.
- Zdania obrazowe spoza książki (termostat, hamulec, „wiadomości z wyspy”) są porównaniami, nie nowymi faktami; w k-20-naczynia-wyspy „wiele komórek A na obwodzie” wynika z wyliczenia na s. 457.
- KONIEC PRACY (TRESC-W) 18:53 UTC.
