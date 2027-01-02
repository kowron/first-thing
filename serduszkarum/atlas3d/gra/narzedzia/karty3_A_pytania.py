# -*- coding: utf-8 -*-
# KARTY3-A: pytania do kart. Skład i sprawdzian: karty3_A_gen.py.
# Numery przy odpowiedziach = fakty z fakty_A.json (A-0xx); służą tylko do sprawdzianu pokrycia.
# O(karta, pytanie, [(zdanie, P/F, dlaczego, [fakty]) x4], trud)
# KQ(karta, pytanie, [(A..D, P/F, dlaczego, [fakty])], (kodE, kodF), trud)  kody: AB AC AD BC BD CD ALL NONE
# R(karta, pytanie, (X, Y), [(cecha, 0/1/2, dlaczego, [fakty])], trud)
# W(karta, pytanie, [(odp, dlaczego, [fakty]) x4], indeks_niepasujacej, trud)
# L(karta, pytanie, [odp x4], indeks, [dlaczego x4], [fakty], trud)
# S(karta, pytanie, [kroki we właściwej kolejności], [dlaczego], [fakty], trud)
P, F = True, False
Q = []

def O(k, p, z, trud):
    Q.append(dict(typ='ocen', k=k, p=p, z=z, trud=trud))

def KQ(k, p, z, ef, trud):
    Q.append(dict(typ='kolokwium', k=k, p=p, z=z, ef=ef, trud=trud))

def R(k, p, para, z, trud):
    Q.append(dict(typ='roznica', k=k, p=p, para=para, z=z, trud=trud))

def W(k, p, z, ok, trud):
    Q.append(dict(typ='wyjatek', k=k, p=p, z=z, ok=ok, trud=trud))

def L(k, p, odp, ok, dl, f, trud):
    Q.append(dict(typ='liczba', k=k, p=p, odp=odp, ok=ok, dl=dl, f=f, trud=trud))

def S(k, p, kroki, dl, f, trud):
    Q.append(dict(typ='kolejnosc', k=k, p=p, odp=kroki, dl=dl, f=f, trud=trud))

# ============================================================ czerwień wargowa
c = 'czer'
KQ(c, 'Które zdanie o czerwieni wargowej jest prawdziwe?', [
    ('Pokrywa ją bardzo cienki nabłonek wielowarstwowy płaski nierogowaciejący.', F, 'Nabłonek czerwieni rogowacieje, choć jest bardzo cienki.', [94]),
    ('Jest przejściem między śluzówką jamy ustnej a skórą.', P, 'Czerwień to strefa graniczna między nimi.', [95]),
    ('Nawilżają ją małe gruczoły ślinowe leżące pod jej nabłonkiem.', F, 'Czerwień nie ma gruczołów, zwilża ją ślina z języka.', [96, 97]),
    ('Ma gruczoły potowe, ale nie ma ślinowych.', F, 'Nie ma ani ślinowych, ani potowych.', [96])],
   ('AB', 'NONE'), 2)
O(c, 'Czerwień wargowa i jej podłoże.', [
    ('Tkanka łączna pod nabłonkiem jest słabo unerwiona czuciowo.', F, 'Jest bogato unerwiona czuciowo.', [98]),
    ('Czerwień ma gruczoły potowe, ale nie ma ślinowych.', F, 'Nie ma ani potowych, ani ślinowych.', [96]),
    ('Czerwień nawilżają jej własne gruczoły ślinowe.', F, 'Nawilża ją ślina z języka.', [97, 96]),
    ('Czerwień pokrywa gruby nabłonek nierogowaciejący.', F, 'Pokrywa ją bardzo cienki rogowaciejący.', [94])], 2)
W(c, 'Czego z czterech NIE znajdziesz w czerwieni wargowej?', [
    ('przejścia między śluzówką a skórą', 'To właśnie jej rola w budowie wargi.', [95]),
    ('unerwienia czuciowego', 'Tkanka pod spodem jest bogato unerwiona.', [98]),
    ('małych gruczołów ślinowych', 'Czerwień nie ma ślinowych ani potowych gruczołów.', [96]),
    ('nabłonka wielowarstwowego płaskiego', 'Czerwień pokrywa właśnie taki nabłonek, cienki i rogowaciejący.', [94])], 2, 1)

# ============================================================ powierzchnie wargi
c = 'warga'
R(c, 'Przypisz cechę: wnętrze wargi, jej zewnętrzna strona czy obie.', ('wewnętrzna powierzchnia wargi', 'zewnętrzna powierzchnia wargi'), [
    ('gruby nabłonek nierogowaciejący', 0, 'Tak wygląda śluzowa strona wargi.', [93]),
    ('wiele małych gruczołów ślinowych', 0, 'Gruczoły ślinowe są od strony jamy ustnej.', [93]),
    ('gruczoły potowe', 1, 'Potowe należą do skóry.', [105]),
    ('mieszki włosowe z gruczołami łojowymi', 1, 'To cecha cienkiej skóry od zewnątrz.', [105]),
    ('naskórek i skóra właściwa', 1, 'Zewnętrzna strona to cienka skóra.', [104])], 1)
KQ(c, 'Które zdanie o trzech powierzchniach wargi jest prawdziwe?', [
    ('Warga ma trzy powierzchnie pokryte takim samym nabłonkiem.', F, 'Każda z trzech powierzchni ma inny nabłonek.', [92]),
    ('Od wewnątrz warga ma cienką skórę z mieszkami włosowymi.', F, 'Od wewnątrz jest śluzówka z grubym nabłonkiem.', [93, 105]),
    ('Od zewnątrz warga ma cienką skórę z gruczołami potowymi i włosami.', P, 'Tak jest po stronie zewnętrznej.', [104, 105]),
    ('Od wewnątrz nabłonek jest cienki i rogowaciejący.', F, 'Od wewnątrz jest gruby i nierogowaciejący.', [93])],
   ('AB', 'CD'), 1)
O(c, 'Budowa wargi na przekroju.', [
    ('Na jednej stronie jest śluzówka jamy ustnej, na drugiej skóra z mieszkami.', P, 'Tak wygląda przekrój wargi.', [100, 93, 105]),
    ('Gruczoły łojowe towarzyszą mieszkom włosowym po stronie śluzowej.', F, 'Mieszki i łojówki są po stronie skóry.', [105]),
    ('Od wewnątrz warga ma cienką skórę z gruczołami potowymi.', F, 'Od wewnątrz jest śluzówka.', [93, 105]),
    ('Zewnętrzną stronę wargi pokrywa gruby nabłonek nierogowaciejący.', F, 'Od zewnątrz jest cienka skóra.', [104])], 2)

# ============================================================ rogowacenie
c = 'nab'
KQ(c, 'Który opis nabłonka jamy ustnej jest prawdziwy?', [
    ('Zawsze jest rogowaciejący, bo musi znosić żucie.', F, 'Stopień rogowacenia zależy od miejsca.', [72]),
    ('Przeważa nierogowaciejący, rogowaciejący pokrywa dziąsła i podniebienie twarde.', P, 'Tak opisuje to podsumowanie rozdziału.', [336]),
    ('Ma tylko dwie odmiany: rogowaciejącą i nierogowaciejącą.', F, 'Są trzy, jeszcze częściowo rogowaciejąca.', [72]),
    ('Rogowaciejący przeważa w policzkach i dnie jamy ustnej.', F, 'Tam przeważa nierogowaciejący.', [336, 72])],
   ('AB', 'CD'), 1)
O(c, 'Złuszczanie i komórki odporności w jamie ustnej.', [
    ('Komórki złuszczone z nabłonka nierogowaciejącego tracą jądra.', F, 'Komórki te zachowują jądra, inaczej niż w naskórku.', [75]),
    ('Komórki częściowo rogowaciejącego nabłonka po złuszczeniu mają jądra.', P, 'Jądra zostają w obu niepełnych odmianach.', [75]),
    ('Komórki prezentujące antygen przywędrowują do nabłonka z krwi.', P, 'To migrujące komórki układu odpornościowego.', [89]),
    ('Komórki prezentujące antygen występują tylko w języku.', F, 'Są w nabłonku całej jamy ustnej.', [89])], 2)
W(c, 'Który z tych opisów nie dotyczy nabłonka jamy ustnej?', [
    ('przeważnie nie rogowacieje', 'Nierogowaciejący przeważa w jamie ustnej.', [336]),
    ('bywa częściowo rogowaciejący', 'To jedna z trzech odmian.', [72]),
    ('zawiera przybyłe z krwi komórki prezentujące antygen', 'Migrują do nabłonka na całym obszarze.', [89]),
    ('jego złuszczone komórki zawsze są bez jąder', 'W odmianach nierogowaciejących i częściowych jądra zostają.', [75])], 3, 2)

# ============================================================ żująca i wyściełająca
c = 'wys'
R(c, 'Do której śluzówki należy każda cecha?', ('śluzówka żucia', 'śluzówka wyściełająca'), [
    ('pokrywa podniebienie twarde', 0, 'Podniebienie twarde to śluzówka żucia.', [83]),
    ('pokrywa podniebienie miękkie', 1, 'Miękkie podniebienie jest wyściełane.', [85]),
    ('blaszka właściwa leży wprost na okostnej', 0, 'Tak jest w dziąśle i podniebieniu twardym.', [84]),
    ('ma grubą podśluzówkę z małymi gruczołami ślinowymi', 1, 'To cecha śluzówki wyściełającej.', [87]),
    ('pokrywa policzki i dno jamy ustnej', 1, 'Policzki i dno są wyściełane.', [85]),
    ('pokrywa dziąsła', 0, 'Dziąsło znosi ścieranie podczas żucia.', [83])], 2)
KQ(c, 'Które zdanie o śluzówce wyściełającej jest prawdziwe?', [
    ('Obejmuje podniebienie twarde i dziąsła.', F, 'To śluzówka żucia, nie wyściełająca.', [83, 85]),
    ('Przeważa w niej nabłonek nierogowaciejący, także w gardle.', P, 'Nierogowaciejący przeważa w całej tej odmianie.', [85, 86]),
    ('Jej blaszka właściwa spoczywa bezpośrednio na okostnej.', F, 'Na okostnej leży śluzówka żucia.', [84]),
    ('Ma cienką podśluzówkę bez gruczołów ślinowych.', F, 'Ma grubą podśluzówkę z wieloma małymi gruczołami.', [87])],
   ('AB', 'NONE'), 2)
O(c, 'Zwilżanie i tkanka chłonna śluzówki wyściełającej.', [
    ('Wydzielina gruczołów stale zwilża śluzówkę i tkankę chłonną.', P, 'Tak działa wydzielina małych gruczołów.', [88]),
    ('Gruczoły ślinowe leżą w grubej podśluzówce.', P, 'Tam znajduje się ich wiele.', [87]),
    ('Blaszka właściwa śluzówki żucia leży na okostnej.', P, 'Tak jest w dziąśle i podniebieniu twardym.', [84]),
    ('Śluzówka policzka to śluzówka wyściełająca.', P, 'Policzki są wyściełane.', [85])], 1)

# ============================================================ rdzeń języka
c = 'grzb'
KQ(c, 'Dlaczego śluzówka mocno trzyma się mięśni języka?', [
    ('Bo blaszka właściwa wnika między drobne pęczki mięśni.', P, 'Wnikanie tkanki łącznej daje silne przyleganie.', [109, 110]),
    ('Bo włókna mięśni biegną tylko w jednym kierunku.', F, 'Biegną we wszystkich kierunkach, a przylega blaszka właściwa.', [108]),
    ('Bo mięśnie języka są gładkie i splecione z nabłonkiem.', F, 'Mięśnie języka są prążkowane, przylega blaszka właściwa.', [109]),
    ('Bo nabłonek zrasta się z kością pod językiem.', F, 'Przyleganie daje blaszka właściwa wchodząca między mięśnie.', [109])],
   ('AB', 'NONE'), 2)
O(c, 'Dwie powierzchnie języka i jego włókna.', [
    ('Włókna mięśniowe języka biegną tylko w dwóch kierunkach.', F, 'Biegną we wszystkich kierunkach.', [108]),
    ('Dolna powierzchnia języka jest gładka.', P, 'Pokrywa ją gładka błona śluzowa.', [111]),
    ('Brodawki rosną na tylnej jednej trzeciej górnej powierzchni.', F, 'Brodawki są na przednich dwóch trzecich.', [112]),
    ('Górna powierzchnia języka jest gładka jak spód.', F, 'Jest nierówna, ma setki brodawek.', [112])], 2)
W(c, 'Która cecha NIE opisuje języka?', [
    ('gładka dolna powierzchnia', 'Spód pokrywa gładka śluzówka.', [111]),
    ('blaszka właściwa wchodząca między pęczki włókien', 'To zapewnia przyleganie śluzówki.', [109]),
    ('gładka górna powierzchnia', 'Górna powierzchnia jest nierówna, gładki jest spód.', [112]),
    ('włókna biegnące we wszystkich kierunkach', 'Stąd wysoka ruchliwość.', [108])], 2, 1)

# ============================================================ nitkowate
c = 'nitk'
KQ(c, 'Które zdanie o brodawkach nitkowatych jest prawdziwe?', [
    ('Są stożkowate, bardzo liczne i silnie zrogowaciałe.', P, 'To najliczniejsze, zrogowaciałe brodawki.', [125, 126]),
    ('Są nieliczne, lekko zrogowaciałe i mają kształt grzyba.', F, 'Tak wyglądają grzybowate, nie nitkowate.', [128, 129]),
    ('Ich powierzchnia jest czerwona, bo nie rogowacieją.', F, 'Są szare lub białawe wskutek rogowacenia.', [126]),
    ('Ich kubki smakowe leżą na powierzchniach bocznych.', F, 'Nitkowate nie mają kubków smakowych.', [338, 144])],
   ('AB', 'CD'), 1)
O(c, 'Zadania i rozmieszczenie brodawek.', [
    ('Szorstkość od nitkowatych ułatwia przesuwanie pokarmu przy żuciu.', P, 'Działają jak tarka.', [127]),
    ('Brodawki to uwypuklenia błony śluzowej o różnych kształtach.', P, 'Wyróżnia się cztery typy.', [124]),
    ('Na języku są tylko trzy typy brodawek.', F, 'Są cztery: nitkowate, grzybowate, liściaste i okolone.', [124]),
    ('Nitkowate rogowacieją, a okolone podsumowanie zalicza do nierogowaciejących.', P, 'Tak mówi podsumowanie rozdziału.', [337])], 1)
W(c, 'Która cecha NIE pasuje do brodawek nitkowatych?', [
    ('stożkowaty, wydłużony kształt', 'Tak wyglądają nitkowate.', [125]),
    ('silne rogowacenie nabłonka', 'Są silnie zrogowaciałe.', [126]),
    ('rozpoznawanie smaku', 'Nie mają kubków, nie odbierają smaku.', [144]),
    ('szarobiały wygląd powierzchni', 'To skutek rogowacenia.', [126])], 2, 2)
R(c, 'Dopasuj cechę do typu brodawek.', ('brodawki nitkowate', 'brodawki grzybowate'), [
    ('silnie zrogowaciałe', 0, 'Nitkowate rogowacieją mocno.', [126]),
    ('lekko zrogowaciałe', 1, 'Tekst opisuje grzybowate jako lekko zrogowaciałe.', [129]),
    ('rozsiane pomiędzy innymi, znacznie mniej liczne', 1, 'Grzybowate są rzadsze.', [128]),
    ('uwypuklenia błony śluzowej', 2, 'Wszystkie brodawki są uwypukleniami śluzówki.', [124]),
    ('brak kubków smakowych', 0, 'Kubków brakuje na nitkowatych.', [144])], 3)

# ============================================================ grzybowate i liściaste
c = 'kapel'
KQ(c, 'Które zdanie o brodawkach grzybowatych jest prawdziwe?', [
    ('Mają kształt grzyba i rdzeń unaczyniony oraz unerwiony.', P, 'Rdzeń to blaszka właściwa z naczyniami i nerwami.', [130]),
    ('Są znacznie mniej liczne niż brodawki nitkowate.', P, 'Jest ich o wiele mniej.', [128]),
    ('Ich rdzeń zbudowany jest z mięśni prążkowanych.', F, 'Rdzeń to blaszka właściwa.', [130]),
    ('Tworzą równoległe grzbiety po bokach języka.', F, 'Tak wyglądają liściaste.', [131])],
   ('AB', 'CD'), 1)
O(c, 'Brodawki liściaste u człowieka.', [
    ('Tworzą kilka równoległych grzbietów po bokach języka.', P, 'To typowy układ liściastych.', [131]),
    ('Leżą przed bruzdą graniczną, ku przodowi.', P, 'Tak opisuje ich położenie tekst.', [131]),
    ('U starszych ludzi są najlepiej rozwinięte.', F, 'U starszych są szczątkowe.', [132]),
    ('Nie mają kubków smakowych.', F, 'Kubki są na liściastych i grzybowatych.', [144])], 2)
W(c, 'Która z cech nie dotyczy brodawek grzybowatych?', [
    ('kształt przypominający grzyb', 'Od tego mają nazwę.', [130]),
    ('rdzeń z blaszki właściwej', 'Zawiera naczynia i nerwy.', [130]),
    ('rozsianie wśród brodawek nitkowatych', 'Są rozproszone po grzbiecie.', [128]),
    ('zupełny brak kubków smakowych', 'Grzybowate mają kubki smakowe.', [144])], 3, 2)

# ============================================================ okolone
c = 'okol'
KQ(c, 'Które zdanie o gruczołach von Ebnera jest prawdziwe?', [
    ('Są surowicze i uchodzą do rowka wokół brodawki okolonej.', P, 'Ich przewody kończą się w głębokim rowku.', [135]),
    ('Są śluzowe i uchodzą na szczycie brodawki okolonej.', F, 'Są surowicze i uchodzą do rowka.', [135]),
    ('Uchodzą do rowka wokół brodawek nitkowatych.', F, 'Rowek i gruczoły należą do brodawek okolonych.', [135]),
    ('Dzięki ich wydzielinie płyn stale opływa kubki.', P, 'Surowicza wydzielina stale płucze rowek.', [136])],
   ('AD', 'ALL'), 2)
O(c, 'Rola wydzieliny gruczołów przy brodawkach okolonych.', [
    ('Spłukiwanie resztek pozwala odbierać nowe bodźce smakowe.', P, 'Kubki mogą reagować na kolejne porcje.', [138]),
    ('Wydzielina zawiera lipazę.', P, 'Lipazę mają te i inne drobne gruczoły ślinowe.', [139]),
    ('Lipaza zapobiega tłustemu, hydrofobowemu nalotowi na brodawkach.', P, 'Nalot utrudniałby czucie smaku.', [140]),
    ('Lipazę zawierają wyłącznie gruczoły von Ebnera.', F, 'Zawierają ją też inne drobne gruczoły ślinowe.', [139])], 2)
W(c, 'Która cecha brodawek okolonych jest fałszywa?', [
    ('są największymi brodawkami języka', 'Mają największe rozmiary.', [133]),
    ('leżą w linii przed bruzdą graniczną', 'Ustawione są przed bruzdą.', [134]),
    ('na ich bokach jest wiele kubków', 'Boki są usiane kubkami.', [137]),
    ('są najliczniejszym typem brodawek', 'Najliczniejsze są nitkowate, okolonych jest 8–12.', [134, 125])], 3, 1)
L(c, 'Ile brodawek okolonych ma zwykle język?', ['2–4', '8–12', '50–100', 'około 250'], 1,
  ['To za mało, brodawek jest więcej.', 'Zwykle jest ich 8–12.', 'To liczba komórek w kubku.', 'To kubki na jednej brodawce okolonej.'], [134], 1)

# ============================================================ gdzie kubki
c = 'gdzk'
L(c, 'Ile kubków smakowych jest na bocznej powierzchni jednej brodawki okolonej?', ['około 25', 'około 100', 'około 250', 'około 500'], 2,
  ['Za mało o rząd wielkości.', 'To górna liczba komórek w jednym kubku.', 'Tekst podaje ok. 250.', 'To dwa razy za dużo.'], [143], 2)
KQ(c, 'Gdzie leżą kubki smakowe? Wskaż zdanie prawdziwe.', [
    ('Są na brodawkach grzybowatych i liściastych.', P, 'Na obu typach jest ich sporo.', [144]),
    ('Są też poza brodawkami, na grzbiecie i bokach języka.', P, 'Tam również obmywa je wydzielina gruczołów.', [145, 146]),
    ('Na brodawkach nitkowatych jest ich najwięcej.', F, 'Nitkowate kubków nie mają.', [144]),
    ('Na grzybowatych jest ich najwięcej.', F, 'Najwięcej jest ich na okolonych.', [118])],
   ('AB', 'NONE'), 1)
O(c, 'Kubki smakowe na brodawkach.', [
    ('Brodawki okolone mają ich najwięcej.', P, 'Ok. 250 na boku każdej.', [118, 143]),
    ('Kubki są również na brodawkach liściastych.', P, 'Na grzybowatych i liściastych jest ich sporo.', [144]),
    ('Brodawki nitkowate także mają kubki na bokach.', F, 'Nitkowate jako jedyne ich nie mają.', [338]),
    ('Kubki poza brodawkami są stale płukane śliną z małych gruczołów.', P, 'Płyn z gruczołów stale je obmywa.', [146])], 2)
W(c, 'Który typ struktury NIE ma kubków smakowych?', [
    ('brodawki nitkowate', 'Są zrogowaciałe i bez kubków.', [144]),
    ('brodawki grzybowate', 'Mają kubki smakowe.', [118]),
    ('brodawki liściaste', 'Także niosą kubki.', [118]),
    ('brodawki okolone', 'Mają ich najwięcej.', [118, 143])], 0, 1)

# ============================================================ kubek i por
c = 'kubek'
KQ(c, 'Które zdanie o kubku smakowym jest prawdziwe?', [
    ('Owalna struktura w nabłonku wielowarstwowym płaskim języka.', P, 'Tak opisuje go tekst.', [141]),
    ('Owalna struktura leżąca w całości w blaszce właściwej.', F, 'Kubek leży w nabłonku, nie pod nim.', [141]),
    ('Jego szczyt spoczywa na błonie podstawnej.', F, 'Na błonie podstawnej leży podstawa.', [152]),
    ('Mikrokosmki komórek zmysłowych sterczą w stronę poru.', P, 'Szczyty komórek zwrócone są ku porowi.', [154])],
   ('AD', 'CD'), 2)
S(c, 'Ułóż drogę cząsteczki z jedzenia aż do receptora.', [
    'cząsteczka z pokarmu rozpuszcza się w ślinie',
    'wchodzi w obręb poru smakowego',
    'styka się z mikrokosmkami komórki zmysłowej',
    'wiąże się z receptorem na powierzchni komórki'],
  ['Cząsteczka musi być rozpuszczona.', 'Por to otwór na szczycie kubka.', 'Mikrokosmki sięgają do poru.', 'Receptory są na komórkach zmysłowych.'],
  [155, 156, 157], 2)
O(c, 'Bieguny kubka smakowego.', [
    ('Podstawa kubka leży na błonie podstawnej.', P, 'Tak kubek opiera się od dołu.', [152]),
    ('Por smakowy znajduje się u podstawy kubka.', F, 'Por jest na szczycie, przy powierzchni.', [154]),
    ('Receptory smaku leżą na komórkach podporowych.', F, 'Leżą na komórkach zmysłowych.', [157]),
    ('Mikrokosmki należą do komórek podporowych.', F, 'Należą do komórek zmysłowych.', [154])], 2)

# ============================================================ komórki kubka
c = 'kom'
L(c, 'Ile komórek liczy jeden kubek smakowy?', ['5–10', '50–100', '200–300', '500–600'], 1,
  ['Za mało.', 'Kubek ma 50–100 komórek.', 'Bliżej liczby kubków na brodawce okolonej.', 'Zdecydowanie za dużo.'], [147], 1)
KQ(c, 'Które zdanie o komórkach kubka jest prawdziwe?', [
    ('Komórki zmysłowe stanowią ok. jedną czwartą komórek kubka.', F, 'Stanowią ok. połowę.', [148]),
    ('Komórki zmysłowe żyją od 7 do 10 tygodni.', F, 'Żyją od 7 do 10 dni.', [149]),
    ('Komórki macierzyste dzielą się szybko i dają tylko zmysłowe.', F, 'Dzielą się wolno i dają każdy typ.', [151]),
    ('Większość komórek kubka stanowią komórki zmysłowe.', F, 'To ok. połowa, nie większość.', [148])],
   ('AB', 'NONE'), 3)
O(c, 'Nerwy, podpora i macierzyste w kubku.', [
    ('Aksony czuciowe wchodzą do kubka przez por smakowy.', F, 'Wchodzą od dołu, przez błonę podstawną.', [153]),
    ('Aksony tworzą synapsy głównie z komórkami podporowymi.', F, 'Synapsy powstają z komórkami zmysłowymi.', [153]),
    ('Komórki macierzyste leżą na szczycie kubka, przy porze.', F, 'Leżą przy podstawie kubka.', [151]),
    ('Kubek nie zawiera komórek niedojrzałych.', F, 'Zawiera też komórki różnicujące się.', [150])], 3)
W(c, 'Która cecha nie należy do komórek podstawnych kubka?', [
    ('dzielą się wolno', 'Macierzyste dzielą się powoli.', [151]),
    ('mogą dać każdy typ komórki kubka', 'Mają zdolność różnicowania w każdy typ.', [151]),
    ('leżą przy podstawie kubka', 'Stąd nazwa podstawne.', [151]),
    ('mają mikrokosmki w porze smakowym', 'Mikrokosmki należą do komórek zmysłowych.', [154])], 3, 2)

# ============================================================ smaki
c = 'smak'
R(c, 'Jak kubek rozpoznaje dany smak?', ('przez kanały jonowe', 'przez receptory sprzężone z białkiem G'), [
    ('słony', 0, 'Jony sodu płyną przez kanały.', [164]),
    ('kwaśny', 0, 'Jony wodorowe płyną przez kanały.', [160, 164]),
    ('słodki', 1, 'Receptor z białkiem G.', [165]),
    ('gorzki', 1, 'Receptor z białkiem G.', [165]),
    ('umami', 1, 'Aminokwasy działają na receptory z białkiem G.', [165])], 1)
KQ(c, 'Które zdanie o smaku jest prawdziwe?', [
    ('Kwaśny smak wywołują jony wodorowe z kwasów.', P, 'Kwaśny to działanie jonów H+.', [160]),
    ('Umami działa przez przepływ jonów przez kanały.', F, 'Umami działa przez receptor z białkiem G.', [165]),
    ('Związanie substancji z receptorem hiperpolaryzuje komórkę zmysłową.', F, 'Prowadzi do depolaryzacji.', [166]),
    ('Słony smak działa przez receptory sprzężone z białkiem G.', F, 'Słony płynie przez kanały jonowe.', [164])],
   ('AB', 'NONE'), 2)
S(c, 'Ułóż kolejne etapy odbierania smaku słodkiego.', [
    'substancja wiąże się z receptorem komórki zmysłowej',
    'komórka zmysłowa ulega depolaryzacji',
    'pobudzone zostają włókna nerwowe czuciowe',
    'mózg przetwarza otrzymaną informację'],
  ['Zaczyna się od wiązania.', 'Depolaryzacja jest skutkiem wiązania.', 'Włókna dostają sygnał od komórki.', 'Na końcu informacja trafia do mózgu.'],
  [166, 167], 1)

# ============================================================ zakażenia
c = 'zak'
KQ(c, 'Które zdanie o zakażeniu Herpes simplex 1 jest prawdziwe?', [
    ('Zmiana na skórze to nadżerka, a w ustach wykwit opryszczki.', F, 'Na odwrót: nadżerka w ustach, wykwit na skórze.', [78]),
    ('Wirus zabija zakażone komórki nabłonka.', P, 'Śmierć komórek daje pęcherzyki i owrzodzenia.', [76]),
    ('Zmiany pojawiają się przy osłabionej odporności.', P, 'Stres, gorączka, choroba lub uraz skóry.', [80]),
    ('Wirus utrzymuje się w gruczołach ślinowych.', F, 'Czeka w miejscowych nerwach.', [81])],
   ('AB', 'BC'), 2)
O(c, 'Leukoplakia i pleśniawki.', [
    ('Białe naloty po bokach języka może powodować wirus Epsteina-Barr.', P, 'Tak opisuje to ramka kliniczna.', [213]),
    ('Pleśniawki wywołuje Candida albicans.', P, 'To drożdżak.', [215]),
    ('Pleśniawki to białe plamki na grzbiecie języka.', P, 'Przypominają ścięte mleko.', [214]),
    ('Pleśniawki zwykle występują u zdrowych dorosłych.', F, 'Zwykle u noworodków lub przy niedoborach odporności.', [216])], 1)
W(c, 'Co NIE pasuje do opryszczki wywołanej przez HSV-1?', [
    ('pęcherzyki surowicze', 'To typowa postać zmian.', [77]),
    ('owrzodzenia śluzówki jamy ustnej', 'Tak bywa w ustach.', [77]),
    ('zakażenie drożdżakiem', 'HSV to wirus, drożdżakiem jest Candida.', [215, 76]),
    ('uaktywnienie przy gorączce', 'Gorączka osłabia obronę.', [80])], 2, 1)
R(c, 'Przypisz cechę do zakażenia.', ('pleśniawki (Candida)', 'opryszczka (HSV-1)'), [
    ('grzyb, drożdżak', 0, 'Candida to drożdżak.', [215]),
    ('zabija komórki nabłonka', 1, 'Wirus niszczy zakażone komórki.', [76]),
    ('białe plamki na grzbiecie języka', 0, 'Jak ścięte mleko.', [214]),
    ('pęcherzyki skupione, często bolesne', 1, 'Tak wyglądają zmiany HSV.', [77, 79]),
    ('częściej u osób ze słabą odpornością', 2, 'Obie dotykają przy osłabionej odporności.', [216, 80])], 2)

# ============================================================ korzeń języka
c = 'migd'
KQ(c, 'Gdzie leżą duże migdałki językowe?', [
    ('W rowkach wokół brodawek okolonych.', F, 'Rowki mają kubki i ujścia gruczołów.', [137, 135]),
    ('Na przednich dwóch trzecich, między brodawkami.', F, 'Tam są brodawki, migdałki są z tyłu.', [112, 113]),
    ('Po bokach języka, przed bruzdą graniczną.', F, 'Tam leżą brodawki liściaste.', [131]),
    ('Na gładkiej dolnej powierzchni języka.', F, 'Spód jest gładki, migdałki są na korzeniu.', [111, 113])],
   ('AB', 'NONE'), 1)
O(c, 'Bruzda graniczna i angina.', [
    ('Bruzda graniczna ma kształt litery V.', P, 'Oddziela brodawki od migdałków.', [114]),
    ('Bruzda graniczna oddziela grzbiet od spodu języka.', F, 'Oddziela część brodawkową od migdałków.', [114]),
    ('Zapalenie migdałków często powoduje Streptococcus pyogenes.', P, 'Jest to paciorkowiec.', [212]),
    ('Zapalenie gardła często powoduje Candida albicans.', F, 'Częstym sprawcą jest Streptococcus pyogenes.', [212])], 2)
W(c, 'Które zdanie o korzeniu języka i gardle jest fałszywe?', [
    ('korzeń to tylna jedna trzecia języka', 'Tak podaje tekst.', [113]),
    ('gardło wyściela śluzówka wyściełająca', 'Gardło należy do tej odmiany.', [85]),
    ('układ odpornościowy ust zapobiega wszystkim zakażeniom', 'Nie chroni przed wszystkimi.', [211]),
    ('brodawki zajmują przednie dwie trzecie grzbietu', 'Tak, z przodu od bruzdy.', [112])], 2, 1)

# ============================================================ szkliwo: skład i fluor
c = 'szkl'
L(c, 'Jaki procent masy szkliwa stanowi hydroksyapatyt wapnia?', ['70%', '80%', '85%', '96%'], 3,
  ['Tyle jest w zębinie.', 'Zbyt mało.', 'Nadal za mało.', 'Szkliwo to w 96% hydroksyapatyt.'], [218], 1)
KQ(c, 'Które zdanie o szkliwie jest prawdziwe?', [
    ('Ma 2–3% związków organicznych, a wśród nich dużo kolagenu.', F, 'Kolagenu nie ma w ogóle.', [219, 220]),
    ('Zawiera fibroblasty, które stale dokładają nowe szkliwo.', F, 'Szkliwo jest bezkomórkowe.', [175]),
    ('Ma 96% hydroksyapatytu i ani jednego włókna kolagenowego.', P, 'Tak opisuje je tekst.', [218, 220]),
    ('Fluorki wbudowane w kryształy osłabiają odporność na kwasy.', F, 'Zwiększają odporność na kwasy.', [221, 222])],
   ('AB', 'CD'), 1)
O(c, 'Fluor i kwasy a szkliwo.', [
    ('Kryształy hydroksyapatytu mogą wbudować fluorki.', P, 'Mogą je wbudować lub zaadsorbować.', [221]),
    ('Szkliwo z fluoroapatytem łatwiej rozpuszcza się w kwasach drobnoustrojów.', F, 'Jest na nie bardziej odporne.', [222]),
    ('Szkliwo ma 96% hydroksyapatytu i 2–3% składników organicznych.', P, 'To jego skład.', [218, 219]),
    ('Białek w szkliwie jest bardzo mało.', P, 'Bardzo mało białek, bez kolagenu.', [220])], 2)
W(c, 'Która cecha NIE opisuje dojrzałego szkliwa?', [
    ('bezkomórkowe', 'Nie ma w nim komórek.', [175]),
    ('2–3% składników organicznych', 'To jego skład.', [219]),
    ('bogate w kolagen typu I', 'Kolagen typu I ma zębina.', [220, 196]),
    ('96% hydroksyapatytu', 'Tyle minerału zawiera.', [218])], 2, 1)

# ============================================================ pryzmaty
c = 'slup'
KQ(c, 'Które zdanie o pryzmatach szkliwa jest prawdziwe?', [
    ('Każdy pryzmat otacza cieńsza warstwa szkliwa bez pryzmatów.', P, 'To szkliwo bezpostaciowe.', [226]),
    ('Pryzmat biegnie przez całą grubość szkliwa.', P, 'Ciągnie się przez całą warstwę.', [227]),
    ('Macierz pryzmatów wydzielają odontoblasty.', F, 'Wydzielają ją ameloblasty.', [230]),
    ('Pryzmaty są ułożone przypadkowo, w różnych kierunkach.', F, 'Leżą równolegle.', [229])],
   ('AB', 'CD'), 2)
O(c, 'Układ i budowa pryzmatów.', [
    ('Pryzmaty są wzajemnie zazębionymi kolumnami.', P, 'Tak opisuje je tekst.', [224]),
    ('Równoległy układ daje twardość i odporność na nacisk przy żuciu.', P, 'Ma to zasadnicze znaczenie.', [229]),
    ('Pryzmat sięga tylko do połowy grubości szkliwa.', F, 'Biegnie przez całą grubość.', [227]),
    ('Pryzmaty otacza szkliwo bez budowy pryzmatycznej.', P, 'Cienka otoczka bezpostaciowa.', [226])], 2)
W(c, 'Która cecha NIE opisuje pryzmatów?', [
    ('zazębiające się kolumny', 'Tak są ułożone.', [224]),
    ('otoczka szkliwa bezpostaciowego', 'Cienka warstwa wokół.', [226]),
    ('przebieg przez całą grubość szkliwa', 'Każdy biegnie przez całość.', [227]),
    ('wydzielanie przez odontoblasty', 'Pryzmaty robią ameloblasty.', [230])], 3, 1)

# ============================================================ ameloblasty
c = 'amel'
KQ(c, 'Które zdanie o ameloblastach jest prawdziwe?', [
    ('Wydzielają macierz zębiny w zawiązku zęba.', F, 'Wydzielają macierz szkliwa.', [230]),
    ('Są spłaszczonymi komórkami pochodzącymi z grzebienia nerwowego.', F, 'Są wysokie, z ektodermy.', [231, 237]),
    ('Ich wypustka Tomesa nie ma żadnych ziarnistości.', F, 'Ma liczne ziarnistości z białkami.', [233]),
    ('Amelogenina hamuje wzrost kryształów hydroksyapatytu.', F, 'Amelogenina kieruje ich wzrostem.', [235])],
   ('AB', 'NONE'), 2)
O(c, 'Amelogenina i wypustka Tomesa.', [
    ('Wypustka ameloblastu ma ziarnistości z białkami macierzy szkliwa.', P, 'To wypustka Tomesa.', [233]),
    ('Amelogenina kieruje wzrostem kryształów hydroksyapatytu.', P, 'Wydłuża pryzmaty.', [235]),
    ('Amelogenina to podstawowe białko strukturalne tworzącego się szkliwa.', P, 'Małe białko, ok. 20 kD.', [236]),
    ('Ameloblasty są wysokie i spolaryzowane.', P, 'Tak są opisane.', [231])], 1)
W(c, 'Która cecha NIE pasuje do ameloblastów?', [
    ('są spolaryzowane i wysokie', 'Tak są zbudowane.', [231]),
    ('należą do nabłonka narządu szkliwotwórczego', 'To wyspecjalizowany nabłonek.', [231]),
    ('pozostają w zębie przez całe życie', 'Giną przy wyrzynaniu zęba.', [271]),
    ('wydzielają macierz pryzmatów', 'To ich zadanie.', [230])], 2, 1)

# ============================================================ zawiązki i wyrzynanie
c = 'dzw'
L(c, 'Ile zawiązków zębów powstaje w rozwijającej się jamie ustnej?', ['20', '32', '40', '52'], 3,
  ['To tylko zawiązki zębów mlecznych.', 'To zawiązki zębów stałych.', 'Nie, powstaje ich więcej.', 'Razem 20 mlecznych i 32 stałych.'], [240], 1)
KQ(c, 'Które zdanie o zębach mlecznych i stałych jest prawdziwe?', [
    ('Wszystkie 32 zęby stałe zastępują zęby mleczne.', F, 'Tylko 20 stałych ma mlecznych poprzedników.', [171, 172]),
    ('12 stałych zębów trzonowych nie ma mlecznych poprzedników.', P, 'Trzonowce wyrastają bez poprzedników.', [172]),
    ('Zęby mleczne zaczynają się wyrzynać ok. 6. roku życia.', F, 'Ok. 6. miesiąca życia.', [241]),
    ('Zawiązki stałych zatrzymują się w stadium dzwonu do ok. 6. miesiąca.', F, 'Do ok. 6. roku życia.', [242, 243])],
   ('AB', 'CD'), 3)
O(c, 'Kalendarz i zatrzymanie rozwoju.', [
    ('Zęby mleczne kończą rozwój i wyrzynają się od ok. 6. miesiąca.', P, 'Tak zaczyna się wyrzynanie mlecznych.', [241]),
    ('Rozwój zawiązków zębów stałych zatrzymuje się w stadium dzwonu.', P, 'Czekają jako narząd w kształcie dzwonu.', [242]),
    ('Zęby stałe zaczynają się wyrzynać ok. 6. miesiąca życia.', F, 'Ok. 6. roku życia.', [243]),
    ('Zębów mlecznych jest 32.', F, 'Mlecznych jest 20, stałych 32.', [240, 171])], 2)

# ============================================================ zębina i szkliwo rosną
c = 'warstw'
KQ(c, 'Które zdanie o zawiązku zęba jest prawdziwe?', [
    ('Szczyty ameloblastów zwrócone są ku odontoblastom robiącym prezębinę.', P, 'Obie warstwy patrzą na siebie.', [232]),
    ('Szczyty ameloblastów zwrócone są ku zewnętrznemu nabłonkowi.', F, 'Szczyty kierują się ku odontoblastom.', [232]),
    ('Wydzielona macierz szkliwa mineralizuje się bardzo powoli.', F, 'Mineralizuje się bardzo szybko.', [234]),
    ('Macierz szkliwa wydzielają odontoblasty.', F, 'Wydzielają ją ameloblasty.', [230])],
   ('AB', 'NONE'), 2)
O(c, 'Macierz i mineralizacja w zawiązku.', [
    ('Macierz szkliwa mineralizuje się bardzo szybko.', P, 'Twardnieje zaraz po wydzieleniu.', [234]),
    ('Prezębina mineralizuje się przy udziale pęcherzyków macierzy.', P, 'Podobnie jak osteoid w kości.', [200]),
    ('Ameloblasty kierują szczyty ku odontoblastom.', P, 'Stoją naprzeciw siebie.', [232]),
    ('Ameloblasty wydzielają macierz prezębiny.', F, 'Prezębinę robią odontoblasty.', [230, 197])], 2)
W(c, 'Co NIE pasuje do ameloblastu w zawiązku?', [
    ('szczyt zwrócony ku odontoblastom', 'Tam patrzy wydzielająca strona.', [232]),
    ('szybka mineralizacja wydzielonej macierzy', 'Macierz szkliwa szybko twardnieje.', [234]),
    ('wytwarzanie macierzy pryzmatów', 'To jego praca.', [230]),
    ('dokładanie prezębiny po wyrznięciu', 'To robią odontoblasty.', [206, 230])], 3, 2)

# ============================================================ pochodzenie
c = 'poch'
R(c, 'Z którego źródła pochodzą te komórki?', ('ektoderma jamy ustnej', 'grzebień nerwowy'), [
    ('ameloblasty', 0, 'Z ektodermalnej wyściółki jamy ustnej.', [237]),
    ('odontoblasty', 1, 'Z komórek czaszkowego grzebienia nerwowego.', [238, 199]),
    ('nabłonek narządu szkliwotwórczego z komórkami szkliwa', 0, 'Nabłonek jest ektodermalny.', [231, 237]),
    ('komórki wytwarzające prezębinę', 1, 'To odontoblasty z grzebienia nerwowego.', [238, 197])], 2)
KQ(c, 'Które zdanie o pochodzeniu tkanek zęba jest prawdziwe?', [
    ('Większość tkanek miazgi pochodzi z mezodermy.', P, 'Mezoderma daje większość miazgi.', [239]),
    ('Odontoblasty pochodzą z grzebienia nerwowego.', P, 'Migrują w to miejsce.', [238]),
    ('Ameloblasty pochodzą z grzebienia nerwowego.', F, 'Są z ektodermy.', [237]),
    ('Większość tkanek miazgi pochodzi z ektodermy.', F, 'Pochodzi z mezodermy.', [239])],
   ('AB', 'CD'), 2)
O(c, 'Kto przetrwa w gotowym zębie.', [
    ('Odontoblasty zostają w miazdze przez całe życie.', P, 'Nie zanikają po ukształtowaniu zęba.', [293]),
    ('Ameloblasty są nabłonkiem z ektodermy zarodka.', P, 'Powstają z wyściółki jamy ustnej.', [237]),
    ('Odontoblasty dorosłego nadal wytwarzają prezębinę.', P, 'Komora zęba powoli się zmniejsza.', [206]),
    ('Miazga w większości pochodzi z grzebienia nerwowego.', F, 'W większości z mezodermy.', [239])], 3)
W(c, 'Które zdanie o pochodzeniu komórek zęba jest fałszywe?', [
    ('ameloblasty powstają z ektodermy', 'Tak, z wyściółki jamy ustnej.', [237]),
    ('odontoblasty powstają z grzebienia nerwowego', 'Z jego czaszkowej części.', [199, 238]),
    ('większość miazgi pochodzi z mezodermy', 'Tak podaje tekst.', [239]),
    ('odontoblasty powstają z ektodermy jamy ustnej', 'Powstają z grzebienia nerwowego.', [238, 237])], 3, 2)

# ============================================================ dziąsło i szczelina
c = 'szcz'
KQ(c, 'Które zdanie o nabłonku łączącym jest prawdziwe?', [
    ('To wyspecjalizowana część nabłonka szczeliny dziąsłowej.', P, 'Tak nazywa się ten odcinek.', [318]),
    ('Łączy się ze szkliwem przez warstwę cementu i włókna Sharpeya.', F, 'Przez zredukowany nabłonek szkliwa lub oszkliwie.', [319]),
    ('Przytwierdza się licznymi desmosomami do cementocytów.', F, 'Hemidesmosomami do błony podstawnej.', [320]),
    ('Jest to nabłonek jednowarstwowy walcowaty.', F, 'Nabłonek dziąsła jest wielowarstwowy płaski.', [315])],
   ('AB', 'NONE'), 2)
O(c, 'Rogowacenie dziąsła.', [
    ('Nabłonek dziąsła silnie trzyma się okostnej kości obu szczęk.', P, 'Przytwierdzenie do okostnej jest silne.', [315]),
    ('Dziąsło rogowacieje od strony jamy ustnej.', P, 'Od tej strony ulega rogowaceniu.', [316]),
    ('Dziąsło rogowacieje od strony szczeliny dziąsłowej.', F, 'Od strony szczeliny nie rogowacieje.', [316]),
    ('Głębokość szczeliny jest wskaźnikiem chorób przyzębia.', P, 'Mierzy się ją przy badaniu.', [247])], 2)
KQ(c, 'Które zdanie o chorobach przyzębia jest prawdziwe?', [
    ('Zapalenie przyzębia sięga głębiej niż zapalenie dziąseł.', P, 'Obejmuje też tkanki pod dziąsłem.', [244]),
    ('Oba wywołują zwykle zakażenia bakteryjne przy złej higienie.', P, 'Tak opisuje je ramka kliniczna.', [245]),
    ('Przewlekłe zapalenie przyzębia wzmacnia więzadła ozębnej.', F, 'Osłabia je i może rozchwiać zęby.', [246]),
    ('Zapalenie dziąseł zawsze niszczy kość zębodołu.', F, 'Głębiej sięga zapalenie przyzębia, nie dziąseł.', [244])],
   ('AB', 'CD'), 2)

# ============================================================ cement i przyzębie
c = 'cem'
W(c, 'Które z czterech NIE należy do przyzębia?', [
    ('cement', 'Pokrywa korzeń i należy do przyzębia.', [296]),
    ('więzadło ozębnej', 'Mocuje ząb w zębodole.', [296]),
    ('szkliwo', 'Szkliwo to tkanka korony, nie przyzębia.', [296, 175]),
    ('kość wyrostka zębodołowego', 'To część przyzębia.', [296])], 2, 1)
KQ(c, 'Które zdanie o cemencie jest prawdziwe?', [
    ('Pokrywa zębinę korony zęba.', F, 'Pokrywa zębinę korzenia.', [297]),
    ('Przypomina kość, ale ma liczne naczynia.', F, 'Naczyń nie ma.', [298]),
    ('Jest najgrubszy przy wierzchołku korzenia.', P, 'Tam ma największą grubość.', [299]),
    ('Jest mniej stabilny niż kość.', F, 'Jest stabilniejszy od kości.', [301])],
   ('CD', 'ALL'), 1)
O(c, 'Cementocyty i przebudowa.', [
    ('Cementocyty leżą w jamkach, a ich wypustki idą kanalikami.', P, 'Jak komórki kości.', [300]),
    ('Cement nie reaguje na naprężenia i nie jest przebudowywany.', F, 'Cementocyty reagują i powoli przebudowują.', [301, 302]),
    ('Szkliwo i cement łączą się przy wierzchołku korzenia.', F, 'Łączą się przy szyjce.', [177]),
    ('Cement jest mniej stabilny niż kość.', F, 'Jest od niej stabilniejszy.', [301])], 2)
L(c, 'Gdzie cement jest najgrubszy?', ['przy szyjce', 'przy wierzchołku korzenia', 'na koronie', 'przy szczelinie dziąsłowej'], 1,
  ['Tu cement jest cieńszy.', 'Przy wierzchołku korzenia jest najgrubszy.', 'Koronę pokrywa szkliwo.', 'Tam styka się z dziąsłem, nie jest najgrubszy.'], [299, 176], 1)

# ============================================================ więzadło i kość zębodołu
c = 'ozeb'
KQ(c, 'Które zdanie o więzadle ozębnej jest prawdziwe?', [
    ('Jest bogate w komórki, naczynia i nerwy, inaczej niż typowe więzadło.', P, 'Dzięki temu odżywia i czuje.', [305]),
    ('Włókna Sharpeya łączą szkliwo z kością zębodołu.', F, 'Łączą cement z kością.', [304]),
    ('Uniemożliwia jakikolwiek ruch zęba w zębodole.', F, 'Pozwala na niewielki ruch.', [307]),
    ('Jest ubogie w naczynia jak typowe ścięgna.', F, 'Jest bogato unaczynione.', [305])],
   ('AB', 'CD'), 1)
O(c, 'Funkcje więzadła ozębnej.', [
    ('Mocuje ząb, odżywia go i pełni funkcje czuciowe.', P, 'Ma trzy role.', [306]),
    ('Chroni wyrostki zębodołowe przed powtarzanym naciskiem żucia.', P, 'Amortyzuje nacisk.', [308]),
    ('Składa się z włóknistej tkanki łącznej z pęczkami kolagenu.', P, 'Włókna Sharpeya to kolagen.', [303]),
    ('Jego pęczki wnikają w kość i łączą ją z cementem.', P, 'Tak mocują ząb.', [314])], 1)
R(c, 'Przypisz cechę do struktury.', ('więzadło ozębnej', 'kość wyrostka zębodołowego'), [
    ('włókna Sharpeya', 0, 'Pęczki kolagenu więzadła.', [303]),
    ('osteoblasty i osteocyty', 1, 'Stale przebudowują macierz kostną.', [312]),
    ('brak budowy typowej dojrzałej kości blaszkowatej', 1, 'Nie jest typowo blaszkowata.', [311]),
    ('działa jak okostna dla kości', 0, 'Więzadło otacza kość i pełni tę rolę.', [313]),
    ('pozwala zębowi nieznacznie się poruszać', 0, 'Daje niewielki luz.', [307])], 2)

# ============================================================ miazga
c = 'miaz'
KQ(c, 'Które zdanie o miazdze jest prawdziwe?', [
    ('To głównie mezenchymalna tkanka łączna luźna.', P, 'Tak opisuje ją tekst.', [180]),
    ('Ma mało istoty podstawowej i grube włókna kolagenowe.', F, 'Istoty podstawowej dużo, kolagen cienki.', [181]),
    ('Nie zawiera komórek macierzystych.', F, 'Ma mezenchymalne komórki macierzyste.', [181]),
    ('To przede wszystkim tkanka kostna gąbczasta.', F, 'To tkanka łączna luźna.', [180])],
   ('AB', 'NONE'), 1)
S(c, 'Ułóż drogę naczyń z zewnątrz do komory zęba.', [
    'otwór wierzchołkowy na końcu korzenia',
    'kanał korzenia',
    'komora zęba z miazgą'],
  ['Naczynia wchodzą przez otwór.', 'Biegną kanałem w korzeniu.', 'Kończą w komorze z miazgą.'], [182, 183], 1)
O(c, 'Otwór wierzchołkowy i komórki miazgi.', [
    ('Przez otwór wierzchołkowy przechodzą tylko naczynia krwionośne.', F, 'Także limfatyczne i włókna nerwowe.', [183]),
    ('Komora zęba w każdym korzeniu rozszerza się w kanał.', F, 'Zwęża się w kanał.', [182]),
    ('Miazga ma grube włókna kolagenowe i mało istoty podstawowej.', F, 'Włókna są cienkie, istoty dużo.', [181]),
    ('Miazga nie zawiera komórek macierzystych.', F, 'Ma mezenchymalne komórki macierzyste.', [181])], 2)

# ============================================================ odontoblasty
c = 'odon'
KQ(c, 'Które zdanie o odontoblastach jest prawdziwe?', [
    ('Wysokie, spolaryzowane komórki wyściełające komorę zęba.', P, 'Tak są opisane.', [198]),
    ('Giną po wyrznięciu zęba, jak ameloblasty.', F, 'Trwają przez całe życie.', [293]),
    ('U dorosłego nie wytwarzają już prezębiny.', F, 'Wytwarzają ją nadal.', [206]),
    ('Uszkodzenie zęba hamuje je, więc zębina się nie odbudowuje.', F, 'Uszkodzenie pobudza je do naprawy.', [207])],
   ('AB', 'CD'), 1)
O(c, 'Wytwarzanie prezębiny przez odontoblasty.', [
    ('Wytwarzają prezębinę przez całe życie i komora się zmniejsza.', P, 'Komora powoli maleje.', [206]),
    ('Uszkodzony ząb pobudza je do naprawy zębiny.', P, 'To reakcja naprawcza.', [207]),
    ('Są komórkami niskimi i niespolaryzowanymi.', F, 'Są wysokie i spolaryzowane.', [198]),
    ('Pochodzą z ektodermy wyściełającej usta zarodka.', F, 'Z grzebienia nerwowego.', [199])], 2)
W(c, 'Która cecha NIE pasuje do odontoblastów?', [
    ('wyściełanie komory zęba', 'Leżą na obwodzie komory.', [198]),
    ('dokładanie prezębiny u dorosłego', 'Robią to przez całe życie.', [206]),
    ('zanikanie po ukształtowaniu zęba', 'Zostają w miazdze na całe życie.', [293]),
    ('pochodzenie z grzebienia nerwowego', 'Z jego czaszkowej części.', [199])], 2, 2)

# ============================================================ zębina
c = 'zebi'
L(c, 'Jaki procent zębiny stanowi hydroksyapatyt?', ['40%', '70%', '85%', '96%'], 1,
  ['Za mało.', 'Zębina to w 70% hydroksyapatyt.', 'Za dużo dla zębiny.', 'Tyle ma szkliwo.'], [195], 2)
KQ(c, 'Które zdanie o zębinie jest prawdziwe?', [
    ('Jest miększa od kości.', F, 'Jest twardsza od kości.', [194]),
    ('Macierz organiczna to kolagen typu I i proteoglikany.', P, 'Tak składa się część organiczna.', [196]),
    ('Macierz tworzą głównie ameloblasty.', F, 'Tworzą ją odontoblasty.', [197]),
    ('Prezębina mineralizuje się bez pęcherzyków macierzy.', F, 'Pęcherzyki biorą udział, jak w kości.', [200])],
   ('AB', 'CD'), 1)
O(c, 'Prezębina, zębina i ich skład.', [
    ('Prezębinę wydzielają ameloblasty.', F, 'Wydzielają ją odontoblasty.', [197]),
    ('Pęcherzyki macierzy nie biorą udziału w mineralizacji prezębiny.', F, 'Biorą udział, jak w kości.', [200]),
    ('Odontoblasty nie wydzielają proteoglikanów.', F, 'Wydzielają kolagen typu I i proteoglikany.', [196, 197]),
    ('Hydroksyapatyt stanowi 96% zębiny.', F, 'Stanowi 70%.', [195])], 3)
W(c, 'Która cecha NIE dotyczy zębiny?', [
    ('kolagen typu I', 'Jest w macierzy zębiny.', [196]),
    ('70% hydroksyapatytu', 'Tyle stanowi minerał.', [195]),
    ('brak włókien kolagenowych', 'To cecha szkliwa, nie zębiny.', [196, 220]),
    ('twardość większa niż kości', 'Zębina jest twardsza od kości.', [194])], 2, 2)

# ============================================================ wypustki
c = 'wyp'
KQ(c, 'Które zdanie o włóknach Tomesa jest prawdziwe?', [
    ('To szczytowe wypustki odontoblastów w kanalikach zębiny.', P, 'Biegną od komórek w twardą tkankę.', [201]),
    ('Kanaliki przechodzą tylko przez wewnętrzną połowę zębiny.', F, 'Przez całą grubość zębiny.', [202]),
    ('Wypustki skracają się, gdy zębina grubieje.', F, 'Wydłużają się razem z zębiną.', [203]),
    ('Wypustki nie mają żadnych odgałęzień.', F, 'Mają delikatne boczne gałązki.', [204])],
   ('AB', 'NONE'), 1)
O(c, 'Rozwój i zadania wypustek.', [
    ('Wypustki pomagają utrzymać macierz zębiny.', P, 'To ich ważna rola.', [205]),
    ('Wypustka wydłuża się, gdy zębina staje się grubsza.', P, 'Rośnie razem z tkanką.', [203]),
    ('Boczne gałązki wnikają w boczne rozgałęzienia kanalika.', P, 'Sięgają w drobne kanaliki.', [204]),
    ('Kanalik zębinowy sięga przez całą grubość zębiny.', P, 'Biegnie bez przerwy.', [202])], 1)
W(c, 'Co NIE należy do wyposażenia kanalika zębinowego?', [
    ('wypustka odontoblastu', 'Ona leży w kanaliku.', [201]),
    ('płyn wewnątrzkanalikowy', 'Na niego działają bodźce.', [210]),
    ('boczne odgałęzienia wypustki', 'Wnikają w boczne gałęzie.', [204]),
    ('ciało komórki odontoblastu', 'Ciało leży przy ścianie komory.', [198])], 3, 2)

# ============================================================ czucie
c = 'czuc'
KQ(c, 'Które zdanie o bólu zęba jest prawdziwe?', [
    ('Bodziec działa na płyn w kanalikach, który pobudza włókna.', P, 'To droga od bodźca do nerwu.', [210]),
    ('Włókna w kanalikach są grubo zmielinizowane.', F, 'Są niemielinowe.', [209]),
    ('Włókna sięgają w kanaliki, obchodząc wypustki odontoblastów.', F, 'Biegną wzdłuż wypustek.', [209]),
    ('Ból zęba odbierają wyłącznie receptory w szkliwie.', F, 'Szkliwo nie ma włókien, one są w kanalikach.', [209, 210])],
   ('AB', 'NONE'), 2)
O(c, 'Bodźce i włókna.', [
    ('Bodźce działające na płyn mogą pobudzać włókna nerwowe.', P, 'Płyn kanalikowy jest pośrednikiem.', [210]),
    ('Włókna z miazgi wnikają w kanaliki w pobliżu komory.', P, 'Wzdłuż wypustek odontoblastów.', [209]),
    ('Włókna nerwowe leżące w kanalikach są bezmielinowe.', P, 'Brak osłonki mielinowej.', [209]),
    ('Bodźce omijają płyn kanalikowy i działają wprost na szkliwo.', F, 'Działają na płyn w kanalikach.', [210])], 2)
S(c, 'Ułóż drogę bodźca od zimna do bólu.', [
    'bodziec działa na płyn w kanaliku zębinowym',
    'zmienia się stan płynu w kanaliku',
    'płyn pobudza niemielinowe włókno nerwowe',
    'odczuwamy ból w zębie'],
  ['Najpierw bodziec działa na płyn.', 'Płyn przekazuje zmianę.', 'Włókno się pobudza.', 'Na końcu czujemy ból.'], [210, 209], 2)

# ============================================================ śluzówka i podśluzówka
c = 'sluz'
R(c, 'Do której warstwy należy każda cecha?', ('blaszka właściwa', 'błona podśluzowa'), [
    ('tkanka łączna luźna', 0, 'Blaszka właściwa jest luźna.', [20]),
    ('gęstsze utkanie włókien', 1, 'Podśluzówka jest gęstsza.', [26]),
    ('splot nerwowy Meissnera', 1, 'Leży w podśluzówce.', [28]),
    ('naczynia krwionośne i limfatyczne', 2, 'Obie warstwy mają naczynia.', [20, 27]),
    ('większe naczynia', 1, 'Podśluzówka ma większe naczynia.', [27]),
    ('limfocyty i miocyty gładkie', 0, 'Są w blaszce właściwej.', [21])], 2)
KQ(c, 'Które zdanie o blaszce mięśniowej błony śluzowej jest prawdziwe?', [
    ('To cienka warstwa mięśni gładkich w błonie śluzowej.', P, 'Należy do śluzówki.', [23]),
    ('Oddziela śluzówkę od błony mięśniowej.', F, 'Oddziela śluzówkę od podśluzówki.', [24]),
    ('Umożliwia lokalne ruchy błony śluzowej.', P, 'To jej zadanie.', [25]),
    ('Zbudowana jest z mięśni poprzecznie prążkowanych.', F, 'To mięśnie gładkie.', [23])],
   ('AC', 'BD'), 2)
O(c, 'Splot Meissnera i zawartość warstw.', [
    ('W podśluzówce są gruczoły i dużo tkanki chłonnej.', P, 'Tak opisuje ją tekst.', [29, 30]),
    ('Splot Meissnera leży w blaszce właściwej.', F, 'Leży w podśluzówce.', [28]),
    ('Splot Meissnera leży między warstwami błony mięśniowej.', F, 'Tam leży splot Auerbacha.', [28, 35]),
    ('Blaszka właściwa nigdy nie zawiera gruczołów.', F, 'Śluzówka często je zawiera.', [22])], 2)

# ============================================================ sploty
c = 'splot'
KQ(c, 'Które zdanie o splocie Auerbacha jest prawdziwe?', [
    ('Leży między warstwami błony mięśniowej.', P, 'Jest splotem błony mięśniowej.', [35]),
    ('Leży w błonie podśluzowej.', F, 'W podśluzówce leży splot Meissnera.', [35, 28]),
    ('Tworzy go pojedynczy neuron czuciowy.', F, 'Skupiska wielu neuronów autonomicznych.', [36]),
    ('Sam stanowi cały jelitowy układ nerwowy.', F, 'Razem z Meissnerem.', [38])],
   ('AB', 'CD'), 1)
O(c, 'Włókna i skurcze w splotach.', [
    ('Do neuronów splotu dochodzą włókna przedzwojowe i zazwojowe.', P, 'Oba rodzaje włókien.', [37]),
    ('Sploty błony mięśniowej generują i koordynują skurcze mieszające.', P, 'Sterują przesuwaniem treści.', [39]),
    ('Sploty Auerbacha i Meissnera tworzą jelitowy układ nerwowy.', P, 'Razem stanowią ten układ.', [38]),
    ('Splot Auerbacha to skupiska wielu neuronów autonomicznych.', P, 'Tak opisuje go tekst.', [36])], 1)
R(c, 'Przypisz cechę do splotu.', ('splot Auerbacha', 'splot Meissnera'), [
    ('leży w błonie mięśniowej', 0, 'Między warstwami mięśni.', [35]),
    ('leży w błonie podśluzowej', 1, 'Jest splotem podśluzowym.', [28]),
    ('należy do jelitowego układu nerwowego', 2, 'Oba tworzą ten układ.', [38]),
    ('generuje i koordynuje skurcze przesuwające treść', 0, 'To rola splotów błony mięśniowej.', [39])], 2)
W(c, 'Która cecha nie dotyczy splotu Auerbacha?', [
    ('skupiska neuronów autonomicznych', 'Tak jest zbudowany.', [36]),
    ('położenie w błonie mięśniowej', 'Między warstwami mięśni.', [35]),
    ('połączenia z włóknami przed- i zazwojowymi', 'Łączą się z nim oba rodzaje.', [37]),
    ('położenie w podśluzówce z dużymi naczyniami', 'Tam leży splot Meissnera.', [28])], 3, 2)

# ============================================================ surowicza, krezka
c = 'suro'
KQ(c, 'Które zdanie o błonie surowiczej jest prawdziwe?', [
    ('Pokrywa ją jednowarstwowy płaski nabłonek pochodzenia mezodermalnego.', P, 'To mezotelium.', [44]),
    ('Pokrywa ją wielowarstwowy płaski nabłonek pochodzenia ektodermalnego.', F, 'Jednowarstwowy płaski, z mezodermy.', [44]),
    ('Jest tkanką łączną zbitą, bez naczyń i tłuszczu.', F, 'Jest luźna, z naczyniami i tłuszczem.', [43]),
    ('Jest najbardziej wewnętrzną warstwą przewodu w brzuchu.', F, 'Jest warstwą najbardziej zewnętrzną.', [45])],
   ('AB', 'CD'), 2)
O(c, 'Krezka i otrzewna.', [
    ('Krezka to fałd tkanki tłuszczowej pokryty nabłonkiem surowiczym z obu stron.', P, 'Tak jest zbudowana.', [47]),
    ('Krezka zawiesza jelita i mocuje do tylnej ściany brzucha.', P, 'To jej zadanie.', [48]),
    ('Krezka przechodzi w otrzewną ścienną.', P, 'To surowicza ścian jamy brzusznej.', [49]),
    ('Surowicza jelit przechodzi w sposób ciągły w części krezki.', P, 'Dotyczy jelita cienkiego i grubego.', [46])], 1)
R(c, 'Surowicza czy przydanka?', ('błona surowicza', 'przydanka'), [
    ('ma na wierzchu mezotelium', 0, 'Surowiczą pokrywa mezotelium.', [341]),
    ('płynnie przechodzi w otaczające tkanki', 1, 'Tak łączy przełyk z sąsiadami.', [51]),
    ('jest warstwą tkanki łącznej', 2, 'Obie zawierają tkankę łączną.', [43, 51]),
    ('typowa dla przełyku', 1, 'Przełyk ma grubą przydankę.', [51]),
    ('jest najbardziej zewnętrzna w jamie brzusznej', 0, 'W brzuchu to surowicza.', [45])], 2)
W(c, 'Które zdanie o przełyku i surowiczej jest fałszywe?', [
    ('przełyk nie ma błony surowiczej', 'Ma przydankę.', [50]),
    ('przełyk nie wisi luźno w klatce piersiowej', 'Łączy się z sąsiadami.', [50]),
    ('przełyk otacza gruba przydanka', 'To tkanka łączna.', [51]),
    ('przełyk jest zawieszony na krezce', 'Krezka dotyczy jelit w brzuchu.', [50, 48])], 3, 1)

# ============================================================ MALT
c = 'malt'
S(c, 'Ułóż drogę IgA z limfocytu do światła jelita.', [
    'limfocyt blaszki właściwej wytwarza IgA',
    'IgA wiąże białko zrobione w komórce nabłonka',
    'kompleks przechodzi przez nabłonek transcytozą',
    'kompleks trafia do światła jelita'],
  ['Przeciwciało powstaje w blaszce.', 'Potem łączy się z białkiem.', 'Przez komórkę idzie transcytoza.', 'Na końcu zostaje wydzielone.'],
  [61, 63, 62], 2)
KQ(c, 'Które zdanie o wydzielniczym IgA jest prawdziwe?', [
    ('Składnik wydzielniczy wytwarza limfocyt blaszki właściwej.', F, 'Wytwarza go komórka nabłonka.', [63]),
    ('Kompleks IgA z białkiem jest odporny na enzymy trawienne.', P, 'Dlatego działa w świetle.', [64]),
    ('IgA przechodzi do światła między komórkami, bez transcytozy.', F, 'Przechodzi przez nabłonek transcytozą.', [62]),
    ('Przeciwciała IgA rozkładają się od razu w świetle jelita.', F, 'Kompleks jest odporny na proteolizę.', [64])],
   ('AB', 'CD'), 2)
O(c, 'Budowa i sens MALT.', [
    ('MALT tworzą komórki odpornościowe i grudki chłonne śluzówki i podśluzówki.', P, 'Obie warstwy mają te komórki.', [56]),
    ('Blaszka właściwa tuż pod nabłonkiem ma makrofagi i limfocyty.', P, 'Jest ich tam wiele.', [60]),
    ('Układ odpornościowy śluzówki wzmacnia cienką barierę nabłonkową.', P, 'Nabłonek sam jest cienki.', [59]),
    ('Kompleks IgA chroni przed określonymi wirusami i bakteriami.', P, 'To swoista ochrona.', [65])], 1)

# ============================================================ Hirschsprung i Chagas
c = 'hirs'
R(c, 'Przypisz cechę do choroby.', ('choroba Hirschsprunga', 'choroba Chagasa'), [
    ('wrodzona i uwarunkowana genetycznie', 0, 'Hirschsprung jest wrodzony.', [66]),
    ('zakażenie pasożytem Trypanosoma cruzi', 1, 'Chagas to trypanosomoza.', [67]),
    ('brak lub uszkodzenie splotów jelitowych', 2, 'Dotyczy obu chorób.', [68]),
    ('rozdęcie okrężnicy przy wadzie unerwienia jelita grubego', 0, 'Tak opisuje ją ramka.', [66]),
    ('poszerzenie odcinka powyżej uszkodzenia', 2, 'Obie zaburzają motorykę.', [69])], 2)
KQ(c, 'Które zdanie o chorobach splotów jest prawdziwe?', [
    ('Poszerzają się odcinki położone poniżej miejsca uszkodzenia.', F, 'Poszerzają się odcinki powyżej.', [69]),
    ('Choroba Chagasa jest wadą wrodzoną i genetyczną.', F, 'To zakażenie pasożytem.', [67]),
    ('W obu chorobach splotów brak lub są ciężko uszkodzone.', P, 'To wspólny mechanizm.', [68]),
    ('Hirschsprung dotyczy unerwienia przełyku.', F, 'Dotyczy jelita grubego.', [66])],
   ('AB', 'CD'), 1)
O(c, 'Skutki braku splotów.', [
    ('Brak splotów zaburza prawidłową motorykę przewodu.', P, 'Skurcze sterują sploty.', [69]),
    ('Choroba Chagasa to trypanosomoza.', P, 'Wywołuje ją Trypanosoma cruzi.', [67]),
    ('Choroba Hirschsprunga poszerza okrężnicę.', P, 'Wada unerwienia jelita grubego.', [66]),
    ('Bogate unerwienie autonomiczne tłumaczy dolegliwości przy stresie.', P, 'Napięcie emocjonalne daje objawy.', [70])], 1)
