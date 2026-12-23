# -*- coding: utf-8 -*-
# Karty części D (jelito grube, kanał odbytu, tabela 15-2, przypadki), Junqueira str. 342–350 + tabliczki Bochenka t. III.
K = []


def J(id_, kraina, typ, gdzie, tor, s, t, la, en, kr, wi, str_, swiat, punkty=None, tab=None, klin=None, polacz=None):
    k = dict(id=id_, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=gdzie, tor=tor, s=s), t=t, la=la, en=en, kr=kr, wi=wi)
    if punkty: k['punkty'] = punkty
    if tab: k['tab'] = tab
    if klin: k['klin'] = klin
    k['str'] = str_
    k['swiat'] = swiat
    if polacz: k['polacz'] = polacz
    K.append(k)


def B(id_, kraina, typ, gdzie, tor, s, t, la, en, kr, str_):
    K.append(dict(id=id_, zr='B', kraina=kraina, miejsce=dict(typ=typ, opis=gdzie, tor=tor, s=s), t=t, la=la, en=en, kr=kr, str=str_, tom='t. III'))


SL = 'p-jelito-slepe'
WY = 'p-wyrostek-robaczkowy'
WS = 'p-okreznica-wstepujaca'
PO = 'p-okreznica-poprzeczna'
ZS = 'p-okreznica-zstepujaca'
ES = 'p-okreznica-esowata'
OD = 'p-odbytnica'

# ====================== kątnica ======================
J('k-d-zastawka', 'katnica', 'zwieracz', 'ujście jelita krętego do kątnicy', SL, 0.98,
  'Brama do jelita grubego', 'valvula ileocaecalis', 'Ileocaecal valve',
  'Przechodzisz przez zastawkę krętniczo-kątniczą. Stoi między końcem jelita krętego a workowatą kątnicą, początkiem jelita grubego.',
  'Zastawka krętniczo-kątnicza leży dokładnie tam, gdzie jelito kręte uchodzi do jelita grubego. Po tej stronie otwiera się kątnica: krótkie, workowate poszerzenie, od którego odchodzi cienki wyrostek robaczkowy. Spójrz za siebie i przed siebie. Za tobą las kosmków i fałdy jelita cienkiego, przed tobą ściana bez kosmków. Od tego progu zmieniają się zadania: trawienie zakończyło się wyżej, a tutaj chodzi o wodę, elektrolity i formowanie kału. Rozejrzyj się z progu po obu stronach, bo tu kończy się jedna kraina histologiczna i zaczyna druga.',
  '342, 344',
  'Dwie miękkie wargi sterczą do wnętrza kątnicy i co kilka sekund rozchylają się, wypuszczając porcję treści; przejść można tylko w tej chwili. Za plecami ostatnie kosmki, przed maskotką ściana z kropkami ujść gruczołów.',
  polacz=['k-d-grube', 'k-boch-d-zastawka'])

J('k-d-grube', 'katnica', 'wejscie', 'tuż za zastawką, na dnie kątnicy', SL, 0.8,
  'Jelito grube: inna kraina', 'intestinum crassum', 'Large intestine',
  'Krócej i dużo szerzej niż w jelicie cienkim. Tu odzyskuje się wodę i elektrolity, a z niestrawionych resztek powstaje kał.',
  'Jelito grube ma mniej niż jedną trzecią długości jelita cienkiego, za to jest szersze: 6–7 cm średnicy. Jego zadania to wchłanianie wody i elektrolitów oraz formowanie kału z tego, czego nie udało się strawić. Dzieli się na trzy części. Pierwsza to krótka kątnica z zastawką i wyrostkiem robaczkowym. Druga to długa okrężnica w czterech odcinkach: wstępującym, poprzecznym, zstępującym i esowatym. Trzecia to odbytnica, w której kał czeka na wydalenie. Dalej została już tylko krótka końcówka, kanał odbytu.',
  '342, 344, 349',
  'Nagle robi się szeroko i wysoko, sklepienie ginie w lekkiej mgle; w dole powolna, gęstniejąca treść z bąbelkami; na mapie przewodu zapala się łuk jelita grubego.',
  punkty=['kątnica z zastawką krętniczo-kątniczą i wyrostkiem', 'okrężnica: wstępująca, poprzeczna, zstępująca, esowata', 'odbytnica: magazyn kału'],
  polacz=['k-d-zastawka', 'k-d-sluzowka'])

J('k-d-sluzowka', 'katnica', 'sciana', 'ściana kątnicy, pierwsze płaskie miejsce', SL, 0.65,
  'Gładko: żadnych kosmków', 'tunica mucosa intestini crassi', 'Mucosa of large intestine',
  'Koniec lasu kosmków. Ściana jest równa i usiana dziurkami – to ujścia gruczołów jelitowych. Fałdy są tylko płytkie.',
  'Błona śluzowa jelita grubego nie tworzy kosmków. Większych fałdów też tu nie ma, z wyjątkiem odbytnicy, a te, które widać, są płytkie. Zamiast wypustek na powierzchni leżą gęsto rozmieszczone okrągłe otwory: to ujścia cewkowych gruczołów jelitowych, które schodzą w głąb ściany. Jak w całym przewodzie, na wierzchu jest nabłonek, tu jednowarstwowy walcowaty, pod nim blaszka właściwa, a najgłębiej blaszka mięśniowa błony śluzowej. Podbiegnij bliżej: każdy otwór to wejście do osobnej cewki.',
  '342, 344–345',
  'Równa, wilgotna posadzka z regularną siatką okrągłych ujść i tylko łagodnymi, płytkimi zmarszczkami; żadnych kosmków, wyraźny kontrast z jelitem cienkim.',
  polacz=['k-d-gruczoly', 'k-d-warstwy'])

J('k-d-wyrostek', 'wyrostek', 'wejscie', 'ujście wyrostka w kątnicy i jego ślepy korytarz', WY, 0.05,
  'Wyrostek: ślepa uliczka obrony', 'appendix vermiformis', 'Vermiform appendix',
  'Cienki, ślepy korytarz przy kątnicy. Wchłania niewiele, ale to ważny posterunek odporności, pełen tkanki limfatycznej.',
  'Wyrostek robaczkowy jest cienkim przedłużeniem kątnicy i kończy się ślepo. W porównaniu z resztą jelita grubego prawie nic nie wchłania. Jest za to ważnym składnikiem tkanki limfatycznej błon śluzowych (MALT), o której więcej mówi rozdział o układzie limfatycznym. Dlatego po wejściu do środka spodziewaj się w ścianie skupisk limfocytów i grudek chłonnych. Droga jest ślepa: żeby wrócić, trzeba iść z powrotem przez ujście do kątnicy. W tym miejscu maskotka maleje, więc wszystko dookoła wydaje się większe.',
  '343–344',
  'Ciasny, ślepy tunel (maskotka maleje); w ścianach gęsto duże grudki chłonne jak świecące pagórki, krótkie gruczoły; na końcu zamknięta ściana; powrót tym samym ujściem.',
  polacz=['k-d-wyrostek-rakowiak', 'k-d-malt', 'k-boch-d-wyrostek'])

J('k-d-wyrostek-rakowiak', 'wyrostek', 'komorka', 'komórki nabłonka w ścianie wyrostka', WY, 0.5,
  'Przypadek: rakowiak z wyrostka', 'tumor carcinoides', 'Carcinoid tumour',
  'Po usunięciu wyrostka u 52-latka wykryto rakowiaka. Wyrasta z komórek dokrewnych, a te wydzielają w inną stronę niż kubkowe.',
  'Przypadek z podręcznika: u 52-letniego mężczyzny po wycięciu wyrostka robaczkowego rozpoznano rakowiaka, nowotwór z komórek enteroendokrynowych. Czym te komórki różnią się od kubkowych, z którymi stoją w jednym nabłonku? Kierunkiem uwalniania wydzieliny. Komórka kubkowa wylewa śluz do światła jelita. Komórka dokrewna oddaje swoje substancje od strony podstawy, do tkanki i naczyń, skąd działają na inne komórki. Obie korzystają z egzocytozy, obie pochodzą od komórek macierzystych i obie żyją w jelicie cienkim i grubym. Różnica tkwi właśnie w kierunku.',
  '333, 349',
  'W nabłonku wyrostka obok kielicha komórki kubkowej mała komórka z ziarnami u podstawy: kubkowa tryska śluzem w górę, dokrewna iskrami w dół, ku naczyniom.',
  klin='Rakowiak to nowotwór z komórek enteroendokrynowych, na przykład komórek EC wydzielających serotoninę.')

# ====================== okrężnica ======================
J('k-d-haustry', 'okreznica', 'sciana', 'okrężnica wstępująca, rząd komór', WS, 0.15,
  'Kubełki okrężnicy', 'haustra coli', 'Haustra of colon',
  'Ściana wydyma się w rząd worków jak wiaderka. To wypuklenia okrężnicy, po łacinie haustra – od słowa „kubełek”.',
  'Ściana okrężnicy układa się w szereg workowatych uwypukleń, jedno za drugim. Nazywają się wypukleniami okrężnicy, po łacinie haustra coli, a haustrum to kubełek. Kształtują je podłużne taśmy mięśniowe, o których przeczytasz za chwilę. Od środka, tak jak teraz, okrężnica to ciąg przestronnych nisz rozdzielonych przewężeniami, więc droga raz się rozszerza, raz zwęża. Po drodze czekają też dwa duże zakręty: prawe zgięcie, z którego okrężnica wstępująca przechodzi w poprzeczną, i lewe, za którym zaczyna się odcinek zstępujący.',
  '342–344',
  'Rząd głębokich, zaokrąglonych komór po obu stronach, między nimi progi do przeskoczenia; komory powoli się kurczą i nadymają, przesuwając grudki; można wskoczyć do komory i rozejrzeć się.',
  polacz=['k-d-tasmy', 'k-boch-d-wstepujaca'])

J('k-d-tasmy', 'okreznica', 'warstwa', 'błona mięśniowa okrężnicy, trzy taśmy', WS, 0.4,
  'Trzy taśmy mięśni', 'taeniae coli', 'Taeniae coli',
  'Trzy grube pasy biegną wzdłuż ściany. To taśmy okrężnicy: cała podłużna warstwa mięśni zebrana w trzy sznury.',
  'Błona mięśniowa okrężnicy, jak w jelicie cienkim, ma warstwę okrężną i podłużną, ale ta zewnętrzna wygląda inaczej. Nie otacza jelita równomiernie dookoła: jej włókna skupiają się w trzy osobne, równo rozmieszczone pasma, czyli taśmy okrężnicy. To one kształtują wypuklenia, a ich skurcze tworzą falę perystaltyczną, która przesuwa kał do odbytnicy. Wewnętrzna warstwa okrężna pozostaje typowa i ciągła. Gdy ktoś zapyta, w której warstwie ściany szukać taśm, odpowiedź brzmi: w błonie mięśniowej.',
  '343–345, 349',
  'Trzy podłużne wały pod śluzówką, równo co 120 stopni, jak trzy grzbiety; co kilka sekund przechodzi przez nie skurcz i jeden napina się, niosąc grudki i maskotkę naprzód – falę można złapać.',
  punkty=['trzy pasma, równo rozmieszczone', 'należą do błony mięśniowej', 'fala perystaltyczna przesuwa kał do odbytnicy'],
  polacz=['k-d-haustry', 'k-d-uchylki'])

J('k-d-warstwy', 'okreznica', 'warstwa', 'wejście w głąb ściany okrężnicy', WS, 0.65,
  'Cztery warstwy, jedna inna', 'tunicae coli', 'Layers of colonic wall',
  'Śluzówka z gruczołami, unaczyniona podśluzowa, mięśnie z trzema taśmami i surowicza. Przecisnąłbyś się przez wszystkie po kolei.',
  'Ściana jelita grubego ma cztery typowe warstwy. Od światła: błona śluzowa z nabłonkiem jednowarstwowym walcowatym, gruczołami, blaszką właściwą z grudkami chłonnymi i cienką blaszką mięśniową. Potem błona podśluzowa, dobrze unaczyniona, w której biegną tętniczki, żyły i nerwy. Dalej błona mięśniowa: od wewnątrz ciągła warstwa okrężna, na zewnątrz podłużna zebrana w trzy taśmy. Na samym końcu błona surowicza. Na przekroju poprzecznym przez okrężnicę widać taśmy przecięte w poprzek, a większość gruczołów też w poprzek, choć niektóre wzdłuż. Sprawdź kolejność sam, warstwa po warstwie.',
  '345–346',
  'Zamknięty tunel w głąb ściany: najpierw sito gruczołów w różowej blaszce właściwej, potem jasna podśluzowa z czerwonymi tętniczkami, niebieskimi żyłami i żółtymi nitkami nerwów, dalej obręcze mięśni okrężnych i grube taśmy wzdłuż, na końcu cienka, lśniąca surowicza.',
  polacz=['k-d-surowicza', 'k-d-malt'])

J('k-d-gruczoly', 'okreznica', 'wejscie', 'ujście jednego z gruczołów w okrężnicy poprzecznej', PO, 0.2,
  'Wejście do gruczołu jelitowego', 'glandulae intestinales', 'Intestinal glands (crypts)',
  'Wpadasz w prostą cewkę sięgającą aż do blaszki mięśniowej. Ściany tworzą komórki kubkowe, wchłaniające i pojedyncze dokrewne.',
  'Błona śluzowa jelita grubego jest gęsto wypełniona milionami krótkich, prostych gruczołów cewkowych. Każdy to jedna warstwa walcowatych komórek ułożonych dookoła wąskiego światła i otoczonych blaszką właściwą pełną wolnych limfocytów. Cewki schodzą aż do blaszki mięśniowej błony śluzowej. W ich ścianie i na powierzchni jelita stoją głównie dwa rodzaje komórek: kubkowe, które robią śluz, i walcowate, wchłaniające wodę. Czasem trafi się komórka enteroendokrynowa. Na preparacie te cewki widać jako okrągłe przekroje, a część przecięta jest wzdłuż.',
  '342, 345–346, 349',
  'Wąska, prosta studnia: ściany z wysokich komórek, na przemian jasne „kielichy” kubkowe i smuklejsze wchłaniające, rzadko drobna komórka z ziarnami u podstawy; na dole widać cienki pas mięśniowy, koniec cewki.',
  polacz=['k-d-kolonocyt', 'k-d-kubkowe', 'k-d-macierzyste'])

J('k-d-kolonocyt', 'okreznica', 'komorka', 'komórki wchłaniające w ścianie gruczołu', PO, 0.3,
  'Kolonocyt: łowca wody', 'colonocytus', 'Colonocyte',
  'Walcowata komórka z krótkimi mikrokosmkami. Pompuje sód na boki, a woda idzie za nim sama – dlatego treść gęstnieje.',
  'Kolonocyty to walcowate komórki wchłaniające. Na szczytach mają krótkie, nieregularne mikrokosmki. Między sobą zostawiają za to szerokie szczeliny, w których splatają się palczaste wypustki błon. To ślad intensywnej pracy z płynami. Komórka aktywnie wypompowuje sód przez boczną i podstawną część błony, a woda podąża za nim biernie. Podpis preparatu elektronowego nazywa te szczeliny oznaką aktywnego transportu wody, ale sam mechanizm jest taki: najpierw sód, potem woda. Zajrzyj w szczelinę i zobacz, jak płyn spływa w dół.',
  '342, 346',
  'Z bliska komórka jak wieżyczka z krótką szczoteczką na szczycie; w szczelinach obok iskierki sodu wyskakują przez boczne błony, a za nimi płynie strumyk wody w dół.',
  punkty=['krótkie, nieregularne mikrokosmki', 'poszerzone przestrzenie międzykomórkowe', 'sód aktywnie, woda biernie za nim'],
  polacz=['k-d-woda'])

J('k-d-kubkowe', 'okreznica', 'komorka', 'komórki kubkowe w ścianie gruczołu', PO, 0.4,
  'Śluz na ślizgawkę', 'exocrinocyti caliciformes', 'Goblet cells',
  'Komórki kubkowe tryskają śluzem. Im bliżej odbytnicy, tym ich więcej – powierzchnia robi się coraz śliższa.',
  'Komórki kubkowe w jelicie grubym wytwarzają śluz, który zwilża powierzchnię nabłonka. Jest ich coraz więcej w miarę posuwania się wzdłuż okrężnicy, a w samej odbytnicy szczególnie dużo. Barwienie PAS, które wykrywa glikoproteiny, ładnie to pokazuje: śluz zabarwia się i w komórkach, i w świetle gruczołu. Między kielichami stoją wąskie komórki wchłaniające wodę, więc dwa zadania są tu przemieszane: oddawanie śluzu i odbieranie wody. Popatrz, jak ziarnistości w komórce pękają i śluz wylewa się do światła.',
  '342, 346',
  'Kielichy pękają co chwilę, wyrzucając kłęby śluzu; ściana pokryta lśniącą warstwą, po której maskotka się ślizga; w dalszych odcinkach kielichów coraz więcej.')

J('k-d-macierzyste', 'okreznica', 'gruczol', 'dolna część gruczołu jelitowego', PO, 0.45,
  'Źródło nowej wyściółki', 'cellulae praecursoriae', 'Epithelial stem cells',
  'W dolnej jednej trzeciej każdej cewki siedzą komórki macierzyste nabłonka. To stamtąd odnawia się wyściółka jelita grubego.',
  'W każdym gruczole jelitowym jelita grubego komórki macierzyste nabłonka leżą w dolnej jednej trzeciej jego długości. To one są źródłem nowych komórek, które zastępują starsze. Porównaj to z jelitem cienkim. Tam komórki macierzyste siedzą w dolnej części krypty, nad którą wyrastają kosmki. Tutaj kosmków nie ma, więc gruczoł otwiera się od razu na płaskiej powierzchni. Zajrzyj nisko w cewkę: właśnie tam, a nie przy ujściu, rodzą się nowe komórki nabłonka.',
  '342–343',
  'W dolnej jednej trzeciej cewki kilka komórek z jaśniejącą obwódką co jakiś czas dzieli się na dwie.',
  polacz=['k-jc-macierzyste'])

J('k-d-malt', 'okreznica', 'warstwa', 'blaszka właściwa między gruczołami', PO, 0.6,
  'Garnizon pod śluzówką', 'lamina propria mucosae', 'Lamina propria',
  'Blaszka właściwa kipi od limfocytów i grudek chłonnych. Powód? W świetle jelita grubego żyje ogromnie dużo bakterii.',
  'Blaszka właściwa jelita grubego jest bogata w komórki limfatyczne i grudki chłonne. Grudki bywają tak duże, że sięgają aż do błony podśluzowej. Ta silna obsada, czyli elementy tkanki limfatycznej błon śluzowych (MALT), wiąże się z wielką liczbą bakterii w świetle jelita. Wolne limfocyty widać nie tylko między gruczołami, ale też wciśnięte między komórki samego nabłonka. Jeśli w ścianie cewki zobaczysz małe, ciemne, okrągłe jądro między wysokimi komórkami, to właśnie strażnik na posterunku.',
  '343, 345–346',
  'Za ścianą gruczołów kłębią się małe, okrągłe limfocyty; wielkie kuliste grudki wystają aż w podśluzową i miękko świecą; przez nabłonek przeciskają się pojedyncze limfocyty; po drugiej stronie, w treści, chmary drobnych bakterii.',
  polacz=['k-d-wyrostek', 'k-ogol-malt'])

J('k-d-surowicza', 'okreznica', 'warstwa', 'pod błoną surowiczą, na zewnątrz ściany', PO, 0.8,
  'Surowicza i tłuszczowe breloki', 'tunica serosa, appendices epiploicae', 'Serosa and omental appendices',
  'Pod surowiczą dyndają małe tłuszczowe woreczki na szypułkach – przyczepki sieciowe. Surowicza przechodzi tu w krezkę.',
  'Część jelita grubego leżąca w jamie otrzewnej jest okryta błoną surowiczą, która przechodzi w sposób ciągły z krezki, czyli fałdu podtrzymującego jelito. Na surowiczej wiszą liczne, małe, uszypułowane grudki tkanki tłuszczowej: przyczepki sieciowe, charakterystyczny szczegół jelita grubego. Na rycinie widać też krezkę okrężnicy poprzecznej i okrężnicy esowatej oraz tętnice krezkowe, górną i dolną, odchodzące od aorty brzusznej. To właśnie przez krezki do jelita docierają naczynia i nerwy, więc stojąc tutaj, widzisz bramę wejściową dla krwi.',
  '343–344',
  'Zamknięta przestrzeń pod lśniącą surowiczą; przez nią prześwitują żółte, dyndające na szypułkach grona tłuszczu i gałązki tętnic biegnące w krezce; wszystko dookoła zamknięte.')

J('k-d-woda', 'okreznica', 'sciana', 'okrężnica zstępująca, gdzie treść twardnieje', ZS, 0.3,
  'Treść gęstnieje w kał', 'faeces', 'Formation of faeces',
  'Wchłanianie wody zamienia płynne resztki w kał. Gdy okrężnica przestaje ją odbierać, pojawia się biegunka.',
  'Resztki pokarmu wpływają z jelita cienkiego jeszcze płynne. W jelicie grubym woda i elektrolity wracają przez ścianę do organizmu, a to, co zostaje, gęstnieje i przybiera kształt kału. Robią to walcowate komórki wchłaniające, stojące obok komórek kubkowych, które dokładają śluzu. Jeśli w okrężnicy coś zaburzy wchłanianie wody z kału, płyn zostaje w świetle i pojawia się biegunka. To właśnie jedno z pytań, którymi kończy się rozdział podręcznika: dla zaburzenia wody w kale odpowiedzią jest okrężnica. Poczuj, jak pod łapkami treść robi się coraz twardsza.',
  '342, 349',
  'Płynna treść na początku odcinka gęstnieje w gładkie, ciepłobrązowe grudki; kropelki wody unoszą się z niej ku ścianie i znikają w komórkach; im dalej, tym płyciej i twardziej, da się skakać z grudki na grudkę.',
  polacz=['k-d-kolonocyt'])

J('k-d-rak', 'okreznica', 'sciana', 'dolna część okrężnicy zstępującej', ZS, 0.8,
  'Polipy: pierwsza zapowiedź', 'adenocarcinoma coli', 'Colorectal cancer',
  'Z łagodnych polipów śluzówki może wyrosnąć rak jelita grubego. Dlatego prowadzi się badania przesiewowe.',
  'Rak jelita grubego to gruczolakorak. Zaczyna się zwykle od łagodnego polipa gruczolakowatego w nabłonku błony śluzowej. Polipy najczęściej wyrastają w odbytnicy, okrężnicy esowatej i dalszej części zstępującej, a więc właśnie w tej okolicy. Częściej pojawiają się u osób, które jedzą mało błonnika: mas kałowych jest wtedy mniej i dłużej stykają się ze ścianą, więc toksyny działają na nią dłużej. W profilaktyce stosuje się sigmoidoskopię lub kolonoskopię, by potwierdzić polipy, oraz test na krew utajoną w kale, bo naciekający w głąb gruczolakorak może krwawić.',
  '343',
  'Na gładkiej ścianie pojedynczy mały, różowy polip na szypułce lekko się kołysze; nic krwawego ani strasznego, tylko wyraźnie inny kształt; obok świeci znak karty.',
  klin='Rak jelita grubego rozwija się z polipów gruczolakowatych; polipy potwierdza sigmoidoskopia lub kolonoskopia, a krwawienie – test na krew utajoną w kale.')

J('k-d-uchylki', 'okreznica', 'zachylek', 'kieszeń w ścianie esicy między taśmami', ES, 0.35,
  'Uchyłek: kieszeń między taśmami', 'diverticulum coli', 'Colonic diverticulum',
  'Widzisz boczną kieszeń? To uchyłek: błona jelita wypchnięta na zewnątrz między taśmami. Możesz do niego wskoczyć.',
  'Czasem błona jelita grubego wypukla się na zewnątrz w miejscu między taśmami i powstają uchyłki. Ten stan nazywa się uchyłkowatością. Mogą go spowodować wady budowy ściany, wysokie ciśnienie wewnątrz jelita albo przewlekłe zaparcia. Jeśli w uchyłku utknie kał i zostanie w nim unieruchomiony, może tam powstać miejscowy odczyn zapalny, czyli zapalenie uchyłków. Kieszeń jest ślepa, więc po wskoczeniu trzeba wyskoczyć tym samym otworem. Rozejrzyj się w środku, a po wyjściu porównaj tę kieszeń z grubą taśmą tuż obok.',
  '345',
  'Między dwiema taśmami okrągły otwór do małej, zamkniętej komory o cienkich ścianach, w środku zatrzymana grudka, lekko zaróżowiony brzeg (bez krwi); można wskoczyć i wyskoczyć.',
  klin='Uchyłkowatość: uwypuklenia błony między taśmami okrężnicy; kał uwięziony w uchyłku może wywołać zapalenie uchyłków.')

J('k-d-tab-grube', 'okreznica', 'sciana', 'koniec okrężnicy, przed odbytnicą', ES, 0.7,
  'Jak poznać jelito grube', 'intestinum crassum', 'Identifying the large intestine',
  'Gruczoły z komórkami kubkowymi i wchłaniającymi, żadnych kosmków i trzy taśmy mięśni – to jelito grube.',
  'Tabela zbierająca cały rozdział pozwala rozpoznać odcinek po czterech warstwach. W jelicie grubym, czyli w kątnicy, okrężnicy i odbytnicy, błona śluzowa to gruczoły jelitowe z komórkami kubkowymi i wchłaniającymi, bez kosmków. W błonie podśluzowej nie ma nic, co by je odróżniało. Za to w błonie mięśniowej warstwa zewnętrzna tworzy trzy taśmy okrężnicy. Z zewnątrz leży głównie błona surowicza, a na wysokości odbytnicy przydanka. Ten ostatni szczegół łatwo przeoczyć: odbytnica ma inną okładzinę niż reszta.',
  '347',
  'Przy ścianie „stacja rozpoznawcza”: cztery pierścienie w czterech kolorach warstw z krótkimi podpisami, widoczne z daleka.',
  tab=[['Warstwa', 'Jelito grube'], ['Błona śluzowa', 'gruczoły jelitowe z komórkami kubkowymi i wchłaniającymi; bez kosmków'], ['Podśluzowa', 'bez cech różnicujących'],
       ['Mięśniowa', 'warstwa zewnętrzna w trzech taśmach okrężnicy'], ['Zewnętrzna', 'głównie surowicza; przy odbytnicy przydanka']])

# ====================== odbytnica i kanał ======================
J('k-d-odbytnica', 'odbytnica', 'sciana', 'poprzeczne fałdy w odbytnicy', OD, 0.45,
  'Odbytnica: poczekalnia', 'rectum', 'Rectum',
  'Tu kał czeka na wydalenie. Ściana ma większe fałdy niż okrężnica i bardzo dużo komórek kubkowych.',
  'Odbytnica to ostatni odcinek jelita grubego przed kanałem odbytu. Gromadzi się w niej kał aż do wypróżnienia. W odróżnieniu od okrężnicy ma większe fałdy; na rycinie podręcznika jeden z nich podpisano jako „zastawkę odbytu”. Komórek kubkowych jest tu szczególnie dużo, więc powierzchnia jest śliska od śluzu. Od zewnątrz otacza ją przydanka, a nie błona surowicza. Skacz po fałdach jak po półkach i idź w dół: dalej czeka próg, na którym nabłonek zmieni się całkowicie.',
  '342, 344, 347',
  'Szeroka komora z półksiężycowatymi fałdami jak półki, po których się skacze; powoli napełnia się gładkimi grudkami; błyszcząca od śluzu ściana; niżej jaśniejszy lejek kanału.',
  polacz=['k-d-kanal', 'k-boch-d-odbytnica'])

J('k-d-kanal', 'kanal', 'sciana', 'połączenie odbytniczo-odbytowe', OD, 0.85,
  'Próg: nabłonek znów się zmienia', 'canalis analis', 'Anal canal',
  'Jedna warstwa walcowatych komórek nagle ustępuje wielu płaskim piętrom. To początek kanału odbytu, długiego na 3–4 cm.',
  'Kanał odbytu to ostatnie 3–4 cm przewodu pokarmowego. Na jego początku, w połączeniu odbytniczo-odbytowym, nabłonek jednowarstwowy walcowaty z gruczołami zmienia się nagle w nabłonek wielowarstwowy płaski, jaki ma skóra przy odbycie. Na preparacie ciętym wzdłuż widać to jak odcięte nożem: po jednej stronie cewki gruczołów, po drugiej grube piętra komórek. Blaszka właściwa jest tu pełna wolnych limfocytów. Przypomnij sobie wpust na początku żołądka: tam było przejście odwrotne, z wielowarstwowego na walcowaty.',
  '344–346, 349',
  'Posadzka z okrągłymi ujściami kończy się ostrą linią; dalej matowa, gruba, łuskowata wyściółka wielowarstwowa; pod spodem prześwitują drobne limfocyty; kanał zwęża się w dół.',
  polacz=['k-d-slupy', 'k-wpust-granica'])

J('k-d-slupy', 'kanal', 'zachylek', 'zagłębienia między słupami odbytu', OD, 0.89,
  'Słupy i zatoki odbytu', 'columnae anales, sinus anales', 'Anal columns and sinuses',
  'Śluzówka układa się w podłużne słupy Morgagniego, a między nimi są zatoki. Pod spodem bogaty splot żylny.',
  'Błona śluzowa i podśluzowa kanału odbytu układają się w kilka podłużnych fałdów. To słupy odbytu, zwane też słupami Morgagniego. Między nimi leżą zagłębienia, zatoki odbytu. Obie warstwy są bardzo mocno unaczynione: w blaszce właściwej i w błonie podśluzowej słupów siedzą zatoki splotu żylnego odbytu, czyli poszerzone żyły. Nie myl tych dwóch rzeczy: jedne zatoki to kieszonki między słupami, drugie to naczynia ukryte w środku. Wskocz w kieszonkę, a potem zajrzyj za cienką ściankę słupa.',
  '344–345',
  'Pionowe wałki śluzówki i głębokie kieszonki między nimi, w które można wskoczyć; pod cienką śluzówką prześwitują sinoniebieskie kłęby żył, lekko pulsujące.',
  polacz=['k-d-zylaki', 'k-boch-d-slupy'])

J('k-d-zylaki', 'kanal', 'sciana', 'splot żylny pod śluzówką kanału', OD, 0.92,
  'Żylaki odbytu', 'haemorrhoides', 'Haemorrhoids',
  'Rozdęte naczynia w śluzówce lub podśluzowej kanału bolą – to żylaki odbytu. Sprzyja im mało błonnika i długie siedzenie.',
  'Gdy naczynia krwionośne błony śluzowej lub podśluzowej kanału odbytu przepełniają się krwią, powstają żylaki odbytu, dolegliwość bolesna. Zwykle stoi za nimi dieta uboga w błonnik, zaparcia, długie siedzenie albo mocne parcie przy wypróżnianiu. Wszystkie te rzeczy podnoszą ciśnienie w tych naczyniach. Tłumacz podręcznika dodaje, że poszerzone naczynia bywają też przyczyną miejscowego krwawienia. Popatrz na splot pod śluzówką: właśnie tu to się dzieje.',
  '345',
  'Jedno wybrzuszenie żylne pod śluzówką łagodnie rośnie przy „parciu” fali i opada, bez krwi.',
  klin='Żylaki odbytu: przepełnione naczynia śluzówki lub podśluzowej kanału; sprzyjają im zaparcia, mało błonnika, długie siedzenie i parcie.')

J('k-d-zwieracz-wew', 'kanal', 'zwieracz', 'pierwszy pierścień mięśniowy przy odbycie', OD, 0.95,
  'Pierwsza brama: zwieracz wewnętrzny', 'musculus sphincter ani internus', 'Internal anal sphincter',
  'Pogrubiona okrężna warstwa mięśni zaciska wyjście. To zwieracz wewnętrzny z mięśni gładkich, który nie słucha twoich poleceń.',
  'Blisko odbytu okrężna warstwa błony mięśniowej odbytnicy grubieje i tworzy zwieracz wewnętrzny odbytu. To mięsień gładki, przedłużenie mięśniówki jelita, więc nie steruje się nim świadomie. Stoi wokół kanału jak ciasny pierścień. Do wydalenia kału potrzebne są skurcze mięśni i współpraca obu zwieraczy. Po bokach kanału na rycinie widać jeszcze mięsień dźwigacz odbytu. Dalej, bliżej wyjścia, czeka druga brama, zbudowana z zupełnie innych włókien, i to ona należy do ciebie.',
  '344–345, 349',
  'Gruby, różowy pierścień dookoła, który powoli rozluźnia się i zaciska we własnym rytmie; przejść można w chwili otwarcia; wyżej, za ścianą, ciemniejsze pasmo dźwigacza odbytu.',
  polacz=['k-d-zwieracz-zew'])

J('k-d-zwieracz-zew', 'kanal', 'zwieracz', 'drugi pierścień tuż przed odbytem', OD, 0.98,
  'Druga brama: zwieracz zewnętrzny', 'musculus sphincter ani externus', 'External anal sphincter',
  'Mięśnie poprzecznie prążkowane, posłuszne woli. Ta brama czeka na twoje „teraz” – od niej zależy wypróżnienie.',
  'Ostatni zwieracz zbudowany jest z mięśni poprzecznie prążkowanych, czyli szkieletowych, które zależą od woli. Dzięki nim można poczekać na właściwą chwilę. Wypróżnienie, czyli defekacja, to skutek działania tych mięśni: kał zgromadzony w odbytnicy zostaje wydalony przez skurcze. Kontrolę nad tym etapem przejmują one w dalszej części kanału. Porównaj to z wejściem do przełyku, gdzie górna część ściany też ma mięśnie szkieletowe i daje się uruchomić świadomie. Przewód pokarmowy zaczyna się i kończy pod twoim poleceniem, a środek pracuje sam.',
  '344–345, 349',
  'Drugi, szerszy pierścień o prążkowanej fakturze; sam się nie otwiera – maskotka staje przed nim i „prosi” przyciskiem, po krótkiej pauzie się rozchyla; za nim miękkie światło wyjścia.',
  polacz=['k-d-zwieracz-wew', 'k-d-tab-caly'])

J('k-d-tab-caly', 'kanal', 'sciana', 'wyjście z przewodu, koniec spaceru', OD, 1.0,
  'Cała droga w jednej tabeli', 'canalis alimentarius', 'The tract at a glance',
  'Koniec drogi. Jedna tabela pozwala rozpoznać każdy odcinek przewodu po ścianie – znajdziesz ją także w dzienniku.',
  'Od przełyku do odbytu przewód pokarmowy zmienia się piętro po piętrze, ale plan ściany pozostaje ten sam: błona śluzowa, błona podśluzowa, błona mięśniowa i zewnętrzna osłona. Żeby rozpoznać odcinek na preparacie, patrz najpierw na nabłonek i gruczoły, potem na błonę podśluzową, na układ mięśni i na to, czy z zewnątrz leży błona surowicza, czy przydanka. W kanale odbytu nabłonek jest wielowarstwowy płaski i układa się w podłużne słupy, w podśluzowej leżą zatoki żylne, pogrubiała warstwa okrężna tworzy zwieracz wewnętrzny, a z zewnątrz jest przydanka. Możesz teraz wrócić do dowolnego miejsca i sprawdzić to na własne oczy.',
  '345, 347',
  'Na progu odbytu spokojne miejsce widokowe z miękkim światłem; mapa przewodu w całości rozświetlona; można z niej przeskoczyć do dowolnego odcinka.',
  tab=[['Odcinek', 'Śluzówka', 'Głębiej', 'Z zewnątrz'],
       ['Przełyk', 'wielowarstwowy płaski', 'gruczoły w podśluzowej; mięśnie od prążkowanych do gładkich', 'przydanka (dół: surowicza)'],
       ['Żołądek', 'dołki i gruczoły', 'trzy warstwy mięśni', 'surowicza'],
       ['Jelito cienkie', 'fałdy, kosmki, krypty', 'Brunner (dwunastnica), Peyer (kręte)', 'głównie surowicza'],
       ['Jelito grube', 'gruczoły, bez kosmków', 'trzy taśmy', 'surowicza, przy odbytnicy przydanka'],
       ['Kanał odbytu', 'wielowarstwowy płaski, słupy', 'zatoki żylne, zwieracz wewnętrzny', 'przydanka']])

# ====================== stacje „jak poznać” w wyższych odcinkach ======================
J('k-d-tab-przelyk', 'przelyk', 'sciana', 'koniec przełyku, przed wpustem', 'p-przelyk', 0.93,
  'Jak poznać przełyk', 'oesophagus', 'Identifying the oesophagus',
  'Płaski nabłonek w wielu piętrach, śluzowe gruczoły w podśluzowej i mięśnie przechodzące od prążkowanych do gładkich.',
  'Tabela z końca rozdziału podaje cechy przełyku. Śluzówka ma nabłonek wielowarstwowy płaski nierogowaciejący, a na dolnym końcu gruczoły wpustowe. W błonie podśluzowej leżą małe gruczoły przełykowe, głównie śluzowe. Błona mięśniowa ma dwie warstwy: u góry prążkowane, na dole gładkie, pośrodku przemieszane. Z zewnątrz jest przydanka łącząca przełyk z innymi strukturami śródpiersia, a tylko dolny koniec ma błonę surowiczą. W jednym z pytań podręcznika student rozpoznaje przełyk po samych włóknach prążkowanych, bo reszta preparatu się nie zachowała.',
  '347–349',
  'Przy ścianie „stacja rozpoznawcza” z czterema kolorowymi pierścieniami warstw i podpisami.',
  tab=[['Warstwa', 'Przełyk'], ['Błona śluzowa', 'nabłonek wielowarstwowy płaski nierogowaciejący; gruczoły wpustowe na dolnym końcu'],
       ['Podśluzowa', 'małe gruczoły przełykowe, głównie śluzowe'], ['Mięśniowa', 'góra: prążkowane, dół: gładkie, środek: mieszane (po dwie warstwy)'],
       ['Zewnętrzna', 'przydanka; dolny koniec – błona surowicza']])

J('k-d-tab-zoladek', 'dno-trzon', 'sciana', 'ściana trzonu żołądka', 'p-zoladek', 0.55,
  'Jak poznać żołądek', 'gaster', 'Identifying the stomach',
  'Dołki ze śluzowym nabłonkiem, gruczoły z komórkami okładzinowymi i trzy warstwy mięśni – to żołądek.',
  'W tabeli rozdziału żołądek rozpoznaje się po błonie śluzowej: powierzchniowe komórki śluzowe i dołki prowadzące do gruczołów. W dnie i trzonie są w nich komórki okładzinowe i główne, a we wpuście i odźwierniku to gruczoły głównie śluzowe. W błonie podśluzowej nie ma nic, co by żołądek odróżniało. Błona mięśniowa ma aż trzy warstwy mięśni gładkich, choć nie rozgraniczone zbyt wyraźnie: wewnętrzną skośną, środkową okrężną i zewnętrzną podłużną. Z zewnątrz leży błona surowicza. Warto mieć to w pamięci, idąc dalej do dwunastnicy.',
  '347',
  'Przy ścianie „stacja rozpoznawcza” z czterema kolorowymi pierścieniami warstw i podpisami.',
  tab=[['Warstwa', 'Żołądek'], ['Błona śluzowa', 'komórki śluzowe, dołki i gruczoły: okładzinowe i główne (dno, trzon) albo śluzowe wpustowe i odźwiernikowe'],
       ['Podśluzowa', 'bez cech różnicujących'], ['Mięśniowa', 'trzy niezbyt wyraźne: skośna, okrężna, podłużna'], ['Zewnętrzna', 'błona surowicza']])

J('k-d-tab-cienkie', 'krete', 'sciana', 'koniec jelita krętego, przed zastawką', 'p-jelito-krete', 0.92,
  'Jak poznać jelito cienkie', 'intestinum tenue', 'Identifying the small intestine',
  'Fałdy okrężne, kosmki i krypty to jelito cienkie. Brunner zdradza dwunastnicę, a kępki Peyera – jelito kręte.',
  'Zanim przejdziesz do jelita grubego, zapamiętaj, po czym rozpoznać cienkie. W śluzówce są fałdy okrężne i kosmki z enterocytami i komórkami kubkowymi, a między nimi krypty z komórkami Panetha i komórkami macierzystymi; w jelicie krętym także kępki Peyera. W błonie podśluzowej dwunastnicy siedzą śluzowe gruczoły Brunnera, a w krętym mogą tam sięgać kępki Peyera. Błona mięśniowa nie ma cech różnicujących, a z zewnątrz jest głównie błona surowicza. Dalej, za zastawką, kosmki znikną na dobre.',
  '347',
  'Przy ścianie ostatnia „stacja rozpoznawcza” jelita cienkiego, tuż przed bramą zastawki.',
  tab=[['Warstwa', 'Jelito cienkie'], ['Błona śluzowa', 'fałdy okrężne, kosmki (enterocyty, kubkowe), krypty (Panetha, macierzyste); kępki Peyera w krętym'],
       ['Podśluzowa', 'gruczoły Brunnera w dwunastnicy; w krętym możliwe kępki Peyera'], ['Mięśniowa', 'bez cech różnicujących'], ['Zewnętrzna', 'głównie surowicza']])

J('k-d-sploty', 'czcze', 'warstwa', 'dwie głębokości ściany jelita czczego', 'p-jelito-czcze', 0.81,
  'Dwa sploty, dwa ruchy', 'plexus submucosus et myentericus', 'Submucosal and myenteric plexuses',
  'Meissner porusza kosmkami, Auerbach pcha całe jelito. Dwa sploty, dwa mięśnie, dwie różne roboty.',
  'Podsumowanie rozdziału układa to w parę. Pierwsza drużyna to mięśnie gładkie blaszki właściwej i blaszki mięśniowej błony śluzowej. Sterują nimi autonomiczne sploty błony podśluzowej, czyli splot Meissnera. Te mięśnie ruszają kosmkami i pomagają chłonce płynąć włosowatymi naczyniami limfatycznymi. Druga drużyna to gruba błona mięśniowa: warstwa okrężna i podłużna. Tu rozkazy wydaje splot błony mięśniowej, czyli splot Auerbacha, a efektem są silne ruchy perystaltyczne. Jeden splot dba więc o drobny ruch śluzówki, drugi o przesuwanie treści.',
  '348',
  'Dwie siatki świecących węzłów w dwóch kolorach na różnych głębokościach: impulsy z płytszej kołyszą kosmkami, z głębszej puszczają dużą falę zaciskającą całą rurę.',
  punkty=['splot Meissnera: kosmki i przepływ chłonki', 'splot Auerbacha: perystaltyka'],
  polacz=['k-jc-kosmek-miesnie', 'k-jc-auerbach'])

J('k-d-jezyk-rogi', 'usta', 'sciana', 'grzbiet języka wśród brodawek', 'p-jama-ustna', 0.54,
  'Które brodawki rogowacieją', 'papillae linguales', 'Keratinisation of lingual papillae',
  'Białe nitki to rogowaciejący nabłonek. Liściaste, grzybowate i okolone okrywa nabłonek nierogowaciejący, choć na grzybowatych bywa lekko zrogowaciały.',
  'Wszystkie brodawki języka to uniesienia tkanki łącznej okryte nabłonkiem wielowarstwowym płaskim, ale różnią się twardością tej okrywy. Nitkowate są mocno zrogowaciałe i nadają językowi szorstkość i szarobiałą barwę. Liściaste, grzybowate i okolone podsumowanie rozdziału nazywa nierogowaciejącymi. W opisie szczegółowym grzybowate mają jednak lekko zrogowaciały wierzch, więc warto to pamiętać, gdy spotkasz je na preparacie. Kubków smakowych szukaj na tych pozostałych, bo na nitkowatych ich nie ma.',
  '319, 348',
  'Na grzbiecie języka twarde, białawe stożki obok miękkich, różowych kopułek i wałów; maskotka czuje różnicę, skacząc po nich (twarde dźwięczą, miękkie uginają się).',
  polacz=['k-jezyk-nitkowate', 'k-jezyk-grzybowate'])

# ====================== przypadki z końca rozdziału ======================
J('k-d-antybiotyk', 'czcze', 'komorka', 'szczyt kosmka, obok karty o odnowie', 'p-jelito-czcze', 0.62,
  'Przypadek: gdy odnowa zwalnia', 'renovatio epithelii', 'Slowed epithelial renewal',
  'Niektóre antybiotyki spowalniają wymianę komórek w jelicie cienkim. Wtedy zaczyna brakować nabłonka jednowarstwowego walcowatego.',
  'Nabłonek jelita cienkiego odnawia się bez przerwy: nowe komórki rodzą się w kryptach, wędrują na kosmki i odpadają ze szczytów. Jeśli jakiś lek, na przykład niektóre antybiotyki, tę wymianę spowolni, dostawy przestają nadążać za stratami. Ubytek dotyczy wtedy właśnie tego, co się tak szybko odnawia, czyli nabłonka jednowarstwowego walcowatego. Stojąc na szczycie kosmka, łatwo to sobie wyobrazić: gdyby od dołu przestały przychodzić nowe komórki, wyściółka zaczęłaby się przerzedzać. To jedno z pytań, którymi kończy się rozdział podręcznika.',
  '349',
  'Na szczycie kosmka komórki odklejają się, a od dołu długo nikt nie nadchodzi; pojawia się prześwit, po chwili z krypty znów płyną nowe.',
  klin='Przypadek: spowolnienie wymiany komórek (np. przez niektóre antybiotyki) prowadzi do ubytku nabłonka jednowarstwowego walcowatego.')

J('k-d-panetha', 'czcze', 'gruczol', 'dno krypty jelitowej', 'p-jelito-czcze', 0.54,
  'Przypadek: mniej komórek Panetha', 'cellulae Paneth', 'Paneth cell deficiency',
  'Gdyby na dnie krypty zabrakło komórek Panetha, w jelicie najpewniej przybyłoby bakterii.',
  'Komórki Panetha to strażnicy dna krypty: wydzielają lizozym, fosfolipazę A2 i defensyny, które niszczą bakterie. Co się stanie, gdy będzie ich za mało? Według pytania z podręcznika najbardziej prawdopodobny skutek to większa liczba bakterii jelitowych. Nie chodzi o cieńszy glikokaliks, gorsze trawienie tłuszczów czy białek ani mniejszą ilość śluzu. Śluz robią komórki kubkowe, a tu brakuje właśnie obrony przeciw drobnoustrojom. Popatrz w dół krypty i pomyśl, co by tu pływało bez tych strażników.',
  '338, 349',
  'Na dnie krypty komórki Panetha wyrzucają świecące ziarnistości, które rozbijają drobne pałeczki bakterii; gdy na chwilę milkną, bakterie zaczynają się mnożyć.',
  klin='Mniej komórek Panetha – najpewniej więcej bakterii jelitowych.', polacz=['k-jc-paneth'])

J('k-d-zeby', 'usta', 'komorka', 'zębina zęba, wśród kanalików', 'p-jama-ustna', 0.36,
  'Przypadek: opalizujące ząbki', 'dentinum', 'Dentine disorder',
  'Dziewczynka ma opalizujące, kruche mleczaki. Winna jest zębina, tkanka z kolagenu robionego przez komórki z grzebienia nerwowego.',
  '14-miesięczna dziewczynka trafiła do dentysty: wyrzynające się zęby mleczne były opalizujące, nadłamane i pobrużdżone. Zdjęcie rentgenowskie pokazało kuliste korony, cienkie korzenie i poszerzone komory zębów. W wycinku tkanki tuż przy komorze zobaczono nieregularne, szeroko rozstawione kanaliki. Ta warstwa to zębina: zmineralizowany kolagen wydzielany przez komórki pochodzące z grzebieni nerwowych, czyli odontoblasty. U tej dziewczynki zębina ma nieregularne, rzadkie kanaliki, a zęby są kruche. W zdrowej zębinie biegną one nieprzerwanie przez całą warstwę, więc porównaj oba obrazy obok siebie.',
  '349',
  'Obok zdrowej zębiny z równymi kanalikami fragment z poplątanymi, rzadkimi kanalikami i pęknięciem; porównanie w jednym miejscu, bez krwi.',
  klin='Przypadek: kruche, opalizujące zęby i nieregularne kanaliki wskazują na wadę zębiny, czyli kolagenowej tkanki wytwarzanej przez odontoblasty z grzebienia nerwowego.',
  polacz=['k-zab-odontoblasty', 'k-zab-wypustki'])

J('k-d-b12', 'dno-trzon', 'komorka', 'komórki okładzinowe w gruczole trzonu', 'p-zoladek', 0.59,
  'Przypadek: blada i zmęczona', 'anaemia perniciosa', 'Pernicious anaemia',
  '39-latka jest blada i ma duszność. Brakuje jej witaminy B12, bo przeciwciała atakują komórki okładzinowe w trzonie żołądka.',
  'Kobieta w wieku 39 lat miała duszność, męczliwość, bladość, przyspieszone tętno, utratę węchu i biegunkę. Wyniki poniżej pokazują niedobór witaminy B12 i słabe tworzenie krwinek czerwonych, a test Schillinga, pośrednia ocena wchłaniania B12, był nieprawidłowy. Wykryto autoprzeciwciała przeciw jednemu rodzajowi komórek. Rozwiązanie: chodzi o komórki okładzinowe z trzonu żołądka, które wytwarzają czynnik wewnętrzny. Bez niego witamina B12 nie wchłania się w jelicie cienkim. Zajrzyj do gruczołu i znajdź te różowe komórki, o które tu chodzi.',
  '350',
  'W gruczole kilka różowych komórek okładzinowych otoczonych małymi, świecącymi „przeciwciałami”; obok blade, przygaszone światło.',
  tab=[['Badanie', 'Wynik', 'Norma'], ['hematokryt', '32%', '36,1–44,3%'], ['MCV', '102 fl', '78–98 fl'], ['retikulocyty', '0,3%', '0,5–2,0%'], ['witamina B12', '95 pg/ml', '200–900 pg/ml']],
  klin='Przeciwciała przeciw komórkom okładzinowym → brak czynnika wewnętrznego → niedobór B12 → niedokrwistość.',
  polacz=['k-czynnik-wewnetrzny', 'k-okladzinowa'])

# ====================== tabliczki Bochenka (t. III) ======================
B('k-boch-d-katnica', 'katnica', 'wejscie', 'wejście do kątnicy', SL, 0.9,
  'Jelito ślepe (kątnica)', 'intestinum caecum', 'Caecum',
  'Ślepy, workowaty początek jelita grubego poniżej ujścia jelita cienkiego, zwykle w prawym dole biodrowym.', '269')
B('k-boch-d-zastawka', 'katnica', 'zwieracz', 'przy wargach zastawki', SL, 0.99,
  'Zastawka okrężnicy (Bauhina)', 'valvula coli s. ileocaecalis', 'Ileal orifice',
  'Koniec jelita krętego wsuwa się w ścianę jelita grubego od strony lewej i tworzy tu zastawkę.', '269–270')
B('k-boch-d-wyrostek', 'wyrostek', 'wejscie', 'ujście wyrostka w kątnicy', SL, 0.53,
  'Wyrostek robaczkowy', 'processus vermiformis', 'Vermiform appendix',
  'Ślepo zakończony wyrostek odchodzący zwykle od dolnej części jelita ślepego; średnio 8–9 cm długości.', '273–274')
B('k-boch-d-wstepujaca', 'okreznica', 'sciana', 'początek okrężnicy wstępującej', WS, 0.02,
  'Okrężnica wstępująca', 'colon ascendens', 'Ascending colon',
  'Biegnie mniej więcej pionowo w górę od prawego dołu biodrowego; średnio 15–20 cm.', '279–281')
B('k-boch-d-zgiecie-prawe', 'okreznica', 'sciana', 'prawy zakręt', PO, 0.03,
  'Zgięcie okrężnicy prawe (wątrobne)', 'flexura coli dextra s. hepatica', 'Right colic flexure',
  'Przejście okrężnicy wstępującej w poprzeczną, pod dolną powierzchnią wątroby.', '282')
B('k-boch-d-poprzeczna', 'okreznica', 'sciana', 'środek okrężnicy poprzecznej', PO, 0.5,
  'Okrężnica poprzeczna', 'colon transversum', 'Transverse colon',
  'Rozpięta poprzecznie między obydwoma zgięciami, zwykle ruchomo zawieszona na krezce; średnio 50–60 cm.', '282–283')
B('k-boch-d-zgiecie-lewe', 'okreznica', 'sciana', 'lewy zakręt', PO, 0.97,
  'Zgięcie okrężnicy lewe (śledzionowe)', 'flexura coli sinistra s. lienalis', 'Left colic flexure',
  'Ostry zakręt przy śledzionie, leży wyżej i bardziej ku tyłowi niż zgięcie prawe.', '284')
B('k-boch-d-zstepujaca', 'okreznica', 'sciana', 'początek okrężnicy zstępującej', ZS, 0.02,
  'Okrężnica zstępująca', 'colon descendens', 'Descending colon',
  'Biegnie po lewej stronie brzucha w dół, do wysokości lewego grzebienia kości biodrowej.', '284–285')
B('k-boch-d-esowata', 'okreznica', 'sciana', 'początek esicy', ES, 0.02,
  'Okrężnica esowata (esica)', 'colon sigmoideum', 'Sigmoid colon',
  'Zatacza zwykle podwójną pętlę i na wysokości 2–3 kręgu krzyżowego przechodzi w odbytnicę.', '285')
B('k-boch-d-odbytnica', 'odbytnica', 'wejscie', 'początek odbytnicy', OD, 0.02,
  'Odbytnica', 'rectum s. intestinum rectum', 'Rectum',
  'Końcowy odcinek jelita grubego, od wysokości 3 kręgu krzyżowego do odbytu.', '287')
B('k-boch-d-kohlrausch', 'odbytnica', 'sciana', 'środkowy, najsilniej wykształcony fałd', OD, 0.55,
  'Fałd środkowy (Kohlrauscha)', 'plica transversalis recti media', 'Middle transverse rectal fold',
  'Najsilniejszy z poprzecznych fałdów odbytnicy, których zwykle są trzy.', '293')
B('k-boch-d-slupy', 'kanal', 'zachylek', 'przy słupach odbytniczych', OD, 0.87,
  'Słupy i zatoki odbytnicze', 'columnae rectales s. Morgagnii, sinus rectales', 'Anal columns and anal sinuses',
  'W części kroczowej odbytnicy sterczą pionowe fałdy, a między nimi są otwarte ku górze zatoki.', '294')
B('k-boch-d-odbyt', 'kanal', 'wejscie', 'ujście na zewnątrz', OD, 1.0,
  'Odbyt', 'anus', 'Anus',
  'Otwór na końcu odbytnicy, w okolicy kroczowej, poniżej i do przodu od końca kości guzicznej.', '287, 295')
