# -*- coding: utf-8 -*-
"""KARTY2-E: scala karty Junqueiry czesci E (slinianki). Uruchom: python3 tresc2_E_gen.py"""
import json
import os

GRA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STARE = json.load(open(os.path.join(GRA, 'tresc', 'karty16_E.json'), encoding='utf-8'))
LISTA = json.load(open(os.path.join(GRA, 'tresc', 'lista16_E.json'), encoding='utf-8'))
S = {c['id']: c for c in STARE}

NOWE = {}


def K(ident, zast, t, la, en, kr, wi, punkty, str_, tab=None, klin=None):
    ident = 'k-16-' + ident
    NOWE[ident] = dict(zast=['k-16-' + z for z in zast], t=t, la=la, en=en, kr=kr,
                       wi='\n\n'.join(wi), punkty=punkty, tab=tab, klin=klin, str=str_)


# --- przewod przyuszniczy ---
K('narzady-towarzyszace', ['narzady-towarzyszace'],
  'Czterech pomocników poza rurą',
  'glandulae salivariae; pancreas; hepar; vesica biliaris',
  'Accessory organs of the digestive system',
  'Przewodowi pokarmowemu pomagają duże ślinianki, trzustka, wątroba i pęcherzyk żółciowy. Nie leżą na trasie kęsa, ale bez ich wydzielin trudno go przesunąć i strawić. Każdy pomocnik ma własną specjalność.',
  ['Poza rurą, którą wędrujesz, pracują jej dostawcy. Ślinianki dają kęsom i śluzówce wilgoć oraz poślizg, a przy okazji otwierają trawienie.',
   'Trzustka ma dwa etaty. Do jelita cienkiego posyła enzymy rozkładające pokarm, a do krwi hormony, dzięki którym organizm umie gospodarować tym, co już wchłonął.',
   'Wątroba produkuje żółć. Bez jej składników tłuszcze trawią się i wchłaniają bardzo słabo. Żółć nie musi płynąć do jelita od razu: pęcherzyk żółciowy trzyma ją w zapasie i zagęszcza do chwili, gdy będzie potrzebna.',
   'To tylko drobny wycinek zajęć wątroby. Odgrywa ona główną rolę w gospodarce cukrami i białkami, rozbraja wiele trucizn i leków, a do tego wytwarza lwią część białek osocza, także te potrzebne do krzepnięcia krwi. Dlatego jej choroby odzywają się w całym ciele. Stąd najbliżej masz do pierwszego z pomocników, czyli do ślinianki.'],
  ['ślinianki: wilgoć, poślizg, początek trawienia',
   'trzustka: enzymy do jelita cienkiego, hormony do krwi',
   'wątroba robi żółć, pęcherzyk ją magazynuje i zagęszcza',
   'wątroba: cukry, białka, odtruwanie, białka osocza'],
  '351',
  tab=[['Narząd', 'Co daje'], ['ślinianki', 'ślinę: poślizg i pierwsze enzymy'],
       ['trzustka', 'enzymy trawienne i hormony'], ['wątroba', 'żółć i białka osocza'],
       ['pęcherzyk żółciowy', 'zagęszczony zapas żółci']])

K('slina-czynnosc', ['slina-czynnosc'],
  'Po co ślina? Poślizg, trawienie, obrona, bufor',
  'saliva',
  'Functions of saliva',
  'Ślina zwilża kęs i śluzówkę, zaczyna trawić węglowodany i tłuszcze, broni przed drobnoustrojami i jako bufor trzyma pH w granicach 6,5–6,9. Wytwarzają ją gruczoły zewnątrzwydzielnicze.',
  ['Strumień, pod który idziesz, powstaje w gruczołach egzokrynnych, czyli takich, które oddają swój produkt przewodem na powierzchnię (tu: do jamy ustnej), a nie do krwi. Ma trzy główne role: trawienną, smarującą i ochronną.',
   'Poślizg: zwilżony kęs daje się uformować i przełknąć bez drapania, a śluzówka nie wysycha. Trawienie: amylaza zabiera się za węglowodany, a lipaza za lipidy, zanim cokolwiek dotrze do żołądka.',
   'Obrona: w ślinie krążą czynniki odporności nieswoistej, czyli działające szeroko, bez celowania w jednego konkretnego przeciwnika. Najważniejsze przykłady to lizozym i laktoferyna.',
   'Kwasowość: prawidłowy odczyn leży tuż poniżej obojętnego, a ślina potrafi łagodzić jego wahania, chroniąc w ten sposób wnętrze ust. U części gatunków ma jeszcze jedno zajęcie: parując, odbiera ciepło i chłodzi organizm. Tak ratuje się przed upałem na przykład zziajany pies z wywieszonym językiem.'],
  ['zwilża i daje poślizg',
   'amylaza: węglowodany; lipaza: lipidy',
   'lizozym i laktoferyna: obrona nieswoista',
   'pH 6,5–6,9, działa jak bufor',
   'u niektórych zwierząt chłodzi przez parowanie'],
  '351')

K('glowne-gruczoly-slinowe', ['glowne-gruczoly-slinowe', 'nablonek-ujscia'],
  'Trzy pary ślinianek i ich ujścia do ust',
  'glandulae salivariae majores; epithelium stratificatum squamosum noncornificatum',
  'Major salivary glands and their duct openings',
  'Trzy pary dużych ślinianek (przyuszne, podszczękowe, podjęzykowe) dają ok. 90% śliny, drobne gruczoły ok. 10%. Główne przewody tuż przed ujściem wyściela nabłonek wielowarstwowy płaski nierogowaciejący.',
  ['Duże ślinianki leżą parami po obu stronach głowy. Największa jest przyuszna, przy uchu i na policzku, potem podszczękowa (inaczej podżuchwowa), a najmniejsza z trójki to podjęzykowa. Razem z drobnymi gruczołami ukrytymi w śluzówce wytwarzają w ciągu doby od 0,75 do 1,5 litra śliny.',
   'Od przyusznicy biegnie pojedynczy przewód: przekracza mięsień żwacz i kieruje się do policzka. Przewód podszczękowy oraz kilka przewodów podjęzykowych otwiera się na dnie jamy ustnej. To dno podpiera mięsień żuchwowo-gnykowy: podjęzykowa spoczywa nad nim, a podszczękowa za jego tylną krawędzią i niżej.',
   'Na ostatnim odcinku każdy główny przewód upodabnia wyściółkę do śluzówki, do której wpada. Komórki układają się w wiele pięter, przy powierzchni są spłaszczone i nie rogowacieją. Taka posadzka dobrze znosi tarcie, a pozostaje żywa i wilgotna. Idąc pod prąd, zobaczysz, jak zmienia się w zupełnie inne nabłonki.'],
  ['3 pary: przyuszne, podszczękowe, podjęzykowe',
   'duże ok. 90%, drobne ok. 10% śliny',
   '0,75–1,5 l śliny na dobę',
   'przyuszna do policzka, dwie pozostałe na dno jamy ustnej',
   'przed ujściem: wielowarstwowy płaski bez rogowacenia'],
  '351–352, 354',
  tab=[['Ślinianka', 'Położenie', 'Ujście'],
       ['przyuszna', 'przy uchu, na policzku', 'policzek (przewód po żwaczu)'],
       ['podszczękowa', 'za i pod mięśniem żuchwowo-gnykowym', 'dno jamy ustnej'],
       ['podjęzykowa', 'nad tym mięśniem', 'dno jamy ustnej, kilka przewodów']])

# --- przewod miedzyplacikowy ---
K('torebka-slinianek', ['torebka-slinianek'],
  'Torebka, przegrody i płaciki',
  'capsula; septa; lobuli',
  'Capsule, septa and lobules',
  'Każdą dużą śliniankę otula torebka łącznotkankowa, a odchodzące od niej przegrody dzielą narząd na płaciki. W płacikach siedzą jednostki wydzielnicze i rozgałęzione drzewko przewodów.',
  ['Duża ślinianka nie jest jednolitą bryłą. Z zewnątrz okrywa ją torebka z włóknistej tkanki, a od niej w głąb biegną przegrody, które rozcinają gruczoł na małe kwartały, czyli płaciki. Stoisz teraz w takim przejściu między sąsiednimi kwartałami.',
   'Warto odróżniać dwie części. Miąższ to ta, która pracuje: grupki komórek wytwarzających ślinę oraz przewody rozgałęziające się jak korona drzewa. Zrąb to rusztowanie z tkanki łącznej, czyli torebka i przegrody. Podtrzymuje on miąższ i prowadzi ku niemu zaopatrzenie.',
   'Gruczoł, którego przewód tak się dzieli, nazywamy złożonym. Na preparacie zacznij właśnie od przegród: jasne pasma od razu wyznaczają granice płacików. W nich leżą grubsze przewody, a w środku płacika same drobne. Przyda ci się też kontrast na później: maleńkie gruczoły rozsiane w śluzówce ust takiego opakowania nie mają.'],
  ['torebka, od niej przegrody, między nimi płaciki',
   'miąższ: jednostki wydzielnicze i przewody',
   'zrąb: tkanka łączna',
   'gruczoł złożony: rozgałęzione przewody'],
  '351, 354')

K('przewody-slinianek', ['przewody-slinianek', 'nablonek-przewodow'],
  'Drzewo przewodów i jego pstry nabłonek',
  'ductus interlobulares; ductus excretorii',
  'Interlobular ducts and their varied epithelium',
  'Przewody z płacików łączą się w międzypłacikowe, coraz szersze i o grubszej ścianie. Wyściela je osobliwa mieszanka: nabłonki jednowarstwowe, wielowarstwowe i wielorzędowy, ułożone bez widocznego porządku, niczym patchwork.',
  ['Piętra od pęcherzyka do ust idą tak: wstawka, przewód prążkowany, międzypłacikowy, potem płatowe (najpierw w obrębie płata, dalej między płatami) i wreszcie końcowy przewód główny. Każdy kolejny poziom jest szerszy, a łącznotkankowy płaszcz wokół niego grubszy.',
   'Od przewodów międzypłacikowych w górę wyściółka traci jednolitość. Obok siebie trafiają się łaty nabłonka jednowarstwowego sześciennego i walcowatego, wielowarstwowego w obu tych odmianach oraz wielorzędowego. Taka pstrokacizna jest rzadka i dzięki temu łatwo ją zapamiętać.',
   'Prawdopodobne wyjaśnienie: mieszkają tu fachowcy od różnych robót. Jedni pompują jony z powrotem do tkanki, inni wypuszczają mucyny i białka, są też komórki enteroendokrynne wytwarzające hormony oraz przypodstawne komórki macierzyste, czyli rezerwa do odnowy. Cały ten zestaw specjalistów spotyka się już w drobnych, gęsto rozgałęzionych przewodach o małej średnicy.'],
  ['wstawka, prążkowany, międzypłacikowy, płatowe, główny',
   'bliżej ust: szerzej i grubsza tkanka łączna',
   'nabłonki wielu typów bez wzoru',
   'komórki wchłaniające jony, śluzowe, enteroendokrynne, macierzyste'],
  '353–354, 371')

# --- przewod prazkowany ---
K('przewody-prazkowane', ['przewody-prazkowane', 'resorpcja-sodu', 'slina-modyfikacja'],
  'Przewód prążkowany poprawia ślinę',
  'ductus striatus; saliva primaria',
  'Striated duct and modification of primary saliva',
  'Kilka wstawek łączy się w przewód prążkowany o walcowatych komórkach. Zabiera on ze śliny pierwotnej dużo sodu i chlorków, a dorzuca niektóre czynniki wzrostu i enzymy.',
  ['Schodzące się wstawki tworzą szerszy przewód z pojedynczej warstwy wyższych, walcowatych komórek, osadzonych na błonie podstawnej. Leży on jeszcze wewnątrz płacika i nie jest zwykłą rurą odpływową.',
   'Płyn prosto z części wydzielniczych to ślina pierwotna, czyli wersja robocza. Ściana przewodu przerabia ją w dwóch kierunkach naraz: odzyskuje duże ilości Na⁺ i Cl⁻, a od siebie dokłada niektóre czynniki wzrostu oraz enzymy trawienne. To taśma montażowa, na której towar jednocześnie się odsala i uzupełnia.',
   'Tempo zawdzięcza budowie. Błona komórek jest mocno pofałdowana, więc ma ogromną powierzchnię, a w niej siedzą białka przenoszące jony. Sód przechodzi przez komórkę na wylot, od światła aż na stronę tkanki łącznej, co w podręcznikach bywa nazywane transcytozą jonów. Organizm nie traci w ten sposób cennej soli. Popatrz na złote drobiny: jedna po drugiej wsiąkają w ścianę, a z komórek wyskakują jasne ziarenka i wpadają do nurtu.'],
  ['powstaje z kilku wstawek; komórki walcowate',
   'wchłania Na⁺ i Cl⁻ ze śliny pierwotnej',
   'dodaje czynniki wzrostu i enzymy trawienne',
   'fałdy i transportery: duża powierzchnia, szybki przerzut'],
  '351–354',
  tab=[['Kierunek', 'Co wędruje'], ['ze śliny do tkanki', 'Na⁺, Cl⁻'],
       ['z komórek do śliny', 'czynniki wzrostu, enzymy trawienne']])

# --- wstawka ---
K('wstawka-slinianki', ['wstawka-slinianki'],
  'Wstawka: wąska szyjka za pęcherzykiem',
  'ductus intercalatus',
  'Intercalated duct',
  'Pęcherzyki i cewki śluzowe oddają wydzielinę najpierw do wstawek: krótkich, wąskich przewodów z jedną warstwą niskich, sześciennych komórek. Kilka wstawek łączy się potem w przewód prążkowany.',
  ['To pierwszy i najdrobniejszy odcinek dróg odprowadzających. Zaczyna się tam, gdzie kończy się część wydzielnicza, bez względu na to, czy jest nią okrągły pęcherzyk surowiczy, czy wydłużona cewka śluzowa. Ścianę tworzą niskie kostki ułożone w jeden rząd.',
   'Na preparacie łatwo ją przegapić, bo jest cienka, ma małe światło i niepozorną ścianę, w której jądra leżą ciasno obok siebie. Szukaj krótkiej rurki przytulonej do pęcherzyków, wyraźnie drobniejszej od przewodu prążkowanego z jego wysokimi, różowymi komórkami.',
   'Wstawki należą jeszcze do przewodów wewnątrzpłacikowych. Uwaga na pytanie egzaminacyjne: w trzustce początek wstawki wsuwa się do wnętrza pęcherzyka jako komórki śródpęcherzykowe, natomiast w śliniankach takich komórek nie ma. Korytarz szybko się kończy: po kilku krokach łączy się z sąsiednimi, a sufit wyraźnie się podnosi.'],
  ['pierwszy przewód za częścią wydzielniczą',
   'jedna warstwa niskich komórek sześciennych',
   'kilka wstawek tworzy przewód prążkowany',
   'w śliniankach brak komórek śródpęcherzykowych'],
  '352–354, 356, 371',
  tab=[['Cecha', 'Wstawka', 'Przewód prążkowany'], ['komórki', 'niskie, sześcienne', 'wyższe, walcowate'],
       ['prążki u podstawy', 'brak', 'są'], ['położenie', 'tuż za częścią wydzielniczą', 'dalej, z kilku wstawek']])

# --- komorka prazkowana ---
K('komorka-prazkowana', ['komorka-prazkowana', 'faldy-podstawne'],
  'Komórka prążkowana: fałdy i zazębienia',
  'cellula ductus striati; plicae membranae basolateralis',
  'Striated duct cell and its membrane infoldings',
  'Walcowata komórka do przenoszenia jonów: od dołu i z boków głęboko pofałdowana błona, w środku mnóstwo mitochondriów. Fałdy sąsiadek zazębiają się, najmocniej przy podstawie, ogromnie powiększając powierzchnię.',
  ['Stoisz w komórce o typowym wyglądzie specjalisty od transportu jonów. Jest wysoka, z jądrem mniej więcej pośrodku, a zdradzają ją dwie rzeczy: gęste wpuklenia błony od strony podstawy i tłum mitochondriów.',
   'Fałdy należą do błony podstawno-bocznej, czyli tej części, która patrzy na sąsiadki i na tkankę pod spodem, a nie na światło przewodu. Najbogatsze są na dole. Gdy badacze zdejmą błonę podstawną i obejrzą spód w skaningowym mikroskopie elektronowym, widzą wypustki jednej komórki wsunięte między wypustki drugiej, jak palce splecionych dłoni.',
   'Na górze, tuż przy świetle, sąsiadki też się trzymają: ich szczytowe końce łączą przeplatające się fałdki otaczające wąski kanał. Ten kanał jest zaskakująco mały w porównaniu z wysokością ściany.',
   'Po co cała ta plątanina? Więcej fałdów to więcej błony, a więcej błony to więcej miejsca na przenośniki jonów. Podobnie radzą sobie inne komórki przepompowujące sole, na przykład w kanalikach nerek.'],
  ['walcowata, typowa komórka transportująca jony',
   'fałdy podstawno-boczne, najgęstsze u podstawy',
   'zazębiają się z fałdami sąsiadek (widać w SEM)',
   'szczyty komórek też splecione, przy małym świetle'],
  '352, 354, 356')

K('mitochondria-prazkow', ['mitochondria-prazkow', 'slina-hipotoniczna'],
  'Prążki to mitochondria, a ślina mniej słona',
  'mitochondria; striae basales; saliva hypotonica',
  'Basal striations and hypotonic saliva',
  'Paski u podstawy komórek to rzędy mitochondriów ustawionych w fałdach błony. Zasilają przenoszenie jonów, a efektem jest ślina lekko hipotoniczna, czyli uboższa w sole niż płyny tkankowe.',
  ['W zwykłym mikroskopie świetlnym dolna część tych komórek wygląda jak pokreślona cienkimi kreskami, które wachlarzem biegną ku jądru. Od nich przewód wziął swoje imię.',
   'Mikroskop elektronowy odsłania, co za tym stoi: podłużne mitochondria ułożone jedno za drugim w wąskich przegródkach z błony. Przepychanie jonów kosztuje dużo energii, więc elektrownie ustawiono dokładnie przy błonie z przenośnikami i dostawa jest na miejscu.',
   'Skutek tej pracy da się zmierzyć w samym płynie. Sód zabrany ze światła wraca do tkanki, gdzie czekają naczynia, a to, co płynie dalej ku ustom, ma obniżone ciśnienie osmotyczne. Mówimy, że jest nieco hipotoniczne. Słowo to oznacza roztwór o mniejszym stężeniu rozpuszczonych cząstek niż otoczenie.',
   'Na preparacie te kreseczki są najlepszym drogowskazem: gdy widzisz je u dołu nabłonka przewodu, nie masz przed sobą wstawki ani pęcherzyka.'],
  ['prążki to szeregi mitochondriów w fałdach błony',
   'biegną promieniście ku jądru',
   'dają energię do transportu jonów',
   'efekt: ślina lekko hipotoniczna',
   'prążki to znak rozpoznawczy tego przewodu'],
  '353–354, 356')

# --- pecherzyk surowiczy ---
K('komorki-surowicze', ['komorki-surowicze', 'amylaza'],
  'Komórka surowicza i jej amylaza',
  'serocytus; α-amylasum',
  'Serous cell and α-amylase',
  'Piramidka z okrągłym jądrem: u podstawy szorstka siateczka produkuje białka, u szczytu czekają ziarnistości z zapasem. W przyusznicy głównym towarem jest α-amylaza, która zaczyna rozkładać węglowodany.',
  ['Komórka surowicza ma wyraźny dół i górę, czyli jest spolaryzowana. Szeroką podstawą leży na obwodzie pęcherzyka, wąskim szczytem patrzy w jego środek. Jądro ma kuliste. U góry sąsiadki spinają i uszczelniają obwódki zamykające i zwierające.',
   'Linia produkcyjna biegnie z dołu do góry. Obfita szorstka siateczka śródplazmatyczna syntetyzuje białka i mocno się barwi, dlatego te komórki wypadają na preparacie ciemno. Aparat Golgiego je wykańcza i pakuje. Porcje dojrzewają pod szczytem, a w mikroskopie elektronowym wyglądają jak drobne, czarne kulki. Na sygnał błona ziarna zlewa się z błoną komórkową i zawartość ląduje na zewnątrz (egzocytoza, wydzielanie merokrynowe).',
   'W śliniance przyusznej w ziarnach siedzi przede wszystkim α-amylaza. Rozcina cukry złożone z udziałem wody, więc trawienie rusza jeszcze podczas żucia. Obok niej jadą białka bogate w prolinę, które zwalczają drobnoustroje, oraz inne białka ochronne. Ta fabryka enzymów jest więc zarazem małym arsenałem obronnym.'],
  ['spolaryzowana piramida, okrągłe jądro',
   'RER u podstawy, ziarnistości u szczytu',
   'obwódki zamykające i zwierające',
   'białka i enzymy wydzielane przez egzocytozę',
   'przyusznica: α-amylaza i białka bogate w prolinę'],
  '351–355; 95')

K('slinianka-przyuszna', ['slinianka-przyuszna', 'kanaliki-miedzykomorkowe'],
  'Przyusznica: same pęcherzyki i wąskie kanaliki',
  'glandula parotidea; acinus serosus; canaliculus secretorius intercellularis',
  'Parotid gland, serous acini and intercellular canaliculi',
  'Ślinianka przyuszna, na policzku przy uchu, to rozgałęziony gruczoł wyłącznie surowiczy. Ma okrągłe pęcherzyki z maleńkim światłem i kanaliki między komórkami, a jej ślina jest rzadka, wodnista.',
  ['Cały pracujący miąższ to pęcherzyki surowicze, nie ma tu ani jednej cewki śluzowej. Komórki ustawiają się w kulkę zwaną po łacinie acinus, czyli jagodą. Dziurka w jej środku jest tak mała, że na skrawku łatwo ją przeoczyć.',
   'Żeby wydzielina miała którędy uciec, między bokami sąsiednich komórek biegną cieniutkie międzykomórkowe kanaliki wydzielnicze. Wpadają do światła pęcherzyka, skąd płyn rusza dalej przewodami.',
   'Pod mikroskopem szukaj gęsto upakowanych, ciemnych jagódek. Na skrawku półcienkim widać nawet pojedyncze ziarnistości oraz przecięte w poprzek wstawki i przewody prążkowane. Po HE wyraźniej rysują się smugi w przewodach i łącznotkankowe przegrody, w których często siedzą komórki tłuszczowe (adipocyty).',
   'Klasyczna pułapka to pomylenie z trzustką, która też składa się głównie z surowiczych jagód. Rozstrzygają przewody prążkowane (ma je ślinianka) i wyspy dokrewne (ma je trzustka).'],
  ['wyłącznie pęcherzyki surowicze, ślina wodnista',
   'bardzo małe światło i kanaliki międzykomórkowe',
   'w przegrodach często adipocyty',
   'ma przewody prążkowane, nie ma wysp'],
  '351–356',
  tab=[['Cecha', 'Przyusznica', 'Trzustka'], ['pęcherzyki', 'surowicze', 'surowicze'],
       ['przewody prążkowane', 'są', 'brak'], ['wyspy dokrewne', 'brak', 'są'],
       ['komórki mioepitelialne przy pęcherzykach', 'są', 'brak']])

# --- okolica pecherzyka ---
K('mioepitelialne', ['mioepitelialne'],
  'Koszyczek mioepitelialny',
  'myoepitheliocytus',
  'Myoepithelial cell',
  'Małe, spłaszczone komórki wewnątrz błony podstawnej oplatają wypustkami pęcherzyki, cewki i początki przewodów. Gdy się kurczą, ściskają je i wypychają ślinę w stronę ujścia.',
  ['Leżą między komórkami wydzielniczymi a błoną podstawną, więc od zewnątrz obejmują to, co inni wyprodukowali. Samo ciało komórki jest niepozorne, za to kilka długich wypustek potrafi opasać całą jednostkę. W przekroju mieszanego pęcherzyka widać je w mikroskopie elektronowym jako drobiny przytulone z boku, a na schematach rysuje się je jako siatkę wokół kulistej jagody.',
   'To komórki nabłonkowe, które zachowują się jak mięśniowe: ich wypustki zawierają filamenty aktynowe i miozynowe. Z podłożem wiążą je hemidesmosomy, a z sąsiadkami desmosomy oraz połączenia komunikacyjne.',
   'Skurcz działa jak ściśnięcie gąbki: wydzielina przesuwa się z części wydzielniczej do przewodów i dalej nimi. Takich pomocników spotkasz też w gruczołach potowych, łzowych i mlekowych. Nie mają ich gruczoły dokrewne. Więcej przeczytasz o nich przy nabłonkach, w rozdziale czwartym podręcznika.'],
  ['po wewnętrznej stronie błony podstawnej',
   'pęcherzyki, cewki, początki przewodów',
   'kurczliwe dzięki aktynie i miozynie',
   'skurcz przesuwa wydzielinę'],
  '352–354; 96, 102')

K('iga-slina', ['iga-slina'],
  'IgA z eskortą: przeciwciało w ślinie',
  'immunoglobulinum A secretorium',
  'Secretory IgA',
  'Plazmocyty wokół drobnych przewodów wypuszczają IgA. Komórki nabłonka łączą ją z komponentą sekrecyjną i przenoszą ten kompleks do śliny, gdzie pilnuje jamy ustnej przed określonymi zarazkami.',
  ['Obrona śliny to nie tylko enzymy. W tkance łącznej obok cienkich przewodów wewnątrz płacików mieszkają plazmocyty, czyli producenci przeciwciał, tutaj głównie klasy A. W wydzielinach gruczołów występuje ona zwykle jako dimer: dwie cząsteczki spięte krótkim łańcuchem J.',
   'Przeciwciało nie przejdzie przez szczelny nabłonek o własnych siłach. Potrzebuje eskorty w postaci komponenty sekrecyjnej, którą wytwarzają komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych. Komórka przejmuje IgA od strony tkanki, przewozi ją w pęcherzyku na drugi brzeg i wypuszcza do światła razem z tym dodatkowym białkiem. To transcytoza.',
   'Eskorta przydaje się także po dotarciu na miejsce: gotowy kompleks dość dobrze opiera się enzymom tnącym białka, więc nie rozpadnie się, zanim zdąży związać drobnoustrój. Oblepiony intruz z trudem przyczepia się do śluzówki. Ta sama sztuczka działa w łzach, mleku i śluzie jelit.'],
  ['plazmocyty przy przewodach wewnątrzpłacikowych',
   'dimer IgA, łańcuch J, komponenta sekrecyjna',
   'transcytoza przez nabłonek do śliny',
   'odporna na proteolizę, broni jamy ustnej'],
  '354–355; 288–289, 316')

K('unerwienie-slinianek', ['unerwienie-slinianek', 'naczynia-slinianek'],
  'Nerwy włączają ślinienie, naczynia dają wodę',
  'innervatio autonomica; vasa sanguinea et nervi',
  'Innervation and blood supply of salivary glands',
  'Naczynia i nerwy wchodzą przez wnękę i oplatają płaciki. Pobudzenie przywspółczulne (zapach, smak) daje obfitą, wodnistą ślinę, a współczulne ją hamuje, stąd sucho w ustach przy lęku.',
  ['Każda duża ślinianka ma wnękę, swoją bramę wjazdową. Tędy wnikają naczynia i nerwy, a potem dzielą się coraz drobniej w płacikach, aż wokół części wydzielniczych i przewodów powstaje gęsta sieć.',
   'Z krwi pochodzi surowiec. Naczynia włosowate opasujące pęcherzyki i cewki oddają płyn, z którego komórki składają ślinę. Bez porządnego przepływu nie byłoby jej z czego robić.',
   'O tym, kiedy i ile, rozstrzyga układ autonomiczny. Aromat obiadu czy kwaśny smak cytryny zwykle uruchamiają włókna przywspółczulne: płyn leje się szczodrze, rzadki i stosunkowo ubogi w składniki organiczne. Układ współczulny działa w przeciwną stronę i przyhamowuje produkcję. To dlatego przed egzaminem albo wystąpieniem język klei się do podniebienia. Obserwuj błysk biegnący po nerwie: chwilę później pęcherzyki zaczynają pracować.'],
  ['naczynia i nerwy: przez wnękę do płacików',
   'kapilary wokół jednostek dostarczają płyn',
   'przywspółczulny: dużo wodnistej śliny',
   'współczulny: hamuje, suchość w stresie'],
  '354',
  tab=[['Układ', 'Typowy bodziec', 'Efekt'],
       ['przywspółczulny', 'zapach, smak jedzenia', 'obfita, wodnista, mało organiki'],
       ['współczulny', 'lęk, niepokój', 'mniej śliny, suche usta']])

# --- przewod podszczekowy ---
K('suchosc-w-ustach', ['suchosc-w-ustach'],
  'Kserostomia: gdy w ustach zasycha',
  'xerostomia',
  'Xerostomia (dry mouth)',
  'Kserostomia to suchość w ustach z niedostatku śliny. Może ją wywołać wirus świnki, napromieniowanie ślinianek, uboczne działanie leków, np. przeciwhistaminowych, albo choroba autoimmunologiczna niszcząca gruczoły.',
  ['Strumień słabnie, ściany matowieją. Gdy duże ślinianki dają za mało płynu, usta tracą poślizg. Trzy podręcznikowe przyczyny warto mieć w głowie: zakażenie wirusem świnki, uszkodzenie gruczołów promieniowaniem (np. przy leczeniu nowotworów głowy i szyi) oraz leki, między innymi te na alergię.',
   'Skutki łatwo wywnioskować z zadań śliny: kęs trudno uformować i przełknąć, śluzówka łatwiej się rani, słabną obrona i buforowanie, a smaki robią się mniej wyraźne.',
   'Przypadek z gabinetu. Kobieta przed pięćdziesiątką skarży się na suche usta, swędzące oczy, kłopoty z połykaniem, utratę smaku, chrypkę, częste owrzodzenia w ustach, powiększone przyusznice i bóle stawów. We krwi ma przeciwciała przeciwjądrowe oraz podwyższony czynnik reumatoidalny, a w wycinku naciek zapalny niszczący pęcherzyki i przewody prążkowane. Taki zestaw pasuje do zespołu Sjögrena. Skoro ucierpiały te przewody, najbardziej szwankuje odzyskiwanie sodu.'],
  ['kserostomia: za mało śliny',
   'świnka, napromieniowanie, leki przeciwhistaminowe',
   'autoimmunologiczne niszczenie gruczołów',
   'trudne połykanie, słabszy smak, owrzodzenia'],
  '351, 354; 372',
  klin='Suche usta i oczy, powiększone przyusznice, dodatnie ANA i czynnik reumatoidalny: pomyśl o zespole Sjögrena. Zniszczone przewody prążkowane przestają odzyskiwać Na⁺.')

# --- cewka mieszana ---
K('slina-sklad', ['slina-sklad'],
  'Surowicza, śluzowa, mieszana: porównanie ślinianek',
  'secretio serosa, mucosa et seromucosa',
  'Serous, mucous and mixed secretion',
  'O gęstości śliny decyduje mucyna. Przyusznica daje wydzielinę surowiczą, podszczękowa i podjęzykowa śluzowo-surowiczą, drobne gruczoły głównie śluzową. Budują je komórki surowicze, śluzowe i mioepitelialne.',
  ['Mucyna to glikoproteina, która chwyta wodę i zmienia ją w śluz. Im jej więcej, tym wydzielina bardziej się ciągnie. Stąd trzy kategorie: surowicza (rzadka, pełna enzymów), śluzowa (gęsta) oraz mieszana, śluzowo-surowicza.',
   'Jednostki wydzielnicze układa się z trzech rodzajów klocków nabłonkowych. Surowicze wytwarzają białka i zwykle tworzą okrągłe lub owalne pęcherzyki. Śluzowe robią mucyny i ustawiają się w wydłużone cewki. Mioepitelialne niczego nie dorzucają do płynu, tylko obejmują całość od zewnątrz. Nie każdy gruczoł ma oba typy wydzielające.',
   'Prosty sposób na preparat HE: dużo ciemnych kulek to charakter surowiczy, dużo jasnych rurek to śluzowy, a jedno obok drugiego oznacza gruczoł mieszany. Tabela zbiera różnice. Stoisz właśnie tam, gdzie obie wydzieliny spotykają się w jednym świetle, więc na własne oczy widzisz mieszankę enzymów z wodnistym śluzem.'],
  ['mucyna decyduje o gęstości',
   'surowicze komórki: pęcherzyki; śluzowe: cewki',
   'mioepitelialne tylko ściskają',
   'przyuszna surowicza, drobne głównie śluzowe'],
  '351–355, 371; 95',
  tab=[['Gruczoł', 'Wydzielina', 'Co widać'], ['przyuszna', 'surowicza', 'same pęcherzyki'],
       ['podszczękowa', 'mieszana, więcej surowiczej', 'pęcherzyki i jednostki mieszane'],
       ['podjęzykowa', 'mieszana, więcej śluzu', 'głównie cewki śluzowe'],
       ['drobne', 'głównie śluzowa', 'brak torebki']])

K('komorki-sluzowe', ['komorki-sluzowe'],
  'Komórka śluzowa: jak ją poznać',
  'mucocytus',
  'Mucous cell',
  'Większa od surowiczej i bardziej walcowata, ze spłaszczonym, zbitym jądrem przyciśniętym do podstawy. Prawie całą resztę wypełniają duże krople z mucynogenem, jak w komórce kubkowej.',
  ['Mieszkanki cewek także zwężają się ku światłu jak piramidki, lecz są nieco wyższe i smuklejsze w kształcie walca niż surowicze koleżanki, a zazwyczaj również od nich większe.',
   'Najłatwiej rozpoznać je po jądrze: płaskie, z gęsto upakowaną chromatyną, wciśnięte tuż przy błonie podstawnej, jakby zgniótł je napierający zapas. Tym zapasem są obszerne, chłonące wodę ziarnistości. Białkowy rdzeń powstaje w szorstkiej siateczce, a aparat Golgiego solidnie obwiesza go cukrami.',
   'Elektronogram mieszanego pęcherzyka nie zostawia wątpliwości: po jednej stronie wielkie, jasne, stłoczone krople, po drugiej drobne, ciemne ziarna komórek surowiczych. Już przy małym powiększeniu pomaga też światło: w cewce śluzowej jest wyraźnie szersze niż maleńki otworek pęcherzyka. Po zwykłym barwieniu cytoplazma wygląda blado i pianowato, jakby ktoś zostawił w preparacie puste miejsca.'],
  ['bardziej walcowata i zwykle większa niż surowicza',
   'płaskie jądro przy podstawie',
   'duże hydrofilne ziarnistości z mucynogenem',
   'cewki mają szersze światło',
   'w HE blada'],
  '352–354; 102',
  tab=[['Cecha', 'Śluzowa', 'Surowicza'], ['jądro', 'płaskie, przy podstawie', 'okrągłe'],
       ['ziarnistości', 'duże, hydrofilne', 'małe, elektronowo gęste'],
       ['układ', 'cewka, szerokie światło', 'pęcherzyk, małe światło']])

K('slinianka-podszczekowa', ['slinianka-podszczekowa', 'polksiezyc', 'lizozym-slina'],
  'Podszczękowa: półksiężyce, lizozym, 2/3 śliny',
  'glandula submandibularis; semiluna serosa; lysozymum',
  'Submandibular gland, serous demilunes and lysozyme',
  'Ślinianka podszczękowa daje dwie trzecie śliny. Jest mieszana z przewagą komórek surowiczych, które na końcach cewek śluzowych tworzą półksiężyce. Wydzielają też lizozym, niszczący ściany bakterii.',
  ['To rozgałęziony gruczoł cewkowo-pęcherzykowy, surowiczo-śluzowy. Dominują pęcherzyki surowicze, ale nie brak jednostek mieszanych. W mikroskopie elektronowym widać tam oba typy komórek wokół wspólnego, małego światła. Na skrawku HE ciemne jagody kontrastują z bladymi cewkami, a cienkie przewody wewnątrz płacika zbierają wydzielinę.',
   'Jednostka mieszana wygląda tak: krótka cewka śluzowa, a na jej ślepym końcu czapeczka z komórek surowiczych, często wygięta w sierp. To półksiężyc surowiczy. Uwaga, pułapka: ten kształt bywa po części sztuczny. Podczas obróbki skrawka komórki śluzowe pęcznieją nieproporcjonalnie mocno i wypychają surowiczych sąsiadów na obwód.',
   'Surowicze komórki tego gruczołu dodają α-amylazę i białka z proliną, a ponadto lizozym. Ten enzym rozcina z udziałem wody ścianę bakteryjną, więc dziurawy mikrob nie wytrzymuje i pęka. Działa szeroko, nie wybiera konkretnego gatunku. Ten sam obrońca wydzielany jest przez komórki Panetha na dnie krypt jelitowych.'],
  ['2/3 całej śliny',
   'cewkowo-pęcherzykowa, głównie surowicza',
   'półksiężyce surowicze to częściowo artefakt',
   'lizozym rozkłada ściany bakterii',
   'także amylaza i białka z proliną'],
  '338, 351, 354–355, 371')

# --- cewka sluzowa ---
K('slinianka-podjezykowa', ['slinianka-podjezykowa'],
  'Podjęzykowa: gruczoł śluzowych cewek',
  'glandula sublingualis',
  'Sublingual gland',
  'Najmniejsza z dużych ślinianek: mieszana, lecz w przewadze śluzowa, złożona głównie z bladych cewek. Nieliczne komórki surowicze, miejscami w półksiężycach, dokładają amylazę i lizozym do śluzu.',
  ['Zalicza się ją do rozgałęzionych gruczołów cewkowo-pęcherzykowych, tak jak podszczękową, ale proporcje są odwrócone. Królują tu rurki ze słabo barwiących się komórek śluzowych, więc końcowy produkt jest gęsty i ciągnący.',
   'Surowiczych komórek jest niewiele. Część z nich przysiada na końcach cewek w formie sierpowatych czapeczek. To one dorzucają enzymy: amylazę na węglowodany i lizozym na bakterie.',
   'Jak ją rozpoznać pod mikroskopem? Obraz jest jasny, niemal siateczkowaty, bo śluzowe pola biorą górę nad ciemnymi. W tkance łącznej między jednostkami zobaczysz małe przewody wewnątrzpłacikowe. Obok często trafiają się pęczki włókien poprzecznie prążkowanych, czyli mięśnie języka, co świetnie zdradza pochodzenie skrawka. Nie pomyl tych dwóch rodzajów pasków: w mięśniu biegną w poprzek długich włókien, a w przewodzie prążkowanym stoją u dołu nabłonka, w stronę jądra.'],
  ['najmniejsza z dużych ślinianek',
   'mieszana, głównie śluzowa, cewkowo-pęcherzykowa',
   'nieliczne surowicze: amylaza i lizozym',
   'blada w barwieniu; obok mięśnie języka'],
  '354–355, 371',
  tab=[['Cecha', 'Podjęzykowa', 'Podszczękowa'], ['przewaga', 'cewki śluzowe', 'pęcherzyki surowicze'],
       ['obraz w HE', 'blady', 'ciemniejszy, mieszany'], ['wielkość', 'najmniejsza z dużych', 'pośrednia']])

K('male-slinianki', ['male-slinianki'],
  'Drobne gruczoły ślinowe w śluzówce',
  'glandulae salivariae minores',
  'Minor salivary glands',
  'W śluzówce i podśluzówce całej jamy ustnej tkwią drobne gruczoły bez torebki, z krótkimi przewodami. Są zwykle śluzowe; wyjątkiem są surowicze gruczołki u podstawy brodawek okolonych.',
  ['Trzy wielkie pary to nie wszystko. W wargach, policzkach, dnie ust i innych okolicach siedzą setki maleńkich gruczołów, często głęboko, w tkance podśluzowej. Nie mają łącznotkankowego płaszcza, a swój produkt posyłają króciutkimi przewodami prosto na powierzchnię. Na preparacie wargi widać je jako niewielkie skupiska jasnych rurek, nieraz tuż obok włókien mięśniowych.',
   'Przeważnie robią śluz i nawilżają okolicę, w której leżą. Ważny wyjątek to surowicze gruczoły von Ebnera na języku. Ich wodnisty płyn trafia do rowka wokół brodawki okolonej i płucze kubki smakowe, żeby mogły wyczuć następny bodziec.',
   'W ich sąsiedztwie także pracują komórki plazmatyczne uwalniające IgA, więc pomagają pilnować śluzówki dokładnie tam, gdzie same stoją. Dla porównania: duże ślinianki to całe kamienice z płacikami i długą siecią korytarzy, a tu masz wersję kieszonkową.'],
  ['bez torebki, krótkie przewody',
   'śluzówka i podśluzówka całej jamy ustnej',
   'zwykle śluzowe; wyjątek: surowicze von Ebnera',
   'w pobliżu plazmocyty z IgA'],
  '355; 317, 319')

K('sluz-mucyny', ['sluz-mucyny', 'slinotok'],
  'Mucyny i ślinotok: gęstość i nadmiar',
  'mucinum; sialorrhoea',
  'Mucins and sialorrhea',
  'Mucyny wiążą wodę i dają ślinie poślizg, ale słabo barwią się w zwykłych preparatach. Nadmierne wytwarzanie śliny to ślinotok: towarzyszy nudnościom, zapaleniom w ustach i wściekliźnie.',
  ['Krople zbierane u szczytu komórek śluzowych to mucyny: białka gęsto obwieszone cukrami, które łakomie przyciągają wodę. Po wydzieleniu pęcznieją i tworzą śliski żel, w którym kęs sunie bez tarcia.',
   'Ta sama chłonność płata figla histologowi. Podczas rutynowego przygotowywania skrawka mucyny w dużej części się wypłukują i zostaje prawie puste pole. Część cukrów jednak trwa na miejscu i ujawnia je metoda PAS. Śluzowe komórki zwykle budują walcowate cewki, a nie jagody; w gruczołach mieszanych łączą się z pęcherzykami w jednostki dające płyn i gęsty, i rzadki.',
   'Bywa też odwrotność suchych ust: płynu jest tyle, że nie nadąża się go połykać. To ślinotok. Pojawia się przy mdłościach, przy stanach zapalnych jamy ustnej oraz w przebiegu zakażenia wirusem wścieklizny, stąd obraz chorego zwierzęcia z pianą na pysku. Tutaj poziom rośnie i musisz płynąć.'],
  ['mucyny: glikoproteiny wiążące wodę, dają poślizg',
   'słabo barwią się w HE, wychodzą w PAS',
   'śluzowe komórki tworzą cewki',
   'ślinotok: nudności, zapalenia, wścieklizna'],
  '353; 95, 102',
  klin='Ślinotok bywa objawem nudności, zapalenia w jamie ustnej albo wścieklizny.')

# --- skladanie ---
NA_NOWE = {}
for nid, d in NOWE.items():
    for z in d['zast']:
        assert z not in NA_NOWE, ('podwojnie', z)
        NA_NOWE[z] = nid

KOL = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin',
       'str', 'preparat', 'polacz', 'swiat', 'zast']
wynik = []
for c in STARE:
    if c['zr'] != 'J':
        wynik.append(c)
        continue
    if c['id'] not in NOWE:
        assert c['id'] in NA_NOWE, ('zgubiona', c['id'])
        continue
    d = NOWE[c['id']]
    for z in d['zast']:
        assert S[z]['kraina'] == c['kraina'], ('rozne krainy', c['id'], z)
    polacz = []
    for z in d['zast']:
        for p in S[z].get('polacz') or []:
            q = NA_NOWE.get(p, p)
            if q != c['id'] and q not in polacz:
                polacz.append(q)
    n = dict(d, id=c['id'], zr='J', kraina=c['kraina'], miejsce=c['miejsce'],
             preparat=c.get('preparat'), polacz=polacz[:4] or None, swiat=c.get('swiat'))
    wynik.append({k: n[k] for k in KOL})

# --- lista faktow ---
fakty = []
for f in LISTA:
    g = dict(f)
    if g.get('karta'):
        g['karta'] = NA_NOWE[g['karta']]
    fakty.append(g)

DODANE = [
    ('96', 2, 'mioepitelialne', 'Komórki mioepitelialne zawierają filamenty aktynowe i miozynowe.'),
    ('96', 3, 'mioepitelialne', 'Hemidesmosomy wiążą je z błoną podstawną, a desmosomy i połączenia komunikacyjne z innymi komórkami.'),
    ('102', 2, 'komorki-sluzowe', 'Komórki śluzowe ślinianek są zwykle większe od surowiczych; cytoplazmę wypełnia mucynogen.'),
    ('102', 2, 'komorki-sluzowe', 'Cewki śluzowe mają większe światło niż pęcherzyki surowicze.'),
    ('102', 3, 'komorki-sluzowe', 'Siateczka szorstka i aparat Golgiego wytwarzają silnie glikozylowane białka wiążące wodę.'),
    ('95', 2, 'sluz-mucyny', 'Mucyny wypłukują się w rutynowej preparatyce; pozostałe oligosacharydy barwią się metodą PAS.'),
    ('95', 2, 'komorki-surowicze', 'Komórki surowicze mają rozwinięty aparat Golgiego i ziarnistości różnej dojrzałości; wydzielają merokrynowo.'),
    ('356', 2, 'slinianka-przyuszna', 'Trzustka przypomina przyuszną, ale nie ma przewodów prążkowanych; przyuszna nie ma wysp dokrewnych.'),
    ('356', 3, 'slinianka-przyuszna', 'Pęcherzyki trzustki nie mają komórek mioepitelialnych.'),
    ('356', 3, 'wstawka-slinianki', 'Komórki śródpęcherzykowe na początku wstawki są swoiste dla trzustki.'),
    ('371', 2, 'przewody-slinianek', 'Kolejność przewodów: wstawki, prążkowane, międzypłacikowe, wewnątrzpłatowe, międzypłatowe, końcowe.'),
    ('288', 3, 'iga-slina', 'IgA w wydzielinach gruczołów jest dimerem spiętym łańcuchem J.'),
    ('316', 2, 'iga-slina', 'Kompleks IgA z komponentą sekrecyjną jest odporny na proteolizę.'),
    ('372', 3, 'suchosc-w-ustach', 'Autoimmunologiczny naciek niszczący pęcherzyki i przewody prążkowane daje suchość w ustach i upośledza wchłanianie Na+.'),
    ('319', 3, 'male-slinianki', 'Surowicza wydzielina gruczołów von Ebnera płucze kubki smakowe brodawek okolonych.'),
    ('371', 2, 'slina-sklad', 'Komórki surowicze tworzą okrągłe lub owalne pęcherzyki, a śluzowe wydłużone cewki.'),
    ('371', 2, 'slinianka-podjezykowa', 'Niektóre cewki ślinianki podjęzykowej mają półksiężyce surowicze.'),
]
nr = max(int(f['id'].split('E')[1]) for f in LISTA)
for i, (s, w, k, t) in enumerate(DODANE, 1):
    assert 'k-16-' + k in NOWE, k
    fakty.append({'id': 'J16-E%03d' % (nr + i), 'str': s, 'fakt': t, 'waga': w,
                  'karta': 'k-16-' + k, 'gdzie': 'dodane przy scalaniu kart (KARTY2-E)'})

WYJ = os.path.join(GRA, 'tresc2')
os.makedirs(WYJ, exist_ok=True)
for nazwa, dane in (('karty_E.json', wynik), ('lista_E.json', fakty)):
    with open(os.path.join(WYJ, nazwa), 'w', encoding='utf-8') as fh:
        json.dump(dane, fh, ensure_ascii=False, indent=1)
print('karty:', len(wynik), 'J:', sum(c['zr'] == 'J' for c in wynik), 'fakty:', len(fakty))
