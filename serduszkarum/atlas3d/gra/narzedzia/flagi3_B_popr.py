# -*- coding: utf-8 -*-
# FLAGI3-B: poprawki z tresc2/flagi3_B.json. Zawsze liczy od kopii narzedzia/*_B.przed_flagi3.json (można puścić drugi raz).
import json
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
wcz = lambda n: json.loads((N / f'{n}_B.przed_flagi3.json').read_text(encoding='utf-8'))
K, P, F, M, U = (wcz(n) for n in ('karty', 'pytania', 'fakty', 'pominiete', 'usuniete'))
k = {c['id']: c for c in K}; p = {q['id']: q for q in P}; f = {x['id'][4:]: x for x in F}
def r(i, pole, a, b):
    assert k[i][pole].count(a) == 1, (i, pole, a, k[i][pole].count(a))
    k[i][pole] = k[i][pole].replace(a, b)
def w(i, a, b): r(i, 'wi', a, b)
def pk(i, a, b): k[i]['punkty'][k[i]['punkty'].index(a)] = b

# ---------- KARTY ----------
i = 'k-gruczoly-odzwiernikowe'
k[i]['tab'][1] = ['Cewki', 'krótkie, rozgałęzione, spiralnie zwinięte', 'długie, rozgałęzione, spiralnie skręcone']
w(i, 'leżą krótkie i spiralnie skręcone cewki gruczołów', 'leżą krótkie, rozgałęzione i spiralnie skręcone cewki gruczołów')
w(i, 'głębokie dołki, krótkie spiralne gruczoły.', 'głębokie dołki, krótkie spiralne gruczoły. Sama spirala go nie wyróżnia, bo cewki dna i trzonu też są skręcone, tylko długie.')
i = 'k-gruczoly-dna'
w(i, 'Rurki gruczołów wypełniają tu większość błony śluzowej', 'Długie, spiralnie skręcone rurki gruczołów wypełniają tu większość błony śluzowej')
i = 'k-gruczoly-wpustowe'
w(i, 'dlatego wypływa z nich obfita ilość śluzu.', 'dlatego wypływa z nich obfita ilość śluzu. Drugim ważnym produktem obu typów gruczołów, także wpustowych, jest lizozym (enzym przeciwbakteryjny).')
w(i, 'to obraz właśnie tych gruczołów.', 'to obraz właśnie tych gruczołów. Sama spirala nie wystarczy: w dnie i trzonie cewki też są skręcone.')
pk(i, 'Produkt – dużo śluzu', 'Produkt – dużo śluzu i lizozym')
k[i]['tab'][1] = ['Przede wszystkim', 'śluz i lizozym', 'kwaśny sok']
k[i]['str'] = '326, 330, 334–335, 348'
i = 'k-wpust-granica'
w(i, 'Na mikrofotografii połączenia widać ponadto śluzowe gruczoły, określane jako wpustowe, leżące poniżej blaszki właściwej i blaszki mięśniowej błony śluzowej.',
  'Obok widać też śluzowe gruczoły przełykowe wpustowe. Należą do przełyku, a nie do żołądka. Tekst rozdziału umieszcza je w błonie śluzowej, natomiast podpis ryciny 15-14 głębiej, pod jej blaszką mięśniową.')
k[i]['str'] = '325–328, 348'
w('k-przelyk-gruczoly', 'Podręcznik umieszcza je w błonie śluzowej', 'Tekst rozdziału umieszcza je w błonie śluzowej')
w('k-czynnik-wewnetrzny', 'Autoprzeciwciała przeciw komórkom żołądka wskazują na trzon lub dno, nie na odźwiernik czy wpust, bo tam okładzinowych nie ma.',
  'Autoprzeciwciała przeciw komórkom okładzinowym wskazują na trzon lub dno, nie na odźwiernik czy wpust, bo tam tych komórek nie ma.')
i = 'k-szyjka-sluzowe'
w(i, 'Dojrzała komórka powierzchniowa daje wydzielinę bardziej zasadową, bogatą w wodorowęglany.',
  'Dojrzała komórka powierzchniowa daje wydzielinę bardziej zasadową, bogatą w wodorowęglany. Schemat gruczołu (ryc. 15-17) ujmuje to ostrzej: komórka szyjki wydziela płyn kwaśny, a powierzchniowa zasadowy, oba ze śluzem.')
w(i, 'Zanim trafią na powierzchnię, są więc', 'Zanim komórki szyjki trafią na powierzchnię, są więc')
w(i, 'uważaj na zamianę „mniej” na „bardziej” w odpowiedziach.', 'uważaj na zamianę „mniej” na „bardziej” w odpowiedziach. Zdanie, że komórka szyjki wydziela kwaśny płyn ze śluzem, też jest zgodne z książką.')
pk(i, 'Śluz mniej zasadowy', 'Śluz mniej zasadowy; na schemacie płyn kwaśny')
k[i]['tab'][2] = ['Odczyn śluzu (tekst)', 'mniej zasadowy', 'bardziej zasadowy']
k[i]['tab'].insert(3, ['Płyn ze śluzem (schemat)', 'kwaśny', 'zasadowy'])
i = 'k-dokrewne-g'
w(i, 'Taki kontakt ze światłem pozwala im odbierać informacje o zawartości gruczołu.',
  'Kontakt ze światłem pozwala im odbierać informacje o zawartości gruczołu, ale sam hormon idzie w drugą stronę: według schematu gruczołu do krwi. Tekst rozdziału opisuje też jego działanie parakrynne, czyli miejscowe, na komórki okładzinowe. Obie drogi są więc poprawne.')
pk(i, 'G – gastryna, odźwiernik', 'G – gastryna, odźwiernik; do krwi i parakrynnie')
k[i]['str'] = '330, 332–334'
i = 'k-pobudzenie'
w(i, 'Obie uwalniane są przez komórki enteroendokrynowe.', 'Obie uwalniane są przez komórki enteroendokrynowe, a gastryna z komórek G trafia ponadto do krwi.')
k[i]['str'] = '330, 332, 334'
w('k-glowna', 'który w kwasie zmienia się w pepsynę.', 'który w kwasie zmienia się w pepsynę, główną proteazę (enzym tnący białka) żołądka.')
i = 'k-dokrewne-is'
w(i, 'CCK wiąże się z enzymami trzustki i skurczem pęcherzyka żółciowego, a sekretyna z wodą i jonami HCO3- wydzielanymi w trzustce oraz w pęcherzyku.',
  'CCK pobudza trzustkę do wydzielania enzymów, a pęcherzyk żółciowy do skurczu. Sekretyna pobudza oba te narządy do wydzielania wody i jonów HCO3-.')
w(i, ' Hamowanie kwasu przez hormony z jelit dotyczy też GIP, GLP-1, peptydu YY i neurotensyny.', '')
w('k-dokrewne-kmo', ' Insulinę pobudza i kwas hamuje również GLP-1 z komórek L, który dodatkowo tłumi głód, a jego komórki leżą dalej, w jelicie krętym i grubym.', '')
i = 'k-dokrewne-ln'
w(i, ' To hamulec z dalszych odcinków niż komórki K z dwunastnicy i jelita czczego.', '')
w(i, ' Podobnie działa GIP z komórek K, który tak jak GLP-1 pobudza insulinę i hamuje kwas.', '')
w('k-dokrewne-ec', 'Skrót EC pochodzi od nazwy enterochromafinowe.', 'Skrót EC pochodzi od angielskiego enterochromaffin, po polsku chromatofilne: uwidaczniają je sole chromu.')
r('k-boch-przelyk-brzuszny', 'kr', 'Krótka, zwykle 1–3 cm, biegnie', 'Krótka, biegnie')

# k-dwie-drogi wcielona do k-dokrewne-typy, dołożone nazwy od soli chromu i srebra
i = 'k-dokrewne-typy'
k[i]['kr'] = 'Pojedyncze komórki nabłonka wydzielają hormony, zwykle peptydy, miejscowo albo do krwi. Typ otwarty sięga szczytem do światła i bada jego zawartość, zamknięty jest przykryty sąsiadkami. Od soli chromu i srebra pochodzą ich dawne nazwy.'
otw = k[i]['wi'].split('\n\n')[1]; zam = k[i]['wi'].split('\n\n')[2]; assert otw.startswith('## Typ otwarty') and zam.startswith('## Typ zamknięty')
k[i]['wi'] = '\n\n'.join([
 '## Kim są\nNie tworzą osobnego gruczołu, są rozsiane w nabłonku żołądka i jelit. Wydzielają zwykle hormony peptydowe: parakrynnie, czyli tuż obok, albo endokrynnie, z krwią. Sterują nimi ruchami przewodu, wypływem enzymów, wody i elektrolitów (rozpuszczonych jonów), a także dają uczucie sytości.',
 otw, zam,
 '## Skąd tyle nazw\nW zwykłym mikroskopie świetlnym rzadko je widać. W elektronowym (TEM) uwidaczniają je sole chromu albo srebra, stąd nazwy: chromatofilne, w skrócie EC, i argentofilne, czyli srebrochłonne. Dziś wykrywają je przeciwciała przeciw ich produktom, a literę w nazwie daje główny hormon, na przykład G to gastryna, a S sekretyna. Większość przerabia aminy, stąd APUD: komórka pobiera prekursor aminy i poddaje go dekarboksylacji (odłącza grupę karboksylową). Wszystkie razem to DNES, rozproszony układ neuroendokrynny.',
 '## Szczegóły na kolokwium\nTyp otwarty lub zamknięty to inna cecha niż droga hormonu: także komórka zamknięta działa endokrynnie albo parakrynnie. Skrót EC ma w rozdziale dwa znaczenia: ogólna nazwa od soli chromu oraz osobny typ komórek z serotoniną i substancją P.'])
k[i]['punkty'] = ['Hormony zwykle peptydowe, parakrynnie lub z krwią', 'Skutki – ruchy, wydzielanie, sytość', 'Otwarte – chemoreceptory w świetle', 'Zamknięte – szczyt zakryty', 'Sole chromu – chromatofilne (EC), srebra – argentofilne', 'APUD i DNES – nazwy zbiorcze']
k[i]['str'] = '333–334, 348'
k[i]['zast'] += ['k-dwie-drogi', 'k-dokrewne-nazwy']; U.remove('k-dokrewne-nazwy')
K[:] = [c for c in K if c['id'] != 'k-dwie-drogi']
for c in K: assert 'k-dwie-drogi' not in c.get('polacz', []), c['id']

# ---------- PYTANIA ----------
WSZ = 'wszystkie są niepoprawne'
def Q(id, **z):
    q = p['p-B-' + id]; q.update(z)
    if q['typ'] != 'kolokwium': q.pop('ef', None)
    if q['typ'] != 'roznica': q.pop('z', None)
    if 'fakty' in z: q['fakty'] = ['J15-' + x for x in z['fakty'].split()]
def odp(id, n, a, b, ok=None):
    q = p['p-B-' + id]; q['odp'][n] = a; q['dlaczego'][n] = b
    if ok is not None: q['ok'][n] = ok
P[:] = [q for q in P if q['karta'] != 'k-dwie-drogi' and q['id'] != 'p-B-zoladek-miesniowka-1']

Q('przelyk-gruczoly-1', p='Gdzie według tekstu rozdziału leżą gruczoły przełyku?', ef=['B i C są poprawne', WSZ], ok=4,
  odp=['Gruczoły przełykowe leżą w błonie śluzowej i wydzielają śluz.', 'Gruczoły przełykowe leżą w błonie podśluzowej i wydzielają śluz.', 'Gruczoły przełykowe wpustowe leżą w błonie śluzowej i wydzielają śluz.', 'Gruczoły przełykowe wpustowe leżą w błonie podśluzowej i wydzielają śluz.'],
  dlaczego=['Ich miejsce to błona podśluzowa.', 'Prawda, ich śluz zwilża i chroni wyściółkę.', 'Prawda, tworzą duże skupiska blisko żołądka.', 'Tekst umieszcza je w śluzowej, głębiej pokazuje je tylko rycina 15-14.'])
Q('przelyk-polykanie-3', p='Oceń zdania o odcinkach mięśniówki przełyku.', ok=[False, True, True, False], fakty='B029 B030 B031 B032 B033 B065',
  odp=['Środkowa część ma wyłącznie mięśnie gładkie.', 'Górna jedna trzecia przypomina język: ma same włókna szkieletowe.', 'Mięśnie zależne od woli ustępują autonomicznym stopniowo.', 'W dolnej jednej trzeciej perystaltykę prowadzą głównie włókna szkieletowe.'],
  dlaczego=['Są tam oba rodzaje włókien.', 'Tak samo zbudowany jest język.', 'Ma to duże znaczenie dla połykania.', 'Zostają tam tylko mięśnie gładkie pod kontrolą autonomiczną.'])
Q('przelyk-refluks-1', p='Ułóż etapy nieleczonej choroby refluksowej.',
  odp=['Niewydolny dolny zwieracz przepuszcza treść żołądkową.', 'Przewlekła zgaga.', 'Nadżerki błony śluzowej przełyku.', 'Metaplazja nabłonka płaskiego, czyli przełyk Barretta.'],
  dlaczego=['Od tego zaczyna się zarzucanie.', 'Pojawia się przy częstym zarzucaniu.', 'Prowadzi do nich przewlekła zgaga; to już GERD.', 'Grozi, gdy GERD nie jest leczony.'])
Q('przelyk-refluks-2', p='Które zdanie o refluksie jest prawdziwe?', ef=['A i C są poprawne', WSZ], ok=4, fakty='B021 B023 B026 B027',
  odp=['Przełyk Barretta to metaplazja nabłonka wielowarstwowego płaskiego.', 'Przełyk Barretta to metaplazja nabłonka jednowarstwowego walcowatego.', 'Śluz przełyku słabo chroni przed kwasem z żołądka.', 'Przewlekłą zgagę może powodować niewydolny górny zwieracz przełyku.'],
  dlaczego=['Prawda, przemianie ulega prawidłowa wyściółka przełyku.', 'Przemianie ulega nabłonek płaski, bo to on wyściela przełyk.', 'Prawda, ta osłona jest niewielka.', 'Chodzi o zwieracz dolny.'])
odp('przelyk-refluks-3', 1, 'GERD bez leczenia grozi przemianą mięśniówki przełyku.', 'Przemianie ulega nabłonek błony śluzowej.')
odp('przelyk-refluks-3', 2, 'Zarzucanie kwaśnej treści może dać refluksowe zapalenie przełyku.', 'Może też dać samą zgagę.')
p['p-B-przelyk-refluks-3']['fakty'] = ['J15-B022', 'J15-B023', 'J15-B024', 'J15-B026']

Q('zoladek-nablonek-3', p='Które zdanie o śluzie powierzchni żołądka jest błędne?', ok=2, trud=2, fakty='B077 B078 B116 B157',
  odp=['Jest bardzo lepki i przylega do nabłonka.', 'Jest bardziej zasadowy niż śluz komórek szyjki.', 'Jony HCO3- obniżają jego pH.', 'Część jego HCO3- pochodzi z komórek okładzinowych.'],
  dlaczego=['To prawda.', 'To prawda, śluz szyjki jest mniej zasadowy.', 'Podnoszą je, bo są zasadowe.', 'To prawda, komórki powierzchniowe je wychwytują.'])
Q('dolki-zoladkowe-3', typ='ocen', p='Oceń zdania o drodze od dołka do gruczołu.', ok=[True, False, False, True], trud=2, fakty='B076 B081 B095',
  odp=['Rozgałęzienia gruczołu powstają przy cieśni lub szyjce.', 'Gruczoły sięgają przez całą grubość błony podśluzowej.', 'Gruczoły pod dołkami są cewkowe i nierozgałęzione.', 'Dołki wyściełają te same komórki śluzowe co światło.'],
  dlaczego=['Do jednego dołka uchodzi kilka cewek.', 'Zajmują grubość blaszki właściwej i niżej nie schodzą.', 'Są cewkowe, ale rozgałęzione.', 'To powierzchniowe komórki śluzowe.'])
odp('wymiennik-1', 2, 'Zakwaszają blaszkę właściwą.', p['p-B-wymiennik-1']['dlaczego'][2])
Q('czynnik-wewnetrzny-2', p='Które zdanie o czynniku wewnętrznym i witaminie B12 jest prawdziwe?', ok=2, trud=3, fakty='B146 B046 B047 B048 B049 B050 B051',
  odp=['Czynnik wewnętrzny jest glikoproteiną z komórek głównych.', 'Niedobór czynnika wewnętrznego nasila proliferację erytroblastów.', 'Niedobór czynnika wewnętrznego zaburza syntezę DNA w erytroblastach.', 'Uszkodzenie komórek głównych prowadzi do niedokrwistości megaloblastycznej.'],
  dlaczego=['Jest glikoproteiną, ale z komórek okładzinowych.', 'Obniża ją, bo brakuje witaminy B12.', 'Prawda, bo B12 to kofaktor tej syntezy.', 'Prowadzi do niej uszkodzenie komórek okładzinowych.'])
odp('zoladek-wrzody-1', 2, 'Nadprodukcja lipazy żołądkowej.', 'Wymieniono HCl i pepsynę, a nie lipazę.')
odp('zoladek-wrzody-3', 3, 'Takie owrzodzenia mogą sięgać od dolnego przełyku po okrężnicę.', 'Zasięg kończy się na jelicie krętym.')
p['p-B-zoladek-wrzody-3']['fakty'] = ['J15-B066', 'J15-B067', 'J15-B070']
Q('zoladek-podsluzowka-2', ok=[False, True, False, True], fakty='B106 B229 B230',
  odp=['Ma duże naczynia krwionośne, a limfatycznych w niej nie ma.', 'Zawiera wiele makrofagów i komórek tucznych.', 'Leżą w niej gruczoły żołądkowe.', 'Jej podłożem jest tkanka łączna luźna.'],
  dlaczego=['Ma duże naczynia obu rodzajów.', 'Także komórek limfatycznych.', 'Leżą wyżej, w blaszce właściwej błony śluzowej.', 'Dlatego na preparacie jest jasna.'])
Q('zoladek-podsluzowka-3', p='Które zdanie o podśluzówce i fałdach żołądka jest błędne?', ok=1, trud=2, fakty='B060 B107 B230',
  odp=['W pustym żołądku duże fałdy biegną podłużnie.', 'W skład fałdu wchodzi błona mięśniowa.', 'W podśluzówce liczne są komórki limfatyczne.', 'Podśluzówka wypełnia środek fałdu.'],
  dlaczego=['To prawda, nazywają się rugae.', 'Fałd tworzą tylko błona śluzowa i podśluzowa.', 'To prawda, tak jak makrofagi i komórki tuczne.', 'To prawda, a na wierzchu leży śluzówka.'])
odp('zoladek-miesniowka-2', 3, 'Z blaszki mięśniowej błony śluzowej.', 'Zwieracz powstaje z błony mięśniowej, nie z blaszki mięśniowej śluzówki.')

odp('szyjka-sluzowe-3', 3, 'Według schematu wydzielają zasadowy płyn, a powierzchniowe kwaśny.', 'Jest odwrotnie: szyjka daje płyn kwaśny, powierzchnia zasadowy.', False)
p['p-B-szyjka-sluzowe-3']['fakty'] = ['J15-B110', 'J15-B111', 'J15-B112', 'J15-B115', 'J15-B124']
odp('gruczoly-wpustowe-2', 0, 'Wydzielanie śluzu i lizozymu.', 'To ich główne produkty.')
p['p-B-gruczoly-wpustowe-2']['fakty'].append('J15-B239')
Q('gruczoly-odzwiernikowe-2', ok=[False, True, True, True], fakty='B057 B227 B234 B238 B239',
  odp=['Jej gruczoły wydzielają głównie śluz i pepsynogen.', 'Gruczoły wpustowe są do jej gruczołów podobne budową i czynnością.', 'Na jej poziomie środkowa warstwa mięśni grubieje w zwieracz.', 'Ani tu, ani we wpuście nie ma komórek głównych.'],
  dlaczego=['Głównie śluz i lizozym.', 'Dlatego opisuje się je razem.', 'To zwieracz odźwiernika.', 'Okładzinowych też brak w obu miejscach.'])
Q('gruczoly-odzwiernikowe-3', p='Które zdanie o gruczołach odźwiernikowych jest błędne?', ok=2, trud=2, fakty='B237 B239 B240 B241',
  odp=['Obok śluzu wydzielają lizozym.', 'Rozproszone są w nich komórki G.', 'Są krótkie, a dołki nad nimi płytkie.', 'W ich otoczeniu jest tkanka MALT.'],
  dlaczego=['To prawda.', 'To prawda, wydzielają gastrynę.', 'Gruczoły są krótkie, ale dołki głębokie.', 'To prawda, obok naczyń włosowatych i limfatycznych.'])

Q('spoczynek-okladzinowej-1', p='Co dzieje się w komórce okładzinowej po pobudzeniu?', ok=1, trud=3, fakty='B137 B138 B139', ef=['A i C są poprawne', WSZ],
  odp=['Wydłużone pęcherzyki odrywają się od błony szczytowej.', 'Wydłużone pęcherzyki wtapiają się w błonę i powstają duże kanaliki.', 'Mikrokosmków ubywa, a kanaliki się skracają.', 'Z błoną zlewają się pęcherzyki aparatu Golgiego.'],
  dlaczego=['Kierunek jest odwrotny: zlewają się z nią.', 'Prawda, stąd bierze się dodatkowa błona.', 'Mikrokosmków przybywa, a kanaliki rosną.', 'Zlewają się wydłużone pęcherzyki, to osobna struktura.'])
Q('spoczynek-okladzinowej-2', typ='roznica', z=['spoczynek', 'praca'], p='Przypisz obraz do stanu komórki okładzinowej.', ok=[0, 0, 1, 2, 1], trud=2, fakty='B137 B138 B139 B144',
  odp=['Wydłużone pęcherzyki leżą tuż pod błoną szczytową.', 'Kanaliki są krótkie, a mikrokosmków jest kilka.', 'Kanaliki są duże i głębokie.', 'W cytoplazmie są mitochondria.', 'Powierzchnia błony jest znacznie powiększona.'],
  dlaczego=['To zapas błony na czas pracy.', 'Tak wygląda komórka niepobudzona.', 'Powstają po wtopieniu pęcherzyków.', 'Są w obu stanach, a długa praca może je mnożyć.', 'Sprzyja to dyfuzji i pompowaniu jonów.'])
odp('spoczynek-okladzinowej-3', 3, 'Długa aktywność komórki może zmniejszać ich liczbę.', 'Może nasilać ich wytwarzanie.')
p['p-B-spoczynek-okladzinowej-3']['fakty'].append('J15-B141')

p['p-B-dokrewne-typy-2']['fakty'].append('J15-B219')
Q('dokrewne-typy-3', typ='kolokwium', p='Które zdanie o hormonach komórek układu DNES przewodu pokarmowego jest prawdziwe?', ef=['A i C są poprawne', WSZ], ok=2, trud=2, fakty='B174 B219 B224 B225 B255',
  odp=['Są to zwykle hormony steroidowe.', 'Komórki typu zamkniętego działają tylko parakrynnie.', 'Regulują motorykę przewodu i wydzielanie elektrolitów.', 'Ich skutkiem jest wyłącznie uczucie głodu, nigdy sytości.'],
  dlaczego=['Zwykle są to peptydy.', 'Mogą działać także endokrynnie, przez krew.', 'Prawda, a także wydzielanie enzymów i wody.', 'Wywołują uczucie sytości.'])
Q('dokrewne-typy-4', typ='ocen', p='Oceń zdania o nazwach komórek układu DNES.', ok=[True, False, False, True], trud=3, fakty='B176 B177 B178 B179 B180 B181',
  odp=['Nazwa „argentofilne” wzięła się od soli srebra.', 'Nazwa „chromatofilne” (EC) wzięła się od przeciwciał.', 'Litera w nazwie komórki pochodzi od narządu, w którym leży.', 'Nazwa APUD wzięła się od przetwarzania amin.'],
  dlaczego=['Inaczej: srebrochłonne.', 'Wzięła się od soli chromu.', 'Pochodzi od głównego hormonu, np. G od gastryny.', 'Komórki pobierają prekursor aminy i go dekarboksylują.'])

Q('dokrewne-g-3', p='Które miejsce nie jest wymienione jako główne miejsce komórek D?',
  odp=['Odźwiernik.', 'Dwunastnica.', 'Wyspy trzustkowe.', 'Jelito grube.'], dlaczego=['Jest wymieniony.', 'Jest wymieniona.', 'Są wymienione.', 'Tabela go przy komórkach D nie podaje.'])
n = [q['id'] for q in P].index('p-B-dokrewne-g-3') + 1
P.insert(n, dict(p['p-B-dokrewne-g-3'], id='p-B-dokrewne-g-4', typ='ocen', p='Oceń zdania o gastrynie i komórkach G.', ok=[True, True, False, False], str='330, 332–334', trud=3,
  odp=['Komórki G oddają gastrynę do krwi.', 'Na komórki okładzinowe gastryna działa parakrynnie.', 'Gastryna jest aminą, a histamina polipeptydem.', 'Kontakt ze światłem gruczołu mają w odźwierniku komórki główne, nie G.'],
  dlaczego=['Tak opisuje je schemat gruczołu.', 'Tak opisuje to tekst rozdziału, obok histaminy.', 'Polipeptydem jest gastryna.', 'Mają go komórki G, a głównych w odźwierniku brak.'], fakty=['J15-B125', 'J15-B150', 'J15-B172', 'J15-B173']))
q = p['p-B-dokrewne-is-1']; q['odp'].append('Ich hormon pobudza trzustkę do wydzielania wody i HCO3-.'); q['dlaczego'].append('To sekretyna z komórek S.'); q['ok'].append(1); q['fakty'].append('J15-B201')
Q('dokrewne-is-2', p='Które zdanie o hormonach komórek I i S jest prawdziwe?', ok=3, fakty='B197 B199 B200 B202',
  odp=['Hormon komórek I pobudza wydzielanie kwasu solnego.', 'Komórki I wydzielają sekretynę, a komórki S cholecystokininę.', 'Hormon komórek S nasila opróżnianie żołądka.', 'Hormon komórek S hamuje kwas solny i opróżnianie żołądka.'],
  dlaczego=['Cholecystokinina je hamuje.', 'Jest odwrotnie.', 'Sekretyna je hamuje.', 'Prawda, to oba hamujące działania sekretyny.'])
Q('dokrewne-is-3', p='Którego działania tabela nie przypisuje cholecystokininie?', ok=0, trud=3, fakty='B199 B202',
  odp=['Hamowania opróżniania żołądka.', 'Hamowania wydzielania kwasu solnego.', 'Wywoływania skurczu pęcherzyka żółciowego.', 'Pobudzania trzustki do wydzielania enzymów.'],
  dlaczego=['To działanie sekretyny.', 'CCK hamuje kwas.', 'To działanie CCK.', 'To działanie CCK.'])
Q('dokrewne-ln-3', p='Które połączenie komórki, hormonu i działania jest błędne?', ok=1, trud=3, fakty='B211 B212 B213 B214 B215 B217 B218',
  odp=['Komórki L – GLP-1 – hamowanie głodu.', 'Komórki L – peptyd YY – pobudzanie insuliny.', 'Komórki N – neurotensyna – hamowanie kwasu solnego.', 'Komórki L – GLP-1 – pobudzanie insuliny.'],
  dlaczego=['To prawda.', 'Peptyd YY nasila wchłanianie wody i jonów w jelicie grubym.', 'To prawda.', 'To prawda.'])
for q in P: q['str'] = k[q['karta']]['str'] if q['id'] != 'p-B-dokrewne-g-4' else q['str']

# ---------- SPIS FAKTÓW ----------
PRZ = {'B117': 'k-gruczoly-dna', 'B124': 'k-szyjka-sluzowe', 'B125': 'k-dokrewne-g', **{x: 'k-dokrewne-typy' for x in 'B174 B175 B176 B177 B178 B219 B224 B225 B255'.split()}}
for a, b in PRZ.items(): f[a]['karta'] = b
f['B125']['poziom'] = 'P3'
f['B102']['fakt'] = 'Podpis ryc. 15-14b umieszcza gruczoły przełykowe wpustowe (ECG) pod blaszką właściwą i blaszką mięśniową, czyli głębiej niż tekst s. 325.'
F.append({'id': 'J15-B259', 'str': '330', 'fakt': 'Pepsyna to główna proteaza; jej zymogenowym prekursorem jest pepsynogen z komórek głównych.', 'gdzie': 'podpis ryc. 15-17c', 'waga': 3, 'poziom': 'P3', 'karta': 'k-glowna'})
for m in M: m['fakty'] = [x for x in m['fakty'] if x[4:] not in PRZ]
M[:] = [m for m in M if m['fakty']]
fid = {x['id'] for x in F}
for q in P: assert set(q['fakty']) <= fid, q['id']
def zapisz(n, d):
    wz = (N / f'{n}_B.przed_flagi3.json').read_text(encoding='utf-8')
    ind = len(wz.split('\n')[1]) - len(wz.split('\n')[1].lstrip()) if '\n' in wz else None
    (TR / f'{n}_B.json').write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ('\n' if wz.endswith('\n') else ''), encoding='utf-8')
for n, d in (('karty', K), ('pytania', P), ('fakty', F), ('pominiete', M), ('usuniete', U)): zapisz(n, d)
print('kart', len(K), 'pytań', len(P), 'faktów', len(F))
