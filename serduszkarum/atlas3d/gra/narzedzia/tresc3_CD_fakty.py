# Spis faktow KARTY3-CD: Junqueira rozdz. 15, s. 334-350. Pola: strona, zrodlo, waga, poziom, karta, narzad, fakt.
# karta: skroty jak w KARTY nizej; P = pominiete, I = inna czesc. narzad: c = jelito cienkie, g = jelito grube, o = kanal odbytu, x = inny.
KARTY = dict(BR='k-jc-brunner', FA='k-jc-faldy', DO='k-jc-dokrewne', KN='k-jc-kosmek-naczynia', EN='k-jc-enterocyt',
    KU='k-jc-enterocyt', CB='k-jc-cukry-bialka', TL='k-jc-chylomikrony', CH='k-jc-chylomikrony', PA='k-jc-paneth',
    MA='k-jc-macierzyste', AU='k-jc-auerbach', ML='k-jc-malt', CR='k-jc-crohn', TB='k-d-tab-cienkie',
    SL='k-d-sluzowka', WY='k-d-wyrostek', TA='k-d-tasmy', WA='k-d-tasmy', GR='k-d-gruczoly', KO='k-d-kolonocyt',
    RA='k-d-rak', UC='k-d-rak', OD='k-d-odbytnica', SU='k-d-slupy', ZW='k-d-odbytnica', P='pominięte', I='inna część')
F = """
334|tab. 15-1|2|P4|I|x|Komórki D (odźwiernik, dwunastnica, wyspy trzustkowe) wydzielają somatostatynę, hamującą pobliskie komórki DNES.
334|tab. 15-1|2|P4|I|x|Komórki EC (żołądek, jelito cienkie i grube) wydzielają serotoninę i substancję P, które zwiększają motorykę jelit.
334|tab. 15-1|2|P3|I|x|Komórki G odźwiernika wydzielają gastrynę, pobudzającą wydzielanie kwasu solnego.
334|tab. 15-1|2|P3|I|x|Komórki I jelita cienkiego wydzielają CCK: pobudza enzymy trzustkowe i skurcz pęcherzyka, hamuje wydzielanie kwasu.
334|tab. 15-1|2|P4|I|x|Komórki K dwunastnicy i jelita czczego wydzielają GIP: pobudza insulinę, hamuje kwas.
334|tab. 15-1|2|P4|I|x|Komórki L jelita krętego i grubego wydzielają GLP-1: pobudza insulinę, hamuje HCl i głód.
334|tab. 15-1|2|P4|I|x|Komórki L wydzielają też peptyd YY: nasila wchłanianie wody i elektrolitów w jelicie grubym, hamuje kwas.
334|tab. 15-1|2|P4|I|x|Komórki Mo jelita cienkiego wydzielają motylinę, nasilającą motorykę jelit.
334|tab. 15-1|2|P4|I|x|Komórki N jelita krętego wydzielają neurotensynę, hamującą wydzielanie kwasu.
334|tab. 15-1|2|P3|I|x|Komórki S jelita cienkiego wydzielają sekretynę: woda i wodorowęglany z trzustki i pęcherzyka, hamuje kwas i opróżnianie żołądka.
334|tekst|2|P4|I|x|Komórki DNES wydzielają hormony parakrynnie lub endokrynnie.
334|tekst|2|P4|I|x|Komórki DNES są typu zamkniętego (przykryte sąsiednimi) lub otwartego (sięgają światła, mają chemoreceptory).
334|tekst|2|P4|I|x|Hormony DNES regulują motorykę, wydzielanie enzymów, wody i elektrolitów oraz wywołują sytość.
334|tekst|2|P4|I|x|Gruczoły wpustowe i odźwiernikowe mają długi dołek, rozgałęzioną, spiralnie zwiniętą część wydzielniczą i wydzielają obfity śluz.
334|tekst|1|P3|I|x|W gruczołach wpustowych i odźwiernikowych nie ma komórek okładzinowych ani głównych.
334|tekst|2|P4|I|x|Błona podśluzowa żołądka: tkanka łączna z dużymi naczyniami, komórkami limfatycznymi, makrofagami i tucznymi.
334|tekst|1|P3|I|x|Mięśniówka żołądka ma trzy słabo rozdzielone warstwy: zewnętrzną podłużną, środkową okrężną, wewnętrzną ukośną.
334|tekst|2|P3|I|x|Pogrubiała środkowa warstwa tworzy zwieracz odźwiernika; żołądek pokrywa cienka błona surowicza.
334|tekst|3|P1|P|c|W jelicie cienkim kończy się trawienie, a produkty wchłaniają komórki nabłonka.
335|tekst|3|P2|P|c|Jelito cienkie ma około 5 m długości.
335|tekst|2|P0|P|c|Jelito cienkie składa się z dwunastnicy, jelita czczego i jelita krętego.
335|tekst|2|P3|TB|c|Trzy części jelita cienkiego mają w większości wspólne cechy histologiczne.
335|ramka: mięśniaki|2|P4|I|x|Mięśniaki gładkokomórkowe to łagodne guzy, najczęstsze nowotwory żołądka i jelita cienkiego.
335|ramka: mięśniaki|2|P4|I|x|Mięśniówka żołądka może zawierać mięśniaki nawet u połowy osób po 50. roku życia.
335|tekst|2|P4|FA|c|Fałdy okrężne są stałe, koliste lub półkoliste.
335|tekst|1|P3|FA|c|Fałdy okrężne tworzą błona śluzowa i błona podśluzowa.
335|tekst|1|P3|FA|c|Fałdy okrężne są najlepiej wykształcone w jelicie czczym.
335|tekst|3|P4|P|c|Kosmki mają 0,5–1,5 mm.
335|tekst|1|P3|FA|c|Kosmki to wypustki samej błony śluzowej skierowane do światła jelita.
335|tekst|3|P4|FA|c|Kosmki są palczaste lub podobne do liści.
335|tekst|2|P2|MA|c|Kosmki pokrywa nabłonek jednowarstwowy walcowaty z enterocytów i rozproszonych komórek kubkowych.
335|tekst|2|P3|KN|c|Rdzeń kosmka to tkanka łączna luźna, przedłużenie blaszki właściwej błony śluzowej.
335|tekst|2|P4|KN|c|Rdzeń kosmka zawiera fibroblasty.
335|tekst|1|P3|KN|c|Rdzeń kosmka zawiera włókna mięśni gładkich.
335|tekst|2|P4|KN|c|Rdzeń kosmka zawiera limfocyty i komórki plazmatyczne.
335|tekst|1|P4|KN|c|Naczynia włosowate rdzenia kosmka są porowate.
335|tekst|1|P2|KN|c|W środku kosmka leży włosowate naczynie limfatyczne (lakteal).
335|tekst|1|P3|FA|c|Między kosmkami uchodzą krótkie gruczoły cewkowe: gruczoły jelitowe, czyli krypty Lieberkühna.
335|tekst|2|P4|FA|c|Nabłonek kosmka przechodzi w sposób ciągły w nabłonek sąsiednich krypt.
335|tekst|1|P4|MA|c|Nabłonek krypt zawiera komórki zróżnicowane i pluripotentne komórki macierzyste wszystkich komórek nabłonka jelita cienkiego.
335|tekst|1|P4|EN|c|Enterocyty (komórki absorpcyjne) są wysokie, walcowate, z owalnym jądrem blisko podstawy.
335|tekst|1|P3|EN|c|Szczytową część enterocytu pokrywa rąbek prążkowany, czyli szczoteczkowy.
336|ryc. 15-22|3|P2|P|c|Błona śluzowa i podśluzowa to dwie wewnętrzne z czterech warstw ściany jelita.
336|ryc. 15-22|3|P1|P|c|Fałdy okrężne zwiększają powierzchnię wchłaniania.
336|ryc. 15-22|3|P4|KN|c|Naczynia limfatyczne włosowate kosmka (lakteale) są szerokie.
336|ryc. 15-22|3|P2|P|c|Mikrokosmki szczytowej błony enterocytu zwiększają powierzchnię komórki.
337|ryc. 15-23|3|P4|FA|c|Fałdy układają się okrężnie lub spiralnie wokół obwodu jelita.
337|ryc. 15-23|3|P2|AU|c|Wewnętrzna warstwa mięśniowa jest okrężna i otacza podśluzówkę, zewnętrzna podłużna leży przy surowiczej.
337|ryc. 15-23|3|P2|P|c|Układ dwóch warstw mięśni daje silne ruchy perystaltyczne przesuwające treść.
337|tekst|1|P3|EN|c|W mikroskopie elektronowym rąbek prążkowany to gęsto upakowane mikrokosmki pokryte glikokaliksem.
337|tekst|2|P4|EN|c|Składniki odżywcze są pobierane do komórki przez glikokaliks.
337|tekst|3|P3|EN|c|Mikrokosmek to walcowata wypustka błony komórkowej i szczytowej cytoplazmy.
337|tekst|3|P4|P|c|Mikrokosmek ma około 1 µm wysokości i 0,1 µm średnicy.
337|tekst|1|P4|EN|c|Mikrokosmki zawierają filamenty aktynowe.
337|tekst|2|P4|EN|c|Na enterocyt przypada średnio 3000 mikrokosmków.
337|tekst|2|P4|EN|c|Na 1 mm² błony śluzowej przypada około 200 milionów mikrokosmków.
337|tekst|3|P2|P|c|Mikrokosmki, kosmki i fałdy zwiększają kontakt śluzówki z treścią, co jest kluczowe dla wchłaniania.
337|tekst|1|P4|FA|c|Fałdy okrężne zwiększają powierzchnię wchłaniania 3-krotnie.
337|tekst|1|P4|FA|c|Kosmki zwiększają powierzchnię wchłaniania 10-krotnie.
337|tekst|1|P4|FA|c|Mikrokosmki zwiększają powierzchnię wchłaniania 20-krotnie.
337|tekst|1|P4|FA|c|Łącznie jelito cienkie ma ponad 200 m² powierzchni wchłaniającej.
337|tekst|3|P1|P|c|Sposób wchłaniania zależy od rodzaju cząsteczek powstałych z trawienia.
337|tekst|1|P4|CB|c|Disacharydazy i peptydazy wydzielają enterocyty.
337|tekst|1|P3|CB|c|Disacharydazy i peptydazy są zlokalizowane w glikokaliksie.
337|tekst|1|P3|CB|c|Disacharydazy rozkładają dwucukry, a peptydazy dwupeptydy.
337|tekst|2|P1|CB|c|Produktami są cukry proste i aminokwasy.
337|tekst|1|P3|CB|c|Cukry proste i aminokwasy wchłaniane są transportem aktywnym.
337|tekst|2|P4|CB|c|Po wchłonięciu cukry i aminokwasy natychmiast opuszczają enterocyt przez powierzchnię podstawną.
337|tekst|2|P2|CB|c|Cukry i aminokwasy pobierają naczynia włosowate.
337|tekst|1|P3|TL|c|Tłuszcze trawią lipazy żołądkowe i trzustkowe.
337|tekst|1|P3|TL|c|Rozkład lipidów daje glicerol, monoglicerydy i kwasy tłuszczowe.
337|tekst|2|P2|TL|c|Sole żółciowe emulgują tłuszcze pokarmowe w micele.
337|tekst|3|P4|P|c|Micele mają 2 nm.
337|tekst|1|P4|TL|c|Lipidy z miceli wchodzą do enterocytów dyfuzją bierną.
337|tekst|1|P4|TL|c|Część lipidów wchodzi do enterocytów z udziałem transportu błonowego.
338|tekst|1|P4|CH|c|W siateczce śródplazmatycznej gładkiej enterocytu lipidy są ponownie estryfikowane do triglicerydów.
338|tekst|1|P4|CH|c|W aparacie Golgiego powstają kompleksy z apoproteinami: chylomikrony.
338|tekst|1|P4|CH|c|Chylomikrony są uwalniane z podstawno-bocznej powierzchni enterocytu.
338|tekst|1|P2|CH|c|Chylomikrony pobiera lakteal w rdzeniu kosmka.
338|ryc. 15-24|2|P3|EN|c|Nabłonek kosmków składa się głównie z enterocytów.
338|ryc. 15-24|3|P4|EN|c|Szczytowe części enterocytów są ze sobą połączone.
338|ryc. 15-24|3|P4|EN|c|Rąbek szczoteczkowy pokrywa powłoka glikoproteinowa.
338|ryc. 15-24|3|P4|P|c|Rąbek i komórki kubkowe barwi się metodą wykrywającą węglowodany (PAS).
338|ryc. 15-24|3|P4|P|c|Komórki enteroendokrynowe trudno rozpoznać w standardowym barwieniu.
338|ryc. 15-24|2|P4|KU|c|W nabłonku leżą komórki odpornościowe, na przykład limfocyty śródnabłonkowe.
338|ryc. 15-24|3|P4|KU|c|Limfocyty widać jako małe, kuliste jądra między enterocytami.
338|ryc. 15-24|3|P4|EN|c|Enterocyty są gęsto wypełnione mitochondriami.
338|ryc. 15-24|3|P4|DO|c|Komórki enteroendokrynowe leżą wzdłuż błony podstawnej i mają przypodstawne ziarnistości.
338|tekst|2|P2|KU|c|Komórki kubkowe są rozproszone między enterocytami.
338|tekst|1|P3|KU|c|Komórki kubkowe wydzielają glikoproteinowe mucyny.
338|tekst|1|P4|KU|c|Mucyny uwadniają się dopiero w świetle jelita i tworzą śluz.
338|tekst|2|P2|KU|c|Główne zadanie śluzu: ochrona i zwilżanie nabłonka.
338|tekst|1|P3|PA|c|Komórki Panetha leżą w podstawnej części krypt.
338|tekst|1|P4|PA|c|Komórki Panetha leżą poniżej komórek macierzystych.
338|tekst|1|P4|PA|c|Komórki Panetha są egzokrynne.
338|tekst|1|P4|PA|c|Komórki Panetha mają duże ziarnistości kwasochłonne.
338|tekst|2|P4|PA|c|Ziarnistości leżą w szczytowej części cytoplazmy.
338|tekst|1|P4|PA|c|Ziarnistości zawierają lizozym.
338|tekst|1|P4|PA|c|Ziarnistości zawierają fosfolipazę A2.
338|tekst|1|P4|PA|c|Ziarnistości zawierają defensyny, opisane w książce jako hydrofobowe peptydazy.
338|tekst|1|P4|PA|c|Te związki wiążą się z błoną drobnoustrojów i ścianą bakterii i je rozkładają.
338|tekst|1|P3|PA|c|Komórki Panetha są ważne w odporności wrodzonej.
338|tekst|1|P4|PA|c|Komórki Panetha regulują mikrośrodowisko krypt.
338|tekst|2|P4|DO|c|Komórki enteroendokrynowe występują w różnej liczbie wzdłuż całego jelita cienkiego.
338|tekst|1|P3|DO|c|Wydzielają hormony peptydowe.
338|tekst|1|P4|DO|c|Wiele z nich jest typu otwartego: zwężony szczyt kontaktuje się ze światłem.
338|tekst|1|P4|DO|c|Na szczycie mają chemoreceptory podobne do tych w kubkach smakowych.
338|tekst|1|P4|DO|c|Monitorują stężenie niektórych składników odżywczych, na przykład cukrów.
338|tekst|1|P4|DO|c|Na tej podstawie sterują uwalnianiem hormonu w części podstawnej.
339|ryc. 15-25|3|P4|P|c|W obrazie TEM kropelki lipidów gromadzą się w pęcherzykach siateczki gładkiej.
339|ryc. 15-25|3|P4|P|c|Pęcherzyki scalają się koło jądra w większe kule.
339|ryc. 15-25|3|P4|P|c|Kule wędrują do boku komórki i przekraczają błonę.
339|ryc. 15-25|3|P4|CH|c|W siateczce szorstkiej powstają białka otaczające triglicerydy.
339|ryc. 15-25|3|P4|CH|c|W aparacie Golgiego powstają lipoproteiny i glikoproteiny.
339|ryc. 15-25|3|P4|CH|c|Triglicerydy otacza cienka warstwa białek i są pakowane w pęcherzyki.
339|ryc. 15-25|2|P3|CH|c|Chylomikron to kompleks lipidów i białek.
339|ryc. 15-25|3|P4|P|c|Chylomikrony mają 0,2–1 µm średnicy.
339|ryc. 15-25|3|P4|CH|c|Chylomikrony trafiają do błony bocznej i wychodzą egzocytozą do przestrzeni międzykomórkowej.
339|ryc. 15-25|3|P4|CH|c|Stamtąd wędrują ku blaszce właściwej i w większości wnikają do lakteali.
339|ryc. 15-25|3|P4|CH|c|Glicerol oraz kwasy tłuszczowe o krótkim i średnim łańcuchu trafiają do naczyń krwionośnych.
339|ryc. 15-25|3|P4|TL|c|Produkty hydrolizy przechodzą dyfuzją bierną przez błonę mikrokosmków.
340|ryc. 15-26|3|P4|MA|c|Komórki macierzyste skupiają się w pobliżu ujścia krypt.
340|ryc. 15-26|3|P4|MA|c|Komórki potomne powoli wychodzą z krypt wraz z rosnącym nabłonkiem.
340|ryc. 15-26|3|P4|MA|c|Różnicują się w komórki kubkowe, enterocyty i enteroendokrynowe.
340|ryc. 15-26|3|P4|MA|c|Komórki złuszczają się na szczycie kosmka w ciągu tygodnia.
340|ryc. 15-26|3|P4|MA|c|Codziennie złuszczają się miliardy komórek nabłonka.
340|ryc. 15-26|3|P4|TB|c|Błona podśluzowa ma wiele drenujących naczyń limfatycznych.
340|tekst|1|P4|ML|c|Komórki M to unikalne komórki nabłonka przenoszące patogeny i drobnoustroje przez nabłonek.
340|tekst|1|P3|ML|c|Komórki M występują głównie w jelicie krętym.
340|tekst|1|P4|ML|c|Komórki M leżą w śluzówce nad grudkami chłonnymi i kępkami Peyera.
340|tekst|1|P4|ML|c|Komórka M ma w części podstawno-bocznej kieszonkę z głęboko wpuklonej błony.
340|tekst|1|P4|ML|c|W kieszonce komórki M znajdują się limfocyty i makrofagi.
340|tekst|1|P4|ML|c|Ciągłe pobieranie drobnoustrojów przez komórki M i komórki odpornościowe pod nimi to ważna część obrony śluzówki.
340|tekst|2|P3|KN|c|Blaszka właściwa całego jelita cienkiego ma sieć naczyń krwionośnych i limfatycznych oraz włókna nerwowe.
340|tekst|2|P4|KN|c|Blaszka właściwa zawiera komórki mięśni gładkich i rozproszoną tkankę limfatyczną.
340|tekst|2|P4|KN|c|Blaszka właściwa wnika w rdzeń kosmka, wciągając naczynia i włókna nerwowe.
340|tekst|1|P4|KN|c|Miocyty sięgające od blaszki mięśniowej śluzówki wywołują rytmiczne ruchy kosmków.
340|tekst|1|P4|KN|c|Ruchy kosmków zwiększają wydajność wchłaniania.
340|tekst|1|P4|KN|c|Mięśniówka śluzówki porusza też miejscowo fałdy okrężne.
340|tekst|1|P4|KN|c|Ruch fałdów pomaga przepływowi chłonki z lakteali do naczyń błony podśluzowej i krezki.
340|tekst|2|P3|TB|c|Błona podśluzowa zawiera większe naczynia krwionośne i limfatyczne.
340|tekst|1|P3|AU|c|Połączone neurony w błonie podśluzowej tworzą splot Meissnera.
340|tekst|1|P3|BR|c|Bliższa część dwunastnicy ma w błonie śluzowej i podśluzowej skupiska rozgałęzionych gruczołów cewkowych śluzowych.
340|tekst|1|P3|BR|c|To gruczoły dwunastnicze (Brunnera).
342|tekst|1|P4|BR|c|Małe przewody gruczołów Brunnera uchodzą do krypt jelitowych.
341|ryc. 15-27|3|P4|DO|c|Komórka otwarta w dwunastnicy ma mikrokosmki sięgające światła.
341|ryc. 15-27|3|P4|DO|c|Jej mikrokosmki mają receptory wykrywające składniki odżywcze i przetwarzające sygnał.
341|ryc. 15-27|3|P4|DO|c|Aktywacja przez składniki odżywcze uwalnia peptydy z błony podstawno-bocznej, w tym peptydy sytości.
341|ryc. 15-27|3|P4|DO|c|Peptydy dyfundują płynem zewnątrzkomórkowym do naczyń włosowatych: droga endokrynna.
341|ryc. 15-27|3|P4|DO|c|Droga parakrynna: wiązanie z receptorami zakończeń nerwowych, mięśni gładkich lub innych komórek.
341|ryc. 15-27|3|P4|DO|c|Hormony różnych komórek wspólnie sterują motoryką, wydzielaniem enzymów, HCl i żółci oraz sytością.
341|ryc. 15-28|3|P4|KN|c|Kosmek ma naczynia mikrokrążenia, lakteal, włókna nerwowe i mięśnie gładkie.
341|ryc. 15-28|3|P4|P|c|Schemat pokazuje w kosmku tętniczkę i żyłkę.
342|tekst|1|P4|BR|c|Śluz gruczołów Brunnera jest wyraźnie zasadowy, pH 8,1–9,3.
342|tekst|1|P3|BR|c|Śluz ten zobojętnia treść wpływającą z odźwiernika.
342|tekst|2|P3|BR|c|Śluz ten ochrania błonę śluzową.
342|tekst|1|P4|BR|c|Śluz ten zapewnia pH optymalne dla enzymów trzustkowych.
342|tekst|1|P3|ML|c|W jelicie krętym blaszka właściwa i błona podśluzowa mają dobrze rozwiniętą tkankę MALT.
342|tekst|1|P3|ML|c|Duże skupiska grudek chłonnych to kępki Peyera.
342|tekst|1|P4|ML|c|Kępki Peyera leżą pod komórkami M.
342|tekst|2|P2|AU|c|Mięśniówka jelita cienkiego jest dobrze rozwinięta: wewnątrz okrężna, na zewnątrz podłużna.
342|tekst|1|P3|AU|c|Między warstwami leżą neurony splotu Auerbacha, odpowiedzialne za perystaltykę.
342|tekst|2|P4|AU|c|Neurony obu splotów należą głównie do autonomicznego układu nerwowego.
342|tekst|1|P4|AU|c|Oba sploty tworzą razem rozbudowany jelitowy układ nerwowy.
342|tekst|2|P4|AU|c|Cienką błonę surowiczą jelita cienkiego pokrywa nabłonek mezodermalny.
342|tekst|2|P4|AU|c|Ten nabłonek jest kontynuacją mezotelium krezki.
342|ryc. 15-29|3|P4|BR|c|Płaciki gruczołów dwunastniczych zajmują znaczną część błony podśluzowej.
342|ryc. 15-29|3|P4|BR|c|Płaciki mogą sięgać ponad blaszkę mięśniową do błony śluzowej.
342|ryc. 15-29|3|P4|BR|c|Liczne przewody biegną przez blaszkę właściwą i otwierają się do światła między małymi kryptami.
342|ryc. 15-29|3|P4|BR|c|Śluz Brunnera uzupełnia śluz komórek kubkowych w zwilżaniu i ochronie wyściółki.
342|ramka: Crohn|1|P4|CR|c|Choroba Leśniowskiego-Crohna to przewlekła choroba zapalna jelit.
342|ramka: Crohn|1|P4|CR|c|Najczęściej dotyczy jelita krętego lub okrężnicy.
342|ramka: Crohn|2|P4|CR|c|Zmiany mogą wystąpić w każdym odcinku przewodu pokarmowego (przypis tłumacza).
342|ramka: Crohn|1|P4|CR|c|Przyczyną jest słabo poznane współdziałanie czynników genetycznych, środowiskowych i immunologicznych.
342|ramka: Crohn|1|P4|CR|c|Występuje nadmierna aktywność limfocytów i zapalenie.
342|ramka: Crohn|1|P4|CR|c|Zapalenie może obejmować jedną lub wszystkie warstwy ściany.
342|ramka: Crohn|1|P4|CR|c|Skutki to ból, miejscowe krwawienia, zaburzenia wchłaniania i biegunka.
342|tekst|2|P1|KO|g|Jelito grube wchłania wodę i elektrolity.
342|tekst|3|P0|P|g|Jelito grube formuje kał z niestrawionego pokarmu.
342|tekst|3|P1|P|g|Jelito grube to kątnica z zastawką i wyrostkiem, okrężnica i odbytnica.
342|tekst|3|P1|P|g|Okrężnica ma część wstępującą, poprzeczną, zstępującą i esowatą.
342|tekst|3|P0|P|g|W odbytnicy kał jest magazynowany przed wydaleniem.
342|tekst|1|P3|SL|g|Błona śluzowa jelita grubego nie ma kosmków.
342|tekst|1|P4|SL|g|Większych fałdów nie ma, z wyjątkiem odbytnicy.
342|tekst|2|P4|SL|g|Jelito grube jest krótsze niż jedna trzecia jelita cienkiego.
342|tekst|3|P3|P|g|Jelito grube ma większą średnicę, 6–7 cm.
342|tekst|1|P3|TA|g|Ściana ma szeregowo ułożone workowate wypuklenia okrężnicy (haustra).
342|tekst|3|P4|P|g|Nazwa haustra pochodzi od łacińskiego słowa oznaczającego kubełek.
342|tekst|1|P3|SL|g|Na całej długości śluzówkę gęsto wypełniają cewkowate gruczoły jelitowe.
342|tekst|1|P4|GR|g|Gruczoły i powierzchnię wyściełają komórki kubkowe, absorpcyjne i nieliczne enteroendokrynowe.
342|tekst|1|P4|KO|g|Komórki absorpcyjne to walcowate kolonocyty.
342|tekst|2|P4|KO|g|Kolonocyty mają nieregularne mikrokosmki.
342|tekst|1|P4|KO|g|Rozszerzone przestrzenie międzykomórkowe wskazują na aktywne wchłanianie płynów.
342|tekst|2|P2|GR|g|Komórki kubkowe produkują śluz zwilżający powierzchnię.
342|tekst|1|P4|GR|g|Komórek kubkowych przybywa wzdłuż okrężnicy i w odbytnicy.
343|tekst|1|P4|GR|g|Komórki macierzyste leżą w dolnej jednej trzeciej każdego gruczołu.
343|ryc. 15-30|3|P4|AU|c|Błonę surowiczą stanowi cienka tkanka łączna pokryta mezotelium: komórkami sześciennymi lub płaskimi.
343|ryc. 15-30|3|P4|AU|c|W splocie Auerbacha widać blado wybarwione neurony i inne komórki.
343|ryc. 15-30|3|P4|P|c|Zdjęcia przekrojów barwiono metodami PT i HE.
343|tekst|1|P3|WY|g|Blaszka właściwa jelita grubego jest bogata w komórki limfatyczne i grudki chłonne.
343|tekst|1|P4|WY|g|Grudki często sięgają błony podśluzowej.
343|tekst|1|P3|WY|g|Obfitość tkanki MALT wiąże się z dużą liczbą bakterii w świetle.
343|tekst|1|P4|WY|g|Wyrostek robaczkowy wchłania minimalnie.
343|tekst|2|P2|WY|g|Wyrostek jest istotnym składnikiem tkanki MALT.
343|tekst|1|P3|TA|g|Mięśniówka okrężnicy ma warstwę okrężną i podłużną, ale podłużna różni się od tej w jelicie cienkim.
343|tekst|1|P3|TA|g|Włókna warstwy zewnętrznej zebrane są w trzy oddzielne pasma: taśmy okrężnicy.
343|tekst|2|P4|WA|g|Wewnątrzotrzewnową część jelita grubego pokrywa błona surowicza.
343|tekst|1|P4|WA|g|Na surowiczej są małe uszypułowane przyczepki tłuszczowe (przyczepki sieciowe).
343|ramka: rak|1|P4|RA|g|Rak jelita grubego jest gruczolakorakiem.
343|ramka: rak|1|P3|RA|g|Początkowo rozwija się z łagodnych polipów gruczolakowatych nabłonka śluzówki.
343|ramka: rak|1|P4|RA|g|Polipy zwykle występują w odbytnicy, okrężnicy esowatej i dalszej części zstępującej.
343|ramka: rak|2|P2|RA|g|Polipy częściej mają osoby na diecie ubogiej w błonnik.
343|ramka: rak|1|P4|RA|g|Mało błonnika zmniejsza objętość kału i wydłuża kontakt śluzówki z toksynami.
343|ramka: rak|2|P3|RA|g|Badania przesiewowe: sigmoidoskopia lub kolonoskopia potwierdzają polipy.
343|ramka: rak|2|P3|RA|g|Stosuje się też test na krew utajoną w kale.
343|ramka: rak|2|P4|RA|g|Krew utajona może pochodzić z krwawienia, gdy gruczolakorak nacieka w głąb śluzówki.
344|ryc. 15-31|3|P2|P|g|Zastawka krętniczo-kątnicza leży między końcem jelita krętego a kątnicą.
344|ryc. 15-31|3|P2|P|g|Kątnica to początkowe, workowate poszerzenie jelita grubego.
344|ryc. 15-31|3|P2|WY|g|Wyrostek robaczkowy to cienkie przedłużenie kątnicy.
344|ryc. 15-31|3|P4|SL|g|Śluzówka jelita grubego ma tylko płytkie fałdy.
344|ryc. 15-31|3|P4|TA|g|Trzy taśmy kształtują wypuklenia okrężnicy.
344|ryc. 15-31|3|P4|WA|g|Błona surowicza jelita grubego przechodzi ciągle w surowiczą krezki.
344|ryc. 15-31|3|P4|P|g|Etykiety ryciny: zgięcia okrężnicy, krezki poprzecznicy i esicy, tętnice krezkowe.
344|ryc. 15-31|3|P4|P|o|Etykiety ryciny: zastawka odbytu i mięsień dźwigacz odbytu.
344|ryc. 15-31|3|P2|P|o|Kanał odbytu leży na dalszym końcu odbytnicy.
344|ryc. 15-31|2|P4|SU|o|Śluzówka i podśluzówka kanału odbytu są mocno unaczynione i mają zatoki żylne.
344|ryc. 15-31|3|P4|SU|o|Między słupami odbytu leżą żylne zatoki odbytu.
344|ryc. 15-31|3|P4|P|o|Słupy odbytu nazywa się też słupami Morgagniego.
344|ryc. 15-31|3|P2|P|o|Kał z odbytnicy wydalany jest dzięki skurczowi mięśni.
344|ryc. 15-31|1|P3|ZW|o|Zwieracz wewnętrzny odbytu to przedłużenie okrężnej warstwy błony mięśniowej.
344|ryc. 15-31|1|P3|ZW|o|Zwieracz zewnętrzny tworzą mięśnie poprzecznie prążkowane, zależne od woli.
345|ryc. 15-32|3|P2|P|g|Ściana jelita grubego ma cztery typowe warstwy.
345|ryc. 15-32|3|P3|WA|g|Błona podśluzowa jelita grubego jest dobrze unaczyniona.
345|ryc. 15-32|3|P4|TA|g|Taśmy okrężnicy są rozmieszczone równomiernie.
345|ryc. 15-32|3|P4|SL|g|Gruczoły jelitowe sięgają aż do blaszki mięśniowej śluzówki.
345|ramka: żylaki|1|P3|SU|o|Żylaki odbytu to bolesne nadmierne wypełnienie naczyń śluzówki lub podśluzówki kanału odbytu.
345|ramka: żylaki|1|P3|SU|o|Zwykła przyczyna: dieta uboga w błonnik.
345|ramka: żylaki|1|P3|SU|o|Przyczyną bywają zaparcia.
345|ramka: żylaki|1|P4|SU|o|Przyczyną bywa długotrwałe siedzenie.
345|ramka: żylaki|1|P4|SU|o|Przyczyną bywa zwiększony wysiłek przy defekacji.
345|ramka: żylaki|2|P4|SU|o|Czynniki te zwiększają ciśnienie w naczyniach.
345|ramka: żylaki|2|P4|SU|o|Żylaki bywają przyczyną miejscowego krwawienia (przypis tłumacza).
345|tekst|3|P4|P|o|Kanał odbytu ma 3–4 cm długości.
345|tekst|1|P3|OD|o|W połączeniu odbytniczo-odbytowym nabłonek jednowarstwowy walcowaty zastępuje wielowarstwowy płaski.
345|tekst|1|P4|SU|o|Błona śluzowa i podśluzowa kanału tworzą kilka podłużnych fałdów: słupy odbytu.
345|tekst|1|P4|SU|o|Blaszka właściwa i podśluzówka słupów zawierają zatoki splotu żylnego odbytu.
345|tekst|2|P3|ZW|o|Blisko odbytu warstwa okrężna mięśni odbytnicy tworzy zwieracz wewnętrzny.
345|tekst|1|P3|ZW|o|Defekacja wynika z działania zależnych od woli mięśni szkieletowych zwieracza zewnętrznego.
345|ramka: uchyłki|1|P4|UC|g|Uchyłkowatość: uwypuklenie lub przepuklina błony jelita grubego między taśmami.
345|ramka: uchyłki|1|P4|UC|g|Może wynikać z wad budowy ściany jelita grubego.
345|ramka: uchyłki|1|P4|UC|g|Może wynikać z wysokiego ciśnienia w świetle.
345|ramka: uchyłki|1|P4|UC|g|Może wynikać z przewlekłych zaparć.
345|ramka: uchyłki|1|P4|UC|g|Kał unieruchomiony w uchyłku może wywołać miejscowe zapalenie: zapalenie uchyłków.
346|ryc. 15-33|3|P4|P|g|Na przekroju poprzecznym okrężnicy widać przecięte taśmy, podśluzówkę i gruczoły przecięte w różnych kierunkach.
346|ryc. 15-33|3|P4|GR|g|Gruczoły tworzy jednowarstwowy walcowaty nabłonek ułożony wokół światła, otoczony blaszką właściwą.
346|ryc. 15-33|3|P4|WY|g|W blaszce właściwej wokół gruczołów jest wiele wolnych limfocytów.
346|ryc. 15-33|3|P4|WY|g|Limfocyty widać też w obrębie nabłonka okrężnicy.
346|ryc. 15-33|2|P4|GR|g|Dwa główne rodzaje komórek gruczołu: kubkowe i walcowate wyspecjalizowane w absorpcji wody.
346|ryc. 15-33|3|P4|P|g|Barwienie PAS uwidacznia śluz w świetle gruczołu.
346|ryc. 15-33|3|P4|KO|g|Kolonocyty mają na szczycie krótkie mikrokosmki.
346|ryc. 15-33|3|P4|KO|g|W rozszerzonych przestrzeniach przeplatają się palczaste wypustki błon, co świadczy o aktywnym transporcie wody.
346|ryc. 15-33|3|P4|KO|g|Wchłanianie wody jest bierne.
346|ryc. 15-33|3|P4|KO|g|Woda idzie za sodem aktywnie transportowanym z powierzchni boczno-podstawnej komórek.
346|ryc. 15-34|3|P4|OD|o|Na granicy odbytnicy i kanału odbytu zmiana nabłonka jest nagła.
346|ryc. 15-34|3|P4|P|o|Blaszka właściwa w tym miejscu ma dużo wolnych limfocytów.
347|tab. 15-2|2|P3|I|x|Przełyk: nabłonek nierogowaciejący, gruczoły wpustowe na końcu dolnym, gruczoły przełykowe głównie śluzowe w podśluzówce.
347|tab. 15-2|2|P3|I|x|Przełyk: mięśnie prążkowane u góry, gładkie na dole, mieszane w środku; przydanka, na końcu dolnym surowicza.
347|tab. 15-2|2|P3|I|x|Żołądek: dołki, komórki okładzinowe i główne w dnie i trzonie, trzy mało wyraźne warstwy mięśni, surowicza.
347|tab. 15-2|1|P4|BR|c|Gruczoły dwunastnicze są całkowicie śluzowe.
347|tab. 15-2|2|P4|TB|c|W podśluzówce jelita krętego możliwe są kępki Peyera.
347|tab. 15-2|2|P4|TB|c|Mięśniówka jelita cienkiego nie ma cech różnicujących odcinki.
347|tab. 15-2|1|P4|AU|c|Jelito cienkie pokrywa głównie błona surowicza.
347|tab. 15-2|2|P4|WA|g|Podśluzówka jelita grubego nie ma cech różnicujących.
347|tab. 15-2|1|P4|OD|g|Jelito grube pokrywa głównie surowicza, a na wysokości odbytnicy przydanka.
347|tab. 15-2|1|P3|ZW|o|Zwieracz wewnętrzny tworzy pogrubiała wewnętrzna warstwa okrężna.
347|tab. 15-2|1|P4|OD|o|Kanał odbytu pokrywa na zewnątrz przydanka.
348|podsumowanie|2|P3|I|x|Jama ustna, brodawki języka, zęby i ozębna (streszczenie części o jamie ustnej).
348|podsumowanie|2|P3|I|x|Cztery warstwy przewodu, przełyk i żołądek z komórkami gruczołów (streszczenie).
348|podsumowanie|3|P1|P|c|Wszystkie odcinki jelita cienkiego mają miliony kosmków wystających do światła.
348|podsumowanie|2|P4|FA|c|Krypty jelitowe to proste gruczoły cewkowe między kosmkami.
348|podsumowanie|1|P4|MA|c|Z komórek macierzystych powstają głównie komórki kubkowe i enterocyty, a także komórki Panetha.
348|podsumowanie|1|P4|PA|c|Komórki Panetha produkują defensyny i leżą na dnie gruczołów.
348|podsumowanie|2|P4|CB|c|Po transcytozie przez enterocyt cukry i aminokwasy trafiają do płynu pozakomórkowego, potem do naczyń włosowatych.
348|podsumowanie|1|P4|KN|c|Ruchem kosmków i przepływem limfy steruje autonomiczny splot Meissnera.
348|podsumowanie|1|P3|AU|c|Silnymi ruchami perystaltycznymi steruje autonomiczny splot Auerbacha.
349|podsumowanie|3|P1|P|g|Jelito grube ma trzy główne części: kątnicę, okrężnicę i odbytnicę.
349|podsumowanie|2|P4|SL|g|Gruczołów jelitowych jelita grubego są miliony; są krótkie, proste i cewkowe.
349|podsumowanie|1|P4|TA|g|Taśmy okrężnicy wytwarzają falę perystaltyczną przesuwającą kał do odbytnicy.
349|podsumowanie|1|P4|OD|o|Nabłonek odbytnicy przechodzi nagle w nabłonek wielowarstwowy płaski skóry odbytu.
349|podsumowanie|2|P3|ZW|o|W dalszej części kanału defekację kontrolują prążkowane mięśnie zwieracza zewnętrznego.
335|ramka: celiakia|1|P4|CR|c|Celiakia to przewlekłe zaburzenie błony śluzowej jelita cienkiego.
335|ramka: celiakia|1|P4|CR|c|Uszkodzenie lub zniszczenie kosmków prowadzi w celiakii do zespołu złego wchłaniania.
335|ramka: celiakia|1|P3|CR|c|Przyczyną celiakii jest reakcja immunologiczna przeciw glutenowi lub innym białkom pszenicy.
335|ramka: celiakia|2|P4|CR|c|Reakcję w celiakii wywołują też białka innych zbóż.
335|ramka: celiakia|1|P4|CR|c|Stan zapalny w celiakii uszkadza enterocyty i zmniejsza wchłanianie.
"""
FAKTY = []
for i, w in enumerate([x for x in F.strip().split('\n') if x.strip()], 1):
    s, g, wg, poz, k, n, f = w.split('|', 6)
    FAKTY.append(dict(id=f'CD-{i:03d}', str=s, fakt=f, gdzie=g, waga=int(wg), poziom=poz, karta=KARTY[k], narzad={'c': 'jelito cienkie', 'g': 'jelito grube', 'o': 'kanał odbytu', 'x': 'inny narząd'}[n]))

# korekty po granica.md v2: poziomy i temat
def _poz(pocz, poziom):
    h=[f for f in FAKTY if f['fakt'].startswith(pocz)]
    assert h, pocz
    for f in h: f['poziom']=poziom
for pocz in ['Śluz ten zobojętnia', 'Śluz ten ochrania', 'Cukry proste i aminokwasy wchłaniane', 'Disacharydazy rozkładają dwucukry',
             'Rozkład lipidów daje', 'Polipy częściej mają', 'Komórki kubkowe są rozproszone']:
    _poz(pocz, 'P2')
# fakty P0-P2 nie sa tematem zadnej karty (najwyzej pol zdania wstepu); wyjatek: temat pytania testowego z konca rozdzialu
_TEST = ['Kosmki pokrywa nabłonek jednowarstwowy', 'Jelito grube wchłania wodę']
for f in FAKTY:
    if f['narzad'] != 'inny narząd' and f['poziom'] in ('P0','P1','P2') and not any(f['fakt'].startswith(t) for t in _TEST):
        f['karta']='pominięte'
# calosc tematu: budowa surowicowki jelita cienkiego (powtorka karty o surowicowce z czesci A)
for pocz in ['Cienką błonę surowiczą jelita cienkiego', 'Ten nabłonek jest kontynuacją', 'Błonę surowiczą stanowi cienka']:
    h=[f for f in FAKTY if f['fakt'].startswith(pocz)]; assert h, pocz
    for f in h: f['karta']='pominięte'

# karty rozdzielone pod nowe miejsca: przypisanie po numerach faktow
_PRZYPISZ = {
 'k-jc-mikrokosmki': [52,54,55,56,58,59,60,61], 'k-jc-cukry-bialka': [51,63,64,68], 'k-jc-tluszcze': [70,74,75,76,121],
 'k-jc-chylomikrony': [77,78,113,114,115,116,118], 'k-jc-dwie-drogi': [119,120,283], 'k-jc-blaszka': [134,135,136,137,138,139,140,284],
 'k-d-malt': [200,201,202,256,257], 'k-d-kolonocyt-enterocyt': [192,260], 'k-d-uchylki': [249,250,251,252,253],
 'k-d-zwieracz-wew': [230,231,247,248,275,290],
}
for _k, _ns in _PRZYPISZ.items():
    for _n in _ns:
        f = FAKTY[_n-1]; assert f['id'] == f'CD-{_n:03d}' and f['karta'] not in ('pominięte','inna część'), (_n, f['karta'])
        f['karta'] = _k

for _pocz, _k in [('Rąbek i komórki kubkowe barwi się', 'k-jc-enterocyt'), ('Komórki enteroendokrynowe trudno rozpoznać', 'k-jc-enterocyt'),
                  ('Jelito grube ma większą średnicę', 'k-d-sluzowka')]:
    h=[f for f in FAKTY if f['fakt'].startswith(_pocz)]; assert len(h)==1, _pocz
    h[0]['karta']=_k

# tematy opracowane w innych czesciach (bez powtorek): sploty (A), dalsze losy hormonu (B)
for f in FAKTY:
    if f['karta'] == 'k-jc-auerbach':
        f['karta'] = 'k-d-tab-cienkie' if f['fakt'].startswith('Jelito cienkie pokrywa głównie') else 'inna część'
for _pocz in ['Peptydy dyfundują płynem', 'Droga parakrynna', 'Hormony różnych komórek wspólnie']:
    h=[f for f in FAKTY if f['fakt'].startswith(_pocz)]; assert len(h)==1, _pocz
    h[0]['karta']='inna część'

# zwieracze w karcie o kanale odbytu
for f in FAKTY:
    if f['karta'] == 'k-d-zwieracz-wew': f['karta'] = 'k-d-slupy'
