# Prototyp C – „Papierowy teatrzyk”

## Pomysł
Każdy ekran jest scenką z papieru w pudełku ze światłem: w pasie nagłówka wycięte jest okno, a w nim stoją jeden za drugim plany z kartonu – z krawędzią cięcia, fakturą i miękkim cieniem. Rozdział to książka pop-up, z której wstaje jego narząd. Światło i cień robią całą robotę, kolory są te same co dziś. **Im więcej umiesz, tym jaśniej i pełniej:** w pudełku robi się widno, w wiaderku podnosi się poziom, zapalają się żarówki w falbance, a w książce kolejne składki wachlarza.

Bez twarzy, oczu i stworków (zasada z 22.12): oba plakaty to **bukiety z wiaderka**, w których każdy narząd stoi na własnej, prawdziwej łodydze. Każdy ekran sprawdzony próbą „zmrużonych oczu” (`zmruz.py`).

## Ekrany prototypu
1. **Wiaderko z brzuszka** (`SC.pok`, `src/te_scena.js`): krezka z jelitem cienkim na naczyniach krezkowych górnych, żołądek na dwunastnicy, wątroba na przewodzie żółciowym; kątnica z wyrostkiem przewiesiła się przez brzeg i się kołysze. Wiaderko w paski ma podziałkę: poziom = ile już umiesz.
2. **Wiaderko z 😏** (`SC.mp`, `src/te_scena_mp.js`): nerka-kwiat na moczowodzie, macica na pochwie, jądro na powrózku zwisa przez brzeg. Dowcip siedzi w zestawieniu, nie w minie.
3. **Rozdziały Nerka i Żołądek** (`T.Pop`, `src/te_pop.js`): książka otwiera się, wachlarz się rozkłada, narząd składa się w trzech planach. Składki wachlarza = przerobione podrozdziały. Działa we wszystkich 23 rozdziałach, na stronach pytań i w Łacinie.
4. **Spis treści** (`wyMini`, `T.mini`): wszystkie 23 miniatury stoją na liniach wierszy jak na półkach; limonkowa kartka pod spodem świeci mocniej z postępem. W nagłówku książka z trzema narządami.
5. **Nagroda** (`src/te_nagroda.js`): pierwszy raz „Przerobione” – pół rozety w bursztynie, narząd tylko wygląda; „Umiem” – zza paska rozkłada się cała rozeta, wstaje narząd z tego pytania, sypie się konfetti z dziurkacza. Ok. 2 s, niczego nie blokuje.

Przy pierwszym wejściu na plakat podnosi się plisowana kurtyna. Falbanka to rampa: żarówka w każdej muszli (limonka = umiem, bursztyn = do powtórki). Głębia reaguje na przewijanie, kursor i – na Androidzie – przechył telefonu.

## Jak to jest zrobione
- `zloz.py` składa `template.html` z czystego `tools/template.html` i `src/*`; `buduj.sh` = szablon + strona. W szablonie zmieniają się tylko: CSS plakatu, dawny generator wycinanek (usunięty), miniatura w wierszu spisu, wywołanie nagrody i odświeżenie postępu. Dane, zapis postępu, trasy i układ bez zmian.
- Rysunki powstają w przeglądarce z kodu (`te_silnik.js` – kartka, cień, faktura; `te_narzady.js` – 25 motywów), więc każdy sam przybiera kolory działu. Waga: +113 KB.
- **Nowa wycinanka:** `def('id', szer, wys, function(g){ g.p(kształt, 'kolor 1–6', {h: wysokość nad spodem}) … })`. `id` rozdziału = `id` motywu i od razu działa w spisie, nagłówku, pytaniach i nagrodzie.
- Napisy są nietykalne: okno wycina się wokół prawdziwych prostokątów tekstu, książka staje tylko w wolnym miejscu.
- Płynność: rysowanie w kawałkach (`T.zlec`), gotowe obrazki w pamięci, nagroda rysowana z wyprzedzeniem; ruch to tylko `transform`/`opacity`, poza ekranem i po 14 s bez gestu staje.

## Jak rozwinąć na resztę strony
- **Łacina:** 6 światów jako kolejne scenki (dziś książka/wachlarz z motywem świata); ikony kafelków z `T.mini`; karta postępu jako wiaderko z podziałką.
- **Fiszki:** odwracanie jak zagięta kartka, przejście między zestawami = zmiana dekoracji zza kulis, wynik = scena w pełnym świetle.
- **Rozdział:** ramki „Zapamiętaj” jako odgięte karteczki, ryciny w wyciętym passe-partout, koniec rozdziału = zamykana książka, z której wystaje narząd następnego.
- **Drobiazgi:** kropki stanów jako żarówki, puste stany jako scena przed premierą.
- **Szybkość:** zapisanie gotowych obrazków w przeglądarce (IndexedDB), żeby przy kolejnych wizytach nic się nie rysowało.

## Świadomie nieruszone
Usterki z briefu poza ekranami prototypu, fiszki, ramki, tabele, stopka, światy Łaciny.

Pod nową zasadę przerysowane zostały motywy, które coś przypominały: drogi moczowe (dwie nerki i pęcherz = buzia), przewód pokarmowy (głowa ptaka), jama ustna i podniebienie (paszcza), język z nagłośnią (owad), macica z dwoma jajowodami (postać z rączkami – teraz przydatki są po jednej stronie, po drugiej odcięte jak w preparacie). Rozdział „Moszna, powrózek nasienny, prącie…” pokazuje gruczoł krokowy, bo przekrój prącia sam układał się w twarz.

## Sprawdzone
- Chromium, telefon 390 i komputer 1280: wszystkie 142 widoki (2 plakaty, spis, Łacina, 23 rozdziały, 115 pytań) – konsola czysta, ozdoba nigdzie nie leży pod napisem, nic nie przewija się w bok. Wcześniejsza wersja tak samo na 320 i 820; 430, 1180 i 1440 obejrzane na zrzutach.
- Układ: położenie i rozmiar każdego napisu i przycisku co do piksela jak w obecnej stronie (`uklad.js`, 7 widoków na telefonie i komputerze).
- WebKit (silnik Safari, wersja linuksowa): ekrany wyglądają tak samo. **Na prawdziwym iPhonie i iPadzie nie było jak sprawdzić** – przed wdrożeniem trzeba tam obejrzeć płynność.
- Ograniczony ruch (bez kurtyny i rozety, wszystko na miejscu) i druk (ozdoby znikają).
