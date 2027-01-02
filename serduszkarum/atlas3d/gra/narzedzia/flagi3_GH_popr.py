# -*- coding: utf-8 -*-
# FLAGI3-GH: poprawki z tresc2/flagi3_GH.json. Zawsze liczy od kopii narzedzia/*.przed_flagi3.json (można puścić drugi raz).
import json, re, shutil
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
PLIKI = ('karty_G', 'karty_H', 'pytania_GH', 'fakty_GH', 'pominiete_GH')
for n in PLIKI:
    if not (N / f'{n}.przed_flagi3.json').exists(): shutil.copy2(TR / f'{n}.json', N / f'{n}.przed_flagi3.json')
wcz = lambda n: json.loads((N / f'{n}.przed_flagi3.json').read_text(encoding='utf-8'))
G, HH, P, F, M = (wcz(n) for n in PLIKI)
k = {c['id'][5:]: c for c in G + HH if c['zr'] != 'B'}
p = {q['id'][5:]: q for q in P}; f = {x['id']: x for x in F}

def r(i, a, b, pole='wi'):
    assert k[i][pole].count(a) == 1, (i, pole, a, k[i][pole].count(a)); k[i][pole] = k[i][pole].replace(a, b)
def pk(i, a, b=None):
    n = k[i]['punkty'].index(a)
    if b is None: k[i]['punkty'].pop(n)
    else: k[i]['punkty'][n] = b
def wi(i, *sek): k[i]['wi'] = '\n\n'.join(f'## {a}\n{b}' for a, b in sek)
def sek(i, nagl, t, nowy=None):
    cz = k[i]['wi'].split('\n\n'); n = [j for j, x in enumerate(cz) if x.startswith('## ' + nagl + '\n')]
    assert len(n) == 1, (i, nagl)
    if t is None: cz.pop(n[0])
    else: cz[n[0]] = f'## {nowy or nagl}\n{t}'
    k[i]['wi'] = '\n\n'.join(cz)
def pol(i, a, b=None):
    L = k[i]['polacz']; n = L.index('k-16-' + a); L.pop(n)
    if b and 'k-16-' + b not in L: L.insert(n, 'k-16-' + b)
def wciel(stara, nowa):  # karta stara wchodzi do nowej (przez zast), jej fakty też
    k['%s' % nowa]['zast'] += [z for z in dict.fromkeys(['k-16-' + stara, *k[stara]['zast']]) if z not in k[nowa]['zast']]
    for x in F:
        if x['karta'] == 'k-16-' + stara: x['karta'] = 'k-16-' + nowa
LIT = 'ABCD'
def zb(e):
    if 'niepoprawne' in e: return set()
    if e.startswith('wszystkie'): return {0, 1, 2, 3}
    a, b = re.match(r'([A-D]) i ([A-D])', e).groups(); return {LIT.index(a), LIT.index(b)}
def kol(i, pyt, zd, ef, fakty, trud=2, str_=None, karta=None):  # zd: (tekst, prawda, dlaczego)
    pr = {j for j, x in enumerate(zd) if x[1]}; traf = [j for j, e in enumerate(ef) if zb(e) == pr]
    assert len(zd) == 4 and (len(traf) == 1 or (not traf and len(pr) == 1)), (i, pr, ef)
    ok = 4 + traf[0] if traf else min(pr)
    d = [('Prawda: ' if x[1] else 'Fałsz: ') + x[2] for x in zd]
    for j, e in enumerate(ef):
        z = zb(e)
        if ok == 4 + j: d.append('Prawda: ' + ('żadne z czterech zdań nie jest prawdziwe.' if not z else 'wszystkie cztery zdania są prawdziwe.' if len(z) == 4 else f'poprawne są właśnie zdania {" i ".join(LIT[q] for q in sorted(z))}.'))
        else: d.append('Fałsz: ' + (f'poprawne jest tylko zdanie {LIT[ok]}.' if ok < 4 else f'poprawna jest odpowiedź {"EF"[ok - 4]}.'))
    nowe(i, dict(typ='kolokwium', p=pyt, odp=[x[0] for x in zd], ef=ef, ok=ok, dlaczego=d), fakty, trud, str_, karta)
def ocen(i, pyt, zd, fakty, trud=2, str_=None, karta=None):
    assert len(zd) == 4
    nowe(i, dict(typ='ocen', p=pyt, odp=[x[0] for x in zd], ok=[x[1] for x in zd], dlaczego=[('Prawda: ' if x[1] else 'Fałsz: ') + x[2] for x in zd]), fakty, trud, str_, karta)
def rozn(i, pyt, z, zd, fakty, trud=2, str_=None, karta=None):
    nowe(i, dict(typ='roznica', p=pyt, z=z, odp=[x[0] for x in zd], ok=[x[1] for x in zd], dlaczego=[x[2] for x in zd]), fakty, trud, str_, karta)
def nowe(i, tresc, fakty, trud, str_, karta):
    ka = karta or i.rsplit('-', 1)[0]
    q = {'id': 'p-16-' + i, 'karta': 'k-16-' + ka, **tresc, 'str': str_ or k[ka]['str'], 'trud': trud, 'fakty': ['GH-%03d' % n for n in fakty]}
    if i in p: p[i].clear(); p[i].update(q)
    else:
        n = max(j for j, x in enumerate(P) if x['karta'] == q['karta']); P.insert(n + 1, q); p[i] = q
def usun(*ii):
    for i in ii: P.remove(p.pop(i))
NIE = 'wszystkie są niepoprawne'
def para(a): return f'{a[0]} i {a[1]} są poprawne'
SZ = 'Szczegóły na kolokwium'

# ================= KARTY =================
# 21: wrota
r('watroba', ' Udziały nie są równe: żyła wnosi około trzech czwartych dopływającej krwi, a tętnica pozostałą ćwiartkę, za to bogatą w tlen.', ' Ile krwi daje każde z nich, mówi osobna karta o dopływie krwi do wątroby.')
pol('watroba', 'drogi-zolciowe', 'przewody-lacza-sie')

# 4, 23, 52: przewody w wątrobie (przejmuje „zbieżną sieć” z karty drogi-zolciowe)
i = 'przewody-lacza-sie'; wciel('drogi-zolciowe', i)
k[i]['kr'] = 'Przewody żółciowe zbiegają się w coraz większe, aż wątrobę opuszczają dwa: prawy i lewy wątrobowy. Większość złośliwych guzów wątroby wyrasta z hepatocytów albo z cholangiocytów, czyli komórek nabłonka tych przewodów.'
wi(i, ('Zbieżna sieć', 'Drogi żółci tworzą zbieżną sieć. Małe przewody łączą się w przewody wyższego rzędu: jest ich coraz mniej, ale każdy następny jest większy od poprzednich. Wewnątrz narządu kończy się to dwoma pniami, prawym i lewym przewodem wątrobowym. Dopiero one opuszczają wątrobę. Przewód wątrobowy wspólny powstaje z ich połączenia.'),
  ('Dwa źródła raka', 'Większość nowotworów złośliwych tego narządu bierze początek z jednego z dwóch rodzajów komórek: z hepatocytów albo z cholangiocytów przewodów wątrobowych. Oba źródła są nabłonkowe. Nazwa „rak wątrobowokomórkowy” wskazuje na pierwsze z nich, czyli na komórki miąższu.'),
  ('Tło choroby', 'Rozwój raka wątrobowokomórkowego łączy się z zaburzeniami nabytymi w ciągu życia, a nie wrodzonymi. Przykłady to marskość oraz przewlekłe zapalenie wątroby wywołane wirusem typu B albo C. Są to przykłady, a nie zamknięta lista.'),
  (SZ, 'Zwróć uwagę na słowo „większość”: nie każdy guz złośliwy wątroby pochodzi z tych dwóch typów komórek. Jeśli odpowiedź wskazuje jako typowe źródło komórki Kupffera, komórki Ito albo śródbłonek, jest fałszywa. Nie myl też przewodów wątrobowych prawego i lewego z przewodem wątrobowym wspólnym: pierwsze dwa wychodzą z narządu, a trzeci powstaje dopiero z nich.'))
k[i]['punkty'] = ['małe przewody → wyższego rzędu → prawy i lewy wątrobowy', 'sieć zbieżna: każdy następny większy', 'większość raków: z hepatocytów lub cholangiocytów', 'rak wątrobowokomórkowy: tło nabyte (WZW B lub C, marskość)']
k[i]['str'] = '364, 368–369'
k[i]['polacz'] = ['k-16-cholangiocyty', 'k-16-przewod-zolciowy', 'k-16-marskosc']

# 23: międzypłacikowe
i = 'miedzyplacikowe'
sek(i, 'Gdzie jesteś', 'W tkance łącznej między sąsiednimi płacikami, czyli w przestrzeni wrotnej. Leży tu zwykle jeden albo dwa takie przewody, obok gałązki żyły wrotnej i tętnicy wątrobowej. Żółć przychodzi do nich z przewodów okołopłacikowych, biegnących tuż wokół płacika, a odpływa drogami wyższego rzędu.')
r(i, ' W jednej przestrzeni wrotnej leży zwykle jeden albo dwa takie przewody, obok gałązki żyły wrotnej i tętnicy wątrobowej.', '')
r(i, ' Kolejność do zapamiętania: kanalik żółciowy, Hering, okołopłacikowy, międzypłacikowy, wyższy rząd.', ' Pochewka jest z tkanki łącznej, a nie z mięśni gładkich: te opisuje się dopiero przy przewodach wątrobowych, pęcherzykowym i żółciowym wspólnym. Kolejność wszystkich odcinków podaje karta o kanaliku Heringa.')
pk(i, 'Hering → okołopłacikowe → międzypłacikowe → wyższego rzędu', 'w przestrzeni wrotnej zwykle 1–2')
i = 'hering'
r(i, 'W tkance łącznej wokół płacika łączy się z przewodami żółciowymi, które dalej przechodzą w międzypłacikowe.', 'W tkance łącznej wokół płacika łączy się z przewodami okołopłacikowymi, a te z międzypłacikowymi.')
pk(i, 'krótkie; dalej przewody okołopłacikowe', 'krótkie; dalej okołopłacikowe → międzypłacikowe')
f['GH-195']['karta'] = 'k-16-hering'

# 15: komórki owalne
i = 'komorki-macierzyste'
r(i, ' Komórka macierzysta potrafi się dzielić i dawać początek wyspecjalizowanym potomkom. Te tutaj często nazywa się komórkami owalnymi.', ' Często nazywa się je komórkami owalnymi. Tej rezerwy nie ma w samej blaszce hepatocytów, tylko na jej brzegu, w ścianie dróg żółciowych.')
r(i, 'Wytwarzają komórki progenitorowe, to znaczy pośrednie, już ukierunkowane.', 'Wytwarzają komórki progenitorowe (pośrednie między macierzystą a dojrzałą).')
r(i, ' Progenitor to szczebel pomiędzy komórką macierzystą a gotową komórką, która potem pracuje w blaszce albo wyściela przewód.', ' Zapamiętaj oba kierunki razem, bo pytanie łatwo skrócić do jednego.')

# 6, 48: triada
i = 'triada'
k[i].update(t='Triada: co do niej należy, a co leży obok',
  kr='Triadę tworzą żyła i tętnica międzypłacikowa oraz jeden lub dwa małe przewody żółciowe z nabłonkiem sześciennym. Naczynia limfatyczne i włókna nerwowe leżą w tej samej przestrzeni wrotnej, lecz do triady się ich nie zalicza.',
  punkty=['żyła i tętnica międzypłacikowa + drogi żółciowe', 'przewodów żółciowych 1–2, nabłonek sześcienny', 'obok, poza triadą: naczynia limfatyczne i nerwy', 'nie należą: kanalik żółciowy, sinusoid, żyła środkowa'],
  tab=[['W przestrzeni wrotnej', 'Triada?'], ['żyła międzypłacikowa', 'tak'], ['tętnica międzypłacikowa', 'tak'], ['1–2 przewody żółciowe', 'tak'], ['naczynie limfatyczne', 'nie'], ['włókna nerwowe', 'nie']])
wi(i, ('Trzy rodzaje, czasem cztery światła', 'Nazwa liczy rodzaje struktur, a nie rurki. Gałązka żyły wrotnej i gałązka tętnicy wątrobowej są po jednej, ale przewód żółciowy bywa jeden albo są dwa. Na przekroju można więc naliczyć więcej niż trzy światła i dalej jest to triada. Wszystkie jej części nazywa się międzypłacikowymi.'),
  ('Jak rozpoznać przewód', 'Szukaj małej rurki wysłanej nabłonkiem sześciennym. To odgałęzienie układu przewodzącego żółć, więc odprowadza, a nie zaopatruje płacik. Oba naczynia działają odwrotnie: krótkimi odgałęzieniami przekazują krew do sinusoidów.'),
  ('Kto leży obok', 'Większość przestrzeni wrotnych mieści też naczynia limfatyczne i włókna nerwowe. Otacza je ta sama tkanka łączna, lecz nie są elementami triady. Na skrawku naczynie limfatyczne łatwo więc wziąć za czwarty jej element. Słowo „większość” ma tu znaczenie: nie „wszystkie”.'),
  (SZ, 'Do triady nie należą kanalik żółciowy (leży w blaszce, między hepatocytami), kanalik Heringa, sinusoid ani żyła środkowa. Nabłonek przewodu opisuje się przy triadzie jako sześcienny; przy przewodach międzypłacikowych dopuszcza się także walcowaty. Liczby łatwo pomylić: 1–2 dotyczy przewodów w jednej triadzie, a 3–6 przestrzeni wrotnych na obwodzie płacika.'))

# 52: krew wątroby
r('krew-watroby', 'Ze szkoły wiesz, że jest to krew z pokarmem, ale uboga w tlen. ', 'Jest bogata w składniki odżywcze, ale uboga w tlen. ')

# 7: sinusoid kontra kanalik
i = 'zatoki'
k[i].update(t='Sinusoid i kanalik żółciowy: dwie różne drogi', en='Sinusoid versus bile canaliculus',
  kr='Sinusoidy biegną między blaszkami hepatocytów, mają cienką, porowatą wyściółkę i niosą krew ku żyle środkowej. Kanaliki żółciowe leżą wewnątrz blaszek, są uszczelnione, a żółć płynie nimi w przeciwną stronę.',
  punkty=['sinusoid: między blaszkami; kanalik: w blaszce', 'sinusoid: porowaty śródbłonek; kanalik: błony hepatocytów', 'kanalik zamykają obwódki zamykające', 'krew: obwód → środek; żółć: środek → obwód', 'komórki Kupffera i Ito tylko przy sinusoidzie'],
  tab=[['Cecha', 'Sinusoid', 'Kanalik żółciowy'], ['położenie', 'między blaszkami', 'wewnątrz blaszki'], ['ściana', 'nieciągły śródbłonek', 'błony dwóch hepatocytów'], ['szczelność', 'porowata', 'obwódki zamykające'], ['kierunek', 'obwód → środek', 'środek → obwód']], str='360–363')
wi(i, ('Dwie sieci w jednym płaciku', 'Sinusoidy to nieregularne zatokowe naczynia włosowate, które łączą się ze sobą pomiędzy blaszkami hepatocytów. Kanaliki żółciowe też tworzą sieć, lecz ukrytą w samych blaszkach, na styku dwóch sąsiednich hepatocytów. Ta sama komórka ma więc po jednej stronie krew, a po drugiej żółć.'),
  ('Ściana', 'Sinusoid ma wyściółkę ze śródbłonka, cienką i nieciągłą, więc osocze wydostaje się z niego na zewnątrz. Kanalik nie ma własnych komórek: ograniczają go błony hepatocytów, a brzegi uszczelniają obwódki zamykające. Pierwsza ściana ma przepuszczać, druga ma zatrzymywać.'),
  ('Skąd i dokąd', 'Krew wlewają do sinusoidów krótkie odgałęzienia żyły i tętnicy międzypłacikowej, a cały strumień zbiega się w żyle środkowej. Żółć płynie odwrotnie, ku przestrzeniom wrotnym, gdzie odbierają ją kanaliki Heringa.'),
  (SZ, 'Krew żylna łączy się z tętniczą już w sinusoidach, a nie dopiero w żyle środkowej. Dwa ważne rodzaje komórek leżą po różnych stronach śródbłonka: makrofagi Kupffera w samej wyściółce, a komórki Ito za nią, w przestrzeni okołozatokowej. Przy kanaliku nie ma ani jednych, ani drugich.'))
k[i]['polacz'] = ['k-16-srodblonek-okienka', 'k-16-kanalik-zolciowy', 'k-16-kupffer']

# 53, 2, 22, 52, 54
r('placik', 'uznaje się za podstawową jednostkę czynnościową narządu.', 'uznaje się za podstawową jednostkę czynnościową narządu (nie myl tego z płacikiem czynnościowym, który jest inną figurą).')
i = 'strefa-1'
r(i, ' Często właśnie tutaj cytoplazma jest wyraźniej zasadochłonna, bo szorstkiej siateczki jest więcej.', '')
r('zyla-srodkowa', ', co pamiętasz ze szkoły', '')
i = 'regeneracja'
r(i, 'dzięki któremu można przeszczepić jeden płat od żywego krewnego', 'dzięki któremu niekiedy można przeszczepić jeden główny płat od żywego krewnego', 'kr')
r(i, 'Od żyjącego krewnego można pobrać jeden główny płat do przeszczepu', 'Od żyjącego krewnego można niekiedy pobrać jeden główny płat do przeszczepu')
pk(i, 'przeszczep płata od żywego krewnego', 'niekiedy przeszczep płata od żywego krewnego')

# 2, 20: marskość
i = 'marskosc'
r(i, ' Gdy tkanka łączna wypełnia przestrzeń okołozatokową, słabnie również wymiana między krwią a hepatocytami.', ' Jak cierpi wtedy wymiana z krwią, mówi karta o dwóch powierzchniach hepatocytu.')
k[i]['str'] = '360, 362'
# 2, 52: Kupffer
i = 'kupffer'
r(i, 'Usuwają też z krwi wrotnej bakterie, co znasz ze szkoły.', 'Usuwają też z krwi wrotnej bakterie i resztki komórek.')
k[i]['str'] = '360–362, 365, 367, 371'

# 17, 20: gwiaździste
i = 'gwiazdziste'
r(i, 'W rutynowo barwionym preparacie trudno je dostrzec.', 'Jest ich dużo, ale w rutynowo barwionym preparacie trudno je dostrzec.')
r(i, 'Wytwarzają składniki macierzy pozakomórkowej. Wydzielają', 'W zdrowej wątrobie wytwarzają bardzo mało macierzy pozakomórkowej, a ta odrobina wzmacnia ścianę sinusoidu. Wydzielają')
r(i, ' Włókna, które po uszkodzeniu gromadzą się w nadmiarze, mogą wypełnić przestrzeń okołozatokową i utrudnić wymianę z krwią.', '')
r(i, 'Te komórki nie są makrofagami', 'Ich macierz jest prawidłowo skąpa, a nie obfita. Te komórki nie są makrofagami')
pk(i, 'macierz i cytokiny', 'bardzo mało macierzy (wzmacnia sinusoid), cytokiny')
k[i]['tab'][1][1] = 'magazyn witamin, bardzo mało macierzy, cytokiny'
k[i]['str'] = '360, 362, 365'
for x in ('GH-127', 'GH-128'): f[x]['karta'] = 'k-16-gwiazdziste'; f[x]['waga'] = 2; f[x].pop('temat', None)

# 0: wymiana
i = 'wymiana'
k[i]['kr'] = 'Od strony zatoki hepatocyt pobiera składniki krwi i oddaje białka osocza, a mniejszą, szczytową powierzchnią wydziela żółć. W marskości nadmiar tkanki łącznej może wypełnić przestrzeń Dissego i zakłócić wymianę: grożą zaburzenia krzepnięcia i hipoalbuminemia.'
pk(i, 'włókna w przestrzeni Dissego blokują wymianę', 'w marskości nadmiar tkanki łącznej w przestrzeni Dissego zakłóca wymianę')
pk(i, 'skutki: krzepnięcie, hipoalbuminemia', 'możliwe skutki: zaburzenia krzepnięcia, hipoalbuminemia')

# 8, 19: hepatocyt w blaszce wchodzi do wnętrza hepatocytu
i = 'hepatocyt-wnetrze'; wciel('hepatocyty', i)
k[i]['t'] = 'Hepatocyt: kształt, jądra, cytoplazma'
sek(i, 'Jądro', 'Jest duże, kuliste i usadowione w środku komórki. W wielu hepatocytach widać nie jedno, lecz dwa jądra, leżące w tej samej cytoplazmie.')
k[i]['wi'] = '## Kształt i miejsce\nHepatocyt jest duży, sześcienny albo wielościenny. To komórka nabłonkowa, w przeciwieństwie do mezenchymalnych komórek Ito z jego sąsiedztwa. Takie komórki budują setki blaszek: nieregularnych, rozgałęzionych i ułożonych promieniście względem żyły środkowej, a nie równych, prostych rzędów.\n\n' + k[i]['wi']
k[i]['punkty'] = ['duży, sześcienny lub wielościenny, nabłonkowy', 'blaszki nieregularne, rozgałęzione, promieniste'] + k[i]['punkty']
k[i]['str'] = '360, 363, 366–367, 371'
pol(i, 'hepatocyty', 'wymiana')

# 10, 52: RER
i = 'rer'
r(i, 'Szorstka siateczka śródplazmatyczna, obsadzona rybosomami, jest w hepatocycie rozbudowana.', 'Szorstka siateczka śródplazmatyczna (w skrócie RER) jest w hepatocycie obficie rozbudowana.')
r(i, 'Znane ze szkoły albuminy i fibrynogen to nie cała lista.', 'Albuminy i fibrynogen to nie cała lista.')
r(i, 'transferyna przenosząca żelazo oraz wiele innych białek', 'transferyna oraz wiele innych białek')
k[i]['miejsce']['opis'] = 'Stosy zakrzywionych błon siateczki szorstkiej'
r(i, 'pokryte kropkami rybosomów', 'pokryte drobnymi kropkami', 'swiat')
r('glikogen', ', o którym wiesz ze szkoły', '')

# 16: SER i kwasy żółciowe
i = 'ser'
r(i, 'Ta sama siateczka sprzęga również bilirubinę, dzięki czemu staje się ona rozpuszczalna.', 'Tą samą drogą idą bilirubina, która przypływa związana z albuminą, oraz kwasy żółciowe: komórka bierze je z przestrzeni Dissego, przerabia enzymami siateczki gładkiej i oddaje do kanalika.')
pk(i, 'produkty zwykle z żółcią', 'tą drogą także bilirubina i kwasy żółciowe → kanalik')
f['GH-140'].update(karta='k-16-ser', waga=1); f['GH-140'].pop('temat', None)

# 1, 11, 52: peroksysomy
i = 'mitochondria'
k[i]['swiat'] = 'Skupisko małych, kulistych, ciemnych peroksysomów z podpisem; w ich wnętrzu pojawiają się i zaraz gasną drobne bąbelki nadtlenku wodoru, a obok wypadają ziarenka kwasu moczowego. Podłużne mitochondria widać tylko w tle, z osobnym podpisem.'
k[i]['miejsce']['opis'] = 'Przy skupisku ciemnych peroksysomów, mitochondria w tle'
r(i, 'nadtlenek wodoru, znany jako woda utleniona. Rozkłada', 'nadtlenek wodoru. Rozkłada')
r(i, 'Puryny to jeden z rodzajów zasad budujących kwasy nukleinowe. Kiedy jest ich za dużo, peroksysomy przekształcają nadmiar w kwas moczowy.', 'Kiedy puryn jest za dużo, peroksysomy przekształcają nadmiar w kwas moczowy.')
r(i, 'nie myl z mocznikiem z aminokwasów, który znasz ze szkoły.', 'nie myl z mocznikiem, który powstaje z aminokwasów.')
r(i, 'Hepatocyt ma ich bardzo wiele.', 'Hepatocyt ma bardzo wiele peroksysomów. Nie są to mitochondria, choć w cytoplazmie leżą obok siebie: mitochondria dostarczają energii, peroksysomy utleniają i odtruwają.')
r(i, ' Energii dla przemian w komórce dostarczają liczne mitochondria, natomiast nadtlenek rozkłada katalaza', ' Nadtlenek rozkłada katalaza')
k[i]['str'] = '360, 366–367, 371'

# 9, 52: skład żółci
i = 'sklad-zolci'
sek(i, 'Mieszanina', 'Żółć nie jest jedną substancją. Na jej liście są kwasy żółciowe, czyli kwasy organiczne, z kwasem cholowym jako przykładem, a osobno sole tych kwasów. Dalej idą elektrolity, kwasy tłuszczowe, fosfolipidy, cholesterol i barwnik bilirubina. Hepatocyt wydziela razem z nimi także wodę.')
sek(i, 'Zadanie w jelicie', 'Sole kwasów żółciowych mają mniej protonów niż same kwasy. Ten jeden szczegół łatwo odwrócić w pytaniu. W dwunastnicy kwasy i sole działają razem: to one, a nie bilirubina, biorą udział w emulgacji lipidów.', 'Kwas czy sól')
r(i, 'Sól kwasu żółciowego różni się od samego kwasu liczbą protonów: ma ich mniej, a nie więcej. W składzie wymienia się także kwasy tłuszczowe i fosfolipidy, o których łatwo zapomnieć.', 'Kwas cholowy jest kwasem żółciowym, a nie solą ani fosfolipidem. O kwasach tłuszczowych i fosfolipidach łatwo zapomnieć, a też należą do składu.')
cz = k[i]['wi'].split('\n\n'); cz[1], cz[2] = cz[2], cz[1]; k[i]['wi'] = '\n\n'.join(cz)
r('bilirubina-droga', ', co pamiętasz ze szkoły', '')

# ---- H
# 5, 13: ściana przewodów (z przewodem pęcherzykowym)
i = 'przewod-zolciowy'; wciel('przewod-pecherzykowy', i)
k[i].update(la='ductus choledochus, ductus cysticus', en='Wall of the extrahepatic bile ducts',
  kr='Przewody wątrobowe, pęcherzykowy i żółciowy wspólny mają jednowarstwowy walcowaty nabłonek z cholangiocytów, cienką blaszkę właściwą i podśluzówkę oraz cienką mięśniówkę gładką, grubiejącą ku dwunastnicy. Gruczoły śluzowe leżą tylko w niektórych obszarach pęcherzykowego.')
r(i, ' Skąpa budowa odpowiada temu, że te rury głównie przewodzą płyn. W przewodzie pęcherzykowym spotyka się dodatkowo gruczoły śluzowe w niektórych obszarach.', '')
sek(i, 'Ku dołowi', 'W niektórych jego obszarach leżą gruczoły śluzowe. Są śluzowe, a nie surowicze, i nie ciągną się na całej długości. To jedyna cecha, która odróżnia go od pozostałych dużych dróg; reszta ściany ma ten sam plan. Przewód ten łączy się z wątrobowym wspólnym, a nie z prawym czy lewym osobno.\n\n## Ku dołowi\nIm bliżej dwunastnicy, tym warstwa mięśniowa staje się grubsza. W ścianie brodawki dwunastniczej tworzy zwieracz, który reguluje dopływ żółci do jelita cienkiego.', 'Wyróżnik przewodu pęcherzykowego')
k[i]['punkty'].insert(3, 'gruczoły śluzowe: niektóre obszary przewodu pęcherzykowego')
k[i]['tab'].append(['gruczoły śluzowe', 'tylko w niektórych obszarach pęcherzykowego'])
pol(i, 'przewod-pecherzykowy', 'pecherzyk')

# 4, 14: cholangiocyty (tabela odcinków z karty drogi-zolciowe)
i = 'cholangiocyty'
r(i, ' To odróżnia je od komórek zwykłych przewodów, które przede wszystkim tworzą ścianę drogi.', '')
k[i]['tab'] = [['Odcinek', 'Cholangiocyty', 'Wokół'], ['kanalik żółciowy', 'brak', 'błony dwóch hepatocytów'], ['kanalik Heringa', 'sześcienne', 'blisko przestrzeni wrotnej'], ['przewód międzypłacikowy', 'sześcienne lub walcowate', 'pochewka tkanki łącznej'], ['przewody poza wątrobą', 'walcowate, bywają niskie', 'cienkie warstwy łączne i mięśnie gładkie'], ['pęcherzyk', 'walcowate, pobierają wodę', 'unaczyniona blaszka, cienkie mięśnie']]
pol(i, 'drogi-zolciowe', 'przewod-zolciowy')

i = 'pecherzyk'
r(i, 'Ze szkoły wiesz, że mięśniówkę kurczy cholecystokinina (CCK). Dokładniej: uwalniają ją komórki', 'Mięśniówkę kurczy cholecystokinina (CCK). Uwalniają ją komórki')
pol(i, 'przewod-pecherzykowy', 'przewod-zolciowy')

# 18: nabłonek pęcherzyka
i = 'pompy-sodowe'; wciel('przestrzenie-miedzykomorkowe', i)
k[i].update(la='antlia natrii; spatia intercellularia', en='Sodium pumps and the path of water', str='354, 369–370',
  kr='Pompy Na+ w błonie podstawno-bocznej nabłonka pęcherzyka usuwają sód, a woda z żółci podąża biernie. Z dużych przestrzeni między komórkami szybko zabierają ją włośniczki blaszki właściwej. Przy szczycie komórek leżą ziarnistości ze śluzem.',
  punkty=['mikrokosmki i mitochondria = czynny transport', 'pompy Na+ w błonie podstawno-bocznej', 'woda idzie biernie za sodem', 'duże przestrzenie międzykomórkowe', 'odbiór: włośniczki blaszki właściwej', 'ziarnistości śluzu przy szczycie'],
  tab=[['Element', 'Rola'], ['mikrokosmki', 'pobieranie wody'], ['pompy Na+', 'czynne usuwanie sodu'], ['mitochondria', 'energia dla pomp'], ['przestrzenie między komórkami', 'przyjmują wodę'], ['włośniczki blaszki właściwej', 'szybko ją zabierają']])
wi(i, ('Wyposażenie', 'Na szczycie komórek sterczą mikrokosmki, a w cytoplazmie widać liczne, wyraźne mitochondria. Błony boczne i podstawne są pofałdowane, a między sąsiadkami leżą duże przestrzenie. Taki zestaw cech wskazuje na czynny transport, potrzebny do zagęszczania żółci. U szczytu widać też rozproszone ziarnistości ze śluzem.'),
  ('Dwa kroki', 'Najpierw działają pompy sodowe w błonie podstawno-bocznej, czyli po bokach i od spodu komórki. Usuwają one jony Na+ na zewnątrz, a energię dają im mitochondria. Dopiero w następstwie woda przemieszcza się z żółci biernie, już bez własnej pompy.'),
  ('Trasa wody', 'Ze światła pęcherzyka woda wchodzi przez mikrokosmki, a wychodzi przez pofałdowane boki do przestrzeni międzykomórkowych. Tam nie zalega: szybko odbierają ją włośniczki blaszki właściwej, tuż pod nabłonkiem.'),
  (SZ, 'Czynny jest ruch jonów, bierny ruch wody. Pompy leżą w błonie podstawno-bocznej, a nie w szczytowej, na której są mikrokosmki. Kluczowym jonem jest sód. Wodę odbierają naczynia blaszki właściwej, a nie mięśniówki czy przydanki. Porównanie: przewód prążkowany ślinianki też ma fałdy błony z mitochondriami, lecz tam skutkiem jest lekko hipotoniczna ślina, a w pęcherzyku ubytek wody z żółci.'))
k[i]['swiat'] = k[i]['swiat'].rstrip('.') + '; dalej szeroka, kręta szczelina między komórkami, którą woda spływa ku naczyniu z krwinkami za delikatną błoną.'
pol(i, 'przestrzenie-miedzykomorkowe')
k[i]['polacz'].append('k-16-przewody-prazkowane')

# 25: bańka
i = 'banka'
r(i, 'Kamienie żółciowe należą do możliwych przyczyn ostrego zapalenia trzustki. Enzymy uaktywniają się wtedy wewnątrz gruczołu i trawią jego tkankę. Zapamiętaj pary:', 'Kamienie żółciowe mogą wywołać ostre zapalenie trzustki (osobna karta przy trzustce). Zapamiętaj pary:')

# 28: ślinianka bez przepisanego przypadku
i = 'przypadek-slinianka'
k[i].update(t='Gdy zapalenie niszczy przyusznicę', la='ductus striatus', en='Loss of acini and striated ducts',
  kr='Gdy zapalenie niszczy przyusznicę, utrata pęcherzyków odbiera wodnistą ślinę, a utrata przewodów prążkowanych najbardziej zaburza wchłanianie jonów sodu. Skutkiem jest między innymi suchość w ustach.',
  punkty=['giną pęcherzyki → mniej wodnistej śliny', 'giną przewody prążkowane → zaburzone wchłanianie Na+', 'przewód prążkowany: fałdy błony i mitochondria', 'w biopsji nacieki zapalne między płacikami', 'przyusznica: tylko pęcherzyki surowicze'],
  tab=[['Co ginie', 'Co przestaje działać'], ['pęcherzyki surowicze', 'wodnista ślina z α-amylazą'], ['przewody prążkowane', 'odzyskiwanie Na+ ze śliny']])
wi(i, ('Gdy znikają pęcherzyki', 'Przyusznica składa się tylko z pęcherzyków surowiczych. To one dają wodnisty płyn z α-amylazą i białkami bogatymi w prolinę. Gdy giną, śliny powstaje za mało i pojawia się suchość w ustach, czyli kserostomia.'),
  ('Gdy znikają przewody prążkowane', 'Budują je walcowate komórki z fałdami błony podstawno-bocznej i rzędami mitochondriów, widocznymi jako prążki. Odzyskują one z pierwotnej śliny jony sodu, przez co płyn staje się lekko hipotoniczny. Po ich zniszczeniu najbardziej zawodzi właśnie wchłanianie Na+.'),
  ('Jak to wygląda w chorobie', 'W tkance łącznej między płacikami widać nacieki zapalne, a uszkodzone są naraz pęcherzyki i przewody prążkowane. Gruczoł bywa obrzęknięty. Takiemu zapaleniu mogą towarzyszyć suche oczy, utrata smaku, trudne połykanie, bóle stawów i przeciwciała we krwi: przeciwjądrowe (ANA) oraz czynnik reumatoidalny.'),
  (SZ, 'Przewody ślinianek odzyskują duże ilości sodu i chlorków, ale przy zniszczeniu prążkowanych wskazuje się przede wszystkim sód, a nie wapń czy wodorowęglany. Rozdziel dwa skutki: brak płynu to wina pęcherzyków, zły skład jonowy to wina przewodów. Suche usta mogą mieć też inne przyczyny: świnkę, napromieniowanie i niektóre leki, na przykład przeciwhistaminowe.'))

# 12, 29, 35: żółtaczka jako mechanizm
i = 'przypadek-zoltaczka'
k[i].update(t='Żółtaczka przy rozbitych płacikach', en='Jaundice in disorganised lobules', str='362, 367, 372',
  kr='Gdy zwłóknienie rozbija układ płacików, hepatocyty tracą właściwe położenie i orientację. Wydalanie bilirubiny do żółci zawodzi i pojawia się żółtaczka, widoczna między innymi jako zażółcenie twardówek (białek oczu).',
  punkty=['hepatocyt ma stronę krwi i stronę żółci', 'zwłóknienie rozbija płaciki i ustawienie komórek', 'bilirubina źle trafia do kanalików → żółtaczka', 'norma bilirubiny: od 0,3 do 1,9 mg/dl', 'może rosnąć także aktywność AST'],
  tab=[['Żółtaczka', 'Co zawodzi'], ['noworodków', 'słabo rozwinięta siateczka gładka'], ['przy rozbitych płacikach', 'położenie i orientacja hepatocytów']])
wi(i, ('Po co hepatocytowi kierunek', 'Hepatocyt ma dwie różne strony. Tą zwróconą do sinusoidu pobiera bilirubinę, która przypływa z albuminą. Drugą, stykającą się z sąsiednim hepatocytem, oddaje do kanalika gotowy glukuronian. Komórka musi więc leżeć we właściwym miejscu blaszki i być właściwie ustawiona.'),
  ('Co robi zwłóknienie', 'Nadmiar tkanki łącznej burzy układ płacików. Hepatocyty tracą swoje miejsce i orientację, więc droga od krwi do kanalika się rwie. Żółtaczka może powstać już przez samo nieprawidłowe wydalanie glukuronianu bilirubiny, a nie tylko wtedy, gdy glukuronian w ogóle nie powstaje.'),
  ('Co widać', 'Zażółcone wydają się twardówki. W surowicy przybywa bilirubiny (prawidłowo jest jej od 0,3 do 1,9 mg/dl), a w badaniach może być też podwyższona aktywność aminotransferazy AST.'),
  (SZ, 'O żółtaczce decyduje tu ustawienie hepatocytów, a nie żył środkowych, komórek Kupffera, przestrzeni okołozatokowych czy połączeń sinusoidów. Porównaj z noworodkiem: u niego zawodzi słabo rozwinięta siateczka gładka, czyli sprzęganie, a tutaj architektura. Objaw jest ten sam, ale przyczyna inna, i właśnie o tę różnicę najłatwiej zapytać. Pobieranie bilirubiny należy do strony sinusoidalnej, a oddawanie do szczytowej.'))
f['GH-196'].update(fakt='Przy zwłóknieniu i rozbitych płacikach mogą być podwyższone AST i bilirubina, a twardówki wydają się zażółcone.')
f['GH-197'].update(waga=2, fakt='Prawidłowe stężenie bilirubiny w surowicy: 0,3–1,9 mg/dl.')
f['GH-252']['waga'] = 2
k['zoltaczka-noworodka'].setdefault('polacz', [])

# 30, 44: von Gierke bez przepisanego przypadku
i = 'przypadek-gierke'
k[i].update(t='Choroba von Gierkego: coraz więcej glikogenu')
sek(i, 'Dziecko', 'Hepatocyt pobiera glukozę z przestrzeni okołozatokowej i odkłada ją w ziarnach glikogenu tylko na pewien czas. Gdy organizm potrzebuje cukru, proces się odwraca. W cytoplazmie takie ziarna to drobne, elektronowo gęste skupiska.', 'Magazyn w normie')
sek(i, 'Brakujący enzym', 'W chorobie von Gierkego niedobór dotyczy jednego enzymu, a jest nim glukozo-6-fosfataza. Nazwę enzymu trzeba znać dokładnie, bo w pytaniu łatwo ją podmienić na katalazę z peroksysomów albo transferazę glukuronylową z siateczki gładkiej.')
sek(i, 'Co się gromadzi', 'W miarę trwania choroby w hepatocytach przybywa ziaren glikogenu. Powiększają się wątroba i nerki, a we krwi cukru jest za mało (hipoglikemia). U chorego dziecka widać też zahamowany wzrost i zaburzony rozwój. Przybywa więc tego, co normalnie odkłada się tylko na pewien czas.', 'Skutki')

# ================= PYTANIA =================
# ---- 36: wzorzec E/F, 4, 24, 46
q = p['watroba-1']; q['ef'][1] = NIE
kol('przewody-lacza-sie-1', 'Z jakich komórek pochodzi większość złośliwych nowotworów wątroby?',
  [('Z hepatocytów lub komórek Kupffera.', False, 'drugim źródłem są cholangiocyty.'), ('Z hepatocytów lub cholangiocytów.', True, 'to dwa główne źródła.'), ('Z cholangiocytów lub komórek Ito.', False, 'pierwszym źródłem są hepatocyty.'), ('Wyłącznie z hepatocytów.', False, 'także z cholangiocytów przewodów wątrobowych.')],
  [para('AC'), para('BD')], [189])
kol('przewody-lacza-sie-2', 'Które przewody żółciowe opuszczają wątrobę?',
  [('Okołopłacikowe.', False, 'biegną tuż wokół płacika.'), ('Międzypłacikowe.', False, 'biegną między płacikami, w głębi narządu.'), ('Pęcherzykowy i żółciowy wspólny.', False, 'one leżą już poza wątrobą.'), ('Prawy i lewy wątrobowy.', True, 'do nich zbiega się sieć mniejszych przewodów.')],
  [para('AB'), NIE], [104, 203])
q = p['przewody-lacza-sie-3']; q['str'] = k['przewody-lacza-sie']['str']
# ---- 40, 24
kol('miedzyplacikowe-1', 'Które zdanie o przewodzie żółciowym międzypłacikowym jest prawdziwe?',
  [('Ma cholangiocyty płaskie i wyraźną pochewkę z tkanki łącznej.', False, 'są sześcienne lub walcowate.'), ('Ma cholangiocyty sześcienne lub walcowate, ale nie ma pochewki.', False, 'pochewka jest wyraźna.'), ('Ma cholangiocyty sześcienne lub walcowate i pochewkę z mięśni gładkich.', False, 'pochewka jest z tkanki łącznej.'), ('Ma cholangiocyty sześcienne lub walcowate i pochewkę z tkanki łącznej.', True, 'to dwie jego cechy.')],
  [para('BC'), NIE], [102, 103], 3)
ocen('miedzyplacikowe-3', 'Przewody żółciowe międzypłacikowe:',
  [('W jednej przestrzeni wrotnej leży ich zwykle 3–6.', False, 'jeden lub dwa; 3–6 to liczba przestrzeni wrotnych.'), ('Przyjmują żółć z przewodów okołopłacikowych.', True, 'a te z kanalików Heringa.'), ('Leżą w blaszkach, między dwoma hepatocytami.', False, 'tam leżą kanaliki żółciowe.'), ('Oddają żółć do przewodów wyższego rzędu.', True, 'sieć zbiega się ku wyjściu.')], [45, 195, 203])
kol('komorki-macierzyste-1', 'Gdzie leżą komórki owalne wątroby?',
  [('Między cholangiocytami kanalików Heringa.', True, 'w pobliżu przestrzeni wrotnych.'), ('Między śródbłonkiem sinusoidu a hepatocytami.', False, 'tam leżą komórki Ito.'), ('W wyściółce sinusoidów.', False, 'tam leżą komórki Kupffera.'), ('W pobliżu przestrzeni wrotnych.', True, 'na obwodzie płacika.')],
  [para('AD'), para('BC')], [184], 1)
p['hering-2'].update(p='Ułóż odcinki w kierunku odpływu żółci.', odp=['Kanalik żółciowy.', 'Kanalik Heringa.', 'Przewód okołopłacikowy.', 'Przewód międzypłacikowy.', 'Prawy lub lewy przewód wątrobowy.'], ok=[0, 1, 2, 3, 4], dlaczego=['Od szczeliny między hepatocytami, przez Heringa i okolicę płacika, ku wyjściu z wątroby.'], trud=2, fakty=['GH-099', 'GH-101', 'GH-145', 'GH-195'])
# ---- 48 triada
p['triada-1'].update(p='Co leży w przestrzeni wrotnej, ale NIE należy do triady?', odp=['przewód żółciowy międzypłacikowy', 'naczynie limfatyczne', 'tętnica międzypłacikowa', 'żyła międzypłacikowa'],
  dlaczego=['Należy do triady.', 'Nie należy: leży obok niej.', 'Należy do triady.', 'Należy do triady.'], trud=2, fakty=['GH-043', 'GH-044', 'GH-047'])
kol('triada-2', 'Przewody żółciowe w jednej triadzie:',
  [('Jest ich 3–6, z nabłonkiem sześciennym.', False, '3–6 to liczba przestrzeni wrotnych płacika.'), ('Jest ich 1–2, z nabłonkiem płaskim.', False, 'nabłonek jest sześcienny.'), ('Jest ich 1–2, z nabłonkiem sześciennym.', True, 'dlatego triada miewa cztery światła.'), ('Jest ich 3–6, z nabłonkiem płaskim.', False, 'błędna jest i liczba, i nabłonek.')],
  [para('AD'), NIE], [45], 3)
ocen('triada-3', 'Triada i jej sąsiedztwo:',
  [('Triada może mieć więcej niż trzy światła.', True, 'bywają w niej dwa przewody żółciowe.'), ('Włókna nerwowe są jednym z trzech elementów triady.', False, 'leżą obok, w tej samej tkance łącznej.'), ('Tętnica i żyła międzypłacikowa oddają krew do sinusoidów.', True, 'krótkimi odgałęzieniami.'), ('Przewód żółciowy triady doprowadza żółć do płacika.', False, 'odprowadza ją na zewnątrz.')], [45, 46, 47, 51])
# ---- 50 krew, zatoki, Kupffer
ocen('krew-watroby-2', 'Przepływ krwi przez płacik:',
  [('Tętnica wątrobowa daje ok. 25% krwi.', True, 'i dostarcza tlen.'), ('Kierunek przepływu w pełni tłumaczy różnice między hepatocytami.', False, 'tłumaczy je tylko częściowo.'), ('Toksyny z jelit trafiają najpierw do hepatocytów centralnych.', False, 'najpierw do obwodowych.'), ('Żyła wrotna zbiera krew także ze śledziony.', True, 'oraz z żołądka i jelit.')], [19, 20, 77, 78, 79])
kol('zatoki-1', 'Czym sinusoid różni się od kanalika żółciowego?',
  [('Sinusoid leży w blaszce hepatocytów, a kanalik między blaszkami.', False, 'jest odwrotnie.'), ('Sinusoid uszczelniają obwódki zamykające, a kanalik jest porowaty.', False, 'obwódki ma kanalik, porowaty jest sinusoid.'), ('Sinusoid ma śródbłonek, a kanalik nie ma własnych komórek.', True, 'kanalik ograniczają błony hepatocytów.'), ('W sinusoidzie płynie się ku środkowi płacika, w kanaliku ku obwodowi.', True, 'krew i żółć płyną przeciwnie.')],
  [para('CD'), NIE], [49, 54, 77, 87], 3)
rozn('zatoki-2', 'Sinusoid czy kanalik żółciowy?', ['sinusoid', 'kanalik żółciowy'],
  [('Miesza się w nim krew żylna z tętniczą.', 0, 'Dopływają obie krótkimi odgałęzieniami.'), ('Biegnie wewnątrz blaszki hepatocytów.', 1, 'Leży na styku dwóch komórek.'), ('Tworzy sieć łączących się kanałów.', 2, 'Obie drogi tworzą sieci.'), ('Do wnętrza sterczą mikrokosmki hepatocytów.', 1, 'Mikrokosmki od strony krwi leżą w przestrzeni Dissego.'), ('Kończy się w żyle środkowej.', 0, 'Żółć płynie w stronę przeciwną.')], [49, 50, 52, 53, 90, 96])
p['zatoki-3'].update(p='Której komórki NIE ma w ścianie sinusoidu ani w przestrzeni Dissego?', dlaczego=['Leży w przestrzeni Dissego.', 'Tworzy wyściółkę.', 'Nie ma jej tam: leży w kanalikach Heringa.', 'Leży w wyściółce.'], str='361–362, 367–368', fakty=['GH-061', 'GH-184'])
for x in ('zatoki-3',): p[x]['odp'] = ['komórki gwiaździstej (Ito)', 'komórki śródbłonka', 'komórki owalnej', 'komórki Kupffera']
kol('kupffer-1', 'Które zdanie o komórkach Kupffera jest prawdziwe?',
  [('Leżą w wyściółce sinusoidów i magazynują witaminę A.', False, 'witaminę A mają komórki Ito.'), ('Leżą w przestrzeni Dissego i prezentują antygeny.', False, 'leżą w wyściółce sinusoidów.'), ('Leżą w przestrzeni Dissego i fagocytują erytrocyty.', False, 'leżą w wyściółce sinusoidów.'), ('Leżą w wyściółce kanalików Heringa i fagocytują erytrocyty.', False, 'w kanalikach Heringa są komórki owalne.')],
  [para('BC'), NIE], [62, 65])
# ---- 36 placik, strefa, żyła środkowa, 49
kol('placik-1', 'Co jest prawdą o modelu płacika klasycznego?',
  [('Opiera się na spływie żółci do przestrzeni wrotnej.', False, 'to płacik czynnościowy.'), ('W jego środku leży triada wątrobowa.', False, 'w środku jest żyła środkowa.'), ('Podkreśla zewnątrzwydzielniczą czynność hepatocytów.', False, 'podkreśla wewnątrzwydzielniczą.'), ('Opiera się na gradiencie tlenu.', False, 'to gronko wątrobowe.')],
  [para('AC'), NIE], [158, 159])
kol('strefa-1-1', 'Które zdanie o strefie I gronka jest prawdziwe?',
  [('Dostaje najwięcej tlenu, ale najmniej składników odżywczych.', False, 'ma najwięcej i tlenu, i składników.'), ('Leży najbliżej tętniczki międzypłacikowej.', True, 'to hepatocyty okołowrotne.'), ('W patologii pierwsza gromadzi tłuszcz.', False, 'pierwsza jest strefa III.'), ('Najłatwiej pełni funkcje wymagające tlenu.', True, 'na przykład syntezę białek.')],
  [para('AC'), para('BD')], [165, 166, 80], 3)
kol('zyla-srodkowa-1', 'Które zdanie o żyle środkowej jest prawdziwe?',
  [('Jej śródbłonek podtrzymuje gruba warstwa tkanki łącznej.', False, 'warstwa jest bardzo cienka.'), ('Ma mniej kolagenu niż sinusoidy.', False, 'ma go więcej.'), ('Ma więcej kolagenu niż sinusoidy.', True, 'choć jej ściana też jest cienka.'), ('Biegnie razem z tętniczką i przewodem żółciowym.', False, 'te leżą na obwodzie płacika.')],
  [para('AC'), para('BD')], [74, 94], 3)
ocen('zyla-srodkowa-3', 'Żyła środkowa i jej ściana:',
  [('Pod śródbłonkiem leży tylko bardzo cienka warstwa tkanki łącznej.', True, 'i to włóknistej.'), ('Otacza ją taka sama pochewka jak przewód międzypłacikowy.', False, 'wyraźną pochewkę ma przewód żółciowy.'), ('Sinusoidy uchodzą do niej z jednej strony.', False, 'uchodzą ze wszystkich kierunków.'), ('Z wielu żył środkowych powstają co najmniej dwie żyły wątrobowe.', True, 'najpierw łączą się w coraz większe.')], [74, 75])
# ---- 51, 36 regeneracja
kol('regeneracja-1', 'Na czym polega rozrost kompensacyjny wątroby?',
  [('Na podziałach komórek owalnych w kanalikach Heringa.', False, 'to odrębna, dodatkowa rezerwa.'), ('Na mitozach pozostałych zdrowych hepatocytów.', True, 'dzięki nim masa tkanki zostaje utrzymana.'), ('Na przemianie komórek Ito w hepatocyty.', False, 'komórki Ito stają się miofibroblastami.'), ('Na podziałach samych cholangiocytów.', False, 'dzielą się hepatocyty.')],
  [para('AB'), NIE], [179, 183])
kol('regeneracja-3', 'Kto odzyskuje pełną czynność wątroby po przeszczepie płata od żyjącego krewnego?',
  [('Tylko dawca.', False, 'biorca także.'), ('Tylko biorca.', False, 'dawca także.'), ('Zarówno dawca, jak i biorca.', True, 'wątroba silnie się regeneruje.'), ('Biorca w pełni, a dawca tylko częściowo.', False, 'dawca także w pełni.')],
  [para('AD'), NIE], [182, 178])
# ---- 38, 37, 39
kol('marskosc-1', 'Które zdanie o marskości wątroby jest prawdziwe?',
  [('Pojawia się późno, a włóknienie wychodzi poza przestrzenie wrotne.', True, 'i może zaburzyć architekturę wątroby.'), ('Pojawia się późno, a włóknienie zostaje w przestrzeniach wrotnych.', False, 'włóknienie wychodzi poza nie.'), ('Pojawia się późno, a mnożą się fibroblasty i komórki Kupffera.', False, 'mnożą się fibroblasty i komórki gwiaździste.'), ('Pojawia się późno, a mnożą się fibroblasty i komórki gwiaździste.', True, 'dzieje się to poza przestrzeniami wrotnymi.')],
  [para('AD'), NIE], [3, 4], 3)
kol('wymiana-1', 'Które zdanie o powierzchniach hepatocytu jest prawdziwe?',
  [('Mniejsza, szczytowa wydziela białka osocza.', False, 'szczytowa wydziela żółć.'), ('Większa, podstawno-boczna wydziela białka osocza.', True, 'jest zwrócona do sinusoidu.'), ('Mniejsza, sinusoidalna wydziela żółć.', False, 'sinusoidalna jest większa i zwrócona do krwi.'), ('Mniejsza, szczytowa tworzy kanalik żółciowy.', True, 'razem z powierzchnią sąsiedniego hepatocytu.')],
  [para('AC'), para('BD')], [82, 83, 84], 3)
kol('hepatocyt-wnetrze-2', 'Jaka jest cytoplazma hepatocytu w rutynowym barwieniu?',
  [('Kwasochłonna, uboga w mitochondria.', False, 'mitochondriów jest dużo.'), ('Zasadochłonna, bogata w mitochondria.', False, 'jest kwasochłonna.'), ('Kwasochłonna, bogata w mitochondria.', True, 'RER dodaje miejscami zasadochłonności.'), ('Zasadochłonna, uboga w mitochondria.', False, 'jest kwasochłonna i ma ich dużo.')],
  [para('BD'), NIE], [35], 3)
rozn('hepatocyt-wnetrze-4', 'Hepatocyt czy komórka Ito?', ['hepatocyt', 'komórka Ito'],
  [('Duża, sześcienna lub wielościenna, nabłonkowa.', 0, 'Tak wygląda hepatocyt.'), ('Mezenchymalna.', 1, 'Hepatocyt jest nabłonkowy.'), ('Buduje nieregularne, rozgałęzione blaszki.', 0, 'Biegną promieniście względem żyły środkowej.'), ('Przechowuje lipidy w kroplach.', 2, 'Hepatocyt triglicerydy, Ito witaminę A.')], [33, 40, 68, 69], 2, '360, 362–363, 365–366')
usun('hepatocyty-1', 'hepatocyty-2', 'hepatocyty-3')
# ---- 36, 34 śródbłonek, stłuszczenie
kol('srodblonek-okienka-1', 'Co pozwala osoczu wypełnić przestrzeń Dissego?',
  [('Porowaty, nieciągły śródbłonek sinusoidu.', True, 'osocze przechodzi przez okienka i przerwy.'), ('Pompy Na+ w błonie hepatocytu.', False, 'osocze przechodzi przez porowatą ścianę.'), ('Skurcz komórek Ito.', False, 'decyduje budowa śródbłonka.'), ('Obwódki zamykające między hepatocytami.', False, 'one uszczelniają kanaliki żółciowe.')],
  [para('AC'), para('BD')], [54, 57])
q = p['glikogen-1']; q['ef'] = [para('BC'), NIE]; q['ok'] = 4; q['dlaczego'][4:] = ['Prawda: poprawne są właśnie zdania B i C.', 'Fałsz: poprawna jest odpowiedź E.']
ocen('glikogen-2', 'Stłuszczenie wątroby:',
  [('Tłuszcz gromadzi się najpierw w hepatocytach strefy I.', False, 'najpierw w strefie III.'), ('Najczęściej występuje przy alkoholizmie lub otyłości.', True, 'choć przyczyn jest wiele.'), ('Triglicerydy gromadzą się wtedy w komórkach Ito.', False, 'gromadzą się w hepatocytach.'), ('Oznacza duże, a nie małe kropelki lipidów.', True, 'małe to zwykły, czasowy zapas.')], [154, 155, 169], 2, '366–367')
q = p['srodblonek-okienka-2']; q['odp'][0] = 'Szczelnie oddziela osocze od hepatocytów.'; q['ok'][0] = False; q['dlaczego'][0] = 'Fałsz: osocze styka się z nimi bezpośrednio.'; q['fakty'] = ['GH-054', 'GH-055', 'GH-056', 'GH-059']
# ---- 17, 10, 16
kol('gwiazdziste-4', 'Ile macierzy wytwarzają komórki Ito w zdrowej wątrobie i po co?',
  [('Bardzo mało; wzmacnia ścianę sinusoidu.', True, 'nadmiar pojawia się dopiero w chorobie.'), ('Bardzo dużo; wzmacnia ścianę sinusoidu.', False, 'jest jej bardzo mało.'), ('Bardzo mało; uszczelnia kanalik żółciowy.', False, 'kanalik uszczelniają obwódki zamykające.'), ('Bardzo dużo; wypełnia przestrzeń Dissego.', False, 'tak bywa dopiero w zwłóknieniu.')],
  [para('BD'), NIE], [127, 71], 3)
p['rer-3']['dlaczego'][3] = 'Prawda: często silniejszą przy przestrzeniach wrotnych.'
kol('ser-4', 'Co dzieje się z kwasami żółciowymi pobranymi z przestrzeni Dissego?',
  [('Przerabia je RER, potem trafiają do kanalików.', False, 'przerabia je siateczka gładka.'), ('Przerabia je SER, potem wracają do krwi.', False, 'są wydzielane do kanalików.'), ('Przerabia je SER, potem trafiają do kanalików.', True, 'tak samo jak bilirubina i toksyny.'), ('Przerabiają je peroksysomy, potem trafiają do kanalików.', False, 'przerabia je siateczka gładka.')],
  [para('AD'), NIE], [140], 3, '366')
# ---- 27, 36 kanalik
ocen('kanalik-zolciowy-2', 'Kanaliki żółciowe:',
  [('Hepatocyty przy nich łączą także desmosomy.', True, 'obok obwódek zamykających.'), ('Powierzchnię powiększają im fałdy śródbłonka.', False, 'robią to krótkie mikrokosmki hepatocytów.'), ('Ich sieć kończy się w pobliżu żyły środkowej.', False, 'kończy się przy przestrzeniach wrotnych.'), ('To najdrobniejszy odcinek dróg żółciowych.', True, 'dalsze odcinki są coraz większe.')], [85, 90, 96, 98])
kol('kanalik-zolciowy-3', 'Które zdanie o budowie kanalika żółciowego jest prawdziwe?',
  [('Ma wyściółkę z sześciennych cholangiocytów.', False, 'taką ma dopiero kanalik Heringa.'), ('Do światła sterczą mikrokosmki cholangiocytów.', False, 'to mikrokosmki hepatocytów.'), ('Tworzy go rowek w jednym hepatocycie, przykryty śródbłonkiem.', False, 'rowki mają dwa hepatocyty.'), ('Tworzą go rowki na szczytowych powierzchniach dwóch hepatocytów.', True, 'leżą naprzeciw siebie.')],
  ['wszystkie są poprawne', NIE], [86, 90], 3)
# ---- 45
rozn('zolc-z-ser-3', 'Skąd hepatocyt ma składnik żółci?', ['synteza w SER', 'pobranie z osocza'],
  [('Tak powstaje tylko część składników.', 0, 'Sam hepatocyt wytwarza mniejszość.'), ('Tak pochodzi większość składników.', 1, 'Bierze je z przestrzeni okołozatokowej.'), ('Potem składnik szybko trafia do kanalika.', 2, 'Dotyczy to wszystkich składników.'), ('Składnik wchodzi od strony mikrokosmków przestrzeni Dissego.', 1, 'To strona zwrócona do krwi.')], [112, 113], 2, '365–366')
# ---- 43
ocen('zoltaczka-noworodka-3', 'Skąd bierze się żółtaczka i jak działa naświetlanie:',
  [('Żółtaczkę daje też nieprawidłowe wydalanie gotowego glukuronianu.', True, 'nie tylko brak jego wytwarzania.'), ('Światło przyspiesza sprzęganie w siateczce gładkiej.', False, 'zmienia bilirubinę niesprzężoną, omijając sprzęganie.'), ('Fotoizomer wydalają głównie drogi żółciowe.', False, 'mogą go wydalić nerki.'), ('Stosuje się niebieskie światło zwykłych świetlówek.', True, 'nie potrzeba specjalnego źródła.')], [174, 176, 177])
# ---- 29, 35 żółtaczka
kol('przypadek-zoltaczka-1', 'Dlaczego rozbicie budowy płacików może dać żółtaczkę?',
  [('Komórki Kupffera przestają sprzęgać bilirubinę.', False, 'sprzęgają ją hepatocyty.'), ('Komórki Ito przestają wydzielać bilirubinę.', False, 'wydzielają ją hepatocyty.'), ('Hepatocyty tracą właściwe położenie i orientację.', True, 'więc źle oddają bilirubinę do kanalików.'), ('Żyły środkowe przestają zbierać żółć.', False, 'żyły środkowe zbierają krew.')],
  [para('AB'), NIE], [196, 198])
rozn('przypadek-zoltaczka-2', 'Która żółtaczka?', ['noworodków', 'przy rozbitych płacikach'],
  [('Zawodzi słabo rozwinięta siateczka gładka.', 0, 'Brakuje sprzęgania.'), ('Zawodzi ustawienie hepatocytów.', 1, 'Komórki tracą orientację.'), ('W tle jest zwłóknienie wątroby.', 1, 'Rozbija ono płaciki.'), ('We krwi jest za dużo bilirubiny.', 2, 'To wspólna cecha.'), ('Pomaga niebieskie światło.', 0, 'Powstaje rozpuszczalny fotoizomer.')], [175, 176, 196, 198])
ocen('przypadek-zoltaczka-3', 'Droga bilirubiny przez hepatocyt:',
  [('Komórka pobiera ją od strony sinusoidu.', True, 'przypływa związana z albuminą.'), ('Sprzęga ją siateczka szorstka.', False, 'robi to siateczka gładka.'), ('Gotowy glukuronian wraca do sinusoidu.', False, 'trafia do kanalika żółciowego.'), ('Żółtaczkę może dać samo złe wydalanie glukuronianu.', True, 'nawet gdy sprzęganie zachodzi.')], [198, 174, 137, 173])
# ---- 30, 44 Gierke
kol('przypadek-gierke-1', 'Do czego prowadzi niedobór glukozo-6-fosfatazy?',
  [('Przybywa glikogenu, a cukru we krwi jest za dużo.', False, 'we krwi jest go za mało.'), ('Przybywa triglicerydów, a cukru we krwi jest za mało.', False, 'gromadzi się glikogen.'), ('Ubywa glikogenu, a cukru we krwi jest za mało.', False, 'glikogenu przybywa.'), ('Przybywa glikogenu, a cukru we krwi jest za mało.', True, 'to choroba von Gierkego.')],
  [para('BC'), NIE], [199, 200, 201])
ocen('przypadek-gierke-2', 'Choroba von Gierkego:',
  [('Powiększona jest wątroba, a nerki są prawidłowe.', False, 'powiększone są też nerki.'), ('Brakuje transferazy glukuronylowej.', False, 'brakuje glukozo-6-fosfatazy.'), ('Wzrost dziecka jest zahamowany.', True, 'zaburzony jest też rozwój.'), ('Glikogenu przybywa w miarę trwania choroby.', True, 'gromadzi się w hepatocytach.')], [199, 200, 201])
rozn('przypadek-gierke-3', 'Co gromadzi się w hepatocytach?', ['choroba von Gierkego', 'stłuszczenie'],
  [('Ziarna glikogenu.', 0, 'To zapas glukozy.'), ('Duże krople triglicerydów.', 1, 'To cecha stłuszczenia.'), ('Przyczyną jest brak jednego enzymu.', 0, 'Glukozo-6-fosfatazy.'), ('Często towarzyszy alkoholizmowi lub otyłości.', 1, 'To najczęstsze tło stłuszczenia.'), ('Nadmiar odkłada się w cytoplazmie hepatocytów.', 2, 'W obu przypadkach.')], [201, 154, 155], 2, '366–367, 372')
# ---- 4, 33: drzewo żółciowe usunięte z kartą; 13, 41, 42, 47: przewody poza wątrobą
usun('drogi-zolciowe-1', 'drogi-zolciowe-2', 'drogi-zolciowe-3', 'przewod-pecherzykowy-1', 'przewod-pecherzykowy-2', 'przewod-pecherzykowy-3')
p['przewod-zolciowy-2']['dlaczego'][0] = 'Prawda: obie warstwy są skąpe.'
kol('przewod-zolciowy-3', 'Gdzie w drogach poza wątrobą leżą gruczoły śluzowe?',
  [('Na całej długości przewodu pęcherzykowego.', False, 'tylko w niektórych jego obszarach.'), ('W niektórych obszarach przewodu wątrobowego wspólnego.', False, 'opisuje się je w pęcherzykowym.'), ('W niektórych obszarach przewodu pęcherzykowego.', True, 'to jego wyróżnik.'), ('Na całej długości przewodu żółciowego wspólnego.', False, 'opisuje się je w pęcherzykowym.')],
  [para('AB'), NIE], [208], 3)
# ---- 26 pęcherzyk
kol('pecherzyk-sciana-1', 'Co okrywa pęcherzyk żółciowy z zewnątrz?',
  [('Przydanka na całej powierzchni.', False, 'na odsłoniętej powierzchni jest surowicza.'), ('Od strony wątroby surowicza, na odsłoniętej powierzchni przydanka.', False, 'jest odwrotnie.'), ('Od strony wątroby podśluzówka, na odsłoniętej powierzchni surowicza.', False, 'od strony wątroby jest przydanka.'), ('Od strony wątroby przydanka, na odsłoniętej powierzchni surowicza.', True, 'okrywa zależy od sąsiedztwa.')],
  [para('AC'), NIE], [216, 234], 3, '369–370')
# ---- 18, 31 nabłonek pęcherzyka
p['pompy-sodowe-2'].update(odp=['Pompy wyrzucają Na+ przez błonę podstawno-boczną.', 'Woda podąża biernie do przestrzeni między komórkami.', 'Włośniczki blaszki właściwej zabierają wodę.', 'Żółć w pęcherzyku jest bardziej stężona.'], ok=[0, 1, 2, 3], dlaczego=['Najpierw czynny sód, potem bierna woda, na końcu naczynia.'], trud=2, fakty=['GH-220', 'GH-221', 'GH-236', 'GH-237'])
for n in (1, 2, 3): p[f'pompy-sodowe-{n}']['str'] = '369–370'
rozn('pompy-sodowe-4', 'Który nabłonek?', ['pęcherzyk żółciowy', 'przewód prążkowany'],
  [('Skutek: lekko hipotoniczna ślina.', 1, 'Ze śliny ubywa sodu.'), ('Skutek: gęstsza żółć.', 0, 'Z żółci ubywa wody.'), ('Fałdy błony podstawno-bocznej i liczne mitochondria.', 2, 'Oba przenoszą jony czynnie.'), ('Duże przestrzenie między komórkami.', 0, 'Spływa nimi woda.')], [219, 258, 259], 2, '354, 369–370')
usun('przestrzenie-miedzykomorkowe-1', 'przestrzenie-miedzykomorkowe-2', 'przestrzenie-miedzykomorkowe-3')
# ---- 25 bańka
p['banka-3']['p'] = 'Bańka wątrobowo-trzustkowa i jej okolica:'
p['banka-3']['odp'][3] = 'Zwieracz tworzą mięśnie w brodawce dwunastniczej.'; p['banka-3']['dlaczego'][3] = 'Prawda: mięśniówka grubieje już w pobliżu dwunastnicy.'
p['banka-3']['fakty'] = ['GH-233', 'GH-264', 'GH-232', 'GH-211']
# ---- 28, 44 ślinianka
kol('przypadek-slinianka-1', 'Przewody prążkowane przestają działać, a pęcherzyki pracują dalej. Co zmienia się w ślinie?',
  [('Zostaje w niej więcej Na+.', True, 'przewody go nie odzyskują.'), ('Zostaje w niej mniej Na+.', False, 'nikt go nie odzyskuje, więc zostaje.'), ('Znika z niej α-amylaza.', False, 'dają ją pęcherzyki.'), ('Znikają z niej białka bogate w prolinę.', False, 'dają je pęcherzyki.')],
  [para('CD'), NIE], [254, 259], 3)
rozn('przypadek-slinianka-3', 'Pęcherzyk przyusznicy czy przewód prążkowany?', ['pęcherzyk', 'przewód prążkowany'],
  [('Wytwarza α-amylazę.', 0, 'To komórki surowicze.'), ('Ma fałdy błony z rzędami mitochondriów.', 1, 'Widać je jako prążki.'), ('Odzyskuje Na+ ze śliny.', 1, 'Ślina staje się lekko hipotoniczna.'), ('Jego utrata oznacza przede wszystkim brak płynu.', 0, 'Pęcherzyki dają wodnistą ślinę.'), ('Może go zniszczyć zapalenie przyusznicy.', 2, 'W biopsji uszkodzone bywa jedno i drugie.')], [253, 258, 259, 260])

# ================= FAKTY I POMINIĘTE, ZAPIS =================
G[:] = [c for c in G if c['id'] != 'k-16-hepatocyty']
HH[:] = [c for c in HH if c['id'] not in ('k-16-drogi-zolciowe', 'k-16-przewod-pecherzykowy', 'k-16-przestrzenie-miedzykomorkowe')]
for m in M: m['fakty'] = [x for x in m['fakty'] if f[x]['karta'] == 'pominięte']
for n, d in zip(PLIKI, (G, HH, P, F, M)):
    (TR / f'{n}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding='utf-8')
print('zapisane')
