# -*- coding: utf-8 -*-
# KARTY2-D: 21 nowych kart Junqueiry dla części D (scalenie 34 starych).
# Każda pozycja: glowna = id karty, z której bierzemy krainę i miejsce w świecie.
K = []


def k(**kw):
    K.append(kw)


# ---------------------------------------------------------------- kątnica
k(glowna='k-d-zastawka', zast=['k-d-zastawka', 'k-d-grube'],
  t='Próg jelita grubego: zastawka krętniczo-kątnicza',
  la='valvula ileocaecalis, intestinum crassum',
  en='Ileocaecal valve and large intestine',
  kr='Zastawka krętniczo-kątnicza wpuszcza porcje treści z jelita krętego i hamuje ich cofanie. Za nią jelito grube: '
     'średnica 6–7 cm, długość poniżej jednej trzeciej cienkiego, praca nad wodą, elektrolitami i formowaniem kału.',
  wi='Koniec jelita krętego wsuwa się do kątnicy jak krótki ryjek. Zgrubiała okrężna warstwa mięśni działa tu jak '
     'zwieracz: zwykle jest napięta, a puszcza, gdy z góry nadchodzi fala perystaltyczna albo żołądek właśnie przyjął '
     'posiłek (odruch żołądkowo-krętniczy). Rozdęcie kątnicy przeciwnie, domyka wejście. Skrawek przez wargę zastawki '
     'to ulubiona zagadka: po stronie krętniczej sterczą kosmki, po kątniczej leży płaska śluzówka z samymi kryptami, '
     'a w rdzeniu biegną miocyty.\n\n'
     'Po co ta śluza? W jelicie grubym żyje nieporównanie więcej bakterii niż w cienkim. Gdyby swobodnie wracały, '
     'rozkładałyby w jelicie krętym sole żółciowe i podbierały witaminę B12 (zespół rozrostu bakteryjnego).\n\n'
     'Za progiem czekają trzy części. Pierwsza to krótka kątnica, od której odchodzi wyrostek. Druga to okrężnica w '
     'czterech odcinkach: wstępującym, poprzecznym, zstępującym i esowatym. Trzecia to odbytnica, magazyn przed '
     'wypróżnieniem. Rura jest tu szersza, ale dużo krótsza niż w jelicie cienkim. Własne enzymy nie mają już wiele '
     'do roboty: ściana odbiera wodę i elektrolity, smaruje się śluzem, a bakterie fermentują błonnik do '
     'krótkołańcuchowych kwasów tłuszczowych. Na dobę wpływa tu około 1,5 litra płynnej treści, a ze stolcem ucieka '
     'zaledwie jakieś 100–200 ml wody.',
  punkty=['zastawka: okrężne mięśnie końca jelita krętego',
          'chroni jelito cienkie przed bakteriami z okrężnicy',
          'kątnica, okrężnica (4 odcinki), odbytnica',
          '6–7 cm średnicy, poniżej 1/3 długości cienkiego',
          'woda, elektrolity, śluz, fermentacja, kał'],
  str='342, 344',
  polacz=['k-d-sluzowka', 'k-boch-d-zastawka', 'k-boch-d-katnica'],
  swiat='Miękki stożek z okrągłym otworem na szczycie wpukla się do wnętrza kątnicy; co kilka sekund otwór się rozszerza '
        'i wypuszcza porcję treści; przejść można tylko w tej chwili. Za plecami ostatnie kosmki, przed maskotką robi się '
        'szeroko i wysoko, a na mapie przewodu zapala się łuk jelita grubego.')

k(glowna='k-d-sluzowka', zast=['k-d-sluzowka'],
  t='Śluzówka bez kosmków: cienkie kontra grube',
  la='tunica mucosa intestini crassi',
  en='Mucosa of large intestine',
  kr='Powierzchnia jelita grubego jest płaska, bez kosmków, podziurawiona ujściami równoległych krypt. Okrywa ją '
     'nabłonek jednowarstwowy walcowaty pełen komórek kubkowych, a komórek Panetha w prawidłowej dalszej okrężnicy '
     'nie ma.',
  wi='W jelicie cienkim powierzchnię powiększają trzy piętra: fałdy okrężne, kosmki i mikrokosmki. Tutaj dwa pierwsze '
     'znikają. Zostają płytkie zmarszczki, a duże fałdy wracają dopiero w odbytnicy. Cukry, aminokwasy i tłuszcze '
     'wchłonięto wyżej, więc do odzyskania wody i jonów wystarcza płaska posadzka z gęstymi, długimi kryptami. '
     'Nabłonek powierzchniowy tworzą kolonocyty i komórki kubkowe, pod nim leży blaszka właściwa z grudkami, a na '
     'granicy z podśluzową cienka blaszka mięśniowa.\n\n'
     'Na skrawku prostopadłym do ściany cewki stoją jak probówki w statywie. Widziane z góry ich ujścia tworzą '
     'regularną siatkę okrągłych otworów. Cała śluzówka jest mniej więcej tak gruba, jak długie są krypty: to ułamek '
     'milimetra.\n\n'
     'Uwaga na pułapkę: skośnie przecięte krypty i pasma tkanki łącznej potrafią udawać kosmki. Kosmek to wypustka z '
     'rdzeniem z blaszki właściwej, okryta nabłonkiem od zewnątrz. Krypta to odwrotność: pusta cewka wciśnięta w '
     'tkankę. Komórki Panetha w lewej części okrężnicy zwykle zdradzają przewlekłe zapalenie (metaplazja, czyli '
     'pojawienie się komórek obcych dla danego miejsca).\n\n'
     'Dwie choroby rozpoznawane właśnie na tej gładkiej powierzchni: po antybiotykach Clostridioides difficile daje '
     'żółtawe tarczki (błony rzekome z włóknika, śluzu i neutrofili), a w kolagenowym zapaleniu pod nabłonkiem '
     'powierzchniowym grubieje pas kolagenu i chory ma przewlekłą wodnistą biegunkę.',
  punkty=['brak kosmków i stałych fałdów (wyjątek: odbytnica)',
          'nabłonek jednowarstwowy walcowaty',
          'proste krypty, ujścia jak siatka otworów',
          'Panetha w lewej okrężnicy = sygnał zapalenia'],
  tab=[['Cecha', 'Jelito cienkie', 'Jelito grube'],
       ['Kosmki', 'są', 'brak'],
       ['Fałdy', 'okrężne, stałe', 'płytkie; duże w odbytnicy'],
       ['Komórki kubkowe', 'przybywa ku końcowi', 'bardzo liczne'],
       ['Komórki Panetha', 'na dnie krypt', 'w dalszej części brak'],
       ['Krypty', 'krótkie, między kosmkami', 'długie, gęste, równoległe']],
  str='342, 344–345',
  polacz=['k-d-gruczoly', 'k-d-warstwy'],
  swiat='Równa, wilgotna posadzka z regularną siatką okrągłych ujść i tylko łagodnymi, płytkimi zmarszczkami; żadnych '
        'kosmków, wyraźny kontrast z jelitem cienkim.')

# ---------------------------------------------------------------- wyrostek
k(glowna='k-d-wyrostek', zast=['k-d-wyrostek', 'k-d-wyrostek-rakowiak'],
  t='Wyrostek robaczkowy: MALT, zapalenie i rakowiak',
  la='appendix vermiformis, tumor carcinoides',
  en='Appendix and carcinoid tumour',
  kr='Ściana wyrostka kipi od grudek chłonnych (MALT), a wchłania niewiele. W nabłonku siedzą też komórki EC z '
     'serotoniną: wyrasta z nich rakowiak, niespodzianka wykrywana czasem w usuniętym wyrostku.',
  wi='Ten cienki, ślepy wypustek kątnicy to pod mikroskopem miniatura okrężnicy z trzema różnicami. Krypty są krótkie '
     'i nieliczne. Grudki chłonne otaczają światło niemal pierścieniem, przerywają blaszkę mięśniową i wchodzą do '
     'podśluzowej. Warstwa podłużna mięśni jest pełna, bo trzy taśmy kątnicy schodzą się u nasady i rozlewają '
     'dookoła.\n\n'
     'Gdy ujście zatka kamień kałowy albo obrzęknięte grudki, ciśnienie rośnie, ściana się niedokrwi i wnikają w nią '
     'bakterie. Ostre zapalenie potwierdzają neutrofile w błonie mięśniowej; zwlekanie grozi pęknięciem i zapaleniem '
     'otrzewnej. Ból zaczyna się zwykle koło pępka (włókna trzewne), a po kilku godzinach przenosi się do prawego '
     'dołu biodrowego, gdy zapalenie dosięgnie otrzewnej ściennej. Tętnica wyrostka jest końcowa, stąd łatwa '
     'martwica.\n\n'
     'Przypadek: 52-latek po wycięciu wyrostka słyszy diagnozę „rakowiak”, czyli guz z komórek enteroendokrynowych '
     'EC. Tak jak kubkowe powstają one z komórek macierzystych i używają egzocytozy, lecz opróżniają ziarna od '
     'podstawy, do tkanki i krwi, a nie do światła. Wydzielają serotoninę i substancję P, które przyspieszają ruchy '
     'jelit, a długo utrzymujący się nadmiar obkurcza naczynia śluzówki i uszkadza tkanki. Serotoninę płynącą z '
     'jelita rozkłada wątroba, więc napady zaczerwienienia twarzy, biegunka i skurcz oskrzeli (zespół rakowiaka) '
     'zwykle oznaczają przerzuty do wątroby. Pomocne badanie to kwas 5-hydroksyindolooctowy (produkt rozpadu '
     'serotoniny) w moczu.',
  punkty=['grudki chłonne aż do podśluzowej',
          'pełna warstwa podłużna, bez taśm',
          'rakowiak z komórek EC: serotonina, substancja P',
          'dokrewna wydziela od podstawy, kubkowa do światła',
          'zapalenie: neutrofile w mięśniówce'],
  klin='52-latek po appendektomii: rakowiak z komórek EC. Od kubkowych odróżnia je kierunek uwalniania wydzieliny.',
  str='333–334, 343–344, 349',
  polacz=['k-d-malt', 'k-boch-d-wyrostek'],
  swiat='Ciasny, ślepy tunel (maskotka maleje); w ścianach gęsto duże grudki chłonne jak świecące pagórki, krótkie '
        'gruczoły; w nabłonku kubkowa tryska śluzem w górę, a mała dokrewna sypie iskry w dół, ku naczyniom; na końcu '
        'zamknięta ściana i powrót tym samym ujściem.')

# ---------------------------------------------------------------- okrężnica
k(glowna='k-d-tasmy', zast=['k-d-tasmy', 'k-d-haustry'],
  t='Trzy taśmy i haustra okrężnicy',
  la='taeniae coli, haustra coli',
  en='Taeniae and haustra of colon',
  kr='Warstwa podłużna mięśni okrężnicy skupia się w trzy taśmy. One kształtują haustra, czyli kubełkowate wypuklenia '
     'ściany, a skurczami przesuwają kał ku odbytnicy. Warstwa okrężna pozostaje ciągła.',
  wi='Błona mięśniowa to dwie warstwy miocytów gładkich. Wewnętrzna, okrężna, wygląda typowo. Zewnętrzna, podłużna, '
     'nie otacza jelita równą mufą jak w cienkim, lecz zbiera się w trzy pasma rozstawione mniej więcej co trzecią '
     'część obwodu; pomiędzy nimi prawie zanika. Taśmy należą więc do mięśniówki, nie do surowiczej ani śluzówki. '
     'Nazwy mówią, co się do której przyczepia: krezkowa, sieciowa oraz wolna, do której nic.\n\n'
     'Haustrum to po łacinie kubełek. Wypuklenia leżą szeregiem, rozdzielone wpuklonymi fałdami, i nie są sztywne: '
     'przewężenia powstają i znikają wraz ze skurczami włókien okrężnych. Treść jest dzięki temu mieszana i dociskana '
     'do ściany, która odbiera z niej wodę. Kilka razy na dobę przez długi odcinek przetacza się silny skurcz masowy, '
     'najchętniej po posiłku (odruch żołądkowo-okrężniczy). Przy zwykłym mieszaniu przesuwanie jest bardzo powolne, '
     'przejście przez okrężnicę trwa od kilkunastu do kilkudziesięciu godzin.\n\n'
     'Po drodze są dwa ostre zakręty: zgięcie prawe, za którym biegnie okrężnica poprzeczna, i lewe, gdzie zaczyna '
     'się zstępująca. Komendy wydaje splot Auerbacha, leżący między obiema warstwami mięśni. Rytm podstawowy nadają '
     'komórki Cajala, a nerwy przywspółczulne (błędny, dalej miedniczne) go przyspieszają.',
  punkty=['trzy taśmy = warstwa podłużna',
          'warstwa okrężna ciągła',
          'haustra kształtują taśmy',
          'zgięcie prawe i lewe',
          'fala skurczów pcha kał do odbytnicy'],
  str='342–345, 349',
  polacz=['k-d-warstwy', 'k-d-uchylki', 'k-boch-d-wstepujaca'],
  swiat='Trzy podłużne wały pod śluzówką, równo co 120 stopni, a między progami rząd zaokrąglonych komór, które powoli '
        'się kurczą i nadymają; po wale przechodzi skurcz i niesie grudki oraz maskotkę naprzód, falę można złapać.')

k(glowna='k-d-warstwy', zast=['k-d-warstwy', 'k-d-tab-grube', 'k-d-surowicza'],
  t='Od krypt po przyczepki: warstwy ściany okrężnicy',
  la='tunicae coli, appendices epiploicae',
  en='Layers of colonic wall and omental appendices',
  kr='Cztery piętra: śluzowa z kryptami, podśluzowa z naczyniami i splotem Meissnera, mięśniowa z taśmami i splotem '
     'Auerbacha, wreszcie surowicza, z której zwisają przyczepki sieciowe, czyli woreczki tłuszczu.',
  wi='Idąc od światła mijasz nabłonek jednowarstwowy walcowaty, blaszkę właściwą z gruczołami i grudkami oraz cienką '
     'blaszkę mięśniową. Niżej leży podśluzowa z luźnej tkanki łącznej, suto ukrwiona: tętniczki, żyłki i nerwy. Nie '
     'ma w niej gruczołów, jakie znajdziesz w przełyku czy dwunastnicy. To tutaj leży splot Meissnera, zawiadujący '
     'wydzielaniem i ruchami śluzówki.\n\n'
     'Mięśniówka to pełny pierścień włókien okrężnych i trzy pasma podłużne. Na przekroju poprzecznym przez okrężnicę '
     'taśma widnieje jako wyraźne zgrubienie zewnętrznej warstwy, przecięte w poprzek. Między nimi ukrywa się splot '
     'Auerbacha. Rozpoznanie jelita grubego jest więc proste: gruczoły z kubkowymi i wchłaniającymi, zero kosmków i '
     'trzy taśmy.\n\n'
     'Odcinki wewnątrzotrzewnowe okrywa surowicza, czyli tkanka łączna z mezotelium (jednowarstwowym nabłonkiem '
     'płaskim). Przechodzi ona płynnie w krezkę, którą mają poprzecznica i esica. Okrężnica wstępująca i zstępująca '
     'przyrastają do tylnej ściany brzucha i z tyłu mają przydankę, podobnie odbytnica. Na surowiczej wiszą '
     'uszypułowane płatki tłuszczu; skręcony płatek daje ostry ból udający zapalenie wyrostka lub uchyłków. Krew '
     'niosą tętnice krezkowe górna i dolna, gałęzie aorty brzusznej. Granica ukrwienia przypada około dwóch trzecich '
     'poprzecznicy: bliżej kątnicy dochodzi tętnica górna, dalej dolna, więc okolica zgięcia lewego łatwo się '
     'niedokrwi.',
  punkty=['śluzowa, podśluzowa, mięśniowa, surowicza',
          'Meissner w podśluzowej, Auerbach w mięśniówce',
          'przyczepki sieciowe zdradzają jelito grube',
          'krezka: poprzecznica i esica',
          'przydanka przy odbytnicy'],
  tab=[['Warstwa', 'Co widać w okrężnicy'],
       ['Śluzowa', 'krypty, komórki kubkowe i absorpcyjne, grudki'],
       ['Podśluzowa', 'naczynia i nerwy, bez cech szczególnych'],
       ['Mięśniowa', 'okrężna ciągła i trzy taśmy'],
       ['Zewnętrzna', 'głównie surowicza z tłuszczowymi płatkami']],
  str='343–347',
  polacz=['k-d-tasmy', 'k-d-malt', 'k-d-sluzowka'],
  swiat='Zamknięty tunel w głąb ściany: sito gruczołów w różowej blaszce właściwej, jasna podśluzowa z czerwonymi '
        'tętniczkami, niebieskimi żyłami i żółtymi nitkami nerwów, obręcze mięśni i grube taśmy, na końcu lśniąca '
        'surowicza; przez wąską szypułkę można wskoczyć do przyczepki z żółtych kulek tłuszczu.')

k(glowna='k-d-gruczoly', zast=['k-d-gruczoly', 'k-d-kubkowe', 'k-d-macierzyste'],
  t='Krypta okrężnicy: śluz, hormony i komórki macierzyste',
  la='glandulae intestinales, exocrinocyti caliciformes',
  en='Colonic crypt: goblet, endocrine and stem cells',
  kr='W prostej cewce krypty stoją komórki absorpcyjne i kubkowe oraz nieliczne dokrewne. W dolnej jednej trzeciej '
     'dzielą się komórki macierzyste. Śluz barwi się metodą PAS, a kubkowych przybywa ku odbytnicy.',
  wi='Miliony krótkich cewek wypełniają śluzówkę aż do jej mięśniowej blaszki. W przekroju poprzecznym to okrągłe '
     'rozety: wąskie światło, jedna warstwa wysokich komórek z jądrami przy podstawie i obwódka blaszki właściwej z '
     'wolnymi limfocytami. Część cewek nóż trafia wzdłuż.\n\n'
     'Komórka kubkowa gromadzi pod szczytem ziarna mucyny (głównie MUC2), a jądro spycha w wąską nóżkę. W HE wygląda '
     'jak jasny, pusty kielich, bo śluz wypłukuje się przy obróbce; PAS barwi go na purpurowo, w komórce i w świetle. '
     'Egzocytozę nasilają drażnienie i acetylocholina. Śluz chroni przed bakteriami i pozwala sunąć coraz twardszej '
     'masie. Wydzielona mucyna puchnie, wiążąc wodę, i tworzy dwie warstwy: zbitą przy nabłonku, prawie bez bakterii, '
     'i luźną od strony światła.\n\n'
     'Wśród dokrewnych są komórki L: ich GLP-1 wzmaga wydzielanie insuliny, a peptyd YY zwiększa wchłanianie wody i '
     'jonów oraz hamuje produkcję kwasu w żołądku.\n\n'
     'Potomstwo komórek macierzystych wędruje ku powierzchni, dojrzewa i po kilku dniach się złuszcza. Podziały '
     'napędza sygnał Wnt, którego rozregulowanie otwiera drogę nowotworom.',
  punkty=['proste krypty do blaszki mięśniowej',
          'kubkowe, absorpcyjne, nieliczne dokrewne',
          'kubkowe: MUC2, PAS+, więcej dystalnie',
          'komórki macierzyste w dolnej 1/3',
          'komórki L: GLP-1 i peptyd YY'],
  str='334, 342–343, 346, 349',
  polacz=['k-d-kolonocyt', 'k-jc-macierzyste'],
  swiat='Wąska, prosta studnia: na przemian jasne kielichy kubkowe, które pękają kłębami śluzu, i smuklejsze komórki '
        'wchłaniające, rzadko drobna komórka z ziarnami u podstawy; w dole kilka komórek z jaśniejącą obwódką dzieli się '
        'na dwie, a pod nimi cienki pas mięśniowy, koniec cewki.')

k(glowna='k-d-kolonocyt', zast=['k-d-kolonocyt', 'k-d-woda'],
  t='Kolonocyt: pompa sodu i powstawanie kału',
  la='colonocytus, faeces',
  en='Colonocyte and formation of faeces',
  kr='Na⁺/K⁺-ATPaza w błonie boczno-podstawnej kolonocytu wyrzuca sód do szczelin, a woda podąża za nim biernie. '
     'Dlatego przestrzenie międzykomórkowe są rozdęte, a awaria tego układu kończy się biegunką.',
  wi='Kolonocyt to komórka walcowata z krótkimi, nierównymi mikrokosmkami, znacznie skromniejszymi niż rąbek '
     'enterocytu. W mikroskopie elektronowym uwagę przyciągają boki: szerokie szczeliny, w których zazębiają się '
     'palczaste fałdy błon sąsiadów.\n\n'
     'Kolejność zdarzeń: sód wchodzi ze światła przez kanały ENaC (w dalszej okrężnicy nasilane przez aldosteron) i '
     'wymienniki Na⁺/H⁺. Pompa zużywa ATP, by przerzucić go do szczelin. Płyn w nich gęstnieje osmotycznie i ściąga '
     'wodę, która odpływa do naczyń blaszki właściwej. Chlor przechodzi za sodem, częściowo w wymianie na '
     'wodorowęglany. Woda płynie przez akwaporyny i szpary przy połączeniach zamykających. Przy okazji nabłonek '
     'wydziela do światła potas, dlatego w długiej biegunce spada jego poziom we krwi.\n\n'
     'Paliwem tych komórek jest głównie maślan, który bakterie robią z błonnika. Ten krótkołańcuchowy kwas tłuszczowy '
     'spalają w mitochondriach; gdy go brakuje, np. w wyłączonej z pasażu pętli, śluzówka ulega zapaleniu.\n\n'
     'Płynna treść z jelita krętego stopniowo staje się kałem. Gdy okrężnica nie odbiera wody, bo zapalenie '
     'zniszczyło nabłonek, toksyny włączyły wydzielanie albo pasaż był za szybki, pojawia się biegunka z utratą wody, '
     'sodu i potasu. Gdy masa zalega zbyt długo, woda znika prawie cała i twardy stolec trudno wydalić. Zdrowa '
     'okrężnica ma zapas: potrafi wchłonąć kilka litrów na dobę, zanim płyn zacznie przeciekać.',
  punkty=['krótkie mikrokosmki, szerokie szczeliny boczne',
          'Na⁺/K⁺-ATPaza boczno-podstawnie',
          'woda idzie biernie za sodem',
          'paliwo: maślan z fermentacji',
          'brak wchłaniania wody = biegunka'],
  str='342, 346, 349',
  polacz=['k-d-gruczoly'],
  swiat='Z bliska komórka jak wieżyczka z krótką szczoteczką na szczycie; w szczelinach obok iskierki sodu wyskakują przez '
        'boczne błony, a za nimi płynie strumyk wody w dół; po drodze płynna treść gęstnieje w gładkie, ciepłobrązowe grudki.')

k(glowna='k-d-malt', zast=['k-d-malt'],
  t='Garnizon w blaszce właściwej: grudki, plazmocyty, IgA',
  la='lamina propria mucosae, MALT',
  en='Lymphoid tissue of large intestine',
  kr='Blaszka właściwa jelita grubego roi się od limfocytów i grudek chłonnych sięgających podśluzowej. To odpowiedź '
     'na ogromną liczbę bakterii w świetle; plazmocyty posyłają przeciw nim IgA do śluzu.',
  wi='Między kryptami tłoczą się małe, ciemne jądra limfocytów, a obok plazmocyty (jądro z boku, z chromatyną jak '
     'tarcza zegara), makrofagi i eozynofile. Pojedyncze limfocyty wciskają się nawet między komórki nabłonka: to '
     'śródnabłonkowe, głównie T cytotoksyczne. Wszystko to należy do tkanki limfatycznej błon śluzowych, po angielsku '
     'MALT.\n\n'
     'Grudki z jasnym ośrodkiem rozmnażania (tam dzielą się limfocyty B) bywają tak duże, że rozpychają blaszkę '
     'mięśniową i schodzą do błony podśluzowej. Nabłonek nad nimi ma komórki M, które przenoszą antygeny ze światła '
     'do leżących pod nimi komórek odpornościowych. Takich skupisk jest tu dużo, bo w gramie treści okrężnicy żyje '
     'nawet sto miliardów bakterii.\n\n'
     'Pobudzone limfocyty B stają się plazmocytami produkującymi dimeryczną IgA. Przeciwciało przechodzi przez '
     'enterocyt z pomocą receptora dla immunoglobulin polimerycznych i z jego fragmentem (komponentem wydzielniczym) '
     'ląduje w śluzie, gdzie zlepia drobnoustroje bez wzniecania zapalenia.\n\n'
     'Taka obsada jest prawidłowa. O ostrym zapaleniu świadczą dopiero neutrofile wdzierające się do krypt (ropień '
     'kryptowy), typowe np. dla wrzodziejącego zapalenia jelita grubego. Przewlekłą chorobę zdradzają z kolei '
     'plazmocyty zbite pod dnami krypt oraz krypty rozgałęzione i poskręcane.',
  punkty=['MALT: limfocyty i grudki chłonne',
          'grudki sięgają do podśluzowej',
          'limfocyty także w nabłonku',
          'IgA przez nabłonek do śluzu',
          'powód: liczne bakterie w świetle'],
  str='340, 343, 345–346',
  polacz=['k-d-wyrostek', 'k-ogol-malt'],
  swiat='Za ścianą gruczołów kłębią się małe, okrągłe limfocyty; wielkie kuliste grudki wystają aż w podśluzową i miękko '
        'świecą; przez nabłonek przeciskają się pojedyncze limfocyty; po drugiej stronie, w treści, chmary drobnych bakterii.')

k(glowna='k-d-rak', zast=['k-d-rak'],
  t='Od polipa do raka jelita grubego',
  la='adenocarcinoma coli',
  en='Colorectal cancer',
  kr='Gruczolakorak wyrasta zwykle z polipa gruczolakowatego po mutacjach APC, potem KRAS i TP53. Polipy lubią '
     'odbytnicę, esicę i dalszą zstępnicę; szuka się ich kolonoskopią i testem na krew utajoną.',
  wi='Gruczolak to łagodny rozrost nabłonka krypt: jądra wydłużone, ciemne, stłoczone i ułożone piętrowo, śluzu mniej '
     'niż u sąsiadów. Dopóki komórki nie przebijają błony podstawnej, mówimy o dysplazji, nie o raku naciekającym.\n\n'
     'Droga trwa zwykle lata. Najpierw pada gen APC, hamulec szlaku Wnt, więc komórki dzielą się tam, gdzie powinny '
     'dojrzewać. Potem dochodzą mutacje KRAS (sygnał wzrostu stale włączony) i TP53 (brak kontroli uszkodzeń DNA). W '
     'rodzinnej polipowatości, z wrodzoną wadą APC, polipów są setki.\n\n'
     'W okrężnicy przy samej powierzchni prawie nie ma naczyń chłonnych. Zmiana, która nie przekroczyła blaszki '
     'mięśniowej błony śluzowej, praktycznie nie daje przerzutów i można ją wyciąć przez endoskop. Im głębiej guz '
     'sięga (podśluzowa, mięśniówka, surowicza) i im więcej węzłów zajmuje, tym gorsze rokowanie; przerzuty idą '
     'głównie do wątroby żyłą wrotną.\n\n'
     'Mało błonnika oznacza skąpy stolec i wolny pasaż, więc toksyny dłużej dotykają ściany. Przesiew: badanie krwi '
     'utajonej (naciekający guz podkrwawia, czasem aż do anemii z braku żelaza) oraz oglądanie jelita sigmoidoskopem '
     'lub kolonoskopem z usuwaniem polipów, zanim zezłośliwieją. Guz po prawej stronie, w szerokiej kątnicy, długo '
     'krwawi po cichu; po lewej, w wąskiej esicy, szybciej zmienia rytm wypróżnień i zatyka światło.',
  punkty=['gruczolakorak z polipa gruczolakowatego',
          'APC, potem KRAS i TP53',
          'odbytnica, esica, dalsza zstępnica',
          'mało błonnika: dłuższy kontakt z toksynami',
          'krew utajona, sigmoido- lub kolonoskopia'],
  klin='Niedokrwistość z niedoboru żelaza u starszej osoby wymaga sprawdzenia jelita grubego.',
  str='343',
  polacz=['k-d-gruczoly'],
  swiat='Na gładkiej ścianie pojedynczy mały, różowy polip na szypułce lekko się kołysze; nic krwawego ani strasznego, '
        'tylko wyraźnie inny kształt; obok świeci znak karty.')

k(glowna='k-d-uchylki', zast=['k-d-uchylki'],
  t='Uchyłki: śluzówka wypchnięta między taśmami',
  la='diverticulum coli, diverticulitis',
  en='Colonic diverticulosis',
  kr='Uchyłek to śluzówka z podśluzową wypchnięta na zewnątrz przez słaby punkt mięśniówki między taśmami. Sprzyjają '
     'mu wysokie ciśnienie i zaparcia; zalegający w nim kał wywołuje zapalenie.',
  wi='Między taśmami ściany pilnuje właściwie tylko warstwa okrężna, a i ją dziurawią proste tętniczki (vasa recta) '
     'idące do śluzówki. Te tunele są gotowymi furtkami. Wysuwa się przez nie błona śluzowa z podśluzową, okryta '
     'surowiczą, lecz bez pełnej mięśniówki, dlatego mówi się o uchyłku rzekomym.\n\n'
     'Najczęściej trafia to esicę. Jest wąska i mocno się kurczy, więc w odciętych odcinkach ciśnienie rośnie '
     'najwyżej. Dokładają się: uboga w błonnik dieta, przewlekłe zaparcia i słabość tkanki łącznej, wrodzona albo '
     'starcza. Po sześćdziesiątce ma je co druga osoba w krajach zachodnich.\n\n'
     'Sama uchyłkowatość zwykle milczy. Kłopot zaczyna się, gdy grudka stolca utknie w kieszeni, otrze nabłonek i '
     'bakterie wnikną w ścianę: ból w lewym dole biodrowym, gorączka, czasem ropień, przetoka lub perforacja. '
     'Tętniczka rozpięta nad szyjką uchyłku może też pęknąć i obficie krwawić, często bez bólu. W ostrym rzucie bada '
     'się je tomografią, a kolonoskopię odkłada, żeby nie przebić ściany.\n\n'
     'Na preparacie szukaj kieszonki nabłonka z kryptami leżącej poza błoną mięśniową.',
  punkty=['między taśmami, w miejscach wejścia naczyń',
          'śluzowa i podśluzowa (uchyłek rzekomy)',
          'wysokie ciśnienie, zaparcia, słaba ściana',
          'zalegający kał: zapalenie uchyłków'],
  klin='Ból w lewym dole biodrowym z gorączką u osoby z uchyłkami: myśl o zapaleniu uchyłków.',
  str='345',
  polacz=['k-d-tasmy'],
  swiat='Między dwiema taśmami okrągły otwór do małej, zamkniętej komory o cienkich ścianach, w środku zatrzymana grudka, '
        'lekko zaróżowiony brzeg (bez krwi); można wskoczyć i wyskoczyć.')

# ---------------------------------------------------------------- odbytnica i kanał odbytu
k(glowna='k-d-odbytnica', zast=['k-d-odbytnica'],
  t='Odbytnica: zbiornik z czujnikami rozciągnięcia',
  la='rectum, plicae transversales recti',
  en='Rectum',
  kr='Odbytnica magazynuje kał. Ma duże poprzeczne fałdy, mnóstwo komórek kubkowych, pełną warstwę podłużną zamiast '
     'taśm i w dole przydankę. Jej rozciągnięcie budzi parcie na stolec.',
  wi='Odbytnica, zwana też prostnicą, różni się od okrężnicy już na pierwszy rzut oka: znikają haustra, taśmy '
     'poszerzają się i zlewają w równy płaszcz włókien podłużnych, a w światło wchodzą poprzeczne półki, które '
     'podpierają masy kałowe (zwykle trzy zastawki Houstona). Krypty są tu długie i kielichów w nich więcej niż '
     'gdziekolwiek w jelicie.\n\n'
     'Otrzewna okrywa tylko górną część. Niżej ścianę spaja z sąsiadami miednicy luźna tkanka łączna, więc nowotwór '
     'łatwo przechodzi w otaczający tłuszcz.\n\n'
     'Zwykle zbiornik jest prawie pusty. Gdy skurcz masowy wepchnie do niego stolec, mechanoreceptory zawiadamiają '
     'sploty ściany i rdzeń krzyżowy (S2–S4). Włókna przywspółczulne wzmacniają skurcz i pojawia się parcie. Jeśli '
     'chwila nie sprzyja, ściana się rozluźnia i uczucie na jakiś czas mija.\n\n'
     'W chorobie Hirschsprunga komórki grzebienia nerwowego nie dotarły do końca jelita: brak zwojów Meissnera i '
     'Auerbacha, odcinek trwa w skurczu, a jelito powyżej olbrzymio się rozdyma. Rozpoznanie daje wycinek z odbytnicy '
     'sięgający błony podśluzowej.',
  punkty=['magazyn kału, zwykle pusty',
          'poprzeczne fałdy, bardzo dużo kubkowych',
          'warstwa podłużna pełna, bez taśm',
          'w dole przydanka',
          'Hirschsprung: brak zwojów nerwowych'],
  str='342, 344, 347',
  polacz=['k-d-kanal', 'k-d-zwieracz-wew', 'k-boch-d-odbytnica'],
  swiat='Szeroka komora z półksiężycowatymi fałdami jak półki, po których się skacze; powoli napełnia się gładkimi '
        'grudkami; błyszcząca od śluzu ściana; niżej jaśniejszy lejek kanału.')

k(glowna='k-d-kanal', zast=['k-d-kanal', 'k-d-tab-caly'],
  t='Kanał odbytu: granica nabłonków i dwóch unerwień',
  la='canalis analis, linea pectinata',
  en='Anal canal and anorectal junction',
  kr='W kanale odbytu (3–4 cm) nabłonek jednowarstwowy walcowaty nagle ustępuje wielowarstwowemu płaskiemu. Ta '
     'okolica dzieli też unerwienie, odpływ krwi i typ raka: wyżej gruczolakorak, niżej płaskonabłonkowy.',
  wi='To ostatni odcinek przewodu. Na skrawku podłużnym przez połączenie odbytniczo-odbytowe po jednej stronie widać '
     'cewkowe krypty, po drugiej grube piętra komórek bez gruczołów, a w tkance pod spodem mnóstwo wolnych '
     'limfocytów. Niżej, w skórze wokół odbytu, nabłonek rogowacieje i pojawiają się włosy oraz duże gruczoły '
     'apokrynowe. Między walcowatym a płaskim bywa wąski pas przejściowy.\n\n'
     'Linia grzebieniasta u podstawy słupów jest śladem rozwoju zarodkowego. Powyżej ściana pochodzi z endodermy, ma '
     'czucie trzewne, słabo reagujące na ukłucie, a krew spływa głównie do żyły wrotnej. Poniżej: ektoderma, włókna '
     'somatyczne i odpływ do żyły głównej dolnej. Oba łożyska się łączą (zespolenie wrotno-systemowe).\n\n'
     'Przy linii uchodzą gruczoły odbytowe; ich zakażenie daje ropień i przetokę. Rak płaskonabłonkowy wiąże się z '
     'wirusem HPV.\n\n'
     'Na preparacie rozstrzygają: płaski nabłonek w wielu warstwach, podłużne słupy, w podśluzowej zatoki żylne, '
     'pogrubiała warstwa okrężna i przydanka. Ta sama kolejność pytań (nabłonek, gruczoły, podśluzowa, mięśnie, '
     'osłona) rozpozna każdy odcinek przewodu.'
     ' Tabela niżej przypomina, po czym poznać każdy z nich.',
  punkty=['3–4 cm długości',
          'nagła zmiana: walcowaty na wielowarstwowy płaski',
          'linia grzebieniasta: czucie i odpływ krwi',
          'zatoki żylne w podśluzowej',
          'z zewnątrz przydanka'],
  tab=[['Odcinek', 'Nabłonek i gruczoły', 'Cecha rozstrzygająca', 'Z zewnątrz'],
       ['Przełyk', 'wielowarstwowy płaski', 'gruczoły śluzowe w podśluzowej; mięśnie prążkowane i gładkie', 'przydanka'],
       ['Żołądek', 'dołki i gruczoły', 'trzy warstwy mięśni', 'surowicza'],
       ['Jelito cienkie', 'kosmki i krypty', 'Brunner lub Peyer', 'głównie surowicza'],
       ['Jelito grube', 'krypty bez kosmków', 'trzy taśmy', 'surowicza, niżej przydanka'],
       ['Kanał odbytu', 'wielowarstwowy płaski', 'słupy, zatoki żylne, zwieracz wewnętrzny', 'przydanka']],
  str='344–347, 349',
  polacz=['k-d-slupy', 'k-wpust-granica', 'k-d-zwieracz-wew'],
  swiat='Posadzka z okrągłymi ujściami kończy się ostrą linią; dalej matowa, gruba, łuskowata wyściółka wielowarstwowa, '
        'pod spodem prześwitują drobne limfocyty; kanał zwęża się w dół, a na progu odbytu czeka spokojne miejsce widokowe '
        'z rozświetloną mapą całego przewodu, z której można przeskoczyć do dowolnego odcinka.')

k(glowna='k-d-slupy', zast=['k-d-slupy', 'k-d-zylaki'],
  t='Słupy, zatoki i żylaki odbytu',
  la='columnae anales, sinus anales, haemorrhoides',
  en='Anal columns and haemorrhoids',
  kr='Śluzówka kanału tworzy słupy odbytu, a pod nią kryją się sploty żylne. Stale przepełnione stają się żylakami: '
     'wewnętrzne, powyżej linii grzebieniastej, krwawią bez bólu, zewnętrzne, pod skórą, bolą.',
  wi='Kilka pionowych wałków (słupy Morgagniego) tworzy śluzówka razem z podśluzową, a między nimi zostają kieszonki, '
     'zatoki odbytu. W blaszce właściwej i głębiej leżą szerokie, cienkościenne naczynia splotu odbytniczego. Nie myl '
     'dwóch znaczeń słowa zatoka: kieszonka jest na powierzchni, zatoka żylna to światło naczynia w ścianie.\n\n'
     'Te naczyniowe poduszki są prawidłowe: nabrzmiałe krwią uszczelniają kanał i pomagają zwieraczom zatrzymać gaz '
     'oraz płyn. Chorobą stają się, gdy są ciągle przekrwione, rozciągnięte i zsuwają się ku wyjściu.\n\n'
     'Winne jest ciśnienie w naczyniach, które podnoszą: brak błonnika, zaparcia, godziny na krześle, mocne parcie, '
     'także ciąża. Splot ma połączenia tętniczo-żylne, dlatego krew z pękniętego guzka bywa jasnoczerwona.\n\n'
     'Guzki wewnętrzne przykrywa nabłonek walcowaty lub przejściowy z czuciem trzewnym, więc długo nie dają o sobie '
     'znać. Zewnętrzne leżą pod wielowarstwowym płaskim z czuciem somatycznym i po zakrzepie potrafią rwać bardzo '
     'mocno.',
  punkty=['słupy Morgagniego i zatoki między nimi',
          'splot żylny w blaszce właściwej i podśluzowej',
          'wzrost ciśnienia rodzi żylaki',
          'wewnętrzne krwawią, zewnętrzne bolą'],
  klin='Świeża krew na papierze to często żylaki, ale po 45. roku życia trzeba wykluczyć raka.',
  str='344–345',
  polacz=['k-d-kanal', 'k-boch-d-slupy'],
  swiat='Pionowe wałki śluzówki i głębokie kieszonki między nimi, w które można wskoczyć; pod cienką śluzówką prześwitują '
        'sinoniebieskie kłęby żył, lekko pulsujące; jedno wybrzuszenie rośnie przy parciu fali i opada, bez krwi.')

k(glowna='k-d-zwieracz-wew', zast=['k-d-zwieracz-wew', 'k-d-zwieracz-zew'],
  t='Dwa zwieracze i akt defekacji',
  la='musculus sphincter ani internus et externus',
  en='Internal and external anal sphincters',
  kr='Zwieracz wewnętrzny (zgrubiała okrężna mięśniówka gładka) stale zaciska kanał bez udziału woli. Zewnętrzny, '
     'prążkowany i unerwiony przez nerw sromowy, rozluźniasz świadomie: to on wyznacza chwilę wypróżnienia.',
  wi='Tuż przed ujściem okrężne włókna błony mięśniowej odbytnicy grubieją w pierścień wewnętrzny. Jest toniczny '
     '(stale napięty) i daje większość ciśnienia spoczynkowego. Układ współczulny go napina, przywspółczulny '
     'rozluźnia.\n\n'
     'Z zewnątrz i niżej obejmuje go pierścień szkieletowy, sterowany somatycznie przez nerw sromowy (S2–S4): '
     'acetylocholina działa tu na receptory nikotynowe. Pomaga mu dźwigacz odbytu, którego pętla łonowo-odbytnicza '
     'zagina przejście odbytnicy w kanał.\n\n'
     'Sekwencja: odbytnica się napełnia, zwieracz wewnętrzny odruchowo puszcza (odruch odbytniczo-odbytowy przez '
     'splot Auerbacha, przekaźnik tlenek azotu), zewnętrzny na chwilę się zaciska. Gdy się zdecydujesz, rozluźniasz '
     'go razem z pętlą dźwigacza, włącza się tłocznia brzuszna, a odbytnica się kurczy.\n\n'
     'Uraz nerwu sromowego lub pęknięcie pierścienia przy porodzie dają nietrzymanie gazów i stolca. Pod mikroskopem '
     'pierścienie różnią się od razu: komórki gładkie są wrzecionowate z jądrem w środku, włókna szkieletowe grube, '
     'prążkowane, z jądrami na obwodzie.',
  punkty=['wewnętrzny: gładki, toniczny',
          'zewnętrzny: prążkowany, nerw sromowy',
          'dźwigacz odbytu wspiera zwieracze',
          'napełnienie odbytnicy rozluźnia wewnętrzny',
          'defekacja: skurcze i rozluźnienie'],
  tab=[['Cecha', 'Wewnętrzny', 'Zewnętrzny'],
       ['Mięsień', 'gładki', 'poprzecznie prążkowany'],
       ['Pochodzenie', 'mięśniówka jelita', 'mięsień szkieletowy'],
       ['Sterowanie', 'autonomiczne', 'somatyczne, zależne od woli'],
       ['Jądra', 'w środku komórki', 'na obwodzie włókna']],
  str='344–345, 349',
  polacz=['k-d-kanal', 'k-d-odbytnica'],
  swiat='Jedno długie zwężenie z dwóch pierścieni włożonych jeden w drugi: gładki, różowy wewnętrzny zaciska się we '
        'własnym rytmie, prążkowany zewnętrzny zaczyna się za nim i sięga niżej; sam się nie otwiera, maskotka „prosi” '
        'przyciskiem i po krótkiej pauzie się rozchyla; wyżej, za ścianą, ciemniejsze pasmo dźwigacza.')

# ---------------------------------------------------------------- przełyk, żołądek
k(glowna='k-d-tab-przelyk', zast=['k-d-tab-przelyk'],
  t='Preparat z przełyku: po czym go poznać',
  la='oesophagus',
  en='Identifying the oesophagus',
  kr='Nabłonek wielowarstwowy płaski nierogowaciejący, śluzowe gruczoły w podśluzowej i mięśniówka przechodząca z '
     'prążkowanej w gładką to podpis przełyku. Nawet sam mięsień szkieletowy w ścianie rury go wskazuje.',
  wi='Cewa ma około 25 cm, a w spoczynku światło zamykają podłużne fałdy. Od środka: gruby nabłonek, którego '
     'powierzchniowe komórki zachowują jądra, dalej blaszka właściwa i wyraźna blaszka mięśniowa. W podśluzowej tkwią '
     'drobne gruczoły przełykowe właściwe, głównie śluzowe. Przy dolnym końcu dochodzą gruczoły wpustowe w błonie '
     'śluzowej. Cały ten śluz słabo broni przed kwasem z żołądka, dlatego tak ważny jest dolny zwieracz.\n\n'
     'Mięśniówka ma układ okrężny wewnątrz i podłużny na zewnątrz. W górnej jednej trzeciej to włókna szkieletowe, w '
     'środkowej mieszanka, w dolnej same gładkie: płynne przejście od świadomego połknięcia do odruchowej '
     'perystaltyki. Narząd otula przydanka, spajająca go ze śródpiersiem; surowiczą ma tylko 1–2-centymetrowy odcinek '
     'w jamie brzusznej, więc nowotwory łatwo naciekają sąsiadów. Żyły błony podśluzowej w dolnym odcinku łączą układ '
     'wrotny z systemowym; przy marskości wątroby tworzą żylaki, które potrafią krwawić masywnie.\n\n'
     'Zadanie egzaminacyjne: skrawek zniszczony, czytelne są jedynie włókna poprzecznie prążkowane. Najpewniej '
     'przełyk. Drugie: długi refluks zamienia dolny nabłonek na walcowaty z komórkami kubkowymi (przełyk Barretta), '
     'co grozi gruczolakorakiem.',
  punkty=['płaski wielowarstwowy, nierogowaciejący',
          'gruczoły śluzowe w podśluzowej',
          'prążkowane, mieszane, gładkie',
          'przydanka; dolny koniec z surowiczą',
          'same włókna prążkowane: przełyk'],
  tab=[['Warstwa', 'Przełyk', 'Na co zwrócić uwagę'],
       ['Śluzowa', 'nabłonek wielowarstwowy płaski', 'brak dołków i kosmków'],
       ['Podśluzowa', 'gruczoły śluzowe', 'w przewodzie jeszcze tylko dwunastnica'],
       ['Mięśniowa', 'prążkowana, potem gładka', 'przejście typowe dla przełyku'],
       ['Zewnętrzna', 'przydanka', 'surowicza dopiero pod przeponą']],
  str='325–327, 347–349',
  polacz=['k-wpust-granica'],
  swiat='Prawdziwa ściana dolnego przełyku: gładka, jasna wyściółka w podłużnych fałdach, w głębi zarys wpustu. Tabela '
        'tylko w karcie.')

k(glowna='k-d-b12', zast=['k-d-b12', 'k-d-tab-zoladek'],
  t='Trzon żołądka i zagadka witaminy B12',
  la='gaster, anaemia perniciosa',
  en='Pernicious anaemia and gastric wall',
  kr='Autoprzeciwciała niszczą komórki okładzinowe: znika czynnik wewnętrzny i kwas, B12 nie wchłania się w jelicie '
     'krętym, rozwija się niedokrwistość megaloblastyczna. Sam żołądek poznasz po dołkach i trzech warstwach mięśni.',
  wi='Kobieta, 39 lat: blada, zadyszana, zmęczona, z szybkim tętnem, biegunką i utratą węchu. Krwinki czerwone są za '
     'duże, retikulocytów mało, B12 niska, test Schillinga (ile znakowanej witaminy się wchłonie) wypada źle. Bez '
     'kobalaminy erytroblasty nie nadążają z syntezą DNA, więc rosną, a rzadko się dzielą. Cierpią też osłonki '
     'mielinowe. Czynnik wewnętrzny (glikoproteina) łączy się z witaminą, a cały kompleks wychwytują receptory '
     '(kubilina) w końcowym jelicie krętym. Zapasy w wątrobie wystarczają na lata, więc objawy przychodzą późno.\n\n'
     'Sprawcą są przeciwciała przeciw komórkom okładzinowym (i ich pompie H⁺/K⁺) oraz przeciw czynnikowi '
     'wewnętrznemu. Gdy gruczoły zanikają, treść przestaje być kwaśna, a komórki G bez hamulca zalewają krew '
     'gastryną. Witaminę podaje się z pominięciem jelita, zwykle domięśniowo. Zdrowa komórka okładzinowa jest duża, '
     'różowa od mitochondriów, z jądrem w środku i kanalikami w głąb cytoplazmy; pobudzają ją acetylocholina, '
     'gastryna i histamina.\n\n'
     'Cała ściana na preparacie: powierzchniowe komórki śluzowe, dołki i gruczoły (w dnie i trzonie z okładzinowymi i '
     'głównymi, we wpuście i odźwierniku śluzowe), podśluzowa bez znaków szczególnych, mięśniówka z trzema słabo '
     'odgraniczonymi warstwami (od środka: skośna, okrężna, podłużna) i surowicza.',
  punkty=['okładzinowe: HCl i czynnik wewnętrzny',
          'B12 potrzebna do syntezy DNA',
          'MCV w górę, retikulocyty w dół',
          'achlorhydria i wysoka gastryna',
          'żołądek: dołki, trzy warstwy mięśni'],
  tab=[['Badanie', 'Wynik', 'Norma'],
       ['hematokryt', '32%', '36,1–44,3%'],
       ['MCV', '102 fl', '78–98 fl'],
       ['retikulocyty', '0,3%', '0,5–2,0%'],
       ['witamina B12', '95 pg/ml', '200–900 pg/ml']],
  klin='Przeciwciała przeciw komórkom okładzinowym: brak czynnika wewnętrznego, niedobór B12, duże krwinki.',
  str='326, 330–332, 347, 350',
  polacz=['k-czynnik-wewnetrzny', 'k-okladzinowa'],
  swiat='W gruczole kilka różowych komórek okładzinowych otoczonych małymi, świecącymi „przeciwciałami”; obok blade, '
        'przygaszone światło.')

# ---------------------------------------------------------------- jelito cienkie
k(glowna='k-d-sploty', zast=['k-d-sploty'],
  t='Meissner i Auerbach: dwa sploty, dwa ruchy',
  la='plexus submucosus et myentericus',
  en='Submucosal and myenteric plexuses',
  kr='Splot Meissnera w błonie podśluzowej porusza kosmkami i reguluje wydzielanie, splot Auerbacha między warstwami '
     'mięśni napędza perystaltykę. Razem tworzą jelitowy układ nerwowy, strojony przez autonomiczny.',
  wi='Na preparacie szukaj gniazd dużych, bladych neuronów z wyraźnym jąderkiem w towarzystwie drobnych komórek '
     'glejowych. W luźnej tkance pod blaszką mięśniową to Meissner; w wąskim pasie między włóknami okrężnymi a '
     'podłużnymi to Auerbach.\n\n'
     'Płytszy splot zawiaduje miocytami śluzówki i rdzeni kosmków: kosmki drgają i skracają się, wyciskając chłonkę z '
     'naczynia mleczowego. Ma też wpływ na sekrecję i przepływ krwi. Głębszy układa ruchy całej rury. Same neurony '
     'zwojowe wywodzą się z grzebienia nerwowego.\n\n'
     'Odruch perystaltyczny: treść rozciąga ścianę i pobudza neurony czuciowe; powyżej tego miejsca mięśnie okrężne '
     'kurczą się (acetylocholina, substancja P), poniżej rozluźniają (tlenek azotu, VIP). Dzięki temu pokarm jedzie w '
     'jedną stronę. Rytm podstawowy nadają komórki Cajala, rozruszniki przy splotach. Gdy w przełyku giną neurony '
     'hamujące splotu Auerbacha, dolny zwieracz nie puszcza i pokarm zalega (achalazja).\n\n'
     'Jelito radzi sobie samo, lecz nerw błędny przyspiesza pracę, a włókna współczulne ją tłumią. Po operacjach '
     'brzusznych perystaltyka potrafi na pewien czas stanąć (niedrożność porażenna).',
  punkty=['Meissner: podśluzowa, kosmki i chłonka',
          'Auerbach: między mięśniami, perystaltyka',
          'powyżej kęsa ACh, poniżej NO i VIP',
          'nerw błędny przyspiesza, współczulny hamuje'],
  tab=[['Cecha', 'Meissner', 'Auerbach'],
       ['Gdzie', 'błona podśluzowa', 'między mięśniami okrężnymi i podłużnymi'],
       ['Steruje', 'kosmki, wydzielanie, ukrwienie', 'perystaltykę'],
       ['Po łacinie', 'plexus submucosus', 'plexus myentericus']],
  str='340–342, 347–348',
  polacz=['k-jc-kosmek-miesnie', 'k-jc-auerbach'],
  swiat='Dwie siatki świecących węzłów w dwóch kolorach na różnych głębokościach: impulsy z płytszej kołyszą kosmkami, '
        'z głębszej puszczają dużą falę zaciskającą całą rurę.')

k(glowna='k-d-panetha', zast=['k-d-panetha', 'k-d-antybiotyk'],
  t='Dno krypty: komórki Panetha i tempo odnowy',
  la='cellulae Paneth, renovatio epithelii',
  en='Paneth cells and epithelial renewal',
  kr='Komórki Panetha na dnie krypt sypią lizozym, fosfolipazę A2 i defensyny; gdy ich brak, bakterii przybywa. '
     'Powyżej dzielą się komórki macierzyste, a zahamowanie odnowy przerzedza nabłonek jednowarstwowy walcowaty.',
  wi='W HE komórkę Panetha poznasz od razu: piramidalna, na samym dnie, z dużymi czerwonoróżowymi (kwasochłonnymi) '
     'ziarnami nad jądrem. To komórka egzokrynna z bogatą siateczką szorstką. Opróżnia ziarna do światła krypty, gdy '
     'wyczuje składniki bakterii. Lizozym tnie peptydoglikan ich ściany, fosfolipaza i defensyny rozrywają błonę. Ta '
     'odporność wrodzona osłania strefę podziałów.\n\n'
     'Przypadek z egzaminu: mniej komórek Panetha oznacza najpewniej więcej drobnoustrojów w jelicie. Słaba praca '
     'tych komórek wiąże się między innymi z chorobą Crohna.\n\n'
     'Komórki nabłonka rodzą się w krypcie, pną się na kosmek i w ciągu tygodnia odpadają ze szczytu, każdej doby '
     'miliardami. Komórki Panetha, jako wyjątek, wędrują w dół i żyją tygodniami.\n\n'
     'Drugi przypadek: niektóre antybiotyki spowalniają tę wymianę, więc ubywa właśnie walcowatej wyściółki. Tak '
     'samo, tylko mocniej, działają cytostatyki i napromienianie: kosmki karłowacieją, pojawia się biegunka i '
     'zapalenie błon śluzowych.',
  punkty=['Panetha: dno krypty, kwasochłonne ziarna',
          'lizozym, fosfolipaza A2, defensyny',
          'mniej Panetha: więcej bakterii',
          'odnowa nabłonka w ciągu tygodnia',
          'zahamowane podziały: ubytek wyściółki'],
  klin='Mukozytis po chemioterapii to skutek zatrzymania podziałów w kryptach.',
  str='338, 340, 348–349',
  polacz=['k-jc-paneth', 'k-jc-macierzyste'],
  swiat='Na dnie krypty komórki Panetha wyrzucają świecące ziarnistości, które rozbijają drobne pałeczki bakterii; na '
        'szczycie kosmka obok komórki odklejają się, a gdy od dołu długo nikt nie nadchodzi, pojawia się prześwit.')

k(glowna='k-d-tab-cienkie', zast=['k-d-tab-cienkie'],
  t='Dwunastnica, czcze czy kręte? Klucz do preparatu',
  la='duodenum, jejunum, ileum',
  en='Identifying segments of small intestine',
  kr='Kosmki i krypty znaczą jelito cienkie. Gruczoły Brunnera w podśluzowej wskazują dwunastnicę, kępki Peyera '
     'jelito kręte, a wysokie fałdy i długie kosmki bez tych dwóch cech sugerują czcze.',
  wi='Wspólny plan: fałdy okrężne (śluzowa z podśluzową), na nich kosmki z enterocytami o rąbku szczoteczkowym i '
     'komórkami kubkowymi, a między kosmkami krypty z komórkami Panetha i macierzystymi. Mięśniówka (pełna okrężna i '
     'pełna podłużna) niczego nie rozstrzyga. Z zewnątrz przeważa surowicza, choć dwunastnica w dużej części leży za '
     'otrzewną.\n\n'
     'Cechy rozstrzygające: Brunner to śluzowe cewki w błonie podśluzowej, których wydzielina o pH 8,1–9,3 gasi kwas '
     'z żołądka i daje trzustkowym enzymom dobre warunki. Kępki Peyera to zbite skupiska grudek w śluzowej i '
     'podśluzowej; nad nimi kosmków brak, są za to komórki M. Kubków przybywa w stronę końca.\n\n'
     'Dwie choroby do zapamiętania. Leśniowskiego-Crohna lubi koniec jelita krętego i okrężnicę, a zapalenie obejmuje '
     'całą grubość ściany: ból, krwawienie, biegunka, złe wchłanianie, przetoki i zwężenia. Celiakia (reakcja na '
     'gluten) ścina kosmki, głównie w początkowym odcinku, a krypty się wydłużają.',
  punkty=['kosmki i krypty: jelito cienkie',
          'Brunner: dwunastnica',
          'Peyer: jelito kręte',
          'Crohn: cała grubość ściany',
          'celiakia: zanik kosmków'],
  tab=[['Cecha', 'Dwunastnica', 'Czcze', 'Kręte'],
       ['Brunner', 'są', 'brak', 'brak'],
       ['Kępki Peyera', 'brak', 'rzadkie grudki', 'liczne, duże'],
       ['Fałdy okrężne', 'obecne', 'najwyższe', 'niskie, zanikają'],
       ['Komórki kubkowe', 'mało', 'więcej', 'najwięcej']],
  str='335–343, 347–348',
  polacz=['k-d-zastawka'],
  swiat='Prawdziwa ściana końca jelita krętego: kosmki, a między nimi jaśniejsze pagórki kępek Peyera, tuż przed '
        'zastawką. Tabela tylko w karcie.')

# ---------------------------------------------------------------- jama ustna
k(glowna='k-d-jezyk-rogi', zast=['k-d-jezyk-rogi'],
  t='Brodawki języka: które rogowacieją',
  la='papillae linguales',
  en='Keratinisation of lingual papillae',
  kr='Brodawki nitkowate są silnie zrogowaciałe i nie mają kubków smakowych, grzybowate rogowacieją tylko lekko, a '
     'liściaste i okolone wcale. Rowy okolonych stale płuczą surowicze gruczoły von Ebnera.',
  wi='Wszystkie cztery rodzaje to uwypuklenia śluzówki z rdzeniem z blaszki właściwej, rozsiane na przednich dwóch '
     'trzecich grzbietu, przed bruzdą w kształcie litery V. Za nią leżą już migdałki językowe.\n\n'
     'Rozpoznanie w mikroskopie: nitkowate to ostre stożki w czapie keratyny, najliczniejsze; dają szarobiały kolor i '
     'tarkę potrzebną przy żuciu. Grzybowate mają wąską szyjkę, szeroki wierzch i mocno ukrwiony rdzeń, więc na żywym '
     'języku wyglądają jak czerwone kropki. Liściaste to równoległe grzbiety na brzegach, u starszych ludzi '
     'szczątkowe. Okolonych jest 8–12, mają 1–3 mm i głęboki rów, a każda nosi na boku około 250 kubków.\n\n'
     'Do rowu uchodzą przewody małych gruczołów surowiczych (von Ebnera). Strumień płynu zmywa resztki, żeby można '
     'było poczuć nowy smak, a zawarta w nim lipaza nie dopuszcza do powstania tłustego nalotu na kubkach. Choć '
     'brodawki okolone leżą przed bruzdą, smak z nich niesie nerw językowo-gardłowy (IX), a z reszty przednich dwóch '
     'trzecich struna bębenkowa (VII).\n\n'
     'Skojarzenia kliniczne: białe plamy na bokach języka może wywołać wirus Epsteina-Barr, a pleśniawki na '
     'grzbiecie, u niemowląt i osób z niedoborem odporności, drożdżak Candida.',
  punkty=['nitkowate: silne rogowacenie, bez kubków',
          'grzybowate: lekkie rogowacenie',
          'liściaste i okolone: miękki wierzch',
          '8–12 okolonych, ok. 250 kubków na każdej',
          'gruczoły von Ebnera płuczą rowy'],
  tab=[['Brodawka', 'Rogowacenie', 'Kubki smakowe'],
       ['nitkowata', 'silne', 'brak'],
       ['grzybowata', 'lekkie', 'nieliczne'],
       ['liściasta', 'brak', 'na bokach grzbietów'],
       ['okolona', 'brak', 'najwięcej']],
  str='318–319, 348–349',
  polacz=['k-jezyk-nitkowate', 'k-jezyk-grzybowate'],
  swiat='Na grzbiecie języka twarde, białawe stożki obok miękkich, różowych kopułek i wałów; maskotka czuje różnicę, '
        'skacząc po nich (twarde dźwięczą, miękkie uginają się).')

k(glowna='k-d-zeby', zast=['k-d-zeby'],
  t='Przypadek: opalizujące mleczaki i wadliwa zębina',
  la='dentinum, dentinogenesis imperfecta',
  en='Dentine disorder',
  kr='Opalizujące, kruche zęby z dużą komorą i rzadkimi, krzywymi kanalikami to wada zębiny: zmineralizowanego '
     'kolagenu, który robią odontoblasty z grzebienia nerwowego. Szkliwo odpryskuje, bo nie ma dobrej podpory.',
  wi='Czternastomiesięcznej dziewczynce wyrosły mleczaki o perłowym połysku, pobrużdżone i obłamane. RTG: korony jak '
     'bańki, korzenie nitkowate, komora za szeroka. Pod mikroskopem tkanka wokół miazgi ma kanaliki bezładne i daleko '
     'od siebie. Uszkodzona jest więc zębina.\n\n'
     'Prawidłowa zawiera ok. 70% hydroksyapatytu (jest twardsza od kości), a resztę stanowią głównie kolagen typu I i '
     'proteoglikany. Odontoblasty wylewają miękką prezębinę, która po mniej więcej dobie wapnieje dzięki pęcherzykom '
     'macierzy. Cofając się ku środkowi, zostawiają w kanaliku długą wypustkę (włókno Tomesa). Żyją dalej w dojrzałym '
     'zębie, dokładają warstwy i naprawiają szkody.\n\n'
     'Dla porównania szkliwo to 96% minerału bez kolagenu, produkt ameloblastów pochodzenia ektodermalnego. Przy '
     'chorobie samego szkliwa kanaliki pod spodem byłyby równe.\n\n'
     'Obraz pasuje do dentinogenesis imperfecta, która bierze się z mutacji genu sialofosfoproteiny zębiny (DSPP) '
     'albo kolagenu I; w tym drugim wypadku towarzyszy wrodzonej łamliwości kości.',
  punkty=['zębina: kolagen I i ok. 70% minerału',
          'odontoblasty z grzebienia nerwowego',
          'kanaliki z włóknami Tomesa',
          'szkliwo: 96% minerału, ameloblasty',
          'mutacja DSPP lub kolagenu I'],
  klin='Kruche, opalizujące zęby i nieregularne kanaliki wskazują na wadę zębiny, nie szkliwa.',
  tab=[['Cecha', 'Zębina', 'Szkliwo'],
       ['Minerał', 'ok. 70%', '96%'],
       ['Białko', 'kolagen I', 'amelogenina, bez kolagenu'],
       ['Komórki', 'odontoblasty', 'ameloblasty'],
       ['Pochodzenie', 'grzebień nerwowy', 'ektoderma']],
  str='321–322, 349',
  polacz=['k-zab-odontoblasty', 'k-zab-wypustki'],
  swiat='Obok zdrowej zębiny z równymi kanalikami fragment z poplątanymi, rzadkimi kanalikami i pęknięciem; porównanie '
        'w jednym miejscu, bez krwi.')
