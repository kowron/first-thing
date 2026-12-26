# GRA – SCALENIE3 (24.12)
03:07 start: kopia gra/ do cache/n3_gra_przed.tgz, czytam dzienniki BUDOWA-4…6 i POPRAWKI.
03:08 wpięte 9 miejsc (5: 12/12, 4: 10/10, 6: 16/16, drugi raz bez zmian), trasa, domy i tematy policzone (161 kart, 129 miejsc, najwyżej 3); budowa bezpieczeństwa n3a stoi (sha1 30dfc5df9def), teraz podpisy grupy 5
03:10 pt_karty.js czysty na telefonie, tablecie i komputerze (budowa n3b); wejścia i wyjścia 21 miejsc sprawdzane skryptem n3_wejscia.js; puszczam boty całej trasy i narządów
03:11 wejścia i wyjścia 21 miejsc działają na telefonie i tablecie, 0 błędów strony; oglądam arkusze, boty idą; PRÓBA-NAUKI jeszcze pracuje
03:14 boty: narządy z kompletem kuleczek przeszły, trasa główna do okrężnicy bez utknięcia; kuleczka „Gruczoły dna” przesunięta w komórce głównej 114 → 105 (kamera stała tam w ścianie labiryntu); teraz czasy, droga i start gry
03:18 boty: narządy 75/75, z powrotem odbyt → wargi bez utknięć; trasa z kuleczkami: tylko w splocie żylnym odbytu bot (idzie prosto) nie umie ominąć pętli żył, bot grupy 6 przechodzi 157/164 s. PRÓBA-NAUKI wpięła 42 zmiany do gra/; budowa n3c
03:20 droga świata: przed nocą 7474 wys. (dawny pomiar 7100), pierwsza fala +4546, druga +3267, razem 15 287 = +110% wobec 7100; PROJEKT.md dział 0d uzupełniony; boty biegiem i chodem idą
03:24 PRÓBA-NAUKI gotowa, jej 43 zmiany są w gra/; miejsca 2. stopnia budują się teraz po kawałku, zanim maskotka wejdzie (było: cały ciężar w przejściu, szkliwo do 0,7–2 s zacięcia); pełne przeliczenie i budowa n3
03:28 na budowie n3: karty czyste na 3 ekranach (13/13), start gry jak w próbie 10 (3,33 s wobec 3,39 s, po 3 pomiary), arkusze 21 miejsc obejrzane (gra/podglad/n3); czekam na boty czasu
03:30 budowa n3 gotowa, boty biegiem i chodem skończone, raport niżej

## DO PRÓBY N3: cache/pt/n3.out.js (sha1 436b3446f5fed92347d480757b27bfa96f2d5c3d, katalog cache/pt/n3/; 4538 KB, po spakowaniu 1471 KB)
Kopie: źródła po scaleniu cache/noc_n3_gra.tgz, źródła sprzed cache/n3_gra_przed.tgz, budowa bezpieczeństwa cache/pt/n3a (bez podpisów grupy 5 i bez PRÓBY-NAUKI).

**W środku:** wszystkie 9 miejsc drugiej fali (żadne nie odpadło), POPRAWKI, PRÓBA-NAUKI (43 zmiany). Tekstów kart i pytań nie ruszałem (pliki kart i pytań identyczne jak przed scaleniem).

**Wyniki**
- Karty (pt_karty.js, budowa n3, telefon 844×390, tablet 1180×820, komputer 1280×800): 161 kart, każda raz, 129 spokojnych miejsc, najwyżej 3 w jednym, każda kuleczka do zebrania, 14 z 14 tematów, dawny postęp przechodzi (85 z 85). Pytań 512, każda karta ma pytanie.
- 21 nowych miejsc (n3_wejscia.js): wejście przyciskiem i wyjście z obu końców działa na trzech ekranach, 0 błędów strony. Arkusze: gra/podglad/n3/pierwsze_widoki_tablet.jpg i kuleczki_tablet.jpg (obejrzane wszystkie; telefon obejrzany na budowie n3b).
- Bot z kompletem kuleczek: trasa główna na n3 biegiem i chodem, 0 brakujących; narządy 75 z 75 (na n3c), droga z powrotem odbyt → wargi bez utknięć (na n3b2). W trzech miejscach bot był podstawiany przed kuleczkę, bo nie umie ich przejść: splot żylny odbytu, kamienie żółciowe, żyła wrotna; całą ich drogę przeszły boty grup 5 i 6 (żyła wrotna pod prąd: w 3 miejscach bot musiał dostać pomoc).
- Start gry jak w próbie 10: średnio 3,33 s wobec 3,39 s (po 3 pomiary na tej maszynie). Trzy rundy po 21 miejscach (na n3c): pamięć nie rośnie (40 MB, 111 siatek), najwięcej 187 tys. trójkątów na telefonie (splot żylny odbytu), na tablecie ok. 200 tys.
- **Droga: +110% wobec stanu sprzed nocy** (7100 wysokości; doszło 7813: pierwsza fala 4546, druga 3267; razem ok. 15,3 tys.). Mój ponowny pomiar stanu sprzed nocy daje 7474, wtedy wzrost to 105%.
- **Czas:** bot biegiem ok. 79 min, chodem ok. 103 min (z tego 72 i 96 zmierzone jednym przebiegiem, 7 min to przejścia trzech miejsc zmierzone osobno); było 59 i 78. Czytanie kart 2 h 10 min – 2 h 35 min (30,8 tys. słów, 200–240 słów na minutę), do tego pytania. Pół na pół wyjdzie dopiero, gdy człowiek gra ok. 1,5–2 razy dłużej niż bot; tego nie zmierzyłem.

**Poprawione przy scalaniu**
- Kuleczka „gruczoły dna” w komórce głównej stała tuż za ścianą labiryntu (kamera wchodziła maskotce na plecy): przesunięta z 114 na 105.
- Miejsca drugiego stopnia (szkliwo, kanalik, komórka główna, naczynie mleczowe…) budowały się dopiero w trakcie wchodzenia; teraz po kawałku, gdy maskotka stoi przed wejściem. Najdłuższe zacięcie bota przy wejściu do szkliwa spadło z ok. 0,7–2 s do 0,2–0,5 s (maszyna obciążona; na tablecie niesprawdzone).

**Do obejrzenia przez człowieka**
1. Szkliwo i kanalik (z wnętrza zęba): czy wejście nie przycina; w kanaliku ciasno pod wypustką i cofający prąd płynu.
2. Przełyk z refluksem: czy fala kwasu (co 11,5 s) nie męczy.
3. Komórka główna: labirynt z okienkami i jazda na ziarnach w górę.
4. Kamienie żółciowe: skoki po kamieniach. Żyła wrotna: skoki po krwinkach, powrót pod prąd, boczne odgałęzienia, które wyglądają na drogę, a są ślepe.
5. Splot żylny odbytu: slalom między pętlami żył (bot idący prosto nie znajduje drogi; z siedmiu sprawdzonych punktów da się odejść w każdą stronę oprócz ściany).
6. Polip i uchyłek: jasne, kanciaste odblaski na stopniach. Najskromniejsze pierwsze widoki: naczynie mleczowe (blade) i podstawa komórki głównej (sam błękit).
7. Płynność na prawdziwym telefonie i tablecie: nikt jej tej nocy nie zmierzył.

**Zostaje:** w miejscach do grania odcinki bez kuleczki są dłuższe niż 30 s (kamienie 71 s, żyła wrotna 88 s chodu) – tak miało być. Przy kilku starych kuleczkach kamera stoi bliżej niż zwykle (etapy powstawania kwasu, fałdy jelita, przestrzeń wrotna). Uwagi PRÓBY-NAUKI o treści (wyjaśnienia E i F, bardzo krótkie polecenia) nieruszone.
SCALENIE3 GOTOWE
