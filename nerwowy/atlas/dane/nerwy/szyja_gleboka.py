"""Szyja – nerwy IX, X i XII, krtań, gardło (t. V, s. 221–242, 266–273)."""
from _wspolne import *
from nerwy import *
O = Okolica('szyja_gleboka', 'Szyja – nerwy IX, X i XII, krtań, gardło', widok=dict(kr='Szyja głęboka', cel=(16, -94, 1412), szer=170, wys=220, az=32, el=3), tlo=dict(mozg=.16, twarz=.2, klatka=.24))
M = O.z_modelu
from _obwod import DROGI, przeprowadz
# ——— IX–XII (s. 221–242); n. błędny i dodatkowy schodzą do szyi – w pliku szyja.py ———
przeprowadz(M('nerw językowo-gardłowy', ['Left glossopharyngeal nerve'], start=(11, -72, 1501), koniec=(12, -126, 1453), r=(1.05, .6), poziom=2, wlokna='rcps', s_='221–226', seg='IX', skr='n. językowo-gardłowy (IX)', miesnie=['rylcowo-gardlowy']), 'nerw-jezykowo-gardlowy', 1482)
przeprowadz(M('nerw podjęzykowy', ['Trunk of left hypoglossal nerve'], start=(7, -74, 1492), r=(1.25, .6), poziom=2, wlokna='r', s_='239–242', seg='XII', skr='n. podjęzykowy (XII)', miesnie=['jezyk', 'gnykowo-jezykowy', 'brodkowo-jezykowy']), 'nerw-podjezykowy', 1479, kosc=[(.02, .14)])
# ——— n. błędny (s. 227–237): w szyi z tyłu między ż. szyjną wewnętrzną a t. szyjną wewnętrzną i wspólną; po lewej przed łukiem aorty, po prawej przed t. podobojczykową; za korzeniem płuca na przełyk ———
sz = [*DROGI['nerw-bledny'], (26.6, -87.4, 1483), (24.6, -89.6, 1474), (22.8, -89.4, 1462), (24.6, -89.8, 1446), (25.6, -92.6, 1429), (24.2, -94.4, 1412), (24.2, -98, 1395), (24.6, -100.4, 1378)]
q = O.nerw('nerw błędny', [*sz, (24, -102, 1362), (23.4, -100.8, 1345), (24.5, -100.5, 1325), (31.8, -98.5, 1307), (33.6, -92.5, 1296), (31.5, -83.5, 1286), (30.5, -75.5, 1276), (24.5, -70.8, 1269.5), (15, -71.8, 1261.5), (10.6, -75, 1251), (10, -78.2, 1236)], r=(1.75, 1.35), poziom=1, seg='X', s_='227–237', wlokna='rcps', widok=[20, 2], skr='n. błędny (X)', omin=False)
O.prawa(q, [*[odbicie(np.array(p, float)) for p in sz], (-25.6, -103.6, 1363), (-25.8, -104, 1350), (-20.5, -99.5, 1335), (-14.6, -93.2, 1320), (-13.4, -87.8, 1306), (-14.4, -81.5, 1296), (-13.6, -74.4, 1286), (-11, -70.5, 1276), (-8.4, -66.6, 1265), (-4.5, -64.8, 1253), (-2, -65.4, 1240)], omin=False)
# ——— zwoje IX i X (s. 222, 227–229): górne w otworze szyjnym, dolne tuż pod czaszką; zwój górny n. błędnego ma ok. 5 mm, dolny leży 1 cm niżej i jest wrzecionowaty ———
for pl_, P_, r_, od_, s1_ in (('zwój górny nerwu językowo-gardłowego', [(19.6, -77.4, 1500.3), (21.8, -78.9, 1499.2), (23.9, -80.3, 1497.6)], (1.05, 1.75, 1.05), 'nerw językowo-gardłowy', '222'), ('zwój dolny nerwu językowo-gardłowego', [(26.8, -83.1, 1490.4), (27.1, -83.2, 1487.8), (27.9, -82.9, 1485)], (1.05, 1.95, 1.05), 'nerw językowo-gardłowy', '222'),
        ('zwój górny nerwu błędnego', [(20.6, -74.4, 1499.9), (23.6, -76, 1499.4), (26.2, -77.7, 1497.6)], (1.6, 2.5, 1.6), 'nerw błędny', '227'), ('zwój dolny nerwu błędnego', [(28.9, -82.8, 1489.6), (27.6, -86.6, 1484.4), (25.4, -89.9, 1478.6), (24, -90, 1471)], (1.6, 2.7, 2.8, 1.6), 'nerw błędny', '227')):
    O.nerw(pl_, P_, od=(od_, None), r=r_, poziom=3, seg='IX' if 'gard' in pl_ else 'X', s_=s1_, wlokna='c', rodzaj='zwoj', omin=False, widok=[205, 40])
O.nerw('nerw krtaniowy górny', [(19, -94, 1467), (16.8, -101, 1453), (16.4, -106.5, 1437), (15.2, -110.4, 1425.5), (11, -110, 1417)], od=('nerw błędny', .175), r=(.95, .5), poziom=3, seg='X', s_='230–233', wlokna='rc', miesnie=['pierscienno-tarczowy'], widok=[55, 0], omin=False)
O.nerw('gałąź zewnętrzna nerwu krtaniowego górnego', [(17.2, -105, 1428), (15.6, -107, 1412), (13, -110.5, 1399)], od=('nerw krtaniowy górny', .5), r=(.6, .4), poziom=4, seg='X', s_='232–233', wlokna='r', miesnie=['pierscienno-tarczowy', 'zwieracz-dolny-gardla'], omin=False)
# ——— splot gardłowy (s. 226, 230): na błonie mięśniowej gardła, z gałęzi gardłowych n. językowo-gardłowego i n. błędnego; gęstość oczek umowna ———
SG = lambda x, y, z: na('zwieracz-srodkowy-gardla' if z < 1456 else 'zwieracz-gorny-gardla', (x, y, z), .7)
q = O.nerw('splot gardłowy', [(24.5, -90, 1466), SG(16, -88, 1463), SG(13.5, -87, 1455), SG(13, -88, 1446)], od=('nerw językowo-gardłowy', None), r=(.7, .35), poziom=3, seg='IX–X', s_='226, 230', wlokna='rcp', rodzaj='splot', miesnie=['zwieracz-srodkowy-gardla', 'zwieracz-dolny-gardla', 'podniebienno-gardlowy', 'dzwigacz-podniebienia'], widok=[120, 5], omin=False)
O.odnoga(q, [(19.5, -89, 1465), SG(13.5, -85.5, 1460), SG(9.5, -84, 1453)], od=('nerw błędny', .115), r=(.75, .35), omin=False); O.odnoga(q, [SG(12.5, -88, 1468), SG(10, -86, 1475)], od=.3, r=(.5, .3), omin=False); O.odnoga(q, [SG(10, -85, 1449), SG(7, -83, 1443)], od=.72, r=(.45, .3), omin=False)
q = O.nerw('nerw krtaniowy wsteczny', [(31.4, -96.5, 1298), (28, -93, 1291.8), (20, -90, 1291.2), (14.8, -87, 1297), (12.6, -85.8, 1309), (11.9, -88, 1330), (11.8, -91.5, 1350), (12, -95.4, 1372), (12.4, -99, 1388), (12.6, -101.6, 1397)], od=('nerw błędny', .5), r=(1.05, .65), poziom=2, seg='X', s_='234', wlokna='rcp', widok=[40, 0], omin=False)
O.prawa(q, [(-25.4, -101.5, 1346), (-23, -97.5, 1341.6), (-18.4, -93.6, 1344), (-14.4, -92, 1353), (-13.4, -93.6, 1364), (-13.6, -96.6, 1377), (-13.8, -100, 1390), (-13.8, -101.6, 1397)], od=('nerw błędny', None), omin=False)
K, PN, NM, PW = 'gałąź brzuszna nerwu rdzeniowego', 'pień nerwu rdzeniowego', 'nerwy międzyżebrowe', 'pień współczulny'
U = lambda z: O.u(PW, z=z)
O.nerw('nerw szyjno-tętniczy wewnętrzny', [(25.2, -93.4, 1495), (24.6, -89, 1504), (19.5, -91.5, 1510), (14, -99, 1517)], od=(PW, 0.), r=(1., .55), poziom=2, wlokna='w', s_='270', w_kosci=[(.3, 1)], omin=False, widok=[70, 5])
O.nerw('pętla podobojczykowa', [(24, -94.5, 1367), (28.5, -95.3, 1354), (30, -90.5, 1345.5), (27, -84, 1347.5)], od=(PW, U(1383)), do=(PW, U(1356)), r=.65, poziom=3, wlokna='w', s_='267', omin=False)
q = O.nerw('gałąź do mięśnia tarczowo-gnykowego i bródkowo-gnykowego', [(14.5, -113, 1440), na('tarczowo-gnykowy', (12, -118, 1424), .3)], od=('nerw podjęzykowy', .56), r=(.6, .35), poziom=3, seg='C1–C2', s_='30–31, 245', wlokna='r', miesnie=['tarczowo-gnykowy', 'brodkowo-gnykowy'], widok=[50, -5])
O.odnoga(q, [(8, -143, 1444), na('brodkowo-gnykowy', (5, -148, 1440), .3)], od=('nerw podjęzykowy', .84), r=(.5, .35))
if __name__ == '__main__': O.zapisz()
