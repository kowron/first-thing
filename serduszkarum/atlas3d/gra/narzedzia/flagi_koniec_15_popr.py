# FLAGI-KONIEC-15: poprawki pozycji z tresc2/flagi_koniec_15.json. Uruchom raz: python3 -I flagi_koniec_15_popr.py (kopie sprzed: *.przed_koniec15.json)
import json
from pathlib import Path
N = Path(__file__).resolve().parent; TR = N.parent / 'tresc2'
S = {p: (TR / f'{p}.json').read_text(encoding='utf-8') for p in ('karty_A', 'karty_B', 'karty_D', 'pytania_A', 'pytania_B', 'pytania_CD')}
D = {p: {x['id']: x for x in json.loads(s)} for p, s in S.items()}
def zam(p, i, pole, a, b):
    x = D[p][i]; assert x[pole].count(a) == 1, (i, pole, a); x[pole] = x[pole].replace(a, b)
def el(p, i, pole, a, b):
    L = D[p][i][pole]; assert L.count(a) == 1, (i, pole, a); L[L.index(a)] = b
def pyt(pl, i, /, **z): assert set(z) <= set(D[pl][i]), i; D[pl][i].update(z)
A, B = 'karty_A', 'karty_B'
# k-usta-nablonek (s. 317): jądra zostają tylko w dwóch odmianach
zam(A, 'k-usta-nablonek', 'kr', 'Przeważa ten ostatni, a złuszczone komórki, inaczej niż w naskórku, zachowują swoje jądra.', 'Przeważa ten ostatni. Komórki złuszczone z nabłonka nierogowaciejącego i częściowo rogowaciejącego, inaczej niż w naskórku, zachowują jądra.')
el(A, 'k-usta-nablonek', 'punkty', 'Złuszczone komórki zachowują jądra', 'Jądra po złuszczeniu: nierogowaciejący i częściowo rogowaciejący')
# k-jezyk-zakazenia (s. 317, 321)
zam(A, 'k-jezyk-zakazenia', 'kr', 'wirus Epsteina-Barr białe naloty po bokach języka, a drożdżak Candida albicans pleśniawki na grzbiecie. Ryzyko rośnie przy słabej odporności.', 'wirus Epsteina-Barr może wywołać białe naloty po bokach języka, a drożdżak Candida albicans daje pleśniawki na grzbiecie. Opryszczce i pleśniawkom sprzyja słaba odporność.')
el(A, 'k-jezyk-zakazenia', 'punkty', 'Epstein-Barr: naloty po bokach języka', 'Epstein-Barr: możliwy sprawca nalotów po bokach języka')
# nazwy
D[A]['k-jezyk-nitkowate'].update(la='papillae linguales; papillae filiformes', en='Lingual papillae; filiform papillae')
D[B]['k-zoladek-podsluzowka'].update(la='tela submucosa', en='Submucosa')
D[B]['k-zoladek-ciesn'].update(la='isthmus glandulae gastricae', en='Isthmus of gastric gland')
del D[B]['k-rakowiak']['la']
D['karty_D']['k-d-kolonocyt'].update(la='colonocytus', en='Colonocyte')
# k-okladzinowa (s. 330, 332): „przeważają” książka mówi tylko o głównych
el(B, 'k-okladzinowa', 'tab', ['Gdzie przeważa', 'szyjka i głębiej', 'dolna część gruczołu'], ['Gdzie leży', 'szyjka i głębsze części gruczołu', 'głównie dolna część gruczołu'])
# pytania
Q = 'pytania_A'
el(Q, 'p-jezyk-grzbiet-2', 'odp', 'Dolna powierzchnia języka jest gładka.', 'Podział na dwie trzecie i jedną trzecią dotyczy powierzchni górnej.')
el(Q, 'p-jezyk-grzbiet-2', 'dlaczego', 'Pokrywa ją gładka błona śluzowa.', 'Dolna jest cała gładka i takiego podziału nie ma.')
el(Q, 'p-jezyk-grzbiet-2', 'odp', 'Górna powierzchnia języka jest gładka jak spód.', 'Śluzówka jest luźno połączona z mięśniami i stąd ruchliwość języka.')
el(Q, 'p-jezyk-grzbiet-2', 'dlaczego', 'Jest nierówna, ma setki brodawek.', 'Przylega mocno, a ruchliwość daje układ włókien we wszystkich kierunkach.')
D[Q]['p-jezyk-grzbiet-2']['fakty'] = ['A-108', 'A-110', 'A-111', 'A-112']
pyt(Q, 'p-jezyk-grzbiet-3', p='Co NIE zgadza się z budową języka?',
    odp=['brodawki na przednich dwóch trzecich górnej powierzchni', 'śluzówka mocno przylegająca do mięśniowego rdzenia', 'nabłonek wnikający między drobne pęczki mięśni', 'włókna mięśniowe biegnące we wszystkich kierunkach'], ok=2,
    dlaczego=['Rosną tam setki brodawek różnych typów.', 'Mocuje ją tkanka łączna blaszki właściwej.', 'Wnika tam blaszka właściwa, a nie nabłonek.', 'Stąd wysoka ruchliwość.'], trud=2, fakty=['A-108', 'A-109', 'A-110', 'A-112'])
pyt(Q, 'p-zab-szczelina-3', p='Które zdanie o nabłonku łączącym i chorobach przyzębia jest prawdziwe?',
    odp=['Hemidesmosomy mocują nabłonek łączący do grubej błony podstawnej oszkliwia.', 'Przewlekłe zapalenie przyzębia osłabia więzadła ozębnej.', 'Wskaźnikiem chorób przyzębia jest grubość nabłonka łączącego.', 'Nabłonek łączący to część nabłonka dziąsła od strony jamy ustnej.'], ok=4,
    dlaczego=['Tak nabłonek trzyma się szkliwa.', 'Zęby mogą się wtedy rozchwiać.', 'Jest nim głębokość szczeliny dziąsłowej.', 'To wyspecjalizowana część nabłonka szczeliny.', 'Właśnie te zdania są prawdziwe.', 'Oba te zdania są fałszywe.'], str='321, 325', fakty=['A-246', 'A-247', 'A-318', 'A-319', 'A-320'])
Q = 'pytania_B'
el(Q, 'p-B-przelyk-refluks-2', 'odp', 'Przełyk Barretta to metaplazja nabłonka wielowarstwowego płaskiego.', 'W przełyku Barretta przemianie ulega nabłonek wielowarstwowy płaski.')
el(Q, 'p-B-przelyk-refluks-2', 'odp', 'Przełyk Barretta to metaplazja nabłonka jednowarstwowego walcowatego.', 'W przełyku Barretta przemianie ulega nabłonek jednowarstwowy walcowaty.')
# pytania tylko z podpisów rycin: zdanie D i pytanie o PAS zastąpione tekstem głównym, „spoczynek czy praca” na koniec kolejki
el(Q, 'p-B-szyjka-sluzowe-3', 'odp', 'Według schematu wydzielają zasadowy płyn, a powierzchniowe kwaśny.', 'Śluz zaczynają wytwarzać dopiero po dotarciu na powierzchnię.')
el(Q, 'p-B-szyjka-sluzowe-3', 'dlaczego', 'Jest odwrotnie: szyjka daje płyn kwaśny, powierzchnia zasadowy.', 'Wydzielają go już w drodze ku dołkom.')
el(Q, 'p-B-szyjka-sluzowe-3', 'fakty', 'J15-B124', 'J15-B254')
D[Q]['p-B-spoczynek-okladzinowej-2']['trud'] = 3
Q = 'pytania_CD'
pyt(Q, 'p-jc-enterocyt-1', p='Które zdanie o komórkach nabłonka kosmka jest prawdziwe?',
    odp=['Powłoka z glikoprotein okrywa podstawę enterocytu.', 'Komórki kubkowe tworzą zwarte skupiska między enterocytami.', 'Owalne jądro enterocytu leży pośrodku komórki.', 'Rąbek szczoteczkowy i prążkowany to ta sama struktura.'], ok=3,
    dlaczego=['Fałsz: okrywa mikrokosmki na szczycie.', 'Fałsz: są między nimi rozproszone.', 'Fałsz: leży blisko podstawy.', 'Prawda: to dwie nazwy warstwy mikrokosmków.', 'Fałsz: poprawne jest tylko zdanie D.', 'Fałsz: zdanie D jest poprawne.'], str='335, 337–338', trud=2, fakty=['CD-041', 'CD-042', 'CD-050'])
el(Q, 'p-d-tab-cienkie-2', 'dlaczego', 'Brunnera mają dwunastnica.', 'Gruczoły Brunnera ma dwunastnica.')
for p, d in D.items():
    s = json.dumps(list(d.values()), ensure_ascii=False, indent=1) + ('\n' if S[p].endswith('\n') else '')
    assert s != S[p], p; (N / f'{p}.przed_koniec15.json').write_text(S[p], encoding='utf-8'); (TR / f'{p}.json').write_text(s, encoding='utf-8')
print('zapisane', *D)
