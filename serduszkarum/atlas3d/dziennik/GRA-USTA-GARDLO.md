07:09 start USTA-GARDLO; kopia gra_du
07:15 pole i siatka: dołki nagłośniowe + osobny liść (pierwsza wersja), poprawiam nachylenie
07:18 kształt dobry (liść osobno za rowem); poprawiam barwy, fałd, połykanie; równolegle pomiar poślizgów
07:22 budowa du3 z nowym kształtem; podpisy, warunek połykania, pomiar poślizgu
07:28 kształt gotowy (du4): rów, fałdy, liść; zostają: połykanie w dołku, podpisy, boty, poślizg
07:34 du7: fizyka (trzymanie na stromym boku, krawędź), podpisy, połykanie; trwają sprawdziany
07:36 WGRANE do T3/gra: nagłośnia z dołkami, fizyka (pierwsza partia), podpisy
07:37 z rowu wychodzi się w obie strony (7 miejsc × 2, 2–15 s), wejścia ok; szukam przyczyn 'powrotu do dobrego miejsca'
07:39 wgrane: gora.js (fala w zachyłku nie miażdży, łagodniej na nasadzie języka)
07:43 z daleka brzeg języka jeszcze zasłania rów; obniżam nasadę i ściemniam zejście, żeby przerwa była widoczna od razu

## Co zrobione (wszystko w T3/gra; budowa próbna cache/pt/du_wsp)
**1. Nagłośnia przebudowana.** Nasada języka opada stromo (do 5,4 mm głębiej niż w atlasie, guzki migdałka zostały) i ciemnieje; za nią rów: dwa dołki nagłośniowe, ok. 17 mm wzdłuż drogi (ok. 9 wysokości maskotki), dno 2–4 wysokości poniżej brzegu języka; na dnie cienki fałd językowo-nagłośniowy pośrodkowy, z boków fałdy boczne i gardłowo-nagłośniowe; dopiero za rowem blady, żółtawy liść nagłośni, przyczepiony nisko. Koniec liścia jest niżej niż nasada. Za nim przedsionek krtani, z boków zachyłki gruszkowate.
- Kształt: `dolki()` w narzedzia/usta_pole.py. Liść, barwy i cień: usta_siatka.py oraz `naglosnia` w swiat/jama-ustna.js. Położenie i gięcie: jedna stała `NAG` w swiat/usta-os.js (biorą ją cieniowanie, zderzenia i mapy; te same liczby są w `nagl_zegnij` w usta_siatka.py). Opis nagłośni w dziale 0 PROJEKT.md jest nieaktualny (nie mój plik).
- Połykanie: liść kładzie się na wejście do krtani; kogo fala zastanie w rowie, tego przenosi bokiem nad zachyłek (nowe punkty drogi w gora.js).
- Porównanie przed/teraz: gra_du/gra/podglad/pt/nag_porownanie.jpg, widok gracza: g10.jpg (tam samo).
**2. Poślizg.** `silnik/fizyka.js`, dla całej gry: na boku od 56° do 78° maskotka bez gałki stoi, z gałką w dół schodzi równo 1,7 wysokości/s, w bok idzie wolniej (`TRZYMA`); na krawędzi zatrzymuje się na 0,4 s (biegnąc 0,2 s) albo idzie wzdłuż niej i schodzi dopiero, gdy gracz dalej tam napiera (`BRZEG`). Skok działa bez zmian.
- Wytrysk śliny spod języka wyrzucał bez ostrzeżenia: teraz 1,6 s wcześniej rosną tam krople, a pole działania jest mniejsze.
- Fala połykania: na nasadzie języka nabiera siły stopniowo; w zachyłku gruszkowatym niesie, ale nie miażdży.
- Narzędzie: `W2R=<budowa> node gra/narzedzia/du_poslizg.js poz gora:26:78:4` (świat:od:do:krok).
**Podpisy:** `narzedzia/du_podpisy.py` wkłada z podpisy_licz.mjs tylko świat „gora”, reszta podpisów zostaje.

## Sprawdzone na końcowej budowie (o ile nie napisano inaczej)
- Losowy spacer po języku, jego brzegach i zębach (s 26–78, 117 startów, 13 min gry): przed: 5 porwań przez wytrysk, 3 zjazdy, 52 spadki wyższe niż 1,2 wysokości; teraz 0 porwań, 0 zjazdów; spadków 34 (budowa du7, ta sama fizyka; na końcowej nie spisane). Zostało 12 krótkich odchyleń w bok (10 przed): wspinanie ze śliny na ścianę (4,5 wysokości/s, robi to gra.js) i ocieranie się o ścianę.
- Z rowu wychodzi się w obie strony (7 miejsc × 2): w tył 2–6 s, w przód 11–15 s (budowa du11, te same pliki moje).
- Bot droga (cała gra) i wstecz od przełyku (gora 240 → wargi): bez utknięcia (du11). Bot wstecz przez całą grę: bez utknięcia na du8, przed ostatnim obniżeniem nasady języka.
- 21 wejść i wyjść nowych miejsc (n3_wejscia.js poz): źle 0 (du7). Karty (pt_karty.js): bez błędów; 6 kuleczek ust i gardła zebranych na piechotę.
- Żołądek i jelita (du7 obok próby 13): poślizgi w żołądku nieco rzadsze, w jelitach podobnie; „szybciej” to prąd na pustych odcinkach.
- Kamera w gardle: 0 klatek w ścianie na 2306.
## Zostało
- W żołądku i jelitach strażnik nadal czasem przenosi maskotkę do ostatniego dobrego miejsca (kilka razy na 80–90 startów, tak samo jak w próbie 13).
- tematy_licz.mjs --2 nie puszczany: jedyna kuleczka gardła leży na nasadzie języka i jest do zebrania.
GOTOWE
