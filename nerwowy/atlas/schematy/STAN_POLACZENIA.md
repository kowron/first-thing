# Schematy połączeń, splot szyjny i obieg: stan pracy

Paczki: `p-slupy-jader` (39), `p-splot-szyjny` (6), `p-komora-trzecia-polaczenia` (7). Stan każdej: `node zeszyt.mjs <paczka> --po 0`.

## Nowy wygląd: plansza dróg

Cała rodzina połączeń i obiegu (97 schematów) rysuje się na podkładzie anatomicznym. Zapis bez zmian (`uklad`, `polaczenia`, `karty`), wygląd włącza pole `plansza`; opis wszystkich opcji jest w nagłówku `rdzen/rodziny/plansza.js`, miejsca i tory wspólne w `rdzen/plansze.js`.

- **Podkłady z wolumenu** (`malarz/drogi.py`, Allen Human Reference Atlas – 3D, CC BY 4.0): `tyl`, `tyl-mozdzek`, `polkula`, `polkula-wzgorze`, `pien`, `mozdzek`, `bok`, `pien-bok`, `limbiczny`, `mozdzek-bok`, `powierzchnia`, `gora`. Miejsca w mm (x od linii pośrodkowej, y do przodu, z w górę od spoidła przedniego).
- **Podkłady z naszej postaci** (`malarz/wnetrze.py`, BodyParts3D, CC BY 4.0): głowa przecięta pośrodku i nakładka z okiem i gruczołami, szyja z boku, tułów, klatka z sercem, klatka z przełykiem, brzuch z aortą, miednica z boku, ciało z nerwami (nerwy z własnych torów `dane/nerwy/gotowe`), oko z mięśniami. Miejsca liczone ze współrzędnych tej samej postaci.
- **Rysunki własne** (`malarz/pojecia.py`): pęcherzyki mózgowia, typy neuronów.
- **Zwykłe płytki** jako tło: `plansza: { plytka, margines, kadr, wstawki, … }`; wstawka może być powiększeniem z lupą, wycinkiem (`wyc`), nakładką (`nakladka`) i mieć inne miejsce na wąskim ekranie (`wask`).
- **Dużo jąder na jednej rycinie**: `spis: [margines na telefonie, na tablecie w pionie, przesunięcie na telefonie]` – na wąskim ekranie jądra dostają numery i spis pod ryciną (grupy z `klamra` są w nim nagłówkami), a końce dróg poza ryciną stają przy brzegach, z nazwą nad końcem; `spisSzer: 1` – spis także na szerokim ekranie, po lewej.
- **Pojęcia bez jednego miejsca** (`klamra`, `klamry`): nazwa z odnośnikami do części albo miękki obrys; nigdy bąbel w jednym punkcie.
- **Płyny i krew:** groty i strzałki na przewodach pokazują kierunek; „Puść impuls” biegnie po tych samych wstęgach.
- **Noc:** ciemna kartka, przygaszone ryciny, jasne nazwy – wspólne style na końcu `rdzen/schematy.css` (klasa `sch-noc`), dla wszystkich rodzin.
- **Gdy brakuje miejsca struktury,** schemat nie powstaje, a komunikat podaje jej identyfikator.

## Kontrola anatomii: co sprawdzone z opisem, a co z wiedzy ogólnej

„Sprawdzone z opisem” znaczy: przeczytane przy tym przerabianiu. Związki (co z czym się łączy) pochodzą z wcześniejszego opracowania; ich strony stoją w pierwszym wierszu każdego pliku `s/*.js`, a jeśli nie ma ich niżej, nie były teraz czytane od nowa. **We wszystkich schematach z wiedzy ogólnej są:** milimetry punktów wpisanych ręcznie, wielkość owali i dokładny kształt wstęg między punktami. Osobno wypisane jest to, na co warto spojrzeć w pierwszej kolejności.

### Pień mózgu, móżdżek, rdzeń (podkłady z wolumenu)
- `s-drogi-domozdzkowe` – sprawdzone z opisem (t. IV): drogi rdzeniowo-móżdżkowe: tylna po tej samej stronie, konarem dolnym (103, 220), przednia wokół konaru górnego do płata przedniego (104, 220); klinowo-, jądrowo-, siatkowo- i pokrywowo-móżdżkowa, oliwkowo-dodatkowa z przeciwległej strony (157, 221); mostowo-móżdżkowa skrzyżowana, do kory poza płatem grudkowo-kłaczkowym (162, 221). Z wiedzy ogólnej: położenie końców w korze móżdżku (jeden owal na płat).
- `s-drogi-odmozdzkowe` – sprawdzone z opisem (t. IV): ciało przypowrózkowe po tej samej stronie, pęczek haczykowaty głównie od przeciwległego jądra wierzchu wokół konaru górnego (222); skrzyżowanie konarów górnych w śródmózgowiu (222, 248); włókna nieskrzyżowane wstępujące i zstępujące (223). Z wiedzy ogólnej: dokładne miejsca zakończeń w tworze siatkowatym.
- `s-konary-mozdzku` – sprawdzone z opisem (t. IV): jak wyżej; trzy pęczki konaru środkowego (221); siatkowa środkowa „prawdopodobna” – linia przerywana (223). Z wiedzy ogólnej: wzajemne ułożenie dróg w konarze dolnym.
- `s-konar-srodkowy-peczki` – sprawdzone z opisem (t. IV): trzy pęczki i ich cele (221), skrzyżowanie w moście (162). Z wiedzy ogólnej: kształt pęczków.
- `s-mozdzek-trzy-czesci` – sprawdzone z opisem (t. IV): podział na dawny, stary i nowy (203–204, 220–221); mostowo-móżdżkowa do starego przeniesiona do karty. Z wiedzy ogólnej: wielkość owali.
- `s-trzy-pasy-mozdzku` – sprawdzone z opisem (t. IV): trzy pasy i jądra (215–217, 223). Z wiedzy ogólnej: szerokość pasów.
- `s-jadra-mostu` – sprawdzone z opisem (t. IV): drogi korowo-mostowe po tej samej stronie, włókna mostowo-móżdżkowe skrzyżowane (162, 239). Z wiedzy ogólnej: rozmieszczenie jąder mostu.
- `s-drogi-rdzeniowo-mozdzkowe` – sprawdzone z opisem (t. IV): strony i konary obu dróg (103–104, 220). Z wiedzy ogólnej: wysokość wejścia do sznura.
- `s-droga-oliwkowo-rdzeniowa` – sprawdzone z opisem (t. IV): rdzeniowo-oliwkowa głównie skrzyżowana (104). Z wiedzy ogólnej: tor oliwkowo-rdzeniowej w sznurze.
- `s-jadra-przedsionkowe-polaczenia` – sprawdzone z opisem (t. IV): połączenia móżdżkowe po tej samej stronie (220), pęczek podłużny przyśrodkowy obustronnie (248–250), boczna nieskrzyżowana, przyśrodkowa skrzyżowana (112); do wzgórza – strony książka nie podaje, linia przerywana (182). Z wiedzy ogólnej: tor do wzgórza.
- `s-droga-przedsionkowo-rdzeniowa` – sprawdzone z opisem (t. IV): strony obu dróg (112). Z wiedzy ogólnej: głębokość w sznurze przednim.
- `s-drogi-siatkowo-rdzeniowe` – sprawdzone z opisem (t. IV): przyśrodkowa z mostu po tej samej stronie, boczna z rdzenia przedłużonego głównie skrzyżowana (111; s. 169 wspomina obie strony). Z wiedzy ogólnej: poziom skrzyżowania bocznej.
- `s-dwa-skrzyzowania` – sprawdzone z opisem (t. IV): skrzyżowanie wstęg (99, 151–152), piramid: 80–90% włókien (105–108). Z wiedzy ogólnej: odległość między skrzyżowaniami.
- `s-jadra-ix-x-xi` – nic nie czytane od nowa. Z wiedzy ogólnej: położenie jąder w mm, wyjścia nerwów.
- `s-pien-w-plasterkach` – nic nie czytane od nowa. Z wiedzy ogólnej: położenie jąder w mm.
- `s-jadro-nerwu-bloczkowego` – sprawdzone z opisem (t. IV): wyjście grzbietowe po skrzyżowaniu (237). Z wiedzy ogólnej: tor wewnątrz śródmózgowia.
- `s-droga-przedsionkowa` – sprawdzone z opisem (t. IV): droga do wzgórza bez podanej strony – narysowana neutralnie (182). Z wiedzy ogólnej: położenie kory równowagi.
- `s-wzgorki` – sprawdzone z opisem (t. IV): skrzyżowanie grzbietowe nakrywki dla drogi pokrywowo-rdzeniowej (111, 253). Z wiedzy ogólnej: położenie warstw wzgórka górnego.
- `s-jadro-czerwienne` – sprawdzone z opisem (t. IV): skrzyżowanie brzuszne nakrywki (110, 247). Z wiedzy ogólnej: odcinek czerwienno-siatkowy i czerwienno-oliwkowy.
- `s-uklad-siatkowaty-pobudzajacy` – nic nie czytane od nowa. Z wiedzy ogólnej: tor przez niskowzgórze.
- `s-twor-siatkowaty-polaczenia` – sprawdzone z opisem (t. IV): jądra i pola nakrywki (167). Z wiedzy ogólnej: tory połączeń.
- `s-droga-korowo-jadrowa` – sprawdzone z opisem (t. IV): włókna skrzyżowane i nieskrzyżowane; do dolnej części jądra VII tylko z przeciwległej półkuli (413–414); bieg przyśrodkowo w odnodze mózgu (240). Z wiedzy ogólnej: poziom odejścia włókien do poszczególnych jąder.
- `s-slupy-jader` – sprawdzone z opisem (t. IV): dwa słupy jąder ruchowych, tylno-przyśrodkowy w istocie szarej środkowej, przednio-boczny głębiej (171, 173). Z wiedzy ogólnej: położenie jąder w mm; słup pokazany jako jego jądra we wspólnej barwie.
- `s-peczek-podluzny-przysrodkowy` – sprawdzone z opisem (t. IV): skład i położenie (248–250), ośrodki przy górnym końcu (167, 243–247). Z wiedzy ogólnej: szerokość pęczka.
- `s-kolano-nerwu-twarzowego` – sprawdzone z opisem (t. IV): włókna idą w górę po przyśrodkowej stronie jądra VI, potem za nim, i tworzą wzgórek (183–184). Z wiedzy ogólnej: tor nerwu pośredniego w tym przekroju.
- `s-kora-mozdzku-obwod` – sprawdzone z opisem (t. IV): wejścia i połączenia komórek (209–212). Z wiedzy ogólnej: która z narysowanych komórek jest omawiana (jedna z pięciu gruszkowatych).

### Międzymózgowie i półkule (podkłady z wolumenu)
- `s-cialo-suteczkowate` – sprawdzone z opisem (t. IV): pęczki (292–293). Z wiedzy ogólnej: tor sklepienia i pęczka suteczkowo-wzgórzowego.
- `s-ciala-kolankowate` – sprawdzone z opisem (t. IV): część drobnokomórkowa i warstwy (280–281). Z wiedzy ogólnej: odległość między ciałami.
- `s-podwzgorze-dochodzace` – sprawdzone z opisem (t. IV): pęczki i ich rozmieszczenie (292). Z wiedzy ogólnej: miejsce wejścia w polach podwzgórza.
- `s-podwzgorze-odprowadzajace` – sprawdzone z opisem (t. IV): drogi i cele (292–294). Z wiedzy ogólnej: poziom zakończeń w pniu.
- `s-krag-limbiczny` – nic nie czytane od nowa. Z wiedzy ogólnej: tor obręczy; zakręt obręczy ma obrys z wolumenu.
- `s-sklepienie` – nic nie czytane od nowa. Z wiedzy ogólnej: rozdzielenie odnóg i słupów.
- `s-polaczenia-hipokampa` – nic nie czytane od nowa. Z wiedzy ogólnej: włókna przeszywające.
- `s-nadwzgorze-polaczenia` – nic nie czytane od nowa. Z wiedzy ogólnej: tor pęczka tyłozgiętego.
- `s-wzgorze-ruch` – sprawdzone z opisem (t. IV): jądro zębate → przeciwległe jądro brzuszne pośrednie (277). Z wiedzy ogólnej: granica jądra brzusznego przedniego i pośredniego.
- `s-wzgorze-czucie` – sprawdzone z opisem (t. IV): wstęgi do jądra tylno-bocznego i tylno-przyśrodkowego (279), wstęga trójdzielna skrzyżowana (163, 186). Z wiedzy ogólnej: rozkład okolic ciała w mm.
- `s-wzgorze-specyficzne` – nic nie czytane od nowa. Z wiedzy ogólnej: pola kory na powierzchni bocznej.
- `s-wzgorze-wejscia-wyjscia` – sprawdzone z opisem (t. IV): cele wstęg i ciał kolankowatych (277–281). Z wiedzy ogólnej: końce poza płytką są umowne.
- `s-pola-forela` – sprawdzone z opisem (t. IV): niskowzgórze (297). Z wiedzy ogólnej: grubość pęczków.
- `s-promienistosci` – sprawdzone z opisem (t. IV): droga wzrokowa (403–408). Z wiedzy ogólnej: zasięg kolana skroniowego.
- `s-istota-czarna` – sprawdzone z opisem (t. IV): połączenia (382–384). Z wiedzy ogólnej: miejsce wyjścia włókien.
- `s-polaczenia-prazkowia` – sprawdzone z opisem (t. IV): połączenia (382–384). Z wiedzy ogólnej: tory w torebce wewnętrznej.
- `s-niskowzgorzowe-polaczenia` – sprawdzone z opisem (t. IV): połączenia (297, 382–384). Z wiedzy ogólnej: droga do przeciwległego jądra.
- `s-polaczenia-ciala-migdalowatego` – nic nie czytane od nowa. Z wiedzy ogólnej: prążek krańcowy z obrysu, reszta umowna.
- `s-droga-wzrokowa` – sprawdzone z opisem (t. IV): krzyżuje się około 60% włókien, włókna przyśrodkowe siatkówki (403–408). Z wiedzy ogólnej: położenie gałek względem półkul (odsunięte dla czytelności).
- `s-droga-wzrokowa-odwzorowanie` – sprawdzone z opisem (t. IV): odwzorowanie (403–408). Z wiedzy ogólnej: kształt pól w korze.
- `s-droga-wzrokowa-uszkodzenia` – sprawdzone z opisem (t. IV): skutki przerwania (403–408). Z wiedzy ogólnej: dokładne miejsca przerwań.
- `s-odruch-zrenicy` – nic nie czytane od nowa. Z wiedzy ogólnej: bieg do okolicy przedpokrywowej.
- `s-wzrokowe-drogi-odruchowe` – nic nie czytane od nowa. Z wiedzy ogólnej: tory w śródmózgowiu.
- `s-droga-wechowa` – nic nie czytane od nowa. Z wiedzy ogólnej: przebieg prążków w kresomózgowiu.
- `s-droga-smakowa` – sprawdzone z opisem (t. IV): do przeciwległego wzgórza (411). Z wiedzy ogólnej: poziom przejścia na drugą stronę; zwoje i kubki poza półkulą są umowne.
- `s-pien-a-uklad-limbiczny` – sprawdzone z opisem (t. IV): jądro pasma samotnego wysyła włókna do śródmózgowia, podwzgórza i ciała migdałowatego (178) – cel zmieniony z „układu limbicznego” na ciało migdałowate. Z wiedzy ogólnej: „układ limbiczny” jako klamra: przegroda, zakręt obręczy, hipokamp.
- `s-uklad-pozapiramidowy` – sprawdzone z opisem (t. IV): siatkowo-rdzeniowa boczna skrzyżowana, przyśrodkowa nie (111); przedsionkowo-rdzeniowa przyśrodkowa skrzyżowana, boczna nie (112); czerwienno-rdzeniowa skrzyżowana (110, 247). Z wiedzy ogólnej: ułożenie dróg obok siebie w rdzeniu (rozsunięte, żeby było je widać).
- `s-jadra-podstawne-podzial` – nic nie czytane od nowa. Z wiedzy ogólnej: jądro półleżące leży naprawdę z przodu, tu jest rzutowane na przekrój przez wzgórze; pozostałe jądra mają obrys z wolumenu.
- `s-komora-trzecia-polaczenia` – nic nie czytane od nowa. Z wiedzy ogólnej: kształt komór z wolumenu, strzałki umowne.
- `s-krazenie-plynu` – nic nie czytane od nowa. Z wiedzy ogólnej: zbiorniki i ziarnistości – miejsca przybliżone.

### Przysadka, naczynia, zmysły (nasze płytki)
- `s-przysadka-plat-tylny` – nic nie czytane od nowa. Z wiedzy ogólnej: położenie jąder w przekroju (obie grupy w jednej płaszczyźnie).
- `s-uklad-wrotny-przysadki` – nic nie czytane od nowa. Z wiedzy ogólnej: miejsce wejścia tętnicy i sieci w lejku.
- `s-przysadka-hormony` – nic nie czytane od nowa. Z wiedzy ogólnej: napisy o działaniu stoją poza ryciną; barwa żył dla hormonów we krwi.
- `s-odplyw-zylny` – sprawdzone z opisem (t. IV): dopływy żyły wielkiej mózgu i zatok (439–445). Z wiedzy ogólnej: tory zatok na przekroju pośrodkowym – poprzeczna, esowata i jamista leżą naprawdę z boku.
- `s-droga-dzwieku` – nic nie czytane od nowa. Z wiedzy ogólnej: ślimak rozwinięty w powiększeniu; przeskok strzemiączko → okienko linią przerywaną.
- `s-srodchlonka-i-przychlonka` – sprawdzone z opisem (t. V): zbiornik przychłonkowy przy okienku przedsionka, przejście przez szparę osklepka, kanalik ślimaka do jamy podpajęczynówkowej (474). Z wiedzy ogólnej: kierunek przepływu przychłonki przyjęty umownie (tekst mówi o swobodnym rozchodzeniu się).
- `s-ciecz-wodnista` – nic nie czytane od nowa. Z wiedzy ogólnej: źrenica leży poza kadrem, dlatego łuk wychodzi pod rycinę; położenie żył na twardówce.
- `s-droga-lez` – sprawdzone z opisem (t. V): łzy spływają korytkiem łzowym przy brzegu powiek (566), części narządu (564). Z wiedzy ogólnej: gruczoł i worek spojówkowy stoją poza ryciną; pokazany tylko kanalik dolny.
- `s-skora-cieplo` – sprawdzone z opisem (t. V): sieć podbrodawkowa i splot żylny podbrodawkowy (344–345), krew z gruczołów potowych do splotu podbrodawkowego (346). Z wiedzy ogólnej: miejsce kłębków naczyniowych.
- `s-nerwy-w-galce` – sprawdzone z opisem (t. V): trzy rodzaje włókien w nerwach rzęskowych krótkich (189), czucie do nerwu nosowo-rzęskowego przez zwój bez przełączenia (188). Z wiedzy ogólnej: poziom wejścia nerwów w twardówkę.
- `s-plamka-slepa` – nic nie czytane od nowa. Z wiedzy ogólnej: kąt promienia z boku.
- `s-ruchy-galki` – nic nie czytane od nowa. Z wiedzy ogólnej: długość i kierunek strzałek; oko lewe widziane z przodu.

### Układ autonomiczny i nerwy (przekroje naszej postaci)
- `s-cztery-zwoje` – sprawdzone z opisem (t. V): położenie czterech zwojów: rzęskowy (189), skrzydłowo-podniebienny (195), podżuchwowy (202), uszny (205). Z wiedzy ogólnej: tory nerwów w kości skroniowej w rzucie z boku.
- `s-slinianki` – sprawdzone z opisem (t. V): położenie zwojów (202, 205). Z wiedzy ogólnej: rozdzielenie nerwu bębenkowego i struny bębenkowej w rzucie.
- `s-gruczol-lzowy` – sprawdzone z opisem (t. V): nerw skalisty większy przez rozwór, otwór poszarpany i kanał skrzydłowy, razem ze skalistym głębokim (215); zwój w dole skrzydłowo-podniebiennym (195). Z wiedzy ogólnej: odcinek jarzmowo-łzowy w oczodole.
- `s-oko-autonomiczne` – sprawdzone z opisem (t. V): zwój rzęskowy (189), zwój szyjny górny za tętnicą szyjną wewnętrzną (267–268). Z wiedzy ogólnej: ośrodek C8–Th2 i zwój szyjno-piersiowy narysowane przy dolnym brzegu ryciny (naprawdę nieco niżej).
- `s-gardlo-i-podniebienie` – sprawdzone z opisem (t. V): splot w ścianie gardła z trzech źródeł (227, 230), mięśnie (226, 230). Z wiedzy ogólnej: miejsca wejścia nerwów w mięśnie.
- `s-nerw-twarzowy-uszkodzenia` – sprawdzone z opisem (t. V): kolanko nad ścianą jamy bębenkowej, bieg w tył i w dół, dwie gałęzie końcowe na żuchwie (215). Z wiedzy ogólnej: kierunki gałęzi na twarzy.
- `s-petla-szyjna` – sprawdzone z opisem (t. V): gałąź górna z C1 i C2 przez nerw podjęzykowy (30–31), dolna skośnie w dół i do przodu (31), mięśnie podgnykowe (32). Z wiedzy ogólnej: wysokość pętli.
- `s-wspolczulny-szyja-i-glowa` – sprawdzone z opisem (t. V): poziomy zwojów: górny do C2–C3 (267–268), środkowy C5–C6, kręgowy C6–C7 (268); splot szyjno-tętniczy zewnętrzny (271); nerw sercowy dolny (273). Z wiedzy ogólnej: tory gałęzi do tarczycy i splotu kręgowego.
- `s-pien-wspolczulny` – sprawdzone z opisem (t. V): początek pod czaszką (267), część piersiowa przed głowami żeber (278), lędźwiowa na trzonach (284). Z wiedzy ogólnej: liczba zwojów w łańcuchu na rycinie; górny zwój przy samym brzegu kadru.
- `s-autonomiczny-przeglad` – sprawdzone z opisem (t. V): splot trzewny na wysokości Th12–L1 (286), splot podbrzuszny dolny po bokach odbytnicy i pęcherza (292). Z wiedzy ogólnej: ośrodki głowowe nad ryciną (nie ma tam głowy); strony rozdzielone umownie: współczulne z lewej, przywspółczulne z prawej.
- `s-splot-sercowy` – sprawdzone z opisem (t. V): dopływy i odpływy (281–282), część głęboka za aortą, bardziej po prawej (281). Z wiedzy ogólnej: tory gałęzi: nerwu błędnego po jednej, pnia po drugiej stronie, choć naprawdę dochodzą z obu.
- `s-sploty-klatki` – sprawdzone z opisem (t. V): splot płucny przy korzeniu płuca (283). Z wiedzy ogólnej: strony jak wyżej – rozdzielone umownie.
- `s-splot-trzewny` – sprawdzone z opisem (t. V): położenie przed początkiem aorty brzusznej, Th12–L1 (286), zwój aortowo-nerkowy nad tętnicą nerkową (288), splot przeponowy silniejszy po prawej (288). Z wiedzy ogólnej: końce splotów wtórnych – przy właściwych tętnicach, bez narządów.
- `s-sploty-na-aorcie` – sprawdzone z opisem (t. V): splot międzykrezkowy na przedniej i bocznych ścianach aorty (289), podbrzuszny górny przed końcem aorty i L5 (290), dolny na dnie miednicy (292). Z wiedzy ogólnej: splot biodrowy i odbytniczy górny – miejsca przybliżone.
- `s-pecherz-moczowy` – sprawdzone z opisem (t. V): dwa ośrodki w rdzeniu i trzy rodzaje neuronów (295–296; numery segmentów w odpisie nieczytelne, zostają z wcześniejszego opracowania). Z wiedzy ogólnej: tor w kanale kręgowym i przez otwory kości krzyżowej.
- `s-splot-podbrzuszny-dolny` – sprawdzone z opisem (t. V): położenie po obu stronach odbytnicy i pęcherza (292), splot w przymaciczu przy szyjce (294). Z wiedzy ogólnej: narządy kobiety stoją poza ryciną miednicy męskiej, linia przerywana.
- `s-galezie-laczace` – sprawdzone z opisem (t. V): drogi włókien białych i szarych (254–259). Z wiedzy ogólnej: sąsiedni zwój narysowany w tym samym przekroju.
- `s-drogi-autonomiczne` – sprawdzone z opisem (t. IV): drogi z ośrodków mózgowia do rdzenia (104, 109, 111). Z wiedzy ogólnej: miejsce drogi w sznurze bocznym; rdzeń skrócony względem pnia.

### Pojęciowe i mikroskopowe
- `s-komorki-rdzenia` – sprawdzone z opisem (t. IV): komórki spoidłowe wysyłają akson do przeciwległej połowy (75). Z wiedzy ogólnej: przejście przez spoidło białe i miejsce drogi po drugiej stronie.
- `s-uklad-wlasny-rdzenia` – nic nie czytane od nowa. Z wiedzy ogólnej: miejsca trzech komórek w istocie szarej; „inne piętra” obok przekroju.
- `s-wejscie-korzenia-grzbietowego` – sprawdzone z opisem (t. IV): gruba wiązka przyśrodkowa do sznura tylnego, cienka boczna do drogi grzbietowo-bocznej (86–87); jądro piersiowe (81). Z wiedzy ogólnej: kształt pól pęczków.
- `s-wspolna-droga-koncowa` – sprawdzone z opisem (t. IV): strony dróg zstępujących (105–112). Z wiedzy ogólnej: pola dróg na przekroju jako owale.
- `s-luk-odruchowy` – nic nie czytane od nowa. Z wiedzy ogólnej: dwa odruchy po dwóch stronach jednego rdzenia, receptory i mięśnie jako wstawki.
- `s-petla-gamma` – nic nie czytane od nowa. Z wiedzy ogólnej: wrzeciono jako wstawka, droga nerwów poza rdzeniem umowna.
- `s-poziom-uszkodzenia` – nic nie czytane od nowa. Z wiedzy ogólnej: położenie neuromerów względem kręgów; dopisane cele: przepona, ręce, nogi, mocz i stolec (przedtem w nazwach węzłów).
- `s-podzial-ukladu-nerwowego` – nic nie czytane od nowa. Z wiedzy ogólnej: punkty, z których odchodzą nazwy; nerwy na rycinie to własne tory z `dane/nerwy`.
- `s-typy-neuronow` – nic nie czytane od nowa. Z wiedzy ogólnej: kształty komórek – rysunek własny.
- `s-pecherzyki-mozgowia` – nic nie czytane od nowa. Z wiedzy ogólnej: kształt pęcherzyków – rysunek własny; pola na mózgowiu dorosłego przybliżone.
- `s-od-jadra-do-drogi` – nic nie czytane od nowa. Z wiedzy ogólnej: przykłady wybrane przeze mnie: jądro = wzgórze, pole = kora, skrzyżowanie = piramid.

## Gotowe
- `p-slupy-jader`: **komplet** (39).
- `p-splot-szyjny`: **komplet** (6 – szyjny i krzyżowy jako splot z korzeniami; klatka piersiowa, sercowy, trzewny i podbrzuszny dolny jako schematy połączeń, bo to sploty bez korzeni).
- `p-komora-trzecia-polaczenia`: **komplet** (7).
- Regresja po zmianach wspólnego kodu (wszystkie 96 ówczesnych schematów): 96 ✓, jedna poprawka (przekrój rdzenia ucięty na telefonie). Schematy połączeń i obiegu sprawdzone ponownie po poprawce grotów.
- `s-slupy-jader`: słupy jako jądra na pniu (plansza `pien`). `s-uklad-pozapiramidowy`: bez przełącznika „po uszkodzeniu” (kod go nie ma).
- „Podział układu nerwowego”: na szerokim ekranie zwarty układ 2 × 2 (ośrodkowy, obwodowy, pas autonomiczny).

## Zmiany we wspólnym kodzie (opis zapisu: nagłówek `rdzen/rodziny/polaczenia.js`)
- `ramki` (także zagnieżdżone, nazwa z obwiednią), `#2` – ta sama struktura w drugim miejscu, `tabela: 1` (wąski ekran; `rdzen/ekran.js` czyta `skalaMin`), `ukladSzeroki`, rysunki komórek i tkanek nad napisem, `przer`, szersze szukanie miejsca na nazwę drogi.
- Karta w schematach połączeń i obiegu: osobno „Włókna biegną z / do” (obieg: „Dopływa z / Płynie do”). Przedtem pod „biegną do” stał początek kreski. `bezKoncow: 1` wyłącza te wiersze.
- `rdzen/wzorniki.js`: kółka `ciemna`, `rdzawa`.
- Węzeł `~klucz = napis` (sam podpis) i ` / ` jako łamanie wiersza w napisie węzła.
- Krótka kreska: punkt sterujący nie wychodzi poza końce (przedtem grot potrafił patrzeć w przeciwną stronę).
- Obieg: groty w kolorze odcinka (`[zyl]`, `[plyn2]`), drugi odcień płynu `plyn2`.
- `rdzen/rodziny/splot.js`: więcej miejsc i węższy wariant dla nazw pni i pęczków.
- `rdzen/ekran_przekroj.js`: ukryty podpis nie wychodzi nad płótno.

## Braki (kod)
- Nie ma: przełącznika dwóch stanów albo wariantów (ciepło–zimno, trzy drogi dźwięku, dwie teorie śródchłonki), zamykania przewężenia palcem, stopniowego odsłaniania.

## Lista „do sprawdzenia” (anatomia)
1. Słupy jąder: słup przednio-boczny w ciemniejszej barwie, w rzucie od tyłu nakłada się na jądra czuciowe (w książce: głębiej, w bocznej części nakrywki).
2. Jądro czerwienne: drogi czerwienno-siatkowa i czerwienno-oliwkowa poprowadzone od całego jądra (książka nie mówi, z której części); kora, istota czarna itd. tylko w karcie.
3. Jądra przedsionkowe: rdzeniowa tylko od jądra bocznego (częściowo dolne i przyśrodkowe – w karcie); włókna zwoju do móżdżku tylko w karcie; jeden węzeł dla III, IV i VI; droga do wzgórza przerywana.
4. Twór siatkowaty: połączenie móżdżek → twór bez nazwy; układ pobudzający przez „wzgórze i niskowzgórze” do kory.
5. Dwa skrzyżowania: pokazana jedna strona; węzeł końcowy „jądro brzuszne tylno-boczne” nie jest na liście sceny.
6. Pień a układ limbiczny: pęczek przyśrodkowy przodomózgowia poprowadzony między polem nakrywkowym brzusznym a podwzgórzem, bez grotu (książka: włókna z nakrywki w obie strony, nie nazywa tego pola).
7. Wzgórki: barwy wzroku i słuchu takie same (czuciowe) – w atlasie nie ma dziś osobnych barw tych zmysłów; droga pokrywowo-siatkowa tylko w karcie.
8. Istota czarna: włókna dopaminowe poprowadzone od całej istoty czarnej, nie od samej warstwy zbitej (książka mówi o dopaminie w warstwie zbitej, ale nie, że droga wychodzi tylko z niej).
9. Połączenia prążkowia: włókna wzgórzowo-prążkowiowe tylko od jąder śródblaszkowych (jądro środkowo-pośrodkowe w tej samej grupie).
10. Hipokamp: sklepienie do jąder przednich wzgórza bez grotu, do ciał suteczkowatych z grotem, z przegrodą w obie strony.
11. Układ pozapiramidowy: włókna kory do prążkowia, gałki, istoty czarnej i jądra czerwiennego poprowadzone z kory przedruchowej (książka: z kory mózgu / płata czołowego).
12. Jądra uzdeczki: jeden węzeł „podwzgórze i pole przedwzrokowe”; wzgórki górne wskazane przez grupę.
13. Ciała kolankowate: korzeń przyśrodkowy pasma narysowany cienko, innym kolorem.
14. Wejścia i wyjścia wzgórza: dwukierunkowość połączeń z korą tylko w karcie (scena prosiła o jeden znak przy tytule); nie ma odsłaniania po sześć pęczków.
15. Wzgórze specyficzne i niespecyficzne: na telefonie układ pionowy zamiast lewo/prawo; jądra środkowo-pośrodkowe i siatkowate bez kresek.
16. Niskowzgórze: kreska gałka blada → jądro niskowzgórzowe tylko w jedną stronę (odwrotna w karcie); przeciwległe jądro jako drugi węzeł.
17. Wspólna droga końcowa: korzeń grzbietowy wprost do komórek ruchowych (t. IV, s. 90–92).
18. Podwzgórze – dochodzące: pęczki rozmieszczone wg tekstu s. 292; jądro pasma samotnego w pęczku podłużnym grzbietowym.
19. Podwzgórze – odprowadzające: cele pęczka przyśrodkowego → nakrywka; podłużnego i dróg siatkowych → jądra nerwów czaszkowych.
20. Przysadka: działania hormonów jako napisy na płatach; płat przedni tylko z t. IV s. 294 (starego t. V nie ma); brak narządów docelowych.
21. Typy neuronów: ramki użyte jako klasyfikacja. Podział układu nerwowego: ośrodki w mózgowiu i rdzeniu jako powtórzone węzły.
22. Korzeń grzbietowy w rdzeniu: włókna z wiązki przyśrodkowej do jąder narysowane równorzędnie (w tekście: większość biegnie sznurem tylnym).
23. Poziom uszkodzenia: mięśnie międzyżebrowe Th1–Th12 wg s. 115, a karta nerwów międzyżebrowych (z rejestru) pokazuje Th1–Th11.
24. Komórki rdzenia: komórka spoidłowa poprowadzona przez spoidło białe tylko do dróg rdzeniowo-mózgowych.
25. Układ własny: komórka sznurowa, wewnętrzna i spoidłowa w ramce „neurony pośredniczące”; „ruchowe innych pięter” jako jeden węzeł.
26. Konary móżdżku: droga móżdżkowo-siatkowa górna od konaru wprost (bez skrzyżowania – włókna zstępujące); siatkowo-móżdżkowa tylko do konaru dolnego (reszta w karcie).
27. Drogi domóżdżkowe: drogi siatkowa i jądrowa do „kory móżdżku” (książka nie podaje płata); węzeł „kora poza płatem grudkowo-kłaczkowym” ma identyfikator móżdżku; zarysu mózgowia z boku nie ma.
28. Konar środkowy: układ pęczków tylko z tekstu; górny → dolna, głęboki → górna część; wymiana włókien górny → głęboki cienką kreską.
29. Drogi odmóżdżkowe: włókna do jądra czerwiennego tylko z jądra zębatego; nieskrzyżowana nitka wstępująca podpisana „twór siatkowaty śródmózgowia”; siatkowa górna od konaru górnego przed skrzyżowaniem; pęczek haczykowaty z przeciwległego jądra wierzchu jako osobny węzeł.
30. Móżdżek – trzy części: płat tylny w starym, płat środkowy w nowym (nazewnictwo płatów nie jest powszechne); cienka kreska mostowo → stary.
31. Obwód kory móżdżku: źródła włókien kiciastych skrócone do „jądra mostu, rdzeń kręgowy”; duże komórki ziarniste hamują kłębuszki.
32. Ruchy gałki: dla mięśni skośnych książka nie nazywa działania głównego; ramiona pokazują złożenie góra/dół i przyśrodkowo/bocznie, obrót w napisie.
33. Nerwy w gałce: cienka nitka współczulna do mięśnia rzęskowego (s. 271); długie rzęskowe prowadzą współczulne wg s. 271.
34. Splot szyjny: uszny wielki i poprzeczny tylko z C3; nadobojczykowe C3–C4; przeponowy C3, C4 (podwójnie), C5.
35. Splot krzyżowy: sromowy S2–S4 wg ryc. 50 (przypis mówi o splocie sromowym „głównie z S4 i S5”); guziczny S4, S5, Co.
36. Splot sercowy: gałęzie błędnego i nerwy sercowe prowadzone do całego splotu; z niego do płucnego, wieńcowego i aortowego.
37. Splot trzewny: nerwy trzewne i lędźwiowe do całego splotu (nie do konkretnych zwojów); splot nerkowy bez osobnej nitki od nerwu najniższego.
38. Splot podbrzuszny dolny: obie płci na jednym rysunku; splot nasieniowodowy narysowany od sterczowego (dostaje też z pęcherzowego i samego splotu).
39. Komora trzecia: „wejście do wodociągu” jako osobny węzeł przed wodociągiem.
40. Krążenie płynu: otwory boczne komory czwartej do „jamy podpajęczynówkowej” bez wskazania zbiornika; kanał środkowy jako ślepa odnoga.
41. Odpływ żylny: żyły dolne tylko do zatoki poprzecznej; żyły móżdżku do zatoki prostej; zatoka skalista górna jako kreska jamista → esowata; spis dopływów zatok częściowo z rejestru (dawne wydanie, którego tu nie ma).
42. Ciecz wodnista: odpływ przez tęczówkę (krypty) tej samej grubości co główny, bo rury nie mają grubości.
43. Droga dźwięku: bez dróg przez powietrze jamy bębenkowej i przez kości czaszki oraz bez wielkości wychylenia strzemiączka.
44. Płyny błędnika: przychłonka narysowana od kanalika ślimaka przez schody bębenka do schodów przedsionka i zbiornika (tekst mówi o swobodnym rozchodzeniu się, kierunek przyjęty umownie); teoria promienista linią przerywaną.
45. Skóra: włókna autonomiczne do splotu żylnego i gruczołów potowych; „w cieple / w zimnie” jako same podpisy; naskórek tylko przez pętle brodawek.

## Następny krok
- Dozwolone rodziny z kolejki skończone (`dane/kolejka.json` ma poza nimi tylko Drogi, Przekroje, Przekroje narządu i Mapę skóry).
