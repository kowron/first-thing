# -*- coding: utf-8 -*-
"""Karty części H (drogi żółciowe, pęcherzyk, pytania; Junqueira rozdz. 16, s. 368–372). Tekst własnymi słowami.
Id = znaczniki czekające w krainach wątroby/dróg żółciowych; trzy karty-przypadki i pięć tabliczek z Bochenka są nowe
(miejsce.u / miejsce.s mówią, gdzie je postawić).
J(id, kraina, swiat, typ, opis, t, la, en, str, kr, wi, obraz, poz=None, **pola); B(id, kraina, swiat, typ, opis, t, la, en, str, kr, poz=None)."""

K = []


def J(id, kraina, swiat_id, typ, opis, t, la, en, str_, kr, wi, obraz, poz=None, **pola):
    m = dict(typ=typ, opis=opis, swiat=swiat_id)
    if poz:
        m.update(poz)
    k = dict(id=id, zr='J', kraina=kraina, miejsce=m, t=t, la=la, en=en, kr=kr, wi=wi, str=str_, swiat=obraz)
    k.update(pola)
    K.append(k)


def B(id, kraina, swiat_id, typ, opis, t, la, en, str_, kr, poz=None):
    m = dict(typ=typ, opis=opis, swiat=swiat_id)
    if poz:
        m.update(poz)
    K.append(dict(id=id, zr='B', kraina=kraina, miejsce=m, t=t, la=la, en=en, kr=kr, str=str_))


WW, ZL, PP, PE, NB, BR, HE, PR = ('przewod-watrobowy', 'przewod-zolciowy', 'przewod-pecherzykowy', 'pecherzyk',
                                  'nablonek-pecherzyka', 'brodawka', 'hepatocyt', 'przewod-prazkowany')

# ================= DROGI ŻÓŁCIOWE =================
B('b-przewod-watrobowy', WW, 'zolc', 'wejscie', 'Przewód wątrobowy wspólny, odcinek dolny', 'Przewód wątrobowy wspólny – gdzie jesteś',
  'ductus hepaticus communis', 'Common hepatic duct', 'III 323–324',
  'Biegnie w więzadle wątrobno-dwunastniczym, po przednio-bocznej stronie żyły wrotnej.', poz=dict(u=.80))

J('k-16-drogi-zolciowe', WW, 'zolc', 'sciana', 'Połączenie prawego i lewego przewodu w przewód wspólny',
  'Drzewo dróg żółciowych', 'ductus biliferi', 'Biliary tree', '368–369',
  'Żółć z hepatocytów płynie coraz grubszymi przewodami. Z prawego i lewego wątrobowego powstaje wspólny, który niżej spotyka przewód pęcherzykowy.',
  'Wyobraź sobie drzewo, którego liśćmi są hepatocyty. Od nich żółć spływa do kanalików żółciowych, dalej do drobnych przewodów i do przewodów coraz wyższego rzędu. Gałęzie stopniowo się łączą, więc korytarz robi się szerszy. Prawy i lewy przewód wątrobowy zlewają się w przewód wątrobowy wspólny, ten, w którym stoisz. Niżej dołączy przewód pęcherzykowy, idący z pęcherzyka. Od tego miejsca droga nazywa się przewodem żółciowym wspólnym i prowadzi do dwunastnicy. Idąc pod prąd, zmierzasz do miąższu, a z prądem dotrzesz do jelita.',
  'Rozwidlenie w kształcie litery Y: dwie złociste odnogi łączą się w szerszy kanał; z obu stron płynie po dnie strużka żółci, a za połączeniem nurt grubieje i przyspiesza.',
  poz=dict(u=.62), polacz=['k-16-przewody-lacza-sie', 'k-16-przewod-zolciowy'])

B('b-przewod-zolciowy', ZL, 'zolc', 'wejscie', 'Górny odcinek przewodu żółciowego wspólnego', 'Przewód żółciowy wspólny – gdzie jesteś',
  'ductus choledochus', 'Bile duct', 'III 324–325',
  'Biegnie za częścią górną dwunastnicy, dalej w bruździe między głową trzustki a częścią zstępującą (często w miąższu trzustki), a na końcu przebija ścianę tej części.', poz=dict(u=.93))

J('k-16-przewod-zolciowy', ZL, 'zolc', 'sciana', 'Tuż poniżej ujścia przewodu pęcherzykowego',
  'Przewód żółciowy wspólny', 'ductus choledochus', 'Common bile duct', '368–369',
  'Tu przewód wątrobowy wspólny zlał się z pęcherzykowym. Od tego miejsca idziesz przewodem żółciowym wspólnym prosto do dwunastnicy.',
  'To ostatni odcinek wspólnej drogi żółci. Powstaje z dwóch źródeł: przewodu wątrobowego wspólnego, który przynosi żółć z wątroby, i przewodu pęcherzykowego, który łączy go z magazynem. Stąd korytarz prowadzi w dół, do dwunastnicy. Tuż przed jej światłem spotyka główny przewód trzustkowy w małym zbiorniku, bańce wątrobowo-trzustkowej, dzięki czemu obie wydzieliny wychodzą jednym ujściem. Ściana jest tu zbudowana jak w pozostałych większych przewodach: nabłonek z cholangiocytów, pod nim cienka tkanka łączna, a na zewnątrz niewiele mięśni, które ku dołowi stopniowo grubieją.',
  'W bocznej ścianie duży otwór przewodu pęcherzykowego, z którego wpływa druga, ciemniejsza strużka; obie mieszają się i płyną razem w dół, ku dwunastnicy.',
  poz=dict(u=.80), polacz=['k-16-przewod-pecherzykowy', 'k-16-banka'])

J('k-16-cholangiocyty', ZL, 'zolc', 'komorka', 'Ściana przewodu z bliska',
  'Cholangiocyty: wyściółka dróg żółci', 'cholangiocyti', 'Cholangiocytes', '368–369, 371',
  'Ściany wyściela jedna warstwa cholangiocytów, komórek sześciennych lub niskich walcowatych. Taką wyściółkę mają wszystkie drogi żółciowe poza kanalikami.',
  'Popatrz z bliska na ścianę. To jedna warstwa cholangiocytów, komórek nabłonkowych dróg żółciowych. W przewodach wątrobowych, pęcherzykowym i żółciowym wspólnym nabłonek jest jednowarstwowy: komórki są walcowate, nieraz niskie, a bywają i sześcienne. Są podobne do komórek małych przewodów żółciowych w głębi wątroby. Wyjątkiem są kanaliki żółciowe: to wąskie szpary między hepatocytami i własnej ściany z nabłonka nie mają. Krewniaków tych komórek spotkasz w pęcherzyku, gdzie mają dodatkowe zadanie: odciągają z żółci wodę.',
  'Równy bruk z jednej warstwy niskich, wielokątnych komórek z okrągłymi jądrami; jedna lekko podświetlona, z podpisem „cholangiocyt”; bliżej pęcherzyka komórki stają się wyższe.',
  poz=dict(u=.56), polacz=['k-16-pecherzyk-nablonek', 'k-16-hering'])

J('k-16-przewody-warstwy', ZL, 'zolc', 'warstwa', 'Dolny odcinek przewodu, ściana z cieniami mięśni',
  'Co kryje się pod wyściółką', 'tunicae ductus biliferi', 'Layers of the bile duct wall', '368–369',
  'Pod nabłonkiem leży cienka blaszka właściwa i błona podśluzowa, dalej cienka mięśniówka. Im bliżej dwunastnicy, tym mięśni więcej.',
  'Ściana przewodu żółciowego jest skromna. Pod cholangiocytami znajduje się cienka blaszka właściwa, a pod nią równie cienka błona podśluzowa. Całość obejmuje niewielka warstwa mięśni gładkich. Nie jest ona wszędzie jednakowa: w pobliżu dwunastnicy pęczki grubieją, a na samym końcu, w brodawce dwunastniczej, układają się w zwieracz. Dzięki niemu żółć nie płynie do jelita bez kontroli. W przewodzie pęcherzykowym, czyli w bocznej odnodze do magazynu, ściana miejscami ma dodatkowo gruczoły śluzowe.',
  'Ściana lekko prześwieca: pod komórkami majaczą okrężne włókna mięśni, rzadkie i cienkie u góry, a ku dołowi coraz grubsze i gęstsze, jak narastające obręcze.',
  poz=dict(u=.32), polacz=['k-16-zwieracz', 'k-16-cholangiocyty'])

J('k-16-przewod-pecherzykowy', PP, 'pecherzyk', 'sciana', 'W kręciej części przewodu pęcherzykowego',
  'Przewód pęcherzykowy: droga do magazynu', 'ductus cysticus', 'Cystic duct', '368–369, 371',
  'Boczna odnoga do magazynu: tędy żółć płynie do pęcherzyka, gdzie czeka i gęstnieje. Miejscami w ścianie tkwią gruczoły śluzowe.',
  'Przewód pęcherzykowy łączy pęcherzyk żółciowy z przewodem wątrobowym wspólnym. Tędy żółć trafia do magazynu, który przechowuje ją tymczasowo i zagęszcza, aż przyjdzie pora posiłku. Wyściela go, podobnie jak inne drogi żółciowe, nabłonek z cholangiocytów ułożony na cienkiej blaszce właściwej, a na zewnątrz leży trochę mięśniówki gładkiej. Charakterystyczne są tu gruczoły śluzowe, obecne w niektórych odcinkach. Gdy pęcherzyk się skurczy, żółć wraca tym korytarzem i płynie dalej przewodem żółciowym wspólnym w stronę dwunastnicy.',
  'Wąski, kręty korytarz; w ścianie co kilka kroków małe jasne ujścia gruczołów, z których sączy się przezroczysty śluz; żółć sunie w stronę jeziora, a po skurczu pęcherzyka zawraca.',
  poz=dict(u=.60), polacz=['k-16-pecherzyk'])

B('b-przewod-pecherzykowy', PP, 'pecherzyk', 'wejscie', 'Na początku przewodu pęcherzykowego, od strony przewodu wspólnego',
  'Przewód pęcherzykowy – gdzie jesteś', 'ductus cysticus', 'Cystic duct', 'III 329–330',
  'Prowadzi od szyjki pęcherzyka do przewodu wątrobowego, zwykle łącząc się z jego prawą stroną.', poz=dict(u=.88))

# ================= PĘCHERZYK ŻÓŁCIOWY =================
B('b-pecherzyk-zolciowy', PE, 'pecherzyk', 'wejscie', 'Przy brzegu jeziora żółci', 'Pęcherzyk żółciowy – gdzie jesteś',
  'vesica fellea', 'Gallbladder', 'III 325–326',
  'Leży na dolnej powierzchni wątroby, między płatem prawym a czworobocznym, a jego dno wystaje spod brzegu wątroby.', poz=dict(u=.80))

J('k-16-pecherzyk', PE, 'pecherzyk', 'zachylek', 'Wnętrze zbiornika nad jeziorem żółci',
  'Pęcherzyk żółciowy: magazyn jak gruszka', 'vesica biliaris (fellea)', 'Gallbladder', '369–370',
  'Jesteś w gruszkowatym magazynie pod wątrobą. Mieści 30–50 ml zagęszczonej żółci i oddaje ją po posiłku do dwunastnicy.',
  'Pęcherzyk żółciowy to pusty w środku narząd w kształcie gruszki, przytwierdzony do dolnej powierzchni wątroby. Łączy trzy zadania: przyjmuje żółć, zagęszcza ją i przechowuje, a po posiłku wypycha do dwunastnicy. Mieści od 30 do 50 ml skoncentrowanego płynu. Dzięki takiemu magazynowi jelito może dostać większą porcję żółci akurat wtedy, gdy pojawia się jedzenie, choć hepatocyty wytwarzają ją bez przerwy. Rozejrzyj się: jezioro na dole to właśnie zapas, a otaczające cię ściany pracują nad jego zagęszczaniem i później nad opróżnianiem.',
  'Duża, baniasta komora zwężająca się ku wylotowi, jak wnętrze gruszki; na dnie spokojne jezioro gęstej, ciemnozłotej żółci; ściany lekko się rozciągają, gdy przybywa płynu.',
  poz=dict(u=.70), polacz=['k-16-pecherzyk-sciana', 'k-16-zageszczanie', 'k-16-cck'])

J('k-16-pecherzyk-sciana', PE, 'pecherzyk', 'warstwa', 'Ściana z prześwitującą plecionką mięśni',
  'Trzy warstwy ściany', 'tunicae vesicae felleae', 'Layers of the gallbladder wall', '369–370, 372',
  'Ściana to pofałdowana śluzówka, cienka mięśniówka z włóknami w wielu kierunkach i z zewnątrz przydanka lub błona surowicza. Grubej podśluzówki brak.',
  'Idąc od środka: błona śluzowa z jednowarstwowym nabłonkiem walcowatym i blaszką właściwą, dalej cienka błona mięśniowa, a na wierzchu przydanka albo błona surowicza. Mięśnie tworzą pęczki biegnące w różne strony, więc gdy się kurczą, ściskają zbiornik z każdej strony i łatwiej go opróżnić. Na zewnątrz jest różnie: tam, gdzie pęcherzyk styka się z wątrobą, okrywa go przydanka, czyli tkanka łączna, a na odsłoniętej powierzchni błona surowicza. Na preparacie barwionym HE od góry widać mocno pofałdowaną śluzówkę, niżej pasma mięśni, a najniżej luźną przydankę.',
  'Pod śluzówką prześwituje skrzyżowana plecionka włókien mięśniowych; przy skurczu całe sklepienie równo się zaciska; po jednej stronie za ścianą majaczy ciemnobrązowy zarys wątroby.',
  poz=dict(u=.55), polacz=['k-16-pecherzyk-nablonek', 'k-16-cck'])

J('k-16-pecherzyk-nablonek', PE, 'pecherzyk', 'sciana', 'Wysokie, siatkowate fałdy',
  'Fałdy i komórki, które odciągają wodę', 'tunica mucosa vesicae felleae', 'Gallbladder mucosa', '369–372',
  'Śluzówka marszczy się w liczne fałdy, szczególnie gdy pęcherzyk jest pusty. Walcowate komórki zabierają wodę i wydzielają też śluz.',
  'Ściany pęcherzyka nie są gładkie: błona śluzowa układa się w liczne fałdy, najlepiej widoczne przy pustym zbiorniku. Pokrywa je nabłonek jednowarstwowy walcowaty z cholangiocytów, a pod nim leży dobrze unaczyniona blaszka właściwa. Fałdy dają wielką powierzchnię, co jest ważne, bo komórki zajmują się głównie pobieraniem wody. W mikroskopie elektronowym widać na ich szczytach mikrokosmki i rozsiane ziarnistości ze śluzem. Zapamiętaj więc dwie rzeczy: pęcherzyk wydziela śluz, a żółci nie rozcieńcza, tylko przeciwnie, zagęszcza.',
  'Las wysokich, siatkowatych fałdów; w pustej części stoją ostro, a gdy jezioro się napełnia, rozprostowują się; na grzbietach połyskują drobne jasne grudki śluzu.',
  poz=dict(u=.40), polacz=['k-16-pecherzyk-mikrokosmki', 'k-16-cholangiocyty'])

J('k-16-zageszczanie', PE, 'pecherzyk', 'sciana', 'Tam, gdzie z jeziora odpływają kropelki wody',
  'Jak zagęścić żółć', 'concentratio bilis', 'Concentration of bile', '369–370',
  'Ściana wyciąga z żółci wodę: komórki pompują sód, a woda przechodzi za nim biernie. W magazynie zostaje płyn coraz gęstszy.',
  'To sztuczka w dwóch krokach. Najpierw komórki nabłonka pompują jony sodu przez swoją błonę podstawno-boczną, co kosztuje energię. Potem woda z żółci przechodzi za jonami biernie. Nie trzeba więc pompować samej wody: wystarczy przenosić sód. Zdradzają to cechy komórek: wyraźne mitochondria, mikrokosmki na szczycie i szerokie szpary między sąsiadkami. W efekcie żółć zmniejsza objętość, a jej składniki robią się coraz bardziej skupione. Wciśnij się z wodą między komórki, a zobaczysz całą drogę z bliska, od powierzchni aż do naczyń.',
  'Przejrzyste, chłodne kropelki odrywają się od jeziora, płyną ku ścianie i znikają między komórkami; żółć za nimi powoli ciemnieje i gęstnieje; przy ścianie migają drobne błyski pomp.',
  poz=dict(u=.28), polacz=['k-16-pompy-sodowe', 'k-16-przestrzenie-miedzykomorkowe', 'k-16-kamica'])

J('k-16-cck', PE, 'pecherzyk', 'sciana', 'Naczynia ściany niosące sygnał z jelita',
  'CCK: sygnał „ściśnij się”', 'cholecystokininum', 'Cholecystokinin', '369, 371',
  'Tłuszcz w jelicie sprawia, że komórki enteroendokrynne uwalniają CCK. Hormon kurczy mięśniówkę pęcherzyka i żółć rusza do dwunastnicy.',
  'Pęcherzyk nie opróżnia się sam z siebie. Gdy w jelicie cienkim pojawiają się tłuszcze z pokarmu, tamtejsze komórki enteroendokrynne, także w dwunastnicy, uwalniają cholecystokininę. Hormon wywołuje skurcz błony mięśniowej i zapas żółci płynie przewodem żółciowym wspólnym do dwunastnicy, czyli tam, gdzie tłuszcz właśnie czeka. A gdy pęcherzyk trzeba usunąć, bo jest niedrożny lub przewlekle zapalny? Żółć spływa wtedy prosto z wątroby do jelit, bez magazynowania i zagęszczania. Skutki takiej zmiany dla trawienia Junqueira ocenia jako poważne.',
  'Ze ścianowych naczyń nadpływają świecące kropki hormonu; po chwili cała komora zaciska się, a jezioro żółci jedną falą rusza w stronę przewodu i może porwać maskotkę ze sobą.',
  poz=dict(u=.16), polacz=['k-16-pecherzyk', 'k-16-cck-trzustka'])

J('k-16-kamica', PE, 'pecherzyk', 'zachylek', 'Spokojny kąt jeziora z kamykami',
  'W klinice: kamienie żółciowe', 'cholelithiasis', 'Gallstones', '370',
  'Gdy żółć ma za dużo cholesterolu lub barwnika, a woda ucieka, mogą powstać kamienie. Zatykają przewody albo wywołują zapalenie pęcherzyka.',
  'Pęcherzyk wyciąga z żółci wodę, a to sprzyja powstawaniu kamieni: w nim samym albo w przewodach żółciowych. Zwykle dzieje się tak w żółci, która i tak ma już nadmiar swoich normalnych składników. Najczęstsze są kamienie cholesterolowe, powstające z przesycenia żółci cholesterolem. Brązowe i czarne kamienie barwnikowe (pigmentowe) tworzą się, gdy jest w niej za dużo niesprzężonej bilirubiny, na przykład przy przewlekłym rozpadzie krwinek, jak w anemii sierpowatej. Taki kamyk potrafi zatkać odpływ żółci, ale częściej kończy się na zapaleniu pęcherzyka, ostrym albo przewlekłym.',
  'W spokojnym kącie jeziora leżą gładkie żółtawe i ciemnobrązowe kamyki; jeden toczy się ku wylotowi, na chwilę zatyka przejście i wraca; nic nie boli i nie krwawi.',
  poz=dict(u=.08), klin='Kamica (cholelithiasis): najczęściej kamienie cholesterolowe, też barwnikowe (pigmentowe); grozi niedrożnością dróg żółciowych i zapaleniem pęcherzyka (cholecystitis).',
  polacz=['k-16-zageszczanie', 'k-16-bilirubina'])

# ================= MIĘDZY KOMÓRKAMI NABŁONKA =================
J('k-16-pecherzyk-mikrokosmki', NB, 'nablonek', 'komorka', 'Szczyty komórek tuż przy wejściu w szczelinę',
  'Szczyt komórki: mikrokosmki', 'microvilli', 'Microvilli', '369–370',
  'Szczyt każdej komórki pęcherzyka porasta gęsta szczoteczka mikrokosmków. Tędy woda z żółci wnika do środka.',
  'Oto wierzch komórki nabłonka pęcherzyka w powiększeniu. Pokrywają go mikrokosmki, drobne palczaste wypustki, które bardzo powiększają powierzchnię zetknięcia z żółcią. Przez nie komórka pobiera wodę. Dalej woda idzie bokami, do przestrzeni między komórkami, a stamtąd do naczyń. Przy szczycie leżą też rozrzucone ziarnistości wydzielnicze ze śluzem. Na zdjęciu z transmisyjnego mikroskopu elektronowego wypustki sterczą gęsto jak włoski, a pod nimi ciemnieją liczne mitochondria. Schodź dalej w dół, wąską drogą pomiędzy sąsiadkami.',
  'Gęsty, miękki dywan krótkich paluszków kołysanych prądem; kropelki wody wsiąkają między nie w komórki; nad nimi złota żółć, pod nimi ciemne podłużne mitochondria.',
  poz=dict(s=9), polacz=['k-16-pompy-sodowe'])

J('k-16-pompy-sodowe', NB, 'nablonek', 'komorka', 'Boczne błony pełne pomp, mitochondria za ścianą',
  'Pompy sodowe i ich elektrownie', 'antlia natrii; mitochondria', 'Sodium pumps and mitochondria', '369–370',
  'W błonach po bokach i u spodu komórek pracują pompy sodowe. Liczne mitochondria dają im energię i tak rusza transport wody.',
  'Błona podstawno-boczna, czyli boki i podstawa komórki, ma pompy jonów sodu. Przesuwają one sód z komórki na zewnątrz, do przestrzeni między komórkami. Ta praca kosztuje, dlatego komórki pęcherzyka mają wyraźne, liczne mitochondria dostarczające energii. Kiedy sód gromadzi się po drugiej stronie błony, woda podąża za nim sama, już bez wydatku energii. W ten sposób pęcherzyk zagęszcza żółć, mimo że żadnej pompy do samej wody nie potrzebuje. Błyski po bokach wąwozu to właśnie pracujące pompy.',
  'Po obu stronach wąwozu falujące, pofałdowane błony; na nich w rytmie migają niebieskawe punkty pomp; za błonami prześwitują podłużne czerwonawe mitochondria, rozjaśniające się przy każdym cyklu.',
  poz=dict(s=27), polacz=['k-16-przestrzenie-miedzykomorkowe', 'k-16-zageszczanie'])

J('k-16-przestrzenie-miedzykomorkowe', NB, 'nablonek', 'warstwa', 'Środek szczeliny między dwiema komórkami',
  'Szerokie szpary między komórkami', 'spatia intercellularia', 'Intercellular spaces', '369–370',
  'Woda wychodzi z boków komórek do szerokich szpar między nimi. Stąd płynie do naczyń, a żółć w pęcherzyku gęstnieje.',
  'Stoisz w przesmyku między dwiema komórkami nabłonka. Jest wyraźnie szeroki, bo płynie nim woda wyciągnięta z żółci. Komórki pobierają ją od strony szczytu przez mikrokosmki, a oddają wzdłuż mocno pofałdowanych boków, czyli domen podstawno-bocznych błony. Fałdy powiększają powierzchnię, więc przepływ jest wydajny. Takie duże przestrzenie są jedną z oznak, po których widać, że nabłonek intensywnie przenosi wodę. W dole czeka blaszka właściwa, a w niej drobne naczynia, które ten płyn odbiorą.',
  'Szeroki, kręty wąwóz z przejrzystą wodą płynącą w dół; ściany to pofałdowane błony sąsiednich komórek; strumyki łączą się i niosą maskotkę w stronę dna.',
  poz=dict(s=44), polacz=['k-16-naczynia-blaszki'])

J('k-16-naczynia-blaszki', NB, 'nablonek', 'warstwa', 'Dno szczeliny, błona podstawna i naczynie',
  'Włośniczki zabierają wodę', 'vasa capillaria laminae propriae', 'Capillaries of the lamina propria', '370–371',
  'Pod nabłonkiem, w blaszce właściwej, czekają włośniczki. Szybko odbierają wodę ze szpar i robią miejsce na kolejną porcję.',
  'Ostatni przystanek wody odciągniętej z żółci to naczynia włosowate blaszki właściwej, tuż pod nabłonkiem. Przejmują ją z przestrzeni między komórkami i szybko wynoszą dalej. Dzięki temu szpary nie zapełniają się płynem i transport może trwać bez przerwy. Podłoże pęcherzyka jest dobrze unaczynione, więc droga do krwi jest krótka. Cały tor wygląda więc tak: żółć, mikrokosmki, wnętrze komórki, boczna szpara i włośniczka. Pompy sodowe są tu silnikiem, a naczynia odpływem.',
  'Na dnie szczeliny, za delikatną błoną z włóknami, różowa tkanka i szerokie naczynie z płynącymi krwinkami; woda ze szpary przesącza się do niego i odpływa z prądem.',
  poz=dict(s=64), polacz=['k-16-zageszczanie'])

# ================= BRODAWKA I BAŃKA =================
B('b-banka', BR, 'zolc', 'wejscie', 'U wejścia do bańki od strony przewodu', 'Uchyłek (bańka) Vatera – gdzie jesteś',
  'ampulla hepatopancreatica (diverticulum Vateri)', 'Hepatopancreatic ampulla', 'III 325',
  'Tkwi w tylno-przyśrodkowej ścianie części zstępującej dwunastnicy, tuż przed ujściem na brodawce większej.')

J('k-16-banka', BR, 'zolc', 'zachylek', 'Zbiornik z dwoma ujściami, przed zwieraczem',
  'Bańka wątrobowo-trzustkowa', 'ampulla hepatopancreatica', 'Hepatopancreatic ampulla', '369',
  'Tu spotykają się żółć i sok trzustkowy. Mieszają się w bańce i razem wypływają do dwunastnicy na brodawce większej.',
  'Do tego małego zbiornika uchodzą dwa przewody: żółciowy wspólny, niosący żółć z wątroby i pęcherzyka, oraz główny trzustkowy. Obie ciecze mieszają się jeszcze w środku, zanim trafią do światła jelita. Wyjściem jest brodawka większa dwunastnicy, zwana też brodawką Vatera. Trzustka ma również drugi przewód, dodatkowy: otwiera się on osobno, na brodawce mniejszej, i bańkę omija. Para, która tu się spotyka, przyda się w jelicie: żółć rozbija tłuszcz na drobne krople, a sok trzustkowy dostarcza enzymy, w tym lipazy.',
  'Rozszerzona komora o pofałdowanych ściankach; z dwóch otworów płyną różne strugi, złota i jasnoniebieska, wirują, łączą się i razem suną ku ujściu.',
  polacz=['k-16-zwieracz', 'k-16-przewod-trzustkowy'])

J('k-16-zwieracz', BR, 'zolc', 'zwieracz', 'Spokojne miejsce przy pierścieniu zwieracza (nie w samym przejściu)',
  'Zwieracz: bramka dla żółci', 'musculus sphincter ampullae hepatopancreaticae', 'Sphincter of the ampulla', '369',
  'Ten pierścień mięśni w brodawce dwunastniczej to zwieracz. Reguluje, kiedy i jak żółć dopływa do jelita cienkiego.',
  'Cienka mięśniówka dróg żółciowych im bliżej dwunastnicy, tym jest grubsza, a na końcu, w brodawce, tworzy zwieracz. Ten pierścień decyduje, kiedy żółć dostanie się do jelita cienkiego. Zwieracz obejmuje bańkę wątrobowo-trzustkową, więc bramka dotyczy też soku z trzustki, który wpływa do tej samej komory. Po posiłku, gdy pęcherzyk kurczy się pod wpływem cholecystokininy, porcja żółci napiera właśnie tędy. Za pierścieniem jest już światło dwunastnicy. Popatrz, jak na przemian się rozluźnia i zaciska: to ta sama mięśniówka, którą mijałeś wyżej, tylko tutaj zebrana w grubą obręcz.',
  'Gruby pierścień z gładkich włókien wokół ujścia: rytmicznie się rozluźnia, przez otwór wytryska porcja żółci z sokiem, potem zaciska się znowu; przed zamknięciem drży ostrzegawczo.',
  polacz=['k-16-banka', 'k-16-cck'])

# ================= PRZYPADKI KLINICZNE (s. 372) =================
J('k-16-przypadek-slinianka', PR, 'gr-przyuszny', 'sciana', 'Przewód prążkowany przyusznicy, między prążkami a resorpcją',
  'Przypadek: zniszczone przewody prążkowane', 'ductus striatus', 'Striated duct – clinical case', '372',
  'Suchość w ustach i spuchnięte przyusznice. W biopsji uszkodzone pęcherzyki i przewody prążkowane: najbardziej ucierpi odzyskiwanie sodu.',
  'Czterdziestoośmioletnia kobieta ma świąd oczu, suchość w ustach, kłopoty z połykaniem, utratę smaku, chrypkę i zmęczenie. Przyusznice jej puchną, od dwóch lat coraz bardziej bolą stawy, często miewa owrzodzenia w ustach. W badaniach: dodatnie przeciwciała przeciwjądrowe i czynnik reumatoidalny 70 U/ml przy normie poniżej 60. Biopsja przyusznicy pokazuje nacieki zapalne w tkance łącznej między płacikami oraz uszkodzone komórki pęcherzyków i przewodów prążkowanych. Skoro te przewody wyłapują sód ze śliny, to po ich zniszczeniu najbardziej ucierpi właśnie wchłanianie Na⁺. Woda, wodorowęglany, chlorki i wapń ucierpią w mniejszym stopniu.',
  'Odcinek przewodu prążkowanego z przygasłymi prążkami; przy ścianie kilka jasnych komórek zapalnych; kuleczki sodu przepływają dalej zamiast wsiąkać w ścianę; spokojnie, bez grozy.',
  poz=dict(u=.52), klin='Gdy choroba niszczy przewody prążkowane przyusznicy, najbardziej zaburzone jest wchłanianie Na⁺.',
  polacz=['k-16-resorpcja-sodu', 'k-16-przewody-prazkowane'])

J('k-16-przypadek-zoltaczka', HE, 'hepatocyt', 'komorka', 'Błona przy kanaliku, z cofającą się bilirubiną',
  'Przypadek: komórki w złym ustawieniu', 'icterus', 'Jaundice – clinical case', '372',
  'Kobieta pijąca codziennie alkohol, ze zwłóknieniem i rozbitymi płacikami, ma żółtaczkę. Przyczyna: hepatocyty nie leżą i nie są ustawione tak, jak trzeba.',
  'Pięćdziesięcioletnia kobieta przyznaje się do sześciu piw dziennie, a w weekendy jeszcze więcej. Ma podwyższoną aminotransferazę alaninową, zażółcone twardówki i bilirubinę 2,5 mg/dl (podręcznik podaje normę 0,3–1,9). Biopsja ujawnia zwłóknienie i mocno zaburzony układ płacików. Skąd żółtaczka? Hepatocyt ma dwie strony: jedną ku krwi w zatoce, drugą ku kanalikowi żółciowemu. Jeśli komórki tracą właściwe miejsce i orientację, ten porządek się sypie i bilirubina nie trafia tam, gdzie powinna. Dlatego winne są tu hepatocyty, a nie żyły środkowe, przestrzenie okołozatokowe, komórki Kupffera czy połączenia zatok.',
  'Od środka komórki: kanalik urywa się w pół drogi, złote krople bilirubiny zawracają ku stronie zatoki; za błoną widać grube, włókniste pasma rozpychające sąsiadów.',
  poz=dict(s=47), klin='Zwłóknienie z zaburzoną budową płacików i żółtaczka: kluczowe jest złe położenie lub ustawienie hepatocytów.',
  polacz=['k-16-zoltaczka', 'k-16-zwloknienie', 'k-16-marskosc'])

J('k-16-przypadek-gierke', HE, 'hepatocyt', 'komorka', 'Góra ziaren glikogenu obok zwykłych rozetek',
  'Przypadek: choroba von Gierkego', 'morbus von Gierke', 'Von Gierke disease', '372',
  'Brakuje glukozo-6-fosfatazy: dziecko ma dużą wątrobę, słabo rośnie, spada mu cukier. W hepatocytach piętrzą się ziarna glikogenu.',
  'Zdrowy hepatocyt odkłada glukozę jako ziarna glikogenu i oddaje ją, gdy ciało jej potrzebuje. W chorobie von Gierkego brakuje enzymu, glukozo-6-fosfatazy, i ta wymiana się psuje. Z postępem choroby w komórkach zbiera się coraz więcej ziaren glikogenu, a we krwi cukru jest za mało. U dziecka powiększają się wątroba i nerki, rozwój jest zaburzony, a wzrost zahamowany. Chylomikrony, mitochondria, ziarna zymogenu ani rybosomy się tu nie gromadzą.',
  'Obok zwykłych rozetek glikogenu wznosi się hałda ziaren, która stale rośnie i spycha inne organella; maskotka może przez nią brnąć jak przez basen z kulkami.',
  poz=dict(s=20), klin='Choroba von Gierkego (niedobór glukozo-6-fosfatazy): powiększona wątroba i nerki, zahamowany wzrost, hipoglikemia, nadmiar glikogenu w hepatocytach.',
  polacz=['k-16-glikogen'])
