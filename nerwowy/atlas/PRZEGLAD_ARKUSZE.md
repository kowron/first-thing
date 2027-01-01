# Przegląd arkuszy – usterki dla autorów

Obejrzane na arkuszach z `narzedzia/testy/arkusze.mjs`: tablet poziomo w nocy (wszystko) i komputer 1440×900 w dzień (okolice 3D, oko, ucho, co dziesiąty schemat). Stan: commit `6c288fd` i schematy z `79952c9`; okolice mózgowia obejrzane drugi raz (noc, tablet) na `0a18044`. Rysowanie bez karty graficznej – o płynności i ostrości te arkusze nic nie mówią. Numer po usterce to arkusz (`noc` = `tablet-noc`, `noc2` = `tablet-noc-nowe`, `komp` = `komputer-dzien`).

## Tura 5 – część B

Przegląd po zmianach z ostatniej doby (wybór przygaszający resztę, szkielet w naturalnych barwach, telefon z 8 podpisami i schematem na cały ekran, nowe preparaty głowy i skóry, przesunięte segmenty rdzenia), zbudowane z `58efe14` (`zbuduj.py scal`: 0 błędów kontroli i przeglądarki, wersja `07f942f9`). Obejrzane: cała postać, okolice szyi, kończyn, tułowia, układ autonomiczny, trzy okolice rdzenia i drogi długie, głowa (nos, oczodół, twarz, szczęka i język, podstawa czaszki) oraz Skóra, Oko, Ucho i Język. Bez kości skroniowej i okolic komór mózgu. Rysowanie bez karty graficznej. W każdej okolicy widok domyślny, widoki z paska, wybór drobnego nerwu i dużej struktury; na telefonie w pionie także schemat z karty i powrót (komputer: tylko widok domyślny i jeden wybór). Nic poniżej nie jest poprawione.

Arkusze w `tura5b/`: `td` telefon pion dzień (`telefon-dzien`), `tn` telefon pion noc (`telefon-noc`), `tab` tablet poziomo noc (`tablet-noc`), `pion` tablet pionowo dzień (`pion-dzien`), `poz` telefon poziomo (`poziom-dzien`), `komp` komputer (`komputer-dzien`); liczba to numer pliku `ark-NN.jpg`. Najważniejsze sześć: `tura5b/top6.jpg`.

### 15 najważniejszych

1. ✔ **Naprawione (próba `widac.mjs`).** **Szczęka i język · wybór „Struna bębenkowa”** · wszystkie układy: wybranej struny nie widać wcale, bez podpisu i podświetlenia, kadr pokazuje górę czaszki-ducha. (td 18, tn 18, tab 14, pion 12, poz 10) → silnik / dane okolicy
2. **Oczodół · wybór „Nerw wzrokowy”** · wszystkie układy: z lewej w powietrzu wisi odcięty pęk pomarańczowych włókien, niczym niepołączony z preparatem. (td 17, tn 17, tab 13, pion 12, poz 10, komp 4) → dane okolicy (bryła) **✔ poprawione (dane):** były to włókna nerwu z drogi wzrokowej po prawej stronie, której w tym preparacie nie ma (`moje=2` zapalało obie strony).
3. ✔ **Schematy-rysunki na telefonie są maleńkie** · wąski pasek na środku pustego ekranu, napisy kilka punktów: nerw wzrokowy, nerwy węchowe, dwa nakłucia, kanał środkowy, czucie zębów i podniebienia, „im wyżej, tym więcej”, splot podbrzuszny dolny, nerw bloczkowy w pniu, gruczoły skóry, małżowina, pętla szyjna, pień współczulny, język, ciałka czuciowe, róg boczny. (td 12, 13, 15, 17, 19, 21, 22; tn 17) → powłoka (schematy)
4. ✔ **Schemat z karty: wszystko poza wybraną gałęzią prawie znika** · nazw sąsiadów nie da się przeczytać, w nocy szczególnie (gałąź brzeżna żuchwy, nerw biodrowo-pachwinowy, sromowy, podrzepkowy, oczny, tętnice rdzenia, legendy z numerami). (td 8, 9, 18, 19; tn 5, 11, 17, 18) → powłoka (schematy)
5. ✔ **Naprawione (próba `widac.mjs`).** **Po wyborze kadr nie podchodzi do struktury** · model zajmuje górną połowę lub środek i jest za mały, żeby coś rozpoznać: małżowina, tkanka podskórna, ciałka dotykowe, podudzie i stopa (nerw piszczelowy), pień współczulny, jądro pośrednio-boczne (trzy cienkie patyczki), drogi korowe, nić końcowa. (td 10, 11, 13–15, 20, 22; tab 10, 15; poz 5, 6) → silnik
6. ✔ **Naprawione (próba `widac.mjs`).** **Podstawa czaszki · wybór nerwu bloczkowego lub trójdzielnego** · cały ekran to szary mózg-duch z kłębem półprzezroczystych nitek; bloczkowy jest włosem, trójdzielny gęstwiną, nie wiadomo, gdzie się patrzy. (td 16, 17; tn 16; tab 12; pion 11; poz 9) → silnik
7. ✔ **Naprawione (próba `widac.mjs`).** **„Skóra całego ciała” · wybór nerwu przeponowego** · nerw narysowany na wierzchu nieprzezroczystej skóry, z gładką „plastikową” klatką i twarzą bez rysów; wygląda jak kreska po skórze. (td 2, tn 1, tab 1, pion 1, poz 1) → silnik / dane okolicy
8. **Nos · wybór „Nerwy węchowe”** · preparat nosa znika, pojawia się cała szklana czaszka z mózgiem, nagłówek zmienia się na „Układ nerwowy / Zmysły”, a wybrany pęczek jest drobny. (td 19, tn 19, tab 14, pion 13, komp 5) → dane okolicy **✔ sprawdzone – to nie błąd atlasu:** skrypt przeglądu co 31 zrzutów otwierał stronę od nowa i ten wybór robił już z całej postaci (tak samo „układ autonomiczny · nagłówek” na liście okolicami). Wybór w preparacie nosa w nim zostaje.
9. ✔ **Telefon · nagłówek zderza się z przełącznikiem widoków** · przy dwuwierszowym tytule podtytuł wchodzi pod pigułki („Opony i naczynia rdzenia”, „Splot lędźwiowo-krzyżowy”), a długie podtytuły są ucięte wielokropkiem (szyja, tułów, klatka, miednica, układ autonomiczny). (td 7, 11; tn 5, 11) → powłoka
10. ✔ **Tułów · „pola Heada” na telefonie** · w pionie legenda to same kolorowe kropki bez nazw; poziomo nazwy legendy nachodzą na podpisy modelu („przełyk”, „wątroba”, „jelito cienkie” jedno na drugim). (td 6, tn 5, poz 3) → powłoka
11. **Twarz · mięśnie wyrazowe i wybór w nerwach twarzy** · nos to szaroniebieski stożek jak dziób, obcy wśród naturalnych tkanek. (td 18, tn 17, tab 13, pion 12, poz 10) → wygląd bryły **✔ poprawione (wygląd):** nos z jasnymi chrząstkami na miękkiej tkance skrzydeł, mięsień skroniowy jako wachlarz pęczków, mięsień czołowy szerszy, ścięgna bez białych plam. `wizja/wyglad-resztki-przed-po.jpg`
12. ✔ **Pasek widoków leży na modelu** · tablet, komputer i telefon poziomo: przykrywa nerkę i jądro w polach Heada, dół splotów, rdzenia, opon, twarzy i pni w drogach; poziomo także dół mięśni głowy i grzbietu. (tab 4, 8, 9, 13; poz 3, 10; komp 4) → powłoka / silnik (kadr)
13. ✔ **Karta na telefonie ucina treść w pół wiersza** nad „Rozłóż na schemat” („Czuje… i stopa”, „Gałęzie”, „Którędy biegnie”), bez wyraźnego znaku, że da się przewinąć. (td 3–5, 10; tn 1, 5; poz 1, 5, 10) → powłoka
14. **Drogi długie** · drogi jako cienkie kreski w ledwo widocznym szklanym mózgu, w nocy niemal bez mózgu; połowa ekranu pusta, nazwy w pigułkach skrótowe („twarz”, „czerwienna”). (td 15, tn 14, tab 10–12, pion 9–10) → wygląd bryły / silnik **✔ poprawione (wygląd):** drogi leżą na otwartym mózgowiu, pniu i rdzeniu z tkanki; w „całości” obok rdzenia stoją trzy powiększone przekroje z polem drogi. `wizja/wyglad-resztki-przed-po.jpg`
15. **Rdzeń i wnętrze rdzenia · napisy na modelu i patyczki** · „segmenty a kręgi” ma drobne napisy wypalone na kościach (nieczytelne na telefonie), „ośrodki autonomiczne” maleńkie Th/L i cienkie klamry, „słupy” i „jądra” to trzy cienkie patyki. (td 13, 14; tn 13; tab 9, 10; poz 7, 8) → wygląd bryły / dane okolicy **✔ poprawione (wygląd):** duże oznaczenia odcinków na trzonach i w kolumnie obok, słupy i jądra jako schodkowe preparaty, grubsze klamry. `wizja/wyglad-resztki-przed-po.jpg`

### Pełna lista okolicami

**Cała postać i skóra ciała**
- domyślny · td, tn: „Pomiar płynności” leży na nogach postaci, nad przyciskiem „Schematy”. (td 2, tn 1)
- „Skóra całego ciała” · widok otwierany identyfikatorem `calosc` · wszystkie: pusty ekran (znane z części A, z paska nieosiągalny). (tn 1, poz 1, komp 1)
- nerw przeponowy na skórze: punkt 7.

**Szyja, splot ramienny, kończyna górna**
- szyja, szyja głęboka · wybór · tn, tab: przygaszone otoczenie to fioletowobrązowa gęstwina, drobny nerw ginie wśród podobnych beżowych nitek. (tn 2, tab 2)
- splot ramienny · domyślny · td, tn: lewa połowa szyi i barku poza ekranem. (td 4, tn 3)
- „Szyja i kark”, „Szyja głęboka”: ucięte podtytuły (punkt 9).
- ręka · „trzy nerwy” · poz: suwak głębokości leży na podpisie „nerwy dłoniowe właściwe palców od nerwu łokciowego”. (poz 3)

**Tułów, klatka, brzuch, miednica, układ autonomiczny**
- tułów · nerwy międzyżebrowe · tn, pion, poz: sześć–osiem dużych podpisów z łaciną stłoczonych na żebrach zasłania to, co pokazują; poziomo wychodzą poza model i górną krawędź. (tn 5, pion 4, poz 3)
- tułów · pola Heada: punkty 10 i 12.
- klatka · domyślny: pełne kremowe żebra i pomarańczowe nerwy międzyżebrowe o zbliżonej jasności, dużo liliowych nitek – gęsto. (td 6, komp 2)
- miednica · splot podbrzuszny dolny · td, tab: długie cienkie szare pręty przez cały ekran jak druty. (td 8, tab 5)
- brzuch · splot trzewny · pion: narządy i aorta w brudnym fiolecie, kadr ucina nerki. (pion 4)
- układ autonomiczny · wybór nerwu trzewnego: nagłówek okolicy zamienia się na „Układ nerwowy / Zmysły”. (tab 7, td 11)

**Splot lędźwiowo-krzyżowy i kończyna dolna**
- udo, podudzie, stopa · wybór: pole skórne to gruba niebieska pętla obrysu, wygląda jak kolorowanka i konkuruje z wybranym nerwem. (td 9, 10; tab 6, 7; komp 3)
- splot lędźwiowo-krzyżowy · domyślny · tab: dół pod paskiem widoków; na telefonie tytuł i pigułki się zderzają. (tab 5, td 8)
- mapa skóry kończyn · telefon: brzegi preparatu ucięte. (td 10)

**Rdzeń, opony, drogi**
- opony i naczynia · td, tn: nagłówek (punkt 9); tab: pasek widoków na dole preparatu. (td 11, tn 11, tab 8)
- rdzeń, wnętrze rdzenia: punkt 15; jądro pośrednio-boczne po wyborze ledwo widoczne. (td 14, tn 13)
- drogi długie: punkt 14.

**Głowa**
- szczęka i język: punkt 1.
- oczodół: punkt 2; nerw nadbloczkowy · komp, tab: linia podpisu biegnie przez cały oczodół. (tab 13)
- podstawa czaszki: punkt 6; „otwór szyjny” · td, tab: tak blisko, że kość wypełnia ekran i jest ucięta z czterech stron. (td 16, tab 12)
- twarz: punkt 11.
- nos: punkt 8.

**Zmysły**
- skóra · „opuszka palca” · td: klocek przy bokach na styk/ucięty; poziomo i tablet czysto. (td 20)
- skóra · wybór ciałek dotykowych · tn, pion: mały poszarzały pasek naskórka; suwak „złożone / rozsunięte” wystaje poza lewą krawędź (tablet pionowo). (pion 13, tab 15)
- język · brodawki okolone: widok za blisko, ucięty góra i dół, pigułki na języku. (td 21, tab 15, poz 12)
- język · struna bębenkowa: luźny żółty zawijas na języku-duchu, nie widać, skąd i dokąd idzie. (td 21, tab 16, pion 14)
- ucho · „z góry” · tab, td, poz: preparat ucięty krawędziami i wchodzi pod przyciski „Wejdź do ucha / Schemat”. (tab 16, td 21, poz 12)
- ucho · wybór n. VIII · pion, tab: preparat ucięty przy lewej krawędzi, podpis nerwu leży na tkance. (pion 15, tab 17)
- oko · telefon: wybór „m. prosty boczny” wsuwa oczodół pod rząd ikon „Oko / Ucho / Smak / Skóra”; pigułka „przyczepy” ucięta; podpisy w białych ramkach na kości i gałce. (td 1, 2)

**Wspólne**
- noc, telefon: przycisk „Schemat” (szkło na dole ekranu) ledwo widoczny, gdy leży na kościach. (tn 5, 13)
- punkty 3, 4, 13.

W porządku: widoki domyślne na telefonie w pionie (ok. 8–12 czytelnych podpisów), drzewka schematów nerwów, naturalna kość w dzień i w nocy (nerwy na niej czytelne), nos, powierzchnia rdzenia, ucho i język w widokach domyślnych.

### Czego nie sprawdzono

Kość skroniowa i komory. Spacer po uchu. Na komputerze pozostałe widoki i drugi wybór. Poziomy suwaka głębokości i suwaki rozsuwania. Arkusze `tn`, `pion` i `komp` przejrzane wyrywkowo, `td` i `tab` w całości. Gesty, obracanie, przybliżanie, płynność i ostrość, prawdziwe urządzenia.

## Tura 5 – część A

Okolice trybu zmysłów (powieki, skóra, język, ucho, błędnik, trąbka, kość skroniowa, ekran oka z oczodołem, spacer po uchu) i mózgowia, stan `0382865`; bez rdzenia, głowy obwodowej, tułowia, splotów, kończyn i map skóry całego ciała. Układy: tablet poziomo w nocy (`tura5/tablet-noc`, 307 kadrów), telefon poziomo 844×390 w dzień (`tura5/poziom-dzien`, 274), komputer 1440×900 w dzień (`tura5/komputer-dzien`, 66: widok domyślny i jeden wybór z listy). Rysowanie bez karty graficznej. Numer w nawiasie to arkusz (`noc`, `poz`, `komp`). Nic poniżej nie jest poprawione.

### 15 najważniejszych

1. **Telefon poziomo – model pod paskami i przyciskami** · większość okolic, widoki domyślne i z paska: półkule, płaty, koło tętnicze, pień, przekroje, układ limbiczny, skóra (suwak zakrywa dolne warstwy), język; na ekranie oka oczodół wchodzi pod ikony „Oko / Ucho / Smak / Skóra” (mięśnie, z góry, naczynia, przyczepy). (poz 17–18) → powłoka **Poprawione `f9689f2`, `79b508b`**: między przyciskami a paskiem widoków zostaje pas na model, to, co z niego wychodzi (długie preparaty), rozpływa się przy brzegach; po przybliżeniu widać całość.
2. **Po wyborze gubi się kontekst i struktura jest maleńka** · tablet noc (dzień: tło prawie białe): reszta modelu znika w ciemnym duchu, kadr zostaje z całego widoku. Najgorzej: tętnica łącząca przednia (kilka pikseli pod kropką), jądro nadwzrokowe, guz popielaty (strzępki), zbiornik międzykonarowy, przegroda przezroczysta, zachyłek nadszyszynkowy, jądro ruchowe n. V, otwór pośrodkowy, jądro zębate (porwany obrys), płacik dwubrzuścowy (pasek). → powłoka
3. **Oczodół · nerwy · karta „Nerw wzrokowy”** · tablet noc i telefon: złoty jest tylko kikut, pozostałe nerwy to przezroczyste smugi, a ich podpisy zostają i wskazują puste miejsca; z lewej „gałąź górna…”, „nerw bloczkowy”, „nerw odwodzący” stoją ciasno, linie przechodzą przez napisy. (noc 20, poz 18) → zmysły **Poprawione `7e8efd6`**: osłonka nerwu rozcięta, nerw widać na całej długości, bez szkła.
4. **Kość skroniowa** · domyślny: kość to beżowa płyta bez faktury, jak z kartonu; wybór „Nerw twarzowy”: ekran wypełniają grube pomarańczowe pętle, kość ucięta przy górnej krawędzi i pod kartą. Tak samo „nerw językowy” w Języku: wielka pomarańczowa pętla i język-duch. (noc 2 i 4, komp 1) → zmysły **Kość skroniowa poprawiona `ea43b21`** (nowy preparat); „nerw językowy” w Języku bez zmian.
5. **Gałka oczna wygląda jak szkło i plastik** · warstwy, kierunki, karta „Siatkówka”: błyszcząca fioletowa bańka, nie tkanka; w nocy ciemne warstwy zlewają się z tłem. (noc 19–20, poz 17) → zmysły
6. **Telefon poziomo – nazwa przy suwaku głębokości schowana pod paskiem widoków** · widać „żyły głęb…”, „komo…”, „układ li…”, „włókn…”, „wnętr…”. (poz 5, 10, 16) → powłoka **Poprawione już wcześniej (`46434f8`)** – przełącznik stoi w prawym rogu; potwierdzone na 844×390 i 740×360 (żyły, móżdżek).
7. **Telefon poziomo – karta się nie mieści** · „Należy do” przycięte pod przyciskami (kora wzrokowa, zakręt czołowy środkowy, zakręty poprzeczne, nerw twarzowy, jądra przednie wzgórza, dół międzykonarowy, jądra czuciowe n. V); w spacerze po uchu karta „Młoteczek” zakrywa zakładkę „Ślimak”, dochodzi do „Skoku” i urywa się na „Części”. (poz 12, 15, 19) → powłoka **Poprawione `503ec02`, `e711a10`, spacer `2353f9e`**.
8. **Widoki za blisko, ucięte krawędziami** · Trąbka (od boku, od dołu, przekrój wzdłuż), Język (brzeg, brodawki okolone), Międzymózgowie (od góry, od dołu), Komora trzecia (nadwzgórze, strop i splot); Powieki · kąt przyśrodkowy: cały ekran, rzęsy jak czarne patyki, łzy jako niebieskie kulki, „Schemat” na oku. → zmysły / mózgowie
9. **Splot i grudka jak koraliki** · Komora czwarta (strop od tyłu, splot), Komora trzecia (strop): grudka i kłaczki to prążkowane beczułki, splot naczyniówkowy to czerwone kulki. → mózgowie
10. **Skóra · klocek i warstwy** · jedno ciałko blaszkowate to gładkie liliowe jajo bez blaszek, drugie płaski krążek; gruba pętla nerwu obejmuje jajo zamiast do niego wchodzić; mięśnie włosów jak czerwone grabie, gruczoły łojowe jak żółte piłeczki, naczynia chłonne jaskrawozielone; „sieć nerwowa podbrodawkowa” wskazuje głęboki pionowy pień, nie siatkę pod brodawkami; w „warstwach rozsuniętych” dół pod suwakiem i paskiem. → zmysły **Poprawione `5120af3`, `592ef65`** (poza dołem pod suwakiem).
11. **Grube, jednolite rury i druty** · zatoki i żyły (granatowe), tętnice międzymózgowia (czerwone, uciekają z ekranu), drogi przez konary, „konary wzgórza” (chaos cienkich kresek), torebka wewnętrzna (wachlarz białych igieł). → mózgowie
12. **Błędnik · kikut nerwu** · kanciaste sześciokątne rurki ze schodkowym cieniem, na widoku domyślnym jak makaron. → zmysły
13. **Płaskie, jasne kości** · Podwzgórze · przysadka i siodło (kość na cały ekran, w nocy najjaśniejsza plama), Powieki · tarczki (wycinanka) i droga łez (fioletowe szkło). → mózgowie / zmysły
14. **Podpisy na tkance** · Komora trzecia · ściana boczna (także komputer: drobne ciemne napisy na brunatnej korze i pniu – prawie nieczytelne), przegroda, węchomózgowie, narządy podwyściółkowe. (komp 4) → mózgowie
15. **Ucho na tablecie w pionie – model za mały** (noc): od tyłu, od strony czaszki, z góry i w przekroju czołowym zajmuje ok. połowy szerokości i ćwierci wysokości; podpisy są już obok modelu. W „trzech częściach” linie do ucha wewnętrznego i n. VIII przecinają drobne struktury. → powłoka / zmysły

### Sprawdzenia

- Skóra po `bfd8b7e` („warstwy rozsunięte”, „włos i gruczoły”, nerwy, naczynia; dzień i noc): nic rażąco nie przenika; zostają uwagi z punktu 10, pomarańczowa nitka z haczykiem pod ciałkiem Ruffiniego i bardzo gęste naczynia.
- Ucho, tablet w pionie, noc (po `1fa2eed`): podpisy obok modelu – w porządku; wielkość modelu – punkt 15.
- Błędnik · „ślimak przecięty”, największe zbliżenie (po `496c599`), dzień i noc: włosowatych szpar nie ma.

### Uwagi okolicami

- **Powieki i łzy**: w przekroju powiek brzeg skóry ziarnisty.
- **Ucho i spacer**: na tablecie poziomo w nocy czysto („z góry” ucięte krawędzią). W spacerze wnętrze i przyciski zostają w nocy w jasnych barwach dziennych.
- **Trąbka**: przecięte mięśnie i ściany gładkie jak plastik.
- **Gałka · naczynia z kartą** (telefon): „tt. rzęskowe przednie” i „koło tętnicze większe” leżą na gałce.
- **Komory i zbiorniki, Żyły, Zatoki**: po wyborze patrz punkt 2.
- **Jądra podstawne**: w „warstwach” kawałki jak porwane blade skrawki w rzędzie, długie równoległe linie.
- **Włókna półkul · spoidła**: płaty jak pióra.
- **Jądra wzgórza**: na tablecie suwak „jąder” zdjęty w połowie rozsunięcia.
- **Schematy** (po jednym na okolicę, noc): czytelne i ciemne; drobne napisy w „pniu w plasterkach” i ścianach komory trzeciej; droga wzrokowa ciasno u góry; droga węchowa – pochyłe napisy na liniach.
- **Dotyk**: „wir” w Skórze ma 30×32 px.

Bez uwag (poza punktami 1–2): Drogi zmysłów, Półkule, Półkula przyśrodkowa, Podstawa mózgowia, Wyspa, Ośrodki korowe, Móżdżek, Wnętrze móżdżku, Pień mózgu, Dół równoległoboczny, Jądra nerwów, Wnętrze pnia, Śródmózgowie.

### Czego nie sprawdzono

Na komputerze: pozostałe widoki z paska, wybór z wyszukiwarki i schematy. Poziomy lewego suwaka (poza skórą). Więcej niż jeden schemat na okolicę, schematy w dzień. Obracanie, gesty, przybliżanie (poza błędnikiem). Nazwy łacińskie jako główne. Prawdziwe urządzenia, płynność i ostrość. Zmiany po `0382865`. Węch i smak nie mają osobnych okolic – oglądane w Języku i Podstawie mózgowia.

## Tura 4

Nowe widoki obwodowe (`2bf0a5b` … `6207f20`) i ucho po przebudowie, stan `18a22b5`. Obejrzane: tablet poziomo dzień, tablet w pionie dzień, telefon noc (arkusze `tura4-*`, po 50 kadrów: tułów, klatka, brzuch, miednica, kończyny, „Skóra całego ciała”, twarz, szyja, podstawa czaszki, nos, oczodół, karty po wyborze) i wybrane kadry w pełnej wielkości; ucho: pion dzień i telefon noc, po 8 kadrów. Pusty kadr `o-cala-postac/calosc` z uwag narzędzia pominięty – w atlasie nie da się do niego wejść.

### 10 najważniejszych

1. Karta „Nerwy międzyżebrowe”: segment tylko **Th1**, a to Th1–Th11. Błąd powłoki, nie okolicy (`silnik/powloka/karta.js` bierze segment pierwszego członu serii: `S.segr || S.seg`, `S = L[0]`); naprawa – zebrać segmenty wszystkich członów. Nienaprawione.
2. Nos i podniebienie: przecięte kości to jednolite beżowe płaty bez faktury (wycinanka z kartonu) na pół ekranu; nerwów prawie nie widać (nn. węchowe – kilka kresek, n. podniebienny większy – blady pasek); zęby ucięte dolną krawędzią (tablet, pion). → **częściowo poprawione** (`dc1879f`): widok zrobiony od nowa, z małżowinami, zwojem i jego gałęziami (17 struktur w pliku okolicy zamiast jednej), w dwóch ujęciach; zostają gładkie płaszczyzny przecięcia kości i zęby ucięte dolną krawędzią, telefon i pion nieobejrzane. → **poprawione** (`e9b78c2`): malowany przekrój z blaszką zbitą, beleczkami, zębem i tkankami miękkimi, reszta głowy zdjęta, zęby w kadrze; obejrzane w pionie, na telefonie i w nocy.
3. Tułów · „31 par i ogon koński”: nerwów rdzeniowych praktycznie nie ma (jasne kikuty, ogon koński ledwo widoczny) – widać kręgosłup, a „nn. szyjne / piersiowe / lędźwiowe” wskazują kość. **Poprawione `3409087`**: widok od tyłu do otwartego kanału, złote pary nerwów po obu stronach, nić z czterema zbliżeniami (szyjne, piersiowe, lędźwiowe, ogon koński).
4. Wybór struktury daje zły kadr (karta): Ręka (pion, telefon – cały tułów z mózgiem, dłoń maleńka), Udo i Podudzie (cała dolna połowa ciała, nerw cienką kreską), Splot ramienny („Pień górny” mały przy górnej krawędzi), Podstawa czaszki i Oczodół (n. wzrokowy maleńki na tle wielkiego bladego mózgu; tablet, pion). **Ręka, Udo, Podudzie, Ramię i Splot ramienny poprawione `078a916`, `22ea44f`** (pole `wyborTu=1`). → Podstawa czaszki i Oczodół **poprawione** (`757a6db`, `5cae332`, `34abd42`).
5. Widoki mięśni (Ramię i przedramię, Udo, Twarz): 12–14 barw legendy za bliskich (np. promieniowy / pachowy / piersiowe / mięśniowo-skórny; nadłopatkowy / łokciowy / piersiowo-grzbietowy). Tablet i pion: napisy legendy blade, w pionie leżą na miednicy, żebrach i mięśniach. Telefon: same kropki bez nazw (tak ustawiona powłoka: nazwy tylko w czasie dotyku) – nie wiadomo, który kolor to który nerw. **Kończyny poprawione `078a916`, `22ea44f`**: sześć grup, w pionie i na telefonie legenda z nazwami w rzędach pod obrazem. Twarz zostaje: 14 barw i same kropki na telefonie.
6. Mapy skóry okolicy (Podudzie, Twarz, „pola Heada”): brzeg znika przez ziarnisty raster – kropki, brunatna „włochata” plama u góry, kropkowany cień drugiej nogi; pod tytułem „Podudzie” stoi cała noga z brzuchem. **Poprawione `3409087`, `22ea44f`**: gładkie cięcie z grubością skóry i spodem, bez rastra (także Twarz i pola Heada); tytuł tych widoków to „Kończyna dolna” i „Kończyna górna”.
7. „Skóra całego ciała” · karta: pierwszy wybór wyrzuca z mapy skóry do zbliżenia barku z nerwami całego układu (zakładki „Układ nerwowy / Zmysły”) – użytkownik gubi planszę. **Poprawione `ef867ca`**: wybór zostaje na mapie i podświetla pole.
8. Jama brzuszna · splot trzewny: sam kręgosłup i pomarańczowy węzełek, bez aorty i narządów – nie widać, gdzie to jest. **Poprawione `313f8b1`**: aorta z gałęziami, odnogi przepony, nerki i nadnercza.
9. Oczodół oraz „Szczęka i język”: przezroczyste kości to kanciaste, „zgniecione” bryły, mięśnie oka gładkie jak plastik. → **poprawione** (`34abd42`, `a2f8bad`): oba widoki to teraz otwarte preparaty z kości i mięśni o naturalnym wyglądzie; w „Twarzy” doszły mięśnie wyrazowe (`757a6db`).
10. Ucho na tablecie w pionie: podpisy na modelu (niżej).

### Tułów, klatka, brzuch, miednica

- „pola Heada”: 8 prawie jednakowych brunatnoczerwonych kropek legendy, narządy jak z plastiku; tablet poziomo – „nerka i jądro” wchodzą pod pasek widoków (kropka na y≈727, pasek od 737).
- „gałęzie grzbietowe”: płat skóry jednolicie lawendowy i błyszczący jak tworzywo.

### Kończyny

- Splot ramienny · splot (telefon): splot zepchnięty w prawo i ucięty krawędzią, lewa połowa to same żebra.
- Ramię i przedramię · nerwy (telefon, pion): ręka mała w górnej części, dół ekranu pusty.
- Splot lędźwiowo-krzyżowy · otwory pośladka: mięśnie pośladkowe plastikowe, bardzo długie odnośniki.

### „Skóra całego ciała”

- Telefon: pola dotyku podpisów mają 21–24 px wysokości (najciaśniej dermatomy L1–S1, Th5–Th8) – dotyczy też innych okolic.

### Czaszka i twarz

- Podstawa czaszki · otwór szyjny: kość na cały ekran, płaska i gładka, nerwy wychodzą poza ekran, w pionie dół rozmyty rastrem.

Bez uwag: Ręka (nerwy, trzy nerwy), Stopa, Szyja i kark, Szyja głęboka, mapa nerwów skóry i dermatomy całej postaci, mózg od spodu.

### Ucho po przebudowie (podpisy na tle modelu)

Tablet w pionie:
- „z zewnątrz”: czysto.
- „od tyłu”: „n. twarzowy (VII)” i „n. przedsionkowo-ślimakowy (VIII)” na kości i pęczku nerwów; „małżowina uszna” końcem zahacza o małżowinę.
- „od strony czaszki”: tylko „n. przedsionkowo-ślimakowy (VIII)” zahacza o przeciętą tętnicę.
- „z góry”: wszystkie 7 podpisów na modelu (n. twarzowy, ślimak, kowadełko, struna bębenkowa, młoteczek, błona bębenkowa, tętnica szyjna wewnętrzna) – bryła zajmuje całą szerokość, prawy płat kości dochodzi do krawędzi.
- „przekrój czołowy”: „n. przedsionkowo-ślimakowy (VIII)” i „przewód słuchowy zewnętrzny” na małżowinie; „kosteczki słuchowe”, „błona bębenkowa”, „jama bębenkowa”, „tętnica szyjna wewnętrzna” zachodzą końcami na kość.
- „kosteczki słuchowe”: „m. napinacz błony bębenkowej” na mięśniu.
- „trzy części”: „n. przedsionkowo-ślimakowy (VIII)” na uchu wewnętrznym.

Telefon (noc): praktycznie czysto – podpisy stoją nad i pod modelem; jedynie „strzemiączko” styka się z brzegiem błony („od tyłu” i „trzy części” oceniane z miniatur).

## Tura 3

Wersja ze strony (`29c15fa`). Obejrzane: trzy okolice rdzenia, wszystkie widoki i karta (tablet poziomo dzień i noc, tablet w pionie dzień, telefon noc – arkusze `tura3-rdzen-*`), znak wczytywania, spacer po uchu w nocy, na komputerze i na telefonie trzymanym poziomo (`tura3-ucho-*`). Wybór struktur i halo tytułu sprawdzone też na nowszym kodzie (`3024d64`, `73620f5`) – bez zmian. Nie oceniane: ucho po obróceniu i mapka „z zewnątrz”, mapy skóry, mięśnie według nerwu, poprawki mózgowia i zmysłów (w toku).

### Rdzeń kręgowy (`dane/nerwy/` rdzenia i `silnik/src/`)

1. Wnętrze rdzenia · wybór ze szukania albo z listy (nie dotknięciem nazwy): **pusty ekran**, sama karta. Istota szara (sprawdzona na 4 urządzeniach), róg przedni, róg tylny, kanał środkowy, jądra ruchowe (tablet); droga grzbietowo-boczna prawie pusto – razem 6 z 14 pozycji okolicy. Dotknięcie nazwy na widoku działa. → **poprawione**: kadr liczy się tylko z brył, które po wyborze widać; struktura znana z samego przekroju prowadzi do kadru widoku. Próba `wybor.mjs --droga obie`: 115 wyborów w tej okolicy, 0 pustych ekranów.
2. „Opona twarda” ze szukania i „rdzeń kręgowy” z listy w okolicy: kamera patrzy od przodu, wybrana struktura jest schowana za trzonami kręgów. → **poprawione**: na strukturę wybraną ze szukania albo z listy patrzymy od strony, od której widok ma zdjęte łuki.
3. Długie preparaty wychodzą pod tytuł i pasek widoków. Telefon: opony warstwami, więzadło ząbkowane, tętnica wielka, żyły i sploty, koniec worka, stożek i ogon koński, ośrodki autonomiczne, kanał i komora końcowa. Tablet w pionie: opony warstwami, więzadło, tętnica wielka, żyły (góra i dół), koniec worka i stożek (góra), tętnice od przodu i „w kanale, od tyłu” (dół), kanał i komora. Tablet poziomo (tytułu nie zasłaniają, tylko dół pod paskiem): widoki opon poza przekrojem przez kręg, „w kanale”, „segmenty a kręgi”, „powierzchnia, od przodu”, „stożek”, „drogi w sznurach”, „kanał i komora”. → **poprawione**: preparat rozpływa się w tle przed tytułem i paskiem, na każdym urządzeniu i przy każdym obrocie.
4. Kadr po wyborze ze szukania · tablet: „istota biała” zjeżdża na dół pod pasek widoków, „opona miękka” zostaje maleńka i ledwie widoczna. → **poprawione**: struktura ciągnąca się przez cały preparat zostaje w kadrze widoku (także zwój, korzenie i tętnica rdzeniowa tylna).
5. „Ośrodki autonomiczne” · tablet: opisy odcinków (C8 … Co) są nieczytelnie małe. → **poprawione**: numery dwa razy większe, lędźwiowe i krzyżowe w dwóch kolumnach.
6. Zaznaczona opona twarda (po dotknięciu nazwy): prawie nie odróżnia się od wygaszonej reszty. → **poprawione**: wybrana tkanka ma ciepły odcień po obu stronach.

### Powłoka (`silnik/powloka/`)

1. Znak wczytywania: widać go i znika we wszystkich 12 próbach (Skóra, Błędnik, Opony i naczynia rdzenia × tablet, telefon × dzień, noc; paczki opóźnione o 1,8 s). Na 7 z 12 zrzutów pigułka była jednak pusta (nić akurat niewidoczna), a pod nią zostają blade nazwy z poprzedniego widoku.
2. Spacer · telefon w nocy, ciemne widoki (kanały, ślimak, „z zewnątrz”): tytuł i podtytuł rozmyte jasną poświatą. Reguła dla jasnej tkanki obejmuje nagłówek spaceru, a jej nocna wersja nie (`powloka.css`, `.an.an-tel.an-noc` – spacer ma `su-noc`).

### Spacer (`spacer/`)

1. Telefon poziomo: pasek miejsc urywa się na „Śli…”, choć przed przełącznikiem zostaje ok. 110 px (`.su-niski .su-miejsca { right: 316px }` rezerwuje miejsce na kartę także wtedy, gdy jej nie ma).
2. Noc (telefon, pion), komputer, telefon poziomo: poza powyższym bez nowych usterek; przełącznik nie leży na nazwach, 0 uwag z arkuszy.

### Czas pierwszego otwarcia (`5200913` → `29c15fa`)

Wydania zbudowane w czystej kopii i mierzone na przemian, na tej samej, mocno obciążonej maszynie. Mediany: tablet 18,4 → 20,0 s (po 13 pomiarów), telefon 17,7 → 19,3 s (po 8); czas procesora: tablet 5,31 → 5,51 s, telefon 4,81 → 5,59 s. Nowa wersja jest o kilka–kilkanaście procent wolniejsza, nie wielokrotnie: 32 s z pomiaru scalenia to obciążenie maszyny. Doszło: dodatkowa paczka `nerwy-glowa` (2,4 KB, `2bf0a5b`), 5–6 klatek rysowanych na starcie i 10 KB w wejściu po spakowaniu; liczba żądań ta sama, spis mniejszy na dysku.

## Tura 2

Obejrzane: tablet poziomo w dzień (`td` = `tura2-tablet-dzien`: wszystko), tablet pionowo w dzień (`pd` = `tura2-pion-dzien`: powłoka, okolice, oko, ucho; schematy co trzeci oraz drogi i połączenia), telefon w nocy (`tel` = `tura2-telefon-noc`: jak w pionie), tablet w nocy (`tn` = `tura2-tablet-noc`: powłoka, nowe okolice, wszystkie schematy; oko w `tura2-tablet-noc-oko`). Budowa z `2f33373` i poprawek powłoki. Nie oceniane (w toku): rdzeń kręgowy, ucho po obróceniu i mapa w spacerze, mapy skóry, mięśnie według nerwu, „miejsca” (poniżej wyjątki z tury 1).

### 10 najbardziej widocznych

1. Powieki i łzy: gałka to biała kula bez tęczówki i źrenicy, na wszystkich widokach z gałką, dzień i noc (zmysły) – td okolice-11, tn okolice-05.
2. `s-nerw-twarzowy` w nocy: pień i kość to wielkie białe plamy świecące na ciemnej kartce, napisy w nich nieczytelne (schematy) – tn schematy-02. → **poprawione** (`38c4c7e`)
3. Cała postać · Zmysły, tablet poziomo: brak kropki i nazwy „trąbka słuchowa…”, więc okolicy nie da się stąd otworzyć; w pionie i na telefonie jest (zmysły, układ nazw w `silnik/src/`) – td powloka-01, tn powloka-01. → **poprawione** (`f0281e3`)
4. Schematy z kilkoma planszami obok siebie na tablecie w pionie: rysunki maleńkie, a w `s-odplyw-plynu` podpisy plansz wchodzą na siebie (schematy) – pd schematy-08. → **poprawione** (`0cf6031`)
5. Spacer w uchu, tablet pionowo i telefon: przełącznik „w środku / z zewnątrz” leży na nazwach modelu (spacer) – pd ucho-01, tel ucho-01. → **poprawione** (`0a70d03`, `4c9a87e`)
6. Podstawa mózgu · hak: ciemne poszarpane płaty zasłaniają to, co widok pokazuje (mózgowie) – td okolice-04, pd okolice-04. → **poprawione** (`5933156`)
7. Jądra podstawne · warstwy: model maleńki na pustym ekranie (mózgowie) – td okolice-05. → **poprawione** (`acb7aab`)
8. Pień mózgu · karta „rdzeń przedłużony”: zaznaczenie to trzy oderwane kawałki daleko od siebie (mózgowie) – td okolice-12, tel okolice-11. → **poprawione** (`2284cac`)
9. Zbliżenia tak duże, że nie widać, co to za część (koło tętnicze, żyła podstawna, zbiorniki od dołu, przegroda, nerw okoruchowy) (mózgowie) – tn okolice-01…03, td okolice-12. → **poprawione** (`acb7aab`)
10. Podwzgórze · przysadka i siodło: siodło jako błyszcząca fioletowa bryła na pół ekranu (mózgowie) – td okolice-08, pd okolice-08. → **poprawione** (`92ea049`)

### Mózgowie i drogi (`dane/nerwy/`, `silnik/src/`)

Poza nadal aktualnymi punktami 2, 3, 4 i 6 z tury 1 (niżej):

1. Tętnice · koło tętnicze; żyły · żyła podstawna; komory i zbiorniki · zbiorniki od dołu · telefon i tablet, noc: kadr tak bliski, że nie wiadomo, gdzie się jest, nazwy na tkance, jasno – tn okolice-01, -02. → **poprawione** (`acb7aab`): szerzej – widać całą podstawę mózgu; na tablecie w „kole tętniczym” część nazw nadal na tkance.
2. Półkula od środka · kresomózgowie środkowe, przegroda, zakręty pod płatem · tablet noc i dzień: to samo – tn okolice-03. → **poprawione** (`acb7aab`)
3. Komora boczna · róg dolny, dno komory · tablet: ucięte z boków – tn okolice-03, td okolice-05. → **poprawione** (`acb7aab`): róg dolny szerzej; dno komory mieściło się już wcześniej.
4. Komora trzecia · nadwzgórze, ściana boczna, strop · tablet i telefon: za blisko, nie widać ścian komory jako całości – td okolice-08. → **poprawione** (`acb7aab`)
5. Komora trzecia · karta · tablet i telefon: wybrana komora ma dwa kolory (szarogranatowy i niebieski) – td okolice-08, tel okolice-07. → **poprawione** (`2284cac`): świeci jeden obraz komory.
6. Jądra nerwów · nerw okoruchowy, nerw VIII · tablet, pion, telefon: za blisko, nazwy na tkance – td okolice-12, -13, tel okolice-11. → **poprawione** (`acb7aab`): widać cały zarys pnia od konarów po rdzeń przedłużony; część nazw na tkance.
7. Pień mózgu · karta · wszystkie: rdzeń przedłużony zaznaczony trzema oderwanymi kawałkami – td okolice-12, tel okolice-11. → **poprawione** (`2284cac`): świeci cały rdzeń przedłużony, jedna bryła.
8. Jądra wzgórza · jądra · tablet: blade porwane strzępy w lewym górnym rogu – td okolice-07. → **poprawione** (`acb7aab`): strzępy to rozjaśniona kora z sąsiedniej okolicy; widok otwiera się lekko rozłożony.
9. Podwzgórze · całość, jądra, czynności · tablet: ogromne wzgórze ucięte w lewym górnym rogu – td okolice-07. → **poprawione** (`92ea049`): całe wzgórze w kadrze.
10. Podwzgórze · przysadka i siodło · wszystkie: siodło jak fioletowy plastik, wypełnia ekran – td okolice-08, tel okolice-06, pd okolice-08. → **poprawione** (`92ea049`): prawdziwa kość z otoczeniem, naczynia w barwach tkanek.
11. Włókna półkul · pęczki z bliska, torebka i wieniec · tablet: mózg ucięty od góry – td okolice-06, tn okolice-04. → **poprawione** (`acb7aab`)
12. Drogi długie · karta · tablet i pion: cała droga maleńka w lewym górnym rogu (w pionie ucięta) – td okolice-06, pd okolice-06, tn okolice-02. → **poprawione** (`2284cac`): po wybraniu długiej drogi zostaje kadr widoku.
13. Drogi długie · wzgórzowa, sznury tylne, czerwienna · telefon i tablet: kora ucięta u góry, dolne kropki przy samej krawędzi – tel okolice-02, td okolice-06. → **poprawione** (`acb7aab`, `2284cac`): na telefonie kropki trzymają się wyżej nad krawędzią.
14. Drogi zmysłów · kolano skroniowe · pion: gałka oczna ucięta lewą krawędzią – pd okolice-07. → **poprawione** (`acb7aab`)
15. Wyspa · otwarta bruzda, z tętnicą środkową · pion: mózg ucięty prawą krawędzią – pd okolice-04. → **poprawione** (`acb7aab`, `1655444`): usunięte też fioletowe widmo dawnego mózgowia w widoku z tętnicą.
16. Ośrodki kory · smak · telefon: płat kory smakowej wygląda jak ciemna dziura – tel okolice-04. → **poprawione** (`acb7aab`)
17. Karty w pionie (np. zakręt obręczy, opuszka węchowa): po wybraniu model zostaje maleńki i wyblakły z boku – pd okolice-04. → **poprawione** (`2284cac`): na tablecie w pionie model stoi pod kartą na całą szerokość.

### Zmysły, oko, spacer

1. Powieki i łzy · wszystkie widoki z gałką · wszystkie: brak tęczówki i źrenicy; skóra to klocek o zaokrąglonych rogach – td okolice-11, -12, tn okolice-05, pd okolice-11. → **poprawione** (`55aadd3`): tęczówka, źrenica, przejrzysta rogówka z odblaskiem i rąbkiem; skóra jest owalnym płatem, który zanika ku brzegowi.
2. Cała postać · Zmysły · tablet poziomo, dzień i noc: nie ma „trąbki słuchowej” (kropki ani nazwy) – td powloka-01. → **poprawione** (`f0281e3`): nazwy okolic nie podlegają limitowi ani odstępowi kropek; sześć okolic otwiera się na czterech urządzeniach.
3. Skóra · pętla, wir, łuk · wszystkie: trzy odciski bez nazw „pętla”, „wir”, „łuk” (są tylko grzebienie i dermatoglify) – td okolice-14, tn okolice-06. → **poprawione** (`55aadd3`): każdy wzór ma własny podpis i kartę.
4. Skóra · naskórek z bliska · tablet: cały ekran jasny, blade nazwy na różu słabo czytelne – td okolice-14, tn okolice-06. → **poprawione** (`55aadd3`, `3024d64`): płytka bez tkanki podskórnej, nazwy na tle.
5. Trąbka słuchowa · od gardła · tablet: bardzo blisko, ściana ucięta – td okolice-15. → **poprawione** (`55aadd3`): cała ściana w kadrze; po wyborze chrząstki mięśnie bledną.
6. Spacer · przewód, przedsionek, jama sutkowa · pion i telefon: przełącznik „w środku / z zewnątrz” zasłania nazwy („przewód słuchowy zewnętrzny chrzęstny”, „zachyłek eliptyczny”); na telefonie tytuł „Przewód słuchowy zew…” ucięty – pd ucho-01, tel ucho-01. → **poprawione** (`0a70d03`, `4c9a87e`): na telefonie i w pionie przełącznik po prawej, nazwy go omijają, tytuł się mieści.
7. Spacer · karta młoteczka · pion: karta zachodzi na przełącznik – pd ucho-01. → **poprawione** (`0a70d03`): z otwartą kartą przełącznik staje po lewej.
8. Spacer · jama bębenkowa · telefon: żadnej nazwy na ekranie – tel ucho-01. → **poprawione** (`adce964`): na ekranie pionowym spacer zaczyna od widoku młoteczka i błony, na starcie 2–4 nazwy.
9. Oko · oczodół · telefon: mały model, dużo pustego – tel oko-01. → **poprawione** (`adce964`): bryła na całą szerokość, nazwy na miękkim tle.
10. Oko: przełącznik „gałka / oczodół” na telefonie i tablecie w pionie ustawia teraz powłoka (koniec `silnik/powloka/powloka.css`) – warto przenieść do `oko/src/oko.css`. → **poprawione** (`c67570e`), wygląd bez zmian.

### Schematy (`schematy/`)

1. `s-nerw-twarzowy` · tablet noc: białe plamy tła (pień, kość) rażą, a podpisy na nich giną – tn schematy-02. → **poprawione** (`38c4c7e`)
2. `s-odplyw-plynu` · tablet pionowo: trzy maleńkie plansze, ich podpisy wchodzą na siebie; na telefonie (układ z numerami) jest dobrze – pd schematy-08. → **poprawione** (`0cf6031`): plansze jedna pod drugą, podpisy łamią się w szerokości swojej planszy.
3. `s-wstegi`, `s-przekroje-konczyny-gornej`, `s-opona-twarda`, `s-z-rdzenia-do-rdzenia-przedluzonego`, `s-zespoly-uszkodzen-pnia`, `s-miedzymozgowie-podzial`, `s-gruczoly-skory-miejsca` i podobne wieloplanszowe · pion: rysunki drobne, większość ekranu pusta – pd schematy-01, -02, -03, -04, -05, -09. → **poprawione** (`0cf6031`) we wspólnym układzie, dla wszystkich 72 schematów z planszami obok siebie: układ sam wybiera, ile plansz stoi w rzędzie i czy nazwy są z boku, czy w spisie pod rysunkiem.
4. `s-drogi-rdzeniowe-krotsze` · tablet: trzy małe przekroje w wąskim pasie pośrodku – td schematy-11. → **poprawione** (`0cf6031`): dwa w rzędzie i jeden pod nimi, o 29% większe.
5. `s-wzgorze-wejscia-wyjscia`, `s-wzgorze-specyficzne` · telefon (i w pionie ciasno): długie krzyżujące się odsyłacze, nazwy daleko od dróg – tel schematy-05. → **poprawione** (`0cf6031`): nazwa stoi na końcu swojej drogi, jądra mają numery i spis z grupami pod ryciną.
6. `s-nerw-twarzowy` · telefon z otwartą kartą: górna nazwa „n. strzemiączkowy” chowa się pod tytułem – zrzut pełnoekranowy `karta-telefon.png`. → **poprawione** (`2bdd759`)
7. `s-nerw-posrodkowy` · telefon: napis „g. do stawu łokciowego” ma 9 px – tel schematy-01. → **poprawione** (`2bdd759`, teraz 11 px). Pozostałe napisy poniżej 11 px na telefonie (dziewięć schematów, najmniejszy w `s-nerw-jezykowo-gardlowy`) → **poprawione** (`13e8878`, `bdd9215`): wszystkie 324 zmierzone, także po rozwinięciu gałęzi.
8. `s-splot-trzewny`, `s-autonomiczny-przeglad` · tablet: górne nazwy tłoczą się pod nagłówkiem (drobne) – td schematy-03, -04. → **poprawione** (`2bdd759`)
9. Dwa najsłabsze rysunki, `s-opona-twarda` i `s-skora-bruzdy-szwy-kaletki` → **narysowane od nowa** (`40e9ab3`, `bc0ec79`).

### Obwodowy (widoki w przebudowie)

1. Podstawa czaszki · mózg od spodu, otwór szyjny · wszystkie: fioletowe mózgowie z pomarańczowymi pierścieniami, „otwór szyjny” to nieczytelne zbliżenie – td okolice-09, pd okolice-09, tel okolice-08.
2. Kość skroniowa · widok · wszystkie: niebieska część ślimakowa wisi oderwana od reszty – td okolice-10, pd okolice-10, tel okolice-09.

### Naprawione w powłoce (tura 2)

- W nocy karta struktury, spis schematów, wyszukiwarka i wynik pomiaru są ciemne (`c0260ec`).
- Telefon: pasek widoków i tytuł czytelne na jasnej tkance, rozsuwak bez łamania podpisów, lista okolic bez wystającego przełącznika (`a66fb88`); przełącznik „gałka / oczodół” nie leży na ikonach zmysłów (`32a474d`).
- Telefon i tablet pionowo, cała postać · Zmysły: głowa postaci nie chowa się już pod rzędem zmysłów.
- Tablet pionowo, widoki zmysłów: rząd górny mieści się na ekranie (lupa wychodziła poza), przełącznik „gałka / oczodół” nie leży na „rogówce” ani na karcie (`067f9db`, `f1422b2`).

---

# Tura 1 (z potwierdzeniami z tury 2)

## Mózgowie (`dane/nerwy/`, `silnik/src/`)

1. `o-polkule-z-zewnatrz` · płat czołowy, ciemieniowy, skroniowy, potyliczny: reszta półkuli (odsłonięta istota biała) to jaskrawe, poszarpane bryły – w nocy najjaśniejsza rzecz na ekranie, odciągają od oglądanego płata (noc2 okolice-10). **poprawione, potwierdzone na arkuszu** (tel okolice-03)
2. `o-polkule-z-zewnatrz` · płat ciemieniowy, komputer: nazwa „szczelina podłużna” wskazuje puste miejsce nad modelem (komp; widziane na `6c288fd`). **nadal jest** (komputer, zrzut z tury 2) → **poprawione** (`acb7aab`): komputer, zrzut: nazwy już nie ma.
3. `o-podstawa-mozgowia` · hak: poszarpane białe powierzchnie w lewym górnym rogu (noc2 okolice-11). **nadal jest** – dziś to ciemnobrązowe płaty i porwane strzępy (td okolice-04) → **poprawione** (`5933156`)
4. `o-jadra-podstawne` · warstwy i przekrój poziomy: model mały w kadrze, większość ekranu pusta (noc2 okolice-11, -12). **nadal jest w „warstwach”** (td okolice-05); przekrój poziomy wypełnia kadr lepiej → **poprawione** (`acb7aab`, `3024d64`): „warstwy” otwierają się rozłożone także przy wejściu od razu w widok.
5. `o-komora-boczna` · otwarta od góry, dno komory: mózg ucięty górną i dolną krawędzią (noc2 okolice-12). **poprawione, potwierdzone na arkuszu** (td okolice-05)
6. `o-wzgorze` · przekrój przedni i tylny: nazwy stoją słupkiem na środku przekroju, na tkance, zamiast w kolumnach obok (noc2 okolice-13). **nadal jest** (td okolice-07) → **potwierdzone jako poprawione** (arkusze 31.12 po południu): na tablecie w poziomie i w pionie nazwy stoją w kolumnach po bokach; na telefonie przekrój jest w zbliżeniu, więc prawa kolumna nachodzi na tkankę.
7. `o-wyspa` · z tętnicą środkową: tętnica to kilka rozłącznych ciemnobordowych prętów (noc2 okolice-11). **poprawione, potwierdzone na arkuszu** (td okolice-04)
8. `o-miedzymozgowie` · całość, od dołu, od góry: nerw i pasmo wzrokowe jako fioletowe wrzecionowate bryły z ostrymi końcami, obok żółtych nerwów; dzień i noc (noc2 okolice-13). **poprawione, potwierdzone na arkuszu** (td okolice-07)
9. `o-osrodki-korowe` · wzrok: kadr ucina półkulę; na komputerze długie odsyłacze przez płat potyliczny (noc2 okolice-11, komp). **poprawione, potwierdzone na arkuszu** (td okolice-04)

Załatwione w międzyczasie: na `6c288fd` `scal` kończył się dwoma błędami kontroli (`tasma-naczyniowkowa` w dwóch okolicach); na `0a18044` – 0 błędów.

## Schematy (`schematy/`)

1. `s-droga-smakowa`: czarne groty strzałek na niebieskich liniach. **poprawione, potwierdzone na arkuszu** (td schematy-11)
2. `s-podzial-ukladu-nerwowego`: ramki grup nachodzą na siebie. **poprawione, potwierdzone na arkuszu** (td schematy-05)
3. `s-drogi-rdzeniowe-krotsze`, `s-wstegi`, `s-skrzyzowania-pnia`: rysunek bardzo mały, nazwy drobne, dużo pustego. **`s-wstegi` i `s-skrzyzowania-pnia` poprawione, potwierdzone na arkuszu (tablet poziomo, td schematy-06); `s-drogi-rdzeniowe-krotsze` nadal jest** (td schematy-11)
4. `s-narzad-spiralny`: na górnej krawędzi ryciny ciemna przerywana kreska, jak po ucięciu. **poprawione, potwierdzone na arkuszu** (td schematy-15)

(wszystkie: noc, arkusze `schematy-01…13`)

## Oko (`oko/`)

1. gałka · warstwy · karta: wygaszone warstwy to duże jasne półprzezroczyste krążki wychodzące poza ekran – w nocy rażą (noc oko-01). **w nocy poprawione, potwierdzone na arkuszu** (krążki przygaszone; `tura2-tablet-noc-oko/oko-01`); **w dzień nadal jest** wielkie blade koło za ekran (td oko-01) → **w dzień poprawione** (`adce964`): sąsiednie warstwy ledwo widoczne
2. Drobne, komputer: przy otwartej karcie (naczynia, nerwy) lewa kolumna nazw jest wąska i łamie je na 3–4 wiersze (komp oko-01). **poprawione, potwierdzone na arkuszu** (komputer, zrzut z tury 2)

## Ucho (`spacer/`)

1. jama bębenkowa (i karta młoteczka): maskotka zasłania nazwy – „nerw bębenkowy”, „komórki bębenkowe”, przy karcie „rękojeść młoteczka” i „struna bębenkowa” (noc i komp, ucho-01). **poprawione, potwierdzone na arkuszu** (td ucho-01)
2. kanały, ślimak: jasne nazwy z obwódką na kremowym modelu słabo czytelne (noc ucho-01). **poprawione, potwierdzone na arkuszu** (td ucho-01, tel ucho-01)

## Obwodowy

1. `o-podstawa-czaszki` · widok: mózgowie w beżowo-fioletowych łatach (dwie przenikające się powierzchnie); dzień i noc. **poprawione** (mózgowie z tkanki, bez drugiej powierzchni; `wizja/obwod-podstawa-czaszki-po-poprawce.jpg`), do potwierdzenia na arkuszu
2. `o-nos-i-podniebienie`, `o-kosc-skroniowa` · widok: kości, nos i jama bębenkowa prawie niewidoczne – sam nerw na niemal pustym tle. **poprawione** (głowa i kość skroniowa przecięte, kości pełne; `wizja/obwod-nos-po-poprawce.jpg`, `obwod-kosc-skroniowa-po-poprawce.jpg`), do potwierdzenia na arkuszu

## Do decyzji (zrobione tak celowo, nie błędy autorów)

- ~~Schematy, spis, karty, wyszukiwarka i wynik pomiaru są w nocy jasne~~ – załatwione: wszystkie są w nocy ciemne (schematy ma ciemne ich autor, resztę powłoka).
- Nazwy na modelu mają na telefonie ok. 34 px pola dotyku (mniej niż 44) – zostawione, większe pola nachodziłyby na siebie.
- Wnętrze ucha w nocy wygląda jak w dzień, z dziennymi przyciskami (`spacer.css`: w środku ucha jest jasno).
- Karty i część tekstów na schematach pokazują źródło z nazwiskiem autora podręcznika – do sprawdzenia z regułą „na stronie żadnych nazwisk”.

## Naprawione w powłoce (`9c8ebc0`)

W nocy nad jasną tkanką ginęły nazwy, pasek widoków i przyciski w rogach – dostały ciemniejszą obwódkę i podkład (`silnik/powloka/powloka.css`).

## Nieobejrzane

Po turze 2: komputer (poza dwoma sprawdzeniami); telefon w dzień; tablet pionowo w nocy i telefon poziomo; na pionie i telefonie dwie trzecie schematów spoza dróg i połączeń; w tablet-noc okolice sprzed tury 1. W każdej okolicy tylko jedna karta (pierwsza z listy), bez obracania modelu i bez przesuwania warstw w głąb; wersje łacińskie nazw nie były przełączane.
