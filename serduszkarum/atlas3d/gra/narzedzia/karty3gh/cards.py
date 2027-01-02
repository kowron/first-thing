# Teksty kart G i H (KARTY3-GH). Źródło: wyłącznie Junqueira rozdz. 15-16 (spis: fakty.py).
C = {}
def card(key, **kw):
    kw['wi'] = '\n\n'.join(f'## {h}\n{t}' for h, t in kw['wi'])
    C[key] = kw

# ---------------- G: wątroba ----------------
card('watroba', id='k-16-watroba', t='Torebka i wrota wątroby',
 kr='Wątrobę okrywa cienka torebka i mezotelium, grubsza we wrotach. Tam wnikają żyła wrotna i tętnica wątrobowa, więc narząd ma dwa dopływy krwi. Waży około 1,5 kg.',
 wi=[('Z zewnątrz', 'U dorosłego człowieka ten narząd waży przeciętnie około 1,5 kg, co odpowiada mniej więcej 2% masy ciała. Płaty powleka delikatna torebka z tkanki łącznej, a na niej leży mezotelium (jednowarstwowy nabłonek błony surowiczej) należące do otrzewnej trzewnej. Ważne jest zastrzeżenie: okrywa obejmuje większość powierzchni płatów, a nie ich całość.'),
     ('Wrota i dwa dopływy', 'Na dolnej stronie znajduje się wnęka, nazywana też wrotami, po łacinie porta hepatis. Do środka wchodzą tędy dwa naczynia: żyła wrotna oraz tętnica wątrobowa. Dlatego mówi się o podwójnym ukrwieniu. Krew trafia do miąższu z dwóch niezależnych źródeł, o różnym składzie.'),
     ('Szczegóły na kolokwium', 'W tym miejscu torebka grubieje. W przeciwną stronę opuszczają tędy narząd trzy struktury: żyła wątrobowa, naczynia limfatyczne oraz przewód wątrobowy wspólny, który niesie żółć. Nie zamień kierunków: żyła wrotna i tętnica wchodzą, a chłonka i żółć wychodzą. Wrota leżą na powierzchni dolnej, nie górnej. Cienka torebka i jej zgrubienie to dwie cechy, o które łatwo zapytać razem.')],
 punkty=['ok. 1,5 kg, czyli ok. 2% masy ciała', 'cienka torebka i mezotelium otrzewnej trzewnej (większość płatów)', 'wrota (porta hepatis) na dolnej stronie, torebka grubsza', 'wchodzą: żyła wrotna i tętnica wątrobowa'],
 tab=[['Przez wrota', 'Co'], ['wchodzą', 'żyła wrotna, tętnica wątrobowa'], ['wychodzą', 'żyła wątrobowa, naczynia limfatyczne, przewód wątrobowy wspólny']],
 str='360', polacz=['k-16-krew-watroby', 'k-16-przestrzen-wrotna', 'k-16-drogi-zolciowe'])

card('przewody-lacza', id='k-16-przewody-lacza-sie', t='Przewody w głębi wątroby i dwa źródła raka',
 kr='Małe przewody żółciowe zlewają się w coraz szersze, aż powstają prawy i lewy wątrobowy. Złośliwe guzy wątroby w większości wyrastają z hepatocytów albo z cholangiocytów tych przewodów.',
 wi=[('Ku wyjściu', 'Idąc z nurtem żółci, mijasz kolejne połączenia. Przewody biegnące między płacikami stopniowo się ze sobą zlewają, a każdy następny jest większy od poprzednich. Na końcu tej drogi powstają dwa pnie: prawy i lewy przewód wątrobowy. Dopiero one opuszczają narząd.'),
     ('Czym są wyścielone', 'Od środka takie przewody pokrywa jedna warstwa cholangiocytów, czyli komórek nabłonka dróg żółciowych. Mają kształt sześcienny albo walcowaty. Jedyny fragment drogi żółci pozbawiony takiej wyściółki to najdrobniejsze kanaliki między hepatocytami.'),
     ('Dwa źródła raka', 'Większość nowotworów złośliwych tego narządu bierze początek z jednego z dwóch rodzajów komórek: z hepatocytów albo z cholangiocytów przewodów wątrobowych. Rak wywodzący się z komórek miąższu to rak wątrobowokomórkowy. Jego rozwój wiąże się z zaburzeniami nabytymi w ciągu życia, takimi jak te, o których uczysz się w szkole: wirusowe zapalenie wątroby i marskość.'),
     ('Szczegóły na kolokwium', 'Zwróć uwagę na słowo „większość”: nie każdy guz złośliwy wątroby pochodzi z tych dwóch typów. Jeśli odpowiedź wskazuje jako typowe źródło komórki Kupffera, komórki Ito albo śródbłonek, jest fałszywa. Nie myl też przewodów wątrobowych prawego i lewego z przewodem wątrobowym wspólnym, który powstaje dopiero z ich połączenia.')],
 punkty=['małe przewody → coraz większe → prawy i lewy wątrobowy', 'wyściółka: jedna warstwa cholangiocytów', 'większość raków: z hepatocytów lub cholangiocytów', 'rak wątrobowokomórkowy ma tło nabyte'],
 str='364, 368, 371', polacz=['k-16-cholangiocyty', 'k-16-drogi-zolciowe', 'k-16-marskosc'])

card('miedzyplac', id='k-16-miedzyplacikowe', t='Przewód międzypłacikowy i jego pochewka',
 kr='Przewód międzypłacikowy wyścielają sześcienne lub walcowate cholangiocyty, a wokół leży wyraźna pochewka tkanki łącznej. Przyjmuje żółć z kanalików Heringa i przekazuje ją do coraz większych dróg.',
 wi=[('Gdzie jesteś', 'Kanaliki Heringa są krótkie i szybko oddają żółć dalej. Po drodze są przewody okołopłacikowe, czyli biegnące tuż wokół płacika, a następnie międzypłacikowe, położone między sąsiednimi płacikami, w przestrzeniach wrotnych. Stąd żółć płynie drogami wyższego rzędu w stronę wyjścia z narządu.'),
     ('Jak wygląda ściana', 'Światło otacza pojedynczy rząd cholangiocytów. Te komórki mogą być sześcienne albo walcowate. Na zewnątrz nabłonka leży wyraźna pochewka z tkanki łącznej, rodzaj kołnierza z włókien oddzielającego rurkę od miąższu.'),
     ('Czym różni się od kanalika', 'Przewód ma dwie rzeczy, których brakuje kanalikowi żółciowemu: własny nabłonek i łącznotkankową otoczkę. Kanalik jest tylko szczeliną w błonach dwóch hepatocytów, zamkniętą obwódkami zamykającymi.'),
     ('Szczegóły na kolokwium', 'Przy triadzie mowa o nabłonku sześciennym, a opisując przewody za kanalikami Heringa, dopuszcza się cholangiocyty sześcienne lub walcowate. Żadna z tych wersji nie jest więc błędem, natomiast nabłonek wielowarstwowy płaski czy przejściowy nie wchodzą w grę. Kolejność do zapamiętania: kanalik żółciowy, Hering, okołopłacikowy, międzypłacikowy, wyższy rząd.')],
 punkty=['nabłonek: cholangiocyty sześcienne lub walcowate', 'wyraźna pochewka łącznotkankowa', 'Hering → okołopłacikowe → międzypłacikowe → wyższego rzędu'],
 tab=[['Odcinek', 'Ściana'], ['kanalik żółciowy', 'błony dwóch hepatocytów'], ['kanalik Heringa', 'cholangiocyty sześcienne'], ['przewód międzypłacikowy', 'cholangiocyty sześcienne lub walcowate i pochewka']],
 str='360, 364, 371', polacz=['k-16-hering', 'k-16-triada', 'k-16-cholangiocyty'])

card('owalne', id='k-16-komorki-macierzyste', t='Komórki owalne: wątrobowa rezerwa',
 kr='W kanalikach Heringa, między cholangiocytami, siedzą komórki macierzyste zwane owalnymi. Dają progenitory hepatocytów i cholangiocytów; ich udział w regeneracji pokazano w niektórych modelach doświadczalnych.',
 wi=[('Drugie źródło odnowy', 'Zwykle ubytek miąższu uzupełniają podziały dojrzałych hepatocytów. Istnieje jednak dodatkowa rezerwa: komórki macierzyste wątroby. Komórka macierzysta potrafi się dzielić i dawać początek wyspecjalizowanym potomkom. Te tutaj często nazywa się komórkami owalnymi.'),
     ('Gdzie mieszkają', 'Leżą pomiędzy cholangiocytami kanalików żółciowych w pobliżu przestrzeni wrotnych, czyli w kanalikach Heringa. To obwód płacika, miejsce, w którym żółć przechodzi ze szczelin między hepatocytami do rurek z własnym nabłonkiem.'),
     ('Co z nich powstaje', 'Wytwarzają komórki progenitorowe, to znaczy pośrednie, już ukierunkowane. Powstają one dla dwóch linii: hepatocytów i cholangiocytów. Jedno źródło może więc zasilić zarówno miąższ, jak i nabłonek dróg żółciowych.'),
     ('Szczegóły na kolokwium', 'Rolę tych komórek w regeneracji wykazano tylko w części modeli doświadczalnych, dlatego zdanie, że odbudowa wątroby zawsze od nich zależy, jest fałszywe. Podstawą pozostaje rozrost kompensacyjny dojrzałych hepatocytów. Komórek owalnych nie szukaj w przestrzeni Dissego ani w wyściółce zatok. Dają dwa rodzaje potomstwa nabłonkowego, a nie makrofagi czy komórki gwiaździste.')],
 punkty=['nisza: między cholangiocytami kanalików Heringa', 'blisko przestrzeni wrotnych', 'progenitory hepatocytów i cholangiocytów', 'udział pokazany w niektórych modelach'],
 str='367–368', polacz=['k-16-hering', 'k-16-regeneracja'])

card('hering', id='k-16-hering', t='Kanalik Heringa: pierwszy nabłonek drogi żółci',
 kr='Kanaliki żółciowe uchodzą przy obwodzie płacika do znacznie szerszych kanalików Heringa. Mają one sześcienne cholangiocyty, są krótkie i w przestrzeniach wrotnych łączą się z przewodami żółciowymi.',
 wi=[('Przejście', 'Cienkie szczeliny biegnące między hepatocytami w pobliżu przestrzeni wrotnych wpadają do krótkich rurek zwanych kanalikami Heringa. Są one dużo obszerniejsze niż szczeliny, z których zbierają, i jedna taka rurka odbiera żółć z wielu kanalików.'),
     ('Własna ściana', 'W tym miejscu droga żółci po raz pierwszy dostaje osobny nabłonek. Tworzą go sześcienne komórki zwane cholangiocytami. Wcześniej ścianą były wyłącznie fragmenty błon sąsiadujących hepatocytów. To najłatwiejsza cecha, po której odróżnisz oba piętra.'),
     ('Dokąd dalej', 'Ten odcinek jest krótki. W tkance łącznej wokół płacika łączy się z przewodami żółciowymi, które dalej przechodzą w międzypłacikowe. Żółć płynie więc z wnętrza płacika ku jego brzegom, a potem poza jego obręb.'),
     ('Szczegóły na kolokwium', 'Nie myl dwóch podobnych nazw. Kanalik żółciowy nie ma komórek własnych i leży w blaszce hepatocytów. Kanalik żółcionośny Heringa ma nabłonek sześcienny, jest dużo większy i leży przy obwodzie. Zdanie o nabłonku walcowatym albo płaskim w tym odcinku jest fałszywe. Do kanalików Heringa uchodzą kanaliki, a nie odwrotnie.')],
 punkty=['kanaliki żółciowe → dużo większe kanaliki Heringa', 'nabłonek: sześcienne cholangiocyty', 'krótkie; dalej przewody okołopłacikowe', 'leżą przy obwodzie płacika'],
 tab=[['Cecha', 'Kanalik żółciowy', 'Kanalik Heringa'], ['ściana', 'błony dwóch hepatocytów', 'sześcienne cholangiocyty'], ['położenie', 'w blaszce', 'przy obwodzie płacika'], ['wielkość', 'bardzo wąski', 'dużo większy']],
 str='363–364, 366, 371', polacz=['k-16-kanalik-zolciowy', 'k-16-miedzyplacikowe', 'k-16-komorki-macierzyste'])

card('przestrzen', id='k-16-przestrzen-wrotna', t='Przestrzeń wrotna: tkanka łączna na rogu płacika',
 kr='Na obwodzie płacika leży od 3 do 6 przestrzeni wrotnych. W zdrowej wątrobie tu skupia się większość zbitej tkanki łącznej, a obok triady biegną zwykle naczynia limfatyczne i nerwy.',
 wi=[('Gdzie', 'Na brzegu przekrojonego płacika widać kilka skupisk włóknistej tkanki łącznej: od trzech do sześciu. To przestrzenie wrotne, nazywane też bramno-żółciowymi. Powstają w punktach, gdzie spotykają się trzy sąsiednie płaciki.'),
     ('Co zawierają', 'Włókna otulają drobne naczynia i przewody żółciowe biegnące między płacikami, czyli triadę. Poza tymi trzema elementami większość przestrzeni mieści jeszcze naczynka limfatyczne oraz włókna nerwowe. Nie każda jednak musi je mieć.'),
     ('Kolagen zdrowej wątroby', 'W prawidłowym narządzie zbita tkanka łączna występuje w przeważającej ilości właśnie tutaj. Wokół płacika jest jej bardzo niewiele, a w jego wnętrzu zostaje tylko delikatne rusztowanie podtrzymujące komórki.'),
     ('Szczegóły na kolokwium', 'U świni i niektórych innych zwierząt cienkie przegrody z włókien otaczają każdy płacik dookoła, dlatego granice widać wyraźnie. U człowieka tkanki łącznej jest tam znacznie mniej i płaciki trudniej od siebie odróżnić. Liczba 3–6 dotyczy przestrzeni wrotnych na obwodzie, nie żył środkowych, z których każdy płacik ma jedną. Trójka to z kolei liczba płacików spotykających się w jednym rogu.')],
 punkty=['3–6 na obwodzie płacika', 'zetknięcie trzech płacików', 'tu większość zbitej tkanki łącznej', 'zwykle też naczynia limfatyczne i włókna nerwowe', 'świnia: granice wyraźne; człowiek: słabe'],
 tab=[['Gatunek', 'Granice płacików'], ['świnia', 'tkanka łączna dookoła, wyraźne'], ['człowiek', 'mało tkanki łącznej, słabo widoczne']],
 str='360, 371', polacz=['k-16-triada', 'k-16-siateczkowe', 'k-16-marskosc'])

card('triada', id='k-16-triada', t='Triada: żyłka, tętniczka i przewodzik',
 kr='Triadę tworzą międzypłacikowe: gałąź żyły wrotnej (składniki, mało tlenu), gałąź tętnicy wątrobowej (tlen) i 1–2 przewody żółciowe z nabłonkiem sześciennym, które odprowadzają żółć.',
 wi=[('Trzy rurki', 'W każdej przestrzeni wrotnej biegną razem trzy rodzaje struktur: gałązka żyły wrotnej, gałązka tętnicy wątrobowej i przewód żółciowy. Wszystkie dostają przymiotnik „międzypłacikowy”, bo przebiegają pomiędzy płacikami.'),
     ('Dwa dopływy', 'Żyłka doprowadza krew bogatą w składniki odżywcze, lecz słabo natlenioną. Tętniczka dostarcza tlen. Obie przekazują swoją zawartość do zatok płacika za pośrednictwem krótkich odgałęzień, więc ich ładunki spotykają się dopiero wewnątrz płacika.'),
     ('Jeden odpływ', 'Trzeci element działa w przeciwną stronę: nie zaopatruje płacika, tylko zabiera z niego żółć. Jest gałęzią układu przewodów odprowadzających, a jego ścianę tworzy nabłonek sześcienny.'),
     ('Szczegóły na kolokwium', 'Przewodzików bywa jeden albo dwa, więc „triada” może mieć więcej niż trzy światła. Wąskie kanaliki między hepatocytami do niej nie należą; liczy się dopiero przewód międzypłacikowy. Naczynka limfatyczne i włókna nerwowe też leżą w tym miejscu, lecz do triady się ich nie zalicza. Żyła środkowa w sercu płacika również nie wchodzi w jej skład.')],
 punkty=['żyła międzypłacikowa: gałąź żyły wrotnej', 'tętnica międzypłacikowa: gałąź tętnicy wątrobowej', '1–2 przewody żółciowe, nabłonek sześcienny', 'krew do zatok, żółć na zewnątrz'],
 tab=[['Element', 'Pochodzenie', 'Niesie'], ['żyła międzypłacikowa', 'gałąź żyły wrotnej', 'składniki odżywcze, mało tlenu'], ['tętnica międzypłacikowa', 'gałąź tętnicy wątrobowej', 'tlen'], ['przewód międzypłacikowy', 'drogi żółciowe', 'żółć (z płacika)']],
 str='360–361', polacz=['k-16-przestrzen-wrotna', 'k-16-krew-watroby', 'k-16-miedzyplacikowe'])

card('krew', id='k-16-krew-watroby', t='75% i 25%: skąd płynie krew',
 kr='Około 75% krwi daje żyła wrotna, zbierająca ją z żołądka, jelit i śledziony, a 25% tętnica wątrobowa, która niesie tlen. W płaciku nurt biegnie zawsze od obwodu do środka.',
 wi=[('Dwa źródła', 'Trzy czwarte krwi dopływającej do wątroby niesie żyła wrotna. Powstaje ona z naczyń odprowadzających krew z żołądka, jelit i śledziony. Ze szkoły wiesz, że jest to krew z pokarmem, ale uboga w tlen. Pozostałą ćwiartkę dostarcza tętnica wątrobowa i to ona jest źródłem tlenu.'),
     ('Kierunek', 'W płaciku prąd biegnie zawsze w jedną stronę: z obrzeża, od przestrzeni wrotnych, ku żyle położonej w środku. Nie ma tu ruchu w przeciwną stronę.'),
     ('Kto dostaje pierwszy', 'Wszystko, co płynie z krwią, najpierw spotyka komórki obwodowe: tlen, metabolity oraz substancje wchłonięte w jelitach, zarówno nietoksyczne, jak i trujące. Dopiero potem dociera to do hepatocytów bliżej środka płacika.'),
     ('Szczegóły na kolokwium', 'Liczby łatwo zamienić: 75% przypada na żyłę, 25% na tętnicę. Śledzionę przypisz do dorzecza żyły wrotnej. Komórki przy przestrzeniach wrotnych nazywa się periportalnymi (okołowrotnymi), a przy żyle środkowej centrolobularnymi. Obie grupy różnią się właściwościami i zadaniami, a kierunek przepływu wyjaśnia te różnice tylko częściowo.')],
 punkty=['ok. 75%: żyła wrotna (żołądek, jelita, śledziona)', 'ok. 25%: tętnica wątrobowa, tlen', 'zawsze: obwód → żyła środkowa', 'obwodowe hepatocyty dostają wszystko pierwsze'],
 tab=[['Dopływ', 'Udział', 'Główny wkład'], ['żyła wrotna', 'ok. 75%', 'substancje z przewodu pokarmowego'], ['tętnica wątrobowa', 'ok. 25%', 'tlen']],
 str='360, 362', polacz=['k-16-zatoki', 'k-16-strefa-1', 'k-16-triada'])

card('zatoki', id='k-16-zatoki', t='Sinusoidy: korytarze z mieszaną krwią',
 kr='Sinusoidy to zatokowe włośniczki między blaszkami hepatocytów. Startują z odnóg żyłki i tętniczki międzypłacikowej, mieszają krew żylną z tętniczą i zbiegają do żyły środkowej.',
 wi=[('Czym są', 'Sinusoid to naczynie włosowate typu zatokowego, o nieregularnym przebiegu, wciśnięte między blaszki hepatocytów. Poszczególne korytarze łączą się ze sobą, tworząc sieć przenikającą cały płacik.'),
     ('Od wlotu do ujścia', 'Zaczynają się przy brzegu płacika, od krótkich odnóg międzypłacikowej żyłki i tętniczki. Krew z obu naczyń miesza się tu i płynie dalej jednym strumieniem, aby zebrać się w żyle środkowej. Uchodzą do niej z wielu kierunków.'),
     ('Kto siedzi przy ścianie', 'Poza śródbłonkiem spotkasz tu dwa ważne rodzaje komórek: makrofagi Kupffera oraz komórki gwiaździste, zwane komórkami Ito. Pierwsze tkwią w samej wyściółce zatoki, drugie po jej zewnętrznej stronie, w przestrzeni okołozatokowej.'),
     ('Szczegóły na kolokwium', 'Mieszanie krwi żylnej z tętniczą następuje już w sinusoidach, a nie dopiero w żyle środkowej. Sinusoidy biegną pomiędzy blaszkami, natomiast kanaliki żółciowe wewnątrz blaszek, między sąsiednimi hepatocytami. Krew i żółć mają więc osobne drogi i płyną w przeciwnych kierunkach.')],
 punkty=['zatokowe naczynia włosowate między blaszkami', 'początek: odgałęzienia obu naczyń triady', 'mieszanie krwi żylnej i tętniczej', 'koniec: żyła środkowa', 'przy ścianie: komórki Kupffera i Ito'],
 str='360–362', polacz=['k-16-srodblonek-okienka', 'k-16-kupffer', 'k-16-zyla-srodkowa'])

card('hepatocyty', id='k-16-hepatocyty', t='Hepatocyt w blaszce',
 kr='Hepatocyt to duża, sześcienna lub wielościenna komórka nabłonkowa. Takie komórki tworzą setki nieregularnych blaszek biegnących promieniście ku żyle środkowej, a między blaszkami ciągną się zatoki.',
 wi=[('Kształt', 'Jest to duża komórka nabłonkowa o kształcie kostki albo wielościanu. W środku widać okrągłe jądro, a dookoła obfitą cytoplazmę. Należy do najbardziej wszechstronnych komórek organizmu, co wiesz już ze szkoły.'),
     ('Blaszki', 'Hepatocyty nie leżą luzem. Układają się w setki nieregularnych płytek, które na przekroju biegną promieniście od obwodu płacika do małej żyłki w jego centrum. Pomiędzy płytkami znajdują się sinusoidy, czyli naczynia zatokowe.'),
     ('Dwie strony', 'Dzięki takiemu układowi każda komórka styka się z krwią i jednocześnie z sąsiadką w tej samej blaszce. Od strony zatoki pobiera i oddaje substancje do osocza, a na styku z drugim hepatocytem wydziela żółć.'),
     ('Szczegóły na kolokwium', 'Trzy słowa opisują te płytki: nieregularne, rozgałęzione i promieniste. Nie są to równe, prostoliniowe rzędy. Ich centrum wyznacza żyła środkowa, a brzeg przestrzenie wrotne. Komórka jest nabłonkowa, więc odpowiedź, że to komórka łącznotkankowa lub mezenchymalna, jest błędna; mezenchymalne są sąsiadujące z nią komórki Ito.')],
 punkty=['duża, sześcienna lub wielościenna', 'nabłonkowa', 'blaszki promieniste, nieregularne', 'między blaszkami sinusoidy'],
 str='360, 362', polacz=['k-16-hepatocyt-wnetrze', 'k-16-zatoki', 'k-16-wymiana'])

card('placik', id='k-16-placik', t='Płacik klasyczny: widok od strony krwi',
 kr='Płacik klasyczny, zwany też anatomicznym, ma w środku żyłę środkową, a w narożach przestrzenie wrotne. Rysuje się go według biegu krwi i pokazuje on wydzielanie hepatocytów do krwi.',
 wi=[('Trzy spojrzenia', 'Hepatocyty oddają białka do krwi, produkują żółć i wyłapują z krwi drobne związki. Dlatego ten sam miąższ opisuje się na trzy sposoby, a każdy z nich wydobywa inną stronę pracy komórek. Płacik klasyczny jest pierwszym z tych sposobów.'),
     ('Jak się go rysuje', 'Podstawą jest droga krwi: od przestrzeni wrotnych na obrzeżu do żyły w centrum, wzdłuż blaszek hepatocytów. W przekroju wychodzi wielobok z żyłą środkową pośrodku i przestrzeniami wrotnymi w narożnikach.'),
     ('Co pokazuje', 'Ten model najlepiej oddaje czynność wewnątrzwydzielniczą (endokrynną). Produkty, które komórki przekazują do płynącego obok osocza, odpływają z krwią przez żyłę środkową i dalej rozchodzą się po całym organizmie.'),
     ('Szczegóły na kolokwium', 'Trzy określenia oznaczają tę samą figurę: klasyczny, anatomiczny i wątrobowy. Jego środek to naczynie żylne, nie przewód żółciowy. Jeśli pytanie dotyczy wydzielania żółci, właściwy jest płacik czynnościowy, a jeśli zaopatrzenia w tlen, gronko wątrobowe.')],
 punkty=['inaczej: anatomiczny, wątrobowy', 'środek: żyła środkowa', 'naroża: przestrzenie wrotne', 'kryterium: przepływ krwi', 'pokazuje czynność endokrynną'],
 tab=[['Model', 'Według czego', 'Kształt i granice'], ['klasyczny', 'bieg krwi', 'wielobok wokół żyły środkowej'], ['czynnościowy', 'bieg żółci', 'trójkąt wokół przestrzeni wrotnej'], ['gronko', 'tlen i składniki', 'romb: od triad do żył środkowych']],
 str='360, 367', polacz=['k-16-placik-wrotny', 'k-16-gronko'])

card('wrotny', id='k-16-placik-wrotny', t='Płacik czynnościowy: widok od strony żółci', la='lobulus portalis', en='Portal lobule',
 kr='Płacik czynnościowy, zwany wrotnym, ma w środku przewód żółciowy przestrzeni wrotnej. Jest z grubsza trójkątny, rozpięty między trzema żyłami środkowymi, i pokazuje wydzielanie żółci.',
 wi=[('Zmiana środka', 'Jeśli śledzić nie krew, lecz żółć, wygodniej przesunąć środek figury. Staje się nim przestrzeń wrotna z przewodem żółciowym, do którego spływa wydzielina ze wszystkich pobliskich hepatocytów. Płynie ona w stronę przeciwną niż krew.'),
     ('Kształt', 'Obszar odprowadzający żółć do jednego takiego przewodu przypomina z grubsza trójkąt. Wyznaczają go żyły środkowe trzech sąsiednich płacików klasycznych, więc w jego skład wchodzą fragmenty każdego z nich.'),
     ('Do czego służy', 'Model ten uwydatnia zewnątrzwydzielniczą (egzokrynną) czynność komórek, czyli wytwarzanie i odprowadzanie żółci. Te same hepatocyty można więc liczyć do płacika klasycznego albo czynnościowego, zależnie od tego, o co pytamy.'),
     ('Szczegóły na kolokwium', 'Druga nazwa to płacik wrotny. Figura jest trójkątna, a nie wieloboczna jak klasyczna ani rombowata jak gronko. W porównaniu z modelem anatomicznym role się odwracają: tutaj żyły środkowe leżą na obrzeżu, a triada w centrum. Określenie „endokrynny” w tym miejscu byłoby błędem.')],
 punkty=['inaczej: płacik wrotny', 'środek: przewód żółciowy przestrzeni wrotnej', 'trójkąt między 3 żyłami środkowymi', 'pokazuje czynność egzokrynną (żółć)'],
 str='367–368', polacz=['k-16-placik', 'k-16-gronko', 'k-16-sklad-zolci'])

card('gronko', id='k-16-gronko', t='Gronko wątrobowe: widok od strony tlenu',
 kr='Gronko to owalny lub romboidalny obszar od dwóch triad do dwóch najbliższych żył środkowych. Pokazuje spadek tlenu i składników we krwi, od którego zależą zadania i choroby hepatocytów.',
 wi=[('O co pyta ten model', 'Nie chodzi w nim o kształt płacika ani o żółć, tylko o to, jakiej jakości krew dochodzi do danej komórki. Podkreśla znaczenie składu tej krwi i gradient tlenu, rozciągnięty od gałązki tętniczej aż do środka płacika.'),
     ('Kształt i zasięg', 'Gronko ma zarys nieregularnego owalu albo rombu. Rozciąga się od dwóch triad do dwóch najbliższych żył środkowych. Krew z jednej przestrzeni wrotnej zaopatruje dzięki temu komórki należące co najmniej do dwóch płacików klasycznych.'),
     ('Komórka się dostosowuje', 'To, czym zajmuje się dany hepatocyt, wynika w głównej mierze z jego przystosowania do mikrośrodowiska. O tym środowisku decyduje zawartość krwi, z którą komórka się styka. Dwie komórki o podobnym wyglądzie mogą więc pracować inaczej.'),
     ('Szczegóły na kolokwium', 'Z gronkiem kojarz trzy hasła: gradient, strefy od I do III oraz patologia. Wiele zmian chorobowych w wątrobie najłatwiej zrozumieć właśnie na tym modelu. Narożniki to dwie triady i dwie żyły środkowe, a nie sześć przestrzeni wrotnych ani trzy żyły, jak w figurach pozostałych.')],
 punkty=['kryterium: skład krwi i tlen', 'owal lub romb: 2 triady i 2 żyły środkowe', 'jedna przestrzeń wrotna zaopatruje co najmniej 2 płaciki', 'rola komórki zależy od mikrośrodowiska'],
 str='367–368', polacz=['k-16-strefa-1', 'k-16-strefa-trzecia', 'k-16-placik'])

card('strefa1', id='k-16-strefa-1', t='Strefy I i II: lepiej zaopatrzone',
 kr='Strefa I leży przy przestrzeniach wrotnych: ma najwięcej tlenu i składników, więc najłatwiej prowadzi przemiany tlenowe i syntezę białek. Strefa II ma cechy pośrednie między I i III.',
 wi=[('Strefa I', 'Należą do niej hepatocyty okołowrotne, położone najbliżej międzypłacikowej gałązki tętniczej. Krew dociera do nich najpierw, dlatego mają do dyspozycji najwięcej tlenu i substancji odżywczych.'),
     ('Co z tym robią', 'Stać je na przemiany wymagające tlenu. Przykładem jest wytwarzanie białek, które w tych komórkach często idzie żywiej niż u sąsiadów z głębi płacika. Mogą w pełni korzystać z metabolizmu tlenowego.'),
     ('Strefa II', 'Środkowy pas gronka znajduje się w warunkach pośrednich. Także zakres jego czynności metabolicznych wypada pomiędzy tym, co robią hepatocyty strefy pierwszej i trzeciej.'),
     ('Szczegóły na kolokwium', 'Numeracja biegnie od przestrzeni wrotnej w stronę żyły środkowej: I to strefa okołowrotna, II pośrednia, III wokół żyły. Słowo „periportalny” oznacza położenie przy przestrzeni wrotnej, a „pericentralny” lub „centrolobularny” przy środku płacika. Zdanie, że najwięcej tlenu dostają komórki okołożylne, jest fałszywe.')],
 punkty=['I: okołowrotna, przy tętniczce', 'I: najwięcej tlenu i składników', 'I: synteza białek, przemiany tlenowe', 'II: funkcje pośrednie'],
 tab=[['Strefa', 'Położenie', 'Zaopatrzenie'], ['I', 'okołowrotnie', 'najlepsze'], ['II', 'pośrodku', 'pośrednie'], ['III', 'przy żyle środkowej', 'najsłabsze']],
 str='362, 367', polacz=['k-16-strefa-trzecia', 'k-16-gronko', 'k-16-rer'])

card('strefa3', id='k-16-strefa-trzecia', t='Strefa III: ostatnia w kolejce', la='zona III acini hepatis', en='Zone III of the hepatic acinus',
 kr='Strefa III otacza żyłę środkową i dostaje najmniej tlenu. Prowadzi glikolizę, syntezę lipidów i przemiany leków, a w chorobie pierwsza gromadzi tłuszcz i ulega martwicy niedokrwiennej.',
 wi=[('Położenie', 'Te hepatocyty leżą wokół żyły środkowej, na samym końcu drogi krwi przez płacik. Zanim krew do nich dopłynie, komórki z obwodu zdążą z niej pobrać sporo tlenu i substancji odżywczych, więc tutaj dociera ich najmniej.'),
     ('Specjalność', 'Komórki tej strefy chętnie prowadzą glikolizę, czyli rozkład glukozy, syntetyzują lipidy i przeprowadzają biotransformację leków. W porównaniu z okołowrotnymi mocniej angażują się też w odtruwanie oraz w przemiany glikogenu.'),
     ('W chorobie', 'Są najbardziej wrażliwe. W stanach patologicznych to u nich jako pierwszych odkłada się tłuszcz. One też najwcześniej ulegają martwicy niedokrwiennej, to znaczy obumierają z powodu niedostatecznego dopływu krwi.'),
     ('Szczegóły na kolokwium', 'Słowo „pierwsze” dotyczy tu dwóch zjawisk: stłuszczenia i martwicy z niedokrwienia. Biotransformacja leków i tworzenie lipidów przypadają głównie strefie III, a nie I. Odwrotnie jest z syntezą białek, która potrzebuje tlenu i kojarzy się ze strefą I. Sąsiedztwo żyły środkowej, nie triady, to adres tej strefy.')],
 punkty=['wokół żyły środkowej', 'najmniej tlenu i składników', 'glikoliza, lipidy, leki, glikogen', 'pierwsza: tłuszcz i martwica niedokrwienna'],
 tab=[['Cecha', 'Strefa I', 'Strefa III'], ['tlen', 'najwięcej', 'najmniej'], ['typowe zajęcie', 'synteza białek', 'glikoliza, lipidy, leki'], ['sąsiedztwo', 'przestrzeń wrotna', 'żyła środkowa']],
 str='362, 367', polacz=['k-16-strefa-1', 'k-16-glikogen', 'k-16-zyla-srodkowa'])

card('zyla-sr', id='k-16-zyla-srodkowa', t='Żyła środkowa i żyły wątrobowe',
 kr='Żyła środkowa ma śródbłonek na bardzo cienkiej warstwie tkanki łącznej, z większą ilością kolagenu niż zatoki. Takie żyły łączą się, tworząc co najmniej dwie duże żyły wątrobowe.',
 wi=[('Meta płacika', 'Pośrodku każdego płacika biegnie jedna mała żyła. Sinusoidy wpadają do niej ze wszystkich stron, dlatego na przekroju blaszki hepatocytów rozbiegają się od niej jak szprychy od piasty koła.'),
     ('Ściana', 'Zbudowana jest bardzo oszczędnie: śródbłonek, a pod nim jedynie bardzo cienka warstewka włóknistej tkanki łącznej. Mimo to kolagenu jest tu więcej niż przy zatokach, które do niej uchodzą.'),
     ('Dalsza droga', 'Żyły środkowe z kolejnych płacików zbiegają się w coraz większe naczynia. Ostatecznie powstają z nich duże żyły wątrobowe, a te odprowadzają krew do żyły głównej dolnej, co pamiętasz ze szkoły.'),
     ('Szczegóły na kolokwium', 'Dużych żył wątrobowych jest co najmniej dwie, więc odpowiedź o jednej wspólnej żyle jest błędna. Żyła środkowa nie ma przy sobie tętniczki ani przewodzika, bo triada leży na obwodzie. To do niej płynie krew, natomiast żółć oddala się od niej, ku brzegom płacika. Grubej, mięśniowej ściany nie ma.')],
 punkty=['w centrum płacika, bez triady', 'śródbłonek na bardzo cienkiej warstwie włókien', 'więcej kolagenu niż w sinusoidach', '→ co najmniej 2 żyły wątrobowe'],
 str='362–363', polacz=['k-16-zatoki', 'k-16-strefa-trzecia', 'k-16-placik'])

card('siateczkowe', id='k-16-siateczkowe', t='Włókna siateczkowe: rusztowanie płacika',
 kr='Blaszki hepatocytów i zatoki podpiera delikatny zrąb włókien siateczkowych z kolagenu typu III. Grubsza tkanka łączna wątroby leży głównie w przegrodach i przestrzeniach wrotnych.',
 wi=[('Po co rusztowanie', 'W obrębie płacika nie ma grubych przegród, które dzieliłyby miąższ. Płytki komórek i biegnące obok nich naczynia zatokowe trzyma za to lekka siatka cieniutkich włókien, nazywanych siateczkowymi albo retikulinowymi.'),
     ('Z czego', 'Są one zbudowane z kolagenu typu III. Biegną wzdłuż blaszek hepatocytów i podpierają zarówno same komórki, jak i sinusoidy leżące pomiędzy nimi. Otaczają przy tym od zewnątrz śródbłonek zatok.'),
     ('Gdzie gruby kolagen', 'Masywniejsza tkanka łączna tego narządu znajduje się gdzie indziej: w przegrodach oraz w przestrzeniach wrotnych. We wnętrzu płacika pozostaje więc tylko delikatny zrąb, który nie utrudnia kontaktu krwi z komórkami.'),
     ('Szczegóły na kolokwium', 'Liczy się numer typu: trzeci, a nie pierwszy ani czwarty. Słowa „siateczkowe” i „siateczka śródplazmatyczna” nie mają ze sobą nic wspólnego: pierwsze to włókna na zewnątrz komórek, drugie to błony w ich cytoplazmie. Odpowiedź, że blaszki podtrzymuje tkanka łączna zbita, jest fałszywa.')],
 punkty=['delikatny zrąb pod blaszkami', 'kolagen typu III', 'podpiera hepatocyty i sinusoidy', 'gruba tkanka łączna: przegrody i przestrzenie wrotne'],
 str='360–361, 363', polacz=['k-16-przestrzen-wrotna', 'k-16-srodblonek-okienka'])

card('regeneracja', id='k-16-regeneracja', t='Regeneracja: rozrost kompensacyjny',
 kr='Wątroba odnawia się zwykle powoli, ale po utracie komórek intensywnie je uzupełnia przez mitozy hepatocytów. To rozrost kompensacyjny, dzięki któremu można przeszczepić jeden płat od żywego krewnego.',
 wi=[('Wyjątkowa zdolność', 'Na co dzień komórki tego narządu wymieniają się powoli. Po stracie części miąższu potrafią jednak bardzo skutecznie nadrobić ubytek. Pod tym względem wątroba wyraźnie przewyższa ślinianki i trzustkę.'),
     ('Jak to przebiega', 'Gdy substancje toksyczne zniszczą część hepatocytów, ocalałe zdrowe komórki zaczynają się dzielić. Ten proces nazywa się rozrostem kompensacyjnym, czyli wyrównującym, i pozwala utrzymać pierwotną masę tkanki.'),
     ('Po operacji', 'Tak samo dzieje się po chirurgicznym wycięciu fragmentu: hepatocyty w pozostawionych płatach odpowiadają podziałami. Odbudowany miąższ jest zwykle dobrze zorganizowany, ma typowy układ płacików i przejmuje zadania utraconej tkanki.'),
     ('Szczegóły na kolokwium', 'Od żyjącego krewnego można pobrać jeden główny płat do przeszczepu, a pełną czynność narządu odzyskują potem zarówno dawca, jak i biorca. Słowo „zwykle” przy prawidłowej architekturze jest istotne. Silna regeneracja nie oznacza szybkiej codziennej odnowy: te dwie cechy łatwo pomylić w pytaniu.')],
 punkty=['na co dzień odnowa powolna', 'po ubytku: mitozy hepatocytów', 'silniejsza niż w śliniankach i trzustce', 'zwykle typowy układ płacików', 'przeszczep płata od żywego krewnego'],
 str='367', polacz=['k-16-komorki-macierzyste', 'k-16-marskosc'])

card('marskosc', id='k-16-marskosc', t='Marskość: włókna poza swoim miejscem',
 kr='Marskość to późny etap przewlekłej choroby wątroby. Fibroblasty i komórki gwiaździste mnożą się, a włóknienie wychodzi poza przestrzenie wrotne, co może zburzyć architekturę i czynność narządu.',
 wi=[('Kiedy', 'Rozwija się późno w przebiegu długotrwałej choroby wątroby. Nie jest to więc pierwsza reakcja na uszkodzenie, lecz skutek procesu, który toczy się od dawna.'),
     ('Co się dzieje', 'Tkanka łączna przestaje trzymać się swoich zwykłych miejsc. Zachodzi włóknienie, a jednocześnie namnażają się fibroblasty i wątrobowe komórki gwiaździste. Wszystko to sięga poza przestrzenie wrotne, w głąb płacików, gdzie normalnie zbitych włókien prawie nie ma.'),
     ('Skutek', 'Nadmiar tkanki łącznej potrafi zakłócić prawidłowy plan budowy: układ blaszek, naczyń i płacików. Ponieważ praca wątroby opiera się na precyzyjnym sąsiedztwie komórek i krwi, zaburzenie architektury odbija się na jej czynności.'),
     ('Szczegóły na kolokwium', 'Namnażają się dwie grupy komórek: fibroblasty i komórki gwiaździste, a nie hepatocyty czy makrofagi Kupffera. Najważniejsze słowo to „poza”: sama obecność włókien w przestrzeniach wrotnych jest prawidłowa. Chorobowe staje się dopiero ich rozprzestrzenienie dalej. Odpowiedź, że marskość pojawia się wcześnie, jest błędna.')],
 punkty=['późno w przewlekłej chorobie', 'włóknienie poza przestrzeniami wrotnymi', 'mnożą się fibroblasty i komórki gwiaździste', 'zburzona budowa → zaburzona czynność'],
 str='360', polacz=['k-16-gwiazdziste', 'k-16-wymiana', 'k-16-przestrzen-wrotna'])

card('kupffer', id='k-16-kupffer', t='Komórki Kupffera: makrofagi zatok',
 kr='Komórki Kupffera to makrofagi w wyściółce zatok. Pochłaniają stare erytrocyty, odzyskują hem i żelazo, prezentują antygeny, a skupiska ferrytyny, czyli hemosyderyny, mają głównie one.',
 wi=[('Gdzie i kim są', 'To wyspecjalizowane makrofagi, czyli komórki żerne, nazywane też komórkami Browicza-Kupffera. Tkwią w wyściółce sinusoidów, dzięki czemu mają przepływającą krew bezpośrednio przed sobą.'),
     ('Stare krwinki', 'Rozpoznają zużyte erytrocyty i je fagocytują (pochłaniają). Przy ich rozkładzie uwalniają hem i żelazo, które mogą zostać wykorzystane ponownie albo odłożone na zapas. Uwolnione żelazo i bilirubinę wychwytują następnie hepatocyty.'),
     ('Żelazo na zapas', 'W mikroskopie elektronowym widać w nich bardzo małe, ciemne (elektronowo gęste) kompleksy ferrytyny, określane także jako hemosyderyna. Uczestniczą w magazynowaniu żelaza i występują przede wszystkim właśnie w tych komórkach.'),
     ('Szczegóły na kolokwium', 'Oprócz sprzątania pełnią rolę obronną: należą do komórek prezentujących antygeny, czyli pokazujących układowi odpornościowemu fragmenty obcego materiału. Usuwają też z krwi wrotnej bakterie, co znasz ze szkoły. Przy ferrytynie słowo „głównie” nie znaczy „wyłącznie”. Nie leżą w przestrzeni Dissego jak komórki Ito.')],
 punkty=['w wyściółce sinusoidów', 'fagocytują stare erytrocyty', 'hem i żelazo do ponownego użycia lub zapasu', 'prezentują antygeny', 'ferrytyna (hemosyderyna) głównie tutaj'],
 str='361–362, 367, 371', polacz=['k-16-bilirubina', 'k-16-zatoki', 'k-16-gwiazdziste'])

card('sitko', id='k-16-srodblonek-okienka', t='Okienkowaty śródbłonek i przestrzeń Dissego',
 kr='Nieciągły śródbłonek zatok ma okienka, a u człowieka brakuje pod nim błony podstawnej. Osocze przechodzi do przestrzeni Dissego i obmywa mikrokosmki hepatocytów, co ułatwia wymianę.',
 wi=[('Dziurawa ściana', 'Wyściółka sinusoidu jest cienka i nieciągła. Tworzą ją komórki śródbłonka z okienkami, czyli drobnymi porami w cytoplazmie. Taka ściana jest porowata i nie stanowi szczelnej przegrody dla płynu.'),
     ('Co jest za nią', 'Przez pory i przerwy osocze wypełnia wąską przestrzeń okołozatokową, nazywaną przestrzenią Dissego. Leży ona pomiędzy śródbłonkiem a hepatocytami. Wnikają do niej liczne, nieregularne mikrokosmki, palczaste wypustki błony komórek miąższu.'),
     ('Po co', 'Hepatocyt ma dzięki temu bezpośredni dostęp do płynnej części krwi. Łatwiej pobiera składniki odżywcze i możliwe toksyny oraz oddaje to, co sam wytworzył, na przykład białka. W tej szparze zachodzi wymiana między komórką a osoczem.'),
     ('Szczegóły na kolokwium', 'Na zewnątrz śródbłonka leżą włókna siateczkowe i tylko skąpa błona podstawna, przy czym u ludzi błony podstawnej w ścianie zatok wątroby w ogóle brak. W przestrzeni Dissego znajduje się osocze, a nie żółć. Jest ona wąska, nie szeroka. Obok mikrokosmków mieszczą się w niej komórki gwiaździste.')],
 punkty=['śródbłonek cienki, nieciągły, z okienkami', 'u człowieka brak błony podstawnej', 'Dissego: między śródbłonkiem a hepatocytami', 'mikrokosmki w osoczu', 'bezpośredni kontakt ułatwia wymianę'],
 tab=[['Element', 'Cecha'], ['śródbłonek', 'okienkowaty, nieciągły'], ['błona podstawna', 'skąpa; u człowieka brak'], ['przestrzeń Dissego', 'osocze, mikrokosmki, komórki Ito']],
 str='361, 371', polacz=['k-16-wymiana', 'k-16-gwiazdziste', 'k-16-zatoki'])

card('ito', id='k-16-gwiazdziste', t='Komórki Ito: witamina A i włóknienie',
 kr='Komórki gwiaździste (Ito) leżą w przestrzeni okołozatokowej i w kroplach lipidów trzymają witaminę A. Wytwarzają macierz i cytokiny, a po uszkodzeniu wątroby stają się miofibroblastami.',
 wi=[('Gdzie', 'Siedzą w przestrzeni Dissego, po drugiej stronie śródbłonka niż płynąca krew. Są pochodzenia mezenchymalnego, to znaczy wywodzą się z zarodkowej tkanki łącznej. W rutynowo barwionym preparacie trudno je dostrzec.'),
     ('Magazyn', 'Ich znakiem rozpoznawczym są drobne krople lipidowe. Przechowują w nich witaminę A, także w postaci estrów, oraz inne witaminy rozpuszczalne w tłuszczach.'),
     ('Macierz i sygnały', 'Wytwarzają składniki macierzy pozakomórkowej. Wydzielają także cytokiny, czyli białkowe sygnały, którymi sterują pracą makrofagów zatokowych i samych hepatocytów. Po uszkodzeniu wątroby przemieniają się w miofibroblasty.'),
     ('Szczegóły na kolokwium', 'Rozdziel magazyny: witamina A należy do komórek Ito, żelazo w ferrytynie głównie do komórek Kupffera, a glikogen i triglicerydy do hepatocytów. Przemiana w miofibroblast następuje po urazie, nie w zdrowym narządzie. Te komórki nie są makrofagami i nie mają pochodzenia z nabłonka. Właśnie one namnażają się w marskości.')],
 punkty=['przestrzeń okołozatokowa', 'mezenchymalne, słabo widoczne w barwieniu', 'krople lipidów: witamina A i jej estry', 'macierz i cytokiny', 'po urazie → miofibroblast'],
 tab=[['Stan', 'Co robią'], ['zdrowa wątroba', 'magazyn witamin, macierz, cytokiny'], ['po uszkodzeniu', 'przemiana w miofibroblasty']],
 str='360, 362', polacz=['k-16-srodblonek-okienka', 'k-16-marskosc', 'k-16-kupffer'])

card('wymiana', id='k-16-wymiana', t='Dwie powierzchnie hepatocytu',
 kr='Od strony zatoki hepatocyt pobiera składniki i oddaje białka, a mniejszą, szczytową powierzchnią wydziela żółć. Włókna w przestrzeni Dissego blokują wymianę: cierpi krzepnięcie i spada poziom albumin.',
 wi=[('Strona od krwi', 'Powierzchnię zwróconą ku zatoce nazywa się sinusoidalną albo podstawno-boczną. Tędy komórka przejmuje z osocza substancje odżywcze i inne składniki krwi, przetwarza je, a oddaje z powrotem między innymi białka osocza.'),
     ('Strona żółciowa', 'Druga, szczytowa powierzchnia jest wyraźnie mniejsza. Przylega do takiej samej powierzchni sąsiedniego hepatocytu i razem z nią tworzy kanalik żółciowy. Tutaj żółć jest wytwarzana i opuszcza komórkę.'),
     ('Gdy włókna zajmą miejsce', 'W przebiegu marskości typowe jest zwłóknienie, czyli nadmierne wytwarzanie tkanki łącznej. Może ona wypełnić przestrzeń okołozatokową. Między hepatocytem a naczyniem wyrasta wtedy przeszkoda i wymiana metaboliczna zostaje zakłócona.'),
     ('Szczegóły na kolokwium', 'Gdy komórka nie może oddawać swoich produktów do krwi, mogą pojawić się zaburzenia krzepnięcia oraz hipoalbuminemia, czyli za mało albumin w osoczu, a także inne schorzenia. Większa powierzchnia zwrócona jest do krwi, mniejsza do sąsiada, więc nie zamień ich miejscami. Określenie „podstawno-boczna” oznacza tę samą stronę co „sinusoidalna”.')],
 punkty=['sinusoidalna = podstawno-boczna: wymiana z osoczem', 'szczytowa, mniejsza: kanalik i żółć', 'włókna w przestrzeni Dissego blokują wymianę', 'skutki: krzepnięcie, hipoalbuminemia'],
 tab=[['Powierzchnia', 'Ku czemu', 'Zadanie'], ['sinusoidalna', 'zatoka', 'pobieranie, białka do krwi'], ['szczytowa (mniejsza)', 'drugi hepatocyt', 'żółć do kanalika']],
 str='362, 365', polacz=['k-16-kanalik-zolciowy', 'k-16-srodblonek-okienka', 'k-16-marskosc'])

card('jadra', id='k-16-hepatocyt-wnetrze', t='Jądra hepatocytu i jego cytoplazma',
 kr='Hepatocyt ma duże, okrągłe jądro pośrodku, często dwa jądra, a około połowa tych komórek jest poliploidalna, z 2–8 razy większą liczbą chromosomów. Cytoplazma jest kwasochłonna i pełna mitochondriów.',
 wi=[('Jądro', 'Jest duże, kuliste i usadowione w środku komórki. W wielu hepatocytach widać nie jedno, lecz dwa jądra.'),
     ('Zwielokrotnione chromosomy', 'Mniej więcej połowa tych komórek to komórki poliploidalne, czyli o zwielokrotnionej liczbie chromosomów. Jest ona zwiększona od dwóch do ośmiu razy. To cecha prawidłowa dla tego narządu.'),
     ('Cytoplazma', 'W rutynowym barwieniu jest kwasochłonna, to znaczy przyjmuje kwaśny barwnik i wychodzi różowa. Zawdzięcza to licznym mitochondriom. Mieści się w niej także cały zestaw innych organelli: obie siateczki, wiele aparatów Golgiego, peroksysomy, ziarna glikogenu i krople lipidów.'),
     ('Szczegóły na kolokwium', 'Liczba „połowa” dotyczy poliploidalności, a o dwóch jądrach mówi się, że zdarzają się często. To dwie różne cechy: pierwsza opisuje liczbę chromosomów, druga liczbę jąder. Jądro leży centralnie, inaczej niż w komórkach pęcherzyka trzustki, gdzie znajduje się u podstawy. Kwasochłonność nie jest tym samym co zasadochłonność od siateczki szorstkiej.')],
 punkty=['jądro duże, okrągłe, centralne', 'często dwa jądra', 'ok. połowa poliploidalna (2–8×)', 'cytoplazma kwasochłonna, bogata w mitochondria'],
 str='360, 366–367, 371', polacz=['k-16-rer', 'k-16-hepatocyty', 'k-16-mitochondria'])

card('rer', id='k-16-rer', t='Siateczka szorstka i Golgi: białka dla krwi',
 kr='Obfita siateczka szorstka wytwarza białka osocza, między innymi apolipoproteiny i transferynę, i nadaje cytoplazmie zasadochłonność, silniejszą przy przestrzeniach wrotnych. Pomagają jej liczne aparaty Golgiego.',
 wi=[('Fabryka', 'Szorstka siateczka śródplazmatyczna, obsadzona rybosomami, jest w hepatocycie rozbudowana. Skupia się na produkcji białek osocza, czyli tych, które mają być wydzielone do krwi i krążyć po organizmie.'),
     ('Co powstaje', 'Znane ze szkoły albuminy i fibrynogen to nie cała lista. Z tej linii pochodzą też apolipoproteiny, czyli białkowe składniki lipoprotein, transferyna przenosząca żelazo oraz wiele innych białek. Wszystkie opuszczają komórkę po stronie zatoki.'),
     ('Obróbka', 'W cytoplazmie leżą liczne kompleksy Golgiego, a nie jeden duży. Uczestniczą one w powstawaniu białek osocza, zanim te trafią do przestrzeni okołozatokowej, skąd porywa je krew.'),
     ('Szczegóły na kolokwium', 'Obfite skupiska siateczki szorstkiej nadają cytoplazmie zasadochłonność, czyli skłonność do wiązania barwnika zasadowego. Widać to często wyraźniej w komórkach w pobliżu przestrzeni wrotnych, a nie przy żyle środkowej. Słowo „często” oznacza, że nie jest to reguła bez wyjątków. Białka na eksport powstają tu, nie w siateczce gładkiej.')],
 punkty=['RER: synteza białek osocza', 'apolipoproteiny, transferyna i inne', 'zasadochłonność, często silniejsza okołowrotnie', 'wiele kompleksów Golgiego'],
 str='360, 365, 367', polacz=['k-16-ser', 'k-16-strefa-1', 'k-16-hepatocyt-wnetrze'])

card('tluszcz', id='k-16-glikogen', t='Stłuszczenie: gdy krople tłuszczu rosną',
 kr='Stłuszczenie to odwracalne gromadzenie dużych kropli triglicerydów w hepatocytach, najczęściej przy alkoholizmie lub otyłości. Nagromadzony tłuszcz może jednak wywołać postępujące stłuszczeniowe zapalenie wątroby.',
 wi=[('Norma i nadmiar', 'Małe kropelki lipidów w hepatocycie to zwykły, czasowy magazyn, o którym wiesz ze szkoły. Chorobą staje się sytuacja, w której pojawiają się duże krople wypełnione triglicerydami i gromadzą się w komórkach nieprawidłowo.'),
     ('Nazwa i rokowanie', 'Taki stan nazywa się stłuszczeniem, po łacinie steatosis. Jest odwracalny, więc komórki mogą wrócić do prawidłowego wyglądu. Nie oznacza jeszcze trwałego zniszczenia narządu.'),
     ('Przyczyny', 'Stłuszczenie może mieć wiele powodów. Na czele listy stoją jednak dwa: alkoholizm oraz otyłość. To właśnie u takich osób spotyka się je najczęściej.'),
     ('Szczegóły na kolokwium', 'Nagromadzenie tłuszczu w hepatocytach może doprowadzić do postępującego stanu zapalnego, nazywanego stłuszczeniowym zapaleniem wątroby (steatohepatitis). Zwróć uwagę na słowa: samo stłuszczenie jest odwracalne, a zapalenie opisuje się jako postępujące. W uszkodzeniu tłuszcz odkłada się najpierw w hepatocytach strefy III. Krople zawierają triglicerydy, nie glikogen ani cholesterol.')],
 punkty=['duże krople triglicerydów w hepatocytach', 'stan odwracalny', 'najczęściej: alkoholizm, otyłość', 'powikłanie: steatohepatitis'],
 tab=[['Obraz', 'Znaczenie'], ['małe kropelki', 'zwykły zapas'], ['duże krople', 'stłuszczenie, odwracalne'], ['dołączone zapalenie', 'steatohepatitis, postępujące']],
 str='367', polacz=['k-16-strefa-trzecia', 'k-16-przypadek-gierke'])

card('ser', id='k-16-ser', t='Siateczka gładka: warsztat odtruwania',
 kr='Siateczka gładka, rozłożona w cytoplazmie dość równo, utlenia, metyluje i sprzęga sterydy oraz leki, a produkty zwykle idą z żółcią. Długa terapia takimi lekami zwiększa jej ilość.',
 wi=[('Gdzie i co', 'Gładka siateczka śródplazmatyczna jest w hepatocycie obfita. To cewki i pęcherzyki rozmieszczone w całej cytoplazmie bardziej równomiernie niż siateczka szorstka. Jej błony zawierają układy enzymów biotransformacji, czyli chemicznej przeróbki związków dostarczonych przez krew.'),
     ('Trzy reakcje', 'Enzymy te prowadzą utlenianie, metylację (dołączanie grupy metylowej) i sprzęganie (łączenie z inną cząsteczką). Tak przerabiane są sterydy, barbiturany, leki przeciwhistaminowe, leki przeciwdrgawkowe i inne preparaty.'),
     ('Dokąd trafia wynik', 'Unieszkodliwione związki zwykle opuszczają komórkę razem z żółcią, a więc przez jej powierzchnię szczytową.'),
     ('Szczegóły na kolokwium', 'W pewnych warunkach przedłużona terapia wymienionymi lekami zwiększa ilość gładkiej siateczki w hepatocytach, a przez to poprawia zdolność wątroby do odtruwania. U osoby latami przyjmującej takie środki rozbudowana będzie więc ona, a nie siateczka szorstka, lizosomy czy aparat Golgiego. Do tej grupy przemian należy też przeróbka sterydów, a nie tylko leków.')],
 punkty=['rozłożona dość równomiernie', 'utlenianie, metylacja, sprzęganie', 'sterydy, barbiturany, leki przeciwhistaminowe i przeciwdrgawkowe', 'długa terapia → więcej SER', 'produkty zwykle z żółcią'],
 str='365–366', polacz=['k-16-bilirubina', 'k-16-mitochondria', 'k-16-rer'])

card('peroks', id='k-16-mitochondria', t='Peroksysomy: tłuszcze, nadtlenek i puryny',
 kr='Liczne peroksysomy hepatocytu utleniają nadmiar kwasów tłuszczowych, katalazą rozkładają powstający nadtlenek wodoru, zamieniają nadmiar puryn w kwas moczowy i razem z siateczką gładką odtruwają.',
 wi=[('Dużo pracowni w jednej komórce', 'Hepatocyt ma ich bardzo wiele. Zajmują się między innymi tym, czego w komórce przybyło za dużo, a także biorą udział w unieszkodliwianiu związków szkodliwych.'),
     ('Tłuszcze i nadtlenek', 'Utleniają nadwyżkę kwasów tłuszczowych. Podczas tej reakcji powstaje nadtlenek wodoru, znany jako woda utleniona. Rozkłada go enzym katalaza obecny w tych samych organellach.'),
     ('Puryny', 'Kiedy puryn, czyli jednego z rodzajów zasad budujących kwasy nukleinowe, jest w nadmiarze, peroksysomy przekształcają je w kwas moczowy.'),
     ('Szczegóły na kolokwium', 'Odtruwanie związków pochodzących z zewnątrz i własnych organizmu hepatocyt dzieli między siateczkę gładką a właśnie peroksysomy. Kwasu moczowego, powstającego z puryn, nie myl z mocznikiem z aminokwasów, który znasz ze szkoły. Energii dla tych przemian dostarczają liczne mitochondria, natomiast nadtlenek rozkłada katalaza, a nie enzymy siateczki.')],
 punkty=['utlenianie nadmiaru kwasów tłuszczowych', 'katalaza rozkłada H2O2', 'nadmiar puryn → kwas moczowy', 'odtruwanie razem z SER'],
 str='367, 371', polacz=['k-16-ser', 'k-16-hepatocyt-wnetrze'])

card('kanalik', id='k-16-kanalik-zolciowy', t='Kanalik żółciowy i jego uszczelki',
 kr='Kanalik żółciowy to rowki na szczytowych powierzchniach dwóch hepatocytów, bez własnej ściany, zamknięte obwódkami zamykającymi. Mikrokosmki powiększają jego powierzchnię, a sieć kończy się przy przestrzeniach wrotnych.',
 wi=[('Szczelina zamiast rurki', 'Dwie sąsiednie komórki mają na swoich szczytowych powierzchniach wpuklenia podobne do rowków, ustawione dokładnie naprzeciw siebie. Złożone razem dają wąski kanał, do którego wydzielane są składniki żółci. Osobnych komórek tworzących ścianę ten kanał nie ma.'),
     ('Uszczelnienie', 'Kanalik jest zamknięty obwódkami zamykającymi, które nie pozwalają zawartości wyciec ku krwi. Sąsiadujące hepatocyty trzymają się ponadto mocno dzięki desmosomom i innym rodzajom połączeń.'),
     ('Sieć', 'Kanaliki łączą się w złożony system przebiegający przez blaszki wątrobowe i kończący się w pobliżu przestrzeni wrotnych. Są najdrobniejszymi odgałęzieniami całego układu odprowadzającego żółć. Liczne krótkie mikrokosmki hepatocytów bardzo powiększają ich pole powierzchni.'),
     ('Szczegóły na kolokwium', 'Światło kanalika jest całkowicie odgrodzone połączeniami międzykomórkowymi. Nie zawiera ono osocza, nie przylega do śródbłonka i nie należy do triady wątrobowej. Po obu stronach ma błony hepatocytów, a nie cholangiocytów. Mikrokosmki są tu krótkie, a ich rola to zwiększanie powierzchni wydzielania.')],
 punkty=['dwa rowki na powierzchniach szczytowych', 'bez własnej ściany komórkowej', 'obwódki zamykające i desmosomy', 'krótkie mikrokosmki', 'kończą się przy przestrzeniach wrotnych'],
 str='362–363', polacz=['k-16-hering', 'k-16-wymiana', 'k-16-sklad-zolci'])

card('sklad', id='k-16-sklad-zolci', t='Żółć: skład i kierunek',
 kr='Żółć zawiera kwasy żółciowe (np. cholowy) i ich sole, elektrolity, kwasy tłuszczowe, fosfolipidy, cholesterol i bilirubinę. Płynie od środka płacika na obwód, przeciwnie niż krew.',
 wi=[('Mieszanina', 'Żółć nie jest jedną substancją. Znajdują się w niej kwasy żółciowe, będące kwasami organicznymi, z kwasem cholowym jako przykładem, oraz sole tych kwasów. Obok nich są elektrolity, kwasy tłuszczowe, fosfolipidy, cholesterol i barwnik o nazwie bilirubina.'),
     ('Kierunek', 'W kanalikach płyn wędruje pod prąd krwi: od środka płacika ku jego obwodowi, do przewodów w przestrzeniach wrotnych. W tym samym płaciku dwa strumienie idą więc w przeciwne strony, każdy swoją drogą.'),
     ('Zadanie w jelicie', 'W dwunastnicy kwasy i sole żółciowe emulgują tłuszcze, czyli rozbijają je na drobne krople. Ułatwia to trawienie i wchłanianie lipidów, o czym wiesz już ze szkoły.'),
     ('Szczegóły na kolokwium', 'Sól kwasu żółciowego różni się od samego kwasu liczbą protonów: ma ich mniej, a nie więcej. W składzie wymienia się także kwasy tłuszczowe i fosfolipidy, o których łatwo zapomnieć. Białka osocza, jak albumina czy fibrynogen, hepatocyt kieruje do krwi, a nie do kanalików. Bilirubina pochodzi z rozpadu hemu.')],
 punkty=['kwasy żółciowe (np. cholowy) i ich sole', 'sole: mniej protonów', 'elektrolity, kwasy tłuszczowe, fosfolipidy, cholesterol, bilirubina', 'kierunek: środek płacika → obwód'],
 tab=[['Cecha', 'Krew w płaciku', 'Żółć w płaciku'], ['kierunek', 'obwód → środek', 'środek → obwód'], ['droga', 'sinusoidy', 'kanaliki żółciowe']],
 str='363–365, 371', polacz=['k-16-zolc-z-ser', 'k-16-kanalik-zolciowy', 'k-16-bilirubina'])

card('zolc-ser', id='k-16-zolc-z-ser', t='Skąd hepatocyt bierze składniki żółci', la='secretio biliaris', en='Bile secretion',
 kr='Hepatocyt nieustannie wydziela żółć. Tylko część jej składników powstaje w siateczce gładkiej, a większość komórka przejmuje z przestrzeni okołozatokowej i szybko przekazuje, razem z wodą, do kanalików.',
 wi=[('Dwa źródła', 'Część składników żółci hepatocyt wytwarza sam, w błonach siateczki gładkiej. Większość jednak tylko przejmuje z przestrzeni okołozatokowej, czyli z osocza obmywającego jego mikrokosmki. Komórka jest więc w dużej mierze pośrednikiem między krwią a drogami żółciowymi.'),
     ('Przez komórkę', 'Niezależnie od pochodzenia żaden z tych składników długo w cytoplazmie nie czeka. Wszystkie są szybko wydzielane do kanalików przez powierzchnię szczytową. Razem z nimi hepatocyt oddaje tam również wodę.'),
     ('Bez przerwy', 'Wytwarzanie tej wydzieliny trwa stale, a nie porcjami związanymi z posiłkiem. Porcje powstają dopiero dalej, dzięki magazynowi, jakim jest pęcherzyk żółciowy.'),
     ('Szczegóły na kolokwium', 'Pułapka polega na zamianie słów: „część” dotyczy syntezy w siateczce gładkiej, a „większość” pobierania z przestrzeni Dissego. W syntezie składników żółci uczestniczą też liczne aparaty Golgiego, te same, które obsługują białka osocza. Zagęszczanie nie odbywa się w hepatocycie ani w kanaliku, lecz w pęcherzyku.')],
 punkty=['wydzielanie nieustanne', 'część składników: synteza w SER', 'większość: z przestrzeni okołozatokowej', 'udział Golgiego', 'do kanalików także woda'],
 tab=[['Pochodzenie', 'Ile'], ['synteza w siateczce gładkiej', 'część składników'], ['pobranie z przestrzeni Dissego', 'większość']],
 str='364–365, 367, 371', polacz=['k-16-sklad-zolci', 'k-16-ser', 'k-16-srodblonek-okienka'])

card('bilirubina', id='k-16-bilirubina', t='Bilirubina: od hemu do glukuronianu',
 kr='Bilirubina z hemu, uwalniana głównie przez makrofagi śledziony, płynie z albuminą do hepatocytu. Tam transferazy glukuronylowe siateczki gładkiej tworzą rozpuszczalny, nietoksyczny glukuronian, wydalany do kanalików.',
 wi=[('Początek poza hepatocytem', 'Żółty barwnik powstaje z hemu rozkładanego przez makrofagi. Przede wszystkim robią to makrofagi śledziony, ale także komórki Kupffera. Ponieważ w tej postaci nie rozpuszcza się w wodzie, płynie we krwi połączony z albuminą.'),
     ('W siateczce gładkiej', 'Hepatocyt przejmuje barwnik i w błonach gładkiej siateczki łączy go z glukuronianem. Dokonują tego enzymy nazywane transferazami glukuronylowymi. To przykład sprzęgania, jednej z reakcji biotransformacji.'),
     ('Co się zmienia', 'Przed przyłączeniem cząsteczka jest hydrofobowa, czyli unika wody. Po przyłączeniu powstaje glukuronian bilirubiny: lepiej rozpuszczalny, nietoksyczny i łatwiejszy do wydalenia. Trafia do kanalika, a razem z nim do żółci.'),
     ('Szczegóły na kolokwium', 'Śledziona dostarcza większości, ale nie całości tego barwnika. Sprzęganie należy do siateczki gładkiej, nie szorstkiej ani aparatu Golgiego. Nośnikiem w osoczu jest albumina, a nie transferyna czy apolipoproteina, choć wszystkie trzy wytwarza wątroba. Określenie „niesprzężona” oznacza formę przed przyłączeniem glukuronianu.')],
 punkty=['z hemu: głównie śledziona, także komórki Kupffera', 'we krwi z albuminą', 'transferazy glukuronylowe w SER', 'glukuronian: rozpuszczalny, nietoksyczny', 'do kanalików żółciowych'],
 tab=[['Postać', 'W wodzie', 'Cecha'], ['niesprzężona', 'nierozpuszczalna', 'żółta, z albuminą'], ['glukuronian', 'rozpuszczalny', 'nietoksyczny, do żółci']],
 str='365–367', polacz=['k-16-bilirubina-droga', 'k-16-zoltaczka-noworodka', 'k-16-kupffer'])

card('bili-droga', id='k-16-bilirubina-droga', t='Bilirubina w jelicie i z powrotem',
 kr='W jelicie bakterie przerabiają bilirubinę w inne barwniki. Część z nich wchłania błona śluzowa: wątroba przekształca je i wydziela ponownie z żółcią albo usuwają je nerki.',
 wi=[('Z żółcią do jelita', 'Sprzężony barwnik spływa drogami żółciowymi do dwunastnicy. Tam i dalej w jelicie przejmują go drobnoustroje, które przekształcają cząsteczkę w kolejne produkty o różnych barwach.'),
     ('Powrót', 'Niektóre z tych pochodnych przechodzą przez błonę śluzową jelit z powrotem do organizmu. Nie wszystko, co wypłynęło z żółcią, jest więc od razu stracone.'),
     ('Dwie drogi wchłoniętych', 'Część trafia do wątroby, ulega tam przekształceniu i zostaje jeszcze raz wydzielona z żółcią. Ta pętla między jelitem a wątrobą nazywa się krążeniem jelitowo-wątrobowym. Inna część opuszcza ciało z moczem, usunięta przez nerki.'),
     ('Szczegóły na kolokwium', 'Barwnik przerabiają bakterie jelitowe, a nie enzymy trzustki ani komórki nabłonka jelita. Wchłaniane są tylko niektóre produkty, nie wszystkie. Obecność pochodnych w kale i moczu nadaje im kolor, co pamiętasz ze szkoły. Zapamiętaj kolejność: najpierw sprzęganie w wątrobie, potem dwunastnica, bakterie, wchłanianie i dopiero powrót.')],
 punkty=['bakterie jelitowe tworzą nowe barwniki', 'część wchłania śluzówka jelit', 'powrót do wątroby i do żółci', 'albo wydalenie przez nerki'],
 str='365', polacz=['k-16-bilirubina', 'k-16-sklad-zolci'])

card('noworodek', id='k-16-zoltaczka-noworodka', t='Żółtaczka noworodka i niebieskie światło', la='hyperbilirubinaemia neonatorum', en='Neonatal hyperbilirubinemia',
 kr='Częstą przyczyną żółtaczki noworodków jest słabo rozwinięta siateczka gładka hepatocytów. Niebieskie światło świetlówek zmienia niesprzężoną bilirubinę w rozpuszczalny fotoizomer, który mogą wydalić nerki.',
 wi=[('Skąd żółtaczka', 'Żółtaczką przejawiają się różne choroby, w których glukuronian bilirubiny nie powstaje albo nie jest prawidłowo wydalany. Zawodzi więc albo sprzęganie, albo odpływ gotowego produktu.'),
     ('U noworodka', 'Częstym powodem jest niedojrzała siateczka gładka hepatocytów, która nie radzi sobie jeszcze ze sprzęganiem. Stężenie bilirubiny we krwi jest wtedy zbyt duże; mówi się o hiperbilirubinemii noworodków.'),
     ('Leczenie światłem', 'Dziecko naświetla się niebieskim światłem, które emitują zwykłe świetlówki. Niesprzężona bilirubina zmienia się pod jego wpływem w fotoizomer, czyli inaczej ułożoną odmianę tej samej cząsteczki, rozpuszczalną w wodzie.'),
     ('Szczegóły na kolokwium', 'Światło nie przyłącza glukuronianu i nie tworzy zwykłej sprzężonej postaci: powstaje fotoizomer. Drogą jego usunięcia, którą trzeba zapamiętać, są nerki. Przyczyną jest niedostateczne rozwinięcie siateczki, a nie jej nadmiar. Dotyczy siateczki gładkiej, a nie szorstkiej. Światło musi być przy tym niebieskie.')],
 punkty=['przyczyna: słabo rozwinięta SER', 'niebieskie światło zwykłych świetlówek', 'niesprzężona bilirubina → fotoizomer', 'fotoizomer rozpuszczalny, usuwany przez nerki'],
 str='367', polacz=['k-16-bilirubina', 'k-16-ser', 'k-16-przypadek-zoltaczka'])

# ---------------- H: drogi żółciowe, pęcherzyk, przypadki ----------------
card('drogi', id='k-16-drogi-zolciowe', t='Drzewo żółciowe: od szczeliny do pnia',
 kr='Żółć płynie kanalikami, małymi przewodami i przewodami wyższego rzędu, które zlewają się w zbieżną sieć. Na końcu powstaje przewód wątrobowy wspólny, łączący się z pęcherzykowym.',
 wi=[('Zbieżna sieć', 'Żółć nie ma od początku jednego kanału. Najpierw płynie mnóstwem wąskich szczelin między hepatocytami, potem małymi przewodami, wreszcie przewodami wyższego rzędu. Każde połączenie daje rurę większą od poprzednich, aż zostaje jeden pień.'),
     ('Piętra w wątrobie', 'Kolejność wewnątrz narządu jest stała: kanalik żółciowy, kanalik Heringa, przewód w tkance łącznej wokół płacika, przewód międzypłacikowy, drogi wyższego rzędu, a na końcu prawy i lewy przewód wątrobowy.'),
     ('Poza wątrobą', 'Dalszy przebieg znasz ze szkoły: powstaje przewód wątrobowy wspólny, dołącza do niego przewód pęcherzykowy i jako przewód żółciowy wspólny droga kończy się w dwunastnicy.'),
     ('Szczegóły na kolokwium', 'Ściany z osobnych komórek nie ma tylko pierwsze piętro. Od kanalików Heringa w dół wyściółkę tworzą cholangiocyty, przy czym ich kształt i otoczenie zmieniają się z poziomem. W przewodach pozawątrobowych pod nabłonkiem pojawiają się cienkie warstwy tkanki łącznej i mięśnie gładkie. Żaden odcinek przewodów nie ma nabłonka wielowarstwowego.')],
 punkty=['kanaliki → małe przewody → wyższego rzędu', 'kanalik → Hering → okołopłacikowy → międzypłacikowy', 'prawy i lewy → wątrobowy wspólny', '+ pęcherzykowy → żółciowy wspólny'],
 tab=[['Odcinek', 'Ściana'], ['kanalik żółciowy', 'błony hepatocytów'], ['kanalik Heringa', 'cholangiocyty sześcienne'], ['międzypłacikowy', 'sześcienne lub walcowate i pochewka'], ['pozawątrobowe', 'walcowate, tkanka łączna i mięśnie']],
 str='363–364, 368–369, 371', polacz=['k-16-przewody-lacza-sie', 'k-16-przewod-zolciowy', 'k-16-cholangiocyty'])

card('pzw', id='k-16-przewod-zolciowy', t='Ściana przewodów pozawątrobowych',
 kr='Przewody wątrobowe, pęcherzykowy i żółciowy wspólny mają jednowarstwowy walcowaty nabłonek z cholangiocytów, cienką blaszkę właściwą i podśluzówkę oraz cienką mięśniówkę gładką, grubszą ku dwunastnicy.',
 wi=[('Wspólny plan', 'Trzy grupy dużych dróg, czyli przewody wątrobowe, przewód pęcherzykowy i przewód żółciowy wspólny, zbudowane są podobnie. Od strony światła leży błona śluzowa z jednym rzędem walcowatych cholangiocytów.'),
     ('Pod nabłonkiem', 'Blaszka właściwa, czyli luźna tkanka łączna tuż pod nabłonkiem, oraz błona podśluzowa są stosunkowo cienkie. Całość otacza niewielka warstwa mięśni gładkich. Skąpa budowa odpowiada temu, że te rury głównie przewodzą płyn.'),
     ('Ku dołowi', 'Im bliżej dwunastnicy, tym warstwa mięśniowa staje się grubsza. W ścianie brodawki dwunastniczej włókna układają się w zwieracz, który reguluje dopływ żółci do jelita cienkiego.'),
     ('Szczegóły na kolokwium', 'Te przewody mają podśluzówkę, choć cienką; w ścianie pęcherzyka żółciowego takiej warstwy się nie wyróżnia. Nabłonek jest jednowarstwowy walcowaty, a nie wielorzędowy czy przejściowy. Mięśnie są gładkie, nie szkieletowe, i najsilniejsze na końcu drogi, nie przy wątrobie. Kierunek pogrubienia łatwo zapamiętać: ku jelitu.')],
 punkty=['nabłonek jednowarstwowy walcowaty (cholangiocyty)', 'cienka blaszka właściwa i podśluzówka', 'cienka mięśniówka gładka', 'grubsza ku dwunastnicy, zwieracz w brodawce'],
 tab=[['Warstwa', 'Cecha'], ['nabłonek', 'jednowarstwowy walcowaty'], ['blaszka właściwa i podśluzówka', 'cienkie'], ['mięśniówka', 'cienka; grubsza przy dwunastnicy']],
 str='368–369', polacz=['k-16-przewod-pecherzykowy', 'k-16-banka', 'k-16-cholangiocyty'])

card('cholang', id='k-16-cholangiocyty', t='Cholangiocyty: nabłonek dróg żółci',
 kr='Cholangiocyty to komórki sześcienne lub walcowate, które jedną warstwą wyściełają wszystkie drogi żółci poza kanalikami żółciowymi. W pęcherzyku są walcowate i wyspecjalizowane w pobieraniu wody.',
 wi=[('Kto to', 'Tak nazywa się komórki nabłonka dróg żółciowych. Pojedyncza ich warstwa pokrywa od środka wszystkie przewody, którymi płynie żółć, a także pęcherzyk. Wyjątkiem są kanaliki żółciowe, zbudowane z samych błon hepatocytów.'),
     ('Kształt na trasie', 'W kanalikach Heringa są sześcienne. W przewodach międzypłacikowych sześcienne lub walcowate. W przewodach poza wątrobą są walcowate, czasem niskie aż do sześciennych, podobne do tych z drobnych rurek w miąższu.'),
     ('W pęcherzyku', 'Tutaj walcowate cholangiocyty mają dodatkową specjalność: wyciągają wodę z żółci, dzięki czemu staje się ona bardziej stężona. To odróżnia je od komórek zwykłych przewodów, które przede wszystkim tworzą ścianę drogi.'),
     ('Szczegóły na kolokwium', 'Słowo „wszystkie” obejmuje także pęcherzyk, a jedynym wyjątkiem pozostają kanaliki. Warstwa jest zawsze jedna. Nabłonki wielowarstwowe pojawiają się w dużych przewodach ślinianek, ale nie w drogach żółciowych. Odpowiedź o komórkach płaskich również jest błędna: tu występują tylko sześcienne i walcowate.')],
 punkty=['jedna warstwa: sześcienne lub walcowate', 'wszystkie drogi poza kanalikami', 'Hering: sześcienne', 'pęcherzyk: walcowate, pobierają wodę'],
 tab=[['Odcinek', 'Cholangiocyty'], ['kanalik żółciowy', 'brak'], ['kanalik Heringa', 'sześcienne'], ['przewód międzypłacikowy', 'sześcienne lub walcowate'], ['przewody poza wątrobą', 'walcowate, bywają niskie'], ['pęcherzyk', 'walcowate, pobierają wodę']],
 str='364, 368–369, 371', polacz=['k-16-pecherzyk-sciana', 'k-16-hering', 'k-16-drogi-zolciowe'])

card('pech-przewod', id='k-16-przewod-pecherzykowy', t='Przewód pęcherzykowy i jego gruczoły',
 kr='Przewód pęcherzykowy łączy pęcherzyk z przewodem wątrobowym wspólnym. Ma nabłonek walcowaty z cholangiocytów i cienką mięśniówkę, a w niektórych obszarach także gruczoły śluzowe.',
 wi=[('Bocznica', 'To odgałęzienie prowadzące od głównej drogi do magazynu. Żółć płynie nim do pęcherzyka, gdzie czasowo czeka i gęstnieje, a po posiłku wraca tą samą trasą, co pamiętasz ze szkoły.'),
     ('Ściana', 'Zbudowana jest według tego samego planu co inne duże drogi żółci. Od środka leży jednowarstwowy nabłonek walcowaty z cholangiocytów, pod nim dość cienka blaszka właściwa i błona podśluzowa, a na zewnątrz skąpa mięśniówka gładka.'),
     ('Wyróżnik', 'W niektórych obszarach tego przewodu występują gruczoły śluzowe. Śluz to lepka wydzielina, która pokrywa powierzchnię nabłonka. Właśnie ta cecha pozwala wskazać go wśród dróg żółciowych.'),
     ('Szczegóły na kolokwium', 'Gruczoły są śluzowe, nie surowicze, i nie ciągną się na całej długości: mowa o niektórych obszarach. Przewód pęcherzykowy łączy się z wątrobowym wspólnym, a dopiero poniżej tego miejsca zaczyna się przewód żółciowy wspólny. Z przewodem trzustkowym nie łączy się bezpośrednio. Zwieracz z brodawki dwunastniczej do niego nie należy.')],
 punkty=['łączy pęcherzyk z wątrobowym wspólnym', 'nabłonek walcowaty z cholangiocytów', 'cienkie warstwy pod nabłonkiem i mięśnie', 'gruczoły śluzowe w niektórych obszarach'],
 tab=[['Cecha', 'Przewód pęcherzykowy', 'Żółciowy wspólny'], ['nabłonek', 'walcowaty', 'walcowaty'], ['wyróżnik', 'gruczoły śluzowe (miejscami)', 'zwieracz w brodawce']],
 str='368–369, 371', polacz=['k-16-pecherzyk', 'k-16-przewod-zolciowy'])

card('pecherzyk', id='k-16-pecherzyk', t='Pęcherzyk i hormony z jelita',
 kr='Pęcherzyk mieści 30–50 ml zagęszczonej żółci. Do skurczu pobudza go cholecystokinina z komórek I jelita cienkiego, a sekretyna z komórek S wzmaga w nim wydzielanie wody i wodorowęglanów.',
 wi=[('Zbiornik', 'Przechowuje od 30 do 50 ml skoncentrowanej żółci i trzyma ją w gotowości. Dzięki temu dwunastnica może dostać większą porcję wtedy, gdy są w niej tłuszcze do strawienia.'),
     ('Sygnał do opróżnienia', 'Ze szkoły wiesz, że mięśniówkę kurczy cholecystokinina (CCK). Dokładniej: uwalniają ją komórki enteroendokrynne jelita cienkiego, w tym dwunastnicy, oznaczane literą I. Ten sam hormon pobudza też trzustkę do wydzielania enzymów.'),
     ('Drugi hormon', 'Na pęcherzyk działa również sekretyna, wytwarzana przez komórki S. Pobudza ona wydzielanie wody i jonów wodorowęglanowych, i to zarówno w trzustce, jak i właśnie w pęcherzyku żółciowym.'),
     ('Szczegóły na kolokwium', 'Usunięcie narządu bywa konieczne z powodu jego niedrożności lub przewlekłego stanu zapalnego. Żółć płynie wówczas z wątroby bezpośrednio do jelit, co pociąga za sobą kilka poważnych następstw dla przebiegu trawienia. Liter nie zamieniaj: I odpowiada za CCK i skurcz, S za sekretynę oraz wodę z wodorowęglanami.')],
 punkty=['pojemność 30–50 ml', 'CCK z komórek I: skurcz i enzymy trzustki', 'sekretyna z komórek S: woda i HCO3−', 'usunięcie: niedrożność, przewlekłe zapalenie'],
 tab=[['Hormon', 'Komórki', 'Działanie'], ['CCK', 'I', 'skurcz pęcherzyka, enzymy trzustki'], ['sekretyna', 'S', 'woda i HCO3− w trzustce i pęcherzyku']],
 str='334, 369, 371', polacz=['k-16-pecherzyk-sciana', 'k-16-zageszczanie', 'k-16-przewod-pecherzykowy'])

card('sciana', id='k-16-pecherzyk-sciana', t='Ściana pęcherzyka: co jest, czego brak',
 kr='Ścianę pęcherzyka tworzą pofałdowana śluzówka z walcowatym nabłonkiem, cienka mięśniówka o pęczkach w kilku kierunkach oraz przydanka od strony wątroby lub surowicza na wolnej powierzchni.',
 wi=[('Od środka', 'Błona śluzowa to jednowarstwowy nabłonek walcowaty i blaszka właściwa, bardzo dobrze unaczyniona. Układa się w liczne fałdy, które mocno powiększają powierzchnię. Najlepiej widać je, gdy narząd jest pusty.'),
     ('Mięśnie', 'Pod śluzówką leży cienka błona mięśniowa. Jej pęczki biegną w różnych kierunkach, a nie w dwóch porządnych warstwach, dzięki czemu skurcz ściska worek ze wszystkich stron i ułatwia jego opróżnienie.'),
     ('Okrywa', 'Zewnętrzna warstwa zależy od sąsiedztwa. Tam, gdzie pęcherzyk styka się z wątrobą, jest to przydanka z tkanki łącznej. Na powierzchni odsłoniętej znajduje się błona surowicza.'),
     ('Szczegóły na kolokwium', 'W ścianie nie wyróżnia się błony podśluzowej, więc tym bardziej nie może być ona gruba. Surowicza nie pokrywa narządu w całości. Komórki nabłonka wytwarzają śluz, co widać po ziarnistościach przy ich szczycie. Pęcherzyk nie rozcieńcza więc żółci, lecz ją zagęszcza, pobierając z niej wodę, a nie całą zawartość.')],
 punkty=['śluzówka: nabłonek walcowaty i unaczyniona blaszka właściwa', 'fałdy najlepiej widoczne w pustym', 'mięśnie cienkie, w kilku kierunkach', 'przydanka przy wątrobie, surowicza na wolnej stronie', 'brak podśluzówki; wydziela śluz'],
 tab=[['Warstwa', 'Cecha'], ['śluzówka', 'fałdy, walcowaty nabłonek, naczynia'], ['mięśniówka', 'cienka, włókna w kilku kierunkach'], ['przydanka', 'od strony wątroby'], ['surowicza', 'powierzchnia wolna']],
 str='369–371', polacz=['k-16-pompy-sodowe', 'k-16-pecherzyk', 'k-16-cholangiocyty'])

card('zagesz', id='k-16-zageszczanie', t='Kamienie żółciowe: dwa rodzaje',
 kr='Kamienie powstają zwykle z żółci przeładowanej którymś składnikiem. Najczęstsze są cholesterolowe, a brązowe lub czarne pigmentowe biorą się z niesprzężonej bilirubiny, na przykład przy przewlekłej hemolizie.',
 wi=[('Skąd kamień', 'Odciąganie wody w pęcherzyku zagęszcza wszystko, co zostaje w żółci, i bierze udział w powstawaniu kamieni. Kamica (cholelithiasis) rozwija się zwykle wtedy, gdy żółć już wcześniej zawiera nadmiar któregoś ze swoich prawidłowych składników. Złogi tworzą się w pęcherzyku albo w przewodach.'),
     ('Cholesterolowe', 'Gdy żółć jest przesycona cholesterolem, mogą z niej wytrącać się kamienie cholesterolowe. To najczęstsza postać tej choroby.'),
     ('Pigmentowe', 'Drugi rodzaj ma barwę brązową lub czarną. Sprzyja mu nadmiar bilirubiny niesprzężonej, czyli pozbawionej glukuronianu. Taki nadmiar może wynikać z przewlekłej hemolizy, to znaczy długotrwałego rozpadu krwinek, jak w anemii sierpowatej.'),
     ('Szczegóły na kolokwium', 'Skutkiem kamieni może być niedrożność dróg żółciowych, ale częściej dochodzi do zapalenia pęcherzyka (cholecystitis), ostrego albo przewlekłego. Dwie typowe pułapki to zamiana bilirubiny niesprzężonej na sprzężoną oraz wskazanie kamieni pigmentowych jako najczęstszych. Kamica nie wymaga obcej substancji: chodzi o nadmiar normalnych składników.')],
 punkty=['nadmiar prawidłowych składników żółci', 'cholesterolowe: najczęstsze', 'pigmentowe: brązowe lub czarne, bilirubina niesprzężona', 'przewlekła hemoliza, np. anemia sierpowata', 'częściej zapalenie niż niedrożność'],
 tab=[['Kamień', 'Nadmiar', 'Cecha'], ['cholesterolowy', 'cholesterol', 'najczęstszy'], ['pigmentowy', 'niesprzężona bilirubina', 'brązowy lub czarny']],
 str='370', polacz=['k-16-pompy-sodowe', 'k-16-bilirubina', 'k-16-pecherzyk'])

card('pompy', id='k-16-pompy-sodowe', t='Jak nabłonek wyciąga wodę z żółci',
 kr='Nabłonek pęcherzyka ma mikrokosmki i wyraźne mitochondria. Pompy Na+ w błonie podstawno-bocznej wyrzucają sód, a woda z żółci przechodzi za nim biernie. Przy szczycie są ziarnistości ze śluzem.',
 wi=[('Wyposażenie', 'Na szczycie komórek sterczą mikrokosmki, którymi pobierana jest woda, a w cytoplazmie widać liczne, wyraźne mitochondria. Taki zestaw cech wskazuje na czynny transport, potrzebny do zagęszczania zawartości pęcherzyka.'),
     ('Dwa kroki', 'Najpierw działają pompy sodowe w błonie podstawno-bocznej, czyli po bokach i od spodu komórki. Usuwają one jony Na+ na zewnątrz. Dopiero w następstwie woda przemieszcza się z żółci biernie, już bez własnej pompy.'),
     ('Energia', 'Pompowanie jonów kosztuje energię. Dostarczają ją mitochondria, dlatego w nabłonku intensywnie przenoszącym płyn jest ich tak dużo.'),
     ('Szczegóły na kolokwium', 'Czynny jest ruch jonów, bierny ruch wody. Pompy leżą w błonie podstawno-bocznej, a nie w szczytowej, na której są mikrokosmki. Kluczowym jonem jest sód, nie wapń, chlor czy wodorowęglan. W tych samych komórkach, u ich szczytu, leżą rozproszone ziarnistości wydzielnicze zawierające śluz.')],
 punkty=['mikrokosmki i mitochondria = czynny transport', 'pompy Na+ w błonie podstawno-bocznej', 'woda idzie biernie za sodem', 'ziarnistości śluzu przy szczycie'],
 tab=[['Element', 'Rola'], ['mikrokosmki', 'pobieranie wody'], ['pompy Na+', 'czynne usuwanie sodu'], ['mitochondria', 'energia dla pomp']],
 str='369–370', polacz=['k-16-przestrzenie-miedzykomorkowe', 'k-16-zageszczanie', 'k-16-pecherzyk-sciana'])

card('szpary', id='k-16-przestrzenie-miedzykomorkowe', t='Droga wody: szpary i włośniczki',
 kr='Woda z komórek pęcherzyka wypływa przez pofałdowane błony boczne i podstawne do dużych przestrzeni między nimi, skąd szybko zabierają ją włośniczki blaszki właściwej. Tak żółć gęstnieje.',
 wi=[('Trasa', 'Woda przechodzi kolejne stacje: ze światła pęcherzyka przez mikrokosmki do komórki, z komórki przez błony boczne i podstawne do przestrzeni międzykomórkowej, a stamtąd do naczynia włosowatego.'),
     ('Pofałdowane boki', 'Błony podstawno-boczne są pofałdowane, dzięki czemu mają dużą powierzchnię do oddawania płynu. Wzdłuż nich woda trafia do szczelin pomiędzy sąsiednimi komórkami.'),
     ('Szerokie szpary', 'Między komórkami nabłonka pęcherzyka widać duże przestrzenie. Są one jednym ze znaków, że ten nabłonek przenosi płyn czynnie i w dużej ilości.'),
     ('Odbiór', 'Woda nie zalega w szparach. Sprawnie odbierają ją włośniczki leżące w blaszce właściwej, tuż pod nabłonkiem. Dzięki temu można stale pobierać następne porcje.'),
     ('Szczegóły na kolokwium', 'Odbiorcą są włośniczki blaszki właściwej, a nie mięśniówki ani przydanki. Porównanie: przewody prążkowane ślinianek też mają fałdy błony z mitochondriami, ale odzyskują przede wszystkim sód i ślina staje się lekko hipotoniczna, natomiast w pęcherzyku celem jest ubytek wody.')],
 punkty=['pofałdowane błony podstawno-boczne', 'duże przestrzenie międzykomórkowe', 'włośniczki blaszki właściwej zabierają wodę', 'żółć gęstnieje'],
 tab=[['Cecha', 'Nabłonek pęcherzyka', 'Przewód prążkowany'], ['ważny skutek', 'ubywa wody', 'ubywa sodu'], ['płyn', 'gęstsza żółć', 'ślina lekko hipotoniczna']],
 str='354, 369–370', polacz=['k-16-pompy-sodowe', 'k-16-zageszczanie'])

card('banka', id='k-16-banka', t='Bańka i zwieracz na brodawce',
 kr='Przewód żółciowy wspólny i główny trzustkowy łączą się w bańce, która uchodzi na brodawce większej Vatera. Mięśnie brodawki tworzą zwieracz, a dodatkowy przewód trzustkowy kończy się na mniejszej.',
 wi=[('Wspólna brama', 'Przewód żółciowy wspólny i główny przewód trzustkowy spotykają się w bańce wątrobowo-trzustkowej. Ta wnika do dwunastnicy w brodawce większej, zwanej brodawką Vatera. Żółć i sok trzustkowy mieszają się więc jeszcze przed wejściem do światła jelita.'),
     ('Zwieracz', 'Mięśnie gładkie, wyżej skąpe, w obrębie brodawki dwunastniczej tworzą zwieracz. Reguluje on przepływ żółci do jelita cienkiego: od jego stanu zależy, kiedy płyn może wypłynąć.'),
     ('Drugie wyjście', 'Trzustka ma jeszcze przewód dodatkowy. Ten nie uchodzi przez bańkę, lecz otwiera się osobno, na brodawce mniejszej dwunastnicy.'),
     ('Szczegóły na kolokwium', 'Kamienie żółciowe należą do możliwych przyczyn ostrego zapalenia trzustki. Enzymy uaktywniają się wtedy wewnątrz gruczołu i trawią jego tkankę. Zapamiętaj pary: brodawka większa to bańka i oba płyny, mniejsza to sam przewód dodatkowy. Bańka powstaje z przewodu żółciowego i głównego trzustkowego, a nie pęcherzykowego i dodatkowego.')],
 punkty=['bańka: żółciowy wspólny + główny trzustkowy', 'brodawka większa (Vatera)', 'zwieracz reguluje przepływ żółci', 'przewód dodatkowy: brodawka mniejsza', 'kamienie mogą wywołać zapalenie trzustki'],
 tab=[['Brodawka', 'Co uchodzi'], ['większa (Vatera)', 'bańka: żółć i sok z przewodu głównego'], ['mniejsza', 'przewód trzustkowy dodatkowy']],
 str='357, 359, 369', polacz=['k-16-przewod-zolciowy', 'k-16-pecherzyk'])

card('slinianka', id='k-16-przypadek-slinianka', t='Przypadek: suche usta i obrzęk przyusznic',
 kr='Suche oczy i usta, obrzęk przyusznic i przeciwciała, a w biopsji zniszczone pęcherzyki oraz przewody prążkowane. Po utracie tych przewodów najbardziej cierpi wchłanianie jonów sodu.',
 wi=[('Obraz choroby', 'Czterdziestoośmioletnia kobieta skarży się na swędzenie oczu, suchość w ustach, trudne połykanie, utratę smaku, chrypkę, zmęczenie, narastający ból stawów i nawracające owrzodzenia jamy ustnej. Przyusznice są obrzęknięte. We krwi wykryto przeciwciała przeciwjądrowe (ANA) i podwyższony czynnik reumatoidalny.'),
     ('Biopsja', 'W tkance łącznej między płacikami ślinianki przyusznej widać nacieki zapalne. Uszkodzone są komórki pęcherzyków wydzielniczych oraz przewodów prążkowanych.'),
     ('Czego zabraknie', 'Przewód prążkowany tworzą walcowate komórki z fałdami błony podstawno-bocznej i rzędami mitochondriów, widocznymi jako prążki. Odzyskują one z pierwotnej śliny jony sodu, przez co płyn staje się lekko hipotoniczny. Po ich zniszczeniu najbardziej zawodzi więc wchłanianie Na+.'),
     ('Szczegóły na kolokwium', 'Komórki przewodów odzyskują duże ilości sodu i chlorków, lecz w tym przypadku wskazuje się sód. Suchość ma osobne wytłumaczenie: giną pęcherzyki, a przyusznica składa się tylko z surowiczych, wydzielających wodnisty płyn z α-amylazą. Inne możliwe przyczyny suchych ust to świnka, napromieniowanie i niektóre leki, na przykład przeciwhistaminowe.')],
 punkty=['nacieki zapalne, uszkodzone pęcherzyki i przewody', 'przewód prążkowany: fałdy i mitochondria', 'najbardziej zaburzone wchłanianie Na+', 'przyusznica: tylko pęcherzyki surowicze'],
 str='351, 354, 372', polacz=['k-16-przewody-prazkowane'])

card('zoltaczka', id='k-16-przypadek-zoltaczka', t='Przypadek: piwo i żółte twardówki',
 kr='Codzienne picie, żółte twardówki, bilirubina 2,5 mg/dl przy normie 0,3–1,9, zwłóknienie i rozbite płaciki. Żółtaczka bierze się wtedy z zaburzonego położenia i orientacji hepatocytów.',
 wi=[('Obraz', 'Pięćdziesięcioletnia kobieta wypija dzień w dzień sześć piw, a w weekendy więcej. Białkówki jej oczu są zażółcone. W badaniach wychodzi podwyższona aktywność enzymu AST oraz stężenie bilirubiny 2,5 mg/dl, gdy prawidłowe mieści się od 0,3 do 1,9.'),
     ('Biopsja', 'W wycinku wątroby widać włóknienie i mocno zburzony układ płacików. Prawidłowy układ blaszek komórek został utracony.'),
     ('Dlaczego żółknie', 'Aby barwnik trafił do żółci, hepatocyt musi być właściwie ustawiony: jedną powierzchnią do zatoki, z której pobiera bilirubinę, drugą do kanalika, do którego oddaje ją po sprzęgnięciu. Gdy komórki tracą swoje miejsce i kierunek, ta droga się rwie.'),
     ('Szczegóły na kolokwium', 'Za żółtaczkę odpowiada w takim obrazie zaburzenie ułożenia hepatocytów. Nie daj się zwieść innym nazwom z chorego płacika, jak żyła środkowa czy komórka Kupffera: one nie wyznaczają kierunku wydzielania żółci. Liczby warto znać razem: górna granica normy to 1,9 mg/dl, a opisany wynik ją przekracza.')],
 punkty=['bilirubina prawidłowo do 1,9 mg/dl', 'AST podwyższone', 'biopsja: włóknienie, zburzone płaciki', 'przyczyna żółtaczki: złe ułożenie hepatocytów'],
 str='362, 372', polacz=['k-16-marskosc', 'k-16-wymiana', 'k-16-bilirubina'])

card('gierke', id='k-16-przypadek-gierke', t='Przypadek: choroba von Gierkego',
 kr='W chorobie von Gierkego brakuje glukozo-6-fosfatazy. Dziecko ma powiększone wątrobę i nerki, hipoglikemię i zahamowany wzrost, a w hepatocytach gromadzą się ziarna glikogenu.',
 wi=[('Dziecko', 'Małe dziecko słabo rośnie i ma zaburzony rozwój. Lekarz stwierdza powiększoną wątrobę i powiększone nerki, a badanie krwi ujawnia zbyt małe stężenie cukru, czyli hipoglikemię.'),
     ('Brakujący enzym', 'Dalsze badania wykazują niedobór enzymu o nazwie glukozo-6-fosfataza. Na tej podstawie rozpoznaje się chorobę von Gierkego, czyli zaburzenie dotyczące gospodarki cukrem.'),
     ('Co się gromadzi', 'W hepatocytach przybywa ziaren glikogenu. Prawidłowo komórka pobiera glukozę z przestrzeni okołozatokowej i odkłada ją w takich ziarnach tylko na pewien czas, a gdy cukier jest potrzebny, proces biegnie w drugą stronę. W miarę trwania choroby zapas w komórkach rośnie.'),
     ('Szczegóły na kolokwium', 'Sprzeczność, która ułatwia zapamiętanie: dużo cukru zamkniętego w magazynie, mało we krwi. Gromadzi się glikogen, a nie tłuszcz jak w stłuszczeniu; nie przybywa też rybosomów ani mitochondriów. Powiększenie dotyczy dwóch narządów, wątroby i nerek. Brakującym enzymem jest fosfataza, a nie transferaza glukuronylowa, która dotyczy bilirubiny.')],
 punkty=['niedobór glukozo-6-fosfatazy', 'duża wątroba i nerki', 'hipoglikemia, zahamowany wzrost', 'w hepatocytach: ziarna glikogenu'],
 str='366, 372', polacz=['k-16-glikogen', 'k-16-rer'])

# ---------------- uzupełnienia (rozwinięcia akapitów) ----------------
def D(k, i, zdanie):
    ak = C[k]['wi'].split('\n\n'); ak[i] += ' ' + zdanie; C[k]['wi'] = '\n\n'.join(ak)
def KR(k, stare, nowe):
    assert stare in C[k]['kr'], (k, stare); C[k]['kr'] = C[k]['kr'].replace(stare, nowe)
D('watroba', 1, 'Udziały nie są równe: żyła wnosi około trzech czwartych dopływającej krwi, a tętnica pozostałą ćwiartkę, za to bogatą w tlen.')
D('miedzyplac', 1, 'W jednej przestrzeni wrotnej leży zwykle jeden albo dwa takie przewody, obok gałązki żyły wrotnej i tętnicy wątrobowej.')
KR('owalne', 'komórki macierzyste zwane owalnymi', 'komórki macierzyste wątroby, zwane owalnymi')
D('owalne', 2, 'Progenitor to szczebel pomiędzy komórką macierzystą a gotową komórką, która potem pracuje w blaszce albo wyściela przewód.')
D('hering', 2, 'Kolejne przewody łączą się ze sobą i rosną, aż żółć opuści wątrobę.')
D('przestrzen', 1, 'Druga nazwa, „bramno-żółciowa”, przypomina główną zawartość: naczynie żyły wrotnej i przewód z żółcią.')
KR('triada', 'Triadę tworzą międzypłacikowe:', 'Triadę w przestrzeni wrotnej tworzą struktury międzypłacikowe:')
D('triada', 0, 'Łatwo je uporządkować według układu, z którego pochodzą: dwie należą do krążenia, a trzecia do dróg żółciowych. Razem leżą w tkance łącznej na obwodzie płacika.')
D('krew', 1, 'Oba dopływy łączą się po drodze w naczyniach zatokowych, więc dalej płynie już ich mieszanina, obmywając kolejne komórki blaszek.')
KR('zatoki', 'i zbiegają do żyły środkowej.', 'i zbiegają do żyły środkowej płacika.')
D('zatoki', 0, 'Ich ściana jest nieciągła i porowata, dzięki czemu osocze może przedostawać się w stronę komórek miąższu.')
D('zatoki', 1, 'Po drodze mijają kolejne hepatocyty, które pobierają z tej krwi składniki i oddają jej własne produkty.')
D('hepatocyty', 1, 'Delikatny zrąb włókien siateczkowych podtrzymuje te płytki razem z naczyniami.')
D('hepatocyty', 2, 'Powierzchnia zwrócona ku krwi jest wyraźnie większa niż ta, która uczestniczy w tworzeniu kanalika.')
D('placik', 1, 'Takich narożników z triadami bywa od trzech do sześciu, a cały płacik uznaje się za podstawową jednostkę czynnościową narządu.')
D('placik', 2, 'Widać też na nim, że wszystko wchłonięte w jelicie mija po drodze kolejne komórki miąższu.')
KR('wrotny', 'i pokazuje wydzielanie żółci.', 'i pokazuje wydzielanie żółci, a nie substancji do krwi.')
D('wrotny', 0, 'Takie spojrzenie jest wygodne, bo kanaliki z całej okolicy kierują zawartość właśnie do tego jednego przewodu, wyścielonego cholangiocytami.')
D('wrotny', 1, 'Środkowy przewód jest jednym z elementów triady.')
D('gronko', 2, 'Dlatego w jednym płaciku istnieją pasy hepatocytów o różnych specjalnościach.')
D('strefa1', 0, 'To także pierwszy przystanek dla wszystkiego, co wchłonęło jelito, więc substancje odżywcze i toksyny trafiają tu przed innymi miejscami.')
D('strefa1', 1, 'Często właśnie tutaj cytoplazma jest wyraźniej zasadochłonna, bo szorstkiej siateczki jest więcej.')
D('strefa3', 2, 'Model gronka pozwala to przewidzieć: szkody z niedotlenienia zaczynają się tam, gdzie tlenu od początku było najmniej.')
D('zyla-sr', 2, 'Tą drogą wątrobę opuszczają też białka osocza i inne produkty, które hepatocyty oddały wcześniej do sinusoidów.')
KR('siateczkowe', 'w przegrodach i przestrzeniach wrotnych.', 'w przegrodach i przestrzeniach wrotnych narządu.')
D('siateczkowe', 1, 'Delikatność tych nitek odróżnia zrąb płacika od zbitej tkanki łącznej, która otacza naczynia i przewody międzypłacikowe.')
D('siateczkowe', 2, 'W zdrowej wątrobie ta zbita tkanka prawie nie wchodzi w głąb miąższu.')
D('regeneracja', 1, 'W niektórych modelach doświadczalnych pomagają w tym również komórki macierzyste z kanalików Heringa, zwane owalnymi.')
D('regeneracja', 2, 'Dzięki temu duży zabieg nie musi oznaczać trwałej utraty czynności narządu.')
D('marskosc', 1, 'Komórki gwiaździste, które w zdrowiu przechowują witaminę A, po uszkodzeniu przemieniają się w miofibroblasty i dokładają macierzy.')
D('marskosc', 2, 'Gdy tkanka łączna wypełnia przestrzeń okołozatokową, słabnie również wymiana między krwią a hepatocytami.')
KR('kupffer', 'w wyściółce zatok.', 'w wyściółce zatok wątrobowych.')
D('kupffer', 0, 'Obok nich wyściółkę tworzą komórki śródbłonka, a za nią, w przestrzeni Dissego, leży drugi ważny typ: komórki gwiaździste.')
D('kupffer', 1, 'Hem staje się źródłem bilirubiny, choć większą część tego barwnika wytwarzają makrofagi śledziony.')
D('sitko', 2, 'Ten bezpośredni kontakt ułatwia większość najważniejszych zadań hepatocytu związanych z pobieraniem i uwalnianiem substancji.')
D('ito', 2, 'Włókna, które po uszkodzeniu gromadzą się w nadmiarze, mogą wypełnić przestrzeń okołozatokową i utrudnić wymianę z krwią.')
D('wymiana', 0, 'Pomagają w tym liczne mikrokosmki sterczące do przestrzeni Dissego i obmywane osoczem.')
D('wymiana', 1, 'Kanalik uszczelniają obwódki zamykające, więc żółć nie miesza się z osoczem po drugiej stronie komórki.')
D('jadra', 0, 'Komórka, w której leży, jest duża i ma kształt wielościanu, więc wokół jądra zostaje sporo cytoplazmy.')
KR('rer', 'Pomagają jej liczne aparaty Golgiego.', 'Pomagają jej liczne kompleksy aparatu Golgiego.')
D('rer', 0, 'To przykład czynności wewnątrzwydzielniczej: wytworzony produkt trafia do krwi, a nie do przewodu.')
D('rer', 2, 'Te same kompleksy uczestniczą w syntezie składników żółci, obsługują więc oba kierunki wysyłki.')
KR('tluszcz', 'stłuszczeniowe zapalenie wątroby.', 'stłuszczeniowe zapalenie wątroby, czyli steatohepatitis.')
D('tluszcz', 1, 'Duża wielkość kropli odróżnia ten obraz od prawidłowego, w którym w cytoplazmie leżą tylko drobne kropelki.')
D('tluszcz', 2, 'W pytaniu o najczęstsze przyczyny warto więc wskazać obie, a nie tylko alkohol.')
D('ser', 0, 'Chodzi przede wszystkim o substancje pobrane z przestrzeni okołozatokowej, w tym potencjalne toksyny.')
D('ser', 2, 'Komórka działa więc jak przepływowa oczyszczalnia: przyjmuje związek od strony krwi, a oddaje go po stronie kanalika. Ta sama siateczka sprzęga również bilirubinę, dzięki czemu staje się ona rozpuszczalna.')
C['peroks']['wi'] = '\n\n'.join(f'## {h}\n{t}' for h, t in [
 ('Dużo pracowni w jednej komórce', 'Hepatocyt ma ich bardzo wiele. Są obok siateczki gładkiej drugim miejscem, w którym wątroba odtruwa, i to zarówno związki pochodzące z zewnątrz, jak i powstające w samym organizmie.'),
 ('Tłuszcze i nadtlenek', 'Utleniają nadwyżkę kwasów tłuszczowych. Podczas tej reakcji powstaje nadtlenek wodoru, znany jako woda utleniona. Rozkłada go enzym katalaza, obecny w tych samych organellach, więc produkcja i unieszkodliwienie nadtlenku odbywają się w jednym miejscu.'),
 ('Puryny', 'Puryny to jeden z rodzajów zasad budujących kwasy nukleinowe. Kiedy jest ich za dużo, peroksysomy przekształcają nadmiar w kwas moczowy. To zadanie należy do nich, a nie do siateczki czy aparatu Golgiego.'),
 ('Szczegóły na kolokwium', 'W obu głównych reakcjach mowa o nadmiarze: kwasów tłuszczowych i puryn. Kwasu moczowego, powstającego z puryn, nie myl z mocznikiem z aminokwasów, który znasz ze szkoły. Energii dla przemian w komórce dostarczają liczne mitochondria, natomiast nadtlenek rozkłada katalaza, a nie transferazy glukuronylowe siateczki gładkiej.')])
KR('peroks', 'razem z siateczką gładką odtruwają.', 'razem z siateczką gładką biorą udział w odtruwaniu.')
D('kanalik', 1, 'Dzięki temu żółć i osocze pozostają rozdzielone, choć płyną tuż obok siebie.')
D('kanalik', 2, 'Żółć płynie nimi od środka płacika ku obwodowi, a tam przechodzi do kanalików Heringa.')
D('sklad', 1, 'Wynika to z układu dróg: kanaliki kończą się przy przestrzeniach wrotnych, gdzie czekają przewody z własnym nabłonkiem.')
D('zolc-ser', 0, 'Wśród oddawanych związków są też te, które siateczka najpierw chemicznie przerobiła.')
D('zolc-ser', 1, 'Dzieje się to na powierzchni tworzącej kanalik, czyli po przeciwnej stronie niż ta, przez którą składniki zostały pobrane.')
D('bilirubina', 0, 'Barwnik uwolniony przez komórki Kupffera hepatocyty mają tuż obok, ten ze śledziony dopływa z krwią.')
D('bilirubina', 2, 'Jeśli ten etap zawodzi albo gotowy produkt nie może odpłynąć, pojawia się choroba przebiegająca z żółtaczką.')
KR('noworodek', 'który mogą wydalić nerki.', 'który nerki mogą wydalić bez wcześniejszego sprzęgania.')
D('noworodek', 0, 'Prawidłowo transferazy glukuronylowe czynią barwnik rozpuszczalnym i dopiero wtedy wątroba oddaje go z żółcią.')
D('noworodek', 2, 'Omija się w ten sposób etap, którego wątroba noworodka jeszcze dobrze nie wykonuje.')
D('bili-droga', 0, 'Wcześniej opuścił hepatocyt jako rozpuszczalny glukuronian i przebył kanaliki oraz przewody.')
D('bili-droga', 2, 'Dzięki tej pętli ta sama pochodna może przejść przez wątrobę więcej niż raz.')
D('drogi', 0, 'Wraz z wielkością tych rur zmienia się ich nabłonek i otoczka.')
D('drogi', 2, 'Przewód pęcherzykowy wychodzi z pęcherzyka żółciowego, w którym żółć jest przechowywana i zagęszczana.')
KR('pzw', 'oraz cienką mięśniówkę gładką, grubszą ku dwunastnicy.', 'oraz niezbyt grubą mięśniówkę gładką, która wyraźnie grubieje w pobliżu dwunastnicy.')
D('pzw', 0, 'Te komórki są podobne do tworzących drobne przewody w głębi wątroby.')
D('pzw', 2, 'Odcinki blisko wątroby mają więc ścianę znacznie delikatniejszą niż końcowy fragment przy jelicie.')
D('cholang', 0, 'W przestrzeni wrotnej nabłonek otacza dodatkowo pochewka tkanki łącznej, a w drogach poza wątrobą także cienkie mięśnie gładkie.')
D('cholang', 2, 'Mają tam mikrokosmki i wyraźne mitochondria, a między sobą duże przestrzenie.')
C['pech-przewod']['wi'] = '\n\n'.join(f'## {h}\n{t}' for h, t in [
 ('Bocznica', 'To odgałęzienie prowadzące od głównej drogi do magazynu. Żółć płynie nim do pęcherzyka, gdzie czasowo czeka i gęstnieje, a po posiłku wraca tą samą trasą, co pamiętasz ze szkoły. Od połączenia z przewodem wątrobowym wspólnym dalsza droga nosi już nazwę przewodu żółciowego wspólnego.'),
 ('Ściana', 'Zbudowana jest według tego samego planu co inne duże drogi żółci. Od środka leży jednowarstwowy nabłonek walcowaty z cholangiocytów, pod nim dość cienka blaszka właściwa i błona podśluzowa, a na zewnątrz skąpa mięśniówka gładka.'),
 ('Wyróżnik', 'W niektórych obszarach tego przewodu występują gruczoły śluzowe. Śluz to lepka wydzielina pokrywająca powierzchnię nabłonka. Pozostałe cechy ściany przewód dzieli z drogami wątrobowymi i żółciowym wspólnym, więc to gruczoły są jego wyróżnikiem.'),
 ('Szczegóły na kolokwium', 'Gruczoły są śluzowe, nie surowicze, i nie ciągną się na całej długości: mowa o niektórych obszarach. Partnerem przy połączeniu jest przewód wątrobowy wspólny, a nie prawy czy lewy osobno. Z przewodem trzustkowym przewód pęcherzykowy nie łączy się bezpośrednio. Zwieracz z brodawki dwunastniczej do niego nie należy.')])
KR('pech-przewod', 'łączy pęcherzyk z przewodem', 'łączy pęcherzyk żółciowy z przewodem')
D('pecherzyk', 0, 'Po skurczu płyn rusza przewodem pęcherzykowym, a dalej żółciowym wspólnym do dwunastnicy.')
D('pecherzyk', 2, 'Oba sygnały pochodzą więc z jelita, które w ten sposób steruje narządami leżącymi obok niego.')
D('sciana', 0, 'Nabłonek ten jest wyspecjalizowany w pobieraniu wody, a naczynia blaszki właściwej ją odbierają.')
D('sciana', 2, 'Idąc od światła, mijasz więc kolejno fałdy z nabłonkiem, tkankę pod nim, mięśnie i tkankę okrywającą.')
C['zagesz']['wi'] = C['zagesz']['wi'].replace(' Kamica nie wymaga obcej substancji: chodzi o nadmiar normalnych składników.', ' Cholesterol łącz więc ze słowem „najczęstsze”, a hemolizę z kamieniami pigmentowymi.')
D('zagesz', 0, 'Same w sobie są to zwykłe części żółci i dopiero ich nadmiar sprawia kłopot.')
D('zagesz', 1, 'Ten lipid należy do stałych składników żółci i w pęcherzyku zagęszcza się razem z resztą.')
D('pompy', 0, 'Komórki te tworzą jedną walcowatą warstwę, a pomiędzy sąsiadkami widać duże przestrzenie.')
D('pompy', 1, 'Kierunek jest więc jeden: od światła pęcherzyka, przez komórkę, do przestrzeni przy jej bokach.')
D('pompy', 2, 'Bez stałej dostawy energii sód nie byłby usuwany i woda nie miałaby za czym podążać.')
D('szpary', 1, 'Mikrokosmki na szczycie pobierają wodę, a boki ją oddają.')
D('szpary', 3, 'Razem z krwią płyn opuszcza ścianę, a w świetle zostają zagęszczone składniki żółci.')
D('banka', 0, 'Przewód główny biegnie przez całą trzustkę i niesie do bańki sok z enzymami trawiennymi.')
D('banka', 1, 'Mięśniówka grubieje już wcześniej, gdy przewód zbliża się do dwunastnicy, a na samym końcu przybiera postać pierścienia.')
D('slinianka', 1, 'Zniszczone są więc zarówno części, które wytwarzają ślinę pierwotną, jak i te, które potem zmieniają jej skład.')
KR('zoltaczka', 'Codzienne picie, żółte twardówki,', 'Codzienne picie alkoholu, żółte twardówki,')
D('zoltaczka', 1, 'Tkanka łączna rozrosła się tam, gdzie prawidłowo prawie jej nie ma, i rozdzieliła komórki.')
D('zoltaczka', 2, 'Barwnik zalega wtedy we krwi i odkłada się między innymi w twardówkach.')
KR('gierke', 'gromadzą się ziarna glikogenu.', 'gromadzą się ziarna glikogenu, których przybywa wraz z chorobą.')
D('gierke', 2, 'W mikroskopie elektronowym takie ziarna widać jako drobne, elektronowo gęste skupiska w cytoplazmie.')

LAEN = {'placik': ('lobulus hepatis', 'Classic hepatic lobule'), 'peroks': ('peroxisoma', 'Peroxisomes'), 'ser': ('reticulum endoplasmicum nongranulosum', 'Smooth endoplasmic reticulum'),
 'wymiana': ('superficies sinusoidalis et apicalis', 'Surfaces of the hepatocyte'), 'przewody-lacza': ('ductus hepaticus, carcinoma hepatocellulare', 'Hepatic ducts and liver cancers'),
 'tluszcz': ('steatosis hepatis', 'Fatty liver'), 'strefa1': ('zona periportalis', 'Periportal zone'), 'jadra': ('hepatocytus, nucleus', 'Hepatocyte nuclei and cytoplasm'),
 'zagesz': ('cholelithiasis', 'Gallstones'), 'zyla-sr': ('vena centralis, venae hepaticae', 'Central and hepatic veins'), 'hepatocyty': ('hepatocytus', 'Hepatocyte'),
 'rer': ('reticulum endoplasmicum granulosum, apparatus golgiensis', 'Rough ER and Golgi')}
for k, (la, en) in LAEN.items(): C[k]['la'], C[k]['en'] = la, en

D('miedzyplac', 2, 'Zapamiętaj parę: przewód to własny nabłonek i włókna, a kanalik to same błony komórek miąższu.')
D('owalne', 0, 'Uaktywnienie takiej rezerwy to coś innego niż zwykły podział gotowych komórek miąższu.')
D('wrotny', 2, 'W tym układzie krew płynie od środka figury ku jej rogom, a żółć w przeciwną stronę.')
D('gronko', 0, 'Jest to zatem spojrzenie od strony naczyń doprowadzających.')
D('strefa1', 2, 'Położenie komórki na drodze krwi decyduje więc o tym, czym się głównie zajmuje.')
D('strefa3', 0, 'Adres tej strefy wyznacza zatem odległość od dopływu, a nie inny rodzaj komórek.')
D('zyla-sr', 0, 'To tutaj kończy się wspólna wędrówka krwi żylnej i tętniczej przez płacik.')
D('zyla-sr', 2, 'Krew dopływa więc do tych naczyń już po obróbce w komórkach.')
D('siateczkowe', 2, 'Swój udział w budowaniu otoczenia zatok mają też komórki gwiaździste, które wytwarzają składniki macierzy pozakomórkowej.')
D('regeneracja', 0, 'Ma to duże znaczenie w chirurgii i przy przeszczepach.')
D('kupffer', 2, 'Stanowią więc ważne ogniwo gospodarki żelazem całego ustroju.')
D('sitko', 0, 'Otworki pozwalają płynnej części krwi przechodzić na drugą stronę, ku komórkom miąższu.')
D('ito', 1, 'W jednej komórce takich kropelek jest zwykle wiele i są one niewielkie.')
D('wymiana', 2, 'Cierpią wtedy przede wszystkim funkcje, które polegają na wysyłaniu produktów do osocza.')
D('jadra', 2, 'Te liczne mitochondria dostarczają energii do syntezy, wydzielania i odtruwania.')
D('rer', 1, 'Dlatego gdy to wydzielanie zawodzi, może brakować we krwi na przykład albumin.')
D('tluszcz', 0, 'Same drobne kropelki są więc potrzebne i nie oznaczają choroby.')
D('peroks', 3, 'Siateczka gładka odtruwa przez utlenianie, metylację i sprzęganie, a peroksysomy mają do dyspozycji między innymi katalazę.')
D('peroks', 2, 'Są to więc organella porządkujące nadwyżki, zarówno tłuszczowe, jak i purynowe.')
D('sklad', 2, 'Sama bilirubina nie pełni tej roli: jest barwnikiem, który wątroba w ten sposób usuwa.')
D('zolc-ser', 2, 'Kanaliki są więc stale zasilane, a płyn przesuwa się ku przestrzeniom wrotnym.')
D('bilirubina', 1, 'Dzięki sprzęgnięciu komórka może się pozbyć barwnika razem z żółcią.')
D('noworodek', 1, 'Problem dotyczy więc samego hepatocytu, a nie zatkanych przewodów.')
D('bili-droga', 1, 'To, co się nie wchłonie, płynie dalej razem z treścią jelitową.')
D('drogi', 1, 'Dopiero te dwa ostatnie pnie, prawy i lewy, opuszczają narząd.')
D('pzw', 1, 'W przewodzie pęcherzykowym spotyka się dodatkowo gruczoły śluzowe w niektórych obszarach.')
D('cholang', 1, 'Wszystkie są więc do siebie podobne i różnią się głównie wysokością.')
D('pech-przewod', 1, 'Ta warstwa mięśni jest więc wyraźnie cienka, podobnie jak tkanki tuż pod nabłonkiem.')
D('pecherzyk', 1, 'Bodźcem dla komórek I są tłuszcze pokarmowe, które dotarły do jelita cienkiego.')
D('szpary', 2, 'Dzięki nim płyn ma gdzie trafić, zanim odbiorą go naczynia.')
D('banka', 2, 'Jest więc druga, niezależna droga soku trzustkowego do dwunastnicy.')
D('slinianka', 0, 'Objawy obejmują więc zarówno ślinianki, jak i inne okolice ciała.')
D('gierke', 1, 'Chorobę tę łączy się więc z jednym, konkretnym enzymem.')
D('gierke', 0, 'Objawy dotyczą więc i narządów, i całego rozwoju dziecka.')
C['zageszcz_opis'] = None
del C['zageszcz_opis']
KR('pech-przewod', 'a w niektórych obszarach także gruczoły śluzowe.', 'a w niektórych jego obszarach występują także gruczoły śluzowe.')
C['slinianka']['wi'] = C['slinianka']['wi'].replace('wydzielających wodnisty płyn z α-amylazą.', 'dających wodnisty płyn z α-amylazą i białkami bogatymi w prolinę.')
D('ito', 0, 'Mimo niepozornego wyglądu pełnią więc kilka ważnych ról naraz.')
D('jadra', 0, 'Oba jądra w komórce dwujądrzastej leżą w tej samej cytoplazmie.')
D('kanalik', 0, 'Jest to zatem przestrzeń pomiędzy komórkami, a nie wewnątrz którejkolwiek z nich.')
D('noworodek', 1, 'Dotyczy to dzieci tuż po urodzeniu.')

D('ser', 3, 'Tak samo jest u kogoś, kto od wielu lat zażywa narkotyki: w wycinku jego wątroby to siateczka gładka jest rozrośnięta.')
C['ser']['str'] = '365–366, 372'
