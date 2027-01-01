"""Jama nosowa i podniebienie (t. V, s. 166, 187–196, 377)."""
from _wspolne import *
from pathlib import Path
from nerwy import *
from _obwod import *
from _bryly_wspolne import wczytaj_tk
from _nos_osie import OSIE, ZWOJ
# głowa przecięta tuż obok przegrody. „ściana boczna” – małżowiny pod błoną śluzową, a z tyłu otwarty kanał podniebienny ze zwojem i nerwami; „przegroda” – ta sama okolica od strony lewej, z przegrodą na miejscu.
# Bryły (kości, błona śluzowa, małżowiny, przegroda, okolica węchowa) liczy _obwod_robocze/licz_nos.py; osie w kanałach są wspólne: _nos_osie.py
NB = ['zwoj-skrzydlowo-podniebienny', 'nerwy-skrzydlowo-podniebienne', 'nerw-kanalu-skrzydlowego', 'nerw-skalisty-gleboki', 'nerw-skalisty-wiekszy', 'nerw-podniebienny-wiekszy', 'nerwy-podniebienne-mniejsze', 'galezie-nosowe-tylne-gorne-boczne', 'galezie-nosowe-tylne-dolne-boczne', 'galaz-gardlowa-zwoju-skrzydlowo-podniebiennego', 'nerw-szczekowy', 'nerw-sitowy-przedni', 'galezie-nosowe-przednie-boczne', 'galaz-nosowa-zewnetrzna', 'nerwy-wechowe', 'opuszka-wechowa', 'okolica-wechowa-blony-sluzowej-nosa']
PG = ['zwoj-skrzydlowo-podniebienny', 'nerw-nosowo-podniebienny', 'nerw-przysieczny', 'galezie-nosowe-tylne-gorne-przysrodkowe', 'nerw-sitowy-przedni', 'galezie-nosowe-przednie-przysrodkowe', 'nerwy-wechowe', 'opuszka-wechowa', 'okolica-wechowa-blony-sluzowej-nosa']
TL = lambda ids, *k, **bez: {**CICHO, **dict.fromkeys([x for x in NB+PG if x not in ids], 'brak'), **dict.fromkeys((*k, *ids), 'pelny'), **bez}                    # nerwy drugiego widoku nazwane wprost: po wybraniu zwoju nie wracają (scisle=1)
O = Okolica('nos_i_podniebienie', 'Jama nosowa i podniebienie', widok=dict(ciasno=1, kr='Nos i podniebienie', nazwa='ściana boczna', poziom=4, scisle=1, trwaly=1, stoj=1, cel=(6, -147, 1501.5), szer=138, wys=92, pion=dict(cel=(6, -148, 1501), szer=134, wys=92), niski=dict(cel=(6, -147, 1503), szer=138, wys=98), az=-84, el=5, naturalne=1, tkanka=True, bok='L', gleb=False, zostan=['nos-b'], napisow=10,
    podpisy=['zwój skrzydłowo-podniebienny', 'nerw kanału skrzydłowego', 'nerw podniebienny większy', 'nerwy podniebienne mniejsze', 'gałęzie nosowe tylne górne boczne', 'gałęzie nosowe tylne dolne boczne', 'nerw sitowy przedni', 'gałęzie nosowe przednie boczne', 'nerwy węchowe', 'okolica węchowa błony śluzowej nosa']),
    tlo=TL(NB, 'nos-b'))
b = wczytaj_tk('obw_nos'); O.obraz((Path(__file__).parent/'bryly/obw_nos_obraz.webp').read_bytes(), .2); KO, KC, SL, SC, WE, ZE = '#E6D9BF', '#D7A795', '#C98A7E', '#DDB2A2', '#D9AE84', '#EFE6D2'
WECH = 'okolica węchowa błony śluzowej nosa'
for k, w, g, m, c1, c2, mk in (('kosc', 'calosc', 'nos-b', None, KO, KC, .22), ('sluzowka', 'calosc', 'nos-b', None, SL, SC, 1.3), ('wechowa', 'calosc', 'nos-b', WECH, WE, SC, 1.3), ('ciecie', 'calosc', 'nos-b', None, KO, None, .5), ('zeby', 'calosc', 'nos-b', None, ZE, None, .9), ('zeby-p', 'przegroda', 'nos-p', None, ZE, None, .9), ('kosc-p', 'przegroda', 'nos-p', None, KO, KC, .22), ('miekkie-p', 'przegroda', 'nos-p', None, SL, SC, 1.), ('przegroda', 'przegroda', 'nos-p', None, SL, None, 1.2), ('wechowa-p', 'przegroda', 'nos-p', WECH, WE, None, 1.2), ('ciecie-p', 'przegroda', 'nos-p', None, KO, None, .5)):
    dodaj(O, m, 'nos-'+k, b[k], 'tkanka', c1, [w], 'nos', c2, grupa=g, strona='L', mk=mk, nowa=dict(poziom=3, rodzaj='pole', s_='166, 377') if k == 'wechowa' else None)          # „ciecie” – malowana powierzchnia cięcia (_obwod_robocze/malarz_ciecia.py)
FB = np.concatenate([b[k]['v'][b[k]['t']] for k in ('sluzowka', 'wechowa')])
def glebokosc(y, z):
    """x błony śluzowej w punkcie (y, z), widziany od strony przegrody"""
    A, B, C_ = FB[:, 0], FB[:, 1], FB[:, 2]; d = (B[:, 1]-A[:, 1])*(C_[:, 2]-A[:, 2])-(C_[:, 1]-A[:, 1])*(B[:, 2]-A[:, 2]); d = np.where(np.abs(d) < 1e-9, 1e-9, d); u = ((y-A[:, 1])*(C_[:, 2]-A[:, 2])-(C_[:, 1]-A[:, 1])*(z-A[:, 2]))/d; w = ((B[:, 1]-A[:, 1])*(z-A[:, 2])-(y-A[:, 1])*(B[:, 2]-A[:, 2]))/d; m = (u >= 0) & (w >= 0) & (u+w <= 1); x = A[m, 0]+u[m]*(B[m, 0]-A[m, 0])+w[m]*(C_[m, 0]-A[m, 0])
    if not len(x): raise ValueError(f'nie ma błony śluzowej przy y={y}, z={z}')
    return x.min()
def sciana(P, nad=.1):
    """punkty (y, z) położone na błonie śluzowej ściany bocznej, od strony jamy nosowej"""
    Q = np.array(P, float); Q = krzywa(np.c_[np.zeros(len(Q)), Q], 1.5)[:, 1:] if len(Q) > 1 else Q; X = np.array([min(glebokosc(y+a, z+c) for a, c in ((0, 0), (.5, 0), (-.5, 0), (0, .5), (0, -.5))) for y, z in Q]); return [(x-nad, y, z) for x, (y, z) in zip(gladz_x(X), Q)]
def gladz_x(X): return np.minimum(X, np.convolve(np.pad(X, 1, mode='edge'), [.25, .5, .25], 'valid')) if len(X) > 2 else X
def przegroda(P, x=1.3): return [(x, y, z) for y, z in P]
V = dict(wlokna='c', seg='V', omin=False); A = dict(wlokna='cp', seg='V', omin=False)
# ——— zwój skrzydłowo-podniebienny i to, co do niego dochodzi (s. 193–195) ———
O.nerw('zwój skrzydłowo-podniebienny', [(16.2, -125.2, 1514), (16.3, -123.9, 1514.4), ZWOJ, (16.3, -121.2, 1514.7), (16.2, -120, 1514.5)], r=(.8, 1.5, 1.75, 1.4, .6), poziom=2, rodzaj='zwoj', wlokna='pcw', seg='V', s_='193–196', omin=False, skr='zwój skrz.-podniebienny')
q = O.nerw('nerwy skrzydłowo-podniebienne', [(17, -122.9, 1517.2), (16.6, -123.2, 1515.6)], od=('nerw szczękowy', .8), r=(.65, .6), poziom=3, s_='193', styk='proste', **V); O.odnoga(q, [(18.4, -124.8, 1516.6), (16.8, -124.2, 1515)], od=('nerw szczękowy', .93), r=.6, omin=False, styk='proste')
K = OSIE['kanal-skrzydlowy']
O.nerw('nerw kanału skrzydłowego', [*K, (16.2, -120.6, 1514.5)], r=(.75, .75), poziom=3, wlokna='pw', seg='VII', s_='195', omin=False, styk='proste', od=('nerw skalisty większy', 1.), w_kosci=[(0, 1)])
O.nerw('nerw skalisty głęboki', [(15.4, -97.6, 1509.4), (13.8, -100, 1506), K[0]], r=(.5, .55), poziom=3, wlokna='w', s_='195', omin=False, w_kosci=[(0, 1)])                    # od splotu na t. szyjnej wewnętrznej, łączy się z n. skalistym większym u wejścia do kanału
# ——— gałęzie zwoju (s. 195–196) ———
P = OSIE['podniebienny']
O.nerw('nerw podniebienny większy', [*P, (14.6, -137, 1474.2), (14.8, -143, 1472.8), (14.2, -150, 1471.4), (12, -157, 1469.8), (9, -162.5, 1468.6)], od=('zwój skrzydłowo-podniebienny', .35), r=(.85, .4), poziom=3, s_='196', w_kosci=[(0, .62)], **A)
q = O.nerw('nerwy podniebienne mniejsze', [(17.8, -127.4, 1492), (17.6, -127.4, 1484), (17, -127, 1476), (9, -124.5, 1474.6), (1.15, -121, 1474), (1.15, -115, 1471.4), (1.15, -109.5, 1466.6)], od=('nerw podniebienny większy', .2), r=(.55, .32), poziom=3, s_='196', w_kosci=[(0, .55)], **A); O.odnoga(q, [(17.4, -124.4, 1472.4), (18, -119.5, 1468)], od=.42, r=(.42, .3), omin=False)
q = O.nerw('gałęzie nosowe tylne górne boczne', [(13.6, -124.6, 1515.6), *sciana([(-127.6, 1516.2), (-133, 1517), (-140, 1516.8), (-146, 1516)])], od=('zwój skrzydłowo-podniebienny', .3), r=(.55, .3), poziom=3, s_='195', w_kosci=[(0, 1)], **A)
for Q in ([(-127.8, 1513.6), (-133, 1512.6), (-139, 1512.4)], [(-128, 1511), (-134, 1509.4), (-143, 1508.8), (-152, 1507.6)], [(-127.6, 1508.6), (-133, 1505.6), (-142, 1503.6), (-150, 1502.6)]): O.odnoga(q, [(13.4, -124.8, 1513.6), *sciana(Q)], od=('zwój skrzydłowo-podniebienny', .3), r=(.5, .28), omin=False, w_kosci=[(0, 1)])
q = O.nerw('gałęzie nosowe tylne dolne boczne', [(11, -129.4, 1496.6), (5.5, -131, 1496.4), *sciana([(-134, 1495.6), (-139, 1494.8), (-146, 1494), (-154, 1492.6)])], od=('nerw podniebienny większy', .33), r=(.5, .28), poziom=3, s_='196', w_kosci=[(0, .5)], **A); O.odnoga(q, [(10, -131.6, 1486.6), (5.5, -133.4, 1486.8), *sciana([(-136.5, 1487.2), (-142, 1487.6), (-149, 1487.8)])], od=('nerw podniebienny większy', .47), r=(.45, .28), omin=False, w_kosci=[(0, .5)])
O.nerw('gałąź gardłowa zwoju skrzydłowo-podniebiennego', [(14.6, -118.6, 1512), (12.6, -115.4, 1508.6), (10.4, -111.4, 1505.6), (9, -107, 1503.4)], od=('zwój skrzydłowo-podniebienny', .8), r=(.45, .28), poziom=4, s_='196', w_kosci=[(0, .7)], **A)
q = O.nerw('gałęzie nosowe tylne górne przyśrodkowe', [*OSIE['klinowo-podniebienny'][1:], (4, -123.4, 1510.6), *przegroda([(-126, 1510.6), (-132, 1511.2), (-140, 1512)])], od=('zwój skrzydłowo-podniebienny', .4), r=(.55, .28), poziom=4, s_='196', **A); O.odnoga(q, przegroda([(-128, 1508.4), (-135, 1507), (-144, 1506.6)]), od=.52, r=(.42, .28), omin=False)
O.nerw('nerw nosowo-podniebienny', [(11, -122.2, 1511.2), (7.6, -122.8, 1509.8), (4, -123.6, 1508.2), *przegroda([(-126, 1506.4), (-131, 1502.6), (-138, 1496.8), (-146, 1490.4), (-154, 1485), (-160.5, 1481)])], od=('zwój skrzydłowo-podniebienny', .45), r=(.8, .55), poziom=3, s_='196', **A)
O.nerw('nerw przysieczny', [(1.2, -163.2, 1478), (.7, -165.4, 1473.4), (.8, -165.6, 1469.6), (3, -161, 1469), (5, -157, 1470)], od=('nerw nosowo-podniebienny', 1.), r=(.55, .3), poziom=4, s_='196', w_kosci=[(0, .55)], **A)
# ——— nerw sitowy przedni (s. 188): z oczodołu do dołu przedniego czaszki, po blaszce sitowej i szparą do jamy nosowej ———
O.nerw('nerw sitowy przedni', OSIE['sitowy'], od=('nerw nosowo-rzęskowy', .72), r=(.7, .6), poziom=2, s_='188', w_kosci=[(.1, 1)], **V)
q = O.nerw('gałęzie nosowe przednie boczne', sciana([(-164, 1513), (-168.5, 1507), (-172, 1500), (-173, 1493)]), od=('nerw sitowy przedni', 1.), r=(.5, .28), poziom=4, s_='188', **V); O.odnoga(q, sciana([(-160.5, 1509.6), (-161.5, 1504.6)]), od=.12, r=(.42, .28), omin=False)
q = O.nerw('gałęzie nosowe przednie przyśrodkowe', przegroda([(-164.6, 1513), (-168, 1506), (-170, 1498), (-169, 1491)]), od=('nerw sitowy przedni', 1.), r=(.5, .28), poziom=4, s_='188', **V); O.odnoga(q, przegroda([(-161, 1509), (-162, 1502)]), od=.12, r=(.42, .28), omin=False)
O.nerw('gałąź nosowa zewnętrzna', [(2.4, -167, 1514.6), (1.1, -173, 1510.4), (1.1, -180, 1504.6), (1.1, -187, 1501), (1.1, -194.5, 1499), (1.1, -201, 1494), (1.1, -204.4, 1487.6)], od=('nerw sitowy przedni', 1.), r=(.55, .3), poziom=3, s_='188', w_kosci=[(.1, 1)], **V)
O.dodaj_widok('przegroda', 'przegroda', poziom=4, scisle=1, trwaly=1, stoj=1, cel=(0, -147, 1501.5), szer=138, wys=92, pion=dict(cel=(0, -148, 1501), szer=134, wys=92), niski=dict(cel=(0, -147, 1503), szer=138, wys=98), az=84, el=5, bok='L', gleb=False, tkanka=True, naturalne=1, zostan=['nos-p'], napisow=9, tlo=TL(PG, 'nos-p'),
    podpisy=['nerw nosowo-podniebienny', 'nerw przysieczny', 'gałęzie nosowe tylne górne przyśrodkowe', 'zwój skrzydłowo-podniebienny', 'nerw sitowy przedni', 'gałęzie nosowe przednie przyśrodkowe', 'nerwy węchowe', 'opuszka węchowa', 'okolica węchowa błony śluzowej nosa'])
if __name__ == '__main__': O.zapisz()
