# CEL KOŃCOWY (użytkownik, 23.12, 12:25) – NIE ROBIĆ TERAZ, dopiero gdy powie „rób”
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
