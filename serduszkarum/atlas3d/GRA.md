# GRA – cel końcowy (użytkownik, 23.12); zgoda na start równolegle, gdy atlas pokarmowy będzie w 75% (patrz „ZGODA NA START”)
**Spacer po wnętrzu przewodu pokarmowego: anatomia połączona z histologią.**
- W atlasie układu pokarmowego (Brzuszek) jest ludzik jak w Google Maps, podpis „Połącz anatomię z histologią”. Chwytasz go i zrzucasz na układ pokarmowy – pojawiasz się w środku, na początku w jamie ustnej.
- Widok z trzeciej osoby, kamera ok. 2 m za postacią (jak w Wiedźminie). Chodzi się swobodnie: WASD na komputerze, przyciski na telefonie i tablecie. **Bez questów i zadań**, samo chodzenie i oglądanie.
- Postać: słodka, własna maskotka, NIEZWIĄZANA z anatomią (żaden narząd z oczami – to użytkownik kiedyś odrzucił jako okropne). Własny projekt, nie kopia cudzej maskotki. Najpierw pokazać mu kilka propozycji do wyboru.
- Przechodzi się całym przewodem (jama ustna → gardło → przełyk → żołądek → dwunastnica → jelito czcze i kręte → jelito grube → odbytnica) oraz przewodami do gruczołów: przez brodawkę do przewodu trzustkowego i trzustki, przewodami żółciowymi do pęcherzyka i wątroby, przewodami ślinianek.
- Ściany, błona śluzowa, gruczoły i to, co w środku, opisane według **histologii Junqueiry** (podręcznik jest: S/zrodla_dod/junqueira.pdf, tekst junqueira.txt; też przewodnik_histologia.pdf). **Przy każdym opisie znacznik źródła: „Bochenek” albo „Junqueira”.**
- Buduje Opus razem z Sonnetem (oszczędność; kredytów jest teraz ok. dwa razy więcej niż zwykle, nie „nieskończoność”).

## Co warto przygotować już teraz, małym kosztem (tory wnętrza)
Każdy region atlasu pokarmowego, który ma światło lub przewód, zapisuje obok geometrii plik `pok/tor_<region>.json`:
`{tory:[{id:'p-…' (narząd lub przewód), n, os:[[x,y,z] mm…] (oś światła, co 3–8 mm, zgodnie z drogą pokarmu/wydzieliny), r:[mm] (promień światła w stanie rozwartym), laczy:[id poprzedni, id następny], punkty:[{s: ułamek 0–1, id:'p-…', n (zastawka, brodawka, fałd, ujście przewodu…)}]}]}`
Tory sąsiednich narządów stykają się końcami (gardło–przełyk, wpust, odźwiernik, zgięcie dwunastniczo-czcze, zastawka krętniczo-kątnicza, ujście wyrostka, brodawki dwunastnicy, ujścia ślinianek). To tylko współrzędne z tego, co i tak liczy skrypt regionu – 5–10 minut, bez rysowania histologii.

## Wzór klimatu (użytkownik przysłał zrzut, 23.12, 12:30: gra platformowa 3D promująca GPT-Ada)
- Co mu się podoba: mała, biała, bardzo puchata, słodka postać widziana z tyłu z ok. 2 m, świat wielki w stosunku do niej, miękkie światło, mgiełka w oddali, gęsta roślinność, drobne iskierki, ścieżki i kładki, po których się idzie.
- **Przenosimy klimat, nie projekt:** nasza maskotka ma być wyraźnie inna (inny gatunek/kształt, uszy, kolory, dodatki), świat to PO PROSTU WNĘTRZE PRZEWODU POKARMOWEGO.
- Musi chodzić w przeglądarce, także na telefonie użytkownika (Samsung z Androidem): futro z kilku-kilkunastu powłok, mgła, jedno światło kierunkowe + otoczenie, powtarzane kosmki w jednym rysowaniu, świat doczytywany odcinkami. Jakość jak w dużych grach na komputer nie jest osiągalna; celujemy w ładną, spójną stylizację i płynność.
- „To będzie twój świat i twoje grafiki” – pełna swoboda twórcza.

**DECYZJA użytkownika (23.12, 12:35): „Tylko przewód pokarmowy zamiast świata fantasy”.** Żadnej bajkowej krainy, roślin, grzybów, domków ani przebierania tkanek za krajobraz. Otoczenie = prawdziwe wnętrze: błona śluzowa, fałdy, kosmki, krypty, ujścia gruczołów, zastawki, śluz, treść – kształty, barwy i proporcje według Junqueiry i Bochenka. Z wzoru zostaje tylko: słodka puchata maskotka, kamera z tyłu, swobodne chodzenie, ładne światło i głębia.

## Preparaty histologiczne w grze (użytkownik, 23.12, ok. 12:50) i granica między atlasem a grą
- **GRANICA (jego słowa): „To oczywiście już w tej grze, w środku przewodu pokarmowego. Od zewnątrz jest tylko i wyłącznie Bochenek i tylko i wyłącznie anatomia.”** Atlas 3D = zero histologii, zero Junqueiry, zero preparatów. Histologia dopiero po wejściu maskotką do środka.
- W grze: gdy maskotka dojdzie do gruczołu albo miejsca ściany, które jest w przewodniku, pojawia się karta (tak jak schematy żył i tętnic w atlasie) ze zdjęciem preparatu i krótkim opisem, po czym poznać tę tkankę.
- Źródło zdjęć: „Przewodnik do ćwiczeń z histologii. Semestr I”, M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch, Śląski Uniwersytet Medyczny w Katowicach, Katowice 2023, ISBN 978-83-7509-467-1. **Licencja sprawdzona na stronie redakcyjnej: CC BY 4.0** – wolno używać i przerabiać, trzeba podać autorów, tytuł, licencję i zaznaczyć zmiany (np. kadrowanie). Podpis przy każdym zdjęciu, pełny wpis w „Źródłach”. Plik: S/zrodla_dod/przewodnik_histologia.pdf (tekst: przewodnik.txt).
- **Uwaga:** to semestr I = tkanki (nabłonki, tkanka łączna, mięśniowa, nerwowa, naczynia, układ limfatyczny z migdałkiem). Do gry pasują: nabłonek wielowarstwowy płaski (jama ustna, przełyk), walcowaty (jelito), mięśniówka gładka, migdałek (ryc. 29), węzeł i naczynia. Preparatów samych narządów (żołądek, dwunastnica, wątroba, trzustka, ślinianki) tu NIE ma; część z semestru II, jeśli istnieje na tej samej licencji, trzeba zdobyć (dwa wyszukiwania w sieci 23.12 nic nie dały; zapytać użytkownika).
- Zdjęć z Junqueiry nie wolno kopiować (zwykłe prawa autorskie) – z niego tylko wiedza własnymi słowami.

## Miejsca-przygody i przeszkody z anatomii (użytkownik, 23.12, ok. 13:00)
- **W grze są opisy z obu książek:** Bochenek (anatomia miejsca) i Junqueira (histologia ściany), każdy ze znacznikiem źródła.
- **Nadal bez questów, ale przejście ma być zabawą:** miejsca, do których się wskakuje, i przeszkody wynikające z PRAWDZIWEJ czynności narządu. Jego przykłady z układu oddechowego: maskotka wskakuje (ładna animacja) do kieszonki krtaniowej → pojawiają się informacje o kieszonce → wyskakuje; dalej trzeba przejść przez wargi głosowe, które drgają i zamykają szparę głośni jak podczas mówienia – trzeba trafić w moment otwarcia. „Coś drga, przez coś trzeba przepłynąć”; „pływanie w soku żołądkowym”.
- **Informacje z podręczników pojawiają się cały czas**, w miejscu, którego dotyczą; przeszkody uczą, co dana struktura robi.
- **Kolejność: (1) atlas pokarmowy, (2) gra w układzie pokarmowym, (3) dopiero potem może rozszerzenie gry o układ oddechowy** (tam użytkownik zna materiał i poda przykłady).
- Pomysły na odpowiedniki w układzie pokarmowym (do sprawdzenia z książkami, propozycje dla użytkownika): zachyłek gruszkowaty i dołki nagłośniowe – wskakiwanie jak do kieszonki krtaniowej; połykanie – nagłośnia i podniebienie miękkie zamykają boczne drogi; przełyk – fala robaczkowa niesie w dół, trzy zwężenia; wpust – otwiera się na chwilę; żołądek – pływanie w soku, bieg wzdłuż fałdów przy krzywiźnie mniejszej (droga żołądkowa); odźwiernik – przepuszcza porcjami; brodawka większa dwunastnicy ze zwieraczem – wejście do przewodu żółciowego i trzustkowego, otwiera się po posiłku; zastawka spiralna przewodu pęcherzykowego – kręty tunel; fałdy okrężne i kosmki jelita cienkiego; zastawka krętniczo-kątnicza – przejście w jedną stronę; ujście wyrostka – ślepy zaułek; bańka i fałdy poprzeczne odbytnicy, zwieracze.

## KOLEJNOŚĆ, ROZDZIAŁY JUNQUEIRY I ŹRÓDŁA (użytkownik, 23.12, ok. 13:05)
1. **Atlas pokarmowy** (tylko anatomia z Bochenka) – skończyć i opublikować.
2. **Gra, wersja 1: rozdział Junqueiry „Przewód pokarmowy”** (sam przewód: jama ustna → odbyt; mogą pojawiać się rzeczy z Bochenka) → publikacja.
3. **Gra, wersja 2: rozdział „Narządy związane z przewodem pokarmowym”** (ślinianki, trzustka, wątroba, drogi żółciowe) → publikacja. Obie części mają być potem scalone w 100%: nie da się odróżnić, kiedy przechodzi się z jednego tematu do drugiego (żadnych ekranów ładowania, zmian stylu ani granic).
4. Dopiero potem decyzja, czy są kredyty na układ oddechowy.
- **Przy każdym opisie źródło ma być jasne od pierwszego spojrzenia: Bochenek czy Junqueira** (nie drobny dopisek: stały, duży, zawsze w tym samym miejscu znak z nazwą i własnym kolorem; różne karty).
- **Cała histologia i cytologia, chłonka i unerwienie – wyłącznie z Junqueiry.** Jeśli z tych tematów coś jest w Bochenku, a nie ma tego w Junqueirze – NIE opisujemy. Z Bochenka bierzemy tylko anatomię (kształt, położenie, wymiary, czynność makroskopową).
- **Proporcje treści (użytkownik, 23.12, 12:55): „Ma być tam większość informacji z Junqueiry, naprawdę żeby pokryć dużą część materiału podręcznika, z Bochenka prawie 0, tylko oznaczone rzeczy anatomiczne.”** Czyli: przed budową zrobić listę kontrolną wszystkich informacji z obu rozdziałów Junqueiry (akapit po akapicie, tabele, podpisy rycin, ramki kliniczne) i przypisać każdą do miejsca na trasie; na końcu policzyć pokrycie (cel: zdecydowana większość, braki wypisane). Tekst własnymi słowami, nie przepisywany. Bochenek = krótkie, oznaczone tabliczki „tu jesteś”: nazwa miejsca, ewentualnie jedno zdanie o położeniu.
- Skoro treści jest dużo: dawkować ją po drodze (krótka karta od razu, „więcej” na życzenie, zbliżenie ściany do poziomu komórek), z dziennikiem odwiedzonych miejsc, w którym wszystko da się potem przeczytać i powtórzyć.

## Podział pracy przy grze: Opus i Sonnet (użytkownik, 23.12, 13:05)
„Nie chcę, żeby wszystko zrobił Opus; to, co uznasz, że będzie zrobione w 100% dobrze przez Sonneta, dawaj Sonnetowi. Mądrze rozkładaj – możliwe, że gra będzie nawet lepsza, bo możemy po prostu zużyć więcej tokenów.”
- **Sonnet (złoto) – większość pracy:** lista kontrolna treści z Junqueiry i przypisanie do miejsc; wszystkie teksty kart (własnymi słowami) i ich druga, niezależna kontrola z książką; wycinanie i podpisywanie zdjęć preparatów (CC BY); słownik łac./ang.; dziennik odwiedzonych miejsc, menu, przyciski, ustawienia; rozmieszczanie punktów na trasie według gotowego kontraktu; warianty wyglądu z gotowych klocków; testy, zrzuty, pomiary płynności, galerie; flagowanie wszystkiego, co podejrzane.
- **Opus (diament) – to, gdzie błąd psuje całość:** projekt gry i kontrakt, ruch postaci i kamera, kolizje w krętym wnętrzu, silnik świata i jego doczytywanie, wygląd ścian (materiały, kosmki, śluz, światło), maskotka i jej animacja, przeszkody z ruchem narządów, składanie całości, rozstrzyganie flag.
- **Jak pilnować jakości:** każde zlecenie Sonneta ma wzór zrobiony raz przez Opusa (jeden odcinek trasy od początku do końca), jasny kontrakt i sprawdzian, który da się policzyć; wynik przechodzi przez drugiego Sonneta, a Opus patrzy tylko na flagi i końcowe wrażenie. Dwa–trzy niezależne podejścia Sonneta do tego samego i wybór najlepszego, gdy chodzi o wygląd lub tekst.
- **Poziomy (użytkownik, 23.12, 13:10): żadnych marszałków (max).** Do gry generałowie (xhigh) i często pułkownicy (high), zarówno Opus, jak i Sonnet; bez chorążych (medium) i szeregowych (low), bo gra ma być dopracowana i odjechana. Domyślnie: Sonnet pułkownik, a teksty z Junqueiry, wygląd i ich kontrola – Sonnet generał; Opus generał tylko do kamery i ruchu, wyglądu świata, maskotki i składania, poza tym Opus pułkownik.

## ZGODA NA START (użytkownik, 23.12, 13:30): „Tak, możesz równolegle robić grę, gdy atlas będzie w 75% skończony”
75% liczymy tak: silnik i zakładka 15, regiony (6 × 7,5) 45, naczynia 10, kontrole i poprawki 15, plansze 7, składanie, testy i publikacja 8. Próg = wszystkie sześć regionów narysowane + silnik z zakładką + naczynia (albo równowartość). Od tej chwili gra idzie równolegle, ale atlas ma pierwszeństwo w miejscach dla agentów. Kolejność w grze: lista treści z Junqueiry i teksty (Sonnet), projekt gry i wzorcowy odcinek (Opus generał), propozycje maskotki do wyboru użytkownika, dopiero potem reszta trasy.

## MASKOTKA – decyzja użytkownika (23.12, 13:40)
„Nie rób 4 maskotek, zrób taką, tylko może inny odcień? To bez sensu zużywa kredyty, Opus niech zrobi jedną porządną na wzór tej; najważniejsze, żeby miała fajną mechanikę, słodko skakała itp.” (Zrzut: puchaty biały futrzak z czarnymi rogami, wielkimi niebieskimi oczami, małym czarnym noskiem i lekkim uśmiechem – postać z filmu „Critterz”.)
- **Jedna maskotka, robi ją Opus (generał).** Styl ten sam: małe, okrągłe, BARDZO puchate stworzonko, wielkie błyszczące ciepłe oczy z odbiciem światła, mały nosek, delikatny uśmiech, krótkie łapki z ciemniejszymi poduszkami, miękkie studyjne światło.
- **Nie kopiujemy tamtej postaci** (to cudzy bohater filmowy, a nasza strona jest publiczna): własna sylwetka i cechy. Nasza: futro w ciepłym odcieniu (np. miodowo-kremowe przechodzące w brzoskwiniowe na końcach uszu i ogona) zamiast białego, zamiast rogów długie, miękkie, oklapnięte uszy, które podskakują przy każdym kroku, puszysty ogon widoczny z kamery gry, bursztynowe lub zielone oczy, mała chusta albo plecaczek dla rozpoznania od tyłu. Bez rogów, bez białego futra, bez niebieskich oczu.
- Najważniejszy jest ruch: słodki skok, sprężystość, miękkie lądowanie, drobne gesty w bezruchu.

## OTOCZENIE (użytkownik, 23.12, 14:15)
„W grze musimy być otoczeni narządem z każdej strony, żadnych przekrojów i takich tam, wiadomo.” Świat jest zawsze zamknięty dookoła. Budowę ściany pokazujemy, wchodząc maskotką DO gruczołów i w głąb warstw (też zamkniętych dookoła), nie rozcinając niczego. (Przekroje zostają tylko w atlasie z zewnątrz.)

## KOLEJNOŚĆ ROBÓT (użytkownik, 23.12, 15:30)
„Następny agent od gry to niech nie będzie treść, tylko to, co zajmie najdłużej, a musi to robić jeden agent, a nie kilku.” Czyli: najdłuższe niepodzielne roboty zaczynać JAK NAJWCZEŚNIEJ, żeby na końcu nie czekać dwóch godzin na jednego agenta; krótkie i podzielne (teksty, zdjęcia, kontrole) wciskać w wolne miejsca. Najdłuższe niepodzielne: silnik z odcinkiem wzorcowym (WZOR, idzie), jama ustna + gardło + przełyk (SWIAT-USTA), całe jelita (SWIAT-JELITA), potem scalenie całej trasy (ten sam silnik, jeden agent).

## PRZEGRYWANIE I PUNKTY ZAPISU (użytkownik, 23.12, 16:25) – zmienia wcześniejsze „żadnej presji”
„W grze będzie się dało przegrać, mam nadzieję? I wtedy jest start od jakiegoś checkpointu? Np. gdy za długo będę w soku żołądkowym? Albo ucieczka przed czymś, czego jeszcze nie znam, bo nie przeczytałem Junqueiry?” → TAK. Nadal bez questów, punktów i list zadań, ale z prawdziwym zagrożeniem.
- **Każde zagrożenie wynika z Junqueiry i czegoś uczy**; przegrana pokazuje jedno zdanie, dlaczego tak się stało, ze znakiem źródła i stroną.
- **Osłonka śluzowa** (zamiast „życia”): śluz bogaty w wodorowęglany chroni przed kwasem (s. 327). W soku żołądkowym ubywa; odnawia się przy komórkach śluzowych powierzchniowych i w dołeczkach, które go wydzielają. Bez osłonki maskotka zostaje strawiona.
- **Zagrożenia (fakty na listach treści):** kwas i pepsyna (s. 326–333; komórki okładzinowe tryskają po pobudzeniu gastryną, histaminą, acetylocholiną); cofnięcie kwaśnej treści do przełyku (s. 325); komórki Panetha – lizozym i defensyny niszczące błony mikrobów, biorą maskotkę za bakterię (s. 338); **komórka M – pułapka**: wciąga i przenosi na drugą stronę nabłonka, prosto do kieszonki z limfocytami i makrofagami (s. 340); **makrofag – pościg** w blaszce właściwej i grudce chłonnej (s. 316, 334, 340); IgA, które się przykleja i spowalnia (s. 316); zamykający się zwieracz; droga do krtani przy połykaniu (kaszel wyrzuca).
- **Punkt zapisu:** wejście do każdej krainy, każde zejście do gruczołu i bezpieczne miejsca po drodze. Powrót w 1–2 sekundy, bez ekranu ładowania; odkryte karty nigdy nie przepadają.
- Ma być słodko i śmiesznie, nigdy strasznie ani krwawo (bąbelek, „hop” i z powrotem). Ucieczka: ostrzeżenie widać i słychać wcześniej, zawsze jest droga ucieczki, trudność średnia.
- W ustawieniach „Spokojny spacer” (bez przegrywania) dla tych, którzy chcą się tylko uczyć; domyślnie zagrożenia włączone.
- WASD + swobodna mysz (chwytanie kursora) na komputerze: potwierdzone użytkownikowi 23.12, 17:10; prośba do SCALENIE w USTALENIA.md.

## ZGŁOSZENIA Z PRAWDZIWEGO TELEFONU (użytkownik, 23.12, 17:26; film z Samsunga)
- „Na początku schowałem się pod kosmki i zaczęło lagować wszystko.” Zmierzone na filmie (30 kl./s, 16,7 s): telefon rysuje płynnie co najmniej 30 klatek na sekundę, w pierwszych 6 s nie ma prawie żadnej powtórzonej klatki. „Lag” to DRGAJĄCA KAMERA: w 1. sekundzie obraz powtarza się co 3 klatki (przeskakuje między trzema położeniami), dalej co kilka klatek skacze z daleka tuż za maskotkę; wielkie płaskie boki kosmka zasłaniają cały ekran. Miejsce: ślepy koniec wzorca, zgięcie dolne dwunastnicy, maskotka wśród kosmków przy ścianie.
- **Gra ma być na POZIOMY ekran, nie pionowy** („lepiej jak będzie na poziomy ekran”).
- **Nie wysyłać na razie nowej gry próbnej** (jego słowa) – strona próbna zostaje, jak jest, dopóki sam nie poprosi albo wersja 1 nie będzie gotowa.
- Użytkownik (19:4x): na próbnej nie da się wrócić przez odźwiernik – przekazane GRA-WYKONCZENIE1; droga powrotna przez każdy zwieracz ma być możliwa i zrozumiała.

## KULECZKI Z WIEDZĄ I ZALICZANIE TEMATÓW (użytkownik, 23.12, 19:50)
„Te kuleczki, które się zbiera jako informacje o danym odcinku przewodu, muszą być 1. obowiązkowe do zebrania, żeby zaliczyć temat; 2. takie kuleczki nie mogą się znajdować w miejscach, które wymagają wymagającej rozgrywki, przejścia danej struktury; one mogą być po jakimś »lvl«, aby można było je spokojnie odczytać.”
- **Temat = odcinek** (jama ustna, gardło, przełyk, żołądek, dwunastnica…; w wersji 2 ślinianki, trzustka, wątroba, drogi żółciowe). Temat jest zaliczony dopiero, gdy zebrane są WSZYSTKIE jego kuleczki. Widać licznik „12 z 18”, a w dzienniku i na mapie, których brakuje i gdzie.
- Nie blokuje to drogi: można iść dalej bez kompletu i wrócić (chodzi się swobodnie), ale temat pozostaje niezaliczony.
- **Układ „lvl”: najpierw przeszkoda albo przejście, potem spokojne miejsce** z kuleczkami, w tym samym narządzie i przy strukturze, o której mówią. Żadnej kuleczki w soku i w zasięgu kwasu, przy zwieraczu, na fali, w pościgu, w ciasnym przejściu ani w locie.
- W spokojnym miejscu nic nie zagraża i nic nie popycha; gdy karta jest otwarta, zagrożenia stoją.
- **Treść żołądka (użytkownik, 19:53):** „a wiesz, jak wyglądają wymioty? bo w wersji 1 sok żołądkowy jest przezroczysty” oraz „nie mówię, żeby było ohydnie xD, ale wiesz, nie przezroczysty” → sok w żołądku nieprzezroczysty, mętny, złotobeżowy jak mus, z pianką; ładny, bez grudek. Znosi mój wcześniejszy zapis w BRIEF_GRA.md („żadnych wymiocin”); nadal bez krwi i bez rozpoznawalnych kawałków.

## MNIEJ KULECZEK, WIĘCEJ TREŚCI (użytkownik, 23.12, 21:42, po grze na tablecie)
„Kuleczki nie mogą się powtarzać, bo trzeba znaleźć wszystkie. Ma ich być mniej, bo jest ich w pizdu i powtarzają się informacje. Zmniejsz ilość kuleczek o 30–40% przy jednoczesnym zwiększaniu ilości informacji, żeby pokrywać większą część podręcznika (Junqueira) na całym przewodzie pokarmowym. Zebrałem aż 4–5 kuleczek z tym samym.”
- Przyczyna „tego samego”: karta pierwszej kuleczki zostawała na ekranie, a następne czekały w kolejce (karta.js, kolejkaKart). **Zebrana kuleczka od razu pokazuje SWOJĄ kartę**; poprzednie są w dzienniku.
- 310 kart Junqueiry → ok. 195 (o 35–40% mniej): łączyć karty o tym samym lub sąsiednim temacie w tej samej krainie; każda nowa karta bogatsza, żadna informacja nie ginie, dochodzą te pominięte; żadnych powtórzeń między kartami.
- Nowe karty mają pole `zast: [stare id]` (rozmieszczenie i przeniesienie postępu graczy).

## ZGŁOSZENIA Z TABLETU (użytkownik, 23.12, od 21:40, wersja 1)
1. Kuleczki: „zebrałem 5 z tą samą rzeczą” – naprawione w karta.js (zbierz pokazuje od razu swoją kartę); liczba kuleczek −30–40% i bogatsze karty: gra/tresc2.
2. „W krypcie migdałka nie mogę popatrzeć w górę. Mogę patrzeć tylko w dół.” → kamera w ciasnych mikroświatach: pełny zakres patrzenia w górę i w dół.
3. „W wielu miejscach nie mogę w górę popatrzeć” – nie tylko w krypcie migdałka.
4. „Znalazłem szczelinkę i nie mogę przez nią przejść, mimo że jest dużo większa ode mnie; odpycha mnie od niej. Taka obok języka. Nie wiem, czy to specjalnie, czy to jakaś struktura anatomiczna.” → Co widać jako otwarte i większe od maskotki, to MA być do przejścia; czego nie da się przejść, ma wyglądać na zamknięte. Zderzenia zgodne z tym, co narysowane, wszędzie.
5. „Struktury niech będą podpisane, z Bochenka. Nie wiem, co to wystaje i pod czym jest ta szczelinka.” → dyskretne podpisy struktur w świecie.
6. „Super jest zamysł, ale mechanika słabo działa. Dużo poprawek trzeba wrzucić.” **GRA NIE IDZIE DZIŚ NA STRONĘ.** Najpierw mechanika, potem publikacja; żadnej publikacji gry bez wyraźnej zgody użytkownika.
7. „Do gardła wpadłem, przenikając przez język. Dosłownie przez niego przeniknąłem.” → ten sam rodzaj błędu co 4 (obraz ≠ zderzenia): nasada języka / przejście jama ustna → gardło. Sprawdzić oba kierunki błędu w całej jamie ustnej i gardle: gdzie blokuje coś, czego nie widać, i gdzie przechodzi się przez to, co widać. Zgłoszenia 3, 4 i 7 mają najwyższy priorytet.
8. **Poziom treści (21:50):** „Informacje muszą być bardziej skomplikowane, żeby to jednak było troszeczkę przynajmniej nauki. Nawet dużo nauki. Znalazłem kuleczkę, że funkcją przełyku jest przenoszenie z jamy ustnej do żołądka.” → poziom egzaminu z histologii na 1. roku lekarskiego: mechanizmy, białka, komórki, liczby, różnice, odniesienia kliniczne. Żadnych oczywistości.
9. **Pierwsze do naprawy: patrzenie w górę** („bo to jest straszne”).
10. **Wersje próbne na bieżąco:** po każdych dwóch skończonych agentach (nie licząc masowych Sonnetów) i po każdej ważnej poprawce silnika wrzucać nową budowę na prywatną stronę próbną; użytkownik gra wieczorem i zgłasza.
11. **KAMERA „MASAKRA” (21:55, wersja 2 na tablecie):** „kamera mnie nie słucha; w górę nie mogę spoglądać, w niektórych miejscach nie mogę na boki i nie mogę w dół; kamera mi wraca gdzieś, gdzie nie powinna, i laguje; albo spojrzę w dół i całego chłopka mam pod jakąś strukturą.” → kamera do napisania od nowa według jednej zasady: robi dokładnie to, co palec, i nic od siebie.
12. **(22:00)** „Z jednej strony za dużo overthinkowania jest w tej grze, z drugiej sporo rzeczy niedopracowanych. Struktury na ścianach nie są oznaczone przez Bochenka, co to wystaje, bo w różnych miejscach różne rzeczy wystają. A z drugiej strony są szczelinki, zagłębienia, które są większe od mojej maskotki, i ta maskotka tam nie wchodzi, tylko się odbija jak od zwykłej ściany.” → **prawdziwa fizyka: zderzenia z tym, co narysowane** (siatka), a nie z niewidoczną rurą; do każdego zagłębienia większego od maskotki da się wejść. Upraszczać: mniej specjalnych przypadków, mniej reguł, mniej okienek.

## GRA MA NAUCZYĆ ROZDZIAŁÓW 15 I 16 (użytkownik, 23.12, 22:09–22:12) – NAJWAŻNIEJSZE, NA NOC
„Jak się rano obudzę, ma być więcej merytoryki, a mniej samego grania. Granie ma być przyjemniejsze, lepsze, ale nie czujesz się, jakbyś się w ogóle uczył. Masz sprawić do rana, żebym się czuł, jakbym się uczył, a nie tylko grał.” „W kuleczkach może też być więcej tekstu, oprócz innych rzeczy związanych z nauką; naprawdę materiał ma być mocno pokryty z Junqueirą, a nie tylko 1/8 informacji.” „Nie bierz nic z innych rozdziałów. 0 informacji ma być spoza tych 2 rozdziałów.” „To ma mnie nauczyć tych 2 rozdziałów.”
- **ŹRÓDŁO KULECZEK I PYTAŃ: WYŁĄCZNIE Junqueira rozdz. 15 (s. 314–350) i 16 (s. 351–372).** 0 zdań z innych rozdziałów, z wiedzy ogólnej, z internetu. Zdania „Spoza Junqueiry…” usunąć. (Tabliczki i podpisy z Bochenka oraz opisy zdjęć z Przewodnika zostają osobno, wyraźnie oznaczone, jak dotąd.) Zmienia to wcześniejszy zapis o całej Junqueirze.
- **POKRYCIE: całe dwa rozdziały:** tekst, podpisy rycin, tabele, ramki kliniczne, podsumowania. Na każde pytanie z testów na końcu obu rozdziałów (s. 349–350, 372) da się odpowiedzieć z samych kart. Pytań z książki nie przepisujemy.
- **WIĘCEJ TEKSTU W KULECZCE:** po zebraniu od razu widać PEŁNĄ kartę, a nie jedno zdanie z „Więcej”. Liczba kuleczek zostaje ok. 190.
- **UCZENIE SIĘ, nie samo czytanie:** (a) po zebraniu kuleczki świeci się w świecie to, o czym mówi karta; (b) po 3–4 kuleczkach, w tym samym spokojnym miejscu, krótkie pytanie z tego, co się właśnie przeczytało; także „pokaż to w świecie” z ukrytymi podpisami; od razu wyjaśnienie; (c) błędna odpowiedź wraca później; (d) na końcu odcinka krótki sprawdzian i „umiesz 14 z 18, do powtórki…”; (e) widać, ile z rozdziału 15 i 16 już się umie. Dalej bez questów, misji i punktów; pytania nie zamykają drogi i można je wyłączyć.
- **MNIEJ PUSTEGO CHODZENIA:** co najwyżej ok. 30 s drogi bez niczego do nauczenia; długie puste odcinki skrócić albo przyspieszyć.
13. **RAMKI Z TEKSTEM (22:20):** „W grze zmniejsz wielkość tych ramek, bo są na pół ekranu. Niech będą na 1/3 ekranu, a nie na pół.” → karta kuleczki zajmuje najwyżej 1/3 szerokości ekranu (telefon i tablet w poziomie, komputer), reszta to widoczny świat; tekst przewijany, dalej czytelny (co najmniej 14–15 px).
- Doprecyzowanie (22:22): „cieńsze, ale większe niż były na pewno; 2/7, pomiędzy 1/4 a 1/3” → szerokość karty kuleczki OK. 2/7 (28–30%) ekranu, na pełną dostępną wysokość.
- **SPROSTOWANIE (22:25), ważniejsze od poprzedniego wpisu:** „nie cieńsze, tylko mniejsze; są strasznie długie, nie aż tak długie; bardziej kwadratowe, mniejsze i 2/7 ekranu” → karta kuleczki ma ok. 2/7 POWIERZCHNI ekranu i kształt zbliżony do kwadratu (telefon 844×390: ok. 310×305 px; tablet 1180×820: ok. 540×510 px), z boku, nie na całą wysokość; dłuższy tekst się przewija.
14. **Film z tabletu, gardło (22:18, budowa k2, jeszcze stare zderzenia):** „Jakiś wielki wyrostek, który nie jest oznaczony, więc nie wiem, czym jest. Trzeba zmienić świat, jeżeli takie coś nie istnieje i sobie wymyśliłeś ten wyrostek. Pod tym wyrostkiem jest dziura i nie da się przez nią przejść, mimo że maskotka jest dużo mniejsza.” → czerwona belka z uciętym, kanciastym końcem wisząca w powietrzu, po obu stronach gardła (klatki: S/film2/AB.jpg, ark.jpg); najpewniej LUK2 z gra/narzedzia/usta_pole.py (łuk podniebienno-gardłowy), którego dolny koniec odstaje od rozszerzonej ściany gardła. ZASADA: żadna struktura nie kończy się w powietrzu ani nie wygląda na wymyśloną; kształt i przebieg według Bochenka; każda wystająca rzecz ma podpis.

### Jak wygląda kolokwium (wskazówki od agenta strony z histologii „Szkiełko”, przekazane przez użytkownika 23.12, 22:25)
- Test zamknięty A–F: A–D różnią się jednym szczegółem, E i F brzmią np. „A i B są poprawne” albo „wszystkie są niepoprawne”. Trzeba umieć ocenić KAŻDĄ odpowiedź osobno.
- Źródło: Junqueira, wyd. XV (to samo, które mamy). Może paść dowolne zdanie, komórka tabeli, ramka kliniczna, szczególnie PROCENTY. NIE pytają o podpisy rycin ani o rozmiary (nm, µm, mm).
- Nie skracać treści (drobiazg to często różnica między A i B). Nic spoza Junqueiry; gdy źródła się różnią, liczy się książka.
- Uczyć różnic: „czym różni się X od Y”, „który jest wyjątkiem”, „czego dotyczy ta liczba”.
- Błędne odpowiedzi prawie prawdziwe: zamieniony jeden jon, procent, komórka albo „tylko” na „głównie”.
- Od ogółu do szczegółu (poziomy). Błędne odpowiedzi wracają w tej samej rundzie, aż się je umie. Przyjemnie: fakty, nie zdania słowo w słowo.
- Egzamin praktyczny (rozpoznanie tkanki i narządu + dwie cechy z uzasadnieniem) – przebieg nieznany, nie projektować na sztywno.

### Miejsca spoza rozdziałów 15 i 16 (użytkownik 23.12, 22:29)
„Migdałki to jest chyba rozdział odpornościowy, więc nie rozumiem, czemu tu w ogóle są krypty i czemu tu jest jakaś ramka o migdałkach.” → Sprawdzone w książce:
- **Krypta migdałka (rozdz. 14): zejście ZAMKNĄĆ, karty i preparat migdałka usunąć.** Migdałek zostaje w gardle tylko jako kształt z podpisem z Bochenka. Z rozdz. 15 wolno: migdałek językowy (s. 318) i jedno zdanie o zakażeniach (s. 321).
- **Wyspa trzustkowa i naczynie wyspy (rozdz. 20; na s. 356 książka sama odsyła): zejście ZAMKNĄĆ, karty k-20-* usunąć.** Zostaje to, co mówią s. 334 i 356–357, w karcie o trzustce. Pliki światów zachować (mogą się przydać przy innych rozdziałach).
- Grudka chłonna / kępki Peyera i komórki M ZOSTAJĄ, ale tylko z treścią s. 316, 335–336, 340, 342–343.
- W kartach ślinianek i trzustki są strony z innych rozdziałów (83–102, 112, 198–199, 206, 260, 287–289, 301–302, 415): te zdania usunąć.

## UMOWA NA WIECZÓR (użytkownik, 22:30)
„Masz być gotowy na godzinę równo 23 z jakąś nową aktualizacją, powiedzieć mi, co tam jest, i ja to sprawdzę. Potem pójdę spać. Jak pójdę spać, zajmiesz się większymi robótkami, aczkolwiek nie będziesz żadnych super nowych robótek zaczynał do momentu, aż ja nie przetestuję gry. Możliwe, że nie wykorzystasz całego limitu. Puścisz paru agentów, którzy zrobią duże, ok. 2-godzinne roboty, które są potrzebne tej grze i co do których na pewno jesteś pewny, że są do poprawienia.”
- 23:00 = budowa do próby z opisem. Noc: tylko to, co już ustalone (treść z rozdz. 15 i 16, pytania i tryb nauki, dokończenie kamery, fizyki, gardła i podpisów). Żadnych nowych pomysłów ani nowych krain bez jego próby i zgody.

## NOC 23:40–4:40: WIĘCEJ ŚWIATA POD MATERIAŁ (użytkownik, 22:40)
„Materiału jest mnóstwo, to ma być parugodzinna rozgrywka, więc na pewno trochę świata, tak ze 40–150%, trzeba będzie dorobić. Będziesz miał co robić w nocy: projektować więcej świata pod nowe merytoryczne wymagania. Natomiast nie możesz obecnego świata usuwać, żeby mi kredytów nie marnować.”
- To zgoda na nowe miejsca (zmienia zapis z „UMOWA NA WIECZÓR”): +40–150% świata, WYŁĄCZNIE pod treść rozdz. 15 i 16.
- Nic z istniejącego świata nie kasujemy. Krypta migdałka i wyspa trzustkowa (rozdz. 14 i 20): pliki zostają; ich wnętrza przerobić na miejsca z rozdz. 15/16, jeśli kształt się nadaje, a do tego czasu tylko bez kuleczek i wejścia.
- Kolejność: najpierw projekt z listy materiału (gdzie jest za gęsto, czego nie ma gdzie pokazać), potem budowa, potem scalenie.
- **ILE MATERIAŁU (22:43, ważniejsze od wcześniejszego „pokryć całość”):** „Musisz dostosować świat pod ilość materiału, żeby gra nie polegała tylko na czytaniu, ale też graniu. Nie chodzi o to, żeby przeczytać cały podręcznik: wstępy do akapitów pomijać, niektóre fakty też, nie może się pojawić wszystko, tylko 70–80%, bo inaczej będzie przeładowanie, nawet z nowym światem.” → 70–80% faktów z rozdz. 15 i 16; mniej więcej połowa czasu to granie, połowa czytanie i pytania.
- **DOPRECYZOWANIE (22:46, obowiązuje):** „80% materiału to i tak zdecydowana większość. Nie pomijaj drobiazgów: to, co przedstawiasz, przedstawiaj bardzo szczegółowo, a po prostu niech będą rzeczy, których w ogóle nie przedstawisz. 20% informacji o każdym narządzie wyrzucasz, a 80% robisz na maksa, żeby nie było przeładowania, ale jednocześnie się większości nauczyć.” → przy KAŻDYM narządzie ok. 20% TEMATÓW wypada w całości (najmniej ważne na kolokwium), a pozostałe 80% jest opisane w pełnych szczegółach.

## UWAGI PO PRÓBIE Z 23:00 I ZASADY NA NOC (użytkownik, 23:13) – NAJWYŻSZY PRIORYTET
15. „Przejścia ze świata do świata są niepłynne: dają uczucie przejścia ze świata do świata zamiast iścia po przewodzie pokarmowym.” → od ust do odbytu ma się IŚĆ jedną ciągłą drogą.
16. „Postać wylatuje poza świat trochę, zamiast np. kurczyć się we wpuście, kulić się w kuleczkę albo coś innego, to wypada poza ekran.” → w zwieraczach maskotka zwija się w kulkę i przeciska; zawsze w kadrze i zawsze w środku narządu.
17. „Na zdjęciu widać, że nagłośnia jest na języku xDDD” (S/film2/naglosnia.jpg) → nagłośnia stoi ZA nasadą języka, a nie leży na niej.
- Zasady: naraz najwyżej 10 punktów agentów (Opus = 2, Sonnet = 1); żadnych marszałków, najwyżej generałowie. „Odjechana grafika nie znaczy przeskakująca kamera. Wszystko, co może być odjechane, ma być odjechane, ale coś, co nikomu by nigdy nie przyszło do głowy, że może być »lepsze niż normalne«, nie ma być overthinkowane.” Czyli: spektakularny wygląd tak, zwykłe mechaniki (chodzenie, kamera, skok, przyciski) mają działać NORMALNIE, jak w każdej grze.
- „Dodatkowe serie sprawdzania to tylko merytoryki, bo w mechanice gry dużo lepiej sprawdza człowiek niż ty.” → mechanika: jeden krótki przebieg, bez długich serii prób; treść: porządna kontrola z książką.
- „Lecisz całą noc, aż skończysz wszystko, co zaczęte, i pracujesz, aż będziesz myślał, że wszystko jest dobrze.”
18. **Wygląd (23:16):** „W niektórych miejscach grafikę masz super, a w niektórych jest taka mdła. Niech nowe światy będą jeszcze lepsze!” → najsłabsze miejsca podciągnąć do poziomu najlepszych; nowe miejsca mają być najładniejsze w grze.
- **BUDŻET (23:19):** „Pracujesz do końca następnego limitu, czyli masz 120% limitu do wykorzystania (20% do 23:50 + 100% do 4:50); wtedy już raczej ma być gotowe. Jeśli nie będzie, dostaniesz potem ostatnie 100% (do 220%) na poprawki.” → cel: gotowe przed 4:40; następne okno tylko na poprawki.

## GRANICA TRUDNOŚCI: PODSTAWA PROGRAMOWA (użytkownik, 23:18) – OBOWIĄZUJE KAŻDĄ KARTĘ I PYTANIE
„Kuleczka przedstawia informacje nawet z PODSTAWÓWKI (karta „Układ pokarmowy”, S/film2/podstawowka.jpg). Tego trzeba się wyzbyć. Wyślij złotego generała na dokładne zebranie podstawy programowej rozszerzonego liceum z biologii i potem merytorykę będziesz robił tylko z rzeczy, które są albo na samym końcu tej wiedzy pod względem trudności, albo są spoza niej. Tak będą sztywne granice, jakich informacji używać. Nie mówię, żeby nic z liceum nie było, ale stąd weźmiesz połowę z tych 20–30%, które masz usunąć.”
- Poziomy: P0 szkoła podstawowa, P1 liceum zakres podstawowy, P2 liceum rozszerzenie (typowe), P3 najtrudniejszy koniec rozszerzenia, P4 spoza liceum (studia).
- **Karty i pytania: P4 i P3.** P0–P2 wyrzucamy; wolno najwyżej pół zdania wprowadzenia, gdy bez tego nie da się zrozumieć reszty. Żadna kuleczka nie może mieć za temat czegoś z P0–P2.
- Z usuwanych 20–30% materiału mniej więcej połowa to właśnie wiedza z liceum, a druga połowa to najmniej ważne tematy.
- Źródło treści bez zmian: wyłącznie Junqueira rozdz. 15 i 16. Podstawa programowa służy tylko do odsiewania.
- **NOC: 8 PUNKTÓW (użytkownik, 23:26):** „W nocy pracuj jednak, posiadając 8, a nie 10 punktów do dyspozycji.” (Opus 2, Sonnet 1; razem z PRZEJŚCIAMI)

## DRUGA FALA NOCY (koordynator, 24.12, 2:30)
Pierwsza fala skończona o 2:20 (próba 10 = cache/pt/n2_15). Świat urósł o 64% drogi, ale granie bota to 59–78 min, a samo czytanie 2 h 10–2 h 40. Użytkownik chce pół na pół i świata większego o 40–150%, dlatego jeszcze 9 miejsc, w których się GŁÓWNIE GRA (grupy 4–6). Zero nowych kart i pytań: nowe miejsca biorą karty z najgęstszych starych miejsc, najwyżej 2 na miejsce. Treści kart i pytań nikt już nie zmienia.

## TRZECIA FALA NOCY (koordynator, 24.12, 3:35)
Próba 11 (n3) jest na prywatnej stronie. Do 4:17 czterech Opusów szlifuje: SZLIF-A (splot żylny odbytu, polip, uchyłek), SZLIF-B (naczynie mleczowe, komórka główna, żyła wrotna, siateczka gładka), SILNIK (płynność i drobiazgi okienek), PIERWSZA-GODZINA (początek gry: od warg do żołądka oczami gracza). Każdy pracuje na własnej kopii i na końcu wgrywa do gra/ tylko swoje pliki. Scala koordynator. Bez nowych miejsc, bez zmian kart i pytań.
