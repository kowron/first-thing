# -*- coding: utf-8 -*-
"""Lista kontrolna części H: Junqueira rozdz. 16, od nagłówka „PRZEWÓD I PĘCHERZYK ŻÓŁCIOWY” (s. 368) do końca rozdziału (s. 372):
tekst, ryc. 16-19 i 16-20, ramka o kamicy, podsumowanie, pytania i przypadki. Fakty powtarzające treść części E–G
wskazują na istniejące karty E–G (bez dublowania kart).
Krotka: (str, waga, karta|None, gdzie, fakt, [dlaczego])."""

F = []


def s(strona, gdzie):
    def f(waga, karta, fakt, dlaczego=None):
        F.append((strona, waga, karta, gdzie, fakt, dlaczego))
    return f


def K(x):
    return 'k-16-' + x


# ————— PRZEWÓD I PĘCHERZYK ŻÓŁCIOWY: tekst —————
f = s('368', 'tekst: Przewód i pęcherzyk żółciowy (akapit 1)')
f(1, K('drogi-zolciowe'), 'Żółć z hepatocytów płynie kolejno kanalikami żółciowymi, drobnymi przewodami i coraz grubszymi przewodami wyższych rzędów.')
f(1, K('drogi-zolciowe'), 'Drogi te zlewają się stopniowo w zbieżne drzewo, którego pniem jest przewód wątrobowy wspólny.')
f(1, K('drogi-zolciowe'), 'Przewód wątrobowy wspólny spotyka się z przewodem pęcherzykowym, który prowadzi od pęcherzyka żółciowego.')
f(1, K('przewod-zolciowy'), 'Po tym połączeniu droga do dwunastnicy nosi nazwę przewodu żółciowego wspólnego (ryc. 16-19).')

f = s('368–369', 'tekst: Przewód i pęcherzyk żółciowy (ściana przewodów)')
f(1, K('cholangiocyty'), 'Przewody wątrobowe, pęcherzykowy i żółciowy wspólny wyściela błona śluzowa z nabłonkiem jednowarstwowym walcowatym.')
f(1, K('cholangiocyty'), 'Komórki tego nabłonka to cholangiocyty.')
f(2, K('przewody-warstwy'), 'Tkanka pod nabłonkiem przewodów żółciowych (blaszka właściwa i warstwa podśluzowa) jest dość cienka.')
f(2, K('przewod-pecherzykowy'), 'W niektórych odcinkach przewodu pęcherzykowego ściana zawiera gruczoły śluzowe.')
f(2, K('przewody-warstwy'), 'Od zewnątrz przewody obejmuje cienka warstwa mięśniówki.')
f(1, K('przewody-warstwy'), 'Mięśniówka gładka przewodu grubieje, im bliżej dwunastnicy.')
f(1, K('zwieracz'), 'W brodawce dwunastniczej mięśniówka tworzy zwieracz, który reguluje dopływ żółci do jelita cienkiego.')

f = s('369', 'tekst: pęcherzyk żółciowy (budowa)')
f(1, K('pecherzyk'), 'Pęcherzyk żółciowy to narząd z jamą w środku, o kształcie gruszki (ryc. 16-19).')
f(2, K('pecherzyk'), 'Jest przymocowany do spodu wątroby.')
f(1, K('pecherzyk'), 'Mieści 30–50 ml zagęszczonej żółci.')
f(1, K('pecherzyk-sciana'), 'Błona śluzowa ściany pęcherzyka to nabłonek jednowarstwowy walcowaty z blaszką właściwą.')
f(1, K('pecherzyk-sciana'), 'Błona mięśniowa jest cienka, a jej pęczki biegną w kilku kierunkach.')
f(1, K('pecherzyk-sciana'), 'Z zewnątrz ścianę okrywa przydanka albo błona surowicza (ryc. 16-20a).')
f(1, K('pecherzyk-nablonek'), 'Błona śluzowa układa się w liczne fałdy, widoczne szczególnie przy pustym pęcherzyku.')

f = s('369', 'tekst: pęcherzyk żółciowy (zagęszczanie i opróżnianie)')
f(1, K('pompy-sodowe'), 'Komórki wyściółki pęcherzyka mają wyraźne mitochondria.')
f(1, K('pecherzyk-mikrokosmki'), 'Komórki wyściółki pęcherzyka mają mikrokosmki.')
f(1, K('przestrzenie-miedzykomorkowe'), 'Między komórkami wyściółki pęcherzyka są duże przestrzenie.')
f(1, K('zageszczanie'), 'Te trzy cechy wskazują na czynny transport wody, potrzebny do zagęszczania żółci (ryc. 16-20b).')
f(1, K('pompy-sodowe'), 'Najpierw pompują pompy Na⁺ w błonie podstawno-bocznej, potem woda z żółci przechodzi biernie.')
f(1, K('cck'), 'Zgromadzoną żółć wypycha do dwunastnicy skurcz mięśniówki pęcherzyka, wywołany przez cholecystokininę (CCK).')
f(1, K('cck'), 'CCK uwalniają komórki enteroendokrynne jelita cienkiego.')
f(1, K('cck'), 'Do uwolnienia CCK pobudzają tłuszcze z pokarmu obecne w jelicie cienkim.')
f(2, K('cck'), 'Pęcherzyk usuwa się przy jego niedrożności lub przewlekłym zapaleniu; żółć spływa wtedy z wątroby prosto do jelit.')
f(2, K('cck'), 'Według podręcznika usunięcie pęcherzyka ma kilka poważnych następstw dla trawienia.')

# ————— ryc. 16-19 —————
f = s('369', 'ryc. 16-19 (drogi żółciowe i pęcherzyk; podpis i opisy)')
f(1, K('drogi-zolciowe'), 'Lewy i prawy przewód wątrobowy łączą się w przewód wątrobowy wspólny.')
f(1, K('przewod-zolciowy'), 'Przewód wątrobowy wspólny i przewód pęcherzykowy po zespoleniu dają przewód żółciowy wspólny.')
f(1, K('cholangiocyty'), 'Wszystkie przewody transportujące żółć wyścielają cholangiocyty sześcienne albo niskie walcowate.')
f(2, K('cholangiocyty'), 'Są podobne do komórek drobnych przewodów żółciowych wewnątrz wątroby.')
f(1, K('banka'), 'W bańce wątrobowo-trzustkowej zbiegają się przewód żółciowy wspólny i główny trzustkowy.')
f(1, K('banka'), 'Bańka otwiera się do dwunastnicy na brodawce większej (brodawce Vatera).')
f(2, K('banka'), 'Dodatkowy przewód trzustkowy ma własne ujście na brodawce mniejszej.')
f(1, K('banka'), 'Żółć i sok trzustkowy mieszają się jeszcze przed wypłynięciem do światła dwunastnicy.')
f(1, K('zwieracz'), 'Na schemacie bańka wątrobowo-trzustkowa ma własny zwieracz.')
f(2, K('pecherzyk'), 'Na schemacie pęcherzyk jest magazynem żółci.')

# ————— ryc. 16-20 —————
f = s('370', 'ryc. 16-20 (pęcherzyk żółciowy: HE i TEM, podpis)')
f(1, K('pecherzyk'), 'Pęcherzyk to worek, który przechowuje i zagęszcza żółć, a po posiłku oddaje ją do dwunastnicy.')
f(2, K('pecherzyk-sciana'), '(a) Ścianę tworzy głównie mocno pofałdowana błona śluzowa: nabłonek walcowaty na typowej blaszce właściwej.')
f(1, K('pecherzyk-sciana'), '(a) Pęczki mięśni są ułożone w każdą stronę i dzięki temu zbiornik łatwo się opróżnia.')
f(1, K('pecherzyk-sciana'), '(a) Przydanka jest tam, gdzie pęcherzyk styka się z wątrobą, a błona surowicza na powierzchni odsłoniętej.')
f(1, K('pecherzyk-mikrokosmki'), '(b) Komórki są przystosowane do pobierania wody przez mikrokosmki na swoim szczycie.')
f(1, K('przestrzenie-miedzykomorkowe'), '(b) Wodę oddają do przestrzeni międzykomórkowych wzdłuż pofałdowanych błon podstawno-bocznych.')
f(1, K('naczynia-blaszki'), '(b) Z tych przestrzeni wodę szybko zabierają naczynia włosowate blaszki właściwej.')
f(1, K('pompy-sodowe'), '(b) Liczne mitochondria zasilają pompowanie jonów i przenoszenie wody.')
f(2, K('pecherzyk-nablonek'), '(b) Rozsiane przy szczycie komórek ziarnistości wydzielnicze zawierają śluz.')
f(3, None, '(a) Preparat HE w powiększeniu 60×; (b) obraz z transmisyjnego mikroskopu elektronowego 5600×.', 'dane techniczne zdjęć')

# ————— ramka kliniczna: kamica —————
f = s('370', 'ramka kliniczna: kamica żółciowa')
f(2, K('kamica'), 'Odciąganie wody z żółci w pęcherzyku sprzyja powstawaniu kamieni w pęcherzyku lub drogach żółciowych (kamica, cholelithiasis).')
f(2, K('kamica'), 'Zwykle dotyczy to żółci, w której jest już za dużo jej prawidłowych składników.')
f(2, K('kamica'), 'Przesycenie cholesterolem daje kamienie cholesterolowe, najczęstszą postać choroby.')
f(2, K('kamica'), 'Brązowe lub czarne kamienie barwnikowe (pigmentowe) mogą się tworzyć przy nadmiarze niesprzężonej bilirubiny.')
f(2, K('kamica'), 'Źródłem tego nadmiaru bywa przewlekła hemoliza, np. w anemii sierpowatej.')
f(2, K('kamica'), 'Kamienie mogą zatkać drogi żółciowe.')
f(2, K('kamica'), 'Częściej prowadzą do ostrego lub przewlekłego zapalenia pęcherzyka (cholecystitis).')

# ————— podsumowanie: gruczoły ślinowe (powtórki części E) —————
f = s('371', 'podsumowanie: gruczoły ślinowe')
f(1, K('komorki-surowicze'), 'W śliniankach są komórki surowicze wydzielające białka, zwykle zebrane w okrągłe lub owalne pęcherzyki.')
f(1, K('sluz-mucyny'), 'Są też komórki śluzowe wydzielające śluz, układające się w wydłużone cewki.')
f(1, K('slinianka-przyuszna'), 'Przyusznica ma wyłącznie pęcherzyki surowicze.')
f(1, K('slinianka-podjezykowa'), 'Podjęzykowa jest mieszana, głównie z cewek śluzowych, część z surowiczymi półksiężycami.')
f(1, K('slinianka-podszczekowa'), 'Podżuchwowa też jest mieszana, ale z przewagą pęcherzyków surowiczych.')
f(1, K('wstawka-slinianki'), 'Wydzielinę odbierają wstawki z komórek sześciennych, łączące się w przewody prążkowane z nabłonkiem jednowarstwowym walcowatym.')
f(2, K('przewody-slinianek'), 'Dalej idą większe przewody międzypłacikowe, potem płatowe (wewnątrz i między płatami), na końcu przewody wyprowadzające.')
f(1, K('faldy-podstawne'), 'Komórki prążkowane mają w błonie podstawno-bocznej fałdy z mitochondriami, służące odzyskiwaniu elektrolitów z wydzieliny.')
f(2, K('nablonek-przewodow'), 'Większe przewody wyprowadzające są nietypowe: ich nabłonek bywa wielowarstwowy sześcienny lub walcowaty.')

f = s('371', 'podsumowanie: trzustka')
f(2, 'k-20-wyspy-gdzie', 'Wyspy z komórek dokrewnych są rozrzucone w części zewnątrzwydzielniczej, która tworzy zdecydowaną większość trzustki.')
f(1, K('enzymy-trzustkowe'), 'Surowicze komórki pęcherzyków dostarczają do dwunastnicy hydrolityczne enzymy trawienne.')
f(1, K('komorka-pecherzykowa'), 'Komórka pęcherzykowa jest piramidalna, z dużym jądrem u podstawy, obfitą RER i licznymi aparatami Golgiego.')
f(1, K('ziarna-zymogenu'), 'Ziarna zymogenu leżą w wąskim szczycie komórki pęcherzykowej.')
f(1, K('wstawka-trzustki'), 'Wstawki to najmniejsze przewody odprowadzające z pęcherzyków trzustki.')
f(1, K('komorki-srodpecherzykowe'), 'Komórki śródpęcherzykowe zaczynają wstawki, sięgając do światła pęcherzyka.')
f(1, K('wodoroweglany'), 'Wydzielane przez nie HCO3⁻ zobojętniają kwaśną treść przechodzącą z żołądka do dwunastnicy.')

f = s('371', 'podsumowanie: wątroba')
f(1, K('hepatocyty'), 'Hepatocyty to duże komórki nabłonkowe.')
f(1, K('jadra'), 'Mają duże, centralne jądra, często poliploidalne i podwójne.')
f(1, K('rer'), 'Zawierają obfitą szorstką i gładką siateczkę oraz wiele małych aparatów Golgiego.')
f(1, K('watroba-funkcje'), 'Pracują dokrewnie (białka osocza) i zewnątrzwydzielniczo (żółć), magazynują glikogen i odtruwają w SER oraz peroksysomach.')
f(1, K('placik'), 'Nieregularne blaszki hepatocytów tworzą wielościenne płaciki i biegną promieniście ku małej żyle środkowej.')
f(1, K('przestrzen-wrotna'), 'Płaciki otacza skąpa tkanka łączna, obfitsza tam, gdzie stykają się trzy płaciki (przestrzenie wrotne).')
f(1, K('chlonka'), 'Przestrzeń wrotna (bramno-żółciowa) zawiera małe naczynie chłonne obok triady.')
f(1, K('triada'), 'Triada to żyłka międzypłacikowa (z żyły wrotnej), tętniczka (z tętnicy wątrobowej) i przewodzik żółciowy.')
f(1, K('zyla-wrotna-mp'), 'Żyłka i tętniczka międzypłacikowe uchodzą do zatok między blaszkami hepatocytów.')
f(1, K('zatoki'), 'W zatokach miesza się krew bogata w pokarm z bogatą w tlen i płynie obok komórek do żyły środkowej.')
f(1, K('srodblonek-okienka'), 'Śródbłonek zatok jest przerywany i porowaty.')
f(1, K('przestrzen-dissego'), 'W przestrzeni Dissego, między śródbłonkiem a hepatocytami, zachodzi wymiana z osoczem.')
f(1, K('kupffer'), 'Liczne makrofagi Kupffera usuwają zużyte erytrocyty i uwalniają żelazo oraz bilirubinę, którą wychwytują hepatocyty.')
f(1, K('gwiazdziste'), 'W przestrzeniach okołozatokowych leżą komórki gwiaździste (Ito) z licznymi drobnymi kroplami lipidów.')
f(1, K('witamina-a'), 'Krople te są magazynem witaminy A oraz pozostałych witamin tłuszczowych.')
f(1, K('obwodki-zamykajace'), 'Między sąsiednimi hepatocytami biegną kanaliki żółciowe uszczelnione obwódkami zamykającymi.')
f(1, K('sklad-zolci'), 'Komórki wlewają do kanalików wodę oraz to, z czego powstaje żółć, np. bilirubinę i kwasy żółciowe.')
f(1, K('hering'), 'Kanaliki żółciowe płacika zbiegają się w kanaliki Heringa.')
f(1, K('miedzyplacikowe'), 'Te przechodzą w przewody okołopłacikowe, a dalej w międzypłacikowe w przestrzeniach wrotnych.')
f(1, K('przewody-lacza-sie'), 'Ostatecznie przewody łączą się w przewód wątrobowy lewy i prawy.')

f = s('371', 'podsumowanie: przewód i pęcherzyk żółciowy')
f(1, K('cholangiocyty'), 'Poza kanalikami wszystkie drogi żółciowe wyściela pojedyncza warstwa sześciennych lub walcowatych cholangiocytów.')
f(1, K('przewod-pecherzykowy'), 'Przewód pęcherzykowy prowadzi żółć do pęcherzyka, gdzie jest czasowo przechowywana i zagęszczana.')
f(1, K('pecherzyk-nablonek'), 'Błona śluzowa pęcherzyka ma wiele fałdów o dużej powierzchni i dobrze unaczynioną blaszkę właściwą.')
f(1, K('pecherzyk-nablonek'), 'Wyściełają ją walcowate cholangiocyty wyspecjalizowane w wychwytywaniu wody z żółci.')
f(1, K('cck'), 'Gdy w dwunastnicy jest pokarm, CCK z jej komórek enteroendokrynnych kurczy pęcherzyk i żółć płynie przewodem wspólnym.')

# ————— pytania i przypadki (s. 372) —————
f = s('372', 'pytanie 1 (SER)')
f(2, K('ser'), 'U wieloletniego użytkownika narkotyków w hepatocytach rozbudowuje się SER, nie RER, aparat Golgiego, lizosomy ani peroksysomy.')
f = s('372', 'pytanie 2 (zymogeny)')
f(1, K('enzymy-trzustkowe'), 'Zymogeny trzustki są nieczynne, dopóki nie znajdą się w świetle dwunastnicy.')
f(3, K('ziarna-zymogenu'), 'Zymogeny nie powstają w komórkach przewodu ani na wolnych rybosomach, nie są też magazynowane u podstawy komórek.')
f = s('372', 'pytanie 3 (ślinienie)')
f(1, K('unerwienie-slinianek'), 'Pobudzenie przywspółczulne zwiększa objętość wydzieliny ślinianek, a nie podziały ich komórek.')
f = s('372', 'pytanie 4 (cecha części zewnątrzwydzielniczej trzustki)')
f(1, K('komorki-srodpecherzykowe'), 'Znakiem rozpoznawczym części zewnątrzwydzielniczej trzustki są komórki śródpęcherzykowe; przewodów prążkowanych tam nie ma.')
f = s('372', 'pytanie 5 (kanaliki żółciowe)')
f(1, K('obwodki-zamykajace'), 'Światło kanalika jest całkowicie zamknięte połączeniami: nie ma w nim osocza i nie styka się on ze śródbłonkiem.')
f = s('372', 'pytanie 6 (pęcherzyk)')
f(1, K('pecherzyk-nablonek'), 'Pęcherzyk żółciowy wydziela śluz (żółci nie rozcieńcza, tylko ją zagęszcza).')
f(2, K('pecherzyk-sciana'), 'Pęcherzyk nie ma grubej błony podśluzowej i nie jest ze wszystkich stron pokryty błoną surowiczą.')
f = s('372', 'pytanie 7 (przestrzeń Dissego)')
f(1, K('przestrzen-dissego'), 'Przestrzeń Dissego styka się bezpośrednio z hepatocytami; jej zawartość nie uchodzi do kanalików Heringa.')

f = s('372', 'pytanie 8: przypadek (alkohol i żółtaczka)')
f(2, K('przypadek-zoltaczka'), 'Przypadek: 50-latka pije codziennie sześć piw, w weekendy więcej; ma podwyższoną aminotransferazę alaninową (książka mylnie skraca ją „AST”) i zażółcone twardówki.')
f(2, K('przypadek-zoltaczka'), 'Jej bilirubina w surowicy to 2,5 mg/dl przy normie od 0,3 do 1,9 mg/dl.')
f(2, K('przypadek-zoltaczka'), 'Biopsja: zwłóknienie wątroby ze znacznym rozbiciem prawidłowego układu płacików.')
f(2, K('przypadek-zoltaczka'), 'Żółtaczka bierze się tu najpewniej z zaburzonego położenia lub ustawienia hepatocytów.')

f = s('372', 'pytanie 9: przypadek (ślinianka przyuszna)')
f(2, K('przypadek-slinianka'), 'Przypadek: 48-latka ze świądem oczu, suchością w ustach, kłopotami z połykaniem, utratą smaku, chrypką i zmęczeniem.')
f(2, K('przypadek-slinianka'), 'Ma też obrzęk przyusznic, nasilający się od 2 lat ból stawów i częste owrzodzenia w jamie ustnej.')
f(3, K('przypadek-slinianka'), 'Badania: dodatnie przeciwciała przeciwjądrowe (ANA) i czynnik reumatoidalny 70 U/ml (norma poniżej 60, nefelometria).')
f(2, K('przypadek-slinianka'), 'W biopsji przyusznicy są nacieki zapalne w tkance łącznej między płacikami, z uszkodzeniem pęcherzyków i przewodów prążkowanych.')
f(2, K('przypadek-slinianka'), 'Po zniszczeniu przewodów prążkowanych najbardziej cierpi wchłanianie Na⁺ (bardziej niż H₂O, HCO3⁻, Cl⁻ czy Ca²⁺).')

f = s('372', 'pytanie 10: przypadek (choroba von Gierkego)')
f(2, K('przypadek-gierke'), 'Choroba von Gierkego to niedobór glukozo-6-fosfatazy.')
f(2, K('przypadek-gierke'), 'U chorego dziecka powiększają się wątroba i nerki, rozwój się opóźnia, wzrost hamuje, a cukier we krwi spada.')
f(2, K('przypadek-gierke'), 'W miarę postępu choroby w hepatocytach gromadzą się ziarna glikogenu.')

f = s('372', 'klucz odpowiedzi')
f(3, None, 'Klucz odpowiedzi do dziesięciu pytań (1e, 2c, 3a, 4b, 5d, 6c, 7c, 8d, 9a, 10b).', 'porządkowe; każda poprawna odpowiedź jest osobnym faktem wyżej')
