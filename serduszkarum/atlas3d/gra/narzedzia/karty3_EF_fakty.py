#!/usr/bin/env python3
# KARTY3-EF: spis faktów z Junqueiry, s. 351-360 (+ s. 334 o wyspach i s. 371 podsumowanie).
# Uruchom: python3 -I karty3_EF_fakty.py  ->  ../tresc2/fakty_EF.json
# Wiersz: (strona, gdzie, waga, poziom, karta, fakt)
#   karta: skrót z SKROTY, "-" = pominięte, "X" = inna część
import json, os

SKROTY = {
 # ślinianki
 'G':'k-16-glowne-gruczoly-slinowe', 'C':'k-16-slina-czynnosc', 'PM':'k-16-przewody-slinianek',
 'PP':'k-16-przewody-prazkowane', 'W':'k-16-wstawka-slinianki', 'KS':'k-16-komorki-surowicze',
 'PZ':'k-16-slinianka-przyuszna', 'MIO':'k-16-mioepitelialne', 'IGA':'k-16-iga-slina',
 'U':'k-16-unerwienie-slinianek', 'KP':'k-16-komorka-prazkowana', 'MIT':'k-16-mitochondria-prazkow',
 'SU':'k-16-suchosc-w-ustach', 'SK':'k-16-slina-sklad', 'PZS':'k-16-slinianka-podszczekowa',
 'SL':'k-16-komorki-sluzowe', 'MA':'k-16-male-slinianki', 'PJ':'k-16-slinianka-podjezykowa',
 # trzustka
 'T':'k-16-trzustka', 'PT':'k-16-przewod-trzustkowy', 'RAK':'k-16-rak-trzustki',
 'REG':'k-16-trzustka-regulacja', 'SEK':'k-16-sekretyna', 'WEW':'k-16-przewody-wewnatrzplacikowe',
 'OCH':'k-16-ochrona-samotrawienie', 'EN':'k-16-enzymy-trzustkowe', 'WST':'k-16-wstawka-trzustki', 'KPT':'k-16-komorka-pecherzykowa',
 'PECH':'k-16-pecherzyk-trzustkowy', 'MIX':'k-16-trzustka-mieszana', 'DB':'k-16-droga-bialka',
 'ZAP':'k-16-zapalenie-trzustki',
}

S = []   # ślinianki
T = []   # trzustka
I = []   # inne narządy

def s(*a): S.append(a)
def t(*a): T.append(a)
def i(*a): I.append(a)

# ---------------- s. 351
i('351','wstęp',2,'P0','X','Narządami towarzyszącymi przewodowi pokarmowemu są duże ślinianki, trzustka, wątroba i pęcherzyk żółciowy.')
i('351','wstęp',3,'P0','X','Wytwory tych narządów pomagają przesuwać i trawić pokarm.')
s('351','wstęp',2,'P1','-','Główne zadanie ślinianek: zwilżanie i smarowanie pokarmu oraz śluzówki jamy ustnej.')
s('351','wstęp',2,'P1','-','Amylaza śliny rozpoczyna trawienie węglowodanów.')
s('351','wstęp',1,'P3','C','Lipaza śliny rozpoczyna trawienie lipidów.')
s('351','wstęp',1,'P2','-','Ślinianki wydzielają lizozym jako nieswoisty czynnik odporności.')
s('351','wstęp',1,'P3','C','Nieswoistym składnikiem odpornościowym śliny jest też laktoferyna.')
i('351','wstęp',2,'P0','X','Trzustka wydziela enzymy trawienne działające w jelicie cienkim oraz hormony przemiany materii.')
i('351','wstęp',2,'P1','X','Żółć powstaje w wątrobie, a jest przechowywana i zagęszczana w pęcherzyku.')
i('351','wstęp',2,'P2','X','Wątroba uczestniczy w przemianie cukrów i białek, unieczynnia toksyny i leki, tworzy większość białek osocza.')
s('351','tekst',2,'P1','-','Ślina pochodzi z gruczołów egzokrynnych i pełni funkcje trawienne, smarujące i ochronne.')
s('351','tekst',1,'P3','C','Prawidłowe pH śliny wynosi 6,5–6,9.')
s('351','tekst',2,'P3','C','Takie pH pozwala ślinie pełnić rolę buforu.')
s('351','tekst',3,'P3','-','U niektórych gatunków ślina chłodzi ciało przez parowanie (termoregulacja).')
s('351','tekst',2,'P1','-','Są trzy pary dużych ślinianek: przyuszne, podżuchwowe i podjęzykowe.')
s('351','tekst',2,'P3','MA','Poza dużymi są liczne drobne gruczoły ślinowe w błonie śluzowej całej jamy ustnej.')
s('351','tekst',1,'P4','G','Drobne gruczoły dają ok. 10% całej objętości śliny.')
s('351','ramka kliniczna',1,'P4','SU','Za mała produkcja śliny daje suchość w ustach, czyli kserostomię.')
s('351','ramka kliniczna',1,'P4','SU','Kserostomię może spowodować zakażenie wirusem świnki.')
s('351','ramka kliniczna',1,'P4','SU','Kserostomię może spowodować napromieniowanie ślinianek.')
s('351','ramka kliniczna',1,'P4','SU','Kserostomia bywa działaniem ubocznym leków, np. przeciwhistaminowych.')
s('351','tekst',2,'P3','-','Każdą dużą śliniankę otacza torebka z tkanki łącznej.')
s('351','tekst',2,'P3','-','Miąższ to jednostki wydzielnicze w płacikach i rozgałęziony system przewodów.')
s('351','tekst',2,'P3','-','Płaciki oddzielają przegrody z tkanki łącznej.')
s('351','tekst',1,'P3','SK','To, czy wydzielina jest surowicza, mieszana czy śluzowa, zależy od zawartości mucyny (glikoproteiny).')
s('351','tekst',1,'P3','PZ','Przyusznica daje ślinę surowiczą i wodnistą.')
s('351','tekst',1,'P3','SK','Ślinianki podżuchwowe i podjęzykowe dają wydzielinę śluzowo-surowiczą.')
s('351','tekst',1,'P3','SK','Mniejsze gruczoły ślinowe dają wydzielinę głównie śluzową.')
s('351','tekst',2,'P3','PP','Komórki przewodów wyprowadzających modyfikują ślinę.')
s('351','tekst',1,'P3','PP','Komórki przewodów resorbują ze śliny duże ilości jonów Na+.')
s('351','tekst',1,'P4','PP','Komórki przewodów resorbują ze śliny duże ilości jonów Cl−.')
s('351','tekst',1,'P4','PP','Do śliny dodawane są niektóre czynniki wzrostu.')
s('351','tekst',2,'P4','PP','Do śliny dodawane są też enzymy trawienne.')
s('351','tekst',1,'P3','SK','Ślinowe jednostki wydzielnicze tworzą trzy typy komórek nabłonka: surowicze, śluzowe i mioepitelialne.')
s('351','tekst',2,'P3','KS','Komórki surowicze to spolaryzowane komórki wydzielające białka.')
s('351','tekst',2,'P3','KS','Komórka surowicza ma zwykle kształt piramidalny.')
s('351','tekst',2,'P3','KS','Komórka surowicza ma okrągłe jądro.')
s('351','tekst',2,'P4','KS','Komórka surowicza ma dobrze barwiącą się siateczkę śródplazmatyczną szorstką.')
s('351','tekst',2,'P3','KS','Komórka surowicza ma ziarnistości wydzielnicze w części wierzchołkowej.')
s('351','tekst',1,'P4','KS','Wierzchołki komórek surowiczych spinają obwódki zamykające i zwierające.')
s('351–353','tekst',1,'P3','KS','Komórki surowicze tworzą kulisty pęcherzyk (acinus) o bardzo małym świetle.')

# ---------------- s. 352 (ryc. 16-1, 16-2)
s('352','ryc. 16-1',2,'P3','G','Trzy pary dużych ślinianek razem dają ok. 90% śliny.')
s('352','ryc. 16-1',3,'P3','G','Wszystkie ślinianki razem wytwarzają 0,75–1,50 l śliny na dobę.')
s('352','ryc. 16-1',3,'P3','-','Przewód przyusznicy przechodzi przez mięsień żwacz.')
s('352','ryc. 16-1',3,'P3','-','Ślinianka podjęzykowa ma kilka przewodów.')
s('352','ryc. 16-1',3,'P3','-','Na rycinie obok dużych ślinianek podpisano mięsień żuchwowo-gnykowy.')
s('352','ryc. 16-2',3,'P4','-','Jądra komórek cewek śluzowych mają skondensowaną chromatynę.')
s('352','ryc. 16-2',3,'P4','PZ','Między komórkami pęcherzyka surowiczego biegną międzykomórkowe kanaliki wydzielnicze.')
s('352','ryc. 16-2',1,'P3','W','Krótkie wstawki wyściela niski nabłonek sześcienny.')
s('352','ryc. 16-2',2,'P3','KP','Przewody prążkowane zbudowane są z walcowatych komórek transportujących jony.')
s('352','ryc. 16-2',3,'P3','MIO','Komórki mioepitelialne otaczają pęcherzyk surowiczy.')

# ---------------- s. 353 (ryc. 16-3 i tekst)
s('353','ryc. 16-3',1,'P3','PZ','Przyusznica składa się całkowicie z pęcherzyków surowiczych.')
s('353','ryc. 16-3',2,'P3','PZ','Komórki przyusznicy trzymają amylazę i inne białka w ziarnistościach.')
s('353','ryc. 16-3',3,'P4','-','Tkanka łączna przyusznicy często zawiera komórki tłuszczowe.')
s('353','ryc. 16-3',3,'P3','-','Na mikrofotografiach przyusznicy widać wstawkę i przewód prążkowany, lepiej prążkowany w HE.')
s('353','tekst',2,'P2','-','Komórki surowicze wydzielają enzymy i inne białka.')
s('353','tekst',2,'P3','SL','Komórki śluzowe są nieco bardziej walcowate od surowiczych.')
s('353','tekst',1,'P3','SL','Jądro komórki śluzowej jest bardziej spłaszczone i leży przy podstawie.')
s('353','tekst',1,'P3','SL','Wierzchołkowe ziarnistości komórek śluzowych zawierają hydrofilne mucyny.')
s('353','tekst',2,'P2','-','Mucyny dają ślinie właściwości smarujące.')
s('353','tekst',1,'P4','SL','Przez mucyny komórki śluzowe słabo barwią się w rutynowych preparatach.')
s('353','tekst',1,'P3','SL','Komórki śluzowe tworzą najczęściej walcowate cewki, a nie pęcherzyki.')
s('353','tekst',1,'P3','SK','Gruczoły mieszane mają jednostki cewkowo-pęcherzykowe dające śluz i wydzielinę surowiczą.')
s('353','tekst',1,'P4','MIO','Komórki mioepitelialne leżą wewnątrz błony podstawnej pęcherzyków, cewek i bliższych odcinków przewodów.')
s('353','tekst',1,'P4','MIO','Mioepitelialne to małe, spłaszczone komórki z kilkoma kurczliwymi wypustkami wokół jednostek lub przewodów.')
s('353','tekst',1,'P4','MIO','Skurcz mioepitelium jest ważny dla transportu wydzieliny do przewodów i w ich obrębie.')
s('353','ramka kliniczna',1,'P3','SU','Ślinotok (nadmiar śliny) towarzyszy nudnościom.')
s('353','ramka kliniczna',1,'P4','SU','Ślinotok towarzyszy stanom zapalnym jamy ustnej.')
s('353','ramka kliniczna',1,'P3','SU','Ślinotok towarzyszy zakażeniu wirusem wścieklizny.')
s('353','tekst',1,'P3','W','Pęcherzyki i cewki śluzowe oddają wydzielinę do krótkich wstawek.')

# ---------------- s. 354
s('354','tekst',1,'P3','W','Kilka wstawek łączy się w przewód prążkowany.')
s('354','tekst',2,'P4','KP','Komórki przewodów prążkowanych są bardziej walcowate niż komórki wstawek.')
s('354','tekst',1,'P4','KP','Komórki prążkowane mają wiele fałdów błony podstawno-bocznej.')
s('354','tekst',1,'P4','MIT','W fałdach leżą liczne, ustawione w szeregi mitochondria.')
s('354','tekst',1,'P3','MIT','W mikroskopie świetlnym widać delikatne prążki u podstawy, biegnące promieniście ku jądrom.')
s('354','tekst',1,'P3','PP','Przewody prążkowane resorbują Na+ z pierwotnej wydzieliny (śliny pierwotnej).')
s('354','tekst',2,'P4','KP','Sfałdowane błony z transporterami jonów mają dużą powierzchnię, co przyspiesza transcytozę jonów.')
s('354','tekst',1,'P4','MIT','Ślina po przejściu przez przewody prążkowane jest lekko hipotoniczna.')
s('354','tekst',1,'P3','IGA','Plazmocyty wokół małych przewodów wewnątrzpłacikowych uwalniają IgA.')
s('354','tekst',1,'P4','IGA','IgA tworzy kompleks z komponentą sekrecyjną.')
s('354','tekst',1,'P4','IGA','Komponentę sekrecyjną tworzą komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych.')
s('354','tekst',2,'P3','IGA','Komórki te przenoszą kompleks do śliny, gdzie broni przed określonymi patogenami jamy ustnej.')
s('354','tekst',2,'P4','PM','Przewody z płacików uchodzą do międzypłacikowych o coraz większych rozmiarach.')
s('354','tekst',2,'P4','PM','Ściana przewodów międzypłacikowych ma coraz grubszą warstwę tkanki łącznej.')
s('354','tekst',1,'P4','PM','Nabłonek międzypłacikowych jest różny: jednowarstwowy lub wielowarstwowy sześcienny albo walcowaty oraz wielorzędowy.')
s('354','tekst',2,'P4','PM','Te typy nabłonka są rozmieszczone bez wyraźnego wzoru.')
s('354','tekst',2,'P4','PM','Ta różnorodność może wynikać z różnych funkcji komórek.')
s('354','tekst',2,'P4','PM','W ścianie są komórki czynnie resorbujące jony.')
s('354','tekst',1,'P4','PM','W ścianie są komórki wydzielające mucyny i inne białka.')
s('354','tekst',1,'P4','PM','W ścianie przewodów są komórki enteroendokrynne.')
s('354','tekst',1,'P4','PM','W ścianie przewodów są podstawne komórki macierzyste.')
s('354','tekst',2,'P4','PM','Wszystkie te typy komórek spotyka się w silnie rozgałęzionych przewodach o małej średnicy.')
s('354','tekst',1,'P3','G','Tuż przed ujściem główny przewód każdego gruczołu ma nabłonek wielowarstwowy płaski nierogowaciejący.')
s('354','tekst',2,'P4','-','Naczynia i nerwy wchodzą przez wnękę dużej ślinianki i rozgałęziają się w płacikach.')
s('354','tekst',2,'P4','-','Części wydzielnicze i przewody płacika otacza bogaty splot naczyniowy i nerwowy.')
s('354','tekst',1,'P4','U','Włośniczki wokół jednostek wydzielniczych dostarczają płyn potrzebny do tworzenia śliny.')
s('354','tekst',2,'P2','-','Wydzielanie śliny pobudza autonomiczny układ nerwowy.')
s('354','tekst',2,'P2','-','Pobudzenie przywspółczulne wywołuje zwykle zapach lub smak jedzenia.')
s('354','tekst',1,'P4','U','Przywspółczulne pobudzenie daje ślinę obfitą i wodnistą, o małej zawartości składników organicznych.')
s('354','tekst',2,'P2','-','Pobudzenie współczulne hamuje takie wydzielanie.')
s('354','tekst',3,'P2','-','Hamowanie współczulne daje suchość w ustach w lęku.')
s('354','tekst',2,'P2','-','Przyusznice leżą na policzku w pobliżu ucha.')
s('354','tekst',1,'P3','PZ','Przyusznica to rozgałęziony gruczoł surowiczy z samych pęcherzyków surowiczych.')
s('354','tekst',1,'P3','PZ','Komórki surowicze przyusznicy obficie wydzielają α-amylazę, która zaczyna hydrolizę węglowodanów.')
s('354','tekst',1,'P4','PZ','Przyusznica wydziela białka bogate w prolinę o działaniu przeciwdrobnoustrojowym.')
s('354','tekst',3,'P4','-','Przyusznica wydziela też inne białka ochronne.')
s('354','tekst',1,'P4','PZS','Ślinianki podżuchwowe wytwarzają dwie trzecie objętości śliny.')
s('354','tekst',1,'P4','PZS','Podżuchwowa to rozgałęziony gruczoł cewkowo-pęcherzykowy.')
s('354','tekst',1,'P3','PZS','W podżuchwowej przeważają pęcherzyki surowicze, ale jest wiele jednostek mieszanych.')
s('354','tekst',1,'P3','PZS','W jednostkach mieszanych komórki surowicze leżą na dalszym końcu krótkiej cewki śluzowej.')
s('354','tekst',1,'P3','PZS','Skupienie surowicze na końcu cewki ma często kształt półksiężyca (półksiężyc surowiczy).')
s('354','tekst',2,'P4','PZS','Komórki surowicze podżuchwowej wydzielają też α-amylazę i białka bogate w prolinę.')
s('354','tekst',1,'P3','PZS','Komórki surowicze podżuchwowej wydzielają lizozym, który hydrolizuje ściany bakterii.')
s('354','tekst',1,'P3','PJ','Ślinianka podjęzykowa jest najmniejsza z dużych.')
s('354','tekst',1,'P4','PJ','Podjęzykowa to rozgałęziony gruczoł cewkowo-pęcherzykowy.')
s('354–355','tekst',1,'P3','PJ','W podjęzykowej dominują cewki śluzowe, a głównym produktem jest śluz.')

# ---------------- s. 355 (ryc. 16-5 i tekst)
s('355','tekst',1,'P4','PJ','Nieliczne komórki surowicze podjęzykowej dodają amylazę i lizozym.')
s('355','ryc. 16-5',2,'P3','PZS','Podżuchwowa jest mieszana, surowiczo-śluzowa, z przewagą komórek surowiczych.')
s('355','ryc. 16-5',3,'P4','PZS','Półksiężyce surowicze są częściowo artefaktem: komórki śluzowe nierówno pęcznieją przy obróbce skrawka.')
s('355','ryc. 16-5',3,'P3','-','W HE pęcherzyki surowicze barwią się dobrze, a komórki śluzowe blado.')
s('355','ryc. 16-5',3,'P4','-','Małe przewody wewnątrzpłacikowe odprowadzają wydzielinę z płacika.')
s('355','ryc. 16-5',3,'P4','-','W preparacie podjęzykowej widać małe przewody wewnątrzpłacikowe i włókna poprzecznie prążkowane języka.')
s('355','tekst',1,'P4','MA','Drobne gruczoły ślinowe nie mają torebki.')
s('355','tekst',2,'P4','MA','Mają krótkie przewody uchodzące do jamy ustnej.')
s('355','tekst',2,'P4','MA','Leżą w błonie śluzowej i podśluzowej całej jamy ustnej.')
s('355','tekst',1,'P3','MA','Drobne gruczoły są zwykle śluzowe.')
s('355','tekst',1,'P4','MA','Wyjątkiem są małe gruczoły surowicze u podstawy brodawek okolonych.')
s('355','tekst',2,'P4','MA','W drobnych gruczołach są plazmocyty uwalniające IgA.')

# ---------------- s. 371 (podsumowanie)
s('371','podsumowanie',1,'P3','SK','Komórki surowicze układają się w okrągłe lub owalne pęcherzyki, śluzowe w wydłużone cewki.')
s('371','podsumowanie',2,'P4','PJ','W podjęzykowej niektóre cewki śluzowe mają półksiężyce surowicze.')
s('371','podsumowanie',1,'P4','PM','Kolejność dróg: wstawki, prążkowane, międzypłacikowe, wewnątrzpłatowe, międzypłatowe, końcowe przewody wydzielnicze.')
s('371','podsumowanie',1,'P4','PP','Przewody prążkowane mają nabłonek jednowarstwowy walcowaty.')
s('371','podsumowanie',2,'P4','KP','Komórki prążkowane są wyspecjalizowane w reabsorpcji elektrolitów z wydzieliny.')

# ryc. 16-4 i 16-6 (mikrofotografie EM i SEM)
s('354','ryc. 16-4',3,'P4','SL','W EM ziarnistości śluzowe są duże i hydrofilne, podobne do ziaren komórek kubkowych.')
s('354','ryc. 16-4',3,'P4','KS','W EM ziarnistości surowicze są małe i elektronowo gęste.')
s('356','ryc. 16-6',3,'P4','KP','Szczytowe końce komórek prążkowanych łączą się przy małym świetle splatającymi się fałdami błon.')
s('356','ryc. 16-6',3,'P4','KP','Fałdy błony są najlepiej rozwinięte w części podstawnej komórki.')
s('356','ryc. 16-6',3,'P4','KP','Fałdy błon sąsiednich komórek prążkowanych zazębiają się ze sobą (SEM podstaw).')

# =================== TRZUSTKA
t('355','tekst',2,'P2','-','Trzustka jest gruczołem mieszanym: daje enzymy trawienne i hormony.')
t('355','tekst',3,'P2','-','Trzustka jest narządem wydłużonym.')
t('355','tekst',2,'P3','T','Trzustka leży pozaotrzewnowo.')
t('355','tekst',2,'P3','T','Duża głowa leży przy dwunastnicy, a na lewo od niej węższy trzon i ogon.')
t('355','tekst',2,'P3','T','Trzustka ma cienką torebkę z tkanki łącznej.')
t('355','tekst',2,'P3','T','Przegrody od torebki otaczają większe naczynia i przewody oraz dzielą miąższ na płaciki.')
t('355','tekst',2,'P4','MIX','Pęcherzyki wydzielnicze są otoczone błoną podstawną.')
t('356','tekst',1,'P4','MIX','Błonę podstawną podtrzymuje tylko delikatna osłonka z włókien siateczkowych i gęsta sieć włośniczek.')
t('356','tekst',1,'P3','T','Czynność wewnątrzwydzielniczą pełnią głównie mniejsze komórki zebrane w wyspy trzustkowe (Langerhansa).')
t('356','tekst',1,'P4','T','Komórki wysp są podobne do komórek enteroendokrynnych.')
t('356','tekst',2,'P4','-','Wyspy mają różną wielkość.')
t('356','ramka kliniczna',1,'P4','RAK','Rak trzustki to zwykle nowotwór z komórek przewodów.')
t('356','ramka kliniczna',1,'P4','RAK','Może powstać w każdej części gruczołu, najczęściej w głowie, przy dwunastnicy.')
t('356','ramka kliniczna',2,'P4','RAK','Zwykle nie daje objawów, dopóki guz i przerzuty nie są bardzo zaawansowane.')
t('356','ramka kliniczna',2,'P3','RAK','Wczesne wykrycie jest rzadkie, a śmiertelność wysoka.')
t('356','ramka kliniczna',1,'P4','RAK','Przerzutom może sprzyjać skąpa tkanka łączna wokół przewodów i naczyń.')
t('356','tekst',2,'P2','-','Enzymy trawienne wytwarzają komórki części zewnątrzwydzielniczej.')
t('356','tekst',2,'P3','T','Część zewnątrzwydzielnicza jest większa od wewnątrzwydzielniczej.')
t('356','tekst',2,'P3','MIX','Histologicznie część zewnątrzwydzielnicza przypomina śliniankę przyuszną.')
t('356','tekst',1,'P3','MIX','W trzustce nie ma przewodów prążkowanych.')
t('356','tekst',1,'P3','MIX','W przyusznicy nie ma wysp dokrewnych.')
t('356','tekst',1,'P4','PECH','Pęcherzyk trzustki tworzy kilka lub kilkanaście komórek surowiczych wokół bardzo małego światła.')
t('356','tekst',1,'P4','PECH','Pęcherzyki trzustki nie mają komórek mioepitelialnych.')
t('356','tekst',1,'P3','KPT','Komórki pęcherzyka są spolaryzowane, z okrągłymi jądrami przy podstawie.')
t('356','tekst',1,'P3','EN','W części szczytowej mają liczne ziarna zymogenu, co jest cechą komórek wydzielających białka.')
t('356','tekst',1,'P4','WST','Każdy pęcherzyk opróżnia krótki przewód, czyli wstawka.')
t('356','tekst',1,'P4','WST','Wstawkę wyściela nabłonek jednowarstwowy płaski lub niski sześcienny.')
t('356','tekst',1,'P4','PECH','Początkowe komórki wstawki wnikają do światła pęcherzyka jako małe, blade komórki śródpęcherzykowe.')
t('356','tekst',1,'P4','PECH','Komórki śródpęcherzykowe występują tylko w trzustce.')
t('356','tekst',1,'P4','WST','Komórki wstawki wydzielają dużo płynu bogatego w HCO3−.')
t('356','tekst',1,'P4','WST','Ten płyn alkalizuje i przenosi enzymy hydrolityczne z pęcherzyków.')
t('356','tekst',2,'P4','WST','Wstawki łączą się w przewody wewnątrzpłacikowe i większe międzypłacikowe.')
t('356–357','tekst',2,'P4','PT','Walcowate komórki przewodów międzypłacikowych stopniowo rosną ku przewodowi głównemu.')
t('357','tekst',2,'P3','PT','Główny przewód trzustkowy biegnie przez całą długość gruczołu.')
t('357','ryc. 16-7',3,'P3','-','Na rycinie są dwa przewody trzustkowe: główny i dodatkowy.')
t('357','ryc. 16-7',3,'P3','-','Na rycinie przewód trzustkowy i żółciowy wspólny schodzą się w bańce przy brodawce większej.')
t('357','ryc. 16-7',3,'P3','-','Na rycinie widać zgięcie dwunastniczo-czcze pod trzustką.')
t('357','tekst',1,'P3','PT','Część zewnątrzwydzielnicza daje ok. 1,5 l zasadowego soku na dobę.')
t('357','tekst',3,'P0','-','Sok trzustkowy trafia bezpośrednio do dwunastnicy.')
t('357','tekst',2,'P2','-','HCO3− zobojętnia kwaśną treść z żołądka i tworzy zasadowe pH dla enzymów.')
t('357','tekst',1,'P2','-','Enzymy trzustki to proteazy, α-amylaza, lipazy i nukleazy (DNA-aza, RNA-aza).')
t('357','tekst',1,'P2','-','Proteazy wypływają jako nieczynne zymogeny: trypsynogen, chymotrypsynogen, prokarboksypeptydazy.')
t('357','tekst',1,'P4','EN','Zymogenami trzustki są też proelastaza i kalikreinogen.')
t('357','tekst',1,'P2','-','Enteropeptydaza w dwunastnicy przecina trypsynogen i powstaje trypsyna.')
t('357','tekst',1,'P2','-','Trypsyna uruchamia kaskadowo pozostałe proteazy.')
t('357','tekst',1,'P3','OCH','Pierwsza ochrona przed samotrawieniem: proteazy są aktywowane dopiero w dwunastnicy.')
t('357','tekst',1,'P4','EN','Druga ochrona: inhibitor trypsyny trafia do tych samych ziaren co trypsynogen.')
t('357','tekst',1,'P4','OCH','Trzecia ochrona: HCO3− z komórek śródpęcherzykowych i wstawek podnosi pH i utrzymuje enzymy nieczynne.')
t('358','ryc. 16-8',3,'P4','WEW','Większe przewody wewnątrzpłacikowe wyściela nabłonek jednowarstwowy walcowaty.')
t('358','ryc. 16-8',3,'P3','-','Przewody i naczynia leżą w tkance łącznej, która tworzy też torebkę i przegrody.')
t('358','ryc. 16-8',3,'P3','-','Wyspy są otoczone licznymi pęcherzykami surowiczymi.')
t('358','ryc. 16-9',3,'P4','-','Między pęcherzykami jest mało tkanki łącznej, z fibroblastami.')
t('358','ryc. 16-9',3,'P4','SEK','Płyn bogaty w HCO3− nawadnia, przepłukuje i alkalizuje wydzielinę pęcherzyków.')
t('358','ryc. 16-9',2,'P4','SEK','Na sekretynę obficie wydzielają płyn komórki śródpęcherzykowe i komórki wstawek.')
t('359','ryc. 16-10',2,'P4','KPT','Komórka pęcherzykowa ma piramidalny kształt.')
t('359','ryc. 16-10',2,'P3','KPT','Jądro otacza cytoplazma pełna cystern szorstkiej siateczki.')
t('359','ryc. 16-10',3,'P4','DB','Aparat Golgiego leży po szczytowej stronie jądra.')
t('359','ryc. 16-10',3,'P4','DB','Przy Golgim są wakuole zagęszczające wydzielinę i liczne ziarna z zymogenem.')
t('359','ryc. 16-10',3,'P4','DB','Małe światło pęcherzyka zawiera białka świeżo uwolnione przez egzocytozę.')
t('359','ryc. 16-10',2,'P3','REG','CCK uwalniają komórki enteroendokrynne dwunastnicy, gdy dociera tam pokarm z żołądka.')
t('359','ramka kliniczna',1,'P4','ZAP','W ostrym zapaleniu proenzymy aktywują się w samej trzustce i mogą ją trawić.')
t('359','ramka kliniczna',1,'P4','ZAP','Ostre zapalenie może prowadzić do bardzo poważnych powikłań.')
t('359','ramka kliniczna',1,'P4','ZAP','Przyczyny ostrego zapalenia: zakażenie, kamienie żółciowe, alkoholizm, narkotyki, uraz.')
t('359','ramka kliniczna',1,'P4','ZAP','Przewlekłe zapalenie może dawać postępujące włóknienie i utratę czynności.')
t('359','tekst',1,'P3','REG','Wydzielanie zewnętrzne regulują głównie dwa hormony polipeptydowe z komórek enteroendokrynnych jelita cienkiego.')
t('359','tekst',1,'P3','REG','CCK pobudza komórki pęcherzykowe do wydzielania enzymów.')
t('359','tekst',1,'P3','SEK','Sekretyna pobudza komórki przewodów do wydzielania wody i HCO3−.')
t('359','tekst',1,'P4','REG','Włókna przywspółczulne pobudzają zarówno komórki pęcherzyków, jak i przewodów.')
t('371','podsumowanie',2,'P4','T','Wyspy są rozproszone w części zewnątrzwydzielniczej, która stanowi znaczną większość masy narządu.')
t('371','podsumowanie',2,'P4','DB','Komórka pęcherzykowa ma liczne kompleksy Golgiego i obfitą siateczkę szorstką.')
t('371','podsumowanie',2,'P4','KPT','Komórka pęcherzykowa ma duże jądro u podstawy.')
t('371','podsumowanie',2,'P4','EN','Ziarna zymogenu leżą w wąskim, szczytowym końcu komórki.')
t('371','podsumowanie',1,'P4','WST','Wstawki to najmniejsze przewody trzustki, zaczynające się komórkami śródpęcherzykowymi.')
t('334','tab. 15-1',1,'P3','T','Komórki D, obecne także w wyspach, wydzielają somatostatynę.')
t('334','tab. 15-1',2,'P4','T','Somatostatyna komórek D hamuje wydzielanie pobliskich komórek układu rozproszonego (DNES).')
t('334','tab. 15-1',2,'P3','REG','CCK z komórek I jelita cienkiego: enzymy trzustki i skurcz pęcherzyka; hamuje wydzielanie HCl.')
t('334','tab. 15-1',2,'P3','SEK','Sekretyna z komórek S jelita cienkiego: woda i HCO3− w trzustce i pęcherzyku.')
t('334','tab. 15-1',2,'P3','SEK','Sekretyna hamuje też wydzielanie HCl i opróżnianie żołądka.')

# ---------------- s. 360 (wątroba – inna część)
for f, w, p in [
 ('W zdrowej wątrobie zbita tkanka łączna jest głównie w przestrzeniach wrotnych.',1,'P4'),
 ('W marskości włóknienie i mnożenie fibroblastów i komórek gwiaździstych wychodzi poza przestrzenie wrotne.',1,'P4'),
 ('Wątroba to największy narząd wewnętrzny: ok. 1,5 kg, 2% masy ciała.',1,'P3'),
 ('Wątroba ma dwa duże i dwa mniejsze płaty, pokryte torebką i mezotelium.',2,'P3'),
 ('Do wnęki wchodzą żyła wrotna i tętnica wątrobowa; wychodzą żyła wątrobowa, chłonne i przewód wątrobowy.',1,'P3'),
 ('ok. 75% krwi daje żyła wrotna, 25% tętnica wątrobowa.',1,'P3'),
 ('Hepatocyty wydzielają białka osocza, robią glukoneogenezę, detoksykują i deaminują aminokwasy.',1,'P2'),
 ('Wątroba magazynuje glukozę, triglicerydy, witaminę A (komórki gwiaździste) i żelazo (ferrytyna).',1,'P3'),
 ('Komórki Kupffera usuwają zużyte erytrocyty.',1,'P3'),
 ('Hepatocyty są duże, często dwujądrzaste, ok. połowa poliploidalna.',1,'P4'),
 ('Płaciki mają ok. 0,7 × 2 mm i od trzech do sześciu przestrzeni wrotnych z triadą.',2,'P3'),
]:
    i('360','tekst i ramka',w,p,'X',f)

def lista():
    out = []
    n = 0
    for narzad, src in (('ślinianki', S), ('trzustka', T), ('inny narząd', I)):
        for (st, gdzie, waga, poziom, k, fakt) in src:
            n += 1
            karta = 'pominięte' if k == '-' else ('inna część' if k == 'X' else SKROTY[k])
            out.append({'id': f'EF-{n:03d}', 'str': st, 'fakt': fakt, 'gdzie': gdzie, 'waga': waga,
                        'poziom': poziom, 'karta': karta, 'narzad': narzad})
    return out

if __name__ == '__main__':
    out = lista()
    cel = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'tresc2', 'fakty_EF.json')
    json.dump(out, open(cel, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    from collections import Counter
    for nz in ('ślinianki', 'trzustka'):
        a = [f for f in out if f['narzad'] == nz]
        pom = [f for f in a if f['karta'] == 'pominięte']
        p02 = [f for f in pom if f['poziom'] in ('P0', 'P1', 'P2')]
        print(nz, 'faktów', len(a), 'pominięte', len(pom), f'{100*len(pom)/len(a):.1f}%', 'w tym P0-P2', len(p02))
    print('wszystkich', len(out), Counter(f['narzad'] for f in out))
    print('P0-P2 na karcie:', [f['id'] for f in out if f['karta'] not in ('pominięte', 'inna część') and f['poziom'] in ('P0','P1','P2')])
