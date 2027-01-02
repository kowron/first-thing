# -*- coding: utf-8 -*-
# FLAGI3-EF: poprawki z tresc2/flagi3_EF.json. Zawsze liczy od kopii narzedzia/*.przed_flagi3.json (można puścić drugi raz).
import json, re, shutil
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
PLIKI = ('karty_E', 'karty_F', 'pytania_EF', 'fakty_EF', 'pominiete_EF')
for n in PLIKI:
    if not (N / f'{n}.przed_flagi3.json').exists(): shutil.copy2(TR / f'{n}.json', N / f'{n}.przed_flagi3.json')
wcz = lambda n: json.loads((N / f'{n}.przed_flagi3.json').read_text(encoding='utf-8'))
E, FK, P, F, M = (wcz(n) for n in PLIKI)
k = {c['id'][5:]: c for c in E + FK if c['id'].startswith('k-16-')}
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
    assert len(n) == 1, (i, nagl); cz[n[0]] = f'## {nowy or nagl}\n{t}'; k[i]['wi'] = '\n\n'.join(cz)
def q(i, **z): p[i].update(z)
def odp(i, n, o, d, ok=None):
    p[i]['odp'][n] = o; p[i]['dlaczego'][n] = d
    if ok is not None: p[i]['ok'][n] = ok
SZ = 'Szczegóły na kolokwium'

# ---- 0, 33, 34: przyuszna
i = 'slinianka-przyuszna'
k[i].update(la='glandula parotidea', en='Parotid gland', str='351, 353–354',
  tab=[['Cecha', 'Przyusznica'], ['typ', 'rozgałęziony gruczoł surowiczy'], ['części wydzielnicze', 'wyłącznie pęcherzyki'], ['enzym', 'α-amylaza, obficie'], ['białka ochronne', 'bogate w prolinę']])
pk(i, 'międzykomórkowe kanaliki wydzielnicze', 'amylaza czeka w ziarnistościach')
sek(i, 'Kanaliki między komórkami', 'Pęcherzyki są gęsto upakowane i wszystkie tego samego rodzaju. Na skrawku nie znajdziesz więc jasnych cewek ani półksiężyców. W komórkach widać za to wyraźnie ziarnistości z zapasem białek. Podobna do przyusznicy jest trzustka, a jak je rozróżnić, mówi osobna karta w trzustce.', 'Jak ją poznać')
sek(i, SZ, 'Przyuszna składa się „tylko” z pęcherzyków surowiczych, a nie „głównie”. Jej ślina jest wodnista, nie śluzowa. Amylaza rozkłada węglowodany, nie lipidy. Białka bogate w prolinę działają przeciw drobnoustrojom, a nie trawią pokarmu. Lizozym wymienia się w rozdziale przy komórkach podżuchwowej i podjęzykowej. Zestawienie wszystkich trzech ślinianek jest na karcie podjęzykowej.')

# ---- 33: podżuchwowa, podjęzykowa, skład śliny
k['slinianka-podszczekowa']['tab'] = [['Cecha', 'Podżuchwowa'], ['udział w ślinie', 'dwie trzecie'], ['przeważają', 'pęcherzyki surowicze'], ['jednostki mieszane', 'cewka śluzowa z półksiężycem'], ['komórki surowicze dają', 'amylazę, białka z proliną, lizozym']]
k['slinianka-podjezykowa']['tab'] = [['Ślinianka', 'Części wydzielnicze', 'Wydzielina'], ['przyuszna', 'tylko pęcherzyki surowicze', 'surowicza, wodnista'], ['podżuchwowa', 'głównie pęcherzyki surowicze', 'śluzowo-surowicza'], ['podjęzykowa', 'głównie cewki śluzowe', 'śluzowo-surowicza, przewaga śluzu']]
i = 'slina-sklad'
k[i]['tab'] = [['Komórki', 'Układ'], ['surowicze', 'okrągłe lub owalne pęcherzyki'], ['śluzowe', 'wydłużone cewki'], ['mioepitelialne', 'obejmują pęcherzyki i cewki']]
r(i, ' Przyusznica natomiast składa się wyłącznie z części surowiczych, dlatego jej ślina jest wodnista.', ' Dokładne zestawienie trzech dużych par jest na karcie podjęzykowej.')

# ---- 4, 8, 9, 10, 11
r('unerwienie-slinianek', ' Nie odpowiadaj też, że pobudzenie zwiększa podziały komórek: tego ten rozdział nie łączy z nerwami.', '')
r('przewody-slinianek', ' Jeśli na jednym przekroju jedna ściana wygląda cienko, a obok piętrowo, to nie błąd cięcia, lecz cecha tych przewodów.', '')
r('suchosc-w-ustach', 'Wszystkie trzy przyczyny dotyczą dużych ślinianek, bo to one dają większość płynu.', 'Wszystkie trzy przyczyny uderzają w duże gruczoły ślinowe.')
r('przewod-trzustkowy', ' Liczba ta to jeden z ulubionych szczegółów testowych.', '')
r('glowne-gruczoly-slinowe', ' Pytania często zamieniają „duże” z „drobne” albo przesuwają liczbę litrów w dół lub w górę.', '')
k['rak-trzustki']['str'] = '356'
for n in (1, 2, 3): p[f'rak-trzustki-{n}']['str'] = '356'

# ---- 12, 13, 35: enzymy
i = 'enzymy-trzustkowe'
k[i].update(t='Co jedzie w ziarnach: zymogeny proteaz', la='zymogena pancreatica', en='Pancreatic zymogens and nucleases',
  kr='Ziarna w wąskim szczycie komórki pęcherzykowej niosą proteazy jako nieczynne zymogeny, w tym mniej znane proelastazę i kalikreinogen. Obok proteaz trzustka wytwarza α-amylazę, lipazy oraz dwie nukleazy: DNA-azę i RNA-azę.',
  punkty=['ziarna w wąskim szczycie komórki', 'zymogeny: także proelastaza i kalikreinogen', 'nukleazy: DNA-aza i RNA-aza', 'trypsyna kaskadowo włącza inne proteazy'],
  tab=[['Grupa', 'Co do niej należy'], ['zymogeny proteaz', 'trypsynogen, chymotrypsynogen, prokarboksypeptydazy, proelastaza, kalikreinogen'], ['nukleazy', 'DNA-aza, RNA-aza'], ['pozostałe enzymy', 'α-amylaza, lipazy']])
sek(i, 'Co jest w środku', 'Proteazy czekają tu jako zymogeny, czyli nieczynne prekursory. Obok znanych ze szkoły trypsynogenu, chymotrypsynogenu i prokarboksypeptydaz są jeszcze dwa: proelastaza i kalikreinogen. Poza proteazami trzustka wytwarza α-amylazę, lipazy i nukleazy. Te ostatnie są dwie: DNA-aza oraz RNA-aza.')
sek(i, 'Strażnik w paczce', 'W dwunastnicy enteropeptydaza przecina trypsynogen i powstaje trypsyna. Ta uruchamia kaskadowo pozostałe proteazy. Wystarczy więc jeden włączony enzym, by ruszyła cała grupa. Jak trzustka broni się przed zbyt wczesnym startem, mówi karta o trzech zabezpieczeniach.', 'Reakcja łańcuchowa')
sek(i, SZ, 'Proelastaza i kalikreinogen należą do zymogenów. Jako zymogeny rozdział wymienia proteazy, a nie α-amylazę, lipazy czy nukleazy. Ziarna leżą przy szczycie, nie przy jądrze. Trypsynogen przecina enteropeptydaza, a dalsze proteazy aktywuje trypsyna: nie zamieniaj tych dwóch enzymów.')
r('zapalenie-trzustki', 'Trzy zabezpieczenia opisane przy ziarnach normalnie temu zapobiegają.', 'Trzy zabezpieczenia przed samotrawieniem normalnie temu zapobiegają.')

# ---- 14: droga białka
i = 'droga-bialka'
k[i].update(str='359, 371',
  kr='Po szczytowej stronie jądra leżą liczne kompleksy Golgiego, a przy nich wakuole zagęszczające wydzielinę i ziarna zymogenu. Cholecystokinina (CCK) pobudza egzocytozę, która opróżnia ziarna do bardzo małego światła pęcherzyka.',
  punkty=['Golgi po szczytowej stronie jądra', 'liczne kompleksy Golgiego', 'przy nich wakuole zagęszczające', 'CCK pobudza egzocytozę ziaren', 'w świetle: świeżo uwolnione białka'],
  tab=[['Struktura', 'Gdzie'], ['kompleksy Golgiego', 'szczytowa strona jądra'], ['wakuole zagęszczające', 'przy aparacie Golgiego'], ['ziarna zymogenu', 'wąski szczyt komórki'], ['świeżo uwolnione białka', 'małe światło pęcherzyka']])
wi(i, ('Po której stronie jądra', 'Białko z szorstkiej siateczki trafia do aparatu Golgiego: to już znasz. Nowe jest położenie. W tej komórce Golgi zajmuje szczytową stronę jądra, czyli tę zwróconą ku światłu. Nie jest też jeden: komórka pęcherzykowa ma liczne jego kompleksy, a do tego obfitą szorstką siateczkę. Stoisz właśnie nad stosami ich wygiętych cystern.'),
  ('Wakuole zagęszczające', 'Z aparatem Golgiego związane są wakuole zagęszczające, czyli pęcherzyki, w których wydzielina się skupia. Tuż obok leżą liczne ziarna z zymogenem. W mikroskopie elektronowym ziarna wyglądają jak ciemne kule. Wakuol szukaj przy Golgim, a głównego magazynu ziaren w wąskim końcu komórki.'),
  ('Sygnał do wyrzutu', 'Egzocytozę enzymów pobudza cholecystokinina. Uwalniają ją komórki enteroendokrynne dwunastnicy, gdy dociera do nich pokarm z żołądka. Zawartość ziaren trafia do światła pęcherzyka. Jest ono bardzo małe i zawiera białka dopiero co wypuszczone z komórek.'),
  (SZ, 'Aparat Golgiego leży po szczytowej, a nie podstawnej stronie jądra. Jego kompleksów jest wiele, nie jeden. Wakuole zagęszczające są związane z Golgim, nie z siateczką gładką. Egzocytozę ziaren pobudza CCK, a nie sekretyna: ta działa na komórki przewodów. Białka wychodzą do światła pęcherzyka, nie do naczyń.'))

# ---- 34: porównanie z trzustką tylko w trzustka-mieszana i pecherzyk-trzustkowy
i = 'wstawka-slinianki'
k[i]['str'] = '352–354'
pk(i, 'bez komórek śródpęcherzykowych (inaczej niż w trzustce)', 'bliższe odcinki oplata mioepitelium')
sek(i, 'Nie myl z trzustką', 'Szukaj drobnego kółka z kilku niskich komórek w pobliżu pęcherzyków. Jeśli komórki są wysokie, a ich dolna część pasiasta, patrzysz już na następny odcinek. Obie rurki leżą blisko siebie, więc często trafiają na ten sam skrawek.', 'Które to piętro')
i = 'mioepitelialne'
k[i].update(str='352–353', tab=[['Cecha', 'Komórki mioepitelialne'], ['kształt', 'małe, spłaszczone'], ['wypustki', 'kilka, kurczliwe'], ['położenie', 'wewnątrz błony podstawnej'], ['rola', 'przesuwanie wydzieliny']])
pk(i, 'brak ich w pęcherzykach trzustki')
r(i, ' Pęcherzyki trzustki ich nie mają, co odróżnia je od pęcherzyków ślinianek.', '')
r('mitochondria-prazkow', ' W trzustce przewodów prążkowanych nie ma, więc prążków tam nie zobaczysz.', '')
i = 'wstawka-trzustki'
k[i].update(str='356–357, 371', tab=[['Cecha', 'Wstawka', 'Przewód międzypłacikowy'], ['wielkość', 'najmniejszy przewód', 'większy'], ['nabłonek', 'płaski lub niski sześcienny', 'walcowaty, coraz wyższy'], ['początek', 'komórki śródpęcherzykowe', 'przewody wewnątrzpłacikowe'], ['dalej', 'przewód wewnątrzpłacikowy', 'przewód główny']])
r(i, ' Uwaga na różnicę ze śliniankami: tam wstawki prowadzą do przewodów prążkowanych, których w trzustce nie znajdziesz.', ' W międzypłacikowych komórki są już walcowate, wyraźnie wyższe niż we wstawce.')
r(i, 'komórkami śródpęcherzykowymi, których ślinianki nie mają.', 'komórkami śródpęcherzykowymi.')
i = 'przewody-wewnatrzplacikowe'
pk(i, 'brak przewodów prążkowanych', 'wokół skąpa tkanka łączna')
r(i, ' W trzustce nie ma przewodów prążkowanych, więc nie zobaczysz tu pasiastych podstaw znanych z płacików ślinianek.', '')
r(i, ' Przewodów prążkowanych trzustka nie ma. Zdanie o przewodach prążkowanych w trzustce jest więc zawsze fałszywe.', ' Różnice między trzustką a przyusznicą zbiera osobna karta.')

# ---- dopełnienie (fakty zamiast skreślonych zdań)
r('unerwienie-slinianek', 'Ślina jest wtedy wodnista, a nie gęsta.', 'Ślina jest wtedy wodnista, a nie gęsta. Dwie cechy idą razem: dużo płynu i mało związków organicznych, więc „obfita, bogata w białka” to opis fałszywy.')
r('mitochondria-prazkow', 'leżące w dolnej części komórki. Ślina', 'leżące w dolnej części komórki. Chodzi o błonę podstawno-boczną, nie szczytową. Ślina')
r('enzymy-trzustkowe', 'Ziarna leżą przy szczycie, nie przy jądrze.', 'Nukleazy są dwie, DNA-aza i RNA-aza. Ziarna leżą przy szczycie, nie przy jądrze.')
r('przewody-wewnatrzplacikowe', 'Kolejność: wstawka,', 'Nabłonek rośnie z biegiem soku: niski we wstawce, walcowaty w większych przewodach płacika i coraz wyższy w międzypłacikowych. Kolejność: wstawka,')
r('wstawka-trzustki', 'Wstawki są najmniejszymi przewodami.', 'Wstawki są najmniejszymi przewodami. Dają płyn, a enzymy pochodzą z komórek pęcherzykowych.')
r('wstawka-slinianki', 'Obie rurki leżą blisko siebie, więc często trafiają na ten sam skrawek.', 'Na jednym skrawku można zobaczyć obie rurki naraz, dlatego porównuj wysokość komórek i ich podstawy.')

# ================= PYTANIA =================
S = 'slinianka-przyuszna'
for n in (1, 2, 3, 4): p[f'{S}-{n}']['str'] = '351, 353–354'
odp(S + '-2', 2, 'surowicze półksiężyce na końcach cewek', 'Nie należy: przyusznica nie ma cewek śluzowych.')
odp(S + '-2', 3, 'ślina wodnista', 'Należy: ślina jest surowicza i wodnista.'); q(S + '-2', fakty=['EF-099', 'EF-100', 'EF-021', 'EF-047'])
odp(S + '-4', 3, 'Białka bogate w prolinę zapoczątkowują rozkład węglowodanów.', 'Fałsz: robi to α-amylaza.', False); q(S + '-4', fakty=['EF-100', 'EF-048', 'EF-099'])

q('unerwienie-slinianek-1', p='Jaką ślinę daje pobudzenie przywspółczulne?',
  odp=['obfitą, wodnistą, bogatą w składniki organiczne', 'skąpą, wodnistą, ubogą w składniki organiczne', 'obfitą, wodnistą, ubogą w składniki organiczne', 'skąpą, gęstą, bogatą w składniki organiczne'],
  dlaczego=['Fałsz: składników organicznych jest mało.', 'Fałsz: śliny jest dużo.', 'Prawda: dużo płynu, mało związków organicznych.', 'Fałsz: jest obfita i rzadka.', 'Fałsz: A i B są błędne.', 'Fałsz: zdanie C jest prawdziwe.'])
q('unerwienie-slinianek-3', typ='kolokwium', p='Skąd komórki wydzielnicze ślinianek biorą płyn do śliny?',
  odp=['z przewodów prążkowanych', 'z naczyń włosowatych wokół przewodu głównego', 'z komórek plazmatycznych wokół przewodów', 'z naczyń włosowatych wokół jednostek wydzielniczych'],
  ef=['B i D są poprawne', 'wszystkie są niepoprawne'], ok=3,
  dlaczego=['Fałsz: one odbierają ze śliny jony.', 'Fałsz: chodzi o naczynia przy częściach wydzielniczych.', 'Fałsz: one uwalniają IgA.', 'Prawda: te włośniczki dostarczają płyn.', 'Fałsz: B jest błędne.', 'Fałsz: zdanie D jest prawdziwe.'], trud=2, fakty=['EF-091'])

q('enzymy-trzustkowe-1', typ='kolokwium', p='Które enzymy trzustka wydziela jako nieczynne zymogeny?', odp=['elastaza', 'α-amylaza', 'kalikreina', 'RNA-aza'],
  ef=['A i C są poprawne', 'B i D są poprawne'], ok=4,
  dlaczego=['Prawda: jako proelastaza.', 'Fałsz: zymogenami są proteazy.', 'Prawda: jako kalikreinogen.', 'Fałsz: to nukleaza, nie proteaza.', 'Prawda: obie to proteazy.', 'Fałsz: B i D nie są proteazami.'], fakty=['EF-176', 'EF-228'])
q('enzymy-trzustkowe-2', p='Gdzie zymogeny trzustki czekają na wydzielenie?',
  odp=['w ziarnach przy szczycie komórek wstawki', 'w wakuolach pod jądrem, przy podstawie komórki pęcherzykowej', 'w szczytowej części komórek śródpęcherzykowych', 'w ziarnach w wąskim szczycie komórki pęcherzykowej'],
  ef=['A i C są poprawne', 'wszystkie są niepoprawne'],
  dlaczego=['Fałsz: wstawka daje płyn z HCO3−.', 'Fałsz: ziarna leżą po stronie szczytowej.', 'Fałsz: te komórki należą do wstawki.', 'Prawda: tam gromadzą się ziarna zymogenu.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie D jest prawdziwe.'])
q('enzymy-trzustkowe-3', p='Enzymy i ziarna trzustki:',
  odp=['Trypsyna kaskadowo uruchamia pozostałe proteazy.', 'Nukleazy trzustki to DNA-aza i RNA-aza.', 'Kalikreinogen jest czynnym enzymem już w ziarnach.', 'Ziarna w szczycie komórki są cechą komórek wydzielających śluz.'],
  ok=[True, True, False, False], dlaczego=['Prawda: dlatego wystarczy włączyć trypsynę.', 'Prawda: są dwie.', 'Fałsz: to nieczynny zymogen.', 'Fałsz: to cecha komórek wydzielających białka.'], fakty=['EF-178', 'EF-228', 'EF-176', 'EF-158'])

q('mioepitelialne-3', odp=['małe i spłaszczone', 'kilka kurczliwych wypustek', 'obejmują też bliższe odcinki przewodów', 'leżą na zewnątrz błony podstawnej'],
  dlaczego=['Opisuje: są małe i płaskie.', 'Opisuje: mają kilka takich wypustek.', 'Opisuje: nie tylko pęcherzyki i cewki.', 'Nie opisuje: leżą wewnątrz błony podstawnej.'], trud=2)
for n in (1, 2, 3): p[f'mioepitelialne-{n}']['str'] = '352–353'

q('droga-bialka-1', typ='wyjatek', p='Które zdanie o komórce pęcherzykowej trzustki jest fałszywe?',
  odp=['Ma liczne kompleksy Golgiego.', 'Jej wakuole zagęszczające są związane z aparatem Golgiego.', 'Egzocytozę jej ziaren pobudza sekretyna.', 'Świeżo uwolnione białka trafiają do małego światła pęcherzyka.'],
  ok=2, dlaczego=['Prawdziwe: jest ich wiele.', 'Prawdziwe: leżą przy nim.', 'Fałszywe: pobudza ją CCK.', 'Prawdziwe: uwalnia je egzocytoza.'], fakty=['EF-203', 'EF-191', 'EF-192', 'EF-229'])
q('droga-bialka-2', odp=['po szczytowej stronie jądra', 'po podstawnej stronie jądra', 'obok jądra, przy błonie bocznej', 'między ziarnami a błoną szczytową'],
  dlaczego=['Prawda: od strony światła.', 'Fałsz: leży po stronie przeciwnej.', 'Fałsz: leży od strony szczytu.', 'Fałsz: przy samym szczycie są ziarna.', 'Fałsz: B i C są błędne.', 'Fałsz: zdanie A jest prawdziwe.'])
for n in (1, 2, 3): p[f'droga-bialka-{n}']['str'] = '359, 371'

q('trzustka-1', p='Wyspy trzustkowe to skupienia komórek:',
  odp=['mniejszych, podobnych do enteroendokrynnych', 'większych, podobnych do enteroendokrynnych', 'mniejszych, podobnych do śródpęcherzykowych', 'większych, podobnych do pęcherzykowych'],
  ef=['B i D są poprawne', 'wszystkie są niepoprawne'],
  dlaczego=['Prawda: tak opisuje je rozdział.', 'Fałsz: komórki wysp są mniejsze.', 'Fałsz: śródpęcherzykowe należą do wstawki.', 'Fałsz: pęcherzykowe wydzielają enzymy.', 'Fałsz: B i D są błędne.', 'Fałsz: zdanie A jest prawdziwe.'], fakty=['EF-142', 'EF-143'])
P.remove(p.pop('trzustka-4'))   # ten sam fakt jest teraz w trzustka-1

q('przewod-trzustkowy-3', odp=['Główny przewód biegnie przez całą długość gruczołu.', 'Nabłonek przewodów międzypłacikowych ma komórki walcowate.', 'Dziennie powstaje około 0,75 litra soku trzustkowego.', 'Ku przewodowi głównemu komórki międzypłacikowych stają się niższe.'],
  ok=[True, True, False, False], dlaczego=['Prawda: zbiera dopływy po drodze.', 'Prawda: są walcowate.', 'Fałsz: ok. 1,5 litra.', 'Fałsz: stają się coraz wyższe.'], trud=2, fakty=['EF-167', 'EF-171', 'EF-166'])

q('trzustka-regulacja-2', odp=['wydzielają ją komórki I', 'wydzielają ją komórki S', 'pobudza skurcz pęcherzyka żółciowego', 'hamuje opróżnianie żołądka', 'pobudza komórki pęcherzykowe do wydzielania enzymów', 'hamuje wydzielanie kwasu solnego'],
  ok=[0, 1, 0, 1, 0, 2], dlaczego=['Komórki I dają CCK.', 'Komórki S dają sekretynę.', 'Pęcherzyk kurczy CCK.', 'Opróżnianie hamuje sekretyna.', 'Enzymy zleca CCK.', 'Robią to oba hormony.'], fakty=['EF-199', 'EF-209', 'EF-210', 'EF-211'])
odp('trzustka-regulacja-3', 2, 'CCK hamuje wydzielanie kwasu solnego.', 'Prawda: poza trzustką działa też na żołądek.', True)
odp('trzustka-regulacja-3', 3, 'CCK pochodzi z komórek S, a sekretyna z komórek I.', 'Fałsz: jest odwrotnie.', False)
q('trzustka-regulacja-3', fakty=['EF-198', 'EF-193', 'EF-209', 'EF-210'])

q('slina-czynnosc-2', p='Który opis śliny jest poprawny?',
  odp=['laktoferyna: nieswoisty składnik odporności', 'lipaza: początek trawienia lipidów', 'laktoferyna: przeciwciało przeciw określonym patogenom', 'pH 7,0–7,4: odczyn prawidłowy'],
  dlaczego=['Prawda: tak jak lizozym.', 'Prawda: działa obok amylazy.', 'Fałsz: przeciw określonym patogenom działa IgA.', 'Fałsz: prawidłowe pH to 6,5–6,9.', 'Prawda: oba zdania A i B są prawdziwe.', 'Fałsz: C i D są błędne.'], fakty=['EF-003', 'EF-005', 'EF-007'])

q('sekretyna-3', typ='kolokwium', p='Które komórki trzustki pod wpływem sekretyny obficie wydzielają płyn z HCO3−?',
  odp=['śródpęcherzykowe', 'komórki wstawek', 'pęcherzykowe', 'komórki D wysp'], ef=['A i B są poprawne', 'wszystkie są niepoprawne'], ok=4,
  dlaczego=['Prawda: to początek wstawki.', 'Prawda: razem ze śródpęcherzykowymi.', 'Fałsz: one dają enzymy, pobudza je CCK.', 'Fałsz: one wydzielają somatostatynę.', 'Prawda: oba typy należą do dróg odprowadzających.', 'Fałsz: A i B są prawdziwe.'], trud=2, fakty=['EF-187', 'EF-186'])

O = 'ochrona-samotrawienie'
odp(O + '-1', 2, 'Proteazy aktywują się w przewodzie głównym.', 'Fałsz: dopiero w dwunastnicy.')
odp(O + '-1', 3, 'HCO3− wydzielają komórki pęcherzykowe.', 'Fałsz: śródpęcherzykowe i komórki wstawek.')
odp(O + '-2', 3, 'Wyższe pH usypia trypsynę, ale nie inne enzymy.', 'Fałsz: pomaga utrzymać nieczynne wszystkie enzymy.')
p[O + '-3'].pop('ef', None)
q(O + '-3', typ='roznica', p='Inhibitor trypsyny czy jony HCO3−?', z=['inhibitor trypsyny', 'jony HCO3−'],
  odp=['w ziarnach razem z trypsynogenem', 'podnosi pH w pęcherzykach i przewodach', 'zatrzymuje jeden enzym', 'z komórek śródpęcherzykowych i wstawek', 'chroni trzustkę przed samotrawieniem'], ok=[0, 1, 0, 1, 2],
  dlaczego=['Tam pakowany jest inhibitor.', 'Wyższe pH dają wodorowęglany.', 'Inhibitor dotyczy trypsyny.', 'Te komórki wydzielają HCO3−.', 'Oba są zabezpieczeniem.'], fakty=['EF-180', 'EF-181'])

q('komorka-pecherzykowa-2', odp=['Ma piramidalny kształt i jest spolaryzowana.', 'Ma obfitą szorstką siateczkę i liczne kompleksy Golgiego.', 'Jej ziarna zymogenu leżą między jądrem a błoną podstawną.', 'Od zewnątrz obejmują ją komórki mioepitelialne.'],
  ok=[True, True, False, False], dlaczego=['Prawda: ma dwa różne bieguny.', 'Prawda: wytwarza dużo białka.', 'Fałsz: leżą w wąskim szczycie.', 'Fałsz: pęcherzyki trzustki ich nie mają.'], fakty=['EF-188', 'EF-203', 'EF-205', 'EF-156'])

q('male-slinianki-1', p='Drobne gruczoły ślinowe są:', odp=['bez torebki, z długimi przewodami', 'bez torebki, z krótkimi przewodami', 'w torebce, z krótkimi przewodami', 'bez torebki, zwykle surowicze'],
  dlaczego=['Fałsz: przewody są krótkie.', 'Prawda: obie cechy się zgadzają.', 'Fałsz: torebki nie mają.', 'Fałsz: są zwykle śluzowe.', 'Fałsz: A i C są błędne.', 'Fałsz: zdanie B jest prawdziwe.'], fakty=['EF-118', 'EF-119'])
odp('male-slinianki-2', 3, 'wyjątkowe, surowicze, leżą przy brodawkach grzybowatych', 'Nie pasuje: surowicze są u podstawy brodawek okolonych.')
q('male-slinianki-2', fakty=['EF-120', 'EF-119', 'EF-121', 'EF-122'])

odp('suchosc-w-ustach-3', 1, 'Ślinotok towarzyszy zakażeniu wirusem świnki.', 'Fałsz: świnka daje suchość, ślinotok daje wścieklizna.')
q('suchosc-w-ustach-3', fakty=['EF-013', 'EF-015', 'EF-063', 'EF-014'])

q('trzustka-mieszana-2', odp=['delikatna osłonka z włókien sprężystych i sieć włośniczek', 'delikatna osłonka z włókien siateczkowych i sieć włośniczek', 'delikatna osłonka z włókien siateczkowych, bez włośniczek', 'gruba osłonka z włókien siateczkowych i sieć włośniczek'],
  ef=['A i D są poprawne', 'wszystkie są niepoprawne'], ok=1,
  dlaczego=['Fałsz: włókna są siateczkowe.', 'Prawda: nic więcej jej nie podtrzymuje.', 'Fałsz: sieć włośniczek jest bogata.', 'Fałsz: osłonka jest delikatna.', 'Fałsz: A i D są błędne.', 'Fałsz: zdanie B jest prawdziwe.'], fakty=['EF-141'])
q('trzustka-mieszana-3', p='Rozpoznajesz gruczoł na skrawku:', odp=['Część zewnątrzwydzielnicza trzustki przypomina śliniankę przyuszną.', 'Pęcherzyki trzustki otacza błona podstawna.', 'Przewód prążkowany w skrawku wskazuje na trzustkę.', 'Skupienie komórek dokrewnych wskazuje na przyusznicę.'],
  ok=[True, True, False, False], dlaczego=['Prawda: oba mają surowicze pęcherzyki.', 'Prawda: podtrzymuje ją delikatna osłonka.', 'Fałsz: w trzustce ich nie ma.', 'Fałsz: wyspy ma trzustka.'], fakty=['EF-152', 'EF-140', 'EF-153', 'EF-154'])

q('przewody-wewnatrzplacikowe-1', p='Od wstawki do przewodów międzypłacikowych nabłonek trzustki zmienia się:',
  odp=['z walcowatego w płaski', 'z niskiego sześciennego w wielowarstwowy płaski', 'z płaskiego lub niskiego sześciennego w walcowaty', 'z walcowatego w niski sześcienny'],
  ef=['A i D są poprawne', 'wszystkie są niepoprawne'], dlaczego=['Fałsz: jest odwrotnie.', 'Fałsz: w międzypłacikowych jest walcowaty.', 'Prawda: komórki stają się wyższe.', 'Fałsz: kierunek jest odwrotny.', 'Fałsz: A i D są błędne.', 'Fałsz: zdanie C jest prawdziwe.'], fakty=['EF-160', 'EF-166'])
odp('przewody-wewnatrzplacikowe-3', 1, 'Wokół przewodów i naczyń trzustki tkanka łączna jest skąpa.', 'Prawda: jest jej niewiele.')
odp('przewody-wewnatrzplacikowe-3', 2, 'Przewody wewnątrzpłacikowe są najmniejszymi przewodami trzustki.', 'Fałsz: najmniejsze są wstawki.')
q('przewody-wewnatrzplacikowe-3', fakty=['EF-165', 'EF-149', 'EF-206'])

odp('przewody-slinianek-3', 0, 'mioepitelialnych', 'Nie pasują: obejmują części wydzielnicze i bliższe odcinki przewodów.')
q('przewody-slinianek-3', fakty=['EF-083', 'EF-085', 'EF-086', 'EF-059'])
odp('mitochondria-prazkow-3', 1, 'mieszczą się w fałdach błony szczytowej', 'Nie pasuje: chodzi o błonę podstawno-boczną.')
q('mitochondria-prazkow-3', fakty=['EF-070', 'EF-069'])
q('wstawka-trzustki-3', p='Wstawka czy przewód międzypłacikowy trzustki?', z=['wstawka', 'międzypłacikowy'],
  odp=['najmniejszy przewód', 'komórki walcowate, coraz wyższe', 'zaczyna się komórkami śródpęcherzykowymi', 'nabłonek płaski lub niski sześcienny', 'uchodzi do przewodu głównego'], ok=[0, 1, 0, 0, 1],
  dlaczego=['Wstawki są najmniejsze.', 'Rosną ku przewodowi głównemu.', 'To początek wstawki.', 'Taki ma tylko wstawka.', 'Międzypłacikowe uchodzą do głównego.'], fakty=['EF-206', 'EF-160', 'EF-166'])
for n in (1, 2, 3): p[f'wstawka-trzustki-{n}']['str'] = '356–357, 371'

# ================= FAKTY I POMINIĘTE =================
f['EF-043']['karta'] = 'pominięte'
f['EF-178'].update(karta='k-16-enzymy-trzustkowe', poziom='P3')
f['EF-180']['karta'] = 'k-16-ochrona-samotrawienie'
f['EF-174']['fakt'] = 'Enzymy trzustki to proteazy, α-amylaza, lipazy i nukleazy.'
F += [{'id': 'EF-228', 'str': '357', 'fakt': 'Nukleazy trzustki to DNA-aza i RNA-aza.', 'gdzie': 'tekst', 'waga': 2, 'poziom': 'P4', 'karta': 'k-16-enzymy-trzustkowe', 'narzad': 'trzustka'},
      {'id': 'EF-229', 'str': '359', 'fakt': 'Egzocytozę ziaren zymogenu pobudza CCK.', 'gdzie': 'ryc. 16-10', 'waga': 2, 'poziom': 'P4', 'karta': 'k-16-droga-bialka', 'narzad': 'trzustka'}]
for m in M:
    if 'EF-178' in m['fakty']: m['fakty'].remove('EF-178'); m['temat'] = m['temat'].replace('enteropeptydaza i trypsyna', 'enteropeptydaza')
    if 'EF-042' in m['fakty']: m['fakty'].insert(1, 'EF-043'); m['temat'] += ', kanaliki międzykomórkowe'
assert any('EF-043' in m['fakty'] for m in M)

for n, d in zip(PLIKI, (E, FK, P, F, M)):
    (TR / f'{n}.json').write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print('zapisane')
