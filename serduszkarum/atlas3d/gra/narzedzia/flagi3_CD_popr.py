# -*- coding: utf-8 -*-
# FLAGI3-CD: poprawki z tresc2/flagi3_CD.json. Zawsze liczy od kopii narzedzia/*.przed_flagi3.json (można puścić drugi raz).
import json, re
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
PLIKI = ('karty_C', 'karty_D', 'pytania_CD', 'fakty_CD', 'pominiete_CD')
wcz = lambda n: json.loads((N / f'{n}.przed_flagi3.json').read_text(encoding='utf-8'))
C, D, P, F, M = (wcz(n) for n in PLIKI)
k = {c['id']: c for c in C + D}; p = {q['id']: q for q in P}; f = {x['id']: x for x in F}
def r(i, a, b, pole='wi'):
    assert k[i][pole].count(a) == 1, (i, pole, a, k[i][pole].count(a))
    k[i][pole] = k[i][pole].replace(a, b)
def pk(i, a, b): k[i]['punkty'][k[i]['punkty'].index(a)] = b
def bez(i, naglowek):
    cz = re.split(r'(?m)^(?=## )', k[i]['wi']); no = [x for x in cz if not x.startswith('## ' + naglowek + '\n')]
    assert len(no) == len(cz) - 1, (i, naglowek); k[i]['wi'] = ''.join(no).rstrip() + '\n'
def dz(i, naglowek, t):
    cz = re.split(r'(?m)^(?=## )', k[i]['wi'].rstrip() + '\n\n'); ile = 0
    for n, x in enumerate(cz):
        if x.startswith('## ' + naglowek + '\n'): cz[n] = f'## {naglowek}\n{t}\n\n'; ile += 1
    assert ile == 1, (i, naglowek); k[i]['wi'] = ''.join(cz).rstrip()
SZ = 'Szczegóły na kolokwium'

# ---------- KARTY C ----------
i = 'k-jc-brunner'
dz(i, 'Ujścia', 'Wydzielina płynie małymi przewodami przez blaszkę właściwą. Uchodzą one do krypt jelitowych albo wprost do światła jelita, w przerwach między drobnymi kryptami.')
pk(i, 'Ujścia: przez blaszkę właściwą w okolicę krypt', 'Ujścia: do krypt albo do światła między kryptami')
dz(i, SZ, 'Wydzielina jest wyłącznie śluzowa, bez części surowiczej. Optymalny odczyn dotyczy enzymów trzustki, nie żołądka. Nie myl tych gruczołów z kryptami: krypty tkwią w śluzówce, a płaciki Brunnera w dużej części niżej, za blaszką mięśniową.')

i = 'k-jc-faldy'
bez(i, 'Jedna wyściółka')
dz(i, SZ, 'Fałd buduje błona śluzowa razem z podśluzową, kosmek tylko śluzowa. Rekordzistą w fałdach jest jelito czcze, nie dwunastnica ani kręte. Krypta to prosta cewka, a nie rozgałęziona jak gruczoł Brunnera.')

i = 'k-jc-dokrewne'
r(i, ' Dzięki takiemu układowi porcja hormonu dopasowuje się do tego, co akurat płynie jelitem.', '')
r(i, '## Pod mikroskopem', '## Dwie drogi hormonu\nPeptydy rozchodzą się w płynie zewnątrzkomórkowym. Gdy wnikną do naczyń włosowatych i popłyną z krwią, jest to droga endokrynna. Gdy zwiążą się z receptorami tuż obok, na zakończeniach nerwowych, włóknach mięśni gładkich albo innych komórkach, jest to droga parakrynna.\n\n## Wspólny skutek\nHormony różnych komórek działają zgodnie. Sterują ruchami jelit oraz wydzielaniem enzymów, HCl i żółci, a w mózgu wywołują uczucie sytości.\n\n## Pod mikroskopem')
dz(i, SZ, 'Chemoreceptory są na szczycie, a wydzielanie przy podstawie, nie odwrotnie. Droga parakrynna nie prowadzi przez krew. Typ otwarty nie znaczy, że hormon wpada do światła: tam swój produkt oddaje komórka kubkowa.')
pk(i, 'Śledzi stężenie, np. cukrów', 'Śledzi stężenie, np. cukrów; daje też sytość')
k[i]['punkty'].insert(4, 'Endokrynnie: krew; parakrynnie: nerw, mięsień obok')
k[i]['tab'].append(['Cel', 'narządy przez krew albo sąsiednie komórki', 'powierzchnia nabłonka'])
k[i]['polacz'].remove('k-dwie-drogi')

i = 'k-jc-kosmek-naczynia'
bez(i, 'Na przekroju')
dz(i, SZ, 'Porowate są naczynia krwionośne, a lakteal to naczynie limfatyczne. Rdzeń tworzy tkanka łączna luźna, nie zbita, i wywodzi się z blaszki właściwej, nie z podśluzówki. Mięśnie w nim są gładkie, nie prążkowane.')

i = 'k-jc-blaszka'
bez(i, 'Co jeszcze w niej tkwi')
r(i, 'dzięki czemu wchłanianie idzie sprawniej.', 'dzięki czemu wchłanianie idzie sprawniej. Zarządza nimi splot nerwowy leżący w podśluzówce, czyli splot Meissnera.')
dz(i, SZ, 'Kosmkami rusza mięśniówka samej śluzówki, nie gruba błona mięśniowa. Splot Meissnera (podśluzówkowy) odpowiada za kosmki i odpływ limfy, a splot Auerbacha za perystaltykę. Oba należą do układu autonomicznego.')

i = 'k-jc-enterocyt'
dz(i, SZ, 'Jądro owalne przy podstawie to enterocyt, małe i kuliste to limfocyt. Mucyny uwadniają się w świetle, nie we wnętrzu komórki. Rąbek szczoteczkowy i prążkowany to dwie nazwy tej samej struktury.')

i = 'k-jc-mikrokosmki'
bez(i, 'Po co tyle')
r(i, 'Wewnątrz biegną filamenty aktynowe. Gęsto ustawione obok siebie, tworzą w mikroskopie świetlnym rąbek prążkowany, czyli szczoteczkowy.',
  'Wewnątrz biegną filamenty aktynowe. Gęsto ustawione obok siebie, tworzą w mikroskopie świetlnym rąbek prążkowany, czyli szczoteczkowy, a przy większym powiększeniu lepiej widać poszczególne wypustki. Pokrywa je glikokaliks, przez który składniki odżywcze trafiają do komórki.')
dz(i, SZ, 'Największy mnożnik należy do struktur najmniejszych. Nie pomyl 200 m² powierzchni z 200 milionami mikrokosmków na 1 mm². Liczba 3000 dotyczy jednej komórki, a nie milimetra śluzówki. Mikrokosmek to część komórki, a kosmek to wypustka całej błony śluzowej z naczyniami w środku.')

i = 'k-jc-cukry-bialka'
r(i, ' Dzięki takiemu położeniu enzymów ostatnie cięcie następuje dokładnie tam, gdzie zaraz jest wejście do komórki.', '')
r(i, ' Cały przejazd to jedna trasa: wejście od strony światła, droga przez wnętrze komórki i wyjście po przeciwnej stronie, ku tkance łącznej kosmka.', '')
dz(i, SZ, 'Disacharydazy i peptydazy pochodzą z enterocytów, nie z trzustki. Transport aktywny dotyczy cukrów i aminokwasów, a lipidy wnikają biernie. Wyjście prowadzi przez powierzchnię podstawną, nie przez szczyt.')

i = 'k-jc-tluszcze'
r(i, 'Sole żółciowe (pod ryciną nazwane kwasami żółciowymi)', 'Sole żółciowe (inaczej kwasy żółciowe)')
dz(i, SZ, 'Emulgowanie to nie trawienie: pierwsze robią sole żółciowe, drugie lipazy. Lipazy pochodzą i z żołądka, i z trzustki. Triglicerydy składa siateczka gładka, nie szorstka.')

i = 'k-jc-chylomikrony'
r(i, ' W ten sposób tłuszcz, który wszedł przez szczyt komórki w kawałkach, opuszcza ją złożony na nowo i opakowany jako lipoproteina.', '')
dz(i, SZ, 'Triglicerydy powstają w siateczce gładkiej, a białka otoczki w szorstkiej. Chylomikron wychodzi przez błonę boczną, nie przez szczyt z mikrokosmkami. Nie jest też micelą: micela powstaje w świetle z udziałem soli żółciowych, chylomikron w enterocycie z udziałem apoprotein.')

i = 'k-jc-dwie-drogi'
k[i]['kr'] = 'Glicerol oraz krótkie i średnie kwasy tłuszczowe odpływają z krwią, tak jak cukry i aminokwasy. Chylomikrony idą inaczej: w większości wnikają do lakteala, włosowatego naczynia chłonnego w osi kosmka.'
k[i]['wi'] = ('## Droga krwi\nPorowate naczynia włosowate pod nabłonkiem odbierają cukry i aminokwasy, ale nie tylko. Trafia do nich także część produktów trawienia tłuszczu: glicerol oraz kwasy tłuszczowe o krótkim i średnim łańcuchu.\n\n'
  '## Droga chłonki\nChylomikrony, wyrzucone z boku komórki, trafiają najpierw do szczeliny między enterocytami, a potem do blaszki właściwej. Większość z nich wnika do szerokiego naczynia limfatycznego w środku kosmka, czyli lakteala.\n\n'
  '## Ten sam kosmek\nOba układy naczyń leżą w jednym rdzeniu kosmka, o włos od siebie, lecz zbierają inny ładunek. Dlatego tłuszcz z jednego posiłku odpływa dwiema drogami naraz.\n\n'
  f'## {SZ}\nNie każdy produkt trawienia tłuszczu trafia do chłonki: wyjątkiem są glicerol i krótsze kwasy tłuszczowe. Do lakteali idzie większość chylomikronów, a nie bez wyjątku wszystkie.')
k[i]['punkty'] = ['Do krwi: glicerol, kwasy o krótkim i średnim łańcuchu', 'Do krwi też: cukry proste i aminokwasy', 'Do lakteala: większość chylomikronów', 'Naczynia włosowate porowate, lakteal centralny']

i = 'k-jc-paneth'
r(i, 'defensyny, opisane w podręczniku jako hydrofobowe peptydazy.', 'defensyny, czyli hydrofobowe (odpychające wodę) peptydazy.')
r(i, ' Każde uderzenie trafia więc w osłony drobnoustroju.', '')
dz(i, SZ, 'Wydzielają na powierzchnię, a nie do krwi, więc nie są komórkami dokrewnymi. Leżą pod komórkami macierzystymi, nie nad nimi. Ich ubytek nie zmniejsza ilości śluzu ani trawienia tłuszczów, bo to zadania komórek kubkowych i lipaz.')

dz('k-jc-macierzyste', SZ, 'Podziały odbywają się w kryptach, a złuszczanie na szczytach kosmków, nigdy na odwrót. Gdy wymiana komórek zwalnia, ubywa nabłonka jednowarstwowego walcowatego, bo właśnie taki okrywa kosmki.')

i = 'k-jc-malt'
r(i, ' Komórka M działa tu jak brama, a limfocyty i makrofagi z kieszonki oraz z grudek pod spodem są odbiorcami tego, co przez nią przejdzie.', '')
dz(i, SZ, 'Komórki M leżą głównie w jelicie krętym, co nie znaczy, że wyłącznie tam. Kieszonka jest po stronie podstawno-bocznej, nie szczytowej. Komórka M należy do nabłonka, a nie do grudki.')
k[i]['polacz'] = ['k-ogol-malt', 'k-d-malt', 'k-jc-paneth']

i = 'k-jc-crohn'
r(i, ' Kosmki rozbudowują powierzchnię śluzówki, więc ich utrata oznacza mniejsze pole do pracy.', '')
r(i, 'Przypis tłumacza dodaje, że może trafić na dowolny fragment przewodu pokarmowego.', 'Zmiany mogą jednak objąć dowolny fragment przewodu pokarmowego.')
dz(i, SZ, 'Znany winowajca (gluten) należy do celiakii, nie do choroby Crohna. Słowo „najczęściej” przy jelicie krętym i okrężnicy nie znaczy „wyłącznie”. W celiakii uszkodzone są enterocyty, a w chorobie Crohna nadmiernie czynne są limfocyty.')

# ---------- KARTY D ----------
i = 'k-d-tab-cienkie'
k[i]['wi'] = ('## Co rozróżnia\nTrzy odcinki mają w większości wspólne cechy, dlatego szuka się dodatku w śluzówce i podśluzówce. Gruczoły śluzowe w podśluzówce oznaczają dwunastnicę, duże skupiska grudek chłonnych jelito kręte. Gdy nie ma ani jednego, ani drugiego, a fałdy są okazałe, najpewniej oglądasz jelito czcze.\n\n'
  '## Co nie pomaga\nBłona mięśniowa nie ma cech różnicujących w żadnym z odcinków. Z zewnątrz wszędzie przeważa błona surowicza. W podśluzówce zawsze biegną większe naczynia krwionośne i liczne drenujące naczynia chłonne. Kosmki oraz krypty z komórkami Panetha też są wspólne.\n\n'
  f'## {SZ}\nW podśluzówce jelita krętego kępki Peyera są możliwe, ale nie pewne. Ich brak na skrawku nie wyklucza więc jelita krętego. Jelito czcze wyróżnia fałd, nie gruczoł.')

i = 'k-d-sluzowka'
r(i, 'Jest za to szersze.', 'Jest za to szersze: ma 6–7 cm średnicy.')
dz(i, SZ, 'Większe fałdy ma tylko odbytnica, ale kosmków nie ma nawet ona. Gruczoły są proste, nie rozgałęzione. Płytkie fałdy okrężnicy to nie to samo co fałdy okrężne jelita cienkiego.')

i = 'k-d-malt'
r(i, '## Powód\nPodręcznik wiąże to bogactwo z liczną populacją bakterii, które żyją w świetle jelita grubego.', '## Powód\nTo bogactwo wiąże się z liczną populacją bakterii, które żyją w świetle jelita grubego.')
r(i, '## Na preparacie', '## Wyrostek robaczkowy\nWchłania minimalnie, ale stanowi istotną część tkanki MALT.\n\n## Na preparacie')
dz(i, SZ, 'Grudki często, choć nie zawsze, schodzą do podśluzówki. Komórki M i kępki Peyera kojarz z jelitem krętym, a nie z okrężnicą.')
k[i]['punkty'].append('Wyrostek: wchłania minimalnie, ważny dla MALT')
k[i]['polacz'] = ['k-ogol-malt', 'k-jc-malt', 'k-boch-d-wyrostek']
k[i]['zast'] += k['k-d-wyrostek']['zast']

i = 'k-d-tasmy'
bez(i, 'Trzy znaki z zewnątrz')
dz(i, SZ, 'Taśmy to warstwa zewnętrzna, podłużna, nie okrężna. Zbudowane są z mięśni gładkich, nie prążkowanych. Leżą w błonie mięśniowej, a przyczepki sieciowe to tłuszcz na surowiczej.')

i = 'k-d-gruczoly'
pk(i, 'Panetha nie są tu wymieniane', 'Komórki Panetha: cecha krypt jelita cienkiego')
k[i]['tab'][2] = ['Komórki Panetha', 'na dnie', 'poza typowym składem']
dz(i, SZ, 'Komórki macierzyste są w dolnej jednej trzeciej gruczołu, nie przy ujściu; w krypcie jelita cienkiego leżą powyżej komórek Panetha. Komórek kubkowych przybywa ku końcowi przewodu, nie ubywa.')

i = 'k-d-kolonocyt'
k[i]['kr'] = 'Kolonocyt aktywnie pompuje sód przez swoją powierzchnię boczno-podstawną, a woda podąża za nim biernie. Ślady tego ruchu to poszerzone szczeliny między komórkami. Po nich i po krótkich mikrokosmkach odróżnisz go od enterocytu.'
k[i]['wi'] = ('## Kolejność\nNajpierw komórka aktywnie przerzuca sód przez boki i podstawę. Dopiero za nim przemieszcza się woda, już bez nakładu energii, czyli biernie. Kiedy okrężnica nie odbiera wody z kału, pojawia się biegunka.\n\n'
  '## Ślady w mikroskopie\nPrzestrzenie między sąsiednimi komórkami są rozepchnięte, a wsunięte w siebie palczaste wypustki błon bocznych wyglądają jak splecione palce. To znak intensywnego przenoszenia płynu. Na szczycie komórki mają krótkie, nieregularne mikrokosmki.\n\n'
  f'## {SZ}\nAktywny jest transport sodu, a nie samej wody. Pompowanie dotyczy powierzchni boczno-podstawnej, nie szczytowej. Uporządkowany rąbek z enzymami to znak enterocytu, nie kolonocytu.')
k[i]['tab'] = [['Cecha', 'Enterocyt', 'Kolonocyt'], ['Gdzie siedzi', 'na kosmkach jelita cienkiego', 'w gruczołach i na powierzchni jelita grubego'], ['Mikrokosmki', 'gęsty, uporządkowany rąbek', 'krótkie, nieregularne'],
  ['Znak', 'glikokaliks z disacharydazami i peptydazami', 'poszerzone szczeliny boczne z wypustkami'], ['Główny ładunek', 'cukry, aminokwasy, lipidy', 'woda i elektrolity']]
k[i]['str'] = '337, 342, 346'
k[i]['polacz'] = ['k-d-gruczoly', 'k-jc-enterocyt', 'k-jc-cukry-bialka']
k[i]['zast'] += ['k-d-kolonocyt-enterocyt']

i = 'k-d-rak'
r(i, ' Kolejność jest więc taka: najpierw polip, potem rak, dlatego polipów się szuka.', '')
dz(i, SZ, 'Rak jest gruczolakorakiem, a polip, z którego wyrasta, zmianą łagodną. Typowe miejsca polipów leżą w końcowych odcinkach, nie w kątnicy. Sigmoidoskopia i kolonoskopia potwierdzają polipy, a test na krew utajoną wykrywa tylko ślad krwawienia.')

i = 'k-d-uchylki'
bez(i, 'Gdzie dokładnie')
r(i, 'Podręcznik wymienia trzy możliwe powody: wady', 'Możliwe są trzy powody: wady')
dz(i, SZ, 'Uchyłkowatość to sama obecność uchyłków, a zapalenie uchyłków to powikłanie. Haustra są prawidłowymi wypukleniami ściany, uchyłki chorobowymi. Polip wyrasta w nabłonku, uchyłek jest przepukliną ściany. Zaparcia sprzyjają i uchyłkom, i żylakom odbytu; długie siedzenie to czynnik żylaków.')

i = 'k-d-odbytnica'
r(i, 'Zmienia się także rzeźba i mięśniówka.', 'Zmienia się także rzeźba, a okrężna warstwa mięśni grubieje w zwieracz.', 'kr')
r(i, 'Jego śluzówka układa się w podłużne fałdy, które z zatokami i zwieraczami opisuje osobna karta.', 'Jego śluzówka i podśluzówka układają się w podłużne słupy z zatokami żylnymi. Pogrubiała wewnętrzna, okrężna warstwa błony mięśniowej tworzy tu zwieracz wewnętrzny.')
r(i, ' Strefy pośredniej nie ma: jeden nabłonek kończy się, a drugi zaczyna.', '')
dz(i, SZ, 'Zmiana nabłonka jest nagła, nie stopniowa. Błona surowicza przeważa w jelicie grubym, ale odbytnica i kanał odbytu mają przydankę. Większe fałdy odbytnicy to nie słupy: słupy należą do kanału odbytu.')

i = 'k-d-slupy'
r(i, 'Między nimi leżą zatoki odbytu, które podpis ryciny określa jako żylne.', 'Między nimi leżą żylne zatoki odbytu.')
r(i, 'Czynniki te podnoszą ciśnienie w naczyniach, a tłumacz dodaje, że żylaki bywają źródłem miejscowego krwawienia.', 'Czynniki te podnoszą ciśnienie w naczyniach. Żylaki bywają też źródłem miejscowego krwawienia.')
dz(i, SZ, 'Słupy to fałdy podłużne, nie okrężne, zbudowane ze śluzówki i podśluzówki, nie z mięśniówki. Zwieracz wewnętrzny powstaje z warstwy okrężnej, nie z podłużnej ani z taśm. Żylaki dotyczą naczyń śluzówki i podśluzówki, a nie mięśni zwieraczy.')

D[:] = [c for c in D if c['id'] not in ('k-d-wyrostek', 'k-d-kolonocyt-enterocyt')]
for c in C + D:
    if c.get('wi'): c['wi'] = c['wi'].rstrip()

# ---------- PYTANIA ----------
LIT = 'ABCD'
def Q(i, pyt=None, typ=None, trud=None, fakty=None, str_=None, z=None, ef=None, **a):
    q = p[i]
    if pyt: q['p'] = pyt
    if typ: q['typ'] = typ
    if trud: q['trud'] = trud
    if fakty: q['fakty'] = ['CD-' + x for x in fakty.split()]
    if str_: q['str'] = str_
    q.pop('ef', None) if typ and typ != 'kolokwium' else None
    if typ and typ != 'roznica': q.pop('z', None)
    if z: q['z'] = z
    q.update(a)
def abcd(i, pyt, dobra, pary, fakty, str_=None, trud=2, para='A i C'):
    """Jedna dobra z A–D; pary (odpowiedź, wyjaśnienie)."""
    L = LIT[dobra]
    q = p[i]; q.update(typ='kolokwium', p=pyt, odp=[x for x, _ in pary], ef=[f'{para} są poprawne', 'wszystkie są niepoprawne'], ok=dobra, trud=trud, fakty=['CD-' + x for x in fakty.split()],
      dlaczego=[('Prawda: ' if n == dobra else 'Fałsz: ') + w for n, (_, w) in enumerate(pary)] + [f'Fałsz: poprawne jest tylko zdanie {L}.', f'Fałsz: zdanie {L} jest poprawne.'])
    q.pop('z', None)
    if str_: q['str'] = str_
def ocen(i, pyt, wiersze, fakty, str_=None, trud=2):
    q = p[i]; q.pop('ef', None); q.pop('z', None)
    q.update(typ='ocen', p=pyt, odp=[a for a, _, _ in wiersze], ok=[b for _, b, _ in wiersze], dlaczego=[('Prawda: ' if b else 'Fałsz: ') + c for _, b, c in wiersze], fakty=['CD-' + x for x in fakty.split()], trud=trud)
    if str_: q['str'] = str_
def rozn(i, pyt, z, wiersze, fakty, str_=None, trud=2):
    q = p[i]; q.pop('ef', None)
    q.update(typ='roznica', p=pyt, z=z, odp=[a for a, _, _ in wiersze], ok=[b for _, b, _ in wiersze], dlaczego=[c for _, _, c in wiersze], fakty=['CD-' + x for x in fakty.split()], trud=trud)
    if str_: q['str'] = str_
def wyj(i, pyt, dobra, pary, fakty, str_=None, trud=2):
    q = p[i]; q.pop('ef', None); q.pop('z', None)
    q.update(typ='wyjatek', p=pyt, odp=[a for a, _ in pary], ok=dobra, dlaczego=[b for _, b in pary], fakty=['CD-' + x for x in fakty.split()], trud=trud)
    if str_: q['str'] = str_

Q('p-jc-brunner-2', odp=['7,1–8,0', '8,1–9,3', '7,6–8,8', '9,4–10,5'], ok=1, dlaczego=['Za nisko: zakres zaczyna się od 8,1.', 'Zgadza się: wyraźnie zasadowy, 8,1–9,3.', 'Za nisko: zakres to 8,1–9,3.', 'Za wysoko: górna granica to 9,3.'])
abcd('p-jc-faldy-2', 'Jak zbudowane są krypty Lieberkühna?', 2, [('To rozgałęzione gruczoły cewkowe otwarte między kosmkami.', 'krypty są proste, rozgałęzione są gruczoły Brunnera.'), ('To proste gruczoły pęcherzykowe otwarte między kosmkami.', 'są cewkowe, nie pęcherzykowe.'),
  ('To proste gruczoły cewkowe otwarte między kosmkami.', 'zgadza się kształt i miejsce ujścia.'), ('To rozgałęzione gruczoły pęcherzykowe otwarte między kosmkami.', 'są proste i cewkowe.')], '038 280', '335, 348')
wyj('p-jc-kosmek-naczynia-2', 'Który element NIE należy do rdzenia kosmka?', 2, [('porowate naczynia włosowate', 'Takie naczynia są w rdzeniu.'), ('komórki plazmatyczne', 'Plazmocyty należą do rdzenia.'),
  ('miocyty poprzecznie prążkowane', 'Mięśnie w rdzeniu są gładkie.'), ('włókna nerwowe', 'Włókna nerwowe przebiegają przez rdzeń.')], '034 035 036 152', '335, 341')
ocen('p-jc-blaszka-2', 'Ruch kosmków i fałdów:', [('Kosmkami steruje splot nerwowy podśluzówki (Meissnera).', True, 'to on zarządza mięśniówką śluzówki.'), ('Miejscowe ruchy fałdów wywołuje warstwa okrężna błony mięśniowej.', False, 'wywołuje je mięśniówka błony śluzowej.'),
  ('Ruch fałdów pomaga chłonce płynąć ku podśluzówce i krezce.', True, 'tak odpływa ona z lakteali.'), ('Odpływ limfy z kosmków wspomaga splot Auerbacha.', False, 'robi to splot Meissnera.')], '139 140 284', '340, 348', 3)
wyj('p-jc-blaszka-3', 'Który element NIE leży w blaszce właściwej jelita cienkiego?', 1, [('komórki mięśni gładkich', 'Przechodzą przez blaszkę właściwą.'), ('splot Meissnera', 'Ten splot leży w błonie podśluzowej.'),
  ('rozproszona tkanka limfatyczna', 'Ta tkanka jest w blaszce właściwej.'), ('włókna nerwowe', 'Włókna nerwowe w niej biegną.')], '134 135', '340')
abcd('p-jc-enterocyt-1', 'Co w nabłonku kosmka uwidacznia barwienie PAS, wykrywające węglowodany?', 3, [('rąbek szczoteczkowy i limfocyty śródnabłonkowe', 'limfocyty rozpoznaje się po małych, kulistych jądrach.'), ('mitochondria enterocytów i komórki kubkowe', 'mitochondria pokazuje mikroskop elektronowy.'),
  ('komórki enteroendokrynowe i rąbek szczoteczkowy', 'komórki enteroendokrynowe trudno wyłowić w zwykłym barwieniu.'), ('rąbek szczoteczkowy i komórki kubkowe', 'oba zawierają glikoproteiny.')], '083 087', '338', 3)
ocen('p-jc-enterocyt-2', 'Budowa enterocytu:', [('Owalne jądro leży blisko szczytu komórki.', False, 'leży blisko podstawy.'), ('Cytoplazmę gęsto wypełniają mitochondria.', True, 'widać je w mikroskopie elektronowym.'),
  ('Rąbek pokrywa glikokaliks, powłoka z glikoprotein.', True, 'tkwią w nim enzymy.'), ('Sąsiednie enterocyty są spięte tylko u podstawy.', False, 'połączone są ich części szczytowe.')], '041 050 081 082 087', '335, 337–338')
abcd('p-jc-mikrokosmki-3', 'Które zdanie o liczbach opisujących powierzchnię jelita cienkiego jest prawdziwe?', 1, [('Fałdy okrężne powiększają ją 10 razy, a kosmki 3 razy.', 'jest odwrotnie: fałdy 3 razy, kosmki 10 razy.'), ('Na jeden enterocyt przypada średnio 3000 mikrokosmków.', 'liczba 3000 dotyczy jednej komórki.'),
  ('Na jeden enterocyt przypada średnio 200 milionów mikrokosmków.', 'tyle przypada na 1 mm² śluzówki.'), ('Na 1 mm² śluzówki przypada około 3000 mikrokosmków.', 'przypada ich około 200 milionów.')], '055 056 058 059', '337', 3)
abcd('p-jc-cukry-bialka-2', 'Jak cukier prosty wchodzi do enterocytu i którędy z niego wychodzi?', 0, [('Wchodzi aktywnie, wychodzi przez powierzchnię podstawną.', 'potem przejmują go naczynia włosowate.'), ('Wchodzi dyfuzją bierną, wychodzi przez powierzchnię podstawną.', 'wejście jest aktywne, biernie wnikają lipidy.'),
  ('Wchodzi aktywnie, wychodzi przez powierzchnię szczytową.', 'szczytem cukier wszedł, wychodzi podstawą.'), ('Wchodzi aktywnie, wychodzi egzocytozą z błony bocznej.', 'tak wychodzą chylomikrony.')], '067 068', '337', 2, 'B i D')
rozn('p-jc-cukry-bialka-3', 'Cukry i aminokwasy czy lipidy?', ['cukry i aminokwasy', 'lipidy'], [('Wchodzą do enterocytu transportem aktywnym.', 0, 'Aktywnie wchodzą cukry i aminokwasy.'), ('Wnikają dyfuzją bierną i z udziałem transportu błonowego.', 1, 'Tak wnikają lipidy.'),
  ('W komórce przebudowuje je siateczka gładka.', 1, 'Lipidy są tam ponownie estryfikowane.'), ('Wychodzą zaraz po wchłonięciu, przez powierzchnię podstawną.', 0, 'Tak wychodzą cukry i aminokwasy.'), ('Wychodzą egzocytozą przez błonę boczną.', 1, 'Tak wychodzą lipidy opakowane w chylomikrony.')], '067 068 074 075 076 118', '337–339')
ocen('p-jc-tluszcze-2', 'Od kropli tłuszczu do triglicerydu:', [('Lipidy pokarmu rozkładają wyłącznie lipazy trzustkowe.', False, 'działają także lipazy żołądkowe.'), ('Część lipidów wchodzi do enterocytu z udziałem transportu błonowego.', True, 'obok dyfuzji biernej.'),
  ('Ponowna estryfikacja zachodzi w siateczce szorstkiej.', False, 'zachodzi w siateczce gładkiej.'), ('Błonę mikrokosmków przekraczają całe triglicerydy.', False, 'przechodzą produkty ich rozkładu.')], '070 075 076 121', '337–339', 3)
abcd('p-jc-tluszcze-3', 'Która para organella – czynność pasuje do enterocytu przerabiającego tłuszcz?', 2, [('siateczka szorstka – ponowna estryfikacja do triglicerydów', 'to zadanie siateczki gładkiej.'), ('siateczka gładka – wytwarzanie białek otoczki', 'białka powstają w siateczce szorstkiej.'),
  ('aparat Golgiego – łączenie triglicerydów z apoproteinami', 'tak powstają chylomikrony.'), ('aparat Golgiego – ponowna estryfikacja do triglicerydów', 'to zadanie siateczki gładkiej.')], '076 077 113', '338–339', 3, 'A i B')
abcd('p-jc-dwie-drogi-1', 'Dokąd z enterocytu trafiają produkty trawienia tłuszczów?', 2, [('Glicerol trafia głównie do lakteala.', 'glicerol trafia do krwi.'), ('Większość chylomikronów trafia do porowatych naczyń włosowatych.', 'większość wnika do lakteala.'),
  ('Średniołańcuchowe kwasy tłuszczowe trafiają do krwi.', 'podobnie jak krótkołańcuchowe i glicerol.'), ('Wszystkie bez wyjątku chylomikrony trafiają do lakteala.', 'trafia tam większość, nie wszystkie.')], '119 120', '339', 3, 'B i D')
rozn('p-jc-dwie-drogi-2', 'Naczynia włosowate krwionośne czy lakteal?', ['naczynia krwionośne', 'lakteal'], [('Zbiera większość chylomikronów.', 1, 'Chylomikrony trafiają głównie do chłonki.'), ('Odbierają glicerol.', 0, 'Glicerol idzie do krwi.'),
  ('Odbierają krótko- i średniołańcuchowe kwasy tłuszczowe.', 0, 'Te kwasy idą do krwi.'), ('Mają porowatą ścianę.', 0, 'Porowate są naczynia krwionośne kosmka.'), ('Mieści się w rdzeniu kosmka.', 2, 'Oba układy są w rdzeniu kosmka.')], '036 119 120', '335, 339')
ocen('p-jc-dwie-drogi-3', 'Droga tłuszczu poza enterocyt:', [('Glicerol odpływa z krwią.', True, 'razem z krótszymi kwasami tłuszczowymi.'), ('Do lakteala trafia mniejszość chylomikronów.', False, 'trafia tam większość.'),
  ('Przed wejściem do lakteala chylomikrony przechodzą przez blaszkę właściwą.', True, 'wędrują tam ze szczelin między komórkami.'), ('Krótkie kwasy tłuszczowe zbiera głównie lakteal.', False, 'trafiają do naczyń krwionośnych.')], '119 120', '339', 3)
abcd('p-jc-paneth-3', 'Z czym wiążą się związki z ziarnistości komórek Panetha?', 0, [('z błoną drobnoustrojów i ścianą komórkową bakterii', 'po związaniu rozkładają te osłony.'), ('z glikokaliksem enterocytów i ścianą komórkową bakterii', 'glikokaliks to miejsce disacharydaz i peptydaz.'),
  ('z błoną drobnoustrojów i mucynami komórek kubkowych', 'celem są osłony drobnoustrojów, nie śluz.'), ('wyłącznie ze ścianą komórkową bakterii', 'wiążą się także z błoną drobnoustrojów.')], '101', '338', 2, 'A i C')
ocen('p-jc-paneth-4', 'Ziarnistości i rola komórek Panetha:', [('Zawarte w nich defensyny to hydrofobowe peptydazy.', True, 'obok lizozymu i fosfolipazy A2.'), ('Ziarnistości skupiają się w podstawnej części komórki.', False, 'leżą w części szczytowej.'),
  ('Ziarnistości są zasadochłonne.', False, 'są kwasochłonne.'), ('Gdy tych komórek ubywa, bakterii w jelicie jest więcej.', True, 'słabnie rozkładanie drobnoustrojów.')], '096 097 100 101', '338')
abcd('p-jc-crohn-2', 'Które zdanie o celiakii jest prawdziwe?', 1, [('Zaburzenie dotyczy błony śluzowej jelita grubego.', 'dotyczy jelita cienkiego.'), ('Reakcję mogą wywołać także białka zbóż inne niż gluten.', 'chodzi o białka pszenicy i innych zbóż.'),
  ('Stan zapalny uszkadza głównie komórki Panetha.', 'uszkadza enterocyty.'), ('Zapalenie obejmuje najczęściej jelito kręte i okrężnicę.', 'to opis choroby Crohna.')], '291 293 294 295', '335, 342', 2, 'B i C')
ocen('p-jc-crohn-3', 'Choroba Leśniowskiego-Crohna:', [('Najczęściej zajmuje jelito czcze lub odbytnicę.', False, 'najczęściej jelito kręte lub okrężnicę.'), ('Zapalenie może zająć jedną warstwę ściany albo wszystkie.', True, 'głębokość zmian bywa różna.'),
  ('Nadmiernie aktywne są w niej limfocyty.', True, 'towarzyszy temu stan zapalny.'), ('Decydują o niej wyłącznie czynniki genetyczne.', False, 'działają też środowiskowe i immunologiczne.')], '172 174 175 176', '342')
abcd('p-d-sluzowka-3', 'Które zdanie o wymiarach i rzeźbie jelita grubego jest prawdziwe?', 1, [('Ma mniej niż jedną trzecią długości cienkiego i mniejszą średnicę.', 'średnicę ma większą, 6–7 cm.'), ('Ma mniej niż jedną trzecią długości cienkiego i większą średnicę.', 'jest krótsze, ale szersze.'),
  ('Ma około połowy długości cienkiego i większą średnicę.', 'długość to mniej niż jedna trzecia.'), ('Ma mniejszą długość niż cienkie i większe fałdy w okrężnicy.', 'większe fałdy ma tylko odbytnica.')], '184 185 186', '342', 2, 'B i D')
abcd('p-d-malt-1', 'Gdzie w ścianie jelita grubego leżą grudki chłonne?', 0, [('W blaszce właściwej, często aż do błony podśluzowej.', 'przechodzą przez blaszkę mięśniową śluzówki.'), ('W blaszce właściwej, często aż do błony mięśniowej.', 'sięgają podśluzówki.'),
  ('Wyłącznie w blaszce właściwej, nad blaszką mięśniową śluzówki.', 'często ją przekraczają.'), ('Wyłącznie w błonie podśluzowej.', 'leżą też w blaszce właściwej.')], '200 201', '343', 2, 'B i D')
wyj('p-d-malt-3', 'Które zdanie o tkance limfatycznej jelita grubego jest fałszywe?', 1, [('Wiele wolnych limfocytów otacza gruczoły jelitowe.', 'To prawda: blaszka właściwa jest ich pełna.'), ('Wyrostek dużo wchłania, a do MALT wnosi niewiele.', 'Jest odwrotnie: wchłania minimalnie, a dla MALT jest istotny.'),
  ('Limfocyty trafiają się też w samym nabłonku.', 'To prawda: widać je w nabłonku.'), ('Obfitość MALT wiąże się z bakteriami w świetle.', 'To prawda: bakterii jest tam bardzo dużo.')], '200 202 203 204 257', '343, 346')
abcd('p-d-tasmy-1', 'Która warstwa i jaki rodzaj mięśni tworzą taśmy okrężnicy?', 2, [('zewnętrzna podłużna, mięśnie poprzecznie prążkowane', 'taśmy są z mięśni gładkich.'), ('wewnętrzna okrężna, mięśnie gładkie', 'na taśmy podzielona jest warstwa podłużna.'),
  ('zewnętrzna podłużna, mięśnie gładkie', 'zebrane w trzy oddzielne pasma.'), ('wewnętrzna podłużna, mięśnie gładkie', 'warstwa podłużna jest zewnętrzna.')], '205 206 288', '343, 349')
wyj('p-d-gruczoly-3', 'Która komórka leży w kryptach jelita cienkiego, a nie należy do typowego składu gruczołu okrężnicy?', 0, [('komórka Panetha', 'Jej miejsce to dno krypty jelita cienkiego.'), ('komórka kubkowa', 'Jest w obu, a ku odbytnicy jej przybywa.'),
  ('komórka macierzysta', 'Jest w obu; w okrężnicy w dolnej jednej trzeciej gruczołu.'), ('komórka enteroendokrynowa', 'Jest w obu, w okrężnicy nieliczna.')], '093 190 196', '338, 342–343, 347')
ocen('p-d-kolonocyt-2', 'Jak kolonocyt przenosi sód i wodę:', [('Sód jest transportowany aktywnie z powierzchni boczno-podstawnej.', True, 'to pierwszy krok.'), ('Woda jest wchłaniana aktywnie, a sód podąża za nią biernie.', False, 'jest odwrotnie.'),
  ('Sód jest aktywnie pompowany z powierzchni szczytowej.', False, 'chodzi o powierzchnię boczno-podstawną.'), ('W szczelinach między komórkami przeplatają się wypustki błon.', True, 'to ślad przenoszenia płynu.')], '261 262 263', '346', 3)
p['p-d-kolonocyt-enterocyt-1'].update(id='p-d-kolonocyt-3', karta='k-d-kolonocyt', fakty=['CD-064', 'CD-192', 'CD-193', 'CD-260'], str='337, 342, 346')
abcd('p-d-rak-1', 'W których odcinkach zwykle występują polipy gruczolakowate?', 3, [('odbytnica, okrężnica esowata, początek okrężnicy wstępującej', 'chodzi o dalszy odcinek okrężnicy zstępującej.'), ('kątnica, okrężnica esowata, dalszy odcinek zstępującej', 'zamiast kątnicy powinna być odbytnica.'),
  ('odbytnica, okrężnica poprzeczna, dalszy odcinek zstępującej', 'zamiast poprzecznej powinna być esowata.'), ('odbytnica, okrężnica esowata, dalszy odcinek zstępującej', 'to końcowe odcinki jelita grubego.')], '211', '343', 2, 'B i D')
abcd('p-d-rak-3', 'Jakim nowotworem jest rak jelita grubego i z czego się rozwija?', 0, [('gruczolakorakiem, z polipów w nabłonku śluzówki', 'polipy są początkowo łagodne.'), ('gruczolakorakiem, z grudek chłonnych blaszki właściwej', 'zaczyna się w nabłonku.'),
  ('rakowiakiem, z polipów w nabłonku śluzówki', 'jest gruczolakorakiem.'), ('mięśniakiem gładkomórkowym, z błony mięśniowej', 'to łagodny guz mięśni gładkich, a nie rak.')], '209 210', '335, 343', 2, 'B i C')
wyj('p-d-uchylki-2', 'Który czynnik NIE należy do przyczyn uchyłkowatości?', 2, [('wady budowy ściany jelita', 'To jedna z trzech przyczyn.'), ('wysokie ciśnienie w świetle', 'To jedna z trzech przyczyn.'),
  ('długotrwałe siedzenie', 'Sprzyja żylakom odbytu, nie uchyłkom.'), ('przewlekłe zaparcia', 'To jedna z trzech przyczyn.')], '239 250 251 252', '345')
q = p['p-d-uchylki-3']; q['odp'][1] = 'Kał uwięźnięty w uchyłku może wywołać zapalenie uchyłków.'
q = p['p-d-odbytnica-1']; q['p'] = 'Jak zmienia się nabłonek, gdy idziesz od odbytnicy w stronę odbytu?'; q['dlaczego'][1] = 'Fałsz: w tę stronę to walcowaty ustępuje płaskiemu.'
q = p['p-d-slupy-1']; q['odp'][2] = 'Słupy to podłużne fałdy śluzówki i błony mięśniowej.'; q['dlaczego'][2] = 'Fałsz: tworzy je śluzówka z podśluzówką.'

WYRZUC = {'p-d-wyrostek-1', 'p-d-wyrostek-2', 'p-d-wyrostek-3', 'p-d-kolonocyt-3', 'p-d-kolonocyt-enterocyt-2', 'p-d-kolonocyt-enterocyt-3'}
nowe3 = p['p-d-kolonocyt-enterocyt-1']
P[:] = [q for q in P if q is nowe3 or q['id'] not in WYRZUC]
n = [q['id'] for q in P].index('p-jc-dokrewne-3') + 1
P.insert(n, dict(id='p-jc-dokrewne-4', karta='k-jc-dokrewne', str='341')); p['p-jc-dokrewne-4'] = P[n]
rozn('p-jc-dokrewne-4', 'Droga endokrynna czy parakrynna?', ['endokrynna', 'parakrynna'], [('Peptyd wnika do naczyń włosowatych.', 0, 'Działa wtedy przez krew.'), ('Peptyd wiąże się z receptorem pobliskiego zakończenia nerwowego.', 1, 'Działa tuż obok komórki.'),
  ('Peptyd działa na sąsiednie włókna mięśni gładkich.', 1, 'To także działanie miejscowe.'), ('Peptyd najpierw dyfunduje w płynie zewnątrzkomórkowym.', 2, 'Tak zaczynają się obie drogi.')], '149 150')
wz = list(next(q for q in P if q['typ'] == 'kolokwium').keys())
P[:] = [{x: q[x] for x in ['id', 'karta', 'typ', 'p', 'z', 'odp', 'ef', 'ok', 'dlaczego', 'str', 'trud', 'fakty'] if x in q} for q in P]

# ---------- SPIS FAKTÓW ----------
PRZ = {'192': 'k-d-kolonocyt', '260': 'k-d-kolonocyt', '203': 'k-d-malt', '204': 'k-d-malt', '149': 'k-jc-dokrewne', '150': 'k-jc-dokrewne', '151': 'k-jc-dokrewne', '067': 'k-jc-cukry-bialka'}
for a, b in PRZ.items(): f['CD-' + a]['karta'] = b
for m in M:
    m['fakty'] = [x for x in m['fakty'] if x[3:] not in PRZ]
    m['temat'] = m['temat'].replace('Śluz, wyrostek jako narząd limfatyczny, błonnik', 'Śluz, błonnik, wyrostek jako przedłużenie kątnicy')

for n, d in zip(PLIKI, (C, D, P, F, M)):
    wzor = (N / f'{n}.przed_flagi3.json').read_text(encoding='utf-8'); l = wzor.split('\n')
    ind = len(l[1]) - len(l[1].lstrip()) if len(l) > 1 and l[1] else None
    (TR / f'{n}.json').write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ('\n' if wzor.endswith('\n') else ''), encoding='utf-8')
print('kart J', sum(c['zr'] == 'J' for c in C + D), 'pytań', len(P), 'faktów', len(F))
