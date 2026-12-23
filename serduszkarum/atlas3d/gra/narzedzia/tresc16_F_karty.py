# -*- coding: utf-8 -*-
"""Karty rozdziału 16, część F: trzustka (Junqueira s. 355–359) oraz tabliczki Bochenka (t. III).
Id i położenia = znaczniki w krainach trzustki (gra/swiat/przewod-trzustkowy.js, pecherzyk-trzustkowy.js, wyspa.js).
Kolejność: droga pod prąd soku, od bańki w głąb gruczołu."""


def J(id, kraina, typ, opis, swiat, poz, t, la, en, kr, wi, str_, widok=None, **kw):
    k = dict(id=id, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=opis, swiat=swiat, **poz), t=t, la=la, en=en,
             kr=kr, wi=wi, str=str_)
    if widok:
        k['swiat'] = widok
    k.update(kw)
    return k


def B(id, kraina, typ, opis, swiat, poz, t, la, en, kr, str_):
    return dict(id=id, zr='B', kraina=kraina, miejsce=dict(typ=typ, opis=opis, swiat=swiat, **poz), t=t, la=la, en=en,
                kr=kr, str=str_)


K = [
    # ============ przewód główny: głowa (świat „trzustkowy”) ============
    B('b-trzustka', 'trzustka-glowa', 'wejscie', 'Tuż za wejściem z bańki, na początku przewodu głównego', 'trzustkowy', {'u': 0.95},
      'Trzustka – gdzie jesteś', 'pancreas', 'Pancreas',
      'Leży w poprzek górnej części jamy brzusznej, przed kręgosłupem i za żołądkiem, między pętlą dwunastnicy a śledzioną.',
      'III 335'),
    J('k-16-przewod-trzustkowy', 'trzustka-glowa', 'sciana', 'Główny przewód w głowie trzustki, niedaleko bańki', 'trzustkowy', {'u': 0.80},
      'Główny przewód trzustkowy', 'ductus pancreaticus', 'Main pancreatic duct',
      'Ta rura biegnie przez całą trzustkę i zbiera sok z mniejszych przewodów. Przy dwunastnicy spotyka przewód żółciowy w bańce na brodawce większej.',
      'Idziesz główną magistralą trzustki. Spływa tu sok z całego gruczołu: z ogona, trzonu i głowy wpadają do niej mniejsze przewody. '
      'Na końcu, tuż przy dwunastnicy, łączy się z przewodem żółciowym wspólnym w bańce wątrobowo-trzustkowej, a ta otwiera się na '
      'brodawce większej. Trzustka ma też drugi przewód, mniejszy, zwany dodatkowym. Idąc pod prąd, oddalasz się od jelita; boczne '
      'ujścia w ścianie to drogi do mniejszych przewodów, które zaprowadzą cię aż do miejsc, gdzie powstają enzymy.',
      '357', 'Szeroki, perłoworóżowy korytarz z przejrzystym sokiem na dnie; z boków co chwilę wpadają strużki z mniejszych przewodów i wszystko płynie ku bańce.',
      polacz=['k-16-sok-trzustkowy', 'k-16-przewody-miedzyplacikowe', 'b-przewod-dodatkowy']),
    J('k-16-sok-trzustkowy', 'trzustka-glowa', 'sciana', 'Środkowa część przewodu w głowie', 'trzustkowy', {'u': 0.60},
      'Sok trzustkowy gasi kwas', 'succus pancreaticus', 'Pancreatic juice',
      'Na dobę płynie tędy ok. 1,5 litra zasadowego soku. W dwunastnicy zobojętnia kwas z żołądka, żeby enzymy trzustki mogły pracować pełną parą.',
      'To, w czym brodzisz, to sok trzustkowy. Część zewnątrzwydzielnicza wytwarza go około półtora litra na dobę i posyła wprost do '
      'dwunastnicy. Tam akurat przychodzi z żołądka mocno zakwaszona papka. Jony wodorowęglanowe (HCO3⁻) z soku zobojętniają kwas i '
      'przestawiają odczyn na zasadowy. To nie ozdobnik: właśnie w takim pH enzymy trzustki działają najlepiej. Sok jest więc '
      'jednocześnie gaśnicą na kwas i skrzynką z narzędziami do trawienia, które za chwilę będą potrzebne w jelicie.',
      '357', 'Przejrzysty, błękitnawy sok płynie dnem i niesie maskotkę w dół; przy każdym bocznym ujściu dołącza kolejna strużka i prąd rośnie.',
      polacz=['k-16-enzymy-trzustkowe', 'k-16-wodoroweglany']),
    J('k-16-enzymy-trzustkowe', 'trzustka-glowa', 'sciana', 'Głębiej w głowie, nad strumieniem soku', 'trzustkowy', {'u': 0.40},
      'Arsenał enzymów – na razie uśpiony', 'enzyma pancreatica; zymogena', 'Pancreatic enzymes and zymogens',
      'W soku płyną enzymy na białka, cukry, tłuszcze i kwasy nukleinowe. Te od białek są uśpione: włącznik działa dopiero w dwunastnicy, a pierwsza rusza trypsyna.',
      'Sok trzustkowy to komplet narzędzi: proteazy do białek, α-amylaza do węglowodanów, lipazy do tłuszczów oraz nukleazy (DNA-aza '
      'i RNA-aza) do kwasów nukleinowych. Proteazy byłyby groźne dla samego gruczołu, więc komórki wypuszczają je w wersji nieczynnej, '
      'jako zymogeny: trypsynogen, chymotrypsynogen, proelastazę, kalikreinogen i prokarboksypeptydazy. Włącznik jest dopiero w jelicie. '
      'Enteropeptydaza w dwunastnicy rozcina trypsynogen i powstaje czynna trypsyna. Ta budzi następne proteazy, jedną po drugiej, '
      'jak przewracające się klocki domina.',
      '357', 'W strumieniu soku unoszą się drobne, przygaszone bryłki enzymów; rozbłyskują i zaczynają działać dopiero po wypłynięciu do dwunastnicy.',
      tab=[['Enzymy', 'Co rozkładają', 'Uwaga'],
           ['proteazy', 'białka', 'nieczynne: trypsynogen, chymotrypsynogen, proelastaza, kalikreinogen, prokarboksypeptydazy'],
           ['α-amylaza', 'węglowodany', ''],
           ['lipazy', 'tłuszcze', ''],
           ['nukleazy', 'DNA i RNA', 'DNA-aza i RNA-aza']],
      polacz=['k-16-ochrona-samotrawienie', 'k-16-ziarna-zymogenu']),
    B('b-przewod-dodatkowy', 'trzustka-glowa', 'sciana', 'Przy odejściu przewodu dodatkowego', 'trzustkowy', {'u': 0.12},
      'Przewód trzustkowy dodatkowy – gdzie jesteś', 'ductus pancreaticus accessorius', 'Accessory pancreatic duct',
      'Ma ok. 5 cm, biegnie w głowie trzustki i najczęściej ma dwa ujścia: do przewodu głównego oraz na brodawce mniejszej dwunastnicy.',
      'III 341'),

    # ============ przewód główny: trzon i ogon ============
    J('k-16-trzustka', 'trzustka-ogon', 'sciana', 'Początek odcinka trzonu i ogona', 'trzustkowy', {'u': 0.93},
      'Trzustka: dwa gruczoły w jednym', 'pancreas', 'Pancreas',
      'Trzustka robi dwie rzeczy naraz: przewodami wysyła do jelita enzymy trawienne, a do krwi wypuszcza hormony. Dlatego to gruczoł mieszany.',
      'Ten narząd prowadzi podwójne życie. Większa jego część jest zewnątrzwydzielnicza: komórki zebrane w pęcherzyki robią enzymy '
      'trawienne i oddają je do przewodów, którymi płyną do dwunastnicy. Druga część jest wewnątrzwydzielnicza: komórki skupione w '
      'wyspach wytwarzają hormony i oddają je do krwi. Obie mieszczą się w jednym gruczole, wyspy siedzą wśród pęcherzyków jak '
      'rodzynki w cieście. Przewód, którym idziesz, obsługuje tylko pierwszą z nich; na wyspę dostaniesz się, przeciskając się między '
      'pęcherzykami.',
      '355', 'Przez cienką, półprzejrzystą ścianę przewodu majaczą ciemniejsze grona pęcherzyków i gdzieniegdzie jasne, okrągłe plamy wysp.',
      polacz=['k-16-pecherzyk-trzustkowy', 'k-20-wyspa']),
    J('k-16-trzustka-budowa', 'trzustka-ogon', 'sciana', 'W trzonie trzustki', 'trzustkowy', {'u': 0.74},
      'Głowa, trzon i ogon', 'caput, corpus et cauda pancreatis', 'Head, body and tail of the pancreas',
      'Wydłużony narząd schowany za otrzewną: duża głowa w pętli dwunastnicy, a na lewo od niej wyraźnie węższy trzon i ogon.',
      'Wyobraź sobie wydłużony gruczoł ułożony w poprzek brzucha, poza otrzewną. Po prawej stronie ciała ma dużą głowę, którą '
      'dwunastnica obejmuje pętlą. Na lewo od głowy ciągnie się znacznie węższy trzon, a za nim ogon. Poniżej trzonu widać zgięcie '
      'dwunastniczo-czcze, w którym kończy się dwunastnica i zaczyna jelito czcze. Przez cały ten narząd, od ogona po głowę, biegnie '
      'główny przewód, więc idąc nim zwiedzasz trzustkę po kolei: im dalej od dwunastnicy, tym gruczoł smuklejszy.',
      '355, 357', 'Przewód wyraźnie zwęża się w stronę ogona; po stronie głowy ściany rozchodzą się szerzej i są mocniej pofałdowane.',
      polacz=['b-ogon-trzustki', 'k-16-trzustka-torebka']),
    J('k-16-trzustka-torebka', 'trzustka-ogon', 'warstwa', 'Ściana przewodu w przegrodzie łącznotkankowej', 'trzustkowy', {'u': 0.55},
      'Torebka, przegrody i płaciki', 'capsula et septa; lobuli pancreatis', 'Capsule, septa and lobules',
      'Trzustkę otula cienka torebka, od której w głąb idą przegrody. Niosą większe naczynia i przewody i dzielą miąższ na płaciki.',
      'Od zewnątrz trzustkę obejmuje tylko cienka torebka z tkanki łącznej. Wysyła ona do środka przegrody, które mają dwa zadania. '
      'Po pierwsze osłaniają większe naczynia krwionośne i przewody – dlatego spotykasz je właśnie tutaj, przy swojej drodze. Po '
      'drugie dzielą miąższ na porcje zwane płacikami. Każdy płacik to gęste grono pęcherzyków wydzielniczych z własnymi drobnymi '
      'przewodami. Wewnątrz płacików tkanki łącznej jest już bardzo mało, więc na preparacie przegrody wyglądają jak jaśniejsze '
      'uliczki między zwartymi kwartałami komórek.',
      '355, 358', 'W ścianie biegną jasne, włókniste pasma z naczyniami, a między nimi leżą różowe, gęsto upakowane grona płacików.',
      polacz=['k-16-blona-podstawna-trzustki']),
    J('k-16-rak-trzustki', 'trzustka-ogon', 'sciana', 'Spokojne miejsce przy ścianie przewodu', 'trzustkowy', {'u': 0.36},
      'Rak trzustki – cichy i groźny', 'carcinoma pancreatis', 'Pancreatic cancer',
      'Rak trzustki wyrasta zwykle z komórek przewodów, najczęściej w głowie narządu. Długo nie daje objawów, dlatego rzadko udaje się go wcześnie wykryć.',
      'Nowotwór trzustki zazwyczaj bierze początek z nabłonka przewodów, takiego jak ten pod twoimi łapkami. Może pojawić się w '
      'każdej części gruczołu, ale najczęściej w głowie, w sąsiedztwie dwunastnicy. Najgorsze jest to, że długo milczy: objawy '
      'przychodzą dopiero, gdy guz jest duży i zdążył dać zaawansowane przerzuty. Dlatego wczesne rozpoznanie zdarza się rzadko, a '
      'śmiertelność jest wysoka. Rozsiewaniu może sprzyjać to, że wokół przewodów i naczyń krwionośnych trzustki tkanki łącznej jest '
      'niewiele.',
      '356',
      klin='Rak trzustki: zwykle z komórek przewodów, najczęściej w głowie przy dwunastnicy; długo bez objawów, więc późno wykrywany i obarczony dużą śmiertelnością. Skąpa tkanka łączna może ułatwiać przerzuty.'),
    B('b-ogon-trzustki', 'trzustka-ogon', 'zachylek', 'Ślepy koniec przewodu', 'trzustkowy', {'u': 0.10},
      'Ogon trzustki – gdzie jesteś', 'cauda pancreatis', 'Tail of the pancreas',
      'To lewy, wąski koniec trzustki, który sięga do śledziony i wnika między blaszki więzadła przeponowo-śledzionowego.',
      'III 338, 340'),

    # ============ przewód dodatkowy (świat „dodatkowy”) ============
    B('b-brodawka-mniejsza', 'przewod-dodatkowy', 'wejscie', 'Przy brodawce mniejszej', 'dodatkowy', {'u': 0.80},
      'Brodawka mniejsza – gdzie jesteś', 'papilla duodeni minor', 'Minor duodenal papilla',
      'Sterczy w części zstępującej dwunastnicy, 2–3 cm powyżej brodawki większej i nieco do przodu; uchodzi na niej przewód dodatkowy.',
      'III 252, 341'),
    J('k-16-trzustka-regulacja', 'przewod-dodatkowy', 'sciana', 'Środek przewodu dodatkowego', 'dodatkowy', {'u': 0.40},
      'Kto daje sygnał trzustce', 'cholecystokininum; secretinum', 'Control of pancreatic secretion',
      'Trzustką sterują głównie dwa hormony z jelita cienkiego: CCK zamawia enzymy, sekretyna – wodę z wodorowęglanami. Pomagają też nerwy przywspółczulne.',
      'Skąd trzustka wie, że czas do pracy? Podpowiadają jej komórki enteroendokrynowe z jelita cienkiego, które wytwarzają dwa '
      'hormony polipeptydowe. Cholecystokinina działa na komórki pęcherzykowe i każe im wydzielić enzymy. Sekretyna działa na '
      'komórki przewodów, a te dolewają wody z jonami wodorowęglanowymi. Jeden sygnał dostarcza więc narzędzi, drugi płynu, który je '
      'niesie i zobojętnia kwas. Trzeci głos ma układ nerwowy: autonomiczne włókna przywspółczulne pobudzają wydzielanie zarówno w '
      'pęcherzykach, jak i w przewodach.',
      '359', 'Dwa różne sygnały docierają do ściany: kuleczki hormonów od strony naczyń i błyski biegnące po włóknie nerwowym; po nich sok przyspiesza.',
      tab=[['Sygnał', 'Na co działa', 'Skutek'],
           ['cholecystokinina (CCK)', 'komórki pęcherzykowe', 'wydzielanie enzymów'],
           ['sekretyna', 'komórki przewodów', 'woda i HCO3⁻'],
           ['włókna przywspółczulne', 'pęcherzyki i przewody', 'pobudzenie wydzielania']],
      polacz=['k-16-cck-trzustka', 'k-16-sekretyna']),

    # ============ płacik (świat „placik-trzustki”): przewody → wstawka → pęcherzyk ============
    J('k-16-przewody-miedzyplacikowe', 'przewod-miedzyplacikowy', 'sciana', 'Przewód w przegrodzie między płacikami', 'placik-trzustki', {'u': 0.62},
      'Przewody międzypłacikowe', 'ductus interlobulares', 'Interlobular ducts',
      'To większy przewód między płacikami. Wyścielają go komórki walcowate, a im bliżej głównego przewodu, tym stają się wyższe.',
      'Zszedłeś z głównej drogi do mniejszego przewodu, który biegnie w tkance łącznej między płacikami. Przewód międzypłacikowy '
      'odbiera sok z drobniejszych przewodów wewnątrzpłacikowych i oddaje go do przewodu głównego. Jego nabłonek tworzą komórki '
      'walcowate, ale nie wszędzie jednakowe: ich wysokość stopniowo rośnie w stronę ujścia. Gdy idziesz w głąb, ku pęcherzykom, '
      'korytarz się zwęża, a komórki pod łapkami robią się niższe. Po tym można poznać, w którą stronę płynie sok.',
      '356–357', 'Węższa rura z równym brukiem komórek walcowatych; w stronę pęcherzyków komórki coraz niższe, a przejrzysty sok płynie naprzeciw maskotce.',
      polacz=['k-16-przewody-wewnatrzplacikowe', 'k-16-przewod-trzustkowy']),
    J('k-16-sekretyna', 'przewod-miedzyplacikowy', 'sciana', 'Dalsza część przewodu międzypłacikowego', 'placik-trzustki', {'u': 0.22},
      'Sekretyna płucze przewody', 'secretinum', 'Secretin',
      'Na sygnał sekretyny komórki śródpęcherzykowe i wstawek leją obficie płyn z wodorowęglanami. Rozrzedza on, wypłukuje i alkalizuje enzymy.',
      'Sekretyna to hormon z jelita cienkiego, który prosi trzustkę o płyn. Odpowiadają na nią komórki przewodów, w tym blade komórki '
      'śródpęcherzykowe i komórki wstawek. Wydzielają dużo wody z jonami wodorowęglanowymi (HCO3⁻). Taka fala robi trzy rzeczy naraz: '
      'nawadnia gęstą wydzielinę, wymywa enzymy z maleńkich światełek pęcherzyków w stronę szerszych przewodów i ustala zasadowy '
      'odczyn. Dzięki temu sok nie stoi, tylko płynie do dwunastnicy, gdzie wodorowęglany zmierzą się z kwasem z żołądka. Gdy '
      'poczujesz przypływ, możesz z nim popłynąć.',
      '358–359', 'Co pewien czas od strony pęcherzyków nadchodzi przejrzysta fala płynu, która porywa drobiny i maskotkę ku przewodowi głównemu.',
      polacz=['k-16-wodoroweglany', 'k-16-trzustka-regulacja']),
    J('k-16-przewody-wewnatrzplacikowe', 'przewod-wewnatrzplacikowy', 'sciana', 'Przewód w głębi płacika', 'placik-trzustki', {'u': 0.55},
      'Przewody wewnątrzpłacikowe', 'ductus intralobulares', 'Intralobular ducts',
      'W płaciku wstawki zbiegają się w przewody wewnątrzpłacikowe. Te większe mają jedną warstwę komórek walcowatych.',
      'Jesteś już w środku płacika, otoczony pęcherzykami. Cienkie wstawki wychodzące z wielu pęcherzyków zlewają się w przewód '
      'wewnątrzpłacikowy, a ten niesie sok dalej, do przewodów międzypłacikowych w przegrodach. W większych przewodach '
      'wewnątrzpłacikowych nabłonek to pojedyncza warstwa komórek walcowatych, czyli wyraźnie wyższych niż płaskie lub niskie '
      'sześcienne komórki wstawki. Widać więc stopniowanie: im dalej od pęcherzyka, tym szerszy korytarz i wyższa ściana z komórek.',
      '356, 358', 'Korytarz z komórek wyższych niż we wstawce; z boków otwierają się węższe wstawki jak małe tunele prowadzące do pęcherzyków.',
      polacz=['k-16-wstawka-trzustki']),
    J('k-16-ochrona-samotrawienie', 'wstawka-trzustki', 'sciana', 'Koniec wstawki od strony większych przewodów', 'placik-trzustki', {'u': 0.97},
      'Dlaczego trzustka nie trawi siebie', 'autodigestio', 'Protection against autodigestion',
      'Trzy bezpieczniki: proteazy włączają się dopiero w dwunastnicy, przy trypsynogenie siedzi inhibitor trypsyny, a wodorowęglany trzymają pH, przy którym enzymy śpią.',
      'Gruczoł, który produkuje enzymy trawiące białka, sam jest z białek, więc musi się pilnować. Pierwsze zabezpieczenie: czynne '
      'proteazy mają powstawać dopiero w dwunastnicy, nie w trzustce. Drugie: razem z trypsynogenem do ziarnistości trafia inhibitor '
      'trypsyny, gotów zablokować enzym, który włączyłby się za wcześnie. Trzecie: komórki śródpęcherzykowe i komórki wstawek dolewają '
      'wodorowęglanów, więc w pęcherzykach i przewodach pH jest wyższe i enzymy pozostają nieczynne. Gdy te zapory zawiodą, narząd '
      'zaczyna trawić własną tkankę – tak wygląda ostre zapalenie trzustki.',
      '357, 359', 'Któreś ziarno pęka za wcześnie: żółknie i puchnie, ale niebieskie kuleczki inhibitora z tego samego ziarna wyłapują żółte drobiny enzymu.',
      klin='Ostre zapalenie trzustki: proenzymy uczynniają się w samym narządzie i trawią go, co grozi bardzo poważnymi powikłaniami. Możliwe przyczyny: zakażenie, kamienie żółciowe, alkoholizm, narkotyki, uraz. Przewlekłe zapalenie może dawać postępujące włóknienie i utratę czynności trzustki.',
      polacz=['k-16-enzymy-trzustkowe', 'k-16-ziarna-zymogenu']),
    J('k-16-wodoroweglany', 'wstawka-trzustki', 'sciana', 'Środek wstawki', 'placik-trzustki', {'u': 0.70},
      'Wodorowęglanowy strumień', 'ductus intercalatus – secretio', 'Bicarbonate-rich fluid',
      'Komórki wstawek wypuszczają dużo płynu z wodorowęglanami. Alkalizuje on enzymy z pęcherzyków i niesie je w stronę jelita.',
      'Pęcherzyki dostarczają gęstą porcję białkowych enzymów, a wstawki dokładają do niej prawdziwy potok. Ich komórki wydzielają '
      'dużą objętość płynu bogatego w jony wodorowęglanowe (HCO3⁻). Ma on dwie role. Jest środkiem transportu: porywa enzymy '
      'hydrolityczne i prowadzi je przewodami aż do dwunastnicy. Jest też środkiem uspokajającym: alkalizuje otoczenie, dzięki czemu '
      'enzymy w drodze nie stają się czynne. Ten sam wodorowęglan przyda się jeszcze w jelicie, gdzie zobojętni kwaśną treść z '
      'żołądka.',
      '356–357', 'Ze ścian wstawki wyskakują drobne kuleczki wodorowęglanu, płynu przybywa i prąd przyspiesza w stronę przewodów.',
      polacz=['k-16-komorki-srodpecherzykowe', 'k-16-sok-trzustkowy']),
    J('k-16-wstawka-trzustki', 'wstawka-trzustki', 'sciana', 'Początek wstawki od strony większych przewodów', 'placik-trzustki', {'u': 0.35},
      'Wstawka – pierwszy przewodzik', 'ductus intercalatus', 'Intercalated duct',
      'Każdy pęcherzyk opróżnia się przez krótki, wąski przewód – wstawkę. Ma ona jedną warstwę płaskich albo niskich sześciennych komórek.',
      'To sam początek dróg wyprowadzających trzustki. Z każdego pęcherzyka wychodzi krótka wstawka, której ścianę tworzy pojedyncza '
      'warstwa komórek, płaskich lub niskich sześciennych. Trzustka ma tu własną sztuczkę: pierwsze komórki wstawki wsuwają się aż do '
      'wnętrza pęcherzyka. Z prądem wstawki łączą się w przewody wewnątrzpłacikowe, potem w międzypłacikowe, a na końcu w przewód '
      'główny. Zwróć uwagę, czego tu nie spotkasz: przewodów prążkowanych, które mają ślinianki. Trzustka obywa się bez nich.',
      '356', 'Bardzo wąski, niski tunel z płaskich, jasnych komórek, który przy pęcherzyku zachodzi do jego wnętrza.',
      polacz=['k-16-komorki-srodpecherzykowe', 'k-16-wstawka-slinianki']),
    J('k-16-komorki-srodpecherzykowe', 'pecherzyk-trzustkowy', 'komorka', 'Wylot pęcherzyka do wstawki', 'placik-trzustki', {'s': 31},
      'Blade komórki w środku pęcherzyka', 'cellulae centroacinosae', 'Centroacinar cells',
      'Te małe, blade komórki to początek wstawki wsunięty do środka pęcherzyka. Komórki śródpęcherzykowe są znakiem rozpoznawczym trzustki.',
      'Wśród dużych, pełnych ziaren komórek pęcherzykowych widać kilka drobnych i bladych, bez zapasu enzymów. To komórki '
      'śródpęcherzykowe. Należą już do przewodu: wstawka nie kończy się na progu pęcherzyka, tylko wchodzi do jego światła. Taki układ '
      'jest swoisty dla trzustki, więc jeśli zobaczysz go na preparacie, nie pomylisz jej ze ślinianką. Razem z komórkami wstawki '
      'odpowiadają za płyn z wodorowęglanami, który podnosi pH i zabiera enzymy w dalszą drogę.',
      '356', 'U wylotu pęcherzyka kilka płaskich, jasnych komórek wsuniętych do środka, bez ziaren; sączy się z nich przejrzysty płyn.',
      polacz=['k-16-wodoroweglany', 'k-16-trzustka-mieszana']),
    J('k-16-cck-trzustka', 'pecherzyk-trzustkowy', 'komorka', 'Ściana pęcherzyka przy świetle', 'placik-trzustki', {'s': 25},
      'CCK: wyrzut enzymów', 'cholecystokininum', 'Cholecystokinin',
      'Gdy pokarm z żołądka trafia do dwunastnicy, ta wysyła cholecystokininę. Wtedy ziarna w komórkach pęcherzykowych otwierają się do światła.',
      'Komórki pęcherzykowe nie wylewają enzymów bez przerwy – trzymają je w ziarnach i czekają na rozkaz. Daje go cholecystokinina, '
      'hormon wypuszczany przez komórki enteroendokrynowe dwunastnicy, kiedy dociera do niej treść z żołądka. Pod jej wpływem błona '
      'ziarna zlewa się z błoną na szczycie komórki i zawartość wysypuje się na zewnątrz: to egzocytoza. W maleńkim świetle '
      'pęcherzyka widać potem świeżo wypuszczone białka, które płyn zabiera ku przewodom. Jeśli zobaczysz, że ziarna ruszają, szykuj '
      'się na prąd.',
      '359', 'Po sygnale ziarna po kolei przywierają do wierzchołków komórek i otwierają się do światła; chmurę drobin porywa strumień ku wstawce.',
      polacz=['k-16-trzustka-regulacja', 'k-16-ziarna-zymogenu']),
    J('k-16-komorka-pecherzykowa', 'pecherzyk-trzustkowy', 'komorka', 'Jedna komórka ściany, od podstawy po szczyt', 'placik-trzustki', {'s': 20},
      'Komórka w kształcie piramidy', 'cellula acinosa', 'Pancreatic acinar cell',
      'Komórka pęcherzykowa to piramida o dwóch różnych końcach: u podstawy okrągłe jądro i szorstka siateczka, u szczytu ziarna z enzymami.',
      'Przyjrzyj się jednej komórce. Ma kształt piramidy: szeroka podstawa patrzy na zewnątrz pęcherzyka, a wąski szczyt na światło. '
      'Jest spolaryzowana, czyli jej dwa końce wyraźnie się różnią. Przy podstawie leży okrągłe jądro, a wokół niego cytoplazma '
      'wypchana cysternami szorstkiej siateczki śródplazmatycznej, gdzie powstają białka. Bliżej szczytu, po tej stronie jądra, czeka '
      'aparat Golgiego, a pod samą błoną szczytową zapas ziaren. Cała linia produkcyjna biegnie więc w jedną stronę: od podstawy ku '
      'światłu.',
      '356, 359', 'Jedna komórka podświetlona od podstawy po szczyt: okrągłe jądro, gęste warstwy siateczki, wyżej stos Golgiego i ziarna przy świetle.',
      polacz=['k-16-ziarna-zymogenu']),
    J('k-16-pecherzyk-trzustkowy', 'pecherzyk-trzustkowy', 'gruczol', 'Komora pęcherzyka', 'placik-trzustki', {'s': 15},
      'Pęcherzyk trzustkowy', 'acinus pancreaticus', 'Pancreatic acinus',
      'Kilka do kilkunastu komórek surowiczych otacza maleńkie światło. Tu powstają enzymy. Komórek mioepitelialnych, które by je ściskały, brak.',
      'Stoisz w podstawowej hali fabryki enzymów. Jej ściany to od kilku do kilkunastu komórek surowiczych ustawionych szczytami do '
      'środka, dlatego światło jest bardzo małe – specjalnie je dla ciebie poszerzyliśmy. Takie pęcherzyki tworzą większą, '
      'zewnątrzwydzielniczą część trzustki i to w nich powstają enzymy trawienne. W śliniankach pęcherzyki obejmują komórki '
      'mioepitelialne, których skurcz pomaga wycisnąć wydzielinę. Tutaj ich nie ma: enzymy w drogę zabiera płyn dolewany przez '
      'wstawki i komórki śródpęcherzykowe.',
      '356', 'Kulista komora z klinowatych komórek zbiegających się ku maleńkiemu światłu, z jednym wylotem do wstawki; z zewnątrz nic jej nie ściska.',
      polacz=['k-16-komorka-pecherzykowa', 'k-16-blona-podstawna-trzustki']),
    J('k-16-ziarna-zymogenu', 'pecherzyk-trzustkowy', 'komorka', 'Ściana pełna ziaren w głębi pęcherzyka', 'placik-trzustki', {'s': 9},
      'Ziarna zymogenu – magazyn przy świetle', 'granula zymogeni', 'Zymogen granules',
      'Szczyty komórek pęcherzykowych są nabite ziarnami z uśpionymi enzymami. Pakuje je aparat Golgiego, a leżą tuż przy świetle i czekają.',
      'Te ciemne kule to ziarna wydzielnicze z zymogenem, czyli enzymem w wersji nieczynnej. Droga porcji wygląda tak: z szorstkiej '
      'siateczki białko trafia do aparatu Golgiego, który siedzi po szczytowej stronie jądra. Potem przechodzi przez wakuole '
      'zagęszczające, gdzie wydzielina traci wodę i gęstnieje, aż powstaje dojrzałe ziarno. Gotowe ziarna gromadzą się w szczytowej '
      'części komórki, tuż przy świetle. Taki magazyn u wierzchołka to typowy znak komórek produkujących białka na eksport. Uważaj, '
      'żeby któreś nie pękło za wcześnie.',
      '356, 359', 'Od strony światła ściana jest pełna lśniących kul różnej wielkości; co chwilę któraś przysuwa się do błony i otwiera do środka.',
      polacz=['k-16-cck-trzustka', 'k-16-ochrona-samotrawienie']),

    # ============ między pęcherzykami i wyspa (świat „wyspa”) ============
    J('k-16-blona-podstawna-trzustki', 'miedzy-pecherzykami', 'warstwa', 'Zewnętrzna strona pęcherzyków', 'wyspa', {'s': 14},
      'Po zewnętrznej stronie pęcherzyka', 'membrana basalis; rete capillare', 'Basement membrane around the acini',
      'Każdy pęcherzyk otacza błona podstawna, podparta tylko cienką siateczką włókien. Wokół gęsta sieć włośniczek i bardzo mało tkanki łącznej.',
      'Przecisnąłeś się z komory pęcherzyka na jego zewnętrzną stronę. Podstawy komórek spoczywają na błonie podstawnej, a tę '
      'podtrzymuje już tylko delikatna osłonka z włókien siateczkowych – żadnej grubej ściany. Dookoła wije się bogata sieć naczyń '
      'włosowatych. Między sąsiednimi pęcherzykami jest za to bardzo ciasno: trochę tkanki łącznej, w niej spłaszczone fibroblasty i '
      'niewiele więcej. Dlatego na preparacie pęcherzyki wyglądają na ściśle upakowane, prawie bez przerw między sobą.',
      '355–356, 358', 'Wypukłe podstawy pęcherzyków owinięte cienką siatką jasnych włókien i pętlami włośniczek, między nimi pojedyncze spłaszczone fibroblasty.'),
    J('k-16-trzustka-mieszana', 'miedzy-pecherzykami', 'warstwa', 'Szczelina między pęcherzykami w drodze do wyspy', 'wyspa', {'s': 34},
      'Trzustka czy przyusznica?', 'pancreas; glandula parotidea', 'Pancreas versus parotid gland',
      'Pod mikroskopem trzustka przypomina śliniankę przyuszną. Różnica: nie ma przewodów prążkowanych, za to ma wyspy, których przyusznica nie ma.',
      'Jeśli byłeś już w przyusznicy, możesz mieć wrażenie, że wróciłeś: tu też są surowicze pęcherzyki pełne ziaren. Te dwa narządy '
      'łatwo pomylić, więc warto znać różnice. Po pierwsze w trzustce nie ma przewodów prążkowanych, tych z prążkami u podstawy '
      'komórek. Po drugie w trzustce między pęcherzykami leżą wyspy z komórek dokrewnych, a w śliniance przyusznej ich nie znajdziesz. '
      'Trzecia podpowiedź to blade komórki śródpęcherzykowe, obecne tylko w trzustce.',
      '356', 'Po obu stronach szczeliny ciemne podstawy pęcherzyków, a w oddali jasna, okrągła wyspa – coś, czego w przyusznicy nie było.',
      tab=[['Cecha', 'Trzustka', 'Przyusznica'],
           ['pęcherzyki', 'surowicze', 'surowicze'],
           ['przewody prążkowane', 'brak', 'są'],
           ['wyspy dokrewne', 'są', 'brak'],
           ['komórki śródpęcherzykowe', 'są', 'brak'],
           ['komórki mioepitelialne', 'brak', 'są']],
      polacz=['k-16-slinianka-przyuszna', 'k-16-komorki-srodpecherzykowe']),
    J('k-20-wyspy-gdzie', 'miedzy-pecherzykami', 'wejscie', 'Przed torebką wyspy', 'wyspa', {'s': 56},
      'Wyspy wśród pęcherzyków', 'insulae pancreaticae', 'Islets among the acini',
      'Gdzieś między pęcherzykami leży wyspa. Pod małym powiększeniem widać kilka takich wysp, każdą otoczoną mnóstwem surowiczych pęcherzyków.',
      'Obejrzana pod małym powiększeniem trzustka to przede wszystkim gęste grona pęcherzyków, a wśród nich tu i ówdzie odrębne, '
      'zaokrąglone skupisko innych komórek. To właśnie wyspy. Każdą oblega wiele pęcherzyków surowiczych, więc część dokrewna '
      'dosłownie tonie w części zewnątrzwydzielniczej. Pod większym powiększeniem różnica jest wyraźna: obok klinowatych komórek '
      'pęcherzyków z ich maleńkimi światłami widać zwarty zespół drobniejszych komórek bez przewodu. Ruszaj w jego stronę.',
      '356–358', 'Między gronami pęcherzyków pojawia się okrągłe, odmiennie zabarwione skupisko w cienkiej otoczce, do którego prowadzi szczelina.',
      polacz=['k-20-wyspa']),
    J('k-20-wyspa', 'wyspa-obwod', 'gruczol', 'Wejście na wyspę, obwód', 'wyspa', {'s': 84},
      'Wyspa Langerhansa', 'insula pancreatica', 'Pancreatic islet of Langerhans',
      'To skupisko drobnych komórek dokrewnych, podobnych do enteroendokrynowych z jelita. Takie wyspy, małe i duże, robią hormony trzustki.',
      'Witaj na wyspie. Jej mieszkanki są mniejsze niż komórki pęcherzykowe i przypominają komórki enteroendokrynowe, które siedzą w '
      'nabłonku jelita. Nie przygotowują soku trawiennego: to one w głównej mierze odpowiadają za wewnątrzwydzielniczą, hormonalną '
      'pracę trzustki. Zbijają się w skupiska różnej wielkości, rozsiane po gruczole i nazwane na cześć Langerhansa. Bliższy opis '
      'rodzajów komórek i ich hormonów Junqueira odkłada do rozdziału o narządach dokrewnych, czyli dwudziestego.',
      '356', 'Komórki wyraźnie mniejsze niż w pęcherzykach, ułożone w sznury między włośniczkami; nie ma tu światła ani żadnego przewodu.',
      polacz=['k-20-wyspy-gdzie', 'k-16-trzustka']),
]
