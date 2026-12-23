# KARTY2-C: nowe, scalone karty "J" czesci C (jelito cienkie), poziom egzaminu z histologii.
# Same dane; sklada je i sprawdza tresc2_C_gen.py.  Pola: zast = stare id, miejsce_z = skad "miejsce".
# Tabele: pierwszy wiersz to naglowek (tak rysuje je panel/karta.js). Akapity "wi" rozdziela pusta linia.

N = []
def karta(**k):
    N.append(k)

# ---------------- DWUNASTNICA ----------------

karta(id='k-jc-faldy', zast=['k-jc-meta', 'k-jc-faldy'], miejsce_z='k-jc-faldy',
t='Trzy odcinki, cztery warstwy i fałdy Kerckringa',
la='intestinum tenue; plicae circulares (Kerckringi)', en='Small intestine: wall plan and circular folds', str='334–337',
kr='Fałd okrężny (Kerckringa) to stałe wpuklenie błony śluzowej razem z podśluzową. Ma więc własny rdzeń z podśluzówki, czym różni się od kosmka, i nie wygładza się jak fałdy żołądka.',
wi="""W jelicie cienkim (ok. 5 m) kończy się trawienie, a nabłonek wchłania jego produkty. Ściana ma cztery warstwy, licząc od światła: śluzową (nabłonek, blaszka właściwa, blaszka mięśniowa), podśluzową, mięśniową i surowiczą. Fałd tworzą tylko dwie pierwsze, dlatego mięśnie biegną pod nim prosto.

Fałdy widać gołym okiem. Są koliste, półkoliste albo spiralne. Brakuje ich w opuszce, czyli na samym początku dwunastnicy, najwyższe i najgęstsze są w jelicie czczym, a w końcowym odcinku krętego prawie zanikają. Dokładają powierzchni i hamują przepływ, co daje enzymom więcej czasu.

Dwunastnica (początkowe ok. 25 cm), jelito czcze i kręte mają wspólny plan budowy, więc na egzaminie rozpoznaje się je po dodatkach z tabeli. Przydatna reguła: od przełyku po odbytnicę gruczoły w podśluzówce mają tylko przełyk i dwunastnica. Jeśli widzisz kosmki i gruczoły pod blaszką mięśniową, odpowiedź jest jedna.

Umiej też wskazać granicę z żołądkiem. Za odźwiernikiem znikają dołki żołądkowe, a pojawiają się kosmki, komórki kubkowe, rąbek szczoteczkowy i gruczoły w podśluzówce.""",
punkty=['fałd = śluzówka + podśluzówka, stały', 'najokazalsze w czczym, brak w opuszce', 'śluzowa → podśluzowa → mięśniowa → surowicza', 'ok. 5 m: dwunastnica, czcze, kręte', 'gruczoły podśluzowe: tylko przełyk i dwunastnica'],
tab=[['Odcinek', 'Cecha rozstrzygająca', 'Dodatkowo'], ['dwunastnica', 'gruczoły Brunnera', 'szerokie, liściaste kosmki'], ['czcze', 'najwyższe fałdy, długie kosmki', 'podśluzówka bez gruczołów i kępek'], ['kręte', 'kępki Peyera', 'niższe kosmki, więcej komórek kubkowych']],
polacz=['k-jc-kosmki', 'k-jc-mikrokosmki', 'k-jc-miesniowa'],
swiat='Wysokie, stałe grzbiety w poprzek drogi, miejscami półkoliste lub spiralne, gęsto porośnięte kosmkami; maskotka wspina się po zboczu albo przeskakuje; fałdy nie rozprostowują się, gdy przychodzi fala.')

karta(id='k-jc-kosmki', zast=['k-jc-kosmki'], miejsce_z='k-jc-kosmki',
t='Kosmek czy krypta? Czytanie preparatu',
la='villi intestinales', en='Intestinal villi', str='335–337, 348',
kr='Kosmek (0,5–1,5 mm) to wypustka samej błony śluzowej: nabłonek plus rdzeń z blaszki właściwej, bez podśluzówki. Ścięty w poprzek wygląda jak wysepka z tkanką łączną w środku i nabłonkiem dookoła.',
wi="""Kosmki są palczaste lub liściaste i porastają całą śluzówkę, także fałdy okrężne. W dwunastnicy bywają szerokie i spłaszczone, w czczym długie i smukłe, w krętym krótsze i rzadsze.

Okrywa je nabłonek jednowarstwowy walcowaty. Przeważają enterocyty (wchłaniają), a wśród nich stoją liczne komórki kubkowe (śluz). Komórek Panetha ani figur podziału na kosmku nie szukaj, bo ich miejsce jest w kryptach.

Krypta przecięta poprzecznie to obraz odwrotny: pośrodku małe, okrągłe światło, wokół pierścień komórek, a tkanka łączna dopiero na zewnątrz. Ta jedna różnica rozstrzyga większość preparatów ściętych skośnie. Liczba warta zapamiętania: w zdrowej śluzówce dwunastnicy i czczego kosmek jest około 3–5 razy dłuższy, niż głęboka jest krypta. Gdy ta proporcja spada w okolice 1:1, mówimy o zaniku kosmków, a patolog zaczyna szukać przyczyny.

Kosmków nie ma ani w żołądku, ani w jelicie grubym. Uwaga na pułapkę: w żołądku grzbiety między dołkami potrafią je udawać. Zdradza je powierzchnia z samych jednakowych komórek śluzowych, bez rąbka szczoteczkowego i bez kielichów. W okrężnicy z kolei powierzchnia jest równa, a w głąb idą tylko proste, gęsto ustawione cewki.""",
punkty=['0,5–1,5 mm, palczaste lub liściaste', 'tylko błona śluzowa, bez podśluzówki', 'enterocyty i komórki kubkowe', 'kosmek: tkanka w środku; krypta: światło w środku', 'żołądek i jelito grube nie mają kosmków'],
polacz=['k-jc-enterocyt', 'k-jc-macierzyste', 'k-jc-kosmek-naczynia'],
swiat='Gęsty, miękko kołyszący się las palczastych i listkowatych wypustek wokół całego światła, także nad głową; z bliska widać pojedyncze komórki nabłonka i ciemniejsze otwory krypt między nasadami.')

karta(id='k-jc-brunner', zast=['k-jc-brunner', 'k-jc-brunner-sluz'], miejsce_z='k-jc-brunner',
t='Gruczoły Brunnera i obrona przed kwasem',
la='glandulae duodenales (Brunneri)', en='Duodenal (Brunner) glands', str='340, 342, 357',
kr='Rozgałęzione gruczoły śluzowe w podśluzówce dwunastnicy: blade komórki ze spłaszczonym jądrem przy podstawie. Ich wyraźnie zasadowy śluz (pH 8,1–9,3) gasi kwas z żołądka i daje enzymom trzustki właściwy odczyn.',
wi="""W bliższej części dwunastnicy leżą liczne płaciki cewek. Wypełniają sporą część podśluzówki, a niektóre przechodzą ponad blaszkę mięśniową, do samej śluzówki. Przewodziki biegną przez blaszkę właściwą i kończą się między kryptami lub w nich. W barwieniu HE cytoplazma jest jasna, bo mucyny słabo łapią barwniki, za to metoda PAS barwi ją mocno.

Śluz ma trzy zadania: zobojętnić treść z odźwiernika, osłonić ścianę i ustawić pH, w którym działają proteazy, lipaza i amylaza trzustki. Komórki kubkowe też zwilżają powierzchnię, więc gruczoły je uzupełniają. Wydzielanie nasilają sekretyna i nerw błędny. Gruczoły dają także urogastron (nabłonkowy czynnik wzrostu, EGF), który hamuje wydzielanie HCl i pobudza odnowę nabłonka.

W dwunastnicy rusza też kaskada trzustkowa. Enteropeptydaza, enzym rąbka szczoteczkowego, odcina kawałek trypsynogenu. Powstała trypsyna włącza kolejne zymogeny, czyli nieczynne formy enzymów. Dzięki temu trzustka nie trawi samej siebie, bo jej proteazy budzą się dopiero w jelicie.

Częsty błąd na egzaminie: gruczoły odźwiernikowe też są śluzowe i jasne. Leżą jednak w blaszce właściwej, nad blaszką mięśniową, i uchodzą do dołków żołądkowych. Brunnera schodzą pod tę blaszkę, a nad nimi widać kosmki i kubkowe.""",
punkty=['śluzowe, w podśluzówce dwunastnicy', 'przewody uchodzą przy kryptach', 'śluz o pH 8,1–9,3', 'urogastron (EGF) hamuje HCl', 'enteropeptydaza: trypsynogen → trypsyna'],
klin='Wrzód dwunastnicy powstaje najczęściej w opuszce: tam kwas uderza pierwszy, a zasadowa osłona nie nadąża, zwłaszcza przy zakażeniu Helicobacter pylori.',
polacz=['k-jc-dokrewne', 'k-jc-kubkowe', 'k-jc-faldy'],
swiat='Korytarz-przewód schodzi przez cienką warstwę włókien mięśniowych; za nią otwierają się zaokrąglone groty z jasnych, pękatych komórek śluzowych pogrupowane w płaciki. Śluz sączy się ze ścian i płynie przewodami w górę, a u ich ujść mleczne, błękitnawe strugi łagodzą żółtawą „kwaśną” barwę napływającą od odźwiernika. Powrót „wypłynięciem” z wydzieliną.')

karta(id='k-jc-dokrewne', zast=['k-jc-dokrewne', 'k-jc-dokrewne-sygnal'], miejsce_z='k-jc-dokrewne',
t='Komórki enteroendokrynowe: bodziec i hormon',
la='cellulae enteroendocrinae', en='Enteroendocrine cells', str='334, 338, 341',
kr='Rozproszone komórki układu DNES z ziarnami po stronie podstawnej. Typ otwarty próbuje treść chemoreceptorami. Komórki S na kwas wydzielają sekretynę, I na tłuszcze i białka cholecystokininę, K po posiłku GIP.',
wi="""DNES to rozproszony układ neuroendokrynny. Jego komórki siedzą w nabłonku na całej długości jelita, raz gęściej, raz rzadziej. Typ otwarty dochodzi wąską szyjką do światła i ma tam mikrokosmki z receptorami chemicznymi jak w kubkach smakowych (np. receptor słodki T1R2/T1R3). Mierzy stężenie cukrów i innych składników, po czym dawkuje hormon. Typ zamknięty przykrywają sąsiedzi i treści nie dotyka.

W HE trudno je wyłowić. Pomaga mikroskop elektronowy, który w dwunastnicy pokazuje mikrokosmki na górze i gęste ziarna przy błonie podstawnej, albo immunohistochemia (chromogranina A).

Pobudzona komórka wypuszcza peptydy przez błonę podstawno-boczną, w tym sygnały sytości. Mogą wejść do kapilar (droga dokrewna) albo podziałać tuż obok na zakończenia nerwów, miocyty i inne komórki (droga parakrynna). Serotonina i substancja P z komórek EC przyspieszają ruchy jelita. Somatostatyna z komórek D działa jak hamulec dla sąsiadek. Hormony te działają razem: sterują motoryką, enzymami, kwasem solnym, żółcią i apetytem.

Bodźce: S reagują, gdy pH w świetle spada poniżej ok. 4,5; I na kwasy tłuszczowe i aminokwasy; K i L na glukozę i tłuszcze. GIP i GLP-1 to inkretyny: po glukozie połkniętej trzustka daje więcej insuliny niż przy takim samym poziomie cukru uzyskanym kroplówką. Leki naśladujące GLP-1 stosuje się w cukrzycy i otyłości.""",
punkty=['układ DNES; typ otwarty i zamknięty', 'ziarna przy podstawie, nie przy świetle', 'S: sekretyna, I: CCK, K: GIP', 'D: somatostatyna hamuje; EC: serotonina', 'droga dokrewna lub parakrynna'],
tab=[['Komórka', 'Hormon', 'Działanie', 'Gdzie'], ['S', 'sekretyna', 'HCO₃⁻ i woda z trzustki; hamuje HCl i opróżnianie żołądka', 'jelito cienkie'], ['I', 'CCK', 'enzymy trzustki, skurcz pęcherzyka; hamuje HCl', 'jelito cienkie'], ['K', 'GIP', 'więcej insuliny, mniej HCl', 'dwunastnica, czcze'], ['L', 'GLP-1, PYY', 'więcej insuliny, sytość, mniej HCl', 'kręte, grube'], ['Mo', 'motylina', 'nasila motorykę', 'jelito cienkie'], ['N', 'neurotensyna', 'hamuje HCl', 'kręte']],
klin='Guzy neuroendokrynne (rakowiaki), często z komórek EC: gdy dadzą przerzuty do wątroby, nadmiar serotoniny powoduje napadowe czerwienienie twarzy i biegunkę.',
polacz=['k-dokrewne-typy', 'k-dokrewne-is', 'k-jc-brunner'],
swiat='Komórka w kształcie gruszki między wysokimi enterocytami: cienka szyjka z pęczkiem mikrokosmków sięga światła i „smakuje” płynące drobinki; gdy mija ją słodka porcja, szczyt się rozświetla, a od podstawy odrywają się świecące kropki: część wpada do pętli naczynia włosowatego, część muska sąsiedni nerw i pasmo mięśnia, które na chwilę się kurczy.')

# ---------------- JELITO CZCZE ----------------

karta(id='k-jc-mikrokosmki', zast=['k-jc-powierzchnia', 'k-jc-mikrokosmki'], miejsce_z='k-jc-mikrokosmki',
t='Mikrokosmki: aktynowy rdzeń i rachunek 200 m²',
la='microvilli (limbus striatus)', en='Microvilli and absorptive surface', str='87, 336–338',
kr='Rąbek prążkowany to mikrokosmki: ok. 1 µm wysokości i 0,1 µm średnicy, około 3000 na enterocyt, z rdzeniem z aktyny. Powiększają powierzchnię 20 razy, a całe jelito ma jej ponad 200 m².',
wi="""Mikrokosmek to palczaste uwypuklenie błony szczytowej z odrobiną cytoplazmy. Środkiem biegnie pęczek filamentów aktynowych, spiętych poprzecznie wiliną i fimbryną. Mostki z miozyny I łączą go z błoną, a korzenie wrastają w siateczkę graniczną (pas cytoszkieletu pod szczytem komórki).

Z zewnątrz błonę okrywa glikokaliks, płaszcz z glikoprotein i glikolipidów. Tkwią w nim enzymy ostatniego etapu trawienia i przez niego przechodzi wszystko, co komórka pobiera. Na 1 mm² śluzówki przypada około 200 milionów wypustek. Zwykły mikroskop pokazuje je tylko jako prążkowaną obwódkę, a osobne pałeczki widać dopiero w elektronowym.

Trzy piętra pofałdowania się mnoży, nie dodaje: 3 × 10 × 20 daje 600 razy więcej niż gładka rura. To podstawowa cecha narządu wchłaniającego, dlatego zanik choćby jednego piętra od razu odbija się na odżywieniu.

Nie myl ich z rzęskami (te mają mikrotubule i biją) ani ze stereociliami z najądrza i ucha wewnętrznego (bardzo długie mikrokosmki). W przekroju poprzecznym, w elektronogramie, każdy wygląda jak kółko z błony z 20–30 kropkami aktyny w środku. Równe rozmiary i regularne ułożenie odróżniają rąbek jelitowy od rzadszych, nierównych wypustek na wielu innych komórkach.""",
punkty=['1 µm × 0,1 µm', 'aktyna, wilina, fimbryna, miozyna I', 'glikokaliks z enzymami', 'ok. 3000 na komórkę, 200 mln na mm²', '3 × 10 × 20; ponad 200 m²'],
tab=[['Piętro', 'Mnożnik', 'Co się uwypukla'], ['fałdy okrężne', '3×', 'śluzówka i podśluzówka'], ['kosmki', '10×', 'sama śluzówka'], ['mikrokosmki', '20×', 'błona jednej komórki']],
polacz=['k-jc-enterocyt', 'k-jc-cukry-bialka', 'k-jc-faldy'],
swiat='Pod łapkami gęsta, miękka szczoteczka równych pałeczek (instancje, dużo mniejsze od maskotki) w puchatej mgiełce glikokaliksu, uginających się i wstających z powrotem; w oddali fałdy porośnięte kosmkami pokazują trzy piętra powierzchni.')

karta(id='k-jc-enterocyt', zast=['k-jc-enterocyt'], miejsce_z='k-jc-enterocyt',
t='Enterocyt i jego kompleks łączący',
la='enterocytus', en='Enterocyte', str='82–84, 335–338',
kr='Wysoka komórka walcowata: owalne jądro u podstawy, rąbek prążkowany na szczycie, mnóstwo mitochondriów. Obwódka zamykająca (klaudyny, okludyna) uszczelnia szpary między sąsiadami i rozdziela błonę szczytową od podstawno-bocznej.',
wi="""Ta komórka absorpcyjna buduje większość nabłonka kosmka. Nad jądrem leży rozbudowany aparat Golgiego, w cytoplazmie gęsto upakowane są mitochondria dostarczające ATP, a do obróbki tłuszczu służy siateczka gładka.

Pod samym szczytem sąsiadki łączy zestaw trzech złączy, opisany w tabeli. Obwódka zamykająca (połączenie ścisłe) nie wpuszcza treści między komórki i nie pozwala białkom błony przepływać z jednego bieguna na drugi. Obwódka zwierająca spina filamenty aktynowe w pierścień. Desmosomy działają jak punktowe spawy.

Skutek jest ważny: prawie wszystko, co ma trafić do organizmu, musi przejść przez wnętrze komórki. Od strony światła stoją nośniki pobierające, a od boków i dołu te, które oddają ładunek dalej.

Na preparacie: równy szereg owalnych jąder, różowawa cytoplazma i cienka, wyraźna linia na brzegu. Komórki śluzowe powierzchni żołądka, z którymi można go pomylić przy odźwierniku, mają cytoplazmę jasną od śluzu i żadnego rąbka. Woda wędruje tu za solą. Na⁺ pompowany do szpar bocznych podnosi tam stężenie, woda podąża za nim i szpary się rozszerzają, co po posiłku widać w preparacie.""",
punkty=['jądro owalne u podstawy', 'rąbek prążkowany na szczycie', 'zamykająca → zwierająca → desmosom', 'mitochondria i siateczka gładka', 'połączenia ścisłe dzielą błonę na bieguny'],
tab=[['Złącze (od góry)', 'Białka', 'Cytoszkielet', 'Rola'], ['obwódka zamykająca', 'klaudyny, okludyna, ZO', 'aktyna', 'uszczelnia'], ['obwódka zwierająca', 'E-kadheryna, kateniny', 'aktyna', 'przyleganie'], ['desmosom', 'desmogleiny, desmokoliny', 'filamenty pośrednie', 'odporność na rozrywanie']],
klin='Enterotoksyna Clostridium perfringens niszczy białka połączeń ścisłych: nabłonek traci szczelność, płyn ucieka do światła i pojawia się biegunka po zatruciu pokarmowym.',
polacz=['k-jc-mikrokosmki', 'k-jc-cukry-bialka', 'k-jc-chylomikrony'],
swiat='Rząd wysokich, półprzezroczystych kolumn z owalnym jądrem na dole, spiętych tuż pod szczytem jak pierścieniem; w środku liczne podłużne mitochondria świecą delikatnie, na górze szczoteczka.')

karta(id='k-jc-cukry-bialka', zast=['k-jc-cukry-bialka'], miejsce_z='k-jc-cukry-bialka',
t='SGLT1, GLUT2, PepT1: droga cukrów i peptydów',
la='', en='~Brush-border digestion and absorption', str='337, 348',
kr='Glukoza i galaktoza wchodzą do enterocytu przez SGLT1 razem z Na⁺, fruktoza przez GLUT5, a wszystkie trzy wychodzą dołem przez GLUT2. Di- i tripeptydy wciąga PepT1 razem z protonami.',
wi="""Sposób wchłaniania zależy od tego, jakie cząsteczki dało trawienie. Ostatnie cięcie odbywa się w glikokaliksie. Laktaza rozkłada laktozę na glukozę i galaktozę, sacharaza-izomaltaza sacharozę na glukozę i fruktozę (rozcina też rozgałęzienia skrobi), a maltaza kończy maltozę. Peptydazy skracają łańcuchy do aminokwasów, dipeptydów i tripeptydów.

Glukoza potrafi wchodzić pod górę stężeń, bo SGLT1 sprzęga ją z dwoma jonami Na⁺ płynącymi z górki. Tę górkę utrzymuje pompa Na⁺/K⁺ w błonie podstawno-bocznej: wyrzuca 3 Na⁺, pobiera 2 K⁺ i zużywa ATP. To transport wtórnie aktywny. Fruktozie wystarcza GLUT5, czyli dyfuzja ułatwiona, bez nakładu energii.

Aminokwasy mają kilka własnych nośników, często też zależnych od Na⁺. Małe peptydy, które weszły w całości, rozbijają peptydazy w cytoplazmie, więc do krwi trafiają głównie pojedyncze aminokwasy. Cały ten ładunek zbierają kapilary kosmka, a żyła wrotna niesie go prosto do wątroby, zanim zobaczy go reszta ciała.

Ulubione pytanie z pogranicza: w chorobie Hartnupów zepsuty jest nośnik aminokwasów obojętnych, a mimo to te aminokwasy częściowo docierają do organizmu. Wchodzą ukryte w di- i tripeptydach przez PepT1, który działa niezależnie.""",
punkty=['laktaza, sacharaza-izomaltaza, maltaza', 'SGLT1: glukoza i galaktoza z 2 Na⁺', 'GLUT5: fruktoza; GLUT2: wyjście', 'PepT1: peptydy z H⁺', 'pompa Na⁺/K⁺ napędza całość'],
tab=[['Cząsteczka', 'Wejście od światła', 'Wyjście dołem'], ['glukoza, galaktoza', 'SGLT1 (2 Na⁺)', 'GLUT2'], ['fruktoza', 'GLUT5', 'GLUT2'], ['di- i tripeptydy', 'PepT1 (H⁺)', 'po rozbiciu, jako aminokwasy'], ['aminokwasy', 'nośniki, często z Na⁺', 'osobne nośniki']],
klin='Nietolerancja laktozy: z wiekiem ubywa laktazy, cukier zostaje w świetle, ściąga wodę i fermentuje w okrężnicy. Płyn nawadniający łączy glukozę z solą, bo SGLT1 pociąga za nimi wodę.',
polacz=['k-jc-enterocyt', 'k-jc-kosmek-naczynia', 'k-jc-tluszcze'],
swiat='Na szczoteczce małe nożyczki-enzymy rozcinają połączone pary kulek na pojedyncze; te wpadają do komórki, przelatują przez nią i zaraz znikają w czerwonej kapilarze pod spodem.')

karta(id='k-jc-tluszcze', zast=['k-jc-tluszcze'], miejsce_z='k-jc-tluszcze',
t='Lipoliza: lipaza, kolipaza i micele',
la='micella', en='~Fat emulsification, lipolysis and micelles', str='337, 339',
kr='Sole żółciowe emulgują tłuszcz i tworzą micele (wg podręcznika ok. 2 nm). Lipaza trzustkowa, przytrzymana przez kolipazę, odcina kwasy tłuszczowe z pozycji 1 i 3, zostawiając 2-monogliceryd.',
wi="""Kwas żółciowy ma stronę lubiącą wodę i stronę lubiącą tłuszcz. Dzięki temu rozbija wielką kroplę na zawiesinę drobniutkich, co ogromnie powiększa pole działania enzymów. Lipazy z żołądka i trzustki tną lipidy na glicerol, monoglicerydy i kwasy tłuszczowe. Sole żółciowe same spychałyby enzym z powierzchni kropli, dlatego trzustka dodaje kolipazę, białkową kotwicę.

Produkty pakują się w micele: maleńkie skupiska z solami żółciowymi na zewnątrz, które jak promy przewożą nierozpuszczalny ładunek przez warstwę wody przy rąbku. Z nich monoglicerydy i kwasy tłuszczowe przenikają przez błonę mikrokosmków, częściowo samą dyfuzją, częściowo z pomocą białek transportujących. Cholesterol ma osobne wejście, transporter NPC1L1.

Micela nie wchodzi do komórki. Sole żółciowe zostają w świetle i obsługują kolejne porcje. Większość odzyskuje dopiero końcowy odcinek jelita krętego, skąd żyłą wrotną wracają do wątroby i znów do żółci. To krążenie jelitowo-wątrobowe obraca tą samą pulą kilka razy na dobę.

Trzustka dorzuca też fosfolipazę A2 (odcina jeden kwas z fosfolipidu) i esterazę cholesterolu. Gdy brakuje żółci albo lipazy, tłuszcz zostaje w stolcu (stolec tłuszczowy), a wraz z nim uciekają witaminy A, D, E i K.""",
punkty=['emulsja → lipoliza → micele', 'lipaza trzustkowa + kolipaza', 'produkt: 2-monogliceryd i kwasy tłuszczowe', 'dyfuzja i transportery; NPC1L1 dla cholesterolu', 'sole żółciowe wracają z końca krętego'],
klin='Ezetymib blokuje NPC1L1 i obniża cholesterol we krwi. Orlistat hamuje lipazy, więc część tłuszczu z posiłku wychodzi ze stolcem.',
polacz=['k-jc-chylomikrony', 'k-jc-crohn', 'k-jc-cukry-bialka'],
swiat='Nad szczoteczką pływają duże żółte krople; zielonkawe sole żółciowe rozbijają je na chmurę maleńkich kuleczek-miceli, a z nich kropki wnikają między mikrokosmki; maskotka może rozbijać krople, przeskakując przez nie.')

karta(id='k-jc-chylomikrony', zast=['k-jc-tluszcze-ser', 'k-jc-chylomikrony'], miejsce_z='k-jc-chylomikrony',
t='Chylomikrony: od siateczki gładkiej do chłonki',
la='chylomicra; reticulum endoplasmicum leve', en='Triglyceride resynthesis and chylomicrons', str='338–339',
kr='Siateczka gładka enterocytu odbudowuje triglicerydy, białko MTP ładuje je na apolipoproteinę B-48, a aparat Golgiego kończy chylomikron (0,2–1 µm). Ten wychodzi egzocytozą bokiem komórki do naczynia chłonnego.',
wi="""W cytoplazmie białka wiążące kwasy tłuszczowe dostarczają zdobycz do siateczki gładkiej. Tam z kwasów i monoglicerydów znów powstają triglicerydy (reestryfikacja). W mikroskopie elektronowym po tłustym posiłku jej pęcherzyki są pełne drobnych kropli, które koło jądra zlewają się w większe kule. Odrywają się też pęcherzyki transportujące.

Siateczka szorstka produkuje apolipoproteiny, a aparat Golgiego dodaje cukry i składa lipoproteiny. Triglicerydy dostają cienką białkową otoczkę i jako gotowe paczki trafiają do pęcherzyków wydzielniczych.

Pęcherzyki zlewają się z błoną boczną i podstawną, a ładunek ląduje w szparze między komórkami. Chylomikrony są za duże, by przebić się do kapilary przez blaszkę podstawną, więc wciskają się do lacteala szczelinami jego śródbłonka. Chłonka mętnieje jak mleko, płynie przez przewód piersiowy i dopiero tak wpada do krwi, omijając przy pierwszym przejściu wątrobę.

Glicerol oraz kwasy o krótkich i średnich łańcuchach nie wymagają pakowania i idą wprost do naczyń krwionośnych. Dalej we krwi chylomikron dostaje od HDL białko apoC-II, które włącza lipazę lipoproteinową na śródbłonku w mięśniach i tkance tłuszczowej. Ogołocone resztki wychwytuje wątroba.""",
punkty=['siateczka gładka: reestryfikacja', 'apo B-48 i białko MTP', 'chylomikron 0,2–1 µm', 'egzocytoza → lacteal → przewód piersiowy', 'krótkie i średnie kwasy → krew'],
tab=[['Etap', 'Gdzie', 'Co się dzieje'], ['1', 'błona mikrokosmków', 'wejście produktów lipolizy'], ['2', 'siateczka gładka', 'powstają triglicerydy'], ['3', 'RER i aparat Golgiego', 'powstaje chylomikron'], ['4', 'bok komórki, lacteal', 'egzocytoza i odpływ chłonką']],
klin='Abetalipoproteinemia: wadliwe MTP, chylomikrony nie powstają, a enterocyty są wypchane kroplami tłuszczu (jasne, piankowate). Skutek: biegunka tłuszczowa i niedobór witamin A, D, E, K.',
polacz=['k-jc-tluszcze', 'k-jc-kosmek-naczynia', 'k-jc-enterocyt'],
swiat='Przestronne wnętrze komórki: sieć gładkich rurek, po których toczą się świecące żółte kropelki zlewające się przy wielkim jądrze, szorstkie błony i stosy talerzy aparatu Golgiego; potem żółtawe paczki wyskakują z bocznej ściany w szczelinę, suną w dół i wpadają do jasnej rurki chłonnej, która mętnieje jak mleko, a drobne kropki skręcają do czerwonej kapilary.')

karta(id='k-jc-kubkowe', zast=['k-jc-kubkowe', 'k-jc-sroodnablonkowe'], miejsce_z='k-jc-kubkowe',
t='Komórki kubkowe i limfocyty w nabłonku',
la='exocrinocytus caliciformis; lymphocyti intraepitheliales', en='Goblet cells and intraepithelial lymphocytes', str='335, 338',
kr='Komórka kubkowa to jednokomórkowy gruczoł: jądro zepchnięte do wąskiej podstawy, szczyt pełen mucynogenu, blady w HE, purpurowy w PAS. Obok leżą limfocyty śródnabłonkowe o małych, kulistych, ciemnych jądrach.',
wi="""U dołu kubka leży jądro i siateczka szorstka (buduje białkowy trzon mucyny), nad nimi duży aparat Golgiego dokleja łańcuchy cukrowe, a wyżej czekają ziarna. Przy zwykłej obróbce tkanki mucyny się wypłukują, stąd jasny kielich. Metoda PAS wykrywa cukry, więc świecą kielichy i rąbek szczoteczkowy, a błękit alcjanowy pokazuje mucyny kwaśne.

Po egzocytozie główna mucyna jelita, MUC2, chłonie wodę, pęcznieje wielokrotnie i tworzy żel. Ten śluz zwilża, chroni nabłonek i trzyma bakterie na dystans. Kubkowych przybywa wzdłuż przewodu: w dwunastnicy jest ich najmniej, w krętym sporo, a najwięcej w okrężnicy i odbytnicy, gdzie twardniejąca treść wymaga poślizgu.

Limfocyty śródnabłonkowe tkwią między enterocytami, nad blaszką podstawną. To głównie limfocyty T CD8⁺, które usuwają komórki zakażone i uszkodzone. Ich jądra są mniejsze i ciemniejsze niż jądra sąsiadów i często leżą wyżej lub niżej niż ich równy rząd. Są tu też pojedyncze komórki dokrewne, w rutynowym barwieniu prawie niewidoczne.

Wydzielanie płynie stale w małych porcjach, a gwałtownie rośnie po acetylocholinie, podrażnieniu i w zapaleniu. Żeby mucyna porządnie się rozwinęła, potrzeba wodorowęglanów, których wydzielanie zależy od kanału CFTR. Dlatego w mukowiscydozie śluz jest gęsty i lepki, a noworodkowi może zaczopować jelito.""",
punkty=['jądro u podstawy, mucynogen u szczytu', 'HE blade, PAS dodatnie', 'MUC2 → żel śluzu', 'kubkowych przybywa ku odbytnicy', 'limfocyty śródnabłonkowe: głównie T CD8⁺'],
tab=[['Metoda', 'Komórka kubkowa'], ['HE', 'jasny, „pusty” kielich'], ['PAS', 'purpurowy kielich i rąbek'], ['błękit alcjanowy', 'niebieskie mucyny kwaśne']],
polacz=['k-jc-brunner', 'k-jc-celiakia', 'k-jc-malt'],
swiat='Co pewien czas pękata komórka w kształcie kielicha „kichnie” obłokiem przezroczystego śluzu, który rozlewa się i gęstnieje, gdy wchłonie wodę (można się na nim ślizgać); obok małe, okrągłe, ciemnofioletowe kulki limfocytów wciśnięte między kolumny enterocytów, lekko drgają, ale zostają na miejscu.')

karta(id='k-jc-kosmek-naczynia', zast=['k-jc-rdzen', 'k-jc-kosmek-naczynia'], miejsce_z='k-jc-kosmek-naczynia',
t='Rdzeń kosmka: kapilary okienkowe i lacteal',
la='', en='~Villus core and microcirculation', str='335–336, 341',
kr='Pod nabłonkiem kosmka biegnie sieć kapilar z okienkami (fenestrami), zasilana tętniczką i opróżniana żyłką. Środkiem idzie szerokie, ślepo zakończone naczynie chłonne, lacteal. Wymiana przeciwprądowa czyni szczyt kosmka wrażliwym na niedotlenienie.',
wi="""Rdzeń to luźna tkanka łączna, przedłużenie blaszki właściwej. Mieszkają w niej fibroblasty, limfocyty, komórki plazmatyczne i pojedyncze miocyty gładkie.

Śródbłonek kapilar ma okienka (pory o średnicy kilkudziesięciu nanometrów, zwykle z cienką przeponą), przez które wchłonięte cząsteczki łatwo przenikają do krwi. Lacteal ma cienką ścianę, przerywaną blaszkę podstawną i luźne styki komórek, dzięki czemu przyjmuje duże cząstki. Na preparacie to jasna szczelina pośrodku, często zapadnięta i przez to trudna do znalezienia.

U nasady tętniczka, żyłka i naczynie chłonne łączą się z większymi pniami pod blaszką mięśniową. Tamtejsza sieć chłonna opływa również grudki limfatyczne.

Haczyk egzaminacyjny: naczynie doprowadzające i odprowadzające biegną obok siebie jak ramiona spinki do włosów. Tlen przeskakuje z jednego do drugiego, zanim dotrze na czubek. Dlatego szczyt kosmka ma go najmniej i pierwszy obumiera przy niedokrwieniu jelita, a komórki na dnie krypt zwykle przeżywają i potrafią odbudować nabłonek. Tuż pod nabłonkiem leżą też miofibroblasty (fibroblasty zdolne do skurczu), które wysyłają sygnały wpływające na dojrzewanie komórek nad nimi.""",
punkty=['tętniczka → kapilary okienkowe → żyłka', 'lacteal: ślepy, przerywana blaszka podstawna', 'fibroblasty, limfocyty, plazmocyty, miocyty', 'szczyt kosmka pierwszy cierpi przy niedokrwieniu'],
tab=[['Naczynie', 'Ściana', 'Co zabiera'], ['kapilara', 'śródbłonek z okienkami, pełna blaszka podstawna', 'cukry, aminokwasy, glicerol, krótkie kwasy'], ['lacteal', 'cienka, nieszczelna', 'chylomikrony']],
polacz=['k-jc-blaszka', 'k-jc-chylomikrony', 'k-jc-cukry-bialka'],
swiat='Miękkie, pastelowe wnętrze palca: czerwone i niebieskie pętle kapilar z okienkami wokół ścian, drobinki płyną tętniczką w górę i żyłką w dół, pośrodku szeroka jasna rurka chłonna ze ślepym końcem przy szczycie, w niej powoli unoszą się krople tłuszczu; dookoła włókna, gwiaździste fibroblasty, limfocyty i komórki plazmatyczne.')

karta(id='k-jc-blaszka', zast=['k-jc-blaszka', 'k-jc-kosmek-miesnie'], miejsce_z='k-jc-blaszka',
t='Blaszka właściwa i pompa mięśniowa kosmków',
la='lamina propria mucosae; lamina muscularis mucosae', en='Lamina propria and muscularis mucosae', str='340–341, 348',
kr='Cienkie pasma miocytów odchodzące od blaszki mięśniowej śluzówki wchodzą w kosmki i rytmicznie je skracają. To przyspiesza wchłanianie i wypycha chłonkę w głąb ściany. Rytmem kieruje splot podśluzowy.',
wi="""Blaszka właściwa leży tuż pod nabłonkiem na całej długości jelita. To luźna tkanka łączna z gęstą siecią naczyń krwionośnych i chłonnych, włóknami nerwowymi, miocytami i rozproszoną tkanką limfatyczną. Szczególnie dużo jest tu plazmocytów wydzielających przeciwciała klasy IgA, obok nich limfocyty, makrofagi, eozynofile i komórki tuczne.

Pod nią ciągnie się blaszka mięśniowa błony śluzowej, cienka taśma należąca jeszcze do śluzówki. Jej włókna wnikają do każdego kosmka razem z naczyńkami i nerwami. Skurcz skraca kosmek i wyciska lacteal jak gąbkę, rozkurcz pozwala mu się ponownie napełnić. Chłonka rusza ku większym naczyniom podśluzówki i krezki.

Te same mięśnie wywołują też drobne, miejscowe ruchy fałdów okrężnych, więc nabłonek ciągle styka się ze świeżą porcją treści.

Na preparacie wyraźne pasmo mięśniowe pod dnami krypt to granica: wszystko powyżej jest błoną śluzową, wszystko poniżej należy już do podśluzówki. Od tej kreski warto zaczynać orientację w każdym skrawku. Blaszka mięśniowa ma zwykle dwie cienkie warstewki: wewnętrzną okrężną i zewnętrzną podłużną. Mogą je rozpychać pojedyncze grudki limfatyczne, a w dwunastnicy przecinają je przewody gruczołów.""",
punkty=['luźna tkanka łączna, dużo plazmocytów IgA', 'blaszka mięśniowa = granica śluzówki', 'miocyty w kosmku: skracanie i pompowanie', 'poruszają też fałdami okrężnymi', 'sterowanie: splot Meissnera'],
polacz=['k-jc-kosmek-naczynia', 'k-jc-podsluzowa', 'k-jc-malt'],
swiat='Cały dywan kosmków pulsuje w równym rytmie, kosmki skracają się i wydłużają; zabawa: skakać z kosmka na kosmek w rytmie, bo kurczący się kosmek podrzuca maskotkę; niżej cienka taśma mięśni (blaszka mięśniowa), przez którą trzeba się przecisnąć.')

karta(id='k-jc-macierzyste', zast=['k-jc-krypty', 'k-jc-macierzyste', 'k-jc-odnowa'], miejsce_z='k-jc-macierzyste',
t='Krypty: komórki macierzyste i taśma odnowy',
la='glandulae intestinales (cryptae Lieberkuehni); cellulae staminales', en='Intestinal crypts, stem cells and renewal', str='335, 338, 340',
kr='Krypty Lieberkühna to cewki między nasadami kosmków. Przy ich dnie komórki macierzyste (marker Lgr5) dają wszystkie typy komórek nabłonka. Potomstwo wędruje w górę i w ciągu tygodnia łuszczy się ze szczytu kosmka.',
wi="""Krypta to wpuklenie nabłonka w blaszkę właściwą, bez przerwy przechodzące w wyściółkę kosmka. Komórki macierzyste siedzą w jej dolnej części, między komórkami Panetha i tuż nad nimi. Sygnał Wnt od sąsiadów utrzymuje je w stanie niedojrzałym. Jedna z rycin podręcznika wskazuje okolicę ujścia, lecz tekst i badania z Lgr5 mówią o dole.

Wyżej komórki potomne dzielą się jeszcze kilka razy, po czym wybierają los. Aktywny szlak Notch kieruje ku enterocytom, a jego wyłączenie ku komórkom wydzielniczym: kubkowym, dokrewnym i Panetha. Z tej samej puli powstają też komórki M. Wszystkie jadą w górę, tylko komórki Panetha schodzą na dno.

Dojrzała komórka pracuje na kosmku, a na szczycie ginie (apoptoza) i odpada do światła. Cała droga trwa najwyżej tydzień, a jelito cienkie gubi w ten sposób codziennie miliardy komórek. Dlatego mitozy znajdziesz w kryptach, a nie na kosmkach.

Kierunek życia wyznaczają przeciwne gradienty: przy dnie mocny Wnt każe się dzielić, ku kosmkowi rosną sygnały BMP, które dzielenie wyłączają. Gdy w szlaku Wnt zepsuje się gen APC, komórka dzieli się bez polecenia i powstaje polip, częściej w jelicie grubym niż cienkim.""",
punkty=['cewki ciągłe z nabłonkiem kosmków', 'macierzyste przy dnie: Lgr5, Wnt', 'Notch: enterocyt albo komórka wydzielnicza', 'tylko Panetha schodzą w dół', 'do tygodnia życia, miliardy dziennie'],
klin='Chemioterapia, napromienianie i leki hamujące podziały uderzają w krypty: nabłonek jednowarstwowy walcowaty nie nadąża się odnawiać, powstają ubytki i biegunka.',
polacz=['k-jc-paneth', 'k-jc-enterocyt', 'k-jc-kosmki'],
swiat='Ciemniejsze otwory u nasady kosmków; po wskoczeniu zamknięta dookoła studnia z ciasno ułożonych komórek, z góry sączy się światło; komórki macierzyste jarzą się i co jakiś czas dzielą, a nowe suną po ścianie w górę jak po ruchomych schodach aż na czubek kosmka, gdzie odrywają się i odpływają jak płatki.')

karta(id='k-jc-paneth', zast=['k-jc-paneth'], miejsce_z='k-jc-paneth',
t='Komórki Panetha: lizozym i defensyny',
la='cellula Panethi', en='Paneth cell', str='336, 338, 340, 349',
kr='Na dnie krypt: piramidalne komórki z dużymi, jaskrawo kwasochłonnymi ziarnami od strony światła i zasadochłonną podstawą. W ziarnach lizozym, fosfolipaza A2 i defensyny, czyli broń odporności wrodzonej.',
wi="""Leżą poniżej strefy komórek macierzystych, najliczniej w jelicie krętym. Mają budowę typowej komórki egzokrynnej robiącej białko: u dołu obfita siateczka szorstka (stąd niebieskawy odcień), nad jądrem aparat Golgiego, u szczytu wielkie ziarna chwytające eozynę. Widać je od razu, nawet przy średnim powiększeniu. Obok bywają komórki kubkowe i dokrewne typu otwartego.

Trzy bronie z tabeli przyczepiają się do błon drobnoustrojów i ścian bakterii, po czym je niszczą. Wyrzut ziaren wywołują składniki bakterii rozpoznawane przez receptory, między innymi NOD2. Nie trzeba wcześniejszego „poznania” wroga, więc to odporność nieswoista.

W ten sposób pilnują liczby i składu flory w ciasnej studzience, a zarazem karmią sąsiednie komórki macierzyste sygnałami wzrostu. Same żyją tygodniami, czyli znacznie dłużej niż enterocyty.

W żołądku i w lewej części okrężnicy prawidłowo ich nie ma. Gdy się tam pojawią, to metaplazja (zmiana typu nabłonka) po przewlekłym zapaleniu. Ciekawostka na piątkę: defensyny leżą w ziarnach jako nieczynne prekursory. U człowieka komórki Panetha magazynują też trypsynę, która po wyrzucie odcina zbędny fragment i uzbraja α-defensynę.""",
punkty=['dno krypty, najliczniej w krętym', 'duże ziarna kwasochłonne u szczytu', 'lizozym, fosfolipaza A2, defensyny', 'odporność wrodzona, receptor NOD2', 'żyją tygodniami'],
tab=[['Składnik', 'Co niszczy'], ['lizozym', 'peptydoglikan ściany bakterii'], ['fosfolipaza A2', 'fosfolipidy błon'], ['defensyny', 'dziurawią błonę (hydrofobowe peptydy)']],
klin='Przy niedoborze komórek Panetha bakterii w jelicie przybywa i łatwiej docierają do nabłonka, co sprzyja zapaleniu.',
polacz=['k-jc-macierzyste', 'k-jc-crohn', 'k-jc-malt'],
swiat='Dno studni: pękate komórki z ciemnym jądrem przy podstawie i jaskrawymi różowo-czerwonymi ziarnami od strony światła; gdy w krypcie pojawi się mała bakteria, ziarna wystrzeliwują w nią i rozpuszczają ją w obłoczku.')

karta(id='k-jc-celiakia', zast=['k-jc-celiakia'], miejsce_z='k-jc-celiakia',
t='Celiakia: gliadyna, transglutaminaza, HLA-DQ2',
la='morbus coeliacus', en='Coeliac disease', str='335',
kr='Niestrawione fragmenty gliadyny (z glutenu) zmienia transglutaminaza tkankowa i u nosicieli HLA-DQ2 lub DQ8 rusza atak limfocytów T. W biopsji: zanik kosmków, przerost krypt i tłum limfocytów śródnabłonkowych.',
wi="""Gliadyna ma dużo proliny i glutaminy, więc proteazy nie potrafią jej pociąć do końca. Długie peptydy przedostają się pod nabłonek, gdzie transglutaminaza tkankowa zamienia w nich glutaminę w kwas glutaminowy. Tak przerobiony fragment mocno siada w rowku cząsteczek HLA-DQ2/DQ8 i jest pokazywany limfocytom T CD4⁺. Te sypią cytokinami (interferon γ), a limfocyty cytotoksyczne w nabłonku zabijają enterocyty. Podobnie działają pokrewne białka żyta i jęczmienia.

Kosmki skracają się aż do płaskiej śluzówki, a krypty wydłużają, bo próbują nadrobić straty. Najciężej cierpią dwunastnica i początek czczego, które dostają najwięcej glutenu.

Ubywa powierzchni i dojrzałych komórek z enzymami rąbka, stąd zespół złego wchłaniania: biegunka tłuszczowa, chudnięcie, niedokrwistość z braku żelaza, osteoporoza z braku wapnia i witaminy D. Dieta bezglutenowa pozwala kosmkom odrosnąć, ale pamięć odpornościowa zostaje na całe życie.

HLA-DQ2 ma około co trzecia zdrowa osoba, więc sam gen nie wystarcza do zachorowania, ale brak DQ2 i DQ8 praktycznie wyklucza celiakię. Przy niedoborze IgA wynik przeciwciał bywa fałszywie ujemny, dlatego oznacza się też ich całkowity poziom. Nieleczona choroba zwiększa ryzyko chłoniaka jelita.""",
punkty=['gliadyna → transglutaminaza → HLA-DQ2/DQ8', 'zanik kosmków, przerost krypt', 'więcej limfocytów śródnabłonkowych', 'najciężej: dwunastnica i początek czczego', 'złe wchłanianie; dieta bezglutenowa'],
klin='Rozpoznanie: przeciwciała IgA przeciw transglutaminazie i biopsja dwunastnicy, póki chory je gluten. Ponad 25 limfocytów na 100 enterocytów to sygnał alarmowy.',
polacz=['k-jc-kosmki', 'k-jc-kubkowe', 'k-jc-macierzyste'],
swiat='Wyraźnie oznaczona, krótka nisza pokazowa: kosmki niskie i przerzedzone, tuż obok gęsty zdrowy las; barwa nieco zaczerwieniona, ale bez krwi i niczego strasznego; gdy nisza jest zbyt ryzykowna wizualnie, wystarczy schemat w karcie.')

karta(id='k-jc-podsluzowa', zast=['k-jc-podsluzowa'], miejsce_z='k-jc-podsluzowa',
t='Podśluzówka i splot Meissnera',
la='tela submucosa; plexus submucosus (Meissneri)', en='Submucosa and submucosal plexus', str='340, 348',
kr='Pod blaszką mięśniową leży tkanka łączna z dużymi naczyniami i zwojami splotu Meissnera. Neuron zwojowy poznasz po dużym, jasnym jądrze z wyraźnym jąderkiem. Splot steruje przede wszystkim wydzielaniem i śluzówką.',
wi="""Włókna kolagenowe i sprężyste są tu grubsze i gęstsze niż w blaszce właściwej. Dają śluzówce oparcie, a zarazem pozwalają jej przesuwać się względem mięśni. Biegną tędy większe tętniczki, żyłki oraz liczne drenujące naczynia chłonne, które odbierają zawartość z piętra powyżej.

Splot to drobne zwoje rozsiane w tej warstwie: po kilka dużych neuronów w otoczce małych komórek glejowych, powiązanych wiązkami włókien. Odbiera bodźce od nabłonka i odpowiada na miejscu. Acetylocholina i VIP (wazoaktywny peptyd jelitowy) zwiększają wydzielanie jonów i wody, a inne włókna regulują naczynia i blaszkę mięśniową, w tym ruch kosmków. Taki łuk odruchowy zamyka się w ścianie, bez udziału mózgu.

Chirurg zna ją jeszcze z innej strony: to najmocniejsza warstwa ściany jelita. Szew zespalający dwa końce musi ją chwycić, bo nić przeciągnięta przez samą śluzówkę albo luźne mięśnie łatwo się wyrywa.

Na skrawku zwój to gniazdo kilku komórek dużo większych od otoczenia: okrągłe, ekscentryczne jądro, ziarnista, zasadochłonna cytoplazma i drobne jądra glejowe dookoła. Nie pomyl go z przekrojem naczynia, które ma światło wysłane śródbłonkiem i często krwinki w środku.""",
punkty=['większe naczynia, liczne chłonne', 'zwoje Meissnera: neurony i glej', 'ACh i VIP: wydzielanie jonów i wody', 'także naczynia i blaszka mięśniowa', 'najmocniejsza warstwa, trzyma szwy'],
klin='Toksyna cholery przez cAMP otwiera w enterocytach kanał chlorkowy CFTR, a odruchy splotu jeszcze to nasilają: wodnista biegunka sięga wielu litrów na dobę.',
polacz=['k-jc-auerbach', 'k-jc-blaszka', 'k-jc-brunner'],
swiat='Jasna, luźna tkanka wokół grubych, spokojnie pulsujących naczyń, z rozgałęzionymi żółtymi nićmi nerwów łączącymi kępki neuronów, po których biegną iskierki impulsów; nad głową spód blaszki mięśniowej.')

karta(id='k-jc-auerbach', zast=['k-jc-auerbach'], miejsce_z='k-jc-auerbach',
t='Splot Auerbacha, komórki Cajala i perystaltyka',
la='plexus myentericus (Auerbachi)', en='Myenteric plexus and interstitial cells of Cajal', str='341–343',
kr='Między warstwą okrężną a podłużną leżą zwoje Auerbacha, główny sterownik perystaltyki. Rytm narzucają komórki śródmiąższowe Cajala (marker c-KIT): około 12 fal wolnych na minutę w dwunastnicy.',
wi="""Na preparacie to blade wysepki wśród ciemniejszych mięśni: duże neurony o jasnych jądrach i drobny glej. Razem z płycej położonym splotem tworzą jelitowy układ nerwowy, liczący setki milionów neuronów, zaliczanych głównie do układu autonomicznego. Nerw błędny przyspiesza ruchy, układ współczulny je hamuje, ale jelito potrafi pracować także samo.

Odruch perystaltyczny: kęs rozciąga ścianę, więc powyżej niego mięśniówka okrężna się kurczy (acetylocholina, substancja P), a poniżej rozluźnia (tlenek azotu, VIP). Treść przesuwa się w stronę odbytu.

Komórki Cajala tworzą sieć połączoną neksusami (kanałami między komórkami) z miocytami i przekazują im rytmiczne wahania potencjału. Skurcz pojawia się, gdy na szczycie takiej fali dołączy sygnał z nerwów lub hormonów. Częstość maleje od dwunastnicy do końca krętego (ok. 8–9 na minutę), co dodatkowo popycha zawartość w dół.

Na czczo co mniej więcej 90–120 minut przez żołądek i jelito cienkie przetacza się silna fala sprzątająca (wędrujący kompleks motoryczny), wiązana z motyliną. Zmiata resztki i bakterie w stronę okrężnicy, a posiłek ją przerywa.""",
punkty=['między warstwami mięśni', 'powyżej kęsa skurcz (ACh), poniżej rozkurcz (NO, VIP)', 'Cajal: rozrusznik, c-KIT', 'fale wolne: 12 → 8 na minutę', 'z Meissnerem: jelitowy układ nerwowy'],
tab=[['Splot', 'Gdzie', 'Główne zadanie'], ['Meissnera', 'błona podśluzowa', 'wydzielanie i śluzówka'], ['Auerbacha', 'między warstwami mięśni', 'perystaltyka']],
klin='Choroba Hirschsprunga: neuroblasty z grzebienia nerwowego nie docierają na koniec jelita grubego, brak zwojów, odcinek stale się kurczy, a jelito powyżej rozdyma. Guzy GIST pochodzą z linii komórek Cajala (CD117).',
polacz=['k-jc-podsluzowa', 'k-jc-miesniowa'],
swiat='Płaska sieć jasnych węzłów z neuronami i cienkich nici rozpięta między dwiema warstwami mięśni; impuls-iskierka biegnie po sieci i wywołuje falę skurczu; przeszkoda: przemknąć między jedną falą a drugą.')

karta(id='k-jc-miesniowa', zast=['k-jc-miesniowa', 'k-jc-surowicza'], miejsce_z='k-jc-miesniowa',
t='Mięśniówka i surowicówka na przekroju',
la='tunica muscularis; tunica serosa', en='Muscular coat and serosa', str='334, 337, 342–343',
kr='Na poprzecznym przekroju jelita wewnętrzna warstwa okrężna leży wzdłuż cięcia (wydłużone jądra), a zewnętrzna podłużna jest ścięta w poprzek (okrągłe profile). Na wierzchu surowicówka z mezotelium.',
wi="""Obie warstwy to mięśnie gładkie: wrzecionowate miocyty z jednym centralnym jądrem, sprzężone neksusami (kanałami między komórkami). Wewnętrzna otacza podśluzówkę i kurcząc się, zwęża światło. Zewnętrzna, tuż pod surowicówką, skraca odcinek. Przy cięciu podłużnym obraz się odwraca. Ich współpraca daje silne fale przesuwające treść oraz odcinkowe przewężenia, które ją mieszają.

Surowicówka to cienka warstewka tkanki łącznej przykryta mezotelium: jednym rzędem płaskich lub sześciennych komórek pochodzenia mezodermalnego. Ich płyn pozwala pętlom ślizgać się po sobie. Powłoka przechodzi płynnie z krezki, którą docierają naczynia i nerwy.

Egzaminatorzy lubią porównania z tabeli. Druga pułapka: znaczna część dwunastnicy leży zaotrzewnowo, więc od tyłu okrywa ją przydanka, czyli włóknista tkanka bez mezotelium, zrośnięta z otoczeniem. Czcze i kręte wiszą na krezce i są pokryte surowicówką prawie dookoła.

Miocyt gładki nie ma prążków, sarkomerów ani kanalików T. Aktyna zaczepia się o ciałka gęste, jamki w błonie (kaweole) pomagają wprowadzać Ca²⁺, a zamiast troponiny wapń wiąże kalmodulina, która uruchamia kinazę lekkich łańcuchów miozyny. W barwieniu trójbarwnym Massona mięśnie są czerwone, a kolagen niebieski lub zielony.""",
punkty=['okrężna wewnątrz, podłużna na zewnątrz', 'cięcie poprzeczne: okrężna wzdłuż, podłużna w poprzek', 'mezotelium płaskie lub sześcienne, z mezodermy', 'ciągłe z mezotelium krezki', 'dwunastnica w dużej części z przydanką'],
tab=[['Narząd', 'Mięśniówka'], ['przełyk, górna część', 'prążkowana'], ['żołądek', 'trzy warstwy, w tym skośna'], ['jelito cienkie', 'okrężna i podłużna'], ['okrężnica', 'okrężna i trzy taśmy']],
klin='Mięśniak gładkokomórkowy (leiomyoma) to łagodny guz z miocytów; Junqueira podaje go jako najczęstszy nowotwór łagodny żołądka i jelita cienkiego.',
polacz=['k-jc-auerbach', 'k-jc-faldy'],
swiat='Korytarz z dwóch pięter: grube pasma włókien biegnące dookoła jak obręcze, a dalej pasma wzdłuż, po których przechodzi fala skurczu; na skraju spokojne sklepienie z cienkiej, gładkiej błony płaskich komórek, przez którą prześwituje ciepłe światło; dalej się nie przechodzi.')

# ---------------- JELITO KRĘTE ----------------

karta(id='k-jc-malt', zast=['k-jc-malt', 'k-jc-komorki-m'], miejsce_z='k-jc-malt',
t='Kępki Peyera i komórki M: od antygenu do IgA',
la='noduli lymphoidei aggregati (Peyeri); cellula M', en='Peyer patches and M cells', str='301–302, 340, 342',
kr='W jelicie krętym grudki chłonne zbijają się w kępki Peyera. Nabłonek nad nimi ma komórki M: zamiast rąbka mikrofałdy, od spodu kieszeń z limfocytami. Przenoszą antygeny transcytozą na drugą stronę.',
wi="""Tkanka limfatyczna błon śluzowych (MALT) jest rozsiana wszędzie, ale tutaj tworzy wielkie skupiska w blaszce właściwej i podśluzówce. Jedna kępka to dziesiątki grudek bez torebki, często z jasnymi ośrodkami rozmnażania. Leżą po stronie przeciwnej do krezki, a nad ich kopułami kosmki zanikają.

Komórka M ma skąpy glikokaliks, więc drobnoustroje łatwo się jej czepiają. Zagarnia cząstki, a nawet całe bakterie, przewozi w pęcherzykach bez trawienia i wypuszcza do głębokiej kieszeni w błonie podstawno-bocznej. Czekają tam limfocyty, makrofagi i komórki dendrytyczne, a dziurawa jak sito blaszka podstawna pozwala im wchodzić i wychodzić. To ciągłe pobieranie próbek jest filarem obrony śluzówki.

Komórki dendrytyczne prezentują antygen pomocniczym limfocytom T, te pobudzają limfocyty B, a z nich powstają plazmocyty IgA. Dwie cząsteczki IgA spięte w dimer łapie od dołu receptor pIgR na enterocycie i przewozi do światła. Kawałek receptora (składnik wydzielniczy) zostaje przy przeciwciele i chroni je przed proteazami.

Pobudzone limfocyty B i T nie zostają na miejscu: wędrują chłonką do węzłów krezkowych, potem krwią i wracają do śluzówki jelita dzięki parze integryna α4β7 i adresyna MAdCAM-1. Tak jedna próbka z jednej kępki uodparnia długi odcinek.""",
punkty=['kępki: dziesiątki grudek bez torebki', 'komórka M: mikrofałdy i kieszeń', 'transcytoza antygenów', 'Th → limfocyty B → plazmocyty IgA', 'pIgR przenosi IgA do światła'],
tab=[['Cecha', 'Enterocyt', 'Komórka M'], ['szczyt', 'rąbek szczoteczkowy', 'mikrofałdy'], ['glikokaliks', 'obfity', 'skąpy'], ['spód', 'płaska podstawa', 'kieszeń z komórkami odporności']],
klin='Salmonella, Shigella i wirus polio używają komórek M jako furtki. W durze brzusznym owrzodzenia układają się nad kępkami Peyera i mogą przebić ścianę.',
polacz=['k-jc-blaszka', 'k-jc-crohn', 'k-jc-paneth'],
swiat='Pole okrągłych, miękko wypukłych kopuł wśród kosmków; w nabłonku każdej duże komórki M z krótkimi fałdami zamiast szczoteczki, od spodu z głęboką kieszenią pełną okrągłych limfocytów i większych komórek z wypustkami; u góry komórka chwyta bakterię i w pęcherzyku przewozi ją w dół; wnętrze kopuły rojne, oplecione siecią naczyń chłonnych.')

karta(id='k-jc-crohn', zast=['k-jc-crohn'], miejsce_z='k-jc-crohn',
t='Choroba Leśniowskiego-Crohna i utrata końca jelita',
la='morbus Crohn', en='Crohn disease', str='342',
kr='Przewlekłe zapalenie, najczęściej końca jelita krętego i okrężnicy, które idzie skokami i potrafi przejść przez całą grubość ściany. Typowe: ziarniniaki bez serowacenia, przetoki i zwężenia.',
wi="""Przyczyna to słabo rozwikłany splot genów (m.in. NOD2), środowiska (palenie pogarsza przebieg) i odporności. Nadmiernie pobudzone limfocyty T z cytokiną TNF-α podtrzymują stan zapalny, który zajmuje jedną warstwę albo wszystkie. Chore fragmenty przeplatają się ze zdrowymi. Objawy to ból, biegunka, miejscowe krwawienia i gorsze wchłanianie. Pod mikroskopem szuka się ziarniniaków (zbitych gromadek przekształconych makrofagów) bez martwicy, a powikłaniem bywają przetoki, czyli nienaturalne kanały między narządami. Tłumacze Junqueiry dodają, że zmiany mogą wystąpić w każdym odcinku przewodu pokarmowego.

Utrata końca jelita krętego boli w szczególny sposób, bo tylko tam działają dwa wyspecjalizowane odbiorniki. Receptor kubilina (z białkiem amnionless) wychwytuje witaminę B12 związaną z czynnikiem wewnętrznym z żołądka. Transporter ASBT odzyskuje kwasy żółciowe razem z Na⁺.

Po zniszczeniu lub wycięciu tego odcinka rozwija się więc niedokrwistość megaloblastyczna (duże, niedojrzałe erytrocyty), a kwasy żółciowe spływają do okrężnicy i wywołują wodnistą biegunkę. Gdy ich pula się kurczy, gorzej trawi się tłuszcz i łatwiej powstają kamienie w pęcherzyku.

Makroskopowo śluzówka przypomina bruk (owrzodzenia dzielą obrzęknięte wysepki), ściana grubieje, a tłuszcz krezki „pełznie” na jelito. Leki biologiczne blokują TNF-α albo integrynę α4β7, którą limfocyty trafiają do jelita.""",
punkty=['najczęściej koniec krętego i okrężnica', 'geny (NOD2), środowisko, odporność', 'pełnościenne i odcinkowe', 'ziarniniaki, przetoki, zwężenia', 'kubilina: B12; ASBT: kwasy żółciowe'],
tab=[['Cecha', 'Crohn', 'Wrzodziejące zapalenie jelita grubego'], ['gdzie', 'cały przewód, głównie kręte i okrężnica', 'odbytnica i okrężnica'], ['rozkład', 'skokowy', 'ciągły od odbytnicy'], ['głębokość', 'cała ściana', 'głównie śluzówka'], ['histologia', 'ziarniniaki, głębokie szczeliny', 'ropnie krypt']],
polacz=['k-jc-malt', 'k-jc-tluszcze', 'k-jc-paneth'],
swiat='Spokojny, zaciszny odcinek jelita krętego, ściana z lekko zaczerwienionym, obrzmiałym fragmentem (bez krwi), za nim zdrowe kopuły grudek.')

# ---------------- nowe fakty z ksiazki, dopisane do listy (brakujace szczegoly) ----------------
T = 'tab. 15-1 (komórki enteroendokrynowe)'
NOWE_FAKTY = [
 ('334', 'Komórki S jelita cienkiego wydzielają sekretynę: pobudza wydzielanie wody i HCO3 przez trzustkę i pęcherzyk żółciowy, hamuje HCl i opróżnianie żołądka.', 2, 'k-jc-dokrewne', T),
 ('334', 'Komórki I jelita cienkiego wydzielają CCK: pobudza enzymy trzustki i skurcz pęcherzyka, hamuje HCl.', 2, 'k-jc-dokrewne', T),
 ('334', 'Komórki K (dwunastnica i czcze) wydzielają GIP: pobudza wydzielanie insuliny, hamuje HCl.', 2, 'k-jc-dokrewne', T),
 ('334', 'Komórki L (kręte i grube) wydzielają GLP-1 i peptyd YY.', 2, 'k-jc-dokrewne', T),
 ('334', 'Komórki Mo wydzielają motylinę, która nasila motorykę jelit.', 2, 'k-jc-dokrewne', T),
 ('334', 'Komórki N jelita krętego wydzielają neurotensynę, która hamuje HCl.', 3, 'k-jc-dokrewne', T),
 ('334', 'Somatostatyna komórek D hamuje sąsiednie komórki DNES; serotonina i substancja P komórek EC nasilają motorykę.', 2, 'k-jc-dokrewne', T),
 ('334', 'Mięśniaki gładkokomórkowe to łagodne guzy z miocytów, najczęstszy nowotwór żołądka i jelita cienkiego.', 3, 'k-jc-miesniowa', 'ramka kliniczna: mięśniaki'),
 ('82–84', 'Kompleks łączący przy szczycie: obwódka zamykająca, pod nią obwódka zwierająca; desmosomy to połączenia punktowe.', 2, 'k-jc-enterocyt', 'rozdz. 4: połączenia międzykomórkowe'),
 ('84', 'Enterotoksyna Clostridium perfringens atakuje białka połączeń ścisłych.', 3, 'k-jc-enterocyt', 'rozdz. 4: ramka kliniczna'),
 ('87', 'Rdzeń mikrokosmka: aktyna usieciowana wiliną i fimbryną, łączona z błoną miozyną I, zakotwiczona w siateczce granicznej; glikokaliks zawiera enzymy.', 2, 'k-jc-mikrokosmki', 'rozdz. 4: mikrokosmki'),
 ('357', 'Enteropeptydaza w dwunastnicy aktywuje trypsynogen do trypsyny, a ta kolejne proteazy.', 2, 'k-jc-brunner', 'rozdz. 16: trzustka'),
 ('301–302', 'Jedna kępka Peyera zawiera dziesiątki grudek chłonnych bez łącznotkankowej torebki.', 2, 'k-jc-malt', 'rozdz. 14: kępki Peyera'),
 ('301–302', 'Komórki M mają na powierzchni mikrofałdy zamiast rąbka szczoteczkowego.', 2, 'k-jc-malt', 'rozdz. 14 i ryc. 14-13'),
 ('301–302', 'Kieszonki komórek M zawierają też komórki dendrytyczne; błona podstawna pod nimi jest porowata jak sito.', 2, 'k-jc-malt', 'rozdz. 14 i ryc. 14-13'),
 ('302', 'Po transcytozie antygen prezentują komórki dendrytyczne limfocytom Th; limfocyty B stają się plazmocytami IgA, którą enterocyty przenoszą do światła.', 2, 'k-jc-malt', 'ryc. 14-13d'),
 ('348', 'Ruch kosmków i przepływ chłonki kontroluje splot podśluzowy (Meissnera).', 2, 'k-jc-podsluzowa', 'podsumowanie rozdziału'),
 ('349', 'Mniej komórek Panetha oznacza, że w jelicie może przybyć bakterii (wniosek z funkcji; pytanie sprawdzające 4).', 3, 'k-jc-paneth', 'pytania sprawdzające'),
 ('349', 'Lek spowalniający wymianę komórek może powodować ubytki nabłonka jednowarstwowego walcowatego (pytanie sprawdzające 2).', 3, 'k-jc-macierzyste', 'pytania sprawdzające'),
]
# poprawki stron w liscie (flagi: s. 337 -> 338)
STRONY = {'J15-C050': '338', 'J15-C051': '338', 'J15-C052': '338', 'J15-C053': '338'}
# fakt z danymi preparatu, ktory jednak trafil do karty (barwienie PAS)
DOPISANE = {'J15-C147': 'k-jc-kubkowe'}
