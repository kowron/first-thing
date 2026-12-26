# -*- coding: utf-8 -*-
"""Karty części E (wstęp do rozdz. 16 i gruczoły ślinowe, Junqueira s. 351–356). Tekst własnymi słowami.
Id kart = te, które czekają w krainach ślinianek (swiat/slinianki.js, slinianka-*.js, komorka-prazkowana.js), plus dwie nowe
(wstęp do rozdziału; torebka i płaciki) i trzy tabliczki z Bochenka (t. III). Kolejność = droga maskotki.
J(id, kraina, swiat_id, typ, opis, t, la, en, str, kr, wi, obraz, **pola[, poz]); B(id, kraina, swiat_id, typ, opis, t, la, en, str, kr)."""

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


PRZ_A, PRZ_B, PRZ_C = 'przewod-przyuszny', 'przewod-podszczekowy', 'przewod-podjezykowy'
MP, PP, WS = 'przewod-slinowy-miedzyplacikowy', 'przewod-prazkowany', 'wstawka-slinianki'
PE, OK, KO = 'pecherzyk-surowiczy', 'okolica-pecherzyka', 'komorka-prazkowana'
CM, CS = 'cewka-mieszana', 'cewka-sluzowa'
SLA, SLB, SLC_, GRA_, GRB_, GRC_ = 'sl-przyuszny', 'sl-podszczekowy', 'sl-podjezykowy', 'gr-przyuszny', 'gr-podszczekowy', 'gr-podjezykowy'


def k16(x):
    return 'k-16-' + x


# ================= PRZEWÓD ŚLINIANKI PRZYUSZNEJ (od brodawki w policzku w głąb, pod prąd śliny) =================
J(k16('narzady-towarzyszace'), PRZ_A, SLA, 'wejscie', 'Brodawka na policzku, przed wślizgnięciem się do pierwszego gruczołu',
  'Pomocnicy przewodu pokarmowego', 'glandulae salivariae; pancreas; hepar; vesica biliaris', 'Associated organs of the digestive system', '351',
  'Cztery narządy pomagają przewodowi pokarmowemu: ślinianki, trzustka, wątroba i pęcherzyk żółciowy. Leżą obok trasy, ale to od nich płyną soki, bez których trawienie by kulało.',
  'Poza rurą, którą idziesz, stoją jej dostawcy. Ślinianki zwilżają i smarują kęsy oraz zaczynają trawienie. Trzustka wysyła do jelita cienkiego enzymy, a do krwi hormony potrzebne, żeby gospodarować tym, co się wchłonęło. Wątroba wytwarza żółć, bez której tłuszcze nie dają się porządnie strawić ani wchłonąć; pęcherzyk żółciowy ją przechowuje i zagęszcza. Sama wątroba robi jeszcze mnóstwo innych rzeczy: przerabia węglowodany i białka, unieszkodliwia wiele toksyn i leków i produkuje większość białek osocza, w tym czynniki krzepnięcia. Teraz wejdziesz do pierwszego z pomocników, czyli do ślinianki.',
  'Na policzku wystaje mała brodawka z otworem, z którego płynie przejrzysta strużka śliny; wokół jama ustna z zębami i językiem.',
  poz={'u': 0.98}, polacz=[k16('glowne-gruczoly-slinowe'), k16('slina-czynnosc')])

J(k16('nablonek-ujscia'), PRZ_A, SLA, 'sciana', 'Ostatni odcinek głównego przewodu, tuż przed ujściem',
  'Płaski nabłonek przy ujściu', 'epithelium stratificatum squamosum noncornificatum', 'Stratified squamous non-keratinized epithelium', '354',
  'Tuż przed ujściem główny przewód każdej ślinianki ma nabłonek wielowarstwowy płaski bez rogowacenia – podobny do tego na policzku, skąd właśnie wchodzisz.',
  'Zanim przewód otworzy się do jamy ustnej, jego wyściółka upodabnia się do śluzówki, do której prowadzi: staje się nabłonkiem wielowarstwowym płaskim nierogowaciejącym. To wiele pięter komórek, coraz bardziej spłaszczonych ku powierzchni, które dobrze znoszą otarcia, lecz nie tworzą twardej, martwej warstwy rogowej. Idąc w głąb, pod prąd śliny, zobaczysz, jak ta posadzka się zmienia: komórki stają się wyższe, pojawiają się różne warianty nabłonka, a w końcu, już w płacikach, komórki z prążkami u podstawy. Tak samo kończą się główne przewody ślinianki podszczękowej i podjęzykowej.',
  'Przy samym wlocie gładka, blada ściana z wielkich, płaskich komórek przechodząca w śluzówkę policzka; ślina płynie maskotce naprzeciw.',
  poz={'u': 0.94}, polacz=[k16('przewody-slinianek')])

B('b-przewod-przyuszniczy', PRZ_A, SLA, 'sciana', 'Na początku przewodu ślinianki przyusznej',
  'Przewód przyuszniczy – gdzie jesteś', 'ductus parotideus', 'Parotid duct', 'III 87–88',
  'Biegnie po mięśniu żwaczu, przebija mięsień policzkowy i uchodzi na brodawce w policzku na wysokości drugiego górnego zęba trzonowego.',
  poz={'u': 0.86})

J(k16('glowne-gruczoly-slinowe'), PRZ_A, SLA, 'sciana', 'Środkowy odcinek przewodu przyusznicy',
  'Trzy pary wielkich ślinianek', 'glandulae salivariae majores', 'Major salivary glands', '351–352, 354',
  'Duże ślinianki to trzy pary: przyuszne, podszczękowe i podjęzykowe. Dają ok. 90% śliny, a ok. 10% dokładają drobne gruczoły rozsiane po całej jamie ustnej.',
  'Po obu stronach głowy leżą trzy duże ślinianki: największa, przyuszna, przy uchu, mniejsza od niej podszczękowa, zwana też podżuchwową, i najmniejsza, podjęzykowa. Dwie ostatnie sąsiadują z mięśniem żuchwowo-gnykowym, który podpiera dno jamy ustnej: podjęzykowa leży nad nim, tuż pod śluzówką, a podszczękowa za jego tylnym brzegiem i niżej. Każda ma własne przewody: przewód przyusznej idzie po mięśniu żwaczu do policzka, a przewody dwóch pozostałych uchodzą na dnie jamy ustnej, przy czym od podjęzykowej odchodzi kilka przewodów. Na dobę ślinianki, razem z drobnymi gruczołami ze śluzówki, wytwarzają od trzech czwartych do półtora litra śliny. Drobne gruczoły dokładają z tego mniej więcej dziesiątą część. Ty wędrujesz właśnie przewodem przyusznicy, prosto w głąb gruczołu.',
  'Długi, jasny przewód o podłużnie pofałdowanej ścianie, ze strużką śliny płynącą ku ujściu; w głębi coraz węższa i ciemniejsza droga do gruczołu.',
  poz={'u': 0.62}, polacz=[k16('slina-sklad'), k16('male-slinianki')])

J(k16('slina-czynnosc'), PRZ_A, SLA, 'sciana', 'Głębsza część przewodu, strumień śliny płynie naprzeciw',
  'Po co nam ślina?', 'saliva', 'Saliva', '351',
  'Ślina smaruje kęs i śluzówkę, zaczyna trawić cukry i tłuszcze i broni przed drobnoustrojami. Ma pH 6,5–6,9, więc łagodzi zmiany kwasowości.',
  'Strumień, pod który idziesz, to płyn o wielu zawodach naraz. Wytwarzają go gruczoły zewnątrzwydzielnicze (egzokrynne), czyli takie, które oddają swój produkt przewodem, a nie do krwi. Ślina zwilża jedzenie i śluzówkę jamy ustnej i daje im poślizg, dzięki czemu połykanie nie drapie. Amylaza otwiera trawienie węglowodanów, a lipaza lipidów. W ślinie są też obrońcy o szerokim, nieswoistym działaniu, na przykład lizozym i laktoferyna. Jej pH, bliskie obojętnemu i mieszczące się między 6,5 a 6,9, pozwala działać jak bufor. U niektórych zwierząt parująca ślina pomaga też chłodzić ciało. Kiedy jej zabraknie, od razu widać, jak wiele z tych zadań robi po cichu.',
  'Przezroczysty, perlisty strumień płynie naprzeciw maskotki, niosąc jasne drobiny enzymów i obrońców; ściany lśnią wilgocią.',
  poz={'u': 0.36}, polacz=[k16('suchosc-w-ustach'), k16('slinotok'), k16('lizozym-slina')])

# ================= MIĘDZYZRAZIKOWY → PRĄŻKOWANY → WSTAWKA → PĘCHERZYK (przyuszna, świat gr-przyuszny) =================
J(k16('torebka-slinianek'), MP, GRB_, 'warstwa', 'Przewód w tkance łącznej między płacikami ślinianki podszczękowej',
  'Torebka, przegrody i płaciki', 'capsula et septa', 'Capsule and septa', '351, 354',
  'Dużą śliniankę otula łącznotkankowa torebka, a przegrody dzielą ją na płaciki. W każdym płaciku siedzą części wydzielnicze i rozgałęzione przewody.',
  'Na zewnątrz każdej dużej ślinianki leży torebka z tkanki łącznej, a od niej w głąb idą przegrody. Dzielą one miąższ na płaciki, czyli małe, osobne kwartały gruczołu. Każdy płacik to skupisko części wydzielniczych, które oddają swój produkt do przewodów rozgałęzionych jak drzewo. Przewody z poszczególnych płacików zbiegają się potem w tkance łącznej między nimi i łączą w coraz grubsze rury. Idąc pod prąd, najpierw jesteś więc w przewodzie między płacikami, a dopiero za chwilę, już bliżej części wydzielniczych, znajdziesz się wewnątrz jednego z nich.',
  'Za ścianami przewodu gruby płaszcz z jasnych włókien; dalej widać osobne kule płacików porozdzielane przegrodami.',
  poz={'u': 0.5}, polacz=[k16('przewody-slinianek'), k16('naczynia-slinianek')])

J(k16('przewody-slinianek'), MP, GRA_, 'sciana', 'Przewód międzypłacikowy przyusznicy, gruba ściana z tkanki łącznej',
  'Od płacika do przewodu głównego', 'ductus interlobulares', 'Interlobular ducts', '353–354, 371',
  'Przewody z płacików zbiegają się w przewody międzypłacikowe: coraz szersze, z coraz grubszą ścianą, aż powstaje przewód główny.',
  'Układ przewodów ślinianki przypomina drzewo. Od pęcherzyków i cewek odchodzą krótkie wstawki, które łączą się w przewody prążkowane, a te spływają z każdego płacika do przewodów międzypłacikowych. Te ostatnie leżą w tkance łącznej pomiędzy płacikami. Dalej są przewody płatowe: najpierw wewnątrz płata, potem między płatami. Im bliżej jamy ustnej, tym przewody są szersze i tym grubszy płaszcz łącznotkankowy je otacza. Z wielu odnóg powstaje w końcu główny przewód, ten, którym prowadzi droga z ust, a tuż przed ujściem jego wyściółka staje się płaska i wielowarstwowa. Nabłonek tych przewodów jest wyjątkowo niejednolity, o czym mówi osobna karta w śliniance podjęzykowej.',
  'Szeroka rura o grubym, włóknistym płaszczu, do której schodzi się kilka węższych odnóg z wyższych pięter; nurt śliny płynie w stronę ujścia.',
  poz={'u': 0.45}, polacz=[k16('nablonek-przewodow'), k16('nablonek-ujscia'), k16('torebka-slinianek')])

J(k16('resorpcja-sodu'), PP, GRA_, 'sciana', 'Przewód prążkowany, strumień z jonami wnika w ścianę',
  'Sód wraca do ciała', 'ductus striatus', 'Striated duct', '354',
  'Komórki przewodów prążkowanych wyłapują z pierwotnej śliny sód. Pofałdowana błona z transporterami przerzuca jony bardzo szybko.',
  'Ślina, która wypływa z pęcherzyków i cewek, to dopiero wersja robocza, tak zwana ślina pierwotna. Przewody prążkowane zabierają z niej jony sodu i oddają je w stronę tkanki. Mają do tego dwa atuty: błonę komórkową mocno sfałdowaną, a więc o dużej powierzchni, oraz liczne transportery jonów w tej błonie. Dzięki temu jony szybko przechodzą na wskroś komórki, co podręcznik nazywa transcytozą. Do ust dociera więc płyn o innym składzie niż ten świeżo wytworzony. Popatrz na złote kulki: odrywają się od strumienia i jedna po drugiej znikają w ścianie.',
  'Złote jony sodu odrywają się od strumienia i znikają między prążkami ściany; za nimi ślina płynie jaśniejsza.',
  poz={'u': 0.72}, polacz=[k16('slina-modyfikacja'), k16('slina-hipotoniczna')])

J(k16('przewody-prazkowane'), PP, GRA_, 'sciana', 'Przewód prążkowany, wysokie komórki z prążkami u podstaw',
  'Przewód prążkowany', 'ductus striatus', 'Striated duct', '352–354',
  'Kilka krótkich wstawek łączy się w przewód prążkowany. Jego komórki są wyższe, walcowate, i poprawiają skład śliny, zanim popłynie dalej.',
  'W obrębie płacika przewody mają dwa etapy. Najpierw są krótkie, niskie wstawki tuż za częściami wydzielniczymi. Kilka takich wstawek łączy się i powstaje przewód o wyraźnie wyższych, walcowatych komórkach, czyli prążkowany. Nazwę zawdzięcza delikatnym paskom widocznym w mikroskopie przy podstawie komórek. To nie jest zwykła rurka do odprowadzania: jego ściana przerabia to, co przez nią płynie. Komórki, tak jak w cewkach śluzowych, leżą na błonie podstawnej. Zajrzyj do środka jednej z nich, a zobaczysz, z czego zbudowane są prążki i jak ślina traci sód.',
  'Rura z wysokich, różowych komórek z jasnymi promienistymi prążkami u podstawy; jony odrywają się od strumienia i wnikają w ścianę; w jednym miejscu wejście do komórki.',
  poz={'u': 0.32}, polacz=[k16('komorka-prazkowana'), k16('mitochondria-prazkow')])

J(k16('wstawka-slinianki'), WS, GRA_, 'sciana', 'Wąski przewód tuż za pęcherzykiem',
  'Wstawka: pierwszy wąski korytarz', 'ductus intercalatus', 'Intercalated duct', '352–354',
  'Z pęcherzyków i cewek ślina płynie najpierw do wstawek: krótkich, wąskich rurek z niskich, sześciennych komórek.',
  'Wstawki to pierwsze i najkrótsze przewody ślinianki. Zaczynają się tuż za częściami wydzielniczymi, zarówno za pęcherzykami surowiczymi, jak i za cewkami śluzowymi, i zbierają z nich świeżo wytworzoną wydzielinę. Ich ściana to jedna warstwa niskich, sześciennych komórek. Na początku układu przewodów sięgają jeszcze wypustki komórek mioepitelialnych, więc także tutaj coś pomaga popychać ślinę do przodu. Po kilka wstawek łączy się ze sobą i w tym miejscu komórki robią się wyższe: zaczyna się przewód prążkowany.',
  'Wąziutki tunel z małych, bladych komórek z okrągłymi jądrami; od zewnątrz cienkie wypustki komórek mioepitelialnych, które napinają się w rytmie wyrzutu.',
  poz={'u': 0.5}, polacz=[k16('przewody-prazkowane'), k16('mioepitelialne')])

J(k16('kanaliki-miedzykomorkowe'), PE, GRA_, 'sciana', 'Środek pęcherzyka surowiczego',
  'Pęcherzyk i jego korytarzyki', 'acinus serosus; canaliculus secretorius intercellularis', 'Serous acinus and intercellular secretory canaliculi', '351–353',
  'Komórki surowicze tworzą okrągły pęcherzyk z maleńkim światłem. Między nimi biegną cieniutkie kanaliki, którymi wydzielina spływa do środka.',
  'Surowicze komórki ustawione dookoła tworzą pęcherzyk, po łacinie acinus, czyli jagodę. Światło w jego środku jest bardzo małe, więc na przekroju łatwo je przeoczyć. Na schemacie płacika widać też międzykomórkowe kanaliki wydzielnicze: wąziutkie szczeliny biegnące między bokami sąsiednich komórek i połączone ze światłem pęcherzyka. Nazwa mówi sama za siebie: tędy spływa to, co komórki wytworzyły. Z pęcherzyka wydzielina płynie dalej do wstawki, wąskiej rurki, którą spotkasz znowu, wracając ku ujściu.',
  'Kulista komora z maleńkim otworem w środku; między komórki wchodzą cienkie, ciemne kanaliki, którymi spływa wydzielina.',
  poz={'s': 28}, polacz=[k16('komorki-surowicze'), k16('wstawka-slinianki')])

J(k16('amylaza'), PE, GRA_, 'sciana', 'Świecące ziarnistości przy szczytach komórek',
  'Amylaza i spółka', 'α-amylasum', 'α-Amylase', '354',
  'Komórki przyusznicy obficie wydzielają α-amylazę, która już w ustach zaczyna rozkładać węglowodany. Dodają też białka walczące z drobnoustrojami.',
  'Główny towar przyusznicy to α-amylaza. Rozpoczyna hydrolizę węglowodanów, czyli rozcinanie ich z udziałem wody, jeszcze zanim kęs dotrze do żołądka. Obok niej komórki surowicze wypuszczają białka bogate w prolinę o działaniu przeciwdrobnoustrojowym oraz inne białka ochronne. Ślina nie daje więc tylko poślizgu: od pierwszej chwili jest to zarówno początek trawienia, jak i pierwsza linia obrony. Wszystko to czeka w ziarnistościach przy szczycie komórki, aż gruczoł dostanie sygnał, a wtedy trafia do światła pęcherzyka i płynie dalej.',
  'Z ziaren przy szczytach komórek sypią się świecące cząstki enzymu i płyną strumieniem w stronę światła; obok łańcuszki węglowodanów rozpadają się na kawałki.',
  poz={'s': 21}, polacz=[k16('lizozym-slina'), k16('slinianka-przyuszna')])

J(k16('komorki-surowicze'), PE, GRA_, 'komorka', 'Przy bocznej ścianie pęcherzyka, przekrój komórki od podstawy do szczytu',
  'Komórka surowicza', 'serocytus', 'Serous cell', '351–354',
  'Piramidka z okrągłym jądrem: przy podstawie fabryka białek (szorstka siateczka), przy szczycie ziarnistości z gotowym towarem.',
  'Komórka surowicza jest spolaryzowana, ma więc wyraźny dół i górę. Przypomina piramidę z szeroką podstawą od zewnątrz pęcherzyka i wąskim szczytem przy świetle. Jądro jest okrągłe. Bliżej podstawy leży dobrze barwiąca się szorstka siateczka śródplazmatyczna, która wytwarza białka, a przy szczycie czekają ziarnistości z gotową wydzieliną, w mikroskopie elektronowym małe i ciemne. U góry sąsiadki spinają obwódki zamykające i zwierające, które uszczelniają pęcherzyk. Komórki te wytwarzają enzymy i inne białka, więc to z nich pochodzi rzadka, lecz bogata w białka część śliny.',
  'Wokół maskotki piramidalne komórki: okrągłe jądra, pofałdowana siateczka przy podstawie, bliżej światła gromady ziaren, które co chwilę otwierają się i wyrzucają zawartość.',
  poz={'s': 15}, polacz=[k16('slinianka-przyuszna'), k16('komorki-sluzowe')])

J(k16('slinianka-przyuszna'), PE, GRA_, 'gruczol', 'Głęboko w gruczole: same pęcherzyki surowicze',
  'Przyusznica: tylko pęcherzyki surowicze', 'glandula parotidea', 'Parotid gland', '351, 353–354',
  'Przyusznica, przy uchu na policzku, ma wyłącznie pęcherzyki surowicze. Jej ślina jest więc rzadka i wodnista.',
  'Ślinianki przyuszne to rozgałęzione gruczoły surowicze: w środku są tylko pęcherzyki z komórkami wytwarzającymi białka, bez cewek śluzowych. Dlatego ich wydzielina jest wodnista. Jak rozpoznać ten gruczoł na preparacie? Widać gęste, ciasno upakowane pęcherzyki, pomiędzy nimi przewody, a także przegrody z tkanki łącznej, w których często siedzą komórki tłuszczowe. W skrawku półcienkim wyraźnie rysują się drobne ziarnistości wydzielnicze, a po zwykłym barwieniu lepiej widać prążkowane przewody i przegrody. Bladych, śluzowych plam, które zobaczysz w innych śliniankach, tu nie ma.',
  'Ciasny świat fioletowych, kulistych komór pełnych drobnych ziaren; między nimi beżowe przegrody z pojedynczymi wielkimi kroplami tłuszczu; żadnych bladych cewek.',
  poz={'s': 9}, polacz=[k16('slinianka-podszczekowa'), k16('slinianka-podjezykowa')])

# ================= MIĘDZY PĘCHERZYKAMI (świat „okolica”) =================
J(k16('mioepitelialne'), OK, 'okolica', 'komorka', 'Na zewnętrznej powierzchni pęcherzyka, przy błonie podstawnej',
  'Komórki mioepitelialne: koszyczek', 'myoepitheliocytus', 'Myoepithelial cell', '352–354',
  'Małe, spłaszczone komórki z długimi wypustkami obejmują pęcherzyki jak koszyczek. Gdy się kurczą, wypychają ślinę dalej.',
  'Komórki mioepitelialne leżą jeszcze po wewnętrznej stronie błony podstawnej, na zewnątrz komórek wydzielniczych. Ich wypustki obejmują pęcherzyki, cewki śluzowe i początkowe odcinki przewodów. Same są małe i płaskie, ale kilka wypustek potrafi opasać całą jednostkę. Ponieważ są kurczliwe, ściskają ją i pomagają przesunąć wydzielinę z części wydzielniczej do przewodów i wzdłuż nich. Ich opis znajdziesz też w rozdziale 4. Na zdjęciu z mikroskopu elektronowego mieszanego pęcherzyka widać je jako drobne komórki przytulone do jego boków, z wypustkami sięgającymi dookoła.',
  'Gwiaździste, różowe komórki z długimi wypustkami oplatają kuliste pęcherzyki; co chwilę napinają się razem i pęcherzyk się spłaszcza, wyrzucając ślinę.',
  poz={'s': 18}, polacz=[k16('unerwienie-slinianek'), k16('wstawka-slinianki')])

J(k16('iga-slina'), OK, 'okolica', 'warstwa', 'Tkanka łączna z komórkami plazmatycznymi, przy małych przewodach',
  'IgA: przesyłka do śliny', 'immunoglobulinum A secretorium', 'Secretory IgA', '354–355',
  'Plazmocyty wokół przewodów wypuszczają IgA. Komórki nabłonka łączą ją z komponentą sekrecyjną i przenoszą do śliny, gdzie broni jamy ustnej.',
  'W tkance łącznej wokół małych przewodów wewnątrz płacików siedzą komórki plazmatyczne. Produkują przeciwciała klasy A, czyli IgA. Żeby trafić do śliny, IgA musi przejść przez nabłonek. Komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych wytwarzają dla niej białko zwane komponentą sekrecyjną. Razem tworzą kompleks i w tej postaci przesyłka wędruje do śliny. Tam pilnuje jamy ustnej, broniąc jej przed określonymi chorobotwórczymi drobnoustrojami. Podobne komórki plazmatyczne uwalniające IgA znajdują się również w drobnych gruczołach ślinowych.',
  'Okrągłe plazmocyty wyrzucają złote, rozwidlone cząsteczki, które płyną ku ścianom przewodu, znikają w komórkach i wynurzają się po drugiej stronie w parze z drugim białkiem.',
  poz={'s': 37}, polacz=[k16('male-slinianki'), 'k-ogol-iga'])

J(k16('unerwienie-slinianek'), OK, 'okolica', 'sciana', 'Nerw w przegrodzie z gałązkami do komórek',
  'Kto daje sygnał do ślinienia?', 'innervatio autonomica', 'Autonomic control of salivation', '354',
  'Zapach i smak jedzenia pobudzają nerwy przywspółczulne i płynie obfita, wodnista ślina. Układ współczulny hamuje: w lęku zasycha w ustach.',
  'Gruczoły nie decydują same, kiedy pracować. Sterują nimi nerwy autonomiczne. Gdy czujesz zapach albo smak jedzenia, zwykle pobudza się układ przywspółczulny, a ślinianki zaczynają produkować obfitą, wodnistą ślinę, w której składników organicznych jest stosunkowo mało. Układ współczulny działa przeciwnie: hamuje takie wydzielanie, więc w stresie, lęku czy niepokoju usta robią się suche. Sam płyn potrzebny do śliny pochodzi z naczyń włosowatych otaczających części wydzielnicze, a nerwy mówią gruczołom, kiedy z niego skorzystać.',
  'Cienki złocisty nerw biegnie w przegrodzie; gdy przychodzi „zapach jedzenia”, błysk mknie po nerwie i pęcherzyki zaczynają się kurczyć; przy stresie gasną i strumień wysycha.',
  poz={'s': 58}, polacz=[k16('naczynia-slinianek'), k16('slina-czynnosc')])

J(k16('naczynia-slinianek'), OK, 'okolica', 'warstwa', 'Naczynie włosowate przy częściach wydzielniczych',
  'Naczynia i nerwy w płaciku', 'vasa sanguinea et nervi', 'Blood vessels and nerves', '354',
  'Naczynia i nerwy wchodzą przez wnękę i rozchodzą się po płacikach. Z naczyń włosowatych bierze się płyn, z którego powstaje ślina.',
  'Każda duża ślinianka ma wnękę, czyli bramę, przez którą wchodzą naczynia i nerwy. Potem rozgałęziają się coraz drobniej w płacikach. Wokół części wydzielniczych i przewodów tworzą bogaty splot naczyniowy i nerwowy. Szczególnie ważne są naczynia włosowate otaczające pęcherzyki i cewki: to z nich komórki czerpią płyn potrzebny do wytworzenia śliny. Bez dopływu krwi nie byłoby z czego robić wydzieliny. Obok biegną włókna nerwowe, którymi przychodzi sygnał, że pora przyspieszyć. Masz więc przed sobą dostawę wody i przewody sygnałowe.',
  'Czerwone naczynie włosowate z pojedynczymi krwinkami i cienki złoty nerw z gałązkami do komórek; z naczynia ku komórkom przesączają się kropelki płynu.',
  poz={'s': 76}, polacz=[k16('torebka-slinianek'), k16('unerwienie-slinianek')])

# ================= WNĘTRZE KOMÓRKI PRZEWODU PRĄŻKOWANEGO (świat „prazki”) =================
J(k16('komorka-prazkowana'), KO, 'prazki', 'komorka', 'Od szczytu komórki, przy świetle przewodu',
  'Komórka, która przesiewa ślinę', 'cellula ductus striati', 'Striated duct cell', '352, 354, 356',
  'Jesteś w walcowatej komórce przewodu prążkowanego: typowy specjalista od przenoszenia jonów, z głębokimi fałdami u dołu i mnóstwem mitochondriów.',
  'Komórki przewodu prążkowanego są walcowate i należą do rodziny komórek przenoszących jony: mają głębokie fałdy błony przy podstawie i bardzo dużo mitochondriów. U góry, przy świetle przewodu, z którego tu wchodzisz, sąsiednie komórki łączą się ze sobą splatającymi się fałdami błony, co widać na zdjęciach ze skaningowego mikroskopu elektronowego. Światło przewodu jest tam małe. Dalej w głąb, za jądrem, czeka cały labirynt fałdów i mitochondriów: to właśnie w nich dzieje się przenoszenie jonów. Przez tę komórkę, w przeciwną stronę, jedzie też do śliny przeciwciało IgA w parze z komponentą sekrecyjną.',
  'Wysoka komora: jądro wisi w środku, niżej rzędy fałdów; ku dnu płyną złote i zielone kulki, a ku szczytowi suną paczuszki z IgA.',
  poz={'s': 11}, polacz=[k16('faldy-podstawne'), k16('mitochondria-prazkow'), k16('iga-slina')])

J(k16('faldy-podstawne'), KO, 'prazki', 'komorka', 'Wąskie korytarze między fałdami błony u podstawy',
  'Fałdy błony u podstawy', 'plicae membranae basalis', 'Basal membrane infoldings', '354, 356',
  'Błona komórki tworzy tu głębokie fałdy, najbogatsze przy podstawie. Fałdy sąsiednich komórek zazębiają się jak palce splecionych dłoni.',
  'Stoisz w wąskich przejściach między fałdami. To wgłębienia błony komórkowej od strony podstawy i boków, najlepiej rozbudowane przy samym dole komórki. Gdy zdejmie się błonę podstawną i obejrzy komórki od spodu w skaningowym mikroskopie elektronowym, widać, że fałdy jednej komórki wchodzą pomiędzy fałdy sąsiadki i splatają się z nimi. Taki układ bardzo powiększa powierzchnię, przez którą komórka może wymieniać jony z tkanką. Przy szczycie, od strony światła przewodu, sąsiadki także łączą się ze sobą splecionymi wypustkami błony.',
  'Wysokie, faliste ściany z błony, między nimi wąskie korytarze; grzbiety prześwitują i widać, jak wchodzą między grzbiety sąsiedniej komórki.',
  poz={'s': 45}, polacz=[k16('mitochondria-prazkow'), k16('komorka-prazkowana')])

J(k16('mitochondria-prazkow'), KO, 'prazki', 'komorka', 'Rzędy mitochondriów w korytarzach między fałdami',
  'Skąd się biorą prążki?', 'mitochondria; striae basales', 'Mitochondria and basal striations', '354, 356',
  'Między fałdami stoją mitochondria ustawione w rzędy. To one dają delikatne prążki u podstawy komórek widoczne w zwykłym mikroskopie.',
  'Prążki, od których przewód wziął nazwę, to w rzeczywistości szeregi mitochondriów. Siedzą w fałdach błony u podstawy komórki i układają się jeden za drugim. Ponieważ jest ich tak wiele, cały dół komórki po zabarwieniu wygląda, jakby ktoś pokreślił go delikatnymi kreskami rozchodzącymi się promieniście w stronę jądra. Mitochondria to elektrownie komórki, więc taki tłum tuż przy błonie z transporterami jonów ma sens: przenoszenie jonów wymaga dużo energii, a dostawa jest na miejscu. Na preparacie właśnie te prążki pomagają odróżnić przewód prążkowany od wstawki.',
  'W korytarzach między fałdami stoją rzędy pomarańczowoczerwonych, prążkowanych mitochondriów, które lekko błyskają od pracy.',
  poz={'s': 56}, polacz=[k16('faldy-podstawne'), k16('przewody-prazkowane')])

J(k16('slina-hipotoniczna'), KO, 'prazki', 'komorka', 'Przy dnie komórki, przed błoną podstawną',
  'Ślina rzadsza w soli', 'saliva hypotonica', 'Hypotonic saliva', '354',
  'Po oddaniu jonów ślina ma mniejsze stężenie soli niż płyny tkanek: mówimy, że jest lekko hipotoniczna.',
  'Efekt całej tej pracy widać w samej ślinie. Z pierwotnej wydzieliny, która powstała w pęcherzykach i cewkach, przewody prążkowane zabrały sporo sodu. To, co płynie dalej ku jamie ustnej, ma więc mniej soli i staje się lekko hipotoniczne. Słowo „hipotoniczny” oznacza płyn o niższym ciśnieniu osmotycznym, czyli mniejszym stężeniu rozpuszczonych substancji niż w otoczeniu. Sód nie ginie: wraca przez błonę do tkanki łącznej, w której biegną naczynia krwionośne, i zostaje w organizmie.',
  'Za fałdami strumień jaśnieje i traci złote kulki; przy dnie komórki błona podstawna, za nią naczynie, do którego wędrują jony.',
  poz={'s': 65}, polacz=[k16('resorpcja-sodu'), k16('naczynia-slinianek')])

# ================= ŚLINIANKA PODSZCZĘKOWA (przewód, przewód prążkowany, mieszana jednostka) =================
B('b-przewod-podszczekowy', PRZ_B, SLB, 'sciana', 'Na początku przewodu ślinianki podszczękowej',
  'Przewód podszczękowy – gdzie jesteś', 'ductus submandibularis', 'Submandibular duct', 'III 91',
  'Biegnie nad mięśniem żuchwowo-gnykowym ku przodowi i uchodzi na mięsku podjęzykowym, na dnie jamy ustnej za dolnym przyśrodkowym siekaczem.',
  poz={'u': 0.88})

J(k16('suchosc-w-ustach'), PRZ_B, SLB, 'sciana', 'Środkowy odcinek przewodu podszczękowej, strumień słabnie',
  'Gdy śliny brakuje: kserostomia', 'xerostomia', 'Xerostomia', '351, 354',
  'Za mało śliny to suchość w ustach, czyli kserostomia. Może ją wywołać świnka, napromieniowanie gruczołów albo niektóre leki, np. przeciwhistaminowe.',
  'Popatrz, co się dzieje, gdy strumień słabnie: ściany przewodu matowieją, a jama ustna traci poślizg. Zbyt małe wytwarzanie śliny nazywamy kserostomią. Przyczyną są rzeczy działające na duże ślinianki: zakażenie wirusem świnki, napromieniowanie gruczołów albo uboczne działanie leków, na przykład przeciwhistaminowych, czyli stosowanych przy alergii. Bez śliny gorzej idzie wszystko, czym zajmuje się ona na co dzień: zwilżanie i połykanie kęsów, wstępne trawienie, ochrona śluzówki i pilnowanie pH. Chwilową suchość daje też pobudzenie układu współczulnego w stresie.',
  'Strumień śliny stopniowo wysycha, posadzka matowieje i pęka w drobne, suche łuski; maskotka trochę ślizga się po suchym dnie.',
  poz={'u': 0.5}, klin='Kserostomia (suchość w ustach): świnka, napromieniowanie ślinianek albo leki, np. przeciwhistaminowe.', polacz=[k16('slina-czynnosc'), k16('unerwienie-slinianek')])

J(k16('slina-modyfikacja'), PP, GRB_, 'sciana', 'Przewód prążkowany podszczękowej: jony znikają, drobinki dochodzą',
  'Przewody poprawiają ślinę', 'saliva primaria', 'Modification of primary saliva', '351',
  'Przewody nie tylko odprowadzają. Zabierają ze śliny dużo sodu i chlorków, a dokładają niektóre czynniki wzrostu i enzymy trawienne.',
  'Ślina, która wychodzi z części wydzielniczych, nie jest jeszcze tą, którą poczujesz w ustach. Komórki przewodów, odprowadzając ją z jednostek wydzielniczych, zmieniają jej skład w dwóch kierunkach. Z jednej strony wyciągają z niej duże ilości jonów sodowych i chlorkowych. Z drugiej dorzucają coś od siebie: do śliny trafiają niektóre czynniki wzrostu i enzymy trawienne. To jak linia montażowa, na której towar jednocześnie się odsala i uzupełnia. Zanim więc ślina dotrze do jamy ustnej, jest produktem przerobionym, a nie surową wydzieliną pęcherzyka.',
  'Złote i zielonkawe jony znikają w ścianie, a z komórek wyskakują drobne jasne ziarenka, czyli czynniki wzrostu i enzymy, i wpadają do strumienia.',
  poz={'u': 0.5}, polacz=[k16('resorpcja-sodu'), k16('slina-hipotoniczna')])

J(k16('slina-sklad'), CM, GRB_, 'gruczol', 'Mieszana jednostka, gdzie stykają się komórki śluzowe i surowicze',
  'Surowicza, śluzowa czy mieszana?', 'secretio serosa, mucosa et seromucosa', 'Serous, mucous and mixed secretion', '351–355',
  'O gęstości śliny decyduje mucyna. Jednostki wydzielnicze budują trzy typy komórek: surowicze, śluzowe i kurczliwe mioepitelialne.',
  'Wydzielinę ślinianek dzieli się na surowiczą, śluzowo-surowiczą i śluzową, a o tym, która to, decyduje zawartość mucyny, czyli glikoproteiny, która zmienia wodę w śluz. Przyusznica daje ślinę czysto surowiczą, rzadką. Podszczękowa i podjęzykowa mieszaną, śluzowo-surowiczą. Drobne gruczoły w śluzówce głównie śluzową. Jednostki wydzielnicze ślinianek budują trzy rodzaje komórek nabłonkowych: surowicze, śluzowe i mioepitelialne, ale nie w każdej jednostce są wszystkie: w przyusznicy śluzowych brak. Dwa pierwsze rodzaje wytwarzają wydzielinę, a trzeci obejmuje całość od zewnątrz i pomaga ją wypchnąć. Tabela obok pozwala porównać gruczoły.',
  'Obok jasnych, bursztynowych cewek ciągną się kleiste nitki śluzu, a z malinowego półksiężyca płynie rzadka, przejrzysta ciecz; w świetle widać, jak się mieszają.',
  poz={'s': 50}, tab=[['Gruczoł', 'Wydzielina', 'Cechy'],
                     ['przyuszna', 'surowicza, wodnista', 'same pęcherzyki surowicze'],
                     ['podszczękowa', 'śluzowo-surowicza, przewaga surowiczej', 'pęcherzyki i jednostki mieszane z półksiężycami; 2/3 śliny'],
                     ['podjęzykowa', 'śluzowo-surowicza, głównie śluz', 'cewki śluzowe, nieliczne komórki surowicze; najmniejsza z dużych'],
                     ['drobne', 'zwykle śluzowa', 'bez torebki; ok. 10% śliny']],
  polacz=[k16('slinianka-przyuszna'), k16('slinianka-podszczekowa')])

J(k16('slinianka-podszczekowa'), CM, GRB_, 'gruczol', 'Mieszana jednostka, przewaga pęcherzyków surowiczych w tle',
  'Podszczękowa: dwie trzecie śliny', 'glandula submandibularis', 'Submandibular gland', '354–355',
  'Ślinianka podszczękowa daje aż dwie trzecie całej śliny. Jest mieszana, ale przeważają w niej komórki surowicze.',
  'Ślinianka podszczękowa, zwana też podżuchwową, to rozgałęziony gruczoł cewkowo-pęcherzykowy, mieszany, surowiczo-śluzowy. Większość części wydzielniczych stanowią pęcherzyki surowicze, ale jest też sporo jednostek mieszanych, w których śluzowe cewki kończą się surowiczymi półksiężycami. Na zwykłym preparacie ciemne pęcherzyki i półksiężyce leżą obok bladych komórek śluzowych zebranych w cewki, a cienkie przewody wewnątrzpłacikowe odbierają z nich wydzielinę. W mikroskopie elektronowym w jednym mieszanym pęcherzyku widać obok siebie oba rodzaje komórek wokół małego światła. To właśnie ten gruczoł dostarcza większość śliny.',
  'Przeplatają się malinowe, kuliste pęcherzyki i jasne bursztynowe cewki, z przewagą tych pierwszych; wydzielina z obu miesza się w świetle.',
  poz={'s': 38}, polacz=[k16('polksiezyc'), k16('slinianka-przyuszna')])

J(k16('komorki-sluzowe'), CM, GRB_, 'komorka', 'Ściana cewki śluzowej: komórki przy podstawie',
  'Komórka śluzowa', 'mucocytus', 'Mucous cell', '352–354',
  'Jasna, pękata komórka cewki śluzowej: spłaszczone jądro przyparte do podstawy, a reszta wypchana kroplami śluzu.',
  'Komórki śluzowe, podobnie jak surowicze, zwężają się ku światłu jak piramidki, ale są od nich nieco bardziej walcowate. Ich jądra są spłaszczone, o zbitej chromatynie, i leżą tuż przy podstawie, jakby coś je przygniotło. Ku szczytowi gromadzą się duże, lubiące wodę ziarnistości, bardzo podobne do tych z komórek kubkowych w jelicie. Mikroskop elektronowy pokazuje różnicę od razu: obok siebie stoją komórki z wielkimi kroplami i komórki surowicze z małymi, ciemnymi ziarnami. W zwykłym preparacie śluzowe wypadają blado, więc łatwo je odróżnić od ciemniejszych surowiczych.',
  'Wysokie komórki w barwie jasnego bursztynu pękają od dużych kropel; jądra jak cienkie sierpy przy samym dnie; krople co chwilę wypływają do światła.',
  poz={'s': 27}, polacz=[k16('sluz-mucyny'), k16('komorki-surowicze')])

J(k16('lizozym-slina'), CM, GRB_, 'sciana', 'Przy komórkach surowiczych, gdzie pływa bakteria',
  'Lizozym: łamacz ścian bakterii', 'lysozymum', 'Lysozyme', '338, 351, 354–355',
  'Komórki surowicze podszczękowej dodają do śliny lizozym – enzym rozkładający ściany bakterii.',
  'Poza tym, co było w przyusznicy, czyli α-amylazą i białkami z dużą ilością proliny, komórki surowicze ślinianki podszczękowej wydzielają lizozym. To enzym, który hydrolizuje, czyli rozkłada z udziałem wody, ściany bakterii. Należy do nieswoistych, działających szeroko elementów obrony, jakie niesie ślina, podobnie jak laktoferyna. Lizozym dokładają także nieliczne komórki surowicze ślinianki podjęzykowej. Ten sam enzym działa w jelicie, gdzie wydzielają go komórki Panetha na dnie krypt.',
  'Świecące cząsteczki enzymu przylegają do pływającej bakterii i dziurawią jej ścianę, po czym ta rozpada się na bąbelki.',
  poz={'s': 15}, polacz=[k16('amylaza'), 'k-jc-paneth'])

J(k16('polksiezyc'), CM, GRB_, 'gruczol', 'Ślepy koniec cewki śluzowej z czapeczką surowiczą',
  'Półksiężyc surowiczy', 'semiluna serosa', 'Serous demilune', '352, 354–355',
  'Na końcu cewki śluzowej siedzą komórki surowicze w kształcie półksiężyca. Ten sierp to jednak częściowo artefakt z przygotowania preparatu.',
  'W jednostkach mieszanych podszczękowej komórki surowicze skupiają się na dalszym, ślepym końcu krótkiej cewki śluzowej. Często tworzą kształt sierpa i dlatego nazwano go półksiężycem surowiczym. Uwaga na pułapkę z mikroskopu: przynajmniej częściowo ten obraz jest sztuczny. Przy przygotowywaniu skrawka sąsiednie komórki śluzowe puchną nieproporcjonalnie mocno, przez co komórki surowicze wyglądają na zepchnięte w czapeczkę. W żywym gruczole układ może być więc trochę inny niż na zdjęciu. Pamiętaj o tym, rozpoznając preparat.',
  'Na końcu bursztynowej cewki malinowa czapeczka z komórek surowiczych, spokojnie przylegająca do jasnych komórek śluzowych; nic tu nie puchnie, bo obrzmienie powstaje dopiero przy robieniu preparatu.',
  poz={'s': 9}, polacz=[k16('slinianka-podszczekowa')])

# ================= ŚLINIANKA PODJĘZYKOWA (przewód i cewka śluzowa) =================
J(k16('nablonek-przewodow'), MP, GRC_, 'sciana', 'Przewód międzypłacikowy podjęzykowej: nabłonek w łatki',
  'Nabłonek bez wzoru', 'epithelium ductus interlobularis', 'Lining of interlobular ducts', '354',
  'W tych przewodach miesza się kilka nabłonków i komórek: wchłaniające jony, śluzowe, dokrewne i macierzyste. Porządku w tym układzie brak.',
  'Ta ściana wygląda jak patchwork. W przewodach międzypłacikowych spotkasz zarówno nabłonek jednowarstwowy (sześcienny albo walcowaty), jak i wielowarstwowy (też sześcienny albo walcowaty) oraz wielorzędowy. Układają się one bez widocznego porządku. Może to dlatego, że mieszkają tu komórki o różnych zajęciach. Jedne aktywnie wchłaniają jony, inne wydzielają mucyny i inne białka. Są też komórki enteroendokrynne, czyli dokrewne, oraz małe komórki macierzyste przy podstawie, z których mogą powstawać następne. Wszystkie te typy znajdziesz już w drobnych, mocno rozgałęzionych odcinkach przewodów.',
  'Ściana w łatki: niskie i wysokie komórki, jasne śluzowe, małe ciemne przy podstawie i pojedyncze złotawe dokrewne.',
  poz={'u': 0.5}, polacz=[k16('przewody-slinianek')])

B('b-przewod-podjezykowy', PRZ_C, SLC_, 'sciana', 'Na początku przewodu podjęzykowego większego',
  'Przewód podjęzykowy większy – gdzie jesteś', 'ductus sublingualis major', 'Major sublingual duct', 'III 93',
  'Uchodzi na mięsku podjęzykowym na dnie jamy ustnej, razem z przewodem podszczękowym albo tuż obok niego.',
  poz={'u': 0.75})

J(k16('slinotok'), CS, GRC_, 'sciana', 'Cewka zalewana obfitą wydzieliną',
  'Ślinotok: za dużo śliny', 'sialorrhoea', 'Sialorrhea', '351–353',
  'Nadmiar śliny to ślinotok. Towarzyszy nudnościom, zapaleniom w jamie ustnej i wściekliźnie.',
  'Bywa, że ślinianki produkują więcej śliny, niż potrzeba, i wtedy mówimy o ślinotoku. Często towarzyszy nudnościom i stanom zapalnym w jamie ustnej. Występuje też przy zakażeniu wirusem wścieklizny. Warto zestawić go z odwrotnym kłopotem, kserostomią, czyli suchością w ustach: świnka, napromieniowanie gruczołów lub niektóre leki potrafią zmniejszyć produkcję śliny tak bardzo, że usta wysychają. Dla porównania: zwykle wszystkie ślinianki razem dają od trzech czwartych do półtora litra śliny na dobę.',
  'Z cewek wylewa się tyle śluzu i śliny, że poziom płynu rośnie i maskotka musi płynąć; po chwili opada.',
  poz={'s': 53}, klin='Ślinotok towarzyszy nudnościom, zapaleniom w jamie ustnej i wściekliźnie.', polacz=[k16('slina-czynnosc'), k16('unerwienie-slinianek')])

J(k16('male-slinianki'), CS, GRC_, 'sciana', 'Widok na drobne gruczołki z krótkimi przewodami',
  'Drobne gruczoły w całej jamie ustnej', 'glandulae salivariae minores', 'Minor salivary glands', '351, 355',
  'Prócz trzech dużych par masz w śluzówce mnóstwo drobnych gruczołów bez torebki, z krótkimi przewodami. Dają głównie śluz.',
  'Drobne gruczoły ślinowe rozsiane są w błonie śluzowej i podśluzowej całej jamy ustnej. Nie mają torebki, a ich krótkie przewody uchodzą wprost do ust. Zwykle są to gruczoły śluzowe. Wyjątek to małe gruczoły surowicze u podstawy brodawek okolonych na języku (gruczoły von Ebnera). W drobnych gruczołach także pracują komórki plazmatyczne wypuszczające IgA. Choć każdy z nich jest maleńki, wszystkie razem wytwarzają około dziesiątej części śliny.',
  'W ścianie małe otwory, z każdego kropla śluzu; przy jednej z brodawek okolonych cienki, przejrzysty strumyk z surowiczego gruczołu.',
  poz={'s': 40}, polacz=[k16('glowne-gruczoly-slinowe'), 'k-jezyk-ebner'])

J(k16('sluz-mucyny'), CS, GRC_, 'sciana', 'W świetle cewki, między nitkami śluzu',
  'Mucyny: poślizg i woda', 'mucinum', 'Mucins', '353',
  'Mucyny chłoną wodę i robią ze śliny śliski śluz. Komórki śluzowe układają się zwykle w cewki, a nie w okrągłe pęcherzyki.',
  'W wierzchołkach komórek śluzowych czekają ziarnistości z mucynami. To glikoproteiny, które chętnie wiążą wodę, i to one dają ślinie poślizg. Ta sama cecha sprawia, że w rutynowych preparatach barwią się słabo, dlatego komórki śluzowe wyglądają tam jak puste, jasne pola. Komórki te zwykle tworzą walcowate cewki, nie pęcherzyki. W gruczołach mieszanych obie formy łączą się w jednostki cewkowo-pęcherzykowe, które jednocześnie dają wydzielinę śluzową i surowiczą, czyli gęstą i rzadką.',
  'Gęste, lśniące nitki śluzu przeciągnięte przez światło; krople z komórek pęcznieją w kontakcie z wodą i sklejają się w śliski strumień.',
  poz={'s': 26}, polacz=[k16('komorki-sluzowe')])

J(k16('slinianka-podjezykowa'), CS, GRC_, 'gruczol', 'Głęboko w gruczole: szerokie, jasne cewki',
  'Podjęzykowa: królestwo śluzu', 'glandula sublingualis', 'Sublingual gland', '354–355, 371',
  'Najmniejsza z dużych ślinianek. Ma głównie cewki śluzowe, więc daje przede wszystkim śluz; nieliczne komórki surowicze dodają amylazę i lizozym.',
  'Ślinianka podjęzykowa też jest rozgałęzionym gruczołem cewkowo-pęcherzykowym i też jest mieszana, ale wyraźnie przechyla się ku śluzowi. Przeważają w niej cewki z komórek śluzowych, słabo się barwiących, więc na preparacie wygląda blado, jak siatka jasnych oczek. Nieliczne komórki surowicze dodają amylazę i lizozym; na niektórych cewkach siedzą w kształcie półksiężyca. W tkance łącznej widać małe przewody wewnątrz płacików, a obok, na tym samym skrawku, pęczki mięśni języka o poprzecznym prążkowaniu: to dobra wskazówka, czym jest ten preparat i skąd pochodzi.',
  'Szerokie, perłowe cewki pełne kleistych kropel, gęsta, ciągnąca się wydzielina; za ścianą czerwone, prążkowane pęczki mięśni języka.',
  poz={'s': 12}, polacz=[k16('slinianka-podszczekowa'), k16('slinianka-przyuszna'), k16('polksiezyc')])
