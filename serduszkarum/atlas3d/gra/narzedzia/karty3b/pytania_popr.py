# -*- coding: utf-8 -*-
# poprawki: bez rozmiarów w "liczba", bez pytań opartych tylko na podpisach rycin, ok. 1/3 E/F, "ocen" także 0 i 4
def usun(karta, typ):
    idx = [i for i, q in enumerate(Q) if q['karta'] == karta and q['typ'] == typ]
    assert len(idx) == 1, (karta, typ, len(idx))
    return Q.pop(idx[0])
def na(karta, typ, fn):
    i = [i for i, q in enumerate(Q) if q['karta'] == karta and q['typ'] == typ]
    assert len(i) == 1, (karta, typ); i = i[0]
    old = Q.pop(i); n = len(Q); fn(); assert len(Q) == n + 1; Q.insert(i, Q.pop())

# 1. rozmiary w "liczba"
usun('k-przelyk-gruczoly', 'liczba'); usun('k-wpust-granica', 'liczba')
W('k-przelyk-gruczoly', [15, 36, 257], 1, 'Które zdanie o ścianie przełyku nie jest prawdziwe?', [
 ('Cztery główne warstwy ściany są wyraźnie wykształcone.', 'To prawda.'),
 ('Większość narządu okrywa przydanka.', 'To prawda.'),
 ('Błonę surowiczą pokrywa mezotelium.', 'To prawda.'),
 ('Cały przełyk jest okryty błoną surowiczą.', 'Surowiczą ma tylko odcinek w jamie otrzewnej.')], 3)
R('k-wpust-granica', [101, 258], 2, 'Po której stronie granicy przełyk–żołądek to występuje?', ['przełyk', 'żołądek'], [
 ('Nabłonek wielowarstwowy płaski.', 0, 'Kończy się na granicy.'),
 ('Nabłonek jednowarstwowy walcowaty.', 1, 'Zaczyna się za granicą.'),
 ('Wpuklenia w liczne rozgałęzione cewki.', 1, 'Tworzą je komórki walcowate.'),
 ('Błona śluzowa jako część ściany.', 2, 'Oba narządy ją mają.')])

# 2. kwas i wymiennik: tylko fakty z tekstu
usun('k-kwas-etapy', 'kolejnosc'); usun('k-kwas-etapy', 'ocen')
S('k-kwas-etapy', [133, 135, 142], 2, 'Ułóż etapy powstawania kwasu solnego.', [
 ('Woda i CO2 dzięki anhydrazie węglanowej dają H+ i HCO3-.', 'Pierwszy krok w komórce.'),
 ('H+ jest wypompowywany szczytem komórki razem z Cl-.', 'Jony opuszczają cytoplazmę.'),
 ('W świetle gruczołu H+ i Cl- tworzą HCl.', 'Kwas powstaje poza komórką.')])
O('k-kwas-etapy', [133, 135, 142], 3, 'Oceń zdania o komórce okładzinowej.', [
 ('Anhydraza węglanowa rozkłada gotowy kwas solny.', False, 'Przekształca wodę i CO2 w HCO3- i H+.'),
 ('Jony HCO3- wypływają z komórki szczytem.', False, 'Są transportowane z części podstawnej.'),
 ('HCl powstaje w cytoplazmie i czeka w ziarnach.', False, 'Powstaje w świetle gruczołu.'),
 ('Jony Cl- opuszczają komórkę przez część podstawną razem z H+.', False, 'Wychodzą częścią szczytową.')])
def f():
    K('k-wymiennik', [134, 143], 3, 'Które zdanie o wodorowęglanach komórki okładzinowej jest prawdziwe?', [
     ('Są wydzielane do światła gruczołu razem z protonami.', 'Idą w stronę tkanki.'),
     ('Są transportowane z podstawnej części komórki.', 'Prawda.'),
     ('Zakwaszają błaszkę właściwą.', 'Utrzymują jej pH bliższe obojętnemu.'),
     ('Powstają z cząsteczek HCl w świetle.', 'Powstają z wody i CO2 w komórce.')], ['A i C są poprawne', NONE], 1)
na('k-wymiennik', 'kolokwium', f)
def f():
    R('k-wymiennik', [134, 135, 143], 3, 'Przypisz do strony komórki okładzinowej.', ['strona szczytowa', 'strona podstawna'], [
     ('Wypompowywanie H+.', 0, 'Protony idą do światła.'),
     ('Transport HCO3- na zewnątrz komórki.', 1, 'Idzie w stronę tkanki.'),
     ('Wydostawanie się Cl- razem z H+.', 0, 'Jony idą do światła.'),
     ('Dostawa wodorowęglanów do blaszki właściwej.', 1, 'Tam neutralizują otoczenie.')])
na('k-wymiennik', 'roznica', f)

# 3. kanalik: bez podpisów rycin
def f():
    O('k-kanalik', [131, 132], 2, 'Oceń zdania o kanaliku.', [
     ('To wgłobienie błony od strony szczytowej.', True, 'Jest głębokie i okrągłe.'),
     ('Ma tysiące mikrokosmków.', True, 'Dają ogromną powierzchnię.'),
     ('Cechuje aktywną komórkę okładzinową.', True, 'To jej cecha ultrastrukturalna.'),
     ('Cechuje przede wszystkim komórkę główną.', False, 'To cecha komórki okładzinowej.')])
na('k-kanalik', 'ocen', f)
def f():
    W('k-kanalik', [131, 132], 1, 'Która cecha nie dotyczy kanalika aktywnej komórki?', [
     ('Głębokie wpuklenie błony szczytowej.', 'Tak właśnie wygląda.'),
     ('Tysiące mikrokosmków.', 'Wypełniają go.'),
     ('Wpuklenie błony podstawnej.', 'Kanalik powstaje od szczytu.'),
     ('Duże pole powierzchni.', 'To jego sens.')], 2)
na('k-kanalik', 'wyjatek', f)

# 4. spoczynek: tylko to, co wynika z tekstu
usun('k-spoczynek-okladzinowej', 'kolejnosc')
def f():
    K('k-spoczynek-okladzinowej', [131, 132, 144], 2, 'Które zdanie o pracującej komórce okładzinowej jest prawdziwe?', [
     ('Ma głęboki kanalik z tysiącami mikrokosmków.', 'Prawda.'),
     ('Jej mitochondria służą przede wszystkim syntezie białek na eksport.', 'Dają energię pompom jonowym.'),
     ('Ma zapas zymogenu przy szczycie.', 'To cecha komórki głównej.'),
     ('Jej kanalik zamyka się przed światłem.', 'To wgłobienie powierzchni szczytowej.')], ['A i C są poprawne', NONE], 0)
na('k-spoczynek-okladzinowej', 'kolokwium', f)
def f():
    W('k-spoczynek-okladzinowej', [130, 131, 144], 2, 'Co nie charakteryzuje komórki okładzinowej przy pracy?', [
     ('Kanalik wewnątrzkomórkowy.', 'To jej znak.'),
     ('Liczne mitochondria.', 'Zasilają pompy.'),
     ('Kwasochłonna cytoplazma.', 'Od mitochondriów.'),
     ('Ziarnistości z pepsynogenem.', 'Mają je komórki główne.')], 3)
na('k-spoczynek-okladzinowej', 'wyjatek', f)
O('k-spoczynek-okladzinowej', [130, 144], 2, 'Oceń zdania o mitochondriach komórki okładzinowej.', [
 ('Jest ich bardzo dużo.', True, 'Dlatego cytoplazma jest kwasochłonna.'),
 ('Dają energię przede wszystkim pompom jonowym.', True, 'To główny odbiorca.'),
 ('Odpowiadają za zasadochłonność cytoplazmy.', False, 'Za kwasochłonność.'),
 ('Pompy jonowe nie potrzebują od nich energii.', False, 'Właśnie jej potrzebują.')])

# 5. połykanie: bez faktu z podpisu
def f():
    O('k-przelyk-polykanie', [29, 30, 31, 32], 2, 'Oceń zdania o połykaniu.', [
     ('Końcową fazę prowadzi perystaltyka pod kontrolą autonomiczną.', True, 'Ten etap nie zależy od woli.'),
     ('Ostatnią fazę połykania prowadzą ruchy zależne od woli.', False, 'Kończy je ruch niezależny od woli.'),
     ('Włókna górnego odcinka przypominają te w języku.', True, 'To mięśnie szkieletowe.'),
     ('W części środkowej są włókna prążkowane i gładkie.', True, 'Oba rodzaje leżą tam razem.')])
na('k-przelyk-polykanie', 'ocen', f)

# 6. odźwiernik: bez podpisów rycin
usun('k-gruczoly-odzwiernikowe', 'kolokwium'); usun('k-gruczoly-odzwiernikowe', 'ocen'); usun('k-gruczoly-odzwiernikowe', 'wyjatek')
K('k-gruczoly-odzwiernikowe', [55, 172, 173, 234], 2, 'Które zdanie o odźwierniku jest prawdziwe?', [
 ('Ma kształt lejka i uchodzi do jelita cienkiego.', 'Prawda.'),
 ('Występują w nim komórki G.', 'Prawda.'),
 ('Jego zwieracz tworzy warstwa skośna mięśniówki.', 'Tworzy go warstwa środkowa okrężna.'),
 ('Jego gruczoły pełne są komórek okładzinowych.', 'Nie ma w nich komórek okładzinowych.')], ['A i B są poprawne', NONE], 4)
O('k-gruczoly-odzwiernikowe', [55, 57, 227, 234], 2, 'Oceń zdania o części odźwiernikowej.', [
 ('Otwiera się do jelita cienkiego.', True, 'Lejek kończy żołądek.'),
 ('Jej gruczoły są podobne do wpustowych.', True, 'Mają zbliżoną histologię.'),
 ('Na jej poziomie środkowa warstwa mięśni grubieje w zwieracz.', True, 'To zwieracz odźwiernika.'),
 ('W jej gruczołach dominują komórki główne.', False, 'Komórek głównych tam brak.')])
W('k-gruczoly-odzwiernikowe', [55, 172, 227], 1, 'Co nie dotyczy odźwiernika?', [
 ('Kształt lejka.', 'To jego opis.'),
 ('Komórki G w gruczołach.', 'Są tam obecne.'),
 ('Liczne komórki okładzinowe.', 'Tych komórek tam brak.'),
 ('Ujście do jelita cienkiego.', 'Tak się kończy.')], 2)

# 7. podśluzówka: "luźna" pochodzi z podpisu
def f():
    O('k-zoladek-podsluzowka', [229, 230], 2, 'Oceń zdania o błonie podśluzowej żołądka.', [
     ('Ma duże naczynia krwionośne i limfatyczne.', True, 'Przebiegają w tkance łącznej.'),
     ('Zawiera wiele makrofagów i komórek tucznych.', True, 'Także komórek limfatycznych.'),
     ('Jest obecna we wszystkich częściach żołądka.', True, 'Plan ściany jest wspólny.'),
     ('Jej podłożem jest tkanka łączna.', True, 'Nie mięśnie ani nabłonek.')])
na('k-zoladek-podsluzowka', 'ocen', f)
def f():
    K('k-zoladek-podsluzowka', [60, 229, 230], 2, 'Które zdanie o podśluzówce i fałdach jest prawdziwe?', [
     ('Fałdy tworzy sama błona mięśniowa.', 'Tworzą je śluzówka i podśluzówka.'),
     ('Fałdy są okrężne.', 'Są podłużne.'),
     ('Podśluzówka to gruba warstwa mięśni gładkich.', 'To tkanka łączna.'),
     ('Fałdy widać tylko w wypełnionym żołądku.', 'Widać je w pustym.')], ['A i C są poprawne', NONE], 5)
na('k-zoladek-podsluzowka', 'kolokwium', f)

# 8. więcej odpowiedzi E w kolokwium (dwie prawdziwe)
def f():
    K('k-zoladek-nablonek', [76, 77, 78], 2, 'Które zdanie o śluzie powierzchni żołądka jest prawdziwe?', [
     ('Jest gruby, lepki i przylega do nabłonka.', 'Prawda.'),
     ('Jest bogaty w jony chlorkowe.', 'Bogaty jest w wodorowęglany.'),
     ('Wydzielają go komórki okładzinowe.', 'Wydzielają go powierzchniowe komórki śluzowe.'),
     ('Zawiera dużo jonów wodorowęglanowych.', 'Prawda.')], [AD, NONE], 4)
na('k-zoladek-nablonek', 'kolokwium', f)
def f():
    K('k-dokrewne-typy', [169, 222, 223], 2, 'Które zdanie o komórkach enteroendokrynowych jest prawdziwe?', [
     ('Są rozproszone i działają endokrynnie lub parakrynnie.', 'Prawda.'),
     ('Tworzą zwarty gruczoł z przewodem wyprowadzającym.', 'Są rozproszone w nabłonku.'),
     ('Chemoreceptory typu otwartego leżą na biegunie szczytowym.', 'Prawda.'),
     ('W typie zamkniętym szczyt sięga światła.', 'Jest zakryty przez sąsiadki.')], [AC, NONE], 4)
na('k-dokrewne-typy', 'kolokwium', f)
def f():
    K('k-gruczoly-dna', [58, 59, 97], 2, 'Które zdanie o dnie i trzonie żołądka jest prawdziwe?', [
     ('Dno różni się od trzonu budową mikroskopową.', 'Są identyczne.'),
     ('Dno i trzon są mikroskopowo identyczne.', 'Prawda.'),
     ('Dają przede wszystkim śluz, jak wpust.', 'Dają kwaśny sok.'),
     ('Ich gruczoły uwalniają kwaśny sok żołądkowy.', 'Prawda.')], [BD, NONE], 4)
na('k-gruczoly-dna', 'kolokwium', f)
def f():
    K('k-zoladek-ciesn', [82, 87, 89, 90], 3, 'Które zdanie o odnowie nabłonka żołądka jest prawdziwe?', [
     ('Komórki macierzyste leżą na dnie gruczołu.', 'Leżą w cieśni.'),
     ('Progenitory idące w górę dają komórki okładzinowe.', 'W górę idą powierzchniowe śluzowe.'),
     ('Komórki gruczołów żyją znacznie dłużej niż powierzchniowe.', 'Prawda.'),
     ('Progenitory wędrujące w głąb dają komórki wydzielnicze gruczołów.', 'Prawda.')], [CD, ALL], 4)
na('k-zoladek-ciesn', 'kolokwium', f)
def f():
    K('k-dokrewne-ec', [194, 195], 2, 'Które zdanie o komórkach EC jest prawdziwe?', [
     ('Występują wyłącznie w odźwierniku.', 'Są w żołądku i obu jelitach.'),
     ('Występują w żołądku, jelicie cienkim i grubym.', 'Prawda.'),
     ('Wydzielają gastrynę i somatostatynę.', 'Wydzielają serotoninę i substancję P.'),
     ('Wydzielają serotoninę i substancję P.', 'Prawda.')], [BD, NONE], 4)
na('k-dokrewne-ec', 'kolokwium', f)

# 9. "ocen" z czterema prawdziwymi
def f():
    O('k-zoladek-ciesn', [82, 83, 84, 85, 86], 2, 'Oceń zdania o komórkach macierzystych żołądka.', [
     ('Leżą w cieśni między dołkiem a gruczołem.', True, 'To wąski odcinek.'),
     ('Dzielą się asymetrycznie.', True, 'Podział nie jest równy.'),
     ('Są pluripotencjalne.', True, 'Dają różne typy komórek.'),
     ('Dają progenitory wszystkich rodzajów komórek nabłonka.', True, 'Stąd odnowa całego nabłonka.')])
na('k-zoladek-ciesn', 'ocen', f)
def f():
    O('k-szyjka-sluzowe', [110, 111, 112, 113, 115], 2, 'Oceń zdania o komórkach śluzowych szyjki.', [
     ('Wśród nich są komórki progenitorowe.', True, 'Jest ich tam wiele.'),
     ('Ziarnistości wydzielnicze mają przy szczycie.', True, 'Leżą w częściach szczytowych.'),
     ('Mogą leżeć pojedynczo wśród innych komórek.', True, 'Choć częściej tworzą skupiska.'),
     ('Są nieco niższe od komórek wyściełających dołki.', True, 'Są walcowate, lecz niższe.')])
na('k-szyjka-sluzowe', 'ocen', f)

W('k-dokrewne-typy', [179, 180, 181], 2, 'Które zdanie o nazwach komórek dokrewnych jest błędne?', [
 ('APUD to pobieranie prekursora aminy i jego dekarboksylacja.', 'To prawda.'),
 ('DNES to rozproszony układ neuroendokrynny.', 'To prawda.'),
 ('Większość tych komórek przetwarza aminy.', 'To prawda.'),
 ('DNES to jeden zwarty gruczoł w dwunastnicy.', 'Komórki są rozsiane po nabłonkach.')], 3)

# 10. poprawki po przeglądzie
def zamien(karta, typ, stara, nowa, why=None):
    hit = [q for q in Q if q['karta'] == karta and q['typ'] == typ and stara in q['odp']]
    assert len(hit) == 1, (karta, typ, stara, len(hit))
    q = hit[0]; i = q['odp'].index(stara); q['odp'][i] = nowa
    if why: q['dlaczego'][i] = why
zamien('k-wpust-granica', 'roznica', 'Błona śluzowa jako część ściany.', 'Blisko granicy leżą gruczoły wydzielające śluz.', 'Śluzowe gruczoły są po obu stronach.')
zamien('k-dwie-drogi', 'wyjatek', 'Grubości szkliwa zębów.', 'Syntezy DNA w erytroblastach.', 'Ona zależy od witaminy B12.')
q = [q for q in Q if q['karta'] == 'k-rakowiak' and q['typ'] == 'ocen'][0]
i = q['odp'].index('Długi nadmiar może kurczyć naczynia śluzówki.'); q['dlaczego'][i] = 'Skutkiem bywa uszkodzenie tkanek.'
# krótkie uzasadnienia zamiast samego "Prawda."
WHY = {
 'Są rozproszone i działają endokrynnie lub parakrynnie.': 'Prawda, hormon idzie krwią lub działa obok.',
 'Chemoreceptory typu otwartego leżą na biegunie szczytowym.': 'Prawda, tam stykają się ze światłem.',
}
DOMYSLNE = {
 'k-zoladek-nablonek': ['Prawda, to trzy cechy tej warstwy.', 'Prawda, ten jon wzbogaca śluz.'],
 'k-gruczoly-dna': ['Prawda, na wycinku wyglądają tak samo.', 'Prawda, śluz to domena wpustu i odźwiernika.'],
 'k-dokrewne-ec': ['Prawda, tabela wymienia wszystkie trzy miejsca.', 'Prawda, to oba produkty tych komórek.'],
 'k-zoladek-ciesn': ['Prawda, powierzchniowe żyją tylko 4–7 dni.', 'Prawda, to kierunek w głąb.'],
 'k-gruczoly-odzwiernikowe': ['Prawda, tam kończy się żołądek.', 'Prawda, leżą w gruczołach odźwiernika.'],
}
licznik = {}
for q in Q:
    if q['typ'] != 'kolokwium': continue
    for i, d in enumerate(q['dlaczego']):
        o = q['odp'][i]
        if o in WHY: q['dlaczego'][i] = WHY[o]
        elif d == 'Prawda.' and q['karta'] in DOMYSLNE:
            n = licznik.get(q['karta'], 0); q['dlaczego'][i] = DOMYSLNE[q['karta']][n]; licznik[q['karta']] = n + 1
UZUP = {
 'Są ich miliony, a pod nimi leżą rozgałęzione gruczoły cewkowe.': 'Prawda, dołki prowadzą do długich cewek.',
 'Występują głównie w skupiskach i dają śluz mniej zasadowy.': 'Prawda, tym różnią się od powierzchniowych.',
 'Jest kwasochłonna z powodu licznych mitochondriów.': 'Prawda, mitochondriów jest w niej bardzo dużo.',
 'Głębokim, okrągłym wpukleniem błony szczytowej z mikrokosmkami.': 'Prawda, tak wygląda w aktywnej komórce.',
 'Ma głęboki kanalik z tysiącami mikrokosmków.': 'Prawda, to cecha komórki wydzielającej kwas.',
 'Anhydraza węglanowa daje z wody i CO2 jony HCO3- i H+.': 'Prawda, to pierwszy etap syntezy kwasu.',
 'Są transportowane z podstawnej części komórki.': 'Prawda, w przeciwną stronę niż protony.',
 'Gastryna i histamina działają parakrynnie, obok włókien przywspółczulnych.': 'Prawda, to trzy sygnały pobudzające.',
 'Jest glikoproteiną wytwarzaną przez komórki okładzinowe.': 'Prawda, to białko z cukrami.',
 'Mają bogatą RER i wydzielają pepsynogen oraz lipazę.': 'Prawda, to komórki produkujące białka.',
 'Wywodzi się z komórek EC, objawy daje serotonina.': 'Prawda, to guz komórek dokrewnych.',
 'Miejscowo parakrynnie lub przez krew endokrynnie.': 'Prawda, obie drogi są możliwe.',
 'Mogą powstać od dolnego przełyku po jelito kręte.': 'Prawda, to cały możliwy zasięg.',
 'Z pogrubiałej warstwy środkowej okrężnej.': 'Prawda, grubieje na poziomie odźwiernika.',
 'Pobudza wydzielanie wody i HCO3- w trzustce i pęcherzyku.': 'Prawda, tak opisuje ją tabela.',
 'Pobudza insulinę i hamuje kwas solny.': 'Prawda, to oba działania GIP.',
 'Komórki L występują w jelicie krętym i grubym.': 'Prawda, to ich główne miejsce.',
 'Są bogate w siateczkę szorstką.': 'Prawda.',
 'Zarzucanie kwaśnej treści może powodować refluksowe zapalenie przełyku.': 'Prawda, może też dawać zgagę.',
 'Nabłonek płaski wielowarstwowy zmienia się nagle w jednowarstwowy walcowaty.': 'Prawda, to ostra granica.',
 'Gruczoły przełykowe leżą w błonie podśluzowej i wydzielają śluz.': 'Prawda, to właśnie ich miejsce i produkt.',
}
for q in Q:
    if q['typ'] != 'kolokwium': continue
    for i, o in enumerate(q['odp']):
        if o in UZUP: q['dlaczego'][i] = UZUP[o]
