# -*- coding: utf-8 -*-
# Pytania KARTY3-B. Fakty: numery J15-Bxxx
Q = []
def O(karta, f, trud, p, odp):
    Q.append(dict(karta=karta, typ='ocen', p=p, odp=[a[0] for a in odp], ok=[a[1] for a in odp], dlaczego=[a[2] for a in odp], trud=trud, f=f))
def K(karta, f, trud, p, odp, ef, ok):
    Q.append(dict(karta=karta, typ='kolokwium', p=p, odp=[a[0] for a in odp], ef=ef, ok=ok, dlaczego=[a[1] for a in odp], trud=trud, f=f))
def R(karta, f, trud, p, z, odp):
    Q.append(dict(karta=karta, typ='roznica', p=p, z=z, odp=[a[0] for a in odp], ok=[a[1] for a in odp], dlaczego=[a[2] for a in odp], trud=trud, f=f))
def W(karta, f, trud, p, odp, ok):
    Q.append(dict(karta=karta, typ='wyjatek', p=p, odp=[a[0] for a in odp], ok=ok, dlaczego=[a[1] for a in odp], trud=trud, f=f))
def L(karta, f, trud, p, odp, ok):
    Q.append(dict(karta=karta, typ='liczba', p=p, odp=[a[0] for a in odp], ok=ok, dlaczego=[a[1] for a in odp], trud=trud, f=f))
def S(karta, f, trud, p, odp):
    Q.append(dict(karta=karta, typ='kolejnosc', p=p, odp=[a[0] for a in odp], ok=list(range(len(odp))), dlaczego=[a[1] for a in odp], trud=trud, f=f))

AB, AC, AD, BC, BD, CD = ('%s i %s są poprawne' % (x[0], x[1]) for x in ('AB', 'AC', 'AD', 'BC', 'BD', 'CD'))
ALL, NONE = 'wszystkie są poprawne', 'wszystkie są niepoprawne'

# ---- przełyk: gruczoły i osłonka
k = 'k-przelyk-gruczoly'
K(k, [17, 18, 19, 20], 2, 'Które zdanie o gruczołach przełyku jest prawdziwe?', [
 ('Gruczoły przełykowe leżą w błonie podśluzowej i wydzielają śluz.', 'Prawda, to właśnie ich miejsce i produkt.'),
 ('Gruczoły przełykowe wpustowe leżą w błonie mięśniowej przy żołądku.', 'Leżą w błonie śluzowej, nie mięśniowej.'),
 ('Gruczoły przełykowe wpustowe wydzielają kwas solny.', 'Wydzielają śluz.'),
 ('Śluz gruczołów przełykowych trawi białka w świetle przełyku.', 'Śluz zwilża i chroni błonę śluzową.')], [BC, NONE], 0)
O(k, [34, 36, 257], 2, 'Oceń zdania o zewnętrznej warstwie przełyku.', [
 ('Błonę surowiczą ma tylko odcinek leżący w jamie otrzewnej.', True, 'Tylko ten dolny kawałek ma surowiczą.'),
 ('Przeważająca część przełyku jest okryta przydanką.', True, 'Większość otacza luźna tkanka łączna.'),
 ('Przydanka jest pokryta mezotelium.', False, 'Mezotelium pokrywa błonę surowiczą.'),
 ('Przydanka wtapia się w sąsiednie tkanki śródpiersia.', True, 'Nie ma ostrej granicy z otoczeniem.')])
L(k, [35], 2, 'Czego dotyczy długość 1–2 cm?', [
 ('Odcinka przełyku okrytego błoną surowiczą.', 'Tylko część w jamie otrzewnej ma surowiczą.'),
 ('Górnej części z mięśniami szkieletowymi.', 'Ona obejmuje około jedną trzecią długości.'),
 ('Szerokości wpustu żołądka.', 'Wpust ma od 1,5 do 3 cm.'),
 ('Całego przełyku w śródpiersiu.', 'Przydanka otacza znacznie dłuższy odcinek.')], 0)
R(k, [17, 19, 20], 2, 'Przypisz cechy do gruczołów przełyku.', ['przełykowe', 'przełykowe wpustowe'], [
 ('Leżą w błonie podśluzowej.', 0, 'To przełykowe.'),
 ('Tworzą duże skupiska blisko żołądka.', 1, 'To wpustowe.'),
 ('Wydzielają śluz.', 2, 'Oba rodzaje dają śluz.'),
 ('Należą do błony śluzowej.', 1, 'Wpustowe leżą w śluzówce.')])

# ---- przełyk: połykanie
k = 'k-przelyk-polykanie'
K(k, [30, 32, 33], 2, 'Jak zbudowana jest błona mięśniowa przełyku?', [
 ('Górna jedna trzecia ma wyłącznie mięśnie gładkie.', 'Na górze są wyłącznie włókna szkieletowe.'),
 ('Środkowa część ma tylko włókna szkieletowe.', 'W środku są oba rodzaje.'),
 ('Dolna jedna trzecia ma wyłącznie włókna szkieletowe.', 'Na dole są wyłącznie mięśnie gładkie.'),
 ('Górna jedna trzecia ma głównie mięśnie szkieletowe i trochę gładkich.', 'Górna ma wyłącznie szkieletowe.')], [AC, NONE], 5)
S(k, [30, 32, 33], 1, 'Ułóż od góry do dołu błonę mięśniową przełyku.', [
 ('Wyłącznie włókna szkieletowe.', 'To górna jedna trzecia.'),
 ('Włókna szkieletowe razem z gładkimi.', 'To odcinek środkowy.'),
 ('Wyłącznie mięśnie gładkie.', 'To dolna jedna trzecia.')])
O(k, [29, 31, 64, 65], 2, 'Oceń zdania o połykaniu.', [
 ('Końcową fazę prowadzi perystaltyka pod kontrolą autonomiczną.', True, 'Ten etap nie zależy od woli.'),
 ('Zmiana rodzaju mięśni wzdłuż przełyku jest nagła.', False, 'Przejście jest stopniowe.'),
 ('Włókna górnego odcinka przypominają te w języku.', True, 'To mięśnie szkieletowe.'),
 ('W części środkowej można zobaczyć włókna prążkowane i gładkie.', True, 'Oba rodzaje leżą tam razem.')])

# ---- refluks
k = 'k-przelyk-refluks'
S(k, [23, 24, 26, 27], 1, 'Ułóż kolejne etapy przy niewydolnym dolnym zwieraczu.', [
 ('Treść żołądkowa cofa się do przełyku.', 'Zwieracz się nie domyka.'),
 ('Przewlekła zgaga i nadżerki błony śluzowej.', 'To obraz choroby refluksowej.'),
 ('Metaplazja nabłonka płaskiego przy braku leczenia.', 'Zmienia się typ nabłonka.'),
 ('Przełyk Barretta.', 'Tak nazywa się stan po przemianie.')])
K(k, [21, 22, 26, 27], 2, 'Które zdanie o refluksie jest prawdziwe?', [
 ('Śluz przełyku w pełni chroni przed kwasem żołądkowym.', 'Ochrona jest słaba, nie pełna.'),
 ('Zarzucanie kwaśnej treści może powodować refluksowe zapalenie przełyku.', 'Prawda, albo zgagę.'),
 ('Przełyk Barretta to przemiana mięśni gładkich przełyku.', 'Dotyczy nabłonka błony śluzowej.'),
 ('Metaplazja powstaje tylko w leczonym GERD.', 'Grozi przy braku leczenia.')], [AC, NONE], 1)
O(k, [23, 24, 25], 2, 'Oceń zdania o GERD.', [
 ('Niewydolny dolny zwieracz może powodować przewlekłą zgagę.', True, 'To typowy początek choroby.'),
 ('Niewydolny górny zwieracz może powodować przewlekłą zgagę.', False, 'Chodzi o zwieracz dolny.'),
 ('GERD to skrót choroby refluksowej przełyku.', True, 'Tak brzmi nazwa.'),
 ('W GERD mogą powstać nadżerki błony śluzowej.', True, 'To ubytki od kwasu.')])

# ---- wpust: granica
k = 'k-wpust-granica'
K(k, [101, 258], 2, 'Co dzieje się na granicy przełyku i żołądka?', [
 ('Nabłonek walcowaty przechodzi w płaski wielowarstwowy w kierunku żołądka.', 'Kierunek jest odwrotny.'),
 ('Oba nabłonki przenikają się w długiej strefie pośredniej.', 'Zmiana jest nagła.'),
 ('Nabłonek płaski wielowarstwowy zmienia się nagle w jednowarstwowy walcowaty.', 'Prawda, to ostra granica.'),
 ('Zmienia się tylko mięśniówka, błona śluzowa pozostaje taka sama.', 'Przebudowuje się cała śluzówka.')], [AB, NONE], 2)
O(k, [72, 258, 53], 1, 'Oceń zdania o okolicy wpustu.', [
 ('Wpust to wąska strefa przejściowa między przełykiem a żołądkiem.', True, 'To pierwsza część żołądka.'),
 ('Po stronie żołądka nabłonek tworzy rozgałęzione gruczoły cewkowe.', True, 'Wpukla się w blaszkę właściwą.'),
 ('Cała błona śluzowa wyraźnie zmienia się na tej granicy.', True, 'Zmienia się nie tylko nabłonek.'),
 ('Po stronie przełyku przed granicą leży nabłonek walcowaty.', False, 'Tam jest płaski wielowarstwowy.')])
L(k, [54], 1, 'Jaką szerokość ma wpust?', [
 ('1,5–3 cm', 'To wartość z podręcznika.'),
 ('1–2 cm', 'Tyle ma odcinek przełyku z surowiczą.'),
 ('4–7 cm', 'Liczby 4–7 dotyczą dni życia komórek.'),
 ('10–15 cm', 'Wpust jest wąski.')], 0)

# ---- gruczoły wpustowe i odźwiernikowe
k = 'k-gruczoly-wpustowe'
K(k, [226, 227, 228, 256], 2, 'Które zdanie o gruczołach wpustowych i odźwiernikowych jest prawdziwe?', [
 ('Zawierają liczne komórki okładzinowe.', 'Nie mają komórek okładzinowych.'),
 ('Zawierają liczne komórki główne.', 'Nie mają komórek głównych.'),
 ('Mają krótki dołek i nierozgałęzioną część wydzielniczą.', 'Dołek jest długi, cewka rozgałęziona.'),
 ('Składają się głównie z komórek okładzinowych.', 'Prawie same komórki śluzowe.')], [AB, NONE], 5)
W(k, [56, 57, 227, 228], 1, 'Która cecha nie pasuje do gruczołów wpustowych?', [
 ('Obfite wydzielanie śluzu.', 'To ich główny produkt.'),
 ('Podobieństwo do gruczołów odźwiernikowych.', 'Mają zbliżoną histologię.'),
 ('Komórki główne w cewkach.', 'Komórek głównych tu nie ma.'),
 ('Spiralnie zwinięta część wydzielnicza.', 'Cewki są skręcone.')], 2)
R(k, [56, 227], 2, 'Przypisz cechy do gruczołów żołądka.', ['wpustowe i odźwiernikowe', 'dna i trzonu'], [
 ('Produkują przede wszystkim śluz.', 0, 'To końce żołądka.'),
 ('Uwalniają kwaśny sok.', 1, 'To dno i trzon.'),
 ('Nie mają komórek okładzinowych.', 0, 'Brak okładzinowych i głównych.'),
 ('Są gruczołami cewkowymi.', 2, 'Cewki występują w obu grupach.')])

# ---- śluz powierzchniowy
k = 'k-zoladek-nablonek'
K(k, [76, 77, 78], 2, 'Które zdanie o śluzie powierzchni żołądka jest prawdziwe?', [
 ('Jest cienki, łatwo spływa i ma mało wodorowęglanów.', 'Jest gruby, lepki i bogaty w HCO3-.'),
 ('Jest bogaty w jony chlorkowe.', 'Bogaty jest w wodorowęglany.'),
 ('Wydzielają go komórki okładzinowe.', 'Wydzielają go powierzchniowe komórki śluzowe.'),
 ('Jest gruby, przylega do nabłonka i zawiera dużo HCO3-.', 'Prawda, trzy cechy i jon.')], [BC, NONE], 3)
O(k, [76, 78, 157], 2, 'Oceń zdania o powierzchniowych komórkach śluzowych.', [
 ('Leżą tylko na powierzchni, nie w dołkach.', False, 'Wyściełają także dołki.'),
 ('Wychwytują część HCO3- od komórek okładzinowych.', True, 'Podnoszą nimi pH śluzu.'),
 ('Wydzielany śluz chroni przed żrącym sokiem.', True, 'To bariera ochronna.'),
 ('Ich śluz jest mniej zasadowy niż śluz szyjki.', False, 'Jest bardziej zasadowy.')])
W(k, [77, 78], 1, 'Która cecha nie opisuje śluzu przylegającego?', [
 ('Gruba warstwa.', 'Śluz jest gruby.'),
 ('Wodnista, rzadka konsystencja.', 'Jest bardzo lepki.'),
 ('Przyleganie do nabłonka.', 'Trzyma się komórek.'),
 ('Wodorowęglany w składzie.', 'Są w nim obecne.')], 1)

# ---- dołki
k = 'k-dolki-zoladkowe'
S(k, [74, 75, 81, 95], 1, 'Ułóż od światła w głąb błony śluzowej żołądka.', [
 ('Ujście dołka w świetle żołądka.', 'Dołek otwiera się do światła.'),
 ('Dołek żołądkowy.', 'To wpuklenie nabłonka.'),
 ('Cieśń lub szyjka z rozgałęzieniami.', 'Tu cewki się rozwidlają.'),
 ('Długie cewki gruczołów w blaszce właściwej.', 'Zajmują jej całą grubość.')])
K(k, [74, 81, 95], 2, 'Które zdanie o dołkach jest prawdziwe?', [
 ('Jest ich kilkaset i nie otwierają się do światła.', 'Są ich miliony i mają ujścia.'),
 ('Prowadzą do krótkich pęcherzyków w błonie podśluzowej.', 'Prowadzą do cewek w blaszce właściwej.'),
 ('Są ich miliony, a pod nimi leżą rozgałęzione gruczoły cewkowe.', 'Prawda.'),
 ('Gruczoły rozgałęziają się dopiero w błonie mięśniowej.', 'Rozgałęzienia są przy cieśni lub szyjce.')], [AD, NONE], 2)
L(k, [74], 1, 'Ile dołków żołądkowych ma błona śluzowa?', [
 ('Miliony.', 'Podręcznik mówi o milionach.'),
 ('Kilkadziesiąt.', 'To o wiele za mało.'),
 ('Około tysiąca.', 'Dołków jest dużo więcej.'),
 ('Tylko cztery, po jednym na część.', 'Cztery to liczba części żołądka.')], 0)

# ---- komórki śluzowe szyjki
k = 'k-szyjka-sluzowe'
K(k, [110, 116, 254], 3, 'Które zdanie o komórkach śluzowych szyjki jest prawdziwe?', [
 ('Są prekursorami komórek okładzinowych i dają silniej zasadowy śluz.', 'Są prekursorami powierzchniowych, śluz mniej zasadowy.'),
 ('Występują głównie w skupiskach i dają śluz mniej zasadowy.', 'Prawda.'),
 ('Występują wyłącznie pojedynczo u podstawy gruczołu.', 'Głównie w skupiskach, w szyjce.'),
 ('Są wyższe od powierzchniowych i mają spłaszczone jądra.', 'Są niższe, jądra mają okrągłe.')], [AC, NONE], 1)
R(k, [116, 254], 2, 'Przypisz cechy do dwóch rodzajów komórek śluzowych.', ['śluzowe szyjki', 'śluzowe powierzchniowe'], [
 ('Są niedojrzałymi prekursorami.', 0, 'Dojrzewają w drodze ku dołkom.'),
 ('Ich śluz jest bardziej zasadowy.', 1, 'To powierzchniowe.'),
 ('Wydzielają śluz.', 2, 'Oba rodzaje są śluzowe.'),
 ('Wyściełają dołki i światło.', 1, 'To powierzchniowe.'),
 ('Mają okrągłe jądra i są nieco niższe.', 0, 'To cechy komórek szyjki.')])
O(k, [110, 111, 112, 113, 115], 2, 'Oceń zdania o komórkach śluzowych szyjki.', [
 ('Wśród nich są komórki progenitorowe.', True, 'Jest ich tam wiele.'),
 ('Ziarnistości wydzielnicze mają przy szczycie.', True, 'Leżą w częściach szczytowych.'),
 ('Mogą leżeć pojedynczo wśród innych komórek.', True, 'Choć częściej tworzą skupiska.'),
 ('Są wyższe od komórek powierzchni żołądka.', False, 'Są nieco niższe.')])

# ---- cieśń
k = 'k-zoladek-ciesn'
L(k, [88], 1, 'Ile żyją powierzchniowe komórki śluzowe żołądka?', [
 ('4–7 dni.', 'Tyle podaje rozdział.'),
 ('4–7 godzin.', 'Liczymy w dniach, nie godzinach.'),
 ('4–7 tygodni.', 'Odnowa jest dużo szybsza.'),
 ('Tak długo jak komórki gruczołów.', 'Komórki gruczołów żyją znacznie dłużej.')], 0)
K(k, [82, 87, 89, 90], 3, 'Które zdanie o odnowie nabłonka żołądka jest prawdziwe?', [
 ('Komórki macierzyste leżą na dnie gruczołu.', 'Leżą w cieśni.'),
 ('Progenitory idące w górę dają komórki okładzinowe.', 'W górę idą powierzchniowe śluzowe.'),
 ('Komórki gruczołów żyją krócej niż powierzchniowe.', 'Żyją znacznie dłużej.'),
 ('Progenitory wędrujące w głąb różnicują się w komórki wydzielnicze.', 'Prawda.')], [AB, NONE], 3)
O(k, [82, 83, 84, 85, 86], 2, 'Oceń zdania o komórkach macierzystych żołądka.', [
 ('Leżą w cieśni między dołkiem a gruczołem.', True, 'To wąski odcinek.'),
 ('Dzielą się asymetrycznie.', True, 'Podział nie jest równy.'),
 ('Są pluripotencjalne.', True, 'Dają różne typy komórek.'),
 ('Dają tylko komórki śluzowe powierzchni.', False, 'Dają progenitory wszystkich komórek nabłonka.')])

# ---- gruczoły dna i trzonu
k = 'k-gruczoly-dna'
K(k, [58, 59, 97], 2, 'Które zdanie o dnie i trzonie żołądka jest prawdziwe?', [
 ('Dno różni się od trzonu budową mikroskopową gruczołów.', 'Są mikroskopowo identyczne.'),
 ('Mają te same cechy mikroskopowe i wydzielają kwaśny sok.', 'Prawda.'),
 ('Są mniejsze niż wpust i dają głównie śluz.', 'Są większe i dają kwaśny sok.'),
 ('Ich komórki należą do trzech głównych typów.', 'Typów głównych jest cztery.')], [CD, NONE], 1)
L(k, [97], 1, 'Ile głównych typów komórek mają gruczoły dna i trzonu?', [
 ('Trzy.', 'Jest o jeden więcej.'),
 ('Cztery.', 'Śluzowe szyjki, okładzinowe, główne, enteroendokrynowe.'),
 ('Sześć.', 'Rozdział wymienia cztery.'),
 ('Dwa.', 'Byłoby to za mało.')], 1)
W(k, [96, 97], 1, 'Która komórka nie należy do czterech głównych typów gruczołów dna?', [
 ('Komórka okładzinowa.', 'Należy do głównych typów.'),
 ('Komórka główna.', 'Należy do głównych typów.'),
 ('Powierzchniowa komórka śluzowa.', 'Ona wyściela światło i dołki.'),
 ('Komórka enteroendokrynowa.', 'Należy do głównych typów.')], 2)

# ---- okładzinowa
k = 'k-okladzinowa'
K(k, [127, 130], 2, 'Które zdanie o komórce okładzinowej jest prawdziwe?', [
 ('Ma zasadochłonną cytoplazmę z powodu bogatej RER.', 'Jest kwasochłonna z powodu mitochondriów.'),
 ('Jest kwasochłonna z powodu licznych mitochondriów.', 'Prawda.'),
 ('Leży wyłącznie w dołkach żołądkowych.', 'Leży w szyjce i głębiej w gruczole.'),
 ('Ma spłaszczone jądro przy podstawie.', 'Jądro jest okrągłe i centralne.')], [AD, NONE], 1)
O(k, [127, 128, 129, 130], 2, 'Oceń zdania o wyglądzie komórki okładzinowej.', [
 ('Jest duża, owalna lub piramidalna.', True, 'Taki ma zarys.'),
 ('Ma jedno centralne jądro, niekiedy dwa.', True, 'Jądro jest okrągłe.'),
 ('Występuje między komórkami śluzowymi szyjki.', True, 'Także w głębszych częściach.'),
 ('Jej cytoplazma barwi się słabo i zasadochłonnie.', False, 'Barwi się intensywnie kwasochłonnie.')])
R(k, [127, 130], 2, 'Przypisz cechy do komórek gruczołu.', ['okładzinowa', 'główna'], [
 ('Kwasochłonna cytoplazma.', 0, 'Zawdzięcza ją mitochondriom.'),
 ('Zasadochłonna cytoplazma.', 1, 'Zawdzięcza ją RER.'),
 ('Jądro pośrodku komórki.', 0, 'To okładzinowa.'),
 ('Przeważa w dolnej połowie gruczołu.', 1, 'Tam dominują główne.'),
 ('Należy do czterech głównych typów komórek.', 2, 'Obie należą do tej grupy.')])

# ---- kanalik
k = 'k-kanalik'
K(k, [131], 2, 'Czym jest kanalik wewnątrzkomórkowy komórki okładzinowej?', [
 ('Zamkniętym pęcherzykiem obok jądra.', 'To wpuklenie otwarte do światła.'),
 ('Wpukleniem błony podstawnej przy naczyniu.', 'To wpuklenie błony szczytowej.'),
 ('Głębokim, okrągłym wpukleniem błony szczytowej z mikrokosmkami.', 'Prawda.'),
 ('Wypustką na bocznej ścianie komórki.', 'Kanalik zagłębia się od szczytu.')], [AB, NONE], 2)
O(k, [131, 132, 136, 140], 2, 'Oceń zdania o kanaliku.', [
 ('Łączy się ze światłem gruczołu.', True, 'To, co weń trafi, wypływa dalej.'),
 ('Ma tysiące mikrokosmków.', True, 'Dają ogromną powierzchnię.'),
 ('Jego powierzchnia sprzyja dyfuzji i pompowaniu jonów.', True, 'Więcej błony to więcej pomp.'),
 ('Występuje w dużej postaci w komórce spoczynkowej.', False, 'Duży jest w komórce aktywnej.')])
W(k, [131, 132], 1, 'Która cecha nie dotyczy kanalika aktywnej komórki?', [
 ('Wpuklenie błony szczytowej.', 'Tak właśnie powstaje.'),
 ('Liczne mikrokosmki.', 'Wypełniają jego wnętrze.'),
 ('Zamknięcie przed światłem gruczołu.', 'Kanalik łączy się ze światłem.'),
 ('Duże pole powierzchni.', 'To jego sens.')], 2)

# ---- spoczynek
k = 'k-spoczynek-okladzinowej'
S(k, [137, 139], 1, 'Ułóż zdarzenia przy pobudzeniu komórki okładzinowej.', [
 ('Spoczynek: wydłużone pęcherzyki pod błoną szczytową.', 'Mikrokosmków jest wtedy mało.'),
 ('Sygnał pobudzający komórkę.', 'Od nerwów, histaminy lub gastryny.'),
 ('Pęcherzyki wtapiają się w błonę szczytową.', 'Powierzchnia rośnie.'),
 ('Duże kanaliki z licznymi mikrokosmkami.', 'Komórka może wydzielać kwas.')])
K(k, [137, 139, 144], 2, 'Które zdanie o komórce spoczynkowej jest prawdziwe?', [
 ('Ma wydłużone pęcherzyki pod błoną i niewiele mikrokosmków.', 'Prawda.'),
 ('Ma bardzo dużo mikrokosmków i duże kanaliki.', 'To obraz komórki aktywnej.'),
 ('Po pobudzeniu pęcherzyki odrywają się od błony.', 'Pęcherzyki się z nią łączą.'),
 ('Mitochondria dają energię przede wszystkim jądru.', 'Przede wszystkim pompom jonowym.')], [AC, NONE], 0)
W(k, [137, 138, 139, 141], 2, 'Co nie pasuje do komórki spoczynkowej?', [
 ('Wydłużone pęcherzyki pod szczytem.', 'Są typowe dla spoczynku.'),
 ('Kilka mikrokosmków.', 'W spoczynku jest ich mało.'),
 ('Krótkie kanaliki wśród mitochondriów.', 'Tak wygląda spoczynek.'),
 ('Gęsty las mikrokosmków w dużych kanalikach.', 'To komórka pracująca.')], 3)

# ---- kwas
k = 'k-kwas-etapy'
K(k, [133, 135, 142], 3, 'Które zdanie o wytwarzaniu kwasu jest prawdziwe?', [
 ('Kwas solny powstaje wewnątrz komórki i jest magazynowany.', 'HCl powstaje w świetle.'),
 ('Pompa H+/Na+ wyrzuca protony w zamian za sód.', 'To pompa H+/K+.'),
 ('Anhydraza węglanowa daje z wody i CO2 jony HCO3- i H+.', 'Prawda.'),
 ('Protony opuszczają komórkę przez błonę podstawną.', 'Wypływają częścią szczytową.')], [CD, NONE], 2)
S(k, [133, 151, 152, 153, 155, 142], 3, 'Ułóż etapy powstawania HCl.', [
 ('Woda rozpada się na H+ i OH-.', 'Pierwszy krok w komórce.'),
 ('OH- łączy się z CO2 i powstaje HCO3-.', 'Pomaga anhydraza węglanowa.'),
 ('Pompa H+/K+ wyrzuca H+, a Cl- dyfunduje do kanalików.', 'To etap szczytowy.'),
 ('H+ i Cl- tworzą HCl w świetle gruczołu.', 'Kwas powstaje poza komórką.')])
O(k, [135, 142, 152, 155], 2, 'Oceń zdania o jonach w komórce okładzinowej.', [
 ('Protony wychodzą dzięki aktywnemu transportowi.', True, 'Robi to pompa H+/K+.'),
 ('Jony K+ są w tej pompie wprowadzane do komórki.', True, 'Wymiana proton za potas.'),
 ('Chlorek opuszcza komórkę przez dyfuzję.', True, 'Dyfunduje do kanalików.'),
 ('Komórka wydziela HCO3- razem z H+ do światła.', False, 'HCO3- wychodzi podstawą.')])

# ---- wymiennik
k = 'k-wymiennik'
K(k, [134, 143, 154], 3, 'Które zdanie o podstawnej części komórki okładzinowej jest prawdziwe?', [
 ('Antyport oddaje Cl- i przyjmuje HCO3-.', 'Jest na odwrót.'),
 ('Antyport oddaje HCO3-, a przyjmuje Cl-.', 'Prawda.'),
 ('Pompa H+/K+ działa właśnie w błonie podstawnej.', 'Ta pompa pracuje od strony kanalika.'),
 ('Wodorowęglan trafia bezpośrednio do światła gruczołu.', 'Trafia do tkanki i naczyń.')], [AC, NONE], 1)
O(k, [134, 143, 156], 2, 'Oceń zdania o wodorowęglanach.', [
 ('Uwolnione HCO3- trafiają do płynu śródmiąższowego i naczyń.', True, 'Idą w stronę tkanki.'),
 ('Dzięki nim błona śluzowa ma odczyn bliższy obojętnemu.', True, 'Chronią tkankę przed zakwaszeniem.'),
 ('HCO3- są transportowane z części szczytowej komórki.', False, 'Z części podstawnej.'),
 ('Część HCO3- wychwytują powierzchniowe komórki śluzowe.', True, 'Podnoszą pH śluzu.')])
R(k, [134, 154], 3, 'Przypisz do strony komórki okładzinowej.', ['strona szczytowa', 'strona podstawna'], [
 ('Pompa H+/K+.', 0, 'Pracuje od strony kanalika.'),
 ('Antyport HCO3-/Cl-.', 1, 'Leży w błonie podstawnej.'),
 ('Wychodzi HCO3-.', 1, 'Trafia do tkanki.'),
 ('Wychodzi H+.', 0, 'Trafia do kanalika.')])

# ---- pobudzenie
k = 'k-pobudzenie'
W(k, [148, 149, 150], 2, 'Który sygnał nie pobudza komórek okładzinowych do wydzielania kwasu?', [
 ('Unerwienie przywspółczulne.', 'To włącznik nerwowy.'),
 ('Histamina.', 'Działa parakrynnie i pobudza.'),
 ('Gastryna.', 'Działa parakrynnie i pobudza.'),
 ('Somatostatyna.', 'Wycisza sąsiednie komórki.')], 3)
K(k, [148, 149, 150], 2, 'Które zdanie o pobudzaniu wydzielania kwasu jest prawdziwe?', [
 ('Histamina hamuje komórki okładzinowe.', 'Histamina je pobudza.'),
 ('Pobudza je tylko układ nerwowy.', 'Także histamina i gastryna.'),
 ('Gastryna pochodzi z komórek okładzinowych.', 'Pochodzi z komórek enteroendokrynowych.'),
 ('Gastryna i histamina działają parakrynnie, obok włókien przywspółczulnych.', 'Prawda.')], [BC, NONE], 3)
O(k, [148, 199, 202, 206, 216, 218], 2, 'Oceń zdania o hamulcach kwasu.', [
 ('GIP obniża wydzielanie kwasu solnego.', True, 'Jest hamulcem.'),
 ('Motylina obniża wydzielanie kwasu solnego.', False, 'Motylina nasila ruchy jelit.'),
 ('Neurotensyna obniża wydzielanie kwasu solnego.', True, 'To jej wymienione działanie.'),
 ('Unerwienie przywspółczulne hamuje komórki okładzinowe.', False, 'Pobudza je.')])

# ---- czynnik
k = 'k-czynnik-wewnetrzny'
S(k, [46, 47, 48, 51], 2, 'Ułóż łańcuch prowadzący do niedokrwistości.', [
 ('Uszkodzenie komórek okładzinowych, np. autoimmunizacyjne.', 'To początek łańcucha.'),
 ('Zbyt mało czynnika wewnętrznego.', 'Brak glikoproteiny.'),
 ('Słabe wchłanianie witaminy B12.', 'Organizm dostaje jej mniej.'),
 ('Wolniejsze namnażanie erytroblastów i niedokrwistość megaloblastyczna.', 'Zawodzi synteza DNA.')])
K(k, [146, 46, 47, 48], 2, 'Które zdanie o czynniku wewnętrznym jest prawdziwe?', [
 ('Jest glikoproteiną wytwarzaną przez komórki okładzinowe.', 'Prawda.'),
 ('Jest enzymem komórek głównych.', 'Wytwarzają go komórki okładzinowe.'),
 ('Jest witaminą wchłanianą w żołądku.', 'Pomaga wchłonąć B12 w jelicie.'),
 ('Jego brak zwiększa wchłanianie B12.', 'Brak je utrudnia.')], [AC, NONE], 0)
O(k, [49, 50, 51], 2, 'Oceń zdania o witaminie B12.', [
 ('B12 jest kofaktorem potrzebnym do syntezy DNA.', True, 'Bez niej synteza kuleje.'),
 ('Niski poziom B12 przyspiesza namnażanie erytroblastów.', False, 'Spowalnia je.'),
 ('Niedobór B12 daje niedokrwistość megaloblastyczną.', True, 'To skutek dla krwi.'),
 ('Niedobór B12 daje niedokrwistość z braku żelaza.', False, 'Chodzi o niedokrwistość megaloblastyczną.')])

# ---- komórka główna
k = 'k-glowna'
L(k, [165], 3, 'W jakim pH pepsyny działają najsprawniej?', [
 ('1,8–3,5.', 'Tyle wynosi optimum.'),
 ('3,5–5,8.', 'To mniej kwaśny zakres, nie optimum.'),
 ('6,0–7,0.', 'Pepsyna lubi silny kwas.'),
 ('7,5–8,5.', 'To środowisko zasadowe.')], 0)
K(k, [158, 160, 164, 167], 2, 'Które zdanie o komórkach głównych jest prawdziwe?', [
 ('Przeważają w szyjce i mają kwasochłonną cytoplazmę.', 'Przeważają w dole i są zasadochłonne.'),
 ('Są ubogie w RER, lecz bogate w mitochondria.', 'Są bogate w RER.'),
 ('Wytwarzają pepsynogen, ale nie lipazę.', 'Dają też lipazę żołądkową.'),
 ('Mają bogatą RER i wydzielają pepsynogen oraz lipazę.', 'Prawda.')], [AB, NONE], 3)
O(k, [158, 164, 165, 167, 168], 2, 'Oceń zdania o pepsynach i lipazie.', [
 ('Pepsyna to endoproteaza działająca na wiele różnych białek.', True, 'Ma szeroką specyficzność.'),
 ('Pepsyny odcinają tylko jeden rodzaj aminokwasów.', False, 'Mają szeroką specyficzność.'),
 ('Lipaza żołądkowa trawi wiele lipidów.', True, 'Pochodzi z komórek głównych.'),
 ('Komórki główne przeważają w górnej połowie gruczołu.', False, 'W dolnej połowie.')])

# ---- EC
k = 'k-dokrewne-ec'
K(k, [170, 171, 194, 195], 2, 'Które zdanie o komórkach EC jest prawdziwe?', [
 ('Występują wyłącznie w odźwierniku.', 'Są w żołądku i obu jelitach.'),
 ('Wydzielają gastrynę i somatostatynę.', 'Wydzielają serotoninę i substancję P.'),
 ('W dnie żołądka leżą w dołkach przy świetle.', 'Leżą w podstawnej części gruczołów.'),
 ('Występują w żołądku, jelicie cienkim i grubym.', 'Prawda.')], [AB, NONE], 3)
O(k, [195, 196, 170, 171], 2, 'Oceń zdania o komórkach EC.', [
 ('Komórki EC wydzielają serotoninę.', True, 'To ich główny produkt.'),
 ('Komórki EC wydzielają substancję P.', True, 'Drugi produkt.'),
 ('Oba te hormony hamują ruchy jelit.', False, 'Zwiększają motorykę.'),
 ('W dnie żołądka komórki serotoninowe leżą u podstawy gruczołów.', True, 'Siedzą w częściach podstawnych.')])
W(k, [194], 1, 'Gdzie tabela nie umieszcza komórek EC?', [
 ('W żołądku.', 'Tam występują.'),
 ('W jelicie cienkim.', 'Tam występują.'),
 ('W wyspach trzustkowych.', 'Tam są np. komórki D.'),
 ('W jelicie grubym.', 'Tam występują.')], 2)

# ---- rakowiak
k = 'k-rakowiak'
K(k, [182, 183], 2, 'Które zdanie o rakowiaku jest prawdziwe?', [
 ('Wywodzi się z komórek G i daje nadmiar gastryny.', 'Wywodzi się z komórek EC.'),
 ('Wywodzi się z komórek EC, objawy daje serotonina.', 'Prawda.'),
 ('Wywodzi się z komórek kubkowych i daje nadmiar śluzu.', 'To guz komórek dokrewnych EC.'),
 ('Wywodzi się z mięśni gładkich.', 'To mięśniaki, nie rakowiaki.')], [AC, NONE], 1)
S(k, [183, 185], 2, 'Ułóż drogę od guza do uszkodzenia tkanek.', [
 ('Guz z komórek EC.', 'Początek choroby.'),
 ('Przewlekle wysoki poziom serotoniny.', 'Nadmierne wydzielanie.'),
 ('Skurcz naczyń błony śluzowej.', 'Skutek długiego nadmiaru.'),
 ('Uszkodzenie tkanek.', 'Następstwo skurczu.')])
O(k, [183, 184, 185], 2, 'Oceń zdania o skutkach nadmiaru serotoniny.', [
 ('Serotonina zwiększa motorykę jelit.', True, 'Stąd szybsza praca jelit.'),
 ('Serotonina zmniejsza motorykę jelit.', False, 'Zwiększa ją.'),
 ('Długi nadmiar może kurczyć naczynia śluzówki.', True, 'To grozi niedokrwieniem.'),
 ('Objawy rakowiaka wynikają z niedoboru serotoniny.', False, 'Z jej nadmiaru.')])

# ---- typy otwarte/zamknięte
k = 'k-dokrewne-typy'
R(k, [220, 221, 222, 223], 2, 'Przypisz cechy do typów komórek dokrewnych.', ['otwarty', 'zamknięty'], [
 ('Biegun szczytowy styka się ze światłem.', 0, 'To typ otwarty.'),
 ('Wierzchołek zakrywają sąsiednie komórki.', 1, 'To typ zamknięty.'),
 ('Chemoreceptory śledzą zawartość światła.', 0, 'Są na szczycie typu otwartego.'),
 ('Należy do nabłonka przewodu pokarmowego.', 2, 'Oba typy tkwią w nabłonku.')])
K(k, [169, 222, 223], 2, 'Które zdanie o komórkach enteroendokrynowych jest prawdziwe?', [
 ('Są rozproszone i działają endokrynnie lub parakrynnie.', 'Prawda.'),
 ('Tworzą zwarty gruczoł z przewodem wyprowadzającym.', 'Są rozproszone w nabłonku.'),
 ('W typie zamkniętym szczyt sięga światła.', 'W zamkniętym szczyt jest zakryty.'),
 ('W typie otwartym chemoreceptory leżą przy podstawie.', 'Leżą na biegunie szczytowym.')], [AB, NONE], 0)
W(k, [222, 223], 1, 'Co nie dotyczy komórki typu otwartego?', [
 ('Zwężony biegun szczytowy.', 'Sięga światła.'),
 ('Chemoreceptory.', 'Badają zawartość światła.'),
 ('Zakrycie szczytu przez sąsiadki.', 'To cecha typu zamkniętego.'),
 ('Kontakt ze światłem.', 'Jest typowy.')], 2)

# ---- dwie drogi
k = 'k-dwie-drogi'
K(k, [219], 2, 'Jak komórka układu rozproszonego przekazuje hormon?', [
 ('Wyłącznie przewodem do światła.', 'Działa endokrynnie albo parakrynnie.'),
 ('Wyłącznie przez krew.', 'Może też działać miejscowo.'),
 ('Miejscowo parakrynnie lub przez krew endokrynnie.', 'Prawda.'),
 ('Tylko przez zakończenia nerwów.', 'Drogi są parakrynna i endokrynna.')], [AB, NONE], 2)
R(k, [219], 2, 'Przypisz do drogi wydzielania.', ['parakrynna', 'endokrynna'], [
 ('Działa miejscowo, na sąsiedztwo.', 0, 'To parakrynna.'),
 ('Hormon trafia do krwi.', 1, 'To endokrynna.'),
 ('Dociera do odległych narządów.', 1, 'Krew niesie go daleko.'),
 ('Zaczyna się od pobudzenia komórki.', 2, 'Obie drogi tak startują.')])
W(k, [224, 225, 255], 1, 'Czego nie regulują hormony komórek dokrewnych przewodu?', [
 ('Perystaltyki i motoryki.', 'To regulują.'),
 ('Wydzielania enzymów, wody i elektrolitów.', 'To regulują.'),
 ('Uczucia sytości.', 'To także ich skutek.'),
 ('Grubości szkliwa zębów.', 'Nie należy to do ich działań.')], 3)

# ---- G i D
k = 'k-dokrewne-g'
R(k, [172, 173, 189, 190, 191, 192], 2, 'Przypisz cechy do komórek G i D.', ['komórki G', 'komórki D'], [
 ('Wydzielają gastrynę.', 0, 'To komórki G.'),
 ('Wydzielają somatostatynę.', 1, 'To komórki D.'),
 ('Występują głównie w odźwierniku.', 2, 'Oba typy są w odźwierniku.'),
 ('Spotkasz je też w wyspach trzustkowych.', 1, 'Tam występują komórki D.'),
 ('Hamują wydzielanie pobliskich komórek DNES.', 1, 'Robi to somatostatyna.')])
K(k, [172, 173, 192], 2, 'Które zdanie o komórkach odźwiernika jest prawdziwe?', [
 ('Komórki G nie mają kontaktu ze światłem gruczołu.', 'Mają z nim kontakt.'),
 ('Komórki G produkują somatostatynę.', 'Produkują gastrynę.'),
 ('Komórki D pobudzają sąsiednie komórki dokrewne.', 'Hamują je.'),
 ('Komórki G leżą głównie w jelicie krętym.', 'Głównie w odźwierniku.')], [AC, NONE], 5)
W(k, [189], 2, 'Gdzie głównie nie występują komórki D?', [
 ('W odźwierniku.', 'Tam są.'),
 ('W dwunastnicy.', 'Tam są.'),
 ('W wyspach trzustkowych.', 'Tam są.'),
 ('W jelicie grubym.', 'Tabela ich tam nie wymienia.')], 3)

# ---- gruczoły odźwiernikowe
k = 'k-gruczoly-odzwiernikowe'
K(k, [55, 239, 240], 2, 'Które zdanie o gruczołach odźwiernikowych jest prawdziwe?', [
 ('Leżą w błonie podśluzowej i wydzielają kwas.', 'Leżą w blaszce właściwej, dają śluz.'),
 ('Wydzielają głównie pepsynogen.', 'Główne produkty to śluz i lizozym.'),
 ('Wydzielają głównie śluz i lizozym.', 'Prawda.'),
 ('Są długie, a dołki nad nimi płytkie.', 'Dołki głębokie, gruczoły krótkie.')], [AB, NONE], 2)
O(k, [55, 237, 238, 241], 2, 'Oceń zdania o odźwierniku.', [
 ('Odźwiernik ma kształt lejka uchodzącego do jelita cienkiego.', True, 'Tak opisuje go rozdział.'),
 ('Gruczoły wpustowe są do nich podobne czynnościowo.', True, 'Także podobne budową.'),
 ('Wokół gruczołów jest tkanka MALT.', True, 'W tkance łącznej obok naczyń.'),
 ('Pod gruczołami nie ma blaszki mięśniowej.', False, 'Biegnie tuż pod nimi.')])
W(k, [239, 240, 241], 1, 'Co nie należy do obrazu odźwiernika?', [
 ('Głębokie dołki.', 'Są typowe.'),
 ('Lizozym z komórek gruczołów.', 'Jest wydzielany.'),
 ('Liczne komórki okładzinowe i główne.', 'Tych komórek tam brak.'),
 ('Komórki G.', 'Są rozproszone w gruczołach.')], 2)

# ---- wrzody
k = 'k-zoladek-wrzody'
W(k, [69, 70, 71], 2, 'Co nie jest wymienione jako przyczyna wrzodów?', [
 ('Niesterydowe leki przeciwzapalne.', 'Są przyczyną.'),
 ('Nadprodukcja pepsyny.', 'Jest przyczyną.'),
 ('Nadmiar śluzu i wodorowęglanów.', 'Przyczyną jest ich niedobór.'),
 ('Zakażenie Helicobacter pylori.', 'Jest przyczyną.')], 2)
K(k, [67, 71], 2, 'Które zdanie o wrzodach jest prawdziwe?', [
 ('Powstają wyłącznie w żołądku.', 'Także od przełyku po jelito kręte.'),
 ('Mogą powstać od dolnego przełyku po jelito kręte.', 'Prawda.'),
 ('Zawsze przebijają całą ścianę.', 'Mogą sięgać głębiej, ale nie muszą.'),
 ('Sprzyja im nadmiar wydzielanych wodorowęglanów.', 'Sprzyja im ich niedobór.')], [AD, NONE], 1)
O(k, [66, 70, 71], 2, 'Oceń zdania o wrzodach żołądka i dwunastnicy.', [
 ('To bolesne ubytki błony śluzowej.', True, 'Tak je opisano.'),
 ('Ubytek może wchodzić głębiej niż sama śluzówka.', True, 'Potrafi się pogłębiać.'),
 ('Nadprodukcja HCl sprzyja ich powstawaniu.', True, 'To przewaga ataku.'),
 ('Zmniejszone wydzielanie śluzu przed nimi chroni.', False, 'Zwiększa ryzyko.')])

# ---- podśluzówka
k = 'k-zoladek-podsluzowka'
K(k, [60, 229, 230], 2, 'Które zdanie o podśluzówce i fałdach jest prawdziwe?', [
 ('Fałdy tworzy sama błona mięśniowa.', 'Tworzą je śluzówka i podśluzówka.'),
 ('Fałdy są okrężne i widoczne po napełnieniu.', 'Są podłużne i widoczne w pustym żołądku.'),
 ('Podśluzówka to gruba warstwa mięśni gładkich.', 'To tkanka łączna.'),
 ('Fałdy tworzą błona śluzowa i podśluzowa.', 'Prawda.')], [BC, NONE], 3)
O(k, [229, 230, 106], 2, 'Oceń zdania o błonie podśluzowej żołądka.', [
 ('Ma duże naczynia krwionośne i limfatyczne.', True, 'Przebiegają w tkance łącznej.'),
 ('Zawiera wiele makrofagów i komórek tucznych.', True, 'Także komórek limfatycznych.'),
 ('Zawiera gruczoły wydzielające kwas.', False, 'Gruczoły leżą w błonie śluzowej.'),
 ('To przede wszystkim tkanka łączna luźna.', True, 'Widać ją jako jasne pole.')])
W(k, [230], 1, 'Jakich komórek rozdział nie wymienia w podśluzówce żołądka?', [
 ('Komórek limfatycznych.', 'Są wymienione.'),
 ('Makrofagów.', 'Są wymienione.'),
 ('Komórek okładzinowych.', 'One leżą w gruczołach błony śluzowej.'),
 ('Komórek tucznych.', 'Są wymienione.')], 2)

# ---- mięśniówka
k = 'k-zoladek-miesniowka'
S(k, [232, 235], 2, 'Ułóż od zewnątrz do środka ściany żołądka.', [
 ('Błona surowicza.', 'Okrywa żołądek z zewnątrz.'),
 ('Warstwa podłużna mięśni.', 'Zewnętrzna mięśniówka.'),
 ('Warstwa okrężna.', 'Środkowa.'),
 ('Warstwa skośna.', 'Wewnętrzna.')])
K(k, [232, 234], 3, 'Z której warstwy powstaje zwieracz odźwiernika?', [
 ('Z pogrubiałej warstwy wewnętrznej skośnej.', 'Skośna go nie tworzy.'),
 ('Z pogrubiałej warstwy zewnętrznej podłużnej.', 'Podłużna go nie tworzy.'),
 ('Z pogrubiałej warstwy środkowej okrężnej.', 'Prawda.'),
 ('Z blaszki mięśniowej błony śluzowej.', 'To warstwa błony mięśniowej.')], [AB, NONE], 2)
L(k, [246], 3, 'U jakiej części osób po 50. roku życia mięśniówka żołądka może zawierać mięśniaki?', [
 ('Nawet u 50%.', 'Autopsje sugerują nawet połowę.'),
 ('Najwyżej u 5%.', 'Jest to częstsze.'),
 ('U około 10%.', 'To zaniżona liczba.'),
 ('U ponad 90%.', 'To zawyżona liczba.')], 0)
O(k, [243, 244, 245, 235], 2, 'Oceń zdania o mięśniakach i ścianie żołądka.', [
 ('Mięśniaki to łagodne guzy z komórek mięśni gładkich.', True, 'Tak je opisano.'),
 ('To najczęstszy rodzaj guzów żołądka i jelita cienkiego.', True, 'Są bardzo częste.'),
 ('Mięśniaki zawsze pozostają bardzo małe.', False, 'Mogą osiągać duże rozmiary.'),
 ('Żołądek z zewnątrz okrywa przydanka.', False, 'Okrywa go cienka surowicza.')])

# ---- I i S
k = 'k-dokrewne-is'
R(k, [197, 199, 200, 201, 202], 2, 'Przypisz cechy do komórek I i S.', ['komórki I', 'komórki S'], [
 ('Wydzielają cholecystokininę.', 0, 'To komórki I.'),
 ('Wydzielają sekretynę.', 1, 'To komórki S.'),
 ('Hamują wydzielanie kwasu solnego.', 2, 'Oba hormony to robią.'),
 ('Ich hormon zwalnia opróżnianie żołądka.', 1, 'To sekretyna.'),
 ('Leżą głównie w jelicie cienkim.', 2, 'Obie komórki są tam.')])
K(k, [201, 202, 197], 3, 'Które zdanie o sekretynie jest prawdziwe?', [
 ('Pobudza enzymy trzustki i skurcz pęcherzyka.', 'To działanie CCK.'),
 ('Nasila opróżnianie żołądka.', 'Hamuje je.'),
 ('Pobudza wydzielanie wody i HCO3- w trzustce i pęcherzyku.', 'Prawda.'),
 ('Wydzielają ją komórki I.', 'Wydzielają ją komórki S.')], [AB, NONE], 2)
W(k, [199, 202], 1, 'Które działanie nie jest przypisane CCK ani sekretynie?', [
 ('Hamowanie kwasu solnego.', 'Obie to robią.'),
 ('Pobudzanie wydzielania kwasu solnego.', 'Oba hormony go hamują.'),
 ('Skurcz pęcherzyka żółciowego.', 'To CCK.'),
 ('Spowalnianie opróżniania żołądka.', 'To sekretyna.')], 1)

# ---- K i Mo
k = 'k-dokrewne-kmo'
R(k, [203, 204, 205, 206, 208, 209], 2, 'Przypisz cechy do komórek K i Mo.', ['komórki K', 'komórki Mo'], [
 ('Wydzielają GIP.', 0, 'To komórki K.'),
 ('Wydzielają motylinę.', 1, 'To komórki Mo.'),
 ('Głównie w dwunastnicy i jelicie czczym.', 0, 'To komórki K.'),
 ('Ich hormon nasila motorykę jelit.', 1, 'To motylina.'),
 ('Występują w jelicie cienkim.', 2, 'Obie w nim leżą.')])
K(k, [204, 205, 206], 2, 'Które zdanie o GIP jest prawdziwe?', [
 ('Pobudza kwas i hamuje insulinę.', 'Jest odwrotnie.'),
 ('Pochodzi z komórek Mo jelita krętego.', 'Pochodzi z komórek K.'),
 ('Hamuje insulinę i kwas solny.', 'Insulinę pobudza.'),
 ('Pobudza insulinę i hamuje kwas solny.', 'Prawda.')], [AB, NONE], 3)
O(k, [207, 208, 209], 2, 'Oceń zdania o hormonach komórek K i Mo.', [
 ('GIP to dziś glukozozależny polipeptyd insulinotropowy.', True, 'Ten sam skrót, nowa nazwa.'),
 ('Głównym działaniem GIP jest pobudzanie komórek beta.', True, 'Wzmaga wydzielanie insuliny.'),
 ('Motylina zwalnia ruchy jelit.', False, 'Motylina je nasila.'),
 ('Komórki Mo leżą głównie w jelicie grubym.', False, 'Głównie w jelicie cienkim.')])

# ---- L i N
k = 'k-dokrewne-ln'
R(k, [211, 212, 213, 214, 215, 216, 217, 218], 3, 'Przypisz działanie do hormonu.', ['GLP-1', 'peptyd YY'], [
 ('Pobudza wydzielanie insuliny.', 0, 'To GLP-1.'),
 ('Tłumi poczucie głodu.', 0, 'To GLP-1.'),
 ('Zwiększa wchłanianie wody w okrężnicy.', 1, 'To peptyd YY.'),
 ('Hamuje wydzielanie kwasu solnego.', 2, 'Oba to robią.'),
 ('Wydzielają go komórki L.', 2, 'Oba pochodzą z komórek L.')])
K(k, [210, 217, 218], 2, 'Które zdanie o komórkach L i N jest prawdziwe?', [
 ('Komórki N leżą głównie w dwunastnicy.', 'Głównie w jelicie krętym.'),
 ('Komórki L występują w jelicie krętym i grubym.', 'Prawda.'),
 ('Komórki N wydzielają motylinę.', 'Wydzielają neurotensynę.'),
 ('Neurotensyna pobudza wydzielanie kwasu.', 'Hamuje je.')], [CD, NONE], 1)
W(k, [213, 216, 218], 2, 'Który hormon nie hamuje wydzielania kwasu solnego?', [
 ('GLP-1.', 'Hamuje.'),
 ('Peptyd YY.', 'Hamuje.'),
 ('Gastryna.', 'Pobudza wydzielanie kwasu.'),
 ('Neurotensyna.', 'Hamuje.')], 2)
