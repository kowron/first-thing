#!/usr/bin/env python3
# KARTY3-EF: pytania do kart ślinianek i trzustki. Uruchom po kartach: python3 -I karty3_EF_pytania.py
import json, os

N = os.path.dirname(os.path.abspath(__file__))
TR = os.path.join(N, '..', 'tresc2')
FAKTY = json.load(open(os.path.join(TR, 'fakty_EF.json'), encoding='utf-8'))
KARTY = {c['id']: c for X in 'EF' for c in json.load(open(os.path.join(TR, f'karty_{X}.json'), encoding='utf-8'))}

def fid(fr):
    h = [f['id'] for f in FAKTY if fr in f['fakt'] and f['karta'] not in ('pominięte', 'inna część')]
    if len(h) != 1:
        ZLE.append((fr, h))
        return '?'
    return h[0]

Q = []
ZLE = []
licznik = {}
def dodaj(karta, typ, trud, p, odp, ok, dl, fakty, **extra):
    karta = 'k-16-' + karta
    assert karta in KARTY, karta
    licznik[karta] = licznik.get(karta, 0) + 1
    q = {'id': f"p-{karta[2:]}-{licznik[karta]}", 'karta': karta, 'typ': typ, 'p': p, 'odp': odp, **extra,
         'ok': ok, 'dlaczego': dl, 'str': KARTY[karta]['str'], 'trud': trud, 'fakty': [fid(x) for x in fakty]}
    Q.append(q)

def ocen(karta, trud, p, zdania, fakty):
    dodaj(karta, 'ocen', trud, p, [z[0] for z in zdania], [z[1] for z in zdania], [z[2] for z in zdania], fakty)

def kol(karta, trud, p, odp, ef, ok, dl, fakty):
    assert len(odp) == 4 and len(dl) == 6
    dodaj(karta, 'kolokwium', trud, p, odp, ok, dl, fakty, ef=ef)

def roz(karta, trud, p, z, cechy, fakty):
    dodaj(karta, 'roznica', trud, p, [c[0] for c in cechy], [c[1] for c in cechy], [c[2] for c in cechy], fakty, z=z)

_nr_wyj = [0]
def wyj(karta, trud, p, odp, ok, dl, fakty):
    # właściwa odpowiedź na kolejnych miejscach 0,1,2,3
    cel = _nr_wyj[0] % 4; _nr_wyj[0] += 1
    odp, dl = list(odp), list(dl)
    odp[cel], odp[ok] = odp[ok], odp[cel]; dl[cel], dl[ok] = dl[ok], dl[cel]
    dodaj(karta, 'wyjatek', trud, p, odp, cel, dl, fakty)

def licz(karta, trud, p, odp, ok, dl, fakty):
    dodaj(karta, 'liczba', trud, p, odp, ok, dl, fakty)

def kolej(karta, trud, p, kroki, dl, fakty):
    dodaj(karta, 'kolejnosc', trud, p, kroki, list(range(len(kroki))), dl, fakty)

T, F = True, False

# ======================= ŚLINIANKI
k = 'glowne-gruczoly-slinowe'
licz(k, 3, 'Jaki udział w całej ślinie mają drobne gruczoły ślinowe?', ['ok. 10%', 'ok. 20%', 'ok. 30%', 'ok. 40%'], 0,
     ['Tak: ok. 10% całej objętości.', 'Za dużo: drobne dają ok. 10%.', 'Za dużo: drobne dają ok. 10%.', 'Za dużo: drobne dają ok. 10%.'],
     ['Drobne gruczoły dają ok. 10%'])
kol(k, 3, 'Nabłonek głównego przewodu dużej ślinianki tuż przed ujściem to:',
    ['wielowarstwowy płaski rogowaciejący', 'jednowarstwowy walcowaty', 'wielowarstwowy sześcienny', 'jednowarstwowy sześcienny'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 5,
    ['Fałsz: nie rogowacieje.', 'Fałsz: to nabłonek przewodu prążkowanego.', 'Fałsz: końcowy odcinek ma płaskie komórki na wierzchu.',
     'Fałsz: niski sześcienny należy do wstawki.', 'Fałsz: ani A, ani B nie są prawdziwe.', 'Prawda: jest wielowarstwowy płaski nierogowaciejący.'],
    ['Tuż przed ujściem'])
ocen(k, 2, 'Ślina w liczbach:', [
     ('Trzy duże pary dają razem ok. 90% śliny.', T, 'Prawda: resztę dają gruczoły drobne.'),
     ('Na dobę powstaje od 3 do 4 litrów śliny.', F, 'Fałsz: powstaje 0,75–1,5 l na dobę.'),
     ('Drobne gruczoły dostarczają większość śliny.', F, 'Fałsz: dają tylko ok. 10%.'),
     ('Ślinianki podżuchwowe same dają dwie trzecie śliny.', T, 'Prawda: to ich udział w całości.')],
     ['razem dają ok. 90%', '0,75–1,50 l', 'Drobne gruczoły dają ok. 10%', 'dwie trzecie objętości'])

k = 'slina-czynnosc'
licz(k, 3, 'Jakie jest prawidłowe pH śliny?', ['5,5–5,9', '7,5–7,9', '6,5–6,9', '8,1–9,3'], 2,
     ['Za kwaśno: prawidłowe to 6,5–6,9.', 'Za zasadowo: prawidłowe to 6,5–6,9.', 'Tak: 6,5–6,9.', 'Za zasadowo: prawidłowe to 6,5–6,9.'],
     ['Prawidłowe pH śliny'])
kol(k, 2, 'Które zdanie o enzymach śliny jest prawdziwe?',
    ['Lipaza śliny rozpoczyna trawienie lipidów.', 'Amylaza śliny rozpoczyna trawienie węglowodanów.',
     'Amylaza śliny rozpoczyna trawienie lipidów.', 'Lipaza śliny rozpoczyna trawienie węglowodanów.'],
    ['A i B są poprawne', 'C i D są poprawne'], 4,
    ['Prawda: lipaza działa na lipidy.', 'Prawda: amylaza działa na węglowodany.', 'Fałsz: lipidy trawi lipaza.',
     'Fałsz: węglowodany trawi amylaza.', 'Prawda: oba zdania A i B są prawdziwe.', 'Fałsz: C i D zamieniają enzymy.'],
    ['Lipaza śliny'])
ocen(k, 2, 'Składniki i odczyn śliny:', [
     ('Laktoferyna jest nieswoistym składnikiem odporności śliny.', T, 'Prawda: działa bez rozpoznawania konkretnej bakterii.'),
     ('Dzięki swojemu pH ślina może działać jak bufor.', T, 'Prawda: pH 6,5–6,9 pozwala buforować.'),
     ('Prawidłowa ślina ma odczyn wyraźnie zasadowy.', F, 'Fałsz: ma pH 6,5–6,9.'),
     ('Laktoferyna rozpoczyna trawienie lipidów w ustach.', F, 'Fałsz: robi to lipaza, a laktoferyna broni.')],
     ['laktoferyna', 'pełnić rolę buforu', 'Lipaza śliny'])

k = 'przewody-slinianek'
kolej(k, 2, 'Ułóż drogi śliny od pęcherzyka ku ujściu.',
      ['wstawka', 'przewód prążkowany', 'przewód międzypłacikowy', 'przewód wewnątrzpłatowy', 'przewód międzypłatowy'],
      ['Najpierw wydzielina trafia do wstawki.', 'Kilka wstawek tworzy przewód prążkowany.', 'Dalej idą przewody między płacikami.',
       'Kolejne są przewody wewnątrzpłatowe.', 'Na końcu przed wydzielniczymi są międzypłatowe.'],
      ['Kolejność dróg'])
kol(k, 2, 'Nabłonek przewodów międzypłacikowych ślinianek:',
    ['bywa jednowarstwowy sześcienny lub walcowaty', 'bywa wielowarstwowy sześcienny lub walcowaty',
     'bywa wielorzędowy', 'układa się w regularny, przewidywalny wzór'],
    ['A, B i C są poprawne', 'wszystkie są niepoprawne'], 4,
    ['Prawda: ten typ się zdarza.', 'Prawda: ten typ też występuje.', 'Prawda: bywa wielorzędowy.', 'Fałsz: rozmieszczenie nie ma wyraźnego wzoru.',
     'Prawda: trzy pierwsze zdania są prawdziwe.', 'Fałsz: trzy zdania są prawdziwe.'],
    ['Nabłonek międzypłacikowych', 'bez wyraźnego wzoru'])
wyj(k, 2, 'Których komórek NIE wymienia się w ścianie przewodów międzypłacikowych?',
    ['resorbujących jony', 'enteroendokrynnych', 'śródpęcherzykowych', 'podstawnych macierzystych'], 2,
    ['Są wymienione: czynnie odbierają jony.', 'Są wymienione jako pojedyncze komórki dokrewne.',
     'Nie pasują: śródpęcherzykowe występują tylko w trzustce.', 'Są wymienione: stanowią zapas komórek.'],
    ['komórki czynnie resorbujące jony', 'są komórki enteroendokrynne', 'podstawne komórki macierzyste', 'Komórki śródpęcherzykowe występują'])
ocen(k, 2, 'Przewody za płacikami ślinianek:', [
     ('Ich średnica rośnie w kierunku ujścia.', T, 'Prawda: są coraz większe.'),
     ('Ich ściana z tkanki łącznej staje się coraz cieńsza.', F, 'Fałsz: warstwa łącznotkankowa grubieje.'),
     ('Część ich komórek wydziela mucyny i inne białka.', T, 'Prawda: takie komórki są w ścianie.'),
     ('Ich nabłonek jest wszędzie jednowarstwowy walcowaty.', F, 'Fałsz: są różne typy, też wielowarstwowe.')],
     ['coraz większych rozmiarach', 'coraz grubszą warstwę', 'wydzielające mucyny i inne białka', 'Nabłonek międzypłacikowych'])

k = 'przewody-prazkowane'
kol(k, 2, 'Przewody prążkowane ze śliną pierwotną robią to, że:',
    ['dodają do niej głównie Na+ i Cl−', 'resorbują z niej czynniki wzrostu', 'dodają do niej jony Na+',
     'resorbują z niej duże ilości Na+ i Cl−'],
    ['A i B są poprawne', 'A i C są poprawne'], 3,
    ['Fałsz: jony są z niej zabierane.', 'Fałsz: czynniki wzrostu są dodawane.', 'Fałsz: Na+ jest resorbowany.',
     'Prawda: to ich główne zadanie jonowe.', 'Fałsz: A i B są błędne.', 'Fałsz: A i C są błędne.'],
    ['resorbują ze śliny duże ilości jonów Na+', 'ilości jonów Cl−', 'resorbują Na+ z pierwotnej'])
roz(k, 2, 'Co przewody zabierają ze śliny, a co do niej dodają?', ['zabierane', 'dodawane'], [
     ('jony Na+', 0, 'Na+ jest resorbowany.'),
     ('jony Cl−', 0, 'Cl− też jest resorbowany.'),
     ('niektóre czynniki wzrostu', 1, 'Czynniki wzrostu dodaje nabłonek.'),
     ('enzymy trawienne', 1, 'Enzymy trawienne są dodawane do śliny.')],
     ['ilości jonów Cl−', 'niektóre czynniki wzrostu', 'też enzymy trawienne'])
kol(k, 1, 'Jeśli przewody prążkowane przestaną działać, ślina u ujścia:',
    ['zachowa więcej Na+, bo nie zostanie on odzyskany', 'będzie mieć mniej Na+, bo odzysk wzrośnie',
     'nie zmieni się, bo Na+ zabierają pęcherzyki', 'nie będzie zawierać Na+ wcale'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: odzysk sodu odbywa się właśnie tutaj.', 'Fałsz: bez przewodów odzysk maleje.', 'Fałsz: Na+ resorbują przewody prążkowane.',
     'Fałsz: sód pozostaje w płynie.', 'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['resorbują Na+ z pierwotnej'])
ocen(k, 2, 'Przewody prążkowane:', [
     ('Ich nabłonek jest jednowarstwowy walcowaty.', T, 'Prawda: to jedna warstwa walców.'),
     ('Komórki przewodów dodają niektóre czynniki wzrostu.', T, 'Prawda: są dodawane do śliny.'),
     ('Przekazują ślinę dalej bez zmiany składu.', F, 'Fałsz: modyfikują jej skład.'),
     ('Do śliny dodawane są także enzymy trawienne.', T, 'Prawda: robią to komórki przewodów.')],
     ['Przewody prążkowane mają nabłonek', 'niektóre czynniki wzrostu', 'modyfikują ślinę', 'też enzymy trawienne'])

k = 'wstawka-slinianki'
kol(k, 2, 'Wstawkę ślinianki wyściela nabłonek:',
    ['wielowarstwowy płaski', 'jednowarstwowy walcowaty wysoki', 'wielorzędowy walcowaty', 'wielowarstwowy sześcienny'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 5,
    ['Fałsz: to jedna warstwa niskich komórek.', 'Fałsz: komórki są niskie, sześcienne.', 'Fałsz: to niski sześcienny.',
     'Fałsz: jest jedna warstwa.', 'Fałsz: A i B są błędne.', 'Prawda: jest niski sześcienny.'],
    ['Krótkie wstawki wyściela'])
kolej(k, 1, 'Ułóż drogę wydzieliny od komórek ku dużym przewodom.',
      ['pęcherzyk surowiczy', 'wstawka', 'przewód prążkowany', 'przewód międzypłacikowy'],
      ['Tu wydzielina powstaje.', 'Pierwsza rurka odbiera ją z pęcherzyka.', 'Powstaje z połączenia kilku wstawek.', 'Biegnie już między płacikami.'],
      ['Pęcherzyki i cewki śluzowe oddają', 'Kilka wstawek łączy się'])
ocen(k, 2, 'Wstawka ślinianki:', [
     ('Do wstawek uchodzą też cewki śluzowe.', T, 'Prawda: obie jednostki oddają tam wydzielinę.'),
     ('Przewód prążkowany powstaje z połączenia kilku wstawek.', T, 'Prawda: kilka rurek zlewa się w jedną.'),
     ('Komórki wstawki są wyższe niż w przewodzie prążkowanym.', F, 'Fałsz: są niższe, sześcienne.'),
     ('Wstawki mają prążki u podstawy komórek.', F, 'Fałsz: prążki mają przewody prążkowane.')],
     ['Pęcherzyki i cewki śluzowe oddają', 'Kilka wstawek łączy się', 'bardziej walcowate niż komórki wstawek'])

k = 'komorki-surowicze'
kol(k, 3, 'Wierzchołki komórek surowiczych spinają ze sobą:',
    ['obwódki zamykające i desmosomy', 'desmosomy i połączenia szczelinowe', 'hemidesmosomy i obwódki zwierające', 'tylko połączenia szczelinowe'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 5,
    ['Fałsz: obok zamykających są zwierające.', 'Fałsz: rozdział wymienia dwa rodzaje obwódek.', 'Fałsz: przy wierzchołkach wymienia się obwódki.',
     'Fałsz: wymienia się obwódki.', 'Fałsz: A i B są błędne.', 'Prawda: to obwódki zamykające i zwierające.'],
    ['obwódki zamykające i zwierające'])
wyj(k, 1, 'Która cecha NIE pasuje do komórki surowiczej?',
    ['piramidalny kształt', 'okrągłe jądro', 'spłaszczone jądro przy podstawie', 'ziarnistości przy wierzchołku'], 2,
    ['Pasuje: zwykle jest piramidalna.', 'Pasuje: jądro jest okrągłe.', 'Nie pasuje: tak wygląda komórka śluzowa.', 'Pasuje: ziarna leżą przy szczycie.'],
    ['ma zwykle kształt piramidalny', 'surowicza ma okrągłe jądro', 'ma ziarnistości wydzielnicze'])
ocen(k, 2, 'Komórka surowicza i pęcherzyk:', [
     ('Komórka surowicza ma dobrze barwiącą się szorstką siateczkę.', T, 'Prawda: dobrze ją widać.'),
     ('Pęcherzyk surowiczy ma bardzo duże światło.', F, 'Fałsz: światło jest bardzo małe.'),
     ('Komórki surowicze są spolaryzowane i wydzielają białka.', T, 'Prawda: to ich główna cecha.'),
     ('Ziarnistości wydzielnicze gromadzą się u podstawy komórki.', F, 'Fałsz: leżą w części wierzchołkowej.')],
     ['dobrze barwiącą się siateczkę', 'o bardzo małym świetle', 'spolaryzowane komórki wydzielające białka'])

k = 'slinianka-przyuszna'
kol(k, 1, 'Części wydzielnicze przyusznicy to:',
    ['wyłącznie pęcherzyki surowicze', 'głównie pęcherzyki surowicze i cewki śluzowe', 'wyłącznie cewki śluzowe', 'głównie cewki śluzowe'],
    ['B i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: nie ma w niej nic innego.', 'Fałsz: cewek śluzowych w przyusznicy nie ma.', 'Fałsz: cewki śluzowe tu nie występują.',
     'Fałsz: to opis podjęzykowej.', 'Fałsz: B i D są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['Przyusznica składa się całkowicie', 'z samych pęcherzyków surowiczych'])
wyj(k, 2, 'Co NIE należy do opisu przyusznicy?',
    ['α-amylaza', 'białka bogate w prolinę', 'kanaliki międzykomórkowe', 'cewki śluzowe z półksiężycami'], 3,
    ['Należy: wydziela ją obficie.', 'Należy: chronią przed drobnoustrojami.', 'Należy: leżą między komórkami pęcherzyka.', 'Nie należy: przyusznica jest czysto surowicza.'],
    ['obficie wydzielają α-amylazę', 'bogate w prolinę o działaniu', 'kanaliki wydzielnicze'])
ocen(k, 1, 'O śliniance przyusznej:', [
     ('Daje ślinę śluzową i gęstą.', F, 'Fałsz: ślina jest surowicza i wodnista.'),
     ('Jej amylaza zapoczątkowuje trawienie lipidów.', F, 'Fałsz: amylaza rusza z węglowodanami.'),
     ('Zawiera cewki śluzowe z półksiężycami.', F, 'Fałsz: ma tylko pęcherzyki surowicze.'),
     ('Jest mieszanym gruczołem cewkowo-pęcherzykowym.', F, 'Fałsz: to gruczoł czysto surowiczy.')],
     ['surowiczą i wodnistą', 'obficie wydzielają α-amylazę', 'rozgałęziony gruczoł surowiczy'])
ocen(k, 2, 'Białka przyusznicy:', [
     ('Białka bogate w prolinę działają przeciw drobnoustrojom.', T, 'Prawda: to ich opisana rola.'),
     ('Amylaza i inne białka czekają w ziarnistościach.', T, 'Prawda: tam są magazynowane.'),
     ('Przyusznica wydziela α-amylazę tylko śladowo.', F, 'Fałsz: wydziela ją obficie.'),
     ('Kanaliki wydzielnicze leżą między komórkami pęcherzyka.', T, 'Prawda: są międzykomórkowe.')],
     ['bogate w prolinę o działaniu', 'w ziarnistościach', 'obficie wydzielają α-amylazę', 'kanaliki wydzielnicze'])

k = 'mioepitelialne'
kol(k, 2, 'Komórki mioepitelialne ślinianek leżą:',
    ['wewnątrz błony podstawnej pęcherzyków', 'na zewnątrz błony podstawnej pęcherzyków', 'w świetle pęcherzyków', 'w tkance łącznej przegród'],
    ['B i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: są po wewnętrznej stronie błony.', 'Fałsz: leżą po wewnętrznej stronie.', 'Fałsz: w świetle ich nie ma.',
     'Fałsz: obejmują jednostki wydzielnicze.', 'Fałsz: B i D są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['leżą wewnątrz błony podstawnej'])
ocen(k, 2, 'Komórki mioepitelialne:', [
     ('Obejmują pęcherzyki, cewki i bliższe odcinki przewodów.', T, 'Prawda: ich wypustki otaczają te struktury.'),
     ('Są duże, walcowate i pełne ziaren wydzielniczych.', F, 'Fałsz: są małe i spłaszczone.'),
     ('Ich skurcz pomaga przesuwać wydzielinę do przewodów.', T, 'Prawda: to ich ważna czynność.'),
     ('Występują wyłącznie wokół przewodów międzypłacikowych.', F, 'Fałsz: są przy jednostkach i bliższych odcinkach.')],
     ['pęcherzyków, cewek i bliższych odcinków', 'małe, spłaszczone komórki', 'ważny dla transportu wydzieliny'])
wyj(k, 1, 'Która cecha NIE opisuje komórek mioepitelialnych?',
    ['małe i spłaszczone', 'kurczliwe wypustki', 'położenie wewnątrz błony podstawnej', 'obfite ziarna mucynogenu'], 3,
    ['Opisuje: są małe i płaskie.', 'Opisuje: mają kilka takich wypustek.', 'Opisuje: leżą po wewnętrznej stronie.', 'Nie opisuje: ziarna mucyn mają komórki śluzowe.'],
    ['małe, spłaszczone komórki', 'leżą wewnątrz błony podstawnej'])

k = 'iga-slina'
roz(k, 2, 'Kto co robi przy powstawaniu IgA w ślinie?', ['plazmocyty', 'nabłonek'], [
     ('uwalniają IgA', 0, 'IgA wytwarzają plazmocyty.'),
     ('tworzą komponentę sekrecyjną', 1, 'Robią to komórki nabłonka.'),
     ('leżą w tkance łącznej', 0, 'Plazmocyty tkwią w tkance łącznej.'),
     ('przenoszą kompleks IgA do śliny', 1, 'Przenosi go nabłonek.')],
     ['Plazmocyty wokół małych przewodów', 'Komponentę sekrecyjną tworzą', 'przenoszą kompleks do śliny'])
kol(k, 2, 'Komponentę sekrecyjną IgA w śliniance tworzą:',
    ['plazmocyty tkanki łącznej', 'komórki pęcherzyków surowiczych i przewodów wewnątrzpłacikowych', 'komórki mioepitelialne', 'komórki cewek śluzowych'],
    ['A i C są poprawne', 'C i D są poprawne'], 1,
    ['Fałsz: plazmocyty tworzą IgA.', 'Prawda: to właśnie te komórki.', 'Fałsz: mioepitelialne się kurczą.',
     'Fałsz: podano surowicze i przewodowe.', 'Fałsz: A i C są błędne.', 'Fałsz: C i D są błędne.'],
    ['Komponentę sekrecyjną tworzą', 'IgA tworzy kompleks'])
kolej(k, 1, 'Ułóż etapy drogi przeciwciała do śliny.',
      ['Plazmocyt uwalnia IgA.', 'IgA łączy się z komponentą sekrecyjną.', 'Nabłonek przenosi kompleks do śliny.', 'Kompleks broni przed określonymi patogenami.'],
      ['Start w tkance łącznej.', 'Powstaje kompleks.', 'Kompleks trafia do światła.', 'Tam działa obronnie.'],
      ['Plazmocyty wokół małych przewodów', 'IgA tworzy kompleks', 'przenoszą kompleks do śliny'])

k = 'unerwienie-slinianek'
kol(k, 2, 'Po pobudzeniu przywspółczulnym w ślinie rośnie przede wszystkim:',
    ['zawartość śluzu', 'zawartość składników organicznych', 'objętość', 'liczba podziałów komórek pęcherzyków'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: udział organicznych jest mały.', 'Fałsz: jest ich mało.', 'Prawda: ślina jest obfita i wodnista.',
     'Fałsz: tego ten rozdział nie łączy z nerwami.', 'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest prawdziwe.'],
    ['Przywspółczulne pobudzenie daje'])
ocen(k, 2, 'Sterowanie śliną i płynem:', [
     ('Po pobudzeniu przywspółczulnym ślina jest obfita i wodnista.', T, 'Prawda: taki jest jej charakter.'),
     ('Włośniczki wokół jednostek wydzielniczych dostarczają płyn do śliny.', T, 'Prawda: to źródło płynu.'),
     ('Pobudzenie przywspółczulne daje ślinę bogatą w związki organiczne.', F, 'Fałsz: ma ich mało.'),
     ('Płyn do śliny dostarczają komórki mioepitelialne.', F, 'Fałsz: dostarczają go włośniczki.')],
     ['Włośniczki wokół jednostek', 'Przywspółczulne pobudzenie daje'])
wyj(k, 1, 'Co NIE pasuje do pobudzenia przywspółczulnego ślinianek?',
    ['duża objętość śliny', 'wodnista wydzielina', 'mało składników organicznych', 'suchość w ustach'], 3,
    ['Pasuje: ślina jest obfita.', 'Pasuje: jest rzadka.', 'Pasuje: udział organicznych jest niski.', 'Nie pasuje: suchość daje układ współczulny.'],
    ['Przywspółczulne pobudzenie daje'])

k = 'komorka-prazkowana'
kol(k, 2, 'Fałdy błony komórki prążkowanej są najsilniej rozwinięte:',
    ['w części szczytowej', 'wokół jądra, w środku komórki', 'tylko od strony światła', 'tylko na bocznej ścianie'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 5,
    ['Fałsz: najsilniej u podstawy.', 'Fałsz: najsilniej u podstawy.', 'Fałsz: to fałdy podstawno-boczne.', 'Fałsz: obejmują też podstawę.',
     'Fałsz: A i C są błędne.', 'Prawda: najbujniejsze są w części podstawnej.'],
    ['najlepiej rozwinięte w części podstawnej', 'wiele fałdów błony podstawno-bocznej'])
ocen(k, 2, 'Komórka przewodu prążkowanego:', [
     ('Jest bardziej walcowata niż komórka wstawki.', T, 'Prawda: jest wyższa.'),
     ('Fałdy sąsiednich komórek zazębiają się ze sobą.', T, 'Prawda: widać to w SEM.'),
     ('Sfałdowana błona zmniejsza powierzchnię dla transporterów.', F, 'Fałsz: powiększa ją.'),
     ('Jest wyspecjalizowana w reabsorpcji elektrolitów.', T, 'Prawda: to jej główne zadanie.')],
     ['bardziej walcowate niż komórki wstawek', 'zazębiają się ze sobą', 'przyspiesza transcytozę', 'reabsorpcji elektrolitów'])
roz(k, 2, 'Komórka wstawki czy komórka prążkowana?', ['wstawka', 'prążkowana'], [
     ('niska, sześcienna', 0, 'Wstawka ma niski nabłonek.'),
     ('wyższa, walcowata', 1, 'Prążkowana jest wysoka.'),
     ('wiele fałdów błony podstawno-bocznej', 1, 'Fałdy ma komórka prążkowana.'),
     ('komórka transportująca jony', 1, 'To cecha komórek prążkowanych.')],
     ['walcowatych komórek transportujących jony', 'Krótkie wstawki wyściela'])

k = 'mitochondria-prazkow'
kol(k, 3, 'Ślina po przejściu przez przewody prążkowane jest:',
    ['silnie hipertoniczna', 'izotoniczna z płynami tkankowymi', 'lekko hipotoniczna', 'lekko hipertoniczna'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: traci jony, nie zyskuje.', 'Fałsz: jest uboższa w cząstki.', 'Prawda: po odzyskaniu sodu.', 'Fałsz: jest lekko hipotoniczna.',
     'Fałsz: A i D są błędne.', 'Fałsz: zdanie C jest prawdziwe.'],
    ['lekko hipotoniczna'])
ocen(k, 1, 'Prążki komórek prążkowanych:', [
     ('Są to rzędy mitochondriów w fałdach błony.', T, 'Prawda: tak wyglądają w EM.'),
     ('Biegną promieniście od podstawy ku jądrom.', T, 'Prawda: tak widać w mikroskopie świetlnym.'),
     ('Widać je tylko w mikroskopie elektronowym.', F, 'Fałsz: widać je też w świetlnym.'),
     ('Mitochondria leżą w fałdach błony podstawno-bocznej.', T, 'Prawda: są ustawione szeregami.')],
     ['ustawione w szeregi mitochondria', 'biegnące promieniście'])
wyj(k, 1, 'Które zdanie NIE pasuje do prążków przewodu prążkowanego?',
    ['leżą w części podstawnej komórek', 'tworzą je mitochondria', 'biegną w stronę jąder', 'występują w przewodach trzustki'], 3,
    ['Pasuje: są u podstawy.', 'Pasuje: to szeregi mitochondriów.', 'Pasuje: biegną promieniście ku jądrom.', 'Nie pasuje: w trzustce ich nie ma.'],
    ['biegnące promieniście', 'W trzustce nie ma przewodów'])

k = 'suchosc-w-ustach'
roz(k, 1, 'Suchość w ustach czy ślinotok?', ['kserostomia', 'ślinotok'], [
     ('zakażenie wirusem świnki', 0, 'Świnka daje suchość.'),
     ('zakażenie wirusem wścieklizny', 1, 'Wścieklizna daje ślinotok.'),
     ('leki przeciwhistaminowe', 0, 'Te leki mogą wysuszać usta.'),
     ('nudności', 1, 'Przy nudnościach śliny przybywa.')],
     ['zakażenie wirusem świnki', 'zakażeniu wirusem wścieklizny', 'przeciwhistaminowych', 'towarzyszy nudnościom'])
kol(k, 2, 'Kserostomię może spowodować:',
    ['wirus wścieklizny', 'nudności', 'wirus świnki', 'stan zapalny w jamie ustnej'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: wścieklizna daje ślinotok.', 'Fałsz: nudności dają ślinotok.', 'Prawda: to jedna z przyczyn suchości.', 'Fałsz: zapalenie daje ślinotok.',
     'Fałsz: A i D są błędne.', 'Fałsz: zdanie C jest prawdziwe.'],
    ['zakażenie wirusem świnki', 'stanom zapalnym jamy ustnej'])
ocen(k, 2, 'Za mało i za dużo śliny:', [
     ('Napromieniowanie ślinianek może wywołać suchość w ustach.', T, 'Prawda: to jedna z trzech przyczyn.'),
     ('Kserostomia to nadmiar śliny.', F, 'Fałsz: to jej niedobór.'),
     ('Ślinotok towarzyszy stanom zapalnym w jamie ustnej.', T, 'Prawda: tak podano.'),
     ('Kserostomia to za mała produkcja śliny.', T, 'Prawda: tak się ją określa.')],
     ['daje suchość w ustach, czyli', 'napromieniowanie ślinianek', 'stanom zapalnym jamy ustnej'])

k = 'slina-sklad'
kol(k, 2, 'O typie wydzieliny ślinianki (surowicza, mieszana, śluzowa) decyduje:',
    ['zawartość amylazy', 'zawartość lizozymu', 'zawartość jonów Na+', 'zawartość mucyny'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 3,
    ['Fałsz: liczy się mucyna.', 'Fałsz: liczy się mucyna.', 'Fałsz: jony zmieniają przewody.', 'Prawda: to glikoproteina śluzu.',
     'Fałsz: A i B są błędne.', 'Fałsz: zdanie D jest prawdziwe.'],
    ['zależy od zawartości mucyny'])
roz(k, 2, 'Komórki surowicze czy śluzowe?', ['surowicze', 'śluzowe'], [
     ('okrągłe lub owalne pęcherzyki', 0, 'To układ komórek surowiczych.'),
     ('wydłużone cewki', 1, 'To układ komórek śluzowych.'),
     ('wypełnione ziarnami mucyn', 1, 'Mucyny magazynują śluzowe.'),
     ('wydzielają enzymy i inne białka', 0, 'To zadanie surowiczych.')],
     ['układają się w okrągłe lub owalne', 'hydrofilne mucyny'])
ocen(k, 2, 'Ślinowe jednostki wydzielnicze:', [
     ('Podżuchwowe i podjęzykowe dają wydzielinę śluzowo-surowiczą.', T, 'Prawda: obie są mieszane.'),
     ('Drobne gruczoły dają wydzielinę głównie surowiczą.', F, 'Fałsz: głównie śluzową.'),
     ('Jednostki tworzą trzy typy komórek nabłonka.', T, 'Prawda: surowicze, śluzowe i mioepitelialne.'),
     ('Gruczoły mieszane mają jednostki cewkowo-pęcherzykowe.', T, 'Prawda: dają oba rodzaje płynu.')],
     ['dają wydzielinę śluzowo-surowiczą', 'wydzielinę głównie śluzową', 'trzy typy komórek nabłonka', 'Gruczoły mieszane mają'])

k = 'slinianka-podszczekowa'
licz(k, 3, 'Jaką część całej śliny dają ślinianki podżuchwowe?', ['jedną dziesiątą', 'jedną czwartą', 'połowę', 'dwie trzecie'], 3,
     ['To udział gruczołów drobnych.', 'Za mało: dają dwie trzecie.', 'Za mało: dają dwie trzecie.', 'Tak: dwie trzecie objętości.'],
     ['dwie trzecie objętości'])
kol(k, 2, 'Półksiężyc surowiczy to:',
    ['komórki śluzowe na dalszym końcu cewki surowiczej', 'komórki surowicze na dalszym końcu cewki śluzowej',
     'komórki surowicze w świetle cewki śluzowej', 'komórki surowicze na początku przewodu prążkowanego'],
    ['A i C są poprawne', 'C i D są poprawne'], 1,
    ['Fałsz: odwrócono rodzaje komórek.', 'Prawda: leżą na końcu cewki.', 'Fałsz: leżą przy końcu cewki, nie w świetle.', 'Fałsz: dotyczy części wydzielniczej.',
     'Fałsz: A i C są błędne.', 'Fałsz: C i D są błędne.'],
    ['na dalszym końcu krótkiej cewki', 'kształt półksiężyca'])
ocen(k, 2, 'Ślinianka podżuchwowa:', [
     ('Jest rozgałęzionym gruczołem cewkowo-pęcherzykowym.', T, 'Prawda: ma cewki i pęcherzyki.'),
     ('Przeważają w niej części surowicze, choć jest mieszana.', T, 'Prawda: surowicze dominują.'),
     ('Jej komórki surowicze wydzielają lizozym niszczący ściany bakterii.', T, 'Prawda: to jeden z produktów.'),
     ('Półksiężyce surowicze są częściowo artefaktem preparowania.', T, 'Prawda: śluzowe nierówno pęcznieją.')],
     ['Podżuchwowa to rozgałęziony', 'przeważają pęcherzyki surowicze', 'lizozym, który hydrolizuje', 'częściowo artefaktem'])
wyj(k, 2, 'Czego komórki surowicze podżuchwowej NIE wydzielają?',
    ['α-amylazy', 'białek bogatych w prolinę', 'lizozymu', 'mucyn'], 3,
    ['Wydzielają: jak w przyusznicy.', 'Wydzielają także te białka.', 'Wydzielają: enzym rozkłada ściany bakterii.', 'Nie wydzielają: mucyny dają komórki śluzowe.'],
    ['też α-amylazę i białka bogate', 'lizozym, który hydrolizuje'])

k = 'komorki-sluzowe'
kol(k, 2, 'Jądro komórki śluzowej ślinianki jest:',
    ['okrągłe i leży przy podstawie', 'okrągłe i leży pośrodku', 'spłaszczone i leży przy podstawie', 'spłaszczone i leży przy wierzchołku'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: jest spłaszczone.', 'Fałsz: leży przy podstawie.', 'Prawda: jest przyciśnięte do podstawy.', 'Fałsz: przy wierzchołku są ziarna.',
     'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest prawdziwe.'],
    ['bardziej spłaszczone i leży przy podstawie'])
ocen(k, 2, 'Komórki śluzowe:', [
     ('Są nieco bardziej walcowate od surowiczych.', T, 'Prawda: są bliższe walcom.'),
     ('Słabo się barwią z powodu mucyn.', T, 'Prawda: rutynowe barwienie ich nie pokazuje.'),
     ('Tworzą najczęściej kuliste pęcherzyki.', F, 'Fałsz: najczęściej tworzą cewki.'),
     ('Ich ziarnistości w EM są duże i hydrofilne.', T, 'Prawda: przypominają ziarna komórek kubkowych.')],
     ['nieco bardziej walcowate od surowiczych', 'słabo barwią się', 'walcowate cewki, a nie pęcherzyki', 'duże i hydrofilne'])
roz(k, 1, 'Komórka śluzowa czy surowicza?', ['śluzowa', 'surowicza'], [
     ('płaskie jądro przy podstawie', 0, 'Tak wygląda śluzowa.'),
     ('okrągłe jądro', 1, 'Tak wygląda surowicza.'),
     ('drobne, gęste ziarna w EM', 1, 'To ziarna surowicze.'),
     ('duże, hydrofilne ziarnistości', 0, 'To ziarna mucyn.')],
     ['bardziej spłaszczone i leży przy podstawie', 'surowicza ma okrągłe jądro', 'małe i elektronowo gęste', 'duże i hydrofilne'])

k = 'male-slinianki'
kol(k, 1, 'Drobne gruczoły ślinowe:',
    ['mają grubą torebkę łącznotkankową', 'nie mają torebki', 'mają torebkę tylko na języku', 'mają torebkę i długie przewody'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: torebki nie ma.', 'Prawda: brak im torebki.', 'Fałsz: nigdzie nie mają torebki.', 'Fałsz: mają krótkie przewody.',
     'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest prawdziwe.'],
    ['nie mają torebki'])
wyj(k, 1, 'Które zdanie NIE pasuje do drobnych gruczołów ślinowych?',
    ['leżą w błonie śluzowej i podśluzowej', 'mają krótkie przewody do jamy ustnej', 'są zwykle śluzowe', 'otacza je gruba torebka'], 3,
    ['Pasuje: takie jest ich położenie.', 'Pasuje: przewody są krótkie.', 'Pasuje: zwykle dają śluz.', 'Nie pasuje: drobne gruczoły są bez torebki.'],
    ['błonie śluzowej i podśluzowej', 'krótkie przewody', 'zwykle śluzowe'])
ocen(k, 2, 'Drobne gruczoły ślinowe:', [
     ('Są zwykle typu śluzowego.', T, 'Prawda: głównie śluz.'),
     ('Przy brodawkach okolonych leżą małe gruczoły surowicze.', T, 'Prawda: to wyjątek od reguły.'),
     ('W drobnych gruczołach są plazmocyty uwalniające IgA.', T, 'Prawda: dają lokalną obronę.'),
     ('Są rozmieszczone wyłącznie na grzbiecie języka.', F, 'Fałsz: są w całej jamie ustnej.')],
     ['zwykle śluzowe', 'u podstawy brodawek okolonych', 'plazmocyty uwalniające IgA', 'Poza dużymi są liczne'])

k = 'slinianka-podjezykowa'
kol(k, 2, 'Ślinianka podjęzykowa:',
    ['jest największa z dużych i daje głównie śluz', 'jest najmniejsza z dużych i czysto surowicza',
     'jest najmniejsza z dużych i czysto śluzowa', 'jest najmniejsza z dużych i daje głównie śluz'],
    ['A i B są poprawne', 'B i C są poprawne'], 3,
    ['Fałsz: jest najmniejsza.', 'Fałsz: jest mieszana.', 'Fałsz: ma też komórki surowicze.', 'Prawda: dominują cewki śluzowe.',
     'Fałsz: A i B są błędne.', 'Fałsz: B i C są błędne.'],
    ['najmniejsza z dużych', 'dominują cewki śluzowe'])
roz(k, 2, 'Podżuchwowa czy podjęzykowa?', ['podżuchwowa', 'podjęzykowa'], [
     ('głównie pęcherzyki surowicze', 0, 'Tak jest w podżuchwowej.'),
     ('głównie cewki śluzowe', 1, 'Tak jest w podjęzykowej.'),
     ('mieszana, śluzowo-surowicza', 2, 'Obie są mieszane.'),
     ('dwie trzecie całej śliny', 0, 'To udział podżuchwowej.')],
     ['przeważają pęcherzyki surowicze', 'dominują cewki śluzowe', 'dwie trzecie objętości'])
ocen(k, 2, 'Ślinianka podjęzykowa:', [
     ('Nieliczne surowicze komórki dodają amylazę i lizozym.', T, 'Prawda: to skromny dodatek enzymów.'),
     ('Jest rozgałęzionym gruczołem cewkowo-pęcherzykowym.', T, 'Prawda: tak się ją uważa.'),
     ('Niektóre jej cewki śluzowe mają półksiężyce surowicze.', T, 'Prawda: tak podaje podsumowanie.'),
     ('Dominują w niej pęcherzyki surowicze.', F, 'Fałsz: dominują cewki śluzowe.')],
     ['Nieliczne komórki surowicze podjęzykowej', 'Podjęzykowa to rozgałęziony', 'półksiężyce surowicze.', 'dominują cewki śluzowe'])

# ======================= TRZUSTKA
k = 'trzustka'
kol(k, 2, 'Czynność wewnątrzwydzielniczą trzustki pełnią głównie:',
    ['mniejsze komórki zebrane w wyspy', 'komórki pęcherzykowe', 'komórki wstawek', 'komórki śródpęcherzykowe'],
    ['B i D są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: tworzą wyspy Langerhansa.', 'Fałsz: to część zewnątrzwydzielnicza.', 'Fałsz: wstawki to przewody.', 'Fałsz: należą do wstawki.',
     'Fałsz: B i D są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['mniejsze komórki zebrane w wyspy'])
ocen(k, 2, 'Budowa ogólna trzustki:', [
     ('Trzustka leży zaotrzewnowo.', T, 'Prawda: poza otrzewną.'),
     ('Przegrody dzielą miąższ na płaciki i okrywają większe przewody.', T, 'Prawda: odchodzą od torebki.'),
     ('Część wewnątrzwydzielnicza stanowi większość masy narządu.', F, 'Fałsz: większość to część zewnątrzwydzielnicza.'),
     ('Somatostatyna komórek D pobudza pobliskie komórki hormonalne.', F, 'Fałsz: hamuje ich wydzielanie.')],
     ['leży pozaotrzewnowo', 'Przegrody od torebki', 'zewnątrzwydzielnicza jest większa', 'Komórki D, obecne', 'hamuje wydzielanie pobliskich'])
wyj(k, 1, 'Które zdanie NIE pasuje do trzustki?',
    ['ma cienką torebkę z tkanki łącznej', 'jej głowa leży przy dwunastnicy', 'wyspy są rozsiane w części zewnątrzwydzielniczej', 'leży w jamie otrzewnej'], 3,
    ['Pasuje: torebka jest cienka.', 'Pasuje: duża głowa jest przy dwunastnicy.', 'Pasuje: wyspy są rozproszone.', 'Nie pasuje: leży zaotrzewnowo.'],
    ['cienką torebkę', 'Duża głowa', 'Wyspy są rozproszone', 'leży pozaotrzewnowo'])
kol(k, 2, 'Komórki wysp trzustkowych są podobne do:',
    ['komórek pęcherzykowych', 'komórek enteroendokrynnych', 'komórek śródpęcherzykowych', 'komórek mioepitelialnych'],
    ['A i C są poprawne', 'C i D są poprawne'], 1,
    ['Fałsz: pęcherzykowe wydzielają enzymy.', 'Prawda: to drobne komórki dokrewne.', 'Fałsz: należą do przewodów.', 'Fałsz: są kurczliwe.',
     'Fałsz: A i C są błędne.', 'Fałsz: C i D są błędne.'],
    ['podobne do komórek enteroendokrynnych'])

k = 'przewod-trzustkowy'
licz(k, 3, 'Ile zasadowego soku daje dziennie zewnątrzwydzielnicza część trzustki?', ['ok. 0,5 l', 'ok. 1,5 l', 'ok. 3 l', 'ok. 5 l'], 1,
     ['Za mało: ok. 1,5 l.', 'Tak: ok. 1,5 l.', 'Za dużo: ok. 1,5 l.', 'Za dużo: ok. 1,5 l.'],
     ['1,5 l zasadowego soku'])
kol(k, 2, 'Komórki walcowate przewodów międzypłacikowych trzustki, idąc ku przewodowi głównemu:',
    ['stają się coraz niższe', 'mają wszędzie tę samą wysokość', 'stają się płaskie', 'stają się coraz wyższe'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 3,
    ['Fałsz: ich wysokość rośnie.', 'Fałsz: ich wysokość rośnie.', 'Fałsz: pozostają walcowate.', 'Prawda: stopniowo rosną.',
     'Fałsz: A i C są błędne.', 'Fałsz: zdanie D jest prawdziwe.'],
    ['stopniowo rosną ku przewodowi głównemu'])
ocen(k, 1, 'Sok i przewód trzustkowy:', [
     ('Główny przewód biegnie przez całą długość gruczołu.', T, 'Prawda: zbiera dopływy po drodze.'),
     ('Sok trzustkowy ma odczyn kwaśny.', F, 'Fałsz: jest zasadowy.'),
     ('Dziennie powstaje około 1,5 litra soku trzustkowego.', T, 'Prawda: tak podaje tekst.'),
     ('Główny przewód biegnie tylko przez głowę trzustki.', F, 'Fałsz: biegnie przez cały gruczoł.')],
     ['biegnie przez całą długość', '1,5 l zasadowego soku'])

k = 'rak-trzustki'
kol(k, 2, 'O raku trzustki:',
    ['Może powstać w dowolnym miejscu gruczołu.', 'Najczęściej występuje w głowie, przy dwunastnicy.',
     'Zwykle wywodzi się z komórek przewodów.', 'Daje wyraźne objawy już na samym początku.'],
    ['A, B i C są poprawne', 'wszystkie są niepoprawne'], 4,
    ['Prawda: każdy rejon jest możliwy.', 'Prawda: to najczęstsze miejsce.', 'Prawda: zwykle nowotwór przewodowy.', 'Fałsz: długo przebiega bezobjawowo.',
     'Prawda: trzy pierwsze zdania są prawdziwe.', 'Fałsz: trzy zdania są prawdziwe.'],
    ['każdej części gruczołu', 'z komórek przewodów.'])
ocen(k, 2, 'Rak trzustki i jego przebieg:', [
     ('Przerzutom może sprzyjać skąpa tkanka łączna wokół przewodów.', T, 'Prawda: ma to ułatwiać rozsiew.'),
     ('Przerzutom sprzyja obfita tkanka łączna wokół naczyń.', F, 'Fałsz: tkanka jest skąpa.'),
     ('Wczesne wykrycie jest częste.', F, 'Fałsz: zdarza się rzadko.'),
     ('Śmiertelność z jego powodu jest niska.', F, 'Fałsz: śmiertelność jest wysoka.')],
     ['skąpa tkanka łączna', 'Wczesne wykrycie', 'bardzo zaawansowane'])
wyj(k, 1, 'Co NIE pasuje do raka trzustki?',
    ['długo przebiega bezobjawowo', 'ma wysoką śmiertelność', 'najczęściej powstaje w ogonie', 'przerzutom pomaga skąpa tkanka łączna'], 2,
    ['Pasuje: objawy są późne.', 'Pasuje: wysoka śmiertelność.', 'Nie pasuje: najczęściej powstaje w głowie.', 'Pasuje: tak podano.'],
    ['najczęściej w głowie', 'dopóki guz i przerzuty'])

k = 'sekretyna'
kol(k, 2, 'Sekretyna pobudza w trzustce:',
    ['komórki przewodów do wydzielania wody i HCO3−', 'komórki pęcherzykowe do wydzielania enzymów',
     'komórki przewodów do wydzielania enzymów', 'komórki wysp do wydzielania enzymów'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: to jej główny cel.', 'Fałsz: enzymy zleca CCK.', 'Fałsz: przewody dają wodę i zasady.', 'Fałsz: wyspy wydzielają hormony, nie enzymy.',
     'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['Sekretyna pobudza komórki przewodów'])
ocen(k, 2, 'Działanie sekretyny:', [
     ('Sekretynę wydzielają komórki S jelita cienkiego.', T, 'Prawda: to komórki typu S.'),
     ('Sekretyna przyspiesza opróżnianie żołądka.', F, 'Fałsz: je hamuje.'),
     ('Działa na wodę i HCO3− także w pęcherzyku żółciowym.', T, 'Prawda: w trzustce i pęcherzyku.'),
     ('Sekretyna hamuje wydzielanie kwasu solnego.', T, 'Prawda: zmniejsza HCl.')],
     ['komórek S jelita', 'opróżnianie żołądka'])
wyj(k, 1, 'Czego NIE robi płyn wydzielany po sekretynie?',
    ['nawadnia wydzielinę pęcherzyków', 'przepłukuje wydzielinę', 'alkalizuje wydzielinę', 'zakwasza wydzielinę'], 3,
    ['Robi to: rozrzedza treść.', 'Robi to: wymywa enzymy.', 'Robi to: podnosi pH.', 'Nie robi tego: płyn jest zasadowy.'],
    ['nawadnia, przepłukuje i alkalizuje'])

k = 'przewody-wewnatrzplacikowe'
kol(k, 2, 'Większe przewody wewnątrzpłacikowe trzustki wyściela nabłonek:',
    ['jednowarstwowy płaski', 'wielowarstwowy sześcienny', 'jednowarstwowy walcowaty', 'wielowarstwowy walcowaty'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 2,
    ['Fałsz: płaski bywa we wstawce.', 'Fałsz: jest jedna warstwa.', 'Prawda: jedna warstwa walców.', 'Fałsz: jest jedna warstwa.',
     'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest prawdziwe.'],
    ['Większe przewody wewnątrzpłacikowe wyściela'])
kolej(k, 1, 'Ułóż drogę soku od pęcherzyka do przewodu głównego.',
      ['pęcherzyk', 'wstawka', 'przewód wewnątrzpłacikowy', 'przewód międzypłacikowy', 'przewód główny'],
      ['Tu powstają enzymy.', 'Najmniejsza rurka przy pęcherzyku.', 'Biegnie jeszcze w płaciku.', 'Leży w przegrodzie.', 'Biegnie przez cały gruczoł.'],
      ['Wstawki łączą się w przewody', 'Każdy pęcherzyk opróżnia'])
ocen(k, 2, 'Przewody trzustki w płacikach:', [
     ('Wstawki łączą się w przewody wewnątrzpłacikowe.', T, 'Prawda: tak przebiega droga.'),
     ('Trzustka nie ma przewodów prążkowanych.', T, 'Prawda: w trzustce ich brak.'),
     ('Przewody wewnątrzpłacikowe trzustki są prążkowane.', F, 'Fałsz: w trzustce nie ma prążkowanych.'),
     ('Przewód międzypłacikowy leży na drodze soku przed wstawką.', F, 'Fałsz: wstawka jest wcześniej.')],
     ['Wstawki łączą się w przewody', 'W trzustce nie ma przewodów'])

k = 'ochrona-samotrawienie'
kol(k, 2, 'Które zdania o ochronie trzustki są prawdziwe?',
    ['Proteazy aktywują się dopiero w dwunastnicy.', 'Inhibitor trypsyny trafia do ziaren z trypsynogenem.',
     'Proteazy są czynne już w ziarnach komórki.', 'HCO3− obniża pH w pęcherzykach i przewodach.'],
    ['A i B są poprawne', 'C i D są poprawne'], 4,
    ['Prawda: pierwsza tarcza.', 'Prawda: druga tarcza.', 'Fałsz: są w postaci nieaktywnej.', 'Fałsz: podnosi pH.',
     'Prawda: A i B są prawdziwe.', 'Fałsz: C i D są błędne.'],
    ['dopiero w dwunastnicy', 'tych samych ziaren co trypsynogen'])
ocen(k, 2, 'Zabezpieczenia przed samotrawieniem:', [
     ('Inhibitor trypsyny pakowany jest wraz z trypsynogenem.', T, 'Prawda: te same ziarnistości.'),
     ('Wyższe pH pomaga utrzymać enzymy w postaci nieczynnej.', T, 'Prawda: zasadowe otoczenie je uspokaja.'),
     ('Wodorowęglany wydzielają komórki śródpęcherzykowe i wstawek.', T, 'Prawda: to komórki przewodów.'),
     ('Wodorowęglany obniżają pH w przewodach.', F, 'Fałsz: podnoszą pH.')],
     ['tych samych ziaren co trypsynogen', 'podnosi pH i utrzymuje enzymy nieczynne'])
wyj(k, 2, 'Co NIE chroni trzustki przed samotrawieniem?',
    ['aktywacja proteaz dopiero w dwunastnicy', 'inhibitor trypsyny w ziarnach', 'wyższe pH dzięki HCO3−', 'niższe pH w przewodach'], 3,
    ['Chroni: enzymy włączają się poza gruczołem.', 'Chroni: blokuje przedwczesną trypsynę.', 'Chroni: enzymy zostają nieczynne.', 'Nie chroni: ochronę daje wyższe pH.'],
    ['podnosi pH i utrzymuje enzymy nieczynne', 'dopiero w dwunastnicy'])

k = 'wstawka-trzustki'
kol(k, 2, 'Wstawkę trzustki wyściela nabłonek:',
    ['jednowarstwowy walcowaty wysoki', 'jednowarstwowy płaski lub niski sześcienny', 'wielowarstwowy płaski', 'wielorzędowy walcowaty'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: jest płaski lub niski.', 'Prawda: tak opisuje go tekst.', 'Fałsz: jest jedna warstwa.', 'Fałsz: to jedna warstwa niskich komórek.',
     'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest prawdziwe.'],
    ['płaski lub niski sześcienny'])
ocen(k, 2, 'Wstawki trzustki:', [
     ('Są najmniejszymi przewodami trzustki.', T, 'Prawda: tuż przy pęcherzykach.'),
     ('Ich komórki wydzielają dużo płynu bogatego w HCO3−.', T, 'Prawda: to wodorowęglany.'),
     ('Ten płyn alkalizuje i przenosi enzymy hydrolityczne.', T, 'Prawda: dwie role naraz.'),
     ('Łączą się w przewody wewnątrzpłacikowe.', T, 'Prawda: a te dalej w międzypłacikowe.')],
     ['najmniejsze przewody', 'dużo płynu bogatego', 'alkalizuje i przenosi', 'Wstawki łączą się w przewody'])
roz(k, 2, 'Wstawka trzustki czy wstawka ślinianki?', ['trzustka', 'ślinianka'], [
     ('zaczyna się komórkami śródpęcherzykowymi', 0, 'Te komórki ma tylko trzustka.'),
     ('prowadzi do przewodu prążkowanego', 1, 'Prążkowane są w śliniankach.'),
     ('niski nabłonek sześcienny', 2, 'Obie mogą mieć niskie, sześcienne komórki.'),
     ('wydziela dużo płynu z HCO3−', 0, 'To opis wstawek trzustki.')],
     ['zaczynające się komórkami śródpęcherzykowymi', 'dużo płynu bogatego', 'Krótkie wstawki wyściela'])

k = 'pecherzyk-trzustkowy'
kol(k, 2, 'Komórki śródpęcherzykowe występują:',
    ['tylko w trzustce', 'tylko w śliniance przyusznej', 'w trzustce i w śliniance przyusznej', 'w każdym gruczole surowiczym'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: są swoiste dla trzustki.', 'Fałsz: przyusznica ich nie ma.', 'Fałsz: tylko trzustka.', 'Fałsz: tylko trzustka.',
     'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['występują tylko w trzustce'])
ocen(k, 2, 'Pęcherzyk trzustkowy:', [
     ('Ma bardzo małe światło.', T, 'Prawda: komórki prawie się stykają.'),
     ('Otaczają go komórki mioepitelialne.', F, 'Fałsz: trzustka ich nie ma.'),
     ('Tworzy go kilka lub kilkanaście komórek surowiczych.', T, 'Prawda: tak jest zbudowany.'),
     ('Komórki śródpęcherzykowe są blade i wnikają do światła.', T, 'Prawda: to początek wstawki.')],
     ['kilka lub kilkanaście komórek', 'nie mają komórek mioepitelialnych', 'małe, blade komórki śródpęcherzykowe'])
wyj(k, 1, 'Która cecha NIE dotyczy komórek śródpęcherzykowych?',
    ['są małe', 'barwią się blado', 'należą do wstawki', 'są pełne ziaren zymogenu'], 3,
    ['Dotyczy: są drobne.', 'Dotyczy: słabo się barwią.', 'Dotyczy: to początkowe komórki wstawki.', 'Nie dotyczy: ziarna mają komórki pęcherzykowe.'],
    ['małe, blade komórki śródpęcherzykowe'])

k = 'trzustka-mieszana'
roz(k, 2, 'Trzustka czy przyusznica?', ['trzustka', 'przyusznica'], [
     ('wyspy dokrewne', 0, 'Wyspy ma tylko trzustka.'),
     ('przewody prążkowane', 1, 'Trzustka ich nie ma.'),
     ('komórki śródpęcherzykowe', 0, 'Występują tylko w trzustce.'),
     ('surowicze pęcherzyki', 2, 'Mają je oba narządy.')],
     ['przypomina śliniankę przyuszną', 'W trzustce nie ma przewodów', 'W przyusznicy nie ma wysp'])
kol(k, 2, 'Błonę podstawną pęcherzyka trzustki podtrzymuje:',
    ['gruba przegroda z włókien kolagenowych', 'warstwa komórek mioepitelialnych', 'warstwa mięśni gładkich', 'gruba torebka łącznotkankowa'],
    ['A i D są poprawne', 'wszystkie są niepoprawne'], 5,
    ['Fałsz: jest tylko delikatna osłonka.', 'Fałsz: trzustka ich nie ma.', 'Fałsz: mięśni tu brak.', 'Fałsz: torebka jest cienka i otacza cały narząd.',
     'Fałsz: A i D są błędne.', 'Prawda: to włókna siateczkowe i włośniczki.'],
    ['delikatna osłonka z włókien siateczkowych', 'otoczone błoną podstawną'])
ocen(k, 2, 'Rozpoznawanie dwóch gruczołów surowiczych:', [
     ('W trzustce brak przewodów prążkowanych.', T, 'Prawda: to ważna różnica.'),
     ('W przyusznicy występują wyspy dokrewne.', F, 'Fałsz: wyspy ma trzustka.'),
     ('W trzustce brak komórek surowiczych.', F, 'Fałsz: pęcherzyki trzustki są surowicze.'),
     ('W przyusznicy występują komórki śródpęcherzykowe.', F, 'Fałsz: tylko w trzustce.')],
     ['W trzustce nie ma przewodów', 'W przyusznicy nie ma wysp'])

k = 'komorka-pecherzykowa'
kol(k, 1, 'Które zdania o komórce pęcherzykowej trzustki są prawdziwe?',
    ['Jej jądro jest okrągłe.', 'Jądro leży przy podstawie komórki.',
     'Jądro otaczają cysterny gładkiej siateczki.', 'Jądro leży przy szczycie komórki.'],
    ['A i B są poprawne', 'C i D są poprawne'], 4,
    ['Prawda: jest okrągłe.', 'Prawda: leży u podstawy.', 'Fałsz: to siateczka szorstka.', 'Fałsz: przy szczycie są ziarna.',
     'Prawda: A i B są prawdziwe.', 'Fałsz: C i D są błędne.'],
    ['okrągłymi jądrami przy podstawie', 'cystern szorstkiej'])
ocen(k, 2, 'Komórka pęcherzykowa:', [
     ('Ma piramidalny kształt i jest spolaryzowana.', T, 'Prawda: dwa różne bieguny.'),
     ('Jej jądro otacza cytoplazma pełna gładkiej siateczki.', F, 'Fałsz: to siateczka szorstka.'),
     ('Jej jądro leży przy szczycie, tuż pod światłem.', F, 'Fałsz: jądro leży przy podstawie.'),
     ('Jej jądro jest małe i płaskie.', F, 'Fałsz: jest duże i okrągłe.')],
     ['piramidalny kształt', 'cystern szorstkiej', 'duże jądro u podstawy'])
kolej(k, 1, 'Ułóż części komórki pęcherzykowej od podstawy do światła.',
      ['jądro wśród szorstkiej siateczki', 'aparat Golgiego', 'wakuole zagęszczające i ziarna zymogenu', 'światło pęcherzyka'],
      ['Leży najniżej.', 'Stoi tuż nad jądrem.', 'Gromadzą się ku szczytowi.', 'Znajduje się za błoną szczytową.'],
      ['okrągłymi jądrami przy podstawie', 'po szczytowej stronie jądra'])

k = 'droga-bialka'
kolej(k, 2, 'Ułóż drogę wydzieliny od siateczki do światła pęcherzyka.',
      ['Białko powstaje przy szorstkiej siateczce.', 'Aparat Golgiego przyjmuje i pakuje białko.', 'Wakuole zagęszczają wydzielinę.',
       'Dojrzałe ziarna czekają przy szczycie komórki.', 'Egzocytoza wyrzuca zawartość do światła.'],
      ['Tu startuje produkcja.', 'Sortownia po szczytowej stronie jądra.', 'Wydzielina gęstnieje.', 'To zapas enzymów.', 'Białka trafiają na zewnątrz.'],
      ['liczne kompleksy Golgiego', 'wakuole zagęszczające'])
kol(k, 2, 'Aparat Golgiego komórki pęcherzykowej leży:',
    ['po szczytowej stronie jądra', 'pod jądrem, przy samej podstawie', 'w świetle pęcherzyka', 'w komórkach śródpęcherzykowych'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 0,
    ['Prawda: między jądrem a ziarnami.', 'Fałsz: leży po stronie szczytowej.', 'Fałsz: organelle są w komórce.', 'Fałsz: mowa o komórce pęcherzykowej.',
     'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest prawdziwe.'],
    ['po szczytowej stronie jądra'])
ocen(k, 2, 'Pakowanie i wyrzut wydzieliny:', [
     ('Aparat Golgiego leży po szczytowej stronie jądra.', T, 'Prawda: nad jądrem.'),
     ('Wakuole zagęszczające powstają przy siateczce gładkiej u podstawy.', F, 'Fałsz: są przy aparacie Golgiego.'),
     ('Ziarna opróżniają się do naczyń przez podstawę komórki.', F, 'Fałsz: egzocytoza idzie do światła pęcherzyka.'),
     ('Egzocytoza uwalnia białka do małego światła pęcherzyka.', T, 'Prawda: świeże białka są w świetle.')],
     ['po szczytowej stronie jądra', 'wakuole zagęszczające', 'świeżo uwolnione'])

k = 'enzymy-trzustkowe'
wyj(k, 2, 'Który z wymienionych NIE jest zymogenem?',
    ['trypsynogen', 'proelastaza', 'kalikreinogen', 'α-amylaza'], 3,
    ['Jest zymogenem: prekursor trypsyny.', 'Jest zymogenem: prekursor elastazy.', 'Jest zymogenem: prekursor kalikreiny.', 'Nie jest: nie zaliczono jej do zymogenów.'],
    ['proelastaza i kalikreinogen'])
kol(k, 2, 'Zymogeny trzustki przed wydzieleniem są przechowywane:',
    ['w podstawnej części komórek pęcherzykowych', 'w zbiornikach siateczki gładkiej', 'w komórkach przewodów', 'w szczytowej części komórek pęcherzykowych'],
    ['B i C są poprawne', 'wszystkie są niepoprawne'], 3,
    ['Fałsz: u podstawy jest jądro.', 'Fałsz: są w ziarnach wydzielniczych.', 'Fałsz: powstają w pęcherzykach.', 'Prawda: tam są ziarna zymogenu.',
     'Fałsz: B i C są błędne.', 'Fałsz: zdanie D jest prawdziwe.'],
    ['liczne ziarna zymogenu', 'wąskim, szczytowym końcu'])
ocen(k, 2, 'Ładunek ziaren zymogenu:', [
     ('Zymogeny są nieczynne, dopóki nie dotrą do dwunastnicy.', T, 'Prawda: tam zostają włączone.'),
     ('Inhibitor trypsyny jest w tych samych ziarnach co trypsynogen.', T, 'Prawda: jadą razem.'),
     ('Kalikreinogen jest czynnym enzymem już w ziarnach.', F, 'Fałsz: to nieczynny zymogen.'),
     ('Zymogeny wytwarzają sześcienne komórki przewodów.', F, 'Fałsz: wytwarzają je komórki pęcherzykowe.')],
     ['dopiero w dwunastnicy', 'tych samych ziaren co trypsynogen', 'proelastaza i kalikreinogen', 'liczne ziarna zymogenu'])

k = 'trzustka-regulacja'
kol(k, 2, 'Włókna przywspółczulne w trzustce pobudzają:',
    ['tylko komórki pęcherzyków', 'komórki pęcherzyków i komórki przewodów', 'tylko komórki przewodów', 'tylko komórki wysp'],
    ['A i C są poprawne', 'wszystkie są niepoprawne'], 1,
    ['Fałsz: także przewodów.', 'Prawda: działają na oba typy.', 'Fałsz: także pęcherzyków.', 'Fałsz: tekst mówi o pęcherzykach i przewodach.',
     'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest prawdziwe.'],
    ['Włókna przywspółczulne pobudzają'])
roz(k, 2, 'CCK czy sekretyna?', ['CCK', 'sekretyna'], [
     ('działa na komórki pęcherzykowe', 0, 'To cel CCK.'),
     ('działa na komórki przewodów', 1, 'To cel sekretyny.'),
     ('zleca wydzielanie enzymów', 0, 'Enzymy zleca CCK.'),
     ('zleca wodę i HCO3−', 1, 'To zadanie sekretyny.'),
     ('pochodzi z jelita cienkiego', 2, 'Oba hormony stamtąd.')],
     ['CCK pobudza komórki pęcherzykowe', 'Sekretyna pobudza komórki przewodów', 'głównie dwa hormony'])
ocen(k, 2, 'Hormony trzustki zewnętrznej:', [
     ('Wydzielanie zewnętrzne regulują głównie dwa hormony polipeptydowe.', T, 'Prawda: CCK i sekretyna.'),
     ('CCK uwalniają komórki dwunastnicy, gdy dociera pokarm z żołądka.', T, 'Prawda: to sygnał do wydzielania.'),
     ('CCK hamuje skurcz pęcherzyka żółciowego.', F, 'Fałsz: powoduje jego skurcz.'),
     ('Oba te hormony wytwarzają komórki wysp trzustkowych.', F, 'Fałsz: wytwarzają je komórki jelita cienkiego.')],
     ['głównie dwa hormony', 'gdy dociera tam pokarm', 'skurcz pęcherzyka', 'CCK pobudza komórki pęcherzykowe'])

k = 'zapalenie-trzustki'
kol(k, 2, 'W ostrym zapaleniu trzustki proenzymy:',
    ['aktywują się dopiero w dwunastnicy', 'pozostają nieczynne w ziarnach', 'znikają przed wydzieleniem', 'aktywują się w samym narządzie'],
    ['A i B są poprawne', 'wszystkie są niepoprawne'], 3,
    ['Fałsz: tak jest prawidłowo, nie w chorobie.', 'Fałsz: w chorobie się włączają.', 'Fałsz: aktywują się w trzustce.', 'Prawda: i mogą trawić tkankę.',
     'Fałsz: A i B są błędne.', 'Fałsz: zdanie D jest prawdziwe.'],
    ['aktywują się w samej trzustce'])
wyj(k, 2, 'Czego NIE wymienia się wśród przyczyn ostrego zapalenia trzustki?',
    ['kamieni żółciowych', 'alkoholizmu', 'urazu', 'leków przeciwhistaminowych'], 3,
    ['Są wymienione.', 'Jest wymieniony.', 'Jest wymieniony.', 'Nie są: te leki łączy się z suchością w ustach.'],
    ['kamienie żółciowe, alkoholizm'])
ocen(k, 1, 'Ostre i przewlekłe zapalenie trzustki:', [
     ('Ostre zapalenie może dawać bardzo poważne powikłania.', T, 'Prawda: bo enzymy trawią tkankę.'),
     ('Przewlekłe zapalenie może prowadzić do włóknienia.', T, 'Prawda: włóknienie postępuje.'),
     ('W przewlekłym zapaleniu czynność trzustki się poprawia.', F, 'Fałsz: czynność jest tracona.'),
     ('Do przyczyn ostrego zapalenia należy zakażenie.', T, 'Prawda: jest wymienione.')],
     ['poważnych powikłań', 'włóknienie i utratę', 'zakażenie, kamienie', 'aktywują się w samej trzustce'])

if __name__ == '__main__':
    assert not ZLE, ZLE
    json.dump(Q, open(os.path.join(TR, 'pytania_EF.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('pytań', len(Q), 'kart', len(licznik))
