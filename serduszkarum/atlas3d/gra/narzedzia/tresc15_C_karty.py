# -*- coding: utf-8 -*-
# Karty części C (jelito cienkie). J = Junqueira, B = Bochenek (tylko tabliczki miejsc).
K = []
DW, CZ, KR = 'p-dwunastnica', 'p-jelito-czcze', 'p-jelito-krete'


def J(id_, kraina, typ, opis, tor, s, t, la, en, kr, wi, str_, swiat=None, **reszta):
    k = dict(id=id_, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=opis, tor=tor, s=s),
             t=t, la=la, en=en, kr=kr, wi=wi)
    k.update(reszta)
    k['str'] = str_
    if swiat:
        k['swiat'] = swiat
    K.append(k)


def B(id_, kraina, typ, opis, tor, s, t, la, en, kr, str_):
    K.append(dict(id=id_, zr='B', kraina=kraina, miejsce=dict(typ=typ, opis=opis, tor=tor, s=s),
                  t=t, la=la, en=en, kr=kr, str=str_))


# ---------------------------------------------------------------- DWUNASTNICA
B('k-boch-jc-opuszka', 'dwunastnica', 'sciana', 'Pierwsze rozszerzenie za odźwiernikiem', DW, 0.06,
  'Opuszka dwunastnicy', 'bulbus duodeni (pars superior)', 'Superior part of duodenum (duodenal bulb)',
  'Najkrótsza i najszersza część dwunastnicy, 4–5 cm, tuż za odźwiernikiem.', 'III 247')

J('k-jc-meta', 'dwunastnica', 'wejscie', 'Tuż za odźwiernikiem, tam gdzie zaczyna się jelito cienkie', DW, 0.02,
  'Jelito cienkie: meta trawienia', 'intestinum tenue', 'Small intestine',
  'Tu trawienie dobiega końca, a nabłonek przejmuje to, co z niego zostało: składniki odżywcze. Przed tobą około pięciu metrów rury.',
  'Jelito cienkie ma mniej więcej pięć metrów i robi dwie rzeczy: kończy trawienie pokarmu oraz wchłania jego produkty przez nabłonek wyściełający światło. Dzieli się na trzy części: najpierw dwunastnicę, potem jelito czcze i na końcu jelito kręte. Pod mikroskopem są do siebie w dużej mierze podobne, dlatego ich budowę poznaje się razem, a różnice wychodzą po drodze. Dwunastnica ma własne gruczoły w głębi ściany, a w jelicie krętym jest szczególnie dużo tkanki limfatycznej. Przed tobą fałdy, kosmki, krypty i kolejne warstwy ściany.',
  '334–335',
  swiat='Za odźwiernikiem światło się zwęża i jaśnieje, gładka śluzówka żołądka ustępuje aksamitnej powierzchni porośniętej kosmkami; w oddali kolejne zakręty rury giną we mgiełce.',
  polacz=['k-jc-kosmki'])

J('k-jc-brunner', 'dwunastnica', 'gruczol', 'Przewód w ścianie dwunastnicy, prowadzący w dół do płacików pod blaszką mięśniową', DW, 0.09,
  'Gruczoły Brunnera w głębi ściany', 'glandulae duodenales (Brunneri)', 'Duodenal glands',
  'Zejdź wąskim przewodem w głąb ściany. Rozgałęzione cewki śluzowe zebrane w płaciki to gruczoły dwunastnicze, wizytówka początku jelita.',
  'W bliższej części dwunastnicy, w błonie śluzowej i podśluzowej, siedzą wielkie grona śluzowych cewek o rozgałęzionym układzie. Nazywamy je gruczołami dwunastniczymi albo gruczołami Brunnera. Układają się w liczne płaciki, które zajmują sporą część błony podśluzowej, a niektóre sięgają ponad blaszkę mięśniową aż do błony śluzowej. Z płacików wychodzą liczne drobne przewody. Przecinają blaszkę właściwą i otwierają się w okolicy małych krypt jelitowych, do światła jelita. Na preparacie poznasz je po gronach jasnych, śluzowych cewek pod krótkimi kryptami, po drugiej stronie cienkiej warstwy mięśniowej.',
  '340, 342',
  swiat='Korytarz-przewód schodzi przez cienką warstwę włókien mięśniowych; za nią otwierają się zaokrąglone groty z jasnych, pękatych komórek śluzowych pogrupowane w płaciki; śluz sączy się ze ścian i płynie przewodami w górę. Powrót „wypłynięciem” z wydzieliną.',
  polacz=['k-jc-brunner-sluz'])

J('k-jc-brunner-sluz', 'dwunastnica', 'sciana', 'Strumienie śluzu przy ujściach przewodów, naprzeciw fali z żołądka', DW, 0.13,
  'Zasadowa tarcza dwunastnicy', '', '~Alkaline mucus of duodenal glands',
  'Ten śluz jest wyraźnie zasadowy, pH 8,1–9,3. Gasi kwaśną treść z żołądka, zanim zdąży uszkodzić ścianę.',
  'Przez odźwiernik wpada do dwunastnicy porcja kwaśnej treści z żołądka. Śluz gruczołów Brunnera ma odczyn zasadowy, od 8,1 do 9,3, więc ją zobojętnia. Daje to dwie korzyści. Po pierwsze, błona śluzowa nie cierpi od kwasu. Po drugie, w świetle jelita ustala się takie pH, przy którym dobrze pracują enzymy trzustki. Gruczoły te nie pilnują ściany same: nawilżanie i ochronę dają też komórki kubkowe w nabłonku, więc śluz z głębi tylko ich uzupełnia. Cała ta praca dzieje się dokładnie tam, gdzie kwas dociera najpierw.',
  '342',
  swiat='Od odźwiernika co jakiś czas wpływa żółtawa, „kwaśna” fala; z ujść przewodów w ścianie biją mleczne, błękitnawe strugi śluzu i tam, gdzie się spotykają, barwa fali łagodnieje (animacja zobojętniania). Maskotka może przeskakiwać z jednej strugi w drugą.',
  polacz=['k-jc-brunner', 'k-jc-kubkowe'])

J('k-jc-kosmki', 'dwunastnica', 'sciana', 'Pierwszy gęsty las kosmków w dwunastnicy', DW, 0.17,
  'Las kosmków', 'villi intestinales', 'Intestinal villi',
  'Całą ścianę porasta gęsty las wypustek o długości 0,5–1,5 mm, palczastych lub liściastych. To kosmki: błona śluzowa wyciągnięta w stronę światła.',
  'Od wewnątrz jelito cienkie wygląda jak aksamit, bo śluzówkę wszędzie obsiadają kosmki: sterczące ku światłu wypustki o długości od pół milimetra do półtora milimetra. Bywają palczaste, bywają szerokie i podobne do liści. Z wierzchu kryje je nabłonek jednowarstwowy walcowaty: głównie enterocyty, komórki wchłaniające, a między nimi rozrzucone komórki kubkowe. W środku biegnie rdzeń z tkanki łącznej z naczyniami. Między sąsiednimi kosmkami otwierają się małe wejścia do krypt, a ich nabłonek płynnie przechodzi w nabłonek kosmka. Na fałdach las rośnie równie gęsto jak w dolinach.',
  '335–337',
  swiat='Gęsty, miękko kołyszący się las palczastych i listkowatych wypustek wokół całego światła, także nad głową; z bliska widać pojedyncze komórki nabłonka i ciemniejsze otwory krypt między nasadami.',
  polacz=['k-jc-rdzen', 'k-jc-enterocyt', 'k-jc-krypty'])

B('k-boch-jc-zgiecie-gorne', 'dwunastnica', 'sciana', 'Zakręt po opuszce', DW, 0.215,
  'Zgięcie dwunastnicy górne', 'flexura duodeni superior', 'Superior duodenal flexure',
  'Tu część górna skręca w dół i przechodzi w część zstępującą.', 'III 247')

J('k-jc-faldy', 'dwunastnica', 'sciana', 'Pierwsze wysokie fałdy okrężne w poprzek drogi', DW, 0.25,
  'Fałdy okrężne: stałe progi', 'plicae circulares (Kerckringi)', 'Circular folds',
  'Przed tobą stałe fałdy, okrężne lub półkoliste. Nie znikną jak fałdy żołądka: tworzy je błona śluzowa razem z podśluzową.',
  'Wyściółka jelita cienkiego układa się w długi szereg stałych fałdów. Niektóre obiegają światło dookoła, inne tylko w części, a bywają też spiralne. Każdy fałd to wypuklenie dwóch wewnętrznych warstw ściany, błony śluzowej i podśluzowej. Pozostałe dwie warstwy, mięśniowa i surowicza, przebiegają pod spodem gładko. Najlepiej rozwinięte fałdy są w jelicie czczym. Same pokrywa gęsty las kosmków, więc powierzchnia rośnie piętrowo. Licząc od światła, ściana ma cztery warstwy: błonę śluzową, podśluzową, mięśniową z pasmami okrężnymi bliżej światła i podłużnymi na zewnątrz, oraz surowiczą.',
  '335–337',
  swiat='Wysokie, stałe grzbiety w poprzek drogi, miejscami półkoliste lub spiralne, gęsto porośnięte kosmkami; maskotka wspina się po zboczu albo przeskakuje; fałdy nie rozprostowują się, gdy przychodzi fala.',
  polacz=['k-jc-powierzchnia', 'k-jc-kosmki'])

B('k-boch-jc-zstepujaca', 'dwunastnica', 'sciana', 'Długi odcinek schodzący w dół', DW, 0.30,
  'Część zstępująca', 'pars descendens duodeni', 'Descending part of duodenum',
  'Schodzi 8–10 cm po prawej stronie kręgosłupa, do dolnej części głowy trzustki.', 'III 247–248')

B('k-boch-jc-brodawka-mniejsza', 'dwunastnica', 'wejscie', 'Mała brodawka wyżej i nieco ku przodowi od większej', DW, 0.295,
  'Brodawka mniejsza dwunastnicy', 'papilla duodeni minor (Santorini)', 'Minor duodenal papilla',
  'Obecna bardzo często, 2–3 cm powyżej brodawki większej i nieco do przodu; uchodzi na niej przewód trzustkowy dodatkowy.', 'III 252')

J('k-jc-dokrewne', 'dwunastnica', 'komorka', 'Nabłonek przy kosmku, między enterocytami', DW, 0.34,
  'Komórki-degustatorki', 'cellulae enteroendocrinae', 'Enteroendocrine cells',
  'Między enterocytami stoją komórki-degustatorki. Wiele z nich wąskim szczytem sięga światła i sprawdza, co płynie, na przykład ile jest cukru.',
  'Wzdłuż całego jelita cienkiego, raz częściej, raz rzadziej, w nabłonku siedzą komórki enteroendokrynowe, które wytwarzają hormony peptydowe. Wiele z nich należy do typu otwartego: ich zwężony szczyt dochodzi do światła i ma tam mikrokosmki z receptorami chemicznymi, jakich używają kubki smakowe. Dzięki temu czujnikowi komórka mierzy stężenie składników pokarmu, na przykład cukrów, i odpowiednio dawkuje hormon z części podstawnej. Przy tej części leżą gęste ziarna wydzielnicze. W zwykłym preparacie trudno je odróżnić od sąsiadek, za to w mikroskopie elektronowym widać je wyraźnie, choćby w dwunastnicy.',
  '338, 341',
  swiat='Komórka w kształcie gruszki między wysokimi enterocytami: cienka szyjka z pęczkiem mikrokosmków sięga światła i „smakuje” płynące drobinki; gdy mija ją słodka porcja, szczyt się rozświetla, a ciemne ziarenka przy podstawie ruszają ku ujściu.',
  polacz=['k-dokrewne-typy', 'k-dokrewne-is', 'k-jc-dokrewne-sygnal'])

J('k-jc-dokrewne-sygnal', 'dwunastnica', 'komorka', 'Podstawa tej samej komórki, przy naczyniu i nerwie', DW, 0.38,
  'Hormony lecą dalej', '', '~Endocrine and paracrine signalling',
  'Sygnał wychodzi spodem komórki. Jedne cząsteczki ruszają z krwią, inne działają na sąsiadów: nerwy, mięśnie i komórki obok. Są też peptydy sytości.',
  'Gdy składniki pokarmu pobudzą komórkę dokrewną, z jej błony podstawno-bocznej uwalniają się peptydy, także te, które dają uczucie sytości. Rozchodzą się w płynie między komórkami i mogą pójść dwiema drogami. Pierwsza, dokrewna: do naczyń włosowatych i dalej z krwią. Druga, parakrynna: do receptorów tuż obok, na zakończeniach nerwów, komórkach mięśni gładkich albo innych komórkach. Hormony różnych komórek działają w porozumieniu. Sterują ruchami jelit, wydzielaniem enzymów trawiennych, kwasu solnego, żółci i innych składników, a w mózgu wywołują wrażenie sytości.',
  '338, 341',
  swiat='Od podstawy komórki odrywają się świecące kropki: część wnika do pętli naczynia włosowatego i odpływa, część muska sąsiedni nerw i pasmo mięśnia, które na chwilę się kurczy.',
  polacz=['k-jc-dokrewne', 'k-dokrewne-typy'])

B('k-boch-jc-brodawka-wieksza', 'dwunastnica', 'wejscie', 'Stożkowata brodawka na ścianie części zstępującej', DW, 0.42,
  'Brodawka większa dwunastnicy', 'papilla duodeni major (Vateri)', 'Major duodenal papilla',
  'Ok. 10–12 cm od odźwiernika; zazwyczaj uchodzą na niej przewód żółciowy wspólny i przewód trzustkowy.', 'III 251–252')

B('k-boch-jc-zgiecie-dolne', 'dwunastnica', 'sciana', 'Dolny zakręt dwunastnicy', DW, 0.51,
  'Zgięcie dwunastnicy dolne', 'flexura duodeni inferior', 'Inferior duodenal flexure',
  'Tu część zstępująca skręca w dolną, mniej więcej na wysokości 3. kręgu lędźwiowego.', 'III 247–248')

B('k-boch-jc-pozioma', 'dwunastnica', 'sciana', 'Odcinek biegnący w poprzek', DW, 0.66,
  'Część pozioma', 'pars horizontalis duodeni', 'Horizontal part of duodenum',
  'Ok. 6 cm; krzyżuje kręgosłup od prawej ku lewej i sięga do naczyń krezkowych górnych.', 'III 247')

B('k-boch-jc-wstepujaca', 'dwunastnica', 'sciana', 'Końcowy odcinek pod górę', DW, 0.86,
  'Część wstępująca', 'pars ascendens duodeni', 'Ascending part of duodenum',
  'Wznosi się od naczyń krezkowych górnych do zgięcia dwunastniczo-czczego.', 'III 247')

B('k-boch-jc-zgiecie-czcze', 'dwunastnica', 'sciana', 'Ostry zakręt na końcu dwunastnicy', DW, 1.0,
  'Zgięcie dwunastniczo-czcze', 'flexura duodenojejunalis', 'Duodenojejunal flexure',
  'Po lewej stronie 2. kręgu lędźwiowego dwunastnica ostrym zakrętem przechodzi w jelito czcze.', 'III 247')

# ---------------------------------------------------------------- JELITO CZCZE
B('k-boch-jc-czcze', 'czcze', 'sciana', 'Początek jelita czczego', CZ, 0.02,
  'Jelito czcze', 'intestinum jejunum', 'Jejunum',
  'Górne dwie piąte jelita zawieszonego na krezce; pętle głównie po lewej stronie i w górnej części okolicy pępkowej.', 'III 253, 255')

J('k-jc-powierzchnia', 'czcze', 'sciana', 'Punkt widokowy: fałdy, na nich kosmki, a na nich mikrokosmki', CZ, 0.05,
  'Trzy piętra powierzchni', '', '~Absorptive surface',
  'Fałdy mnożą powierzchnię przez 3, kosmki przez 10, mikrokosmki przez 20. Razem ponad 200 metrów kwadratowych miejsca do wchłaniania.',
  'Jelito cienkie jest wyspecjalizowane we wchłanianiu, a podstawą tej umiejętności jest ogromna powierzchnia styku z treścią. Budują ją trzy kolejne poziomy pofałdowania. Najpierw fałdy okrężne, które zwiększają powierzchnię trzykrotnie, a najlepiej rozwinięte są właśnie w jelicie czczym, w którym teraz jesteś. Na fałdach stoją kosmki, dające jeszcze dziesięć razy więcej. Na komórkach kosmka tkwią mikrokosmki, które dokładają kolejne dwadzieścia razy. W sumie podręcznik podaje ponad 200 metrów kwadratowych powierzchni wchłaniającej, upakowanej w jednej rurze. Żadna z tych warstw nie jest ozdobą.',
  '336–337',
  swiat='Widok z dna doliny na fałdy porośnięte kosmkami, a przy jednym z nich powiększenie szczotki mikrokosmków; trzy poziomy można obejść po kolei.',
  tab=[['Piętro', 'Ile razy więcej'], ['fałdy okrężne', '3×'], ['kosmki', '10×'], ['mikrokosmki', '20×'], ['razem', 'ponad 200 m²']],
  polacz=['k-jc-faldy', 'k-jc-mikrokosmki'])

J('k-jc-rdzen', 'czcze', 'zachylek', 'Szczelina w nabłonku kosmka, przez którą można wcisnąć się do rdzenia', CZ, 0.09,
  'Do środka kosmka', '', '~Core of the villus',
  'Przeciskasz się między komórkami do rdzenia kosmka. To luźna tkanka łączna, przedłużenie blaszki właściwej, ze ślepą rurką chłonną pośrodku.',
  'Pod nabłonkiem każdego kosmka leży rdzeń z luźnej tkanki łącznej, czyli ta sama blaszka właściwa, która leży niżej, tylko wyciągnięta ku górze. Mieszkają w niej fibroblasty, pojedyncze włókna mięśni gładkich, limfocyty i komórki plazmatyczne. Przechodzą przez nią naczynia włosowate z okienkami w ścianie, przez które łatwo przenikają cząsteczki. Środkiem biegnie włosowate naczynie limfatyczne, zwane po angielsku lacteal, a także większe naczynia krwionośne kosmka. To bardzo ciasne wnętrze, więc poruszaj się powoli i nie przestrasz mieszkańców.',
  '335–336',
  swiat='Miękkie, pastelowe wnętrze palca, zamknięte dookoła: sieć włókien, gwiaździste fibroblasty, okrągłe limfocyty i pękate komórki plazmatyczne, czerwone pętle kapilar z okienkami, pośrodku szeroka jasna rurka chłonna ze ślepym końcem przy szczycie.',
  polacz=['k-jc-kosmek-naczynia', 'k-jc-kosmek-miesnie'])

J('k-jc-kosmek-naczynia', 'czcze', 'warstwa', 'Wnętrze rdzenia kosmka, od nasady do szczytu', CZ, 0.12,
  'Krążenie w jednym kosmku', '', '~Microcirculation of the villus',
  'Tętniczka wspina się w górę, rozpada na kapilary tuż pod nabłonkiem, a krew wraca żyłką. Pośrodku biegnie naczynie chłonne.',
  'Każdy kosmek ma własne mikrokrążenie. Od dołu wchodzi tętniczka, która rozpada się na gęstą sieć naczyń włosowatych tuż pod nabłonkiem, a krew odpływa żyłką. Dzięki temu komórki wchłaniające mają naczynia o krok od swoich podstaw. Naczynie chłonne, czyli lacteal, stoi osobno w samym środku rdzenia i łączy się z siecią naczyń chłonnych w głębi ściany, która opływa też grudki chłonne. Pod blaszką mięśniową kosmek podłącza się do większej tętniczki, żyłki i naczynia limfatycznego. Tą dwutorową siecią odpływają potem cukry i aminokwasy (krew) oraz tłuszcze (głównie chłonka).',
  '335–341',
  swiat='Pulsujące czerwone i niebieskie pętle wokół ścian; drobinki płyną tętniczką w górę i żyłką w dół; środkowa jasna rurka chłonna powoli unosi krople tłuszczu; u nasady sieć schodzi przez cienką warstwę mięśniową do większych naczyń.',
  polacz=['k-jc-chylomikrony', 'k-jc-cukry-bialka'])

J('k-jc-kosmek-miesnie', 'czcze', 'warstwa', 'Pasma mięśni w rdzeniu kosmka i pod jego nasadą', CZ, 0.15,
  'Kosmki, które pompują', 'lamina muscularis mucosae', '~Smooth muscle of the villus',
  'Kosmki nie stoją bez ruchu. Pasma mięśni z blaszki mięśniowej poruszają nimi rytmicznie, a miejscami poruszają też fałdami okrężnymi.',
  'W rdzeniu kosmka biegną włókna mięśni gładkich, które odchodzą od blaszki mięśniowej błony śluzowej. Ich skurcze wprawiają kosmki w rytmiczne ruchy, dzięki którym wchłanianie jest wydajniejsze. Ta sama mięśniówka błony śluzowej wywołuje też drobne, miejscowe ruchy fałdów okrężnych. Działają one jak pompa dla chłonki: pomagają przesunąć ją z włosowatych naczyń limfatycznych w kosmkach do większych naczyń błony podśluzowej i krezki jelita. Do kosmków docierają również włókna nerwowe.',
  '340–341',
  swiat='Cały dywan kosmków pulsuje w równym rytmie, kosmki skracają się i wydłużają, co jakiś czas cały fałd lekko się marszczy; zabawa: skakać z kosmka na kosmek w rytmie, bo kurczący się kosmek podrzuca maskotkę; w rdzeniu widać kurczące się pasma i przepychaną w dół chłonkę.',
  polacz=['k-jc-kosmek-naczynia', 'k-jc-blaszka'])

J('k-jc-blaszka', 'czcze', 'warstwa', 'Zejście pod nabłonek między kryptami', CZ, 0.18,
  'Blaszka właściwa: pełna życia', 'lamina propria mucosae', 'Lamina propria',
  'Pod nabłonkiem rozciąga się luźna tkanka łączna z gęstą siecią naczyń krwionośnych i chłonnych, nerwami, mięśniami i rozproszoną tkanką limfatyczną.',
  'Blaszka właściwa to luźna tkanka łączna tuż pod nabłonkiem, obecna wzdłuż całego jelita cienkiego. Nie jest tylko rusztowaniem: przecina ją rozbudowana sieć naczyń krwionośnych i chłonnych, włókna nerwowe i komórki mięśni gładkich, a do tego rozproszona tkanka limfatyczna. Ta tkanka łączna sięga w głąb każdego kosmka i ciągnie ze sobą drobne naczynia i nerwy. Pod nią leży cienka blaszka mięśniowa błony śluzowej, z której do kosmków odchodzą włókna. Przeciśnij się przez nią, a trafisz do warstwy z większymi naczyniami.',
  '340',
  swiat='Rozległe, miękkie wnętrze z włóknami dookoła: pętle drobnych naczyń, cienkie żółte nici nerwów, rozrzucone okrągłe limfocyty; niżej cienka taśma mięśni (blaszka mięśniowa), przez którą trzeba się przecisnąć.',
  polacz=['k-jc-podsluzowa', 'k-jc-kosmek-miesnie'])

J('k-jc-enterocyt', 'czcze', 'komorka', 'Ściana kosmka: rząd wysokich komórek wchłaniających', CZ, 0.21,
  'Enterocyt: główny wchłaniacz', 'enterocytus', 'Enterocyte',
  'Wysoki walec z owalnym jądrem przy podstawie i szczoteczką na górze. To enterocyt, komórka wchłaniająca: takimi komórkami wyłożony jest kosmek.',
  'Enterocyty to wysokie komórki walcowate, które tworzą większość nabłonka kosmków. Jądro mają owalne, położone blisko podstawy, więc cała górna część komórki jest wolna na przyjmowanie pokarmu. Na szczycie widać uporządkowany pasek, czyli rąbek prążkowany, nazywany też szczoteczkowym. Pod szczytem sąsiednie komórki są ze sobą połączone, więc treść nie przelatuje swobodnie między nimi. W mikroskopie elektronowym widać w nich gęsto upakowane mitochondria, które dostarczają energii dla wytężonej pracy. Na preparacie zdradza je równy rząd jąder przy podstawie i cienki pasek na powierzchni.',
  '335–338',
  swiat='Rząd wysokich, półprzezroczystych kolumn z owalnym jądrem na dole i szczoteczką na górze, sąsiednie spięte tuż pod szczytem jak pierścieniem; w środku liczne podłużne mitochondria świecą delikatnie.',
  polacz=['k-jc-mikrokosmki', 'k-jc-cukry-bialka'])

J('k-jc-mikrokosmki', 'czcze', 'komorka', 'Szczyt enterocytu: łąka mikrokosmków pod łapkami', CZ, 0.24,
  'Szczotka mikrokosmków', 'microvilli (limbus striatus)', 'Microvilli (brush border)',
  'Pod łapkami szczotka: tysiące mikrokosmków na każdej komórce, powleczonych glikokaliksem. Przez tę warstwę pokarm wnika do środka.',
  'Prążkowany pasek widoczny w mikroskopie świetlnym w elektronowym okazuje się gęstym lasem mikrokosmków. Każdy to walcowata wypustka błony komórkowej i cytoplazmy, wysoka na około 1 mikrometr i gruba na 0,1 mikrometra, z filamentami aktynowymi w środku. Na jednym enterocycie tkwi ich średnio trzy tysiące, a na milimetrze kwadratowym błony śluzowej około 200 milionów. Z wierzchu otula je glikokaliks, powłoka glikoproteinowa, przez którą komórki pobierają składniki odżywcze. Jeśli kosmki to las, mikrokosmki są jak gęsta sierść na każdym drzewie.',
  '336–338',
  swiat='Pod stopami gęsta, miękka szczoteczka równych pałeczek (rysowana instancjami, dużo mniejsza od maskotki), otulona delikatną puchatą mgiełką glikokaliksu; pałeczki uginają się pod łapkami i wstają z powrotem.',
  polacz=['k-jc-enterocyt', 'k-jc-powierzchnia'])

J('k-jc-kubkowe', 'czcze', 'komorka', 'Pękata komórka między enterocytami na zboczu kosmka', CZ, 0.27,
  'Komórki kubkowe: fontanny śluzu', 'exocrinocytus caliciformis', 'Goblet cell',
  'Pękata jak kielich komórka między enterocytami. Wyrzuca mucyny, które w świetle jelita nasiąkają wodą i stają się śluzem.',
  'Pomiędzy enterocytami rozrzucone są komórki kubkowe o kształcie przypominającym kielich. Wydzielają glikoproteiny zwane mucynami. W świetle jelita mucyny wciągają wodę i pęcznieją w śluz. Jego główne zadanie to osłona i nawilżanie powierzchni nabłonka. Żeby je dobrze zobaczyć na preparacie, stosuje się barwienie wykrywające węglowodany: wtedy ich zawartość mocno ciemnieje na tle jasnych sąsiadów. Tą samą metodą uwidacznia się powłoka glikoproteinowa na rąbku szczoteczkowym.',
  '335–338',
  swiat='Co pewien czas pękata komórka w kształcie kielicha „kichnie” obłokiem przezroczystego śluzu, który rozlewa się i gęstnieje, gdy wchłonie wodę; na rozlanym śluzie można się ślizgać.',
  polacz=['k-jc-brunner-sluz', 'k-jc-paneth'])

J('k-jc-sroodnablonkowe', 'czcze', 'komorka', 'Między enterocytami, przy błonie podstawnej i wyżej', CZ, 0.30,
  'Strażnicy w nabłonku', 'lymphocyti intraepitheliales', 'Intraepithelial lymphocytes',
  'Między enterocytami tkwią maleńkie, okrągłe jądra limfocytów. Układ odpornościowy ma wartowników już w samym nabłonku.',
  'Nabłonek kosmka to nie tylko komórki wchłaniające i kubkowe. Siedzą w nim również komórki odpornościowe, na przykład limfocyty śródnabłonkowe. Na preparacie zdradzają je małe, kuliste jądra wciśnięte między wysokie enterocyty. Są tu także pojedyncze komórki dokrewne, ale w zwykłym barwieniu trudno je wyłowić. Idąc wzdłuż nabłonka, mijasz więc kilku różnych sąsiadów: tych, którzy wchłaniają, tych, którzy dają śluz, tych, którzy wysyłają sygnały, i tych, którzy pilnują.',
  '338',
  swiat='Małe, okrągłe, ciemnofioletowe kulki wciśnięte między kolumny enterocytów; od czasu do czasu któraś lekko drga, ale zostaje na miejscu; obok rzadka komórka dokrewna.',
  polacz=['k-jc-komorki-m', 'k-jc-dokrewne'])

J('k-jc-cukry-bialka', 'czcze', 'komorka', 'Powierzchnia szczoteczki, a pod spodem naczynia włosowate', CZ, 0.33,
  'Cukry i białka: ostatnie cięcie', '', '~Brush-border digestion',
  'Przy szczoteczce enzymy tną dwucukry i dipeptydy na cukry proste i aminokwasy. Enterocyt wciąga je aktywnie i od razu podaje krwi.',
  'To, jak jelito pobiera pokarm, zależy od tego, jakie cząsteczki zostały po trawieniu. Dla cukrów i białek kluczowe są enzymy enterocytów: disacharydazy i peptydazy osadzone w glikokaliksie. Tam dwucukry i dipeptydy rozpadają się na cukry proste i aminokwasy. Komórka pompuje je do siebie, płacąc energią, i zaraz oddaje drugim końcem, od strony podstawy. Czekają tam naczynia włosowate, które zabierają je do krwi. Cała droga jest więc bardzo krótka: światło, szczoteczka, enterocyt, kapilara, a potem już krwiobieg.',
  '337',
  swiat='Na szczoteczce małe nożyczki-enzymy rozcinają połączone pary kulek na pojedyncze; te wpadają do komórki, przelatują przez nią i zaraz znikają w czerwonej kapilarze pod spodem.',
  polacz=['k-jc-kosmek-naczynia', 'k-jc-tluszcze'])

J('k-jc-tluszcze', 'czcze', 'sciana', 'Kałuża tłuszczowych kropli tuż nad kosmkami', CZ, 0.36,
  'Tłuszcz: rozbić i podać', 'micella', '~Fat digestion and micelles',
  'Sole żółciowe rozdrabniają tłuszcz na maleńkie micele, a lipazy z żołądka i trzustki tną go na glicerol, monoglicerydy i kwasy tłuszczowe.',
  'Tłuszczom trzeba pomóc inaczej niż cukrom. Sole żółciowe (na schemacie: kwasy żółciowe) emulgują tłuszcz z pokarmu w zawiesinę drobnych kropelek i w micele o wielkości około 2 nanometrów. Lipazy z żołądka i trzustki rozkładają lipidy na glicerol, monoglicerydy i kwasy tłuszczowe. Z miceli produkty te przenikają do enterocytów: przez błonę mikrokosmków, dyfuzją bierną oraz z udziałem transportu błonowego. Zamiast wielkiej kropli do komórki trafiają więc drobne części, które dopiero w środku zostaną znów złożone. Dalsza obróbka czeka w siateczce śródplazmatycznej gładkiej.',
  '337, 339',
  swiat='Nad szczoteczką pływają duże żółte krople; zielonkawe sole żółciowe rozbijają je na chmurę maleńkich kuleczek-miceli, a z nich kropki wnikają między mikrokosmki; maskotka może rozbijać krople, przeskakując przez nie.',
  polacz=['k-jc-tluszcze-ser', 'k-jc-cukry-bialka'])

J('k-jc-tluszcze-ser', 'czcze', 'komorka', 'Wnętrze enterocytu: warsztat tłuszczu', CZ, 0.40,
  'Warsztat tłuszczu w komórce', 'reticulum endoplasmicum leve', 'Smooth endoplasmic reticulum',
  'W środku enterocytu siateczka gładka składa triglicerydy z powrotem. Kropelki zbierają się w pęcherzykach i zlewają w większe kule.',
  'Wewnątrz enterocytu produkty rozkładu tłuszczów trafiają do zbiorników siateczki śródplazmatycznej gładkiej i tam są ponownie składane, czyli estryfikowane, do triglicerydów. W mikroskopie elektronowym widać w jej pęcherzykach mnóstwo maleńkich kropelek, które w pobliżu jądra zlewają się w większe. Od siateczki odrywają się też pęcherzyki transportujące. Jednocześnie siateczka szorstka produkuje białka, a aparat Golgiego syntetyzuje lipoproteiny i glikoproteiny. Tam triglicerydy łączą się z apoproteinami i tworzą paczki gotowe do wysłania: chylomikrony.',
  '338–339',
  swiat='Przestronne wnętrze komórki, zamknięte dookoła: sieć gładkich rurek, po których toczą się świecące żółte kropelki, zlewające się przy wielkim jądrze; obok szorstkie błony z rybosomami i stosy talerzy aparatu Golgiego, między nimi latają pęcherzyki.',
  polacz=['k-jc-tluszcze', 'k-jc-chylomikrony'])

J('k-jc-chylomikrony', 'czcze', 'warstwa', 'Od bocznej ściany enterocytu do naczynia chłonnego w kosmku', CZ, 0.44,
  'Chylomikrony do chłonki', 'chylomicra', 'Chylomicrons',
  'Tłuszczowe paczki wielkości 0,2–1 µm wychodzą bokiem komórki i przez blaszkę właściwą trafiają do naczynia chłonnego pośrodku kosmka.',
  'Chylomikron to kompleks lipidów i białek o średnicy od 0,2 do 1 mikrometra, w którym triglicerydy otacza cienka białkowa otoczka. Pęcherzyki z chylomikronami wędrują do bocznej i podstawnej części błony enterocytu i wyrzucają zawartość egzocytozą do przestrzeni między komórkami. Stamtąd suną przez blaszkę właściwą i w większości wpadają do lacteala, który unosi je z chłonką. Nie wszystko idzie tą drogą: glicerol oraz kwasy tłuszczowe o krótkich i średnich łańcuchach trafiają wprost do naczyń włosowatych krwionośnych. Cały transport tłuszczu to cztery etapy.',
  '338–339',
  swiat='Żółtawe paczki wyskakują z bocznej ściany komórki w szczelinę, suną w dół przez miękką tkankę i wpadają do jasnej rurki chłonnej, która pęcznieje i robi się mleczna; drobne kropki (glicerol, krótkie kwasy) skręcają do czerwonej kapilary.',
  tab=[['Krok', 'Co się dzieje'], ['1', 'kwasy żółciowe emulgują tłuszcz, lipazy tną go na glicerol, kwasy tłuszczowe i monoglicerydy'], ['2', 'siateczka gładka składa z nich triglicerydy'], ['3', 'po RER i aparacie Golgiego powstają chylomikrony'], ['4', 'egzocytoza bokiem komórki i wejście do lacteala']],
  polacz=['k-jc-kosmek-naczynia', 'k-jc-tluszcze-ser'])

J('k-jc-krypty', 'czcze', 'wejscie', 'Otwór między nasadami kosmków', CZ, 0.50,
  'Wejście do krypty', 'glandulae intestinales (cryptae Lieberkuehni)', 'Intestinal glands (crypts of Lieberkühn)',
  'Między kosmkami otwiera się wąska studzienka. To krypta, gruczoł jelitowy: krótka cewka, której nabłonek płynnie przechodzi w nabłonek kosmka.',
  'W całym jelicie cienkim nabłonek między kosmkami zagłębia się w blaszkę właściwą i tworzy krótkie gruczoły cewkowe: gruczoły jelitowe, czyli krypty Lieberkühna. Ich nabłonek jest ciągły z nabłonkiem kosmków, to ta sama wyściółka, raz wypukła, raz wklęsła. W kryptach mieszkają komórki już dojrzałe oraz komórki macierzyste zdolne dać początek wszystkim rodzajom komórek nabłonka jelita cienkiego. Na dnie czekają komórki Panetha. Tu rodzą się komórki, które potem wędrują w górę i okrywają kosmki. Zejdź niżej i zobacz, kto mieszka na każdym piętrze.',
  '335, 340',
  swiat='Ciemniejsze otwory u nasady kosmków; po wskoczeniu zamknięta dookoła studnia z ciasno ułożonych komórek, z góry sączy się światło, a komórki na ścianach powoli przesuwają się ku wylotowi.',
  polacz=['k-jc-paneth', 'k-jc-macierzyste'])

J('k-jc-paneth', 'czcze', 'gruczol', 'Dno krypty', CZ, 0.53,
  'Komórki Panetha na dnie', 'cellula Panethi (exocrinocytus cum granulis acidophilis)', 'Paneth cell',
  'Na dnie krypty komórki pełne dużych różowych ziaren. To komórki Panetha: rażą drobnoustroje lizozymem i defensynami.',
  'U podstawy krypt, poniżej komórek macierzystych, leżą liczne komórki Panetha. To komórki wydzielnicze, które w górnej części cytoplazmy gromadzą duże, kwasochłonne ziarna. Kryją w nich lizozym, fosfolipazę A2 i hydrofobowe peptydy zwane defensynami. Wszystkie te substancje przyczepiają się do błony drobnoustrojów i ściany komórkowej bakterii, a potem je niszczą. Komórki Panetha należą więc do odporności wrodzonej, nieswoistej, i regulują mikrośrodowisko wewnątrz krypty. W dolnej części krypty zobaczysz obok nich także komórkę kubkową i komórkę enteroendokrynową typu otwartego. Komórki Panetha poznasz na preparacie po jaskrawoczerwonych ziarnach na samym dnie.',
  '336, 338, 340',
  swiat='Dno studni: pękate komórki z ciemnym jądrem przy podstawie i jaskrawymi różowo-czerwonymi ziarnami od strony światła; gdy w krypcie pojawi się mała bakteria, ziarna wystrzeliwują w nią i rozpuszczają ją w obłoczku.',
  polacz=['k-jc-macierzyste', 'k-jc-komorki-m'])

J('k-jc-macierzyste', 'czcze', 'gruczol', 'Dolna część krypty, tuż nad komórkami Panetha', CZ, 0.56,
  'Komórki macierzyste: źródło odnowy', 'cellulae staminales', 'Intestinal stem cells',
  'Nad komórkami Panetha siedzą komórki macierzyste. Z nich powstają wszystkie rodzaje komórek nabłonka: wchłaniające, kubkowe, dokrewne, komórki Panetha i M.',
  'Nabłonek jelita stale się zużywa, więc musi się odnawiać, a jego fabryką są krypty. Siedzą w nich komórki macierzyste, pluripotentne, zdolne dać początek każdemu rodzajowi komórek nabłonka jelita cienkiego. Potomne komórki powoli przesuwają się w górę, poza kryptę, razem z rosnącym nabłonkiem. Po drodze wybierają zawód: jedne zostają komórkami kubkowymi, inne enterocytami, jeszcze inne dokrewnymi. Potem wędrują dalej wzdłuż kosmka, aż do jego szczytu. Idź za nimi: to jak ruchome schody, które nigdy się nie zatrzymują. Uwaga: podręcznik podaje miejsce komórek macierzystych dwojako. Według tekstu leżą nad komórkami Panetha (tak jest w grze), a według podpisu ryciny w pobliżu ujścia krypty.',
  '335, 338, 340',
  swiat='Komórki macierzyste jarzą się delikatnie i co jakiś czas dzielą się na dwie; nowe komórki płyną po ścianie w górę jak po ruchomych schodach i po drodze zmieniają kształt; maskotka może stanąć na takiej komórce i wyjechać z krypty na kosmek.',
  polacz=['k-jc-odnowa', 'k-jc-paneth'])

J('k-jc-odnowa', 'czcze', 'komorka', 'Czubek kosmka', CZ, 0.60,
  'Szczyt kosmka: pożegnanie komórek', '', '~Shedding at the villus tip',
  'Na czubku kosmka stare komórki odrywają się i odpływają. Od krypty do szczytu wędrują najwyżej tydzień.',
  'Komórki powstałe w krypcie przesuwają się wzdłuż kosmka i na jego szczycie odłączają się od nabłonka. Cała podróż zajmuje im nie więcej niż tydzień. W całym jelicie cienkim dzieje się to codziennie z miliardami komórek. Dzięki temu powierzchnia wchłaniająca jest ciągle odnawiana, a zużyte komórki trafiają do światła jelita. Stań na szczycie kosmka i popatrz: ostatnie komórki odklejają się jedna po drugiej i płyną z treścią dalej. Od dołu nadchodzą następne, urodzone w krypcie kilka dni wcześniej.',
  '340',
  swiat='Czubek kosmka, gdzie starsze, lekko pomarszczone komórki co chwilę odrywają się i odpływają w świetle jak płatki; od dołu podjeżdżają kolejne – taśma bez końca; maskotka może jechać razem z nimi od nasady.',
  polacz=['k-jc-macierzyste', 'k-jc-enterocyt'])

J('k-jc-celiakia', 'czcze', 'sciana', 'Mała oznaczona nisza z przerzedzonymi kosmkami obok zdrowych', CZ, 0.66,
  'Celiakia: zniszczone kosmki', 'morbus coeliacus', 'Coeliac disease',
  'Gdy odporność reaguje na gluten, kosmki niszczeją. Powierzchni ubywa i pokarm gorzej się wchłania.',
  'Celiakia to przewlekła choroba błony śluzowej jelita cienkiego. Jej przyczyną jest układ odpornościowy, który bierze gluten i pokrewne białka pszenicy oraz innych zbóż za wroga. Powstający stan zapalny uszkadza enterocyty, a kosmki są uszkadzane lub wręcz niszczone. Ponieważ właśnie kosmki i ich komórki odpowiadają za wchłanianie, skutkiem jest zespół złego wchłaniania: część substancji odżywczych przechodzi dalej niewykorzystana. Porównaj: obok zdrowego, gęstego lasu kosmków leży miejsce, gdzie zostały niskie i rzadkie.',
  '335',
  swiat='Wyraźnie oznaczona, krótka nisza pokazowa: kosmki niskie i przerzedzone, tuż obok gęsty zdrowy las; barwa nieco zaczerwieniona, ale bez krwi i niczego strasznego; gdy nisza jest zbyt ryzykowna wizualnie, wystarczy schemat w karcie.',
  klin='Celiakia: odpowiedź odpornościowa na gluten i inne białka zbóż niszczy enterocyty i kosmki, a skutkiem jest zespół złego wchłaniania.',
  polacz=['k-jc-kosmki'])

J('k-jc-podsluzowa', 'czcze', 'warstwa', 'Pod blaszką mięśniową błony śluzowej', CZ, 0.72,
  'Tkanka podśluzowa ze splotem', 'tela submucosa; plexus submucosus (Meissneri)', 'Submucosa and submucosal plexus',
  'Przecisnąłeś się przez blaszkę mięśniową. Tu biegną większe naczynia krwionośne i chłonne oraz sieć neuronów: splot Meissnera.',
  'Błona podśluzowa leży pod blaszką mięśniową błony śluzowej. Biegną w niej większe naczynia krwionośne i limfatyczne, do których spływa to, co przyniosły drobne naczynia z kosmków; wiele z nich to drenujące naczynia chłonne. Są tu też neurony połączone w sieć: splot nerwowy błony podśluzowej, nazywany splotem Meissnera. W dwunastnicy w tej samej warstwie leżą gruczoły Brunnera, a w jelicie krętym sięga do niej obficie tkanka limfatyczna. Na preparacie zdradzają ją luźniejsze włókna, duże przekroje naczyń i małe skupiska komórek nerwowych.',
  '340, 342',
  swiat='Jasna, luźna tkanka wokół grubych, spokojnie pulsujących naczyń, z rozgałęzionymi żółtymi nićmi nerwów łączącymi kępki neuronów, po których biegną iskierki impulsów; nad głową spód blaszki mięśniowej.',
  polacz=['k-jc-auerbach', 'k-jc-blaszka'])

J('k-jc-miesniowa', 'czcze', 'warstwa', 'Wśród pasm mięśni gładkich pod tkanką podśluzową', CZ, 0.76,
  'Dwie warstwy mięśni', 'tunica muscularis (stratum circulare et longitudinale)', 'Muscular coat (circular and longitudinal layers)',
  'Teraz wśród mięśni gładkich: wewnętrzna warstwa biegnie w koło, zewnętrzna wzdłuż. To one tworzą fale pchające treść.',
  'Błona mięśniowa jelita cienkiego jest dobrze rozwinięta i składa się z dwóch warstw mięśni gładkich. Wewnętrzna otacza błonę podśluzową, a jej komórki biegną przeważnie okrężnie. Zewnętrzna, tuż przy błonie surowiczej, ma włókna ułożone wzdłuż jelita. Taki układ daje silne ruchy perystaltyczne, które przesuwają treść pokarmową dalej. Na przekroju podłużnym ściany obie warstwy łatwo rozróżnić, bo w jednej włókna widać przecięte w poprzek, a w drugiej wzdłuż. Idąc przez tę warstwę, zobaczysz, jak kierunek pasm zmienia się o kąt prosty.',
  '337, 342–343',
  swiat='Korytarz z dwóch pięter: grube pasma włókien biegnące dookoła jak obręcze, a głębiej pasma wzdłuż; po warstwach przechodzi fala skurczu, która ściska i popycha – trzeba płynąć razem z nią.',
  polacz=['k-jc-auerbach', 'k-jc-surowicza'])

J('k-jc-auerbach', 'czcze', 'warstwa', 'Szczelina między warstwą okrężną i podłużną', CZ, 0.79,
  'Splot Auerbacha: sterownik perystaltyki', 'plexus myentericus (Auerbachi)', 'Myenteric plexus',
  'Między warstwami mięśni leży sieć neuronów: splot Auerbacha. To on steruje perystaltyką.',
  'Pomiędzy warstwą okrężną i podłużną błony mięśniowej leżą neurony splotu nerwowego błony mięśniowej, zwanego splotem Auerbacha. Odpowiadają za perystaltykę, czyli falowe ruchy przesuwające treść. Na preparacie widać jasne, blado barwiące się skupiska neuronów i innych komórek wśród ciemniejszych włókien mięśniowych. Splot Auerbacha ma partnera bliżej światła: splot podśluzowy. Oba składają się na jelitowy układ nerwowy, rozległą sieć, której większość neuronów zalicza się do układu autonomicznego. Popatrz, jak impuls biegnie od węzła do węzła, a za nim rusza fala.',
  '341–343',
  swiat='Płaska sieć jasnych węzłów z neuronami i cienkich nici rozpięta między dwiema warstwami mięśni; impuls-iskierka biegnie po sieci i wywołuje falę skurczu; przeszkoda: przemknąć między jedną falą a drugą.',
  polacz=['k-jc-miesniowa', 'k-jc-podsluzowa'])

J('k-jc-surowicza', 'czcze', 'warstwa', 'Skraj ściany, tuż pod błoną surowiczą', CZ, 0.83,
  'Błona surowicza: ostatnia granica', 'tunica serosa', 'Serosa',
  'Najbardziej zewnętrzna warstwa: cienka tkanka łączna z mezotelium, czyli płaskimi lub sześciennymi komórkami. Tu kończy się ściana.',
  'Z zewnątrz jelito cienkie okrywa cienka błona surowicza. To warstewka tkanki łącznej, pokryta mezotelium, czyli nabłonkiem pochodzenia mezodermalnego złożonym z płaskich lub sześciennych komórek. Jest przedłużeniem mezotelium krezki, na której jelito jest zawieszone, więc jedna gładka powłoka ciągnie się z krezki na jelito. Tu kończy się wyprawa w głąb: od światła przeszliśmy przez błonę śluzową, podśluzową, mięśniową i surowiczą. Czas zawrócić tą samą drogą z powrotem do światła jelita.',
  '342–343',
  swiat='Sklepienie z cienkiej, napiętej, gładkiej błony płaskich komórek widzianej od środka, przez którą prześwituje ciepłe światło; dalej się nie przechodzi, wraca się tą samą drogą.',
  polacz=['k-jc-miesniowa'])

# ---------------------------------------------------------------- JELITO KRĘTE
B('k-boch-jc-krete', 'krete', 'sciana', 'Początek jelita krętego (bez wyraźnej granicy)', KR, 0.02,
  'Jelito kręte', 'intestinum ileum', 'Ileum',
  'Dolne trzy piąte jelita na krezce; pętle po prawej stronie i w miednicy mniejszej, bez wyraźnej granicy z czczym.', 'III 253, 255')

J('k-jc-malt', 'krete', 'sciana', 'Rząd kopuł grudek chłonnych pod nabłonkiem', KR, 0.20,
  'Kępki Peyera w jelicie krętym', 'noduli lymphoidei aggregati (Peyeri)', 'Peyer patches (aggregated lymphoid nodules)',
  'W jelicie krętym ściana mieści duże skupiska grudek chłonnych: kępki Peyera. To silny posterunek obronny.',
  'W jelicie krętym blaszka właściwa i błona podśluzowa mają dobrze rozwiniętą tkankę limfatyczną błon śluzowych, w skrócie MALT. Tworzą ją duże skupiska grudek chłonnych, czyli kępki Peyera. Leżą tuż pod wyspecjalizowanymi komórkami nabłonka, komórkami M, które podają im próbki tego, co płynie w świetle. Rozproszona tkanka limfatyczna jest w blaszce właściwej całego jelita cienkiego, ale takie duże, zbite skupiska są wizytówką jelita krętego. Na schematach grudka tkwi w blaszce właściwej przy kryptach, opleciona siecią naczyń chłonnych.',
  '340–342',
  swiat='Pole okrągłych, miękko wypukłych kopuł wśród kosmków, w nabłonku każdej duże komórki M z krótkimi fałdami zamiast szczoteczki; po wejściu do środka kopuły rojno od okrągłych limfocytów, a wokół oplata ją sieć naczyń chłonnych.',
  polacz=['k-jc-komorki-m', 'k-jc-sroodnablonkowe'])

J('k-jc-komorki-m', 'krete', 'zachylek', 'Duża komórka nabłonka w kopule nad grudką, z kieszonką od spodu', KR, 0.25,
  'Komórka M: kieszonka dla odporności', 'cellula M', 'M cell',
  'Ta komórka ma od spodu kieszeń z limfocytami i makrofagami. Łowi drobnoustroje ze światła i podaje je straży.',
  'Komórka M to osobliwość nabłonka, prawdziwy przewoźnik: przeprawia drobnoustroje, także chorobotwórcze, ze światła jelita na drugą stronę. Najwięcej takich komórek spotkasz w jelicie krętym, w śluzówce przykrywającej grudki i kępki Peyera. Od spodu i z boku ich błona wpukla się głęboko i tworzy kieszonkę, w której siedzą limfocyty i makrofagi. Komórka M stale pobiera ze światła próbki i przekazuje je tym komórkom oraz tym, które leżą niżej. To ważny element obrony błony śluzowej. Wskocz do kieszonki i zobacz, jak straż ogląda nowego gościa.',
  '340',
  swiat='Duża komórka nabłonka w kopule nad grudką, na wierzchu z krótkimi fałdami zamiast szczoteczki (wygląd: Junqueira rozdz. 14, s. 301–302); od spodu głęboka kieszeń, do której można wskoczyć; w środku okrągłe limfocyty i większe makrofagi z wypustkami; u góry komórka chwyta bakterię ze światła i w pęcherzyku przewozi ją w dół, gdzie przejmuje ją makrofag.',
  polacz=['k-jc-malt', 'k-jc-paneth'])

J('k-jc-crohn', 'krete', 'sciana', 'Spokojne miejsce w jelicie krętym', KR, 0.50,
  'Choroba Leśniowskiego-Crohna', 'morbus Crohn', 'Crohn disease',
  'Przewlekłe zapalenie jelit, które lubi jelito kręte i okrężnicę. Może objąć jedną warstwę ściany albo wszystkie.',
  'Choroba Leśniowskiego-Crohna to przewlekła choroba zapalna jelit. Najczęściej zajmuje jelito kręte lub okrężnicę, ale tłumacze polskiego wydania dodają, że może pojawić się w dowolnym odcinku przewodu pokarmowego. Powstaje z połączenia czynników genetycznych, środowiskowych i immunologicznych, którego do dziś dobrze nie rozumiemy. Nadmiernie pobudzone limfocyty i stan zapalny mogą dotyczyć jednej albo wszystkich warstw ściany. Chory może wtedy odczuwać ból, mieć biegunkę, miejscowe krwawienia i kłopoty z wchłanianiem. Warto przypomnieć sobie warstwy, bo ta choroba potrafi przejść przez każdą z nich.',
  '342',
  klin='Choroba Leśniowskiego-Crohna: nadmierna aktywność limfocytów i zapalenie ściany (jednej lub wszystkich warstw), ból, miejscowe krwawienia, złe wchłanianie i biegunka.',
  polacz=['k-jc-malt', 'k-jc-surowicza'])

B('k-boch-jc-ujscie', 'krete', 'zwieracz', 'Sam koniec jelita krętego, przed jelitem grubym', KR, 0.99,
  'Koniec jelita krętego', 'ostium ileale', 'Ileal orifice',
  'Jelito kręte uchodzi do jelita grubego na granicy kątnicy i okrężnicy wstępującej, w prawym dole biodrowym.', 'III 252, 255')
