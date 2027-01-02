# -*- coding: utf-8 -*-
"""KARTY2-F: mniej kuleczek, więcej treści (trzustka).
Czyta gra/tresc/{karty16_F,karty16_W,lista16_F,lista16_W}.json,
pisze gra/tresc2/{karty_F,lista_F}.json i sprawdza wynik.
Uruchom: python3 -I tresc2_F.py
"""
import glob
import itertools
import json
import os
import re

GRA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
KSIAZKA = os.path.join(GRA, '..', '..', 'zrodla_dod', 'junqueira.txt')


def wczytaj(*sc):
    return json.load(open(os.path.join(GRA, *sc), encoding='utf-8'))


def p(*akapity):
    return '\n\n'.join(akapity)


STARE = wczytaj('tresc', 'karty16_F.json') + wczytaj('tresc', 'karty16_W.json')
LISTA0 = wczytaj('tresc', 'lista16_F.json') + wczytaj('tresc', 'lista16_W.json')
SID = {k['id']: k for k in STARE}

N = {}


def karta(id_, zast, **pola):
    N[id_] = dict(pola, zast=zast)


# ---------------------------------------------------------------- trzustka-glowa
karta(
    'k-16-przewod-trzustkowy', ['k-16-przewod-trzustkowy', 'k-16-sok-trzustkowy'],
    t='Przewód Wirsunga, bańka i zasadowy sok',
    la='ductus pancreaticus; succus pancreaticus', en='Main pancreatic duct and pancreatic juice',
    kr='Główny przewód zbiera sok z całej trzustki i w bańce wątrobowo-trzustkowej spotyka przewód żółciowy wspólny. '
       'Dziennie płynie nim ok. 1,5 l soku, którego jony HCO₃⁻ zobojętniają w dwunastnicy kwas z żołądka.',
    wi=p('Brodzisz w głównej magistrali (przewód Wirsunga). Biegnie ona od ogona aż po głowę i po drodze przyjmuje '
         'boczne dopływy z mniejszych przewodów. Przy ścianie dwunastnicy zlewa się z drogą żółciową w bańce '
         'wątrobowo-trzustkowej (Vatera), otwartej na szczycie brodawki większej. Ujście obejmuje okrężny mięsień '
         '(zwieracz Oddiego), który dozuje wypływ i utrudnia cofanie treści. Trzustka ma też drugi, mniejszy odpływ: '
         'przewód dodatkowy (Santoriniego) z osobnym ujściem na brodawce mniejszej. Dwie drogi to ślad rozwoju z dwóch '
         'zawiązków. Jeśli ich przewody się nie połączą (trzustka dwudzielna), większość soku musi przeciskać się '
         'przez ciasne małe ujście, co może sprzyjać zapaleniom.',
         'Część zewnątrzwydzielnicza wytwarza w ciągu doby około półtora litra płynu o odczynie zasadowym (pH ok. 8) i '
         'posyła go wprost do światła jelita. Enzymy dają pęcherzyki, a wodę i zasady głównie przewody. W dwunastnicy '
         'czeka zakwaszona papka z żołądka. Wodorowęglan przechwytuje jony H⁺: powstaje kwas węglowy, który rozpada '
         'się na wodę i CO₂.',
         'Skutek jest podwójny. Śluzówka dwunastnicy mniej cierpi od kwasu, a w jej świetle ustala się pH, przy którym '
         'enzymy trzustkowe pracują najsprawniej. Bez tej porcji zasad trawienie białek, tłuszczów i skrobi mocno by '
         'kulało, nawet przy komplecie enzymów.'),
    punkty=['Objętość: ok. 1,5 l soku na dobę, odczyn zasadowy',
            'HCO₃⁻: gasi kwas żołądkowy i ustawia pH dla enzymów',
            'Przewód główny: przez cały gruczoł, ujście na brodawce większej',
            'Bańka: wspólny koniec drogi żółci i soku trzustkowego',
            'Przewód dodatkowy: brodawka mniejsza'],
    klin='Kamień żółciowy zaklinowany w bańce zatyka naraz odpływ żółci i soku. Może wtedy wystąpić żółtaczka '
         'razem z ostrym zapaleniem trzustki.',
    str='357',
    polacz=['k-16-enzymy-trzustkowe', 'k-16-wstawka-trzustki', 'b-przewod-dodatkowy', 'k-16-sekretyna'],
    swiat='Szeroki, perłoworóżowy korytarz, dnem płynie przejrzysty, błękitnawy sok; przy bocznych ujściach dołączają '
          'kolejne strużki i prąd niesie maskotkę ku bańce.')

karta(
    'k-16-enzymy-trzustkowe', ['k-16-enzymy-trzustkowe'],
    t='Zymogeny i kaskada: enteropeptydaza → trypsyna',
    la='zymogena; trypsinogenum; enteropeptidasum', en='Zymogens and the trypsin activation cascade',
    kr='Proteazy trzustki wypływają jako nieczynne zymogeny, np. trypsynogen. W dwunastnicy enteropeptydaza odcina '
       'z niego fragment i powstaje trypsyna, która uruchamia pozostałe. Zestaw dopełniają α-amylaza, lipazy i nukleazy.',
    wi=p('Ten sok rozkłada wszystkie główne klasy wielkich cząsteczek. Na białka idzie kilka proteaz. Skrobię i '
         'glikogen tnie α-amylaza (rozrywa wiązania α-1,4, zostają maltoza i dekstryny). Lipazy odłączają od '
         'trójglicerydów kwasy tłuszczowe, zostawiając monoacyloglicerol. Pomagają im kolipaza i sole kwasów '
         'żółciowych, które rozbijają tłuszcz na drobne krople. DNA-aza i RNA-aza rozbierają kwasy nukleinowe. Amylaza '
         'i lipaza wychodzą z komórek od razu czynne.',
         'Proteaza czynna już w komórce strawiłaby ją od środka. Dlatego opuszcza ją jako zymogen, czyli prekursor z '
         'dodatkowym odcinkiem łańcucha, który blokuje działanie. Należą tu trypsynogen, chymotrypsynogen, '
         'proelastaza, kalikreinogen oraz prokarboksypeptydazy.',
         'Zapłon następuje w jelicie. Enteropeptydaza, enzym dwunastnicy osadzony na mikrokosmkach enterocytów, '
         'przecina trypsynogen. Gotowa trypsyna aktywuje resztę zymogenów, a także następne cząsteczki trypsynogenu, '
         'więc reakcja sama się rozpędza. Jeden enzym spoza trzustki jest kluczem do całej zbrojowni.',
         'Warto rozróżnić dwie grupy proteaz. Trypsyna, chymotrypsyna i elastaza to endopeptydazy (tną w środku '
         'łańcucha). Karboksypeptydazy są egzopeptydazami: skubią po jednym aminokwasie z końca. Resztę roboty kończą '
         'peptydazy na powierzchni nabłonka jelita.'),
    punkty=['Zymogen: nieczynny prekursor proteazy',
            'Enteropeptydaza: trypsynogen → trypsyna, w dwunastnicy',
            'Trypsyna: kaskadowo aktywuje pozostałe proteazy',
            'α-Amylaza, lipazy, DNA-aza, RNA-aza: pozostałe narzędzia'],
    tab=[['Zymogen', 'Czynny enzym', 'Co robi'],
         ['trypsynogen', 'trypsyna', 'tnie za lizyną i argininą'],
         ['chymotrypsynogen', 'chymotrypsyna', 'tnie za aminokwasami aromatycznymi'],
         ['proelastaza', 'elastaza', 'trawi m.in. elastynę'],
         ['prokarboksypeptydazy', 'karboksypeptydazy', 'odłączają aminokwasy od końca C'],
         ['kalikreinogen', 'kalikreina', 'uwalnia kininy z kininogenu']],
    klin='Wrodzony brak enteropeptydazy: trypsynogen nie zamienia się w trypsynę, białka źle się trawią i dziecko '
         'nie przybiera na wadze, choć sama trzustka jest sprawna.',
    str='357',
    polacz=['k-16-ochrona-samotrawienie', 'k-16-komorka-pecherzykowa'],
    swiat=SID['k-16-enzymy-trzustkowe']['swiat'])

# ---------------------------------------------------------------- trzustka-ogon
karta(
    'k-16-trzustka', ['k-16-trzustka', 'k-16-trzustka-budowa', 'k-16-trzustka-torebka'],
    t='Trzustka: dwa gruczoły za otrzewną, podzielone na płaciki',
    la='pancreas; capsula, septa et lobuli pancreatis', en='Pancreas: position, capsule and lobules',
    kr='Gruczoł mieszany: pęcherzyki z przewodami oddają enzymy do jelita, a wyspy hormony do krwi. Leży '
       'zaotrzewnowo; dużą głowę obejmuje dwunastnica, w lewo biegną węższe trzon i ogon.',
    wi=p('Ten narząd prowadzi podwójne życie. Większość miąższu to część zewnątrzwydzielnicza, która wysyła produkt '
         'przewodami do dwunastnicy. Rozsiane w niej wyspy tworzą część wewnątrzwydzielniczą: przewodów nie mają, więc '
         'hormony oddają wprost do naczyń. Krew z trzustki płynie do żyły wrotnej, dlatego insulina i glukagon '
         'trafiają najpierw do wątroby, zanim dotrą gdzie indziej.',
         'Narząd jest wydłużony (ok. 15 cm) i schowany za otrzewną, głęboko przy tylnej ścianie brzucha, dlatego '
         'trudno go wybadać ręką. Po prawej stronie ciała leży głowa, otoczona pętlą dwunastnicy. Dalej w lewo ciągnie '
         'się trzon, a na końcu ogon sięgający śledziony. Pod trzonem widać zagięcie dwunastniczo-czcze, czyli granicę '
         'między dwunastnicą a jelitem czczym.',
         'Rusztowanie jest skromne. Z zewnątrz tylko cienka łącznotkankowa torebka. Odchodzą od niej w głąb przegrody, '
         'które osłaniają grubsze naczynia i przewody oraz dzielą miąższ na płaciki. Wewnątrz płacika tkanki łącznej '
         'prawie nie ma, więc na preparacie przegrody widać jako jaśniejsze uliczki między zbitymi kwartałami komórek. '
         'Tak cienka otoczka to słaba zapora: stan zapalny i nowotwór łatwiej przechodzą na sąsiedztwo.'),
    punkty=['Gruczoł mieszany: enzymy do jelita, hormony do krwi',
            'Położenie: zaotrzewnowo; głowa w pętli dwunastnicy',
            'Części: głowa, trzon, ogon',
            'Torebka cienka, przegrody niosą naczynia i przewody',
            'Płacik: pęcherzyki z drobnymi przewodami'],
    tab=[['Cecha', 'Zewnątrzwydzielnicza', 'Wewnątrzwydzielnicza'],
         ['układ komórek', 'pęcherzyki i przewody', 'wyspy'],
         ['produkt', 'enzymy i płyn z HCO₃⁻', 'hormony'],
         ['droga', 'przewody → dwunastnica', 'włośniczki → krew']],
    str='355–358',
    polacz=['k-16-pecherzyk-trzustkowy', 'k-20-wyspa', 'k-16-przewod-trzustkowy', 'b-ogon-trzustki'],
    swiat='Przewód zwęża się w stronę ogona; w półprzejrzystej ścianie biegną włókniste przegrody z naczyniami, '
          'za nimi majaczą grona płacików i jasne plamy wysp.')

karta(
    'k-16-rak-trzustki', ['k-16-rak-trzustki'],
    t='Rak przewodowy: dlaczego tak długo milczy',
    la='carcinoma ductale pancreatis', en='Pancreatic ductal carcinoma',
    kr='Rak trzustki to zwykle gruczolakorak z nabłonka przewodów, najczęściej w głowie. Długo nie daje objawów, '
       'więc bywa wykrywany dopiero z przerzutami. Rozsiew może ułatwiać skąpa tkanka łączna wokół przewodów i naczyń.',
    wi=p('Punktem wyjścia są zazwyczaj komórki wyścielające przewody, takie jak ten nabłonek pod twoimi łapkami, a nie '
         'komórki pęcherzyków ani wysp. Guz może wyrosnąć w dowolnej części narządu, ale najchętniej w głowie, tuż '
         'przy dwunastnicy. Pod mikroskopem tworzy nieregularne, naciekające cewki (stąd nazwa gruczolakorak).',
         'Kłopot w tym, że rośnie po cichu i głęboko za otrzewną. Wyraźne dolegliwości pojawiają się, gdy masa jest '
         'już duża i zdążyła się rozsiać. Wczesne rozpoznania należą do rzadkości, stąd wysoka śmiertelność. Przewody '
         'i naczynia krwionośne tego gruczołu mają skąpą łącznotkankową „izolację”, co może pomagać komórkom guza '
         'wydostać się na zewnątrz; przerzuty często trafiają z krwią żyły wrotnej do wątroby.',
         'Guz głowy czasem zdradza się wcześniej, bo przez ten rejon biegnie przewód żółciowy wspólny. Uciśnięty '
         'przestaje odprowadzać żółć i skóra żółknie, często bez bólu. Zmiany w trzonie i ogonie nie mają takiego '
         '„dzwonka”. W większości tych raków zmutowany jest gen KRAS, a marker CA 19-9 pomaga śledzić leczenie.',
         'Ryzyko zwiększają palenie tytoniu, starszy wiek, otyłość, cukrzyca i przewlekłe zapalenie gruczołu. Szansę '
         'na wyleczenie daje operacja, możliwa tylko u części chorych. Przy guzie głowy usuwa się ją razem z '
         'dwunastnicą i końcem dróg żółciowych (operacja Whipple’a), bo te struktury mają wspólne unaczynienie.'),
    punkty=['Źródło: nabłonek przewodów',
            'Najczęstsze miejsce: głowa, przy dwunastnicy',
            'Przebieg: długo bezobjawowy, duża śmiertelność',
            'Skąpa tkanka łączna: łatwiejsze przerzuty',
            'Guz głowy: żółtaczka bez bólu'],
    klin='Narastająca, niebolesna żółtaczka u starszej osoby wymaga obejrzenia głowy trzustki w badaniu obrazowym.',
    str='356',
    polacz=['k-16-trzustka', 'k-16-przewod-trzustkowy'],
    swiat=SID['k-16-rak-trzustki'].get('swiat') or 'Spokojny odcinek przewodu, w którym maskotka może obejrzeć nabłonek '
          'ściany z bliska.')

# ---------------------------------------------------------------- przewod-dodatkowy
karta(
    'k-16-trzustka-regulacja', ['k-16-trzustka-regulacja'],
    t='Komórki I i S: kto zamawia sok trzustkowy',
    la='cholecystokininum; secretinum; endocrinocyti intestinales', en='I cells, S cells and control of the pancreas',
    kr='Komórki I jelita cienkiego wydzielają cholecystokininę (CCK), sygnał dla pęcherzyków, a komórki S sekretynę, '
       'sygnał dla przewodów. Oba polipeptydy docierają z krwią. Trzecim bodźcem są włókna przywspółczulne.',
    wi=p('Trzustka nie zgaduje, kiedy pracować: informuje ją nabłonek jelita cienkiego. Siedzą w nim komórki '
         'enteroendokrynowe, w tym typu otwartego, których wąski wierzchołek sięga światła i ma chemoreceptory '
         '(czujniki składu treści). Po pobudzeniu uwalniają hormon od strony podstawnej, a krew roznosi go po ciele.',
         'Komórki I reagują przede wszystkim na tłuszcze z pokarmu (także na produkty trawienia białek). Ich CCK każe '
         'części pęcherzykowej wyrzucić enzymy, a zarazem obkurcza pęcherzyk żółciowy, więc żółć i enzymy przybywają '
         'razem. Komórki S czują kwas napływający z żołądka. Sekretyna zamawia wtedy wodę z wodorowęglanami w trzustce '
         'i drogach żółciowych.',
         'Oba hormony przy okazji hamują wydzielanie HCl, a sekretyna także opróżnianie żołądka: jelito dostaje czas '
         'na uporanie się z porcją, którą już ma. Nerwy autonomiczne z układu przywspółczulnego (głównie błędny) '
         'pobudzają równocześnie komórki pęcherzyków i przewodów, dlatego wydzielanie rusza, zanim pokarm dotrze do '
         'dwunastnicy.',
         'Sama CCK daje sok skąpy i bogaty w białko, sama sekretyna obfity i wodnisty, a razem wzmacniają się '
         'nawzajem. Wydzielanie przyhamowują natomiast hormony z wysp: somatostatyna i polipeptyd trzustkowy.'),
    punkty=['Komórki I: CCK, bodziec to głównie tłuszcze',
            'Komórki S: sekretyna, bodziec to kwas',
            'CCK: enzymy i skurcz pęcherzyka żółciowego',
            'Sekretyna: woda i HCO₃⁻',
            'Układ przywspółczulny: pobudza pęcherzyki i przewody'],
    tab=[['Sygnał', 'Główny cel w trzustce', 'Poza trzustką'],
         ['CCK (komórki I)', 'pęcherzyki → enzymy', 'skurcz pęcherzyka żółciowego, mniej HCl'],
         ['sekretyna (komórki S)', 'przewody → płyn z HCO₃⁻', 'mniej HCl, wolniejszy żołądek'],
         ['nerwy przywspółczulne', 'pęcherzyki i przewody', 'pobudzają też żołądek']],
    str='334, 359, 369',
    polacz=['k-16-komorka-pecherzykowa', 'k-16-sekretyna', 'k-jc-dokrewne'],
    swiat=SID['k-16-trzustka-regulacja']['swiat'])

# ---------------------------------------------------------------- przewod-miedzyplacikowy
karta(
    'k-16-sekretyna', ['k-16-przewody-miedzyplacikowe', 'k-16-sekretyna'],
    t='Przewody międzypłacikowe i sekretynowe płukanie',
    la='ductus interlobulares; secretinum', en='Interlobular ducts and the secretin flush',
    kr='Przewody międzypłacikowe leżą w przegrodach łącznotkankowych, a ich walcowaty nabłonek rośnie ku przewodowi '
       'głównemu. Sekretyna wywołuje potok wody z HCO₃⁻, który nawadnia, przepłukuje i alkalizuje wydzielinę pęcherzyków.',
    wi=p('Jesteś w bocznej rurze biegnącej przegrodą między dwoma płacikami. Zbiera ona sok z mniejszych przewodów i '
         'oddaje do głównego. Poznasz ją po położeniu w paśmie tkanki łącznej, szerokim świetle i komórkach '
         'walcowatych. Ich wysokość nie jest stała: stopniowo rośnie z prądem, więc po bruku pod łapkami wiadomo, '
         'gdzie jest ujście.',
         'Co pewien czas od strony pęcherzyków nadchodzi fala. To odpowiedź na sekretynę: hormon wiąże receptor na '
         'komórkach śródpęcherzykowych i wstawek (dalej także na nabłonku przewodów), w ich wnętrzu rośnie cAMP '
         '(cząsteczka przekazująca sygnał) i otwiera się droga dla anionów do światła. Wypływa dużo płynu.',
         'Fala robi trzy rzeczy naraz: rozrzedza gęstą, białkową wydzielinę, wymywa enzymy z maleńkich światełek i '
         'czyni ją zasadową. Im szybszy przepływ po sekretynie, tym więcej w soku HCO₃⁻, a mniej Cl⁻: przy powolnym '
         'prądzie nabłonek dalszych przewodów zdąży wymienić część wodorowęglanów z powrotem na chlorki, przy szybkim '
         'już nie.',
         'Bez tego płukania białka tężeją w czopy. Sprzyja temu nadużywanie alkoholu, które zagęszcza sok: korki '
         'zatykają drobne kanały, grona za nimi zanikają, a ich miejsce zajmuje tkanka włóknista. Sekretyna ma też '
         'miejsce w historii: od jej odkrycia zaczęła się nauka o hormonach.'),
    punkty=['Położenie: przegrody między płacikami',
            'Nabłonek: walcowaty, coraz wyższy ku przewodowi głównemu',
            'Sekretyna: przez cAMP, obfity płyn z HCO₃⁻',
            'Skutek: nawodnienie, płukanie, alkalizacja',
            'Szybszy przepływ: więcej HCO₃⁻, mniej Cl⁻'],
    tab=[['Przewód', 'Gdzie leży', 'Nabłonek'],
         ['wstawka', 'wychodzi z pęcherzyka', 'płaski lub niski sześcienny'],
         ['wewnątrzpłacikowy', 'w płaciku', 'większe: walcowaty'],
         ['międzypłacikowy', 'w przegrodzie', 'walcowaty, coraz wyższy'],
         ['główny', 'przez cały gruczoł', 'ujście przy dwunastnicy']],
    str='356–359',
    polacz=['k-16-wstawka-trzustki', 'k-16-przewody-wewnatrzplacikowe', 'k-16-przewod-trzustkowy'],
    swiat='Rura z równym brukiem komórek walcowatych w jasnym paśmie tkanki łącznej; co pewien czas nadchodzi '
          'przejrzysta fala płynu, porywa drobiny i maskotkę ku przewodowi głównemu.')

# ---------------------------------------------------------------- przewod-wewnatrzplacikowy
karta(
    'k-16-przewody-wewnatrzplacikowe', ['k-16-przewody-wewnatrzplacikowe'],
    t='Przewód w płaciku: nie pomyl go z pęcherzykiem',
    la='ductus intralobulares', en='Intralobular ducts',
    kr='Wstawki z wielu pęcherzyków łączą się w przewód wewnątrzpłacikowy. Większe mają jedną warstwę komórek '
       'walcowatych i wyraźne, otwarte światło; ich komórki nie mają ziaren zymogenu ani prążków typowych dla ślinianek.',
    wi=p('Stoisz w głębi płacika, otoczony gronami. Cieniutkie wstawki wpadają tu jak boczne tunele, a wspólny kanał '
         'prowadzi ich zawartość dalej, aż do przegrody, gdzie staje się przewodem międzypłacikowym. Kolejność z '
         'prądem brzmi: wstawka, wewnątrzpłacikowy, międzypłacikowy, główny.',
         'Na skrawku HE szukaj okrągłego lub owalnego profilu z prawdziwą dziurką w środku. Pęcherzyk ma światło '
         'ledwie widoczne i komórki w kształcie klinów, nabite ziarnistościami, o fioletowej podstawie. Przewód ma '
         'komórki jaśniejsze, o równej wysokości, z jądrami ustawionymi w jednym rządku, a dookoła odrobinę więcej '
         'włókien niż między gronami.',
         'Druga wskazówka przydaje się przy porównaniu z gruczołami jamy ustnej. Tam w płacikach biegną odcinki z '
         'pasiastą podstawą komórek (pofałdowana błona z rzędami mitochondriów), które przebudowują skład jonowy '
         'śliny. W trzustce takich nie znajdziesz, więc jej drobne kanały wyglądają gładko i skromnie.',
         'Odróżnij go też od naczynia: żyłkę lub tętniczkę wyściela bardzo płaski śródbłonek, a w środku często leżą '
         'erytrocyty. Sąsiednie komórki nabłonka przewodu spinają obwódki zamykające, więc sok nie przecieka między '
         'nimi do tkanki. Gdy coś zamknie odpływ, kanał się rozdyma, a pęcherzyki powyżej z czasem zanikają.'),
    punkty=['Dopływy: wstawki z wielu pęcherzyków',
            'Odpływ: do przewodów międzypłacikowych',
            'Większe przewody: nabłonek jednowarstwowy walcowaty',
            'Bez ziaren zymogenu i bez prążkowania'],
    str='356, 358',
    polacz=['k-16-wstawka-trzustki', 'k-16-sekretyna'],
    swiat=SID['k-16-przewody-wewnatrzplacikowe']['swiat'])

# ---------------------------------------------------------------- wstawka-trzustki
karta(
    'k-16-wstawka-trzustki', ['k-16-wstawka-trzustki', 'k-16-wodoroweglany'],
    t='Wstawka: wytwórnia HCO₃⁻ z kanałem CFTR',
    la='ductus intercalatus; hydrogenocarbonas', en='Intercalated duct and bicarbonate secretion',
    kr='Wstawka, najmniejszy przewód, ma jedną warstwę płaskich lub niskich sześciennych komórek. Dolewa dużo płynu '
       'z HCO₃⁻, który alkalizuje enzymy z pęcherzyków i niesie je ku jelitu. Do wydzielania potrzebny jest kanał CFTR.',
    wi=p('Każde grono opróżnia się takim krótkim, wąskim tunelikiem. Jego pierwsze komórki wchodzą aż do środka '
         'pęcherzyka, a dalej wstawki zlewają się w większe kanały. Inaczej niż w śliniankach, za wstawką nie ma tu '
         'odcinka prążkowanego.',
         'Ściana jest cienka, ale pracowita. Z pęcherzyka przypływa gęsta porcja białek, a komórki wstawki '
         'rozcieńczają ją obfitym roztworem wodorowęglanów. Płyn działa jak taśmociąg dla enzymów hydrolitycznych i '
         'jak środek uspokajający: w zasadowym otoczeniu nie włączają się po drodze.',
         'Mechanizm w krokach: anhydraza węglanowa w komórce pomaga zrobić HCO₃⁻ z CO₂ i wody (część jonów przychodzi '
         'też z krwi). Na błonie szczytowej wymiennik wyrzuca HCO₃⁻ do światła, a zabiera Cl⁻. Kanał CFTR wypuszcza '
         'ten chlorek z powrotem do światła, żeby wymiennik miał czym handlować. Za anionami podążają Na⁺ i woda.',
         'Efekt jest imponujący: po silnym pobudzeniu stężenie HCO₃⁻ w soku sięga około 140 mmol/l, kilka razy więcej '
         'niż w osoczu (ok. 24). Właśnie nabłonek przewodów, a nie pęcherzyki, dostarcza większości objętości płynu.'),
    punkty=['Nabłonek: płaski lub niski sześcienny, jedna warstwa',
            'Produkt: duża objętość płynu z HCO₃⁻',
            'Rola: transport i alkalizacja enzymów',
            'CFTR: kanał Cl⁻ napędzający wymianę na HCO₃⁻'],
    klin='Mukowiscydoza: wada CFTR. Płynu jest za mało, gęsta wydzielina czopuje przewody, enzymy nie docierają do '
         'jelita (tłuszczowe stolce), a gruczoł z czasem włóknieje.',
    str='356–357, 415',
    polacz=['k-16-pecherzyk-trzustkowy', 'k-16-przewody-wewnatrzplacikowe', 'k-16-przewod-trzustkowy',
            'k-16-wstawka-slinianki'],
    swiat='Bardzo wąski, niski tunel z płaskich, jasnych komórek zachodzący w głąb pęcherzyka; ze ścian wyskakują '
          'kuleczki wodorowęglanu, płynu przybywa i prąd przyspiesza.')

karta(
    'k-16-ochrona-samotrawienie', ['k-16-ochrona-samotrawienie'],
    t='Samotrawienie: trzy blokady i ostre zapalenie',
    la='autodigestio; pancreatitis acuta et chronica', en='Autodigestion and pancreatitis',
    kr='Trzustkę chronią: aktywacja proteaz dopiero w dwunastnicy, inhibitor trypsyny pakowany z trypsynogenem do '
       'tych samych ziaren i HCO₃⁻ podnoszący pH. Gdy blokady zawiodą, enzymy trawią miąższ: to ostre zapalenie.',
    wi=p('Fabryka narzędzi do cięcia białek sama jest z białek, więc potrzebuje zabezpieczeń. Pierwsze to rozdział w '
         'przestrzeni: włącznik proteaz czeka w jelicie, nie w gruczole. Drugie to ochroniarz w opakowaniu (SPINK1), '
         'który wiąże trypsynę, gdyby powstała przedwcześnie. Trzecie to zasady dolewane przez komórki '
         'śródpęcherzykowe i wstawek: przy wyższym pH w pęcherzykach i przewodach wszystkie enzymy pozostają '
         'bezczynne.',
         'Jeśli zapory pękną, proenzymy uczynniają się wewnątrz narządu. Pierwsza trypsyna budzi następne, proteazy '
         'niszczą komórki i ściany naczyń, lipaza rozkłada okoliczny tłuszcz. Kwasy tłuszczowe z martwej tkanki wiążą '
         'wapń w białawe „mydła”, przez co jego poziom w osoczu może spaść. Powikłania bywają bardzo ciężkie, z '
         'zagrożeniem życia.',
         'Do przyczyn należą kamienie żółciowe (kamień w bańce podnosi ciśnienie w przewodzie), nadużywanie alkoholu '
         '(zagęszcza sok i drażni komórki), infekcje, leki i narkotyki, urazy, a także bardzo wysokie trójglicerydy '
         'lub wapń we krwi.',
         'Postać przewlekła przebiega inaczej: powtarzające się uszkodzenia zastępuje stopniowo tkanka włóknista, a '
         'gruczoł traci czynność. Zaczyna brakować enzymów, a w późnych stadiach także hormonów.'),
    punkty=['Blokada 1: aktywacja proteaz dopiero w dwunastnicy',
            'Blokada 2: inhibitor trypsyny w ziarnach',
            'Blokada 3: wyższe pH dzięki HCO₃⁻',
            'Ostre zapalenie: enzymy czynne w samej trzustce',
            'Przewlekłe: włóknienie i utrata funkcji'],
    klin='Obraz ostrego zapalenia: silny ból nadbrzusza promieniujący do pleców oraz lipaza lub amylaza we krwi co '
         'najmniej trzykrotnie powyżej normy (wyciekają z uszkodzonych komórek).',
    str='357, 359',
    polacz=['k-16-enzymy-trzustkowe', 'k-16-komorka-pecherzykowa'],
    swiat=SID['k-16-ochrona-samotrawienie']['swiat'])

# ---------------------------------------------------------------- pecherzyk-trzustkowy
karta(
    'k-16-pecherzyk-trzustkowy', ['k-16-pecherzyk-trzustkowy', 'k-16-komorki-srodpecherzykowe'],
    t='Grono surowicze z bladymi komórkami w środku',
    la='acinus pancreaticus; cellulae centroacinosae', en='Pancreatic acinus and centroacinar cells',
    kr='Pęcherzyk to od kilku do kilkunastu komórek surowiczych wokół maleńkiego światła, bez komórek '
       'mioepitelialnych. Małe, blade komórki w jego środku to śródpęcherzykowe: początek wstawki i znak '
       'rozpoznawczy trzustki.',
    wi=p('To podstawowa hala produkcyjna większej, zewnątrzwydzielniczej części narządu. Kliny komórek stykają się '
         'wierzchołkami, więc dziurka pośrodku jest tak mała, że w mikroskopie świetlnym często trudno ją dostrzec (w '
         'grze została poszerzona). Powstają tu enzymy trawienne.',
         'Spójrz w centrum grona: leży tam jedno lub kilka spłaszczonych, słabo barwiących się jąder. Należą do '
         'komórek śródpęcherzykowych, czyli pierwszych komórek przewodu, który wsunął się do światła. Nie magazynują '
         'ziaren, za to razem z resztą wstawki dostarczają wodorowęglanów. Żaden inny gruczoł surowiczy tak nie '
         'wygląda, więc na egzaminie praktycznym to rozstrzygający szczegół.',
         'W barwieniu HE pojedyncza komórka grona jest dwukolorowa: dół fioletowy od rybosomów (zasadochłonność), góra '
         'różowa od ziarnistości (kwasochłonność). Z zewnątrz nie obejmują ich kurczliwe komórki koszyczkowe, obecne w '
         'śliniankach. Nic więc nie wyciska wydzieliny, porywa ją dopiero płyn.',
         'Tuż pod światłem sąsiadki spinają obwódki zamykające (ścisłe złącza), które nie pozwalają enzymom wyciec '
         'bokiem do tkanki. Krótkie mikrokosmki na wierzchołkach powiększają powierzchnię wydzielania, ale bez '
         'mikroskopu elektronowego ich nie zobaczysz.'),
    punkty=['Budowa: kilka–kilkanaście komórek surowiczych',
            'Światło: bardzo małe, brak mioepitelium',
            'Komórki śródpęcherzykowe: blade, małe, swoiste dla trzustki',
            'HE: zasadochłonna podstawa, kwasochłonny szczyt'],
    tab=[['Cecha', 'Komórka pęcherzykowa', 'Komórka śródpęcherzykowa'],
         ['wielkość i kształt', 'duża piramida', 'mała, spłaszczona'],
         ['barwienie', 'mocne, dwukolorowe', 'blade'],
         ['ziarna zymogenu', 'liczne', 'brak'],
         ['produkt', 'enzymy', 'płyn z HCO₃⁻']],
    str='353, 356–358',
    polacz=['k-16-komorka-pecherzykowa', 'k-16-wstawka-trzustki', 'k-16-trzustka-mieszana'],
    swiat='Kulista komora z klinowatych komórek zbiegających się ku maleńkiemu światłu; u wylotu do wstawki kilka '
          'płaskich, jasnych komórek bez ziaren, z zewnątrz nic ściany nie ściska.')

karta(
    'k-16-komorka-pecherzykowa', ['k-16-komorka-pecherzykowa', 'k-16-ziarna-zymogenu', 'k-16-cck-trzustka'],
    t='Komórka pęcherzykowa: od RER do egzocytozy po CCK',
    la='cellula acinosa; granula zymogeni', en='Acinar cell, zymogen granules and CCK',
    kr='Piramidalna, spolaryzowana komórka: u podstawy okrągłe jądro i szorstka siateczka, nad jądrem aparat '
       'Golgiego, u szczytu ziarna zymogenu. Cholecystokinina z dwunastnicy wywołuje ich egzocytozę do światła.',
    wi=p('Oglądasz wzorcowego eksportera białek. Szeroki koniec spoczywa na błonie podstawnej, wąski patrzy na '
         'światło. Duże, kuliste jądro leży nisko, otulone gęsto upakowanymi cysternami RER (siateczki z rybosomami). '
         'Tam rybosomy składają łańcuchy przyszłych enzymów.',
         'Produkt wędruje w jednym kierunku. Liczne stosy Golgiego po szczytowej stronie jądra sortują go i pakują do '
         'wakuoli zagęszczających. Te tracą wodę, aż zamienią się w dojrzałe ziarna: w mikroskopie elektronowym duże, '
         'czarne kule stłoczone pod błoną szczytową. Taki magazyn u wierzchołka to typowy znak komórki, która wysyła '
         'białka na zewnątrz.',
         'Ziarna czekają na rozkaz. Kiedy treść żołądkowa dotrze do dwunastnicy, jej komórki enteroendokrynowe '
         'uwalniają CCK. Hormon łączy się z receptorem od strony podstawnej i bocznej, w cytoplazmie skacze stężenie '
         'Ca²⁺, a błony ziaren zlewają się z błoną wierzchołka. Zawartość wysypuje się do światła (egzocytoza), skąd '
         'zabiera ją płyn. Podobnie działa acetylocholina z nerwów.',
         'Na takich komórkach George Palade prześledził drogę wydzielniczą, znakując nowe białka radioaktywnym '
         'aminokwasem: po kilku minutach były w RER, po kilkudziesięciu przy Golgim, po około dwóch godzinach w '
         'ziarnach (Nobel 1974). Po wyrzucie nadmiar błony wraca do wnętrza przez endocytozę.'),
    punkty=['Polarność: synteza u podstawy, magazyn u szczytu',
            'RER i jądro: dolny biegun komórki',
            'Golgi: po szczytowej stronie jądra',
            'Wakuole zagęszczające: etap przed ziarnem',
            'CCK: sygnał Ca²⁺ i egzocytoza'],
    tab=[['Etap', 'Gdzie', 'Co się dzieje'],
         ['synteza', 'RER przy podstawie', 'powstaje białko enzymu'],
         ['sortowanie', 'aparat Golgiego', 'obróbka i pakowanie'],
         ['dojrzewanie', 'wakuole zagęszczające', 'ubywa wody'],
         ['magazyn', 'ziarna pod szczytem', 'zymogen czeka na sygnał'],
         ['wyrzut', 'błona szczytowa', 'egzocytoza po CCK']],
    str='356, 359, 371',
    polacz=['k-16-enzymy-trzustkowe', 'k-16-trzustka-regulacja', 'k-16-ochrona-samotrawienie'],
    swiat='Jedna komórka podświetlona od podstawy po szczyt: okrągłe jądro, gęste warstwy siateczki, wyżej stosy '
          'Golgiego i lśniące ziarna; po sygnale któraś przywiera do błony i otwiera się do światła.')

# ---------------------------------------------------------------- miedzy-pecherzykami
karta(
    'k-16-trzustka-mieszana', ['k-16-trzustka-mieszana', 'k-16-blona-podstawna-trzustki'],
    t='Preparat: trzustka czy przyusznica?',
    la='pancreas; glandula parotidea; membrana basalis', en='Pancreas versus parotid gland under the microscope',
    kr='Obie mają surowicze pęcherzyki. Trzustkę zdradzają wyspy i komórki śródpęcherzykowe oraz brak przewodów '
       'prążkowanych i mioepitelium. Jej grona owija błona podstawna, cienka siatka włókien siateczkowych i włośniczki.',
    wi=p('Dwa gęste skrawki pełne surowiczych gron z ziarnami: łatwo strzelić źle. Zacznij od przewodów. Przyusznica '
         'ma odcinki prążkowane, których komórki walcowate wyglądają u podstawy jak uczesane w pionowe kreski. Potem '
         'poszukaj okrągłych, jaśniejszych pól dokrewnych: ma je tylko trzustka. Na koniec zajrzyj w środek '
         'pęcherzyków, czy nie siedzą tam blade jądra przewodu.',
         'Teraz otoczenie, przez które się przeciskasz. Podstawy komórek opierają się na błonie podstawnej. Od '
         'zewnątrz podtrzymuje ją tylko delikatny koszyk z włókien siateczkowych (kolagen III, widoczny po impregnacji '
         'srebrem), żadnej grubej przegrody. Wokół oplata się gęsta sieć naczyń włosowatych, bo intensywna synteza '
         'białek wymaga stałej dostawy aminokwasów i tlenu.',
         'Miejsca między sąsiednimi gronami prawie nie ma: trochę istoty międzykomórkowej i pojedyncze spłaszczone '
         'fibroblasty. Stąd wrażenie zbitej, jednolitej masy wewnątrz płacika.',
         'Dodatkowe tropy z małego powiększenia: w przyusznicy płaciki są gęsto poprzetykane przewodami, a między '
         'gronami trafiają się komórki tłuszczowe; w trzustce kanały są nieliczne i niepozorne. Uwaga: brak wyspy w '
         'jednym polu widzenia niczego jeszcze nie przesądza, przesuń preparat.'),
    punkty=['Przewody prążkowane: przyusznica tak, trzustka nie',
            'Wyspy i komórki śródpęcherzykowe: tylko trzustka',
            'Grono: błona podstawna plus włókna siateczkowe',
            'Między gronami: włośniczki, fibroblasty, mało tkanki łącznej'],
    tab=SID['k-16-trzustka-mieszana']['tab'],
    str='355–356, 358',
    polacz=['k-16-slinianka-przyuszna', 'k-16-pecherzyk-trzustkowy', 'k-20-wyspy-gdzie'],
    swiat='Wąska szczelina między wypukłymi podstawami pęcherzyków, owiniętymi siatką jasnych włókien i pętlami '
          'włośniczek; leżą tu spłaszczone fibroblasty, w oddali jaśnieje okrągła wyspa.')

karta(
    'k-20-wyspy-gdzie', ['k-20-wyspy-gdzie'],
    t='Ponad milion wysp: ile ich jest i gdzie',
    la='insulae pancreaticae (Langerhansi)', en='Number and distribution of the islets',
    kr='Trzustka ma ponad milion wysp Langerhansa, rozsianych wśród surowiczych pęcherzyków, najgęściej w wąskim '
       'ogonie. Razem to tylko 1–2% objętości narządu; pod małym powiększeniem widać je jako blade, zwarte plamy.',
    wi=p('Rozejrzyj się: morze ciemnych gron, a na nim tu i tam jasna wysepka. Skala jest zaskakująca. Sztuk jest '
         'przeszło milion, lecz wszystkie zsumowane zajmują zaledwie jedną lub dwie setne gruczołu. Reszta to fabryka '
         'enzymów z przewodami i naczyniami.',
         'Rozkład nie jest równomierny. Część ogonowa ma ich najwięcej, dlatego chirurgiczne wycięcie tego końca '
         'zabiera nieproporcjonalnie dużo tkanki dokrewnej i może pogorszyć kontrolę glikemii.',
         'Na egzaminie praktycznym zacznij od małego obiektywu. Wyspa odcina się od tła jasnością, bo jej komórki są '
         'drobne i mają mniej barwiącej się zasadowo cytoplazmy niż sąsiednie. Nie myl jej z przekrojem przewodu: nie '
         'ma centralnego światła ani równego wieńca jąder, tylko kręte pasma poprzetykane czerwonymi krwinkami. Jedno '
         'pole widzenia potrafi objąć kilka takich skupisk różnej wielkości.',
         'Cała ta rozproszona tkanka waży mniej więcej gram. Da się ją wydobyć enzymami z trzustki dawcy i wstrzyknąć '
         'choremu do żyły wrotnej: wyspy osiadają w wątrobie i wydzielają tam insulinę. To przeszczep bez przenoszenia '
         'całego narządu.'),
    punkty=['Liczba: ponad milion',
            'Objętość: 1–2% trzustki',
            'Najwięcej: ogon',
            'Małe powiększenie: blade wyspy wśród ciemnych pęcherzyków'],
    str='356–358, 457–458',
    polacz=['k-20-wyspa', 'k-16-trzustka-mieszana'],
    swiat=SID['k-20-wyspy-gdzie']['swiat'])

# ---------------------------------------------------------------- wyspa-obwod
karta(
    'k-20-wyspa', ['k-20-wyspa'],
    t='Budowa wyspy: torebka, pasma komórek, pochodzenie',
    la='insula pancreatica', en='Structure of a pancreatic islet',
    kr='Wyspa to kulisty lub owalny zespół zwykle kilkuset komórek, o średnicy 100–200 µm, w cienkiej torebce '
       'z włókien siateczkowych. Komórki wielokątne, mniejsze i jaśniejsze od pęcherzykowych, przypominają '
       'enteroendokrynowe.',
    wi=p('Przekraczasz granicę z bardzo delikatnych włókien, która oddziela ten zakątek od otaczających gron. Typowe '
         'rozmiary to jedna do dwóch dziesiątych milimetra i kilkaset mieszkanek, choć zdarzają się maleństwa złożone '
         'z paru sztuk.',
         'Komórki mają kanty albo zaokrąglone brzegi i układają się w sznury rozdzielone naczyniami. Nie ma tu światła '
         'ani wyprowadzającej rurki: produkt idzie do krwi, czyli to wydzielanie dokrewne. Inaczej niż komórki gron, '
         'nie mają wyraźnego bieguna szczytowego: ziarna wysypują się w stronę naczynia. Wyglądem i sposobem działania '
         'są bliskie hormonalnym komórkom nabłonka jelita.',
         'Ciekawostka z embriologii: obie części trzustki rosną z tych samych nabłonkowych pączków endodermy jelita '
         'zarodka. Wyspa nie jest więc obcym wszczepem, tylko siostrą pęcherzyków, która straciła połączenie z '
         'przewodem.',
         'Na obwodzie i w środku mieszkają cztery główne typy: A (glukagon), B (insulina), D (somatostatyna) oraz PP '
         '(polipeptyd trzustkowy). Zwykłe barwienie ich nie rozdziela, o czym przekonasz się przy kolejnych '
         'kuleczkach.'),
    punkty=['Średnica: 100–200 µm, kilkaset komórek',
            'Torebka: bardzo cienka, z włókien siateczkowych',
            'Pochodzenie: endoderma jelita zarodkowego',
            'Typy główne: A, B, D, PP'],
    tab=[['Cecha', 'Komórki wyspy', 'Komórki pęcherzyka'],
         ['wielkość i barwa', 'mniejsze, jaśniejsze', 'większe, ciemniejsze'],
         ['układ', 'sznury wśród włośniczek', 'grono wokół światła'],
         ['dokąd wydzielają', 'do krwi', 'do przewodu']],
    str='356, 457–458',
    polacz=['k-20-wyspy-gdzie', 'k-20-komorki-a', 'k-20-komorki-b', 'k-20-naczynia-wyspy'],
    klin='Guz z komórek B (insulinoma) wydziela insulinę bez kontroli i wywołuje napady niedocukrzenia: poty, '
         'drżenie, zaburzenia świadomości, ustępujące po podaniu glukozy.',
    swiat=SID['k-20-wyspa']['swiat'])

karta(
    'k-20-komorki-a', ['k-20-komorki-a'],
    t='Komórki A: glukagon i jak je wybarwić',
    la='endocrinocyti A (alpha); glucagonum', en='Alpha cells, glucagon and staining methods',
    kr='Komórki A (alfa), ok. 20% wyspy, leżą zwykle na obwodzie i wydzielają głównie glukagon (3500 Da). '
       'Uruchamia on glikogenolizę i lipolizę, więc podnosi glukozę; fuksyna aldehydowa barwi ich ziarna '
       'brązowopurpurowo.',
    wi=p('Stoisz na brzegu, wśród strażniczek klucza do spiżarni: to mniej więcej co piąta komórka wyspy. Glukagon to '
         'pojedynczy łańcuch peptydowy. Działa na kilka narządów: w wątrobie przez receptor sprzężony z białkiem G i '
         'cAMP każe rozkładać glikogen oraz wytwarzać nową glukozę (glukoneogeneza), a z zapasów tłuszczu zwalnia '
         'paliwo (lipoliza). Efekt we krwi: cukru przybywa.',
         'Jak je rozpoznać? Po rutynowych i trójbarwnych metodach większość komórek wyspy pokazuje drobne ziarenka i '
         'łapie barwnik kwaśny lub zasadowy. W samym HE wyglądają bardzo podobnie, różnice wielkości i odcienia są '
         'zbyt słabe, żeby nazwać typ.',
         'Pomaga zmodyfikowana fuksyna aldehydowa z jasną zielenią: obwodowe A wychodzą ciemne, brązowopurpurowe, a '
         'centralne B cieplejsze, wpadające w pomarańcz. Rozstrzyga jednak immunohistochemia: przeciwciało przeciw '
         'konkretnemu hormonowi świeci tylko tam, gdzie on jest, i pozwala bez zgadywania policzyć każdy rodzaj.',
         'Ten sam gen daje dwa hormony o różnej wymowie: proglukagon w wyspie jest cięty na glukagon, a w komórkach L '
         'jelita na GLP-1, który pobudza wydzielanie insuliny (na nim opierają się nowe leki na cukrzycę i otyłość). Z '
         'kolei zastrzyk glukagonu ratuje nieprzytomnego chorego z ciężkim niedocukrzeniem.'),
    punkty=['Udział: ok. 20%, głównie obwód',
            'Glukagon: 3500 Da, glikogenoliza i lipoliza',
            'Glikemia: rośnie',
            'HE: typów nie odróżnisz pewnie',
            'Immunohistochemia: identyfikacja jednoznaczna'],
    tab=[['Metoda', 'Co widać'],
         ['HE, trójbarwne', 'ziarenka; komórki kwaso- lub zasadochłonne, podobne'],
         ['fuksyna aldehydowa', 'A brązowopurpurowe, B brązowopomarańczowe'],
         ['immunohistochemia', 'pewne rozpoznanie po hormonie']],
    str='457–459',
    polacz=['k-20-komorki-b', 'k-20-hormony-wyspy'],
    swiat=SID['k-20-komorki-a']['swiat'])

karta(
    'k-20-komorki-d', ['k-20-komorki-d', 'k-20-komorki-pp'],
    t='Hamulce: somatostatyna z D i polipeptyd z PP',
    la='endocrinocyti D (delta) et PP', en='Delta cells, PP cells and the diffuse neuroendocrine system',
    kr='Komórki D (5–10%) wydzielają somatostatynę (1650 Da), która z bliska tłumi inne hormony wyspy. Rzadkie '
       'komórki PP, częstsze w głowie, dają polipeptyd trzustkowy (4200 Da), hamujący sok trzustkowy, żółć i jelita.',
    wi=p('Rozsiane pojedynczo komórki D, dużo mniej liczne niż A i B, spotkasz przy brzegu i głębiej, pomiędzy '
         'komórkami B. Ich somatostatyna to mistrzyni mówienia „stop”: działa parakrynnie (na sąsiadki, bez krążenia '
         'po ciele), przycisza insulinę i glukagon. Znana też z innych miejsc: blokuje hormon wzrostu (GH) i '
         'tyreotropinę (TSH) w przednim płacie przysadki oraz kwas solny z komórek okładzinowych. Leki naśladujące ten '
         'hormon (np. oktreotyd) tłumią wydzielanie w guzach hormonalnych.',
         'PP to czwarty, skromny typ, najłatwiejszy do znalezienia w wyspach głowy, na schemacie rysowany na samym '
         'skraju. Jego peptyd ma niemal przeciwne oblicza: komórki główne żołądka pobudza, a wyhamowuje odpływ żółci, '
         'dopływ wodorowęglanów i enzymów trzustkowych oraz perystaltykę. Jego stężenie rośnie po posiłku, zwłaszcza '
         'białkowym.',
         'W wyspie bywa też kilka komórek jak w jelicie; pojedyncze tkwią również w pęcherzykach i przewodach i '
         'produkują inne hormony trawienne. Komórki enterochromochłonne (barwią się solami chromu) z trzustki, jelita '
         'i dróg oddechowych tworzą razem z pokrewnymi rozproszony układ neuroendokrynowy, DNES, wydzielający peptydy '
         'i aminy, np. serotoninę.'),
    punkty=['D: somatostatyna, działanie miejscowe',
            'Somatostatyna hamuje też GH, TSH i HCl',
            'PP: częste w głowie, rzadkie ogółem',
            'Polipeptyd trzustkowy: pobudza komórki główne',
            'DNES: komórki hormonalne rozsiane w nabłonkach'],
    tab=[['Komórka', 'Hormon', 'Pobudza', 'Hamuje'],
         ['D, 5–10%', 'somatostatyna, 1650 Da', '—', 'hormony wyspy, GH, TSH, HCl'],
         ['PP, rzadkie', 'polipeptyd, 4200 Da', 'komórki główne', 'żółć, HCO₃⁻, enzymy, ruchy jelit']],
    str='457–459',
    polacz=['k-20-hormony-wyspy', 'k-okladzinowa', 'k-glowna', 'k-jc-dokrewne'],
    swiat='Pojedyncze pomarańczowe komórki z krótkimi wypustkami ku sąsiadkom i rzadsze zielone; gdy pomarańczowe '
          'wypuszczają kuleczki, strumyczki insuliny i glukagonu na chwilę rzedną.')

# ---------------------------------------------------------------- wyspa-srodek
karta(
    'k-20-komorki-b', ['k-20-komorki-b', 'k-20-cukrzyca'],
    t='Komórki B, insulina i dwa typy cukrzycy',
    la='endocrinocyti B (beta); insulinum; diabetes mellitus', en='Beta cells, insulin and diabetes mellitus',
    kr='Komórki B (beta), ok. 70% wyspy, leżą głównie w środku i dają insulinę: dwa łańcuchy spięte mostkami '
       'dwusiarczkowymi. Wpuszcza ona glukozę do komórek. Autoimmunologiczne zniszczenie B to cukrzyca typu 1.',
    wi=p('Serce wyspy należy do najliczniejszych mieszkanek. Ich produkt, nazwany od łacińskiego insula (wyspa), waży '
         '5700–6000 Da. Powstaje jako proinsulina, z której przed wydzieleniem wycina się peptyd C; oba kawałki '
         'trafiają do krwi w równej liczbie cząsteczek.',
         'W mikroskopie elektronowym to typowe wytwórnie peptydów: szorstka siateczka, Golgi i ziarna, które u różnych '
         'komórek mają odmienną wielkość, kształt i „czarność”. W fuksynie aldehydowej ich ziarnistości są '
         'brązowopomarańczowe.',
         'Insulina działa na wiele tkanek. W mięśniach i tkance tłuszczowej przesuwa transportery GLUT4 do błony, '
         'dzięki czemu cukier znika z krwi.',
         'Gdy ten sygnał zawodzi, komórki nie mogą pobierać glukozy, która gromadzi się w osoczu (hiperglikemia): to '
         'cukrzyca. W typie 1 brakuje samych producentów. W typie 2 są na miejscu, lecz wytwarzają za mało w stosunku '
         'do potrzeb, a tkanki obwodowe odpowiadają słabo lub wcale. Sprzyja mu otyłość oraz złożone, słabo jeszcze '
         'poznane tło genetyczne.'),
    punkty=['Udział: ok. 70%, środek wyspy',
            'Insulina: dimer, mostki S–S, 5700–6000 Da',
            'Działanie: glukoza do komórek, glikemia spada',
            'Typ 1 (IDDM): autoagresja, konieczna insulina',
            'Typ 2 (NIDDM): niedobór względny i oporność'],
    tab=[['Cecha', 'Cukrzyca typu 1', 'Cukrzyca typu 2'],
         ['inna nazwa', 'insulinozależna (IDDM)', 'insulinoniezależna (NIDDM)'],
         ['komórki B', 'zniszczone', 'obecne, ale niewydolne'],
         ['tkanki docelowe', 'reagują na podaną insulinę', 'oporne lub bez odpowiedzi'],
         ['tło', 'autoimmunologiczne', 'otyłość, wiele genów'],
         ['leczenie', 'regularne wstrzyknięcia insuliny', 'dieta, ruch, leki, czasem insulina']],
    klin='Peptyd C we krwi pokazuje, ile insuliny robi własna trzustka (podana w zastrzyku go nie zawiera). '
         'W typie 1 jest bardzo niski. Hiperglikemia daje wielomocz i pragnienie, bo glukoza ucieka z moczem i ciągnie '
         'wodę. W typie 1 grozi też kwasica ketonowa: bez insuliny rozpad tłuszczu nie ma hamulca.',
    str='457–459',
    polacz=['k-20-hormony-wyspy', 'k-20-komorki-a'],
    swiat='Gęste sznury fioletowych komórek przetkane naczyniami; gdy cukier skacze, płynie deszcz drobin insuliny. '
          'W przygasłym zakątku fioletowych komórek brakuje i gromadzą się złote drobiny cukru.')

karta(
    'k-20-hormony-wyspy', ['k-20-hormony-wyspy'],
    t='Próg 70 mg/dl: glukoza i nerwy sterują wyspą',
    la='regulatio secretionis insularum', en='Glucose and nerve control of islet secretion',
    kr='Za punkt odniesienia służy glikemia na czczo 70 mg/dl. Powyżej niej komórki B uwalniają insulinę, a A '
       'milkną; poniżej rusza glukagon. Układ współczulny sprzyja glukagonowi i hamuje insulinę, przywspółczulny '
       'zwiększa oba.',
    wi=p('Wyspa jest termostatem cukru z dwoma przeciwnymi wyjściami. To antagonistyczne działanie pozwala utrzymać '
         'stężenie w wąskich granicach (homeostaza). Liczbę 70 podaje Junqueira; laboratoria przyjmują na czczo zakres '
         'mniej więcej 70–99 mg/dl.',
         'Jak komórka B „mierzy” cukier? Glukoza wchodzi przez transporter GLUT i jest spalana, rośnie ilość ATP, '
         'zamykają się zależne od niego kanały potasowe (K_ATP), błona się depolaryzuje, otwierają się kanały '
         'wapniowe, a napływ Ca²⁺ wypycha ziarna na zewnątrz. Im więcej paliwa, tym więcej insuliny.',
         'Drugi głos należy do układu autonomicznego. Zakończenia obu jego części przylegają ciasno tylko do około '
         'jednej dziesiątej komórek A, B i D. Pozostałe dowiadują się przez neksusy (złącza szczelinowe), którymi od '
         'sąsiadki do sąsiadki płyną jony i metabolity. W stresie włókna współczulne dosypują paliwa do krwi, a '
         'przywspółczulne przy trawieniu pobudzają wydzielanie obu przeciwników.',
         'Wyrzut insuliny ma dwie fazy: szybką, z gotowych ziaren, i powolniejszą, trwałą. Glukoza wypita daje większą '
         'odpowiedź niż ta sama dawka w kroplówce, bo jelito dokłada hormony inkretynowe (GIP i GLP-1).'),
    punkty=['Glukoza w górę: insulina tak, glukagon nie',
            'Glukoza w dół: rusza glukagon',
            'Czujnik komórki B: ATP → K_ATP → Ca²⁺',
            'Nerwy: ok. 10% komórek, reszta przez neksusy'],
    tab=[['Bodziec', 'Insulina', 'Glukagon'],
         ['dużo glukozy', 'rośnie', 'maleje'],
         ['mało glukozy', 'maleje', 'rośnie'],
         ['układ współczulny', 'maleje', 'rośnie'],
         ['układ przywspółczulny', 'rośnie', 'rośnie']],
    klin='Pochodne sulfonylomocznika (leki na cukrzycę typu 2) zamykają kanały K_ATP i wymuszają wyrzut insuliny, '
         'dlatego mogą wywołać zbyt niski cukier.',
    str='457, 459',
    polacz=['k-20-komorki-a', 'k-20-komorki-b', 'k-20-komorki-d'],
    swiat=SID['k-20-hormony-wyspy']['swiat'])

karta(
    'k-20-naczynia-wyspy', ['k-20-naczynia-wyspy'],
    t='Tętniczki wyspy: krew od obwodu do środka',
    la='arteriolae et vasa capillaria insulae', en='Arterial supply and flow direction in the islet',
    kr='Do każdej wyspy wnika kilka tętniczek. Wśród komórek obwodu dzielą się na okienkowe włośniczki, które '
       'zbiegają się w centrum; krew mija więc najpierw brzeg z komórkami A, potem rdzeń z B, i dopiero wypływa.',
    wi=p('Widzisz grubsze naczynie przebijające torebkę? Takich wejść jest kilka. Każde szybko rozpada się na cienkie '
         'rurki pomiędzy zewnętrznymi sznurami. Rurki kierują się do wnętrza, łączą tam i dopiero stamtąd biegną '
         'naczynia wyprowadzające. Po drodze ich cienka, okienkowa ściana pozwala na szybką wymianę w obie strony.',
         'Narząd dokrewny nie ma przewodów, więc krwiobieg to jedyna droga zbytu. Dlatego niemal każda komórka styka '
         'się z kapilarą, a wyspy dostają znacznie większą porcję krwi trzustki, niż wynikałoby z ich drobnej '
         'objętości. Ta sama krew przynosi informację o stężeniu glukozy, czyli zlecenie, i od razu zabiera odpowiedź.',
         'Kierunek ma sens sygnałowy: to, co uwolnią mieszkanki obrzeża, może dopłynąć do tych w środku, zanim opuści '
         'skupisko. Taki porządek opisuje podręcznik; u człowieka poszczególne typy bywają mocniej przemieszane, więc '
         'nie traktuj schematu jak sztywnej mapy. Na zwykłym preparacie tętniczki trudno wyłapać, za to przy większym '
         'powiększeniu widać gęstą plątaninę jasnych szczelin z krwinkami.'),
    punkty=['Wejście: kilka tętniczek na wyspę',
            'Rozgałęzienie: wśród komórek obwodu',
            'Zbieg włośniczek: w centrum',
            'Typ naczyń: włosowate okienkowe'],
    str='458',
    polacz=['k-20-krew-z-wyspy', 'k-20-komorki-a', 'k-20-komorki-b'],
    swiat=SID['k-20-naczynia-wyspy']['swiat'])

# ---------------------------------------------------------------- naczynie-wyspy
karta(
    'k-20-krew-z-wyspy', ['k-20-okienka', 'k-20-krew-z-wyspy'],
    t='Okienka i obieg wrotny: z wyspy do pęcherzyków',
    la='vasa capillaria fenestrata; vasa efferentia insulae', en='Fenestrated capillaries and the islet-acinar flow',
    kr='Śródbłonek włośniczek wyspy ma okienka, przez które hormony łatwo trafiają do krwi. Ta płynie potem do '
       'otaczających pęcherzyków, więc insulina, glukagon i somatostatyna działają parakrynnie także na produkcję '
       'enzymów.',
    wi=p('Płyniesz wewnątrz kapilary. Ściana jest ścieniała jak bibułka i podziurawiona porami o średnicy '
         'kilkudziesięciu nanometrów. Peptydy nie muszą więc przeciskać się przez grubą barierę, a pasma komórek leżą '
         'tuż obok. Takie naczynia widać między sznurami nawet po zwykłym HE.',
         'Od zewnątrz towarzyszy im skąpa tkanka łączna siateczkowa, ta sama, która buduje torebkę. W barwieniu '
         'fuksyną aldehydową z jasną zielenią świeci na zielono, co ładnie obrysowuje granice.',
         'Przy wyjściu czeka niespodzianka: naczynia odprowadzające nie wracają od razu do dużych żył, lecz rozpadają '
         'się jeszcze raz wokół gron zewnątrzwydzielniczych. To miejscowy układ wrotny (dwie sieci włosowate jedna za '
         'drugą). Sąsiednie pęcherzyki kąpią się w wysokim stężeniu hormonów, zanim te rozcieńczą się w całym ciele. '
         'Dzięki temu część dokrewna może regulować zarówno własne komórki, jak i pracę fabryki enzymów.',
         'Tym sposobem insulina może wspierać w sąsiednich gronach wytwarzanie enzymów, na przykład amylazy, a '
         'somatostatyna i polipeptyd trzustkowy mogą przyhamować ich wydzielanie. Jeden narząd, dwie części, które '
         'rozmawiają przez wspólny strumyk.'),
    punkty=['Śródbłonek: okienkowy',
            'Zrąb: włókna siateczkowe, zielone z jasną zielenią',
            'Kierunek: wyspa → pęcherzyki wokół',
            'Parakrynnie: insulina, glukagon, somatostatyna'],
    str='457–458',
    polacz=['k-20-naczynia-wyspy', 'k-16-pecherzyk-trzustkowy'],
    swiat='Przejrzysta ściana z grupami maleńkich okienek, przez które przeświecają fiolet i róż komórek; drobiny '
          'hormonów wpadają do środka, a dalej włośniczka rozlewa się siecią wokół gron pęcherzyków.')

# ---------------------------------------------------------------- nowe fakty z książki
NOWE_FAKTY = [
    # (prefiks, strona, waga, karta, fakt, gdzie)
    ('J16-F', '334', 2, 'k-16-trzustka-regulacja',
     'CCK pochodzi z komórek I jelita cienkiego; pobudza enzymy trzustki i skurcz pęcherzyka żółciowego, hamuje HCl.',
     'tab. 15-1'),
    ('J16-F', '334', 2, 'k-16-trzustka-regulacja',
     'Sekretyna pochodzi z komórek S jelita cienkiego; daje wodę i HCO3⁻ w trzustce i pęcherzyku, hamuje HCl i '
     'opróżnianie żołądka.', 'tab. 15-1'),
    ('J16-F', '334', 3, 'k-16-trzustka-regulacja',
     'Komórki DNES typu otwartego sięgają wierzchołkiem światła i mają tam chemoreceptory.', 'komórki enteroendokrynowe'),
    ('J16-F', '369', 2, 'k-16-trzustka-regulacja',
     'Wydzielanie CCK pobudzają tłuszcze zawarte w pokarmie w jelicie cienkim.', 'pęcherzyk żółciowy'),
    ('J16-F', '415', 2, 'k-16-wstawka-trzustki',
     'W mukowiscydozie wadliwy CFTR (kanał Cl⁻) powoduje gęstą wydzielinę w drogach oddechowych i przewodzie '
     'pokarmowym.', 'aspekty kliniczne: gruczoły potowe'),
    ('J16-F', '371', 3, 'k-16-komorka-pecherzykowa',
     'Komórka pęcherzykowa ma liczne kompleksy Golgiego i obfitą szorstką siateczkę.', 'podsumowanie rozdziału 16'),
    ('J16-W', '457', 2, 'k-20-komorki-d',
     'Komórki rozproszonego układu neuroendokrynowego wytwarzają peptydy i aminy, np. serotoninę.', 'DNES'),
    ('J16-W', '459', 3, 'k-20-komorki-d',
     'Komórki enterochromochłonne zawdzięczają nazwę barwieniu solami chromu.', 'DNES'),
]

# ---------------------------------------------------------------- budowa
J_STARE = [k['id'] for k in STARE if k['zr'] == 'J']
nowe_id = {s: nid for nid, d in N.items() for s in d['zast']}

# stare id z innych części -> nowe (jeśli ich tresc2 już jest)
inne_zast, inne_id = {}, set()
for f in sorted(glob.glob(os.path.join(GRA, 'tresc2', 'karty_*.json'))):
    if f.endswith('karty_F.json'):
        continue
    try:
        dane = json.load(open(f, encoding='utf-8'))
    except ValueError:
        continue
    for k in dane:
        inne_id.add(k['id'])
        for z in k.get('zast', []):
            inne_zast[z] = k['id']


def przemapuj(i):
    return nowe_id.get(i, inne_zast.get(i, i))


KOLEJNOSC = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin', 'str',
             'preparat', 'polacz', 'swiat', 'zast']
KARTY = []
dodane = set()
for stara in STARE:
    if stara['zr'] == 'B':
        KARTY.append(stara)
        continue
    nid = stara['id']
    if nid not in N:
        continue
    k = dict(N[nid], id=nid, zr='J', kraina=stara['kraina'], miejsce=stara['miejsce'])
    pol = []
    for i in k.get('polacz', []):
        j = przemapuj(i)
        if j != nid and j not in pol:
            pol.append(j)
    k['polacz'] = pol
    KARTY.append({pole: k[pole] for pole in KOLEJNOSC if pole in k})
    dodane.add(nid)
assert dodane == set(N), set(N) - dodane

lista = []
for f in LISTA0:
    r = dict(f)
    if r.get('karta'):
        r['karta'] = przemapuj(r['karta'])
    lista.append(r)
numer = {pref: max(int(f['id'][len(pref):]) for f in LISTA0 if f['id'].startswith(pref)) for pref in ('J16-F', 'J16-W')}
for pref, strona, waga, kid, fakt, gdzie in NOWE_FAKTY:
    numer[pref] += 1
    lista.append({'id': '%s%03d' % (pref, numer[pref]), 'str': strona, 'fakt': fakt, 'waga': waga,
                  'karta': kid, 'gdzie': gdzie})

os.makedirs(os.path.join(GRA, 'tresc2'), exist_ok=True)
for nazwa, dane in (('karty_F.json', KARTY), ('lista_F.json', lista)):
    with open(os.path.join(GRA, 'tresc2', nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)
        fh.write('\n')

# ---------------------------------------------------------------- sprawdzian
KARTY = wczytaj('tresc2', 'karty_F.json')
lista = wczytaj('tresc2', 'lista_F.json')
J = [c for c in KARTY if c['zr'] == 'J']
bledy = []

wszystkie = [z for c in J for z in c['zast']]
for i in J_STARE:
    if wszystkie.count(i) != 1:
        bledy.append('stara karta %s w zast %d razy' % (i, wszystkie.count(i)))
bledy += ['zast wskazuje nieznaną kartę ' + i for i in set(wszystkie) - set(J_STARE)]
for c in J:
    if c['id'] not in c['zast']:
        bledy.append('id spoza zast: ' + c['id'])
    bledy += ['%s: łączy krainy (%s)' % (c['id'], z) for z in c['zast'] if SID[z]['kraina'] != c['kraina']]
if [c for c in STARE if c['zr'] == 'B'] != [c for c in KARTY if c['zr'] == 'B']:
    bledy.append('karty B zmienione')

idn = {c['id'] for c in J}
w12 = [f for f in lista if f['waga'] in (1, 2)]
ok12 = [f for f in w12 if f.get('karta') in idn]
bledy += ['fakt bez karty ' + f['id'] for f in w12 if f.get('karta') not in idn]
bledy += ['fakt zgubiony ' + f['id'] for f in LISTA0 if f['id'] not in {x['id'] for x in lista}]
bez = [f['id'] for f in lista if not f.get('karta')]


def slowa(s):
    return [w for w in s.split() if re.search(r'\w', w)]


kr_l, wi_l = [], []
for c in J:
    a, b = len(slowa(c['kr'])), len(slowa(c['wi']))
    ak = len(c['wi'].split('\n\n'))
    kr_l.append(a)
    wi_l.append(b)
    if not 25 <= a <= 45:
        bledy.append('kr %s: %d' % (c['id'], a))
    if not 130 <= b <= 260:
        bledy.append('wi %s: %d' % (c['id'], b))
    if not 2 <= ak <= 4:
        bledy.append('akapity %s: %d' % (c['id'], ak))
    if not 3 <= len(c['punkty']) <= 6:
        bledy.append('punkty %s: %d' % (c['id'], len(c['punkty'])))
    if 'tab' in c and len({len(r) for r in c['tab']}) != 1:
        bledy.append('tab nierówna ' + c['id'])


def tokeny(s):
    return re.findall(r'[^\W_]+', s.lower())


surowy = open(KSIAZKA, encoding='utf-8', errors='replace').read()
wersje = [surowy, re.sub(r'(\w)[-­—]\s*\n\s*', r'\1', surowy)]
szostki = set()
for w in wersje:
    t = tokeny(w)
    szostki.update(tuple(t[i:i + 6]) for i in range(len(t) - 5))


def teksty(c):
    for k in ('t', 'kr', 'wi', 'klin', 'swiat'):
        if c.get(k):
            yield k, c[k]
    for x in c.get('punkty') or []:
        yield 'punkty', x
    for r in c.get('tab') or []:
        yield 'tab', ' '.join(r)


wspolne = []
for c in J:
    for k, s in teksty(c):
        t = tokeny(s)
        for i in range(len(t) - 5):
            g = tuple(t[i:i + 6])
            if g in szostki:
                wspolne.append((c['id'], k, ' '.join(g)))
bledy += ['6 słów %s [%s]: %s' % w for w in wspolne]

STOP = set('jest oraz który która które tego tych jako przez przy więc czyli także albo tylko niej nich jego jeszcze'.split())


def rdzenie(c):
    s = ' '.join([c['t'], c['kr'], c['wi']] + c['punkty'])
    return {w[:5] for w in tokeny(s) if len(w) >= 4 and w not in STOP}


pary = []
for a, b in itertools.combinations(J, 2):
    x, y = rdzenie(a), rdzenie(b)
    pary.append((len(x & y) / len(x | y), a['id'], b['id']))
pary.sort(reverse=True)
bledy += ['podobne %.0f%% %s %s' % (100 * q, a, b) for q, a, b in pary if q > 0.40]
if len({c['t'] for c in KARTY}) != len(KARTY):
    bledy.append('powtórzone tytuły')

idw = {c['id'] for c in KARTY}
obce = sorted({x for c in J for x in c['polacz'] if x not in idw})
bledy += ['polacz na usuniętą kartę ' + x for x in obce if x in SID]

sJ = [c for c in STARE if c['zr'] == 'J']
slow0 = sum(len(slowa(c.get('wi', ''))) + len(slowa(c['kr'])) for c in sJ)
slow1 = sum(kr_l) + sum(wi_l)
reszta = sum(len(slowa(s)) for c in J for k, s in teksty(c) if k in ('punkty', 'tab', 'klin'))
reszta0 = sum(len(slowa(s)) for c in sJ for k, s in teksty(c) if k in ('punkty', 'tab', 'klin'))
print('karty J: %d -> %d (-%.1f%%), B: %d' % (len(sJ), len(J), 100 * (1 - len(J) / len(sJ)), len(KARTY) - len(J)))
print('fakty: %d (było %d); waga 1+2 przypisane %d/%d; bez karty: %s' % (
    len(lista), len(LISTA0), len(ok12), len(w12), bez))
print('kr: %d-%d słów; wi: %d-%d słów (średnio %d); kr+wi razem %d -> %d (%+.0f%%)' % (
    min(kr_l), max(kr_l), min(wi_l), max(wi_l), sum(wi_l) / len(wi_l), slow0, slow1, 100 * (slow1 / slow0 - 1)))
print('punkty+tab+klin: %d -> %d słów; razem z kr i wi %d -> %d (%+.0f%%)' % (
    reszta0, reszta, slow0 + reszta0, slow1 + reszta, 100 * ((slow1 + reszta) / (slow0 + reszta0) - 1)))
print('wspólne ciągi 6 słów: %d; maks. podobieństwo pary: %.0f%% (%s / %s)' % (
    len(wspolne), 100 * pary[0][0], pary[0][1], pary[0][2]))
print('polacz poza częścią F:', obce, '| zmapowane z innych części:', len(inne_zast))
print('BŁĘDY:', len(bledy))
for b in bledy:
    print(' ', b)
