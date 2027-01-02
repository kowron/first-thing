# Pytania KARTY3-CD. fakty: numery faktow (CD-xxx) sprawdzanych przez pytanie.
P = []
def _q(karta, typ, p, odp, ok, dl, str_, trud, fakty, **inne):
    q = dict(karta=karta, typ=typ, p=p, odp=odp, ok=ok, dlaczego=dl, str=str_, trud=trud, fakty=[f'CD-{n:03d}' for n in fakty])
    q.update(inne); P.append(q)
def kol(karta, p, odp, ef, ok, dl, str_, trud, fakty): _q(karta, 'kolokwium', p, odp, ok, dl, str_, trud, fakty, ef=ef)
def oc(karta, p, odp, ok, dl, str_, trud, fakty): _q(karta, 'ocen', p, odp, [bool(x) for x in ok], dl, str_, trud, fakty)
def rz(karta, p, z, odp, ok, dl, str_, trud, fakty): _q(karta, 'roznica', p, odp, ok, dl, str_, trud, fakty, z=z)
def wy(karta, p, odp, ok, dl, str_, trud, fakty): _q(karta, 'wyjatek', p, odp, ok, dl, str_, trud, fakty)
def li(karta, p, odp, ok, dl, str_, trud, fakty): _q(karta, 'liczba', p, odp, ok, dl, str_, trud, fakty)
def ko(karta, p, odp, dl, str_, trud, fakty): _q(karta, 'kolejnosc', p, odp, list(range(len(odp))), dl, str_, trud, fakty)

# ---------------------------------------------------------------- brunner
K = 'k-jc-brunner'
kol(K, 'Które zdanie o gruczołach dwunastniczych jest prawdziwe?',
    ['Są surowiczo-śluzowe i leżą głównie w podśluzówce.', 'Są całkowicie śluzowe i leżą głównie w mięśniówce.', 'Są całkowicie śluzowe, a ich wydzielina jest zasadowa.', 'Są całkowicie śluzowe, a ich wydzielina jest obojętna.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: nie mają części surowiczej, są w całości śluzowe.', 'Fałsz: leżą w podśluzówce i śluzówce, nie w mięśniówce.', 'Prawda: czysto śluzowe, o zasadowym odczynie.', 'Fałsz: śluz jest wyraźnie zasadowy, nie obojętny.', 'Fałsz: ani A, ani B nie są prawdziwe.', 'Fałsz: zdanie C jest poprawne.'],
    '340, 342, 347', 2, [143, 144, 154, 269])
li(K, 'Ile wynosi pH śluzu gruczołów Brunnera?', ['6,1–7,0', '8,1–9,3', '7,0–7,4', '9,5–10,5'], 1,
   ['To odczyn poniżej obojętnego, a śluz jest zasadowy.', 'Zgadza się: wyraźnie zasadowy, 8,1–9,3.', 'Taki zakres byłby prawie obojętny, a śluz jest zasadowy.', 'Za wysoko: podręcznik podaje 8,1–9,3.'],
   '342', 3, [154])
oc(K, 'Gruczoły Brunnera i ich wydzielina:',
   ['Ich przewody uchodzą do krypt jelitowych.', 'Śluz ustawia odczyn korzystny dla enzymów trzustkowych.', 'Występują w dalszej części jelita krętego.', 'Są rozgałęzionymi gruczołami cewkowymi.'],
   [1, 1, 0, 1], ['Prawda: przewody prowadzą w rejon krypt.', 'Prawda: zasadowy śluz daje optymalne warunki.', 'Fałsz: należą do bliższej części dwunastnicy.', 'Prawda: to rozgałęzione cewki.'],
   '340, 342', 2, [143, 145, 157])
# ---------------------------------------------------------------- faldy
K = 'k-jc-faldy'
rz(K, 'Fałd okrężny czy kosmek?', ['fałd okrężny', 'kosmek'],
   ['Zawiera także błonę podśluzową.', 'Należy wyłącznie do błony śluzowej.', 'Wystaje do światła jelita.', 'Najokazalszy jest w jelicie czczym.'],
   [0, 1, 2, 0], ['Fałd tworzą śluzówka i podśluzówka.', 'Kosmek to wypustka samej śluzówki.', 'Oba sterczą ku światłu.', 'To fałdy są najlepiej wykształcone w czczym.'],
   '335, 337', 2, [26, 27, 29])
kol(K, 'Gdzie otwierają się krypty Lieberkühna?',
    ['Na szczytach kosmków jelitowych.', 'W błonie podśluzowej fałdu okrężnego.', 'Między kosmkami, jako krótkie gruczoły cewkowe.', 'Między włóknami błony mięśniowej.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: ujścia krypt leżą między kosmkami.', 'Fałsz: to gruczoły śluzówki, otwarte między kosmkami.', 'Prawda: krótkie cewki między kosmkami.', 'Fałsz: krypty nie leżą w mięśniówce.', 'Fałsz: zdanie A jest błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '335', 1, [38])
oc(K, 'Rzeźba błony śluzowej jelita cienkiego:',
   ['Fałdy okrężne są koliste lub półkoliste.', 'Fałdy tworzy sama błona śluzowa bez podśluzówki.', 'Fałdy są najlepiej wykształcone w jelicie krętym.', 'Nabłonek kosmka przechodzi ciągle w nabłonek krypty.'],
   [1, 0, 0, 1], ['Prawda: koliste albo półkoliste, stałe wały.', 'Fałsz: współtworzy je także podśluzówka.', 'Fałsz: najlepiej wykształcone są w czczym.', 'Prawda: wyściółka jest nieprzerwana.'],
   '335, 337', 3, [25, 26, 27, 39])
# ---------------------------------------------------------------- dokrewne
K = 'k-jc-dokrewne'
kol(K, 'Jak działa komórka enteroendokrynowa typu otwartego?',
    ['Zwężonym szczytem styka się ze światłem i próbuje składniki chemoreceptorami.', 'Jest przykryta sąsiadami i nie styka się ze światłem.', 'Uwalnia hormon od szczytu, wprost do światła jelita.', 'Uwalnia do światła mucyny pod wpływem cukrów.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: czujnik na szczycie, chemoreceptory jak w kubkach smakowych.', 'Fałsz: to opis komórki zamkniętej, nie otwartej.', 'Fałsz: uwalnianie dzieje się w części podstawnej.', 'Fałsz: mucyny wydzielają komórki kubkowe.', 'Fałsz: zdanie C jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '338, 341', 2, [106, 107])
rz(K, 'Komórka enteroendokrynowa czy kubkowa?', ['enteroendokrynowa', 'kubkowa'],
   ['Wytwarza hormon peptydowy.', 'Wytwarza glikoproteinowe mucyny.', 'Oddaje produkt do światła jelita.', 'Uwalnia produkt po stronie podstawnej.', 'Leży w nabłonku jelita.'],
   [0, 1, 1, 0, 2], ['Hormony peptydowe to domena komórek enteroendokrynowych.', 'Mucyny są produktem komórek kubkowych.', 'Śluz trafia do światła.', 'Hormon idzie ku tkance.', 'Obie są komórkami nabłonka.'],
   '338', 2, [105, 109])
oc(K, 'Komórki enteroendokrynowe jelita cienkiego:',
   ['Występują wyłącznie w dwunastnicy.', 'Wydzielają hormony o budowie peptydowej.', 'Monitorują stężenie niektórych składników, na przykład cukrów.', 'Receptory mają wyłącznie na powierzchni podstawnej.'],
   [0, 1, 1, 0], ['Fałsz: są w różnej liczbie wzdłuż całego jelita cienkiego.', 'Prawda: to hormony peptydowe.', 'Prawda: na tej podstawie sterują wydzielaniem hormonu.', 'Fałsz: chemoreceptory leżą na szczycie, od strony światła.'],
   '338, 341', 2, [104, 105, 107, 108])
# ---------------------------------------------------------------- kosmek
K = 'k-jc-kosmek-naczynia'
kol(K, 'Które zdanie o rdzeniu kosmka jelitowego jest prawdziwe?',
    ['Naczynia włosowate mają porowatą ścianę, a w środku biegnie lakteal.', 'Naczynia włosowate mają ciągłą ścianę, a w środku biegnie lakteal.', 'Rdzeń tworzy tkanka łączna zbita z błony podśluzowej.', 'Rdzeń zawiera włókna mięśni poprzecznie prążkowanych.'],
    ['wszystkie są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: porowate kapilary i centralne naczynie chłonne.', 'Fałsz: naczynia włosowate rdzenia są porowate.', 'Fałsz: to tkanka łączna luźna blaszki właściwej.', 'Fałsz: w rdzeniu są mięśnie gładkie.', 'Fałsz: tylko A jest prawdziwe.', 'Fałsz: zdanie A jest poprawne.'],
    '335–336', 2, [34, 36])
wy(K, 'Który element NIE należy do rdzenia kosmka?', ['fibroblasty', 'komórki plazmatyczne', 'miocyty gładkie', 'gruczoły dwunastnicze'], 3,
   ['Fibroblasty należą do rdzenia.', 'Plazmocyty należą do rdzenia.', 'Włókna mięśni gładkich przebiegają przez rdzeń.', 'Gruczoły Brunnera leżą w dwunastnicy, nie w rdzeniu kosmka.'],
   '335, 340', 1, [34])
oc(K, 'Naczynia i komórki w środku kosmka:',
   ['Lakteal to włosowate naczynie limfatyczne.', 'Naczynia włosowate krwionośne w rdzeniu są porowate.', 'W rdzeniu nie ma limfocytów.', 'Rdzeń jest przedłużeniem blaszki właściwej.'],
   [1, 1, 0, 1], ['Prawda: to naczynie chłonne w osi kosmka.', 'Prawda: ściana z porami.', 'Fałsz: są tam limfocyty i plazmocyty.', 'Prawda: tkanka łączna luźna z blaszki właściwej.'],
   '335', 2, [32, 35, 36])
# ---------------------------------------------------------------- blaszka
K = 'k-jc-blaszka'
kol(K, 'Co wywołuje rytmiczne ruchy kosmków?',
    ['Miocyty sięgające od błony mięśniowej ściany jelita.', 'Miocyty sięgające od blaszki mięśniowej błony śluzowej.', 'Włókna poprzecznie prążkowane błony mięśniowej.', 'Komórki nabłonka poruszające mikrokosmkami.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: to mięśniówka błony śluzowej, nie ściany jelita.', 'Prawda: miocyty od blaszki mięśniowej śluzówki.', 'Fałsz: to mięśnie gładkie, związane ze śluzówką.', 'Fałsz: ruch kosmków dają miocyty, nie mikrokosmki.', 'Fałsz: ani A, ani C nie są prawdziwe.', 'Fałsz: zdanie B jest poprawne.'],
    '340', 2, [137])
oc(K, 'Ruch kosmków i fałdów:',
   ['Ruch kosmków zwiększa wydajność wchłaniania.', 'Ruch fałdów pomaga chłonce płynąć z lakteali do podśluzówki i krezki.', 'Ruchem kosmków steruje splot Auerbacha.', 'Mięśniówka śluzówki porusza też miejscowo fałdy okrężne.'],
   [1, 1, 0, 1], ['Prawda: ruchy kosmków poprawiają wchłanianie.', 'Prawda: tak odpływa limfa.', 'Fałsz: robi to splot Meissnera (podśluzówkowy).', 'Prawda: daje to lokalny ruch fałdów.'],
   '340, 348', 3, [138, 139, 140, 284])
rz(K, 'Splot Meissnera czy splot Auerbacha?', ['Meissnera', 'Auerbacha'],
   ['Steruje ruchem kosmków.', 'Napędza silną perystaltykę.', 'Leży w błonie podśluzowej.', 'Należy do autonomicznego układu nerwowego.'],
   [0, 1, 0, 2], ['Ruch kosmków i limfy to Meissner.', 'Perystaltyka to Auerbach.', 'Meissner jest w podśluzówce.', 'Oba są autonomiczne.'],
   '348', 2, [284, 285])
# ---------------------------------------------------------------- enterocyt
K = 'k-jc-enterocyt'
kol(K, 'Który opis pasuje do enterocytu?',
    ['Niska sześcienna komórka z okrągłym jądrem w środku.', 'Wysoka walcowata komórka z owalnym jądrem przy szczycie.', 'Wysoka walcowata komórka z owalnym jądrem przy podstawie.', 'Wysoka walcowata komórka z rzęskami na szczycie.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: enterocyt jest wysoki i walcowaty.', 'Fałsz: jądro leży nisko, przy podstawie.', 'Prawda: owalne jądro blisko podstawy.', 'Fałsz: na szczycie są mikrokosmki, nie rzęski.', 'Fałsz: ani A, ani B nie pasują.', 'Fałsz: zdanie C jest poprawne.'],
    '335', 1, [41])
oc(K, 'Rąbek i powierzchnia enterocytu:',
   ['Rąbek prążkowany i szczoteczkowy to ta sama struktura.', 'W mikroskopie elektronowym rąbek okazuje się rzędem rzęsek.', 'Mikrokosmki rąbka pokrywa glikokaliks.', 'Rąbek leży przy podstawie komórki.'],
   [1, 0, 1, 0], ['Prawda: dwie nazwy jednej rzeczy.', 'Fałsz: to gęsto upakowane mikrokosmki.', 'Prawda: powłoka na mikrokosmkach.', 'Fałsz: pokrywa szczyt komórki, od strony światła.'],
   '335, 337', 2, [42, 50])
wy(K, 'Które zdanie o komórce kubkowej jest fałszywe?',
   ['Wydziela glikoproteinowe mucyny.', 'Mucyny uwadniają się już wewnątrz komórki.', 'Powstający śluz zwilża i chroni nabłonek.', 'Leży rozproszona między enterocytami.'], 1,
   ['To prawda: mucyny są glikoproteinowe.', 'Uwodnienie następuje dopiero w świetle jelita.', 'To prawda: taka jest rola śluzu.', 'To prawda: komórki kubkowe są rozproszone.'],
   '338', 2, [90, 91])
kol(K, 'Jak w nabłonku kosmka widać limfocyt śródnabłonkowy?',
    ['Jako dużą komórkę z kwasochłonnymi ziarnami przy szczycie.', 'Jako komórkę w kształcie kielicha pełną mucyn.', 'Jako małe, kuliste jądro między enterocytami.', 'Jako wysoką komórkę z rąbkiem szczoteczkowym.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: to bardziej opis komórki Panetha.', 'Fałsz: to komórka kubkowa.', 'Prawda: małe okrągłe jądra limfocytów.', 'Fałsz: to enterocyt.', 'Fałsz: zdanie A jest błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '338', 2, [85])
# ---------------------------------------------------------------- mikrokosmki
K = 'k-jc-mikrokosmki'
li(K, 'Ile razy kosmki zwiększają powierzchnię wchłaniania?', ['3 razy', '10 razy', '20 razy', '200 razy'], 1,
   ['Trzykrotnie zwiększają ją fałdy okrężne.', 'Zgadza się: kosmki dają mnożnik 10.', 'Dwudziestokrotnie zwiększają mikrokosmki.', '200 to metry kwadratowe całej powierzchni.'],
   '337', 2, [59])
oc(K, 'Trzy piętra powierzchni jelita cienkiego:',
   ['Fałdy okrężne zwiększają ją trzykrotnie.', 'Mikrokosmki zwiększają ją dwudziestokrotnie.', 'Łączna powierzchnia przekracza 200 m².', 'Największy mnożnik mają fałdy okrężne.'],
   [1, 1, 1, 0], ['Prawda: mnożnik fałdów to 3.', 'Prawda: mnożnik mikrokosmków to 20.', 'Prawda: ponad 200 metrów kwadratowych.', 'Fałsz: największy mnożnik (20) mają mikrokosmki.'],
   '337', 3, [58, 60, 61])
kol(K, 'Co tworzy rdzeń mikrokosmka enterocytu?',
    ['Filamenty aktynowe.', 'Mikrotubule w układzie rzęski.', 'Włókna kolagenowe blaszki właściwej.', 'Miocyty gładkie z mięśniówki śluzówki.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: mikrokosmek ma filamenty aktynowe.', 'Fałsz: to nie rzęska, rdzeń jest aktynowy.', 'Fałsz: kolagen nie buduje mikrokosmka.', 'Fałsz: miocyty poruszają kosmkami, nie mikrokosmkami.', 'Fałsz: zdanie B jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '337', 2, [54])
li(K, 'Czego dotyczy liczba około 200 milionów?',
   ['mikrokosmków na jednym enterocycie', 'mikrokosmków na 1 mm² błony śluzowej', 'kosmków w całej dwunastnicy', 'enterocytów w jednej krypcie'], 1,
   ['Na jednym enterocycie jest ich około 3000.', 'Zgadza się: tyle przypada na milimetr kwadratowy.', 'Tej liczby nie przypisano kosmkom.', 'Tej liczby nie przypisano enterocytom w krypcie.'],
   '337', 3, [56])
# ---------------------------------------------------------------- cukry
K = 'k-jc-cukry-bialka'
kol(K, 'Skąd pochodzą i gdzie działają disacharydazy rąbka?',
    ['Wydziela je trzustka, a działają w świetle jelita.', 'Wydzielają je komórki Panetha, a działają w kryptach.', 'Wydzielają je enterocyty i są zlokalizowane w glikokaliksie.', 'Wydzielają je komórki kubkowe do śluzu.'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: to enzymy enterocytów, nie trzustki.', 'Fałsz: komórki Panetha wydzielają lizozym i defensyny.', 'Prawda: enterocytowe enzymy w glikokaliksie.', 'Fałsz: kubkowe wydzielają mucyny.', 'Fałsz: ani A, ani D nie są prawdziwe.', 'Fałsz: zdanie C jest poprawne.'],
    '337', 2, [63, 64])
ko(K, 'Ułóż drogę dwucukru od światła jelita do krwi.',
   ['Disacharydaza w glikokaliksie tnie dwucukier.', 'Cukier prosty wchodzi aktywnie do enterocytu.', 'Cukier przechodzi przez cytoplazmę.', 'Cukier wychodzi przez powierzchnię podstawną.', 'Przejmują go naczynia włosowate.'],
   ['Najpierw rozkład, potem wejście, transcytoza, wyjście dołem i krew.'], '337, 348', 1, [68])
rz(K, 'Cukry i aminokwasy czy lipidy?', ['cukry i aminokwasy', 'lipidy'],
   ['Wchodzą do enterocytu transportem aktywnym.', 'Wnikają z miceli dyfuzją bierną.', 'Uwalniane są przez powierzchnię podstawną.', 'W komórce są ponownie składane w triglicerydy.'],
   [0, 1, 0, 1], ['Aktywnie wchodzą cukry i aminokwasy.', 'Dyfuzja bierna dotyczy lipidów.', 'Cukry i aminokwasy wychodzą podstawą.', 'Resynteza dotyczy produktów tłuszczowych.'],
   '337–338', 2, [63, 68])
# ---------------------------------------------------------------- tluszcze
K = 'k-jc-tluszcze'
kol(K, 'Jak lipidy z miceli wnikają do enterocytu?',
    ['Dyfuzją bierną oraz z udziałem transportu błonowego.', 'Wyłącznie transportem aktywnym, jak glukoza.', 'Przez endocytozę całych miceli.', 'Przez szczeliny między komórkami.'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: dwa sposoby wejścia przez błonę.', 'Fałsz: aktywnie wchodzą cukry i aminokwasy.', 'Fałsz: karta nie mówi o endocytozie miceli.', 'Fałsz: lipidy przechodzą przez błonę komórkową.', 'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '337', 2, [74, 75])
oc(K, 'Trawienie i wejście tłuszczów:',
   ['Lipidy rozkładają lipazy żołądkowe i trzustkowe.', 'Produkty tego rozkładu to m.in. monoglicerydy.', 'Triglicerydy odbudowuje siateczka śródplazmatyczna szorstka.', 'Sole żółciowe emulgują tłuszcz w micele.'],
   [1, 1, 0, 1], ['Prawda: obie grupy lipaz.', 'Prawda: także glicerol i kwasy tłuszczowe.', 'Fałsz: resynteza zachodzi w siateczce gładkiej.', 'Prawda: taka jest rola soli żółciowych.'],
   '337–338', 3, [70, 76])
wy(K, 'Która czynność NIE dzieje się w świetle jelita?',
   ['rozkład tłuszczu przez lipazy', 'powstawanie miceli', 'emulgowanie przez sole żółciowe', 'ponowna synteza triglicerydów'], 3,
   ['Lipazy działają w świetle.', 'Micele powstają w świetle.', 'Emulgowanie zachodzi w świetle.', 'Resynteza zachodzi w siateczce gładkiej enterocytu.'],
   '337–338', 1, [70, 76])
# ---------------------------------------------------------------- chylomikrony
K = 'k-jc-chylomikrony'
kol(K, 'Gdzie powstają chylomikrony i którędy opuszczają enterocyt?',
    ['Powstają w siateczce gładkiej i wychodzą przez szczyt komórki.', 'Powstają w aparacie Golgiego i wychodzą przez szczyt komórki.', 'Powstają w aparacie Golgiego i wychodzą powierzchnią podstawno-boczną.', 'Powstają w lizosomach i wychodzą powierzchnią podstawno-boczną.'],
    ['A i C są poprawne', 'B i D są poprawne'], 2,
    ['Fałsz: w siateczce gładkiej powstają triglicerydy.', 'Fałsz: nie wychodzą od strony światła.', 'Prawda: Golgi, potem wyjście podstawno-boczne.', 'Fałsz: kompleksy powstają w aparacie Golgiego.', 'Fałsz: zdanie A jest błędne.', 'Fałsz: B i D są błędne.'],
    '338–339', 2, [77, 78])
ko(K, 'Ułóż etapy powstawania i wyjścia chylomikronu.',
   ['Triglicerydy powstają w siateczce gładkiej.', 'Z apoproteinami tworzą kompleksy w aparacie Golgiego.', 'Pęcherzyki płyną do błony bocznej.', 'Egzocytoza wyrzuca chylomikrony z komórki.', 'Chylomikrony wędrują do blaszki właściwej.'],
   ['Od siateczki gładkiej przez Golgiego do błony bocznej i blaszki.'], '338–339', 1, [77, 78])
oc(K, 'Chylomikrony:',
   ['To kompleksy lipidów i białek.', 'Ich białkowymi składnikami są apoproteiny.', 'Komórka uwalnia je egzocytozą z boku.', 'Są tym samym co micele w świetle jelita.'],
   [1, 1, 1, 0], ['Prawda: lipidy i białka razem.', 'Prawda: tłuszcz łączy się z apoproteinami.', 'Prawda: wypuszczenie pęcherzyków z boku.', 'Fałsz: micele powstają w świetle z udziałem soli żółciowych.'],
   '338–339', 2, [116, 77, 78])
# ---------------------------------------------------------------- dwie drogi
K = 'k-jc-dwie-drogi'
kol(K, 'Którędy odpływa większość chylomikronów z kosmka?',
    ['Porowatymi naczyniami włosowatymi do krwi.', 'Laktealem, czyli włosowatym naczyniem limfatycznym w osi kosmka.', 'Przewodem gruczołu dwunastniczego.', 'Przez kryptę do światła jelita.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: tą drogą idą cukry i aminokwasy.', 'Prawda: większość chylomikronów trafia do lakteala.', 'Fałsz: to przewody gruczołów śluzowych.', 'Fałsz: chylomikrony nie wracają do światła.', 'Fałsz: zdanie A jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '337–339', 1, [283])
rz(K, 'Naczynia włosowate krwionośne czy lakteal?', ['naczynia krwionośne', 'lakteal'],
   ['Odbierają cukry proste.', 'Odbierają aminokwasy.', 'Zbiera większość chylomikronów.', 'Leży w rdzeniu kosmka.'],
   [0, 0, 1, 2], ['Cukry idą do krwi.', 'Aminokwasy idą do krwi.', 'Chylomikrony trafiają głównie do chłonki.', 'Oba układy są w rdzeniu kosmka.'],
   '335, 337, 348', 2, [283])
oc(K, 'Drogi z enterocytu:',
   ['Cukry proste i aminokwasy idą głównie laktealem.', 'Wszystkie bez wyjątku chylomikrony trafiają do lakteala.', 'Glicerol odpływa naczyniami krwionośnymi.', 'Aminokwasy opuszczają enterocyt od strony światła.'],
   [0, 0, 1, 0], ['Fałsz: odbierają je naczynia włosowate krwionośne.', 'Fałsz: trafia tam większość, nie wszystkie.', 'Prawda: glicerol idzie do krwi.', 'Fałsz: wychodzą powierzchnią podstawną.'],
   '337–339', 3, [283])
# ---------------------------------------------------------------- paneth
K = 'k-jc-paneth'
kol(K, 'Co zawierają ziarnistości komórek Panetha?',
    ['lizozym, fosfolipazę A2 i mucyny', 'lizozym, lipazę i defensyny', 'lizozym, fosfolipazę A2 i defensyny', 'pepsynogen, fosfolipazę A2 i defensyny'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: zamiast mucyn są defensyny.', 'Fałsz: chodzi o fosfolipazę A2, nie lipazę.', 'Prawda: trzy składniki ziaren.', 'Fałsz: pepsynogen nie jest ich produktem.', 'Fałsz: zdanie A jest błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '338', 3, [98, 99, 100])
oc(K, 'Komórki Panetha:',
   ['Leżą w podstawnej części krypt.', 'Leżą nad komórkami macierzystymi.', 'Są egzokrynne i mają kwasochłonne ziarnistości.', 'Należą do odporności nabytej, czyli swoistej.'],
   [1, 0, 1, 0], ['Prawda: dno krypty.', 'Fałsz: leżą poniżej komórek macierzystych.', 'Prawda: wydzielina z dużych kwasochłonnych ziaren.', 'Fałsz: są ważne w odporności wrodzonej.'],
   '338', 2, [93, 94, 95, 96, 102, 282])
kol(K, 'Czego spodziewać się po wyraźnym ubytku komórek Panetha?',
    ['Gorszej kontroli bakterii i ich namnożenia w jelicie.', 'Ścieńczenia glikokaliksu enterocytów.', 'Zmniejszenia rozkładu tłuszczów przez lipazy trzustki.', 'Zmniejszenia ilości śluzu w jelicie.'],
    ['B i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: te komórki rozkładają drobnoustroje.', 'Fałsz: glikokaliks należy do enterocytów.', 'Fałsz: lipazy trzustki nie pochodzą od Panetha.', 'Fałsz: śluz dają komórki kubkowe.', 'Fałsz: B i D są błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '338, 340', 1, [101, 102])
oc(K, 'Działanie wydzieliny komórek Panetha:',
   ['Jej składniki wiążą się z błoną drobnoustrojów.', 'Rozkładają ściany komórkowe bakterii.', 'Komórki te regulują mikrośrodowisko krypt.', 'Ziarnistości leżą przy podstawie komórki.'],
   [1, 1, 1, 0], ['Prawda: atakują błonę.', 'Prawda: niszczą też ścianę bakterii.', 'Prawda: wpływają na otoczenie krypty.', 'Fałsz: leżą w szczytowej części cytoplazmy.'],
   '338', 2, [97, 101, 103])
# ---------------------------------------------------------------- macierzyste
K = 'k-jc-macierzyste'
kol(K, 'Które zdanie o odnowie nabłonka jelita cienkiego jest prawdziwe?',
    ['Komórki dzielą się na szczytach kosmków i złuszczają w kryptach.', 'Komórki powstają w kryptach i przesuwają się na kosmek.', 'Macierzyste dają wyłącznie enterocyty.', 'Komórki kubkowe powstają z limfocytów nabłonka.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: jest odwrotnie, podziały zachodzą w kryptach.', 'Prawda: kierunek z krypty na kosmek.', 'Fałsz: dają wszystkie rodzaje komórek nabłonka.', 'Fałsz: powstają z komórek macierzystych.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '335, 340, 348', 1, [40, 281])
wy(K, 'Która komórka NIE wędruje z krypty w górę kosmka?', ['enterocyt', 'komórka kubkowa', 'komórka Panetha', 'komórka enteroendokrynowa'], 2,
   ['Enterocyty wspinają się na kosmek.', 'Komórki kubkowe wspinają się na kosmek.', 'Panetha zostaje na dnie gruczołu.', 'Enteroendokrynowe też opuszczają kryptę.'],
   '340, 348', 2, [281])
oc(K, 'Komórki macierzyste i ich potomstwo:',
   ['Są pluripotentne i tkwią w nabłonku krypt.', 'Dają głównie komórki kubkowe i enterocyty.', 'Nabłonek pokrywający kosmki jest jednowarstwowy walcowaty.', 'W kryptach nie ma żadnych zróżnicowanych komórek.'],
   [1, 1, 1, 0], ['Prawda: pluripotentne, w kryptach.', 'Prawda: to główne potomstwo, także Panetha.', 'Prawda: jedna warstwa walcowatych komórek.', 'Fałsz: krypty mają też komórki zróżnicowane.'],
   '335, 348', 2, [31, 40, 281])
# ---------------------------------------------------------------- sploty
K = 'k-jc-auerbach'
kol(K, 'Gdzie leży splot Auerbacha w jelicie cienkim?',
    ['W błonie podśluzowej.', 'Między warstwą okrężną a podłużną błony mięśniowej.', 'W blaszce właściwej błony śluzowej.', 'Pod błoną surowiczą, na zewnątrz mięśni.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: tam leży splot Meissnera.', 'Prawda: między dwiema warstwami mięśni.', 'Fałsz: blaszka właściwa nie zawiera tego splotu.', 'Fałsz: splot leży między warstwami mięśni.', 'Fałsz: A jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '342', 1, [162])
oc(K, 'Sploty nerwowe jelita cienkiego:',
   ['Neurony w podśluzówce tworzą splot Meissnera.', 'Silnymi ruchami perystaltycznymi steruje splot Auerbacha.', 'Neurony obu splotów należą wyłącznie do układu autonomicznego.', 'Razem tworzą rozbudowany jelitowy układ nerwowy.'],
   [1, 1, 0, 1], ['Prawda: splot podśluzówkowy.', 'Prawda: to splot błony mięśniowej.', 'Fałsz: należą do niego głównie, nie wyłącznie.', 'Prawda: tak powstaje jelitowy układ nerwowy.'],
   '340, 342, 348', 3, [142, 163, 164, 285])
kol(K, 'Jaka błona okrywa jelito cienkie z zewnątrz?',
    ['wyłącznie przydanka', 'głównie przydanka, miejscami surowicza', 'głównie błona surowicza', 'nabłonek wielowarstwowy płaski'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: przeważa błona surowicza.', 'Fałsz: proporcja jest odwrotna.', 'Prawda: głównie surowicza.', 'Fałsz: to nie jest błona zewnętrzna jelita.', 'Fałsz: A i D są błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '347', 2, [272])
# ---------------------------------------------------------------- M i Peyer
K = 'k-jc-malt'
kol(K, 'Która cecha najlepiej opisuje komórkę M?',
    ['Kieszonka w części szczytowej, wypełniona limfocytami.', 'Kieszonka w części podstawno-bocznej, z limfocytami i makrofagami.', 'Kieszonka w części podstawno-bocznej, z mucynami.', 'Rąbek gęstszy niż u enterocytu i duże ziarnistości.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: kieszonka jest podstawno-boczna, nie szczytowa.', 'Prawda: wpuklona błona z limfocytami i makrofagami.', 'Fałsz: w kieszonce są komórki odpornościowe.', 'Fałsz: to nie jest cecha komórki M.', 'Fałsz: A jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '340', 3, [131, 132])
oc(K, 'Komórki M i ich położenie:',
   ['Występują głównie w jelicie krętym.', 'Pokrywają grudki chłonne i kępki Peyera.', 'Przenoszą drobnoustroje przez nabłonek.', 'Ich pobieranie drobnoustrojów nie ma znaczenia dla obrony.'],
   [1, 1, 1, 0], ['Prawda: głównie, nie wyłącznie.', 'Prawda: leżą w śluzówce nad grudkami.', 'Prawda: to ich specjalizacja.', 'Fałsz: to ważna część obrony śluzówki.'],
   '340', 2, [128, 129, 130, 133])
kol(K, 'Czym są kępki Peyera?',
    ['Skupiskami grudek chłonnych w jelicie czczym, w mięśniówce.', 'Dużymi skupiskami grudek chłonnych w jelicie krętym.', 'Skupiskami gruczołów śluzowych w dwunastnicy.', 'Pojedynczymi komórkami nabłonka przenoszącymi drobnoustroje.'],
    ['B i D są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: są w jelicie krętym, nie w mięśniówce.', 'Prawda: duże skupiska grudek, pod komórkami M.', 'Fałsz: to gruczoły Brunnera.', 'Fałsz: to opis komórki M.', 'Fałsz: D jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '342', 1, [158, 159, 160])
# ---------------------------------------------------------------- celiakia i Crohn
K = 'k-jc-crohn'
rz(K, 'Celiakia czy choroba Crohna?', ['celiakia', 'Crohn'],
   ['Reakcja przeciw glutenowi lub innym białkom zbóż.', 'Przyczyna słabo poznana: geny, środowisko, odporność.', 'Upośledza wchłanianie.', 'Zapalenie może objąć wszystkie warstwy ściany.', 'Najczęściej zajmuje jelito kręte lub okrężnicę.'],
   [0, 1, 2, 1, 1], ['Gluten to przyczyna celiakii.', 'Tak opisano chorobę Crohna.', 'Obie choroby mogą upośledzać wchłanianie.', 'To cecha Crohna.', 'To typowe miejsce Crohna.'],
   '335, 342', 2, [172, 174, 176, 293, 294])
kol(K, 'Które zdanie o celiakii jest prawdziwe?',
    ['Uszkadza kosmki jelita cienkiego i daje zespół złego wchłaniania.', 'Uszkadza krypty jelita grubego i daje zaparcia.', 'Wywołuje ją infekcja bakteryjna komórek Panetha.', 'Dotyczy głównie błony mięśniowej jelita cienkiego.'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: kosmki, enterocyty i złe wchłanianie.', 'Fałsz: chodzi o jelito cienkie.', 'Fałsz: to reakcja immunologiczna na gluten.', 'Fałsz: to choroba błony śluzowej.', 'Fałsz: D jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '335', 1, [291, 292, 295])
oc(K, 'Choroba Leśniowskiego-Crohna:',
   ['To przewlekła choroba zapalna jelit.', 'Cechuje ją nadmierna aktywność limfocytów.', 'Zapalenie zawsze ogranicza się do błony śluzowej.', 'Może powodować ból, krwawienia i biegunkę.'],
   [1, 1, 0, 1], ['Prawda: przewlekłe zapalenie.', 'Prawda: limfocyty są nadmiernie czynne.', 'Fałsz: może zająć jedną lub wszystkie warstwy.', 'Prawda: także zaburzenia wchłaniania.'],
   '342', 2, [171, 175, 176, 177])
# ================================================================ D
K = 'k-d-tab-cienkie'
kol(K, 'Na preparacie widać gruczoły śluzowe w podśluzówce i kosmki. To:',
    ['dwunastnica', 'jelito czcze', 'jelito kręte', 'okrężnica'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: gruczoły Brunnera wskazują dwunastnicę.', 'Fałsz: czcze nie ma takiego wyróżnika.', 'Fałsz: kręte poznaje się po kępkach Peyera.', 'Fałsz: okrężnica nie ma kosmków.', 'Fałsz: B jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '340, 347', 1, [22])
rz(K, 'Dwunastnica czy jelito kręte?', ['dwunastnica', 'kręte'],
   ['Gruczoły dwunastnicze w podśluzówce.', 'Duże kępki Peyera.', 'Kosmki i krypty w śluzówce.', 'Komórki M pokrywają grudki chłonne.'],
   [0, 1, 2, 1], ['Brunnera mają dwunastnica.', 'Kępki Peyera wskazują kręte.', 'Oba odcinki je mają.', 'To głównie jelito kręte.'],
   '340, 342', 2, [22, 270])
oc(K, 'Rozpoznawanie odcinków jelita cienkiego:',
   ['Mięśniówka dobrze różnicuje wszystkie trzy odcinki.', 'Trzy odcinki mają w większości wspólne cechy histologiczne.', 'Podśluzówka zawiera większe naczynia krwionośne i limfatyczne.', 'Kosmki występują wyłącznie w jelicie czczym.'],
   [0, 1, 1, 0], ['Fałsz: mięśniówka nie ma cech różnicujących.', 'Prawda: dlatego liczą się szczegóły.', 'Prawda: tam biegną większe naczynia.', 'Fałsz: mają je wszystkie trzy odcinki.'],
   '335, 340, 347', 2, [22, 141, 271])
# ---------------------------------------------------------------- sluzowka
K = 'k-d-sluzowka'
kol(K, 'Czego NIE ma błona śluzowa jelita grubego?',
    ['kosmków', 'gruczołów jelitowych', 'komórek kubkowych', 'komórek absorpcyjnych'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: jelito grube nie ma kosmków.', 'Fałsz: gruczoły wypełniają całą śluzówkę.', 'Fałsz: komórek kubkowych jest dużo.', 'Fałsz: kolonocyty są obecne.', 'Fałsz: B jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '342', 1, [183, 189])
kol(K, 'Gdzie w jelicie grubym występują większe fałdy?',
    ['w kątnicy', 'w okrężnicy poprzecznej', 'w okrężnicy esowatej', 'w odbytnicy'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 3,
    ['Fałsz: kątnica ma najwyżej płytkie fałdy.', 'Fałsz: tu dużych fałdów nie ma.', 'Fałsz: także tu nie ma większych fałdów.', 'Prawda: odbytnica to wyjątek.', 'Fałsz: B i C są błędne.', 'Fałsz: zdanie D jest poprawne.'],
    '342', 2, [184])
li(K, 'Jak długie jest jelito grube w porównaniu z cienkim?',
   ['więcej niż połowa', 'mniej niż jedna trzecia', 'dokładnie jedna czwarta', 'prawie tyle samo'], 1,
   ['Jest dużo krótsze niż połowa.', 'Zgadza się: mniej niż jedna trzecia.', 'Tak dokładnej wartości nie podano.', 'Jelito grube jest wyraźnie krótsze.'],
   '342', 3, [185])
oc(K, 'Gruczoły jelitowe jelita grubego:',
   ['Występują na całej długości jelita grubego.', 'Są krótkie, proste i cewkowe.', 'Są ich miliony.', 'Są silnie rozgałęzione i leżą w podśluzówce.'],
   [1, 1, 1, 0], ['Prawda: śluzówkę gęsto wypełniają gruczoły.', 'Prawda: proste cewki.', 'Prawda: liczone w milionach.', 'Fałsz: proste, w błonie śluzowej.'],
   '342, 349', 2, [189, 287])
# ---------------------------------------------------------------- malt D
K = 'k-d-malt'
kol(K, 'Skąd bierze się obfitość tkanki MALT w jelicie grubym?',
    ['Z dużej liczby kosmków, które trzeba chronić.', 'Z dużej populacji bakterii w świetle jelita.', 'Z obecności komórek Panetha w kryptach.', 'Z obecności gruczołów dwunastniczych.'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: jelito grube nie ma kosmków.', 'Prawda: liczne bakterie w świetle.', 'Fałsz: tego związku karta nie podaje.', 'Fałsz: te gruczoły są w dwunastnicy.', 'Fałsz: A jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '343', 1, [202])
oc(K, 'Tkanka limfatyczna okrężnicy:',
   ['Blaszka właściwa jest bogata w komórki limfatyczne i grudki.', 'Grudki nigdy nie przekraczają granicy błony śluzowej.', 'Limfocyty można zobaczyć także w obrębie nabłonka.', 'Grudki często sięgają do błony podśluzowej.'],
   [1, 0, 1, 1], ['Prawda: dużo limfocytów i grudek.', 'Fałsz: często sięgają podśluzówki.', 'Prawda: limfocyty siedzą też między komórkami nabłonka.', 'Prawda: grudki schodzą w głąb ściany.'],
   '343, 346', 2, [200, 201, 257])
wy(K, 'Które zdanie o limfocytach jelita grubego jest fałszywe?',
   ['Wiele wolnych limfocytów otacza gruczoły jelitowe.', 'Limfocyty trafiają się też w samym nabłonku.', 'Grudki chłonne występują w blaszce właściwej.', 'Grudki występują tylko w błonie mięśniowej.'], 3,
   ['To prawda: blaszka właściwa jest ich pełna.', 'To prawda: widać je w nabłonku.', 'To prawda: tam leżą grudki.', 'Grudki leżą w blaszce właściwej i podśluzówce.'],
   '343, 346', 1, [200, 201])
# ---------------------------------------------------------------- wyrostek
K = 'k-d-wyrostek'
kol(K, 'Jak wyrostek robaczkowy wchłania?',
    ['Bardzo intensywnie, dzięki gęstym kosmkom.', 'Minimalnie, a jego ważną rolą jest tkanka MALT.', 'Tak jak jelito kręte, składniki odżywcze.', 'Jest głównym miejscem pobierania wody w jelicie grubym.'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: kosmków tam nie ma.', 'Prawda: minimalne wchłanianie, ważny składnik MALT.', 'Fałsz: to nie jest narząd wchłaniania.', 'Fałsz: jego funkcja wchłaniania jest minimalna.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '343', 1, [203])
rz(K, 'Wyrostek robaczkowy czy jelito kręte?', ['wyrostek', 'kręte'],
   ['Ma prawie zerowe wchłanianie.', 'Ma kępki Peyera pod komórkami M.', 'Zawiera tkankę limfatyczną błon śluzowych.', 'Jest częścią jelita grubego.'],
   [0, 1, 2, 0], ['Wyrostek wchłania minimalnie.', 'Kępki Peyera należą do jelita krętego.', 'Obie struktury mają MALT.', 'Wyrostek należy do jelita grubego.'],
   '340, 343', 2, [203])
oc(K, 'Trzy miejsca obrony jelit:',
   ['Wyrostek jest przedłużeniem kątnicy.', 'Wyrostek należy do jelita cienkiego.', 'Komórki M leżą przede wszystkim w okrężnicy.', 'Grudki okrężnicy często sięgają podśluzówki.'],
   [1, 0, 0, 1], ['Prawda: cienkie przedłużenie kątnicy.', 'Fałsz: to część jelita grubego.', 'Fałsz: głównie w jelicie krętym.', 'Prawda: sięgają w głąb ściany.'],
   '340, 343–344', 2, [203])
# ---------------------------------------------------------------- tasmy
K = 'k-d-tasmy'
kol(K, 'W której warstwie ściany okrężnicy leżą taśmy?',
    ['w blaszce właściwej błony śluzowej', 'w błonie mięśniowej, w warstwie zewnętrznej podłużnej', 'w błonie mięśniowej, w warstwie okrężnej', 'w błonie surowiczej'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: taśmy to mięśnie, nie blaszka właściwa.', 'Prawda: trzy pasma warstwy podłużnej.', 'Fałsz: chodzi o warstwę podłużną.', 'Fałsz: surowicza leży na zewnątrz mięśni.', 'Fałsz: A i D są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '343', 2, [205, 206])
li(K, 'Ile taśm mięśniowych ma okrężnica?', ['dwie', 'trzy', 'cztery', 'sześć'], 1,
   ['Pasm jest więcej niż dwa.', 'Zgadza się: trzy oddzielne pasma.', 'Pasm jest mniej niż cztery.', 'Pasm jest tylko trzy.'],
   '343', 1, [206])
oc(K, 'Ściana okrężnicy z zewnątrz:',
   ['Haustra to workowate wypuklenia ułożone w szeregu.', 'Taśmy wytwarzają falę przesuwającą kał do odbytnicy.', 'Przyczepki sieciowe to grudki tłuszczu na surowiczej.', 'Taśmy to pasma mięśni poprzecznie prążkowanych.'],
   [1, 1, 1, 0], ['Prawda: szereg wypukleń ściany.', 'Prawda: fala perystaltyczna ku odbytnicy.', 'Prawda: drobne, uszypułowane grudki tłuszczu.', 'Fałsz: to pasma mięśni gładkich.'],
   '342–343, 349', 2, [187, 208, 288])
# ---------------------------------------------------------------- gruczoly
K = 'k-d-gruczoly'
kol(K, 'Gdzie leżą komórki macierzyste gruczołu jelita grubego?',
    ['w dolnej jednej trzeciej gruczołu', 'w górnej jednej trzeciej gruczołu', 'w środkowej jednej trzeciej gruczołu', 'tylko na powierzchni śluzówki'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: dolna jedna trzecia każdego gruczołu.', 'Fałsz: leżą w dolnej części.', 'Fałsz: nie w środku, lecz u dołu.', 'Fałsz: nie na powierzchni.', 'Fałsz: C jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '343', 2, [196])
oc(K, 'Komórki gruczołów i powierzchni jelita grubego:',
   ['Są wśród nich komórki absorpcyjne.', 'Komórek enteroendokrynowych jest najwięcej.', 'Komórek kubkowych przybywa w stronę odbytnicy.', 'Gruczoły wyścielają także komórki kubkowe.'],
   [1, 0, 1, 1], ['Prawda: kolonocyty.', 'Fałsz: enteroendokrynowych jest niewiele.', 'Prawda: coraz liczniejsze wzdłuż okrężnicy.', 'Prawda: kubkowe są w gruczołach.'],
   '342–343', 2, [190, 195])
wy(K, 'Której komórki nie wymienia się w gruczołach okrężnicy?', ['kolonocyt', 'komórka kubkowa', 'komórka Panetha', 'komórka enteroendokrynowa'], 2,
   ['Kolonocyty są w gruczołach.', 'Kubkowe są w gruczołach.', 'Komórki Panetha opisuje się w kryptach jelita cienkiego.', 'Enteroendokrynowe są, choć nieliczne.'],
   '342', 2, [190])
# ---------------------------------------------------------------- kolonocyt
K = 'k-d-kolonocyt'
kol(K, 'Na co wskazują poszerzone przestrzenie między kolonocytami?',
    ['na aktywne wydzielanie śluzu', 'na aktywne wchłanianie płynów', 'na trawienie tłuszczów', 'na złuszczanie nabłonka'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: śluz dają komórki kubkowe.', 'Prawda: oznaka aktywnego wchłaniania płynów.', 'Fałsz: kolonocyty nie trawią tłuszczów.', 'Fałsz: to nie jest oznaka złuszczania.', 'Fałsz: A i D są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '342', 2, [193])
oc(K, 'Kolonocyty:',
   ['Są walcowatymi komórkami absorpcyjnymi.', 'Pobierają z treści wodę i elektrolity.', 'Ich mikrokosmki tworzą równy, gęsty rąbek z glikokaliksem.', 'Mają wyłącznie funkcję wydzielniczą.'],
   [1, 1, 0, 0], ['Prawda: walcowate i wchłaniające.', 'Prawda: to ich zadanie.', 'Fałsz: mikrokosmki są krótkie i nieregularne.', 'Fałsz: ich rolą jest wchłanianie.'],
   '342, 346', 1, [178, 191])
kol(K, 'W którym narządzie zaburzone odbieranie wody z kału grozi biegunką?',
    ['dwunastnica', 'jelito kręte', 'okrężnica', 'kanał odbytu'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: kał tworzy się w jelicie grubym.', 'Fałsz: chodzi o jelito grube.', 'Prawda: okrężnica odbiera wodę z treści.', 'Fałsz: to nie miejsce odbierania wody.', 'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '342', 1, [178, 191])
# ---------------------------------------------------------------- kolonocyt-enterocyt
K = 'k-d-kolonocyt-enterocyt'
rz(K, 'Enterocyt czy kolonocyt?', ['enterocyt', 'kolonocyt'],
   ['Mikrokosmki krótkie i nieregularne.', 'Rąbek z glikokaliksem i disacharydazami.', 'Szerokie przestrzenie boczne po wchłanianiu płynów.', 'Walcowaty kształt i wchłaniająca rola.', 'Pracuje głównie przy wodzie i elektrolitach.'],
   [1, 0, 1, 2, 1], ['To opis kolonocytu.', 'To enterocyt.', 'To kolonocyt.', 'Obie komórki są walcowate i wchłaniają.', 'To kolonocyt.'],
   '337, 342', 2, [192])
kol(K, 'Która cecha wskazuje, że oglądasz kolonocyt, nie enterocyt?',
    ['mikrokosmki krótkie i nieregularne', 'obecność jądra komórkowego', 'walcowaty kształt', 'mikrokosmki od strony światła'],
    ['C i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: enterocyt ma gęsty, równy rąbek.', 'Fałsz: jądro mają obie komórki.', 'Fałsz: obie są walcowate.', 'Fałsz: mikrokosmki ma każda z nich.', 'Fałsz: C i D pasują do obu.', 'Fałsz: zdanie A wystarcza do rozróżnienia.'],
    '342', 2, [192])
oc(K, 'Porównanie komórek wchłaniających:',
   ['Enterocyt leży na kosmkach jelita cienkiego.', 'Kolonocyt siedzi w gruczołach i na powierzchni jelita grubego.', 'Kolonocyt ma enzymy rąbka, a enterocyt ich nie ma.', 'Obie komórki powstają z limfocytów.'],
   [1, 1, 0, 0], ['Prawda: enterocyt to komórka kosmka.', 'Prawda: tam są kolonocyty.', 'Fałsz: enzymy powierzchniowe ma enterocyt.', 'Fałsz: powstają z komórek macierzystych.'],
   '335, 338, 342', 2, [192])
# ---------------------------------------------------------------- rak
K = 'k-d-rak'
kol(K, 'Z jakiej zmiany rozwija się najpierw rak jelita grubego?',
    ['z zapalonego uchyłka', 'z łagodnego polipa gruczolakowatego', 'z żylaka odbytu', 'z grudki chłonnej blaszki właściwej'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: uchyłki to przepukliny ściany.', 'Prawda: łagodne polipy nabłonka śluzówki.', 'Fałsz: żylaki to poszerzone naczynia.', 'Fałsz: chodzi o nabłonek, nie o grudki.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '343', 1, [210])
oc(K, 'Rak i polipy jelita grubego:',
   ['Rak jest gruczolakorakiem.', 'Polipy zwykle występują w kątnicy i wstępnicy.', 'Mało błonnika wydłuża kontakt śluzówki z toksynami.', 'Do przesiewu służy m.in. test na krew utajoną w kale.'],
   [1, 0, 1, 1], ['Prawda: typ gruczołowy.', 'Fałsz: zwykle w odbytnicy, esicy i dalszej zstępnicy.', 'Prawda: mniej stolca, dłuższy kontakt.', 'Prawda: obok endoskopii.'],
   '343', 2, [209, 211, 213, 215])
kol(K, 'Które badania potwierdzają obecność polipów?',
    ['gastroskopia i test Schillinga', 'sigmoidoskopia lub kolonoskopia', 'badanie śliny i moczu', 'zdjęcie zębów'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: to nie badania jelita grubego.', 'Prawda: endoskopia końcowego odcinka jelit.', 'Fałsz: nie wykrywają polipów.', 'Fałsz: nie dotyczy jelita grubego.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '343', 1, [214])
# ---------------------------------------------------------------- uchylki
K = 'k-d-uchylki'
kol(K, 'Gdzie powstają uchyłki okrężnicy?',
    ['w obrębie samych taśm okrężnicy', 'pomiędzy taśmami okrężnicy', 'w słupach odbytu', 'w grudkach chłonnych wyrostka'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: powstają w przerwach między taśmami.', 'Prawda: między pasmami mięśni podłużnych.', 'Fałsz: słupy należą do kanału odbytu.', 'Fałsz: to nie dotyczy grudek.', 'Fałsz: A jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '345', 2, [249])
wy(K, 'Która przyczyna uchyłkowatości NIE jest wymieniana?',
   ['wady budowy ściany jelita', 'wysokie ciśnienie w świetle', 'przewlekłe zaparcia', 'niedobór komórek Panetha'], 3,
   ['To jedna z podanych przyczyn.', 'To jedna z podanych przyczyn.', 'To jedna z podanych przyczyn.', 'Komórki Panetha nie mają z tym związku.'],
   '345', 2, [250, 251, 252])
oc(K, 'Uchyłkowatość i zapalenie uchyłków:',
   ['Uchyłkowatość to uwypuklenia ściany jelita grubego.', 'Zapalenie uchyłków może wywołać uwięźnięty kał.', 'Przyczyną może być przewlekłe zaparcie.', 'Uchyłek i haustrum to to samo.'],
   [1, 1, 1, 0], ['Prawda: przepuklina błony między taśmami.', 'Prawda: miejscowy stan zapalny.', 'Prawda: jedna z trzech przyczyn.', 'Fałsz: haustra są prawidłowe, uchyłki chorobowe.'],
   '345', 2, [249, 252, 253])
# ---------------------------------------------------------------- odbytnica
K = 'k-d-odbytnica'
kol(K, 'Jak zmienia się nabłonek na granicy odbytnicy i kanału odbytu?',
    ['Walcowaty jednowarstwowy stopniowo przechodzi w przejściowy.', 'Walcowaty jednowarstwowy nagle przechodzi w wielowarstwowy płaski.', 'Płaski wielowarstwowy nagle przechodzi w walcowaty.', 'Walcowaty jednowarstwowy przechodzi w sześcienny dwuwarstwowy.'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: zmiana jest nagła, w nabłonek płaski.', 'Prawda: nagle w wielowarstwowy płaski.', 'Fałsz: kierunek jest odwrotny.', 'Fałsz: chodzi o wielowarstwowy płaski.', 'Fałsz: C jest błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '345, 349', 2, [244, 289])
rz(K, 'Odbytnica czy kanał odbytu?', ['odbytnica', 'kanał odbytu'],
   ['Nabłonek jednowarstwowy walcowaty.', 'Nabłonek wielowarstwowy płaski.', 'Słupy odbytu i zatoki żylne.', 'Na zewnątrz przydanka.'],
   [0, 1, 1, 2], ['Walcowaty jest w odbytnicy.', 'Płaski jest w kanale.', 'Należą do kanału.', 'Na tym poziomie obie okrywa przydanka.'],
   '345–347', 2, [276, 274])
oc(K, 'Zewnętrzne warstwy końcowego odcinka jelita:',
   ['Jelito grube okrywa głównie błona surowicza.', 'Na wysokości odbytnicy występuje przydanka.', 'Kanał odbytu okrywa błona surowicza.', 'Kanał odbytu okrywa przydanka.'],
   [1, 1, 0, 1], ['Prawda: przeważa surowicza.', 'Prawda: na wysokości odbytnicy jest przydanka.', 'Fałsz: kanał ma przydankę.', 'Prawda: przydanka na zewnątrz.'],
   '347', 3, [274, 276])
# ---------------------------------------------------------------- slupy
K = 'k-d-slupy'
kol(K, 'Czym są słupy odbytu?',
    ['okrężnymi fałdami śluzówki i podśluzówki odbytnicy', 'podłużnymi fałdami błony śluzowej i podśluzowej kanału odbytu', 'pasmami mięśni poprzecznie prążkowanych', 'grudkami tłuszczu na błonie surowiczej'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: fałdy są podłużne i w kanale.', 'Prawda: podłużne fałdy kanału.', 'Fałsz: to fałdy błon, nie mięśnie.', 'Fałsz: to przyczepki sieciowe.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest poprawne.'],
    '345', 1, [245])
oc(K, 'Unaczynienie kanału odbytu:',
   ['Śluzówka i podśluzówka są bardzo bogato unaczynione.', 'Blaszka właściwa i podśluzówka słupów mają zatoki splotu żylnego.', 'Zatoki splotu żylnego leżą w błonie mięśniowej.', 'Żylaki to nadmierne wypełnienie tych naczyń.'],
   [1, 1, 0, 1], ['Prawda: mocne unaczynienie.', 'Prawda: zatoki splotu żylnego odbytu.', 'Fałsz: leżą w blaszce właściwej i podśluzówce.', 'Prawda: tak powstają żylaki.'],
   '345', 2, [226, 236, 246])
wy(K, 'Który czynnik NIE należy do podanych przyczyn żylaków?', ['dieta uboga w błonnik', 'zaparcia', 'długotrwałe siedzenie', 'nadmiar glutenu'], 3,
   ['To jedna z przyczyn.', 'To jedna z przyczyn.', 'To jedna z przyczyn.', 'Gluten wiąże się z celiakią, nie z żylakami.'],
   '345', 1, [237, 238, 239])
kol(K, 'Który zestaw podaje przyczyny żylaków odbytu?',
    ['mało błonnika, zaparcia, siedzenie, parcie przy defekacji', 'dużo błonnika, biegunka, ruch, parcie przy defekacji', 'mało tłuszczu, zaparcia, siedzenie, picie kawy', 'gluten, zaparcia, siedzenie, infekcja'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: cztery typowe czynniki.', 'Fałsz: chodzi o mało błonnika i zaparcia.', 'Fałsz: tłuszcz i kawa nie są wymienione.', 'Fałsz: gluten dotyczy celiakii.', 'Fałsz: D jest błędne.', 'Fałsz: zdanie A jest poprawne.'],
    '345', 2, [237, 238, 239, 240])
# ---------------------------------------------------------------- zwieracze
K = 'k-d-zwieracz-wew'
rz(K, 'Zwieracz wewnętrzny czy zewnętrzny?', ['wewnętrzny', 'zewnętrzny'],
   ['Pogrubiała okrężna warstwa błony mięśniowej.', 'Mięśnie poprzecznie prążkowane.', 'Zależny od woli.', 'Uczestniczy w wydalaniu kału.'],
   [0, 1, 1, 2], ['Wewnętrzny powstaje z warstwy okrężnej.', 'Zewnętrzny jest prążkowany.', 'Wola steruje zewnętrznym.', 'Oba biorą w tym udział.'],
   '344–345', 2, [230, 231, 248, 275])
kol(K, 'Z czego powstaje zwieracz wewnętrzny odbytu?',
    ['z taśm okrężnicy', 'z zewnętrznej warstwy podłużnej', 'z okrężnej warstwy błony mięśniowej odbytnicy', 'z mięśni szkieletowych'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: taśmy to warstwa podłużna.', 'Fałsz: chodzi o warstwę okrężną.', 'Prawda: pogrubiona warstwa okrężna blisko odbytu.', 'Fałsz: to budulec zwieracza zewnętrznego.', 'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest poprawne.'],
    '344–345', 2, [230, 275])
oc(K, 'Zwieracze odbytu:',
   ['Zewnętrzny tworzą mięśnie zależne od woli.', 'Wewnętrzny zbudowany jest z mięśni poprzecznie prążkowanych.', 'Zewnętrzny leży dalej w kanale odbytu.', 'Defekacja zależy od woli dzięki zwieraczowi wewnętrznemu.'],
   [1, 0, 1, 0], ['Prawda: mięśnie szkieletowe.', 'Fałsz: to przedłużenie mięśniówki jelita.', 'Prawda: dalsza część kanału.', 'Fałsz: decyduje zwieracz zewnętrzny.'],
   '344–345, 349', 3, [231, 248])

# ---------------- korekty: rozklad odpowiedzi (E/F w ok. 1/3 pytan kolokwium, rozna liczba prawdziwych w "ocen")
def _znajdz(karta, typ, p):
    h = [q for q in P if q['karta'] == karta and q['typ'] == typ and q['p'] == p]
    assert len(h) == 1, (karta, typ, p); return h[0]
def _ef(karta, p, zdania, prawda, pary, ef_miejsce=None, nowe_p=None):
    """zdania: 4 x (tekst, dlaczego); prawda: indeksy prawdziwych (0 albo 2); pary: tekst opcji laczonej"""
    q = _znajdz(karta, 'kolokwium', p)
    q['odp'] = [z[0] for z in zdania]
    lit = 'ABCD'
    if prawda:
        a, b = prawda
        e, f = f'{lit[a]} i {lit[b]} są poprawne', 'wszystkie są niepoprawne'
        de = f'Prawda: poprawne są właśnie zdania {lit[a]} i {lit[b]}.'
        df = f'Fałsz: zdania {lit[a]} i {lit[b]} są poprawne.'
        dobra = e
    else:
        e, f = 'wszystkie są niepoprawne', pary
        de = 'Prawda: każde z czterech zdań zawiera błąd.'
        df = 'Fałsz: żadne z czterech zdań nie jest prawdziwe.'
        dobra = e
    opcje = [(e, de), (f, df)]
    if ef_miejsce == 1: opcje.reverse()
    q['ef'] = [o[0] for o in opcje]
    q['ok'] = 4 + q['ef'].index(dobra)
    q['dlaczego'] = [z[1] for z in zdania] + [o[1] for o in opcje]
    if nowe_p: q['p'] = nowe_p

_ef('k-jc-brunner', 'Które zdanie o gruczołach dwunastniczych jest prawdziwe?',
    [('Są w całości śluzowe.', 'Prawda: nie mają części surowiczej.'), ('Mają części surowicze i śluzowe.', 'Fałsz: są całkowicie śluzowe.'),
     ('Ich wydzielina ma odczyn wyraźnie zasadowy.', 'Prawda: pH 8,1–9,3.'), ('Ich płaciki leżą głównie w błonie mięśniowej.', 'Fałsz: leżą w podśluzówce, częściowo w śluzówce.')], (0, 2), None)
_ef('k-jc-kosmek-naczynia', 'Które zdanie o rdzeniu kosmka jelitowego jest prawdziwe?',
    [('Naczynia włosowate rdzenia mają ciągłą, nieporowatą ścianę.', 'Fałsz: ich ściana jest porowata.'), ('Rdzeń tworzy tkanka łączna zbita błony podśluzowej.', 'Fałsz: to tkanka łączna luźna blaszki właściwej.'),
     ('Włókna mięśniowe rdzenia są poprzecznie prążkowane.', 'Fałsz: to włókna mięśni gładkich.'), ('Lakteal to naczynie krwionośne w osi kosmka.', 'Fałsz: lakteal jest naczyniem limfatycznym.')], (), 'A i C są poprawne', nowe_p='Które zdanie o środku kosmka jelitowego jest prawdziwe?')
_ef('k-jc-paneth', 'Co zawierają ziarnistości komórek Panetha?',
    [('lizozym i fosfolipazę A2', 'Prawda: oba są w ziarnach.'), ('defensyny', 'Prawda: to trzeci składnik ziaren.'),
     ('mucyny glikoproteinowe', 'Fałsz: mucyny wydzielają komórki kubkowe.'), ('pepsynogen', 'Fałsz: pepsynogen nie jest ich produktem.')], (0, 1), None)
_ef('k-jc-dokrewne', 'Jak działa komórka enteroendokrynowa typu otwartego?',
    [('Jest przykryta sąsiadami i nie sięga światła.', 'Fałsz: to opis typu zamkniętego.'), ('Uwalnia hormon od szczytu, do światła jelita.', 'Fałsz: uwalnianie zachodzi po stronie podstawnej.'),
     ('Wydziela do światła mucyny tworzące śluz.', 'Fałsz: to zadanie komórek kubkowych.'), ('Chemoreceptory ma wyłącznie przy błonie podstawnej.', 'Fałsz: chemoreceptory są na szczycie, w świetle.')], (), 'B i D są poprawne', ef_miejsce=1)
_ef('k-jc-malt', 'Która cecha najlepiej opisuje komórkę M?',
    [('Kieszonkę ma w części podstawno-bocznej.', 'Prawda: błona wpukla się od tej strony.'), ('Kieszonka mieści limfocyty i makrofagi.', 'Prawda: tam czekają komórki odpornościowe.'),
     ('Występuje przede wszystkim w jelicie czczym.', 'Fałsz: głównie w jelicie krętym.'), ('Ma rąbek gęstszy niż enterocyt.', 'Fałsz: karta nie przypisuje jej takiego rąbka.')], (0, 1), None, nowe_p='Które zdania o komórce M są prawdziwe?')
_ef('k-jc-malt', 'Czym są kępki Peyera?',
    [('To gruczoły śluzowe w podśluzówce dwunastnicy.', 'Fałsz: to opis gruczołów Brunnera.'), ('To duże skupiska grudek chłonnych w jelicie krętym.', 'Prawda: taka jest ich definicja.'),
     ('To pojedyncze komórki nabłonka przenoszące drobnoustroje.', 'Fałsz: tak działają komórki M.'), ('Leżą pod nabłonkiem z komórkami M.', 'Prawda: komórki M je pokrywają.')], (1, 3), None, ef_miejsce=1)
_ef('k-jc-crohn', 'Które zdanie o celiakii jest prawdziwe?',
    [('Celiakia uszkadza przede wszystkim błonę mięśniową jelita.', 'Fałsz: to zaburzenie błony śluzowej.'), ('Celiakię wywołuje zakażenie komórek Panetha.', 'Fałsz: to reakcja immunologiczna na gluten.'),
     ('Celiakia jest ostrą chorobą jelita grubego.', 'Fałsz: to przewlekła choroba jelita cienkiego.'), ('W celiakii uszkodzone enterocyty wchłaniają więcej.', 'Fałsz: wchłanianie substancji odżywczych maleje.')], (), 'A i D są poprawne')
_ef('k-jc-auerbach', 'Gdzie leży splot Auerbacha w jelicie cienkim?',
    [('Leży w błonie podśluzowej.', 'Fałsz: tam jest splot Meissnera.'), ('Leży między okrężną a podłużną warstwą mięśni.', 'Prawda: to jego miejsce.'),
     ('Steruje przede wszystkim ruchem kosmków.', 'Fałsz: to robi splot Meissnera.'), ('Odpowiada za silne ruchy perystaltyczne.', 'Prawda: napędza perystaltykę.')], (1, 3), None, nowe_p='Które zdania o splocie Auerbacha są prawdziwe?')
_ef('k-jc-chylomikrony', 'Gdzie powstają chylomikrony i którędy opuszczają enterocyt?',
    [('Kompleksy z apoproteinami powstają w aparacie Golgiego.', 'Prawda: tam tworzą się chylomikrony.'), ('Chylomikrony opuszczają komórkę przez mikrokosmki.', 'Fałsz: wychodzą podstawno-bocznie.'),
     ('Triglicerydy do nich odbudowuje siateczka gładka.', 'Prawda: resynteza w siateczce gładkiej.'), ('Chylomikrony powstają w lizosomach enterocytu.', 'Fałsz: powstają w aparacie Golgiego.')], (0, 2), None, nowe_p='Które zdania o chylomikronach są prawdziwe?')
_ef('k-d-slupy', 'Czym są słupy odbytu?',
    [('To okrężne fałdy śluzówki odbytnicy.', 'Fałsz: są podłużne i leżą w kanale odbytu.'), ('To pasma mięśni poprzecznie prążkowanych.', 'Fałsz: to fałdy błon, nie mięśnie.'),
     ('To grudki tłuszczu na błonie surowiczej.', 'Fałsz: tak wyglądają przyczepki sieciowe.'), ('To fałdy wyłącznie błony mięśniowej kanału.', 'Fałsz: tworzą je śluzówka i podśluzówka.')], (), 'A i C są poprawne', ef_miejsce=1)
_ef('k-d-rak', 'Które badania potwierdzają obecność polipów?',
    [('sigmoidoskopia', 'Prawda: pozwala potwierdzić polipy.'), ('test Schillinga', 'Fałsz: nie służy do szukania polipów.'),
     ('kolonoskopia', 'Prawda: także potwierdza polipy.'), ('badanie zębów', 'Fałsz: nie dotyczy jelita grubego.')], (0, 2), None, ef_miejsce=1)
_ef('k-d-zwieracz-wew', 'Z czego powstaje zwieracz wewnętrzny odbytu?',
    [('z taśm okrężnicy', 'Fałsz: taśmy to warstwa podłużna.'), ('z zewnętrznej warstwy podłużnej', 'Fałsz: chodzi o warstwę okrężną.'),
     ('z mięśni szkieletowych', 'Fałsz: z nich powstaje zwieracz zewnętrzny.'), ('z blaszki mięśniowej śluzówki', 'Fałsz: to okrężna warstwa błony mięśniowej.')], (), 'A i B są poprawne', ef_miejsce=1)

def _oc(karta, p, zdania):
    q = _znajdz(karta, 'ocen', p)
    q['odp'] = [z[0] for z in zdania]; q['ok'] = [bool(z[1]) for z in zdania]; q['dlaczego'] = [z[2] for z in zdania]
_oc('k-jc-brunner', 'Gruczoły Brunnera i ich wydzielina:', [
    ('Ich przewody uchodzą do krypt jelitowych.', 1, 'Prawda: przewody prowadzą w rejon krypt.'), ('Śluz ustawia odczyn korzystny dla enzymów trzustkowych.', 1, 'Prawda: zasadowy śluz daje optymalne warunki.'),
    ('Skupione są w bliższej części dwunastnicy.', 1, 'Prawda: to ich typowe miejsce.'), ('Są rozgałęzionymi gruczołami cewkowymi.', 1, 'Prawda: to rozgałęzione cewki.')])
_oc('k-jc-kosmek-naczynia', 'Naczynia i komórki w środku kosmka:', [
    ('Lakteal to włosowate naczynie limfatyczne.', 1, 'Prawda: naczynie chłonne w osi kosmka.'), ('Naczynia włosowate krwionośne w rdzeniu są porowate.', 1, 'Prawda: ściana z porami.'),
    ('W rdzeniu są limfocyty i komórki plazmatyczne.', 1, 'Prawda: obie grupy komórek.'), ('Rdzeń jest przedłużeniem blaszki właściwej.', 1, 'Prawda: tkanka łączna luźna z blaszki właściwej.')])
_oc('k-jc-blaszka', 'Ruch kosmków i fałdów:', [
    ('Ruch kosmków zmniejsza wydajność wchłaniania.', 0, 'Fałsz: ruch kosmków zwiększa wydajność.'), ('Ruch fałdów zatrzymuje chłonkę w laktealach.', 0, 'Fałsz: pomaga jej płynąć dalej.'),
    ('Ruchem kosmków steruje splot Auerbacha.', 0, 'Fałsz: robi to splot Meissnera.'), ('Mięśniówka śluzówki nie porusza fałdami okrężnymi.', 0, 'Fałsz: wywołuje miejscowe ruchy fałdów.')])
_oc('k-jc-mikrokosmki', 'Trzy piętra powierzchni jelita cienkiego:', [
    ('Fałdy okrężne zwiększają ją trzykrotnie.', 1, 'Prawda: mnożnik fałdów to 3.'), ('Mikrokosmki zwiększają ją dwudziestokrotnie.', 1, 'Prawda: mnożnik mikrokosmków to 20.'),
    ('Łączna powierzchnia przekracza 200 m².', 1, 'Prawda: ponad 200 metrów kwadratowych.'), ('Kosmki mają mniejszy mnożnik niż mikrokosmki.', 1, 'Prawda: kosmki 10, mikrokosmki 20.')])
_oc('k-jc-tluszcze', 'Trawienie i wejście tłuszczów:', [
    ('Lipidy rozkładają wyłącznie lipazy trzustkowe.', 0, 'Fałsz: działają także lipazy żołądkowe.'), ('Produkty tego rozkładu to m.in. monoglicerydy.', 1, 'Prawda: także glicerol i kwasy tłuszczowe.'),
    ('Triglicerydy odbudowuje siateczka śródplazmatyczna szorstka.', 0, 'Fałsz: resynteza zachodzi w siateczce gładkiej.'), ('Sole żółciowe rozkładają tłuszcz na cukry proste.', 0, 'Fałsz: sole żółciowe jedynie emulgują tłuszcz.')])
_oc('k-jc-paneth', 'Działanie wydzieliny komórek Panetha:', [
    ('Jej składniki wzmacniają błonę drobnoustrojów.', 0, 'Fałsz: wiążą się z nią i ją rozkładają.'), ('Oszczędza ściany komórkowe bakterii.', 0, 'Fałsz: rozkłada także ściany bakterii.'),
    ('Komórki te nie wpływają na otoczenie krypt.', 0, 'Fałsz: regulują mikrośrodowisko krypt.'), ('Ziarnistości leżą przy podstawie komórki.', 0, 'Fałsz: leżą w szczytowej części cytoplazmy.')])
_oc('k-jc-macierzyste', 'Komórki macierzyste i ich potomstwo:', [
    ('Są pluripotentne i tkwią w nabłonku krypt.', 1, 'Prawda: pluripotentne, w kryptach.'), ('Dają głównie komórki kubkowe i enterocyty.', 1, 'Prawda: to główne potomstwo.'),
    ('Nabłonek pokrywający kosmki jest jednowarstwowy walcowaty.', 1, 'Prawda: jedna warstwa walcowatych komórek.'), ('W kryptach są też komórki już zróżnicowane.', 1, 'Prawda: obok macierzystych.')])
_oc('k-jc-crohn', 'Choroba Leśniowskiego-Crohna:', [
    ('To przewlekła choroba zapalna jelit.', 1, 'Prawda: przewlekłe zapalenie.'), ('Cechuje ją osłabiona aktywność limfocytów.', 0, 'Fałsz: limfocyty są nadmiernie aktywne.'),
    ('Zapalenie zawsze ogranicza się do błony śluzowej.', 0, 'Fałsz: może zająć jedną lub wszystkie warstwy.'), ('Nie powoduje biegunki ani krwawień.', 0, 'Fałsz: daje ból, krwawienia i biegunkę.')])
_oc('k-d-sluzowka', 'Gruczoły jelitowe jelita grubego:', [
    ('Występują na całej długości jelita grubego.', 1, 'Prawda: śluzówkę gęsto wypełniają gruczoły.'), ('Są krótkie, proste i cewkowe.', 1, 'Prawda: proste cewki.'),
    ('Są ich miliony.', 1, 'Prawda: liczone w milionach.'), ('Gęsto wypełniają błonę śluzową.', 1, 'Prawda: zajmują ją prawie całą.')])
_oc('k-d-gruczoly', 'Komórki gruczołów i powierzchni jelita grubego:', [
    ('Są wśród nich komórki absorpcyjne.', 1, 'Prawda: kolonocyty.'), ('Komórek enteroendokrynowych jest najwięcej.', 0, 'Fałsz: enteroendokrynowych jest niewiele.'),
    ('Komórek kubkowych ubywa w stronę odbytnicy.', 0, 'Fałsz: ich liczba rośnie w tym kierunku.'), ('Gruczoły są pozbawione komórek kubkowych.', 0, 'Fałsz: kubkowe wyścielają gruczoły i powierzchnię.')])
_oc('k-d-kolonocyt-enterocyt', 'Porównanie komórek wchłaniających:', [
    ('Enterocyt typowo leży w gruczołach jelita grubego.', 0, 'Fałsz: to komórka kosmka jelita cienkiego.'), ('Kolonocyt siedzi wyłącznie na kosmkach.', 0, 'Fałsz: jest w gruczołach i na powierzchni.'),
    ('Kolonocyt ma enzymy rąbka, a enterocyt ich nie ma.', 0, 'Fałsz: enzymy powierzchniowe ma enterocyt.'), ('Obie komórki powstają z limfocytów.', 0, 'Fałsz: powstają z komórek macierzystych.')])

# drobne: ciagi slow wspolne z ksiazka
_q1 = _znajdz('k-jc-dokrewne', 'ocen', 'Komórki enteroendokrynowe jelita cienkiego:')
_q1['odp'][0] = 'Spotyka się je wyłącznie w dwunastnicy.'; _q1['dlaczego'][0] = 'Fałsz: są rozsiane po całym jelicie cienkim.'
_q2 = _znajdz('k-d-malt', 'ocen', 'Tkanka limfatyczna okrężnicy:')
_q2['odp'][0] = 'W blaszce właściwej jest mnóstwo limfocytów oraz grudki chłonne.'

# ---------------- korekty: zdania A-D rozniace sie jednym szczegolem (wlasciwa odpowiedz na tym samym miejscu)
def _abcd(karta, p, pary, nowe_p=None):
    q = _znajdz(karta, 'kolokwium', p)
    q['odp'] = [x[0] for x in pary]; q['dlaczego'] = [x[1] for x in pary] + list(q['dlaczego'][4:])
    if nowe_p: q['p'] = nowe_p
    if q['ok'] < 4: assert pary[q['ok']][1].startswith('Prawda'), (karta, p)
    for i, x in enumerate(pary):
        if q['ok'] < 4 and i != q['ok']: assert x[1].startswith('Fałsz'), (karta, p, i)

_abcd('k-jc-brunner', 'Które zdanie o gruczołach dwunastniczych jest prawdziwe?', [
    ('Gruczoły Brunnera są wyłącznie śluzowe.', 'Prawda: nie mają części surowiczej.'), ('Gruczoły Brunnera są wyłącznie surowicze.', 'Fałsz: są całkowicie śluzowe.'),
    ('Śluz gruczołów Brunnera jest wyraźnie zasadowy.', 'Prawda: pH 8,1–9,3.'), ('Śluz gruczołów Brunnera jest wyraźnie kwaśny.', 'Fałsz: jest zasadowy.')])
_abcd('k-jc-faldy', 'Gdzie otwierają się krypty Lieberkühna?', [
    ('Krypty to krótkie gruczoły cewkowe otwarte na szczytach kosmków.', 'Fałsz: otwierają się między kosmkami.'), ('Krypty to krótkie gruczoły pęcherzykowe otwarte między kosmkami.', 'Fałsz: są cewkowe, nie pęcherzykowe.'),
    ('Krypty to krótkie gruczoły cewkowe otwarte między kosmkami.', 'Prawda: tak wyglądają krypty.'), ('Krypty to krótkie gruczoły cewkowe otwarte w błonie surowiczej.', 'Fałsz: otwierają się do światła jelita.')], nowe_p='Które zdanie o kryptach Lieberkühna jest prawdziwe?')
_abcd('k-jc-dokrewne', 'Jak działa komórka enteroendokrynowa typu otwartego?', [
    ('Jej zwężony szczyt zakrywają sąsiednie komórki.', 'Fałsz: typ otwarty sięga światła.'), ('Uwalnia hormon po stronie szczytowej.', 'Fałsz: hormon wychodzi po stronie podstawnej.'),
    ('W części podstawnej uwalnia mucyny.', 'Fałsz: uwalnia hormony peptydowe.'), ('Chemoreceptory ma na powierzchni podstawnej.', 'Fałsz: chemoreceptory leżą na szczycie.')])
_abcd('k-jc-kosmek-naczynia', 'Które zdanie o środku kosmka jelitowego jest prawdziwe?', [
    ('Naczynia włosowate rdzenia kosmka mają ciągłą ścianę.', 'Fałsz: ich ściana jest porowata.'), ('Rdzeń kosmka tworzy tkanka łączna zbita blaszki właściwej.', 'Fałsz: to tkanka łączna luźna.'),
    ('Włókna mięśniowe w rdzeniu kosmka są poprzecznie prążkowane.', 'Fałsz: to mięśnie gładkie.'), ('Lakteal w osi kosmka to włosowate naczynie krwionośne.', 'Fałsz: to naczynie limfatyczne.')])
_abcd('k-jc-blaszka', 'Co wywołuje rytmiczne ruchy kosmków?', [
    ('Miocyty z błony mięśniowej ściany jelita.', 'Fałsz: pochodzą z mięśniówki śluzówki.'), ('Miocyty z blaszki mięśniowej błony śluzowej.', 'Prawda: to one poruszają kosmkami.'),
    ('Miocyty z blaszki mięśniowej, sterowane splotem Auerbacha.', 'Fałsz: steruje nimi splot Meissnera.'), ('Włókna prążkowane z blaszki mięśniowej śluzówki.', 'Fałsz: są to mięśnie gładkie.')]) if False else None
_w = _znajdz('k-jc-blaszka', 'kolokwium', 'Co wywołuje rytmiczne ruchy kosmków?')
_w['odp'] = ['Miocyty z błony mięśniowej ściany jelita.', 'Miocyty z blaszki mięśniowej błony śluzowej.', 'Włókna prążkowane z blaszki mięśniowej śluzówki.', 'Miocyty z blaszki mięśniowej, sterowane splotem Auerbacha.']
_w['dlaczego'] = ['Fałsz: pochodzą z mięśniówki śluzówki.', 'Prawda: to one poruszają kosmkami.', 'Fałsz: są to mięśnie gładkie.', 'Fałsz: steruje nimi splot Meissnera.'] + _w['dlaczego'][4:]
_w['ok'] = 1
_abcd('k-jc-enterocyt', 'Który opis pasuje do enterocytu?', [
    ('Niska walcowata komórka z owalnym jądrem przy podstawie.', 'Fałsz: enterocyt jest wysoki.'), ('Wysoka walcowata komórka z owalnym jądrem przy szczycie.', 'Fałsz: jądro leży przy podstawie.'),
    ('Wysoka walcowata komórka z owalnym jądrem przy podstawie.', 'Prawda: tak wygląda enterocyt.'), ('Wysoka sześcienna komórka z owalnym jądrem przy podstawie.', 'Fałsz: jest walcowaty.')])
_abcd('k-jc-enterocyt', 'Jak w nabłonku kosmka widać limfocyt śródnabłonkowy?', [
    ('Jako duże, owalne jądro między enterocytami.', 'Fałsz: tak wygląda jądro enterocytu.'), ('Jako małe, kuliste jądro pod błoną podstawną.', 'Fałsz: ten limfocyt leży w nabłonku.'),
    ('Jako małe, kuliste jądro między enterocytami.', 'Prawda: małe okrągłe jądro.'), ('Jako małe, kuliste jądro w świetle krypty.', 'Fałsz: leży między komórkami nabłonka.')])
_abcd('k-jc-mikrokosmki', 'Co tworzy rdzeń mikrokosmka enterocytu?', [
    ('Rdzeń mikrokosmka zawiera filamenty aktynowe.', 'Prawda: to włókna aktyny.'), ('Rdzeń mikrokosmka zawiera mikrotubule rzęski.', 'Fałsz: zawiera filamenty aktynowe.'),
    ('Rdzeń mikrokosmka zawiera włókna kolagenowe.', 'Fałsz: zawiera filamenty aktynowe.'), ('Rdzeń mikrokosmka zawiera miocyty gładkie.', 'Fałsz: to nie komórki, lecz filamenty aktyny.')])
_abcd('k-jc-cukry-bialka', 'Skąd pochodzą i gdzie działają disacharydazy rąbka?', [
    ('Wydzielają je enterocyty, a działają w świetle krypt.', 'Fałsz: działają w glikokaliksie.'), ('Wydziela je trzustka, a działają w glikokaliksie.', 'Fałsz: wydzielają je enterocyty.'),
    ('Wydzielają je enterocyty, a działają w glikokaliksie.', 'Prawda: enzymy rąbka enterocytów.'), ('Wydzielają je komórki kubkowe, a działają w glikokaliksie.', 'Fałsz: źródłem są enterocyty.')])
_abcd('k-jc-tluszcze', 'Jak lipidy z miceli wnikają do enterocytu?', [
    ('Dyfuzją bierną oraz z udziałem transportu błonowego.', 'Prawda: dwa sposoby wejścia.'), ('Wyłącznie z udziałem transportu aktywnego.', 'Fałsz: dyfuzją bierną i transportem błonowym.'),
    ('Dyfuzją bierną jako nierozłożone triglicerydy.', 'Fałsz: wchodzą produkty rozkładu.'), ('Dyfuzją bierną przez szczeliny między komórkami.', 'Fałsz: przez błonę mikrokosmków.')])
_abcd('k-jc-chylomikrony', 'Które zdania o chylomikronach są prawdziwe?', [
    ('Chylomikrony powstają w aparacie Golgiego.', 'Prawda: tam łączą się z apoproteinami.'), ('Chylomikrony opuszczają enterocyt przez powierzchnię szczytową.', 'Fałsz: wychodzą podstawno-bocznie.'),
    ('Triglicerydy do nich odbudowuje siateczka gładka.', 'Prawda: resynteza w siateczce gładkiej.'), ('Triglicerydy do nich odbudowuje siateczka szorstka.', 'Fałsz: robi to siateczka gładka.')])
_abcd('k-jc-dwie-drogi', 'Którędy odpływa większość chylomikronów z kosmka?', [
    ('Głównie naczyniami włosowatymi do krwi.', 'Fałsz: głównie do chłonki.'), ('Głównie laktealem w osi kosmka.', 'Prawda: większość, nie wszystkie.'),
    ('Wyłącznie laktealem w osi kosmka.', 'Fałsz: większość, nie wyłącznie tak.'), ('Głównie laktealem w błonie mięśniowej.', 'Fałsz: lakteal leży w kosmku.')])
_abcd('k-jc-paneth', 'Co zawierają ziarnistości komórek Panetha?', [
    ('Zawierają lizozym i fosfolipazę A2.', 'Prawda: oba są w ziarnach.'), ('Zawierają defensyny.', 'Prawda: trzeci składnik ziaren.'),
    ('Zawierają mucyny.', 'Fałsz: mucyny wydzielają komórki kubkowe.'), ('Zawierają pepsynogen.', 'Fałsz: nie jest ich produktem.')])
_abcd('k-jc-paneth', 'Czego spodziewać się po wyraźnym ubytku komórek Panetha?', [
    ('Większej liczby bakterii w jelicie.', 'Prawda: słabnie rozkładanie drobnoustrojów.'), ('Mniejszej ilości śluzu w jelicie.', 'Fałsz: śluz dają komórki kubkowe.'),
    ('Cieńszego glikokaliksu enterocytów.', 'Fałsz: glikokaliks należy do enterocytów.'), ('Słabszego rozkładu tłuszczów.', 'Fałsz: tłuszcze trawią lipazy.')]) if False else None
_w = _znajdz('k-jc-paneth', 'kolokwium', 'Czego spodziewać się po wyraźnym ubytku komórek Panetha?')
_w['odp'] = ['Większej liczby bakterii w jelicie.', 'Mniejszej ilości śluzu w jelicie.', 'Cieńszego glikokaliksu enterocytów.', 'Słabszego rozkładu tłuszczów.']
_w['dlaczego'] = ['Prawda: słabnie rozkładanie drobnoustrojów.', 'Fałsz: śluz dają komórki kubkowe.', 'Fałsz: glikokaliks należy do enterocytów.', 'Fałsz: tłuszcze trawią lipazy.'] + _w['dlaczego'][4:]
_w['ok'] = 0
_abcd('k-jc-macierzyste', 'Które zdanie o odnowie nabłonka jelita cienkiego jest prawdziwe?', [
    ('Komórki powstają na kosmkach i przesuwają się do krypt.', 'Fałsz: kierunek jest odwrotny.'), ('Komórki powstają w kryptach i przesuwają się na kosmki.', 'Prawda: taki jest kierunek.'),
    ('Komórki powstają w kryptach i złuszczają się u ich dna.', 'Fałsz: złuszczają się na szczycie kosmka.'), ('Komórki powstają w grudkach i przesuwają się na kosmki.', 'Fałsz: powstają w kryptach.')])
_abcd('k-jc-auerbach', 'Które zdania o splocie Auerbacha są prawdziwe?', [
    ('Splot Auerbacha leży w błonie podśluzowej.', 'Fałsz: tam leży splot Meissnera.'), ('Splot Auerbacha leży między warstwami błony mięśniowej.', 'Prawda: to jego miejsce.'),
    ('Splot Auerbacha steruje przede wszystkim ruchem kosmków.', 'Fałsz: to zadanie splotu Meissnera.'), ('Splot Auerbacha steruje silną perystaltyką.', 'Prawda: napędza perystaltykę.')])
_abcd('k-jc-auerbach', 'Jaka błona okrywa jelito cienkie z zewnątrz?', [
    ('wyłącznie błona surowicza', 'Fałsz: głównie, nie wyłącznie.'), ('głównie przydanka', 'Fałsz: głównie błona surowicza.'),
    ('wyłącznie przydanka', 'Fałsz: przeważa błona surowicza.'), ('głównie błona surowicza', 'Prawda: tak opisuje to tabela.')]) if False else None
_w = _znajdz('k-jc-auerbach', 'kolokwium', 'Jaka błona okrywa jelito cienkie z zewnątrz?')
_w['odp'] = ['wyłącznie błona surowicza', 'głównie przydanka', 'głównie błona surowicza', 'wyłącznie przydanka']
_w['dlaczego'] = ['Fałsz: głównie, nie wyłącznie.', 'Fałsz: przeważa błona surowicza.', 'Prawda: głównie surowicza.', 'Fałsz: przeważa błona surowicza.'] + _w['dlaczego'][4:]
_w['ok'] = 2
_abcd('k-jc-malt', 'Które zdania o komórce M są prawdziwe?', [
    ('Komórka M ma kieszonkę w części podstawno-bocznej.', 'Prawda: błona wpukla się od tej strony.'), ('W kieszonce komórki M są limfocyty i makrofagi.', 'Prawda: tam leżą komórki odpornościowe.'),
    ('Komórki M występują głównie w jelicie czczym.', 'Fałsz: głównie w jelicie krętym.'), ('Komórka M ma kieszonkę w części szczytowej.', 'Fałsz: jest podstawno-boczna.')])
_abcd('k-jc-malt', 'Czym są kępki Peyera?', [
    ('Kępki Peyera to skupiska grudek w dwunastnicy.', 'Fałsz: są w jelicie krętym.'), ('Kępki Peyera to skupiska grudek w jelicie krętym.', 'Prawda: duże skupiska grudek chłonnych.'),
    ('Kępki Peyera leżą pod komórkami kubkowymi.', 'Fałsz: pod komórkami M.'), ('Kępki Peyera leżą pod komórkami M.', 'Prawda: komórki M je pokrywają.')], nowe_p='Które zdania o kępkach Peyera są prawdziwe?')
_abcd('k-jc-crohn', 'Które zdanie o celiakii jest prawdziwe?', [
    ('Celiakia to przewlekłe zaburzenie błony śluzowej jelita grubego.', 'Fałsz: dotyczy jelita cienkiego.'), ('Przyczyną celiakii jest zakażenie bakteriami z pszenicy.', 'Fałsz: to reakcja immunologiczna na białka.'),
    ('Celiakia wydłuża kosmki i upośledza wchłanianie.', 'Fałsz: kosmki są uszkadzane lub niszczone.'), ('Stan zapalny w celiakii uszkadza enterocyty i zwiększa wchłanianie.', 'Fałsz: wchłanianie maleje.')])
_abcd('k-d-tab-cienkie', 'Na preparacie widać gruczoły śluzowe w podśluzówce i kosmki. To:', [
    ('dwunastnica', 'Prawda: gruczoły Brunnera wskazują dwunastnicę.'), ('jelito czcze', 'Fałsz: nie ma takiego wyróżnika.'),
    ('jelito kręte', 'Fałsz: poznaje się je po kępkach Peyera.'), ('okrężnica', 'Fałsz: okrężnica nie ma kosmków.')])
_abcd('k-d-malt', 'Skąd bierze się obfitość tkanki MALT w jelicie grubym?', [
    ('Z dużej liczby kosmków w tym jelicie.', 'Fałsz: jelito grube nie ma kosmków.'), ('Z dużej liczby bakterii w tym jelicie.', 'Prawda: liczne bakterie w świetle.'),
    ('Z dużej liczby komórek Panetha w tym jelicie.', 'Fałsz: tego związku nie ma.'), ('Z dużej liczby gruczołów dwunastniczych w tym jelicie.', 'Fałsz: te gruczoły są w dwunastnicy.')]) if False else None
_w = _znajdz('k-d-malt', 'kolokwium', 'Skąd bierze się obfitość tkanki MALT w jelicie grubym?')
_w['odp'] = ['Z dużej liczby kosmków w tym jelicie.', 'Z dużej liczby bakterii w tym jelicie.', 'Z dużej liczby komórek Panetha w tym jelicie.', 'Z dużej liczby wirusów w tym jelicie.']
_w['dlaczego'] = ['Fałsz: jelito grube nie ma kosmków.', 'Prawda: liczne bakterie w świetle.', 'Fałsz: tego związku nie ma.', 'Fałsz: mowa o bakteriach.'] + _w['dlaczego'][4:]
_w['ok'] = 1
_abcd('k-d-wyrostek', 'Jak wyrostek robaczkowy wchłania?', [
    ('Wyrostek intensywnie wchłania i ma ważną tkankę MALT.', 'Fałsz: wchłania minimalnie.'), ('Wyrostek minimalnie wchłania i ma ważną tkankę MALT.', 'Prawda: oba elementy się zgadzają.'),
    ('Wyrostek minimalnie wchłania i nie ma tkanki MALT.', 'Fałsz: tkankę MALT ma i to ważną.'), ('Wyrostek intensywnie wchłania i nie ma tkanki MALT.', 'Fałsz: oba elementy są błędne.')], nowe_p='Które zdanie o wyrostku robaczkowym jest prawdziwe?')
_abcd('k-d-uchylki', 'Gdzie powstają uchyłki okrężnicy?', [
    ('Uchyłki powstają w obrębie taśm okrężnicy.', 'Fałsz: powstają między taśmami.'), ('Uchyłki powstają pomiędzy taśmami okrężnicy.', 'Prawda: między pasmami mięśni podłużnych.'),
    ('Uchyłki powstają w słupach odbytu.', 'Fałsz: słupy należą do kanału odbytu.'), ('Uchyłki powstają w grudkach wyrostka.', 'Fałsz: to nie dotyczy grudek.')]) if False else None
_w = _znajdz('k-d-uchylki', 'kolokwium', 'Gdzie powstają uchyłki okrężnicy?')
_w['odp'] = ['Uchyłki powstają w obrębie taśm okrężnicy.', 'Uchyłki powstają pomiędzy taśmami okrężnicy.', 'Uchyłki powstają w obrębie słupów odbytu.', 'Uchyłki powstają w obrębie kątnicy przy zastawce.']
_w['dlaczego'] = ['Fałsz: powstają między taśmami.', 'Prawda: między pasmami mięśni podłużnych.', 'Fałsz: słupy należą do kanału odbytu.', 'Fałsz: chodzi o przestrzenie między taśmami.'] + _w['dlaczego'][4:]
_w['ok'] = 1
_abcd('k-d-slupy', 'Czym są słupy odbytu?', [
    ('Słupy to okrężne fałdy śluzówki i podśluzówki.', 'Fałsz: fałdy są podłużne.'), ('Słupy to podłużne fałdy samej błony mięśniowej.', 'Fałsz: tworzą je śluzówka i podśluzówka.'),
    ('Słupy to podłużne fałdy śluzówki odbytnicy.', 'Fałsz: leżą w kanale odbytu.'), ('Słupy to podłużne pasma mięśni prążkowanych.', 'Fałsz: to fałdy błon, nie mięśnie.')])
_abcd('k-d-slupy', 'Który zestaw podaje przyczyny żylaków odbytu?', [
    ('mało błonnika, zaparcia, siedzenie, parcie przy defekacji', 'Prawda: cztery podane czynniki.'), ('mało błonnika, biegunka, siedzenie, parcie przy defekacji', 'Fałsz: chodzi o zaparcia.'),
    ('dużo błonnika, zaparcia, siedzenie, parcie przy defekacji', 'Fałsz: chodzi o mało błonnika.'), ('mało błonnika, zaparcia, chodzenie, parcie przy defekacji', 'Fałsz: chodzi o długie siedzenie.')])
_abcd('k-d-rak', 'Które badania potwierdzają obecność polipów?', [
    ('sigmoidoskopia', 'Prawda: pozwala potwierdzić polipy.'), ('test na krew utajoną w kale', 'Fałsz: wykrywa krew, nie potwierdza polipów.'),
    ('kolonoskopia', 'Prawda: także potwierdza polipy.'), ('oglądanie samego kanału odbytu', 'Fałsz: nie sięga dalej w jelito.')])
_abcd('k-d-zwieracz-wew', 'Z czego powstaje zwieracz wewnętrzny odbytu?', [
    ('Z pogrubionej warstwy podłużnej błony mięśniowej.', 'Fałsz: z warstwy okrężnej.'), ('Z pogrubionej warstwy okrężnej mięśni prążkowanych.', 'Fałsz: prążkowany jest zwieracz zewnętrzny.'),
    ('Z pogrubionej blaszki mięśniowej błony śluzowej.', 'Fałsz: z błony mięśniowej, warstwy okrężnej.'), ('Z przedłużenia taśm okrężnicy.', 'Fałsz: taśmy to warstwa podłużna.')])
_r = _znajdz('k-jc-crohn', 'roznica', 'Celiakia czy choroba Crohna?')
_r['odp'] = _r['odp'] + ['Niszczy kosmki, co daje zespół złego wchłaniania.']; _r['ok'] = _r['ok'] + [0]
_r['dlaczego'] = _r['dlaczego'] + ['Uszkodzenie kosmków to opis celiakii.']; _r['fakty'] = _r['fakty'] + ['CD-292']

# usunieta karta o splotach (powtorka czesci A) i jej pytania
P[:] = [q for q in P if q['karta'] != 'k-jc-auerbach']
P[:] = [q for q in P if not (q['karta'] == 'k-jc-blaszka' and q['typ'] == 'roznica')]
wy('k-jc-blaszka', 'Który element NIE należy do blaszki właściwej jelita cienkiego?',
   ['naczynia krwionośne i chłonne', 'włókna nerwowe', 'rozproszona tkanka limfatyczna', 'gruczoły dwunastnicze podśluzówki'], 3,
   ['Sieć naczyń należy do blaszki właściwej.', 'Włókna nerwowe w niej biegną.', 'Ta tkanka jest w blaszce właściwej.', 'Te gruczoły leżą w podśluzówce dwunastnicy.'], '340', 2, [137])
_t = _znajdz('k-d-tab-cienkie', 'ocen', 'Rozpoznawanie odcinków jelita cienkiego:')
_t['odp'][3] = 'Jelito cienkie z zewnątrz okrywa głównie przydanka.'; _t['ok'][3] = False
_t['dlaczego'][3] = 'Fałsz: przeważa błona surowicza.'; _t['fakty'] = _t['fakty'] + ['CD-272']

# bez pytan opartych wylacznie na podpisie ryciny
_w = _znajdz('k-jc-dwie-drogi', 'ocen', 'Drogi z enterocytu:')
_w['odp'][2] = 'Aminokwasy z enterocytu przejmują naczynia włosowate kosmka.'; _w['dlaczego'][2] = 'Prawda: trafiają do krwi.'

# karta o zwieraczach polaczona z karta o kanale: 4 pytania
_zw = [q for q in P if q['karta'] == 'k-d-zwieracz-wew' and q['typ'] == 'roznica'][0]; _zw['karta'] = 'k-d-slupy'
P[:] = [q for q in P if q['karta'] != 'k-d-zwieracz-wew' and not (q['karta'] == 'k-d-slupy' and q['typ'] == 'wyjatek')]
_w = _znajdz('k-d-slupy', 'ocen', 'Unaczynienie kanału odbytu:'); _w['str'] = '345'
