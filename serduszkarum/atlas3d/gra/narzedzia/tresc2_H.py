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
    t='Drzewo żółciowe: od szpary w miąższu do pnia', la='ductus biliferi', en='Biliary tree', str='361–364, 366, 368–369',
    kr='Żółć płynie najpierw kanalikami bez własnej ściany (szparami między hepatocytami), potem kanalikami Heringa i '
       'przewodami międzypłacikowymi. Lewy i prawy przewód wątrobowy łączą się tutaj we wspólny.',
    wi=p('Kanalik żółciowy to rowek w błonach dwóch sąsiednich hepatocytów (komórek wątroby), uszczelniony obwódkami '
         'zamykającymi (połączeniami ścisłymi). Płyn biegnie nim od środka płacika ku obwodowi, czyli pod prąd krwi, która '
         'zatokami (szerokimi włośniczkami wątroby) spływa do żyły środkowej.',
         'Przy brzegu płacika szpary uchodzą do kanalików Heringa, pierwszego odcinka z prawdziwą ścianą z komórek. Dalej '
         'idą przewody w tkance łącznej wokół płacika, a potem międzypłacikowe: w każdej przestrzeni wrotnej leżą jeden lub '
         'dwa, obok gałęzi żyły wrotnej i tętnicy wątrobowej (to triada). Od strony szkiełka poznasz je po pierścieniu '
         'sześciennych albo walcowatych komórek i wyraźnej łącznotkankowej pochewce.',
         'Coraz większe drogi scalają się w przewód wątrobowy prawy i lewy. Ich połączenie daje przewód wątrobowy wspólny, '
         'pień całego zbieżnego drzewa, w którym właśnie stoisz. Niżej dołącza przewód pęcherzykowy z pęcherzyka i od tego '
         'miejsca droga nazywa się przewodem żółciowym wspólnym.'),
    punkty=['Kanalik – bez nabłonka, uszczelniony obwódkami zamykającymi',
            'Kanalik Heringa – pierwsze cholangiocyty, sześcienne',
            'Triada – przewód, gałąź żyły wrotnej, gałąź tętnicy',
            'Kierunek – od środka płacika na obwód, przeciwnie do krwi',
            'Prawy i lewy – zlewają się w wątrobowy wspólny'],
    tab=[['Piętro drzewa', 'Co tworzy ścianę'],
         ['kanalik żółciowy', 'błony dwóch hepatocytów'],
         ['kanalik Heringa', 'cholangiocyty sześcienne'],
         ['przewód międzypłacikowy', 'nabłonek sześcienny lub walcowaty, pochewka łączna'],
         ['przewody pozawątrobowe', 'nabłonek walcowaty, pod nim tkanka łączna i mięśnie']],
    swiat='Rozwidlenie w kształcie litery Y: dwie złociste odnogi łączą się w szerszy kanał; po dnie płyną strużki żółci, '
          'a za połączeniem nurt grubieje i przyspiesza.',
    polacz=['k-16-przewody-lacza-sie', 'k-16-przewod-zolciowy', 'k-16-cholangiocyty'])

karta(
    'przewod-zolciowy', ['przewod-zolciowy', 'przewody-warstwy'],
    t='Przewód żółciowy wspólny: warstwy i mięśnie', la='ductus choledochus', en='Common bile duct', str='368–369',
    kr='Powstaje z przewodu wątrobowego wspólnego i pęcherzykowego. Pod nabłonkiem walcowatym leżą cienkie blaszka '
       'właściwa i błona podśluzowa, a skąpa mięśniówka gładka grubieje ku dwunastnicy i w brodawce tworzy zwieracz.',
    wi=p('Tu dwa strumienie schodzą się w jeden. Z góry przewód wątrobowy wspólny niesie żółć prosto z wątroby, z boku '
         'dochodzi przewód pęcherzykowy z magazynu. Tym samym korytarzem idzie więc do jelita i żółć świeża, i ta '
         'zagęszczona, wyrzucana po posiłku. Na końcu droga wchodzi w bańkę wątrobowo-trzustkową przy dwunastnicy.',
         'Licząc od światła, przekrój ściany wygląda tak: jeden rząd walcowatych cholangiocytów, blaszka właściwa '
         '(luźna tkanka łączna tuż pod nabłonkiem), błona podśluzowa i mięśnie gładkie. Wszystko pod nabłonkiem jest '
         'skromne. Przewody wątrobowe i pęcherzykowy zbudowane są według tego samego planu.',
         'Zmienia się głównie mięśniówka. Wysoko włókien jest mało, ku dwunastnicy pęczki robią się coraz grubsze, a w '
         'brodawce dwunastniczej układają się w zwieracz (pierścień zamykający ujście). To on, a nie sam długi przewód, '
         'rozstrzyga, kiedy żółć trafi do jelita cienkiego. Gdybyś szukał w preparacie miejsca blisko jelita, poznasz je '
         'po wyraźnie grubszym płaszczu mięśniowym.'),
    punkty=['Początek – wątrobowy wspólny plus pęcherzykowy',
            'Nabłonek – jednowarstwowy walcowaty z cholangiocytów',
            'Pod nim – cienka blaszka właściwa i podśluzówka',
            'Mięśnie – coraz grubsze ku dwunastnicy',
            'Zwieracz w brodawce – steruje dopływem żółci'],
    tab=[['Miejsce', 'Mięśniówka gładka'],
         ['bliżej wątroby', 'cienka, skąpa'],
         ['bliżej dwunastnicy', 'grubsze pęczki'],
         ['brodawka dwunastnicza', 'zwieracz']],
    swiat='W bocznej ścianie duży otwór przewodu pęcherzykowego z drugą, ciemniejszą strużką; obie mieszają się i płyną '
          'w dół; przez ścianę prześwitują okrężne włókna mięśni, ku dołowi coraz gęstsze.',
    polacz=['k-16-przewod-pecherzykowy', 'k-16-banka', 'k-16-cholangiocyty'])

karta(
    'cholangiocyty', ['cholangiocyty'],
    t='Cholangiocyty: komórki, które wyściełają żółć', la='cholangiocyti', en='Cholangiocytes', str='361, 364, 366, 368–369, 371',
    kr='Cholangiocyty to komórki nabłonka dróg żółciowych, sześcienne lub walcowate, w jednej warstwie. Wyściełają '
       'wszystko od kanalików Heringa w dół; kanalik żółciowy ich nie ma, bo tworzą go błony hepatocytów.',
    wi=p('Kształt zależy od piętra: w kanalikach Heringa komórki są sześcienne, w przewodach międzypłacikowych sześcienne '
         'lub walcowate, w dużych drogach poza wątrobą walcowate, nieraz niskie. Te z zewnątrz wątroby przypominają '
         'krewniaków z drobnych przewodów w miąższu, więc w mikroskopie łączy je jeden obraz: równy rząd jąder wokół '
         'światła.',
         'Od hepatocytu odróżnisz je łatwo. Hepatocyt to wielka, wielościenna komórka z dużym, okrągłym jądrem pośrodku i '
         'kwasochłonną (różową w HE) cytoplazmą pełną mitochondriów; żółć produkuje. Cholangiocyt jest mniejszy, tworzy '
         'rurę i prowadzi płyn, a w pęcherzyku dodatkowo wyciąga z niego wodę.',
         'Dwie rzeczy egzaminacyjne. Między cholangiocytami kanalików Heringa, przy przestrzeniach wrotnych, siedzą komórki '
         'progenitorowe (rezerwa do odnowy), z których mogą powstać zarówno nowe hepatocyty, jak i nowe cholangiocyty. A '
         'w klinice: większość złośliwych nowotworów wątroby wywodzi się właśnie z hepatocytów albo z cholangiocytów.'),
    punkty=['Jedna warstwa – sześcienne lub walcowate',
            'Zaczynają się – w kanalikach Heringa',
            'Kanalik żółciowy – bez nich, tylko błony hepatocytów',
            'Kanaliki Heringa – komórki progenitorowe dla obu typów',
            'Nowotwory wątroby – z hepatocytów lub cholangiocytów'],
    tab=[['Cecha', 'Cholangiocyt', 'Hepatocyt'],
         ['wielkość i kształt', 'mały, sześcienny lub walcowaty', 'duży, wielościenny'],
         ['co robi', 'ściana przewodów', 'produkcja i wydzielanie żółci'],
         ['jądro', 'w rzędzie wokół światła', 'duże, w środku, często dwa']],
    swiat='Równy bruk z jednej warstwy niskich, wielokątnych komórek z okrągłymi jądrami; jedna lekko podświetlona, '
          'z podpisem „cholangiocyt”; bliżej pęcherzyka komórki stają się wyższe.',
    polacz=['k-16-pecherzyk-sciana', 'k-16-hering', 'k-16-drogi-zolciowe'])

karta(
    'przewod-pecherzykowy', ['przewod-pecherzykowy'],
    t='Przewód pęcherzykowy: dwukierunkowa bocznica', la='ductus cysticus', en='Cystic duct', str='368–369, 371',
    kr='Łączy pęcherzyk z przewodem wątrobowym wspólnym. Tędy żółć wpływa do magazynu, a po skurczu pęcherzyka wypływa '
       'z powrotem. Wyściela go nabłonek walcowaty z cholangiocytów, a miejscami w ścianie są gruczoły śluzowe.',
    wi=p('Wątroba wytwarza żółć bez przerwy, a jelito potrzebuje jej najbardziej, gdy dotrze tam tłusty posiłek. Ta '
         'bocznica rozwiązuje problem: kieruje zapas do pęcherzyka, gdzie płyn czasowo czeka i gęstnieje. Gdy komórki '
         'jelita wypuszczą cholecystokininę (CCK) i mięśnie pęcherzyka się skurczą, ta sama droga wyprowadza zawartość '
         'do przewodu żółciowego wspólnego.',
         'Plan ściany jest taki jak w innych dużych drogach żółciowych: jednowarstwowy nabłonek walcowaty, pod nim dość '
         'cienkie blaszka właściwa i błona podśluzowa, a od zewnątrz niewielka warstwa mięśni gładkich.',
         'Wyróżnikiem są gruczoły śluzowe, obecne w części odcinków. Śluz to lepki żel z mucyn (dużych glikoprotein, które '
         'wiążą wodę). Jeśli kamień zablokuje tę bocznicę, pęcherzyk nie może normalnie przyjmować ani oddawać żółci; '
         'niedrożność i stan zapalny to powody, dla których narząd czasem trzeba usunąć.'),
    punkty=['Łączy – pęcherzyk z wątrobowym wspólnym',
            'Ruch – do magazynu i po posiłku z powrotem',
            'Nabłonek – walcowaty z cholangiocytów',
            'Gruczoły śluzowe – w niektórych odcinkach',
            'Mięśniówka gładka – cienka, na zewnątrz'],
    tab=[['Cecha', 'Przewód pęcherzykowy', 'Przewód żółciowy wspólny'],
         ['nabłonek', 'walcowaty', 'walcowaty'],
         ['gruczoły śluzowe', 'w niektórych odcinkach', 'podręcznik ich nie wymienia'],
         ['mięśniówka', 'cienka', 'grubieje ku dwunastnicy']],
    swiat='Wąski, kręty korytarz; w ścianie co kilka kroków małe jasne ujścia gruczołów, z których sączy się przezroczysty '
          'śluz; żółć sunie w stronę jeziora, a po skurczu pęcherzyka zawraca.',
    polacz=['k-16-pecherzyk', 'k-16-przewod-zolciowy'])

karta(
    'pecherzyk', ['pecherzyk', 'cck'],
    t='Pęcherzyk i CCK: od tłuszczu do skurczu', la='vesica biliaris (fellea); cholecystokininum',
    en='Gallbladder and cholecystokinin', str='334, 351, 369–371',
    kr='Magazyn w kształcie gruszki, pod wątrobą, mieści 30–50 ml zagęszczonej żółci. Tłuszcz w jelicie cienkim pobudza '
       'komórki I do wydzielenia cholecystokininy (CCK), ta kurczy mięśniówkę i żółć płynie do dwunastnicy.',
    wi=p('Pęcherzyk to pusty w środku worek przytwierdzony do spodu wątroby. Przyjmuje, przechowuje i zagęszcza żółć, a '
         'po posiłku ją oddaje. Dzięki temu jelito dostaje skoncentrowaną porcję akurat wtedy, gdy trzeba rozbić tłuszcz '
         'na drobne krople (emulgacja) i go wchłonąć.',
         'Łańcuch opróżniania: tłuszcz z pokarmu dociera do dwunastnicy, komórki I (enteroendokrynne, czyli wydzielające '
         'hormony w nabłonku jelita) uwalniają CCK do krwi, mięśniówka gładka pęcherzyka się kurczy, a żółć rusza '
         'przewodem pęcherzykowym i żółciowym wspólnym do jelita. Ten sam hormon każe trzustce wypuszczać enzymy i hamuje '
         'wydzielanie kwasu w żołądku.',
         'Nie myl CCK z sekretyną z komórek S: ta zamawia głównie wodę i wodorowęglany (HCO3⁻). Gdy pęcherzyk jest '
         'niedrożny albo przewlekle zapalny, usuwa się go; żółć spływa wtedy z wątroby prosto do jelit, bez magazynowania '
         'i zagęszczania. Junqueira ocenia następstwa dla trawienia jako poważne.'),
    punkty=['Pojemność – 30–50 ml zagęszczonej żółci',
            'Bodziec – tłuszcz pokarmowy w jelicie cienkim',
            'CCK z komórek I – skurcz pęcherzyka i enzymy trzustki',
            'Sekretyna z komórek S – woda i wodorowęglany',
            'Po usunięciu – żółć płynie prosto do jelit'],
    tab=[['Hormon i komórka', 'Pobudza', 'Hamuje'],
         ['CCK, komórki I', 'skurcz pęcherzyka, enzymy trzustkowe', 'kwas żołądkowy'],
         ['sekretyna, komórki S', 'woda i HCO3⁻ w trzustce i pęcherzyku', 'kwas żołądkowy i opróżnianie żołądka']],
    swiat='Baniasta komora zwężająca się ku wylotowi, na dnie jezioro ciemnozłotej żółci; ze ścianowych naczyń nadpływają '
          'świecące kropki hormonu i cała komora zaciska się, a jezioro jedną falą rusza ku przewodowi.',
    polacz=['k-16-pecherzyk-sciana', 'k-16-zageszczanie', 'k-16-cck-trzustka'])

karta(
    'pecherzyk-sciana', ['pecherzyk-sciana', 'pecherzyk-nablonek'],
    t='Ściana pęcherzyka w HE: fałdy bez podśluzówki', la='tunicae vesicae felleae',
    en='Gallbladder wall and mucosa', str='369–372',
    kr='Od środka: pofałdowana śluzówka z nabłonkiem walcowatym i mocno unaczynioną blaszką właściwą, cienka mięśniówka '
       'z pęczkami w wielu kierunkach, na zewnątrz przydanka lub błona surowicza. Grubej błony podśluzowej brak.',
    wi=p('Preparat barwiony HE zaczynasz od góry. Widać liczne, wysokie fałdy, szczególnie wyraźne przy pustym pęcherzyku; '
         'przy napełnianiu prostują się. Pokrywa je jeden rząd walcowatych cholangiocytów, wyspecjalizowanych w '
         'pobieraniu wody. Pod nimi leży typowa blaszka właściwa z gęstą siecią naczyń. Duże pole powierzchni i bliskość '
         'krwi to przepis na szybkie zagęszczanie.',
         'Niżej jest cienka błona mięśniowa. Jej pęczki przecinają się w różnych kierunkach, więc skurcz ściska worek ze '
         'wszystkich stron i łatwiej go opróżnić. Osobnej, grubej podśluzówki, znanej z jelit, tu nie znajdziesz.',
         'Zewnętrzna okrywa zależy od sąsiada. Gdzie narząd przylega do wątroby, ma przydankę (luźną tkankę łączną), a '
         'na wolnej powierzchni błonę surowiczą z mezotelium, więc surowicza nie obejmuje go w całości. Przy szczytach '
         'komórek widać też rozsiane ziarnistości ze śluzem: pęcherzyk śluz wydziela, a żółci nie rozcieńcza.'),
    punkty=['Fałdy – najwyraźniejsze w pustym pęcherzyku',
            'Nabłonek – jednowarstwowy walcowaty, pobiera wodę',
            'Mięśnie – pęczki w różnych kierunkach',
            'Przydanka przy wątrobie, surowicza na wolnej stronie',
            'Bez grubej podśluzówki; komórki wydzielają śluz'],
    tab=[['Warstwa', 'Po czym poznać'],
         ['śluzówka', 'fałdy, walcowaty nabłonek, naczynia w blaszce'],
         ['mięśniówka', 'cienka, włókna w wielu kierunkach'],
         ['przydanka', 'od strony wątroby, tkanka łączna'],
         ['surowicza', 'od strony wolnej, z mezotelium']],
    swiat='Las wysokich, siatkowatych fałdów z drobnymi grudkami śluzu na grzbietach; pod śluzówką prześwituje '
          'skrzyżowana plecionka włókien mięśniowych, a po jednej stronie ciemnobrązowy zarys wątroby.',
    polacz=['k-16-pompy-sodowe', 'k-16-zageszczanie', 'k-16-cholangiocyty'])

karta(
    'zageszczanie', ['zageszczanie', 'kamica'],
    t='Gęsta żółć i dwa rodzaje kamieni', la='concentratio bilis; cholelithiasis',
    en='Bile concentration and gallstones', str='364–365, 369–370',
    kr='Usuwanie wody zagęszcza cholesterol i bilirubinę. Gdy któregoś jest za dużo, powstają kamienie: cholesterolowe, '
       'najczęstsze, albo brązowe i czarne (barwnikowe) z niesprzężonej bilirubiny, typowe dla przewlekłej hemolizy.',
    wi=p('Nabłonek najpierw pompuje sód na zewnątrz komórki, przez błonę od spodu i boków, a woda z żółci idzie potem '
         'za nim sama. Mitochondria, mikrokosmki i szerokie szpary między komórkami zdradzają ten czynny transport. Po '
         'nim zostaje mniej płynu z tymi samymi składnikami: kwasami i solami żółciowymi, fosfolipidami, cholesterolem i '
         'bilirubiną.',
         'Stąd ryzyko kamicy (cholelithiasis), czyli kamieni w pęcherzyku lub w drogach żółciowych. Zagrożona jest zwykle '
         'żółć, która już wcześniej ma nadmiar któregoś ze swoich prawidłowych składników. Cholesterol sam w wodzie się '
         'nie rozpuszcza; w roztworze trzymają go sole żółciowe i fosfolipidy. Gdy jest go zbyt dużo, wytrąca się i '
         'rośnie kamień cholesterolowy.',
         'Kamienie barwnikowe (pigmentowe) biorą się z bilirubiny niesprzężonej, czyli bez przyłączonego kwasu '
         'glukuronowego, słabo rozpuszczalnej. Przy stałym rozpadzie krwinek, jak w anemii sierpowatej, hemu do '
         'przerobienia jest bardzo dużo.',
         'Kamień może zamknąć drogę żółci, ale częściej kończy się to zapaleniem pęcherzyka (cholecystitis), ostrym albo '
         'przewlekłym.'),
    punkty=['Cholesterolowe – najczęstsze, z przesycenia żółci',
            'Barwnikowe – brązowe lub czarne, niesprzężona bilirubina',
            'Hemoliza – np. anemia sierpowata',
            'Powikłania – niedrożność i zapalenie pęcherzyka',
            'Miejsce – pęcherzyk albo drogi żółciowe'],
    tab=[['Rodzaj kamienia', 'Skąd się bierze'],
         ['cholesterolowy', 'za dużo cholesterolu w żółci'],
         ['barwnikowy (brązowy, czarny)', 'za dużo niesprzężonej bilirubiny']],
    swiat='Przejrzyste kropelki odrywają się od jeziora i znikają w ścianie, żółć za nimi ciemnieje; w spokojnym kącie '
          'leżą gładkie żółtawe i ciemnobrązowe kamyki, jeden toczy się ku wylotowi i wraca.',
    polacz=['k-16-pompy-sodowe', 'k-16-bilirubina', 'k-16-pecherzyk'])

karta(
    'pompy-sodowe', ['pecherzyk-mikrokosmki', 'pompy-sodowe'],
    t='Nabłonek pęcherzyka w TEM: pompa i szczoteczka', la='microvilli; antlia natrii',
    en='Microvilli and sodium pumps', str='369–370',
    kr='W mikroskopie elektronowym komórka ma na szczycie mikrokosmki, a w cytoplazmie liczne mitochondria. Pompy Na⁺ '
       'w błonie podstawno-bocznej wyrzucają sód za cenę ATP, a woda z żółci idzie za nim biernie.',
    wi=p('Przyłóż lupę elektronową (TEM, powiększenie około 5600×). Na szczycie sterczą mikrokosmki, palczaste '
         'uwypuklenia błony, które bardzo zwiększają powierzchnię styku z żółcią; przez nie komórka pobiera wodę. W '
         'cytoplazmie leżą wyraźne, liczne mitochondria, a u góry rozsiane ziarnistości śluzowe.',
         'Silnik siedzi po bokach i od spodu, w błonie podstawno-bocznej. To pompa sodowa (Na⁺/K⁺-ATPaza): rozkłada ATP, '
         'wyrzuca Na⁺ do szpary między komórkami i wciąga K⁺. Ubytek sodu w środku uzupełnia się z żółci przez błonę '
         'szczytową.',
         'Nagromadzony na zewnątrz sód podnosi tam stężenie (ciśnienie osmotyczne), więc woda przechodzi za nim sama. '
         'Żadna pompa nie przenosi samej wody. Skoro płacisz energią za jony, potrzebujesz mitochondriów: stąd ich tak '
         'dużo w komórkach, które wchłaniają płyn. Te błyski po bokach wąwozu to właśnie pracujące pompy.'),
    punkty=['Mikrokosmki – większa powierzchnia pobierania wody',
            'Pompy Na⁺ – w błonie podstawno-bocznej',
            'Mitochondria – dostarczają ATP do pompowania',
            'Woda – bez własnej pompy, idzie za sodem',
            'Przy szczycie – ziarnistości ze śluzem'],
    tab=[['Element komórki', 'Rola w zagęszczaniu'],
         ['mikrokosmki na szczycie', 'pobieranie wody z żółci'],
         ['pompa sodowa w bocznej błonie', 'czynne usuwanie Na⁺'],
         ['mitochondria', 'ATP dla pompy']],
    swiat='Gęsty dywan krótkich paluszków kołysanych prądem, krople wsiąkają między nie; niżej po bokach falujące błony '
          'z migającymi niebieskawymi punktami pomp, a za nimi podłużne czerwonawe mitochondria.',
    polacz=['k-16-przestrzenie-miedzykomorkowe', 'k-16-zageszczanie'])

karta(
    'przestrzenie-miedzykomorkowe', ['przestrzenie-miedzykomorkowe', 'naczynia-blaszki'],
    t='Droga wody: boczne szpary i włośniczki', la='spatia intercellularia; vasa capillaria laminae propriae',
    en='Intercellular spaces and capillaries', str='354, 370–371',
    kr='Woda wychodzi przez pofałdowane błony boczne do szerokich przestrzeni między komórkami, a stamtąd szybko '
       'zabierają ją włośniczki blaszki właściwej. Takie szerokie szpary to znak nabłonka, który intensywnie przenosi płyn.',
    wi=p('Cała trasa ma pięć przystanków: żółć w świetle, mikrokosmki, cytoplazma, przestrzeń przy bocznych ściankach, '
         'naczynie włosowate. Błony boczne i podstawne są mocno pofałdowane, więc powierzchnia oddawania wody rośnie i '
         'transport idzie sprawnie.',
         'Między komórkami powstaje wyraźnie szeroki korytarz. Napływa do niego płyn z obu sąsiadek, a w dole czeka '
         'dobrze unaczyniona blaszka właściwa. Jej włośniczki odbierają wodę na bieżąco, więc szpara nie puchnie i można '
         'wpuszczać następną porcję. Bez takiego odpływu pompowanie szybko straciłoby sens.',
         'Podobny sprzęt, fałdy błony z mitochondriami, mają przewody prążkowane ślinianek, ale efekt jest inny. Tam z '
         'płynu znika głównie sód i ślina wychodzi lekko hipotoniczna (mniej soli niż w osoczu). W pęcherzyku ubywa wody, '
         'więc żółć robi się gęstsza. To częste porównanie: jeden pomysł budowy, dwa różne zadania.'),
    punkty=['Błony boczne – pofałdowane, duża powierzchnia',
            'Szpary – szerokie przy czynnym przenoszeniu płynu',
            'Włośniczki blaszki właściwej – odbiór wody',
            'Skutek – żółć gęstnieje',
            'Przewód prążkowany – usuwa głównie sód, nie wodę'],
    tab=[['Cecha', 'Nabłonek pęcherzyka', 'Przewód prążkowany'],
         ['fałdy błony', 'boczne i podstawne', 'głównie przy podstawie'],
         ['co ubywa', 'woda za sodem', 'sód i chlorki'],
         ['efekt', 'gęstsza żółć', 'ślina hipotoniczna']],
    swiat='Szeroki, kręty wąwóz z przejrzystą wodą płynącą w dół między pofałdowanymi ścianami; na dnie, za delikatną błoną, '
          'różowa tkanka i naczynie z krwinkami, do którego woda się przesącza.',
    polacz=['k-16-pompy-sodowe', 'k-16-zageszczanie'])

karta(
    'banka', ['banka', 'zwieracz'],
    t='Bańka i zwieracz: wspólna brama na brodawce', la='ampulla hepatopancreatica; musculus sphincter ampullae hepatopancreaticae',
    en='Hepatopancreatic ampulla and sphincter', str='357, 359, 369',
    kr='Przewód żółciowy wspólny i główny trzustkowy łączą się w bańce, która uchodzi na brodawce większej (Vatera). '
       'Bramą steruje zwieracz z mięśni gładkich; dodatkowy przewód trzustkowy omija ją i kończy się na brodawce mniejszej.',
    wi=p('Skąpa wysoko mięśniówka dróg żółciowych w ścianie dwunastnicy grubieje w pierścień. Gdy się rozluźnia, płyn '
         'przechodzi do jelita; gdy się zaciska, czeka przed bramą. Ryciny pokazują zwieracz obejmujący samą bańkę, więc '
         'reguluje on i żółć, i sok trzustkowy.',
         'Obie wydzieliny mieszają się jeszcze w środku, przed światłem jelita. Trzustka daje dziennie około 1,5 litra '
         'zasadowego soku: wodorowęglany gaszą kwas z żołądka, a proteazy idą jako nieczynne zymogeny, które uruchamia '
         'dopiero w dwunastnicy enteropeptydaza, zamieniając trypsynogen w trypsynę.',
         'To wrażliwe skrzyżowanie. Kamień zatrzymany przy wspólnym ujściu może zamknąć obie drogi, a kamienie żółciowe '
         'należą do przyczyn ostrego zapalenia trzustki, w którym proenzymy włączają się już w samym narządzie i trawią '
         'jego tkankę.'),
    punkty=['Bańka – żółciowy wspólny i główny trzustkowy',
            'Brodawka większa (Vatera) – ujście bańki',
            'Brodawka mniejsza – przewód dodatkowy, obok bańki',
            'Zwieracz – zgrubiała mięśniówka gładka',
            'Kamień w tym miejscu – groźba zapalenia trzustki'],
    tab=[['Brodawka dwunastnicy', 'Co przez nią uchodzi'],
         ['większa (Vatera)', 'bańka: żółć i sok z przewodu głównego'],
         ['mniejsza', 'sok z przewodu dodatkowego']],
    swiat='Rozszerzona komora, z dwóch otworów płyną złota i jasnoniebieska struga, wirują i łączą się; przy wyjściu gruby '
          'pierścień gładkich włókien rytmicznie się rozluźnia i zaciska.',
    polacz=['k-16-przewod-trzustkowy', 'k-16-pecherzyk', 'k-16-przewod-zolciowy'])

karta(
    'przypadek-slinianka', ['przypadek-slinianka'],
    t='Przypadek: suche usta i przyusznice z naciekami', la='ductus striatus', en='Striated duct – clinical case',
    str='351, 353–354, 372',
    kr='48-latka ma suche oczy i usta, obrzęk przyusznic, przeciwciała ANA i RF, a w biopsji nacieki niszczące pęcherzyki '
       'oraz przewody prążkowane. Bez tych przewodów najbardziej kuleje odzyskiwanie sodu ze śliny.',
    wi=p('Wywiad: swędzące oczy, trudne połykanie, utrata smaku, chrypka, zmęczenie, od dwóch lat narastający ból stawów '
         'i częste owrzodzenia w ustach. W surowicy przeciwciała przeciwjądrowe i czynnik reumatoidalny 70 U/ml (norma '
         'poniżej 60, nefelometria). Taki zestaw wskazuje na autoagresję, typowo zespół Sjögrena, choć tej nazwy '
         'podręcznik nie podaje.',
         'Biopsja przyusznicy: zapalne nacieki w tkance łącznej między płacikami, zniszczone komórki pęcherzyków i '
         'przewodów prążkowanych. Przyusznica ma tylko pęcherzyki surowicze, źródło α-amylazy i białek bogatych w prolinę '
         '(przeciwdrobnoustrojowych), więc ich utrata zubaża ślinę.',
         'Przewód prążkowany poznasz po walcowatych komórkach z „paskami” u podstawy. To głębokie fałdy błony z rzędami '
         'mitochondriów; ich transportery wyciągają sód ze śliny pierwotnej, która staje się lekko hipotoniczna. Po ich '
         'zniszczeniu najbardziej zaburzony jest właśnie wychwyt Na⁺, a nie wody, wodorowęglanów, chlorków czy wapnia.'),
    punkty=['Biopsja – nacieki zapalne, uszkodzone pęcherzyki i przewody',
            'Prążki – fałdy podstawne z mitochondriami',
            'Najbardziej zaburzone – wchłanianie Na⁺',
            'ANA i RF – trop autoimmunologiczny',
            'Przyusznica – wyłącznie pęcherzyki surowicze'],
    klin='Suchość w ustach (kserostomia) ma też inne przyczyny: świnkę, napromienienie ślinianek i niektóre leki, na '
         'przykład przeciwhistaminowe.',
    swiat='Odcinek przewodu prążkowanego z przygasłymi prążkami; przy ścianie kilka jasnych komórek zapalnych; kuleczki '
          'sodu przepływają dalej zamiast wsiąkać w ścianę; spokojnie, bez grozy.',
    polacz=['k-16-resorpcja-sodu', 'k-16-przewody-prazkowane'])

karta(
    'przypadek-zoltaczka', ['przypadek-zoltaczka'],
    t='Przypadek: piwo, zwłóknienie i żółte twardówki', la='icterus', en='Jaundice – clinical case', str='360–367, 372',
    kr='50-latka pijąca codziennie: żółte twardówki, bilirubina 2,5 mg/dl (norma 0,3–1,9), zwłóknienie i rozbite płaciki. '
       'Winne jest złe ułożenie hepatocytów, bo to biegunowe komórki przerzucają bilirubinę z krwi do żółci.',
    wi=p('Dane: sześć piw dziennie, w weekendy więcej, podwyższona aminotransferaza alaninowa (enzym wyciekający z '
         'uszkodzonych hepatocytów), a biopsja pokazuje włókna i mocno zniekształcony układ płacików. Pytanie brzmi: czego '
         'położenie lub orientacja musi się popsuć, by pojawiła się żółtaczka?',
         'Hepatocyt ma dwie różne strony. Od zatoki (strona podstawno-boczna) pobiera z przestrzeni Dissego bilirubinę '
         'niesioną przez albuminę. W siateczce gładkiej transferaza glukuronylowa łączy ją z glukuronianem w formę '
         'rozpuszczalną w wodzie. Od szczytowej strony wydziela ją do kanalika uszczelnionego obwódkami zamykającymi. Gdy '
         'komórki stoją nie tam i nie tak, linia produkcyjna traci kierunek i barwnik zalega we krwi.',
         'Odpowiedzią są więc hepatocyty, a nie żyły środkowe, przestrzenie okołozatokowe, komórki Kupffera ani '
         'połączenia zatok. Przewlekłe picie często daje najpierw stłuszczenie, potem stłuszczeniowe zapalenie, a w końcu '
         'marskość z włóknami poza przestrzeniami wrotnymi.'),
    punkty=['Bilirubina 2,5 mg/dl – powyżej normy 0,3–1,9',
            'Od zatoki – pobranie bilirubiny z albuminą',
            'W SER – sprzęganie przez transferazę glukuronylową',
            'Od szczytu – wydzielanie do kanalika',
            'Przyczyna – złe położenie lub orientacja hepatocytów'],
    tab=[['Strona hepatocytu', 'Kontakt', 'Zadanie'],
         ['podstawno-boczna', 'zatoka i przestrzeń Dissego', 'pobiera bilirubinę, oddaje białka osocza'],
         ['szczytowa', 'kanalik żółciowy', 'wydziela żółć']],
    klin='Włóknienie w marskości zapełnia też przestrzeń Dissego; skutkiem bywają zaburzenia krzepnięcia i '
         'hipoalbuminemia (mało albuminy w osoczu).',
    swiat='Od środka komórki: kanalik urywa się w pół drogi, złote krople bilirubiny zawracają ku stronie zatoki; za błoną '
          'widać grube, włókniste pasma rozpychające sąsiadów.',
    polacz=['k-16-zoltaczka', 'k-16-zwloknienie', 'k-16-marskosc'])

karta(
    'przypadek-gierke', ['przypadek-gierke'],
    t='Przypadek: von Gierke i glikogen bez wyjścia', la='morbus von Gierke', en='Von Gierke disease',
    str='12, 53, 366, 372',
    kr='Niedobór glukozo-6-fosfatazy: dziecko ma powiększone wątrobę i nerki, słabo rośnie i ma hipoglikemię. Hepatocyty '
       'puchną od ziaren glikogenu, widocznych w reakcji PAS jako purpurowe grudki, a w TEM jako ciemne ziarna.',
    wi=p('Zdrowy hepatocyt bierze glukozę z przestrzeni okołozatokowej, układa ją w ziarna glikogenu i w razie potrzeby '
         'oddaje do krwi. Ostatni krok uwalniania to odcięcie fosforanu od glukozo-6-fosforanu, bo z komórki wychodzi tylko '
         'wolna glukoza. Robi to glukozo-6-fosfataza z błony siateczki śródplazmatycznej.',
         'Bez niej droga z magazynu urywa się na samym końcu, tak jak ostatni etap glukoneogenezy (budowania cukru od '
         'nowa, np. z aminokwasów). We krwi brakuje glukozy, a w komórkach rośnie góra glikogenu. Stąd hipoglikemia, duża '
         'wątroba i nerki, zaburzony rozwój i zahamowany wzrost; w miarę postępu choroby ziaren przybywa.',
         'Jak je rozpoznać? W TEM to drobne ciemne (elektronowo gęste) ziarenka, a w reakcji PAS purpurowe grudki. Próbka '
         'trawiona diastazą (enzymem rozkładającym glikogen) pokazuje, czy to naprawdę glikogen; tej metody używa się w '
         'diagnostyce glikogenoz. Nie gromadzą się natomiast chylomikrony, mitochondria, ziarna zymogenu ani rybosomy.'),
    punkty=['Brak enzymu – glukozo-6-fosfatazy',
            'Gromadzi się – glikogen w hepatocytach',
            'Objawy – duża wątroba i nerki, hipoglikemia',
            'Wzrost i rozwój – zahamowane',
            'Barwienie – PAS z kontrolą diastazą'],
    swiat='Obok zwykłych rozetek glikogenu wznosi się hałda ziaren, która rośnie i spycha inne organella; maskotka może '
          'przez nią brnąć jak przez basen z kulkami.',
    polacz=['k-16-glikogen'])

# nowe fakty z książki, których dotąd nie było na liście: (strona, waga, karta, fakt, gdzie)
NOWE_FAKTY = [
    ('351', 2, 'pecherzyk', 'Bez składników żółci tłuszcze źle się trawią; powstaje ona w wątrobie, a magazyn i zagęszczanie to sprawa pęcherzyka.',
     'wstęp rozdziału 16'),
    ('334', 2, 'pecherzyk', 'CCK wytwarzają komórki I jelita cienkiego: kurczy pęcherzyk, zamawia enzymy trzustki i hamuje kwas żołądkowy.',
     'tabela 15-1'),
    ('334', 2, 'pecherzyk', 'Sekretyna z komórek S zwiększa wodę i HCO3⁻ (trzustka, pęcherzyk), a hamuje kwas i opróżnianie żołądka.',
     'tabela 15-1'),
    ('363', 2, 'drogi-zolciowe', 'W płaciku żółć i krew idą w przeciwne strony: żółć ku obwodowi, krew ku żyle środkowej.',
     'tekst: wątroba'),
    ('361, 364', 2, 'drogi-zolciowe', 'W przestrzeni wrotnej leży jeden lub dwa przewodziki żółciowe z nabłonkiem sześciennym lub walcowatym i pochewką łączną.',
     'tekst: wątroba'),
    ('361', 3, 'cholangiocyty', 'Hepatocyt jest duży, wielościenny, z kwasochłonną, bogatą w mitochondria cytoplazmą (kontrast z cholangiocytem).',
     'tekst: wątroba'),
    ('368', 2, 'cholangiocyty', 'W kanalikach Heringa są komórki progenitorowe, źródło i hepatocytów, i cholangiocytów.',
     'tekst: regeneracja wątroby'),
    ('368', 2, 'cholangiocyty', 'Nowotwory złośliwe wątroby w większości pochodzą z hepatocytów lub cholangiocytów.',
     'ramka kliniczna: nowotwory wątroby'),
    ('357', 2, 'banka', 'Sok trzustkowy (ok. 1,5 l na dobę) ma HCO3⁻ i nieczynne zymogeny; trypsynogen włącza enteropeptydaza w dwunastnicy.',
     'tekst: trzustka'),
    ('359', 2, 'banka', 'Kamienie żółciowe są jedną z możliwych przyczyn ostrego zapalenia trzustki (samotrawienie).',
     'ramka kliniczna: zapalenie trzustki'),
    ('351', 2, 'przypadek-slinianka', 'Kserostomię mogą wywołać też świnka, napromienienie i leki, np. przeciwhistaminowe.',
     'ramka kliniczna: suchość w ustach'),
    ('354', 2, 'przypadek-slinianka', 'Surowicze komórki przyusznicy dają α-amylazę i bogate w prolinę białka przeciwdrobnoustrojowe.',
     'tekst: ślinianki'),
    ('354', 2, 'przestrzenie-miedzykomorkowe', 'Przewody prążkowane zabierają sód ze śliny pierwotnej, która robi się lekko hipotoniczna.',
     'tekst: ślinianki (porównanie)'),
    ('362', 2, 'przypadek-zoltaczka', 'Strona zatokowa hepatocytu obsługuje krew, a szczytowa tworzy kanalik i wydziela żółć.',
     'tekst: wątroba'),
    ('367', 2, 'przypadek-zoltaczka', 'Żółtaczka pojawia się, gdy sprzężona bilirubina nie powstaje albo źle trafia do kanalików.',
     'tekst: wątroba, siateczka gładka hepatocytów'),
    ('365', 2, 'przypadek-zoltaczka', 'Włóknienie wypełniające przestrzeń Dissego grozi zaburzeniami krzepnięcia i hipoalbuminemią.',
     'ramka kliniczna: włóknienie'),
    ('53', 2, 'przypadek-gierke', 'Ziarna glikogenu barwią się w PAS, a w TEM są elektronowo gęste; dużo ich w hepatocytach.',
     'rozdział 2: inkluzje cytoplazmatyczne'),
    ('12', 3, 'przypadek-gierke', 'Reakcja PAS z diastazą służy w diagnostyce glikogenoz.',
     'rozdział 1: ramka o histochemii'),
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
