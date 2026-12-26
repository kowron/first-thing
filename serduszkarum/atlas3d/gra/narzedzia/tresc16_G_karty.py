# -*- coding: utf-8 -*-
"""Karty części G (wątroba, Junqueira rozdz. 16, s. 360–368). Tekst własnymi słowami.
Id kart = robocze id, które czekają w krainach gra/swiat (spis: gra/podglad/watroba_karty.js), plus trzy nowe na wejściu do wątroby
i dwie tabliczki z Bochenka. Kolejność = droga maskotki: wrota → przewody → przestrzeń wrotna → zrazik → zatoka → hepatocyt → kanalik.
J(id, kraina, swiat, typ, opis, t, la, en, str, kr, wi, obraz, **pola[, s/u/x]); B(id, kraina, typ, opis, t, la, en, str, kr)."""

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


PW, WW, PZ, ZR, PWR, ZA, HE, KA, KH = ('przewod-watrobowy', 'przewody-wewnatrz', 'przewodzik', 'zrazik', 'przestrzen-wrotna',
                                       'przestrzen-okolozatokowa', 'hepatocyt', 'kanalik-zolciowy', 'kanalik-heringa')

# ================= WEJŚCIE DO WĄTROBY (przewód wątrobowy, „u wrót wątroby”) =================
B('k-16-boch-watroba', PW, 'zolc', 'wejscie', 'U wejścia do wątroby', 'Wątroba – gdzie jesteś', 'hepar', 'Liver', 'III 299–300',
  'Wątroba leży pod przeponą, w przeważnej części po prawej stronie, ponad żołądkiem i jelitami.', poz=dict(u=.55))

B('k-16-boch-watroba-wneka', PW, 'zolc', 'wejscie', 'U wrót wątroby', 'Wrota (wnęka) wątroby', 'porta hepatis', 'Porta hepatis', 'III 303',
  'Wrota to głęboka, poprzeczna szczelina na dolnej powierzchni wątroby, między płatem czworobocznym i ogoniastym.', poz=dict(u=.36))

J('k-16-watroba', PW, 'zolc', 'wejscie', 'Przewód wątrobowy wspólny, przy wejściu do miąższu',
  'Wątroba: największy narząd w brzuchu', 'hepar', 'Liver', '360–361',
  'Wchodzisz do największego narządu wewnętrznego: ok. 1,5 kg, prawy górny róg brzucha, tuż pod przeponą. Główne zadanie wątroby w trawieniu to wytwarzanie żółci.',
  'Wątroba waży u dorosłego średnio około 1,5 kg, czyli jakieś 2% masy ciała. Siedzi w prawej górnej części brzucha, przyklejona do przepony od dołu. Ma dwa duże płaty, prawy i lewy, oraz dwa mniejsze na spodzie. W większości okrywa ją cienka torebka łącznotkankowa i mezotelium otrzewnej trzewnej. Dla trawienia najważniejsza jest żółć: dzięki niej tłuszcze w dwunastnicy rozpadają się na drobne kropelki, dają się rozłożyć i wchłonąć. Ale to dopiero początek: ten narząd to także wielka przetwórnia krwi. Po drodze zajrzysz do jego małych jednostek, płacików, których są tysiące.',
  'Za plecami maskotki złocisty przewód z żółcią; z przodu ściana otwiera się ku ogromnemu, ciemnobrązowemu wnętrzu o lekko połyskującej, gładkiej torebce; rytmiczne, powolne pulsowanie jak oddech przepony.',
  poz=dict(u=.45), polacz=['k-16-watroba-wneka', 'k-16-watroba-funkcje', 'k-16-placik'])

J('k-16-watroba-wneka', PW, 'zolc', 'wejscie', 'Wrota wątroby: rozgałęzienia naczyń i przewodów',
  'Wrota: krew wchodzi dwiema drogami, żółć wychodzi', 'porta hepatis', 'Porta hepatis', '360',
  'W tej bramie na spodzie wątroby torebka grubieje. Wchodzą żyła wrotna i tętnica wątrobowa, wychodzą naczynia chłonne i przewód wątrobowy wspólny.',
  'Na dolnej stronie wątroby jest miejsce, przez które przechodzi większość „instalacji”: wnęka, czyli wrota. Tutaj torebka okrywająca narząd robi się grubsza. Do środka krew wpływa dwiema drogami naraz: żyłą wrotną, niosącą to, co zebrano z przewodu pokarmowego i śledziony, oraz tętnicą wątrobową, niosącą świeży tlen. To właśnie nazywa się podwójnym ukrwieniem. W przeciwną stronę, na zewnątrz, wychodzi przewód wątrobowy wspólny z żółcią (to nim idziesz pod prąd) i naczynia chłonne. Żyły wątrobowe odprowadzające krew z wątroby wpadają natomiast do żyły głównej dolnej, co zobaczysz przy żyle środkowej.',
  'Gruba, jaśniejsza obwódka wokół bramy; obok przewodu widać przebiegające w ścianie dwa naczynia o różnych barwach: żylne fioletowe, płynące wolno, i tętnicze czerwone, pulsujące.',
  poz=dict(u=.28), polacz=['k-16-krew-watroby', 'k-16-zyla-srodkowa'])

J('k-16-watroba-funkcje', PW, 'zolc', 'sciana', 'Tuż za wrotami, w grubszym przewodzie',
  'Przetwórnia: hepatocyty i ich sąsiedzi', 'hepatocytus', 'Hepatocyte', '360, 362, 367',
  'Hepatocyty wytwarzają żółć i białka krwi, odtruwają, magazynują cukier i tłuszcz. Pomagają im sąsiedzi: komórki gwiaździste trzymają witaminę A, a komórki Kupffera żelazo.',
  'Hepatocyt (od greckiego „hepar”, wątroba) należy do najbardziej wszechstronnych komórek ciała. Ma jednocześnie dwa rodzaje zadań. Na zewnątrz, do przewodów, wydziela składniki żółci. Do krwi natomiast oddaje to, co sam wytworzył, i z niej wyciąga to, co trzeba przerobić albo schować. Razem z innymi komórkami wątroby przepuszcza przez siebie krew i ją „obrabia”. Poniżej masz całą listę zadań wątroby, z dopiskiem, gdy robi to inna komórka niż hepatocyt. Każda pozycja ma swoje miejsce w dalszej drodze, gdzie zobaczysz odpowiedni kawałek komórki albo zatoki. Warto do tej tabeli wracać, gdy już tam dotrzesz. Uwaga: deaminacja aminokwasów kończy się mocznikiem, który z krwi wyławiają potem nerki.',
  'Na ściankach świecą małe ikony-kształty: kropelka żółci, cząsteczki białka, ziarenka glikogenu, krople tłuszczu i czerwone krwinki krążące wokół jednej wielkiej komórki-modelu.',
  poz=dict(u=.12),
  tab=[['Zadanie', 'Co robi'], ['białka osocza', 'albuminy, fibrynogen, apolipoproteiny, transferyna i inne – wydzielane do krwi'],
       ['cukier', 'glukoza z aminokwasów (glukoneogeneza), zapas w ziarnach glikogenu'], ['odtruwanie', 'rozkład i sprzęganie toksyn, w tym wielu leków'],
       ['azot', 'deaminacja aminokwasów → mocznik (usuwają go nerki)'], ['tłuszcz', 'triglicerydy w małych kroplach'],
       ['witaminy', 'witamina A i inne rozpuszczalne w tłuszczach – w komórkach gwiaździstych'],
       ['żelazo', 'w kompleksach z ferrytyną – głównie w komórkach Kupffera'],
       ['porządki we krwi', 'niesprawne erytrocyty usuwają komórki Kupffera'], ['żółć', 'składniki wydzielane do kanalików']],
  polacz=['k-16-rer', 'k-16-ser', 'k-16-glikogen', 'k-16-witamina-a'])

# ================= PRZEWODY W WĄTROBIE (pod prąd żółci) =================
J('k-16-przewody-lacza-sie', WW, 'zolc', 'sciana', 'Miejsce, gdzie cienkie przewody zbiegają się w grubsze',
  'Rzeczki żółci łączą się w rzeki', 'ductus biliferi', 'Bile ducts', '364, 368–369',
  'Żółć płynie ci naprzeciw. Po jej drodze małe przewody łączą się i grubieją, aż powstają prawy i lewy przewód wątrobowy, które wychodzą z wątroby.',
  'Układ dróg żółciowych przypomina dorzecze oglądane od ujścia w stronę źródeł. Daleko w głębi są cieniutkie kanaliki między komórkami. Po kolei przechodzą w kanaliki Heringa, a te w przewody międzypłacikowe, które biegną w tkance łącznej. Potem przewody stopniowo się łączą i powiększają, aż tworzą prawy i lewy przewód wątrobowy. Te dwa opuszczają narząd i zlewają się w przewód wątrobowy wspólny. Ty idziesz tą drogą wstecz, od wrót ku miąższowi, więc z każdym rozwidleniem korytarz robi się węższy. Żółć w tym czasie płynie w przeciwną stronę, do dwunastnicy.',
  'Rozwidlenia korytarza; z każdej odnogi sączy się strużka złocistego płynu i zlewa w jeden nurt na dnie; ściany zwężają się krok po kroku, płyn płynie w stronę maskotki.',
  poz=dict(u=.72), polacz=['k-16-miedzyplacikowe', 'k-16-hering'])

J('k-16-rak-watroby', WW, 'zolc', 'sciana', 'Spokojna boczna ściana przewodu w głębi wątroby',
  'W klinice: skąd biorą się raki wątroby', 'carcinoma hepatocellulare', 'Hepatocellular carcinoma', '368',
  'Większość złośliwych nowotworów wątroby wyrasta z dwóch typów komórek: hepatocytów albo cholangiocytów wyściełających przewody.',
  'Dwa typy komórek, które mijasz po drodze, są też źródłem większości złośliwych guzów wątroby: hepatocyty i cholangiocyty, czyli nabłonek przewodów. Rak wątrobowokomórkowy, powstający z hepatocytów, łączy się z różnymi nabytymi chorobami. Dobrym przykładem jest przewlekłe zapalenie wątroby wywołane wirusem typu B albo C, a także marskość. To kolejny powód, dla którego warto pamiętać o marskości: nie tylko psuje architekturę narządu, ale też wiąże się z ryzykiem nowotworu. Spotkasz ją przy oglądaniu płacika.',
  'Ściana spokojna i równa; w jednym miejscu kilka komórek o innym kształcie i ciemniejszej barwie, bez straszenia, tylko lekko zaznaczone obrysem, z podpisem.',
  poz=dict(u=.30), klin='Nowotwory z hepatocytów i cholangiocytów to większość złośliwych guzów wątroby. Rak wątrobowokomórkowy wiąże się m.in. z przewlekłym wirusowym zapaleniem wątroby (B, C) i marskością.',
  polacz=['k-16-marskosc'])

J('k-16-miedzyplacikowe', PZ, 'przewodzik', 'sciana', 'Przewód międzypłacikowy w tkance łącznej wokół płacika',
  'Przewód międzypłacikowy i jego pochewka', 'ductus bilifer interlobularis', 'Interlobular bile duct', '364, 366',
  'Teraz idziesz przewodem z sześciennych lub walcowatych cholangiocytów. Otacza go wyraźna pochewka z tkanki łącznej.',
  'Ściany tego korytarza tworzą cholangiocyty, czyli komórki nabłonka przewodów żółciowych, w kształcie kostek albo niewysokich walców. Dookoła nich leży wyraźna pochewka z tkanki łącznej, która oddziela przewód od sąsiednich hepatocytów. Droga żółci wygląda tak: kanaliki Heringa, potem przewody w tkance łącznej wokół płacika, potem przewody międzypłacikowe, a dalej coraz większe drogi wyższego rzędu. Własną cienką warstwę tkanki łącznej przewód dostaje dopiero poza płacikiem. Im bliżej wyjścia z wątroby, tym przewód grubszy.',
  'Kanał z wypukłych komórek o dużych jądrach, przez szpary widać jaśniejszą, włóknistą pochewkę; na dnie płynie złota żółć; komórki większe od maskotki.',
  poz=dict(u=.62), polacz=['k-16-hering', 'k-16-przewody-lacza-sie'])

J('k-16-komorki-macierzyste', PZ, 'przewodzik', 'komorka', 'Nisza przy przejściu kanalika Heringa w przewód',
  'Komórki owalne: zapas na gorsze czasy', 'cellulae ovales', 'Liver stem (oval) cells', '367–368',
  'Wśród cholangiocytów przy przestrzeniach wrotnych siedzą macierzyste komórki wątroby. W niektórych modelach doświadczalnych pomagają odbudować narząd.',
  'Gdy wątroba się regeneruje, zwykle robią to same zdrowe hepatocyty, które zaczynają się dzielić. W niektórych doświadczeniach pokazano jednak, że jest jeszcze drugi zapas. To komórki macierzyste wątroby, często nazywane owalnymi. Leżą pośród cholangiocytów tam, gdzie kanaliki żółciowe są blisko przestrzeni wrotnych, czyli w kanalikach Heringa. Potrafią dawać komórki progenitorowe dwóch rodzajów: takie, z których powstaną hepatocyty, i takie, z których powstaną cholangiocyty. Czyli jedna mała nisza może dostarczyć budulca i na miąższ, i na przewody.',
  'Między wypukłymi cholangiocytami kilka mniejszych, jasnych, owalnych komórek w zagłębieniu; co chwilę jedna dzieli się, a potomne odpływają w dwóch kierunkach, jedna na złoto, druga na różowo.',
  poz=dict(u=.30), polacz=['k-16-regeneracja'])

J('k-16-hering', KH, 'kanalik', 'sciana', 'Kanalik żółcionośny Heringa, zaraz za kanalikiem żółciowym',
  'Kanaliki Heringa: tu zaczyna się nabłonek', 'ductuli biliferi (canales Heringi)', 'Canals of Hering', '363–366',
  'Kanaliki żółciowe wpadają tu do znacznie szerszych kanalików Heringa. Te mają już własną ścianę z sześciennych cholangiocytów.',
  'Kanalik żółciowy, którym szedłeś wcześniej, to tylko szpara między dwoma hepatocytami i nie ma własnej ściany. Przy obwodzie płacika wiele takich szpar uchodzi do kanalików Heringa. Są wyraźnie szersze, a ich wyściółkę budują sześcienne komórki zwane cholangiocytami. Kanaliki Heringa są krótkie: szybko przechodzą w przewody biegnące w tkance łącznej, a w przestrzeniach wrotnych łączą się z międzypłacikowymi przewodami żółciowymi. Stąd żółć płynie już do coraz grubszych dróg. Te krótkie odcinki to również miejsce, gdzie czekają wątrobowe komórki macierzyste.',
  'Wąska szczelina rozszerza się w okrągły korytarz; po bokach pojawiają się pierwsze sześcienne komórki z okrągłymi jądrami, przybywa ich z każdym krokiem; strumień żółci przyspiesza.',
  poz=dict(u=.45), polacz=['k-16-kanalik-zolciowy', 'k-16-komorki-macierzyste'])

# ================= PRZESTRZEŃ WROTNA =================
J('k-16-przestrzen-wrotna', PWR, 'wrotna', 'wejscie', 'Wejście do przestrzeni wrotnej: łąka z włókien',
  'Przestrzeń wrotna: węzeł na rogu płacika', 'spatium portale', 'Portal space (portal tract)', '360, 362',
  'Na obwodzie płacika jest 3–6 takich węzłów z większą ilością tkanki łącznej. W zdrowej wątrobie właśnie tu leży większość zbitej tkanki łącznej.',
  'Płacik wątrobowy ma na obwodzie od trzech do sześciu miejsc, w których spotyka się kilka rurek. To przestrzenie wrotne, zwane też bramno-żółciowymi. Są wypełnione włóknistą tkanką łączną i to tu, a nie między komórkami, leży większość zbitej tkanki łącznej zdrowej wątroby. U świni takie pasma otaczają każdy płacik ze wszystkich stron, więc od razu widać jego granice. U człowieka tkanki łącznej jest dużo mniej i płaciki trudniej od siebie odróżnić. Po wyjściu z tej „łąki” znajdziesz trzy drogi: żyłę, tętnicę i przewód żółciowy.',
  'Jasna komora z gęstym splotem włókien i wrzecionowatymi fibroblastami; trzy naczynia tworzą ściany: fioletowa żyłka, czerwona tętniczka i przewodzik z sześciennych komórek; w tle w oddali łagodny trójkąt wejść do zatok.',
  poz=dict(s=13), polacz=['k-16-triada', 'k-16-siateczkowe', 'k-16-marskosc'])

J('k-16-triada', PWR, 'wrotna', 'sciana', 'Miejsce, gdzie widać jednocześnie trzy rurki',
  'Triada wątrobowa: trzy w jednym', 'trias hepatica', 'Portal triad', '360–363',
  'W każdej przestrzeni wrotnej biegnie trio: gałąź żyły wrotnej, gałąź tętnicy wątrobowej i przewód żółciowy. To triada wątrobowa.',
  'Trzy struktury idące razem przez przestrzeń wrotną to triada. Są to: międzypłacikowa gałąź żyły wrotnej, gałąź tętnicy wątrobowej oraz przewód żółciowy (jeden albo dwa). Dwie pierwsze doprowadzają krew do płacika, trzeci wywozi żółć w przeciwną stronę. Triady leżą w tkance łącznej na obwodzie płacika, a w samym jego środku jest żyła środkowa. Gdy więc w preparacie widzisz żyłkę, tętniczkę i przewodzik razem w kępce tkanki łącznej, jesteś na brzegu płacika. W tej samej przestrzeni bywa jeszcze niewielkie naczynie chłonne.',
  'Trzy rurki obok siebie biegną w głąb, każda w swoim rytmie: żyłka płynie spokojnie, tętniczka pulsuje, a w przewodziku płynie złoty blask w przeciwnym kierunku.',
  poz=dict(s=26), punkty=['żyła międzypłacikowa (gałąź żyły wrotnej)', 'tętnica międzypłacikowa (gałąź tętnicy wątrobowej)', 'międzypłacikowy przewód żółciowy (1–2)'],
  polacz=['k-16-zyla-miedzyplacikowa', 'k-16-tetnica-miedzyplacikowa', 'k-16-przewod-zolciowy-mp'])

J('k-16-zyla-miedzyplacikowa', PWR, 'wrotna', 'sciana', 'Ściana żyłki wrotnej po lewej stronie',
  'Żyłka wrotna: krew z jelit', 'vena interlobularis', 'Interlobular vein', '360, 362',
  'To gałązka żyły wrotnej. Niesie krew pełną tego, co wchłonęło jelito, ale mało w niej tlenu.',
  'Ta szeroka, cienkościenna rura to międzypłacikowa gałąź żyły wrotnej. Krew, która w niej płynie, przybywa prosto z naczyń żołądka, jelit i śledziony. Jest więc bogata w substancje wchłonięte z pokarmu, ale uboga w tlen, bo już raz oddała go po drodze. To z niej pochodzi większość krwi płynącej przez wątrobę, około trzech czwartych. Krótkie odgałęzienia tej żyłki wchodzą do płacika i rozlewają krew po zatokach. Dzięki temu cukry, aminokwasy i toksyny z jelit najpierw spotykają hepatocyty, a dopiero potem trafiają do reszty ciała.',
  'Duża, fioletowa rura z cienką ścianą, przez którą widać płynące powoli krwinki i jasne cząstki pokarmowe; na końcu rozgałęzia się ku zatokom.',
  poz=dict(s=36), polacz=['k-16-krew-watroby', 'k-16-zyla-wrotna-mp'])

J('k-16-tetnica-miedzyplacikowa', PWR, 'wrotna', 'sciana', 'Tętniczka po prawej stronie',
  'Tętniczka: dostawa tlenu', 'arteria interlobularis', 'Interlobular artery', '360, 363',
  'Ta mała, pulsująca rurka to gałąź tętnicy wątrobowej. Cała tętnica daje tylko ćwierć krwi wątroby, ale to ona dostarcza tlen.',
  'Obok dużej żyłki biegnie mała tętniczka, gałąź tętnicy wątrobowej. Jest węższa, ale za to przynosi to, czego żyłce brakuje: tlen. Cała tętnica wątrobowa daje około jednej czwartej krwi dopływającej do wątroby. Jej odgałęzienia też wpadają do zatok płacika i tam krew tętnicza miesza się z żylną. Komórki położone najbliżej tego dopływu mają więc najlepsze warunki tlenowe; dalsze muszą sobie radzić z resztkami. Właśnie z tego rozkładu tlenu wynikają strefy gronka, które zobaczysz w środku płacika.',
  'Czerwona rurka z pierścieniami mięśni gładkich w ścianie, rytmiczne skurcze i jasne krwinki pędzące szybciej niż w żyłce; lekka poświata tlenu.',
  poz=dict(s=43), polacz=['k-16-zatoki', 'k-16-strefa-1'])

J('k-16-przewod-zolciowy-mp', PWR, 'wrotna', 'sciana', 'Przewodzik żółciowy u góry',
  'Przewodzik żółciowy: trzeci z triady', 'ductus bilifer interlobularis', 'Interlobular bile duct', '360, 363',
  'Jeden albo dwa małe przewody z sześciennym nabłonkiem. W nich żółć zbiera się z płacika i płynie dalej, przeciwnie do krwi.',
  'Ten okrągły, złotawy przewodzik to przewód żółciowy międzypłacikowy. W przestrzeni wrotnej leży jeden lub dwa takie przewody, a każdy wyściela nabłonek z niskich, sześciennych komórek. Należą do układu, który odprowadza żółć z wątroby, czyli do początku drogi do dwunastnicy. Zauważ kontrast: z żyłki i tętniczki krew wpływa do płacika, a przewód żółciowy zabiera płyn na zewnątrz. Ta sama przestrzeń obsługuje więc ruch w obie strony, jak skrzyżowanie z dwoma pasami jadącymi w przeciwnych kierunkach.',
  'Niski pierścień sześciennych komórek z jasnym światłem, w którym połyskuje żółć płynąca w przeciwną stronę niż krew w sąsiednich naczyniach.',
  poz=dict(s=50), polacz=['k-16-hering', 'k-16-prad-zolci'])

J('k-16-chlonka', PWR, 'wrotna', 'sciana', 'Delikatne przejście obok naczyń, pod sklepieniem',
  'Naczynia chłonne i nerwy w przestrzeni wrotnej', 'vasa lymphatica et nervi', 'Lymphatic vessels and nerve fibres', '360–361',
  'Obok triady w większości przestrzeni wrotnych biegną też naczynia limfatyczne i włókna nerwowe.',
  'Triada nie jest całą załogą przestrzeni wrotnej. W większości takich przestrzeni są jeszcze naczynia limfatyczne, czyli chłonne, oraz włókna nerwowe. Do triady ich nie zaliczamy, bo tworzą ją tylko trzy rurki: żyłka wrotna, tętniczka i przewód żółciowy. Dzielą z nią jednak tę samą kępkę tkanki łącznej. Naczynie chłonne jest niewielkie i biegnie tuż obok tamtej trójki. Chłonka opuszcza wątrobę przez wnękę, tę samą bramę, którą wchodzi krew i wychodzi żółć.',
  'Cienkie, prawie przezroczyste naczynie z jasnym płynem płynącym spokojnie ku wrotom, a obok kilka delikatnych żółtych nitek nerwów, lekko pobłyskujących.',
  poz=dict(s=57), polacz=['k-16-triada'])

# ================= ZRAZIK (PŁACIK) =================
J('k-16-zyla-wrotna-mp', ZR, 'zrazik', 'wejscie', 'Żyłka wrotna na obwodzie płacika, gdzie krew wpada do zatok',
  'Krew wlewa się do płacika', 'venae et arteriae interlobulares', 'Interlobular vessels', '360–361',
  'Tu krótkie gałązki obu naczyń triady, żyłki wrotnej i tętniczki, wlewają krew do zatok płacika.',
  'Jesteś na obwodzie płacika. Tu gałązki dwóch naczyń z triady, żyły wrotnej i tętnicy wątrobowej, rozdzielają się na krótkie odnogi i wpuszczają swoją krew do zatok, czyli sinusoidów. Od tego miejsca krew z obu naczyń płynie razem i miesza się w tych samych korytarzach. Dalej korytarze prowadzą ku środkowi, do żyły środkowej. To kierunek, w którym będziesz teraz szedł: od dostawy, przez przetwórnię, do odbioru. Pamiętaj, że z żółcią jest odwrotnie, ona płynie od środka ku obwodowi.',
  'Fioletowa żyłka i czerwona nitka tętnicza rozpływają się w szeroką sieć korytarzy; dwa strumienie krwinek o różnych odcieniach stykają się i mieszają, płynąc w głąb.',
  polacz=['k-16-zatoki', 'k-16-kierunek-krwi'])

J('k-16-krew-watroby', ZR, 'zrazik', 'sciana', 'Szeroka zatoka przy obwodzie, z mieszaną krwią',
  'Dwa dopływy krwi: 75% i 25%', 'vena portae et arteria hepatica', 'Portal vein and hepatic artery', '338–339, 360',
  'Ok. 3/4 krwi przychodzi żyłą wrotną z żołądka, jelit i śledziony, bogata w pokarm. 1/4 to krew tętnicza z tlenem.',
  'Wątroba dostaje krew z dwóch źródeł. Trzy czwarte to krew żyły wrotnej, powstałej z naczyń żołądka, jelit i śledziony: pełna wchłoniętego pokarmu, ale z małym zapasem tlenu. Ostatnia ćwiartka to krew tętnicza, która zapewnia natlenienie. To sprawia, że wątroba jest głównym przejściem między układem trawiennym a krwią całego ciała. To, co z jelita cienkiego trafia do krwi, na przykład cukry i aminokwasy, idzie najpierw tutaj, jest przerabiane, a dopiero potem rozprowadzane po ciele. Większość tłuszczów omija tę „kontrolę na wejściu”, bo odpływa z kosmków chłonką.',
  'Szeroki korytarz: ciemniejsze krwinki z jedną stroną i jaśniejsze z drugiej płyną razem, mieszając się; wśród nich błyszczące drobiny pokarmu.',
  tab=[['Skąd', 'Udział', 'Co niesie'], ['żyła wrotna (żołądek, jelita, śledziona)', 'ok. 75%', 'składniki odżywcze, mało tlenu'], ['tętnica wątrobowa', 'ok. 25%', 'tlen']],
  polacz=['k-16-zyla-miedzyplacikowa', 'k-16-tetnica-miedzyplacikowa'])

J('k-16-zatoki', ZR, 'zrazik', 'sciana', 'Sieć korytarzy między blaszkami komórek',
  'Zatoki (sinusoidy): korytarze płacika', 'vasa sinusoidea hepatis', 'Hepatic sinusoids', '360–361',
  'Między blaszkami hepatocytów płynie krew w szerokich, nieregularnych naczyniach włosowatych. To sinusoidy. Zbiegają się w żyle środkowej.',
  'Korytarze, którymi idziesz, to sinusoidy, czyli zatokowe naczynia włosowate. Leżą między blaszkami hepatocytów, łączą się ze sobą i tworzą nieregularną sieć. Zaczynają się od gałązek żyły wrotnej i tętnicy wątrobowej na obwodzie płacika, a kończą w żyle środkowej. Krew żylna i tętnicza mieszają się w nich po drodze. Oprócz komórek śródbłonka mieszkają tu jeszcze dwa bardzo ważne typy gości: żerne komórki Kupffera w wyściółce i komórki gwiaździste po drugiej stronie ściany, w szczelinie przy hepatocytach. Obok blaszek, osobno, biegną też kanaliki żółciowe.',
  'Splątane, szerokie korytarze o miękkich ścianach, w których płyną krwinki; po bokach równo ułożone, duże komórki z jądrami, a między nimi zielonozłote nitki żółci.',
  polacz=['k-16-srodblonek-okienka', 'k-16-kupffer', 'k-16-zyla-srodkowa'])

J('k-16-hepatocyty', ZR, 'zrazik', 'sciana', 'Blaszki komórek po obu stronach korytarza',
  'Hepatocyty: mur z wielkich kostek', 'hepatocytus', 'Hepatocyte', '360, 363',
  'Ściany to blaszki hepatocytów: dużych, wielościennych komórek o różowej, ziarnistej od mitochondriów cytoplazmie, często z dwoma jądrami.',
  'Te cegiełki po obu stronach to hepatocyty. Są duże jak na komórki, sześcienne lub wielościenne, ułożone w blaszki o nieregularnym przebiegu, które się rozgałęziają. Między blaszkami biegną zatoki, którymi właśnie idziesz. W preparacie barwionym HE cytoplazma hepatocytów jest różowa (kwasochłonna), a to w dużej mierze zasługa licznych mitochondriów. Jądra są duże, okrągłe i leżą w środku komórki; sporo komórek ma dwa jądra. W obrębie blaszki sąsiednie hepatocyty trzymają się mocno, więc wyglądają jak solidny mur.',
  'Dwie ściany z wielkich, miękko zaokrąglonych komórek ułożonych jak kostki; w każdej jedno lub dwa okrągłe jądra w głębi, drobne ziarenka i cienka linia granic.',
  polacz=['k-16-jadra', 'k-16-mitochondria', 'k-16-obwodki-zamykajace'])

J('k-16-placik', ZR, 'zrazik', 'warstwa', 'Znak na podłodze: sześciokąt z żyłą w środku',
  'Płacik wątrobowy (zrazik)', 'lobulus hepatis', 'Hepatic lobule', '360–362, 367–368',
  'Wątroba to tysiące małych płacików (ok. 0,7 × 2 mm). Blaszki komórek biegną promieniście ku żyle środkowej. Oto jeden płacik.',
  'Płacik wątrobowy (w starszym polskim nazewnictwie: zrazik) to podstawowa jednostka czynnościowa wątroby. Ma około 0,7 na 2 mm, w przekroju wygląda jak wielokąt, a w wątrobie są ich tysiące. Wewnątrz hepatocyty tworzą setki nieregularnych blaszek, które rozchodzą się jak szprychy od małej żyły środkowej. Na rogach leżą przestrzenie wrotne. To obraz klasyczny, tak zwany płacik anatomiczny: krew płynie od przestrzeni wrotnych ku środkowi. Ten model dobrze pokazuje pracę wewnątrzwydzielniczą (endokrynną): komórki wydzielają do krwi przepływającej obok nich różne substancje, a te potem krążą po całym organizmie. Są jeszcze dwa inne sposoby patrzenia na te same komórki: płacik czynnościowy i gronko.',
  'Na podłodze świecący sześciokąt z fioletowymi punktami w rogach i niebieskim punktem w środku; czerwone smugi krwi płyną od rogów ku środkowi.',
  tab=[['Model', 'Środek', 'Co pokazuje'], ['płacik klasyczny (anatomiczny)', 'żyła środkowa', 'wydzielanie do krwi (endokrynne)'], ['płacik czynnościowy (wrotny)', 'przestrzeń wrotna', 'wydzielanie żółci (egzokrynne)'], ['gronko', 'naczynia między dwiema triadami', 'gradient tlenu (strefy I–III)']],
  polacz=['k-16-placik-czynnosciowy', 'k-16-gronko', 'k-16-zyla-srodkowa'])

J('k-16-placik-czynnosciowy', ZR, 'zrazik', 'warstwa', 'Znak na podłodze: trójkąt z przestrzenią wrotną w środku',
  'Płacik czynnościowy: licząc od żółci', 'lobulus portalis', 'Portal lobule', '367–368',
  'Gdy patrzysz na żółć, środkiem jest przestrzeń wrotna. Zbiera ona żółć z trójkątnego obszaru ograniczonego trzema żyłami środkowymi.',
  'Ten sam miąższ można podzielić inaczej. Żółć płynie przeciwnie niż krew, od środka klasycznych płacików na zewnątrz, i zbiera się w przewodzie żółciowym w przestrzeni wrotnej. Jeśli weźmiemy za środek właśnie ten przewód, to obszar, który on odwadnia, ma kształt mniej więcej trójkąta. Jego rogami są żyły środkowe trzech sąsiednich płacików. Tak powstaje płacik czynnościowy, zwany też wrotnym. Jest przydatny, gdy rozważamy pracę zewnątrzwydzielniczą, czyli wytwarzanie żółci, a nie oddawanie substancji do krwi.',
  'Zielonkawy trójkąt na podłodze, strzałki z trzech stron biegną do jego środka, gdzie świeci punkt przestrzeni wrotnej; w rogach trzy niebieskie punkty żył środkowych.',
  polacz=['k-16-placik', 'k-16-prad-zolci'])

J('k-16-gronko', ZR, 'zrazik', 'warstwa', 'Znak na podłodze: romb z trzema kolorami',
  'Gronko wątrobowe: mapa tlenu', 'acinus hepatis', 'Hepatic acinus', '367–368',
  'Trzeci sposób patrzenia: liczy się skład krwi i tlen. Owalny lub rombowy obszar od dwóch triad do dwóch żył środkowych ma strefy I, II, III.',
  'Gronko wątrobowe to podział, który pyta: jaką krew dostaje dana komórka? Wzdłuż zatok maleje ilość tlenu i składników odżywczych, od gałęzi tętnicy w przestrzeni wrotnej aż po żyłę środkową. Gronko jest nieregularnym obszarem w kształcie owalu albo rombu: rozciąga się od dwóch triad do dwóch najbliższych żył środkowych. Jedna przestrzeń wrotna karmi zatem hepatocyty z przynajmniej dwóch sąsiednich płacików klasycznych. Ten model najlepiej tłumaczy wiele zmian chorobowych, bo pokazuje, które komórki są najbardziej narażone. Stąd podział na trzy strefy, które miniesz po drodze.',
  'Romboidalna plama światła w trzech pasach: ciepły pośrodku, między dwiema triadami, pośredni dalej i chłodny przy obu końcach, przy żyłach środkowych.',
  tab=[['Strefa', 'Gdzie', 'Tlen i składniki'], ['I', 'przy przestrzeni wrotnej (okołowrotna)', 'najwięcej'], ['II', 'pośrodku', 'pośrednio'], ['III', 'przy żyle środkowej', 'najmniej']],
  polacz=['k-16-strefa-1', 'k-16-strefa-2', 'k-16-strefa-3'])

J('k-16-strefa-1', ZR, 'zrazik', 'sciana', 'Ściana korytarza przy obwodzie: ciepła, jasna barwa',
  'Strefa I: komórki z pierwszej kolejki', 'zona I (periportalis)', 'Zone I (periportal)', '362, 367–368',
  'Tu krew jest najświeższa: najwięcej tlenu i pokarmu. Tym hepatocytom najłatwiej robić to, co wymaga tlenu, np. budować białka.',
  'Hepatocyty strefy I leżą tuż przy przestrzeni wrotnej, najbliżej tętniczki. Krew dopływa do nich jako pierwsza, z największą porcją tlenu i składników z jelit. Mogą więc korzystać z przemiany tlenowej i intensywniej niż sąsiedzi dalej budują białka. To widać po cytoplazmie: przy przestrzeniach wrotnych bywa wyraźniej zasadochłonna, bo pełno w niej szorstkiej siateczki. Pierwszeństwo ma też swoją cenę: toksyny wchłonięte w jelicie docierają właśnie do nich w pierwszej kolejności. Metaboliczna aktywność tej strefy zasadniczo różni się od aktywności komórek przy żyle środkowej.',
  'Ściany w ciepłym, pomarańczowym świetle; komórki z gęstymi fioletowymi płatami siateczki szorstkiej; na granicy strefy jeden świetlisty pas na podłodze.',
  polacz=['k-16-rer', 'k-16-kierunek-krwi'])

J('k-16-strefa-2', ZR, 'zrazik', 'sciana', 'Środkowy odcinek drogi ku żyle środkowej',
  'Strefa II: środek drogi', 'zona II (intermedia)', 'Zone II (midzonal)', '367',
  'Pośrodku między strefami I i III komórki mają pośrednie zadania. O tym, co robi hepatocyt, decyduje krew, którą dostaje.',
  'Strefa II to obszar przejściowy w gronku. Zapas tlenu i składników odżywczych jest tu średni, więc również zakres czynności metabolicznych leży między tym, co robią komórki przy triadzie, a tym, co robią komórki przy żyle środkowej. Warto zapamiętać ogólną zasadę, która spina całą mapę: hepatocyt nie dostaje swojego zadania raz na zawsze. Jego główne funkcje są dopasowane do otoczenia, a to otoczenie tworzy przede wszystkim skład krwi przepływającej obok. Inne warunki, inne obowiązki.',
  'Barwa ściany przechodzi z pomarańczowej w różową; na granicy stref dwa świetliste pasy na podłodze; krwinki płyną dalej i stopniowo ciemnieją.',
  polacz=['k-16-strefa-1', 'k-16-strefa-3'])

J('k-16-strefa-3', ZR, 'zrazik', 'sciana', 'Komórki przy żyle środkowej, przygaszone',
  'Strefa III: ostatnia w kolejce', 'zona III (pericentralis)', 'Zone III (pericentral)', '362, 367–368',
  'Tlenu i pokarmu zostało tu najmniej. Te komórki wolą glikolizę, robią lipidy i przerabiają leki. Pierwsze cierpią, gdy coś idzie źle.',
  'Komórki strefy III leżą przy żyle środkowej i dostają krew, z której inni już sporo zabrali. Pracują więc przy niskim stężeniu tlenu i składników. Dlatego chętnie czerpią energię z glikolizy, syntetyzują lipidy i przerabiają leki (biotransformacja); zajmują się też odtruwaniem i przemianami glikogenu. W chorobach to one pierwsze gromadzą tłuszcz i pierwsze obumierają z niedokrwienia (martwica niedokrwienna). Gdy wątroba cierpi z braku tlenu, patrz więc na okolice żył środkowych.',
  'Chłodniejsze, fioletowoszare ściany z przygaszonym światłem; krople tłuszczu w komórkach i kłębiące się rurki siateczki gładkiej; na granicy trzy świetliste pasy.',
  polacz=['k-16-zyla-srodkowa', 'k-16-stluszczenie'])

J('k-16-kierunek-krwi', ZR, 'zrazik', 'sciana', 'Korytarz z wyraźnym prądem osocza ku środkowi',
  'Krew płynie zawsze do środka', '', 'Direction of blood flow', '362',
  'Krew zawsze biegnie od obwodu płacika do żyły środkowej. Dlatego to komórki na brzegu jako pierwsze dostają tlen, pokarm i toksyny.',
  'W płaciku krew ma jeden kierunek: od przestrzeni wrotnych na obwodzie do żyły w środku. Tlen i metabolity, a także to, co do krwi wchłonęły jelita (szkodliwe czy obojętne), docierają najpierw do komórek na brzegu, a dopiero potem do tych bliżej środka. To częściowo tłumaczy, dlaczego hepatocyty okołowrotne i centralne (centrolobularne) różnią się funkcjami. Podążaj za prądem, a zobaczysz, jak z każdym krokiem krew staje się „uboższa”. Pamiętaj: żółć robi dokładnie odwrotnie.',
  'Strzałki-smugi z jasnych kropel płyną w stronę środka; krwinki zwalniają i ciemnieją; obok zielonozłote nitki żółci biegną pod prąd.',
  polacz=['k-16-prad-zolci', 'k-16-strefa-1'])

J('k-16-zyla-srodkowa', ZR, 'zrazik', 'sciana', 'Komora w samym środku płacika',
  'Żyła środkowa: meta podróży krwi', 'vena centralis', 'Central vein', '362–363',
  'Do tej żyłki wpadają zatoki ze wszystkich stron. Dalej żyłki łączą się w coraz większe, aż w żyły wątrobowe. Te wpadają do żyły głównej dolnej.',
  'Żyła środkowa to mała żyła w samym centrum płacika. Uchodzą do niej zatoki ze wszystkich stron, dlatego blaszki hepatocytów wyglądają, jakby wychodziły z niej jak promienie. Jej śródbłonek opiera się na bardzo cienkiej warstwie włóknistej tkanki łącznej, a cała jej ściana ma więcej kolagenu niż zatoki, które do niej wpadają. Żyły środkowe z kolejnych płacików zbiegają się w większe żyły, a te ostatecznie w co najmniej dwie duże żyły wątrobowe, uchodzące do żyły głównej dolnej. Tędy przerobiona krew wraca do krwiobiegu.',
  'Okrągła, fioletowa komora z gładką ścianą i delikatnymi włóknami, z wielu stron dopływają strumienie krwi; na górze otwiera się większy kanał odpływowy.',
  polacz=['k-16-zatoki', 'k-16-strefa-3'])

J('k-16-siateczkowe', ZR, 'zrazik', 'sciana', 'Delikatna siatka nitek wzdłuż ściany',
  'Włókna siateczkowe: cienkie rusztowanie', 'fibrae reticulares', 'Reticular fibres', '360, 363',
  'Blaszki komórek i zatoki podtrzymuje delikatna siatka włókien z kolagenu typu III. Widać ją po barwieniu solami srebra.',
  'Wątroba jest miękka, ale nie rozlewa się, bo ma wewnętrzne rusztowanie. To włókna siateczkowe z kolagenu typu III, biegnące wzdłuż blaszek hepatocytów i pomiędzy nimi a zatokami. Podpierają jedne i drugie. W zwykłym barwieniu HE prawie ich nie widać, ale po impregnacji solami srebra robią się czarne i tworzą piękną, gęstą siateczkę. Grubsza tkanka łączna, ta z dużą ilością kolagenu, trzyma się głównie przegród i przestrzeni wrotnych; w samym miąższu zostaje tylko ta lekka siatka.',
  'Cienkie, ciemne nitki tworzące kratownicę wokół ścian korytarza, w świetle od tyłu przypominające pajęczynę; maskotka może się po niej wspinać.',
  polacz=['k-16-przestrzen-wrotna', 'k-16-marskosc'])

J('k-16-regeneracja', ZR, 'zrazik', 'sciana', 'Miejsce z komórkami w trakcie podziału',
  'Wątroba potrafi odrosnąć', 'regeneratio hepatis', 'Liver regeneration', '367',
  'W przeciwieństwie do ślinianek i trzustki wątroba świetnie się odbudowuje: po ubytku komórki zaczynają się dzielić i przywracają masę narządu.',
  'Na co dzień hepatocyty odnawiają się powoli. Gdy jednak toksyny niszczą część z nich, zdrowe komórki zaczynają intensywnie się dzielić. To rozrost kompensacyjny: przywraca pierwotną ilość tkanki. Tak samo reagują pozostałe płaty po chirurgicznym wycięciu fragmentu wątroby. Odbudowana tkanka zwykle ma normalny układ płacików i przejmuje pracę tej, którą straciła. Ma to wielkie znaczenie w medycynie: czasem jeden główny płat można oddać od żyjącego krewnego na przeszczep, a pełna czynność wraca i u dawcy, i u biorcy. Ślinianki i trzustka aż tak mocno się nie odbudowują.',
  'Jedna z komórek w ścianie dzieli się na dwie z małym, radosnym błyskiem; obok puste miejsce w blaszce, które po chwili się zapełnia.',
  klin='Możliwy jest przeszczep płata od żyjącego krewnego: wątroba dawcy i biorcy odzyskuje pełną funkcję.', polacz=['k-16-komorki-macierzyste'])

J('k-16-marskosc', ZR, 'zrazik', 'sciana', 'Fragment ściany z nadmiarem włókien',
  'W klinice: marskość wątroby', 'cirrhosis hepatis', 'Liver cirrhosis', '360',
  'W marskości włókna rozpełzają się poza przestrzenie wrotne. Nadmiar tkanki łącznej psuje układ płacika i jego pracę.',
  'Zdrowa wątroba trzyma większość zbitej tkanki łącznej w przestrzeniach wrotnych, wokół naczyń i przewodów. Marskość to późny etap przewlekłej choroby wątroby. Włóknienie, a także namnażanie fibroblastów i komórek gwiaździstych, wychodzi wtedy poza te przestrzenie, w głąb płacików. Im więcej nowej tkanki łącznej, tym bardziej pogięta i poprzerywana jest dawna architektura: komórki, zatoki i kanaliki nie układają się już jak trzeba. A skoro budowa wątroby jest ściśle związana z jej czynnością, zaburzenie jednej pociąga za sobą drugą.',
  'Sieć grubych, jasnych włókien oplata i ściska korytarz; krew przeciska się z trudem; obok dla porównania zdrowy fragment o lekkiej siateczce.',
  klin='Marskość: włóknienie i namnażanie fibroblastów oraz komórek gwiaździstych poza przestrzeniami wrotnymi zaburza architekturę i czynność wątroby.',
  polacz=['k-16-zwloknienie', 'k-16-rak-watroby'])

J('k-16-kupffer', ZR, 'zrazik', 'komorka', 'Duża komórka żerna rozpięta w świetle zatoki',
  'Komórka Kupffera: strażnik zatoki', 'macrophagocytus stellatus', 'Kupffer cell', '360–362, 365, 367',
  'Ten strażnik to makrofag w wyściółce zatoki. Zjada stare krwinki czerwone, bakterie i resztki komórek z krwi z jelit, a żelazo odzyskuje.',
  'Komórki Kupffera (Browicza-Kupffera) to makrofagi wbudowane w wyściółkę sinusoidów. Są większe od płaskich komórek śródbłonka, co dobrze widać na bardzo cienkim skrawku. Rozpoznają i pochłaniają zużyte erytrocyty, a z hemoglobiny odzyskują hem i żelazo, które wraca do obiegu albo trafia do magazynu w ferrytynie. Bardzo drobne, ciemne w mikroskopie elektronowym skupiska ferrytyny (hemosyderyny) spotyka się głównie właśnie w tych komórkach. Poza tym prezentują antygeny i czyszczą krew wrotną z bakterii oraz resztek komórek. W doświadczeniu na szczurze po wstrzyknięciu tuszu indyjskiego stają się czarne, bo go zjadają.',
  'Gwiaździsta komórka przyczepiona do ściany, wypustkami łapie zużytą czerwoną krwinkę i ją wciąga; w środku błyskają rdzawe ziarenka żelaza; spowalnia maskotkę przechodzącą obok.',
  polacz=['k-16-bilirubina', 'k-16-srodblonek-okienka'])

# ================= PRZESTRZEŃ OKOŁOZATOKOWA (DISSEGO) =================
J('k-16-srodblonek-okienka', ZA, 'zatoka', 'wejscie', 'Pod dachem śródbłonka z okienkami',
  'Śródbłonek z okienkami: sito zatoki', 'endothelium fenestratum', 'Fenestrated endothelium', '361, 364',
  'Nad głową masz cienki, dziurawy śródbłonek: pory zebrane w grupki. Przez nie osocze wpływa do szczeliny przy hepatocytach.',
  'Ściana sinusoidu jest nadzwyczaj przepuszczalna. Komórki śródbłonka są bardzo cienkie, a w ich cytoplazmie widać grupy otworków, czyli okienek; w mikroskopie skaningowym wyglądają jak sito. Ściana jest przy tym nieciągła. Na zewnątrz leżą jedynie włókna siateczkowe i skąpa błona podstawna, a u człowieka tej błony nie ma tu wcale. Dlatego płynna część krwi, czyli osocze, swobodnie wychodzi z zatoki i dociera aż do powierzchni hepatocytów, a krwinki zostają w korytarzu. Przez te dziurki można się przecisnąć i zajrzeć pod spód.',
  'Cienki, lekko przezroczysty sufit z grupkami okrągłych otworków, przez które wpada ciepłe światło i przesuwają się cienie krwinek; maskotka może przejść przez większe okienko.',
  poz=dict(s=14), polacz=['k-16-przestrzen-dissego', 'k-16-zwloknienie'])

J('k-16-przestrzen-dissego', ZA, 'zatoka', 'warstwa', 'W szczelinie, na lesie mikrokosmków',
  'Przestrzeń Dissego: kąpiel dla komórek', 'spatium perisinusoideum', 'Perisinusoidal space (Disse)', '361, 364–365',
  'Stoisz w wąskiej szczelinie między śródbłonkiem a hepatocytem. Pełno w niej osocza, a pod łapkami masz las nieregularnych mikrokosmków komórki.',
  'Przestrzeń okołozatokowa, zwana też przestrzenią Dissego, to bardzo wąska szpara oddzielająca śródbłonek zatoki od hepatocytów. Prawie całą zajmują nieregularne mikrokosmki, które wysuwają się z powierzchni komórki i są obmywane przez osocze. Dzięki temu hepatocyt ma ogromną powierzchnię kontaktu z krwią, choć wcale nie dotyka krwinek. W tej szczelinie mieszkają też komórki gwiaździste. W mikroskopie elektronowym widać tu kolejno: światło zatoki, okienkowaty śródbłonek, przestrzeń z mikrokosmkami i dopiero cytoplazmę hepatocytu.',
  'Niska komora: pod nogami miękki dywan z palczastych mikrokosmków uginających się pod maskotką, nad głową cienki sufit z okienkami; jasny, przepływający płyn osocza.',
  poz=dict(s=30), polacz=['k-16-wymiana', 'k-16-gwiazdziste'])

J('k-16-gwiazdziste', ZA, 'zatoka', 'komorka', 'Przy ciele komórki gwiaździstej z długimi wypustkami',
  'Komórki gwiaździste (Ito)', 'cellula perisinusoidalis', 'Hepatic stellate (Ito) cell', '362, 365',
  'To komórka gwiaździsta z mezenchymy. Trudno ją zobaczyć w preparacie, a robi dużo: macierz, sygnały dla sąsiadów, po urazie zmienia się w miofibroblast.',
  'W przestrzeni Dissego ukrywa się drugi ważny typ komórek: wątrobowe komórki gwiaździste, zwane komórkami Ito. Pochodzą z mezenchymy i są bardzo liczne, ale w rutynowych barwieniach prawie ich nie widać. Wytwarzają odrobinę substancji pozakomórkowej, która wzmacnia cienką ścianę zatoki. Wydzielają też cytokiny, czyli sygnały pomagające regulować pracę komórek Kupffera i hepatocytów. Gdy wątroba zostanie uszkodzona, komórki te przekształcają się w miofibroblasty i w tej postaci również budują macierz. To właśnie dlatego mają udział we włóknieniu. Mają też krople lipidów, o których opowie sąsiednie miejsce.',
  'Niezbyt duże ciało komórki z długimi, rozgałęzionymi wypustkami obejmującymi zatokę jak ramiona; wypustki delikatnie pulsują; w środku złote krople.',
  poz=dict(s=51), polacz=['k-16-witamina-a', 'k-16-zwloknienie'])

J('k-16-witamina-a', ZA, 'zatoka', 'komorka', 'Wnętrze komórki Ito: złote krople',
  'Złote krople: magazyn witaminy A', 'vitaminum A', 'Vitamin A storage', '360, 362, 365',
  'W małych kroplach tłuszczu komórki gwiaździste trzymają witaminę A i jej estry, a także inne witaminy rozpuszczalne w tłuszczach.',
  'Te złote kuleczki to krople lipidów w komórkach Ito. Przechowują witaminę A, także w postaci estrów, oraz inne witaminy rozpuszczalne w tłuszczach. To jedno z zadań magazynowych wątroby, obok cukru, triglicerydów i żelaza. Komórki gwiaździste leżą w wąskiej przestrzeni między śródbłonkiem a hepatocytami. Choć jest ich dużo, w rutynowo barwionym preparacie trudno je zauważyć. Magazyn to zresztą nie jedyna ich praca: wytwarzają też składniki macierzy pozakomórkowej.',
  'Kilka dużych, okrągłych, złocistych kropel w przezroczystej komórce; światło rozprasza się w nich jak w miodzie, maskotka może je trącać.',
  poz=dict(s=68), polacz=['k-16-gwiazdziste', 'k-16-watroba-funkcje'])

J('k-16-wymiana', ZA, 'zatoka', 'warstwa', 'Przy domenie podstawno-bocznej hepatocytu',
  'Targ przy błonie: coś wchodzi, coś wychodzi', 'superficies basolateralis', 'Sinusoidal (basolateral) surface', '361–362',
  'Tu hepatocyt bierze z osocza pokarm i toksyny, a do krwi oddaje białka. Bezpośredni kontakt z płynną częścią krwi to klucz.',
  'Ta strona hepatocytu, zwrócona ku zatoce (domena sinusoidalna, podstawno-boczna), działa jak rynek. Komórka pobiera tu z osocza składniki odżywcze oraz potencjalne trucizny, które potem przerabia. W drugą stronę wysyła produkty, przede wszystkim białka osocza. Ta wymiana jest możliwa, bo między komórką a płynną częścią krwi nie ma prawie żadnej przeszkody: dziurawy śródbłonek i wąska szczelina Dissego. Druga, znacznie mniejsza powierzchnia komórki, zwrócona ku sąsiadowi, służy żółci. Zobaczysz ją w kanaliku.',
  'Strzałki cząstek w obie strony: jasne kuleczki białek unoszą się z komórki w górę, ciemniejsze drobiny z osocza wnikają w dół między mikrokosmki.',
  poz=dict(s=82), polacz=['k-16-kanalik-zolciowy', 'k-16-rer'])

J('k-16-zwloknienie', ZA, 'zatoka', 'warstwa', 'Gęstsze włókna zatykające szczelinę',
  'W klinice: włókna w przestrzeni Dissego', 'fibrosis hepatis', 'Liver fibrosis', '365',
  'Gdy w szczelinie przybywa włókien, komórki mogą stracić kontakt z krwią. Wątroba może wtedy przestać oddawać do niej to, czego ciało potrzebuje.',
  'Włóknienie, typowe dla marskości, polega na nadmiernym wytwarzaniu tkanki łącznej. Ta może wypełnić przestrzeń okołozatokową, czyli akurat miejsce, przez które hepatocyt rozmawia z krwią. Wtedy wymiana substancji między komórkami a zatokami bywa zakłócona. Jeśli wątroba nie może oddać do krwi tego, co wytworzyła, mogą się pojawić zaburzenia krzepnięcia krwi, zbyt mała ilość albumin w osoczu (hipoalbuminemia) i inne choroby. Dlatego tak ważne jest, by ta szczelina pozostała drożna.',
  'Grube, gęste pasma kolagenu wypełniają szparę, mikrokosmki są przygniecione, maskotka musi się przeciskać; strumień osocza ledwo cieknie.',
  poz=dict(s=97), klin='Włókna wypełniające przestrzeń Dissego mogą zakłócać wymianę hepatocyt–zatoka; możliwe skutki: zaburzenia krzepnięcia, hipoalbuminemia i inne.',
  polacz=['k-16-marskosc', 'k-16-gwiazdziste'])

# ================= WNĘTRZE HEPATOCYTU =================
J('k-16-hepatocyt-wnetrze', HE, 'hepatocyt', 'wejscie', 'Wielka hala: wnętrze jednej komórki',
  'Wnętrze hepatocytu: fabryka od środka', 'hepatocytus', 'Hepatocyte', '360, 364–367',
  'Jesteś w hepatocycie. Jego budowa zdradza, ile ma pracy: siateczki, mitochondria, aparaty Golgiego, glikogen, krople tłuszczu i lizosomy.',
  'Ta hala to jeden hepatocyt. Sposób, w jaki wątroba jest zbudowana i ukrwiona, pozwala mu pracować na dwa fronty: wydzielać żółć do przewodów (egzokrynnie) i oddawać substancje do krwi (endokrynnie). Ta wielozadaniowość ma ślad w budowie. Dookoła widać rozbudowaną siateczkę śródplazmatyczną szorstką, obfitą siateczkę gładką z cewkowatych pęcherzyków, mnóstwo mitochondriów, aparaty Golgiego, ziarenka glikogenu, kropelki lipidów, peroksysomy i lizosomy. Jądro (czasem dwa) zajmuje środek. Idź po kolei: każde miejsce tłumaczy, co dana część robi.',
  'Ogromna, ciepło oświetlona komora z siecią cienkich włókien pod błoną; pośrodku wielkie jądro, dookoła stosy błon, rurki, owale mitochondriów i kolorowe kuleczki, wszystko w powolnym ruchu.',
  poz=dict(s=8), polacz=['k-16-rer', 'k-16-ser', 'k-16-mitochondria'])

J('k-16-rer', HE, 'hepatocyt', 'sciana', 'Stosy zakrzywionych błon usianych rybosomami',
  'Siateczka szorstka: białka krwi', 'reticulum endoplasmicum granulosum', 'Rough endoplasmic reticulum', '365–366',
  'Stosy błon z rybosomami produkują białka osocza. To im cytoplazma zawdzięcza zasadochłonność.',
  'Szorstka siateczka śródplazmatyczna (RER) to fabryka białek. W hepatocycie jest jej dużo i zajmuje się przede wszystkim białkami osocza, które potem wędrują do przestrzeni okołozatokowej, a stamtąd do krwi. Należą do nich między innymi albuminy, fibrynogen, apolipoproteiny i transferyna. Dzięki rybosomom na powierzchni cytoplazma staje się w barwieniu zasadochłonna, czyli wyraźniej niebieskawofioletowa. Często widać to mocniej w komórkach przy przestrzeniach wrotnych, które mają najwięcej tlenu i najchętniej budują białka. Po wytworzeniu białka przechodzą dalej przez aparat Golgiego.',
  'Zakrzywione, grubawe blaszki ułożone warstwami, pokryte kropkami rybosomów, z których wysuwają się świecące nitki białek i odpływają w pęcherzykach ku ścianie.',
  poz=dict(s=15), polacz=['k-16-golgi', 'k-16-strefa-1'])

J('k-16-glikogen', HE, 'hepatocyt', 'sciana', 'Rozetki glikogenu i krople tłuszczu',
  'Magazyn: cukier i tłuszcz na później', 'glycogenum', 'Glycogen and lipid droplets', '360, 366–367',
  'Ziarna glikogenu to zapas cukru, kropelki to triglicerydy. Gdy ciało potrzebuje glukozy, komórka rozkłada zapas i oddaje ją do krwi.',
  'Jeśli krew przynosi dużo glukozy, hepatocyt pobiera ją z przestrzeni okołozatokowej i układa w ziarna glikogenu. Kiedy organizm zgłasza zapotrzebowanie, proces idzie w drugą stronę i glukoza wraca do krwi. Obok ziarenek leżą małe krople lipidów, czyli czasowy magazyn triglicerydów. Pamiętaj też, że wątroba potrafi budować glukozę od nowa z aminokwasów, co nazywa się glukoneogenezą. Zapas rośnie więc, gdy cukru jest pod dostatkiem, a maleje, gdy go brakuje.',
  'Grona małych, różowych rozetek i kilka dużych, gładkich kropel; co jakiś czas część rozetek rozpada się na świecące punkty, które uciekają ku ścianie przy zatoce.',
  poz=dict(s=17), polacz=['k-16-stluszczenie', 'k-16-watroba-funkcje'])

J('k-16-jadra', HE, 'hepatocyt', 'sciana', 'Przy dwóch wielkich kulach jąder',
  'Jądra: czasem dwa, często z zapasem chromosomów', 'nucleus', 'Nucleus', '360',
  'Jądra hepatocytów są duże, okrągłe, w środku komórki. Często są dwa, a około połowa komórek ma kilka kompletów chromosomów.',
  'Hepatocyt ma charakterystyczne jądro: duże, okrągłe i umieszczone pośrodku komórki. Nierzadko widać dwa jądra obok siebie, czyli komórkę dwujądrzastą. Jeszcze ciekawsze: mniej więcej połowa hepatocytów jest poliploidalna, to znaczy ma powielony materiał genetyczny, od dwóch do ośmiu razy więcej chromosomów niż zwykła komórka. W preparacie to dobra podpowiedź: wielokątna, różowa komórka z dwoma okrągłymi jądrami pośrodku bardzo mocno wskazuje na wątrobę.',
  'Dwie ogromne, lekko przezroczyste kule z porami w otoczce, w środku kłębki chromatyny i ciemne jąderka; jedna większa, druga mniejsza.',
  poz=dict(s=25), polacz=['k-16-hepatocyty'])

J('k-16-ser', HE, 'hepatocyt', 'sciana', 'Plątanina cienkich rurek',
  'Siateczka gładka: oczyszczalnia', 'reticulum endoplasmicum nongranulosum', 'Smooth endoplasmic reticulum', '365–366',
  'Plątanina rurek odtruwa: utlenia, metyluje i sprzęga sterydy oraz leki, a bilirubinę łączy z glukuronianem. Produkty zwykle odpływają z żółcią.',
  'Siateczka gładka (SER) jest w hepatocycie obfita i rozłożona dość równo. Jej enzymy biotransformują i odtruwają substancje z krwi: utleniają, metylują i sprzęgają między innymi sterydy, barbiturany, leki przeciwhistaminowe i przeciwdrgawkowe. Produkty zwykle wychodzą z żółcią. Długie stosowanie takich leków może zwiększać ilość SER, a wraz z nią zdolność odtruwania. Inne enzymy, transferazy glukuronylowe, przyłączają do bilirubiny kwas glukuronowy; powstaje forma lepiej rozpuszczalna w wodzie i łatwiejsza do wydalenia. Przez te rurki przechodzą też kwasy żółciowe pobrane z przestrzeni okołozatokowej: enzymy je przerabiają, a komórka wydziela je do kanalików. Część składników żółci powstaje właśnie tutaj.',
  'Gęsta sieć wąskich, rozgałęzionych rurek w błękitnym świetle; do środka wpływają ciemne kuleczki, a wypływają jaśniejsze, w stronę kanalika.',
  poz=dict(s=30), polacz=['k-16-zoltaczka', 'k-16-sklad-zolci'])

J('k-16-mitochondria', HE, 'hepatocyt', 'sciana', 'Wśród licznych podłużnych mitochondriów',
  'Mitochondria: elektrownie', 'mitochondrion', 'Mitochondrion', '360, 367',
  'Liczne mitochondria dają energię na całą tę robotę i sprawiają, że cytoplazma hepatocytu jest tak różowa w barwieniu HE.',
  'Cytoplazma hepatocytu jest kwasochłonna, czyli różowa po barwieniu HE, bo jest w niej bardzo dużo mitochondriów. To one dostarczają energii wszystkim zadaniom, które wątroba wykonuje naraz: budowaniu białek, wytwarzaniu żółci, odtruwaniu czy przemianom cukrów i tłuszczów. Bez tych elektrowni żadna z linii produkcyjnych nie ruszy. W mikroskopie elektronowym wyglądają jak gęsto upakowane owale z wewnętrznymi grzebieniami, rozrzucone między błonami siateczek.',
  'Dziesiątki podłużnych, ciepłoczerwonych owali z pofałdowanym wnętrzem, pulsujących lekko; od nich rozchodzą się świetliste iskierki energii.',
  poz=dict(s=35), polacz=['k-16-hepatocyt-wnetrze'])

J('k-16-peroksysomy', HE, 'hepatocyt', 'komorka', 'Małe kulki z ciemnym rdzeniem',
  'Peroksysomy: rozbrajanie utleniaczy', 'peroxisoma', 'Peroxisome', '367',
  'Liczne peroksysomy utleniają nadmiar kwasów tłuszczowych, katalazą niszczą nadtlenek wodoru i zamieniają nadmiar puryn w kwas moczowy.',
  'Peroksysomy to małe, otoczone błoną pęcherzyki, których w hepatocytach jest sporo. Zajmują się nadmiarem kwasów tłuszczowych: utleniają je. Przy tym powstaje nadtlenek wodoru, który jest niebezpieczny, ale w peroksysomie czeka katalaza i od razu go rozkłada. Trzecie zadanie to puryny: ich nadmiar jest przekształcany w kwas moczowy. Warto zauważyć, że to inne zadanie niż powstawanie mocznika, które ma związek z deaminacją aminokwasów. Peroksysomy to porządki w tym, co byłoby zbyt agresywne albo zbyt obfite.',
  'Okrągłe kuleczki z gęstym rdzeniem; w środku iskierki piany, gdy katalaza rozkłada nadtlenek wodoru; obok drobne cząstki tłuszczu znikają.',
  poz=dict(s=39.5), polacz=['k-16-hepatocyt-wnetrze'])

J('k-16-golgi', HE, 'hepatocyt', 'sciana', 'Stosy płaskich miseczek',
  'Aparaty Golgiego: pakowalnia', 'apparatus golgiensis', 'Golgi apparatus', '367',
  'W hepatocycie aparatów Golgiego jest wiele. Przygotowują zarówno białka dla krwi, jak i składniki żółci.',
  'Hepatocyt ma nie jeden, lecz wiele kompleksów aparatu Golgiego. To taka pakowalnia i sortownia, która bierze udział w przygotowaniu dwóch rodzajów towaru. Pierwszy to białka osocza, świeżo powstałe w siateczce szorstkiej, które dalej wędrują ku zatoce. Drugi to składniki żółci, które mają trafić na przeciwną stronę komórki, do kanalika. Jedno organellum obsługuje więc obie drogi: do krwi i do dróg żółciowych. To dobrze pokazuje, dlaczego hepatocyt potrzebuje tak dużo tych stosików.',
  'Ułożone piętrami płaskie, lekko wygięte dyski; od ich brzegów odrywają się pęcherzyki, jedne płyną ku zatoce, drugie ku kanalikowi.',
  poz=dict(s=43), polacz=['k-16-rer', 'k-16-kanalik-zolciowy'])

J('k-16-stluszczenie', HE, 'hepatocyt', 'sciana', 'Przy wielkiej kropli tłuszczu spychającej wszystko na bok',
  'W klinice: stłuszczenie wątroby', 'steatosis hepatis', 'Fatty liver (steatosis)', '367',
  'Gdy w komórce zbiera się za dużo tłuszczu, mówimy o stłuszczeniu. Da się to cofnąć, ale może prowadzić do zapalenia.',
  'Stłuszczenie to stan, w którym w hepatocytach nienormalnie gromadzą się duże krople z triglicerydami. Jest odwracalne. Przyczyn jest wiele, najczęściej stoją za nim alkoholizm i otyłość. Nagromadzony tłuszcz może jednak nie zostać obojętny: czasem pojawia się postępujące zapalenie, zwane stłuszczeniowym zapaleniem wątroby. Zauważ związek z innymi miejscami: to komórki strefy III, przy żyle środkowej, pierwsze zaczynają zbierać tłuszcz. Małe kropelki są normalnym magazynem, kłopot zaczyna się, gdy krople rosną i wypełniają komórkę.',
  'Jedna, a potem kolejne ogromne złocistożółte krople zajmują komorę, spychając mitochondria i jądro pod ścianę; po chwili maleją, gdy przyczyna znika.',
  poz=dict(s=45.5), klin='Stłuszczenie (steatosis): duże krople triglicerydów w hepatocytach; odwracalne, częste przy alkoholizmie i otyłości; może przejść w steatohepatitis.',
  polacz=['k-16-glikogen', 'k-16-strefa-3'])

J('k-16-zoltaczka', HE, 'hepatocyt', 'sciana', 'Przy rurkach siateczki gładkiej z żółtą bilirubiną',
  'W klinice: żółtaczka i niebieskie światło', 'icterus', 'Jaundice', '367',
  'Bilirubinę trzeba połączyć z kwasem glukuronowym, żeby ją wydalić. U części noworodków SER jeszcze na to nie pozwala i pojawia się żółtaczka.',
  'Bilirubina jest żółta i nie rozpuszcza się w wodzie. Siateczka gładka hepatocytów, dzięki transferazom glukuronylowym, łączy ją z glukuronianem. Powstaje glukuronian bilirubiny: rozpuszczalny, nietoksyczny i gotowy do wydzielenia do kanalików. Jeśli tego połączenia nie ma albo jego wydalanie szwankuje, mogą rozwinąć się choroby z żółtaczką. Częsty przykład to noworodki: ich SER w hepatocytach bywa jeszcze niedojrzała. Leczy się je naświetlaniem niebieskim światłem zwykłych świetlówek. Ono zmienia bilirubinę niesprzężoną w odmianę rozpuszczalną w wodzie, którą mogą wydalić nerki.',
  'Żółta poświata wypełnia rurki, część zamienia się w przejrzyste kulki płynące do kanalika; z góry wpada niebieskie światło jak z lampy nad łóżeczkiem.',
  poz=dict(s=50), klin='Przyczyną żółtaczki noworodków bywa słabo rozwinięta SER hepatocytów; naświetlanie niebieskim światłem daje fotoizomer usuwany przez nerki.',
  polacz=['k-16-ser', 'k-16-bilirubina'])

# ================= KANALIK ŻÓŁCIOWY =================
J('k-16-kanalik-zolciowy', KA, 'kanalik', 'wejscie', 'Wąska szczelina między dwoma hepatocytami',
  'Kanalik żółciowy: szpara na żółć', 'canaliculus bilifer', 'Bile canaliculus', '362–363',
  'Rowki dwóch sąsiednich komórek składają się w kanalik szeroki na 0,5–1 µm. Wszystkie w wątrobie mierzą razem ponad kilometr.',
  'Ta szczelina nie ma własnej ściany. Powstaje z dwóch rowków w szczytowych powierzchniach sąsiednich hepatocytów, ułożonych naprzeciw siebie. Światło ma zaledwie pół do jednego mikrometra średnicy, ale dzięki krótkim mikrokosmkom komórek powierzchnia jest ogromna. Łącznie kanaliki w wątrobie mają ponad kilometr. Tworzą skomplikowaną sieć przez blaszki, która kończy się blisko przestrzeni wrotnych. To najmniejsze gałązki całego drzewa żółciowego. Tym korytarzem żółć wychodzi z komórki, żeby w końcu trafić do dwunastnicy.',
  'Bardzo ciasny korytarz między dwiema różowymi ścianami; z boków sterczą króciutkie mikrokosmki, co chwilę z błon wytryska kropla zielonozłotej żółci.',
  poz=dict(s=18), polacz=['k-16-obwodki-zamykajace', 'k-16-prad-zolci', 'k-16-hering'])

J('k-16-obwodki-zamykajace', KA, 'kanalik', 'sciana', 'Szwy na podłodze i sklepieniu kanalika',
  'Obwódki zamykające: szczelne szwy', 'zonulae occludentes', 'Occluding (tight) junctions', '362–364, 366',
  'Krawędzie obu komórek zszywają szczelne obwódki, żeby żółć nie przeciekała. Obok trzymają je desmosomy.',
  'W kanaliku żółć nie może uciec do krwi, więc jego brzegi są uszczelnione. Robią to obwódki zamykające, czyli pasy połączeń ścisłych biegnące wzdłuż obu krawędzi. Sąsiednie hepatocyty trzymają się też mocno dzięki desmosomom i innym typom połączeń, więc blaszki komórek zachowują całość. Na zdjęciu w transmisyjnym mikroskopie elektronowym kanalik widać jako mały owal pomiędzy tymi obwódkami. To właśnie dzięki nim przestrzeń, która nie ma własnej ściany, jest szczelnym przewodem.',
  'Dwa błyszczące, splecione szwy z nitek biegną wzdłuż podłogi i sklepienia, rytmicznie świecąc; po bokach pojedyncze mocniejsze „nity” desmosomów.',
  poz=dict(s=48), polacz=['k-16-kanalik-zolciowy'])

J('k-16-sklad-zolci', KA, 'kanalik', 'sciana', 'Pompy w błonie wyrzucające krople żółci',
  'Co jest w żółci', 'bilis', 'Bile', '364–366',
  'Komórki bez przerwy pompują żółć: kwasy i sole żółciowe, elektrolity, tłuszcze, cholesterol i bilirubinę.',
  'Hepatocyty stale wydzielają żółć do kanalików. To mieszanina: kwasy żółciowe (organiczne, np. kwas cholowy), ich sole z mniejszą liczbą protonów, elektrolity, kwasy tłuszczowe, fosfolipidy, cholesterol i bilirubina. Część składników komórka wytwarza w siateczce gładkiej, ale większość po prostu wyławia z przestrzeni okołozatokowej i od razu wyrzuca do kanalika. Po co to wszystko dwunastnicy? Kwasy i sole żółciowe emulgują tłuszcze, czyli rozbijają je na drobne kropelki, przez co łatwiej je strawić i wchłonąć. Bez nich tłuszcz pływałby w dużych plamach.',
  'Na błonach punkty-pompy błyskają i wypuszczają zielonozłote krople; krople łączą się w strumyk, w którym widać drobne kuleczki cholesterolu i żółte smugi bilirubiny.',
  poz=dict(s=78), tab=[['Składnik', 'Uwaga'], ['kwasy i sole żółciowe', 'emulgują tłuszcze'], ['bilirubina', 'barwnik z hemu'], ['cholesterol, fosfolipidy, kwasy tłuszczowe', 'tłuszczowa część'], ['elektrolity', 'sole nieorganiczne']],
  polacz=['k-16-bilirubina', 'k-16-ser'])

J('k-16-bilirubina', KA, 'kanalik', 'sciana', 'Smugi żółtego barwnika w strumieniu',
  'Bilirubina: barwnik z czerwonych krwinek', 'bilirubinum', 'Bilirubin', '365–366',
  'Ten żółty barwnik powstaje z hemu, głównie w śledzionie. Albumina przywozi go do hepatocytu, a komórka wydziela do kanalika.',
  'Bilirubina to barwny produkt rozpadu hemu z czerwonych krwinek. Uwalniają ją przede wszystkim makrofagi śledziony, a także komórki Kupffera. Sama w wodzie się nie rozpuszcza, więc podróżuje we krwi przyczepiona do albuminy. Hepatocyt pobiera ją z przestrzeni okołozatokowej, sprzęga z glukuronianem w siateczce gładkiej i wyrzuca do kanalika, razem z resztą żółci. Od tej chwili płynie ku przewodom, a potem do dwunastnicy. Co dzieje się z nią w jelicie, opowiada dalsze miejsce na drodze.',
  'Żółtopomarańczowe smugi w strumieniu; kilka kulek bilirubiny z przyczepioną, większą kulką albuminy wsuwa się przez błonę, a dalej płynie już sama i jaśniejsza.',
  poz=dict(s=108), polacz=['k-16-zoltaczka', 'k-16-bilirubina-droga'])

J('k-16-prad-zolci', KA, 'kanalik', 'sciana', 'Środek nurtu żółci w kanaliku',
  'Żółć płynie pod prąd krwi', 'fluxus bilis', 'Direction of bile flow', '363–364',
  'Żółć płynie od środka płacika na obwód, przeciwnie niż krew. Idzie do przestrzeni wrotnych, a tam do przewodów.',
  'Krew i żółć w płaciku mijają się. Krew biegnie od przestrzeni wrotnych do żyły środkowej, a żółć zbierana w kanalikach odwrotnie: od środka ku obwodowi. W mikroskopie skaningowym, gdy rozsunie się sąsiednie hepatocyty, widać długi rowek kanalika ciągnący się po boku komórki. Takie rowki łączą się w obrębie blaszek w kanały, którymi płyn dociera do przestrzeni wrotnych, a tam przechodzi do przewodów z nabłonkiem z sześciennych komórek. Płynąc z prądem, dostaniesz się aż do dwunastnicy.',
  'Wartki, zielonozłoty nurt ciągnie maskotkę w jedną stronę; obok, za przezroczystą ścianą, widać czerwone cienie krwinek płynące w przeciwnym kierunku.',
  poz=dict(s=138), polacz=['k-16-kierunek-krwi', 'k-16-hering'])

# ================= PRZEWÓD ŻÓŁCIOWY WSPÓLNY (w drodze do dwunastnicy) =================
J('k-16-bilirubina-droga', 'przewod-zolciowy', 'zolc', 'sciana', 'Górny odcinek przewodu żółciowego wspólnego, w drodze ku dwunastnicy',
  'Dalszy los bilirubiny: stolec, mocz i powrót', 'circulatio enterohepatica', 'Enterohepatic circulation', '365',
  'W jelicie bakterie przerabiają bilirubinę na inne barwniki. Część wchłania się i wraca do wątroby. Te barwniki nadają kolor stolcowi i moczowi.',
  'Po wydzieleniu z żółcią bilirubina trafia do dwunastnicy. Tam w grę wchodzą bakterie jelitowe: przekształcają ją w inne barwne związki. Część z nich błona śluzowa jelit wchłania z powrotem. Wracają wtedy do wątroby, tam są ponownie przekształcane i znów wydzielane z żółcią (to krążenie jelitowo-wątrobowe) albo wydalane przez nerki z moczem. To właśnie pochodne bilirubiny odpowiadają za charakterystyczny kolor stolca i moczu. Jeden barwnik ma więc długą wycieczkę: krwinka, śledziona, wątroba, jelito i z powrotem.',
  'Złocisty strumień płynie w stronę jelita; na małym drogowskazie na ścianie widać, jak żółty barwnik brunatnieje po spotkaniu z bakteriami i jak część kropli zawraca do wątroby.',
  poz=dict(u=.15), polacz=['k-16-bilirubina'])
