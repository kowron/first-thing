/* ===== Aplikacja „Mapa tętnic” – plik złożony (work_mapa/max/asm.sh): rysunek tools/app_mapa_tetnic_layout.js [+ tools/app_mapa_zyl_layout.js, data/mapa_zyl.json] + silnik work_mapa/max/src/*.js ===== */
(function(){
var DZ={"v":1,"tytul":"Mapa żył","zrodlo":"Bochenek, Anatomia człowieka, t. V","regiony":[{"id":"glowa","n":"Głowa i szyja"},{"id":"kg","n":"Kończyna górna"},{"id":"klatka","n":"Klatka piersiowa"},{"id":"brzuch","n":"Brzuch"},{"id":"miednica","n":"Miednica"},{"id":"kd","n":"Kończyna dolna"}],"drzewo":{"id":"z-przedsionek-prawy","n":"przedsionek prawy serca","typ":"serce","r":"klatka","w":2,"s":"190, 462","i":"Ujście krążenia wielkiego: ż. główna górna, ż. główna dolna i zatoka wieńcowa; wprost także drobne żyły ściany serca.","c":[{"id":"z-glowna-gorna","n":"ż. główna górna","la":"v. cava superior","d":"3 dopływy","w":2,"s":"501–502","i":"Powstaje z połączenia obu żż. ramienno-głowowych za I chrząstką żebrową prawą. Zstępuje wzdłuż prawego brzegu mostka, po prawej stronie aorty wstępującej; dolna połowa w worku osierdziowym. Uchodzi do przedsionka prawego na wysokości górnego brzegu 3. chrząstki żebrowej. Bez zastawek. Długość 6–8 cm, średnica 20–22 mm.","c":[{"id":"z-ramienno-glowowa-prawa","n":"ż. ramienno-głowowa prawa","la":"v. brachiocephalica dextra","d":"krótka, dalej jak lewa","jak":"z-ramienno-glowowa-lewa","w":1,"s":"502–503","i":"Krótka (ok. 2 cm), stromo ku dołowi; do przodu i nieco w prawo od pnia ramienno-głowowego. Bez zastawek.","c":[{"id":"z-szyjna-wewnetrzna-prawa","n":"ż. szyjna wewnętrzna prawa","la":"v. jugularis interna dextra","d":"dalej jak lewa","r":"glowa","jak":"z-szyjna-wewnetrzna","s":"483","i":"Przeważnie grubsza niż lewa – jak zatoka poprzeczna i esowata prawa."},{"id":"z-podobojczykowa-prawa","n":"ż. podobojczykowa prawa","la":"v. subclavia dextra","d":"dalej jak lewa","r":"kg","jak":"z-podobojczykowa","s":"492","i":"Obie żż. podobojczykowe przebiegają symetrycznie; przesunięcie ż. głównej górnej w prawo wyrównuje różna długość żż. ramienno-głowowych."}]},{"id":"z-ramienno-glowowa-lewa","n":"ż. ramienno-głowowa lewa","la":"v. brachiocephalica sinistra","d":"długa, skośna","w":2,"s":"502–505","i":"Za stawem mostkowo-obojczykowym z połączenia ż. szyjnej wewnętrznej i podobojczykowej (kąt żylny; do lewego uchodzi przewód piersiowy). Długa (ok. 6 cm), silnie skośna; krzyżuje od przodu gałęzie łuku aorty, dolnym brzegiem leży na łuku. Bez zastawek.","c":[{"id":"z-szyjna-wewnetrzna","n":"ż. szyjna wewnętrzna","la":"v. jugularis interna","u":"gora","r":"glowa","w":1,"s":"482–487","i":"Przedłużenie zatoki esowatej w otworze szyjnym (opuszka górna). Wpierw tylno-bocznie od t. szyjnej wewnętrznej, niżej bocznie od t. szyjnej wspólnej, pod m. mostkowo-obojczykowo-sutkowym; w pochewce naczyń szyjnych z n. błędnym. Za stawem mostkowo-obojczykowym łączy się z ż. podobojczykową. Opuszka dolna z zastawką. Średnica 8–12 mm.","c":[{"id":"z-zatoki","n":"zatoki opony twardej","la":"sinus durae matris","typ":"grupa","d":"3 do opuszki","s":"465–473","i":"Przewody z włóknistej opony twardej, bez mięśniówki i zastawek; ściany sztywne. Główny odpływ przez otwór szyjny do ż. szyjnej wewnętrznej.","c":[{"id":"z-zatoka-esowata","n":"zatoka esowata","la":"sinus sigmoideus","u":"dalej","w":1,"s":"470","i":"Parzysta; przedłużenie zatoki poprzecznej w bruździe zatoki esowatej kości skroniowej; uchodzi do opuszki górnej ż. szyjnej wewnętrznej. Sąsiaduje z jamą sutkową. Prawa zwykle silniejsza.","c":[{"id":"z-zatoka-poprzeczna","n":"zatoka poprzeczna","la":"sinus transversus","u":"dalej","w":1,"s":"469","i":"Parzysta, najobszerniejsza. Od spływu zatok łukowato w umocowanym brzegu namiotu móżdżku do kąta sutkowego kości ciemieniowej. Przyjmuje żyły móżdżku i kości czaszki.","c":[{"id":"z-splyw-zatok","n":"spływ zatok","la":"confluens sinuum","u":"dalej","s":"470","i":"Na guzowatości potylicznej wewnętrznej: łączą się zatoka strzałkowa górna, obie zatoki poprzeczne i zatoka prosta, zwykle też potyliczna. W pełni rozwinięty rzadko (10%).","c":[{"id":"z-zatoka-strzalkowa-gorna","n":"zatoka strzałkowa górna","la":"sinus sagittalis superior","w":1,"s":"468","i":"Nieparzysta; w przyczepie sierpa mózgu od otworu ślepego do guzowatości potylicznej wewnętrznej. Rozstępy boczne, ziarnistości pajęczynówki. Średnica do 1 cm.","c":[{"id":"z-gorne-zyly-mozgu","n":"górne żyły mózgu","s":"463, 468","i":"Główne dopływy zatoki strzałkowej górnej; przed ujściem przylegają od wewnątrz do opony twardej."},{"id":"z-wypustowa-ciemieniowa","n":"ż. wypustowa ciemieniowa","la":"v. emissaria parietalis","zesp":["z-skroniowe-powierzchowne"],"s":"464","i":"W otworze ciemieniowym; łączy zatokę strzałkową górną z ż. skroniową powierzchowną."},{"id":"z-czolowa-srodkoscia","n":"ż. czołowa śródkościa","la":"v. diploica frontalis","zesp":["z-nadoczodolowa"],"s":"464","i":"W przedniej części czaszki; uchodzi do zatoki strzałkowej górnej i do ż. nadoczodołowej."}]},{"id":"z-zatoka-prosta","n":"zatoka prosta","la":"sinus rectus","s":"469","i":"Przedłużenie zatoki strzałkowej dolnej po przyjęciu ż. wielkiej mózgu; w połączeniu sierpa mózgu z namiotem móżdżku stromo ku tyłowi i w dół do spływu zatok.","c":[{"id":"z-wielka-mozgu","n":"ż. wielka mózgu","la":"v. cerebri magna","s":"463","i":"Nieparzysta; zbiera żyły głębokie mózgu. Żyły mózgowia nie towarzyszą tętnicom, nie mają zastawek."},{"id":"z-zatoka-strzalkowa-dolna","n":"zatoka strzałkowa dolna","la":"sinus sagittalis inferior","s":"468–469","i":"Nieparzysta, znacznie mniejsza; w dolnym wolnym brzegu sierpa mózgu; z żył sierpa i ciała modzelowatego. Brak nierzadki."},{"id":"z-gorne-mozdzku","n":"żż. górne móżdżku","s":"469","i":"Uchodzą do zatoki prostej."}]},{"id":"z-wypustowa-potyliczna","n":"ż. wypustowa potyliczna","la":"v. emissaria occipitalis","zesp":["z-potyliczna"],"s":"464","i":"Przez otwór przy guzowatości potylicznej zewnętrznej; łączy zatokę poprzeczną lub spływ zatok z ż. potyliczną."}]},{"id":"z-potyliczna-srodkoscia","n":"ż. potyliczna śródkościa","la":"v. diploica occipitalis","s":"464","i":"W tylnej części czaszki; przez ż. wypustową potyliczną do ż. potylicznej oraz do zatoki poprzecznej."},{"id":"z-skroniowa-tylna-srodkoscia","n":"ż. skroniowa tylna śródkościa","la":"v. diploica temporalis posterior","s":"464","i":"W kości ciemieniowej i łusce skroniowej; przez ż. wypustową sutkową i do zatoki poprzecznej."}]},{"id":"z-zatoka-skalista-gorna","n":"zatoka skalista górna","la":"sinus petrosus superior","zesp":["z-zatoka-jamista"],"s":"472","i":"Tylny górny odpływ zatoki jamistej; wzdłuż górnej krawędzi części skalistej w przyczepie namiotu; do początku zatoki esowatej. Łączy grupę dolną zatok z górną."},{"id":"z-wypustowa-sutkowa","n":"ż. wypustowa sutkowa","la":"v. emissaria mastoidea","zesp":["z-uszna-tylna"],"s":"464, 470","i":"Z zatoki esowatej przez otwór sutkowy do ż. potylicznej lub usznej tylnej."},{"id":"z-wypustowa-klykciowa","n":"ż. wypustowa kłykciowa","la":"v. emissaria condyloidea","zesp":["z-sploty-kregowe-zewnetrzne"],"s":"464, 470","i":"W kanale kłykciowym; łączy zatokę esowatą ze splotem żylnym kręgowym zewnętrznym, czasem z ż. kręgową."}]},{"id":"z-zatoka-potyliczna","n":"zatoka potyliczna","la":"sinus occipitalis","zesp":["z-splyw-zatok","z-sploty-kregowe-wewnetrzne"],"s":"470","i":"Mała; w umocowanym brzegu sierpa móżdżku od spływu zatok ku otworowi wielkiemu; zatoki brzeżne obejmują otwór wielki i uchodzą do opuszki górnej. Łączy się ze splotem podstawnym i splotami kręgowymi."},{"id":"z-zatoka-skalista-dolna","n":"zatoka skalista dolna","la":"sinus petrosus inferior","w":1,"s":"473","i":"Większa od górnej; dolny odpływ zatoki jamistej; w bruździe zatoki skalistej dolnej do otworu szyjnego; uchodzi tuż poniżej opuszki górnej.","c":[{"id":"z-zatoka-jamista","n":"zatoka jamista","la":"sinus cavernosus","w":1,"s":"471–473","i":"Parzysta; po bokach siodła tureckiego od szczeliny oczodołowej górnej do szczytu części skalistej; gąbczasta. W świetle t. szyjna wewnętrzna i n. odwodzący, w ścianie bocznej nn. okoruchowy, bloczkowy, oczny. Punkt zbiorczy grupy dolnej.","c":[{"id":"z-zatoki-miedzyjamiste","n":"zatoki międzyjamiste","la":"sinus intercavernosi","s":"472","i":"Przednia i tylna; łączą obie zatoki jamiste – pierścień żylny wokół przysadki."},{"id":"z-zatoka-klinowo-ciemieniowa","n":"zatoka klinowo-ciemieniowa","la":"sinus sphenoparietalis","s":"472","i":"Parzysta; od kąta klinowego kości ciemieniowej wzdłuż brzegu skrzydła mniejszego; do zatoki jamistej pod wyrostkiem pochyłym przednim.","c":[{"id":"z-srodkowa-powierzchowna-mozgu","n":"ż. środkowa powierzchowna mózgu","s":"472","i":"Często uchodzi do zatoki klinowo-ciemieniowej."},{"id":"z-skroniowa-przednia-srodkoscia","n":"ż. skroniowa przednia śródkościa","la":"v. diploica temporalis anterior","s":"464","i":"W łusce czołowej i kości ciemieniowej; do ż. skroniowej głębokiej i zatoki klinowo-ciemieniowej."}]},{"id":"z-oczna-gorna","n":"ż. oczna górna","la":"v. ophthalmica superior","s":"473–474","i":"Silniejszy pień oczodołu, w przybliżeniu odpowiada t. ocznej. Od przyśrodkowego kąta oczodołu ku tyłowi; od góry krzyżuje n. wzrokowy; przez szczelinę oczodołową górną do zatoki jamistej. Bez zastawek.","c":[{"id":"z-nosowo-czolowa","n":"ż. nosowo-czołowa","la":"v. nasofrontalis","zesp":["z-katowa"],"s":"473","i":"Początek ż. ocznej górnej nad więzadłem powiekowym górnym; przez otwór lub wcięcie czołowe; zespala się z ż. kątową."},{"id":"z-sitowe","n":"żż. sitowe","la":"vv. ethmoidales","s":"473","i":"Przednia i tylna; odpowiadają tętnicom tejże nazwy."},{"id":"z-lzowa","n":"ż. łzowa","la":"v. lacrimalis","s":"473","i":"Odpowiada t. łzowej."},{"id":"z-oczna--gg-miesniowe","n":"gg. mięśniowe","la":"rr. musculares","s":"473, 474","i":"Odpowiadają tętnicom."}]},{"id":"z-oczna-dolna","n":"ż. oczna dolna","la":"v. ophthalmica inferior","zesp":["z-splot-skrzydlowy"],"s":"473, 474","i":"Słabsza; z sieci przedniej części dna oczodołu. Gałąź górna przez szczelinę oczodołową górną do zatoki jamistej, dolna przez szczelinę oczodołową dolną do splotu skrzydłowego."},{"id":"z-srodkowa-siatkowki","n":"ż. środkowa siatkówki","la":"v. centralis retinae","s":"474","i":"Wychodzi z n. wzrokowego; przeważnie samodzielnie do zatoki jamistej."},{"id":"z-splot-otworu-owalnego","n":"splot żylny otworu owalnego","la":"plexus venosus foraminis ovalis","zesp":["z-splot-skrzydlowy"],"s":"464","i":"Łączy zatokę jamistą ze splotem skrzydłowym."},{"id":"z-splot-t-szyjnej","n":"splot żylny t. szyjnej wewnętrznej","la":"plexus venosus caroticus internus","zesp":["z-splot-skrzydlowy"],"s":"464","i":"Oplata t. szyjną wewnętrzną w kanale tętnicy szyjnej; łączy zatokę jamistą ze splotem skrzydłowym."}]},{"id":"z-splot-podstawny","n":"splot podstawny","la":"plexus basilaris","zesp":["z-sploty-kregowe-wewnetrzne"],"s":"473","i":"Nieparzysty, na stoku; łączy zatoki jamiste i skaliste dolne ze splotami kręgowymi wewnętrznymi przy otworze wielkim."},{"id":"z-blednika","n":"żż. błędnika","la":"vv. labyrinthi","s":"473","i":"2–3; z ucha wewnętrznego przez przewód słuchowy wewnętrzny; przeważnie do zatoki skalistej dolnej."}]}]},{"id":"z-splot-kanalu-podjezykowego","n":"splot żylny kanału n. podjęzykowego","la":"plexus venosus canalis hypoglossi","s":"464, 485","i":"W kanale n. podjęzykowego; łączy zatokę potyliczną i splot kręgowy wewnętrzny z opuszką górną."},{"id":"z-kanalika-slimaka","n":"ż. kanalika ślimaka","la":"v. canaliculi cochleae","s":"485","i":"Ze ślimaka przez kanalik ślimaka do opuszki górnej."},{"id":"z-twarzowa","n":"ż. twarzowa","la":"v. facialis","w":1,"s":"476–479","i":"Zaczyna się jako ż. kątowa w przyśrodkowym kącie oka; prostolinijniej niż tętnica i ku tyłowi od niej. Przy kącie żuchwy przyjmuje ż. zażuchwową; na wysokości kości gnykowej do ż. szyjnej wewnętrznej, często wspólnym pniem z ż. językową i tarczową górną.","c":[{"id":"z-katowa","n":"ż. kątowa","la":"v. angularis","u":"dalej","zesp":["z-nosowo-czolowa"],"s":"476, 477","i":"Początkowy odcinek ż. twarzowej, z połączenia ż. nadbloczkowej i nadoczodołowej; zespala się z ż. nosowo-czołową (droga zakażeń z twarzy do zatoki jamistej).","c":[{"id":"z-nadbloczkowa","n":"ż. nadbloczkowa","la":"v. supratrochlearis","s":"477","i":"Z sieci przedniej części sklepienia czaszki; często pojedyncza."},{"id":"z-nadoczodolowa","n":"ż. nadoczodołowa","la":"v. supraorbitalis","s":"477, 478","i":"Pod m. okrężnym oka nad brzegiem nadoczodołowym; zespala się z ż. skroniową powierzchowną."}]},{"id":"z-powiekowe","n":"żż. powiekowe","la":"vv. palpebrales","s":"478","i":"Górne i dolne; górna do ż. kątowej, dolna do ż. twarzowej."},{"id":"z-nosowe-zewnetrzne","n":"żż. nosowe zewnętrzne","la":"vv. nasales externae","s":"478","i":"3–4 z bocznej powierzchni nosa."},{"id":"z-wargowe","n":"żż. wargowe","la":"vv. labiales","s":"478","i":"Górna i dolna, ze splotu żylnego wargi."},{"id":"z-gleboka-twarzy","n":"ż. głęboka twarzy","la":"v. faciei profunda","zesp":["z-splot-skrzydlowy"],"s":"476, 478","i":"Silna, na m. policzkowym; łączy ż. twarzową z ż. zażuchwową i splotem skrzydłowym."},{"id":"z-twarzowa--gg-przyusznicze","n":"gg. przyusznicze","la":"rr. parotidei","s":"478","i":"Do pnia ż. twarzowej poniżej kąta ust."},{"id":"z-podbrodkowa","n":"ż. podbródkowa","la":"v. submentalis","s":"478","i":"Ze ślinianki podjęzykowej i podżuchwowej; do ż. twarzowej na dolnym brzegu żuchwy."},{"id":"z-podniebienna-zewnetrzna","n":"ż. podniebienna zewnętrzna","la":"v. palatina externa","s":"478","i":"Z podniebienia miękkiego ku migdałkowi."},{"id":"z-zazuchwowa","n":"ż. zażuchwowa","la":"v. retromandibularis","w":1,"zesp":["z-szyjna-zewnetrzna"],"s":"478","i":"Z ż. skroniowej powierzchownej i środkowej przed małżowiną; w przyusznicy za gałęzią żuchwy, bocznie od t. szyjnej zewnętrznej; pod kątem żuchwy do ż. twarzowej. Oddaje korzeń przedni ż. szyjnej zewnętrznej.","c":[{"id":"z-skroniowe-powierzchowne","n":"żż. skroniowe powierzchowne","la":"vv. temporales superficiales","s":"478","i":"Z sieci sklepienia; na powięzi skroniowej przed małżowiną; jeden pień od tyłu towarzyszy t. skroniowej powierzchownej."},{"id":"z-skroniowa-srodkowa","n":"ż. skroniowa środkowa","la":"v. temporalis media","s":"478","i":"Poprzecznie w m. skroniowym, nie towarzyszy tętnicy; przebija powięź nad nasadą łuku jarzmowego."},{"id":"z-poprzeczna-twarzy","n":"ż. poprzeczna twarzy","la":"v. transversa faciei","s":"478","i":"Odpowiada tętnicy; często podwójna."},{"id":"z-stawowe-zuchwy","n":"żż. stawowe żuchwy","la":"vv. articulares mandibulae","s":"478","i":"Ze splotu wokół stawu skroniowo-żuchwowego; przyjmują żż. bębenkowe."},{"id":"z-rylcowo-sutkowa","n":"ż. rylcowo-sutkowa","la":"v. stylomastoidea","s":"478","i":"Z otworu rylcowo-sutkowego; odpowiada tętnicy."},{"id":"z-przeduszne","n":"żż. przeduszne","la":"vv. preauriculares","s":"478","i":"Z przedniej powierzchni małżowiny."},{"id":"z-przyusznicze","n":"żż. przyusznicze","la":"vv. parotideae","s":"479","i":"Z miąższu przyusznicy."},{"id":"z-szczekowe","n":"żż. szczękowe","la":"vv. maxillares","s":"479, 481","i":"Z t. szczękową na stronie przyśrodkowej wyrostka kłykciowego; odpływ splotu skrzydłowego.","c":[{"id":"z-splot-skrzydlowy","n":"splot skrzydłowy","la":"plexus pterygoideus","s":"481","i":"Od dołu skrzydłowo-podniebiennego do szyjki żuchwy, między m. skroniowym a skrzydłowym bocznym. Ruchy żuchwy działają jak pompa. Odpływ: żż. szczękowe i ż. głęboka twarzy.","c":[{"id":"z-klinowo-podniebienna","n":"ż. klinowo-podniebienna","la":"v. sphenopalatina","s":"481","i":"Z jamy nosowej przez otwór klinowo-podniebienny."},{"id":"z-oponowe-srodkowe","n":"żż. oponowe środkowe","la":"vv. meningeae mediae","s":"465, 481","i":"Podwójne, z t. oponową środkową; przez otwór kolcowy do splotu skrzydłowego."},{"id":"z-skroniowe-glebokie","n":"żż. skroniowe głębokie","la":"vv. temporales profundae","zesp":["z-skroniowa-srodkowa"],"s":"481","i":"Zespalają się z ż. skroniową środkową."},{"id":"z-zebodolowe-gorne","n":"żż. zębodołowe górne","la":"vv. alveolares superiores","s":"481","i":"Odpowiadają tętnicom."},{"id":"z-zwaczowe","n":"żż. żwaczowe","la":"vv. massetericae","s":"481","i":"Odpowiadają tętnicy."},{"id":"z-zebodolowa-dolna","n":"ż. zębodołowa dolna","la":"v. alveolaris inferior","s":"481","i":"Odpowiada tętnicy."}]}]}]}]},{"id":"z-gardlowe","n":"żż. gardłowe","la":"vv. pharyngeae","s":"485","i":"Ze splotu gardłowego na tylnej i bocznych ścianach gardła; na wysokości kości gnykowej do ż. szyjnej wewnętrznej. Bez zastawek.","c":[{"id":"z-kanalu-skrzydlowego","n":"ż. kanału skrzydłowego","la":"v. canalis pterygoidei","s":"485","i":"Do splotu gardłowego."},{"id":"z-gardlowe--oponowe","n":"żż. oponowe","la":"vv. meningeae","s":"485","i":"Odpowiadają t. oponowej tylnej; do splotu gardłowego."}]},{"id":"z-jezykowa","n":"ż. językowa","la":"v. lingualis","s":"485, 486","i":"Krótki pień krzyżuje od przodu t. szyjną zewnętrzną; przeważnie wspólnym pniem z ż. twarzową lub tarczową górną na wysokości rogu większego kości gnykowej. Zastawki.","c":[{"id":"z-gleboka-jezyka","n":"ż. głęboka języka","la":"v. profunda linguae","s":"485","i":"Podwójnie towarzyszy t. językowej i t. głębokiej języka, na przyśrodkowej powierzchni m. gnykowo-językowego."},{"id":"z-grzbietowe-jezyka","n":"żż. grzbietowe języka","la":"vv. dorsales linguae","s":"485","i":"Z sieci podśluzowej nasady języka."},{"id":"z-towarzyszaca-n-podjezykowemu","n":"ż. towarzysząca nerwowi podjęzykowemu","la":"v. comitans n. hypoglossi","s":"485","i":"Najsilniejszy dopływ; bocznie od m. gnykowo-językowego wzdłuż dolnego brzegu n. podjęzykowego.","c":[{"id":"z-podjezykowa","n":"ż. podjęzykowa","la":"v. sublingualis","u":"dalej","s":"485","i":"Zaczyna się na wierzchołku języka; prześwieca obok wędzidełka."}]}]},{"id":"z-tarczowe-gorne","n":"żż. tarczowe górne","la":"vv. thyroideae superiores","s":"486","i":"Z górnego bieguna płata bocznego tarczycy prawie poprzecznie do ż. szyjnej wewnętrznej; dwie żyły towarzyszące t. tarczowej górnej.","c":[{"id":"z-krtaniowa-gorna","n":"ż. krtaniowa górna","la":"v. laryngea superior","s":"486","i":"Z krtani przez błonę tarczowo-gnykową."},{"id":"z-mostkowo-obojczykowo-sutkowe","n":"żż. mostkowo-obojczykowo-sutkowe","s":"486","i":"Towarzyszą gałęzi tętniczej tejże nazwy."}]},{"id":"z-tarczowa-srodkowa","n":"ż. tarczowa środkowa","la":"v. thyroidea media","s":"486","i":"Dolna z żż. tarczowych górnych; samodzielnie nieco niżej do ż. szyjnej wewnętrznej."}]},{"id":"z-podobojczykowa","n":"ż. podobojczykowa","la":"v. subclavia","u":"bok","r":"kg","w":2,"s":"491–493","i":"Przedłużenie ż. pachowej od zewnętrznego brzegu I żebra do kąta żylnego. Przed m. pochyłym przednim (tętnica za nim), bardziej do przodu, przyśrodkowo i nieco niżej od tętnicy; łuk płaski, nie przekracza górnego brzegu obojczyka. Stale zieje; zastawka w ujściu.","c":[{"id":"z-szyjna-zewnetrzna","n":"ż. szyjna zewnętrzna","la":"v. jugularis externa","r":"glowa","w":1,"s":"479–480","i":"Korzeń przedni od ż. zażuchwowej, tylny z ż. potylicznej i usznej tylnej. Linia kąt żuchwy – połowa obojczyka; pod m. szerokim szyi krzyżuje od przodu m. mostkowo-obojczykowo-sutkowy; nad obojczykiem przebija powięź. Do ż. podobojczykowej, często do ż. szyjnej wewnętrznej lub ramienno-głowowej. 2 pary zastawek.","c":[{"id":"z-uszna-tylna","n":"ż. uszna tylna","la":"v. auricularis posterior","s":"480","i":"Ze splotu sklepienia; za małżowiną z tętnicą; z ż. potyliczną tworzy korzeń tylny ż. szyjnej zewnętrznej."},{"id":"z-potyliczna","n":"ż. potyliczna","la":"v. occipitalis","zesp":["z-kregowa"],"s":"480, 484","i":"Ze splotu sklepienia na łusce potylicznej; podwójnie z t. potyliczną; częściowo do ż. szyjnej zewnętrznej, częściowo do wewnętrznej. Zespala się z ż. kręgową i splotem kręgowym zewnętrznym tylnym."},{"id":"z-nadlopatkowa","n":"ż. nadłopatkowa","la":"v. suprascapularis","s":"480","i":"Przeważnie podwójna z tętnicą; przy wcięciu łopatki jeden pień; do końca ż. szyjnej zewnętrznej, ż. podobojczykowej lub ramienno-głowowej."},{"id":"z-poprzeczne-szyi","n":"żż. poprzeczne szyi","la":"vv. transversae colli","s":"480","i":"Towarzyszą tętnicy; czasem wspólnym pniem z ż. nadłopatkową."},{"id":"z-szyjna-przednia","n":"ż. szyjna przednia","la":"v. jugularis anterior","s":"480","i":"Z żył skórnych okolicy podbródkowej; wzdłuż przedniego brzegu m. mostkowo-obojczykowo-sutkowego; odcinek końcowy skręca bocznie pod ten mięsień; do ż. szyjnej zewnętrznej lub podobojczykowej.","c":[{"id":"z-luk-zylny-szyi","n":"łuk żylny szyi","la":"arcus venosus juguli","typ":"luk","s":"480","i":"Silne poprzeczne zespolenie obu żż. szyjnych przednich 1–3 cm nad mostkiem, w przestrzeni nadmostkowej."}]}]},{"id":"z-pachowa","n":"ż. pachowa","la":"v. axillaris","u":"dalej","w":1,"s":"491","i":"Od dolnego brzegu ścięgna m. piersiowego większego do I żebra; zwykle pojedyncza, średnica ok. 1 cm (większa niż tętnicy); przyśrodkowo i do przodu od tętnicy. Stale zieje.","c":[{"id":"z-odpromieniowa","n":"ż. odpromieniowa","la":"v. cephalica","w":1,"s":"496–497","i":"Z łuku żylnego grzbietowego śródręcza i ż. odpromieniowej kciuka; przez tabakierkę anatomiczną na przednią stronę przedramienia. Na ramieniu w bruździe bocznej m. dwugłowego, wyżej w bruździe naramienno-piersiowej; przez powięź obojczykowo-piersiową do ż. pachowej 2,5–3 cm poniżej obojczyka.","c":[{"id":"z-odpromieniowa-dodatkowa","n":"ż. odpromieniowa dodatkowa","la":"v. cephalica accessoria","s":"496","i":"Po stronie promieniowej przedramienia; w okolicy łokcia do ż. odpromieniowej."},{"id":"z-piersiowo-barkowa","n":"ż. piersiowo-barkowa","la":"v. thoracoacromialis","s":"491, 497","i":"Wpada do łuku ż. odpromieniowej przy jej ujściu."},{"id":"z-posrodkowa-odpromieniowa","n":"ż. pośrodkowa odpromieniowa","la":"v. mediana cephalica","zesp":["z-posrodkowa-przedramienia"],"s":"498, 499","i":"Boczne, słabsze ramię ż. pośrodkowej przedramienia (typ M)."},{"id":"z-odpromieniowa-kciuka","n":"ż. odpromieniowa kciuka","la":"v. cephalica pollicis","u":"dalej","s":"495","i":"Wzdłuż brzegu promieniowego kciuka; z łukiem żylnym grzbietowym śródręcza daje początek ż. odpromieniowej."},{"id":"z-luk-grzbietowy-srodrecza","n":"łuk żylny grzbietowy śródręcza","la":"arcus venosus metacarpi dorsalis","typ":"luk","zesp":["z-odlokciowa-palca-malego"],"s":"494, 495","i":"Wypukły ku palcom, na poziomie górnej połowy kości śródręcza; łączy żyły brzeżne ręki.","c":[{"id":"z-grzbietowe-srodrecza","n":"żż. grzbietowe śródręcza","la":"vv. metacarpeae dorsales","s":"494","i":"Zwykle 4, z połączenia łuków grzbietowych palców; przyjmują żż. międzygłowowe.","c":[{"id":"z-miedzyglowowe-reki","n":"żż. międzygłowowe","la":"vv. intercapitales","s":"494","i":"Z sieci dłoniowej palców na grzbiet."}]}]}]},{"id":"z-piersiowa-boczna","n":"ż. piersiowa boczna","la":"v. thoracica lateralis","s":"491","i":"Przyjmuje krew ze splotu żylnego otoczki brodawki sutkowej, a przez żż. piersiowo-nabrzuszne ze skóry brzucha.","c":[{"id":"z-splot-otoczki","n":"splot żylny otoczki brodawki sutkowej","la":"plexus venosus areolaris","s":"491, 504","i":"Wieniec żylny dokoła brodawki sutkowej."},{"id":"z-piersiowo-nabrzuszne","n":"żż. piersiowo-nabrzuszne","la":"vv. thoracoepigastricae","zesp":["z-nabrzuszna-powierzchowna"],"s":"504, 545","i":"Powierzchownie wzdłuż przednio-bocznej ściany tułowia od pachy do rozworu odpiszczelowego; zespolenie żył głównych.","c":[{"id":"z-zebrowo-pachowe","n":"żż. żebrowo-pachowe","la":"vv. costoaxillares","zesp":["z-miedzyzebrowe-tylne"],"s":"491, 507","i":"W górnych 6–7 przestrzeniach; łączą żż. międzyżebrowe tylne z dopływami ż. pachowej."}]}]},{"id":"z-ramienne","n":"żż. ramienne","la":"vv. comitantes a. brachialis","u":"dalej","w":1,"s":"490–491","i":"Żyły towarzyszące t. ramiennej, po jej stronie bocznej i przyśrodkowej; łączą się w ż. pachową na dolnym brzegu m. piersiowego większego albo już w połowie ramienia (ż. ramienna wspólna).","c":[{"id":"z-odlokciowa","n":"ż. odłokciowa","la":"v. basilica","w":1,"s":"497–498","i":"Grubsza (5–6 mm); z łuku grzbietowego śródręcza i ż. odłokciowej palca małego. Na przedramieniu wzdłuż zginacza łokciowego nadgarstka, na ramieniu w bruździe przyśrodkowej m. dwugłowego; w połowie ramienia przebija powięź i uchodzi do jednej z żż. ramiennych.","c":[{"id":"z-posrodkowa-lokcia","n":"ż. pośrodkowa łokcia","la":"v. mediana cubiti","zesp":["z-odpromieniowa"],"s":"496, 500","i":"Najobszerniejsza żyła zgięcia łokciowego; skośnie łączy ż. odpromieniową z odłokciową; przed t. ramienną, oddzielona rozcięgnem m. dwugłowego. Wybierana do pobierania krwi.","c":[{"id":"z-posrodkowa-przedramienia","n":"ż. pośrodkowa przedramienia","la":"v. mediana antebrachii","s":"498","i":"Z sieci dłoni; pośrodku przedniej powierzchni przedramienia wzdłuż m. dłoniowego długiego; w łokciu dzieli się na ż. pośrodkową odłokciową i odpromieniową."},{"id":"z-posrodkowa-gleboka-lokcia","n":"ż. pośrodkowa głęboka łokcia","la":"v. mediana cubiti profunda","zesp":["z-ramienne"],"s":"499","i":"Przez otwór w powięzi łączy żyły pośrodkowe z żyłami głębokimi; bez zastawek."}]},{"id":"z-posrodkowa-odlokciowa","n":"ż. pośrodkowa odłokciowa","la":"v. mediana basilica","zesp":["z-posrodkowa-przedramienia"],"s":"498, 499","i":"Przyśrodkowe ramię ż. pośrodkowej przedramienia (typ M); uchodzi do ż. odłokciowej. Przeważnie to ona przez otwór w powięzi łączy się z żyłami głębokimi (ż. pośrodkowa głęboka łokcia)."},{"id":"z-odlokciowa-tylna-przedramienia","n":"ż. odłokciowa tylna przedramienia","la":"v. basilica antebrachii posterior","s":"498","i":"Na tylnej stronie przedramienia wzdłuż brzegu łokciowego."},{"id":"z-odlokciowa-palca-malego","n":"ż. odłokciowa palca małego","la":"v. salvatella","u":"dalej","s":"495","i":"Z łuku grzbietowego palca V wzdłuż brzegu łokciowego ręki; z łukiem grzbietowym śródręcza daje początek ż. odłokciowej."}]},{"id":"z-gleboka-ramienia","n":"ż. głęboka ramienia","la":"v. profunda brachii","s":"491","i":"Dopływ żż. ramiennych."},{"id":"z-poboczne-lokciowe","n":"żż. poboczne łokciowe","la":"vv. collaterales ulnares","s":"491","i":"Dopływ żż. ramiennych."},{"id":"z-promieniowe","n":"żż. promieniowe","la":"vv. comitantes a. radialis","s":"490","i":"Podwójne, z poprzecznymi zespoleniami; położenie jak tętnicy; w zgięciu łokciowym z żż. łokciowymi tworzą żż. ramienne.","c":[{"id":"z-luk-dloniowy-gleboki","n":"łuk żylny dłoniowy głęboki","la":"arcus venosus palmaris profundus","typ":"luk","u":"dalej","s":"490","i":"Podwójny, towarzyszy łukowi tętniczemu; łączy żż. promieniowe z łokciowymi.","c":[{"id":"z-dloniowe-srodrecza","n":"żż. dłoniowe śródręcza","la":"vv. metacarpeae palmares","s":"490","i":"Z zespoleń międzypalcowych u nasady palców."},{"id":"z-przeszywajace-reki","n":"żż. przeszywające","la":"vv. perforantes","s":"490","i":"Łączą żyły głębokie dłoni z głębokimi i powierzchownymi żyłami grzbietu ręki."}]}]},{"id":"z-lokciowe","n":"żż. łokciowe","la":"vv. comitantes a. ulnaris","s":"490","i":"Podwójne, z t. łokciową; przyjmują żż. międzykostne.","c":[{"id":"z-luk-dloniowy-powierzchowny","n":"łuk żylny dłoniowy powierzchowny","la":"arcus venosus palmaris superficialis","typ":"luk","u":"dalej","s":"490","i":"Podwójny, z łukiem tętniczym; łączy żż. łokciowe z promieniowymi.","c":[{"id":"z-dloniowe-palcow","n":"żż. dłoniowe palców","la":"vv. digitales palmares","s":"490","i":"Z bliższych członków palców."}]},{"id":"z-miedzykostne","n":"żż. międzykostne","s":"490","i":"Uchodzą do spływu żż. łokciowych i promieniowych w zgięciu łokciowym."}]}]}]}]},{"id":"z-rg--szyjne","n":"dopływy szyjne","typ":"grupa","d":"4","r":"glowa","s":"481, 503","i":"Dopływy szyjne ż. ramienno-głowowej.","c":[{"id":"z-kregowa","n":"ż. kręgowa","la":"v. vertebralis","s":"481–482","i":"Ze splotu żylnego podpotylicznego; podwójnie z t. kręgową, poniżej C6 jeden pień; samotnie przez otwór wyrostka poprzecznego C7; często z ż. szyjną głęboką do ż. ramienno-głowowej. Zastawki tylko w ujściu.","c":[{"id":"z-splot-podpotyliczny","n":"splot żylny podpotyliczny","la":"plexus venosus suboccipitalis","u":"dalej","s":"481, 482","i":"W trójkącie podpotylicznym; początek ż. kręgowej i szyjnej głębokiej."},{"id":"z-kregowa--gg-rdzeniowe","n":"gg. rdzeniowe","la":"rr. spinales","s":"482","i":"Przez otwory międzykręgowe ze splotów żylnych wewnętrznych."},{"id":"z-kregowa--gg-miesniowe","n":"gg. mięśniowe","la":"rr. musculares","s":"482","i":"Z mięśni karku; zespalają się ze splotem kręgowym zewnętrznym tylnym."},{"id":"z-kregowa-przednia","n":"ż. kręgowa przednia","la":"v. vertebralis anterior","s":"482","i":"Ze splotu wokół wyrostków poprzecznych górnych kręgów szyjnych; z t. szyjną wstępującą do dolnej części ż. kręgowej."}]},{"id":"z-szyjna-gleboka","n":"ż. szyjna głęboka","la":"v. cervicalis profunda","s":"482","i":"Ze splotu podpotylicznego; między mm. półkolcowymi z tętnicą; pod wyrostkiem poprzecznym C7 łączy się z ż. kręgową. Para zastawek w ujściu."},{"id":"z-tarczowa-dolna","n":"ż. tarczowa dolna","la":"v. thyroidea inferior","s":"486, 487","i":"Pojedyncza, nie towarzyszy tętnicy; ze splotu tarczowego nieparzystego; lewa do ż. ramienno-głowowej lewej, prawa do kąta połączenia żż. ramienno-głowowych.","c":[{"id":"z-splot-tarczowy","n":"splot tarczowy nieparzysty","la":"plexus thyroideus impar","u":"dalej","s":"486, 487","i":"Na tarczycy i przedniej powierzchni tchawicy; przyjmuje żż. tchawicze i przełykowe."}]},{"id":"z-tarczowe-najnizsze","n":"żż. tarczowe najniższe","la":"vv. thyroideae imae","s":"487","i":"2–3, ze splotu tarczowego nieparzystego do ż. ramienno-głowowej lewej."}]},{"id":"z-rg--piersiowe","n":"dopływy z klatki piersiowej","typ":"grupa","d":"4 + drobne","r":"klatka","s":"503","i":"Dopływy ż. ramienno-głowowej z klatki piersiowej.","c":[{"id":"z-piersiowe-wewnetrzne","n":"żż. piersiowe wewnętrzne","la":"vv. thoracicae internae","s":"503–504","i":"Z połączenia żż. mięśniowo-przeponowych i nabrzusznych górnych; w obrębie m. poprzecznego klatki podwójne, wyżej jeden pień przyśrodkowo od tętnicy. Łączą krążenie żylne brzucha z klatką piersiową.","c":[{"id":"z-nabrzuszne-gorne","n":"żż. nabrzuszne górne","la":"vv. epigastricae superiores","zesp":["z-nabrzuszna-dolna","z-przypepkowe"],"s":"503, 533, 545","i":"W pochewce m. prostego brzucha; łączą się z ż. nabrzuszną dolną."},{"id":"z-miesniowo-przeponowe","n":"żż. mięśniowo-przeponowe","la":"vv. musculophrenicae","s":"503, 504","i":"Przyjmują część żż. międzyżebrowych przednich."},{"id":"z-miedzyzebrowe-przednie","n":"żż. międzyżebrowe przednie","la":"vv. intercostales anteriores","zesp":["z-miedzyzebrowe-tylne"],"s":"504","i":"9 (10), z tętnicami; zastawki ujściowe."},{"id":"z-piersiowe-wewn--gg-przeszywajace","n":"gg. przeszywające","la":"rami perforantes","s":"504","i":"Z sieci żylnych na powierzchni mostka i skóry."},{"id":"z-piersiowe-wewn--gg-mostkowe","n":"gg. mostkowe","la":"rami sternales","s":"504","i":"Z sieci żylnych obu powierzchni mostka."}]},{"id":"z-osierdziowo-przeponowe","n":"żż. osierdziowo-przeponowe","la":"vv. pericardiacophrenicae","zesp":["z-przeponowe-dolne"],"s":"503, 545","i":"Podwójnie z tętnicą; z górnej powierzchni przepony i osierdzia; zastawki."},{"id":"z-miedzyzebrowa-gorna-lewa","n":"ż. międzyżebrowa górna lewa","la":"v. intercostalis superior sinistra","zesp":["z-nieparzysta-krotka-dodatkowa"],"s":"504, 508","i":"Z 3 (4) górnych przestrzeni; krzyżuje od przodu łuk aorty, początek t. podobojczykowej i szyjnej wspólnej lewej; do ż. ramienno-głowowej lewej."},{"id":"z-grasicze","n":"żż. grasicze","la":"vv. thymicae","s":"503","i":"Drobne gałęzie z narządów śródpiersia."},{"id":"z-rg--osierdziowe","n":"żż. osierdziowe","la":"vv. pericardiacae","s":"503","i":"Drobne gałęzie z narządów śródpiersia."},{"id":"z-rg--srodpiersiowe","n":"żż. śródpiersiowe","la":"vv. mediastinales","s":"503","i":"Drobne gałęzie z narządów śródpiersia."},{"id":"z-rg--oskrzelowe","n":"żż. oskrzelowe","la":"vv. bronchiales","s":"503","i":"Drobne gałęzie z narządów śródpiersia."},{"id":"z-tchawicze","n":"żż. tchawicze","la":"vv. tracheales","s":"503","i":"Drobne gałęzie z narządów śródpiersia."},{"id":"z-rg--przelykowe","n":"żż. przełykowe","la":"vv. oesophageae","s":"503","i":"Drobne gałęzie z narządów śródpiersia."}]}]},{"id":"z-nieparzysta","n":"ż. nieparzysta","la":"v. azygos","w":1,"s":"506–509","i":"Po prawej stronie trzonów kręgów piersiowych, bez tętnicy towarzyszącej. Korzeń zewnętrzny – ż. lędźwiowa wstępująca prawa; przez odnogę prawą przepony. Na wysokości Th4–Th5 łukiem nad korzeniem płuca prawego do tylnego obwodu ż. głównej górnej tuż powyżej osierdzia. Długość 20–25 cm.","c":[{"id":"z-ledzwiowa-wstepujaca-prawa","n":"ż. lędźwiowa wstępująca prawa","la":"v. lumbalis ascendens dextra","u":"dalej","zesp":["z-ledzwiowe"],"s":"506, 530, 545","i":"Podłużne zespolenie żż. lędźwiowych przed wyrostkami żebrowymi, za m. lędźwiowo-udowym; u dołu z ż. biodrowo-lędźwiową lub biodrową wspólną. Łańcuch zespoleniowy ż. głównej dolnej z górną."},{"id":"z-miedzyzebrowe-tylne","n":"żż. międzyżebrowe tylne prawe","la":"vv. intercostales posteriores","s":"507","i":"Zwykle 8 (IV–XI); w bruździe żebra najwyżej żyła, niżej tętnica, najniżej nerw. Zastawki ujściowe.","c":[{"id":"z-miedzyzebrowe-tylne--gg-grzbietowe","n":"gg. grzbietowe","la":"rami dorsales","s":"507","i":"Silne; z mięśni i skóry grzbietu, przy trzonach kręgów.","c":[{"id":"z-gg-rdzeniowe","n":"gg. rdzeniowe","la":"rami spinales","u":"dalej","s":"507, 512","i":"Segmentalne; przedłużenie żż. międzykręgowych.","c":[{"id":"z-miedzykregowe","n":"żż. międzykręgowe","la":"vv. intervertebrales","u":"dalej","s":"512","i":"W otworach międzykręgowych przy nerwach rdzeniowych; zastawki.","c":[{"id":"z-sploty-kregowe-wewnetrzne","n":"sploty żylne kręgowe wewnętrzne","la":"plexus venosi vertebrales interni","zesp":["z-splot-podstawny","z-zatoka-potyliczna"],"s":"509, 510, 511","i":"W kanale kręgowym między oponą twardą a okostną; przedni i tylny, po 2 pasma; od otworu wielkiego do kości krzyżowej; pierścienie żylne. Bez zastawek.","c":[{"id":"z-trzonow-kregow","n":"żż. trzonów kręgów","la":"vv. basivertebrales","s":"511, 512","i":"W kanałach istoty gąbczastej trzonów; do splotu wewnętrznego przedniego."},{"id":"z-rdzeniowe","n":"żż. rdzeniowe","la":"vv. spinales","s":"512","i":"Wewnętrzne i zewnętrzne (przednia nieparzysta, tylne parzyste); do żż. międzykręgowych."}]},{"id":"z-sploty-kregowe-zewnetrzne","n":"sploty żylne kręgowe zewnętrzne","la":"plexus venosi vertebrales externi","s":"509, 510","i":"Na powierzchni kręgosłupa; przedni słabszy, tylny silniejszy (zwłaszcza na szyi). Bez zastawek."}]}]}]}]},{"id":"z-podzebrowa","n":"ż. podżebrowa","la":"v. subcostalis","s":"507","i":"Pod XII żebrem, jak żż. międzyżebrowe tylne."},{"id":"z-miedzyzebrowa-gorna-prawa","n":"ż. międzyżebrowa górna prawa","la":"v. intercostalis superior dextra","s":"504, 507","i":"Pieniek z 3 (4) górnych przestrzeni; do ż. nieparzystej lub ramienno-głowowej prawej."},{"id":"z-nieparzysta-krotka","n":"ż. nieparzysta krótka","la":"v. hemiazygos","w":1,"s":"507–508","i":"Po lewej stronie trzonów, równolegle do ż. nieparzystej, oddzielona aortą. Korzeń: ż. lędźwiowa wstępująca lewa, często gałąź ż. nerkowej lewej. Na wysokości Th7–Th10 skręca w prawo za aortą, przełykiem i przewodem piersiowym do ż. nieparzystej.","c":[{"id":"z-ledzwiowa-wstepujaca-lewa","n":"ż. lędźwiowa wstępująca lewa","la":"v. lumbalis ascendens sinistra","u":"dalej","zesp":["z-biodrowo-ledzwiowa"],"s":"507, 530","i":"Jak prawa; przez przeponę przedłuża się w ż. nieparzystą krótką."},{"id":"z-miedzyzebrowe-tylne-lewe","n":"żż. międzyżebrowe tylne lewe","la":"vv. intercostales posteriores sinistrae","s":"508","i":"Kilka dolnych; górne do ż. nieparzystej krótkiej dodatkowej."},{"id":"z-podzebrowa-lewa","n":"ż. podżebrowa lewa","la":"v. subcostalis sinistra","s":"508","i":"Do ż. nieparzystej krótkiej."},{"id":"z-nieparzysta-krotka-dodatkowa","n":"ż. nieparzysta krótka dodatkowa","la":"v. hemiazygos accessoria","s":"507, 508","i":"Z góry na dół po lewej stronie górnych kręgów piersiowych; przyjmuje kilka górnych żż. międzyżebrowych tylnych lewych; do ż. nieparzystej krótkiej albo na wysokości Th7 wprost do nieparzystej."},{"id":"z-nk--przelykowe","n":"żż. przełykowe","la":"vv. oesophageae","s":"508","i":"Dopływy trzewne ż. nieparzystej krótkiej."},{"id":"z-nk--srodpiersiowe","n":"żż. śródpiersiowe","la":"vv. mediastinales","s":"508","i":"Dopływy trzewne ż. nieparzystej krótkiej."}]},{"id":"z-przelykowe","n":"żż. przełykowe","la":"vv. oesophageae","zesp":["z-zoladkowa-lewa"],"s":"507, 544","i":"Dopływy trzewne ż. nieparzystej. U dolnego końca przełyku zespalają się z ż. żołądkową lewą (zespolenie przełykowe; żylaki przełyku)."},{"id":"z-oskrzelowe","n":"żż. oskrzelowe","la":"vv. bronchiales","s":"507","i":"Dopływy trzewne ż. nieparzystej."},{"id":"z-osierdziowe","n":"żż. osierdziowe","la":"vv. pericardiacae","s":"507","i":"Dopływy trzewne ż. nieparzystej."},{"id":"z-srodpiersiowe","n":"żż. śródpiersiowe","la":"vv. mediastinales","s":"507","i":"Dopływy trzewne ż. nieparzystej."}]}]},{"id":"z-glowna-dolna","n":"ż. główna dolna","la":"v. cava inferior","r":"brzuch","w":2,"s":"526–530","i":"Z połączenia obu żż. biodrowych wspólnych przed chrząstką L4/L5, 1–2 cm poniżej podziału aorty. Po prawej stronie aorty brzusznej, w bruździe ż. głównej wątroby, przez otwór ż. głównej w środku ścięgnistym przepony; ok. 2,5 cm w klatce; do tylno-dolnej części przedsionka prawego. Długość 22–25 cm.","c":[{"id":"z-gd--scienne","n":"gałęzie ścienne","typ":"grupa","d":"2","s":"528","i":"Dopływy ścienne ż. głównej dolnej.","c":[{"id":"z-przeponowe-dolne","n":"żż. przeponowe dolne","la":"vv. phrenicae inferiores","s":"528","i":"Po 2 przy tętnicy, z dolnej powierzchni przepony; do przedniego obwodu ż. głównej dolnej tuż przy przeponie. Lewa często do ż. nerkowej lewej lub nadnerczowej lewej."},{"id":"z-ledzwiowe","n":"żż. lędźwiowe","la":"vv. lumbales","s":"528, 530","i":"Zwykle 4 z każdej strony, pojedynczo nad tętnicami; lewe dłuższe, od tyłu krzyżują aortę. Podłużne zespolenia tworzą ż. lędźwiową wstępującą."}]},{"id":"z-gd--trzewne","n":"gałęzie trzewne","typ":"grupa","d":"4","s":"528","i":"Dopływy trzewne ż. głównej dolnej; po lewej nadnerczowa i jądrowa (jajnikowa) uchodzą do ż. nerkowej lewej.","c":[{"id":"z-watrobowe","n":"żż. wątrobowe","la":"vv. hepaticae","w":1,"s":"529","i":"2–3 krótkie, grube pnie (ok. 1 cm) w miąższu wątroby; skośnie do ż. głównej dolnej tuż pod przeponą. Prawa z płata prawego, 1–2 lewe z płata lewego i czworobocznego; drobne żyły płata ogoniastego niżej.","c":[{"id":"z-uklad-wrotny","n":"układ żyły wrotnej","typ":"grupa","d":"krążenie wrotne","s":"536–543","i":"Krew nieparzystych narządów jamy brzusznej przez ż. wrotną, sieć włosowatą wątroby i żż. wątrobowe do ż. głównej dolnej.","c":[{"id":"z-wrotna","n":"ż. wrotna","la":"v. portae","w":1,"s":"536–540","i":"Za szyjką trzustki z połączenia ż. krezkowej górnej ze śledzionową; za częścią górną dwunastnicy; w więzadle wątrobowo-dwunastniczym ku tyłowi od przewodu żółciowego wspólnego i t. wątrobowej; we wnęce wątroby dzieli się na gałąź prawą i lewą. Długość 8–10 cm. Bez zastawek.","c":[{"id":"z-wrotna--poczatkowe","n":"dopływy początkowe","typ":"grupa","d":"3 korzenie","s":"538, 539","i":"Trzy korzenie ż. wrotnej.","c":[{"id":"z-krezkowa-gorna","n":"ż. krezkowa górna","la":"v. mesenterica superior","w":1,"s":"539","i":"Największy korzeń. W krezce wzdłuż prawego obwodu t. krezkowej górnej i nieco do przodu; krzyżuje od przodu część dolną dwunastnicy; pod szyjką trzustki łączy się z ż. śledzionową.","c":[{"id":"z-jelita-czczego-i-kretego","n":"żż. jelita czczego i krętego","la":"vv. jejunales et ilei","s":"539","i":"Towarzyszą tętnicom tejże nazwy."},{"id":"z-kretniczo-okreznicza","n":"ż. krętniczo-okrężnicza","la":"v. ileocolica","s":"539","i":"Towarzyszy tętnicy.","c":[{"id":"z-wyrostka-robaczkowego","n":"ż. wyrostka robaczkowego","la":"v. appendicis vermiformis","s":"539","i":"Gałąź ż. krętniczo-okrężniczej."}]},{"id":"z-okreznicza-prawa","n":"ż. okrężnicza prawa","la":"v. colica dextra","s":"539","i":"Towarzyszy tętnicy."},{"id":"z-okreznicza-srodkowa","n":"ż. okrężnicza środkowa","la":"v. colica media","s":"539","i":"Towarzyszy tętnicy; czasem wspólnym pniem z ż. żołądkowo-sieciową prawą."},{"id":"z-zoladkowo-sieciowa-prawa","n":"ż. żołądkowo-sieciowa prawa","la":"v. gastroepiploica dextra","zesp":["z-zoladkowo-sieciowa-lewa"],"s":"539","i":"Z ż. żołądkowo-sieciową lewą tworzy łuk żylny krzywizny większej.","c":[{"id":"z-tdg-przednia","n":"ż. trzustkowo-dwunastnicza górna przednia","la":"v. pancreaticoduodenalis superior anterior","zesp":["z-trzustkowo-dwunastnicza-dolna"],"s":"539, 543","i":"Przed głową trzustki, między nią a dwunastnicą."}]},{"id":"z-trzustkowo-dwunastnicza-dolna","n":"ż. trzustkowo-dwunastnicza dolna","la":"v. pancreaticoduodenalis inferior","zesp":["z-tdg-przednia","z-tdg-tylna"],"s":"539","i":"Z gałęzi przedniej i tylnej; zespolenia jak tętnicze."},{"id":"z-km-g--trzustkowe","n":"żż. trzustkowe","la":"vv. pancreaticae","s":"539","i":"Drobne dopływy ż. krezkowej górnej."}]},{"id":"z-sledzionowa","n":"ż. śledzionowa","la":"v. lienalis","w":1,"s":"539","i":"Z 5–6 żył wnęki śledziony; prawie poziomo, prostolinijniej niż tętnica, za trzustką i poniżej tętnicy; krzyżuje aortę między pniem trzewnym a t. krezkową górną.","c":[{"id":"z-sl--trzustkowe","n":"żż. trzustkowe","la":"vv. pancreaticae","s":"539","i":"Towarzyszą tętnicom."},{"id":"z-zoladkowe-krotkie","n":"żż. żołądkowe krótkie","la":"vv. gastricae breves","s":"539","i":"Towarzyszą tętnicom."},{"id":"z-zoladkowo-sieciowa-lewa","n":"ż. żołądkowo-sieciowa lewa","la":"v. gastroepiploica sinistra","zesp":["z-zoladkowo-sieciowa-prawa"],"s":"539","i":"Zespala się z ż. żołądkowo-sieciową prawą."},{"id":"z-krezkowa-dolna","n":"ż. krezkowa dolna","la":"v. mesenterica inferior","w":1,"s":"540","i":"Najsłabszy korzeń; przedłużenie ż. odbytniczej górnej. Wzdłuż lewego obwodu t. krezkowej dolnej, krzyżuje od przodu ż. biodrową wspólną lewą; zaotrzewnowo prawie pionowo ku górze przy zgięciu dwunastniczo-czczym; za trzustką zwykle do ż. śledzionowej.","c":[{"id":"z-esicze","n":"żż. okrężnicy esowatej","la":"vv. sigmoideae","s":"540","i":"Towarzyszą tętnicom."},{"id":"z-okreznicza-lewa","n":"ż. okrężnicza lewa","la":"v. colica sinistra","s":"540","i":"Towarzyszy tętnicy."},{"id":"z-odbytnicza-gorna","n":"ż. odbytnicza górna","la":"v. rectalis superior","u":"dalej","zesp":["z-odbytnicze-srodkowe","z-odbytnicze-dolne"],"s":"536, 540, 544","i":"Z górnej części splotu odbytniczego; bez zastawek; zespolenie odbytnicze układu wrotnego z żż. głównymi (guzy krwawnicze)."}]}]}]},{"id":"z-wrotna--boczne","n":"gałęzie boczne","typ":"grupa","d":"5","s":"541","i":"Dopływy boczne pnia ż. wrotnej.","c":[{"id":"z-zoladkowa-lewa","n":"ż. żołądkowa lewa","la":"v. gastrica sinistra","zesp":["z-przelykowe","z-zoladkowa-prawa"],"s":"541, 544","i":"Wzdłuż krzywizny mniejszej z t. żołądkową lewą; przy wpuście zawraca przez fałd żołądkowo-trzustkowy do pnia ż. wrotnej. Przy wpuście zespala się z żż. przełykowymi."},{"id":"z-zoladkowa-prawa","n":"ż. żołądkowa prawa","la":"v. gastrica dextra","zesp":["z-zoladkowa-lewa"],"s":"541","i":"Cieńsza; wzdłuż krzywizny mniejszej z lewa na prawo; do pnia przy odźwierniku."},{"id":"z-przedodzwiernikowa","n":"ż. przedodźwiernikowa","la":"v. prepylorica","s":"541","i":"Krzyżuje przednią powierzchnię odźwiernika; punkt orientacyjny w chirurgii."},{"id":"z-tdg-tylna","n":"ż. trzustkowo-dwunastnicza górna tylna","la":"v. pancreaticoduodenalis superior posterior","zesp":["z-trzustkowo-dwunastnicza-dolna"],"s":"539, 542","i":"W głowie trzustki lub za nią; samodzielnie do ż. wrotnej."},{"id":"z-pecherzykowa","n":"ż. pęcherzykowa","la":"v. cystica","s":"543","i":"Często podwójna; do ż. wrotnej tylko w ok. 10%, zwykle wprost do wątroby (ż. wrotna dodatkowa)."}]},{"id":"z-wrotna--koncowe","n":"gałęzie końcowe","typ":"grupa","d":"2","s":"541","i":"We wnęce wątroby, za tętnicą i przewodami wątrobowymi.","c":[{"id":"z-wrotna--g-prawa","n":"g. prawa","s":"541","i":"Obszerniejsza, krótsza; płat prawy."},{"id":"z-wrotna--g-lewa","n":"g. lewa","s":"541","i":"Większa część płata lewego; odnoga do płata czworobocznego jest pozostałością ż. pępkowej.","c":[{"id":"z-przypepkowe","n":"żż. przypępkowe","la":"vv. paraumbilicales","zesp":["z-nabrzuszna-powierzchowna","z-nabrzuszne-gorne","z-nabrzuszna-dolna"],"s":"543, 544","i":"Z żył skórnych wokół pępka do więzadła sierpowatego; jeden pień przez przewód w więzadle obłym do lewej gałęzi ż. wrotnej. Zespolenie pępkowe – głowa meduzy."}]}]}]}]}]},{"id":"z-nerkowa-prawa","n":"ż. nerkowa prawa","la":"v. renalis dextra","s":"530, 531","i":"Pojedynczy pień (8–10 mm) z 5–6 gałęzi wnęki; poprzecznie do bocznego obwodu ż. głównej dolnej na wysokości L1/L2; do przodu i nieco niżej od tętnicy. Łączy się z ż. nieparzystą."},{"id":"z-nerkowa-lewa","n":"ż. nerkowa lewa","la":"v. renalis sinistra","w":1,"s":"530, 531","i":"Grubsza i dłuższa; krzyżuje aortę od przodu tuż poniżej początku t. krezkowej górnej. Przyjmuje ż. nadnerczową lewą i ż. jądrową (jajnikową) lewą; łączy się z ż. nieparzystą krótką.","c":[{"id":"z-nadnerczowa-lewa","n":"ż. nadnerczowa lewa","la":"v. suprarenalis sinistra","s":"531","i":"Po lewej przeważnie do ż. nerkowej; bez zastawek."},{"id":"z-jadrowa-lewa","n":"ż. jądrowa / ż. jajnikowa lewa","la":"v. testicularis / v. ovarica sinistra","s":"531","i":"Pod kątem prostym do dolnego obwodu ż. nerkowej lewej."}]},{"id":"z-nadnerczowa-prawa","n":"ż. nadnerczowa prawa","la":"v. suprarenalis dextra","s":"528, 531","i":"Jako ż. środkowa przez wnękę nadnercza; wprost do ż. głównej dolnej. Bez zastawek."},{"id":"z-jadrowa-prawa","n":"ż. jądrowa / ż. jajnikowa prawa","la":"v. testicularis / v. ovarica dextra","s":"531","i":"Zaotrzewnowo 2 żyły z tętnicą, przed ujściem jeden pień; skośnie do przedniego obwodu ż. głównej dolnej. Często zastawka ujściowa.","c":[{"id":"z-splot-wiciowaty","n":"splot wiciowaty","la":"plexus pampiniformis","u":"dalej","zesp":["z-dzwigacza-jadra"],"s":"531","i":"W powrózku nasiennym dokoła t. jądrowej; u kobiety odpowiada mu splot jajnikowy."}]}]},{"id":"z-biodrowa-wspolna-prawa","n":"ż. biodrowa wspólna prawa","la":"v. iliaca communis dextra","d":"dalej jak lewa","r":"miednica","jak":"z-biodrowa-wspolna","w":1,"s":"532","i":"Krótsza, bardziej pionowa; z początku ściśle za tętnicą, przy końcu powyżej i bocznie od niej."},{"id":"z-biodrowa-wspolna","n":"ż. biodrowa wspólna lewa","la":"v. iliaca communis sinistra","r":"miednica","w":1,"s":"530–531","i":"Z połączenia ż. biodrowej zewnętrznej i wewnętrznej przed stawem krzyżowo-biodrowym, za tętnicą. Lewa dłuższa i bardziej skośna, poniżej i przyśrodkowo od tętnicy; u końca krzyżuje ją od przodu t. biodrowa wspólna prawa. Przyjmuje ż. krzyżową pośrodkową.","c":[{"id":"z-krzyzowa-posrodkowa","n":"ż. krzyżowa pośrodkowa","la":"v. sacralis mediana","s":"532","i":"Nieparzysta, wzdłuż t. krzyżowej pośrodkowej na kości krzyżowej; stały dopływ ż. biodrowej wspólnej lewej.","c":[{"id":"z-splot-krzyzowy","n":"żylny splot krzyżowy","la":"plexus venosus sacralis","s":"532, 535","i":"Z żż. krzyżowymi bocznymi na powierzchni miednicznej kości krzyżowej; zespala się ze splotem odbytniczym i pęcherzowym."}]},{"id":"z-biodrowa-wewnetrzna","n":"ż. biodrowa wewnętrzna","la":"v. iliaca interna","w":1,"s":"532–536","i":"Gruby, krótki pień od górnej części wcięcia kulszowego większego wzdłuż kości krzyżowej do stawu krzyżowo-biodrowego; ku tyłowi i nieco przyśrodkowo od tętnicy. Często podwójna.","c":[{"id":"z-bw--scienne","n":"gałęzie ścienne","typ":"grupa","d":"5","s":"534","i":"Odpowiadają tętnicom; poza miednicą z zastawkami.","c":[{"id":"z-biodrowo-ledzwiowa","n":"ż. biodrowo-lędźwiowa","la":"v. iliolumbalis","zesp":["z-ledzwiowa-wstepujaca-lewa","z-okalajaca-biodro-gleboka"],"s":"534, 535","i":"Częściowo podwójna; bardzo często do ż. biodrowej wspólnej. Z okolicy lędźwiowej i dołu biodrowego."},{"id":"z-krzyzowe-boczne","n":"żż. krzyżowe boczne","la":"vv. sacrales laterales","s":"535","i":"Zwykle po 2; z ż. krzyżową pośrodkową tworzą żylny splot krzyżowy."},{"id":"z-posladkowe-gorne","n":"żż. pośladkowe górne","la":"vv. gluteae superiores","s":"517, 518","i":"Z tętnicą, częściowo podwójnie; nad m. gruszkowatym przez wcięcie kulszowe większe; zbierają większość krwi pośladka."},{"id":"z-posladkowe-dolne","n":"żż. pośladkowe dolne","la":"vv. gluteae inferiores","zesp":["z-przeszywajace-uda"],"s":"519, 535","i":"Częściowo podwójne; z żż. przeszywającymi tworzą główną drogę żylną komory tylnej uda."},{"id":"z-zaslonowe","n":"żż. zasłonowe","la":"vv. obturatoriae","zesp":["z-nabrzuszna-dolna","z-okalajace-udo-przysrodkowe"],"s":"533, 535","i":"Z mm. przywodzących przez kanał zasłonowy; zespolenie z ż. biodrową zewnętrzną (żylny wieniec śmierci)."}]},{"id":"z-bw--trzewne","n":"gałęzie trzewne","typ":"grupa","d":"sploty","s":"534, 535","i":"Tworzą sploty żylne wokół narządów miednicy; wyjątek – ż. sromowa wewnętrzna.","c":[{"id":"z-sromowa-wewnetrzna","n":"ż. sromowa wewnętrzna","la":"v. pudenda interna","s":"535","i":"Jedyna trzewna bez splotu; częściowo podwójnie z tętnicą; zaczyna się pod spojeniem zespoleniem z ż. grzbietową prącia (łechtaczki).","c":[{"id":"z-glebokie-pracia","n":"żż. głębokie prącia lub łechtaczki","la":"vv. profundae penis vel clitoridis","s":"535","i":"Odpowiadają tętnicom."},{"id":"z-opuszki-pracia","n":"żż. opuszki prącia lub przedsionka pochwy","la":"vv. bulbi penis vel vv. bulbi vestibuli vaginae","s":"535","i":"Odpowiadają tętnicom."},{"id":"z-mosznowe-tylne","n":"żż. mosznowe tylne lub wargowe tylne","la":"vv. scrotales posteriores vel labiales posteriores","s":"535","i":"Odpowiadają tętnicom."},{"id":"z-odbytnicze-dolne","n":"żż. odbytnicze dolne","la":"vv. rectales inferiores","zesp":["z-odbytnicza-gorna"],"s":"535, 536","i":"Z dolnej części splotu odbytniczego."},{"id":"z-grzbietowa-pracia","n":"ż. grzbietowa prącia","la":"v. dorsalis penis","zesp":["z-splot-sterczowy"],"s":"535, 536","i":"Nieparzysta, pośrodkowo pod powięzią głęboką między tt. grzbietowymi prącia; pod spojeniem do miednicy; do splotu sterczowego i do żż. sromowych wewnętrznych."}]},{"id":"z-odbytnicze-srodkowe","n":"żż. odbytnicze środkowe","la":"vv. rectales mediae","zesp":["z-odbytnicza-gorna"],"s":"536","i":"Ze środkowej części splotu odbytniczego do ż. biodrowej wewnętrznej.","c":[{"id":"z-splot-odbytniczy","n":"splot odbytniczy","la":"plexus rectalis","u":"dalej","s":"536","i":"Otacza dolną część odbytnicy; warstwa wewnętrzna (kłębki żylne) i zewnętrzna. Odpływ: żż. odbytnicze dolne, środkowe i ż. odbytnicza górna."}]},{"id":"z-pecherzowe","n":"żż. pęcherzowe","la":"vv. vesicales","s":"536","i":"Odpływ splotu pęcherzowego do ż. biodrowej wewnętrznej.","c":[{"id":"z-splot-pecherzowy","n":"splot pęcherzowy","la":"plexus vesicalis","u":"dalej","s":"536","i":"Obejmuje dolną część pęcherza; u mężczyzny najsilniejszy splot miednicy; liczne zastawki."},{"id":"z-splot-sterczowy","n":"splot sterczowy","la":"plexus prostaticus","s":"536, 537","i":"Za spojeniem łonowym dokoła gruczołu krokowego; przyjmuje ż. grzbietową prącia; do żż. pęcherzowych i wprost do ż. biodrowej wewnętrznej."}]},{"id":"z-maciczne","n":"żż. maciczne","la":"vv. uterinae","s":"537","i":"Otaczają t. maciczną; do ż. biodrowej wewnętrznej; nieliczne szczątkowe zastawki.","c":[{"id":"z-splot-maciczny","n":"splot maciczny","la":"plexus uterinus","u":"dalej","s":"537","i":"Najsilniejszy splot miednicy kobiecej, na brzegach macicy w przymaciczu; łączy się ze splotem żylnym jajnika.","c":[{"id":"z-splot-pochwowy","n":"splot pochwowy","la":"plexus vaginalis","u":"dalej","s":"537","i":"Przedłużenie splotu macicznego na bokach pochwy; odpływ przez żż. pochwowe."}]}]}]}]},{"id":"z-biodrowa-zewnetrzna","n":"ż. biodrowa zewnętrzna","la":"v. iliaca externa","u":"dalej","w":1,"s":"531–532","i":"Przedłużenie ż. udowej od więzadła pachwinowego; wzdłuż kresy granicznej przy przyśrodkowym brzegu m. lędźwiowo-udowego; tętnica bocznie i do przodu od niej. Zwykle bez zastawek.","c":[{"id":"z-okalajaca-biodro-gleboka","n":"ż. głęboka okalająca biodro","la":"v. circumflexa ilium profunda","zesp":["z-biodrowo-ledzwiowa"],"s":"533","i":"Z początku podwójna, splotowato wokół tętnicy; krzyżuje t. biodrową zewnętrzną; zespala się z ż. biodrowo-lędźwiową."},{"id":"z-nabrzuszna-dolna","n":"ż. nabrzuszna dolna","la":"v. epigastrica inferior","zesp":["z-nabrzuszne-gorne","z-przypepkowe","z-zaslonowe"],"s":"533, 545","i":"Z tętnicą, z początku podwójna; od okolicy powyżej pępka w m. prostym brzucha do początku ż. biodrowej zewnętrznej. Zespala się z żż. nabrzusznymi górnymi, przypępkowymi i zasłonową.","c":[{"id":"z-dzwigacza-jadra","n":"ż. dźwigacza jądra","la":"v. cremasterica","zesp":["z-splot-wiciowaty"],"s":"533","i":"Z jądra i najądrza; zespala się ze splotem wiciowatym."}]},{"id":"z-udowa","n":"ż. udowa","la":"v. femoralis","u":"dalej","r":"kd","w":1,"s":"516–517","i":"Przedłużenie ż. podkolanowej od rozworu ścięgnistego przywodzicieli do więzadła pachwinowego. W kanale przywodzicieli ku tyłowi i nieco bocznie od tętnicy, ku górze coraz bardziej przyśrodkowo; w rozstępie naczyń przyśrodkowo od tętnicy. Pojedyncza; ok. 9–10 mm.","c":[{"id":"z-nabrzuszna-powierzchowna","n":"ż. nabrzuszna powierzchowna","la":"v. epigastrica superficialis","zesp":["z-piersiowo-nabrzuszne","z-przypepkowe"],"s":"517, 545","i":"W tkance podskórnej z dolnej połowy skóry brzucha; w rozworze odpiszczelowym do ż. udowej lub odpiszczelowej."},{"id":"z-okalajaca-biodro-powierzchowna","n":"ż. powierzchowna okalająca biodro","la":"v. circumflexa ilium superficialis","s":"517","i":"Częściowo podwójna, z tętnicą w tkance podskórnej."},{"id":"z-sromowe-zewnetrzne","n":"żż. sromowe zewnętrzne","la":"vv. pudendae externae","s":"517","i":"Z tętnicami; często do ż. odpiszczelowej. Przyjmują żż. mosznowe (wargowe) przednie.","c":[{"id":"z-grzbietowe-powierzchowne-pracia","n":"żż. grzbietowe powierzchowne prącia","la":"vv. dorsales penis superficiales","s":"517, 536","i":"Podskórnie w powięzi powierzchownej prącia; u kobiety żż. grzbietowe powierzchowne łechtaczki."}]},{"id":"z-odpiszczelowa","n":"ż. odpiszczelowa","la":"v. saphena magna","w":1,"s":"522–524","i":"Przedłużenie ż. brzeżnej przyśrodkowej. Przed kostką przyśrodkową, wzdłuż przyśrodkowej powierzchni goleni, za kłykciami przyśrodkowymi, na udzie wzdłuż przyśrodkowego brzegu m. krawieckiego; łukiem przez rozwór odpiszczelowy do ż. udowej 3–4 cm poniżej bruzdy pachwinowej. Ok. 12 par zastawek.","c":[{"id":"z-odpiszczelowa-dodatkowa","n":"ż. odpiszczelowa dodatkowa","la":"v. saphena accessoria","s":"514, 524","i":"Na udzie po stronie przyśrodkowej, z żył skórnych tylnej powierzchni."},{"id":"z-brzezna-przysrodkowa","n":"ż. brzeżna przyśrodkowa","la":"v. marginalis medialis","u":"dalej","s":"522","i":"Na przyśrodkowym brzegu stopy; z sieci żylnej grzbietowej.","c":[{"id":"z-luk-grzbietowy-stopy","n":"łuk żylny grzbietowy stopy","la":"arcus venosus dorsalis pedis","typ":"luk","zesp":["z-brzezna-boczna"],"s":"514, 522","i":"Na dalszym końcu śródstopia; łączy obie żyły brzeżne.","c":[{"id":"z-grzbietowe-srodstopia","n":"żż. grzbietowe śródstopia","la":"vv. metatarseae dorsales","s":"519","i":"Z żż. grzbietowych palców i międzygłowowych.","c":[{"id":"z-grzbietowe-palcow-stopy","n":"żż. grzbietowe palców","la":"vv. digitales dorsales pedis","s":"519","i":"Ze splotu podpaznokciowego."},{"id":"z-miedzyglowowe-stopy","n":"żż. międzygłowowe","la":"vv. intercapitales","s":"514, 519","i":"Ze strony podeszwowej palców na grzbiet."}]}]}]}]},{"id":"z-gleboka-uda","n":"ż. głęboka uda","la":"v. profunda femoris","s":"517","i":"Gruby, krótki pień ku tyłowi od t. głębokiej uda; z żż. okalających i przeszywających.","c":[{"id":"z-przeszywajace-uda","n":"żż. przeszywające","la":"vv. perforantes","zesp":["z-posladkowe-dolne"],"s":"517, 519","i":"Zwykle 3 (I–III); łączą się podłużnie z sobą, z żż. pośladkowymi dolnymi i z ż. podkolanową."},{"id":"z-okalajace-udo-przysrodkowe","n":"żż. przyśrodkowe okalające udo","la":"vv. circumflexae femoris mediales","zesp":["z-zaslonowe"],"s":"517","i":"Zespalają się z żż. pośladkowymi dolnymi i ż. zasłonową."},{"id":"z-okalajace-udo-boczne","n":"żż. boczne okalające udo","la":"vv. circumflexae femoris laterales","s":"517","i":"Z tętnicą."}]},{"id":"z-podkolanowa","n":"ż. podkolanowa","la":"v. poplitea","u":"dalej","w":1,"s":"515–516","i":"Ze zlania żż. piszczelowych w dolnym kącie dołu podkolanowego; ku tyłowi od tętnicy – na dole nieco przyśrodkowo, u góry bocznie (spiralnie). Za nią n. piszczelowy. Średnica ok. 8 mm.","c":[{"id":"z-kolana","n":"żż. kolana","la":"vv. genus","s":"516","i":"Górne, środkowa i dolne – z tętnicami."},{"id":"z-lydkowe","n":"żż. łydkowe","la":"vv. surales","s":"516","i":"Z tętnicami."},{"id":"z-odstrzalkowa","n":"ż. odstrzałkowa","la":"v. saphena parva","w":1,"s":"524–525","i":"Przedłużenie ż. brzeżnej bocznej; za kostką boczną, wzdłuż ścięgna piętowego, między głowami m. brzuchatego łydki; łukiem przez powięź goleni do tylnego obwodu ż. podkolanowej. 8–10 par zastawek.","c":[{"id":"z-udowo-podkolanowa","n":"ż. udowo-podkolanowa","la":"v. femoropoplitea","zesp":["z-odpiszczelowa"],"s":"525, 526","i":"Tylna żyła skórna uda; łączy żż. przeszywające i pośladkowe z ż. odstrzałkową; często zespala się z ż. odpiszczelową."},{"id":"z-brzezna-boczna","n":"ż. brzeżna boczna","la":"v. marginalis lateralis","u":"dalej","s":"522","i":"Na bocznym brzegu stopy."},{"id":"z-siec-pietowa","n":"sieć żylna piętowa","la":"rete venosum calcaneum","s":"525","i":"Z bocznej strony okolicy piętowej."}]},{"id":"z-piszczelowe-przednie","n":"żż. piszczelowe przednie","la":"vv. tibiales anteriores","s":"515","i":"Przedłużenie żż. grzbietowych stopy; drogą t. piszczelowej przedniej; w górnej części do komory zginaczy; krótkim pniem z ż. piszczelową tylną tworzą ż. podkolanową.","c":[{"id":"z-grzbietowe-stopy","n":"żż. grzbietowe stopy","la":"vv. dorsales pedis","u":"dalej","s":"514, 515","i":"Dwie przy t. grzbietowej stopy."}]},{"id":"z-piszczelowe-tylne","n":"żż. piszczelowe tylne","la":"vv. tibiales posteriores","s":"515","i":"Z połączenia żż. podeszwowych przyśrodkowych i bocznych przy kości piętowej; z tętnicą i n. piszczelowym; przyjmują żż. strzałkowe.","c":[{"id":"z-strzalkowe","n":"żż. strzałkowe","la":"vv. peroneae","s":"515","i":"Z t. strzałkową; krótkim pniem do jednej z żż. piszczelowych tylnych."},{"id":"z-przeszywajace-goleni","n":"żż. przeszywające","la":"vv. perforantes","s":"526","i":"Na goleni od ż. odpiszczelowej i odstrzałkowej w głąb między mięśnie; łączą układ powierzchowny z głębokim."},{"id":"z-podeszwowe-przysrodkowe","n":"żż. podeszwowe przyśrodkowe","la":"vv. plantares mediales","s":"514, 515","i":"Dwie przy tętnicy."},{"id":"z-podeszwowe-boczne","n":"żż. podeszwowe boczne","la":"vv. plantares laterales","u":"dalej","s":"514","i":"Dwie przy tętnicy; łączy je podwójny łuk żylny podeszwowy.","c":[{"id":"z-luk-podeszwowy","n":"łuk żylny podeszwowy","la":"arcus venosus plantaris","typ":"luk","u":"dalej","s":"514","i":"Podwójny, z łukiem tętniczym podeszwowym.","c":[{"id":"z-podeszwowe-srodstopia","n":"żż. podeszwowe śródstopia","la":"vv. metatarseae plantares","s":"515","i":"Krew kierują do łuku i na grzbiet stopy."},{"id":"z-przeszywajace-stopy","n":"żż. przeszywające","la":"vv. perforantes","s":"515","i":"Przednie i tylne; łączą żż. podeszwowe śródstopia z żyłami grzbietu stopy."}]}]}]}]}]}]}]}]},{"id":"z-zatoka-wiencowa","n":"zatoka wieńcowa","la":"sinus coronarius","w":1,"s":"177–179","i":"Na powierzchni przeponowej serca w bruździe wieńcowej między komorą lewą a przedsionkiem lewym; dł. 3–5 cm. Zastawka zatoki wieńcowej. Przyjmuje ok. 60% krwi ściany serca.","c":[{"id":"z-wielka-serca","n":"ż. wielka serca","la":"v. cordis magna","u":"dalej","s":"178","i":"Od wcięcia koniuszka w bruździe międzykomorowej przedniej (z g. międzykomorową przednią), dalej w bruździe wieńcowej wokół powierzchni płucnej.","c":[{"id":"z-brzezna-lewa","n":"ż. brzeżna lewa","la":"v. marginalis sinistra","s":"178","i":"Wzdłuż lewego brzegu serca."}]},{"id":"z-mala-serca","n":"ż. mała serca","la":"v. cordis parva","s":"178","i":"W prawej części bruzdy wieńcowej na powierzchni przeponowej; do prawego końca zatoki."},{"id":"z-srodkowa-serca","n":"ż. średnia serca","la":"v. cordis media","s":"178","i":"W bruździe międzykomorowej tylnej od koniuszka do podstawy; zespala się z ż. wielką."},{"id":"z-tylna-komory-lewej","n":"ż. tylna komory lewej","la":"v. posterior ventriculi sinistri","s":"178","i":"Na powierzchni tylnej komory lewej; do lewego końca zatoki."},{"id":"z-skosna-przedsionka","n":"ż. skośna przedsionka lewego","la":"v. obliqua atrii sinistri","s":"178","i":"Na tylnej ścianie przedsionka lewego; pozostałość lewego rogu zatoki żylnej; bez zastawki ujściowej."}]},{"id":"z-przednie-serca","n":"żż. przednie serca","la":"vv. cordis anteriores","s":"179","i":"3–4 na przedniej ścianie komory prawej; przekraczają bruzdę wieńcową i uchodzą wprost do przedsionka prawego."},{"id":"z-najmniejsze-serca","n":"żż. najmniejsze serca","la":"vv. cordis minimae","s":"177, 179","i":"Drobne; ujścia w ścianach przedsionków i komór (otwory żył najmniejszych)."},{"id":"z-przedsionek-lewy","n":"przedsionek lewy serca","typ":"serce","s":"459–460","i":"Krążenie małe (poza drogą do przedsionka prawego): żyły płucne doprowadzają krew utlenowaną do przedsionka lewego.","c":[{"id":"z-plucna-gorna-prawa","n":"ż. płucna górna prawa","la":"v. pulmonalis superior dextra","s":"459, 460","i":"Z płata górnego i środkowego; ku tyłowi od ż. głównej górnej, przedsionka prawego i aorty wstępującej. Ok. 18 mm."},{"id":"z-plucna-dolna-prawa","n":"ż. płucna dolna prawa","la":"v. pulmonalis inferior dextra","s":"459, 460","i":"Z płata dolnego; poniżej tętnicy płucnej i oskrzela. Ok. 14 mm."},{"id":"z-plucna-gorna-lewa","n":"ż. płucna górna lewa","la":"v. pulmonalis superior sinistra","s":"459, 460","i":"Z płata górnego; krótsza od prawej, do przodu od aorty piersiowej. Ok. 15 mm."},{"id":"z-plucna-dolna-lewa","n":"ż. płucna dolna lewa","la":"v. pulmonalis inferior sinistra","s":"459, 460","i":"Z płata dolnego. Ok. 13 mm."}]}]}};
var DO={"v":1,"tytul":"Układ oddechowy","zrodlo":"Bochenek, Anatomia człowieka, t. IV","regiony":[{"id":"odd","n":"Układ oddechowy"},{"id":"nos","n":"Nos zewnętrzny i jama nosowa"},{"id":"krtan","n":"Krtań"},{"id":"tchawica","n":"Tchawica i jej gałęzie"},{"id":"pluca","n":"Płuca"},{"id":"oplucna","n":"Opłucna"},{"id":"srodpiersie","n":"Śródpiersie"}],"drzewo":{"id":"o-uklad-oddechowy","n":"układ oddechowy","la":"systema respiratorium","i":"Narządy oddechowe: jama nosowa i gardło (z jamą ustną – drogi oddechowe górne), krtań, tchawica z oskrzelami i płuca (drogi oddechowe dolne) oraz opłucna. Ściany dróg oddechowych mają szkielet kostny lub chrzęstny – światło stale otwarte.","typ":"uklad","r":"odd","c":[{"id":"o-drogi-gorne","n":"drogi oddechowe górne","i":"Jama nosowa (z nosem zewnętrznym i zatokami) i gardło; przy oddychaniu przez usta także jama ustna. Prąd powietrza: nozdrza → grzbiet nosa → małżowiny → gardło (załamanie ku krtani).","typ":"droga","r":"nos","c":[{"id":"o-nos-zewnetrzny","n":"nos zewnętrzny","la":"nasus externus","i":"Pośrodku twarzy między policzkami, poniżej czoła i powyżej wargi górnej; kształt nieregularnej trójściennej piramidy, podstawa ku dołowi. 3 powierzchnie (2 boczne, tylna), 3 brzegi (2 boczne, przedni) i podstawa. Budowa: szkielet, warstwa mięśniowa, warstwa skórna zewnętrzna i wewnętrzna.","typ":"narzad","r":"nos","c":[{"id":"o-grzbiet-nosa","n":"grzbiet nosa","la":"dorsum nasi","i":"Brzeg przedni – połączenie obu powierzchni bocznych; prosty, wklęsły lub wypukły.","typ":"czesc","s":"4–5, 12–13"},{"id":"o-powierzchnie-boczne-nosa","n":"powierzchnie boczne","i":"Dwie, trójkątne, pochylone ku policzkom, prawie równe; w części górnej nieruchome (na szkielecie kostnym), w dolnej silnie ruchome i wypukłe – skrzydła nosa.","typ":"powierzchnia","s":"4–5"},{"id":"o-brzegi-boczne-nosa","n":"brzegi boczne","i":"Tworzą z powierzchnią twarzy podłużny rowek, który dalej jako bruzda nosowo-skrzydłowa łączy się z rowkiem skrzydłowym.","typ":"brzeg","s":"4–5"},{"id":"o-nasada-nosa","n":"nasada nosa","la":"radix nasi","i":"Górny koniec grzbietu łączący się z czołem; oddzielona zwykle od gładzizny wgłębieniem.","typ":"czesc","s":"4–5"},{"id":"o-koniec-nosa","n":"koniec nosa","la":"apex nasi","i":"Czyli wierzchołek nosa – dolny koniec grzbietu w przejściu w podstawę.","typ":"czesc","s":"4–5, 10–11"},{"id":"o-skrzydla-nosa","n":"skrzydła nosa","la":"alae nasi","i":"Dolna, silnie ruchoma i wypuklona część powierzchni bocznych; zrąb – odnoga boczna chrząstki skrzydłowej większej.","typ":"czesc","s":"4–5, 8–9"},{"id":"o-rowek-skrzydlowy","n":"rowek skrzydłowy","la":"sulcus alaris","i":"Zwykle oddziela skrzydło nosa od górnej, nieruchomej części powierzchni bocznej.","typ":"linia","s":"4–5"},{"id":"o-bruzda-nosowo-skrzydlowa","n":"bruzda nosowo-skrzydłowa","la":"sulcus nasoalaris","i":"Rowek brzegu bocznego nosa; łączy się z rowkiem skrzydłowym, ku dołowi przechodzi w bruzdę nosowo-wargową.","typ":"linia","s":"4–5"},{"id":"o-bruzda-nosowo-wargowa","n":"bruzda nosowo-wargowa","i":"Przedłużenie ku dołowi rowka brzegu bocznego nosa i bruzdy nosowo-skrzydłowej.","typ":"linia","s":"4–5"},{"id":"o-podstawa-nosa","n":"podstawa nosa","i":"Trójkątna; bocznie skrzydła nosa, pośrodku część błoniasta przegrody nosa; razem ograniczają nozdrza przednie.","typ":"czesc","s":"4–5"},{"id":"o-nozdrza-przednie","n":"nozdrza przednie","la":"nares","i":"Kształt zbliżony do elipsy, skierowane na ogół ku dołowi; otwarte dzięki haczykowato zagiętym chrząstkom skrzydłowym większym.","typ":"otwor","s":"4–5, 12–13"},{"id":"o-szkielet-nosa","n":"szkielet nosa","i":"Kości (nosowe, wyrostek czołowy szczęki, brzeg przyśrodkowy trzonu szczęki – ograniczają otwór gruszkowaty), chrząstki szkliste i łącząca je błona włóknista. Niestałe (nie rysowane): chrząstki nosowe dodatkowe – małe okrągławe płytki między chrząstką boczną a skrzydłową większą.","typ":"narzad","c":[{"id":"o-kosci-nosowe","n":"kości nosowe","i":"Wraz z wyrostkiem czołowym szczęki i brzegiem przyśrodkowym trzonu szczęki – szkielet kostny nosa; brzeg dolny ogranicza otwór gruszkowaty, łączy się z chrząstką boczną; obie kości nosowe łączy szew międzynosowy.","typ":"kosc","s":"6"},{"id":"o-wyrostek-czolowy-szczeki","n":"wyrostek czołowy szczęki","la":"processus frontalis maxillae","i":"Część szkieletu kostnego nosa; jego brzeg przedni łączy się przeważnie z chrząstką boczną nosa.","typ":"kosc","s":"6"},{"id":"o-wciecie-nosowe","n":"wcięcie nosowe","i":"Na brzegu przyśrodkowym trzonu szczęki; ogranicza otwór gruszkowaty.","typ":"kosc","s":"6"},{"id":"o-kolec-nosowy-przedni","n":"kolec nosowy przedni","i":"Ogranicza od dołu otwór gruszkowaty; przyczep brzegu przednio-dolnego chrząstki przegrody; nad nim chrząstka przylemieszowa.","typ":"kosc","s":"6, 8–9"},{"id":"o-otwor-gruszkowaty","n":"otwór gruszkowaty","i":"Ograniczony wcięciami nosowymi i kolcem nosowym przednim szczęk oraz dolnym brzegiem kości nosowych; wzdłuż jego brzegów można odciąć nos miękki i odchylić go (dostęp operacyjny).","typ":"otwor","s":"6, 8–9"},{"id":"o-chrzastka-przegrody-nosa","n":"chrząstka przegrody nosa","la":"cartilago septi nasi","i":"Nieparzysta, czworoboczna płytka; część przednio-dolna przegrody między blaszką pionową kości sitowej a lemieszem. Brzeg przednio-górny odpowiada grzbietowi nosa; często wygięta, częściej w prawo.","typ":"chrzastka","c":[{"id":"o-cpn-brzeg-tylno-gorny","n":"brzeg tylno-górny","i":"Łączy się z blaszką pionową kości sitowej.","typ":"brzeg","s":"6"},{"id":"o-cpn-brzeg-tylno-dolny","n":"brzeg tylno-dolny","i":"Łączy się z rynienką lemiesza i z przednią częścią grzebienia nosowego obu szczęk.","typ":"brzeg","s":"6"},{"id":"o-cpn-brzeg-przednio-gorny","n":"brzeg przednio-górny","i":"U góry przylega do szwu międzynosowego; odpowiada grzbietowi nosa; ku dołowi wsuwa się między chrząstki boczne nosa i zrasta się z nimi.","typ":"brzeg","s":"6"},{"id":"o-cpn-brzeg-przednio-dolny","n":"brzeg przednio-dolny","i":"Z przodu górna granica części błoniastej przegrody; ku tyłowi schodzi niżej i przyczepia się do kolca nosowego przedniego.","typ":"brzeg","s":"6"},{"id":"o-cpn-kat-przedni","n":"kąt przedni","i":"Mniej więcej prosty.","typ":"kat","s":"6"},{"id":"o-cpn-kat-gorny","n":"kąt górny","i":"Mniej więcej prosty.","typ":"kat","s":"6"},{"id":"o-cpn-kat-dolny","n":"kąt dolny","i":"Tępy.","typ":"kat","s":"6"},{"id":"o-cpn-kat-tylny","n":"kąt tylny","i":"Ostry; w większości przypadków wydłuża się w wyrostek tylny.","typ":"kat","s":"6"},{"id":"o-wyrostek-tylny","n":"wyrostek tylny","la":"processus posterior","i":"Przedłużenie kąta tylnego ku tyłowi i ku górze między blaszkę pionową kości sitowej a lemiesz; odpowiada mu grzebień przegrody.","typ":"czesc","s":"6, 15"}],"s":"6, 12–13"},{"id":"o-chrzastka-boczna-nosa","n":"chrząstka boczna nosa","la":"cartilago nasi lateralis","i":"Cienka trójkątna płytka – zrąb części środkowej ściany bocznej; brzeg górny łączy się z kością nosową, przyśrodkowy na grzbiecie zlewa się z chrząstką przegrody.","typ":"chrzastka","c":[{"id":"o-cbn-brzeg-gorny","n":"brzeg górny","i":"Łączy się bezpośrednio z brzegiem dolnym kości nosowej i przeważnie z brzegiem przednim wyrostka czołowego szczęki.","typ":"brzeg","s":"6"},{"id":"o-cbn-brzeg-dolny","n":"brzeg dolny","i":"Sięga częściowo aż do chrząstki skrzydłowej większej.","typ":"brzeg","s":"6"},{"id":"o-cbn-brzeg-przysrodkowy","n":"brzeg przyśrodkowy","i":"Na grzbiecie nosa częściowo zlewa się z chrząstką przegrody nosa.","typ":"brzeg","s":"6"}],"s":"6, 12–13"},{"id":"o-chrzastka-skrzydlowa-wieksza","n":"chrząstka skrzydłowa większa","la":"cartilago alaris major","i":"Bardzo cienka i zmienna; otacza nozdrze bocznie, przyśrodkowo i od przodu; 2 odnogi zagięte haczykowato na końcu nosa.","typ":"chrzastka","c":[{"id":"o-odnoga-boczna","n":"odnoga boczna","la":"crus laterale","i":"Szersza; wytwarza skrzydło nosa; jej wypukły brzeg górny tworzy próg nosa.","typ":"czesc","s":"6, 8–9"},{"id":"o-odnoga-przysrodkowa","n":"odnoga przyśrodkowa","la":"crus mediale","i":"Węższa; prawa i lewa odnoga przyśrodkowa tworzą chrzęstne podłoże przegrody błoniastej nosa; szczelinę między nimi wyczuwa się na wierzchołku nosa.","typ":"czesc","s":"6, 8–9"}],"s":"6, 8–9"},{"id":"o-chrzastki-skrzydlowe-mniejsze","n":"chrząstki skrzydłowe mniejsze","la":"cartilagines alares minores","i":"Małe nieregularne płytki (1–3) w tylnej części skrzydła nosa; oddzieliły się od odnogi bocznej chrząstki skrzydłowej większej.","typ":"chrzastka","s":"8–9"},{"id":"o-chrzastka-przylemieszowa","n":"chrząstka przylemieszowa","la":"cartilago vomeronasalis","i":"Mała wydłużona blaszka tuż nad kolcem nosowym przednim, z obu stron chrząstki przegrody; osłona narządu przylemieszowego.","typ":"chrzastka","s":"8–9, 15"},{"id":"o-blona-wloknista-nosa","n":"błona włóknista","i":"Łącznotkankowa, bardzo odporna; wypełnia przestrzenie między chrząstkami, łączy je z sobą i z kostnym podłożem; pochodzi z okostnej i ochrzęstnej.","typ":"blona","s":"4–5, 8–9"}],"s":"4–6"},{"id":"o-warstwa-miesniowa-nosa","n":"warstwa mięśniowa","i":"Pokrywa szkielet nosa (opis w t. II). M. podłużny nosa pociąga skórę okolicy gładzizny ku dołowi; grę skrzydeł nosa powodują rozwieracz i zwieracz (m. nosowy – część poprzeczna i część skrzydłowa) oraz obniżacz przegrody i dźwigacz wargi górnej i skrzydła nosa.","typ":"warstwa","c":[{"id":"o-m-podluzny-nosa","n":"m. podłużny nosa","i":"Pociąga skórę okolicy gładzizny ku dołowi.","typ":"miesien","s":"8–9"},{"id":"o-m-nosowy","n":"m. nosowy","i":"Rozwieracz i zwieracz nozdrzy: część poprzeczna i część skrzydłowa; porusza skrzydła nosa.","typ":"miesien","c":[{"id":"o-czesc-poprzeczna-mn","n":"część poprzeczna","i":"Część m. nosowego na bocznej powierzchni nosa, ku grzbietowi.","typ":"czesc","s":"8–9"},{"id":"o-czesc-skrzydlowa-mn","n":"część skrzydłowa","i":"Część m. nosowego do skrzydła nosa.","typ":"czesc","s":"8–9"}],"s":"8–9"},{"id":"o-obnizacz-przegrody","n":"obniżacz przegrody","i":"Porusza skrzydła nosa i część błoniastą przegrody (ku dołowi).","typ":"miesien","s":"8–9"},{"id":"o-dzwigacz-wargi-skrzydla","n":"dźwigacz wargi górnej i skrzydła nosa","i":"Głowa kątowa m. czworobocznego wargi górnej; unosi skrzydło nosa.","typ":"miesien","s":"8–9"}],"s":"4–5, 8–9"},{"id":"o-warstwa-skorna-zewnetrzna","n":"warstwa skórna zewnętrzna","i":"Na kostnym i chrzęstnym grzbiecie cienka, łatwo przesuwalna, bez tłuszczu; na skrzydłach i wierzchołku grubsza, ściśle zrośnięta z podłożem; gruczoły potowe i liczne duże gruczoły łojowe.","typ":"warstwa","s":"4–5, 8–9"},{"id":"o-warstwa-skorna-wewnetrzna","n":"warstwa skórna wewnętrzna","i":"Przedłużenie skóry zewnętrznej przez nozdrza przednie do jamy nosowej; wyścieła przedsionek nosa aż do progu nosa; nabłonek wielowarstwowy płaski, gruczoły potowe i łojowe, włosy nozdrzy.","typ":"warstwa","s":"4–5, 8–9"},{"id":"o-przedsionek-nosa","n":"przedsionek nosa","la":"vestibulum nasi","i":"Wysłany skórą wnikającą przez nozdrza (nabłonek wielowarstwowy płaski, gruczoły potowe i łojowe, włosy nozdrzy – vibrissae); ku górze sięga do progu nosa.","typ":"czesc","c":[{"id":"o-prog-nosa","n":"próg nosa","la":"limen nasi","i":"Fałd na ścianie bocznej – wypukły brzeg górny odnogi bocznej chrząstki skrzydłowej większej; granica przedsionka i właściwej jamy nosowej.","typ":"linia","s":"8–9, 12–13"},{"id":"o-zachylek-wierzcholka-nosa","n":"zachyłek wierzchołka nosa","la":"recessus apicis nasi","i":"Wypustka przedsionka ku przodowi w obręb wierzchołka nosa.","typ":"czesc","s":"8–9"},{"id":"o-wlosy-nozdrzy","n":"włosy nozdrzy","la":"vibrissae","i":"Grube, krótkie włosy skóry przedsionka; jak siatka ochronna zatrzymują ciała obce powietrza wdechowego.","typ":"obszar","s":"8–9"}],"s":"8–9, 12–13"},{"id":"o-naczynia-nosa-zewnetrznego","n":"naczynia i nerwy nosa zewnętrznego","i":"Tętnice: z t. ocznej – t. grzbietu nosa; z t. twarzowej – t. kątowa (powierzchnia boczna; zespala się z t. grzbietu nosa) i przez t. wargową górną gałązki do części skórnej przegrody; drobne z t. podoczodołowej. Żyły: ż. nosowo-czołowa (gałąź początkowa ż. ocznej górnej, która uchodzi do zatoki jamistej) i ż. kątowa (do ż. twarzowej); obie się zespalają. Nerwy: ruchowe – n. twarzowy; czuciowe – n. sitowy przedni (V1) i n. podoczodołowy (V2). Naczynia chłonne (bogata sieć powierzchowna): górne – od poziomu nasady nosa do górnych węzłów przyuszniczych; środkowe – do dolnych węzłów przyuszniczych i do węzłów podżuchwowych; dolne, najliczniejsze – wzdłuż naczyń krwionośnych twarzy do węzłów podżuchwowych; dalsza stacja – węzły szyjne.","typ":"naczynia","x":["t-grzbietowa-nosa","t-katowa","t-twarzowa","t-wargowa-gorna","t-podoczodolowa","z-nosowo-czolowa","z-katowa","z-nosowe-zewnetrzne","z-oczna-gorna","z-twarzowa","t-oczna","z-zatoka-jamista"],"s":"8–11"}],"s":"4–5, 12–13"},{"id":"o-jama-nosowa","n":"jama nosowa","la":"cavum nasi","i":"Dł. ok. 6 cm, wys. ok. 4 cm (blaszka sitowa); szerokość dna każdej połowy 12–15 mm, szerokość sklepienia 2–3 mm. Do przodu przez przedsionek i nozdrza przednie, ku tyłowi nozdrzami tylnymi do części nosowej gardła; przegroda dzieli ją na połowę prawą i lewą; w każdej 4 ściany.","typ":"narzad","r":"nos","c":[{"id":"o-sciana-dolna","n":"ściana dolna","i":"Czyli dno: wklęsła poprzecznie, na ogół pozioma; przednie 3/4 – wyrostek podniebienny szczęki, tylna 1/4 – blaszka pozioma kości podniebiennej.","typ":"sciana","c":[{"id":"o-wyrostek-podniebienny-szczeki","n":"wyrostek podniebienny szczęki","i":"Tworzy przednie trzy czwarte dna jamy nosowej.","typ":"kosc","s":"12–13"},{"id":"o-blaszka-pozioma","n":"blaszka pozioma kości podniebiennej","i":"Tworzy tylną czwartą część dna jamy nosowej.","typ":"kosc","s":"12–13"},{"id":"o-przewody-przysieczne","n":"przewody przysieczne","la":"ductus incisivi","i":"Prawy i lewy; biegną w kanale przysiecznym z dna jamy nosowej do sklepienia jamy ustnej; w ścisłym związku z narządem przylemieszowym; rzadko drożne.","typ":"przewod","x":["tt-nosowe-tylne-przegrody","t-podniebienna-wieksza"],"s":"15"}],"s":"12–13"},{"id":"o-sciana-gorna","n":"ściana górna","i":"Czyli sklepienie – wąskie; części czołowo-nosowa, sitowa i klinowa; najwyżej i najcieniej w części sitowej (blaszka sitowa).","typ":"sciana","c":[{"id":"o-czesc-czolowo-nosowa","n":"część czołowo-nosowa","i":"Przednia część sklepienia; zstępuje nieco ku dołowi i do przodu.","typ":"czesc","s":"12–13"},{"id":"o-czesc-sitowa","n":"część sitowa","i":"Środkowa, na ogół pozioma; blaszka sitowa – najwyższa i najcieńsza część sklepienia (ostrożność przy zabiegach).","typ":"czesc","c":[{"id":"o-blaszka-sitowa","n":"blaszka sitowa kości sitowej","i":"Tworzy sklepienie jamy nosowej w części sitowej; tu sklepienie jest najcieńsze – wymaga dużej ostrożności podczas zabiegów operacyjnych.","typ":"kosc","s":"12–13"}],"s":"12–13"},{"id":"o-czesc-klinowa","n":"część klinowa","i":"Tylna część sklepienia; opada ku dołowi i do tyłu.","typ":"czesc","s":"12–13"}],"s":"12–13"},{"id":"o-przegroda-nosa","n":"przegroda nosa","la":"septum nasi","i":"Ściana przyśrodkowa; dzieli jamę nosową na połowę prawą i lewą. Bardzo często wygięta (deviatio septi nasi), częściej w prawo; tylna część między nozdrzami tylnymi zwykle symetryczna. Błona śluzowa przegrody szczególnie bogato unaczyniona – 80% wszystkich krwotoków nosa pochodzi z przegrody.","typ":"sciana","c":[{"id":"o-czesc-kostna","n":"część kostna","la":"pars ossea","i":"Lemiesz i blaszka pionowa kości sitowej.","typ":"czesc","c":[{"id":"o-lemiesz","n":"lemiesz","i":"Kość okładzinowa; tylna i dolna część kostnej przegrody; część tylna i przegroda między nozdrzami tylnymi zachowują symetryczne położenie.","typ":"kosc","s":"12–13, 15"},{"id":"o-blaszka-pionowa","n":"blaszka pionowa kości sitowej","la":"lamina perpendicularis ossis ethmoidalis","i":"Kość zastępcza; górna część kostnej przegrody; z nią łączy się brzeg tylno-górny chrząstki przegrody.","typ":"kosc","s":"6, 12–13"}],"s":"12–13, 24–25"},{"id":"o-czesc-chrzestna","n":"część chrzęstna","la":"pars cartilaginea","i":"Chrząstka przegrody nosa.","typ":"czesc","s":"12–13"},{"id":"o-czesc-bloniasta","n":"część błoniasta przegrody nosa","la":"pars membranacea septi nasi","i":"Albo skórna (część ruchoma): podwójna warstwa skóry między nozdrzami przednimi z odnogami przyśrodkowymi chrząstek skrzydłowych większych.","typ":"czesc","s":"4–5, 12–13"},{"id":"o-grzebien-przegrody","n":"grzebień przegrody","la":"crista septi","i":"Skośna listewka na wypukłej stronie wygiętej przegrody (wyrostek tylny chrząstki); tu przegroda najgrubsza; część przednia zwrócona ku małżowinie dolnej, część tylna wstępuje do wysokości małżowiny środkowej.","typ":"linia","s":"15, 18–19"},{"id":"o-narzad-przylemieszowy","n":"narząd przylemieszowy","la":"organon vomeronasale","i":"U człowieka szczątkowy: ślepy kanalik 2–9 mm otwierający się po obu stronach przedniego dolnego końca chrząstki przegrody; przylega chrząstka przylemieszowa.","typ":"czesc","s":"15"}],"x":["t-sitowa-przednia","tt-nosowe-tylne-przegrody","t-podniebienna-wieksza"],"s":"4–5, 12–13"},{"id":"o-sciana-boczna","n":"ściana boczna","i":"Wypuklona przez małżowiny nosowe: dolną, środkową i górną (często też najwyższą); pod nimi przewody nosowe. Niestałe (ok. 60%, nie rysowane): małżowina nosowa najwyższa i przewód nosowy najwyższy w górno-tylnej części ściany.","typ":"sciana","c":[{"id":"o-malzowina-dolna","n":"małżowina nosowa dolna","la":"concha nasalis inferior","i":"Najdłuższa; równoległa do dna, od progu nosa do rowka nosowo-gardłowego; koniec tylny ok. 1 cm przed brzegiem nozdrzy tylnych.","typ":"malzowina","c":[{"id":"o-md-koniec-przedni","n":"koniec przedni","i":"Ku tyłowi od nozdrzy przednich, na wysokości progu nosa.","typ":"czesc","s":"16–17"},{"id":"o-md-koniec-tylny","n":"koniec tylny","i":"W połowie wysokości nozdrzy tylnych, ok. 1 cm przed ich brzegiem; sięga do rowka nosowo-gardłowego.","typ":"czesc","s":"16–17, 22–23"},{"id":"o-md-wolny-brzeg","n":"wolny brzeg","i":"Leży tylko nieznacznie powyżej dna (u dziecka prawie przylega) – dojście do przewodu dolnego szczególnie wąskie.","typ":"brzeg","s":"16–17"}],"s":"16–17, 24–25"},{"id":"o-przewod-dolny","n":"przewód nosowy dolny","la":"meatus nasi inferior","i":"Między przyczepem małżowiny dolnej a dnem; wejście wąskie, z tyłu obszerniejszy. Uchodzi do niego przewód nosowo-łzowy; w jego przedłużeniu ku tyłowi – ujście gardłowe trąbki słuchowej.","typ":"przewod","c":[{"id":"o-otwor-nosowo-lzowy","n":"otwór dolny przewodu nosowo-łzowego","i":"Ok. 2,5 cm ku tyłowi od nozdrzy przednich, pod małżowiną dolną; wąski, szczelinowaty, skierowany ku tyłowi; przykryty fałdem łzowym.","typ":"otwor","s":"16–17, 24–25"},{"id":"o-fald-lzowy","n":"fałd łzowy","la":"plica lacrimalis","i":"Drobny fałd błony śluzowej przykrywający od strony przyśrodkowej ujście przewodu nosowo-łzowego.","typ":"czesc","s":"16–17"}],"s":"16–17, 24–25"},{"id":"o-malzowina-srodkowa","n":"małżowina nosowa środkowa","la":"concha nasalis media","i":"Szeroka, krótsza od dolnej – zaczyna się 1–2 cm za jej przednim końcem; koniec tylny na poziomie górnego brzegu nozdrzy tylnych; trzon zawiera nieraz komórki sitowe.","typ":"malzowina","c":[{"id":"o-ms-brzeg-przedni","n":"brzeg przedni","i":"Ustawiony często pod kątem prostym do brzegu dolnego; zaczyna się 1–2 cm za przednim końcem małżowiny dolnej.","typ":"brzeg","s":"16–17"},{"id":"o-ms-brzeg-dolny","n":"brzeg dolny","i":"Wolny brzeg małżowiny środkowej nad przewodem środkowym.","typ":"brzeg","s":"16–17"},{"id":"o-ms-koniec-tylny","n":"koniec tylny","i":"Na poziomie górnego brzegu nozdrzy tylnych.","typ":"czesc","s":"16–17"}],"s":"16–17, 24–25"},{"id":"o-grobla-nosa","n":"grobla nosa","la":"agger nasi","i":"Fałd biegnący łukowato ku dołowi w przedłużeniu przedniego końca nasady małżowiny środkowej; pozostałość odrębnej małżowiny.","typ":"czesc","s":"15"},{"id":"o-przewod-srodkowy","n":"przewód nosowy środkowy","la":"meatus nasi medius","i":"Najobszerniejszy, łatwo dostępny przez nozdrza; część przednia (zachyłek przedni) i tylna. Uchodzą: zatoka szczękowa, czołowa i komórki sitowe przednie – przeważnie przez rozwór półksiężycowaty. Niestały (ok. 10%, nie rysowany): otwór dodatkowy zatoki szczękowej, częściej w ciemiączku tylnym.","typ":"przewod","c":[{"id":"o-zachylek-przedni","n":"zachyłek przedni","la":"recessus anterior","i":"Mniejsza, wstępująca część przednia przewodu środkowego; w połowie przypadków uchodzi tu samodzielnie zatoka czołowa; uchodzi tu również parę komórek sitowych przednich.","typ":"czesc","s":"16–17, 20"},{"id":"o-przedsionek-przewodu-srodkowego","n":"przedsionek przewodu środkowego","la":"atrium meatus medii","i":"Wklęsłe pole pod groblą nosa do górnego brzegu małżowiny dolnej; ku tyłowi przechodzi w przewód środkowy.","typ":"obszar","s":"15"},{"id":"o-puszka-sitowa","n":"puszka sitowa","la":"bulla ethmoidalis","i":"Wielka komórka pneumatyczna w ścianie bocznej części tylnej przewodu środkowego (widoczna po usunięciu małżowiny środkowej).","typ":"czesc","s":"16–17"},{"id":"o-wyrostek-haczykowaty","n":"wyrostek haczykowaty","la":"processus uncinatus","i":"Szablowato zagięty, do przodu i poniżej puszki sitowej; jego szerokość odpowiada głębokości lejka sitowego.","typ":"czesc","s":"16–17"},{"id":"o-rozwor-polksiezycowaty","n":"rozwór półksiężycowaty","la":"hiatus semilunaris","i":"Szczelina między puszką sitową a wyrostkiem haczykowatym; ujście nosowe lejka sitowego – główne ujście zatok przewodu środkowego.","typ":"otwor","s":"16–17, 24–25"},{"id":"o-lejek-sitowy","n":"lejek sitowy","la":"infundibulum ethmoidale","i":"Lejkowata kieszonka błony śluzowej skierowana bocznie; przeważnie 3 otworki: dolny – zatoka szczękowa, środkowy – komórki sitowe przednie, przednio-górny (ok. połowa przypadków) – zatoka czołowa.","typ":"przewod","s":"16–19"},{"id":"o-ciemiaczka-nosowe","n":"ciemiączka nosowe","i":"Miejsca rozworu szczękowego bez kości – błona śluzowa zatoki zrasta się z błoną jamy nosowej; mniejsze przednie i większe tylne; zwykle tylko w przewodzie środkowym.","typ":"obszar","c":[{"id":"o-ciemiaczko-przednie","n":"ciemiączko przednie","la":"fonticulus nasalis anterior","i":"Mniejsze; do przodu od połączenia wyrostka haczykowatego z wyrostkiem sitowym małżowiny dolnej; bez kości – błona śluzowa zatoki szczękowej zrasta się z błoną śluzową jamy nosowej.","typ":"obszar","s":"18–19"},{"id":"o-ciemiaczko-tylne","n":"ciemiączko tylne","la":"fonticulus nasalis posterior","i":"Większe; do tyłu od tego połączenia, między częścią tylną wyrostka haczykowatego a przyczepem małżowiny dolnej.","typ":"obszar","s":"18–20"}],"s":"18–19"}],"s":"16–17, 24–25"},{"id":"o-malzowina-gorna","n":"małżowina nosowa górna","la":"concha nasalis superior","i":"Mniejsza od środkowej, przesunięta ku tyłowi; z przodu łączy się z małżowiną środkową.","typ":"malzowina","s":"18–19, 24–25"},{"id":"o-przewod-gorny","n":"przewód nosowy górny","la":"meatus nasi superior","i":"Wąski, ok. połowy długości środkowego; uchodzą do niego komórki sitowe tylne (1–2 otwory, czasem 4–5).","typ":"przewod","c":[{"id":"o-otwor-komorek-sitowych-tylnych","n":"otwór komórek sitowych tylnych","i":"Pojedynczy lub podwójny (czasem kilka otworków); prowadzi z komórek sitowych tylnych do przewodu nosowego górnego.","typ":"otwor","s":"18–20"}],"s":"18–20"},{"id":"o-zachylek-klinowo-sitowy","n":"zachyłek klinowo-sitowy","la":"recessus sphenoethmoidalis","i":"Pod sklepieniem, powyżej i ku tyłowi od małżowiny górnej lub najwyższej, do przodu od trzonu kości klinowej; w jego tylnej ścianie otwór zatoki klinowej.","typ":"czesc","s":"15, 20"},{"id":"o-rowek-nosowo-gardlowy","n":"rowek nosowo-gardłowy","la":"sulcus nasopharyngeus","i":"Ogranicza bocznie przewód nosowo-gardłowy; do niego sięga tylny koniec małżowiny dolnej; do przodu od jego górnego końca otwór klinowo-podniebienny.","typ":"linia","s":"15–17"},{"id":"o-rozwor-szczekowy","n":"rozwór szczękowy","la":"hiatus maxillaris","i":"Obszerny otwór kostny trzonu szczęki zwężony przylegającymi kośćmi; poniżej przyczepu małżowiny dolnej całkowicie przykryty (cienka blaszka małżowiny i kości podniebiennej).","typ":"otwor","s":"18–19"},{"id":"o-otwor-klinowo-podniebienny","n":"otwór klinowo-podniebienny","la":"foramen sphenopalatinum","i":"Do przodu od górnego końca rowka nosowo-gardłowego, pod błoną śluzową; przez niego tylne naczynia i nerwy nosa (t. klinowo-podniebienna).","typ":"otwor","x":["t-klinowo-podniebienna","z-klinowo-podniebienna"],"s":"15, 22–23"},{"id":"o-rowek-wechowy","n":"rowek węchowy","la":"sulcus olfactorius","i":"Wąska rynienka do przodu od grobli nosa, wzdłuż wewnętrznej powierzchni grzbietu nosa od przedsionka do sklepienia.","typ":"linia","s":"15"}],"s":"15–17"},{"id":"o-przewod-wspolny","n":"przewód nosowy wspólny","la":"meatus nasi communis","i":"Przestrzeń między wolnymi powierzchniami małżowin a przegrodą nosa, w której łączą się wszystkie przewody nosowe.","typ":"przewod","s":"15, 24–25"},{"id":"o-przewod-nosowo-gardlowy","n":"przewód nosowo-gardłowy","la":"meatus nasopharyngeus","i":"Do niego uchodzą ku tyłowi przewody nosowe i zachyłek klinowo-sitowy; przez nozdrza tylne łączy się z gardłem; bocznie rowek nosowo-gardłowy.","typ":"przewod","s":"15, 24–25"},{"id":"o-nozdrza-tylne","n":"nozdrza tylne","la":"choanae","i":"Dwa czworoboczne otwory obok siebie: wys. ok. 30 mm, szer. ok. 15 mm; łączą jamę nosową z częścią nosową gardła.","typ":"otwor","s":"4–5, 12–13"},{"id":"o-blona-sluzowa-jamy-nosowej","n":"błona śluzowa jamy nosowej","i":"Wyścieła jamę nosową i zatoki; okolica oddechowa (większa) i węchowa (górny odcinek). Ruch migawek ku gardłu.","typ":"obszar","c":[{"id":"o-okolica-oddechowa","n":"okolica oddechowa","la":"regio respiratoria","i":"Większa część błony śluzowej: nabłonek oddechowy (wielorzędowy migawkowy z komórkami kubkowymi), gruczoły nosowe; ogrzewa, nawilża i oczyszcza powietrze. Na wypukłej powierzchni małżowiny środkowej i dolnej oraz na dolnych 2/3 przegrody bogato unaczyniona i wyposażona w gruczoły – czerwonawa i gruba; na dnie oraz w przewodzie nosowym środkowym i dolnym uboga w naczynia i gruczoły – blada i cienka.","typ":"obszar","c":[{"id":"o-nablonek-oddechowy","n":"nabłonek oddechowy","i":"Wielorzędowy migawkowy z licznymi komórkami kubkowymi; od progu nosa zastępuje nabłonek płaski; ruch migawek ku gardłu.","typ":"warstwa","s":"22–23"},{"id":"o-blaszka-wlasciwa-nosa","n":"blaszka właściwa","i":"Splot pęczków włókien klejodajnych i sprężystych z limfocytami; bez brodawek, odgraniczona grubą błoną podstawową; spoczywa na okostnej/ochrzęstnej.","typ":"warstwa","s":"20, 22–23"},{"id":"o-gruczoly-nosowe","n":"gruczoły nosowe","la":"glandulae nasales","i":"Liczne rozgałęzione gruczoły cewkowo-pęcherzykowe w głębi blaszki właściwej; śluz nosowy zwilża powietrze i wiąże pył; wspomagane przez komórki kubkowe.","typ":"gruczoly","s":"20"},{"id":"o-sploty-jamiste","n":"sploty jamiste małżowin","la":"plexus cavernosi concharum","i":"Gęste sieci żylne blaszki właściwej, najsilniejsze na małżowinie dolnej; ogrzewają powietrze; przy wypełnieniu błona śluzowa grubieje do 3–5 mm.","typ":"obszar","s":"20"}],"s":"4–5, 20"},{"id":"o-okolica-wechowa","n":"okolica węchowa","la":"regio olfactoria","i":"Niewielka: małżowina górna i najwyższa z przewodami, nieznaczny odcinek małżowiny środkowej i przeciwległa część przegrody; żółtawa; nabłonek węchowy (bez migawek); w blaszce właściwej drobne, cewkowe gruczoły węchowe (glandulae olfactoriae) wydzielające płyn surowiczy.","typ":"obszar","s":"4–5, 22–23"}],"s":"4–5, 20"},{"id":"o-naczynia-jamy-nosowej","n":"naczynia i nerwy jamy nosowej","i":"Tętnice: z t. ocznej – t. sitowa przednia (przednia część ściany bocznej i przegrody) i t. sitowa tylna (okolica małżowiny górnej); z t. szczękowej – t. klinowo-podniebienna przez otwór klinowo-podniebienny: tt. nosowe tylne boczne (małżowina środkowa i dolna) i tt. nosowe tylne przegrody (jedna przez kanał przysieczny do t. podniebiennej większej). Przegroda szczególnie unaczyniona – 80% krwotoków nosa. Żyły – jak tętnice: z przodu i góry żż. sitowe do ż. ocznej górnej, z tyłu i dołu do splotu skrzydłowego. Liczne zespolenia z tętnicami nosa zewnętrznego, twarzy i oczodołu. Naczynia chłonne: do węzłów pozagardłowych (do przodu od trzonu 2. kręgu) i do węzłów podżuchwowych; dalsza stacja – węzły chłonne szyjne głębokie górne. Nerwy okolicy oddechowej: przedni, mniejszy odcinek ściany bocznej i przegrody – gałęzie nosowe przednie z pierwszej gałęzi n. trójdzielnego (drogą n. nosowo-rzęskowego i sitowego przedniego); pozostała, większa część – gałęzie nosowe tylne z drugiej gałęzi (ze zwoju skrzydłowo-podniebiennego), najgrubszy z nich n. nosowo-podniebienny biegnie na przegrodzie do przodu i ku dołowi w kierunku otworu przysiecznego; nerwy te wiodą też włókna współczulne i przywspółczulne do naczyń i gruczołów. Okolica węchowa – włókna węchowe do nerwów węchowych.","typ":"naczynia","x":["t-oczna","t-sitowa-przednia","t-sitowa-tylna","t-szczekowa","t-klinowo-podniebienna","tt-nosowe-tylne-boczne","tt-nosowe-tylne-przegrody","t-podniebienna-wieksza","z-sitowe","z-oczna-gorna","z-splot-skrzydlowy","z-klinowo-podniebienna"],"s":"22–25"}],"s":"4–5, 12–13"},{"id":"o-zatoki-przynosowe","n":"zatoki przynosowe","la":"sinus paranasales","i":"Wypustki błony śluzowej wrastające w kości: czołowa, szczękowa, klinowa i sitowe (po każdej stronie). Pojemność wszystkich ok. 80 cm³ – 2× więcej niż jamy nosowej; błona śluzowa cieńsza, bledsza, uboga w gruczoły. Unerwienie błony śluzowej: zatoka szczękowa – włókna drugiej gałęzi n. trójdzielnego, pozostałe zatoki – włókna pierwszej gałęzi.","typ":"narzad","r":"nos","c":[{"id":"o-zatoka-szczekowa","n":"zatoka szczękowa","la":"sinus maxillaris","i":"W trzonie szczęki; największa. Uchodzi przez lejek sitowy do rozworu półksiężycowatego przewodu środkowego; ujście pod sklepieniem zatoki – odpływ niekorzystny. Dno odpowiada korzeniom zębów trzonowych i przedtrzonowych.","typ":"zatoka","c":[{"id":"o-otwor-zatoki-szczekowej","n":"otwór zatoki szczękowej","la":"apertura sinus maxillaris","i":"W najwyższym punkcie zatoki; prowadzi przez lejek sitowy do rozworu półksiężycowatego.","typ":"otwor","s":"18–19"}],"s":"18–20"},{"id":"o-zatoka-czolowa","n":"zatoka czołowa","la":"sinus frontalis","i":"W kości czołowej; bardzo zmienna, zwykle asymetryczna; wyjątkowo może jej nie być (obustronnie lub z jednej strony). Ujście na dnie zatoki – odpływ korzystny, ale ukryte.","typ":"zatoka","c":[{"id":"o-ujscie-zatoki-czolowej","n":"ujście zatoki czołowej","i":"W połowie przypadków przez lejek sitowy do rozworu półksiężycowatego, w połowie samodzielnie do zachyłka przedniego przewodu nosowego środkowego.","typ":"otwor","s":"16–17, 20"}],"s":"20, 24–25"},{"id":"o-zatoki-sitowe","n":"zatoki sitowe","la":"sinus ethmoidales","i":"Komórki sitowe (średnio 7–9, od 3 do 18) tworzą błędnik sitowy między oczodołem a górną częścią ściany bocznej jamy nosowej; granica grup – otwór sitowy przedni.","typ":"zatoka","c":[{"id":"o-komorki-sitowe-przednie","n":"komórki sitowe przednie","la":"cellulae ethmoidales anteriores","i":"2–8; uchodzą do przewodu nosowego środkowego: do zachyłka przedniego, lejka sitowego i powyżej puszki sitowej.","typ":"zatoka","s":"20, 24–25"},{"id":"o-komorki-sitowe-tylne","n":"komórki sitowe tylne","la":"cellulae ethmoidales posteriores","i":"1–7; uchodzą powyżej małżowiny środkowej do przewodu nosowego górnego, często także najwyższego.","typ":"zatoka","s":"20, 24–25"}],"s":"20"},{"id":"o-zatoka-klinowa","n":"zatoka klinowa","la":"sinus sphenoidalis","i":"W trzonie kości klinowej; prawa i lewa przedzielone przegrodą, zwykle asymetryczne. Sąsiedztwo: t. szyjna wewnętrzna, n. wzrokowy, przysadka.","typ":"zatoka","c":[{"id":"o-otwor-zatoki-klinowej","n":"otwór zatoki klinowej","la":"apertura sinus sphenoidalis","i":"W ścianie przedniej, do zachyłka klinowo-sitowego; średnio 14 mm nad dnem zatoki – odpływ niekorzystny.","typ":"otwor","s":"15, 20"}],"s":"20, 24–25"}],"s":"18–19, 24–25"},{"id":"o-gardlo","n":"gardło","i":"Wspólna droga pokarmowa i oddechowa. W części ustnej krzyżują się drogi: pokarmowa kieruje się ku tyłowi, oddechowa do przodu w obręb krtani; prąd powietrza w gardle załamuje się prawie pod kątem prostym ku wejściu do krtani.","typ":"narzad","r":"nos","c":[{"id":"o-czesc-nosowa-gardla","n":"część nosowa gardła","i":"Górna część gardła; prowadzą do niej nozdrza tylne; w ścianie bocznej z prawej i lewej strony ujście gardłowe trąbki słuchowej.","typ":"czesc","c":[{"id":"o-ujscie-gardlowe-trabki","n":"ujście gardłowe trąbki słuchowej","i":"W ścianie bocznej części nosowej gardła, w przedłużeniu przewodu nosowego dolnego ku tyłowi; przewietrza jamę bębenkową.","typ":"otwor","s":"2, 16–17"}],"s":"2, 12–13"},{"id":"o-czesc-ustna-gardla","n":"część ustna gardła","i":"Środkowa część gardła; cieśnią gardła łączy się z jamą ustną; tu krzyżuje się droga oddechowa z drogą pokarmową.","typ":"czesc","s":"2"},{"id":"o-czesc-krtaniowa-gardla","n":"część krtaniowa gardła","i":"Dolna część gardła, ku tyłowi od krtani – jej ściana przednia jest równocześnie ścianą tylną krtani; jej częścią składową jest zachyłek gruszkowaty.","typ":"czesc","r":"krtan","c":[{"id":"o-zachylek-gruszkowaty","n":"zachyłek gruszkowaty","la":"recessus piriformis","i":"Część dolnej części gardła bocznie od wejścia do krtani, objęta chrząstką tarczowatą. Gałąź wewnętrzna n. krtaniowego górnego (biegnąca z t. krtaniową górną) wytwarza w nim mały fałd błony śluzowej (plica nervi laryngei).","typ":"czesc","s":"44–45, 50–51"}],"s":"28–29, 44–45"}],"s":"2, 16–17"}],"s":"2, 4–5"},{"id":"o-drogi-dolne","n":"drogi oddechowe dolne","i":"Począwszy od wejścia do krtani: krtań, tchawica, oskrzela główne prawe i lewe oraz ich rozgałęzienia wewnątrz płuc prowadzące do powierzchni oddechowej; do dróg oddechowych dolnych zalicza się też płuca. Ściany usztywnione chrząstkami – światło stale otwarte.","typ":"droga","r":"krtan","c":[{"id":"o-krtan","n":"krtań","la":"larynx","i":"Górny odcinek dróg oddechowych dolnych, dł. 4–6 cm; narząd głosowy; trójścienna piramida podstawą ku górze. U dorosłego mężczyzny od C4 (brzeg górny nagłośni) do C7 (dolny brzeg chrząstki pierścieniowatej), wcięcie tarczowe górne – C5; u kobiet wyżej (C3–C6), u noworodka C2–C4. Z przodu blaszka przedtchawicza i blaszka powierzchowna powięzi szyi oraz skóra; powierzchnie przednio-boczne przykryte częściowo płatami bocznymi gruczołu tarczowego, mięśniami podgnykowymi i zwieraczem dolnym gardła; z tyłu część krtaniowa gardła; wzdłuż brzegów tylnych wielkie naczynia szyi i n. błędny. Umocowana przejściem w tchawicę i w gardło oraz mięśniami, błonami i więzadłami (z kością gnykową i nasadą języka oraz z klatką piersiową). Największy zakres ruchów ku górze 2–3 cm (łykanie, mowa, śpiew); ruchy boczne tylko bierne.","typ":"narzad","r":"krtan","c":[{"id":"o-szkielet-krtani","n":"szkielet krtani","i":"3 chrząstki nieparzyste (tarczowata, pierścieniowata, nagłośniowa) i 3 parzyste (nalewkowate, rożkowate, klinowate) oraz drobne trzeszczkowate. Tarczowata, pierścieniowata i nalewkowate są w ścisłym związku z aparatem głosowym; nagłośniowa, rożkowate i klinowate – podpora fałdów i wyniosłości u wejścia do krtani. Szkliste (tarczowata, pierścieniowata, większość nalewkowatych) kostnieją: u mężczyzn od ok. 20 r.ż., u kobiet później (ok. 22 r.ż.) i mniej kompletnie; najwcześniej tarczowata; sprężyste nie kostnieją. Niestałe (nie rysowane): chrząstki klinowate (guzek klinowaty może występować i bez nich) oraz chrząstki trzeszczkowate (z wyjątkiem prawie stałych chrząstek ziarnowatych).","typ":"grupa-chrzastek","r":"krtan","c":[{"id":"o-chrzastka-tarczowata","n":"chrząstka tarczowata","la":"cartilago thyroidea","i":"Największa; 2 czworoboczne płytki połączone z przodu pod kątem otwartym ku tyłowi (mężczyzna ok. 90°, kobieta zwykle nie mniej niż 120°). Wzdłuż brzegu górnego – błona tarczowo-gnykowa, do brzegu dolnego – więzadło pierścienno-tarczowe. Niestały (ok. ¼ przypadków, nie rysowany): otwór tarczowy poniżej guzka górnego.","typ":"chrzastka","c":[{"id":"o-plytka-tarczowatej","n":"płytka","la":"lamina","i":"Prawa i lewa, czworoboczne; powierzchnia zewnętrzna podzielona kresą skośną na pole przednie większe i tylne mniejsze.","typ":"czesc","s":"30–31, 66"},{"id":"o-wyniosc-krtaniowa","n":"wyniosłość krtaniowa","la":"prominentia laryngea","i":"Kąt chrząstki z wcięciem tarczowym górnym; u mężczyzny wyraźna pod skórą (jabłko Adama), u kobiet bardzo nieznaczna.","typ":"czesc","s":"26–27, 30–31"},{"id":"o-wciecie-tarczowe-gorne","n":"wcięcie tarczowe górne","la":"incisura thyroidea superior","i":"Głębokie wcięcie między łukowato ściętymi narożnikami przednimi górnymi płytek; odpowiada części środkowej 5. kręgu szyjnego.","typ":"czesc","s":"28–31"},{"id":"o-kat-tarczowatej","n":"kąt","la":"angulus","i":"Połączenie przednich brzegów płytek wąskim pasmem chrząstkowym (cartilago intrathyroidea); otwarty ku tyłowi: mężczyzna ok. 90°, kobieta zwykle nie mniej niż 120°, dziecko – łagodny łuk.","typ":"kat","s":"30–31"},{"id":"o-powierzchnia-zewnetrzna-tarcz","n":"powierzchnia zewnętrzna","i":"Każdej płytki; kresa skośna dzieli ją na pole przednie większe i tylne mniejsze.","typ":"powierzchnia","s":"30–31"},{"id":"o-powierzchnia-wewnetrzna-tarcz","n":"powierzchnia wewnętrzna","i":"Gładka, u góry i z tyłu wklęsła, pokryta błoną śluzową; w kącie przyczepiają się: w górnej części więzadło tarczowo-nagłośniowe, poniżej po obu stronach więzadło kieszonki krtaniowej i więzadło głosowe oraz mięśnie: tarczowo-nalewkowy, tarczowo-nagłośniowy i m. głosowy.","typ":"powierzchnia","s":"30–31"},{"id":"o-brzeg-gorny-tarcz","n":"brzeg górny","i":"W przednim odcinku wypukły ku górze, w tylnym ku dołowi; wzdłuż całego brzegu przyczepia się błona tarczowo-gnykowa.","typ":"brzeg","s":"30–31"},{"id":"o-brzeg-dolny-tarcz","n":"brzeg dolny","i":"Z przodu prosty i poziomy; obniża się do guzka tarczowego dolnego, za nim wcina się łukowato ku górze; pośrodku więzadło pierścienno-tarczowe.","typ":"brzeg","s":"30–31"},{"id":"o-brzeg-tylny-tarcz","n":"brzeg tylny","i":"Zgrubiały, zaokrąglony, lekko wklęsły; przyczep m. podniebienno-gardłowego; przechodzi ku górze w róg górny, ku dołowi w róg dolny.","typ":"brzeg","s":"30–31"},{"id":"o-kresa-skosna","n":"kresa skośna","la":"linea obliqua","i":"Skośnie ku dołowi i do przodu od guzka tarczowego górnego do dolnego; przyczep m. mostkowo-tarczowego, tarczowo-gnykowego i części tarczowo-gardłowej zwieracza dolnego gardła.","typ":"linia","s":"30–31"},{"id":"o-guzek-tarczowy-gorny","n":"guzek tarczowy górny","la":"tuberculum thyroideum superius","i":"Górny koniec kresy skośnej.","typ":"czesc","s":"30–31"},{"id":"o-guzek-tarczowy-dolny","n":"guzek tarczowy dolny","la":"tuberculum thyroideum inferius","i":"Dolny koniec kresy skośnej na brzegu dolnym; nieco mniejszy.","typ":"czesc","s":"30–31"},{"id":"o-rog-gorny","n":"róg górny","la":"cornu superius","i":"Większy, ku górze; zakończenie – przyczep więzadła tarczowo-gnykowego bocznego.","typ":"czesc","s":"30–31, 66"},{"id":"o-rog-dolny","n":"róg dolny","la":"cornu inferius","i":"Krótszy i grubszy, nieco przyśrodkowo; po stronie przyśrodkowej kończy się małą, okrągławą powierzchnią dla stawu pierścienno-tarczowego.","typ":"czesc","s":"30–33"}],"s":"30–33"},{"id":"o-chrzastka-pierscieniowata","n":"chrząstka pierścieniowata","la":"cartilago cricoidea","i":"Pierścień sygnetowy: łuk z przodu, płytka z tyłu; mniejsza, ale grubsza i mocniejsza od tarczowatej. Brzeg dolny – więzadłem pierścienno-tchawiczym do 1. chrząstki tchawicy; łuk wyczuwalny pod skórą.","typ":"chrzastka","c":[{"id":"o-luk-pierscieniowatej","n":"łuk","la":"arcus","i":"Węższa część przednia; z przodu niski, ku tyłowi coraz wyższy; do powierzchni bocznej przyczepia się m. pierścienno-tarczowy, ku tyłowi od niego część pierścienno-gardłowa zwieracza dolnego gardła.","typ":"czesc","s":"32–35"},{"id":"o-plytka-pierscieniowatej","n":"płytka","la":"lamina","i":"Szersza część tylna, czworoboczna; z tyłu grzebień pośrodkowy (przyczep mięśniówki przełyku) i po bokach pola m. pierścienno-nalewkowego tylnego; na brzegu bocznym powierzchnia stawowa dla rogu dolnego chrząstki tarczowatej.","typ":"czesc","c":[{"id":"o-grzebien-posrodkowy","n":"grzebień pośrodkowy","i":"Na tylnej powierzchni płytki; przyczep włókien mięśniówki podłużnej przełyku; po bokach wklęsłe pola m. pierścienno-nalewkowego tylnego.","typ":"linia","s":"32–33"},{"id":"o-powierzchnia-stawowa-nalewkowa","n":"powierzchnia stawowa nalewkowa","la":"facies articularis arytenoidea","i":"Owalna, wypukła, opada skośnie na zewnątrz na brzegu górnym płytki – staw pierścienno-nalewkowy.","typ":"czesc","s":"32–35"}],"s":"32–33, 66"},{"id":"o-brzeg-gorny-pierscien","n":"brzeg górny","i":"Biegnie skośnie ku tyłowi i ku górze; pośrodku więzadło pierścienno-tarczowe, bocznie stożek sprężysty i m. pierścienno-nalewkowy boczny.","typ":"brzeg","s":"34–35"},{"id":"o-brzeg-dolny-pierscien","n":"brzeg dolny","i":"Mniej więcej poziomy; więzadłem pierścienno-tchawiczym łączy się z górną chrząstką tchawicy.","typ":"brzeg","s":"34–35"}],"s":"32–35"},{"id":"o-chrzastki-nalewkowate","n":"chrząstki nalewkowate","la":"cartilagines arytenoideae","i":"Parzyste trójścienne ostrosłupy na brzegu górnym płytki chrząstki pierścieniowatej; podstawa, 3 powierzchnie i szczyt. Szkliste z wyjątkiem wyrostka głosowego i często szczytu.","typ":"chrzastka","c":[{"id":"o-podstawa-nalewkowatej","n":"podstawa","i":"Położona nieco skośnie; owalna wklęsła powierzchnia (panewka) stawu pierścienno-nalewkowego; z tylnego bocznego kąta wyrostek mięśniowy, z przedniego – głosowy.","typ":"czesc","s":"34–35"},{"id":"o-powierzchnia-tylna-nalewk","n":"powierzchnia tylna","la":"facies posterior","i":"Trójkątna i wklęsła; wzdłuż brzegu bocznego przyczepiają się mm. nalewkowe poprzeczny i skośny.","typ":"powierzchnia","s":"34–35"},{"id":"o-powierzchnia-przysrodkowa-nalewk","n":"powierzchnia przyśrodkowa","la":"facies medialis","i":"Wąska, równa, ustawiona strzałkowo; boczna granica części międzychrząstkowej szpary głośni.","typ":"powierzchnia","s":"34–35"},{"id":"o-powierzchnia-przednio-boczna","n":"powierzchnia przednio-boczna","i":"Ze wzgórkiem, grzebieniem łukowatym, dołkiem trójkątnym i dołkiem podłużnym.","typ":"powierzchnia","c":[{"id":"o-wzgorek","n":"wzgórek","la":"colliculus","i":"Mały guzek na powierzchni przednio-bocznej poniżej szczytu; początek grzebienia łukowatego.","typ":"czesc","s":"36–37"},{"id":"o-grzebien-lukowaty","n":"grzebień łukowaty","la":"crista arcuata","i":"Listewka od wzgórka ku tyłowi, potem do przodu i do dołu do wyrostka głosowego; oddziela dołek trójkątny od podłużnego.","typ":"linia","s":"36–37"},{"id":"o-dolek-trojkatny","n":"dołek trójkątny","la":"fovea triangularis","i":"Głęboki, wypełniony gruczołami śluzowymi; do jego brzegu przyśrodkowego przyczepia się więzadło kieszonki krtaniowej.","typ":"czesc","s":"36–37, 43–44"},{"id":"o-dolek-podluzny","n":"dołek podłużny","la":"fovea oblonga","i":"Większe, płytsze wgłębienie poniżej grzebienia łukowatego.","typ":"czesc","s":"36–37"}],"s":"34–35"},{"id":"o-wyrostek-miesniowy","n":"wyrostek mięśniowy","la":"processus muscularis","i":"Krótki, szeroki, tępy; z tylnego bocznego kąta podstawy bocznie; z tyłu m. pierścienno-nalewkowy tylny, z przodu boczny.","typ":"czesc","s":"36–37"},{"id":"o-wyrostek-glosowy","n":"wyrostek głosowy","la":"processus vocalis","i":"Ostry, dość długi, z przedniego kąta podstawy do przodu; sprężysty; przyczep więzadła głosowego.","typ":"czesc","s":"36–37, 66"},{"id":"o-szczyt-nalewkowatej","n":"szczyt","la":"apex","i":"Albo wierzchołek – zagięty ku tyłowi i przyśrodkowo; łączy się z chrząstką rożkowatą.","typ":"czesc","s":"36–37"}],"s":"34–37"},{"id":"o-chrzastki-rozkowate","n":"chrząstki rożkowate","la":"cartilagines corniculatae","i":"Dwie małe stożkowate grudki żółtawej chrząstki sprężystej na szczycie chrząstek nalewkowatych; wywołują guzek rożkowaty.","typ":"chrzastka","s":"36–37, 66"},{"id":"o-chrzastka-naglosniowa","n":"chrząstka nagłośniowa","la":"cartilago epiglottica","i":"Nieparzysta, sprężysta; kształt siodełka roweru; za nasadą języka, kością gnykową i błoną tarczowo-gnykową; wstępuje stromo, esowato wygięta. Podpora nagłośni.","typ":"chrzastka","c":[{"id":"o-powierzchnia-przednia-nagl","n":"powierzchnia przednia","i":"Językowa, lekko wypukła; na wysokości kości gnykowej odchodzi od niej więzadło gnykowo-nagłośniowe; część podgnykowa graniczy z ciałem tłuszczowym krtani.","typ":"powierzchnia","s":"36–37"},{"id":"o-powierzchnia-tylna-nagl","n":"powierzchnia tylna","i":"Krtaniowa; poprzecznie wklęsła, strzałkowo u góry wklęsła, u dołu wypukła; usiana dołkami z gruczołami.","typ":"powierzchnia","s":"36–37"},{"id":"o-brzegi-boczne-nagl","n":"brzegi boczne","i":"Cieńsze od części pośrodkowej, zwrócone nieco ku tyłowi; od nich fałdy nalewkowo-nagłośniowe i gardłowo-nagłośniowe.","typ":"brzeg","s":"36–37"},{"id":"o-czesc-nadgnykowa","n":"część nadgnykowa","i":"Mniejsza górna część powyżej kości gnykowej; wnika do gardła, szeroko zaokrąglona ogranicza wejście do krtani z przodu i od góry.","typ":"czesc","s":"36–37"},{"id":"o-czesc-podgnykowa","n":"część podgnykowa","i":"Większa dolna część za i poniżej kości gnykowej; zwęża się w szypułkę nagłośni.","typ":"czesc","s":"36–37"},{"id":"o-szypulka-naglosni","n":"szypułka nagłośni","la":"petiolus epiglottidis","i":"Zwężony dolny koniec chrząstki; więzadłem tarczowo-nagłośniowym do tylnej powierzchni kąta chrząstki tarczowatej.","typ":"czesc","s":"36–37"}],"s":"36–37, 66"},{"id":"o-chrzastka-ziarnowata","n":"chrząstka ziarnowata","la":"cartilago triticea","i":"Drobna, prawie stale w więzadle tarczowo-gnykowym bocznym; pozostałość chrzęstnego połączenia rogu górnego z rogiem większym kości gnykowej.","typ":"chrzastka","s":"36–37, 39–40"}],"s":"30–31, 36–37"},{"id":"o-polaczenia-chrzastek-krtani","n":"połączenia chrząstek krtani","i":"Połączenia ścisłe i stawowe; połączenia błoniaste i więzadłowe z tworami sąsiednimi (kość gnykowa, nasada języka, gardło, tchawica) i wewnątrz krtani.","typ":"grupa-polaczen","r":"krtan","c":[{"id":"o-staw-pierscienno-nalewkowy","n":"staw pierścienno-nalewkowy","la":"articulatio cricoarytenoidea","i":"Główka na górnym bocznym kącie płytki chrząstki pierścieniowatej, panewka na podstawie chrząstki nalewkowatej; zbliżony do eliptycznego. Ruchy ślizgowe przywodzenia i odwodzenia oraz obrotowe; przywodzenie łączy się z obrotem do wewnątrz.","typ":"staw","c":[{"id":"o-wiezadlo-pierscienno-nalewkowe-tylne","n":"więzadło pierścienno-nalewkowe tylne","la":"ligamentum cricoarytenoideum posterius","i":"Sprężyste; wzmacnia ścianę tylną i przyśrodkową torebki; chroni przed ześlizgnięciem; sprowadza wyrostek głosowy w położenie pośrednie (spoczynkowe).","typ":"wiezadlo","s":"39–40"}],"s":"39–40, 66"},{"id":"o-staw-pierscienno-tarczowy","n":"staw pierścienno-tarczowy","la":"articulatio cricothyroidea","i":"Rodzaj stawu kulistego: róg dolny chrząstki tarczowatej – brzeg boczny płytki chrząstki pierścieniowatej; torebka wzmocniona więzadłami rogowo-pierściennymi (przednim, bocznym i tylnym). Ruchy wokół wspólnej osi poprzecznej zmieniają odległość nalewkowatych od tarczowatej – napinają lub rozluźniają więzadła głosowe.","typ":"staw","c":[{"id":"o-wiezadlo-rogowo-pierscienne-przednie","n":"więzadło rogowo-pierścienne przednie","la":"ligamentum ceratocricoideum anterius","i":"Sprężyste wzmocnienie torebki stawu pierścienno-tarczowego (od przodu).","typ":"wiezadlo","s":"39–41"},{"id":"o-wiezadlo-rogowo-pierscienne-boczne","n":"więzadło rogowo-pierścienne boczne","la":"ligamentum ceratocricoideum laterale","i":"Sprężyste wzmocnienie torebki stawu pierścienno-tarczowego (z boku).","typ":"wiezadlo","s":"39–41"},{"id":"o-wiezadlo-rogowo-pierscienne-tylne","n":"więzadło rogowo-pierścienne tylne","la":"ligamentum ceratocricoideum posterius","i":"Sprężyste wzmocnienie torebki stawu pierścienno-tarczowego (od tyłu).","typ":"wiezadlo","s":"39–41"}],"s":"39–40, 66"},{"id":"o-wiezozrost-nalewkowo-rozkowy","n":"więzozrost nalewkowo-rożkowy","la":"syndesmosis arycorniculata","i":"Luźne połączenie wierzchołka chrząstki nalewkowatej z rożkowatą; bywa chrząstkowe lub stawowe.","typ":"wiezadlo","s":"36–37, 39–40"},{"id":"o-blona-tarczowo-gnykowa","n":"błona tarczowo-gnykowa","la":"membrana thyrohyoidea","i":"Między brzegiem tylnym trzonu i rogami większymi kości gnykowej a brzegiem górnym chrząstki tarczowatej; zawiesza krtań. Otwór, przez który przechodzą zwykle naczynia krtaniowe górne i gałąź wewnętrzna n. krtaniowego górnego. Między błoną, kością gnykową a przyczepami m. mostkowo-gnykowego i m. tarczowo-gnykowego prawie stale kaletki maziowe.","typ":"blona","c":[{"id":"o-wiezadlo-tarczowo-gnykowe-posrodkowe","n":"więzadło tarczowo-gnykowe pośrodkowe","la":"ligamentum thyrohyoideum medianum","i":"Sprężyste wzmocnienie pośrodkowej części błony; przednia ściana przestrzeni z ciałem tłuszczowym krtani.","typ":"wiezadlo","s":"39–41"},{"id":"o-wiezadlo-tarczowo-gnykowe-boczne","n":"więzadło tarczowo-gnykowe boczne","la":"ligamentum thyrohyoideum laterale","i":"Wzmocnienie brzegu bocznego błony między wierzchołkami rogu górnego chrząstki tarczowatej i rogu większego kości gnykowej; bardzo często zawiera małą chrząstkę ziarnowatą.","typ":"wiezadlo","s":"39–40"},{"id":"o-otwor-naczyn-krtaniowych","n":"otwór dla naczyń krtaniowych górnych","i":"W błonie tarczowo-gnykowej; przechodzą zwykle naczynia krtaniowe górne i gałąź wewnętrzna n. krtaniowego górnego.","typ":"otwor","x":["t-krtaniowa-gorna","z-krtaniowa-gorna"],"s":"39–41"}],"s":"26–27, 39–40"},{"id":"o-wiezadlo-gnykowo-naglosniowe","n":"więzadło gnykowo-nagłośniowe","la":"ligamentum hyoepiglotticum","i":"Szeroka sprężysta blaszka od powierzchni przedniej chrząstki nagłośniowej poziomo do trzonu kości gnykowej; górna granica przestrzeni z ciałem tłuszczowym krtani.","typ":"wiezadlo","s":"36–37, 39–40"},{"id":"o-cialo-tluszczowe-krtani","n":"ciało tłuszczowe krtani","la":"corpus adiposum laryngis","i":"W trójkątnej przestrzeni: u góry więzadło gnykowo-nagłośniowe, z przodu więzadło tarczowo-gnykowe pośrodkowe, z tyłu nagłośnia; przy łykaniu mm. tarczowo-gnykowe pociągają chrząstkę tarczowatą ku kości gnykowej – ciało tłuszczowe skraca się i pogrubia, uciska na część podgnykową nagłośni i przesuwa ją ku tyłowi.","typ":"obszar","s":"41"},{"id":"o-wiezadlo-jezykowo-naglosniowe","n":"więzadło językowo-nagłośniowe","la":"ligamentum glossoepiglotticum","i":"Sprężyste pasmo powyżej więzadła gnykowo-nagłośniowego, od chrząstki nagłośniowej do nasady języka – w fałdzie językowo-nagłośniowym pośrodkowym.","typ":"wiezadlo","s":"41"},{"id":"o-wiezadlo-pierscienno-tchawicze","n":"więzadło pierścienno-tchawicze","la":"ligamentum cricotracheale","i":"Krótka sprężysta błona o pionowych włóknach od dolnego brzegu chrząstki pierścieniowatej do 1. chrząstki tchawicy.","typ":"wiezadlo","s":"34–35, 41"},{"id":"o-wiezadla-rozkowo-gardlowe","n":"więzadła rożkowo-gardłowe","la":"ligamenta corniculopharyngea","i":"Parzyste cienkie pasma sprężyste od wierzchołka chrząstki rożkowatej ku dołowi, do tyłu od mm. nalewkowych, do błony śluzowej przedniej ściany gardła.","typ":"wiezadlo","s":"41"},{"id":"o-wiezadlo-pierscienno-gardlowe","n":"więzadło pierścienno-gardłowe","la":"ligamentum cricopharyngeum","i":"Cienkie nieparzyste pasmo sprężyste od górnego brzegu chrząstki pierścieniowatej do przedniej ściany gardła; zwykle z więzadłami rożkowo-gardłowymi tworzy więzadło kształtu litery Y.","typ":"wiezadlo","s":"41"},{"id":"o-blona-wloknisto-sprezysta","n":"błona włóknisto-sprężysta krtani","la":"membrana fibroelastica laryngis","i":"Część dolna – stożek sprężysty, część górna – błona czworokątna; między nimi wejście do kieszonki krtaniowej.","typ":"blona","c":[{"id":"o-stozek-sprezysty","n":"stożek sprężysty","la":"conus elasticus","i":"Przedłużenie sprężystej cewy tchawicy: z dolnej połowy kąta chrząstki tarczowatej wzdłuż górnego brzegu chrząstki pierścieniowatej do wyrostka głosowego; wolny górny brzeg – więzadło głosowe.","typ":"blona","c":[{"id":"o-wiezadlo-pierscienno-tarczowe","n":"więzadło pierścienno-tarczowe","la":"ligamentum cricothyroideum","i":"Pośrodkowe wzmocnienie stożka między dolnym brzegiem chrząstki tarczowatej a łukiem pierścieniowatej; poszerza się ku dołowi, przebite naczyniami pierścienno-tarczowymi; hamuje zbyt rozległe ruchy chrząstki tarczowatej i pierścieniowatej względem siebie; leży tuż pod skórą – poprzeczne przecięcie (coniotomia) w niebezpieczeństwie uduszenia.","typ":"wiezadlo","x":["g-pierscienno-tarczowa"],"s":"39–40, 43–44"},{"id":"o-wiezadlo-glosowe","n":"więzadło głosowe","la":"ligamentum vocale","i":"Zgrubiały, szczególnie sprężysty górny brzeg stożka: od powierzchni wewnętrznej kąta chrząstki tarczowatej (połowa wysokości) do szczytu i brzegu wyrostka głosowego; podłoże wargi głosowej.","typ":"wiezadlo","s":"26–27, 43–44"}],"s":"41, 43–44"},{"id":"o-blona-czworokatna","n":"błona czworokątna","la":"membrana quadrangularis","i":"Cieńsza, mniej sprężysta górna część błony: od brzegów bocznych chrząstki nagłośniowej i kąta tarczowatej do brzegu przyśrodkowego nalewkowatej; brzeg górny – podłoże fałdu nalewkowo-nagłośniowego.","typ":"blona","c":[{"id":"o-wiezadlo-kieszonki","n":"więzadło kieszonki krtaniowej","la":"ligamentum ventriculare","i":"Dolny wolny brzeg błony czworokątnej („więzadło rzekome”); powyżej i bardziej bocznie od głosowego; od kąta tarczowatej do dołka trójkątnego nalewkowatej; podłoże fałdu kieszonki.","typ":"wiezadlo","s":"43–44, 66"}],"s":"43–44, 66"}],"s":"43–44, 66"},{"id":"o-wiezadlo-tarczowo-naglosniowe","n":"więzadło tarczowo-nagłośniowe","la":"ligamentum thyroepiglotticum","i":"Silne, sprężyste; łączy szypułkę nagłośni z tylną powierzchnią kąta chrząstki tarczowatej poniżej wcięcia górnego; wywołuje guzek nagłośniowy.","typ":"wiezadlo","s":"36–37, 43–44"}],"s":"36–37, 39–40"},{"id":"o-jama-krtani","n":"jama krtani","la":"cavum laryngis","i":"Znacznie mniejsza od zarysu krtani; 3 piętra: przedsionek krtani, jama pośrednia (szpara głośni, kieszonki) i jama podgłośniowa. Bocznie od krtani – zachyłek gruszkowaty gardła. Ściana przednia: powierzchnia tylna chrząstki nagłośniowej, więzadło tarczowo-nagłośniowe, kąt chrząstki tarczowatej, więzadło pierścienno-tarczowe i łuk chrząstki pierścieniowatej.","typ":"jama","r":"krtan","c":[{"id":"o-wejscie-do-krtani","n":"wejście do krtani","la":"aditus laryngis","i":"Górny otwór krtani, prawie pionowy, ku tylnej ścianie gardła; ograniczony nagłośnią (z przodu i u góry), fałdami nalewkowo-nagłośniowymi (z boków) i wcięciem międzynalewkowym (z tyłu).","typ":"otwor","c":[{"id":"o-naglosnia","n":"nagłośnia","la":"epiglottis","i":"Podparta chrząstką nagłośniową; część nadgnykowa w gardle, podgnykowa za kością gnykową; przy łykaniu przechyla się ku tyłowi i zamyka wejście do krtani.","typ":"czesc","s":"36–37, 44–45"},{"id":"o-dolek-naglosniowy","n":"dołek nagłośniowy","la":"vallecula epiglottica","i":"Po każdej stronie między fałdem językowo-nagłośniowym pośrodkowym a bocznym.","typ":"czesc","s":"36–37, 50–51"},{"id":"o-fald-jezykowo-naglosniowy-posrodkowy","n":"fałd językowo-nagłośniowy pośrodkowy","la":"plica glossoepiglottica mediana","i":"Z powierzchni przedniej nagłośni na nasadę języka; zawiera więzadło językowo-nagłośniowe.","typ":"czesc","s":"36–37, 41"},{"id":"o-faldy-jezykowo-naglosniowe-boczne","n":"fałdy językowo-nagłośniowe boczne","la":"plicae glossoepiglotticae laterales","i":"Boczne fałdy między nagłośnią a nasadą języka.","typ":"czesc","s":"36–37"},{"id":"o-faldy-gardlowo-naglosniowe","n":"fałdy gardłowo-nagłośniowe","la":"plicae pharyngoepiglotticae","i":"Od brzegów bocznych nagłośni bocznie do ściany bocznej gardła.","typ":"fald","s":"36–37"},{"id":"o-fald-nalewkowo-naglosniowy","n":"fałd nalewkowo-nagłośniowy","la":"plica aryepiglottica","i":"Od brzegów bocznych nagłośni ku tyłowi, dołowi i przyśrodkowo do wierzchołka chrząstek nalewkowatych; wiotka tkanka podśluzowa – obrzęki.","typ":"czesc","s":"36–37, 44–45"},{"id":"o-guzek-klinowaty","n":"guzek klinowaty","la":"tuberculum cuneiforme","i":"Wypuklenie fałdu nalewkowo-nagłośniowego przez (niestałą) chrząstkę klinowatą i skupienie gruczołów; może występować i bez chrząstki.","typ":"czesc","s":"36–37, 44–45"},{"id":"o-guzek-rozkowaty","n":"guzek rożkowaty","la":"tuberculum corniculatum","i":"Wywołany chrząstką rożkowatą; najbardziej ku tyłowi w fałdzie nalewkowo-nagłośniowym.","typ":"czesc","s":"36–37, 44–45"},{"id":"o-wciecie-miedzynalewkowe","n":"wcięcie międzynalewkowe","la":"incisura interarytenoidea","i":"Wcięcie błony śluzowej między chrząstkami nalewkowatymi; przy rozejściu się chrząstek zmienia się w poprzeczny fałd.","typ":"czesc","s":"44–47"}],"s":"28–29, 44–45"},{"id":"o-przedsionek-krtani","n":"przedsionek krtani","la":"vestibulum laryngis","i":"Piętro górne (jama górna krtani): od wejścia do krtani do fałdów kieszonki krtaniowej; ściana przednia ponad 2× wyższa od tylnej.","typ":"czesc","c":[{"id":"o-guzek-naglosniowy","n":"guzek nagłośniowy","la":"tuberculum epiglotticum","i":"Występ na dolnej części tylnej powierzchni nagłośni (szypułka i więzadło tarczowo-nagłośniowe); punkt orientacyjny w laryngoskopii.","typ":"czesc","s":"36–37, 46–47"}],"s":"44–47"},{"id":"o-jama-posrednia","n":"jama pośrednia krtani","la":"cavum laryngis intermedium","i":"Piętro środkowe, krótkie: między fałdami kieszonki krtaniowej a wargami głosowymi; najważniejsza okolica – szpara głośni.","typ":"czesc","c":[{"id":"o-fald-kieszonki","n":"fałd kieszonki krtaniowej","la":"plica ventricularis","i":"Zawiera dolną część błony czworokątnej z więzadłem kieszonki, m. kieszonki krtaniowej i gruczoły; czerwonawy; nie bierze udziału w wytwarzaniu głosu.","typ":"czesc","s":"46–47, 66"},{"id":"o-szpara-przedsionka","n":"szpara przedsionka","la":"rima vestibuli","i":"Przestrzeń między obu fałdami kieszonki krtaniowej; szersza od szpary głośni.","typ":"czesc","s":"46–47"},{"id":"o-kieszonka-krtaniowa","n":"kieszonka krtaniowa","la":"ventriculus laryngis","i":"Podłużna boczna wypustka błony śluzowej; szczelinowate wejście między fałdem kieszonki a fałdem głosowym; od chrząstki tarczowatej do nalewkowatej.","typ":"czesc","c":[{"id":"o-woreczek-krtaniowy","n":"woreczek krtaniowy","la":"sacculus laryngis","i":"Częsty, bardzo zmiennej wielkości szczelinowaty zachyłek z przedniej połowy kieszonki pionowo ku górze, między fałdem kieszonki a płytką chrząstki tarczowatej; zwykle do górnego brzegu tej chrząstki.","typ":"czesc","s":"43–44, 48–49"}],"s":"46–49"},{"id":"o-glosnia","n":"głośnia","la":"glottis","i":"Aparat wytwarzający dźwięki – obie wargi głosowe; pod wpływem wydechowego prądu powietrza wargi drgają jak piszczałka wargowa. Wysokość dźwięku zależy od napięcia, długości i grubości warg głosowych: wzrasta z napięciem (także z naporem powietrza wydechowego), zmniejsza się z grubością; krótsze wargi głosowe (dziecko, kobieta) – wyższe dźwięki.","typ":"czesc","c":[{"id":"o-wargi-glosowe","n":"wargi głosowe","la":"labia vocalia","i":"Trójkątne w przekroju czołowym; zawierają górną część stożka sprężystego z więzadłem głosowym i m. głosowy; bez gruczołów; nabłonek wielowarstwowy płaski.","typ":"czesc","s":"26–27, 46–47"},{"id":"o-fald-glosowy","n":"fałd głosowy","la":"plica vocalis","i":"Wolny ostry brzeg warg głosowych; przyśrodkowo od fałdu kieszonki; szarawobiały (słabiej ukrwiony).","typ":"czesc","c":[{"id":"o-przednia-plamka-zolta","n":"przednia plamka żółta","la":"macula flava","i":"W więzadle głosowym w pobliżu przedniego punktu przyczepu mała żółta chrząstka trzeszczkowata (nodulus elasticus) – sieć włókien sprężystych z rozsianymi komórkami chrzęstnymi; u osoby żywej prześwieca przez wargi głosowe.","typ":"obszar","s":"43–44"},{"id":"o-tylna-plamka-zolta","n":"tylna plamka żółta","i":"Przeświecający sprężysty wyrostek głosowy; granica części międzybłoniastej i międzychrząstkowej szpary głośni.","typ":"obszar","s":"43–44, 48–49"}],"s":"26–27, 46–47"},{"id":"o-szpara-glosni","n":"szpara głośni","la":"rima glottidis","i":"Między fałdami głosowymi a powierzchniami przyśrodkowymi chrząstek nalewkowatych; na zwłokach lancetowata – mierne rozwarcie: położenie w spokojnym wdechu, również położenie na zwłokach (składniki sprężyste w stanie równowagi). Długość u mężczyzny ok. 23 mm (największa szerokość przy maksymalnie rozwartym otworze mniej więcej tej samej wielkości), u kobiety ok. 17 mm; poszerza się przy każdym wdechu.","typ":"otwor","c":[{"id":"o-czesc-miedzybloniasta","n":"część międzybłoniasta","la":"pars intermembranacea","i":"Przednia, między fałdami głosowymi (ponad 2× dłuższa od tylnej).","typ":"czesc","s":"48–49, 66"},{"id":"o-czesc-miedzychrzastkowa","n":"część międzychrząstkowa","la":"pars intercartilaginea","i":"Tylna, między chrząstkami nalewkowatymi; może być otwarta przy zamkniętej części międzybłoniastej. Granica – tylne plamki żółte (wierzchołki wyrostków głosowych).","typ":"czesc","s":"48–49, 66"}],"s":"26–27, 48–49"}],"s":"26–27, 46–47"}],"s":"44–47"},{"id":"o-jama-podglosniowa","n":"jama podgłośniowa","la":"cavum infraglotticum","i":"Czyli jama dolna krtani: od fałdów głosowych do początku tchawicy (granica chrząstki pierścieniowatej i 1. chrząstki tchawicy); kształt stożka sprężystego – u góry owalna, u dołu okrągła.","typ":"czesc","s":"44–45, 48–49"},{"id":"o-blona-sluzowa-krtani","n":"błona śluzowa krtani","la":"tunica mucosa laryngis","i":"Nabłonek wielorzędowy migawkowy (ruch ku gardłu) z dość licznymi komórkami kubkowymi; wielowarstwowy płaski: przy wejściu do krtani (powierzchnia przednia i brzegi boczne nagłośni, fałdy nalewkowo-nagłośniowe), na powierzchni przyśrodkowej chrząstek nalewkowatych i na fałdach głosowych; na powierzchni tylnej nagłośni rozsiane kubki smakowe. Błona śluzowa jamy dolnej aż do szpary głośni silnie i nieprzesuwalnie złączona z podłożem; powyżej wiotka (obrzęki), tylko na tylnej powierzchni nagłośni przylega znowu silniej. Czerwonawa z wyjątkiem szarawobiałych fałdów głosowych. Gruczoły krtaniowe – poza wargami głosowymi.","typ":"obszar","c":[{"id":"o-gruczoly-krtaniowe","n":"gruczoły krtaniowe","la":"glandulae laryngeae","i":"Bardzo liczne w całej błonie śluzowej z wyjątkiem warg głosowych; skupienia: górne (obie powierzchnie nagłośni, przedsionek), środkowe (fałd kieszonki krtaniowej, pobliże kieszonki krtaniowej, chrząstka klinowata, dołek trójkątny chrząstki nalewkowatej) i tylne (między chrząstkami nalewkowatymi i rożkowatymi).","typ":"gruczoly","s":"48–49"}],"s":"48–49"}],"s":"43–45"},{"id":"o-miesnie-krtani","n":"mięśnie krtani","i":"Właściwe mięśnie krtani ustawiają chrząstki względem siebie: rozwieracz, zwieracze, mięśnie napinające wargi głosowe oraz mięśnie wejścia do krtani (mięśnie nagłośni). Wszystkie unerwia n. krtaniowy dolny z wyjątkiem m. pierścienno-tarczowego (gałąź zewnętrzna n. krtaniowego górnego). Mięśnie zewnętrzne poruszają całą krtań: ku górze i do przodu – mięśnie nadgnykowe, obniżanie – mięśnie podgnykowe, nieznaczny ruch ku tyłowi – włókna zwieracza dolnego gardła.","typ":"grupa-m","r":"krtan","c":[{"id":"o-rozwieracz-szpary-glosni","n":"rozwieracz szpary głośni","i":"Jedynym rozwieraczem jest m. pierścienno-nalewkowy tylny.","typ":"grupa-m","c":[{"id":"o-m-pierscienno-nalewkowy-tylny","n":"m. pierścienno-nalewkowy tylny","la":"m. cricoarytenoideus posterior","i":"Silny, trójkątny. Przyczepy: powierzchnia tylna płytki chrząstki pierścieniowatej po obu stronach grzebienia → tylny i boczny brzeg wyrostka mięśniowego. Powierzchnia tylna pod błoną śluzową gardła. Obustronne porażenie zamyka głośnię – grozi uduszeniem.","typ":"miesien","cz":"Jedyny rozwieracz szpary głośni: pociąga wyrostek mięśniowy ku tyłowi i do dołu, wyrostki głosowe obracają się bocznie i nieco ku górze – szpara głośni się poszerza; w silnym wdechu przyjmuje kształt rombu (położenie oddechowe).","s":"54–55, 66"}],"s":"54–55"},{"id":"o-zwieracze-szpary-glosni","n":"zwieracze szpary głośni","i":"M. pierścienno-nalewkowy boczny, m. tarczowo-nalewkowy i m. nalewkowy – wszystkie przyczepiają się do chrząstki nalewkowatej.","typ":"grupa-m","c":[{"id":"o-m-pierscienno-nalewkowy-boczny","n":"m. pierścienno-nalewkowy boczny","la":"m. cricoarytenoideus lateralis","i":"Trójkątny. Przyczepy: brzeg górny i górna część powierzchni zewnętrznej łuku chrząstki pierścieniowatej → brzeg przedni wyrostka mięśniowego i nieco powyżej sama chrząstka nalewkowata. W ścianie bocznej krtani na stożku sprężystym, pod płytką chrząstki tarczowatej.","typ":"miesien","cz":"Antagonista m. pierścienno-nalewkowego tylnego: pociąga wyrostek mięśniowy do przodu i nieco ku dołowi, chrząstka nalewkowata obraca się do wewnątrz, wyrostki głosowe stykają się i fałdy głosowe przylegają; część międzychrząstkowa pozostaje otwarta (mowa szeptem). Pracując synergistycznie z m. pierścienno-nalewkowym tylnym przy zamkniętej szparze głośni oddala chrząstki nalewkowate od siebie (przeważa praca silniejszego m. pierścienno-nalewkowego tylnego).","s":"54–55, 57"},{"id":"o-m-tarczowo-nalewkowy","n":"m. tarczowo-nalewkowy","la":"m. thyroarytenoideus","i":"Parzysty; 3 części: m. tarczowo-nalewkowy zewnętrzny, m. głosowy (tarczowo-nalewkowy wewnętrzny) i m. kieszonki krtaniowej.","typ":"miesien","c":[{"id":"o-m-tarczowo-nalewkowy-zewnetrzny","n":"m. tarczowo-nalewkowy zewnętrzny","la":"m. thyroarytenoideus externus","i":"Cienki, czworokątny. Przyczepy: powierzchnia tylna chrząstki tarczowatej bocznie od m. głosowego → brzeg boczny i powierzchnia przednio-boczna chrząstki nalewkowatej (łączy się z m. nalewkowym). W ścianie bocznej krtani, pod płytką tarczowatej. Bardzo często (80%) drugi, znacznie słabszy, bardziej powierzchowny układ włókien zstępujący z wcięcia tarczowego górnego do wyrostka mięśniowego chrząstki nalewkowatej (część górna albo zstępująca).","typ":"miesien","cz":"Obraca chrząstkę nalewkowatą do wewnątrz; brzegi przednie chrząstek nalewkowatych przylegają do siebie i z mm. nalewkowymi zamyka szparę głośni (położenie fonacji).","s":"57–59"},{"id":"o-m-glosowy","n":"m. głosowy","la":"m. vocalis","i":"Czyli tarczowo-nalewkowy wewnętrzny; leży w wardze głosowej, przyśrodkowo przylega do więzadła głosowego i stożka sprężystego. Wg Goerttlera sieć krzyżujących się włókien kończących się na więzadle głosowym: część tylna – m. nalewkowo-głosowy, przednia – m. tarczowo-głosowy.","typ":"miesien","cz":"Właściwy mięsień głosu i śpiewu: napina więzadło głosowe (całe lub jego odcinek przedni albo tylny), unosi je, opuszcza i pociąga bocznie; precyzyjnie kształtuje część międzybłoniastą szpary głośni – zwęża ją lub poszerza.","c":[{"id":"o-m-nalewkowo-glosowy","n":"m. nalewkowo-głosowy","la":"m. aryvocalis","i":"Od brzegu dolnego chrząstki nalewkowatej (od wyrostka głosowego do mięśniowego) do więzadła głosowego – włókna przyśrodkowe do odcinka tylnego, boczne do przedniego.","typ":"miesien","s":"58–59, 61–62"},{"id":"o-m-tarczowo-glosowy","n":"m. tarczowo-głosowy","la":"m. thyrovocalis","i":"Dwoma pęczkami z powierzchni tylnej chrząstki tarczowatej (powyżej i poniżej przyczepu więzadła głosowego) do więzadła głosowego.","typ":"miesien","s":"61–62"}],"s":"58–59, 61–62"},{"id":"o-m-kieszonki-krtaniowej","n":"m. kieszonki krtaniowej","la":"m. ventricularis","i":"Rozproszone włókna – niekompletna warstwa wewnętrzna m. tarczowo-nalewkowego powyżej warg głosowych, w fałdzie kieszonki krtaniowej.","typ":"miesien","cz":"Nie bierze udziału w wytwarzaniu głosu; zmienia charakter dźwięków, przypuszczalnie przytłumiając je.","s":"46–47, 61–62"}],"s":"57, 66"},{"id":"o-m-nalewkowy","n":"m. nalewkowy","la":"m. arytenoideus","i":"W ścianie tylnej krtani na tylnych powierzchniach chrząstek nalewkowatych; zamyka od tyłu okolicę międzynalewkową.","typ":"miesien","cz":"Zbliża do siebie chrząstki nalewkowate, zwierając część międzychrząstkową szpary głośni; z m. tarczowo-nalewkowym zewnętrznym tworzy silny zwieracz części międzybłoniastej i międzychrząstkowej.","c":[{"id":"o-m-nalewkowy-poprzeczny","n":"m. nalewkowy poprzeczny","la":"m. arytenoideus transversus","i":"Gruby, czworokątny, głębszy; jedyny nieparzysty mięsień krtani. Włókna poziomo między wyrostkami mięśniowymi i brzegami bocznymi obu chrząstek nalewkowatych.","typ":"miesien","s":"63"},{"id":"o-m-nalewkowy-skosny","n":"m. nalewkowy skośny","la":"m. arytenoideus obliquus","i":"Dwa wąskie pasma krzyżujące się w płaszczyźnie pośrodkowej: od brzegu tylnego wyrostka mięśniowego do wierzchołka chrząstki nalewkowatej strony przeciwnej.","typ":"miesien","s":"63"}],"s":"61–63"}],"s":"57"},{"id":"o-miesnie-napinajace","n":"mięśnie napinające wargi głosowe","i":"Napięcie warg głosowych regulują głównie dwa mięśnie: m. głosowy (opisany przy zwieraczach szpary głośni jako część m. tarczowo-nalewkowego) i m. pierścienno-tarczowy.","typ":"grupa-m","c":[{"id":"o-m-pierscienno-tarczowy","n":"m. pierścienno-tarczowy","la":"m. cricothyroideus","i":"Parzysty, czworokątny, na bocznej stronie krtani. Przyczepy: powierzchnia zewnętrzna łuku chrząstki pierścieniowatej → brzeg dolny płytki chrząstki tarczowatej aż do rogu dolnego; włókna wachlarzowato ku górze. Unerwiony przez gałąź zewnętrzną n. krtaniowego górnego. Przykryty częściowo przez gruczoł tarczowy oraz m. mostkowo-tarczowy i mostkowo-gnykowy; z przodu między mięśniami obu stron widoczne więzadło pierścienno-tarczowe; z tyłu przykrywają go zazwyczaj wiązki zwieracza dolnego gardła.","typ":"miesien","cz":"Przy ustalonej chrząstce tarczowatej unosi łuk chrząstki pierścieniowatej – płytka z chrząstkami nalewkowatymi przechyla się ku tyłowi; przy ustalonej pierścieniowatej przechyla tarczowatą do przodu. Wydłuża wargi głosowe i biernie je napina. Antagonista – m. mostkowo-tarczowy.","c":[{"id":"o-czesc-prosta","n":"część prosta","la":"pars recta","i":"Przedni, bardziej pionowy odcinek mięśnia.","typ":"miesien","s":"63"},{"id":"o-czesc-skosna","n":"część skośna","la":"pars obliqua","i":"Tylny, bardziej pochyły odcinek mięśnia.","typ":"miesien","s":"63"}],"s":"63–65"}],"s":"63"},{"id":"o-miesnie-wejscia-do-krtani","n":"mięśnie wejścia do krtani","i":"Czyli mięśnie nagłośni – ochrona drogi powietrza; zwieracze bez własnych rozwieraczy (wejście otwiera sprężystość chrząstki nagłośniowej).","typ":"grupa-m","c":[{"id":"o-m-tarczowo-naglosniowy","n":"m. tarczowo-nagłośniowy","la":"m. thyroepiglotticus","i":"Przedłużenie m. tarczowo-nalewkowego zewnętrznego ku górze: od kąta chrząstki tarczowatej łukowato do fałdu nalewkowo-nagłośniowego, błony czworokątnej i brzegu chrząstki nagłośniowej.","typ":"miesien","cz":"Przypuszczalnie pociąga górny brzeg nagłośni ku tyłowi i ku dołowi – udział w zamykaniu wejścia do krtani.","s":"52–53, 64–65"},{"id":"o-m-nalewkowo-naglosniowy","n":"m. nalewkowo-nagłośniowy","la":"m. aryepiglotticus","i":"Pochodny m. nalewkowego skośnego; w fałdzie nalewkowo-nagłośniowym od wierzchołka chrząstki nalewkowatej do błony czworokątnej i brzegu chrząstki nagłośniowej.","typ":"miesien","cz":"Przypuszczalnie przechyla nagłośnię ku tyłowi i do dołu; w całkowitym zamknięciu wejścia guzek nagłośniowy przylega do fałdów nalewkowo-nagłośniowych.","s":"52–53, 64–65"}],"s":"54–55, 64–65"}],"s":"50–53"},{"id":"o-naczynia-krtani","n":"naczynia i nerwy krtani","i":"Tętnice z 2 źródeł: z t. tarczowej górnej (od t. szyjnej zewnętrznej) – t. krtaniowa górna (przez otwór w błonie tarczowo-gnykowej, rzadziej w chrząstce tarczowatej; zaopatruje znaczną większość narządu) i g. pierścienno-tarczowa (przebija więzadło pierścienno-tarczowe); z t. tarczowej dolnej (od t. podobojczykowej) – t. krtaniowa dolna (od dołu na m. pierścienno-nalewkowym tylnym; ściana tylna). Tętnice każdej strony zespalają się. Żyły – sploty podśluzowe, dalej towarzyszą tętnicom. Naczynia chłonne – dwa układy: górny (towarzyszy t. krtaniowej górnej, przebija błonę tarczowo-gnykową, do górnych węzłów szyjnych głębokich) i dolny (przez więzadło pierścienno-tarczowe do węzłów na jego powierzchni przedniej lub na górnym odcinku tchawicy, przez więzadło pierścienno-tchawicze do węzłów z obu stron tchawicy; dalej do dolnych węzłów szyjnych głębokich); wargi głosowe należą do układu dolnego; limfa nagłośni – głównie do małych węzłów na powierzchni przedniej chrząstki tarczowatej i błony tarczowo-gnykowej. Nerwy z n. błędnego: n. krtaniowy górny – cieńsza gałąź zewnętrzna (m. pierścienno-tarczowy; gałązki czuciowe zwykle do przedniej części warg głosowych) i grubsza gałąź wewnętrzna, wyłącznie czuciowa (z t. krtaniową górną przez błonę tarczowo-gnykową; błona śluzowa aż do szpary głośni, nieraz niżej; jej porażenie znosi czucie krtani – zachłyśnięcie); n. krtaniowy dolny – mieszany, górna gałąź n. krtaniowego wstecznego, między tylnym brzegiem chrząstki tarczowatej a płytką chrząstki pierścieniowatej: wszystkie mięśnie krtani z wyjątkiem m. pierścienno-tarczowego i błona śluzowa ku dołowi od szpary głośni; gałązką tylną zespala się z gałęzią wewnętrzną n. krtaniowego górnego. Nerwy krtaniowe wiodą też włókna współczulne i przywspółczulne dla gruczołów krtaniowych i mięśniówki naczyń.","typ":"naczynia","x":["t-tarczowa-gorna","t-krtaniowa-gorna","g-pierscienno-tarczowa","t-tarczowa-dolna","t-krtaniowa-dolna","z-krtaniowa-gorna","z-tarczowe-gorne","z-tarczowa-dolna"],"r":"krtan","s":"64–66"}],"s":"26–29"},{"id":"o-tchawica","n":"tchawica","la":"trachea","i":"Cewa sprężysta, niezróżnicowana, między krtanią a oskrzelami głównymi; na całej długości do przodu od przełyku, dolną częścią nieco w prawo. U dorosłego od C6–C7 do Th4–Th5 (u noworodka C3–C4 do Th3–Th4); dł. 10–12 cm; światło 13–22 mm (największe w części środkowej). Odległość od skóry: u górnego końca niespełna 2 cm, na poziomie górnego brzegu mostka 4–5 cm, u końca dolnego 6–7 cm.","typ":"narzad","r":"tchawica","c":[{"id":"o-czesc-szyjna","n":"część szyjna","i":"Do otworu górnego klatki. Z przodu cieśń tarczycy (chrząstki 2–4), splot tarczowy nieparzysty, bardziej powierzchownie (między blaszką powierzchowną a przedtchawiczą powięzi szyi) poprzeczny łuk żylny szyi łączący obie żyły szyjne przednie, mm. mostkowo-tarczowe i mostkowo-gnykowe; bocznie płaty tarczycy (do 5–6 chrząstki) i pęczek naczyniowo-nerwowy szyi; z tyłu przełyk; w kącie z przełykiem nn. krtaniowe wsteczne.","typ":"czesc","x":["z-splot-tarczowy","z-tarczowe-najnizsze","t-szyjna-wspolna","z-luk-zylny-szyi"],"s":"77–78"},{"id":"o-czesc-piersiowa","n":"część piersiowa","i":"W górnym odcinku jamy śródpiersiowej tylnej, głębiej. Z przodu ż. ramienno-głowowa lewa (bardziej powierzchownie grasica u dziecka lub odpowiadające jej ciało tłuszczowe u dorosłego), pień ramienno-głowowy i łuk aorty (wycisk aortowy); po lewej t. szyjna wspólna i podobojczykowa lewa; po prawej opłucna śródpiersiowa, n. błędny prawy, ż. główna górna, w kącie tchawiczo-oskrzelowym łuk ż. nieparzystej; z tyłu przełyk. W kącie między tchawicą a przełykiem po stronie lewej n. krtaniowy wsteczny lewy; wzdłuż bocznych brzegów tchawicy łańcuch węzłów chłonnych tchawiczych.","typ":"czesc","x":["z-ramienno-glowowa-lewa","pien-ramienno-glowowy","luk-aorty","t-szyjna-wspolna","t-podobojczykowa","z-glowna-gorna","z-nieparzysta"],"s":"78, 81"},{"id":"o-chrzastki-tchawicze","n":"chrząstki tchawicze","la":"cartilagines tracheales","i":"16–20 podkowiastych pierścieni chrząstki szklistej otwartych ku tyłowi (2/3–3/4 obwodu); wys. 3–4 mm, grubość 1–2 mm; pierwsza bywa krótsza, ostatnia tworzy ostrogę.","typ":"chrzastka","s":"70, 73"},{"id":"o-wiezadla-obraczkowe","n":"więzadła obrączkowe","la":"ligamenta anularia","i":"Odcinki błony włóknistej bogate we włókna sprężyste między sąsiednimi chrząstkami; przy pociąganiu wydłużają tchawicę.","typ":"wiezadlo","s":"73, 81"},{"id":"o-sciana-bloniasta","n":"ściana błoniasta","la":"paries membranaceus","i":"Spłaszczona ściana tylna bez chrząstek; zawiera mięsień tchawiczy; błona śluzowa w podłużnych fałdach.","typ":"sciana","c":[{"id":"o-miesien-tchawiczy","n":"mięsień tchawiczy","la":"m. trachealis","i":"Mięśniówka gładka, głównie poprzeczna, do wewnątrz od błony włóknistej, między końcami chrząstek; skurcz zwęża światło tchawicy.","typ":"miesien","s":"73"}],"s":"70, 73"},{"id":"o-blona-sluzowa-tchawicy","n":"błona śluzowa","la":"tunica mucosa","i":"Warstwa wewnętrzna: wielorzędowy nabłonek migawkowy (ruch ku krtani) z komórkami kubkowymi; podłużne włókna sprężyste nadają żółtawy odcień.","typ":"blona","c":[{"id":"o-gruczoly-tchawicze","n":"gruczoły tchawicze","la":"glandulae tracheales","i":"Mieszane surowiczo-śluzowe w tkance podśluzowej, także w ścianie błoniastej i między chrząstkami.","typ":"obszar","s":"73, 75"}],"s":"70, 73"},{"id":"o-blona-wloknista-tchawicy","n":"błona włóknista","la":"tunica fibrosa","i":"Zewnętrzna cewa ściany z podłużnymi włóknami sprężystymi; obejmuje chrząstki dwiema blaszkami; u góry przechodzi w więzadło pierścienno-tchawicze, u dołu w błonę oskrzeli.","typ":"blona","s":"70, 73"},{"id":"o-blona-zewnetrzna-tchawicy","n":"błona zewnętrzna","la":"tunica adventitia","i":"Luźna tkanka łączna obejmująca błonę włóknistą; węzły chłonne, naczynia i nerwy tchawicy.","typ":"blona","s":"70, 81"},{"id":"o-rozdwojenie-tchawicy","n":"rozdwojenie tchawicy","la":"bifurcatio tracheae","i":"Na wysokości Th4–Th5; w rzucie na przód klatki – 2. (wydech) lub 3. (wdech) przestrzeń międzyżebrowa; z tyłu – linia międzygrzebieniowa. Przy wdechu obniża się o ok. 1 kręg. Kąt rozdwojenia 50–100°. Nad lewym przedsionkiem, z przodu przykryte t. płucną prawą.","typ":"czesc","c":[{"id":"o-kat-rozdwojenia","n":"kąt rozdwojenia","i":"Między oskrzelami głównymi; 50–100°; zmniejsza się przy unoszeniu krtani i opuszczaniu przepony, zwiększa przy opuszczaniu krtani i unoszeniu przepony.","typ":"kat","s":"75"},{"id":"o-blona-oskrzelowo-osierdziowa","n":"błona oskrzelowo-osierdziowa","la":"membrana bronchopericardiaca","i":"Blaszka łącznotkankowa: z powierzchni przedniej rozdwojenia tchawicy i obu oskrzeli głównych do powierzchni tylnej osierdzia, ku dołowi aż do przepony, bocznie do więzadła płucnego. Umocowuje ku dołowi rozdwojenie tchawicy i oskrzela główne oraz hamuje rozstępowanie się na boki przyśrodkowych powierzchni płuc w czasie wdechu.","typ":"blona","s":"70"}],"s":"69–70"},{"id":"o-ostroga-tchawicy","n":"ostroga tchawicy","la":"carina tracheae","i":"Strzałkowa listewka wpuklająca się do światła między wejściami do obu oskrzeli; podłoże – wygięta ostatnia chrząstka; nabłonek wielowarstwowy płaski; zwykle przesunięta nieco w lewo. Przechodząc w przednią i tylną ścianę tchawicy poszerza się w większy przedni i mniejszy tylny trójkąt tchawicy; z trójkąta tylnego i od oskrzela lewego biegną pasma mięśniowe gładkie do ściany przełyku – m. oskrzelowo-przełykowy (m. bronchooesophageus).","typ":"czesc","s":"73, 75"},{"id":"o-naczynia-tchawicy","n":"naczynia i nerwy tchawicy i oskrzeli","i":"Tętnice: część szyjna – t. tarczowa dolna; część piersiowa i oskrzela – od tyłu gałęzie oskrzelowe aorty piersiowej, od przodu gałęzie oskrzelowe t. piersiowej wewnętrznej. Żyły: część szyjna – ze splotu tarczowego nieparzystego do żż. tarczowych dolnych i ż. tarczowej najniższej; część piersiowa i oskrzela – żż. oskrzelowe do układu żż. nieparzystych i do ż. piersiowej wewnętrznej. Nerwy: n. błędny, n. krtaniowy wsteczny, pień współczulny.","typ":"naczynia","x":["t-tarczowa-dolna","gg-oskrzelowe","t-piersiowa-wewn--gg-oskrzelowe","t-piersiowa-wewnetrzna","z-splot-tarczowy","z-tarczowa-dolna","z-tarczowe-najnizsze","z-oskrzelowe","z-rg--oskrzelowe","z-nieparzysta","z-piersiowe-wewnetrzne"],"s":"81"}],"s":"66, 69"},{"id":"o-oskrzela-glowne","n":"oskrzela główne","la":"bronchi principales","i":"Od rozdwojenia tchawicy do wnęki płuca, w jamie śródpiersiowej tylnej; ku dołowi, bocznie i nieco ku tyłowi, liniami śrubowatymi; budowa jak tchawica (chrząstki podkowiaste, ściana błoniasta z mięśniówką, gruczoły oskrzelowe). Razem szersze od tchawicy.","typ":"narzad","r":"tchawica","c":[{"id":"o-oskrzele-glowne-prawe","n":"oskrzele główne prawe","la":"bronchus principalis dexter","i":"Krótsze (1,5–2,5 cm do odejścia oskrzela płatowego górnego), szersze (12–16 mm), bardziej strome (20–45° od płaszczyzny pośrodkowej); 5–9 chrząstek. Trafia do niego 69–75% ciał obcych. Od góry krzyżuje je łuk ż. nieparzystej, z przodu ż. główna górna i t. płucna prawa, od dołu żż. płucne prawe; ku tyłowi od niego tylko n. błędny i ż. nieparzysta (od tyłu łatwiej dostępne).","typ":"oskrzele","x":["z-nieparzysta","z-glowna-gorna","z-plucna-gorna-prawa","z-plucna-dolna-prawa"],"s":"77–78"},{"id":"o-oskrzele-glowne-lewe","n":"oskrzele główne lewe","la":"bronchus principalis sinister","i":"Dłuższe (4–5 cm), węższe (10–14 mm), bardziej poziome (30–55°); 9–12 chrząstek. Biegnie pod łukiem aorty („siedzi on okrakiem na lewym oskrzelu”); od przodu krzyżuje je t. płucna lewa, od dołu żż. płucne lewe, z tyłu przełyk, n. błędny i aorta zstępująca.","typ":"oskrzele","x":["luk-aorty","aorta-piersiowa","z-plucna-gorna-lewa","z-plucna-dolna-lewa"],"s":"77–78"}],"s":"75, 77–78"},{"id":"o-drzewo-oskrzelowe","n":"drzewo oskrzelowe","la":"arbor bronchialis","i":"Oskrzela główne → płatowe (3 prawe, 2 lewe) → segmentowe (po 10, numerowane 1–10) → podsegmentowe → małe oskrzela (1–1,5 mm, ostatnie z chrząstką; ok. 1000) → oskrzeliki → oskrzeliki końcowe → oddechowe → przewodziki i woreczki pęcherzykowe → pęcherzyki. Podział przez rozdwojenie; tętnice płucne towarzyszą oskrzelom. Budowa ściany – 3 typy: oskrzela wielkie (główne wraz z płatowym dolnym) jak tchawica – chrząstki podkowiaste, mięśniówka tylko w ścianie błoniastej; średnie (płatowe górne i środkowe, segmentowe i podsegmentowe) i małe – chrząstki w postaci różnokształtnych płytek dokoła całego obwodu (do oskrzeli o przekroju 1 mm), błona mięśniowa tworzy okrężną warstwę do wewnątrz od chrząstek (3 warstwy: błona włóknista z chrząstkami, błona mięśniowa, błona śluzowa); z zewnątrz tkanka łączna okołooskrzelowa.","typ":"drzewo","r":"pluca","c":[{"id":"o-oskrzela-platowe","n":"oskrzela płatowe","la":"bronchi lobares","i":"Po stronie prawej 3, po lewej 2 – po jednym dla każdego płata; wchodząc przez wnękę stają się oskrzelami wewnątrzpłucnymi. Tylko prawe górne jest nadtętnicze, pozostałe podtętnicze.","typ":"oskrzele","c":[{"id":"o-op-gorne-prawe","n":"oskrzele płatowe górne prawe","la":"bronchus lobaris superior dexter","i":"Oskrzele nadtętnicze (bronchus eparterialis): odchodzi 1,5–2,5 cm od rozdwojenia, zwykle przed wnęką, nad t. płucną prawą; średnica 8 mm. Po 1–1,5 cm dzieli się na 3 oskrzela segmentowe. Pozostałe oskrzela płatowe obu płuc – oskrzela podtętnicze (bronchi hyparteriales).","typ":"oskrzele","c":[{"id":"o-os1-p","n":"oskrzele szczytowe","la":"bronchus segmentalis apicalis","i":"Do szczytu płuca (1).","typ":"oskrzele-seg","nr":"1","s":"102–105"},{"id":"o-os2-p","n":"oskrzele tylne","la":"bronchus segmentalis posterior","i":"Do tylnej części płata górnego (2).","typ":"oskrzele-seg","nr":"2","s":"102–105"},{"id":"o-os3-p","n":"oskrzele przednie","la":"bronchus segmentalis anterior","i":"Do przedniej części płata górnego (3); dłuższa gałąź równolegle do górnego brzegu płata środkowego ku mostkowi.","typ":"oskrzele-seg","nr":"3","s":"102–105"}],"s":"77–78, 100–101"},{"id":"o-op-srodkowe","n":"oskrzele płatowe środkowe","la":"bronchus lobaris medius","i":"Tylko po stronie prawej; podtętnicze; z oskrzela do płata dolnego ok. 5 cm od rozdwojenia; 2 oskrzela segmentowe.","typ":"oskrzele","c":[{"id":"o-os4-p","n":"oskrzele boczne","la":"bronchus segmentalis lateralis","i":"Do segmentu bocznego płata środkowego (4); dzieli się na gałąź tylną i przednią.","typ":"oskrzele-seg","nr":"4","s":"102–105"},{"id":"o-os5-p","n":"oskrzele przyśrodkowe","la":"bronchus segmentalis medialis","i":"Do segmentu przyśrodkowego (5); kieruje się ku dołowi.","typ":"oskrzele-seg","nr":"5","s":"102–105"}],"s":"77–78, 100–101"},{"id":"o-op-dolne-prawe","n":"oskrzele płatowe dolne prawe","la":"bronchus lobaris inferior dexter","i":"Przedłużenie oskrzela głównego; oskrzele od rozdwojenia tchawicy do miejsca podziału oskrzela płatowego dolnego na gałęzie skierowane ku przeponie zwane jest oskrzelem pierwotnym (pniem oskrzelowym) – oba leżą w płucach ekscentrycznie, linią łukowatą wklęsłą przyśrodkowo; podtętnicze; oddaje kolejno 5 oskrzeli segmentowych; 9 i 10 przeważnie krótkim wspólnym pniem.","typ":"oskrzele","c":[{"id":"o-os6-p","n":"oskrzele górne","la":"bronchus segmentalis superior","i":"Najmniejsza gałąź, ok. 0,5 cm poniżej odejścia oskrzela płatowego środkowego, ku tyłowi; do odcinka tylno-górnego płata dolnego (6).","typ":"oskrzele-seg","nr":"6","s":"102–105"},{"id":"o-os7-p","n":"oskrzele podstawowe przyśrodkowe","la":"bronchus segmentalis basalis medialis","i":"Czyli sercowe (cardiacus); odchodzi samodzielnie 1–1,5 cm poniżej oskrzela płatowego środkowego, przednio-przyśrodkowo – do przodu od więzadła płucnego (7).","typ":"oskrzele-seg","nr":"7","s":"102–105"},{"id":"o-os8-p","n":"oskrzele podstawowe przednie","la":"bronchus segmentalis basalis anterior","i":"Jedno z 3 oskrzeli podstawowych odchodzących ok. 1 cm poniżej oskrzela sercowego (8).","typ":"oskrzele-seg","nr":"8","s":"102–105"},{"id":"o-os9-p","n":"oskrzele podstawowe boczne","la":"bronchus segmentalis basalis lateralis","i":"Z oskrzelem 10 przeważnie wspólnym krótkim pniem (9).","typ":"oskrzele-seg","nr":"9","s":"102–105"},{"id":"o-os10-p","n":"oskrzele podstawowe tylne","la":"bronchus segmentalis basalis posterior","i":"Gałąź końcowa oskrzela pierwotnego (10).","typ":"oskrzele-seg","nr":"10","s":"102–105"}],"s":"100–101, 104–105"},{"id":"o-op-gorne-lewe","n":"oskrzele płatowe górne lewe","la":"bronchus lobaris superior sinister","i":"Największa regularność; podtętnicze (pod t. płucną lewą), 8–10 mm; odchodzi 4–5 cm od rozdwojenia; po ok. 1,5 cm dzieli się na gałąź górną i dolną.","typ":"oskrzele","c":[{"id":"o-galaz-gorna-l","n":"gałąź górna","la":"ramus superior","i":"Dzieli się na 3 oskrzela segmentowe: przednie (3) i gałąź wstępującą, która dzieli się na szczytowe (1) i tylne (2). Obraz jej rozgałęzienia odpowiada mniej więcej obrazowi rozgałęzienia prawego oskrzela płatowego górnego – bez wniosków co do homologii.","typ":"oskrzele","c":[{"id":"o-galaz-wstepujaca-l","n":"gałąź wstępująca","la":"bronchus segmentalis apicoposterior","i":"Krótki wspólny pień oskrzeli 1 i 2 (oskrzela lewe 1 i 2 odchodzą przeważnie wspólnym pniem); po krótkim przebiegu dzieli się na oskrzele szczytowe (1) i oskrzele tylne (2).","typ":"oskrzele","c":[{"id":"o-os1-l","n":"oskrzele szczytowe","la":"bronchus segmentalis apicalis","i":"Z gałęzi wstępującej, wspólnie z tylnym (2) krótkim pniem; do szczytu płuca (1).","typ":"oskrzele-seg","nr":"1","s":"102–105"},{"id":"o-os2-l","n":"oskrzele tylne","la":"bronchus segmentalis posterior","i":"Z gałęzi wstępującej; zaopatruje także tylno-dolny odcinek szczytu (2).","typ":"oskrzele-seg","nr":"2","s":"102–105"}],"s":"102–103"},{"id":"o-os3-l","n":"oskrzele przednie","la":"bronchus segmentalis anterior","i":"Odchodzi od gałęzi górnej obok gałęzi wstępującej (3).","typ":"oskrzele-seg","nr":"3","s":"102–105"}],"s":"102–105"},{"id":"o-galaz-dolna-l","n":"gałąź dolna","la":"ramus inferior","i":"Gałąź języczkowa (lingularis); zaopatruje część płata odpowiadającą płatowi środkowemu prawemu; dzieli się na 2 oskrzela języczka.","typ":"oskrzele","c":[{"id":"o-os4-l","n":"oskrzele języczka górne","la":"bronchus segmentalis lingularis superior","i":"Do górnego segmentu języczka (4).","typ":"oskrzele-seg","nr":"4","s":"102–105"},{"id":"o-os5-l","n":"oskrzele języczka dolne","la":"bronchus segmentalis lingularis inferior","i":"Do dolnego segmentu języczka (5).","typ":"oskrzele-seg","nr":"5","s":"102–105"}],"s":"104–105"}],"s":"100–103"},{"id":"o-op-dolne-lewe","n":"oskrzele płatowe dolne lewe","la":"bronchus lobaris inferior sinister","i":"Przedłużenie oskrzela głównego lewego (razem z nim – oskrzele pierwotne, pień oskrzelowy); podtętnicze; 5 oskrzeli segmentowych. Różni się od prawego głównie oskrzelem przyśrodkowym (7), które odchodzi wspólnie z podstawowym przednim (8); 9 i 10 często wspólnym pniem; w rtg zwykle 3 oskrzela ku przeponie.","typ":"oskrzele","c":[{"id":"o-os6-l","n":"oskrzele górne","la":"bronchus segmentalis superior","i":"Do górnej, tylnej części płata dolnego (6).","typ":"oskrzele-seg","nr":"6","s":"102–105"},{"id":"o-os7-l","n":"oskrzele podstawowe przyśrodkowe","la":"bronchus segmentalis basalis medialis","i":"Sercowe (cardiacus); przeważnie nie samodzielnie, lecz wspólnie z oskrzelem 8, oddziela się po 1–1,5 cm; słabsze niż prawe (7).","typ":"oskrzele-seg","nr":"7","s":"102–105"},{"id":"o-os8-l","n":"oskrzele podstawowe przednie","la":"bronchus segmentalis basalis anterior","i":"Wspólny pień z oskrzelem przyśrodkowym (7); wkrótce dzieli się na 2 gałęzie (8).","typ":"oskrzele-seg","nr":"8","s":"102–105"},{"id":"o-os9-l","n":"oskrzele podstawowe boczne","la":"bronchus segmentalis basalis lateralis","i":"Z oskrzelem 10 często wspólnym krótkim pniem (9).","typ":"oskrzele-seg","nr":"9","s":"102–105"},{"id":"o-os10-l","n":"oskrzele podstawowe tylne","la":"bronchus segmentalis basalis posterior","i":"Do tylnej części podstawy płata dolnego (10).","typ":"oskrzele-seg","nr":"10","s":"102–105"}],"s":"100–101, 104–105"}],"s":"77–78, 90"},{"id":"o-oskrzeliki","n":"oskrzeliki","la":"bronchioli","i":"Z najmniejszych oskrzeli (1–1,5 mm) po 4–5 podziałach w obrębie zrazika; bez chrząstek, nabłonek migawkowy; światło 0,5–1 mm.","typ":"oskrzele","c":[{"id":"o-oskrzeliki-koncowe","n":"oskrzeliki końcowe","la":"bronchioli terminales","i":"Z ostatniego podziału oskrzelików; ok. 10 000 w obu płucach; każdy dzieli się dychotomicznie na 2 oskrzeliki oddechowe.","typ":"oskrzele","c":[{"id":"o-drzewo-pecherzykowe","n":"drzewo pęcherzykowe","la":"arbor alveolaris","i":"Rozgałęzienia oskrzelika końcowego wysłane pęcherzykami: oskrzeliki oddechowe, przewodziki i woreczki pęcherzykowe z pęcherzykami – tworzą grono.","typ":"drzewo","c":[{"id":"o-oskrzeliki-oddechowe","n":"oskrzeliki oddechowe","la":"bronchioli respiratorii","i":"Czyli pęcherzykowe; 0,3 mm; w ścianie pojedyncze pęcherzyki; dzielą się dwukrotnie (I, II, III rzędu); ok. 150 000 w obu płucach.","typ":"oskrzele","c":[{"id":"o-przewodziki-pecherzykowe","n":"przewodziki pęcherzykowe","la":"ductuli alveolares","i":"2–9 z każdego końcowego oskrzelika oddechowego; bez nabłonka migawkowego, ściany gęsto usiane pęcherzykami.","typ":"przewod","c":[{"id":"o-woreczki-pecherzykowe","n":"woreczki pęcherzykowe","la":"sacculi alveolares","i":"Końcowe odcinki drogi oddechowej – rozdwojenia końców przewodzików; pęcherzyki na całej powierzchni.","typ":"przewod","c":[{"id":"o-pecherzyki-plucne","n":"pęcherzyki płucne","la":"alveoli pulmonis","i":"Kształt zbliżony do półkuli, 150–250 µm; 300–400 mln (Hayek); powierzchnia oddechowa ok. 30 m² w wydechu do 100 m² w głębokim wdechu; ściana – gęsta sieć naczyń włosowatych, przegrody międzypęcherzykowe.","typ":"obszar","c":[{"id":"o-przegroda-miedzypecherzykowa","n":"przegroda międzypęcherzykowa","la":"septum interalveolare","i":"Wspólna ściana sąsiednich pęcherzyków z siecią naczyń włosowatych.","typ":"blona","s":"100–101"}],"s":"83, 100–101"}],"s":"100–101, 118–119"}],"s":"100–101, 118–119"}],"s":"100–101, 117"}],"s":"100–101, 116–117"}],"s":"100–101, 117"}],"s":"100–101, 116–117"}],"s":"75, 83"}],"s":"2"},{"id":"o-pluca","n":"płuca","la":"pulmones","i":"W jamie klatki piersiowej, oddzielone śródpiersiem; razem kształt stożka obejmującego serce; zawieszone na korzeniu płuca. Wys. ok. 25 cm; masa obu ok. 1350 g (mężczyzna), 1050 g (kobieta). 2 powierzchnie, szczyt, podstawa, 3 brzegi; płaty → segmenty → zraziki → grona → pęcherzyki. Nerwy płuc: n. błędny (gałęzie oskrzelowe przednie i silniejsze tylne – na przedniej i tylnej ścianie oskrzela splot płucny przedni i splot płucny tylny), włókna współczulne (ze zwoju szyjno-piersiowego i części piersiowej pnia współczulnego) i przypuszczalnie n. przeponowy. N. błędny kurczy mięśniówkę oskrzeli i rozszerza naczynia, włókna współczulne działają antagonistycznie.","typ":"narzad","r":"pluca","c":[{"id":"o-pluco-prawe","n":"płuco prawe","i":"Większe i szersze (ok. 870 cm³), nieco niższe (wątroba); 3 płaty – szczelina skośna i pozioma; 10 segmentów. Na stronie śródpiersiowej bruzdy dla ż. głównej górnej, ż. ramienno-głowowej prawej, t. podobojczykowej prawej, ż. nieparzystej i przełyku oraz wgłębienie dla ż. głównej dolnej.","typ":"narzad","c":[{"id":"o-plat-gorny-p","n":"płat górny","la":"lobus superior","i":"Płuca prawego; powyżej szczeliny poziomej i skośnej; 3 segmenty (1–3); oskrzele nadtętnicze.","typ":"plat","c":[{"id":"o-s1-p","n":"segment szczytowy","la":"segmentum apicale","i":"Zajmuje szczyt płuca (1).","typ":"segment","nr":"1","s":"112–113, 115"},{"id":"o-s2-p","n":"segment tylny","la":"segmentum posterius","i":"Tylna część płata górnego, od dołu szczelina skośna (2).","typ":"segment","nr":"2","s":"112–113, 115"},{"id":"o-s3-p","n":"segment przedni","la":"segmentum anterius","i":"Poniżej 1 i do przodu od 2; od dołu odgranicza go szczelina pozioma (3).","typ":"segment","nr":"3","s":"112–113, 115"}],"s":"89, 106–107"},{"id":"o-plat-srodkowy","n":"płat środkowy","la":"lobus medius","i":"Tylko w płucu prawym; najmniejszy; na powierzchni żebrowej trójkąt wierzchołkiem ku rozwidleniu szczelin; ok. 1/3 powierzchni przeponowej płuca prawego. Bardzo zmienny.","typ":"plat","c":[{"id":"o-s4-p","n":"segment boczny","la":"segmentum laterale","i":"Graniczy z przyśrodkowym linią mniej więcej pionową (4).","typ":"segment","nr":"4","s":"112–113, 115"},{"id":"o-s5-p","n":"segment przyśrodkowy","la":"segmentum mediale","i":"Przyśrodkowa część płata środkowego (5).","typ":"segment","nr":"5","s":"112–113, 115"}],"s":"89, 95"},{"id":"o-plat-dolny-p","n":"płat dolny","la":"lobus inferior","i":"Płuca prawego; największy; poniżej i ku tyłowi od szczeliny skośnej; ok. 2/3 powierzchni przeponowej; 5 segmentów (6–10).","typ":"plat","c":[{"id":"o-s6-p","n":"segment górny","la":"segmentum superius","i":"Bardzo zmienny; górny i tylny odcinek płata dolnego, od góry i przyśrodkowo szczelina skośna (6).","typ":"segment","nr":"6","s":"112–113, 115"},{"id":"o-s7-p","n":"segment podstawowy przyśrodkowy","la":"segmentum basale mediale","i":"Zwany również sercowym (cardiacum); po prawej większy; nieraz odgraniczony szczeliną dodatkową (płat dodatkowy dolny) (7).","typ":"segment","nr":"7","s":"112–113, 115"},{"id":"o-s8-p","n":"segment podstawowy przedni","la":"segmentum basale anterius","i":"Część podstawy płata dolnego z powierzchnią przeponową (8).","typ":"segment","nr":"8","s":"115"},{"id":"o-s9-p","n":"segment podstawowy boczny","la":"segmentum basale laterale","i":"Część podstawy płata dolnego z powierzchnią przeponową (9).","typ":"segment","nr":"9","s":"115"},{"id":"o-s10-p","n":"segment podstawowy tylny","la":"segmentum basale posterius","i":"Część podstawy płata dolnego z powierzchnią przeponową (10).","typ":"segment","nr":"10","s":"115"}],"s":"89, 95"},{"id":"o-szczelina-pozioma","n":"szczelina pozioma","la":"fissura horizontalis","i":"Tylko w płucu prawym, odgałęzienie szczeliny skośnej: od linii pachowej środkowej do przodu równolegle do 4. żebra; przecina brzeg przedni na poziomie końca mostkowego 4. chrząstki żebrowej; na powierzchni śródpiersiowej do przedniego brzegu wnęki. Szczególnie zmienna.","typ":"linia","s":"89, 106–107"},{"id":"o-bruzda-zgg","n":"bruzda dla żyły głównej górnej","i":"Dość słaba i zmienna, ku górze od wycisku sercowego.","typ":"bruzda","x":["z-glowna-gorna"],"s":"93"},{"id":"o-bruzda-zrgp","n":"bruzda dla żyły ramienno-głowowej prawej","i":"Przedłużenie bruzdy dla ż. głównej górnej ku górze.","typ":"bruzda","x":["z-ramienno-glowowa-prawa"],"s":"93"},{"id":"o-bruzda-tpp","n":"bruzda dla tętnicy podobojczykowej prawej","i":"Ku tyłowi od bruzdy dla ż. ramienno-głowowej prawej, ku szczytowi.","typ":"bruzda","x":["t-podobojczykowa-prawa"],"s":"93"},{"id":"o-bruzda-znp","n":"bruzda dla żyły nieparzystej","i":"Łukowato tuż nad wnęką i ku tyłowi od niej.","typ":"bruzda","x":["z-nieparzysta"],"s":"93"},{"id":"o-bruzda-przelyk","n":"bruzda dla przełyku","i":"Pionowa, między bruzdą ż. nieparzystej a wnęką i więzadłem płucnym; stosunek przełyku do płuca prawego ściślejszy niż do lewego.","typ":"bruzda","s":"93"},{"id":"o-wglebienie-zgd","n":"wgłębienie dla ż. głównej dolnej","i":"Do przodu od bruzdy przełykowej i od więzadła płucnego.","typ":"bruzda","x":["z-glowna-dolna"],"s":"93"}],"s":"86–87, 89"},{"id":"o-pluco-lewe","n":"płuco lewe","i":"Węższe (serce), nieco wyższe; ok. 740 cm³; 2 płaty – szczelina skośna; języczek i wcięcie sercowe; 10 segmentów. Na stronie śródpiersiowej bruzdy dla łuku aorty, t. podobojczykowej lewej, ż. ramienno-głowowej lewej i aorty zstępującej. Nieraz (nie rysowany): wycisk przełykowy do przodu od dolnego odcinka bruzdy dla aorty zstępującej.","typ":"narzad","c":[{"id":"o-plat-gorny-l","n":"płat górny","la":"lobus superior","i":"Płuca lewego; powyżej i do przodu od szczeliny skośnej: szczyt, brzeg przedni, znaczna część powierzchni żebrowej i śródpiersiowej; przednio-dolny odcinek – języczek; 5 segmentów (1–5).","typ":"plat","c":[{"id":"o-s1-l","n":"segment szczytowy","la":"segmentum apicale","i":"Zajmuje szczyt płuca; oskrzela 1 i 2 odchodzą po lewej przeważnie wspólnym pniem (1).","typ":"segment","nr":"1","s":"112–113, 115"},{"id":"o-s2-l","n":"segment tylny","la":"segmentum posterius","i":"Tylna część płata górnego, od dołu szczelina skośna (2).","typ":"segment","nr":"2","s":"112–113, 115"},{"id":"o-s3-l","n":"segment przedni","la":"segmentum anterius","i":"Poniżej 1 i do przodu od 2; po lewej przylega do górnego segmentu języczka (3).","typ":"segment","nr":"3","s":"112–113, 115"},{"id":"o-jezyczek","n":"języczek","la":"lingula","i":"Przednio-dolna cienka wypustka płata górnego lewego (skośna szczelina, wcięcie sercowe), przeważnie do przepony („liże” przeponę); odpowiada płatowi środkowemu prawemu.","typ":"czesc","c":[{"id":"o-s4-l","n":"segment języczka górny","la":"segmentum lingulare superius","i":"Górny segment języczka (4); graniczy z dolnym linią mniej więcej poziomą.","typ":"segment","nr":"4","s":"112–113, 115"},{"id":"o-s5-l","n":"segment języczka dolny","la":"segmentum lingulare inferius","i":"Dolny segment języczka (5).","typ":"segment","nr":"5","s":"112–113, 115"}],"s":"95, 106–107"}],"s":"95, 97"},{"id":"o-plat-dolny-l","n":"płat dolny","la":"lobus inferior","i":"Płuca lewego; poniżej i ku tyłowi od szczeliny skośnej: prawie cała podstawa (bez języczka), część powierzchni żebrowej, większa część brzegu tylnego; 5 segmentów (6–10).","typ":"plat","c":[{"id":"o-s6-l","n":"segment górny","la":"segmentum superius","i":"Górny i tylny odcinek płata dolnego (6).","typ":"segment","nr":"6","s":"112–113, 115"},{"id":"o-s7-l","n":"segment podstawowy przyśrodkowy","la":"segmentum basale mediale","i":"Sercowy; po lewej mniejszy (słabsze oskrzele 7); wg niektórych tylko odmiana (7).","typ":"segment","nr":"7","s":"112–113, 115"},{"id":"o-s8-l","n":"segment podstawowy przedni","la":"segmentum basale anterius","i":"Część podstawy płata dolnego (8).","typ":"segment","nr":"8","s":"115"},{"id":"o-s9-l","n":"segment podstawowy boczny","la":"segmentum basale laterale","i":"Część podstawy płata dolnego (9).","typ":"segment","nr":"9","s":"115"},{"id":"o-s10-l","n":"segment podstawowy tylny","la":"segmentum basale posterius","i":"Część podstawy płata dolnego (10).","typ":"segment","nr":"10","s":"115"}],"s":"95, 106–107"},{"id":"o-wciecie-sercowe","n":"wcięcie sercowe","la":"incisura cardiaca","i":"Na brzegu przednim płuca lewego na wysokości 4.–5. przestrzeni międzychrzęstnej – brzeg odsunięty przez serce wypukla się w lewo.","typ":"linia","s":"95, 135"},{"id":"o-bruzda-luk-aorty","n":"bruzda dla łuku aorty","i":"Bardzo wyraźna, łukowato bezpośrednio nad wnęką.","typ":"bruzda","x":["luk-aorty"],"s":"93"},{"id":"o-bruzda-tpl","n":"bruzda dla tętnicy podobojczykowej lewej","i":"Od bruzdy łuku aorty ku szczytowi płuca.","typ":"bruzda","x":["t-podobojczykowa"],"s":"93"},{"id":"o-bruzda-zrgl","n":"bruzda dla żyły ramienno-głowowej lewej","la":"sulcus v. brachiocephalicae sinistrae","i":"Słaba, równolegle do bruzdy t. podobojczykowej i do przodu od niej.","typ":"bruzda","x":["z-ramienno-glowowa-lewa"],"s":"93, 97"},{"id":"o-bruzda-aorty-zstepujacej","n":"bruzda dla aorty zstępującej","la":"sulcus aorticus","i":"Przedłużenie bruzdy łuku aorty pionowo ku dołowi, do tyłu od wnęki i więzadła płucnego.","typ":"bruzda","x":["aorta-piersiowa"],"s":"93"}],"s":"86–87, 89"},{"id":"o-szczyt-pluca","n":"szczyt płuca","la":"apex pulmonis","i":"Zaokrąglony, tępy; wypełnia osklepek opłucnej w dole nadobojczykowym większym; z przodu 3–5 cm nad obojczykiem, z tyłu nie przekracza głowy I żebra. Sąsiedztwo: mm. pochyłe, t. i ż. podobojczykowa, splot ramienny; nad nim t. międzyżebrowa najwyższa.","typ":"czesc","x":["t-podobojczykowa","t-miedzyzebrowa-najwyzsza","t-piersiowa-wewnetrzna","t-podobojczykowa-prawa","z-podobojczykowa","z-podobojczykowa-prawa"],"s":"93, 95"},{"id":"o-podstawa-pluca","n":"podstawa płuca","la":"basis pulmonis","i":"Albo powierzchnia przeponowa (facies diaphragmatica); silnie wklęsła, półksiężycowata. Prawa nad prawym płatem wątroby; lewa nad lewym płatem wątroby, dnem żołądka i śledzioną. Lewa – głównie płat dolny i języczek; prawa – płat środkowy z przodu, dolny z tyłu.","typ":"powierzchnia","s":"95, 135"},{"id":"o-powierzchnia-zebrowa","n":"powierzchnia żebrowa","la":"facies costalis","i":"Albo boczna; największa, wypukła, do przodu, bocznie i ku tyłowi; graniczy ze ścianą klatki przez opłucną płucną, jamę opłucnej i opłucną ścienną.","typ":"powierzchnia","s":"90, 93"},{"id":"o-powierzchnia-srodpiersiowa","n":"powierzchnia śródpiersiowa","la":"facies mediastinalis","i":"Albo przyśrodkowa; mniejsza, wklęsła; leży na niej wnęka; narządy śródpiersia żłobią bruzdy i wgłębienia (widoczne po utrwaleniu).","typ":"powierzchnia","c":[{"id":"o-czesc-kregowa","n":"część kręgowa","la":"pars vertebralis","i":"Tylna część powierzchni przyśrodkowej (do tyłu od wnęki i więzadła płucnego), przylega do kręgosłupa.","typ":"czesc","s":"93"},{"id":"o-czesc-srodpiersiowa-pluca","n":"część śródpiersiowa","la":"pars mediastinalis","i":"Przednia część powierzchni przyśrodkowej z wyciskiem sercowym.","typ":"czesc","s":"93"}],"s":"93, 135"},{"id":"o-brzeg-przedni","n":"brzeg przedni","la":"margo anterior","i":"Cienki, prawie ostry, krótki; po prawej prawie pionowy, po lewej z wcięciem sercowym. Podczas wdechu wypełnia zachyłek żebrowo-śródpiersiowy przedni (po lewej poniżej 4. żebra niecałkowicie).","typ":"linia","s":"95, 135"},{"id":"o-brzeg-tylny","n":"brzeg tylny","la":"margo posterior","i":"Gruby, zaokrąglony; wypełnia głęboką bruzdę płucną klatki po obu stronach kręgosłupa.","typ":"linia","s":"95, 135"},{"id":"o-brzeg-dolny","n":"brzeg dolny","la":"margo inferior","i":"Ostry na wypukłości podstawy (wnika do zachyłka żebrowo-przeponowego), tępy przyśrodkowo. W rzucie (wydech): linia sutkowa – 6. chrząstka żebrowa, pachowa – 8. żebro, łopatkowa – 10. żebro, kręgosłup – wyrostek kolczysty Th10 (11); we wdechu o ok. 1 żebro niżej; po lewej nieco niżej.","typ":"linia","s":"95, 135"},{"id":"o-wneka-pluca","n":"wnęka płuca","la":"hilus pulmonis","i":"Wgłębienie na powierzchni śródpiersiowej, bliżej brzegu tylnego, w połowie wysokości; ok. 5 × 4 cm, głęb. ok. 2 cm; węzły chłonne i twory korzenia płuca.","typ":"czesc","s":"89, 93"},{"id":"o-korzen-pluca","n":"korzeń płuca","la":"radix pulmonis","i":"Oskrzela, t. płucna, 2 żż. płucne, gałęzie i żż. oskrzelowe, naczynia chłonne, splot płucny – objęte opłucną. Na wysokości Th5–Th7. Od przodu do tyłu (obie strony): ż. płucna górna, t. płucna, oskrzele. Od góry: po prawej – oskrzele nadtętnicze, t. płucna, oskrzele podtętnicze, ż. płucna dolna; po lewej – t. płucna, oskrzele, ż. płucna dolna. Do przodu n. przeponowy, do tyłu n. błędny; prawy za ż. główną górną, pod łukiem ż. nieparzystej; lewy pod łukiem aorty, do przodu od aorty zstępującej.","typ":"czesc","x":["z-plucna-gorna-prawa","z-plucna-dolna-prawa","z-plucna-gorna-lewa","z-plucna-dolna-lewa","gg-oskrzelowe","z-oskrzelowe","z-nieparzysta","luk-aorty","z-glowna-gorna","aorta-piersiowa"],"s":"89, 93"},{"id":"o-szczelina-skosna","n":"szczelina skośna","la":"fissura obliqua","i":"W obu płucach: z tyłu na wysokości wyrostka kolczystego Th3 – krzyżuje brzeg tylny ok. 6 cm poniżej szczytu (linia międzygrzebieniowa, wysokość rozdwojenia tchawicy), ku dołowi i do przodu do brzegu dolnego w linii przymostkowej na 6. żebrze; na powierzchni śródpiersiowej rozpoczyna się na górno-tylnym brzegu wnęki, a kończy na jej dolnym brzegu (opis płuca lewego; na prawym przebiega na ogół podobnie).","typ":"linia","s":"89, 104–105"},{"id":"o-powierzchnie-miedzyplatowe","n":"powierzchnie międzypłatowe","la":"facies interlobares","i":"Przylegające do siebie powierzchnie płatów wewnątrz szczelin, pokryte opłucną płucną – płaty przesuwają się względem siebie.","typ":"powierzchnia","s":"89"},{"id":"o-wycisk-sercowy","n":"wycisk sercowy","la":"impressio cardiaca","i":"Głęboka wklęsłość do przodu od wnęki i więzadła płucnego – serce w osierdziu; znacznie głębszy na płucu lewym (komora lewa, uszko lewe), po prawej przedsionek prawy.","typ":"bruzda","s":"93, 135"},{"id":"o-segmenty","n":"segmenty oskrzelowo-płucne","la":"segmenta bronchopulmonalia","i":"Części płatów zaopatrzone każda jednym oskrzelem segmentowym; po 10 w płucu, numerowane 1–10 jak ich oskrzela i tak samo nazwane. Stożki lub piramidy wierzchołkiem ku wnęce; częściowo przedzielone przegrodami międzysegmentowymi (w nich większe żyły); granice uwidacznia nastrzyknięcie lub podwiązanie oskrzela segmentowego.","typ":"linia","s":"89, 102–103"},{"id":"o-zraziki-plucne","n":"zraziki płucne","la":"lobuli pulmonis","i":"Małe odcinki miąższu odgraniczone przegrodami międzyzrazikowymi; zewnętrzne gruszkowate lub piramidowe, podstawą pod opłucną (zarys oczek barwnika płucnego); na powierzchni żebrowej ok. 1 × 1,5–2 cm.","typ":"obszar","c":[{"id":"o-grona","n":"grona","la":"acini","i":"Podstawowa jednostka anatomiczna i czynnościowa płuca: rozgałęzienia obu oskrzelików oddechowych jednego oskrzelika końcowego; spłaszczony stożek ok. 2 mm wysokości.","typ":"obszar","s":"83, 100–101"}],"s":"89, 115"},{"id":"o-przegrody-miedzyzrazikowe","n":"przegrody międzyzrazikowe","la":"septa interlobularia","i":"Z wiotkiej tkanki łącznej, wcinają się niecałkowicie; w nich żyły i naczynia chłonne; umożliwiają przesuwanie się zrazików.","typ":"linia","s":"89–90"},{"id":"o-naczynia-pluc","n":"naczynia płuc","i":"Dwa układy: naczynia płucne (krew czynnościowa – vasa publica) i naczynia oskrzelowe (krew odżywcza – vasa privata); oba się zespalają.","typ":"naczynia","c":[{"id":"o-naczynia-plucne","n":"naczynia płucne","la":"vasa publica","i":"Pień płucny i żyły płucne przeprowadzają przez płuca krew czynnościową dla całego ustroju – oddaje ona bezwodnik kwasu węglowego i zaopatruje się w tlen; także aparat podporowy płuca.","typ":"naczynia","c":[{"id":"o-pien-plucny","n":"pień płucny","la":"truncus pulmonalis","i":"Z prawej komory prowadzi krew „zużytą”; po lewej stronie aorty wstępującej skośnie ku górze, w lewo i ku tyłowi; pod łukiem aorty dzieli się na t. płucną prawą i lewą; średnica 30 mm.","typ":"tetnica","s":"121–122, 135"},{"id":"o-t-plucna-prawa","n":"tętnica płucna prawa","la":"a. pulmonalis dextra","i":"24 mm; prawie poziomo w prawo, ku tyłowi od aorty wstępującej i ż. głównej górnej, do przodu od oskrzela prawego; między łukiem aorty a tchawicą przykrywa rozdwojenie; krzyżuje oskrzele główne poniżej oskrzela płatowego górnego.","typ":"tetnica","c":[{"id":"o-czesc-miedzyplatowa-p","n":"część międzypłatowa","la":"pars interlobaris","i":"Odcinek t. płucnej prawej w okolicy szczelin aż do odejścia gałęzi płata dolnego; z niej słabsze gałęzie tylne płata górnego i gałąź płata środkowego.","typ":"czesc","s":"121–123"}],"s":"78, 121–122"},{"id":"o-t-plucna-lewa","n":"tętnica płucna lewa","la":"a. pulmonalis sinistra","i":"20 mm; ku górze, ku tyłowi i w lewo, do przodu od oskrzela lewego i aorty zstępującej; krzyżuje od góry oskrzele główne lewe – oskrzele płatowe górne lewe przechodzi pod tętnicą (bronchus hyparterialis).","typ":"tetnica","c":[{"id":"o-czesc-miedzyplatowa-l","n":"część międzypłatowa","la":"pars interlobaris","i":"Odcinek t. płucnej lewej aż do miejsca odejścia odgałęzień do płata dolnego; z niej tętnice tylne płata górnego i gałęzie płata dolnego.","typ":"czesc","s":"121–123"}],"s":"78, 121–122"},{"id":"o-tt-segmentowe","n":"tętnice segmentowe","i":"Odpowiadają oskrzelom segmentowym, te same nazwy; biegną wzdłuż oskrzeli: przy wstępujących przyśrodkowo, przy poziomych wzdłuż górnego brzegu, przy zstępujących bocznie; tętnice końcowe. Typ drzewiasty lub krzaczasty.","typ":"tetnica","c":[{"id":"o-tt-plata-gornego-prawego","n":"tętnice prawego płata górnego","i":"Z przedniego (silniejsze, przy wnęce) i tylnego obwodu (z części międzypłatowej) t. płucnej prawej; często wspólny pień przednich.","typ":"grupa-t","c":[{"id":"o-tps-szczytowa-p","n":"gałąź szczytowa","la":"ramus apicalis","i":"Wzdłuż oskrzela segmentowego szczytowego (1) do segmentu szczytowego.","typ":"tetnica","s":"122–123"},{"id":"o-tps-przednia-p","n":"gałąź przednia","la":"ramus anterior","i":"Wzdłuż oskrzela segmentowego przedniego (3).","typ":"tetnica","s":"122–123"},{"id":"o-tps-tylna-gorna-p","n":"gałąź tylna górna","la":"ramus posterior superior","i":"Jedna z dwóch oddzielnych gałęzi segmentu tylnego (2).","typ":"tetnica","s":"122–123"},{"id":"o-tps-tylna-dolna-p","n":"gałąź tylna dolna","la":"ramus posterior inferior","i":"Druga gałąź segmentu tylnego (2), z części międzypłatowej.","typ":"tetnica","s":"122–123"}],"s":"122–123"},{"id":"o-tt-plata-srodkowego","n":"tętnice płata środkowego","i":"Zwykle jedna tętnica z przedniego obwodu części międzypłatowej t. płucnej prawej.","typ":"grupa-t","c":[{"id":"o-tps-plata-srodkowego","n":"gałąź płata środkowego","la":"ramus lobi medii","i":"Dzieli się na gałąź boczną i przyśrodkową (czasem odchodzą samodzielnie).","typ":"tetnica","c":[{"id":"o-tps-boczna","n":"gałąź boczna","la":"ramus lateralis","i":"Do segmentu bocznego (4).","typ":"tetnica","s":"122–123"},{"id":"o-tps-przysrodkowa","n":"gałąź przyśrodkowa","la":"ramus medialis","i":"Do segmentu przyśrodkowego (5).","typ":"tetnica","s":"122–123"}],"s":"122–123"}],"s":"122–123"},{"id":"o-tt-plata-gornego-lewego","n":"tętnice lewego płata górnego","i":"Większa liczba mniejszych tętnic (4–8) z przodu przy wnęce i z tyłu z części międzypłatowej t. płucnej lewej; liczba i przebieg bardzo zmienne.","typ":"grupa-t","c":[{"id":"o-tps-szczytowa-l","n":"gałąź szczytowa","la":"ramus apicalis","i":"Do szczytowej części płata górnego lewego.","typ":"tetnica","s":"122–123"},{"id":"o-tps-tylna-l","n":"gałąź tylna","la":"ramus posterior","i":"Do segmentu tylnego.","typ":"tetnica","s":"122–123"},{"id":"o-tps-przednia-zstepujaca","n":"gałąź przednia zstępująca","la":"ramus anterior descendens","i":"Do segmentu przedniego.","typ":"tetnica","s":"122–124"},{"id":"o-tps-przednia-boczna","n":"gałąź przednia boczna","la":"ramus anterior lateralis","i":"Do segmentu przedniego.","typ":"tetnica","s":"122–124"},{"id":"o-tps-jezyczka-gorna","n":"gałąź języczka górna","la":"ramus lingularis superior","i":"Do segmentu języczka górnego (4).","typ":"tetnica","s":"124"},{"id":"o-tps-jezyczka-dolna","n":"gałąź języczka dolna","la":"ramus lingularis inferior","i":"Do segmentu języczka dolnego (5).","typ":"tetnica","s":"124"}],"s":"122–123"},{"id":"o-tt-platow-dolnych","n":"tętnice prawego i lewego płata dolnego","i":"Mniej zmienne niż tętnice płata górnego; obustronnie 5 tętnic segmentowych o tych samych nazwach co oskrzela.","typ":"grupa-t","c":[{"id":"o-tps-gorna-pd","n":"gałąź górna","la":"ramus superior lobi inferioris","i":"Do segmentu górnego (6) płata dolnego.","typ":"tetnica","s":"124"},{"id":"o-tps-podst-przysrodkowa","n":"gałąź podstawowa przyśrodkowa","la":"ramus basalis medialis","i":"Czyli sercowa – do segmentu podstawowego przyśrodkowego (7).","typ":"tetnica","s":"124"},{"id":"o-tps-podst-przednia","n":"gałąź podstawowa przednia","la":"ramus basalis anterior","i":"Do segmentu podstawowego przedniego (8).","typ":"tetnica","s":"124"},{"id":"o-tps-podst-boczna","n":"gałąź podstawowa boczna","la":"ramus basalis lateralis","i":"Do segmentu podstawowego bocznego (9).","typ":"tetnica","s":"124"},{"id":"o-tps-podst-tylna","n":"gałąź podstawowa tylna","la":"ramus basalis posterior","i":"Do segmentu podstawowego tylnego (10).","typ":"tetnica","s":"124"}],"s":"124"}],"s":"122–123"},{"id":"o-zz-plucne","n":"żyły płucne","la":"vv. pulmonales","i":"Prawa i lewa: po 2 żyły do lewego przedsionka (krew utlenowana); biegną promieniście ku wnęce, między segmentami i zrazikami – nie wzdłuż oskrzeli.","typ":"zyla","x":["z-plucna-gorna-prawa","z-plucna-dolna-prawa","z-plucna-gorna-lewa","z-plucna-dolna-lewa"],"c":[{"id":"o-z-plucna-gorna","n":"ż. płucna górna","la":"v. pulmonalis superior","i":"Lewa – z płata górnego, prawa – z płata górnego i środkowego; we wnęce najbardziej do przodu, do przodu od tętnicy.","typ":"zyla","x":["z-plucna-gorna-prawa","z-plucna-gorna-lewa"],"s":"124"},{"id":"o-z-plucna-dolna","n":"ż. płucna dolna","la":"v. pulmonalis inferior","i":"Z płata dolnego; we wnęce najniżej, ku dołowi od oskrzela; pień górny i dolny.","typ":"zyla","x":["z-plucna-dolna-prawa","z-plucna-dolna-lewa"],"c":[{"id":"o-zpd-pien-gorny","n":"pień górny","i":"Głównie żyła biegnąca poziomo wzdłuż dolnej granicy segmentu górnego (6), z dopływami z tego i sąsiednich segmentów.","typ":"zyla","s":"124"},{"id":"o-zpd-pien-dolny","n":"pień dolny","i":"Z większej żyły międzysegmentowej (przegroda między segmentem 7 a 10) i żył części podstawowej płata dolnego.","typ":"zyla","s":"124"}],"s":"124"},{"id":"o-zz-miedzysegmentowe","n":"żyły międzysegmentowe","la":"vv. intersegmentales","i":"Większe żyły między sąsiednimi segmentami (w przegrodach międzysegmentowych); każda zbiera krew z obszaru 2 tętnic.","typ":"zyla","c":[{"id":"o-zms-gorne","n":"żyły międzysegmentowe górne","la":"vv. intersegmentales superiores","i":"Obustronnie z płata górnego (głębokie, przeważnie 2) – do ż. płucnej górnej.","typ":"zyla","s":"124"},{"id":"o-zms-plata-srodkowego","n":"żyły międzysegmentowe płata środkowego","la":"vv. intersegmentales lobi medii","i":"Po stronie prawej; do ż. płucnej górnej prawej.","typ":"zyla","s":"124"},{"id":"o-zms-jezyczka","n":"żyły międzysegmentowe języczka","la":"vv. intersegmentales lingulares","i":"Po stronie lewej; do ż. płucnej górnej lewej.","typ":"zyla","s":"124"},{"id":"o-zms-dolne","n":"żyły międzysegmentowe dolne","la":"vv. intersegmentales inferiores","i":"Żyły płata dolnego obustronnie – do ż. płucnej dolnej.","typ":"zyla","s":"124"}],"s":"112–113, 124"},{"id":"o-zz-miedzyzrazikowe","n":"żyły międzyzrazikowe","la":"vv. interlobulares","i":"Mniejsze żyły biegnące między zrazikami (w przegrodach międzyzrazikowych); przyjmują najdrobniejsze żyłki spomiędzy gron.","typ":"zyla","s":"122–123"}],"s":"124, 135"}],"s":"121–122, 135"},{"id":"o-naczynia-oskrzelowe","n":"naczynia oskrzelowe","la":"vasa privata","i":"Krew odżywcza do ścian oskrzeli i naczyń, węzłów chłonnych, tkanki łącznej i opłucnej płucnej; zespolenia z gałązkami t. płucnej powiększają się przy zatorze.","typ":"naczynia","c":[{"id":"o-gg-oskrzelowe","n":"gałęzie oskrzelowe","la":"rami bronchiales","i":"Tylne – przeważnie 2 dla oskrzela lewego i 1 dla prawego z części początkowej aorty piersiowej (prawa często z t. międzyżebrowej tylnej); przednie – po 1 z t. piersiowej wewnętrznej (lub t. osierdziowo-przeponowej). Towarzyszą oskrzelom aż do oskrzelików.","typ":"tetnica","x":["gg-oskrzelowe","t-piersiowa-wewn--gg-oskrzelowe","aorta-piersiowa","t-piersiowa-wewnetrzna","tt-miedzyzebrowe-tylne","t-osierdziowo-przeponowa"],"c":[{"id":"o-gg-oskrzelowe-tylne","n":"gałęzie oskrzelowe tylne","i":"Przeważnie 2 dla oskrzela lewego i 1 dla prawego, z części początkowej aorty piersiowej (zwykle wspólny pień przy górnym brzegu lewego oskrzela; prawa często z prawej t. międzyżebrowej tylnej).","typ":"tetnica","x":["aorta-piersiowa","gg-oskrzelowe","tt-miedzyzebrowe-tylne"],"s":"124"},{"id":"o-gg-oskrzelowe-przednie","n":"gałęzie oskrzelowe przednie","i":"Po jednej dla każdego oskrzela z t. piersiowej wewnętrznej lub jej gałęzi – t. osierdziowo-przeponowej.","typ":"tetnica","x":["t-piersiowa-wewn--gg-oskrzelowe","t-piersiowa-wewnetrzna","t-osierdziowo-przeponowa"],"s":"124"}],"s":"81, 124"},{"id":"o-zz-oskrzelowe","n":"żyły oskrzelowe","la":"vv. bronchiales","i":"Przy wnęce: po prawej do ż. nieparzystej (tylne) i ż. ramienno-głowowej prawej (przednie), po lewej do ż. nieparzystej krótkiej (tylne) i ż. ramienno-głowowej lewej (przednie); dalsze od wnęki – do żż. płucnych.","typ":"zyla","x":["z-oskrzelowe","z-rg--oskrzelowe","z-nieparzysta","z-nieparzysta-krotka","z-ramienno-glowowa-prawa","z-ramienno-glowowa-lewa"],"s":"81, 124"}],"s":"121–122, 124"}],"s":"121–122, 135"},{"id":"o-naczynia-chlonne-pluc","n":"naczynia i węzły chłonne","i":"Droga chłonki z płuc głównie wzdłuż drzewa oskrzelowo-tchawiczego, poza tym przez węzły śródpiersiowe tylne, węzły więzadła płucnego i pod przeponą; sieć powierzchowna (podopłucnowa) i głęboka. Główny odpływ: przez górne węzły tchawiczo-oskrzelowe (częściowo przez węzły tchawicze) i pnie oskrzelowo-śródpiersiowe do kąta żylnego; przeważnie obustronnie dwa pnie – przedni (od przodu do kąta żylnego) i tylny (prawy zazwyczaj do przewodu chłonnego prawego, lewy do przewodu piersiowego).","typ":"naczynia","c":[{"id":"o-wezly-oskrzelowo-plucne","n":"węzły chłonne oskrzelowo-płucne","la":"nodi lymphatici bronchopulmonales","i":"Czyli węzły wnękowe – w miejscach odejścia oskrzeli płatowych i ich gałęzi (do grupy tej zalicza się również węzły położone w okolicy rozdwojenia tchawicy); powiększone (np. w gruźlicy) widoczne w rentgenogramie.","typ":"wezly","s":"124, 127"},{"id":"o-wezly-plucne","n":"węzły chłonne płucne","la":"nodi lymphatici pulmonales","i":"Głębiej w płucu, w kątach podziału oskrzeli; niektórzy (Hayek) uważają je tylko za skupienia barwnika płucnego, nie za prawdziwe węzły.","typ":"wezly","s":"124"},{"id":"o-wezly-tchawiczo-oskrzelowe-gorne","n":"węzły chłonne tchawiczo-oskrzelowe górne","la":"nodi lymphatici tracheobronchiales superiores","i":"Obustronnie w kątach między tchawicą a oskrzelem.","typ":"wezly","s":"124, 127"},{"id":"o-wezly-tchawiczo-oskrzelowe-dolne","n":"węzły chłonne tchawiczo-oskrzelowe dolne","la":"nodi lymphatici tracheobronchiales inferiores","i":"W kącie rozdwojenia tchawicy.","typ":"wezly","s":"124, 127"},{"id":"o-wezly-tchawicze","n":"węzły tchawicze","la":"nodi lymphatici tracheales","i":"Ku górze od górnych węzłów tchawiczo-oskrzelowych, obustronnie wzdłuż bocznego obwodu tchawicy.","typ":"wezly","s":"127"},{"id":"o-wezly-wiezadla-plucnego","n":"węzły chłonne więzadła płucnego","i":"Drobne, w więzadle płucnym; zaliczane do węzłów śródpiersiowych tylnych.","typ":"wezly","s":"124, 127"}],"s":"124, 127"}],"s":"81, 86–87"},{"id":"o-oplucna","n":"opłucna","la":"pleura","i":"Błona surowicza – dla każdego płuca zamknięty worek (prawy i lewy niezależne); blaszka ścienna i płucna, między nimi jama opłucnej. Tętnice: opłucna żebrowa – tt. międzyżebrowe tylne i gg. międzyżebrowe przednie; śródpiersiowa – t. osierdziowo-przeponowa, gg. śródpiersiowe i przełykowe; przeponowa – tt. przeponowe górne i t. mięśniowo-przeponowa; płucna – gałęzie oskrzelowe. Żyły towarzyszą tętnicom. Naczynia chłonne: tkanka podopłucnowa opłucnej ściennej bogata w naczynia chłonne; opłucna płucna – naczynia sieci powierzchownej płuca. Nerwy: opłucna płucna – włókna układu współczulnego; opłucna ścienna – włókna czuciowe: opłucna żebrowa – gałązki opłucnowe 2.–10. n. międzyżebrowego, osklepek, opłucna śródpiersiowa i przeponowa – gałązki n. przeponowego (podrażnienie opłucnej przeponowej – bóle promieniujące do barku).","typ":"narzad","r":"oplucna","c":[{"id":"o-oplucna-plucna","n":"opłucna płucna","la":"pleura pulmonalis","i":"Albo trzewna (pleura visceralis); ściśle obejmuje płuco z wyjątkiem wnęki; wnika do szczelin międzypłatowych. Wolną powierzchnię pokrywa pojedyncza warstwa płaskich komórek (mesothelium); ma drobniutkie, cylindryczne wypustki ok. 1 mm długości – kosmki płucne (villi pulmonales), zwłaszcza na brzegach płata dolnego.","typ":"blona","x":["gg-oskrzelowe"],"s":"137, 162"},{"id":"o-oplucna-scienna","n":"opłucna ścienna","la":"pleura parietalis","i":"Wyścieła komorę płuca; części: żebrowa, przeponowa, śródpiersiowa i osklepek; przechodzi w płucną przy wnęce i w więzadle płucnym.","typ":"blona","c":[{"id":"o-powiez-wewnatrzpiersiowa","n":"powięź wewnątrzpiersiowa","la":"fascia endothoracica","i":"Najgłębsza warstwa łącznotkankowa opłucnej ściennej – tkanka podopłucnowa (albo podsurowicza) – w ścianie klatki piersiowej nosi nazwę powięzi wewnątrzpiersiowej.","typ":"powiez","s":"139–140"},{"id":"o-oplucna-zebrowa","n":"opłucna żebrowa","la":"pleura costalis","i":"Przez powięź wewnątrzpiersiową na mostku, żebrach, mm. międzyżebrowych i bocznie na trzonach kręgów (opłucna kręgowa); do wewnętrznej powierzchni żeber przytwierdzona luźniej, mocniej do głów żeber, bocznej powierzchni trzonów kręgów i powięzi mięśni międzyżebrowych.","typ":"blona","x":["tt-miedzyzebrowe-tylne","gg-miedzyzebrowe-przednie"],"c":[{"id":"o-oplucna-kregowa","n":"opłucna kręgowa","la":"pleura vertebralis","i":"Tylna część opłucnej żebrowej na bocznej powierzchni trzonów kręgów piersiowych i więzadłach żebrowo-kręgowych; przechodzi w opłucną śródpiersiową.","typ":"czesc","s":"12–13, 139–140"}],"s":"12–13, 139–140"},{"id":"o-oplucna-przeponowa","n":"opłucna przeponowa","la":"pleura diaphragmatica","i":"Pokrywa kopuły przepony prawie do jej przyczepów; pole środkowe przepony pod osierdziem nie jest pokryte; bardzo cienka.","typ":"blona","x":["tt-przeponowe-gorne","t-miesniowo-przeponowa"],"c":[{"id":"o-powiez-przeponowo-oplucnowa","n":"powięź przeponowo-opłucnowa","la":"fascia phrenicopleuralis","i":"Uboga warstwa tkanki podopłucnowej (część powięzi wewnątrzpiersiowej), którą bardzo cienka opłucna przeponowa skleja się z przeponą.","typ":"powiez","s":"139–140"}],"s":"139–140, 162"},{"id":"o-oplucna-srodpiersiowa","n":"opłucna śródpiersiowa","la":"pleura mediastinalis","i":"Między kręgosłupem a mostkiem – ściana boczna śródpiersia; część na osierdziu – opłucna osierdziowa (pod nią n. przeponowy). Prawa pokrywa m.in. przełyk, tchawicę, ż. nieparzystą, ż. główną górną; lewa – aortę, t. podobojczykową lewą, przełyk.","typ":"blona","x":["t-osierdziowo-przeponowa","gg-srodpiersiowe","gg-przelykowe","z-nieparzysta","z-glowna-gorna","z-glowna-dolna","z-ramienno-glowowa-prawa","aorta-piersiowa","luk-aorty","t-podobojczykowa","t-szyjna-wspolna","z-ramienno-glowowa-lewa"],"s":"139–142"},{"id":"o-osklepek-oplucnej","n":"osklepek opłucnej","la":"cupula pleurae","i":"Górna część worka ściennego nad otworem górnym klatki w podstawie szyi; z tyłu na wysokości głowy I żebra, z przodu kilka cm nad otworem górnym; więzadło kręgowo-opłucnowe i żebrowo-opłucnowe, błona nadopłucnowa; nad nim łukowato t. międzyżebrowa najwyższa.","typ":"blona","x":["t-miedzyzebrowa-najwyzsza","t-podobojczykowa","t-piersiowa-wewnetrzna"],"c":[{"id":"o-blona-nadoplucnowa","n":"błona nadopłucnowa","la":"membrana suprapleuralis","i":"Wg N.A.P. – łącznotkankowe osłonki mięśni, naczyń i nerwów wraz z więzadłami wzmacniające cienką błonę osklepka opłucnej.","typ":"blona","s":"141–142"}],"s":"93, 139–140"},{"id":"o-kat-zebrowo-przeponowy","n":"kąt żebrowo-przeponowy","la":"angulus costodiaphragmaticus","i":"Kąt przejścia opłucnej żebrowej w przeponową; za nim zachyłek żebrowo-przeponowy.","typ":"kat","s":"141–142"},{"id":"o-kat-przeponowo-srodpiersiowy","n":"kąt przeponowo-śródpiersiowy","la":"angulus phrenicomediastinalis","i":"Między opłucną śródpiersiową a przeponową; z tyłu (za sercem) prosty lub rozwarty, z przodu ostry.","typ":"kat","s":"141–142, 148–149"},{"id":"o-kat-zebrowo-srodpiersiowy-przedni","n":"kąt żebrowo-śródpiersiowy przedni","la":"angulus costomediastinalis anterior","i":"Przejście opłucnej żebrowej w śródpiersiową za mostkiem; za nim zachyłek żebrowo-śródpiersiowy przedni.","typ":"kat","s":"141–142"},{"id":"o-kat-zebrowo-srodpiersiowy-tylny","n":"kąt żebrowo-śródpiersiowy tylny","la":"angulus costomediastinalis posterior","i":"Przejście opłucnej żebrowej (kręgowej) w śródpiersiową przy kręgosłupie.","typ":"kat","s":"12–13, 141–142"}],"s":"137, 139–140"},{"id":"o-jama-oplucnej","n":"jama opłucnej","la":"cavum pleurae","i":"Włosowata szczelina ślizgowa z niewielką ilością płynu surowiczego; ciśnienie ujemne (wydech ok. 5, wdech ok. 30 mm Hg); powietrze w niej – odma opłucna, płuco się zapada.","typ":"jama","s":"129, 137"},{"id":"o-zachylki-oplucnowe","n":"zachyłki opłucnowe","la":"recessus pleurales","i":"Miejsca przejścia jednej części opłucnej ściennej w drugą – często szczelinowate; we wdechu płuco wsuwa się w nie brzegami (przestrzenie dopełniające). N.A.P.: zatoki opłucnej (sinus pleurae). Często wytwarzają się w nich skupiska tłuszczu – fałdy tłuszczowe (plicae adiposae) opłucnej ściennej.","typ":"zachylek","c":[{"id":"o-zachylek-zebrowo-przeponowy","n":"zachyłek żebrowo-przeponowy","la":"recessus costodiaphragmaticus","i":"Sierpowata szczelina między opłucną żebrową a przeponową od nasady wyrostka mieczykowatego do Th12; najgłębszy nieco ku tyłowi od linii pachowej; dno – dolna granica opłucnej; nawet w głębokim wdechu zwykle niecałkowicie wypełniony. Głębokość zmniejsza się do przodu i ku tyłowi (w linii przymostkowej ok. 2 cm). Dwie części: górna – przestrzeń dopełniająca, w którą płuco wsuwa się we wdechu; dolna – opłucna przeponowa i żebrowa stykają się, przedzielone tylko włosowatą szczeliną, w którą płuco przeważnie nie zstępuje.","typ":"zachylek","s":"141–143"},{"id":"o-zachylek-zebrowo-srodpiersiowy-przedni","n":"zachyłek żebrowo-śródpiersiowy przedni","la":"recessus costomediastinalis anterior","i":"Za mostkiem i chrząstkami żebrowymi; oba worki zbliżają się do siebie na wysokości środka mostka; po lewej przy wcięciu sercowym (4.–5. przestrzeń) głębszy – nawet w głębokim wdechu niewypełniony.","typ":"zachylek","s":"12–13, 143"},{"id":"o-zachylek-zebrowo-srodpiersiowy-tylny","n":"zachyłek żebrowo-śródpiersiowy tylny","la":"recessus costomediastinalis posterior","i":"Przejście opłucnej kręgowej w śródpiersiową; po lewej łukowate bez zachyłka; po prawej (od Th3–4) zachyłek śródpiersiowo-kręgowy między kręgosłupem (ż. nieparzystą) a przełykiem.","typ":"zachylek","s":"12–13, 141–142"},{"id":"o-zachylek-przeponowo-srodpiersiowy","n":"zachyłek przeponowo-śródpiersiowy","la":"recessus phrenicomediastinalis","i":"Przejście opłucnej przeponowej w śródpiersiową wzdłuż pola śródpiersiowego przepony (Th12 – otwór ż. głównej dolnej / rozwór aortowy i przełykowy – przyczep osierdzia – koniec mostka); krótka szczelina między osierdziem a przeponą.","typ":"zachylek","s":"141–142, 148–149"}],"s":"141–142, 162"},{"id":"o-przestrzenie-dopelniajace","n":"przestrzenie dopełniające","i":"Czyli zapasowe – części zachyłków, w które płuco wsuwa się brzegami podczas wdechu (przednia – w zachyłku żebrowo-śródpiersiowym przednim, dolna – w żebrowo-przeponowym).","typ":"obszar","s":"143–145"},{"id":"o-krezka-pluca","n":"krezka płuca","la":"mesopneumonium","i":"Przejście opłucnej śródpiersiowej w płucną: obejmuje korzeń płuca jak niski kołnierz otwarty ku dołowi, granica wnęki; dolna część – więzadło płucne. Ustawiona czołowo; na przekroju strzałkowym kształt maczugi.","typ":"blona","c":[{"id":"o-wiezadlo-plucne","n":"więzadło płucne","la":"ligamentum pulmonale","i":"Podwójna blaszka trójkątna ustawiona prawie czołowo: od dolnej części korzenia prawie do przepony; zawiera kilka żył, węzły i naczynia chłonne; hamuje rozstępowanie się powierzchni śródpiersiowych we wdechu.","typ":"wiezadlo","s":"93, 148–149"}],"s":"93, 95"}],"s":"137, 139–140"},{"id":"o-granice-oplucnej","n":"granice opłucnej","i":"Linie graniczne – rzut dna zachyłków żebrowo-śródpiersiowego przedniego i żebrowo-przeponowego na ścianę klatki piersiowej; wraz z brzegami płuc (położenie wydechu i wdechu) i szczelinami mają duże znaczenie przy opukiwaniu.","typ":"grupa-linii","r":"oplucna","c":[{"id":"o-przednia-linia-graniczna","n":"przednia linia graniczna","la":"limes anterior pleurae","i":"Od tylnej strony stawu mostkowo-obojczykowego zbieżnie do granicy rękojeści i trzonu mostka (stykają się nieco w lewo od linii pośrodkowej), równolegle do końców mostkowych 4. chrząstki żebrowej; dalej prawa do 6. chrząstki żebrowej, lewa łukiem bocznie przez 4. i 5. przestrzeń międzyżebrową do 6. chrząstki. Asymetryczna i bardzo zmienna.","typ":"linia","s":"148–151"},{"id":"o-dolna-linia-graniczna","n":"dolna linia graniczna","la":"limes inferior pleurae","i":"W linii sutkowej – 7. przestrzeń międzyżebrowa, w linii pachowej – 9. przestrzeń (10. żebro), w linii łopatkowej – 11. żebro, do kręgosłupa na wysokości Th12; po lewej nieco niżej. Z tyłu krzyżuje 11. i 12. żebro.","typ":"linia","s":"150–152"},{"id":"o-trojkat-grasiczy","n":"trójkąt grasiczy","la":"trigonum thymicum","i":"Pole nad zbiegiem przednich linii granicznych za rękojeścią mostka nie pokryte opłucną; grasica (u dorosłego ciało tłuszczowe).","typ":"obszar","s":"12–13, 150–151"},{"id":"o-trojkat-osierdziowy","n":"trójkąt osierdziowy","la":"trigonum pericardiacum","i":"Pole poniżej rozejścia się linii (od 4. chrząstki), większe, za mostkiem i końcami 4.–5. przestrzeni po lewej; osierdzie przylega do ściany klatki – bezwzględne stłumienie serca.","typ":"obszar","s":"12–13, 150–151"},{"id":"o-linia-przymostkowa","n":"linia przymostkowa","la":"linea parasternalis","i":"Linia orientacyjna; w jej przecięciu z 6. żebrem szczelina skośna dochodzi do brzegu dolnego płuca.","typ":"linia-or","s":"106–107, 150–151"},{"id":"o-linia-sutkowa","n":"linia sutkowa","la":"linea mamillaris","i":"Linia orientacyjna: brzeg dolny płuca – 6. chrząstka żebrowa (wdech 7.), granica opłucnej – 7. przestrzeń międzyżebrowa.","typ":"linia-or","s":"150–152"},{"id":"o-linia-pachowa","n":"linia pachowa","la":"linea axillaris media","i":"Środkowa; brzeg dolny płuca – 8. żebro (wdech 8. przestrzeń), granica opłucnej – 9. przestrzeń; tu zaczyna się szczelina pozioma.","typ":"linia-or","s":"106–107, 152"},{"id":"o-linia-lopatkowa","n":"linia łopatkowa","i":"Linia orientacyjna z tyłu: brzeg dolny płuca – 10. żebro (wdech 10. przestrzeń), granica opłucnej – 11. żebro.","typ":"linia-or","s":"152, 154–155"},{"id":"o-linia-miedzygrzebieniowa","n":"linia międzygrzebieniowa","la":"linea interspinalis","i":"Łączy początki obu grzebieni łopatki; odpowiada rozdwojeniu tchawicy; tu szczelina skośna krzyżuje brzeg tylny płuca.","typ":"linia-or","s":"69, 106–107"}],"s":"148–151"},{"id":"o-srodpiersie","n":"śródpiersie","la":"mediastinum","i":"Pośrodkowa przestrzeń między workami opłucnej, kręgosłupem piersiowym a mostkiem; ku górze przechodzi w szyję, od dołu przepona; boki pokrywa opłucna śródpiersiowa. Podział płaszczyzną czołową przez korzeń i więzadło płucne na jamę przednią i tylną. Nierzadko stosowany jest podział na cztery części: jama śródpiersiowa górna (cavum mediastinale superius) – powyżej płaszczyzny biegnącej od chrząstkozrostu między rękojeścią a trzonem mostka do dolnej części trzonu Th4 – oraz część dolna: jama śródpiersiowa przednia, środkowa i tylna (cavum mediastinale anterius, medium et posterius).","typ":"jama","r":"srodpiersie","c":[{"id":"o-jama-srodpiersiowa-przednia","n":"jama śródpiersiowa przednia","la":"cavum mediastinale anterius","i":"Serce z osierdziem, grasica (ciało tłuszczowe), ż. główna górna i dolna, aorta wstępująca z łukiem i jej gałęziami, naczynia płucne, nn. przeponowe z naczyniami osierdziowo-przeponowymi.","typ":"jama","x":["aorta-wstepujaca","luk-aorty","z-glowna-gorna","z-glowna-dolna","t-osierdziowo-przeponowa","z-osierdziowo-przeponowe"],"s":"157–158"},{"id":"o-jama-srodpiersiowa-tylna","n":"jama śródpiersiowa tylna","la":"cavum mediastinale posterius","i":"Aorta zstępująca, ż. nieparzysta i nieparzysta krótka, przełyk, tchawica z rozdwojeniem i oskrzela główne, nn. błędne z n. krtaniowym wstecznym lewym, częściowo nn. trzewne, przewód piersiowy.","typ":"jama","x":["aorta-piersiowa","z-nieparzysta","z-nieparzysta-krotka"],"s":"75, 157"},{"id":"o-przegroda-srodpiersiowa","n":"przegroda śródpiersiowa","la":"septum mediastinale","i":"Najwęższe miejsce śródpiersia tuż za mostkiem (3.–4. żebro), gdzie zlepiają się oba zachyłki żebrowo-śródpiersiowe przednie. Drugie wąskie miejsce leży ku tyłowi od przełyku: worki opłucnej zbliżają się do siebie (po stronie prawej zachyłek śródpiersiowo-kręgowy) i tworzą rodzaj krezki przełyku.","typ":"obszar","s":"157–158"}],"s":"157–158"}],"s":"1–2"}},MTLO=null;
/* ===== Mapa tętnic – rysunek (ręcznie ułożone współrzędne). Dołączany do tools/app_mapa_tetnic.js skryptem work_mapa/max/asm.sh.
   Jednostka: ~1 mm. Postać od przodu, lewa strona ciała po prawej stronie rysunku (+x), y w dół, szczyt głowy y=0.
   Naczynia parzyste kończyn – po lewej stronie ciała; parzyste pnia (nerkowe, biodrowe wspólne…) – po obu stronach (kopie bez podpisu).
   Kończyny opisane w układzie kończyny: [w, s] – w: odsunięcie od osi (+ bocznie), s: odległość wzdłuż osi od stawu (bark / biodro).
   Tablice szczegółów (ramki A…) mają własny układ w mm i skalę s. ===== */
var MTL=(function(){
var F={},V={},O=[],R={};
/* MIRF: ramki rysowane w lustrzanym odbiciu (x -> W-x) – współrzędne w pliku pozostają jak w autorskim układzie ramki
   (D: oczodół LEWY od góry – linia pośrodkowa po prawej; H: LEWA połowa miednicy od strony przyśrodkowej – przód po prawej) */
var MIRF={D:100,H:200};
function mfx(f,P){var W=MIRF[f];if(!W||!P)return P;var o=P.slice();for(var i=0;i<o.length;i+=2)o[i]=W-o[i];return o}
function mfo(f,o){if(!MIRF[f]||!o||!o.grooves)return o;var q={};for(var k in o)q[k]=o[k];q.grooves=o.grooves.map(function(G){return [mfx(f,G[0]),G[1],G[2]]});return q}
function v(id,f,org,P,r0,r1,o){(V[id]=V[id]||[]).push([f,org,mfx(f,P),r0,r1,o||{}])}
function org(f,kind,P,o){O.push([f,kind,mfx(f,P),mfo(f,o||{})])}
function ot(f,kind,P,r0,r1,o){O.push([f,'T:'+kind,mfx(f,P),r0,r1,o||{}])}
function mir(P){var o=[];for(var i=0;i<P.length;i+=2)o.push(-P[i],P[i+1]);return o}
function sh(P,dx,dy){var o=[];for(var i=0;i<P.length;i+=2)o.push(P[i]+dx,P[i+1]+dy);return o}
/* układ kończyny: początek (x,y), kąt odwiedzenia (stopnie od pionu, + na zewnątrz), strona (+1 lewa) */
function limb(x,y,deg,side){var a=deg*Math.PI/180,u=[side*Math.sin(a),Math.cos(a)],w=[side*Math.cos(a),-Math.sin(a)];
  return function(P){var o=[];for(var i=0;i<P.length;i+=2){var q=P[i],s=P[i+1];o.push(x+u[0]*s+w[0]*q,y+u[1]*s+w[1]*q)}return o}}
var arm=limb(170,345,30,1),armR=limb(-170,345,8,-1),leg=limb(92,862,2.2,1),legR=limb(-92,862,1.2,-1);
function rev(P){var o=[];for(var i=P.length-2;i>=0;i-=2)o.push(P[i],P[i+1]);return o}

F.body={x:0,y:0,s:1,ord:1};

/* ---------- postać: zarys skóry (z ramieniem lewym odwiedzionym, prawym opuszczonym) ---------- */
var headL=[0,-3,30,1,54,14,69,36,76,66,77,100,75,118,82,116,86,128,85,146,79,160,72,166,66,186,58,202,50,214],
    neckL=[50,236,53,262,60,284,84,298,118,308,150,316,176,322],
    armLat=arm([44,10,50,48,46,100,41,170,38,240,36,300,37,330,40,368,38,420,32,480,26,540,25,566,38,592,50,626,47,654,38,674,36,702,32,740,20,764,0,772]),
    armMed=arm([-21,768,-34,745,-40,700,-42,646,-35,596,-26,565,-27,530,-31,470,-37,410,-38,360,-38,320,-40,260,-42,190,-44,130,-46,100]),
    trunkL=[150,430,140,476,134,540,126,612,121,660,132,720,154,780,172,830],
    legLat=leg([82,30,84,90,77,180,68,280,58,380,52,440,53,490,56,560,52,640,42,720,35,790,40,815,48,846,54,878,48,900]),
    legFoot=leg([30,912,0,918,-28,910,-44,892,-42,860,-38,828]),
    legMed=leg([-38,800,-36,760,-44,680,-50,580,-50,500,-54,440,-58,380,-66,280,-76,180,-84,110,-86,66]);
var legRall=legR([82,30,84,90,77,180,68,280,58,380,52,440,53,490,56,560,52,640,42,720,35,790,40,815,48,846,54,878,48,900,30,912,0,918,-28,910,-44,892,-42,860,-38,828,-38,800,-36,760,-44,680,-50,580,-50,500,-54,440,-58,380,-66,280,-76,180,-84,110,-86,66]),
    armRall=armR([44,10,50,48,46,100,41,170,38,240,36,300,37,330,40,368,38,420,32,480,26,540,25,566,38,592,50,626,47,654,38,674,36,702,32,740,20,764,0,772,-21,768,-34,745,-40,700,-42,646,-35,596,-26,565,-27,530,-31,470,-37,410,-38,360,-38,320,-40,260,-42,190,-44,130,-46,100]);
var skin=[].concat(headL,neckL,armLat,armMed,trunkL,legLat,legFoot,legMed,rev(legRall),[-172,830,-154,780,-132,720,-121,660,-126,612,-134,540,-140,476,-146,432],rev(armRall),rev(mir(neckL)),rev(mir(headL)).slice(0,-2));
org('body','skin',skin,{z:-60,D:70,st:3});

/* ---------- pomocnicze: rysunek otoczenia (blady, bez cienia, rzadkie kreskowanie) i kształty ---------- */
function mg(){var o={},i,k;for(i=0;i<arguments.length;i++)for(k in arguments[i]||{})o[k]=arguments[i][k];return o}
var CXH=[{ang:-34,sp:3.4,ampK:.35,lo:.42,lo2:.34,wmax:.7,op:.5}];
function cx(f,kind,P,o){org(f,kind,P,mg({a:.42,sh:0,z:-30,hatch:CXH,sw:[.35,.7],cop:.7,gl:.3},o))}
function cxt(f,kind,P,r0,r1,o){ot(f,kind,P,r0,r1,mg({a:.4,sh:0,z:-30,e0:'round',e1:'round'},o))}
function R1(v){return Math.round(v*10)/10}
function ell(x,y,rx,ry,rot,n){n=n||12;var o=[],c=Math.cos((rot||0)*Math.PI/180),s=Math.sin((rot||0)*Math.PI/180),i,a,u,w;for(i=0;i<n;i++){a=2*Math.PI*i/n;u=Math.cos(a)*rx;w=Math.sin(a)*ry;o.push(R1(x+u*c-w*s),R1(y+u*s+w*c))}return o}
/* połówka konturu od góry linii pośrodkowej (x=0) po stronie +x do dołu linii pośrodkowej -> pełny kontur symetryczny */
function sym(H){var m=mir(H),o=H.slice(),i;for(i=m.length-4;i>=2;i-=2)o.push(m[i],m[i+1]);return o}
function tr(P,dx,dy,k,rot){var o=[],c=Math.cos((rot||0)*Math.PI/180),s=Math.sin((rot||0)*Math.PI/180),i;k=k||1;for(i=0;i<P.length;i+=2)o.push(R1(dx+k*(P[i]*c-P[i+1]*s)),R1(dy+k*(P[i]*s+P[i+1]*c)));return o}
/* kręg od przodu: trzon (±bw, wysokość h) z wyrostkami poprzecznymi do ±tw */
function vert(y,h,bw,tw,tq){tq=tq||.45;return [-bw,y,bw,y,bw+2,y+h*.22,tw-2,y+h*(tq-.18),tw+1,y+h*tq,tw-3,y+h*(tq+.22),bw+2,y+h*.78,bw,y+h,-bw,y+h,-bw-2,y+h*.78,-tw+3,y+h*(tq+.22),-tw-1,y+h*tq,-tw+2,y+h*(tq-.18),-bw-2,y+h*.22]}

/* ---------- czaszka od przodu ---------- */
var cranH=[0,3,22,5,42,12,58,25,68,44,73,66,74,88,71,104,67,114,69,122,72,130,70,139,62,142,54,145,48,152,42,161,32,166,20,168,8,169,0,169];
org('body','bone',sym(cranH),{z:-50,D:36,a:.6,gl:.5,grooves:[[[50,22,63,44,69,70,67,96],5,4],[[-50,22,-63,44,-69,70,-67,96],5,4],[[-46,86,-26,84,-8,92,8,92,26,84,46,86],5,3.5],
  [[44,148,50,140,60,138,68,136],3,2],[[-44,148,-50,140,-60,138,-68,136],3,2]]});
var orbH=[13,100,20,94,33,92,45,94,52,100,53,112,50,124,42,131,28,132,17,128,12,117];
org('body','hole',orbH,{z:-49,D:9,a:.72});org('body','hole',mir(orbH),{z:-49,D:9,a:.72});
org('body','hole',[2,93,6,95,6,100,2,98],{z:-48.9,D:1.5,a:.5,kmin:1.2});
org('body','hole',sym([0,127,6,129,10,137,13,147,12,155,7,161,0,163]),{z:-49,D:5,a:.72});
org('body','bone',sym([0,102,4,103,7,116,8,127,4,130,0,129]),{z:-48.8,D:3,a:.6});
[1,-1].forEach(function(s){org('body','bone',tr([40,134,52,130,64,128,70,134,64,142,52,146,42,144],0,0,1).map(function(v,i){return i%2?v:v*s}),{z:-49.4,D:6,a:.5});
  org('body','hole',[s*24,139,s*27,138,s*28,141,s*25,142],{z:-48.8,D:1,a:.5,kmin:1.2});
  org('body','bone',[s*56,140,s*64,145,s*62,160,s*56,165,s*52,152],{z:-51,D:4,a:.55})});
/* zęby (zwarte) i żuchwa */
(function(){var g=[[[-31,180,0,181,31,180],1.2,.8]];[5,11,17,23,28].forEach(function(x){[1,-1].forEach(function(s){g.push([[s*x,168,s*x,180],1,.6],[[s*x*.97,181,s*x*.95,191],1,.6])})});
  org('body','bone',sym([0,168,12,167.5,24,166,30,167,31,175,30,183,26,189,16,192,0,193]),{z:-48.5,D:4,a:.6,gl:.55,grooves:g})})();
org('body','bone',sym([0,231,14,230,28,225,40,217,48,209,52,200,54,188,55,170,56,154,59,146,54,143,50,149,46,147,44,139,41,146,41,164,39,180,33,189,24,193,12,194,0,194]),
  {z:-49.2,D:9,a:.6,gl:.45,grooves:[[[22,214,34,206,44,192,46,178],2.5,2],[[-22,214,-34,206,-44,192,-46,178],2.5,2],[[-10,224,0,228,10,224],2,2]]});
[1,-1].forEach(function(s){org('body','hole',[s*20,206,s*23,205,s*24,208,s*21,209],{z:-49,D:1,a:.5,kmin:1.2})});
/* krtań, kość gnykowa, tarczyca */
org('body','bone',sym([0,224,10,229,22,223,25,227,13,236,0,237]),{z:-7.5,D:3,a:.55});
org('body','bone',sym([0,237,6,241,18,238,21,249,14,261,0,266]),{z:-7.4,D:5,a:.5,gl:.4,grooves:[[[0,238,0,262],2,1.4]]});
org('body','bone',sym([0,267,12,266,14,273,0,276]),{z:-7.4,D:3,a:.5});

/* ---------- kręgosłup: szyjny (C1–C7), piersiowy (T1–T12), lędźwiowy (L1–L5), kość krzyżowa ---------- */
var TV=[];(function(){var i,y;
  org('body','bone',[-38,163,-28,158,-14,161,0,159,14,161,28,158,38,163,36,169,24,171,0,168,-24,171,-36,169],{z:-52,D:4,a:.5});
  org('body','bone',[-6,160,-4,152,4,152,6,160,12,171,28,174,30,180,14,184,12,196,-12,196,-14,184,-30,180,-28,174,-12,171],{z:-52,D:5,a:.5});
  for(i=0;i<5;i++){y=197+i*17;org('body','bone',vert(y,15,11.5,28+i*1.2,.4),{z:-48,D:5,a:.5})}
  org('body','bone',vert(282,16,12.5,35,.4),{z:-48,D:5,a:.48});org('body','bone',vert(300,16,13,33,.4),{z:-48,D:5,a:.46});
  TV.push(290,308);y=317;for(i=0;i<10;i++){var h=22+i*12/9;org('body','bone',vert(y,h,13+i*.45,30-i*.75,.35),{z:-48,D:6,a:.4});TV.push(y+h*.4);y+=h+.8}
  for(i=0;i<5;i++){y=608+i*34;org('body','bone',vert(y,27,17.5+i,[33,37,42,40,38][i],.45),{z:-48,D:7,a:.5})}})();
org('body','bone',[-48,782,-30,778,0,780,30,778,48,782,44,800,36,826,26,852,16,874,8,884,0,886,-8,884,-16,874,-26,852,-36,826,-44,800],{z:-45,D:12,a:.5,gl:.4,
  grooves:[[[-30,792,0,796,30,792],2,1.6]]});
[798,820,840,858].forEach(function(y,i){var x=15-i*1.6;org('body','hole',ell(x,y,3.4-i*.4,2.6-i*.3,0,8),{z:-44.5,D:1.5,a:.6});org('body','hole',ell(-x,y,3.4-i*.4,2.6-i*.3,0,8),{z:-44.5,D:1.5,a:.6})});
ot('body','bone',[0,888,0,902],4,2,{z:-45,a:.5,e0:'round',e1:'round'});

/* ---------- żebra: tylne odcinki (za płucami, bladziej), przednie łuki i chrząstki żebrowe; mostek, obojczyki, łopatki ---------- */
/* [x, y] punktu najbardziej bocznego, połączenia żebrowo-chrzęstnego, dalej chrząstka do mostka (lub do chrząstki wyżej) */
var RIB=[[58,300,40,322,[28,328,16,331]],[86,326,50,352,[30,358,15,361]],[104,356,58,384,[36,390,15,393]],[116,388,64,418,[40,424,15,430]],[122,418,72,452,[42,458,15,464]],
  [126,447,80,488,[46,494,15,496]],[127,476,88,522,[56,530,30,526,14,516]],[126,505,98,552,[78,552,62,538]],[124,532,106,576,[94,574,82,562]],[120,556,112,596,[104,594,96,584]],[112,580,110,606,null],[94,600,92,614,null]];
function ribY(n,x){var r=RIB[n],P=[r[0],r[1],r[2],r[3]].concat(r[4]||[]),i;for(i=0;i+3<P.length;i+=2){var a=P[i],b=P[i+2];if((x<=a&&x>=b)||(x>=a&&x<=b))return P[i+1]+(P[i+3]-P[i+1])*(x-a)/((b-a)||1)}return null}
RIB.forEach(function(r,n){var c=TV[n],d=r[1]-c;[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  ot('body','bone',X([14,c,30,c-3,54,c+d*.12,r[0]*.78,c+d*.5,r[0]-2,c+d*.86,r[0],r[1]]),3.2,3,{z:-49,a:.24,e0:'round',e1:'open',sh:0});
  ot('body','bone',X([r[0],r[1],(r[0]+r[2])/2+3,(r[1]+r[3])/2-2,r[2],r[3]]),3.1,2.9,{z:-44,a:.42,e0:'open',e1:r[4]?'open':'round',sh:0});
  if(r[4])ot('body','ure',X([r[2],r[3]].concat(r[4])),2.7,2.6,{z:-44,a:.42,e0:'open',e1:'round',sh:0})})});
org('body','bone',[-8,318,-20,316,-25,324,-20,340,-14,356,-16,362,-15,400,-14,450,-13,498,-10,514,-6,520,-5,538,0,548,5,538,6,520,10,514,13,498,14,450,15,400,16,362,14,356,20,340,25,324,20,316,8,318,0,322],
  {z:-43,D:5,a:.45,gl:.5,grooves:[[[-15,360,15,360],1.6,1.2],[[-8,519,8,519],1.4,1]]});
[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  cx('body','bone',X([74,300,110,306,128,314,142,320,156,334,159,352,148,374,138,410,130,446,122,468,108,462,96,430,84,390,76,350,72,320]),{z:-55,D:10,a:.3});
  org('body','bone',X([150,302,170,296,186,302,182,312,164,312]),{z:-31,D:4,a:.55});
  org('body','bone',X([124,328,136,318,146,320,142,330,130,336]),{z:-31,D:3,a:.5});
  ot('body','bone',X([18,317,44,323,74,321,104,313,134,307,158,305,174,305]),6.2,5.4,{z:-30,a:.62,e0:'round',e1:'round'})});

/* ---------- miednica: kości miedniczne (talerz, kolec, panewka, gałęzie łonowe i kulszowe, otwór zasłoniony), spojenie ---------- */
var hipL=[46,778,62,752,86,736,112,730,134,736,146,750,148,768,140,786,132,794,128,808,124,820,118,834,116,850,112,868,104,884,94,902,88,926,80,942,66,946,56,936,40,926,20,920,8,914,5,900,7,888,18,881,38,874,58,864,64,850,62,830,54,808,46,792];
var obtL=[38,894,54,886,70,892,76,906,68,922,50,924,38,912];
[1,-1].forEach(function(s){function X(P){return P.map(function(v,i){return i%2?v:v*s})}
  org('body','bone',X(hipL),{z:-44,D:16,a:.46,gl:.55,grooves:[[X([52,796,60,824,64,848,52,866,32,876,12,882]),5,3],[X([70,756,98,746,126,752]),4,4]]});
  org('body','hole',X(obtL),{z:-43,D:5,a:.6})});

/* ---------- kończyna górna (lewa odwiedziona, prawa opuszczona): kość ramienna, promieniowa, łokciowa, ręka ---------- */
var humP=[-20,-14,-6,-24,10,-24,24,-14,30,0,28,16,18,40,14,80,13,160,13,240,16,290,28,316,30,326,22,338,8,340,-6,338,-20,340,-32,330,-36,318,-26,308,-14,290,-12,240,-13,160,-14,80,-16,40,-24,20,-26,0];
function armBones(A,a0){
  org('body','bone',A(humP),{z:-40,D:12,a:a0});
  ot('body','bone',A([12,346,14,420,18,500,25,556]),5.5,8.5,{z:-40,a:a0,e0:'round',e1:'round'});
  ot('body','bone',A([-10,328,-12,400,-16,480,-20,552]),8,5,{z:-40,a:a0,e0:'round',e1:'round'});
  org('body','bone',A([-24,568,-4,564,14,564,28,568,32,582,26,598,8,602,-10,602,-24,598,-28,584]),{z:-40,D:6,a:a0,gl:.4,grooves:[[A([-22,584,0,582,28,582]),1.5,1]]});
  ot('body','bone',A([24,598,36,626]),3.6,3,{z:-40,a:a0,e0:'round',e1:'round',sh:0});ot('body','bone',A([38,630,44,650]),3,2.6,{z:-40,a:a0,e0:'round',e1:'round',sh:0});ot('body','bone',A([44,653,42,666]),2.6,2,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
  [[18,602,18,662,14,748],[5,604,6,666,3,768],[-9,602,-9,660,-10,758],[-23,600,-24,652,-26,736]].forEach(function(q){
    ot('body','bone',A([q[0],q[1],q[2],q[3]]),3.4,3,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
    var L=q[5]-q[3],x0=q[2],x1=q[4];[[.0,.44],[.48,.76],[.8,1]].forEach(function(f){ot('body','bone',A([x0+(x1-x0)*f[0],q[3]+4+L*f[0],x0+(x1-x0)*f[1],q[3]+L*f[1]]),2.9-f[0],2.4-f[0],{z:-40,a:a0,e0:'round',e1:'round',sh:0})})})}
armBones(arm,.45);armBones(armR,.4);
org('body','bone',ell(170,345,24,24,0,12),{z:-40.5,D:10,a:.45});org('body','bone',ell(-170,345,24,24,0,12),{z:-40.5,D:10,a:.4});

/* ---------- kończyna dolna: kość udowa, rzepka, piszczel, strzałka, stopa (od przodu, skrócona) ---------- */
var femP=[-20,-12,-8,-23,8,-22,20,-12,34,-6,46,-12,58,-4,60,14,54,34,48,60,44,120,36,200,28,300,26,380,34,405,36,425,30,440,14,442,4,436,-10,442,-28,440,-36,426,-36,404,-28,388,-18,330,-10,240,-2,150,6,90,4,62,-6,56,-2,46,4,36,-6,18,-18,12,-24,0];
var tibP=[-38,452,-20,446,0,450,20,446,38,452,40,466,30,480,22,500,18,540,14,620,10,720,12,780,16,800,14,818,-4,820,-24,818,-30,830,-34,812,-24,790,-14,720,-14,620,-16,540,-28,490,-40,470];
function legBones(L,a0){
  org('body','bone',L(femP),{z:-40,D:14,a:a0});
  org('body','bone',L([-16,414,6,408,22,424,22,448,6,462,-12,458,-22,440]),{z:-38,D:7,a:a0+.1});
  org('body','bone',L(tibP),{z:-40,D:12,a:a0,gl:.4,grooves:[[L([4,492,2,520]),2,2]]});
  ot('body','bone',L([34,474,36,560,34,700,32,800]),6,4.5,{z:-41,a:a0,e0:'round',e1:'round'});org('body','bone',L([28,800,38,798,42,818,36,834,28,826]),{z:-41,D:4,a:a0});
  org('body','bone',L([-26,826,-6,822,16,824,28,834,26,852,10,860,-10,860,-26,850,-30,838]),{z:-40,D:6,a:a0,gl:.4,grooves:[[L([-24,844,0,842,24,846]),1.5,1]]});
  [[-6,856,-22,898,5],[8,858,6,904,3.6],[18,858,16,902,3.4],[27,856,30,898,3.2],[35,852,44,890,3.2]].forEach(function(q,i){
    ot('body','bone',L([q[0],q[1],q[2],q[3]]),q[4]*.85,q[4]*.7,{z:-40,a:a0,e0:'round',e1:'round',sh:0});
    ot('body','bone',L([q[2]-(i?0:2),q[3]+4,q[2]-(i?1:3),q[3]+(i?12:15)]),q[4]*.72,q[4]*.55,{z:-40,a:a0,e0:'round',e1:'round',sh:0})})}
legBones(leg,.45);legBones(legR,.4);
org('body','bone',ell(92,862,22,22,0,12),{z:-40.5,D:9,a:.45});org('body','bone',ell(-92,862,22,22,0,12),{z:-40.5,D:9,a:.4});

/* ---------- szyja i klatka: tchawica, oskrzela, przełyk (za tchawicą), płuca (zarys), przepona z odnogami ---------- */
ot('body','bone',[0,272,0,330,0,364],8.5,8.5,{z:-8,a:.75,e0:'round',e1:'open'});ot('body','bone',[0,364,24,384,44,404],6,5.5,{z:-8,a:.75,e0:'open'});ot('body','bone',[0,364,-22,380,-40,394],6.5,6,{z:-8,a:.75,e0:'open'});
org('body','kidney',[10,262,24,248,32,256,34,278,30,296,20,302,12,292,10,286,0,290,-10,286,-12,292,-20,302,-30,296,-34,278,-32,256,-24,248,-10,262,0,278],{z:-4,D:8,a:.85});
cxt('body','gut',[-3,262,0,330,3,400,8,470,14,515,24,546],5.5,6,{z:-36,a:.22});
var lungR=[-16,300,-28,284,-44,281,-60,292,-82,318,-102,352,-116,398,-123,450,-125,490,-125,516,-121,534,-104,512,-80,490,-56,480,-38,484,-32,462,-28,424,-18,394,-12,352,-12,318];
var lungL=[16,300,28,284,44,281,60,292,82,318,102,352,116,398,123,450,125,490,125,516,121,538,104,524,98,514,90,500,84,480,70,452,36,428,22,404,14,376,12,340];
org('body','lung',lungR,{z:-46,a:.5});org('body','lung',lungL,{z:-46,a:.5});
org('body','ph',ell(-42,404,14,22,-10,10),{z:-45});org('body','ph',ell(44,408,13,22,10,10),{z:-45});
org('body','muscle',[-132,604,-126,548,-102,494,-66,470,-34,480,0,496,30,490,66,484,104,506,126,546,134,606,124,612,114,558,90,518,66,498,30,502,0,508,-34,492,-66,482,-96,506,-116,552,-122,610],{z:-14,D:7,a:.6});
ot('body','mus',[-4,510,-6,560,-8,600,-10,630,-12,670,-14,700],5.2,3,{z:-15,a:.6,e0:'round',e1:'taper'});ot('body','mus',[20,508,23,560,25,600,26,625,26,656],4.6,2.8,{z:-15,a:.6,e0:'round',e1:'taper'});
ot('body','mus',[-6,590,8,584,22,590],2,2,{z:-1.5,a:.55,e0:'round',e1:'round',sh:0});
/* ---------- serce ---------- */
var heart=[-30,370,-44,376.6,-52,395.1,-53,417.5,-48,440,-38,458.4,-18,467,12,471,46,474.9,74,478.9,90,476.3,97,465.7,95,448.5,87,429.4,76,412.2,67,399.7,60,389.8,48,382.5,32,378.6,16,377.9,2,375.3,-14,371.3];
org('body','heart',heart,{z:2,D:40,grooves:[[[34,380.6,46,405.6,60,438.6,78,475.6],9,4.5],[[-22,376.6,-34,397.7,-37,429.4,-30,459.8],8,4.2]]});
org('body','heart',[58,388.5,68,392.4,72,400.4,66,404.3,56,397.7],{z:2.1,D:4,a:.9});

/* ---------- jama brzuszna: nerki, nadnercza, moczowody, mięśnie lędźwiowe (zaotrzewnowo) ---------- */
var psoas=[22,606,34,626,48,676,60,728,74,778,90,828,106,868,112,894,98,900,84,872,68,836,54,792,40,742,26,692,18,648];
org('body','muscle',psoas,{z:-28,D:10,a:.7});org('body','muscle',mir(psoas),{z:-28,D:10,a:.7});
var kid=[58,566,82,563,99,580,106,616,101,656,86,682,66,686,54,670,51,648,44,632,50,614,53,590];
org('body','kidney',kid,{z:-26,D:18});org('body','kidney',sh(mir(kid),0,14),{z:-26,D:18});
org('body','fat',[50,594,51,576,58,562,70,555,78,560,72,568,62,576,57,592],{z:-25,D:4});
org('body','fat',[-48,582,-50,566,-58,554,-68,552,-76,562,-72,574,-60,580,-54,590],{z:-25,D:5});
ot('body','ure',[48,642,46,680,42,722,44,768,50,800,42,846,26,878,14,892],2.3,2.1,{z:-10});ot('body','ure',[-48,656,-46,692,-42,730,-44,772,-50,804,-42,848,-26,880,-14,894],2.3,2.1,{z:-10});
org('body','organ',[-34,868,-14,860,14,860,34,868,38,888,26,906,0,912,-26,906,-38,888],{z:-16,D:14,a:.75});

/* ---------- trzewia otrzewnowe (blado, przed naczyniami zaotrzewnowymi): wątroba, pęcherzyk, żołądek, śledziona, trzustka, dwunastnica, okrężnica ---------- */
cx('body','liver',[-128,548,-114,500,-82,478,-44,482,-12,494,20,500,50,504,72,514,66,540,40,560,10,580,-28,596,-66,610,-102,622,-126,622,-134,600],{z:-18,a:.5,D:20,gl:.4,grooves:[[[-10,506,-14,540,-22,590],4,3]]});
cx('body','fat',[-74,604,-64,600,-58,612,-62,624,-72,626],{z:-18.5,a:.4,D:4,fill:'URE'});
cx('body','gut',[24,548,34,522,56,506,80,508,102,524,113,556,114,606,104,636,86,660,60,672,30,668,6,654,-12,640,-22,630,-16,619,2,626,22,630,34,616,38,590,34,566],{z:-19,a:.48,D:12});
cx('body','spleen',[104,542,120,548,130,566,130,592,120,606,108,598,100,578,100,558],{z:-24,a:.55,D:8});
cx('body','fat',[-34,642,-30,628,-14,623,6,622,30,615,60,603,86,593,102,591,104,600,90,608,62,620,34,631,14,640,0,645,-8,657,-18,666,-30,664,-36,654],{z:-22,a:.55,D:6});
cxt('body','gut',[-22,629,-40,625,-50,636,-52,656,-48,670,-34,676,-10,678,12,676,24,670,28,656],5.5,5,{z:-21,a:.5,e1:'open'});
cxt('body','gut',[-90,786,-100,760,-106,720,-108,684,-106,652,-98,630],17,15,{z:-20,a:.36,e1:'open'});
cxt('body','gut',[-98,630,-80,646,-50,670,-12,688,28,680,66,644,98,600],13,12,{z:-17,a:.32,e0:'open',e1:'open'});
cxt('body','gut',[98,600,112,618,116,680,114,740,106,772],12,11,{z:-20,a:.36,e0:'open',e1:'open'});
cxt('body','gut',[106,772,92,800,66,816,44,808,26,820,10,842,2,872],10,9,{z:-20,a:.36,e0:'open',e1:'open'});
cxt('body','gut',[-88,800,-80,816,-72,826],3,2.4,{z:-20,a:.3,e0:'open'});

/* ---------- serce i aorta ---------- */
v('aorta-wstepujaca','body',null,[-2,400,-8,386,-11,372,-10,362],13.5,13.5,{e0:'round',la:.7});
v('luk-aorty','body','c',[-5,354,5,346,16,350,24,362,26,380],13.2,12.4,{la:.35});
v('aorta-piersiowa','body','c',[24,402,20,452,16,502,12,552,9,596],12,10.5,{gh:[.06,.74],la:.9});
v('aorta-brzuszna','body','c',[8,630,7,668,7,708,7,728],10,8.6,{la:.45});
v('t-wiencowa-prawa','body',.16,[-20,388.5,-36,399,-45,417.5,-45,440,-38,458.4,-20,465.7],2.3,1.7,{z:3,e0:'round',fl:1});
v('g-miedzykomorowa-tylna','body',1,[-4,467.7,30,470.3,62,473],1.5,1.0,{back:1});
v('t-wiencowa-lewa','body',.4,[8,381.2,18,379.9],2.5,2.3,{z:3,e0:'round',fl:1,e:'open'});
v('g-miedzykomorowa-przednia','body',1,[28,381.9,38,400.4,50,426.8,62,450.5,76,469.7,84,474.9],2,1.0,{z:3});
v('g-okalajaca','body',1,[34,379.9,52,384.5,68,393.1,80,405.6,88,420.2,90,437.3],1.9,1.3,{z:3,gh:[.72,1]});

/* ---------- łuk aorty i szyja ---------- */
v('pien-ramienno-glowowy','body',.13,[-11,344,-17,330,-21,322],7,6.4,{e:'open'});
v('t-podobojczykowa-prawa','body',1,[-34,315,-56,306,-80,310,-100,322],5,4.6,{e:'cut',b1:.5});
v('t-szyjna-wspolna-prawa','body',1,[-24,304,-28,280,-31,258],4.4,4.3,{e:'cut',b1:-.55});
v('t-szyjna-wspolna','body',.42,[10,330,18,310,25,290,31,272],4.4,4.6,{la:.3});
v('t-szyjna-wewnetrzna','body',1,[37,262,40,248,40,232,39,214,37,204],3.7,3.4,{e:'cut',b1:-.6,la:.5});
v('t-szyjna-zewnetrzna','body',1,[33,258,37,242,43,226,48,210,51,196],3.3,2.7,{e:'open',la:.5});
v('t-podobojczykowa','body',.62,[22,344,30,322,42,310,62,307,82,315,98,330],5.2,4.7,{la:.62});
v('t-kregowa','body',.22,[30,308,26,292,24,270,24,250,24,230,25,210,28,190,32,177,26,167,14,162],2.3,2.0,{e:'cut',b1:.5,la:.35,z:-1});
v('t-kregowa--gg-miesniowe','body','.45',[34,240,42,236,48,232],.8,.6,{e:'taper'});
v('gg-rdzeniowe','body','.3',[20,262,16,262,13,261],.7,.6,{e:'cut',b1:.5});
v('t-piersiowa-wewnetrzna','body',.44,[50,326,42,350,34,382,30,420,29,460,30,500,32,532],1.9,1.4,{z:5,la:.45});
v('t-piersiowa-wewn--gg-srodpiersiowe','body',.16,[26,358,18,362,12,366],.6,.5,{z:5,e:'taper'});
v('gg-grasicze','body',.24,[22,376,14,380,8,380],.6,.5,{z:5,e:'taper'});
v('t-piersiowa-wewn--gg-oskrzelowe','body',.32,[22,398,14,404,8,410],.6,.5,{z:5,e:'taper'});
v('t-osierdziowo-przeponowa','body',.08,[54,352,60,380,74,410,88,440,98,466,102,488],.95,.7,{z:5});
v('gg-mostkowe','body',.52,[22,444,14,448,10,452],.6,.5,{z:5,e:'taper'});
v('t-piersiowa-wewn--gg-przeszywajace','body',.57,[36,436,40,438],1.0,1.0,{z:5,e:'cut',b1:-.85,nosh:1});
v('gg-miedzyzebrowe-przednie','body',.67,[40,465,70,459,100,440,122,425],.85,.55,{z:5,e:'taper'});
v('gg-miedzyzebrowe-przednie','body',.52,[38,432,68,423,98,405,118,395],.85,.55,{z:5,e:'taper'});
v('gg-miedzyzebrowe-przednie','body',.83,[42,501,72,496,100,477,124,456],.85,.55,{z:5,e:'taper'});
v('t-miesniowo-przeponowa','body',1,[48,548,78,566,108,588,128,610],1.1,.8,{z:5,e:'taper'});
v('t-nabrzuszna-gorna','body',1,[34,560,38,600,42,640,44,680,45,704],1.2,.9,{z:5,e:'taper',la:.5});
v('pien-tarczowo-szyjny','body',.48,[57,296,57,288],2.1,1.9,{e:'open'});
v('t-tarczowa-dolna','body',1,[52,280,44,274,36,280,28,290,22,296],1.4,1.1,{z:-1,e:'taper'});
v('t-krtaniowa-dolna','body',.86,[18,290,13,276,10,264],.6,.5,{z:-1,e:'taper'});
v('t-szyjna-wstepujaca','body',.18,[50,262,48,242,47,226],.75,.6,{e:'taper'});
v('t-nadlopatkowa','body',1,[66,292,95,298,122,308,138,318,146,332],1.3,1.0,{e:'cut',b1:.5,gh:[.72,1]});
v('t-poprzeczna-szyi','body',1,[66,285,92,281,118,287,136,298],1.3,1.1,{e:'open'});
v('t-poprzeczna-szyi--g-powierzchowna','body',1,[150,292,164,282,172,276],.8,.6,{e:'taper'});
v('t-poprzeczna-szyi--g-gleboka','body',1,[126,304,106,314,90,332,84,362],.8,.7,{back:1});
v('pien-zebrowo-szyjny','body',.66,[72,304,75,296],1.7,1.6,{e:'open',z:-1});
v('t-szyjna-gleboka','body',1,[78,284,76,262,72,240],.9,.7,{e:'taper',z:-1});
v('t-miedzyzebrowa-najwyzsza','body',1,[80,306,82,326,80,348],.9,.7,{e:'taper',z:-1});

/* ---------- jama brzuszna (zaotrzewnowo) ---------- */
v('t-przeponowa-dolna','body',.034,[16,597,30,582,46,562,60,536,72,514,92,518],1.1,.8,{e:'taper'});
v('t-przeponowa-dolna','body',.034,[-2,597,-18,582,-36,562,-52,536,-66,510,-92,514],1.1,.8,{e:'taper'});
v('t-nadnerczowa-gorna','body','.38',[54,572,60,580,63,586],.6,.5,{e:'taper'});
v('t-nadnerczowa-gorna','body','.36@1',[-48,572,-54,582,-58,592],.6,.5,{e:'taper'});
v('pien-trzewny','body',.076,[9,608,11,614],3.7,3.5,{e:'cut',b1:-.8,z:1,nosh:0});
[621,655,689,723].forEach(function(y,i){var t=Math.round((y-596)/132*1000)/1000;v('tt-ledzwiowe','body',t,[18,y+1,30,y+4,38,y+9],.95,.85,{e:'cut',b1:.6,z:-1});
  v('tt-ledzwiowe','body',t,[-4,y+1,-16,y+4,-24,y+9],.95,.85,{e:'cut',b1:.6,z:-1})});
v('t-nadnerczowa-srodkowa','body',.153,[18,612,32,604,46,596,54,590],.7,.6,{e:'taper'});
v('t-nadnerczowa-srodkowa','body',.153,[-4,612,-18,606,-32,600,-44,596],.7,.6,{e:'taper'});
v('t-krezkowa-gorna','body',.204,[10,630,14,644,16,654],3.3,3.1,{e:'cut',b1:-.7,z:1});
v('t-nerkowa','body',.314,[20,636,32,634,42,632,49,632],3.1,2.8,{e:'cut',b1:-.4});
v('t-nerkowa','body',.356,[-6,641,-22,644,-36,648,-46,650],3.1,2.8,{e:'cut',b1:-.4});
v('t-jadrowa-t-jajnikowa','body',.424,[15,654,24,672,34,702,42,742,52,792,66,840,80,866],.95,.8,{e:'taper',z:.5});
v('t-jadrowa-t-jajnikowa','body',.424,[0,656,-10,674,-24,704,-34,744,-46,794,-62,842,-76,868],.95,.8,{e:'taper',z:.5});
v('t-krezkowa-dolna','body',.636,[14,684,21,692,26,700],1.9,1.8,{e:'cut',b1:-.6,z:1});
v('t-krzyzowa-posrodkowa','body',1,[7,740,6,764,4,804,2,842,0,872],.95,.6,{z:-2,e:'taper'});
v('t-biodrowa-wspolna','body',1,[15,734,30,750,44,766,56,778],6,5.6,{la:.6});
v('t-biodrowa-wspolna','body',1,[-1,734,-15,750,-30,766,-42,778],6,5.6,{e:'cut',b1:-.4});
v('t-biodrowa-wewnetrzna','body',1,[60,792,58,810,54,826],3.9,3.5,{e:'cut',b1:.6});
v('t-biodrowa-zewnetrzna','body',1,[66,792,74,815,82,840,88,866],4.5,4.3,{la:.5});
v('t-nabrzuszna-dolna','body',.93,[80,868,70,856,60,826,54,788,50,750,47,722,45,706],1.3,1.0,{z:4,e:'taper',la:.45});
v('t-nabrzuszna-dolna--g-lonowa','body',.03,[72,868,58,860,38,870,20,877,10,884],.7,.55,{e:'taper',z:4});
v('t-dzwigacza-jadra','body',.05,[80,874,83,886,85,898],.7,.55,{e:'taper',z:4});
v('t-okalajaca-biodro-gleboka','body',.9,[96,860,118,846,140,820,156,792,162,770],1.05,.8,{e:'taper'});

/* ---------- kończyna dolna ---------- */
v('t-udowa','body','c',leg([-4,24,-4,70,-6,140,-12,220,-14,290,-12,320]),4.1,3.7,{la:.4});
v('t-nabrzuszna-powierzchowna','body',.04,[84,888,72,862,60,822,52,782],.75,.6,{z:3,e:'taper'});
v('t-okalajaca-biodro-powierzchowna','body',.05,[100,886,124,868,146,848,158,836],.75,.6,{z:3,e:'taper'});
v('tt-sromowe-zewnetrzne','body',.09,[78,898,58,906,40,914,30,918],.75,.6,{e:'taper'});
v('t-gleboka-uda','body',.13,leg([10,74,20,110,24,160,22,220,18,260]),2.9,2.0,{z:-.5,la:.6});
v('t-okalajaca-udo-boczna','body',.1,leg([34,78,52,84,66,96,72,116]),1.6,1.3,{e:'taper'});
v('t-okalajaca-udo-przysrodkowa','body',.06,leg([-6,78,-18,84,-24,92]),1.5,1.4,{e:'cut',b1:.6});
[.42,.62,.82].forEach(function(t,i){v('tt-przeszywajace','body',t,leg([30,150+i*40,38,154+i*40,42,160+i*40]),.95,.9,{e:'cut',b1:.6})});
v('t-zstepujaca-kolana','body',.92,leg([-24,300,-30,340,-34,380,-32,412]),.9,.7,{e:'taper'});
v('t-podkolanowa','body','c',leg([-10,350,-5,400,-1,450,-4,490]),3.4,3.2,{la:.3});
v('t-gorna-przysrodkowa-kolana','body',.32,leg([-12,398,-28,402,-38,414,-38,426]),.8,.65,{e:'taper'});
v('t-gorna-boczna-kolana','body',.32,leg([4,398,16,402,26,412,24,426]),.8,.65,{e:'taper'});
v('t-srodkowa-kolana','body',.5,leg([-2,422,2,426]),.8,.8,{e:'cut',b1:-.8,nosh:1});
v('t-dolna-przysrodkowa-kolana','body',.8,leg([-12,470,-28,476,-38,488,-38,500]),.8,.65,{e:'taper'});
v('t-dolna-boczna-kolana','body',.72,leg([6,464,20,460,34,464,40,474]),.8,.65,{e:'taper'});
v('tt-lydkowe','body',.6,leg([-12,446,-24,476,-28,516]),1.1,.9,{e:'taper'});
v('tt-lydkowe','body',.62,leg([6,448,12,480,14,520]),1.1,.9,{e:'taper'});
v('t-piszczelowa-tylna','body','c',leg([-8,530,-14,590,-20,670,-24,740,-26,790,-24,822,-18,840]),2.7,2.1,{la:.45});
v('t-piszczelowa-przednia','body',1,leg([6,505,16,522,18,560,16,630,12,710,8,790,6,812]),2.1,1.8,{la:.5});
v('t-wsteczna-piszczelowa-tylna','body',.03,leg([8,510,10,498]),.65,.6,{e:'cut',b1:.6});
v('t-wsteczna-piszczelowa-przednia','body',.1,leg([22,528,28,508,26,490]),.75,.6,{e:'taper'});
v('t-piszczelowa-przednia--gg-miesniowe','body',.45,leg([20,616,32,622,38,630]),.75,.6,{e:'taper'});
v('t-kostkowa-przednia-przysrodkowa','body',.94,leg([0,800,-14,806,-22,814]),.6,.5,{e:'taper'});
v('t-kostkowa-przednia-boczna','body',.9,leg([14,794,26,802,32,812]),.6,.5,{e:'taper'});
v('t-grzbietowa-stopy','body','c',leg([6,840,5,866,2,890]),1.7,1.5,{e:'cut',b1:-.4});
v('t-strzalkowa','body',.17,leg([-4,550,12,600,24,670,27,750,27,800]),1.8,1.3,{z:-1});
v('t-odzywcza-strzalki','body',.34,leg([27,630,32,634]),.55,.55,{e:'cut',b1:.6});
v('g-przeszywajaca','body',.82,leg([27,762,22,772,18,780]),.6,.6,{e:'cut',b1:-.6});
v('g-laczaca','body',.86,leg([24,782,0,788,-18,790]),.6,.6,{e:'open'});
v('g-kostki-bocznej','body',.95,leg([30,808,35,820,37,832]),.6,.5,{e:'taper'});
v('t-strzalkowa--gg-pietowe','body',1,leg([28,826,31,848,32,862]),.6,.5,{e:'taper'});
v('g-okalajaca-strzalke','body',.02,leg([4,500,20,496,34,490,42,484]),.7,.6,{e:'taper'});
v('t-odzywcza-piszczeli','body',.23,leg([-10,572,-4,576]),.6,.6,{e:'cut',b1:.6});
v('g-kostki-przysrodkowej','body',.9,leg([-30,812,-36,820,-38,832]),.6,.5,{e:'taper'});
v('t-piszczelowa-tylna--gg-pietowe','body',.98,leg([-24,846,-28,864,-30,878]),.6,.5,{e:'taper'});
v('t-piszczelowa-tylna--gg-miesniowe','body',.3,leg([-20,610,-32,616,-38,624]),.7,.6,{e:'taper'});

/* ---------- kończyna górna ---------- */
v('t-pachowa','body','c',[112,342,130,356].concat(arm([-22,46,-17,96])),4.2,3.4,{la:.5});
v('t-piersiowa-najwyzsza','body',.1,[118,360,110,374,102,388],.8,.6,{e:'taper'});
v('t-piersiowo-barkowa','body',.3,[136,350,140,342],1.7,1.6,{e:'open'});
v('g-barkowa','body',1,[152,334,168,326,182,322],.75,.6,{e:'taper'});
v('g-podobojczykowa','body',1,[132,334,120,326,112,322],.65,.55,{e:'taper'});
v('g-piersiowa','body',1,[132,356,114,376,100,398],.9,.7,{e:'taper'});
v('g-naramienna','body',1,[156,348,170,356,182,370],.8,.65,{e:'taper'});
v('t-piersiowa-boczna','body',.5,[156,392,150,420,146,452,144,482],1.15,.8,{e:'taper'});
v('t-podlopatkowa','body',.74,[182,420,178,438],2.3,2.1,{e:'open'});
v('t-okalajaca-lopatke','body',.55,[174,444,166,448,158,446],1.3,1.2,{e:'cut',b1:.6});
v('t-piersiowo-grzbietowa','body',1,[174,456,166,490,160,525,156,556],1.45,1.0,{e:'taper'});
v('t-okalajaca-ramie-przednia','body',.9,arm([-6,84,10,80,24,76,34,72]),.9,.7,{e:'taper',z:.5});
v('t-okalajaca-ramie-tylna','body',.86,arm([-12,90,2,97,18,94,32,86]),1.2,1.0,{back:1});
v('t-ramienna','body','c',arm([-16,120,-16,200,-12,280,-5,330,0,350]),2.7,2.3,{la:.45});
v('t-gleboka-ramienia','body',.08,arm([-6,138,6,164,18,200,26,240]),1.5,1.2,{gh:[.15,.7]});
v('t-poboczna-srodkowa','body',.78,arm([12,236,8,280,4,316]),.8,.7,{back:1});
v('t-poboczna-promieniowa','body',1,arm([30,272,32,300,28,326]),.9,.75,{e:'taper'});
v('t-poboczna-lokciowa-gorna','body',.42,arm([-26,218,-32,260,-34,300,-32,326]),.8,.65,{e:'taper'});
v('t-poboczna-lokciowa-dolna','body',.8,arm([-24,292,-30,306,-31,322]),.75,.6,{e:'taper'});
v('t-promieniowa','body',1,arm([6,364,13,404,18,462,22,520,24,556,25,575]),1.9,1.65,{la:.45,e:'cut',b1:.3});
v('t-wsteczna-promieniowa','body',.05,arm([16,356,26,342,30,326]),.9,.7,{e:'taper'});
v('t-lokciowa','body',1,arm([-6,364,-16,404,-22,462,-24,520,-24,556,-24,575]),2.0,1.65,{la:.45,e:'cut',b1:.3});
v('t-wsteczna-lokciowa','body',.04,arm([-16,356,-26,342,-30,328]),.9,.7,{e:'taper'});
v('t-miedzykostna-wspolna','body',.12,arm([-8,384,-2,392]),1.4,1.3,{e:'open'});
v('t-miedzykostna-przednia','body',1,arm([2,404,2,470,2,530,3,556]),.9,.7,{e:'taper'});
v('t-miedzykostna-tylna','body',1,arm([4,398,6,420,6,470,8,520]),.85,.7,{back:1});
v('t-miedzykostna-wsteczna','body',.1,arm([9,401,13,386,13,362,9,340,6,322]),.7,.55,{back:1,e:'taper'});


/* ================= TABLICE SZCZEGÓŁÓW =================
   plate(id, x, y, s, w, h, klucz, kółko): lewy górny róg treści (x,y) w świecie, skala s, treść w×h (mm); nad treścią pasek tytułu.
   kółko: [ramka, x, y, r] – odsyłacz na rycinie, z której się do tablicy przechodzi. Treść tablicy jest przycinana do ramki. */
function plate(id,x,y,s,w,h,key,ring,o){var hd=Math.round(34/s),f={x:x,y:y,s:s,w:w,h:h+hd,y0:-hd,plate:1,key:key,ring:ring,ord:2,kv:.7};for(var k in o||{})f[k]=o[k];F[id]=f}
/* punkt i kierunek w ułamku t długości łamanej P; odgałęzienie (side: +1 w lewo od kierunku, -1 w prawo) */
function along(P,t){var L=[0],i;for(i=2;i<P.length;i+=2)L.push(L[L.length-1]+Math.hypot(P[i]-P[i-2],P[i+1]-P[i-1]));var s=t*L[L.length-1];
  for(i=1;i<L.length-1;i++)if(L[i]>=s)break;var f=(s-L[i-1])/((L[i]-L[i-1])||1),x0=P[2*i-2],y0=P[2*i-1],x1=P[2*i],y1=P[2*i+1],d=Math.hypot(x1-x0,y1-y0)||1;
  return [x0+(x1-x0)*f,y0+(y1-y0)*f,(x1-x0)/d,(y1-y0)/d]}
function sprout(P,t,side,len,rot,curl,n){var a=along(P,t),nx=-a[3]*side,ny=a[2]*side,o=[],x=a[0],y=a[1],k;n=n||3;
  for(k=1;k<=n;k++){var g=(rot||0)+(curl||0)*(k-.5)/n,c=Math.cos(g),s=Math.sin(g);x+=(nx*c-ny*s)*len/n;y+=(nx*s+ny*c)*len/n;o.push(Math.round(x*10)/10,Math.round(y*10)/10)}return o}

plate('A',240,-56,1.6,272,262,'t-szyjna-zewnetrzna',['body',43,226,34]);
plate('B',860,-56,3.6,168,140,'t-szczekowa',['A',124,128,17],{x0:-44});
plate('C',-800,-40,3.4,130,124,'kolo-tetnicze-mozgu',['body',-4,134,19],{kolo:1});
plate('D',-780,430,3.6,100,104,'t-oczna',['body',40,106,15]);
plate('E',-800,870,1.45,260,294,'aorta-piersiowa',['body',16,500,38]);
plate('F',-800,1340,1.75,250,200,'pien-trzewny',['body',10,611,13]);
plate('G',-800,1760,1.45,314,280,'t-krezkowa-gorna',['body',13,648,22]);
plate('K',730,1130,1.5,206,256,'t-krezkowa-dolna',['body',19,697,13]);
plate('H',250,1100,2.1,200,176,'t-biodrowa-wewnetrzna',['body',57,810,22]);
plate('I',720,660,2.0,160,206,'luk-dloniowy-powierzchowny',['body'].concat(arm([0,676]),[92]));
plate('J',250,1520,1.75,264,182,'t-grzbietowa-stopy',['body'].concat(leg([0,880]),[44]));

/* ----- A: tętnica szyjna zewnętrzna – głowa i szyja od strony lewej (twarz w lewo) ----- */
org('A','skin',[150,-4,186,0,220,12,246,36,262,66,266,100,262,130,252,154,238,172,230,196,226,222,224,268,100,268,98,246,94,232,86,218,72,212,58,210,50,202,46,192,48,182,44,174,40,168,42,162,38,156,40,148,34,142,24,138,26,130,36,114,42,100,40,90,42,72,54,46,76,22,108,6],{D:22,a:.8,z:-9});
org('A','bone',[150,6,184,10,214,22,238,44,252,72,256,100,252,124,242,142,226,150,206,152,196,150,192,160,184,158,178,146,172,138,160,136,146,138,128,140,112,146,104,158,96,166,70,170,56,168,52,160,48,150,46,138,44,124,46,112,48,102,46,92,48,74,58,50,78,28,110,12],
  {D:26,a:1,z:-8,grooves:[[[98,112,92,90,100,66,124,50,156,48,180,60,188,80,184,100,176,112],4,2.5],[[176,128,178,120,180,114],2,1.5]]});
org('A','hole',[56,96,66,90,78,92,84,102,82,116,72,122,60,118,54,108],{D:6,z:-7});
org('A','hole',[46,116,51,118,52,132,50,144,46,140],{D:2.5,z:-7});
org('A','bone',[84,112,100,114,120,116,140,118,162,118,168,124,162,130,140,128,120,128,104,132,96,140,84,138,80,126],{D:5,z:-6.5});
org('A','bone',[158,124,166,126,166,134,162,148,158,166,154,184,150,194,140,202,120,204,96,206,74,208,60,208,52,202,50,192,52,182,56,176,78,176,102,174,122,168,132,154,134,138,136,130,140,130,144,138,150,132,154,126],{D:10,z:-6.5});
ot('A','bone',[167,142,162,152,156,164],1.5,.7,{z:-6.6,e0:'round',e1:'round',sh:0});
org('A','skin',[176,98,188,100,196,110,198,124,194,138,186,148,178,150,172,144,174,134,170,126,170,112],{D:6,a:1,z:-6,grooves:[[[181,106,190,114,191,128,185,141],2,1.5]]});
org('A','bone',[96,222,106,220,116,219,126,218,128,222,118,224,106,228,98,230],{D:3,z:-6.5});
org('A','bone',[88,236,104,232,118,234,120,248,114,262,92,262,86,250],{D:7,a:.85,z:-7});
org('A','liver',[96,254,110,251,120,257,118,270,98,270],{D:5,z:-6.8});
org('A','fat',[98,204,112,200,124,204,126,212,116,216,102,215,96,210],{D:5,z:-6});
v('t-szyjna-wspolna','A',null,[132,270,131,250,130,234],4.0,4.4,{e0:'open',lab:1,la:.45});
v('t-szyjna-wewnetrzna','A',1,[131,226,136,210,142,192,148,176,154,162,158,152],3.6,3.3,{e:'cut',b1:.6,lab:1,la:.5,z:-1});
v('t-szyjna-zewnetrzna','A',1,[128,226,127,212,130,198,138,184,148,170,156,156,162,142,165,132],3.0,2.4,{la:.42});
v('t-tarczowa-gorna','A',.07,[122,222,116,224,112,230,108,240,105,252,104,266],1.5,1.2,{e:'taper',la:.7});
v('g-podgnykowa','A',.2,[110,226,102,228,96,230],.6,.5,{e:'taper'});
v('t-krtaniowa-gorna','A',.38,[106,234,100,236,95,236],.8,.8,{e:'cut',b1:.6});
v('g-mostkowo-obojczykowo-sutkowa','A',.55,[116,242,121,246],.6,.55,{e:'taper'});
v('g-pierscienno-tarczowa','A',.88,[98,252,92,254,88,254],.55,.5,{e:'taper'});
v('t-gardlowa-wstepujaca','A',.1,[129,212,131,198,133,184,135,170,137,156],1.0,.8,{z:-2,e:'open',la:.6});
v('gg-gardlowe','A',.7,[126,172,118,170],.6,.5,{e:'taper',z:-2});
v('t-oponowa-tylna','A',1,[138,148],.7,.7,{e:'cut',b1:.6,z:-2});
v('t-bebenkowa-dolna','A',.85,[141,158,146,156],.55,.55,{e:'cut',b1:.6,z:-2});
v('t-jezykowa','A',.18,[121,214,114,213,106,208,98,202,88,198,80,197,72,198],1.5,1.3,{e:'open',la:.55});
v('g-nadgnykowa','A',.32,[106,219,98,222,92,222],.55,.5,{e:'taper'});
v('gg-grzbietowe-jezyka','A',.55,[96,204,98,196],.6,.5,{e:'taper'});
v('t-podjezykowa','A',.85,[68,200,60,201,54,200],.75,.6,{e:'taper'});
v('t-gleboka-jezyka','A',1,[64,192,60,184,59,176],.9,.7,{e:'taper',z:-7,gh:[.25,1]});
v('t-twarzowa','A',.24,[122,204,116,200,112,204,106,208,100,208,95,204,92,194,88,182,80,170,70,160,62,148,56,136,52,124],1.6,1.0,{la:.62});
v('t-podniebienna-wstepujaca','A',.04,[124,196,124,186,122,176],.7,.55,{e:'taper',z:-1});
v('g-migdalkowa','A',.09,[116,192,114,184],.6,.5,{e:'taper',z:-1});
v('gg-gruczolowe','A',.2,[106,212,104,216],.55,.5,{e:'taper',z:1});
v('t-podbrodkowa','A',.3,[90,212,78,214,66,214,58,212],.85,.6,{e:'taper'});
v('t-wargowa-dolna','A',.64,[66,172,56,176,48,176],.75,.55,{e:'taper'});
v('t-wargowa-gorna','A',.72,[60,158,50,156,42,154],.8,.55,{e:'taper'});
v('t-katowa','A',1,[50,114,50,104],.65,.5,{e:'taper'});
v('t-potyliczna','A',.26,[134,204,146,198,160,190,174,182,188,174,202,168,216,160,230,148,240,130,246,110,248,92],1.4,1.0,{la:.62});
v('t-potyliczna--g-mostkowo-obojczykowo-sutkowa','A',.14,[154,206,156,218,156,230],.7,.55,{e:'taper'});
v('t-potyliczna--g-uszna','A',.33,[182,168,188,156,192,146],.55,.5,{e:'taper'});
v('g-sutkowa','A',.42,[196,166,198,160],.55,.55,{e:'cut',b1:.6});
v('g-zstepujaca','A',.55,[214,176,218,192,220,210],.75,.6,{e:'taper'});
v('gg-potyliczne','A',1,[250,76,250,60],.7,.5,{e:'taper'});
v('gg-potyliczne','A',.85,[234,116,228,100,224,86],.65,.5,{e:'taper'});
v('t-uszna-tylna','A',.74,[166,154,178,150,190,146,198,138,202,128,204,118],1.0,.8,{e:'open',la:.5});
v('t-rylcowo-sutkowa','A',.25,[173,146,174,142],.6,.55,{e:'cut',b1:.6});
v('g-strzemiaczkowa','A',1,[176,136,178,130],.45,.45,{back:1});
v('t-bebenkowa-tylna','A',.8,[178,140,182,134],.45,.45,{back:1});
v('t-uszna-tylna--g-uszna','A',.78,[194,130,190,122,186,114],.6,.5,{e:'taper',z:1});
v('g-potyliczna','A',1,[212,112,222,106],.6,.5,{e:'taper'});
v('t-skroniowa-powierzchowna','A',1,[166,124,166,112,164,98,162,86,160,74],1.6,1.3,{e:'open',la:.62});
v('gg-przyusznicze','A',.06,[158,130,152,132],.55,.5,{e:'taper'});
v('t-poprzeczna-twarzy','A',.14,[154,132,136,136,116,138,98,138],.8,.55,{e:'taper'});
v('gg-uszne-przednie','A',.3,[170,112,174,108],.55,.5,{e:'taper',z:1});
v('t-jarzmowo-oczodolowa','A',.42,[150,106,130,104,110,102,92,100],.7,.5,{e:'taper'});
v('t-skroniowa-srodkowa','A',.55,[158,98,154,94],.7,.7,{e:'cut',b1:.6});
v('t-skroniowa-powierzchowna--g-czolowa','A',1,[148,58,128,44,106,36,86,34],1.0,.7,{e:'taper'});
v('t-skroniowa-powierzchowna--g-ciemieniowa','A',1,[168,56,176,38,182,22],1.0,.7,{e:'taper'});
v('t-szczekowa','A',1,[158,134,148,136,138,134,128,130,120,126],1.6,1.4,{e:'cut',b1:.6,lab:1,la:.5,z:-7,gh:[0,1]});

/* ----- B: tętnica szczękowa – dół podskroniowy i skrzydłowo-podniebienny (łuk jarzmowy i gałąź żuchwy usunięte) ----- */
org('B','bone',[0,0,110,0,110,44,96,46,84,44,70,46,56,44,40,44,24,46,10,48,0,48],{D:10,a:.8,z:-9});
org('B','hole',[61,40,67,39,68,44,62,45],{D:1.4,z:-8});org('B','hole',[75,41,79,41,79,45,75,45],{D:1,z:-8});
org('B','bone',[0,48,14,46,24,50,28,62,26,78,18,88,6,90,0,88],{D:6,z:-7});
org('B','hole',[24,50,29,50,29,70,26,62],{D:1.5,z:-6.9});
org('B','bone',[30,48,38,46,42,58,40,80,34,90,28,78],{D:4,a:.9,z:-8});
org('B','muscle',[40,64,52,62,70,76,84,92,76,96,58,86,42,74],{D:4,a:.75,z:-7.5});
org('B','muscle',[40,48,60,47,80,49,92,52,92,58,80,60,62,61,44,60],{D:4,a:.85,z:-6.5});
org('B','bone',[90,40,98,38,104,42,104,50,100,56,92,56,88,48],{D:4,z:-6});
ot('B','nerve',[64,44,67,68,72,94],1.3,1.2,{z:-6.3,e0:'open',e1:'round'});
v('t-szyjna-zewnetrzna','B',null,[100,114,99,96,97,80,96,66],2.4,2.2,{e0:'open',lab:1,la:.5});
v('t-skroniowa-powierzchowna','B',1,[97,58,100,46,103,32,105,16,106,-2],1.4,1.3,{e:'open',lab:1,la:.55});
v('t-szczekowa','B',1,[90,62,82,62,74,60,66,57,58,54,50,52,42,52,36,54,30,56,26,57],1.6,1.25,{la:.45});
v('t-uszna-gleboka','B',.06,[92,57,92,51],.5,.5,{e:'cut',b1:.6});
v('t-bebenkowa-przednia','B',.1,[88,56,87,50],.45,.45,{e:'cut',b1:.6});
v('t-oponowa-srodkowa','B',.17,[81,54,79,47,78,42,77,34,77,26],.95,.85,{e:'open',gh:[.55,1],la:.35});
v('g-oponowa-dodatkowa','B',.25,[74,48,69,44,66,42],.5,.45,{e:'cut',b1:.6});
v('g-skalista','B',.8,[84,28,90,28],.4,.4,{back:1});
v('t-bebenkowa-gorna','B',.7,[83,34,88,35],.4,.4,{back:1});
v('t-oponowa-srodkowa--g-czolowa','B',1,[72,18,64,10,54,4,44,0],.75,.55,{back:1});
v('t-oponowa-srodkowa--g-ciemieniowa','B',1,[82,18,90,10,100,4],.75,.55,{back:1});
v('t-zebodolowa-dolna','B',.22,[79,70,76,82,74,94,72,106,64,114,52,118,40,119,30,118],.85,.65,{la:.3,z:-6.2,gh:[.46,1]});
v('g-zuchwowo-gnykowa','B',.38,[70,104,66,116,62,128],.45,.4,{back:1});
v('t-brodkowa','B',1,[24,117,18,116,12,115],.55,.45,{e:'taper',z:1});
v('gg-zebowe','B',.68,[50,108],.4,.35,{back:1});
v('gg-zebowe','B',.84,[37,109],.4,.35,{back:1});
v('t-zwaczowa','B',.38,[72,64,73,69],.65,.65,{e:'cut',b1:-.7});
v('tt-skroniowe-glebokie','B',.45,[64,48,62,38,60,28,58,18],.6,.5,{e:'taper',z:1});
v('tt-skroniowe-glebokie','B',.6,[52,44,48,34,46,24,44,16],.6,.5,{e:'taper',z:1});
v('gg-skrzydlowe','B',.52,[59,60,57,64],.45,.4,{e:'taper'});
v('t-policzkowa','B',.72,[42,60,36,68,30,76,24,82],.6,.5,{e:'taper',z:1});
v('t-zebodolowa-gorna-tylna','B',.84,[35,60,33,66,31,72,29,78],.6,.5,{e:'taper',z:1});
v('t-kanalu-skrzydlowego','B',.9,[36,50,42,46,48,44],.45,.45,{back:1});
v('t-podniebienna-zstepujaca','B',.97,[27,64,26,72,25,80],.7,.65,{e:'open'});
v('tt-podniebienne-mniejsze','B',1,[28,86,31,92],.45,.4,{e:'taper'});
v('t-podniebienna-wieksza','B',1,[20,84,12,86,4,87],.6,.5,{back:1});
v('t-podoczodolowa','B',1,[20,52,12,48,4,46,-2,45],.75,.6,{e:'open',la:.5});
v('gg-oczodolowe','B',.4,[16,44,18,38],.4,.35,{e:'taper'});
v('tt-zebodolowe-gorne-przednie','B',.85,[6,54,8,62],.45,.4,{back:1});
v('t-klinowo-podniebienna','B',1,[22,60,18,62],.8,.75,{e:'cut',b1:.6});
v('tt-nosowe-tylne-boczne','B',1,[14,64,8,68],.5,.4,{back:1});
v('tt-nosowe-tylne-przegrody','B',1,[14,60,8,58,2,58],.5,.4,{back:1});

/* ----- C: koło tętnicze mózgu – podstawa mózgu od dołu (przód u góry; widok od dołu – strona lewa ciała po prawej) ----- */
(function(){var hemi=[64,2,50,3,34,8,22,18,15,32,15,46,20,54,26,56,22,62,17,74,15,90,19,104,28,114,42,120,58,123,64,123,64,110,56,100,50,90,48,78,50,66,56,60,60,56,62,48,63,40,64,30];
  function mx(P){return P.map(function(v,i){return i%2?v:130-v})}
  var g1=[[[18,55,30,54,42,52],3,2],[[56,8,57,24,58,36],2,1.4],[[30,74,34,90,40,104],2.5,1.5],[[24,30,36,22,48,16],2.5,1.4]];
  org('C','brain',hemi,{D:12,z:-9,grooves:g1});
  org('C','brain',mx(hemi),{D:12,z:-9,grooves:g1.map(function(G){return [mx(G[0]),G[1],G[2]]})});
  org('C','brain',[56,58,62,60,60,68,54,68],{D:3,z:-8.5});org('C','brain',[74,58,68,60,70,68,76,68],{D:3,z:-8.5});
  org('C','brain',[60,56,65,55,70,56,68,61,62,61],{D:2,z:-8.4});
  org('C','organ',[54,68,76,68,80,78,78,90,70,94,60,94,52,90,50,78],{D:7,fill:'BRN',z:-8});
  org('C','organ',[58,94,72,94,71,110,68,120,62,120,59,110],{D:4,fill:'BRN',z:-8.2});
  org('C','brain',[28,104,46,98,56,104,60,118,50,124,30,122,22,114],{D:6,z:-8.6,grooves:[[[30,110,42,108,54,112],2,1.2],[[30,116,44,116,54,118],2,1.2]]});
  org('C','brain',mx([28,104,46,98,56,104,60,118,50,124,30,122,22,114]),{D:6,z:-8.6,grooves:[[mx([30,110,42,108,54,112]),2,1.2],[mx([30,116,44,116,54,118]),2,1.2]]});
  ot('C','nerve',[54,30,60,37,65,41,70,37,76,30],1.5,1.5,{e0:'round',e1:'round',z:-7.5});
  ot('C','nerve',[62,44,56,50,50,58],1.3,1.2,{e0:'open',e1:'round',z:-7.6});ot('C','nerve',[68,44,74,50,80,58],1.3,1.2,{e0:'open',e1:'round',z:-7.6});
  ot('C','nerve',[57,6,58,20,60,30],.9,.9,{e0:'round',e1:'round',z:-7.7});ot('C','nerve',[73,6,72,20,70,30],.9,.9,{e0:'round',e1:'round',z:-7.7});
  org('C','hole',[63,44,67,44,68,48,62,48],{D:1.4,z:-7.4})})();
v('t-szyjna-wewnetrzna','C',null,[50,52,50,49],2.3,2.2,{e0:'cut',b0:.8,e:'open',lab:1,la:.5,nosh:1});
v('t-przednia-mozgu','C',1,[54,44,58,38,61,32,62,22,62,10,61,0],1.4,1.1,{la:.7});
v('t-laczaca-przednia','C',.37,[65,32,69,32],.7,.7,{e:'open'});
v('t-srodkowa-mozgu','C',1,[46,49,38,50,30,52,22,54,14,54],1.9,1.4,{la:.62});
v('t-laczaca-tylna','C',1,[51,56,52,62,53,68],.75,.7,{e:'open',la:.5});
v('t-naczyniowkowa','C',1,[48,54,44,58,41,64,38,70],.55,.45,{e:'taper'});
v('t-kregowa','C',null,[55,126,57,114,60,104,64,98],1.7,1.6,{e0:'open',lab:1,la:.3});
v('t-podstawna','C','c',[65,90,65,80,65,70],2.0,1.9,{la:.45});
v('t-dolna-tylna-mozdzku','C',.75,[58,106,50,110,40,116,32,120],.8,.6,{e:'taper'});
v('t-rdzeniowa-przednia','C',.85,[63,104,64,112,65,126],.45,.4,{e:'taper'});
v('t-rdzeniowa-tylna','C',.3,[55,118,52,122,50,126],.45,.4,{e:'taper'});
v('g-oponowa','C',.15,[52,122,47,124],.4,.4,{e:'taper'});
v('t-dolna-przednia-mozdzku','C',.15,[58,88,50,90,42,94,34,98],.8,.6,{e:'taper'});
v('t-blednika','C',.3,[60,85,54,84,50,83],.45,.45,{e:'cut',b1:.6});
v('gg-do-mostu','C',.5,[61,80,57,79],.4,.4,{e:'taper'});
v('gg-do-mostu','C',.65,[69,77,73,76],.4,.4,{e:'taper'});
v('t-gorna-mozdzku','C',.85,[58,72,50,74,42,79,34,85],.85,.6,{e:'taper'});
v('t-tylna-mozgu','C',1,[58,69,52,68,46,70,40,76,32,84,24,92],1.4,1.0,{la:.62});
v('t-szyjna-wewnetrzna','C',null,[80,52,80,49],2.3,2.2,{e0:'cut',b0:.8,e:'open',nosh:1});
v('t-przednia-mozgu','C','1@1',[76,44,72,38,69,32,68,22,68,10,69,0],1.4,1.1,{});
v('t-srodkowa-mozgu','C','1@1',[84,49,92,50,100,52,108,54,116,54],1.9,1.4,{});
v('t-laczaca-tylna','C','1@1',[79,56,78,62,77,68],.75,.7,{e:'open'});
v('t-naczyniowkowa','C','1@1',[82,54,86,58,89,64,92,70],.55,.45,{e:'taper'});
v('t-kregowa','C',null,[75,126,73,114,70,104,66,98],1.7,1.6,{e0:'open',e:'open'});
v('t-dolna-tylna-mozdzku','C','.75@1',[72,106,80,110,90,116,98,120],.8,.6,{e:'taper'});
v('t-dolna-przednia-mozdzku','C','.15',[72,88,80,90,88,94,96,98],.8,.6,{e:'taper'});
v('t-gorna-mozdzku','C','.85',[72,72,80,74,88,79,96,85],.85,.6,{e:'taper'});
v('t-tylna-mozgu','C','1',[72,69,78,68,84,70,90,76,98,84,106,92],1.4,1.0,{});

/* ----- D: tętnica oczna – oczodół lewy od góry (strop usunięty; przód u góry; współrzędne autorskie: linia pośrodkowa po lewej – ramka rysowana w lustrze (MIRF), na ekranie linia pośrodkowa po prawej) ----- */
org('D','bone',[4,4,24,2,52,2,78,4,92,12,96,30,90,52,76,70,60,82,48,86,38,82,30,70,20,52,10,36,4,20],{D:10,a:.85,z:-9});
org('D','fat',[14,14,40,8,70,10,84,22,84,40,74,58,58,72,46,78,36,70,26,52,16,34],{D:8,a:.55,z:-8.5});
org('D','organ',[34,10,46,8,58,10,64,20,62,32,54,38,42,38,34,32,30,20],{D:8,fill:'BRN',z:-7});
org('D','fat',[62,14,74,12,82,20,80,30,70,30,64,24],{D:4,z:-7});
ot('D','nerve',[46,38,44,52,40,66,36,80],3.0,2.5,{e0:'open',e1:'round',z:-6.5});
ot('D','muscle',[20,80,18,60,16,40,18,22],1.6,1.4,{e0:'round',e1:'round',z:-6.8,a:.7});
org('D','bone',[18,86,48,86,54,96,46,106,26,106,16,96],{D:5,a:.8,z:-8});org('D','organ',[28,92,40,92,42,100,30,102],{D:3,fill:'MUS2',z:-7.8});
org('D','ph',[42,84,58,84,66,98,62,108,44,108],{});
v('t-szyjna-wewnetrzna','D',null,[96,108,82,104,68,100,58,98,51,94,46,86,43,80],2.9,2.7,{e0:'open',e:'cut',b1:-.8,lab:1,la:.25});
v('g-szyjno-bebenkowa','D',.12,[86,100,92,96,96,92],.5,.45,{e:'cut',b1:.6});
v('t-szyjna-wewn--g-kanalu-skrzydlowego','D',.36,[70,96,68,92,66,88],.45,.4,{e:'cut',b1:.6});
v('gg-zatoki-jamistej','D',.66,[50,98,44,100,40,101],.4,.35,{e:'taper'});
v('gg-zatoki-jamistej','D',.74,[53,90,58,89,62,87],.4,.35,{e:'taper'});
v('t-oczna','D',.94,[40,76,42,68,46,60,44,52,38,46,32,38,28,28,26,18,26,12],1.15,.85,{la:.3});
v('t-srodkowa-siatkowki','D',.08,[43,70,45,58,46,46,46,40],.4,.35,{e:'taper',z:-6.4});
v('t-lzowa','D',.14,[50,64,58,54,64,42,68,30],.7,.5,{e:'taper'});
v('tt-rzeskowe-tylne-dlugie-i-krotkie','D',.22,[50,60,53,50,54,40],.45,.4,{e:'taper'});
v('tt-rzeskowe-tylne-dlugie-i-krotkie','D',.25,[44,60,40,50,39,40],.45,.4,{e:'taper'});
v('gg-miesniowe','D',.32,[50,54,56,52,60,50],.5,.4,{e:'taper'});
v('t-nadoczodolowa','D',.42,[46,46,50,36,50,24,48,12,48,2],.6,.45,{e:'taper'});
v('t-sitowa-tylna','D',.5,[33,42,26,44,20,46],.5,.45,{e:'cut',b1:.6});
v('t-sitowa-przednia','D',.66,[22,32,16,32,11,31],.55,.5,{e:'open'});
v('t-oponowa-przednia','D',1,[9,26,10,20],.4,.35,{e:'taper'});
v('tt-powiekowe-przysrodkowe','D',.86,[30,22,36,17,42,15],.45,.4,{e:'taper'});
v('t-nadbloczkowa','D',1,[28,6,30,0],.5,.45,{e:'taper'});
v('t-grzbietowa-nosa','D',1,[22,8,16,4,10,2],.5,.45,{e:'taper'});

/* ----- E: aorta piersiowa – tylna ściana klatki (serce, płuca i przełyk usunięte; zarys przełyku kropkami) ----- */
(function(){var i,y;for(i=0;i<12;i++){y=8+i*23;org('E','bone',[120,y,140,y,142,y+10,140,y+18,120,y+18,118,y+10],{D:5,a:.85,z:-9});
    var yc=y+9,f=[.42,.72,1,1,1,1,1,1,1,1,1,.42][i],q=function(P,x0){return P.map(function(v,j){return j%2?yc+(v-yc)*f:x0+(v-x0)*f})};ot('E','bone',q([143,yc,164,yc-4,190,yc+2,216,yc+16,240,yc+36,258,yc+62],143),3.4,2.8,{a:.6,e0:'round',e1:f<1?'round':'open',sh:0,z:-8.5});
    ot('E','bone',q([117,yc,96,yc-4,70,yc+2,44,yc+16,20,yc+36,2,yc+62],117),3.4,2.8,{a:.6,e0:'round',e1:f<1?'round':'open',sh:0,z:-8.5})}})();
org('E','ph',[125,0,135,0,135,60,133,140,137,210,145,262,137,266,127,212,123,140,125,60],{});
ot('E','ven',[116,286,116,200,117,120,118,100,116,86,110,76,100,72],3.0,3.6,{e0:'open',e1:'cut',b1:.6,z:-1.5});
ot('E','bone',[130,-2,130,90],7,7,{e0:'open',e1:'open',z:2,a:.9});ot('E','bone',[130,90,148,100,162,106],5,4.6,{e0:'open',e1:'cut',b1:.6,z:2,a:.9});ot('E','bone',[130,90,112,100,100,104],5,4.6,{e0:'open',e1:'cut',b1:.6,z:2,a:.9});
org('E','muscle',[0,266,40,250,90,246,130,262,170,246,220,250,260,266,260,290,0,290],{D:8,a:.9,z:-6});
v('aorta-piersiowa','E',null,[152,80,151,100,149,130,146,160,140,210,136,290],11,10,{e0:'open',e:'open',lab:1,la:.5});
v('gg-oskrzelowe','E',.1,[158,104,163,108],.8,.7,{e:'taper',z:1});
v('gg-przelykowe','E',.19,[136,118,131,120],.7,.6,{e:'taper',z:1});
v('gg-przelykowe','E',.47,[133,176,128,178],.7,.6,{e:'taper',z:1});
v('gg-srodpiersiowe','E',.2,[158,124,166,128],.6,.5,{e:'taper'});
v('gg-osierdziowe','E',.3,[145,143,146,147],.8,.8,{e:'cut',b1:-.8,nosh:1,z:1});
v('tt-przeponowe-gorne','E',.91,[154,272,170,270,186,266],.85,.7,{e:'taper'});
v('tt-przeponowe-gorne','E',.91,[128,274,112,272,96,268],.85,.7,{e:'taper'});
(function(){var first=1;for(var i=2;i<11;i++){var y=8+i*23+9,yo=y+5,t=Math.max(.02,Math.min(.97,(yo-84)/210));
  v('tt-miedzyzebrowe-tylne','E',t,[164,yo-1,190,yo+5,216,yo+19,240,yo+39,258,yo+64],1.15,.85,{e:'taper',la:.55,lab:first,nolab:!first});first=0;
  v('tt-miedzyzebrowe-tylne','E',t,[132,yo+2,116,yo+1,96,yo-1,70,yo+5,44,yo+19,20,yo+39,2,yo+64],1.15,.85,{e:'taper',z:-2,nolab:1})}})();
v('g-grzbietowa','E','.2@1',[113,82,112,86],.7,.65,{e:'cut',b1:.7});
v('g-rdzeniowa','E',.6,[110,88,108,91],.45,.45,{back:1});
v('t-podzebrowa','E',.95,[160,280,186,284,214,292],1.1,.85,{e:'taper',z:-5.5});
v('t-podzebrowa','E',.95,[126,282,100,286,70,292],1.1,.85,{e:'taper',z:-5.5});

/* ----- F: pień trzewny – wątroba uniesiona, sieć mniejsza usunięta; t. śledzionowa biegnie za żołądkiem ----- */
org('F','liver',[0,10,30,2,70,0,110,4,136,14,138,30,126,44,100,54,70,58,40,58,14,52,0,40],{D:16,z:-6,grooves:[[[60,30,74,40,86,48],3,2]]});
org('F','organ',[36,46,50,40,56,48,54,60,46,66,38,62],{D:5,fill:'VEN2',z:-5.8});
ot('F','gut',[154,-4,154,20,152,40],5,5.5,{e0:'open',e1:'open',z:-5.5});
org('F','fat',[60,128,80,118,110,104,140,94,170,90,200,86,226,80,236,84,230,96,204,100,174,104,144,110,116,122,92,138,72,150,58,148],{D:6,z:-9});
org('F','fat',[58,132,80,136,96,148,100,166,92,180,74,182,58,170,54,150],{D:7,z:-9});
org('F','gut',[84,118,92,128,86,136,70,132,58,128,50,140,48,156,52,170,62,182,80,188,104,186,104,194,78,196,56,190,42,176,38,156,42,136,52,122,68,116],{D:7,z:-7});
org('F','gut',[150,40,156,28,170,18,192,14,214,22,228,40,232,64,224,98,204,128,176,148,146,154,118,150,100,140,88,124,94,116,108,112,122,102,132,88,140,70,146,52],{D:18,z:-5,grooves:[[[150,60,170,80,190,104,200,124],4,2.5]]});
org('F','spleen',[228,38,244,46,250,70,248,100,240,122,230,128,226,116,232,92,232,64],{D:9,z:-5.2});
v('aorta-brzuszna','F',null,[118,-26,118,20,118,40,118,70,118,104],9,9,{e0:'open',e:'open',lab:1,z:-10,la:.2});
v('pien-trzewny','F',.7,[119,70,120,78],3.4,3.2,{e:'open',z:-4.5,la:.5});
v('t-zoladkowa-lewa','F',1,[124,72,130,60,138,48,147,41,153,44,151,54,146,66,138,82,128,96,118,106,108,112,98,116],1.3,.9,{e:'taper',la:.18,z:-4});
v('t-watrobowa-wspolna','F',1,[112,78,102,79,92,81,84,84],2.0,1.9,{e:'open',la:.5,z:-4.5});
v('t-watrobowa-wlasciwa','F',1,[80,76,76,66,72,56,70,48],1.5,1.3,{e:'open',la:.55,z:-4.4});
v('t-zoladkowa-prawa','F',.02,[90,90,96,100,102,110,108,114],.8,.6,{e:'taper',z:-4});
v('t-watrobowa-wlasciwa--g-prawa','F',1,[64,42,54,36,44,30,34,26],1.1,.8,{e:'taper',z:-4});
v('t-pecherzykowa','F',.5,[50,44,48,52,46,60],.6,.45,{e:'taper',z:-4});
v('t-watrobowa-wlasciwa--g-lewa','F',1,[76,40,86,32,96,26,108,22],1.0,.75,{e:'taper',z:-4});
v('t-zoladkowo-dwunastnicza','F',1,[84,96,84,108,85,118,86,128],1.3,1.2,{e:'open',gh:[.55,1],z:-7.5,la:.3});
v('t-zoladkowo-sieciowa-prawa','F',1,[90,138,104,150,124,160,150,164,176,162],.95,.75,{e:'taper',z:-4});
v('tt-trzustkowo-dwunastnicze-gorne','F',.9,[80,136,72,148,66,160,64,172],.7,.55,{e:'taper',z:-4});
v('tt-trzustkowo-dwunastnicze-gorne','F',.96,[88,138,86,150,82,164,80,176],.7,.55,{e:'taper',z:-4});
v('t-sledzionowa','F',1,[126,79,140,85,156,82,172,88,190,84,206,90,220,84,230,80],1.9,1.6,{gh:[.12,.97],la:.06,z:-8});
v('gg-trzustkowe','F',.35,[160,86,162,98],.55,.5,{back:1,z:-4});
v('gg-trzustkowe','F',.6,[190,87,192,99],.55,.5,{back:1,z:-4});
v('tt-zoladkowe-krotkie','F',.96,[228,72,222,58,214,44],.6,.45,{e:'taper',z:-4});
v('tt-zoladkowe-krotkie','F',.98,[231,70,232,54,230,40],.6,.45,{e:'taper',z:-4});
v('t-zoladkowo-sieciowa-lewa','F',.94,[234,90,236,108,230,126,214,144,196,154,178,160],.95,.75,{e:'taper',z:-4});

/* ----- G: tętnica krezkowa górna – okrężnica poprzeczna uniesiona, krezka jelita cienkiego rozłożona wachlarzem ----- */
(function(){
var SMA=[132.4,24.6,134,34,133,46,128,62,120,80,110,100,98,122,86,144,74,166,64,186];
/* brzeg krezkowy jelita (od zgięcia dwunastniczo-czczego do końcowego odcinka jelita krętego) */
var BR=[168,62,196,50,232,52,262,66,282,92,292,124,290,160,278,192,256,218,226,236,190,246,154,250,120,246,92,236,70,222,54,212];
function R(x){return Math.round(x*10)/10}
function pt(P,u){var a=along(P,u);return [a[0],a[1],a[3],-a[2]]}
/* przecięcie promienia z brzegiem krezki */
function hitB(px,py,dx,dy){var best=1e9;for(var i=2;i<BR.length;i+=2){var ax=BR[i-2],ay=BR[i-1],bx=BR[i],by=BR[i+1],ex=bx-ax,ey=by-ay,den=dx*ey-dy*ex;if(Math.abs(den)<1e-9)continue;
  var t=((ax-px)*ey-(ay-py)*ex)/den,s=((ax-px)*dy-(ay-py)*dx)/den;if(t>0&&s>=0&&s<=1&&t<best)best=t}return best}
/* jelito: pętle wzdłuż brzegu krezki */
var gut=[],k;for(k=0;k<=96;k++){var u=k/96,p=pt(BR,u),w=6.6+2.4*Math.sin(u*Math.PI*2*13);gut.push(R(p[0]+p[2]*w),R(p[1]+p[3]*w))}
gut.push(48,219,42,222);
/* krezka: od korzenia (wzdłuż t. krezkowej górnej) do brzegu jelitowego */
var mes=[],a;for(k=0;k<=12;k++){a=along(SMA,.17+k*.8/12);mes.push(R(a[0]-2),R(a[1]))}
for(k=40;k>=0;k--){var q=pt(BR,k/40);mes.push(R(q[0]+q[2]*3),R(q[1]+q[3]*3))}
org('G','fat',mes,{D:12,a:.5,z:-6.7});
ot('G','gut',gut,6.2,6.0,{e0:'cut',b0:.5,e1:'open',z:-6.3});
/* okrężnica: wstępująca, zgięcie wątrobowe, poprzeczna uniesiona ku górze, zgięcie śledzionowe */
ot('G','gut',[26,232,24,200,22,160,22,120,22,84,24,56,32,32,52,16,90,8,140,6,190,7,240,10,276,18,296,34,302,52],11,8.5,{e0:'open',e1:'cut',b1:.5,z:-6});
org('G','gut',[8,214,26,206,42,214,44,232,34,246,16,246,6,232],{D:8,z:-6.1});
ot('G','gut',[32,244,30,256,26,268,22,276],3,2.4,{e0:'open',e1:'round',z:-6.2});
/* krezka okrężnicy poprzecznej (uniesiona) */
org('G','fat',[40,28,80,18,130,16,180,16,230,20,272,30,282,42,262,50,220,54,180,56,140,56,100,54,60,52,40,44],{D:6,a:.85,z:-7});
/* dwunastnica, część dolna i wstępująca */
ot('G','gut',[64,30,66,62,74,90,100,102,128,104,150,98,162,82,166,64],6.5,6,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-7.2});
/* żyła krezkowa górna po prawej stronie tętnicy */
ot('G','ven',[121,50,118,64,110,82,100,102,88,124,76,146,64,168,54,188],3.4,3.0,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-5.6});
v('aorta-brzuszna','G',null,[132,-4,133,60,134,120,135,168],8.5,8,{e0:'open',e:'cut',b1:.5,back:1,z:-9,nolab:1});
v('t-krezkowa-gorna','G',.12,SMA.slice(2),2.9,2.0,{la:.36,z:-5});
v('t-trzustkowo-dwunastnicza-dolna','G',.08,[126,40,114,46,102,52,90,58],.8,.6,{e:'taper',z:-5});
v('t-okreznicza-srodkowa','G',.06,[130,34,124,30,108,30,88,30,66,32,48,38],1.3,.9,{e:'taper',z:-4,la:.55});
v('t-okreznicza-srodkowa','G',null,[124,30,146,30,176,30,206,32,236,36,258,42],1.0,.8,{e0:'round',e:'taper',z:-4,nolab:1});
v('t-okreznicza-prawa','G',.3,[112,86,90,86,64,88,40,92],1.2,.9,{e:'taper',la:.5});
v('t-kretniczo-okreznicza','G',.84,[72,170,62,184,52,198,44,210],1.4,1.1,{e:'taper',la:.35});
v('t-wyrostka-robaczkowego','G',.75,[48,206,42,222,36,240,30,258],.6,.45,{e:'taper'});
/* tętnice jelita czczego i krętego: pnie, łuki (arkady) I i II rzędu, naczynia proste – wszystko w proporcji do odległości od korzenia krezki */
var J='tt-jelita-czczego-i-kretego',NS=9,E=[],T1=[],F2=[];
for(k=0;k<NS;k++){var t=.2+k*.09,s=along(SMA,t),u=.035+k*(.93/(NS-1)),b=pt(BR,u),dx=b[0]-s[0],dy=b[1]-s[1],L=Math.hypot(dx,dy),qq=.36;
  var ex=s[0]+dx*qq,ey=s[1]+dy*qq,bend=(k%2?1:-1)*L*.03,mx=s[0]+dx*.55*qq-dy/L*bend,my=s[1]+dy*.55*qq+dx/L*bend;E.push([ex,ey,b]);
  v(J,'G',t,[R(s[0]+dx/L*3),R(s[1]+dy/L*3),R(mx),R(my),R(ex),R(ey)],1.0-k*.015,.8,{e:'round',lab:k===2?1:0,nolab:k!==2,la:.6,z:-1})}
function arc(p0,p1,ox,oy,h,r0,r1){var cx=(p0[0]+p1[0])/2+ox*h,cy=(p0[1]+p1[1])/2+oy*h,P=[p0[0],p0[1],(p0[0]+cx)/2+ox*h*.3,(p0[1]+cy)/2+oy*h*.3,cx,cy,(p1[0]+cx)/2+ox*h*.3,(p1[1]+cy)/2+oy*h*.3,p1[0],p1[1]].map(R);
  v(J,'G',null,P,r0,r1,{e0:'round',e:'round',nolab:1,z:-1});return [cx,cy,P]}
function recta(P,n,ox,oy,r){for(var j=0;j<n;j++){var a2=along(P,(j+.5)/n),d=hitB(a2[0],a2[1],ox,oy);if(d>120)continue;
  v(J,'G',null,[R(a2[0]),R(a2[1]),R(a2[0]+ox*(d+1.6)),R(a2[1]+oy*(d+1.6))],r||.4,.32,{e0:'round',e:'taper',nolab:1,z:-1})}}
/* łuki I rzędu i odejścia ku łukom II rzędu */
for(k=0;k<NS-1;k++){var e0=E[k],e1=E[k+1],cx=(e0[0]+e1[0])/2,cy=(e0[1]+e1[1])/2,bx=(e0[2][0]+e1[2][0])/2,by=(e0[2][1]+e1[2][1])/2,ox=bx-cx,oy=by-cy,oL=Math.hypot(ox,oy);ox/=oL;oy/=oL;
  var A=arc(e0,e1,ox,oy,oL*.2,.78,.74),dd=hitB(A[0],A[1],ox,oy),fx=A[0]+ox*dd*.42,fy=A[1]+oy*dd*.42;T1.push([A[0],A[1],ox,oy]);F2.push([fx,fy,ox,oy]);
  v(J,'G',null,[R(A[0]),R(A[1]),R(fx),R(fy)],.6,.56,{e0:'round',e:'round',nolab:1,z:-1})}
/* łuki II rzędu i naczynia proste */
for(k=0;k<NS-2;k++){var f0=F2[k],f1=F2[k+1],ox=(f0[2]+f1[2])/2,oy=(f0[3]+f1[3])/2,ol=Math.hypot(ox,oy);ox/=ol;oy/=ol;
  var mx2=(f0[0]+f1[0])/2,my2=(f0[1]+f1[1])/2,d2=hitB(mx2,my2,ox,oy),G=arc(f0,f1,ox,oy,Math.min(d2*.28,12),.52,.5);recta(G[2],k<3?5:4,ox,oy,k<3?.44:.38)}
/* skrajne odcinki: od pierwszego i ostatniego węzła II rzędu */
[[F2[0],-1],[F2[NS-2],1]].forEach(function(q){var f=q[0],ox=f[2],oy=f[3],sx=-oy*q[1],sy=ox*q[1];recta([f[0],f[1],f[0]+sx*10+ox*3,f[1]+sy*10+oy*3],2,ox,oy,.38)});
})();

/* ----- K: tętnica krezkowa dolna – jelito cienkie odsunięte w prawo, tylna ściana brzucha i esica ----- */
[[-4,22],[30,58],[66,94],[102,130],[138,166]].forEach(function(y){org('K','bone',[26,y[0],72,y[0],76,y[0]+4,76,y[1]-4,72,y[1],26,y[1],22,y[1]-4,22,y[0]+4],{D:6,a:.8,z:-10})});
org('K','bone',[18,176,82,176,88,192,84,220,74,248,62,272,50,292,36,292,26,272,16,246,10,216,12,192],{D:10,a:.75,z:-10});
org('K','muscle',[100,-4,122,-4,138,40,150,96,158,150,160,196,148,204,136,164,122,108,106,52,96,12],{D:7,z:-9});
org('K','kidney',[128,-4,170,-4,178,8,174,24,160,32,142,30,130,16],{D:8,z:-8.5});
ot('K','ven',[30,-4,31,60,32,110,33,142],6.6,6.4,{e0:'open',e1:'cut',b1:.5,z:-8});
ot('K','ure',[150,28,146,52,140,82,132,112,122,142,112,170,102,198,94,222,88,246],1.6,1.5,{e0:'open',e1:'cut',b1:.5,z:-7.9});
ot('K','gut',[190,-4,192,40,194,90,192,136,184,166,170,186,150,196,128,192,108,186,90,194,74,206,62,220,56,236,54,256],10,8.6,{e0:'open',e1:'open',z:-7});
org('K','fat',[94,150,110,142,132,148,152,158,170,168,178,178,168,186,148,194,128,190,108,184,92,192,90,174],{D:4,a:.7,z:-7.4});
v('aorta-brzuszna','K',null,[62,-4,63,60,64,110,64,126],8,7.4,{e0:'open',e:'open',z:-6,la:.3});
v('t-biodrowa-wspolna','K',1,[58,132,48,160,38,196,30,236],5.4,5,{e:'cut',b1:.5,z:-8});
v('t-biodrowa-wspolna','K',1,[70,132,82,160,94,196,102,236],5.4,5,{e:'cut',b1:.5,z:-8,gh:[.4,1],nolab:1});
v('t-krezkowa-dolna','K',.56,[72,72,78,88,84,106,88,126,90,146],2.2,1.9,{la:.4,z:-5});
v('t-okreznicza-lewa','K',.16,[78,86,98,80,122,74,148,70,170,66],1.3,1.1,{la:.5,z:-5});
v('t-okreznicza-lewa','K',null,[170,66,174,44,176,20,177,-4],1.05,1.0,{e0:'round',e:'cut',b1:.5,nolab:1,z:-5});
v('t-okreznicza-lewa','K',null,[170,66,175,92,176,118,174,140],1.0,.8,{e0:'round',e:'taper',nolab:1,z:-5});
v('tt-esicze','K',.55,[96,122,114,132,134,146,152,160,166,170],.95,.75,{e:'taper',la:.55,z:-5});
v('tt-esicze','K',.75,[98,140,112,152,124,166,132,178],.9,.7,{e:'taper',nolab:1,z:-5});
v('tt-esicze','K',.9,[96,152,104,166,110,180],.8,.65,{e:'taper',nolab:1,z:-5});
v('t-odbytnicza-gorna','K',1,[92,160,88,182,80,204,68,224,60,240,56,256],1.4,1.1,{e:'cut',b1:.5,la:.3,z:-7.5,gh:[.7,1]});

/* ----- H: tętnica biodrowa wewnętrzna – lewa połowa miednicy męskiej od strony przyśrodkowej (współrzędne autorskie: przód po lewej – ramka rysowana w lustrze (MIRF), na ekranie przód po prawej; odbytnica usunięta – zarys kropkami) ----- */
org('H','bone',[34,30,50,12,80,4,114,4,140,10,158,22,166,36,160,56,150,70,140,80,136,92,128,106,130,116,126,134,118,148,100,150,80,148,60,146,44,140,36,128,36,112,40,100,36,82,34,64,30,48],
  {D:16,a:.9,z:-9,grooves:[[[156,48,130,56,104,66,80,78,58,90,44,100],4,2.5],[[60,40,90,26,124,22,150,30],6,3]]});
org('H','hole',[58,104,76,100,92,106,98,120,90,134,72,138,58,130,52,116],{D:5,z:-8.8});
org('H','bone',[158,22,176,24,186,40,190,64,186,90,176,112,162,128,150,136,142,146,138,150,136,146,144,134,146,130,158,114,168,92,172,66,168,44],{D:6,z:-7.5,grooves:[[[176,40,180,64,176,90,166,112],2,1.5]]});
org('H','muscle',[168,58,172,72,170,92,158,96,146,92,140,84,146,74,156,66],{D:4,a:.85,z:-8.2});
ot('H','bone',[128,106,144,112,160,116],2.0,2.4,{z:-3,a:.8,e0:'round',e1:'round'});
org('H','organ',[38,112,48,104,62,102,74,106,80,116,78,128,68,136,54,138,42,132,36,122],{D:8,fill:'MUS2',z:-6});
org('H','organ',[44,138,58,138,66,146,62,156,48,156,40,148],{D:5,fill:'MUS',z:-6.2});
org('H','fat',[78,124,92,118,102,122,96,130,82,134],{D:3,z:-6.1});
org('H','ph',[142,40,150,60,152,84,148,108,138,128,124,144,112,160,104,172,94,168,104,152,116,136,126,120,134,100,136,80,132,60,128,44],{});
org('H','organ',[62,158,80,156,96,160,92,170,70,172,56,168],{D:4,fill:'MUS',z:-6.3});
org('H','organ',[38,156,54,152,60,160,50,168,36,166],{D:3,fill:'MUS',z:-6.3});
ot('H','mus',[44,162,24,164,-2,166],7,7,{e0:'open',e1:'open',z:-6.4});
ot('H','ure',[164,14,152,28,138,46,124,66,110,86,96,106,86,118],1.6,1.6,{e0:'open',e1:'open',z:.5,a:.85});
ot('H','nerve',[30,80,50,74,72,78,92,90,104,104,100,118,94,124],1.3,1.3,{e0:'open',e1:'round',z:.6});
v('t-biodrowa-wspolna','H',null,[178,-6,170,8,160,20],5.8,5.6,{e0:'open',e:'open',lab:1,la:.3});
v('t-biodrowa-zewnetrzna','H',1,[148,28,128,40,106,52,84,62,62,74,44,82,28,88,10,92],4.3,4.1,{e:'cut',b1:.5,lab:1,la:.55,z:1});
v('t-biodrowa-wewnetrzna','H',1,[154,32,152,44,150,56],3.6,3.3,{e:'open',la:.35});
v('t-biodrowo-ledzwiowa','H',.3,[164,26,174,20,186,16],1.2,.9,{e:'taper',z:-1});
v('tt-krzyzowe-boczne','H',.45,[162,36,170,44,174,56,176,70],.8,.6,{e:'taper',z:1});
v('tt-krzyzowe-boczne','H',.55,[160,42,168,54,172,68,172,84],.8,.6,{e:'taper',z:1});
v('t-posladkowa-gorna','H',.7,[158,50,163,53,167,55],2.0,1.9,{e:'cut',b1:.6});
v('t-pepkowa','H',.75,[140,44,122,50,102,58,84,68,70,80,60,94],1.5,1.0,{e:'taper',la:.45});
v('gg-pecherzowe-gorne','H',.8,[62,98,60,106],.7,.55,{e:'taper'});
v('t-zaslonowa','H',.82,[140,54,122,66,102,78,84,90,68,98,62,101],1.2,1.0,{e:'cut',b1:.6,la:.5});
v('t-nasieniowodu-t-maciczna','H',.9,[140,60,126,74,112,88,102,100],.8,.6,{e:'taper',la:.6});
v('t-pecherzowa-dolna','H',.95,[140,66,126,84,112,100,96,116,84,124],1.0,.75,{e:'taper',la:.55});
v('t-odbytnicza-srodkowa','H',1,[144,64,138,72,134,79],.9,.7,{e:'taper'});
v('t-posladkowa-dolna','H',1,[157,64,161,78,163,100],1.7,1.6,{e:'cut',b1:.6});
v('t-sromowa-wewnetrzna','H',1,[151,70,148,86,142,100,134,112,126,120,116,128,104,138,90,146,76,152,64,156],1.4,1.0,{gh:[.3,.5],la:.62});
v('t-odbytnicza-dolna','H',.6,[122,134,124,146,122,156],.7,.55,{e:'taper'});
v('t-kroczowa','H',.74,[104,148,100,158,94,166],.75,.55,{e:'taper'});
v('t-opuszki-pracia','H',.84,[88,152,84,158],.65,.55,{e:'taper',z:1});
v('t-cewki-moczowej','H',.9,[74,156,70,160],.55,.5,{e:'taper',z:1});
v('t-gleboka-pracia','H',1,[58,158,50,160,42,161],.65,.5,{e:'taper',z:1});
v('t-grzbietowa-pracia','H',.97,[60,150,48,148,36,150,22,154],.7,.55,{e:'taper',z:1});

/* ----- I: dłoń lewa od strony dłoniowej (palce w dół, kciuk po prawej); łuk głęboki pod ścięgnami (głębiej i bliżej nadgarstka) ----- */
org('I','skin',[38,-22,38,0,34,40,32,80,30,110,30,124,31,150,33,170,36,182,41,186,46,183,49,172,50,150,51,132,53,150,54,175,57,190,62,195,67,193,70,180,71,155,72,134,74,132,75,155,76,180,79,195,85,200,91,197,94,182,95,158,96,134,97,132,98,152,99,174,102,188,107,191,112,187,114,172,115,150,116,128,118,116,126,124,134,134,141,140,147,139,150,132,149,120,144,106,138,90,132,74,128,60,124,40,120,20,118,0,118,-22],
  {D:14,a:.95,z:-9,grooves:[[[40,96,60,98,80,102,98,100],2,1.4],[[56,74,76,80,96,76,112,70],2,1.4],[[112,60,116,80,122,96],2,1.4]]});
org('I','muscle',[112,56,134,70,142,92,128,100,112,86],{D:5,a:.55,z:-8});org('I','muscle',[34,60,48,58,50,96,40,104,32,88],{D:5,a:.55,z:-8});
v('t-promieniowa','I',null,[106,-4,108,24,112,36,120,46,126,56,122,64,112,66],1.8,1.5,{e0:'open',e:'open',gh:[.55,.95],lab:1,la:.12});
v('t-promieniowa--g-dloniowa-nadgarstka','I',.22,[100,28,90,30,80,32],.5,.45,{e:'taper'});
v('g-dloniowa-powierzchowna','I',.3,[113,42,112,56,110,70,108,78],.7,.6,{e:'open',z:1});
v('t-promieniowa--g-grzbietowa-nadgarstka','I',.55,[116,48,100,46,86,46],.55,.5,{back:1});
v('tt-grzbietowe-srodrecza','I',.66,[99,56,99,80,99,104,99,118],.5,.4,{back:1,lab:1,la:.5});
v('tt-grzbietowe-srodrecza','I',1,[84,54,80,80,78,104,77,120],.5,.4,{back:1,nolab:1});
v('tt-grzbietowe-srodrecza','I',1,[78,50,70,58,64,80,59,104,57,118],.5,.4,{back:1,nolab:1});
v('tt-grzbietowe-palcow','I',1,[101,126,102,138],.4,.3,{back:1,e:'taper'});
v('tt-grzbietowe-palcow','I',1,[97,126,93,138],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@1',[79,128,81,140],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@1',[75,128,70,140],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@2',[59,126,60,138],.4,.3,{back:1,e:'taper',nolab:1});
v('tt-grzbietowe-palcow','I','1@2',[55,126,49,136],.4,.3,{back:1,e:'taper',nolab:1});
v('t-grzbietowa-i-srodrecza','I',.85,[128,72,131,90,133,106],.55,.5,{back:1});
v('t-glowna-kciuka','I',.95,[118,78,126,92,134,106,140,120],.75,.55,{e:'taper'});
v('t-promieniowa-wskaziciela','I',.2,[116,90,113,108,112,128,112,150,112,178],.55,.4,{e:'taper',la:.5});
v('luk-dloniowy-gleboki','I','c',[100,64,86,63,72,63,60,62],1.2,1.0,{e:'open',la:.5,z:-2});
v('tt-dloniowe-srodrecza','I',.18,[96,76,96,92,96,108],.5,.4,{e:'taper',z:-2});
v('tt-dloniowe-srodrecza','I',.48,[74,76,74,92,74,108],.5,.4,{e:'taper',z:-2});
v('tt-dloniowe-srodrecza','I',.8,[54,76,54,92,53,106],.5,.4,{e:'taper',z:-2});
v('luk-dloniowy-gleboki--gg-przeszywajace','I',.12,[99,70,101,70],.45,.45,{e:'cut',b1:.6,z:-2});
v('t-lokciowa','I',null,[56,-4,57,22,58,36,60,48],1.9,1.8,{e0:'open',e:'open',lab:1,la:.3});
v('t-lokciowa--g-dloniowa-nadgarstka','I',.55,[62,30,72,32,80,33],.5,.45,{e:'taper'});
v('g-dloniowa-gleboka','I',.85,[56,52,56,58,60,62],.7,.65,{e:'open',z:-2});
v('t-lokciowa--g-grzbietowa-nadgarstka','I',.45,[52,30,46,38,42,46],.55,.5,{back:1});
v('luk-dloniowy-powierzchowny','I','c',[60,60,62,72,68,80,78,84,90,85,100,83,108,78],1.3,1.0,{e:'open',la:.5,z:1});
v('tt-dloniowe-wspolne-palcow','I',.17,[57,90,54,106,53,122],.8,.65,{e:'open',z:1});
v('tt-dloniowe-wspolne-palcow','I',.42,[74,98,73,110,73,122],.8,.65,{e:'open',z:1});
v('tt-dloniowe-wspolne-palcow','I',.66,[94,98,95,110,95,122],.8,.65,{e:'open',z:1});
[['1',[50,132,46,152,45,178],1],['1',[56,132,56,152,56,184],0],['1@1',[70,132,68,152,66,186],0],['1@1',[76,132,77,152,78,190],0],['1@2',[92,132,92,152,92,190],0],['1@2',[98,132,100,152,102,186],0]].forEach(function(q){
  v('tt-dloniowe-wlasciwe-palcow','I',q[0],q[1],.55,.4,{e:'taper',z:1,nolab:!q[2],lab:q[2],la:.6})});

/* ----- J: stopa lewa – grzbiet (po lewej, paluch po lewej) i podeszwa (po prawej, paluch po prawej); pięta u góry ----- */
org('J','skin',[34,0,24,14,22,26,24,50,26,80,24,108,22,128,22,150,26,168,34,176,44,176,50,168,52,150,54,140,56,156,58,170,63,176,69,174,71,160,70,142,72,140,74,154,76,166,80,170,85,168,86,154,85,140,87,138,89,150,91,160,95,163,99,160,99,146,98,134,100,132,102,142,104,152,108,155,112,151,111,138,108,124,112,100,110,70,104,40,106,24,100,8,92,0],
  {D:14,a:.95,z:-9});
org('J','skin',[204,0,222,4,234,16,238,34,236,54,232,74,236,96,242,116,246,130,248,150,244,168,236,176,226,176,220,168,218,150,216,140,214,156,212,170,207,176,201,174,199,160,200,142,198,140,196,154,194,166,190,170,185,168,184,154,185,140,183,138,181,150,179,160,175,163,171,160,171,146,172,134,170,132,168,142,166,152,162,155,158,151,159,138,162,124,160,100,162,70,166,40,172,18,186,4],
  {D:14,a:.95,z:-9});
ot('J','fat',[48,-4,46,40,42,80,40,120,38,150],1.6,1.3,{e0:'open',e1:'round',z:-7,a:.9});
org('J','muscle',[238,40,242,70,246,100,248,126,240,124,232,98,230,70,232,44],{D:4,a:.55,z:-8});
org('J','muscle',[162,60,170,58,172,90,170,120,164,124,160,96],{D:4,a:.55,z:-8});
v('t-grzbietowa-stopy','J',null,[60,-6,58,20,54,44,50,66,46,86,44,96],1.6,1.4,{e0:'open',e:'open',lab:1,la:.42});
v('tt-przysrodkowe-stepu','J',.35,[46,38,36,40,28,44],.55,.45,{e:'taper',la:.6});
v('tt-przysrodkowe-stepu','J',.5,[44,52,36,56,28,60],.5,.4,{e:'taper'});
v('t-boczna-stepu','J',.3,[66,30,80,32,94,38,104,46],.75,.55,{e:'taper',la:.6});
v('g-zatoki-stepu','J',.18,[66,20,76,22,84,26],.5,.45,{e:'taper'});
v('t-lukowata','J',.72,[60,74,74,74,88,78,100,84],.8,.6,{e:'open',la:.55});
v('tt-grzbietowe-srodstopia','J',.15,[64,90,64,110,64,130],.5,.4,{e:'open',la:.6});
v('tt-grzbietowe-srodstopia','J',.5,[80,92,80,112,80,130],.5,.4,{e:'open'});
v('tt-grzbietowe-srodstopia','J',.85,[95,96,95,114,95,130],.5,.4,{e:'open'});
v('tt-grzbietowe-palcow-stopy','J',1,[62,138,61,150],.35,.3,{e:'taper',la:.5});
v('tt-grzbietowe-palcow-stopy','J',1,[67,138,70,150],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@1',[78,138,78,148],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@1',[83,138,87,146],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@2',[93,136,94,146],.35,.3,{e:'taper',nolab:1});
v('tt-grzbietowe-palcow-stopy','J','1@2',[98,136,103,142],.35,.3,{e:'taper',nolab:1});
v('t-grzbietowa-i-srodstopia','J',.97,[46,110,46,124,47,136],.55,.45,{e:'taper',la:.6});
v('g-podeszwowa-gleboka','J',1,[44,100,45,104],.75,.75,{e:'cut',b1:.7,nosh:1});
v('t-piszczelowa-tylna','J',null,[242,-6,236,10,230,22],2.1,2.0,{e0:'open',e:'open',lab:1,la:.4});
v('t-podeszwowa-przysrodkowa','J',1,[232,40,234,64,236,90,238,112],1.1,.8,{e:'open',la:.4});
v('t-podeszwowa-przysrodkowa--g-powierzchowna','J',.5,[240,86,244,110,246,134],.55,.45,{e:'taper',la:.6});
v('t-podeszwowa-przysrodkowa--g-gleboka','J',.7,[230,96,226,112,222,128],.55,.45,{e:'taper',la:.6});
v('t-podeszwowa-boczna','J',1,[222,30,208,44,194,58,184,72,176,86],1.4,1.3,{la:.45});
v('luk-podeszwowy','J','c',[180,92,192,95,206,95,218,93,226,90],1.2,1.0,{e:'open',la:.5});
v('tt-podeszwowe-srodstopia','J',.1,[180,104,179,120],.5,.4,{e:'open',la:.6});
v('tt-podeszwowe-srodstopia','J',.38,[194,106,194,124],.5,.4,{e:'open'});
v('tt-podeszwowe-srodstopia','J',.66,[208,106,209,126],.5,.4,{e:'open'});
v('tt-podeszwowe-srodstopia','J',.9,[222,102,224,120],.5,.4,{e:'open'});
v('tt-podeszwowe-palcow','J',1,[175,132,173,146],.4,.3,{e:'taper',la:.5});
v('tt-podeszwowe-palcow','J',1,[182,132,180,146],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@1',[190,136,187,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@1',[197,136,196,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@2',[205,138,203,152],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@2',[213,138,212,152],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@3',[221,134,220,150],.4,.3,{e:'taper',nolab:1});
v('tt-podeszwowe-palcow','J','1@3',[230,134,233,152],.4,.3,{e:'taper',nolab:1});
v('luk-podeszwowy--gg-przeszywajace','J','.5',[206,99,207,103],.45,.45,{e:'cut',b1:.6});

/* ================= OTOCZENIE TABLIC: blady rysunek tego, co leży wokół (kości, narządy, zarys) – bez podpisów ================= */
/* gruba łamana jako zamknięty kontur (do zarysów kropkowanych i bladych pasm) */
function band(P,r0,r1){var L=[],Rr=[],n=P.length>>1,i;for(i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],l=Math.hypot(dx,dy)||1,r=r0+(r1-r0)*i/(n-1||1);
  L.push(R1(P[2*i]-dy/l*r),R1(P[2*i+1]+dx/l*r));Rr.unshift(R1(P[2*i]+dy/l*r),R1(P[2*i+1]-dx/l*r))}
  for(i=0;i<Rr.length;i+=2)L.push(Rr[i],Rr[i+1]);return L}

/* ----- A: kręgi szyjne z boku (trzony za tętnicami szyjnymi, wyrostki kolczyste z tyłu), wyrostek sutkowaty i rylcowaty, zęby, ślinianka przyuszna i m. mostkowo-obojczykowo-sutkowy (zarys) ----- */
(function(){
  cx('A','bone',[150,166,160,163,168,166,190,164,206,168,204,174,188,174,166,174,152,172],{z:-8.7,D:4,a:.55});
  cx('A','bone',[156,162,160,152,164,152,166,164,170,176,169,190,151,191,150,178],{z:-8.6,D:5,a:.55});
  cx('A','bone',[169,176,182,175,206,176,214,184,206,188,184,186,170,188],{z:-8.65,D:4,a:.5});
  [[147,194],[145,212],[145,230],[147,248]].forEach(function(q,i){var x=q[0],y=q[1];
    cx('A','bone',[x,y,x+20,y-1,x+21,y+14,x+1,y+15],{z:-8.6,D:4,a:.55});
    cx('A','bone',[x+20,y+1,x+34,y,x+56+i*2,y+6+i,x+54+i*2,y+11+i,x+34,y+13,x+20,y+12],{z:-8.65,D:4,a:.48})});
  cx('A','bone',[190,148,202,151,205,164,198,176,191,164],{z:-7.9,D:4,a:.7});
  cxt('A','bone',[175,150,168,162,160,176],1.3,.5,{z:-7.8,a:.7,e1:'taper'});
  var g=[[[58,168,90,167,122,167],1,.7]];for(var x=66;x<121;x+=8)g.push([[x,160,x,176],1,.5]);
  cx('A','bone',[56,160,90,158,122,159,124,176,90,177,58,176],{z:-6.4,D:3,a:.6,gl:.5,grooves:g});
  org('A','ph',[146,118,170,116,186,148,184,178,170,198,150,200,140,176,142,140],{z:-1});
  org('A','ph',band([200,160,176,196,150,232,128,270],7,10),{z:-1});
})();

/* ----- B: zarys usuniętych: łuku jarzmowego i gałęzi żuchwy; szczęka z zębami, oczodół, trzon żuchwy, przewód słuchowy ----- */
(function(){
  cx('B','bone',[-44,44,-20,40,0,48,6,90,-44,90],{z:-9.5,D:10,a:.55});
  org('B','hole',[-44,-6,-16,-8,-4,4,-2,30,-8,40,-26,42,-44,40],{z:-9,D:6,a:.55});
  org('B','hole',ell(-8,52,2.2,1.8,0,8),{z:-8.9,D:1,a:.6});
  var gu=[[[-42,92,-6,92,32,92],1,.6]],gl=[[[-42,100,20,100,64,100],1,.6]],x;for(x=-36;x<32;x+=9)gu.push([[x,86,x,96],1,.6]);for(x=-36;x<64;x+=9)gl.push([[x,96,x,104],1,.6]);
  cx('B','bone',[-44,86,0,86,30,86,34,90,32,96,-44,96],{z:-6.4,D:3,a:.65,gl:.5,grooves:gu});
  cx('B','bone',[-44,96,30,96,64,96,66,100,64,104,-44,104],{z:-6.35,D:3,a:.65,gl:.5,grooves:gl});
  org('B','bone',[-44,104,0,104,40,104,62,104,68,110,70,128,68,140,-44,140],{z:-6,D:8,a:.85});
  org('B','hole',[69,103,75,103,75,108,69,108],{D:1.2,z:-5.9});org('B','hole',ell(24,117,2.4,2,0,8),{D:1,z:-5.9});
  org('B','ph',[62,104,58,78,54,54,52,38,60,40,70,50,82,48,90,40,98,44,98,70,98,96,94,122,88,140,72,140,68,120],{z:-5});
  org('B','ph',[-40,30,0,30,40,32,96,36,106,42,102,48,40,44,0,42,-40,42],{z:-5});
  org('B','hole',ell(114,40,5,6,0,10),{z:-8.8,D:3,a:.7});
})();

/* ----- C: nerwy czaszkowe (kikuty) przy pniu mózgu, ciało suteczkowate, lejek ----- */
(function(){function m(P){return P.map(function(v,i){return i%2?v:130-v})}
  [[[61,68,56,62,52,58],1.1],[[51,73,46,72,42,70],.6],[[53,82,46,81,40,80],1.6],[[62,94,61,88,60,84],.6],[[53,93,47,95,42,96],1.1],[[55,102,48,105,43,107],.9],[[60,106,56,111,53,114],.7]].forEach(function(q){
    cxt('C','nerve',q[0],q[1],q[1]*.9,{z:-7.2,a:.6,e0:'open',e1:'round'});cxt('C','nerve',m(q[0]),q[1],q[1]*.9,{z:-7.2,a:.6,e0:'open',e1:'round'})});
})();

/* ----- D (układ autorski: przyśrodkowo po lewej, przód u góry; rysowane w lustrze): sitowie z blaszką sitową i opuszką węchową,
   mięśnie oka, nerw wzrokowy do skrzyżowania, płat skroniowy w dole środkowym ----- */
(function(){
  cx('D','bone',[-6,-12,10,-10,16,8,18,40,24,72,16,88,-6,90],{z:-9.5,D:6,a:.45});
  [[6,14],[8,30],[10,46],[12,62]].forEach(function(q){org('D','hole',ell(q[0],q[1],2.2,3,0,8),{z:-9.3,D:1,a:.4})});
  cxt('D','nerve',[4,-10,5,20,7,50,10,74],2.2,1.6,{z:-9.2,a:.45});
  cxt('D','nerve',[37,82,28,94,14,104,-6,110],2.6,2.6,{z:-8.2,a:.5,e0:'open',e1:'open'});
  cxt('D','muscle',[40,80,44,52,46,30,48,14],3.6,4.4,{z:-8.4,a:.3,e0:'round',e1:'round'});
  cxt('D','muscle',[52,80,66,56,78,30,84,18],2.8,3.2,{z:-8.4,a:.3});
  cxt('D','muscle',[34,80,28,56,24,34,26,18],2.8,3.2,{z:-8.4,a:.3});
  cx('D','brain',[66,86,102,80,104,112,72,112,60,100],{z:-9.6,D:8,a:.4});
  cx('D','skin',[0,-14,100,-14,100,-2,60,2,30,2,0,-2],{z:-9.7,D:4,a:.4});
})();

/* ----- E: zarys usuniętych: łuku aorty (przechodzi tu w aortę zstępującą), serca i płuc ----- */
(function(){
  org('E','ph',band([102,128,104,92,116,64,134,54,148,62,152,80],12,11),{z:2});
  org('E','ph',[70,120,110,104,160,108,200,126,214,170,196,228,150,248,100,240,66,212,58,166],{z:2});
  org('E','ph',[110,4,70,10,30,40,8,100,2,180,6,250,60,236,100,200,108,120],{z:2});
  org('E','ph',[160,4,200,10,236,40,254,100,258,180,254,250,200,236,166,200,160,120],{z:2});
})();

/* ----- F: kręgosłup (Th11–L4), odnogi przepony z więzadłem łukowatym pośrodkowym, nerki i nadnercza (zarys – leżą za trzustką i żołądkiem), okrężnica poprzeczna ----- */
(function(){
  [[-28,-2],[2,32],[36,66],[70,97],[104,131],[138,165],[172,199]].forEach(function(q,i){var w=i<3?16:19,t=i<3?24:36;
    cx('F','bone',[118-w,q[0],118+w,q[0],118+w+2,q[0]+6,118+t,q[0]+8,118+t+1,q[0]+14,118+w+2,q[0]+16,118+w,q[1],118-w,q[1],118-w-2,q[0]+16,118-t-1,q[0]+14,118-t,q[0]+8,118-w-2,q[0]+6],{z:-34,D:6,a:.4})});
  cxt('F','mus',[106,-24,104,20,102,70,100,120,98,160],6.5,3,{z:-11,a:.55,e1:'taper'});
  cxt('F','mus',[131,-24,133,20,135,70,136,110],5.5,2.6,{z:-11,a:.55,e1:'taper'});
  cxt('F','mus',[104,62,118,57,132,62],2.2,2.2,{z:-9.5,a:.6});
  var kL=[156,26,184,22,206,40,214,80,208,122,190,148,168,150,158,130,154,100,148,84,154,64,156,44],kR=kL.map(function(v,i){return i%2?v+14:236-v});
  cx('F','kidney',kR,{z:-33,D:12,a:.45});
  org('F','ph',kL,{z:-4.6});org('F','ph',[154,56,156,34,164,20,178,14,184,22,174,30,164,44,160,60],{z:-4.6});
  org('F','ph',kR,{z:-4.6});org('F','ph',[86,40,80,22,70,14,58,18,54,30,64,36,76,44],{z:-4.6});
  cxt('F','gut',[30,196,80,190,130,184,180,180,226,172,262,150],11,10,{z:-31,a:.35,e0:'open',e1:'open'});
})();

/* ----- G: kręgosłup lędźwiowy i kość krzyżowa (zarys), trzustka (zarys za krezką okrężnicy), okrężnica zstępująca, talerze biodrowe ----- */
(function(){
  [[14,46],[54,86],[94,126],[134,166],[174,206]].forEach(function(q){org('G','ph',[112,q[0],154,q[0],158,(q[0]+q[1])/2,154,q[1],112,q[1],108,(q[0]+q[1])/2],{z:-4})});
  org('G','ph',[108,214,158,214,170,240,154,276,134,290,112,276,96,240],{z:-4});
  org('G','ph',[60,30,78,14,100,4,132,6,170,-4,220,-14,262,-22,270,-12,250,0,214,10,178,22,150,30,126,38,98,44,84,58,72,74,60,70,54,52],{z:-4});
  cxt('G','gut',[302,52,306,90,308,140,306,190,300,230,284,262,262,282],10,9,{z:-6.5,a:.45,e0:'open',e1:'open'});
  cx('G','bone',[-4,200,20,190,40,200,46,230,40,262,20,284,-4,284],{z:-9,D:8,a:.35});
  cx('G','bone',[318,186,296,190,280,206,276,240,286,270,318,284],{z:-9,D:8,a:.35});
})();

/* ----- K: talerz biodrowy lewy, krawędź prawego mięśnia lędźwiowego, wyższa część nerki ----- */
(function(){
  cx('K','bone',[96,214,118,186,154,168,206,160,214,256,112,262,100,240],{z:-12,D:10,a:.4});
  cx('K','muscle',[-10,-24,8,-24,14,60,16,140,8,200,-10,200],{z:-10.5,D:5,a:.4});
  cx('K','kidney',[128,-30,168,-34,178,-10,176,10,140,8,128,-10],{z:-9,D:6,a:.5});
})();

/* ----- H (układ autorski: przód po lewej; rysowane w lustrze): L5 i promontorium, m. lędźwiowy wzdłuż t. biodrowej zewnętrznej, więzadło pachwinowe,
   nasieniowód, dźwigacz odbytu (zarys) ----- */
(function(){
  cx('H','bone',[146,-18,196,-24,204,0,198,16,160,20,150,6],{z:-9.5,D:6,a:.45});
  cx('H','muscle',band([170,-14,140,20,104,42,64,66,30,82,-4,92],7,9),{z:-8.9,D:5,a:.38});
  cxt('H','fat',[-4,78,14,92,30,104],2.4,2.4,{z:-6,a:.55});
  cxt('H','ure',[14,90,36,80,62,80,84,92,94,110,92,124],1.3,1.3,{z:.4,a:.6});
  org('H','ph',[44,140,90,128,140,118,164,128,150,148,110,164,64,168],{z:-6});
})();

/* ----- I: kości nadgarstka (8), śródręcza i paliczki; dalsze końce kości przedramienia; troczek zginaczy (zarys) ----- */
(function(){var A={a:.55,e0:'round',e1:'round',sh:0,z:-8.5},B={z:-8.6,D:3,a:.55,hatch:CXH,sh:0};
  ot('I','bone',[110,-22,110,4,112,24],9,11,mg(A,{e0:'open'}));org('I','bone',[100,22,118,20,124,34,120,36,104,32],B);
  ot('I','bone',[54,-22,54,4,54,20],6,6.5,mg(A,{e0:'open'}));org('I','bone',[44,22,58,20,62,28,52,32,46,32],B);
  [[[98,34,112,30,120,38,118,50,108,52,98,44]],[[80,32,96,32,98,44,92,48,80,46]],[[62,36,78,34,80,46,72,50,62,48]],[[48,40,58,38,60,48,52,52,46,48]],
   [[110,52,122,50,126,60,118,66,110,62]],[[98,52,110,52,110,64,100,64]],[[82,48,96,50,98,66,90,70,82,66]],[[62,50,80,48,82,66,70,68,62,62]]].forEach(function(q){org('I','bone',q[0],B)});
  [[118,62,134,96,3.6],[104,64,106,124,3.2],[90,68,86,128,3.3],[72,68,64,126,3],[60,62,44,120,2.8]].forEach(function(q){ot('I','bone',[q[0],q[1],q[2],q[3]],q[4]*.85,q[4],A)});
  [[[136,100,143,122],[144,125,147,137]],[[106,128,107,154],[107,157,107,174],[107,177,107,189]],[[86,132,85,160],[85,163,85,181],[85,184,85,197]],
   [[64,130,63,156],[63,159,62,176],[62,179,62,192]],[[44,124,42,146],[42,149,41,163],[41,166,41,183]]].forEach(function(F){F.forEach(function(q,j){ot('I','bone',q,2.8-j*.45,2.4-j*.45,A)})});
  org('I','ph',[50,36,120,30,124,52,54,58],{z:-1});
})();

/* ----- J: kości stopy od grzbietu (lewo) i od podeszwy (prawo, bladziej): skokowa, piętowa, łódkowata, sześcienna, klinowate, śródstopie, paliczki ----- */
(function(){function S(P){return P.map(function(v,i){return i%2?v:274-v})}
  function bones(X,a){var B={z:-8.6,D:3,a:a,hatch:CXH,sh:0},A={a:a,e0:'round',e1:'round',sh:0,z:-8.5};
    ot('J','bone',X([42,-24,42,-4,40,10]),7,6.5,mg(A,{e0:'open'}));ot('J','bone',X([96,-24,98,0,100,16]),4,4.5,mg(A,{e0:'open'}));
    org('J','bone',X([66,-14,92,-12,106,6,106,30,102,52,88,56,78,40,72,20]),B);
    org('J','bone',X([46,8,74,6,84,16,82,32,70,40,60,44,48,40,42,26]),B);
    org('J','bone',X([36,44,60,42,64,52,58,58,38,58,32,52]),B);
    org('J','bone',X([76,52,98,50,104,60,100,74,80,74,74,62]),B);
    org('J','bone',X([30,60,46,60,46,76,32,78]),B);org('J','bone',X([48,62,58,62,58,76,48,76]),B);org('J','bone',X([60,62,72,62,72,76,60,76]),B);
    [[38,80,38,126,4],[54,80,56,130,2.8],[68,80,72,130,2.6],[82,78,88,128,2.5],[98,76,104,124,2.5]].forEach(function(q){ot('J','bone',X([q[0],q[1],q[2],q[3]]),q[4]*.9,q[4],A)});
    [[[38,130,37,150],[36,154,35,170]],[[57,134,58,149],[58,152,59,161],[59,164,60,170]],[[73,134,75,148],[75,151,76,158],[76,161,77,166]],[[89,132,91,144],[91,147,92,154],[92,157,93,160]],[[105,128,106,138],[106,141,106,147],[106,150,106,152]]].forEach(function(F){
      F.forEach(function(q,j){ot('J','bone',X(q),(j?2:2.6)-(F.length>2?.2:0)+(F===null?0:0)*0,(j?1.7:2.2),A)})})}
  bones(function(P){return P},.5);bones(S,.32);
})();

/* ----- głowa na rycinie całego ciała: naczynia twarzy (wystąpienia dodatkowe; główne na tablicy A) ----- */
v('t-twarzowa','body',.45,[41,224,39,214,33,203,26,192,20,179,16,163,13,147,12,133],1.15,.65,{e:'taper',lab:1,la:.55});
v('t-skroniowa-powierzchowna','body',1,[55,186,62,176,68,164,72,150,74,134,74,118,72,100,67,82,60,66],1.2,.7,{e:'taper',lab:1,la:.45});
R.glowa=[-130,50,150,370];R.glowaW=[-130,-60,680,400];R.kgW=[60,290,1050,1110];R.kg=[90,290,640,1000];R.klatka=[-160,300,170,620];R.brzuch=[-150,540,170,800];R.miednica=[-170,700,180,960];R.kd=[-40,820,240,1790];

/* ===== żyły: tools/app_mapa_zyl_layout.js (wstawione przez asm.sh wewnątrz domknięcia rysunku tętnic) ===== */
var __MTZ=(function(){var o0=-1;return {sys:function(s){if(s==='v'){o0=O.length}else if(o0>=0){for(var i=o0;i<O.length;i++)O[i].sys='v';o0=-1}},F:F,V:V,O:O,R:R}})();
(function(MTL){
/* ===== Mapa żył – rysunek (ręcznie ułożone współrzędne), w tym samym rysunku co tętnice (te same ramki: body, A…K, kończyny).
   Układ jak w app_mapa_tetnic_layout.js: ~1 mm, widok od przodu, lewa strona ciała na +x, y w dół; kończyny w układzie [w, s].
   Drzewo żył wg odpływu: wystąpienie dopływu zaczyna się na pniu żyły, do której uchodzi (początek: t na rodzicu), i biegnie na obwód.
   Żyły towarzyszące – obok tętnic po stronie zgodnej z Bochenkiem; podwójne żyły głębokie przedramienia i goleni jako dwie rury.
   Nowe tablice: L (zatoki opony twardej), M (żyła wrotna), N (sploty żylne kręgowe), P (żyły tylnej strony kończyny dolnej). ===== */
MTL.sys('v');
(function(vA){
/* z żył: silnik kładzie żyłę pół kroku pod tętnicą o tym samym z; +0.5 – podane niżej z są względne wobec z tętnic */
var v=function(id,f,o,P,r0,r1,op){op=op||{};op.z=(op.z||0)+.5;return vA(id,f,o,P,r0,r1,op)};
function r1(x){return Math.round(x*10)/10}
/* przesunięcie łamanej o d w bok (+d: w lewo od kierunku rysowania na ekranie, tj. normalna (dy,-dx)) */
function off(P,d){var o=[],n=P.length/2;for(var i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],L=Math.hypot(dx,dy)||1;o.push(r1(P[2*i]+dy/L*d),r1(P[2*i+1]-dx/L*d))}return o}
/* w układzie kończyny: przesunięcie w (bocznie) */
function lw(P,d){var o=[];for(var i=0;i<P.length;i+=2)o.push(P[i]+d,P[i+1]);return o}
/* żyły parzyste przy tętnicy: dwie rury po obu stronach (druga bez podpisu) */
function pair(id,f,o1,o2,P,d,r0,r1_,o){o=o||{};var a={},b={};for(var k in o){a[k]=o[k];b[k]=o[k]}b.nolab=1;delete b.lab;
  v(id,f,o1,off(P,d),r0,r1_,a);v(id,f,o2,off(P,-d),r0,r1_,b)}
function lpair(id,fr,o1,o2,P,d,r0,r1_,o){o=o||{};var a={},b={};for(var k in o){a[k]=o[k];b[k]=o[k]}b.nolab=1;delete b.lab;
  v(id,'body',o1,fr(lw(P,d)),r0,r1_,a);v(id,'body',o2,fr(lw(P,-d)),r0,r1_,b)}
var T={e:'taper'},TT=function(o){o=o||{};o.e='taper';return o};

/* ================= RYCINA CAŁEGO CIAŁA ================= */
/* ---- żyły główne i przedsionek prawy ---- */
v('z-glowna-gorna','body',null,[-40,388,-40,378,-38,366,-35,350,-32,336],10,10,{e0:'round',e:'open',z:1,la:.35});
v('z-glowna-dolna','body',null,[-36,462,-34,490,-31,520,-28,545,-26,570,-25,590,-23,620,-22,650,-21,680,-20,710,-19,736],10.5,10,{e0:'round',e:'round',z:.25,la:.55});
v('z-glowna-dolna','body',null,[-19.5,726,-19,742,-17,756],10,10,{e0:'open',e:'round',z:-1.2,nolab:1});
/* zatoka wieńcowa i żyły serca (tylna powierzchnia – linią przerywaną) */
v('z-zatoka-wiencowa','body',null,[-30,461.1,-12,459.8,8,458.4,32,455.8,58,450.5,80,442.6],4.2,3.6,{back:1,la:.45});
v('z-wielka-serca','body',1,[88,432,92,417.5,86,404.3,72,392.4,56,385.8,42,382.5],2.2,2,{back:1,nolab:1});
v('z-wielka-serca','body',null,[37,382.5,43,400.4,55,425.4,67,449.2,79,467,86,473.6],2.1,1.2,{e0:'round',e:'taper',z:3.2,la:.45});
v('z-brzezna-lewa','body','.3',[94,425.4,96,442.6,94,459.8],1.2,.8,{e:'taper',z:3.1});
v('z-srodkowa-serca','body',.28,[4,462.4,12,469,36,471.6,62,474.3],1.8,1.1,{back:1,e:'taper'});
v('z-mala-serca','body',.02,[-34,457.1,-41,447.9,-46,436,-48,421.5],1.3,.9,{back:1,e:'taper'});
v('z-tylna-komory-lewej','body',.72,[62,453.2,68,463.7,72,475.6],1.3,.9,{back:1,e:'taper'});
v('z-skosna-przedsionka','body',.48,[28,453.2,24,442.6,20,430.7],.9,.6,{back:1,e:'taper'});
v('z-przednie-serca','body',null,[-49,413.6,-38,416.2,-26,420.8,-12,426.8],1.2,.8,{e0:'round',e:'taper',z:3.4,la:.6});
v('z-przednie-serca','body',null,[-47,438.6,-36,441.3,-22,446.6,-8,451.8],1.1,.7,{e0:'round',e:'taper',z:3.4,nolab:1});
v('z-najmniejsze-serca','body',null,[-46,399,-42,401.7],.7,.6,{e0:'round',e:'round',z:3.4});
/* żyły płucne – do przedsionka lewego (za sercem) */
v('z-plucna-gorna-prawa','body',null,[-6,405.6,-30,403,-55,399.7,-80,397.1],4.2,3.6,{back:1,e:'cut',b1:.5});
v('z-plucna-dolna-prawa','body',null,[-6,420.2,-30,423.5,-55,426.1,-78,428.7],3.6,3.2,{back:1,e:'cut',b1:.5});
v('z-plucna-gorna-lewa','body',null,[24,403,46,399,70,395.1],3.8,3.4,{back:1,e:'cut',b1:.5});
v('z-plucna-dolna-lewa','body',null,[24,417.5,46,420.2,68,422.8],3.4,3,{back:1,e:'cut',b1:.5});

/* ---- żyły ramienno-głowowe, szyja ---- */
v('z-ramienno-glowowa-prawa','body',1,[-36,326,-40,318,-42,311],6.6,6.2,{z:1,la:.5});
v('z-szyjna-wewnetrzna-prawa','body',1,[-43,300,-45,282,-47,264,-48,250],5.6,5.4,{z:.3,e:'cut',b1:-.55,la:.4});
v('z-podobojczykowa-prawa','body',1,[-50,317,-66,321,-86,326,-104,334],5.4,5.2,{z:.5,e:'cut',b1:.5,la:.4});
v('z-ramienno-glowowa-lewa','body',1,[-26,335,-10,333,6,330,20,326,32,320,40,315],6.6,6.2,{z:3,la:.42});
v('z-szyjna-wewnetrzna','body',1,[42,304,46,288,50,270,52,256,53,243],5.6,5.4,{z:.3,e:'round',la:.4});
v('z-szyjna-wewnetrzna','body',null,[53,247,53,231,51,213,47,196],5.4,5,{e0:'open',e:'cut',b1:-.6,z:-.6,nolab:1});
v('z-podobojczykowa','body',1,[48,320,64,326,84,330,102,335,113,341],5.6,5.3,{z:.5,la:.5});
v('z-pachowa','body','c',[120,352,130,368,148,387].concat(arm([-33,46,-29,96])),5.3,4.6,{z:.5,la:.45});
/* dopływy szyjne i piersiowe ż. ramienno-głowowej lewej */
v('z-kregowa','body',.95,[33,312,30,296,28,276,28,256,28,236,29,216,31,198],2.4,2,{z:-1.4,la:.4});
v('z-splot-podpotyliczny','body','c',[35,186,30,178,22,173],1.2,1,{z:-1.4,e:'taper'});
v('z-kregowa--gg-miesniowe','body',.6,[30,250,38,248,46,244],.8,.6,{e:'taper',z:-1.4});
v('z-kregowa--gg-rdzeniowe','body',.45,[26,268,20,269,14,268],.7,.6,{e:'cut',b1:.5,z:-1.4});
v('z-kregowa-przednia','body',.12,[32,302,42,292,46,270,46,248,45,232],.8,.6,{e:'taper',z:-.4});
v('z-szyjna-gleboka','body',.9,[44,316,56,306,68,298,76,284,74,262,70,240],2.1,1.4,{z:-1.2,e:'taper'});
v('z-tarczowa-dolna','body',.55,[12,327,12,314,11,302],1.8,1.6,{z:2.2,e:'open'});
v('z-splot-tarczowy','body','c',[9,294,4,288,-2,286,-8,290],1.2,.9,{z:2.2,e:'taper'});
v('z-tarczowe-najnizsze','body',.4,[1,329,1,314,2,302],1.3,1.1,{z:2.4,e:'taper'});
v('z-piersiowe-wewnetrzne','body',.9,[30,320,33,336,30,352,26,372,24,400,23,424,23,460,24,500,26,532],2.2,1.8,{z:5.2,la:.55});
v('z-piersiowe-wewnetrzne','body',null,[36,424,35,460,36,500,38,532],1.6,1.5,{e0:'round',e:'round',z:5.2,nolab:1});
v('z-nabrzuszne-gorne','body',1,[28,546,31,580,35,620,38,660,40,700],1.5,1.1,{z:5.2,e:'taper',la:.5});
v('z-miesniowo-przeponowe','body','1@1',[44,544,74,562,104,584,124,606],1.2,.9,{z:5.2,e:'taper'});
v('z-miedzyzebrowe-przednie','body','.03@1',[40,429,68,420,98,402,118,392],.9,.6,{z:5.2,e:'taper'});
v('z-miedzyzebrowe-przednie','body','.33@1',[41,462,70,456,100,437,122,422],.9,.6,{z:5.2,e:'taper',nolab:1});
v('z-miedzyzebrowe-przednie','body','.68@1',[43,498,72,493,100,474,124,453],.9,.6,{z:5.2,e:'taper',nolab:1});
v('z-piersiowe-wewn--gg-przeszywajace','body','.15@1',[40,440,42,442],1.0,1.0,{z:5.3,e:'cut',b1:-.85,nosh:1});
v('z-piersiowe-wewn--gg-mostkowe','body',.5,[18,440,12,444,8,448],.6,.5,{z:5.2,e:'taper'});
v('z-osierdziowo-przeponowe','body',.94,[44,330,52,356,58,382,70,410,84,440,94,466,98,488],1.1,.8,{z:5.1});
v('z-miedzyzebrowa-gorna-lewa','body',.66,[18,330,26,344,32,360,34,376],1.5,1.3,{z:3.1,e:'cut',b1:.6});
v('z-grasicze','body',.47,[8,336,8,350],.7,.6,{z:3,e:'taper'});
v('z-rg--osierdziowe','body',.4,[-1,337,-2,352],.7,.6,{z:3,e:'taper'});
v('z-rg--srodpiersiowe','body',.29,[-9,338,-12,350],.7,.6,{z:3,e:'taper'});
v('z-tchawicze','body',.5,[4,327,3,318],.6,.5,{z:2.5,e:'taper'});
v('z-rg--oskrzelowe','body',.36,[-4,336,-6,346],.6,.5,{back:1,e:'taper'});
v('z-rg--przelykowe','body',.45,[3,336,4,348],.6,.5,{back:1,e:'taper'});
/* ż. szyjna zewnętrzna i przednia (podskórnie) */
v('z-szyjna-zewnetrzna','body',.44,[80,326,78,310,72,288,66,262,60,236,56,214,54,202],2.6,2.1,{z:4,la:.4});
v('z-nadlopatkowa','body',.05,[86,314,100,304,122,311,138,321,147,335],1.5,1.2,{z:.4,e:'cut',b1:.5,gh:[.72,1]});
v('z-poprzeczne-szyi','body',.24,[84,298,100,292,120,295,136,302],1.4,1.1,{z:.4,e:'taper'});
v('z-szyjna-przednia','body',.03,[72,322,54,316,32,310,18,302,13,290,11,270,11,250,12,232],1.8,1.4,{z:4.2,e:'taper',la:.7});
v('z-luk-zylny-szyi','body',.38,[10,299,0,300,-10,299,-17,301],1.4,1.3,{z:4.2,e:'cut',b1:.5});
/* twarz na rycinie ciała */
v('z-twarzowa','body','.38@1',[47,222,42,214,38,204,33,192,28,176,24,158,20,140,17,124,16,113],2,1.4,{z:-.2,la:.45});
v('z-katowa','body','c',[15,106,14,98],1.2,1.1,{z:-.2});
v('z-nadbloczkowa','body',1,[13,92,11,76,10,58,10,40],.9,.6,{e:'taper'});
v('z-nadoczodolowa','body',1,[17,93,26,88,38,84,50,82],.9,.6,{e:'taper'});
v('z-zazuchwowa','body',.08,[47,216,52,208,56,198,59,188,62,178],1.8,1.6,{z:-.3});
v('z-skroniowe-powierzchowne','body',1,[66,166,70,152,76,136,77,118,75,100,70,82,63,66],1.4,.8,{z:-.3,e:'taper',la:.5});

/* ---- kończyna górna (lewa) ---- */
v('z-ramienne','body','c',arm([-20,120,-20,200,-16,280,-9,330,-4,352]),2.2,2,{z:-.3,la:.3});
v('z-ramienne','body',1,arm([-12,118,-12,200,-8,280,-1,330,4,352]),2.2,2,{z:-.3,nolab:1});
v('z-gleboka-ramienia','body','.12@1',arm([-9,140,3,168,15,204,23,244]),1.4,1.1,{z:-.6,gh:[.15,.7],e:'taper'});
v('z-poboczne-lokciowe','body',.45,arm([-26,218,-35,258,-37,298,-35,324]),.9,.7,{z:-.6,e:'taper'});
v('z-promieniowe','body','1@1',arm([3,364,9.8,404,14.8,462,18.8,520,20.6,556,21.6,575]),1.3,1.2,{z:-.3,la:.5,e:'cut',b1:.3});
v('z-promieniowe','body','1@1',arm([9,364,16.2,404,21.2,462,25.2,520,27.2,556,28.2,575]),1.3,1.2,{z:-.3,nolab:1,e:'cut',b1:.3});
v('z-lokciowe','body',1,arm([-9.4,364,-19.4,404,-25.4,462,-27.4,520,-27.4,556,-27.4,575]),1.3,1.2,{z:-.3,la:.5,e:'cut',b1:.3});
v('z-lokciowe','body',1,arm([-2.6,364,-12.6,404,-18.6,462,-20.6,520,-20.6,556,-20.6,575]),1.3,1.2,{z:-.3,nolab:1,e:'cut',b1:.3});
v('z-miedzykostne','body','.12@1',arm([-1,398,5,422,5,470,6,530]),.9,.7,{z:-1,e:'taper'});
/* powierzchowne */
v('z-odpromieniowa','body',.08,[136,364,146,352,160,350,172,358].concat(arm([24,40,24,80,22,140,20,200,21,260,23,320,25,372,29,420,30,480,28,530,25,566])),2.6,2.1,{z:4,la:.25});
v('z-piersiowo-barkowa','body',.06,[146,344,156,334,168,328],1,.8,{z:4,e:'taper'});
v('z-odpromieniowa-dodatkowa','body',.74,arm([31,392,35,440,36,500,33,544]),1.3,1,{z:4,e:'taper'});
v('z-posrodkowa-odpromieniowa','body',.69,arm([22,376,14,382,8,388]),1.2,1.1,{z:4.4,e:'open'});
v('z-posrodkowa-odlokciowa','body',.47,arm([-30,370,-20,378,-10,390]),1.2,1.1,{z:4.4,e:'open'});
v('z-odpromieniowa-kciuka','body','c',arm([30,590,40,616,46,644]),1.4,1,{z:4,e:'taper'});
v('z-luk-grzbietowy-srodrecza','body',.985,arm([22,598,8,612,-8,614,-22,604]),1.4,1.2,{back:1});
[[12,0],[0,1],[-12,1]].forEach(function(q,i){v('z-grzbietowe-srodrecza','body',[.3,.55,.8][i],arm([q[0],620,q[0]+1,660,q[0]+1,690]),.9,.7,{back:1,e:'taper',nolab:q[1]})});
v('z-miedzyglowowe-reki','body',1,arm([13,698,14,712]),.6,.5,{back:1,e:'taper'});
v('z-odlokciowa','body','.4',arm([-24,200,-28,230,-31,270,-33,320,-34,350,-35,400,-34,460,-32,520,-30,560]),2.8,2.2,{z:4,la:.55});
v('z-odlokciowa-palca-malego','body','c',arm([-28,592,-25,640,-18,700]),1.4,1,{z:4,e:'taper'});
v('z-odlokciowa-tylna-przedramienia','body',.55,arm([-37,394,-40,450,-40,520]),1.3,1,{back:1,e:'taper'});
v('z-posrodkowa-lokcia','body',.385,arm([-30,342,-18,350,-4,358,10,366,22,374]),2.4,2.3,{z:4.6,e:'round',la:.5});
v('z-posrodkowa-przedramienia','body',.6,arm([2,362,3,400,5,460,6,520,6,556]),1.5,1.1,{z:4.3,e:'taper',la:.6});
v('z-posrodkowa-gleboka-lokcia','body',.45,arm([-11,357,-9,352]),1.1,1.1,{z:4.5,e:'cut',b1:-.8,nosh:1});
/* klatka: ż. piersiowa boczna i żż. piersiowo-nabrzuszne */
v('z-piersiowa-boczna','body',.5,[162,398,156,422,152,452,150,484],1.5,1.3,{z:.3});
v('z-piersiowo-nabrzuszne','body',1,[149,494,140,540,128,600,116,660,112,720,108,780,100,830,92,866],1.3,1,{z:4,la:.4});
v('z-zebrowo-pachowe','body',.08,[136,524,118,520,104,516],.8,.6,{z:3.9,e:'taper'});
v('z-zebrowo-pachowe','body',.18,[128,574,112,568,98,564],.8,.6,{z:3.9,e:'taper',nolab:1});
v('z-splot-otoczki','body',.3,[146,420,124,424,104,422,94,416,86,420,88,430,98,432,104,424],.8,.7,{z:4,e:'round'});

/* ---- żyły nieparzyste (tylna ściana, za sercem i aortą) ---- */
v('z-nieparzysta','body',.45,[-34,362,-26,374,-19,392,-16,420,-15,460,-15,500,-15,540,-15,580,-15,602],3.4,2.6,{back:1,la:.75});
v('z-ledzwiowa-wstepujaca-prawa','body','c',[-18,622,-25,650,-28,700,-29,740,-32,772],1.8,1.6,{back:1,la:.4});
v('z-nieparzysta-krotka','body',.5,[-14,494,-2,498,12,503,14,530,14,560,15,600],2.4,2,{back:1,la:.75});
v('z-ledzwiowa-wstepujaca-lewa','body','c',[18,622,25,650,28,700,29,740,31,772],1.7,1.5,{back:1,nolab:1});
v('z-nieparzysta-krotka-dodatkowa','body',.3,[13,490,13,462,13,432,13,402,14,374],1.8,1.4,{back:1,e:'taper'});
v('z-podzebrowa','body',.99,[-17,596,-40,600,-70,610,-100,618],1.1,.9,{back:1,e:'taper'});
v('z-podzebrowa-lewa','body',.99,[17,596,40,600,70,610,100,618],1.1,.9,{back:1,e:'taper'});

/* ---- jama brzuszna: dopływy ż. głównej dolnej ---- */
v('z-watrobowe','body',.1,[-40,492,-60,498,-84,508,-104,522],2.8,2,{z:.3,e:'taper',la:.6});
v('z-watrobowe','body',.09,[-24,490,-4,496,14,502,26,510],2.4,1.8,{z:.3,e:'taper',nolab:1});
v('z-przeponowe-dolne','body',.05,[-42,476,-58,472,-78,474,-96,484],1.3,1,{z:.3,e:'taper'});
v('z-przeponowe-dolne','body',.06,[-22,480,-2,492,26,496,56,490,84,496],1.2,.9,{z:.6,e:'taper',nolab:1});
v('z-nadnerczowa-prawa','body',.452,[-32,580,-42,586,-50,592],1.1,.9,{z:.3,e:'taper'});
v('z-nerkowa-prawa','body',.703,[-30,646,-40,650,-50,655],3.9,3.6,{z:.3,e:'cut',b1:-.45});
v('z-nerkowa-lewa','body',.695,[-12,644,2,646,20,644,36,640,50,640],4.2,3.9,{z:.5,e:'cut',b1:-.45,la:.45});
v('z-nadnerczowa-lewa','body',.85,[44,634,48,618,52,600],1.1,.9,{z:.5,e:'taper'});
v('z-jadrowa-lewa','body',.75,[40,646,42,662,45,700,49,742,57,792,71,840,84,866],1.2,1,{z:.4,e:'taper',la:.5});
v('z-jadrowa-prawa','body',.757,[-30,664,-34,680,-39,704,-45,744,-51,794,-65,842,-79,868],1.2,1,{z:.45,la:.5});
v('z-splot-wiciowaty','body','c',[-83,880,-80,890,-85,898,-81,906],1.1,.9,{z:.45,e:'taper'});
[[0,0],[1,1],[2,1],[3,1]].forEach(function(q){var i=q[0],y=616+i*34,t=[.554,.687,.82,.953][i];
  v('z-ledzwiowe','body',t,[-31,y,-40,y-1,-48,y+1],1.1,1,{z:.3,e:'cut',b1:.6,nolab:q[1]});
  v('z-ledzwiowe','body',t,[-12,y+2,6,y,24,y+2,36,y+6],1.1,1,{z:-1.5,e:'cut',b1:.6,nolab:1})});
/* żż. biodrowe */
v('z-biodrowa-wspolna','body','1@1',[-8,760,8,770,24,782,40,794,54,802],6.4,6,{z:-1,la:.55});
v('z-biodrowa-wspolna-prawa','body','1@1',[-24,762,-31,774,-40,786,-46,798],6.4,6.1,{z:-1,e:'cut',b1:.5,la:.5});
v('z-krzyzowa-posrodkowa','body',.08,[-2,764,-4,800,-5,836,-6,866],1.3,1,{z:-2.5,e:'taper'});
v('z-splot-krzyzowy','body',.7,[-10,832,-18,846,-12,858,-20,870],.8,.7,{z:-2.5,e:'taper'});
v('z-biodrowa-wewnetrzna','body',1,[53,810,49,824,45,838],4.6,4.4,{z:-1.5,e:'cut',b1:.6});
v('z-maciczne','body',1,[40,842,33,854,27,866],1.6,1.3,{z:-1});
v('z-splot-maciczny','body','c',[23,872,28,882,22,892,27,902],1.1,1,{z:-1});
v('z-splot-pochwowy','body','c',[22,910,26,918,20,926],1,.8,{z:-1,e:'taper'});
v('z-biodrowa-zewnetrzna','body','c',[60,814,65,830,71,850,76,870],5.2,5.1,{z:-.4,la:.5});
v('z-nabrzuszna-dolna','body',.82,[71,858,63,846,55,820,49,786,45,750,42,722,40,706],1.5,1.1,{z:4,e:'taper',la:.45});
v('z-dzwigacza-jadra','body',.02,[74,870,77,882,80,894],.8,.7,{z:4,e:'taper'});
v('z-okalajaca-biodro-gleboka','body',.92,[84,860,100,852,120,838,140,812,153,786,159,766],1.3,1,{z:.3,e:'taper'});

/* ---- kończyna dolna (lewa) ---- */
v('z-udowa','body','c',leg([-15,24,-15,70,-15,140,-16,220,-10,290,-6,330]),5.2,4.6,{z:-.5,la:.35});
v('z-podkolanowa','body','c',leg([-5,350,-2,400,-2,450,-9,494]),4.4,4.1,{z:-.5,la:.35});
lpair('z-piszczelowe-przednie',leg,1,1,[5,502,12,522,17,560,16,630,12,710,8,790,6,812],3.3,1.4,1.3,{z:-.3,la:.55});
v('z-grzbietowe-stopy','body','c',leg([9.3,840,8.3,866,5.3,888]),1.2,1.1,{z:-.3,e:'cut',b1:-.4});
v('z-grzbietowe-stopy','body','1@1',leg([2.7,840,1.7,866,-1.3,888]),1.2,1.1,{z:-.3,e:'cut',b1:-.4,nolab:1});
lpair('z-piszczelowe-tylne',leg,1,1,[-10,500,-8,530,-14,590,-20,670,-24,740,-26,790,-24,822,-18,840],3.8,1.8,1.6,{z:-.3,la:.6});
v('z-strzalkowe','body',.08,leg([-6,552,9,600,21,670,24,750,24,800]),1.2,1,{z:-1.2,la:.5,e:'taper'});
v('z-strzalkowe','body','.08@1',leg([-1,552,15,600,27,670,30,750,30,800]),1.2,1,{z:-1.2,nolab:1,e:'taper'});
[[.3,600],[.52,690],[.7,760]].forEach(function(q,i){v('z-przeszywajace-goleni','body',q[0],leg([-26,q[1],-34,q[1]-2,-42,q[1]-4]),.9,.8,{z:-.2,e:'cut',b1:.5,nolab:i>0})});
/* dopływy ż. udowej */
v('z-gleboka-uda','body',.12,leg([7,80,17,112,21,162,19,220,15,258]),3.4,2.4,{z:-1,la:.6});
[.42,.62,.82].forEach(function(t,i){v('z-przeszywajace-uda','body',t,leg([27,152+i*40,35,157+i*40,39,163+i*40]),1.1,1,{z:-1,e:'cut',b1:.6,nolab:i>0})});
v('z-okalajace-udo-boczne','body',.12,leg([32,84,50,90,64,102,70,120]),1.4,1.1,{z:-1,e:'taper'});
v('z-okalajace-udo-przysrodkowe','body',.08,leg([-4,88,-16,94,-22,102]),1.4,1.3,{z:-1,e:'cut',b1:.6});
v('z-nabrzuszna-powierzchowna','body',.04,[80,882,74,870,66,852,58,822,52,790,48,756],1,.7,{z:3.2,e:'taper'});
v('z-okalajaca-biodro-powierzchowna','body',.03,[86,883,104,876,126,862,148,844,160,832],1,.7,{z:3.4,e:'taper'});
v('z-sromowe-zewnetrzne','body',.1,[72,900,56,908,40,916,30,920],1,.8,{z:3,e:'taper'});
v('z-grzbietowe-powierzchowne-pracia','body',1,[24,924,14,930,6,934],.7,.6,{z:3,e:'taper'});
v('z-odpiszczelowa','body',.04,leg([-22,44,-30,52,-36,68,-40,100,-44,150,-48,200,-52,260,-54,320,-54,380,-54,420,-51,470,-47,530,-43,600,-38,680,-32,750,-25,800,-20,814]),2.8,2.2,{z:2,la:.35});
v('z-odpiszczelowa-dodatkowa','body',.07,leg([-42,110,-52,140,-60,180,-63,230]),1.4,1,{z:1.9,e:'taper'});
v('z-brzezna-przysrodkowa','body','c',leg([-20,834,-26,860,-32,884]),1.8,1.5,{z:2});
v('z-luk-grzbietowy-stopy','body',1,leg([-30,894,-12,902,8,904,26,898]),1.4,1.2,{z:1.8});
/* dopływy ż. podkolanowej */
v('z-kolana','body',.4,leg([0,394,12,394,24,404,28,416]),.9,.7,{z:-.6,e:'taper'});
v('z-kolana','body',.42,leg([-4,394,-24,396,-36,404,-42,414]),.9,.7,{z:-.6,e:'taper',nolab:1});
v('z-kolana','body',.85,leg([-8,474,-26,482,-36,494]),.9,.7,{z:-.6,e:'taper',nolab:1});
v('z-lydkowe','body',.68,leg([-14,452,-27,480,-31,516]),1.2,1,{z:-.6,e:'taper'});
v('z-lydkowe','body',.7,leg([8,452,15,484,17,520]),1.2,1,{z:-.6,e:'taper',nolab:1});
v('z-odstrzalkowa','body',.3,leg([-2,430,-4,452,-4,500,1,560,6,620,12,690,20,760,28,800,33,818]),2,1.6,{back:1,la:.45});
v('z-brzezna-boczna','body',1,leg([36,836,40,862,42,884]),1.5,1.2,{z:2});
v('z-udowo-podkolanowa','body',.02,leg([-10,416,-12,360,-8,290,-2,220,2,160]),1.2,.9,{back:1,e:'taper'});
v('z-siec-pietowa','body',.97,leg([30,824,22,834,16,842]),.8,.6,{back:1,e:'taper'});

/* ================= TABLICE ================= */
plate('L',1320,-56,1.7,262,232,'z-zatoki',['body',0,36,26]);
plate('M',1320,470,1.45,300,342,'z-wrotna',['body',-40,594,14]);
plate('N',1320,1080,2.5,150,128,'z-sploty-kregowe-wewnetrzne',['E',130,150,15]);
plate('P',1320,1530,1.25,210,330,'z-odstrzalkowa',['body'].concat(leg([0,600]),[60]));

/* ----- L: zatoki opony twardej – czaszka od strony lewej (twarz w lewo), opona twarda prześwieca ----- */
org('L','bone',[40,94,30,70,36,46,56,24,88,8,126,2,166,6,200,20,228,44,246,76,252,110,248,140,240,166,226,190,212,206,196,212,176,214,160,206,150,196,134,186,118,178,100,170,84,160,66,148,50,132,42,116],{D:22,a:.42,z:-9});
org('L','hole',[50,96,46,72,56,46,80,26,112,14,150,12,186,22,214,42,232,70,240,104,236,136,226,160,210,180,194,192,176,194,162,188,148,178,132,168,116,162,98,158,82,150,66,138,56,118],{D:10,a:.35,z:-8.8});
org('L','ph',[46,94,58,58,84,34,120,22,160,22,196,36,224,64,236,104,238,142,230,146,212,128,196,114,176,98,150,84,118,80,90,86,66,94],{});
org('L','ph',[176,100,196,114,212,128,232,146,236,152,214,160,196,158,180,150,170,128],{});
ot('L','bone',[86,150,104,152,124,156,140,162],2.6,2.2,{z:-8,a:.5,e0:'round',e1:'round'});
org('L','hole',[22,108,30,100,40,102,44,116,38,128,28,128,20,120],{D:6,a:.6,z:-8.5});
v('z-szyjna-wewnetrzna','L',null,[178,238,176,222,174,206,172,198],5,5.6,{e0:'cut',b0:.5,e:'round',lab:1,la:.4});
v('z-zatoka-esowata','L','c',[176,188,186,180,190,170,192,160,197,155],3.6,3.4,{la:.5});
v('z-zatoka-poprzeczna','L','c',[206,154,220,152,234,151],3.6,3.4,{la:.5});
v('z-splyw-zatok','L','c',[240,151,243,151],4,4,{e:'round',la:.5});
v('z-zatoka-strzalkowa-gorna','L',1,[244,141,244,112,236,76,214,44,180,22,140,12,100,14,70,28,52,50,44,74,42,92],3.6,1.6,{la:.45});
v('z-gorne-zyly-mozgu','L',.2,[232,62,224,74,212,82,200,86],1.2,.7,{e:'taper',la:.6});
v('z-gorne-zyly-mozgu','L',.36,[190,28,186,44,180,56,170,64],1.2,.7,{e:'taper',nolab:1});
v('z-gorne-zyly-mozgu','L',.52,[142,14,140,32,134,46,126,56],1.1,.7,{e:'taper',nolab:1});
v('z-gorne-zyly-mozgu','L',.68,[96,16,98,34,98,48,96,60],1,.6,{e:'taper',nolab:1});
v('z-wypustowa-ciemieniowa','L',.4,[176,20,178,12,181,4],.9,.8,{e:'cut',b1:.5});
v('z-czolowa-srodkoscia','L',.9,[46,62,40,56,38,48,42,40],.8,.6,{e:'taper',z:-7});
v('z-zatoka-prosta','L',.4,[236,147,220,134,204,120,190,108,182,102],2.4,2,{la:.5});
v('z-wielka-mozgu','L',1,[178,100,170,103,163,108,158,114],1.8,1.4,{e:'taper',la:.6});
v('z-zatoka-strzalkowa-dolna','L',1,[178,96,164,86,146,80,124,80,104,84,90,90],1.2,.7,{e:'taper',la:.5});
v('z-gorne-mozdzku','L',.45,[212,128,206,138,198,146],.9,.6,{e:'taper'});
v('z-wypustowa-potyliczna','L',.6,[246,155,254,159,260,161],.9,.8,{e:'cut',b1:.5});
v('z-potyliczna-srodkoscia','L',.75,[226,147,232,134,240,124],.8,.6,{e:'taper',z:-7});
v('z-skroniowa-tylna-srodkoscia','L',.12,[208,150,210,134,206,116],.8,.6,{e:'taper',z:-7});
v('z-zatoka-skalista-gorna','L',.92,[190,158,170,156,150,153,130,151],1.4,1.3,{e:'open',la:.5});
v('z-wypustowa-sutkowa','L',.7,[198,170,206,176,212,182],.9,.8,{e:'cut',b1:.5});
v('z-wypustowa-klykciowa','L',.08,[182,190,188,200,192,212],.8,.7,{e:'cut',b1:.5});
v('z-zatoka-potyliczna','L',.97,[180,200,196,206,212,202,224,188,232,168,238,156],1.4,1.2,{e:'open',la:.4});
v('z-zatoka-skalista-dolna','L',.93,[168,200,152,188,136,174,124,164],1.8,1.6,{la:.4});
v('z-zatoka-jamista','L',1,[120,160,110,156,98,153,88,152],3.4,3.2,{la:.5});
v('z-zatoki-miedzyjamiste','L',.4,[106,158,104,164,100,166],.9,.8,{e:'cut',b1:-.6});
v('z-zatoka-klinowo-ciemieniowa','L',1,[84,148,76,138,72,122,74,104],1.3,1,{la:.5});
v('z-srodkowa-powierzchowna-mozgu','L',.55,[72,114,90,108,110,104,132,106],1,.7,{e:'taper'});
v('z-skroniowa-przednia-srodkoscia','L',.95,[72,98,66,88,62,76],.8,.6,{e:'taper',z:-7});
v('z-oczna-gorna','L',.98,[84,150,70,140,54,130,40,122,30,116],1.4,1.1,{la:.5});
v('z-nosowo-czolowa','L',1,[26,112,22,104,20,96],.9,.8,{e:'taper'});
v('z-sitowe','L',.4,[60,134,58,122,56,112],.6,.5,{e:'taper'});
v('z-lzowa','L',.7,[42,120,40,110,44,102],.6,.5,{e:'taper'});
v('z-oczna--gg-miesniowe','L',.55,[54,128,50,136,46,142],.5,.45,{e:'taper'});
v('z-oczna-dolna','L',.97,[86,154,70,155,52,152,36,146],1.1,.9,{e:'taper',la:.5});
v('z-srodkowa-siatkowki','L',.9,[90,150,78,146,66,144],.6,.5,{e:'taper'});
v('z-splot-otworu-owalnego','L',.3,[112,158,114,168,116,180],.9,.8,{e:'cut',b1:.5});
v('z-splot-t-szyjnej','L',.05,[122,162,128,174,134,186],.9,.8,{e:'cut',b1:.5});
v('z-splot-podstawny','L',.75,[132,170,142,182,150,196,154,208],1.2,1,{e:'cut',b1:.5,la:.5});
v('z-blednika','L',.35,[150,186,156,178,162,170],.8,.6,{e:'taper'});
v('z-kanalika-slimaka','L',.97,[170,198,162,194,156,192],.7,.6,{e:'taper'});
v('z-splot-kanalu-podjezykowego','L',.88,[176,204,186,214,192,222],.9,.8,{e:'cut',b1:.5});

/* ----- M: żyła wrotna – schemat korzeni, pnia i zespoleń z żż. głównymi (widok od przodu, wątroba uniesiona) ----- */
org('M','liver',[0,30,30,8,80,0,140,4,186,18,196,40,176,62,150,74,120,82,90,84,60,80,30,70,8,56],{D:18,a:.85,z:-9,grooves:[[[120,30,124,50,122,74],3,2]]});
org('M','organ',[86,72,100,68,106,80,100,96,90,100,82,90],{D:5,fill:'VEN2',z:-8});
ot('M','gut',[206,-4,205,20,202,38],5,5.5,{e0:'open',e1:'open',z:-8});
org('M','gut',[196,34,214,22,240,22,262,38,268,64,262,96,246,122,220,136,190,136,166,128,148,118,142,108,156,104,176,96,192,78,198,56],{D:16,a:.85,z:-8.5});
org('M','spleen',[272,62,290,74,296,100,290,126,278,134,272,116,276,92],{D:8,z:-8.4});
org('M','fat',[110,150,140,146,180,142,220,136,256,124,270,128,262,140,226,150,186,158,146,162,116,164],{D:6,a:.85,z:-8.2});
ot('M','gut',[140,112,124,112,108,118,100,134,102,156,112,170,130,174],6,6,{e0:'cut',b0:.5,e1:'open',z:-8.3});
ot('M','gut',[52,300,46,270,40,240,40,206,46,180,56,170],8,7,{e0:'cut',b0:.5,e1:'cut',b1:.5,z:-8.6});
ot('M','gut',[284,150,286,190,284,230,270,262,244,282,212,292,188,304,176,322],7,6,{e0:'cut',b0:.5,e1:'open',z:-8.6});
ot('M','gut',[176,322,174,334],7,7,{e0:'open',e1:'round',z:-8.5});
org('M','hole',[134,240,142,236,148,242,142,250,134,248],{D:3,z:-7});
ot('M','ven',[118,334,118,250,117,170,116,90,116,40,118,10],6,7,{e0:'cut',b0:.5,e1:'open',z:-9.2});
v('z-wrotna','M',null,[120,78,128,98,138,122,148,146],3.8,3.6,{e0:'round',lab:1,la:.4,z:-6});
v('z-wrotna--g-prawa','M',0,[110,72,92,62,66,52,44,46],2.4,1.6,{e:'taper',z:-7,la:.6});
v('z-wrotna--g-lewa','M',0,[126,70,144,58,164,50,178,44],2.2,1.5,{e:'taper',z:-7,la:.6});
v('z-przypepkowe','M',.4,[150,56,154,84,156,120,154,160,150,200,144,232,141,240],1,.8,{z:-4,e:'taper',la:.7});
v('z-nabrzuszne-gorne','M',null,[166,176,160,206,150,238],1,.9,{e0:'cut',b0:.5,z:-4,e:'round',lab:1,la:.4});
v('z-nabrzuszna-powierzchowna','M',null,[150,300,146,274,143,252],1,.8,{e0:'cut',b0:.5,z:-4,e:'taper',lab:1,la:.4});
v('z-pecherzykowa','M',.06,[116,84,104,88,96,92],.8,.6,{z:-6,e:'taper'});
v('z-zoladkowa-prawa','M',.28,[128,104,140,110,156,110,172,104,182,96],1,.8,{z:-6,e:'taper',la:.6});
v('z-przedodzwiernikowa','M',.32,[130,106,136,114,140,124],.7,.6,{z:-5.8,e:'taper'});
v('z-zoladkowa-lewa','M',.86,[146,140,160,120,176,100,188,80,196,60,200,44],1.4,1,{z:-6,la:.55});
v('z-przelykowe','M',null,[210,-6,208,12,204,32],1,.8,{e0:'cut',b0:.5,e:'round',z:-6,lab:1,la:.3});
v('z-tdg-tylna','M',.7,[138,130,126,136,114,144],.8,.6,{z:-6.5,e:'taper'});
v('z-sledzionowa','M',1,[156,147,184,145,212,140,240,130,266,112,276,98],3.2,2.6,{z:-6,la:.45});
v('z-zoladkowe-krotkie','M',.94,[262,100,258,82,252,62],.8,.6,{z:-6,e:'taper'});
v('z-zoladkowo-sieciowa-lewa','M',.9,[264,124,256,138,240,146,220,150],1,.8,{z:-6,e:'taper'});
v('z-sl--trzustkowe','M',.55,[226,140,228,152],.7,.6,{z:-6,e:'taper'});
v('z-krezkowa-dolna','M',.25,[180,150,190,180,204,212,216,240,214,262,200,280,186,296],2,1.7,{z:-6,la:.4});
v('z-okreznicza-lewa','M',.3,[200,198,232,192,262,180,282,172],1.2,.9,{z:-6,e:'taper'});
v('z-esicze','M',.6,[214,248,236,262,250,270],1,.8,{z:-6,e:'taper'});
v('z-esicze','M',.76,[208,266,226,280,238,286],1,.8,{z:-6,e:'taper',nolab:1});
v('z-odbytnicza-gorna','M','c',[180,306,176,318,174,330],1.4,1.2,{z:-6,e:'taper'});
v('z-odbytnicze-srodkowe','M',null,[150,318,160,324,170,330],1,.9,{e0:'cut',b0:.5,z:-6,e:'taper',lab:1,la:.3});
v('z-odbytnicze-dolne','M',null,[198,336,190,334,180,334],1,.9,{e0:'cut',b0:.5,z:-6,e:'taper',lab:1,la:.3});
v('z-krezkowa-gorna','M',1,[146,154,142,180,132,210,116,238,96,262,76,280],3,2.2,{z:-6,la:.5});
v('z-zoladkowo-sieciowa-prawa','M',.04,[150,152,166,138,186,134,206,132],1.2,.9,{z:-5.8,e:'taper'});
v('z-tdg-przednia','M',.2,[164,140,156,156,146,166],.7,.6,{z:-5.8,e:'taper'});
v('z-trzustkowo-dwunastnicza-dolna','M',.16,[142,166,128,174,118,178],.9,.7,{z:-6,e:'taper'});
v('z-km-g--trzustkowe','M',.08,[148,160,160,164],.6,.5,{z:-6,e:'taper'});
v('z-okreznicza-srodkowa','M',.1,[144,166,120,160,96,160,72,166],1.2,.9,{z:-6,e:'taper'});
v('z-okreznicza-prawa','M',.4,[134,208,104,200,74,196,54,196],1.2,.9,{z:-6,e:'taper'});
v('z-kretniczo-okreznicza','M',.82,[90,268,76,268,62,264,52,256],1.4,1.1,{z:-6,la:.4});
v('z-wyrostka-robaczkowego','M',1,[48,258,48,276,44,294],.8,.6,{z:-6,e:'taper'});
[[.35,1],[.5,0],[.66,0]].forEach(function(q,i){var a=along([146,154,142,180,132,210,116,238,96,262,76,280],q[0]);
  v('z-jelita-czczego-i-kretego','M',q[0],[r1(a[0]+14),r1(a[1]+6),r1(a[0]+36),r1(a[1]+16),r1(a[0]+56),r1(a[1]+30)],1.1,.8,{z:-6,e:'taper',nolab:!q[1],lab:q[1]})});
v('z-glowna-dolna','M',null,[118,8,117,40,116,90,117,170,118,250,118,334],7.2,7,{e0:'cut',b0:.5,e:'cut',b1:.5,z:-8.9,lab:1,la:.85});
v('z-watrobowe','M',.02,[110,22,96,30,80,34],2.4,1.6,{z:-8.8,e:'taper'});
v('z-watrobowe','M',.03,[126,20,140,26,154,30],2.2,1.5,{z:-8.8,e:'taper',nolab:1});

/* ----- N: sploty żylne kręgowe – przekrój poziomy przez kręg piersiowy (widok od dołu (jak w TK); przód u góry, strona prawa po lewej) ----- */
org('N','bone',[44,22,56,10,74,8,92,12,102,26,102,44,94,56,80,60,60,60,46,56,38,44,38,30],{D:9,a:.75,z:-9});
org('N','bone',[50,62,62,66,78,66,90,62,100,72,120,74,132,78,128,86,108,86,96,90,88,100,78,118,66,118,58,100,50,90,38,86,18,86,12,78,24,74,40,72],{D:6,a:.7,z:-9});
org('N','hole',[58,70,70,68,82,70,86,80,82,90,70,94,58,90,54,80],{D:4,z:-8.8});
org('N','organ',[64,76,70,74,76,76,78,82,74,86,66,86,62,82],{D:3,fill:'BRN',z:-8.5});
org('N','muscle',[96,92,118,90,140,96,140,118,116,124,90,122],{D:5,a:.55,z:-8.9});org('N','muscle',[44,92,22,90,0,96,0,118,24,124,50,122],{D:5,a:.55,z:-8.9});
v('z-nieparzysta','N',null,[32,24,30,30,32,36],3.6,3.6,{e0:'cut',b0:-.8,e:'cut',b1:-.8,lab:1,nosh:1});
v('z-miedzyzebrowe-tylne','N',.5,[26,32,14,46,4,58],1.6,1.4,{e:'cut',b1:.5,la:.6});
v('z-miedzyzebrowe-tylne--gg-grzbietowe','N',.5,[18,44,22,62,24,84,30,104],1.2,.9,{e:'taper',la:.5});
v('z-gg-rdzeniowe','N',.45,[26,74,38,76],1,.9,{la:.5});
v('z-miedzykregowe','N','c',[46,76,54,78],1,.9,{la:.5});
v('z-sploty-kregowe-wewnetrzne','N',1,[58,72,62,66,70,64,78,66,82,72,88,78,90,86,84,96,70,98,56,96,50,86,54,78],1,1,{e:'round',la:.2});
v('z-trzonow-kregow','N','.3',[64,60,66,50,70,40],.9,.7,{e:'taper'});
v('z-trzonow-kregow','N','.38',[76,60,74,50,70,40],.9,.7,{e:'taper',nolab:1});
v('z-rdzeniowe','N','.72',[64,90,66,84,68,80],.6,.5,{e:'taper'});
v('z-sploty-kregowe-zewnetrzne','N','.5@0',[46,80,40,66,40,40,48,16,70,4,92,8,104,22,106,44,98,62],.9,.8,{e:'taper',la:.7});
v('z-sploty-kregowe-zewnetrzne','N','.7@0',[50,84,58,104,64,124],.8,.7,{e:'taper',nolab:1});

/* ----- P: żyły tylnej strony lewej kończyny dolnej (widok od tyłu: strona boczna po prawej) ----- */
(function(){var Lx=function(P){var o=[];for(var i=0;i<P.length;i+=2)o.push(r1(105+P[i]),r1(P[i+1]*.34+8));return o};
  org('P','skin',[30,0,180,0,182,40,178,100,172,160,170,200,166,250,158,290,150,322,60,322,52,290,46,250,40,200,36,160,30,100,28,40],{D:20,a:.55,z:-9});
  org('P','muscle',[62,170,80,160,98,166,104,200,100,240,92,262,74,262,62,240,56,206],{D:8,a:.6,z:-8.8});
  org('P','muscle',[108,166,124,160,144,170,150,206,142,244,132,262,112,262,104,236,106,200],{D:8,a:.6,z:-8.8});
  org('P','bone',[96,128,116,128,120,140,114,152,96,152,90,140],{D:6,a:.45,z:-9});
  v('z-podkolanowa','P',null,[100,40,101,80,104,120,108,150,106,170],4.8,4.2,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.3});
  v('z-odstrzalkowa','P',.62,[112,134,116,150,110,180,106,220,108,260,116,290,128,310,138,320],2.2,1.6,{z:1,la:.5});
  v('z-udowo-podkolanowa','P',.03,[110,126,108,100,104,70,100,40,94,10,90,0],1.3,1,{z:1,e:'cut',b1:.5,la:.5});
  v('z-siec-pietowa','P',.97,[132,316,120,320,108,322],.9,.7,{z:1,e:'taper'});
  v('z-lydkowe','P',.82,[106,154,90,172,80,196],1.4,1,{e:'taper',z:.5});
  v('z-lydkowe','P',.86,[108,156,124,176,134,200],1.4,1,{e:'taper',z:.5,nolab:1});
  v('z-kolana','P',.6,[102,112,86,116,74,124],1,.7,{e:'taper',z:.5});
  v('z-kolana','P',.64,[103,114,120,118,132,126],1,.7,{e:'taper',z:.5,nolab:1});
  v('z-przeszywajace-uda','P',null,[98,30,88,34,80,42],1.2,1,{e0:'cut',b0:.5,e:'taper',lab:1,la:.5});
  v('z-przeszywajace-uda','P',null,[98,62,86,66,78,74],1.2,1,{e0:'cut',b0:.5,e:'taper',nolab:1});
})();

/* ----- A: żyły głowy i szyi (głowa od strony lewej, twarz w lewo); żyła szyjna wewnętrzna ku tyłowi od tętnic szyjnych ----- */
v('z-szyjna-wewnetrzna','A',null,[142,272,141,250,142,228,146,208,152,188,158,170,164,154],5.6,5,{e0:'cut',b0:.5,e:'open',lab:1,la:.4,z:-1.2});
v('z-twarzowa','A',.24,[134,220,124,214,112,213,104,211,99,200,94,184,86,170,77,159,68,147,61,135,56,122],2.2,1.5,{z:-.4,la:.62});
v('z-katowa','A','c',[50,110,48,100],1.3,1.2,{z:-.4,la:.5});
v('z-nadbloczkowa','A',1,[47,92,44,76,44,60],.8,.6,{e:'taper'});
v('z-nadoczodolowa','A',1,[50,94,60,86,72,80],.8,.6,{e:'taper'});
v('z-powiekowe','A',.98,[52,108,58,106],.6,.5,{e:'taper'});
v('z-nosowe-zewnetrzne','A',.88,[57,124,50,124],.6,.5,{e:'taper'});
v('z-wargowe','A',.68,[74,162,62,166,52,168],.8,.6,{e:'taper'});
v('z-gleboka-twarzy','A',.6,[93,175,98,170,112,160,124,148],1.2,1,{z:-.5,e:'taper'});
v('z-twarzowa--gg-przyusznicze','A',.5,[99,195,106,188],.6,.5,{e:'taper'});
v('z-podbrodkowa','A',.32,[98,212,84,218,70,218,60,214],.9,.7,{e:'taper'});
v('z-podniebienna-zewnetrzna','A',.42,[90,196,94,184,96,174],.6,.5,{e:'taper',z:-.6});
v('z-zazuchwowa','A',.04,[132,218,140,206,152,196,160,180,164,160,166,140,170,124],2,1.7,{z:.3,la:.55});
v('z-skroniowe-powierzchowne','A',1,[171,118,171,100,169,86,166,72],1.3,1,{z:.3,e:'taper',la:.5});
v('z-skroniowa-srodkowa','A',.9,[169,96,160,98,150,100],.8,.6,{z:.3,e:'taper'});
v('z-poprzeczna-twarzy','A',.82,[167,134,150,138,130,140,108,142],.8,.6,{z:.3,e:'taper'});
v('z-stawowe-zuchwy','A',.86,[166,130,172,130],.5,.5,{z:.3,e:'taper'});
v('z-rylcowo-sutkowa','A',.7,[164,150,172,150],.6,.5,{z:.3,e:'taper'});
v('z-przeduszne','A',.9,[167,124,174,122],.55,.5,{z:.3,e:'taper'});
v('z-przyusznicze','A',.55,[164,168,170,170],.6,.5,{z:.3,e:'taper'});
v('z-szczekowe','A',.78,[164,140,156,136,146,134],1.2,1.1,{z:-.7,e:'cut',b1:.6});
v('z-jezykowa','A',.33,[134,226,124,222,112,216,102,210,90,206,80,206,70,207],1.5,1.2,{z:-.6,e:'open',la:.6});
v('z-gleboka-jezyka','A',1,[68,204,64,196,62,186,62,176],.8,.6,{z:-6.9,e:'taper',gh:[.25,1]});
v('z-grzbietowe-jezyka','A',.55,[96,212,98,202],.6,.5,{e:'taper'});
v('z-towarzyszaca-n-podjezykowemu','A',.2,[130,230,118,228,104,226,90,226,76,222],1,.8,{e:'open',la:.6});
v('z-podjezykowa','A',1,[66,208,60,208,52,206],.7,.6,{e:'taper'});
v('z-tarczowe-gorne','A',.42,[140,240,130,244,120,248,112,256,106,266],1.4,1.1,{e:'taper',la:.5});
v('z-krtaniowa-gorna','A',.4,[120,248,110,244,102,242],.7,.6,{e:'taper'});
v('z-mostkowo-obojczykowo-sutkowe','A',.25,[132,242,136,252,138,262],.6,.5,{e:'taper'});
v('z-tarczowa-srodkowa','A',.12,[140,262,126,264,114,268],1.1,.9,{e:'cut',b1:.5});
v('z-gardlowe','A',.55,[147,206,138,200,130,196],1.1,.9,{e:'taper',z:-2});
v('z-kanalu-skrzydlowego','A',1,[128,194,124,186,122,178],.5,.45,{e:'taper',z:-2});
v('z-gardlowe--oponowe','A',.9,[132,196,138,186,140,176],.5,.45,{e:'taper',z:-2});
v('z-splot-kanalu-podjezykowego','A',.97,[162,158,156,152,150,150],.7,.6,{z:-2,e:'cut',b1:.5});
v('z-kanalika-slimaka','A',.99,[164,154,170,150],.5,.45,{z:-2,e:'taper'});
v('z-zatoka-skalista-dolna','A',.93,[160,162,152,160,146,156],1.2,1.1,{z:-2,e:'cut',b1:.5});
/* ż. szyjna zewnętrzna i jej dopływy */
v('z-szyjna-zewnetrzna','A',null,[196,272,190,250,184,228,178,210,174,196],2.4,2,{e0:'cut',b0:.5,e:'round',lab:1,la:.35,z:1});
v('z-uszna-tylna','A',1,[178,194,184,176,192,162,198,150,204,138,208,124],1.2,.9,{z:1,la:.55});
v('z-potyliczna','A',.92,[180,200,194,190,208,180,222,168,234,150,244,128,250,104,252,90],1.4,1,{z:.8,la:.6});
v('z-nadlopatkowa','A',.03,[198,266,210,264,222,262],1.2,1,{z:.8,e:'cut',b1:.5});
v('z-poprzeczne-szyi','A',.12,[194,262,206,254,218,250],1,.8,{z:.8,e:'cut',b1:.5});
v('z-szyjna-przednia','A',.02,[194,270,170,262,140,256,116,246,96,232,82,220,72,214],1.6,1.2,{z:2,e:'taper',la:.55});
/* tylne korzenie i wypustowe od strony ż. potylicznej */
v('z-wypustowa-sutkowa','A',null,[204,154,198,156],.7,.6,{e0:'cut',b0:-.6,e:'round',z:.5});

/* ----- B: splot skrzydłowy i żż. szczękowe (dół podskroniowy) ----- */
v('z-zazuchwowa','B',null,[106,114,107,90,108,60,108,30,108,-6],2,1.8,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.6,z:.4});
v('z-szczekowe','B',.52,[100,68,92,72,84,72,76,70],1.4,1.2,{z:-6.2,la:.5});
v('z-splot-skrzydlowy','B','c',[68,68,62,64,56,68,50,64,44,66,38,62,32,64],1.5,1.2,{z:-6.2,e:'round',la:.5});
v('z-splot-skrzydlowy','B',null,[66,60,60,56,54,58,48,54,42,56,36,52],1.1,.9,{e0:'round',e:'round',z:-6.1,nolab:1});
v('z-oponowe-srodkowe','B',.06,[84,58,81,50,80,42,79,34,78,26],.7,.6,{e:'taper',z:-6.3});
v('z-oponowe-srodkowe','B',.08,[78,58,76,50,75,42,74,34,74,26],.7,.6,{e:'taper',z:-6.3,nolab:1});
v('z-skroniowe-glebokie','B',.3,[60,62,58,44,57,32,55,20],.7,.55,{e:'taper',z:-5.9});
v('z-skroniowe-glebokie','B',.5,[48,62,45,48,43,36,41,26],.7,.55,{e:'taper',z:-5.9,nolab:1});
v('z-zwaczowe','B',.12,[70,70,71,76],.7,.65,{e:'cut',b1:-.7,z:-6});
v('z-zebodolowe-gorne','B',.85,[36,66,34,72,32,80],.6,.5,{e:'taper',z:-5.8});
v('z-zebodolowa-dolna','B',.24,[83,72,80,84,78,96,76,108,67,117,54,121,42,122,30,121],.8,.65,{z:-6.3,e:'taper',gh:[.42,1]});
v('z-klinowo-podniebienna','B',1,[28,64,22,66,16,66],.8,.7,{e:'cut',b1:.5,z:-6.1});

/* ----- C: podstawa mózgu – ż. środkowa powierzchowna i wielka mózgu nie należą do tej tablicy (brak) ----- */
/* ----- D: oczodół lewy od góry – żż. oczne do zatoki jamistej ----- */
v('z-zatoka-jamista','D',null,[94,102,82,100,70,96,60,94,52,92],4.6,4.2,{e0:'cut',b0:.5,e:'round',z:-7.5,lab:1,la:.6});
v('z-zatoki-miedzyjamiste','D',.95,[50,98,40,100,30,100],1.1,1,{z:-7.4,e:'cut',b1:.5});
v('z-oczna-gorna','D',.88,[58,90,64,78,60,66,52,56,42,48,32,40,26,30,22,18,22,8],1.2,.9,{z:-6,la:.4});
v('z-nosowo-czolowa','D',1,[22,2,24,-4],.8,.8,{e:'cut',b1:.5,z:-6});
v('z-sitowe','D',.58,[36,44,26,46,20,48],.5,.45,{e:'cut',b1:.6,z:-6});
v('z-sitowe','D',.76,[26,32,18,34,12,33],.5,.45,{e:'cut',b1:.6,z:-6,nolab:1});
v('z-lzowa','D',.22,[62,72,66,58,70,44,72,32],.6,.5,{e:'taper',z:-6});
v('z-oczna--gg-miesniowe','D',.4,[56,62,60,58,64,56],.45,.4,{e:'taper',z:-6});
v('z-oczna-dolna','D',.96,[56,96,64,86,72,72,78,56,80,40],1,.8,{z:-7.2,e:'taper',la:.6,gh:[.1,1]});
v('z-srodkowa-siatkowki','D',.94,[50,90,46,78,47,64,48,50,48,42],.45,.4,{z:-6.4,e:'taper'});
v('z-splot-t-szyjnej','D',.08,[96,101,98,102,99.5,103.5],.7,.6,{z:-7.6,e:'cut',b1:.5});

/* ----- E: tylna ściana klatki – żż. nieparzyste i międzyżebrowe tylne (żyła najwyżej w bruździe żebra) ----- */
v('z-nieparzysta','E',null,[100,72,110,76,116,86,118,100,117,120,116,200,116,288],3.6,2.8,{e0:'cut',b0:.5,e:'cut',b1:.5,lab:1,la:.35,z:-1.4});
v('z-nieparzysta-krotka','E',.46,[117,170,128,174,138,180,142,196,142,240,142,288],2.6,2.2,{z:-2.2,e:'cut',b1:.5,la:.6,gh:[.02,1]});
v('z-nieparzysta-krotka-dodatkowa','E',.2,[141,168,141,140,141,110,141,92,141,76],2,1.6,{z:-2.2,e:'taper',la:.6,gh:[.02,1]});
v('z-miedzyzebrowa-gorna-prawa','E',.08,[110,70,108,56,107,42,106,28],1.3,1,{z:-1.4,e:'taper',la:.5});
v('z-miedzyzebrowa-gorna-lewa','E',null,[150,-4,146,10,144,26,144,48,146,60],1.3,1,{e0:'cut',b0:.5,z:-2.2,e:'taper',lab:1,la:.4});
v('z-przelykowe','E',.27,[118,128,126,132],.8,.7,{z:-1.3,e:'taper'});
v('z-przelykowe','E',.52,[118,186,126,188],.8,.7,{z:-1.3,e:'taper',nolab:1});
v('z-oskrzelowe','E',.1,[112,92,106,98,102,104],.7,.6,{z:-1.3,e:'taper'});
v('z-osierdziowe','E',.37,[118,150,124,152],.7,.6,{z:-1.3,e:'taper'});
v('z-srodpiersiowe','E',.15,[117,96,124,98],.6,.5,{z:-1.3,e:'taper'});
v('z-nk--przelykowe','E',.3,[142,212,134,214],.7,.6,{z:-2.1,e:'taper'});
v('z-nk--srodpiersiowe','E',.45,[142,226,136,230],.6,.5,{z:-2.1,e:'taper'});
(function(){var first=1;for(var i=2;i<11;i++){var y=8+i*23+9,yv=y+1.5;
  if(i>=3){v('z-miedzyzebrowe-tylne','E',Math.max(.03,Math.min(.98,(yv-63)/225)),[116,yv,96,yv-4,70,yv+2,44,yv+16,20,yv+36,2,yv+61],1.35,1,{z:-1.6,e:'taper',la:.5,lab:first,nolab:!first});first=0}
  var L=[144,yv-4,164,yv-7,190,yv-1,216,yv+13,240,yv+33,258,yv+58];
  if(i>=7&&i<11)v('z-miedzyzebrowe-tylne-lewe','E',Math.min(.98,(yv-170)/120),L,1.35,1,{z:-2.4,e:'taper',la:.55,lab:i===8,nolab:i!==8});
  else if(i>=3&&i<7)v('z-miedzyzebrowe-tylne-lewe','E',null,L,1.35,1,{e0:'round',z:-2.4,e:'taper',nolab:1})}
  v('z-podzebrowa','E',.95,[116,276,98,280,72,286,46,294],1.4,1.1,{z:-5.4,e:'taper'});
  v('z-podzebrowa-lewa','E',.98,[143,278,164,280,190,286,216,294],1.4,1.1,{z:-5.4,e:'taper'})})();
v('z-miedzyzebrowe-tylne--gg-grzbietowe','E','.06@2',[112,130,108,134],.8,.8,{z:-1.7,e:'cut',b1:-.7,nosh:1});

/* ----- F: pień trzewny – ż. wrotna w więzadle wątrobowo-dwunastniczym (za tętnicą), ż. śledzionowa za trzustką ----- */
v('z-wrotna','F',null,[66,42,70,58,76,76,86,96,96,114,104,126],3.4,3.4,{e0:'round',e:'round',lab:1,la:.3,z:-5,gh:[.82,1]});
v('z-sledzionowa','F',1,[112,124,140,118,170,112,200,104,224,96,234,92],2.6,2.2,{z:-8.6,la:.6,gh:[.03,.96]});
v('z-zoladkowe-krotkie','F',.97,[232,86,226,70,218,56],.7,.55,{z:-4.1,e:'taper'});
v('z-zoladkowo-sieciowa-lewa','F',.99,[238,96,240,112,234,130,218,148,198,158,180,164],1.1,.8,{z:-4.1,e:'taper'});
v('z-sl--trzustkowe','F',.4,[170,112,172,102],.6,.5,{z:-8.6,e:'taper',gh:[0,1]});
v('z-zoladkowa-lewa','F',.8,off([100,112,112,98,124,84,134,68,142,54,150,47,156,51,154,62,148,74,140,88,130,100,118,110],-3),1.3,.9,{z:-4.2,e:'taper',la:.35});
v('z-zoladkowa-prawa','F',.3,[78,80,86,92,94,104,102,112,110,116],.9,.7,{z:-4.2,e:'taper'});
v('z-pecherzykowa','F',.12,[66,50,58,54,52,60],.7,.55,{z:-4.6,e:'taper'});
v('z-tdg-tylna','F',.9,[100,120,92,130,86,142,84,156],.8,.6,{z:-5,e:'taper',gh:[0,1]});
v('z-zoladkowo-sieciowa-prawa','F',null,[94,144,106,154,126,164,152,168,178,166],1.1,.8,{e0:'round',z:-4.1,e:'taper',lab:1});
v('z-przedodzwiernikowa','F',.9,[98,124,96,134,96,146],.6,.5,{z:-4,e:'taper'});

/* ----- G: ż. krezkowa górna po prawej stronie tętnicy, dopływy przy tętnicach ----- */
(function(){var SMV=[121,50,118,64,110,82,100,102,88,124,76,146,64,168,54,188];
  v('z-krezkowa-gorna','G',null,SMV,3.6,3.2,{e0:'cut',b0:.5,e:'round',z:-5.5,lab:1,la:.4});
  v('z-okreznicza-srodkowa','G',.04,[118,58,110,40,98,36,84,36,64,38,48,44],1.2,.9,{z:-4.2,e:'taper'});
  v('z-trzustkowo-dwunastnicza-dolna','G',.02,[118,54,108,56,96,62,86,66],.9,.7,{z:-5,e:'taper'});
  v('z-okreznicza-prawa','G',.28,[110,92,90,93,64,95,40,98],1.3,1,{z:-5,e:'taper',la:.5});
  v('z-kretniczo-okreznicza','G',.86,[60,178,50,190,42,202,36,214],1.4,1.1,{z:-5,e:'taper',la:.4});
  v('z-wyrostka-robaczkowego','G',.7,[40,206,34,222,28,240,22,258],.7,.5,{z:-5,e:'taper'});
  v('z-km-g--trzustkowe','G',.1,[114,72,104,70],.6,.5,{z:-5,e:'taper'});
  v('z-zoladkowo-sieciowa-prawa','G',.01,[122,52,128,40,132,28,134,16],1,.9,{z:-4.6,e:'cut',b1:.5});
  /* żż. jelita czczego i krętego: wzdłuż pni tętniczych (te same punkty co pnie tętnic, przesunięte w stronę dystalną) */
  var SMA=[132.4,24.6,134,34,133,46,128,62,120,80,110,100,98,122,86,144,74,166,64,186];
  var BR=[168,62,196,50,232,52,262,66,282,92,292,124,290,160,278,192,256,218,226,236,190,246,154,250,120,246,92,236,70,222,54,212];
  for(var k=0;k<9;k+=2){var t=.2+k*.09,s=along(SMA,t),u=.035+k*(.93/8),b=along(BR,u),dx=b[0]-s[0],dy=b[1]-s[1],L=Math.hypot(dx,dy),q=.36,
    sx=s[0]-dy/L*4.5,sy=s[1]+dx/L*4.5;
    var a2=along(SMV,Math.min(1,.05+k*.11));
    v('z-jelita-czczego-i-kretego','G',Math.min(1,.05+k*.11),[r1((a2[0]+sx)/2),r1((a2[1]+sy)/2),r1(sx+dx*q*.5),r1(sy+dy*q*.5),r1(sx+dx*q),r1(sy+dy*q)],1.1,.8,{z:-1.2,e:'taper',nolab:k!==2,lab:k===2,la:.6})}})();

/* ----- K: tylna ściana brzucha – ż. główna dolna (po prawej aorty), ż. krezkowa dolna po lewej tętnicy ----- */
v('z-glowna-dolna','K',null,[30,-4,31,60,32,110,33,142],6.8,6.6,{e0:'cut',b0:.5,e:'round',z:-7.6,lab:1,la:.3});
v('z-biodrowa-wspolna','K',1,[44,152,62,166,80,186,94,210,104,240],5.6,5.2,{z:-8.4,e:'cut',b1:.5,la:.6});
v('z-biodrowa-wspolna-prawa','K',1,[28,154,24,190,20,240],5.6,5.2,{z:-8.4,e:'cut',b1:.5});
v('z-krezkowa-dolna','K',null,[106,-4,104,30,100,60,97,84,97,108,100,130,101,150],2.2,2,{e0:'cut',b0:.5,z:-4.8,lab:1,la:.3});
v('z-odbytnicza-gorna','K','c',[98,170,92,190,82,210,70,228,62,244,58,256],1.6,1.3,{z:-4.8,la:.4});
v('z-okreznicza-lewa','K',.26,[118,56,146,54,170,52,178,38,180,16,181,-4],1.2,1,{z:-4.8,e:'cut',b1:.5,la:.5});
v('z-esicze','K',.82,[112,140,130,152,148,164,162,176],1,.8,{z:-4.8,e:'taper',la:.5});
v('z-esicze','K',.95,[104,156,116,168,126,182],.9,.7,{z:-4.8,e:'taper',nolab:1});
v('z-jadrowa-lewa','K',null,[152,-4,150,40,146,90,140,140,130,180],1.1,1,{e0:'cut',b0:.5,z:-7.7,e:'taper',lab:1,la:.4});

/* ----- H: miednica (strona przyśrodkowa) – żż. biodrowe ku tyłowi/przyśrodkowo, sploty żylne ----- */
v('z-biodrowa-wspolna','H',null,[188,-6,180,10,170,24],6.2,6,{e0:'cut',b0:.5,e:'round',lab:1,la:.4,z:-.6});
v('z-biodrowa-zewnetrzna','H','c',[156,40,134,51,112,62,90,72,68,84,48,92,30,98,12,101],4.8,4.6,{e:'cut',b1:.5,lab:1,la:.65,z:1.5});
v('z-biodrowa-wewnetrzna','H',1,[168,32,165,46,162,60,159,74],4.2,4,{z:-.4,la:.4});
v('z-biodrowo-ledzwiowa','H',.05,[176,22,186,16,196,13],1.2,1,{e:'taper',z:-.5});
v('z-krzyzowe-boczne','H',.15,[170,40,176,50,180,62,182,76],.9,.7,{e:'taper',z:-.5});
v('z-posladkowe-gorne','H',.5,[166,52,170,53,174,54],1.9,1.8,{e:'cut',b1:.6,z:-.5});
v('z-posladkowe-dolne','H',.95,[162,74,166,86,167,102],1.6,1.5,{e:'cut',b1:.6,z:-.5});
v('z-zaslonowe','H',.62,[160,64,142,70,122,78,102,88,84,98,66,106],1.1,.9,{e:'cut',b1:.6,z:-.2,la:.5});
v('z-sromowa-wewnetrzna','H',1,[158,80,154,94,146,106,138,118,128,126,116,134,102,144,88,152,74,158,62,162],1.3,1,{z:.8,la:.6});
v('z-odbytnicze-dolne','H',.45,[128,132,130,146,128,158],.7,.55,{e:'taper',z:.8});
v('z-glebokie-pracia','H',.97,[58,164,50,166,42,166],.6,.5,{e:'taper',z:1.1});
v('z-opuszki-pracia','H',.8,[86,156,82,162],.6,.5,{e:'taper',z:1.1});
v('z-mosznowe-tylne','H',.7,[98,152,96,162,92,170],.6,.5,{e:'taper',z:1.1});
v('z-grzbietowa-pracia','H',.95,[64,158,56,150,44,146,30,146,16,150],.9,.7,{e:'taper',z:1.2,la:.6});
v('z-odbytnicze-srodkowe','H',.55,[161,64,152,74,146,84],.9,.8,{z:.6});
v('z-splot-odbytniczy','H','c',[140,94,134,104,138,114,130,124,134,134,126,142,128,152,120,158],1,.8,{z:.6,e:'taper',la:.5});
v('z-pecherzowe','H',.78,[159,70,140,84,122,96,104,108,90,116],1.2,1,{z:.7,la:.4});
v('z-splot-pecherzowy','H','c',[84,120,78,128,72,134,64,138,56,138,48,136,42,132],1.1,.9,{z:.7,e:'taper',la:.5});
v('z-splot-sterczowy','H',.92,[86,124,74,142,66,154,56,158,46,156,40,150],1,.8,{z:.75,e:'taper',la:.6});

/* ----- I: dłoń (strona dłoniowa) – podwójne łuki żylne przy łukach tętniczych ----- */
v('z-promieniowe','I',null,[102,-4,104,24,108,38,116,50,122,58,118,70,110,71],1.1,1,{e0:'cut',b0:.5,lab:1,la:.12});
v('z-promieniowe','I',null,[110,-4,112,22,116,34,124,42,130,54,126,64],1.1,1,{e0:'cut',b0:.5,nolab:1});
v('z-luk-dloniowy-gleboki','I','c',[100,69,86,68,72,68,60,67],.85,.75,{e:'open',la:.5,z:-2});
v('z-luk-dloniowy-gleboki','I','1@1',[114,62,100,59,86,58,72,58,60,57],.85,.75,{e:'open',z:-2,nolab:1});
v('z-dloniowe-srodrecza','I',.22,[92,73,92,90,92,106],.5,.4,{e:'taper',z:-2});
v('z-dloniowe-srodrecza','I',.5,[78,73,78,90,78,106],.5,.4,{e:'taper',z:-2,nolab:1});
v('z-dloniowe-srodrecza','I',.8,[58,72,58,88,57,104],.5,.4,{e:'taper',z:-2,nolab:1});
v('z-przeszywajace-reki','I',.15,[97,73,98,75],.45,.45,{e:'cut',b1:.6,z:-2});
v('z-lokciowe','I',null,[52,-4,53,22,54,36,56,48],1.1,1,{e0:'cut',b0:.5,lab:1,la:.3});
v('z-lokciowe','I',null,[61,-4,62,22,63,34,65,44],1.1,1,{e0:'cut',b0:.5,nolab:1});
v('z-luk-dloniowy-powierzchowny','I','c',[56,58,58,70,64,79,76,84,90,86,102,84,110,80],1,.85,{e:'open',la:.6,z:1.2});
v('z-luk-dloniowy-powierzchowny','I','1@1',[66,52,66,66,70,74,80,78,90,79,100,77,108,73],1,.85,{e:'open',z:1.2,nolab:1});
[[.2,[59,90,58,106,57,124]],[.48,[78,92,78,108,78,124]],[.74,[98,92,99,108,99,124]]].forEach(function(q,i){
  v('z-dloniowe-palcow','I',q[0],q[1],.6,.5,{e:'taper',z:1.2,nolab:i>0})});

/* ----- J: stopa – grzbiet (po lewej): sieć i łuk żylny grzbietowy, żż. brzeżne; podeszwa (po prawej): podwójne żż. podeszwowe ----- */
v('z-odpiszczelowa','J',null,[46,-8,42,2],2.4,2.4,{e0:'cut',b0:.5,e:'open',lab:1,la:.5,z:1});
v('z-brzezna-przysrodkowa','J','c',[36,16,30,36,27,60,26,84,28,104],1.6,1.4,{z:1,la:.5});
v('z-luk-grzbietowy-stopy','J',1,[34,110,50,114,70,116,90,113,104,106],1.4,1.2,{z:1,la:.6});
[[.18,40,1],[.42,58,0],[.65,74,0],[.86,90,0]].forEach(function(q){v('z-grzbietowe-srodstopia','J',q[0],[q[1],120,q[1]+1,134,q[1]+1,146],.9,.7,{z:1,e:'open',nolab:!q[2],lab:q[2]})});
v('z-grzbietowe-palcow-stopy','J',1,[42,150,44,162,45,172],.6,.5,{z:1,e:'taper'});
v('z-grzbietowe-palcow-stopy','J','1@1',[59,150,60,160,61,168],.6,.5,{z:1,e:'taper',nolab:1});
v('z-miedzyglowowe-stopy','J','.85@2',[76,142,82,144],.5,.45,{z:1,e:'taper'});
v('z-odstrzalkowa','J',null,[104,-8,106,4],2,2,{e0:'cut',b0:.5,e:'open',lab:1,la:.5,z:1});
v('z-brzezna-boczna','J',1,[108,12,110,36,110,62,109,84,106,100],1.4,1.2,{z:1,la:.5});
lpairJ('z-grzbietowe-stopy',[60,-6,58,20,54,44,50,66,46,86,44,96],3);
lpairJ('z-piszczelowe-tylne',[242,-6,236,10,230,22],3.4,1);
function lpairJ(id,P,d,big){v(id,'J',null,off(P,d),big?1.6:1,big?1.5:.9,{e0:'cut',b0:.5,e:'round',lab:1,la:.4,z:-.3});v(id,'J',null,off(P,-d),big?1.6:1,big?1.5:.9,{e0:'cut',b0:.5,e:'round',nolab:1,z:-.3})}
v('z-podeszwowe-przysrodkowe','J',1,off([230,24,232,40,234,64,236,90,238,112],2.6),.9,.7,{z:-.3,e:'taper',la:.6});
v('z-podeszwowe-przysrodkowe','J','1@1',off([226,24,232,40,234,64,236,90,238,112],-2.6),.9,.7,{z:-.3,e:'taper',nolab:1});
v('z-podeszwowe-boczne','J',1,off([226,22,222,30,208,44,194,58,184,72,176,86],2.4),1.1,1,{z:-.3,la:.5});
v('z-podeszwowe-boczne','J','1@1',off([224,24,222,30,208,44,194,58,184,72,176,86],-2.4),1.1,1,{z:-.3,nolab:1});
v('z-luk-podeszwowy','J','c',[176,96,190,100,206,100,220,98,229,94],.9,.8,{z:-.3,e:'open',la:.5});
v('z-luk-podeszwowy','J','1@1',[182,88,194,90,206,90,216,88,224,86],.9,.8,{z:-.3,e:'open',nolab:1});
[[.06,181],[.36,197],[.64,213]].forEach(function(q,i){v('z-podeszwowe-srodstopia','J',q[0],[q[1],102,q[1],114,q[1],126],.5,.4,{e:'taper',z:-.3,nolab:i>0})});
v('z-przeszywajace-stopy','J','.5',[203,101,204,105],.45,.45,{e:'cut',b1:.6,z:-.3});
})(v);
MTL.sys('a');

})(__MTZ);__MTZ.sys('a');
/* ===== koniec rysunku żył ===== */

/* ===== układ oddechowy: tools/app_mapa_odd_layout.js (wstawione przez asm.sh) ===== */
var __MTO=(function(){var o0=-1,X=[];function add(k){return function(id,f,P,a,b,o){X.push([k,id,f,k==='M'?P:mfx(f,P),a,b,o])}}
 return {sys:function(s){if(s==='o'){o0=O.length}else if(o0>=0){for(var i=o0;i<O.length;i++)O[i].sys='o';o0=-1}},
  A:function(id,f,P,o){X.push(['A',id,f,mfx(f,P),0,0,o||{}])},T:function(id,f,P,r0,r1,o){X.push(['T',id,f,mfx(f,P),r0,r1,o||{}])},
  L:function(id,f,P,o){X.push(['L',id,f,mfx(f,P),0,0,o||{}])},M:function(id,f,x,y,r,o){X.push(['M',id,f,mfx(f,[x,y]),r,0,o||{}])},X:X,F:F,O:O,R:R}})();
(function(MTL){
/* ===== Układ oddechowy – rysunek (ręcznie ułożone współrzędne), w tym samym rysunku co tętnice i żyły (ramka body, tablice Q–Z).
   Wstawiany przez work_mapa/max/asm.sh wewnątrz domknięcia rysunku tętnic (dostęp do: org, ot, cx, cxt, ell, sym, tr, mir, sh, rev, plate, F, R…).
   Prymitywy (umowa: work_mapa/odd/ODD_CONTRACT.md):
     MTL.A(id, ramka, wielokąt, o)        – obszar (narząd, część, chrząstka, mięsień, segment…): o.s styl, o.z głębokość, o.la [x,y] miejsce podpisu
     MTL.T(id, ramka, łamana, r0, r1, o)  – rura (tchawica, oskrzela, naczynia płuc: o.ink 'a'|'v')
     MTL.L(id, ramka, łamana, o)          – linia (szczelina, brzeg, granica opłucnej, linia orientacyjna): o.s styl linii
     MTL.M(id, ramka, x, y, r, o)         – znacznik (otwór, ujście)
   o.k0/o.k1 – zakres przybliżenia kafla, w którym element jest rysowany; o.lab:0 – bez podpisu; o.lg – osobna grupa podpisu w tej samej ramce.
   Ramka body: jednostka ~1 mm, postać od przodu, lewa strona ciała po prawej (+x), y w dół. ===== */
MTL.sys('o');
var A=MTL.A,T=MTL.T,L=MTL.L,M=MTL.M;
function XS(P,s){return P.map(function(v,i){return i%2?v:v*s})}
function both(fn){fn(1);fn(-1)}
function R1o(v){return Math.round(v*10)/10}
/* pasek wokół łamanej (szerokość w0→w1) jako wielokąt */
function band(P,w0,w1){var n=P.length>>1,Lf=[],Rt=[],i;for(i=0;i<n;i++){var a=Math.max(0,i-1),b=Math.min(n-1,i+1),dx=P[2*b]-P[2*a],dy=P[2*b+1]-P[2*a+1],l=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*i/Math.max(1,n-1))/2;
  Lf.push(R1o(P[2*i]-dy/l*w),R1o(P[2*i+1]+dx/l*w));Rt.push(R1o(P[2*i]+dy/l*w),R1o(P[2*i+1]-dx/l*w))}var o=Lf;for(i=n-1;i>=0;i--)o.push(Rt[2*i],Rt[2*i+1]);return o}
function circ(x,y,r,n){return ell(x,y,r,r,0,n||12)}
function lerpP(P,Q,t){return P.map(function(v,i){return R1o(v+(Q[i]-v)*t)})}

/* =====================================================================================================================
   RYCINA CAŁEGO CIAŁA (od przodu): nos, jama nosowa i zatoki w czaszce, gardło (za), krtań, tchawica, oskrzela, płuca z płatami i szczelinami,
   opłucna z zachyłkami i liniami granicznymi, rzut brzegów płuc (wydech), naczynia płucne, śródpiersie.
   Poziomy wg Bochenka: krtań C4–C7 (wcięcie tarczowe górne – środek C5), tchawica C7–Th4/5 (rozdwojenie y≈364 = granica Th4/Th5),
   szczyt płuca 3–5 cm nad obojczykiem, brzeg dolny płuca: linia sutkowa – 6. chrząstka, pachowa – 8. żebro; opłucna: 7. przestrzeń / 9. przestrzeń / Th12.
   ===================================================================================================================== */
/* --- drogi oddechowe górne i dolne: delikatne obwiednie (wybór obejmuje części; podpisy porządkują schemat budowy) --- */
A('o-drogi-gorne','body',[-24,92,-12,88,0,90,12,88,24,92,28,120,26,160,22,176,24,210,22,250,14,262,-14,262,-22,250,-24,210,-22,176,-26,160,-28,120],{s:'hid',z:-51,la:[-24,200],imp:900,lmin:20});
A('o-drogi-dolne','body',[-26,213,0,210,26,213,27,240,24,266,14,276,12,350,24,366,40,384,52,402,48,420,30,412,8,376,-3,370,-14,378,-34,396,-50,410,-52,392,-36,378,-16,360,-12,276,-24,266,-27,240],{s:'hid',z:-51,la:[-18,330],imp:900,lmin:20});

/* --- nos zewnętrzny od przodu w prawdziwej wielkości: nasada (0,100) … podstawa (y≈163); szerokość skrzydeł ±17.8.
   LOD: przegląd – zarys nosa, nozdrza; ≥2.4 – grzbiet, nasada, koniec, powierzchnie i brzegi boczne, skrzydła, rowek skrzydłowy, bruzdy, podstawa, część błoniasta;
   ≥4 – „okno” wycięcia: po stronie lewej ciała (+x) szkielet (kości nosowe, wyrostek czołowy szczęki, otwór gruszkowaty z wcięciem nosowym, kolec nosowy przedni,
   chrząstka boczna z brzegami, brzeg przednio-górny chrząstki przegrody, chrząstka skrzydłowa większa z odnogami, chrząstki skrzydłowe mniejsze, błona włóknista),
   po stronie prawej (−x) warstwa mięśniowa (m. podłużny nosa, m. nosowy – część poprzeczna i skrzydłowa, obniżacz przegrody, dźwigacz wargi górnej i skrzydła nosa)
   i warstwa skórna zewnętrzna (brzeg skóry). --- */
(function(){var B='body',K2=2.4,K4=4,K7=7,ST=.3,ZN=-47;
  var NOSE=sym([0,99.6,3.6,100.4,5.2,103.4,6,108.6,7.2,116,8.6,124,10,131,11.8,138,13.6,144.4,15.8,149.2,17.2,152.6,17.8,156,17.2,159.4,15.4,161.8,12.4,163,9,163.4,5.6,163.6,2.4,163.2,0,163.2]);
  A('o-nos-zewnetrzny',B,NOSE,{s:'nose',z:ZN,la:[0,128],imp:700,D:4,st:ST});
  A('o-nasada-nosa',B,[-4.6,99.9,0,99.6,4.6,99.9,5.6,104,4.8,108.6,0,109.4,-4.8,108.6,-5.6,104],{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,la:[0,104.4],lmin:6,st:.25});
  A('o-grzbiet-nosa',B,[-2.6,109.4,2.6,109.4,3.6,120,4.8,136,5.6,146,4.4,149.6,0,150.4,-4.4,149.6,-5.6,146,-4.8,136,-3.6,120],{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,la:[0,124],lmin:8,st:ST});
  A('o-koniec-nosa',B,[-5.6,149.8,0,150.6,5.6,149.8,7.4,153.6,6.2,157.6,3,159.2,0,159.4,-3,159.2,-6.2,157.6,-7.4,153.6],{s:'nose',z:ZN+.12,k0:K2,fa:.25,nohatch:1,la:[0,154.6],lmin:6,st:.25});
  A('o-podstawa-nosa',B,[-12.4,162.8,-8.6,161.4,-4,160.2,0,160.6,4,160.2,8.6,161.4,12.4,162.8,9,163.5,4,163.9,0,163.7,-4,163.9,-9,163.5],{s:'nose',z:ZN+.11,k0:K2,fa:.3,nohatch:1,la:[-6,163],lmin:6,st:.2});
  A('o-czesc-bloniasta',B,[-1.7,158.6,1.7,158.6,1.9,163.4,-1.9,163.4],{s:'nose',z:ZN+.14,k0:K2,fa:.5,nohatch:1,la:[0,161.4],lmin:4,st:.15});
  both(function(s){var l=s>0?1:0,r=s<0?1:0;
    A('o-skrzydla-nosa',B,XS([10.6,145.6,14.8,148.4,17.4,152.6,17.8,156,17,159.6,15,161.8,12,162.8,9.4,161.6,8.4,157.4,8.6,151.8],s),{s:'nose',z:ZN+.13,k0:K2,fa:.35,nohatch:1,lab:r,la:[s*13.4,156],lmin:6,st:ST});
    A('o-powierzchnie-boczne-nosa',B,XS([3.6,106,5.4,103.4,7,112,8.6,122,10.6,132,12.8,141,14.6,146.4,11.4,145.6,8.8,148.6,5.6,146,4.8,136,3.6,120],s),{s:'nose',z:ZN+.1,k0:K2,fa:0,nohatch:1,lab:r,la:[s*7.4,128],lmin:8,st:ST});
    L('o-brzegi-boczne-nosa',B,XS([5.4,103.4,7,112,8.6,122,10.6,132,12.8,141,15,147.6],s),{s:'edge',z:ZN+.2,k0:K2,lab:r,la:.55,w:.8});
    L('o-rowek-skrzydlowy',B,XS([8.8,148.6,11.4,145.6,14.6,146.4,16.6,149.4],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.5,w:.9});
    L('o-bruzda-nosowo-skrzydlowa',B,XS([16.8,149.6,18.2,153.4,18.4,157.2,17.2,160.6,15.2,162.4],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.5,w:1});
    L('o-bruzda-nosowo-wargowa',B,XS([15.2,162.4,17.4,165,20.4,170,23.6,176,26.4,182],s),{s:'groove',z:ZN+.2,k0:K2,lab:r,la:.6,w:1});
    M('o-nozdrza-przednie',B,s*6.6,161.7,1.9,{z:ZN+.3,ry:.42,rot:s*-12,lab:r})});
  /* --- okno szkieletu (+x, lewa strona ciała) --- */
  var Z=-46.3;
  A('o-kosci-nosowe',B,[0.4,101.2,3.6,101.6,5.4,104,6.6,110,8,118,9.2,124.6,7.6,126.4,4.8,127.6,2,128.4,0.4,128.6],{s:'sec',z:Z,k0:K4,la:[4.2,114],lmin:6,st:.25,fill:'BONEO'});
  A('o-wyrostek-czolowy-szczeki',B,[5.4,104,7.4,103,9.8,106,11.4,114,12.6,122,13.4,128.6,11.6,130.6,9.2,124.6,8,118,6.6,110],{s:'sec',z:Z,k0:K4,la:[9.6,116],lmin:6,st:.25});
  A('o-otwor-gruszkowaty',B,[0.4,128.6,4.8,127.6,7.6,126.4,9.2,124.6,11.6,130.6,13.2,138,13.6,146,12.6,153,10.6,158.6,7.6,162,4,163.4,0.4,163.2],{s:'hole',z:Z+.05,k0:K4,la:[11.2,138],lmin:8,st:ST});
  L('o-wciecie-nosowe',B,[11.6,130.6,13.2,138,13.6,146,12.6,153,10.6,158.6,7.6,162,4,163.4],{s:'edge',z:Z+.4,k0:K4,la:.7,w:.9});
  M('o-kolec-nosowy-przedni',B,0.9,164.1,.7,{z:Z+.45,k0:K4,dot:1});
  A('o-blona-wloknista-nosa',B,[1.4,142.4,4.4,142.8,7.6,142.6,10.8,141.8,12.4,140.2,13.2,143.6,14.6,148,16.6,152.6,17,156.6,16,160,13.6,161.4,12.4,158.8,14.4,153.4,15.4,151.4,13.8,148.4,10.8,146.4,6.8,145.8,2.8,147],
    {s:'lig',z:Z+.1,k0:K4,la:[15.4,157.4],lmin:6,st:.25});
  A('o-chrzastka-boczna-nosa',B,[0.6,127.4,2,128.4,4.8,127.6,7.6,126.4,9.2,124.6,11,129.6,12.2,135.6,12.4,140.2,10.8,141.8,7.6,142.6,4.4,142.8,1.4,142.4],{s:'cart',z:Z+.2,k0:K4,la:[7,135],lmin:8,st:.25,D:1.4});
  L('o-cbn-brzeg-gorny',B,[0.8,127.6,2,128.6,4.8,127.8,7.6,126.6,9.2,124.8,11,129.6],{s:'edge',z:Z+.5,k0:K7,la:.45,w:.7});
  L('o-cbn-brzeg-dolny',B,[12.4,140.2,10.8,141.8,7.6,142.6,4.4,142.8,1.4,142.4],{s:'edge',z:Z+.5,k0:K7,la:.5,w:.7});
  L('o-cbn-brzeg-przysrodkowy',B,[0.7,127.6,1,135,1.4,142.2],{s:'edge',z:Z+.5,k0:K7,la:.5,w:.7});
  A('o-chrzastka-przegrody-nosa',B,[-0.9,126.8,0.9,126.8,1.2,142.6,1.4,148.6,0,149.6,-1.4,148.6,-1.2,142.6],{s:'cart',z:Z+.22,k0:K4,la:[0,137],lmin:6,st:.2,D:.6});
  L('o-cpn-brzeg-przednio-gorny',B,[0,127,0,137,0,145,0,149.2],{s:'edge',z:Z+.55,k0:K7,la:.4,w:.7});
  A('o-chrzastka-skrzydlowa-wieksza',B,[0.6,149.2,2.8,147,6.8,145.8,10.8,146.4,13.8,148.4,15.4,151.4,14.4,153.4,11.6,152.2,8.6,151.4,5.4,151.8,3.2,153.6,2.2,156,2,159,1.8,162.6,0.4,162.8,0.4,155],
    {s:'cart',z:Z+.2,k0:K4,la:[9,148.8],lmin:8,st:.25,D:1.2});
  A('o-odnoga-boczna',B,[2.8,147,6.8,145.8,10.8,146.4,13.8,148.4,15.4,151.4,14.4,153.4,11.6,152.2,8.6,151.4,5.4,151.8,3.2,153.6,2.4,151.2],{s:'cart',z:Z+.24,k0:K4,fa:0,nohatch:1,la:[12.6,150],lmin:5,st:.2});
  A('o-odnoga-przysrodkowa',B,[0.4,152.4,2.4,151.2,3.2,153.6,2.2,156,2,159,1.8,162.6,0.4,162.8],{s:'cart',z:Z+.24,k0:K4,fa:0,nohatch:1,la:[1.4,158],lmin:4,st:.15});
  A('o-chrzastki-skrzydlowe-mniejsze',B,ell(15.9,155.4,1.15,.7,62,10),{s:'cart',z:Z+.25,k0:K4,la:[15.9,155.4],lmin:4,st:.12,D:.4});
  A('o-chrzastki-skrzydlowe-mniejsze',B,ell(16.3,158.4,.9,.6,70,10),{s:'cart',z:Z+.25,k0:K4,lab:0,st:.12,D:.4});
  /* --- warstwa mięśniowa i skórna (−x, prawa strona ciała) --- */
  var ZM=-46.4;
  A('o-m-podluzny-nosa',B,[-0.4,86,-5.2,86.6,-6,96,-5.4,106,-4.2,112,-0.4,112.6],{s:'mus',z:ZM,k0:K4,la:[-3,98],lmin:6,st:.25,fib:[[-1.4,87,-1.4,111.6],[-3,87,-2.8,111.6],[-4.6,88,-3.8,110.6]]});
  A('o-czesc-poprzeczna-mn',B,[-1,128,-4.6,126.6,-9.4,130.4,-12.6,138.6,-11.6,144.2,-8.8,145.6,-5.6,141.6,-2.4,138.2,-1,136.8],{s:'mus',z:ZM,k0:K4,la:[-7,135],lmin:6,st:.25,
    fib:[[-1.6,130,-10.4,136],[-1.8,133.6,-11.6,141],[-3,137.4,-10.4,144.4]]});
  A('o-czesc-skrzydlowa-mn',B,[-9.4,152.4,-12.6,149.8,-15.4,151.6,-16.6,155.6,-15.8,159.4,-13.2,160.8,-10.6,158.6],{s:'mus',z:ZM,k0:K4,la:[-13,155.4],lmin:5,st:.2,
    fib:[[-10.6,153,-15.6,154.6],[-10.8,156.4,-16,158]]});
  A('o-obnizacz-przegrody',B,[-0.4,161.2,-3.2,161.4,-4.4,166,-3.8,171,-0.4,171.4],{s:'mus',z:ZM,k0:K4,la:[-2.2,167],lmin:5,st:.2,fib:[[-1.2,162,-1.2,171],[-2.6,162,-2.8,170.6]]});
  A('o-dzwigacz-wargi-skrzydla',B,[-8.6,103.6,-11.2,104.4,-14,114,-16.8,126,-18.8,138,-20.6,150,-21.4,160,-19.6,166,-16.8,166.4,-17.6,158,-16.8,148.6,-14.6,138,-12.4,126,-10.6,114],
    {s:'mus',z:ZM-.05,k0:K4,la:[-17.4,132],lmin:8,st:ST,fib:[[-10,105,-15.2,128,-18.6,150,-18.4,165],[-11.6,106,-17,132,-20,152,-20.4,163]]});
  A('o-warstwa-skorna-zewnetrzna',B,band([-5.2,103.4,-6,108.6,-7.2,116,-8.6,124,-10,131,-11.8,138,-13.6,144.4,-15.8,149.2,-17.2,152.6,-17.8,156,-17.2,159.4,-15.4,161.8,-12.4,163],1.3,1.6),
    {s:'nose',z:ZM+.3,k0:K4,la:[-11,134.6],lmin:6,st:.2,fa:.9});
})();

/* --- jama nosowa i zatoki przynosowe w rzucie na twarz (jak na zdjęciu PA czaszki). Jama, przegroda, małżowiny, komórki sitowe i zatoka klinowa
       znikają przy przybliżeniu nosa (k≥2.4), gdzie pojawia się budowa nosa zewnętrznego; zatoka czołowa i szczękowa (poza nosem) zostają.
       Szczegóły jamy nosowej – tablica Q. --- */
(function(){var B='body',P0={z:-48.9,k0:1.2,k1:2.4};function o(q){var r={};for(var k in P0)r[k]=P0[k];for(k in q)r[k]=q[k];return r}
  A('o-jama-nosowa',B,[0,96,5,95,9,99,12,108,14.5,120,16.5,134,17.6,148,17.4,160,15,165.5,0,166.5,-15,165.5,-17.4,160,-17.6,148,-16.5,134,-14.5,120,-12,108,-9,99,-5,95],o({s:'hid',k0:0,la:[-16,112],imp:650}));
  A('o-przegroda-nosa',B,[-1.3,97,1.3,97,1.6,130,2.2,150,1.8,165,-1.8,165,-2.2,150,-1.6,130],o({s:'cart',z:-48.6,lab:0,nosh:1,fa:.8}));
  both(function(s){var l=s>0?1:0;
    A('o-malzowina-dolna',B,XS([3.4,149,8,146,13.6,147,16.6,151,16,156,11,158,5.4,157,3,153.4],s),o({s:'concha',z:-48.5,lab:l,D:1.6}));
    A('o-malzowina-srodkowa',B,XS([3.4,128,7.6,125.4,12,126.6,14.4,131,13.4,136,9,138,4.6,137,3,132.6],s),o({s:'concha',z:-48.5,lab:l,D:1.4}));
    A('o-malzowina-gorna',B,XS([3.2,110,6.6,107.6,10,108.6,11.4,112.6,9.6,116.4,5.4,116.8,3,114],s),o({s:'concha',z:-48.5,lab:0,D:1}));
    A('o-zatoki-sitowe',B,XS([4.4,96,9.4,95.4,12.6,99,13.6,108,13.2,118,12,126,5.6,124.6,4.4,112],s),o({s:'sinus',z:-48.4,lab:s<0?1:0,
      grooves:[[XS([4.6,104,13.4,104.6],s),.8,.6],[XS([4.8,112,13.6,112.4],s),.8,.6],[XS([5,119,13,119.6],s),.8,.6],[XS([9,96,9,124],s),.8,.6]]}));
    A('o-zatoka-czolowa',B,XS([1.4,95,2.4,86,5,78,9.4,72,14.6,70.4,19.6,72.6,22.6,78,22.4,85,19,90.6,13,94,7,96.6],s),{s:'sinus',z:-48.4,k0:1.2,lab:l,la:[s*14,82],lk0:1.4});
    A('o-zatoka-szczekowa',B,XS([18.4,132,26,129.6,35,131,41.6,136.6,43.4,145,41.6,154,36,161,28,164.4,21,163,18.4,156,17.8,144],s),{s:'sinus',z:-48.4,k0:1.2,lab:s<0?1:0,la:[s*31,148],lk0:1.4});
    A('o-zatoka-klinowa',B,XS([1.5,111,8.6,109.6,11.4,116,11,125,7,128.6,1.5,129],s),o({s:'hid',z:-48.95,lab:0}))});
  /* naczynia nosa zewnętrznego (strona prawa ciała – tętnice parzyste mapy tętnic są po lewej): t. kątowa, t. grzbietu nosa, ż. kątowa */
  L('o-naczynia-nosa-zewnetrznego',B,[-20.4,164,-19,156,-17.6,148,-16,140,-14.2,131,-12.4,122,-10.6,113,-8.8,105,-7.2,98],{s:'ves',ink:'a',z:-46.2,k0:4,la:.35,lmin:30,lk0:4.5,w:.9});
  L('o-naczynia-nosa-zewnetrznego',B,[-7.2,98,-5.6,104,-4.8,112,-4.6,121,-5,130],{s:'ves',ink:'a',z:-46.2,k0:4,lab:0,w:.8});
  L('o-naczynia-nosa-zewnetrznego',B,[-23.6,165,-22,156,-20.2,147,-18.4,138,-16.4,128,-14.2,118,-12,108,-10,99],{s:'ves',ink:'v',z:-46.25,k0:4,lab:0,w:1});
})();

/* --- gardło (za jamą nosową, ustną i krtanią – zarys kropkowany) --- */
A('o-gardlo','body',[-17,142,0,138,17,142,20,170,22,200,22,232,18,256,8,263,-8,263,-18,256,-22,232,-22,200,-20,170],{s:'hid',z:-37,la:[19,182],imp:600});
A('o-czesc-nosowa-gardla','body',[-17,142,0,138,17,142,19.8,168,-19.8,168],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-17,156],lmin:14,imp:300,cn:[3,4]});
A('o-czesc-ustna-gardla','body',[-19.8,168,19.8,168,22,200,22,215,-22,215,-22,200],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-20,192],lmin:14,imp:300,cn:[0,1,3,4]});
A('o-czesc-krtaniowa-gardla','body',[-22,215,22,215,22,232,18,256,8,263,-8,263,-18,256,-22,232],{s:'hid',z:-36.9,fa:0,nohatch:1,noc:1,k0:1.4,la:[-20,244],lmin:14,imp:300,cn:[0,1]});

/* --- krtań od przodu w prawdziwej wielkości (C4–C7; kość gnykowa – kontekst y 224–237; tarczyca – kontekst przyciemniony w trybie 'o').
   LOD: przegląd – zarys krtani, chrząstka tarczowata i pierścieniowata; ≥2.4 – błona tarczowo-gnykowa z więzadłami, rogi, wyniosłość, wcięcie,
   więzadło pierścienno-tarczowe, mm. pierścienno-tarczowe, stawy, nagłośnia (kropkowana, za kością gnykową i chrząstką); ≥4.5 – brzegi, kąt, kresa skośna,
   guzki, części mięśnia, chrząstka ziarnowata, otwór dla naczyń; ≥7 – więzadło rogowo-pierścienne przednie. --- */
(function(){var B='body',K2=2.4,K4=4.5,K7=7,ST=.3;
  A('o-krtan',B,[-24,229,-12,222,0,213,12,222,24,229,23,250,20,266,16,276,0,278,-16,276,-20,266,-23,250],{s:'hid',z:-7.8,la:[-24,250],imp:650});
  /* nagłośnia – za kością gnykową i błoną tarczowo-gnykową (kropkowana); szczyt nad trzonem kości gnykowej, szypułka za kątem chrząstki tarczowatej */
  A('o-chrzastka-naglosniowa',B,sym([0,214.4,4.6,214.8,8,216.6,9.8,219.8,9.6,224.4,8,229.6,5.8,235,3.6,240.6,2,245.6,0,249.6]),{s:'hid',z:-7.95,k0:K2,la:[0,219],lmin:8,st:ST});
  /* błona tarczowo-gnykowa: od dolnego brzegu kości gnykowej do górnego brzegu chrząstki tarczowatej; brzeg boczny = więzadło tarczowo-gnykowe boczne */
  A('o-blona-tarczowo-gnykowa',B,sym([0,236.8,8,236.4,13,235.8,18,232.8,21.6,229.6,21.1,232.6,20.6,236.4,20,240.4,19.4,244.8,17,245.4,14,244,10,242.2,6,241.6,3.6,242.4,1.6,244.8,0,247]),
    {s:'lig',z:-7.62,k0:K2,la:[-9.5,239.4],lmin:10,st:ST});
  A('o-wiezadlo-tarczowo-gnykowe-posrodkowe',B,[-3,236.7,3,236.7,2.4,241.4,1.2,244.6,0,246.2,-1.2,244.6,-2.4,241.4],{s:'lig',z:-7.58,k0:K2,la:[0,239.6],lmin:6,st:ST,fa:.9});
  both(function(s){
    A('o-wiezadlo-tarczowo-gnykowe-boczne',B,XS([21,229.2,22.4,229.6,25.4,226.6,24.6,225.4],s),{s:'lig',z:-7.56,k0:K2,lab:s>0?1:0,la:[s*23.2,227.6],lmin:5,st:ST});
    A('o-chrzastka-ziarnowata',B,XS(ell(23.3,227.7,.95,.55,-42,10),s),{s:'cart',z:-7.5,k0:K4,lab:s>0?1:0,la:[s*23.3,227.7],lmin:4,st:.15,D:.4});
    M('o-otwor-naczyn-krtaniowych',B,s*15.4,238.6,.75,{z:-7.5,k0:K4,ry:.55,rot:s*-28,lab:s<0?1:0})});
  /* chrząstka tarczowata – płytki zbiegają się pod kątem; wcięcie tarczowe górne (0,247), rogi górne do (±21.8,228.6), dolne do (±17.8,275) */
  var TH=sym([0,247.2,1.6,245,3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2,20,239,20.6,233,21.2,229.6,21.8,228.6,22.6,229.2,22.6,233.4,22.2,239.6,22,246,
    21.8,252,21.2,259,20.4,264.6,20,267.6,19.6,271,18.8,274.4,17.8,275.2,17,274.4,17.2,270.6,17,267.2,16,265.2,14.8,265,13,266.4,8,265.8,3,265.6,0,265.6]);
  A('o-chrzastka-tarczowata',B,TH,{s:'cart',z:-7.4,la:[-15,256],imp:520,st:ST,cn:[0],D:4.5});
  L('o-kat-tarczowatej',B,[0,247.5,0,252,0,258,0,265.4],{s:'edge',z:-7.3,k0:K4,la:.62,w:.9});
  A('o-wciecie-tarczowe-gorne',B,[-4.4,241.5,4.4,241.5,1.7,244.9,0,247.1,-1.7,244.9],{s:'hole',z:-7.32,k0:K2,la:[0,243.6],lmin:5,st:.2,fa:.35});
  A('o-wyniosc-krtaniowa',B,[-3.9,244.1,-1.5,246.6,0,247.6,1.5,246.6,3.9,244.1,4.8,247.4,3.2,251.8,0,254.2,-3.2,251.8,-4.8,247.4],{s:'cart',z:-7.33,k0:K2,fa:0,nohatch:1,la:[0,251],lmin:6,st:.2});
  both(function(s){var l=s>0?1:0;
    A('o-plytka-tarczowatej',B,XS([0,247.4,1.6,245,3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2,22,246,21.8,252,21.2,259,20.4,264.6,17,267.2,16,265.2,14.8,265,13,266.4,8,265.8,3,265.6,0,265.6],s),
      {s:'cart',z:-7.36,k0:K2,fa:0,nohatch:1,lab:l,la:[s*12,258],lmin:10,st:ST});
    A('o-rog-gorny',B,XS([19.2,245.2,20,239,20.6,233,21.2,229.6,21.8,228.6,22.6,229.2,22.6,233.4,22.2,239.6,22,246],s),{s:'cart',z:-7.34,k0:K2,fa:0,nohatch:1,lab:l,la:[s*21.4,236],lmin:5,st:.2});
    A('o-rog-dolny',B,XS([20.4,264.6,20,267.6,19.6,271,18.8,274.4,17.8,275.2,17,274.4,17.2,270.6,17,267.2],s),{s:'cart',z:-7.34,k0:K2,fa:0,nohatch:1,lab:l,la:[s*18.6,270.6],lmin:5,st:.2});
    L('o-kresa-skosna',B,XS([16.8,248.2,16.3,253,15.1,258.4,13.8,262.8,13,266.2],s),{s:'groove',z:-7.3,k0:K4,lab:l,la:.45,w:1});
    M('o-guzek-tarczowy-gorny',B,s*16.8,248.2,.7,{z:-7.28,k0:K4,dot:1,lab:l});
    M('o-guzek-tarczowy-dolny',B,s*13,266.3,.7,{z:-7.28,k0:K4,dot:1,lab:l});
    L('o-brzeg-gorny-tarcz',B,XS([3.6,242.6,6,241.8,10,242.4,14,244.2,17,245.6,19.2,245.2],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.55,w:.8});
    L('o-brzeg-dolny-tarcz',B,XS([0,265.6,3,265.6,8,265.8,13,266.4,14.8,265,16,265.2,17,267.2],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.3,w:.8});
    L('o-brzeg-tylny-tarcz',B,XS([22,246,21.8,252,21.2,259,20.4,264.6],s),{s:'edge',z:-7.29,k0:K4,lab:l,la:.5,w:.8});
    A('o-powierzchnia-zewnetrzna-tarcz',B,XS([1.2,248.6,4,244.4,6.4,243.2,10,243.6,14,245.4,17.2,246.8,20.8,247.4,20.6,252.4,20,259,19.2,263.8,16.6,265.6,13.2,265.4,8,264.8,3,264.6,1.2,264.4],s),
      {s:'cart',z:-7.35,k0:K4,fa:0,nohatch:1,lab:l,la:[s*9,253],lmin:12,st:ST})});
  /* więzadło pierścienno-tarczowe (pośrodkowe wzmocnienie stożka sprężystego) – poszerza się ku dołowi */
  A('o-wiezadlo-pierscienno-tarczowe',B,[-4.2,265.7,4.2,265.7,5.8,268.7,0,269.2,-5.8,268.7],{s:'lig',z:-7.37,k0:K2,la:[0,267.5],lmin:6,st:.2});
  /* chrząstka pierścieniowata: łuk – z przodu niski, ku tyłowi wyższy (płytka ukryta za chrząstką tarczowatą) */
  A('o-chrzastka-pierscieniowata',B,sym([0,268.9,6,268.4,10,267.2,13.4,265.6,15.2,266.6,16,269.6,15.8,272.6,14.2,274.4,9,275.2,0,275.5]),{s:'cart',z:-7.42,la:[-9,272.6],imp:420,st:ST,D:2.6});
  A('o-luk-pierscieniowatej',B,sym([0,269.3,6,268.8,10,267.7,12.8,266.5,13.8,269.6,13.2,273.8,9,274.8,0,275.1]),{s:'cart',z:-7.41,k0:K2,fa:0,nohatch:1,la:[0,272.6],lmin:8,st:ST});
  L('o-brzeg-gorny-pierscien',B,[-13.4,265.6,-10,267.2,-6,268.4,0,268.9,6,268.4,10,267.2,13.4,265.6],{s:'edge',z:-7.31,k0:K4,la:.2,w:.8});
  L('o-brzeg-dolny-pierscien',B,[-15.8,272.6,-14.2,274.4,-9,275.2,0,275.5,9,275.2,14.2,274.4,15.8,272.6],{s:'edge',z:-7.31,k0:K4,la:.78,w:.8});
  /* mm. pierścienno-tarczowe: od łuku chrząstki pierścieniowatej ku górze i bocznie – część prosta (przednia, pionowa) do brzegu dolnego, część skośna (tylna) do rogu dolnego */
  both(function(s){var l=s<0?1:0;
    A('o-m-pierscienno-tarczowy',B,XS([3.6,269.4,6,265.9,11.6,266.2,14.4,265.4,16.2,266.8,17,269.8,12,273.6,8.4,274.4,6.4,273.8,4.4,273.4],s),{s:'mus',z:-7.25,k0:K2,lab:l,la:[s*9.6,270.6],lmin:8,st:.25});
    A('o-czesc-prosta',B,XS([3.6,269.4,6,265.9,11.6,266.2,8.2,271.2,6.4,273.8,4.4,273.4],s),{s:'mus',z:-7.22,k0:K4,lab:l,la:[s*6.6,269.4],lmin:5,st:.2,
      fib:[XS([4.4,270.6,7,266.2],s),XS([5.6,272.4,9,266.3],s),XS([6.8,272.6,10.8,266.3],s)]});
    A('o-czesc-skosna',B,XS([7.6,272.6,11.8,266.4,14.4,265.4,16.2,266.8,17,269.8,12,273.6,8.6,274.2],s),{s:'mus',z:-7.22,k0:K4,lab:l,la:[s*12.6,270.2],lmin:5,st:.2,
      fib:[XS([9,273.4,14.4,266],s),XS([10.6,273.4,15.8,267.6],s),XS([12.4,273,16.6,269.4],s)]});
    M('o-staw-pierscienno-tarczowy',B,s*16.6,272.4,.8,{z:-7.2,k0:K2,lab:s>0?1:0});
    A('o-wiezadlo-rogowo-pierscienne-przednie',B,XS([15.3,270.4,17.1,270,17.7,273.5,16,274.1],s),{s:'lig',z:-7.21,k0:K7,lab:s>0?1:0,la:[s*16.5,272],lmin:4,st:.15})});
  /* więzadło pierścienno-tchawicze – od dolnego brzegu chrząstki pierścieniowatej do 1. chrząstki tchawicy */
  A('o-wiezadlo-pierscienno-tchawicze',B,[-12.4,275.3,0,275.6,12.4,275.3,12.2,277.7,0,278,-12.2,277.7],{s:'lig',z:-7.45,k0:K2,la:[0,276.7],lmin:7,st:.2});
})();

/* naczynia krtani (strona prawa ciała): t. krtaniowa górna przez otwór w błonie tarczowo-gnykowej, gałąź pierścienno-tarczowa na więzadle pierścienno-tarczowym, ż. krtaniowa górna;
   naczynia tchawicy: gałązki t. tarczowej dolnej do części szyjnej */
L('o-naczynia-krtani','body',[-31,229,-27,232,-23,234.6,-19,236.8,-15.4,238.6],{s:'ves',ink:'a',z:-7.1,k0:4,la:.3,lmin:24,lk0:4.5,w:.85});
L('o-naczynia-krtani','body',[-24,258,-19,262.4,-14,265.2,-9,266.6,-4,267.4,0,267.6],{s:'ves',ink:'a',z:-7.1,k0:4,lab:0,w:.75});
L('o-naczynia-krtani','body',[-32,233,-28,235.6,-24,237.6,-20,239,-16.4,239.8],{s:'ves',ink:'v',z:-7.12,k0:4,lab:0,w:.85});
[[-22,292,-17,294,-12.2,296],[-22,304,-17,305.4,-12.4,306.6],[-21,316,-16.4,317,-12.6,318]].forEach(function(P,i){L('o-naczynia-tchawicy','body',P,{s:'ves',ink:'a',z:-8.15,k0:3.4,lab:i?0:1,la:.2,lmin:12,lk0:4,w:.7})});

/* =====================================================================================================================
   KLATKA PIERSIOWA OD PRZODU (położenie wydechowe; drzewo oskrzelowe i naczynia płuc w rzucie przez płuca, jak w atlasie „in situ”).
   Poziomy wg Bochenka i kontekstu rysunku tętnic: wcięcie szyjne mostka y≈318, kąt mostka (2. chrząstka) y≈360, rozdwojenie tchawicy y≈364
   (granica Th4/Th5), żebra – tablica RIB rysunku tętnic (np. 4. chrząstka przy mostku (±15,430), 6. (±15,496)).
   LOD: przegląd – płuca ze szczelinami, tchawica z oskrzelami głównymi, opłucna; ≥1.4 – oskrzela płatowe, pień i tt. płucne, żż. płucne,
   linie graniczne; ≥2.4 – segmenty widoczne od przodu (P: 1,2,3,4,5,8,9; L: 1,2,3,4,5,8,9), oskrzela segmentowe, granice segmentów,
   chrząstki i więzadła tchawicy, części tchawicy, przestrzenie dopełniające; ≥3.4 – tętnice segmentowe, żyły międzysegmentowe, węzły chłonne;
   ≥4 – naczynia oskrzelowe, ostroga tchawicy, kąt rozdwojenia, zraziki i przegrody międzyzrazikowe.
   ===================================================================================================================== */
(function(){var B='body';
/* łączenie łamanych w wielokąt; styki łamanych = ostre narożniki (o.cn), dzięki czemu sąsiednie obszary mają wspólne brzegi */
function cat(){var P=[],cn=[],a,i;for(a=0;a<arguments.length;a++){var Q=arguments[a],s=0;
    if(P.length){if(Math.abs(Q[0]-P[P.length-2])<1e-6&&Math.abs(Q[1]-P[P.length-1])<1e-6)s=2;cn.push((P.length>>1)-1)}
    for(i=s;i<Q.length;i++)P.push(Q[i])}
  if(Math.abs(P[0]-P[P.length-2])<1e-6&&Math.abs(P[1]-P[P.length-1])<1e-6){P.length-=2;cn.push(0)}
  return {P:P,cn:cn}}
function AP(id,c,o){o.cn=c.cn;A(id,B,c.P,o)}
function sub(P,x0,y0,x1,y1){var i0=-1,i1=-1;for(var i=0;i<P.length;i+=2){if(P[i]===x0&&P[i+1]===y0)i0=i;if(P[i]===x1&&P[i+1]===y1)i1=i}
  if(i0<0||i1<0)throw new Error('odd: sub '+x0+','+y0+' '+x1+','+y1);return i0<=i1?P.slice(i0,i1+2):rev(P.slice(i1,i0+2))}
function off(P,dx,dy){var o=[];for(var i=0;i<P.length;i+=2)o.push(R1o(P[i]+dx),R1o(P[i+1]+dy));return o}

/* ---------------- tchawica i oskrzela główne: wspólny zarys „Y” (ściana – tkanka włóknista z więzadłami obrączkowymi), chrząstki na wierzchu ---------------- */
var TWR=[-9.6,277.6,-9.8,290,-9.9,300,-10.1,312,-10.4,322,-10.9,332,-11.5,342,-12.2,350,-12.8,356],
    TWL=[9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356];
function wallX(W,y){for(var i=2;i<W.length;i+=2)if(W[i+1]>=y){var t=(y-W[i-1])/(W[i+1]-W[i-1]);return W[i-2]+(W[i]-W[i-2])*t}return W[W.length-2]}
var YB=[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386,29.8,396,22,390,14,384,7,378.5,3.2,374.2,
  0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1,-18,377.9,-16.4,373,-14.8,367,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290];
A('o-drogi-dolne',B,YB,{s:'airw',z:-8.25,cn:[0,1,15,16,24,25],noc:1,lab:0,st:.3,D:2.2});
/* zarys ścian (ozdobny, bez trafień) – bez krawędzi u góry (więzadło pierścienno-tchawicze) i na końcach oskrzeli (wnęka) */
L('o-drogi-dolne',B,[-18,377.9,-16.4,373,-14.8,367,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290,-9.6,277.6],{s:'wall',z:-8.2,lab:0,nohit:1});
L('o-drogi-dolne',B,[9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386],{s:'wall',z:-8.2,lab:0,nohit:1});
L('o-drogi-dolne',B,[29.8,396,22,390,14,384,7,378.5,3.2,374.2,0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1],{s:'wall',z:-8.2,lab:0,nohit:1});
/* nakładki do wyboru (bez wypełnienia i konturu): tchawica, jej części, rozdwojenie, oskrzela główne */
var TR=[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,4,362.5,-4,362.8,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322,-10.1,312,-9.9,300,-9.8,290];
A('o-tchawica',B,TR,{s:'airw',z:-8.2,fa:0,nohatch:1,noc:1,la:[-10,326],imp:700,st:.4});
A('o-czesc-szyjna',B,[-9.6,277.6,9.6,277.6,9.8,290,9.8,300,9.6,312,9.4,316.5,-10.2,316.5,-10.1,312,-9.9,300,-9.8,290],{s:'airw',z:-8.19,fa:0,nohatch:1,noc:1,k0:1.4,la:[9.6,297],lmin:14,cn:[0,1,5,6]});
A('o-czesc-piersiowa',B,[-10.2,316.5,9.4,316.5,9.3,322,9,332,8.6,342,8.2,350,8.4,356,9.4,360,4,362.5,-4,362.8,-13.6,361,-12.8,356,-12.2,350,-11.5,342,-10.9,332,-10.4,322],{s:'airw',z:-8.19,fa:0,nohatch:1,noc:1,k0:1.4,la:[9,338],lmin:14,cn:[0,1]});
A('o-rozdwojenie-tchawicy',B,[-13.2,358,8.6,358,10.4,361,14,365.5,9,370,3.6,374,0.6,373.6,-1.6,375.6,-3.6,376,-9,373,-15,368],{s:'airw',z:-8.18,fa:0,nohatch:1,noc:1,k0:1.4,la:[12,366],lmin:10});
var RMB=[-13.6,361,-12.8,356,-6,359,0,362,3.2,374.2,0.6,373.6,-1.6,375.6,-3.3,379.2,-5,384.1,-18,377.9,-16.4,373,-14.8,367],
    LMB=[3,360.5,8.4,356,9.4,360,12,364,17,368.5,24,374,31,380,37.6,386,29.8,396,22,390,14,384,7,378.5,3.2,374.2];
A('o-oskrzele-glowne-prawe',B,RMB,{s:'airw',z:-8.17,fa:0,nohatch:1,noc:1,la:[-17,372],imp:520,cn:[8,9]});
A('o-oskrzele-glowne-lewe',B,LMB,{s:'airw',z:-8.17,fa:0,nohatch:1,noc:1,la:[22,383],imp:520,cn:[7,8]});
/* chrząstki tchawicze: 17 podkowiastych pierścieni (wys. ok. 3,2 mm; więzadła obrączkowe ok. 1,4 mm) + ostatnia – siodełkowata, tworzy ostrogę */
(function(){var i,y,h=3.2,g=4.6;for(i=0;i<17;i++){y=279.2+i*g;var a=wallX(TWR,y)+.35,b=wallX(TWL,y)-.35,c=(a+b)/2,a2=wallX(TWR,y+h)+.35,b2=wallX(TWL,y+h)-.35;
    A('o-chrzastki-tchawicze',B,[a,y,c,y+.7,b,y,b2,y+h,c,y+h+.75,a2,y+h],{s:'cart',z:-8.1,cn:[0,2,3,5],k0:1.4,lab:i===5?1:0,la:[c,y+1.6],lmin:8,D:1.1,nosh:1,st:.4});
    if(i<16){var y2=y+h+.15,a3=wallX(TWR,y2)+.4,b3=wallX(TWL,y2)-.4,y3=y+g-.15,a4=wallX(TWR,y3)+.4,b4=wallX(TWL,y3)-.4;
      A('o-wiezadla-obraczkowe',B,[a3,y2+.7,(a3+b3)/2,y2+1.4,b3,y2+.7,b4,y3,(a4+b4)/2,y3+.7,a4,y3],{s:'lig',z:-8.12,cn:[0,2,3,5],k0:2.4,fa:0,nohatch:1,noc:1,lab:i===8?1:0,la:[(a3+b3)/2+4,y2+.9],lmin:4,st:.3})}}
  A('o-chrzastki-tchawicze',B,[-12.4,357.6,-4,358.4,4,358.4,8.6,357.8,10,360.6,6,362.6,1.6,366.4,0,370.6,-2.2,366.6,-7,362.8,-13,361.2],{s:'cart',z:-8.1,cn:[0,3,7],k0:1.4,lab:0,D:1.2,nosh:1,st:.3})})();
/* chrząstki oskrzeli głównych (prawe 5–9, lewe 9–12) – pierścienie poprzeczne do osi */
function bRings(id,x0,y0,x1,y1,hw,n,s0,ds){var dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,mx=-uy,my=ux;
  for(var i=0;i<n;i++){var s=s0+i*ds,cx0=x0+ux*s,cy0=y0+uy*s,h=1.3,q=[];
    [[1,-1],[0,-1],[-1,-1],[-1,1],[0,1],[1,1]].forEach(function(p,j){var w=hw*p[0],b=h*p[1]+(p[0]===0?.55:0);q.push(R1o(cx0+mx*w+ux*b),R1o(cy0+my*w+uy*b))});
    A(id,B,q,{s:'cart',z:-8.1,cn:[0,2,3,5],k0:1.4,lab:0,D:1,nosh:1,st:.3})}}
bRings('o-oskrzele-glowne-prawe',-3,363,-11.5,381,6.7,5,4.4,3.5);
bRings('o-oskrzele-glowne-lewe',-1,364,33.7,391,5.9,9,6,4.2);
/* kąt rozdwojenia (50–100°) – łuk między osiami oskrzeli głównych; ostroga – strzałkowa listewka w świetle (za ścianą przednią, kropkami) */
/* łuk kąta rozdwojenia (promień ok. 36 mm od ostrogi) – poniżej t. płucnej prawej, która z przodu przykrywa rozdwojenie */
L('o-kat-rozdwojenia',B,[-16.9,396.5,-10.8,398.8,-4.6,399.9,4.8,399.5,13.7,396.6,21.6,391.6,26.9,386.1],{s:'proj',z:-2.9,k0:3,la:.5,lmin:10,lk0:3.4});
L('o-kat-rozdwojenia',B,[-1.5,364,-9.6,381.2,-17.7,398.4],{s:'proj',z:-2.9,k0:3,lab:0,nohit:1});L('o-kat-rozdwojenia',B,[-1.5,364,13.5,375.7,28.5,387.3],{s:'proj',z:-2.9,k0:3,lab:0,nohit:1});
A('o-ostroga-tchawicy',B,[-1.6,362.6,0.4,362.6,1,367,0.6,371.6,-0.6,371.8,-1.4,367],{s:'cart',z:-8.05,k0:4,hid:1,fa:.5,la:[-0.4,368],lmin:4,st:.2});
A('o-blona-oskrzelowo-osierdziowa',B,[-17,378,-9,371,0,368.6,10,373,22,382,33,391.4,34,420,33.6,458,31,486,24,504,0,509,-14,502,-21,484,-23.4,458,-23,420],
  {s:'mem',z:-45.8,k0:4,hid:1,fa:.3,la:[5,446],lmin:16,lk0:4});

/* ---------------- drzewo oskrzelowe w płucach: oskrzela płatowe i segmentowe (numery 1–10 jak segmenty) ---------------- */
var BO={z:-45.2,e0:'open',e1:'round',fill:'CART'};
function TB(id,P,r0,r1,o){var q={};for(var k in BO)q[k]=BO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TB('o-op-gorne-prawe',[-11.5,381,-17,378.6,-22,376.6,-26.5,375],4.3,3.9,{k0:1.4,e1:'open',la:.5,lmin:12,lk0:2});
TB('o-op-dolne-prawe',[-11.5,381,-14.6,389,-17.6,397,-20.4,405,-23,413,-25.4,421,-27.6,429,-29.6,436,-30.4,440],5.6,4.4,{k0:1,e1:'open',la:.55,lmin:16,lk0:1.6});
TB('o-op-srodkowe',[-21,409,-27,414,-32.6,418.4,-38,422],3.4,3,{k0:1.4,e1:'open',la:.5,lmin:10,lk0:2.4});
TB('o-op-gorne-lewe',[33.7,391,37.6,388.6,42,385.6],4.4,4.1,{k0:1.4,e1:'open',la:.5,lmin:10,lk0:2});
TB('o-galaz-gorna-l',[42,385.6,44,380,45.4,375],3.3,3.1,{k0:2.4,e1:'open',la:.5,lmin:12,lk0:3});
TB('o-galaz-wstepujaca-l',[45.4,375,46.6,370,47.2,364],3.1,3,{k0:2.4,e1:'open',la:.5,lmin:8,lk0:3.4});
TB('o-galaz-dolna-l',[42,386,45,393,47.6,400.4,50,408],3.1,2.8,{k0:2.4,e1:'open',la:.5,lmin:12,lk0:3});
TB('o-op-dolne-lewe',[33.7,391,35.2,398,36.4,405,37.8,413,39.2,421,40.4,429,41.4,436],4.9,4.2,{k0:1,e1:'open',la:.6,lmin:16,lk0:1.6});
var SB=[ /* id, łamana; promień 2.3→1.5 */
  ['o-os1-p',[-26.5,375,-28.4,366,-30.6,357,-33.2,347,-35.6,337,-38,326,-40.2,314,-41.6,304]],
  ['o-os2-p',[-26.5,375,-34,370.6,-42,366,-52,360.6,-62,356,-72,352,-81,349]],
  ['o-os3-p',[-26.5,375,-35,378.6,-44,382,-55,385.4,-66,388,-77,390.6,-88,393.6]],
  ['o-os4-p',[-38,422,-46,426,-54,430,-63,435,-72,440,-80,445,-88,450]],
  ['o-os5-p',[-38,422,-41,429,-44,436.4,-46.4,445,-48,454,-48.4,463,-48,472]],
  ['o-os6-p',[-23,413,-31,412.6,-40,412,-49,410.4,-58,408,-66,406,-74,404]],
  ['o-os7-p',[-25.4,421,-25,431,-24.4,442,-23.2,452,-21.6,462,-19.8,471,-18,480]],
  ['o-os8-p',[-29.6,436,-33.6,444,-38,452,-43.6,461,-50,470,-54.6,478,-58,486]],
  ['o-os9-p',[-30.4,440,-37,444,-44,448.6,-54,456,-64,464,-74,472,-84,480]],
  ['o-os10-p',[-30.4,440,-31.4,448,-32.6,456,-34,466,-35.6,476,-37,484,-38,491]],
  ['o-os1-l',[47.2,364,47.8,354,48.2,344,48.2,332,48,320,47,309,46,300]],
  ['o-os2-l',[47.2,364,54,359.4,62,354.4,71,349,80,344,86,340.6,92,338]],
  ['o-os3-l',[45.4,375,52,377.4,60,380,69,383,78,386,86,388,94,390]],
  ['o-os4-l',[50,408,57,413,64,418,72,424,80,430,86,435,92,440]],
  ['o-os5-l',[50,408,52,417,54,426,55.4,436,56,446,56.2,456,56,466]],
  ['o-os6-l',[36.4,405,44,404.8,52,404.4,60,403.4,68,402,74,401,80,400]],
  ['o-os7-l',[40.4,429,40.6,438,40.4,447,39.6,456,38.6,465,37.4,474,36,482]],
  ['o-os8-l',[40.8,431,44,440,48,448,52.4,457,57,466,60.6,476,64,486]],
  ['o-os9-l',[41.4,436,47,442,54,448.4,62,455,70,462,80,472,92,484]],
  ['o-os10-l',[41.4,436,43,446,44.6,456,46.4,466,48.4,476,50.4,486,52,496]]];
SB.forEach(function(b){TB(b[0],b[1],2.5,1.7,{k0:2.4,la:.62,lmin:30,lk0:3,imp:-60})});

/* ---------------- płuca: zarysy, płaty, szczeliny, segmenty (wspólne łamane brzegów) ---------------- */
/* prawe */
var latR1a=[-38,277,-48,279,-58,284,-68,292,-78,302,-88,315,-97,330],latR1b=[-97,330,-105,347,-111,365,-116,385,-120,405,-123,425],
    latR2=[-123,425,-125,445,-126,465,-126.5,485,-126,500,-124,507],
    lowR2a=[-124,507,-116,505,-105,499],lowR2b=[-105,499,-94,493,-84,489,-72,488,-60,489,-46,491.5],lowR1=[-46,491.5,-36,492.5,-24,494,-14,494.5,-8,493],
    antR1=[-8,493,-5.5,486,-4,470,-3.4,450,-3,430],antR2a=[-3,430,-3,410,-3.5,390,-4.2,372,-5.6,360,-9,348],
    antR2b=[-9,348,-15,335,-21,322,-26,308,-30,296,-33.5,285,-36,279,-38,277],
    HFa=[-3,430,-22,428,-44,424,-66,419],HFb=[-66,419,-88,416,-108,418,-123,425],
    OFRa1=[-123,425,-112,436,-98,450],OFRa2=[-98,450,-84,462,-70,474],OFRb=[-70,474,-57,484,-46,491.5];
var HF=HFa.concat(HFb.slice(2)),OFR=OFRa1.concat(OFRa2.slice(2),OFRb.slice(2));
AP('o-pluco-prawe',cat(latR1a,latR1b,latR2,lowR2a,lowR2b,lowR1,antR1,antR2a,antR2b),{s:'lung',z:-46,la:[-104,404],imp:800,lk0:0});
AP('o-plat-gorny-p',cat(latR1a,latR1b,rev(HFb),rev(HFa),antR2a,antR2b),{s:'lobe',z:-45.9,k0:.8,la:[-70,368],imp:560});
AP('o-plat-srodkowy',cat(HFa,HFb,OFRa1,OFRa2,OFRb,lowR1,antR1),{s:'lobe',z:-45.9,k0:.8,la:[-40,456],imp:560});
AP('o-plat-dolny-p',cat(latR2,lowR2a,lowR2b,rev(OFRb),rev(OFRa2),rev(OFRa1)),{s:'lobe',z:-45.9,k0:.8,la:[-112,476],imp:560});
/* segmenty prawe widoczne od przodu */
var J1=[-82,336],S13=[-9,348,-30,342,-55,337,-82,336],S12=[-82,336,-97,330],S23=[-82,336,-95,358,-106,382,-114,404,-120,418,-123,425],
    M45=[-66,419,-66,438,-67,456,-70,474],L89=[-98,450,-101,466,-104,483,-105,499];
var SO={s:'seg',z:-45.85,k0:2.4,lk0:2.6,imp:200,fa:.9};
function SG(id,c,la,o){var q={};for(var k in SO)q[k]=SO[k];for(k in o||{})q[k]=o[k];q.la=la;AP(id,c,q)}
SG('o-s1-p',cat(antR2b,latR1a,rev(S12),rev(S13)),[-44,300]);
SG('o-s2-p',cat(latR1b,rev(S23),S12),[-108,370],{lmin:12});
SG('o-s3-p',cat(S13,S23,rev(HFb),rev(HFa),antR2a),[-56,392]);
SG('o-s5-p',cat(HFa,M45,OFRb,lowR1,antR1),[-30,452]);
SG('o-s4-p',cat(HFb,OFRa1,OFRa2,rev(M45)),[-88,436]);
SG('o-s9-p',cat(latR2,lowR2a,rev(L89),rev(OFRa1)),[-114,466],{lmin:12});
SG('o-s8-p',cat(L89,lowR2b,rev(OFRb),rev(OFRa2)),[-86,482]);
/* lewe */
var latL1a=[38,277,48,279,58,284,68,292,78,302,88,315,97,330],latL1b=[97,330,105,347,111,365,116,385,120,405,123,425],
    latL2=[123,425,125,445,126.5,465,127,485,126.5,503,125,512],
    lowL2a=[125,512,117,511,106,505],lowL2b=[106,505,95,500,84,497,72,497,62,498,50,499],lowL1=[50,499,46,498.4,42.5,495],
    antL1a=[42.5,495,43,489,46,483,50,476,53.5,468,54,460],antL1b=[54,460,51.5,451,46,444,38,438,28,433.5,17,430.5],
    antL2a=[17,430.5,9,428,5.6,420,4.4,405,4.2,390,4.8,374,6,362,9,350],antL2b=[9,350,15,336,21,322,26,308,30,296,33.5,285,36,279,38,277],
    OFLa=[123,425,110,438,96,452],OFLb1=[96,452,82,465],OFLb2=[82,465,68,478,58,490,50,499],
    LB=[17,430.5,34,436,52,440,70,444,86,447,96,452];
var OFL=OFLa.concat(OFLb1.slice(2),OFLb2.slice(2));
AP('o-pluco-lewe',cat(latL1a,latL1b,latL2,lowL2a,lowL2b,lowL1,antL1a,antL1b,antL2a,antL2b),{s:'lung',z:-46,la:[106,404],imp:800});
AP('o-plat-gorny-l',cat(latL1a,latL1b,OFLa,OFLb1,OFLb2,lowL1,antL1a,antL1b,antL2a,antL2b),{s:'lobe',z:-45.9,k0:.8,la:[72,368],imp:560});
AP('o-plat-dolny-l',cat(latL2,lowL2a,lowL2b,rev(OFLb2),rev(OFLb1),rev(OFLa)),{s:'lobe',z:-45.9,k0:.8,la:[114,478],imp:560});
AP('o-jezyczek',cat(LB,OFLb1,OFLb2,lowL1,antL1a,antL1b),{s:'lobe',z:-45.88,k0:1.4,fa:0,nohatch:1,la:[66,468],imp:420});
var S13L=[9,350,30,343,55,338,82,336],S12L=[82,336,97,330],S23L=[82,336,95,358,106,382,114,404,120,418,123,425],
    L45=[54,460,62,462,72,464,82,465],L89L=[96,452,101,468,104,486,106,505];
SG('o-s1-l',cat(antL2b,latL1a,rev(S12L),rev(S13L)),[44,302]);
SG('o-s2-l',cat(latL1b,rev(S23L),S12L),[108,370],{lmin:12});
SG('o-s3-l',cat(S13L,S23L,OFLa,rev(LB),antL2a),[58,394]);
SG('o-s4-l',cat(LB,OFLb1,rev(L45),antL1b),[74,452]);
SG('o-s5-l',cat(L45,OFLb2,lowL1,antL1a),[62,480]);
SG('o-s9-l',cat(latL2,lowL2a,rev(L89L),rev(OFLa)),[116,468],{lmin:12});
SG('o-s8-l',cat(L89L,lowL2b,rev(OFLb2),rev(OFLb1)),[88,486]);
/* granice segmentów (przegrody międzysegmentowe – na powierzchni) */
[S13,S12,S23,M45,L89,S13L,S12L,S23L,L45,L89L,LB].forEach(function(P,i){L('o-segmenty',B,P,{s:'segb',z:-45.6,k0:2.4,lab:i===2?1:0,la:.45,lmin:30,lk0:2.8,imp:-40})});
/* szczeliny i brzegi */
L('o-szczelina-pozioma',B,HF,{s:'fiss',z:2.6,k0:.8,la:.62,lmin:30});
L('o-szczelina-skosna',B,OFR,{s:'fiss',z:2.6,k0:.8,la:.42,lmin:30});
L('o-szczelina-skosna',B,OFL,{s:'fiss',z:2.6,k0:.8,lab:0});
L('o-brzeg-przedni',B,rev(cat(antR1,antR2a,antR2b).P),{s:'edge',z:2.6,k0:1.4,la:.62,lmin:30});
L('o-brzeg-przedni',B,cat(rev(antL2b),rev(antL2a)).P,{s:'edge',z:2.6,k0:1.4,lab:0});
L('o-wciecie-sercowe',B,cat(rev(antL1b),rev(antL1a)).P,{s:'edge',z:2.65,k0:1.4,la:.42,lmin:20});
L('o-brzeg-dolny',B,cat(latR2.slice(-4),lowR2a,lowR2b,lowR1).P,{s:'edge',z:2.6,k0:1.4,la:.22,lmin:30});
L('o-brzeg-dolny',B,cat(rev(lowL1),rev(lowL2b),rev(lowL2a)).P,{s:'edge',z:2.6,k0:1.4,lab:0});
/* brzeg dolny z tyłu (do Th10–11, za kopułą przepony) – kreskami */
L('o-brzeg-dolny',B,[-124,507,-117,520,-104,531,-86,538,-64,543,-42,545,-24,543],{s:'hidden',z:2.6,k0:1.4,lab:0});
L('o-brzeg-dolny',B,[125,512,118,525,105,536,86,543,64,548,42,550,24,548],{s:'hidden',z:2.6,k0:1.4,lab:0});
/* szczyt płuca (nad obojczykiem; nakładka), wnęka (rzut, kreskami), zraziki i przegrody międzyzrazikowe (sieć na powierzchni żebrowej) */
A('o-szczyt-pluca',B,[-78,302,-68,292,-58,284,-48,279,-38,277,-36,279,-33.5,285,-30,296,-27,304,-50,305],{s:'lobe',z:-45.7,k0:1.4,fa:0,nohatch:1,noc:1,la:[-50,291],lmin:16,lk0:1.6});
A('o-szczyt-pluca',B,[78,302,68,292,58,284,48,279,38,277,36,279,33.5,285,30,296,27,304,50,305],{s:'lobe',z:-45.7,k0:1.4,fa:0,nohatch:1,noc:1,lab:0});
A('o-wneka-pluca',B,ell(-33,406,8.5,19,-6,14),{s:'cav',z:-45.25,k0:1.4,fa:.25,la:[-33,424],lmin:20,lk0:2});
A('o-wneka-pluca',B,ell(43,402,8.5,19,8,14),{s:'cav',z:-45.25,k0:1.4,fa:.25,lab:0});
(function(){ /* sieć zrazików: łamane z deterministycznym rozrzutem (wygładzane jak bruzdy) */
  function net(x0,x1,y0,y1,st,seed){var G=[],i,j,s=seed;function r(){s=(s*9301+49297)%233280;return s/233280-.5}
    for(j=y0;j<=y1;j+=st){var p=[];for(i=x0;i<=x1;i+=st*.5)p.push(R1o(i+r()*2),R1o(j+r()*3.4));G.push([p,.9,.6])}
    for(i=x0;i<=x1;i+=st){var q=[];for(j=y0;j<=y1;j+=st*.5)q.push(R1o(i+r()*3.4),R1o(j+r()*2));G.push([q,.9,.6])}return G}
  A('o-zraziki-plucne',B,cat(latR1b,latR2,lowR2a,rev(L89),[-98,450,-94,420,-92,390,-90,360,-97,330]).P,{s:'lobe',z:-45.75,k0:2.8,fa:0,nohatch:1,noc:1,grooves:net(-128,-80,336,512,13,7),la:[-110,446],lmin:14,lk0:4.2,D:40});
  A('o-zraziki-plucne',B,cat(latL1b,latL2,lowL2a,rev(L89L),[96,452,94,420,92,390,90,360,97,330]).P,{s:'lobe',z:-45.75,k0:2.8,fa:0,nohatch:1,noc:1,grooves:net(80,128,336,516,13,11),lab:0,D:40});
  [[-110,344,-112,362,-109,380,-112,398],[-118,430,-114,446,-117,462,-113,478],[-104,452,-108,468,-105,484]].forEach(function(P,i){L('o-przegrody-miedzyzrazikowe',B,P,{s:'septum',z:-45.7,k0:4,lab:i?0:1,la:.5,lmin:20,lk0:4.5})})})();

/* ---------------- naczynia płucne (czynnościowe): pień płucny, tt. płucne z częścią międzypłatową, tętnice segmentowe wzdłuż oskrzeli
   (przy wstępujących przyśrodkowo, przy poziomych wzdłuż górnego brzegu, przy zstępujących bocznie), żyły płucne między segmentami ---------------- */
var AO={ink:'a',e0:'open',e1:'round',z:-45.15};
function TA(id,P,r0,r1,o){var q={};for(var k in AO)q[k]=AO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TA('o-pien-plucny',[21,400,20.6,392,19.6,384,17.6,376,14.6,369],9.4,8.6,{z:2.2,e1:'open',la:.3,imp:520,lmin:20});
TA('o-t-plucna-prawa',[12.6,369,4,373,-4,377.6,-11,383,-17.6,388.6,-25,394.6,-32,399.6],6.4,5.6,{z:-3,e0:'open',e1:'open',la:.52,imp:480,lmin:24});
TA('o-t-plucna-lewa',[15.6,367.6,22,364.6,29,365.6,35.6,370,41,376.6,45,384,48,391],5.8,5.2,{z:-3,e0:'open',e1:'open',la:.62,imp:480,lmin:24});
TA('o-czesc-miedzyplatowa-p',[-32,399.6,-36.6,405,-39.4,412,-40.8,420,-41.2,428,-41,436,-40.6,443],4.4,3.6,{k0:1.4,e1:'round',la:.6,lmin:14,lk0:2.4});
TA('o-czesc-miedzyplatowa-l',[48,391,50.4,399,51.6,407,52.2,416,52.2,425,51.8,433,51.2,441],4.2,3.4,{k0:1.4,e1:'round',la:.6,lmin:14,lk0:2.4});
var SA=[ /* tętnice segmentowe; prawe i lewe płaty dolne mają wspólne węzły (gałęzie o tych samych nazwach po obu stronach) */
  ['o-tps-szczytowa-p',[-27,393,-26.6,384,-27.2,374,-28.6,362,-30.4,350,-32.6,338,-35.4,325,-37.6,312],1],
  ['o-tps-przednia-p',[-28,391,-35,384.6,-44,379,-55,381.4,-66,384,-77,386.6,-88,389.6],1],
  ['o-tps-tylna-gorna-p',[-27.6,386,-33,374,-40,364.6,-48,358,-58,353,-68,349,-80,345],1],
  ['o-tps-tylna-dolna-p',[-37.4,405,-45,396,-54,387,-63,378,-72,370,-80,364],1],
  ['o-tps-plata-srodkowego',[-40.6,416,-44.6,419,-48.6,422.4],1],
  ['o-tps-boczna',[-48.6,422.4,-55,425.6,-63,430.4,-72,435.6,-80,440.6,-88,445.6],1],
  ['o-tps-przysrodkowa',[-48.6,422.4,-49.4,430,-50.8,438,-52,446.6,-52.4,455,-52.4,463,-52,471],1],
  ['o-tps-gorna-pd',[-40.4,414,-46,409.6,-52,406.4,-60,404.4,-67,402.4,-74,400.4],1],
  ['o-tps-podst-przysrodkowa',[-41,436,-35,440,-30.6,446,-28.6,454,-27,463,-25,472,-23,480],1],
  ['o-tps-podst-przednia',[-41,440,-42.6,447,-45.6,455,-50,463,-54.6,471,-58.4,479,-61.6,486],1],
  ['o-tps-podst-boczna',[-41,441,-46,445,-53,450,-62,457,-71,464.6,-80,471.6,-88,478],1],
  ['o-tps-podst-tylna',[-40.6,443,-40,452,-40.4,461,-41.2,470,-42,479,-42.6,488],1],
  ['o-tps-szczytowa-l',[41,377,42.6,368,43.6,357,44,345,43.8,333,43.2,321,42,309,41,301],1],
  ['o-tps-tylna-l',[45,383,48,372,54,364,62,357.6,71,352,80,346.6,88,342],1],
  ['o-tps-przednia-zstepujaca',[42,380,47,386,52,392,57,398,62,402.6,67,406],1],
  ['o-tps-przednia-boczna',[44.6,382,50,378.6,58,376,67,378.6,76,381.6,85,384,93,386],1],
  ['o-tps-jezyczka-gorna',[51.6,404,57,408,64,412.6,72,418.6,80,424.6,86,429.6,92,434.6],1],
  ['o-tps-jezyczka-dolna',[51.8,409,57,416,59,425,59.8,435,60.2,445,60.2,455,60,465],1],
  ['o-tps-gorna-pd',[51.6,398,57,397,63,397,69,396.4,75,395.6,81,394.6],0],
  ['o-tps-podst-przysrodkowa',[51.4,430,47.6,437,45,445,43.6,454,42.6,463,41.6,472,40.6,481],0],
  ['o-tps-podst-przednia',[51.8,433,54,442,56.6,450,60,458,63.4,467,66,476,68,485],0],
  ['o-tps-podst-boczna',[52,437,57,443,63,449.4,70,456,77,462.6,86,471,95,481],0],
  ['o-tps-podst-tylna',[51.2,441,51.2,450,52,459,53.4,468,54.6,477,55.6,486,56.6,494],0]];
SA.forEach(function(a){TA(a[0],a[1],1.25,.8,{k0:3,lab:a[2],la:.68,lmin:34,lk0:4.2,imp:-90})});
/* żyły płucne (wnęka: najbardziej do przodu i najniżej) i ich dopływy międzysegmentowe; odcinek przy przedsionku jak na mapie żył */
var VO={ink:'v',e0:'open',e1:'round',z:-45.12};
function TV(id,P,r0,r1,o){var q={};for(var k in VO)q[k]=VO[k];for(k in o||{})q[k]=o[k];T(id,B,P,r0,r1,q)}
TV('o-z-plucna-gorna',[-6,405.6,-14,404.8,-22,404,-30,403],3.4,3.1,{k0:2.4,e1:'open',la:.5,lmin:16,lk0:2.4});
TV('o-z-plucna-gorna',[24,403,30,402,36,401,42,400],3.2,2.9,{k0:2.4,e1:'open',lab:0});
TV('o-z-plucna-dolna',[-6,420.2,-14,421.4,-22,422.6,-29,423.6],3.1,2.8,{k0:2.4,e1:'open',la:.5,lmin:16,lk0:2.4});
TV('o-z-plucna-dolna',[24,417.5,30,418.4,36,419.4,41,420.4],3,2.7,{k0:2.4,e1:'open',lab:0});
var SV=[
  ['o-zms-gorne',[-30,403,-38,398,-44.6,390,-49.4,380,-52.4,368,-55,356,-58.6,344],1,1.7],
  ['o-zms-gorne',[-30,403.4,-40,401,-51,398.6,-62,397.4,-73,398,-84,400,-94,403],0,1.6],
  ['o-zms-plata-srodkowego',[-29.6,404,-35,416,-42,428,-50,438.6,-57,448,-63,458,-67,466],1,1.5],
  ['o-zpd-pien-gorny',[-29,423.6,-38,420.4,-47,418.4,-56,417,-65,415.6,-74,414.4,-82,413.6],1,1.6],
  ['o-zpd-pien-dolny',[-29,423.8,-28.6,433,-28.4,442,-28.4,452,-28.6,462,-28.6,472,-28.6,482],1,1.6],
  ['o-zms-dolne',[-28.6,446,-35,451,-42,457,-49,463.6,-56.6,470,-65,476,-74,482],1,1.4],
  ['o-zms-gorne',[42,400,48,391,51.4,381,53.6,370,55.6,359,58.6,348,62,338],0,1.6],
  ['o-zms-gorne',[42,400.4,52,397,62,395,72,394,82,394.4,92,395.6],0,1.5],
  ['o-zms-jezyczka',[41.6,401,46,412,51,424,56.6,436,63,448,70,458,76,466],1,1.5],
  ['o-zpd-pien-gorny',[41,420.4,50,415.6,58,413.4,66,411.6,74,410,82,409],0,1.5],
  ['o-zpd-pien-dolny',[41,420.6,44.4,430,46,440,46.8,450,47.2,460,47.4,470,47.6,480],0,1.5],
  ['o-zms-dolne',[46.6,446,54,452,61,458,68,464.6,76,471,84,477,92,483],0,1.4]];
SV.forEach(function(a){TV(a[0],a[1],a[3]*.72,.75,{k0:3,lab:a[2],la:.7,lmin:34,lk0:4.2,imp:-90})});

/* ---------------- naczynia oskrzelowe (odżywcze): gałęzie oskrzelowe tylne z aorty piersiowej (za oskrzelami – kreskami), przednie z t. piersiowej
   wewnętrznej; żyły oskrzelowe do ż. nieparzystej (prawa) i do układu żż. nieparzystych / ż. ramienno-głowowej (lewa) ---------------- */
TA('o-gg-oskrzelowe-tylne',[22,393,17,389,10,386,3,383.6,-4,384.6,-10,388,-16,393,-21,399,-25,406],.75,.6,{k0:4,hid:1,z:-8.3,la:.72,lmin:24,lk0:4.5});
TA('o-gg-oskrzelowe-tylne',[22,394,26,393.4,31,394.6,36,397,40,401],.75,.6,{k0:4,hid:1,z:-8.3,lab:0});
TA('o-gg-oskrzelowe-tylne',[21,397,25,399.6,30,401,35,403.6,39,407],.7,.55,{k0:4,hid:1,z:-8.3,lab:0});
TA('o-gg-oskrzelowe-przednie',[-31,410,-27,404,-22,398.4,-18,393,-14.6,387.6],.7,.55,{k0:4,z:-8.15,la:.4,lmin:16,lk0:4.5});
TA('o-gg-oskrzelowe-przednie',[31,414,29,407,27,400,25,394.6],.7,.55,{k0:4,z:-8.15,lab:0});
TV('o-zz-oskrzelowe',[-17,371,-20.6,367,-24,363.6,-27.6,360.6],.75,.6,{k0:4,z:-8.14,la:.5,lmin:12,lk0:4.5});
TV('o-zz-oskrzelowe',[36,382,30,379.4,24,377.4,18,376,14.6,375.4],.7,.55,{k0:4,z:-8.14,lab:0});

/* ---------------- węzły chłonne (6 grup wg Bochenka) ---------------- */
function nodes(id,L,o){L.forEach(function(q,i){var p={s:'node',z:-8,k0:3.4,lab:i?0:1,la:[q[0],q[1]],lmin:4,lk0:3.8,st:.2,D:1.2,imp:-30};for(var k in o||{})p[k]=o[k];
  A(id,B,ell(q[0],q[1],q[2]||1.8,q[3]||1.3,q[4]||0,12),p)})}
nodes('o-wezly-tchawicze',[[-12.6,296,1.7,1.3,80],[-13.2,311,1.9,1.4,80],[-13.8,326,1.8,1.3,80],[12.4,302,1.6,1.2,-80],[12.1,320,1.8,1.3,-80],[11.4,338,1.6,1.2,-80]]);
nodes('o-wezly-tchawiczo-oskrzelowe-gorne',[[-16.2,355,2.2,1.6,60],[-19.6,363.6,1.9,1.4,40],[11.8,354.6,1.9,1.4,-60],[15.6,361,1.6,1.2,-40]]);
nodes('o-wezly-tchawiczo-oskrzelowe-dolne',[[0.6,380,2.3,1.6,0],[4.4,385.6,1.9,1.4,30],[-2.6,385,1.8,1.3,-30]]);
nodes('o-wezly-oskrzelowo-plucne',[[-22.6,383.6,1.9,1.4,30],[-26,409,2,1.5,70],[-32.4,428,1.8,1.3,60],[38.6,381,1.8,1.3,-30],[40.4,397.6,1.9,1.4,-60],[44,414,1.7,1.2,-60]],{z:-45.05});
nodes('o-wezly-plucne',[[-44.4,371,1.3,1,20],[-56,404,1.2,.9,0],[-44,434,1.3,1,40],[-34,446,1.2,.9,70],[52,366,1.2,.9,-20],[60,404,1.2,.9,0],[52,428,1.3,1,-40]],{z:-45.05,k0:4});
nodes('o-wezly-wiezadla-plucnego',[[-23.4,454,1.4,1,80],[-22.6,466,1.2,.9,80],[33.4,456,1.3,1,-80]],{z:-45.3,hid:1,k0:4});

/* ---------------- opłucna: worki ścienne, osklepek z błoną nadopłucnową, części, zachyłki, przestrzenie dopełniające, linie graniczne ---------------- */
var plRlat=[-38,272.5,-50,274.5,-61,280,-72,288,-83,299,-93,313,-102,329,-110,347,-116,366,-121,386,-125,407,-128,428,-130,450,-131,472,-131.5,495,-131,520,-130,540,-128,557],
    plRlow=[-128,557,-118,552,-108,548,-98,544,-86,537,-72,530,-58,523,-45,516,-34,510,-24,505,-15,501,-8,499.5],
    plRant=[-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5,346,-12,332,-20,318,-25,305,-29,293,-33,282,-36,275,-38,272.5],
    plLlat=[38,272.5,50,274.5,61,280,72,288,83,299,93,313,102,329,110,347,116,366,121,386,125,407,128,428,130,450,131,472,131.5,495,131.5,520,130.5,542,128.5,562],
    plLlow=[128.5,562,118,557,108,552,97,546,86,540,74,532,62,523,52,515,45,508],
    plLant=[45,508,40,503,37,494,34,483,30,471,25,459,18,448,10,439,4,432,3,400,2.6,370,2,358,5,346,12,332,20,318,25,305,29,293,33,282,36,275,38,272.5];
AP('o-oplucna-scienna',cat(plRlat,plRlow,plRant),{s:'pleura',z:-47.5,la:[-130,470],imp:300,lmin:30});
AP('o-oplucna-scienna',cat(plLlat,plLlow,plLant),{s:'pleura',z:-47.5,lab:0});
/* opłucna żebrowa – nakładka (worek bez osklepka) */
AP('o-oplucna-zebrowa',cat(plRlat.slice(8),plRlow,sub(plRant,-8,499.5,-25,305),[-25,305,-55,304,-83,299]),{s:'pleura',z:-47.45,k0:1.4,fa:0,nohatch:1,noc:1,la:[-130,520],lmin:30,lk0:2});
AP('o-oplucna-zebrowa',cat(plLlat.slice(8),plLlow,sub(plLant,45,508,25,305),[25,305,55,304,83,299]),{s:'pleura',z:-47.45,k0:1.4,fa:0,nohatch:1,noc:1,lab:0});
/* osklepek (nad otworem górnym klatki) i błona nadopłucnowa (wzmacnia go) */
A('o-osklepek-oplucnej',B,[-29,293,-33,282,-36,275,-38,272.5,-50,274.5,-61,280,-72,288,-83,299,-60,303.4,-40,302.6],{s:'pleura',z:-47.4,k0:1.4,la:[-58,287],lmin:20,lk0:1.8,cn:[0,7]});
A('o-osklepek-oplucnej',B,[29,293,33,282,36,275,38,272.5,50,274.5,61,280,72,288,83,299,60,303.4,40,302.6],{s:'pleura',z:-47.4,k0:1.4,lab:0,cn:[0,7]});
both(function(s){A('o-blona-nadoplucnowa',B,XS(band([29.6,290.6,33.4,279.6,36.4,272.8,38.4,270.2,50.4,272.2,61.6,277.8,72.6,285.8,83.6,296.8],1.4,1.8),s),{s:'lig',z:-47.3,k0:3,lab:s<0?1:0,la:[s*62,276.2],lmin:8,lk0:3.4,st:.3})});
/* opłucna śródpiersiowa (pasmo wzdłuż przedniej linii granicznej – przejście w ścianę boczną śródpiersia) i przeponowa (na kopule przepony, kropkami) */
A('o-oplucna-srodpiersiowa',B,band([-21.6,319,-13.6,333,-6.6,347,-1.6,359,-0.8,371,-0.6,400,-0.6,430,-1.6,450,-3,470,-5.4,487.6,-9,498.6],2.4,2.4),{s:'mem',z:-47.2,k0:2.4,fa:.7,la:[-1.5,394],lmin:20,lk0:2.8});
A('o-oplucna-srodpiersiowa',B,band([21.6,319,13.6,333,6.6,347,3.6,359,4.2,371,4.6,400,5.4,431,11,437.6,19,446.6,26.4,458,31.4,470.4,35.4,482.6,38.4,493.4,41.4,502],2.4,2.4),{s:'mem',z:-47.2,k0:2.4,fa:.7,lab:0});
A('o-oplucna-przeponowa',B,band([-127,547,-119,524,-110,505,-100,490,-88,478,-74,470.4,-60,468.4,-46,472,-32,479,-18,487],2.2,2.2),{s:'mem',z:-13,k0:2.4,hid:1,fa:.55,la:[-86,476],lmin:20,lk0:2.8});
A('o-oplucna-przeponowa',B,band([127,553,120,532,111,514,100,500,86,490,70,484,56,484.6,44,488.6,32,492],2.2,2.2),{s:'mem',z:-13,k0:2.4,hid:1,fa:.55,lab:0});
/* opłucna płucna (trzewna) – pokrywa powierzchnię płuca; pasmo wzdłuż brzegu bocznego */
A('o-oplucna-plucna',B,band(cat(latR1a,latR1b,latR2).P,1.6,1.6),{s:'mem',z:-45.7,k0:3,fa:.6,la:[-121,396],lmin:14,lk0:3.4});
A('o-oplucna-plucna',B,band(cat(latL1a,latL1b,latL2).P,1.6,1.6),{s:'mem',z:-45.7,k0:3,fa:.6,lab:0});
/* zachyłki: żebrowo-przeponowy (między brzegiem dolnym płuca a dolną granicą opłucnej), żebrowo-śródpiersiowy przedni */
AP('o-zachylek-zebrowo-przeponowy',cat(rev(cat(latR2.slice(-6),lowR2a,lowR2b,lowR1).P),[-126.5,485,-131.3,485,-131.5,495,-131,520,-130,540,-128,557],plRlow,[-8,499.5,-8,493]),{s:'rec',z:-13.5,la:[-112,532],lmin:20});
AP('o-zachylek-zebrowo-przeponowy',cat(rev(lowL1),rev(lowL2b),rev(lowL2a),[125,512,126.5,503,127,485,131.3,485,131.5,495,131.5,520,130.5,542,128.5,562],plLlow,[45,508,40,503,42.5,495]),{s:'rec',z:-13.5,lab:0});
AP('o-zachylek-zebrowo-srodpiersiowy-przedni',cat([-5.6,360,-4.2,372,-3.5,390,-3,410,-3,430],rev(antR1),[-8,493,-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5.6,360]),{s:'rec',z:-13.5,k0:1.4,lab:0});
AP('o-zachylek-zebrowo-srodpiersiowy-przedni',cat([6,362,4.8,374,4.2,390,4.4,405,5.6,420,9,428,17,430.5],rev(antL1b),rev(antL1a),[42.5,495,40,503,37,494,34,483,30,471,25,459,18,448,10,439,4,432,3,400,2.6,370,2,358,6,362]),{s:'rec',z:-13.5,k0:1.4,la:[30,452],lmin:16,lk0:1.6});
/* przestrzenie dopełniające: części zachyłków, w które płuco wsuwa się we wdechu (brzeg dolny we wdechu ok. 1 żebro niżej; przy wcięciu sercowym) */
AP('o-przestrzenie-dopelniajace',cat(rev(cat(latR2.slice(-4),lowR2a,lowR2b,lowR1).P),[-126,500,-126.6,515,-126.5,530,-120,531,-110,529,-98,525,-86,520,-72,515,-60,511,-46,507,-36,504,-24,501,-10,498,-8,493]),{s:'rec',z:-13.4,k0:2.4,hang:-45,la:[-70,505],lmin:16,lk0:2.8,a:.9});
AP('o-przestrzenie-dopelniajace',cat(rev(lowL1),rev(lowL2b),rev(lowL2a),[125,512,126.6,524,125,533,117,531,106,526,95,521,84,517,72,512,62,509,52,506,44,502,42.5,495]),{s:'rec',z:-13.4,k0:2.4,hang:-45,lab:0,a:.9});
AP('o-przestrzenie-dopelniajace',cat(rev(antL1b),rev(antL1a),[42.5,495,39,493,40,486,42,479,45,471,46,462,44,454,39,447,31,441,22,436,14,433,17,430.5]),{s:'rec',z:-13.4,k0:2.4,hang:-45,lab:0,a:.9});
/* linie graniczne opłucnej */
L('o-przednia-linia-graniczna',B,[-20,318,-12,332,-5,346,0,358,0.8,370,1,400,1,430,0,450,-1.5,470,-4,488,-8,499.5],{s:'border',z:2.6,la:.74,lmin:30});
L('o-przednia-linia-graniczna',B,[20,318,12,332,5,346,2,358,2.6,370,3,400,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508],{s:'border',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,rev(plRlow),{s:'border',z:2.6,la:.5,lmin:30});
L('o-dolna-linia-graniczna',B,rev(plLlow),{s:'border',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,[-128,557,-123,570,-112,580,-96,590,-76,597,-54,601,-32,604,-18,605],{s:'hidden',z:2.6,lab:0});
L('o-dolna-linia-graniczna',B,[128.5,562,123,575,112,585,96,594,76,600,54,604,32,607,18,608],{s:'hidden',z:2.6,lab:0});
A('o-trojkat-grasiczy',B,[-20,318,20,318,12,332,5,346,2,358,1,359.4,0,358,-5,346,-12,332],{s:'cav',z:-44.6,k0:1.4,la:[0,334],lmin:16,lk0:1.6,cn:[0,1,5]});
A('o-trojkat-osierdziowy',B,[1,430,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508,20,506,-8,499.5,-4,488,-1.5,470,0,450],{s:'cav',z:-44.6,k0:1.4,la:[16,480],lmin:16,lk0:1.6,cn:[0,1,9,11]});
/* linie orientacyjne (rzut na przednią ścianę klatki) */
both(function(s){L('o-linia-przymostkowa',B,XS([45,300,45,560],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.1,lk0:1.2});
  L('o-linia-sutkowa',B,XS([86,300,86,570],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.06,lk0:1.2});
  L('o-linia-pachowa',B,XS([134,370,134,590],s),{s:'proj',z:2.6,k0:1,lab:s<0?1:0,la:.94,lk0:1.2})});
/* śródpiersie (między workami opłucnej, za mostkiem, nad przeponą) */
A('o-srodpiersie',B,[-20,318,20,318,12,332,5,346,2,358,2.6,370,3,400,4,432,10,439,18,448,25,459,30,471,34,483,37,494,40,503,45,508,30,512,0,514,-8,499.5,-4,488,-1.5,470,0,450,1,430,1,400,0.8,370,0,358,-5,346,-12,332],
  {s:'hid',z:-47.6,la:[22,500],imp:200,lmin:40,cn:[0,1]});
})();

/* =====================================================================================================================
   TABLICE (tylko to, czego nie widać na rycinie ciała od przodu): Q jama nosowa, R krtań, S płuca, T opłucna – kolumna x=1960 po tablicach żył.
   plate(id, x, y, s, w, h, klucz, kółko): tytuł = nazwa węzła-klucza. Widoki na tablicy przesuwa i skaluje VW(ramka, dx, dy, skala, grupa podpisów, prefiks).
   ===================================================================================================================== */
function VW(f,ox,oy,sc,lg,pre,wf){
  function p(P){var o=[];for(var i=0;i<P.length;i+=2){var x=P[i],y=P[i+1];if(wf){var w=wf(x,y);x=w[0];y=w[1]}o.push(R1o(ox+x*sc),R1o(oy+y*sc))}return o}
  function q(o){o=o||{};var r={};for(var k in o)r[k]=o[k];if(r.la&&r.la.length===2)r.la=p(r.la);if(r.grooves)r.grooves=r.grooves.map(function(G){return [p(G[0]),G[1]*sc,G[2]*sc]});
    if(r.fib)r.fib=r.fib.map(p);if(r.D!=null)r.D=r.D*sc;if(r.lg!=null&&pre)r.lg=pre+r.lg;else if(r.lg==null&&lg)r.lg=lg;return r}
  return {p:p,A:function(id,fr,P,o){A(id,f,p(P),q(o))},L:function(id,fr,P,o){L(id,f,p(P),q(o))},
    M:function(id,fr,x,y,r,o){var c=p([x,y]);M(id,f,c[0],c[1],r*sc,q(o))},T:function(id,fr,P,r0,r1,o){T(id,f,p(P),r0*sc,r1*sc,q(o))},
    org:function(fr,kind,P,o){org(f,kind,p(P),q(o))},ot:function(fr,kind,P,r0,r1,o){ot(f,kind,p(P),r0*sc,r1*sc,q(o))}}}
plate('Q',1960,-56,1.3,400,262,'o-jama-nosowa',['body',0,128,22]);
plate('R',1960,330,1.3,350,330,'o-krtan',['body',0,252,20]);
plate('S',1960,810,1.3,350,276,'o-pluca',['body',-74,440,24]);
plate('T',1960,1224,1.3,340,280,'o-oplucna',['body',-112,542,16]);
/* chip „Układ oddechowy”: drogi oddechowe na rycinie ciała (od nosa do przepony); tablice – przez kółka i panel */
R.odd=[-150,62,150,618];R.oddW=[-150,62,150,618];

/* ----- Q: jama nosowa – (a) ściana boczna z błoną śluzową, (b) po odcięciu małżowin (ujścia), (c) przegroda – szkielet, (d) przegroda z błoną śluzową,
   (e) przekrój czołowy jamy nosowej i zatok, (f) rzut boczny zatok z ujściami, (g) nos zewnętrzny z boku, (h) od dołu, (i) błona śluzowa (mikro) ----- */
/* ----- R: jama nosowa (przekrój strzałkowy; przód po lewej): (a) prawa ściana boczna z błoną śluzową, widok od strony lewej,
   (b) po odcięciu małżowiny środkowej i dolnej – ujścia zatok i przewodu nosowo-łzowego, (c) przegroda nosa po usunięciu błony śluzowej,
   (d) przegroda z błoną śluzową: okolica węchowa i oddechowa, tętnice przegrody ----- */
(function(){var f='Q';
  function O(ox,oy,P){return P.map(function(v,i){return R1o(i%2?v+oy:v+ox)})}
  function oo(ox,oy,o){if(o.la&&o.la.length===2)o.la=[o.la[0]+ox,o.la[1]+oy];if(o.grooves)o.grooves=o.grooves.map(function(G){return [O(ox,oy,G[0]),G[1],G[2]]});return o}
  function Ao(id,ox,oy,P,o){A(id,f,O(ox,oy,P),oo(ox,oy,o||{}))}
  function Lo(id,ox,oy,P,o){L(id,f,O(ox,oy,P),o||{})}
  function Mo(id,ox,oy,x,y,r,o){M(id,f,x+ox,y+oy,r,o||{})}
  var SEC={z:-8.6,a:1,D:.9,sw:[.5,1.1]};
  function ctx(ox,oy){
    org(f,'skin',O(ox,oy,[0,24,10,18,22,9,20,20,14,30,8,39,4,46,6,53,10,58,16,60,17,68,15,84,0,84]),{z:-9.2,a:.4,D:5});
    org(f,'bone',O(ox,oy,[0,0,34,0,34,10,28,13,22,10,10,15,0,15]),SEC);
    org(f,'bone',O(ox,oy,[20,9,26,12,18,30,12,32,14,24]),SEC);
    org(f,'bone',O(ox,oy,[30,10.4,62,10.4,62,13.4,30,13.4]),SEC);
    org(f,'bone',O(ox,oy,[34,2,37,2,39,10.4,32,10.4]),SEC);
    org(f,'bone',O(ox,oy,[62,8,92,6,100,18,100,36,90,42,80,40,70,30,64,20]),SEC);
    org(f,'bone',O(ox,oy,[14,64,84,62,88,66,84,69,16,70,10,68]),SEC);
    org(f,'muscle',O(ox,oy,[84,63,92,65,100,72,102,79,96,81,88,74,82,68]),{z:-8.6,a:.85,D:2.5});
    org(f,'muscle',O(ox,oy,[100,36,110,40,116,50,116,84,102,84,101,70,99,52]),{z:-8.7,a:.7,D:3});
    org(f,'fat',O(ox,oy,[100,37,107,39,110,44,105,47,100,44]),{z:-8.5,a:.7,D:2})}
  var WALL=[18,40,22,22,30,15,38,13.4,62,13.4,68,18,76,28,84,37,92,39,94,64,80,64,40,65,22,64,16,58,16,48];
  /* --- (a) ściana boczna z małżowinami --- */
  ctx(0,0);
  Ao('o-zatoka-czolowa',0,0,[6,2,22,1.5,28,6,24,10,12,11,6,8],{s:'sinus',z:-8,la:[16,6],lmin:14});
  Ao('o-zatoka-klinowa',0,0,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,la:[82,22]});
  Ao('o-sciana-boczna',0,0,WALL,{s:'muc',z:-7.6,D:9,la:[24,32],lmin:20});
  Ao('o-sciana-gorna',0,0,[24,20,30,15,38,13.4,62,13.4,68,18,76,28,73.5,29,66,20,61,16,38,16.2,32,17.4,26,22],{s:'cav',z:-7.4,fa:.9,la:[50,14.8],lmin:10});
  Ao('o-sciana-dolna',0,0,[22,62.2,40,63,80,62,93.6,62,93.8,64,80,64,40,65,22,64],{s:'cav',z:-7.4,fa:.9,la:[58,63.5],lmin:10});
  Ao('o-przedsionek-nosa',0,0,[10,44,18,38,27,41,30,50,26,58,16,60,10,55,8,50],{s:'nose',z:-7.3,fa:.75,la:[18,52]});
  Ao('o-zachylek-wierzcholka-nosa',0,0,[5.5,44,9,41.5,12,45,9,49,6,48],{s:'meat',z:-7.2,la:[8.5,45.5],lmin:5});
  Lo('o-prog-nosa',0,0,[11,42,17,37.6,23,37.8,28,40.6],{s:'edge',z:-7,la:.6});
  Lo('o-rowek-wechowy',0,0,[18,37,21,29,25,21,31,15.4],{s:'groove',z:-7,la:.5});
  Ao('o-grobla-nosa',0,0,[33,34,37,30.5,41,33,39,38],{s:'muc',z:-7.1,la:[37,34],lmin:6,D:2});
  Ao('o-przedsionek-przewodu-srodkowego',0,0,[29,38,36,37,42,41,40,46,32,47,27,43],{s:'meat',z:-7.15,la:[34,42],lmin:8});
  Ao('o-przewod-dolny',0,0,[32,56.6,58,57.6,80,57.6,90,57.6,93,62,80,63,50,63.4,30,62.4],{s:'meat',z:-7.2,la:[56,60.6],lmin:10});
  Ao('o-przewod-srodkowy',0,0,[42,43,62,43.6,80,43.6,86,46,86,49,72,48.4,56,48.4,40,48.4,36,46],{s:'meat',z:-7.2,la:[64,46.2],lmin:10});
  Ao('o-przewod-gorny',0,0,[60,29.6,72,31,78,29.6,81,33,72,34,62,33.4],{s:'meat',z:-7.2,la:[72,32.4],lmin:8});
  Ao('o-zachylek-klinowo-sitowy',0,0,[69.4,21.4,73.4,26.4,77,30.4,80.6,34.4,83.4,37.4,80.4,37,76.6,33.6,73.6,30,70.4,26,68.2,22.6],{s:'meat',z:-7.15,la:[77,32.6],lmin:8});
  Ao('o-przewod-nosowo-gardlowy',0,0,[86,39,92,39.5,93.6,62,88,62,90,55,87,46],{s:'meat',z:-7.15,la:[90,50],lmin:8});
  Ao('o-nozdrza-tylne',0,0,[92,38,96,37.5,97.6,62,93.6,62],{s:'hole',z:-7.1,la:[95,50],lmin:6});
  Ao('o-malzowina-dolna',0,0,[30,51,40,47.6,56,46.6,72,46.6,84,47.6,90,51.5,88,56,78,57,58,57,42,57,32,56],{s:'concha',z:-6.9,la:[60,52]});
  Ao('o-malzowina-srodkowa',0,0,[40,40,50,35,64,33,76,34,82,37,84,40.5,78,43,62,43.4,48,43.2],{s:'concha',z:-6.9,la:[62,38.5]});
  Ao('o-malzowina-gorna',0,0,[58,24.5,65,21.8,70.6,23.2,72.6,26.6,69.6,29.6,62,29.5],{s:'concha',z:-6.9,la:[65.4,25.8]});
  Ao('o-okolica-wechowa',0,0,[54,15.6,66,14.4,78,18,83,30,74,31,60,30.5,56,26],{s:'olf',z:-6.7,fa:.5,nohatch:1,la:[57,19],lmin:10});
  Ao('o-sploty-jamiste',0,0,[38,49.4,56,48.6,74,48.6,86,50.4,86,54.6,74,55.4,56,55.6,38,54.8],{s:'meat',z:-6.6,fa:0,nohatch:1,la:[46,53.6],lmin:10,
    grooves:[[[40,51,52,52.5,64,51,76,52.6,84,51.6],1.2,1],[[42,53.6,56,53,70,54,82,53.2],1.2,1]]});
  Mo('o-ujscie-gardlowe-trabki',0,0,105,50,2.2,{z:-6.5,ry:1.4,rot:-20,la:.5});
  Ao('o-gardlo',0,0,[97,36,108,36,114,46,115,82,101,82,99,66,98,50],{s:'hid',z:-7.9,la:[108,70],lmin:12});
  Mo('o-otwor-klinowo-podniebienny',0,0,85,38.5,1.4,{z:-6.4,la:.5});
  [[85,38.5,76,40,64,41,52,41.4],[85,38.5,80,46,70,50,56,51,44,51.4],[85,38.5,82,42,76,44.6]].forEach(function(P,i){Lo('o-naczynia-jamy-nosowej',0,0,P,{s:'lung',ink:'a',z:-6.3,w:1.1,lab:i?0:1,la:.4})});
  [[36,13.6,38,20,40,30,41,36],[56,13.6,58,18,62,22,66,24]].forEach(function(P){Lo('o-naczynia-jamy-nosowej',0,0,P,{s:'lung',ink:'a',z:-6.3,w:1.1,lab:0})});
  /* --- (b) po odcięciu małżowiny środkowej i dolnej --- */
  var bx=118;ctx(bx,0);
  Ao('o-sciana-boczna',bx,0,WALL,{s:'muc',z:-7.6,D:9,lg:'b',lab:0});
  Ao('o-malzowina-gorna',bx,0,[58,24.5,65,21.8,70.6,23.2,72.6,26.6,69.6,29.6,62,29.5],{s:'concha',z:-6.9,lg:'b',lab:0});
  Ao('o-malzowina-srodkowa',bx,0,[40,35.4,52,33.4,64,32.4,76,33.2,84,35.4,84,37.6,76,36,64,35,52,36,42,37.6],{s:'sec',z:-6.9,lg:'b',la:[60,34.6],lmin:6});
  Ao('o-malzowina-dolna',bx,0,[28,48,40,46.4,56,45.8,72,45.8,86,46.6,90,48.6,86,49.4,72,48.6,56,48.6,40,49.2,30,50],{s:'sec',z:-6.9,lg:'b',la:[58,47.4],lmin:6});
  Ao('o-przewod-srodkowy',bx,0,[34,38,46,37,64,36,80,37,86,40,86,46,72,45,54,45,40,45.6,32,44],{s:'meat',z:-7.1,fa:.55,lg:'b',lab:0,nohatch:1});
  Ao('o-zachylek-przedni',bx,0,[32,38.4,38,34,44,31.6,46,34,42,38.6,36,41],{s:'meat',z:-6.95,la:[39,36],lmin:7});
  Ao('o-grobla-nosa',bx,0,[30,33,34,29.5,38,31.6,35,36],{s:'muc',z:-7.0,lg:'b',lab:0,D:2});
  Ao('o-puszka-sitowa',bx,0,[50,37.6,56,36.6,64,37,70,38.4,70,40.8,64,41.6,56,41.2,50,40],{s:'concha',z:-6.85,la:[60,39.2],D:2.2});
  Ao('o-wyrostek-haczykowaty',bx,0,[40,38.2,44,39,52,42.6,62,43.6,70,43.4,70,44.4,62,44.8,52,44,44,41,39,39.6],{s:'concha',z:-6.85,la:[56,43.6],lmin:6,D:1.2});
  Lo('o-rozwor-polksiezycowaty',bx,0,[41,38.4,46,40,52,41.8,60,42.6,68,42.4,72,41.6],{s:'groove',z:-6.7,la:.35,w:1.2});
  Ao('o-lejek-sitowy',bx,0,[44,39,52,41.6,60,42.2,64,42.1,60,41.4,52,40.6,46,38.8],{s:'hole',z:-6.75,la:[54,41],lmin:6,nohatch:1});
  Mo('o-ujscie-zatoki-czolowej',bx,0,42.6,36.4,1.1,{z:-6.2,la:.5});
  Mo('o-otwor-zatoki-szczekowej',bx,0,60.5,42.4,1.2,{z:-6.2,ry:.7,la:.5});
  Mo('o-komorki-sitowe-przednie',bx,0,57,37.2,.8,{z:-6.2,la:.5});
  Mo('o-komorki-sitowe-przednie',bx,0,63,37.6,.7,{z:-6.2,lab:0});
  Mo('o-otwor-komorek-sitowych-tylnych',bx,0,70,31.6,.9,{z:-6.2,la:.5});
  Mo('o-otwor-zatoki-klinowej',bx,0,79.2,30.4,1.2,{z:-6.2,la:.5});
  Ao('o-ciemiaczko-tylne',bx,0,[66,44.6,72,44.4,76,45.2,74,46.8,68,46.8],{s:'meat',z:-6.9,la:[71,45.8],lmin:6});
  Ao('o-ciemiaczko-przednie',bx,0,[44,42.2,48,43.6,47,45,43,44.4],{s:'meat',z:-6.9,la:[45.6,43.6],lmin:5});
  Ao('o-przewod-dolny',bx,0,[30,50.4,56,49.4,80,49.4,90,49.6,92,62,80,63,50,63,30,62],{s:'meat',z:-7.1,fa:.5,lg:'b',lab:0,nohatch:1});
  Mo('o-otwor-nosowo-lzowy',bx,0,38.4,52.8,1.2,{z:-6.2,ry:.6,rot:30,la:.5});
  Lo('o-fald-lzowy',bx,0,[35.6,51.6,37.6,54,40.6,54.6],{s:'edge',z:-6.1,la:.6});
  Mo('o-otwor-klinowo-podniebienny',bx,0,85,38.5,1.4,{z:-6.4,lg:'b',lab:0});
  Mo('o-ujscie-gardlowe-trabki',bx,0,105,50,2.2,{z:-6.5,ry:1.4,rot:-20,lg:'b',lab:0});
  Ao('o-zatoka-klinowa',bx,0,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'b',lab:0});
  Ao('o-zatoka-czolowa',bx,0,[6,2,22,1.5,28,6,24,10,12,11,6,8],{s:'sinus',z:-8,lg:'b',lab:0});
  /* --- (c) przegroda nosa po usunięciu błony śluzowej --- */
  var cy=86;ctx(0,cy);
  Ao('o-blaszka-pionowa',0,cy,[36,13.4,62,13.4,66,18,62,30,56,36,48,40,40,34,34,26,30,18],{s:'sec',z:-7.6,la:[50,22],lmin:8,grooves:[[[44,18,48,30],1.5,1.2]]});
  Ao('o-lemiesz',0,cy,[48,40,56,36,64,31,72,32,80,38,86,62,58,62,46,54],{s:'sec',z:-7.6,la:[68,50],lmin:8});
  Ao('o-przegroda-nosa',0,cy,[20,16,30,14,62,13.4,66,18,72,32,80,38,86,62,30,62,14,62,6,58,6,50,14,46,16,30],{s:'hid',z:-7.7,la:[12,40],lmin:12});
  Ao('o-czesc-kostna',0,cy,[36,13.4,62,13.4,66,18,64,31,72,32,80,38,86,62,58,62,46,54,48,40,40,34,34,26,30,18],{s:'cav',z:-7.5,fa:.08,la:[66,48],lmin:12});
  Ao('o-chrzastka-przegrody-nosa',0,cy,[20,16,30,18,36,26,44,35,54,33.4,62,31.6,56,37.6,46,41.6,40,50,30,57.4,18,58,13,52,15,30],{s:'cart',z:-7.2,lg:'c',la:[27,40]});
  Ao('o-czesc-chrzestna',0,cy,[20,16,30,18,36,26,44,35,46,41.6,40,50,30,57.4,18,58,13,52,15,30],{s:'cart',z:-7.15,fa:0,nohatch:1,la:[22,30],lmin:10});
  Ao('o-wyrostek-tylny',0,cy,[44,35,54,33.4,62,31.6,56,37.6,46,41.6],{s:'cart',z:-7.1,la:[53,36],lmin:6});
  Lo('o-grzebien-przegrody',0,cy,[28,54,36,47,46,40,56,35.4,62,32.4],{s:'groove',z:-7,la:.3});
  Ao('o-czesc-bloniasta',0,cy,[4,50,12,47.6,16,58,12,63,5,60],{s:'nose',z:-7.2,fa:.6,lg:'c',la:[8,55],lmin:7});
  Ao('o-odnoga-przysrodkowa',0,cy,[6,51.6,11,49.6,13.4,58,10.4,61.4,7,59.6],{s:'cart',z:-7.1,lg:'c',la:[9.5,56],lmin:6});
  Ao('o-chrzastka-przylemieszowa',0,cy,[17,58.6,30,57.8,30.6,59.6,17.4,60.4],{s:'cart',z:-7.1,la:[24,59.2],lmin:6});
  Lo('o-narzad-przylemieszowy',0,cy,[16.4,58.4,20,58,23.6,57.8],{s:'hidden',z:-7,la:.5,w:1.3});
  Ao('o-zatoka-klinowa',0,cy,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'c',lab:0});
  /* --- (d) przegroda z błoną śluzową --- */
  var dx=118;ctx(dx,cy);
  Ao('o-okolica-wechowa',dx,cy,[32,13.6,62,13.4,66,18,63,22,50,23,38,22.4,30,20],{s:'olf',z:-7.3,lg:'d',la:[48,18],D:2});
  Ao('o-okolica-oddechowa',dx,cy,[20,22,30,20,38,22.4,50,23,63,22,72,32,80,38,86,62,30,62,14,62,8,56,10,48,16,30],{s:'muc',z:-7.3,la:[40,44],D:7});
  [[44,13.6,40,24,34,36,28,48],[58,13.6,56,22,52,30],[84,40,74,46,62,50,48,54,34,58,24,60]].forEach(function(P,i){Lo('o-naczynia-jamy-nosowej',dx,cy,P,{s:'lung',ink:'a',z:-7,w:1.15,lg:'d',lab:i===2?1:0,la:.4})});
  Ao('o-zatoka-klinowa',dx,cy,[70,13,88,11,95,19,93,32,84.6,35.4,76,25.4],{s:'sinus',z:-8,lg:'d',lab:0});
  /* --- uzupełnienia (a): końce i brzeg wolny małżowiny dolnej, brzegi i koniec małżowiny środkowej, rowek nosowo-gardłowy, części sklepienia, kości dna,
         warstwa skórna wewnętrzna przedsionka --- */
  Mo('o-md-koniec-przedni',0,0,30.8,53.4,.8,{z:-6.2,dot:1,la:.5});
  Mo('o-md-koniec-tylny',0,0,89.4,53.4,.8,{z:-6.2,dot:1,la:.5});
  Lo('o-md-wolny-brzeg',0,0,[32.6,56.2,42,57,58,57.1,78,57,87.6,56.2],{s:'edge',z:-6.5,la:.5,w:.8});
  Lo('o-ms-brzeg-przedni',0,0,[41.4,42.8,40.2,40,42,36.8,45.6,34.6],{s:'edge',z:-6.5,la:.5,w:.8});
  Lo('o-ms-brzeg-dolny',0,0,[43,43.3,52,43.6,62,43.6,72,43.4,80,42.6],{s:'edge',z:-6.5,la:.55,w:.8});
  Mo('o-ms-koniec-tylny',0,0,84,40.4,.8,{z:-6.2,dot:1,la:.5});
  Lo('o-rowek-nosowo-gardlowy',0,0,[86,38.4,87.4,44,88.6,51,89.6,58],{s:'groove',z:-6.6,la:.5,w:1});
  Ao('o-czesc-czolowo-nosowa',0,0,[24,20,30,15,38,13.4,38,16.2,32,17.4,26,22],{s:'cav',z:-7.3,fa:.9,la:[30,16.4],lmin:5});
  Ao('o-czesc-sitowa',0,0,[38,13.4,62,13.4,61,16,38,16.2],{s:'cav',z:-7.3,fa:.9,la:[50,14.8],lmin:5});
  Ao('o-blaszka-sitowa',0,0,[38,10.4,62,10.4,62,13.4,38,13.4],{s:'sec',z:-8.5,la:[50,11.9],lmin:5});
  Ao('o-czesc-klinowa',0,0,[62,13.4,68,18,76,28,73.5,29,66,20,61,16],{s:'cav',z:-7.3,fa:.9,la:[69,21],lmin:5});
  Ao('o-wyrostek-podniebienny-szczeki',0,0,[14,64.2,72,62.6,73,69.4,16,70,10,68],{s:'sec',z:-7.9,la:[40,66.6],lmin:8});
  Ao('o-blaszka-pozioma',0,0,[73,62.6,84,62,88,66,84,69,73,69.4],{s:'sec',z:-7.9,la:[80,65.8],lmin:5});
  Ao('o-warstwa-skorna-wewnetrzna',0,0,band([9.4,50,10.6,44.6,14,40.8,18.6,38.6,23.4,39,27.6,41.4],1.3,1.1),{s:'nose',z:-7.15,fa:.95,la:[13,41.4],lmin:5});
  /* (b): rozwór szczękowy – zarys kostnego otworu trzonu szczęki (kropkami) wokół ciemiączek i otworu zatoki */
  Ao('o-rozwor-szczekowy',bx,0,ell(60,45.6,19,4.6,0,16),{s:'hid',z:-6.95,lg:'b',la:[60,49.6],lmin:8});
  /* (c): brzegi i kąty chrząstki przegrody, przewody przysieczne w kanale przysiecznym */
  Lo('o-cpn-brzeg-tylno-gorny',0,cy,[20,16,30,18,36,26,44,35],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-tylno-dolny',0,cy,[46,41.6,40,50,30,57.4],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-przednio-gorny',0,cy,[20,16,15,30,13,52],{s:'edge',z:-7,la:.5,w:.8});
  Lo('o-cpn-brzeg-przednio-dolny',0,cy,[13,52,18,58,30,57.4],{s:'edge',z:-7,la:.5,w:.8});
  Mo('o-cpn-kat-gorny',0,cy,20,16,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-przedni',0,cy,13,52,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-dolny',0,cy,30,57.4,.8,{z:-6.8,dot:1,la:.5});
  Mo('o-cpn-kat-tylny',0,cy,45,38.2,.8,{z:-6.8,dot:1,la:.5});
  Lo('o-przewody-przysieczne',0,cy,[20.4,62.4,19,65,17.6,67.6,16.6,70],{s:'hidden',z:-7,la:.5,w:1.4});
})();
/* ----- Q (e, f): zatoki przynosowe – (a) przekrój czołowy przez jamę nosową, zatoki szczękowe i komórki sitowe (od przodu; strona prawa ciała
   po lewej): po stronie prawej rycin – lejek sitowy i otwór zatoki szczękowej, po lewej – przewód nosowo-łzowy; (b) rzut boczny zatok
   na czaszkę (przód po lewej) z ujściami do przewodów nosowych ----- */
(function(){var f='Q',_V=VW(f,244,96,.65,'s','s'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;var SEC={z:-8.6,a:1,D:1.2,sw:[.5,1.1]};
  /* (a) przekrój czołowy, x 0–120 */
  org(f,'brain',[8,0,112,0,112,8,96,10,64,8,60,4,56,8,24,10,8,8],{z:-9,a:.7,D:3});
  org(f,'bone',[0,8,24,10,40,14,50,12,58,9,62,9,70,12,80,14,96,10,120,8,120,14,104,14,92,18,80,18,72,14,64,12,56,12,48,14,40,18,28,18,16,14,0,14],SEC);
  org(f,'bone',[58,2,62,2,63,9,57,9],SEC);
  both(function(q){var X=function(P){return P.map(function(v,i){return i%2?v:(q>0?v:120-v)})};
    org(f,'fat',X([14,20,28,18,40,20,44,30,42,42,32,46,18,44,10,34]),{z:-8.8,a:.85,D:6});
    org(f,'bone',X([4,16,14,16,10,34,12,46,6,60,0,58,0,18]),SEC);
    org(f,'bone',X([0,58,6,60,10,72,10,88,14,92,30,92,44,92,52,90,58,88,58,94,40,96,20,96,6,92,0,86]),SEC);
    org(f,'bone',X([14,92,20,100,26,108,34,108,38,100,42,92]),{z:-8.4,a:1,D:3});
    A('o-zatoka-szczekowa',f,X([12,48,24,46,36,46,44,48,46,56,46,70,44,84,36,90,22,90,12,86,10,72,10,60]),{s:'sinus',z:-8,la:X([26,70]),lab:q>0?1:0,lg:'a'});
    A('o-zatoki-sitowe',f,X([42,18,52,16,55,20,55,36,52,44,46,46,42,42,43,30]),{s:'sinus',z:-8,la:X([48,30]),lab:q>0?1:0,lg:'a',grooves:[[X([43,24,54,26]),1.2,.9],[X([43,31,55,33]),1.2,.9],[X([44,38,54,39]),1.2,.9],[X([48,18,48,44]),1.2,.9]]});
    A('o-jama-nosowa',f,X([53,14,57.4,13,57.6,88,46,88,44,84,46,70,46,56,48,48,52,46]),{s:'hid',z:-7.9,lab:q>0?1:0,la:X([50,82]),lg:'a'});
    A('o-malzowina-srodkowa',f,X([52,40,56,42,56,52,53,58,49,58,47,53,50,52,51,46]),{s:'concha',z:-6.9,la:X([52,52]),lab:q>0?1:0,lg:'a',D:2});
    A('o-malzowina-dolna',f,X([46.6,60,50,58.4,55,62,56.4,70,53,76,49,76,46.6,72,48,66]),{s:'concha',z:-6.9,la:X([52,68]),lab:q>0?1:0,lg:'a',D:2.2});
    A('o-przewod-srodkowy',f,X([46,48,50,46,51,52,47,53,49,58,46.6,60,46,56]),{s:'meat',z:-7.1,la:X([47.4,54]),lab:q>0?1:0,lg:'a',lmin:6});
    A('o-przewod-dolny',f,X([46,74,49,76.6,53,77,56,78,57.4,86,47,86,45,82]),{s:'meat',z:-7.1,la:X([51,82]),lab:q>0?1:0,lg:'a',lmin:6});
    A('o-przewod-wspolny',f,X([56.2,40,57.4,40,57.4,86,56.6,86,56.6,70,56,58]),{s:'meat',z:-7.05,la:X([57,50]),lab:q<0?1:0,lg:'a',lmin:6});
    A('o-sciana-dolna',f,X([46,86,57.4,86,57.4,88,46,88]),{s:'cav',z:-7.0,fa:.9,la:X([52,87]),lab:q>0?1:0,lg:'a',lmin:6})});
  A('o-przegroda-nosa',f,[57.4,9,62.6,9,62.4,60,63,64,62.8,70,63,88,57,88,57.2,60],{s:'cart',z:-7.3,la:[60,30],lg:'a'});
  L('o-grzebien-przegrody',f,[62.8,62,63.8,66,62.8,70],{s:'edge',z:-7,la:.5,lg:'a'});
  A('o-sciana-gorna',f,[53,12.4,57.4,11.8,62.6,11.8,67,12.4,67,14,53,14],{s:'cav',z:-7.0,fa:.9,la:[60,13],lg:'a',lmin:6});
  /* prawa strona rycin: rozwór półksiężycowaty i lejek sitowy łączą zatokę szczękową z przewodem środkowym */
  A('o-lejek-sitowy',f,[42,47,46,46.4,48.6,49,46.4,50.4,43.4,49.6],{s:'hole',z:-6.8,la:[45,48.4],lg:'a',lmin:6,nohatch:1});
  M('o-otwor-zatoki-szczekowej',f,42.4,48.4,1.3,{z:-6.6,la:.5,lg:'a'});
  L('o-rozwor-polksiezycowaty',f,[46.4,46.6,48.4,48.4,48.8,50.4],{s:'groove',z:-6.6,la:.5,lg:'a',w:1.2});
  /* lewa strona rycin: przewód nosowo-łzowy w ścianie bocznej do przewodu nosowego dolnego */
  ot(f,'ure',[78.4,40,78,52,77,64,74.6,73],1.4,1.2,{z:-7.6,a:.95,e0:'cut',e1:'round'});
  M('o-otwor-nosowo-lzowy',f,73.8,74.4,1.2,{z:-6.6,la:.5,lg:'a'});
  /* (b) rzut boczny zatok na czaszkę (x 124–224; przód po lewej) */
  var bx=124;function B(P){return P.map(function(v,i){return R1o(i%2?v:v+bx)})}
  org(f,'bone',B([4,8,30,0,60,0,86,8,100,24,100,58,92,70,80,72,66,64,62,96,56,104,40,108,16,106,6,98,8,84,4,70,0,52,2,30]),{z:-9,a:.55,D:10});
  org(f,'hole',B([20,30,34,26,46,30,50,40,46,50,34,54,22,50,18,40]),{z:-8.8,a:.8,D:5});
  org(f,'bone',B([2,30,10,30,12,46,8,56,4,52]),{z:-8.7,a:.9,D:2});
  org(f,'bone',B([10,92,60,92,58,100,12,100]),{z:-8.7,a:.8,D:2});
  A('o-zatoka-czolowa',f,B([8,10,24,6,34,12,32,22,20,28,9,24]),{s:'sinus',z:-8,la:B([20,16]),lg:'b'});
  A('o-zatoki-sitowe',f,B([16,32,48,32,50,48,16,50]),{s:'hid',z:-8.1,lg:'b',lab:0});
  A('o-komorki-sitowe-przednie',f,B([16,33,31,32,32,49,17,49]),{s:'sinus',z:-8,la:B([24,41]),grooves:[[B([16,40,31,40]),1,.8],[B([23,32,23,49]),1,.8]]});
  A('o-komorki-sitowe-tylne',f,B([32,32,47,33,49,48,33,49]),{s:'sinus',z:-8,la:B([40,41]),grooves:[[B([32,40,48,40]),1,.8],[B([40,33,41,48]),1,.8]]});
  A('o-zatoka-klinowa',f,B([54,40,72,38,80,48,74,60,58,61,53,52]),{s:'sinus',z:-8,la:B([66,50]),lg:'b'});
  A('o-zatoka-szczekowa',f,B([14,56,40,54,52,60,52,78,40,88,20,86,12,72]),{s:'sinus',z:-8,la:B([30,72]),lg:'b'});
  /* drogi odpływu (kreskami) i ujścia; ściana boczna jamy nosowej – zarys */
  A('o-sciana-boczna',f,B([6,52,14,32,50,30,62,40,64,82,10,84]),{s:'hid',z:-8.2,lg:'b',la:B([60,70]),lmin:12});
  M('o-ujscie-zatoki-czolowej',f,bx+19,53,1.2,{z:-6.6,la:.5,lg:'b'});L('o-ujscie-zatoki-czolowej',f,B([20,24,20,36,19.4,50]),{s:'hidden',z:-6.7,lab:0});
  M('o-otwor-zatoki-szczekowej',f,bx+33,57,1.3,{z:-6.6,la:.5,lg:'b'});L('o-otwor-zatoki-szczekowej',f,B([34,70,34,62,33.2,58.6]),{s:'hidden',z:-6.7,lab:0});
  M('o-otwor-zatoki-klinowej',f,bx+53.4,45,1.2,{z:-6.6,la:.5,lg:'b'});L('o-otwor-zatoki-klinowej',f,B([62,48,56,46,54.6,45.4]),{s:'hidden',z:-6.7,lab:0});
  M('o-komorki-sitowe-tylne',f,bx+44,51,1,{z:-6.6,lab:0});
  M('o-komorki-sitowe-przednie',f,bx+26,54,1,{z:-6.6,lab:0});
})();
/* ----- Q (g, h): nos zewnętrzny – (a) ze strony prawej z chrząstkami (wierzchołek w prawo; ok. 1,6:1), (b) od dołu (przód u góry) ----- */
(function(){var f='Q',_V=VW(f,244,8,.9,'q','q'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;
  org(f,'skin',[0,-8,12,-8,18,-3,21,3,21,9,24,17,28,26,32,34,37,43,43,52,50,60,57,66,64,70,70,72,73,76,72,80,66,83,58,85,52,86,52,88,0,88],{z:-9,a:.32,D:14});
  org(f,'bone',[0,0,8,0,16,2,21,8,26,22,31,40,30,44,26,50,25,58,28,66,34,74,42,80,50,83,53,84.5,44,86,30,88,0,88],{z:-8.4,a:1,D:7,grooves:[[[8,10,18,36,20,56],3,2.2]]});
  org(f,'bone',[18,6,24,8,30,22,36,37,31,42,26,34,21,20,16,12],{z:-8,a:1,D:3});
  org(f,'fat',[38,66,48,69,57,73,62,80,54,84,44,82,38,76],{z:-7.5,a:.7,D:3});
  A('o-nos-zewnetrzny',f,[21,9,24,17,28,26,32,34,37,43,43,52,50,60,57,66,64,70,70,72,73,76,72,80,66,83,58,85,50,85,44,82,39,76,38,68,42,62,36,50,30,36,25,22],{s:'nose',z:-6,fa:.2,la:[30,46],nr:0});
  A('o-nasada-nosa',f,[17,4,24,4,26,10,23,14,18,12],{s:'nose',z:-5.5,fa:.55,la:[21,9],lmin:10});
  A('o-skrzydla-nosa',f,[42,62,50,63,58,67,66,72,70,78,66,83,58,85,48,84,40,78,38,70],{s:'nose',z:-5.5,fa:.45,la:[47,76]});
  A('o-koniec-nosa',f,[64,69,70,71,73,75,72,80,67,80,64,76,63,72],{s:'nose',z:-5.4,fa:.6,la:[68,75],lmin:10});
  A('o-chrzastka-boczna-nosa',f,[33,38,38,41,44,48,50,55,47,60,40,61,32,57,27,50,26,44,29,40],{s:'cart',z:-5,la:[37,51]});
  A('o-chrzastka-przegrody-nosa',f,[33,35,39,43,46,51,53,58,60,64,63,67,60,68,53,62,45,54,38,46,32,39],{s:'cart',z:-4.9,la:[47,53],lmin:12});
  A('o-odnoga-boczna',f,[44,59,51,57,58,59,65,63,70,68,73,73,71,77,66,73,59,69,52,67,46,67,41,65],{s:'cart',z:-4.8,la:[57,64]});
  A('o-odnoga-przysrodkowa',f,[69,76,72,77,70,82,63,85,60,84,66,80],{s:'cart',z:-4.8,la:[66,82],lmin:8});
  A('o-chrzastki-skrzydlowe-mniejsze',f,ell(37.5,66.5,2.6,1.6,-30,10),{s:'cart',z:-4.8,la:[37.5,66.5],lmin:7});
  A('o-chrzastki-skrzydlowe-mniejsze',f,ell(35.4,62.6,1.9,1.2,-45,10),{s:'cart',z:-4.8,lab:0});
  L('o-grzbiet-nosa',f,[21.6,9.6,24.6,17.4,28.6,26.2,32.6,34.2,37.6,43,43.6,52,50.6,59.8,57.4,65.6,64,69.6],{s:'groove',z:-4,la:.42,w:.8});
  L('o-rowek-skrzydlowy',f,[42,62,50,62.6,58,66,66,71],{s:'groove',z:-4,la:.5});
  L('o-bruzda-nosowo-skrzydlowa',f,[42,62,38.5,67,38.4,74,41,80,46,84],{s:'groove',z:-4,la:.55});
  /* (b) od dołu */
  org(f,'skin',[100,84,104,62,108,42,118,24,130,13,136,11,142,13,154,24,164,42,168,62,170,84],{z:-9,a:.4,D:8});
  A('o-podstawa-nosa',f,[136,12,146,16,155,30,161,46,159,60,150,68,136,66,122,68,113,60,111,46,117,30,126,16],{s:'nose',z:-6,fa:.4,la:[118,40],nr:0});
  A('o-skrzydla-nosa',f,[147,17,155,31,160,46,158,59,150,66,152,53,152,36],{s:'nose',z:-5.6,fa:.6,lg:'b',la:[157,46]});
  A('o-skrzydla-nosa',f,[125,17,117,31,112,46,114,59,122,66,120,53,120,36],{s:'nose',z:-5.6,fa:.6,lab:0});
  A('o-nozdrza-przednie',f,ell(126,45,5.4,11,10,14),{s:'hole',z:-5.2,la:[126,47]});
  A('o-nozdrza-przednie',f,ell(146,45,5.4,11,-10,14),{s:'hole',z:-5.2,lab:0});
  A('o-czesc-bloniasta',f,[133.4,20,138.6,20,139.6,42,140,60,132,60,132.4,42],{s:'nose',z:-5.1,fa:.8,la:[136,52]});
  A('o-odnoga-przysrodkowa',f,[132.8,22,135.4,21,135.8,58,133.2,58],{s:'cart',z:-5,lg:'b',lab:0});
  A('o-odnoga-przysrodkowa',f,[136.6,21,139.2,22,138.8,58,136.2,58],{s:'cart',z:-5,lab:0});
  A('o-odnoga-boczna',f,[122,26,117,36,116,48,119,60,116,60,113,48,114,34,119,24],{s:'cart',z:-5,lg:'b',la:[115,42]});
  A('o-odnoga-boczna',f,[150,26,155,36,156,48,153,60,156,60,159,48,158,34,153,24],{s:'cart',z:-5,lab:0});
  A('o-koniec-nosa',f,[130,12,142,12,144,19,128,19],{s:'nose',z:-5.4,fa:.6,lg:'b',lab:0});
  /* włosy nozdrzy i warstwa skórna wewnętrzna (wyściółka przedsionka) w nozdrzach – widok od dołu */
  both(function(s){var cx=s>0?146:126,rot=s>0?-10:10;
    A('o-wlosy-nozdrzy',f,ell(cx,45,4.2,9,rot,14),{s:'hole',z:-5.15,fa:0,nohatch:1,noc:1,lg:'qb',lab:s>0?1:0,la:[cx,40],lmin:5,
      grooves:[-6,-3,0,3,6].map(function(d,i){var y=45+d*1.2,x=cx+(i%2?1.2:-1.2);return [[x-2.2,y+1.6,x,y,x+2.2,y-1.4],.5,.4]})});
    L('o-warstwa-skorna-wewnetrzna',f,ell(cx,45,5.1,10.6,rot,20),{s:'lig',z:-5.12,closed:1,lg:'qb',lab:s<0?1:0,la:.2,w:.6})});
})();
/* ----- Q (i): błona śluzowa okolicy oddechowej – przekrój małżowiny nosowej dolnej (mikro, schematycznie w skali): nabłonek oddechowy
   (wielorzędowy migawkowy z komórkami kubkowymi), blaszka właściwa z gruczołami nosowymi i splotami jamistymi, kość małżowiny ----- */
(function(){var f='Q',x0=6,x1=394,y0=188;
  org(f,'bone',[x0,252,x1,252,x1,262,x0,262],{z:-8.6,a:1,D:2,sw:[.5,1.1]});
  A('o-blaszka-wlasciwa-nosa',f,[x0,y0+6,x1,y0+6,x1,252,x0,252],{s:'muc',z:-7.6,fa:.75,lg:'i',la:[24,240],cn:[0,1,2,3],D:3});
  var g=[],i;for(i=x0+1.6;i<x1;i+=2.2)g.push([[i,y0+.7,i+.2,y0+5.4],.4,.3]);
  A('o-nablonek-oddechowy',f,[x0,y0,x1,y0,x1,y0+6,x0,y0+6],{s:'mem',z:-7.4,fa:.9,lg:'i',la:[66,y0+3],cn:[0,1,2,3],grooves:g,D:1});
  L('o-nablonek-oddechowy',f,(function(){var P=[];for(var x=x0;x<=x1+.01;x+=1.1)P.push(R1o(x),R1o(y0-(Math.round(x/1.1)%2?1.3:.4)));return P})(),{s:'septum',z:-7.3,lab:0,nohit:1,raw:1});
  for(i=0;i<25;i++){A('o-nablonek-oddechowy',f,ell(x0+9+i*15.4,y0+3.2,1.3,2.2,0,10),{s:'gland',z:-7.35,lab:0,D:.5})}
  [[30,208],[80,212],[130,206],[180,211],[230,207],[282,212],[334,206],[380,210]].forEach(function(c,j){var x=c[0],y=c[1];
    [[0,0],[-4,3],[4,3],[-2,7],[3,7.4],[0,10.4]].forEach(function(d,k){A('o-gruczoly-nosowe',f,ell(x+d[0],y+d[1],2.4,1.9,k*30,10),{s:'gland',z:-7.2,lg:'i',lab:j===1&&k===0?1:0,la:[x+8,y+4],lmin:6,D:.8})});
    T('o-gruczoly-nosowe',f,[x,y-1,x+.4,y-8,x+.2,y0+6],.45,.35,{z:-7.25,fill:'GLANDO',e0:'round',e1:'open',lab:0})});
  [[18,234,9,6],[46,238,11,7],[74,232,10,6.4],[104,240,12,6.6],[134,233,10,6],[164,239,12,7],[194,234,10,6.2],[224,240,11,6.4],[254,233,10,6],[284,239,12,6.8],[314,234,10,6.2],[344,240,11,6.4],[374,234,10,6]].forEach(function(v,j){
    A('o-sploty-jamiste',f,ell(v[0],v[1],v[2],v[3],(j%3-1)*14,16),{s:'ves',ink:'v',z:-7.1,lg:'i',lab:j===3?1:0,la:[v[0],v[1]],lmin:8,D:1.5})});
})();

/* ----- R (a–d): szkielet krtani – (a) od tyłu, (c) ze strony prawej po usunięciu
   prawej płytki chrząstki tarczowatej (stożek sprężysty, błona czworokątna), (d) chrząstka tarczowata ze strony prawej (kresa skośna),
   (e) chrząstka nalewkowata prawa od strony przednio-bocznej ----- */
(function(){var f='R',_V=VW(f,-58,2,.95,'t','t'),A=_V.A,L=_V.L,M=_V.M,org=_V.org,ot=_V.ot;var HY={z:-8,a:1,D:2.5,sw:[.5,1.1]};
  function rings(x0,x1,y0,n,step,lab){for(var i=0;i<n;i++){var y=y0+i*step;A('o-chrzastki-tchawicze',f,[x0,y,(x0+x1)/2,y+.8,x1,y,x1,y+step*.62,(x0+x1)/2,y+step*.62+.8,x0,y+step*.62],{s:'cart',z:-6,D:1.4,lab:lab&&i===2?1:0,lg:lab,nosh:1});
    if(i<n-1)A('o-wiezadla-obraczkowe',f,[x0+.6,y+step*.62,x1-.6,y+step*.62,x1-.6,y+step,x0+.6,y+step],{s:'lig',z:-6.2,D:.6,lab:lab&&i===3?1:0,lg:lab,nohatch:1})}}
  /* (b) od tyłu (x 64–128; środek 98) */
  A('o-chrzastka-naglosniowa',f,[88,4,98,2,108,4,110,14,105,28,98,36,91,28,86,14],{s:'cart',z:-7.5,la:[98,12],lg:'b',D:4});
  A('o-szypulka-naglosni',f,[95,30,101,30,99.6,40,96.4,40],{s:'cart',z:-7.4,la:[98,36],lmin:5});
  ot(f,'bone',[84,16,78,12,72,8],2.2,1.6,{z:-8,a:1,e0:'round',e1:'round'});ot(f,'bone',[112,16,118,12,124,8],2.2,1.6,{z:-8,a:1,e0:'round',e1:'round'});
  A('o-blona-tarczowo-gnykowa',f,[76,19,86,17,110,17,120,19,120,28,110,26,98,26,86,26,76,28],{s:'lig',z:-7.6,lg:'b',lab:0,D:2});
  A('o-chrzastka-tarczowata',f,[72,28,80,26,84,40,86,62,84,64,76,64,72,50],{s:'cart',z:-6.8,lg:'b',lab:0,D:3});
  A('o-chrzastka-tarczowata',f,[124,28,116,26,112,40,110,62,112,64,120,64,124,50],{s:'cart',z:-6.8,lab:0,D:3});
  A('o-rog-gorny',f,[72,28,75,28,73,16,70,14,69.6,22],{s:'cart',z:-6.75,lg:'b',lab:0});A('o-rog-gorny',f,[124,28,121,28,123,16,126,14,126.4,22],{s:'cart',z:-6.75,lab:0});
  A('o-rog-dolny',f,[76,63,80,63,80,72,77,72],{s:'cart',z:-6.75,lg:'b',lab:0});A('o-rog-dolny',f,[120,63,116,63,116,72,119,72],{s:'cart',z:-6.75,lab:0});
  A('o-wiezadlo-tarczowo-gnykowe-boczne',f,[71,14,72.6,14,77,19,75,19.6],{s:'lig',z:-6.7,lg:'b',lab:0});A('o-wiezadlo-tarczowo-gnykowe-boczne',f,[125,14,123.4,14,119,19,121,19.6],{s:'lig',z:-6.7,lab:0});
  A('o-plytka-pierscieniowatej',f,[86,52,92,50.6,104,50.6,110,52,112,58,112,80,108,84,88,84,84,80,84,58],{s:'cart',z:-6.6,la:[90,68],D:4,grooves:[[[98,53,98,82],2,1.4]]});
  A('o-chrzastka-pierscieniowata',f,[84,52,112,52,114,80,110,86,86,86,82,80],{s:'cart',z:-6.7,fa:0,nohatch:1,lg:'b',lab:0});
  A('o-chrzastki-nalewkowate',f,[101,51,110.6,50,113,52.4,109,48,106,40,105,36,103,38,101,46],{s:'cart',z:-6.4,la:[106,46],lg:'b',D:2.5});
  A('o-chrzastki-nalewkowate',f,[95,51,85.4,50,83,52.4,87,48,90,40,91,36,93,38,95,46],{s:'cart',z:-6.4,lab:0,D:2.5});
  A('o-chrzastki-rozkowate',f,[104.6,36.4,106,32.6,108.6,33.4,106.6,37],{s:'cart',z:-6.3,la:[106.6,34.6],lmin:5,lg:'b'});A('o-chrzastki-rozkowate',f,[91.4,36.4,90,32.6,87.4,33.4,89.4,37],{s:'cart',z:-6.3,lab:0});
  A('o-wiezadlo-pierscienno-nalewkowe-tylne',f,[100.8,51,103,51,103.4,55,101.2,55.4],{s:'lig',z:-6.3,la:[102,53.2],lmin:5});
  A('o-wiezadlo-pierscienno-nalewkowe-tylne',f,[95.2,51,93,51,92.6,55,94.8,55.4],{s:'lig',z:-6.3,lab:0});
  M('o-staw-pierscienno-nalewkowy',f,108.4,51.6,1,{z:-6.2,la:.5,lg:'b'});M('o-staw-pierscienno-nalewkowy',f,87.6,51.6,1,{z:-6.2,lab:0});
  M('o-staw-pierscienno-tarczowy',f,79,71.4,1,{z:-6.2,lg:'b',lab:0});M('o-staw-pierscienno-tarczowy',f,117,71.4,1,{z:-6.2,lab:0});
  A('o-sciana-bloniasta',f,[89,86,107,86,107,116,89,116],{s:'mus',z:-6.6,la:[98,100],D:2});
  (function(){for(var i=0;i<6;i++){var y=87+i*5;A('o-chrzastki-tchawicze',f,[84,y,89.6,y,89.6,y+3.2,84,y+3.2],{s:'cart',z:-6.5,D:1,lab:0,nosh:1});A('o-chrzastki-tchawicze',f,[106.4,y,112,y,112,y+3.2,106.4,y+3.2],{s:'cart',z:-6.5,D:1,lab:0,nosh:1})}})();
  /* (c) ze strony prawej, prawa płytka chrząstki tarczowatej usunięta (x 130–196; przód po prawej) */
  org(f,'bone',[178,10,186,9,192,12,190,18,183,18,176,15],HY);ot(f,'bone',[178,12,166,10,152,8],2,1.6,{z:-8,a:1,e0:'round',e1:'round'});
  A('o-chrzastka-tarczowata',f,[142,26,184,28,188,34,184,50,180,62,146,62,144,70,140,70,140,58,142,40,138,12,142,12],{s:'cart',z:-8.2,fa:.35,lg:'c',la:[150,30],nohatch:1,D:3});
  A('o-blona-tarczowo-gnykowa',f,[150,10,178,13,184,17,188,27,142,26],{s:'lig',z:-8.1,fa:.6,lg:'c',lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[176,40,172,30,168,16,166,5,169,2,173,10,177,24,181,37],{s:'cart',z:-6.8,lg:'c',la:[171,14],D:2});
  A('o-wiezadlo-gnykowo-naglosniowe',f,[174.6,18,182,14.6,182.6,16.6,175.8,21],{s:'lig',z:-6.7,la:[178.6,17.6],lmin:5});
  A('o-wiezadlo-tarczowo-naglosniowe',f,[179,36,184,38,183.6,40.4,178.6,39],{s:'lig',z:-6.7,la:[181.6,38.6],lmin:5,lg:'c'});
  A('o-blona-czworokatna',f,[169,8,177,40.6,156,42.6,152,34,160,22],{s:'lig',z:-6.9,la:[164,30],D:2});
  L('o-wiezadlo-kieszonki',f,[177.6,41,166.6,42.2,156.4,42.8],{s:'lig',z:-6.6,la:.5,w:.9});
  A('o-stozek-sprezysty',f,[178,43,158.4,46.6,155,55,162,61.6,178,65.6,183,61],{s:'lig',z:-6.9,la:[170,55],D:2.5});
  L('o-wiezadlo-glosowe',f,[178.6,43.4,168,45,158.4,46.8],{s:'lig',z:-6.6,la:.5,w:1.1});
  A('o-wiezadlo-pierscienno-tarczowe',f,[178,62,184,60,186,66,180,68],{s:'lig',z:-6.7,lg:'c',lab:0});
  A('o-chrzastki-nalewkowate',f,[150,46.6,158,46.6,162,47.6,158.4,44,155,34,152,30,149,34,147,41,144,46.6,146,48],{s:'cart',z:-6.5,lg:'c',la:[152,40],D:2.5});
  A('o-wyrostek-glosowy',f,[156,45,163.8,46.6,164,47.8,157,48],{s:'cart',z:-6.4,la:[161,47],lmin:5,lg:'c'});
  A('o-wyrostek-miesniowy',f,[147.6,44.6,143,46.4,142.6,48.6,148,48.4],{s:'cart',z:-6.4,la:[144.4,47.4],lmin:5,lg:'c'});
  A('o-chrzastki-rozkowate',f,[150.8,30.6,148.6,27.6,151.6,26.6,153.2,30],{s:'cart',z:-6.4,lg:'c',lab:0});
  A('o-chrzastka-pierscieniowata',f,[138,46,148,48,156,58,170,66,182,68,184,74,168,74.6,150,74,140,72,136,60],{s:'cart',z:-6.6,lg:'c',la:[146,64],D:3});
  M('o-staw-pierscienno-nalewkowy',f,149.4,47.8,1,{z:-6.2,lg:'c',lab:0});
  M('o-staw-pierscienno-tarczowy',f,142.4,69,1,{z:-6.2,lg:'c',lab:0});
  M('o-wiezozrost-nalewkowo-rozkowy',f,151.4,30.4,.8,{z:-6.2,la:.5,dot:1});
  A('o-wiezadlo-pierscienno-tchawicze',f,[140,74,168,75,184,74.6,184,77.6,168,78,140,77],{s:'lig',z:-6.6,lg:'c',lab:0});
  rings(140,184,78,6,5.6,'c');
  /* (d) chrząstka tarczowata ze strony prawej (x 198–230, y 0–56; przód po prawej) */
  A('o-chrzastka-tarczowata',f,[201,2,203,12,214,13,222,14,227,13,229,16,228,30,227,44,216,46,210,47,205,46,203,55,200.6,55,201,44,199.6,30,199,12],{s:'cart',z:-6.6,lg:'d',lab:0,D:3});
  L('o-kresa-skosna',f,[207,15.8,209.4,25,212.4,35,215.6,45.2],{s:'groove',z:-6.2,la:.5,w:1.2});
  M('o-guzek-tarczowy-gorny',f,207,15.4,.9,{z:-6.1,dot:1,la:.5});M('o-guzek-tarczowy-dolny',f,215.6,45.6,.9,{z:-6.1,dot:1,lg:'d',lab:0});
  A('o-rog-gorny',f,[199.6,12,203,12,202.4,3,200.4,2],{s:'cart',z:-6.5,lg:'d',lab:0});A('o-rog-dolny',f,[201,46,205,46,203.4,55,200.8,55],{s:'cart',z:-6.5,lg:'d',lab:0});
  A('o-plytka-tarczowatej',f,[203,12,227,13,228,30,227,44,205,46,201,30],{s:'cart',z:-6.5,fa:0,nohatch:1,lg:'d',lab:0});
  /* (e) chrząstka nalewkowata prawa od strony przednio-bocznej (x 198–230, y 60–118; przód po prawej) */
  A('o-chrzastki-nalewkowate',f,[213,62,216,66,219,78,224,96,229,106,226,109,214,108,202,108,199,104,203,94,208,78,211,66],{s:'cart',z:-6.6,lg:'e',lab:0,D:5});
  A('o-szczyt-nalewkowatej',f,[211,63,213.6,61.4,216.6,65.4,214,68,211,67],{s:'cart',z:-6.5,la:[213.6,65],lmin:5});
  M('o-wzgorek',f,215.4,76,1,{z:-6.3,dot:1,la:.5});
  L('o-grzebien-lukowaty',f,[215.4,76.4,211,80,210.6,86,214,90,220,94,226,104],{s:'edge',z:-6.3,la:.4,w:.9});
  A('o-dolek-trojkatny',f,[212.6,79.6,215.4,77.6,218.6,86,219,91.6,214.6,89,211.6,85],{s:'meat',z:-6.4,la:[215.6,85],lmin:5});
  A('o-dolek-podluzny',f,[210.4,92,214,92,222,98,224,104,214,104.6,206,102],{s:'meat',z:-6.4,la:[214,99],lmin:5});
  A('o-wyrostek-glosowy',f,[224,101,231,106.6,230,109,225,108],{s:'cart',z:-6.35,lg:'e',lab:0});
  A('o-wyrostek-miesniowy',f,[202,102,197,106,197.6,110,203.4,108.4],{s:'cart',z:-6.35,lg:'e',lab:0});
  A('o-powierzchnia-stawowa-nalewkowa',f,[103.2,50.2,106.6,50.5,109.8,51.6,110,52.8,106.4,52.5,103.2,51.6],{s:'cart',z:-6.25,fa:.75,la:[106.6,51.5],lmin:4,st:.2});
  A('o-powierzchnia-stawowa-nalewkowa',f,[92.8,50.2,89.4,50.5,86.2,51.6,86,52.8,89.6,52.5,92.8,51.6],{s:'cart',z:-6.25,fa:.75,lab:0,st:.2});
  A('o-podstawa-nalewkowatej',f,[199,104,203,100,214,101,226,102.6,229,106,226,109,214,108,202,108],{s:'cart',z:-6.45,fa:.5,la:[212,105],lmin:5});
  /* uzupełnienia widoku od tyłu: brzegi boczne nagłośni, grzebień pośrodkowy płytki, więzadła rogowo-pierścienne tylne, rożkowo-gardłowe i pierścienno-gardłowe (litera Y),
     powierzchnia tylna chrząstki nalewkowatej; z boku: więzadło rogowo-pierścienne boczne */
  L('o-brzegi-boczne-nagl',f,[88,4.4,86.2,14,88,22,91.4,28.4,96.6,35],{s:'edge',z:-7.3,la:.45,w:.8});L('o-brzegi-boczne-nagl',f,[108,4.4,109.8,14,108,22,104.6,28.4,99.4,35],{s:'edge',z:-7.3,lab:0,w:.8});
  L('o-grzebien-posrodkowy',f,[98,53.4,98,60,98,70,98,82],{s:'edge',z:-6.5,la:.6,w:1});
  A('o-wiezadlo-rogowo-pierscienne-tylne',f,[76.6,68.4,81.4,68.6,81.8,73.8,77,73.8],{s:'lig',z:-6.25,la:[79.2,71],lmin:4});A('o-wiezadlo-rogowo-pierscienne-tylne',f,[119.4,68.4,114.6,68.6,114.2,73.8,119,73.8],{s:'lig',z:-6.25,lab:0});
  L('o-wiezadla-rozkowo-gardlowe',f,[89.6,35.6,92.4,41,95.4,46.4,98,50.4],{s:'lig',z:-6.2,la:.4,w:.7});L('o-wiezadla-rozkowo-gardlowe',f,[106.4,35.6,103.6,41,100.6,46.4,98,50.4],{s:'lig',z:-6.2,lab:0,w:.7});
  L('o-wiezadlo-pierscienno-gardlowe',f,[98,50.4,98,53.6,98,57],{s:'lig',z:-6.15,la:.5,w:.8});
  A('o-powierzchnia-tylna-nalewk',f,[101.4,50.6,109.4,49.8,108.2,47,105.6,40.4,104.8,37.6,103,39,101.6,46],{s:'cart',z:-6.38,fa:0,nohatch:1,noc:1,la:[104.6,45],lmin:5});
  A('o-wiezadlo-rogowo-pierscienne-boczne',f,[139.6,66.4,144.8,66.4,145.4,71.6,140,72],{s:'lig',z:-6.25,la:[142.4,69.2],lmin:4});
})();

/* ----- R (e): od tyłu z mięśniami i wejściem do krtani (gardło rozcięte od tyłu): fałdy nalewkowo-nagłośniowe z guzkami, wcięcie międzynalewkowe,
   zachyłki gruszkowate; m. pierścienno-nalewkowy tylny, m. nalewkowy poprzeczny i skośny, m. nalewkowo-nagłośniowy ----- */
(function(){var V=VW('R',166,0,1,'e'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:45+(v-45)*s})}var l=s<0?1:0;
    org(f,'muscle',X([4,0,12,0,13,30,12,60,10,82,4,84]),{z:-9,a:.5,D:2});
    A('o-chrzastka-tarczowata',f,X([16,8,18.4,8.6,19.6,22,20.6,40,20.6,60,19.4,72,18,80,15.4,80,15,72,14,60,14,40,14.6,22]),{s:'cart',z:-8,lab:0,D:2});
    A('o-zachylek-gruszkowaty',f,X([21,19,30,17.6,31.6,28,32.4,40,34,50,32.4,58,26,58,21.6,48,19.6,34]),{s:'meat',z:-7.9,lab:l,la:X([26,40]),lmin:8,D:3});
    A('o-fald-nalewkowo-naglosniowy',f,X(band([33.4,19,32.8,30,33.8,40,36.8,48,40.4,53.4],3.6,4.2)),{s:'muc',z:-7.6,lab:l,la:X([33,30]),lmin:8,D:2});
    A('o-guzek-klinowaty',f,X(ell(34.6,42,2,2.8,-10,12)),{s:'muc',z:-7.5,lab:l,la:X([34.6,42]),lmin:4,D:1.2});
    A('o-guzek-rozkowaty',f,X(ell(40.8,51.6,2.2,2.4,0,12)),{s:'muc',z:-7.5,lab:l,la:X([40.8,51.6]),lmin:4,D:1.2});
    A('o-m-pierscienno-nalewkowy-tylny',f,X([43.6,60,43.6,72,43,86,38,86.4,33,80,30.6,70,30,61.4,31,58.6,36,58.4]),{s:'mus',z:-7.4,lab:l,la:X([37,73]),lmin:8,
      fib:[X([43.2,64,31.4,59.6]),X([43,72,31.2,60.4]),X([42,80,31,61.4]),X([38.4,84.6,30.8,62.6])]});
    A('o-m-nalewkowy-skosny',f,X(band([55,57.6,46,50.4,37.6,42.6],2.6,2)),{s:'mus',z:-7.2,lab:l,la:X([41,46]),lmin:6,fib:[X([54,57,38,43])]});
    A('o-m-nalewkowo-naglosniowy',f,X(band([37.6,42.6,35.6,35,34.8,27,35.2,20],1.6,1.1)),{s:'mus',z:-7.15,lab:l,la:X([35.4,30]),lmin:6});
    A('o-plytka-pierscieniowatej',f,X([31,58,45,58,45,88,34,88,30,84,30,64]),{s:'cart',z:-7.7,lab:0,D:2});
    A('o-chrzastki-tchawicze',f,X([30,89,34,89,34,110,30,110]),{s:'cart',z:-7.7,lab:0,D:1});
  });
  A('o-naglosnia',f,[34,10,40,4,45,3,50,4,56,10,57,18,54,26,49,31,45,32,41,31,36,26,33,18],{s:'muc',z:-7.7,la:[45,12],lmin:8,D:3});
  A('o-wejscie-do-krtani',f,[37,28,41,31,45,32,49,31,53,28,54,34,52,42,49,48.6,45,51.6,41,48.6,38,42,36,34],{s:'hole',z:-7.55,la:[45,40],lmin:8});
  L('o-wciecie-miedzynalewkowe',f,[41.4,51.2,43.4,53.6,45,55.2,46.6,53.6,48.6,51.2],{s:'edge',z:-7.1,la:.5,w:.8});
  A('o-m-nalewkowy-poprzeczny',f,[36,44.4,54,44.4,55,56,35,56],{s:'mus',z:-7.3,la:[45,53.4],lmin:8,cn:[0,1,2,3],fib:[[36.4,47,53.6,47],[35.6,50,54.4,50],[35.4,53,54.6,53]]});
  L('o-grzebien-posrodkowy',f,[45,59,45,72,45,86],{s:'edge',z:-7.35,lab:0,w:.8});
  A('o-sciana-bloniasta',f,[34,88.6,56,88.6,56,110,34,110],{s:'mus',z:-7.7,lab:0,cn:[0,1,2,3]});
})();

/* ----- R (f): ze strony prawej po usunięciu prawej płytki chrząstki tarczowatej – mięśnie boczne (przód po prawej); naczynia krtani ----- */
(function(){var V=VW('R',258,0,1,'f'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'bone',[56,8,78,6,86,10,84,16,70,17,58,14],{z:-9,a:1,D:2.5,sw:[.5,1.1]});
  A('o-chrzastka-tarczowata',f,[10,24,70,22,80,26,82,36,80,50,78,66,14,68,12,46],{s:'cart',z:-8.6,fa:.35,nohatch:1,lab:0,D:3});
  A('o-blona-tarczowo-gnykowa',f,[56,15,84,15,82,24,70,22,50,24],{s:'lig',z:-8.4,lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[52,2,56,1,60,6,62,16,63,28,62,38,60,46,58,46,58.6,36,58,24,55.4,12],{s:'cart',z:-8.2,lab:0,D:2});
  A('o-chrzastka-pierscieniowata',f,[8,60,18,60,30,70,50,80,66,84,80,84,82,92,64,94,40,94,18,92,8,86],{s:'cart',z:-8.1,lab:0,D:3});
  A('o-chrzastki-nalewkowate',f,[12,48,18,40,22,44,26,52,30,58,24,60,14,60],{s:'cart',z:-7.9,lab:0,D:2});
  A('o-fald-nalewkowo-naglosniowy',f,[58,18,50,22,38,28,26,34,18,40,20,42.4,30,37,42,31,54,25.4,60,22],{s:'muc',z:-7.8,fa:.7,lab:0});
  A('o-m-pierscienno-nalewkowy-tylny',f,[5,62,14,58,16,66,14,84,8,86],{s:'mus',z:-7.6,lab:0});
  A('o-m-pierscienno-nalewkowy-boczny',f,[26,58,31,56,46,69,60,79,56,84,42,76,28,66],{s:'mus',z:-7.4,la:[44,73],lmin:8,fib:[[29,58.6,58,81],[27.6,62,55,83]]});
  A('o-m-tarczowo-nalewkowy-zewnetrzny',f,[24,46,30,44,50,44,70,40,78,42,78,63,62,69,46,66,30,60],{s:'mus',z:-7.5,la:[54,55],lmin:10,fib:[[27,47,77,53],[28,52,77,59],[31,57.6,70,65]]});
  A('o-m-tarczowo-naglosniowy',f,band([75,42,70,35,64,29,58,22.6],3,1.8),{s:'mus',z:-7.35,la:[67,32],lmin:8});
  A('o-m-nalewkowo-naglosniowy',f,band([20,41,30,35.6,42,29.6,54,24],1.4,1),{s:'mus',z:-7.3,lab:0});
  A('o-m-pierscienno-tarczowy',f,[64,82,74,80,80,84,70,88.6],{s:'mus',z:-7.6,lab:0});
  M('o-staw-pierscienno-tarczowy',f,18,72,1,{z:-7,lab:0});
  for(var i=0;i<3;i++){var y=96+i*5.4;A('o-chrzastki-tchawicze',f,[10,y,80,y,80,y+3.4,10,y+3.4],{s:'cart',z:-8,lab:0,D:1,cn:[0,1,2,3]})}
  L('o-naczynia-krtani',f,[88,19,80,21,72,23.6,64,26.6,58,30],{s:'ves',ink:'a',z:-7,la:.3,lmin:20,w:.9});
  L('o-naczynia-krtani',f,[2,106,5,96,9,86,13,76],{s:'ves',ink:'a',z:-7,lab:0,w:.8});
  L('o-naczynia-krtani',f,[88,22,80,24,72,26.6,64,29.6],{s:'ves',ink:'v',z:-7.02,lab:0,w:.9});
})();

/* ----- R (g): przekrój pośrodkowy (połowa lewa od strony przyśrodkowej; przód po lewej): nagłośnia z częściami i powierzchniami, dołek, fałd
   i więzadło językowo-nagłośniowe, więzadło gnykowo-nagłośniowe, ciało tłuszczowe, przedsionek, fałd i kieszonka, woreczek, fałd głosowy z plamkami,
   jama pośrednia i podgłośniowa, błona śluzowa z gruczołami, powierzchnia wewnętrzna chrząstki tarczowatej ----- */
(function(){var V=VW('R',0,120,1,'g'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'muscle',[0,0,20,0,30,6,34,14,32,20,24,22,12,22,0,20],{z:-9.2,a:.75,D:3});
  org(f,'bone',[18,28,26,26,30,30,28,36,20,36,16,32],{z:-8.8,a:1,D:1.5,sw:[.5,1.1]});
  org(f,'muscle',[80,0,90,0,92,50,90,90,86,112,80,112,82,80,82,40],{z:-9.2,a:.5,D:2});
  A('o-powierzchnia-wewnetrzna-tarcz',f,[30.6,46,62,46.4,66,52,66.4,70,35,72.4,33,56],{s:'cart',z:-8.9,hid:1,fa:.18,nohatch:1,la:[58,68],lmin:8});
  A('o-przedsionek-krtani',f,[44.6,12,50,7,58,20,62.6,34,63,52,46,53.6,35,55,33.6,52,40,49,42,40,44,30,47,20],{s:'cav',z:-8.7,fa:.45,la:[54,30],lmin:10});
  A('o-jama-posrednia',f,[33.6,55,63,53,64,61,34,61.8],{s:'cav',z:-8.65,fa:.4,lab:0});
  A('o-jama-podglosniowa',f,[35.6,65,62.4,64,68,66,69,90,40.4,90,38,80],{s:'cav',z:-8.7,fa:.45,la:[52,80],lmin:10});
  A('o-chrzastka-tarczowata',f,[26.6,46.4,30.4,46,33,56,34.2,66,34,72,30,72,29,62,27.6,52],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-wiezadlo-tarczowo-gnykowe-posrodkowe',f,[20,36,24,36,30.4,46,26.6,46.4],{s:'lig',z:-8.1,la:[24.6,41],lmin:5});
  A('o-cialo-tluszczowe-krtani',f,[28.6,32,40.8,29.4,40.2,44,30.6,46,25.6,37],{s:'fat',z:-8.3,la:[33,38],lmin:6});
  L('o-wiezadlo-gnykowo-naglosniowe',f,[28,31,34,30,40.8,28.6],{s:'lig',z:-7.9,la:.5,w:.8});
  A('o-naglosnia',f,[42,2.4,45,1.6,49.4,3.6,50,12,48.4,22,46.8,30,44.6,30.6,40.4,30.2,41,22,41.4,12,41.4,6],{s:'muc',z:-8.2,lab:0,D:2});
  A('o-chrzastka-naglosniowa',f,[44,4,47.6,5,48,12,46.4,22,44.6,32,43.6,40,42.4,47,40.6,51,39,50.4,40,44,40.8,34,41.6,24,42.2,14,42.6,8],{s:'cart',z:-8,lab:0,D:1.4,st:.3});
  A('o-czesc-nadgnykowa',f,[44,4,47.6,5,48,12,46.4,22,45,30,41.2,30,41.6,24,42.2,14,42.6,8],{s:'cart',z:-7.95,fa:0,nohatch:1,noc:1,la:[45,16],lmin:6});
  A('o-czesc-podgnykowa',f,[41.2,30,45,30,43.6,40,42.4,47,40.6,51,39,50.4,40,44,40.8,34],{s:'cart',z:-7.95,fa:0,nohatch:1,noc:1,la:[42,40],lmin:6});
  L('o-powierzchnia-przednia-nagl',f,[42.6,8,42.2,14,41.6,24,40.8,34,40,44,39,50.4],{s:'edge',z:-7.8,la:.3,w:.7});
  L('o-powierzchnia-tylna-nagl',f,[47.6,5,48,12,46.4,22,44.6,32,43.6,40,42.4,47],{s:'edge',z:-7.8,la:.3,w:.7});
  A('o-guzek-naglosniowy',f,ell(45.6,41,2.2,3,0,12),{s:'muc',z:-7.7,la:[45.6,41],lmin:5,D:1.2});
  A('o-dolek-naglosniowy',f,[32,20,36,22,40.6,24,41,28,38,28.4,33,25],{s:'meat',z:-8,la:[37,25],lmin:5});
  L('o-fald-jezykowo-naglosniowy-posrodkowy',f,[33.4,13.6,37.4,15.4,42,16.6],{s:'edge',z:-7.7,la:.5,w:.8});
  L('o-wiezadlo-jezykowo-naglosniowe',f,[33,15.8,37.4,17.4,41.6,18.6],{s:'lig',z:-7.75,la:.5,w:.6});
  L('o-wiezadlo-tarczowo-naglosniowe',f,[40.4,50,36,51,32.2,51.4],{s:'lig',z:-7.75,lab:0,w:.7});
  A('o-fald-kieszonki',f,[33.6,55.6,46,54.4,58,54,63.6,55,63.6,57.4,58,57.6,46,58,34,59],{s:'muc',z:-7.9,la:[50,56],lmin:6,D:1.2});
  A('o-kieszonka-krtaniowa',f,[34,59.4,46,58.6,58,58.4,62,58.4,60,60,46,60.4,35,61],{s:'hole',z:-7.85,la:[50,59.6],lmin:5});
  A('o-woreczek-krtaniowy',f,[35.2,59.4,34.6,54,35.2,49,37.6,48.4,38.4,54,38.4,59],{s:'hole',z:-7.86,hid:1,la:[36.6,52],lmin:5});
  A('o-fald-glosowy',f,[34,61.6,46,60.8,58,60.6,63.6,60.8,63.6,63,58,63.6,46,64,34.4,64.6],{s:'lig',z:-7.8,la:[50,62.4],lmin:6,D:1});
  A('o-przednia-plamka-zolta',f,ell(36,62.8,1.4,1,0,10),{s:'olf',z:-7.6,la:[36,62.8],lmin:4});
  A('o-tylna-plamka-zolta',f,ell(62.4,62,1.3,1,0,10),{s:'olf',z:-7.6,la:[62.4,62],lmin:4});
  A('o-chrzastki-nalewkowate',f,[62,40,64.6,38.6,66,44,68,52,69,60,66,64,62,63,62.4,56,62.6,48],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-powierzchnia-przysrodkowa-nalewk',f,[62.8,44,65,42,66.4,50,67,58,63.2,60,62.8,52],{s:'cart',z:-7.95,fa:.25,nohatch:1,la:[64.6,50],lmin:5});
  A('o-chrzastki-rozkowate',f,[62.6,38.6,64,35,66.6,36,65.4,39.4],{s:'cart',z:-7.95,lab:0});
  A('o-m-nalewkowy-poprzeczny',f,[68.6,44,74.4,44,75,62,69.6,62],{s:'mus',z:-8,lab:0});
  L('o-wciecie-miedzynalewkowe',f,[66,38,68.6,40.4,71.6,40.6,74.4,42.6],{s:'edge',z:-7.8,lab:0,w:.7});
  A('o-plytka-pierscieniowatej',f,[68,62,75,62,77,70,77,90,72,92,69,90,68,76],{s:'cart',z:-8,lab:0,D:1.5});
  A('o-luk-pierscieniowatej',f,[33,78,38,77,40,82,39,88,34,88,32,84],{s:'cart',z:-8,lab:0,D:1});
  A('o-wiezadlo-pierscienno-tarczowe',f,[31,72,34.6,72,37,77.6,33.4,78],{s:'lig',z:-8,lab:0});
  A('o-stozek-sprezysty',f,[34.4,64.8,63.6,63.2,68,64.4,68.4,72,40,76,36.4,72],{s:'lig',z:-8.6,fa:.35,lab:0});
  L('o-fald-nalewkowo-naglosniowy',f,[49,8,54,16,59,26,62.6,36],{s:'edge',z:-7.9,lab:0,w:.7});
  A('o-blona-sluzowa-krtani',f,band([47.6,6.4,46.4,20,44.8,32,43.4,44,38,52.6,34.6,58,34.4,66,36.6,74,39.4,86],1.4,1.4),{s:'muc',z:-7.85,fa:.85,la:[36,72],lmin:8});
  [[46.6,26,1.1,.8],[45.8,33,1,.8],[44,56.2,1,.7],[52,56,1,.7],[56,56,.9,.7]].forEach(function(q,i){A('o-gruczoly-krtaniowe',f,ell(q[0],q[1],q[2],q[3],0,8),{s:'gland',z:-7.7,lab:i?0:1,la:[q[0],q[1]],lmin:3})});
  for(var i=0;i<4;i++){var y=92+i*5;A('o-chrzastki-tchawicze',f,ell(39,y+1.6,2,1.4,0,10),{s:'cart',z:-8,lab:0})}
  A('o-sciana-bloniasta',f,[70,91,74,91,74,112,70,112],{s:'mus',z:-8,lab:0,cn:[0,1,2,3]});
})();

/* ----- R (h): przekrój czołowy (tylna połowa od przodu): przedsionek, fałdy i więzadła kieszonki, m. kieszonki krtaniowej, kieszonki z woreczkami,
   wargi głosowe (więzadło głosowe, m. głosowy, m. tarczowo-nalewkowy zewnętrzny), stożek sprężysty, szpary, jamy krtani, zachyłki gruszkowate ----- */
(function(){var V=VW('R',118,120,1,'h'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:57.5+(v-57.5)*s})}var l=s<0?1:0;
    org(f,'bone',X(ell(22,6,6,3,0,12)),{z:-9,a:1,D:1.5,sw:[.5,1.1]});
    org(f,'organ',X([2,58,12,56,14,72,12,96,4,98,0,80]),{z:-9.2,a:.45,D:3});
    A('o-blona-tarczowo-gnykowa',f,X([18,8.6,26,8.6,21.6,22,15.6,22]),{s:'lig',z:-8.4,lab:0});
    A('o-plytka-tarczowatej',f,X([14,22,20,22,21,46,20,70,14,72,13,46]),{s:'cart',z:-8.2,lab:0,D:1.5});
    A('o-chrzastka-pierscieniowata',f,X([22,76,30,72,32,80,32,94,24,96,20,90]),{s:'cart',z:-8.2,lab:0,D:1.5});
    A('o-zachylek-gruszkowaty',f,X([21.6,10,30,10,33,20,34,34,30,44,24,44,21.6,30]),{s:'meat',z:-8.1,lab:0});
    A('o-fald-nalewkowo-naglosniowy',f,X([33,6,38,4,40,12,40,30,38.6,44,34,44,34,30,33,18]),{s:'muc',z:-8,lab:0,D:2});
    A('o-blona-czworokatna',f,X(band([36.2,8,37,20,37.4,32,38.6,44,41,49.6],1.1,1)),{s:'lig',z:-7.9,lab:l,la:X([37.2,26]),lmin:6});
    A('o-fald-kieszonki',f,X([38.6,44,43,46,50,50.4,50,54,44,55,37.6,54]),{s:'muc',z:-7.85,lab:l,la:X([45,51]),lmin:6,D:1.5});
    A('o-m-kieszonki-krtaniowej',f,X([38.8,47.6,43,49.2,46.4,51.4,42,52.6,38.8,52]),{s:'mus',z:-7.8,fa:.8,lab:l,la:X([41.6,50.4]),lmin:4});
    L('o-wiezadlo-kieszonki',f,X([42,53.2,46,53.8,49.4,53.2]),{s:'lig',z:-7.7,lab:l,la:.5,w:.7});
    A('o-kieszonka-krtaniowa',f,X([37.6,54,44,55.4,50,54.6,48,57.4,42,58.4,34,58,31,55]),{s:'hole',z:-7.9,lab:l,la:X([40,56.4]),lmin:5});
    A('o-woreczek-krtaniowy',f,X([31,55,30,46,31.4,38,34,38,34.6,46,35,54]),{s:'hole',z:-7.92,hid:1,lab:l,la:X([32.4,46]),lmin:5});
    A('o-wargi-glosowe',f,X([34,58.2,42,58.6,48,59.6,53,61.6,48,63.2,40,64.6,33,66]),{s:'muc',z:-7.85,lab:l,la:X([38,62]),lmin:6,D:1.5});
    A('o-m-glosowy',f,X([42,59.4,48,60.4,50.4,62,46.4,63.2,41,63.4]),{s:'mus',z:-7.8,lab:l,la:X([45.6,61.6]),lmin:4});
    A('o-wiezadlo-glosowe',f,X([50,60.6,53,61.6,50.4,62.6]),{s:'lig',z:-7.75,lab:l,la:X([51,61.6]),lmin:3});
    A('o-m-tarczowo-nalewkowy-zewnetrzny',f,X([24,52,33,54,34,58,33,66,26,68,22,62]),{s:'mus',z:-7.85,lab:l,la:X([28,60]),lmin:5});
    A('o-stozek-sprezysty',f,X(band([51,62.8,44,66,38,70,33,74],1.2,1.6)),{s:'lig',z:-7.8,lab:l,la:X([42,67.6]),lmin:5});
    A('o-m-pierscienno-nalewkowy-boczny',f,X([22,66,28,66,33,70,30,74.6,22,74]),{s:'mus',z:-7.85,lab:l,la:X([26,70]),lmin:5});
    [[40,49],[44.4,50.6]].forEach(function(q,i){A('o-gruczoly-krtaniowe',f,X(ell(q[0],q[1],.9,.7,0,8)),{s:'gland',z:-7.75,lab:0})});
    A('o-chrzastki-tchawicze',f,X([28,98,36,97,36,100,28,101]),{s:'cart',z:-8.2,lab:0});
  });
  A('o-jama-krtani',f,[38,4,77,4,77,44,84,58,86,96,29,96,31,58,38,44],{s:'cav',z:-8.9,fa:0,nohatch:1,noc:1,la:[57.5,30],lmin:12});
  A('o-przedsionek-krtani',f,[40,4,75,4,75,30,77,44,72,50,57.5,51,43,50,38,44,40,30],{s:'cav',z:-8.6,fa:.35,lab:0});
  A('o-jama-posrednia',f,[43,50,72,50,77,58,62,60,53,60,38,58],{s:'cav',z:-8.55,fa:.3,la:[57.5,56],lmin:6});
  A('o-jama-podglosniowa',f,[48,63.4,67,63.4,80,70,86,80,86,96,29,96,29,80,35,70],{s:'cav',z:-8.6,fa:.35,lab:0});
  L('o-szpara-przedsionka',f,[50.4,52.4,57.5,52.6,64.6,52.4],{s:'proj',z:-7.6,la:.5,w:.8});
  A('o-szpara-glosni',f,[53,61.6,57.5,61,62,61.6,57.5,62.4],{s:'hole',z:-7.7,la:[57.5,61.8],lmin:3});
  A('o-glosnia',f,[33,58,82,58,82,66.4,33,66.4],{s:'cav',z:-7.6,fa:0,nohatch:1,noc:1,la:[57.5,64.8],lmin:10});
  L('o-blona-sluzowa-krtani',f,[40,4,40.6,12,40.4,30,38.6,44,43,46,50,50.4,50,54,44,55.4,48,57.4,48,59.6,53,61.6,48,63.2,40,66,35,70,29.6,80,29.6,96],{s:'septum',z:-7.6,lab:0,w:1.2});
})();

/* ----- R (i): obraz laryngoskopowy (lusterko krtaniowe; nagłośnia u góry): dołki i fałdy językowo-nagłośniowe, fałdy gardłowo-nagłośniowe, wejście do krtani,
   guzki, wcięcie międzynalewkowe, fałdy kieszonki, fałdy głosowe z plamkami żółtymi, szpara głośni (część międzybłoniasta i międzychrząstkowa), zachyłki gruszkowate ----- */
(function(){var V=VW('R',238,120,1,'i'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  org(f,'muscle',ell(56,56,55,55,0,40),{z:-9.4,a:.22,D:6});
  org(f,'muscle',[8,2,104,2,104,12,56,16,8,12],{z:-9.2,a:.6,D:3});
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:56+(v-56)*s})}var l=s<0?1:0;
    A('o-zachylek-gruszkowaty',f,X([6,42,16,37,22,40,26,56,32,72,36,86,30,96,18,94,10,80,6,60]),{s:'meat',z:-8.6,lab:l,la:X([16,66]),lmin:8,D:3});
    A('o-dolek-naglosniowy',f,X([31,13,41,13.4,53,15,53,19.4,41,20,31,18.6]),{s:'meat',z:-8.5,lab:l,la:X([42,17]),lmin:5});
    L('o-faldy-jezykowo-naglosniowe-boczne',f,X([28,12.4,30,17,31,21]),{s:'edge',z:-8.2,lab:l,la:.5,w:.8});
    L('o-faldy-gardlowo-naglosniowe',f,X([24,26,16,28.4,8,33]),{s:'edge',z:-8.2,lab:l,la:.5,w:.8});
    A('o-fald-nalewkowo-naglosniowy',f,X(band([25,28,26,40,30,54,36,68,42,80,47,88],4,3.4)),{s:'muc',z:-8.3,lab:l,la:X([27,46]),lmin:8,D:2});
    A('o-guzek-klinowaty',f,X(ell(34.6,64,2.6,3.4,-14,12)),{s:'muc',z:-8.1,lab:l,la:X([34.6,64]),lmin:4,D:1.5});
    A('o-guzek-rozkowaty',f,X(ell(44,82,2.6,3,-20,12)),{s:'muc',z:-8.1,lab:l,la:X([44,82]),lmin:4,D:1.5});
    A('o-fald-kieszonki',f,X([44,38,48,38.6,44,52,40,66,38.4,76,34.6,76,34.6,64,38,50]),{s:'muc',z:-8.2,lab:l,la:X([39.6,58]),lmin:6,D:1.5});
    A('o-fald-glosowy',f,X([52.6,39,54.6,39.6,50,56,46.6,72,45.6,78,43.6,78,45,68,48.6,54]),{s:'lig',z:-8.1,lab:l,la:X([48.4,60]),lmin:5,D:1});
    A('o-wargi-glosowe',f,X([52.6,39,54.6,39.6,50,56,46.6,72,45.6,78,43.6,78,45,68,48.6,54]),{s:'lig',z:-8.09,fa:0,nohatch:1,noc:1,lab:0});
    A('o-przednia-plamka-zolta',f,X(ell(53.8,42.6,.9,1.5,-18,10)),{s:'olf',z:-8,lab:l,la:X([53.8,42.6]),lmin:3});
    A('o-tylna-plamka-zolta',f,X(ell(45.2,76.6,1.1,1.5,-10,10)),{s:'olf',z:-8,lab:l,la:X([45.2,76.6]),lmin:3});
  });
  L('o-fald-jezykowo-naglosniowy-posrodkowy',f,[56,12.6,56,16,56,20],{s:'edge',z:-8.2,lab:0,w:.8});
  A('o-naglosnia',f,[26,20,40,18.6,56,18.4,72,18.6,86,20,88,26,82,32,70,34,56,35,42,34,30,32,24,26],{s:'muc',z:-8.4,la:[56,25],lmin:8,D:3});
  A('o-guzek-naglosniowy',f,ell(56,36.6,5,2.6,0,14),{s:'muc',z:-8.3,lab:0,D:1.5});
  A('o-wejscie-do-krtani',f,[24,26,30,32,42,34,56,35,70,34,82,32,88,26,87,40,82,54,76,68,70,80,65,88,56,92,47,88,42,80,36,68,30,54,25,40],{s:'hole',z:-8.7,fa:.35,nohatch:1,lab:0});
  L('o-wciecie-miedzynalewkowe',f,[48.6,88,52,90.6,56,92,60,90.6,63.4,88],{s:'edge',z:-8,lab:0,w:.8});
  A('o-szpara-glosni',f,[55,40,57,40,61.8,56,65,72,65.4,80,63,88,56,90,49,88,46.6,80,47,72,50.2,56],{s:'hole',z:-8.15,la:[56,62],lmin:8});
  A('o-czesc-miedzybloniasta',f,[55,40,57,40,61.8,56,65,72,65.8,78,46.2,78,47,72,50.2,56],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,la:[56,56],lmin:6});
  A('o-czesc-miedzychrzastkowa',f,[46.2,78,65.8,78,65.4,80,63,88,56,90,49,88,46.6,80],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,la:[56,84],lmin:5});
  A('o-glosnia',f,[42.6,38,69.4,38,68.6,80,43.4,80],{s:'cav',z:-8.05,fa:0,nohatch:1,noc:1,lab:0});
})();

/* ----- R (j): przekrój poziomy na wysokości fałdów głosowych (od góry; przód u góry): więzadła głosowe, m. głosowy – część tarczowo-głosowa (przednia)
   i nalewkowo-głosowa (tylna), m. tarczowo-nalewkowy zewnętrzny, mm. pierścienno-nalewkowe boczny i tylny, m. nalewkowy poprzeczny, szpara głośni ----- */
(function(){var V=VW('R',2,238,.9,'j'),A=V.A,L=V.L,M=V.M,org=V.org,f='R';
  A('o-chrzastka-tarczowata',f,[55,4,94,68,90,71,55,10.4,20,71,16,68],{s:'cart',z:-8.4,lab:0,D:1.5,cn:[0,1,2,3,4,5]});
  A('o-chrzastka-pierscieniowata',f,[30,92,46,100,64,100,80,92,82,98,64,104,46,104,28,98],{s:'cart',z:-8.6,lab:0,D:1.5});
  both(function(s){function X(P){return P.map(function(v,i){return i%2?v:55+(v-55)*s})}var l=s<0?1:0;
    A('o-chrzastki-nalewkowate',f,X([40,74,48.4,70.4,50,76,47,84,38,86,33.6,82]),{s:'cart',z:-8.2,lab:0,D:1.2});
    L('o-wiezadlo-glosowe',f,X([55,12.6,52.4,30,50.8,50,49.6,70.6]),{s:'lig',z:-7.9,lab:l,la:.4,w:.7});
    A('o-m-tarczowo-glosowy',f,X([54.6,12.6,51.8,30,50.6,41,46,41,47,28,52.4,12.6]),{s:'mus',z:-8,lab:l,la:X([50,27]),lmin:5,fib:[X([53.6,14,48,40])]});
    A('o-m-nalewkowo-glosowy',f,X([50.6,41,50,56,49.4,70,44.6,72,43.6,56,46,41]),{s:'mus',z:-8,lab:l,la:X([47.4,56]),lmin:5,fib:[X([45,70,49.4,44])]});
    A('o-m-tarczowo-nalewkowy-zewnetrzny',f,X([52.4,12.6,46,41,43.6,56,44.6,72,38.4,74,34,56,38,36,48,12.6]),{s:'mus',z:-8.05,lab:l,la:X([41,50]),lmin:5});
    A('o-m-pierscienno-nalewkowy-boczny',f,X([23,54,27.4,52,36.6,80,33.4,84,26,72]),{s:'mus',z:-8.1,lab:l,la:X([29,66]),lmin:5});
    A('o-m-pierscienno-nalewkowy-tylny',f,X([33,85.4,38,87.4,52,94,52,99,40,98,30,90]),{s:'mus',z:-8.1,lab:l,la:X([40,93]),lmin:5});
  });
  A('o-m-nalewkowy-poprzeczny',f,[46,84,64,84,64,90,46,90],{s:'mus',z:-8.1,la:[55,87],lmin:5,cn:[0,1,2,3]});
  A('o-szpara-glosni',f,[55,14,60.4,50,61,70,60,76,56,80,54,80,50,76,49,70,49.6,50],{s:'hole',z:-8.15,lab:0});
  A('o-czesc-miedzybloniasta',f,[55,14,60.4,50,61,70,49,70,49.6,50],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,lab:0});
  A('o-czesc-miedzychrzastkowa',f,[49,70,61,70,60,76,56,80,54,80,50,76],{s:'hole',z:-8.12,fa:0,nohatch:1,noc:1,lab:0});
  A('o-glosnia',f,[44,12,66,12,66,72,44,72],{s:'cav',z:-8.3,fa:0,nohatch:1,noc:1,lab:0});
})();

/* ----- R (k): położenia szpary głośni (od góry; przód u góry) i mięśnie, które je wywołują (wg Bochenka): oddechowe – m. pierścienno-nalewkowy tylny
   (romb); szept – m. pierścienno-nalewkowy boczny (część międzychrząstkowa otwarta); fonacja – m. nalewkowy i m. tarczowo-nalewkowy zewnętrzny (zwarcie) ----- */
(function(){var f='R';
  function mini(ox,ap,ar,lg,acts){var V=VW(f,ox,244,1,lg),A=V.A,L=V.L;
    L('o-chrzastka-tarczowata',f,[10,46,28,6,46,46],{s:'edge',z:-8,lab:0,nohit:1,w:.8});
    both(function(s){function X(P){return P.map(function(v,i){return i%2?v:28+(v-28)*s})}
      var vx=28+ap,ty=62;A('o-chrzastki-nalewkowate',f,X([vx-1,ty-6,vx+5,ty-2,vx+6+ar,ty+6,vx+1,ty+8,vx-2,ty+3]),{s:'cart',z:-7.9,lab:0,nohit:1,D:.8});
      L('o-fald-glosowy',f,X([28,8.4,(28+vx)/2,34,vx-.6,ty-5.4]),{s:'lig',z:-7.8,lab:0,nohit:1,w:1})});
    acts.forEach(function(a){L(a[0],f,a[1],{s:'ves',ink:'a',z:-7.6,la:.5,lmin:6,w:.8});L(a[0],f,a[2],{s:'ves',ink:'a',z:-7.6,lab:0,nohit:1,w:.8})})}
  mini(118,12,4,'k1',[['o-m-pierscienno-nalewkowy-tylny',[48,74,46,79,43,83],[44.6,80.6,43,83,46,82.4]]]);
  mini(194,2,-3,'k2',[['o-m-pierscienno-nalewkowy-boczny',[42,72,38,64,35.6,58],[37.6,60.4,35.6,58,35,61]]]);
  mini(270,0,0,'k3',[['o-m-nalewkowy',[22,76,25,76,27.6,76],[26,74.6,27.6,76,26,77.4]],['o-m-tarczowo-nalewkowy-zewnetrzny',[40,40,36,50,33,58],[35,55.6,33,58,33.4,55]]]);
  /* szpary: romb (oddech), trójkąt międzychrząstkowy (szept), zwarta (fonacja) */
  A('o-szpara-glosni',f,[146,252.4,153,280,146,314,139,280],{s:'hole',z:-8,lab:0,nohit:1});
  A('o-szpara-glosni',f,[222,252.4,223.2,296,226,312,222,316,218,312,220.8,296],{s:'hole',z:-8,lab:0,nohit:1});
  A('o-szpara-glosni',f,[298,252.4,298.6,300,298,312,297.4,300],{s:'hole',z:-8,lab:0,nohit:1});
})();

/* ----- S: płuca – (a) płuco prawe od strony przyśrodkowej (przód po lewej), (b) płuco lewe od strony przyśrodkowej (przód po prawej): wnęka i korzeń,
   bruzdy i wyciski, więzadło płucne i krezka, części powierzchni, segmenty; (c) płuco prawe i (d) lewe od strony bocznej – segmenty 1–10, szczeliny,
   powierzchnia żebrowa i międzypłatowa; (e) podstawy płuc (od dołu, przód u góry); (f) zrazik i grono (mikro); (g) przekrój tchawicy; (h) ostroga od góry ----- */
(function(){var f='S';
function catS(){var P=[],cn=[],a,i;for(a=0;a<arguments.length;a++){var Q=arguments[a],s=0;
    if(P.length){if(Math.abs(Q[0]-P[P.length-2])<1e-6&&Math.abs(Q[1]-P[P.length-1])<1e-6)s=2;cn.push((P.length>>1)-1)}for(i=s;i<Q.length;i++)P.push(Q[i])}
  if(Math.abs(P[0]-P[P.length-2])<1e-6&&Math.abs(P[1]-P[P.length-1])<1e-6){P.length-=2;cn.push(0)}return {P:P,cn:cn}}
function seg(V,id,P,la,o){var q={s:'seg',z:-8.4,fa:.72,lab:0,la:la,lmin:8,D:3};for(var k in o||{})q[k]=o[k];V.A(id,f,P,q)}
function disc(V,id,x,y,r,o,hole){var q={z:-7.6,lab:0,D:1};for(var k in o||{})q[k]=o[k];V.A(id,f,ell(x,y,r,r,0,14),q);if(hole)V.A(id,f,ell(x,y,r*.55,r*.55,0,12),{s:'hole',z:q.z+.02,lab:0,nohit:1})}

/* ---------- (a) płuco prawe, powierzchnia przyśrodkowa ---------- */
(function(){var V=VW(f,0,4,1,'a',null,function(x,y){var u=(80-x)/80,v=y/116;return [x+2.6*Math.sin(Math.PI*v)*Math.pow(x/80,3)-1.6*Math.sin(Math.PI*v)*Math.pow(u,3),y-14*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*x/80)*Math.pow(v,6)]});
  var OUT=[40,2,30,6,22,16,16,30,12,46,11,54,10,62,10,78,12,90,16,100,18,104,30,100,44,98,58,101,68,108,74,114,76,100,77,84,76,66,73,48,68,30,60,16,50,6];
  V.A('o-pluco-prawe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[10,15]});
  V.A('o-powierzchnia-srodpiersiowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[24,30],lmin:12});
  seg(V,'o-s1-p',[16,30,22,16,30,6,40,2,50,6,60,16,68,30,40,28],[40,14]);
  seg(V,'o-s3-p',[16,30,40,28,47,38,41,44,39,52,24,52,11,54,12,46],[26,42]);
  seg(V,'o-s2-p',[40,28,68,30,71.5,42.6,63,43.6,54.2,44.6,47,38],[58,38]);
  seg(V,'o-s6-p',[54.2,44.6,63,43.6,71.5,42.6,73,48,76,66,66,67,56,68,50,66,55.4,52],[64,58],{lab:1});
  seg(V,'o-s5-p',[11,54,24,52,39,52,40,62,45.4,66.2,41,78,36,92,30,100,18,104,16,100,12,90,10,78,10,62],[24,76]);
  seg(V,'o-s7-p',[45.4,66.2,46,84,48,96,44,98,38,98.9,40.4,88,41,78],[43.4,86],{lab:1});
  seg(V,'o-s8-p',[41,78,36,92,30,100,38,98.9,40.4,88],[37.6,95]);
  seg(V,'o-s10-p',[50,66,56,68,66,67,76,66,77,84,76,100,74,114,68,108,58,101,44,98,48,96,46,84,45.4,66.2],[66,90],{lab:1});
  V.L('o-szczelina-skosna',f,[54.2,44.6,63,43.6,71.5,42.6],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-skosna',f,[45.4,66.2,41,78,36,92,30,100],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-pozioma',f,[11,54,24,52,39,52],{s:'fiss',z:-7.9,lab:0});
  V.L('o-brzeg-tylny',f,[74,114,76,100,77,84,76,66,73,48,68,30,60,16],{s:'edge',z:-7.9,la:.4,w:.9});
  /* bruzdy (narządy śródpiersia) i wyciski */
  V.A('o-wycisk-sercowy',f,[14,60,24,58,32,62,35,72,32,82,24,88,16,88,12.6,78,12.4,66],{s:'cav',z:-8.1,fa:.55,lab:0,D:2});
  V.A('o-bruzda-zgg',f,band([36,40,34,32,32,24],4.4,4.6),{s:'cav',z:-8.05,fa:.6,la:[34,32],lmin:6});
  V.A('o-bruzda-zrgp',f,band([32,24,31,16,32,8],4.2,3.6),{s:'cav',z:-8.05,fa:.6,la:[31.6,16],lmin:6});
  V.A('o-bruzda-tpp',f,band([36,9,42,8,48,9.6,53,12],3.2,2.8),{s:'cav',z:-8.05,fa:.6,la:[45,8.6],lmin:6});
  V.A('o-bruzda-znp',f,band([66,74,64,60,60,44,54,36,46,33,38,36],4,3.6),{s:'cav',z:-8.04,fa:.6,la:[60,44],lmin:6});
  V.A('o-bruzda-przelyk',f,band([60,62,60,74,59,86,58,98],3.6,3.6),{s:'cav',z:-8.03,fa:.6,la:[59.4,82],lmin:6});
  V.A('o-wglebienie-zgd',f,ell(41,93,5,3.6,-10,14),{s:'cav',z:-8.03,fa:.6,la:[41,93],lmin:5});
  /* wnęka, korzeń, krezka i więzadło płucne, części powierzchni */
  V.A('o-wneka-pluca',f,ell(47,52,8.4,14.4,0,18),{s:'cav',z:-7.9,fa:.3,lab:0});
  V.A('o-wiezadlo-plucne',f,[44,66,50,66,51,80,50,94,48,96,46,84],{s:'mem',z:-7.85,la:[48,84],lmin:6});
  V.L('o-krezka-pluca',f,[39,52,40,44,43,39,47,37.6,51,39,54.4,44,55.4,52,54,62,51,67,51,80,50,94,48,96.4,46,84,44,66,40.6,62,39,52],{s:'border',z:-7.7,la:.06,w:.8});
  V.A('o-korzen-pluca',f,[41,44,47,40,53,44,54,54,51,64,44,64,41,56],{s:'cav',z:-7.75,fa:0,nohatch:1,noc:1,la:[47,52],lmin:6});
  V.A('o-czesc-kregowa',f,[55,40,68,30,73,48,76,66,77,84,76,100,74,114,62,104,52,96,51,80,51,67,55,54],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,la:[67,78],lmin:10});
  V.A('o-czesc-srodpiersiowa-pluca',f,[16,30,40,28,41,44,40,62,44,66,46,84,48,96,30,100,18,104,12,90,10,62,12,46],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,la:[22,64],lmin:10});
  /* przekroje tworów korzenia: oskrzele nadtętnicze (górne), t. płucna, oskrzele podtętnicze, żż. płucne (przód i dół) */
  disc(V,'o-op-gorne-prawe',50.6,42.6,3,{s:'cart'},1);disc(V,'o-op-dolne-prawe',50,55,3.6,{s:'cart'},1);
  disc(V,'o-t-plucna-prawa',44.6,47.6,3.4,{s:'ves',ink:'a'});disc(V,'o-z-plucna-gorna',41.6,56,2.8,{s:'ves',ink:'v'});disc(V,'o-z-plucna-dolna',47,62,2.8,{s:'ves',ink:'v'});
  disc(V,'o-gg-oskrzelowe',53.6,49.4,.8,{s:'ves',ink:'a',z:-7.5});
  [[53,59,1.4,1],[42.4,61.6,1.2,.9]].forEach(function(q){V.A('o-wezly-oskrzelowo-plucne',f,ell(q[0],q[1],q[2],q[3],30,10),{s:'node',z:-7.55,lab:0})});
  [[48.6,72],[48.6,79],[48.4,86]].forEach(function(q,i){V.A('o-wezly-wiezadla-plucnego',f,ell(q[0],q[1],1.2,.9,80,10),{s:'node',z:-7.5,lab:i?0:1,la:q,lmin:4})});
})();

/* ---------- (b) płuco lewe, powierzchnia przyśrodkowa (przód po prawej) ---------- */
(function(){var V=VW(f,88,4,1,'b',null,function(x,y){var u=x/72,v=y/112;return [x-2.6*Math.sin(Math.PI*v)*Math.pow(1-u,3)+1.6*Math.sin(Math.PI*v)*Math.pow(u,3),y-14*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[40,2,30,6,20,16,12,30,9,40,8,48,6,66,6,84,8,100,12,112,22,104,36,100,50,102,62,104,66,98,64,92,58,86,56,78,60,70,68,64,70,58,68,46,64,30,58,16,50,6];
  V.A('o-pluco-lewe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[9,13]});
  V.A('o-powierzchnia-srodpiersiowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s1-l',[12,30,20,16,30,6,40,2,50,6,58,16,64,30,40,28],[40,14]);
  seg(V,'o-s2-l',[40,28,12,30,9,40,19,42,28.8,44.6,36,38],[22,37]);
  seg(V,'o-s3-l',[40,28,64,30,68,46,70,58,56,57,44,56,36,38],[56,42]);
  seg(V,'o-s4-l',[44,56,56,57,70,58,68,64,60,70,56,78,46,79,42,80,37,66.2],[52,68]);
  seg(V,'o-s5-l',[56,78,58,86,64,92,66,98,62,104,50,102,46,92,42,80,46,79],[54,92]);
  seg(V,'o-s6-l',[9,40,8,48,6,66,16,67,26,66,31,66,27.6,52,28.8,44.6,19,42],[16,56],{lab:1});
  seg(V,'o-s7-l',[37,66.2,42,80,41.6,90,43,101,36,100,31,101.4,32,94,34,82,36,66],[38,88],{lab:1});
  seg(V,'o-s8-l',[42,80,46,92,50,102,43,101,41.6,90],[45,96]);
  seg(V,'o-s10-l',[6,66,16,67,26,66,31,66,36,66,34,82,32,94,31,101.4,22,104,12,112,8,100,6,84],[14,90],{lab:1});
  V.L('o-szczelina-skosna',f,[28.8,44.6,19,42,9,40],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-skosna',f,[37,66.2,42,80,46,92,50,102],{s:'fiss',z:-7.9,lab:0});
  V.L('o-wciecie-sercowe',f,[70,58,68,64,60,70,56,78,58,86,64,92],{s:'edge',z:-7.9,lab:0,w:.9});
  V.L('o-brzeg-tylny',f,[12,112,8,100,6,84,6,66,8,48,9,40,12,30,20,16],{s:'edge',z:-7.9,lab:0,w:.9});
  V.A('o-wycisk-sercowy',f,[67,50,56,54,46,62,41.6,76,44,90,52,98,61,101,64,92,58,86,56,78,60,70,68,64,69.4,57],{s:'cav',z:-8.1,fa:.6,la:[49,78],lmin:6,D:2});
  V.A('o-bruzda-luk-aorty',f,band([46,40,44,32,38,26,30,26,24,30,20,38,18,48],5.4,5.6),{s:'cav',z:-8.05,fa:.6,la:[34,25],lmin:6});
  V.A('o-bruzda-aorty-zstepujacej',f,band([18,48,17,62,17,78,18,96,19,108],5.4,5),{s:'cav',z:-8.05,fa:.6,la:[17.6,80],lmin:6});
  V.A('o-bruzda-tpl',f,band([30,26,32,18,36,10,40,5],3.4,2.6),{s:'cav',z:-8.04,fa:.6,la:[33,16],lmin:6});
  V.A('o-bruzda-zrgl',f,band([46,22,48,14,50,8],2.6,2),{s:'cav',z:-8.04,fa:.5,la:[48,14],lmin:5});
  V.A('o-wneka-pluca',f,ell(36,52,8.4,14.4,0,18),{s:'cav',z:-7.9,fa:.3,lab:0});
  V.A('o-wiezadlo-plucne',f,[30,66,36,66,34,82,32,94,30,96,29,82],{s:'mem',z:-7.85,lab:0});
  V.L('o-krezka-pluca',f,[44,52,43,44,40,39,36,37.6,32,39,28.6,44,27.6,52,29,62,30,67,29,82,30,96.4,32,94,34,82,36,66,42.4,62,44,52],{s:'border',z:-7.7,lab:0,w:.8});
  V.A('o-korzen-pluca',f,[42,44,36,40,30,44,29,54,32,64,39,64,42,56],{s:'cav',z:-7.75,fa:0,nohatch:1,noc:1,lab:0});
  V.A('o-czesc-kregowa',f,[28,40,12,30,9,40,8,48,6,66,6,84,8,100,12,112,22,104,30,97,29,82,30,67,28,54],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,lab:0});
  V.A('o-czesc-srodpiersiowa-pluca',f,[64,30,40,28,42,44,43,62,36,66,34,82,32,94,36,100,50,102,62,104,66,98,64,92,58,86,56,78,60,70,68,64,70,58,68,46],{s:'lung',z:-8.5,fa:0,nohatch:1,noc:1,lab:0});
  disc(V,'o-t-plucna-lewa',35,42,3.6,{s:'ves',ink:'a'});disc(V,'o-oskrzele-glowne-lewe',31,52,3.8,{s:'cart'},1);
  disc(V,'o-z-plucna-gorna',41,53,2.8,{s:'ves',ink:'v'});disc(V,'o-z-plucna-dolna',36,62,2.8,{s:'ves',ink:'v'});disc(V,'o-gg-oskrzelowe',28,47,.8,{s:'ves',ink:'a',z:-7.5});
  [[30.8,74],[31,82]].forEach(function(q){V.A('o-wezly-wiezadla-plucnego',f,ell(q[0],q[1],1.2,.9,80,10),{s:'node',z:-7.5,lab:0})});
  V.A('o-wezly-oskrzelowo-plucne',f,ell(40.6,46,1.4,1,20,10),{s:'node',z:-7.55,lab:0});
})();

/* ---------- (c) płuco prawe od strony bocznej (przód po prawej): segmenty, szczeliny, powierzchnia żebrowa i międzypłatowa ---------- */
(function(){var V=VW(f,180,4,1,'c',null,function(x,y){var u=x/76,v=y/116;return [x-3*Math.sin(Math.PI*v)*Math.pow(1-u,3)+1.8*Math.sin(Math.PI*v)*Math.pow(u,3),y-15*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[36,2,46,6,54,16,60,30,64,46,66,58,68,78,70,92,72,104,73,108,60,110,58,110,44,112,28,114,14,116,8,114,4,100,2,84,2,72,2,56,3,40,8,32,14,18,24,8];
  V.A('o-pluco-prawe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[9,15]});
  V.A('o-powierzchnia-zebrowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[46,40],lmin:12});
  seg(V,'o-s1-p',[36,2,46,6,54,16,60,30,45,29,30,30,18,31,8,32,14,18,24,8],[34,16]);
  seg(V,'o-s2-p',[8,32,18,31,30,30,28,48,26,64,14,52,3,40],[16,42]);
  seg(V,'o-s3-p',[30,30,45,29,60,30,64,46,66,58,54,60,40,62,26,64,28,48],[46,44]);
  seg(V,'o-s4-p',[26,64,40,62,54,60,60,84,66,109,58,110,48,92,38,78,31,70],[48,74]);
  seg(V,'o-s5-p',[54,60,66,58,68,78,70,92,72,104,73,108,66,109,60,84],[65,84]);
  seg(V,'o-s6-p',[3,40,14,52,26,64,31,70,16,73,2,72,2,56],[13,60]);
  seg(V,'o-s10-p',[2,72,16,73,20,90,28,114,14,116,8,114,4,100,2,84],[11,94]);
  seg(V,'o-s9-p',[16,73,31,70,38,78,40,96,44,112,28,114,20,90],[30,94]);
  seg(V,'o-s8-p',[38,78,48,92,58,110,44,112,40,96],[46,102]);
  V.L('o-szczelina-skosna',f,[3,40,14,52,26,64,31,70,38,78,48,92,58,110],{s:'fiss',z:-7.9,lab:0});
  V.L('o-szczelina-pozioma',f,[26,64,40,62,54,60,66,58],{s:'fiss',z:-7.9,lab:0});
  V.A('o-powierzchnie-miedzyplatowe',f,band([14,52,26,64,31,70,38,78,48,92,54,102],2.2,2.2),{s:'mem',z:-7.95,fa:.45,la:[40,84],lmin:8});
  V.L('o-brzeg-tylny',f,[8,114,4,100,2,84,2,72,2,56,3,40,8,32,14,18],{s:'edge',z:-7.9,lab:0,w:.9});
})();

/* ---------- (d) płuco lewe od strony bocznej (przód po lewej) ---------- */
(function(){var V=VW(f,266,4,1,'d',null,function(x,y){var u=(80-x)/78,v=y/115;return [x+3*Math.sin(Math.PI*v)*Math.pow(x/80,3)-1.8*Math.sin(Math.PI*v)*Math.pow(u,3),y-15*u*u*Math.pow(v,2.4)+3*Math.sin(Math.PI*u)*Math.pow(v,6)]});
  var OUT=[44,2,34,6,26,16,20,30,16,46,15,58,18,64,22,70,20,78,14,86,10,96,8,104,20,108,36,111,52,113,66,115,72,113,76,100,78,84,78,72,78,56,77,40,72,32,66,18,56,8];
  V.A('o-pluco-lewe',f,OUT,{s:'lung',z:-8.6,lab:0,D:6,cn:[11,16]});
  V.A('o-powierzchnia-zebrowa',f,OUT,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s1-l',[44,2,56,8,66,18,72,32,62,31,50,30,35,29,20,30,26,16,34,6],[44,16]);
  seg(V,'o-s2-l',[50,30,62,31,72,32,77,40,66,52,54,64,52,48],[64,42]);
  seg(V,'o-s3-l',[20,30,35,29,50,30,52,48,54,64,49,70,42,78,30,62,15,58,16,46],[34,46]);
  seg(V,'o-s4-l',[15,58,30,62,42,78,32,92,26,86,20,78,22,70,18,64],[28,72]);
  seg(V,'o-s5-l',[20,78,26,86,32,92,20,108,8,104,10,96,14,86],[19,96]);
  seg(V,'o-s6-l',[77,40,78,56,78,72,64,73,49,70,54,64,66,52],[66,60]);
  seg(V,'o-s10-l',[78,72,78,84,76,100,72,113,66,115,52,113,60,90,64,73],[68,96]);
  seg(V,'o-s9-l',[64,73,60,90,52,113,36,111,40,96,42,78,49,70],[50,94]);
  seg(V,'o-s8-l',[42,78,40,96,36,111,20,108,32,92],[34,100]);
  V.L('o-szczelina-skosna',f,[77,40,66,52,54,64,49,70,42,78,32,92,20,108],{s:'fiss',z:-7.9,lab:0});
  V.A('o-powierzchnie-miedzyplatowe',f,band([66,52,54,64,49,70,42,78,32,92,24,102],2.2,2.2),{s:'mem',z:-7.95,fa:.45,lab:0});
})();

/* ---------- (e) podstawy płuc od dołu (przód u góry): prawa – płat środkowy z przodu, dolny z tyłu; lewa – języczek i płat dolny ---------- */
(function(){var V=VW(f,180,128,1,'e');
  var R0=[8,6,28,2,44,8,52,22,50,40,42,54,28,60,12,56,4,44,2,26];
  V.A('o-pluco-prawe',f,R0,{s:'lung',z:-8.6,lab:0,D:5});V.A('o-podstawa-pluca',f,R0,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,la:[26,30],lmin:10});
  seg(V,'o-s4-p',[8,6,22,3,24,14,12,18,3,16],[14,10]);seg(V,'o-s5-p',[22,3,28,2,44,8,46,14,36,18,24,14],[34,10]);
  seg(V,'o-s8-p',[12,18,24,14,36,18,32,30,18,34,6,30],[22,24]);seg(V,'o-s7-p',[36,18,46,14,52,22,50,40,40,38,32,30],[44,28]);
  seg(V,'o-s9-p',[3,16,12,18,6,30,18,34,16,46,4,44,2,26],[9,34]);seg(V,'o-s10-p',[18,34,32,30,40,38,50,40,42,54,28,60,12,56,4,44,16,46],[30,48]);
  var L0=[100,6,80,2,64,8,58,22,60,40,68,54,82,60,98,56,106,44,108,26];
  V.A('o-pluco-lewe',f,L0,{s:'lung',z:-8.6,lab:0,D:5});V.A('o-podstawa-pluca',f,L0,{s:'lung',z:-8.55,fa:0,nohatch:1,noc:1,lab:0});
  seg(V,'o-s5-l',[100,6,80,2,64,8,62,14,74,18,90,16,104,14],[84,9]);
  seg(V,'o-s8-l',[62,14,74,18,90,16,94,28,80,32,64,30,58,22],[76,24]);seg(V,'o-s7-l',[58,22,64,30,62,38,60,40],[61,31],{lmin:20});
  seg(V,'o-s9-l',[90,16,104,14,108,26,106,44,96,44,94,28],[101,30]);seg(V,'o-s10-l',[64,30,80,32,94,28,96,44,106,44,98,56,82,60,68,54,60,40,62,38],[82,46]);
})();

/* ---------- (f) zrazik płucny i grono (mikro, schematycznie): oskrzelik → oskrzeliki końcowe → oddechowe → przewodziki → woreczki → pęcherzyki;
   przegrody międzyzrazikowe z żyłami międzyzrazikowymi; przegroda międzypęcherzykowa (powiększenie) ---------- */
(function(){var V=VW(f,0,134,1,'f');
  var LOB=[56,2,64,2,112,84,8,84];
  V.A('o-zraziki-plucne',f,LOB,{s:'lobe',z:-8.6,fa:.35,la:[86,70],lmin:10,cn:[0,1,2,3],D:4});
  V.L('o-przegrody-miedzyzrazikowe',f,[56,2,32,44,8,84],{s:'segb',z:-8.2,la:.42,w:1.2});V.L('o-przegrody-miedzyzrazikowe',f,[64,2,88,44,112,84],{s:'segb',z:-8.2,lab:0,w:1.2});
  V.L('o-zz-miedzyzrazikowe',f,[52,10,40,30,28,52,16,74],{s:'ves',ink:'v',z:-8.15,la:.6,w:.9});V.L('o-zz-miedzyzrazikowe',f,[68,10,80,30,92,52,104,74],{s:'ves',ink:'v',z:-8.15,lab:0,w:.9});
  V.T('o-oskrzeliki',f,[60,0,60,10,60,18],2.2,2,{fill:'CART',e0:'cut',e1:'open',z:-8,la:.5});
  V.T('o-oskrzeliki-koncowe',f,[60,18,52,24,44,30],1.7,1.5,{fill:'CART',e0:'open',e1:'open',z:-8,la:.5});V.T('o-oskrzeliki-koncowe',f,[60,18,68,24,76,30],1.7,1.5,{fill:'CART',e0:'open',e1:'open',z:-8,lab:0});
  V.A('o-grona',f,[44,28,30,52,22,74,24,82,62,82,58,58,50,36],{s:'cav',z:-8.4,fa:.3,la:[30,74],lmin:8,hid:1});
  V.A('o-drzewo-pecherzykowe',f,[44,30,30,52,24,78,96,78,90,52,76,30],{s:'cav',z:-8.45,fa:0,nohatch:1,noc:1,la:[60,44],lmin:12});
  both(function(s){var X=function(P){return P.map(function(v,i){return i%2?v:60+(v-60)*s})},l=s<0?1:0;
    V.T('o-oskrzeliki-oddechowe',f,X([44,30,40,40,36,50]),1.3,1.1,{fill:'CART',e0:'open',e1:'open',z:-7.95,lab:l,la:.5});
    V.T('o-oskrzeliki-oddechowe',f,X([44,30,50,40,52,50]),1.3,1.1,{fill:'CART',e0:'open',e1:'open',z:-7.95,lab:0});
    [[36,50,30,62],[36,50,40,62],[52,50,48,62],[52,50,56,62]].forEach(function(d,j){V.T('o-przewodziki-pecherzykowe',f,X(d),1,.9,{fill:'AIRO',e0:'open',e1:'open',z:-7.9,lab:l&&j===0?1:0,la:.5});
      var cx=d[2],cy=d[3]+6;V.A('o-woreczki-pecherzykowe',f,X(ell(cx,cy,4.6,6,0,12)),{s:'air',z:-7.92,lab:l&&j===1?1:0,la:X([cx,cy]),lmin:5,D:1.2});
      [[-3,-4],[3,-4],[-4,1],[4,1],[-2,5],[2,5],[0,-6]].forEach(function(a,m){V.A('o-pecherzyki-plucne',f,X(ell(cx+a[0],cy+a[1],1.6,1.6,0,10)),{s:'air',z:-7.88,lab:l&&j===2&&m===0?1:0,la:X([cx+a[0],cy+a[1]]),lmin:3,D:.6})})});
    [[38,36],[38,44],[52,36],[52,44]].forEach(function(a){V.A('o-pecherzyki-plucne',f,X(ell(a[0],a[1],1.3,1.3,0,10)),{s:'air',z:-7.88,lab:0,D:.5})})});
  /* przegroda międzypęcherzykowa – dwa pęcherzyki ze wspólną ścianą (siecią naczyń włosowatych) */
  V.A('o-pecherzyki-plucne',f,ell(130,40,13,13,0,20),{s:'air',z:-8.2,lab:0,D:2});V.A('o-pecherzyki-plucne',f,ell(156,40,13,13,0,20),{s:'air',z:-8.2,lab:0,D:2});
  V.A('o-przegroda-miedzypecherzykowa',f,[141,28,145,28,146,40,145,52,141,52,140,40],{s:'mem',z:-8,la:[143,40],lmin:5});
  V.L('o-przegroda-miedzypecherzykowa',f,[143,29,141.6,34,144.4,40,141.6,46,143,51],{s:'ves',ink:'a',z:-7.9,lab:0,nohit:1,w:.6});
})();

/* ---------- (g) przekrój poprzeczny tchawicy (przód u góry): chrząstka, błona włóknista, błona zewnętrzna, błona śluzowa z gruczołami,
   ściana błoniasta z mięśniem tchawiczym; przełyk z tyłu ---------- */
(function(){var V=VW(f,186,206,1,'g'),cx=40,cy=28;
  function D(r,flat){var o=[],a;for(a=-200;a<=20;a+=10){var t=a*Math.PI/180,x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);o.push(R1o(x),R1o(Math.min(y,cy+flat)))}
    o.push(R1o(cx+r*.62),R1o(cy+flat),R1o(cx-r*.62),R1o(cy+flat));return o}
  function Cs(r0,r1){var o=[],a;for(a=135;a<=405;a+=9){var t=a*Math.PI/180;o.push(R1o(cx+r1*Math.cos(t)),R1o(cy+r1*Math.sin(t)))}for(a=405;a>=135;a-=9){var t2=a*Math.PI/180;o.push(R1o(cx+r0*Math.cos(t2)),R1o(cy+r0*Math.sin(t2)))}return o}
  V.org(f,'gut',ell(40,58,15,7,0,16),{z:-9,a:.6,D:3});
  V.A('o-blona-zewnetrzna-tchawicy',f,D(26,19),{s:'mem',z:-8.6,fa:.5,la:[10,16],lmin:6});
  V.A('o-blona-wloknista-tchawicy',f,D(23.6,17.6),{s:'lig',z:-8.5,la:[63,12],lmin:6});
  V.A('o-chrzastki-tchawicze',f,Cs(19.2,22.4),{s:'cart',z:-8.3,la:[40,7.6],lmin:6,D:1.5});
  V.A('o-miesien-tchawiczy',f,[25,41.6,55,41.6,55,45.4,25,45.4],{s:'mus',z:-8.25,la:[40,43.4],lmin:6,cn:[0,1,2,3],fib:[[26,42.8,54,42.8],[26,44.2,54,44.2]]});
  V.A('o-sciana-bloniasta',f,[24,40,56,40,56,46.6,24,46.6],{s:'mus',z:-8.28,fa:0,nohatch:1,noc:1,la:[28,46],lmin:6});
  V.A('o-blona-sluzowa-tchawicy',f,D(18.6,12.8),{s:'muc',z:-8.2,la:[24,22],lmin:6});
  V.org(f,'ph',D(16,11.2),{z:-8.1});
  [[0,1],[60,1],[120,1],[180,1],[240,1],[300,1]].forEach(function(q,i){var t=(q[0]-90)*Math.PI/180;
    V.A('o-gruczoly-tchawicze',f,ell(cx+17.4*Math.cos(t),cy+17.4*Math.sin(t)*.9,1.2,.9,q[0],10),{s:'gland',z:-8.15,lab:i?0:1,la:[cx+17.4*Math.cos(t),cy+17.4*Math.sin(t)*.9],lmin:3})});
  [[30,48.4],[40,48.6],[50,48.4]].forEach(function(q){V.A('o-gruczoly-tchawicze',f,ell(q[0],q[1],1.4,1,0,10),{s:'gland',z:-8.15,lab:0})});
})();

/* ---------- (h) rozdwojenie tchawicy od góry: ostroga między wejściami do oskrzeli głównych (prawe szersze, bardziej strome) ---------- */
(function(){var V=VW(f,272,206,1,'h');
  V.A('o-chrzastki-tchawicze',f,ell(36,30,26,24,0,24),{s:'cart',z:-8.6,lab:0,D:2});V.org(f,'ph',ell(36,30,21,19,0,24),{z:-8.5});
  V.A('o-blona-sluzowa-tchawicy',f,ell(36,30,20.4,18.4,0,24),{s:'muc',z:-8.4,fa:.6,lab:0,D:3});
  V.A('o-oskrzele-glowne-lewe',f,ell(26,31,7,9.4,8,16),{s:'hole',z:-8.3,la:[24,30],lmin:5});
  V.A('o-oskrzele-glowne-prawe',f,ell(45,32,8.6,10.6,-6,16),{s:'hole',z:-8.3,la:[47,32],lmin:5});
  V.A('o-ostroga-tchawicy',f,[34,20,35.6,20,36.2,30,35.6,42,34,42,33.4,30],{s:'cart',z:-8.2,la:[34.8,31],lmin:4,D:1});
})();
})();

/* ----- T: opłucna – (a) przekrój poziomy klatki na wysokości korzeni płuc (od dołu; przód u góry, strona prawa ciała po lewej): części opłucnej ściennej,
   opłucna płucna, jama opłucnej, zachyłki i kąty żebrowo-śródpiersiowe, powięź wewnątrzpiersiowa, krezka płuca, jamy i przegroda śródpiersia;
   (b) przekrój czołowy (od przodu): osklepek z błoną nadopłucnową, zachyłki i kąty żebrowo-przeponowe i przeponowo-śródpiersiowe, powięź przeponowo-opłucnowa,
   więzadło płucne; (c) od tyłu: linia łopatkowa i międzygrzebieniowa, brzegi płuc i granice opłucnej; (d) ze strony prawej: linia pachowa, zachyłek ----- */
(function(){var f='T';
function bandC(P,w){return band(P,w,w)}
/* ---------- (a) przekrój poziomy ---------- */
(function(){var V=VW(f,0,4,1,'a'),cx=85;function X(P){return P.map(function(v,i){return i%2?v:2*cx-v})}
  V.org(f,'muscle',ell(85,62,84,58,0,40),{z:-9.6,a:.35,D:8});
  V.org(f,'bone',[73,5,97,5,99,13,71,13],{z:-9,a:1,D:2,sw:[.5,1.1]});
  V.org(f,'bone',ell(85,98,11,9,0,16),{z:-9,a:1,D:3,sw:[.5,1.1]});V.org(f,'bone',[80,108,90,108,88,120,82,120],{z:-9.05,a:1,D:2});
  var RIBS=[[60,9,4,2.4,10],[40,15,4.2,2.4,25],[24,26,4.4,2.4,45],[12,42,4.4,2.6,70],[7,60,4.4,2.6,90],[9,78,4.4,2.6,110],[17,94,4.4,2.6,130],[30,106,4.4,2.6,150],[46,113,4.2,2.4,165]];
  RIBS.forEach(function(r){V.org(f,'bone',ell(r[0],r[1],r[2],r[3],r[4],12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});V.org(f,'bone',ell(170-r[0],r[1],r[2],r[3],-r[4],12),{z:-9,a:1,D:1.2,sw:[.5,1.1]})});
  /* worki opłucnej (jama opłucnej) i płuca */
  var SR=[83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108,64,108,70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28],
      SL=[87,16,104,14,122,17,140,25,153,38,159,54,159,70,154,86,144,98,130,105,116,108,106,108,100,103,104,94,112,84,116,72,118,58,116,44,106,30,96,22];
  V.A('o-jama-oplucnej',f,SR,{s:'rec',z:-8.8,la:[14,62],lmin:6,cn:[0,12]});V.A('o-jama-oplucnej',f,SL,{s:'rec',z:-8.8,lab:0,cn:[0,12]});
  V.A('o-pluco-prawe',f,[77,21,66,18.4,48,21.4,31,29,19.6,41,14.6,55,14.6,69,19.4,84,28.6,95,41,101.6,54,104.4,62,104,66,98,62,86,60,74,62,60,66,50,68,40,72,30],{s:'lung',z:-8.6,lab:0,D:8});
  V.A('o-pluco-lewe',f,[93,21,104,18.4,122,21.4,139,29,150.4,41,155.4,55,155.4,69,150.6,84,141.4,95,129,101.6,116,104.4,108,104,104,98,108,86,112,74,114,60,112,46,104,34,98,27],{s:'lung',z:-8.6,lab:0,D:8});
  V.A('o-oplucna-plucna',f,bandC([77,21,66,18.4,48,21.4,31,29,19.6,41,14.6,55,14.6,69,19.4,84,28.6,95,41,101.6,54,104.4,62,104,66,98],1.1),{s:'mem',z:-8.5,fa:.9,la:[33,30],lmin:6});
  V.A('o-oplucna-plucna',f,bandC([93,21,104,18.4,122,21.4,139,29,150.4,41,155.4,55,155.4,69,150.6,84,141.4,95,129,101.6,116,104.4,108,104,104,98],1.1),{s:'mem',z:-8.5,fa:.9,lab:0});
  /* opłucna ścienna: żebrowa, kręgowa, śródpiersiowa; powięź wewnątrzpiersiowa na zewnątrz */
  V.A('o-oplucna-zebrowa',f,bandC([83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108],1.2),{s:'pleura',z:-8.4,la:[20,36],lmin:6});
  V.A('o-oplucna-zebrowa',f,bandC(X([83,16,66,14,48,17,30,25,17,38,11,54,11,70,16,86,26,98,40,105,54,108]),1.2),{s:'pleura',z:-8.4,lab:0});
  V.A('o-oplucna-kregowa',f,bandC([54,108,64,108,70,103],1.2),{s:'pleura',z:-8.38,la:[62,108],lmin:4});V.A('o-oplucna-kregowa',f,bandC([116,108,106,108,100,103],1.2),{s:'pleura',z:-8.38,lab:0});
  V.A('o-oplucna-srodpiersiowa',f,bandC([70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28,83,16],1.2),{s:'pleura',z:-8.38,la:[72,42],lmin:6});
  V.A('o-oplucna-srodpiersiowa',f,bandC([100,103,104,94,112,84,116,72,118,58,116,44,106,30,96,22,87,16],1.2),{s:'pleura',z:-8.38,lab:0});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC([84,13,66,11.4,47,14.4,28,22.6,14.4,36,8.2,53,8.2,71,13.4,88,24,100.6,39,108,54,111],1),{s:'lig',z:-8.45,la:[10,46],lmin:6});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC(X([84,13,66,11.4,47,14.4,28,22.6,14.4,36,8.2,53,8.2,71,13.4,88,24,100.6,39,108,54,111]),1),{s:'lig',z:-8.45,lab:0});
  /* zachyłki i kąty żebrowo-śródpiersiowe; przegroda śródpiersiowa za mostkiem */
  V.A('o-zachylek-zebrowo-srodpiersiowy-przedni',f,[72,24,77,19.6,83,16,79,24],{s:'rec',z:-8.3,la:[78,21],lmin:4});V.A('o-zachylek-zebrowo-srodpiersiowy-przedni',f,X([72,24,77,19.6,83,16,79,24]),{s:'rec',z:-8.3,lab:0});
  V.A('o-zachylek-zebrowo-srodpiersiowy-tylny',f,[62,104.6,66,104,70,103,66,98.4],{s:'rec',z:-8.3,la:[66,102],lmin:4});V.A('o-zachylek-zebrowo-srodpiersiowy-tylny',f,X([62,104.6,66,104,70,103,66,98.4]),{s:'rec',z:-8.3,lab:0});
  V.M('o-kat-zebrowo-srodpiersiowy-przedni',f,83,16,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-srodpiersiowy-przedni',f,87,16,.8,{z:-8,dot:1,lab:0});
  V.M('o-kat-zebrowo-srodpiersiowy-tylny',f,70,103,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-srodpiersiowy-tylny',f,100,103,.8,{z:-8,dot:1,lab:0});
  V.A('o-przegroda-srodpiersiowa',f,[83,16.6,87,16.6,87.6,24,85,28.6,82.4,24],{s:'cav',z:-8.25,fa:.6,la:[85,22],lmin:4});
  /* śródpiersie: jama przednia (serce w osierdziu) i tylna (przełyk, aorta zstępująca, ż. nieparzysta, rozdwojenie tchawicy) – płaszczyzna czołowa przez korzenie */
  V.A('o-srodpiersie',f,[83,16,87,16,96,22,106,30,116,44,118,58,116,72,112,84,104,94,100,103,85,104,70,103,70,94,66,84,64,72,66,60,70,50,72,40,76,28],{s:'hid',z:-8.9,fa:.1,lab:0});
  V.A('o-jama-srodpiersiowa-przednia',f,[83,16,87,16,96,22,106,30,116,44,118,58,116,72,64,72,66,60,70,50,72,40,76,28],{s:'cav',z:-8.85,fa:.2,la:[100,40],lmin:8});
  V.A('o-jama-srodpiersiowa-tylna',f,[64,72,116,72,112,84,104,94,100,103,85,96,70,103,70,94,66,84],{s:'cav',z:-8.85,fa:.2,la:[96,80],lmin:8});
  V.org(f,'heart',ell(97,48,19,17,-12,20),{z:-8.7,a:.75,D:6});
  V.org(f,'gut',ell(82,86,5,4.4,0,12),{z:-8.7,a:.8,D:2});V.org(f,'heart',ell(95,88,5.4,5.4,0,14),{z:-8.7,a:.7,D:2});V.org(f,'organ',ell(73,90,2.6,2.4,0,10),{z:-8.7,a:.7,D:1});
  /* korzenie płuc z krezką płuca */
  V.A('o-oskrzele-glowne-prawe',f,ell(68,78,3.6,3.6,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-oskrzele-glowne-prawe',f,ell(68,78,2,2,0,10),{s:'hole',z:-8.18,lab:0,nohit:1});
  V.A('o-t-plucna-prawa',f,ell(68,68,3.2,3.2,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-gorna',f,ell(70,61,2.6,2.6,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-oskrzele-glowne-lewe',f,ell(106,78,3.4,3.4,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-oskrzele-glowne-lewe',f,ell(106,78,1.9,1.9,0,10),{s:'hole',z:-8.18,lab:0,nohit:1});
  V.A('o-t-plucna-lewa',f,ell(108,68,3.1,3.1,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-gorna',f,ell(110,61,2.6,2.6,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.L('o-krezka-pluca',f,[63,58,67.6,56.4,73.6,58,73,66,72.4,76,70,82.4,64.4,83,62.6,74,62,64,63,58],{s:'border',z:-8.1,la:.15,w:.8});
  V.L('o-krezka-pluca',f,X([63,58,67.6,56.4,73.6,58,73,66,72.4,76,70,82.4,64.4,83,62.6,74,62,64,63,58]),{s:'border',z:-8.1,lab:0,w:.8});
})();

/* ---------- (b) przekrój czołowy ---------- */
(function(){var V=VW(f,174,4,1,'b');
  var SR=[40,12,26,16,16,28,10,46,8,66,8,86,10,104,14,116,22,108,34,98,48,92,60,94,68,100,70,104,66,94,64,82,62,70,62,56,60,42,56,28,50,18,44,13],
      SL=[125,12,139,16,149,28,155,46,157,66,157,86,155,104,151,118,143,110,131,100,117,94,107,96,102,104,106,94,110,82,108,70,106,56,108,42,114,28,120,18];
  [20,32,44,56,68,80,92,104].forEach(function(y){V.org(f,'bone',ell(4,y,2.6,4,0,10),{z:-9,a:1,D:1,sw:[.5,1.1]});V.org(f,'bone',ell(161,y,2.6,4,0,10),{z:-9,a:1,D:1,sw:[.5,1.1]})});
  V.org(f,'bone',ell(24,20,5,2.6,-30,12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});V.org(f,'bone',ell(141,20,5,2.6,30,12),{z:-9,a:1,D:1.2,sw:[.5,1.1]});
  V.org(f,'muscle',[4,121,14,118,24,108.6,36,98.6,48,93,60,95,70,101,82,104,94,104,104,101,116,95,130,100,142,110,151,119,161,123,161,127,151,124,142,115,130,105,116,99.6,104,105,82,108,60,99.6,48,97.4,36,103,24,113,14,123,4,126],{z:-9.2,a:.75,D:2});
  V.org(f,'liver',[8,126,20,114,36,104,50,99.6,64,103,80,109,82,128,8,128],{z:-9.4,a:.5,D:6});V.org(f,'gut',[88,110,104,106,118,100,132,106,144,116,156,128,88,128],{z:-9.4,a:.45,D:5});
  V.org(f,'heart',ell(85,82,21,19,0,20),{z:-9,a:.7,D:6});V.org(f,'heart',[78,62,92,62,94,40,88,30,80,30,76,42],{z:-9.05,a:.6,D:3});
  V.A('o-jama-oplucnej',f,SR,{s:'rec',z:-8.8,lab:0,cn:[0,7,13]});V.A('o-jama-oplucnej',f,SL,{s:'rec',z:-8.8,lab:0,cn:[0,7,13]});
  var LR=[40,16.6,28,20,19,31,13.6,47,12,66,12.6,86,15.6,100,26,99,36,94,48,88.6,58,90,62,93.4,60,84,58,72,58,58,56,44,52,30,46,20],
      LL=[125,16.6,137,20,146,31,151.4,47,153,66,152.4,86,149.4,102,140,102,129,96,117,90.6,108,92.6,104,94,106,84,104,72,102,58,104,44,110,30,118,20];
  V.A('o-pluco-prawe',f,LR,{s:'lung',z:-8.6,lab:0,D:7});V.A('o-pluco-lewe',f,LL,{s:'lung',z:-8.6,lab:0,D:7});
  V.A('o-oplucna-plucna',f,bandC(LR.concat([40,16.6]),1),{s:'mem',z:-8.5,fa:.85,lab:0});V.A('o-oplucna-plucna',f,bandC(LL.concat([125,16.6]),1),{s:'mem',z:-8.5,fa:.85,lab:0});
  V.A('o-osklepek-oplucnej',f,[56,28,50,18,44,13,40,12,26,16,16,28,26,26,40,24],{s:'pleura',z:-8.35,la:[36,18],lmin:6});V.A('o-osklepek-oplucnej',f,[109,28,115,18,121,13,125,12,139,16,149,28,139,26,125,24],{s:'pleura',z:-8.35,lab:0});
  V.A('o-blona-nadoplucnowa',f,bandC([58,26,52,15,45,10,40,9.2,25,13.4,14,26],1.3),{s:'lig',z:-8.3,la:[30,11.6],lmin:5});V.A('o-blona-nadoplucnowa',f,bandC([107,26,113,15,120,10,125,9.2,140,13.4,151,26],1.3),{s:'lig',z:-8.3,lab:0});
  V.A('o-oplucna-zebrowa',f,bandC([16,28,10,46,8,66,8,86,10,104,14,116],1.1),{s:'pleura',z:-8.35,lab:0});V.A('o-oplucna-zebrowa',f,bandC([149,28,155,46,157,66,157,86,155,104,151,118],1.1),{s:'pleura',z:-8.35,lab:0});
  V.A('o-oplucna-przeponowa',f,bandC([14,116,22,108,34,98,48,92,60,94,68,100,70,104],1.1),{s:'pleura',z:-8.34,la:[40,95],lmin:6});V.A('o-oplucna-przeponowa',f,bandC([151,118,143,110,131,100,117,94,107,96,102,104],1.1),{s:'pleura',z:-8.34,lab:0});
  V.A('o-oplucna-srodpiersiowa',f,bandC([70,104,66,94,64,82,62,70,62,56,60,42,56,28],1.1),{s:'pleura',z:-8.34,lab:0});V.A('o-oplucna-srodpiersiowa',f,bandC([102,104,106,94,110,82,108,70,106,56,108,42,109,28],1.1),{s:'pleura',z:-8.34,lab:0});
  V.A('o-powiez-wewnatrzpiersiowa',f,bandC([14,25.4,7.6,45,5.4,66,5.4,86,7.4,104,11.6,117.6],.9),{s:'lig',z:-8.45,lab:0});
  V.A('o-powiez-przeponowo-oplucnowa',f,bandC([16,118,24,110,35,100.4,48,94.6,60,96.6,68,102.4],.9),{s:'lig',z:-8.42,la:[52,96],lmin:5});
  V.A('o-powiez-przeponowo-oplucnowa',f,bandC([149,120,141,112,130,102.4,117,96.6,107,98.6,102.6,105],.9),{s:'lig',z:-8.42,lab:0});
  V.A('o-zachylek-zebrowo-przeponowy',f,[10,104,14,116,22,108,26,101,15.6,100],{s:'rec',z:-8.3,lab:0});V.A('o-zachylek-zebrowo-przeponowy',f,[155,104,151,118,143,110,140,102,149.4,102],{s:'rec',z:-8.3,lab:0});
  V.A('o-przestrzenie-dopelniajace',f,[11,99,15.6,100,26,99,23,103.6,17,106],{s:'rec',z:-8.28,hang:-45,lab:0});
  V.M('o-kat-zebrowo-przeponowy',f,14,116,.8,{z:-8,dot:1,la:.5});V.M('o-kat-zebrowo-przeponowy',f,151,118,.8,{z:-8,dot:1,lab:0});
  V.A('o-zachylek-przeponowo-srodpiersiowy',f,[62,93.4,68,100,70,104,66,94,64.6,90],{s:'rec',z:-8.3,la:[66,96],lmin:4});V.A('o-zachylek-przeponowo-srodpiersiowy',f,[104,94,107,96,102,104,106,94.6],{s:'rec',z:-8.3,lab:0});
  V.M('o-kat-przeponowo-srodpiersiowy',f,70,104,.8,{z:-8,dot:1,la:.5});V.M('o-kat-przeponowo-srodpiersiowy',f,102,104,.8,{z:-8,dot:1,lab:0});
  V.A('o-oskrzele-glowne-prawe',f,ell(60,62,3.2,3.2,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-t-plucna-prawa',f,ell(60,54,2.8,2.8,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-dolna',f,ell(60.6,70,2.4,2.4,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-oskrzele-glowne-lewe',f,ell(106,62,3,3,0,12),{s:'cart',z:-8.2,lab:0});V.A('o-t-plucna-lewa',f,ell(106,53,2.8,2.8,0,12),{s:'ves',ink:'a',z:-8.2,lab:0});V.A('o-z-plucna-dolna',f,ell(105.6,70,2.4,2.4,0,12),{s:'ves',ink:'v',z:-8.2,lab:0});
  V.A('o-wiezadlo-plucne',f,[59,74,62.6,74,63.6,84,63,92,61,92],{s:'mem',z:-8.25,la:[61.6,84],lmin:5});V.A('o-wiezadlo-plucne',f,[104,74,107.4,74,106.4,84,105,92,103.4,90],{s:'mem',z:-8.25,lab:0});
  V.L('o-krezka-pluca',f,[57,50,61,49.4,64.6,52,63.6,62,63.6,76,64,92,61,93,58.6,78,56.6,62,57,50],{s:'border',z:-8.1,lab:0,w:.8});
})();

/* ---------- (c) od tyłu (strona prawa ciała po prawej): brzegi płuc (Th10) i granice opłucnej (Th12), szczelina skośna, linie ---------- */
(function(){var V=VW(f,0,138,1,'c'),cx=82.5;function X(P){return P.map(function(v,i){return i%2?v:2*cx-v})}
  for(var i=0;i<12;i++){var y=12+i*8.2;V.org(f,'bone',[cx-4,y,cx+4,y,cx+4.6,y+6,cx-4.6,y+6],{z:-9.4,a:.7,D:1});V.org(f,'bone',ell(cx,y+3,1.8,2.6,0,8),{z:-9.3,a:.8,D:.6})}
  for(i=0;i<11;i++){var yy=16+i*8.6;V.ot(f,'bone',[cx+6,yy,cx+30,yy+3,cx+54,yy+9,cx+68,yy+18],1.4,1.2,{z:-9.5,a:.25,e0:'round',e1:'round',sh:0});V.ot(f,'bone',X([cx+6,yy,cx+30,yy+3,cx+54,yy+9,cx+68,yy+18]),1.4,1.2,{z:-9.5,a:.25,e0:'round',e1:'round',sh:0})}
  var SC=[cx+26,22,cx+60,12,cx+66,22,cx+62,40,cx+52,58,cx+44,66,cx+36,52,cx+28,34];
  V.org(f,'bone',SC,{z:-9.2,a:.45,D:4});V.org(f,'bone',X(SC),{z:-9.2,a:.45,D:4});
  V.ot(f,'bone',[cx+26,30,cx+44,24,cx+64,16],1.6,1.3,{z:-9.15,a:.55,e0:'round',e1:'round',sh:0});V.ot(f,'bone',X([cx+26,30,cx+44,24,cx+64,16]),1.6,1.3,{z:-9.15,a:.55,e0:'round',e1:'round',sh:0});
  var PR=[cx+13.5,1,cx+27.5,3,cx+42.5,13,cx+54.5,30,cx+62.5,52,cx+65.5,74,cx+65.5,98,cx+57.5,104,cx+37.5,106,cx+17.5,106,cx+7.5,104,cx+6.5,70,cx+6.5,30,cx+9.5,10];
  var LR=[cx+13.5,4,cx+25.5,6,cx+39.5,16,cx+51.5,32,cx+58.5,52,cx+61.5,72,cx+61.5,86,cx+53.5,90,cx+37.5,90,cx+21.5,89,cx+11.5,88,cx+9.5,70,cx+9.5,40,cx+10.5,16];
  V.A('o-oplucna-scienna',f,PR,{s:'pleura',z:-8.9,lab:0});V.A('o-oplucna-scienna',f,X(PR),{s:'pleura',z:-8.9,lab:0});
  V.A('o-pluco-prawe',f,LR,{s:'lung',z:-8.7,lab:0,D:6});V.A('o-pluco-lewe',f,X(LR),{s:'lung',z:-8.7,lab:0,D:6});
  V.A('o-oplucna-kregowa',f,bandC([cx+8,10,cx+7,30,cx+7,70,cx+8,104],1.4),{s:'pleura',z:-8.6,lab:0});V.A('o-oplucna-kregowa',f,bandC(X([cx+8,10,cx+7,30,cx+7,70,cx+8,104]),1.4),{s:'pleura',z:-8.6,lab:0});
  V.L('o-szczelina-skosna',f,[cx+10.5,32,cx+27.5,46,cx+43.5,62,cx+57.5,76,cx+61,80],{s:'fiss',z:-8,la:.45,w:1});V.L('o-szczelina-skosna',f,X([cx+10.5,32,cx+27.5,46,cx+43.5,62,cx+57.5,76,cx+61,80]),{s:'fiss',z:-8,lab:0,w:1});
  V.L('o-brzeg-dolny',f,[cx+11.5,88,cx+21.5,89,cx+37.5,90,cx+53.5,90,cx+61.5,86],{s:'edge',z:-8,la:.5,w:.9});V.L('o-brzeg-dolny',f,X([cx+11.5,88,cx+21.5,89,cx+37.5,90,cx+53.5,90,cx+61.5,86]),{s:'edge',z:-8,lab:0,w:.9});
  V.L('o-dolna-linia-graniczna',f,[cx+7.5,104,cx+17.5,106,cx+37.5,106,cx+57.5,104,cx+65.5,98],{s:'border',z:-8,la:.5,w:.9});V.L('o-dolna-linia-graniczna',f,X([cx+7.5,104,cx+17.5,106,cx+37.5,106,cx+57.5,104,cx+65.5,98]),{s:'border',z:-8,lab:0,w:.9});
  V.L('o-linia-lopatkowa',f,[cx+44,6,cx+44,120],{s:'proj',z:-7.9,la:.06,w:1});V.L('o-linia-lopatkowa',f,X([cx+44,6,cx+44,120]),{s:'proj',z:-7.9,lab:0,w:1});
  V.L('o-linia-miedzygrzebieniowa',f,[cx-26,30.6,cx,31.6,cx+26,30.6],{s:'proj',z:-7.9,la:.25,w:1});
})();

/* ---------- (d) strona prawa (przód po prawej): płaty i szczeliny, brzeg dolny płuca (8. żebro w linii pachowej) i granica opłucnej (10. żebro),
   zachyłek żebrowo-przeponowy (najgłębszy w linii pachowej) z przestrzenią dopełniającą ---------- */
(function(){var V=VW(f,174,138,.92,'d');
  for(var i=0;i<11;i++){var y=12+i*10.4;V.ot(f,'bone',[6,y,40,y+4,80,y+10,120,y+18,150,y+26],1.8,1.6,{z:-9.5,a:.28,e0:'round',e1:'round',sh:0})}
  var PL=[75,2,94,6,112,16,127,33,137,52,143,72,146,92,148,108,140,116,120,121,100,125,84,128,64,129,44,128,30,124,24,110,20,92,19,72,20,54,24,36,34,20,52,8],
      LT=[75,8,92,12,108,22,122,38,132,56,138,74,141,92,142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118,28,108,25,92,24,74,25,56,29,40,38,24,52,12];
  V.A('o-oplucna-scienna',f,PL,{s:'pleura',z:-8.9,lab:0});
  V.A('o-zachylek-zebrowo-przeponowy',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118,30,124,44,128,64,129,84,128,100,125,120,121,140,116,148,108],{s:'rec',z:-8.8,la:[84,121],lmin:6});
  V.A('o-przestrzenie-dopelniajace',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,40,121,62,120.4,84,119.6,104,116.4,124,112.6,141,110],{s:'rec',z:-8.75,hang:-45,la:[100,113],lmin:6});
  var OF=[27,48,50,62,74,78,84,84.6,98,94,118,107],HF=[84,84.6,106,80,124,76,137,72];
  V.A('o-plat-gorny-p',f,[75,8,92,12,108,22,122,38,132,56,138,74,137,72,124,76,106,80,84,84.6,74,78,50,62,27,48,29,40,38,24,52,12],{s:'lobe',z:-8.7,lab:0,D:6,cn:[5,6,9,12]});
  V.A('o-plat-srodkowy',f,[84,84.6,106,80,124,76,137,72,138,74,141,92,142,104,128,106,118,107,98,94],{s:'lobe',z:-8.7,lab:0,D:5});
  V.A('o-plat-dolny-p',f,[27,48,50,62,74,78,84,84.6,98,94,118,107,112,108,96,110,84,111,64,114,46,118,34,118,28,108,25,92,24,74,25,56],{s:'lobe',z:-8.7,lab:0,D:6});
  V.L('o-szczelina-skosna',f,OF,{s:'fiss',z:-8,lab:0,w:1});V.L('o-szczelina-pozioma',f,HF,{s:'fiss',z:-8,lab:0,w:1});
  V.L('o-linia-pachowa',f,[84,2,84,134],{s:'proj',z:-7.9,la:.04,w:1});
  V.L('o-brzeg-dolny',f,[142,104,128,106,112,108,96,110,84,111,64,114,46,118,34,118],{s:'edge',z:-8,lab:0,w:.9});
  V.L('o-dolna-linia-graniczna',f,[148,108,140,116,120,121,100,125,84,128,64,129,44,128,30,124],{s:'border',z:-8,lab:0,w:.9});
})();
})();

MTL.sys('a');

})(__MTO);__MTO.sys('a');MTLO={X:__MTO.X};
/* ===== koniec rysunku układu oddechowego ===== */
return {F:F,V:V,O:O,R:R};
})();
/* ---------- linie orientacyjne schematu (przerywane poziome linie z podpisem, jak w rycinach notatki) ----------
   ŹRÓDŁA WYŁĄCZNIE: data/notatka/naczynia.md (zweryfikowana notatka) i pola „i” danych (data/mapa_tetnic.json, data/mapa_zyl.json).
   Kandydaci wyciągnięci skryptem work_mapa/max/lmk/extract.py (lmk/candidates.tsv), każdy wpis przejrzany ręcznie przy źródle.
   Pola: v – id naczynia; at – 'prox' (styk z naczyniem nadrzędnym w drzewie: dla tętnic początek, dla żył ujście)
           albo 'dist' (dalej od serca w drzewie: koniec tętnicy / podział; linia nad dzieckiem `before` i wszystkimi po nim);
         cap – podpis: same słowa z q, dosłownie (z odmianą jak w źródle); src – plik:wiersz albo plik#id.i; q – dokładny wycinek zdania źródłowego
         (test sprawdza, że q jest w źródle, a słowa cap w q). Brak źródła – brak linii. */
var LMK=[
/* ===== aorta ===== */
 // naczynia.md:21  „- ! **Koniec** – przyczep osierdzia: przechodzi w łuk aorty”
 {v:'aorta-wstepujaca',at:'dist',before:'luk-aorty',cap:'przyczep osierdzia',src:'naczynia.md:21',q:'przyczep osierdzia: przechodzi w łuk aorty'},
 // naczynia.md:29  „- ! **Początek** – poziom 2. stawu mostkowo-żebrowego prawego”
 {v:'luk-aorty',at:'prox',cap:'poziom 2. stawu mostkowo-żebrowego prawego',src:'naczynia.md:29',q:'poziom 2. stawu mostkowo-żebrowego prawego'},
 // naczynia.md:30  „- ! **Koniec** – lewa strona trzonu Th3–Th4: przedłuża się w aortę zstępującą”
 {v:'luk-aorty',at:'dist',before:'aorta-piersiowa',cap:'Th3–Th4',src:'naczynia.md:30',q:'lewa strona trzonu Th3–Th4'},
 // naczynia.md:40  „- ! **Początek** – wysokość Th3–Th4 (lub Th5), przedłużenie łuku aorty”
 {v:'aorta-piersiowa',at:'prox',cap:'wysokość Th3–Th4',src:'naczynia.md:40',q:'wysokość Th3–Th4 (lub Th5)'},
 // naczynia.md:41  „- ! **Koniec** – dolna część Th12: po przejściu rozworu aortowego przepony przyjmuje nazwę aorty brzusznej”
 {v:'aorta-piersiowa',at:'dist',before:'aorta-brzuszna',cap:'po przejściu rozworu aortowego przepony',src:'naczynia.md:41',q:'po przejściu rozworu aortowego przepony'},
 // naczynia.md:47  „- ! **Początek** – rozwór aortowy przepony (wysokość Th12)”
 {v:'aorta-brzuszna',at:'prox',cap:'rozwór aortowy przepony (Th12)',src:'naczynia.md:47',q:'rozwór aortowy przepony (wysokość Th12)'},
 // naczynia.md:48  „- ! **Koniec** – dolna część L4: oddaje obie tętnice biodrowe wspólne; przedłużenie – tętnica krzyżowa pośrodkowa”
 {v:'aorta-brzuszna',at:'dist',before:'t-krzyzowa-posrodkowa',cap:'dolna część L4',src:'naczynia.md:48',q:'dolna część L4: oddaje obie tętnice biodrowe wspólne'},
/* ===== łuk aorty, szyja, głowa ===== */
 // naczynia.md:54  „  - **Początek** – początkowy odcinek łuku aorty, poziom przyczepu mostkowego 2. chrząstki żebrowej; za rękojeścią mostka”
 {v:'pien-ramienno-glowowy',at:'prox',cap:'poziom 2. chrząstki żebrowej',src:'naczynia.md:54',q:'poziom przyczepu mostkowego 2. chrząstki żebrowej'},
 // naczynia.md:55  „  - **Koniec** – górny brzeg stawu mostkowo-obojczykowego prawego: podział na tętnicę podobojczykową prawą i tętnicę szyjną wspólną prawą”
 {v:'pien-ramienno-glowowy',at:'dist',before:'t-podobojczykowa-prawa',cap:'górny brzeg stawu mostkowo-obojczykowego prawego',src:'naczynia.md:55',q:'górny brzeg stawu mostkowo-obojczykowego prawego'},
 // naczynia.md:65  „- ! **Koniec** – górny brzeg chrząstki tarczowatej: podział na tętnicę szyjną zewnętrzną i wewnętrzną”
 {v:'t-szyjna-wspolna',at:'dist',before:'t-szyjna-zewnetrzna',cap:'górny brzeg chrząstki tarczowatej',src:'naczynia.md:65',q:'górny brzeg chrząstki tarczowatej: podział na tętnicę szyjną zewnętrzną i wewnętrzną'},
 // naczynia.md:75  „- ! **Początek** – górny brzeg chrząstki tarczowatej (C3–C4)”
 {v:'t-szyjna-wewnetrzna',at:'prox',cap:'górny brzeg chrząstki tarczowatej (C3–C4)',src:'naczynia.md:75',q:'górny brzeg chrząstki tarczowatej (C3–C4)'},
 // naczynia.md:76  „- ! **Koniec** – po przebiciu opony twardej, przyśrodkowo od wyrostka pochyłego przedniego: dzieli się na gałęzie końcowe – tętnicę przednią mózgu i tętnicę środkową mózgu”
 {v:'t-szyjna-wewnetrzna',at:'dist',before:'t-przednia-mozgu',cap:'po przebiciu opony twardej',src:'naczynia.md:76',q:'po przebiciu opony twardej'},
 // naczynia.md:120 „- ! **Początek** – górny brzeg chrząstki tarczowatej”
 {v:'t-szyjna-zewnetrzna',at:'prox',cap:'górny brzeg chrząstki tarczowatej',src:'naczynia.md:120',q:'górny brzeg chrząstki tarczowatej'},
 // naczynia.md:121 „- ! **Koniec** – dół zażuchwowy, ku tyłowi od szyjki żuchwy: podział na 2 gałęzie końcowe – tętnicę skroniową powierzchowną i tętnicę szczękową”
 {v:'t-szyjna-zewnetrzna',at:'dist',before:'t-skroniowa-powierzchowna',cap:'dół zażuchwowy',src:'naczynia.md:121',q:'dół zażuchwowy, ku tyłowi od szyjki żuchwy: podział na 2 gałęzie końcowe'},
 // naczynia.md:163 „- ! **Początek** – w trójkącie tętnicy szyjnej, druga gałąź tętnicy szyjnej zewnętrznej (między tarczową górną a twarzową); na wysokości rogu większego kości gnykowej”
 {v:'t-jezykowa',at:'prox',cap:'na wysokości rogu większego kości gnykowej',src:'naczynia.md:163',q:'na wysokości rogu większego kości gnykowej'},
 // naczynia.md:180 „@fig t-twarzowa | Tętnica twarzowa (*a. facialis*): część szyjna i twarzowa (granica – dolny brzeg żuchwy), …” – granica części szyjnej
 //                  (grupa „na szyi”) i twarzowej (grupa „na twarzy”, pierwsza gałąź: t. wargowa dolna)
 {v:'t-twarzowa',at:'dist',before:'t-wargowa-dolna',cap:'dolny brzeg żuchwy',src:'naczynia.md:180',q:'(granica – dolny brzeg żuchwy)'},
 // naczynia.md:198 „- ! **Koniec** – dół skrzydłowo-podniebienny: rozpada się krzaczasto na gałęzie końcowe” (część skrzydłowo-podniebienna – ostatnia grupa)
 {v:'t-szczekowa',at:'dist',before:'t-zebodolowa-gorna-tylna',cap:'dół skrzydłowo-podniebienny',src:'naczynia.md:198',q:'dół skrzydłowo-podniebienny: rozpada się krzaczasto na gałęzie końcowe'},
 // naczynia.md:228 „  - **Koniec** – dolny brzeg mostu: łączy się z drugostronną w tętnicę podstawną (*a. basilaris*)”
 {v:'t-kregowa',at:'dist',before:'t-podstawna',cap:'dolny brzeg mostu',src:'naczynia.md:228',q:'dolny brzeg mostu: łączy się z drugostronną w tętnicę podstawną'},
 // naczynia.md:90  „  - **Początek** – dolny brzeg mostu: połączenie obu tętnic kręgowych”
 {v:'t-podstawna',at:'prox',cap:'dolny brzeg mostu',src:'naczynia.md:90',q:'dolny brzeg mostu: połączenie obu tętnic kręgowych'},
 // naczynia.md:91  „  - **Koniec** – górny brzeg mostu: podział na obie tętnice tylne mózgu”
 {v:'t-podstawna',at:'dist',before:'t-tylna-mozgu',cap:'górny brzeg mostu',src:'naczynia.md:91',q:'górny brzeg mostu: podział na obie tętnice tylne mózgu'},
/* ===== kończyna górna ===== */
 // naczynia.md:223 „- ! **Koniec** – zewnętrzny brzeg I żebra → tętnica pachowa”
 {v:'t-podobojczykowa',at:'dist',before:'t-pachowa',cap:'zewnętrzny brzeg I żebra',src:'naczynia.md:223',q:'zewnętrzny brzeg I żebra → tętnica pachowa'},
 // naczynia.md:246 „- ! **Początek** – zewnętrzny brzeg I żebra (przedłużenie tętnicy podobojczykowej)”
 {v:'t-pachowa',at:'prox',cap:'zewnętrzny brzeg I żebra',src:'naczynia.md:246',q:'zewnętrzny brzeg I żebra (przedłużenie tętnicy podobojczykowej)'},
 // naczynia.md:247 „- ! **Koniec** – dolny brzeg mięśnia piersiowego większego → tętnica ramienna”
 {v:'t-pachowa',at:'dist',before:'t-ramienna',cap:'dolny brzeg mięśnia piersiowego większego',src:'naczynia.md:247',q:'dolny brzeg mięśnia piersiowego większego → tętnica ramienna'},
 // naczynia.md:261 „- ! **Początek** – dolny brzeg mięśnia piersiowego większego”
 {v:'t-ramienna',at:'prox',cap:'dolny brzeg mięśnia piersiowego większego',src:'naczynia.md:261',q:'dolny brzeg mięśnia piersiowego większego'},
 // naczynia.md:270 „- ~ **Miejsce podziału** – 1–2 cm poniżej szczeliny stawu łokciowego, na wysokości szyjki kości promieniowej”
 {v:'t-ramienna',at:'dist',before:'t-promieniowa',cap:'na wysokości szyjki kości promieniowej',src:'naczynia.md:270',q:'na wysokości szyjki kości promieniowej'},
 // naczynia.md:277 „  - **Koniec** – na dłoni, po przejściu między podstawami I i II kości śródręcza: przechodzi w łuk dłoniowy głęboki”
 {v:'t-promieniowa',at:'dist',before:'luk-dloniowy-gleboki',cap:'między podstawami I i II kości śródręcza',src:'naczynia.md:277',q:'po przejściu między podstawami I i II kości śródręcza'},
 // naczynia.md:297 „  - **Koniec** – na dłoni, poniżej kości grochowatej (po jej stronie promieniowej): przechodzi w łuk dłoniowy powierzchowny”
 {v:'t-lokciowa',at:'dist',before:'luk-dloniowy-powierzchowny',cap:'poniżej kości grochowatej',src:'naczynia.md:297',q:'poniżej kości grochowatej (po jej stronie promieniowej)'},
 // naczynia.md:232 „  - **Koniec** – okolica 6. przestrzeni międzyżebrowej: podział na gałęzie końcowe – tętnicę mięśniowo-przeponową (…) i tętnicę nabrzuszną górną (…)”
 {v:'t-piersiowa-wewnetrzna',at:'dist',before:'t-miesniowo-przeponowa',cap:'okolica 6. przestrzeni międzyżebrowej',src:'naczynia.md:232',q:'okolica 6. przestrzeni międzyżebrowej'},
/* ===== brzuch, miednica ===== */
 // mapa_tetnic.json#t-przeponowa-dolna.i „Odchodzi na wysokości Th12.”
 {v:'t-przeponowa-dolna',at:'prox',cap:'na wysokości Th12',src:'mapa_tetnic.json#t-przeponowa-dolna.i',q:'Odchodzi na wysokości Th12.'},
 // naczynia.md:358 „- ! **Początek** – przedni obwód aorty, chrząstka Th12/L1, tuż poniżej tętnic przeponowych”
 {v:'pien-trzewny',at:'prox',cap:'chrząstka Th12/L1',src:'naczynia.md:358',q:'chrząstka Th12/L1, tuż poniżej tętnic przeponowych'},
 // naczynia.md:359 „- ! **Koniec** – nad górnym brzegiem trzustki: podział na 3 gałęzie”
 {v:'pien-trzewny',at:'dist',before:'t-zoladkowa-lewa',cap:'nad górnym brzegiem trzustki',src:'naczynia.md:359',q:'nad górnym brzegiem trzustki: podział na 3 gałęzie'},
 // naczynia.md:371 „  - **Początek** – przedni obwód aorty, wysokość L1, nieznacznie poniżej pnia trzewnego”
 {v:'t-krezkowa-gorna',at:'prox',cap:'wysokość L1',src:'naczynia.md:371',q:'wysokość L1, nieznacznie poniżej pnia trzewnego'},
 // mapa_tetnic.json#t-nerkowa.i „Z bocznego obwodu aorty, na wysokości chrząstki L1/L2; 1–2 cm poniżej t. krezkowej górnej.”
 {v:'t-nerkowa',at:'prox',cap:'na wysokości chrząstki L1/L2',src:'mapa_tetnic.json#t-nerkowa.i',q:'na wysokości chrząstki L1/L2'},
 // mapa_tetnic.json#t-jadrowa-t-jajnikowa.i „Z przedniego obwodu, poniżej tt. nerkowych (L2–L3); długa i cienka.”
 {v:'t-jadrowa-t-jajnikowa',at:'prox',cap:'L2–L3',src:'mapa_tetnic.json#t-jadrowa-t-jajnikowa.i',q:'poniżej tt. nerkowych (L2–L3)'},
 // naczynia.md:379 „  - **Początek** – przedni obwód aorty, dolna połowa L3 (ok. 4–5 cm powyżej rozdwojenia aorty)”
 {v:'t-krezkowa-dolna',at:'prox',cap:'dolna połowa L3',src:'naczynia.md:379',q:'dolna połowa L3'},
 // naczynia.md:388 „  - **Początek** – miejsce podziału aorty (dolna część L4)”
 {v:'t-biodrowa-wspolna',at:'prox',cap:'dolna część L4',src:'naczynia.md:388',q:'miejsce podziału aorty (dolna część L4)'},
 // naczynia.md:389 „  - **Koniec** – przed stawem krzyżowo-biodrowym, na wysokości dolnego brzegu L5: podział na tętnicę biodrową zewnętrzną i wewnętrzną”
 {v:'t-biodrowa-wspolna',at:'dist',before:'t-biodrowa-wewnetrzna',cap:'przed stawem krzyżowo-biodrowym',src:'naczynia.md:389',q:'przed stawem krzyżowo-biodrowym, na wysokości dolnego brzegu L5'},
 // naczynia.md:393 „  - **Początek** – rozdwojenie tętnicy biodrowej wspólnej (przed stawem krzyżowo-biodrowym, dolny brzeg L5)”
 {v:'t-biodrowa-wewnetrzna',at:'prox',cap:'dolny brzeg L5',src:'naczynia.md:393',q:'(przed stawem krzyżowo-biodrowym, dolny brzeg L5)'},
 // naczynia.md:412 „  - **Początek** – rozdwojenie tętnicy biodrowej wspólnej (dolny brzeg L5)”
 {v:'t-biodrowa-zewnetrzna',at:'prox',cap:'dolny brzeg L5',src:'naczynia.md:412',q:'rozdwojenie tętnicy biodrowej wspólnej (dolny brzeg L5)'},
/* ===== kończyna dolna ===== */
 // naczynia.md:811 „- ! **Granice pnia kończyny dolnej** – więzadło pachwinowe (biodrowa zewnętrzna → udowa), rozwór ścięgnisty przywodzicieli (udowa → podkolanowa), łuk ścięgnisty mięśnia płaszczkowatego (podział)”
 {v:'t-biodrowa-zewnetrzna',at:'dist',before:'t-udowa',cap:'więzadło pachwinowe',src:'naczynia.md:811',q:'więzadło pachwinowe (biodrowa zewnętrzna → udowa)'},
 // naczynia.md:419 „  - **Początek** – pod więzadłem pachwinowym, mniej więcej w połowie jego długości”
 {v:'t-udowa',at:'prox',cap:'pod więzadłem pachwinowym',src:'naczynia.md:419',q:'pod więzadłem pachwinowym, mniej więcej w połowie jego długości'},
 // naczynia.md:811 (jw.) „rozwór ścięgnisty przywodzicieli (udowa → podkolanowa)”
 {v:'t-udowa',at:'dist',before:'t-podkolanowa',cap:'rozwór ścięgnisty przywodzicieli',src:'naczynia.md:811',q:'rozwór ścięgnisty przywodzicieli (udowa → podkolanowa)'},
 // naczynia.md:444 „  - **Początek** – rozwór ścięgnisty przywodzicieli”
 {v:'t-podkolanowa',at:'prox',cap:'rozwór ścięgnisty przywodzicieli',src:'naczynia.md:444',q:'rozwór ścięgnisty przywodzicieli'},
 // naczynia.md:811 (jw.) „łuk ścięgnisty mięśnia płaszczkowatego (podział)”
 {v:'t-podkolanowa',at:'dist',before:'t-piszczelowa-przednia',cap:'łuk ścięgnisty mięśnia płaszczkowatego',src:'naczynia.md:811',q:'łuk ścięgnisty mięśnia płaszczkowatego (podział)'},
 // naczynia.md:456 „  - **Koniec** – wysokość troczka dolnego prostowników (szczelina stawu skokowego górnego) → tętnica grzbietowa stopy”
 {v:'t-piszczelowa-przednia',at:'dist',before:'t-grzbietowa-stopy',cap:'wysokość troczka dolnego prostowników',src:'naczynia.md:456',q:'wysokość troczka dolnego prostowników'},
 // naczynia.md:470 „  - **Początek** – poziom troczka dolnego prostowników”
 {v:'t-grzbietowa-stopy',at:'prox',cap:'poziom troczka dolnego prostowników',src:'naczynia.md:470',q:'poziom troczka dolnego prostowników'},
 // naczynia.md:460 „  - **Początek** – poziom łuku ścięgnistego mięśnia płaszczkowatego”
 {v:'t-piszczelowa-tylna',at:'prox',cap:'poziom łuku ścięgnistego mięśnia płaszczkowatego',src:'naczynia.md:460',q:'poziom łuku ścięgnistego mięśnia płaszczkowatego'},
 // naczynia.md:462 „  - **Koniec** – kanał kostki przyśrodkowej (u wejścia lub między blaszkami troczka zginaczy), …: podział na tętnicę podeszwową przyśrodkową i boczną”
 {v:'t-piszczelowa-tylna',at:'dist',before:'t-podeszwowa-przysrodkowa',cap:'kanał kostki przyśrodkowej',src:'naczynia.md:462',q:'kanał kostki przyśrodkowej (u wejścia lub między blaszkami troczka zginaczy)'},
/* ===== żyły ===== */
 // naczynia.md:559 „- **Uchodzi** – do przedsionka prawego, od góry; na poziomie górnego brzegu 3. chrząstki żebrowej”
 {v:'z-glowna-gorna',at:'prox',cap:'na poziomie górnego brzegu 3. chrząstki żebrowej',src:'naczynia.md:559',q:'na poziomie górnego brzegu 3. chrząstki żebrowej'},
 // naczynia.md:635 „- **Przebieg** – po prawej stronie aorty brzusznej → bruzda żyły głównej wątroby → otwór żyły głównej w środku ścięgnistym przepony”
 //   (+ naczynia.md:641 „żyły wątrobowe … – 2–3 pnie; tuż pod przeponą”: przepona leży między przedsionkiem a wszystkimi dopływami)
 {v:'z-glowna-dolna',at:'prox',cap:'otwór żyły głównej w środku ścięgnistym przepony',src:'naczynia.md:635',q:'otwór żyły głównej w środku ścięgnistym przepony'},
 // naczynia.md:580 „- ! **Ujście żyły nieparzystej** – na wysokości Th4–Th5 łukiem nad korzeniem płuca prawego do tylnego obwodu żyły głównej górnej”
 {v:'z-nieparzysta',at:'prox',cap:'Th4–Th5',src:'naczynia.md:580',q:'na wysokości Th4–Th5 łukiem nad korzeniem płuca prawego'},
 // naczynia.md:589 „- ! **Ujście żyły nieparzystej krótkiej** – na wysokości Th7–Th10 krzyżuje kręgosłup za aortą, …; uchodzi do żyły nieparzystej”
 {v:'z-nieparzysta-krotka',at:'prox',cap:'Th7–Th10',src:'naczynia.md:589',q:'na wysokości Th7–Th10 krzyżuje kręgosłup'},
 // naczynia.md:512 „- ! **Koniec** – za stawem mostkowo-obojczykowym łączy się z żyłą podobojczykową w żyłę ramienno-głowową”
 {v:'z-szyjna-wewnetrzna',at:'prox',cap:'za stawem mostkowo-obojczykowym',src:'naczynia.md:512',q:'za stawem mostkowo-obojczykowym łączy się z żyłą podobojczykową'},
 // naczynia.md:538 „- **Żyła podobojczykowa** (*v. subclavia*) – od zewnętrznego brzegu I żebra do kąta żylnego (za stawem mostkowo-obojczykowym)”
 {v:'z-podobojczykowa',at:'prox',cap:'do kąta żylnego',src:'naczynia.md:538',q:'do kąta żylnego (za stawem mostkowo-obojczykowym)'},
 {v:'z-podobojczykowa',at:'dist',before:'z-pachowa',cap:'od zewnętrznego brzegu I żebra',src:'naczynia.md:538',q:'od zewnętrznego brzegu I żebra'},
 // naczynia.md:537 „- **Żyła pachowa** (*v. axillaris*) – od dolnego brzegu mięśnia piersiowego większego do I żebra; …”
 {v:'z-pachowa',at:'dist',before:'z-ramienne',cap:'od dolnego brzegu mięśnia piersiowego większego',src:'naczynia.md:537',q:'od dolnego brzegu mięśnia piersiowego większego do I żebra'},
 // naczynia.md:652 „- **Żyła biodrowa zewnętrzna** (*v. iliaca externa*) – przedłużenie żyły udowej od więzadła pachwinowego; …”
 {v:'z-biodrowa-zewnetrzna',at:'dist',before:'z-udowa',cap:'od więzadła pachwinowego',src:'naczynia.md:652',q:'przedłużenie żyły udowej od więzadła pachwinowego'},
 // naczynia.md:601 „  - żyła udowa: od rozworu ścięgnistego przywodzicieli do więzadła pachwinowego”
 {v:'z-udowa',at:'dist',before:'z-podkolanowa',cap:'od rozworu ścięgnistego przywodzicieli',src:'naczynia.md:601',q:'od rozworu ścięgnistego przywodzicieli do więzadła pachwinowego'},
 // naczynia.md:607 „  - uchodzi przez rozwór odpiszczelowy (*hiatus saphenus*) do żyły udowej”
 {v:'z-odpiszczelowa',at:'prox',cap:'rozwór odpiszczelowy',src:'naczynia.md:607',q:'uchodzi przez rozwór odpiszczelowy'},
 // naczynia.md:683 „- **Koniec** – wnęka wątroby: gałąź prawa i lewa” (grupa „gałęzie końcowe” ż. wrotnej – ostatnia)
 {v:'z-wrotna',at:'dist',before:'z-wrotna--g-prawa',cap:'wnęka wątroby',src:'naczynia.md:683',q:'wnęka wątroby: gałąź prawa i lewa'}
];

/* ===== Aplikacja „Mapa tętnic” (osadzana w notatce: "@app mapa-tetnic | podpis"; dane: data/mapa_tetnic.json -> APPD['mapa-tetnic']).
   Plik składany skryptem work_mapa/max/asm.sh z: tools/app_mapa_tetnic_layout.js (rysunek: współrzędne naczyń i narządów, ręcznie)
   + work_mapa/max/src/*.js (silnik). Wstawiany przez build_site.py w miejsce znacznika APPJS w template.html (wewnątrz głównego IIFE:
   korzysta z $, $$, esc, trI, I, RM).
   Wygląd: tablica-sztych jak ryciny strony (work_design/gfx2.py) – rury naczyń z kreskowaniem pierścieniowym po stronie cienia,
   narządy jako bryły z kreskowaniem wygiętym po powierzchni, światło z lewej góry, cień rzucany w prawo w dół.
   Rysunek: widok ciała od przodu (naczynia parzyste po stronie lewej) + tablice szczegółów tam, gdzie anatomia jest za gęsta.
   Silnik: rysunek statyczny renderowany do kafli (canvas) w warstwach przesuwanych transformacją CSS (przesuwanie i skala bez
   przerysowania), nad nimi płótno nakładki: podpisy, odnośniki, podświetlenie wybranej drogi krwi. ===== */
var D=APPD['mapa-tetnic'];if(!D||!D.drzewo||typeof MTL!=='object'||!MTL)return;
var KEY='naczyniarum:mapa-tetnic:v2';
var FAM="'Jakarta Var',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif",SER="'Fraunces Var','Iowan Old Style','Palatino Linotype',Georgia,serif";
/* dwa układy na jednej rycinie: tętnice (sys 'a', drzewo od serca) i żyły (sys 'v', drzewo spływu: dzieci = dopływy, korzeń = przedsionek
   prawy; dane data/mapa_zyl.json -> DZ, wstawiane przez asm.sh; bez pliku DZ=null i aplikacja jest wyłącznie tętnicza).
   ALL/BY – oba układy; ART – tylko tętnice (NART), ZYL – tylko żyły (NZYL), VES – wszystkie naczynia z rysunkiem lub bez. */
var BY={},ALL=[],ART=[],ZYL=[],VES=[],REGN={},NART=0,NZYL=0,ROOT=D.drzewo,ROOTZ=null;
/* rozszerzenia (np. 70_odd.js – układ oddechowy): punkty zaczepienia xh('nazwa',…) – bez zarejestrowanych funkcji nic nie robią;
   SYSL – układy obecne na rycinie (kolejność przełącznika), SYSN – ich nazwy */
var XH={},SYSL=['a'],SYSN={a:'Tętnice',v:'Żyły'};
function xh(k,a,b,c,d,e,f){var L=XH[k],r;if(L)for(var i=0;i<L.length;i++){var v=L[i](a,b,c,d,e,f);if(v!==undefined)r=v}return r}
D.regiony.forEach(function(r){REGN[r.id]=r.n});

/* ---------- dane ---------- */
function full(s){return s.replace(/(^|[\s(\/])tt\. /g,'$1tętnice ').replace(/(^|[\s(\/])t\. /g,'$1tętnica ').replace(/(^|[\s(\/])gg\. /g,'$1gałęzie ').replace(/(^|[\s(\/])g\. /g,'$1gałąź ')
  .replace(/(^|[\s(\/])żż\. /g,'$1żyły ').replace(/(^|[\s(\/])ż\. /g,'$1żyła ')}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
function fold0(s){return String(s||'').toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function norm(s){return fold0(s).replace(/\b(tt?|gg?|aa?|rr?|zz?|mm?|nn?|vv?)\./g,' ').replace(/\b(tetnica|tetnice|tetnicy|tetnic|galaz|galezie|galezi|arteria|arteriae|ramus|rami|zyla|zyly|zyl|vena|venae)\b/g,' ').replace(/[^a-z0-9]+/g,' ').trim()}
function prep(n,p,dep,sys){n.p=p||null;n.c=n.c||[];n.g=n.typ==='grupa';n.w=n.w||0;n.r=n.r||(p?p.r:'klatka');n.dep=dep;n.full=full(n.n);n.sys=sys;
  n.rp=p;while(n.rp&&n.rp.g)n.rp=n.rp.p;n.pg=n.s||(p?p.pg:'')||'';n.art=!n.g&&n.typ!=='serce'&&n.typ!=='kolo'&&(dep>0||sys==='a');
  BY[n.id]=n;n.ord0=ALL.length;ALL.push(n);if(n.art){VES.push(n);if(sys==='v'){NZYL++;ZYL.push(n)}else{NART++;ART.push(n)}}
  n.key=norm(n.full)+' | '+norm(n.la);n.key0=fold0(n.n)+' '+fold0(n.la);
  n.c.forEach(function(c){prep(c,n,dep+1,sys)})}
prep(ROOT,null,0,'a');
/* żyły: tylko gdy są dane i rysunek; id żył zaczynają się od „z-” (powtórzenie id tętnicy jest pomijane, żeby nie zepsuć tętnic) */
var HASV=false;
if(typeof DZ==='object'&&DZ&&DZ.drzewo&&!BY[DZ.drzewo.id]){(function(){var dup=[];(function w(n){if(BY[n.id])dup.push(n.id);(n.c||[]).forEach(w)})(DZ.drzewo);
  if(dup.length){try{console.warn('mapa: żyły pominięte – powtórzone id: '+dup.slice(0,5).join(', '))}catch(_){}return}
  ROOTZ=DZ.drzewo;prep(ROOTZ,null,0,'v');(DZ.regiony||[]).forEach(function(r){if(!REGN[r.id])REGN[r.id]=r.n});
  HASV=ZYL.some(function(n){return !!MTL.V[n.id]})})()}
if(HASV)SYSL.push('v');
function sysOf(n){return n&&n.sys||'a'}
function srcOf(n){return (sysOf(n)==='v'&&DZ&&DZ.zrodlo)||D.zrodlo||'Bochenek'}
function plN(k,a,b,c){var d=k%10,e=k%100;return k===1?a:(d>=2&&d<=4&&(e<12||e>14))?b:c}
var TWORZY={};ALL.forEach(function(n){(n.tworza||[]).forEach(function(id){(TWORZY[id]=TWORZY[id]||[]).push(n)})});
function kids(n){var o=[];n.c.forEach(function(c){if(c.typ==='kolo')return;if(c.g)c.c.forEach(function(x){o.push(x)});else o.push(c)});return o}
/* droga krwi: od naczynia w górę drzewa do pierwszej jamy serca (typ „serce”) włącznie – żyły płucne kończą się na przedsionku lewym,
   nie przechodzą umownie dalej do korzenia drzewa żył (przedsionka prawego) */
function pathOf(n){var a=[];while(n){a.unshift(n);if(n.typ==='serce')break;n=n.p}return a}
function clamp(v,a,b){return v<a?a:v>b?b:v}
function sstep(a,b,x){var t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function hash(i,s){var x=Math.sin(i*127.1+s*311.7+13.3)*43758.5453;return x-Math.floor(x)}


/* ---------- geometria i sztych (przeniesione z work_design/gfx2.py: Tube = rura z kreskowaniem pierścieniowym, Blob = bryła
   z polem wysokości i kreskowaniem wygiętym po powierzchni; kreski grubieją w cieniu, w półtonie przechodzą w kropki) ---------- */
var LV=(function(){var a=[-.5,-.62,.6],l=Math.hypot(a[0],a[1],a[2]);return [a[0]/l,a[1]/l,a[2]/l]})();   /* kierunek do światła (lewa góra) */
var SHD=[.62,.78];                                                                                      /* cień rzucany: w prawo w dół */
var EW=1.32,ES=1.3;   /* px ekranu na jednostkę rysunku gfx2: grubość kresek / odstępy kreskowania */

/* Catmull-Rom (dośrodkowy) przez punkty kontrolne; P = [x0,y0,x1,y1,...] */
function cr(P,closed,step){var n=P.length>>1,o=[],segs=closed?n:n-1,i,j;if(n<2)return P.slice();
  function px(k){if(closed){k=(k%n+n)%n;return P[2*k]}if(k<0)return 2*P[0]-P[2];if(k>n-1)return 2*P[2*n-2]-P[2*n-4];return P[2*k]}
  function py(k){if(closed){k=(k%n+n)%n;return P[2*k+1]}if(k<0)return 2*P[1]-P[3];if(k>n-1)return 2*P[2*n-1]-P[2*n-3];return P[2*k+1]}
  for(i=0;i<segs;i++){var x0=px(i-1),y0=py(i-1),x1=px(i),y1=py(i),x2=px(i+1),y2=py(i+1),x3=px(i+2),y3=py(i+2);
    var d01=Math.sqrt(Math.hypot(x1-x0,y1-y0))||1e-3,d12=Math.sqrt(Math.hypot(x2-x1,y2-y1))||1e-3,d23=Math.sqrt(Math.hypot(x3-x2,y3-y2))||1e-3;
    var t0=0,t1=d01,t2=t1+d12,t3=t2+d23,L=Math.hypot(x2-x1,y2-y1),m=Math.max(2,Math.ceil(L/step));
    for(j=0;j<m;j++){var t=t1+(t2-t1)*j/m,
      a1x=((t1-t)*x0+(t-t0)*x1)/(t1-t0),a1y=((t1-t)*y0+(t-t0)*y1)/(t1-t0),
      a2x=((t2-t)*x1+(t-t1)*x2)/(t2-t1),a2y=((t2-t)*y1+(t-t1)*y2)/(t2-t1),
      a3x=((t3-t)*x2+(t-t2)*x3)/(t3-t2),a3y=((t3-t)*y2+(t-t2)*y3)/(t3-t2),
      b1x=((t2-t)*a1x+(t-t0)*a2x)/(t2-t0),b1y=((t2-t)*a1y+(t-t0)*a2y)/(t2-t0),
      b2x=((t3-t)*a2x+(t-t1)*a3x)/(t3-t1),b2y=((t3-t)*a2y+(t-t1)*a3y)/(t3-t1);
      o.push(((t2-t)*b1x+(t-t1)*b2x)/(t2-t1),((t2-t)*b1y+(t-t1)*b2y)/(t2-t1))}}
  if(!closed)o.push(P[2*n-2],P[2*n-1]);return o}
/* równe odstępy wzdłuż łamanej */
function resample(a,st,closed){var P=closed?a.concat([a[0],a[1]]):a,o=[P[0],P[1]],acc=0,i,n=P.length>>1;
  for(i=1;i<n;i++){var ax=P[2*i-2],ay=P[2*i-1],bx=P[2*i],by=P[2*i+1],L=Math.hypot(bx-ax,by-ay);if(L<1e-9)continue;var d=st-acc;
    while(d<=L){o.push(ax+(bx-ax)*d/L,ay+(by-ay)*d/L);d+=st}acc=(acc+L)%st}
  if(!closed){var lx=P[2*n-2],ly=P[2*n-1];if(Math.hypot(o[o.length-2]-lx,o[o.length-1]-ly)>st*.3)o.push(lx,ly)}
  else if(o.length>4&&Math.hypot(o[o.length-2]-o[0],o[o.length-1]-o[1])<st*.5){o.length-=2}
  return o}
function bbOf(a,pad){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(var i=0;i<a.length;i+=2){var x=a[i],y=a[i+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}pad=pad||0;return [x0-pad,y0-pad,x1+pad,y1+pad]}
function bbHit(a,b){return a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]}

/* kreski o klasach grubości (jak add_run w gfx2): przebieg dzielony na odcinki o stałej klasie; półton = kropki */
function wclass(dk,lo,wmin,wmax){if(dk<lo)return 0;var w=Math.round((wmin+(wmax-wmin)*Math.pow((dk-lo)/(1-lo),1.2))/.2)*.2;return w<.2?.2:Math.round(w*10)/10}
function Runs(){this.p={};this.d=null}
Runs.prototype.path=function(w){return this.p[w]||(this.p[w]=new Path2D())};
Runs.prototype.dots=function(){return this.d||(this.d=new Path2D())};
function RS(R,lo,lo2,wmin,wmax){this.R=R;this.lo=lo;this.lo2=lo2;this.wmin=wmin;this.wmax=wmax;this.cw=null;this.cp=null}
RS.prototype.pt=function(x,y,dk){var w=null;
  if(dk!=null){if(dk>=this.lo)w=wclass(dk,this.lo,this.wmin,this.wmax);else if(this.lo2!=null&&dk>=this.lo2)w=-1}
  if(w===null){this.cw=null;return}
  if(this.cw!==null&&w===this.cw){this.cp.lineTo(x,y);return}
  if(this.cw!==null)this.cp.lineTo(x,y);
  this.cp=w===-1?this.R.dots():this.R.path(w);this.cp.moveTo(x,y);this.cw=w};
RS.prototype.end=function(){this.cw=null};
/* rysowanie przebiegów: szerokości w jednostkach gfx2 -> px ekranu (EW) -> świat (dzielone przez skalę kafla) */
function strokeRuns(c,R,col,op,kk,wmul){if(!R)return;c.strokeStyle=col;c.globalAlpha*=1;var a0=c.globalAlpha;c.globalAlpha=a0*op;wmul=wmul||1;
  for(var w in R.p){c.lineWidth=Math.max(.42,w*EW*wmul)/kk;c.stroke(R.p[w])}
  if(R.d){c.lineWidth=.62*EW/kk;c.setLineDash([.001,3.1*ES/kk]);c.stroke(R.d);c.setLineDash([])}
  c.globalAlpha=a0}

/* ---------- rura (naczynie) ----------
   cl: punkty kontrolne (świat), r0/r1 promień na początku/końcu, o: {e0,e1: 'open'|'round'|'cut'|'taper', b0,b1: wygięcie pierścieni,
   fl: rozszerzenie u odejścia (np. 1.4), rf(f): własny profil promienia, sp: odstęp pierścieni (jedn. gfx2)} */
function Tube(cl,r0,r1,o){o=o||{};this.o=o;
  var rm=Math.max(.25,Math.min(r0,r1)),st=o.st||clamp(rm*.3,.3,1.8),c=o.raw?cl:resample(cr(cl,false,st*.8),st,false),n=c.length>>1;
  if(n<3){c=[cl[0],cl[1],(cl[0]+cl[cl.length-2])/2,(cl[1]+cl[cl.length-1])/2,cl[cl.length-2],cl[cl.length-1]];n=3}
  var X=new Float32Array(n),Y=new Float32Array(n),TX=new Float32Array(n),TY=new Float32Array(n),R=new Float32Array(n),S=new Float32Array(n),i;
  for(i=0;i<n;i++){X[i]=c[2*i];Y[i]=c[2*i+1];if(i)S[i]=S[i-1]+Math.hypot(X[i]-X[i-1],Y[i]-Y[i-1])}
  for(i=0;i<n;i++){var a=Math.max(0,i-2),b=Math.min(n-1,i+2),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.hypot(dx,dy)||1;TX[i]=dx/l;TY[i]=dy/l}
  var len=S[n-1]||1e-3;this.len=len;
  var tl1=Math.min(len*.4,r1*7+2),tl0=Math.min(len*.4,r0*7+2);
  for(i=0;i<n;i++){var f=S[i]/len,r=o.rf?o.rf(f):r0+(r1-r0)*f;
    if(o.fl){var fs=o.fs||0,fw=Math.max(r0*2.2,1.2);if(S[i]<fs+fw){var q=S[i]<=fs?1:1-(S[i]-fs)/fw;r*=1+(o.fl-1)*q*q*(3-2*q)}}
    if(o.e1==='taper'){var q1=(len-S[i])/tl1;if(q1<1)r*=.28+.72*sstep(0,1,q1)}
    if(o.e0==='taper'){var q0=S[i]/tl0;if(q0<1)r*=.28+.72*sstep(0,1,q0)}
    R[i]=Math.max(.2,r)}
  this.X=X;this.Y=Y;this.TX=TX;this.TY=TY;this.R=R;this.S=S;this.n=n;this.st=st;
  var rs=0;for(i=0;i<n;i++)rs+=R[i];this.rm=rs/n;this.rmax=Math.max(R[0],R[n-1],this.rm);
  this.b0=o.b0!=null?o.b0:-.3;this.b1=o.b1!=null?o.b1:this.b0;
  this.e0=o.e0||'open';this.e1=o.e1||'round';if(this.e1==='taper')this.e1t=1;
  /* obrys */
  var pts=[],k;for(i=0;i<n;i++)pts.push(X[i]-TY[i]*R[i],Y[i]+TX[i]*R[i]);
  var cap1=this.cap(n-1,1),cap0=this.cap(0,-1);for(k=0;k<cap1.length;k++)pts.push(cap1[k]);
  for(i=n-1;i>=0;i--)pts.push(X[i]+TY[i]*R[i],Y[i]-TX[i]*R[i]);for(k=0;k<cap0.length;k++)pts.push(cap0[k]);
  this.pg=pts;var P=new Path2D();P.moveTo(pts[0],pts[1]);for(k=2;k<pts.length;k+=2)P.lineTo(pts[k],pts[k+1]);P.closePath();this.body=P;
  this.bb=bbOf(pts,1);this.nL=n;this.nC1=cap1.length>>1;
  this.cont=null}
Tube.prototype.bend=function(i){return this.b0+(this.b1-this.b0)*(this.S[i]/this.len)};
/* zakończenie: 'open' – bez (schowane pod pniem), 'round'/'taper' – półelipsa, 'cut' – przekrój (pełna elipsa ze światłem, gdy zwrócony do widza) */
Tube.prototype.cap=function(i,sg){var kind=sg>0?this.e1:this.e0,o=[],j;if(kind==='open')return o;
  var x=this.X[i],y=this.Y[i],tx=this.TX[i],ty=this.TY[i],nx=-ty,ny=tx,r=this.R[i],b=this.bend(i),q=.9;
  if(kind==='cut'){if(b*sg<0)q=Math.abs(b);else{ /* przekrój odwrócony: łuk pierścienia */
      for(j=1;j<14;j++){var u=sg>0?1-2*j/14:-1+2*j/14,z=Math.sqrt(Math.max(0,1-u*u));o.push(x+nx*r*u+tx*r*b*z,y+ny*r*u+ty*r*b*z)}return o}}
  for(j=1;j<14;j++){var a=Math.PI*j/14,ca=Math.cos(sg>0?a:Math.PI-a),sa=Math.sin(a);o.push(x+nx*r*ca+tx*sg*r*q*sa,y+ny*r*ca+ty*sg*r*q*sa)}
  return o};
/* kontur: grubszy tam, gdzie normalna zewnętrzna odwraca się od światła (w0..w1 w jedn. gfx2); klasy co .2 */
Tube.prototype.contour=function(w0,w1){var key=w0+','+w1;if(this.cont&&this.cont.key===key)return this.cont.R;
  var R=new Runs(),pg=this.pg,np=pg.length>>1,n=this.n,cur=null,cw=null,i;
  /* kolejność w pg: L (0..n-1), cap1, R (od końca), cap0; krawędzie przekroju 'open' bez konturu */
  var nC1=this.nC1,iR0=n+nC1,iR1=iR0+n-1;
  function edgeOK(i){ /* odcinek i -> i+1 */
    if(i===n-1&&this.e1==='open')return false;if(i===iR1&&this.e0==='open')return false;return true}
  var sgn=0;for(i=0;i<np;i++){var j=(i+1)%np;sgn+=pg[2*i]*pg[2*j+1]-pg[2*j]*pg[2*j]*0-pg[2*j]*pg[2*i+1]}var side=sgn>0?1:-1;
  for(i=0;i<np;i++){var j2=(i+1)%np;
    if(!edgeOK.call(this,i)||(j2===0&&this.e0==='open')){cur=null;cw=null;continue}
    var ax=pg[2*i],ay=pg[2*i+1],bx=pg[2*j2],by=pg[2*j2+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);if(L<1e-6)continue;
    var nx=dy/L*side,ny=-dx/L*side,kf=Math.max(0,-(nx*LV[0]+ny*LV[1])*1.25),w=Math.round((w0+(w1-w0)*Math.min(1,kf))/.2)*.2;w=Math.round(w*10)/10;
    if(cur!==null&&w===cw)cur.lineTo(bx,by);else{cur=R.path(w);cur.moveTo(ax,ay);cur.lineTo(bx,by);cw=w}}
  this.cont={key:key,R:R};return R};
/* ciemność na pierścieniu w pozycji u (-1..1), jak tube_dk w gfx2 (bez zasłaniania; cień rzucany rysowany osobno) */
function tubeDk(nx,ny,u,base,gain){var z=Math.sqrt(Math.max(0,1-u*u)),lam=nx*u*LV[0]+ny*u*LV[1]+z*LV[2];
  return clamp(base+gain*(LV[2]-lam)+.3*Math.max(0,Math.abs(u)-.8)/.2,0,1)}
/* kreskowanie pierścieniowe w prostokącie clip; spW = odstęp pierścieni (świat), dsW = krok próbkowania (świat) */
Tube.prototype.rings=function(R,spW,dsW,clip,P){var n=this.n,st=this.st,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,len=this.len,
  base=P.base,gain=P.gain,lo=P.lo,wmax=P.wmax,rs=new RS(R,lo,lo-.07,.3,wmax),s;
  for(s=spW*.75;s<len-spW*.4;s+=spW){var i=Math.min(n-1,Math.round(s/st)),cx=X[i],cy=Y[i],r=RR[i];
    if(cx+r<clip[0]||cx-r>clip[2]||cy+r<clip[1]||cy-r>clip[3])continue;
    var tx=TX[i],ty=TY[i],nx=-ty,ny=tx,b=this.bend(i),k=Math.max(5,Math.ceil(r/dsW)),jj;
    for(jj=-k;jj<=k;jj++){var u=jj/k,z=Math.sqrt(Math.max(0,1-u*u));
      rs.pt(cx+nx*r*u*.985+tx*r*b*z,cy+ny*r*u*.985+ty*r*b*z,tubeDk(nx,ny,u,base,gain))}
    rs.end()}};
/* kreski podłużne po stronie cienia (duże naczynia) */
Tube.prototype.longs=function(R,clip,P){var n=this.n,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,base=P.base,gain=P.gain,uu,i,step=Math.max(1,Math.round(1.6/this.st));
  [.58,.72,.84,.93].forEach(function(uu){var rs=new RS(R,.5,null,.3,1.0),last=0;
    for(i=0;i<n;i+=step){var tx=TX[i],ty=TY[i],nx=-ty,ny=tx,sg=(nx*LV[0]+ny*LV[1])<0?1:-1,u=uu*sg,z=Math.sqrt(1-u*u),r=RR[i],b=this.bend(i);
      if(last&&sg!==last)rs.end();last=sg;
      var x=X[i]+nx*r*u+tx*r*b*z,y=Y[i]+ny*r*u+ty*r*b*z;
      if(x<clip[0]||x>clip[2]||y<clip[1]||y>clip[3]){rs.end();continue}
      var dk=tubeDk(nx,ny,u*.97,base,gain);rs.pt(x,y,dk<.5?null:dk)}},this)};
/* lśnienie po stronie światła (rura w małej skali, bez kreskowania) i półcień po stronie cienia */
Tube.prototype.streak=function(){if(this._st)return this._st;var n=this.n,X=this.X,Y=this.Y,TX=this.TX,TY=this.TY,RR=this.R,P=new Path2D(),Q=new Path2D(),last=0,i,run=[];
  var sh=[];
  for(i=0;i<n;i++){var nx=-TY[i],ny=TX[i],d=nx*LV[0]+ny*LV[1],sg=d>0?1:-1,r=RR[i];
    if(Math.abs(d)<.08){last=0;continue}
    var x=X[i]+nx*r*.46*sg,y=Y[i]+ny*r*.46*sg;if(sg!==last){P.moveTo(x,y)}else P.lineTo(x,y);last=sg}
  /* półcień: pas od .2r do brzegu po stronie cienia */
  var A=[],B=[];last=0;
  function flush(){if(A.length>3){Q.moveTo(A[0],A[1]);for(var k=2;k<A.length;k+=2)Q.lineTo(A[k],A[k+1]);for(k=B.length-2;k>=0;k-=2)Q.lineTo(B[k],B[k+1]);Q.closePath()}A=[];B=[]}
  for(i=0;i<n;i++){var nx2=-TY[i],ny2=TX[i],d2=nx2*LV[0]+ny2*LV[1],s2=d2>0?-1:1,r2=RR[i];
    if(last&&s2!==last)flush();last=s2;
    A.push(X[i]+nx2*r2*.12*s2,Y[i]+ny2*r2*.12*s2);B.push(X[i]+nx2*r2*.99*s2,Y[i]+ny2*r2*.99*s2)}
  flush();this._st={hl:P,sh:Q};return this._st};
/* punkt i normalna na osi w ułamku długości f */
Tube.prototype.at=function(f){var s=clamp(f,0,1)*this.len,i=Math.min(this.n-1,Math.round(s/this.st));return {x:this.X[i],y:this.Y[i],tx:this.TX[i],ty:this.TY[i],r:this.R[i],i:i}};

/* ---------- bryła (narząd, kość) ----------
   pg: gęsty zamknięty wielokąt (świat); o: {D: głębokość kopuły (świat), base, gain, ao, aow, grooves: [[pts], głęb., sigma],
   hatch: [{ang, sp, amp, lo, lo2, wmin, wmax, only, op}] (sp w jedn. gfx2 na ekranie, amp w świecie), sw: [w0,w1]} */
function Blob(pg,o){this.pg=pg;this.o=o;this.bb=bbOf(pg,1);var P=new Path2D();P.moveTo(pg[0],pg[1]);for(var k=2;k<pg.length;k+=2)P.lineTo(pg[k],pg[k+1]);P.closePath();this.body=P;this.F=null;this.cont=null;
  var a=0,n=pg.length>>1;for(k=0;k<n;k++){var j=(k+1)%n;a+=pg[2*k]*pg[2*j+1]-pg[2*j]*pg[2*k+1]}this.side=a>0?1:-1}
Blob.prototype.field=function(){if(this.F)return this.F;var o=this.o,pg=this.pg,D=o.D,b=this.bb,g=clamp(D/9,.35,3.2),
  X0=b[0]-g,Y0=b[1]-g,nx=Math.ceil((b[2]-b[0])/g)+3,ny=Math.ceil((b[3]-b[1])/g)+3,N=nx*ny,m=new Uint8Array(N),d=new Float32Array(N),h=new Float32Array(N),i,j,k,n=pg.length>>1;
  /* wnętrze: wypełnianie wierszami (parzysto-nieparzyste) */
  var xs=[];for(i=0;i<ny;i++){var y=Y0+i*g;xs.length=0;
    for(k=0;k<n;k++){var k2=(k+1)%n,ya=pg[2*k+1],yb=pg[2*k2+1];if((ya>y)!==(yb>y)){xs.push(pg[2*k]+(pg[2*k2]-pg[2*k])*(y-ya)/(yb-ya))}}
    xs.sort(function(p,q){return p-q});for(k=0;k+1<xs.length;k+=2){var j0=Math.max(0,Math.ceil((xs[k]-X0)/g)),j1=Math.min(nx-1,Math.floor((xs[k+1]-X0)/g));for(j=j0;j<=j1;j++)m[i*nx+j]=1}}
  /* odległość od brzegu (do D) z kubełkami */
  var bp=resample(pg,Math.max(.3,g*.7),true),nb=bp.length>>1,BC=Math.max(D,g*2),bnx=Math.ceil((b[2]-b[0]+2*g)/BC)+2,bny=Math.ceil((b[3]-b[1]+2*g)/BC)+2,bk=new Array(bnx*bny);
  for(k=0;k<nb;k++){var bi=Math.floor((bp[2*k+1]-Y0)/BC),bj=Math.floor((bp[2*k]-X0)/BC);if(bi<0||bj<0||bi>=bny||bj>=bnx)continue;var key=bi*bnx+bj;(bk[key]||(bk[key]=[])).push(k)}
  for(i=0;i<ny;i++)for(j=0;j<nx;j++){var c=i*nx+j;if(!m[c])continue;var px=X0+j*g,py=Y0+i*g,ci=Math.floor((py-Y0)/BC),cj=Math.floor((px-X0)/BC),best=D*D,di,dj;
    for(di=-1;di<=1;di++)for(dj=-1;dj<=1;dj++){var L=bk[(ci+di)*bnx+cj+dj];if(!L||ci+di<0||cj+dj<0||ci+di>=bny||cj+dj>=bnx)continue;
      for(var q=0;q<L.length;q++){var e=L[q],ex=bp[2*e]-px,ey=bp[2*e+1]-py,dd=ex*ex+ey*ey;if(dd<best)best=dd}}
    var dist=Math.sqrt(best);d[c]=dist;var t=1-Math.min(dist,D)/D;h[c]=Math.sqrt(Math.max(0,1-t*t))*D}
  /* bruzdy */
  (o.grooves||[]).forEach(function(G){var gp=resample(cr(G[0],false,g),g*.8,false),dep=G[1],sig=G[2],R3=sig*2.6,gb=bbOf(gp,R3);
    var i0=Math.max(0,Math.floor((gb[1]-Y0)/g)),i1=Math.min(ny-1,Math.ceil((gb[3]-Y0)/g)),j0=Math.max(0,Math.floor((gb[0]-X0)/g)),j1=Math.min(nx-1,Math.ceil((gb[2]-X0)/g));
    for(var ii=i0;ii<=i1;ii++)for(var jj=j0;jj<=j1;jj++){var cc=ii*nx+jj;if(!m[cc])continue;var qx=X0+jj*g,qy=Y0+ii*g,bd=1e18;
      for(var e=0;e<gp.length;e+=2){var ex=gp[e]-qx,ey=gp[e+1]-qy,dd=ex*ex+ey*ey;if(dd<bd)bd=dd}
      if(bd<R3*R3)h[cc]=Math.max(0,h[cc]-dep*Math.exp(-bd/(sig*sig)))}});
  /* oświetlenie */
  var dark=new Float32Array(N),hn=new Float32Array(N),base=o.base!=null?o.base:.1,gain=o.gain!=null?o.gain:1.25,ao=o.ao!=null?o.ao:.25,aow=o.aow||D*.18;
  for(i=0;i<ny;i++)for(j=0;j<nx;j++){var c2=i*nx+j;if(!m[c2])continue;
    var hl=j>0?h[c2-1]:0,hr=j<nx-1?h[c2+1]:0,hu=i>0?h[c2-nx]:0,hd=i<ny-1?h[c2+nx]:0,hx=(hr-hl)/(2*g),hy=(hd-hu)/(2*g),nr=Math.sqrt(hx*hx+hy*hy+1),
      lam=((o.inv?hx:-hx)*LV[0]+(o.inv?hy:-hy)*LV[1]+LV[2])/nr,dk=base+gain*(LV[2]-lam)+ao*clamp(1-d[c2]/aow,0,1);
    if(o.extra)dk+=o.extra(X0+j*g,Y0+i*g);dark[c2]=clamp(dk,0,1);hn[c2]=h[c2]/D}
  this.F={X0:X0,Y0:Y0,g:g,nx:nx,ny:ny,m:m,hn:hn,dark:dark};return this.F};
Blob.prototype.look=function(x,y){var F=this.F,j=Math.round((x-F.X0)/F.g),i=Math.round((y-F.Y0)/F.g);if(i<0||j<0||i>=F.ny||j>=F.nx)return -1;var c=i*F.nx+j;return F.m[c]?c:-1};
/* wartość pola (hn lub dark) interpolowana dwuliniowo – gładkie kreski przy dużym przybliżeniu */
Blob.prototype.bil=function(A,x,y){var F=this.F,fx=(x-F.X0)/F.g,fy=(y-F.Y0)/F.g,j=Math.floor(fx),i=Math.floor(fy),u=fx-j,v=fy-i;
  if(i<0||j<0||i>=F.ny-1||j>=F.nx-1)return A[clamp(Math.round(fy),0,F.ny-1)*F.nx+clamp(Math.round(fx),0,F.nx-1)];
  var c=i*F.nx+j,a=A[c],b=A[c+1],d=A[c+F.nx],e=A[c+F.nx+1],m=F.m;
  if(!m[c]||!m[c+1]||!m[c+F.nx]||!m[c+F.nx+1]){var mx=Math.max(a,b,d,e);a=m[c]?a:mx;b=m[c+1]?b:mx;d=m[c+F.nx]?d:mx;e=m[c+F.nx+1]?e:mx}
  return (a*(1-u)+b*u)*(1-v)+(d*(1-u)+e*u)*v};
/* kreskowanie w prostokącie clip przy skali kafla kk (odstępy stałe na ekranie) */
Blob.prototype.hatchInto=function(R,H,kk,clip,seed){var F=this.field(),b=this.bb,a=H.ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a),vx=-uy,vy=ux,
  cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2,amp=H.amp||0,Rr=Math.hypot(b[2]-b[0],b[3]-b[1])/2+Math.abs(amp)+2,spW=H.sp*ES/kk,dsW=2.3*ES/kk,jit=H.jit!=null?H.jit:.08,
  lo=H.lo!=null?H.lo:.24,lo2=H.lo2!=null?H.lo2:null,wmin=H.wmin!=null?H.wmin:.3,wmax=H.wmax!=null?H.wmax:1.7,only=H.only,j,
  ex0=clip[0]-Math.abs(amp),ey0=clip[1]-Math.abs(amp),ex1=clip[2]+Math.abs(amp),ey1=clip[3]+Math.abs(amp),nl=Math.ceil(2*Rr/spW)+1;
  for(j=0;j<nl;j++){var o=-Rr+(j+.5+(hash(j,seed)-.5)*2*jit)*spW,lx=cx+vx*o,ly=cy+vy*o,t0=-Rr,t1=Rr;
    /* przycięcie prostej do prostokąta (Liang-Barsky) */
    var p=[-ux,ux,-uy,uy],q=[lx-ex0,ex1-lx,ly-ey0,ey1-ly],ok=true;
    for(var e=0;e<4;e++){if(Math.abs(p[e])<1e-9){if(q[e]<0){ok=false;break}continue}var r=q[e]/p[e];if(p[e]<0){if(r>t0)t0=r}else{if(r<t1)t1=r}}
    if(!ok||t0>t1)continue;
    var m0=Math.ceil((t0+Rr)/dsW),m1=Math.floor((t1+Rr)/dsW),rs=new RS(R,lo,lo2,wmin,wmax);
    for(var mm=m0;mm<=m1;mm++){var t=-Rr+mm*dsW,qx=lx+ux*t,qy=ly+uy*t,c=this.look(qx,qy);
      if(c<0){rs.pt(0,0,null);continue}
      var hh=this.bil(F.hn,qx,qy),px=qx+vx*amp*hh,py=qy+vy*amp*hh,c2=this.look(px,py);
      if(c2<0){rs.pt(0,0,null);continue}
      var dk=this.bil(F.dark,px,py)+(H.add||0);if(only!=null&&dk<=only)dk=null;rs.pt(px,py,dk)}
    rs.end()}};
Blob.prototype.contour=function(w0,w1){var key=w0+','+w1;if(this.cont&&this.cont.key===key)return this.cont.R;
  var R=new Runs(),pg=this.pg,n=pg.length>>1,cur=null,cw=null,side=this.side,i;
  for(i=0;i<n;i++){var j=(i+1)%n,ax=pg[2*i],ay=pg[2*i+1],bx=pg[2*j],by=pg[2*j+1],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy);if(L<1e-6)continue;
    var nx=dy/L*side,ny=-dx/L*side,kf=Math.max(0,-(nx*LV[0]+ny*LV[1])*1.25),w=Math.round((w0+(w1-w0)*Math.min(1,kf))/.2)*.2;w=Math.round(w*10)/10;
    if(cur!==null&&w===cw)cur.lineTo(bx,by);else{cur=R.path(w);cur.moveTo(ax,ay);cur.lineTo(bx,by);cw=w}}
  this.cont={key:key,R:R};return R};


/* ---------- świat: tablice (ramki), naczynia (wystąpienia), narządy; poziom szczegółów; widoczność; trafienia ----------
   MTL.F: ramki {x,y,s,w,h,...} – współrzędne lokalne (mm rysunku) -> świat: x+s*lx, y+s*ly. Ramka 'body' to postać.
   MTL.V[id]: [ramka, początek, punkty, r0, r1, opcje] lub lista takich (kopie: druga strona ciała, powtórzenia).
     początek: null – swobodny; t (0..1) – na pniu rodzica w tej ramce; 't@k' – na k-tym wystąpieniu rodzica; 'c' – przedłużenie rodzica.
   MTL.O: narządy i kości [ramka, rodzaj, punkty (zamknięty kontur), opcje] lub rury narządów ['T:rodzaj', punkty, r0, r1]. */
var FR={},FRL=[],INS=[],IBY={},ORG=[],ITEMS=[],WB=[0,0,1,1];
function F2W(f,x,y){return [f.x+f.s*x,f.y+f.s*y]}
function ptsW(f,P){var o=new Array(P.length);for(var i=0;i<P.length;i+=2){o[i]=f.x+f.s*P[i];o[i+1]=f.y+f.s*P[i+1]}return o}
function seg2poly(T,s0,s1,cap0,cap1){ /* fragment rury między długościami s0..s1 jako wielokąt (ciało wycinka) */
  var n=T.n,st=T.st,i0=clamp(Math.floor(s0/st),0,n-1),i1=clamp(Math.ceil(s1/st),0,n-1),o=[],i;
  for(i=i0;i<=i1;i++)o.push(T.X[i]-T.TY[i]*T.R[i],T.Y[i]+T.TX[i]*T.R[i]);
  if(cap1){var c=T.cap(n-1,1);for(i=0;i<c.length;i++)o.push(c[i])}
  for(i=i1;i>=i0;i--)o.push(T.X[i]+T.TY[i]*T.R[i],T.Y[i]-T.TX[i]*T.R[i]);
  if(cap0){var c0=T.cap(0,-1);for(i=0;i<c0.length;i++)o.push(c0[i])}
  return o}
function polyPath(o){var P=new Path2D();P.moveTo(o[0],o[1]);for(var k=2;k<o.length;k+=2)P.lineTo(o[k],o[k+1]);P.closePath();return P}

function buildWorld(){
  var k,f;
  for(k in MTL.F){f=MTL.F[k];f.id=k;f.x=f.x||0;f.y=f.y||0;f.s=f.s||1;FR[k]=f;FRL.push(f);if(f.w){var x0=f.x0||0,y0=f.y0||0;f.bb=[f.x+x0*f.s,f.y+y0*f.s,f.x+(x0+f.w)*f.s,f.y+(y0+f.h)*f.s]}}
  /* kółka odsyłające do tablic: [ramka,x,y,r] lub [x,y,r] (ramka ciała) */
  FRL.forEach(function(f){var q=f.ring;if(!q)return;var g=typeof q[0]==='string'?FR[q[0]]:FR.body,a=typeof q[0]==='string'?q.slice(1):q,c=F2W(g,a[0],a[1]);f.rw=[c[0],c[1],a[2]*g.s];f.rg=g});
  /* naczynia w kolejności drzewa (rodzic przed dzieckiem) */
  ALL.forEach(function(n){var sp=MTL.V[n.id];if(!sp||!n.art)return;if(typeof sp[0]==='string')sp=[sp];var seenF={};
    sp.forEach(function(a,ix){var f=FR[a[0]];if(!f)throw new Error('mapa: brak ramki '+a[0]+' dla '+n.id);
      /* podpis: wystąpienie główne, pierwsze wystąpienie w każdej tablicy albo jawne lab */
      var o=a[5]||{},first=!seenF[f.id];seenF[f.id]=1;var inst={n:n,f:f,ix:ix,og:a[1],cl:ptsW(f,a[2]),r0:a[3]*f.s,r1:a[4]*f.s,o:o,kids:[],cont:null,par:null,z:o.z||0,lab:!o.nolab&&(!ix||!!o.lab||(f.plate&&first))};
      (IBY[n.id]=IBY[n.id]||[]).push(inst);INS.push(inst)})});
  /* rodzice, łańcuchy przedłużeń */
  INS.forEach(function(I){var o=I.og;if(o==null)return;var p=I.n.rp,pi=0,s=String(o),m=s.match(/@(\d+)$/);if(m){pi=+m[1];s=s.replace(/@\d+$/,'')}
    var cand=(IBY[p&&p.id]||[]).filter(function(q){return q.f===I.f});if(!cand.length)throw new Error('mapa: rodzic '+(p&&p.id)+' nie ma wystąpienia w ramce '+I.f.id+' ('+I.n.id+')');
    var P=cand[Math.min(pi,cand.length-1)];I.par=P;
    if(s==='c'){if(P.cont)throw new Error('mapa: dwa przedłużenia '+P.n.id);P.cont=I;I.isC=1}else{I.t=+s;P.kids.push(I)}});
  /* geometria: głowy łańcuchów i pojedyncze rury; wystąpienia w kolejności drzewa */
  INS.forEach(function(I){if(I.isC)return;var ch=[I];while(ch[ch.length-1].cont)ch.push(ch[ch.length-1].cont);I.chain=ch;
    ch.forEach(function(q,j){q.head=I;q.ci=j})});
  INS.forEach(function(I){if(I.head!==I)return;
    var ch=I.chain,start=null,fs=0;
    if(I.par&&!I.isC){var T=I.par.head.T,s=I.par.s0+(I.par.s1-I.par.s0)*clamp(I.t,0,1),i=Math.min(T.n-1,Math.round(s/T.st));start=[T.X[i],T.Y[i]];fs=T.R[i]}
    var pts=start?start.slice():[],bnd=[],rr=[];
    ch.forEach(function(q){for(var j=0;j<q.cl.length;j++)pts.push(q.cl[j]);bnd.push(pts.length/2-1);rr.push([q.r0,q.r1])});
    var rm=Math.max(.25,Math.min(I.r0,ch[ch.length-1].r1)),st=clamp(rm*.3,.3,1.8),c=resample(cr(pts,false,st*.8),st,false),n=c.length>>1;
    /* długości łuku w miejscach styku członów łańcucha */
    var S=[0],j,acc=0;for(j=1;j<n;j++){acc+=Math.hypot(c[2*j]-c[2*j-2],c[2*j+1]-c[2*j-1]);S.push(acc)}
    var sb=[0],cur=0;for(j=0;j<bnd.length;j++){var bx=pts[2*bnd[j]],by=pts[2*bnd[j]+1],best=1e18,bi=cur;
      for(var q=cur;q<n;q++){var d=(c[2*q]-bx)*(c[2*q]-bx)+(c[2*q+1]-by)*(c[2*q+1]-by);if(d<best){best=d;bi=q}else if(d>best*4&&best<st*st*4)break}
      cur=bi;sb.push(S[bi])}
    sb[sb.length-1]=S[n-1];
    ch.forEach(function(q,j){q.s0=sb[j];q.s1=sb[j+1]});
    I.cpts=c;I.S=S;I.fs=fs;I.rr=rr;I.sb=sb;I.T=mkTube(I,ch.length)});
  /* narządy */
  (MTL.O||[]).forEach(function(a,ix){var f=FR[a[0]],kind=a[1],it;
    if(kind.charAt(0)==='T'){var o=a[5]||{},cl=ptsW(f,a[2]);it={org:1,f:f,kind:kind.slice(2),o:o,z:o.z!=null?o.z:-5,T:new Tube(cl,a[3]*f.s,a[4]*f.s,{e0:o.e0||'round',e1:o.e1||'round',b0:o.b0,b1:o.b1}),tube:1,ix:ix}}
    else{var o2=a[3]||{},pg=resample(cr(ptsW(f,a[2]),true,1.2*f.s),Math.max(.6,(o2.st||1.4)*f.s),true),sty=OST[kind]||OST.organ;
      var oo={};for(var q in sty)oo[q]=sty[q];for(q in o2)oo[q]=o2[q];if(oo.D)oo.D*=f.s;else oo.D=Math.max(6,Math.sqrt(Math.abs(area(pg)))*.33);
      if(oo.grooves)oo.grooves=oo.grooves.map(function(G){return [ptsW(f,G[0]),G[1]*f.s,G[2]*f.s]});
      if(oo.amp0==null)oo.amp0=oo.D*.5;
      it={org:1,f:f,kind:kind,o:oo,z:oo.z!=null?oo.z:-5,B:new Blob(pg,oo),ix:ix}}
    it.bb=(it.T||it.B).bb;it.sys=a.sys||'a';ORG.push(it)});
  /* kolejność malowania: ramka, z, głębokość (dzieci pod rodzicami); żyły o pół stopnia z pod tętnicami (żyła z:k leży pod tętnicą z:k,
     nad tętnicą z:k-1 – jawne z w opcjach żyły przesuwa ją ponad tętnice) */
  INS.forEach(function(I){if(I.head===I)ITEMS.push(I)});ORG.forEach(function(o){ITEMS.push(o)});
  ITEMS.forEach(function(it,i){it.ord=i;it.zz=it.org?it.z:(it.z||0)-(it.n.sys==='v'?.5:0)-it.n.dep*.001});xh('items',ITEMS);
  ITEMS.sort(function(a,b){return (a.f.ord||0)-(b.f.ord||0)||a.zz-b.zz||a.ord-b.ord});ITEMS.forEach(function(it,i){it.pi=i});
  /* poziom szczegółów: od jakiego przybliżenia naczynie się pokazuje */
  VES.forEach(function(n){var L=IBY[n.id];if(!L)return;var I=L[0],rw=(I.r0+I.r1)/2,k0=I.o.k!=null?I.o.k:n.w>=2?0:n.w===1?Math.min(.3,1.1/rw):clamp(1.15/rw,.12,9);
    if(I.f.kv)k0=Math.min(k0,I.f.kv*(I.o.kf||1));var p=n.rp;if(p&&p.kin!=null)k0=Math.max(k0,p.kin*(I.f!==(IBY[p.id]||[{}])[0].f?0:1));n.kin=k0});
  /* granice świata */
  var b=[1e9,1e9,-1e9,-1e9];function grow(q){b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[2]);b[3]=Math.max(b[3],q[3])}
  ITEMS.forEach(function(it){grow(it.head?it.T.bb:it.bb)});FRL.forEach(function(f){if(f.bb)grow(f.bb)});WB=b;
  FRL.forEach(function(f){if(!f.bb){var q=[1e9,1e9,-1e9,-1e9];ITEMS.forEach(function(it){if(it.f!==f)return;var c=it.head?it.T.bb:it.bb;q[0]=Math.min(q[0],c[0]);q[1]=Math.min(q[1],c[1]);q[2]=Math.max(q[2],c[2]);q[3]=Math.max(q[3],c[3])});f.bb=q}})}
function area(pg){var a=0,n=pg.length>>1;for(var k=0;k<n;k++){var j=(k+1)%n;a+=pg[2*k]*pg[2*j+1]-pg[2*j]*pg[2*k+1]}return a/2}
/* rura łańcucha z m pierwszymi członami (gdy dalsze ukryte) */
/* pogrubienie cienkich naczyń przy małym przybliżeniu (stała grubość na ekranie, jak u rytownika) */
var INF=2.0;function rInf(r,kz){var e=kz?INF/kz:0;return Math.sqrt(r*r+e*e)}
function infKey(kz){return kz&&kz<3?Math.round(Math.log(kz)/Math.LN2*2):99}
/* geometria zależna od poziomu (rury z pogrubieniem I.TT, ciała i obrysy wystąpień I.BP) z pieczątką ostatniego użycia (u = numer klatki
   pracy CG); gdy wpisów jest dużo, nieużywane od ~60 klatek pracy są usuwane (geoSweep, koniec klatki) – sterta JS nie rośnie z każdym
   odwiedzonym poziomem i zmianą widoczności. Rura bazowa (I.T: pełny łańcuch bez pogrubienia, siatka trafień) nie jest usuwana. */
var CG=0,GEON=0,GEOMAX=1500,GEOLIM=1500;
function geoSweep(){if(GEON<=GEOLIM)return;var lim=CG-60,n=0;INS.forEach(function(I){var k,e;
    if(I.TT)for(k in I.TT){e=I.TT[k];if(e===I.T)continue;if(!(e.u>=lim))delete I.TT[k];else n++}
    if(I.BP)for(k in I.BP){e=I.BP[k];if(!(e.u>=lim))delete I.BP[k];else n++}});GEON=n;GEOLIM=Math.max(GEOMAX,n+600)}
function mkTube(I,m,kz){var ik=infKey(kz),key='m'+m+'|'+ik;I.TT=I.TT||{};var T0=I.TT[key];if(T0){T0.u=CG;return T0}var e=ik===99?0:INF/Math.pow(2,ik/2);
  var ch=I.chain,last=ch[m-1],n=I.S.length,send=I.sb[m],c=I.cpts,j,st=clamp(Math.max(.25,Math.min(I.r0,last.r1))*.3,.3,1.8);
  var cut=[];for(j=0;j<n;j++){if(I.S[j]>send+1e-6)break;cut.push(c[2*j],c[2*j+1])}
  var sb=I.sb,rr=I.rr,lo=last.o;
  var T=new Tube(cut,I.r0,last.r1,{raw:1,st:st,fl:I.par&&!I.isC?(I.o.fl||1.35):0,fs:I.fs,e0:I.o.e0||(I.par?'open':'round'),e1:(m<ch.length?'open':(lo.e||'round')),b0:I.o.b0,b1:lo.b1,
    rf:function(f){var s=f*send,j=0;while(j<m-1&&s>sb[j+1])j++;var a=sb[j],b=sb[j+1],t=b>a?(s-a)/(b-a):0,r=rr[j][0]+(rr[j][1]-rr[j][0])*clamp(t,0,1);return e?Math.sqrt(r*r+e*e):r}});
  T.u=CG;I.TT[key]=T;GEON++;return T}

/* ---------- stan widoczności ---------- */
var ST={x:{},mode:'auto',sel:null,lab:'n',quiz:0,sys:'a'},VER=1,VC={},SELSET={};
/* tryb układów: 'a' tętnice (żyły wyciszone), 'v' żyły (tętnice wyciszone), 'all' oba; wyciszony układ to blady cień: bez podpisów i trafień */
function act(n){return ST.sys==='all'||sysOf(n)===ST.sys}
/* wynik: litery wyciszonych układów sklejone w napis ('v', 'a', 'vo'…) albo null – test: mu.indexOf(sys)>=0 */
function muted(){var s=RSYS||ST.sys;if(s==='all')return null;var m='';for(var i=0;i<SYSL.length;i++)if(SYSL[i]!==s)m+=SYSL[i];return m||null}
function bump(){VER++;VC={};V.relab=1;if(typeof HL==='object')HL.dirty=1}
/* zmiana stanu (np. wyboru), która zwykle nie zmienia, co jest narysowane: kafle przemalowane tylko, gdy zmieni się zbiór widocznych
   naczyń na którymś z używanych poziomów (inaczej wybór nie przemalowuje całej ryciny) */
function visChange(fn){var kz=usedKz();
  function sig(){var o='';kz.forEach(function(k){for(var i=0;i<VES.length;i++)o+=shown(VES[i],k)?1:0});return o}
  var a=sig();fn();VC={};if(sig()!==a)bump();else{V.relab=1;HL.dirty=1}}
function selSet(){SELSET={};var n=ST.sel&&BY[ST.sel];if(!n)return;pathOf(n).forEach(function(q){SELSET[q.id]=1});kids(n).forEach(function(c){SELSET[c.id]=2})}
function shown(n,kz){var C=VC[kz]||(VC[kz]={});if(C[n.id]!=null)return C[n.id];var r=shown0(n,kz);C[n.id]=r;return r}
function shown0(n,kz){if(!n.art)return true;if(!IBY[n.id])return false;var p=n.rp;if(p&&p.art&&!shown(p,kz))return false;
  if(ST.mode==='all'||SELSET[n.id])return true;
  if(p&&ST.x[p.id]===1)return true;if(p&&ST.x[p.id]===0)return false;
  if(ST.mode==='trunks')return n.w>=1||!p||!p.art;
  return kz>=n.kin}
/* ile członów łańcucha widać */
function chainM(I,kz){var m=0;while(m<I.chain.length&&shown(I.chain[m].n,kz))m++;return m}

/* ---------- trafienia: siatka odcinków osi ---------- */
var HG=null,HC=48;
function buildHit(){HG={};INS.forEach(function(I){var T=I.head.T0||I.head.T,st=T.st,i0=Math.floor(I.s0/st),i1=Math.min(T.n-1,Math.ceil(I.s1/st)),step=Math.max(1,Math.round(3/st));
  /* początek gałęzi schowany w pniu rodzica nie przechwytuje stuknięć */
  if(I.head===I&&I.par&&!I.isC&&I.fs)i0=Math.max(i0,Math.ceil(I.fs*.95/st));
  for(var i=i0;i<i1;i+=step){var j=Math.min(i1,i+step),x0=T.X[i],y0=T.Y[i],x1=T.X[j],y1=T.Y[j],r=Math.max(T.R[i],T.R[j]);
    var a=Math.floor((Math.min(x0,x1)-r)/HC),b=Math.floor((Math.max(x0,x1)+r)/HC),c=Math.floor((Math.min(y0,y1)-r)/HC),d=Math.floor((Math.max(y0,y1)+r)/HC);
    for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var key=gx+','+gy;(HG[key]||(HG[key]=[])).push([I,x0,y0,x1,y1,r,i])}}})}
/* najbliższe widoczne naczynie w promieniu tol (px ekranu) od punktu świata; mniejsze naczynia wygrywają przy remisie */
function hitAt(wx,wy,k,kz,tol){if(!HG)buildHit();var R=tol/k,best=null,bd=1e9,seen={};
  var a=Math.floor((wx-R)/HC),b=Math.floor((wx+R)/HC),c=Math.floor((wy-R)/HC),d=Math.floor((wy+R)/HC);
  for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var L=HG[gx+','+gy];if(!L)continue;
    for(var q=0;q<L.length;q++){var e=L[q],I=e[0];if(!act(I.n)||!shown(I.n,kz))continue;if(I.head.chain&&I.ci>=chainM(I.head,kz))continue;
      var dx=e[3]-e[1],dy=e[4]-e[2],l2=dx*dx+dy*dy,t=l2?clamp(((wx-e[1])*dx+(wy-e[2])*dy)/l2,0,1):0,px=e[1]+dx*t-wx,py=e[2]+dy*t-wy,
        dist=Math.sqrt(px*px+py*py)-Math.max(e[5],.5/k),sc=Math.max(0,dist)*k+(dist<0?-Math.min(8,4/(e[5]*k+.5)):0)+(e[5]*k)*.04;
      if(dist*k<tol&&sc<bd){bd=sc;best=I}}}
  return best}
/* punkt na osi wystąpienia: f – ułamek jego własnego odcinka */
function instAt(I,f){var T=I.head.T,s=I.s0+(I.s1-I.s0)*clamp(f,0,1),i=Math.min(T.n-1,Math.max(0,Math.round(s/T.st)));return {x:T.X[i],y:T.Y[i],tx:T.TX[i],ty:T.TY[i],r:T.R[i],i:i}}
function instBody(I,kz){var H=I.head,m=chainM(H,kz),key='b'+m+'|'+infKey(kz);I.BP=I.BP||{};var E=I.BP[key];if(E){E.u=CG;return E}var T=mkTube(H,Math.max(1,m),kz),last=I.ci===m-1;
  var pg=seg2poly(T,I.s0,Math.min(I.s1,T.len),!H.par&&I.ci===0&&T.e0!=='open',last&&T.e1!=='open');I.BP[key]={pg:pg,P:polyPath(pg),bb:bbOf(pg,1),u:CG};GEON++;return I.BP[key]}


/* ---------- kolory (ze zmiennych strony; mieszane w JS, bo canvas nie zna color-mix) ---------- */
var C={},PROBE=null;
function rgb(css,el){if(!PROBE){PROBE=document.createElement('i');PROBE.style.display='none'}(el||document.body).appendChild(PROBE);PROBE.style.color='';PROBE.style.color=css;
  var s=getComputedStyle(PROBE).color,m;PROBE.remove();
  if((m=s.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)/)))return [+m[1],+m[2],+m[3]];
  if((m=s.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/)))return [m[1]*255,m[2]*255,m[3]*255];return [128,128,128]}
function mixc(a,b,t){return [a[0]*t+b[0]*(1-t),a[1]*t+b[1]*(1-t),a[2]*t+b[2]*(1-t)]}
function cs(c,al){return al==null?'rgb('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+')':'rgba('+Math.round(c[0])+','+Math.round(c[1])+','+Math.round(c[2])+','+al+')'}
/* tylko jasna kolorystyka (strona nie ma trybu ciemnego); żyły: atrament niebiesko-fioletowy (--mt-ven, --mt-ven-deep) do różowych tętnic */
function colors(el){var g=function(v,d){var s=getComputedStyle(el).getPropertyValue(v).trim();return rgb(s||d,el)};
  var paper=g('--paper','#f4efe5'),surf=g('--surface','#fffcf6'),tis=g('--tis','#b5443a'),deep=g('--tis-deep','#8e2f26'),
    ink=g('--ink','#2a2420'),ink3=g('--ink3','#766a5f'),eng=mixc(deep,[42,36,32],.46),ven=g('--mt-ven','#5b5fa8'),vdeep=g('--mt-ven-deep','#363a7c');
  C={paper:paper,surf:surf,tis:tis,deep:deep,ink:ink,eng:eng,ven:ven,vdeep:vdeep,
    ART:mixc(tis,surf,.30),ART2:mixc(tis,surf,.46),MUS:mixc(tis,surf,.11),MUS2:mixc(tis,surf,.19),
    VZ:mixc(ven,surf,.30),VZ2:mixc(ven,surf,.46),
    VEN:mixc(ink3,surf,.15),VEN2:mixc(ink3,surf,.34),URE:mixc([232,214,178],surf,.2),FAT:mixc([217,164,65],surf,.22),BONE:mixc([214,196,160],surf,.30),
    SKIN:mixc([226,204,176],paper,.30),LIV:mixc(mixc(tis,[120,60,40],.55),surf,.24),SPL:mixc(mixc(tis,[110,60,90],.5),surf,.24),
    GUT:mixc(mixc(tis,[230,200,170],.25),surf,.2),BRN:mixc([222,196,182],surf,.5),LUNG:mixc(tis,surf,.06),HOLE:mixc([150,128,100],surf,.42),PLATE:mixc(surf,paper,.7)};
  C.s={};for(var k in C)if(C[k]&&C[k].length===3)C.s[k]=cs(C[k]);
  /* palety układów: wypełnienie rury, przekrój, atrament; cień (wyciszony układ): wypełnienie o włos od papieru i bardzo jasny obrys */
  function pal(base,dp,f1,f2){return {fill:cs(f1),fill2:cs(f2),ink:cs(dp),cut:cs(mixc(dp,f1,.55)),base:base,deep:dp,
    gf:cs(mixc(base,mixc(surf,paper,.5),.07)),gl:cs(dp,.2)}}
  C.pa={a:pal(tis,deep,C.ART,C.ART2),v:pal(ven,vdeep,C.VZ,C.VZ2)};xh('colors',el,g,pal)}
function PAL(n){return C.pa[n&&C.pa[n.sys]?n.sys:'a']}

/* style narządów (fill: klucz koloru; hatch: warstwy kreskowania – sp w jedn. gfx2, ampK: wygięcie jako ułamek głębokości kopuły) */
var OST={
  skin:{fill:'SKIN',a:1,base:-.08,gain:.8,ao:.55,hatch:[{ang:-38,sp:3.2,ampK:.0,lo:.44,lo2:.38,wmax:.6,op:.3}],sw:[.35,.75],cop:.55,sh:0,gl:.35},
  bone:{fill:'BONE',a:.8,base:.0,gain:1.1,ao:.3,kh:.9,hatch:[{ang:-32,sp:2.6,ampK:.35,lo:.2,lo2:.14,wmax:1.0,op:.72}],sw:[.45,1.05],cop:.9,sh:0,gl:.5},
  boneb:{fill:'BONE',a:1,base:.02,gain:1.1,ao:.3,hatch:[{ang:-32,sp:2.73,ampK:.4,lo:.28,lo2:.22,wmax:1.2,op:.8}],sw:[.55,1.2],sh:.5},
  organ:{fill:'MUS',base:.05,gain:1.15,ao:.25,hatch:[{ang:-36,sp:2.54,ampK:.5,lo:.25,lo2:.19,wmax:1.4,op:.88},{ang:24,sp:3.22,ampK:.5,lo:.58,wmax:.9,only:.58,op:.6}],sw:[.6,1.45],sh:1},
  heart:{fill:'MUS2',base:.06,gain:1.2,ao:.25,hatch:[{ang:-40,sp:2.48,ampK:.55,lo:.24,lo2:.18,wmax:1.45,op:.9},{ang:20,sp:3.1,ampK:.55,lo:.6,wmax:.9,only:.6,op:.6}],sw:[.65,1.5],sh:1},
  kidney:{fill:'MUS2',base:.04,gain:1.2,ao:.22,hatch:[{ang:-30,sp:2.42,ampK:.55,lo:.24,lo2:.18,wmax:1.5,op:.9},{ang:35,sp:3.1,ampK:.5,lo:.6,wmax:.9,only:.6,op:.6}],sw:[.65,1.55],sh:1},
  liver:{fill:'LIV',base:.03,gain:1.1,ao:.25,hatch:[{ang:-30,sp:2.6,ampK:.45,lo:.27,lo2:.2,wmax:1.35,op:.85}],sw:[.6,1.4],sh:1},
  spleen:{fill:'SPL',base:.05,gain:1.15,ao:.25,hatch:[{ang:-34,sp:2.48,ampK:.5,lo:.26,lo2:.2,wmax:1.4,op:.88}],sw:[.6,1.45],sh:1},
  gut:{fill:'GUT',base:.02,gain:1.1,ao:.3,hatch:[{ang:-36,sp:2.67,ampK:.5,lo:.3,lo2:.23,wmax:1.25,op:.8}],sw:[.55,1.3],sh:1},
  fat:{fill:'FAT',base:.0,gain:1.0,ao:.25,hatch:[{ang:-30,sp:2.73,ampK:.4,lo:.32,lo2:.25,wmax:1.1,op:.7}],sw:[.5,1.15],sh:.6},
  muscle:{fill:'MUS',base:.03,gain:1.1,ao:.2,hatch:[{ang:-60,sp:2.36,ampK:.25,lo:.3,lo2:.22,wmax:1.2,op:.75}],sw:[.5,1.2],sh:.6},
  brain:{fill:'BRN',base:.0,gain:1.05,ao:.3,hatch:[{ang:-34,sp:2.75,ampK:.4,lo:.32,lo2:.25,wmax:1.15,op:.78}],sw:[.55,1.2],sh:.4,gl:.6},
  lung:{fill:'LUNG',ph:1,a:.9,base:0,gain:.8,ao:.3,hatch:[{ang:-40,sp:3.35,ampK:.2,lo:.5,lo2:.44,wmax:.7,op:.35}],sw:[.4,.8],sh:0},
  hole:{fill:'HOLE',inv:1,base:.22,gain:1.1,ao:0,hatch:[{ang:-32,sp:2.11,ampK:0,lo:.3,wmax:1.0,op:.78}],sw:[.5,1.0],sh:0},
  ph:{fill:null,ph:1,a:.55,base:0,gain:.8,ao:.3,hatch:[],sw:[.4,.8],sh:0}};
var VST={ven:{fill:'VEN',ink:'eng',w:[.5,1.1],P:{base:.08,gain:1.05,lo:.3,wmax:1.0},op:.75},ure:{fill:'URE',ink:'eng',w:[.5,1.1],P:{base:.08,gain:1.05,lo:.3,wmax:1.0},op:.75},
  gut:{fill:'GUT',ink:'eng',w:[.55,1.3],P:{base:.06,gain:1.1,lo:.28,wmax:1.2},op:.8},fat:{fill:'FAT',ink:'eng',w:[.5,1.1],P:{base:.06,gain:1.0,lo:.3,wmax:1.0},op:.7},
  bone:{fill:'BONE',ink:'eng',w:[.5,1.05],P:{base:.04,gain:1.0,lo:.3,wmax:1.0},op:.6,a:.8},nerve:{fill:'FAT',ink:'eng',w:[.4,.9],P:{base:.1,gain:1,lo:.34,wmax:.8},op:.6},
  mus:{fill:'MUS',ink:'eng',w:[.5,1.2],P:{base:.05,gain:1.1,lo:.28,wmax:1.2},op:.75}};

/* ---------- rysowanie jednego elementu w kaflu (ctx w jednostkach świata; kk = px na jednostkę) ---------- */
/* wzór cienia: osobny dla każdej gęstości rastra (okna, podkład, podgląd w karcie) – kilka wpisów */
var SHPC={};
function shadowPat(ctx,kk,dpr){var key=C.s.eng+'|'+dpr.toFixed(3),P=SHPC[key];if(!P){var c=document.createElement('canvas'),s=Math.max(2,Math.round(4*dpr));c.width=c.height=s;var x=c.getContext('2d');
    x.strokeStyle=C.s.eng;x.globalAlpha=.55;x.lineWidth=.75*dpr;x.beginPath();for(var i=-s;i<=2*s;i+=s){x.moveTo(i,s);x.lineTo(i+s,0)}x.stroke();
    P=SHPC[key]={p:ctx.createPattern(c,'repeat'),s:s}}
  var q=4/(P.s*kk);if(P.p.setTransform)P.p.setTransform(new DOMMatrix([q,0,0,q,0,0]));return P.p}
function tubeClass(rpx){return rpx>=8?{sp:clamp(1.6+.06*rpx,2.2,3.0),P:{base:.08,gain:1.2,lo:.2,wmax:1.45},w:[1.0,2.1],lg:rpx>=11}:
  rpx>=4?{sp:2.1,P:{base:.12,gain:1.15,lo:.23,wmax:1.2},w:[.9,1.8]}:
  rpx>=2.2?{sp:2.0,P:{base:.15,gain:1.1,lo:.27,wmax:.95},w:[.8,1.5]}:{sp:0,w:[.7,1.2]}}
function drawShadow(ctx,P,dx,dy,kk,dpr,al){ctx.save();ctx.translate(dx,dy);ctx.globalAlpha*=al;ctx.fillStyle=shadowPat(ctx,kk,dpr);ctx.fill(P);ctx.restore()}
function drawTubeItem(ctx,I,kk,dpr,clip){var m=chainM(I,kk);if(!m)return;var T=mkTube(I,m,kk),o=I.o,rpx=T.rmax*kk,cl=tubeClass(T.rm*kk),K=PAL(I.n),ink=K.ink;
  if(o.back){ctx.save();ctx.globalAlpha*=.5;ctx.fillStyle=K.fill;ctx.fill(T.body);ctx.restore();ctx.save();ctx.setLineDash([3/kk,2.2/kk]);ctx.lineWidth=.85/kk;ctx.strokeStyle=ink;ctx.globalAlpha*=.8;ctx.stroke(T.body);ctx.restore();return}
  if(T.rm*kk<.95){ /* bardzo cienkie: kreska */
    var P=new Path2D();P.moveTo(T.X[0],T.Y[0]);for(var i=1;i<T.n;i++)P.lineTo(T.X[i],T.Y[i]);
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.lineWidth=Math.max(1.25,T.rm*kk*2+.5)/kk;ctx.stroke(P);
    ctx.strokeStyle=K.fill;ctx.lineWidth=Math.max(.3,T.rm*kk*2-.9)/kk;if(T.rm*kk>.6)ctx.stroke(P);ctx.restore();return}
  if(rpx>=2&&!o.nosh){var d=(T.rm*.55+1.2/kk*2)*(o.sh!=null?o.sh:1);drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kk,dpr,.9)}
  ctx.fillStyle=K.fill;ctx.fill(T.body);
  if(cl.sp){var R=new Runs(),cc=[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax];T.rings(R,cl.sp*ES/kk,2.1*ES/kk,cc,cl.P);if(cl.lg)T.longs(R,cc,cl.P);
    ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,ink,1,kk);ctx.restore()}
  else{var s=T.streak();ctx.save();ctx.clip(T.body);ctx.globalAlpha*=.42;ctx.fillStyle=ink;ctx.fill(s.sh);ctx.restore()}
  strokeRuns(ctx,T.contour(cl.w[0],cl.w[1]),ink,1,kk);
  if(T.e1==='cut')drawCut(ctx,T,kk,cl,K);
  /* styki z gałęziami: kontur pnia przerwany tam, gdzie wychodzi gałąź */
  I.chain.forEach(function(M,j){if(j>=m)return;M.kids.forEach(function(K){if(K.o.back||!shown(K.n,kk))return;var KT=mkTube(K,Math.max(1,chainM(K,kk)),kk);if(KT.rm*kk<.95)return;
    var p=instAt(M,K.t),rad=p.r+KT.R[Math.min(KT.n-1,Math.round((p.r+KT.R[0]*1.6)/KT.st))]*1.8+2/kk;if(!bbHit([p.x-rad,p.y-rad,p.x+rad,p.y+rad],clip))return;
    var kc=tubeClass(KT.rm*kk);
    ctx.save();var Q=new Path2D();Q.arc(p.x,p.y,rad,0,7);ctx.clip(Q);ctx.clip(KT.body);ctx.strokeStyle=K.fill;ctx.lineWidth=(cl.w[1]*EW+1.6)/kk;ctx.stroke(T.body);ctx.restore();
    ctx.save();var Z=new Path2D();Z.arc(p.x,p.y,rad,0,7);ctx.clip(Z);var O=new Path2D();O.rect(clip[0]-50,clip[1]-50,clip[2]-clip[0]+100,clip[3]-clip[1]+100);O.addPath(T.body);ctx.clip(O,'evenodd');
    strokeRuns(ctx,KT.contour(kc.w[0],kc.w[1]),ink,1,kk);ctx.restore()})})}
function drawCut(ctx,T,kk,cl,K){var i=T.n-1,x=T.X[i],y=T.Y[i],tx=T.TX[i],ty=T.TY[i],r=T.R[i],b=T.bend(i);if(b>=0)return;var q=Math.abs(b),a=Math.atan2(ty,tx);
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.beginPath();ctx.ellipse(0,0,r*q,r,0,0,7);ctx.fillStyle=K.fill2;ctx.fill();ctx.lineWidth=cl.w[0]*EW/kk;ctx.strokeStyle=K.ink;ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,0,r*q*.66,r*.74,0,0,7);ctx.fillStyle=K.cut;ctx.fill();ctx.lineWidth=.7*EW/kk;ctx.stroke();ctx.restore()}
function drawOrgan(ctx,it,kk,dpr,clip,seed){var o=it.o,a0=ctx.globalAlpha;ctx.globalAlpha=a0*(o.a!=null?o.a:1);
  if(it.tube){var st=VST[it.kind]||VST.ven,T=it.T,cl=tubeClass(T.rm*kk);ctx.fillStyle=C.s[st.fill];if(o.a!=null)ctx.globalAlpha=a0*o.a;
    if(st.a)ctx.globalAlpha*=st.a;if(T.rm*kk>=2&&o.sh!==0){var d=T.rm*.5+2/kk;drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kk,dpr,.7)}ctx.fill(T.body);
    if(T.rm*kk>=2.2){var R=new Runs();T.rings(R,(cl.sp||3.4)*ES/kk,2.1*ES/kk,[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax],st.P);ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,C.s.eng,st.op,kk);ctx.restore()}
    strokeRuns(ctx,T.contour(st.w[0],st.w[1]),C.s.eng,.95,kk);ctx.globalAlpha=a0;return}
  var B=it.B;
  if(o.sh&&!o.ph){var d2=(o.D*.12+2/kk)*o.sh;drawShadow(ctx,B.body,SHD[0]*d2,SHD[1]*d2,kk,dpr,.8)}
  if(o.fill){ctx.fillStyle=C.s[o.fill]||o.fill;ctx.fill(B.body)}
  if(o.hatch&&o.hatch.length&&(!o.kh||kk>=o.kh)){var cc=[clip[0],clip[1],clip[2],clip[3]];ctx.save();ctx.clip(B.body);
    o.hatch.forEach(function(H,j){var R=new Runs(),H2={};for(var q in H)H2[q]=H[q];H2.amp=(H.ampK!=null?H.ampK:.45)*o.D*(H.ampS||1);B.hatchInto(R,H2,kk,cc,seed*7+j);strokeRuns(ctx,R,C.s.eng,H.op||1,kk)});ctx.restore()}
  if(o.grooves&&o.gl&&kk*o.D>5){ctx.save();ctx.clip(B.body);ctx.strokeStyle=C.s.eng;ctx.globalAlpha*=o.gl;ctx.lineCap='round';ctx.lineWidth=.8*EW/kk;
    (it.GP||(it.GP=o.grooves.map(function(G){var p=cr(G[0],false,.6),P=new Path2D();P.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)P.lineTo(p[i],p[i+1]);return P}))).forEach(function(P){ctx.stroke(P)});ctx.restore()}
  if(o.ph){ctx.save();ctx.setLineDash([1.2/kk,2.6/kk]);ctx.lineWidth=.9/kk;ctx.strokeStyle=C.s.eng;ctx.globalAlpha*=.7;ctx.stroke(B.body);ctx.restore()}
  else strokeRuns(ctx,B.contour(o.sw[0],o.sw[1]),C.s.eng,o.cop||.95,kk);
  ctx.globalAlpha=a0}
function drawGhosts(ctx,kk,clip){var mu=muted();INS.forEach(function(I){var g=I.o.gh;if(!g||mu&&mu.indexOf(I.n.sys)>=0||!shown(I.n,kk))return;var K=PAL(I.n);var H=I.head;if(I.ci>=chainM(H,kk))return;var T=H.T,
    s0=I.s0+(I.s1-I.s0)*g[0],s1=I.s0+(I.s1-I.s0)*g[1],pg=seg2poly(T,s0,s1,false,false),bb=bbOf(pg,2);if(!bbHit(bb,clip))return;
    var n=pg.length>>2,L=new Path2D(),Rr=new Path2D(),i;L.moveTo(pg[0],pg[1]);for(i=1;i<n;i++)L.lineTo(pg[2*i],pg[2*i+1]);Rr.moveTo(pg[2*n],pg[2*n+1]);for(i=n+1;i<2*n;i++)Rr.lineTo(pg[2*i],pg[2*i+1]);
    ctx.save();if(I.f.plate){var b=I.f.bb,g=5/kk;ctx.beginPath();ctx.rect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.clip()}ctx.globalAlpha*=.34;ctx.fillStyle=K.fill;ctx.fill(polyPath(pg));ctx.globalAlpha=1;ctx.setLineDash([3.2/kk,2.4/kk]);ctx.lineWidth=.95/kk;ctx.strokeStyle=K.ink;ctx.globalAlpha=.85;ctx.stroke(L);ctx.stroke(Rr);ctx.restore()})}
function drawPlate(ctx,f,kk){var b=f.bb;ctx.save();ctx.fillStyle=C.s.PLATE;ctx.shadowColor='rgba(60,40,30,.10)';ctx.shadowBlur=18*kk;ctx.shadowOffsetY=4*kk;
  ctx.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);ctx.restore();ctx.save();ctx.strokeStyle=C.s.eng;ctx.globalAlpha=.55;ctx.lineWidth=1.3/kk;ctx.strokeRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);
  var g=5/kk;ctx.lineWidth=.6/kk;ctx.strokeRect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.restore()}
function drawRings(ctx,kk,clip){FRL.forEach(function(f){if(!f.rw||xh('ring',f)===false)return;var c=f.rw,r=f.rw[2];if(!bbHit([c[0]-r-4,c[1]-r-4,c[0]+r+4,c[1]+r+4],clip)&&!bbHit(f.bb,clip)&&!f.lead)return;
  ctx.save();ctx.strokeStyle=C.s.eng;ctx.globalAlpha=.62;ctx.lineWidth=1.1/kk;ctx.beginPath();ctx.arc(c[0],c[1],r,0,7);ctx.stroke();
  ctx.globalAlpha=.4;ctx.lineWidth=.5/kk;ctx.beginPath();ctx.arc(c[0],c[1],r+3.2/kk,0,7);ctx.stroke();
  /* odnośnik od pierścienia do tablicy */
  var b=f.bb,tx=clamp(c[0],b[0],b[2]),ty=clamp(c[1],b[1],b[3]);if(f.lead){tx=f.lead[0];ty=f.lead[1]}var dx=tx-c[0],dy=ty-c[1],L=Math.hypot(dx,dy);
  if(L>r*1.3&&(f.lead||(L<320&&!(f.rg&&f.rg.plate)))){ctx.globalAlpha=.42;ctx.setLineDash([4/kk,3/kk]);ctx.lineWidth=.75/kk;ctx.beginPath();ctx.moveTo(c[0]+dx/L*(r+3.2/kk),c[1]+dy/L*(r+3.2/kk));ctx.lineTo(tx,ty);ctx.stroke()}
  ctx.restore()})}

/* ---------- kafle ---------- */
var TS=256,NT=0,TMAX=72,DPR=1;
function lvOf(k){return Math.round(2*Math.log(k)/Math.LN2)}
function kzOf(z){return Math.pow(2,z/2)}
/* elementy ryciny w kolejności malowania. Wyciszony układ (cień) malowany w swoim miejscu kolejności (z, narządy), ale nigdy nad
   naczyniem układu czynnego: cień, który dotyka wcześniejszego naczynia czynnego, malowany jest tuż przed pierwszym takim naczyniem
   (plan stały – ten sam w każdym kaflu i przy każdym przybliżeniu). tz: podgląd w karcie (bez przycinania do tablic i bez kmax) */
var GPLAN={},GPB=null;
/* plan liczony przyrostowo (dl – termin w ms; 0 = do końca): w wolnej chwili po otwarciu mapy dla trybów jeszcze nieoglądanych (gpIdle),
   żeby pierwsze przełączenie trybu nie było długim zadaniem; potrzebny od razu – dokończany synchronicznie */
function gpStep(mu,dl){var B=GPB&&GPB.mu===mu?GPB:(GPB={mu:mu,i:0,G:{},plan:{}}),GC=16,G=B.G,plan=B.plan,M=2*INF/.35+1;
  function samp(it,f){if(it.samp)return it.samp(f);var T=it.T,st=T.st,step=Math.max(1,Math.round(2/st));for(var q=0;q<T.n;q+=step)f(T.X[q],T.Y[q],T.R[q]);f(T.X[T.n-1],T.Y[T.n-1],T.R[T.n-1])}
  for(;B.i<ITEMS.length;B.i++){if(dl&&!(B.i&7)&&performance.now()>dl)return false;var i=B.i,it=ITEMS[i];if(it.org)continue;
    if(mu.indexOf(it.n.sys)<0){samp(it,function(x,y,r){var k=Math.floor(x/GC)+','+Math.floor(y/GC);(G[k]||(G[k]=[])).push([i,x,y,r])});continue}
    var pos=i;samp(it,function(x,y,r){var R=r*1.15+M+30,a=Math.floor((x-R)/GC),b=Math.floor((x+R)/GC),c=Math.floor((y-R)/GC),d=Math.floor((y+R)/GC);
      for(var gx=a;gx<=b;gx++)for(var gy=c;gy<=d;gy++){var L=G[gx+','+gy];if(!L)continue;for(var q=0;q<L.length;q++){var e=L[q];if(e[0]>=pos)continue;
        var dd=Math.hypot(e[1]-x,e[2]-y);if(dd<(e[3]+r)*1.15+M)pos=e[0]}}});
    (plan[pos]||(plan[pos]=[])).push(it)}
  GPLAN[mu]=plan;GPB=null;return true}
function ghostPlan(mu){if(!GPLAN[mu])gpStep(mu,0);return GPLAN[mu]}
/* wolna chwila: plany cieni obu trybów z wyciszeniem i indeksy komórek (40_view.js: cellItems) – true, gdy jeszcze coś zostało */
function gpIdle(dl){if(!V.open)return false;var M=SYSL.length>1?SYSL.map(function(s){return SYSL.filter(function(q){return q!==s}).join('')}):[];M.push(null);
  for(var j=0;j<M.length;j++){var mu=M[j];
    if(mu&&!GPLAN[mu]){gpStep(mu,dl);return true}if(!CIX[mu||'-']){cixBuild(mu,mu?GPLAN[mu]:null);return true}}return false}
function paintItems(ctx,kz,dpr,clip,tz){var mu=muted(),GP=mu?ghostPlan(mu):null;for(var i=0;i<ITEMS.length;i++)paintItem(ctx,i,kz,dpr,clip,tz,mu,GP)}
function paintItem(ctx,i,kz,dpr,clip,tz,mu,GP){var it=ITEMS[i],bb=it.head?it.T.bb:it.bb,sp=tz?0:Math.max(30/kz,0);
  if(GP&&GP[i])ghosts(ctx,GP[i],kz,clip,tz);
  if(!bbHit(tz?bb:[bb[0]-2/kz,bb[1]-2/kz,bb[2]+sp,bb[3]+sp],clip))return;
  if(it.org){if(it.o.kmin&&kz<it.o.kmin)return;if(!tz&&it.o.kmax&&kz>it.o.kmax)return}
  else{if(mu&&mu.indexOf(it.n.sys)>=0)return;if(!shown(it.n,kz))return}
  var pf=!tz&&it.f.plate?it.f:null;if(pf)plateClip(ctx,pf,kz);
  if(it.draw)it.draw(ctx,kz,dpr,clip,tz);else if(it.org)drawOrgan(ctx,it,kz,dpr,clip,it.ix);else drawTubeItem(ctx,it,kz,dpr,clip);
  if(pf)ctx.restore()}
function plateClip(ctx,f,kz){var g=5/kz,b=f.bb;ctx.save();ctx.beginPath();ctx.rect(b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g);ctx.clip()}
function ghosts(ctx,L,kz,clip,tz){for(var i=0;i<L.length;i++){var it=L[i],bb=it.T?it.T.bb:it.bb;if(!bbHit([bb[0]-2/kz,bb[1]-2/kz,bb[2]+2/kz,bb[3]+2/kz],clip)||!shown(it.n,kz))continue;
  var pf=!tz&&it.f.plate?it.f:null;if(pf)plateClip(ctx,pf,kz);if(it.ghost)it.ghost(ctx,kz);else drawGhostTube(ctx,it,kz);if(pf)ctx.restore()}}
/* cień naczynia wyciszonego układu: bez cienia rzucanego, kreskowania i styków; jasny cienki obrys (bez krawędzi schowanych w pniu) */
function drawGhostTube(ctx,I,kk){var m=chainM(I,kk);if(!m)return;var T=mkTube(I,m,kk),K=PAL(I.n);ctx.save();
  if(T.rm*kk<.95){var P=new Path2D();P.moveTo(T.X[0],T.Y[0]);for(var i=1;i<T.n;i++)P.lineTo(T.X[i],T.Y[i]);ctx.lineCap='round';ctx.strokeStyle=K.gl;ctx.lineWidth=Math.max(.8,T.rm*kk*2)/kk;ctx.stroke(P)}
  else{var cl=tubeClass(T.rm*kk),R=T.contour(cl.w[0],cl.w[1]);ctx.fillStyle=K.gf;ctx.fill(T.body);ctx.strokeStyle=K.gl;ctx.lineWidth=.75/kk;for(var w in R.p)ctx.stroke(R.p[w])}
  ctx.restore()}


/* ---------- widok: STAŁA PULA PŁÓCIEN o koszcie ograniczonym z góry rozmiarem sceny (runda 5 – urządzenia mobilne) ----------
   Zamiast kafli-płócien w pamięci podręcznej (osobno na poziom i tryb układów, tworzonych i porzucanych w locie) rycina żyje w kilku
   płótnach przydzielanych RAZ przy otwarciu / zmianie rozmiaru sceny i potem tylko przerysowywanych w miejscu:
     • okno frontowe WF – jedyne wyświetlane płótno ryciny: siatka komórek (~216 px CSS) bieżącego poziomu przybliżenia, przesuwana
       i skalowana transformacją CSS; komórki malowane przyrostowo w JEDNYM płótnie roboczym (SCR) i wklejane w całości (drawImage),
     • okno zapasowe WS – niewidoczne; cel przerzutu przy zmianie poziomu / przesunięciu siatki / cel przelotu (malowany w czasie lotu),
     • podkład BS – cała rycina w małej rozdzielczości, nigdy nie porzucany; źródło treści zastępczej i tło tam, gdzie okno nie sięga.
   Zmiana poziomu albo początku siatki = jeden drawImage starego okna (+ podkładu poza nim) do zapasowego i zamiana ról: okno ZAWSZE
   ma pełną treść (zastępczą: przeskalowaną, potem komórka po komórce podmienianą na ostrą) – nie ma stanu „biały ekran”, nie ma
   dwóch półprzezroczystych warstw naraz (żadnego clip-path:path(), OffscreenCanvas, ImageBitmap, bitmaprenderer), nie powstają żadne
   płótna-śmieci. Pamięć: 2 okna + podkład + płótno robocze + nakładka + 2 płótna podświetlenia = stała liczba megapikseli (GX.budget),
   zależna tylko od rozmiaru sceny w px CSS i skali rastra s ≤ 2. Drabina jakości (GX.L): odmowa przydziału płótna albo bardzo wolny
   raster → niższy szczebel (mniejsza skala), bez rozpoznawania urządzenia. ---------- */
var V={k:.4,tx:0,ty:0,W:300,H:300,el:null,lay:null,ov:null,oc:null,moving:0,dirty:1,raf:0,open:0,safe:[0,0,300,300],z:0,ready:0};
/* LSK: tryb układów, dla którego malujemy; MSW: licznik zmian trybu (wchodzi do znacznika wersji komórek); RSYS zostaje dla muted() */
var LSK='a',RSYS=null,MSW=0,KS=0,DG={on:0};
/* zapis stylu tylko przy zmianie (bez unieważniania stylów w każdej klatce) */
function sty(el,k,v){if(el['_s'+k]!==v){el['_s'+k]=v;el.style[k]=v}}
function stampNow(){return VER+MSW*1e6}
function useSet(S){if(S===LSK)return;LSK=S;MSW++;V.ready=0;V.doneT=0;V.dirty=1;HL.dirty=1;req()}

/* ---------- pula płócien i budżet ---------- */
/* cap – pułap budżetu w px (16 Mpx; capHi – zdjęty po próbie szybkości), jr – część kawałka zadania na JS (reszta: raster nagranych
   poleceń), sl – średni koszt kawałka [ms], oh – narzut klatki poza naszą pracą [ms], bl – odstęp klatek z kopią okna [ms], fastN – kolejne
   szybkie pomiary widoku (próba przed wyostrzeniem) */
var GX={ok:0,gen:0,lad:0,L:null,s:1,so:1,sh:1,bf:1,dr:1,tsx:216,tsy:216,cols:2,rows:2,cw:216,ch:216,LW:0,LH:0,cv:[],fail:0,lost:0,revive:0,slow:0,slowN:0,failAbove:0,budget:0,
  cell:0,viewMs:0,vAcc:0,vN:0,skip:0,real:0,clip:null,mouse:0,hidT:0,t:[],cap:16e6,capHi:0,up:0,fastN:0,jr:.5,sl:0,oh:0,bl:0};
var CAPHI=40e6;
var WF=null,WS=null,BS=null,SCR=null,JOB=null,TCOST=12,PXP=null;
function gxNew(cls,tag){var c=document.createElement('canvas');c.width=c.height=0;return gxAdopt(c,cls,tag)}
/* utrata kontekstu 2D (np. awaria/restart GPU na Androidzie): BEZ preventDefault – wg specyfikacji HTML anulowanie contextlost oznacza
   „nie odtwarzaj kontekstu” (płótno zostałoby puste na zawsze); przeglądarka odtwarza kontekst, a po contextrestored malujemy wszystko od nowa
   (jedno odnowienie w najbliższej klatce, choćby zdarzeń było kilka – po jednym na płótno) */
function gxAdopt(c,cls,tag){if(cls)c.className=cls;c.setAttribute('aria-hidden','true');c._tag=tag;c._x=null;c._ok=0;GX.cv.push(c);
  c.addEventListener('contextlost',function(){GX.lost++;V.ready=0});c.addEventListener('contextrestored',function(){if(V.open){GX.rvq=1;req()}});return c}
function gxAlive(skip){var a=0;for(var i=0;i<GX.cv.length;i++)if(GX.cv[i]!==skip)a+=GX.cv[i].width*GX.cv[i].height;return a}
function gxFree(c){if(c){if(c.width)c.width=0;if(c.height)c.height=0;c._ok=0}}
/* próba: czy płótno naprawdę ma pamięć (iOS po przekroczeniu limitu oddaje płótno, na którym rysowanie nic nie robi) – jeden piksel
   przeniesiony do płótna 1×1 i odczytany; tylko przy (ponownym) przydziale */
function gxProbe(c,x){try{if(!PXP){var p=document.createElement('canvas');p.width=p.height=1;PXP=p.getContext('2d',{willReadFrequently:true})}if(!PXP)return true;
    x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,1,1);PXP.clearRect(0,0,1,1);PXP.drawImage(c,0,0,1,1,0,0,1,1);var a=PXP.getImageData(0,0,1,1).data[3];x.clearRect(0,0,1,1);return a>0}catch(e){return false}}
/* jedyne miejsce zmiany rozmiaru płótna; false = odmowa (brak kontekstu, brak pamięci, hak testowy failAbove) */
function gxSize(c,w,h){w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));if(c._ok&&c.width===w&&c.height===h)return true;
  if(GX.failAbove&&(gxAlive(c)+w*h)/1e6>GX.failAbove){gxFree(c);GX.fail++;return false}
  try{c.width=w;c.height=h;var x=c._x||(c._x=c.getContext('2d'));if(!x||c.width!==w||c.height!==h||!gxProbe(c,x)){gxFree(c);GX.fail++;return false}}catch(e){gxFree(c);GX.fail++;return false}
  c._ok=1;return true}
/* szczeble jakości: [skala okien, skala nakładki, skala podświetlenia, ułamek podkładu]; pierwszy = min(DPR, 2) */
function gxLadder(D){var L=[],seen={};[[2,2,1.5,1],[1.5,2,1.25,1],[1.25,2,1,1],[1,1.5,1,.7],[.75,1,.75,.5]].forEach(function(q){
    var e={s:Math.min(D,q[0]),so:Math.min(D,q[1]),sh:Math.min(D,q[2]),bf:q[3]},k=e.s+'|'+e.so+'|'+e.sh;if(!seen[k]){seen[k]=1;L.push(e)}});return L}
function Win(tag){this.c=gxNew('mt-win',tag);this.x=null;this.z=null;this.kz=1;this.pp=1;this.s=1;this.ox=0;this.oy=0;this.wx0=0;this.wy0=0;this.st=[];this.key=0;this.next=0;this.gen=-1;
  this.cols=1;this.rows=1;this.cw=1;this.ch=1;this.tsx=1;this.tsy=1;sty(this.c,'display','none')}
function gxInit(){if(WF)return;BS={c:gxNew('mt-base','base'),x:null,st:[],gen:0,key:0,base:1,cols:0,rows:0,pp:1,kz:1};WF=new Win('win-a');WS=new Win('win-b');SCR={c:gxNew('','scratch'),x:null};
  sty(BS.c,'display','none');V.lay.appendChild(BS.c);V.lay.appendChild(WF.c);V.lay.appendChild(WS.c);
  var P='polygon(evenodd,0 0,1px 0,1px 1px)';try{if(window.CSS&&CSS.supports){if(CSS.supports('clip-path',P))GX.clip='clipPath';else if(CSS.supports('-webkit-clip-path',P))GX.clip='webkitClipPath'}}catch(e){}
  document.addEventListener('visibilitychange',gxVis);window.addEventListener('pageshow',function(e){if(e&&e.persisted)gxRevive(false)})}
/* powrót karty z tła: przeglądarki mobilne potrafią w tle opróżnić płótna – po dłuższej przerwie wszystko malujemy od nowa
   (treść na ekranie zostaje do podmiany; jeśli jej już nie ma, wraca od podkładu) */
function gxVis(){if(document.hidden){GX.hidT=performance.now();return}if(GX.hidT&&performance.now()-GX.hidT<4000){GX.hidT=0;return}GX.hidT=0;gxRevive(false)}
function gxRevive(hard){if(!V.open||!GX.ok)return;GX.revive++;JOB=null;XF.on=0;var i;
  [WF,WS].forEach(function(w){if(!w||w.z==null)return;for(i=0;i<w.st.length;i++)w.st[i]=hard?0:(w.st[i]?-1:0);if(hard&&w.x){w.x.setTransform(1,0,0,1,0,0);w.x.clearRect(0,0,w.c.width,w.c.height)}});
  for(i=0;i<BS.st.length;i++)BS.st[i]=hard?0:(BS.st[i]?-1:0);if(hard){BS.gen=0;if(BS.x){BS.x.setTransform(1,0,0,1,0,0);BS.x.clearRect(0,0,BS.c.width,BS.c.height)}}
  SHPC={};V.ready=0;V.doneT=0;V.dirty=1;V.relab=1;HL.dirty=1;HL.cam=null;if(HV.c&&HOV)hvDraw();req()}
/* geometria puli dla sceny W×H: komórka ~216 px CSS (koszt rastra najmniejszy przy 200–500 px), okno = widok przy skali 0,84
   (najmniejsza skala wyświetlania poziomu w spoczynku) + jedna komórka zapasu; bok komórki × skala = całkowita liczba pikseli.
   sc – górna granica skali okien (pułap budżetu), h1 – podświetlenie co najwyżej 1×. Zwraca też budżet tej geometrii (px). */
function gxGeo(L,W,H,sc,h1){var s=Math.max(.5,Math.floor(Math.min(L.s,sc)*8)/8),nx=Math.max(1,Math.round(W/.84/216)),ny=Math.max(1,Math.round(H/.84/216)),
    tsx=8*Math.ceil(W/.84/nx/8),tsy=8*Math.ceil(H/.84/ny/8),cols=nx+1,rows=ny+1,wp=cols*tsx,hp=rows*tsy,sm=Math.min(8192/wp,8192/hp,Math.sqrt(16e6/(wp*hp)));
  if(s>sm)s=Math.max(.5,Math.floor(sm*8)/8);
  var m=40,ww=WB[2]-WB[0]+2*m,wh=WB[3]-WB[1]+2*m,kb=Math.sqrt(L.bf*.4*W*H/(ww*wh)),pp=kb*Math.min(s,1.5),bw=Math.ceil(ww*pp),bh=Math.ceil(wh*pp),sh=h1?Math.min(L.sh,1):L.sh,
    cw=Math.round(tsx*s),ch=Math.round(tsy*s),g={s:s,so:L.so,sh:sh,bf:L.bf,tsx:tsx,tsy:tsy,cols:cols,rows:rows,cw:cw,ch:ch,bw:bw,bh:bh,pp:pp,kb:kb};
  g.budget=cw*ch+2*cols*cw*rows*ch+bw*bh+W*L.so*H*L.so*(GX.mouse?2:1)+2*hlPx(W,H,sh)+gxTeasers();return g}
function gxTeasers(){var b=0;for(var i=0;i<GX.cv.length;i++)if(GX.cv[i]._tag==='teaser')b+=GX.cv[i].width*GX.cv[i].height;return b}
/* szczebel L pod pułapem budżetu (duża scena, np. tablet: najpierw podświetlenie 1×, potem skala okien w krokach 1/8, nie niżej niż 1,25);
   bez pułapu (capHi) – pełny szczebel */
function gxPick(L,W,H){var g=gxGeo(L,W,H,9,0);if(g.budget<=GX.cap)return g;var q=gxGeo(L,W,H,9,1);if(q.budget<=GX.cap)return q;
  for(var s=q.s-.125;s>=1.25-1e-9;s-=.125){q=gxGeo(L,W,H,s,1);if(q.budget<=GX.cap)return q}return q}
function gxTry(){var L=GX.L[GX.lad],W=GX.LW,H=GX.LH,g=gxPick(L,W,H),s=g.s;
  var old=GX.ok&&WF.z!=null&&WF.c._ok?WF:null;XF.on=0;
  GX.s=s;GX.so=g.so;GX.sh=g.sh;GX.bf=g.bf;GX.tsx=g.tsx;GX.tsy=g.tsy;GX.cols=g.cols;GX.rows=g.rows;GX.cw=g.cw;GX.ch=g.ch;GX.gen++;JOB=null;DPR=GX.so;SHPC={};
  if(!gxSize(SCR.c,GX.cw,GX.ch))return false;SCR.x=SCR.c._x;
  /* okna: najpierw zapasowe – dostaje obraz dotychczasowego frontu (bez białej klatki przy zmianie rozmiaru / szczebla) – potem dawny front */
  if(!winAlloc(WS))return false;
  if(old){var z=V.z,o=winOrg(viewRect(z,0));winInit(WS,z,o[0],o[1]);winFrom(WS,old);winSwap()}
  if(!winAlloc(old?WS:WF))return false;if(!old)WF.z=null;WS.z=null;
  var m=40,bw=g.bw,bh=g.bh;
  if(!gxSize(BS.c,bw,bh))return false;BS.x=BS.c._x;BS.x.setTransform(1,0,0,1,0,0);BS.x.clearRect(0,0,bw,bh);
  BS.pp=g.pp;BS.kz=kzOf(clamp(lvOf(g.kb),-8,8));BS.wx0=WB[0]-m;BS.wy0=WB[1]-m;BS.cw=GX.cw;BS.ch=GX.ch;BS.cols=Math.ceil(bw/BS.cw);BS.rows=Math.ceil(bh/BS.ch);BS.st=[];for(var i=0;i<BS.cols*BS.rows;i++)BS.st.push(0);BS.gen=0;BS.key=++KS;
  BS.c.style.width=(bw/GX.dr)+'px';BS.c.style.height=(bh/GX.dr)+'px';
  if(!gxOverlay())return false;
  gxBudget();return true}
/* próba szybkości przed wyostrzeniem: pułap budżetu obowiązuje od otwarcia; urządzenie, które w spoczynku maluje pełny widok szybko
   (rzutowany czas przy nowej skali ≤ 700 ms – tyle mniej więcej kosztował pełny widok starego silnika na pulpicie z DPR 2) przy narzucie
   klatki ≤ 25 ms (narzut liczony z odstępu klatek, więc zawiera też czekanie na odświeżenie ekranu: ~16 ms przy 60 Hz), bez odmów przydziału,
   utraty kontekstu i kroków „wolny raster”, dostaje jeden raz szczebel bez pułapu (≤ 40 Mpx) – ścieżką zmiany rozmiaru, obraz zachowany.
   Wystarcza jeden pomiar (pierwszy pełny widok po otwarciu – z kompilacją i budową geometrii – jest pomiarem zawyżonym, więc ostrożnym):
   pulpit/laptop z ekranem DPR 2 dostaje ostrość starego silnika od razu, wolne urządzenie (rzut > 0,7 s) zostaje przy pułapie 16 Mpx.
   Gdy po wyostrzeniu przydział zawiedzie, drabina schodzi szczebel niżej jak zawsze. Rozpoznawanie urządzenia: żadne. */
function gxUp(){if(GX.capHi||GX.fail||GX.lost||GX.slow||!GX.ok)return false;var L=GX.L[GX.lad],g=gxGeo(L,GX.LW,GX.LH,9,0);
  if(g.s<=GX.s+1e-9&&g.sh<=GX.sh+1e-9||g.budget>CAPHI)return false;
  var pr=GX.viewMs*(.5+.5*g.s*g.s/(GX.s*GX.s));if(pr>700||(GX.oh||0)>25){GX.fastN=0;return false}GX.fastN++;
  GX.capHi=1;GX.cap=CAPHI;GX.up++;gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req();return true}
function gxDrop(){[SCR,WF,WS,BS].forEach(function(q){if(q)gxFree(q.c)});if(WF)WF.z=null;if(WS)WS.z=null;if(BS){BS.gen=0;BS.st=[]}JOB=null;XF.on=0;hlFree()}
function gxApply(){for(;;){if(gxTry()){GX.ok=1;return true}gxDrop();GX.ok=0;if(GX.lad>=GX.L.length-1)return false;GX.lad++}}
/* nakładka (podpisy) i płótna podświetlenia: zawsze dokładnie w rozmiarze sceny */
function gxOverlay(){var so=GX.so,w=Math.round(V.W*so),h=Math.round(V.H*so);if(!gxSize(V.ov,w,h))return false;V.oc=V.ov._x;V.ovS=GX.dr/so;V.ov.style.width=(w/GX.dr)+'px';V.ov.style.height=(h/GX.dr)+'px';
  sty(V.ov,'transform',ovBase());V.ovT=0;V.ovb=null;V.dirty=1;if(!hlSize())return false;return true}
function ovBase(){return Math.abs(V.ovS-1)<1e-4?'none':'scale('+V.ovS.toFixed(5)+')'}
/* budżet = suma największych rozmiarów wszystkich płócien puli na bieżącym szczeblu (podświetlenie liczone, choć przydzielane dopiero
   przy pierwszym wyborze; płótno najechania – tylko po użyciu myszy) */
function gxBudget(){var W=Math.max(GX.LW,V.W),H=Math.max(GX.LH,V.H),b=GX.cw*GX.ch+2*GX.cols*GX.cw*GX.rows*GX.ch+BS.c.width*BS.c.height+W*GX.so*H*GX.so+2*hlPx(W,H)+(GX.mouse?W*GX.so*H*GX.so:0)+gxTeasers();
  GX.budget=b;return b}
/* zmiana rozmiaru sceny: pula przeliczana tylko, gdy scena urosła ponad pulę albo zmalała o ponad połowę (klawiatura ekranowa,
   pasek adresu – bez przerysowania ryciny), albo zmieniło się devicePixelRatio */
function gxResize(){var dr=window.devicePixelRatio||1,D=Math.min(2,dr),re=!GX.ok||Math.abs(dr-GX.dr)>.01||V.W>GX.LW||V.H>GX.LH||V.W*V.H<.5*GX.LW*GX.LH;
  if(re){GX.dr=dr;GX.L=gxLadder(D);GX.lad=Math.min(GX.lad,GX.L.length-1);GX.LW=V.W;GX.LH=V.H;gxApply();V.ready=0}
  else if(!gxOverlay())gxFail();else gxBudget()}
/* odmowa przydziału w trakcie pracy (np. płótna podświetlenia) albo zbyt wolny raster: szczebel niżej, obraz zachowany */
function gxFail(){if(GX.lad<GX.L.length-1){GX.lad++;gxApply()}else if(!GX.ok)gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req()}
function gxRelease(){gxDrop();gxFree(V.ov);if(HV.c)gxFree(HV.c);GX.ok=0;JOB=null}
function dropTiles(){gxRelease()}

/* ---------- okna ---------- */
function winAlloc(w){if(!gxSize(w.c,GX.cols*GX.cw,GX.rows*GX.ch))return false;w.x=w.c._x;w.cols=GX.cols;w.rows=GX.rows;w.cw=GX.cw;w.ch=GX.ch;w.tsx=GX.tsx;w.tsy=GX.tsy;w.s=GX.s;w.gen=GX.gen;
  w.c.style.width=(w.c.width/GX.dr)+'px';w.c.style.height=(w.c.height/GX.dr)+'px';return true}
function winInit(w,z,ox,oy){w.z=z;w.kz=kzOf(z);w.pp=w.kz*w.s;w.ox=ox;w.oy=oy;w.wx0=ox*w.tsx/w.kz;w.wy0=oy*w.tsy/w.kz;w.key=++KS;w.next=0;var n=w.cols*w.rows;w.st.length=n;for(var i=0;i<n;i++)w.st[i]=0;
  w.x.setTransform(1,0,0,1,0,0);w.x.clearRect(0,0,w.c.width,w.c.height)}
/* początek siatki dla zakresu komórek r: zapas rozłożony po obu stronach */
function winOrg(r){return [r[0]-Math.floor((GX.cols-(r[2]-r[0]+1))/2),r[1]-Math.floor((GX.rows-(r[3]-r[1]+1))/2)]}
function winCovers(w,r){return r[0]>=w.ox&&r[2]<w.ox+w.cols&&r[1]>=w.oy&&r[3]<w.oy+w.rows}
function emptyClip(w){var x=w.x,n=w.cols*w.rows,e=0,i;for(i=0;i<n;i++)if(w.st[i]===0)e++;if(!e)return 0;x.save();x.setTransform(1,0,0,1,0,0);
  if(e<n){x.beginPath();for(i=0;i<n;i++)if(w.st[i]===0){var cx=i%w.cols;x.rect(cx*w.cw,(i-cx)/w.cols*w.ch,w.cw,w.ch)}x.clip()}return e}
function baseInto(w){var b=w.pp/BS.pp;w.x.drawImage(BS.c,(BS.wx0-w.wx0)*w.pp,(BS.wy0-w.wy0)*w.pp,BS.c.width*b,BS.c.height*b)}
/* treść zastępcza pustych komórek S: obraz okna F (przeskalowany do poziomu S) i podkład poza prostokątem F */
function winFrom(S,F){if(!emptyClip(S))return;V.blf=1;var x=S.x,f=null,n=S.cols*S.rows,i,all=0;
  if(F&&F!==S&&F.z!=null&&F.c._ok){var q=S.pp/F.pp;f=[(F.wx0-S.wx0)*S.pp,(F.wy0-S.wy0)*S.pp,F.c.width*q,F.c.height*q]}
  if(BS.gen&&BS.c._ok){x.save();if(f){x.beginPath();x.rect(0,0,S.c.width,S.c.height);x.rect(f[0],f[1],f[2],f[3]);x.clip('evenodd')}baseInto(S);x.restore();all=1}
  if(f)x.drawImage(F.c,f[0],f[1],f[2],f[3]);x.restore();
  for(i=0;i<n;i++)if(S.st[i]===0){if(all)S.st[i]=-1;else if(f){var cx=i%S.cols,cy=(i-cx)/S.cols;if(cx*S.cw<f[0]+f[2]&&(cx+1)*S.cw>f[0]&&cy*S.ch<f[1]+f[3]&&(cy+1)*S.ch>f[1])S.st[i]=-1}}}
/* ten sam poziom, nowy początek siatki: kopia 1:1 z przesunięciem o całe komórki (znaczniki komórek jadą razem), reszta z podkładu */
function winShift(S,F,ox,oy){winInit(S,F.z,ox,oy);V.blf=1;var dx=F.ox-ox,dy=F.oy-oy,x=S.x,i,j;x.drawImage(F.c,dx*S.cw,dy*S.ch);
  for(j=0;j<S.rows;j++)for(i=0;i<S.cols;i++){var fi=i-dx,fj=j-dy;if(fi>=0&&fi<F.cols&&fj>=0&&fj<F.rows)S.st[j*S.cols+i]=F.st[fj*F.cols+fi]}winFill(S)}
function winFill(w){if(!BS.gen||!BS.c._ok||w.z==null)return;if(!emptyClip(w))return;baseInto(w);w.x.restore();for(var i=0;i<w.st.length;i++)if(w.st[i]===0)w.st[i]=-1}
function winXf(w){return 'translate3d('+(V.tx+w.wx0*V.k).toFixed(2)+'px,'+(V.ty+w.wy0*V.k).toFixed(2)+'px,0) scale('+(V.k/w.kz*GX.dr/w.s).toFixed(6)+')'}
function winSwap(){var t=WF;WF=WS;WS=t;WS.next=0;WF.next=0;sty(WS.c,'display','none');sty(WF.c,'transform',winXf(WF));sty(WF.c,'display','');V.swp=1}
/* poziomy, na których coś jest narysowane (20_world.js: visChange) */
function usedKz(){var a=[];[WF,WS,BS].forEach(function(w){if(w&&(w.base?w.st.length:w.z!=null)&&a.indexOf(w.kz)<0)a.push(w.kz)});var k=kzOf(V.z);if(a.indexOf(k)<0)a.push(k);return a}

function req(){V.dirty=1;if(!V.raf&&V.open)V.raf=requestAnimationFrame(frame)}
/* pomiary klatki: odstęp od poprzedniej, narzut poza naszą pracą (GX.oh – kompozycja, przekazanie płócien; z klatek z rastrem),
   odstęp klatek, w których kopiowano całe okno (GX.bl – na wolnym urządzeniu w trakcie gestu nie zmieniamy wtedy poziomu ani siatki) */
function camSane(){if(V.k>0&&isFinite(V.k)&&isFinite(V.tx)&&isFinite(V.ty))return;CAM.fl=null;CAM.ph=null;CAM.wz=null;ptrsReset();V.moving=0;var c=startCam();V.k=c.k;V.tx=c.tx;V.ty=c.ty;V.dirty=1;HL.dirty=1;V.camFix=(V.camFix||0)+1}
function frame(now){V.raf=0;CG++;camSane();if(GX.rvq){GX.rvq=0;gxRevive(true)}var iv=V.lfn?now-V.lfn:0;V.lfn=now;if(iv>0&&iv<400){if(V.blp)GX.bl=GX.bl?GX.bl*.6+iv*.4:iv;if(V.lwk){var oh=Math.max(0,iv-V.lwk);GX.oh=GX.oh?GX.oh*.85+oh*.15:oh}}V.blp=0;
  var t0=performance.now(),busy=camStep(now);applyLayers();var t1=performance.now(),more=tiles(now),t2=performance.now();if(V.swp){V.swp=0;applyLayers()}
  var mv=camMoving();if(V.wasMv&&!mv){V.dirty=1;HL.dirty=1;sxSettle()}V.wasMv=mv;var ovHeavy=0;if(!ovCompose(now,mv)){var d0=V.dirty||V.anim;overlay(now);if(d0){var oc=performance.now()-t2;V.ovCost=V.ovCost?V.ovCost*.7+oc*.3:oc;ovHeavy=oc>12}}var t25=performance.now(),hb=hlFrame(now,mv,ovHeavy)||!!HL.hz;var t3=performance.now();
  /* pomiar czasu pracy klatki (do testów wydajności) */if(V.pf){V.pf.push([+(t1-t0).toFixed(2),+(t2-t1).toFixed(2),+(t3-t2).toFixed(2),V.np||0,+(t3-t25).toFixed(2),V.blf?1:0,GES?1:camMoving()?2:0]);if(V.pf.length>900)V.pf.shift()}V.np=0;
  geoSweep();if(DG.on)dgFrame(now,t3-t0);V.lwk=V.rw?t3-t0:0;V.rw=0;V.blp=V.blf;V.blf=0;
  /* req() wołane w trakcie klatki już zamówiło następną – nigdy dwie klatki silnika na jedno odświeżenie ekranu */
  if(busy||more||V.anim||hb||GES){if(!V.raf)V.raf=requestAnimationFrame(frame)}else if(!V.raf)V.lfn=0}
/* nakładka (podpisy, plakietki, tytuły) w ruchu tylko przesuwana/skalowana przez kompozytor; przy skali poza 0,8–1,25 od ostatniego
   rysunku podpisy rysowane na nowo w tych samych miejscach (ostre, bez przeskoków), nie częściej niż co 90 ms – a na wolnym urządzeniu
   (zmierzony koszt rysunku nakładki) odpowiednio rzadziej, żeby rysowanie zajmowało najwyżej ~1/12 czasu gestu; daleki przelot:
   podpisy gasną na 0,15 s i wracają po dolocie z nowym układem */
function ovCompose(now,mv){var b=V.ovb;if(!mv||!b||V.relab)return false;var s=V.k/b.k,dx=V.tx-b.tx*s,dy=V.ty-b.ty*s;
  if(CAM.fl&&CAM.fl.big){if(!V.ovH){V.ovH=1;V.ov.style.opacity='0'}V.dirty=0;return true}
  if((s>1.25||s<.8)&&now-b.t>Math.max(90,(V.ovCost||0)*12))return false;
  sty(V.ov,'transform','translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) scale('+(s*V.ovS).toFixed(5)+')');V.ovT=1;V.ovC=[dx,dy,s];V.dirty=0;return true}
/* punkt ekranu → układ ostatnio narysowanej nakładki (cele stuknięć podpisów i kółek) */
function ovPt(x,y){var q=V.ovT&&V.ovC;return q?[(x-q[0])/q[2],(y-q[1])/q[2]]:[x,y]}
/* poziom rastra. W trakcie szczypania / przelotu z przybliżeniem trzymamy dotychczasowy poziom najwyżej o jeden stopień (okno
   powiększone przez kompozytor najwyżej √2×), potem przechodzimy na nowy (przerzut obrazu do okna zapasowego). */
function curZ(){var z=clamp(lvOf(V.k),-8,8),pin=GES&&GES.m==='pinch',has=WF&&WF.z===V.z;
  /* wolne kopie okna (zmierzone): pod palcem i w pędzie bez zmiany poziomu – okno skalowane przez kompozytor, podkład na brzegach */
  if(V.z!=null&&has&&z!==V.z&&gesHold())return V.z;
  if(V.z!=null&&has&&z>V.z&&z-V.z<=1&&(pin||(CAM.fl&&CAM.fl.end.k>V.k*1.01)))return V.z;
  if(pin&&V.z!=null&&has&&z<V.z&&V.z-z<=1)return V.z;return z}
/* transformacja okna; podkład pokazywany tylko tam, gdzie okno nie zakrywa widoku (przelot, gumka, szczypanie „na oddal”) –
   przycięty do dopełnienia prostokąta okna (clip-path: polygon(evenodd…)), żeby nic półprzezroczystego nie leżało podwójnie */
function applyLayers(){var z=curZ();V.z=z;if(!GX.ok||!WF||WF.z==null){V.bsOn=0;return}var F=WF,q=V.k/F.kz,x0=V.tx+F.wx0*V.k,y0=V.ty+F.wy0*V.k,w=F.cols*F.tsx*q,h=F.rows*F.tsy*q;
  sty(F.c,'transform',winXf(F));var cov=x0<=.5&&y0<=.5&&x0+w>=V.W-.5&&y0+h>=V.H-.5;V.cov=cov?1:0;
  if(cov||!BS.gen){sty(BS.c,'display','none');V.bsOn=0;return}
  sty(BS.c,'transform','translate3d('+(V.tx+BS.wx0*V.k).toFixed(2)+'px,'+(V.ty+BS.wy0*V.k).toFixed(2)+'px,0) scale('+(V.k*GX.dr/BS.pp).toFixed(6)+')');
  if(GX.clip){var f=BS.pp/GX.dr,a=((F.wx0-BS.wx0)*f).toFixed(2),b=((F.wy0-BS.wy0)*f).toFixed(2),c=((F.wx0-BS.wx0+F.cols*F.tsx/F.kz)*f).toFixed(2),d=((F.wy0-BS.wy0+F.rows*F.tsy/F.kz)*f).toFixed(2),W0=(BS.c.width/GX.dr+2).toFixed(1),H0=(BS.c.height/GX.dr+2).toFixed(1);
    sty(BS.c,GX.clip,'polygon(evenodd,-2px -2px,'+W0+'px -2px,'+W0+'px '+H0+'px,-2px '+H0+'px,-2px -2px,'+a+'px '+b+'px,'+c+'px '+b+'px,'+c+'px '+d+'px,'+a+'px '+d+'px,'+a+'px '+b+'px)')}
  sty(BS.c,'display','');V.bsOn=1}
function gesHold(){return GX.bl>40&&!!(GES||CAM.ph||CAM.wz||V.moving)&&!CAM.fl}
function viewRect(z,m,cam){var c=cam||V,kz=kzOf(z),s=kz/c.k,x0=(-c.tx)*s,y0=(-c.ty)*s,x1=(V.W-c.tx)*s,y1=(V.H-c.ty)*s;
  return [Math.floor(x0/GX.tsx)-m,Math.floor(y0/GX.tsy)-m,Math.floor(x1/GX.tsx)+m,Math.floor(y1/GX.tsy)+m]}

/* ---------- malowanie komórek: przyrostowo (zadanie wznawiane w kolejnych klatkach) w płótnie roboczym, gotowa komórka wklejana
   w okno / podkład jednym drawImage (podmiana niepodzielna – bez podwójnego krycia). Komórka z prawdziwą, lecz nieaktualną treścią
   (zmiana trybu układów, rozwinięcie gałęzi, wybór odsłaniający naczynia) nie jest podmieniana skokowo: nowa treść trafia do okna
   zapasowego (magazyn, ta sama siatka) i przenika w oknie frontowym w ~100 ms (dokładna interpolacja w płótnie – bez ciemnienia) ---------- */
function CellJob(w,i,quiet,d){this.w=w;this.i=i;this.quiet=quiet;this.d=d||w;this.dk=this.d.key;this.sn=stampNow();this.gen=GX.gen;this.key=w.key;this.k=-1;this.ms=0;
  var cx=i%w.cols,cy=(i-cx)/w.cols,x0=w.wx0+cx*w.cw/w.pp,y0=w.wy0+cy*w.ch/w.pp;this.clip=[x0,y0,x0+w.cw/w.pp,y0+w.ch/w.pp];this.px=cx*w.cw;this.py=cy*w.ch}
CellJob.prototype.valid=function(){return this.gen===GX.gen&&this.key===this.w.key&&this.dk===this.d.key&&this.sn===stampNow()&&this.w.c._ok&&this.d.c._ok&&(this.w.base||this.w.z!=null)};
CellJob.prototype.run=function(dl){var w=this.w,ctx=SCR.x,kz=w.kz,pp=w.pp,dpr=pp/kz,clip=this.clip,x0=clip[0],y0=clip[1];RSYS=null;
  if(this.k<0){ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,SCR.c.width,SCR.c.height);ctx.setTransform(pp,0,0,pp,-x0*pp,-y0*pp);ctx.lineCap='round';ctx.lineJoin='round';ctx.globalAlpha=1;
    var pad=24/kz;FRL.forEach(function(f){if(f.plate&&bbHit(f.bb,[x0-pad,y0-pad,clip[2]+pad,clip[3]+pad]))drawPlate(ctx,f,kz)});
    this.mu=muted();this.GP=this.mu?ghostPlan(this.mu):null;this.L=cellItems(clip,kz,this.mu,this.GP);this.k=0}
  var L=this.L;while(this.k<L.length){paintItem(ctx,L[this.k],kz,dpr,clip,false,this.mu,this.GP);this.k++;if(performance.now()>dl)return false}
  drawGhosts(ctx,kz,clip);drawRings(ctx,kz,clip);return true};
function cellDone(J){var w=J.d,x=w.x;x.setTransform(1,0,0,1,0,0);x.clearRect(J.px,J.py,w.cw,w.ch);x.drawImage(SCR.c,J.px,J.py);w.st[J.i]=J.sn;V.np=(V.np||0)+1;
  if(w!==J.w){var F=J.w;F.fa[J.i]=performance.now();F.ft[J.i]=0}
  GX.cell=GX.cell?GX.cell*.85+J.ms*.15:J.ms;if(!J.quiet&&!w.base)GX.vAcc+=J.ms,GX.vN++;
  if(w.base&&!BS.gen){for(var i=0;i<BS.st.length;i++)if(BS.st[i]===0)return;BS.gen=1;winFill(WF);if(WS.next)winFill(WS)}}
/* opróżnienie płótna roboczego po każdym kawałku zadania: przeglądarka nagrywa polecenia 2D i rasteryzuje je dopiero, gdy płótno staje
   się źródłem drawImage – inaczej cały raster komórki (dziesiątki ms na wolnym CPU) wypadałby naraz w cellDone, poza budżetem klatki.
   Kopia jednego piksela na samego siebie (przycięcie 1×1, 'copy') wymusza raster nagranych poleceń, nie zmieniając obrazu. */
function scrFlush(){var x=SCR.x;x.save();x.setTransform(1,0,0,1,0,0);x.beginPath();x.rect(0,0,1,1);x.clip();x.globalCompositeOperation='copy';x.globalAlpha=1;x.drawImage(SCR.c,0,0,1,1,0,0,1,1);x.restore()}
/* jedno wznawiane zadanie naraz; dl – termin w ms (performance.now). Część JS kawałka skracana tak, by JS + raster nagranych poleceń
   mieściły się w terminie (GX.jr – zmierzony udział JS) */
function runJob(dl){if(!JOB)return false;if(!JOB.valid()){JOB=null;return false}var t0=performance.now(),done=JOB.run(t0+Math.min(10,Math.max(0,dl-t0))*GX.jr),t1=performance.now();scrFlush();
  var t2=performance.now(),js=t1-t0,fl=t2-t1;JOB.ms+=t2-t0;V.rw=1;GX.sl=GX.sl?GX.sl*.7+(t2-t0)*.3:t2-t0;if(js+fl>.3)GX.jr=clamp(GX.jr*.7+.3*js/(js+fl),.15,1);
  if(done){TCOST=TCOST*.8+JOB.ms*.2;cellDone(JOB);JOB=null;return true}return false}
/* elementy ryciny, które mogą dotknąć komórki (indeks przestrzenny: siatka ~128 jedn. świata nad prostokątami elementów razem z cieniami
   wyciszonego układu malowanymi przed nimi) – zamiast przeglądania wszystkich ~1500 elementów w każdej komórce; kolejność malowania zachowana */
var CIX={};
function cixBuild(mu,GP){var X=CIX[mu||'-']={g:{},big:[]},G=128,i;for(i=0;i<ITEMS.length;i++){var it=ITEMS[i],b=(it.head?it.T.bb:it.bb).slice();
    if(GP&&GP[i])GP[i].forEach(function(q){var c=q.T?q.T.bb:q.bb;b[0]=Math.min(b[0],c[0]);b[1]=Math.min(b[1],c[1]);b[2]=Math.max(b[2],c[2]);b[3]=Math.max(b[3],c[3])});
    var gx0=Math.floor(b[0]/G),gx1=Math.floor(b[2]/G),gy0=Math.floor(b[1]/G),gy1=Math.floor(b[3]/G);if((gx1-gx0+1)*(gy1-gy0+1)>64){X.big.push(i);continue}
    for(var gx=gx0;gx<=gx1;gx++)for(var gy=gy0;gy<=gy1;gy++){var k=gx+','+gy;(X.g[k]||(X.g[k]=[])).push(i)}}return X}
function cellItems(clip,kz,mu,GP){var X=CIX[mu||'-']||cixBuild(mu,GP),G=128,i,j;
  /* margines jak w paintItem: element sięga 2/kz w lewo i w górę oraz 30/kz w prawo i w dół (cień rzucany); cienie wyciszone ±2/kz */
  var m=2/kz,sp=Math.max(30/kz,m),x0=Math.floor((clip[0]-sp)/G),x1=Math.floor((clip[2]+m)/G),y0=Math.floor((clip[1]-sp)/G),y1=Math.floor((clip[3]+m)/G),seen={},out=X.big.slice();
  if((x1-x0+1)*(y1-y0+1)>400){out=[];for(i=0;i<ITEMS.length;i++)out.push(i);return out}
  for(var gx=x0;gx<=x1;gx++)for(var gy=y0;gy<=y1;gy++){var L=X.g[gx+','+gy];if(!L)continue;for(j=0;j<L.length;j++){var q=L[j];if(!seen[q]){seen[q]=1;out.push(q)}}}
  return out.sort(function(a,b){return a-b})}
/* komórki zakresu r mieszczące się w siatce okna, od środka zakresu; bez komórek już przenikających (albo gotowych w magazynie) */
function cellsIn(w,r,Q,sn){var cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2,a=[],ix,iy,xf=w===WF&&XF.on&&w.fa;
  for(ix=Math.max(r[0],w.ox);ix<=Math.min(r[2],w.ox+w.cols-1);ix++)for(iy=Math.max(r[1],w.oy);iy<=Math.min(r[3],w.oy+w.rows-1);iy++){var i=(iy-w.oy)*w.cols+ix-w.ox;
    if(w.st[i]!==sn&&!(xf&&(w.fa[i]||WS.st[i]===sn)))a.push([Math.hypot(ix-cx,iy-cy),i])}
  a.sort(function(p,q){return p[0]-q[0]});for(i=0;i<a.length;i++)Q.push([w,a[i][1]])}
/* ---------- przenikanie komórek (magazyn = okno zapasowe w tej samej siatce co front). Krok: front := front·(1−b) + nowa·b
   (destination-out z alfą b, potem lighter z alfą b) – po kolejnych krokach front = (1−t)·stara + t·nowa, na końcu dokładna kopia.
   Przy reduced-motion, gdy okno zapasowe jest zajęte (cel przelotu) albo siatki się różnią: podmiana skokowa jak dotąd ---------- */
var XF={on:0,fk:0,sk:0},XFMS=100;
function xfStart(F){var S=WS;if(XF.on&&XF.fk===F.key&&XF.sk===S.key)return true;
  if(RM||S.next||!S.c._ok||S.cols!==F.cols||S.rows!==F.rows||S.cw!==F.cw||S.ch!==F.ch)return false;
  S.z=F.z;S.kz=F.kz;S.pp=F.pp;S.s=F.s;S.ox=F.ox;S.oy=F.oy;S.wx0=F.wx0;S.wy0=F.wy0;S.tsx=F.tsx;S.tsy=F.tsy;S.key=++KS;S.next=0;var n=F.st.length,i;S.st.length=n;for(i=0;i<n;i++)S.st[i]=0;
  if(!F.fa||F.fa.length!==n){F.fa=new Float64Array(n);F.ft=new Float32Array(n)}else{F.fa.fill(0);F.ft.fill(0)}
  XF.on=1;XF.fk=F.key;XF.sk=S.key;return true}
function xfCell(F,S,i){var x=F.x,cx=i%F.cols,px=cx*F.cw,py=(i-cx)/F.cols*F.ch;x.globalAlpha=1;x.globalCompositeOperation='source-over';x.clearRect(px,py,F.cw,F.ch);
  x.drawImage(S.c,px,py,F.cw,F.ch,px,py,F.cw,F.ch);F.st[i]=S.st[i];F.fa[i]=0}
/* koniec magazynu (okno zapasowe potrzebne gdzie indziej): przenikające komórki od razu w stanie końcowym */
function xfEnd(){if(!XF.on)return;XF.on=0;var F=WF,S=WS;if(!F.fa||F.key!==XF.fk||S.key!==XF.sk)return;F.x.setTransform(1,0,0,1,0,0);
  for(var i=0;i<F.st.length;i++)if(F.fa[i])xfCell(F,S,i);F.x.globalAlpha=1;F.x.globalCompositeOperation='source-over'}
function xfStep(now){if(!XF.on)return false;var F=WF,S=WS;if(F.key!==XF.fk||S.key!==XF.sk){XF.on=0;return false}
  var x=F.x,any=false,i;x.setTransform(1,0,0,1,0,0);
  for(i=0;i<F.st.length;i++){var a=F.fa[i];if(!a)continue;any=true;var t=(now-a)/XFMS;if(t>=1){xfCell(F,S,i);continue}
    var cx=i%F.cols,px=cx*F.cw,py=(i-cx)/F.cols*F.ch,t0=F.ft[i],b=(t-t0)/(1-t0);if(b<.05)continue;
    x.globalCompositeOperation='destination-out';x.globalAlpha=b;x.fillStyle='#000';x.fillRect(px,py,F.cw,F.ch);
    x.globalCompositeOperation='lighter';x.drawImage(S.c,px,py,F.cw,F.ch,px,py,F.cw,F.ch);F.ft[i]=t}
  x.globalAlpha=1;x.globalCompositeOperation='source-over';return any}
var IPN=null;function inputPending(){if(IPN===null){try{IPN=navigator.scheduling&&navigator.scheduling.isInputPending?navigator.scheduling:false}catch(e){IPN=false}inputPending.ok=!!IPN}try{return !!(IPN&&IPN.isInputPending())}catch(e){return false}}
function tiles(now){if(!GX.ok||!WF)return false;var fl=CAM.fl,ges=!!GES,mv=camMoving(),SN=stampNow(),z=V.z,r=viewRect(z,0),dst=fl&&fl.dst?fl.dst:null,F=WF,Q=[],i,ix,iy,o;
  /* 1. okno frontowe a cel. Przelot na inny poziom / poza siatkę: front zostaje (skalowany przez kompozytor), cel maluje się w oknie
     zapasowym i przejmuje rolę frontu, gdy kamera dojdzie do jego poziomu – po dolocie obraz jest od razu ostry */
  if(F.z==null){o=winOrg(r);winInit(F,z,o[0],o[1]);winFill(F);sty(F.c,'transform',winXf(F));sty(F.c,'display','');V.swp=1}
  var N=null;
  if(dst&&(dst.z!==F.z||!winCovers(F,dst.r))){xfEnd();N=WS;if(!N.next||N.z!==dst.z||!winCovers(N,dst.r)){o=winOrg(dst.r);winInit(N,dst.z,o[0],o[1]);N.next=1}
    if(z===dst.z&&(F.z!==z||winCovers(N,r)||!winCovers(F,r))){winFrom(N,F);winSwap();F=WF;N=null}}
  else if(F.z!==z){if(!(fl&&dst)){xfEnd();if(WS.next&&WS.z===z&&winCovers(WS,r))winFrom(WS,F);else{o=winOrg(r);winInit(WS,z,o[0],o[1]);winFrom(WS,F)}winSwap();F=WF}}
  else if(!fl&&!winCovers(F,r)&&!gesHold()){if(WS.next&&WS.z===z&&winCovers(WS,r)){winFrom(WS,F);winSwap();F=WF}
    else{o=winOrg(r);if(o[0]!==F.ox||o[1]!==F.oy){xfEnd();winShift(WS,F,o[0],o[1]);winSwap();F=WF}}}
  if(!N&&WS.next)WS.next=0;
  /* 2. kolejka: podkład bez dziur > cel przelotu > komórki widoku od środka */
  for(i=0;i<BS.st.length;i++)if(BS.st[i]===0)Q.push([BS,i]);
  if(N)cellsIn(N,dst.r,Q,SN);else if(dst)cellsIn(F,dst.r,Q,SN);
  if(F.z===z&&(!fl||!N))cellsIn(F,r,Q,SN);
  /* budżet klatki: palec na ekranie 3 ms, ruch kamery 5 ms, spoczynek 12 ms (28 ms – dwie klatki ekranu – gdy przeglądarka zgłasza
     czekające wejście: wtedy malowanie przerywa się natychmiast) – albo dwa razy zmierzony stały narzut klatki (kompozycja, przekazanie
     płócien; najwyżej 45 ms), żeby w spoczynku raster dostawał ≥ 2/3 czasu (nikt wtedy nie dotyka ekranu). Pod palcem na urządzeniu, na którym
     kawałek rastra (JS + raster nagranych poleceń) przekracza 8 ms, nie malujemy wcale – gest ma pierwszeństwo, ostry obraz po puszczeniu.
     W ruchu, gdy kawałek wyraźnie przekroczy budżet, kolejne klatki bez rastra (GX.skip). Czekające wejście przerywa malowanie. */
  var t0=performance.now(),moving=ges||mv,budget=ges?(GX.sl>8?0:3):mv?5:Math.min(45,Math.max(inputPending.ok?28:12,2*(GX.oh||0))),dl=t0+budget;
  if(moving&&GX.skip>0){GX.skip--;dl=t0}
  if(JOB&&!JOB.quiet&&!Q.some(function(q){return q[0]===JOB.w&&q[1]===JOB.i}))JOB=null;
  /* kawałki kolejnych zadań aż do terminu klatki (także kilka kawałków jednej ciężkiej komórki – każdy z rastrem nagranych poleceń) */
  while(performance.now()<dl-.5&&!inputPending()){if(!JOB){var nx=Q.shift();if(!nx)break;var w=nx[0],ci=nx[1];if(w.st[ci]===SN)continue;
      JOB=new CellJob(w,ci,false,w===F&&F.st[ci]>0&&xfStart(F)?WS:null)}runJob(dl)}
  var used=performance.now()-t0;if(moving&&dl>t0&&used>budget*2.5)GX.skip=Math.min(12,Math.round(used/6));
  /* przenikanie po malowaniu: okno-magazyn czytane dopiero po zapisach tej klatki (bez kopii przy zapisie całego płótna-magazynu) */
  var fading=xfStep(now);
  /* 3. stan widoku: mis – komórki z treścią zastępczą lub puste, need – nieaktualne (także przenikające), out – poza siatką */
  var mis=0,need=0,out=0,real=0;
  if(F.z===z){for(ix=r[0];ix<=r[2];ix++)for(iy=r[1];iy<=r[3];iy++){if(ix<F.ox||iy<F.oy||ix>=F.ox+F.cols||iy>=F.oy+F.rows){out++;continue}var st=F.st[(iy-F.oy)*F.cols+ix-F.ox];if(st<=0)mis++;if(st!==SN)need++}}else{mis=1;need=1}
  for(i=0;i<F.st.length;i++)if(F.st[i]>0)real++;GX.real=real;NT=real;
  var done=need===0&&out===0;if(done){if(!V.doneT)V.doneT=now}else V.doneT=0;
  V.fbOn=mis||out?1:0;V.ready=done&&!N?1:0;
  /* komórka w środku widoku już ostra na bieżącym poziomie (pierwszy ostry obraz po kroku przybliżenia) */
  var cx=Math.floor(((V.W/2-V.tx)/V.k)*kzOf(z)/GX.tsx),cy=Math.floor(((V.H/2-V.ty)/V.k)*kzOf(z)/GX.tsy);
  V.cen=F.z===z&&cx>=F.ox&&cy>=F.oy&&cx<F.ox+F.cols&&cy<F.oy+F.rows&&F.st[(cy-F.oy)*F.cols+cx-F.ox]===SN?1:0;
  /* pomiar: czas rastra pełnego widoku w spoczynku → drabina jakości (bardzo wolny raster: jeden szczebel niżej, najwyżej do skali 1,5);
     szybki raster przy pułapie budżetu → próba wyostrzenia (gxUp) */
  if(done&&GX.vN){var nv=(r[2]-r[0]+1)*(r[3]-r[1]+1);if(GX.vN>=nv*.6&&!moving){GX.viewMs=GX.vAcc*nv/GX.vN;if(GX.viewMs>1800)GX.slowN++;else GX.slowN=0;
      if(GX.slowN>=2&&GX.s>1.5&&GX.lad<GX.L.length-1){GX.slowN=0;GX.slow++;GX.vAcc=GX.vN=0;gxFail();return true}
      if(!GX.capHi&&gxUp()){GX.vAcc=GX.vN=0;return true}}GX.vAcc=GX.vN=0}
  /* 4. wolna chwila: najpierw plany cieni pozostałych trybów i indeksy komórek (pierwsze przełączenie trybu bez długiego zadania),
     potem komórki zapasu okna (poza widokiem), potem nieaktualne komórki podkładu */
  var more=!done||!!JOB||Q.length>0||!!N||fading;
  if(done&&!mv&&!ges&&performance.now()<dl&&!inputPending()){if(!JOB&&gpIdle(dl))more=true;
    else{if(!JOB){var idle=null;for(i=0;i<F.st.length&&!idle;i++)if(F.st[i]!==SN&&!(XF.on&&F.fa&&F.fa[i]))idle=[F,i];for(i=0;i<BS.st.length&&!idle;i++)if(BS.st[i]!==SN)idle=[BS,i];if(idle)JOB=new CellJob(idle[0],idle[1],true)}
      if(JOB){runJob(dl);more=true}}}
  return more}
/* współrzędne */
function s2w(x,y){return [(x-V.tx)/V.k,(y-V.ty)/V.k]}
function w2s(x,y){return [x*V.k+V.tx,y*V.k+V.ty]}


/* ---------- nakładka: zasłona wyboru, obrys najechanego, tytuły tablic, plakietki, podpisy z odnośnikami ---------- */
var LB={},HITS=[],UIR=[],HOV=null,TW={},NUMS=[],QR={},QZN={a:0,b:0},LEG=[],LEGT=0;
function tw(c,font,s){var k=font+'|'+s;if(TW[k]==null){c.font=font;TW[k]=c.measureText(s).width}return TW[k]}
function inUI(x0,y0,x1,y1){for(var i=0;i<UIR.length;i++){var r=UIR[i];if(x0<r[2]&&x1>r[0]&&y0<r[3]&&y1>r[1])return true}return false}
function overlay(now){if(!V.dirty&&!V.anim||!V.oc)return;V.fadeOnly=!V.dirty;V.dirty=0;V.anim=0;if(V.ovT){sty(V.ov,'transform',ovBase());V.ovT=0}if(V.ovH&&!(CAM.fl&&CAM.fl.big)){V.ovH=0;V.ov.style.opacity=''}V.ovb={k:V.k,tx:V.tx,ty:V.ty,t:now};var c=V.oc,k=V.k,kz=kzOf(V.z);c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,V.W,V.H);HITS=[];
  /* wybór i najechanie rysuje warstwa podświetlenia (47_hl.js) – tu tylko tytuły tablic, plakietki pierścieni i podpisy */
  plateTitles(c,k);ringPos(k);
  labels(c,k,kz,now);
  rings(c,k)}
var TITR=[],PLR=[];
function plateTitles(c,k){TITR=[];PLR=[];FRL.forEach(function(f){if(!f.plate)return;var b=f.bb,p0=w2s(b[0],b[1]),p1=w2s(b[2],b[3]),w=p1[0]-p0[0];if(p1[0]<0||p0[0]>V.W||p1[1]<0||p0[1]>V.H)return;PLR.push({f:f,r:[p0[0],p0[1],p1[0],p1[1]]});if(w<56)return;
  if(w<300){/* miniatura: jedna linia w pasku nagłówka */var nb=BY[f.key],band=Math.max(9,(f.h*f.s+f.y0*f.s-(f.h+f.y0)*f.s)),hb=-f.y0*f.s*k,fx=p0[0]+Math.max(5,w*.035),fy=p0[1]+Math.min(hb,22)*.5+4;
    c.save();c.textBaseline='alphabetic';c.fillStyle=C.s.deep;c.font='800 8.5px '+FAM;c.letterSpacing='0.08em';var tl='TAB. '+f.id;c.fillText(tl,fx,fy);c.letterSpacing='0px';
    var tw=c.measureText(tl).width+6,ttl=f.t||(nb?cap(nb.full):'');c.font='italic 600 10px '+SER;var t2=c.measureText(ttl).width;
    if(hb>=11&&fx+tw+t2<p1[0]-5){c.fillStyle=C.s.ink;c.fillText(ttl,fx+tw,fy+.5);tw+=t2}
    TITR.push([fx-4,fy-10,fx+tw+4,fy+3]);c.restore();return}
  var n=BY[f.key],fs=clamp(w/26,10,19),x=p0[0]+clamp(w*.03,8,22),hb=-f.y0*f.s*k,tt=f.t||(n?cap(n.full):'');
  /* tytuł mieści się w szerokości tablicy; dwa wiersze wyśrodkowane w pasku nagłówka */
  c.save();c.font='italic 600 '+fs+'px '+SER;var tw0=c.measureText(tt).width,room=p1[0]-8-x;if(tw0>room){fs=Math.max(8,fs*room/tw0);c.font='italic 600 '+fs+'px '+SER;tw0=c.measureText(tt).width}
  var y=p0[1]+Math.max(9,(hb-fs*1.87)/2)+fs*1.395;
  c.textBaseline='alphabetic';c.fillStyle=C.s.deep;c.font='800 '+Math.round(fs*.62)+'px '+FAM;var tl='TAB. '+f.id;c.letterSpacing='0.08em';c.fillText(tl,x,y-fs*.95);c.letterSpacing='0px';
  c.fillStyle=C.s.ink;c.font='italic 600 '+fs+'px '+SER;c.fillText(tt,x,y+fs*.25);
  var la=f.la||(f.t?'':(n&&n.la)),tw1=0;if(la&&w>260){c.font='italic '+Math.round(fs*.72)+'px '+SER;var lw=c.measureText(la).width;if(x+tw0+fs*.45+lw<p1[0]-8){c.fillStyle=C.s.deep;tw1=lw+fs*.45;c.fillText(la,x+tw0+fs*.45,y+fs*.25)}}
  TITR.push([x-6,y-fs*1.6,x+tw0+tw1+8,y+fs*.6]);
  c.restore()})}
var RINGR=[];
function ringPos(k){RINGR=[];var L=[];
  FRL.forEach(function(f){if(!f.rw||xh('ring',f)===false)return;var w=f.rw,r=f.rw[2]*k,p=w2s(w[0],w[1]);if(r<3.6||k>5||p[0]<-40||p[1]<-40||p[0]>V.W+40||p[1]>V.H+40)return;L.push({f:f,p:p,r:r})});
  /* większe pierścienie najpierw; plakietka przy pierścieniu, a gdy brak miejsca – odsunięta z odnośnikiem */
  L.sort(function(a,b){return b.r-a.r});var R=11,ANG=[-45,0,-90,45,-135,180,135,90];
  L.forEach(function(q){var best=null;for(var pass=0;pass<3&&!best;pass++){for(var i=0;i<ANG.length;i++){var a=ANG[i]*Math.PI/180,d=q.r+2+pass*15,bx=q.p[0]+Math.cos(a)*d,by=q.p[1]+Math.sin(a)*d,
      rr=[bx-R-2,by-R-2,bx+R+2,by+R+2];if(bx<R+2||by<V.safe[1]+R||bx>V.W-R-2||by>V.H-R-2||inUI(rr[0],rr[1],rr[2],rr[3]))continue;var hit=false;
      for(var j=0;j<RINGR.length;j++){var o=RINGR[j].r;if(rr[0]<o[2]&&rr[2]>o[0]&&rr[1]<o[3]&&rr[3]>o[1]){hit=true;break}}
      if(!hit){best={f:q.f,bx:bx,by:by,R:R,r:rr,lx:pass?q.p[0]+Math.cos(a)*q.r:null,ly:pass?q.p[1]+Math.sin(a)*q.r:null};break}}}
    if(best)RINGR.push(best)})}
function rings(c,k){RINGR.forEach(function(q){var f=q.f,bx=q.bx,by=q.by,R=q.R;
  c.save();if(q.lx!=null){var dx=bx-q.lx,dy=by-q.ly,dl=Math.hypot(dx,dy)||1;c.strokeStyle=C.s.deep;c.globalAlpha=.75;c.lineWidth=1;c.beginPath();c.moveTo(q.lx,q.ly);c.lineTo(bx-dx/dl*R,by-dy/dl*R);c.stroke();
    c.globalAlpha=1;c.fillStyle=C.s.deep;c.beginPath();c.arc(q.lx,q.ly,1.6,0,7);c.fill()}
  var on=selInFrame(f),PK=on?PAL(BY[ST.sel]):null;
  if(on){c.beginPath();c.arc(bx,by,R+3.2,0,7);c.strokeStyle=cs(PK.deep,.55);c.lineWidth=1;c.stroke()}
  c.beginPath();c.arc(bx,by,R,0,7);c.fillStyle=on?PK.ink:C.s.surf;c.fill();c.lineWidth=1.4;c.strokeStyle=on?PK.ink:C.s.deep;c.stroke();
  c.fillStyle=on?'#fff':C.s.deep;c.font='800 11px '+FAM;c.textAlign='center';c.textBaseline='middle';c.fillText(f.id,bx,by+.5);c.restore();
  HITS.push({t:'plate',f:f,r:[bx-R-6,by-R-6,bx+R+6,by+R+6]})})}

/* ---------- podpisy ---------- */
function labFont(){return 'italic 500 '+(V.W<560?13:13.5)+'px '+SER}
var LBT=0,MV0=0;
function camMoving(){return !!(V.moving||CAM.fl||CAM.ph||CAM.wz||(GES&&(GES.go||GES.m==='pinch'||GES.m==='dz')))}
function labels(c,k,kz,now){var font=labFont(),selN=ST.sel&&BY[ST.sel],cand=[],H=V.H,W=V.W,s=V.safe,occ={},OC=10,numMode=ST.lab==='num',quiz=ST.quiz;
  /* w ruchu podpisy jadą razem z ryciną (bez ponownego rozmieszczania); układ liczony od nowa po zatrzymaniu, a w długim ruchu co 0,6 s */
  var mv=camMoving();if(mv){if(!MV0)MV0=now}else MV0=0;
  if(LBT&&!V.relab&&(mv||V.fadeOnly)){var fl=[];for(var fid in LB){var F=LB[fid],P1=w2s(F.W0[0],F.W0[1]),dx=P1[0]-F.P0[0],dy=P1[1]-F.P0[1];
      F.P0=P1;F.A=[F.A[0]+dx,F.A[1]+dy];F.B=[F.B[0]+dx,F.B[1]+dy];F.r=[F.r[0]+dx,F.r[1]+dy,F.r[2]+dx,F.r[3]+dy];fl.push(F)}
    /* r6: w spoczynku (przebieg tylko dla wygaszania) pojawianie się podpisów biegnie dalej – inaczej podpis zostawał półprzezroczysty, gdy po pierwszym
       rozmieszczeniu nie przyszło już żadne „brudne” przerysowanie (szybki raster), np. po przełączeniu trybu lub przybliżeniu */
    drawLabs(c,fl,now,selN,numMode,true,!mv);if(!mv&&DY.length)drawDying(c);return}
  LBT=now;V.relab=0;
  /* zajętość: piksele naczyń (oś + promień) w siatce 10 px */
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz))return;var T=I.head.T,st=T.st,step=Math.max(1,Math.round(6/(k*st))),bb=I.head.T.bb;
    if(bb[2]*k+V.tx<0||bb[0]*k+V.tx>W||bb[3]*k+V.ty<0||bb[1]*k+V.ty>H)return;
    for(var i=Math.floor(I.s0/st);i<=Math.min(T.n-1,I.s1/st);i+=step){var x=T.X[i]*k+V.tx,y=T.Y[i]*k+V.ty,r=T.R[i]*k;if(x<-20||y<-20||x>W+20||y>H+20)continue;
      var a=Math.floor((x-r)/OC),b=Math.floor((x+r)/OC),cc=Math.floor((y-r)/OC),d=Math.floor((y+r)/OC);for(var gx=a;gx<=b;gx++)for(var gy=cc;gy<=d;gy++)occ[gx+','+gy]=1}});xh('occ',occ,k,kz,OC);
  INS.forEach(function(I){if(!I.lab)return;var n=I.n;if(!act(n)||!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var L=(I.s1-I.s0)*k,T=I.head.T,rp=I.r1*k;
    var imp=(selN===n?1e6:SELSET[n.id]===1?1e5:SELSET[n.id]===2?5e4:HOV===n?2e4:0)+(I.f.plate&&I.f.key===n.id?3e4:0)+n.w*800+Math.min(L,400)*.6+Math.min(rp,14)*30-n.dep*4;
    if(L<20&&imp<5e4)return;if(I.f.plate){var b=I.f.bb,wp=(b[2]-b[0])*k;if(wp<260&&imp<5e4)return}
    if(T.bb[2]*k+V.tx<-40||T.bb[0]*k+V.tx>W+40||T.bb[3]*k+V.ty<-40||T.bb[1]*k+V.ty>H+40)return;
    cand.push({I:I,n:n,imp:imp,L:L})});xh('labs',cand,k,kz,selN);
  cand.sort(function(a,b){return b.imp-a.imp});if(cand.length>110)cand.length=110;
  var placed=[],segs=[],G={},GC=40,seen={};
  function gput(r,o){for(var gx=Math.floor(r[0]/GC);gx<=Math.floor(r[2]/GC);gx++)for(var gy=Math.floor(r[1]/GC);gy<=Math.floor(r[3]/GC);gy++)(G[gx+','+gy]=G[gx+','+gy]||[]).push(o)}
  function hitBox(r){for(var gx=Math.floor(r[0]/GC);gx<=Math.floor(r[2]/GC);gx++)for(var gy=Math.floor(r[1]/GC);gy<=Math.floor(r[3]/GC);gy++){var L=G[gx+','+gy];if(!L)continue;
      for(var i=0;i<L.length;i++){var q=L[i].r;if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])return true}}return false}
  function cross(a,b,c2,d){function o(p,q,r){return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])}return o(a,b,c2)*o(a,b,d)<0&&o(c2,d,a)*o(c2,d,b)<0}
  function segBox(a,b,r){if(Math.max(a[0],b[0])<r[0]||Math.min(a[0],b[0])>r[2]||Math.max(a[1],b[1])<r[1]||Math.min(a[1],b[1])>r[3])return false;
    var cs4=[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];for(var i=0;i<4;i++)if(cross(a,b,cs4[i],cs4[(i+1)%4]))return true;return a[0]>r[0]&&a[0]<r[2]&&a[1]>r[1]&&a[1]<r[3]}
  var lh=V.W<560?16:17,pad=3,mL=s[0]+6,mR=s[2]-6,mT=s[1]+4,mB=s[3]-4;
  cand.forEach(function(q){var I=q.I,n=q.n,txt=numMode?'00':(quiz&&!QR[n.id]?'?':n.n),w=numMode?20:(quiz&&!QR[n.id]?26:tw(c,font,txt)+8),h=numMode?20:lh+2,best=null,bc=1e9,prev=LB[n.id];
    var fbx=null;if(I.f.plate){for(var pq=0;pq<PLR.length;pq++)if(PLR[pq].f===I.f){var R0=PLR[pq].r;fbx=[R0[0]+7,R0[1]+7,R0[2]-7,R0[3]-7]}if(!fbx)return}
    var la=I.o.la!=null?I.o.la:.5,fr=[la,clamp(la-.18,.06,.94),clamp(la+.18,.06,.94),clamp(la-.34,.06,.94),clamp(la+.34,.06,.94)],dirs=[0,1,2,3,4,5],lens=numMode?[10,24,42,64]:[0,12,26,44,66];
    if(q.imp>=5e4)lens=lens.concat([90,120]);
    for(var fi=0;fi<fr.length;fi++){var p=instAt(I,fr[fi]),P=w2s(p.x,p.y),rp=Math.max(1.5,p.r*k),nx=-p.ty,ny=p.tx;
      if(P[0]<mL||P[0]>mR||P[1]<mT||P[1]>mB)continue;
      for(var di=0;di<dirs.length;di++){var ux,uy,d=dirs[di];
        if(d<2){var sg=d===0?1:-1;ux=nx*sg;uy=ny*sg}else if(d<4){var sg2=d===2?1:-1,a2=Math.atan2(ny*sg2,nx*sg2)+(d===2?.6:-.6);ux=Math.cos(a2);uy=Math.sin(a2)}else{ux=d===4?1:-1;uy=0}
        for(var li=0;li<lens.length;li++){var Ln=lens[li],e=rp+2+Ln,qx=P[0]+ux*e,qy=P[1]+uy*e,r;
          if(numMode){r=[qx+ux*11-10,qy+uy*11-10,qx+ux*11+10,qy+uy*11+10]}
          else if(ux>.35)r=[qx+1,qy-h/2,qx+1+w,qy+h/2];else if(ux<-.35)r=[qx-1-w,qy-h/2,qx-1,qy+h/2];else if(uy>0)r=[qx-w/2,qy+1,qx+w/2,qy+1+h];else r=[qx-w/2,qy-1-h,qx+w/2,qy-1];
          if(r[0]<mL||r[2]>mR||r[1]<mT||r[3]>mB)continue;
          if(fbx){if(r[0]<fbx[0]||r[2]>fbx[2]||r[1]<fbx[1]||r[3]>fbx[3])continue}else if(boxIn(r,PLR))continue;if(boxIn(r,TITR)||boxIn(r,RINGR))continue;
          var rr=[r[0]-pad,r[1]-pad,r[2]+pad,r[3]+pad];if(hitBox(rr)||inUI(r[0],r[1],r[2],r[3]))continue;
          var A=[P[0]+ux*(rp+.5),P[1]+uy*(rp+.5)],B=[qx,qy],bad=false;
          if(Ln>0){for(var si=0;si<segs.length;si++){if(cross(A,B,segs[si][0],segs[si][1])){bad=true;break}}if(!bad)for(var pi=0;pi<placed.length;pi++)if(segBox(A,B,placed[pi].r)){bad=true;break}}
          if(bad)continue;
          var ov=0;for(var gx=Math.floor(r[0]/OC);gx<=Math.floor(r[2]/OC);gx++)for(var gy=Math.floor(r[1]/OC);gy<=Math.floor(r[3]/OC);gy++)if(occ[gx+','+gy])ov++;
          var cost=Ln*.55+ov*(numMode?4:3.2)+fi*5+(d<2?0:d<4?6:9)+(prev&&prev.fi===fi&&prev.d===d&&prev.li===li?-14:0)+(uy<-.5?2:0);
          if(cost<bc){bc=cost;best={r:r,A:A,B:B,fi:fi,d:d,li:li,ux:ux,uy:uy,Ln:Ln,w:w,h:h,txt:txt,W0:[p.x,p.y],P0:P,ov:ov}}
          if(ov===0&&Ln===0)break}}}
    if(!best)return;
    /* podpis, który musiałby leżeć na cudzych naczyniach, pomijamy (pojawi się po przybliżeniu) */
    if(q.imp<3e4&&!numMode&&best.ov>.62*(Math.floor(best.r[2]/OC)-Math.floor(best.r[0]/OC)+1)*(Math.floor(best.r[3]/OC)-Math.floor(best.r[1]/OC)+1))return;
    placed.push({r:best.r});gput([best.r[0]-pad,best.r[1]-pad,best.r[2]+pad,best.r[3]+pad],{r:[best.r[0]-pad,best.r[1]-pad,best.r[2]+pad,best.r[3]+pad]});if(best.Ln>0)segs.push([best.A,best.B]);
    best.n=n;best.I=I;best.imp=q.imp;best.al=prev?prev.al:0;seen[n.id]=best;LB[n.id]=best});
  var list=[];for(var id in seen)list.push(seen[id]);
  if(numMode){list.sort(function(a,b){return a.n.ord0-b.n.ord0});list.forEach(function(L,i){L.num=i+1});NUMS=list.map(function(L){return L.n});if(now-LEGT>250){LEGT=now;legend()}}
  for(var id3 in LB)if(!seen[id3]){if(!numMode&&!RM&&LB[id3].al>.3){DY.push(LB[id3])}delete LB[id3]}
  drawLabs(c,list,now,selN,numMode,false);drawDying(c)}
/* podpisy, które zniknęły z układu, gasną przez ~0,15 s zamiast znikać od razu */
var DY=[];function drawDying(c){var keep=[];DY.forEach(function(L){L.al-=V.ovCost>8?1:.25;if(L.al<=0)return;keep.push(L);c.save();c.globalAlpha=L.al*(L.dim?.5:1);c.font=labFont();c.textBaseline='middle';c.textAlign='left';
    var r=L.r,tx=r[0]+4,ty=(r[1]+r[3])/2+.5;if(L.Ln>0){c.strokeStyle=C.s.eng;c.lineWidth=.85;c.beginPath();c.moveTo(L.A[0],L.A[1]);c.lineTo(L.B[0],L.B[1]);c.stroke()}
    if(!ST.quiz){c.lineJoin='round';c.strokeStyle=cs(C.paper,.92);c.lineWidth=4;c.strokeText(L.txt,tx,ty);c.fillStyle=C.s.ink;c.fillText(L.txt,tx,ty)}c.restore()});DY=keep;if(DY.length)V.anim=1}
/* rysowanie podpisów (z płynnym pojawianiem) */
function drawLabs(c,list,now,selN,numMode,frozen,adv){
  if(!frozen){QZN.a=0;QZN.b=0}
  list.forEach(function(L){var n=L.n,st=LB[n.id];if(!frozen||adv){st.al=Math.min(1,(st.al||0)+(RM||V.ovCost>8?1:.2));if(st.al<1)V.anim=1}var al=st.al,isSel=selN===n,dim=selN&&!SELSET[n.id];st.dim=dim;if(dim)al*=.5;
    c.save();c.globalAlpha=al;
    var dot=L.A,ink=isSel?PAL(n).ink:C.s.eng;
    if(L.Ln>0||numMode){c.strokeStyle=ink;c.lineWidth=isSel?1.2:.85;c.beginPath();c.moveTo(dot[0],dot[1]);c.lineTo(L.B[0],L.B[1]);c.stroke()}
    if(L.Ln>0||numMode){c.fillStyle=ink;c.beginPath();c.arc(dot[0]-L.ux*1.2,dot[1]-L.uy*1.2,isSel?2.4:1.9,0,7);c.fill()}
    var r=L.r;
    if(numMode){var cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2;c.beginPath();c.arc(cx,cy,9.6,0,7);c.fillStyle=C.s.surf;c.fill();c.lineWidth=isSel?1.8:1.15;c.strokeStyle=isSel?C.s.deep:C.s.ink;c.stroke();
      c.fillStyle=isSel?C.s.deep:C.s.ink;c.font='600 '+(L.num>99?9.5:11)+'px '+SER;c.textAlign='center';c.textBaseline='middle';c.fillText(String(L.num),cx,cy+.5)}
    else if(ST.quiz&&!QR[n.id]){if(!frozen)QZN.b++;c.beginPath();rr(c,r[0],r[1],r[2]-r[0],r[3]-r[1],7);c.fillStyle=C.s.surf;c.fill();c.lineWidth=1.1;c.strokeStyle=C.s.deep;c.stroke();
      c.fillStyle=C.s.deep;c.font='700 13px '+FAM;c.textAlign='center';c.textBaseline='middle';c.fillText('?',(r[0]+r[2])/2,(r[1]+r[3])/2+.5)}
    else{if(ST.quiz&&!frozen){QZN.a++;QZN.b++}c.font=labFont();c.textBaseline='middle';c.textAlign='left';var tx=r[0]+4,ty=(r[1]+r[3])/2+.5;
      c.lineJoin='round';c.strokeStyle=cs(C.paper,.92);c.lineWidth=4;c.strokeText(L.txt,tx,ty);c.fillStyle=isSel?PAL(n).ink:(ST.quiz?C.s.deep:C.s.ink);c.fillText(L.txt,tx,ty)}
    c.restore();HITS.push({t:'lab',n:n,r:[r[0]-3,r[1]-3,r[2]+3,r[3]+3]})});
  if(ST.quiz&&!frozen)quizBar()}
function boxIn(r,L){for(var i=0;i<L.length;i++){var q=L[i].r||L[i];if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])return true}return false}
function rr(c,x,y,w,h,r){c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}


/* ---------- podświetlenie wybranego naczynia: osobne płótno nad kaflami (.mt-hl, dwa bufory z przenikaniem 150 ms), rysowane
   przy zmianie wyboru i po zatrzymaniu kamery, w ruchu tylko przesuwane/skalowane przez kompozytor. Rycina w kaflach się nie zmienia:
   – pozostałe naczynia układu czynnego cofają się ku papierowi (zmywka: jednolita warstwa papieru o obniżonym nasyceniu tylko na
     ich obrysach – narządy zostają, jak są; kreskowanie prześwituje, barwa gaśnie),
   – droga krwi do/od serca: ciemniejszy kontur i cienka ciągła kreska osi, gałęzie/dopływy wyboru: lekki nalot barwy,
   – wybrane naczynie (wszystkie wystąpienia: ciało i tablice): własne kreskowanie z kafla + ostry ciemny kontur i ciepła poświata
     papieru wokół (szerokość w px ekranu, więc czytelne i na przeglądzie, i w zbliżeniu); pierścień tablicy z wyborem wyróżniony.
   Trzy warianty (ST.hl 1..3, hak __mapaTetnic.hl(n)); najechanie myszą – osobne płótno .mt-hv, łagodna wersja wariantu. ---------- */
var HL={dirty:1,cv:[],cur:0,cam:null,t:0,on:0,mx:0,my:0,hid:0},HV={c:null,n:null,cam:null};
/* warianty: w – zmywka (alfa), wc – barwa zmywki (papier→szarość), br – gałęzie, pa – droga, se – wybór */
var HLV=[
  {name:'Sztych: ostry kontur + ciepła poświata papieru',w:.56,wc:.10,br:{tint:.13,cw:.8,ca:.42},pa:{cw:1.05,ca:.6,ax:1.25,axa:.8},se:{glow:[[2.3,.42],[1.3,.8]],gw:[7,13],gc:'warm',cw:1.9,ink:.45}},
  {name:'Rytownik: podwójna linia, bez poświaty',w:.66,wc:.3,br:{tint:0,dash:[1.6,2.6],cw:1,ca:.75},pa:{cw:1.2,ca:.72,ax:1.1,axa:.75,axd:[5,3.5]},se:{casing:[7.6,4.4],cw:1.5,ink:.55}},
  {name:'Akwarela: barwny rozmyty nalot',w:.42,wc:.04,br:{tint:.2,cw:0,ca:0},pa:{cw:1.1,ca:.55,ax:0,axa:0,soft:[6,.16]},se:{glow:[[3.4,.2],[2.2,.3],[1.2,.5]],gw:[8,16],gc:'hue',cw:1.2,ink:.15}}];
function hlVar(){return HLV[(ST.hl||1)-1]||HLV[0]}
/* płótna podświetlenia: zwykłe płótna 2D z puli (40_view.js: gxNew/gxSize), przydzielane dopiero przy pierwszym wyborze naczynia;
   rozdzielczość najwyżej 1,5 px urządzenia na px (poświata i zmywka są miękkie; kontur nadal ostry), margines 8%; rozmiar CSS
   elementu = piksele płótna / devicePixelRatio (warstwa kompozytora nie większa niż samo płótno), reszta skali w transformacji */
function hlInit(){if(HL.cv.length)return;for(var i=0;i<2;i++){var c=gxNew('mt-hl','hl-'+i);c.style.opacity='0';V.lay.parentNode.insertBefore(c,V.ov);HL.cv.push(c)}}
function hlGeo(W,H,d){d=d||GX.sh;var mx=Math.round(Math.min(W*.08,120)),my=Math.round(Math.min(H*.08,120));return [d,mx,my,Math.round((W+2*mx)*d),Math.round((H+2*my)*d)]}
function hlPx(W,H,d){var g=hlGeo(W,H,d);return g[3]*g[4]}
function hlSize(){if(!HL.cv.length)return true;var g=hlGeo(V.W,V.H);HL.d=g[0];HL.mx=g[1];HL.my=g[2];HL.pw=g[3];HL.ph=g[4];hvSize();return HL.al?hlAlloc():true}
function hlAlloc(){var ok=true,ch=false;HL.cv.forEach(function(c){if(c._ok&&c.width===HL.pw&&c.height===HL.ph)return;ch=true;if(!gxSize(c,HL.pw,HL.ph))ok=false;
    c.style.width=(HL.pw/GX.dr)+'px';c.style.height=(HL.ph/GX.dr)+'px';c.style.left=-HL.mx+'px';c.style.top=-HL.my+'px';c.style.opacity='0';sty(c,'visibility','hidden')});
  if(ch){HL.dirty=1;HL.cam=null;HL.on=0}HL.al=ok?1:0;return ok}
function hlFree(){HL.cv.forEach(function(c){gxFree(c);c.style.opacity='0';sty(c,'visibility','hidden')});HL.hz=null;HL.al=0;HL.cam=null;HL.on=0;HL.dirty=1}
function hvSize(){if(!HV.c)return;if(gxSize(HV.c,V.W*GX.so,V.H*GX.so)){HV.c.style.width=V.W+'px';HV.c.style.height=V.H+'px'}}
/* obrys wystąpienia bez otwartych końców (styk z pniem rodzica / następnym członem łańcucha nie dostaje kreski w poprzek) */
function instOutline(I,kz){var H=I.head,m=chainM(H,kz),key='o'+m+'|'+infKey(kz);I.BP=I.BP||{};var E=I.BP[key];if(E){E.u=CG;return E}var T=mkTube(H,Math.max(1,m),kz),last=I.ci===m-1;
  var n=T.n,st=T.st,i0=clamp(Math.floor(I.s0/st),0,n-1),i1=clamp(Math.ceil(Math.min(I.s1,T.len)/st),0,n-1),c0=!H.par&&I.ci===0&&T.e0!=='open',c1=last&&T.e1!=='open',P=new Path2D(),i,A=new Path2D();
  P.moveTo(T.X[i0]-T.TY[i0]*T.R[i0],T.Y[i0]+T.TX[i0]*T.R[i0]);for(i=i0+1;i<=i1;i++)P.lineTo(T.X[i]-T.TY[i]*T.R[i],T.Y[i]+T.TX[i]*T.R[i]);
  if(c1){var cp=T.cap(n-1,1);for(i=0;i<cp.length;i+=2)P.lineTo(cp[i],cp[i+1]);P.lineTo(T.X[i1]+T.TY[i1]*T.R[i1],T.Y[i1]-T.TX[i1]*T.R[i1])}
  else P.moveTo(T.X[i1]+T.TY[i1]*T.R[i1],T.Y[i1]-T.TX[i1]*T.R[i1]);
  for(i=i1-1;i>=i0;i--)P.lineTo(T.X[i]+T.TY[i]*T.R[i],T.Y[i]-T.TX[i]*T.R[i]);
  if(c0){var cq=T.cap(0,-1);for(i=0;i<cq.length;i+=2)P.lineTo(cq[i],cq[i+1]);P.closePath()}
  /* oś */
  A.moveTo(T.X[i0],T.Y[i0]);for(i=i0+1;i<=i1;i++)A.lineTo(T.X[i],T.Y[i]);
  I.BP[key]={P:P,A:A,thin:T.rm*kz<.95,u:CG};GEON++;return I.BP[key]}
function plateRect(f,k){var g=5/k,b=f.bb;return [b[0]+g,b[1]+g,b[2]-b[0]-2*g,b[3]-b[1]-2*g]}
/* wystąpienia widoczne w prostokącie świata wr, pogrupowane wg ramki (tablice przycinane do wnętrza) */
function visInst(kz,wr,f){var G={};INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz))return;var b=I.head.T.bb;if(!bbHit(b,wr))return;if(f&&!f(I))return;
    var key=I.f.plate?I.f.id:'_';(G[key]||(G[key]={f:I.f.plate?I.f:null,L:[]})).L.push(I)});return G}
function eachGroup(c,G,k,fn){for(var q in G){var g=G[q];c.save();if(g.f){var r=plateRect(g.f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip()}fn(g.L);c.restore()}}
function inkOf(P,t){return cs(mixc(C.ink,P.deep,t))}
function glowCol(v,P,a){return v.se.gc==='hue'?cs(mixc(P.base,C.surf,.38),a):cs(mixc([255,249,232],C.surf,.7),a)}
/* zawartość warstwy wyboru dla kamery cam (k, tx, ty); zwraca, czy coś narysowano */
function hlDraw(dst,cam){var t0=performance.now(),drew=hlPaint(dst._x,cam),ms=performance.now()-t0;HL.cost=HL.cost?HL.cost*.6+ms*.4:ms;return drew}
function hlPaint(c,cam){var cv=c.canvas,mx=HL.mx,my=HL.my,k=cam.k,kz=kzOf(V.z),sel=ST.sel&&BY[ST.sel];
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);if(!sel)return false;if(!IBY[sel.id])return !!xh('hl',c,cam,sel);
  var v=hlVar(),P=PAL(sel),wr=[(-mx-cam.tx)/k,(-my-cam.ty)/k,(V.W+mx-cam.tx)/k,(V.H+my-cam.ty)/k];
  var d=HL.d;c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));c.lineJoin='round';c.lineCap='round';
  /* 1. zmywka pozostałych naczyń: maska budowana w kolejności malowania ryciny (naczynie zmywane dodaje swój obrys, naczynie wyboru
     i narząd leżący wyżej go wycinają) – zmywka nie kładzie się na drogę krwi ani na narząd, który zasłania zmywane naczynie */
  washMask(c,cam,kz,wr,v);
  /* 2. gałęzie / dopływy wyboru: nalot barwy i delikatny kontur */
  var B=visInst(kz,wr,function(I){return SELSET[I.n.id]===2});
  eachGroup(c,B,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),PB=PAL(I.n);
    if(v.br.tint){c.fillStyle=cs(PB.base,v.br.tint);c.fill(instBody(I,kz).P)}
    if(v.br.cw){c.strokeStyle=cs(PB.deep,v.br.ca);c.lineWidth=v.br.cw/k;if(v.br.dash)c.setLineDash(v.br.dash.map(function(d){return d/k}));c.stroke(o.thin?o.A:o.P);c.setLineDash([])}})});
  /* 3. droga krwi: ciemniejszy kontur + kreska osi (ciągła przez wszystkie odcinki) */
  var A=visInst(kz,wr,function(I){return SELSET[I.n.id]===1&&I.n!==sel});
  eachGroup(c,A,k,function(L){L.forEach(function(I){var o=instOutline(I,kz);
    if(v.pa.soft){c.strokeStyle=cs(mixc(P.base,C.surf,.5),v.pa.soft[1]);c.lineWidth=(v.pa.soft[0]+(o.thin?2:0))/k;c.stroke(o.thin?o.A:o.P);c.globalCompositeOperation='destination-out';c.fill(instBody(I,kz).P);c.globalCompositeOperation='source-over'}
    if(!o.thin){c.strokeStyle=inkOf(P,.35);c.globalAlpha=v.pa.ca;c.lineWidth=v.pa.cw/k;c.stroke(o.P);c.globalAlpha=1}
    if(v.pa.ax||o.thin){c.strokeStyle=cs(mixc(P.deep,P.base,.25),o.thin?.9:v.pa.axa);c.lineWidth=(o.thin?1.6:v.pa.ax)/k;if(v.pa.axd&&!o.thin)c.setLineDash(v.pa.axd.map(function(d){return d/k}));c.stroke(o.A);c.setLineDash([])}})});
  /* 4. wybrane naczynie: poświata / podwójna linia, wycięcie ciała (kreskowanie z kafla zostaje), ostry kontur */
  var S=visInst(kz,wr,function(I){return I.n===sel}),se=v.se;
  eachGroup(c,S,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),bd=instBody(I,kz).P,path=o.thin?o.A:o.P,rpx=I.head.T.rm*k,thin=o.thin;
    if(se.glow){var gw=clamp(rpx*.45+se.gw[0],se.gw[0],se.gw[1]);se.glow.forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=(gw*g[0]+(thin?2:0))/k;c.stroke(path)})}
    if(se.casing){c.strokeStyle=inkOf(P,se.ink);c.lineWidth=se.casing[0]/k;c.stroke(path);c.strokeStyle=cs(mixc(C.surf,C.paper,.5));c.lineWidth=se.casing[1]/k;c.stroke(path)}
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(bd);if(thin){c.lineWidth=Math.max(1.25,rpx*2+.5)/k;c.stroke(o.A)}c.globalCompositeOperation='source-over';
    if(thin){c.strokeStyle=inkOf(P,se.ink);c.lineWidth=Math.max(2,rpx*2+1.2)/k;c.stroke(o.A);c.strokeStyle=cs(P.base);c.lineWidth=Math.max(.8,rpx*2-.6)/k;c.stroke(o.A)}
    else{c.strokeStyle=inkOf(P,se.ink);c.lineWidth=se.cw/k;c.stroke(o.P)}})});
  /* 5. pierścień odsyłający do tablicy, w której jest wybór */
  FRL.forEach(function(f){if(!f.rw||!f.plate||!selInFrame(f))return;var q=f.rw,r=q[2];if(!bbHit([q[0]-r,q[1]-r,q[0]+r,q[1]+r],wr))return;
    c.strokeStyle=glowCol(HLV[0],P,.6);c.lineWidth=5/k;c.beginPath();c.arc(q[0],q[1],r,0,7);c.stroke();c.strokeStyle=cs(P.deep,.7);c.lineWidth=1.3/k;c.stroke()});
  return true}
function washMask(c,cam,kz,wr,v){var k=cam.k,seq=[],cv=c.canvas,i;
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz)||!bbHit(I.head.T.bb,wr))return;var b=instBody(I,kz).bb;if(!bbHit(b,wr))return;seq.push([I.head.pi,I,SELSET[I.n.id]?0:1,b])});
  var any=false;for(i=0;i<seq.length;i++)if(seq[i][2]){any=true;break}if(!any)return;
  ORG.forEach(function(o){if(!bbHit(o.bb,wr)||o.o.kmin&&kz<o.o.kmin||o.o.kmax&&kz>o.o.kmax||o.o.ph)return;seq.push([o.pi,o,2,o.bb])});
  seq.sort(function(a,b){return a[0]-b[0]});c.save();c.fillStyle=cs(mixc(mixc(C.paper,[198,192,184],1-v.wc),C.paper,.5));
  /* wycięcia tylko tam, gdzie wcześniej położono zmywkę (siatka 64 jedn. świata) – większość narządów leży pod naczyniami i nic nie wycina */
  var G={},GC=64;function gk(x,y){return Math.floor(x/GC)+','+Math.floor(y/GC)}
  function mark(b){for(var x=Math.floor(b[0]/GC);x<=Math.floor(b[2]/GC);x++)for(var y=Math.floor(b[1]/GC);y<=Math.floor(b[3]/GC);y++)G[x+','+y]=1}
  function hit(b){for(var x=Math.floor(b[0]/GC);x<=Math.floor(b[2]/GC);x++)for(var y=Math.floor(b[1]/GC);y<=Math.floor(b[3]/GC);y++)if(G[x+','+y])return true;return false}
  var mode='';for(i=0;i<seq.length;i++){var q=seq[i],w=q[2]===1;if(w)mark(q[3]);else if(!hit(q[3]))continue;var it=q[1],f=it.f,P=q[2]===2?(it.B?it.B.body:it.T.body):instBody(it,kz).P;
    var m=w?'source-over':'destination-out';if(m!==mode){c.globalCompositeOperation=m;mode=m}
    if(f.plate){c.save();var r=plateRect(f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip();c.fill(P);c.restore();mode=''}else c.fill(P)}
  /* krycie zmywki jednym przejściem (bez podwójnego krycia na skrzyżowaniach) */
  c.globalCompositeOperation='destination-in';c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(0,0,0,'+v.w+')';c.fillRect(0,0,cv.width,cv.height);c.restore()}
function selInFrame(f){var n=ST.sel&&BY[ST.sel];if(!n)return false;var L=IBY[n.id]||[];for(var i=0;i<L.length;i++)if(L[i].f===f)return true;return false}
function hlXf(c,cam){var s=V.k/cam.k,dx=HL.mx+V.tx-(HL.mx+cam.tx)*s,dy=HL.my+V.ty-(HL.my+cam.ty)*s;if(Math.abs(s-1)<1e-3){s=1;dx=Math.round(dx*DPR)/DPR;dy=Math.round(dy*DPR)/DPR}return 'translate3d('+dx.toFixed(2)+'px,'+dy.toFixed(2)+'px,0) scale('+(s*GX.dr/HL.d).toFixed(5)+')'}
/* w każdej klatce: zmiana treści – rysuj od razu i przenikaj; ruch – tylko transformacja; spoczynek po ruchu – przerysuj ostro */
/* płótno, które właśnie wygasło (przenikanie 150 ms), dostaje visibility:hidden – na ekranie składane jest tylko jedno płótno wyboru */
function hlHide(now){if(HL.hz&&now>=HL.hzT){if(HL.hz.style.opacity==='0')sty(HL.hz,'visibility','hidden');HL.hz=null}return !!HL.hz}
function hlShow(c,on){sty(c,'visibility',on?'visible':'hidden')}
/* later – podpisy przerysowane w tej klatce kosztownie: przerysowanie wyboru w następnej klatce (dwa długie zadania nie w jednej klatce) */
function hlFrame(now,mv,later){if(!HL.cv.length)return false;var on=!!(ST.sel&&BY[ST.sel]),cam={k:V.k,tx:V.tx,ty:V.ty},big=!!(CAM.fl&&CAM.fl.big),hz=hlHide(now);
  hvFrame(mv);
  if(!on&&!HL.on){HL.dirty=0;return hz}
  if(!HL.al){if(!on||HL.off)return false;if(!hlAlloc()){hlFree();if(GX.lad<GX.L.length-1)gxFail();else HL.off=1;return false}}
  if(big){if(!HL.hid){HL.hid=1;HL.cv.forEach(function(c){c.style.opacity='0';hlShow(c,0)});HL.hz=null}HL.dirty=HL.dirty||on;return false}
  var front=HL.cv[HL.cur],back=HL.cv[1-HL.cur];
  if((HL.dirty||HL.hid)&&later)return true;
  if(HL.dirty||HL.hid){var had=HL.on&&!HL.hid;HL.dirty=0;HL.hid=0;var drew=hlDraw(back,cam);HL.cam=cam;HL.t=now;
    back.style.transform=hlXf(back,cam);back.style.transition=RM?'none':'opacity .15s ease-out';front.style.transition=RM?'none':'opacity .15s ease-out';
    hlShow(back,drew);back.style.opacity=drew?'1':'0';front.style.opacity='0';HL.hz=front;HL.hzT=now+(RM?0:220);HL.cur=1-HL.cur;HL.on=drew?1:0;return true}
  if(!HL.cam)return false;
  var s=V.k/HL.cam.k,x0=V.tx-(HL.mx+HL.cam.tx)*s,y0=V.ty-(HL.my+HL.cam.ty)*s,cover=x0<=0&&y0<=0&&x0+s*(V.W+2*HL.mx)>=V.W&&y0+s*(V.H+2*HL.my)>=V.H;
  var same=Math.abs(s-1)<1e-4&&Math.abs(V.tx-HL.cam.tx)<.3&&Math.abs(V.ty-HL.cam.ty)<.3;
  if(same){front.style.transform=hlXf(front,HL.cam);return false}
  if(!mv&&Math.abs(s-1)<1e-3&&cover){front.style.transform=hlXf(front,HL.cam);return false}
  /* w ruchu przerysowanie tylko na urządzeniu, na którym trwa ono krótko (zmierzony koszt); inaczej dopiero po zatrzymaniu */
  if(!mv||((!cover||s<.72||s>1.38)&&now-HL.t>320&&(HL.cost||0)<8)){var drew2=hlDraw(back,cam);HL.cam=cam;HL.t=now;back.style.transition='none';front.style.transition='none';back.style.transform=hlXf(back,cam);
    hlShow(back,drew2);back.style.opacity=drew2?'1':'0';front.style.opacity='0';hlShow(front,0);HL.hz=null;HL.cur=1-HL.cur;return false}
  front.style.transform=hlXf(front,HL.cam);return false}
/* najechanie (mysz): łagodna wersja – cieńsza poświata i kontur, nazwa przy naczyniu, gdy brak jej podpisu */
/* płótno najechania tworzone przy pierwszym najechaniu myszą (od tej chwili liczone w budżecie); true – gotowe do rysowania.
   Rozszerzenia z własnym rysunkiem najechania (np. 70_odd.js) wołają hvEnsure() i rysują w HV.c._x */
function hvEnsure(){if(!HV.c){if(!HOV||!V.open||!GX.ok)return false;GX.mouse=1;HV.c=gxNew('mt-hv','hover');V.lay.parentNode.insertBefore(HV.c,V.ov);hvSize();gxBudget()}return !!HV.c._ok}
function hvDraw(){if(!hvEnsure())return;var c=HV.c._x,n=HOV;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,HV.c.width,HV.c.height);HV.n=n;HV.cam={k:V.k,tx:V.tx,ty:V.ty};
  if(!n||!act(n)||!IBY[n.id]||n.id===ST.sel){HV.c.style.opacity='0';return}var kz=kzOf(V.z),k=V.k,v=hlVar(),P=PAL(n),wr=[-V.tx/k,-V.ty/k,(V.W-V.tx)/k,(V.H-V.ty)/k],any=false;
  c.setTransform(DPR*k,0,0,DPR*k,DPR*V.tx,DPR*V.ty);c.lineJoin='round';c.lineCap='round';
  var G=visInst(kz,wr,function(I){return I.n===n});
  eachGroup(c,G,k,function(L){L.forEach(function(I){var o=instOutline(I,kz),path=o.thin?o.A:o.P;any=true;
    c.strokeStyle=glowCol(v,P,v.se.gc==='hue'?.3:.75);c.lineWidth=(o.thin?7:8)/k;c.stroke(path);
    c.globalCompositeOperation='destination-out';c.fill(instBody(I,kz).P);if(o.thin){c.lineWidth=Math.max(1.25,I.head.T.rm*k*2+.5)/k;c.stroke(o.A)}c.globalCompositeOperation='source-over';
    c.strokeStyle=inkOf(P,.4);c.globalAlpha=.9;c.lineWidth=(o.thin?1.1:1.4)/k;c.stroke(o.thin?o.A:o.P);c.globalAlpha=1})});
  if(any&&!LB[n.id]){var I=homeInst(n),p=instAt(I,I.o.la!=null?I.o.la:.5),q=w2s(p.x,p.y);if(q[0]>0&&q[0]<V.W&&q[1]>0&&q[1]<V.H){c.setTransform(DPR,0,0,DPR,0,0);
    c.font=labFont();c.textBaseline='middle';var x=q[0]+p.r*k+8,y=q[1];c.lineJoin='round';c.strokeStyle=cs(C.paper,.95);c.lineWidth=4;c.strokeText(n.n,x,y);c.fillStyle=P.ink;c.fillText(n.n,x,y)}}
  HV.c.style.opacity=any?'1':'0'}
function hvFrame(mv){if(!HV.c)return;if(mv){if(HV.c.style.opacity!=='0')HV.c.style.opacity='0';HV.moved=1;return}if(HV.moved){HV.moved=0;if(HOV)hvDraw()}}
function hlSet(n){n=+n;if(!(n>=1&&n<=HLV.length))return ST.hl||1;ST.hl=n;HL.dirty=1;if(HOV)hvDraw();if(typeof save==='function')save();req();return n}


/* ---------- kamera: przesuwanie z bezwładnością (prędkość z ostatnich ~80 ms, tarcie jak w iOS), gumka na brzegach (sprężyna krytycznie
   tłumiona, ciągła prędkość), szczypanie zakotwiczone pod palcami z przesuwaniem i pędem, dwuklik / dwuklik z przeciąganiem (zoom jednym
   palcem), stuknięcie dwoma palcami (oddal), długie przytrzymanie, kółko przy kursorze, przeloty (van Wijk) przerywane dotykiem ---------- */
var CAM={fl:null,wz:null,ph:null,last:0},PTR={},NP=0,GES=null,LASTTAP=null,GS=null;
var SLOP_T=9,SLOP_M=3,DEC=.9975,DECZ=.994,SPW=.0135,VMAX=6,TAPMS=350,LPMS=480,DTMS=300,DTR=34;
function kLim(){var s=V.safe,fw=Math.max(40,s[2]-s[0])/(WB[2]-WB[0]),fh=Math.max(40,s[3]-s[1])/(WB[3]-WB[1]);return [Math.min(fw,fh)*.85,10]}
function fitK(b,pad){var s=V.safe,w=Math.max(40,s[2]-s[0]-2*pad),h=Math.max(40,s[3]-s[1]-2*pad);return Math.min(w/Math.max(1,b[2]-b[0]),h/Math.max(1,b[3]-b[1]))}
function camFor(b,pad,kmax){var s=V.safe,k=Math.min(fitK(b,pad==null?16:pad),kmax||6),cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;return {k:k,tx:(s[0]+s[2])/2-cx*k,ty:(s[1]+s[3])/2-cy*k}}
/* granice: środek bezpiecznego obszaru nie może wyjść poza świat */
function bounds(k){var s=V.safe,cx=(s[0]+s[2])/2,cy=(s[1]+s[3])/2,m=40,wx0=WB[0]-m,wx1=WB[2]+m,wy0=WB[1]-m,wy1=WB[3]+m,minTx,maxTx,minTy,maxTy,ww=(wx1-wx0)*k,wh=(wy1-wy0)*k,sw=s[2]-s[0],sh=s[3]-s[1];
  if(ww<=sw){minTx=maxTx=cx-(wx0+wx1)/2*k}else{minTx=s[2]-wx1*k;maxTx=s[0]-wx0*k}
  if(wh<=sh){minTy=maxTy=cy-(wy0+wy1)/2*k}else{minTy=s[3]-wy1*k;maxTy=s[1]-wy0*k}
  return [minTx,maxTx,minTy,maxTy]}
/* gumka jak w iOS: x' = (1 - 1/(x·0,55/d + 1))·d */
function rubber(v,a,b,d){if(v<a)return a-(1-1/((a-v)*.55/d+1))*d;if(v>b)return b+(1-1/((v-b)*.55/d+1))*d;return v}
function softK(k){var L=kLim();if(k<L[0])return L[0]*Math.pow(k/L[0],.35);if(k>L[1])return L[1]*Math.pow(k/L[1],.35);return k}
function zoomAt(sx,sy,f,soft){var L=kLim(),k=V.k*f;if(soft)k=softK(k);else k=clamp(k,L[0],L[1]);var w=s2w(sx,sy);V.k=k;V.tx=sx-w[0]*k;V.ty=sy-w[1]*k}
function sCenter(){var s=V.safe;return [(s[0]+s[2])/2,(s[1]+s[3])/2]}
/* fizyka po puszczeniu: pęd (tarcie DEC/ms), na brzegu sprężyna krytycznie tłumiona (ta sama prędkość – bez załamania ruchu), pęd zoomu */
function startPhys(vx,vy,vk,ax,ay){var c=sCenter();CAM.ph={vx:vx||0,vy:vy||0,vk:vk||0,ax:ax==null?c[0]:ax,ay:ay==null?c[1]:ay};CAM.last=performance.now();V.moving=1;req()}
function settle(ax,ay){startPhys(0,0,0,ax,ay)}
function physStep(dt){var P=CAM.ph,L=kLim(),lo=Math.log(L[0]),hi=Math.log(L[1]),w=SPW,h,n=Math.max(1,Math.ceil(dt/8)),hh=dt/n,i,done=true;
  for(i=0;i<n;i++){h=hh;
    /* zoom */
    var lk=Math.log(V.k),tg=lk<lo-1e-6?lo:lk>hi+1e-6?hi:null;
    if(P.vk||tg!=null){if(tg!=null){var wz=w*1.2;P.vk+=(-wz*wz*(lk-tg)-2*wz*P.vk)*h}else P.vk*=Math.pow(DECZ,h);var nl=lk+P.vk*h;
      if(tg==null&&(nl<lo||nl>hi)&&Math.abs(P.vk)<4e-4)nl=clamp(nl,lo,hi);zoomAt(P.ax,P.ay,Math.exp(nl)/V.k,true);
      if(Math.abs(P.vk)<1.5e-5&&(tg==null||Math.abs(nl-tg)<2e-4)){if(tg!=null)zoomAt(P.ax,P.ay,Math.exp(tg)/V.k,true);P.vk=0}else done=false}
    /* przesuwanie: osobno x i y */
    var b=bounds(V.k);
    var ax=axis(V.tx,P.vx,b[0],b[1],h,w),ay=axis(V.ty,P.vy,b[2],b[3],h,w);V.tx=ax[0];P.vx=ax[1];V.ty=ay[0];P.vy=ay[1];if(!ax[2]||!ay[2])done=false}
  if(done){CAM.ph=null;V.moving=0}return true}
function axis(x,v,a,b,h,w){var tg=x<a?a:x>b?b:null;
  if(tg!=null){v+=(-w*w*(x-tg)-2*w*v)*h;x+=v*h;if(Math.abs(x-tg)<.25&&Math.abs(v)<.01)return [tg,0,true];return [x,v,false]}
  v*=Math.pow(DEC,h);x+=v*h;if(Math.abs(v)<.008)return [x,0,true];return [x,v,false]}
/* przelot: gładkie oddalenie-przybliżenie (van Wijk i Nuij); big – daleki (podpisy i podświetlenie na chwilę gasną);
   dst – kafle celu, malowane przyrostowo w czasie lotu, żeby po dolocie nie było rozmycia */
function flyTo(c,dur,cb){if(!c||!(c.k>0)||!isFinite(c.k)||!isFinite(c.tx)||!isFinite(c.ty))return;CAM.ph=null;CAM.wz=null;var s=V.safe,sc=sCenter(),w0=s2w(sc[0],sc[1]),w1=[(sc[0]-c.tx)/c.k,(sc[1]-c.ty)/c.k],
    W0=(s[2]-s[0])/V.k,W1=(s[2]-s[0])/c.k,u1=Math.hypot(w1[0]-w0[0],w1[1]-w0[1]),rho=1.35;
  if(RM){V.k=c.k;V.tx=c.tx;V.ty=c.ty;CAM.fl=null;if(cb)cb();req();return}
  var Sx,fn;
  if(u1<1e-6||Math.abs(Math.log(W1/W0))>1e-6&&u1/Math.max(W0,W1)<.02){Sx=Math.abs(Math.log(W1/W0))/rho;fn=function(s){var w=W0*Math.exp(rho*s*(W1>W0?1:-1));var t=Sx?s/Sx:1;return [w0[0]+(w1[0]-w0[0])*t,w0[1]+(w1[1]-w0[1])*t,w]}}
  else{var b0=(W1*W1-W0*W0+rho*rho*rho*rho*u1*u1)/(2*W0*rho*rho*u1),b1=(W1*W1-W0*W0-rho*rho*rho*rho*u1*u1)/(2*W1*rho*rho*u1),
      r0=Math.log(Math.sqrt(b0*b0+1)-b0),r1=Math.log(Math.sqrt(b1*b1+1)-b1);Sx=(r1-r0)/rho;
    fn=function(s){var u=W0/(rho*rho)*Math.cosh(r0)*Math.tanh(rho*s+r0)-W0/(rho*rho)*Math.sinh(r0),w=W0*Math.cosh(r0)/Math.cosh(rho*s+r0),t=u/u1;return [w0[0]+(w1[0]-w0[0])*t,w0[1]+(w1[1]-w0[1])*t,w]}}
  if(!isFinite(Sx)||Sx<=0){V.k=c.k;V.tx=c.tx;V.ty=c.ty;if(cb)cb();req();return}
  var T=dur||clamp(Sx*520,320,1400),big=Math.abs(Math.log(c.k/V.k))>Math.log(2.6)||u1/Math.min(W0,W1)>1.6,dz=clamp(lvOf(c.k),-8,8);
  CAM.fl={t0:performance.now(),T:T,fn:fn,S:Sx,end:c,cb:cb,sc:sc,W:(s[2]-s[0]),big:big,dst:{z:dz,r:viewRect(dz,0,c)}};V.moving=1;req()}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function camStep(now){var busy=false,dt=clamp(now-(CAM.last||now),0,48);CAM.last=now;
  if(CAM.fl){var F=CAM.fl,t=clamp((now-F.t0)/F.T,0,1),p=F.fn(ease(t)*F.S),k=F.W/p[2];V.k=k;V.tx=F.sc[0]-p[0]*k;V.ty=F.sc[1]-p[1]*k;
    if(t>=1){V.k=F.end.k;V.tx=F.end.tx;V.ty=F.end.ty;CAM.fl=null;V.moving=0;if(F.cb)F.cb();
      /* obszar ryciny zmienił się w czasie lotu (arkusz, schemat) – wybrane naczynie dosunięte po dolocie */
      if(V.kvPend){V.kvPend=0;setTimeout(function(){if(ST.sel&&!CAM.fl&&!GES)keepVisible(BY[ST.sel])},0)}}busy=true}
  else if(CAM.wz){var W=CAM.wz,a=1-Math.exp(-dt/55),lk=Math.log(V.k),lt=Math.log(W.k),nk=Math.exp(lk+(lt-lk)*a);zoomAt(W.x,W.y,nk/V.k,false);
    if(Math.abs(lt-Math.log(V.k))<.002){zoomAt(W.x,W.y,W.k/V.k,false);CAM.wz=null;V.moving=0;settle(W.x,W.y)}busy=true}
  else if(CAM.ph){physStep(dt);busy=true}
  if(busy)V.dirty=1;return busy}
function stopCam(){CAM.fl=null;CAM.ph=null;CAM.wz=null}
function camSpeed(){var P=CAM.ph;return CAM.fl?9:P?Math.hypot(P.vx,P.vy)+Math.abs(P.vk)*300:0}

/* ---------- wskaźniki na scenie ---------- */
/* położenie sceny odczytywane przy pierwszym dotknięciu – układ strony nad mapą może się przesunąć po otwarciu (czcionki, pasek) */
function syncOff(){var r=V.in.getBoundingClientRect();V.ox=r.left;V.oy=r.top;V.oT=performance.now()}
function evT(e){var t=e.timeStamp;return t&&t<1e11?t:performance.now()}
/* prędkość: regresja liniowa z próbek z ostatnich 80 ms; palec zatrzymany > 60 ms przed puszczeniem – bez rzutu */
function velOf(S,now,j){if(S.length<2)return 0;var L=S[S.length-1];if(now-L[0]>60)return 0;
  /* próbki z tej samej chwili (dwa palce w jednej klatce) – zostaje ostatnia */
  var U=[];S.forEach(function(s){if(U.length&&U[U.length-1][0]===s[0])U[U.length-1]=s;else U.push(s)});
  var A=U.filter(function(s){return s[0]>=L[0]-80});if(A.length<2){if(U.length<2||L[0]-U[U.length-2][0]>200)return 0;A=U.slice(-2)}
  var n=A.length,tm=0,xm=0,st=0,sx=0,i;for(i=0;i<n;i++){tm+=A[i][0];xm+=A[i][j]}tm/=n;xm/=n;for(i=0;i<n;i++){var d=A[i][0]-tm;st+=d*d;sx+=d*(A[i][j]-xm)}return st>1e-6?sx/st:0}
function pushS(S,s){S.push(s);while(S.length>4&&s[0]-S[0][0]>240)S.shift()}
function ptsOf(){var ids=Object.keys(PTR).slice(0,2);return ids.map(function(i){return PTR[i]})}
function panStart(p,t,go){GES={m:'pan',id:p.id,x0:p.x,y0:p.y,tx0:V.tx,ty0:V.ty,go:go?1:0,off:[0,0],S:[[t,p.x,p.y]],t0:t,typ:p.typ}}
function pinchStart(t){var q=ptsOf(),a=q[0],b=q[1],cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;GES={m:'pinch',d0:Math.hypot(a.x-b.x,a.y-b.y)||1,k0:V.k,w:s2w(cx,cy),c:[cx,cy],t0:t,moved:0,S:[[t,Math.log(V.k),cx,cy]],two:t}}
function ptrsReset(){PTR={};NP=0;GES=null;clearTimeout(V.lpT);if(V.in)V.in.classList.remove('drag')}
function ptrDown(e){if(e.button>0)return;if(e.isPrimary&&NP>0){ptrsReset();settle()}var el=V.in,t=evT(e);if(!NP)syncOff();try{el.setPointerCapture(e.pointerId)}catch(_){}
  var x=e.clientX-V.ox,y=e.clientY-V.oy,typ=e.pointerType||'mouse',caught=camSpeed()>.08;
  PTR[e.pointerId]={id:e.pointerId,x:x,y:y,t:t,typ:typ};NP=Object.keys(PTR).length;stopCam();V.moving=0;clearTimeout(V.lpT);
  if(NP===1){var lt=LASTTAP;
    if(lt&&t-lt.t<DTMS&&Math.hypot(x-lt.x,y-lt.y)<(typ==='mouse'?8:DTR)){clearTimeout(lt.h);lt.dbl=1;LASTTAP=null;if(lt.chg&&typ!=='mouse')select(lt.prev,'silent');GES={m:'dtap',x0:x,y0:y,k0:V.k,w:s2w(x,y),t0:t,typ:typ,id:e.pointerId}}
    else{panStart(PTR[e.pointerId],t,false);GES.caught=caught;
      /* długie przytrzymanie (dotyk): pokaż naczynie pod palcem */
      if(typ!=='mouse'&&!caught)V.lpT=setTimeout(function(){if(GES&&GES.m==='pan'&&!GES.go&&NP===1){var I=hitUnder(x,y,typ);if(I){GES.lp=1;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}select(I.n.id,'tap')}}},LPMS)}}
  else if(NP===2){var wasDt=GES&&(GES.m==='dtap'||GES.m==='dz');pinchStart(t);if(wasDt)GES.two=0}
  el.classList.add('drag');hoverOff();req()}
function ptrMove(e){if(!NP&&!(performance.now()-V.oT<400))syncOff();var x=e.clientX-V.ox,y=e.clientY-V.oy;var P=PTR[e.pointerId];if(!P){hoverAt(x,y,e.pointerType);return}
  var t=evT(e);P.x=x;P.y=y;P.t=t;if(!GES)return;
  if(GES.m==='pan'&&GES.id===P.id){var dx=x-GES.x0,dy=y-GES.y0,dl=Math.hypot(dx,dy),slop=P.typ==='mouse'?SLOP_M:SLOP_T;
    if(!GES.go){if(dl<slop||GES.lp){pushS(GES.S,[t,x,y]);return}
      /* koniec strefy martwej bez skoku: mapa rusza od miejsca, w którym była; przesunięcie o strefę wygasa na kolejnych ~25 px */
      GES.go=1;clearTimeout(V.lpT);GES.off=[dx/dl*slop,dy/dl*slop];GES.lx=x;GES.ly=y}
    var md=Math.hypot(x-(GES.lx||x),y-(GES.ly||y)),ol=Math.hypot(GES.off[0],GES.off[1]);GES.lx=x;GES.ly=y;
    if(ol>0){var f=Math.max(0,ol-md*.4)/ol;GES.off[0]*=f;GES.off[1]*=f}
    var b=bounds(V.k);V.tx=rubber(GES.tx0+dx-GES.off[0],b[0],b[1],V.W*.5);V.ty=rubber(GES.ty0+dy-GES.off[1],b[2],b[3],V.H*.5);
    pushS(GES.S,[t,x,y]);req()}
  else if(GES.m==='pinch'&&NP>=2){var q=ptsOf(),a=q[0],c=q[1];if(P!==a&&P!==c)return;var d=Math.hypot(a.x-c.x,a.y-c.y)||1,cx=(a.x+c.x)/2,cy=(a.y+c.y)/2;
    var k=softK(GES.k0*d/GES.d0);if(Math.abs(d-GES.d0)>10||Math.hypot(cx-GES.c[0],cy-GES.c[1])>10)GES.moved=1;GES.c=[cx,cy];
    V.k=k;V.tx=cx-GES.w[0]*k;V.ty=cy-GES.w[1]*k;pushS(GES.S,[t,Math.log(k),cx,cy]);req()}
  else if((GES.m==='dtap'||GES.m==='dz')&&GES.id===P.id){var dy2=y-GES.y0;if(GES.m==='dtap'&&Math.abs(dy2)<(P.typ==='mouse'?SLOP_M:SLOP_T))return;GES.m='dz';
    /* zoom jednym palcem: w dół – przybliż, w górę – oddal; punkt drugiego stuknięcia stoi */
    var k2=softK(GES.k0*Math.exp(dy2*.0085));V.k=k2;V.tx=GES.x0-GES.w[0]*k2;V.ty=GES.y0-GES.w[1]*k2;req()}}
function ptrUp(e,cancel){var P=PTR[e.pointerId];if(!P)return;
  /* ostatnie położenie z samego puszczenia (ruch scalony z puszczeniem nie przepada – liczy się do prędkości) */
  if(!cancel&&isFinite(e.clientX)&&(Math.abs(e.clientX-V.ox-P.x)>.01||Math.abs(e.clientY-V.oy-P.y)>.01))try{ptrMove(e)}catch(_){}delete PTR[e.pointerId];NP=Object.keys(PTR).length;var t=evT(e);clearTimeout(V.lpT);
  var G=GES;
  if(G&&G.m==='pinch'){
    if(NP===1){/* zostaje jeden palec: przesuwanie od jego bieżącego miejsca (bez skoku); pęd szczypania pamiętany na wypadek zdjęcia drugiego palca zaraz potem */
      var rest=ptsOf()[0],pz={vk:velOf(G.S,t,1),vx:velOf(G.S,t,2),vy:velOf(G.S,t,3),c:G.c,t:t,moved:G.moved,two:G.two};panStart(rest,t,true);GES.pz=pz;GES.caught=true}
    else if(NP===0)endPinch(G,t,cancel);
    req();return}
  if(NP>0){req();return}
  V.in.classList.remove('drag');
  if(!G){V.moving=0;req();return}
  GES=null;
  if(cancel){settle();req();return}
  if(G.m==='dtap'){if(t-G.t0<DTMS+150)zoomBy(2,G.x0,G.y0);else settle();req();return}
  if(G.m==='dz'){settle(G.x0,G.y0);req();return}
  if(G.m==='pan'){
    if(G.pz&&t-G.pz.t<140&&Math.hypot(P.x-G.x0,P.y-G.y0)<SLOP_T){endPinch(G.pz,t,false,true);req();return}
    if(!G.go){if(!G.lp&&!G.caught&&t-G.t0<TAPMS&&!(G.pz)){var x=P.x,y=P.y,lt={x:x,y:y,t:t};LASTTAP=lt;lt.h=setTimeout(function(){if(LASTTAP===lt)LASTTAP=null},DTMS+20);lt.prev=ST.sel;V.tapT=P.typ;try{tapAt(x,y,P.typ)}finally{V.tapT=null}lt.chg=ST.sel!==lt.prev}
      settle();req();return}
    var vx=velOf(G.S,t,1),vy=velOf(G.S,t,2),sp=Math.hypot(vx,vy);if(sp>VMAX){vx*=VMAX/sp;vy*=VMAX/sp}
    if(sp<.05){vx=0;vy=0}startPhys(vx,vy,0);req()}}
/* koniec szczypania: stuknięcie dwoma palcami – oddal; inaczej pęd zoomu i przesunięcia środka, potem granice */
function endPinch(G,t,cancel,pz){V.in.classList.remove('drag');GES=null;var c=G.c||sCenter();
  if(!cancel&&!G.moved&&G.two&&t-G.two<300){zoomBy(1/2,c[0],c[1]);return}
  if(cancel){settle(c[0],c[1]);return}
  var vk=pz?G.vk:velOf(G.S,t,1),vx=pz?G.vx:velOf(G.S,t,2),vy=pz?G.vy:velOf(G.S,t,3);if(Math.abs(vk)<3e-4)vk=0;vk=clamp(vk,-.006,.006);
  var sp=Math.hypot(vx,vy);if(sp>VMAX){vx*=VMAX/sp;vy*=VMAX/sp}if(sp<.08){vx=0;vy=0}
  startPhys(vx,vy,vk,c[0],c[1])}
function hitUnder(x,y,typ){var w=s2w(x,y);return hitAt(w[0],w[1],V.k,kzOf(V.z),typ==='mouse'?9:17)}
function zoomBy(f,x,y){var L=kLim(),c0=sCenter();if(x==null){x=c0[0];y=c0[1]}var k=clamp(V.k*f,L[0],L[1]),w=s2w(x,y);
  var c={k:k,tx:x-w[0]*k,ty:y-w[1]*k},b=bounds(k);c.tx=clamp(c.tx,b[0],b[1]);c.ty=clamp(c.ty,b[2],b[3]);flyTo(c,300)}
function onWheel(e){e.preventDefault();if(!(performance.now()-V.oT<400))syncOff();var x=e.clientX-V.ox,y=e.clientY-V.oy,dy=e.deltaY,dx=e.deltaX;if(e.deltaMode===1){dy*=16;dx*=16}else if(e.deltaMode===2){dy*=V.H;dx*=V.H}
  CAM.fl=null;CAM.ph=null;
  if(!e.ctrlKey&&Math.abs(dx)>Math.abs(dy)*1.2&&Math.abs(dx)>1){var b=bounds(V.k);V.tx=clamp(V.tx-dx,b[0],b[1]);V.ty=clamp(V.ty-dy,b[2],b[3]);req();return}
  var f=Math.exp(-dy*(e.ctrlKey?.0105:.0019)),L=kLim(),base=CAM.wz?CAM.wz.k:V.k,k=clamp(base*f,L[0],L[1]);
  if(e.ctrlKey){CAM.wz=null;zoomAt(x,y,k/V.k,false);clearTimeout(V.wsT);V.moving=1;V.wsT=setTimeout(function(){V.moving=0;settle(x,y)},120);req();return}
  CAM.wz={k:k,x:x,y:y};V.moving=1;req()}
/* Safari na Macu: szczypanie gładzikiem przychodzi jako gesturestart/change (bez ctrl+kółko); na iPhonie/iPadzie te zdarzenia tylko
   blokujemy (powiększanie strony), bo szczypanie obsługują zdarzenia wskaźnika */
function gStart(e){e.preventDefault();if(NP||!V.open)return;syncOff();GS={k0:V.k,x:(e.clientX||0)-V.ox,y:(e.clientY||0)-V.oy};stopCam();V.moving=1}
function gChange(e){e.preventDefault();if(!GS||NP)return;zoomAt(GS.x,GS.y,softK(GS.k0*e.scale)/V.k,true);req()}
function gEnd(e){e.preventDefault();if(!GS)return;var g=GS;GS=null;V.moving=0;settle(g.x,g.y)}

/* ---------- schemat rozgałęzień („mini schemacik”): mała karta z ryciną-schematem w stylu rycin notatki (pień gruby, gałęzie cieńsze,
   małe podpisy, przerywane poziome linie orientacyjne z podpisem, zespolenia jako cienkie łuki). Zawsze pokazuje „gdzie jestem”:
   – z wyborem: wybrane naczynie (ognisko) z drogą do serca (oś; długie łańcuchy zwinięte: serce … dziadek → rodzic → ognisko),
     rodzeństwo jako krótkie odejścia w kolejności z danych, własne gałęzie / dopływy jeden poziom w głąb (z licznikiem głębszych);
   – bez wyboru: ognisko wyliczane z kamery po jej zatrzymaniu (długość na ekranie × kaliber × ranga, tablica w widoku), z histerezą.
   Układ liczony deterministycznie (wiersze: oś, odejścia, linie orientacyjne), SVG składane raz na zmianę ogniska – nic w klatkach.
   Dwustronne powiązanie: najechanie podświetla naczynie na rycinie, stuknięcie wybiera i dolatuje; strzałki chodzą po drzewie. ---------- */
var SX={el:null,body:null,svg:null,open:null,hist:[],auto:null,autoS:0,F:null,key:'',exp:{},T:0,lay:null,cur:null,ms:0,dev:'',maxH:300,W:0,stT:0,n:0,hov:null};
var SXKEY='naczyniarum:mapa-tetnic:schem';
var SXC=null,SXW={};
function sxTw(font,s){var k=font+'|'+s;if(SXW[k]==null){if(!SXC){var c=document.createElement('canvas');c.width=c.height=1;SXC=c.getContext('2d')}SXC.font=font;SXW[k]=SXC.measureText(s).width}return SXW[k]}
/* klasa urządzenia: telefon / tablet / komputer (pamięć zwinięcia osobno dla każdej) */
function sxDev(){return wide()?'desktop':(window.innerWidth>=600?'tablet':'phone')}
/* wymiary pisma zależnie od urządzenia (nigdy mniej niż 10 px na telefonie i 11 px na komputerze) */
function sxSz(dev){return dev==='phone'?{fs:12,fss:10.5,fsc:10.5,fsf:13,fsb:10,lh:1.24,row:22,ind:14,x0:11}:{fs:12.5,fss:11,fsc:11,fsf:13.5,fsb:11,lh:1.24,row:21,ind:15,x0:11}}
function sxFont(w,sz,it){return (it?'italic ':'')+w+' '+sz+'px '+FAM}
function lmkFor(v,at){for(var i=0;i<LMK.length;i++){var e=LMK[i];if(e.v===v&&e.at===at)return e}return null}
/* podział podpisu na wiersze (słowa; zbyt długie słowo – po łączniku, w ostateczności po znakach) */
var SXWR={};function sxWrap(s,font,w,maxL){var key=font+'|'+Math.round(w*4)+'|'+(maxL||0)+'|'+s;if(SXWR[key])return SXWR[key];return SXWR[key]=sxWrap0(s,font,w,maxL)}
function sxWrap0(s,font,w,maxL){var words=s.split(' '),L=[],cur='';
  function fit(t){return sxTw(font,t)<=w}
  for(var i=0;i<words.length;i++){var wd=words[i],t=cur?cur+' '+wd:wd;if(fit(t)){cur=t;continue}
    if(cur){L.push(cur);cur=''}
    while(!fit(wd)){var cut=-1,j;for(j=wd.length-1;j>0;j--){if(wd.charAt(j-1)==='-'&&fit(wd.slice(0,j))){cut=j;break}}
      if(cut<0){for(j=wd.length-1;j>0;j--)if(fit(wd.slice(0,j)+'-')){cut=j;break}if(cut<0)cut=1;L.push(wd.slice(0,cut)+'-');wd=wd.slice(cut);continue}
      L.push(wd.slice(0,cut));wd=wd.slice(cut)}
    cur=wd}
  if(cur)L.push(cur);if(maxL&&L.length>maxL){var keep=L.slice(0,maxL);keep[maxL-1]=L.slice(maxL-1).join(' ');return keep}return L}
function sxName(n){return n.n}
function sxHidden(n){return !!(ST.quiz&&n.art&&!QR[n.id]&&n.id!==ST.sel)}
function sxKids(n){return n._sxk||(n._sxk=kids(n))}
function sxCont(P,Q){var k=sxKids(P);return Q.u==='dalej'&&k[k.length-1]===Q}

/* ---------- model + układ: ognisko F, szerokość W, granice L (ile przodków, rodzeństwa, gałęzi), rozwinięcia ex ---------- */
function sxBuild(F,W,dev,L,ex){var t0=performance.now(),Z=sxSz(dev),VZ=F.sys==='v',OZ=F.sys==='o',rows=[],lm=[];
  var spine=pathOf(F).filter(function(q){return !q.g}),heart=spine[0]&&spine[0].typ==='serce'?spine[0]:null;
  var anc=spine.slice(heart?1:0,-1);if(F===heart)anc=[];
  /* zwinięcie długiej drogi: serce … (N) … ostatnie L.anc przodków */
  var hid=[];if(!ex.anc&&anc.length>L.anc){hid=anc.slice(0,anc.length-L.anc);anc=anc.slice(anc.length-L.anc)}
  function row(o){o.i=rows.length;rows.push(o);return o}
  var x=function(d){return Z.x0+d*Z.ind};
  function straight0(P,Q){return sxCont(P,Q)}
  /* serce */
  var hr=null,prev=null;
  if(heart){hr=row({t:'heart',n:heart,d:0,par:null,con:'none'});prev=hr}
  if(F===heart){hr.t='focus';hr.heart=1}
  if(hid.length){var er=row({t:'ell',d:(prev?prev.d:0),par:prev,con:prev?'straight':'none',nh:hid.length,hid:hid});prev=er}
  var chain=anc.concat(F===heart?[]:[F]),Prow=null;
  for(var ci=0;ci<chain.length;ci++){var S=chain[ci],realP=S.rp||S.p,isF=S===F,pr=prev,pn=pr&&pr.n;
    /* linia orientacyjna na styku z poprzednim naczyniem osi */
    if(pn&&pr.t!=='ell'){var e=lmkFor(S.id,'prox');if(!e){var e2=lmkFor(pn.id,'dist');if(e2){var ks=sxKids(pn),bi=ks.indexOf(BY[e2.before]),si=ks.indexOf(S);if(bi>=0&&si>=bi)e=e2}}if(e)lm.push(row({t:'lmk',e:e,d:0,x1:straight0(pn,S)?0:x(pr.d)+7}))}
    /* odejścia starszych przodków (główne pnie przed drogą) – tylko przy przodku, który nie jest rodzicem ogniska */
    var straight=pr?(pr.t==='ell'?!!(S.rp&&sxCont(S.rp,S)):pn?sxCont(pn,S):false):false;
    var d=pr?(straight?pr.d:pr.d+1):0;
    var r=row({t:isF?'focus':'anc',n:S,d:d,par:pr,con:pr?(straight?'straight':'elbow'):'none'});
    if(isF)break;
    var nx=chain[ci+1],ks2=sxKids(S),pi=ks2.indexOf(nx);
    if(nx===F){Prow=r;var before=ks2.slice(0,pi),after=ks2.slice(pi+1);r.sibA=after;
      var nb=ex.sib?before.length:Math.min(before.length,L.sib),na=ex.sib?after.length:Math.min(after.length,L.sib);
      var hb=before.length-nb;if(hb>0)row({t:'more',k:'sib',d:d+1,par:r,con:'stub',nh:hb,ids:before.slice(0,hb).map(function(q){return q.id})});
      before.slice(hb).forEach(function(c){row({t:'sib',n:c,d:d+1,par:r,con:'stub'})});
      r.na=na}
    else if(L.maj){var maj=ks2.slice(0,Math.max(0,pi)).filter(function(c){return c.w>=1}).slice(-L.maj);maj.forEach(function(c){row({t:'maj',n:c,d:d+1,par:r,con:'stub'})})}
    prev=r}
  var fr=rows.filter(function(q){return q.t==='focus'})[0];
  /* gałęzie / dopływy ogniska: strona, kolejność i długość z ryciny (sxSides); obie strony pnia, odejścia nieparzyste „do przodu” */
  var GS=sxSides(F),K0=GS.list,nk0=ex.kids?K0.length:Math.min(K0.length,K0.length>L.kids?L.kids-1:L.kids),eD=lmkFor(F.id,'dist'),shownK=[];
  /* nadmiar: chowane najpierw drobne odejścia (bez dalszych gałęzi, ranga 0, nie końcowe) – pień, przedłużenie i podział zostają */
  var hidK=[];if(nk0<K0.length){var pr0=K0.map(function(it,i){var c=it.c;return [(it.side==='C'||it.at>=.95?100:0)+(c.w||0)*10+Math.min(5,sxKids(c).length)+(it.side==='B'||it.side==='M'?1:0),i]});
    pr0.sort(function(a,b){return a[0]-b[0]||b[1]-a[1]});var drop={};pr0.slice(0,K0.length-nk0).forEach(function(z){drop[z[1]]=1});hidK=K0.filter(function(it,i){return drop[i]});K0=K0.filter(function(it,i){return !drop[i]})}
  var K=K0.concat(hidK),nk=K0.length;
  var bP=-1;if(eD){var ba=null;K.forEach(function(it){if(it.c.id===eD.before)ba=it.at});if(ba!=null)for(var q0=0;q0<K0.length;q0++)if(K0[q0].at>=ba-.02){bP=q0;break}if(bP<0&&ba!=null)bP=K0.length}
  fr.hasK=K.length>0;fr.two=GS.two;fr.GS=GS;
  var hd={L:GS.hdr.L,R:GS.hdr.R};if((!GS.mid||GS.best!=='body')&&!GS.limb){hd={L:'',R:''};['L','R'].forEach(function(S){var gs={},n=0;K0.forEach(function(it){if(it.side!==S&&!(it.side==='B'&&it.ls===S)&&!(S==='R'&&it.side==='M'))return;n++;gs[it.c.p&&it.c.p.g?it.c.p.n:'']=1});var k=Object.keys(gs);if(n&&k.length===1&&k[0])hd[S]=k[0]})}
  if(GS.two&&nk&&(hd.L||hd.R))row({t:'hdr',hL:hd.L,hR:hd.R,par:null,d:fr.d+1});fr.hd=hd;
  var lft=function(z){return z.side==='L'},rgt=function(z){return z.side==='R'||z.side==='M'};
  function subs(r,it){var gk=sxKids(it.c);if(L.sub&&GS.two&&(it.side==='L'||it.side==='R'||it.side==='B')&&gk.length>=1&&gk.length<=2&&gk.every(function(g){return !sxKids(g).length})){r.subs=1;gk.forEach(function(g){row({t:'sub',n:g,d:fr.d+2,par:r,con:'sub',side:it.ls||it.side})})}}
  function kr(it,share){shownK.push(it.c.id);return row({t:'kid',n:it.c,d:fr.d+1,par:fr,con:'stub',side:it.side,at:it.at,lenL:it.lenL,lenR:it.lenR,mirror:it.mirror,ls:it.ls,share:share})}
  for(var k=0;k<nk;k++){var it=K[k];
    if(bP>=0&&k===bP){lm.push(row({t:'lmk',e:eD,d:0,x1:-1}));bP=-2}
    /* para po przeciwnych stronach na tej samej wysokości – jeden wiersz (gałęzie drugiego rzędu pod nim) */
    var nx=k+1<nk&&k+1!==bP?K[k+1]:null,pair=nx&&(lft(it)&&rgt(nx)||rgt(it)&&lft(nx))&&Math.abs(it.at-nx.at)<.06;
    var r1=kr(it,null);if(pair){var r2=kr(nx,r1);r1.paired=1;k++;subs(r1,it);subs(r2,nx)}else subs(r1,it)}
  if(nk<K.length){if(bP>=nk){lm.push(row({t:'lmk',e:eD,d:0,x1:-1}));bP=-2}row({t:'more',k:'kids',d:fr.d+1,par:fr,con:'stub',side:'R',nh:K.length-nk,ids:K.slice(nk).map(function(q){return q.c.id})})}
  /* zespolenia ogniska: łuk do partnera, gdy jest na schemacie; inaczej krótkie odejście z nazwą partnera */
  var zs=(F.zesp||[]).map(function(id){return BY[id]}).filter(Boolean);(F.c||[]).forEach(function(c){if(c.typ==='kolo')zs.push(c)});
  var arcs=[];zs.forEach(function(z){var at=null;for(var i=0;i<rows.length;i++)if(rows[i].n===z&&rows[i].t!=='grp'){at=rows[i];break}
    if(at&&z.typ!=='kolo')arcs.push([fr,at]);else row({t:'zesp',n:z,d:fr.d+1,par:fr,con:'dash',side:'R'})});
  /* rodzeństwo po ognisku (pień rodzica biegnie dalej obok poddrzewa ogniska) */
  if(Prow&&Prow.sibA){var aft=Prow.sibA,na2=Prow.na;aft.slice(0,na2).forEach(function(c){row({t:'sib',n:c,d:Prow.d+1,par:Prow,con:'stub'})});
    if(na2<aft.length)row({t:'more',k:'sib',d:Prow.d+1,par:Prow,con:'stub',nh:aft.length-na2,ids:aft.slice(na2).map(function(q){return q.id})})}
  /* ---- pomiar i położenie wierszy ---- */
  var dmax=0;rows.forEach(function(q){if(q.d>dmax)dmax=q.d;q.cx=x(q.d)});var gut=arcs.length?14:0,y=6,lhm=Z.fs*Z.lh,tb=[];
  /* pień ogniska: przy odejściach na obie strony – pośrodku karty; lewa kolumna zaczyna się za pniem rodzica, jeśli ten biegnie dalej */
  var sibAfter=!!(Prow&&Prow.sibA&&Prow.sibA.length),lim0=sibAfter?x(Prow.d)+9:4,xc=x(fr.d);
  /* szerokość lewej kolumny: najdłuższy jednowierszowy podpis po lewej (najwyżej 44% miejsca), reszta dla prawej */
  if(fr.two){var lw=0,lmax=0,av=W-gut-lim0;rows.forEach(function(q){if(q.par!==fr||!q.n)return;var ls=q.side==='L'||q.side==='B'&&q.ls==='L';var sL=q.lenL?clamp(9+7.5*Math.log2(1+q.lenL/18),12,30):17;if(q.side==='L'||q.side==='B')lmax=Math.max(lmax,sL);
      if(ls){var cnt0=sxKids(q.n).length,fnt=sxFont(550,Z.fs,false),nm=sxHidden(q.n)?'?':q.n.n,full=sxTw(fnt,nm),wd=Math.max.apply(null,nm.split(/[ ]|(?<=-)/).map(function(w){return sxTw(fnt,w)}));lw=Math.max(lw,Math.min(full,Math.max(wd,av*.3))+(cnt0?sxTw(sxFont(700,Z.fsb,false),String(cnt0))+13:0))}});
    rows.forEach(function(q){if(q.t==='sub'&&(q.side==='L'))lw=Math.max(lw,Math.min(sxTw(sxFont(500,Z.fss,false),q.n.n),av*.3)+16)});
    if(fr.hd&&fr.hd.L)lw=Math.max(lw,sxTw(sxFont(550,Z.fss,true),fr.hd.L)-lmax+4);
    var rmax=0;rows.forEach(function(q){if(q.par===fr&&(q.side==='R'||q.side==='B'))rmax=Math.max(rmax,q.lenR?clamp(9+7.5*Math.log2(1+q.lenR/18),12,30):17)});
    xc=Math.round(lim0+Math.min(Math.max(lw,8),av*.44)+lmax+8);
    /* prawa kolumna nie węższa niż ~38% miejsca */xc=Math.min(xc,Math.round(W-gut-4-rmax-6-av*.38));xc=Math.max(xc,x(fr.d),lim0+lmax+40)}
  fr.cx=xc;
  rows.forEach(function(q){if(q.par===fr&&q.t!=='sub')q.cx=xc});
  function sl(len){return len?clamp(9+7.5*Math.log2(1+len/18),12,30):17}
  rows.forEach(function(q){var n=q.n,font,fs,txt,it=false,maxW,xT;
    if(q.t==='hdr'){fs=Z.fss;font=sxFont(550,fs,true);q.font=font;q.fs=fs;var lh0=fs*Z.lh;q.top=y;q.h=lh0+4;q.anchor=y+q.h/2;q.lh=lh0;q.hw=[q.hL?sxTw(font,q.hL):0,q.hR?sxTw(font,q.hR):0];q.hx=[xc-12,xc+12];y+=q.h;return}
    if(q.t==='lmk'){if(q.x1===-1)q.x1=fr.two?lim0:x(fr.d)-3;fs=Z.fsc;font=sxFont(500,fs,true);var xl=Math.max(x(Math.min(dmax,fr.d+1)),q.i>fr.i?xc:0)+10,mw=Math.max(80,W-4-xl-gut);q.lines=sxWrap(q.e.cap,font,mw,3);q.font=font;q.fs=fs;
      var lh=fs*Z.lh;q.top=y;q.h=5+q.lines.length*lh+3;q.ly=y+2.5;q.anchor=q.ly;q.lw=q.lines.map(function(s){return sxTw(font,s)});q.tx=W-4-gut;q.lh=lh;y+=q.h;return}
    if(q.t==='heart'||q.t==='anc'||q.t==='focus'){fs=q.t==='focus'?Z.fsf:Z.fs;font=sxFont(q.t==='focus'?700:(q.t==='heart'?600:600),fs,false);xT=q.t==='heart'||q.heart?x(q.d)+11:x(q.d)+8}
    else if(q.t==='grp'){fs=Z.fss;font=sxFont(500,fs,true);xT=x(q.d)+2}
    else if(q.t==='more'){fs=Z.fss;font=sxFont(650,fs,false);xT=x(q.d)+10}
    else if(q.t==='ell'){fs=Z.fss;font=sxFont(600,fs,false);xT=x(q.d)+8}
    else if(q.t==='zesp'){fs=Z.fss;font=sxFont(550,fs,true);xT=x(q.d)+10}
    else{fs=q.t==='kid'?Z.fs:Z.fss;font=sxFont(q.t==='kid'?(n.u==='dalej'?650:550):500,fs,false);xT=x(q.d)+10}
    if(q.t==='focus'){xT=q.cx+(q.heart?11:8);if(!fr.hasK&&q.con!=='none')xT=q.cx+10}
    /* strona odejścia (gałęzie ogniska): położenie podpisu */
    var side=q.side,al='start',xr=0,lim=W-4-gut;q.sl=0;
    if(q.par===fr&&side){var slL=sl(q.lenL),slR=sl(q.lenR);q.slL=slL;q.slR=slR;
      if(side==='R')xT=xc+slR+6;else if(side==='L'){al='end';xr=xc-slL-6}else if(side==='B'){if(q.ls==='L'){al='end';xr=xc-slL-6}else xT=xc+slR+6}
      else if(side==='M')xT=xc+21;else if(side==='C')xT=xc+10;else xT=xc+14}
    if(q.t==='sub'){var P0=q.par,xe=P0.side==='L'||P0.ls==='L'?xc-P0.slL:xc+P0.slR;q.xe=xe;if(side==='L'){al='end';xr=xe-12}else xT=xe+12}
    /* układ oddechowy (OZ): drzewo części, nie naczyń */
    txt=q.t==='more'?('+'+q.nh+' '+(q.k==='sib'?(VZ?plN(q.nh,'inny dopływ','inne dopływy','innych dopływów'):OZ?plN(q.nh,'inna część','inne części','innych części'):plN(q.nh,'inna gałąź','inne gałęzie','innych gałęzi')):(VZ?plN(q.nh,'dopływ','dopływy','dopływów'):OZ?plN(q.nh,'część','części','części'):plN(q.nh,'gałąź','gałęzie','gałęzi'))))
      :q.t==='ell'?('⋯ '+q.nh+' '+(OZ?plN(q.nh,'struktura','struktury','struktur'):plN(q.nh,'naczynie','naczynia','naczyń')))
      :q.t==='zesp'?((n.typ==='kolo'?'':'zespolenie: ')+sxName(n)):sxName(n);
    q.hide=n&&q.t!=='grp'&&q.t!=='zesp'&&sxHidden(n);if(q.hide)txt='?';
    var cnt=(q.t==='kid'||q.t==='sib'||q.t==='maj')&&n?sxKids(n).length:0;q.cnt=cnt;
    var bw=cnt?sxTw(sxFont(700,Z.fsb,false),String(cnt))+9:0;
    q.al=al;
    if(al==='end'){xr-=bw?bw+4:0;maxW=xr-lim0;q.lines=q.hide?['?']:sxWrap(txt,font,Math.max(12,maxW),7);q.tx=xr}
    else{maxW=W-4-xT-gut-(bw?bw+5:0);q.lines=q.hide?['?']:sxWrap(txt,font,Math.max(12,maxW),7);q.tx=xT}
    q.font=font;q.fs=fs;
    var lh=fs*Z.lh,rh=Math.max(q.par===fr&&fr.two||q.t==='sub'?Z.row-4:Z.row,lh+(q.t==='sub'?3:5)),y0=q.share?q.share.top:y;q.top=y0;q.anchor=q.share?q.share.anchor:y0+rh/2;q.h=(q.anchor-y0)+rh/2+(q.lines.length-1)*lh;q.lh=lh;q.lw=q.lines.map(function(s){return sxTw(font,s)});
    if(bw){var ll=q.lw[q.lw.length-1];q.bx=al==='end'?xr+4:q.tx+ll+5;q.bw=bw;q.by=q.anchor+(q.lines.length-1)*lh;q.bh=Math.min(Z.fsb*.69,lh/2-.3)}
    if(q.share)y=Math.max(y,q.top+q.h);else y+=q.h});
  var H=Math.ceil(y+6);
  /* pnie: od wiersza do ostatniego dołączonego wiersza */
  rows.forEach(function(q){q.end=null});rows.forEach(function(q){var p=q.par;if(!p||q.t==='sub')return;var yy=q.con==='straight'?(Math.abs(p.cx-q.cx)>1?q.anchor-11:q.anchor):q.side==='C'||q.side==='M'?q.anchor:q.anchor-4;if(p.end==null||yy>p.end)p.end=yy});
  /* pola tekstu (do testów: bez nakładania, bez wychodzenia poza kartę) */
  rows.forEach(function(q){if(q.t==='hdr'){if(q.hL)tb.push({r:q.i,b:[q.hx[0]-q.hw[0],q.top+2,q.hx[0],q.top+2+q.lh]});if(q.hR)tb.push({r:q.i,b:[q.hx[1],q.top+2,q.hx[1]+q.hw[1],q.top+2+q.lh]});return}
    if(!q.lines)return;var lh=q.lh;
    if(q.t==='lmk'){q.lines.forEach(function(s,i){var yb=q.ly+4+i*lh;tb.push({r:q.i,b:[q.tx-q.lw[i],yb,q.tx,yb+lh]})});return}
    if(q.al==='end'){q.lines.forEach(function(s,i){var c=q.anchor+i*lh;tb.push({r:q.i,b:[q.tx-q.lw[i],c-lh/2,q.tx,c+lh/2]})})}
    else q.lines.forEach(function(s,i){var c=q.anchor+i*lh;tb.push({r:q.i,b:[q.tx,c-lh/2,q.tx+q.lw[i],c+lh/2]})});
    if(q.bw)tb.push({r:q.i,b:[q.bx,q.by-q.bh,q.bx+q.bw,q.by+q.bh],badge:1})});
  return {rows:rows,arcs:arcs,W:W,H:H,Z:Z,VZ:VZ,F:F,dev:dev,tb:tb,gut:gut,shownK:shownK,lm:lm,ms:performance.now()-t0,x:x,dmax:dmax,xc:xc,GS:GS}}
/* dopasowanie do wysokości: kolejne ograniczenia, aż się zmieści (rozwinięcia użytkownika mają pierwszeństwo – wtedy przewijanie) */
function sxLayout(F,W,dev,maxH,ex){ex=ex||{};var steps=[{anc:4,maj:3,sib:3,kids:40,sub:1},{anc:4,maj:0,sib:3,kids:40,sub:1},{anc:3,maj:0,sib:2,kids:40,sub:1},{anc:2,maj:0,sib:1,kids:40,sub:1},{anc:2,maj:0,sib:0,kids:40,sub:1},{anc:1,maj:0,sib:0,kids:40,sub:1},{anc:1,maj:0,sib:0,kids:40},{anc:1,maj:0,sib:0,kids:14},{anc:1,maj:0,sib:0,kids:10},{anc:1,maj:0,sib:0,kids:8},{anc:1,maj:0,sib:0,kids:7},{anc:1,maj:0,sib:0,kids:6},{anc:1,maj:0,sib:0,kids:5}],t0=performance.now(),Lo=null;
  steps=steps.concat([{anc:1,maj:0,sib:0,kids:4},{anc:1,maj:0,sib:0,kids:3}]);
  /* najmniejszy krok, przy którym się mieści: wysokość maleje z kolejnymi krokami – wyszukiwanie połówkowe (zwykle 1–4 układy) */
  var i=0;Lo=sxBuild(F,W,dev,steps[0],ex);if(Lo.H>maxH){var lo=1,hi=steps.length-1,bestL=null,bi=hi;while(lo<=hi){var m=(lo+hi)>>1,Lm=sxBuild(F,W,dev,steps[m],ex);if(Lm.H<=maxH){bestL=Lm;bi=m;hi=m-1}else lo=m+1}
    if(bestL){Lo=bestL;i=bi}else{Lo=sxBuild(F,W,dev,steps[steps.length-1],ex);i=steps.length-1}}
  Lo.ms=performance.now()-t0;Lo.step=i;return Lo}

/* ---------- rysunek SVG ---------- */
function sxEsc(s){return esc(String(s))}
function sxSvg(Lo){var Z=Lo.Z,rows=Lo.rows,x=Lo.x,W=Lo.W,H=Lo.H,VZ=Lo.VZ,o=[],r=4.5,top=[];Lo.fr0=rows.filter(function(q){return q.t==='focus'})[0];
  function wv(n,t){var w=n?(n.w||0):0;if(t==='heart')return 5.4;if(t==='focus')return w>=2?5.4:w===1?4.4:3.4;if(t==='anc')return w>=2?5:w===1?3.8:2.8;if(t==='kid'||t==='maj')return w>=2?3.4:w===1?2.8:2;if(t==='sib')return 1.8;if(t==='sub')return 1.7;return 1.4}
  function cls(n){return n&&(n.sys==='v'||n.sys==='o')?n.sys:'a'}
  /* linie orientacyjne (pod wszystkim) */
  rows.forEach(function(q){if(q.t!=='lmk')return;o.push('<path class="lm" d="M'+(q.x1?q.x1:2)+' '+q.ly.toFixed(1)+'H'+(W-2)+'"/>');
    q.lines.forEach(function(s,i){o.push('<text class="lc" x="'+q.tx.toFixed(1)+'" y="'+(q.ly+4+i*q.lh+q.fs*.98).toFixed(1)+'" text-anchor="end" font-size="'+q.fs+'">'+sxEsc(s)+'</text>')})});
  /* pnie i odejścia */
  var halo=[],ln=[];
  rows.forEach(function(q){var n=q.n,p=q.par,sys=cls(n||(p&&p.n)||Lo.F),wq=wv(n,q.t);
    if(q.t==='heart'||(q.t==='focus'&&q.heart)){var cx=q.cx,cy=q.anchor;ln.push('<path class="s '+sys+' hf" d="M'+cx+' '+(cy+5)+'c-5.5-3.6-7.5-6.2-7.5-8.6a3.75 3.75 0 0 1 7.5-0.6a3.75 3.75 0 0 1 7.5 0.6c0 2.4-2 5-7.5 8.6z"/>')}
    /* odejścia ogniska na obie strony pnia (strona z ryciny) */
    if(p&&p===Lo.fr0&&q.side&&q.t!=='sub'){sxSide(q,p.cx,ln,VZ,sys,wq,r);return}
    if(q.t==='sub'){var xe=q.xe,P0=q.par,dir=xe<P0.cx?-1:1,y1=q.anchor,y0=P0.anchor;ln.push('<path class="s '+sys+'" d="M'+xe+' '+y0+'V'+(y1-3)+'Q'+xe+' '+y1+' '+(xe+dir*3)+' '+y1+'H'+(xe+dir*7)+'" stroke-width="'+wq+'"/>');ln.push(sxTip(xe+dir*7,y1,VZ,sys,1.4,dir));return}
    if(p){var px=p.cx,y=q.anchor,cx2=q.cx,wp=wv(p.n,p.t);
      if(q.con==='elbow'){var path='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+(cx2-r)+'Q'+cx2+' '+y+' '+cx2+' '+(y+r);
        if(q.t==='focus'&&!q.hasK)path='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+(cx2+4);
        if(q.t==='focus')halo.push('<path class="halo" d="'+path+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+(q.t==='ell'?' dot':'')+'" d="'+path+'" stroke-width="'+(q.t==='ell'?1.6:wq)+'"/>');
        if(q.t==='focus'&&!q.hasK)ln.push(sxTip(cx2+4,y,VZ,sys,wq))}
      else if(q.con==='straight'&&Math.abs(px-cx2)>1){var jy=y-r-2,pj='M'+px+' '+(jy-r)+'Q'+px+' '+jy+' '+(px+r)+' '+jy+'H'+(cx2-r)+'Q'+cx2+' '+jy+' '+cx2+' '+(jy+r)+'V'+(y+r);
        if(q.t==='focus')halo.push('<path class="halo" d="'+pj+'" stroke-width="'+(wq+5)+'"/>');ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+'" d="'+pj+'" stroke-width="'+wq+'"/>')}
      else if(q.con==='straight'){ln.push('<path class="tk" d="M'+(cx2-5)+' '+y+'H'+(cx2+5)+'"/>')}
      else if(q.con==='stub'||q.con==='dash'){var x1=cx2+3,d='M'+px+' '+(y-r)+'Q'+px+' '+y+' '+(px+r)+' '+y+'H'+x1;
        if(q.t==='focus')halo.push('<path class="halo" d="'+d+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='sib'||q.t==='more'?' lt':'')+(q.con==='dash'||q.t==='more'?' dash':'')+(q.t==='focus'?' f':'')+'" d="'+d+'" stroke-width="'+(q.t==='more'?1.4:wq)+'"/>');
        if(q.t!=='more'&&q.t!=='zesp')ln.push(sxTip(x1,y,VZ,sys,q.t==='focus'?wq:Math.max(1.6,wq)))}}
    /* pień w dół do ostatniego dołączonego wiersza */
    if(q.end!=null&&q.t!=='lmk'){var tx=q.cx,y0=q.con==='elbow'?q.anchor+r:q.anchor+(q.t==='heart'||q.heart?5:0),y1=q.end;
      if(y1>y0+.5){if(q.t==='focus')halo.push('<path class="halo" d="M'+tx+' '+y0+'V'+y1+'" stroke-width="'+(wq+5)+'"/>');
        ln.push('<path class="s '+sys+(q.t==='focus'?' f':'')+(q.t==='ell'?' dot':'')+'" d="M'+tx+' '+y0+'V'+y1.toFixed(1)+'" stroke-width="'+(q.t==='ell'?1.6:wq)+'"/>');
        /* kierunek przepływu na osi (tętnice od serca, żyły do serca) – na dłuższych odcinkach osi */
        if((q.t==='heart'||q.t==='anc'||q.t==='ell')&&y1-y0>30){var ny=null;rows.forEach(function(c){if(c.par===q&&(c.t==='anc'||c.t==='focus'||c.t==='ell'))ny=c.anchor});
          if(ny&&ny-y0>30){var my=(y0+(ny-(rows[0]&&0)))/2;my=y0+(ny-y0)*.5;ln.push(sxChev(tx,my,VZ?-1:1,sys,wq))}}}}});
  o.push(halo.join(''));o.push(ln.join(''));
  /* zespolenia: cienkie łuki w prawym marginesie */
  Lo.arcs.forEach(function(a){var ya=a[0].anchor,yb=a[1].anchor,xg=W-7;o.push('<path class="zs '+cls(Lo.F)+'" d="M'+(xg-5)+' '+ya+'C'+(xg+3)+' '+ya+' '+(xg+3)+' '+yb+' '+(xg-5)+' '+yb+'"/><circle class="zd '+cls(Lo.F)+'" cx="'+(xg-5)+'" cy="'+ya+'" r="1.8"/><circle class="zd '+cls(Lo.F)+'" cx="'+(xg-5)+'" cy="'+yb+'" r="1.8"/>')});
  /* wiersze: pole stuknięcia, podpis, licznik */
  rows.forEach(function(q){if(q.t!=='hdr')return;if(q.hL)o.push('<text class="lc hd" x="'+q.hx[0]+'" y="'+(q.top+2+q.lh*.5+q.fs*.36).toFixed(1)+'" text-anchor="end" font-size="'+q.fs+'">'+sxEsc(q.hL)+'</text>');if(q.hR)o.push('<text class="lc hd" x="'+q.hx[1]+'" y="'+(q.top+2+q.lh*.5+q.fs*.36).toFixed(1)+'" font-size="'+q.fs+'">'+sxEsc(q.hR)+'</text>')});
  rows.forEach(function(q){if(q.t==='lmk'||q.t==='hdr')return;var n=q.n,act0=q.t==='grp'?'':q.t==='more'?'more':q.t==='ell'?'anc':q.t==='heart'||q.heart?'heart':n?(q.hide?'rev':'go'):'';
    var c='r '+q.t+' '+cls(n)+(q.hide?' qh':'');
    o.push('<g class="'+c+'"'+(act0?' data-a="'+act0+'" data-i="'+q.i+'"':'')+(n?' data-id="'+sxEsc(n.id)+'"':'')+'>');
    /* pole stuknięcia: cały wiersz; w wierszu z parą po obu stronach pnia – tylko połowa po stronie odejścia */
    var hx0=0,hx1=W;if(q.share||q.paired){var xcn=Lo.fr0.cx;if(q.side==='L'||q.side==='B'&&q.ls==='L')hx1=xcn;else hx0=xcn}
    if(act0)o.push('<rect class="h" x="'+hx0.toFixed(1)+'" y="'+q.top.toFixed(1)+'" width="'+(hx1-hx0).toFixed(1)+'" height="'+q.h.toFixed(1)+'" rx="6"/>');
    if(q.t==='focus'){var wmax=Math.max.apply(null,q.lw);o.push('<rect class="fb" x="'+(q.tx-4).toFixed(1)+'" y="'+(q.anchor-q.lh/2-1.5).toFixed(1)+'" width="'+(wmax+8).toFixed(1)+'" height="'+(q.lines.length*q.lh+3).toFixed(1)+'" rx="6"/>')}
    if(q.hide){o.push('<rect class="qb" x="'+(q.al==='end'?q.tx-16:q.tx-2)+'" y="'+(q.anchor-8.5)+'" width="18" height="17" rx="8.5"/>')}
    o.push('<text class="t" x="'+q.tx.toFixed(1)+'"'+(q.al==='end'?' text-anchor="end"':'')+' font-size="'+q.fs+'"'+(q.font.indexOf('italic')===0?' font-style="italic"':'')+' font-weight="'+q.font.split(' ')[q.font.indexOf('italic')===0?1:0]+'">');
    q.lines.forEach(function(s,i){o.push('<tspan x="'+(q.hide?(q.al==='end'?q.tx-4:q.tx+5):q.tx).toFixed(1)+'" y="'+(q.anchor+i*q.lh+q.fs*.36).toFixed(1)+'">'+sxEsc(s)+'</tspan>')});o.push('</text>');
    if(q.bw)o.push('<rect class="bd" x="'+q.bx.toFixed(1)+'" y="'+(q.by-q.bh).toFixed(1)+'" width="'+q.bw.toFixed(1)+'" height="'+(q.bh*2).toFixed(1)+'" rx="'+q.bh.toFixed(1)+'"/><text class="bt" x="'+(q.bx+q.bw/2).toFixed(1)+'" y="'+(q.by+Z.fsb*.36).toFixed(1)+'" font-size="'+Z.fsb+'" text-anchor="middle">'+q.cnt+'</text>');
    o.push('</g>')});
  return '<svg class="mt-sxs" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="presentation">'+o.join('')+'</svg>'}
/* grot na końcu odejścia: tętnica – na zewnątrz (od serca); żyła – strzałka na odejściu ku pniowi (do serca) */
function sxTip(x,y,VZ,sys,w,dir){var a=Math.max(3.2,w*.9+1.6),k=dir||1;if(VZ)return '<path class="tp '+sys+'" d="M'+(x-k*a*2.1)+' '+y+'l'+(k*a*1.25)+' '+(-a*.85)+'v'+(a*1.7)+'z"/>';return '<path class="tp '+sys+'" d="M'+(x+k*a*1.3)+' '+y+'l'+(-k*a*1.3)+' '+(-a*.8)+'v'+(a*1.6)+'z"/>'}
/* grot w dół (koniec pnia / przedłużenie): tętnica – w dół (od serca), żyła – w górę (do serca) */
function sxTipV(x,y,VZ,sys,w){var a=Math.max(3.2,w*.8+1.6);if(VZ)return '<path class="tp '+sys+'" d="M'+x+' '+(y-a*1.3)+'l'+(-a*.85)+' '+(a*1.3)+'h'+(a*1.7)+'z"/>';return '<path class="tp '+sys+'" d="M'+x+' '+(y+a*1.3)+'l'+(-a*.85)+' '+(-a*1.3)+'h'+(a*1.7)+'z"/>'}
/* odejście ogniska po stronie: L/R – kreska z łagodnym łukiem i grotem; B – na obie strony (odbicie lustrzane jaśniejsze, gdy na rycinie
   narysowano tylko jedną stronę); M – nieparzyste ku przodowi: kółko na pniu (naczynie biegnie ku patrzącemu) i przerywany odnośnik;
   C – przedłużenie: pień biegnie dalej, grot na końcu */
function sxSide(q,xc,ln,VZ,sys,w,r){var y=q.anchor,lt=q.t==='more'||q.t==='zesp';
  function arm(dir,len,light){var e=xc+dir*len,d='M'+xc+' '+(y-r)+'Q'+xc+' '+y+' '+(xc+dir*r)+' '+y+'H'+e;ln.push('<path class="s '+sys+(light||lt?' lt':'')+(q.t==='more'||q.t==='zesp'?' dash':'')+'" d="'+d+'" stroke-width="'+(q.t==='more'?1.4:w)+'"/>');if(!lt)ln.push(sxTip(e,y,VZ,sys,Math.max(1.6,w),dir))}
  if(q.side==='L')arm(-1,q.slL);else if(q.side==='R')arm(1,q.slR);
  else if(q.side==='B'){arm(-1,q.slL,q.mirror&&q.ls!=='L');arm(1,q.slR,q.mirror&&q.ls==='L')}
  else if(q.side==='M'){ln.push('<path class="s '+sys+' dash" d="M'+(xc+5)+' '+y+'H'+(xc+17)+'" stroke-width="1.3"/><circle class="fr '+sys+'" cx="'+xc+'" cy="'+y+'" r="'+Math.max(3.6,w*.9)+'"/><circle class="fd '+sys+'" cx="'+xc+'" cy="'+y+'" r="1.3"/>')}
  else if(q.side==='C'){ln.push('<path class="tk" d="M'+(xc-5)+' '+y+'H'+(xc+5)+'"/>');ln.push(sxTipV(xc,y+7,VZ,sys,w))}}
function sxChev(x,y,dir,sys,w){var a=Math.max(3,w*.8);return '<path class="cv" d="M'+(x-a)+' '+(y-dir*a*.55)+'L'+x+' '+(y+dir*a*.55)+'L'+(x+a)+' '+(y-dir*a*.55)+'"/>'}

/* ---------- ognisko: wybór albo kamera ---------- */
function sxRootFor(sys){if(sys==='v'&&ROOTZ)return ROOTZ;return BY['luk-aorty']||ROOT}
function sxFocus(){var n=ST.sel&&BY[ST.sel];if(n)return n;if(SX.auto&&BY[SX.auto])return BY[SX.auto];return sxRootFor(ST.sys==='v'?'v':'a')}
/* ocena widoku: długość na ekranie × √(1+kaliber px) × ranga; tablica zajmująca widok – jej naczynie kluczowe; widok całości – przegląd */
function sxScore(){var s=V.safe,k=V.k,kz=kzOf(V.z),wr=[(s[0]-V.tx)/k,(s[1]-V.ty)/k,(s[2]-V.tx)/k,(s[3]-V.ty)/k],va=(wr[2]-wr[0])*(wr[3]-wr[1]),S={},best=null;
  /* tablica w widoku */
  FRL.forEach(function(f){if(!f.plate||!f.key||!BY[f.key])return;var kn=BY[f.key];while(kn&&!kn.art)kn=kn.p;if(!kn)return;var b=f.bb,ix=Math.max(0,Math.min(b[2],wr[2])-Math.max(b[0],wr[0])),iy=Math.max(0,Math.min(b[3],wr[3])-Math.max(b[1],wr[1])),ia=ix*iy,pa=(b[2]-b[0])*(b[3]-b[1]);
    if(ia/va>.33&&ia/pa>.55&&act(kn)){var sc=ia/va;if(!best||sc>best.s)best={s:sc,id:kn.id,plate:f.id}}});
  if(best)return {id:best.id,why:'plate '+best.plate,S:null};
  /* przegląd całości */
  var B=FR.body.bb,bx=Math.max(0,Math.min(B[2],wr[2])-Math.max(B[0],wr[0])),by=Math.max(0,Math.min(B[3],wr[3])-Math.max(B[1],wr[1]));
  if(bx*by>.72*(B[2]-B[0])*(B[3]-B[1]))return {id:sxRootFor(ST.sys==='v'?'v':'a').id,why:'overview',S:null};
  var cx=(wr[0]+wr[2])/2,cy=(wr[1]+wr[3])/2,hd=Math.hypot(wr[2]-wr[0],wr[3]-wr[1])/2;
  /* okolica widoku: ramka okolicy (MTL.R) najbliższa środkowi widoku; naczynia tej okolicy (pole r danych) liczą się mocniej */
  var vr=null,vd=1e18;D.regiony.forEach(function(g){var q=MTL.R[g.id];if(!q)return;var d=Math.hypot((q[0]+q[2])/2-cx,(q[1]+q[3])/2-cy)/Math.sqrt(Math.max(1,(q[2]-q[0])*(q[3]-q[1])));if(d<vd){vd=d;vr=g.id}});
  INS.forEach(function(I){var n=I.n;if(!act(n)||!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var T=I.head.T,bb=T.bb;if(!bbHit(bb,wr))return;
    var st=T.st,i0=Math.max(0,Math.floor(I.s0/st)),i1=Math.min(T.n-1,Math.ceil(I.s1/st)),step=Math.max(1,Math.round(5/k/st)),len=0,rr=0,cnt=0;
    for(var i=i0;i<=i1;i+=step){var X=T.X[i],Y=T.Y[i];if(X>=wr[0]&&X<=wr[2]&&Y>=wr[1]&&Y<=wr[3]){var dc=Math.hypot(X-cx,Y-cy)/hd;len+=step*st*k*(1.3-.85*Math.min(1,dc));rr+=T.R[i]*k;cnt++}}
    if(!len)return;var rpx=rr/cnt,sc=len*Math.sqrt(1+rpx)*(1+.6*(n.w||0))*(I.f.plate?1.15:1)*(n.r===vr?1.8:1);S[n.id]=(S[n.id]||0)+sc});
  var win=null;for(var id in S)if(!win||S[id]>S[win])win=id;return {id:win,why:'score',S:S,vr:vr}}
function sxAutoNow(){if(!V.open||ST.sel)return;var r=sxScore(),c=SX.auto;if(!r.id)return;
  /* histereza: bieżące ognisko zostaje, póki ma ≥ 70% oceny zwycięzcy (i jest widoczne) */
  if(c&&r.S&&r.S[c]&&r.S[r.id]&&r.S[c]>=.7*r.S[r.id]&&BY[c]&&act(BY[c]))r.id=c;
  SX.why=r.why+(r.vr?' '+r.vr:'');if(r.id!==SX.auto){SX.auto=r.id;SX.n++;sxRender()}}
/* wywoływane z klatki, gdy kamera stanęła */
function sxSettle(){clearTimeout(SX.stT);if(!SX.el||ST.sel)return;SX.stT=setTimeout(function(){if(camMoving()||GES)return;sxAutoNow()},120)}

/* ---------- karta: DOM, położenie, stan ---------- */
var SXI={tree:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v18"/><path d="M7 8q0 3 3 3h4"/><path d="M7 15q0 3 3 3h7"/><circle cx="16.5" cy="11" r="1.6" fill="currentColor"/></svg>',
  back:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  chev:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>'};
function sxInit(){if(SX.el)return;var e=document.createElement('section');e.className='mt-sch';e.setAttribute('aria-label','Schemat rozgałęzień');
  e.innerHTML='<div class="mt-sxh"><button class="mt-sxt" data-sx="tog" aria-expanded="true" aria-label="Schemat rozgałęzień – zwiń lub rozwiń">'+SXI.tree+'<span class="mt-sxn">Schemat</span><span class="mt-sxf"></span></button>'
    +'<button class="mt-sxb" data-sx="back" aria-label="Wróć do poprzedniego naczynia" disabled>'+SXI.back+'</button><button class="mt-sxc" data-sx="tog" aria-label="Zwiń schemat">'+SXI.chev+'</button></div>'
    +'<div class="mt-sxw"><div class="mt-sxbd" tabindex="0" role="tree" aria-label="Schemat: droga od serca i rozgałęzienia. Strzałki: w górę – naczynie nadrzędne, w dół – pierwsza gałąź, w lewo i w prawo – sąsiednie gałęzie, Enter – pokaż na rycinie."></div></div>';
  SX.el=e;SX.body=$('.mt-sxbd',e);stage.appendChild(e);
  e.addEventListener('click',sxClick);e.addEventListener('pointerover',sxOver);e.addEventListener('pointerout',sxOut);SX.body.addEventListener('keydown',sxKey);
  /* kółko i gesty w obrębie karty nie przesuwają ryciny; poza kartą nic nie jest blokowane */
  e.addEventListener('wheel',function(ev){ev.stopPropagation()},{passive:true})}
function sxLoad(){try{return JSON.parse(localStorage.getItem(SXKEY)||'{}')||{}}catch(_){return {}}}
function sxIsOpen(){var d=sxDev();if(SX.open&&SX.open[d]!=null)return !!SX.open[d];return d!=='phone'}
function sxSetOpen(on){var d=sxDev();SX.open=SX.open||{};SX.open[d]=on?1:0;try{var s=sxLoad();s[d]=on?1:0;localStorage.setItem(SXKEY,JSON.stringify(s))}catch(_){}sxPlace();sxRender(true);layoutPan()}
/* położenie: komputer – na górze prawej kolumny (opis pod nim), tablet – prawy górny róg pod paskiem, telefon – pigułka pod paskiem,
   rozwinięta karta między paskiem a arkuszem */
function sxPlace(){if(!SX.el||!root)return;var dev=sxDev(),on=sxIsOpen(),e=SX.el,sr=stage.getBoundingClientRect(),tb=$('.mt-tools',root).getBoundingClientRect();
  SX.dev=dev;e.classList.toggle('closed',!on);e.setAttribute('data-dev',dev);root.classList.toggle('mt-sxo',on);root.classList.toggle('mt-sxd',dev==='desktop');
  $$('[data-sx=tog]',e).forEach(function(b){b.setAttribute('aria-expanded',on?'true':'false')});
  var top=dev==='desktop'?12:Math.round(tb.bottom-sr.top+8),H=sr.height,maxH;
  if(dev==='desktop')maxH=Math.round(Math.min(window.innerHeight*.4,H-220));
  else{var bot=H-12;if(pan&&!pan.hidden){var pr=pan.getBoundingClientRect();bot=Math.min(bot,pr.top-sr.top-10)}var zb=V.sysb&&V.sysb.firstChild?V.sysb.getBoundingClientRect():null;if(zb&&zb.height)bot=Math.min(bot,zb.top-sr.top-8);
    maxH=Math.round(Math.max(110,Math.min(H*(dev==='phone'?.42:.4),bot-top-44-(dev==='phone'?150:0))))}
  e.style.top=top+'px';SX.maxH=maxH;SX.body.style.maxHeight=maxH+'px'}
/* szerokość treści karty */
function sxWidth(){var dev=sxDev();if(dev==='desktop')return 344;if(dev==='tablet')return 282;return Math.round(Math.min(V.W-20,380)-20)}
function sxRender(force){if(!SX.el||!V.open)return;var F=sxFocus(),dev=sxDev(),on=sxIsOpen(),W=sxWidth(),qk=ST.quiz?Object.keys(QR).length+':'+ST.sel:'',
    key=[F.id,dev,W,SX.maxH,ST.quiz,qk,JSON.stringify(SX.exp[F.id]||{}),on?1:0].join('|');
  var fe=$('.mt-sxf',SX.el);fe.textContent=sxHidden(F)?'?':F.n;fe.className='mt-sxf '+(F.sys==='v'||F.sys==='o'?F.sys:'a');
  $('[data-sx=back]',SX.el).disabled=!SX.hist.length;SX.el.classList.toggle('v',F.sys==='v');SX.el.classList.toggle('o',F.sys==='o');
  if(SX.F&&SX.F!==F&&!SX.goBack){/* historia ogniska (do „wróć”) */if(SX.hist[SX.hist.length-1]!==SX.F.id)SX.hist.push(SX.F.id);if(SX.hist.length>30)SX.hist.shift();$('[data-sx=back]',SX.el).disabled=false}
  SX.goBack=0;var chg=SX.F!==F;SX.F=F;
  if(!on){SX.key='';sxSh((SX.el.offsetHeight+10)+'px');return}
  if(key===SX.key&&!force)return;SX.key=key;
  var rt0=performance.now(),Lo=sxLayout(F,W,dev,SX.maxH,SX.exp[F.id]||{});SX.lay=Lo;SX.ms=Lo.ms;SX.W=W;
  var rt1=performance.now(),html=sxSvg(Lo),old=SX.body.querySelector('svg.mt-sxs:not(.out)');
  var tmp=document.createElement('div');tmp.innerHTML=html;var nsv=tmp.firstChild;
  if(old&&chg&&!RM){old.classList.add('out');nsv.classList.add('in');setTimeout(function(){if(old.parentNode)old.remove()},190)}else if(old)old.remove();
  SX.body.appendChild(nsv);SX.body.style.height=Math.min(Lo.H,SX.maxH)+'px';
  if(chg)SX.body.scrollTop=0;SX.cur=null;sxHoverSync();SX.rt=[+(rt1-rt0).toFixed(1),+(performance.now()-rt1).toFixed(1)];
  sxSh(($('.mt-sxh',SX.el).offsetHeight+Math.min(Lo.H,SX.maxH)+18)+'px');
  if(sxDev()==='desktop'&&pan&&!pan.hidden){/* opis pod schematem */}
  clearTimeout(SX.uT);SX.uT=setTimeout(function(){uiRects()},220)}

/* wysokość karty dla opisu pod nią (komputer): zmienna CSS ustawiana na samym panelu i tylko przy zmianie – zmiana zmiennej
   na korzeniu przeliczała style wszystkich kafli ryciny */
function sxSh(v){if(!pan||SX.shv===v)return;SX.shv=v;pan.style.setProperty('--mt-sh',v)}
/* ---------- zdarzenia karty ---------- */
function sxRow(t){var g=t&&t.closest&&t.closest('g.r[data-i]');if(!g||!SX.lay)return null;return {g:g,q:SX.lay.rows[+g.getAttribute('data-i')]}}
function sxClick(ev){var b=ev.target.closest('[data-sx]');if(b){var a=b.getAttribute('data-sx');
    if(a==='tog'){sxSetOpen(!sxIsOpen());return}
    if(a==='back'){sxBack();return}return}
  var R=sxRow(ev.target);if(!R)return;sxAct(R.q)}
function sxAct(q){var a=q.t==='more'?'more':q.t==='ell'?'anc':(q.t==='heart'||q.heart)?'heart':q.hide?'rev':q.n?'go':'';var F=SX.F;
  if(a==='more'||a==='anc'){var ex=SX.exp[F.id]=SX.exp[F.id]||{};ex[a==='anc'?'anc':q.k]=1;sxRender(true);return}
  if(a==='rev'){QR[q.n.id]=1;save();req();sxRender(true);return}
  if(a==='heart'){if(ST.sel)select(null);SX.auto=null;regFly('all');return}
  if(a==='go'){var n=q.n;if(n.typ==='kolo'){pick(n.id);return}if(n.g)return;select(n.id,'fly')}}
function sxBack(){var id=SX.hist.pop();while(id&&SX.F&&id===SX.F.id)id=SX.hist.pop();if(!id){$('[data-sx=back]',SX.el).disabled=true;return}SX.goBack=1;var n=BY[id];
  if(n&&n.art)select(id,'fly');else{select(null);SX.auto=id;sxRender()}}
function sxOver(ev){if(ev.pointerType&&ev.pointerType!=='mouse')return;var R=sxRow(ev.target),n=R&&R.q.n&&(R.q.n.art||R.q.n.ox)&&!R.q.hide?R.q.n:null;if(n===SX.hov)return;SX.hov=n;HOV=n&&act(n)?n:null;hvDraw();sxHoverSync()}
function sxOut(ev){if(ev.pointerType&&ev.pointerType!=='mouse')return;if(ev.relatedTarget&&SX.el.contains(ev.relatedTarget))return;if(SX.hov){SX.hov=null;HOV=null;hvDraw();sxHoverSync()}}
/* podświetlenie wiersza naczynia wskazanego na rycinie (i odwrotnie) */
function sxHoverSync(){if(!SX.body)return;var id=HOV?HOV.id:null;$$('g.r.hv',SX.body).forEach(function(g){if(g.getAttribute('data-id')!==id)g.classList.remove('hv')});
  if(id)$$('svg.mt-sxs:not(.out) g.r[data-id="'+id+'"]',SX.body).forEach(function(g){g.classList.add('hv')})}
/* klawiatura: strzałki chodzą po drzewie (w górę – nadrzędne, w dół – pierwsza gałąź, w lewo/prawo – rodzeństwo), Enter – lot, Backspace – wróć */
function sxKey(e){var F=SX.F;if(!F)return;var k=e.key,n=null;
  if(k==='ArrowUp'){var p=F.rp;while(p&&!p.art)p=null;n=p}
  else if(k==='ArrowDown'){n=sxKids(F).filter(function(c){return c.art})[0]||null}
  else if(k==='ArrowLeft'||k==='ArrowRight'){var P=F.rp;if(P){var ks=sxKids(P).filter(function(c){return c.art}),i=ks.indexOf(F);n=ks[i+(k==='ArrowLeft'?-1:1)]||null}}
  else if(k==='Enter'){if(F.art)select(F.id,'fly');e.preventDefault();return}
  else if(k==='Backspace'){sxBack();e.preventDefault();return}
  else return;
  e.preventDefault();e.stopPropagation();if(n&&IBY[n.id])select(n.id,'fly')}
/* rozgrzanie pamięci (strony odejść, pomiary i łamanie podpisów przy bieżącej szerokości karty) w wolnych chwilach (po ~40 naczyń, nie w trakcie gestu ani ruchu kamery) */
function sxWarm(){var i=0,L=VES;(function step(){if(!V.open)return;if(GES||camMoving()){setTimeout(step,300);return}var t0=performance.now();
  while(i<L.length&&performance.now()-t0<6){var n=L[i];if(IBY[n.id]){sxSides(n);if(SX.el&&sxIsOpen())sxLayout(n,sxWidth(),sxDev(),SX.maxH,{})}i++}if(i<L.length)setTimeout(step,60)})()}
function sxOpenApp(){sxInit();setTimeout(sxWarm,1500);var s=sxLoad();SX.open={};['phone','tablet','desktop'].forEach(function(d){if(s[d]!=null)SX.open[d]=s[d]});SX.hist=[];SX.F=null;SX.key='';SXW={};SXWR={};sxPlace();sxRender(true);
  if(!ST.sel)setTimeout(sxAutoNow,60)}

/* ---------- strona odejścia z geometrii ryciny ----------
   Dla każdego wystąpienia dziecka J dołączonego do wystąpienia rodzica P (ta sama ramka): kierunek początkowy dziecka d (od punktu
   odejścia ~25% długości, najwyżej 14 jedn. ramki) i styczna rodzica t w punkcie odejścia (w stronę od serca: kierunek rysowania).
   Schemat rysuje pień rodzica pionowo w dół (t → w dół), więc strona = znak iloczynu wektorowego: t×d < 0 → prawa strona schematu,
   > 0 → lewa; |sin| małe (dziecko biegnie wzdłuż pnia) → odejście „do przodu / w linii środkowej”. Położenie wzdłuż rodzica
   (s odejścia / długość) daje kolejność czaszkowo-ogonową. Długość narysowanego dziecka – podpowiedź długości odejścia. */
function sxGeo(c){var L=IBY[c.id];if(!L)return null;var out=[];
  L.forEach(function(J){var P=J.par;if(!P)return;var g={f:J.f.id,plate:!!J.f.plate,cont:!!J.isC};
    var PT=P.head.T,ps=P.s0+(P.s1-P.s0)*clamp(J.isC?1:(J.t||0),0,1),pi=Math.min(PT.n-1,Math.max(0,Math.round(ps/PT.st)));
    g.at=(ps-P.s0)/Math.max(1e-6,P.s1-P.s0);g.pos=ps;var tx=PT.TX[pi],ty=PT.TY[pi];
    if(!J.isC){var T=J.head.T,len=J.s1-J.s0,s=Math.min(len*.25,14*J.f.s),i=Math.min(T.n-1,Math.max(1,Math.round(s/T.st))),dx=T.X[i]-T.X[0],dy=T.Y[i]-T.Y[0],dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
      g.cr=tx*dy-ty*dx;g.dot=tx*dx+ty*dy;g.len=len/J.f.s;g.dx=dx;g.dy=dy;g.x0=(T.X[0]-J.f.x)/J.f.s}
    g.tx=tx;g.ty=ty;out.push(g)});return out}
/* strona, kolejność i długość odejść ogniska F (z pamięcią podręczną – geometria ryciny jest stała):
   – ramka: ta, w której narysowano najwięcej odejść F (zwykle ciało; dla szczegółów – tablica);
   – pień pionowy (|t_y| ≥ |t_x|): strona = strona obrazu (d_x > 0 → prawa strona schematu = lewa pacjenta), bo pień idący na rycinie w górę
     (np. ż. główna górna) i rysowany w schemacie w dół nie może zamieniać stron; pień poziomy: strona względem kierunku pnia (t×d);
   – |sin| < 0,3: odejście wzdłuż pnia – na końcu pnia „przedłużenie” (C), wcześniej „do przodu” (M);
   – narysowane po obu stronach (dwa wystąpienia przy tym samym wystąpieniu F po przeciwnych stronach) → B; pień z takimi parami to
     pień pośrodkowy: tam odejście z grupy „…nieparzyste” → M (do przodu), a odejście bez „prawa/lewa” w nazwie narysowane tylko po jednej
     stronie → B z jaśniejszym odbiciem lustrzanym (tętnice parzyste rysowane po jednej stronie ciała);
   – kolejność: położenie odejścia wzdłuż pnia (czaszkowo-ogonowo / od serca), przy równych – kolejność danych; przedłużenia na końcu. */
var SXS={};
function sxSides(F){if(SXS[F.id])return SXS[F.id];var K=sxKids(F),G=K.map(function(c){return sxGeo(c)||[]}),fc={},best=null,hm=IBY[F.id]&&IBY[F.id][0]?IBY[F.id][0].f.id:null;
  G.forEach(function(g){var seen={};g.forEach(function(e){if(!seen[e.f]){seen[e.f]=1;fc[e.f]=(fc[e.f]||0)+1}})});
  for(var f in fc)if(best==null||fc[f]>fc[best]||fc[f]===fc[best]&&f===hm)best=f;
  var list=K.map(function(c,i){var g=G[i].filter(function(e){return e.f===best});if(!g.length)g=G[i];
    var it={c:c,i:i,at:K.length>1?i/(K.length-1):.5,side:'R',lenL:0,lenR:0,mirror:false,ls:null,nL:0,nR:0,geo:!!g.length};
    if(!g.length)return it;var at=1,ax=0,cont=false;
    g.forEach(function(e){if(e.cont){cont=true;return}at=Math.min(at,e.at);var vert=Math.abs(e.ty)>=Math.abs(e.tx),sn=Math.sqrt(1-Math.min(1,e.dot*e.dot));
      if(Math.abs(e.cr)<.3&&e.dot>0){ax++;it.len0=Math.max(it.len0||0,e.len);var sg=vert?e.dx:-e.cr;if(it.sg==null||Math.abs(sg)>Math.abs(it.sg))it.sg=sg;it.len0=Math.max(it.len0||0,e.len);return}var sd=vert?(e.dx>0?'R':'L'):(e.cr<0?'R':'L');if(sd==='L'){it.nL++;it.lenL=Math.max(it.lenL,e.len)}else{it.nR++;it.lenR=Math.max(it.lenR,e.len)}});
    if(cont){it.side='C';it.at=1.01;return it}
    it.at=at;if(!it.nL&&!it.nR){it.side=at>=.95?'C':'M';if(it.side==='C')it.at=1.005;return it}
    it.side=it.nL&&it.nR?'B':it.nL?'L':'R';if(it.side==='B')it.ls=it.lenL>it.lenR*1.15?'L':'R';return it});
  /* kończyna (pień w ramce ciała po prawej stronie obrazu = lewa kończyna): odejście narysowane wzdłuż pnia, z „przyśrodkow…”/„boczn…”
     w nazwie – strona z nazwy (przyśrodkowo = ku linii środkowej = lewa strona schematu) */
  var limb=best==='body'&&G.some(function(g){return g.some(function(e){return e.f==='body'&&e.x0>40})});
  if(limb)list.forEach(function(it){if(it.side!=='M')return;if(/przyśrodkow/.test(it.c.n)){it.side='L';it.lenL=it.len0||20}else if(/boczn/.test(it.c.n)){it.side='R';it.lenR=it.len0||20}});
  /* podział końcowy na dwie (lub więcej) gałęzie biegnące prawie wzdłuż pnia – widełki: strony wg znaku odchylenia */
  var term=list.filter(function(it){return it.side==='C'&&it.sg!=null}),contN=list.filter(function(it){return it.side==='C'&&it.sg==null}).length;
  if(term.length===1&&contN){var t1=term[0];t1.side=t1.sg<0?'L':'R';t1.at=1;if(t1.side==='L')t1.lenL=t1.len0;else t1.lenR=t1.len0}
  else if(term.length>=2){term.sort(function(a,b){return a.sg-b.sg});term.forEach(function(it,j){it.side=j<term.length/2?'L':'R';it.at=1;if(it.side==='L')it.lenL=it.len0;else it.lenR=it.len0})}
  var two=list.some(function(it){return it.side==='B'&&it.nL&&it.nR});
  if(two)list.forEach(function(it){var c=it.c,g=c.p&&c.p.g?c.p:null,named=/\b(prawa|lewa|prawe|lewe|prawy|lewy)\b/.test(c.n);
    if(g&&/nieparzyst/.test(g.n)){it.side=it.at>=.95?'C':'M';return}
    if((it.side==='L'||it.side==='R')&&!named){it.mirror=true;it.ls=it.side;if(it.side==='L')it.lenR=it.lenL;else it.lenL=it.lenR;it.side='B'}});
  /* układ dwustronny (pień pośrodku), gdy cokolwiek odchodzi w lewo; same odejścia w prawo – pień przy lewym brzegu */
  if(!two)two=list.some(function(it){return it.side==='L'||it.side==='B'});
  list.sort(function(a,b){return a.at-b.at||a.i-b.i});
  /* nagłówki kolumn: pień pośrodkowy na ciele – strony pacjenta; inaczej – grupa danych wspólna dla całej kolumny */
  var hdr={L:'',R:''},pv=list.some(function(it){return it.side==='B'&&it.nL&&it.nR});
  if(pv&&best==='body'){hdr.L='strona prawa';hdr.R='strona lewa'}
  else if(limb&&best==='body'){hdr.L='przyśrodkowo';hdr.R='bocznie';hdr.lim=1}
  else ['L','R'].forEach(function(S){var gs={},n=0;list.forEach(function(it){if(it.side!==S&&!(it.side==='B'&&it.ls===S))return;n++;var g=it.c.p&&it.c.p.g?it.c.p.n:'';gs[g]=1});var k=Object.keys(gs);if(n&&k.length===1&&k[0])hdr[S]=k[0]});
  var R0={list:list,two:two,mid:pv,best:best,hdr:hdr,limb:limb};SXS[F.id]=R0;return R0}


/* ---------- interfejs: pasek, regiony, narzędzia, panel / arkusz, wyszukiwarka, sprawdzian, pamięć stanu ---------- */
var root=null,pan=null,stage=null,hintT=0,BUILT=0,SAVE_T=0,SHEET={h:0,snap:'peek',drag:null},lastFocus=null;
var XI='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var ICO={plus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  fit:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  lab:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
  num:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><path d="M11 9l2-1v8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  q:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.1-1.5 2.1v.4"/><circle cx="12" cy="18" r=".6" fill="currentColor"/></svg>',
  exp:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M12 8l-6-4M12 8l6-4M12 14l-6-3M12 14l6-3"/></svg>',
  col:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M12 3v18M12 8l-2.6-1.7M12 8l2.6-1.7M12 14l-2.6-1.5M12 14l2.6-1.5"/></svg>',
  map:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>'};
function wide(){return window.matchMedia('(min-width:900px)').matches}
function nb(n,cls,pre){return '<button class="mt-ch'+(cls?' '+cls:'')+'" data-mt="go" data-v="'+esc(n.id)+'">'+(pre||'')+esc(n.n)+'</button>'}
function hint(t){var e=root&&$('.mt-hint',root);if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(hintT);hintT=setTimeout(function(){e.classList.remove('on')},2600)}
function build(){root=document.createElement('div');root.className='mt';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',D.tytul||'Mapa tętnic');
  root.innerHTML='<div class="mt-top"><button class="mt-x" data-mt="close" aria-label="Zamknij atlas i wróć">'+(I.back||'')+'<span>Wróć</span></button>'
   +'<div class="mt-search">'+(I.search||'')+'<input type="search" placeholder="'+(HASV?'Szukaj naczynia…':'Szukaj tętnicy…')+'" aria-label="'+(HASV?'Szukaj naczynia po nazwie':'Szukaj tętnicy po nazwie')+'" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-autocomplete="list"><div class="mt-res" role="listbox" hidden></div></div></div>'
   +'<div class="mt-regs" role="toolbar" aria-label="Okolice ciała"><button data-mt="reg" data-v="all" aria-pressed="false">Całość</button>'+D.regiony.map(function(r){return '<button data-mt="reg" data-v="'+esc(r.id)+'" aria-pressed="false">'+esc(r.n)+'</button>'}).join('')+'</div>'
   +'<div class="mt-stage"><div class="mt-lay" aria-hidden="true"></div><canvas class="mt-ov" aria-hidden="true"></canvas><div class="mt-in" tabindex="0" role="img" aria-label="Rycina: tętnice całego ciała. Przeciągnij, aby przesunąć; kółko lub dwa palce – przybliżenie; dotknij naczynia, aby zobaczyć opis."></div>'
   +'<div class="mt-tools" role="toolbar" aria-label="Widok">'+(SYSL.length>1?'<span class="mt-seg mt-sys" role="group" aria-label="'+SYSL.map(function(q){return SYSN[q]}).concat('Wszystko').join(' / ')+'">'+SYSL.concat('all').map(function(q,i){return '<button data-mt="sys" data-v="'+q+'" aria-pressed="'+(i?'false':'true')+'"><i class="mt-dot '+q+'" aria-hidden="true"></i><span>'+(SYSN[q]||'Wszystko')+'</span></button>'}).join('')+'</span>':'')+'<button data-mt="expall" aria-pressed="false" aria-label="Rozwiń wszystko">'+ICO.exp+'<span>Rozwiń<i class="mt-w"> wszystko</i></span></button><button data-mt="colall" aria-pressed="false" aria-label="Zwiń">'+ICO.col+'<span>Zwiń</span></button>'
   +'<span class="mt-seg" role="group" aria-label="Opisy na rycinie"><button data-mt="lab" data-v="n" aria-pressed="true" aria-label="Podpisy">'+ICO.lab+'<span>Podpisy</span></button><button data-mt="lab" data-v="num" aria-pressed="false" aria-label="Numerki">'+ICO.num+'<span>Numerki</span></button></span>'
   +'<button data-mt="quiz" aria-pressed="false" aria-label="Sprawdź się">'+ICO.q+'<span>Sprawdź się</span></button></div>'
   +'<div class="mt-zoom" role="group" aria-label="Powiększenie"><button data-mt="zin" aria-label="Powiększ">'+ICO.plus+'</button><button data-mt="zout" aria-label="Pomniejsz">'+ICO.minus+'</button><button data-mt="fit" aria-label="Pokaż całość">'+ICO.fit+'</button></div>'
   +'<div class="mt-qbar" hidden><span class="mt-qn"></span><button data-mt="revall" aria-label="Odsłoń wszystkie">Odsłoń<i class="mt-w"> wszystkie</i></button><button data-mt="again">Od nowa</button><button class="mt-qx" data-mt="quiz" aria-label="Zakończ sprawdzian">'+XI+'</button></div>'
   +'<div class="mt-hint" role="status" aria-live="polite"></div>'
   +'<aside class="mt-panel" aria-label="Opis tętnicy"></aside></div>';
  stage=$('.mt-stage',root);pan=$('.mt-panel',root);V.el=stage;V.lay=$('.mt-lay',root);V.ov=gxAdopt($('.mt-ov',root),'','overlay');V.oc=null;V.in=$('.mt-in',root);gxInit();hlInit();
  /* przełącznik układów: na telefonie w strefie kciuka (lewy dół, nad arkuszem), na szerokim ekranie na początku paska narzędzi */
  var sw=$('.mt-sys',root);if(sw){var bx=document.createElement('div');bx.className='mt-sysb';stage.appendChild(bx);V.sysb=bx;V.sysw=sw}
  root.addEventListener('click',onClick);root.addEventListener('keydown',onKey);
  var inp=$('.mt-search input',root);inp.addEventListener('input',function(){search(inp.value)});inp.addEventListener('keydown',searchKey);
  inp.addEventListener('focus',function(){if(inp.value)search(inp.value)});
  inp.addEventListener('blur',function(){setTimeout(function(){if(!root||root.contains(document.activeElement)&&document.activeElement.closest('.mt-res'))return;var b=$('.mt-res',root);if(b){b.hidden=true;inp.setAttribute('aria-expanded','false')}},150)});
  var ov=V.in;ov.addEventListener('pointerdown',ptrDown);ov.addEventListener('pointermove',ptrMove);ov.addEventListener('pointerup',function(e){ptrUp(e,false)});
  ov.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!PTR[e.pointerId])hoverOff()});
  ov.addEventListener('wheel',onWheel,{passive:false});ov.addEventListener('contextmenu',function(e){e.preventDefault()});
  ov.addEventListener('dblclick',function(e){e.preventDefault()});ov.addEventListener('pointercancel',function(e){ptrUp(e,true)});ov.addEventListener('lostpointercapture',function(e){if(PTR[e.pointerId])ptrUp(e,true)});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&V.open&&NP){ptrsReset();settle()}});window.addEventListener('blur',function(){if(V.open&&NP){ptrsReset();settle()}});
  /* iOS Safari: szczypanie strony i gest „wstecz” – blokowane na całej mapie; szczypanie mapy idzie zdarzeniami wskaźnika */
  root.addEventListener('gesturestart',gStart,{passive:false});root.addEventListener('gesturechange',gChange,{passive:false});root.addEventListener('gestureend',gEnd,{passive:false});
  pan.addEventListener('pointerdown',sheetDown);pan.addEventListener('pointermove',sheetMove);pan.addEventListener('pointerup',sheetUp);pan.addEventListener('pointercancel',function(e){sheetUp(e,true)});
  window.addEventListener('resize',onResize);if(window.visualViewport)window.visualViewport.addEventListener('resize',onResize);
  BUILT=1}
function onResize(){if(!V.open)return;var r=stage.getBoundingClientRect(),cx=null;if(V.W){var s=V.safe;cx=s2w((s[0]+s[2])/2,(s[1]+s[3])/2)}
  V.W=Math.max(1,r.width);V.H=Math.max(1,r.height);syncOff();
  /* pula płócien (40_view.js): skala rastra, okna, podkład, nakładka, podświetlenie – w budżecie zależnym tylko od rozmiaru sceny */
  gxResize();placeSys();
  layoutPan();if(cx){var s2=V.safe;V.tx=(s2[0]+s2[2])/2-cx[0]*V.k;V.ty=(s2[1]+s2[3])/2-cx[1]*V.k}req()}
/* bezpieczny obszar ryciny (bez narzędzi, panelu i arkusza) + prostokąty interfejsu, których podpisy nie mogą zasłaniać */
function uiRects(){UIR=[];if(!stage)return;var sr=stage.getBoundingClientRect();
  ['.mt-tools','.mt-zoom','.mt-qbar','.mt-panel','.mt-hint.on','.mt-sysb','.mt-sch'].forEach(function(sel){var e=$(sel,root);if(!e||e.hidden||e.offsetParent===null)return;
    if(sel==='.mt-tools'){$$('button',e).forEach(function(b){var q=b.getBoundingClientRect();UIR.push([q.left-sr.left-4,q.top-sr.top-4,q.right-sr.left+4,q.bottom-sr.top+4])});return}
    var q=e.getBoundingClientRect();UIR.push([q.left-sr.left-4,q.top-sr.top-4,q.right-sr.left+4,q.bottom-sr.top+4])});
  var t=$('.mt-tools',root),tb=t.getBoundingClientRect(),top=tb.bottom-sr.top+4,s=[0,top,V.W,V.H];
  if(!pan.hidden){var pr=pan.getBoundingClientRect();if(wide())s[2]=pr.left-sr.left-6;else s[3]=Math.min(V.H,pr.top-sr.top)}
  var z=$('.mt-zoom',root).getBoundingClientRect();if(wide()){s[2]=Math.min(s[2],z.left-sr.left-2)}
  /* telefon: przełącznik układów w lewym dole – obszar ryciny kończy się nad nim (wybrane naczynie nie chowa się pod przyciskami) */
  if(!wide()&&V.sysb&&V.sysb.firstChild){var sb=V.sysb.getBoundingClientRect();if(sb.height)s[3]=Math.min(s[3],sb.top-sr.top-6)}
  /* schemat: na telefonie (pigułka albo karta) to część interfejsu jak pasek – rycina (kadr lotów i okolic) zaczyna się pod nim */
  if(SX.el&&!wide()&&(sxDev()==='phone'||sxIsOpen())){var xb=SX.el.getBoundingClientRect();if(xb.height&&(sxDev()==='phone'||xb.width>V.W*.6))s[1]=Math.max(s[1],xb.bottom-sr.top+4)}
  var mh=Math.min(V.H,Math.max(160,V.H*.3)),mw=Math.min(V.W,Math.max(160,V.W*.3));
  if(s[3]-s[1]<mh){s[3]=Math.min(V.H,s[1]+mh);s[1]=Math.max(0,s[3]-mh)}if(s[2]-s[0]<mw){s[2]=Math.min(V.W,s[0]+mw);s[0]=Math.max(0,s[2]-mw)}
  V.safe=s}
function placeSys(){if(!V.sysw)return;var w=wide(),t=$('.mt-tools',root);if(w&&V.sysw.parentNode!==t)t.insertBefore(V.sysw,t.firstChild);else if(!w&&V.sysw.parentNode!==V.sysb)V.sysb.appendChild(V.sysw);root.classList.toggle('mt-hsb',!w)}
function layoutPan(){if(!root)return;var ph=(!pan.hidden&&!wide())?pan.offsetHeight:0;root.style.setProperty('--mt-ph',ph+'px');if(SX.el&&V.open){sxPlace();sxRender()}uiRects();V.dirty=1;
  /* przyciski i panel przesuwają się z animacją – po jej końcu odśwież obszary zajęte przez interfejs */
  clearTimeout(V.urt);V.urt=setTimeout(function(){if(SX.el&&V.open){sxPlace();sxRender()}uiRects();var s0=V.kvS;V.kvS=V.safe.join(',');
    /* telefon/tablet: obszar ryciny zmienił się (arkusz, karta schematu) – wybrane naczynie wraca w kadr */
    if(!wide()&&ST.sel&&s0&&s0!==V.kvS&&!GES&&V.safe[3]-V.safe[1]>120){if(CAM.fl)V.kvPend=1;else keepVisible(BY[ST.sel])}req()},280)}

/* ---------- wybór ---------- */
function select(id,how){var n=id&&BY[id];if(n&&!n.art&&!n.ox){var ks=kids(n);if(n.g&&n.rp)n=n.rp;else if(ks.length)n=ks[0]}
  if(n&&!IBY[n.id]&&!n.ox)n=null;if(n&&!act(n))setSys(n.sys,1);var prev=ST.sel;ST.sel=n?n.id:null;clearTimeout(SHEET.dT);
  /* stuknięcie palcem: podświetlenie od razu, arkusz (i dosunięcie) dopiero po oknie dwukliku – inaczej wysuwający się arkusz
     przechwytuje drugie stuknięcie; dwuklik cofa ten wstępny wybór (patrz ptrDown) */
  var dfr=!!(n&&how==='tap'&&V.tapT&&V.tapT!=='mouse'&&!wide()&&(n.id!==prev||pan.hidden));
  visChange(function(){if(n){/* odsłoń drogę: zdejmij zwinięcia przodków */pathOf(n).forEach(function(q){if(q!==n&&ST.x[q.id]===0)delete ST.x[q.id]})}selSet()});HL.dirty=1;panel();sxRender();if(SX.el&&!wide())uiRects();save();
  if(dfr){pan.hidden=true;layoutPan();SHEET.dT=setTimeout(function(){if(ST.sel===n.id&&pan.hidden){pan.hidden=false;layoutPan();keepVisible(n)}},DTMS+20)}
  else if(n&&how==='fly')flyToNode(n);else if(n&&how==='tap')keepVisible(n);
  if(!n)sxSettle();
  req()}
function homeInst(n){var L=IBY[n.id];return L[0]}
/* najbliższe widokowi wystąpienie naczynia (kopie w tablicach) */
function nearInst(n){var L=IBY[n.id],s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2),best=L[0],bd=1e18;L.forEach(function(I){var p=instAt(I,.5),d=Math.hypot(p.x-c[0],p.y-c[1]);if(d<bd){bd=d;best=I}});return best}
function nodeBox(n,I){var kz=kzOf(V.z),b=instBody(I,Math.max(kz,n.kin||0)).bb.slice();
  kids(n).forEach(function(c){(IBY[c.id]||[]).forEach(function(J){if(J.f!==I.f)return;var q=J.head.T.bb;if(J.head!==J){q=instBody(J,9).bb}b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[2]);b[3]=Math.max(b[3],q[3])})});return b}
function flyToNode(n,I){I=I||homeInst(n);uiRects();var b=nodeBox(n,I),c=camFor(b,40,Math.max(1.2,(n.kin||0)*1.25)),km=Math.max(n.kin||0,.05)*1.05;
  if(c.k<km){var s=V.safe,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;c={k:km,tx:(s[0]+s[2])/2-cx*km,ty:(s[1]+s[3])/2-cy*km}}
  if(c.k>7)c.k=7;var s2=V.safe,cx2=(b[0]+b[2])/2,cy2=(b[1]+b[3])/2;
  /* pole naczynia z gałęziami nie mieści się w obszarze ryciny (np. telefon z arkuszem i schematem) – środek na samym naczyniu */
  if((b[3]-b[1])*c.k>s2[3]-s2[1]-20||(b[2]-b[0])*c.k>s2[2]-s2[0]-20){var ob=instBody(I,Math.max(kzOf(V.z),n.kin||0)).bb;cx2=(ob[0]+ob[2])/2;cy2=(ob[1]+ob[3])/2}c.tx=(s2[0]+s2[2])/2-cx2*c.k;c.ty=(s2[1]+s2[3])/2-cy2*c.k;flyTo(c)}
function keepVisible(n){uiRects();var I=nearInst(n),p=instAt(I,.5),q=w2s(p.x,p.y),s=V.safe,m=30;if(q[0]>s[0]+m&&q[0]<s[2]-m&&q[1]>s[1]+m&&q[1]<s[3]-m)return;
  var dx=clamp(q[0],s[0]+m*2,s[2]-m*2)-q[0],dy=clamp(q[1],s[1]+m*2,s[3]-m*2)-q[1];flyTo({k:V.k,tx:V.tx+dx,ty:V.ty+dy},380)}
function tapAt(x,y,type){var o=ovPt(x,y);for(var i=HITS.length-1;i>=0;i--){var h=HITS[i],r=h.r;if(o[0]>=r[0]&&o[0]<=r[2]&&o[1]>=r[1]&&o[1]<=r[3]){
      if(h.t==='plate'){flyPlate(h.f);return}
      if(h.t==='lab'){if(ST.quiz&&!QR[h.n.id]){QR[h.n.id]=1;save();req();sxRender();if(QZN.b&&QZN.a+1>=QZN.b)hint('Wszystkie gałęzie odsłonięte');return}select(h.n.id,'tap');return}}}
  var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),type==='mouse'?9:17);
  if(I){if(ST.quiz&&!QR[I.n.id]&&LB[I.n.id]){QR[I.n.id]=1;save()}select(I.n.id,'tap')}
  else{var f=plateAt(w[0],w[1]),act0=f&&V.k*(f.bb[2]-f.bb[0])<V.W*.45?function(){flyPlate(f)}:ST.sel?function(){select(null)}:null;if(!act0)return;
    /* dotyk: papier/tablica działa dopiero, gdy nie ma drugiego stuknięcia (dwuklik tylko przybliża) */
    if(type==='mouse')act0();else{var lt=LASTTAP;setTimeout(function(){if(lt&&lt.dbl)return;act0()},DTMS+10)}}}
function plateAt(x,y){for(var i=0;i<FRL.length;i++){var f=FRL[i];if(f.plate&&x>=f.bb[0]&&x<=f.bb[2]&&y>=f.bb[1]&&y<=f.bb[3])return f}return null}
function flyPlate(f){uiRects();flyTo(camFor(f.bb,14,8))}
function hoverAt(x,y,type){if(type!=='mouse')return;var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),8),n=I?I.n:null,over=false;
  for(var i=0;i<HITS.length;i++){var r=HITS[i].r;if(x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]){over=true;break}}
  if(!n&&!over){var f=plateAt(w[0],w[1]);over=!!(f&&V.k*(f.bb[2]-f.bb[0])<V.W*.45)}
  V.in.style.cursor=n||over?'pointer':'';if(n!==HOV){HOV=n;hvDraw();sxHoverSync()}}
function hoverOff(){if(HOV){HOV=null;hvDraw();sxHoverSync()}if(V.in)V.in.style.cursor=''}

/* ---------- panel ---------- */
function platesOf(n){var o=[];(IBY[n.id]||[]).forEach(function(I){if(I.f.plate&&o.indexOf(I.f)<0)o.push(I.f)});kids(n).forEach(function(c){(IBY[c.id]||[]).forEach(function(I){if(I.f.plate&&o.indexOf(I.f)<0)o.push(I.f)})});return o}
function childrenShown(n){var kz=kzOf(V.z);return kids(n).some(function(c){return IBY[c.id]&&shown(c,kz)})}
function panel(){if(!pan)return;var n=ST.sel&&BY[ST.sel],h='';pan.classList.toggle('mt-solo',!n);
  if(!n){pan.classList.remove('mt-v');if(!wide()){pan.hidden=true;layoutPan();return}pan.hidden=false;pan.classList.remove('full');
    h='<div class="mt-pb mt-intro"><span class="eyebrow">'+(I.spark||'')+'Mapa tętnic</span><h2>Od serca po łuk podeszwowy</h2>'
     +'<p><b>'+NART+' tętnic</b>'+(HASV?' i <b>'+NZYL+' '+plN(NZYL,'żyła','żyły','żył')+'</b>':'')+' z notatki i z Bochenka na jednej rycinie. Dotknij naczynia, aby zobaczyć opis i drogę krwi'+(HASV?'':' od serca')+'. Przybliż, a odsłonią się mniejsze gałęzie; kółka z literą prowadzą do tablic szczegółów.</p>'
     +'<ul class="mt-leg"><li><i class="k1"></i>linia przerywana – naczynie ukryte za narządem</li><li><i class="k2"></i>przecięty koniec – naczynie biegnie dalej, poza rycinę lub w głąb</li></ul>';
    if(ST.lab==='num'&&NUMS.length)h+=legendHtml();
    h+='<p class="mt-src">Tętnice parzyste pokazano po jednej stronie ciała (lewej). Źródło: '+esc(D.zrodlo||'Bochenek')+'.</p></div>';
    pan.innerHTML=h;pan.removeAttribute('data-id');layoutPan();return}
  var VZ=n.sys==='v',chain=pathOf(n).filter(function(q){return !q.g}),par=n.rp,grp=n.p&&n.p.g?n.p:null,ks=kids(n),la=n.la?trI('<i class="la">'+esc(n.la)+'</i>'):'';
  h+='<div class="mt-ph" data-mt="sheet"><span class="mt-grab" aria-hidden="true"></span><div class="mt-pt"><span class="mt-reg">'+esc(REGN[n.r]||'')+(n.typ==='luk'||n.typ==='kolo'?' · zespolenie':'')+'</span><h2>'+esc(cap(n.full))+'</h2>'+(la?'<p class="mt-la">'+la+'</p>':'')+'</div>'
    +'<button class="mt-pc" data-mt="pclose" aria-label="Zamknij opis">'+XI+'</button></div><div class="mt-pb">';
  /* droga krwi: tętnice – od serca do naczynia; żyły – od naczynia z prądem krwi do serca */
  var PK=VZ?'Droga krwi do serca':'Droga krwi od serca';if(VZ)chain.reverse();
  if(chain.length>1)h+='<nav class="mt-path" aria-label="'+PK+'"><span class="mt-k">'+PK+'</span><div class="mt-pw">'+chain.map(function(q){return q===n?'<b>'+esc(q.n)+'</b>':nb(q,'pth')}).join('<i aria-hidden="true">›</i>')+'</div></nav>';
  if(par)h+='<p class="mt-row"><span class="mt-k">'+(VZ?'Uchodzi do':'Odchodzi od')+'</span>'+nb(par)+(grp?'<em>'+esc(grp.n)+'</em>':'')+(n.u==='dalej'?'<em>przedłużenie</em>':'')+'</p>';
  if(n.zr2&&BY[n.zr2])h+='<p class="mt-row"><span class="mt-k">Drugie źródło</span>'+nb(BY[n.zr2])+(BY[n.zr2].rp?'<em>z: '+esc(BY[n.zr2].rp.n)+'</em>':'')+'</p>';
  if(n.do&&BY[n.do])h+='<p class="mt-row"><span class="mt-k">Współtworzy</span>'+nb(BY[n.do])+'</p>';
  if(TWORZY[n.id])h+='<p class="mt-row"><span class="mt-k">Współtworzy</span>'+TWORZY[n.id].map(function(q){return nb(q)}).join('')+'</p>';
  if(n.jak&&BY[n.jak])h+='<p class="mt-row"><span class="mt-k">Dalej jak</span>'+nb(BY[n.jak])+'</p>';
  if(n.i)h+='<p class="mt-i">'+esc(n.i)+'</p>';
  if(n.tworza)h+='<div class="mt-brs"><span class="mt-k">Tworzą je</span><div class="mt-bl">'+n.tworza.map(function(id){return BY[id]?nb(BY[id],'br'):''}).join('')+'</div></div>';
  if(n.zesp)h+='<p class="mt-row"><span class="mt-k">Zespolenie</span>'+n.zesp.map(function(id){return BY[id]?nb(BY[id]):''}).join('')+'</p>';
  if(ks.length){var item=function(c){return nb(c,'br'+(c.u==='dalej'||c.u==='tor'?' big':''),c.u==='dalej'?'<small>dalej: </small>':'')};
    h+='<div class="mt-brs"><span class="mt-k">'+(VZ?'Dopływy':'Gałęzie')+' <b>'+ks.length+'</b></span>';var plain=[],out='';
    n.c.forEach(function(c){if(c.typ==='kolo')return;if(c.g){if(plain.length){out+='<div class="mt-bl">'+plain.join('')+'</div>';plain=[]}
        out+='<div class="mt-bg"><em>'+esc(c.n)+(c.d?' – '+esc(c.d):'')+'</em><div class="mt-bl">'+c.c.map(item).join('')+'</div></div>'}else plain.push(item(c))});
    if(plain.length)out+='<div class="mt-bl">'+plain.join('')+'</div>';h+=out+'</div>'}
  (n.c||[]).forEach(function(c){if(c.typ==='kolo')h+='<p class="mt-row"><span class="mt-k">Zespolenie</span><button class="mt-ch" data-mt="go" data-v="'+esc(c.id)+'">'+esc(c.n)+'</button></p>'});
  h+='<div class="mt-act">';
  if(ks.length)h+='<button class="mt-b" data-mt="tog">'+(childrenShown(n)?(VZ?'Zwiń dopływy na mapie':'Zwiń gałęzie na mapie'):(VZ?'Rozwiń dopływy na mapie':'Rozwiń gałęzie na mapie'))+'</button>';
  platesOf(n).forEach(function(f){var kn=BY[f.key];h+='<button class="mt-b pl" data-mt="plate" data-v="'+esc(f.id)+'">Tablica '+esc(f.id)+(kn?': '+esc(f.t||kn.n):'')+'</button>'});
  h+='<button class="mt-b" data-mt="show">Pokaż na rycinie</button>';
  if(ks.length)h+='<button class="mt-b" data-mt="q1">'+(VZ?'Sprawdź się z dopływów':'Sprawdź się z gałęzi')+'</button>';
  h+='</div>';
  if(n.pg)h+='<p class="mt-src">'+(I.book||'')+'<span>'+esc(srcOf(n))+', s. '+esc(n.pg)+(n.s?'':' (rozdział)')+'</span></p>';
  h+='</div>';
  var keepFull=pan.classList.contains('full')&&pan.getAttribute('data-id')===n.id;
  pan.hidden=false;pan.innerHTML=h;pan.setAttribute('data-id',n.id);pan.classList.toggle('mt-v',VZ);pan.classList.toggle('full',keepFull);pan.scrollTop=0;layoutPan()}
function legendHtml(){return '<div class="mt-legend"><span class="mt-k">Numerki na rycinie</span><ol>'+NUMS.map(function(n,i){return '<li><button data-mt="go" data-v="'+esc(n.id)+'"><b>'+(i+1)+'</b>'+esc(n.n)+'</button></li>'}).join('')+'</ol></div>'}
function legend(){if(!pan||ST.sel)return;if(!wide()){var e=$('.mt-legsheet',root);return}var key=NUMS.map(function(n){return n.id}).join(',');if(pan._lk===key)return;pan._lk=key;panel()}
/* arkusz na telefonie: przeciąganie palcem (uchwyt; w stanie „podgląd” także treść), dwa progi: podgląd i pełny; zamknięcie w dół.
   W trakcie tylko transformacja (kompozytor), wysokość i obszar mapy zmieniane raz – po dociągnięciu do progu; potem wybrane naczynie
   wraca nad arkusz. Stuknięcie w uchwyt przełącza podgląd / pełny. */
function sheetDown(e){if(wide()||pan.hidden||e.button>0||!ST.sel)return;var hd=e.target.closest('.mt-ph'),bd=e.target.closest('.mt-pb');if(!hd&&!(bd&&!pan.classList.contains('full')))return;
  if(SHEET.anim)return;var t=evT(e);SHEET.drag={y0:e.clientY,t0:t,id:e.pointerId,go:0,hd:!!hd&&!e.target.closest('button'),S:[[t,e.clientY]]}}
function sheetMove(e){var d=SHEET.drag;if(!d||e.pointerId!==d.id)return;var t=evT(e),dy=e.clientY-d.y0;pushS(d.S,[t,e.clientY]);
  if(!d.go){if(Math.abs(dy)<7)return;d.go=1;try{pan.setPointerCapture(e.pointerId)}catch(_){}
    var FH=Math.round(stage.offsetHeight*.88),h0=pan.offsetHeight,full=pan.classList.contains('full'),PH=h0;
    if(full){pan.style.transition='none';pan.classList.remove('full');PH=pan.offsetHeight;pan.classList.add('full');void pan.offsetHeight;pan.style.transition=''}
    d.FH=FH;d.PH=Math.min(PH,FH);d.full=full;d.base=FH-h0;d.y0+=dy>0?7:-7;dy=e.clientY-d.y0;pan.classList.add('drag');pan.style.height=FH+'px';pan.style.transform='translate3d(0,'+d.base+'px,0)'}
  var off=d.base+dy;if(off<0)off=-(1-1/(-off*.55/80+1))*80;d.off=off;pan.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)'}
function sheetUp(e,cancel){var d=SHEET.drag;if(!d||e.pointerId!==d.id)return;SHEET.drag=null;var t=evT(e);
  if(!d.go){if(d.hd&&!cancel&&t-d.t0<400){pan.classList.toggle('full');layoutPan();sheetKeep()}return}
  SHEET.endT=performance.now();var v=velOf(d.S,t,1),off=d.off!=null?d.off:d.base,FH=d.FH,PH=d.PH,vis=FH-off,to;
  /* próg wg położenia rzutowanego (jak w iOS): widoczna wysokość − v·200 ms, najbliższy z: pełny, podgląd, zamknięty */
  var pj=vis-v*200;if(cancel)to=d.full?'full':'peek';else to=Math.abs(pj-FH)<Math.abs(pj-PH)?'full':pj>PH*.5||d.full?'peek':'close';/* z pełnego najwyżej do podglądu (jak w iOS) */
  var target=to==='full'?0:to==='peek'?FH-PH:FH+40,dur=RM?0:Math.round(clamp(Math.abs(target-off)/Math.max(.9,Math.abs(v))+120,180,320));
  SHEET.anim=1;pan.style.transition=dur?'transform '+dur+'ms cubic-bezier(.2,.85,.25,1)':'none';pan.style.transform='translate3d(0,'+target+'px,0)';
  clearTimeout(SHEET.T);SHEET.T=setTimeout(function(){SHEET.anim=0;pan.style.transition='';
    if(to==='close'){pan.classList.remove('full','drag');pan.style.height='';pan.style.transform='';select(null);return}
    pan.classList.toggle('full',to==='full');pan.classList.remove('drag');pan.style.height='';pan.style.transform='';layoutPan();sheetKeep()},dur+20)}
/* po zmianie wysokości arkusza wybrane naczynie wraca nad arkusz (jeśli jest miejsce) */
function sheetKeep(){var n=ST.sel&&BY[ST.sel];if(!n||wide())return;setTimeout(function(){uiRects();if(V.safe[3]-V.safe[1]>120)keepVisible(n)},30)}
/* ---------- wyszukiwarka ---------- */
function search(q){var box=$('.mt-res',root),inp=$('.mt-search input',root),t=norm(q).split(' ').filter(Boolean),t0=fold0(q).trim();if(!box)return;
  if(t0===':diag'){inp.value='';box.hidden=true;dgShow(!DG.on);return}
  if(!t.length&&!t0){box.hidden=true;box.innerHTML='';inp.setAttribute('aria-expanded','false');return}
  var res=[];ALL.forEach(function(n){if(n.typ==='serce'||(!n.art&&!n.g&&n.typ!=='kolo'&&!n.ox))return;if(n.g&&!(n.rp&&n.rp.art&&IBY[n.rp.id]))return;var sc=0,ws=n.key.split(' ');
    if(t0&&n.key0.indexOf(t0)>=0)sc+=n.key0.indexOf(t0)===0?60:30;
    for(var i=0;i<t.length;i++){var w=t[i],hit=0;for(var j=0;j<ws.length;j++){if(ws[j]===w){hit=3;break}if(ws[j].indexOf(w)===0)hit=Math.max(hit,2);else if(ws[j].indexOf(w)>=0)hit=Math.max(hit,1)}if(!hit){sc=-1;break}sc+=hit*10}
    if(sc>0)res.push({n:n,s:sc-n.dep*.2-(n.g?5:0)+(n.w||0)*2+(act(n)?3:0)})});
  res.sort(function(a,b){return b.s-a.s});res=res.slice(0,14);
  box.innerHTML=res.length?res.map(function(r,i){var n=r.n;return '<button role="option" id="mt-r'+i+'" data-mt="res" data-v="'+esc(n.id)+'"'+(i?'':' class="def"')+'><b>'+esc(cap(n.full))+(SYSL.length>1?' <em class="mt-sy '+n.sys+'">'+SYSN[n.sys]+'</em>':'')+'</b><small>'+(n.la?'<i>'+esc(n.la)+'</i> · ':'')+(n.g?'grupa gałęzi · ':'')+(n.rp?(n.sys==='v'?'uchodzi do: ':n.ox?'część: ':'od: ')+esc(n.rp.n):'')+'</small></button>'}).join('')
    :'<p class="mt-nores">'+(HASV?'Brak naczynia o takiej nazwie':'Brak tętnicy o takiej nazwie')+'</p>';
  box.hidden=false;inp.setAttribute('aria-expanded','true')}
function searchKey(e){var box=$('.mt-res',root),inp=e.target;if(e.key==='Escape'){if(!box.hidden){box.hidden=true;inp.setAttribute('aria-expanded','false');e.stopPropagation();e.preventDefault()}else if(inp.value){inp.value='';e.stopPropagation();e.preventDefault()}return}
  if(box.hidden)return;var bs=$$('button',box),i=bs.findIndex(function(b){return b.classList.contains('cur')});
  /* klawiatura (wzorzec listy z podpowiedzią): pierwszy wynik jest domyślny dla Enter; strzałka w dół zaznacza pierwszy, potem kolejne;
     wyniki obu układów w jednej liście – kolejność to trafność (z lekką premią układu czynnego), bez przeskakiwania między układami */
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!bs.length)return;if(i>=0){bs[i].classList.remove('cur');bs[i].removeAttribute('aria-selected')}
    i=i<0?(e.key==='ArrowDown'?0:bs.length-1):(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach(function(b){b.classList.remove('def')});bs[i].classList.add('cur');bs[i].setAttribute('aria-selected','true');inp.setAttribute('aria-activedescendant','mt-r'+i);bs[i].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();var j=i>=0?i:0;if(bs[j])pick(bs[j].getAttribute('data-v'))}}
function pick(id){var box=$('.mt-res',root),inp=$('.mt-search input',root);box.hidden=true;inp.setAttribute('aria-expanded','false');inp.blur();var n=BY[id];if(!n)return;
  if(n.typ==='kolo'){var f=FRL.filter(function(f){return f.key===n.id||f.kolo})[0];if(f){flyPlate(f)}hint(n.n);return}
  /* grupa gałęzi: rozwiń i pokaż naczynie, od którego odchodzi; grupa bez narysowanego rodzica – pierwsze naczynie z grupy */
  if(n.g){var p=n.rp;if(p&&p.art&&IBY[p.id]){ST.x[p.id]=1;bump();select(p.id,'fly')}else{var k0=kids(n).filter(function(c){return IBY[c.id]})[0];if(k0)select(k0.id,'fly')}return}
  select(id,'fly')}

/* ---------- sprawdzian ---------- */
function setQuiz(on,scope){ST.quiz=on?1:0;QR={};var b=$('[data-mt=quiz]',root);if(b)b.setAttribute('aria-pressed',on?'true':'false');$('.mt-qbar',root).hidden=!on;
  if(on&&ST.lab==='num')setLab('n');layoutPan();sxRender();save();req()}
function quizBar(){var e=$('.mt-qn',root);if(!e)return;var t=QZN.b?('<i class="mt-w">Odsłonięte </i><b>'+QZN.a+'</b> z '+QZN.b):'Przybliż rycinę – pojawią się pytajniki';if(e._t!==t){e._t=t;e.innerHTML=t}}
function setLab(v){ST.lab=v;$$('[data-mt=lab]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===v?'true':'false')});if(v==='num'&&ST.quiz)setQuiz(false);if(v==='num'&&!wide())hint('Dotknij numerka, aby zobaczyć nazwę');pan._lk=null;if(!ST.sel)panel();save();req()}
function setMode(m){ST.mode=ST.mode===m?'auto':m;ST.x={};$('[data-mt=expall]',root).setAttribute('aria-pressed',ST.mode==='all'?'true':'false');$('[data-mt=colall]',root).setAttribute('aria-pressed',ST.mode==='trunks'?'true':'false');
  bump();if(ST.sel)panel();save();req();if(ST.mode==='all')hint(ST.sys==='v'?'Rozwinięto wszystkie dopływy – '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):'Rozwinięto wszystkie gałęzie – '+NART+' tętnic'+(ST.sys==='all'?', '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):''))}
/* tryb układów: Tętnice / Żyły / Wszystko (wyciszony układ zostaje bladym cieniem); keep – wybór zaraz ustawi select() */
function setSys(m,keep){if(SYSL.indexOf(m)<0&&!(m==='all'&&SYSL.length>1))m='a';var ch=ST.sys!==m;ST.sys=m;
  if(root)$$('[data-mt=sys]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===m?'true':'false')});if(!ch)return;
  var n=ST.sel&&BY[ST.sel];if(!keep&&n&&!act(n)){ST.sel=null;selSet();bump();panel()}if(HOV&&!act(HOV))HOV=null;
  if(V.open)useSet(m);else LSK=m;V.relab=1;HL.dirty=1;hvDraw();if(pan)pan._lk=null;if(!keep){save();req()}if(SX.el&&V.open){if(!ST.sel)sxAutoNow();sxRender()}}

/* ---------- zdarzenia ---------- */
function onClick(e){if(SHEET.endT&&performance.now()-SHEET.endT<80)return;var b=e.target.closest('[data-mt]');if(!b||!root.contains(b))return;var a=b.getAttribute('data-mt'),v=b.getAttribute('data-v');
  if(a==='close'){close();return}
  if(a==='reg'){if(v==='all')dgTap();regFly(v);return}
  if(a==='zin'){zoomBy(1.6);return}if(a==='zout'){zoomBy(1/1.6);return}if(a==='fit'){regFly('all');return}
  if(a==='expall'){setMode('all');return}if(a==='colall'){setMode('trunks');return}
  if(a==='lab'){setLab(v);return}if(a==='sys'){setSys(v);return}
  if(a==='quiz'){setQuiz(!ST.quiz);if(ST.quiz)hint('Dotknij znaku zapytania, aby odsłonić nazwę');return}
  if(a==='revall'){for(var id in LB)QR[id]=1;save();req();sxRender();return}if(a==='again'){QR={};save();req();sxRender();return}
  if(a==='go'){select(v,'fly');return}if(a==='res'){pick(v);return}
  if(a==='pclose'){select(null);return}
  if(a==='plate'){var f=FR[v];if(f)flyPlate(f);if(!wide())pan.classList.remove('full');layoutPan();return}
  if(a==='show'){var n=BY[ST.sel];if(n){if(!wide())pan.classList.remove('full');layoutPan();flyToNode(n,nearInst(n))}return}
  if(a==='tog'){var n2=BY[ST.sel];if(!n2)return;var on=!childrenShown(n2);ST.x[n2.id]=on?1:0;bump();panel();save();req();if(on)flyToNode(n2,nearInst(n2));return}
  if(a==='q1'){var n3=BY[ST.sel];if(!n3)return;ST.x[n3.id]=1;bump();setQuiz(true);kids(n3).forEach(function(c){delete QR[c.id]});flyToNode(n3,nearInst(n3));return}}
function regFly(v){$$('[data-mt=reg]',root).forEach(function(b){var on=b.getAttribute('data-v')===v;b.setAttribute('aria-pressed',on?'true':'false');
    /* wybrany przycisk okolicy zawsze widoczny w przewijanym pasku */
    if(on){var cr=b.parentNode,q=b.getBoundingClientRect(),w=cr.getBoundingClientRect(),dx=q.right>w.right-14?q.right-w.right+14:q.left<w.left+14?q.left-w.left-14:0;if(dx)try{cr.scrollBy({left:dx,behavior:RM?'auto':'smooth'})}catch(e){cr.scrollLeft+=dx}}});uiRects();
  if(v==='all'){flyTo(camFor(WB.slice(),14,4));return}/* na szerokim ekranie okolica razem z tablicą szczegółów */var b=(wide()&&MTL.R[v+'W'])||MTL.R[v];if(b)flyTo(camFor(b,16,6))}
function BODYB(){var f=FR.body;return [f.bb[0],f.bb[1],f.bb[2],f.bb[3]]}
function onKey(e){if(e.key==='Escape'){if(e.target.closest&&e.target.closest('.mt-search'))return;e.preventDefault();if(ST.sel){select(null);return}if(ST.quiz){setQuiz(false);return}close();return}
  if(e.key==='Tab'){var f=$$('button:not([disabled]),input,canvas[tabindex]',root).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}return}
  if(e.target.tagName==='INPUT')return;
  if(e.key==='+'||e.key==='='){zoomBy(1.6);e.preventDefault()}else if(e.key==='-'||e.key==='_'){zoomBy(1/1.6);e.preventDefault()}else if(e.key==='0'){regFly('all');e.preventDefault()}
  else if(e.key==='/'){var i=$('.mt-search input',root);i.focus();e.preventDefault()}
  else if(/^Arrow/.test(e.key)&&e.target===V.in){var d=80,dx=e.key==='ArrowLeft'?d:e.key==='ArrowRight'?-d:0,dy=e.key==='ArrowUp'?d:e.key==='ArrowDown'?-d:0;var b=bounds(V.k,0,0);flyTo({k:V.k,tx:clamp(V.tx+dx,b[0],b[1]),ty:clamp(V.ty+dy,b[2],b[3])},220);e.preventDefault()}}

/* ---------- pamięć stanu (bez adresu URL) ---------- */
function save(){clearTimeout(SAVE_T);SAVE_T=setTimeout(function(){try{var s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2);
  localStorage.setItem(KEY,JSON.stringify({x:ST.x,mode:ST.mode,lab:ST.lab,sel:ST.sel,quiz:ST.quiz,qr:QR,sys:ST.sys,hl:ST.hl||1,cam:[Math.round(c[0]),Math.round(c[1]),+V.k.toFixed(4)]}))}catch(_){}},250)}
function restore(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(!s)return null;ST.x=s.x||{};ST.mode=s.mode||'auto';ST.lab=s.lab==='num'?'num':'n';ST.sel=s.sel&&BY[s.sel]&&(IBY[s.sel]||BY[s.sel].ox)?s.sel:null;ST.quiz=s.quiz?1:0;QR=s.qr||{};
  ST.sys=SYSL.indexOf(s.sys)>0||s.sys==='all'&&SYSL.length>1?s.sys:'a';ST.hl=s.hl>=1&&s.hl<=3?s.hl:ST.hl||1;if(ST.sel&&!act(BY[ST.sel]))ST.sys=BY[ST.sel].sys;return s}catch(_){return null}}

/* ---------- otwieranie i zamykanie ---------- */
var HIST=0;
function open(){if(V.open)return;lastFocus=document.activeElement;if(!WB||!INS.length)return;if(!BUILT)build();document.body.appendChild(root);V.open=1;document.documentElement.classList.add('mt-on');
  colors(root);var st=restore();selSet();bump();
  $$('[data-mt=sys]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===ST.sys?'true':'false')});useSet(ST.sys);
  $('[data-mt=expall]',root).setAttribute('aria-pressed',ST.mode==='all'?'true':'false');$('[data-mt=colall]',root).setAttribute('aria-pressed',ST.mode==='trunks'?'true':'false');
  $$('[data-mt=lab]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===ST.lab?'true':'false')});
  $('[data-mt=quiz]',root).setAttribute('aria-pressed',ST.quiz?'true':'false');$('.mt-qbar',root).hidden=!ST.quiz;
  panel();onResize();uiRects();
  if(st&&st.cam){var s=V.safe,L=kLim(),k=clamp(st.cam[2],L[0],L[1]);V.k=k;V.tx=(s[0]+s[2])/2-st.cam[0]*k;V.ty=(s[1]+s[3])/2-st.cam[1]*k}
  else{var c=startCam();V.k=c.k;V.tx=c.tx;V.ty=c.ty}
  try{history.pushState({mt:1},'');HIST=1}catch(_){}window.addEventListener('popstate',onPop);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){TW={};SXW={};SXWR={};sxRender(true);req()});
  sxOpenApp();if(dgWanted())dgShow(true);
  V.in.focus({preventScroll:true});req()}
function startCam(){uiRects();var b=BODYB();return camFor([b[0],b[1]-10,b[2],b[3]+10],10,3)}
function onPop(){if(V.open)close(true)}
function close(fromPop){if(!V.open)return;V.open=0;save();stopCam();if(V.raf){cancelAnimationFrame(V.raf);V.raf=0}window.removeEventListener('popstate',onPop);
  if(!fromPop&&HIST){HIST=0;try{history.back()}catch(_){}}HIST=0;if(DG.on){clearInterval(DG.t);if(DG.el)DG.el.remove();DG.el=null;DG.on=0}root.remove();document.documentElement.classList.remove('mt-on');dropTiles();teaserFlush();
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(_){}}


/* ===== Układ oddechowy – trzeci układ ryciny (system 'o'). Umowa: work_mapa/odd/ODD_CONTRACT.md.
   Dane: DO (data/mapa_odd.json), rysunek: MTLO.X (tools/app_mapa_odd_layout.js) – oba wstawia asm.sh; bez nich DO=null i ten plik nic nie robi.
   Nowe prymitywy obok rur naczyń: obszary (A – wielokąt z kreskowaniem, zagnieżdżone: płuco › płat › segment), rury (T), linie (L – szczeliny,
   granice, linie rzutu) i znaczniki (M – otwory, ujścia). Wszystkie trafiają do ITEMS (kolejność malowania jak narządy i naczynia), mają cień
   w trybach innych układów, trafienia z przechodzeniem w głąb (kolejne stuknięcie w to samo miejsce: płat → segment), podpisy z poziomem szczegółów,
   własne podświetlenie (ostry kontur + ciepła poświata papieru, reszta cofa się) i panel z położeniem, częściami, czynnością i naczyniami. ===== */
var HASO=false,NODD=0,ROOTO=null,OX={items:[],by:{},last:null,px:{}};
(function(){
if(typeof DO!=='object'||!DO||!DO.drzewo||typeof MTLO!=='object'||!MTLO||!MTLO.X||!MTLO.X.length)return;
var dup=[];(function w(n){if(BY[n.id])dup.push(n.id);(n.c||[]).forEach(w)})(DO.drzewo);
if(dup.length){try{console.warn('mapa: układ oddechowy pominięty – powtórzone id: '+dup.slice(0,5).join(', '))}catch(_){}return}

/* ---------- 1. węzły ---------- */
function fullO(s){return full(s).replace(/(^|[\s(\/])mm\. /g,'$1mięśnie ').replace(/(^|[\s(\/])m\. /g,'$1mięsień ')}
function prepO(n,p,dep){n.p=p||null;n.c=n.c||[];n.g=false;n.w=0;n.r=n.r||(p?p.r:'odd');n.dep=dep;n.full=fullO(n.n);n.sys='o';n.ox=1;n.rp=p||null;n.pg=n.s||(p?p.pg:'')||'';n.art=false;
  BY[n.id]=n;n.ord0=ALL.length;ALL.push(n);NODD++;n.key=norm(n.full)+' | '+norm(n.la);n.key0=fold0(n.n)+' '+fold0(n.la);n.c.forEach(function(c){prepO(c,n,dep+1)})}
ROOTO=DO.drzewo;prepO(ROOTO,null,0);NODD--;
(DO.regiony||[]).forEach(function(r){if(!REGN[r.id])REGN[r.id]=r.n});
HASO=MTLO.X.some(function(a){return BY[a[1]]&&BY[a[1]].ox});if(!HASO)return;
SYSL.push('o');SYSN.o='Oddechowy';
var TYPN={narzad:'narząd',czesc:'część',linia:'linia',otwor:'otwór',chrzastka:'chrząstka',naczynia:'naczynia',sciana:'ściana',malzowina:'małżowina',przewod:'przewód',
  obszar:'obszar',zatoka:'zatoka',staw:'staw',wiezadlo:'więzadło',blona:'błona',jama:'jama',miesien:'mięsień','grupa-m':'mięśnie',oskrzele:'oskrzele','oskrzele-seg':'oskrzele segmentowe',
  plat:'płat',segment:'segment oskrzelowo-płucny',bruzda:'wycisk',powierzchnia:'powierzchnia',tetnica:'tętnica',zyla:'żyła',zachylek:'zachyłek','linia-or':'linia orientacyjna',droga:'drogi oddechowe',
  brzeg:'brzeg',kat:'kąt',kosc:'kość',warstwa:'warstwa',gruczoly:'gruczoły',fald:'fałd',wezly:'węzły chłonne',powiez:'powięź','grupa-t':'tętnice',drzewo:'drzewo'};

/* ---------- 2. barwy i style ---------- */
var OS={},OL={};
XH.colors=XH.colors||[];XH.colors.push(function(el,g,pal){var od=g('--mt-odd','#3f8676'),dd=g('--mt-odd-deep','#24594d'),sf=C.surf;
  C.ODD=mixc(od,sf,.15);C.ODD2=mixc(od,sf,.32);C.pa.o=pal(od,dd,C.ODD,C.ODD2);C.pa.o.eng=cs(mixc(dd,[42,36,32],.55));
  var T={LUNGO:mixc([214,178,168],sf,.34),CART:mixc([150,190,200],sf,.36),MUCO:mixc([214,128,112],sf,.22),OLFO:mixc([226,190,92],sf,.34),MUSO:mixc([196,118,96],sf,.30),
    LIGO:mixc([206,196,166],sf,.42),SKINO:mixc([226,198,170],sf,.42),MUCD:mixc([168,92,82],sf,.30),CAVO:mixc(od,sf,.05),PLEO:mixc([120,170,190],sf,.20),AIRO:mixc([110,160,175],sf,.16),BONEO:mixc([214,196,160],sf,.30),FATO:mixc([217,164,65],sf,.22),NODEO:mixc([128,150,96],sf,.30),GLANDO:mixc([222,176,150],sf,.30),AIRWO:mixc([214,206,186],sf,.30)};
  /* segmenty: ten sam numer – ta sama jasna barwa w obu płucach */
  var SG=[[150,180,120],[214,178,110],[130,170,210],[226,150,120],[178,150,206],[196,202,110],[214,140,160],[110,190,180],[170,170,110],[140,150,190]];
  SG.forEach(function(c,i){T['SEG'+(i+1)]=mixc(c,sf,.52)});for(var k in T){C[k]=T[k];C.s[k]=cs(T[k])}
  C.s.ODD=cs(C.ODD);C.s.OINK=cs(dd);C.s.OENG=C.pa.o.eng;C.s.OGL=cs(dd,.22);C.s.OGF=cs(mixc(od,mixc(sf,C.paper,.5),.05))});
/* style obszarów: fill – klucz barwy; hatch – warstwy kreskowania; sw – grubość konturu (cień/światło); D – głębokość kopuły (ułamek boku);
   flat – bez kopuły; hid – kontur kropkowany (za narządem); sec – przekrój (kreskowanie skośne gęste) */
OS={lung:{fill:'LUNGO',D:.33,base:.02,gain:.9,ao:.3,hatch:[{ang:-38,sp:3.1,ampK:.25,lo:.42,lo2:.34,wmax:.75,op:.5}],sw:[.45,1.05],cop:.9,big:1},
  lobe:{fill:'LUNGO',D:.25,base:.0,gain:.85,ao:.25,hatch:[{ang:-38,sp:3.3,ampK:.2,lo:.46,lo2:.38,wmax:.7,op:.45}],sw:[.45,1.0],cop:.85,big:1},
  seg:{fill:'SEG',D:.18,base:.0,gain:.7,ao:.18,hatch:[{ang:-40,sp:3.6,ampK:.15,lo:.5,lo2:.42,wmax:.6,op:.4}],sw:[.4,.85],cop:.8},
  cart:{fill:'CART',D:.28,base:.02,gain:1.1,ao:.28,hatch:[{ang:-32,sp:2.5,ampK:.35,lo:.22,lo2:.16,wmax:1.15,op:.8}],sw:[.6,1.55],cop:1,sh:.5},
  mus:{fill:'MUSO',D:.22,base:.03,gain:1.05,ao:.22,hatch:[{ang:-60,sp:2.2,ampK:.25,lo:.26,lo2:.2,wmax:1.15,op:.78}],sw:[.6,1.5],cop:1,sh:.4,fib:1},
  muc:{fill:'MUCO',D:.2,base:.02,gain:.95,ao:.3,hatch:[{ang:-36,sp:2.8,ampK:.35,lo:.32,lo2:.25,wmax:1.0,op:.6}],sw:[.45,1.0],cop:.9},
  olf:{fill:'OLFO',D:.15,base:.0,gain:.8,ao:.2,hatch:[{ang:-36,sp:3.0,ampK:.25,lo:.4,lo2:.32,wmax:.8,op:.55}],sw:[.4,.9],cop:.85},
  lig:{fill:'LIGO',D:.12,base:.0,gain:.75,ao:.15,hatch:[{ang:-20,sp:2.4,ampK:.1,lo:.36,lo2:.3,wmax:.7,op:.55}],sw:[.4,.85],cop:.85},
  cav:{fill:'CAVO',D:.1,base:.0,gain:.6,ao:.1,hatch:[],sw:[.35,.7],cop:.7,dash:[1.3,2.4],fa:.6},
  sinus:{fill:'AIRO',D:.12,base:.0,gain:.6,ao:.25,hatch:[{ang:-38,sp:3.4,ampK:.2,lo:.34,lo2:.27,wmax:.7,op:.45}],sw:[.45,.95],cop:.9,fa:.55},
  sec:{fill:'BONEO',D:.06,base:.3,gain:.2,ao:0,hatch:[{ang:45,sp:1.9,ampK:0,lo:.1,lo2:null,wmax:.55,op:.6}],sw:[.5,1.0],cop:.9},
  air:{fill:'AIRO',D:.18,base:.04,gain:.9,ao:.3,hatch:[{ang:-38,sp:2.6,ampK:.3,lo:.3,lo2:.24,wmax:1.0,op:.65}],sw:[.45,1.0],cop:.9},
  pleura:{fill:'PLEO',D:.08,base:.0,gain:.6,ao:.1,hatch:[{ang:30,sp:3.4,ampK:0,lo:.3,lo2:.25,wmax:.55,op:.45}],sw:[.35,.8],cop:.85},
  rec:{fill:'PLEO',D:.06,base:.06,gain:.5,ao:0,hatch:[{ang:45,sp:2.2,ampK:0,lo:.05,lo2:null,wmax:.45,op:.5}],sw:[.35,.75],cop:.8,dash:[2.2,1.6]},
  concha:{fill:'MUCO',D:.3,base:.06,gain:1.25,ao:.35,hatch:[{ang:-34,sp:2.3,ampK:.45,lo:.24,lo2:.18,wmax:1.2,op:.82}],sw:[.6,1.55],cop:1,sh:.6},
  meat:{fill:'MUCD',D:.12,base:.32,gain:.6,ao:.2,hatch:[{ang:-36,sp:2.1,ampK:.2,lo:.28,lo2:.22,wmax:.9,op:.7}],sw:[.4,.9],cop:.8},
  hole:{fill:'HOLE',D:.4,base:.25,gain:1.0,ao:0,inv:1,hatch:[{ang:-32,sp:2.1,ampK:0,lo:.3,wmax:1.0,op:.7}],sw:[.5,1.0],cop:.95},
  hid:{fill:'CAVO',D:.1,base:0,gain:.5,ao:.1,hatch:[],sw:[.35,.7],cop:.75,dash:[1.2,2.2],fa:.18},
  ves:{fill:null,D:.2,base:.03,gain:1.0,ao:.2,hatch:[{ang:-40,sp:2.5,ampK:.3,lo:.3,lo2:.22,wmax:1.0,op:.6}],sw:[.45,1.0],cop:.95},
  airw:{fill:'AIRWO',D:.22,base:.02,gain:.9,ao:.2,hatch:[{ang:-24,sp:2.2,ampK:.2,lo:.3,lo2:.24,wmax:.9,op:.55}],sw:[.6,1.4],cop:1},
  node:{fill:'NODEO',D:.32,base:.04,gain:1.15,ao:.3,hatch:[{ang:-40,sp:1.7,ampK:.3,lo:.24,lo2:.18,wmax:1,op:.75}],sw:[.55,1.25],cop:1,sh:.35},
  gland:{fill:'GLANDO',D:.25,base:.03,gain:1.0,ao:.2,hatch:[{ang:-50,sp:1.6,ampK:.4,lo:.26,lo2:.2,wmax:.9,op:.7}],sw:[.45,1.0],cop:.95},
  fat:{fill:'FATO',D:.2,base:.04,gain:.9,ao:.2,hatch:[{ang:-36,sp:2.6,ampK:.4,lo:.34,lo2:.28,wmax:.8,op:.5}],sw:[.45,1.0],cop:.9},
  mem:{fill:'PLEO',D:.06,base:.06,gain:.5,ao:0,hatch:[],sw:[.4,.9],cop:.95},
  nose:{fill:'SKINO',fa:.55,D:.35,base:-.02,gain:1.05,ao:.3,hatch:[{ang:-38,sp:2.6,ampK:.45,lo:.28,lo2:.22,wmax:1.0,op:.7}],sw:[.5,1.1],cop:.95,sh:.4}};
/* style linii: w – szerokość (px ekranu przy kz=1, rośnie z przybliżeniem do wmax), dash, halo – papierowa obwódka */
OL={fiss:{w:1.05,wmin:1.1,wmax:2.6,halo:1,a:.95},border:{w:.9,wmin:1.0,wmax:2.2,dash:[5,3],a:.95,halo:1},lung:{w:.8,wmin:.9,wmax:2,a:.9},
  hidden:{w:.7,wmin:.8,wmax:1.6,dash:[2.2,2.2],a:.8},proj:{w:.5,wmin:.7,wmax:1.3,dash:[7,3,1.5,3],a:.75,ink:'eng'},groove:{w:.9,wmin:1,wmax:2.4,a:.85,dash:[3,1.8]},
  edge:{w:1.2,wmin:1.2,wmax:3,a:.95,halo:1},lig:{w:1.6,wmin:1.4,wmax:3.4,a:.9,cas:1},
  wall:{w:1.1,wmin:1.0,wmax:2.6,a:.95},segb:{w:.7,wmin:.8,wmax:1.7,dash:[4,2.4],a:.8,halo:1},septum:{w:.45,wmin:.55,wmax:1.1,a:.6},ves:{w:.9,wmin:.9,wmax:2.2,a:.95,halo:1}};

/* ---------- 3. wystąpienia (budowane razem ze światem: hook 'items') ---------- */
function pip(pg,x,y){var c=false,n=pg.length>>1;for(var i=0,j=n-1;i<n;j=i++){var xi=pg[2*i],yi=pg[2*i+1],xj=pg[2*j],yj=pg[2*j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function pathOfPts(P,closed){var Q=new Path2D();Q.moveTo(P[0],P[1]);for(var k=2;k<P.length;k+=2)Q.lineTo(P[k],P[k+1]);if(closed)Q.closePath();return Q}
function segD(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,l2=dx*dx+dy*dy,t=l2?clamp(((px-ax)*dx+(py-ay)*dy)/l2,0,1):0;return Math.hypot(ax+dx*t-px,ay+dy*t-py)}
function anchorOf(pg,bb){/* punkt wewnątrz wielokąta możliwie daleko od brzegu (siatka 9×9, potem 7×7 wokół najlepszego) */
  function score(x,y){if(!pip(pg,x,y))return -1;var d=1e9;for(var i=0;i<pg.length;i+=2){var j=(i+2)%pg.length,e=segD(x,y,pg[i],pg[i+1],pg[j],pg[j+1]);if(e<d)d=e}return d}
  var best=[(bb[0]+bb[2])/2,(bb[1]+bb[3])/2],bs=score(best[0],best[1]),w=bb[2]-bb[0],h=bb[3]-bb[1],i,j;
  for(i=1;i<10;i++)for(j=1;j<10;j++){var x=bb[0]+w*i/10,y=bb[1]+h*j/10,s=score(x,y);if(s>bs){bs=s;best=[x,y]}}
  for(var r=0;r<2;r++){var sw=w/(10*(r+2)),sh=h/(10*(r+2)),b0=best.slice();for(i=-3;i<=3;i++)for(j=-3;j<=3;j++){var x2=b0[0]+i*sw,y2=b0[1]+j*sh,s2=score(x2,y2);if(s2>bs){bs=s2;best=[x2,y2]}}}
  return best}
/* ostre narożniki obszaru: o.cn = indeksy wierzchołków (zdublowany wierzchołek = zerowa styczna w krzywej Catmulla-Roma → narożnik) */
function cnDup(P,cn){if(!cn||!cn.length)return P;var S={},o=[],i;cn.forEach(function(q){S[q]=1});for(i=0;i<P.length;i+=2){o.push(P[i],P[i+1]);if(S[i>>1])o.push(P[i],P[i+1])}return o}
function mkItem(a,j){var k=a[0],n=BY[a[1]],f=FR[a[2]];if(!n||!n.ox){try{console.warn('mapa: układ oddechowy – nieznane id '+a[1])}catch(_){}return null}
  if(!f)throw new Error('mapa: brak ramki '+a[2]+' dla '+a[1]);
  var o=a[6]||{},P=ptsW(f,a[3]),it={ox:1,n:n,f:f,k:k,o:o,ix:j,z:o.z!=null?o.z:0};
  if(k==='A'){var pg=o.raw?P:resample(cr(cnDup(P,o.cn),true,Math.min(1.2,o.st||1.2)*f.s),Math.max(.12,(o.st||1.2)*f.s),true),S=OS[o.s||'lobe']||OS.lobe,ar=Math.abs(area(pg)),bo={};
    for(var q in S)bo[q]=S[q];bo.D=(o.D!=null?o.D*f.s:Math.max(3,Math.sqrt(ar)*(S.D||.2)));if(o.grooves)bo.grooves=o.grooves.map(function(G){return [ptsW(f,G[0]),G[1]*f.s,G[2]*f.s]});
    it.S=S;it.pg=pg;it.B=new Blob(pg,bo);it.bb=it.B.bb;it.P=it.B.body;it.ar=ar;it.sz=Math.sqrt(ar);
    it.anc=o.la&&o.la.length===2?F2W(f,o.la[0],o.la[1]):anchorOf(pg,it.bb);it.draw=drawA;it.ghost=ghostA}
  else if(k==='T'){var T=new Tube(P,a[4]*f.s,a[5]*f.s,{e0:o.e0||'round',e1:o.e1||'round',b0:o.b0,b1:o.b1});it.TB=T;it.bb=T.bb;it.P=T.body;it.len=T.len;it.sz=T.len;it.draw=drawT;it.ghost=ghostT}
  else if(k==='L'){var pl=o.raw?P:resample(cr(P,!!o.closed,.8*f.s),Math.max(.4,.8*f.s),!!o.closed);it.pl=pl;it.P=pathOfPts(pl,!!o.closed);it.bb=bbOf(pl,2);var L=0;for(var i=2;i<pl.length;i+=2)L+=Math.hypot(pl[i]-pl[i-2],pl[i+1]-pl[i-1]);
    it.len=L;it.sz=L;it.LS=OL[o.s||'fiss']||OL.fiss;it.draw=drawL;it.ghost=ghostL}
  else if(k==='M'){it.x=P[0];it.y=P[1];it.r=(a[4]||1.6)*f.s;it.ry=it.r*(o.ry||1);it.rot=o.rot||0;it.bb=[it.x-it.r-2,it.y-it.ry-2,it.x+it.r+2,it.y+it.ry+2];it.sz=it.r*2;it.draw=drawM;it.ghost=function(){}}
  else return null;
  it.samp=sampO;return it}
/* elementy kontekstu z rysunku tętnic zastąpione przez ten rysunek (lista do usunięcia przy scalaniu: work_mapa/odd/MERGE.md) */
var HIDE=[function(it,a){return it.f.id==='body'&&it.tube&&it.kind==='bone'&&a[2][0]===0&&(a[2][1]===272||a[2][1]===364)},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='lung'},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='ph'&&Math.abs(Math.abs((it.bb[0]+it.bb[2])/2)-43)<6&&Math.abs((it.bb[1]+it.bb[3])/2-406)<10},
  function(it,a){return it.f.id==='body'&&!it.tube&&it.kind==='bone'&&a[2].length>=12&&a[2][0]===0&&(a[2][1]===237||a[2][1]===267)}];
/* narządy kontekstu przyciemniane TYLKO w trybie Oddechowy (komórki okna malowane są dla bieżącego trybu – zmiana trybu podnosi MSW w znaczniku wersji
   i przemalowuje widok, 40_view.js): tarczyca przed tchawicą, serce przed wnękami */
var DIMO=[[function(it){var b=it.bb,f=it.f;if(f.id!=='body'||it.kind!=='kidney'||!b)return false;var cx=((b[0]+b[2])/2-f.x)/f.s,cy=((b[1]+b[3])/2-f.y)/f.s;return Math.abs(cx)<6&&Math.abs(cy-275)<16},.22],
  [function(it){return it.f.id==='body'&&it.kind==='heart'},.32],
  [function(it){var b=it.bb;return it.f.id==='body'&&it.tube&&(it.kind==='bone'||it.kind==='ure')&&it.z>=-44.5&&it.z<=-43.5&&b&&b[1]>290&&b[3]<640&&Math.abs((b[0]+b[2])/2)<150},.55],
  [function(it){var b=it.bb;return it.f.id==='body'&&!it.tube&&it.kind==='bone'&&it.z===-43&&b&&b[1]>300&&b[3]<560},.6]];
function dimDraw(m){return function(ctx,kz,dpr,clip,tz){var o=this.o,a=o.a;if(sysNow()==='o')o.a=(a==null?1:a)*m;try{drawOrgan(ctx,this,kz,dpr,clip,this.ix)}finally{o.a=a}}}
/* kółka tablic: w trybie Oddechowy tylko tablice tego układu; w trybach Tętnice/Żyły tablice oddechowe ukryte (ich rycina bez zmian) */
XH.ring=XH.ring||[];XH.ring.push(function(f){var s=sysNow(),n=f.key&&BY[f.key];if(!n)return;if(s==='o'&&!n.ox)return false;if((s==='a'||s==='v')&&n.ox)return false});
XH.items=XH.items||[];XH.items.push(function(IT){var n0=IT.length;OX.hidden=[];OX.dim=[];
  IT.forEach(function(it){if(!it.org||it.draw)return;for(var h=0;h<DIMO.length;h++)if(DIMO[h][0](it)){it.draw=dimDraw(DIMO[h][1]);OX.dim.push(it.ix);break}});
  IT.forEach(function(it){if(!it.org||!MTL.O[it.ix])return;var a=MTL.O[it.ix];for(var h=0;h<HIDE.length;h++)if(HIDE[h](it,a)){it.o.kmin=1e9;it.o.ph=1;OX.hidden.push(it.ix);break}});
  MTLO.X.forEach(function(a,j){var it=mkItem(a,j);if(!it)return;it.ord=IT.length;
    it.zz=it.z+(it.k==='A'?it.n.dep*.0004:it.k==='L'?.03:it.k==='M'?.04:.02)+j*1e-6;IT.push(it);OX.items.push(it);(OX.by[it.n.id]=OX.by[it.n.id]||[]).push(it)});
  OX.n=IT.length-n0;OX.grid=null});

/* ---------- 4. rysowanie ---------- */
function visO(it,kz,tz){var o=it.o;if(o.k0&&kz<o.k0)return false;if(!tz&&o.k1&&kz>o.k1)return false;return true}
/* LOD: element o progu o.k0 wchodzi płynnie w przedziale [k0, 1.41·k0] (≈ jeden poziom kafli, poziomy co √2) */
function lodA(it,kz){var k0=it.o.k0;if(!k0)return 1;var t=(kz-k0)/(.41*k0);return t>=1?1:t<=0?0:t*t*(3-2*t)}
function sysNow(){return RSYS||ST.sys}
function palO(it){return it.o.ink==='a'?C.pa.a:it.o.ink==='v'?C.pa.v:C.pa.o}
function fillO(it){var S=it.S,k=it.o.fill||S.fill;if(k==='SEG')k='SEG'+(it.n.nr||((it.n.dep%10)+1));if(it.o.ink)return palO(it).fill;return C.s[k]||k||palO(it).fill}
function drawA(ctx,kz,dpr,clip,tz){var it=this,o=it.o,S=it.S,B=it.B,K=palO(it);if(!visO(it,kz,tz))return;var a0=ctx.globalAlpha,all=sysNow()==='all'&&S.big?.72:1;
  ctx.globalAlpha=a0*(o.a!=null?o.a:S.a||1)*all*lodA(it,kz);
  if(S.sh&&!o.nosh){var d2=(B.o.D*.12+2/kz)*S.sh;drawShadow(ctx,B.body,SHD[0]*d2,SHD[1]*d2,kz,dpr,.55)}
  ctx.fillStyle=fillO(it);if(S.fa!=null||o.fa!=null){var a1=ctx.globalAlpha;ctx.globalAlpha=a1*(o.fa!=null?o.fa:S.fa);ctx.fill(B.body);ctx.globalAlpha=a1}else ctx.fill(B.body);
  if(S.hatch&&S.hatch.length&&!o.nohatch&&kz*it.sz>14){var cc=[clip[0],clip[1],clip[2],clip[3]];ctx.save();ctx.clip(B.body);
    S.hatch.forEach(function(H,j){var R=new Runs(),H2={};for(var q in H)H2[q]=H[q];H2.amp=(H.ampK||0)*B.o.D;if(o.hang!=null)H2.ang=o.hang+j*60;B.hatchInto(R,H2,kz,cc,it.ix*7+j);strokeRuns(ctx,R,o.ink?K.ink:C.s.OENG,H.op||1,kz)});
    ctx.restore()}
  if(S.fib&&o.fib){ctx.save();ctx.clip(B.body);ctx.strokeStyle=o.ink?K.ink:C.s.OENG;ctx.globalAlpha*=.38;ctx.lineWidth=.55/kz;
    /* włókna: ścieżka niezależna od kz – budowana raz na element (jak it.GP), nie w każdej komórce */
    var P2=it.FP;if(!P2){P2=it.FP=new Path2D();o.fib.forEach(function(L){var w=ptsW(it.f,L),p=cr(w,false,.8);P2.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)P2.lineTo(p[i],p[i+1])})}ctx.stroke(P2);ctx.restore()}
  if(B.o.grooves&&kz*B.o.D>4){ctx.save();ctx.clip(B.body);ctx.strokeStyle=C.s.OENG;ctx.globalAlpha*=.55;ctx.lineCap='round';ctx.lineWidth=.8*EW/kz;
    (it.GP||(it.GP=B.o.grooves.map(function(G){return pathOfPts(cr(G[0],false,.6),false)}))).forEach(function(P){ctx.stroke(P)});ctx.restore()}
  if(o.noc){}
  else if(S.dash||o.hid){ctx.save();ctx.setLineDash((S.dash||[1.2,2.2]).map(function(d){return d/kz}));ctx.lineWidth=.9/kz;ctx.strokeStyle=o.ink?K.ink:C.s.OINK;ctx.globalAlpha*=.8;ctx.stroke(B.body);ctx.restore()}
  else strokeRuns(ctx,B.contour(S.sw[0],S.sw[1]),o.ink?K.ink:C.s.OINK,S.cop||.95,kz);
  if(it.n.nr&&o.nr!==0&&!tz&&kz*it.sz>34){var fs=clamp(it.sz*kz*.2,10,24)/kz,p=it.anc;ctx.save();ctx.font='600 '+fs.toFixed(3)+'px '+SER;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.lineJoin='round';ctx.strokeStyle=cs(C.paper,.85);ctx.lineWidth=3/kz;ctx.strokeText(it.n.nr,p[0],p[1]);ctx.fillStyle=C.s.OINK;ctx.fillText(it.n.nr,p[0],p[1]);ctx.restore()}
  ctx.globalAlpha=a0}
function drawT(ctx,kz,dpr,clip,tz){var it=this,o=it.o,T=it.TB,K=palO(it);if(!visO(it,kz,tz))return;var rpx=T.rmax*kz,cl=tubeClass(T.rm*kz),a0=ctx.globalAlpha;ctx.globalAlpha=a0*(o.a!=null?o.a:1)*lodA(it,kz);
  if(T.rm*kz<.95){ctx.save();ctx.lineCap='round';ctx.strokeStyle=K.ink;ctx.lineWidth=Math.max(1.25,T.rm*kz*2+.5)/kz;ctx.stroke(pathOfPts(axisOf(T),false));ctx.restore();ctx.globalAlpha=a0;return}
  if(o.hid){ctx.save();ctx.globalAlpha*=.5;ctx.fillStyle=K.fill;ctx.fill(T.body);ctx.restore();ctx.save();ctx.setLineDash([3/kz,2.2/kz]);ctx.lineWidth=.85/kz;ctx.strokeStyle=K.ink;ctx.globalAlpha*=.8;ctx.stroke(T.body);ctx.restore();ctx.globalAlpha=a0;return}
  if(rpx>=2&&!o.nosh){var d=(T.rm*.55+1.2/kz*2)*(o.sh!=null?o.sh:1);drawShadow(ctx,T.body,SHD[0]*d,SHD[1]*d,kz,dpr,.85)}
  ctx.fillStyle=o.fill?(C.s[o.fill]||o.fill):K.fill;ctx.fill(T.body);
  if(cl.sp){var R=new Runs(),cc=[clip[0]-T.rmax,clip[1]-T.rmax,clip[2]+T.rmax,clip[3]+T.rmax];T.rings(R,cl.sp*ES/kz,2.1*ES/kz,cc,cl.P);if(cl.lg)T.longs(R,cc,cl.P);ctx.save();ctx.clip(T.body);strokeRuns(ctx,R,K.ink,o.ink?1:.85,kz);ctx.restore()}
  else{var s=T.streak();ctx.save();ctx.clip(T.body);ctx.globalAlpha*=.42;ctx.fillStyle=K.ink;ctx.fill(s.sh);ctx.restore()}
  strokeRuns(ctx,T.contour(cl.w[0],cl.w[1]),K.ink,1,kz);if(T.e1==='cut')drawCut(ctx,T,kz,cl,K);ctx.globalAlpha=a0}
function axisOf(T){if(T._ax)return T._ax;var o=[];for(var i=0;i<T.n;i++)o.push(T.X[i],T.Y[i]);return T._ax=o}
function lineW(it,kz){var L=it.LS;return clamp(L.w*Math.sqrt(kz)*(it.o.w||1),L.wmin*(it.o.w||1),L.wmax*(it.o.w||1))/kz}
function drawL(ctx,kz,dpr,clip,tz){var it=this,o=it.o,L=it.LS;if(!visO(it,kz,tz))return;var w=lineW(it,kz),K=palO(it),ink=L.ink==='eng'?C.s.eng:(o.ink?K.ink:C.s.OINK);ctx.save();ctx.globalAlpha*=lodA(it,kz);ctx.lineCap=o.dash||L.dash?'butt':'round';ctx.lineJoin='round';
  if(L.halo||L.cas){ctx.strokeStyle=cs(C.paper,L.cas?.9:.7);ctx.lineWidth=w+(L.cas?1.6:2.2)/kz;ctx.stroke(it.P)}
  var ds=o.dash||L.dash;if(ds)ctx.setLineDash(ds.map(function(d){return d/kz}));ctx.strokeStyle=L.cas?(o.ink?K.fill:C.s.LIGO):ink;ctx.globalAlpha*=L.a*(o.a||1);ctx.lineWidth=w;ctx.stroke(it.P);
  if(L.cas){ctx.setLineDash([]);ctx.globalAlpha=1;ctx.strokeStyle=ink;ctx.lineWidth=.6/kz;ctx.stroke(it.P)}ctx.restore()}
function drawM(ctx,kz,dpr,clip,tz){var it=this,o=it.o;if(!visO(it,kz,tz))return;var r=Math.max(it.r,(o.dot?1.8:2.6)/kz),ry=r*(it.ry/it.r);ctx.save();ctx.globalAlpha*=lodA(it,kz);ctx.translate(it.x,it.y);ctx.rotate(it.rot*Math.PI/180);
  if(o.dot){ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fillStyle=C.s.OINK;ctx.fill()}
  else{ctx.beginPath();ctx.ellipse(0,0,r+1.1/kz,ry+1.1/kz,0,0,7);ctx.fillStyle=cs(C.paper,.75);ctx.fill();ctx.beginPath();ctx.ellipse(0,0,r,ry,0,0,7);ctx.fillStyle=cs(mixc(C.pa.o.deep,[30,26,22],.4));ctx.fill();
    ctx.beginPath();ctx.ellipse(-r*.18,-ry*.22,r*.55,ry*.5,0,0,7);ctx.fillStyle=cs(mixc(C.pa.o.deep,[20,16,14],.75));ctx.fill();ctx.lineWidth=.9/kz;ctx.strokeStyle=C.s.OINK;ctx.beginPath();ctx.ellipse(0,0,r,ry,0,0,7);ctx.stroke()}
  ctx.restore()}
function ghostA(ctx,kz){var it=this;if(!visO(it,kz))return;ctx.save();ctx.fillStyle=it.o.ink?palO(it).gf:C.s.OGF;ctx.fill(it.B.body);ctx.strokeStyle=it.o.ink?palO(it).gl:C.s.OGL;ctx.lineWidth=.7/kz;ctx.stroke(it.B.body);ctx.restore()}
function ghostT(ctx,kz){var it=this,T=it.TB,K=palO(it);if(!visO(it,kz))return;ctx.save();if(T.rm*kz<.95){ctx.lineCap='round';ctx.strokeStyle=K.gl;ctx.lineWidth=Math.max(.8,T.rm*kz*2)/kz;ctx.stroke(pathOfPts(axisOf(T),false))}
  else{ctx.fillStyle=K.gf;ctx.fill(T.body);ctx.strokeStyle=K.gl;ctx.lineWidth=.75/kz;ctx.stroke(T.body)}ctx.restore()}
function ghostL(ctx,kz){var it=this;if(!visO(it,kz)||it.LS.ink==='eng')return;ctx.save();ctx.strokeStyle=C.s.OGL;ctx.lineWidth=.8/kz;if(it.LS.dash)ctx.setLineDash(it.LS.dash.map(function(d){return d/kz}));ctx.stroke(it.P);ctx.restore()}
/* próbki geometrii do planu cieni (cień wyciszonego układu nigdy nad czynnym) */
function sampO(f){var it=this,S=it._S,i;if(!S){S=it._S=[];
    if(it.k==='A'){var b=it.bb,st=clamp(it.sz/14,2.5,14);for(var x=b[0]+st/2;x<b[2];x+=st)for(var y=b[1]+st/2;y<b[3];y+=st)if(pip(it.pg,x,y))S.push(x,y,st*.75)}
    else if(it.k==='T'){var T=it.TB,step=Math.max(1,Math.round(2/T.st));for(i=0;i<T.n;i+=step)S.push(T.X[i],T.Y[i],T.R[i])}
    else if(it.k==='L'){for(i=0;i<it.pl.length;i+=4)S.push(it.pl[i],it.pl[i+1],1.2)}
    else S.push(it.x,it.y,it.r)}
  for(i=0;i<S.length;i+=3)f(S[i],S[i+1],S[i+2])}

/* ---------- 5. trafienia: siatka, stos obszarów, przechodzenie w głąb ---------- */
var OG=48;
function oGrid(){if(OX.grid)return OX.grid;var G={};OX.items.forEach(function(it){var b=it.bb;for(var x=Math.floor(b[0]/OG);x<=Math.floor(b[2]/OG);x++)for(var y=Math.floor(b[1]/OG);y<=Math.floor(b[3]/OG);y++)(G[x+','+y]=G[x+','+y]||[]).push(it)});return OX.grid=G}
function inFrame(it,wx,wy){var f=it.f;if(!f.plate)return true;var b=f.bb,g=5/V.k;return wx>=b[0]+g&&wx<=b[2]-g&&wy>=b[1]+g&&wy<=b[3]-g}
function oCands(wx,wy,k,kz,tol){var G=oGrid(),L=G[Math.floor(wx/OG)+','+Math.floor(wy/OG)]||[],R=tol/k,out=[];
  /* sąsiednie komórki dla linii i znaczników przy brzegu komórki */
  var seen={};function add(it,d){if(seen[it.ix]&&seen[it.ix]<=d)return;seen[it.ix]=d;out.push({it:it,d:d})}
  var cells=[L];for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++){if(!dx&&!dy)continue;var M=G[(Math.floor((wx+dx*R)/OG))+','+(Math.floor((wy+dy*R)/OG))];if(M&&cells.indexOf(M)<0)cells.push(M)}
  cells.forEach(function(C2){C2.forEach(function(it){if(it.o.nohit||!act(it.n)||!visO(it,kz)||lodA(it,kz)<=0||!inFrame(it,wx,wy))return;var b=it.bb;if(wx<b[0]-R||wx>b[2]+R||wy<b[1]-R||wy>b[3]+R)return;
    if(it.k==='A'){if(pip(it.pg,wx,wy))add(it,0)}
    else if(it.k==='T'){var T=it.TB,d=1e9;for(var i=1;i<T.n;i++){var e=segD(wx,wy,T.X[i-1],T.Y[i-1],T.X[i],T.Y[i])-Math.max(T.R[i],.5/k);if(e<d)d=e}if(d<R)add(it,Math.max(0,d))}
    else if(it.k==='L'){var pl=it.pl,d2=1e9;for(var j=2;j<pl.length;j+=2){var e2=segD(wx,wy,pl[j-2],pl[j-1],pl[j],pl[j+1]);if(e2<d2)d2=e2}if(d2<R*.8)add(it,d2)}
    else{var d3=Math.hypot(wx-it.x,wy-it.y)-Math.max(it.r,2.6/k);if(d3<R)add(it,Math.max(0,d3))}})});
  return out}
/* wybór: znaczniki > rury > linie (najbliższe), potem obszary: stos od zewnętrznego do najgłębszego; pierwsze stuknięcie – najgłębszy obszar,
   który na ekranie ma co najmniej ~70 px (poziom szczegółów), kolejne stuknięcie w to samo miejsce – poziom głębiej (po najgłębszym – od nowa) */
function oPick(wx,wy,k,kz,tol,mode,sx,sy){var C2=oCands(wx,wy,k,kz,tol);if(!C2.length)return null;
  var pt=C2.filter(function(c){return c.it.k!=='A'});if(pt.length){var pr={M:0,T:1,L:2};pt.sort(function(a,b){return a.d*k+pr[a.it.k]*2-(b.d*k+pr[b.it.k]*2)});var b=pt[0];return {n:b.it.n,it:b.it,kind:b.it.k,d:b.d*k}}
  var st=[];C2.forEach(function(c){var n=c.it.n,e=null;for(var i=0;i<st.length;i++)if(st[i].n===n)e=st[i];if(!e)st.push({n:n,ar:c.it.ar,it:c.it});else if(c.it.ar>e.ar){e.ar=c.it.ar}});
  st.sort(function(a,b){return a.n.dep-b.n.dep||b.ar-a.ar});var nodes=st.map(function(e){return e.n}),now=performance.now(),sel=ST.sel&&BY[ST.sel],i=nodes.indexOf(sel),target=null,L=OX.last;
  if(mode==='tap'&&i>=0&&L&&Math.hypot(sx-L[0],sy-L[1])<30&&now-L[2]<15000&&L[3].indexOf(sel)>=0)target=nodes[(i+1)%nodes.length];
  else{target=nodes[0];for(var j=nodes.length-1;j>=0;j--){if(Math.sqrt(st[j].ar)*k>=70){target=nodes[j];break}}}
  if(mode==='tap')OX.last=[sx,sy,now,nodes];
  var ti=null;st.forEach(function(e){if(e.n===target)ti=e.it});return {n:target,it:ti,kind:'A',stack:nodes,d:0}}
OX.pick=oPick;

/* ---------- 6. wystąpienia węzła; złożone węzły (bez własnych) – części ---------- */
function instOf(n){if(!n)return [];if(OX.by[n.id])return OX.by[n.id];var o=[];n.c.forEach(function(c){o=o.concat(instOf(c))});return o}
function descItems(n){var o=(OX.by[n.id]||[]).slice();n.c.forEach(function(c){o=o.concat(descItems(c))});return o}
OX.inst=instOf;
function drawnO(n){return instOf(n).length>0}
function itemC(it){if(it.k==='A')return it.anc;if(it.k==='M')return [it.x,it.y];var b=it.bb;return [(b[0]+b[2])/2,(b[1]+b[3])/2]}
function nearestItem(L){var s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2),best=L[0],bd=1e18;L.forEach(function(it){var p=itemC(it),d=Math.hypot(p[0]-c[0],p[1]-c[1]);if(d<bd){bd=d;best=it}});return best}
/* do przelotu: wystąpienie pokazane najwięcej (tablica, największy zarys w świecie) */
function bestItem(n){var L=instOf(n),best=L[0],bs=-1;L.forEach(function(it){var b=it.bb,s=(b[2]-b[0])*(b[3]-b[1])*(it.f.plate?1.6:1)*(it.f.key===n.id?3:1);if(s>bs){bs=s;best=it}});return best}

/* ---------- 7. wybór, przelot, panel (opakowania funkcji silnika – bez zmian w ich plikach) ---------- */
var flyToNode0=flyToNode;flyToNode=function(n,I){if(!n||!n.ox)return flyToNode0(n,I);var it=I&&I.ox?I:bestItem(n);if(!it)return;uiRects();
  var b=it.bb.slice();descItems(n).forEach(function(q){if(q.f!==it.f)return;var c=q.bb;b[0]=Math.min(b[0],c[0]);b[1]=Math.min(b[1],c[1]);b[2]=Math.max(b[2],c[2]);b[3]=Math.max(b[3],c[3])});
  var w=b[2]-b[0],h=b[3]-b[1],m=Math.max(w,h)*.35+6;b=[b[0]-m,b[1]-m,b[2]+m,b[3]+m];var c=camFor(b,30,it.f.plate?Math.max(2.4,it.f.s*2.2):5);
  /* r6: przelot kończy się na poziomie, na którym element jest narysowany w pełni (LOD: k0 – wejście płynne do 1,41·k0, k1 – znika);
     na wąskim ekranie (telefon, arkusz) dopasowanie ramki dawało przybliżenie poniżej k0 – wybrany segment nie był widoczny */
  var o=it.o,kq=c.k;if(o.k0)kq=Math.max(kq,Math.pow(2,Math.ceil(2*Math.log(1.41*o.k0)/Math.LN2-1e-9)/2));if(o.k1)kq=Math.min(kq,Math.pow(2,Math.floor(2*Math.log(o.k1)/Math.LN2+1e-9)/2));
  if(kq!==c.k){var s=V.safe,cx=(it.bb[0]+it.bb[2])/2,cy=(it.bb[1]+it.bb[3])/2;c={k:kq,tx:(s[0]+s[2])/2-cx*kq,ty:(s[1]+s[3])/2-cy*kq}}flyTo(c)};
var keepVisible0=keepVisible;keepVisible=function(n){if(!n||!n.ox)return keepVisible0(n);uiRects();var it=nearestItem(instOf(n));if(!it)return;var p=itemC(it),q=w2s(p[0],p[1]),s=V.safe,m=30;
  if(q[0]>s[0]+m&&q[0]<s[2]-m&&q[1]>s[1]+m&&q[1]<s[3]-m)return;var dx=clamp(q[0],s[0]+m*2,s[2]-m*2)-q[0],dy=clamp(q[1],s[1]+m*2,s[3]-m*2)-q[1];flyTo({k:V.k,tx:V.tx+dx,ty:V.ty+dy},380)};
var nearInst0=nearInst;nearInst=function(n){return n&&n.ox?nearestItem(instOf(n)):nearInst0(n)};
var homeInst0=homeInst;homeInst=function(n){return n&&n.ox?instOf(n)[0]:homeInst0(n)};
var selInFrame0=selInFrame;selInFrame=function(f){var n=ST.sel&&BY[ST.sel];if(n&&n.ox)return instOf(n).some(function(it){return it.f===f});return selInFrame0(f)};
var selSet0=selSet;selSet=function(){selSet0();for(var id in SELSET){var n=BY[id];if(n&&n.ox&&OX.px[id])OX.px[id].forEach(function(p){SELSET[p.id]=SELSET[id]})}};
var hitUnder0=hitUnder;hitUnder=function(x,y,typ){var I=hitUnder0(x,y,typ),w=s2w(x,y),R=oPick(w[0],w[1],V.k,kzOf(V.z),typ==='mouse'?9:17,'press');if(R&&(!I||R.kind!=='A'))return {n:R.n};return I};
/* stuknięcie: podpisy i kółka tablic jak dotąd; naczynie wygrywa z obszarem; znacznik/linia/rura blisko palca wygrywa z naczyniem */
var tapAt0=tapAt;tapAt=function(x,y,type){var o=ovPt(x,y);for(var i=HITS.length-1;i>=0;i--){var r=HITS[i].r;if(o[0]>=r[0]&&o[0]<=r[2]&&o[1]>=r[1]&&o[1]<=r[3])return tapAt0(x,y,type)}
  var w=s2w(x,y),tol=type==='mouse'?9:17,I=hitAt(w[0],w[1],V.k,kzOf(V.z),tol),R=oPick(w[0],w[1],V.k,kzOf(V.z),tol,'tap',x,y);
  if(R&&(!I||(R.kind!=='A'&&R.d<6))){var key=labKey(R.it);if(ST.quiz&&!QR[key]&&LB[key]){QR[key]=1;save()}select(R.n.id,'tap');return}
  if(I)OX.last=null;return tapAt0(x,y,type)};
var hoverAt0=hoverAt;hoverAt=function(x,y,type){hoverAt0(x,y,type);if(type!=='mouse')return;var vh=HOV&&!HOV.ox?HOV:null,w=s2w(x,y),R=oPick(w[0],w[1],V.k,kzOf(V.z),8,'hover');
  if(R&&(!vh||R.kind!=='A')){V.in.style.cursor='pointer';if(R.n!==HOV){HOV=R.n;hvDraw()}}else if(HOV&&HOV.ox&&!R){HOV=null;hvDraw()}};

function nbO(n,cls,pre){return '<button class="mt-ch'+(cls?' '+cls:'')+'" data-mt="go" data-v="'+esc(n.id)+'">'+(pre||'')+esc(n.n)+'</button>'}
function oPanel(n){pan.classList.remove('mt-solo','mt-v');pan.classList.add('mt-o');var la=n.la?trI('<i class="la">'+esc(n.la)+'</i>'):'',h='',ch=pathOf(n).slice(1);
  h+='<div class="mt-ph" data-mt="sheet"><span class="mt-grab" aria-hidden="true"></span><div class="mt-pt"><span class="mt-reg">'+esc(REGN[n.r]||'')+(TYPN[n.typ]?' · '+TYPN[n.typ]:'')+'</span><h2>'+(n.nr?'<span class="mt-nr">'+esc(n.nr)+'</span>':'')+esc(cap(n.full))+'</h2>'+(la?'<p class="mt-la">'+la+'</p>':'')+'</div>'
   +'<button class="mt-pc" data-mt="pclose" aria-label="Zamknij opis">'+XI+'</button></div><div class="mt-pb">';
  if(ch.length>1)h+='<nav class="mt-path" aria-label="Położenie w układzie"><span class="mt-k">Położenie</span><div class="mt-pw">'+ch.map(function(q){return q===n?'<b>'+esc(q.n)+'</b>':nbO(q,'pth')}).join('<i aria-hidden="true">›</i>')+'</div></nav>';
  var L=OX.last,si=L?L[3].indexOf(n):-1;if(si>=0&&L[3].length>1){var nx=L[3][(si+1)%L[3].length];h+='<p class="mt-drill">'+(si<L[3].length-1?'Stuknij to samo miejsce ponownie: <b>'+esc(nx.n)+'</b>':'Stuknij ponownie, aby wrócić do: <b>'+esc(nx.n)+'</b>')+'</p>'}
  if(n.i)h+='<p class="mt-i">'+esc(n.i)+'</p>';
  if(n.cz)h+='<div class="mt-cz"><span class="mt-k">Czynność</span><p>'+esc(n.cz)+'</p></div>';
  if(n.c.length)h+='<div class="mt-brs"><span class="mt-k">'+(n.typ==='plat'?'Segmenty':n.typ==='oskrzele'&&n.c[0].nr?'Oskrzela segmentowe':'Części')+' <b>'+n.c.length+'</b></span><div class="mt-bl">'+n.c.map(function(c){return nbO(c,'br',c.nr?'<small>'+esc(c.nr)+'</small> ':'')}).join('')+'</div></div>';
  var xs=(n.x||[]).map(function(id){return BY[id]}).filter(function(q){return q&&(IBY[q.id]||!q.art)});
  if(xs.length)h+='<div class="mt-brs mt-xr"><span class="mt-k">Naczynia na mapie <b>'+xs.length+'</b></span><div class="mt-bl">'+xs.map(function(q){return '<button class="mt-ch br xs" data-mt="go" data-v="'+esc(q.id)+'"><i class="mt-dot '+q.sys+'" aria-hidden="true"></i>'+esc(q.n)+'</button>'}).join('')+'</div></div>';
  h+='<div class="mt-act">';var fs=[];instOf(n).forEach(function(it){if(it.f.plate&&fs.indexOf(it.f)<0)fs.push(it.f)});
  fs.forEach(function(f){var kn=BY[f.key];h+='<button class="mt-b pl" data-mt="plate" data-v="'+esc(f.id)+'">Tablica '+esc(f.id)+(kn?': '+esc(f.t||kn.n):'')+'</button>'});
  h+='<button class="mt-b" data-mt="show">Pokaż na rycinie</button>';if(n.c.length)h+='<button class="mt-b" data-mt="q1">Sprawdź się z części</button>';h+='</div>';
  if(n.pg)h+='<p class="mt-src">'+(I.book||'')+'<span>'+esc(DO.zrodlo||'Bochenek')+', s. '+esc(n.pg)+'</span></p>';h+='</div>';
  var keepFull=pan.classList.contains('full')&&pan.getAttribute('data-id')===n.id;pan.hidden=false;pan.innerHTML=h;pan.setAttribute('data-id',n.id);pan.classList.toggle('full',keepFull);pan.scrollTop=0;layoutPan()}
var panel0=panel;panel=function(){if(!pan)return;var n=ST.sel&&BY[ST.sel];if(n&&n.ox){oPanel(n);return}pan.classList.remove('mt-o');panel0();if(!n){var p=pan.querySelector('.mt-intro p');
  if(p&&p.innerHTML.indexOf('oddechow')<0){p.innerHTML=p.innerHTML.replace(/^(<b>\d+ tętnic<\/b>)( i (<b>[^<]+<\/b>))?/,function(m,a,b,c){return a+(c?', '+c:'')+' i <b>'+NODD+' '+plN(NODD,'struktura','struktury','struktur')+' układu oddechowego</b>'}).replace('Dotknij naczynia,','Dotknij naczynia lub narządu,');
    var ul=pan.querySelector('.mt-leg');if(ul)ul.insertAdjacentHTML('beforeend','<li><i class="k3"></i>płat, segment – stuknij to samo miejsce ponownie, aby przejść do części głębszej</li>')}}};
var search0=search;search=function(q){search0(q);var b=root&&$('.mt-res',root),e=b&&$('.mt-nores',b);if(e)e.textContent='Brak takiej nazwy na mapie'};
var build0=build;build=function(){build0();var inp=$('.mt-search input',root);inp.placeholder='Szukaj na mapie…';inp.setAttribute('aria-label','Szukaj naczynia lub części układu oddechowego');
  var rg=$('.mt-regs',root);if(rg)rg.insertAdjacentHTML('beforeend','<button data-mt="reg" data-v="odd" aria-pressed="false" class="mt-rgo">'+esc(REGN.odd||'Układ oddechowy')+'</button>');
  var sw=$('.mt-sys',root);if(sw){sw.classList.add('mt-s'+(SYSL.length+1));$$('button',sw).forEach(function(b){var v=b.getAttribute('data-v');b.setAttribute('aria-label',SYSN[v]||'Wszystko')})}};

/* ---------- 8. podpisy: kandydaci z obszarów, linii, znaczników i rur; jeden podpis na węzeł i grupę widoku (domyślnie: ramkę) ---------- */
function labKey(it){if(!it)return null;if(it.lk)return it.lk;var n=it.n,g=it.f.id+(it.o.lg||'');OX.g0=OX.g0||{};if(!OX.g0[n.id])OX.g0[n.id]=g;
  if(OX.g0[n.id]===g)return it.lk=n.id;var id=n.id+'@'+g;if(!BY[id]){var p=Object.create(n);p.id=id;BY[id]=n;OX.pn=OX.pn||{};OX.pn[id]=p;(OX.px[n.id]=OX.px[n.id]||[]).push(p)}return it.lk=id}
function labNode(it){var k=labKey(it);return k===it.n.id?it.n:OX.pn[k]}
function spine(it){if(it.LI)return it.LI;var X=[],Y=[],R=[],st=1,i;
  if(it.k==='T'){it.LI={f:it.f,o:{la:typeof it.o.la==='number'?it.o.la:.5},head:{T:it.TB},s0:0,s1:it.TB.len,lab:1};return it.LI}
  if(it.k==='A'){var p=it.anc,h=Math.max(.6,it.sz*.03);st=h;for(i=-2;i<=2;i++){X.push(p[0]+i*h);Y.push(p[1]);R.push(0)}}
  else if(it.k==='M'){for(i=-2;i<=2;i++){X.push(it.x+i*it.r*.2);Y.push(it.y);R.push(it.r)}st=it.r*.2||.2}
  else{var pl=it.pl,L=resample(pl,1*it.f.s,false);st=1*it.f.s;for(i=0;i<L.length;i+=2){X.push(L[i]);Y.push(L[i+1]);R.push(.5)}}
  var n=X.length,TX=new Float32Array(n),TY=new Float32Array(n);for(i=0;i<n;i++){var a=Math.max(0,i-2),b=Math.min(n-1,i+2),dx=X[b]-X[a],dy=Y[b]-Y[a],l=Math.hypot(dx,dy)||1;TX[i]=dx/l;TY[i]=dy/l}
  it.LI={f:it.f,o:{la:typeof it.o.la==='number'?it.o.la:.5},head:{T:{X:Float32Array.from(X),Y:Float32Array.from(Y),TX:TX,TY:TY,R:Float32Array.from(R),n:n,st:st}},s0:0,s1:(n-1)*st,lab:1};return it.LI}
/* r6: podpis dopiero, gdy element jest już naprawdę narysowany (lodA ≥ .35) – przy kz = k0 krycie wynosi 0, a podpis wskazywał pustkę */
XH.labs=XH.labs||[];XH.labs.push(function(cand,k,kz,selN){var W=V.W,H=V.H;OX.items.forEach(function(it){var n=it.n,o=it.o;if(o.lab===0||o.nohit||!act(n)||!visO(it,kz)||(lodA(it,kz)<.35&&selN!==n)||(o.lk0&&kz<o.lk0&&selN!==n))return;var b=it.bb;
    if(b[2]*k+V.tx<-40||b[0]*k+V.tx>W+40||b[3]*k+V.ty<-40||b[1]*k+V.ty>H+40)return;
    var sz=it.sz*k,imp=(selN===n?1e6:SELSET[n.id]===1?1e5:SELSET[n.id]===2?5e4:HOV===n?2e4:0)+(it.f.plate&&it.f.key===n.id?3e4:0)+(o.imp||0)-n.dep*6;
    if(it.k==='A'){if(sz<(o.lmin||30)&&imp<5e4)return;imp+=Math.min(sz,320)*.7}else if(it.k==='M'){if(k*it.f.s<(o.lmin||1.1)&&imp<5e4)return;imp+=90}else{if(sz<(o.lmin||26)&&imp<5e4)return;imp+=Math.min(sz,300)*.5}
    if(it.f.plate){var wp=(it.f.bb[2]-it.f.bb[0])*k;if(wp<260&&imp<5e4)return}
    var LN=labNode(it);if(!LN)return;var I2=spine(it);I2.n=LN;cand.push({I:I2,n:LN,imp:imp,L:sz})})});
XH.occ=XH.occ||[];XH.occ.push(function(occ,k,kz,OC){var W=V.W,H=V.H;OX.items.forEach(function(it){if(it.k==='M'&&!it.o.nohit&&act(it.n)&&visO(it,kz)){var mx=it.x*k+V.tx,my=it.y*k+V.ty,mr=Math.max(it.r*k,3)+2;
    if(mx>-20&&my>-20&&mx<W+20&&my<H+20)for(var ga=Math.floor((mx-mr)/OC);ga<=Math.floor((mx+mr)/OC);ga++)for(var gb=Math.floor((my-mr)/OC);gb<=Math.floor((my+mr)/OC);gb++)occ[ga+','+gb]=1;return}
  if((it.k!=='T'&&it.k!=='L')||!act(it.n)||!visO(it,kz))return;var b=it.bb;if(b[2]*k+V.tx<0||b[0]*k+V.tx>W||b[3]*k+V.ty<0||b[1]*k+V.ty>H)return;
  var X,Y,R,n,step;if(it.k==='T'){var T=it.TB;X=T.X;Y=T.Y;R=T.R;n=T.n;step=Math.max(1,Math.round(6/(k*T.st)))}else{X=[];Y=[];for(var i=0;i<it.pl.length;i+=2){X.push(it.pl[i]);Y.push(it.pl[i+1])}n=X.length;R=null;step=Math.max(1,Math.round(6/(k*.8*it.f.s)))}
  for(var j=0;j<n;j+=step){var x=X[j]*k+V.tx,y=Y[j]*k+V.ty,r=R?R[j]*k:2;if(x<-20||y<-20||x>W+20||y>H+20)continue;for(var gx=Math.floor((x-r)/OC);gx<=Math.floor((x+r)/OC);gx++)for(var gy=Math.floor((y-r)/OC);gy<=Math.floor((y+r)/OC);gy++)occ[gx+','+gy]=1}})});

/* ---------- 9. podświetlenie wyboru (warstwa .mt-hl) i najechania (.mt-hv) ---------- */
function shapeFill(c,it,kz){if(it.k==='A')c.fill(it.B.body);else if(it.k==='T')c.fill(it.TB.body);else if(it.k==='M'){c.beginPath();c.arc(it.x,it.y,Math.max(it.r,2.6/V.k)+1.5/V.k,0,7);c.fill()}else{c.save();c.lineWidth=lineW(it,kz)+3/V.k;c.stroke(it.P);c.restore()}}
function outlineOf(it){return it.k==='A'?it.B.body:it.k==='T'?it.TB.body:it.P}
function inWr(it,wr){return bbHit(it.bb,wr)}
function plateGroup(c,it,k,fn){if(it.f.plate){c.save();var r=plateRect(it.f,k);c.beginPath();c.rect(r[0],r[1],r[2],r[3]);c.clip();fn();c.restore()}else fn()}
XH.hl=XH.hl||[];XH.hl.push(function(c,cam,sel){if(!sel.ox)return;var mx=HL.mx,my=HL.my,k=cam.k,kz=kzOf(V.z),v=hlVar(),P=PAL(sel),d=HL.d,wr=[(-mx-cam.tx)/k,(-my-cam.ty)/k,(V.W+mx-cam.tx)/k,(V.H+my-cam.ty)/k];
  c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));c.lineJoin='round';c.lineCap='round';
  var SI=instOf(sel).filter(function(it){return visO(it,kz)&&inWr(it,wr)}),SS=descItems(sel),inS={};SS.concat(instOf(sel)).forEach(function(it){inS[it.ix]=1});
  /* 1. zmywka: pozostałe czynne elementy (układ oddechowy i naczynia czynnych układów); wybór i jego części wycięte */
  c.save();c.fillStyle=c.strokeStyle=cs(mixc(mixc(C.paper,[198,192,184],1-v.wc),C.paper,.5));var any=false;
  OX.items.forEach(function(it){if(inS[it.ix]||!act(it.n)||!visO(it,kz)||!inWr(it,wr))return;any=true;plateGroup(c,it,k,function(){shapeFill(c,it,kz)})});
  /* r6: najpierw tani test ramki całej rury (jak washMask w 47_hl.js) – bryła wystąpienia (instBody, budowana na poziom) tylko dla naczyń w widoku */
  INS.forEach(function(I){if(!act(I.n)||!shown(I.n,kz)||I.ci>=chainM(I.head,kz)||!bbHit(I.head.T.bb,wr))return;var b=instBody(I,kz);if(!bbHit(b.bb,wr))return;any=true;plateGroup(c,I,k,function(){c.fill(b.P)})});
  if(any){c.globalCompositeOperation='destination-out';SS.concat(SI).forEach(function(it){if(visO(it,kz)&&inWr(it,wr))plateGroup(c,it,k,function(){shapeFill(c,it,kz)})});
    c.globalCompositeOperation='destination-in';c.setTransform(1,0,0,1,0,0);c.fillStyle='rgba(0,0,0,'+v.w+')';c.fillRect(0,0,c.canvas.width,c.canvas.height)}
  c.restore();c.setTransform(d*k,0,0,d*k,d*(cam.tx+mx),d*(cam.ty+my));
  /* 2. przodkowie (obszary): cienki kontur – widać, w czym leży wybór */
  pathOf(sel).forEach(function(q){if(q===sel)return;(OX.by[q.id]||[]).forEach(function(it){if(it.k!=='A'||!visO(it,kz)||!inWr(it,wr))return;plateGroup(c,it,k,function(){c.strokeStyle=inkOf(P,.3);c.globalAlpha=.55;c.lineWidth=1.05/k;c.stroke(it.B.body);c.globalAlpha=1})})});
  /* 3. naczynia powiązane (pole x): nalot barwy ich układu – także gdy ich układ jest wyciszony */
  (sel.x||[]).forEach(function(id){(IBY[id]||[]).forEach(function(I){var n=I.n;if(!shown(n,kz)||I.ci>=chainM(I.head,kz))return;var b=instBody(I,kz);if(!bbHit(b.bb,wr))return;var PB=PAL(n),o=instOutline(I,kz);
    plateGroup(c,I,k,function(){c.fillStyle=cs(PB.base,.32);c.fill(b.P);c.strokeStyle=cs(PB.deep,.75);c.lineWidth=(o.thin?1.6:1.1)/k;c.stroke(o.thin?o.A:o.P)})})});
  /* 4. wybór: poświata papieru na zewnątrz, ostry ciemny kontur */
  var se=v.se;SI.forEach(function(it){plateGroup(c,it,k,function(){var path=outlineOf(it),gw=clamp(Math.sqrt(it.sz*k)*1.1+se.gw[0],se.gw[0],se.gw[1]);
    if(it.k==='L'){var w=lineW(it,kz);(se.glow||[[2.3,.42],[1.3,.8]]).forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=w+gw*g[0]/k;c.stroke(path)});c.strokeStyle=inkOf(P,se.ink);c.lineWidth=w*1.6+.6/k;c.setLineDash([]);c.stroke(path);return}
    if(it.k==='M'){var r=Math.max(it.r,2.6/k);c.beginPath();c.arc(it.x,it.y,r+gw*.6/k,0,7);c.fillStyle=glowCol(v,P,.75);c.fill();c.beginPath();c.arc(it.x,it.y,r+1.6/k,0,7);c.strokeStyle=inkOf(P,se.ink);c.lineWidth=1.8/k;c.stroke();return}
    (se.glow||[[2.3,.42],[1.3,.8]]).forEach(function(g){c.strokeStyle=glowCol(v,P,g[1]);c.lineWidth=gw*g[0]/k;c.stroke(path)});
    c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.fill(path);c.globalCompositeOperation='source-over';c.strokeStyle=inkOf(P,se.ink);c.lineWidth=(se.cw||1.9)/k;c.stroke(path)})});
  /* 5. kółka tablic z wyborem */
  FRL.forEach(function(f){if(!f.rw||!f.plate||!selInFrame(f))return;var q=f.rw,r=q[2];if(!bbHit([q[0]-r,q[1]-r,q[0]+r,q[1]+r],wr))return;
    c.strokeStyle=glowCol(HLV[0],P,.6);c.lineWidth=5/k;c.beginPath();c.arc(q[0],q[1],r,0,7);c.stroke();c.strokeStyle=cs(P.deep,.7);c.lineWidth=1.3/k;c.stroke()});
  return true});
var hvDraw0=hvDraw;hvDraw=function(){if(!(HOV&&HOV.ox))return hvDraw0();if(!hvEnsure())return;var c=HV.c._x,n=HOV;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,HV.c.width,HV.c.height);HV.n=n;HV.cam={k:V.k,tx:V.tx,ty:V.ty};
  if(!act(n)||n.id===ST.sel){HV.c.style.opacity='0';return}var kz=kzOf(V.z),k=V.k,v=hlVar(),P=PAL(n),wr=[-V.tx/k,-V.ty/k,(V.W-V.tx)/k,(V.H-V.ty)/k],any=false;
  c.setTransform(DPR*k,0,0,DPR*k,DPR*V.tx,DPR*V.ty);c.lineJoin='round';c.lineCap='round';
  instOf(n).forEach(function(it){if(!visO(it,kz)||!inWr(it,wr))return;any=true;plateGroup(c,it,k,function(){var path=outlineOf(it);
    if(it.k==='L'){c.strokeStyle=glowCol(v,P,.75);c.lineWidth=lineW(it,kz)+7/k;c.stroke(path);c.strokeStyle=inkOf(P,.4);c.lineWidth=lineW(it,kz)*1.4;c.stroke(path);return}
    if(it.k==='M'){c.beginPath();c.arc(it.x,it.y,Math.max(it.r,2.6/k)+4/k,0,7);c.strokeStyle=inkOf(P,.4);c.lineWidth=1.4/k;c.stroke();return}
    c.strokeStyle=glowCol(v,P,v.se.gc==='hue'?.3:.75);c.lineWidth=8/k;c.stroke(path);c.globalCompositeOperation='destination-out';c.fill(path);c.globalCompositeOperation='source-over';
    c.strokeStyle=inkOf(P,.4);c.globalAlpha=.9;c.lineWidth=1.4/k;c.stroke(path);c.globalAlpha=1})});
  var has=false;for(var id in LB)if(LB[id].n===n||(LB[id].n&&Object.getPrototypeOf(LB[id].n)===n))has=true;
  if(any&&!has){var it=nearestItem(instOf(n).filter(function(q){return inWr(q,wr)}));if(it){var p=itemC(it),q=w2s(p[0],p[1]);c.setTransform(DPR,0,0,DPR,0,0);c.font=labFont();c.textBaseline='middle';
    var x=q[0]+10,y=q[1];c.lineJoin='round';c.strokeStyle=cs(C.paper,.95);c.lineWidth=4;c.strokeText(n.n,x,y);c.fillStyle=P.ink;c.fillText(n.n,x,y)}}
  HV.c.style.opacity=any?'1':'0'};
/* ---------- 10. schemat (55_schem.js) w trybie Oddechowy: korzeń – układ oddechowy; ognisko z kamery – tablica oddechowa w widoku, przegląd
   całości albo obszar oddechowy zajmujący najwięcej widoku (z premią za głębokość w drzewie: płat przed płucem, segment przed płatem) ---------- */
var sxRootFor0=sxRootFor;sxRootFor=function(s){return s==='o'?ROOTO:sxRootFor0(s)};
var sxFocus0=sxFocus;sxFocus=function(){var n=sxFocus0();if(!ST.sel&&n&&!act(n)&&(ST.sys==='o'||n.ox))return sxRootFor(ST.sys);return n};
var sxScore0=sxScore;sxScore=function(){if(ST.sys!=='o')return sxScore0();
  var s=V.safe,k=V.k,kz=kzOf(V.z),wr=[(s[0]-V.tx)/k,(s[1]-V.ty)/k,(s[2]-V.tx)/k,(s[3]-V.ty)/k],va=(wr[2]-wr[0])*(wr[3]-wr[1]),best=null,S={};
  function ovl(b){return Math.max(0,Math.min(b[2],wr[2])-Math.max(b[0],wr[0]))*Math.max(0,Math.min(b[3],wr[3])-Math.max(b[1],wr[1]))}
  FRL.forEach(function(f){var kn=f.plate&&f.key&&BY[f.key];if(!kn||!kn.ox)return;var b=f.bb,ia=ovl(b),pa=(b[2]-b[0])*(b[3]-b[1]);
    if(ia/va>.33&&ia/pa>.55&&(!best||ia/va>best.s))best={s:ia/va,id:kn.id,plate:f.id}});
  if(best)return {id:best.id,why:'plate '+best.plate,S:null};
  var B=FR.body.bb;if(ovl(B)>.72*(B[2]-B[0])*(B[3]-B[1]))return {id:ROOTO.id,why:'overview',S:null};
  OX.items.forEach(function(it){var n=it.n;if(it.k!=='A'||it.o.nohit||n===ROOTO||!visO(it,kz))return;var a=ovl(it.bb)/va;if(a<=.02)return;
    var sc=Math.min(a,.6)*(1+.35*n.dep);if(!(S[n.id]>=sc))S[n.id]=sc});
  var win=null;for(var id in S)if(!win||S[id]>S[win])win=id;return {id:win||ROOTO.id,why:'score o',S:S}};
/* „Rozwiń wszystko” w trybie Oddechowy rozwija tylko naczynia (w tle) – układ oddechowy jest zawsze cały, szczegóły odsłania przybliżenie */
var setMode0=setMode;setMode=function(m){setMode0(m);if(ST.sys==='o'&&ST.mode==='all')hint('Układ oddechowy jest pokazany w całości – szczegóły odsłania przybliżenie; rozwinięto naczynia w tle')};

})();


/* ---------- start, karta w notatce (podgląd ryciny), rejestracja aplikacji i interfejs testowy ---------- */
var INIT=0;
function init(){if(INIT)return;INIT=1;buildWorld()}
function openApp(){init();open()}
/* podgląd: tułów z pniami tętnic narysowany tym samym silnikiem. Przy otwartej mapie podgląd się nie przerysowuje (strona pod mapą
   jest ukryta; rysunek podglądu odczytywałby jej układ i zmieniał wersję ryciny – bump() – czyli przemalowanie całej mapy): odkładany
   do zamknięcia mapy (teaserFlush w close()) */
var TZ=[];
function teaserFlush(){TZ.forEach(function(T){if(T.dirty)setTimeout(T.draw,300)})}
function teaser(el){if(!el)return;var c=gxAdopt(document.createElement('canvas'),'','teaser');c.removeAttribute('aria-hidden');el.appendChild(c);var T={dirty:0,draw:draw};TZ.push(T);
  function draw(){if(V.open){T.dirty=1;return}T.dirty=0;try{init()}catch(e){return}var w=el.clientWidth||320,h=el.clientHeight||210,d=Math.min(2,window.devicePixelRatio||1);if(w<10)return;c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';
    colors(el);var b=[-190,250,330,1000],k=Math.min(w/(b[2]-b[0]),h/(b[3]-b[1]))*1.02,tx=w/2-(b[0]+b[2])/2*k,ty=h/2-(b[1]+b[3])/2*k,x=c.getContext('2d');if(!x)return;
    x.setTransform(k*d,0,0,k*d,tx*d,ty*d);x.lineCap='round';x.lineJoin='round';var clip=[-tx/k,-ty/k,(w-tx)/k,(h-ty)/k],save=ST.mode;ST.mode='trunks';bump();
    paintItems(x,k,d,clip,true);
    drawGhosts(x,k,clip);ST.mode=save;bump();if(V.open)colors(root)}
  /* rysunek podglądu (i budowa geometrii) dopiero, gdy karta zbliża się do ekranu, po załadowaniu czcionek */
  function kick(){if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);else draw()}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){io.disconnect();kick();return}},{rootMargin:'400px'});io.observe(el)}else kick();
  var t=0;window.addEventListener('resize',function(){clearTimeout(t);if(c.width)t=setTimeout(draw,200)});
  /* kontekst odtworzony po utracie (40_view.js: gxAdopt) – podgląd rysowany od nowa */
  c.addEventListener('contextrestored',function(){clearTimeout(t);if(c.width)t=setTimeout(draw,50)})}
NAPP['mapa-tetnic']={title:D.tytul||'Mapa tętnic',sub:'interaktywna · '+NART+' tętnic'+(HASV?' · '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):' · od aorty po łuk podeszwowy'),cta:'Otwórz mapę',teaser:teaser,open:openApp,
  _t:{pos:function(id,t){var L=IBY[id];if(!L||!V.open)return null;var I=L[0],p=instAt(I,t!=null?t:(I.o.la!=null?I.o.la:.5));return w2s(p.x,p.y)},
    poss:function(id){var L=IBY[id];if(!L||!V.open)return [];return L.map(function(I){var p=instAt(I,I.o.la!=null?I.o.la:.5);return w2s(p.x,p.y)})},
    geo:function(id){var n=BY[id];if(!n)return null;return sxKids(n).map(function(c){return {id:c.id,g:sxGeo(c)}})},
    state:function(){return {k:V.k,tx:V.tx,ty:V.ty,sel:ST.sel,mode:ST.mode,lab:ST.lab,quiz:ST.quiz,open:V.open,anim:!!(CAM.fl||CAM.ph||CAM.wz||V.anim||JOB&&!JOB.quiet),hl:ST.hl||1,ready:V.ready,z:V.z,ver:VER,sys:ST.sys,hasv:HASV,tiles:NT,sc:WF&&WF.z!=null?V.k/WF.kz:1,W:V.W,H:V.H,safe:V.safe,qa:QZN.a,qb:QZN.b,labs:Object.keys(LB).length,fb:V.fbOn?1:0,cen:V.cen?1:0}},
    vis:function(id){var n=BY[id];return !!(n&&V.open&&shown(n,kzOf(V.z)))},act:function(id){var n=BY[id];return !!(n&&act(n))},
    sys:function(m){setSys(m)},sysOf:function(id){var n=BY[id];return n?n.sys:null},nzyl:function(){return NZYL},
    path:function(id){var n=BY[id];return n?pathOf(n).filter(function(q){return !q.g}).map(function(q){return q.id}):null},
    hit:function(x,y,tol){var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),tol||9);return I?I.n.id:null},
    panel:function(){return pan&&!pan.hidden?pan.innerText:''},lab:function(id){return !!LB[id]},
    look:function(id){select(id,'fly')},sel:function(id,how){select(id,how||'silent')},reg:function(r){regFly(r)},
    plate:function(f){if(FR[f])flyPlate(FR[f])},fly:function(k,cx,cy,dur){var s=V.safe;flyTo({k:k,tx:(s[0]+s[2])/2-cx*k,ty:(s[1]+s[3])/2-cy*k},dur)},cam:function(k,cx,cy){var s=V.safe;V.k=k;V.tx=(s[0]+s[2])/2-cx*k;V.ty=(s[1]+s[3])/2-cy*k;stopCam();req()},
    ident:function(sy){init();sy=sy||'a';var kz=V.open?kzOf(V.z):99;return ALL.filter(function(n){return n.sys===sy&&(n.art?(IBY[n.id]&&shown(n,kz)):true)}).map(function(n){return [n.id,n.n,n.la||'',n.p?n.p.id:''].join('\t')}).sort()},
    nart:function(){return NART},shown:function(sy){var kz=kzOf(V.z);return (sy==='v'?ZYL:sy==='all'?VES:ART).filter(function(n){return shown(n,kz)}).length},
    cover:function(sy){init();var miss=[],bad=[],fr={},LST=sy==='v'?ZYL:ART;LST.forEach(function(n){var L=IBY[n.id];if(!L){miss.push(n.id);return}L.forEach(function(I){fr[I.f.id]=(fr[I.f.id]||0)+1;
        if(!(I.cl&&I.cl.length>=2)||!isFinite(I.s1-I.s0)||I.s1-I.s0<=0)bad.push(n.id);if(I.n.rp&&I.n.rp.art&&I.og!=null&&!I.par)bad.push(n.id+':noparent')})});
      var r={nart:LST.length,authored:LST.length-miss.length,missing:miss,bad:bad,frames:fr,instances:INS.filter(function(I){return I.n.sys===(sy==='v'?'v':'a')}).length,organs:ORG.length};
      if(sy!=='v'&&HASV)r.veins=this.cover('v');return r},
    inPlate:function(id,f){var L=IBY[id]||[];for(var i=0;i<L.length;i++)if(L[i].f.id===f)return true;return false},
    plates:function(){return FRL.filter(function(f){return f.plate}).map(function(f){return {id:f.id,key:f.key,bb:f.bb}})},
    boxOf:function(id){var L=IBY[id];if(!L)return null;var I=L[0],b=instBody(I,9).bb;return [b[0]*V.k+V.tx,b[1]*V.k+V.ty,b[2]*V.k+V.tx,b[3]*V.k+V.ty]},
    dump:function(sy){sy=sy||'a';return INS.filter(function(I){return sy==='all'||I.n.sys===sy}).map(function(I){return [I.n.id,I.f.id,Math.round(I.s1-I.s0)]})},
    hits:function(){return HITS.map(function(h){return {t:h.t,id:h.n?h.n.id:h.f.id,r:h.r}})},
    labov:function(){var r=[];for(var id in LB){var L=LB[id];var nc=(Math.floor(L.r[2]/10)-Math.floor(L.r[0]/10)+1)*(Math.floor(L.r[3]/10)-Math.floor(L.r[1]/10)+1);r.push([id,+(L.ov/nc).toFixed(2),L.Ln,Math.round(L.r[0]),Math.round(L.r[1]),L.imp|0])}return r},perf:function(on){if(on===true){V.pf=[];return 1}var r=V.pf||[];if(on===false)V.pf=null;return r},
    diag:function(o){return dgApi(o)},budget:function(){return V.open&&GX.ok?GX.budget:0},
    hl:function(n){return hlSet(n)},find:function(q){search(q);return $$('.mt-res button',root).map(function(b){return b.getAttribute('data-v')})},pick:function(id){pick(id);return ST.sel},hlv:function(){return HLV.map(function(v,i){return (i+1)+': '+v.name})},sheet:function(){return pan&&!pan.hidden?(pan.classList.contains('full')?'full':'peek'):'none'},
    vel:function(){var P=CAM.ph;return P?[P.vx,P.vy,P.vk]:null},gesture:function(){return {m:GES?GES.m+(GES.go?':go':''):null,np:NP,ptr:Object.keys(PTR)}},
    /* schemat rozgałęzień */
    schem:function(){if(!SX.el)return null;var L=SX.lay,b=SX.el.getBoundingClientRect();return {rt:SX.rt||null,hov:HOV?HOV.id:null,open:sxIsOpen(),dev:sxDev(),focus:SX.F?SX.F.id:null,auto:SX.auto,why:SX.why||'',sel:ST.sel,hist:SX.hist.slice(),ms:SX.ms,n:SX.n,maxH:SX.maxH,
      box:[b.left,b.top,b.right,b.bottom],H:L?L.H:0,W:L?L.W:0,rows:L?L.rows.map(function(q){return {t:q.t,id:q.n?q.n.id:null,top:q.top,h:q.h,lines:q.lines,hide:!!q.hide}}):[],lm:L?L.lm.map(function(q){return q.e.cap}):[]}},
    schemLayout:function(id,o){o=o||{};var n=BY[id];if(!n)return null;var L=sxLayout(n,o.W||344,o.dev||'desktop',o.maxH||1e4,o.ex||{});
      return {H:L.H,W:L.W,ms:L.ms,step:L.step,tb:L.tb.map(function(t){return t.b.concat([t.r,t.badge?1:0])}),fs:L.rows.filter(function(q){return q.fs}).map(function(q){return q.fs}),
        rows:L.rows.map(function(q){return {t:q.t,side:q.side||null,share:q.share?q.share.i:null,id:q.n?q.n.id:null,d:q.d,top:q.top,h:q.h,lines:q.lines,ids:q.ids||null,nh:q.nh||0,hid:q.hid?q.hid.map(function(z){return z.id}):null,cap:q.e?q.e.cap:null,lmv:q.e?q.e.v:null}}),
        arcs:L.arcs.map(function(a){return [a[0].n.id,a[1].n.id]}),sides:L.GS.list.map(function(it){return [it.c.id,it.side,+it.at.toFixed(3),it.mirror?1:0,Math.round(it.lenL||0),Math.round(it.lenR||0),it.ls||'']}),kids:sxKids(n).map(function(c){return c.id}),path:pathOf(n).filter(function(q){return !q.g}).map(function(q){return q.id})}},
    schemSvg:function(id,o){o=o||{};var n=BY[id];if(!n)return null;return sxSvg(sxLayout(n,o.W||344,o.dev||'desktop',o.maxH||1e4,o.ex||{}))},
    schemSet:function(o){if(o&&o.open!=null&&o.open!==sxIsOpen())sxSetOpen(!!o.open);return sxIsOpen()},
    schemAct:function(i){var L=SX.lay;if(L&&L.rows[i])sxAct(L.rows[i])},schemBack:function(){sxBack()},schemAuto:function(){sxAutoNow();return SX.auto},
    schemScore:function(){var r=sxScore();var o=[];if(r.S){for(var k in r.S)o.push([k,Math.round(r.S[k])]);o.sort(function(a,b){return b[1]-a[1]})}return {id:r.id,why:r.why,top:o.slice(0,6)}},
    lmk:function(){return LMK.map(function(e){return {v:e.v,at:e.at,before:e.before||null,cap:e.cap,src:e.src,q:e.q}})},
    labels:function(){var o=[];for(var id in LB)o.push({id:id,r:LB[id].r,A:LB[id].A,al:LB[id].al});return o}}};
window.__mapaTetnic=NAPP['mapa-tetnic']._t;


/* ---------- diagnostyka na życzenie (domyślnie wyłączona i bez kosztu: jedno sprawdzenie DG.on w klatce) ----------
   Włączenie: wpisz „:diag” w wyszukiwarce mapy; albo 5 szybkich stuknięć w „Całość”; albo ?diag=1 / #…diag=1 w adresie;
   albo __mapaTetnic.diag({show:true}). Stan pamiętany (localStorage) do zamknięcia krzyżykiem. Pokazuje na żywo: megapiksele żywych
   płócien i budżet, skalę rastra i szczebel drabiny jakości, płótna puli, czasy rastra, klatki/s, liczniki odmów przydziału i utraty
   kontekstu, wykryte funkcje przeglądarki i UA; „Raport” – tekst do skopiowania i przesłania. */
DG.fr=[];DG.el=null;DG.t=0;DG.peak=0;DG.taps=[];
var DGKEY='naczyniarum:mapa-tetnic:diag';
function dgSup(a,b){try{return !!(window.CSS&&CSS.supports&&CSS.supports(a,b))}catch(e){return false}}
function dgData(){var alive=gxAlive(),pool=[],n=0;GX.cv.forEach(function(c){if(c.width*c.height){n++;pool.push(c._tag+' '+c.width+'×'+c.height)}});if(alive>DG.peak)DG.peak=alive;
  var F=DG.fr,d=[],i;for(i=1;i<F.length;i++)d.push(F[i][0]-F[i-1][0]);d=d.filter(function(x){return x<400});var ds=d.slice().sort(function(a,b){return a-b}),avg=d.length?d.reduce(function(a,b){return a+b},0)/d.length:0,
    wk=F.map(function(x){return x[1]}).sort(function(a,b){return a-b});
  return {budgetMP:+(GX.budget/1e6).toFixed(3),aliveMP:+(alive/1e6).toFixed(3),peakMP:+(DG.peak/1e6).toFixed(3),canvases:GX.cv.length,live:n,pool:pool,
    scale:GX.s,scaleOv:GX.so,scaleHl:GX.sh,ladder:GX.lad+'/'+(GX.L?GX.L.length-1:0),dpr:+(window.devicePixelRatio||1).toFixed(3),stage:[Math.round(V.W),Math.round(V.H)],stageMP:+(V.W*V.H/1e6).toFixed(3),
    screens:+(GX.budget/(V.W*V.H*GX.s*GX.s||1)).toFixed(2),cell:[GX.tsx,GX.tsy],grid:[GX.cols,GX.rows],ok:GX.ok,
    allocFail:GX.fail,ctxLost:GX.lost,revive:GX.revive,slowSteps:GX.slow,failAbove:GX.failAbove,capMP:+(GX.cap/1e6).toFixed(1),capHi:GX.capHi,sharpen:GX.up,
    cellMs:+(GX.cell||0).toFixed(1),viewMs:Math.round(GX.viewMs||0),ovMs:+(V.ovCost||0).toFixed(1),hlMs:+(HL.cost||0).toFixed(1),skip:GX.skip,sliceMs:+(GX.sl||0).toFixed(1),jsShare:+GX.jr.toFixed(2),frameOhMs:+(GX.oh||0).toFixed(1),blitMs:+(GX.bl||0).toFixed(1),xf:XF.on?1:0,
    fps:avg?+(1000/avg).toFixed(1):0,frameP95:+(ds.length?ds[Math.floor(ds.length*.95)]:0).toFixed(1),workP95:+(wk.length?wk[Math.floor(wk.length*.95)]:0).toFixed(1),
    z:V.z,k:+V.k.toFixed(4),sys:ST.sys,ready:V.ready,fb:V.fbOn?1:0,base:V.bsOn?1:0,cov:V.cov?1:0,cells:GX.real,ver:VER,wz:WF&&WF.z!=null?WF.z:null,nz:WS&&WS.next?WS.z:null,fl:CAM.fl?1:0,
    feat:{clipPolygon:GX.clip||'brak',clipPathPath:dgSup('clip-path','path("M0 0h1v1z")'),offscreenCanvas:typeof OffscreenCanvas!=='undefined',imageBitmap:typeof createImageBitmap==='function',
      pointerEvents:!!window.PointerEvent,visualViewport:!!window.visualViewport,colorMix:dgSup('color','color-mix(in srgb,red 50%,blue)'),patternTransform:typeof CanvasPattern!=='undefined'&&!!CanvasPattern.prototype.setTransform,
      path2d:typeof Path2D!=='undefined',touchPoints:navigator.maxTouchPoints||0,deviceMemory:navigator.deviceMemory||null,cores:navigator.hardwareConcurrency||null,
      iframe:(function(){try{return window.top!==window.self}catch(e){return true}})(),reducedMotion:!!RM,screen:[screen.width,screen.height],viewport:[window.innerWidth,window.innerHeight]},
    ua:navigator.userAgent}}
function dgFrame(now,work){DG.fr.push([now,work]);if(DG.fr.length>90)DG.fr.shift()}
function dgText(d){return 'żywe '+d.aliveMP+' / budżet '+d.budgetMP+' Mpx (szczyt '+d.peakMP+') · '+d.screens+' ekr.×s²\n'
  +'skala '+d.scale+' (nakł. '+d.scaleOv+', podśw. '+d.scaleHl+') · szczebel '+d.ladder+' · DPR '+d.dpr+'\n'
  +'scena '+d.stage.join('×')+' · komórka '+d.cell.join('×')+' · siatka '+d.grid.join('×')+' · płócien '+d.live+'/'+d.canvases+'\n'
  +'raster: komórka '+d.cellMs+' ms, widok '+d.viewMs+' ms, kawałek '+d.sliceMs+' ms (JS '+Math.round(d.jsShare*100)+'%), nakł. '+d.ovMs+' ms, podśw. '+d.hlMs+' ms\n'
  +'klatki '+d.fps+'/s · p95 '+d.frameP95+' ms · praca p95 '+d.workP95+' ms · narzut '+d.frameOhMs+' ms · kopia okna '+d.blitMs+' ms · pomijane '+d.skip+'\n'
  +'odmowy '+d.allocFail+' · utrata kontekstu '+d.ctxLost+' · odnowienia '+d.revive+' · wolny raster '+d.slowSteps+' · pułap '+d.capMP+' Mpx'+(d.capHi?' (zdjęty)':'')+'\n'
  +'poziom '+d.z+' · k '+d.k+' · '+(d.ready?'gotowe':'maluje')+(d.fb?' · zastępcze':'')+(d.base?' · podkład':'')+' · komórek '+d.cells}
function dgUpd(){if(!DG.on||!DG.el)return;var p=DG.el.querySelector('pre');if(p)p.textContent=dgText(dgData())}
function dgShow(on){on=!!on;if(on===!!DG.on)return on;DG.on=on?1:0;try{if(on)localStorage.setItem(DGKEY,'1');else localStorage.removeItem(DGKEY)}catch(e){}
  if(!on){clearInterval(DG.t);if(DG.el)DG.el.remove();DG.el=null;DG.fr=[];return on}
  if(!root)return on;var e=document.createElement('div');e.className='mt-dg';e.innerHTML='<pre></pre><div><button type="button" data-dg="rep">Raport</button><button type="button" data-dg="x">Zamknij</button></div><textarea readonly hidden rows="6"></textarea>';
  e.addEventListener('click',function(ev){var b=ev.target.closest('[data-dg]');if(!b)return;ev.stopPropagation();if(b.getAttribute('data-dg')==='x'){dgShow(false);return}
    var ta=e.querySelector('textarea'),txt=JSON.stringify(dgData(),null,1);ta.hidden=false;ta.value=txt;ta.focus();ta.select();
    var done=function(ok){b.textContent=ok?'Skopiowano':'Zaznaczono – skopiuj ręcznie';setTimeout(function(){b.textContent='Raport'},2200)};
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){done(true)},function(){var ok=false;try{ok=document.execCommand('copy')}catch(_){}done(ok)})}else{var ok=false;try{ok=document.execCommand('copy')}catch(_){}done(ok)}}catch(_){done(false)}});
  root.appendChild(e);DG.el=e;DG.t=setInterval(dgUpd,500);dgUpd();return on}
function dgWanted(){try{if(/[?&#]diag=1\b/.test(location.search+location.hash))return true;return localStorage.getItem(DGKEY)==='1'}catch(e){return false}}
/* 5 szybkich stuknięć w „Całość” (w ciągu 2,5 s) przełącza panel */
function dgTap(){var t=performance.now();DG.taps.push(t);while(DG.taps.length&&t-DG.taps[0]>2500)DG.taps.shift();if(DG.taps.length>=5){DG.taps=[];dgShow(!DG.on)}}
/* hak testowy: failAbove – przydział płótna ponad N megapikseli zawodzi (jak limit pamięci płócien w iOS): pula zwalniana i składana od nowa
   na pierwszym szczeblu, który się mieści */
function dgApi(o){if(o){if(o.failAbove!=null){GX.failAbove=+o.failAbove||0;if(GX.failAbove&&V.open&&gxAlive()/1e6>GX.failAbove){GX.fail++;gxDrop();gxFree(V.ov);if(HV.c)gxFree(HV.c);GX.ok=0;gxApply();V.ready=0;V.dirty=1;HL.dirty=1;req()}}
    if(o.show!=null)dgShow(o.show);if(o.revive)gxRevive(o.revive==='hard')}return dgData()}


/* ===== układ oddechowy: liczba struktur w karcie notatki i hak testowy (dopisuje do obiektu z 90_api.js; bez danych DO – nic) ===== */
if(HASO)(function(){var A=NAPP['mapa-tetnic'];A.sub=A.sub+' · '+NODD+' '+plN(NODD,'struktura','struktury','struktur')+' układu oddechowego';var T=A._t;
  /* punkt na rysunku elementu: kotwica obszaru, środek znacznika, środek osi rury, środek łamanej linii */
  function wpt(it){if(it.k==='A')return it.anc;if(it.k==='M')return [it.x,it.y];if(it.k==='T'){var q=it.TB.at(.5);return [q.x,q.y]}var pl=it.pl,h=(pl.length>>2)<<1;return [pl[h],pl[h+1]]}
  function cen(it){var p=wpt(it);return w2s(p[0],p[1])}
  T.nodd=function(){return NODD};
  T.ohas=function(){return HASO};
  /* pokrycie: węzły z własnym rysunkiem, złożone (rysowane przez części), bez rysunku; liczba wystąpień w ramkach */
  T.ocover=function(){init();var own=0,comp=0,miss=[],fr={},cid=[],nf={};OX.items.forEach(function(it){fr[it.f.id]=(fr[it.f.id]||0)+1;var q=nf[it.n.id]=nf[it.n.id]||{};q[it.f.id]=1});
    ALL.forEach(function(n){if(!n.ox||n===ROOTO)return;if(OX.by[n.id])own++;else if(OX.inst(n).length){comp++;cid.push(n.id)}else miss.push(n.id)});
    var unk=MTLO.X.filter(function(a){return !BY[a[1]]||!BY[a[1]].ox}).map(function(a){return a[1]});
    var fby={};for(var q in nf)fby[q]=Object.keys(nf[q]).join('+');
    return {nodes:NODD,own:own,composite:comp,missing:miss,unknown:unk,items:OX.items.length,frames:fr,hidden:OX.hidden||[],compIds:cid,framesBy:fby}};
  T.oinst=function(id){var n=BY[id];return n?OX.inst(n).map(function(it){var w=wpt(it);return {f:it.f.id,k:it.k,c:cen(it).map(Math.round),w:[+w[0].toFixed(2),+w[1].toFixed(2)],bb:it.bb.map(Math.round),k0:it.o.k0||0,k1:it.o.k1||0,nohit:!!it.o.nohit,own:!!(OX.by[id]&&OX.by[id].indexOf(it)>=0),pts:(function(){var o=[];if(it.k==='T'){[.15,.3,.42,.58,.7,.85].forEach(function(t){var q=it.TB.at(t);o.push([+q.x.toFixed(2),+q.y.toFixed(2)])});return o}
    if(it.k==='L'){var pl=it.pl,n=pl.length>>1;[.12,.25,.38,.62,.75,.88].forEach(function(t){var i=Math.min(n-1,Math.round(t*(n-1)));o.push([+pl[2*i].toFixed(2),+pl[2*i+1].toFixed(2)])});return o}
    if(it.k!=='A')return o;var S=[];it.samp(function(x,y){S.push([x,y])});var st=Math.max(1,Math.floor(S.length/14));for(var i=0;i<S.length;i+=st)o.push([+S[i][0].toFixed(2),+S[i][1].toFixed(2)]);return o})()}}):null};
  T.ohit=function(x,y,tol,mode){var w=s2w(x,y),R=OX.pick(w[0],w[1],V.k,kzOf(V.z),tol||9,mode||'hover',x,y);return R?{id:R.n.id,kind:R.kind,stack:R.stack?R.stack.map(function(n){return n.id}):null}:null};
  T.otap=function(x,y,type){tapAt(x,y,type||'mouse');return ST.sel};
  T.oident=function(){return ALL.filter(function(n){return n.ox}).map(function(n){return [n.id,n.n,n.la||'',n.p?n.p.id:''].join('\t')}).sort()};
  /* narządy kontekstu (nie-oddechowe) w ramce i prostokącie świata – do dobierania ukrywania/przyciemniania */
  T.octx=function(f,x0,y0,x1,y1){var F0=FR[f],o=[];ITEMS.forEach(function(it){if(!it.org||it.f!==F0)return;var b=it.bb||(it.B&&it.B.bb)||(it.T&&it.T.bb);if(!b)return;var p0=F0.x,q0=F0.y,s=F0.s,B=[(b[0]-p0)/s,(b[1]-q0)/s,(b[2]-p0)/s,(b[3]-q0)/s];if(B[2]<x0||B[0]>x1||B[3]<y0||B[1]>y1)return;o.push([it.ix,it.kind||'',it.tube?'T':'',it.z,B.map(Math.round).join(',')])});return o};
  T.olabs=function(){var o=[];for(var id in LB){var n=LB[id].n;if(n&&n.ox)o.push(id)}return o}})();

try{window.__mapaTetnic=NAPP["mapa-tetnic"]._t}catch(e){}
})();
