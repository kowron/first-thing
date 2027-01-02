"""Dół równoległoboczny: pola na dnie komory czwartej i jądra pod nimi (t. IV, s. 143–147; ryc. 98, 97, 117, 119). Pola wycięte z powierzchni pnia (bryly/pien.npz), jądra z okolicy jąder nerwów czaszkowych."""
from _pien import *
import _pien
from _komory import dno, obraz_dna
B = wczytaj_bryly('pien', pelne=True)
JADRA = {'jadro-nerwu-podjezykowego': 'pelny', 'jadro-grzbietowe-nerwu-blednego': 'pelny', 'jadro-nerwu-odwodzacego': 'pelny', 'kolano-nerwu-twarzowego': 'pelny', 'jadro-przedsionkowe-*': 'pelny', 'jadro-miejsca-sinawego': 'pelny', 'jadro-slimakowe-grzbietowe': 'pelny', 'jadro-pasma-samotnego': 'pelny', 'jadro-grzbietowe-nerwu-jezykowo-gardlowego': 'pelny', 'jadro-wtracone': 'pelny', 'jadro-poprzedzajace-nerwu-podjezykowego': 'pelny'}
POLA = ('wynioslosc-przysrodkowa', 'wzgorek-nerwu-twarzowego', 'trojkat-nerwu-podjezykowego', 'trojkat-nerwu-blednego', 'pole-najdalsze', 'pole-przedsionkowe-dolu-rownoleglobocznego', 'guzek-sluchowy', 'dolek-gorny', 'dolek-dolny', 'miejsce-sinawe', 'sznur-rozdzielajacy', 'czesc-gorna-dolu-rownoleglobocznego', 'czesc-dolna-dolu-rownoleglobocznego', 'prazki-rdzenne-komory-czwartej', 'bruzda-graniczna', 'bruzda-posrodkowa-dolu-rownoleglobocznego')

O = Okolica('dol_rownolegloboczny', 'Dół równoległoboczny', widok=dict(
    podstawa=True, tkanka=True, kr='Dół równoległoboczny', nazwa='z otoczeniem', cel=(0, -66, 1512), szer=78, wys=52, az=162, el=20, poziom=4,
    tel=dict(cel=(0, -66, 1511), szer=40, wys=70), pion=dict(cel=(0, -66, 1511), szer=58, wys=68),
    glebokosc=[dict(id='mozdzek', n='móżdżek', tlo={'mozdzek': 'pelny'}, podpisy=['móżdżek', 'śródmózgowie', 'rdzeń przedłużony']), dict(id='dol', n='dno komory', start=True)]),
    tlo={**TLO, **dict.fromkeys(JADRA, 'brak'), 'zaslona-*': 'brak', 'wedzidelko-*': 'brak'})

# ——— pola dna: jedna powierzchnia, podział widać w odcieniu tkanki, bruzdach i podpisach ———
def b(pl, k, strona='L+P', mat='mozg', **kw): v, t, n = (B[k][q] for q in 'vtn'); return O.bryla(pl, v, t, n=n, mat=mat, strona=strona, czesc=True, zr='bp3d', **kw)
b('część górna dołu równoległobocznego', 'dno-cz-gorna'); b('część dolna dołu równoległobocznego', 'dno-cz-dolna'); O.z_podstawy('dół równoległoboczny', 'czesc-gorna-dolu-rownoleglobocznego', 'czesc-dolna-dolu-rownoleglobocznego')
for pl, k, c in (('wyniosłość przyśrodkowa', 'dno-wyn-przysr', '#E0A48C'), ('wzgórek nerwu twarzowego', 'dno-wzg-twarz', '#E58C8C'), ('trójkąt nerwu podjęzykowego', 'dno-tr-podj', '#E0907C'), ('trójkąt nerwu błędnego', 'dno-tr-bled', '#A8804E'), ('sznur rozdzielający', 'dno-sznur-rozdz', None), ('pole najdalsze', 'dno-pole-najdalsze', '#B0584E'), ('pole przedsionkowe dołu równoległobocznego', 'dno-pole-przeds', '#8C9CCB'), ('guzek słuchowy', 'dno-guzek-sluch', '#9CB0D8'), ('dołek górny', 'dno-dolek-g', '#A07A70'), ('dołek dolny', 'dno-dolek-d', '#A07A70'), ('miejsce sinawe', 'dno-miejsce-sin', '#6B6FA0'), ('bruzda pośrodkowa dołu równoległobocznego', 'dno-br-posrod', None), ('bruzda graniczna', 'dno-br-gran', None)): b(pl, k, barwa=c)
b('taśma komory czwartej', 'tasma'); B['zasuwka'] = {**B['zasuwka'], 'v': np.asarray(B['zasuwka']['v'])+[0, .4, .1]}; b('zasuwka', 'zasuwka', 'S')          # tuż nad dnem, inaczej w połowie tonie w rzeźbie
# prążki: po obu stronach inne, jak w naturze
v, t, n = (np.asarray(B['prazki'][q]) for q in 'vtn'); O.bryla('prążki rdzenne komory czwartej', v, t, n=n, mat='wlokna', strona='L', czesc=True, zr='wlasne')
P2 = [(np.array([(X0-a, 0, zz-.035*(a-3)*(a-1)*s_+.1*np.sin(2*a)) for a in np.linspace(.5, 9.6, 14)]), r) for zz, s_, r in ((1507.0, .35, .2), (1505.3, .1, .3), (1504.2, .02, .17), (1503.5, -.05, .13))]
c_ = _pien._pola('c')
def tylY(x, z_): Y = np.arange(-75, -56, .1); w = np.nonzero(_pien._pr(c_, np.c_[np.full(len(Y), x), Y, np.full(len(Y), z_)]) > 0)[0]; return Y[w[-1]] if len(w) else np.nan
L = []
for P, r in P2: P[:, 1] = [tylY(a, zz)+.12 for a, _, zz in P]; P = P[~np.isnan(P[:, 1])]; P[:, 1] = nd.gaussian_filter1d(P[:, 1], 1.2); L.append((P, [r*.6, r, r*.8]))
v, t, n = M.rury(L, boki=7, krok=.5); O.dolacz('prążki rdzenne komory czwartej', 'prazki-po-prawej', v, t, n=n, mat='wlokna', strona='S', czesc=True, zr='wlasne'); O.B['prazki-po-prawej']['n'] = 'prążki rdzenne komory czwartej'; O.widok['tlo']['prazki-po-prawej'] = 'pelny'

# dno widoczne w obu pierwszych widokach: jedna rzeźba z malowaną powierzchnią (_komory_robocze/licz_czwarta.py); pola powyżej zostają jako szkło w widoku jąder i dla innych okolic
DN = dno(O, 'dr-'); O.obraz(obraz_dna(), .16); DNW, DNB = dict.fromkeys(DN.values(), 'pelny'), dict.fromkeys(DN.values(), 'brak'); STARE_DNO = dict.fromkeys((*POLA, 'prazki-po-prawej'), 'brak'); O.widok['tlo'].update({**STARE_DNO, **DNW})
s = lambda y, z: (X0, y, z)
for pl, p, r, po, st in (('kąt górny dołu równoległobocznego', s(-73.2, 1528), 1.3, 4, 'S'), ('kąt dolny dołu równoległobocznego', s(-58.6, 1494.4), 1.3, 4, 'S'), ('dołek pośrodkowy', s(-68.6, 1509.6), 1.2, 4, 'S'), ('kanał środkowy rdzenia przedłużonego', s(-58.2, 1492.4), 1, 3, 'S'), ('zachyłek boczny komory czwartej', (10.6, -65.4, 1503.6), 1.8, 3, 'L+P'), ('istota szara środkowa rdzenia przedłużonego', (.9, -64.8, 1497.5), 1.6, 4, 'L+P'), ('istota szara środkowa mostu', (1.2, -70.4, 1516), 1.6, 4, 'L+P')): O.miejsce(pl, p, prom=r, poziom=po, strona=st)

O.dodaj_widok('s-dol-rownolegloboczny', 'granice i pola', az=180, el=22, cel=(0, -66, 1510.5), szer=62, wys=41, gleb=False, tel=dict(cel=(2.6, -66, 1510.5), szer=25, wys=44), pion=dict(cel=(0, -66, 1510.5), szer=42, wys=50), tlo={**BEZ, **STARE_DNO, **DNW, 'zaslona-*': 'brak', 'wedzidelko-*': 'brak'})
O.dodaj_widok('s-dol-co-pod-spodem', 'co leży pod dnem', az=172, el=24, cel=(0, -68, 1508.5), szer=56, wys=37, gleb=False, tel=dict(cel=(1.5, -68, 1508), szer=26, wys=46), pion=dict(cel=(0, -68, 1508.5), szer=40, wys=48), prawa=1, tlo={**BEZ, **DNB, **JADRA, 'pien': 'brak', **dict.fromkeys(POLA, .1), 'prazki-po-prawej': 'brak', **sc('dno-sciete'), 'zaslona-*': 'brak', 'wedzidelko-*': 'brak', **dict.fromkeys(('konar-*', 'guzek-jadra-*', 'peczek-*', 'wzgorki-*', 'tasma-*', 'zasuwka'), 'brak')},
              podpisy=['jądro nerwu podjęzykowego', 'jądro grzbietowe nerwu błędnego', 'jądro nerwu odwodzącego', 'kolano nerwu twarzowego', 'jądro przedsionkowe przyśrodkowe', 'jądro miejsca sinawego', 'jądro pasma samotnego', 'jądro ślimakowe grzbietowe', 'jądra przedsionkowe', 'jądro grzbietowe nerwu językowo-gardłowego', 'jądro wtrącone', 'jądro poprzedzające nerwu podjęzykowego', 'jądro przedsionkowe dolne', 'jądro przedsionkowe boczne', 'jądro przedsionkowe górne', *TRZY])
tkanka(O, 'dno-sciete', 'dno')
O.widok['blizej'] = 9
if __name__ == '__main__': O.zapisz()
