# Pytania G i H (KARTY3-GH) – wyłącznie z treści kart. Skróty: K kolokwium, O oceń, R różnica, W wyjątek, L liczba, S kolejność.
P = []
def K(k, p, s, ef, trud, f, str=None): P.append(dict(k=k, typ='kolokwium', p=p, s=s, ef=list(ef), trud=trud, f=f, str=str))
def O(k, p, s, trud, f, str=None): P.append(dict(k=k, typ='ocen', p=p, s=s, trud=trud, f=f, str=str))
def R(k, p, z, s, trud, f, str=None): P.append(dict(k=k, typ='roznica', p=p, z=list(z), s=s, trud=trud, f=f, str=str))
def W(k, p, s, ok, trud, f, str=None): P.append(dict(k=k, typ='wyjatek', p=p, s=s, ok=ok, trud=trud, f=f, str=str))
def L(k, p, s, ok, trud, f, str=None): P.append(dict(k=k, typ='liczba', p=p, s=s, ok=ok, trud=trud, f=f, str=str))
def S(k, p, s, why, trud, f, str=None): P.append(dict(k=k, typ='kolejnosc', p=p, s=s, why=why, trud=trud, f=f, str=str))
AB, AC, AD, BC, BD, CD = 'A i B są poprawne', 'A i C są poprawne', 'A i D są poprawne', 'B i C są poprawne', 'B i D są poprawne', 'C i D są poprawne'
ZADNE, WSZ = 'wszystkie są niepoprawne', 'wszystkie są poprawne'
T, F = True, False

# ---- wątroba: torebka, wrota
K('watroba', 'Które struktury wnikają do wątroby we wrotach?', [
 ('Żyła wrotna.', T, 'to jeden z dwóch dopływów krwi.'), ('Tętnica wątrobowa.', T, 'to drugi dopływ.'),
 ('Żyła wątrobowa.', F, 'żyła wątrobowa z wrót wychodzi.'), ('Przewód wątrobowy wspólny.', F, 'przewód wątrobowy wspólny wychodzi z żółcią.')], (AB, ZADNE), 2, [12, 13])
L('watroba', 'Jaki procent masy ciała dorosłego stanowi wątroba?', [('0,5%', 'Za mało: ok. 2%.'), ('1%', 'Za mało: ok. 2%.'), ('1,5%', 'Za mało: ok. 2%.'), ('2%', 'Tak, to ok. 1,5 kg.')], 3, 3, [7])
O('watroba', 'Torebka i okrywa wątroby:', [
 ('Płaty są w większości pokryte torebką i mezotelium.', T, 'okrywa obejmuje większość powierzchni.'),
 ('Mezotelium pochodzi z otrzewnej ściennej.', F, 'to mezotelium otrzewnej trzewnej.'),
 ('Torebka jest najcieńsza we wnęce wątroby.', F, 'we wnęce torebka grubieje.'),
 ('Wnęka leży na górnej powierzchni wątroby.', F, 'wnęka leży na dolnej stronie.')], 2, [10, 11])

# ---- raki i przewody
K('przewody-lacza', 'Z jakich komórek pochodzi większość złośliwych nowotworów wątroby?', [
 ('Z hepatocytów.', T, 'to jedno z dwóch głównych źródeł.'), ('Z komórek Kupffera.', F, 'typowe źródła to hepatocyty i cholangiocyty.'),
 ('Z cholangiocytów przewodów wątrobowych.', T, 'to drugie główne źródło.'), ('Z komórek Ito.', F, 'typowe źródła to hepatocyty i cholangiocyty.')], (AC, BD), 2, [189])
S('przewody-lacza', 'Ułóż drogi żółci w kierunku wyjścia z wątroby.', ['Przewody międzypłacikowe.', 'Coraz większe przewody.', 'Prawy i lewy przewód wątrobowy.'], 'Małe przewody łączą się w większe, a te w dwa przewody wątrobowe.', 1, [104])
O('przewody-lacza', 'Przewody wątrobowe i nowotwory:', [
 ('Prawy i lewy przewód wątrobowy opuszczają wątrobę.', T, 'powstają z łączenia mniejszych przewodów.'),
 ('Przewody te wyściela nabłonek z cholangiocytów.', T, 'to jedna warstwa komórek.'),
 ('Wszystkie nowotwory złośliwe wątroby pochodzą z hepatocytów.', F, 'większość pochodzi z hepatocytów lub cholangiocytów.'),
 ('Rak wątrobowokomórkowy wywodzi się z cholangiocytów.', F, 'wywodzi się z komórek miąższu, hepatocytów.')], 2, [189, 104])

# ---- przewód międzypłacikowy
K('miedzyplac', 'Które zdanie o przewodzie żółciowym międzypłacikowym jest prawdziwe?', [
 ('Wyściela go nabłonek wielowarstwowy płaski.', F, 'ma jedną warstwę cholangiocytów.'),
 ('Ma wyraźną pochewkę z tkanki łącznej.', T, 'to cecha odróżniająca od kanalika.'),
 ('Jego ścianę tworzą tylko błony hepatocytów.', F, 'tak zbudowany jest kanalik żółciowy.'),
 ('Leży wewnątrz blaszki hepatocytów.', F, 'leży w przestrzeni wrotnej.')], (AB, ZADNE), 1, [102, 103])
R('miedzyplac', 'Do czego należy cecha?', ('kanalik żółciowy', 'przewód międzypłacikowy'), [
 ('Ściana to błony dwóch hepatocytów.', 0, 'kanalik nie ma własnych komórek.'),
 ('Ma pochewkę z tkanki łącznej.', 1, 'pochewka otacza przewód.'),
 ('Niesie żółć.', 2, 'oba należą do dróg żółciowych.'),
 ('Ma cholangiocyty sześcienne lub walcowate.', 1, 'cholangiocyty wyścielają przewód.')], 2, [102, 103])
S('miedzyplac', 'Ułóż odcinki w kierunku odpływu żółci.', ['Kanalik żółciowy.', 'Kanalik Heringa.', 'Przewód okołopłacikowy.', 'Przewód międzypłacikowy.'], 'Od szczeliny między hepatocytami do przewodu w przestrzeni wrotnej.', 2, [195, 101])

# ---- komórki owalne
K('owalne', 'Gdzie leżą komórki owalne wątroby?', [
 ('Między cholangiocytami kanalików Heringa.', T, 'tam jest ich miejsce.'),
 ('W pobliżu przestrzeni wrotnych.', T, 'na obwodzie płacika.'),
 ('Między śródbłonkiem a hepatocytami w przestrzeni Dissego.', F, 'tam leżą komórki Ito.'),
 ('Wokół żyły środkowej.', F, 'leżą blisko przestrzeni wrotnych.')], (BC, ZADNE), 1, [184])
O('owalne', 'Komórki owalne:', [
 ('Są komórkami macierzystymi wątroby.', T, 'stanowią rezerwę odnowy.'),
 ('Dają progenitory tylko hepatocytów.', F, 'dają progenitory hepatocytów i cholangiocytów.'),
 ('Są jedynym źródłem odnowy wątroby po uszkodzeniu.', F, 'głównie dzielą się dojrzałe hepatocyty.'),
 ('Ich rolę w regeneracji wykazano w niektórych modelach doświadczalnych.', T, 'właśnie tak ograniczony jest ten dowód.')], 2, [183, 185])
W('owalne', 'Co NIE pasuje do komórek owalnych?', [
 ('położenie w kanalikach Heringa', 'To pasuje.'), ('progenitory cholangiocytów', 'To pasuje.'), ('progenitory hepatocytów', 'To pasuje.'), ('progenitory komórek Kupffera', 'Nie pasuje: dają komórki wątroby nabłonkowe.')], 3, 2, [185, 184])

# ---- Hering
K('hering', 'Które zdanie o kanalikach Heringa jest prawdziwe?', [
 ('Ich ścianę tworzy nabłonek wielowarstwowy płaski.', F, 'tworzą ją sześcienne cholangiocyty.'),
 ('Ich ścianę tworzą walcowate hepatocyty.', F, 'tworzą ją sześcienne cholangiocyty.'),
 ('Ich ścianę tworzą płaskie komórki śródbłonka.', F, 'śródbłonek wyściela naczynia.'),
 ('Nie mają własnych komórek w ścianie.', F, 'to opis kanalika żółciowego.')], (AB, ZADNE), 3, [100])
S('hering', 'Ułóż drogę żółci.', ['Kanalik żółciowy w blaszce.', 'Kanalik Heringa.', 'Przewód w przestrzeni wrotnej.'], 'Szczelina, potem rurka z cholangiocytów, potem przewód.', 1, [99, 101])
O('hering', 'Kanaliki Heringa:', [
 ('Zbierają żółć z kanalików żółciowych.', T, 'kanaliki do nich uchodzą.'),
 ('Są długie i biegną przez cały płacik.', F, 'są krótkie, przy obwodzie płacika.'),
 ('W przestrzeniach wrotnych przechodzą w przewody żółciowe.', T, 'tam przechodzą w przewody.'),
 ('Są węższe niż kanaliki żółciowe.', F, 'są dużo szersze.')], 2, [99, 101, 144])

# ---- przestrzeń wrotna
L('przestrzen', 'Ile przestrzeni wrotnych leży na obwodzie płacika?', [('3–6', 'Tak, od trzech do sześciu.'), ('7–9', 'Za dużo: 3–6.'), ('10–12', 'Za dużo: 3–6.'), ('13–15', 'Za dużo: 3–6.')], 0, 3, [42])
K('przestrzen', 'Gdzie w prawidłowej wątrobie leży większość zbitej tkanki łącznej?', [
 ('W przestrzeniach wrotnych.', T, 'tam otacza naczynia i przewody.'),
 ('Wokół każdego hepatocytu.', F, 'hepatocyty podpiera tylko delikatny zrąb.'),
 ('W przestrzeniach Dissego.', F, 'zbita tkanka pojawia się tam dopiero w chorobie.'),
 ('Wokół żył środkowych.', F, 'tam warstwa jest bardzo cienka.')], (CD, ZADNE), 2, [1])
O('przestrzen', 'Przestrzenie wrotne:', [
 ('Większość zawiera naczynia limfatyczne i włókna nerwowe.', T, 'poza triadą.'),
 ('Leżą w miejscu zetknięcia trzech płacików.', T, 'tam jest więcej tkanki łącznej.'),
 ('U człowieka przegrody otaczają płacik ze wszystkich stron.', F, 'tak jest np. u świni.'),
 ('U świni płaciki trudniej odróżnić niż u człowieka.', F, 'u świni granice widać lepiej.')], 2, [47, 48, 192])

# ---- triada
W('triada', 'Co NIE należy do triady wątrobowej?', [
 ('gałąź żyły wrotnej', 'Należy do triady.'), ('gałąź tętnicy wątrobowej', 'Należy do triady.'), ('przewód żółciowy międzypłacikowy', 'Należy do triady.'), ('żyła środkowa', 'Nie należy: leży w centrum płacika.')], 3, 1, [43, 44, 45])
K('triada', 'Które zdanie o triadzie jest prawdziwe?', [
 ('Żyła międzypłacikowa niesie krew bogatą w tlen.', F, 'niesie składniki odżywcze, a tlenu ma mało.'),
 ('Tętnica międzypłacikowa dostarcza tlen.', T, 'jest gałęzią tętnicy wątrobowej.'),
 ('Przewody żółciowe triady mają nabłonek wielowarstwowy płaski.', F, 'mają nabłonek sześcienny.'),
 ('W jednej przestrzeni leży zawsze pięć przewodzików.', F, 'są 1–2.')], (AC, ZADNE), 3, [43, 44, 45])
R('triada', 'Do którego naczynia należy cecha?', ('żyła międzypłacikowa', 'tętnica międzypłacikowa'), [
 ('Jest gałęzią żyły wrotnej.', 0, 'żyłka to gałąź wrotnej.'), ('Dostarcza tlen.', 1, 'to zadanie tętniczki.'),
 ('Niesie składniki wchłonięte w jelicie.', 0, 'niesie je krew wrotna.'), ('Oddaje krew do sinusoidów.', 2, 'obie zasilają zatoki.')], 2, [43, 44, 51])

# ---- krew
L('krew', 'Jaka część krwi dopływającej do wątroby pochodzi z żyły wrotnej?', [('25%', 'To udział tętnicy wątrobowej.'), ('50%', 'Za mało: ok. 75%.'), ('75%', 'Tak, trzy czwarte.'), ('90%', 'Za dużo: ok. 75%.')], 2, 3, [17])
O('krew', 'Przepływ krwi przez płacik:', [
 ('Krew płynie od obwodu płacika do jego środka.', T, 'zawsze w tym kierunku.'),
 ('Toksyny z jelit trafiają najpierw do hepatocytów centralnych.', F, 'najpierw do obwodowych.'),
 ('Tętnica wątrobowa daje ok. 25% krwi.', T, 'i dostarcza tlen.'),
 ('Żyła wrotna nie zbiera krwi ze śledziony.', F, 'zbiera ją z żołądka, jelit i śledziony.')], 1, [19, 20, 77, 78])
K('krew', 'Które zdanie o hepatocytach płacika jest prawdziwe?', [
 ('Tlen dociera najpierw do komórek obwodowych.', T, 'krew wpływa od obwodu.'),
 ('Tlen dociera najpierw do komórek przy żyle środkowej.', F, 'dociera tam na końcu.'),
 ('Substancje z jelit docierają najpierw do komórek obwodowych.', T, 'płyną tym samym strumieniem.'),
 ('Substancje z jelit omijają komórki obwodowe.', F, 'spotykają je jako pierwsze.')], (AC, ZADNE), 3, [78, 79])

# ---- sinusoidy
K('zatoki', 'Które zdanie o sinusoidach wątroby jest prawdziwe?', [
 ('Niosą wyłącznie krew żylną.', F, 'mieszają krew żylną z tętniczą.'),
 ('Niosą wyłącznie krew tętniczą.', F, 'mieszają krew żylną z tętniczą.'),
 ('Mieszają krew żylną z tętniczą.', T, 'dopływy łączą się w zatokach.'),
 ('Niosą krew od żyły środkowej do przestrzeni wrotnej.', F, 'płyną od obwodu do żyły środkowej.')], (AB, ZADNE), 3, [52, 50])
O('zatoki', 'Budowa i przebieg sinusoidów:', [
 ('Biegną między blaszkami hepatocytów.', T, 'to zatokowe włośniczki.'),
 ('Zbiegają się w żyle środkowej.', T, 'tam uchodzą.'),
 ('Łączą się ze sobą.', T, 'tworzą sieć.'),
 ('Zaczynają się od gałęzi obu naczyń międzypłacikowych.', T, 'żyłki i tętniczki.')], 1, [49, 50, 53])
W('zatoki', 'Która komórka NIE należy do sąsiadów krwi w sinusoidzie?', [
 ('komórka śródbłonka', 'Tworzy wyściółkę.'), ('komórka Kupffera', 'Leży w wyściółce.'), ('komórka gwiaździsta', 'Leży tuż za śródbłonkiem.'), ('komórka owalna', 'Nie pasuje: leży w kanalikach Heringa.')], 3, 2, [61])

# ---- hepatocyt
K('hepatocyty', 'Które zdanie o hepatocytach jest prawdziwe?', [
 ('To duże sześcienne lub wielościenne komórki nabłonkowe.', T, 'tak opisuje się ich kształt.'),
 ('To duże sześcienne lub wielościenne komórki mezenchymalne.', F, 'są nabłonkowe; mezenchymalne są komórki Ito.'),
 ('To płaskie komórki nabłonkowe.', F, 'są sześcienne lub wielościenne.'),
 ('To małe walcowate komórki nabłonkowe.', F, 'są duże i wielościenne.')], (BC, ZADNE), 3, [33])
O('hepatocyty', 'Blaszki hepatocytów:', [
 ('Układają się promieniście wokół żyły środkowej.', T, 'od obwodu do środka.'),
 ('Są nieregularne i rozgałęzione.', T, 'to nie równe rzędy.'),
 ('Rozdzielają je kanaliki Heringa.', F, 'rozdzielają je sinusoidy.'),
 ('Zbiegają się do tętnicy międzypłacikowej.', F, 'zbiegają ku żyle środkowej.')], 1, [40])
R('hepatocyty', 'Jaka komórka?', ('hepatocyt', 'komórka Ito'), [
 ('Nabłonkowa, duża i wielościenna.', 0, 'to hepatocyt.'), ('Mezenchymalna.', 1, 'Ito pochodzi z mezenchymy.'),
 ('Tworzy blaszki między sinusoidami.', 0, 'blaszki budują hepatocyty.'), ('Leży w przestrzeni Dissego.', 1, 'tam siedzą komórki Ito.')], 1, [33, 40])

# ---- płacik klasyczny
K('placik', 'Co jest prawdą o modelu płacika klasycznego?', [
 ('Opiera się na przepływie krwi od przestrzeni wrotnych do żyły środkowej.', T, 'to model anatomiczny.'),
 ('Podkreśla oddawanie przez hepatocyty substancji do płynącej obok krwi.', T, 'to aspekt endokrynny.'),
 ('Opiera się na spływie żółci do przewodu w przestrzeni wrotnej.', F, 'tak rysuje się płacik czynnościowy.'),
 ('Opiera się na gradiencie tlenu w obszarze o kształcie rombu.', F, 'tak opisuje się gronko wątrobowe.')], (CD, ZADNE), 1, [158])
O('placik', 'Płacik klasyczny:', [
 ('W jego środku leży żyła środkowa.', T, 'do niej płynie krew.'),
 ('Podkreśla czynność wewnątrzwydzielniczą hepatocytów.', T, 'wydzielanie do krwi.'),
 ('Nazywa się też płacikiem wrotnym.', F, 'płacik wrotny to czynnościowy.'),
 ('W jego środku leży przewód żółciowy.', F, 'przewód leży w środku płacika czynnościowego.')], 2, [158, 159])
W('placik', 'Która nazwa NIE oznacza tej samej figury co pozostałe?', [
 ('płacik anatomiczny', 'To płacik klasyczny.'), ('płacik wątrobowy', 'To płacik klasyczny.'), ('płacik czynnościowy', 'Nie pasuje: to model od strony żółci.'), ('płacik klasyczny', 'To płacik klasyczny.')], 2, 2, [158, 157])

# ---- płacik czynnościowy
K('wrotny', 'Który model najlepiej opisuje wydzielanie żółci?', [
 ('Płacik klasyczny.', F, 'ten pokazuje wydzielanie do krwi.'), ('Płacik czynnościowy.', T, 'ma w środku przewód żółciowy.'),
 ('Gronko wątrobowe.', F, 'ono pokazuje gradient tlenu.'), ('Triada wątrobowa.', F, 'to zespół struktur, nie model płacika.')], (AC, ZADNE), 1, [160])
R('wrotny', 'Który płacik?', ('klasyczny', 'czynnościowy'), [
 ('Środkiem jest żyła środkowa.', 0, 'model od strony krwi.'), ('Środkiem jest przestrzeń wrotna.', 1, 'tam spływa żółć.'),
 ('Ma z grubsza kształt trójkąta.', 1, 'ograniczają go trzy żyły środkowe.'), ('Pokazuje czynność endokrynną.', 0, 'wydzielanie do krwi.'),
 ('Pokazuje czynność egzokrynną.', 1, 'wydzielanie żółci.')], 2, [159, 160, 161, 162])
L('wrotny', 'Ile żył środkowych ogranicza płacik czynnościowy?', [('3', 'Tak, trzech płacików klasycznych.'), ('4', 'Są trzy.'), ('5', 'Są trzy.'), ('6', 'Sześć boków ma figura klasyczna, żył są trzy.')], 0, 3, [162])

# ---- gronko
K('gronko', 'Co podkreśla koncepcja gronka wątrobowego?', [
 ('Skład krwi i gradient tlenu.', T, 'to sedno tego modelu.'), ('Kierunek spływu żółci do przewodu.', F, 'to płacik czynnościowy.'),
 ('Granice tkanki łącznej wokół płacika.', F, 'gronko dotyczy jakości krwi.'), ('Wydzielanie białek wyłącznie przez komórki centralne.', F, 'białka sprawniej wytwarza strefa I.')], (BD, ZADNE), 1, [163])
L('gronko', 'Od ilu triad do ilu żył środkowych rozciąga się gronko?', [('od 1 triady do 1 żyły', 'Są po dwie.'), ('od 1 triady do 3 żył', 'Są po dwie.'), ('od 3 triad do 1 żyły', 'Są po dwie.'), ('od 2 triad do 2 żył', 'Tak, po dwie.')], 3, 3, [164])
O('gronko', 'Gronko wątrobowe:', [
 ('Ma kształt trójkąta.', F, 'jest owalne lub romboidalne.'),
 ('Jego środkiem jest żyła środkowa.', F, 'sięga od triad do żył środkowych.'),
 ('Opisuje kierunek przepływu żółci.', F, 'opisuje dopływ krwi i tlen.'),
 ('Dzieli się na dwie strefy.', F, 'ma trzy strefy.')], 2, [163, 164])

# ---- strefy I-II
K('strefa1', 'Które zdanie o strefie I gronka jest prawdziwe?', [
 ('Dostaje najwięcej tlenu i składników odżywczych.', T, 'leży najbliżej tętniczki.'),
 ('Dostaje najmniej tlenu i składników odżywczych.', F, 'to strefa III.'),
 ('Leży przy żyle środkowej.', F, 'leży przy przestrzeni wrotnej.'),
 ('Szczególnie sprawnie syntetyzuje białka.', T, 'ta praca wymaga tlenu.')], (AD, BC), 3, [165, 166, 80])
O('strefa1', 'Strefy I i II:', [
 ('Strefę I tworzą hepatocyty okołowrotne.', T, 'przy przestrzeniach wrotnych.'),
 ('Hepatocyty strefy I pracują głównie beztlenowo.', F, 'mają dużo tlenu i mogą z niego korzystać.'),
 ('Strefa II ma funkcje pośrednie między I a III.', T, 'leży pomiędzy.'),
 ('Strefa II leży tuż przy żyle środkowej.', F, 'przy żyle leży strefa III.')], 1, [80, 165, 170])
W('strefa1', 'Co NIE pasuje do strefy I?', [
 ('położenie okołowrotne', 'To pasuje.'), ('bliskość tętniczki międzypłacikowej', 'To pasuje.'), ('aktywna synteza białek', 'To pasuje.'), ('pierwsza martwica niedokrwienna', 'Nie pasuje: to strefa III.')], 3, 2, [165, 166])

# ---- strefa III
K('strefa3', 'Która strefa pierwsza gromadzi tłuszcz i ulega martwicy niedokrwiennej?', [
 ('Strefa I.', F, 'ma najlepsze zaopatrzenie.'), ('Strefa II.', F, 'ma warunki pośrednie.'), ('Strefa III.', T, 'ma najmniej tlenu.'), ('Wszystkie jednocześnie.', F, 'pierwsza jest strefa III.')], (AB, ZADNE), 1, [169])
W('strefa3', 'Co NIE jest typowe dla strefy III?', [
 ('glikoliza', 'To typowe dla III.'), ('synteza lipidów', 'To typowe dla III.'), ('biotransformacja leków', 'To typowe dla III.'), ('najlepsze zaopatrzenie w tlen', 'Nie: ma go najmniej.')], 3, 1, [167, 168])
O('strefa3', 'Hepatocyty przy żyle środkowej:', [
 ('Dostają najmniej tlenu i składników odżywczych.', T, 'leżą na końcu drogi krwi.'),
 ('Mniej niż okołowrotne zajmują się detoksykacją.', F, 'zajmują się nią bardziej.'),
 ('Preferencyjnie syntetyzują lipidy.', T, 'to cecha strefy III.'),
 ('Należą do strefy periportalnej.', F, 'należą do strefy centrolobularnej.')], 2, [81, 167, 168])

# ---- żyła środkowa
K('zyla-sr', 'Które zdanie o żyle środkowej jest prawdziwe?', [
 ('Jej śródbłonek podtrzymuje bardzo cienka warstwa włóknistej tkanki łącznej.', T, 'ściana jest bardzo prosta.'),
 ('Jej śródbłonek podtrzymuje gruba warstwa mięśni gładkich.', F, 'to cienka tkanka łączna.'),
 ('Uchodzą do niej sinusoidy płacika.', T, 'zbiegają się w niej.'),
 ('Biegnie w triadzie wątrobowej.', F, 'leży w centrum płacika.')], (BC, ZADNE), 3, [74])
L('zyla-sr', 'Ile co najmniej dużych żył wątrobowych powstaje z żył środkowych?', [('1', 'Co najmniej dwie.'), ('2', 'Tak, co najmniej dwie.'), ('4', 'Minimum to dwie.'), ('6', 'Minimum to dwie.')], 1, 3, [75])
S('zyla-sr', 'Ułóż drogę krwi z płacika.', ['Sinusoidy.', 'Żyła środkowa.', 'Większe żyły zbiorcze.', 'Żyły wątrobowe.', 'Żyła główna dolna.'], 'Krew odpływa ze środka płacika coraz większymi żyłami.', 1, [75])

# ---- włókna siateczkowe
K('siateczkowe', 'Z jakiego kolagenu są włókna siateczkowe wątroby?', [
 ('Typu I.', F, 'to kolagen typu III.'), ('Typu II.', F, 'to kolagen typu III.'), ('Typu III.', T, 'tworzy delikatny zrąb.'), ('Typu IV.', F, 'to kolagen typu III.')], (AB, ZADNE), 1, [91], str='363')
O('siateczkowe', 'Zrąb łącznotkankowy wątroby:', [
 ('Włókna siateczkowe podtrzymują blaszki hepatocytów.', T, 'tworzą delikatny zrąb.'),
 ('Podpierają także sinusoidy.', T, 'biegną wzdłuż blaszek.'),
 ('Większość tkanki łącznej leży wewnątrz płacików.', F, 'leży w przegrodach i przestrzeniach wrotnych.'),
 ('Włókna siateczkowe to błony w cytoplazmie hepatocytów.', F, 'to włókna kolagenowe poza komórkami.')], 1, [41, 93])
W('siateczkowe', 'Co NIE pasuje do włókien siateczkowych?', [
 ('kolagen typu III', 'To pasuje.'), ('podpieranie blaszek', 'To pasuje.'), ('otaczanie śródbłonka zatok', 'To pasuje.'), ('grube przegrody w miąższu płacika', 'Nie pasuje: zrąb jest delikatny.')], 3, 2, [41, 55])

# ---- regeneracja
K('regeneracja', 'Jak wątroba uzupełnia ubytek po działaniu toksyn?', [
 ('Przez mitozy pozostałych hepatocytów.', T, 'to rozrost kompensacyjny.'),
 ('Wyłącznie przez powiększanie się hepatocytów.', F, 'komórki się dzielą.'),
 ('Przez podziały komórek Kupffera w hepatocyty.', F, 'dzielą się hepatocyty.'),
 ('Wcale, ubytek zastępuje tylko tkanka łączna.', F, 'wątroba silnie się regeneruje.')], (CD, ZADNE), 1, [179])
O('regeneracja', 'Regeneracja wątroby:', [
 ('Wątroba normalnie odnawia komórki bardzo szybko.', F, 'codzienna odnowa jest powolna.'),
 ('Regeneruje się słabiej niż ślinianki i trzustka.', F, 'regeneruje się silniej.'),
 ('Zregenerowana zwykle ma typowy układ płacików.', T, 'i przejmuje funkcje.'),
 ('Po resekcji dzielą się hepatocyty pozostałych płatów.', T, 'jak po uszkodzeniu toksyną.')], 2, [178, 180, 181])
K('regeneracja', 'Które zdanie o przeszczepie fragmentu wątroby jest prawdziwe?', [
 ('Można oddać jeden główny płat za życia.', T, 'od żyjącego krewnego.'),
 ('Dawca odzyskuje pełną czynność narządu.', T, 'dzięki regeneracji.'),
 ('Biorca odzyskuje pełną czynność narządu.', T, 'przeszczepiony płat się rozrasta.'),
 ('Możliwe jest to dzięki rozrostowi kompensacyjnemu.', T, 'to mechanizm odnowy.')], (WSZ, ZADNE), 2, [182, 178])

# ---- marskość
K('marskosc', 'Kiedy pojawia się marskość wątroby?', [
 ('Wcześnie, w ostrej fazie choroby.', F, 'pojawia się późno w chorobie przewlekłej.'), ('Przed rozpoczęciem jakiegokolwiek włóknienia.', F, 'włóknienie należy do marskości.'),
 ('Zaraz po pojedynczym uszkodzeniu.', F, 'rozwija się długo.'), ('Tylko po chirurgicznym usunięciu płata.', F, 'to następstwo przewlekłej choroby.')], (AC, ZADNE), 2, [3])
O('marskosc', 'Marskość:', [
 ('Włóknienie pozostaje w obrębie przestrzeni wrotnych.', F, 'wychodzi poza nie, w głąb płacików.'),
 ('Mnożą się fibroblasty i komórki gwiaździste.', T, 'to one wytwarzają włókna.'),
 ('Zaburza architekturę i czynność wątroby.', T, 'nadmiar tkanki łącznej niszczy plan budowy.'),
 ('Proliferują głównie cholangiocyty, a nie fibroblasty.', F, 'mnożą się fibroblasty i komórki gwiaździste.')], 1, [4, 5])
W('marskosc', 'Co NIE jest cechą marskości?', [
 ('proliferacja komórek gwiaździstych', 'To cecha marskości.'), ('włóknienie poza przestrzeniami wrotnymi', 'To cecha marskości.'), ('zaburzona architektura płacików', 'To cecha marskości.'), ('włókna wyłącznie w przestrzeniach wrotnych', 'Nie: tak wygląda zdrowa wątroba.')], 3, 2, [4, 1])

# ---- Kupffer
K('kupffer', 'Gdzie leżą komórki Kupffera?', [
 ('W ścianie żyły środkowej jako jej śródbłonek.', F, 'leżą w wyściółce sinusoidów.'), ('W przestrzeni Dissego z kroplami witaminy A.', F, 'to komórki Ito.'),
 ('Między cholangiocytami kanalików Heringa.', F, 'to komórki owalne.'), ('W ścianie kanalika żółciowego.', F, 'kanalik tworzą hepatocyty.')], (BD, ZADNE), 1, [62])
W('kupffer', 'Czego NIE robią komórki Kupffera?', [
 ('fagocytują stare erytrocyty', 'Robią to.'), ('prezentują antygeny', 'Robią to.'), ('odzyskują żelazo z hemu', 'Robią to.'), ('magazynują witaminę A w kroplach', 'Nie: to komórki Ito.')], 3, 1, [30, 64, 65])
O('kupffer', 'Żelazo i komórki Kupffera:', [
 ('Z erytrocytów uwalniają hem i żelazo.', T, 'do ponownego użycia lub zapasu.'),
 ('Ferrytyna (hemosyderyna) występuje głównie w nich.', T, 'jako drobne gęste kompleksy.'),
 ('Ferrytyna występuje wyłącznie w nich.', F, 'głównie, ale nie wyłącznie.'),
 ('Uwolnione żelazo i bilirubinę wychwytują komórki Ito.', F, 'wychwytują je hepatocyty.')], 2, [64, 147, 193])

# ---- śródbłonek i Disse
K('sitko', 'Które zdanie o przestrzeni Dissego jest prawdziwe?', [
 ('Osocze styka się w niej bezpośrednio z hepatocytami.', T, 'to ułatwia wymianę.'),
 ('Wnikają do niej mikrokosmki hepatocytów.', T, 'obmywane osoczem.'),
 ('Jest zamknięta obwódkami zamykającymi od sinusoidu.', F, 'ściana sinusoidu jest porowata.'),
 ('Opróżnia się do kanalików Heringa.', F, 'do nich płynie żółć.')], (BC, ZADNE), 3, [57, 59])
O('sitko', 'Ściana sinusoidu:', [
 ('Śródbłonek ma okienka i jest nieciągły.', T, 'przez to osocze przechodzi dalej.'),
 ('U człowieka ściana sinusoidu nie ma błony podstawnej.', T, 'choć ogólnie opisuje się skąpą.'),
 ('Otaczają ją włókna siateczkowe.', T, 'leżą na zewnątrz śródbłonka.'),
 ('Do przestrzeni Dissego wnikają mikrokosmki hepatocytów.', T, 'obmywane osoczem.')], 2, [54, 55, 56, 58])
W('sitko', 'Co NIE pasuje do przestrzeni okołozatokowej?', [
 ('mikrokosmki hepatocytów', 'Są w niej.'), ('komórki gwiaździste', 'Są w niej.'), ('osocze krwi', 'Wypełnia ją.'), ('erytrocyty płynące do żyły środkowej', 'Nie pasuje: krwinki płyną sinusoidem.')], 3, 2, [58, 60])

# ---- Ito
K('ito', 'Która komórka magazynuje witaminę A?', [
 ('Komórka Kupffera.', F, 'ona magazynuje głównie żelazo.'), ('Komórka gwiaździsta (Ito).', T, 'w kroplach lipidowych.'),
 ('Cholangiocyt.', F, 'to nabłonek dróg żółciowych.'), ('Komórka śródbłonka.', F, 'śródbłonek nie jest magazynem witamin.')], (AC, ZADNE), 1, [29, 68])
O('ito', 'Komórki Ito:', [
 ('Leżą w przestrzeni okołozatokowej.', T, 'po zewnętrznej stronie śródbłonka.'),
 ('Są pochodzenia nabłonkowego.', F, 'są mezenchymalne.'),
 ('Łatwo je zobaczyć w rutynowym barwieniu.', F, 'trudno je dostrzec.'),
 ('Po uszkodzeniu stają się miofibroblastami.', T, 'i biorą udział we włóknieniu.')], 2, [67, 69, 70, 72])
W('ito', 'Czego NIE robią komórki gwiaździste?', [
 ('wytwarzają macierz pozakomórkową', 'Robią to.'), ('wydzielają cytokiny', 'Robią to.'), ('magazynują witaminy rozpuszczalne w tłuszczach', 'Robią to.'), ('fagocytują stare erytrocyty', 'Nie: to komórki Kupffera.')], 3, 2, [68, 71, 73])

# ---- powierzchnie
K('wymiana', 'Która powierzchnia hepatocytu wydziela białka osocza?', [
 ('Sinusoidalna, czyli podstawno-boczna.', T, 'zwrócona do krwi.'), ('Szczytowa, tworząca kanalik.', F, 'ona wydziela żółć.'),
 ('Wyłącznie ta stykająca się z drugim hepatocytem w kanaliku.', F, 'to strona żółciowa.'), ('Żadna, białka wydzielają komórki Kupffera.', F, 'białka wydzielają hepatocyty.')], (BC, ZADNE), 1, [82])
R('wymiana', 'Która powierzchnia hepatocytu?', ('sinusoidalna', 'szczytowa'), [
 ('Jest mniejsza.', 1, 'szczytowe powierzchnie są mniejsze.'), ('Tworzy kanalik żółciowy.', 1, 'z sąsiednim hepatocytem.'),
 ('Pobiera składniki z osocza.', 0, 'od strony krwi.'), ('Nazywana też podstawno-boczną.', 0, 'to ta sama domena.')], 2, [82, 83])
O('wymiana', 'Zwłóknienie w marskości:', [
 ('Tkanka łączna może wypełniać przestrzeń Dissego.', T, 'i oddziela komórki od krwi.'),
 ('Zakłóca wymianę między hepatocytami a sinusoidami.', T, 'to skutek bariery.'),
 ('Może prowadzić do zaburzeń krzepnięcia.', T, 'białka nie trafiają do krwi.'),
 ('Powoduje nadmiar albumin w osoczu.', F, 'powoduje hipoalbuminemię.')], 2, [123, 124])

# ---- jądra
L('jadra', 'Jaka część hepatocytów jest poliploidalna?', [('ok. 5%', 'Dużo więcej: ok. połowa.'), ('ok. 25%', 'Za mało: ok. 50%.'), ('ok. 50%', 'Tak, mniej więcej połowa.'), ('ok. 90%', 'Za dużo: ok. 50%.')], 2, 3, [37])
K('jadra', 'Jak wygląda cytoplazma hepatocytu w rutynowym barwieniu?', [
 ('Kwasochłonna, bogata w mitochondria.', T, 'stąd różowa barwa.'), ('Zasadochłonna, bo nie ma mitochondriów.', F, 'jest kwasochłonna i ma ich dużo.'),
 ('Pusta, wypełniona śluzem.', F, 'hepatocyt nie jest komórką śluzową.'), ('Kwasochłonna, uboga w mitochondria.', F, 'mitochondriów jest dużo.')], (BD, ZADNE), 3, [35])
O('jadra', 'Jądro hepatocytu:', [
 ('Jest duże, okrągłe i centralne.', T, 'leży pośrodku komórki.'),
 ('Komórki prawie nigdy nie mają dwóch jąder.', F, 'często są dwujądrzaste.'),
 ('Poliploidalne komórki mają 2–8 razy więcej chromosomów.', T, 'tak się to określa.'),
 ('Jest spłaszczone i leży u podstawy komórki.', F, 'jest okrągłe i centralne.')], 1, [34, 36, 37])

# ---- RER
K('rer', 'Gdzie zasadochłonność cytoplazmy hepatocytów jest zwykle wyraźniejsza?', [
 ('Przy przestrzeniach wrotnych.', T, 'więcej tam siateczki szorstkiej.'), ('Przy żyle środkowej.', F, 'częściej przy przestrzeniach wrotnych.'),
 ('Tylko w komórkach dwujądrzastych.', F, 'zależy od położenia w płaciku.'), ('Wszędzie dokładnie tak samo.', F, 'często jest silniejsza okołowrotnie.')], (BC, ZADNE), 2, [130])
W('rer', 'Które białko lub zadanie NIE pasuje do siateczki szorstkiej hepatocytu?', [
 ('apolipoproteiny', 'Powstają w tej linii.'), ('transferyna', 'Powstaje w tej linii.'), ('albuminy', 'Powstają w tej linii.'), ('sprzęganie bilirubiny z glukuronianem', 'Nie: robi to siateczka gładka.')], 3, 1, [23, 129])
O('rer', 'Synteza białek w hepatocycie:', [
 ('RER skupia się na syntezie białek osocza.', T, 'to białka wydzielane do krwi.'),
 ('Hepatocyt ma liczne kompleksy Golgiego.', T, 'nie jeden.'),
 ('Białka osocza hepatocyt wydziela do kanalika żółciowego.', F, 'trafiają do przestrzeni okołozatokowej.'),
 ('RER nadaje cytoplazmie zasadochłonność.', T, 'przez liczne rybosomy.')], 1, [129, 151, 130])

# ---- stłuszczenie
K('tluszcz', 'Które zdanie o stłuszczeniu wątroby jest prawdziwe?', [
 ('Jest stanem odwracalnym.', T, 'komórki mogą wrócić do normy.'), ('Jest stanem nieodwracalnym.', F, 'jest odwracalne.'),
 ('Polega na gromadzeniu dużych kropli triglicerydów.', T, 'to jego definicja.'), ('Polega na gromadzeniu dużych ziaren glikogenu.', F, 'chodzi o triglicerydy.')], (AC, BD), 3, [154])
W('tluszcz', 'Co NIE pasuje do stłuszczenia i jego następstw?', [
 ('alkoholizm jako częsta przyczyna', 'To pasuje.'), ('otyłość jako częsta przyczyna', 'To pasuje.'), ('steatohepatitis jako następstwo', 'To pasuje.'), ('niedobór albumin jako definicja', 'Nie pasuje: definicją są duże krople lipidów.')], 3, 2, [155, 156])
O('tluszcz', 'Stłuszczeniowe zapalenie wątroby:', [
 ('Może wynikać z nagromadzenia tłuszczu w hepatocytach.', T, 'to następstwo stłuszczenia.'),
 ('Nazywa się steatohepatitis.', T, 'to jego nazwa.'),
 ('Ma charakter postępujący.', T, 'w przeciwieństwie do prostego stłuszczenia.'),
 ('Stłuszczenie ma tylko jedną przyczynę.', F, 'ma ich wiele.')], 1, [155, 156])

# ---- SER
K('ser', 'Które organellum hepatocytu rozrasta się przy długim braniu barbituranów?', [
 ('Siateczka szorstka.', F, 'rozrasta się gładka.'), ('Siateczka gładka.', T, 'rośnie zdolność odtruwania.'),
 ('Aparat Golgiego.', F, 'rozrasta się siateczka gładka.'), ('Lizosomy.', F, 'rozrasta się siateczka gładka.')], (AC, ZADNE), 1, [136, 202])
W('ser', 'Która reakcja NIE należy do wymienianych reakcji siateczki gładkiej?', [
 ('utlenianie', 'Należy.'), ('metylacja', 'Należy.'), ('sprzęganie', 'Należy.'), ('synteza białek osocza', 'Nie: to siateczka szorstka.')], 3, 1, [134])
O('ser', 'Siateczka gładka hepatocytu:', [
 ('Jest skupiona głównie tuż przy jądrze.', F, 'rozkłada się dość równomiernie.'),
 ('Przerabia sterydy i barbiturany.', T, 'to jej substraty.'),
 ('Przerabia leki przeciwhistaminowe i przeciwdrgawkowe.', T, 'także one.'),
 ('Produkty jej pracy zwykle trafiają do krwi, a nie do żółci.', F, 'zwykle usuwa się je z żółcią.')], 1, [131, 132, 133, 135])

# ---- peroksysomy
K('peroks', 'W co peroksysomy hepatocytu zamieniają nadmiar puryn?', [
 ('W mocznik.', F, 'mocznik powstaje z aminokwasów.'), ('W kwas moczowy.', T, 'to ich zadanie.'),
 ('W bilirubinę.', F, 'bilirubina powstaje z hemu.'), ('W kwas glukuronowy.', F, 'puryny dają kwas moczowy.')], (AC, ZADNE), 2, [150])
W('peroks', 'Co NIE jest zadaniem peroksysomów hepatocytu?', [
 ('utlenianie nadmiaru kwasów tłuszczowych', 'To ich zadanie.'), ('rozkład nadtlenku wodoru', 'To ich zadanie.'), ('udział w odtruwaniu', 'To ich zadanie.'), ('synteza albumin', 'Nie: to siateczka szorstka.')], 3, 1, [148, 149, 191])
O('peroks', 'Peroksysomy:', [
 ('Nadtlenek wodoru rozkłada w nich katalaza.', T, 'powstaje przy utlenianiu tłuszczów.'),
 ('Nadtlenek wodoru rozkłada w nich transferaza glukuronylowa.', F, 'rozkłada go katalaza.'),
 ('Są w hepatocytach nieliczne.', F, 'są liczne.'),
 ('Utleniają nadmiar kwasów tłuszczowych.', T, 'to jedna z głównych funkcji.')], 2, [148, 149])

# ---- kanalik
K('kanalik', 'Co zamyka światło kanalika żółciowego?', [
 ('Obwódki zamykające.', T, 'nie pozwalają żółci wyciec.'), ('Komórki śródbłonka.', F, 'śródbłonek wyściela sinusoidy.'),
 ('Pochewka tkanki łącznej.', F, 'pochewkę ma przewód międzypłacikowy.'), ('Własny nabłonek sześcienny.', F, 'kanalik nie ma własnego nabłonka.')], (BD, ZADNE), 1, [87])
O('kanalik', 'Kanaliki żółciowe:', [
 ('Są częścią triady wątrobowej.', F, 'w triadzie są przewody międzypłacikowe.'),
 ('Mają bezpośredni kontakt z osoczem.', F, 'są odgrodzone połączeniami.'),
 ('Graniczą bezpośrednio ze śródbłonkiem.', F, 'leżą między hepatocytami.'),
 ('Są największymi gałęziami dróg żółciowych.', F, 'są najmniejsze.')], 2, [87, 98, 86])
K('kanalik', 'Które zdanie o budowie kanalika żółciowego jest prawdziwe?', [
 ('Tworzą go rowki na szczytowych powierzchniach dwóch hepatocytów.', T, 'ustawione naprzeciw siebie.'),
 ('Hepatocyty przy nim łączą m.in. desmosomy.', T, 'obok obwódek zamykających.'),
 ('Mikrokosmki hepatocytów powiększają jego powierzchnię.', T, 'są krótkie i liczne.'),
 ('Sieć kanalików kończy się w pobliżu przestrzeni wrotnych.', T, 'tam przechodzą w kanaliki Heringa.')], (WSZ, ZADNE), 2, [85, 86, 90, 96])

# ---- skład żółci
K('sklad', 'Czym sole kwasów żółciowych różnią się od samych kwasów?', [
 ('Mają mniej protonów.', T, 'tak opisuje się sole.'), ('Mają więcej protonów.', F, 'mają ich mniej.'),
 ('Są białkami osocza.', F, 'to pochodne kwasów organicznych.'), ('Zawierają hem.', F, 'hem daje bilirubinę.')], (BC, ZADNE), 2, [107])
W('sklad', 'Czego NIE wymienia się wśród składników żółci?', [
 ('kwasów tłuszczowych', 'Są w żółci.'), ('fosfolipidów i cholesterolu', 'Są w żółci.'), ('bilirubiny i elektrolitów', 'Są w żółci.'), ('albumin i fibrynogenu', 'Nie: te białka idą do krwi.')], 3, 1, [110, 111, 106])
O('sklad', 'Żółć w płaciku:', [
 ('Płynie od środka płacika na obwód.', T, 'ku przestrzeniom wrotnym.'),
 ('Płynie w tym samym kierunku co krew.', F, 'płynie przeciwnie do krwi.'),
 ('Zawiera kwas cholowy.', T, 'to przykład kwasu żółciowego.'),
 ('Płynie do żyły środkowej.', F, 'do żyły środkowej płynie krew.')], 1, [97, 106])

# ---- pochodzenie składników
K('zolc-ser', 'Skąd pochodzi większość składników żółci?', [
 ('Jest syntetyzowana w siateczce gładkiej.', F, 'w SER powstaje tylko część.'), ('Jest pobierana z przestrzeni okołozatokowej.', T, 'hepatocyt je przejmuje i oddaje.'),
 ('Jest wytwarzana przez komórki Kupffera.', F, 'głównie pochodzą z osocza.'), ('Jest wytwarzana przez cholangiocyty.', F, 'hepatocyt pobiera je z przestrzeni Dissego.')], (AC, ZADNE), 2, [112])
O('zolc-ser', 'Wydzielanie żółci przez hepatocyt:', [
 ('Odbywa się tylko po posiłku.', F, 'odbywa się nieustannie.'),
 ('Część składników powstaje w siateczce gładkiej.', T, 'reszta pochodzi z krwi.'),
 ('Aparaty Golgiego uczestniczą w syntezie składników żółci.', T, 'te same obrabiają białka.'),
 ('Do kanalików hepatocyty nie wydzielają wody.', F, 'wydzielają wodę razem ze składnikami.')], 1, [105, 112, 152, 194])
S('zolc-ser', 'Ułóż drogę składnika pobranego z krwi do żółci.', ['Osocze w przestrzeni Dissego.', 'Powierzchnia podstawno-boczna hepatocytu.', 'Wnętrze hepatocytu.', 'Powierzchnia szczytowa.', 'Kanalik żółciowy.'], 'Komórka pobiera od strony krwi, a oddaje po stronie kanalika.', 1, [113, 112])

# ---- bilirubina
K('bilirubina', 'Kto uwalnia większość bilirubiny?', [
 ('Makrofagi śledziony.', T, 'to główne źródło.'), ('Komórki Kupffera.', F, 'uwalniają też, ale mniej.'),
 ('Hepatocyty strefy I.', F, 'hepatocyty ją przerabiają.'), ('Komórki Ito.', F, 'Ito magazynują witaminę A.')], (AB, ZADNE), 2, [116])
O('bilirubina', 'Transport i sprzęganie bilirubiny:', [
 ('We krwi płynie w kompleksie z albuminą.', T, 'bo nie rozpuszcza się w wodzie.'),
 ('Sprzęgają ją transferazy glukuronylowe siateczki gładkiej.', T, 'z glukuronianem.'),
 ('Glukuronian bilirubiny jest toksyczny i hydrofobowy.', F, 'jest nietoksyczny i rozpuszczalny w wodzie.'),
 ('Sprzężona bilirubina trafia do kanalików żółciowych.', T, 'i wychodzi z żółcią.')], 1, [117, 137, 172, 173])
R('bilirubina', 'Która postać bilirubiny?', ('niesprzężona', 'sprzężona'), [
 ('Jest hydrofobowa.', 0, 'unika wody.'), ('Jest nietoksycznym glukuronianem.', 1, 'po sprzęgnięciu.'),
 ('Łatwiej wydalić ją z żółcią.', 1, 'bo lepiej się rozpuszcza.'), ('Pochodzi z hemu.', 2, 'obie to ten sam barwnik.')], 2, [138, 172])

# ---- bilirubina w jelicie
S('bili-droga', 'Ułóż etapy krążenia bilirubiny.', ['Wydzielenie z żółcią do dwunastnicy.', 'Przekształcenie przez bakterie jelitowe.', 'Wchłonięcie części barwników przez śluzówkę.', 'Przekształcenie w wątrobie i ponowne wydzielenie.'], 'Najpierw żółć, potem bakterie, wchłanianie i powrót.', 1, [118, 119, 120])
K('bili-droga', 'Kto przekształca bilirubinę w jelicie w inne barwniki?', [
 ('Enzymy trzustkowe.', F, 'robią to bakterie.'), ('Bakterie jelitowe.', T, 'powstają nowe barwniki.'),
 ('Komórki Kupffera.', F, 'są w wątrobie, nie w świetle jelita.'), ('Enterocyty rąbka szczoteczkowego.', F, 'robią to bakterie.')], (AD, ZADNE), 1, [118])
O('bili-droga', 'Wchłonięte pochodne bilirubiny:', [
 ('Mogą wrócić do żółci po przekształceniu w wątrobie.', T, 'to krążenie jelitowo-wątrobowe.'),
 ('Mogą być wydalone przez nerki.', T, 'z moczem.'),
 ('Wchłania się zawsze całość barwników.', F, 'wchłania się tylko część.'),
 ('Wszystkie są wydalane wyłącznie z moczem.', F, 'część wraca z żółcią.')], 2, [119, 120, 121])

# ---- żółtaczka noworodków
K('noworodek', 'Co zmienia niebieskie światło u noworodka z żółtaczką?', [
 ('Sprzęga bilirubinę z glukuronianem.', F, 'światło nie sprzęga barwnika.'), ('Zmienia niesprzężoną bilirubinę w fotoizomer.', T, 'rozpuszczalny w wodzie.'),
 ('Rozkłada hem do żelaza.', F, 'działa na bilirubinę.'), ('Zmienia sprzężoną bilirubinę w niesprzężoną.', F, 'działa w stronę rozpuszczalnej postaci.')], (AC, ZADNE), 2, [176, 177])
O('noworodek', 'Żółtaczka noworodków:', [
 ('Częstą przyczyną jest słabo rozwinięta siateczka gładka.', T, 'nie nadąża ze sprzęganiem.'),
 ('Fotoizomer mogą wydalić nerki.', T, 'bo rozpuszcza się w wodzie.'),
 ('Częstą przyczyną jest słabo rozwinięta siateczka szorstka.', F, 'chodzi o siateczkę gładką.'),
 ('Fotoizomer jest nierozpuszczalny w wodzie.', F, 'jest rozpuszczalny.')], 2, [175, 177])
W('noworodek', 'Co NIE prowadzi do żółtaczki?', [
 ('brak powstawania glukuronianu bilirubiny', 'Prowadzi do żółtaczki.'), ('nieprawidłowe wydalanie glukuronianu', 'Prowadzi do żółtaczki.'), ('niedojrzała siateczka gładka noworodka', 'Prowadzi do żółtaczki.'), ('wydalenie fotoizomeru przez nerki', 'Nie: to leczy żółtaczkę.')], 3, 1, [174, 175])

# ---- przypadek żółtaczka
K('zoltaczka', 'Alkohol, włóknienie i rozbite płaciki. Zaburzenie ułożenia których komórek daje żółtaczkę?', [
 ('Komórek Kupffera.', F, 'nie one wyznaczają kierunek żółci.'), ('Komórek śródbłonka.', F, 'żółć wydzielają hepatocyty.'),
 ('Hepatocytów.', T, 'muszą być właściwie zorientowane.'), ('Komórek gwiaździstych.', F, 'one tworzą włókna, nie żółć.')], (AB, ZADNE), 1, [196, 198])
L('zoltaczka', 'Jaki zakres stężenia bilirubiny w surowicy podano jako normę (mg/dl)?', [('0,3–1,9', 'Tak, taki jest zakres prawidłowy.'), ('1,9–2,5', '1,9 to górna granica.'), ('2,5–3,5', 'To już powyżej normy.'), ('3,5–5,0', 'To znacznie powyżej normy.')], 0, 3, [197])
O('zoltaczka', 'Pacjentka z uszkodzoną wątrobą:', [
 ('Bilirubina 2,5 mg/dl mieści się w normie.', F, 'norma kończy się na 1,9.'),
 ('Zażółcone są twardówki.', T, 'barwnik zalega we krwi.'),
 ('Biopsja pokazuje włóknienie i zaburzone płaciki.', T, 'to obraz włóknienia.'),
 ('Aktywność AST jest obniżona.', F, 'jest podwyższona.')], 1, [196, 197])

# ---- przypadek von Gierke
K('gierke', 'Niedobór którego enzymu rozpoznaje się w chorobie von Gierkego?', [
 ('Glukozo-6-fosfatazy.', T, 'to ten enzym.'), ('Transferazy glukuronylowej.', F, 'ona dotyczy bilirubiny.'),
 ('Katalazy.', F, 'ona rozkłada nadtlenek wodoru.'), ('α-Amylazy.', F, 'to enzym śliny i trzustki.')], (BC, ZADNE), 2, [199])
W('gierke', 'Który objaw NIE pasuje do opisu choroby von Gierkego?', [
 ('powiększona wątroba i nerki', 'Pasuje.'), ('hipoglikemia', 'Pasuje.'), ('zahamowanie wzrostu', 'Pasuje.'), ('żółte twardówki po alkoholu', 'Nie pasuje: to inny przypadek.')], 3, 1, [200])
O('gierke', 'Hepatocyty w chorobie von Gierkego:', [
 ('Gromadzą się w nich ziarna glikogenu.', T, 'zapas rośnie.'),
 ('Gromadzą się w nich duże krople triglicerydów jako cecha rozpoznawcza.', F, 'gromadzi się glikogen.'),
 ('Gromadzą się w nich ziarna zymogenu.', F, 'te należą do komórek trzustki.'),
 ('Gromadzi się w nich więcej rybosomów.', F, 'gromadzi się glikogen.')], 2, [201, 142])

# ---- H: drzewo żółciowe
S('drogi', 'Ułóż drogi żółci od hepatocytu w dół.', ['Kanalik żółciowy.', 'Kanalik Heringa.', 'Przewód międzypłacikowy.', 'Przewód wątrobowy prawy lub lewy.', 'Przewód wątrobowy wspólny.'], 'Od szczeliny między komórkami do coraz grubszych pni.', 1, [203])
K('drogi', 'Który odcinek drogi żółci nie ma ściany z cholangiocytów?', [
 ('Kanalik żółciowy.', T, 'tworzą go błony hepatocytów.'), ('Kanalik Heringa.', F, 'ma sześcienne cholangiocyty.'),
 ('Przewód międzypłacikowy.', F, 'ma cholangiocyty.'), ('Przewód żółciowy wspólny.', F, 'ma walcowate cholangiocyty.')], (CD, ZADNE), 1, [246, 203])
O('drogi', 'Drzewo żółciowe:', [
 ('Przewody zlewają się w zbieżną sieć.', T, 'z cienkich powstają grubsze.'),
 ('Z połączenia z pęcherzykowym powstaje przewód żółciowy wspólny.', T, 'tak łączą się obie drogi.'),
 ('Kanalik Heringa leży dalej niż przewód międzypłacikowy.', F, 'leży przed nim.'),
 ('Przewody pozawątrobowe mają nabłonek wielowarstwowy.', F, 'mają jedną warstwę.')], 2, [203, 246])

# ---- ściana przewodów
K('pzw', 'Jaki nabłonek mają przewody wątrobowe, pęcherzykowy i żółciowy wspólny?', [
 ('Jednowarstwowy walcowaty.', T, 'tworzą go cholangiocyty.'), ('Wielowarstwowy walcowaty.', F, 'jest jednowarstwowy.'),
 ('Jednowarstwowy płaski.', F, 'jest walcowaty.'), ('Wielorzędowy z rzęskami.', F, 'jest jednowarstwowy walcowaty.')], (AD, ZADNE), 3, [206])
O('pzw', 'Ściana dróg pozawątrobowych:', [
 ('Blaszka właściwa i podśluzówka są stosunkowo cienkie.', T, 'te rury głównie przewodzą.'),
 ('Otacza je gruba mięśniówka prążkowana.', F, 'to cienka mięśniówka gładka.'),
 ('Mięśniówka grubieje ku dwunastnicy.', T, 'na końcu tworzy zwieracz.'),
 ('Nie mają błony podśluzowej.', F, 'mają cienką podśluzówkę.')], 2, [207, 209, 210])
W('pzw', 'Co NIE pasuje do ściany przewodu żółciowego wspólnego?', [
 ('walcowate cholangiocyty', 'Pasuje.'), ('cienka blaszka właściwa', 'Pasuje.'), ('mięśniówka gładka', 'Pasuje.'), ('przydanka jedyną warstwą pod nabłonkiem', 'Nie: są blaszka, podśluzówka i mięśnie.')], 3, 2, [206, 207, 209])

# ---- cholangiocyty
K('cholang', 'Które drogi żółci wyściela jedna warstwa cholangiocytów?', [
 ('Kanaliki żółciowe.', F, 'tworzą je błony hepatocytów.'), ('Kanaliki Heringa.', T, 'tu cholangiocyty są sześcienne.'),
 ('Przewód żółciowy wspólny.', T, 'tu są walcowate.'), ('Sinusoidy.', F, 'to naczynia ze śródbłonkiem.')], (BC, ZADNE), 2, [246])
O('cholang', 'Cholangiocyty:', [
 ('Są sześcienne lub walcowate.', T, 'zależnie od odcinka.'),
 ('W pęcherzyku wyspecjalizowane są w pobieraniu wody.', T, 'zagęszczają żółć.'),
 ('W pęcherzyku są płaskie i wielowarstwowe.', F, 'są walcowate w jednej warstwie.'),
 ('W przewodach poza wątrobą tworzą kilka warstw.', F, 'zawsze jedną.')], 1, [249, 246])
R('cholang', 'Jaka komórka?', ('cholangiocyt', 'hepatocyt'), [
 ('Wyściela przewody żółciowe.', 0, 'to nabłonek dróg.'), ('Ma często dwa jądra i jest duży.', 1, 'to hepatocyt.'),
 ('W pęcherzyku pobiera wodę z żółci.', 0, 'walcowaty cholangiocyt.'), ('Jest komórką nabłonkową.', 2, 'obie są nabłonkowe.')], 2, [249, 33, 36])

# ---- przewód pęcherzykowy
K('pech-przewod', 'Jakie gruczoły występują w niektórych obszarach przewodu pęcherzykowego?', [
 ('Surowicze.', F, 'są śluzowe.'), ('Śluzowe.', T, 'w niektórych odcinkach ściany.'),
 ('Łojowe.', F, 'są śluzowe.'), ('Dokrewne wysp.', F, 'są śluzowe.')], (AC, ZADNE), 1, [208])
O('pech-przewod', 'Przewód pęcherzykowy:', [
 ('Łączy się z przewodem wątrobowym wspólnym.', T, 'dalej biegnie żółciowy wspólny.'),
 ('Ma nabłonek walcowaty z cholangiocytów.', T, 'jak inne duże drogi.'),
 ('Gruczoły śluzowe ma na całej długości.', F, 'tylko w niektórych obszarach.'),
 ('Łączy się bezpośrednio z przewodem trzustkowym.', F, 'łączy się z wątrobowym wspólnym.')], 2, [208, 206])
S('pech-przewod', 'Ułóż drogę żółci po skurczu pęcherzyka.', ['Pęcherzyk żółciowy.', 'Przewód pęcherzykowy.', 'Przewód żółciowy wspólny.', 'Dwunastnica.'], 'Z magazynu przez bocznicę do głównej drogi i jelita.', 1, [208])

# ---- pęcherzyk i hormony
L('pecherzyk', 'Ile zagęszczonej żółci może przechować pęcherzyk?', [('2–5 ml', 'Za mało: 30–50 ml.'), ('5–10 ml', 'Za mało: 30–50 ml.'), ('10–20 ml', 'Za mało: 30–50 ml.'), ('30–50 ml', 'Tak.')], 3, 3, [213])
K('pecherzyk', 'Które komórki wydzielają cholecystokininę?', [
 ('Komórki I jelita cienkiego.', T, 'kurczy ona pęcherzyk.'), ('Komórki S jelita cienkiego.', F, 'S wydzielają sekretynę.'),
 ('Cholangiocyty pęcherzyka.', F, 'CCK pochodzi z jelita.'), ('Komórki G odźwiernika.', F, 'CCK wydzielają komórki I.')], (BD, ZADNE), 2, [262, 224, 250])
O('pecherzyk', 'Hormony i usunięcie pęcherzyka:', [
 ('Sekretyna hamuje w pęcherzyku wydzielanie wody i wodorowęglanów.', F, 'sekretyna je pobudza.'),
 ('CCK pobudza także enzymy trzustkowe.', T, 'to ten sam hormon.'),
 ('Pęcherzyk usuwa się m.in. z powodu przewlekłego zapalenia.', T, 'albo niedrożności.'),
 ('Po usunięciu pęcherzyka żółć przestaje płynąć do jelit.', F, 'płynie bezpośrednio z wątroby do jelit.')], 2, [226, 227, 262, 263])

# ---- ściana pęcherzyka
K('sciana', 'Która cecha charakteryzuje pęcherzyk żółciowy?', [
 ('Wydziela śluz.', T, 'z ziarnistości przy szczycie komórek.'), ('Ma grubą błonę podśluzową.', F, 'nie ma wyraźnej podśluzówki.'),
 ('Jest cały pokryty błoną surowiczą.', F, 'od wątroby ma przydankę.'), ('Rozcieńcza żółć.', F, 'zagęszcza ją, pobierając wodę.')], (BD, ZADNE), 2, [214, 216, 239], str='369–372')
O('sciana', 'Ściana pęcherzyka:', [
 ('Nabłonek jest jednowarstwowy walcowaty.', T, 'na unaczynionej blaszce właściwej.'),
 ('Fałdy najlepiej widać w pustym pęcherzyku.', T, 'przy napełnianiu się wygładzają.'),
 ('Mięśniówka jest gruba i ma dwie równe warstwy.', F, 'jest cienka, pęczki w kilku kierunkach.'),
 ('Blaszka właściwa jest słabo unaczyniona.', F, 'jest dobrze unaczyniona.')], 1, [214, 215, 217, 248])
W('sciana', 'Która warstwa NIE występuje w ścianie pęcherzyka?', [
 ('błona śluzowa', 'Występuje.'), ('błona mięśniowa', 'Występuje.'), ('przydanka lub surowicza', 'Występuje.'), ('wyraźna błona podśluzowa', 'Nie ma jej wśród warstw.')], 3, 2, [214, 215, 216])

# ---- kamienie
K('zagesz', 'Które kamienie żółciowe są najczęstsze?', [
 ('Cholesterolowe.', T, 'z żółci przesyconej cholesterolem.'), ('Brązowe pigmentowe.', F, 'najczęstsze są cholesterolowe.'),
 ('Czarne pigmentowe.', F, 'najczęstsze są cholesterolowe.'), ('Glikogenowe.', F, 'takich tu nie ma.')], (BC, ZADNE), 1, [242])
O('zagesz', 'Kamica żółciowa:', [
 ('Zwykle dotyczy żółci z nadmiarem prawidłowych składników.', T, 'nie trzeba obcych substancji.'),
 ('Kamienie pigmentowe powstają z bilirubiny sprzężonej.', F, 'z niesprzężonej.'),
 ('Sprzyja im przewlekła hemoliza, np. anemia sierpowata.', T, 'przybywa niesprzężonej bilirubiny.'),
 ('Częściej powoduje niedrożność niż zapalenie pęcherzyka.', F, 'częściej zapalenie.')], 2, [241, 243, 244, 245])
W('zagesz', 'Co NIE pasuje do kamieni pigmentowych?', [
 ('barwa brązowa lub czarna', 'Pasuje.'), ('nadmiar niesprzężonej bilirubiny', 'Pasuje.'), ('przewlekła hemoliza', 'Pasuje.'), ('przesycenie żółci cholesterolem', 'Nie: to kamienie cholesterolowe.')], 3, 1, [243, 244])

# ---- pompy
K('pompy', 'Jak nabłonek pęcherzyka usuwa wodę z żółci?', [
 ('Czynne pompy wody w błonie szczytowej.', F, 'czynny jest transport Na+ podstawno-bocznie.'),
 ('Pompy Na+ w błonie szczytowej, woda idzie biernie.', F, 'pompy leżą podstawno-bocznie.'),
 ('Czynne pompy wody w błonie podstawno-bocznej.', F, 'woda nie ma własnej pompy.'),
 ('Pompy Cl− w błonie szczytowej, sód idzie biernie.', F, 'kluczowy jest sód.')], (BD, ZADNE), 3, [220, 221])
S('pompy', 'Ułóż kroki zagęszczania żółci.', ['Pompy wyrzucają Na+ przez błonę podstawno-boczną.', 'Woda podąża biernie z żółci.', 'Żółć w pęcherzyku staje się bardziej stężona.'], 'Najpierw czynny sód, potem bierna woda.', 1, [220, 221])
O('pompy', 'Komórki nabłonka pęcherzyka:', [
 ('Mają mikrokosmki i wyraźne mitochondria.', T, 'to znaki czynnego transportu.'),
 ('U szczytu mają ziarnistości ze śluzem.', T, 'pęcherzyk wydziela śluz.'),
 ('Ich mitochondria dostarczają energii pompom.', T, 'sód wymaga energii.'),
 ('Pobierają wodę przez rzęski szczytowe.', F, 'przez mikrokosmki.')], 1, [218, 238, 239])

# ---- szpary
K('szpary', 'Dokąd woda z przestrzeni między komórkami pęcherzyka jest szybko usuwana?', [
 ('Do naczyń włosowatych blaszki właściwej.', T, 'krew zabiera płyn.'), ('Z powrotem do światła pęcherzyka.', F, 'płynie do naczyń.'),
 ('Do gruczołów śluzowych.', F, 'zabierają ją włośniczki.'), ('Do kanalików żółciowych.', F, 'kanaliki leżą w wątrobie.')], (CD, ZADNE), 1, [237], str='369–370')
O('szpary', 'Droga wody przez nabłonek pęcherzyka:', [
 ('Komórki rozdzielają duże przestrzenie.', T, 'to znak przenoszenia płynu.'),
 ('Woda wychodzi przez pofałdowane błony podstawno-boczne.', T, 'do przestrzeni między komórkami.'),
 ('Woda wchodzi do komórki przez błonę podstawną.', F, 'wchodzi od szczytu, przez mikrokosmki.'),
 ('W przestrzeniach woda jest magazynowana na stałe.', F, 'szybko zabierają ją naczynia.')], 2, [219, 237])
R('szpary', 'Który nabłonek?', ('pęcherzyk żółciowy', 'przewód prążkowany'), [
 ('Główny skutek to ubytek wody.', 0, 'żółć gęstnieje.'), ('Odzyskuje przede wszystkim Na+.', 1, 'ślina staje się hipotoniczna.'),
 ('Ma fałdy błony i mitochondria.', 2, 'oba przenoszą jony.'), ('Wytwarzana ciecz jest lekko hipotoniczna.', 1, 'to ślina.')], 2, [219, 259, 258])

# ---- bańka
K('banka', 'Co reguluje przepływ żółci do jelita cienkiego?', [
 ('Zwieracz z mięśniówki w brodawce dwunastniczej.', T, 'mięśnie tworzą tam pierścień.'), ('Fałdy błony śluzowej pęcherzyka.', F, 'reguluje zwieracz.'),
 ('Gruczoły śluzowe przewodu pęcherzykowego.', F, 'reguluje zwieracz.'), ('Obwódki zamykające kanalików.', F, 'one uszczelniają kanalik.')], (BC, ZADNE), 1, [211])
R('banka', 'Która brodawka dwunastnicy?', ('większa (Vatera)', 'mniejsza'), [
 ('Uchodzi przez nią bańka wątrobowo-trzustkowa.', 0, 'żółć i sok razem.'), ('Uchodzi przez nią przewód trzustkowy dodatkowy.', 1, 'osobno.'),
 ('Wypływa przez nią żółć.', 0, 'przez bańkę.'), ('Wypływa przez nią sok trzustkowy.', 2, 'każdą z nich trafia sok z trzustki.')], 2, [230, 231, 232], str='369')
O('banka', 'Bańka i trzustka:', [
 ('Żółć i sok trzustkowy mieszają się przed dwunastnicą.', T, 'w bańce.'),
 ('Kamienie żółciowe mogą przyczynić się do ostrego zapalenia trzustki.', T, 'to jedna z przyczyn.'),
 ('W ostrym zapaleniu enzymy trawią tkankę trzustki.', T, 'uaktywniają się wewnątrz.'),
 ('Przewód dodatkowy łączy się w bańce z żółciowym.', F, 'uchodzi osobno.')], 2, [233, 264, 232], str='359, 369')

# ---- przypadek ślinianka
K('slinianka', 'Przewody prążkowane przyusznicy zniszczone. Wchłanianie czego ucierpi najbardziej?', [
 ('Na+', T, 'to ich kluczowe zadanie.'), ('H2O', F, 'kluczowy jest sód.'), ('HCO3−', F, 'kluczowy jest sód.'), ('Ca2+', F, 'kluczowy jest sód.')], (BC, ZADNE), 2, [254, 259])
O('slinianka', 'Przewód prążkowany:', [
 ('Prążki to fałdy podstawne z mitochondriami.', T, 'widoczne w części przypodstawnej.'),
 ('Czyni ślinę wyraźnie hipertoniczną.', F, 'ślina staje się lekko hipotoniczna.'),
 ('Komórki przewodów resorbują Na+ i Cl−.', T, 'w dużych ilościach.'),
 ('Jego komórki są płaskie.', F, 'są walcowate.')], 2, [256, 258, 259])
W('slinianka', 'Co NIE pasuje do opisanego przypadku?', [
 ('nacieki zapalne w przyusznicy', 'Pasuje.'), ('uszkodzone pęcherzyki i przewody', 'Pasuje.'), ('suchość oczu i ust', 'Pasuje.'), ('ślinotok jako główny objaw', 'Nie pasuje: chora ma sucho w ustach.')], 3, 1, [252, 253])
