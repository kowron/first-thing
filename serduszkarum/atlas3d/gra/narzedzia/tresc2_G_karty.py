# -*- coding: utf-8 -*-
# KARTY2-G: 52 karty Junqueiry części G -> 32 bogatsze karty (treść pisana ręcznie).
# K[id] = (zast_bez_prefiksu, t, la, en, str, kr, wi_akapity, punkty, tab|None, klin|None)
S = 'Spoza Junqueiry: '
K = {}

K['watroba'] = (['watroba', 'watroba-wneka'],
 'Wątroba z zewnątrz: torebka i wrota', 'hepar, porta hepatis', 'Liver and porta hepatis', '360–361',
 'Ok. 1,5 kg (2% masy ciała). Przez wrota wchodzą żyła wrotna i tętnica wątrobowa (podwójne ukrwienie), a wychodzą przewód wątrobowy wspólny i chłonka. Żyły wątrobowe omijają wrota.',
 ['To największy gruczoł i zarazem największy narząd wewnętrzny dorosłego. Zajmuje prawy górny kwadrant brzucha i przylega od dołu do przepony. Ma dwa płaty główne, prawy i lewy, oraz dwa mniejsze na spodzie. Okrywa ją cienka torebka łącznotkankowa, a na większości powierzchni także mezotelium (płaski nabłonek błony surowiczej) otrzewnej trzewnej.',
  'Na dolnej powierzchni torebka wyraźnie grubieje: to wnęka, czyli porta hepatis. Tędy krew dopływa dwiema drogami naraz, a w przeciwną stronę uchodzą żółć i limfa. Pułapka egzaminacyjna: krew opuszcza narząd inną trasą, żyłami wątrobowymi prosto do żyły głównej dolnej.',
  'W trawieniu liczy się przede wszystkim żółć, bez której tłuszcze w dwunastnicy słabo się emulgują (rozbijają na kropelki), hydrolizują i wchłaniają. Wnętrze to tysiące wielokątnych płacików.',
  S + 'torebkę włóknistą nazywa się torebką Glissona; jej rozciąganie przy nagłym powiększeniu wątroby, na przykład w zapaleniu lub zastoju, daje ból pod prawym łukiem żebrowym.'],
 ['ok. 1,5 kg, czyli ok. 2% masy ciała', 'do wrót wchodzą: żyła wrotna i tętnica wątrobowa', 'z wrót wychodzą: przewód wątrobowy wspólny i naczynia chłonne', 'żyły wątrobowe → żyła główna dolna, z pominięciem wrót', 'żółć: emulgacja, hydroliza i wchłanianie tłuszczów'],
 None, None)

K['watroba-funkcje'] = (['watroba-funkcje'],
 'Kto co robi: zadania komórek wątroby', 'hepatocytus', 'Functions of liver cells', '360, 362, 367',
 'Hepatocyt wydziela żółć i jednocześnie oddaje do krwi albuminy, fibrynogen, transferynę oraz apolipoproteiny. Z aminokwasów robi glukozę, z ich azotu mocznik, a leki rozkłada i sprzęga.',
 ['Hepatocyt (gr. hepar to wątroba) jest jedną z najbardziej wszechstronnych komórek ciała. Pracuje na dwa fronty: od strony kanalika wypuszcza żółć (czynność zewnątrzwydzielnicza), a od strony krwi pobiera, przerabia i oddaje to, co płynie zatokami. Robi to do spółki z innymi komórkami narządu, z których każda ma swoją specjalność.',
  'Nie myl dwóch losów aminokwasów. Glukoneogeneza to budowa z nich nowej glukozy, potrzebnej między posiłkami. Deaminacja (oderwanie grupy aminowej) uwalnia azot, który ląduje w moczniku; który hepatocyt oddaje do krwi, a stamtąd wyławiają go nerki. Odtruwanie to z kolei rozkład i sprzęganie toksyn, w tym wielu leków.',
  S + 'cykl mocznikowy zaczyna się w mitochondrium i kończy w cytozolu; w niewydolności wątroby rośnie we krwi amoniak, który uszkadza mózg (encefalopatia wątrobowa). Tu powstają też czynniki krzepnięcia, m.in. zależne od witaminy K: II, VII, IX i X.'],
 ['białka osocza: albuminy, fibrynogen, apolipoproteiny, transferyna', 'glukoneogeneza: glukoza z aminokwasów', 'deaminacja → mocznik, który usuwają nerki', 'odtruwanie: rozkład i sprzęganie toksyn i leków', 'witamina A i żelazo leżą w innych komórkach niż hepatocyt'],
 [['Zadanie', 'Która komórka'], ['białka osocza, glukoneogeneza, mocznik, odtruwanie, żółć', 'hepatocyt'], ['glikogen i triglicerydy na zapas', 'hepatocyt'], ['witamina A i inne rozpuszczalne w tłuszczach', 'komórka gwiaździsta (Ito)'], ['sprzątanie niesprawnych erytrocytów', 'komórka Kupffera'], ['żelazo związane z ferrytyną', 'głównie komórka Kupffera']],
 None)

K['przewody-lacza-sie'] = (['przewody-lacza-sie', 'rak-watroby'],
 'Drzewo żółciowe i dwa raki wątroby', 'ductus biliferi, carcinoma hepatocellulare', 'Biliary tree and liver cancers', '364, 368–369',
 'Przewody w wątrobie zlewają się w prawy i lewy wątrobowy, a te w wspólny. Większość złośliwych guzów narządu wyrasta z hepatocytów (rak wątrobowokomórkowy) lub z nabłonka przewodów, czyli cholangiocytów.',
 ['Idziesz pod prąd żółci, więc z każdym rozwidleniem korytarz się zwęża. W kierunku odpływu jest odwrotnie: drobne gałęzie łączą się w zbieżną sieć coraz grubszych rur, aż z wątroby wychodzą dwie, prawa i lewa. Po ich połączeniu powstaje przewód wątrobowy wspólny, który po przyjęciu przewodu pęcherzykowego zmienia nazwę na żółciowy wspólny i biegnie do dwunastnicy.',
  'Dwa rodzaje komórek, które mijasz po drodze, są też źródłem większości nowotworów złośliwych tego narządu. Rak z hepatocytów (wątrobowokomórkowy) rozwija się na tle nabytych chorób: przewlekłego wirusowego zapalenia typu B lub C oraz marskości.',
  S + 'rak wywodzący się z cholangiocytów to cholangiocarcinoma. W raku wątrobowokomórkowym często rośnie we krwi alfa-fetoproteina (AFP), pomocna w diagnostyce. Przewlekłe uszkodzenie wymusza ciągłe podziały, więc łatwiej o błędy w DNA. Zakażenie może latami nie boleć, a szczepienie przeciw wirusowi B chroni także przed tym nowotworem.'],
 ['prawy + lewy przewód wątrobowy = przewód wątrobowy wspólny', 'wątrobowy wspólny + pęcherzykowy = żółciowy wspólny', 'większość raków wątroby: z hepatocytów lub cholangiocytów', 'rak wątrobowokomórkowy: wirusy B i C, marskość'],
 None,
 'Rak wątrobowokomórkowy (z hepatocytów) wiąże się m.in. z przewlekłym zapaleniem wątroby typu B lub C i z marskością.')

K['miedzyplacikowe'] = (['miedzyplacikowe'],
 'Cholangiocyt i pochewka przewodu', 'ductus bilifer interlobularis, cholangiocytus', 'Interlobular bile duct', '364, 366',
 'Przewód międzypłacikowy wyścielają cholangiocyty, sześcienne lub walcowate, a wokół leży wyraźna pochewka tkanki łącznej. To odróżnia go od kanalika żółciowego, który nie ma ani nabłonka, ani otoczki.',
 ['Cholangiocyt to komórka nabłonka dróg żółciowych. Na przekroju widać wianek okrągłych jąder wokół małego, wyraźnego światła, a dalej pas włókien odgradzający rurkę od hepatocytów.',
  'Kolejność odcinków: kanaliki Heringa przechodzą w przewody żółciowe w tkance łącznej tuż wokół płacika, te w przewody międzypłacikowe, a dalej żółć płynie drogami wyższego rzędu. Im bliżej wyjścia z wątroby, tym średnica większa i ściana solidniejsza.',
  'Tłumacz Junqueiry prostuje schemat z książki: cienka warstewka łącznotkankowa otula przewód dopiero poza granicą płacika. Warto to pamiętać, gdy na rycinie widzisz włókna zbyt głęboko między komórkami.',
  S + 'cholangiocyty nie są bierną rurą. Pod wpływem sekretyny (hormonu dwunastnicy) dodają do żółci wodę i jony HCO3−; w błonie szczytowej pomaga w tym kanał chlorkowy CFTR, dlatego w mukowiscydozie żółć gęstnieje i może uszkadzać drogi żółciowe.'],
 ['nabłonek sześcienny lub walcowaty z cholangiocytów', 'wyraźna pochewka łącznotkankowa', 'Hering → przewody okołopłacikowe → międzypłacikowe → wyższego rzędu', 'sekretyna → woda i HCO3− (spoza Junqueiry)'],
 [['Odcinek', 'Z czego ściana'], ['kanalik żółciowy', 'same błony dwóch hepatocytów'], ['kanalik Heringa', 'sześcienne cholangiocyty'], ['przewód międzypłacikowy', 'cholangiocyty i pochewka z włókien']],
 None)

K['komorki-macierzyste'] = (['komorki-macierzyste'],
 'Komórki owalne: wątrobowa rezerwa', 'cellulae ovales', 'Liver stem (oval) cells', '367–368',
 'W kanalikach Heringa, pośród cholangiocytów blisko przestrzeni wrotnych, siedzą komórki macierzyste zwane owalnymi. Dają początek i hepatocytom, i cholangiocytom, co wykazano w części modeli doświadczalnych.',
 ['Po stracie miąższu zwykle wystarczają podziały dojrzałych hepatocytów, bez udziału jakichkolwiek komórek macierzystych. Istnieje jednak drugi, zapasowy mechanizm, pokazany w niektórych doświadczeniach: macierzyste komórki wątroby (macierzysta to taka, która się dzieli i daje początek wyspecjalizowanym potomkom).',
  'Ich niszą, czyli miejscem dostarczającym sygnałów podtrzymujących, są kanaliki Heringa na styku płacika z przestrzenią wrotną. Komórka owalna może wytworzyć progenitory (komórki pośrednie, już ukierunkowane) dwóch linii: jedne zasilają blaszki jako hepatocyty, drugie odbudowują nabłonek przewodów. Jedna mała nisza może więc dostarczyć budulca i miąższowi, i drogom żółciowym.',
  S + 'gdy dojrzałe hepatocyty nie mogą się dzielić, na przykład w ciężkiej lub przewlekłej chorobie, przy przestrzeniach wrotnych mnożą się drobne komórki układające się w kręte sznury; patolog nazywa to reakcją przewodzikową.'],
 ['nisza: kanaliki Heringa, między cholangiocytami', 'dają progenitory hepatocytów i cholangiocytów', 'udział w regeneracji pokazany w modelach doświadczalnych', 'zwykle regenerują same dojrzałe hepatocyty'],
 None, None)

K['hering'] = (['hering'],
 'Kanalik Heringa: pierwszy nabłonek', 'ductuli biliferi (canales Heringi)', 'Canals of Hering', '363–364, 366',
 'Przy obwodzie płacika liczne kanaliki żółciowe wpadają do znacznie szerszych kanalików Heringa o ścianie z sześciennych cholangiocytów. To pierwszy odcinek drogi żółci, który ma własny nabłonek.',
 ['Wąskie szczeliny wyżłobione między hepatocytami zbiegają się tu do krótkich, dużo obszerniejszych rurek. Na preparacie zmienia się obraz: zamiast ledwie dostrzegalnej szpary pośród różowych komórek pojawia się pierścień małych, sześciennych cholangiocytów z gęsto ułożonymi jądrami.',
  'Kanaliki Heringa są krótkie. Szybko przechodzą w przewody biegnące w tkance łącznej, a w przestrzeniach wrotnych łączą się z przewodami międzypłacikowymi. To samo pokazuje mikroskop skaningowy: rowki na bokach hepatocytów prowadzą żółć ku przestrzeniom wrotnym, gdzie czekają rury wyścielone nabłonkiem sześciennym.',
  'Zapamiętaj próg ściany: przed nim żółć płynie kanałem należącym do dwóch hepatocytów, za nim w przewodzie zbudowanym z osobnych komórek. Właśnie w tym przejściowym odcinku kryją się też komórki owalne, rezerwa odnowy wątroby.'],
 ['kanaliki żółciowe → dużo szersze kanaliki Heringa', 'nabłonek: sześcienne cholangiocyty', 'krótkie; łączą się z przewodami międzypłacikowymi', 'leżą przy obwodzie płacika, mieszczą komórki owalne'],
 None, None)

K['przestrzen-wrotna'] = (['przestrzen-wrotna', 'chlonka'],
 'Przestrzeń wrotna: łąka włókien na rogu', 'spatium portale, vasa lymphatica', 'Portal space', '360–362',
 'Na obwodzie płacika leży 3–6 przestrzeni wrotnych. W zdrowej wątrobie właśnie tu i w przegrodach siedzi zbita tkanka łączna, a oprócz triady biegną w większości z nich naczynia chłonne i nerwy.',
 ['Przestrzeń wrotna (bramno-żółciowa) to kępa włóknistej tkanki łącznej tam, gdzie stykają się sąsiednie płaciki. Jeden płacik ma ich na obrzeżu od trzech do sześciu. Poza trzema głównymi rurkami większość zawiera jeszcze naczynia limfatyczne i włókna nerwowe; na zdjęciu preparatu barwionego HE obok żyłki i tętniczki widać drobne naczynko chłonne. Nie liczy się ono do triady.',
  'Różnica gatunkowa, chętnie pytana: u świni cienkie przegrody obiegają każdy płacik dookoła i sześciokąty rzucają się w oczy. U człowieka włókien jest tam niewiele, więc granice trzeba sobie dorysować, łącząc w myśli kolejne przestrzenie wrotne wokół żyły środkowej. Limfa opuszcza wątrobę przez wnękę.',
  S + 'chłonka wątroby powstaje głównie w przestrzeniach okołozatokowych i płynie do naczyń w przestrzeniach wrotnych przez wąską przestrzeń Malla. Wątroba dostarcza dużą część limfy przewodu piersiowego, co ma znaczenie przy wodobrzuszu.'],
 ['3–6 przestrzeni na obwodzie płacika', 'główne skupisko zbitej tkanki łącznej', 'obok triady: naczynia limfatyczne i włókna nerwowe', 'świnia: granice wyraźne; człowiek: słabo widoczne'],
 [['Gatunek', 'Granice płacików'], ['świnia', 'tkanka łączna dookoła, wyraźne'], ['człowiek', 'skąpe włókna, trudne do wskazania']],
 None)

K['triada'] = (['triada', 'przewod-zolciowy-mp'],
 'Triada wątrobowa i jej przewodzik', 'trias hepatica', 'Portal triad', '360–363',
 'Triada: międzypłacikowe gałęzie żyły wrotnej i tętnicy wątrobowej oraz 1–2 przewodziki żółciowe z sześciennym nabłonkiem. Naczynia doprowadzają krew do płacika, przewodzik wywozi żółć w przeciwną stronę.',
 ['Trzy struktury idące razem przez włóknistą kępę na rogu płacika to triada. Bywa, że w jednym przekroju są dwa przewodziki, więc pod mikroskopem „trójka” ma czasem cztery otwory.',
  'Przewodzik poznasz po regularnym wianku sześciennych komórek z okrągłymi jądrami wokół wyraźnego światła; naczynia mają w wyściółce tylko spłaszczony śródbłonek. Należy do układu odprowadzającego żółć, czyli do początku trasy ku dwunastnicy.',
  'Triada to drogowskaz: gdzie ją widzisz, tam jest obwód płacika. Żyła środkowa w jego sercu biegnie sama, bez tętniczki i przewodzika, więc w ten sposób odróżnisz ją od żyłki wrotnej. Przestrzeń wrotna działa przy tym jak skrzyżowanie z dwoma pasami: krew wjeżdża, żółć wyjeżdża.',
  S + 'w zdrowej wątrobie przewodzików jest mniej więcej tyle co tętniczek; ich ubywanie (duktopenia) wskazuje na choroby z zastojem żółci, na przykład pierwotne zapalenie dróg żółciowych.'],
 ['żyła międzypłacikowa (gałąź wrotnej)', 'tętnica międzypłacikowa (gałąź wątrobowej)', '1–2 przewody żółciowe, nabłonek sześcienny', 'triada = obwód płacika, żyła środkowa = centrum'],
 [['Gdzie patrzysz', 'Co widać'], ['obwód płacika', 'żyłka, tętniczka i przewodzik w tkance łącznej'], ['środek płacika', 'samotna żyła środkowa']],
 None)

K['zyla-miedzyplacikowa'] = (['zyla-miedzyplacikowa', 'tetnica-miedzyplacikowa'],
 'Żyłka czy tętniczka: jak odróżnić', 'vena et arteria interlobulares', 'Interlobular vein and artery', '360, 362–363',
 'Szeroka, cienkościenna żyłka wrotna niesie ok. 3/4 dopływu: składniki z jelit, mało tlenu. Mała, okrągła tętniczka z mięśniami gładkimi daje resztę i to ona dostarcza tlen do płacika.',
 ['Żyłka międzypłacikowa, gałązka żyły wrotnej, ma duże, często nieregularne światło i ścianę cienką jak bibułka. Tętniczka, odgałęzienie tętnicy wątrobowej, jest kilka razy mniejsza, okrągła, a jej mięśniówka gładka może zwężać lub poszerzać światło.',
  'Różni je także ładunek. Żyłka wiezie to, co przed chwilą wchłonęło jelito, a tlen ma już nadwyrężony, bo krew przeszła wcześniej przez kapilary przewodu pokarmowego i śledziony. Tętniczka niesie krew świeżo utlenowaną, choć stanowi tylko ćwierć dopływu. Obie wysyłają krótkie odnogi do zatok, gdzie ich zawartość się łączy; komórki najbliżej tego ujścia mają więc najlepsze warunki, a dalsze żyją z resztek.',
  S + 'drogi żółciowe w wątrobie żywi prawie wyłącznie tętnica wątrobowa (splot okołoprzewodowy), dlatego jej zakrzep po przeszczepie niszczy przede wszystkim przewody, choć hepatocytom pomaga jeszcze krew wrotna.'],
 ['żyłka: szerokie światło, cienka ściana', 'tętniczka: wąska, z mięśniami gładkimi', 'żyłka niesie składniki z jelit, tętniczka tlen', 'krótkie gałązki obu wpadają do zatok'],
 [['Cecha', 'Żyłka wrotna', 'Tętniczka'], ['światło', 'szerokie, nieregularne', 'małe, okrągłe'], ['ściana', 'cienka', 'z warstwą mięśni gładkich'], ['atut', 'składniki odżywcze', 'tlen']],
 None)

K['krew-watroby'] = (['krew-watroby', 'kierunek-krwi'],
 '75% i 25%: dwa dopływy, jeden kierunek', 'vena portae, arteria hepatica', 'Dual blood supply and flow', '338–339, 360, 362',
 'Ok. 75% krwi daje żyła wrotna (z żołądka, jelit i śledziony), 25% tętnica wątrobowa. W płaciku płynie ona zawsze od obwodu ku żyle środkowej, więc komórki na brzegu dostają wszystko pierwsze.',
 ['Wątroba stoi na styku przewodu pokarmowego z resztą krwiobiegu. Zanim glukoza czy aminokwasy wchłonięte w jelicie cienkim dotrą do mózgu i mięśni, przechodzą przez hepatocyty, które je przerabiają. Większość tłuszczu omija ten punkt kontrolny: chylomikrony (kuleczki lipidów w otoczce białkowej) z enterocytów trafiają do chłonki kosmka, nie do żyły wrotnej.',
  'Wewnątrz płacika ruch jest jednokierunkowy, z przestrzeni wrotnych do środka. Tlen, metabolity i wszystko, co wchłonęły jelita, także trucizny, spotykają najpierw hepatocyty obwodowe (okołowrotne), a dopiero potem te bliżej centrum (centrolobularne). Stąd częściowo biorą się różnice w wyposażeniu i zajęciach obu grup.',
  'Mieszanka ma więc dwie zalety naraz: dużo budulca z żyły i tlen z tętnicy, którego sama żyła by nie zapewniła.',
  S + 'to tak zwany efekt pierwszego przejścia: lek połknięty może stracić dużą część dawki, zanim trafi do krążenia ogólnego. Dlatego nitroglicerynę podaje się pod język, gdzie krew z ominięciem wątroby płynie prosto do serca.'],
 ['żyła wrotna ok. 75%: żołądek, jelita, śledziona', 'tętnica wątrobowa ok. 25%: tlen', 'kierunek: obwód → żyła środkowa', 'tłuszcze z jelita idą głównie chłonką'],
 [['Dopływ', 'Udział', 'Główny dar'], ['żyła wrotna', 'ok. 75%', 'pokarm z jelit, mało tlenu'], ['tętnica wątrobowa', 'ok. 25%', 'tlen']],
 None)

K['zatoki'] = (['zatoki', 'zyla-wrotna-mp'],
 'Sinusoidy: od wlotu do ujścia', 'vasa sinusoidea hepatis', 'Hepatic sinusoids', '360–361',
 'Zatoki to szerokie, nieregularne naczynia włosowate między blaszkami hepatocytów. Startują z krótkich odnóg żyłki i tętniczki międzypłacikowej, mieszają krew żylną z tętniczą i zbiegają do żyły środkowej.',
 ['Jesteś na wlocie. Końcowe gałązki obu naczyń z triady wstrzykują tu swoją zawartość do sinusoidu, czyli zatokowego naczynia włosowatego, szerszego i bardziej krętego od zwykłej kapilary. Od tego punktu obie porcje płyną razem i mieszają się po drodze.',
  'Korytarze łączą się ze sobą w sieć wypełniającą luki między rozgałęzionymi blaszkami komórek. Uwaga na częsty błąd: obok zatok, wewnątrz blaszek, biegną osobne, cieniutkie kanaliki żółciowe, a ich zawartość płynie w przeciwną stronę. Krew i żółć nigdy nie dzielą jednej rury.',
  'Ściana zatoki ma dwóch ważnych sąsiadów. Makrofagi Kupffera siedzą w samej wyściółce, od strony krwi. Komórki gwiaździste kryją się po drugiej stronie śródbłonka, w szparze przy hepatocytach. Sam śródbłonek jest nieszczelny, więc płyn z zatoki swobodnie zagląda do komórek miąższu.'],
 ['wlot: gałązki żyłki wrotnej i tętniczki', 'ujście: żyła środkowa', 'krew żylna i tętnicza mieszają się', 'kanaliki żółciowe biegną osobno'],
 [['Kto', 'Gdzie przy zatoce'], ['komórka Kupffera', 'w wyściółce, od strony krwi'], ['komórka gwiaździsta', 'w przestrzeni okołozatokowej'], ['hepatocyt', 'za tą przestrzenią']],
 None)

K['zyla-srodkowa'] = (['zyla-srodkowa'],
 'Żyła środkowa i droga do VCI', 'vena centralis', 'Central vein', '362–363',
 'Żyła środkowa w sercu płacika to śródbłonek na bardzo cienkiej warstwie włókien, z większą ilością kolagenu niż zatoki. Kolejne takie żyły zlewają się w co najmniej dwie żyły wątrobowe.',
 ['To meta wędrówki krwi przez płacik. Sinusoidy wpadają do niej ze wszystkich stron, dlatego na przekroju blaszki hepatocytów rozbiegają się od niej jak szprychy od piasty. Po barwieniu trójbarwnym Mallory’ego widać wokół niej wyraźniejszą obwódkę kolagenu, co pomaga ją odróżnić od poszerzonej zatoki.',
  'Ściana jest skromna: wyściółka z komórek śródbłonka i delikatna tkanka łączna włóknista, bez grubej mięśniówki. Żyły środkowe z sąsiednich płacików łączą się w coraz grubsze pnie, aż powstają minimum dwa duże, żyły wątrobowe, uchodzące do żyły głównej dolnej (VCI).',
  'Tędy do krążenia ogólnego wraca krew po obróbce: uboższa w tlen, za to wzbogacona o świeżo wytworzone białka osocza i inne produkty komórek miąższu.',
  S + 'zakrzep żył wątrobowych (zespół Budda-Chiariego) zamyka odpływ: zatoki puchną, wątroba boleśnie się powiększa i zbiera się płyn w brzuchu. Podobny zastój daje niewydolność prawego serca; krew zalega najpierw wokół żył środkowych i przekrój przypomina gałkę muszkatołową. Anatomicznie żyły wątrobowe są zwykle trzy.'],
 ['w centrum płacika, bez triady', 'śródbłonek na cienkiej warstwie włókien', 'więcej kolagenu niż w zatokach', 'żyły środkowe → żyły wątrobowe (min. 2) → VCI'],
 None, None)

K['hepatocyty'] = (['hepatocyty'],
 'Hepatocyt w HE: jak go rozpoznać', 'hepatocytus', 'Hepatocyte in H&E', '360, 363',
 'Duża, wielościenna komórka nabłonkowa o różowej (kwasochłonnej, bo pełnej mitochondriów) cytoplazmie i okrągłym jądrze w środku. Hepatocyty układają się w rozgałęzione, nieregularne blaszki rozdzielone zatokami.',
 ['Na preparacie barwionym hematoksyliną i eozyną najpierw widać mur z wielkich kostek. Komórki są sześcienne albo wielokątne, ich blaszki zakręcają i dzielą się, a między nimi ciągną się jasne światła sinusoidów. W obrębie jednej blaszki sąsiedzi mocno się trzymają, więc granice między nimi są czytelne.',
  'Eozyna wybarwia cytoplazmę na różowo głównie za sprawą gęsto upakowanych mitochondriów, przez co ma ona drobnoziarnisty charakter. Jądro jest duże i kuliste; nierzadko w jednej komórce są dwa, co od razu przypomina, że to nie zwykły nabłonek przewodu.',
  S + 'hepatocyt ma ok. 20–30 µm średnicy, a blaszka u dorosłego grubość jednej komórki (u małych dzieci dwóch). Glikogen i tłuszcz często wypłukują się przy przygotowaniu skrawka i zostawiają w cytoplazmie przejaśnienia, których nie należy brać za uszkodzenie.'],
 ['wielościenny, duży, nabłonkowy', 'cytoplazma różowa w HE', 'jądro okrągłe, centralne, czasem dwa', 'blaszki rozgałęzione, między nimi sinusoidy'],
 None, None)

K['placik'] = (['placik', 'placik-czynnosciowy'],
 'Płacik klasyczny kontra wrotny', 'lobulus hepatis, lobulus portalis', 'Classic and portal lobule', '360–362, 367–368',
 'Płacik klasyczny (ok. 0,7 × 2 mm) ma w środku żyłę środkową i pokazuje wydzielanie do krwi. Płacik wrotny ma w środku przewodzik triady, kształt trójkąta i pokazuje wydzielanie żółci.',
 ['Miąższ składa się z tysięcy płacików (dawniej zrazików), podstawowych jednostek czynnościowych. W przekroju poprzecznym to wieloboki, w których setki nieregularnych blaszek biegną promieniście do małej żyłki w centrum, a zatoki zaczynające się przy brzegu do niej uchodzą.',
  'Model anatomiczny, czyli klasyczny, rysuje się według biegu krwi: z przestrzeni wrotnych w narożach do środka. Dobrze oddaje czynność wewnątrzwydzielniczą (endokrynną), bo komórki oddają produkty do płynącego obok osocza, a krew roznosi je po organizmie.',
  'Model czynnościowy, zwany wrotnym, przesuwa środek do przewodu żółciowego. Ze wszystkich okolicznych hepatocytów spływa do niego żółć, przeciwnie niż krew. Odwadniany w ten sposób obszar ma z grubsza trójkątny obrys, którego wierzchołki to żyły środkowe trzech płacików klasycznych. Po ten model sięga się, gdy rozważa się czynność zewnątrzwydzielniczą (egzokrynną).'],
 ['klasyczny: ok. 0,7 × 2 mm, żyła w środku', 'wrotny: przewód żółciowy w środku', 'klasyczny = wydzielanie do krwi', 'wrotny = wydzielanie żółci, trójkąt'],
 [['Model', 'Środek', 'Rogi', 'Pokazuje'], ['klasyczny', 'żyła środkowa', 'przestrzenie wrotne', 'wydzielanie do krwi'], ['wrotny', 'przestrzeń wrotna', 'żyły środkowe', 'wydzielanie żółci']],
 None)

K['gronko'] = (['gronko', 'strefa-2'],
 'Gronko wątrobowe: trzy strefy', 'acinus hepatis', 'Hepatic acinus', '367–368',
 'Gronko to owalny lub romboidalny obszar od dwóch triad do dwóch najbliższych żył środkowych. Dzieli miąższ na strefy I–III według malejącego tlenu i składników; strefa II ma cechy pośrednie.',
 ['Białka dla krwi, żółć i wychwytywanie drobnych związków z osocza: te trzy zajęcia dały trzy pokrewne sposoby rysowania płacików, z których każdy podkreśla inny aspekt. Gronko pyta o jakość krwi docierającej do danej komórki.',
  'Jego krótka oś biegnie wzdłuż naczyń doprowadzających między dwiema przestrzeniami wrotnymi, a końce sięgają dwóch żył środkowych. Jedna przestrzeń karmi więc komórki co najmniej dwóch sąsiednich płacików klasycznych. Im dalej od osi, tym mniej tlenu i pożywienia.',
  'W środkowym pasie, strefie II, stężenia są umiarkowane i taki też jest repertuar metaboliczny, gdzieś między sąsiadami. Zasada ogólna: hepatocyt nie ma roli przypisanej na zawsze, lecz dostosowuje się do mikrośrodowiska, czyli przede wszystkim do krwi, z którą się styka. Granice stref są płynne.',
  'Wiele zmian chorobowych w wątrobie najłatwiej wytłumaczyć właśnie tym modelem, bo wskazuje, który pas komórek jest narażony na niedotlenienie, a który na toksyny z jelit.'],
 ['od dwóch triad do dwóch żył środkowych', 'gradient tlenu i składników wzdłuż zatok', 'strefa II = warunki i funkcje pośrednie', 'rola hepatocytu zależy od mikrośrodowiska'],
 [['Strefa', 'Położenie', 'Tlen i składniki'], ['I', 'przy osi (okołowrotna)', 'najwięcej'], ['II', 'pomiędzy', 'umiarkowanie'], ['III', 'przy żyle środkowej', 'najmniej']],
 None)

K['strefa-1'] = (['strefa-1', 'strefa-3'],
 'Strefa I kontra strefa III', 'zona periportalis et pericentralis', 'Periportal and pericentral zones', '362, 367–368',
 'Strefa I przy triadzie ma najwięcej tlenu i żywo syntetyzuje białka. Strefa III przy żyle środkowej robi glikolizę, lipidy i przerabia leki, a w chorobie pierwsza się stłuszcza i obumiera.',
 ['Hepatocyty strefy I leżą najbliżej tętniczki międzypłacikowej i dostają krew jako pierwsze. Stać je na przemiany wymagające tlenu i często wytwarzają białka intensywniej niż komórki centralne. Jako pierwsze spotykają też toksyny wchłonięte w jelicie.',
  'Strefa III pracuje na tym, co zostało. Chętnie czerpie energię z glikolizy (rozkładu glukozy bez udziału tlenu), syntetyzuje lipidy, biotransformuje leki, mocniej angażuje się w odtruwanie i przemiany glikogenu. W stanach patologii to tutaj najpierw odkłada się tłuszcz i pojawia martwica niedokrwienna. Obie skrajne grupy różnią się metabolizmem zasadniczo, choć wyglądają podobnie.',
  S + 'w strefie III jest najwięcej cytochromu P450, enzymów utleniających leki. Przedawkowany paracetamol daje toksyczny metabolit NAPQI, który wyczerpuje glutation, stąd martwica wokół żył środkowych; odtrutką jest acetylocysteina, odbudowująca glutation. Strefa I przoduje natomiast w glukoneogenezie i tworzeniu mocznika.'],
 ['I: okołowrotna, najlepiej natlenowana', 'I: synteza białek i przemiany tlenowe', 'III: glikoliza, lipidy, leki', 'III: pierwsze stłuszczenie i martwica niedokrwienna'],
 [['Cecha', 'Strefa I', 'Strefa III'], ['sąsiedztwo', 'przestrzeń wrotna', 'żyła środkowa'], ['tlen', 'dużo', 'mało'], ['specjalność', 'białka, przemiany tlenowe', 'glikoliza, lipidy, leki']],
 'Niedokrwienie i gromadzenie tłuszczu zaczynają się typowo w strefie III, wokół żył środkowych.')

K['siateczkowe'] = (['siateczkowe'],
 'Retikulina: rusztowanie z kolagenu III', 'fibrae reticulares', 'Reticular fibres', '360, 363',
 'Blaszki hepatocytów i zatoki podpierają włókna siateczkowe z kolagenu typu III. W HE prawie ich nie widać, a po impregnacji solami srebra czernieją, odsłaniając całą architekturę płacika.',
 ['Wątroba jest miękka, a mimo to trzyma kształt dzięki delikatnemu zrębowi. Nitki biegną wzdłuż rzędów komórek i podtrzymują zarówno je, jak i sąsiadujące z nimi sinusoidy. Grube pęki kolagenu znajdziesz głównie w przegrodach oraz przestrzeniach wrotnych; w samym miąższu pozostaje lekka kratka.',
  'Podręcznik pokazuje ten narząd w trzech barwieniach i warto wiedzieć, po co które. Hematoksylina z eozyną wydobywa jądra i cytoplazmę, sole srebra (włókna są argentofilne, czyli strącają na sobie czarny osad srebra) rysują siateczkę, a metoda trójbarwna Mallory’ego ujawnia kolagen, na przykład pierścień przy żyłce centralnej.',
  S + 'włókna siateczkowe są obficie pokryte resztami cukrowymi, które po utlenieniu redukują srebro. Patolog czyta z tej siatki stan biopsji: pogrubiałe blaszki z porozrywaną siatką sugerują raka, a zapadnięte rusztowanie świadczy o martwicy hepatocytów.'],
 ['kolagen typu III', 'podpierają blaszki i zatoki', 'widoczne po impregnacji srebrem', 'zbita tkanka łączna: przegrody i przestrzenie wrotne'],
 [['Barwienie', 'Co uwidacznia'], ['HE', 'jądra i cytoplazmę'], ['sole srebra', 'włókna siateczkowe (czarne)'], ['trójbarwne Mallory’ego', 'kolagen']],
 None)

K['regeneracja'] = (['regeneracja'],
 'Regeneracja: rozrost kompensacyjny', 'regeneratio hepatis', 'Liver regeneration', '367',
 'Po zatruciu lub wycięciu części miąższu pozostałe hepatocyty intensywnie się dzielą i przywracają masę narządu, czego ślinianki i trzustka tak nie potrafią. Umożliwia to przeszczep płata od żywego krewnego.',
 ['Na co dzień komórki wątroby wymieniają się powoli. Gdy jednak toksyna zabije ich część, zdrowe wchodzą w mitozy. To rozrost kompensacyjny, czyli przyrost liczby komórek wyrównujący stratę, który trwa, aż wróci pierwotna ilość tkanki. Po operacyjnym usunięciu fragmentu tak samo zachowują się hepatocyty w płatach pozostawionych na miejscu.',
  'Odbudowany miąższ ma zwykle prawidłowy układ płacików i przejmuje pracę utraconego. Dlatego członek rodziny może za życia oddać jeden główny płat, a potem zarówno dawca, jak i biorca odzyskują pełną sprawność.',
  S + 'mówi się, że wątroba „odrasta”, ale wycięty kawałek nie wraca w dawnym kształcie, to reszta narządu się powiększa. Spoczynkowe hepatocyty tkwią w fazie G0. Do cyklu komórkowego popychają je m.in. czynnik wzrostu hepatocytów (HGF) z komórek gwiaździstych i śródbłonka oraz IL-6 i TNF z komórek Kupffera; hamulcem jest m.in. TGF-β.'],
 ['odnowa na co dzień powolna', 'po ubytku: mitozy hepatocytów', 'silniejsza niż w śliniankach i trzustce', 'możliwy przeszczep płata od żywego dawcy'],
 None,
 'Jeden główny płat można przekazać od żyjącego krewnego; wątroba dawcy i biorcy odzyskuje pełną czynność.')

K['marskosc'] = (['marskosc'],
 'Marskość: włókna łamią architekturę', 'cirrhosis hepatis', 'Liver cirrhosis', '360',
 'Marskość to późne stadium przewlekłej choroby: włóknienie i mnożące się fibroblasty oraz komórki gwiaździste wychodzą poza przestrzenie wrotne i rozbijają układ blaszek, zatok i kanalików.',
 ['W zdrowym narządzie zbity kolagen trzyma się okolic naczyń i przewodów międzypłacikowych. Przy wieloletnim uszkodzeniu, na przykład alkoholem lub wirusem, granica ta pęka: komórki tworzące macierz namnażają się i odkładają ją w głębi płacików, gdzie normalnie jej nie ma.',
  'Im więcej nowej tkanki łącznej, tym bardziej zniekształcony miąższ. Pasma przecinają płaciki na nieregularne fragmenty, a komórki i naczynia tracą dawne ułożenie. Ponieważ praca wątroby zależy od jej precyzyjnej budowy, ruina architektury oznacza gorsze oczyszczanie krwi i słabszą produkcję białek.',
  S + 'w obrazie typowe są guzki regeneracyjne otoczone włóknistymi przegrodami. Ściśnięte zatoki stawiają opór i rośnie ciśnienie w żyle wrotnej (nadciśnienie wrotne). Krew szuka obejść, m.in. przez sploty przełyku, tworząc żylaki, które potrafią gwałtownie krwawić; do tego dochodzi powiększona śledziona i wodobrzusze.'],
 ['późne stadium przewlekłej choroby wątroby', 'włóknienie poza przestrzeniami wrotnymi', 'mnożą się fibroblasty i komórki gwiaździste', 'zburzona budowa → upośledzona czynność', 'nadciśnienie wrotne i żylaki przełyku (spoza Junqueiry)'],
 None,
 'Włóknienie wykraczające poza przestrzenie wrotne niszczy budowę i czynność wątroby. Spoza Junqueiry: grozi nadciśnieniem wrotnym.')

K['kupffer'] = (['kupffer'],
 'Komórki Kupffera: makrofagi zatok', 'macrophagocytus stellatus', 'Kupffer cell', '360–362, 365, 367',
 'Makrofagi w wyściółce sinusoidów, większe od komórek śródbłonka: pożerają stare erytrocyty, odzyskują hem i żelazo, usuwają z krwi wrotnej bakterie i prezentują antygeny.',
 ['Komórki Kupffera (Browicza-Kupffera) są osadzone w ścianie zatoki i wystają do jej światła. Na skrawku półcienkim wyraźnie przerastają spłaszczony śródbłonek. Łatwo je ujawnić doświadczalnie: po wstrzyknięciu szczurowi tuszu indyjskiego połykają jego cząstki i w płaciku widać je jako czarne plamy.',
  'Rozpoznają zużyte krwinki czerwone i je fagocytują (pochłaniają w całości). Uwolnione żelazo wraca do obiegu albo czeka w kompleksie z ferrytyną; w mikroskopie elektronowym bardzo drobne, ciemne skupiska ferrytyny (hemosyderyny) spotyka się głównie właśnie tutaj.',
  'Pełnią też straż odpornościową. Krew z jelit niesie bakterie i szczątki komórek, które makrofag wyłapuje, zanim pójdą dalej, a fragmenty obcych białek wystawia na swojej powierzchni limfocytom.',
  S + 'należą do układu makrofagów jednojądrzastych. Żelazo widać w barwieniu błękitem pruskim; przy wrodzonej hemochromatozie gromadzi się ono przede wszystkim w hepatocytach, a po licznych transfuzjach właśnie w komórkach Kupffera. Stary erytrocyt ma sztywniejszą błonę i gorzej się przeciska, co ułatwia jego wyłapanie.'],
 ['w wyściółce zatoki, większe od śródbłonka', 'fagocytoza starych erytrocytów', 'żelazo: ponowne użycie lub ferrytyna', 'bakterie z krwi wrotnej, prezentacja antygenu'],
 None, None)

K['srodblonek-okienka'] = (['srodblonek-okienka', 'przestrzen-dissego'],
 'Sito śródbłonka i szczelina Dissego', 'endothelium fenestratum, spatium perisinusoideum', 'Fenestrated endothelium, space of Disse', '361, 364–365',
 'Śródbłonek zatoki ma skupiska okienek, a u człowieka brak mu błony podstawnej. Osocze wycieka do przestrzeni Dissego i obmywa mikrokosmki hepatocytów; krwinki zostają w korytarzu.',
 ['Wyściółka sinusoidu jest nieciągła. Jej komórki są cienkie jak folia, a w cytoplazmie mają zgrupowane otworki, w skaningowym mikroskopie elektronowym podobne do sitka. Na zewnątrz leżą jedynie włókna siateczkowe i szczątkowa błona podstawna, której według przypisu tłumacza u ludzi w ogóle tu nie ma.',
  'Pod spodem otwiera się bardzo wąska przestrzeń okołozatokowa (Dissego), prawie cała wypełniona nieregularnymi mikrokosmkami, palczastymi wypustkami błony hepatocytu. Zwiększają one powierzchnię styku z płynną częścią krwi. W tej szparze mieszkają także drobne komórki gwiaździste.',
  'W transmisyjnym mikroskopie elektronowym, idąc od światła naczynia, mijasz kolejno: okienkowaty śródbłonek, szczelinę z lasem wypustek i dopiero cytoplazmę z organellami.',
  S + 'okienka mają ok. 100 nm i przepuszczają nawet resztki chylomikronów, które hepatocyt potem pochłania. Z tego powodu zatoki zalicza się do naczyń włosowatych nieciągłych (zatokowych).'],
 ['okienka zebrane w grupy, ściana nieciągła', 'u człowieka brak błony podstawnej', 'Dissego: osocze i mikrokosmki hepatocytów', 'krwinki nie wchodzą do szczeliny'],
 [['Typ kapilary (spoza Junqueiry)', 'Okienka', 'Błona podstawna', 'Przykład'], ['ciągła', 'brak', 'ciągła', 'mięśnie, mózg'], ['okienkowa', 'są', 'ciągła', 'kosmki jelitowe'], ['nieciągła', 'są, także większe luki', 'skąpa lub brak', 'zatoki wątroby']],
 None)

K['wymiana'] = (['wymiana', 'zwloknienie'],
 'Biegun krwionośny i jego zarastanie', 'superficies basolateralis, fibrosis hepatis', 'Basolateral surface and fibrosis', '361–362, 365',
 'Powierzchnia sinusoidalna (podstawno-boczna) hepatocytu pobiera z osocza pokarm i toksyny, a oddaje białka. Gdy włókna zapchają przestrzeń Dissego, grożą zaburzenia krzepnięcia i hipoalbuminemia.',
 ['Komórka miąższu ma dwie różne strony. Większa, zwrócona ku zatoce, to targowisko: wchodzą tędy substancje odżywcze, potencjalne trucizny i inne składniki krwi, wychodzą zaś wytworzone białka. Mniejsza, szczytowa, obsługuje żółć. Skoro osocze dotyka błony bezpośrednio, transportowi prawie nic nie stoi na drodze.',
  'Ta wygoda znika, gdy w marskości rośnie włóknienie i nadmiar macierzy łącznotkankowej wypełnia szparę okołozatokową. Między hepatocytem a krwią staje bariera, więc wymiana metaboliczna się zacina. Jeśli produkty nie mogą wyjść do krwi, pojawiają się kłopoty z krzepnięciem, niedobór albumin (hipoalbuminemia) i inne schorzenia.',
  S + 'po tej stronie działają przenośniki NTCP i OATP, odławiające kwasy żółciowe wracające z jelita, oraz receptory hormonów, np. insuliny i glukagonu. Albumina utrzymuje ciśnienie onkotyczne, więc jej brak sprzyja obrzękom i wodobrzuszu. We włóknieniu zatoki tracą okienka i zyskują błonę podstawną (kapilaryzacja).'],
 ['domena sinusoidalna: wymiana z osoczem', 'szczytowa: żółć', 'włókna w Dissego blokują wymianę', 'skutki: krzepnięcie, mało albumin'],
 [['Powierzchnia hepatocytu', 'Ku czemu', 'Zadanie'], ['sinusoidalna (podstawno-boczna), większa', 'zatoka', 'pobieranie i wydzielanie do krwi'], ['szczytowa, mniejsza', 'sąsiedni hepatocyt', 'żółć']],
 'Włóknienie przestrzeni Dissego hamuje wymianę hepatocyt–krew: zaburzenia krzepnięcia, hipoalbuminemia.')

K['gwiazdziste'] = (['gwiazdziste', 'witamina-a'],
 'Komórka Ito: witamina A i włóknienie', 'cellula perisinusoidalis (Ito), vitaminum A', 'Hepatic stellate (Ito) cell', '362, 365',
 'Mezenchymalne komórki gwiaździste w przestrzeni Dissego trzymają w kroplach lipidów witaminę A i inne rozpuszczalne w tłuszczach. Po uszkodzeniu zmieniają się w miofibroblasty i budują kolagen.',
 ['Komórki Ito obejmują zatokę długimi wypustkami od strony miąższu. Wywodzą się z mezenchymy (zarodkowej tkanki łącznej). Choć jest ich sporo, w rutynowym barwieniu niemal giną; na skrawku półcienkim barwionym metodą PT zdradzają je krople tłuszczu.',
  'W tych kroplach zmagazynowana jest witamina A, także w formie estrów, oraz pozostałe witaminy rozpuszczalne w tłuszczach. W spoczynku komórka produkuje też niewiele macierzy pozakomórkowej wzmacniającej kruchą ścianę naczynia i wysyła cytokiny (białkowe sygnały), które regulują pracę makrofagów i hepatocytów.',
  'Uraz przełącza ją w inny tryb: staje się miofibroblastem (hybrydą fibroblastu i komórki mięśniowej) i obficie tworzy macierz. To właśnie dlatego jest jednym z głównych sprawców włóknienia wątroby.',
  S + 'mieści większość zapasu witaminy A organizmu. Do aktywacji popychają ją m.in. TGF-β i PDGF z komórek Kupffera i sąsiadów; pobudzona traci krople, kurczy się i zwęża zatokę, podnosząc ciśnienie wrotne.'],
 ['położenie: przestrzeń okołozatokowa', 'krople lipidów z witaminą A i estrami', 'trudne do zobaczenia w HE', 'po urazie → miofibroblast → włóknienie'],
 [['Stan', 'Co robi'], ['spoczynek', 'magazyn witaminy A, mało macierzy, cytokiny'], ['po uszkodzeniu', 'miofibroblast, dużo macierzy']],
 None)

K['hepatocyt-wnetrze'] = (['hepatocyt-wnetrze', 'jadra'],
 'Hepatocyt od środka: jądra i organelle', 'hepatocytus, nucleus', 'Hepatocyte ultrastructure and nuclei', '360, 364–367',
 'Jądro duże, okrągłe, w środku; komórki bywają dwujądrzaste, a ok. połowa jest poliploidalna (2–8 razy więcej chromosomów). Cytoplazmę wypełniają obie siateczki, mitochondria, aparaty Golgiego, glikogen i lizosomy.',
 ['Tłok w cytoplazmie zdradza liczbę zadań. Zobaczysz tu rozbudowaną siateczkę śródplazmatyczną szorstką (RER), cewkowate pęcherzyki siateczki gładkiej (SER), gęsto ułożone mitochondria, liczne aparaty Golgiego, ziarna glikogenu, krople lipidów, peroksysomy oraz lizosomy, czyli pęcherzyki trawiące zużyte elementy.',
  'Dzięki takiemu wyposażeniu i szczególnemu mikrokrążeniu jedna komórka potrafi naraz wydzielać na zewnątrz (egzokrynnie, do żółci), do krwi (endokrynnie) i prowadzić rozmaite przemiany.',
  'Jądra to jej wizytówka: wielokątna komórka z dwoma kulistymi jądrami pośrodku mocno wskazuje na wątrobę. Zwielokrotniony garnitur chromosomów oznacza zarazem większe jądro, więc sama jego wielkość nie świadczy jeszcze o nowotworze.',
  S + 'poliploidia narasta z wiekiem, a komórka dwujądrzasta powstaje, gdy po mitozie nie dochodzi do podziału cytoplazmy. W starszych hepatocytach w lizosomach gromadzi się brązowa lipofuscyna, barwnik zużycia, widoczny zwłaszcza wokół kanalików.'],
 ['jądra duże, kuliste, centralne; czasem dwa', 'ok. 50% komórek poliploidalnych (2–8×)', 'RER, SER, mitochondria, Golgi, glikogen, lipidy', 'peroksysomy i lizosomy', 'jednocześnie egzo- i endokrynnie'],
 None, None)

K['rer'] = (['rer', 'golgi'],
 'RER i Golgi: fabryka białek osocza', 'reticulum endoplasmicum granulosum, apparatus golgiensis', 'Rough ER and Golgi', '365–367',
 'RER składa białka osocza i nadaje cytoplazmie zasadochłonność, silniejszą przy przestrzeniach wrotnych. Liczne aparaty Golgiego obrabiają te białka oraz uczestniczą w tworzeniu składników żółci.',
 ['Rybosomy osadzone na błonach szorstkiej siateczki produkują białka na eksport: albuminy, fibrynogen, apolipoproteiny, transferynę i wiele innych. Ponieważ są bogate w kwaśne RNA, hematoksylina barwi ich skupiska na niebieskofioletowo. Komórki w pobliżu triad, najlepiej zaopatrzone w tlen, bywają pod tym względem wyraźniej wybarwione.',
  'Świeży produkt przechodzi przez stosy Golgiego, a potem opuszcza komórkę do przestrzeni okołozatokowej, skąd płynie dalej z osoczem.',
  'Hepatocyt ma nie jeden, lecz wiele kompleksów Golgiego rozsianych po cytoplazmie. Obsługują dwa kierunki wysyłki: białka ku zatoce i część żółci ku kanalikowi.',
  S + 'hepatocyt nie magazynuje białek w ziarnach, tylko wydziela je na bieżąco (egzocytoza konstytutywna), inaczej niż komórka pęcherzyka trzustki, która czeka na sygnał cholecystokininy. Z Golgiego ruszają też lipoproteiny VLDL wywożące triglicerydy.'],
 ['RER: synteza białek osocza', 'zasadochłonność, silniejsza okołowrotnie', 'wiele kompleksów Golgiego', 'Golgi: białka dla krwi i składniki żółci'],
 [['Białko', 'Zastosowanie (spoza Junqueiry)'], ['albumina', 'ciśnienie onkotyczne, nośnik m.in. bilirubiny'], ['fibrynogen', 'krzepnięcie krwi'], ['transferyna', 'transport żelaza'], ['apolipoproteiny', 'białka lipoprotein']],
 None)

K['ser'] = (['ser', 'zoltaczka'],
 'SER: detoks, sprzęganie, żółtaczka', 'reticulum endoplasmicum nongranulosum, icterus', 'Smooth ER and jaundice', '365–367',
 'Siateczka gładka utlenia, metyluje i sprzęga leki oraz sterydy, a transferazami glukuronylowymi łączy nierozpuszczalną bilirubinę z glukuronianem. Jej niedojrzałość u noworodków daje żółtaczkę.',
 ['Z przestrzeni Dissego komórka wyławia potencjalne trucizny, bilirubinę na albuminie i kwasy żółciowe. W cewkowo-pęcherzykowych błonach SER, rozłożonych po cytoplazmie dość równo, działają układy biotransformacji. Przerabiają m.in. barbiturany, leki przeciwhistaminowe i przeciwdrgawkowe; tu powstaje też część składników żółci. Gotowe produkty zwykle uchodzą do kanalików. Przewlekłe przyjmowanie takich leków rozbudowuje SER i przyspiesza ich unieszkodliwianie.',
  'Żółta bilirubina nie rozpuszcza się w wodzie. Dopiero sprzęgnięta (glukuronian bilirubiny) staje się rozpuszczalna, nietoksyczna i gotowa do wydalenia; kwas glukuronowy działa jak rozpuszczalny w wodzie uchwyt. Gdy glukuronian nie powstaje albo źle odpływa, rozwija się choroba z żółtaczką. U noworodka przyczyną bywa słabo rozwinięta SER; naświetlanie niebieskim światłem świetlówek przekształca niesprzężony barwnik w rozpuszczalny fotoizomer, który wydalają nerki.',
  S + 'bilirubinę sprzęga UGT1A1. Jego częściowy niedobór to łagodny zespół Gilberta, całkowity to ciężki zespół Criglera-Najjara. Wolny barwnik u niemowlęcia może przenikać do mózgu i uszkadzać jądra podstawy.'],
 ['utlenianie, metylacja, sprzęganie', 'leki mogą zwiększać ilość SER', 'transferazy glukuronylowe → glukuronian bilirubiny', 'żółtaczka noworodków i fototerapia'],
 [['Bilirubina', 'W wodzie', 'Los'], ['niesprzężona', 'nierozpuszczalna', 'płynie z albuminą do hepatocytu'], ['sprzężona', 'rozpuszczalna', 'wydzielana z żółcią'], ['fotoizomer', 'rozpuszczalny', 'wydalany przez nerki']],
 'Żółtaczka noworodków: niedojrzała SER hepatocytów; światło niebieskie tworzy fotoizomer usuwany z moczem.')

K['glikogen'] = (['glikogen', 'stluszczenie'],
 'Glikogen, tłuszcz i stłuszczenie', 'glycogenum, steatosis hepatis', 'Glycogen, lipids and fatty liver', '360, 366–367',
 'Hepatocyt trzyma glukozę w ziarnach glikogenu i oddaje ją w potrzebie, a triglicerydy w kropelkach. Duże krople to stłuszczenie: odwracalne, lecz mogące przejść w stłuszczeniowe zapalenie wątroby.',
 ['Po posiłku komórka pobiera cukier z przestrzeni okołozatokowej i łączy go w rozgałęzione łańcuchy, w elektronogramach widoczne jako drobne, ciemne ziarenka. Gdy organizm się go domaga, proces się odwraca i glukoza wraca do krwi. Jeśli zapasów braknie, pomaga glukoneogeneza z aminokwasów. Małe kropelki lipidów obok to doraźny magazyn tłuszczu.',
  'Stłuszczenie (steatosis) zaczyna się, gdy duże krople z triglicerydami gromadzą się nieprawidłowo. Przyczyn jest wiele, a najczęstsze to alkoholizm i otyłość. Pierwsze zbierają je zwykle komórki przy żyle środkowej. Po usunięciu przyczyny zmiana może się cofnąć, ale tłuszcz potrafi też wywołać postępujący stan zapalny, steatohepatitis.',
  S + 'insulina pobudza składanie glikogenu i tłuszczów, glukagon i adrenalina rozkład glikogenu. Wątroba, w przeciwieństwie do mięśni, ma glukozo-6-fosfatazę, więc oddaje do krwi wolną glukozę. Na skrawku HE tłuszcz wypłukuje się w obróbce i zostają puste koła spychające jądro na bok.'],
 ['glikogen: zapas glukozy, proces odwracalny', 'krople lipidów: czasowy magazyn triglicerydów', 'stłuszczenie: odwracalne, alkohol i otyłość', 'możliwe steatohepatitis'],
 [['Zapas', 'Postać', 'Gdy potrzebny lub nadmierny'], ['cukier', 'ziarna glikogenu', 'rozkład i oddanie glukozy do krwi'], ['tłuszcz', 'krople triglicerydów', 'duże krople = stłuszczenie']],
 'Stłuszczenie: odwracalne gromadzenie triglicerydów, najczęściej przy alkoholizmie i otyłości; może przejść w steatohepatitis.')

K['mitochondria'] = (['mitochondria', 'peroksysomy'],
 'Mitochondria i peroksysomy', 'mitochondrion, peroxisoma', 'Mitochondria and peroxisomes', '360, 367',
 'Liczne mitochondria zasilają całą pracę komórki. Peroksysomy utleniają nadmiar kwasów tłuszczowych, katalazą rozkładają powstający nadtlenek wodoru i zamieniają nadmiar puryn w kwas moczowy (nie w mocznik).',
 ['Składanie białek, wytwarzanie żółci, odtruwanie, obrót cukrów i lipidów: każda z tych linii produkcyjnych zużywa energię. Zapewniają ją gęsto rozsiane mitochondria, w elektronogramie owale otoczone dwiema błonami, z których wewnętrzna fałduje się w grzebienie. Ich obfitość widać nawet w zwykłym mikroskopie jako różową, ziarnistą cytoplazmę.',
  'Peroksysomy to drobne pęcherzyki z pojedynczą błoną, w hepatocytach wyjątkowo częste. Biorą na siebie nadwyżkę kwasów tłuszczowych. Utleniając je, wytwarzają H2O2, agresywny utleniacz, który od razu rozbraja obecna w środku katalaza, zamieniając go w wodę i tlen. Druga robota to puryny (zasady z kwasów nukleinowych): ich nadmiar kończy jako kwas moczowy.',
  'Nie myl kwasu moczowego z mocznikiem, który powstaje z grup aminowych aminokwasów; oba usuwają nerki, ale drogi ich powstawania są różne.',
  S + 'peroksysom skraca bardzo długie łańcuchy kwasów tłuszczowych i nie ma łańcucha oddechowego, więc sam nie tworzy w ten sposób ATP; dalsze spalanie kończy mitochondrium. Peroksysomy nie mają własnego DNA, a ich enzymy trafiają do nich z cytozolu. Nadmiar kwasu moczowego we krwi grozi dną moczanową.'],
 ['mitochondria: energia, różowa cytoplazma', 'peroksysomy: utlenianie kwasów tłuszczowych', 'katalaza rozkłada H2O2', 'puryny → kwas moczowy (nie mocznik)'],
 [['Organellum', 'Błona', 'Główne zadanie'], ['mitochondrium', 'podwójna, z grzebieniami', 'ATP dla całej komórki'], ['peroksysom', 'pojedyncza', 'utlenianie, katalaza, kwas moczowy']],
 None)

K['kanalik-zolciowy'] = (['kanalik-zolciowy', 'obwodki-zamykajace'],
 'Kanalik żółciowy i jego uszczelki', 'canaliculus bilifer, zonulae occludentes', 'Bile canaliculus and tight junctions', '362–364, 366',
 'Rowki na szczytowych powierzchniach dwóch hepatocytów składają się w kanalik o świetle 0,5–1 µm bez własnej ściany, uszczelniony obwódkami zamykającymi. Łączna długość kanalików przekracza kilometr.',
 ['To najcieńsze gałązki drzewa żółciowego. Tworzy je mniejsza, szczytowa (apikalna) strona komórek: sąsiedzi mają na niej wpuklenia ustawione dokładnie naprzeciwko. Do światła wystają liczne krótkie mikrokosmki, dzięki którym pole wydzielania jest ogromne. Kanały oplatają blaszki gęstą siecią i urywają się w pobliżu przestrzeni wrotnych.',
  'Skoro brak osobnego nabłonka, szczelność musi zapewnić samo spojenie błon. Wzdłuż obu krawędzi biegną pasy połączeń ścisłych, czyli obwódki zamykające, które nie pozwalają zawartości przeciec do zatoki. Spójność blaszki wzmacniają desmosomy i inne złącza. W transmisyjnym mikroskopie elektronowym widać mały owal ujęty po bokach tymi obwódkami.',
  S + 'połączenia ścisłe budują m.in. klaudyny i okludyna, a pod błoną kanalika leży siatka filamentów aktynowych, której skurcze pomagają przepychać żółć ku przestrzeniom wrotnym. Obwódki utrzymują też polarność komórki (białka obu biegunów się nie mieszają). Gdy uszczelnienie lub wydzielanie zawodzi, składniki żółci cofają się do krwi: stąd żółtaczka i świąd.'],
 ['bez własnej ściany: błony dwóch hepatocytów', 'światło 0,5–1 µm, razem > 1 km', 'krótkie mikrokosmki zwiększają powierzchnię', 'obwódki zamykające i desmosomy', 'najmniejsze gałęzie dróg żółciowych'],
 None, None)

K['sklad-zolci'] = (['sklad-zolci', 'prad-zolci'],
 'Żółć: skład, emulgacja, pod prąd', 'bilis, fluxus bilis', 'Bile composition and flow', '363–366',
 'Żółć zawiera kwasy i sole żółciowe, elektrolity, fosfolipidy, kwasy tłuszczowe, cholesterol i bilirubinę. Płynie od środka płacika na obwód, przeciwnie niż krew, a w dwunastnicy emulguje tłuszcze.',
 ['Hepatocyty wypuszczają ją bez przerwy. Kwasy żółciowe to kwasy organiczne (np. cholowy); ich sole to ta sama cząsteczka po oddaniu części protonów. Do tego dochodzą sole nieorganiczne i lipidy. Tylko fragment tego zestawu powstaje w siateczce gładkiej. Resztę komórka przejmuje z przestrzeni okołozatokowej i od razu przepycha dalej.',
  'Sole żółciowe jedną stroną lubią wodę, drugą tłuszcz. Rozbijają więc duże plamy lipidów na drobne kropelki, które enzymy łatwiej strawią, a jelito wchłonie.',
  'Nurt kieruje się z centrum płacika ku przestrzeniom wrotnym, a tam przelewa się do rur z sześciennym nabłonkiem. Na zdjęciu SEM rozdzielonych komórek widać długi rowek biegnący po boku hepatocytu: to odcinek tej trasy.',
  S + 'składniki żółci pompują przez błonę kanalika transportery z rodziny ABC: BSEP sole żółciowe, MRP2 sprzężoną bilirubinę (jego defekt to zespół Dubina-Johnsona z ciemną wątrobą), MDR3 fosfolipidy. Za solami osmotycznie ciągnie woda, a ok. 95% soli wraca z jelita krętego do wątroby. Bez nich tłuszcz uciekałby ze stolcem razem z witaminami A, D, E i K.'],
 ['kwasy i sole żółciowe, lipidy, elektrolity, bilirubina', 'większość składników pochodzi z krwi', 'sole żółciowe emulgują tłuszcze', 'kierunek: środek płacika → obwód'],
 [['Cecha', 'Krew w płaciku', 'Żółć w płaciku'], ['kierunek', 'obwód → środek', 'środek → obwód'], ['droga', 'sinusoidy', 'kanaliki żółciowe'], ['cel', 'żyła środkowa', 'przewody przy triadzie']],
 None)

K['bilirubina'] = (['bilirubina'],
 'Bilirubina: od hemu do żółci', 'bilirubinum', 'Bilirubin formation and transport', '364–366',
 'Bilirubina powstaje z rozpadu hemu, głównie w makrofagach śledziony, także w komórkach Kupffera. Nierozpuszczalna w wodzie, płynie na albuminie do hepatocytu, który wydziela ją do kanalików.',
 ['Zużyte erytrocyty rozbierają makrofagi. Z hemu, pierścienia z żelazem przenoszącego tlen w hemoglobinie, po odjęciu metalu powstaje żółtopomarańczowy barwnik. Samo żelazo jest cenne i trafia do ponownego obiegu.',
  'Ponieważ nowy barwnik unika wody, w osoczu potrzebuje nośnika i jedzie przyczepiony do albuminy, która działa jak taksówka i trzyma go z dala od tkanek. Przy przestrzeni Dissego komórka go przejmuje, w siateczce gładkiej doczepia kwas glukuronowy, a następnie wypycha przez biegun szczytowy razem z resztą żółci. Od tej chwili płynie przewodami ku dwunastnicy.',
  'Każdy przystanek może się zaciąć i każde zacięcie żółci skórę: nadmierny rozpad krwinek, zawodzące sprzęganie w komórce albo zatkany odpływ, na przykład przez kamień.',
  S + 'erytrocyt żyje ok. 120 dni. W laboratorium bilirubina niesprzężona to „pośrednia”, sprzężona to „bezpośrednia”. Tylko sprzężona przechodzi do moczu i go przyciemnia, co wskazuje na chorobę wątroby lub zastój żółci, a nie na samą hemolizę. Od miejsca zacięcia pochodzi podział na żółtaczki przed-, wewnątrz- i pozawątrobowe.'],
 ['źródło: hem z erytrocytów', 'śledziona (głównie) i komórki Kupffera', 'we krwi z albuminą', 'w hepatocycie sprzęgana i wydzielana do kanalika'],
 [['Żółtaczka (spoza Junqueiry)', 'Przeważa', 'Przykład'], ['przedwątrobowa', 'niesprzężona', 'hemoliza'], ['wewnątrzwątrobowa', 'obie postaci', 'zapalenie wątroby'], ['pozawątrobowa', 'sprzężona', 'kamień w przewodzie']],
 None)

K['bilirubina-droga'] = (['bilirubina-droga'],
 'Bilirubina w jelicie i powrót', 'circulatio enterohepatica', 'Enterohepatic circulation', '365',
 'Bakterie jelitowe przerabiają bilirubinę w inne barwniki. Część z nich wchłania śluzówka: wracają do wątroby i znów do żółci albo trafiają do moczu. Pochodne bilirubiny barwią stolec i mocz.',
 ['Wraz z żółcią barwnik wpływa do dwunastnicy i wędruje z treścią pokarmową. Jest sprzężony, czyli rozpuszczalny w wodzie, więc w tej postaci jelito cienkie prawie go nie wchłania. Po drodze przejmują go drobnoustroje, które chemicznie zmieniają cząsteczkę w kolejne kolorowe produkty. Duża ich porcja opuszcza organizm z kałem.',
  'Reszta przechodzi przez błonę śluzową z powrotem do krwi. W wątrobie zostaje ponownie przekształcona i znów wydzielona z żółcią: to krążenie jelitowo-wątrobowe, czyli pętla wątroba, jelito, wątroba. Ta część, która tam nie zostanie, wypływa przez nerki. Jeden pigment odbywa więc długą podróż: od krwinki, przez śledzionę i wątrobę, po jelito i z powrotem.',
  S + 'w jelicie powstaje urobilinogen. Jego utlenione formy to brązowa sterkobilina w stolcu i żółta urobilina w moczu. Gdy przewód żółciowy jest zatkany, barwnik nie dociera do jelita: kał robi się gliniasto blady, a mocz ciemny jak mocna herbata. Antybiotyki niszczące florę zmniejszają wytwarzanie urobilinogenu.'],
 ['bakterie jelitowe przekształcają bilirubinę', 'część wchłania się i wraca do wątroby', 'nerki usuwają część z moczem', 'pochodne barwią stolec i mocz'],
 None, None)


# ---- rozbudowa treści (druga tura) ----
# DOD[karta] = {nr akapitu: dopisek}; dopiski spoza książki tylko do akapitu "Spoza Junqueiry".
DOD = {
 'watroba': {0: ' Płaty nie są tym samym co płaciki: płat widać gołym okiem, płacik dopiero pod mikroskopem.',
             3: ' Jej włókna wnikają razem z naczyniami do środka i tworzą zrąb przestrzeni wrotnych. Pole przylegające wprost do przepony nie ma otrzewnej (pole nagie).'},
 'watroba-funkcje': {0: ' Dzięki temu jeden narząd jest zarazem gruczołem, magazynem, oczyszczalnią i sitem dla krwi.',
             1: ' Zapasy też są rozdzielone: cukier i tłuszcz trzyma sam hepatocyt, natomiast witaminę A i żelazo jego sąsiedzi.',
             2: ' Spośród białek osocza hepatocyt nie wytwarza natomiast przeciwciał (robią je plazmocyty), o co często pytają na egzaminie.'},
 'przewody-lacza-sie': {1: ' Oba typy guzów różnią się więc komórką wyjściową, a o nazwie nowotworu decyduje właśnie ona.',
             2: ' W praktyce częstsze od raków pierwotnych są przerzuty do wątroby, na przykład z jelita grubego, którego krew spływa żyłą wrotną.'},
 'miedzyplacikowe': {1: ' W przestrzeni wrotnej taki przewód leży obok gałęzi żyły i tętnicy jako trzeci element triady.',
             3: ' Sekrecję tę hamuje somatostatyna. Na szczycie każdego cholangiocytu sterczy rzęska pierwotna, czujnik przepływu żółci.'},
 'komorki-macierzyste': {2: ' W zdrowym narządzie rezerwa jest nieliczna i w HE trudna do wskazania; patolog ujawnia ją przeciwciałami, np. przeciw cytokeratynie 19, którą dzieli z cholangiocytami.'},
 'hering': {0: ' Kanalików Heringa jest mniej niż uchodzących do nich szczelin, więc jedna rurka zbiera żółć z wielu kanalików.',
             2: ' W kierunku odwrotnym do nurtu, czyli idąc ku centrum płacika, tracisz nabłonek i wchodzisz między same hepatocyty.'},
 'przestrzen-wrotna': {0: ' Dla patologa to punkt orientacyjny: tu zaczyna liczyć strefy i tu szuka pierwszych włókien.',
             2: ' Przy chorobie zapalnej właśnie w tych kępach gromadzą się nacieki limfocytów.'},
 'triada': {1: ' Zwykle jest mniejszy od żyłki, a światło ma wyraźnie otwarte.',
             2: ' Na zdjęciu preparatu HE łatwo to prześledzić: w jednym rogu kępka trzech rurek, w oddali pojedyncze światło w środku blaszek.'},
 'zyla-miedzyplacikowa': {0: ' Obie biegną „międzypłacikowo”, czyli po obwodzie, pomiędzy sąsiednimi płacikami.',
             2: ' To układ wrotny: krew przechodzi przez dwie sieci włosowate po kolei, w jelicie i w wątrobie. Żyła wrotna i jej gałęzie nie mają zastawek, więc nadciśnienie cofa się swobodnie do jelit i śledziony.'},
 'krew-watroby': {0: ' Dla porównania: większość narządów dostaje tylko krew tętniczą, a tu przeważa żylna.',
             2: ' Kto pierwszy bierze tlen i truciznę, ten też inaczej pracuje i inaczej choruje.'},
 'zatoki': {0: ' Nie mylić z żyłą: to mikroskopijny korytarz o ścianie z samych cieniutkich komórek.',
             1: ' Na schemacie płacika zatoki wyglądają jak promienie biegnące od obwodu do środka, pomiędzy rzędami hepatocytów.',
             2: ' Na końcu drogi wszystkie korytarze otwierają się do żyłki w centrum, już bez triady w sąsiedztwie.'},
 'zyla-srodkowa': {2: ' Droga w skrócie: zatoki, żyła środkowa, coraz większe żyły zbiorcze, żyły wątrobowe, VCI, prawy przedsionek.'},
 'hepatocyty': {0: ' Każda taka komórka styka się z zatoką, a na styku z sąsiadką tworzy wąski kanalik żółciowy, w HE ledwie widoczny.',
             1: ' Silna kwasochłonność odróżnia hepatocyty od jaśniejszych komórek przewodów, a duża liczba mitochondriów świadczy o intensywnej przemianie materii.',
             2: ' Jądra o różnej wielkości w sąsiednich komórkach są tu normą, bo wiele z nich ma zwielokrotnione chromosomy.'},
 'placik': {0: ' Na rogach leżą przestrzenie wrotne.',
             2: ' Te same hepatocyty należą więc do obu figur; zmienia się tylko punkt, od którego je liczymy.'},
 'gronko': {1: ' Kształt przypomina romb, którego dwa naroża to triady, a dwa pozostałe to żyłki centralne.',
             2: ' Dlatego komórki o identycznym wyglądzie mogą mieć różne zestawy enzymów.',
             3: ' Żaden z trzech modeli nie jest „prawdziwszy”: wybiera się ten, który odpowiada na zadane pytanie.'},
 'strefa-1': {0: ' Cytoplazma bywa tu bardziej zasadochłonna, bo szorstkiej siateczki jest więcej.',
             2: ' Komórki tuż przy żyle środkowej wychwytują też amoniak i tworzą z niego glutaminę. Są trucizny, np. fosfor, które wyjątkowo uderzają w strefę I.'},
 'siateczkowe': {0: ' Włókienka te leżą w szczelinie między śródbłonkiem a hepatocytem i usztywniają cienką ścianę zatoki.',
             1: ' Na zdjęciu srebrowym blaszki wyglądają jak jasne wstęgi obwiedzione czarnymi nitkami. Komórki gwiaździste dokładają do ściany zatoki niewielkie ilości macierzy.'},
 'regeneracja': {0: ' Nie potrzeba do tego specjalnych komórek: dzielą się te same, dojrzałe i pracujące hepatocyty.',
             1: ' Dla chirurga oznacza to, że można usunąć duży fragment z guzem i liczyć na wyrównanie ubytku.'},
 'marskosc': {0: ' Zmiany rozwijają się latami i przez długi czas nie dają wyraźnych objawów.',
             1: ' Kanaliki i przewody też są uciskane, więc może zalegać żółć.',
             2: ' Do typowych przyczyn należą alkohol, wirusy B i C oraz stłuszczeniowe zapalenie wątroby.'},
 'kupffer': {1: '',
             2: ' Sprzątanie zużytych krwinek dzielą z makrofagami śledziony.'},
 'srodblonek-okienka': {0: ' Komórka śródbłonka ma płaskie jądro wpuklające się do światła.',
             2: ' Na przełomie oglądanym w SEM widać odcięte krawędzie śródbłonka, a za nimi szparę z wchodzącymi w nią wypustkami.'},
 'wymiana': {0: ' Liczne mikrokosmki tej strony znacznie powiększają jej pole.',},
 'gwiazdziste': {1: ' Retinol (postać alkoholowa witaminy) w zapasie jest zestryfikowany, czyli połączony z kwasem tłuszczowym.',
             2: ' Te same komórki w zdrowiu są ciche i niepozorne, więc łatwo je przeoczyć.'},
 'hepatocyt-wnetrze': {0: ' W TEM wokół jądra widać to wszystko naraz: rurki, stosy cystern, owale mitochondriów i ciemne ziarenka.',
             3: ' Jąderka są duże i wyraźne, co idzie w parze z intensywną produkcją rybosomów i białek.'},
 'rer': {1: ' W Golgim cząsteczki są sortowane według adresu.',
             3: ' Większość białek osocza jest po drodze glikozylowana (dostaje cukry); ważny wyjątek to albumina.'},
 'ser': {0: ' „Toksyczny” nie znaczy tylko obcy: tą samą drogą przerabiane są własne hormony sterydowe.',},
 'glikogen': {0: ' Ilość ziaren zmienia się więc w ciągu doby, zależnie od posiłków.',
             1: ' Małe kropelki są więc normą, a o chorobie mówimy, gdy tłuszcz wypełnia komórkę i spycha organella na bok.'},
 'mitochondria': {0: ' W HE pojedynczego mitochondrium nie zobaczysz, widać tylko ich łączny efekt barwny.',
             2: ' To klasyczna pułapka testowa: deaminacja daje mocznik, rozpad puryn kwas moczowy.'},
 'kanalik-zolciowy': {0: ' W HE kanalik jest prawie niewidoczny; uwidacznia go dopiero mikroskop elektronowy lub specjalne metody.',},
 'sklad-zolci': {0: ' Żaden z tych składników nie czeka długo w cytoplazmie.',
             2: ' Dalej czekają coraz większe przewody, a na końcu dwunastnica.'},
 'bilirubina': {0: ' Ten proces biegnie stale, bo codziennie ubywa ogromna liczba krwinek.',},
 'bilirubina-droga': {1: ' Dzięki takim pętlom organizm odzyskuje część wydzielonych związków, zamiast tracić je od razu.'},
}
NOWY = {
 'hering': S + 'dokładniejsze badania pokazują, że na samym wlocie część obwodu kanalika tworzą jeszcze hepatocyty, a część już cholangiocyty – to prawdziwa strefa przejściowa.',
 'zatoki': S + 'w zatokach pod niskim ciśnieniem krew płynie wolno, co daje czas na wymianę. Mieszkają tu także limfocyty NK wątroby, zwane komórkami pit (od ziarnistości przypominających pestki).',
 'placik': S + 'patolog opisuje biopsję językiem płacika klasycznego: zmiana okołowrotna, centralna (wokół żyłki środkowej) albo mostkowa, gdy włókna lub martwica łączą dwie takie okolice.',
}
for _n, _d in DOD.items():
    _wi = K[_n][6]
    for _i, _s in _d.items():
        _wi[_i] += _s
for _n, _a in NOWY.items():
    K[_n][6].append(_a)

# hasła na kulkę (kr) za krótkie
KR = {
 'kupffer': 'Komórki Kupffera to makrofagi w wyściółce sinusoidów, większe od śródbłonka: pożerają stare erytrocyty, odzyskują hem i żelazo, usuwają bakterie z krwi wrotnej i prezentują antygeny.',
 'wymiana': 'Powierzchnia sinusoidalna (podstawno-boczna) hepatocytu pobiera z osocza pokarm i toksyny, a oddaje białka. Gdy włókna zapchają przestrzeń Dissego, grożą zaburzenia krzepnięcia i niedobór albumin (hipoalbuminemia).',
 'rer': 'Szorstka siateczka (RER) składa białka osocza i nadaje cytoplazmie zasadochłonność, silniejszą przy przestrzeniach wrotnych. Liczne aparaty Golgiego obrabiają te białka oraz uczestniczą w tworzeniu składników żółci.',
 'ser': 'Siateczka gładka (SER) utlenia, metyluje i sprzęga leki oraz sterydy, a transferazami glukuronylowymi łączy nierozpuszczalną w wodzie bilirubinę z glukuronianem. Jej niedojrzałość u noworodków daje żółtaczkę.',
 'mitochondria': 'Liczne mitochondria zasilają całą pracę hepatocytu. Jego peroksysomy utleniają nadmiar kwasów tłuszczowych, katalazą rozkładają powstający nadtlenek wodoru i zamieniają nadmiar puryn w kwas moczowy (nie w mocznik).',
}
for _n, _k in KR.items():
    _v = list(K[_n]); _v[5] = _k; K[_n] = tuple(_v)
