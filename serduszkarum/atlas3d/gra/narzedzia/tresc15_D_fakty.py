# -*- coding: utf-8 -*-
# Junqueira rozdz. 15, część D (jelito grube, kanał odbytu, tabela 15-2, podsumowanie, pytania), str. 342–350.
# Wiersz: (waga, karta|None, fakt[, powód braku karty]). Karty k-d-… są w części D, inne w A/B/C (ten sam plik kart gry).
F = []


def blok(str_, gdzie, *wiersze):
    for w in wiersze:
        waga, karta, fakt = w[0], w[1], w[2]
        F.append((str_, waga, karta, gdzie, fakt, w[3] if len(w) > 3 else ''))


T = 'dane techniczne preparatu (powiększenie, barwienie, zgoda na publikację) – bez wartości w grze'

# ---------- tekst: początek rozdziału o jelicie grubym (str. 342, prawa szpalta) ----------
blok('342', 'tekst: Jelito grube (wstęp)',
     (1, 'k-d-grube', 'Jelito grube zapewnia wchłanianie wody i elektrolitów.'),
     (1, 'k-d-grube', 'Jelito grube formuje kał z niestrawionego pokarmu.'),
     (1, 'k-d-grube', 'Dzieli się na kątnicę, okrężnicę i odbytnicę.'),
     (1, 'k-d-zastawka', 'Kątnica jest krótka; należą do niej zastawka krętniczo-kątnicza i wyrostek robaczkowy.'),
     (1, 'k-d-grube', 'Okrężnica ma cztery części: wstępującą, poprzeczną, zstępującą i esowatą.'),
     (1, 'k-d-odbytnica', 'W odbytnicy magazynowany jest kał przed wydaleniem.'),
     (1, 'k-d-sluzowka', 'Błona śluzowa jelita grubego nie ma kosmków.'),
     (1, 'k-d-sluzowka', 'Poza odbytnicą błona śluzowa nie ma większych fałdów.'),
     (2, 'k-d-grube', 'Jelito grube ma długość mniejszą niż jedna trzecia jelita cienkiego.'),
     (2, 'k-d-grube', 'Średnica jelita grubego jest większa niż cienkiego: 6–7 cm.'),
     (1, 'k-d-haustry', 'Ściana ma szeregowo ułożone workowate uwypuklenia – wypuklenia okrężnicy (haustra coli, haustrum = kubełek).'))

blok('342', 'tekst: błona śluzowa jelita grubego',
     (1, 'k-d-gruczoly', 'Na całej długości błona śluzowa jest gęsto wypełniona cewkowatymi gruczołami jelitowymi.'),
     (1, 'k-d-gruczoly', 'Gruczoły i powierzchnię jelita wyścielają komórki kubkowe i komórki absorpcyjne.'),
     (2, 'k-d-gruczoly', 'Wśród nich jest niewielka liczba komórek enteroendokrynowych.'),
     (1, 'k-d-kolonocyt', 'Walcowate komórki absorpcyjne (kolonocyty) mają nieregularne mikrokosmki.'),
     (1, 'k-d-kolonocyt', 'Kolonocyty mają rozszerzone przestrzenie międzykomórkowe, co wskazuje na aktywne wchłanianie płynów.'),
     (1, 'k-d-kubkowe', 'Komórki kubkowe produkują śluz zwilżający powierzchnię.'),
     (1, 'k-d-kubkowe', 'Komórki kubkowe są coraz liczniejsze wzdłuż okrężnicy i w odbytnicy.'))
blok('342–343', 'tekst: błona śluzowa jelita grubego',
     (1, 'k-d-macierzyste', 'Komórki macierzyste nabłonka leżą w dolnej jednej trzeciej długości każdego gruczołu.'))

blok('343', 'tekst: blaszka właściwa, błona mięśniowa i surowicza',
     (1, 'k-d-malt', 'Blaszka właściwa jelita grubego jest bogata w komórki limfatyczne i grudki chłonne.'),
     (2, 'k-d-malt', 'Grudki chłonne często sięgają aż do błony podśluzowej.'),
     (1, 'k-d-malt', 'Duża ilość MALT wiąże się z dużą populacją bakterii w świetle jelita grubego.'),
     (1, 'k-d-wyrostek', 'Wyrostek robaczkowy ma minimalną funkcję absorpcyjną.'),
     (1, 'k-d-wyrostek', 'Wyrostek robaczkowy jest istotnym składnikiem tkanki MALT (por. rozdz. 14).'),
     (1, 'k-d-tasmy', 'Błona mięśniowa okrężnicy ma warstwę okrężną i podłużną, ale podłużna różni się od tej w jelicie cienkim.'),
     (1, 'k-d-tasmy', 'Włókna warstwy zewnętrznej są zebrane w trzy oddzielne podłużne pasma – taśmy okrężnicy (taeniae coli).'),
     (1, 'k-d-surowicza', 'Wewnątrzotrzewnowa część jelita grubego jest pokryta błoną surowiczą.'),
     (1, 'k-d-surowicza', 'Błona surowicza ma małe, uszypułowane uwypuklenia tkanki tłuszczowej – przyczepki sieciowe (nazwa z przypisu tłumaczy).'))

blok('343', 'ramka kliniczna: rak jelita grubego',
     (2, 'k-d-rak', 'Rak jelita grubego jest gruczolakorakiem.'),
     (2, 'k-d-rak', 'Początkowo rozwija się z łagodnych polipów gruczolakowatych w nabłonku błony śluzowej.'),
     (2, 'k-d-rak', 'Polipy występują zwykle w nabłonku odbytnicy, okrężnicy esowatej i dystalnego odcinka zstępującej.'),
     (2, 'k-d-rak', 'Częściej pojawiają się przy diecie ubogiej w błonnik: mniejsza objętość mas kałowych wydłuża kontakt śluzówki z toksynami w kale.'),
     (2, 'k-d-rak', 'Badania przesiewowe: sigmoidoskopia lub kolonoskopia w celu potwierdzenia polipów.'),
     (2, 'k-d-rak', 'Test na krew utajoną w kale: krwawienie może wynikać z naciekania gruczolakoraka w głąb błony śluzowej.'))

# ---------- ryc. 15-31 (str. 344) ----------
blok('344', 'ryc. 15-31: podpis – jelito grube z przodu',
     (1, 'k-d-grube', 'Jelito grube to kątnica, okrężnica (wstępująca, poprzeczna, zstępująca, esowata) i odbytnica.'),
     (1, 'k-d-zastawka', 'Zastawka krętniczo-kątnicza leży między końcem jelita krętego a początkowym, workowatym poszerzeniem jelita grubego (kątnicą).'),
     (1, 'k-d-wyrostek', 'Wyrostek robaczkowy to cienkie przedłużenie kątnicy.'),
     (2, 'k-d-sluzowka', 'Błona śluzowa ma tylko płytkie fałdy i nie tworzy kosmków.'),
     (1, 'k-d-tasmy', 'Zewnętrzna warstwa podłużna składa się tylko z trzech wyraźnych pasm – taśm okrężnicy.'),
     (1, 'k-d-haustry', 'Taśmy kształtują wypuklenia okrężnicy w jej ścianie.'),
     (2, 'k-d-surowicza', 'Błona surowicza przechodzi w sposób ciągły z krezki, która jelito podtrzymuje.'),
     (1, 'k-d-surowicza', 'Na błonie surowiczej są liczne uszypułowane grudki tłuszczu – przyczepki sieciowe.'))
blok('344', 'ryc. 15-31b: podpis – kanał odbytu',
     (1, 'k-d-kanal', 'Na dalszym końcu odbytnicy jest kanał odbytu.'),
     (1, 'k-d-slupy', 'Błona śluzowa i podśluzowa kanału odbytu są mocno unaczynione i zawierają zatoki żylne.'),
     (1, 'k-d-slupy', 'Tworzą ciąg podłużnych fałdów: słupy odbytu (słupy Morgagniego).'),
     (2, 'k-d-slupy', 'Między słupami leżą zatoki odbytu (w podpisie nazwane „żylnymi”).'),
     (1, 'k-d-zwieracz-zew', 'Kał gromadzący się w odbytnicy jest wydalany w wyniku skurczu mięśni.'),
     (1, 'k-d-zwieracz-wew', 'Zwieracz wewnętrzny odbytu jest przedłużeniem warstwy okrężnej błony mięśniowej.'),
     (1, 'k-d-zwieracz-zew', 'Zwieracz zewnętrzny tworzą mięśnie poprzecznie prążkowane, zależne od woli.'))
blok('344', 'ryc. 15-31: etykiety',
     (2, 'k-d-haustry', 'Okrężnica ma zgięcie prawe i zgięcie lewe.'),
     (3, 'k-d-surowicza', 'Okrężnica poprzeczna i esowata mają krezki; tętnice krezkowe górna i dolna odchodzą od aorty brzusznej i zaopatrują jelito.'),
     (3, 'k-d-odbytnica', 'W odbytnicy jest duży fałd wystający w poprzek światła (na schemacie podpisany „zastawka odbytu”; karta mówi o fałdzie, mylącej etykiety celowo nie powtarza).'),
     (3, 'k-d-zwieracz-wew', 'Po bokach kanału odbytu leży mięsień dźwigacz odbytu; pod nim żyły i oba zwieracze.'),
     (3, 'k-d-odbytnica', 'Etykiety schematu: „prostnica” jako inna nazwa odbytnicy, odbyt.'))

# ---------- ryc. 15-32 (str. 345) ----------
blok('345', 'ryc. 15-32a: ściana jelita grubego (schemat)',
     (1, 'k-d-warstwy', 'Ściana jelita grubego składa się z czterech typowych warstw.'),
     (2, 'k-d-warstwy', 'Błona śluzowa: nabłonek jednowarstwowy walcowaty, gruczoły jelitowe, blaszka właściwa z grudkami chłonnymi, blaszka mięśniowa błony śluzowej.'),
     (2, 'k-d-sluzowka', 'Na powierzchni widać ujścia gruczołów jelitowych.'),
     (2, 'k-d-warstwy', 'Błona podśluzowa jest dobrze unaczyniona; biegną w niej tętniczki, żyły i nerwy.'),
     (1, 'k-d-tasmy', 'Błona mięśniowa ma typową okrężną warstwę wewnętrzną, a warstwa podłużna występuje tylko w trzech równomiernie rozmieszczonych pasmach.'),
     (2, 'k-d-warstwy', 'Na zewnątrz leży błona surowicza.'))
blok('345', 'ryc. 15-32b: błona śluzowa i podśluzowa (mikrofotografia)',
     (1, 'k-d-gruczoly', 'Błonę śluzową zajmują głównie cewkowe gruczoły jelitowe sięgające do blaszki mięśniowej błony śluzowej.'),
     (2, 'k-d-malt', 'W blaszce właściwej są liczne elementy tkanki MALT.'),
     (3, None, 'Preparat ryc. 15-32b: 80×, barwienie HE.', T))

blok('345', 'ramka kliniczna: żylaki odbytu',
     (2, 'k-d-zylaki', 'Nadmierne wypełnienie naczyń błony śluzowej lub podśluzowej kanału odbytu może powodować bolesne żylaki odbytu.'),
     (2, 'k-d-zylaki', 'Zwykle przyczyną jest dieta uboga w błonnik, zaparcia, długie siedzenie lub duży wysiłek przy defekacji.'),
     (2, 'k-d-zylaki', 'Czynniki te zwiększają ciśnienie w naczyniach (według tłumacza bywają też przyczyną miejscowego krwawienia).'))

blok('345', 'tekst: kanał odbytu',
     (1, 'k-d-kanal', 'Kanał odbytu to dystalny koniec przewodu pokarmowego, długości 3–4 cm.'),
     (1, 'k-d-kanal', 'W połączeniu odbytniczo-odbytowym nabłonek jednowarstwowy walcowaty odbytnicy zastępuje nabłonek wielowarstwowy płaski.'),
     (1, 'k-d-slupy', 'Błona śluzowa i podśluzowa kanału odbytu tworzą kilka podłużnych fałdów – słupy odbytu.'),
     (1, 'k-d-slupy', 'Blaszka właściwa i błona podśluzowa słupów zawierają zatoki splotu żylnego odbytu.'),
     (1, 'k-d-zwieracz-wew', 'Blisko odbytu warstwa okrężna mięśni odbytnicy tworzy zwieracz wewnętrzny odbytu.'),
     (1, 'k-d-zwieracz-zew', 'Defekacja jest wynikiem działania zależnych od woli mięśni szkieletowych zwieracza zewnętrznego.'),
     (3, 'k-d-tab-caly', 'Tabela 15-2 podsumowuje histologiczne cechy części przewodu pokarmowego.'))

blok('345', 'ramka kliniczna: uchyłkowatość jelita grubego',
     (2, 'k-d-uchylki', 'Błona jelita grubego może uwypuklić się między taśmami okrężnicy w uchyłki – to uchyłkowatość.'),
     (2, 'k-d-uchylki', 'Może wynikać z wad budowy ściany, wysokiego ciśnienia w świetle lub przewlekłych zaparć.'),
     (2, 'k-d-uchylki', 'Kał unieruchomiony w uchyłku może wywołać miejscowy stan zapalny – zapalenie uchyłków.'))

# ---------- ryc. 15-33 i 15-34 (str. 346) ----------
blok('346', 'ryc. 15-33a: przekrój poprzeczny okrężnicy',
     (2, 'k-d-warstwy', 'Widać warstwę mięśniówki zewnętrznej z taśmami (przeciętymi poprzecznie), błonę podśluzową i śluzową z gruczołami.'),
     (2, 'k-d-gruczoly', 'Na przekroju większość gruczołów jest przecięta poprzecznie, niektóre podłużnie.'))
blok('346', 'ryc. 15-33b: gruczoły w przekroju poprzecznym',
     (1, 'k-d-gruczoly', 'Gruczoły to nabłonek jednowarstwowy walcowaty wokół światła, otoczony blaszką właściwą z wieloma wolnymi limfocytami.'),
     (2, 'k-d-malt', 'Limfocyty widać też w obrębie nabłonka.'))
blok('346', 'ryc. 15-33c: barwienie na glikoproteiny (PAS)',
     (2, 'k-d-kubkowe', 'Barwienie na glikoproteiny uwidacznia śluz w świetle gruczołu.'),
     (1, 'k-d-gruczoly', 'W nabłonku są dwa główne rodzaje komórek: kubkowe i walcowate wyspecjalizowane w absorpcji wody.'))
blok('346', 'ryc. 15-33d: TEM kolonocytów',
     (1, 'k-d-kolonocyt', 'Kolonocyty mają na szczytach krótkie mikrokosmki.'),
     (1, 'k-d-kolonocyt', 'Poszerzone przestrzenie międzykomórkowe z palczastymi wypustkami błon to oznaka aktywnego transportu wody.'),
     (1, 'k-d-kolonocyt', 'Wchłanianie wody jest bierne i następuje wtórnie do aktywnego transportu sodu przez powierzchnię boczno-podstawną.'),
     (3, None, 'Preparaty ryc. 15-33: 14× HE, 200× HE, 400× PAS, TEM 2500×.', T))
blok('346', 'ryc. 15-34: połączenie odbytniczo-odbytowe',
     (1, 'k-d-kanal', 'Nabłonek jednowarstwowy walcowaty z cewkowymi gruczołami odbytnicy zmienia się nagle w wielowarstwowy płaski w kanale odbytu.'),
     (2, 'k-d-kanal', 'Tkanka łączna blaszki właściwej ma dużo wolnych limfocytów.'),
     (3, None, 'Preparat ryc. 15-34: 40×, HE, przekrój podłużny.', T))

# ---------- tabela 15-2 (str. 347) ----------
blok('347', 'tabela 15-2: przełyk',
     (2, 'k-d-tab-przelyk', 'Przełyk: nabłonek wielowarstwowy płaski nierogowaciejący; gruczoły wpustowe na dolnym końcu.'),
     (2, 'k-d-tab-przelyk', 'Przełyk: w błonie podśluzowej małe gruczoły przełykowe, głównie śluzowe.'),
     (2, 'k-d-tab-przelyk', 'Przełyk: w górnej części dwie warstwy mięśni poprzecznie prążkowanych, w dolnej gładkich, w środkowej przemieszane.'),
     (2, 'k-d-tab-przelyk', 'Przełyk: z zewnątrz przydanka, z wyjątkiem dolnego końca pokrytego błoną surowiczą.'))
blok('347', 'tabela 15-2: żołądek (wpust, dno, trzon, odźwiernik)',
     (2, 'k-d-tab-zoladek', 'Żołądek: powierzchniowe komórki śluzowe i dołki prowadzące do gruczołów z komórkami okładzinowymi i głównymi (dno, trzon) albo śluzowych wpustowych i odźwiernikowych.'),
     (2, 'k-d-tab-zoladek', 'Żołądek: błona podśluzowa bez cech różnicujących.'),
     (2, 'k-d-tab-zoladek', 'Żołądek: trzy niezbyt wyraźne warstwy mięśni gładkich – wewnętrzna skośna, środkowa okrężna, zewnętrzna podłużna.'),
     (2, 'k-d-tab-zoladek', 'Żołądek: z zewnątrz błona surowicza.'))
blok('347', 'tabela 15-2: jelito cienkie',
     (2, 'k-d-tab-cienkie', 'Jelito cienkie: fałdy okrężne, kosmki z enterocytami i komórkami kubkowymi, krypty z komórkami Panetha i macierzystymi; kępki Peyera w krętym.'),
     (2, 'k-d-tab-cienkie', 'Jelito cienkie: w podśluzowej gruczoły dwunastnicze (Brunnera), całkowicie śluzowe; w krętym możliwe kępki Peyera.'),
     (2, 'k-d-tab-cienkie', 'Jelito cienkie: błona mięśniowa bez cech różnicujących.'),
     (2, 'k-d-tab-cienkie', 'Jelito cienkie: głównie błona surowicza.'))
blok('347', 'tabela 15-2: jelito grube',
     (2, 'k-d-tab-grube', 'Jelito grube (kątnica, okrężnica, odbytnica): gruczoły jelitowe z komórkami kubkowymi i absorpcyjnymi.'),
     (2, 'k-d-tab-grube', 'Jelito grube: błona podśluzowa bez cech różnicujących.'),
     (2, 'k-d-tab-grube', 'Jelito grube: zewnętrzna warstwa mięśniowa w trzech odrębnych taśmach okrężnicy.'),
     (1, 'k-d-tab-grube', 'Jelito grube: głównie błona surowicza, na wysokości odbytnicy przydanka.'))
blok('347', 'tabela 15-2: kanał odbytu',
     (2, 'k-d-tab-caly', 'Kanał odbytu: nabłonek wielowarstwowy płaski; podłużne słupy odbytu.'),
     (2, 'k-d-tab-caly', 'Kanał odbytu: w błonie podśluzowej zatoki żylne.'),
     (2, 'k-d-tab-caly', 'Kanał odbytu: pogrubiała okrężna warstwa wewnętrzna tworzy zwieracz wewnętrzny.'),
     (2, 'k-d-tab-caly', 'Kanał odbytu: z zewnątrz przydanka.'))
blok('347', 'tabela 15-2: nagłówki kolumn',
     (3, 'k-d-sploty', 'Błona podśluzowa zawiera sploty nerwowe podśluzowe, a błona mięśniowa splot między warstwą okrężną i podłużną.'))

# ---------- podsumowanie (str. 348–349) ----------
blok('348', 'podsumowanie: jama ustna',
     (2, 'k-usta-sluzowka-wyscielajaca', 'Jama ustna jest wyścielona głównie śluzówką z nabłonkiem wielowarstwowym płaskim nierogowaciejącym.'),
     (2, 'k-usta-sluzowka-zujaca', 'Na podniebieniu twardym i dziąsłach nabłonek wielowarstwowy płaski rogowaciejący.'),
     (2, 'k-d-jezyk-rogi', 'Nitkowate brodawki pokrywa nabłonek rogowaciejący, a liściaste, grzybowate i okolone – nierogowaciejący (tekst i ryc. 15-5, s. 319: grzybowate lekko zrogowaciałe).'),
     (2, 'k-jezyk-kubek', 'Brodawki poza nitkowatymi mają na powierzchniach bocznych kubki smakowe.'),
     (2, 'k-jezyk-komorki', 'Kubek ma komórki czuciowe z synapsami do włókien nerwowych, komórki podporowe i otwór smakowy na wierzchołku.'),
     (2, 'k-zab-budowa', 'Szkliwo pokrywa koronę i sięga szyjki, gdzie styka się z cementem (podsumowanie pisze skrótowo: pokrywa „koronę i szyjkę”; tekst i ryc. ze s. 320: koronę).'),
     (2, 'k-zab-miazga', 'Komora zęba z unaczynioną i unerwioną miazgą jest otoczona zębiną korony i korzenia.'),
     (2, 'k-zab-ameloblasty', 'Szkliwo mineralizuje w równoległe pryzmaty pod kontrolą amelogeniny; wydzielają je ameloblasty narządu szkliwotwórczego.'),
     (2, 'k-zab-odontoblasty', 'Przedzębinę wydzielają odontoblasty na obwodzie miazgi; trwają w dojrzałym zębie, a ich wypustki leżą w kanalikach zębiny.'),
     (2, 'k-zab-ozebna', 'Ozębna: cement wokół zębiny korzenia oraz więzadło ozębinowe łączące cement z kością zębodołu.'))
blok('348', 'podsumowanie: warstwy przewodu',
     (1, 'k-ogol-warstwy', 'Od przełyku do odbytnicy cztery warstwy: śluzowa, podśluzowa, mięśniowa i przydanka lub błona surowicza.'),
     (1, 'k-ogol-sluzowka', 'Błona śluzowa zmienia się wzdłuż przewodu, ale zawsze ma nabłonek, blaszkę właściwą i blaszkę mięśniową.'))
blok('348', 'podsumowanie: przełyk',
     (2, 'k-przelyk-nablonek', 'Przełyk ma nabłonek wielowarstwowy płaski nierogowaciejący.'),
     (2, 'k-przelyk-miesnie-srodek', 'Mięśnie przełyku: prążkowane w górnej części, gładkie w dolnej, oba rodzaje w środkowej.'),
     (2, 'k-d-tab-przelyk', 'Większość warstwy zewnętrznej przełyku to przydanka łącząca go z innymi strukturami śródpiersia.'),
     (1, 'k-wpust-granica', 'W połączeniu przełykowo-żołądkowym nabłonek zmienia się nagle w walcowaty, który wpukla się w rozgałęzione gruczoły cewkowe.'))
blok('348', 'podsumowanie: żołądek',
     (2, 'k-zoladek-czesci', 'Żołądek ma cztery części; wpust i odźwiernik są histologicznie podobne, tak samo dno i trzon.'),
     (2, 'k-zoladek-dolki', 'W dnie i trzonie są liczne dołki wyścielone powierzchniowymi komórkami śluzowymi.'),
     (2, 'k-gruczoly-dna', 'Dołki prowadzą do rozgałęzionych gruczołów żołądkowych.'),
     (1, 'k-zoladek-nablonek', 'Powierzchniowe komórki śluzowe dają gruby, lepki śluz z wodorowęglanami, chroniący je i blaszkę właściwą.'),
     (2, 'k-zoladek-ciesn', 'Gruczoły żołądkowe mają cztery rodzaje komórek i komórki macierzyste w wąskiej szyjce.'),
     (2, 'k-komorki-szyjki', 'Komórki śluzowe szyjki to niedojrzałe prekursory powierzchniowych; po drodze do dołków dają śluz mniej alkaliczny.'),
     (1, 'k-okladzinowa', 'Komórki okładzinowe: duże, z wieloma mitochondriami i kanalikami; wytwarzają HCl do soku żołądkowego.'),
     (1, 'k-czynnik-wewnetrzny', 'Komórki okładzinowe wydzielają czynnik wewnętrzny niezbędny do wchłaniania witaminy B12.'),
     (1, 'k-glowna', 'Komórki główne są skupione głównie w dolnej połowie gruczołów żołądkowych.'),
     (2, 'k-dokrewne-nazwy', 'Komórki enteroendokrynowe należą do układu DNES i uwalniają hormony peptydowe regulujące trawienie.'),
     (2, 'k-gruczoly-odzwiernikowe', 'Gruczoły odźwiernikowe i wpustowe to prawie same walcowate komórki śluzowe, bez okładzinowych i głównych.'))
blok('348', 'podsumowanie: jelito cienkie',
     (2, 'k-jc-brunner', 'Jelito cienkie: dwunastnica z gruczołami śluzowymi w podśluzowej (dwunastniczymi), czcze i kręte.'),
     (2, 'k-jc-malt', 'Jelito kręte ma duże kępki Peyera w błonie śluzowej i podśluzowej.'),
     (2, 'k-jc-kosmki', 'We wszystkich częściach miliony kosmków: nabłonek walcowaty okrywa rdzeń z blaszki właściwej.'),
     (2, 'k-jc-krypty', 'Między kosmkami są proste cewkowe gruczoły jelitowe (krypty).'),
     (2, 'k-jc-macierzyste', 'Z komórek macierzystych krypt powstają kubkowe i enterocyty, a także komórki Panetha.'),
     (2, 'k-jc-paneth', 'Komórki Panetha produkują defensyny i leżą na dnie gruczołów.'),
     (2, 'k-jc-cukry-bialka', 'Cukry proste i aminokwasy powstają dzięki enzymom glikokaliksu i po przejściu przez enterocyt trafiają do naczyń włosowatych.'),
     (2, 'k-jc-chylomikrony', 'Lipidy w enterocytach stają się triglicerydami z apoproteinami i jako chylomikrony wchodzą do naczynia mleczowego (lacteal).'),
     (1, 'k-d-sploty', 'Mięśnie gładkie blaszki właściwej i śluzówki, sterowane splotem Meissnera, poruszają kosmki i pomagają przepływać chłonce.'),
     (1, 'k-d-sploty', 'Warstwy błony mięśniowej, sterowane splotem Auerbacha, dają silne ruchy perystaltyczne.'))
blok('349', 'podsumowanie: jelito grube',
     (2, 'k-d-grube', 'Jelito grube: krótka kątnica z wyrostkiem, czteroczęściowa okrężnica i odbytnica.'),
     (1, 'k-d-gruczoly', 'Miliony krótkich, prostych gruczołów cewkowych z komórkami kubkowymi i absorpcyjnymi (woda i elektrolity).'),
     (1, 'k-d-tasmy', 'Taśmy okrężnicy wytwarzają falę perystaltyczną przesuwającą kał do odbytnicy.'))
blok('349', 'podsumowanie: kanał odbytu',
     (2, 'k-d-kanal', 'Nabłonek walcowaty odbytnicy przechodzi nagle w wielowarstwowy płaski skóry odbytu.'),
     (2, 'k-d-zwieracz-wew', 'Warstwa okrężna tworzy zwieracz wewnętrzny, a dalej defekacją kieruje prążkowany zwieracz zewnętrzny.'))

# ---------- pytania i przypadki (str. 349–350) ----------
blok('349', 'pytania i przypadki: 1–8',
     (2, 'k-jezyk-kubek', 'Pyt. 1: najwięcej kubków smakowych mają brodawki okolone.'),
     (2, 'k-d-antybiotyk', 'Pyt. 2: antybiotyki spowalniające wymianę komórek jelita cienkiego mogą dać ubytek nabłonka jednowarstwowego walcowatego.'),
     (2, 'k-d-tasmy', 'Pyt. 3: taśmy okrężnicy leżą w błonie mięśniowej.'),
     (2, 'k-d-panetha', 'Pyt. 4: mniej komórek Panetha to najpewniej więcej bakterii jelitowych.'),
     (2, 'k-d-tab-przelyk', 'Pyt. 5: preparat, w którym zachowały się tylko włókna poprzecznie prążkowane, pochodzi z przełyku.'),
     (2, 'k-d-woda', 'Pyt. 6: zaburzenie wchłaniania wody z kału w okrężnicy może dać biegunkę.'),
     (2, 'k-jc-tluszcze-ser', 'Pyt. 7: enterocyty syntetyzują triglicerydy z wchłoniętych lipidów.'),
     (2, 'k-d-wyrostek-rakowiak', 'Pyt. 8: przypadek 52-latka – rakowiak wykryty po wycięciu wyrostka.'),
     (2, 'k-d-wyrostek-rakowiak', 'Pyt. 8: komórki enteroendokrynowe różnią się od kubkowych kierunkiem uwalniania wydzieliny.'))
blok('349', 'pytanie 9: przypadek dziewczynki',
     (2, 'k-d-zeby', '14-miesięczna dziewczynka: zęby mleczne opalizujące, nadłamane, pobrużdżone.'),
     (2, 'k-d-zeby', 'RTG: korony kuliste, korzenie cienkie, komora zęba poszerzona; biopsja: nieregularne, rzadko rozmieszczone kanaliki.'),
     (2, 'k-d-zeby', 'Wadliwa warstwa (zębina) to zmineralizowany kolagen wydzielany przez komórki z grzebieni nerwowych.'))
blok('350', 'pytanie 10: przypadek kobiety',
     (2, 'k-d-b12', '39-latka: duszność, męczliwość, bladość, tachykardia, brak węchu i biegunka.'),
     (2, 'k-d-b12', 'Ht 32% (36,1–44,3), MCV 102 fl (78–98), retikulocyty 0,3% (0,5–2,0), B12 95 pg/ml (200–900), nieprawidłowy test Schillinga.'),
     (2, 'k-d-b12', 'Autoprzeciwciała przeciw komórkom trzonu żołądka (okładzinowym) dają niedobór B12.'),
     (3, None, 'Klucz odpowiedzi: 1e, 2c, 3d, 4e, 5b, 6c, 7d, 8a, 9d, 10b.', 'treść odpowiedzi jest rozpisana w kartach przypadków i pytań'))

# ---------- dopisane przy rozstrzyganiu flag (na końcu, żeby nie przesuwać ID) ----------
blok('348', 'podsumowanie: żołądek (rozdzielone z D135)',
     (1, 'k-pepsyna', 'Komórki główne wydzielają pepsynogen, który przy niskim pH w świetle żołądka zmienia się w pepsynę, główną proteazę.'))
blok('348', 'podsumowanie: warstwy przewodu (rozdzielone z D121)',
     (1, 'k-ogol-surowicza', 'Błonę surowiczą pokrywa nabłonek mezotelialny (surowiczy).'))
