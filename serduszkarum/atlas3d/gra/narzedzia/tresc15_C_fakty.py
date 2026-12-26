# -*- coding: utf-8 -*-
# Junqueira rozdz. 15, część C (jelito cienkie), str. 334 (dół) – 343.
# (str, waga, karta|None, gdzie, fakt, dlaczego-bez-karty)
F = []


def blok(str_, gdzie, *wiersze):
    for w in wiersze:
        waga, karta, fakt = w[0], w[1], w[2]
        F.append((str_, waga, karta, gdzie, fakt, w[3] if len(w) > 3 else ''))


T = 'dane techniczne preparatu (powiększenie, barwienie, zgoda na publikację)'

blok('334–335', 'tekst: Jelito cienkie (wstęp)',
     (1, 'k-jc-meta', 'W jelicie cienkim kończy się trawienie.'),
     (1, 'k-jc-meta', 'Produkty trawienia (składniki odżywcze) wchłania nabłonek wyściełający światło jelita.'))
blok('335', 'tekst: Jelito cienkie (wstęp)',
     (1, 'k-jc-meta', 'Jelito cienkie ma ok. 5 m długości.'),
     (1, 'k-jc-meta', 'Dzieli się na dwunastnicę, jelito czcze i jelito kręte.'),
     (2, 'k-jc-meta', 'Trzy części mają w większości wspólne cechy histologiczne, dlatego omawia się je razem.'))

blok('335', 'tekst: Błona śluzowa',
     (1, 'k-jc-faldy', 'Wyściółka jelita cienkiego tworzy szereg stałych fałdów okrężnych, kolistych lub półkolistych (widocznych gołym okiem).'),
     (1, 'k-jc-faldy', 'Fałdy okrężne zbudowane są z błony śluzowej i podśluzowej.'),
     (1, 'k-jc-faldy', 'Najbardziej okazałe fałdy okrężne ma jelito czcze.'),
     (1, 'k-jc-kosmki', 'Śluzówkę jelita cienkiego wszędzie gęsto porastają kosmki sterczące do światła, długie na 0,5–1,5 mm.'),
     (2, 'k-jc-kosmki', 'Kosmki są palczaste albo liściaste.'),
     (1, 'k-jc-kosmki', 'Kosmki pokrywa nabłonek jednowarstwowy walcowaty.'),
     (1, 'k-jc-kosmki', 'Nabłonek kosmków tworzą komórki wchłaniające – enterocyty.'),
     (1, 'k-jc-kosmki', 'Między enterocytami jest wiele rozproszonych komórek kubkowych.'),
     (1, 'k-jc-rdzen', 'Rdzeń kosmka to tkanka łączna luźna, przedłużenie blaszki właściwej błony śluzowej.'),
     (2, 'k-jc-rdzen', 'W rdzeniu kosmka są fibroblasty.'),
     (2, 'k-jc-rdzen', 'W rdzeniu kosmka są włókna mięśni gładkich.'),
     (2, 'k-jc-rdzen', 'W rdzeniu kosmka są limfocyty i komórki plazmatyczne.'),
     (1, 'k-jc-rdzen', 'W rdzeniu kosmka są porowate (okienkowe) naczynia włosowate.'),
     (1, 'k-jc-rdzen', 'Środkiem rdzenia biegnie włosowate naczynie limfatyczne (lacteal).'))

blok('335', 'ramka kliniczna: celiakia',
     (2, 'k-jc-celiakia', 'Celiakia to przewlekła choroba błony śluzowej jelita cienkiego z uszkodzeniem lub zniszczeniem kosmków.'),
     (2, 'k-jc-celiakia', 'Uszkodzenie kosmków prowadzi do zespołu złego wchłaniania.'),
     (2, 'k-jc-celiakia', 'Przyczyną celiakii jest reakcja immunologiczna przeciw glutenowi lub innym białkom pszenicy i innych zbóż.'),
     (2, 'k-jc-celiakia', 'Stan zapalny uszkadza enterocyty i zmniejsza wchłanianie składników odżywczych.'))

blok('335', 'tekst: gruczoły jelitowe',
     (1, 'k-jc-krypty', 'Między kosmkami uchodzą krótkie gruczoły cewkowe: gruczoły jelitowe, czyli krypty Lieberkühna.'),
     (1, 'k-jc-krypty', 'Nabłonek każdego kosmka jest ciągły z nabłonkiem sąsiednich gruczołów jelitowych.'),
     (1, 'k-jc-krypty', 'W gruczołach jelitowych są komórki już zróżnicowane i macierzyste (pluripotentne), z których może powstać każdy typ komórki nabłonka jelita cienkiego.'))

blok('335–337', 'tekst: enterocyty',
     (1, 'k-jc-enterocyt', 'Enterocyty to wysokie komórki walcowate (komórki wchłaniające).'),
     (1, 'k-jc-enterocyt', 'Enterocyt ma owalne jądro blisko podstawy.'),
     (1, 'k-jc-enterocyt', 'Na szczycie enterocytu leży uporządkowana, dobrze widoczna struktura: rąbek prążkowany (szczoteczkowy).'),
     (1, 'k-jc-mikrokosmki', 'W mikroskopie elektronowym rąbek to warstwa gęsto upakowanych mikrokosmków.'),
     (1, 'k-jc-mikrokosmki', 'Mikrokosmki pokrywa glikokaliks.'),
     (1, 'k-jc-mikrokosmki', 'Przez glikokaliks komórki pobierają składniki odżywcze.'),
     (2, 'k-jc-mikrokosmki', 'Mikrokosmek to walcowata wypustka błony komórkowej i szczytowej cytoplazmy.'),
     (2, 'k-jc-mikrokosmki', 'Mikrokosmek ma ok. 1 µm wysokości i 0,1 µm średnicy.'),
     (2, 'k-jc-mikrokosmki', 'Mikrokosmek zawiera filamenty aktynowe.'),
     (2, 'k-jc-mikrokosmki', 'Enterocyt ma średnio ok. 3000 mikrokosmków.'),
     (2, 'k-jc-mikrokosmki', 'Na 1 mm² błony śluzowej przypada ok. 200 mln mikrokosmków.'))

blok('337', 'tekst: powierzchnia wchłaniania',
     (1, 'k-jc-powierzchnia', 'Mikrokosmki, kosmki i fałdy okrężne ogromnie zwiększają powierzchnię styku z treścią – to kluczowa cecha narządu wchłaniającego.'),
     (2, 'k-jc-powierzchnia', 'Dzięki fałdom okrężnym powierzchnia rośnie trzykrotnie.'),
     (2, 'k-jc-powierzchnia', 'Kosmki zwiększają powierzchnię 10-krotnie.'),
     (2, 'k-jc-powierzchnia', 'Mikrokosmki zwiększają powierzchnię 20-krotnie.'),
     (2, 'k-jc-powierzchnia', 'Razem powierzchnia wchłaniająca jelita cienkiego przekracza 200 m².'))

blok('337', 'tekst: mechanizm wchłaniania',
     (1, 'k-jc-cukry-bialka', 'Sposób wchłaniania zależy od rodzaju cząsteczek powstałych w trawieniu.'),
     (1, 'k-jc-cukry-bialka', 'W glikokaliksie disacharydazy i peptydazy tną dwucukry i dipeptydy na monosacharydy i aminokwasy.'),
     (1, 'k-jc-cukry-bialka', 'Cukry proste i aminokwasy są wchłaniane transportem aktywnym.'),
     (1, 'k-jc-cukry-bialka', 'Z enterocytu wychodzą od razu przez powierzchnię podstawną i trafiają do naczyń włosowatych.'),
     (1, 'k-jc-tluszcze', 'Lipazy żołądkowe i trzustkowe rozkładają lipidy na glicerol, monoglicerydy i kwasy tłuszczowe.'),
     (1, 'k-jc-tluszcze', 'Sole żółciowe emulgują cząstki tłuszczu w micele ok. 2 nm.'),
     (1, 'k-jc-tluszcze', 'Micele oddają lipidy enterocytom: biernie przez błonę oraz za pomocą transportu błonowego.'))
blok('338', 'tekst: mechanizm wchłaniania',
     (1, 'k-jc-tluszcze-ser', 'W siateczce śródplazmatycznej gładkiej enterocytu lipidy są ponownie estryfikowane do triglicerydów.'),
     (1, 'k-jc-tluszcze-ser', 'Triglicerydy tworzą w aparacie Golgiego kompleksy z apoproteinami – chylomikrony.'),
     (1, 'k-jc-chylomikrony', 'Enterocyt wypuszcza chylomikrony bokiem i od strony podstawy.'),
     (1, 'k-jc-chylomikrony', 'Chylomikrony pobiera włosowate naczynie limfatyczne (lacteal) w rdzeniu kosmka.'))

blok('339', 'ryc. 15-25a (TEM enterocytu)',
     (2, 'k-jc-tluszcze-ser', 'W TEM enterocyty wchłaniające tłuszcz mają w pęcherzykach SER mnóstwo małych kropelek lipidów.'),
     (2, 'k-jc-tluszcze-ser', 'Pęcherzyki z kropelkami zlewają się w pobliżu jądra w większe kuliste twory.'),
     (2, 'k-jc-chylomikrony', 'Większe twory lipidowe wędrują do boku komórki i przez błonę do przestrzeni zewnątrzkomórkowej.'),
     (1, 'k-jc-chylomikrony', 'Lipidy spoza komórki zbierają na końcu naczynia chłonne włosowate blaszki właściwej.'),
     (3, None, 'Preparat ryc. 15-25a: TEM, powiększenie 3000×, zgoda R. R. Cardella.', T))
blok('339', 'ryc. 15-25b (schemat wchłaniania lipidów)',
     (2, 'k-jc-tluszcze', 'Kwasy żółciowe emulgują strawione tłuszcze w zawiesinę kropelek lipidowych.'),
     (2, 'k-jc-tluszcze', 'Lipazy tną lipidy kropelek na glicerol, kwasy tłuszczowe i monoglicerydy (krok 1).'),
     (2, 'k-jc-tluszcze', 'Strawione składniki tłuszczu dyfundują biernie przez błonę mikrokosmków.'),
     (2, 'k-jc-tluszcze-ser', 'W zbiornikach SER produkty są gromadzone i resyntetyzowane do triglicerydów (krok 2).'),
     (2, 'k-jc-tluszcze-ser', 'Białka powstają w siateczce szorstkiej, a w aparacie Golgiego syntetyzowane są lipoproteiny i glikoproteiny.'),
     (3, 'k-jc-tluszcze-ser', 'Od SER odrywają się pęcherzyki transportujące (oznaczenie na schemacie).'),
     (1, 'k-jc-chylomikrony', 'Po RER i aparacie Golgiego triglicerydy dostają cienką otoczkę białkową i są pakowane w pęcherzyki z chylomikronami (0,2–1 µm) (krok 3).'),
     (1, 'k-jc-chylomikrony', 'Chylomikrony wędrują do bocznej błony i są wydzielane egzocytozą do przestrzeni zewnątrzkomórkowej.'),
     (2, 'k-jc-chylomikrony', 'Migrują ku blaszce właściwej i w większości wnikają do chłonki w laktealach (krok 4).'),
     (1, 'k-jc-chylomikrony', 'Glicerol oraz kwasy tłuszczowe o krótkich i średnich łańcuchach idą wprost do włosowatych naczyń krwionośnych.'))

blok('338', 'tekst: komórki kubkowe',
     (1, 'k-jc-kubkowe', 'Komórki kubkowe są rozproszone między enterocytami.'),
     (1, 'k-jc-kubkowe', 'Wydzielają glikoproteinowe mucyny.'),
     (1, 'k-jc-kubkowe', 'W świetle jelita mucyny uwadniają się i tworzą śluz.'),
     (1, 'k-jc-kubkowe', 'Główna funkcja śluzu: ochrona i zwilżanie powierzchni nabłonka.'))
blok('338', 'tekst: komórki Panetha',
     (1, 'k-jc-paneth', 'Komórki Panetha leżą w podstawnej części krypt, poniżej komórek macierzystych.'),
     (1, 'k-jc-paneth', 'Są wydzielnicze (egzokrynne); przy szczycie gromadzą duże ziarna barwiące się kwasochłonnie.'),
     (1, 'k-jc-paneth', 'Ziarna zawierają lizozym, fosfolipazę A2 i hydrofobowe defensyny (w tekście: „peptydazy”).'),
     (1, 'k-jc-paneth', 'Te enzymy i peptydy czepiają się błony mikrobów oraz ściany bakterii i niszczą je.'),
     (1, 'k-jc-paneth', 'Komórki Panetha odgrywają rolę w odporności wrodzonej i regulują mikrośrodowisko krypt.'))
blok('338', 'tekst: komórki enteroendokrynowe',
     (1, 'k-jc-dokrewne', 'Na całej długości jelita cienkiego są komórki enteroendokrynowe, raz gęściej, raz rzadziej.'),
     (1, 'k-jc-dokrewne', 'Wydzielają hormony peptydowe (tab. 15-1).'),
     (1, 'k-jc-dokrewne', 'Dużo z nich należy do typu otwartego, z wąskim szczytem sięgającym światła.'),
     (2, 'k-jc-dokrewne', 'W szczycie mają chemoreceptory podobne do tych z kubków smakowych.'),
     (1, 'k-jc-dokrewne', 'Monitorują stężenie składników odżywczych (np. cukrów), by sterować uwalnianiem hormonu z części podstawnej.'))

blok('340', 'tekst: komórki M',
     (1, 'k-jc-komorki-m', 'Komórki M przenoszą mikroby i patogeny na drugą stronę nabłonka; to ich szczególna specjalność.'),
     (1, 'k-jc-komorki-m', 'Najwięcej komórek M jest w krętym, nad grudkami limfatycznymi i kępkami Peyera.'),
     (1, 'k-jc-komorki-m', 'W części podstawno-bocznej mają kieszonkę z wpuklonej błony, w której są limfocyty i makrofagi.'),
     (1, 'k-jc-komorki-m', 'Stałe próbkowanie mikrobów przez komórki M oraz komórki odporności pod nimi jest ważne dla obrony śluzówki.'))

blok('340', 'tekst: Pozostałe warstwy',
     (1, 'k-jc-blaszka', 'Luźna tkanka łączna blaszki właściwej jest w całym jelicie cienkim bogato ukrwiona i ma liczne naczynia chłonne.'),
     (1, 'k-jc-blaszka', 'W blaszce właściwej są włókna nerwowe, komórki mięśni gładkich i rozproszona tkanka limfatyczna.'),
     (1, 'k-jc-blaszka', 'Blaszka właściwa sięga w głąb każdego kosmka i niesie ze sobą naczynia oraz nerwy.'),
     (1, 'k-jc-kosmek-miesnie', 'Gładkie miocyty odchodzące od muscularis mucosae rytmicznie poruszają kosmkami i przez to poprawiają wchłanianie.'),
     (1, 'k-jc-kosmek-miesnie', 'Te same mięśnie poruszają miejscowo także fałdami okrężnymi.'),
     (1, 'k-jc-kosmek-miesnie', 'Ruch ten popycha chłonkę z naczyń włosowatych ku większym naczyniom w podśluzówce i krezce.'),
     (1, 'k-jc-podsluzowa', 'Grubsze naczynia krwi i chłonki biegną w podśluzówce.'),
     (1, 'k-jc-podsluzowa', 'W błonie podśluzowej połączone neurony tworzą splot podśluzowy (Meissnera).'))

blok('340', 'tekst: gruczoły Brunnera',
     (1, 'k-jc-brunner', 'Początek dwunastnicy ma w śluzówce i podśluzówce wielkie grona rozgałęzionych cewek śluzowych: gruczoły Brunnera.'))
blok('342', 'tekst: gruczoły Brunnera',
     (1, 'k-jc-brunner', 'Małe przewody gruczołów Brunnera uchodzą do krypt jelitowych.'),
     (1, 'k-jc-brunner-sluz', 'Gruczoły Brunnera dają śluz o pH 8,1–9,3, czyli mocno zasadowy.'),
     (1, 'k-jc-brunner-sluz', 'Zobojętnia treść pokarmową napływającą z odźwiernika do dwunastnicy.'),
     (1, 'k-jc-brunner-sluz', 'Chroni w ten sposób błonę śluzową.'),
     (1, 'k-jc-brunner-sluz', 'Zapewnia pH optymalne dla enzymów trzustkowych.'))
blok('342', 'tekst: jelito kręte – MALT',
     (1, 'k-jc-malt', 'W jelicie krętym blaszka właściwa i błona podśluzowa mają dobrze rozwiniętą tkankę limfatyczną błon śluzowych (MALT).'),
     (1, 'k-jc-malt', 'Tworzą ją duże skupiska grudek chłonnych: kępki Peyera.'),
     (1, 'k-jc-malt', 'Kępki Peyera leżą pod komórkami M nabłonka.'))
blok('342', 'tekst: błona mięśniowa i surowicza',
     (1, 'k-jc-miesniowa', 'Błona mięśniowa jelita cienkiego jest dobrze rozwinięta.'),
     (1, 'k-jc-miesniowa', 'Ma wewnętrzną warstwę okrężną i zewnętrzną podłużną.'),
     (1, 'k-jc-auerbach', 'Między warstwami mięśni leżą neurony splotów błony mięśniowej (Auerbacha).'),
     (1, 'k-jc-auerbach', 'Splot Auerbacha odpowiada za perystaltykę.'),
     (1, 'k-jc-auerbach', 'Neurony splotów podśluzowego i mięśniowego należą głównie do autonomicznego układu nerwowego.'),
     (1, 'k-jc-auerbach', 'Razem tworzą rozbudowany jelitowy układ nerwowy.'),
     (1, 'k-jc-surowicza', 'Jelito cienkie pokrywa cienka błona surowicza z nabłonkiem pochodzenia mezodermalnego.'),
     (2, 'k-jc-surowicza', 'Nabłonek ten jest przedłużeniem mezotelium krezki.'))

blok('342', 'ramka kliniczna: choroba Leśniowskiego-Crohna',
     (2, 'k-jc-crohn', 'Choroba Crohna to przewlekła zapalna choroba jelit.'),
     (2, 'k-jc-crohn', 'Najczęściej zajmuje jelito kręte lub okrężnicę.'),
     (3, 'k-jc-crohn', 'Może wystąpić w każdym odcinku przewodu pokarmowego (przypis tłumaczy).'),
     (2, 'k-jc-crohn', 'Wynika ze słabo poznanego współdziałania czynników genetycznych, środowiskowych i immunologicznych.'),
     (2, 'k-jc-crohn', 'Nadmierna aktywność limfocytów i zapalenie mogą obejmować jedną lub wszystkie warstwy ściany.'),
     (2, 'k-jc-crohn', 'Daje ból, biegunkę, miejscowe krwawienia i gorsze wchłanianie.'))

blok('336', 'ryc. 15-22a (warstwy ściany)',
     (2, 'k-jc-faldy', 'Błona śluzowa i podśluzowa to dwie wewnętrzne z czterech warstw ściany jelita.'),
     (1, 'k-jc-faldy', 'Kolejność warstw: błona śluzowa, podśluzowa, mięśniowa (wewnętrzna okrężna, zewnętrzna podłużna) i surowicza.'))
blok('336', 'ryc. 15-22b (przekrój ściany)',
     (2, 'k-jc-powierzchnia', 'Fałdy okrężne dodają powierzchni do wchłaniania.'))
blok('336', 'ryc. 15-22c (kosmek, schemat z opisami)',
     (1, 'k-jc-kosmki', 'Fałdy są gęsto wyścielone palczastymi kosmkami.'),
     (1, 'k-jc-rdzen', 'W każdym kosmku jest blaszka właściwa, drobne naczynia krwionośne i szerokie włosowate naczynia limfatyczne (lakteale).'),
     (2, 'k-jc-paneth', 'Na schemacie komórkę Panetha opisano jako element odporności nieswoistej.'),
     (3, 'k-jc-enterocyt', 'Na schemacie enterocyt opisano jako komórkę wchłaniającą składniki odżywcze.'),
     (2, 'k-jc-malt', 'W blaszce właściwej, przy kryptach, leży grudka chłonna.'),
     (2, 'k-jc-kosmek-naczynia', 'Naczynia kosmka (sieć kapilar, centralne naczynie chłonne) łączą się z tętniczką, żyłką i naczyniem limfatycznym pod blaszką mięśniową.'))
blok('336', 'ryc. 15-22d (preparat kosmków)',
     (2, 'k-jc-kosmki', 'Nabłonek kosmków to enterocyty i komórki kubkowe; w świetle preparatu widać kosmki i blaszkę właściwą.'))
blok('336', 'ryc. 15-22e (TEM mikrokosmków)',
     (2, 'k-jc-mikrokosmki', 'Każdy enterocyt ma w błonie szczytowej gęste mikrokosmki zwiększające powierzchnię wchłaniania komórki.'),
     (3, None, 'Preparaty ryc. 15-22d/e: 70× HE i TEM 18 000×.', T))

blok('337', 'ryc. 15-23 (fałdy jelita czczego)',
     (1, 'k-jc-faldy', 'Fałdy biegną pierścieniowato albo spiralnie po wewnętrznym obwodzie; najokazalsze są w czczym.'),
     (2, 'k-jc-kosmki', 'Na każdym fałdzie błona śluzowa jest gęsto pokryta kosmkami.'),
     (2, 'k-jc-miesniowa', 'Na przekroju podłużnym widać wyraźnie dwie warstwy błony mięśniowej.'),
     (2, 'k-jc-miesniowa', 'W wewnętrznej warstwie miocyty biegną okrężnie i otaczają błonę podśluzową.'),
     (2, 'k-jc-miesniowa', 'Warstwa zewnętrzna ma miocyty wzdłuż jelita i przylega do surowicówki.'),
     (1, 'k-jc-miesniowa', 'Takie ułożenie mięśni daje silne ruchy perystaltyczne przesuwające treść w świetle.'),
     (3, None, 'Preparat ryc. 15-23: 12×, barwienie trójbarwne Massona.', T))

blok('338', 'ryc. 15-24a (nabłonek kosmka)',
     (1, 'k-jc-enterocyt', 'Nabłonek kosmków składa się głównie z enterocytów.'),
     (2, 'k-jc-enterocyt', 'Szczytowe części enterocytów są ze sobą połączone.'),
     (2, 'k-jc-mikrokosmki', 'Rąbek szczoteczkowy pokrywa powłoka glikoproteinowa.'),
     (2, 'k-jc-kubkowe', 'Komórki kubkowe uwidacznia barwienie wykrywające węglowodany.'),
     (2, 'k-jc-sroodnablonkowe', 'W nabłonku są też rozproszone komórki enteroendokrynowe, trudne do rozpoznania w zwykłym barwieniu.'),
     (1, 'k-jc-sroodnablonkowe', 'W nabłonku są komórki odpornościowe, np. limfocyty śródnabłonkowe.'),
     (2, 'k-jc-sroodnablonkowe', 'Jądra limfocytów między enterocytami są małe i kuliste.'))
blok('338', 'ryc. 15-24b (rąbek)',
     (2, 'k-jc-mikrokosmki', 'Przy większym powiększeniu widać mikrokosmki i prążkowanie rąbka.'))
blok('338', 'ryc. 15-24c (TEM)',
     (2, 'k-jc-enterocyt', 'W TEM enterocyty są gęsto wypełnione mitochondriami.'),
     (2, 'k-jc-dokrewne', 'Komórki enteroendokrynowe leżą przy błonie podstawnej i mają ziarna wydzielnicze przy podstawie.'),
     (3, None, 'Preparaty ryc. 15-24: 250× PAS-hematoksylina, 500×, TEM 2500×.', T))

blok('340', 'ryc. 15-26a (krypty)',
     (1, 'k-jc-krypty', 'W całym jelicie cienkim nabłonek między kosmkami wpukla się w blaszkę właściwą w krótkie gruczoły cewkowe.'),
     (2, 'k-jc-macierzyste', 'Według podpisu ryciny komórki macierzyste wszystkich komórek nabłonka leżą w pobliżu ujścia krypt (tekst s. 338 umieszcza je nad komórkami Panetha).'),
     (1, 'k-jc-macierzyste', 'Komórki potomne powoli wędrują poza krypty i różnicują się w kubkowe, enterocyty i enteroendokrynowe.'),
     (1, 'k-jc-odnowa', 'Potem suną po kosmku i najdalej po tygodniu odpadają z jego czubka.'),
     (1, 'k-jc-odnowa', 'Każdego dnia w całym jelicie cienkim odrywają się miliardy komórek nabłonka.'),
     (1, 'k-jc-paneth', 'U podstawy krypt jest wiele komórek Panetha o funkcjach immunologicznych.'),
     (2, 'k-jc-podsluzowa', 'W błonie podśluzowej jest wiele drenujących naczyń limfatycznych.'))
blok('340', 'ryc. 15-26b (dno krypty)',
     (2, 'k-jc-paneth', 'Przy dnie krypty widać komórki Panetha z kwasochłonnymi ziarnami, komórkę enteroendokrynową typu otwartego i kubkową.'),
     (3, None, 'Preparaty ryc. 15-26: 200× i 400×, HE.', T))

blok('341', 'ryc. 15-27 (TEM komórki enteroendokrynowej)',
     (2, 'k-jc-dokrewne', 'W nabłonku dwunastnicy komórka enteroendokrynowa typu otwartego ma na szczycie mikrokosmki w świetle jelita.'),
     (2, 'k-jc-dokrewne', 'Mikrokosmki mają receptory wykrywające składniki odżywcze i przetwarzające sygnał, podobne jak w kubkach smakowych.'),
     (1, 'k-jc-dokrewne-sygnal', 'Pobudzenie uwalnia z błony podstawno-bocznej peptydy, także te dające uczucie sytości.'),
     (1, 'k-jc-dokrewne-sygnal', 'Czynniki dyfundują w płynie zewnątrzkomórkowym do naczyń włosowatych (droga dokrewna).'),
     (1, 'k-jc-dokrewne-sygnal', 'Lub działają parakrynnie na receptory zakończeń nerwowych, mięśni gładkich i innych komórek.'),
     (1, 'k-jc-dokrewne-sygnal', 'Hormony różnych komórek współdziałają: sterują motoryką jelit i wydzielaniem enzymów, HCl, żółci i innych składników oraz budzą sytość.'),
     (3, None, 'Preparat ryc. 15-27: TEM 4500×, zgoda A. G. E. Pearse.', T))

blok('341', 'ryc. 15-28 (mikrokrążenie, chłonka i mięśnie kosmka)',
     (1, 'k-jc-kosmek-naczynia', 'W kosmku są naczynia mikrokrążenia.'),
     (1, 'k-jc-kosmek-naczynia', 'W kosmku jest włosowate naczynie limfatyczne – lakteal.'),
     (1, 'k-jc-kosmek-miesnie', 'W kosmku są włókna nerwowe i włókna mięśni gładkich.'),
     (2, 'k-jc-kosmek-naczynia', 'Tętniczka i żyłka łączą się w kosmku przez sieć kapilar; lakteal łączy się z siecią chłonną w głębi ściany, przy grudce chłonnej.'),
     (2, 'k-jc-auerbach', 'Splot podśluzówkowy leży pod blaszką mięśniową, a splot mięśniówkowy między warstwami błony mięśniowej.'))

blok('342', 'ryc. 15-29 (gruczoły Brunnera)',
     (1, 'k-jc-brunner', 'W górnym odcinku dwunastnicy gruczoły mają wiele płacików zajmujących znaczną część błony podśluzowej.'),
     (2, 'k-jc-brunner', 'Płaciki mogą sięgać ponad blaszkę mięśniową aż do błony śluzowej.'),
     (2, 'k-jc-brunner', 'Drobne przewody przecinają blaszkę właściwą i otwierają się do światła pomiędzy kryptami.'),
     (1, 'k-jc-brunner-sluz', 'Zasadowy śluz uzupełnia zwilżanie i ochronę zapewniane przez komórki kubkowe.'),
     (3, None, 'Preparat ryc. 15-29: 100×, HE.', T))

blok('343', 'ryc. 15-30a (błona mięśniowa i surowicza)',
     (1, 'k-jc-miesniowa', 'Obie warstwy błony mięśniowej to mięśnie gładkie: włókna wewnętrznej przeważnie okrężne, zewnętrznej podłużne.'),
     (1, 'k-jc-surowicza', 'Błona surowicza to cienka warstwa tkanki łącznej pokryta sześciennymi lub płaskimi komórkami mezotelium.'))
blok('343', 'ryc. 15-30b (splot Auerbacha)',
     (2, 'k-jc-auerbach', 'Sploty między warstwami mięśni tworzą blado barwiące się neurony i inne komórki.'),
     (3, None, 'Preparaty ryc. 15-30: 200× (PT) i 100× (HE).', T))
