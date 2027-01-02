# -*- coding: utf-8 -*-
"""Lista kontrolna części G: Junqueira rozdz. 16, WĄTROBA (s. 360 od nagłówka „WĄTROBA” z ramką o marskości nad nim
do s. 368, do nagłówka „PRZEWÓD I PĘCHERZYK ŻÓŁCIOWY”; pdf 371–379; ryc. 16-11…16-18).
Krotka: (str, waga, karta|None, gdzie, fakt, [dlaczego])."""

F = []


def s(strona, gdzie):
    def f(waga, karta, fakt, dlaczego=None):
        F.append((strona, waga, karta, gdzie, fakt, dlaczego))
    return f


# ————— s. 360: ramka o marskości (nad nagłówkiem WĄTROBA) —————
f = s('360', 'ramka kliniczna: marskość')
f(2, 'k-16-marskosc', 'Zdrowa wątroba ma zbitą tkankę łączną głównie w przestrzeniach wrotnych (bramno-żółciowych), gdzie otacza ona naczynia i przewody międzypłacikowe.')
f(2, 'k-16-marskosc', 'Marskość to późne stadium przewlekłego schorzenia wątroby.')
f(2, 'k-16-marskosc', 'W marskości włóknienie oraz namnażanie fibroblastów i komórek gwiaździstych wychodzą poza przestrzenie wrotne.')
f(2, 'k-16-marskosc', 'Zbyt duża ilość tkanki łącznej potrafi rozbić właściwy układ budowy i upośledzić pracę narządu.')

# ————— WĄTROBA: budowa ogólna —————
f = s('360', 'tekst: Wątroba (akapit 1)')
f(1, 'k-16-watroba', 'Wątroba to największy narząd wewnętrzny.')
f(1, 'k-16-watroba', 'U dorosłego waży średnio ok. 1,5 kg, czyli ok. 2% masy ciała.')
f(1, 'k-16-watroba', 'Leży w prawym górnym kwadrancie brzucha, tuż pod przeponą.')
f(2, 'k-16-watroba', 'Składa się z dwóch głównych płatów (prawego i lewego) oraz dwóch mniejszych płatów dolnych.')
f(2, 'k-16-watroba', 'W większości pokrywa ją cienka torebka i nabłonek surowiczy (mezotelium) otrzewnej trzewnej.')
f(2, 'k-16-watroba-wneka', 'Torebka grubieje we wnęce wątroby (wrotach, porta hepatis) na dolnej stronie narządu.')
f(1, 'k-16-watroba-wneka', 'Przez wnękę wchodzą żyła wrotna i tętnica wątrobowa: to podwójne ukrwienie wątroby.')
f(2, 'k-16-watroba-wneka', 'Z wnęki wychodzą naczynia limfatyczne i przewód wątrobowy wspólny (przewód żółciowy).')
f(3, None, 'Książka wymienia wśród wychodzących przez wnękę także żyłę wątrobową.', 'sprzeczne z anatomią: żyły wątrobowe uchodzą do żyły głównej dolnej z tylnej powierzchni wątroby (sama książka na s. 362: duże żyły wątrobowe → żyła główna dolna); w karcie pominięte, zgłoszone w watpliwosci')

f = s('360', 'tekst: Wątroba (akapit 2)')
f(1, 'k-16-watroba', 'Główną funkcją trawienną wątroby jest wytwarzanie żółci.')
f(1, 'k-16-watroba', 'Żółć jest niezbędna do emulgowania, hydrolizy i wchłaniania tłuszczów w dwunastnicy.')
f(1, 'k-16-krew-watroby', 'Wątroba jest głównym łącznikiem między układem trawiennym a krwią.')
f(1, 'k-16-krew-watroby', 'Substancje odżywcze wchłonięte w jelicie cienkim są w wątrobie przerabiane, zanim krew rozprowadzi je po organizmie.')
f(1, 'k-16-krew-watroby', 'Około 75% krwi dopływającej do wątroby to krew z żyły wrotnej: bogata w składniki odżywcze, uboga w tlen.')
f(1, 'k-16-krew-watroby', 'Żyłę wrotną tworzą zlewające się naczynia z żołądka, jelit i śledziony.')
f(1, 'k-16-krew-watroby', 'Pozostałe 25% krwi przynosi tętnica wątrobowa i to ona dostarcza tlen.')

f = s('360', 'tekst: hepatocyty i ich funkcje')
f(1, 'k-16-watroba-funkcje', 'Hepatocyty (gr. hepar – wątroba) to podstawowe komórki wątroby, jedne z najbardziej wszechstronnych w organizmie.')
f(1, 'k-16-watroba-funkcje', 'Oprócz wydzielania zewnętrznego (składniki żółci) hepatocyty z innymi komórkami narządu obrabiają to, co niesie krew.')
f(1, 'k-16-watroba-funkcje', 'Hepatocyty wytwarzają i oddają do krwi główne białka osocza (albuminy, fibrynogen, apolipoproteiny, transferynę i inne).')
f(1, 'k-16-watroba-funkcje', 'Przekształcanie aminokwasów w glukozę (glukoneogeneza).')
f(1, 'k-16-watroba-funkcje', 'Rozkład (detoksykacja) i sprzęganie wchłoniętych toksyn, w tym wielu leków.')
f(1, 'k-16-watroba-funkcje', 'Deaminacja aminokwasów prowadząca do powstania mocznika, który nerki usuwają z krwi.')
f(1, 'k-16-watroba-funkcje', 'Magazynowanie glukozy w ziarnach glikogenu i triglicerydów w małych kropelkach lipidów.')
f(1, 'k-16-watroba-funkcje', 'Przechowują witaminę A (także jako estry) w komórkach gwiaździstych, a również inne witaminy rozpuszczalne w tłuszczach.')
f(1, 'k-16-watroba-funkcje', 'Usuwanie niesprawnych erytrocytów przez wyspecjalizowane makrofagi (komórki Kupffera, Browicza-Kupffera).')
f(1, 'k-16-watroba-funkcje', 'Magazynowanie żelaza w kompleksach z białkiem ferrytyną (według s. 367 głównie w komórkach Kupffera).')

# ————— Hepatocyty i płaciki —————
f = s('360', 'tekst: Hepatocyty i płaciki wątrobowe')
f(2, 'k-16-hepatocyt-wnetrze', 'Dzięki swoistej budowie i mikrokrążeniu hepatocyty mogą jednocześnie wydzielać na zewnątrz (egzokrynnie) i do krwi (endokrynnie) oraz prowadzić różne przemiany.')
f(1, 'k-16-hepatocyty', 'Hepatocyty to duże komórki nabłonkowe, sześcienne lub wielościenne.')
f(1, 'k-16-jadra', 'Mają duże, okrągłe jądra położone pośrodku komórki.')
f(1, 'k-16-hepatocyty', 'Cytoplazma jest kwasochłonna i bogata w mitochondria.')
f(1, 'k-16-jadra', 'Hepatocyty często są dwujądrzaste.')
f(1, 'k-16-jadra', 'Mniej więcej połowa hepatocytów jest poliploidalna: ma 2–8 razy więcej chromosomów.')
f(1, 'k-16-placik', 'Miąższ wątroby składa się z bardzo wielu (według ryc. 16-11 tysięcy) małych płacików, ok. 0,7 × 2 mm, dawniej po polsku nazywanych zrazikami.')
f(1, 'k-16-placik', 'W płaciku hepatocyty tworzą setki nieregularnych blaszek ułożonych promieniście wokół małej żyły środkowej.')
f(1, 'k-16-siateczkowe', 'Blaszki hepatocytów podtrzymuje delikatny zrąb z włókien siateczkowych.')
f(1, 'k-16-przestrzen-wrotna', 'Płacik ma na brzegu 3–6 przestrzeni wrotnych (bramno-żółciowych), gdzie włóknistej tkanki łącznej jest więcej.')
f(1, 'k-16-triada', 'Każda przestrzeń wrotna zawiera trzy struktury międzypłacikowe tworzące triadę wątrobową.')
f(1, 'k-16-zyla-miedzyplacikowa', 'Międzypłacikowa żyłka to gałąź żyły wrotnej; jej krew ma dużo substancji z pokarmu, a mało tlenu.')
f(1, 'k-16-tetnica-miedzyplacikowa', 'Międzypłacikowa tętnica (odgałęzienie tętnicy wątrobowej) dostarcza tlen.')
f(1, 'k-16-przewod-zolciowy-mp', 'W przestrzeni wrotnej leżą 1–2 małe międzypłacikowe przewody żółciowe z nabłonkiem sześciennym.')
f(1, 'k-16-przewod-zolciowy-mp', 'Przewody te są odgałęzieniami układu odprowadzającego żółć.')
f(2, 'k-16-chlonka', 'Większość przestrzeni wrotnych zawiera też naczynia limfatyczne i włókna nerwowe.')
f(2, 'k-16-przestrzen-wrotna', 'U niektórych gatunków (np. świni) płaciki są całkiem otoczone cienkimi warstwami włóknistej tkanki łącznej, więc łatwiej je odróżnić niż u człowieka.')
f(1, 'k-16-zatoki', 'Między łączącymi się blaszkami hepatocytów leżą sinusoidy (zatokowe naczynia włosowate wątroby).')
f(1, 'k-16-zyla-wrotna-mp', 'Sinusoidy zaczynają się z brzeżnych gałązek żyłki wrotnej i tętnicy między płacikami.')
f(1, 'k-16-zatoki', 'Zatoki wpadają do żyły środkowej pośrodku płacika.')

# ————— ryc. 16-11 —————
f = s('361', 'ryc. 16-11 (schematy a, b; podpis)')
f(1, 'k-16-watroba', 'Wątroba leży w prawym górnym kwadrancie, bezpośrednio pod przeponą, i składa się z tysięcy wielościennych płacików.')
f(1, 'k-16-placik', 'Płaciki wątrobowe to podstawowe jednostki czynnościowe wątroby.')
f(1, 'k-16-placik', 'W środku płacika jest mała żyła środkowa, do której uchodzi kilka sinusoidów zaczynających się na obwodzie.')
f(1, 'k-16-triada', 'Naczynia obwodowe są zgrupowane w tkance łącznej przestrzeni wrotnych; razem z przewodem żółciowym nazywa się je triadą wątrobową.')
f(1, 'k-16-zyla-wrotna-mp', 'Krótkie odgałęzienia międzypłacikowej żyły wrotnej i tętnicy wątrobowej oddają krew do sinusoidów biegnących między blaszkami do żyły środkowej.')
f(2, 'k-16-przestrzen-wrotna', 'Zdjęcie 16-11c: obok żyły środkowej i blaszek widać w przestrzeni wrotnej małe naczynie limfatyczne oraz żyłę, tętnicę i przewód żółciowy triady.')
f(2, 'k-16-kupffer', 'Na schemacie 16-11b komórka Kupffera siedzi w świetle naczynia zatokowego.')
f(2, 'k-16-zatoki', 'Schemat 16-11b: między blaszkami hepatocytów biegną naczynia zatokowe i osobno kanaliki żółciowe.')
f(3, None, 'Preparat 16-11c: powiększenie 220×, barwienie HE.', 'dane techniczne preparatu, nie wiedza o miejscu')

# ————— s. 361: sinusoidy —————
f = s('361', 'tekst: sinusoidy i przestrzeń Dissego')
f(1, 'k-16-zatoki', 'W nieregularnych zatokach wątroby krew żylna miesza się z tętniczą.')
f(1, 'k-16-srodblonek-okienka', 'Sinusoidy mają cienką, nieciągłą wyściółkę z okienkowatych komórek śródbłonka.')
f(2, 'k-16-srodblonek-okienka', 'Na zewnątrz wyściółki leży nikła błona podstawna i włókna siateczkowe (przypis tłumacza: u ludzi zatoki wątroby błony podstawnej nie mają).')
f(1, 'k-16-przestrzen-dissego', 'Nieciągłość i porowatość ściany sprawiają, że osocze wypełnia wąską przestrzeń okołozatokową (Dissego).')
f(1, 'k-16-przestrzen-dissego', 'Liczne nieregularne mikrokosmki hepatocytów skierowane do tej przestrzeni są obmywane przez osocze.')
f(1, 'k-16-wymiana', 'Ponieważ osocze dotyka hepatocytów, komórki łatwo pobierają i oddają substancje: pokarm, białka, a także możliwe trucizny.')
f(1, 'k-16-kupffer', 'W sinusoidach są liczne wyspecjalizowane makrofagi – komórki Kupffera (Browicza-Kupffera), leżące w wyściółce zatoki.')

# ————— ryc. 16-12 —————
f = s('362', 'ryc. 16-12 (płacik wątrobowy)')
f(2, 'k-16-placik', 'W przekroju poprzecznym płaciki są wielobocznymi jednostkami z blaszek hepatocytów biegnących promieniście ku żyle środkowej.')
f(2, 'k-16-przestrzen-wrotna', '(a) U części ssaków, np. u świni, tkanka łączna obrzeża płacik dookoła.')
f(2, 'k-16-przestrzen-wrotna', '(b) U ludzi płaciki mają znacznie mniej tkanki łącznej i ich granice trudniej odróżnić.')
f(2, 'k-16-triada', '(b) Obwodowa tkanka łączna przestrzeni wrotnych u obu zawiera triadę: żyłę, tętnicę i przewód żółciowy międzypłacikowy.')
f(3, None, 'Preparaty ryc. 16-12: powiększenie 150×, barwienie HE.', 'dane techniczne preparatu')

# ————— s. 362: komórki zatoki, przepływ —————
f = s('362', 'tekst: komórki Kupffera')
f(1, 'k-16-kupffer', 'Komórki Kupffera rozpoznają i pochłaniają stare erytrocyty.')
f(1, 'k-16-kupffer', 'Uwalniają z nich hem i żelazo do ponownego użycia lub magazynowania w ferrytynie.')
f(2, 'k-16-kupffer', 'Należą do komórek prezentujących antygeny.')
f(1, 'k-16-kupffer', 'Usuwają z krwi wrotnej bakterie i resztki komórek.')

f = s('362', 'tekst: komórki gwiaździste (Ito)')
f(1, 'k-16-gwiazdziste', 'W szczelinie przy zatoce leżą komórki gwiaździste wątroby (Ito), które mają drobne kropelki tłuszczowe.')
f(1, 'k-16-witamina-a', 'Dzięki kroplom lipidów komórki Ito magazynują witaminę A i inne witaminy rozpuszczalne w tłuszczach.')
f(2, 'k-16-gwiazdziste', 'To komórki mezenchymalne, trudne do zobaczenia w rutynowych barwieniach.')
f(2, 'k-16-gwiazdziste', 'Wytwarzają składniki macierzy zewnątrzkomórkowej.')
f(2, 'k-16-gwiazdziste', 'Po uszkodzeniu wątroby przekształcają się w miofibroblasty.')
f(2, 'k-16-gwiazdziste', 'Cytokinami wpływają na pracę makrofagów Kupffera oraz hepatocytów.')

f = s('362', 'tekst: żyła środkowa i żyły wątrobowe')
f(1, 'k-16-zyla-srodkowa', 'Śródbłonek żyły środkowej, leżącej pośrodku płacika, podtrzymuje bardzo cienka warstwa włóknistej tkanki łącznej.')
f(1, 'k-16-zyla-srodkowa', 'Żyły środkowe łączą się w coraz grubsze, a z nich powstają minimum dwie duże żyły wątrobowe, które wpadają do żyły głównej dolnej.')

f = s('362', 'tekst: kierunek przepływu krwi')
f(1, 'k-16-kierunek-krwi', 'Kierunek krwi w płaciku jest stały: z brzegu ku środkowi.')
f(1, 'k-16-kierunek-krwi', 'Tlen i metabolity, a oprócz nich wszystkie substancje wchłonięte w jelitach (toksyczne i nie) najpierw docierają do komórek na obwodzie, potem do środkowych.')
f(1, 'k-16-kierunek-krwi', 'Kierunek przepływu częściowo tłumaczy różnice między hepatocytami okołowrotnymi (periportalnymi) a centrolobularnymi.')
f(1, 'k-16-strefa-1', 'Komórki przy przestrzeniach wrotnych mają dość tlenu do przemiany tlenowej i często mocniej niż środkowe wytwarzają białka.')
f(1, 'k-16-strefa-3', 'Hepatocyty środkowe działają przy niższym stężeniu składników i tlenu; bardziej zajmują się detoksykacją i metabolizmem glikogenu.')

f = s('362', 'tekst: domeny hepatocytu')
f(1, 'k-16-wymiana', 'Powierzchnia komórki od strony zatoki (domena sinusoidalna, podstawno-boczna) obrabia pokarm i inne substancje z krwi i wypuszcza do niej białka osocza.')
f(1, 'k-16-kanalik-zolciowy', 'Druga, mniejsza powierzchnia (szczytowa) buduje kanaliki i służy produkcji oraz wydzielaniu żółci.')
f(1, 'k-16-obwodki-zamykajace', 'W blaszkach hepatocyty ściśle przylegają dzięki desmosomom i innym połączeniom.')
f(1, 'k-16-kanalik-zolciowy', 'Szczytowe powierzchnie dwóch sąsiednich hepatocytów są wpuklone jak rowki i leżą naprzeciw siebie.')

# ————— ryc. 16-13 —————
f = s('363', 'ryc. 16-13 (mikrounaczynienie płacika)')
f(1, 'k-16-hepatocyty', '(a) Hepatocyty to wielościenne komórki nabłonkowe tworzące rozgałęzione, nieregularne blaszki oddzielone sinusoidami.')
f(1, 'k-16-siateczkowe', '(b) Włókna siateczkowe (kolagen typu III) biegną wzdłuż blaszek i wspierają je oraz sinusoidy między nimi.')
f(2, 'k-16-siateczkowe', '(b) Większość tkanki łącznej wątroby leży w przegrodach i przestrzeniach wrotnych.')
f(2, 'k-16-zyla-srodkowa', '(c) Blaszki hepatocytów wyglądają, jakby rozchodziły się promieniście od żyły środkowej, do której ze wszystkich stron uchodzą sinusoidy.')
f(2, 'k-16-zyla-srodkowa', '(c) W ścianie żyły środkowej jest więcej kolagenu niż w ścianie dopływających zatok.')
f(2, 'k-16-triada', '(d) Przestrzenie wrotne na obwodzie mają więcej tkanki łącznej i zawierają triadę: żyłę, tętnicę (gałąź wątrobowej) oraz jeden lub dwa przewody żółciowe.')
f(3, None, 'Preparaty ryc. 16-13: powiększenia 200–400×, barwienia HE, sole srebra, trójbarwne Mallory’ego.', 'dane techniczne preparatów')

# ————— s. 363: kanaliki żółciowe —————
f = s('363', 'tekst: kanaliki żółciowe')
f(1, 'k-16-obwodki-zamykajace', 'Zestawione rowki tworzą kanaliki uszczelnione obwódkami zamykającymi; tam trafia żółć.')
f(1, 'k-16-kanalik-zolciowy', 'Kanaliki to wydłużone przestrzenie o łącznej długości ponad 1 km.')
f(1, 'k-16-kanalik-zolciowy', 'Światło kanalika ma zaledwie 0,5–1 µm średnicy.')
f(1, 'k-16-kanalik-zolciowy', 'Mają dużą powierzchnię dzięki wielu krótkim mikrokosmkom hepatocytów.')
f(1, 'k-16-kanalik-zolciowy', 'Kanaliki tworzą złożoną sieć kanałów przez blaszki, kończącą się w pobliżu przestrzeni wrotnych.')
f(1, 'k-16-prad-zolci', 'Żółć płynie przeciwnie niż krew: od środka płacika do obwodu.')
f(1, 'k-16-kanalik-zolciowy', 'Kanaliki żółciowe to najmniejsze gałęzie dróg żółciowych.')
f(1, 'k-16-hering', 'Kanaliki żółciowe uchodzą do kanalików żółcionośnych Heringa.')

# ————— s. 364: kanaliki Heringa i przewody —————
f = s('364', 'tekst: kanaliki Heringa i przewody międzypłacikowe')
f(1, 'k-16-hering', 'Kanaliki Heringa zbudowane są z sześciennych komórek nabłonkowych – cholangiocytów.')
f(1, 'k-16-hering', 'Te krótkie kanaliki szybko łączą się w przestrzeniach wrotnych z międzypłacikowymi przewodami żółciowymi.')
f(1, 'k-16-miedzyplacikowe', 'Przewody międzypłacikowe wyścielają sześcienne lub walcowate cholangiocyty.')
f(1, 'k-16-miedzyplacikowe', 'Przewody te mają wyraźną pochewkę z tkanki łącznej.')
f(1, 'k-16-przewody-lacza-sie', 'Przewody po drodze zlewają się i grubieją, aż dają prawy i lewy przewód wątrobowy, którymi żółć wychodzi z narządu.')

# ————— ryc. 16-14 —————
f = s('364', 'ryc. 16-14 (ultrastruktura)')
f(1, 'k-16-obwodki-zamykajace', '(a) Na zdjęciu TEM mały kanalik żółciowy leży między obwódkami zamykającymi dwóch komórek.')
f(2, 'k-16-hepatocyt-wnetrze', '(a) Jądro hepatocytu otaczają cewkowate pęcherzyki SER, rozbudowana RER, liczne mitochondria, ziarna glikogenu i aparaty Golgiego.')
f(1, 'k-16-przestrzen-dissego', '(a) Między hepatocytami a okienkowatą komórką śródbłonka jest bardzo mała przestrzeń okołozatokowa, niemal całkiem wypełniona mikrokosmkami.')
f(2, 'k-16-srodblonek-okienka', '(b) SEM: od strony światła w cytoplazmie śródbłonka widać skupiska porów (okienek).')
f(2, 'k-16-przestrzen-dissego', '(b) Widać odcięte krawędzie śródbłonka i wąską przestrzeń okołozatokową, do której wnikają mikrokosmki hepatocytów.')
f(2, 'k-16-prad-zolci', '(c) SEM rozdzielonych hepatocytów pokazuje kanalik biegnący wzdłuż powierzchni komórki; kanaliki niosą żółć ku przestrzeniom wrotnym.')
f(2, 'k-16-hering', '(c) W przestrzeniach wrotnych kanaliki łączą się z przewodami wyścielonymi nabłonkiem sześciennym.')
f(3, None, 'Zdjęcia ryc. 16-14: powiększenia 9500×, 6500×, 8000×.', 'dane techniczne zdjęć')

# ————— s. 364–365: skład i wydzielanie żółci, bilirubina —————
f = s('364–365', 'tekst: żółć')
f(1, 'k-16-sklad-zolci', 'Hepatocyty stale wydzielają żółć do kanalików.')
f(1, 'k-16-sklad-zolci', 'Żółć zawiera kwasy żółciowe (organiczne, np. cholowy), ich sole z mniejszą liczbą protonów, do tego sole nieorganiczne, fosfolipidy, kwasy tłuszczowe, cholesterol oraz bilirubinę.')
f(2, 'k-16-sklad-zolci', 'Część składników żółci powstaje w SER hepatocytów, ale większość jest pobierana z przestrzeni okołozatokowej.')
f(2, 'k-16-sklad-zolci', 'Wszystkie składniki są szybko wydzielane do kanalików.')
f(1, 'k-16-sklad-zolci', 'W dwunastnicy kwasy i sole żółciowe rozbijają tłuszcze na kropelki, co pomaga je strawić i wchłonąć.')
f(1, 'k-16-bilirubina', 'Bilirubina to barwnik powstający z rozpadu hemu.')
f(1, 'k-16-bilirubina', 'Uwalniają ją głównie makrofagi śledziony, także komórki Kupffera.')
f(1, 'k-16-bilirubina', 'Do hepatocytów płynie w kompleksie z albuminą.')
f(1, 'k-16-bilirubina-droga', 'Po wydzieleniu z żółcią do dwunastnicy bakterie jelitowe przekształcają bilirubinę w inne barwniki.')
f(2, 'k-16-bilirubina-droga', 'Niektóre z nich wchłania błona śluzowa jelit: wracają do wątroby, tam są ponownie przekształcane i znów wydzielane z żółcią (krążenie jelitowo-wątrobowe) lub nerki wydalają je z moczem.')
f(1, 'k-16-bilirubina-droga', 'Pochodne bilirubiny w stolcu i moczu nadają im charakterystyczne zabarwienie.')

# ————— ryc. 16-15 —————
f = s('365', 'ryc. 16-15 (sinusoidy)')
f(2, 'k-16-kupffer', '(a) Komórki Kupffera widać jako czarne komórki w płaciku szczura, któremu wstrzyknięto tusz indyjski.')
f(2, 'k-16-kupffer', '(b) Komórki Kupffera w zatoce są większe niż spłaszczone komórki śródbłonka.')
f(1, 'k-16-przestrzen-dissego', '(b) Między śródbłonkiem a hepatocytami jest bardzo wąska przestrzeń okołozatokowa (Dissego) z małymi komórkami gwiaździstymi.')
f(2, 'k-16-gwiazdziste', 'Komórki Ito wydzielają bardzo mało macierzy, która wzmacnia ścianę sinusoidu.')
f(2, 'k-16-witamina-a', 'Komórki Ito magazynują witaminę A w małych kroplach lipidów; mimo że jest ich dużo, trudno je dostrzec w zwykłych preparatach.')
f(3, None, 'Preparaty ryc. 16-15: powiększenia 200× (HE) i 750× (barwienie PT).', 'dane techniczne preparatów')

# ————— s. 365: ramka o zwłóknieniu —————
f = s('365', 'ramka kliniczna: zwłóknienie')
f(2, 'k-16-zwloknienie', 'Zwłóknienie (cecha marskości) to nadprodukcja tkanki łącznej; gdy zajmie szczelinę Dissego, hamuje wymianę komórek z zatokami.')
f(2, 'k-16-zwloknienie', 'Gdy hepatocyty nie mogą oddawać produktów do krwi, możliwe są kłopoty z krzepnięciem, niedobór albumin i inne choroby.')

# ————— s. 365–367: Budowa i funkcje wątroby —————
f = s('365', 'tekst: Budowa i funkcje wątroby')
f(2, 'k-16-hepatocyt-wnetrze', 'Wszechstronność hepatocytów widać w ich budowie.')
f(1, 'k-16-rer', 'Obfita siateczka szorstka (RER) zajmuje się syntezą białek osocza i nadaje cytoplazmie zasadochłonność.')
f(2, 'k-16-rer', 'Zasadochłonność bywa wyraźniejsza w hepatocytach przy przestrzeniach wrotnych.')
f(1, 'k-16-ser', 'Obfita siateczka gładka (SER), rozłożona bardziej równomiernie, ma enzymy biotransformacji i detoksykacji substancji z krwi, wydalanych zwykle z żółcią.')
f(1, 'k-16-ser', 'Enzymy te utleniają, metylują i sprzęgają sterydy, barbiturany, leki przeciwhistaminowe, przeciwdrgawkowe i inne.')
f(2, 'k-16-ser', 'Długie leczenie takimi lekami może zwiększać ilość SER i poprawiać zdolność odtruwania.')
f(1, 'k-16-ser', 'Transferazy glukuronylowe w SER łączą bilirubinę z glukuronianem, dzięki czemu lepiej się rozpuszcza i łatwiej wydala z żółcią.')
f(1, 'k-16-glikogen', 'Ziarna glikogenu i kropelki lipidów czasowo magazynują glukozę i triglicerydy.')

# ————— ryc. 16-16 —————
f = s('366', 'ryc. 16-16 (ultrastruktura i funkcje hepatocytu)')
f(1, 'k-16-rer', '(1) Białka osocza z RER są uwalniane do przestrzeni okołozatokowej.')
f(1, 'k-16-ser', '(2) Z przestrzeni Dissego komórka bierze potencjalne trucizny, bilirubinę na albuminie i kwasy żółciowe, obrabia je enzymami rurkowatej SER i wyrzuca do kanalików.')
f(1, 'k-16-glikogen', '(3) Glukoza z przestrzeni okołozatokowej trafia do ziaren glikogenu, a gdy jest potrzebna, proces się odwraca.')
f(2, 'k-16-hepatocyt-wnetrze', 'Na schemacie widać też lizosomy.')
f(2, 'k-16-obwodki-zamykajace', 'Na schemacie przy kanaliku żółciowym są obwódki zamykające i desmosom.')

# ————— ryc. 16-17 —————
f = s('366', 'ryc. 16-17 (kanaliki Heringa i przewody)')
f(1, 'k-16-hering', 'Blisko brzegu płacika liczne kanaliki wpadają do dużo szerszych kanalików Heringa, które wyściełają sześcienne cholangiocyty.')
f(1, 'k-16-miedzyplacikowe', 'Kanaliki Heringa przechodzą dalej w przewody żółciowe w tkance łącznej wokół płacika, te w przewody międzypłacikowe, a żółć płynie dalej drogami wyższego rzędu.')
f(2, 'k-16-miedzyplacikowe', 'Tłumacz dodaje: przewód dostaje cienką warstwę tkanki łącznej dopiero poza płacikiem (inaczej niż na rysunku).')

# ————— s. 367: żelazo, peroksysomy, Golgi, mitochondria —————
f = s('367', 'tekst: ferrytyna, peroksysomy, Golgi, mitochondria')
f(2, 'k-16-kupffer', 'Bardzo małe, elektronowo gęste kompleksy ferrytyny (hemosyderyny), głównie w komórkach Kupffera, uczestniczą w magazynowaniu żelaza.')
f(1, 'k-16-peroksysomy', 'Liczne peroksysomy hepatocytów utleniają nadmiar kwasów tłuszczowych.')
f(1, 'k-16-peroksysomy', 'Katalaza peroksysomów rozkłada nadtlenek wodoru powstający przy tym utlenianiu.')
f(1, 'k-16-peroksysomy', 'Peroksysomy przekształcają nadmiar puryn w kwas moczowy.')
f(1, 'k-16-golgi', 'Liczne aparaty Golgiego uczestniczą w syntezie białek osocza i składników żółci.')
f(1, 'k-16-mitochondria', 'Liczne mitochondria dostarczają energii wszystkim tym procesom.')

f = s('367', 'ramka kliniczna: stłuszczenie')
f(2, 'k-16-stluszczenie', 'Stłuszczenie to odwracalny stan: duże krople lipidów z triglicerydami nieprawidłowo gromadzą się w hepatocytach (steatosis).')
f(2, 'k-16-stluszczenie', 'Ma wiele przyczyn, najczęściej alkoholizm lub otyłość.')
f(2, 'k-16-stluszczenie', 'Tłuszcz może wywołać postępujące zapalenie – stłuszczeniowe zapalenie wątroby (steatohepatitis).')

# ————— s. 367: trzy sposoby widzenia płacika —————
f = s('367', 'tekst: trzy modele płacika')
f(1, 'k-16-gronko', 'Wydzielanie białek, wydzielanie żółci i usuwanie związków z krwi doprowadziły do trzech sposobów rozpatrywania budowy płacików.')
f(1, 'k-16-placik', 'Klasyczny (anatomiczny) płacik opiera się na przepływie krwi z przestrzeni wrotnych do żyły środkowej.')
f(1, 'k-16-placik', 'Płacik klasyczny podkreśla wewnątrzwydzielniczą funkcję hepatocytów: czynniki idą do osocza i z krwią po organizmie.')
f(1, 'k-16-placik-czynnosciowy', 'Płacik czynnościowy (wrotny) lepiej pokazuje wydzielanie zewnętrzne, czyli żółci.')
f(1, 'k-16-placik-czynnosciowy', 'Jego środkiem jest przestrzeń wrotna z przewodem żółciowym, do którego żółć spływa ze wszystkich pobliskich hepatocytów, przeciwnie do krwi.')
f(1, 'k-16-placik-czynnosciowy', 'Obszar odprowadzający żółć do jednej przestrzeni wrotnej ma z grubsza kształt trójkąta ograniczonego żyłami środkowymi trzech płacików klasycznych.')
f(1, 'k-16-gronko', 'Gronko wątrobowe podkreśla skład krwi dopływającej do hepatocytów i gradient tlenu między gałęzią tętnicy a żyłą środkową.')
f(1, 'k-16-gronko', 'Gronko to nieregularny, owalny lub romboidalny obszar od dwóch triad do dwóch najbliższych żył środkowych.')
f(1, 'k-16-strefa-1', 'Hepatocyty strefy I (okołowrotne, najbliżej tętniczki międzypłacikowej) dostają najwięcej tlenu i składników i najłatwiej robią rzeczy wymagające tlenu, np. syntezę białek.')
f(1, 'k-16-strefa-3', 'Strefa III przy żyle środkowej dostaje najmniej tlenu i składników odżywczych.')
f(1, 'k-16-strefa-3', 'Komórki strefy III wolą glikolizę, syntetyzują lipidy i biotransformują leki.')
f(1, 'k-16-strefa-3', 'W chorobie strefa III pierwsza gromadzi tłuszcz i ulega martwicy niedokrwiennej.')
f(1, 'k-16-strefa-2', 'Strefa II jest pośrednia: funkcje metaboliczne między I a III.')
f(2, 'k-16-strefa-2', 'O głównych zadaniach hepatocytu decyduje przystosowanie do mikrośrodowiska – czyli do krwi, z którą się styka.')

# ————— s. 367: ramka o SER i żółtaczce —————
f = s('367', 'ramka kliniczna: żółtaczka')
f(2, 'k-16-zoltaczka', 'SER sprzęga nierozpuszczalną w wodzie żółtą bilirubinę (transferazy glukuronylowe) w rozpuszczalny, nietoksyczny glukuronian bilirubiny wydalany do kanalików.')
f(2, 'k-16-zoltaczka', 'Gdy glukuronian nie powstaje lub jest źle wydalany, mogą wystąpić choroby z żółtaczką.')
f(2, 'k-16-zoltaczka', 'Częsta przyczyna żółtaczki noworodków to słabo rozwinięta SER (hiperbilirubinemia noworodków).')
f(2, 'k-16-zoltaczka', 'Leczenie: naświetlanie niebieskim światłem świetlówek, które zmienia bilirubinę niesprzężoną w rozpuszczalny fotoizomer wydalany przez nerki.')

# ————— s. 367–368: regeneracja —————
f = s('367', 'tekst: regeneracja')
f(1, 'k-16-regeneracja', 'W odróżnieniu od ślinianek i trzustki wątroba mocno się regeneruje, choć komórki odnawiają się na co dzień powoli.')
f(1, 'k-16-regeneracja', 'Utrata hepatocytów przez toksyny pobudza mitozy zdrowych komórek (rozrost kompensacyjny), który utrzymuje masę tkanki.')
f(1, 'k-16-regeneracja', 'Po chirurgicznym usunięciu części wątroby tak samo reagują hepatocyty pozostałych płatów.')
f(2, 'k-16-regeneracja', 'Odbudowany narząd zazwyczaj ma prawidłowy układ płacików i przejmuje pracę utraconej części.')
f(2, 'k-16-regeneracja', 'Jeden główny płat można czasem przekazać od żyjącego krewnego – pełna funkcja wraca u dawcy i biorcy.')
f(1, 'k-16-komorki-macierzyste', 'W niektórych modelach doświadczalnych w regeneracji biorą udział też komórki macierzyste wątroby (komórki owalne).')
f(1, 'k-16-komorki-macierzyste', 'Komórki owalne leżą wśród cholangiocytów przy przestrzeniach wrotnych (kanaliki Heringa).')
f(1, 'k-16-komorki-macierzyste', 'Dają komórki progenitorowe zarówno hepatocytów, jak i cholangiocytów.')

f = s('368', 'ramka kliniczna: nowotwory')
f(2, 'k-16-rak-watroby', 'Większość nowotworów złośliwych wątroby pochodzi z hepatocytów lub cholangiocytów przewodów.')
f(2, 'k-16-rak-watroby', 'Rak wątrobowokomórkowy wiąże się z nabytymi zaburzeniami, np. przewlekłym wirusowym zapaleniem wątroby typu B lub C albo marskością.')

# ————— ryc. 16-18 —————
f = s('368', 'ryc. 16-18 (trzy koncepcje)')
f(1, 'k-16-gronko', 'Są trzy pokrewne sposoby widzenia organizacji wątroby; każdy podkreśla inny aspekt pracy hepatocytów.')
f(1, 'k-16-placik', '(a) W płaciku anatomicznym krew obu naczyń dopływowych idzie do środka płacika, a komórki oddają do mijającej je krwi różne substancje.')
f(1, 'k-16-placik-czynnosciowy', '(b) Płacik czynnościowy (wrotny): żółć z trzech płacików klasycznych spływa do przewodu żółciowego w triadzie pośrodku; obszar ma kształt trójkąta.')
f(1, 'k-16-gronko', '(c) Gronko: różna zawartość tlenu i składników wzdłuż sinusoidów; krew z jednej przestrzeni wrotnej zaopatruje hepatocyty co najmniej dwóch płacików klasycznych.')
f(1, 'k-16-strefa-1', '(c) Strefa I jest najbardziej natlenowana, strefa III najmniej; strefa I różni się zasadniczo aktywnością metaboliczną od strefy III.')
f(2, 'k-16-gronko', '(c) Wiele zmian patologicznych w wątrobie najlepiej zrozumieć dzięki koncepcji gronka.')
