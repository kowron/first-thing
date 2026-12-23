p='karty_tresc.py'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
def karta(kid, nast, nowa):
    global s
    a=s.index("K['%s'] = dict(" % kid); b=s.index("K['%s'] = dict(" % nast)
    s=s[:a]+nowa.strip('\n')+'\n\n'+s[b:]

karta('k-dokrewne-ec', 'k-rakowiak', """
K['k-dokrewne-ec'] = dict(
 t='Komórki EC: serotonina i substancja P',
 kr='Komórki EC występują w żołądku oraz w jelicie cienkim i grubym. Wydzielają serotoninę i substancję P, które wzmagają ruchy jelit. W dnie żołądka są małe i siedzą u podstawy gruczołów.',
 wi=wi(
  ('Zasięg', 'Trafisz na nie w żołądku, w jelicie cienkim i w jelicie grubym, czyli na dużo dłuższym odcinku niż komórki G. Siedzą pojedynczo, rozproszone między innymi komórkami nabłonka. Skrót EC pochodzi od nazwy enterochromafinowe.'),
  ('Dwa produkty', 'Pierwszy to serotonina, inaczej 5-hydroksytryptamina. Drugi to substancja P. Oba sprawiają, że motoryka, czyli ruchliwość jelit, rośnie.'),
  ('W dnie żołądka', 'Komórki enteroendokrynowe wytwarzające tu serotoninę są niewielkie i zajmują części podstawne gruczołów, czyli ich najgłębsze odcinki. Inaczej jest w odźwierniku, gdzie część komórek dokrewnych, w tym komórki G, sięga światła gruczołu.'),
  ('Szczegóły na kolokwium', 'Produkty to serotonina i substancja P, nie gastryna i nie somatostatyna. Działanie to nasilenie motoryki, a nie wpływ na wydzielanie kwasu. W tabeli ruchy jelit nasila także motylina z komórek Mo, ale tamte leżą głównie w jelicie cienkim. Odpowiedź, że komórki EC są tylko w jelicie, jest błędna, bo obejmują też żołądek. Z tych komórek wywodzą się rakowiaki.')),
 punkty=['Żołądek, jelito cienkie i grube', 'Serotonina (5-hydroksytryptamina)', 'Substancja P', 'Wzmagają ruchy jelit', 'W dnie – przy podstawie gruczołów'],
 tab=None,
 str='333–334')
""")

karta('k-rakowiak', 'k-dokrewne-typy', """
K['k-rakowiak'] = dict(
 t='Rakowiak: gdy serotoniny jest za dużo',
 kr='Rakowiaki to guzy wywodzące się z komórek EC. Objawy wynikają z nadmiernego wydzielania serotoniny: rośnie ruchliwość jelit, a przewlekły nadmiar może kurczyć naczynia śluzówki i niszczyć tkanki.',
 wi=wi(
  ('Skąd się bierze', 'Nowotwór wyrasta z enteroendokrynowych komórek EC, tych samych, które w zdrowym nabłonku żołądka i jelit wydzielają serotoninę. Kłopot nie polega na nowym, obcym związku, lecz na tym, że zwykłego hormonu jest o wiele za dużo.'),
  ('Objawy z jelit', 'Serotonina w normalnych warunkach zwiększa motorykę jelit. W nadmiarze to działanie się nasila, więc obraz kliniczny da się wyprowadzić wprost z funkcji hormonu.'),
  ('Objawy z naczyń', 'Serotonina jest jednocześnie hormonem i neuroprzekaźnikiem (przenosi sygnały nerwowe). Jeżeli jej wysoki poziom utrzymuje się przewlekle, naczynia krwionośne błony śluzowej mogą się kurczyć, a następstwem jest uszkodzenie tkanek.'),
  ('Szczegóły na kolokwium', 'Rakowiak to guz z komórek EC, a nie z komórek G, D ani kubkowych. Winna jest serotonina w nadmiarze. Naczynia się kurczą, a nie rozszerzają, i dzieje się tak przy długo utrzymującym się wysokim poziomie. Nie myl rakowiaka z mięśniakiem: mięśniak to łagodny guz z komórek mięśni gładkich, najczęstszy w żołądku i jelicie cienkim.')),
 punkty=['Guz z komórek EC', 'Objawy – nadmiar serotoniny', 'Silniejsza motoryka jelit', 'Przewlekle – skurcz naczyń i uszkodzenie tkanek'],
 tab=[['Cecha', 'Rakowiak', 'Mięśniak gładkokomórkowy'], ['Z czego', 'komórki EC (dokrewne)', 'komórki mięśni gładkich'], ['Co charakterystyczne', 'nadmiar serotoniny', 'łagodny, bywa duży']],
 str='333, 335')
""")

# kmo
r(" Jedno działanie pobudza więc inny narząd, drugie hamuje żołądek. Te komórki działają więc z jelita i na trzustkę, i na żołądek."," Działają więc z jelita i na trzustkę, i na żołądek.")
r("Insulinę pobudza również GLP-1 z komórek L, ale tamte leżą w innym odcinku.","Insulinę pobudza i kwas hamuje również GLP-1 z komórek L, który dodatkowo tłumi głód, a jego komórki leżą dalej, w jelicie krętym i grubym.")
# ln
r(" Komórka L jest więc ciekawym przykładem: jeden typ komórki daje dwa różne hormony o częściowo wspólnym działaniu.","")
r(" Z trzech wymienionych hormonów tylko neurotensyna ma jedno działanie.","")
r(" Trzy hormony, jeden wspólny kierunek."," Podobnie działa GIP z komórek K, który tak jak GLP-1 pobudza insulinę i hamuje kwas.")
r("Peptyd YY wpływa na wodę i elektrolity w jelicie grubym, czyli w okrężnicy, a nie w żołądku.","Ze wszystkich hormonów tabeli tylko przy GLP-1 wymieniono hamowanie poczucia głodu.")
# podśluzówka
r("('Z czego jest', 'Błona podśluzowa we wszystkich częściach żołądka to przede wszystkim tkanka łączna luźna.","('Z czego jest', 'Błona podśluzowa leży między błoną śluzową a mięśniową. We wszystkich częściach żołądka to przede wszystkim tkanka łączna luźna.")
a=s.index("('Kto w niej mieszka', 'Jest tu sporo komórek obronnych"); b=s.index("\n", a)
s=s[:a]+"('Kto w niej mieszka', 'Jest tu znacząca liczba komórek obronnych: komórki limfatyczne, makrofagi (komórki pochłaniające) i komórki tuczne. Ta sama tkanka, razem z jej naczyniami i komórkami, wypełnia środek każdego fałdu.'),"+s[b:]
r("Ich obecność to cecha pustego, nierozciągniętego narządu.","Ich obecność to cecha pustego, nierozciągniętego narządu, dlatego na skrawku z rozciągniętego żołądka można ich nie zobaczyć.")
r("Fałdy widać w pustym narządzie, znikają przy napełnieniu.","Gruczołów żołądkowych tu nie szukaj: leżą wyżej, w blaszce właściwej błony śluzowej.")
# dwie drogi
r(" Te same sygnały pozwalają jednym odcinkom przewodu wpływać na pracę innych.","")
r("Skutki obejmują zarówno ruch, jak i wydzielanie – żadne z nich nie jest jedynym.","Przykład działania z bliska to somatostatyna wyciszająca pobliskie komórki. Przykład działania na odległość to GIP z jelita, który pobudza wydzielanie insuliny przez trzustkę.")
# spoczynek
r(" Aktywność komórki zmienia więc jej ultrastrukturę w sposób widoczny w mikroskopie elektronowym.","")
r(" Dzięki temu powierzchnia szczytowa rośnie bardzo wyraźnie. Komórka ma wtedy mnóstwo wypustek skierowanych do wnętrza kanalików."," Większa błona sprzyja dyfuzji i pompowaniu jonów. Sygnałem do tej przebudowy są włókna przywspółczulne, histamina i gastryna.")
# szyjka
r(" Niedojrzałość tych komórek nie oznacza, że nic nie wydzielają.","")
# gruczoły dna
r(" Gruczoły są długie i cewkowe, a przez grubość blaszki właściwej przechodzą w całości."," Komórki śluzowe powierzchniowe, które kryją dołki i światło, nie należą do czterech typów gruczołowych.")
# wrzody
r("Śluzówkę przełyku, żołądka i jelita dzieli więc wspólne ryzyko, gdy przewaga jest po stronie czynników niszczących.","Najdalszy odcinek na tej liście, jelito kręte, to końcowa część jelita cienkiego.")
# G i D
r(" Jej hormon nie działa więc jak sygnał wysyłany daleko, lecz jak głos dla najbliższych sąsiadów."," Wyspy trzustkowe to jedyne miejsce na tej liście leżące poza samym przewodem pokarmowym.")
# odźwiernik
r("Długi dołek i krótsza, spiralna część wydzielnicza tworzą razem układ łatwy do zapamiętania.","Nie ma tu komórek okładzinowych ani głównych.")
# dołki, nabłonek, IS
r("('Co wyściela i co rośnie obok',","('Nabłonek i jego odnowa',")
r("kontakt z żrącym sokiem","kontakt ze żrącym sokiem")
r(" Wrzody mogą powstać wszędzie tam, gdzie obrona ze śluzu i wodorowęglanów przegrywa z atakiem."," Powłoka leży dokładnie między nabłonkiem a zawartością narządu.")
r("Poza znanym wpływem na te narządy warto pamiętać brzmienie z tabeli:","Poza hamowaniem kwasu oba hormony sterują narządami pomocniczymi:")
r(" Tabela 15-1 zestawia to w rubrykach: co dany hormon pobudza i co hamuje.","")
r(" Ich źródłem pozostaje jelito cienkie."," Hamowanie kwasu przez hormony z jelit dotyczy też GIP, GLP-1, peptydu YY i neurotensyny.")
open(p,'w',encoding='utf-8').write(s)
