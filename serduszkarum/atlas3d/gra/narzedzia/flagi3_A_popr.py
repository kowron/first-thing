# -*- coding: utf-8 -*-
# FLAGI3-A: poprawki z tresc2/flagi3_A.json. Zawsze liczy od kopii narzedzia/*_A.przed_flagi3.json (można puścić drugi raz).
import json, re
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
K = json.loads((N / 'karty_A.przed_flagi3.json').read_text(encoding='utf-8'))
P = json.loads((N / 'pytania_A.przed_flagi3.json').read_text(encoding='utf-8'))
k = {c['id']: c for c in K}
SZ = '\n\n## Szczegóły na kolokwium\n'
def r(i, pole, a, b):
    assert k[i][pole].count(a) == 1, (i, pole, a)
    k[i][pole] = k[i][pole].replace(a, b)
def w(i, a, b): r(i, 'wi', a, b)
def pk(i, a, b): k[i]['punkty'][k[i]['punkty'].index(a)] = b

# 1. „Szczegóły na kolokwium” były powtórką akapitów: zostają tylko tam, gdzie mówią coś, czego wyżej nie ma
ZOST = {
 'k-jezyk-nitkowate': 'Grzybowate też rogowacieją, ale tylko lekko. Podsumowanie rozdziału idzie dalej: z nabłonkiem rogowaciejącym wymienia same nitkowate, a pozostałe trzy typy nazywa nierogowaciejącymi.',
 'k-jezyk-kapelusze': 'W dwóch miejscach książka mówi dwojako. Rogowacenie grzybowatych: tekst podaje „lekkie”, podsumowanie zalicza je do nierogowaciejących. Liczba kubków: według tekstu na grzybowatych i liściastych jest ich wiele, a według podpisu ryciny 15-5 na grzybowatych niewiele. Pewne jest to, że kubki tam są, ale najwięcej mają ich okolone.',
 'k-jezyk-okolone': 'Okolone są największe, ale nie najliczniejsze: najwięcej jest nitkowatych. Liczba 250 dotyczy jednej brodawki okolonej, a nie całego języka.',
 'k-jezyk-komorki': 'Uwaga na liczby: 50–100 to komórki w jednym kubku, a ok. 250 to kubki na jednej brodawce okolonej.',
 'k-zab-wypustki': 'Nazwisko Tomesa nosi też szczytowa wypustka ameloblastu z białkami szkliwa, więc czytaj, o której wypustce mowa.',
 'k-ogol-sluzowka': 'Blaszka mięśniowa należy do śluzówki, a nie do błony mięśniowej. Gruczoły i limfocyty nie rozstrzygają, po której stronie granicy jesteś, bo mogą być w obu warstwach.',
}
for c in K:
    if c['zr'] != 'J': continue
    assert c['wi'].count(SZ) == 1, c['id']
    c['wi'] = c['wi'].split(SZ)[0] + (SZ + ZOST[c['id']] if c['id'] in ZOST else '')

# 2. pojedyncze karty
i = 'k-usta-warga-wewnatrz'
w(i, 'Nabłonek jest gruby i nie rogowacieje.', 'Nabłonek jest wielowarstwowy płaski, gruby i nie rogowacieje.')
assert k[i]['tab'][2][2] == 'brak ślinowych i potowych'
k[i]['tab'][2] = ['Czerwień', 'wielowarstwowy płaski, bardzo cienki, rogowaciejący', 'brak ślinowych i potowych, zwilża ją ślina z języka']
k[i]['tab'][1][1] = 'wielowarstwowy płaski, gruby, nierogowaciejący'

i = 'k-jezyk-kapelusze'
w(i, ' Są uniesieniami tkanki łącznej pod nabłonkiem płaskim. Na pojedynczej brodawce, jak mówi podpis ryciny, kubków jest niewiele.', ' Na przekroju widać wyniosłości tkanki łącznej, które okrywa nabłonek wielowarstwowy płaski.')

i = 'k-jezyk-okolone'
k[i]['kr'] = 'Okolone to największe brodawki: 8–12 sztuk w linii przed bruzdą graniczną, z ok. 250 kubkami smakowymi na boku każdej. Do rowka wokół nich uchodzą surowicze gruczoły von Ebnera, które stale płuczą kubki.'
w(i, 'siedzi bardzo wiele kubków smakowych.', 'siedzą kubki smakowe: na każdej brodawce ok. 250, najwięcej ze wszystkich typów.')
k[i]['punkty'].insert(2, 'Ok. 250 kubków na boku każdej, najwięcej ze wszystkich')
k[i]['zast'].append('k-jezyk-gdzie-kubki')

i = 'k-jezyk-kubek'
w(i, ' Kubki stale obmywa przy tym płyn z małych gruczołów ślinowych.', '')
k[i]['wi'] += '\n\n## Gdzie leżą\nKubki mają trzy typy brodawek: okolone, grzybowate i liściaste, według podsumowania rozdziału na powierzchniach bocznych. Na nitkowatych ich nie ma. Nie są jednak związane tylko z brodawkami: leżą też poza nimi, rozsiane po grzbiecie i bokach języka. Tam również bez przerwy obmywa je wydzielina licznych małych gruczołów ślinowych.'
k[i]['punkty'].append('Także poza brodawkami, na grzbiecie i bokach języka')
k[i]['str'] = '319–320, 348'
K[:] = [c for c in K if c['id'] != 'k-jezyk-gdzie-kubki']

k['k-jezyk-smaki']['tab'] = [['Smak', 'Co go wywołuje', 'Mechanizm'],
 ['Słony', 'jony sodu (Na+)', 'kanał jonowy'], ['Kwaśny', 'jony wodorowe (H+) z kwasów', 'kanał jonowy'],
 ['Słodki', 'cukry i związki pokrewne', 'receptor z białkiem G'], ['Gorzki', 'alkaloidy i niektóre toksyny', 'receptor z białkiem G'],
 ['Umami', 'aminokwasy, np. kwas glutaminowy i asparaginowy', 'receptor z białkiem G']]

i = 'k-gardlo-migdalek-jezykowy'
k[i]['wi'] = re.sub(r'\n\n## Otoczenie\n.*?(?=\n\n## )', '', k[i]['wi'], flags=re.S); assert 'Otoczenie' not in k[i]['wi']
w(i, 'Tuż przed nią stoi rząd brodawek okolonych.', 'Tuż przed nią stoi rząd brodawek okolonych, a na samym korzeniu brodawek już nie ma.')
pk(i, 'Gardło: śluzówka wyściełająca', 'Brodawki tylko na przednich 2/3')

i = 'k-zab-ameloblasty'
w(i, 'Kolagenu w tej macierzy nie ma, są za to białka, przede wszystkim amelogenina.', 'Kolagenu w tej macierzy nie ma, inaczej niż w macierzy zębiny. Są za to inne białka, przede wszystkim mała (ok. 20 kD) amelogenina.')

i = 'k-zab-pochodzenie'
k[i]['wi'] = k[i]['wi'].split('\n\n## Kto przetrwa\n')[0]
pk(i, 'Odontoblasty żyją całe życie, ameloblasty giną', 'Brodawka zęba przekształca się w miazgę')

i = 'k-zab-szczelina'
w(i, 'Wyspecjalizowany odcinek jego nabłonka, nabłonek łączący, przytwierdza się do szkliwa przez zredukowany nabłonek szkliwa lub oszkliwie (cienką błonkę na szkliwie). Komórki trzymają się grubej błony podstawnej licznymi hemidesmosomami (połączeniami komórki z podłożem).',
  'Wyspecjalizowany odcinek nabłonka szczeliny, nabłonek łączący, przytwierdza się do szkliwa. Pośredniczy w tym zredukowany nabłonek szkliwa, czyli oszkliwie. Ma ono grubą błonę podstawną, a komórki nabłonka łączącego trzymają się jej licznymi hemidesmosomami (połączeniami komórki z podłożem).')

w('k-zab-cement', 'Przebudową zajmują się więc komórki, które same w cemencie siedzą.', 'W kości zębodołu macierz odnawiają osteoblasty i osteocyty, w cemencie robią to cementocyty.')

i = 'k-zab-miazga'
w(i, ' Siedzą w miazdze przez całe życie i pomagają utrzymać zębinę jako żywą tkankę.', ' Mają osobną kartę.')

i = 'k-zab-odontoblasty'
w(i, 'Są wysokie i spolaryzowane (mają dwa różne bieguny).', 'Są wysokie i spolaryzowane (mają dwa różne bieguny), a wywodzą się z grzebienia nerwowego.')
w(i, 'Po ukształtowaniu zęba nie znikają.', 'Po ukształtowaniu zęba nie znikają, zostają w miazdze do końca życia.')
w(i, 'Ich wypustki pozostają w kanalikach zębiny i tam utrzymują jej macierz.', 'Ich wypustki sięgają w głąb zębiny i dostarczają czynników, dzięki którym pozostaje ona żywą tkanką.')
k[i]['str'] = '321–322, 324'

i = 'k-zab-zebina'
w(i, 'Zębina to uwapniona tkanka, twardsza od kości.', 'Zębina to uwapniona tkanka, twardsza od kości. Przypada na nią większość masy zęba, a w jej wnętrzu kryje się komora z miazgą.')
k[i]['punkty'].insert(0, 'Większość masy zęba, otacza komorę')
k[i]['str'] = '320–322'

w('k-ogol-sluzowka', ' Splot Meissnera i splot w błonie mięśniowej razem tworzą jelitowy układ nerwowy.', '')
w('k-ogol-uklad-jelitowy', ' Brak lub uszkodzenie splotów, jak w chorobie Hirschsprunga czy Chagasa, zaburza więc ruchy przewodu.', '')

i = 'k-ogol-surowicza'
r(i, 'kr', 'Przełyk, zrośnięty z otoczeniem, ma grubą przydankę.', 'Przełyk, zrośnięty z otoczeniem, ma grubą przydankę, a surowiczą tylko na dolnym końcu.')
w(i, ' Przełyk takiego zawieszenia nie ma, bo łączy się bezpośrednio z tym, co go otacza.', '')
w(i, 'Zamiast surowiczej ma więc grubą przydankę, czyli tkankę łączną, która płynnie przechodzi w otaczające tkanki.', 'Zamiast surowiczej ma więc na większości długości grubą przydankę, czyli tkankę łączną, która płynnie przechodzi w otaczające tkanki. Wyjątkiem jest jego dolny koniec: ten pokrywa już błona surowicza.')
pk(i, 'Przełyk ma grubą przydankę', 'Przełyk: gruba przydanka, na dolnym końcu surowicza')
assert k[i]['tab'][2] == ['Gdzie', 'jama brzuszna', 'przełyk']
k[i]['tab'][2] = ['Gdzie', 'jama brzuszna, dolny koniec przełyku', 'przełyk poza dolnym końcem']
k[i]['str'] = '315–316, 347–348'

i = 'k-ogol-hirschsprung'
k[i]['t'] = 'Brak splotów: Hirschsprung i Chagas'
r(i, 'kr', 'a jelito poszerza się powyżej uszkodzenia', 'a przewód poszerza się powyżej uszkodzenia')
w(i, ' Sploty te leżą w błonie mięśniowej i w podśluzówce i razem tworzą jelitowy układ nerwowy. Problem dotyczy więc nerwów w ścianie.', '')
w(i, 'podobne skutki dla ruchów jelit', 'podobne skutki dla ruchów przewodu')

# 3. tabliczki z Bochenka: samo położenie, bez zdań ze szkoły podstawowej (nic nie dopisane)
r('k-usta-tab', 'kr', 'Początek przewodu pokarmowego, od szpary', 'Od szpary')
r('k-usta-tab-wargi', 'kr', 'Przednia ściana jamy ustnej: dwa fałdy', 'Dwa fałdy')
r('k-usta-tab-podniebienie', 'kr', 'Sklepienie jamy ustnej: z przodu', 'Z przodu')
r('k-gardlo-tab', 'kr', ', ok. 13 cm; tu krzyżują się drogi pokarmu i powietrza.', ', ok. 13 cm.')

# 4. pytania
p = {q['id']: q for q in P}
def Q(i, **z):
    q = p[i]; q.update(z)
    if q['typ'] != 'roznica': q.pop('z', None)
    if q['typ'] != 'kolokwium': q.pop('ef', None)
def odp(i, n, o, d, ok=None):
    q = p[i]; q['odp'][n] = o; q['dlaczego'][n] = d
    if ok is not None: q['ok'][n] = ok
EF = ['Właśnie te zdania są prawdziwe.']

Q('p-usta-warga-wewnatrz-1', p='Czerwień wargowa czy wewnętrzna strona wargi?', z=['czerwień wargowa', 'wewnątrz wargi'],
  odp=['nabłonek rogowaciejący, choć bardzo cienki', 'nabłonek gruby i nierogowaciejący', 'małe gruczoły ślinowe', 'zwilżanie śliną pochodzącą z języka', 'nabłonek wielowarstwowy płaski'],
  ok=[0, 1, 1, 0, 2], dlaczego=['Czerwień rogowacieje mimo cienkiego nabłonka.', 'Tak wygląda śluzowa strona wargi.', 'W czerwieni ich nie ma.', 'Czerwień nie ma własnych gruczołów ślinowych.', 'Różnią się grubością i rogowaceniem, nie typem.'],
  str='317', trud=2, fakty=['A-093', 'A-094', 'A-096', 'A-097'])
Q('p-usta-warga-wewnatrz-3', odp=['Od wewnątrz jest gruby nabłonek nierogowaciejący.', 'Czerwień pokrywa bardzo cienki nabłonek nierogowaciejący.', 'Małe gruczoły ślinowe są od wewnątrz i w czerwieni.', 'W środku wargi są mięśnie poprzecznie prążkowane.'],
  ok=[True, False, False, True], dlaczego=['Tak wygląda strona śluzowa.', 'Jest bardzo cienki, ale rogowaciejący.', 'W czerwieni gruczołów ślinowych brak.', 'Dają wardze dużą ruchomość.'], str='317', fakty=['A-091', 'A-093', 'A-094', 'A-096'])
odp('p-usta-sluzowka-wyscielajaca-3', 2, 'Blaszka właściwa śluzówki wyściełającej leży wprost na okostnej.', 'Tak jest w śluzówce żucia; tu pod spodem jest gruba podśluzówka.', False)
odp('p-jezyk-nitkowate-2', 3, 'Nitkowate mają nabłonek rogowaciejący, a okolone nierogowaciejący.', 'Okolone, tak jak liściaste, nie rogowacieją.')
Q('p-jezyk-gdzie-kubki-1', karta='k-jezyk-okolone')
Q('p-jezyk-gdzie-kubki-2', karta='k-jezyk-kubek')
odp('p-jezyk-gdzie-kubki-2', 0, 'Są na brodawkach grzybowatych i liściastych.', 'Oba typy mają kubki, choć najwięcej jest ich na okolonych.')
P[:] = [q for q in P if q['id'] not in ('p-jezyk-gdzie-kubki-3', 'p-jezyk-gdzie-kubki-4')]
Q('p-jezyk-kubek-2', typ='kolokwium', p='Które zdanie o drodze bodźca i sygnału w kubku jest prawdziwe?',
  odp=['Cząsteczki rozpuszczone w ślinie stykają się z mikrokosmkami w porze.', 'Włókna czuciowe wchodzą do kubka przez por smakowy.', 'Receptory smaku leżą na komórkach macierzystych u podstawy.', 'Cząsteczki docierają do receptorów przez błonę podstawną.'],
  ef=['A i B są poprawne', 'C i D są poprawne'], ok=0,
  dlaczego=['Tam trafiają na receptory komórek zmysłowych.', 'Wchodzą od dołu, przez błonę podstawną.', 'Leżą na komórkach zmysłowych.', 'Docierają od góry, przez por.', 'Zdanie B jest fałszywe.', 'Oba zdania są fałszywe.'], str='320', trud=2, fakty=['A-153', 'A-156', 'A-157'])
Q('p-jezyk-smaki-3', typ='kolokwium', p='Co wywołuje dany smak? Wskaż zdanie prawdziwe.',
  odp=['Gorzki wywołują alkaloidy i niektóre toksyny.', 'Słony wywołują jony wodorowe.', 'Umami wywołują aminokwasy, np. kwas asparaginowy.', 'Słodki wywołują cukry, przez kanały jonowe.'],
  ef=['A i C są poprawne', 'B i D są poprawne'], ok=4,
  dlaczego=['To bodźce smaku gorzkiego.', 'Słony to jony sodu, wodorowe dają kwaśny.', 'Drugi przykład to kwas glutaminowy.', 'Cukry tak, ale przez receptory z białkiem G.', EF[0], 'Oba zdania są fałszywe.'], trud=3, fakty=['A-159', 'A-160', 'A-161', 'A-162', 'A-163', 'A-165'])
Q('p-jezyk-zakazenia-3', p='Co NIE pasuje do zakażenia Herpes simplex 1?', odp=['wykwit na skórze w pobliżu ust', 'przejście wirusa z nerwów do nabłonka', 'białe naloty po bokach języka', 'pęcherzyki lub owrzodzenia śluzówki'],
  ok=2, dlaczego=['Tak nazywa się zmiana na skórze.', 'Dzieje się to przy osłabionej obronie.', 'Leukoplakię może wywoływać wirus Epsteina-Barr.', 'Taka zmiana w ustach to nadżerka.'], trud=2, fakty=['A-076', 'A-077', 'A-081', 'A-213'])
Q('p-gardlo-migdalek-jezykowy-3', p='Które zdanie o korzeniu języka jest fałszywe?', odp=['to tylna jedna trzecia języka', 'leżą na nim duże migdałki językowe', 'brodawki okolone stoją na nim, za bruzdą graniczną', 'od części z brodawkami dzieli go bruzda graniczna'],
  ok=2, dlaczego=['Przednie dwie trzecie zajmują brodawki.', 'To ich miejsce.', 'Okolone stoją przed bruzdą graniczną.', 'Bruzda ma kształt litery V.'], str='318–319', trud=2, fakty=['A-112', 'A-113', 'A-114', 'A-134'])
odp('p-zab-szkliwo-2', 2, 'Jony fluorkowe mogą się tylko osadzać na kryształach, bez wbudowania.', 'Kryształy mogą je wbudować albo zaadsorbować.')
odp('p-zab-szkliwo-3', 1, 'Szkliwo zawiera niewielką ilość włókien kolagenowych.', 'Kolagenu nie ma w nim wcale.')
odp('p-zab-szkliwo-3', 3, 'Szkliwo zawiera niewielką ilość białek.', 'Białek jest bardzo mało, ale są.')
p['p-zab-szkliwo-3']['p'] = 'Skład szkliwa i fluor.'
odp('p-zab-ameloblasty-2', 2, 'Amelogenina to główne białko strukturalne tworzącej się zębiny.', 'Rozwijającego się szkliwa; w zębinie jest kolagen typu I.', False)
odp('p-zab-rozwoj-dzwon-3', 3, 'Narząd szkliwotwórczy powstaje z mezenchymy szczęk.', 'Powstaje z nabłonka, który wrasta w mezenchymę.')
p['p-zab-rozwoj-dzwon-3']['fakty'] = [{'A-171': 'A-276'}.get(x, x) for x in p['p-zab-rozwoj-dzwon-3']['fakty']]
odp('p-zab-rozwoj-warstwy-2', 1, 'Substancja międzypryzmatyczna wapnieje wolniej niż pryzmaty.', 'Znacznie wolniej, ale w końcu je scala.')
p['p-zab-rozwoj-warstwy-2']['fakty'] = [{'A-200': 'A-289'}.get(x, x) for x in p['p-zab-rozwoj-warstwy-2']['fakty']]
Q('p-zab-pochodzenie-1', typ='ocen', p='Skąd pochodzą tkanki zęba i przyzębia?',
  odp=['Ameloblasty pochodzą z ektodermy wyściełającej usta zarodka.', 'Odontoblasty pochodzą z mezodermy, tak jak większość miazgi.', 'Komórki cementu pochodzą z mezenchymy wokół narządu szkliwotwórczego.', 'Brodawka zęba przekształca się w cement.'],
  ok=[True, False, True, False], dlaczego=['To komórki nabłonkowe.', 'Z mezodermy jest większość miazgi, odontoblasty z grzebienia nerwowego.', 'Tak samo inne tkanki przyzębia.', 'Przekształca się w miazgę.'], str='321, 324', fakty=['A-237', 'A-238', 'A-239', 'A-290', 'A-294'])
# karta o pochodzeniu nie mówi już o dalszym życiu komórek (jest w k-zab-odontoblasty), więc i pytanie
Q('p-zab-pochodzenie-3', p='Zawiązek i to, co z niego powstaje.', fakty=['A-237', 'A-239', 'A-290', 'A-294'])
odp('p-zab-pochodzenie-3', 0, 'Brodawka zęba przekształca się w miazgę.', 'To mezenchyma we wnętrzu dzwonu.')
odp('p-zab-pochodzenie-3', 2, 'Tkanki przyzębia pochodzą z mezenchymy wokół zawiązka.', 'Z niej są m.in. komórki cementu.')
odp('p-zab-cement-1', 3, 'zębina korzenia', 'Cement ją pokrywa, ale do przyzębia ona nie należy.')
odp('p-zab-ozebna-2', 3, 'Jego pęczki wnikają w kość i łączą ją ze szkliwem.', 'Łączą kość z cementem.', False)
odp('p-zab-miazga-1', 2, 'Jej komórki macierzyste są nabłonkowe.', 'Są mezenchymalne.')
odp('p-zab-miazga-1', 3, 'To głównie mezenchymalna tkanka łączna zbita.', 'To tkanka łączna luźna.')
Q('p-zab-miazga-2', typ='kolokwium', p='Które zdanie o kanale korzenia i jego otworze jest prawdziwe?',
  odp=['Przez otwór wierzchołkowy nie przechodzą naczynia limfatyczne.', 'Kanał korzenia to zwężenie komory zęba.', 'Otwór wierzchołkowy leży na wysokości szyjki.', 'Przez otwór wierzchołkowy przechodzą naczynia i włókna nerwowe.'],
  ef=['A i C są poprawne', 'B i D są poprawne'], ok=5,
  dlaczego=['Przechodzą krwionośne i limfatyczne.', 'Zwęża się tak w każdym korzeniu.', 'Leży na końcu korzenia.', 'Wchodzą do komory i z niej wychodzą.', 'Oba zdania są fałszywe.', EF[0]], str='320–321', trud=2)
Q('p-zab-zebina-4', odp=['proteoglikany w macierzy', 'macierz z kolagenem typu II', 'największy udział w masie zęba', 'twardość większa niż kości'],
  ok=1, dlaczego=['Są w części organicznej macierzy.', 'W zębinie jest kolagen typu I.', 'To z niej jest większość zęba.', 'Zębina jest twardsza od kości.'], str='320–321', fakty=['A-178', 'A-194', 'A-196'])
odp('p-zab-wypustki-2', 3, 'Kanalik zębinowy przechodzi przez zębinę i ciągnie się w szkliwie.', 'Biegnie przez całą grubość zębiny, ale w szkliwie wypustek już nie ma.', False)
odp('p-zab-czucie-1', 2, 'Włókna wnikają w kanaliki z dala od wypustek odontoblastów.', 'Biegną wzdłuż wypustek.')
odp('p-zab-czucie-1', 3, 'Włókna wnikają w kanaliki od strony szkliwa.', 'Wnikają od strony miazgi, w pobliżu komory.')
Q('p-zab-czucie-3', typ='kolokwium', p='Które zdanie o odczuwaniu bodźców przez ząb jest prawdziwe?',
  odp=['Zimno, ciepło i kwaśne pH mogą być odczuwane jako ból.', 'Ciepło ząb odczuwa jako ból, a zimna nie odczuwa.', 'Włókna w kanalikach pobudza bodziec działający na płyn.', 'Włókna w kanalikach pobudza zasadowe, a nie kwaśne pH.'],
  ef=['A i C są poprawne', 'B i D są poprawne'], ok=4,
  dlaczego=['Różne bodźce, jedno wrażenie.', 'Zęby są wrażliwe i na zimno, i na ciepło.', 'Pośrednikiem jest płyn wewnątrz kanalika.', 'Wśród bodźców jest kwaśne pH.', EF[0], 'Oba zdania są fałszywe.'], trud=2, fakty=['A-208', 'A-209', 'A-210'])
odp('p-ogol-sluzowka-1', 5, 'gładkie komórki mięśniowe (miocyty)', 'Leżą w blaszce właściwej.')
odp('p-ogol-uklad-jelitowy-1', 1, 'Łączą się z nim tylko włókna przedzwojowe.', 'Dochodzą do niego włókna przed- i zazwojowe.')
odp('p-ogol-uklad-jelitowy-2', 1, 'Skurcze mieszające i przesuwające treść wytwarza splot Meissnera.', 'Robią to sploty błony mięśniowej, czyli Auerbacha.', False)
odp('p-ogol-surowicza-2', 1, 'Krezka zawiesza jelita i mocuje je do przedniej ściany brzucha.', 'Mocuje je do tylnej ściany.', False)
Q('p-ogol-surowicza-4', p='Które zdanie o przełyku jest fałszywe?', odp=['jest swobodnie zawieszony na krezce', 'na większości długości pokrywa go przydanka', 'łączy się bezpośrednio z sąsiednimi strukturami', 'jego dolny koniec pokrywa błona surowicza'],
  dlaczego=['Krezka zawiesza jelita.', 'To gruba warstwa tkanki łącznej.', 'Dlatego nie wisi luźno w klatce piersiowej.', 'To wyjątek: reszta przełyku ma przydankę.'], str='315–316, 347–348', trud=2)
odp('p-ogol-malt-3', 0, 'MALT tworzą komórki odpornościowe i grudki chłonne błony mięśniowej.', 'Leżą w śluzówce i podśluzówce.', False)
odp('p-ogol-hirschsprung-3', 2, 'Choroba Hirschsprunga to wada unerwienia jelita cienkiego.', 'Dotyczy jelita grubego i poszerza okrężnicę.', False)

# 5. spis faktów i pominięte: tylko zmiana karty przy przeniesionych i dołożonych
F = json.loads((TR / 'fakty_A.json').read_text(encoding='utf-8')); M = json.loads((TR / 'pominiete_A.json').read_text(encoding='utf-8'))
PRZ = {'A-118': 'k-jezyk-okolone', 'A-143': 'k-jezyk-okolone', 'A-144': 'k-jezyk-kubek', 'A-145': 'k-jezyk-kubek', 'A-146': 'k-jezyk-kubek', 'A-338': 'k-jezyk-kubek',
       'A-159': 'k-jezyk-smaki', 'A-161': 'k-jezyk-smaki', 'A-162': 'k-jezyk-smaki', 'A-163': 'k-jezyk-smaki', 'A-178': 'k-zab-zebina', 'A-091': 'k-usta-warga-wewnatrz', 'A-208': 'k-zab-czucie'}
for f in F:
    if f['id'] in PRZ: f['karta'] = PRZ[f['id']]
    if f['id'] == 'A-050': f['fakt'] = 'Przełyk na większości długości nie ma surowiczej, bo nie wisi swobodnie, tylko zrasta się z sąsiadami; wyjątkiem jest dolny koniec (tab. 15-2, s. 347).'
for m in M: m['fakty'] = [x for x in m['fakty'] if x not in PRZ]
fid = {f['id'] for f in F}
for q in P: assert set(q['fakty']) <= fid, q['id']
def zapisz(n, d, wz):
    ind = 1 if wz.startswith('[\n {') else 2 if wz.startswith('[\n  ') else None
    (TR / n).write_text(json.dumps(d, ensure_ascii=False, indent=ind) + ('\n' if wz.endswith('\n') else ''), encoding='utf-8')
for n, d in (('karty_A.json', K), ('pytania_A.json', P), ('fakty_A.json', F), ('pominiete_A.json', M)): zapisz(n, d, (TR / n).read_text(encoding='utf-8'))
print('kart', len(K), 'pytań', len(P))
