# -*- coding: utf-8 -*-
"""Karty części B (kolejność = droga pokarmu). Tekst własnymi słowami.
J(id, kraina, typ, opis, tor, s, t, la, en, str, kr, wi, swiat, **pola); B(id, kraina, typ, opis, tor, s, t, la, en, str, kr)."""

K = []


def J(id, kraina, typ, opis, tor, s, t, la, en, str_, kr, wi, swiat=None, **pola):
    k = dict(id=id, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=opis, tor=tor, s=s), t=t, la=la, en=en, kr=kr, wi=wi, str=str_)
    if swiat:
        k['swiat'] = swiat
    k.update(pola)
    K.append(k)


def B(id, kraina, typ, opis, tor, s, t, la, en, str_, kr):
    K.append(dict(id=id, zr='B', kraina=kraina, miejsce=dict(typ=typ, opis=opis, tor=tor, s=s), t=t, la=la, en=en, kr=kr, str=str_))


PR, ZO, DW, CZ, KR = 'p-przelyk', 'p-zoladek', 'p-dwunastnica', 'p-jelito-czcze', 'p-jelito-krete'

# ================= PRZEŁYK =================
B('k-boch-przelyk-szyjny', 'przelyk', 'sciana', 'Początek przełyku', PR, 0.03,
  'Przełyk – część szyjna', 'oesophagus, pars cervicalis', 'Cervical part of oesophagus', 'III 157, 165',
  'Biegnie od chrząstki pierścieniowatej (C6) do wcięcia szyjnego mostka, z tchawicą przed sobą.')

B('k-boch-zwezenie-gorne', 'przelyk', 'zwieracz', 'Przejście gardła w przełyk, na samym wejściu', PR, 0.0,
  'Zwężenie górne', '', 'Pharyngo-oesophageal constriction', 'III 157, 160',
  'Najwęższe miejsce przełyku: sam jego początek, tuż za gardłem, na wysokości szóstego kręgu szyjnego (C6).')

J('k-przelyk-wejscie', 'przelyk', 'wejscie', 'Górny wlot przełyku, tuż za gardłem', PR, 0.05,
  'Przełyk: rura z czterema piętrami', 'oesophagus', 'Oesophagus', '325–326',
  'Przełyk to ok. 25 cm mięśniowej rury. Ma jedno zadanie: przenieść to, co połknięte, z gardła do żołądka.',
  'Przełyk dorosłego człowieka ma około 25 cm i jest mięśniową cewą prowadzącą z gardła do żołądka. Jego zadaniem jest transport: kęs ma po prostu dotrzeć dalej. Widać tu jak na dłoni budowę typową dla całego przewodu pokarmowego, czyli cztery wyraźnie oddzielone warstwy ściany. Licząc od światła są to: błona śluzowa, błona podśluzowa, błona mięśniowa i na zewnątrz przydanka (w krótkim odcinku brzusznym błona surowicza). Po drodze zajrzysz do każdej z nich.',
  'Długa, zamknięta dookoła rura o gładkiej, wilgotnej ścianie; z tyłu światło gardła, z przodu ciemniejsza głębia. Po wejściu w otwór w ścianie widać cztery kolejne piętra o różnych barwach.',
  polacz=['k-przelyk-faldy', 'k-przelyk-nablonek'])

J('k-przelyk-faldy', 'przelyk', 'sciana', 'Fałdy w górnej części przełyku', PR, 0.1,
  'Fałdy podłużne i ciasne światło', 'plicae longitudinales oesophagi', '~Longitudinal folds of oesophagus', '326',
  'Błona śluzowa układa się tu w podłużne fałdy, więc w spoczynku światło przełyku jest w dużej mierze zamknięte.',
  'Na przekroju poprzecznym przez przełyk widać, że wyściółka jest mocno pofałdowana wzdłuż narządu. Z tego powodu jego światło w znacznym stopniu jest zamknięte: nie przypomina szeroko otwartej rury, raczej układ wąskich szczelin między grzbietami. Każdy grzbiet to część błony śluzowej: od strony światła nabłonek, pod nim blaszka właściwa, a głębiej pasma mięśni gładkich blaszki mięśniowej. Idąc tędy, przeciskasz się właśnie między takimi fałdami.',
  'Kilka podłużnych grzbietów sięga w głąb; światło ma kształt gwiazdki i rozchyla się, gdy przychodzi fala; maskotka przeciska się spłaszczona między fałdami.')

J('k-przelyk-nablonek', 'przelyk', 'sciana', 'Powierzchnia ściany przełyku i tkanka tuż pod nią', PR, 0.15,
  'Nabłonek wielowarstwowy płaski', 'epithelium stratificatum squamosum noncornificatum', 'Stratified squamous non-keratinized epithelium', '325–327',
  'Stąpasz po nabłonku wielowarstwowym płaskim nierogowaciejącym: wiele warstw komórek, bez twardej, rogowej skorupki.',
  'Wyściółkę przełyku stanowi nabłonek wielowarstwowy płaski nierogowaciejący. To gruby pas komórek ułożonych piętrami, którego dolna granica faluje w stronę tkanki pod spodem. Ta tkanka to blaszka właściwa z rozproszonymi limfocytami. Niżej biegną pasma mięśni gładkich blaszki mięśniowej błony śluzowej, a za nią zaczyna się błona podśluzowa. Ten sam układ towarzyszy ci aż do końca przełyku. Tam, na samym połączeniu z żołądkiem, posadzka zmieni się nagle w jedną warstwę wysokich komórek.',
  'Jasna, gładka posadzka z wielu warstw płaskich komórek; pod nią faliste wypustki tkanki łącznej, pojedyncze limfocyty, a niżej pasma włókien mięśniowych.',
  polacz=['k-wpust-granica'])

J('k-przelyk-gruczoly', 'przelyk', 'gruczol', 'Ujście przewodu w ścianie; dalej w dół do gruczołu w błonie podśluzowej', PR, 0.2,
  'Gruczoły przełykowe: źródło śluzu', 'glandulae oesophageae', 'Oesophageal glands', '325, 327',
  'Głęboko pod wyściółką, w błonie podśluzowej, leżą małe gruczoły śluzowe. Śluz płynie przewodami do światła i chroni ścianę.',
  'Małe gruczoły przełykowe siedzą w błonie podśluzowej, a więc głębiej niż nabłonek i blaszka mięśniowa błony śluzowej. Wytwarzają śluz. Spływa on przewodami wyprowadzającymi, które uchodzą do światła przełyku, i tam zwilża oraz chroni wyściółkę. Wejdź w otwór w ścianie: przewodem przejdziesz przez błonę śluzową i jej blaszkę mięśniową, aż dotrzesz do komórek śluzowych w warstwie podśluzowej. Stąd śluz wędruje z powrotem tą samą drogą na powierzchnię.',
  'Rzadkie otwory w ścianie, z których sączy się pasmo śluzu; wąski przewód prowadzi w dół do pęcherzyków z jasnych komórek śluzowych w luźnej tkance.')

B('k-boch-przelyk-piersiowy', 'przelyk', 'sciana', 'Długi środkowy odcinek przełyku', PR, 0.3,
  'Przełyk – część piersiowa', 'oesophagus, pars thoracica', 'Thoracic part of oesophagus', 'III 157–159, 165–166',
  'Najdłuższy odcinek: przechodzi przez całe śródpiersie tylne, obok tchawicy i aorty, aż przez rozwór przepony.')

J('k-przelyk-polykanie', 'przelyk', 'sciana', 'Główny szlak przełyku, tu jedzie fala robaczkowa', PR, 0.35,
  'Połykanie: najpierw Ty, potem autopilot', 'deglutitio', 'Swallowing', '325–327',
  'Połykanie zaczynają mięśnie zależne od woli, a kończy perystaltyka kierowana przez układ autonomiczny, już bez Twojej decyzji.',
  'Połknięcie to sztafeta. Początek wykonują mięśnie, którymi możesz sterować świadomie. Potem pałeczkę przejmuje perystaltyka, czyli fala skurczów kontrolowana przez układ autonomiczny, na którą nie masz wpływu. Widać to w samej ścianie przełyku: u góry mięśnie szkieletowe, na dole gładkie, a pośrodku jedne obok drugich. Ta stopniowa zmiana rodzaju mięśni ma ogromne znaczenie dla prawidłowego połykania. Fala przenosi pokarm od gardła aż do żołądka.',
  'Pierścień zacisku sunie w dół, za nim ściana się rozpręża; maskotka jedzie na fali jak na zjeżdżalni.',
  polacz=['k-przelyk-miesnie-gora', 'k-przelyk-miesnie-srodek', 'k-przelyk-miesnie-dol'])

J('k-przelyk-miesnie-gora', 'przelyk', 'warstwa', 'Błona mięśniowa w górnej trzeciej części przełyku', PR, 0.25,
  'Góra przełyku: mięśnie szkieletowe', 'tunica muscularis oesophagi (pars superior)', 'Muscular layer of oesophagus', '325–326',
  'W górnej jednej trzeciej błona mięśniowa to same mięśnie szkieletowe, takie jak w języku.',
  'Zajrzyj głębiej w ścianę. W mniej więcej górnej trzeciej części przełyku błona mięśniowa zbudowana jest wyłącznie z włókien mięśni szkieletowych, podobnie jak język. To mięśnie, które w zwykłych preparatach pokazują poprzeczne prążkowanie i mogą być sterowane wolą. Dzięki temu pierwsze etapy połykania można zacząć świadomie. Niżej do prążkowanych włókien zaczną dołączać gładkie, aż w końcu zostaną tylko te drugie. Obserwuj więc, jak zmienia się faktura ściany, gdy schodzisz.',
  'Grube, czerwone włókna z wyraźnymi poprzecznymi prążkami, skręcone w pasma wokół tunelu.')

B('k-boch-zwezenie-srodkowe', 'przelyk', 'zwieracz', 'Wysokość rozdwojenia tchawicy', PR, 0.4,
  'Zwężenie środkowe', '', 'Broncho-aortic constriction', 'III 160',
  'Tam, gdzie rozdwaja się tchawica, przełyk przechodzi między dwoma sąsiadami: z przodu ma lewe oskrzele, z lewej i z tyłu aortę.')

J('k-przelyk-miesnie-srodek', 'przelyk', 'warstwa', 'Błona mięśniowa w środkowej części przełyku', PR, 0.5,
  'Środek: mięśnie mieszane', 'tunica muscularis oesophagi (pars media)', 'Muscular layer of oesophagus', '326–327',
  'Pośrodku przełyku w jednej ścianie leżą razem włókna prążkowane i gładkie. Widać tu przejście między nimi.',
  'Środkowa część przełyku to miejsce spotkania dwóch rodzajów mięśni. Na przekroju poprzecznym, w zewnętrznej warstwie ściany, obok siebie widać przekroje włókien poprzecznie prążkowanych (szkieletowych) i mięśni gładkich. Pierwsze zależą od woli, drugie pracują pod kontrolą układu autonomicznego. Takie płynne przejście jednych w drugie przydaje się przy połykaniu: ruch zaczęty świadomie dalej prowadzi automat. Im niżej, tym więcej będzie włókien gładkich.',
  'Grube prążkowane włókna przeplatają się z drobnymi, gładkimi; im dalej w dół, tym więcej gładkich i mniej prążków.')

J('k-przelyk-miesnie-dol', 'przelyk', 'warstwa', 'Błona mięśniowa w dolnej trzeciej części przełyku', PR, 0.75,
  'Dół: tylko mięśnie gładkie', 'tunica muscularis oesophagi (pars inferior)', 'Muscular layer of oesophagus', '325–326',
  'Dolna jedna trzecia błony mięśniowej to już same mięśnie gładkie. Tu rządzi wyłącznie autopilot.',
  'W dolnej trzeciej części przełyku błonę mięśniową budują wyłącznie mięśnie gładkie. Kończą się więc włókna sterowane wolą, a całą pracę przejmuje układ autonomiczny. To dlatego kęs, który minął górne piętra, zostaje doprowadzony do żołądka bez Twojego udziału. Układ trzech odcinków ściany przełyku łatwo zapamiętać: góra szkieletowa, środek mieszany, dół gładki. Tu do żołądka jest już blisko, a wkrótce zacznie się wpust.',
  'Gładkie, jednolite pasma bez prążków; powolna, miękka fala, której klawiszem nie da się zatrzymać.')

B('k-boch-zwezenie-dolne', 'przelyk', 'zwieracz', 'Tuż nad wpustem, w rozworze przepony', PR, 0.9,
  'Zwężenie dolne', '', 'Diaphragmatic constriction', 'III 160–161',
  'Leży około 3 cm powyżej wpustu, w rozworze przełykowym przepony albo tuż nad nim.')

J('k-przelyk-refluks', 'przelyk', 'zwieracz', 'Dolny zwieracz przełyku przed wpustem', PR, 0.92,
  'Zgaga, GERD i przełyk Barretta', 'morbus refluxus gastrooesophagealis', 'Gastroesophageal reflux disease (GERD)', '325',
  'Śluz słabo broni przełyk przed kwasem z żołądka. Cofająca się treść daje zgagę, a przewlekle – chorobę refluksową.',
  'Przełyk zwilża się śluzem, ale ta warstwa daje tylko słabą ochronę przed kwasem. Kiedy kwaśna treść żołądka cofa się w górę, pojawia się zgaga lub refluksowe zapalenie przełyku. Gdy dolny zwieracz przełyku nie działa należycie, zgaga może być przewlekła i prowadzić do nadżerek błony śluzowej: to choroba refluksowa przełyku (GERD). Jeśli nie jest leczona, nabłonek wielowarstwowy płaski może ulec metaplazji, czyli zmienić się w inny rodzaj nabłonka. Taki stan nazywa się przełykiem Barretta.',
  'Pierścień mięśni u dołu zaciska się i na chwilę otwiera (przejść trzeba w momencie otwarcia); gdy zostaje nieszczelny, od dołu wraca żółtawa fala, a ściana lekko czerwienieje, bez grozy.',
  klin='Niewydolny dolny zwieracz → przewlekła zgaga z nadżerkami (GERD); bez leczenia możliwa metaplazja – przełyk Barretta.')

B('k-boch-przelyk-brzuszny', 'przelyk', 'sciana', 'Krótki odcinek pod przeponą', PR, 0.95,
  'Przełyk – część brzuszna', 'oesophagus, pars abdominalis', 'Abdominal part of oesophagus', 'III 157–159, 166',
  'Krótka, zwykle 1–3 cm, biegnie od przepony prawie poprzecznie w lewo do wpustu.')

J('k-przelyk-oslonka', 'przelyk', 'warstwa', 'Najbardziej zewnętrzna okładzina dolnego przełyku', PR, 0.95,
  'Przydanka i błona surowicza', 'tunica adventitia; tunica serosa', 'Adventitia and serosa', '326',
  'Niemal cały przełyk otula przydanka, luźna tkanka łączna. Tylko końcowe 1–2 cm w jamie otrzewnej mają błonę surowiczą.',
  'Najbardziej zewnętrzna warstwa przełyku zależy od miejsca. Na większości długości jest to przydanka: luźna tkanka łączna, która bez ostrej granicy wtapia się w to, co sąsiaduje z przełykiem. Wyjątek stanowi krótki, dalszy odcinek o długości 1–2 cm, leżący już w jamie otrzewnej: ten jest pokryty błoną surowiczą. Przebijając się na zewnątrz przez błonę mięśniową, trafisz więc na jedną z tych dwóch okładzin i po jej rodzaju poznasz, w którym miejscu przełyku jesteś.',
  'Luźne, splątane włókna tkanki łącznej rozpływające się w mroku; na samym dole zamiast nich gładka, lśniąca błona.')

J('k-przelyk-gruczoly-wpustowe', 'przelyk', 'gruczol', 'Ściana przełyku tuż przed granicą z żołądkiem', PR, 0.97,
  'Gruczoły wpustowe przełyku', 'glandulae cardiacae oesophagi', '~Oesophageal cardiac glands', '325, 328',
  'Tuż przed żołądkiem leżą duże skupiska śluzowych gruczołów wpustowych przełyku. Dokładają śluzu na granicy.',
  'Przy samym końcu przełyku, tam gdzie łączy się z żołądkiem, znajdują się duże skupiska gruczołów nazywanych gruczołami wpustowymi przełyku. Podobnie jak gruczoły przełykowe wydzielają śluz. Zalicza się je do błony śluzowej, ale ich skupiska mogą leżeć głęboko, nawet pod jej blaszką właściwą i mięśniową. W grze rozpoznasz to miejsce po obfitym śluzie na ścianie, tuż przed progiem, za którym zaczyna się już żołądek.',
  'Gęste skupisko ujść przed linią granicy; z każdego sączy się śluz, podłoga robi się bardzo śliska.',
  polacz=['k-wpust-granica'])

# ================= WPUST =================
J('k-wpust-granica', 'wpust', 'sciana', 'Próg między przełykiem a żołądkiem', PR, 1.0,
  'Próg: nabłonek zmienia się jak nożem uciął', 'junctio oesophagogastrica', 'Oesophagogastric junction', '327–328',
  'Tu kończy się wielowarstwowy płaski nabłonek przełyku i od razu zaczyna jedna warstwa wysokich, walcowatych komórek żołądka.',
  'Połączenie przełykowo-żołądkowe to ostre przejście. Po stronie przełyku masz grubą, wielopiętrową wyściółkę z płaskich komórek. Krok dalej leży już tylko jedna warstwa wysokich, walcowatych komórek, która zaczyna zapadać się w dołki. W tym miejscu błona śluzowa zmienia się więc bardzo wyraźnie. W głębi, pod blaszką mięśniową błony śluzowej, leżą śluzowe gruczoły wpustowe przełyku; to nie to samo co gruczoły wpustowe żołądka. Gdy przejdziesz dalej, zaczną się już dołki żołądka.',
  'Wyraźna linia: po jednej stronie jasna, gładka, płaska powierzchnia, po drugiej różowy aksamit z gęstymi dołeczkami. Żadnej strefy pośredniej.')

B('k-boch-wpust', 'wpust', 'wejscie', 'Ujście przełyku do żołądka', ZO, 0.333,
  'Wpust', 'cardia', 'Cardia', 'III 223, 228',
  'Ujście przełyku do żołądka na lewo od linii pośrodkowej: w leżeniu na plecach na wysokości Th10, na stojąco Th11.')

J('k-wpust-strefa', 'wpust', 'wejscie', 'Krótki pas za progiem', ZO, 0.34,
  'Wpust: wąska strefa przejściowa', 'cardia', 'Cardia', '326',
  'Wpust to wąski pas (1,5–3 cm) między przełykiem a żołądkiem. Jego głównym zajęciem jest produkcja śluzu.',
  'Żołądek ma cztery części, a pierwszą po drodze jest wpust. To niewielka strefa przejściowa o szerokości od 1,5 do 3 cm, położona na styku przełyku i żołądka. Histologicznie przypomina część odźwiernikową: oba te obszary zajmują się przede wszystkim wytwarzaniem śluzu. Kwaśny sok oddają dopiero gruczoły dna i trzonu, do których za chwilę dojdziesz. Tu więc króluje śliski, lepki śluz, a właściwa wytwórnia kwasu jest dopiero dalej.',
  'Krótki, śliski odcinek za progiem, śluz ciągnie się nitkami; przed tobą otwiera się duża komora żołądka.',
  polacz=['k-gruczoly-wpustowe'])

J('k-gruczoly-wpustowe', 'wpust', 'gruczol', 'Długie dołki i kręte cewki we wpuście', ZO, 0.35,
  'Gruczoły wpustowe żołądka', 'glandulae cardiacae', '~Cardiac glands', '334–335',
  'We wpuście długie dołki prowadzą do rozgałęzionych, spiralnych cewek. Produkują śluz, bez kwasu i pepsyny.',
  'W błonie śluzowej wpustu leżą gruczoły cewkowe o długich dołkach. Cewki rozgałęziają się, a ich część wydzielnicza jest spiralnie zwinięta. Nie ma w nich komórek okładzinowych, odpowiedzialnych za kwas, ani komórek głównych, odpowiedzialnych za pepsynę. Wydzielają za to obficie śluz. Pod względem histologicznym i czynnościowym są bardzo podobne do gruczołów odźwiernikowych z drugiego końca żołądka. Zejdź do takiej cewki: cała droga będzie śliska.',
  'Dołek rozwidla się na spiralnie skręcone cewki o ścianach z jasnych komórek śluzowych; śluz płynie w górę dołka.',
  polacz=['k-gruczoly-odzwiernikowe'])

# ================= DNO I TRZON =================
B('k-boch-dno', 'dno-trzon', 'zachylek', 'Kopuła nad wpustem', ZO, 0.0,
  'Dno (sklepienie) żołądka', 'fundus ventriculi', 'Fundus of stomach', 'III 223, 228',
  'Najwyższa, workowata część na lewo od wpustu, pod lewą kopułą przepony.')

J('k-zoladek-witaj', 'dno-trzon', 'sciana', 'Komora żołądka i jezioro soku, tuż za wpustem', ZO, 0.36,
  'Żołądek: kuchnia z kwasem', 'ventriculus (gaster)', 'Stomach', '326, 328',
  'Żołądek to szerokie poszerzenie przewodu. Miesza pokarm z kwaśnym sokiem w lepką papkę i zaczyna trawić tłuszcze oraz białka.',
  'To najbardziej rozszerzony odcinek przewodu pokarmowego, z mięśniową ścianą, w której pokarm jest i rozdrabniany mechanicznie, i trawiony chemicznie. Dzieje się tu kilka rzeczy naraz. Trwa trawienie węglowodanów rozpoczęte przez amylazę ślinową. Do kęsa dolewa się kwaśny sok żołądkowy, a mięśnie mieszają wszystko w lepką masę zwaną treścią pokarmową. Lipazy zaczynają rozkładać trójglicerydy, a pepsyna otwiera trawienie białek. Sam kwas i enzymy pochodzą z gruczołów ukrytych w ścianie, do których możesz wejść.',
  'Duża komora z jeziorem żółtawego soku; ściany rytmicznie się zaciskają i mieszają; kawałki pokarmu wirują i rozpadają się; maskotka płynie pieskiem.',
  polacz=['k-kwas-etapy', 'k-pepsyna'])

J('k-zoladek-czesci', 'dno-trzon', 'sciana', 'Punkt widokowy w trzonie', ZO, 0.4,
  'Cztery części żołądka', 'partes ventriculi', '~Parts of stomach', '326, 328',
  'Żołądek ma wpust, dno, trzon i część odźwiernikową. Dno i trzon pod mikroskopem wyglądają tak samo.',
  'Żołądek dzieli się na wpust, dno, trzon i część odźwiernikową. Dno i trzon są znacznie większe od pozostałych i mają identyczną budowę mikroskopową. To ich gruczoły żołądkowe wydzielają kwaśny sok. Wpust i odźwiernik zajmują się głównie śluzem. Krótszy, wklęsły brzeg żołądka to krzywizna mniejsza, a dłuższy, wypukły – krzywizna większa. Na końcu czeka ujście odźwiernika ze zwieraczem, a za nim dwunastnica. Idąc dalej wzdłuż ściany, po rodzaju gruczołów poznasz, w której części jesteś.',
  'Kopuła dna nad głową, przed tobą szeroki trzon, w oddali zwężający się lejek prowadzący do odźwiernika.')

B('k-boch-trzon', 'dno-trzon', 'sciana', 'Główna komora żołądka', ZO, 0.45,
  'Trzon żołądka', 'corpus ventriculi', 'Body of stomach', 'III 223–224',
  'Największa, środkowa część; schodzi prawie pionowo do kolana i wcięcia kątowego.')

B('k-boch-krzywizna-mniejsza', 'dno-trzon', 'sciana', 'Górna ściana trzonu, wzdłuż krzywizny mniejszej', ZO, 0.55,
  'Krzywizna mniejsza', 'curvatura ventriculi minor', 'Lesser curvature of stomach', 'III 223',
  'Wklęsły, krótszy brzeg żołądka skierowany w prawo i ku tyłowi.')

J('k-zoladek-faldy', 'dno-trzon', 'sciana', 'Podłużne fałdy na dnie i w trzonie', ZO, 0.45,
  'Fałdy, które znikają', 'plicae mucosae (rugae)', 'Gastric folds', '326, 328–329',
  'Pusty żołądek marszczy się w grube, podłużne fałdy. Gdy się napełnia, fałdy się wygładzają.',
  'W pustym żołądku błona śluzowa razem z błoną podśluzową układa się w duże fałdy, po łacinie rugae, biegnące wzdłuż narządu. Takie podłużne fałdy mają wszystkie cztery części żołądka. Kiedy żołądek wypełnia się pokarmem, fałdy się spłaszczają i ściana staje się równiejsza. W środku każdego fałdu siedzi luźna tkanka podśluzowa z naczyniami krwionośnymi i limfatycznymi, a na wierzchu leży błona śluzowa pełna gruczołów.',
  'Wysokie podłużne grzbiety, po których można biec i przeskakiwać; gdy spływa porcja pokarmu, grzbiety się spłaszczają, a komora się poszerza.')

J('k-zoladek-warstwy', 'dno-trzon', 'warstwa', 'Wejście w głąb ściany przez dołek i dalej w dół', ZO, 0.5,
  'Cztery piętra ściany żołądka', 'tunicae ventriculi', '~Layers of stomach wall', '326, 328–329',
  'Ściana żołądka ma cztery piętra: błonę śluzową, podśluzową, mięśniową i surowiczą.',
  'Cała ściana żołądka, w każdej części, ma cztery zasadnicze piętra. Od światła: błona śluzowa (nabłonek, blaszka właściwa, blaszka mięśniowa), błona podśluzowa, błona mięśniowa (włókna skośne, okrężne i podłużne) i błona surowicza. W dnie żołądka mięśniówka jest wyraźnie grubsza od śluzówki, a błona surowicza to tylko cieniutka powłoka. Śluzówkę po brzegi wypełniają rozgałęzione cewki, sięgające przez całą blaszkę właściwą, choć przy małym powiększeniu trudno je rozróżnić. Przed tobą kolejno cztery zamknięte wnętrza.',
  'Cztery zamknięte wnętrza jedno za drugim: las krętych cewek, jasna luźna tkanka z naczyniami, warstwy czerwonych włókien, wreszcie cienka lśniąca błona.',
  polacz=['k-zoladek-blaszka-wlasciwa', 'k-zoladek-blaszka-miesniowa', 'k-zoladek-podsluzowka', 'k-zoladek-miesniowka', 'k-zoladek-surowicza'])

J('k-zoladek-nablonek', 'dno-trzon', 'komorka', 'Powierzchnia śluzówki pod łapkami', ZO, 0.45,
  'Komórki śluzowe powierzchni', 'mucocytus superficialis', 'Surface mucous cell', '327, 330',
  'Posadzka to jedna warstwa wysokich komórek. Wylewają na siebie gruby, lepki śluz z wodorowęglanami, czyli własną tarczę.',
  'Pod łapkami masz nabłonek jednowarstwowy walcowaty. Co krok zapada się on daleko w głąb blaszki właściwej i tak powstają dołki. Komórki śluzowe powierzchni wyścielają i światło żołądka, i dołki. Wytwarzają gęsty, lepki śluz, który mocno trzyma się nabłonka, tworzy grubą powłokę i jest pełen jonów HCO₃⁻. Ta osłona chroni wyściółkę przed tarciem treści pokarmowej i przed żrącym działaniem kwasu. Wydzielany przez nie płyn jest zasadowy. To on stoi między ścianą a kwaśnym sokiem w świetle żołądka.',
  'Mozaika wielokątnych wierzchołków komórek pod grubą, galaretowatą warstwą śluzu; maskotka ślizga się i zostawia ślad.')

J('k-zoladek-dolki', 'dno-trzon', 'wejscie', 'Otwory w posadzce żołądka', ZO, 0.52,
  'Dołki żołądkowe: miliony wejść', 'foveolae gastricae', 'Gastric pits', '327–329',
  'W posadzce otwierają się miliony dołków. Każdy schodzi w błonę śluzową i rozwidla się na kilka krętych cewek.',
  'Powierzchnia żołądka jest usiana milionami dołków, z których każdy otwiera się do światła. W skaningowym mikroskopie elektronowym, po usunięciu śluzu, widać gęsto ułożone otwory otoczone wielokątnymi wierzchołkami komórek śluzowych. Ta sama warstwa komórek przechodzi bez przerwy w ściany dołka. Otwór wcina się w tkankę pod spodem i rozwidla na kilka cewek zwiniętych w spirale, które sięgają przez całą grubość blaszki właściwej. Wskocz, żeby zejść do gruczołów.',
  'Setki okrągłych otworów w mozaice wielokątów; można wskoczyć w dołek, a jego ściany schodzą w dół i rozwidlają się w spiralne tunele.',
  polacz=['k-zoladek-ciesn'])

J('k-zoladek-ciesn', 'dno-trzon', 'gruczol', 'Wąskie przejście między dołkiem a gruczołem', ZO, 0.52,
  'Cieśń: tu rodzą się nowe komórki', 'isthmus glandulae gastricae', 'Isthmus of gastric gland', '327',
  'W wąskiej cieśni siedzą komórki macierzyste. Dzielą się i wysyłają potomstwo w górę na powierzchnię i w dół do gruczołu.',
  'Cieśń to wąski odcinek między dołkiem a gruczołem. Mieszkają tu pluripotencjalne komórki macierzyste nabłonka. Dzielą się asymetrycznie i dają komórki progenitorowe, z których powstają wszystkie pozostałe rodzaje komórek. Część wędruje w górę i zastępuje powierzchniowe komórki śluzowe, które żyją zaledwie 4–7 dni. Inne schodzą w głąb i zamieniają się w komórki wydzielnicze gruczołów, a te żyją znacznie dłużej. Tak wyściółka bez przerwy się odnawia.',
  'Wąskie gardło tunelu; komórka dzieli się na dwie: jedna z podskokiem wędruje w górę ku posadzce, druga powoli opada ku dnu.')

J('k-gruczoly-dna', 'dno-trzon', 'gruczol', 'Kręta cewka pod dołkiem', ZO, 0.55,
  'Gruczoły dna i trzonu: kręte cewki', 'glandulae gastricae propriae', '~Fundic glands', '327–330, 333',
  'Długie, spiralne cewki zajmują większość śluzówki dna i trzonu. Każdy rodzaj komórek ma w nich swoje ulubione piętro.',
  'W dnie i trzonie długie, spiralnie skręcone gruczoły przenikają całą błonę śluzową, od dołka do blaszki mięśniowej, i wypełniają ją w większości. Całość ma piętra: dołek, cieśń lub szyjkę i właściwy gruczoł; każdy gruczoł powstaje z rozgałęzień na wysokości cieśni. Komórki wydzielnicze leżą nierównomiernie, a to, co wytwarzają, jest dla żołądka kluczowe. Należą do czterech typów: śluzowe szyjki, okładzinowe, główne i enteroendokrynowe. Razem z powierzchniowymi śluzowymi tworzą pięć różnych rodzajów. Na przekroju gruczołu w mikroskopie elektronowym rozpoznasz okładzinową, główną i dokrewną.',
  'Spiralny tunel w dół; ściany z komórek w różnych barwach: pomarańczowych u góry, różowych w szyjce, czerwonych okładzinowych, fioletowych głównych i zielonkawych dokrewnych; skoki z piętra na piętro.',
  polacz=['k-komorki-szyjki', 'k-okladzinowa', 'k-glowna', 'k-dokrewne-dno'])

J('k-zoladek-blaszka-wlasciwa', 'dno-trzon', 'warstwa', 'Przeciskanie się między cewkami gruczołów', ZO, 0.55,
  'Blaszka właściwa: rusztowanie gruczołów', 'lamina propria mucosae', 'Lamina propria', '327–330',
  'Między cewkami leży unaczyniona tkanka łączna. Trzyma dołki i gruczoły, ma włókna mięśni gładkich i komórki obronne.',
  'Blaszka właściwa to unaczyniona tkanka łączna, która otacza i podpiera dołki oraz gruczoły. Przeciskając się między cewkami, spotkasz włókna mięśni gładkich, komórki limfatyczne i gęstą sieć naczyń włosowatych oraz limfatycznych, czyli mikrokrążenie obsługujące gruczoły. Są tu też inne komórki tkanki łącznej. W tej tkance biegną naczynia, do których komórki okładzinowe oddają wodorowęglany. Pod spodem rusztowanie kończy się na blaszce mięśniowej błony śluzowej.',
  'Miękka, jasna tkanka z siecią czerwonych i białawych naczyń oplatających cewki; wędrujące komórki obronne; maskotka przeciska się spłaszczona.')

J('k-zoladek-blaszka-miesniowa', 'dno-trzon', 'warstwa', 'Pas mięśni pod dnem gruczołów', ZO, 0.56,
  'Blaszka mięśniowa: podłoga śluzówki', 'lamina muscularis mucosae', 'Muscularis mucosae', '327, 329',
  'Pod dnem gruczołów biegnie cienki pas mięśni gładkich. To granica między błoną śluzową a podśluzową.',
  'Blaszka mięśniowa błony śluzowej jest zbudowana z mięśni gładkich i rozgranicza śluzówkę i błonę podśluzową. Leży tuż pod podstawami gruczołów żołądkowych, więc każda cewka kończy się nad nią. Nawet przy małym powiększeniu widać ją jako wyraźne pasmo, które faluje razem z fałdami śluzówki. Przejście przez nią oznacza, że zostawiasz piętro gruczołów i wchodzisz do luźniejszej, pełnej naczyń warstwy podśluzowej po drugiej stronie.',
  'Pas poziomych włókien pod końcami cewek, falujący razem z fałdami; przeciskamy się przez szczelinę.')

J('k-komorki-szyjki', 'dno-trzon', 'komorka', 'Szyjka gruczołu', ZO, 0.53,
  'Komórki śluzowe szyjki', 'mucocytus cervicalis', 'Mucous neck cell', '329–330',
  'W szyjkach gruczołów skupiają się mniejsze komórki śluzowe. Ich śluz jest mniej zasadowy niż ten z powierzchni.',
  'Komórki śluzowe szyjki leżą głównie w skupiskach, czasem pojedynczo, w szyjkach gruczołów, między okładzinowymi i macierzystymi. Wśród nich wiele to komórki progenitorowe i niedojrzałe powierzchniowe śluzowe. Są walcowate, nieco niższe od tych z powierzchni i często schowane za sąsiadkami. Mają okrągłe jądra, a ziarnistości wydzielnicze zbierają się przy ich szczycie. Ich śluz jest mniej zasadowy niż powierzchniowy, a płyn, który go zawiera, Junqueira określa nawet jako kwaśny.',
  'Małe różowe komórki ściśnięte, ledwo widoczne zza sąsiadek; z wierzchołków wypuszczają kropelki ziarnistości.')

J('k-okladzinowa', 'dno-trzon', 'komorka', 'Środek i głębia gruczołu, obok szyjki', ZO, 0.57,
  'Komórka okładzinowa', 'cellula parietalis', 'Parietal cell', '330, 332–333',
  'Duża, różowa komórka w kształcie piramidy, z okrągłym jądrem w środku. To fabryka kwasu solnego.',
  'Komórki okładzinowe produkują kwas solny. Znajdziesz je w szyjce, wśród komórek śluzowych, oraz niżej w gruczole. Są duże, zwykle owalne albo piramidowe, z jednym (rzadziej dwoma) okrągłym jądrem pośrodku. Cytoplazma barwi się intensywnie kwasochłonnie, bo jest wypełniona mnóstwem mitochondriów; na preparacie często widać w nich wpuklenia tworzone przez kanaliki, a mikroskop elektronowy pokazuje tych kanalików bardzo dużo. Ich druga, równie ważna wydzielina to czynnik wewnętrzny. Zajrzyj do środka: czeka tam kanalik.',
  'Wielka, świetlista różowa komórka z okrągłym jądrem pośrodku i setkami owalnych mitochondriów jak lampeczki; pulsuje, gdy pracuje.',
  polacz=['k-kanalik', 'k-kwas-etapy', 'k-czynnik-wewnetrzny'])

J('k-kanalik', 'dno-trzon', 'komorka', 'Wejście w szczyt komórki okładzinowej', ZO, 0.57,
  'Kanalik wewnątrzkomórkowy', 'canaliculus intracellularis', 'Intracellular canaliculus', '330–331',
  'Po sygnale szczyt komórki wpukla się głęboko i obrasta mikrokosmkami. Rośnie powierzchnia, a z nią moc pompowania.',
  'Pracująca komórka okładzinowa ma na szczycie głębokie, okrągłe wgłobienie: kanalik wewnątrzkomórkowy, łączący się ze światłem gruczołu. Wyściełają go tysiące mikrokosmków, stąd ogromna powierzchnia. W spoczynku są tu tylko krótkie kanaliki, nieliczne mikrokosmki i wydłużone pęcherzyki pod błoną, wśród mitochondriów i pęcherzyków aparatu Golgiego. Po pobudzeniu pęcherzyki zlewają się z błoną i powstają duże kanaliki pełne mikrokosmków, co ułatwia dyfuzję i pompowanie jonów. Przy dłuższej pracy przybywa mitochondriów.',
  'Dwie wersje wnętrza: w spoczynku kilka krótkich rowków i rurkowate pęcherzyki; po pobudzeniu rurki zlewają się z błoną i otwiera się głęboka jaskinia pełna frędzelków mikrokosmków, do której można wejść.')

J('k-kwas-etapy', 'dno-trzon', 'komorka', 'Stacje wewnątrz komórki okładzinowej', ZO, 0.57,
  'Jak powstaje kwas solny', '', '~Hydrochloric acid secretion', '330–332',
  'Woda rozpada się na H⁺ i OH⁻, pompa wyrzuca H⁺ do gruczołu, Cl⁻ płynie z krwi. W świetle powstaje HCl.',
  'Kwas powstaje dopiero w świetle gruczołu, z części dostarczonych osobno. Woda w komórce rozpada się na H⁺ i OH⁻. Pompa H⁺/K⁺ aktywnie przerzuca H⁺ do światła, biorąc w zamian K⁺. OH⁻ łączy się z CO₂ i powstaje wodorowęglan HCO₃⁻; reakcję wody z CO₂ prowadzi enzym anhydraza węglanowa. Przy podstawie komórki antyporter wymienia HCO₃⁻ na Cl⁻ z krwi. Cl⁻ przenika do kanalików i łączy się z H⁺: oto HCl.',
  'Świecące kulki jonów: woda pęka na dwie, pompa w błonie obraca się i wyrzuca czerwone H⁺, z krwi wpływa zielone Cl⁻, w świetle łączą się w parę.',
  tab=[['Etap', 'Co się dzieje'],
       ['1', 'H₂O → H⁺ + OH⁻'],
       ['2', 'Pompa H⁺/K⁺ wyrzuca H⁺ do światła gruczołu (w zamian K⁺)'],
       ['3', 'OH⁻ + CO₂ → HCO₃⁻'],
       ['4', 'Antyport w błonie podstawnej: HCO₃⁻ do krwi, Cl⁻ do komórki i dalej do światła'],
       ['5', 'H⁺ + Cl⁻ → HCl w świetle gruczołu']])

J('k-kwas-zasadowa', 'dno-trzon', 'warstwa', 'Podstawa komórki okładzinowej przy naczyniach', ZO, 0.58,
  'Zasadowa strona komórki', '', '~Bicarbonate release', '330, 332',
  'Od podstawy komórka oddaje HCO₃⁻ do tkanki i krwi, dzięki czemu śluzówka nie kwaśnieje, choć sok jest bardzo kwaśny.',
  'Gdy komórka wyrzuca H⁺ do gruczołu, po swojej drugiej stronie oddaje HCO₃⁻. Ten jon wychodzi przez błonę podstawną do płynu śródmiąższowego, blaszki właściwej i drobnych naczyń. Dzięki temu, choć wydzielina robi się silnie kwaśna, błona śluzowa trzyma odczyn bliższy obojętnemu. Część wodorowęglanów przechwytują powierzchniowe komórki śluzowe i dodają do śluzu, podnosząc jego pH. Sąsiadujące komórki spięte są kompleksami połączeń, a liczne mitochondria dają energię pompom.',
  'Spod komórki płynie jasnoniebieski strumień HCO₃⁻ do naczyń włosowatych i w górę ku posadzce, gdzie śluz się rozjaśnia; między komórkami błyszczące połączenia.')

J('k-pobudzenie', 'dno-trzon', 'komorka', 'Obok komórki okładzinowej w gruczole', ZO, 0.58,
  'Kto włącza pompy kwasu', '', '~Stimulation of parietal cells', '332',
  'Komórka okładzinowa rusza na sygnał: od nerwów przywspółczulnych oraz od histaminy i gastryny z komórek enteroendokrynowych.',
  'Wydzielanie kwasu nie odbywa się samo. Komórki okładzinowe są pobudzane przez nerwy przywspółczulne. Działają na nie również substancje uwalniane przez komórki enteroendokrynowe: histamina i polipeptyd gastryna. To droga parakrynna: cząsteczki działają na komórki leżące w pobliżu. Po sygnale komórka przebudowuje swój szczyt, otwiera kanaliki i włącza pompy. Sygnał płynie więc dwiema drogami: nerwową i chemiczną. Komórki G, które oddają gastrynę do krwi, spotkasz dalej, w części odźwiernikowej.',
  'Do komórki dochodzi cienkie włókno nerwowe z iskierką; obok mała komórka sypie pyłek histaminy, a od naczynia włosowatego dopływają kropki gastryny; okładzinowa się rozświetla.')

J('k-czynnik-wewnetrzny', 'dno-trzon', 'komorka', 'Szczyt komórki okładzinowej', ZO, 0.58,
  'Czynnik wewnętrzny i witamina B12', 'factor intrinsecus', 'Intrinsic factor', '326, 332',
  'Ta sama komórka okładzinowa oddaje czynnik wewnętrzny, glikoproteinę. Bez niego witamina B12 nie wchłonie się w jelicie.',
  'Komórki okładzinowe wydzielają nie tylko kwas, ale i czynnik wewnętrzny. To glikoproteina niezbędna, by witamina B12 wchłonęła się w jelicie cienkim. Jeśli komórki okładzinowe są silnie uszkodzone, na przykład przez proces autoimmunologiczny, czynnika jest za mało i organizm wchłania zbyt mało B12. Witamina ta jest kofaktorem potrzebnym do syntezy DNA. Gdy jej brakuje, erytroblasty słabiej się namnażają i rozwija się niedokrwistość megaloblastyczna.',
  'Z komórki wypływają małe koszyczki czynnika wewnętrznego i łapią złociste krople B12, płynąc z nurtem w stronę jelita.',
  klin='Uszkodzenie komórek okładzinowych → za mało czynnika wewnętrznego → niedobór B12 → niedokrwistość megaloblastyczna.')

J('k-glowna', 'dno-trzon', 'komorka', 'Dolna część gruczołu', ZO, 0.6,
  'Komórka główna (zymogenna)', 'cellula principalis (zymogenica)', 'Chief cell', '330, 332–333',
  'U dołu gruczołów przeważają komórki główne: zasadochłonne, z jądrem przy podstawie i ziarnami enzymu przy szczycie.',
  'Komórki główne, nazywane też zymogennymi, dominują w dolnej części gruczołów; pojawiają się już przy szyjce, a przy blaszce mięśniowej jest ich dużo więcej niż okładzinowych. Siedzą w grupach, jądra mają przy podstawie, a cytoplazmę zasadochłonną. Wyglądają jak typowe komórki intensywnie wytwarzające białko: bogata szorstka siateczka śródplazmatyczna i ziarna wydzielnicze przy szczycie, blisko światła. W zwykłych preparatach ziarna zymogenu często znikają lub słabo się barwią.',
  'Stłoczone fioletowe komórki z jądrami nisko; przy szczytach bursztynowe ziarna, które co chwilę otwierają się do światła.',
  polacz=['k-pepsyna'])

J('k-pepsyna', 'dno-trzon', 'komorka', 'Światło gruczołu przy komórkach głównych', ZO, 0.6,
  'Pepsyna i lipaza: nożyczki od kwasu', 'pepsinum; lipasis gastrica', 'Pepsin and gastric lipase', '330, 333',
  'Komórki główne wyrzucają nieczynny pepsynogen. Kwas zmienia go w pepsynę, która tnie białka; są też lipazy.',
  'Ziarna komórek głównych zawierają pepsynogeny, czyli nieaktywne prekursory. W kwaśnym środowisku żołądka przekształcają się w czynne pepsyny (nazwa od greckiego peptein, trawić). Są to endoproteazy o szerokiej specyficzności, najsprawniejsze przy pH 1,8–3,5. Od nich zaczyna się w żołądku rozkładanie białek z pokarmu. Te same komórki wytwarzają także lipazę żołądkową, która trawi wiele rodzajów lipidów. Obie substancje wydostają się ze szczytu komórki do światła.',
  'Bursztynowe kulki pepsynogenu płyną w górę; gdy wpływają w czerwoną strefę kwasu, rozkwitają w nożyczki pepsyny i tną białkowe wstążki.')

J('k-dokrewne-dno', 'dno-trzon', 'komorka', 'Podstawa gruczołu dna', ZO, 0.61,
  'Komórki dokrewne w dnie', 'cellula enteroendocrina', 'Enteroendocrine cell', '333',
  'Przy dnie gruczołów kryją się małe komórki, które wytwarzają serotoninę. Komórki dokrewne, które nie sięgają światła, to typ zamknięty.',
  'Między innymi komórkami rozproszone są komórki enteroendokrynowe: należą do nabłonka błony śluzowej i działają dokrewnie albo parakrynnie. W dnie żołądka są małe, leżą w podstawnej części gruczołów i wytwarzają serotoninę, czyli 5-hydroksytryptaminę. Komórki enteroendokrynowe poznasz w mikroskopie elektronowym po bardzo gęstych ziarnistościach. Część z nich jest typu zamkniętego: nie styka się ze światłem gruczołu, więc swój produkt oddaje do krwi lub sąsiednim komórkom.',
  'Nisko w spirali małe okrągłe komórki tuż przy błonie podstawnej, niektóre schowane pod sąsiadkami; co chwilę wyrzucają na zewnątrz kropki serotoniny.',
  polacz=['k-dokrewne-typy', 'k-dokrewne-nazwy'])

J('k-dokrewne-ec', 'dno-trzon', 'komorka', 'Ściana gruczołu, także dalej w jelitach', ZO, 0.62,
  'Komórki EC: serotonina', 'cellula enterochromaffinis', 'Enterochromaffin cell', '333–334',
  'Komórki EC żołądka i jelit wydzielają serotoninę i substancję P; to pobudza ruchy jelit.',
  'Komórki EC występują w żołądku oraz w jelicie cienkim i grubym. Wytwarzają serotoninę i substancję P, które wzmagają motorykę jelit. Z nich mogą powstać guzy zwane rakowiakami. Ich objawy kliniczne biorą się z nadmiaru serotoniny, która przyspiesza ruchy jelit. Gdy poziom tego hormonu i neuroprzekaźnika długo pozostaje wysoki, naczynia krwionośne błony śluzowej mogą się kurczyć, a w następstwie tkanki ulegać uszkodzeniu.',
  'Komórki sypiące serotoninę; po każdym wyrzucie fale skurczu w oddali przyspieszają.',
  klin='Rakowiaki z komórek EC: objawy z nadmiaru serotoniny – silniejsza motoryka, a przy długim nadmiarze skurcz naczyń śluzówki i uszkodzenie tkanek.')

J('k-dokrewne-nazwy', 'dno-trzon', 'komorka', 'Tablica przy komórce dokrewnej w gruczole', ZO, 0.63,
  'Skąd te litery: EC, G, D i inne', 'cellulae APUD (DNES)', 'APUD cells', '333',
  'W zwykłym mikroskopie prawie ich nie widać. Litera zwykle pochodzi od hormonu, jak G od gastryny, ale nie zawsze.',
  'Komórek dokrewnych w zwykłym preparacie świetlnym prawie się nie dostrzega. Pokazuje je mikroskop elektronowy, gdy tkankę potraktuje się solami chromu lub srebra; stąd nazwy: chromatofilne (EC, od enterochromaffin) i argentofilne, czyli srebrochłonne. Dziś wykrywa się je przeciwciałami (immunohistochemicznie) i na ogół oznacza pierwszą literą głównego hormonu. Nie każda litera do tego pasuje: EC to skrót od enterochromaffin, a komórki D wydzielają somatostatynę. Większość przetwarza aminy, więc mówi się też o komórkach APUD (pobieranie prekursorów amin i dekarboksylacja). Wszystkie należą do rozproszonego układu neuroendokrynnego, DNES.',
  'Po błysku „srebrnego reflektora” wybrane komórki ciemnieją jak po barwieniu solami srebra, resztę ledwie widać.')

# ================= CZĘŚĆ ODŹWIERNIKOWA =================
B('k-boch-odzwiernikowa', 'odzwiernik', 'sciana', 'Krótkie ramię żołądka ku odźwiernikowi', ZO, 0.72,
  'Część odźwiernikowa', 'pars pylorica ventriculi', 'Pyloric part', 'III 223–224',
  'Krótsze ramię żołądka od wcięcia kątowego biegnie ku górze i w prawo do odźwiernika.')

J('k-odzwiernik-lejek', 'odzwiernik', 'sciana', 'Lejek ku odźwiernikowi', ZO, 0.8,
  'Lejek przed odźwiernikiem', 'pars pylorica', 'Pyloric part', '326, 334',
  'Żołądek zwęża się w lejek prowadzący do jelita cienkiego. Tu błona śluzowa zajmuje się głównie śluzem.',
  'Część odźwiernikowa to lejkowaty obszar, który uchodzi do jelita cienkiego. Podobnie jak wpust jest przede wszystkim wytwórcą śluzu i ma z nim zbliżoną budowę histologiczną. Nie ma tu komórek, które produkowałyby kwas tak jak w dnie i trzonie. Idąc lejkiem, masz przed sobą zwieracz odźwiernika, a za nim dwunastnicę. Ściana wciąż ma cztery warstwy, ale na końcu okrężna warstwa mięśni będzie wyraźnie grubsza.',
  'Tunel w kształcie lejka, coraz węższy, o jaśniejszych, śluzowych ścianach; w oddali widać pierścień zwieracza.')

J('k-gruczoly-odzwiernikowe', 'odzwiernik', 'gruczol', 'Głębokie dołki w ścianie części odźwiernikowej', ZO, 0.83,
  'Gruczoły odźwiernikowe', 'glandulae pyloricae', '~Pyloric glands', '334–335',
  'Tu dołki są głębokie, a pod nimi krótkie, skręcone cewki. Wydzielają śluz i lizozym, nie kwas.',
  'W odźwierniku są gruczoły o długich, głębokich dołkach i krótkich, spiralnie zwiniętych, rozgałęzionych częściach wydzielniczych w blaszce właściwej. Nie mają komórek okładzinowych ani głównych; wydzielają głównie dużo śluzu oraz lizozym. Gdzieniegdzie leżą wśród nich komórki G. Gruczoły i dołki otacza tkanka łączna z naczyniami włosowatymi, limfatycznymi i tkanką limfatyczną MALT, a tuż pod nimi biegnie blaszka mięśniowa błony śluzowej. Gruczoły wpustowe są do nich bardzo podobne.',
  'Długie studnie dołków, niżej krótkie spirale z jasnych komórek śluzowych; śluz jak lina, po której można zjechać; pod spodem pas mięśni i grudki tkanki limfatycznej.',
  polacz=['k-dokrewne-g', 'k-gruczoly-wpustowe'])

J('k-dokrewne-typy', 'odzwiernik', 'komorka', 'Komórki dokrewne w gruczole odźwiernika', ZO, 0.84,
  'Zamknięte i otwarte komórki dokrewne', 'systema neuroendocrinum diffusum (DNES)', 'Diffuse neuroendocrine system', '333–334',
  'Dwa rodzaje: zamknięte chowają się pod sąsiadami, otwarte sięgają szczytem do światła i „kosztują”, co płynie.',
  'Komórki dokrewne przewodu pokarmowego należą do DNES. Są nie tylko w żołądku: w śluzówce jelit leżą komórki, które wydzielają wiele innych hormonów, zwykle peptydowych. Typ zamknięty ma wierzchołek przykryty przez sąsiadki. Typ otwarty sięga zwężonym szczytem do światła i ma tam chemoreceptory, które badają treść gruczołu lub jelita; takie komórki są w odźwierniku. Po pobudzeniu hormony uwalniane są parakrynnie, obok, albo dokrewnie, przez krew. Sterują ruchami przewodu, wydzielaniem enzymów, wody i elektrolitów oraz uczuciem sytości.',
  'Dwie sąsiadki: jedna schowana pod dachem sąsiednich komórek, druga z cienkim „peryskopem” do światła i lampką-czujnikiem, która zapala się, gdy płynie treść.',
  tab=[['Komórka', 'Gdzie', 'Hormon', 'Pobudza', 'Hamuje'],
       ['D', 'odźwiernik, dwunastnica, wyspy trzustkowe', 'somatostatyna', '', 'wydzielanie pobliskich komórek DNES'],
       ['EC', 'żołądek, jelito cienkie i grube', 'serotonina, substancja P', 'motorykę jelit', ''],
       ['G', 'odźwiernik', 'gastryna', 'wydzielanie HCl', ''],
       ['I', 'jelito cienkie', 'cholecystokinina (CCK)', 'enzymy trzustki, skurcz pęcherzyka', 'HCl'],
       ['K', 'dwunastnica, jelito czcze', 'GIP', 'wydzielanie insuliny', 'HCl'],
       ['L', 'jelito kręte i grube', 'GLP-1', 'wydzielanie insuliny', 'HCl, uczucie głodu'],
       ['L', 'jelito kręte i grube', 'peptyd YY', 'wchłanianie wody i elektrolitów w jelicie grubym', 'HCl'],
       ['Mo', 'jelito cienkie', 'motylina', 'motorykę jelit', ''],
       ['N', 'jelito kręte', 'neurotensyna', '', 'HCl'],
       ['S', 'jelito cienkie', 'sekretyna', 'wodę i HCO₃⁻ w trzustce i pęcherzyku', 'HCl, opróżnianie żołądka']])

J('k-dokrewne-g', 'odzwiernik', 'komorka', 'Pojedyncze komórki w gruczołach odźwiernika', ZO, 0.86,
  'Komórki G: gastryna', 'cellula G', 'G cell', '330, 333–335',
  'W odźwierniku komórki G dotykają światła gruczołu i oddają do krwi gastrynę, która pobudza kwas.',
  'Komórki G to komórki dokrewne typu otwartego w odźwierniku: ich szczyt dochodzi do światła gruczołu. Wytwarzają gastrynę i oddają ją do krwi. Zadanie gastryny to pobudzanie wydzielania kwasu solnego, więc sygnał z końcówki żołądka trafia do komórek okładzinowych w dnie i trzonie. Rozproszone są wśród komórek gruczołów odźwiernikowych, które same wydzielają śluz i lizozym. To dobry przykład, jak jedna komórka steruje inną.',
  'Zielonkawe komórki z wypustką jak peryskop; co chwilę wyrzucają kropki gastryny w dół, do czerwonego naczynia płynącego ku dnu żołądka.',
  polacz=['k-pobudzenie'])

J('k-dokrewne-d', 'odzwiernik', 'komorka', 'Gruczoły odźwiernika, obok komórek G', ZO, 0.88,
  'Komórki D: hamulec', 'cellula D', 'D cell', '334',
  'Komórki D wydzielają somatostatynę, która przycisza sąsiednie komórki dokrewne.',
  'Komórki D występują w odźwierniku, w dwunastnicy i w wyspach trzustkowych. Ich hormon, somatostatyna, działa hamująco: przytłumia wydzielanie innych komórek rozproszonego układu neuroendokrynnego, które leżą w pobliżu. To taki miejscowy hamulec dla sąsiadów. W odźwierniku obok komórek pobudzających kwas działają więc i takie, które przyciszają. Zapamiętaj trzy adresy: odźwiernik, dwunastnica i wyspy trzustki. Do trzustki można dojść później boczną drogą przez brodawkę dwunastnicy.',
  'Komórka z długimi, miękkimi „rękami” opartymi na sąsiadkach; po dotknięciu ich wydzieliny przygasają.')

J('k-zoladek-wrzody', 'odzwiernik', 'sciana', 'Odcinek przy odźwierniku', ZO, 0.9,
  'Wrzody: gdy osłona zawiedzie', 'ulcus pepticum', 'Peptic ulcer', '327',
  'Wrzód to bolesny ubytek śluzówki, który może sięgać głębiej. Może powstać od dolnego przełyku po jelito kręte.',
  'Wrzód to miejsce, w którym śluzówka żołądka lub dwunastnicy uległa zniszczeniu, czasem aż po dalsze piętra ściany. Taki ubytek boli. Owrzodzenia bywają w różnych miejscach, od dolnego przełyku do jelita krętego. Przyczyn jest kilka: zakażenie bakterią Helicobacter pylori, niesterydowe leki przeciwzapalne, nadprodukcja kwasu solnego lub pepsyny, a także zbyt słaba osłona, gdy śluzu i jonów HCO₃⁻ powstaje lub wydostaje się za mało. Widać tu dwie strony: nadmiar tego, co trawi, i niedobór tego, co chroni.',
  'Płytki, zaróżowiony krater w śluzówce, z przerwaną warstwą śluzu; obok maleńkie pałeczki bakterii; żadnej krwi.',
  klin='Wrzody: H. pylori, NLPZ, nadmiar HCl lub pepsyny, za mało śluzu i HCO₃⁻.')

J('k-zoladek-podsluzowka', 'dno-trzon', 'warstwa', 'Pod blaszką mięśniową: błona podśluzowa', ZO, 0.56,
  'Błona podśluzowa żołądka', 'tela submucosa', 'Submucosa of stomach', '329, 334',
  'Luźna tkanka łączna z dużymi naczyniami i mnóstwem komórek obronnych: limfocytów, makrofagów i komórek tucznych.',
  'Pod śluzówką, w każdej części żołądka, rozciąga się tkanka łączna, przede wszystkim luźna. Biegną przez nią grube naczynia: krwionośne i limfatyczne. Mieszka tu też mnóstwo komórek obronnych, wśród nich limfocyty, makrofagi oraz komórki tuczne. Stąd do blaszki właściwej wchodzą cieńsze naczynia. Razem z błoną śluzową tworzy fałdy widoczne w pustym żołądku. Przeciskając się przez nią, zobaczysz jasną, przestronną przestrzeń z szerokimi tunelami naczyń i wędrującymi komórkami obronnymi.',
  'Przestronna jasna komora z luźnych włókien, szerokie naczynia jak tunele; krążące limfocyty, makrofag chwytający drobinkę, ziarniste komórki tuczne.')

J('k-zoladek-sploty', 'dno-trzon', 'warstwa', 'Ściana od błony podśluzowej po mięśniową', ZO, 0.57,
  'Naczynia i sploty nerwowe', 'plexus nervosus submucosus; plexus nervosus myentericus', '~Submucosal and myenteric plexuses', '328',
  'W ścianie żołądka wiją się naczynia i dwa piętra splotów nerwowych: podśluzowy i mięśniowy.',
  'W błonie podśluzowej biegną tętnice i żyły, a ich cienkie odgałęzienia wchodzą wraz z naczyniami limfatycznymi do blaszki właściwej. Są też dwa piętra splotów nerwowych: splot błony podśluzowej oraz splot błony mięśniowej, ułożony między warstwą okrężną i podłużną. To sieci nerwowe wbudowane w samą ścianę. Przechodząc przez nią, zobaczysz żółtawe węzełki połączone cienkimi nitkami tuż obok czerwonych i niebieskich rurek naczyń.',
  'Żółte węzełki połączone nitkami: między warstwą okrężną i podłużną oraz w podśluzówce; obok czerwone tętnice, niebieskie żyły i blade naczynia limfatyczne.')

J('k-zoladek-miesniowka', 'dno-trzon', 'warstwa', 'Błona mięśniowa: trzy piętra włókien', ZO, 0.57,
  'Trzy warstwy mięśni mieszają', 'tunica muscularis', '~Muscular layer of stomach', '328, 334',
  'Trzy warstwy mięśni gładkich, ukośna, okrężna i podłużna, rytmicznie ugniatają zawartość żołądka.',
  'Błona mięśniowa żołądka ma aż trzy warstwy mięśni gładkich, słabo od siebie oddzielone. Od zewnątrz to warstwa podłużna, pośrodku okrężna, a najbliżej wnętrza ukośna. Ich rytmiczne skurcze dokładnie mieszają pokarm, który dotarł już wstępnie przygotowany z jamy ustnej, ze śluzem, kwasem solnym i enzymami oddawanymi przez błonę śluzową. Dlatego przechodząc przez tę warstwę, zobaczysz włókna biegnące w trzech kierunkach, które kolejno się zaciskają.',
  'Trzy piętra włókien o różnych kierunkach i odcieniach: ukośne, okrężne, podłużne; kurczą się kolejno, a cała komora ugniata i faluje.')

J('k-zoladek-miesniaki', 'dno-trzon', 'warstwa', 'Wśród włókien mięśniowych ściany', ZO, 0.58,
  'Mięśniaki gładkokomórkowe', 'leiomyoma', 'Leiomyoma', '335',
  'W mięśniówce mogą rosnąć łagodne guzy z komórek mięśni gładkich. To najczęstsze guzy nowotworowe żołądka i jelita cienkiego.',
  'Mięśniaki gładkokomórkowe, czyli leiomyoma, to łagodne nowotwory wywodzące się z komórek mięśni gładkich. Żaden inny guz nowotworowy nie zdarza się w żołądku i jelicie cienkim tak często. Potrafią osiągać duże rozmiary. Dane z sekcji zwłok sugerują, że w błonie mięśniowej żołądka może je mieć nawet co druga osoba po pięćdziesiątym roku życia. Wśród gładkich włókien może więc trafić się taki zaokrąglony guzek.',
  'Gładka, jaśniejsza kulista grudka wśród włókien mięśniówki, bez dramatyzmu.',
  klin='Mięśniaki (leiomyoma): łagodne, najczęstsze guzy żołądka i jelita cienkiego; po 50. roku życia mogą być nawet u połowy osób.')

J('k-zoladek-surowicza', 'dno-trzon', 'warstwa', 'Najdalszy punkt w głąb ściany', ZO, 0.59,
  'Błona surowicza: koniec ściany', 'tunica serosa', 'Serosa', '328–329, 334',
  'Cienka błona surowicza to ostatnia warstwa. Dalej ściana żołądka się kończy.',
  'Z zewnątrz żołądek pokrywa cienka błona surowicza. Idąc od światła, minąłeś błonę śluzową z nabłonkiem i gruczołami, błonę podśluzową i trzy warstwy mięśniówki, a teraz stajesz pod ostatnią okładziną. Jest dużo cieńsza od mięśniówki, która została za tobą: to tylko delikatna powłoka. Przeszedłeś więc całą ścianę żołądka. Żeby wrócić do światła żołądka, cofnij się przez te same warstwy w odwrotnej kolejności.',
  'Cienka, napięta, lśniąca błona jak kopuła nad głową; tuż pod nią podłużne włókna mięśniówki.')

J('k-odzwiernik-zwieracz', 'odzwiernik', 'zwieracz', 'Brama na końcu żołądka', ZO, 0.98,
  'Zwieracz odźwiernika', 'musculus sphincter pylori', 'Pyloric sphincter', '334',
  'Środkowa, okrężna warstwa mięśni grubieje tu w potężny pierścień: to brama do dwunastnicy.',
  'Na samym końcu żołądka środkowa, okrężna warstwa mięśniówki mocno się rozrasta i powstaje z niej zwieracz odźwiernika. Ten gruby pierścień gładkich włókien obejmuje wylot żołądka jak obręcz. Za nim zaczyna się jelito cienkie, gdzie trawienie dobiega końca, a błona śluzowa wygląda już zupełnie inaczej niż w żołądku, bo pokrywają ją kosmki. Ustaw się przed pierścieniem i wybierz moment otwarcia, żeby przecisnąć się dalej.',
  'Gruby, miękki pierścień mięśni zaciska się i rozluźnia w rytm; otwiera się na chwilę (trafić w moment), za nim porcja treści i pierwsze kosmki dwunastnicy.')

B('k-boch-odzwiernik', 'odzwiernik', 'zwieracz', 'Otwór końcowy żołądka', ZO, 1.0,
  'Odźwiernik', 'pylorus', 'Pylorus', 'III 224, 228',
  'Otwór końcowy żołądka, w leżeniu na plecach po prawej stronie kręgu L1; przejście w dwunastnicę.')

# ================= JELITO: komórki dokrewne z tabeli 15-1 =================
J('k-dokrewne-is', 'dwunastnica', 'komorka', 'Ściana dwunastnicy, przy krypcie', DW, 0.2,
  'Komórki I i S: hamulec dla żołądka', 'cellula I; cellula S', 'I cell and S cell', '334',
  'Komórki I i S jelita cienkiego wysyłają CCK i sekretynę: uruchamiają trzustkę i pęcherzyk, a żołądek hamują.',
  'W jelicie cienkim leżą dwa rodzaje komórek dokrewnych, które działają w porozumieniu z trzustką. Komórki I wydzielają cholecystokininę (CCK). Pobudza ona trzustkę do oddawania enzymów i wywołuje skurcz pęcherzyka żółciowego, a jednocześnie hamuje wydzielanie kwasu solnego. To przykład rozmowy między jelitem a narządami trawienia. Komórki S wydzielają sekretynę: nakłania trzustkę i pęcherzyk żółciowy do oddawania wody i wodorowęglanów, hamuje kwas i opóźnia opróżnianie żołądka.',
  'Nad powierzchnią jelita dwie małe komórki wypuszczają dwa rodzaje kropek: jedne płyną bocznym korytarzem do trzustki, drugie cofają się ku żołądkowi, którego fale zwalniają.')

J('k-dokrewne-kmo', 'czcze', 'komorka', 'Ściana jelita czczego, przy kosmkach', CZ, 0.2,
  'Komórki K i Mo', 'cellula K; cellula Mo', 'K cell and Mo cell', '334',
  'Komórki K wysyłają GIP i pobudzają insulinę, a komórki Mo wydają motylinę, która rozkręca ruchy jelit.',
  'Komórki K występują w dwunastnicy i jelicie czczym. Wydzielają GIP: pobudza on wydzielanie insuliny i hamuje kwas w żołądku. Skrót pochodzi od dawnej nazwy gastric inhibitory polypeptide; dziś mówi się raczej o glukozozależnym polipeptydzie insulinotropowym, bo jego główne działanie to zachęcanie komórek β wysp trzustkowych do oddawania insuliny. Komórki Mo leżą w jelicie cienkim, wytwarzają motylinę i nasilają motorykę jelit.',
  'Dwie małe komórki przy kosmkach: jedna wysyła sygnał ku trzustce, po drugiej fala robaczkowa przyspiesza.')

J('k-dokrewne-ln', 'krete', 'komorka', 'Ściana jelita krętego', KR, 0.6,
  'Komórki L i N', 'cellula L; cellula N', 'L cell and N cell', '334',
  'Komórki L i N z dalszych części jelit hamują kwas w żołądku. GLP-1 z komórek L pobudza też wydzielanie insuliny i tłumi głód.',
  'Komórki L znajdują się w jelicie krętym i grubym i wytwarzają dwa hormony. GLP-1, czyli glukagonopodobny peptyd 1, pobudza wydzielanie insuliny, a hamuje kwas solny i poczucie głodu. Peptyd YY pomaga jelitu grubemu wciągać wodę i elektrolity i również tłumi kwas. Komórki N, typowe dla jelita krętego, wydzielają neurotensynę, która hamuje wydzielanie kwasu solnego. Sygnał płynie z daleka, aż do żołądka.',
  'Rzadkie komórki przy kosmkach; ich kropki płyną „pod prąd” ku żołądkowi, a kwaśne jezioro blednie.')
