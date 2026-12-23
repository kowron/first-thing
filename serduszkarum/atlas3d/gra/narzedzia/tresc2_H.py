# -*- coding: utf-8 -*-
"""Część H, druga wersja treści („mniej kuleczek, więcej treści”): 20 kart Junqueiry -> 13.
Czyta gra/tresc/{karty16_H,lista16_H}.json, pisze gra/tresc2/{karty_H,lista_H}.json i sprawdza wynik.
python3 -I gra/narzedzia/tresc2_H.py"""
import glob
import json
import os
import re

TU = os.path.dirname(os.path.abspath(__file__))
GRA = os.path.dirname(TU)
KSIAZKA = os.path.join(os.path.dirname(os.path.dirname(GRA)), 'zrodla_dod', 'junqueira.txt')


def czytaj(*sc):
    with open(os.path.join(GRA, *sc), encoding='utf-8') as fh:
        return json.load(fh)


STARE = czytaj('tresc', 'karty16_H.json')
LISTA = czytaj('tresc', 'lista16_H.json')
STARA = {k['id']: k for k in STARE}


def p(*akapity):
    return '\n\n'.join(akapity)


# id nowej karty = id najważniejszej ze scalonych; miejsce, kraina, zr brane ze starej karty o tym id
N = {}


def karta(id_, zast, **pola):
    N['k-16-' + id_] = dict(pola, zast=['k-16-' + z for z in zast])


karta(
    'drogi-zolciowe', ['drogi-zolciowe'],
    t='Drzewo żółci: od kanalika do grubego pnia', la='ductus biliferi', en='Biliary tree', str='368–369, 371',
    kr='Drobne strużki żółci łączą się w coraz szersze koryta, jak gałęzie w pień. Tutaj przewód wątrobowy lewy i prawy '
       'zlewają się we wspólny, do którego niżej dołączy przewód pęcherzykowy.',
    wi=p('Żółć rodzi się w hepatocytach i od razu rusza w drogę. Komórki wlewają do kanalików wodę, a z nią to, z czego składa się żółć: choćby bilirubinę czy kwasy żółciowe. Kanaliki to wąskie rowki między sąsiadami, uszczelnione tak, żeby nic nie uciekało na boki.',
         'Potem płyn wpada do szerszych kanalików Heringa, dalej do przewodów leżących tuż obok płacika i do międzypłacikowych w przestrzeniach wrotnych, a te uchodzą do przewodów coraz wyższego rzędu. Każde spotkanie dwóch strumieni daje szerszy korytarz, więc całość przypomina drzewo: liście tkwią w miąższu, a pień wystaje z wątroby.',
         'Stoisz u nasady tego pnia. Dwa ostatnie konary, przewód wątrobowy lewy i przewód wątrobowy prawy, stapiają się w przewód wątrobowy wspólny. Kawałek dalej od boku dochodzi przewód pęcherzykowy, który biegnie od magazynu żółci. Co powstaje z ich spotkania, zobaczysz tuż za rozwidleniem.',
         'Kierunek łatwo wyczuć. Idąc pod prąd, zbliżasz się do miejsca produkcji i mijasz coraz cieńsze rozgałęzienia. Płynąc z prądem, zmierzasz ku dwunastnicy, gdzie żółć jest potrzebna do trawienia i wchłaniania tłuszczów.'),
    punkty=['hepatocyty → kanaliki → kanaliki Heringa → przewody',
            'przewód wątrobowy lewy + prawy = przewód wątrobowy wspólny',
            'do wspólnego dochodzi przewód pęcherzykowy',
            'im bliżej wyjścia z wątroby, tym grubsza rura'],
    tab=[['Piętro drzewa', 'Gdzie je znajdziesz'],
         ['kanalik żółciowy', 'między hepatocytami'],
         ['kanalik Heringa', 'na obwodzie płacika'],
         ['przewód międzypłacikowy', 'w przestrzeni wrotnej'],
         ['przewody lewy i prawy', 'przy wyjściu z wątroby'],
         ['przewód wątrobowy wspólny', 'tu, gdzie stoisz']],
    swiat='Rozwidlenie w kształcie litery Y: dwie złociste odnogi łączą się w szerszy kanał; po dnie płyną strużki żółci, '
          'a za połączeniem nurt grubieje i przyspiesza.',
    polacz=['k-16-przewody-lacza-sie', 'k-16-przewod-zolciowy'])

karta(
    'przewod-zolciowy', ['przewod-zolciowy', 'przewody-warstwy'],
    t='Przewód żółciowy wspólny i jego mięśnie', la='ductus choledochus', en='Common bile duct', str='368–369',
    kr='Za ujściem przewodu pęcherzykowego idziesz przewodem żółciowym wspólnym prosto do dwunastnicy. Pod nabłonkiem ma skąpą tkankę łączną i cienki płaszcz mięśni gładkich, który przy jelicie wyraźnie grubieje.',
    wi=p('Tu dwie trasy stają się jedną. Z góry płynie przewód wątrobowy wspólny, niosący żółć prosto z wątroby, a z boku wpada przewód pęcherzykowy, łączący szlak z magazynem. Po ich zespoleniu korytarz nosi nazwę przewodu żółciowego wspólnego i prowadzi w dół. Tuż przed światłem dwunastnicy spotka jeszcze główny przewód trzustkowy, więc obie wydzieliny wyjdą razem.',
         'Zajrzyj pod wyściółkę. Najpierw leży tam blaszka właściwa błony śluzowej, głębiej błona podśluzowa, obie raczej cienkie. Całość otacza od zewnątrz niewielka warstwa mięśni gładkich. Tak samo urządzone są przewody wątrobowe i pęcherzykowy, więc ten schemat przyda ci się na całej trasie przez drogi żółciowe.',
         'Mięśniówka nie jest jednak wszędzie jednakowa. Wysoko to ledwie delikatna obręcz, a w miarę schodzenia ku jelitu pęczki stają się coraz mocniejsze. Finał czeka w brodawce dwunastniczej, gdzie włókna tworzą zwieracz regulujący dopływ żółci. Zapamiętaj ten gradient: przy wątrobie cienko, przy jelicie grubo, bo tam trzeba decydować o przepływie.'),
    punkty=['przewód wątrobowy wspólny + pęcherzykowy = żółciowy wspólny',
            'blaszka właściwa i błona podśluzowa dość cienkie',
            'z zewnątrz cienka mięśniówka gładka',
            'mięśni przybywa w stronę dwunastnicy',
            'na końcu zwieracz w brodawce'],
    tab=[['Warstwa', 'Jak wygląda'],
         ['nabłonek', 'jeden rząd cholangiocytów'],
         ['blaszka właściwa i podśluzowa', 'dość cienkie'],
         ['mięśnie gładkie', 'skąpe u góry, grube przy dwunastnicy']],
    swiat='W bocznej ścianie duży otwór przewodu pęcherzykowego z drugą, ciemniejszą strużką; obie mieszają się i płyną '
          'w dół; przez ścianę prześwitują okrężne włókna mięśni, ku dołowi coraz gęstsze.',
    polacz=['k-16-przewod-pecherzykowy', 'k-16-banka', 'k-16-cholangiocyty'])

karta(
    'cholangiocyty', ['cholangiocyty'],
    t='Cholangiocyty: jeden rząd komórek w drogach żółci', la='cholangiocyti', en='Cholangiocytes', str='368–369, 371',
    kr='Drogi żółciowe wyściela pojedyncza warstwa cholangiocytów, komórek sześciennych albo walcowatych, często niskich. Jedynym wyjątkiem są tutaj kanaliki żółciowe: to szpary między hepatocytami, pozbawione własnego nabłonka.',
    wi=p('Przyjrzyj się brukowi pod stopami. To cholangiocyty, komórki nabłonkowe dróg żółciowych. Ustawiają się w jednym rzędzie, a ich wysokość bywa różna: od kostki po niski słupek. W przewodach wątrobowych, pęcherzykowym i żółciowym wspólnym nabłonek opisuje się jako jednowarstwowy walcowaty, a pod nim leży cienka blaszka właściwa.',
         'Takie same komórki, w skromniejszym wydaniu, budują drobne przewodziki ukryte głęboko w wątrobie. Duża rura poza narządem i cienka rurka w jego wnętrzu mają więc bardzo podobną wyściółkę. Różnią się głównie średnicą i tym, co znajdziesz dookoła. Pod mikroskopem mały przewód żółciowy poznasz po równym wianuszku komórek z okrągłymi jądrami.',
         'Dobry chwyt do porównań: w największych przewodach ślinianek nabłonek bywa wielowarstwowy, a drogi żółciowe trzymają się jednego rzędu aż do końca.',
         'A kanaliki? Ich ściankę tworzą błony dwóch sąsiednich hepatocytów, spięte połączeniami zamykającymi, więc osobnej wyściółki tam nie ma. Cholangiocyty pojawiają się dopiero dalej, począwszy od kanalików Heringa. W pęcherzyku ta sama rodzina dostaje dodatkowe zajęcie: wyciąga z żółci wodę.'),
    punkty=['nabłonek jednowarstwowy z cholangiocytów',
            'kształt: sześcienny do walcowatego, nieraz niski',
            'podobne do komórek małych przewodów w wątrobie',
            'kanaliki żółciowe nie mają własnej wyściółki'],
    tab=[['Odcinek', 'Co stanowi wyściółkę'],
         ['kanalik żółciowy', 'błony dwóch hepatocytów'],
         ['kanalik Heringa i przewodziki', 'sześcienne lub walcowate cholangiocyty'],
         ['duże przewody', 'cholangiocyty, zwykle walcowate'],
         ['pęcherzyk', 'walcowate cholangiocyty pobierające wodę']],
    swiat='Równy bruk z jednej warstwy niskich, wielokątnych komórek z okrągłymi jądrami; jedna lekko podświetlona, '
          'z podpisem „cholangiocyt”; bliżej pęcherzyka komórki stają się wyższe.',
    polacz=['k-16-pecherzyk-sciana', 'k-16-hering'])

karta(
    'przewod-pecherzykowy', ['przewod-pecherzykowy'],
    t='Przewód pęcherzykowy: bocznica ze śluzem', la='ductus cysticus', en='Cystic duct', str='368–369, 371',
    kr='Boczna odnoga łącząca główną trasę z magazynem. Tędy żółć skręca do pęcherzyka, gdzie jakiś czas czeka i gęstnieje. W niektórych odcinkach ściany siedzą gruczoły śluzowe.',
    wi=p('Jesteś w łączniku między przewodem wątrobowym wspólnym a pęcherzykiem żółciowym. Ruch odbywa się tu w obie strony, choć nie jednocześnie. Między posiłkami część żółci płynącej z wątroby skręca w tę odnogę i trafia do zbiornika na przechowanie. Po posiłku pęcherzyk się kurczy i zapas, już bardziej skupiony, wraca tym samym korytarzem, a potem spływa ku dwunastnicy.',
         'Ściana przypomina pozostałe większe drogi żółciowe: nabłonek z cholangiocytów, pod nim niezbyt obfita tkanka łączna i cienka mięśniówka. Wyróżnia ją jedno. Miejscami ma gruczoły śluzowe, których ujścia wyglądają jak jasne punkciki. Nie ciągną się równo przez całą długość, tylko zajmują wybrane fragmenty, więc w jednym przekroju je zobaczysz, a w innym nie.',
         'Żeby nie pomylić nazw: ten przewód to tylko dojazd do magazynu i obsługuje wyłącznie pęcherzyk. Droga, która prowadzi stąd aż do jelita, to już inny odcinek. Na schemacie dróg żółciowych szukaj więc krótkiej, bocznej gałązki, którą strzałki mogą biec raz w jedną, raz w drugą stronę.'),
    punkty=['łączy pęcherzyk z przewodem wątrobowym wspólnym',
            'droga do magazynu i z powrotem',
            'w pęcherzyku żółć czeka i się zagęszcza',
            'miejscami gruczoły śluzowe'],
    tab=[['Kiedy', 'Kierunek', 'Jaka żółć'],
         ['między posiłkami', 'do pęcherzyka', 'świeża, wodnista'],
         ['po posiłku', 'z pęcherzyka', 'zagęszczona']],
    swiat='Wąski, kręty korytarz; w ścianie co kilka kroków małe jasne ujścia gruczołów, z których sączy się przezroczysty '
          'śluz; żółć sunie ku jezioru, a po skurczu pęcherzyka zawraca.',
    polacz=['k-16-pecherzyk'])

karta(
    'pecherzyk', ['pecherzyk', 'cck'],
    t='Magazyn na żądanie: 30–50 ml i sygnał CCK', la='vesica biliaris (fellea); cholecystokininum',
    en='Gallbladder and cholecystokinin', str='334, 351, 369–371',
    kr='Gruszka pod wątrobą mieści 30–50 ml zagęszczonej żółci. Kiedy do jelita cienkiego trafiają tłuszcze, hormon CCK '
       'każe jej się skurczyć i porcja płynie do dwunastnicy.',
    wi=p('Pęcherzyk żółciowy to wydrążony woreczek w kształcie gruszki, przyrośnięty do spodu wątroby. Hepatocyty robią '
         'żółć na okrągło, a jelito potrzebuje jej najbardziej wtedy, gdy trawi. Zbiornik godzi te dwa rytmy: przyjmuje '
         'zapas, zagęszcza go, przechowuje i czeka. W małej objętości mieści się dzięki temu dużo składników, bez których '
         'trudno strawić i wchłonąć tłuszcze.',
         'Sygnał do opróżnienia przychodzi z jelita. Tłuszcz z pokarmu pobudza komórki enteroendokrynne (tak zwane komórki '
         'I, obecne między innymi w dwunastnicy), a one uwalniają cholecystokininę, w skrócie CCK. Hormon dociera do '
         'mięśniówki pęcherzyka i wywołuje jej skurcz. Żółć przeciska się przez przewód pęcherzykowy, dalej wspólnym '
         'i ląduje dokładnie tam, gdzie tłuszcz już czeka.',
         'Ten sam hormon nakłania też trzustkę do wyrzutu enzymów, więc obie pomoce trawienne zjawiają się razem. Nazwa '
         'mówi sama za siebie: po grecku chole to żółć, kystis to pęcherz, a kinein znaczy poruszać.'),
    punkty=['gruszka pod wątrobą, 30–50 ml',
            'przyjmuje, zagęszcza, przechowuje, oddaje po posiłku',
            'tłuszcze → komórki I → CCK → skurcz mięśni',
            'CCK pobudza też enzymy trzustki'],
    klin='Niedrożny lub przewlekle zapalny pęcherzyk bywa usuwany. Żółć spływa wtedy z wątroby prosto do jelit, bez '
         'magazynowania i zagęszczania, a podręcznik zalicza to do zmian o kilku poważnych skutkach dla trawienia.',
    swiat='Baniasta komora zwężająca się ku wylotowi, na dnie jezioro ciemnozłotej żółci; ze ścianowych naczyń nadpływają '
          'świecące kropki hormonu, po chwili cała komora się zaciska i jedna fala rusza ku przewodowi.',
    polacz=['k-16-pecherzyk-sciana', 'k-16-zageszczanie', 'k-16-cck-trzustka'])

karta(
    'pecherzyk-sciana', ['pecherzyk-sciana', 'pecherzyk-nablonek'],
    t='Ściana pęcherzyka: fałdy, śluz i mięśnie na krzyż', la='tunicae vesicae felleae',
    en='Layers and mucosa of the gallbladder', str='369–372',
    kr='Mocno pofałdowana śluzówka z walcowatymi cholangiocytami, cienka mięśniówka o włóknach w różnych kierunkach, '
       'a na zewnątrz przydanka lub błona surowicza. Grubej podśluzówki tu nie ma.',
    wi=p('Od środka widać las fałdów. Sterczą najwyżej, gdy zbiornik jest pusty, a w miarę napełniania się prostują. Dają '
         'ogromną powierzchnię styku z żółcią. Pokrywa je nabłonek jednowarstwowy walcowaty, pod którym leży dobrze '
         'ukrwiona blaszka właściwa.',
         'Komórki wyściółki wyspecjalizowały się w wychwytywaniu wody, ale potrafią też coś dać od siebie: wydzielają '
         'śluz. Na egzaminie, pytany o rolę pęcherzyka, wskaż wydzielanie śluzu. Rozcieńczanie żółci odpada, wchłanianie jej w całości też, bo z zawartości znika głównie woda.',
         'Głębiej biegnie cienka błona mięśniowa. Jej pęczki krzyżują się pod różnymi kątami, dlatego skurcz ściska worek '
         'ze wszystkich stron naraz i opróżnianie idzie sprawnie. Zewnętrzna osłona zależy od sąsiedztwa: tam, gdzie '
         'pęcherzyk przylega do wątroby, jest to przydanka z tkanki łącznej, a na wolnej powierzchni błona surowicza. '
         'Na preparacie barwionym HE szukaj od góry palczastych fałdów, niżej pasm mięśni, a na dnie luźnej, jasnej '
         'przydanki.'),
    punkty=['fałdy najlepiej widać w pustym pęcherzyku',
            'nabłonek jednowarstwowy walcowaty i unaczyniona blaszka właściwa',
            'wydziela śluz; nie ma grubej podśluzówki',
            'mięśnie w wielu kierunkach ułatwiają opróżnianie',
            'przydanka od strony wątroby, surowicza na wolnej stronie'],
    tab=[['Warstwa', 'Co ją wyróżnia'],
         ['błona śluzowa', 'fałdy, komórki walcowate, naczynia w blaszce'],
         ['błona mięśniowa', 'cienka, pęczki w różne strony'],
         ['przydanka', 'po stronie przyrośniętej do wątroby'],
         ['błona surowicza', 'na powierzchni odsłoniętej']],
    swiat='Las wysokich, siatkowatych fałdów z drobnymi grudkami śluzu na grzbietach; pod śluzówką prześwituje '
          'skrzyżowana plecionka włókien mięśniowych, a za jedną ścianą majaczy ciemnobrązowy zarys wątroby.',
    polacz=['k-16-pompy-sodowe', 'k-16-pecherzyk'])

karta(
    'zageszczanie', ['zageszczanie', 'kamica'],
    t='Gęstsza żółć i skąd biorą się kamienie', la='concentratio bilis; cholelithiasis',
    en='Bile concentration and gallstones', str='369–370',
    kr='Pęcherzyk odciąga z żółci wodę, więc reszta robi się coraz bardziej stężona. Gdy cholesterolu lub bilirubiny '
       'jest w niej od początku za dużo, z nadmiaru mogą wytrącić się kamienie.',
    wi=p('Woda znika z jeziora dzięki pracy nabłonka. Komórki płacą energią za przenoszenie jonów sodu, a woda rusza za '
         'nimi sama. Że to transport czynny, zdradza komplet cech: wyraźne mitochondria, mikrokosmki i duże odstępy między '
         'sąsiednimi komórkami. Zysk to oszczędność miejsca w magazynie, ale ma on swoją cenę.',
         'Im mniej rozpuszczalnika, tym więcej składników w każdym mililitrze. Zdrowa żółć znosi to dobrze. Kłopot '
         'zaczyna się, gdy już na starcie niesie nadmiar czegoś, co i tak zawsze w niej jest. Wtedy w pęcherzyku albo '
         'w przewodach mogą rosnąć kamienie. Najczęściej cholesterolowe, z przesycenia cholesterolem.',
         'Druga grupa to kamienie barwnikowe, brązowe lub czarne. Sprzyja im zbyt dużo niesprzężonej bilirubiny, co '
         'zdarza się przy długotrwałym rozpadzie erytrocytów, na przykład w anemii sierpowatej. Kamyk porwany przez nurt '
         'może zablokować odpływ, częściej jednak kończy się zapaleniem pęcherzyka, nagłym albo ciągnącym się długo.'),
    punkty=['sód przepompowany, woda płynie za nim',
            'mitochondria, mikrokosmki i szpary świadczą o transporcie czynnym',
            'nadmiar składników i ubytek wody sprzyjają kamicy',
            'częściej zapalenie pęcherzyka niż zatkanie dróg'],
    tab=[['Kamień', 'Skąd się bierze'],
         ['cholesterolowy (najczęstszy)', 'żółć przesycona cholesterolem'],
         ['barwnikowy, brązowy lub czarny', 'dużo niesprzężonej bilirubiny, np. przewlekła hemoliza']],
    klin='Kamica żółciowa (cholelithiasis) grozi zapaleniem pęcherzyka (cholecystitis), ostrym lub przewlekłym, a rzadziej zatkaniem dróg.',
    swiat='Przejrzyste kropelki odrywają się od jeziora i znikają w ścianie, żółć za nimi ciemnieje; w spokojnym kącie '
          'leżą gładkie żółtawe i ciemnobrązowe kamyki, jeden toczy się ku wylotowi i na chwilę go przytyka.',
    polacz=['k-16-pompy-sodowe', 'k-16-bilirubina'])

karta(
    'pompy-sodowe', ['pecherzyk-mikrokosmki', 'pompy-sodowe'],
    t='Silnik komórki: mikrokosmki, mitochondria i pompy Na⁺', la='microvilli; antlia natrii',
    en='Microvilli, mitochondria and sodium pumps', str='369–370',
    kr='Woda wchodzi do komórki od szczytu, przez gęste mikrokosmki. Napęd siedzi po bokach i u podstawy: pompy wyrzucają '
       'sód, a liczne mitochondria dostarczają im energii.',
    wi=p('Z bliska wierzch komórki wygląda jak miękki dywan. To mikrokosmki, palczaste wypustki, które wielokrotnie '
         'powiększają powierzchnię kontaktu z zawartością pęcherzyka i są bramą dla wody. Tuż pod nimi leżą rozsypane '
         'ziarnistości pełne śluzu, a niżej ciemne, liczne mitochondria.',
         'Właściwa siła działa jednak z dala od szczytu. W błonie podstawno-bocznej, czyli na bokach i spodzie komórki, '
         'pracują pompy sodowe, które bez przerwy przesuwają Na⁺ z cytoplazmy na zewnątrz. Każdy taki ruch kosztuje, '
         'stąd tyle mitochondriów. Sód gromadzący się po drugiej stronie pociąga za sobą wodę, która przechodzi już za '
         'darmo, czyli biernie.',
         'To sprytny i częsty w organizmie pomysł: zamiast pompować wodę, przestawia się jony, a ona sama idzie tam, '
         'gdzie zrobiło się ich więcej. Skoro sód stale opuszcza wnętrze, od góry może napływać następna porcja. '
         'Błyski po obu stronach wąwozu to właśnie pompy w akcji.'),
    punkty=['mikrokosmki: wejście dla wody',
            'ziarnistości przy szczycie: śluz',
            'mitochondria: energia',
            'pompy Na⁺ w błonie podstawno-bocznej',
            'woda idzie za sodem biernie'],
    tab=[['Element', 'Gdzie', 'Po co'],
         ['mikrokosmki', 'szczyt', 'pobieranie wody'],
         ['mitochondria', 'cytoplazma', 'paliwo dla pomp'],
         ['pompy Na⁺', 'boki i podstawa', 'wyrzucanie sodu']],
    swiat='Gęsty dywan krótkich paluszków kołysanych prądem, krople wsiąkają między nie; niżej po bokach falujące błony '
          'z mrugającymi niebieskawymi punktami pomp i podłużne czerwonawe mitochondria, jaśniejące w rytmie pracy.',
    polacz=['k-16-przestrzenie-miedzykomorkowe', 'k-16-zageszczanie'])

karta(
    'przestrzenie-miedzykomorkowe', ['przestrzenie-miedzykomorkowe', 'naczynia-blaszki'],
    t='Odpływ wody: szerokie szpary i włośniczki', la='spatia intercellularia; vasa capillaria',
    en='Intercellular spaces and capillaries', str='369–371',
    kr='Komórka oddaje wodę bokami do szerokich szpar między sąsiadkami. Stąd spływa ona w dół, gdzie włośniczki blaszki '
       'właściwej szybko ją zabierają i robią miejsce na następną.',
    wi=p('Stoisz w wąwozie między dwiema komórkami nabłonka. Nieprzypadkowo jest przestronny: to kanał ściekowy dla wody '
         'wyjętej z żółci. Jego brzegi, czyli boczne domeny błony komórkowej, nie są gładkie, tylko głęboko pofałdowane. '
         'Każda zmarszczka to dodatkowe miejsce, przez które płyn może wydostać się na zewnątrz.',
         'Gdy na zdjęciu z mikroskopu elektronowego widzisz w nabłonku tak duże odstępy między komórkami, to znak, że trwa '
         'tędy intensywne przenoszenie płynu. Woda nie zalega w nich długo. Niżej, za błoną podstawną, leży dobrze '
         'ukrwiona blaszka właściwa, a w niej naczynia włosowate, które odprowadzają płyn z krwią. Dzięki szybkiemu '
         'odbiorowi szpary się nie przepełniają i transport może trwać bez przerw.',
         'Całą podróż kropli da się opowiedzieć jednym ciągiem: światło pęcherzyka, mikrokosmki, wnętrze komórki, boczna '
         'szpara, włośniczka, krew. Po drugiej stronie zostaje żółć, w której wody jest coraz mniej.'),
    punkty=['duże odstępy między komórkami to droga wody',
            'pofałdowane boczne błony',
            'włośniczki blaszki właściwej szybko odbierają płyn',
            'światło → komórka → szpara → naczynie'],
    swiat='Szeroki, kręty wąwóz z przejrzystą wodą płynącą w dół między pofałdowanymi ścianami; na dnie, za delikatną błoną, '
          'różowa tkanka i naczynie z krwinkami, do którego strumyk się przesącza.',
    polacz=['k-16-zageszczanie', 'k-16-pompy-sodowe'])

karta(
    'banka', ['banka', 'zwieracz'],
    t='Bańka i zwieracz: brama żółci i soku trzustki',
    la='ampulla hepatopancreatica; musculus sphincter ampullae', en='Hepatopancreatic ampulla and its sphincter',
    str='369',
    kr='Przewód żółciowy wspólny i główny przewód trzustkowy spotykają się w bańce. Pierścień mięśni gładkich decyduje, kiedy mieszanka obu soków wypłynie na brodawce większej do światła dwunastnicy.',
    wi=p('Ta mała komora ma dwa dopływy. Jednym przybywa żółć z wątroby i pęcherzyka, drugim sok z głównego przewodu trzustki. Oba płyny mieszają się jeszcze w środku, zanim trafią do jelita. Wyjście leży na brodawce większej dwunastnicy, zwanej też brodawką Vatera.',
         'Mięśnie, które wyżej tworzyły zaledwie skromną warstewkę, tutaj zebrały się w grubą obręcz. To zwieracz. Działa jak kran: zaciśnięty wstrzymuje płyn, rozluźniony przepuszcza porcję do jelita cienkiego. Żółć nie cieknie więc dalej bez kontroli. Ponieważ pierścień otacza wspólną komorę, ta sama brama dotyczy również wydzieliny trzustki. Po posiłku, gdy pęcherzyk się kurczy, świeża porcja napiera właśnie tędy.',
         'Dobrana z nich para: żółć rozbija tłuszcz na drobne kropelki, a sok trzustkowy dostarcza enzymy, w tym lipazy, które te kropelki rozkładają.',
         'Nie wszystko z trzustki płynie jednak tą drogą. Przewód dodatkowy ma osobne ujście na brodawce mniejszej i omija bańkę razem z jej zwieraczem. Łatwo to przeoczyć, więc zapamiętaj układ: brodawka większa dla wspólnego wyjścia, mniejsza dla przewodu dodatkowego.'),
    punkty=['bańka: przewód żółciowy wspólny + główny trzustkowy',
            'soki mieszają się przed dwunastnicą',
            'zwieracz reguluje przepływ',
            'brodawka większa = brodawka Vatera',
            'przewód dodatkowy: brodawka mniejsza'],
    tab=[['Ujście', 'Co przez nie wypływa'],
         ['brodawka większa (Vatera)', 'żółć i sok z przewodu głównego trzustki'],
         ['brodawka mniejsza', 'sok z przewodu dodatkowego']],
    swiat='Rozszerzona komora, z dwóch otworów płyną złota i jasnoniebieska struga, wirują i łączą się; przy wyjściu gruby '
          'pierścień włókien rytmicznie się rozluźnia i zaciska, przed zamknięciem drży ostrzegawczo.',
    polacz=['k-16-pecherzyk', 'k-16-przewod-trzustkowy'])

karta(
    'przypadek-slinianka', ['przypadek-slinianka'],
    t='Przypadek: suche usta i spuchnięte przyusznice', la='ductus striatus', en='Striated duct – clinical case',
    str='371–372',
    kr='Pacjentce wysycha w ustach, a przyusznice puchną. Biopsja pokazuje zniszczone pęcherzyki i przewody prążkowane. Przez utratę tych przewodów najmocniej ucierpi odzyskiwanie sodu z płynącej śliny.',
    wi=p('Czterdziestoośmiolatka skarży się na swędzące oczy, suchość w ustach, trudności z połykaniem, zanik smaku, chrypkę i zmęczenie. Przyusznice jej nabrzmiały, stawy od dwóch lat bolą coraz mocniej, a w jamie ustnej często pojawiają się owrzodzenia.',
         'W badaniach krwi wychodzą dodatnie przeciwciała przeciwjądrowe (ANA) i czynnik reumatoidalny 70 U/ml, choć norma kończy się przed 60 (oznaczony nefelometrycznie). W wycinku ze ślinianki widać komórki zapalne w tkance łącznej rozdzielającej płaciki oraz uszkodzenie części wydzielniczych i przewodów prążkowanych.',
         'Teraz rozumowanie. Komórki przewodów prążkowanych mają w błonie podstawno-bocznej głębokie fałdy wypełnione mitochondriami, czyli aparat do odbierania elektrolitów z wydzieliny. To one wyciągają sód ze śliny pierwotnej, przez co gotowy płyn jest lekko hipotoniczny. Gdy ten aparat zostaje zniszczony, najbardziej zaburzone jest wchłanianie Na⁺, wyraźnie bardziej niż wody, HCO₃⁻, Cl⁻ czy Ca²⁺.',
         'Sama suchość to osobna sprawa: płynu brakuje przede wszystkim dlatego, że chorują także pęcherzyki, które go wytwarzają.'),
    punkty=['suchość + obrzęk przyusznic + ból stawów',
            'ANA dodatnie, czynnik reumatoidalny podwyższony',
            'uszkodzone pęcherzyki i przewody prążkowane',
            'przewody prążkowane = przede wszystkim Na⁺'],
    tab=[['Uszkodzony element', 'Czego zaczyna brakować'],
         ['pęcherzyki', 'samej wydzieliny'],
         ['przewody prążkowane', 'odzyskiwania Na⁺ ze śliny']],
    klin='Pytanie o skutek zniszczenia przewodów prążkowanych to pytanie o sód.',
    swiat='Odcinek przewodu prążkowanego z przygasłymi prążkami; przy ścianie kilka jasnych komórek zapalnych; kuleczki '
          'sodu płyną dalej, zamiast wsiąkać w ścianę; spokojnie, bez grozy.',
    polacz=['k-16-resorpcja-sodu', 'k-16-przewody-prazkowane'])

karta(
    'przypadek-zoltaczka', ['przypadek-zoltaczka'],
    t='Przypadek: żółtaczka przy zwłókniałej wątrobie', la='icterus', en='Jaundice – clinical case',
    str='367, 372',
    kr='Kobieta pijąca codziennie piwo ma żółte białka oczu, włóknienie i rozbity układ płacików. Najpewniejsze źródło '
       'żółtaczki: hepatocyty nie leżą i nie są zwrócone tak, jak powinny.',
    wi=p('Pięćdziesięciolatka przyznaje lekarzowi, że co dzień wypija sześć piw, a w soboty i niedziele więcej. Ma podwyższoną aktywność aminotransferazy alaninowej (ALT), enzymu, którego wzrost we krwi mówi o uszkodzeniu hepatocytów. Do tego zażółcone twardówki i bilirubinę w surowicy 2,5 mg/dl, przy normie podanej jako 0,3–1,9. W wycinku wątroby jest włóknienie i mocno zniekształcona budowa płacikowa.',
         'Skąd w ogóle bierze się barwnik? Komórki Kupffera rozkładają zużyte erytrocyty i uwalniają bilirubinę, a hepatocyty ją wychwytują. Zdrowa komórka ma przy tym określoną orientację. Jedną powierzchnią patrzy ku krwi i przestrzeni okołozatokowej, a inną tworzy z sąsiadem szczelnie zamknięty kanalik. Barwnik trzeba pobrać z jednej strony, połączyć z kwasem glukuronowym i wypchnąć po drugiej.',
         'Jeśli hepatocyt straci swoje miejsce, ta linia produkcyjna nie prowadzi już tam, gdzie trzeba, i bilirubina zostaje w krwiobiegu. Kusić mogą inne odpowiedzi: żyły środkowe, przestrzenie okołozatokowe, komórki Kupffera albo połączenia zatok. Kluczowe są jednak same hepatocyty, ich położenie i kierunek.'),
    punkty=['bilirubina 2,5 mg/dl i żółte twardówki',
            'włóknienie z zaburzonym układem płacików',
            'hepatocyt musi być dobrze ułożony: krew z jednej strony, kanalik z drugiej',
            'źle zorientowane hepatocyty → żółtaczka'],
    klin='Gdy bilirubina nie powstaje w postaci sprzężonej albo nie trafia prawidłowo do kanalików, pojawia się żółtaczka.',
    swiat='Od środka komórki: kanalik urywa się w pół drogi, złote krople bilirubiny zawracają ku stronie zatoki; za błoną '
          'grube włókniste pasma rozpychają sąsiadów.',
    polacz=['k-16-zoltaczka', 'k-16-zwloknienie', 'k-16-marskosc'])

karta(
    'przypadek-gierke', ['przypadek-gierke'],
    t='Przypadek: von Gierke i uwięziony glikogen', la='morbus von Gierke', en='Von Gierke disease', str='371–372',
    kr='Brak glukozo-6-fosfatazy sprawia, że wątroba nie umie oddać cukru ze swoich zapasów. Dziecko słabo rośnie i ma hipoglikemię, a w hepatocytach piętrzą się ziarna glikogenu.',
    wi=p('Zdrowy hepatocyt działa jak spiżarnia. Po jedzeniu zabiera glukozę z krwi i skleja ją w długie łańcuchy glikogenu, widoczne jako ciemne ziarenka. Między posiłkami rozbiera zapas i oddaje cukier, żeby jego stężenie we krwi nie spadło. Potrafi też budować glukozę od nowa, między innymi z aminokwasów.',
         'W chorobie von Gierkego brakuje glukozo-6-fosfatazy. Ten enzym wykonuje ostatni krok przed wypuszczeniem cukru: odcina resztę fosforanową od glukozo-6-fosforanu. Dopóki fosforan tkwi w cząsteczce, nie może ona opuścić komórki. Obie drogi, rozbiórka zapasu i produkcja od zera, kończą się na tym samym etapie, więc obie zawodzą. Zapas można uzupełniać, ale nie da się go porządnie wydać, i z postępem choroby spiżarnia pęka w szwach.',
         'Obraz u małego dziecka to powiększone wątroba i nerki, zaburzony rozwój, zahamowany wzrost i niski cukier we krwi. Na pytanie, co gromadzi się w hepatocytach, odpowiadasz: ziarna glikogenu, a nie chylomikrony, mitochondria, ziarna zymogenu czy rybosomy.'),
    punkty=['niedobór glukozo-6-fosfatazy',
            'duża wątroba i nerki, zahamowany wzrost',
            'hipoglikemia',
            'w hepatocytach gromadzi się glikogen'],
    klin='Choroba von Gierkego: hipoglikemia obok przepełnionych glikogenem hepatocytów, bo zapasu nie da się zamienić '
         'w wolną glukozę.',
    swiat='Obok zwykłych rozetek glikogenu wznosi się hałda ziaren, która rośnie i spycha inne organella; maskotka może '
          'przez nią brnąć jak przez basen z kulkami.',
    polacz=['k-16-glikogen'])

# nowe fakty z książki, których dotąd nie było na liście
NOWE_FAKTY = [
    ('351', 2, 'pecherzyk', 'Bez składników żółci tłuszcze źle się trawią i wchłaniają; wątroba ją robi, a pęcherzyk trzyma i zagęszcza.',
     'wstęp rozdziału 16'),
    ('334', 2, 'pecherzyk', 'CCK z komórek I jelita cienkiego kurczy pęcherzyk i pobudza trzustkę do wydzielania enzymów.',
     'tabela komórek dokrewnych przewodu pokarmowego'),
    ('367', 2, 'przypadek-zoltaczka',
     'Żółtaczka pojawia się, gdy sprzężona bilirubina nie powstaje albo źle trafia do kanalików.',
     'tekst: wątroba, siateczka gładka hepatocytów'),
]

# ---------------- złożenie ----------------
nowe_id = {stare: nid for nid, d in N.items() for stare in d['zast']}

inne_zast = {}  # stare id z innych części -> nowe (jeśli ich tresc2 już jest)
for sc in sorted(glob.glob(os.path.join(GRA, 'tresc2', 'karty_*.json'))):
    if os.path.basename(sc) == 'karty_H.json':
        continue
    try:
        for k in json.load(open(sc, encoding='utf-8')):
            for z in k.get('zast', []):
                inne_zast[z] = k['id']
    except (ValueError, OSError):
        print('uwaga: nie czytam', sc)


def przemapuj(i):
    return nowe_id.get(i, inne_zast.get(i, i))


KARTY = []
for s in STARE:
    if s['zr'] == 'B':
        KARTY.append(s)
        continue
    if s['id'] not in N:
        continue
    d = N[s['id']]
    k = {'id': s['id'], 'zr': s['zr'], 'kraina': s['kraina'], 'miejsce': s['miejsce']}
    for pole in ('t', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin', 'str', 'preparat', 'polacz', 'swiat', 'zast'):
        if pole in d:
            k[pole] = d[pole]
    pol = []
    for i in k.get('polacz', []):
        j = przemapuj(i)
        if j != k['id'] and j not in pol:
            pol.append(j)
    k['polacz'] = pol
    KARTY.append(k)

lista = []
for r in LISTA:
    r = dict(r)
    if r['karta']:
        r['karta'] = przemapuj(r['karta'])
    lista.append(r)
for n, (strona, waga, kid, fakt, gdzie) in enumerate(NOWE_FAKTY, len(LISTA) + 1):
    lista.append(dict(id='J16-H%03d' % n, str=strona, fakt=fakt, waga=waga, karta='k-16-' + kid, gdzie=gdzie))

os.makedirs(os.path.join(GRA, 'tresc2'), exist_ok=True)
for nazwa, dane in (('karty_H.json', KARTY), ('lista_H.json', lista)):
    with open(os.path.join(GRA, 'tresc2', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)

# ---------------- sprawdzian ----------------
bledy = []
J = [k for k in KARTY if k['zr'] == 'J']
stare_J = [k['id'] for k in STARE if k['zr'] == 'J']
wszystkie_zast = [z for k in J for z in k['zast']]
for i in stare_J:
    if wszystkie_zast.count(i) != 1:
        bledy.append('stara karta %s w zast %d razy' % (i, wszystkie_zast.count(i)))
for i in set(wszystkie_zast) - set(stare_J):
    bledy.append('zast wskazuje nieznaną kartę ' + i)
for k in J:
    if k['id'] not in k['zast']:
        bledy.append('%s: id spoza własnego zast' % k['id'])
    for z in k['zast']:
        if STARA[z]['kraina'] != k['kraina']:
            bledy.append('%s scala inną krainę: %s' % (k['id'], z))
if [k for k in KARTY if k['zr'] == 'B'] != [k for k in STARE if k['zr'] == 'B']:
    bledy.append('karty B zmienione')


def slowa(t):
    return len([w for w in t.split() if re.search(r'\w', w)])


for k in J:
    a, b, c = slowa(k['kr']), slowa(k['wi']), len(k['punkty'])
    ak = len(k['wi'].split('\n\n'))
    if not 25 <= a <= 45:
        bledy.append('%s kr %d słów' % (k['id'], a))
    if not 130 <= b <= 260:
        bledy.append('%s wi %d słów' % (k['id'], b))
    if not 3 <= c <= 6:
        bledy.append('%s punkty %d' % (k['id'], c))
    if not 2 <= ak <= 4:
        bledy.append('%s akapity %d' % (k['id'], ak))
    if 'tab' in k and len({len(w) for w in k['tab']}) != 1:
        bledy.append('%s: nierówne wiersze tabeli' % k['id'])
if len({k['t'] for k in KARTY}) != len(KARTY):
    bledy.append('powtórzone tytuły')

# przypisanie faktów; karty z innych części: stare id albo nowe z ich tresc2
obce = set(inne_zast.values())
for sc in glob.glob(os.path.join(GRA, 'tresc', 'karty*.json')):
    if os.path.basename(sc) != 'karty16_H.json':
        obce |= {k['id'] for k in json.load(open(sc, encoding='utf-8'))}
wlasne = {k['id'] for k in KARTY}
for r in lista:
    if r['karta'] is None:
        if r['waga'] < 3:
            bledy.append('fakt %s wagi %d bez karty' % (r['id'], r['waga']))
    elif r['karta'] not in wlasne and r['karta'] not in obce:
        bledy.append('fakt %s -> brak karty %s' % (r['id'], r['karta']))
for k in J:
    if not any(r['karta'] == k['id'] for r in lista):
        bledy.append('%s bez faktu na liście' % k['id'])
brak_pol = sorted({i for k in J for i in k['polacz'] if i not in wlasne and i not in obce})


def norm(t):
    t = t.lower().replace('­', '').replace('-\n', '')
    return re.findall(r'[a-ząćęłńóśźż0-9]+', t)


ks = norm(open(KSIAZKA, encoding='utf-8', errors='replace').read())
NG = 6
grams = {tuple(ks[i:i + NG]) for i in range(len(ks) - NG + 1)}


def teksty_karty(k):
    for pole in ('t', 'kr', 'wi', 'klin', 'swiat'):
        if k.get(pole):
            for kaw in k[pole].split('\n\n'):
                yield pole, kaw
    for x in k.get('punkty', []):
        yield 'punkty', x
    if k.get('tab'):
        yield 'tab', ' '.join(' '.join(w) for w in k['tab'])


kopie = []
teksty = [(k['id'], pole, t) for k in J for pole, t in teksty_karty(k)]
teksty += [(r['id'], 'fakt', r['fakt']) for r in lista]
for i_, pole, t in teksty:
    w = norm(t)
    for i in range(len(w) - NG + 1):
        if tuple(w[i:i + NG]) in grams:
            kopie.append((i_, pole, ' '.join(w[i:i + NG])))

STOP = set('który która które którego której których także czyli tylko przez przed między przy bardzo więc oraz jest '
           'jako jeśli dzięki dlatego tutaj jednak tych tego tej temu jego jej ich się nie ale lub albo gdy tam tym '
           'sam sama samo same coraz może mogą ma mają jak już też wtedy dalej potem niej nim niż pod nad bez dla'.split())


def rdzenie(k):
    t = ' '.join(x for p_, x in teksty_karty(k) if p_ != 'swiat')
    return {w[:5] for w in norm(t) if len(w) > 3 and w not in STOP}


R = {k['id']: rdzenie(k) for k in KARTY}
pary = []
ids = [k['id'] for k in KARTY]
for a in range(len(ids)):
    for b in range(a + 1, len(ids)):
        A, B = R[ids[a]], R[ids[b]]
        pary.append((len(A & B) / len(A | B), len(A & B) / min(len(A), len(B)), ids[a], ids[b]))
pary.sort(reverse=True)
for j_, _, a, b in pary:
    if j_ > 0.40:
        bledy.append('za podobne (%.0f%%): %s / %s' % (100 * j_, a, b))

wagi = {x: (sum(r['waga'] == x for r in lista), sum(r['waga'] == x and bool(r['karta']) for r in lista)) for x in (1, 2, 3)}
kr_, wi_ = [slowa(k['kr']) for k in J], [slowa(k['wi']) for k in J]
print('karty: %d (J %d z %d, -%.0f%%; B %d)' % (len(KARTY), len(J), len(stare_J), 100 * (1 - len(J) / len(stare_J)),
                                                len(KARTY) - len(J)))
print('fakty: %d; (waga: wszystkie, z kartą) %s' % (len(lista), wagi))
print('kr min/śr/max: %d/%d/%d | wi min/śr/max: %d/%d/%d' % (min(kr_), round(sum(kr_) / len(kr_)), max(kr_),
                                                            min(wi_), round(sum(wi_) / len(wi_)), max(wi_)))
stare_slowa = sum(slowa(k['kr']) + slowa(k.get('wi', '')) for k in STARE if k['zr'] == 'J')
nowe_slowa = sum(slowa(k['kr']) + slowa(k['wi']) for k in J)
print('słowa kr+wi J: było %d, jest %d; punkty %d, tabele %d' % (stare_slowa, nowe_slowa, sum(len(k['punkty']) for k in J),
                                                               sum('tab' in k for k in J)))
print('podobieństwo max (Jaccard): %.0f%% %s / %s; 3 kolejne: %s' % (100 * pary[0][0], pary[0][2], pary[0][3],
                                                                     [round(100 * x[0]) for x in pary[1:4]]))
jj = [x for x in pary if x[2].startswith('k-') and x[3].startswith('k-')]
m = max(jj, key=lambda x: x[1])
print('największa część wspólna krótszej karty (J-J): %.0f%% %s / %s' % (100 * m[1], m[2], m[3]))
print('ciągi %d słów wspólne z książką: %d' % (NG, len(kopie)))
for x in kopie:
    print('   ', x)
print('polacz bez celu:', brak_pol)
cudze = [r['karta'] for r in lista if r['karta'] and r['karta'] not in wlasne]
print('fakty w kartach innych części: %d (w tym na id spoza ich nowego zapisu: %d) | mapowań z innych tresc2: %d' % (
    len(cudze), sum(c not in set(inne_zast.values()) for c in cudze), len(inne_zast)))
print('BŁĘDY:', len(bledy))
for b in bledy:
    print('   ', b)
