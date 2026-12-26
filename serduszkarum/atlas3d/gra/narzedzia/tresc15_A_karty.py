# -*- coding: utf-8 -*-
"""Karty części A (rozdz. 15, str. 314–325). K = lista kart w kolejności trasy. Teksty własnymi słowami."""

K = []


def J(id, kraina, typ, opis, t, str_, kr, wi, la=None, en=None, swiat=None, **kw):
    k = dict(id=id, zr='J', kraina=kraina, miejsce=dict(typ=typ, opis=opis), t=t)
    if la: k['la'] = la
    if en: k['en'] = en
    k['kr'] = kr
    k['wi'] = wi
    k.update(kw)
    k['str'] = str_
    if swiat: k['swiat'] = swiat
    K.append(k)


def B(id, kraina, typ, opis, t, str_, kr, la, en, swiat=None, **kw):
    k = dict(id=id, zr='B', kraina=kraina, miejsce=dict(typ=typ, opis=opis), t=t, la=la, en=en, kr=kr, str=str_, tom='t. III')
    k.update(kw)
    if swiat: k['swiat'] = swiat
    K.append(k)


# ═════════════ USTA: wejście ═════════════
B('k-usta-tab', 'usta', 'wejscie', 'tuż za szparą ustną, punkt startu spaceru', 'Jama ustna', '30–33',
  'Początek przewodu pokarmowego, od szpary ustnej do cieśni gardła; zęby dzielą ją na przedsionek i jamę ustną właściwą.',
  'cavitas oris', 'Oral cavity',
  swiat='Zamknięta dookoła komora: przed tobą zęby i język, nad głową podniebienie, po bokach policzki, za plecami wargi, które otwierają się i zamykają.')

J('k-ogol-sklad', 'usta', 'wejscie', 'próg jamy ustnej, zaraz po wejściu', 'Układ pokarmowy', '314–315',
  'Przed tobą długa cewa od ust do odbytu, z gruczołami po drodze. Jej zadanie: wydobyć z pokarmu cząsteczki potrzebne do życia.',
  'Przewód pokarmowy, zwany też cewą pokarmową albo układem żołądkowo-jelitowym, to jama ustna, przełyk, żołądek, jelito cienkie, jelito grube i odbyt. Towarzyszą mu gruczoły, które do niego uchodzą, m.in. ślinianki, wątroba i trzustka. Całość ma zdobyć cząsteczki potrzebne do działania organizmu, wzrostu i energii. Białka, węglowodany złożone i tłuszcze są rozkładane na małe cząsteczki, które łatwo wchłania nabłonek jelita cienkiego. Jelito grube odzyskuje wodę i elektrolity. Cała wewnętrzna warstwa przewodu jest przy tym barierą: oddziela to, co przez niego płynie, od wnętrza organizmu.',
  la='systema digestorium', en='Digestive system',
  punkty=['Po drodze: jama ustna, gardło, przełyk, żołądek, jelito cienkie, jelito grube, odbyt', 'Narządy dodatkowe: zęby, język, ślinianki (przyuszna, podżuchwowa, podjęzykowa), wątroba, pęcherzyk żółciowy, trzustka', 'Gruczołom dodatkowym poświęcony jest osobny rozdział podręcznika (16)'],
  swiat='Widok od progu w głąb: jama ustna przechodzi w gardło, dalej ciemniejący wlot. Mapa przewodu w rogu pokazuje całą drogę aż do odbytu.',
  polacz=['k-ogol-zadania'])

J('k-ogol-zadania', 'usta', 'sciana', 'przy łukach zębowych, gdzie zaczyna się żucie', 'Osiem zadań przewodu', '314',
  'Pobrać, rozdrobnić, przesunąć, wydzielić, sterować hormonami, strawić, wchłonąć, wydalić. Po drodze zobaczysz każde z tych zadań.',
  'Ściana i gruczoły przewodu dzielą się pracą. Do ust pobierany jest pokarm i płyny. Żucie rozbija stały pokarm na kęsy, które można połknąć i strawić. Perystaltyka, czyli ruchy mięśni, pcha treść dalej. Wydzielane są śluz chroniący i dający poślizg, enzymy, płyny kwaśne i zasadowe oraz żółć. Hormony miejscowo sterują ruchami i wydzielaniem. Enzymy trawią chemicznie duże cząsteczki na mniejsze. Małe cząsteczki i woda przechodzą do krwi i chłonki, a to, czego nie strawiono ani nie wchłonięto, zostaje wydalone.',
  punkty=['pobieranie pokarmu i płynów', 'rozdrabnianie (żucie)', 'perystaltyka', 'wydzielanie śluzu, enzymów, płynów i żółci', 'uwalnianie hormonów', 'trawienie chemiczne', 'wchłanianie', 'wydalanie'],
  swiat='Czysta, spokojna grudka pokarmu toczy się przez usta; łuki zębowe powoli zamykają się i rozchodzą.')

# ═════════════ USTA: ściany, wargi, policzki ═════════════
B('k-usta-tab-przedsionek', 'usta', 'sciana', 'wąska przestrzeń między zębami a wargami i policzkami', 'Przedsionek jamy ustnej', '32–33',
  'Jesteś w podkowiastej szczelinie: z zewnątrz wargi i policzki, od środka dziąsła i zęby.', 'vestibulum oris', 'Oral vestibule',
  swiat='Wąski, wygięty w podkowę korytarz; po jednej stronie miękka ściana policzka i wargi, po drugiej dziąsła z zębami.')

B('k-usta-tab-wargi', 'usta', 'wejscie', 'przy szparze ustnej, od środka', 'Wargi', '33–36',
  'Przednia ściana jamy ustnej: dwa fałdy zamykające szparę ustną, z mięśniem okrężnym ust w środku.', 'labia oris', 'Lips',
  swiat='Wargi rozchylają się i domykają jak przy mówieniu; przy domkniętych ustach światło przygasa.')

J('k-usta-warga-sluzowa', 'usta', 'sciana', 'wewnętrzna strona wargi, w przedsionku', 'Wewnętrzna strona wargi', '317',
  'Od środka warga ma gruby nabłonek, który nie rogowacieje, a pod nim mnóstwo małych gruczołów ślinowych.',
  'Każda warga ma trzy powierzchnie z różnymi nabłonkami, a ta, przy której stoisz, to pierwsza z nich. Jest to błona śluzowa pokryta grubym nabłonkiem wielowarstwowym płaskim, który nie rogowacieje. Pod nią leży wiele małych gruczołów ślinowych, dzięki którym warga od środka jest stale wilgotna. Ku brzegowi zaczyna się czerwień wargowa, a za nią skóra. Trzy zupełnie różne pokrycia mieszczą się więc na jednym, niewielkim fałdzie.',
  la='pars mucosa labii', en='~Mucosal part of lip',
  swiat='Gładka, wilgotna ściana z drobnymi guzkami gruczołów pod spodem i otworkami, z których sączy się ślina.',
  polacz=['k-usta-czerwien', 'k-usta-warga-wewnatrz'])

J('k-usta-czerwien', 'usta', 'wejscie', 'krawędź otworu ust, oglądana od środka', 'Czerwień wargowa', '317',
  'Cieniutki, lekko zrogowaciały nabłonek, a pod nim gęste włośniczki – stąd kolor. Gruczołów tu brak, więc łatwo wysycha.',
  'To przejście między śluzówką jamy ustnej a skórą. Pokrywa je bardzo cienki nabłonek wielowarstwowy płaski, lekko rogowaciejący. Tkanka łączna pod nim jest bogato unerwiona czuciowo i pełna naczyń włosowatych; przez cienką, przejrzystą warstwę prześwieca ich krew. Nie ma tu gruczołów ślinowych, potowych ani łojowych. Czerwień nawilża ślina przenoszona z języka, a w zimne, suche dni i tak łatwo wysycha i pęka.',
  la='pars intermedia labii', en='~Vermilion of lip',
  klin='Opryszczka: wirus Herpes simplex 1 zabija zakażone komórki nabłonka. Powstają pęcherzyki z surowiczym płynem albo owrzodzenia śluzówki ust lub skóry obok. W jamie ustnej taka zmiana to nadżerka, na skórze – wykwit opryszczki. Zmiany bywają bolesne i skupione. Pojawiają się, gdy odporność słabnie (stres, gorączka, choroba, uszkodzenie skóry), bo wirus z miejscowych nerwów przechodzi wtedy do nabłonka.',
  swiat='Cienka, niemal przejrzysta krawędź, pod którą widać sieć pulsujących włośniczek. Żadnych chorych zmian w świecie.',
  polacz=['k-usta-warga-sluzowa'])

J('k-usta-warga-wewnatrz', 'usta', 'warstwa', 'w głąb wargi przez ujście gruczołu wargowego', 'W środku wargi', '317–318',
  'W wardze siedzi dużo mięśni poprzecznie prążkowanych, dlatego jest tak ruchoma. Od środka śluzówka, z zewnątrz skóra, między nimi czerwień.',
  'Dobrze rozwinięte mięśnie poprzecznie prążkowane czynią wargi bardzo ruchomymi przy jedzeniu, mówieniu i robieniu min. W głębi wargi jest ich dużo, a obok leży wiele małych gruczołów ślinowych. Warga ma trzy powierzchnie: śluzową od strony ust, czerwień i skórną. Skóra jest tu cienka: naskórek i skóra właściwa z gruczołami potowymi oraz wieloma mieszkami włosowymi, przy których leżą gruczoły łojowe. W preparacie wargi po jednej stronie widać śluzówkę, po drugiej skórę z mieszkami, a między nimi czerwień.',
  la='labia oris', en='Lips',
  swiat='Zamknięta komnata z paskowanymi pęczkami mięśnia i gronami gruczołów; od strony zewnętrznej widać od spodu cebulki włosów z gruczołami łojowymi. Mięśnie kurczą się, gdy wargi „mówią”.',
  polacz=['k-usta-warga-sluzowa', 'k-usta-czerwien'])

B('k-usta-tab-policzek', 'usta', 'sciana', 'boczna ściana przedsionka', 'Policzek', '36–37',
  'Boczna ściana przedsionka, od kąta ust do ucha i od łuku jarzmowego po brzeg żuchwy.', 'bucca', 'Cheek',
  swiat='Luźna, ruchoma ściana: przy zamkniętych ustach marszczy się w drobne fałdki, przy otwartych wygładza.')

J('k-usta-nablonek', 'usta', 'sciana', 'wewnętrzna strona policzka', 'Nabłonek jamy ustnej', '317',
  'Całe usta wyściela nabłonek wielowarstwowy płaski. Jego wierzchnie, spłaszczone komórki wciąż się łuszczą i spływają ze śliną.',
  'Zależnie od miejsca nabłonek jamy ustnej rogowacieje całkowicie, częściowo albo wcale. Jego budowa i połączenie z blaszką właściwą przypominają naskórek i skórę właściwą. Podobnie jak zrogowaciałe łuski naskórka, płaskie komórki wierzchnie stale odpadają do jamy ustnej. Jest jedna różnica: komórki z nabłonka nierogowaciejącego i częściowo rogowaciejącego, złuszczając się, zachowują jądra. W całej jamie ustnej w nabłonku siedzą komórki prezentujące antygen, przybyłe z krwi, a śluzówka jest bogato unerwiona czuciowo.',
  la='epithelium stratificatum squamosum', en='~Stratified squamous epithelium',
  punkty=['rogowaciejący, częściowo rogowaciejący albo nierogowaciejący – zależnie od miejsca', 'budowa i rogowacenie jak w skórze (o niej mówi rozdział 18 podręcznika)'],
  swiat='Mozaika płaskich, miękkich komórek pod stopami; co chwilę któraś się odkleja i unosi; między nimi małe gwiaździste komórki odpornościowe.',
  polacz=['k-usta-sluzowka-wyscielajaca', 'k-usta-sluzowka-zujaca'])

J('k-usta-sluzowka-wyscielajaca', 'usta', 'sciana', 'policzek, dno jamy ustnej, podniebienie miękkie', 'Śluzówka wyściełająca', '317',
  'Miękko! Nabłonek nie rogowacieje, a pod śluzówką leży gruba podśluzowa z małymi gruczołami ślinowymi, które ją wciąż zwilżają.',
  'Na podniebieniu miękkim, policzkach i dnie jamy ustnej przeważa nabłonek wielowarstwowy płaski nierogowaciejący. Błona śluzowa leży tu na grubej błonie podśluzowej, w której tkwi wiele małych gruczołów ślinowych. Ich wydzielina stale zwilża powierzchnię śluzówki i leżącą w niej tkankę limfatyczną. Ta odmiana to śluzówka wyściełająca, miękka i wilgotna, w przeciwieństwie do twardej, rogowaciejącej śluzówki powierzchni żujących. Porównaj obie, przechodząc z policzka na dziąsło.',
  en='~Lining mucosa',
  swiat='Miękkie, uginające się podłoże w żywym różu z ujściami małych gruczołów, z których co chwilę wypływa kropla śliny; podniebienie miękkie porusza się jak żagiel.',
  polacz=['k-usta-sluzowka-zujaca'])

B('k-usta-tab-podniebienie', 'usta', 'sciana', 'sklepienie jamy ustnej', 'Podniebienie', '120–125',
  'Sklepienie jamy ustnej: z przodu twarde, oparte na kości, z tyłu miękkie, ruchomy fałd mięśniowy.', 'palatum', 'Palate',
  swiat='Wysklepiony strop: z przodu nieruchomy i twardy, z tyłu opadający jak żagiel; przy połykaniu tylna część ustawia się poziomo i zamyka drogę w górę.')

J('k-usta-sluzowka-zujaca', 'usta', 'sciana', 'podniebienie twarde i dziąsła', 'Śluzówka do żucia', '317',
  'Na dziąsłach i podniebieniu twardym nabłonek jest zrogowaciały i odporny na ścieranie. Pod śluzówką od razu okostna.',
  'Zrogowaciałe warstwy komórek lepiej znoszą ścieranie, dlatego najlepiej rozwijają się tam, gdzie żucie naciska najmocniej: na dziąsłach i podniebieniu twardym. To śluzówka powierzchni żujących. Jej blaszka właściwa spoczywa bezpośrednio na okostnej kości, bez miękkiej poduszki po drodze. Dlatego tutaj jest twardo, a śluzówka nie daje się przesuwać po kości. Zajrzyj na policzek, żeby poczuć różnicę: tam pod śluzówką leży gruba, miękka warstwa z gruczołami.',
  la='tunica mucosa masticatoria', en='~Masticatory mucosa',
  swiat='Twarde, bladoróżowe sklepienie z poprzecznymi fałdami podniebiennymi, które nie zapada się pod łapką; przy żuciu kęs ślizga się po nim.',
  polacz=['k-usta-sluzowka-wyscielajaca', 'k-zab-dziaslo'])

B('k-usta-tab-dno', 'usta', 'sciana', 'dno jamy ustnej pod uniesionym językiem', 'Okolica podjęzykowa', '119–120',
  'Dno jamy ustnej pod językiem; jego podstawą jest przepona jamy ustnej.', 'regio sublingualis', '~Sublingual region',
  swiat='Cienka, gładka śluzówka pod uniesionym językiem, pośrodku fałd wędzidełka; język co chwilę się unosi i opada.')

# ═════════════ JĘZYK ═════════════
B('k-jezyk-tab', 'usta', 'sciana', 'u podnóża języka, przy jego czubku', 'Język', '99–103',
  'Gruby fałd mięśniowy wypełniający jamę ustną: trzon to ok. 2/3, nasada 1/3, a dzieli je bruzda graniczna.', 'lingua', 'Tongue',
  swiat='Wielki, ruchomy pagórek pośrodku ust; porusza się łagodnymi falami i przesuwa grudki pokarmu.')

J('k-jezyk-grzbiet', 'usta', 'sciana', 'grzbiet języka, przy wejściu na język', 'Grzbiet języka', '318–319',
  'Z wierzchu język jest nierówny i pełen brodawek czterech rodzajów. Od spodu – gładki.',
  'Górna powierzchnia języka jest nieregularna. Na przednich dwóch trzecich stoją setki drobnych brodawek, czyli uwypukleń błony śluzowej o różnych kształtach i zadaniach. Są cztery rodzaje: nitkowate, grzybowate, liściaste i okolone. Dalej, za bruzdą w kształcie litery V, zaczyna się korzeń języka z migdałkami językowymi. Dolna powierzchnia języka jest natomiast gładka i pokryta błoną śluzową bez brodawek. Idąc naprzód, zobaczysz każdy rodzaj brodawki z bliska.',
  la='dorsum linguae', en='Dorsum of tongue',
  swiat='Grzbiet jak łąka wielu brodawek, za linią V guzowaty korzeń; z brzegu można zejść na gładki spód bez brodawek.',
  polacz=['k-jezyk-nitkowate', 'k-jezyk-grzybowate', 'k-jezyk-lisciaste', 'k-jezyk-okolone', 'k-gardlo-migdalek-jezykowy'])

J('k-jezyk-miesnie', 'usta', 'warstwa', 'wnętrze języka, między pęczkami mięśni', 'Mięśnie języka', '318',
  'Język to kłąb mięśni poprzecznie prążkowanych biegnących we wszystkich kierunkach. Dzięki temu przesuwa pokarm i wygina się, jak chce.',
  'Język to masa mięśni poprzecznie prążkowanych okryta błoną śluzową. Włókna biegną w nim we wszystkich kierunkach, dlatego jest tak ruchomy i może przesuwać pokarm przy żuciu i połykaniu. Blaszka właściwa śluzówki w wielu miejscach wnika w tkankę łączną leżącą między drobnymi pęczkami włókien mięśniowych. Dzięki temu śluzówka jest mocno spojona z mięśniowym rdzeniem i nie odkleja się ani nie ślizga po nim, gdy język pracuje.',
  la='musculi linguae', en='Muscles of tongue',
  swiat='Komora z plecionką pęczków w trzech kierunkach, które na zmianę grubieją i cienieją, bo język się wygina; od stropu schodzą między nimi jasne pasma tkanki łącznej.')

J('k-jezyk-nitkowate', 'usta', 'sciana', 'przednia część grzbietu języka', 'Brodawki nitkowate', '319',
  'Biały las spiczastych stożków. Mocno zrogowaciałe, dają szorstkość, która pomaga przesuwać pokarm przy żuciu.',
  'To najliczniejsze brodawki: wydłużone, stożkowate i ostro zakończone. Jak pozostałe są uniesieniem tkanki łącznej pokrytym nabłonkiem wielowarstwowym płaskim, ale tutaj nabłonek jest silnie zrogowaciały, przez co powierzchnia języka wygląda szaro albo białawo. Dzięki tym rogowym kolcom język jest szorstki i łatwiej przesuwa pokarm podczas żucia. Nie znajdziesz na nich kubków smakowych: smakiem zajmują się ich sąsiadki, a one dbają o tarcie.',
  la='papillae filiformes', en='Filiform papillae',
  swiat='Gęste, miękkie, białawe stożki wyższe od maskotki, uginające się przy chodzeniu; co jakiś czas przesuwa się po nich kęs.')

J('k-jezyk-grzybowate', 'usta', 'sciana', 'rozsiane między nitkowatymi na grzbiecie', 'Brodawki grzybowate', '318–319',
  'Zaokrąglone „grzybki” rozrzucone wśród białych stożków. Jest ich dużo mniej, ale mają kubki smakowe, których stożkom brak.',
  'Są dużo mniej liczne niż nitkowate i rozproszone między nimi po całej powierzchni grzbietowej. Kształtem przypominają grzyb. Nabłonek rogowacieje tu tylko lekko, a w środku biegnie rdzeń z blaszki właściwej, dobrze unaczyniony i unerwiony. Mają kubki smakowe, według podpisu ryciny niewiele, a na nitkowatych nie ma ich wcale. Spośród czterech odmian łatwo je wypatrzyć: ich kopulaste czubki wystają spomiędzy spiczastych, białawych nitek.',
  la='papillae fungiformes', en='Fungiform papillae',
  swiat='Pojedyncze, czerwonawe kopułki na trzonkach między białymi stożkami; na szczycie maleńkie otworki kubków.')

J('k-jezyk-lisciaste', 'usta', 'zachylek', 'równoległe rowki na bocznych brzegach języka, przed bruzdą graniczną', 'Brodawki liściaste', '318–319',
  'Po bokach języka równoległe grzbiety jak kartki w książce. Najlepiej rozwinięte u małych dzieci; u starszych ludzi prawie zanikają.',
  'Brodawki liściaste to kilka równoległych grzbietów po bokach języka, ułożonych przed bruzdą graniczną. Najlepiej widać je u małych dzieci. U dorosłych, a zwłaszcza u osób starszych, są zwykle szczątkowe. Także na nich siedzi wiele kubków smakowych. Możesz wskoczyć w szczelinę między dwoma grzbietami i rozejrzeć się: po obu stronach masz nabłonek, w którym tkwią kubki, a z brzegu języka widać już łuki w stronę gardła.',
  la='papillae foliatae', en='Foliate papillae',
  swiat='Kilka wąskich, równoległych rowków, do których można wskoczyć; w ściankach jasne, owalne kubki.')

J('k-jezyk-okolone', 'usta', 'sciana', 'rząd brodawek w kształcie V tuż przed bruzdą graniczną', 'Brodawki okolone', '318–319',
  'Największe brodawki: 8–12 w linii V, każda otoczona głębokim rowkiem. Po bokach mają mnóstwo kubków smakowych.',
  'Brodawki okolone są największe: mają 1–3 mm średnicy. Jest ich 8–12 i stoją w linii w kształcie litery V przed bruzdą graniczną. Każda siedzi w głębokiej szczelinie, jakby w fosie. Na obu bocznych ścianach ma liczne kubki smakowe, a do szczeliny uchodzą małe gruczoły ślinowe. Właśnie te dwie cechy, kubki po bokach i gruczoły przy szczelinie, pozwalają rozpoznać ją w preparacie.',
  la='papillae vallatae', en='Vallate papillae',
  swiat='Wysokie, płaskie „wyspy” otoczone fosą, ułożone w V przed guzowatym korzeniem; po fosie można popływać.',
  polacz=['k-jezyk-ebner', 'k-jezyk-kubek'])

J('k-jezyk-ebner', 'usta', 'gruczol', 'dno rowka brodawki okolonej, ujście przewodu gruczołu', 'Gruczoły von Ebnera', '319',
  'Z dna fosy wypływa surowiczy płyn. Płucze kubki smakowe, żeby mogły poczuć kolejny smak.',
  'Kilka małych, surowiczych gruczołów ślinowych von Ebnera uchodzi przewodami do głębokiego rowka wokół każdej brodawki okolonej. Ich wodnista wydzielina stale przepływa przez szczelinę, więc płyn przy kubkach smakowych wciąż się odnawia, resztki jedzenia znikają i kubki mogą odebrać nowy bodziec. Wydzielina tych i innych drobnych gruczołów ślinowych zawiera lipazę. Zapobiega ona tworzeniu się na tych strukturach hydrofobowego, czyli odpychającego wodę, osadu, który utrudniałby smakowanie.',
  la='glandulae gustatoriae', en='Gustatory gland',
  swiat='Z dna fosy co chwilę tryska strumyk przejrzystego płynu, który porywa okruszki i lekko unosi maskotkę; obok wejście w wąski przewód do grona surowiczego gruczołu.')

J('k-jezyk-kubek', 'usta', 'sciana', 'boczna ściana brodawki okolonej', 'Kubek smakowy', '318–319',
  'Owalne „pączki” w nabłonku rozpoznają chemiczny skład jedzenia. Na jednej brodawce okolonej jest ich ok. 250.',
  'Kubki smakowe to owalne struktury wtopione w nabłonek wielowarstwowy płaski języka. Rozpoznają ogólny skład chemiczny tego, co jesz. Najwięcej ma ich brodawka okolona: na jej bocznej powierzchni około 250. Dużo jest ich też na grzybowatych i liściastych, ale na zrogowaciałych nitkowatych nie ma ich wcale. Trafiają się również poza brodawkami, na grzbiecie i bokach języka, gdzie stale płuczą je małe gruczoły ślinowe. W preparacie widać je już przy małym powiększeniu jako skupienia komórek.',
  la='caliculus gustatorius', en='~Taste bud',
  swiat='Jasne, owalne pączki wrośnięte w ciemniejszy nabłonek, na czubku maleńki otworek.',
  polacz=['k-jezyk-por', 'k-jezyk-komorki'])

J('k-jezyk-por', 'usta', 'wejscie', 'otwór smakowy, przez który maskotka wślizguje się do kubka', 'Otwór smakowy', '320',
  'Otwór ma ok. 2 µm. Sterczą w nim mikrokosmki komórek smaku i łapią cząsteczki rozpuszczone w ślinie.',
  'Żeby coś posmakować, trzeba to najpierw rozpuścić. Cząsteczki pokarmu rozpuszczone w ślinie docierają do otworu (poru) smakowego o szerokości około 2 µm. Wystają przez niego mikrokosmki ze szczytowych końców komórek zmysłowych. To miejsce spotkania: cząsteczka trafia na mikrokosmek i pobudza receptor smaku, który komórka zmysłowa wystawia na powierzchnię. W preparacie przy dużym powiększeniu widać ten otwór oraz wydłużone jądra komórek zmysłowych i podporowych. Dopiero stąd sygnał idzie w dół, do nerwu.',
  la='porus gustatorius', en='Taste pore',
  swiat='Wąska studzienka, u góry korona sterczących włosków; kolorowe drobinki rozpuszczone w ślinie przywierają do nich i rozbłyskują.')

J('k-jezyk-komorki', 'usta', 'komorka', 'wnętrze kubka smakowego', 'Komórki kubka', '319–320',
  'Stoisz w środku pączka z 50–100 komórek. Około połowa to komórki smaku, które żyją tylko 7–10 dni.',
  'W kubku jest 50–100 komórek. Mniej więcej połowa to wydłużone komórki zmysłowe, które żyją zaledwie 7–10 dni. Obok stoją smukłe komórki podporowe (ich rola nie jest dobrze poznana) i komórki jeszcze niedojrzałe. Na dnie leżą wolno dzielące się komórki macierzyste, z których może powstać każdy typ komórek kubka. Cały pączek spoczywa na błonie podstawnej. Przez nią wchodzą dośrodkowe włókna czuciowe i tworzą synapsy z komórkami zmysłowymi.',
  en='~Cells of taste bud',
  swiat='Zamknięta, bulwiasta komnata z długich komórek jak płatki; na dnie okrągłe komórki macierzyste, przez podłogę wchodzą świecące włókna nerwowe i dotykają komórek smaku.',
  polacz=['k-jezyk-smaki'])

J('k-jezyk-smaki', 'usta', 'komorka', 'u podstawy komórki zmysłowej, przy synapsie', 'Pięć smaków', '320',
  'Słony, kwaśny, słodki, gorzki, umami. Każdy pobudza komórkę, a ta nerw, który niesie wiadomość do mózgu.',
  'Kubki wykrywają co najmniej pięć kategorii smaku. Słony i kwaśny działają przez kanały jonowe: do komórki płyną jony. Słodki, gorzki i umami wiążą się z receptorami sprzężonymi z białkiem G. Gdy substancja połączy się z receptorem, komórka zmysłowa się depolaryzuje i pobudza włókna czuciowe, które niosą informację do mózgu. Umami to po japońsku „smaczny”. Sam kubek nie wystarczy, żeby świadomie poczuć smak potrawy: potrzebny jest także węch i inne zmysły.',
  tab=[['Smak', 'Co go wywołuje', 'Jak działa'], ['słony', 'jony sodu', 'kanały jonowe'], ['kwaśny', 'jony wodorowe z kwasów', 'kanały jonowe'], ['słodki', 'cukry i związki pokrewne', 'receptor z białkiem G'], ['gorzki', 'alkaloidy, niektóre toksyny', 'receptor z białkiem G'], ['umami', 'aminokwasy, np. glutaminowy i asparaginowy', 'receptor z białkiem G']],
  swiat='Pięć kolorów drobinek płynie ku mikrokosmkom; po zetknięciu w dół komórki biegnie błysk do włókna nerwowego.')

J('k-jezyk-zakazenia', 'usta', 'sciana', 'grzbiet i brzegi języka', 'Zakażenia na języku', '321',
  'Obrona jamy ustnej nie zatrzyma wszystkiego: na języku mogą pojawić się pleśniawki albo białe plamy po bokach.',
  'Śluzówka ust ma własne komórki odpornościowe, ale nie chroni przed każdym drobnoustrojem. Dwie zmiany łatwo zobaczyć na języku. Pleśniawki to białe plamki na grzbiecie, przypominające ścięte mleko; wywołuje je drożdżak Candida albicans i zwykle pojawiają się u noworodków oraz u osób z niedoborami odporności. Białe naloty po bokach języka, które podręcznik nazywa leukoplakią, może wywołać wirus Epsteina–Barr. Pleśniawki pokazują, jak dużo zależy od sprawnej odporności.',
  klin='Pleśniawki: białe plamki jak ścięte mleko na grzbiecie języka (Candida albicans), zwykle u noworodków i przy niedoborach odporności. Białe naloty po bokach języka (w podręczniku: leukoplakia) może wywołać wirus Epsteina–Barr.',
  swiat='W świecie niczego chorego nie pokazujemy; wystarczy karta.')

# ═════════════ GARDŁO ═════════════
B('k-gardlo-tab-ciesn', 'gardlo', 'wejscie', 'cieśń gardła, tylne wyjście z jamy ustnej', 'Cieśń gardła', '30–31, 125',
  'Tylne wyjście z jamy ustnej: między podniebieniem miękkim z języczkiem, łukami podniebiennymi i nasadą języka.', 'isthmus faucium', 'Isthmus of fauces',
  swiat='Brama z łukami po bokach i języczkiem u góry; łuki zwężają się i rozszerzają przed kęsem.')

B('k-gardlo-tab', 'gardlo', 'sciana', 'ściana części ustnej gardła', 'Gardło', '134–135',
  'Mięśniowa cewa od podstawy czaszki do poziomu szóstego kręgu szyjnego, ok. 13 cm; tu krzyżują się drogi pokarmu i powietrza.', 'pharynx', 'Pharynx',
  swiat='Rura otwarta z trzech stron: w górę ku nosowi, w przód do ust i w dół ku przełykowi i krtani; przy połykaniu podniebienie miękkie i nagłośnia zamykają boczne drogi.')

J('k-gardlo-migdalek-jezykowy', 'gardlo', 'sciana', 'korzeń języka za bruzdą graniczną', 'Migdałek językowy', '318',
  'Za linią V brodawki się kończą. Te duże guzy na korzeniu języka to migdałki językowe.',
  'Tylna jedna trzecia języka, czyli jego korzeń, nie ma brodawek. Zamiast nich leżą tam duże migdałki językowe. Od przedniej, brodawkowanej części oddziela je zagłębienie w kształcie litery V, czyli bruzda graniczna, przed którą stoją brodawki okolone. Migdałki to skupiska tkanki limfatycznej, a więc należą do obrony śluzówki, o której mowa w dalszych kartach o MALT. Stoją tuż przy wejściu, przez które do przewodu wpada wszystko, co jesz.',
  la='tonsilla lingualis', en='Lingual tonsil',
  swiat='Pagórkowaty teren z płaskimi guzkami, w każdym mały otworek prowadzący do krótkiej, ślepej zatoki; w dole widać wejście do gardła.',
  polacz=['k-ogol-malt'])

J('k-gardlo-sluzowka', 'gardlo', 'sciana', 'boczna ściana części ustnej gardła', 'Śluzówka gardła', '317',
  'Miękka śluzówka, nierogowaciejący nabłonek i dużo małych gruczołów ślinowych pod spodem, tak jak na policzku.',
  'Gardło wyściela ten sam rodzaj śluzówki co policzki i dno jamy ustnej, czyli śluzówka wyściełająca. Przeważa w niej nabłonek wielowarstwowy płaski nierogowaciejący, a pod błoną śluzową leży gruba warstwa podśluzowa z licznymi małymi gruczołami ślinowymi. Ich wydzielina stale zwilża śluzówkę i jej tkankę limfatyczną. Porównaj to z twardym, rogowaciejącym podniebieniem z początku spaceru: tam kęs trze mocno, tu śluzówka jest miękka i wilgotna.',
  la='tunica mucosa pharyngis', en='Mucosa of pharynx',
  swiat='Gładka, wilgotna, różowa ściana; przy każdym przełknięciu fala skurczu przesuwa się w dół ku przełykowi.',
  polacz=['k-usta-sluzowka-wyscielajaca', 'k-przelyk-polykanie'])

J('k-gardlo-zapalenie', 'gardlo', 'sciana', 'przy migdałkach w cieśni gardła', 'Zapalenie gardła i migdałków', '321',
  'Zapalenie gardła i migdałków często wywołuje paciorkowiec Streptococcus pyogenes.',
  'Układ odpornościowy jamy ustnej i gardła nie zatrzyma każdego napastnika. Zapalenie gardła i zapalenie migdałków są często spowodowane przez bakterię Streptococcus pyogenes, czyli paciorkowca ropnego, który rozkłada krwinki czerwone (beta-hemolizujący). Na co dzień śluzówka i jej tkanka limfatyczna mają do czynienia z tysiącami rodzajów drobnoustrojów z pokarmu i napojów. Większość z nich nie szkodzi, ale ta obrona ma swoje granice i czasem przegrywa.',
  klin='Zapalenie gardła i migdałków często wywołuje Streptococcus pyogenes (paciorkowiec ropny, beta-hemolizujący).',
  swiat='Dwa migdałki podniebienne po bokach, między łukami; bez widoku choroby.')

# ═════════════ ZĘBY ═════════════
B('k-zab-tab', 'usta', 'sciana', 'między dwoma łukami zębowymi', 'Zęby', '38–39',
  'Dwa łukowate szeregi zębów w zębodołach szczęk i żuchwy, na granicy przedsionka i jamy ustnej właściwej.', 'dentes', 'Teeth',
  swiat='Dwa łuki zębów dookoła; przy żuciu dolny łuk opuszcza się i unosi, zęby zwierają się z cichym stuknięciem.')

J('k-zab-uzebienie', 'usta', 'sciana', 'na środku łuków zębowych', '32 zęby stałe', '320',
  'Dwa symetryczne łuki, górny i dolny. W każdej ćwiartce 2 siekacze, kieł, 2 przedtrzonowce i 3 trzonowce.',
  'Dorosły ma 32 zęby stałe w dwóch łukach, w szczęce i w żuchwie, symetrycznych po prawej i lewej stronie. W każdej ćwiartce jest ich osiem: dwa siekacze, jeden kieł, dwa zęby przedtrzonowe i trzy trzonowe. Dwadzieścia z nich zastępuje zęby mleczne, czyli uzębienie pierwotne. Pozostałych dwanaście to trzonowce, które nie miały mlecznych poprzedników i wyrastają od razu jako stałe. Kiedy który się pojawia, zobaczysz przy końcu łuku.',
  la='dentes permanentes', en='Permanent teeth',
  tab=[['W jednej ćwiartce', 'Liczba'], ['siekacze', '2'], ['kieł', '1'], ['zęby przedtrzonowe', '2'], ['zęby trzonowe', '3'], ['razem', '8']],
  swiat='Dwa łuki białych zębów dookoła: górny nad głową, dolny pod nogami; przy żuciu dolny się opuszcza i unosi.',
  polacz=['k-zab-wyrzynanie'])

J('k-zab-wyrzynanie', 'usta', 'sciana', 'na końcu łuku, przy zębie mądrości', 'Kiedy wyrastają zęby', '320',
  'Stałe zęby wyrzynają się od ok. 6. roku życia; trzeci trzonowiec, ząb mądrości, dopiero w wieku 17–25 lat.',
  'Każdy ząb stały ma swój termin. Najpierw, w wieku około 6–7 lat, pojawiają się pierwsze trzonowce i dolne siekacze środkowe. Potem przychodzą kolejne siekacze, kły i przedtrzonowce. Drugie trzonowce wychodzą około 11–13 lat, a trzecie dopiero między 17. a 25. rokiem życia. Łuk górny i dolny nie zawsze idą równo, a dokładne liczby dla obu znajdziesz w tabeli poniżej. Ponieważ zęby stałe wyrzynają się stopniowo, przez kilka lat w ustach sąsiadują ze sobą zęby mleczne i stałe.',
  en='~Tooth eruption',
  tab=[['Ząb', 'Górny (lata)', 'Dolny (lata)'], ['siekacz środkowy', '7–8', '6–7'], ['siekacz boczny', '8–9', '7–8'], ['kieł', '11–12', '9–10'], ['1. przedtrzonowy', '10–11', '10–12'], ['2. przedtrzonowy', '10–12', '11–12'], ['1. trzonowy', '6–7', '6–7'], ['2. trzonowy', '12–13', '11–13'], ['3. trzonowy', '17–25', '17–25']],
  swiat='Rząd zębów od siekaczy po ząb mądrości; po „więcej” podświetlają się po kolei w kolejności wyrzynania.',
  polacz=['k-zab-zawiazki'])

J('k-zab-budowa', 'usta', 'sciana', 'przy jednym dolnym trzonowcu', 'Korona, szyjka, korzeń', '320',
  'Nad dziąsłem korona w szkliwie, przy dziąśle szyjka, w kości korzeń. Większość zęba to zębina.',
  'Ząb ma koronę wystającą nad dziąsło, nieco zwężoną szyjkę, do której dziąsło ściśle przylega, i jeden lub kilka korzeni dokładnie wpasowanych w zębodoły w kościach szczęk. Koronę okrywa bardzo twarde, bezkomórkowe szkliwo, a korzeń cement, czyli tkanka podobna do kości. Oba pokrycia spotykają się w szyjce. Większość masy zęba, także większość szyjki i korzenia, to zmineralizowana zębina, która otacza komorę zęba. Wszystkie zęby powstają podobnie i mają podobną budowę mikroskopową.',
  la='corona, cervix, radix dentis', en='Crown, neck and root of tooth',
  swiat='Wielki ząb jak wieża: lśniąca korona, przy dziąśle lekkie przewężenie, niżej korzeń znika w dziąśle i kości. Obok szczelina dziąsłowa zaprasza do wejścia.',
  polacz=['k-zab-przyzebie', 'k-zab-szkliwo'])

J('k-zab-szkliwo', 'usta', 'sciana', 'powierzchnia korony', 'Szkliwo', '321',
  'Najtwardsze, co masz w ciele: w 96% hydroksyapatyt, prawie bez białek i bez kolagenu. Fluor wzmacnia je przed kwasami.',
  'Szkliwo to najtwardszy materiał w ludzkim ciele. W 96% jest to hydroksyapatyt wapnia, a tylko 2–3% to substancje organiczne, z bardzo niewielką ilością białek i bez ani jednego włókna kolagenowego. W kryształy mogą się wbudować albo przyczepić do nich inne jony, na przykład fluorkowe. Powstaje wtedy fluoroapatyt, który lepiej opiera się kwasom wytwarzanym przez drobnoustroje, dlatego fluor dodaje się do past do zębów i do wody pitnej.',
  la='enamelum', en='Enamel',
  swiat='Gładka, perłowa ściana korony; na niej drobne kolonie bakterii puszczają „kwaśne bąbelki”, które nie ruszają miejsc wzmocnionych fluorem (delikatnie, bez widoku próchnicy).',
  polacz=['k-zab-pryzmaty', 'k-zab-ameloblasty'])

J('k-zab-pryzmaty', 'usta', 'warstwa', 'wnętrze szkliwa, między pryzmatami', 'Pryzmaty szkliwa', '321–323',
  'Szkliwo to ciasno ułożone słupki grubości ok. 5 µm biegnące przez całą jego grubość. Ich równoległy układ daje siłę.',
  'Szkliwo składa się z zazębiających się słupków: pryzmatów. Każdy ma około 5 µm średnicy, biegnie przez całą grubość szkliwa (średnio 2 mm) i otoczony jest cieńszą warstwą szkliwa bez pryzmatów. Są ściśnięte i równoległe, dzięki czemu szkliwo znosi wielkie siły żucia. Każdy pryzmat to dzieło jednej komórki, ameloblastu. W gotowym szkliwie nie ma już żadnych wypustek komórkowych. Skośne linie w poprzek to przyrostowe linie wzrostu: ślad, że macierz odkładano cyklami.',
  la='prismata enameli', en='~Enamel rods',
  punkty=['Na szlifie zęba w zębinie widać długie kanaliki, a w szkliwie słabo widoczne pryzmaty biegnące w tę samą stronę', 'W preparacie po odwapnieniu (do krojenia na mikrotomie) szkliwo znika całkowicie'],
  swiat='Korytarz między równoległymi, przezroczystymi słupkami; w poprzek biegną delikatne, skośne pasma przyrostu. Żadnych komórek w środku.')

J('k-zab-ameloblasty', 'usta', 'warstwa', 'tuż pod powierzchnią szkliwa; historia jego budowy', 'Ameloblasty, budowniczowie szkliwa', '321–323',
  'Szkliwo zbudowały wysokie komórki, ameloblasty. Przy wyrzynaniu zęba giną, więc nowe szkliwo już nie powstaje.',
  'W zawiązku zęba macierz pryzmatów wydzielają ameloblasty: wysokie, spolaryzowane komórki wyspecjalizowanego nabłonka narządu szkliwotwórczego, połączone w warstwę, u podstawy otoczoną tkanką łączną. Szczytami są zwrócone ku odontoblastom i z początku dotykają zębiny. Z ich wypustek (Tomesa), pełnych ziarnistości z białkami, wychodzi macierz bez kolagenu, za to bogata w białka, przede wszystkim amelogeninę. To małe białko (20 kD) szybko rozpoczyna tworzenie hydroksyapatytu i kieruje wzrostem kryształów oraz wydłużaniem pryzmatów. Macierz mineralizuje błyskawicznie. Podczas wyrzynania zęba cała warstwa ameloblastów wokół korony ginie.',
  la='ameloblasti', en='~Ameloblasts',
  swiat='W dorosłym zębie ameloblastów nie ma, więc w świecie ich nie pokazujemy; schemat tylko w karcie.')

J('k-zab-zawiazki', 'usta', 'warstwa', 'przy wierzchołkach korzeni: tu w dzieciństwie czekały zawiązki zębów stałych', '52 zawiązki zębów', '321, 324',
  'W rozwijających się ustach powstają 52 zawiązki: 20 mlecznych i 32 stałych. Mleczne wyrzynają się od ok. 6. miesiąca.',
  'Ząb budują różne tkanki. Ameloblasty pochodzą z ektodermy wyściełającej jamę ustną zarodka, a odontoblasty z wędrujących komórek grzebieni nerwowych. Miazga powstaje z mezenchymy brodawki zęba: tekst podręcznika wyprowadza większość jej tkanek z mezodermy, ale podpis ryciny wymienia tam też komórki grzebienia nerwowego. Razem te tkanki tworzą w rozwijającej się jamie ustnej 52 zawiązki: 20 mlecznych i 32 stałych. Mleczne kończą rozwój i zaczynają się wyrzynać około 6. miesiąca życia. Zawiązki stałych zatrzymują się na etapie dzwonu i czekają do około 6. roku życia, aż zaczną wypadać mleczne.',
  en='~Tooth germs',
  swiat='W dorosłym zębodole nie ma zawiązków; tylko karta z małym schematem.',
  polacz=['k-zab-rozwoj-dzwon'])

J('k-zab-rozwoj-dzwon', 'usta', 'warstwa', 'w dziąśle nad korzeniami; historia powstawania zęba', 'Narząd szkliwotwórczy', '324',
  'Ząb zaczyna się w zarodku: nabłonek ust wrasta w głąb i tworzy „dzwon” w kształcie kieliszka z nóżką.',
  'Jeszcze przed urodzeniem nabłonek ektodermalny jamy ustnej wrasta w mezenchymę rozwijających się szczęk. W miejscach przyszłych zębów komórki intensywnie się dzielą i układają w narząd szkliwotwórczy, kształtem przypominający kieliszek lub dzwon. Jego nóżka, listewka zębowa, z początku łączy go z nabłonkiem ust. Najbardziej wewnętrzna warstwa dzwonu daje ameloblasty. Mezenchyma w jego wklęsłości to brodawka zębowa: są w niej komórki grzebienia nerwowego, które stają się warstwą odontoblastów stykającą się ze szczytami ameloblastów.',
  la='organum enameleum', en='~Enamel organ',
  swiat='Tylko w karcie: schemat dzwonu z listewką; w świecie nic się nie zmienia.',
  polacz=['k-zab-rozwoj-warstwy'])

J('k-zab-rozwoj-warstwy', 'usta', 'warstwa', 'w dziąśle nad korzeniami; dalszy ciąg historii', 'Od dzwonu do zęba', '324',
  'Odontoblasty i ameloblasty odsuwają się od siebie: pierwsze budują zębinę, drugie szkliwo, słupek po słupku.',
  'W dzwonie ameloblasty od zewnętrznego nabłonka narządu dzieli szeroka strefa bogata w glikozaminoglikany z nielicznymi, luźnymi komórkami. Dookoła jest mezenchyma, miejscami już kostniejąca na podłożu błoniastym. Odontoblasty to obwodowe komórki brodawki, na wprost ameloblastów; reszta brodawki, bogata w komórki, stanie się miazgą. Gdy zaczną wydzielać prezębinę, obie warstwy się rozsuwają, a dotyk zębiny skłania każdy ameloblast do tworzenia swojego pryzmatu. Wolniej wapniejąca substancja międzypryzmatyczna spaja słupki w mocną, litą masę. Mezenchyma tuż wokół dzwonu daje komórki cementu i inne tkanki przyzębia.',
  punkty=['Szkliwo powstaje tylko do chwili tuż przed wyrznięciem zęba', 'Zębina narasta także po wyrznięciu, aż ząb zostanie w pełni ukształtowany', 'W końcowej fazie narząd szkliwotwórczy jest dużo cieńszy, a ameloblasty leżą blisko powstającej kości'],
  swiat='Tylko w karcie: dwa rzędy komórek oddalające się od siebie, między nimi rosnące warstwy zębiny i szkliwa.')

J('k-zab-przyzebie', 'usta', 'wejscie', 'przy szyjce zęba, przed wejściem w przyzębie', 'Przyzębie', '324–325',
  'Cztery rzeczy trzymają ząb: cement, ozębna, kość zębodołu i dziąsło. Teraz schodzimy między nie.',
  'Przyzębie to wszystko, co utrzymuje zęby w szczęce i żuchwie. Składa się z czterech elementów: cementu na korzeniu, ozębnej, czyli więzadła, kości wyrostka zębodołowego oraz dziąsła, które okrywa całość z góry. To dzięki ozębnej ząb może się lekko poruszać, a kość jest chroniona przed powtarzającym się naciskiem żucia. Zejdź teraz przez szczelinę dziąsłową: po kolei zobaczysz każdą z tych czterech tkanek z bliska.',
  la='periodontium', en='Periodontium',
  swiat='Od góry: różowe dziąsło, przy szyjce zęba rowek jako wejście; niżej korytarz ozębnej między cementem a kością.',
  polacz=['k-zab-dziaslo', 'k-zab-szczelina', 'k-zab-ozebna', 'k-zab-cement', 'k-zab-kosc'])

J('k-zab-dziaslo', 'usta', 'sciana', 'dziąsło przy szyjce zęba', 'Dziąsło', '325',
  'Mocno przyrośnięte do okostnej. Od strony ust rogowacieje, od strony zęba już nie.',
  'Dziąsło pokrywa nabłonek wielowarstwowy płaski mocno przyłączony do okostnej szczęki i żuchwy. Od strony jamy ustnej rogowacieje, a od strony szczeliny dziąsłowej nie. Pod nabłonkiem leży blaszka właściwa z tkanki łącznej, która przechodzi w okostną kości wyrostka. Wolny brzeg dziąsła tworzy niewielką bruzdę. W preparacie odwapnionego zęba ten wolny brzeg leży na wprost zębiny, ponieważ szkliwo zostało rozpuszczone podczas odwapniania.',
  la='gingiva', en='Gingiva',
  swiat='Jędrna, bladoróżowa opaska przytulona do szyjki zęba, przy brzegu płytka bruzdka.')

J('k-zab-szczelina', 'usta', 'zachylek', 'szczelina między szyjką zęba a dziąsłem', 'Szczelina dziąsłowa', '321–325',
  'Wąska fosa wokół szyjki, do 3 mm. Na jej dnie nabłonek łączący trzyma się zęba hemidesmosomami.',
  'Między szkliwem a nabłonkiem dziąsła biegnie szczelina dziąsłowa, otaczająca szyjkę zęba i głęboka do 3 mm. Wyspecjalizowany fragment jej nabłonka to nabłonek łączący. Ze szkliwem łączy go zredukowany nabłonek szkliwa albo oszkliwie. Na tym styku leży gruba błona podstawna, a komórki nabłonka łączącego są do niej przyczepione licznymi hemidesmosomami. Zatrzymaj się tu na chwilę: głębiej zaczyna się ozębna, a to, jak głęboka jest ta fosa, mówi dentyście dużo o zdrowiu przyzębia.',
  la='sulcus gingivalis', en='Gingival sulcus',
  klin='Choroby przyzębia: zapalenie dziąseł, a gdy sięga głębiej, zapalenie przyzębia. Zwykle to zakażenia bakteryjne przy słabej higienie jamy ustnej. Przewlekłe zapalenie przyzębia osłabia więzadła ozębnej i ząb może się obluzować. Głębokość szczeliny mierzona w badaniu stomatologicznym to ważny wskaźnik potencjalnej choroby.',
  swiat='Rowek otaczający ząb jak fosa, do którego można wskoczyć; na dnie komórki przylegają do zęba „guzikami” (hemidesmosomy); po „więcej” sonda stomatologa mierzy głębokość.')

J('k-zab-cement', 'usta', 'warstwa', 'powierzchnia korzenia w zębodole', 'Cement', '324–325',
  'Cienka warstwa podobna do kości, ale bez naczyń. Najgrubsza przy czubku korzenia; w jamkach siedzą cementocyty.',
  'Cement okrywa zębinę korzenia. Budową przypomina kość, ale nie ma naczyń. Wydzielają go cementoblasty, duże, wydłużone komórki, i tworzą cienką warstwę, najgrubszą wokół wierzchołka korzenia. Uwięzione w nim cementocyty leżą w jamkach i mają wypustki w kanalikach, zwłaszcza te blisko powierzchni. Cement jest stabilniejszy od kości, ale też się powoli przebudowuje: cementocyty regulują stan otaczającej macierzy i reagują na naprężenia, gdy ząb jest obciążany.',
  la='cementum', en='Cement',
  swiat='Matowa, kremowa skorupa korzenia z małymi jamkami i gwiaździstymi komórkami; wychodzą z niej grube pęczki włókien ku kości.')

J('k-zab-ozebna', 'usta', 'warstwa', 'przestrzeń między korzeniem a kością zębodołu', 'Ozębna', '321–325',
  'Włókna Sharpeya łączą cement z kością. Ząb może się lekko ruszać, a kość jest chroniona przed naciskiem.',
  'Ozębna, czyli więzadło ozębinowe, to włóknista tkanka łączna z pęczkami kolagenu (włóknami Sharpeya), które wnikają z jednej strony w cement, z drugiej w kość zębodołu; tak utrzymują ząb w szczęce. W odróżnieniu od zwykłych więzadeł ma dużo komórek, naczyń i nerwów, więc nie tylko mocuje, ale też odżywia i daje czucie. Dopuszcza niewielki ruch zęba i chroni wyrostki zębodołowe przed powtarzającym się naciskiem. Ma 150–350 µm, prawie równo wzdłuż korzenia, a z wiekiem się zwęża.',
  la='ligamentum periodontale', en='Periodontal ligament',
  punkty=['W preparacie widać w więzadle liczne naczynia; samo więzadło wrasta w kość zębodołu, a po drugiej stronie przechodzi w cement', 'W świetle spolaryzowanym widać ciągłość włókien kolagenu kości i więzadła'],
  swiat='Korytarz dookoła korzenia wypełniony ukośnymi linami włókien między cementem a kością; przy zgryzie liny naprężają się, a ząb delikatnie się ugina.')

J('k-zab-kosc', 'usta', 'warstwa', 'ściana zębodołu', 'Kość zębodołu', '325',
  'Ta kość ciągle się przebudowuje. Ozębna otacza ją i pełni rolę jej okostnej.',
  'Kość wyrostka zębodołowego nie jest zwykłą, dojrzałą kością blaszkowatą. Przebudowa nigdy się tu nie kończy: osteoblasty i osteocyty wciąż odnawiają macierz. Kość otacza ozębna, która zastępuje jej okostną, a po drugiej stronie przechodzi w cement korzenia tego samego zęba. Pęczki kolagenu z więzadła wnikają w tę kość i w ten sposób łączą ją z cementem. Widać więc, że włókna, kość i cement działają jak jeden układ, który mocuje ząb i pozwala mu minimalnie pracować.',
  la='processus alveolaris', en='Alveolar process',
  swiat='Porowata, kremowa ściana z komórkami kostnymi i budowniczymi na powierzchni, dokładającymi świeże łaty; wbite w nią liny włókien.')

J('k-zab-kanal', 'usta', 'wejscie', 'otwór wierzchołka korzenia; wejście do zęba od dołu', 'Kanał korzenia', '320–321',
  'Tunel w korzeniu prowadzi od otworu na wierzchołku do komory. Tędy wchodzą do zęba naczynia i nerwy.',
  'Komora zęba zwęża się w każdym korzeniu w kanał korzenia, który biegnie aż do otworu wierzchołkowego na końcu korzenia. Przez ten otwór przechodzą do jamy zęba i z niej naczynia krwionośne i chłonne oraz włókna nerwowe. Wpełznij tunelem do środka: obok ciebie biegną te same przewody, które karmią miazgę i dają zębowi czucie. Tuż przy wejściu, na wierzchołku korzenia, cement jest najgrubszy.',
  la='canalis radicis dentis', en='Root canal',
  swiat='Wąski, kręty tunel od otworu na końcu korzenia w górę do komory; w nim splecione naczynie czerwone, niebieskie, chłonne i nerw.',
  polacz=['k-zab-miazga'])

J('k-zab-miazga', 'usta', 'zachylek', 'komora zęba, wewnątrz korony', 'Miazga zęba', '320',
  'Jesteś w komorze zęba. Miękka, żywa tkanka pełna naczyń i nerwów.',
  'W środku zęba, w komorze otoczonej zębiną, leży miazga. To głównie mezenchymalna tkanka łączna luźna: dużo istoty podstawowej, cienkie włókna kolagenowe, fibroblasty i mezenchymalne komórki macierzyste. Jest bardzo dobrze unaczyniona i unerwiona. Na jej brzegu stoją rzędem odontoblasty, które wysyłają wypustki w zębinę. W dół z komory prowadzą kanały korzeni, a nimi przychodzą naczynia i nerwy. Dzięki tej tkance ząb jest żywy i czuje.',
  la='pulpa dentis', en='Dental pulp',
  swiat='Jasnoróżowa, galaretowata jaskinia z cienkimi włóknami, naczyniami i siecią nerwów; ściany wyłożone wysokimi komórkami.',
  polacz=['k-zab-odontoblasty'])

J('k-zab-odontoblasty', 'usta', 'komorka', 'brzeg komory zęba', 'Odontoblasty', '321–324',
  'Rząd wysokich komórek wokół miazgi. Pochodzą z grzebienia nerwowego i przez całe życie dokładają zębinę.',
  'Komorę zęba otacza od środka szereg wysokich, spolaryzowanych komórek: to odontoblasty. Wywodzą się z czaszkowej części grzebienia nerwowego, a powstają w mezenchymie rozwijającej się miazgi. Spojone połączeniami tworzą warstwę bez błony podstawnej i specjalizują się w syntezie kolagenu oraz glikozaminoglikanów. Po ukształtowaniu zęba nie znikają: zostają w miazdze na całe życie, a ich wypustki, wciąż obecne w kanalikach, wytwarzają czynniki utrzymujące zębinę jako żywą tkankę. Stale dokładają prezębinę, przez co komora z wiekiem się zmniejsza, a po uszkodzeniu zęba są pobudzane do naprawy.',
  la='odontoblasti', en='~Odontoblasts',
  swiat='Palisada wysokich komórek z jądrami przy podstawie; od ich szczytów biegną długie nitki w ścianę zębiny, a przy nich świeża, jaśniejsza prezębina.',
  polacz=['k-zab-prezebina', 'k-zab-wypustki'])

J('k-zab-prezebina', 'usta', 'warstwa', 'strefa między odontoblastami a zębiną', 'Prezębina', '322–323',
  'Świeża, jeszcze miękka macierz z kolagenem. Po ok. dniu mineralizuje i staje się zębiną.',
  'Odontoblasty wydzielają tylko swoim szczytowym końcem, wprost na powierzchnię zębiny. Powstaje bogata w kolagen, jeszcze niezmineralizowana macierz: prezębina. Około dzień później wytrącają się w niej kryształy hydroksyapatytu i staje się zębiną. Wtedy w zwykłym barwieniu nie widać włókien kolagenu, a uwapniona macierz jest dużo bardziej kwasochłonna i barwi się zupełnie inaczej. W mikroskopie elektronowym widać granicę między wapniejącą zębiną a jeszcze niezwapniałą prezębiną.',
  la='praedentinum', en='~Predentin',
  swiat='Miękka, jasna warstewka przy komórkach, a dalej ciemniejsza, twarda zębina; granica przesuwa się bardzo powoli w stronę komory.')

J('k-zab-zebina', 'usta', 'warstwa', 'w ścianie zębiny', 'Zębina', '321',
  'Twardsza od kości: w 70% hydroksyapatyt, a w macierzy kolagen typu I i proteoglikany.',
  'Zębina to uwapniona tkanka twardsza od kości, w 70% zbudowana z hydroksyapatytu. W organicznej części macierzy są kolagen typu I i proteoglikany; dostarczają ich odontoblasty, przez swoje szczytowe końce i wypustki. Najpierw powstaje miękka prezębina, a potem mineralizuje, przy udziale pęcherzyków macierzy, podobnie jak osteoid przy tworzeniu kości. Przez całą grubość przebiegają kanaliki z wypustkami komórek, których ciała leżą na skraju miazgi. Sama zębina otacza komorę zęba i stanowi większość jego masy.',
  la='dentinum', en='Dentine',
  swiat='Twarda, żółtawobiała skała poprzebijana równoległymi kanalikami, w każdym nitka wypustki.',
  polacz=['k-zab-wypustki'])

J('k-zab-wypustki', 'usta', 'wejscie', 'wejście do kanalika zębinowego od strony komory', 'Kanaliki zębinowe', '321–323',
  'Cienkie rurki przez całą grubość zębiny, w każdej płyn i długa wypustka odontoblastu, włókno Tomesa.',
  'Ze szczytu każdego odontoblastu wyrasta długa wypustka (włókno Tomesa), która biegnie w kanaliku zębinowym przez całą grubość zębiny i wydłuża się, gdy zębina narasta. Tworzy się, gdy rusza wydzielanie prezębiny, i zostaje otoczona nową macierzą. Po drodze wysyła drobne gałązki do bocznych rozgałęzień kanalika i jest ważna dla utrzymania macierzy. Zawiera mikrotubule i pęcherzyki wydzielnicze, a w kanaliku otacza ją płyn. Kanaliki biegną nieprzerwanie przez całą warstwę zębiny.',
  la='canaliculi dentales', en='~Dentinal tubules',
  punkty=['Barwienie solami srebra pokazuje rozgałęzienia wypustek przy granicy ze szkliwem i boczne gałązki blisko komórki', 'Barwienie jąder uwidacznia połączenia wypustek z odontoblastami'],
  swiat='Długa, ciasna rura: maskotka idzie obok nitki wypustki zanurzonej w płynie; z rury odchodzą boczne rureczki.',
  polacz=['k-zab-czucie'])

J('k-zab-czucie', 'usta', 'komorka', 'w kanaliku blisko komory, przy włóknie nerwowym', 'Dlaczego ząb boli', '321–323',
  'Zimno, ciepło i kwas mogą wywołać w zębie ból. Przy wypustce biegnie bezmielinowe włókno nerwowe.',
  'Łyk czegoś zimnego, ciepłego albo kwaśnego (o niskim pH) może skończyć się bólem zęba. Miazga jest bardzo dobrze unerwiona. Bezmielinowe włókna nerwowe wnikają z niej w kanaliki zębinowe wzdłuż wypustek odontoblastów, w pobliżu komory. W mikroskopie elektronowym wypustka i włókno leżą tuż obok siebie przy prezębinie. Bodziec, na przykład zimno, dociera przez kanaliki, może działać na znajdujący się w nich płyn i w ten sposób pobudzać włókna.',
  swiat='Obok wypustki biegnie cienkie, świecące włókno nerwowe; gdy od strony korony nadchodzi chłód, płyn faluje i włókno rozbłyska.')

# ═════════════ PRZEŁYK: ściana w ogólnym planie ═════════════
J('k-ogol-warstwy', 'przelyk', 'warstwa', 'wejście w głąb ściany przełyku, przed pierwszą warstwą', 'Cztery warstwy ściany', '314–316',
  'Cała cewa ma wspólny plan: śluzówka, podśluzówka, mięśniówka i na zewnątrz surowicza (albo przydanka, jak tutaj). Światło zmienia szerokość, warstwy zostają.',
  'Wszystkie odcinki przewodu mają wspólne cechy. To cewa o świetle raz szerszym, raz węższym, a jej ściana ma cztery główne warstwy, licząc od światła: błonę śluzową, podśluzową, mięśniową i surowiczą. W każdym miejscu każda z nich ma swoje odmiany, ale kolejność pozostaje. Podręcznik pokazuje to na jelicie cienkim: pod śluzówką leży podśluzowa z gruczołami i splotem nerwowym, potem mięśnie okrężne i podłużne, a na zewnątrz surowicza.',
  en='~Layers of alimentary canal',
  swiat='Maskotka schodzi przez otwór gruczołu w głąb ściany i mija kolejne zamknięte komory, każda o innej barwie i fakturze: śluzówka, podśluzowa, mięśnie, błona zewnętrzna.',
  polacz=['k-ogol-sluzowka', 'k-ogol-podsluzowka', 'k-ogol-miesniowka', 'k-ogol-przydanka', 'k-ogol-surowicza'])

J('k-ogol-sluzowka', 'przelyk', 'warstwa', 'pierwsza warstwa, tuż pod światłem', 'Błona śluzowa', '314',
  'Śluzówka to nabłonek, pod nim blaszka właściwa, a niżej cienka warstwa mięśni. Dzięki niej śluzówka sama się porusza.',
  'Błonę śluzową, w skrócie śluzówkę, tworzą trzy części. Na wierzchu jest nabłonek pokrywający. Pod nim leży blaszka właściwa, luźna tkanka łączna pełna naczyń krwionośnych i chłonnych, z limfocytami i komórkami mięśni gładkich; często są w niej małe gruczoły. Najgłębiej biegnie cienka blaszka mięśniowa z mięśni gładkich. Oddziela śluzówkę od błony podśluzowej i pozwala jej miejscami się poruszać, niezależnie od grubej mięśniówki ściany.',
  la='tunica mucosa', en='Mucosa',
  swiat='Na górze cegiełki nabłonka, pod nimi luźna siateczka włókien z naczyniami i wędrującymi limfocytami, niżej cienka przeplatanka mięśni, która co chwilę drga i marszczy strop.')

J('k-ogol-podsluzowka', 'przelyk', 'warstwa', 'druga warstwa, pod blaszką mięśniową', 'Błona podśluzowa', '314',
  'Gęstsza tkanka łączna z dużymi naczyniami i splotem Meissnera. Bywają tu gruczoły i dużo tkanki chłonnej.',
  'Pod śluzówką leży błona podśluzowa. To tkanka łączna gęstsza niż w blaszce właściwej, z większymi naczyniami krwionośnymi i chłonnymi. Tkwi w niej splot nerwowy błony podśluzowej, nazywany splotem Meissnera, który należy do autonomicznego układu nerwowego. Bywają tu także gruczoły oraz znaczna ilość tkanki chłonnej. Tę warstwę rozpoznasz po grubszych włóknach, większych naczyniach i węzełkach splotu, których w cieńszej blaszce właściwej nie ma.',
  la='tela submucosa', en='Submucosa',
  swiat='Jasna, szeroka sala z grubymi włóknami, tunelami naczyń, pojedynczymi gronami gruczołów i żółtymi węzełkami splotu nerwowego.')

J('k-ogol-miesniowka', 'przelyk', 'warstwa', 'trzecia warstwa, włókna mięśni', 'Błona mięśniowa', '314–315',
  'Gruba mięśniówka w dwóch warstwach: wewnętrzna okrężna, zewnętrzna podłużna. Między nimi naczynia i splot Auerbacha.',
  'Błonę mięśniową tworzą komórki mięśni gładkich ułożone w co najmniej dwie warstwy. Bliżej światła włókna biegną okrężnie, dookoła rury, a w warstwie zewnętrznej wzdłuż niej. Między warstwami leży tkanka łączna z naczyniami krwionośnymi i chłonnymi oraz splot nerwowy błony mięśniowej, czyli splot Auerbacha. Obie warstwy krzyżują się więc ze sobą: jedna obejmuje rurę pierścieniem, druga ciągnie się wzdłuż, a skurcze obu mieszają i przesuwają treść.',
  la='tunica muscularis', en='Muscular layer',
  swiat='Dwie sale z włóknami: w pierwszej biegną dookoła jak obręcze, w drugiej wzdłuż jak liny; fale skurczu przechodzą przez obręcze; między salami siateczka splotu i naczynia.',
  polacz=['k-ogol-uklad-jelitowy'])

J('k-ogol-uklad-jelitowy', 'przelyk', 'komorka', 'splot nerwowy między warstwami mięśniówki', 'Jelitowy układ nerwowy', '315, 317',
  'Węzełki między mięśniami to własny układ nerwowy przewodu. Steruje falami, które mieszają i pchają treść.',
  'Splot Auerbacha to skupiska wielkiej liczby neuronów autonomicznych razem z włóknami przedzwojowymi i zazwojowymi. Razem ze splotem Meissnera z błony podśluzowej tworzy jelitowy układ nerwowy. To sploty błony mięśniowej wywołują i koordynują skurcze mięśniówki, które mieszają treść i przesuwają ją dalej. Unerwienie autonomiczne jest tu bardzo bogate, dlatego napięcie emocjonalne potrafi dać objawy ze strony żołądka i innych odcinków przewodu.',
  la='plexus entericus', en='~Enteric nervous system',
  klin='Bogate unerwienie autonomiczne przewodu tłumaczy, dlaczego stres i emocje dają objawy ze strony żołądka i jelit.',
  swiat='Węzełki połączone nitkami w siatkę; po rozbłysku impulsu sąsiednie włókna mięśni kurczą się i fala idzie dalej.',
  polacz=['k-ogol-hirschsprung'])

J('k-ogol-przydanka', 'przelyk', 'warstwa', 'najdalsza warstwa ściany przełyku', 'Przydanka przełyku', '315–316, 326',
  'Przełyk nie wisi swobodnie, tylko jest zrośnięty z sąsiadami. Dlatego na zewnątrz ma grubą przydankę.',
  'Na zewnątrz ściany nie wszędzie jest to samo. Przełyk biegnie przez klatkę piersiową zespolony z tym, co ma obok, zamiast wisieć luźno. Dlatego nie ma błony surowiczej, tylko grubą przydankę, czyli warstwę tkanki łącznej, która przechodzi w otaczające tkanki bez wyraźnej granicy. Inaczej jest w jamie brzusznej: sam koniec przełyku, żołądek i większość jelit okrywa błona surowicza. Zobaczysz ją w dalszej części spaceru, przy jelicie cienkim.',
  la='tunica adventitia oesophagi', en='Adventitia of esophagus',
  swiat='Ostatnia komora: luźne, grube włókna, które zlewają się z otoczeniem; na zewnątrz nie ma gładkiej błony.')

# ═════════════ JELITA: surowicza, MALT ═════════════
J('k-ogol-surowicza', 'czcze', 'warstwa', 'najbardziej zewnętrzna warstwa jelita cienkiego', 'Błona surowicza', '315',
  'Ostatnia warstwa w brzuchu: luźna tkanka łączna z naczyniami i tłuszczem, a na niej płaski nabłonek surowiczy.',
  'Błona surowicza to cienka warstwa luźnej tkanki łącznej, bogatej w naczynia krwionośne i chłonne oraz tkankę tłuszczową. Pokrywa ją jednowarstwowy płaski nabłonek surowiczy, który pochodzi z mezodermy. W obrębie jamy brzusznej to najbardziej zewnętrzna warstwa przewodu pokarmowego. Dalej nie ma już żadnej kolejnej warstwy ściany, a w miejscu zawieszenia jelita błona surowicza przechodzi w krezkę, o której mówi następna karta.',
  la='tunica serosa', en='Serosa',
  swiat='Cienka, lśniąca błonka z płaskich komórek jak kafelki, pod nią grudki tłuszczu i naczynia; maskotka jest „pod dachem”, nie wychodzi na zewnątrz.',
  polacz=['k-ogol-krezka'])

J('k-ogol-krezka', 'czcze', 'warstwa', 'fałd krezki, do którego przechodzi surowicza', 'Krezka', '315–316',
  'Surowicza przechodzi w krezkę, fałd tłuszczu, na którym wisi jelito. Biegną w nim nerwy i naczynia.',
  'Błona surowicza jelita cienkiego i grubego ciągnie się dalej w krezkę. To duży fałd tkanki tłuszczowej pokryty z obu stron nabłonkiem surowiczym. Krezka zawiesza jelita i mocuje je do tylnej ściany brzucha, a tam przechodzi w otrzewną ścienną, czyli błonę surowiczą wyściełającą ściany jamy brzusznej. W jej wnętrzu biegną nerwy, naczynia krwionośne i chłonne. Na krezce wisi jelito cienkie i część grubego, a żołądek na więzadłach.',
  la='mesenterium', en='Mesentery',
  swiat='Zamknięty korytarz wypełniony grudkami tłuszczu, przez który biegną wiązki: tętnica, żyła, naczynie chłonne i nerw, ku tylnej ścianie brzucha.')

J('k-ogol-malt', 'krete', 'warstwa', 'blaszka właściwa jelita krętego, przy grudkach chłonnych', 'MALT: straż śluzówki', '316',
  'W śluzówce i podśluzówce czuwają komórki odpornościowe i grudki chłonne. Pilnują tysięcy rodzajów drobnoustrojów.',
  'Śluzówka i podśluzówka mają własną straż: mnóstwo komórek odpornościowych i grudki chłonne. Razem nazywa się je tkanką limfatyczną błon śluzowych, w skrócie MALT; szerzej mówi o niej rozdział o układzie limfatycznym. Przewód zawiera zwykle tysiące rodzajów drobnoustrojów: pożyteczną florę, ale też możliwe patogeny z jedzenia i napojów. Nabłonek tworzy barierę fizyczną, lecz cienką. Dlatego układ odpornościowy śluzówki jest jej podstawowym wzmocnieniem. Stąd tylu strażników właśnie w tej warstwie.',
  en='~Mucosa-associated lymphoid tissue (MALT)',
  swiat='Kopulaste grudki chłonne lekko świecące od środka, między nimi patrolujące limfocyty; nad nabłonkiem unoszą się drobne bakterie w różnych kolorach, bez grozy.',
  polacz=['k-ogol-iga'])

J('k-ogol-iga', 'krete', 'komorka', 'nabłonek i tkanka tuż pod nim', 'Przeciwciała IgA', '316',
  'Pod nabłonkiem limfocyty wytwarzają IgA. Przeciwciało przechodzi przez komórkę do światła jelita i nie daje się strawić.',
  'W blaszce właściwej tuż pod nabłonkiem jest wiele makrofagów i limfocytów. Wiele z tych limfocytów wytwarza przeciwciała klasy IgA. IgA wiąże się z białkiem zwanym komponentą sekrecyjną, które produkuje komórka nabłonka, przechodzi przez tę komórkę (to transcytoza) i zostaje wydzielone do światła jelita. Taki kompleks opiera się rozkładowi przez enzymy trawienne i daje ważną ochronę przed określonymi wirusami i bakteriami.',
  en='~Secretory IgA',
  swiat='Z tkanki pod nabłonkiem płyną świetliste kształty Y, przechodzą przez komórkę nabłonka w pęcherzyku i rozlatują się nad powierzchnią.')

J('k-ogol-hirschsprung', 'okreznica', 'warstwa', 'splot nerwowy w ścianie okrężnicy', 'Gdy brakuje splotów', '317',
  'Tu splot nerwowy zgrywa pracę mięśni. Przy chorobie Hirschsprunga lub Chagasa go brakuje i jelito rozdyma się powyżej.',
  'Splot Auerbacha leży między warstwami mięśni i zgrywa skurcze, które pchają treść. Gdy go zabraknie albo jest ciężko uszkodzony, motoryka jelita się zaburza. Fala nie przechodzi normalnie dalej, więc odcinki leżące powyżej uszkodzenia rozszerzają się. Dzieje się tak w dwóch chorobach: wrodzonej i uwarunkowanej genetycznie chorobie Hirschsprunga oraz w chorobie Chagasa wywołanej przez pasożyta. Obie choroby uderzają właśnie w tę nerwową siatkę.',
  en='~Hirschsprung disease',
  klin='Choroba Hirschsprunga: wrodzone, genetyczne zaburzenie unerwienia jelita grubego z patologicznym poszerzeniem okrężnicy. Choroba Chagasa (trypanosomoza): zakażenie pasożytem Trypanosoma cruzi. W obu splotów jelitowych brakuje lub są poważnie uszkodzone.',
  swiat='Ściana okrężnicy z siatką splotu; po „więcej” jeden odcinek bez węzełków, na którym fala skurczu zatrzymuje się; bez grozy.',
  polacz=['k-ogol-uklad-jelitowy'])


# ═════════════ położenie na torach (tor, s = ułamek długości osi) – jak w części B; pomocnicze dla składającego ═════════════
TOR = {
    'p-jama-ustna': {0.0: ['k-usta-tab', 'k-usta-tab-wargi'], 0.02: ['k-usta-czerwien'], 0.03: ['k-ogol-sklad'], 0.06: ['k-usta-warga-sluzowa'], 0.07: ['k-usta-warga-wewnatrz'],
        0.1: ['k-usta-tab-przedsionek'], 0.12: ['k-usta-tab-policzek'], 0.14: ['k-usta-nablonek'], 0.16: ['k-usta-sluzowka-wyscielajaca'], 0.18: ['k-zab-tab'],
        0.2: ['k-ogol-zadania', 'k-zab-uzebienie'], 0.22: ['k-zab-wyrzynanie'], 0.24: ['k-zab-budowa'], 0.26: ['k-zab-szkliwo', 'k-zab-pryzmaty'], 0.27: ['k-zab-ameloblasty'],
        0.28: ['k-zab-przyzebie', 'k-zab-dziaslo'], 0.29: ['k-zab-szczelina'], 0.3: ['k-zab-ozebna', 'k-zab-cement'], 0.31: ['k-zab-kosc'], 0.32: ['k-zab-kanal'],
        0.33: ['k-zab-miazga', 'k-zab-odontoblasty'], 0.34: ['k-zab-prezebina', 'k-zab-zebina'], 0.35: ['k-zab-wypustki', 'k-zab-czucie'], 0.36: ['k-zab-zawiazki'],
        0.37: ['k-zab-rozwoj-dzwon', 'k-zab-rozwoj-warstwy'], 0.38: ['k-usta-tab-podniebienie'], 0.4: ['k-usta-sluzowka-zujaca'], 0.45: ['k-usta-tab-dno'],
        0.5: ['k-jezyk-tab'], 0.52: ['k-jezyk-grzbiet'], 0.54: ['k-jezyk-miesnie'], 0.56: ['k-jezyk-nitkowate'], 0.6: ['k-jezyk-grzybowate'], 0.62: ['k-jezyk-zakazenia'],
        0.68: ['k-jezyk-lisciaste'], 0.75: ['k-jezyk-okolone'], 0.77: ['k-jezyk-ebner'], 0.78: ['k-jezyk-kubek'], 0.79: ['k-jezyk-por'], 0.8: ['k-jezyk-komorki'],
        0.81: ['k-jezyk-smaki'], 1.0: ['k-gardlo-tab-ciesn']},
    'p-gardlo': {0.05: ['k-gardlo-migdalek-jezykowy'], 0.1: ['k-gardlo-zapalenie'], 0.17: ['k-gardlo-tab'], 0.25: ['k-gardlo-sluzowka']},
    'p-przelyk': {0.55: ['k-ogol-warstwy'], 0.58: ['k-ogol-sluzowka'], 0.62: ['k-ogol-podsluzowka'], 0.66: ['k-ogol-miesniowka'], 0.7: ['k-ogol-uklad-jelitowy'], 0.82: ['k-ogol-przydanka']},
    'p-jelito-czcze': {0.5: ['k-ogol-surowicza'], 0.55: ['k-ogol-krezka']},
    'p-jelito-krete': {0.5: ['k-ogol-malt'], 0.55: ['k-ogol-iga']},
    'p-okreznica-poprzeczna': {0.5: ['k-ogol-hirschsprung']},
}
_po = {k['id']: k for k in K}
for tor, d in TOR.items():
    for s_, ids in d.items():
        for i in ids:
            _po[i]['miejsce'].update(tor=tor, s=s_)
assert all('tor' in k['miejsce'] for k in K), [k['id'] for k in K if 'tor' not in k['miejsce']]
