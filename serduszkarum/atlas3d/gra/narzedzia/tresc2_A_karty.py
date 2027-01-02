# -*- coding: utf-8 -*-
# KARTY2-A: nowe (scalone) karty Junqueiry, część A. Klucz = id nowej karty.
# Kolejność w K nie ma znaczenia: gen układa karty tak jak w starym pliku.

K = {}


def karta(id, zast, t, kr, wi, punkty, str_, la=None, en=None, tab=None, klin=None):
    K[id] = dict(zast=zast, t=t, kr=kr, wi="\n\n".join(wi), punkty=punkty,
                 str=str_, la=la, en=en, tab=tab, klin=klin)


# ---------------------------------------------------------------- jama ustna: wstęp, wargi, śluzówka

karta(
    "k-ogol-sklad", ["k-ogol-sklad", "k-ogol-zadania"],
    "Osiem czynności przewodu pokarmowego",
    "Cewa od jamy ustnej do odbytu i uchodzące do niej gruczoły (ślinianki, wątroba, trzustka) pracują razem: hormony komórek rozsianych w nabłonku, np. gastryna czy sekretyna, lokalnie sterują ruchem i wydzielaniem.",
    [
        "Układ żołądkowo-jelitowy (cewa pokarmowa) to kolejno: jama ustna, gardło, przełyk, żołądek, jelito cienkie, jelito grube i odbyt. Narządami dodatkowymi są zęby, język, ślinianki (przyuszna, podżuchwowa, podjęzykowa), wątroba z pęcherzykiem żółciowym i trzustka; gruczoły opisuje osobno rozdz. 16. Cel całości: wydobyć z jedzenia cząsteczki potrzebne do pracy, wzrostu i energii.",
        "Czynności po kolei: pobranie pokarmu i płynów, żucie (kęs ma dać się połknąć i strawić), perystaltyka (skurcze pchające treść), wydzielanie, uwalnianie hormonów, trawienie enzymatyczne, wchłanianie i wydalanie. Enzymy tną białka, węglowodany złożone i tłuszcze na małe podjednostki, które przejmuje głównie nabłonek jelita cienkiego: cukry i aminokwasy trafiają do krwi, tłuszcze w chylomikronach do chłonki. Jelito grube odzyskuje resztę wody i elektrolitów, a to, czego nie strawiono ani nie wchłonięto, opuszcza organizm.",
        "Wydziela się śluz (ochrona i poślizg), enzymy, płyny kwaśne i zasadowe oraz żółć. Gastryna nasila produkcję kwasu, sekretyna wodorowęglanów, a cholecystokinina enzymów trzustki i skurcz pęcherzyka. Nabłonek jest przy tym barierą między treścią cewy a wnętrzem ciała.",
    ],
    [
        "Usta, gardło, przełyk, żołądek, jelito cienkie, jelito grube, odbyt",
        "Dodatkowe: zęby, język, ślinianki, wątroba, pęcherzyk żółciowy, trzustka",
        "Cukry i aminokwasy do krwi, tłuszcze do chłonki",
        "Gastryna – kwas; sekretyna – HCO₃⁻; cholecystokinina – enzymy i żółć",
        "Nabłonek to bariera ochronna",
    ],
    "314–315", la="systema digestorium", en="Digestive system",
)

karta(
    "k-usta-warga-wewnatrz", ["k-usta-warga-wewnatrz", "k-usta-warga-sluzowa"],
    "Przekrój wargi: śluzówka, mięsień, skóra",
    "W preparacie wargi śluzówkę zdradzają gruby nierogowaciejący nabłonek i małe gruczoły ślinowe, skórę – warstwa rogowa, mieszki włosowe i gruczoły potowe, a między nimi leży mięsień poprzecznie prążkowany.",
    [
        "Warga to fałd o trzech powierzchniach, każda z innym nabłonkiem: wewnętrznej (śluzówka), czerwieni i zewnętrznej (skóra). Rdzeń wypełniają dobrze rozwinięte mięśnie poprzecznie prążkowane, głównie okrężny ust, dzięki którym warga jest tak ruchliwa przy pobieraniu pokarmu, mowie i mimice. Na przekroju ich włókna widać pocięte w różnych kierunkach, z jądrami na obwodzie.",
        "Od strony ust nabłonek wielowarstwowy płaski jest gruby i nie rogowacieje: brak warstwy ziarnistej i rogowej, a spłaszczone komórki przy powierzchni nadal mają jądra. W głębi, pod blaszką właściwą, leży wiele małych gruczołów wargowych, przeważnie śluzowych; ich krótkie przewody otwierają się na powierzchni i stale ją zwilżają.",
        "Od zewnątrz jest cienka skóra: naskórek i skóra właściwa z gruczołami potowymi oraz licznymi mieszkami włosowymi, przy których siedzą gruczoły łojowe. Na jednym przekroju widać więc po jednej stronie gruczoły ślinowe, po drugiej włosy, a na brzegu między nimi czerwień.",
    ],
    [
        "Trzy pokrycia: śluzówka, czerwień, skóra",
        "Śluzówka: jądra do samej powierzchni i gruczoły ślinowe",
        "Skóra: mieszki z gruczołami łojowymi, gruczoły potowe",
        "Rdzeń: mięśnie poprzecznie prążkowane",
    ],
    "317–318", la="labia oris", en="Lips",
    tab=[["Cecha", "Strona śluzowa", "Czerwień", "Strona skórna"],
         ["Nabłonek", "gruby, nierogowaciejący", "bardzo cienki, lekko rogowaciejący", "naskórek zrogowaciały"],
         ["Gruczoły", "ślinowe", "brak", "potowe i łojowe"],
         ["Włosy", "brak", "brak", "są mieszki"]],
)

karta(
    "k-usta-czerwien", ["k-usta-czerwien"],
    "Czerwień wargowa i opryszczka",
    "Czerwień ma kolor od włośniczek w wysokich brodawkach, prześwitujących przez bardzo cienki, lekko rogowaciejący nabłonek; bez gruczołów ślinowych, potowych i łojowych szybko wysycha i pęka.",
    [
        "To strefa przejściowa między błoną śluzową a skórą. Nabłonek wielowarstwowy płaski jest tu cieniutki, ledwo zrogowaciały i dość przejrzysty. Pod nim tkanka łączna tworzy wysokie brodawki (palczaste uwypuklenia wnikające w nabłonek) z gęstą siecią naczyń włosowatych, więc krew płynie tuż pod powierzchnią. Ta sama tkanka jest bogato unerwiona czuciowo, dlatego warga tak czule odbiera dotyk i temperaturę.",
        "Nie ma tu żadnych małych gruczołów, więc o wilgoć dba ślina przenoszona językiem. W zimne, suche dni czerwień łatwo pierzchnie i pęka.",
        "Wirus Herpes simplex typu 1 zakaża i zabija komórki nabłonka: powstają pęcherzyki z surowiczym płynem albo owrzodzenia na śluzówce lub skórze koło ust (w jamie ustnej mówi się o nadżerce, na skórze o opryszczce). Zmiany bywają bolesne i skupione. Między nawrotami wirus czeka w nerwach czuciowych, najczęściej w zwoju trójdzielnym, a przy spadku odporności (stres, gorączka, choroba, uszkodzenie skóry) wraca włóknami do nabłonka.",
    ],
    [
        "Cienki nabłonek i włośniczki dają kolor",
        "Brak gruczołów ślinowych, potowych i łojowych",
        "Nawilżanie śliną z języka",
        "HSV-1 czeka w nerwie i nawraca przy spadku odporności",
    ],
    "317", la="pars intermedia labii", en="~Vermilion of lip",
    klin="W rozmazie ze świeżego pęcherzyka (próba Tzancka) zakażenie HSV poznaje się po wielojądrowych komórkach olbrzymich i wtrętach w jądrach.",
)

karta(
    "k-usta-nablonek", ["k-usta-nablonek"],
    "Rogowacenie nabłonka jamy ustnej",
    "Całą jamę ustną wyściela nabłonek wielowarstwowy płaski w trzech odmianach: rogowaciejący, częściowo rogowaciejący (jądra zostają w łuskach) i nierogowaciejący; wierzchnie, spłaszczone komórki stale złuszczają się do śliny.",
    [
        "Sposób dojrzewania komórek i połączenie z blaszką właściwą przypominają naskórek i skórę właściwą (rozdz. 18): podziały zachodzą przy podstawie, potomne komórki wędrują w górę, spłaszczają się i odpadają. Różnica: łuski z odmian nierogowaciejącej i częściowo rogowaciejącej zachowują jądra, dlatego w rozmazie z policzka widać wielkie, płaskie komórki z małym jądrem. Sąsiadów spinają liczne desmosomy, a z błoną podstawną łączą komórki hemidesmosomy.",
        "Nie wszystko tu wytwarza keratynę. Między keratynocytami siedzą komórki prezentujące antygen, przybyłe z krwi, m.in. dendrytyczne komórki Langerhansa (w mikroskopie elektronowym mają ziarna Birbecka w kształcie rakietki). Chwytają obce białka, niosą je do węzłów chłonnych i pobudzają limfocyty T.",
        "Śluzówka ust jest bardzo gęsto unerwiona czuciowo, więc wyczuwa włos czy maleńką nadżerkę. W preparacie typ rogowacenia oceniaj po warstwie ziarnistej (ziarna keratohialiny), po warstwie rogowej i po tym, czy w łuskach widać jądra.",
    ],
    [
        "Trzy odmiany zależnie od miejsca",
        "Jądra w łuskach, gdy rogowacenie niepełne",
        "Komórki Langerhansa z ziarnami Birbecka",
        "Bardzo bogate czucie",
    ],
    "317", la="epithelium stratificatum squamosum", en="~Stratified squamous epithelium",
    tab=[["Odmiana", "Warstwa ziarnista", "Jądra w łuskach"],
         ["rogowaciejąca (ortokeratoza)", "wyraźna", "brak"],
         ["częściowo rogowaciejąca (parakeratoza)", "słaba", "małe, zagęszczone"],
         ["nierogowaciejąca", "brak", "obecne"]],
)

karta(
    "k-usta-sluzowka-wyscielajaca", ["k-usta-sluzowka-wyscielajaca", "k-usta-sluzowka-zujaca"],
    "Śluzówka żucia i wyściełająca",
    "Na dziąsłach i podniebieniu twardym zrogowaciały nabłonek leży na blaszce zrośniętej wprost z okostną; na policzkach, dnie jamy ustnej i podniebieniu miękkim nie rogowacieje, a pod nim jest gruba podśluzówka z gruczołami.",
    [
        "Śluzówka ust różni się zależnie od tego, ile musi znieść. Gdzie kęs mocno trze, warstwy zrogowaciałych komórek opierają się ścieraniu. To śluzówka powierzchni żujących. Jej blaszka właściwa spoczywa bezpośrednio na okostnej (błonie okrywającej kość), bez miękkiej poduszki, dlatego nie da się jej przesunąć ani ufałdować. Gęsty kolagen i wysokie brodawki łącznotkankowe mocno zazębiają ją z nabłonkiem.",
        "Śluzówka wyściełająca ma nabłonek wielowarstwowy płaski bez warstwy rogowej i leży na grubej błonie podśluzowej. Tkwi w niej mnóstwo małych gruczołów ślinowych, których wydzielina bez przerwy zwilża powierzchnię i zawartą w niej tkankę limfatyczną. Włókna sprężyste pozwalają się jej rozciągać przy mowie, ssaniu i żuciu.",
        "Trzeci rodzaj to śluzówka wyspecjalizowana na grzbiecie języka, z brodawkami i kubkami smakowymi. Różnicę między żuciową a wyściełającą czuć w gabinecie: znieczulenie wstrzyknięte w luźny policzek łatwo się rozchodzi, a w podniebienie twarde boli, bo płyn nie ma gdzie się zmieścić.",
    ],
    [
        "Żucia: dziąsła i podniebienie twarde, na okostnej",
        "Wyściełająca: policzki, dno, podniebienie miękkie",
        "Podśluzówka z gruczołami zwilża śluzówkę",
        "Rogowa warstwa chroni przed ścieraniem",
    ],
    "317", la="tunica mucosa oris", en="~Lining and masticatory mucosa",
    tab=[["Cecha", "Wyściełająca", "Żucia"],
         ["Gdzie", "policzki, dno jamy, podniebienie miękkie", "dziąsła, podniebienie twarde"],
         ["Nabłonek", "nierogowaciejący", "rogowaciejący"],
         ["Pod blaszką", "gruba podśluzówka z gruczołami", "okostna kości"],
         ["Ruchomość", "przesuwalna", "przyrośnięta"]],
)

# ---------------------------------------------------------------- język

karta(
    "k-jezyk-grzbiet", ["k-jezyk-grzbiet", "k-jezyk-miesnie"],
    "Mięśniowy rdzeń języka",
    "Język to mięśnie poprzecznie prążkowane biegnące we wszystkich kierunkach – w jednym preparacie widać je cięte wzdłuż i w poprzek – mocno spojone ze śluzówką; porusza nimi głównie nerw podjęzykowy (XII).",
    [
        "Pod błoną śluzową leży gęsta masa pęczków mięśni szkieletowych w trzech płaszczyznach: podłużnej, poprzecznej i pionowej. Dzięki temu język skraca się, zwęża, spłaszcza i wygina, przesuwając pokarm przy żuciu i połykaniu. Między pęczkami jest tkanka łączna z naczyniami, adipocytami i małymi gruczołami. Blaszka właściwa w wielu miejscach wnika w tę tkankę, więc śluzówka trzyma się rdzenia i nie ślizga po nim.",
        "Od spodu język jest gładki. Grzbiet ma nierówną powierzchnię: na przednich dwóch trzecich stoją setki drobnych brodawek, czyli uwypukleń błony śluzowej o różnych kształtach i zadaniach, należących do czterech typów. Tylną jedną trzecią, za bruzdą w kształcie litery V, zajmuje tkanka limfatyczna.",
        "Jak rozpoznać preparat: włókna prążkowane w kilku kierunkach obok siebie (przekroje poprzeczne to wielokąty z jądrami przy brzegu), a z jednej strony wypustki nabłonka. Nerw XII unerwia wszystkie mięśnie języka poza podniebienno-językowym, który należy do nerwu błędnego (X).",
    ],
    [
        "Mięśnie w trzech płaszczyznach",
        "Blaszka właściwa wnika między pęczki",
        "Spód gładki, grzbiet z brodawkami",
        "Cztery typy brodawek na przednich 2/3",
    ],
    "318–319", la="dorsum et musculi linguae", en="~Muscles and dorsum of tongue",
)

karta(
    "k-jezyk-nitkowate", ["k-jezyk-nitkowate", "k-jezyk-grzybowate", "k-jezyk-lisciaste"],
    "Brodawki nitkowate, grzybowate i liściaste",
    "Nitkowate to ostre, silnie zrogowaciałe stożki bez kubków smakowych; grzybowate – rzadsze czerwone „grzybki” z nielicznymi kubkami; liściaste – równoległe grzbiety po bokach języka, u dorosłych szczątkowe.",
    [
        "Brodawek nitkowatych jest najwięcej. Są wydłużone, spiczaste i, jak grzybowate, zbudowane z uniesionej tkanki łącznej okrytej nabłonkiem wielowarstwowym płaskim. Ich czubki mocno rogowacieją, co daje grzbietowi szarobiałą barwę i szorstkość pomagającą przesuwać pokarm przy żuciu. W HE te wierzchołki są mocno różowe od keratyny i często rozszczepione na kilka kolców.",
        "Grzybowate są dużo mniej liczne i rozsiane między nitkowatymi po całym grzbiecie. Mają węższą nasadę, kopulasty szczyt i rdzeń z blaszki właściwej bogaty w naczynia i nerwy. Nabłonek rogowacieje na nich słabo, więc krew prześwituje i widać je jako różowe kropki. Kubki, w niewielkiej liczbie, leżą na wierzchu.",
        "Liściaste to kilka równoległych fałdów rozdzielonych szczelinami, na bocznych brzegach przed bruzdą graniczną. Najlepiej widać je u małych dzieci, u osób starszych prawie zanikają. Kubki tkwią w ścianach szczelin, do których uchodzą gruczoły surowicze. W pracowni ten układ ogląda się zwykle na języku królika, u którego fałdy są duże i regularne.",
    ],
    [
        "Nitkowate: najliczniejsze, rogowe, bez kubków",
        "Grzybowate: unaczyniony rdzeń, mało kubków",
        "Liściaste: boki języka, najlepsze u dzieci",
        "Keratyna daje szorstkość i biały odcień",
    ],
    "318–319", la="papillae linguales", en="~Filiform, fungiform and foliate papillae",
    tab=[["Cecha", "Nitkowate", "Grzybowate", "Liściaste"],
         ["Kształt", "ostry stożek", "grzybek", "równoległe grzbiety"],
         ["Rogowacenie", "silne", "lekkie", "zwykle brak"],
         ["Kubki", "brak", "nieliczne, na szczycie", "w ścianach szczelin"],
         ["Gdzie", "przednie 2/3 grzbietu", "między nitkowatymi", "boki przed bruzdą V"]],
    klin="Gładki, czerwony, piekący język (zanik brodawek, najpierw nitkowatych) to typowy objaw niedoboru witaminy B12, kwasu foliowego lub żelaza: szybko odnawiający się nabłonek cierpi pierwszy.",
)

karta(
    "k-jezyk-okolone", ["k-jezyk-okolone", "k-jezyk-ebner"],
    "Brodawki okolone i gruczoły von Ebnera",
    "Okolonych jest 8–12, mają 1–3 mm i stoją w linii V przed bruzdą graniczną; na dno rowka wokół każdej uchodzą surowicze gruczoły von Ebnera, które płuczą kubki na jego ścianach.",
    [
        "To największe brodawki języka. Każda jest jakby wpuszczona w śluzówkę i otoczona głęboką szczeliną, niczym zamek fosą. Na obu bocznych ścianach nabłonka siedzą bardzo gęsto kubki smakowe. Czucie smaku przewodzi z nich głównie nerw językowo-gardłowy (IX), choć leżą przed bruzdą.",
        "Kilka małych gruczołów surowiczych, ukrytych głębiej między mięśniami, wysyła przewody do dna rowka. Ich rzadka wydzielina płynie stale: zmywa resztki jedzenia i odnawia płyn przy kubkach, dzięki czemu mogą przyjąć nowy bodziec. Jest w niej lipaza (mają ją też inne drobne gruczoły śliny). Rozkłada ona tłuszcze i nie pozwala, by na brodawce osiadł hydrofobowy (odpychający wodę) film utrudniający smakowanie; działa jeszcze w kwaśnym żołądku.",
        "W preparacie poznasz ją po trzech rzeczach: szerokim, płaskim szczycie z fosą dookoła, owalnych pączkach w ścianach i skupiskach pęcherzyków surowiczych pod spodem (okrągłe jądra przy podstawie, zasadochłonna cytoplazma, ziarna zymogenu u szczytu).",
    ],
    [
        "8–12 sztuk, 1–3 mm, linia V",
        "Kubki na obu bocznych ścianach",
        "Von Ebner: surowicze, płuczą rowek",
        "Lipaza przeciw hydrofobowemu osadowi",
    ],
    "318–319", la="papillae vallatae; glandulae gustatoriae", en="Vallate papillae",
)

karta(
    "k-jezyk-kubek", ["k-jezyk-kubek", "k-jezyk-por"],
    "Kubek smakowy i jego por",
    "Kubek smakowy to jasny, owalny „pączek” w nabłonku; przez otwór smakowy o szerokości ok. 2 µm wystają z niego mikrokosmki, których receptorów dotykają cząsteczki rozpuszczone w ślinie.",
    [
        "W barwieniu HE kubki widać już przy małym powiększeniu: jako bledsze skupienia komórek sięgające od błony podstawnej prawie po powierzchnię nabłonka wielowarstwowego płaskiego. Przy dużym powiększeniu dostrzeżesz otwór i wydłużone jądra komórek zmysłowych oraz podporowych. Zadaniem kubka jest rozpoznać ogólny skład chemiczny tego, co jesz.",
        "Por to maleńkie zagłębienie, w którym kończą się szczytowe mikrokosmki komórek zmysłowych. Tylko tam substancja z pokarmu może spotkać receptor, i to dopiero po rozpuszczeniu: sucha grudka cukru na suchym języku nie miałaby jak go pobudzić.",
        "Na bocznej powierzchni jednej brodawki okolonej jest ok. 250 kubków, więcej niż na innych; sporo mają też grzybowate i liściaste, a zrogowaciałe nitkowate żadnego. Część leży poza brodawkami, na grzbiecie i bokach języka, gdzie omywa je wydzielina małych gruczołów. Pojedyncze są również na podniebieniu miękkim, nagłośni i w gardle.",
    ],
    [
        "Jasny, owalny pączek w nabłonku",
        "Por ok. 2 µm z mikrokosmkami",
        "Ok. 250 na brodawce okolonej, zero na nitkowatej",
        "Bez rozpuszczenia w ślinie nie ma smaku",
    ],
    "318–320", la="caliculus gustatorius; porus gustatorius", en="~Taste bud and taste pore",
)

karta(
    "k-jezyk-komorki", ["k-jezyk-komorki"],
    "Komórki kubka: odnowa i synapsy",
    "W kubku jest 50–100 komórek; około połowa to wydłużone komórki zmysłowe żyjące tylko 7–10 dni, które zastępują potomkowie wolno dzielących się komórek macierzystych u podstawy.",
    [
        "To mały, wciąż wymieniany zespół. Prócz komórek zmysłowych są w nim smukłe komórki podporowe (ich rola nie jest dobrze poznana), komórki niedojrzałe w trakcie różnicowania i niewielkie komórki macierzyste przy dnie, z których może powstać każdy typ. Odnowa tłumaczy, czemu po oparzeniu języka smak wraca po kilkunastu dniach.",
        "Całość spoczywa na błonie podstawnej. Przebijają ją dośrodkowe włókna czuciowe, które kończą się synapsami na komórkach zmysłowych. Same komórki zmysłowe nie są neuronami: to pobudliwe komórki nabłonkowe bez aksonu, dlatego potrzebują włókna nerwowego, które odbierze sygnał.",
        "W nowszym podziale typ I przypomina glej i usuwa przekaźniki, typ II ma receptory smaku słodkiego, gorzkiego i umami i wypuszcza ATP kanałami CALHM1/3 bez klasycznej synapsy, a typ III reaguje na kwaśne i tworzy typowe synapsy z serotoniną. Chemioterapia i radioterapia uderzają w dzielące się komórki, stąd częste zaburzenia smaku u leczonych.",
    ],
    [
        "50–100 komórek, ok. połowa zmysłowych",
        "Życie komórki zmysłowej: 7–10 dni",
        "Macierzyste u podstawy odtwarzają każdy typ",
        "Włókna przez błonę podstawną tworzą synapsy",
    ],
    "318–320", en="~Cells of taste bud",
)

karta(
    "k-jezyk-smaki", ["k-jezyk-smaki"],
    "Pięć smaków: kanały i receptory",
    "Słony i kwaśny to jony wchodzące kanałami (Na⁺ przez ENaC, H⁺ przez OTOP1); słodki, gorzki i umami łączą się z receptorami sprzężonymi z białkiem G. Skutek: depolaryzacja i sygnał nerwowy.",
    [
        "Kubki rozróżniają co najmniej pięć kategorii. Smak słony wywołują jony sodu, które wpływając przez nabłonkowy kanał sodowy, wprost depolaryzują komórkę. Kwaśny to jony wodorowe z kwasów, przechodzące kanałem protonowym.",
        "Smak słodki dają cukry i związki pokrewne (receptor z podjednostek T1R2 i T1R3), umami (po japońsku „smaczny”) aminokwasy, np. glutaminowy i asparaginowy (T1R1 i T1R3), a gorzki alkaloidy i część toksyn – tu działa ok. 25 receptorów T2R, co pomaga wyłapać trucizny. Kaskada: gustducyna (białko G) → fosfolipaza C β2 → IP₃ → wapń z siateczki → kanał TRPM5 → depolaryzacja i wyrzut ATP, który budzi włókno nerwowe.",
        "Informacja biegnie z przednich dwóch trzecich języka struną bębenkową (VII), z tylnej części nerwem IX, z okolic nagłośni nerwem X do jądra pasma samotnego w pniu mózgu. Świadomy smak potrawy powstaje jednak dopiero w mózgu z udziałem węchu i innych zmysłów; przy katarze jedzenie traci „smak”.",
    ],
    [
        "Kanały jonowe: słony i kwaśny",
        "Białko G: słodki, gorzki, umami",
        "Receptor → depolaryzacja → włókno czuciowe → mózg",
        "Nerwy VII, IX i X",
        "Węch współtworzy smak",
    ],
    "320",
    tab=[["Smak", "Co go wywołuje", "Czym wykrywany"],
         ["słony", "jony sodu", "kanał ENaC"],
         ["kwaśny", "jony wodorowe z kwasów", "kanał OTOP1"],
         ["słodki", "cukry i pokrewne", "T1R2 + T1R3"],
         ["umami", "glutaminian, asparaginian", "T1R1 + T1R3"],
         ["gorzki", "alkaloidy, toksyny", "rodzina T2R"]],
)

karta(
    "k-jezyk-zakazenia", ["k-jezyk-zakazenia"],
    "Białe naloty: Candida i leukoplakia",
    "Pleśniawki (drożdżak Candida albicans) to „twarogowe” plamki, które można zetrzeć; włochatej leukoplakii po bokach języka (wirus Epsteina–Barr) zetrzeć się nie da. Obie ostrzegają o słabszej odporności.",
    [
        "Odporność jamy ustnej nie zatrzymuje wszystkich zakażeń. Pleśniawki to białe punkty i płaty na grzbiecie języka przypominające ścięte mleko. Dotykają zwykle noworodków i osób z niedoborami odporności, częściej też po antybiotykach (znika konkurencyjna flora) i po wziewnych glikokortykosteroidach. Candida mieszka w ustach wielu zdrowych ludzi; chorobę wywołuje dopiero wtedy, gdy załamie się równowaga (zakażenie oportunistyczne).",
        "W zeskrobinie widać pączkujące drożdżaki i pseudostrzępki (łańcuszki wydłużonych komórek) wrastające w powierzchowne warstwy nabłonka; dobrze barwią się metodą PAS. Po zdjęciu nalotu zostaje zaczerwienione, czasem sączące krwią podłoże.",
        "Białe naloty na bokach języka, leukoplakię, może powodować wirus Epsteina–Barr. W tej włochatej postaci nabłonek jest zgrubiały, częściowo zrogowaciały i ma obrzękłe, balonowate komórki; bywa jednym z pierwszych znaków zakażenia HIV. Każda inna biała plama, której nie da się usunąć, wymaga oceny, czasem biopsji, bo może być stanem przedrakowym.",
    ],
    [
        "Candida: nalot ścieralny, noworodki i niedobory",
        "PAS: drożdżaki i pseudostrzępki",
        "EBV: włochata leukoplakia boków języka",
        "Nieścieralna biała plama do kontroli",
    ],
    "321",
)

# ---------------------------------------------------------------- zęby

karta(
    "k-zab-uzebienie", ["k-zab-uzebienie", "k-zab-wyrzynanie"],
    "32 zęby i kalendarz wyrzynania",
    "W każdej ćwiartce dorosłego są 2 siekacze, 1 kieł, 2 przedtrzonowce i 3 trzonowce, razem 32 zęby; trzonowce nie mają mlecznych poprzedników, a pierwszy wychodzi już ok. 6. roku życia.",
    [
        "Zęby stałe tworzą dwa dwustronnie symetryczne łuki: w szczęce i w żuchwie. Dwadzieścia z nich zastępuje zęby mleczne, czyli uzębienie pierwotne. Pozostałych dwanaście to trzonowce, które od razu wyrastają jako stałe, za ostatnim mleczakiem.",
        "Najpierw, ok. 6–7 lat, wychodzą pierwsze trzonowce i dolne siekacze środkowe. Potem kolejne siekacze, kły i przedtrzonowce, a drugie trzonowce w wieku 11–13 lat. Trzecie, zęby mądrości, czekają do 17–25 lat i bywają zatrzymane w kości, gdy brakuje dla nich miejsca. Dolne zęby zwykle wyprzedzają górne: kieł dolny pojawia się w wieku 9–10, a górny dopiero 11–12 lat.",
        "Praktyczna pułapka: pierwszy trzonowiec pojawia się „po cichu”, obok mleczaków, więc bywa brany za mleczny i zaniedbywany, choć ma służyć całe życie. Dlatego dentyści często zabezpieczają jego bruzdy lakiem. Ten sam kalendarz służy w medycynie sądowej do szacowania wieku dziecka.",
    ],
    [
        "Wzór w ćwiartce: 2-1-2-3, razem 32",
        "20 zastępuje mleczne, 12 trzonowców nie ma poprzedników",
        "6–7 lat: pierwsze trzonowce i dolne siekacze",
        "Trzecie trzonowce: 17–25 lat",
    ],
    "320", la="dentes permanentes", en="Permanent teeth",
    tab=[["Ząb (lata)", "Górny", "Dolny"],
         ["siekacz środkowy", "7–8", "6–7"],
         ["siekacz boczny", "8–9", "7–8"],
         ["kieł", "11–12", "9–10"],
         ["1. przedtrzonowy", "10–11", "10–12"],
         ["2. przedtrzonowy", "10–12", "11–12"],
         ["1. trzonowy", "6–7", "6–7"],
         ["2. trzonowy", "12–13", "11–13"],
         ["3. trzonowy", "17–25", "17–25"]],
)

karta(
    "k-zab-budowa", ["k-zab-budowa"],
    "Korona, szyjka, korzeń i ich warstwy",
    "Koronę okrywa bezkomórkowe szkliwo, korzeń cement; oba spotykają się w lekko zwężonej szyjce. Większość masy zęba, także szyjki i korzenia, stanowi zmineralizowana zębina, która otacza komorę z miazgą.",
    [
        "Ząb dzieli się na koronę wystającą ponad dziąsło, szyjkę, do której dziąsło ściśle przylega, i jeden lub więcej korzeni dopasowanych do zębodołów, czyli jam w kościach szczęk. Siekacze, kły i trzonowce różnią się kształtem, ale powstają tak samo i mają tę samą budowę mikroskopową.",
        "Od zewnątrz do środka: na koronie szkliwo, bardzo twarde i pozbawione komórek; na korzeniu cement, tkanka zbliżona do kostnej. Pod obydwoma leży zmineralizowana zębina, najobfitsza część zęba, a w środku komora wypełniona miazgą.",
        "Dwie granice warto znać. Połączenie szkliwa z zębiną jest falisto wycięte, co zazębia obie tkanki i hamuje szerzenie pęknięć. W szyjce cement najczęściej zachodzi na szkliwo, rzadziej styka się z nim brzegiem, a u części ludzi zostawia wąski pasek nagiej zębiny. Gdy dziąsło się cofnie, taka szyjka staje się nadwrażliwa i podatna na próchnicę.",
    ],
    [
        "Korona: szkliwo, korzeń: cement",
        "Zębina to większość zęba",
        "Korzenie tkwią w zębodołach",
        "Odsłonięta szyjka boli i próchnieje",
    ],
    "320", la="corona, cervix, radix dentis", en="Crown, neck and root of tooth",
)

karta(
    "k-zab-szkliwo", ["k-zab-szkliwo", "k-zab-pryzmaty"],
    "Szkliwo: pryzmaty z hydroksyapatytu",
    "Szkliwo to w 96% hydroksyapatyt i tylko 2–3% substancji organicznych, bez kolagenu; tworzą je równoległe pryzmaty o średnicy ok. 5 µm, biegnące przez całą jego grubość.",
    [
        "Najtwardsza tkanka organizmu ma bardzo mało białek i żadnych włókien kolagenowych ani wypustek komórkowych. Jony, na przykład fluorkowe, mogą wbudować się w kryształ lub osiąść na jego powierzchni. Powstający fluoroapatyt rozpuszcza się dopiero w bardziej kwaśnym środowisku (ok. pH 4,5 zamiast 5,5), więc lepiej znosi kwasy bakterii – stąd fluor w pastach i wodzie pitnej.",
        "Pryzmaty (słupki) ściskają się nawzajem i są otoczone cieńszą warstwą szkliwa apryzmatycznego, o inaczej ułożonych kryształach. Długość słupka to przeciętnie 2 mm. Każdy wytwarza jeden ameloblast. Równoległy układ daje twardość i odporność na siły żucia; w poprzek pryzmat przypomina dziurkę od klucza.",
        "Na niebarwionym szlifie pryzmaty są słabo widoczne i biegną w tę samą stronę co długie kanaliki zębiny. Lepiej widać skośne linie przyrostowe (Retziusa), ślad cyklicznego wytwarzania macierzy. W preparacie HE szkliwa nie ma wcale: odwapnienie potrzebne przed krojeniem na mikrotomie rozpuszcza je w całości, zostawiając pustą przestrzeń.",
    ],
    [
        "96% hydroksyapatytu, bez kolagenu",
        "Pryzmaty 5 µm przez całe szkliwo, jeden na ameloblast",
        "Fluoroapatyt odporniejszy na kwasy",
        "W HE po odwapnieniu znika; linie przyrostowe widać na szlifie",
    ],
    "321–323", la="enamelum; prismata enameli", en="Enamel",
)

karta(
    "k-zab-ameloblasty", ["k-zab-ameloblasty"],
    "Ameloblasty i amelogenina",
    "Ameloblasty, wysokie komórki narządu szkliwotwórczego, wypustką Tomesa wydzielają macierz bez kolagenu, bogatą w amelogeninę (białko 20 kD), która szybko ulega mineralizacji; gdy ząb się wyrzyna, te komórki giną.",
    [
        "Są to spolaryzowane komórki wyspecjalizowanego nabłonka, połączone w warstwę i podparte u podstawy tkanką łączną. Szczytem zwracają się ku odontoblastom i z początku dotykają zębiny. Szczytowa wypustka Tomesa jest wypełniona ziarnistościami z białkami przyszłej macierzy, a jej kształt wyznacza przebieg słupka szkliwa.",
        "Wydzielina nie zawiera kolagenu (to różni ją od macierzy zębiny), tylko białka: przede wszystkim amelogeninę, obok enameliny i ameloblastyny. Amelogenina zapoczątkowuje powstawanie hydroksyapatytu i kieruje wzrostem kryształów oraz wydłużaniem pryzmatów. Później, w fazie dojrzewania, enzymy (metaloproteinaza MMP-20 i kalikreina KLK4) tną i usuwają białka, a kryształy grubieją, aż zostaje prawie sam minerał.",
        "Gdy korona przebija dziąsło, cała warstwa komórek okrywająca szkliwo ulega zniszczeniu. Ubytku nie da się więc odtworzyć: możliwa jest tylko remineralizacja powierzchni jonami ze śliny i wypełnienie u dentysty. Mutacje genów amelogeniny lub enameliny powodują wrodzone niedorozwinięte szkliwo (amelogenesis imperfecta).",
    ],
    [
        "Wysokie, spolaryzowane komórki nabłonka",
        "Wypustka Tomesa, macierz bez kolagenu",
        "Amelogenina 20 kD kieruje kryształami",
        "Giną przy wyrzynaniu: szkliwo nie odrasta",
    ],
    "321–323", la="ameloblasti", en="~Ameloblasts",
)

karta(
    "k-zab-rozwoj-dzwon", ["k-zab-zawiazki", "k-zab-rozwoj-dzwon"],
    "Zawiązek zęba: od listewki do dzwonu",
    "Ektoderma daje ameloblasty, komórki grzebienia nerwowego – odontoblasty; w szczękach powstają 52 zawiązki (20 mlecznych i 32 stałych), a zawiązki stałych czekają na etapie dzwonu do ok. 6. roku.",
    [
        "W okresie zarodkowym nabłonek ektodermalny jamy ustnej wrasta w mezenchymę tworzących się szczęk. Tam, gdzie będą zęby, komórki gwałtownie się dzielą i układają w narząd szkliwotwórczy, z początku połączony z powierzchnią nóżką – listewką zębową. Kolejne stadia to pąk, czapeczka i dzwon, podobny do kieliszka.",
        "Najbardziej wewnętrzna warstwa dzwonu różnicuje się w ameloblasty. Mezenchyma we wklęsłości to brodawka zębowa; jej komórki z grzebienia nerwowego tworzą odontoblasty stykające się ze szczytami ameloblastów. Obie tkanki wymieniają sygnały (BMP, FGF, Wnt, Shh), więc jedna bez drugiej nie dojrzeje. Większość tkanek miazgi podręcznik wywodzi z mezodermy, jednak w embriologii przyjmuje się, że to głównie mezenchyma z grzebienia nerwowego.",
        "Zęby mleczne kończą rozwój i zaczynają się wyrzynać ok. 6. miesiąca życia. Zawiązki stałych zatrzymują się na dzwonie, aż w wieku około sześciu lat ruszają w górę, w miejsce wypadających mlecznych.",
    ],
    [
        "Ektoderma: ameloblasty; grzebień nerwowy: odontoblasty",
        "Stadia: pąk, czapeczka, dzwon",
        "52 zawiązki: 20 mlecznych i 32 stałych",
        "Mleczne od 6. miesiąca, stałe od 6. roku",
    ],
    "321, 324", la="organum enameleum; germen dentis", en="~Tooth germ and enamel organ",
)

karta(
    "k-zab-rozwoj-warstwy", ["k-zab-rozwoj-warstwy"],
    "Odkładanie zębiny i szkliwa w zawiązku",
    "Najpierw odontoblasty wydzielają prezębinę; dotyk zębiny skłania każdy ameloblast do budowy własnego pryzmatu szkliwa, a obie warstwy komórek cofają się od siebie w przeciwne strony.",
    [
        "W dzwonie ameloblasty od zewnętrznego nabłonka narządu szkliwotwórczego dzieli szeroka strefa (siateczka gwiaździsta): nieliczne, rozproszone komórki w istocie pełnej glikozaminoglikanów. Wokół leży mezenchyma, w której miejscami zaczyna się kostnienie na podłożu błoniastym. Na obwodzie brodawki, naprzeciw ameloblastów, stoją odontoblasty.",
        "Start wydzielania rozsuwa obie warstwy. Między słupkami powstaje wolniej wapniejąca substancja międzypryzmatyczna, która spaja je w litą, mocną masę. Od wewnątrz odontoblasty dotykają bogatej w komórki mezenchymy, przyszłej miazgi. Narząd szkliwotwórczy robi się coraz cieńszy, a ameloblasty zbliżają się do tworzącej się kości.",
        "Obie tkanki mają inny rytm: szkliwo przybywa tylko do momentu tuż przed wyrznięciem, zębina także później, aż korzeń i cały ząb się ukształtują. Komórki mezenchymy otaczającej zawiązek różnicują się w cementoblasty i inne komórki przyzębia. Kształt korzenia wytycza nabłonkowa pochewka Hertwiga, której resztki (wysepki Malasseza) zostają na całe życie w ozębnej i mogą dawać torbiele.",
    ],
    [
        "Prezębina poprzedza szkliwo",
        "Siateczka gwiaździsta pełna GAG",
        "Szkliwo tylko przed wyrznięciem, zębina także po",
        "Otaczająca mezenchyma: cement i przyzębie",
    ],
    "324", en="~Appositional stage of tooth development",
)

karta(
    "k-zab-cement", ["k-zab-przyzebie", "k-zab-cement"],
    "Cement korzenia i przyzębie",
    "Przyzębie tworzą cement, ozębna, kość zębodołu i dziąsło. Cement, podobny do kości, lecz bez naczyń, jest najgrubszy przy wierzchołku korzenia, gdzie w jamkach siedzą cementocyty.",
    [
        "Te cztery struktury razem utrzymują zęby w szczęce i żuchwie, a włókna kolagenowe spajają je w jeden układ. Uszkodzenie którejkolwiek – na przykład kości przez przewlekłe zapalenie – osłabia cały mocujący aparat.",
        "Cement pokrywa zębinę korzenia. Wydzielają go cementoblasty, duże, wydłużone komórki ułożone w cienką warstwę. Jego macierz to kolagen typu I i hydroksyapatyt. Nie ma naczyń, więc żywi się przez dyfuzję z ozębnej, i nie tworzy osteonów z kanałami Haversa. Najgrubszy jest wokół wierzchołka; tam część komórek zostaje zamurowana w jamkach jako cementocyty, z wypustkami w kanalikach skierowanymi przeważnie ku powierzchni.",
        "Bliżej szyjki cement jest zwykle bezkomórkowy, przy wierzchołku komórkowy. Jest trwalszy od kości, ale powoli się przebudowuje: cementocyty regulują stan otaczającej macierzy i reagują na naprężenia obciążanego zęba. Ta różnica w tempie przebudowy pozwala ortodoncie przesuwać zęby: kość ustępuje, a korzeń na ogół pozostaje cały.",
    ],
    [
        "Cztery składniki przyzębia",
        "Cement bez naczyń, najgrubszy u wierzchołka",
        "Cementoblasty tworzą, cementocyty w jamkach",
        "Przebudowa wolniejsza niż w kości",
    ],
    "324–325", la="periodontium; cementum", en="Periodontium and cement",
)

karta(
    "k-zab-ozebna", ["k-zab-ozebna", "k-zab-kosc"],
    "Ozębna i kość zębodołu",
    "Włókna Sharpeya – pęczki kolagenu wbite jednym końcem w cement, drugim w kość – zawieszają ząb w zębodole; ozębna (150–350 µm) ma dużo komórek, naczyń i nerwów.",
    [
        "Więzadło ozębinowe to włóknista tkanka łączna, głównie z kolagenu typu I, o grubych, przeważnie skośnych pęczkach. Inaczej niż zwykłe więzadło ma liczne komórki i gęstą sieć naczyń i zakończeń nerwowych, więc oprócz mocowania odżywia ząb i daje czucie nacisku. Pozwala na minimalny ruch w zębodole i oszczędza kość przy tysiącach zaciśnięć. Jest niemal równej grubości wzdłuż całego korzenia, z wiekiem się zwęża.",
        "Kość wyrostka zębodołowego nie jest zwykłą, dojrzałą kością blaszkowatą: osteoblasty i osteocyty bez końca odnawiają jej macierz. Od strony zęba okrywa ją właśnie ozębna, działająca jak okostna, która po drugiej stronie przechodzi w cement tego samego zęba; cement pomaga kotwiczyć korzeń.",
        "W preparacie (HE lub czerwień syriuszowa) widać gęste włókna i duże naczynia, a w świetle spolaryzowanym kolagen biegnie bez przerwy z kości do więzadła. Kolagen wymienia się tu bardzo szybko, więc przy szkorbucie (bez witaminy C nie ma hydroksylacji proliny i lizyny) zęby zaczynają się chwiać.",
    ],
    [
        "Włókna Sharpeya łączą cement i kość",
        "150–350 µm, z wiekiem węższa",
        "Odżywia, czuje i amortyzuje",
        "Kość zębodołu stale przebudowywana, ozębna jest jej okostną",
        "Niedobór witaminy C rozchwiewa zęby",
    ],
    "321–325", la="ligamentum periodontale; processus alveolaris", en="Periodontal ligament and alveolar process",
)

karta(
    "k-zab-szczelina", ["k-zab-dziaslo", "k-zab-szczelina"],
    "Dziąsło, szczelina i zapalenie przyzębia",
    "Wokół szyjki biegnie szczelina dziąsłowa (do 3 mm), na której dnie nabłonek łączący trzyma się zęba hemidesmosomami; dziąsło od strony ust rogowacieje, od strony zęba nie.",
    [
        "Dziąsło to nabłonek wielowarstwowy płaski na blaszce właściwej, która przechodzi bezpośrednio w okostną wyrostka, stąd jego sztywne przytwierdzenie do szczęk. Wolny brzeg tworzy małą bruzdę. W preparacie zęba po odwapnieniu brzeg ten widać naprzeciw zębiny, bo szkliwo, które tam było, rozpuściło się.",
        "Między szkliwem a dziąsłem leży wąska szczelina obiegająca szyjkę. Jej dno wyściela wyspecjalizowany nabłonek łączący. Ze szkliwem wiąże go zredukowany nabłonek szkliwa (resztka narządu szkliwotwórczego) lub oszkliwie, a komórki kotwiczą w grubej błonie podstawnej wieloma hemidesmosomami. To uszczelka chroniąca głębsze tkanki przed bakteriami płytki. Nabłonek łączący odnawia się bardzo szybko i przepuszcza neutrofile, które patrolują szczelinę.",
        "Gdy higiena zawodzi, zakażenie bakteryjne daje zapalenie dziąseł, a sięgając głębiej – zapalenie przyzębia. Przewlekłe niszczy więzadło i kość, przez co ząb się obluzowuje. Stomatolog wkłada w szczelinę kalibrowaną sondę: pogłębiona „kieszonka” to ważny wskaźnik choroby.",
    ],
    [
        "Od ust rogowacieje, od zęba nie",
        "Szczelina do 3 mm, nabłonek łączący",
        "Gruba błona podstawna i hemidesmosomy",
        "Zapalenie przyzębia obluzowuje zęby",
    ],
    "321–325", la="gingiva; sulcus gingivalis", en="Gingiva and gingival sulcus",
)

karta(
    "k-zab-miazga", ["k-zab-miazga", "k-zab-kanal"],
    "Miazga i kanał korzenia",
    "Miazga to mezenchymalna, luźna tkanka łączna z fibroblastami i komórkami macierzystymi; naczynia i nerwy docierają do niej wyłącznie przez otwór wierzchołkowy i biegnący w korzeniu kanał.",
    [
        "Komora zęba zwęża się w każdym korzeniu w kanał korzenia, który kończy się otworem na wierzchołku. Tą wąską drogą wchodzą i wychodzą naczynia krwionośne i chłonne oraz włókna nerwowe – innego zaopatrzenia miazga nie ma.",
        "Jej budowa przypomina tkankę zarodka: obfita istota podstawowa, cienkie włókna kolagenowe, fibroblasty i mezenchymalne komórki macierzyste. Jest bardzo bogato unaczyniona i unerwiona. Od zębiny do środka widać kolejno: rząd odontoblastów, ubogokomórkową strefę Weila, strefę bogatą w komórki i rdzeń. Pod odontoblastami włókna nerwowe tworzą splot Raschkowa.",
        "Miazga siedzi w sztywnym pudełku z zębiny. Kiedy ulega zapaleniu (pulpitis), obrzęk nie ma gdzie się rozrosnąć, uciska naczynia przy otworze wierzchołkowym i może doprowadzić do martwicy; ból jest silny i pulsujący. Leczenie kanałowe usuwa zniszczoną miazgę i szczelnie wypełnia kanał, więc ząb traci czucie i odżywienie, ale zostaje w łuku.",
    ],
    [
        "Komora, kanał, otwór wierzchołkowy",
        "Dużo istoty podstawowej, cienki kolagen",
        "Komórki macierzyste, bogate naczynia i nerwy",
        "Zapalenie w zamkniętej komorze grozi martwicą",
    ],
    "320–321", la="pulpa dentis; canalis radicis dentis", en="Dental pulp and root canal",
)

karta(
    "k-zab-odontoblasty", ["k-zab-odontoblasty"],
    "Odontoblasty na całe życie",
    "Odontoblasty to rząd wysokich, spolaryzowanych komórek z czaszkowej części grzebienia nerwowego, wyściełających komorę zęba; przez całe życie dokładają prezębinę, a po uszkodzeniu są pobudzane do naprawy.",
    [
        "Różnicują się w mezenchymie rozwijającej się miazgi pod wpływem sygnałów z nabłonka narządu szkliwotwórczego. Jądro leży na biegunie od strony miazgi, a ponad nim rozbudowana szorstka siateczka i aparat Golgiego, przez co cytoplazma jest zasadochłonna. Połączone złączami tworzą warstwę przypominającą nabłonek, ale pozbawioną błony podstawnej.",
        "Wyspecjalizowane w syntezie kolagenu i glikozaminoglikanów, wydzielają je wyłącznie od strony zębiny. Po zakończeniu budowy zęba nie znikają: zostają w miazdze na zawsze, a ich wypustki w kanalikach wytwarzają czynniki, dzięki którym zębina pozostaje żywa. U dorosłego macierz wciąż narasta, więc komora z wiekiem maleje; próchnica czy uraz dodatkowo pobudzają komórki do tworzenia zębiny naprawczej.",
        "W preparacie, np. w barwieniu trójbarwnym Mallory’ego, to pojedynczy szereg smukłych komórek o jądrach przy miazdze, przylegający do jasnego pasa świeżej macierzy. Gdy obumrą, zębina traci zdolność obrony i regeneracji.",
    ],
    [
        "Pochodzą z grzebienia nerwowego",
        "Warstwa bez błony podstawnej",
        "Kolagen i GAG tylko od szczytu",
        "Zębina naprawcza po uszkodzeniu",
    ],
    "321–324", la="odontoblasti", en="~Odontoblasts",
)

karta(
    "k-zab-zebina", ["k-zab-zebina", "k-zab-prezebina"],
    "Prezębina i mineralizacja zębiny",
    "Zębina, twardsza od kości, w 70% składa się z hydroksyapatytu, a w macierzy ma kolagen typu I i proteoglikany; świeża prezębina wapnieje mniej więcej po dobie.",
    [
        "Organiczne składniki dostarczają odontoblasty przez szczytowe części i wypustki. Pierwsza powstaje miękka, niezmineralizowana prezębina tuż przy komórkach. Mniej więcej dzień po wydzieleniu osadzają się w niej kryształy hydroksyapatytu; pomagają pęcherzyki macierzy uwalniane przez komórki, tak jak w osteoidzie przy kostnieniu. Inaczej niż osteoblasty, odontoblasty nie dają się zamurować: cofają się przed narastającą macierzą, zostawiając w niej tylko wypustkę.",
        "W rutynowym barwieniu włókien kolagenu w tej fazie nie widać, a uwapniona macierz robi się wyraźnie kwasochłonna i barwi się inaczej niż prezębina. W mikroskopie elektronowym widać front mineralizacji – ostrą granicę obu stref. Fosfoproteiny kodowane przez gen DSPP ułatwiają zarodkowanie kryształów; jego mutacje dają wrodzony defekt zębiny (dentinogenesis imperfecta).",
        "Zębina przyrasta rytmicznie, co zostawia delikatne linie przyrostowe von Ebnera. Przy niedoborze witaminy D lub innym zaburzeniu wapnienia pozostają niezwapniałe wyspy (zębina międzykulista). Twardością leży między kością a szkliwem, dlatego sprężyście podpiera kruchą okrywę korony.",
    ],
    [
        "70% hydroksyapatytu, kolagen typu I",
        "Prezębina wapnieje po ok. dobie",
        "Uczestniczą pęcherzyki macierzy",
        "Front mineralizacji widoczny w TEM",
    ],
    "321–323", la="dentinum; praedentinum", en="~Dentine and predentin",
)

karta(
    "k-zab-wypustki", ["k-zab-wypustki"],
    "Kanaliki zębinowe i włókna Tomesa",
    "Każdy odontoblast wysyła długą wypustkę (włókno Tomesa) do kanalika biegnącego przez całą grubość zębiny; wypustka zawiera mikrotubule i pęcherzyki wydzielnicze, a w kanaliku otacza ją płyn.",
    [
        "Gdy startuje wydzielanie prezębiny, ze szczytu komórki wyrasta wypustka, którą nowa macierz obudowuje w rurkę. W miarę grubienia zębiny wypustka się wydłuża, a kanaliki ciągną się nieprzerwanie od miazgi aż ku szkliwu. Po drodze odchodzą od niej delikatne gałązki do bocznych odnóg kanalika. Wypustki są potrzebne, by macierz zachowała dobry stan.",
        "Na przekroju w mikroskopie elektronowym wypustka leży w wypełnionej płynem przestrzeni. Ścianę kanalika wyściela zębina okołokanalikowa, silniej zmineralizowana niż zębina między kanalikami. Z wiekiem i po drażnieniu minerał może zatkać światło kanalików (zębina sklerotyczna, przezroczysta na szlifie).",
        "Do obejrzenia służą sole srebra: czernią rozgałęzienia wypustek przy granicy ze szkliwem i boczne pędy w drobnych kanalikach bliżej komórki. Barwienie jąder pokazuje, z którego odontoblastu wyrasta dana wypustka. Kanaliki to też otwarta droga, którą bakterie próchnicy mogą wędrować w stronę miazgi.",
    ],
    [
        "Jedna wypustka na komórkę, kanalik przez całą zębinę",
        "Mikrotubule, pęcherzyki, płyn wokół",
        "Boczne gałązki utrzymują macierz",
        "Sole srebra barwią wypustki",
    ],
    "321–323", la="canaliculi dentales", en="~Dentinal tubules",
)

karta(
    "k-zab-czucie", ["k-zab-czucie"],
    "Ból zęba: płyn w kanalikach",
    "Zimno, ciepło i kwas mogą poruszyć płyn w kanaliku i pobudzić bezmielinowe włókna wsuwające się z miazgi obok wypustek odontoblastów; odbierasz to zawsze jako ból.",
    [
        "Miazga jest bardzo gęsto unerwiona. Cienkie włókna bez osłonki mielinowej wnikają do kanalików wzdłuż wypustek, ale tylko w ich odcinku bliskim komorze. Na zdjęciu elektronowym przy prezębinie wypustkę i włókno nerwowe widać tuż obok siebie.",
        "Bodziec termiczny lub niskie pH działa na płyn w kanaliku, a jego przemieszczanie drażni zakończenia – to teoria hydrodynamiczna. Dzięki temu bardzo różne bodźce dają to samo wrażenie. Czy same odontoblasty też działają jak receptory, pozostaje sprawą badaną. Ostry, natychmiastowy ból przewodzą włókna Aδ, które w miazdze mają cienką mielinę, a tępy i rozlany włókna C.",
        "Nadwrażliwość pojawia się, gdy ujścia kanalików zostają odsłonięte: przy starciu szkliwa, cofnięciu dziąsła lub kwaśnej erozji. Pasty i lakiery działają dwojako: zatykają kanaliki (np. związki strontu czy fluoru) albo jonami potasu wyciszają pobudliwość włókien. Lek znieczulający działa inaczej: blokuje kanały sodowe i zatrzymuje przewodzenie w nerwie.",
    ],
    [
        "Włókna wzdłuż wypustek blisko komory",
        "Ruch płynu w kanaliku to bodziec",
        "Zimno, ciepło, kwas = ból",
        "Leczenie: zatkać kanaliki lub uspokoić nerw",
    ],
    "321–323",
)

# ---------------------------------------------------------------- gardło

karta(
    "k-gardlo-migdalek-jezykowy", ["k-gardlo-migdalek-jezykowy", "k-gardlo-zapalenie"],
    "Migdałek językowy i angina paciorkowcowa",
    "Za bruzdą V na korzeniu języka leżą duże migdałki językowe: grudki chłonne z płytkimi kryptami. Zapalenie migdałków i gardła często wywołuje Streptococcus pyogenes, paciorkowiec rozkładający krwinki czerwone (beta-hemolizujący).",
    [
        "Tylna jedna trzecia języka nie ma brodawek; zajmują ją grudki chłonne oddzielone od części brodawkowanej bruzdą graniczną. Pod mikroskopem widać jasne ośrodki rozmnażania (limfocyty B) otoczone ciemniejszym pasem limfocytów, a na nich nabłonek wielowarstwowy płaski bez warstwy rogowej, zagłębiający się w krótkie krypty.",
        "Na dno tych krypt uchodzą gruczoły śluzowe i je przepłukują, dlatego migdałek językowy choruje rzadziej niż podniebienny, którego głębokie, rozgałęzione krypty zatrzymują resztki i bakterie. Migdałek językowy należy do tkanki limfatycznej błon śluzowych i pobiera antygeny wprost z jamy ustnej. Razem z migdałkami podniebiennymi, gardłowym i trąbkowymi tworzy pierścień chłonny Waldeyera na wejściu do dróg pokarmowych i oddechowych.",
        "Paciorkowiec ropny daje nagły ból gardła, gorączkę i naloty. Groźne są późne powikłania: gorączka reumatyczna (przeciwciała przeciw bakteryjnemu białku M atakują też serce i stawy) i kłębuszkowe zapalenie nerek. Dlatego anginę bakteryjną leczy się penicyliną, która zapobiega przede wszystkim gorączce reumatycznej.",
    ],
    [
        "Korzeń języka: grudki chłonne zamiast brodawek",
        "Płytkie krypty płukane śluzem",
        "Pierścień Waldeyera",
        "S. pyogenes: powikłania w sercu i nerkach",
    ],
    "318, 321", la="tonsilla lingualis", en="Lingual tonsil",
)

karta(
    "k-gardlo-sluzowka", ["k-gardlo-sluzowka"],
    "Ściana gardła pod mikroskopem",
    "Ustna i krtaniowa część gardła mają nabłonek wielowarstwowy płaski nierogowaciejący; zamiast blaszki mięśniowej jest warstwa włókien sprężystych, a mięśnie poprzecznie prążkowane leżą „odwrotnie” niż w jelicie.",
    [
        "Śluzówka tam, gdzie przechodzi kęs, jest wyściełająca: miękka, stale zwilżana przez małe gruczoły ślinowe i pokryta nabłonkiem bez warstwy rogowej. Nosogardło wygląda inaczej – ma nabłonek oddechowy (wielorzędowy walcowaty z rzęskami i komórkami kubkowymi), bo płynie tamtędy tylko powietrze.",
        "Dwie cechy pozwalają odróżnić ścianę gardła od przełyku. Po pierwsze, brakuje blaszki mięśniowej błony śluzowej; jej miejsce zajmuje gęsta błona sprężysta, dzięki której ściana rozciąga się i wraca. Po drugie, mięśnie szkieletowe mają układ odwrócony: wewnątrz biegną włókna podłużne, unoszące gardło, a na zewnątrz zwieracze okrężne, które kolejno ściskają kęs w dół.",
        "Na zewnątrz leży przydanka łącząca gardło z sąsiednimi strukturami. Rozpoznając preparat, szukaj grubego płaskiego nabłonka, pasa sprężystych włókien, grup gruczołów i od razu włókien prążkowanych. Jama ustna, gardło i przełyk mają podobne pokrycie, bo wszystkie znoszą tarcie kęsa, więc odcinki te różnicuje dopiero to, co leży głębiej.",
    ],
    [
        "Nabłonek płaski nierogowaciejący, nosogardło oddechowy",
        "Błona sprężysta zamiast blaszki mięśniowej",
        "Mięśnie: podłużne w środku, okrężne na zewnątrz",
        "Zewnątrz przydanka",
    ],
    "317", la="tunica mucosa pharyngis", en="Mucosa of pharynx",
)

# ---------------------------------------------------------------- przełyk: ogólny plan ściany

karta(
    "k-ogol-warstwy", ["k-ogol-warstwy", "k-ogol-przydanka"],
    "Cztery warstwy ściany i przydanka",
    "Od światła: błona śluzowa, podśluzowa, mięśniowa i surowicza. Przełyk, zrośnięty w klatce piersiowej z sąsiednimi narządami, zamiast surowiczej ma grubą przydankę, czyli tkankę łączną przechodzącą w otoczenie.",
    [
        "Cały przewód to cewa o świetle raz szerszym, raz węższym, zbudowana według jednego planu z czterech warstw. Książkowo widać go w jelicie cienkim: śluzówka, podśluzowa z gruczołami i splotem nerwowym, mięśnie okrężne, mięśnie podłużne i na wierzchu surowicza.",
        "Przydanka to tkanka łączna bez nabłonka surowiczego i bez ostrej granicy. Przełyk nie wisi swobodnie, tylko jest połączony z tchawicą, aortą i kręgosłupem, więc właśnie ona go tam unieruchamia. Błona surowicza daje natomiast gładką, śliską powierzchnię, dzięki której żołądek i jelita mogą się przemieszczać; ma ją także króciutki brzuszny koniec przełyku.",
        "Różnica ma skutki kliniczne. Bez surowiczej rak przełyku łatwo wrasta w sąsiednie narządy, a szwy chirurgiczne w klatce piersiowej trzymają gorzej i częściej przeciekają. Przy rozpoznawaniu preparatu najpierw policz warstwy, a potem sprawdź, czym kończy się ściana od zewnątrz: gładkim mezotelium czy włóknami wtapiającymi się w otoczenie.",
    ],
    [
        "Śluzowa, podśluzowa, mięśniowa, surowicza",
        "Światło zmienne, plan stały",
        "Przełyk: przydanka; brzuch: surowicza",
        "Brak surowiczej sprzyja naciekaniu raka",
    ],
    "314–316", la="tunicae; tunica adventitia oesophagi", en="~Layers of alimentary canal",
    tab=[["Cecha", "Przydanka", "Surowicza"],
         ["Mezotelium", "brak", "jest"],
         ["Granica z otoczeniem", "zatarta", "gładka, wolna powierzchnia"],
         ["Przykład", "przełyk w klatce piersiowej", "żołądek, jelito cienkie"]],
)

karta(
    "k-ogol-sluzowka", ["k-ogol-sluzowka", "k-ogol-podsluzowka"],
    "Śluzówka i podśluzówka: granica",
    "Śluzówka to nabłonek, blaszka właściwa i cienka blaszka mięśniowa z mięśni gładkich; za nią zaczyna się podśluzowa z gęstszą tkanką łączną, większymi naczyniami i splotem Meissnera.",
    [
        "Na wierzchu błony śluzowej (w skrócie śluzówki) jest nabłonek, którego typ zmienia się z odcinkiem. Pod nim leży blaszka właściwa: tkanka łączna luźna z mnóstwem naczyń krwionośnych i chłonnych, limfocytami i miocytami gładkimi, często z drobnymi gruczołami. Najgłębiej biegnie blaszka mięśniowa – cienka warstwa mięśni gładkich. Oddziela śluzówkę od tego, co pod nią, i pozwala jej miejscami ruszać się niezależnie od grubej mięśniówki, np. mieszać treść przy samej powierzchni.",
        "Błona podśluzowa ma grubsze włókna i szersze naczynia krwionośne i chłonne. Leży w niej splot należący do unerwienia autonomicznego, a niekiedy także gruczoły i obfita tkanka chłonna. Dzięki tej warstwie śluzówka może przesuwać się względem mięśniówki i układać w fałdy.",
        "Klucz egzaminacyjny: od przełyku po odbyt gruczoły w podśluzowej mają tylko przełyk (śluzowe) i dwunastnica (Brunnera). W raku jelita grubego dopiero przekroczenie blaszki mięśniowej czyni guz naciekającym, bo pod nią zaczynają się liczne naczynia chłonne, którymi może dać przerzuty.",
    ],
    [
        "Śluzówka: nabłonek, blaszka właściwa, blaszka mięśniowa",
        "Podśluzowa: gęstsza, splot Meissnera",
        "Gruczoły podśluzowe: przełyk i dwunastnica",
        "Blaszka mięśniowa porusza samą śluzówkę",
    ],
    "314", la="tunica mucosa; tela submucosa", en="Mucosa and submucosa",
)

karta(
    "k-ogol-miesniowka", ["k-ogol-miesniowka"],
    "Błona mięśniowa i jej wyjątki",
    "Gruba mięśniówka to miocyty gładkie w co najmniej dwóch warstwach: wewnętrznej okrężnej i zewnętrznej podłużnej; między nimi leżą tkanka łączna z naczyniami i splot nerwowy Auerbacha.",
    [
        "Skurcz włókien okrężnych zwęża światło, skurcz podłużnych skraca odcinek. Na przekroju poprzecznym jelita w warstwie wewnętrznej widać komórki wzdłuż, z pałeczkowatymi jądrami, a w zewnętrznej w poprzek, jako drobne krążki – stąd od razu wiadomo, jak cięto preparat. Miocyty łączą złącza szczelinowe (neksusy), więc pobudzenie przechodzi z komórki na komórkę i mięsień pracuje jak jedna całość. Pasmo łącznotkankowe między warstwami prowadzi naczynia krwionośne i chłonne oraz zwoje nerwowe.",
        "Daje to dwa rodzaje ruchu: perystaltyka to wędrująca fala, która przesuwa treść w stronę odbytu, a segmentacja to miejscowe zaciskanie warstwy okrężnej, które tnie zawartość i miesza ją z sokami bez przesuwania dalej. O wyborze decydują sygnały nerwowe i hormonalne.",
        "Warto znać odstępstwa. Żołądek ma dodatkową, najbardziej wewnętrzną warstwę skośną. W okrężnicy włókna podłużne zbierają się w trzy taśmy. Górna część przełyku ma mięśnie szkieletowe. Miejscowe zgrubienia warstwy okrężnej tworzą zwieracze: dolny przełyku, odźwiernik, krętniczo-kątniczy i wewnętrzny odbytu.",
    ],
    [
        "Okrężna wewnątrz, podłużna na zewnątrz",
        "Między nimi naczynia i splot Auerbacha",
        "Żołądek trzy warstwy, okrężnica taśmy",
        "Zwieracz to zgrubiała warstwa okrężna",
    ],
    "314–315", la="tunica muscularis", en="Muscular layer",
)

karta(
    "k-ogol-uklad-jelitowy", ["k-ogol-uklad-jelitowy"],
    "Sploty Auerbacha i Meissnera",
    "Splot Auerbacha steruje ruchami, splot Meissnera głównie wydzielaniem i przepływem krwi; razem tworzą jelitowy układ nerwowy, który potrafi wywołać perystaltykę nawet bez poleceń płynących z mózgu.",
    [
        "Zwoje między warstwami mięśni to skupiska ogromnej liczby neuronów autonomicznych razem z włóknami przed- i zazwojowymi. One wywołują i zgrywają skurcze mieszające i pchające treść. W preparacie szukaj dużych komórek z jasnym jądrem i wyraźnym jąderkiem, otoczonych drobnym glejem. Zwoje podśluzowe są mniejsze i wysyłają włókna do gruczołów, naczyń i blaszki mięśniowej śluzówki.",
        "Odruch perystaltyczny: rozciągnięcie ściany przez kęs pobudza neurony splotu, które powyżej niego kurczą mięsień okrężny (acetylocholina, substancja P), a poniżej go rozluźniają (tlenek azotu, VIP), więc treść przesuwa się w jedną stronę. Rytm narzucają komórki śródmiąższowe Cajala, rozrusznik z receptorem c-Kit; z ich linii wywodzą się guzy GIST. Nerw błędny przyspiesza pracę, współczulny ją hamuje.",
        "Tak bogate unerwienie autonomiczne wyjaśnia, czemu stres i silne emocje odzywają się „w brzuchu”: bólem, nudnościami czy biegunką. Układ ten liczy setki milionów komórek nerwowych.",
    ],
    [
        "Auerbach: motoryka; Meissner: wydzielanie",
        "Powyżej kęsa skurcz, poniżej rozkurcz",
        "Komórki Cajala to rozrusznik",
        "Stres daje objawy jelitowe",
    ],
    "315, 317", la="plexus entericus", en="~Enteric nervous system",
)

# ---------------------------------------------------------------- jelita

karta(
    "k-ogol-surowicza", ["k-ogol-surowicza", "k-ogol-krezka"],
    "Błona surowicza i krezka",
    "Surowicza to luźna tkanka łączna z naczyniami i tłuszczem pokryta mezotelium – jednowarstwowym płaskim nabłonkiem z mezodermy; przechodzi w krezkę, duży fałd, na którym wiszą jelita.",
    [
        "W brzuchu jest to najbardziej zewnętrzna powłoka przewodu. Cienka warstwa luźnej tkanki łącznej niesie obfite naczynia krwionośne, chłonne i adipocyty. Nabłonek na wierzchu ma krótkie mikrokosmki i wydziela odrobinę śliskiego płynu, dzięki któremu pętle przesuwają się bez tarcia.",
        "Na jelicie cienkim i częściowo grubym surowicza ciągnie się dalej jako krezka: duży fałd tłuszczowy okryty mezotelium z obu stron. Zawiesza jelita i mocuje je do tylnej ściany brzucha, gdzie przechodzi w otrzewną ścienną, czyli wyściółkę ścian jamy brzusznej. Biegną w niej nerwy, naczynia i węzły chłonne, dlatego chirurg wycinając guz jelita, usuwa też klin krezki z węzłami. Żołądek dla porównania wisi na więzadłach.",
        "Uszkodzone mezotelium (po operacji czy zapaleniu otrzewnej) pokrywa się włóknikiem, który może się zorganizować w zrosty – częstą przyczynę niedrożności. Z tych komórek wywodzi się też międzybłoniak, nowotwór związany z azbestem.",
    ],
    [
        "Tkanka łączna luźna plus mezotelium",
        "Krezka niesie nerwy, naczynia i węzły",
        "Przechodzi w otrzewną ścienną",
        "Uszkodzenie daje zrosty",
    ],
    "315–316", la="tunica serosa; mesenterium", en="Serosa and mesentery",
)

karta(
    "k-ogol-malt", ["k-ogol-malt", "k-ogol-iga"],
    "MALT i wydzielnicze IgA",
    "Plazmocyty blaszki właściwej wytwarzają IgA; komórka nabłonka przechwytuje przeciwciało, przenosi je przez swoją cytoplazmę (transcytoza) i oddaje do światła z komponentą sekrecyjną, która chroni je przed strawieniem.",
    [
        "Śluzówka i podśluzowa mają własną straż: liczne komórki odpornościowe i grudki chłonne, razem MALT, czyli tkankę limfatyczną błon śluzowych (rozdz. 14). Przewód mieści zwykle tysiące rodzajów drobnoustrojów – korzystną florę, ale też możliwe patogeny z jedzenia i napojów – a od wnętrza ciała dzieli je tylko cienka wyściółka. Dlatego układ odpornościowy śluzówki jest jej głównym wzmocnieniem.",
        "Tuż pod nabłonkiem jest mnóstwo makrofagów i limfocytów. Część limfocytów B przekształca się w plazmocyty, które rozpoznasz po mimośrodowym jądrze z chromatyną jak szprychy koła i zasadochłonnej cytoplazmie z jasną plamą Golgiego. Wypuszczają IgA w postaci dimeru spiętego łańcuchem J.",
        "Dimer łapie receptor polimerycznych immunoglobulin (pIgR), białko wytwarzane przez samą komórkę nabłonka i wystawione na jej błonie podstawno-bocznej. Pęcherzyk przenosi parę do szczytu, gdzie receptor zostaje przecięty, a jego fragment, komponenta sekrecyjna, zostaje przy przeciwciele. Taki kompleks opiera się enzymom trawiennym i unieszkodliwia określone wirusy i bakterie, zanim dotkną nabłonka, bez rozniecania zapalenia.",
    ],
    [
        "MALT: komórki i grudki w śluzówce i podśluzowej",
        "Dimer IgA z łańcuchem J z plazmocytów",
        "pIgR, transcytoza, komponenta sekrecyjna",
        "Odporny na enzymy trawienne",
    ],
    "316", en="~MALT and secretory IgA",
)

karta(
    "k-ogol-hirschsprung", ["k-ogol-hirschsprung"],
    "Bezzwojowe jelito: Hirschsprung i Chagas",
    "W chorobie Hirschsprunga brakuje zwojów w końcowym jelicie grubym, a w chorobie Chagasa niszczy je pasożyt; chory odcinek nie przepuszcza fali i jelito powyżej się rozdyma.",
    [
        "Fala perystaltyczna wymaga działających splotów. Gdy ich nie ma albo są ciężko uszkodzone, odcinek nie rozluźnia się przed treścią, która zalega, a ściana przed przeszkodą poszerza się. To nie mięsień zawodzi, lecz brak rozkazów.",
        "Choroba Hirschsprunga to wrodzone, uwarunkowane genetycznie zaburzenie unerwienia jelita grubego (często mutacje genu RET): komórki grzebienia nerwowego nie dotarły do jego końca. Zwykle chory jest odcinek odbytniczo-esiczy, stale skurczony, a okrężnica nad nim olbrzymia. Noworodek nie oddaje smółki w ciągu dwóch dób. Biopsja odbytnicy pokazuje brak komórek zwojowych, zgrubiałe pnie nerwowe i dużo acetylocholinoesterazy; bezzwojowy fragment się wycina.",
        "Choroba Chagasa (trypanosomoza amerykańska) to zakażenie pasożytem Trypanosoma cruzi, przenoszonym przez pluskwiaki ssące krew: pasożyt z ich odchodów zostaje wtarty w ranę lub spojówkę. Choroba szerzy się głównie w Ameryce Łacińskiej. Po latach zanik zwojów daje olbrzymi przełyk i okrężnicę, a często też uszkodzenie serca.",
    ],
    [
        "Brak splotów: poszerzenie powyżej uszkodzenia",
        "Hirschsprung: wrodzony, gen RET, zalega smółka",
        "Biopsja: brak komórek zwojowych",
        "Chagas: Trypanosoma cruzi",
    ],
    "317", en="~Hirschsprung and Chagas disease",
)
