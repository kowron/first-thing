#!/usr/bin/env python3
# KARTY3-EF: treść kart ślinianek (E) i trzustki (F), tylko z Junqueiry rozdz. 15 i 16.
# Zmienia kopie narzedzia/karty_{E,F}.przed_karty3.json -> tresc2/karty_{E,F}.json
# Uruchom: python3 -I karty3_EF_karty.py
import json, os, sys
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from karty3_EF_dopiski import D as DOPISKI, KR as KR_NOWE

N = os.path.dirname(os.path.abspath(__file__))
TR = os.path.join(N, '..', 'tresc2')

def P(*akapity):
    return '\n\n'.join('## ' + h + '\n' + t for h, t in akapity)

K = {}
def k(id, **pola):
    K[id] = pola

# =====================================================================  ŚLINIANKI
k('k-16-glowne-gruczoly-slinowe',
  t='Ślina w liczbach i nabłonek przy ujściu',
  la='glandulae salivariae majores; epithelium stratificatum squamosum noncornificatum',
  en='Major salivary glands: share of saliva and duct openings',
  kr='Ślinianki oddają razem ok. 0,75–1,5 litra śliny na dobę. Trzy duże pary dostarczają ok. 90% tej objętości, gruczoły drobne ok. 10%. Tuż przed ujściem główny przewód wyściela nabłonek wielowarstwowy płaski nierogowaciejący.',
  wi=P(
   ('Ile tego jest', 'Płyniesz końcowym odcinkiem przewodu dużej ślinianki, niedaleko jamy ustnej. Przez dobę wszystkie ślinianki, duże i drobne razem, produkują od trzech czwartych litra do półtora litra śliny.'),
   ('Kto ile daje', 'Lwia część pochodzi z trzech par dużych: przyusznych, podżuchwowych i podjęzykowych, które łącznie odpowiadają za mniej więcej 90% płynu. Drobne gruczoły rozsiane w śluzówce dokładają około jednej dziesiątej. Wśród dużych wyróżniają się podżuchwowe, bo one same dają aż dwie trzecie całej śliny.'),
   ('Nabłonek po drodze', 'Wyściółka zmienia się z każdym piętrem. Wstawka tuż za pęcherzykiem ma niskie kostki, przewód prążkowany jedną warstwę walców, a przewody między płacikami mieszankę różnych typów. Na samym końcu, przed wylotem do ust, przewód główny każdej z dużych ślinianek ma wiele warstw komórek, z płaskimi na wierzchu i bez warstwy rogowej.'),
   ('Szczegóły na kolokwium', 'Nie odwracaj proporcji: duże 90%, drobne 10%. Liczba 0,75–1,5 l to suma na dobę z dużych i drobnych razem. Dwie trzecie dotyczy tylko podżuchwowych. Nabłonek ostatniego odcinka jest wielowarstwowy płaski nierogowaciejący, a nie rogowaciejący i nie jednowarstwowy.')),
  punkty=['0,75–1,5 l śliny na dobę', 'trzy duże pary: ok. 90%', 'gruczoły drobne: ok. 10%', 'podżuchwowe: dwie trzecie całej śliny', 'przed ujściem: wielowarstwowy płaski nierogowaciejący'],
  tab=[['Odcinek drogi', 'Nabłonek'], ['wstawka', 'niski sześcienny'], ['przewód prążkowany', 'jednowarstwowy walcowaty'], ['przewód międzypłacikowy', 'różne typy bez wzoru'], ['tuż przed ujściem', 'wielowarstwowy płaski bez rogowacenia']],
  klin=None, str='351–354, 371')

k('k-16-slina-czynnosc',
  t='Ślina: pH 6,5–6,9, lipaza i laktoferyna',
  la='saliva; lipasis; lactoferrinum', en='Saliva: pH, lipase and lactoferrin',
  kr='Obok znanej amylazy i lizozymu ślina niesie lipazę, która rozpoczyna trawienie lipidów, oraz laktoferynę, nieswoisty składnik odporności. Prawidłowe pH wynosi 6,5–6,9 i dzięki temu ślina działa jak bufor.',
  wi=P(
   ('Coś ponad szkołę', 'Wiesz, że ślina zwilża kęs, tnie skrobię amylazą i niszczy bakterie lizozymem. Do tego zestawu trzeba dorzucić trzy rzeczy, które łatwo przeoczyć: enzym od tłuszczów, drugie białko obronne i konkretną liczbę opisującą odczyn.'),
   ('Dwa enzymy trawienne', 'Trawienie w ustach ma dwóch wykonawców. Amylaza bierze się za węglowodany, a lipaza za lipidy. Oba procesy tylko się tu zaczynają, na długo przed tym, zanim pokarm dotrze do jelita.'),
   ('Obrona bez celowania', 'Lizozym i laktoferyna to czynniki nieswoiste: działają szeroko i nie potrzebują rozpoznawać konkretnego gatunku bakterii. Celowaną obronę dają przeciwciała IgA, o których mówi karta przy pęcherzykach.'),
   ('Odczyn i bufor', 'Zdrowa ślina ma pH w wąskim przedziale od 6,5 do 6,9, czyli nieco poniżej obojętnego. Dzięki temu może pełnić funkcję bufora (tłumić wahania odczynu w jamie ustnej).'),
   ('Szczegóły na kolokwium', 'W ustach rusza trawienie węglowodanów i lipidów, nie jednego z nich. Zakres 6,5–6,9 dotyczy śliny, a sok trzustkowy jest zasadowy. Laktoferynę i lizozym zalicza się do obrony nieswoistej, natomiast IgA do swoistej, przeciw określonym patogenom.')),
  punkty=['pH śliny: 6,5–6,9', 'ślina pełni rolę buforu', 'lipaza: początek trawienia lipidów', 'laktoferyna i lizozym: obrona nieswoista'],
  tab=[['Składnik śliny', 'Co robi'], ['amylaza', 'zaczyna trawić węglowodany'], ['lipaza', 'zaczyna trawić lipidy'], ['lizozym', 'nieswoisty, rozkłada ściany bakterii'], ['laktoferyna', 'nieswoisty składnik odporności']],
  klin=None, str='351, 354')

k('k-16-przewody-slinianek',
  t='Przewody międzypłacikowe: nabłonek bez wzoru',
  la='ductus interlobulares; ductus excretorii', en='Interlobular and excretory ducts',
  kr='Przewody z płacików wpadają do międzypłacikowych, coraz szerszych i o grubszej ścianie łącznotkankowej. Nabłonek jest tu nietypowy: jedno- i wielowarstwowy (sześcienny lub walcowaty) oraz wielorzędowy, bez regularnego układu.',
  wi=P(
   ('Coraz szerzej', 'Drobne drogi z poszczególnych płacików zlewają się w przewody biegnące między płacikami. Im bliżej wylotu, tym większa średnica i tym grubszy płaszcz tkanki łącznej wokół ściany.'),
   ('Wyściółka bez reguły', 'Tu nabłonek nie trzyma się jednego planu. Spotkasz jednowarstwowy sześcienny albo walcowaty, wielowarstwowy sześcienny albo walcowaty i wielorzędowy (jądra na różnej wysokości), przemieszane bez porządku. Być może stoją za tym różne zadania komórek w ścianie.'),
   ('Mieszkańcy ściany', 'Jedne komórki czynnie odbierają jony, inne dokładają mucyny i pozostałe białka. Są też komórki enteroendokrynne (pojedyncze dokrewne w nabłonku) oraz leżące przy podstawie komórki macierzyste, czyli zapas na nowe komórki. Cały ten zestaw spotyka się w mocno rozgałęzionych przewodach o niewielkiej średnicy.'),
   ('Szczegóły na kolokwium', 'Kolejność od pęcherzyka: wstawka, przewód prążkowany, międzypłacikowy, wewnątrzpłatowy, międzypłatowy i wreszcie końcowe przewody wydzielnicze. Uwaga na pary słów „płacikowy” i „płatowy”. Wielowarstwowe nabłonki należą do przewodów wyższych rzędów, nie do wstawek.')),
  punkty=['z płacików do przewodów międzypłacikowych', 'coraz szersze, więcej tkanki łącznej', 'nabłonki jedno-, wielowarstwowe i wielorzędowe bez wzoru', 'jony, mucyny, komórki enteroendokrynne i macierzyste', 'potem przewody płatowe i końcowe'],
  tab=[['Komórki w ścianie', 'Zadanie'], ['resorbujące', 'czynnie odbierają jony'], ['wydzielnicze', 'dodają mucyny i inne białka'], ['enteroendokrynne', 'dokrewne, pojedyncze'], ['podstawne macierzyste', 'zapas nowych komórek']],
  klin=None, str='353–354, 371')

k('k-16-przewody-prazkowane',
  t='Przewód prążkowany przerabia ślinę pierwotną',
  la='ductus striatus; saliva primaria', en='Striated duct and modification of primary saliva',
  kr='Przewód prążkowany, wyścielony jedną warstwą walcowatych komórek, zabiera ze śliny pierwotnej duże ilości Na+ i Cl−. Komórki przewodów dorzucają za to niektóre czynniki wzrostu i enzymy trawienne.',
  wi=P(
   ('Ślina pierwotna', 'Płyn, który właśnie opuścił części wydzielnicze, jest jeszcze surowym produktem, nazywanym śliną pierwotną. Zanim dotrze do ust, przewody go poprawiają. Przewód prążkowany ma ścianę z jednej warstwy walców i właśnie on wykonuje dużą część tej pracy.'),
   ('Co zabiera, co dodaje', 'Z wydzieliny ubywa dużo jonów, przede wszystkim sodu Na+ i chlorków Cl−. W przeciwnym kierunku, do światła, trafiają niektóre czynniki wzrostu oraz enzymy trawienne. Skład śliny u wylotu różni się więc od tego, który powstał w pęcherzykach i cewkach.'),
   ('Gdy przewody zostaną zniszczone', 'Jeśli proces zapalny w śliniance uszkodzi przewody prążkowane, gruczoł traci miejsce odzyskiwania sodu. Ucierpi więc przede wszystkim wchłanianie Na+ ze śliny pierwotnej, bo to właśnie ten odcinek go resorbuje.'),
   ('Szczegóły na kolokwium', 'Na+ i Cl− są resorbowane, a nie dodawane. Dodawane są czynniki wzrostu i enzymy trawienne. Nabłonek przewodu prążkowanego to jednowarstwowy walcowaty, a wstawki to niski sześcienny. Po tej przeróbce ślina staje się lekko hipotoniczna.')),
  punkty=['jedna warstwa walcowatych komórek', 'resorpcja dużych ilości Na+ i Cl−', 'dodawane czynniki wzrostu i enzymy', 'zniszczenie przewodów: gorsze wchłanianie Na+'],
  tab=[['Kierunek', 'Co się przemieszcza'], ['ze śliny do komórek', 'Na+ i Cl−'], ['z komórek do śliny', 'czynniki wzrostu, enzymy trawienne']],
  klin=None, str='351, 354, 371')

k('k-16-wstawka-slinianki',
  t='Wstawka: niska rurka za pęcherzykiem',
  la='ductus intercalatus', en='Intercalated duct',
  kr='Wstawka to krótki, wąski przewód o niskim nabłonku sześciennym, do którego oddają wydzielinę pęcherzyki surowicze i cewki śluzowe. Kilka wstawek łączy się w przewód prążkowany z wyższych, walcowatych komórek.',
  wi=P(
   ('Pierwszy odcinek dróg', 'Świeżo wytworzona ślina z pęcherzyków surowiczych i cewek śluzowych trafia najpierw do wstawki. To króciutka rurka z jedną warstwą niskich komórek w kształcie kostek. Na bliższe odcinki przewodów sięgają jeszcze kurczliwe wypustki komórek mioepitelialnych, więc coś pomaga popychać płyn także tutaj.'),
   ('Co dalej', 'Kilka takich rurek zlewa się i dopiero wtedy powstaje przewód prążkowany z wyższymi, walcowatymi komórkami. Od tego piętra zaczyna się mocne odbieranie sodu z płynu.'),
   ('Nie myl z trzustką', 'W trzustce początkowe komórki wstawki wsuwają się do środka pęcherzyka i noszą nazwę śródpęcherzykowych. Występują wyłącznie tam. W śliniance pęcherzyk nie ma więc w środku takich bladych jąder, a za wstawką leży odcinek prążkowany, którego trzustka nie posiada.'),
   ('Szczegóły na kolokwium', 'Wstawka ma nabłonek niski sześcienny, a przewód prążkowany walcowaty. Kolejność: najpierw wstawka, potem prążkowany, nigdy odwrotnie. Do wstawek uchodzą zarówno pęcherzyki, jak i cewki śluzowe. Prążki u podstawy komórek świadczą o przewodzie prążkowanym, nie o wstawce.')),
  punkty=['niski nabłonek sześcienny', 'odbiera wydzielinę z pęcherzyków i cewek', 'kilka wstawek tworzy przewód prążkowany', 'bez komórek śródpęcherzykowych (inaczej niż w trzustce)'],
  tab=[['Cecha', 'Wstawka', 'Przewód prążkowany'], ['komórki', 'niskie, sześcienne', 'wyższe, walcowate'], ['położenie', 'tuż za częścią wydzielniczą', 'po połączeniu kilku wstawek'], ['prążki u podstawy', 'brak', 'są']],
  klin=None, str='352–354, 356')

k('k-16-komorki-surowicze',
  t='Komórka surowicza: piramida z ziarnami u szczytu',
  la='serocytus; acinus serosus', en='Serous cell and serous acinus',
  kr='Komórka surowicza to spolaryzowana, zwykle piramidalna wytwórnia białek: okrągłe jądro, dobrze barwiąca się szorstka siateczka i ziarnistości pod szczytem. Kilka takich komórek tworzy kulisty pęcherzyk o bardzo małym świetle.',
  wi=P(
   ('Wygląd', 'Ma dwa wyraźne bieguny: szeroką podstawę i węższy wierzchołek zwrócony do środka grupy. Jądro jest okrągłe. Cytoplazmę wypełnia szorstka siateczka śródplazmatyczna (RER), która dobrze łapie barwnik, a tuż pod szczytem czekają ziarnistości wydzielnicze. W mikroskopie elektronowym te ziarna są drobne i gęste (nie przepuszczają elektronów).'),
   ('Jak tworzy pęcherzyk', 'Sąsiadki układają się w okrągłe skupisko, zwane pęcherzykiem albo acinusem. Światło w jego środku jest tak małe, że komórki prawie się stykają wierzchołkami. To właśnie stąd płyn z enzymami i innymi białkami rusza dalej do wstawki.'),
   ('Uszczelnienie przy świetle', 'Szczyty komórek spinają ze sobą dwa rodzaje połączeń: obwódki zamykające (uszczelniający pas) i obwódki zwierające (pas trzymający).'),
   ('Szczegóły na kolokwium', 'Surowicze tworzą zwykle pęcherzyki, a śluzowe cewki. Przy wierzchołkach wymienia się obwódki zamykające i zwierające. Jądro surowiczej jest okrągłe, a śluzowej spłaszczone przy podstawie. Światło pęcherzyka surowiczego jest bardzo małe.')),
  punkty=['spolaryzowana, piramidalna, białkowa', 'okrągłe jądro, wyraźna RER', 'ziarnistości przy wierzchołku, w EM drobne i gęste', 'obwódki zamykające i zwierające', 'pęcherzyk (acinus) z maleńkim światłem'],
  tab=None, klin=None, str='351–354, 371')

k('k-16-slinianka-przyuszna',
  t='Przyusznica: wyłącznie pęcherzyki surowicze',
  la='glandula parotidea; canaliculi intercellulares', en='Parotid gland and intercellular secretory canaliculi',
  kr='Przyusznica to rozgałęziony gruczoł złożony wyłącznie z pęcherzyków surowiczych, dlatego daje ślinę wodnistą. Jej komórki obficie wydzielają α-amylazę oraz bogate w prolinę białka o działaniu przeciwdrobnoustrojowym.',
  wi=P(
   ('Czysto surowicza', 'Cały wydzielniczy miąższ tego gruczołu to pęcherzyki surowicze. Nie ma w nim ani jednej cewki śluzowej, a rozgałęziony system przewodów zbiera z nich rzadki, wodnisty płyn.'),
   ('Co produkuje', 'Komórki pęcherzyków obficie uwalniają α-amylazę, która zapoczątkowuje rozkład węglowodanów. Dokładają też białka bogate w prolinę, działające przeciwko drobnoustrojom. Zapas tych cząsteczek czeka w ziarnistościach przy szczycie komórek.'),
   ('Kanaliki między komórkami', 'Między sąsiednimi komórkami pęcherzyka biegną cienkie międzykomórkowe kanaliki wydzielnicze. To dodatkowe szczeliny, którymi produkt może opuścić komórkę nie tylko z samego czubka.'),
   ('Szczegóły na kolokwium', 'Przyuszna składa się „tylko” z pęcherzyków surowiczych, a nie „głównie”. Podżuchwowa ma głównie surowicze, a podjęzykowa głównie cewki śluzowe. Lizozym wymienia się w rozdziale przy komórkach podżuchwowej i podjęzykowej. Trzustka, choć podobna, ma wyspy i nie ma przewodów prążkowanych.')),
  punkty=['rozgałęziony gruczoł czysto surowiczy', 'ślina wodnista', 'α-amylaza i białka bogate w prolinę', 'międzykomórkowe kanaliki wydzielnicze'],
  tab=[['Ślinianka', 'Części wydzielnicze', 'Wydzielina'], ['przyuszna', 'wyłącznie pęcherzyki surowicze', 'surowicza, wodnista'], ['podżuchwowa', 'przeważają pęcherzyki surowicze', 'śluzowo-surowicza'], ['podjęzykowa', 'przeważają cewki śluzowe', 'śluzowo-surowicza']],
  klin=None, str='351–354, 356')

k('k-16-mioepitelialne',
  t='Komórki mioepitelialne: kurczliwy koszyk',
  la='myoepitheliocyti', en='Myoepithelial cells',
  kr='Małe, spłaszczone komórki z kilkoma kurczliwymi wypustkami obejmują pęcherzyki, cewki i początki przewodów. Leżą wewnątrz błony podstawnej, a ich skurcz pomaga przesuwać wydzielinę do przewodów i przez nie.',
  wi=P(
   ('Trzeci typ komórki', 'W części wydzielniczej ślinianki obok komórek surowiczych i śluzowych jest trzeci rodzaj: mioepitelialne. Są małe i spłaszczone, a zamiast magazynować wydzielinę wysyłają kilka długich, kurczliwych wypustek.'),
   ('Gdzie dokładnie', 'Mieszczą się po wewnętrznej stronie błony podstawnej, czyli między nią a komórkami, które otaczają. Ich wypustki oplatają pęcherzyki, cewki śluzowe, a także bliższe odcinki dróg odprowadzających. Wokół pęcherzyka surowiczego tworzą coś w rodzaju luźnego koszyka.'),
   ('Po co kurczliwość', 'Ściskając jednostkę, pomagają wypchnąć produkt do przewodu, a potem dalej w jego świetle.'),
   ('Szczegóły na kolokwium', 'Położenie: wewnątrz błony podstawnej, nie na zewnątrz niej. Otaczają i jednostki wydzielnicze, i początkowe odcinki przewodów. Ich znaczenie to transport wydzieliny, nie jej wytwarzanie. Pęcherzyki trzustki ich nie mają, co odróżnia je od pęcherzyków ślinianek.')),
  punkty=['małe, spłaszczone, z wypustkami', 'wewnątrz błony podstawnej', 'pęcherzyki, cewki, początki przewodów', 'skurcz przesuwa wydzielinę', 'brak ich w pęcherzykach trzustki'],
  tab=[['Narząd', 'Mioepitelium wokół pęcherzyków'], ['ślinianki', 'jest'], ['trzustka', 'brak']],
  klin=None, str='352–353, 356')

k('k-16-iga-slina',
  t='IgA w ślinie: dwie fabryki, jeden kompleks',
  la='immunoglobulinum A; componens secretorius', en='Secretory IgA in saliva',
  kr='Plazmocyty przy drobnych przewodach wewnątrzpłacikowych wypuszczają IgA. Nabłonek pęcherzyków surowiczych i przewodów dodaje komponentę sekrecyjną i przenosi kompleks do śliny, gdzie broni przed określonymi patogenami.',
  wi=P(
   ('Dwóch wspólników', 'Przeciwciało i towarzyszące mu białko powstają w dwóch różnych miejscach. IgA wytwarzają komórki plazmatyczne w tkance łącznej otaczającej małe przewody w płaciku. Komponentę sekrecyjną (białko dołączane do przeciwciała) produkuje nabłonek.'),
   ('Droga do śliny', 'Plazmocyt uwalnia IgA do tkanki łącznej. Tam, przy komórkach nabłonka, przeciwciało łączy się z komponentą. Powstały kompleks zostaje przeniesiony w poprzek komórki (transcytoza) i wypuszczony do światła.'),
   ('Celowana obrona', 'W ustach taki kompleks chroni przed określonymi drobnoustrojami. To inna logika niż u lizozymu czy laktoferyny, które działają nieswoiście. Plazmocyty uwalniające IgA siedzą również w drobnych gruczołach ślinowych.'),
   ('Szczegóły na kolokwium', 'Komponentę sekrecyjną tworzą komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych, a nie plazmocyty. Plazmocyty leżą w tkance łącznej, nie w nabłonku. Mowa o IgA, nie o innych klasach przeciwciał. Chronione są przed nią określone patogeny, a nie wszystkie drobnoustroje.')),
  punkty=['IgA: plazmocyty tkanki łącznej', 'komponenta: nabłonek pęcherzyków i przewodów', 'kompleks przenoszony do śliny', 'obrona swoista przed wybranymi patogenami'],
  tab=[['Element', 'Kto go tworzy'], ['IgA', 'plazmocyty tkanki łącznej'], ['komponenta sekrecyjna', 'komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych']],
  klin=None, str='354–355')

k('k-16-unerwienie-slinianek',
  t='Przywspółczulny: dużo płynu, mało związków organicznych',
  la='innervatio glandularum salivariarum', en='Autonomic control of salivary secretion',
  kr='Płyn do śliny dostarczają włośniczki wokół jednostek wydzielniczych. Pobudzenie przywspółczulne daje ślinę obfitą i wodnistą, o stosunkowo małej zawartości składników organicznych, a współczulne to wydzielanie hamuje.',
  wi=P(
   ('Skąd płyn', 'Sama komórka wydzielnicza nie zrobi śliny z niczego. Potrzebną wodę przynoszą naczynia włosowate otaczające pęcherzyki i cewki. Stoisz w gęstej sieci tych naczyń i włókien nerwowych, która oplata płaciki.'),
   ('Kto puszcza strumień', 'Wydzielanie pobudza układ autonomiczny. Zapach albo smak jedzenia uruchamia zwykle jego część przywspółczulną i wtedy płynie dużo rzadkiej śliny. Rośnie przede wszystkim objętość, a udział związków organicznych (białek, także mucyn) jest w niej niski.'),
   ('Hamulec', 'Druga część układu, współczulna, takie obfite wydzielanie powstrzymuje. Dlatego w lęku lub niepokoju usta stają się suche.'),
   ('Szczegóły na kolokwium', 'Po stymulacji przywspółczulnej nasila się objętość wydzieliny, nie zawartość śluzu ani innych składników organicznych. Ślina jest wtedy wodnista, a nie gęsta. Współczulna działa przeciwnie, hamując. Płyn dostarczają włośniczki przy częściach wydzielniczych.')),
  punkty=['włośniczki dostarczają płyn', 'przywspółczulny: ślina obfita, wodnista', 'mało składników organicznych', 'współczulny hamuje: suchość w lęku'],
  tab=[['Układ', 'Wpływ na ślinę'], ['przywspółczulny', 'duża objętość, mało składników organicznych'], ['współczulny', 'hamuje obfite wydzielanie']],
  klin=None, str='354')

k('k-16-komorka-prazkowana',
  t='Komórka prążkowana: labirynt fałdów błony',
  la='cellula ductus striati; plicae basolaterales', en='Striated duct cell: basolateral infoldings',
  kr='Walcowata, wyższa niż we wstawce komórka transportująca jony ma wiele fałdów błony podstawno-bocznej, najsilniejszych u podstawy i zazębionych z sąsiadkami. Duża powierzchnia z transporterami przyspiesza odzyskiwanie elektrolitów.',
  wi=P(
   ('Wyższa niż sąsiedzi', 'Ściana przewodu prążkowanego składa się z walców wyraźnie wyższych niż kostki wstawki. To typowe komórki transportujące jony, czyli wyspecjalizowane w odzyskiwaniu elektrolitów z płynącej obok wydzieliny.'),
   ('Fałdy', 'Błona na dole i po bokach komórki jest głęboko pofałdowana, a najsilniej w części podstawnej. Fałdy jednej komórki wchodzą między fałdy sąsiadki, co widać w mikroskopie skaningowym po usunięciu błony podstawnej. Przy maleńkim świetle szczytowe końce również trzymają się splecionymi wypustkami błon.'),
   ('Po co tyle błony', 'W tych fałdach siedzą przenośniki jonów. Ogromna powierzchnia pozwala jonom szybko przemieszczać się przez komórkę, czyli ułatwia ich transcytozę (przenoszenie w poprzek).'),
   ('Szczegóły na kolokwium', 'Fałdy należą do domeny podstawno-bocznej, a nie szczytowej. Są najlepiej rozwinięte u podstawy. Komórki prążkowane są bardziej walcowate niż komórki wstawki. Ich zadanie to resorpcja elektrolitów, a nie magazynowanie enzymów.')),
  punkty=['komórka walcowata, transportująca jony', 'fałdy błony podstawno-bocznej', 'najbogatsze przy podstawie', 'zazębiają się z sąsiednimi', 'duża powierzchnia: szybka transcytoza jonów'],
  tab=None, klin=None, str='352, 354, 356, 371')

k('k-16-mitochondria-prazkow',
  t='Skąd prążki i czemu ślina jest hipotoniczna',
  la='mitochondria cellulae striatae; saliva hypotonica', en='Basal striations and hypotonic saliva',
  kr='Delikatne prążki u podstawy komórek to szeregi mitochondriów w fałdach błony, biegnące promieniście ku jądrom. Gdy przewód odzyska sód, ślina płynąca dalej staje się lekko hipotoniczna.',
  wi=P(
   ('Obraz w mikroskopie świetlnym', 'U dołu walcowatych komórek biegną cienkie kreski skierowane promieniście w stronę jąder. Od nich wzięła się nazwa przewodu: prążkowany.'),
   ('Obraz dokładniejszy', 'Pojedyncza kreska to nie włókno ani szczelina, lecz rząd mitochondriów ustawionych jeden za drugim. Mieszczą się one w głębokich fałdach błony podstawno-bocznej, najliczniejszych właśnie w dolnej części komórki. Układ fałd, rząd mitochondriów, fałd powtarza się obok siebie wiele razy.'),
   ('Skutek dla śliny', 'Przewód odbiera z pierwotnej wydzieliny sód. Płyn, który płynie dalej ku ustom, jest przez to lekko hipotoniczny, czyli ma mniej rozpuszczonych cząstek niż płyny tkankowe. To, co opuściło pęcherzyk, nie jest więc tym samym, co trafia na język.'),
   ('Szczegóły na kolokwium', 'Prążki tworzą mitochondria ułożone w fałdach błony, leżące w dolnej części komórki. Ślina z przewodów prążkowanych jest lekko hipotoniczna, nie hipertoniczna i nie izotoniczna. W trzustce przewodów prążkowanych nie ma, więc prążków tam nie zobaczysz.')),
  punkty=['prążki to rzędy mitochondriów', 'w fałdach błony podstawno-bocznej', 'promieniście ku jądrom', 'ślina lekko hipotoniczna'],
  tab=[['Mikroskop', 'Co widać u podstawy'], ['świetlny', 'cienkie, promieniste prążki'], ['elektronowy', 'fałdy błony i szeregi mitochondriów']],
  klin=None, str='354, 356, 371')

k('k-16-suchosc-w-ustach',
  t='Za mało i za dużo śliny',
  la='xerostomia; ptyalismus', en='Xerostomia and hypersalivation',
  kr='Kserostomię, czyli suchość w ustach, powodują m.in. świnka, napromieniowanie ślinianek i leki przeciwhistaminowe. Odwrotny kłopot, ślinotok, towarzyszy nudnościom, zapaleniom jamy ustnej i wściekliźnie.',
  wi=P(
   ('Kserostomia', 'Gdy duże ślinianki produkują zbyt mało płynu, pojawia się suchość w ustach, nazywana kserostomią. Szukać przyczyny trzeba wśród czynników, które uderzają w same gruczoły albo w ich pracę.'),
   ('Trzy przyczyny', 'Pierwsza to zakażenie wirusem świnki. Druga to promieniowanie, które trafia w gruczoły. Trzecia to skutek uboczny niektórych leków, przykładowo przeciwhistaminowych (stosowanych przy alergii). Chwilową suchość daje też lęk, bo układ współczulny hamuje wydzielanie.'),
   ('Ślinotok', 'Bywa też odwrotnie: śliny robi się za dużo. Ślinotok towarzyszy nudnościom, stanom zapalnym w obrębie jamy ustnej i zakażeniu wirusem wścieklizny.'),
   ('Szczegóły na kolokwium', 'Świnka wiąże się z suchością, a wścieklizna ze ślinotokiem: to najłatwiejsza zamiana. Zapalenie w jamie ustnej daje ślinotok, nie kserostomię. Leki przeciwhistaminowe należą do przyczyn suchości. Napromieniowanie gruczołów również ją wywołuje.')),
  punkty=['kserostomia: świnka, promieniowanie, leki', 'lek przykładowy: przeciwhistaminowy', 'ślinotok: nudności, zapalenie, wścieklizna', 'lęk: chwilowa suchość'],
  tab=[['Objaw', 'Przy czym'], ['kserostomia', 'świnka, napromieniowanie, leki przeciwhistaminowe'], ['ślinotok', 'nudności, zapalenie jamy ustnej, wścieklizna']],
  klin='Suchość w ustach: świnka, napromieniowanie, leki przeciwhistaminowe. Ślinotok: nudności, zapalenia jamy ustnej, wścieklizna.', str='351, 353–354')

k('k-16-slina-sklad',
  t='Surowicza, śluzowa, mieszana: rozstrzyga mucyna',
  la='secretio serosa, mucosa, seromucosa', en='Serous, mucous and seromucous secretion',
  kr='O rodzaju wydzieliny decyduje zawartość mucyny. Podżuchwowe i podjęzykowe dają śluzowo-surowiczą, drobne gruczoły głównie śluzową. Surowicze komórki tworzą pęcherzyki, śluzowe cewki, a mioepitelialne je obejmują.',
  wi=P(
   ('Jedno kryterium', 'To, czy gruczoł daje płyn surowiczy, śluzowo-surowiczy czy śluzowy, zależy od tego, ile zawiera on mucyny, czyli glikoproteiny (białka z doczepionymi cukrami). Im jej więcej, tym bardziej śluzowa jest wydzielina.'),
   ('Trzy rodzaje klocków', 'Części wydzielnicze składają się z trzech typów komórek nabłonka. Surowicze zwykle ustawiają się w okrągłe lub owalne pęcherzyki. Śluzowe budują wydłużone cewki. Mioepitelialne obejmują jedne i drugie, a ich rola to kurczenie się.'),
   ('Gruczoł mieszany', 'Gdy w tym samym gruczole leżą i surowicze, i śluzowe części, mówimy o jednostkach cewkowo-pęcherzykowych, dających oba rodzaje produktu. Właśnie w takiej jednostce teraz stoisz. Podżuchwowa i podjęzykowa należą do mieszanych.'),
   ('Szczegóły na kolokwium', 'Decyduje mucyna, nie amylaza. Śluzowo-surowiczą wydzielinę dają podżuchwowe i podjęzykowe, czyli dwie pary. Drobne gruczoły dają głównie, choć nie wyłącznie, śluz. Ślinowe jednostki tworzą trzy, a nie dwa, typy komórek.')),
  punkty=['o typie wydzieliny decyduje mucyna', 'surowicze: pęcherzyki; śluzowe: cewki', 'trzy typy komórek, w tym mioepitelialne', 'podżuchwowa i podjęzykowa: śluzowo-surowicze', 'drobne: głównie śluzowe'],
  tab=[['Gruczoł', 'Wydzielina'], ['przyuszny', 'surowicza'], ['podżuchwowy', 'śluzowo-surowicza'], ['podjęzykowy', 'śluzowo-surowicza'], ['drobne', 'głównie śluzowa']],
  klin=None, str='351, 353, 371')

k('k-16-slinianka-podszczekowa',
  t='Podżuchwowa: półksiężyce, lizozym, dwie trzecie śliny',
  la='glandula submandibularis; semiluna serosa', en='Submandibular gland and serous demilune',
  kr='Rozgałęziony gruczoł cewkowo-pęcherzykowy, mieszany z przewagą części surowiczych, daje dwie trzecie śliny. Na końcach cewek śluzowych siedzą surowicze półksiężyce. Komórki surowicze wydzielają też lizozym, niszczący ściany bakterii.',
  wi=P(
   ('Główny producent', 'Ta ślinianka odpowiada za dwie trzecie objętości całej śliny. Jest rozgałęziona, cewkowo-pęcherzykowa i mieszana. Przeważają pęcherzyki surowicze, ale obok nich jest wiele jednostek łączących oba typy komórek.'),
   ('Półksiężyc', 'W jednostce mieszanej komórki surowicze leżą na dalszym, ślepym końcu krótkiej cewki śluzowej i często układają się w sierp, nazywany półksiężycem surowiczym. Przynajmniej częściowo to jednak artefakt: przy przygotowaniu skrawka śluzowe komórki pęcznieją nierówno i spychają sąsiadki na obwód.'),
   ('Co wydziela', 'Komórki surowicze dają α-amylazę, białka bogate w prolinę i lizozym. Ten ostatni to enzym rozkładający (hydrolizujący) ściany bakteryjne. W małych przewodach w płaciku zbiera się to razem ze śluzem.'),
   ('Szczegóły na kolokwium', 'Dwie trzecie śliny, a nie 90%, to udział tej pary. Przeważają komórki surowicze, choć gruczoł jest mieszany. Półksiężyc leży na końcu cewki śluzowej, a zbudowany jest z komórek surowiczych. Jest częściowo sztucznym obrazem.')),
  punkty=['dwie trzecie całej śliny', 'cewkowo-pęcherzykowa, głównie surowicza', 'półksiężyc: surowicze na końcu cewki', 'częściowo artefakt preparowania', 'α-amylaza, białka prolinowe, lizozym'],
  tab=[['Ślinianka', 'Przeważa', 'Typ'], ['przyuszna', 'tylko pęcherzyki surowicze', 'surowicza'], ['podżuchwowa', 'pęcherzyki surowicze', 'mieszana'], ['podjęzykowa', 'cewki śluzowe', 'mieszana']],
  klin=None, str='354–355')

k('k-16-komorki-sluzowe',
  t='Komórka śluzowa: płaskie jądro i blada plama',
  la='mucocytus; tubulus mucosus', en='Mucous cell and mucous tubule',
  kr='Trochę bardziej walcowata od surowiczej, z mocniej spłaszczonym jądrem przy podstawie. Pod szczytem trzyma ziarnistości z hydrofilnymi mucynami, przez co w rutynowym preparacie barwi się słabo. Najczęściej tworzy cewki.',
  wi=P(
   ('Kształt i jądro', 'Komórka śluzowa jest nieco wyższa i bardziej przypomina walec niż surowicza. Jej jądro zostało przyciśnięte do podstawy i wygląda na spłaszczone.'),
   ('Zapas mucyn', 'W wierzchołkowej części leżą ziarnistości wypełnione mucynami lubiącymi wodę (hydrofilnymi). To one nadają ślinie właściwości smarujące. W mikroskopie elektronowym te ziarnistości są duże i podobne do magazynów komórek kubkowych, czyli zupełnie inne niż drobne, gęste ziarna sąsiadki surowiczej.'),
   ('Słabe barwienie', 'Ten sam ładunek mucyn utrudnia pracę oglądającemu: po rutynowym przygotowaniu skrawka śluzowe komórki wybarwiają się blado i wyglądają jak puste okienka. Dzięki temu łatwo je znaleźć wśród ciemnych pęcherzyków.'),
   ('Szczegóły na kolokwium', 'Śluzowe komórki układają się najczęściej w walcowate cewki, a nie w kuliste pęcherzyki. Ich jądro jest płaskie, a surowiczej okrągłe. Słabe barwienie wynika z mucyn, nie z braku organelli. Ziarna śluzowe są duże i hydrofilne.')),
  punkty=['nieco bardziej walcowata od surowiczej', 'płaskie jądro przy podstawie', 'ziarnistości z hydrofilnymi mucynami', 'słabe barwienie w rutynowym preparacie', 'układ w cewki, nie pęcherzyki'],
  tab=[['Cecha', 'Śluzowa', 'Surowicza'], ['jądro', 'płaskie, przy podstawie', 'okrągłe'], ['ziarnistości', 'duże, hydrofilne', 'drobne, gęste w EM'], ['barwienie', 'blade', 'dobre'], ['układ', 'cewka', 'pęcherzyk']],
  klin=None, str='353–354')

k('k-16-male-slinianki',
  t='Drobne ślinianki i surowiczy wyjątek',
  la='glandulae salivariae minores', en='Minor salivary glands',
  kr='Liczne drobne gruczoły bez torebki, o krótkich przewodach, leżą w błonie śluzowej i podśluzowej całej jamy ustnej. Są zwykle śluzowe, poza małymi surowiczymi u podstawy brodawek okolonych.',
  wi=P(
   ('Rozsiane wszędzie', 'Oprócz trzech par dużych ślinianek w całej jamie ustnej rozmieszczone są liczne małe gruczoły. Tkwią w błonie śluzowej i podśluzowej, a ich produkt trafia do ust krótkimi przewodami.'),
   ('Bez płaszcza', 'Od dużych różnią się tym, że nie ma wokół nich torebki z tkanki łącznej. Nie tworzą więc wyodrębnionego narządu, tylko drobne gniazda komórek wydzielniczych pod nabłonkiem, które razem dają około jednej dziesiątej śliny.'),
   ('Śluzowe z wyjątkiem', 'Przeważnie wytwarzają śluz. Wyjątkiem są niewielkie gruczoły surowicze u podstawy brodawek okolonych, na grzbiecie języka. W drobnych gruczołach siedzą też komórki plazmatyczne uwalniające przeciwciała IgA, czyli lokalną obronę tam, gdzie same leżą.'),
   ('Szczegóły na kolokwium', 'Bez torebki, krótkie przewody, błona śluzowa i podśluzowa. Są zwykle śluzowe, a nie zwykle surowicze. Surowiczy wyjątek dotyczy brodawek okolonych, nie nitkowatych czy grzybowatych. Plazmocyty z IgA są także w tych małych gruczołach, nie tylko w dużych.')),
  punkty=['bez torebki, krótkie przewody', 'błona śluzowa i podśluzowa', 'zwykle śluzowe', 'wyjątek: surowicze przy brodawkach okolonych', 'plazmocyty z IgA'],
  tab=[['Cecha', 'Drobne', 'Duże'], ['torebka', 'brak', 'jest'], ['typ', 'zwykle śluzowy', 'surowiczy lub mieszany'], ['udział w ślinie', 'ok. 10%', 'ok. 90%']],
  klin=None, str='351, 355')

k('k-16-slinianka-podjezykowa',
  t='Podjęzykowa: najmniejsza z dużych, głównie śluzowa',
  la='glandula sublingualis', en='Sublingual gland',
  kr='Najmniejsza z trzech dużych, rozgałęziona, cewkowo-pęcherzykowa. Dominują w niej cewki śluzowe, więc daje głównie śluz. Nieliczne komórki surowicze, czasem w półksiężycach, dodają amylazę i lizozym.',
  wi=P(
   ('Najmniejsza z trójki', 'Ślinianka podjęzykowa jest mniejsza od przyusznej i podżuchwowej. Uważa się ją, podobnie jak podżuchwową, za rozgałęziony gruczoł cewkowo-pęcherzykowy, jednak proporcje w środku są odwrócone.'),
   ('Królują cewki', 'Większość jej części wydzielniczych to cewki z komórek śluzowych. Główną pozycją w produkcie jest więc śluz, a na skrawku całe pole wygląda jasno. Niektóre cewki mają na końcach surowicze półksiężyce.'),
   ('Skromna porcja enzymów', 'Komórek surowiczych jest niewiele. To one dodają do śluzu amylazę i lizozym, więc wydzielina nie jest całkiem pozbawiona enzymów. Gruczoł pozostaje mimo to mieszany.'),
   ('Szczegóły na kolokwium', 'Podżuchwowa ma głównie pęcherzyki surowicze, a podjęzykowa głównie cewki śluzowe: nie pomyl tych dwóch mieszanych. Nieliczne surowicze podjęzykowej wydzielają amylazę i lizozym. Żadna z nich nie jest czysto śluzowa, a czysto surowicza jest tylko przyuszna.')),
  punkty=['najmniejsza z dużych', 'cewkowo-pęcherzykowa, mieszana', 'głównie cewki śluzowe', 'nieliczne surowicze: amylaza i lizozym', 'bywają półksiężyce surowicze'],
  tab=[['Ślinianka', 'Przeważa', 'Obraz'], ['przyuszna', 'tylko pęcherzyki surowicze', 'ciemny'], ['podżuchwowa', 'pęcherzyki surowicze', 'mieszany'], ['podjęzykowa', 'cewki śluzowe', 'jasny']],
  klin=None, str='354–355, 371')

# =====================================================================  TRZUSTKA
k('k-16-trzustka',
  t='Trzustka: zrąb, płaciki i rozsiane wyspy',
  la='pancreas; capsula, septa et lobuli; insulae pancreaticae', en='Pancreas: capsule, lobules and islets',
  kr='Cienka torebka i przegrody dzielą ten zaotrzewnowy gruczoł na płaciki. Większość masy to część zewnątrzwydzielnicza, w niej rozproszone są wyspy Langerhansa z komórkami podobnymi do enteroendokrynnych.',
  wi=P(
   ('Położenie i kształt', 'Trzustka leży pozaotrzewnowo. Jej duża głowa przylega do dwunastnicy, a od niej w lewą stronę ciągną się wyraźnie węższe trzon i ogon.'),
   ('Rusztowanie', 'Z zewnątrz otacza ją cienka torebka z tkanki łącznej. Od niej w głąb odchodzą przegrody, które okrywają większe naczynia i przewody i dzielą miąższ na płaciki.'),
   ('Dwie czynności', 'Gruczoł jest mieszany. Znaczna większość masy zajmuje się enzymami i płynem (część zewnątrzwydzielnicza). Czynność dokrewną pełnią głównie mniejsze komórki, podobne do enteroendokrynnych, zebrane w skupiska zwane wyspami Langerhansa, rozsiane po części zewnątrzwydzielniczej.'),
   ('Komórki D', 'Wśród komórek wysp są także komórki D. Wydzielają somatostatynę, która hamuje wydzielanie pobliskich komórek układu rozproszonego (DNES, czyli pojedynczych komórek hormonalnych).'),
   ('Szczegóły na kolokwium', 'Trzustka leży zaotrzewnowo, a nie wewnątrzotrzewnowo. Większa jest część zewnątrzwydzielnicza. Przegrody osłaniają większe naczynia i przewody. Somatostatyna z komórek D hamuje sąsiadów, a nie ich pobudza.')),
  punkty=['zaotrzewnowo: głowa przy dwunastnicy', 'cienka torebka, przegrody, płaciki', 'większość masy: część zewnątrzwydzielnicza', 'wyspy rozsiane wśród pęcherzyków', 'komórki D: somatostatyna, hamuje'],
  tab=[['Cecha', 'Zewnątrzwydzielnicza', 'Wewnątrzwydzielnicza'], ['udział w masie', 'znaczna większość', 'mniejszość'], ['układ', 'pęcherzyki i przewody', 'wyspy'], ['produkt', 'enzymy i płyn z HCO3−', 'hormony']],
  klin=None, str='334, 355–356, 371')

k('k-16-przewod-trzustkowy',
  t='Przewód główny: półtora litra soku na dobę',
  la='ductus pancreaticus; succus pancreaticus', en='Main pancreatic duct and pancreatic juice',
  kr='Główny przewód biegnie przez całą długość gruczołu i zbiera sok z mniejszych dróg. Dziennie płynie nim ok. 1,5 litra zasadowej wydzieliny trafiającej wprost do dwunastnicy. Ku niemu nabłonek międzypłacikowy staje się coraz wyższy.',
  wi=P(
   ('Magistrala', 'Stoisz w głównym przewodzie trzustkowym. Ciągnie się on od ogona po głowę przez cały gruczoł i po drodze przyjmuje dopływy z mniejszych przewodów.'),
   ('Ile i czego', 'Część zewnątrzwydzielnicza produkuje w ciągu doby mniej więcej półtora litra soku o odczynie zasadowym. Idzie on wprost do jelita. Wodorowęglany (HCO3−) zobojętniają kwaśną treść z żołądka, a w takim otoczeniu enzymy trzustki działają najlepiej.'),
   ('Skąd płynie', 'Droga zaczyna się od wstawek przy pęcherzykach, biegnie przez przewody wewnątrzpłacikowe i międzypłacikowe. W tych ostatnich komórki są walcowate i im bliżej głównego przewodu, tym wyższe. To dobra wskazówka, w którą stronę płynie prąd.'),
   ('Szczegóły na kolokwium', 'Sok jest zasadowy, a nie kwaśny. Główny przewód biegnie przez całą długość narządu, nie tylko przez głowę. Wysokość komórek walcowatych rośnie ku przewodowi głównemu, nie maleje.')),
  punkty=['przez całą długość gruczołu', 'ok. 1,5 l soku na dobę', 'odczyn zasadowy, HCO3−', 'nabłonek rośnie ku przewodowi głównemu'],
  tab=[['Droga soku', 'Cecha'], ['wstawka', 'najmniejszy przewód'], ['wewnątrzpłacikowy', 'w płaciku'], ['międzypłacikowy', 'walcowate, coraz wyższe'], ['główny', 'przez cały gruczoł']],
  klin=None, str='356–357')

k('k-16-rak-trzustki',
  t='Rak trzustki: dlaczego tak długo milczy',
  la='carcinoma ductale pancreatis', en='Pancreatic ductal carcinoma',
  kr='Zwykle wywodzi się z komórek przewodów i może powstać w każdej części gruczołu, najczęściej w głowie. Długo nie daje objawów, rzadko bywa wykrywany wcześnie i ma dużą śmiertelność.',
  wi=P(
   ('Skąd się bierze', 'Nowotwór trzustki to przeważnie guz z komórek wyścielających przewody, takich jak te, po których teraz idziesz, a nie z komórek pęcherzyków. Może wyrosnąć w dowolnym miejscu narządu.'),
   ('Gdzie najczęściej', 'Najchętniej pojawia się w głowie, w sąsiedztwie dwunastnicy.'),
   ('Czemu tak późno', 'Choroba zwykle postępuje bez objawów, dopóki guz nie urośnie i nie rozsieje się na dobre. Wczesne rozpoznanie jest więc rzadkie, a śmiertelność duża. Przerzutom może pomagać to, że wokół przewodów i naczyń krwionośnych gruczołu tkanki łącznej jest niewiele, więc komórki nowotworu mają skąpą barierę.'),
   ('Szczegóły na kolokwium', 'Źródło to komórki przewodów, nie pęcherzyków i nie wysp. Ulubiona lokalizacja to głowa, choć może być wszędzie. Skąpa, a nie obfita tkanka łączna sprzyja przerzutom. Późne wykrycie i wysoka śmiertelność idą ze sobą w parze.')),
  punkty=['zwykle z komórek przewodów', 'najczęściej w głowie', 'długo bez objawów, wysoka śmiertelność', 'skąpa tkanka łączna: łatwiejsze przerzuty'],
  tab=None, klin='Rak trzustki: zwykle z komórek przewodów, najczęściej w głowie, długo bezobjawowy.', str='355–356')

k('k-16-sekretyna',
  t='Sekretyna: płyn, który płucze i alkalizuje',
  la='secretinum; cellulae S', en='Secretin and the bicarbonate flush',
  kr='Sekretyna z komórek S jelita cienkiego każe przewodom wydzielać wodę i HCO3−. Obfity płyn nawadnia, przepłukuje i alkalizuje wydzielinę pęcherzyków. Hormon hamuje też wydzielanie kwasu w żołądku i jego opróżnianie.',
  wi=P(
   ('Sygnał z jelita', 'Sekretynę produkują komórki S jelita cienkiego. Krew zanosi ją do trzustki, gdzie celem są komórki przewodów. Dostają polecenie, by wydzielać wodę i jony wodorowęglanowe.'),
   ('Kto dokładnie', 'Obficie pod wpływem tego hormonu wydzielają płyn komórki śródpęcherzykowe i komórki wstawek, czyli początek dróg odprowadzających. Fala płynie dalej przez większe przewody, w tym ten, w którym stoisz.'),
   ('Trzy skutki', 'Bogaty w wodorowęglany strumień nawadnia wydzielinę białkową, wypłukuje ją z maleńkich światełek pęcherzyków i czyni ją zasadową. Ten sam hormon działa też w pęcherzyku żółciowym na wodę i HCO3−. Poza tym hamuje wytwarzanie kwasu solnego i opóźnia opróżnianie żołądka.'),
   ('Szczegóły na kolokwium', 'Sekretyna działa głównie na przewody (woda, HCO3−), a cholecystokinina na pęcherzyki (enzymy). Sekretynę wydzielają komórki S, cholecystokininę komórki I. Żołądek pod wpływem sekretyny zwalnia, a nie przyspiesza. Płyn jest zasadowy.')),
  punkty=['komórki S jelita cienkiego', 'przewody: woda i HCO3−', 'nawadnia, płucze, alkalizuje', 'mniej HCl, wolniejsze opróżnianie'],
  tab=[['Sekretyna działa na', 'Efekt'], ['przewody trzustki', 'woda i HCO3−'], ['pęcherzyk żółciowy', 'woda i HCO3−'], ['żołądek', 'mniej HCl, wolniejsze opróżnianie']],
  klin=None, str='334, 356, 358–359')

k('k-16-przewody-wewnatrzplacikowe',
  t='Przewód w płaciku: nie pomyl go z pęcherzykiem',
  la='ductus intralobulares', en='Intralobular ducts',
  kr='Wstawki zlewają się w przewody wewnątrzpłacikowe, a te przechodzą w międzypłacikowe. Większe wewnątrzpłacikowe mają jedną warstwę komórek walcowatych i wyraźne światło, inaczej niż pęcherzyk.',
  wi=P(
   ('Kolejne piętro', 'Cienkie wstawki, które odchodzą od pęcherzyków, łączą się w przewody biegnące jeszcze w obrębie płacika. Stoisz właśnie w takim. Dalej sok trafia do przewodów międzypłacikowych, a te do głównego.'),
   ('Jak wygląda', 'Większe z tych przewodów wyściela jednowarstwowy nabłonek walcowaty. Komórki stoją w jednym rzędzie, a w środku jest widoczna otwarta przestrzeń. Wokół przewodów i naczyń biegnie tkanka łączna, ale skąpa.'),
   ('Od pęcherzyka', 'Pęcherzyk ma światło ledwie widoczne i komórki pełne ziaren zymogenu przy szczycie. Przewód ma światło wyraźne i nie magazynuje enzymów. W trzustce nie ma przewodów prążkowanych, więc nie zobaczysz tu pasiastych podstaw znanych z płacików ślinianek.'),
   ('Szczegóły na kolokwium', 'Większe przewody wewnątrzpłacikowe: jednowarstwowy walcowaty, nie wielowarstwowy i nie płaski. Wstawka ma nabłonek płaski lub niski sześcienny, a więc niższy. Kolejność: wstawka, wewnątrzpłacikowy, międzypłacikowy, główny. Przewodów prążkowanych trzustka nie ma.')),
  punkty=['powstają z połączenia wstawek', 'większe: jednowarstwowy walcowaty', 'potem przewody międzypłacikowe', 'brak przewodów prążkowanych'],
  tab=[['Struktura', 'Światło', 'Nabłonek'], ['pęcherzyk', 'bardzo małe', 'komórki surowicze'], ['wstawka', 'małe', 'płaski lub niski sześcienny'], ['wewnątrzpłacikowy', 'wyraźne', 'walcowaty w większych']],
  klin=None, str='356, 358')

k('k-16-wstawka-trzustki',
  t='Wstawka: najmniejszy przewód, dużo HCO3−',
  la='ductus intercalatus pancreatis', en='Pancreatic intercalated duct',
  kr='Każdy pęcherzyk opróżnia krótka wstawka o nabłonku płaskim lub niskim sześciennym. Jej komórki wydzielają dużo płynu z wodorowęglanami, który alkalizuje enzymy i niesie je dalej.',
  wi=P(
   ('Pierwszy krok w drodze', 'Wstawki to najmniejsze przewody trzustki. Każdy pęcherzyk jest opróżniany przez jedną taką krótką rurkę. Ściana jest jednowarstwowa: płaska albo niska sześcienna. Zaczyna się ona już w środku pęcherzyka, komórkami śródpęcherzykowymi.'),
   ('Płyn z wodorowęglanami', 'Komórki wstawki wydzielają dużą objętość płynu bogatego w HCO3−. Dwie rzeczy naraz: podnosi on pH, czyli czyni środowisko zasadowym, i niesie ze sobą hydrolityczne enzymy powstałe w pęcherzykach.'),
   ('Dokąd potem', 'Kilka wstawek łączy się w przewody wewnątrzpłacikowe, a te w większe międzypłacikowe. Uwaga na różnicę ze śliniankami: tam wstawki prowadzą do przewodów prążkowanych, których w trzustce nie znajdziesz.'),
   ('Szczegóły na kolokwium', 'Nabłonek wstawki trzustki to płaski lub niski sześcienny, nie walcowaty. Płyn wstawek zawiera HCO3−, a nie jony wodorowe. Wstawki są najmniejszymi przewodami. Zaczynają się komórkami śródpęcherzykowymi, których ślinianki nie mają.')),
  punkty=['najmniejsze przewody trzustki', 'płaski lub niski sześcienny, jedna warstwa', 'dużo płynu z HCO3−', 'alkalizuje i transportuje enzymy', 'łączą się w wewnątrzpłacikowe'],
  tab=[['Cecha', 'Trzustka', 'Ślinianka'], ['nabłonek wstawki', 'płaski lub niski sześcienny', 'niski sześcienny'], ['komórki śródpęcherzykowe', 'są', 'brak'], ['dalej', 'przewód wewnątrzpłacikowy', 'przewód prążkowany']],
  klin=None, str='352–354, 356, 371')

k('k-16-pecherzyk-trzustkowy',
  t='Pęcherzyk z bladymi komórkami w środku',
  la='acinus pancreaticus; cellulae centroacinares', en='Pancreatic acinus and centroacinar cells',
  kr='Kilka do kilkunastu komórek surowiczych otacza bardzo małe światło, bez mioepitelium. Do światła wnikają małe, blade komórki śródpęcherzykowe, początek wstawki, spotykane tylko w trzustce.',
  wi=P(
   ('Budowa grona', 'Jeden pęcherzyk (acinus) to kilka, czasem kilkanaście komórek surowiczych ułożonych wokół maleńkiego światła. Z zewnątrz nie obejmują go komórki mioepitelialne, inaczej niż w śliniankach.'),
   ('Goście w środku', 'Początkowe komórki wstawki nie zatrzymują się przed pęcherzykiem, tylko wchodzą do jego wnętrza. W przekroju widać je jako małe, słabo wybarwione komórki przy świetle. Nazywają się śródpęcherzykowe i występują wyłącznie w trzustce, dlatego są tak cennym znakiem rozpoznawczym.'),
   ('Ich rola', 'Razem z resztą wstawki wydzielają płyn z wodorowęglanami, który utrzymuje enzymy w pęcherzyku w nieczynnej postaci i przepłukuje je dalej. Są więc częścią układu przewodów, a nie zwykłymi komórkami wydzielającymi enzymy.'),
   ('Szczegóły na kolokwium', 'Komórki śródpęcherzykowe są swoiste dla trzustki i należą do wstawki. Pęcherzyk trzustki nie ma mioepitelium, w przeciwieństwie do ślinianek. Światło jest bardzo małe. Liczba komórek to kilka do kilkunastu, a nie dziesiątki.')),
  punkty=['kilka–kilkanaście komórek surowiczych', 'bardzo małe światło, brak mioepitelium', 'śródpęcherzykowe: blade, małe', 'początek wstawki, tylko w trzustce'],
  tab=[['Cecha', 'Komórka pęcherzykowa', 'Śródpęcherzykowa'], ['wielkość', 'duża, piramidalna', 'mała'], ['barwienie', 'ziarna i RER', 'blade'], ['należy do', 'pęcherzyka', 'wstawki'], ['produkt', 'enzymy', 'płyn z HCO3−']],
  klin=None, str='356–358')

k('k-16-trzustka-mieszana',
  t='Preparat: trzustka czy przyusznica?',
  la='pancreas et glandula parotidea: diagnosis differentialis', en='Pancreas versus parotid gland',
  kr='Obie mają surowicze pęcherzyki. Trzustkę zdradzają wyspy i komórki śródpęcherzykowe oraz brak przewodów prążkowanych. Jej pęcherzyki otacza błona podstawna z delikatną siecią włókien i włośniczek.',
  wi=P(
   ('Podobieństwo', 'Zewnątrzwydzielnicza część trzustki przypomina pod mikroskopem śliniankę przyuszną. Obie to gęste skupiska surowiczych pęcherzyków z ziarnami przy szczycie komórek, więc pomyłka jest częsta.'),
   ('Jak rozstrzygnąć', 'Najpierw poszukaj przewodów prążkowanych: występują w przyusznicy, a w trzustce ich brak. Potem rozejrzyj się za jaśniejszymi skupiskami komórek dokrewnych, czyli wyspami, których przyusznica nie ma. Na koniec zajrzyj do środka pęcherzyków: blade komórki śródpęcherzykowe występują tylko w trzustce.'),
   ('Otoczenie pęcherzyka', 'Teraz przeciskasz się właśnie między pęcherzykami. Każdy z nich obejmuje błona podstawna, którą od zewnątrz podtrzymuje tylko cienka osłonka z włókien siateczkowych i bogata sieć włośniczek. Grubych przegród między sąsiadkami nie ma.'),
   ('Szczegóły na kolokwium', 'Brak przewodów prążkowanych: trzustka. Wyspy: trzustka. Komórki śródpęcherzykowe: tylko trzustka. Przyusznica ma mioepitelium i przewody prążkowane, a nie ma wysp. Włókna wokół pęcherzyka trzustki są siateczkowe, delikatne.')),
  punkty=['prążkowane: przyusznica tak, trzustka nie', 'wyspy i śródpęcherzykowe: trzustka', 'mioepitelium: tylko ślinianki', 'błona podstawna, włókna siateczkowe, włośniczki'],
  tab=[['Cecha', 'Trzustka', 'Przyusznica'], ['pęcherzyki', 'surowicze', 'surowicze'], ['przewody prążkowane', 'brak', 'są'], ['wyspy dokrewne', 'są', 'brak'], ['komórki śródpęcherzykowe', 'są', 'brak'], ['mioepitelium', 'brak', 'jest']],
  klin=None, str='355–356')

# ---------------------------------------------------- nowe miejsce: komórka pęcherzykowa
k('k-16-komorka-pecherzykowa',
  t='Komórka pęcherzykowa: od podstawy do szczytu',
  la='cellula acinosa pancreatis', en='Pancreatic acinar cell',
  kr='Piramidalna, spolaryzowana komórka surowicza: duże, okrągłe jądro leży przy podstawie, otoczone cytoplazmą pełną cystern szorstkiej siateczki, a ku szczytowi idą aparat Golgiego i ziarna zymogenu.',
  wi=P(
   ('Biegunowość', 'Masz przed sobą komórkę, która wszystko układa w jednym kierunku. Szeroka podstawa leży przy błonie podstawnej, wąski szczyt patrzy w światło pęcherzyka. Kształt przypomina piramidę. To komórka surowicza, ta sama, z której zbudowane są pęcherzyki.'),
   ('U dołu', 'Przy podstawie spoczywa duże, okrągłe jądro. Otacza je cytoplazma gęsto wypełniona płaskimi cysternami szorstkiej siateczki śródplazmatycznej (RER), czyli błonami z rybosomami. Tak rozbudowana siateczka to znak, że komórka wytwarza mnóstwo białka na wywóz: tutaj są to enzymy trawienne.'),
   ('Wyżej', 'Ponad jądrem, od strony szczytu, stoi aparat Golgiego, a jeszcze wyżej gromadzą się ziarna z zapasem enzymów. Droga białka przez te piętra jest opisana na następnym tarasie.'),
   ('Szczegóły na kolokwium', 'Jądro leży u podstawy, a ziarna u szczytu, nigdy odwrotnie. Do wytwarzania i eksportu enzymów służy szorstka, a nie gładka siateczka. Komórka jest piramidalna i spolaryzowana. Jądro jest okrągłe i duże.')),
  punkty=['piramidalna i spolaryzowana', 'duże okrągłe jądro u podstawy', 'obfita szorstka siateczka', 'szczyt: ziarna zymogenu'],
  tab=[['Część komórki', 'Co tam jest'], ['podstawa', 'jądro i RER'], ['nad jądrem', 'aparat Golgiego'], ['szczyt', 'ziarna zymogenu'], ['przed szczytem', 'światło pęcherzyka']],
  klin=None, str='356, 359, 371')

k('k-16-droga-bialka',
  t='Od Golgiego do światła: droga wydzieliny',
  la='complexus golgiensis; vacuolae condensantes; exocytosis', en='Golgi, condensing vacuoles and exocytosis',
  kr='Po szczytowej stronie jądra leżą liczne kompleksy Golgiego. Przy nich wakuole zagęszczają wydzielinę, która dojrzewa w ziarna, a egzocytoza wypuszcza ich zawartość do małego światła pęcherzyka.',
  wi=P(
   ('Za jądrem', 'Ponad okrągłym jądrem, od strony światła, leży aparat Golgiego, a właściwie liczne jego kompleksy. To sortownia: przyjmuje białka z siateczki szorstkiej, której w tej komórce jest bardzo dużo, i pakuje je.'),
   ('Zagęszczanie', 'Przy Golgim tworzą się wakuole zagęszczające, czyli pęcherzyki, w których wydzielina się skupia. Z nich powstają dojrzałe ziarnistości. Im dalej w tę stronę, tym zawartość gęstsza i ciemniejsza.'),
   ('Wyrzut', 'Kiedy przychodzi sygnał, błona ziarna łączy się z błoną szczytową i zawartość trafia na zewnątrz (egzocytoza). Światło pęcherzyka jest bardzo małe i zawiera wtedy białka dopiero co uwolnione z komórek. Stamtąd porywa je płyn płynący wstawką.'),
   ('Szczegóły na kolokwium', 'Aparat Golgiego leży po szczytowej stronie jądra, nie przy podstawie. Wakuole zagęszczające to etap przed dojrzałymi ziarnami, a nie po nich. Zawartość opuszcza komórkę przez egzocytozę, od strony światła. Do siateczki gładkiej enzymy nie są pakowane. Cała trasa biegnie w jedną stronę: od podstawy ku światłu.')),
  punkty=['Golgi po szczytowej stronie jądra', 'liczne kompleksy Golgiego', 'wakuole zagęszczające przed ziarnami', 'egzocytoza do małego światła'],
  tab=[['Etap', 'Miejsce'], ['synteza białka', 'szorstka siateczka przy jądrze'], ['sortowanie i pakowanie', 'aparat Golgiego'], ['zagęszczanie', 'wakuole zagęszczające'], ['wyrzut', 'egzocytoza do światła']],
  klin=None, str='356, 359, 371')

k('k-16-enzymy-trzustkowe',
  t='Co jedzie w ziarnach: zymogeny i inhibitor',
  la='zymogena pancreatica; inhibitor trypsini', en='Pancreatic zymogens and trypsin inhibitor',
  kr='Ziarna w wąskim szczycie komórki pęcherzykowej niosą nieczynne zymogeny, w tym mniej znane proelastazę i kalikreinogen. Razem z trypsynogenem pakowany jest do nich inhibitor trypsyny, strażnik na wypadek przedwczesnego włączenia.',
  wi=P(
   ('Magazyn przy szczycie', 'Stąd, znad aparatu Golgiego, widać cel całej drogi: ziarna zymogenu. Jest ich mnóstwo i tłoczą się w wąskim, szczytowym końcu komórki pęcherzykowej, tuż przed światłem. Taki zapas przy wierzchołku jest typowy dla komórek wydzielających białka.'),
   ('Co jest w środku', 'Proteazy czekają tu jako zymogeny, czyli nieczynne prekursory. Obok znanych ze szkoły trypsynogenu, chymotrypsynogenu i prokarboksypeptydaz są jeszcze dwa: proelastaza i kalikreinogen. Poza proteazami trzustka wytwarza α-amylazę, lipazy i nukleazy.'),
   ('Strażnik w paczce', 'Do tych samych ziaren, do których trafia trypsynogen, pakowany jest inhibitor trypsyny. Gdyby trypsyna powstała zbyt wcześnie, ma ją zatrzymać. Dzięki temu ładunek może leżeć w komórce bez szkody.'),
   ('Szczegóły na kolokwium', 'Proelastaza i kalikreinogen należą do zymogenów. Inhibitor trypsyny jedzie razem z trypsynogenem, a nie w osobnych ziarnach i nie w komórkach przewodów. Ziarna leżą przy szczycie, nie przy jądrze. Włączanie zaczyna się dopiero w dwunastnicy, gdzie enteropeptydaza przecina trypsynogen.')),
  punkty=['ziarna w wąskim szczycie komórki', 'zymogeny: także proelastaza i kalikreinogen', 'inhibitor trypsyny w tych samych ziarnach', 'włączanie dopiero w dwunastnicy'],
  tab=[['W ziarnach', 'Co warto wiedzieć'], ['zymogeny proteaz', 'nieczynne do dwunastnicy'], ['proelastaza i kalikreinogen', 'też zymogeny'], ['inhibitor trypsyny', 'pakowany z trypsynogenem']],
  klin=None, str='356–357, 371')

k('k-16-ochrona-samotrawienie',
  t='Trzy zabezpieczenia przed samotrawieniem',
  la='autodigestio pancreatis', en='Protection against self-digestion',
  kr='Trzustka broni się trzema sposobami: proteazy włączają się dopiero w dwunastnicy, inhibitor trypsyny czeka w ziarnach, a jony HCO3− z komórek przewodów podnoszą pH i utrzymują enzymy w postaci nieczynnej.',
  wi=P(
   ('Niebezpieczny towar', 'Narzędzia do cięcia białek powstają w komórkach, które same są z białek. Bez osłony trzustka strawiłaby się od środka, dlatego ma trzy zapory.'),
   ('Miejsce i strażnik', 'Po pierwsze proteazy mają się włączać dopiero w dwunastnicy, a nie w gruczole. Po drugie w ziarnach obok trypsynogenu czeka inhibitor trypsyny, który zatrzyma ją, gdyby powstała za wcześnie.'),
   ('Zasadowe otoczenie', 'Trzecia zapora leży w płynie. Komórki śródpęcherzykowe i komórki wstawek dolewają jony HCO3−. W pęcherzykach i przewodach pH jest przez to wyższe i wszystkie enzymy pozostają uśpione, dopóki nie dotrą do jelita.'),
   ('Szczegóły na kolokwium', 'Wyższe, a nie niższe, pH pomaga utrzymać enzymy w postaci nieczynnej. Wodorowęglany pochodzą z komórek śródpęcherzykowych i wstawek, nie z komórek pęcherzykowych. Aktywacja proteaz jest ograniczona do dwunastnicy. Gdy zapory zawiodą, powstaje zapalenie trzustki.')),
  punkty=['aktywacja proteaz dopiero w dwunastnicy', 'inhibitor trypsyny w ziarnach', 'HCO3− z komórek przewodów', 'wyższe pH: enzymy nieczynne'],
  tab=[['Zabezpieczenie', 'Na czym polega'], ['miejsce aktywacji', 'dopiero dwunastnica'], ['inhibitor trypsyny', 'w ziarnach z trypsynogenem'], ['wyższe pH', 'HCO3− z komórek śródpęcherzykowych i wstawek']],
  klin=None, str='357')

k('k-16-trzustka-regulacja',
  t='CCK i nerwy: kto włącza pęcherzyki',
  la='cholecystokininum; cellulae I', en='CCK and parasympathetic control',
  kr='Pracę zewnętrzną trzustki regulują głównie dwa polipeptydy z jelita cienkiego. Cholecystokinina każe komórkom pęcherzykowym wydzielać enzymy, sekretyna przewodom wodę i HCO3−. Włókna przywspółczulne pobudzają jedne i drugie.',
  wi=P(
   ('Dwaj posłańcy', 'Aktywność zewnątrzwydzielnicza zależy głównie od dwóch hormonów będących polipeptydami, wytwarzanych przez komórki enteroendokrynne jelita cienkiego: cholecystokininy (CCK) i sekretyny.'),
   ('CCK', 'Kiedy do dwunastnicy dociera treść z żołądka, tamtejsze komórki dokrewne (komórki I) uwalniają CCK. Jej celem są komórki pęcherzykowe: ziarna z zymogenem otwierają się na zewnątrz. Ten sam hormon powoduje też skurcz pęcherzyka żółciowego, dzięki któremu rusza z niego żółć, a przy tym hamuje wydzielanie kwasu w żołądku.'),
   ('Nerwy', 'Drugi tor to włókna autonomiczne przywspółczulne. Pobudzają zarazem komórki pęcherzyków i komórki przewodów, więc nie rozdzielają ról tak jak hormony.'),
   ('Szczegóły na kolokwium', 'CCK: enzymy z komórek pęcherzykowych. Sekretyna: woda i HCO3− z komórek przewodów. Przywspółczulne: oba rodzaje komórek. Regulacja hormonalna jest główna, ale nie jedyna. CCK wytwarzają komórki jelita, a nie wyspy trzustkowe.')),
  punkty=['dwa hormony z jelita, polipeptydy', 'CCK: komórki pęcherzykowe, enzymy', 'CCK też: skurcz pęcherzyka, mniej HCl', 'przywspółczulne: pęcherzyki i przewody'],
  tab=[['Sygnał', 'Cel', 'Skutek'], ['CCK', 'komórki pęcherzykowe', 'enzymy'], ['sekretyna', 'komórki przewodów', 'woda i HCO3−'], ['włókna przywspółczulne', 'pęcherzyki i przewody', 'pobudzenie obu']],
  klin=None, str='334, 359')

k('k-16-zapalenie-trzustki',
  t='Zapalenie trzustki: enzymy budzą się za wcześnie',
  la='pancreatitis acuta et chronica', en='Acute and chronic pancreatitis',
  kr='W ostrym zapaleniu proenzymy aktywują się wewnątrz trzustki i mogą ją trawić, co grozi ciężkimi powikłaniami. Przewlekłe zapalenie prowadzi do postępującego włóknienia i utraty czynności.',
  wi=P(
   ('Kiedy tarcze pękają', 'Zwykle proenzymy czekają w postaci nieczynnej aż do dwunastnicy. W ostrym zapaleniu włączają się już w samym narządzie i mogą zacząć trawić jego tkankę. Skutkiem bywają bardzo poważne powikłania.'),
   ('Przyczyny', 'Warto pamiętać pięć: uraz, zakażenie, narkotyki, alkoholizm oraz kamienie żółciowe. O kamieniach żółciowych łatwo zapomnieć, bo kojarzą się z innym narządem, a też mogą wywołać zapalenie.'),
   ('Postać przewlekła', 'Gdy uszkodzenia trwają długo, miąższ zastępuje stopniowo tkanka włóknista. Gruczoł traci wtedy zdolność do pracy. To proces powolny, inaczej niż nagły obraz ostrego zapalenia.'),
   ('Szczegóły na kolokwium', 'Ostre zapalenie: proenzymy aktywne w trzustce, możliwe trawienie tkanki. Przewlekłe: włóknienie i utrata czynności, postępujące. Do przyczyn należą kamienie żółciowe i uraz, a nie tylko alkohol. Trzy zabezpieczenia opisane przy ziarnach normalnie temu zapobiegają.')),
  punkty=['ostre: proenzymy aktywne w narządzie', 'możliwe bardzo ciężkie powikłania', 'przyczyny: uraz, zakażenie, narkotyki, alkohol, kamienie', 'przewlekłe: włóknienie, utrata czynności'],
  tab=[['Cecha', 'Ostre', 'Przewlekłe'], ['mechanizm', 'proenzymy trawią tkankę', 'postępujące włóknienie'], ['skutek', 'poważne powikłania', 'utrata czynności']],
  klin='Ostre zapalenie: enzymy czynne w trzustce. Przewlekłe: włóknienie i utrata czynności.', str='357, 359')

# ---------------------------------------------------- miejsca w świecie
NOWE_MIEJSCE = 'komorka-trzustkowa'
MIEJSCA_KOMORKI = {
 'k-16-komorka-pecherzykowa': 'taras przy jądrze',
 'k-16-enzymy-trzustkowe': 'nad aparatem Golgiego',
 'k-16-droga-bialka': 'nad aparatem Golgiego, druga kuleczka',
 'k-16-ochrona-samotrawienie': 'wnęka w magazynie ziaren',
 'k-16-trzustka-regulacja': 'przy szczycie, obok komórki śródpęcherzykowej',
 'k-16-zapalenie-trzustki': 'wnęka w magazynie ziaren, druga kuleczka',
}
PRZENIESIONE = {   # id: (kraina, miejsce, swiat)
 'k-16-rak-trzustki': ('przewod-dodatkowy', {'typ': 'sciana', 'opis': 'Spokojne miejsce przy ścianie przewodu dodatkowego', 'swiat': 'dodatkowy', 'u': 0.4},
                       'Wąski przewód dodatkowy o gładkiej, jasnej ścianie; w jednym miejscu nabłonek jest ciemniejszy i nierówny.'),
}
NOWE_POLA = {
 'k-16-droga-bialka': {'zr': 'J', 'swiat': 'Nad jądrem stos wygiętych, złotych mis aparatu Golgiego, dalej blade wakuole ciemniejące w ziarna.'},
 'k-16-zapalenie-trzustki': {'zr': 'J', 'swiat': 'Magazyn świecących ziaren; jedno z nich pękło przed czasem i wokół niego ściany są postrzępione.'},
}
SWIATY = {
 'k-16-enzymy-trzustkowe': 'Za stosami Golgiego widać ciemniejące ziarna i gęsty, malinowy magazyn przy szczycie.',
 'k-16-komorka-pecherzykowa': 'Miasto równoległych tarasów szorstkiej siateczki z rzędami rybosomów wokół wielkiego, okrągłego jądra.',
 'k-16-ochrona-samotrawienie': 'Spokojna wnęka tuż przed szczytem komórki; z boku płynie jasna strużka wodorowęglanów.',
 'k-16-trzustka-regulacja': 'Wąski szczyt komórki przy świetle pęcherzyka; dobiegają tu pasma sygnałów i blade komórki śródpęcherzykowe.',
}
POLACZ = {
 'k-16-glowne-gruczoly-slinowe': ['k-16-slina-sklad', 'k-16-male-slinianki', 'k-16-przewody-slinianek'],
 'k-16-slina-czynnosc': ['k-16-iga-slina', 'k-16-suchosc-w-ustach'],
 'k-16-przewody-slinianek': ['k-16-przewody-prazkowane', 'k-16-glowne-gruczoly-slinowe'],
 'k-16-przewody-prazkowane': ['k-16-komorka-prazkowana', 'k-16-mitochondria-prazkow', 'k-16-wstawka-slinianki'],
 'k-16-wstawka-slinianki': ['k-16-przewody-prazkowane', 'k-16-wstawka-trzustki'],
 'k-16-komorki-surowicze': ['k-16-komorki-sluzowe', 'k-16-slinianka-przyuszna'],
 'k-16-slinianka-przyuszna': ['k-16-komorki-surowicze', 'k-16-trzustka-mieszana'],
 'k-16-mioepitelialne': ['k-16-slina-sklad', 'k-16-pecherzyk-trzustkowy'],
 'k-16-iga-slina': ['k-16-slina-czynnosc', 'k-16-male-slinianki'],
 'k-16-unerwienie-slinianek': ['k-16-suchosc-w-ustach', 'k-16-slina-czynnosc'],
 'k-16-komorka-prazkowana': ['k-16-mitochondria-prazkow', 'k-16-przewody-prazkowane'],
 'k-16-mitochondria-prazkow': ['k-16-komorka-prazkowana', 'k-16-przewody-prazkowane'],
 'k-16-suchosc-w-ustach': ['k-16-unerwienie-slinianek', 'k-16-slina-czynnosc'],
 'k-16-slina-sklad': ['k-16-komorki-surowicze', 'k-16-komorki-sluzowe', 'k-16-mioepitelialne'],
 'k-16-slinianka-podszczekowa': ['k-16-slinianka-podjezykowa', 'k-16-slinianka-przyuszna'],
 'k-16-komorki-sluzowe': ['k-16-komorki-surowicze', 'k-16-slina-sklad'],
 'k-16-male-slinianki': ['k-16-glowne-gruczoly-slinowe', 'k-16-iga-slina'],
 'k-16-slinianka-podjezykowa': ['k-16-slinianka-podszczekowa', 'k-16-komorki-sluzowe'],
 'k-16-trzustka': ['k-16-trzustka-mieszana', 'k-16-pecherzyk-trzustkowy'],
 'k-16-przewod-trzustkowy': ['k-16-sekretyna', 'k-16-przewody-wewnatrzplacikowe'],
 'k-16-rak-trzustki': ['k-16-trzustka', 'k-16-przewod-trzustkowy'],
 'k-16-sekretyna': ['k-16-trzustka-regulacja', 'k-16-wstawka-trzustki'],
 'k-16-przewody-wewnatrzplacikowe': ['k-16-wstawka-trzustki', 'k-16-przewod-trzustkowy'],
 'k-16-wstawka-trzustki': ['k-16-pecherzyk-trzustkowy', 'k-16-przewody-wewnatrzplacikowe'],
 'k-16-pecherzyk-trzustkowy': ['k-16-komorka-pecherzykowa', 'k-16-wstawka-trzustki'],
 'k-16-trzustka-mieszana': ['k-16-slinianka-przyuszna', 'k-16-pecherzyk-trzustkowy'],
 'k-16-komorka-pecherzykowa': ['k-16-droga-bialka', 'k-16-pecherzyk-trzustkowy'],
 'k-16-droga-bialka': ['k-16-komorka-pecherzykowa', 'k-16-enzymy-trzustkowe'],
 'k-16-enzymy-trzustkowe': ['k-16-droga-bialka', 'k-16-ochrona-samotrawienie'],
 'k-16-ochrona-samotrawienie': ['k-16-zapalenie-trzustki', 'k-16-enzymy-trzustkowe'],
 'k-16-trzustka-regulacja': ['k-16-sekretyna', 'k-16-droga-bialka'],
 'k-16-zapalenie-trzustki': ['k-16-ochrona-samotrawienie', 'k-16-trzustka'],
}
USUNIETE_E = {'k-16-torebka-slinianek', 'k-16-sluz-mucyny'}
USUNIETE_F = {'k-20-wyspy-gdzie', 'k-20-wyspa', 'k-20-komorki-a', 'k-20-komorki-d',
              'k-20-komorki-b', 'k-20-naczynia-wyspy', 'k-20-hormony-wyspy', 'k-20-krew-z-wyspy'}
NOWE_F = ['k-16-droga-bialka', 'k-16-zapalenie-trzustki']

KOLEJNOSC_POL = ['id', 'zr', 'kraina', 'miejsce', 't', 'la', 'en', 'kr', 'wi', 'punkty', 'tab', 'klin', 'str', 'preparat', 'polacz', 'swiat', 'zast']

def uloz(c):
    return {k_: c[k_] for k_ in KOLEJNOSC_POL if k_ in c} | {k_: v for k_, v in c.items() if k_ not in KOLEJNOSC_POL}

def zrob(c):
    i = c['id']
    n = K[i]
    for key, val in n.items():
        if key == 'tab' and val is None:
            c.pop('tab', None)
        else:
            c[key] = val
    c['polacz'] = POLACZ[i]
    akap = c['wi'].split('\n\n')
    for idx, dop in DOPISKI.get(i, {}).items():
        akap[idx] += dop
    c['wi'] = '\n\n'.join(akap)
    c['kr'] = KR_NOWE.get(i, c['kr'])
    if i in MIEJSCA_KOMORKI:
        c['kraina'] = NOWE_MIEJSCE
        c['miejsce'] = {'typ': 'spokojne', 'opis': MIEJSCA_KOMORKI[i], 'swiat': NOWE_MIEJSCE}
    if i in SWIATY:
        c['swiat'] = SWIATY[i]
    if i in PRZENIESIONE:
        c['kraina'], c['miejsce'], c['swiat'] = PRZENIESIONE[i]
    return uloz(c)

for X, usun in (('E', USUNIETE_E), ('F', USUNIETE_F)):
    stare = json.load(open(os.path.join(N, f'karty_{X}.przed_karty3.json'), encoding='utf-8'))
    wynik = []
    for c in stare:
        if not c['id'].startswith('k-'):
            wynik.append(c)          # tabliczki z Bochenka bez zmian
            continue
        if c['id'] in usun:
            continue
        wynik.append(zrob(dict(c)))
    if X == 'F':
        for i in NOWE_F:
            c = {'id': i, **NOWE_POLA[i], 'preparat': None, 'zast': []}
            wynik.append(zrob(c))
    json.dump(wynik, open(os.path.join(TR, f'karty_{X}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(X, len(wynik), 'kart, w tym J:', sum(1 for c in wynik if c['id'].startswith('k-')))
