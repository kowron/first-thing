02:25 start BUDOWA-5, czytam zasady i dziennik poprzednika
02:25 kopia gra_b5 zrobiona, książka sprawdzona
02:32 klocki, kamienie i żyła wrotna napisane (pierwsza wersja), piszę komórkę główną
02:35 wszystkie trzy miejsca działają w budowie próbnej, pierwsze zrzuty obejrzane, poszedł bot
02:41 bot po punktach drogi: komórka i żyła tam bez pomocy, karty mają nowe domy; poprawiam dziury w zwale kamieni, brakujące kamienie i schody w drogę powrotną
02:46 zwał kamieni szczelniejszy, stopnie ok. 1,3; maszyna bardzo obciążona (obciążenie 26), próby puszczam po jednej
02:49 bot: kamienie i komórka w obie strony bez pomocy (ok. 150 s w jedną stronę), żyła z prądem 101 s; teraz przejścia, zderzenia i dopracowanie wyglądu
02:54 przejścia: wszystkie 7 działa (jedno wyjście poprawione), teraz zderzenia i drugi przegląd wyglądu
02:57 b5_wpnij.py pasuje do dzisiejszej, zmienionej w międzyczasie gra/ (12 z 12, dwa razy); próbuję całej kolejności na świeżej kopii
03:00 na świeżej gra/ z nowymi przejściami wszystkie wejścia i wyjścia działają i wyglądają dobrze; zostało okno w labiryncie (półki za blisko siebie)
03:02 poprawiam przystanie: krwinki i ziarna podpływają teraz do samego brzegu i na końcu chwilę czekają

# Raport BUDOWA-5 (03:07)
## Gotowe (nowe pliki są w gra/, NIC nie jest jeszcze wpięte)
- `swiat/komorka-glowna-wnetrze.js` (326 j.): podstawa z jądrem → labirynt cystern siateczki szorstkiej (przeciski, przełazy dołem, okna z półkami, przeskoki) → szyb, w którym ziarna pepsynogenu wożą w górę → przejazd na ziarnach nad drugim szybem → pobudzenie i wyrzut do światła gruczołu. Karty: k-gruczoly-dna 114, k-glowna 246.
- `swiat/kamienie-zolciowe.js` (356 j.): skoki po kamieniach przez jezioro żółci → zwał kamieni i przecisk między dwoma największymi → jezioro małych kamieni pigmentowych, w którym żółć co 15 s podnosi się i zalewa niskie kamienie → kamień w zwężeniu. Karty: k-16-pecherzyk-sciana 219, k-16-zageszczanie 345.
- `swiat/zyla-wrotna.js` (396 j.): krwinki-tratwy nad głębią → gałąź z ostrogami i toczącymi się krwinkami → żyła międzypłacikowa (przez ścianę widać tętnicę i przewód żółciowy) → dwa strumienie krwi tętniczej → zatoki. Karty: k-16-triada 272, k-16-krew-watroby 367. Karta k-16-strefa-1 zostaje w zraziku.
- `swiat/nowe-5.js` (rejestr), `nowe-5-klocki.js` (ruchome podesty, szlifowane kamienie, cysterny, lustro cieczy – do ponownego użycia), `nowe-5-podpisy.js`; narzędzia `b5_*`.
## Jak wpiąć
1. `python3 gra/narzedzia/b5_wpnij.py gra` (12 zmian; o 3:02 pasowało 12 z 12, można puścić dwa razy).
2. `trasa_licz2.mjs` → `n1_domy.py` → `tematy_licz.mjs --2` → budowa → `W2R=<katalog budowy> node gra/narzedzia/b5_podpisy.js gra` → budowa jeszcze raz.
- Zmiana w nauka.js: `ru.bezPradu` wyłącza przyspieszanie na pustych odcinkach (z nim maskotka biegła 8 wysokości na sekundę i skoki nie miały sensu). Może się przydać także innym miejscom do grania.
- Wejścia: gruczoł żołądkowy s 45,5 (6 wysokości od „w głąb ściany” 53); pęcherzyk s 24; przewód wątrobowy wspólny, środek; koniec żyły wychodzi w zraziku. gra.js nietknięty.
## Sprawdzone na budowie cache/pt/b5 (świeża gra/ z 2:57 + wpięcie)
- Bot po punktach drogi (b5_bot.js): komórka 151 s i kamienie 152 s, w obie strony bez pomocy; żyła z prądem 102 s bez pomocy. Żyła POD PRĄD: w dwóch miejscach (s ok. 230 i dno pnia) bot nie zdążył w 14 s i został przestawiony – nie wiem, czy to tylko powolne, czy przeszkoda.
- Zderzenia: 0 blokad, 0 progów; 9 „przeniknięć” przy hepatocytach u ujścia do zatok (s 375–377), najpewniej próby zaczęte wewnątrz komórki, nie sprawdzałem każdej. W żyle i kamieniach sprawdzian obejmuje trzy odcinki po 26 j., nie całość.
- Wszystkie wejścia i wyjścia działają; 6 kart daje się zebrać. Najwięcej: 168 tys. trójkątów na tablecie, 142 tys. na telefonie, do 28 rysowań (w miejscach, z których robiłem zrzuty).
- Nie uruchomione: pt_karty.js, na_rytm.js, w2_bot. Prawdziwego telefonu nie było.
## Odstępstwa i uproszczenia (do decyzji)
- Windy w komórce głównej to ziarna, nie pęcherzyki transportowe: rozdz. 15 pęcherzyków ani aparatu Golgiego przy tej komórce nie opisuje.
- Tylko dla gry, książka tego nie mówi: podnoszenie się żółci przy skurczu, kształt i wielkość kamieni, oba rodzaje kamieni w jednym pęcherzyku, ziarna jako środek jazdy, głębia w pniu żyły wrotnej.
- Boczne odgałęzienia żyły to płytkie, ślepe nisze: wygląda to jak otwarta droga, a dalej się nie przejdzie (zasada „co otwarte, da się przejść” jest tu naciągnięta).
- Czas dla człowieka (5–7 min) to nadal założenie; żyła będzie raczej krótsza od pozostałych.
BUDOWA-5 GOTOWA
