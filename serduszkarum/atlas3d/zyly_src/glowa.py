"""Region „glowa” (żyły, 50 id): ż. szyjna wewnętrzna, twarzowa, zażuchwowa, szczękowe ze splotem skrzydłowym, językowa, gardłowe, tarczowe, szyjna zewnętrzna i przednia, szyjna głęboka – wg Bochenka t. V s. 476–487.
Uruchomienie: python3 zyly_src/glowa.py  →  zyly/glowa.json. Pierwszy punkt osi = ujście. Punkty z przekrojów (_glowa_prz.py); układanie obok tętnic, kości i innych żył robi Z() z glowa_nar_z.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glowa_nar_z as G_
from glowa_nar_z import *
R = G_.R = Region('glowa'); SCM = mies('mostkowo-obojczykowo-sutkowy'); K0 = ((KOS, .3),); KS = ((KOS, .3), (SCM, .2))
obce('klatka', 'zatoki', 'kg', bez=('z-grasicze', 'z-tchawicze', 'z-kregowa-przednia'))
def konc(id, cz=0, st='L'): return OSZ[id, st, cz][0][-1].copy()
# ========== Ż. SZYJNA WEWNĘTRZNA: kąt żylny → opuszka dolna → bocznie od t. szyjnej wspólnej → tylno-bocznie od wewnętrznej → opuszka górna ==========
SW = 'z-szyjna-wewnetrzna'; GORA = [(29.6, -104.5, 1372), (30, -101.4, 1381), (29.2, -98.4, 1395), (28.6, -96, 1408), (28.8, -94.3, 1421), (31.2, -92.3, 1434), (29.7, -89.8, 1445), (26.8, -86.2, 1455), (27, -85.4, 1463), (29, -86, 1471), (30.6, -86.6, 1479), (31.5, -83, 1486), (31, -79.5, 1496)]
OPG = lambda *r: list(np.interp(np.linspace(0, 1, 61), [0, .1, .2, .3, .4, .5, .6, .7, .8, .88, .945, .975, 1], r))      # promienie; ostatnie cztery: niewielkie wypuklenie w dole szyjnym (opuszka górna, s. 483)
Z(SW, [(25.5, -117.5, 1346.5), (27.4, -113, 1354), (28.8, -108.6, 1362)]+GORA, OPG(5.5, 6.2, 5.7, 5.1, 4.9, 4.8, 4.7, 4.6, 4.5, 4.3, 5., 5., 4.2), poc=False, kst=True, lustro=False, bulw=(.025, 31), widok=[78, 4], krok=1.8, wyg=3.2, omin=False, bez=('g-mostkowo-obojczykowo-sutkowa',))
Z(SW+'-prawa', [(26.5, -118, 1347), (28.4, -113.6, 1355), (29.4, -108.8, 1362.6)]+GORA, OPG(6.1, 6.8, 6.2, 5.6, 5.4, 5.3, 5.2, 5.1, 5, 4.8, 5.6, 5.6, 4.8), st='P', poc=False, kst=True, bulw=(.025, 31), widok=[-78, 4], krok=1.8, wyg=3.2, omin=False, bez=('g-mostkowo-obojczykowo-sutkowa',))
# ========== Ż. TWARZOWA: na wysokości kości gnykowej → bocznie od t. szyjnej zewnętrznej → torebka ślinianki podżuchwowej → przedni brzeg żwacza → kąt oka ==========
F = 'z-twarzowa'
Z(F, [(31, -92.6, 1428.6), (31.6, -98.6, 1430.6), (32.4, -103.6, 1432.2), (33.6, -108.6, 1434), (35.4, -116, 1434.6), (37.6, -123.6, 1435.6), (39.8, -130, 1440), (41, -136.4, 1447), (41.4, -142.6, 1455.4), (40.8, -147.6, 1464), (38.4, -152.6, 1473), (34, -158.2, 1482), (29, -162.6, 1491), (24.4, -166, 1500), (21.2, -168.6, 1508)],
    [2.9, 2.8, 2.6, 2.3, 2.1, 1.9, 1.8, 1.7, 1.6, 1.5, 1.4], sk=(.5, None), sr=-105, widok=[58, 0], fal=(.4, 26, .5), bez=('t-potyliczna--g-mostkowo-obojczykowo-sutkowa',))
Z('z-katowa', dalej(F)+[(18.4, -168.8, 1513), (16.7, -169, 1518), (15.6, -169.4, 1523), (14.9, -170.2, 1527), (14.5, -171, 1530)], (1.4, 1.1, 1.05, 1.1), poc=konc(F), kst=True, widok=[30, 2])
Z('z-katowa', [(15.2, -169.8, 1525), (12.6, -171.4, 1525.6), (8, -175, 1526.6), (3, -178.8, 1527), (0, -180.2, 1527)], (.6, .5), 1, od='z-katowa', S_=((CZA, .5),))                 # poprzeczne zespolenie z drugostronną u nasady nosa
PWI = 'z-powiekowe'
Z(PWI, [(24, -166, 1500), (27.4, -163.8, 1503), (32.6, -161.4, 1505.4), (38.4, -158.4, 1507.6), (43.6, -154.4, 1511)], (.65, .4), 1, od=F, sr=-105, sk=(.3, None), fal=(.5, 11), widok=[30, 0])
for c, (p, P) in enumerate([((31, -161, 1505), [(33.4, -161.6, 1508.4), (35.6, -161.4, 1511)]), ((38, -158, 1507.6), [(39.4, -157.8, 1503.6), (42.6, -154.6, 1501)])], 2): Z(PWI, [p]+P, (.42, .35), c, od=PWI, sr=-105, sk=(.2, None))
Z(PWI, [(15, -170, 1526.4), (20, -168.4, 1528.6), (27, -170.4, 1528.6), (34, -166.8, 1530.6), (40.6, -161.4, 1529.4), (45.6, -155.4, 1525.6)], (.65, .4), 5, od='z-katowa', sr=-105, sk=(.3, None), fal=(.5, 11, 1))
for c, (p, P) in enumerate([((27, -170, 1528.6), [(28.6, -171, 1525.4), (31, -170.6, 1523)]), ((35, -166, 1530.6), [(37, -166, 1527.4), (39.6, -164, 1525)])], 6): Z(PWI, [p]+P, (.42, .35), c, od=PWI, pcz=5, sr=-105, sk=(.2, None))
NZ = 'z-nosowe-zewnetrzne'
for c, P in enumerate([[(21.6, -168.4, 1507), (17.6, -172.6, 1506.6), (13, -178, 1506.4), (8.6, -183, 1507)], [(24.4, -166, 1500), (20, -171.4, 1497.8), (15.6, -178, 1496.6), (11.8, -184.4, 1497), (8.4, -189, 1498.4)], [(27, -164.2, 1495), (22.6, -169.4, 1490.4), (19, -176, 1487.4), (15.6, -183, 1486.8), (12.4, -188.6, 1488.4), (8.6, -193, 1490)], [(30, -161.8, 1489), (25.4, -168, 1483.6), (20.4, -174.6, 1480), (15.6, -180.4, 1479.6), (10, -184.6, 1480.4)]], 1):
    Z(NZ, P, (.65, .35), c, od=F, sr=-110, sk=(.15, None), fal=(.4, 9, c), widok=[45, 0])
WA = 'z-wargowe'
Z(WA, [(37, -154.6, 1476), (31.4, -164.4, 1473), (25.6, -171.4, 1470.4), (19, -177.4, 1469), (12, -182.4, 1469), (5.6, -185.6, 1469.6), (0, -186.8, 1470)], (1., .5), 1, od=F, sr=-110, sk=(.4, None), fal=(.6, 12), widok=[20, 0])
Z(WA, [(40.8, -139, 1451), (37.4, -148.6, 1450.6), (32.6, -158, 1450), (26, -167, 1448.6), (18, -174.4, 1447.6), (9, -179.6, 1447.6), (0, -181.4, 1447.8)], (1., .5), 2, od=F, sr=-110, sk=(.4, None), fal=(.6, 12, 1))
for c, (a, p, P) in enumerate([(1, (23, -174, 1470), [(20.6, -177.4, 1466.4), (17, -180.2, 1464)]), (1, (12, -182.4, 1469), [(10.4, -184.6, 1465.6), (6.6, -186.6, 1463.6)]), (1, (5.6, -185.6, 1469.6), [(5.2, -188, 1474), (4.4, -190.4, 1478)]), (2, (22, -171, 1448), [(19, -175.4, 1451.4), (14.4, -179, 1453)]), (2, (11, -178.6, 1447.6), [(8, -181.4, 1450.6), (3.4, -183, 1452)]), (2, (14, -177, 1447.4), [(12, -177, 1441.6), (8, -177.4, 1437.4)])], 3): Z(WA, [p]+P, (.5, .35), c, od=WA, pcz=a, sr=-110, sk=(.1, None))
# ========== Ż. ZAŻUCHWOWA: za gałęzią żuchwy, bocznie od t. szyjnej zewnętrznej ==========
ZZ = 'z-zazuchwowa'
Z(ZZ, [(33.6, -108, 1434), (36.6, -103.4, 1440.6), (40.4, -98.8, 1448), (43.6, -95.8, 1456), (46.2, -93.6, 1464), (48.4, -91.8, 1472), (50.4, -90.4, 1479.4), (52.8, -88.6, 1487), (56, -88.4, 1494), (60.4, -91.6, 1501), (64, -94.6, 1507.4), (66.4, -95.6, 1513)], [2.4, 2.4, 2.4, 2.3, 2.2, 2.1, 2.0], sk=(.4, None), widok=[82, 0], fal=(.45, 24))
SKL = dict(rad=tuple(C), S_=())                                                          # żyły sklepienia: między kością a skórą, rozsuwane w płaszczyźnie skóry
SP = 'z-skroniowe-powierzchowne'; ZE = konc(ZZ)
T1 = sklep([(71, -20), (73.6, -13), (76.4, -6), (79, 1)], 1.6, .4, 13, 0)
Z(SP, np.vstack([dalej(ZZ, d=3.5), T1[4::4], T1[-1:]]), (2., 1.5), 0, od=ZZ, **SKL, widok=[84, 8]); TE = konc(SP)
def skal(cz, pk, r, amp, okres, faza, a, pcz, id=SP, od=None, **k):
    """żyła skórna sklepienia: punkty (azymut, wysokość) od miejsca najbliższego punktowi a na osi pcz; układana pod skórą, obok tętnicy"""
    q = a if pcz is None else wz(id if od is None else od, a, 'L', pcz)[0]; return Z(id, sklep(pk, r, amp, okres, faza, q), r, cz, od=od or id, poc=q, n=15, **{**SKL, **k})
azel = lambda p: (math.degrees(math.atan2(p[0]-C[0], C[1]-p[1])), math.degrees(math.asin((p[2]-C[2])/np.linalg.norm(p-C))))
skal(1, [azel(TE), (75, 9.5), (67, 16.5), (57.5, 24), (49.5, 34), (43.5, 45), (41, 56), (44.5, 66)], (1.4, .5), 1.9, 19, 0, TE, 0, widok=[60, 12])                                # gałąź przednia (obok t. czołowej)
skal(2, [azel(TE), (84, 11), (88.5, 22), (95.5, 33), (104, 44), (113, 56), (127, 67)], (1.5, .5), 1.9, 19, 1, TE, 0)                                                            # gałąź tylna (obok t. ciemieniowej)
skal(3, [(57.5, 24), (47, 20.6), (38, 21.4), (30, 27), (24, 36)], (.9, .4), 1.5, 14, 1, kula(57.5, 24, 90), 1)
skal(4, [(49.5, 34), (39, 44.6), (30, 51.6), (20, 58)], (.75, .4), 1.3, 13, 2, kula(49.5, 34, 95), 1)
skal(5, [(88.5, 22), (81, 34), (75.5, 45), (73, 56), (67, 66)], (.95, .4), 1.6, 15, 0, kula(88.5, 22, 82), 2)
skal(6, [(95.5, 33), (106, 37), (116, 43.6), (126, 51), (137, 59)], (.85, .4), 1.5, 14, 2, kula(95.5, 33, 85), 2)
skal(7, [(67, 16.5), (59, 11.5), (50.5, 8.6), (42, 9), (34, 10)], (.7, .4), 1.2, 13, 0, kula(67, 16.5, 84), 1)                                                                    # ku ż. nadoczodołowej
for n, (a, u, b, L) in enumerate([(1, .42, -1, 15), (1, .66, 1, 14), (1, .85, -1, 11), (2, .4, 1, 15), (2, .62, -1, 14), (2, .82, 1, 12), (3, .55, 1, 12), (5, .5, -1, 13), (6, .55, 1, 12)], 8): Q_ = OSZ[SP, 'L', a][0]; q = Q_[int(u*(len(Q_)-1))]; j_ = int(u*(len(Q_)-1)); t_ = Q_[min(j_+3, len(Q_)-1)]-Q_[max(j_-3, 0)]; t_ /= np.linalg.norm(t_); m_ = np.cross(t_, q-C); m_ /= np.linalg.norm(m_); s_ = np.linspace(0, 1, 7)[:, None]; Z(SP, zlacz(q, rzut(q+L*s_*(.76*t_+.62*b*m_)+m_*b*1.6*np.sin(s_*3.1), (.5, .38))), (.5, .38), n, od=SP, poc=q, pcz=a, n=9, p=4, **SKL)
SM = 'z-skroniowa-srodkowa'; SKB = lambda y, z, g: float(SKRON.promien((95, y, z), (-1, 0, 0))[0][0])-g                                                                   # g mm pod boczną powierzchnią m. skroniowego
Z(SM, [ZE]+[(SKB(y, z, g), y, z) for y, z, g in [(-103.4, 1517.6, 2.6), (-110, 1521, 3.2), (-117, 1524.6, 3.2), (-124, 1528, 2.8), (-130, 1531.4, 2.)]], (1.1, .5), 0, S_=((CZA, .3),), fal=(.5, 14), widok=[82, 2])
Z(SM, [(63, -117, 1524.6)]+[(SKB(y, z, g), y, z) for y, z, g in [(-120, 1532, 3), (-122, 1540, 2.6), (-122.6, 1548, 2)]], (.6, .38), 1, od=SM, S_=((CZA, .3),), fal=(.4, 10))
PT = 'z-poprzeczna-twarzy'
tow(PT, 't-poprzeczna-twarzy', (1., .5), (0, .2, 1), 1, (.1, .97), przed=[(53.6, -88.6, 1489.6), (55, -92, 1493.6)], od=ZZ, S_=((KOS, .3), (Prob(ZWACZ.m), .2)), widok=[74, 0]); tow(PT, 't-poprzeczna-twarzy', (.85, .45), (0, -.2, -1), 2, (.08, .8), przed=[(52, -89, 1485.4), (54.4, -93, 1487)], od=ZZ, S_=((KOS, .3), (Prob(ZWACZ.m), .2)))
for n, u in enumerate((.3, .62), 3): a_ = OSZ[PT, 'L', 1][0]; q = a_[int(u*len(a_))]; Z(PT, [q, q+A_(1.2, -1.2, -2.6), wz(PT, q+A_(0, -2, -5), 'L', 2)[0]], .4, n, od=PT, pcz=1, kon=(PT, 2), S_=((Prob(ZWACZ.m), .2),))
# splot żylny stawu skroniowo-żuchwowego: dwie obręcze wokół szyjki i główki, mostki
SZ = 'z-stawowe-zuchwy'; KL = ((KOS, .25),)
siec(SZ, [([(53.4, -88.4, 1489), (51.4, -94.6, 1490), (51, -99.6, 1490.6), (48.6, -104.4, 1491), (44.6, -106.6, 1491.6), (40.8, -104, 1492), (39, -99, 1492.4)], (.75, .5)), ([(56, -88.8, 1494.2), (53.6, -93.6, 1496.4), (53.4, -99, 1497.4), (51, -104.4, 1497.4), (47, -107.4, 1496.8)], (.65, .45), dict(od=ZZ))],
     [(0, (51.8, -92.6, 1489.8), 1, (53.4, -98, 1497.2), (1, 0, 0)), (0, (51, -99.6, 1490.6), 1, (52.4, -102.6, 1497.4), (1, 0, 0)), (0, (49.6, -103.6, 1490.8), 1, (48.6, -106.6, 1497), (.6, -1, 0)), (0, (43.6, -106.4, 1491.6), 1, (47, -107.4, 1496.8), (0, -1, 0))], (.42, .4), S_=KL, widok=[88, 0], bezz=(SZ,))
RS = 'z-rylcowo-sutkowa'
Z(RS, [(51, -90, 1481.4), (49.4, -86, 1482.6), (48.4, -82.4, 1486.4), (47.8, -79.2, 1492.6), (46.8, -77.8, 1499), (45, -78, 1505), (41.4, -80.4, 1510)], (.65, .4), S_=(), w_kosci=True, widok=[105, -8])
for c in (1, 2, 3): tow('z-przeduszne', 'gg-uszne-przednie', (.6, .38), (0, 0, -1), c, (.25, 1), tcz=c+1 if c > 1 else 1, przed=[wz(ZZ, [(58.6, -90, 1498), (62, -93, 1504), (66, -95.6, 1512)][c-1])[0]], od=ZZ, S_=((Prob(UCHO.m), .2),), widok=[78, 0])
PZ = 'z-przyusznicze'
for c, P in enumerate([[(49, -91.4, 1474), (52.6, -92.6, 1471.4), (55, -96.6, 1469), (55.6, -101.6, 1468)], [(51.4, -89.6, 1482.4), (54.6, -92.4, 1480), (57.2, -97.4, 1477.6), (58, -103.4, 1476.6)], [(46.6, -93.4, 1465.4), (50, -96, 1462), (51.4, -100.6, 1459), (51.6, -104.8, 1457)], [(49.6, -91, 1476.8), (51, -86.4, 1474), (52, -82.6, 1470)]], 1): Z(PZ, P, (.6, .38), c, od=ZZ, fal=(.3, 8, c), widok=[84, 0])
for c, P in enumerate([[(55, -96.6, 1469), (53, -100, 1466), (52.4, -103.6, 1463)], [(57.2, -97.4, 1477.6), (58.4, -99.6, 1481.6), (58.8, -103.6, 1484)]], 1): Z(PZ, P, (.4, .35), 4+c, od=PZ, pcz=c)
GP_ = 'z-twarzowa--gg-przyusznicze'                                                      # z przyusznicy do pnia ż. twarzowej poniżej kąta ust
for c, P in enumerate([[(40.6, -134, 1444), (44.4, -127, 1449.4), (48, -118.6, 1454), (50.6, -110.6, 1458), (52, -104.6, 1461.6)], [(41.2, -139, 1450.6), (45.6, -132, 1456.4), (50, -122.4, 1462), (53, -112.6, 1466.6), (54.4, -105.6, 1470)], [(39, -127.8, 1438.4), (42.4, -119.6, 1443.4), (45, -111.4, 1449), (47, -104.4, 1454)]], 1): Z(GP_, P, (.7, .38), c, od=F, S_=((KOS, .3), (Prob(ZWACZ.m), .2)), sk=(.3, None), fal=(.45, 12, c), widok=[70, 0])
PB = 'z-podbrodkowa'
Z(PB, [(38.6, -126.6, 1437.4), (35, -131.6, 1431), (29, -138, 1427.6), (22.4, -145.6, 1424.6), (16, -153.6, 1421.4), (10.6, -161.4, 1419), (7.4, -168, 1418.4), (5.6, -173.4, 1420)], (1.2, .6), S_=((ZUCH, .4),), fal=(.5, 15), sk=(.3, None), sr=(0, -120, 1450), widok=[35, -48])
for c, (p, P) in enumerate([((22, -146, 1424.4), [(18.4, -141.6, 1426.4), (17.6, -135.4, 1430)]), ((12, -159.6, 1419.4), [(6.4, -158, 1419), (1.6, -157.4, 1419)]), ((29, -138, 1427.6), [(24.6, -131.6, 1431.6), (22.6, -125, 1437)])], 1): Z(PB, [p]+P, (.55, .38), c, od=PB, pcz=0, S_=((ZUCH, .4),))
Z('z-podniebienna-zewnetrzna', [(34.6, -112, 1434.4), (31, -115, 1440), (28.4, -113.8, 1448), (27.2, -112.2, 1455), (25.8, -113, 1462), (23.4, -113.8, 1468), (19, -113.2, 1473), (14, -112, 1476.6), (9, -111.4, 1478.4)], (.9, .4), od=F, S_=((KOS, .3), (Prob(SKRZP.m), .2)), fal=(.35, 11), widok=[95, -4])
# ========== Ż. SZYJNA ZEWNĘTRZNA: linia od kąta żuchwy do połowy obojczyka ==========
E_ = 'z-szyjna-zewnetrzna'
Z(E_, [(57, -109, 1343), (59.6, -106, 1350.6), (61, -101.6, 1359), (60.8, -96.4, 1369), (58.6, -92, 1381), (55.8, -89, 1395), (53.4, -87.2, 1410), (51.8, -87.4, 1424), (51, -88.6, 1437), (50, -90.6, 1448), (48.6, -92, 1457), (47, -93.2, 1465)], [2.7, 2.9, 2.6, 2.4, 2.4, 2.3, 2.2, 2., 1.9], poc=False, kon=(ZZ, 0), bezz=('z-odpromieniowa', 'z-podobojczykowa'), S_=((KOS, .3), (SCM, .3)), sk=(.3, None), fal=(.6, 34, 1), widok=[88, 2], bulw=(.1, 24))
Z(E_, [(50.6, -89.4, 1441.6), (53, -83.6, 1449), (55.2, -78, 1457.6), (56.4, -74.4, 1466)], (1.8, 1.7), 1, od=E_, S_=((KOS, .3), (SCM, .3)), sk=(.3, None))                              # korzeń tylny
KT = konc(E_, 1); UT = 'z-uszna-tylna'; PO = 'z-potyliczna'
UG = sklep([(101, -21), (106, -12), (111, -2), (114, 9), (116, 20), (121, 32)], 1., 1.3, 15, 1)
Z(UT, np.vstack([KT, [(58, -71.6, 1476), (59.6, -69, 1486), (60.8, -66.6, 1496)], UG[1::5], UG[-1:]]), (1.4, .5), od=E_, S_=((CZA, .35),), rad=tuple(C), widok=[118, 4])
for n, (a, pk, L) in enumerate([((60.8, -66.6, 1496), [(64.6, -69.4, 1499), (69.6, -67.4, 1503), (74.6, -66.4, 1509), (77, -65.8, 1516)], 0), (kula(106, -12, 78), [kula(100, -3, 76), kula(97, 7, 76), kula(99, 17, 77)], 1), (kula(111, -2, 80), [kula(118, 4, 82), kula(126, 11, 84), kula(133, 20, 86)], 1)], 1): q = wz(UT, a)[0]; Z(UT, [q]+(list(pk) if not L else list(rzut(rowno(krzywa([q]+list(pk), 2), 2), (.7, .4))[2::4])), (.7, .38), n, od=UT, poc=q, S_=((CZA, .35),) if L else ((Prob(UCHO.m), .2),))
OP = TET['t-potyliczna', 'L', 0]; ob = lambda k_, u0, u1, r: obok(OP[0], OP[1], r, k_, u0, u1, .35)
Z(PO, np.vstack([KT, [(57.8, -68, 1471), (57.6, -60, 1475), (55.4, -51, 1479), (52.4, -43, 1484)], ob((1, .4, .3), .7, 1, 1.5)[::4]]), (1.5, 1.2), od=E_, S_=((KOS, .3),), sk=(.1, None), sr=(0, -72, 1490), widok=[142, 0]); PE = konc(PO)
Z(PO, np.vstack([[(28, -87, 1450.6), (32.8, -86.6, 1453.8)], ob((0, .6, -.8), .2, .72, 1.)[2::4], [(47, -36.6, 1489)]]), (1.2, 1.), 10, od=SW, kon=(PO, 0), S_=K0, widok=[125, -6])                       # głęboka: z t. potyliczną do ż. szyjnej wewnętrznej
for n, (pk, r, am, fz, a, cz) in enumerate([([azel(PE), (153, 2), (155.6, 14), (153.6, 26), (157.6, 39), (155, 51)], (1.1, .45), 1.6, 1, PE, 0), ([azel(PE), (145, -2), (139.6, 8), (134, 19), (131, 30), (126, 41)], (.85, .4), 1.4, 0, PE, 0), ([(155.6, 14), (165, 23), (170.6, 33), (171, 45)], (.7, .4), 1.3, 2, kula(155.6, 14, 92), 1), ([(147, -20), (139, -12), (134, -3), (132, 8)], (.7, .4), 1.2, 1, kula(147, -20, 84), 0), ([(151, -8), (162, -8), (170, -1), (175, 9)], (.65, .4), 1.2, 0, kula(151, -8, 86), 0)], 1): skal(n, pk, r, am, 16, fz, a, cz, id=PO, od=PO)
NL = 'z-nadlopatkowa';
tow(NL, 't-nadlopatkowa', (1.8, 1.5), (.2, -.6, -1), 0, (.38, .8), przed=[(59.8, -105.4, 1352), (64.6, -104.4, 1352)], od=E_, widok=[60, 25], fal=(.6, 26)); NE = konc(NL)               # do wcięcia łopatki jeden pień
tow(NL, 't-nadlopatkowa', (.95, .5), (.2, .4, 1), 1, (.84, 1), przed=[NE], od=NL, S_=((Prob(sym('Left scapula')), .3),)); tow(NL, 't-nadlopatkowa', (.95, .5), (-.6, -.2, -1), 2, (.84, 1), przed=[NE], od=NL, S_=((Prob(sym('Left scapula')), .3),))
PS = 'z-poprzeczne-szyi'
tow(PS, 't-poprzeczna-szyi', (1.5, 1.4), (.3, -.5, -1), 0, (.93, 1), przed=[(61, -97.4, 1367)], od=E_, widok=[75, 25], S_=K0); QE = konc(PS)
GPW = 't-poprzeczna-szyi--g-powierzchowna'; GGL = 't-poprzeczna-szyi--g-gleboka'
tow(PS, GPW, (1.1, .5), (.8, 0, -.6), 1, (.04, .97), przed=[QE], od=PS, S_=K0, fal=(.5, 18)); tow(PS, GPW, (.85, .45), (-.8, 0, .6), 2, (.12, .9), przed=[wz(PS, QE, cz=1)[0]], od=PS, S_=K0, fal=(.5, 18, 1))       # wzdłuż gałęzi powierzchownej (podwójnie)
tow(PS, GGL, (1.2, .5), (1, -.2, .3), 3, (.03, .97), przed=[QE], od=PS, S_=((Prob(sym('Left scapula')), .3),), fal=(.5, 22)); tow(PS, GPW, (.7, .4), (0, .3, 1), 4, (.05, .95), tcz=1, przed=[wz(PS, TET[GPW, 'L', 1][0][0], cz=1)[0]], od=PS, S_=K0)
# ========== Ż. SZYJNA PRZEDNIA I ŁUK ŻYLNY SZYI ==========
AJ = 'z-szyjna-przednia'
Z(AJ, [(60.8, -102.8, 1357), (53.4, -108.6, 1357.6), (45, -114, 1356.4), (35, -121.4, 1353.6), (25, -124.6, 1352.4), (17, -124.6, 1352.4), (12.6, -122.6, 1357), (11.6, -120.6, 1366), (12.6, -119.6, 1378), (14, -119, 1390), (14.6, -120.6, 1401), (14, -126.4, 1410), (12.8, -134, 1415.6), (11.4, -143, 1417.4), (9.6, -152, 1417.4)], [1.9, 1.9, 1.8, 1.7, 1.6, 1.4, 1.1], od=E_, S_=((KOS, .4), (mies('mostkowo-gnykowy'), .2)), sk=(.4, None), fal=(.5, 24), widok=[28, 4], wyg=2.)
for c, (p, P) in enumerate([((12, -138, 1416.6), [(16.6, -143.4, 1418.6), (20.6, -149.6, 1420.4)]), ((10.6, -147, 1417.4), [(6.4, -154, 1416.6), (3.6, -161, 1416.2)]), ((14.4, -123, 1405), [(19, -122.4, 1411), (24, -121.6, 1417.4), (29, -118.6, 1423.4)])], 1): Z(AJ, [p]+P, (.7, .4), c, od=AJ, pcz=0, sk=(.3, None), sr=(0, -110, 1450) if c < 3 else None)
LK = 'z-luk-zylny-szyi'; a_, b_ = wz(AJ, (15, -123.6, 1353))[0], None; b_ = a_*[-1, 1, 1]
Z(LK, [a_, (10, -126, 1348.6), (4.6, -126.4, 1346), (0, -126.4, 1345.4), (-4.6, -126.4, 1346), (-10, -126, 1348.6), b_], [1.5, 1.6, 1.6, 1.6, 1.5], od=AJ, st='S', poc=a_, kst=True, sk=(.3, None), widok=[0, 8])
for c, P in enumerate([[(5, -126.4, 1346), (5.4, -124, 1352), (4.6, -122.6, 1359), (3.4, -121.4, 1365.6)], [(-4, -126.4, 1346), (-4.6, -124.2, 1352.6), (-3.6, -122.8, 1360)], [(1.4, -126.4, 1345.4), (2.4, -129.6, 1339.6), (3, -134, 1333), (3.6, -138.4, 1326)]], 1): Z(LK, P, (.6, .38), c, od=LK, st='S', S_=((KOS, .4),), sk=(.3, None))
# ========== Ż. JĘZYKOWA ==========
J = 'z-jezykowa'
Z(J, [(29.4, -94, 1420.4), (29.8, -99.6, 1423), (29, -104.4, 1427), (26.6, -108.4, 1432.4), (22.4, -112, 1435.8), (18.4, -114.4, 1437.4)], (2., 1.7), widok=[66, -4], S_=K0); JE = konc(J)
TN = 'z-towarzyszaca-n-podjezykowemu'
Z(TN, dalej(J)+[(18.4, -120.4, 1439.6), (18.6, -126, 1443), (18, -133, 1446), (16.8, -140, 1448), (15, -146.6, 1449.6)], (1.45, 1.2), S_=((KOS, .3), (mies('jezyk:S'), .1)), fal=(.4, 14), widok=[68, -10])
Z('z-podjezykowa', dalej(TN)+[(12.2, -153.6, 1451.8), (10, -158, 1453.4), (7.6, -162.6, 1454.6), (5.2, -166.8, 1455.4)], (1.2, .5), S_=((KOS, .3),), fal=(.4, 10), widok=[45, -20], bez=())
Z('z-podjezykowa', [(12, -153.6, 1452), (13.4, -157, 1449), (12.4, -161, 1447.4)], (.5, .38), 1, od='z-podjezykowa')
Z(TN, [(18.5, -127, 1443.4), (20.4, -131.4, 1438), (20.6, -136, 1431.6), wz(PB, (20, -139, 1427))[0]], (.6, .5), 1, od=TN, kon=(PB, None))                                           # przez m. żuchwowo-gnykowy do ż. podbródkowej
GJ = 'z-gleboka-jezyka'; tg = TET['t-gleboka-jezyka', 'L', 0]
for c, k_ in ((1, (.2, 0, 1)), (2, (.35, 0, -1))): Z(GJ, np.vstack([JE, obok(*TET['t-jezykowa', 'L', 0], .7, k_, .42, 1., .3)[::4], obok(*tg, .55, (-.6 if c == 1 else .7, 0, .3), .12, 1., .3)[::5]]), (.85, .4), c, od=J, S_=K0, n=12, widok=[72, -4])
for n, u in enumerate((.35, .62), 3): a_ = OSZ[GJ, 'L', 1][0]; q = a_[int(u*len(a_))]; b_ = wz(GJ, q, 'L', 2)[0]; Z(GJ, [q, (q+b_)/2+A_(1.8, 0, 0), b_], .38, n, od=GJ, pcz=1, kon=(GJ, 2))
DJ = 'z-grzbietowe-jezyka'
for c in (1, 2, 3): tow(DJ, 'gg-grzbietowe-jezyka', (.75, .4), (0, 1, .3), c, (.1, 1), tcz=c, przed=[wz(J, (20, -113.4, 1436.8) if c < 3 else JE)[0]], od=J, S_=K0, widok=[78, 6])
Z(DJ, [konc(DJ, 1), (3, -116.6, 1461.4), (0, -118, 1462)], (.42, .42), 5, od=DJ, poc=konc(DJ, 1), kst=True, S_=())              # sieć podśluzowa nasady języka
Z(DJ, [konc(DJ, 1), (6.6, -117.4, 1462.4), konc(DJ, 2)], .4, 6, od=DJ, poc=konc(DJ, 1), kon=(DJ, 2), S_=()); Z(DJ, [konc(DJ, 1), (11.6, -113.6, 1459.6), konc(DJ, 3)], .4, 7, od=DJ, poc=konc(DJ, 1), kon=(DJ, 3), S_=())
# ========== ŻYŁY TARCZOWE I KRTANIOWA ==========
TA = mies('tarczyca:S'); TKS = ((KOS, .3), (TA, .15)); TG = 'z-tarczowe-gorne'
Z(TG, [(28.8, -95.2, 1415), (28, -103.8, 1416.6), (24.4, -108.6, 1417.2), (21.2, -110.2, 1414.6), (19.6, -108.8, 1410), (17.8, -107.2, 1405.6), (16.2, -109.4, 1400.8)], (1.5, .9), 1, S_=TKS, widok=[55, 0])
Z(TG, [(29.2, -97.4, 1402), (27.6, -106, 1403.4), (23.6, -110.2, 1405.4), (19.6, -112, 1406.4), (16.6, -111.4, 1404.4), (15, -112.6, 1399.4)], (1.3, .8), 2, S_=TKS)
Z(TG, [(16.8, -108.6, 1402.6), (14.6, -105, 1401.6), (13.4, -101.4, 1397)], (.6, .4), 3, od=TG, S_=TKS)
KG_ = 'z-krtaniowa-gorna'
Z(KG_, [(21.6, -110.2, 1415.2), (17.8, -111.4, 1419), (14.2, -109.6, 1420.4), (11, -108.4, 1417.6), (9, -107, 1412), (7.6, -105, 1406.4)], (.85, .45), od=TG, S_=K0, widok=[58, 0])
Z(KG_, [(11.4, -108.6, 1418), (9.8, -110.8, 1422), (8, -111.6, 1427), (7, -111.4, 1431)], (.5, .38), 1, od=KG_, S_=K0)
for c, (k_, u) in enumerate([((1, .3, 0), (.18, 1)), ((-.6, -1, 0), (.3, .9))], 1): tow('z-mostkowo-obojczykowo-sutkowe', 'g-mostkowo-obojczykowo-sutkowa', (.7, .4), k_, c, u, przed=[wz(TG, (24.4, -108.6, 1417.2), cz=1)[0]] if c == 1 else [], od=TG if c == 1 else 'z-mostkowo-obojczykowo-sutkowe', S_=K0, widok=[72, 0])
Z('z-tarczowa-srodkowa', [(30, -101, 1384), (29, -109.6, 1385), (24.6, -114.6, 1385.6), (20.4, -114.8, 1385.6), (17.6, -116, 1386.4), (14.6, -115.6, 1389)], (1.4, .7), S_=TKS, widok=[48, 0])
Z('z-tarczowa-srodkowa', [(18.4, -115.4, 1386), (17.4, -116.4, 1381), (15.6, -116.6, 1376.6)], (.6, .4), 1, od='z-tarczowa-srodkowa', S_=TKS)
# splot tarczowy nieparzysty: gruczoł (cieśń, dolne bieguny) i przednia powierzchnia tchawicy; stąd tarczowa dolna (lewa i prawa) i najniższe
TD, ST, TN_ = 'z-tarczowa-dolna', 'z-splot-tarczowy', 'z-tarczowe-najnizsze'; TCH = ((KOS, .3), (TA, .15), (mies('tchawica:S'), .3))
Z(TD, [(12.6, -122.5, 1332), (11.8, -119.4, 1342), (10.4, -116.4, 1351), (8.6, -115.4, 1358), (7, -116, 1364)], (1.7, 1.3), poc=False, S_=TCH, lustro=False, widok=[15, 0], tetl='L', bezz=(LK,)); Z(TD, [(23.4, -121, 1338), (16.6, -119.6, 1343.4), (11, -117, 1350.6), (8.6, -115.4, 1358), (8.4, -116.2, 1365), (8.8, -116.6, 1368.4)], (1.7, 1.2), 1, st='P', od='z-ramienno-glowowa-prawa', poc=False, S_=TCH, bezz=(LK,))
L0, P0 = konc(TD), konc(TD, 1, 'P')*[-1, 1, 1]
TF = lambda x, z, o=.9: (x, min([q[1] for g in (1, -1) for q in TARCZ.promien((x*g or .01, -150, z), (0, 1, 0))[:1]]+[-112.4-max(0, z-1358)*.25])-o, z)                                  # punkt na przedniej powierzchni tarczycy / tchawicy
fr = lambda *q: [TF(x, z) for x, z in q]
T2 = konc(TG, 2)                                                                          # szczyty pasm łączą się z żż. tarczowymi górnymi
PAS = [([L0]+fr((9.4, 1369.4), (12.8, 1376), (14, 1383), (16.6, 1389), (15.6, 1395))+[T2], (1.25, .7), dict(kst=True)),                                                           # 1 lewy bok
    (fr((8.8, 1368), (4.2, 1371.4), (-.8, 1369.4), (-5, 1370.6), (-8.6, 1368)), (.95, .95), dict(pcz=1)),                                                                         # 2 dolny brzeg cieśni
    ([P0]+fr((-11, 1375), (-15, 1381), (-13.4, 1388), (-13.8, 1395))+[T2*[-1, 1, 1]], (1.2, .7), dict(poc=P0, pcz=2, kst=True)),                                    # 3 prawy bok
    (fr((12.6, 1375.4), (7, 1378), (1.4, 1376.4), (-4, 1379.4), (-11, 1375)), (.75, .75), dict(pcz=1, kon=(ST, 3))),                                                              # 4 górny brzeg cieśni
    (fr((13.8, 1382), (9.4, 1384.6), (10.8, 1390.4), (16.4, 1392)), (.6, .5), dict(pcz=1, kon=(ST, 1))), (fr((-15, 1381), (-18.6, 1384.4), (-17.6, 1390.6), (-13.4, 1391)), (.6, .5), dict(pcz=3, kon=(ST, 3))),       # 5–6 oczka na płatach
    (fr((4.2, 1371.4), (3.4, 1364))+[(4.4, -113, 1359), (3.6, -112.4, 1354.4)], (.8, .85), dict(pcz=2)), (fr((-.8, 1369.4), (-2, 1364))+[(-.6, -112.6, 1357.8)], (.8, .85), dict(pcz=2)),                          # 7–8 przed tchawicą, ku żż. tarczowym najniższym
    (fr((-4.6, 1370.6), (-5.6, 1364.6))+[(-4.4, -113, 1358.6), (-4.2, -112.4, 1353.4)], (.8, .85), dict(pcz=2))]                                                                  # 9
siec(ST, PAS, [(1, TF(6.6, 1370), 3, TF(8.8, 1377), (-1, -.6, 0)), (1, TF(2.4, 1370.8), 3, TF(4.2, 1377), (1, -.6, 0)), (1, TF(-1.6, 1369.4), 3, TF(-1, 1377.6), (1, -.6, 0)), (1, TF(-6.4, 1370), 3, TF(-7.8, 1377.4), (1, -.6, 0)),
    (0, (7.2, -116, 1365), 6, (4.4, -113, 1359), (0, -.6, 1)), (6, (3.6, -114, 1365.4), 7, (-1.6, -113.4, 1361.4), (0, -.6, 1)), (7, (-1.8, -114.4, 1364.6), 8, (-4.6, -113, 1359.4), (0, -.6, -1)), (2, (-7.4, -116, 1365), 8, (-5.4, -113.8, 1362), (0, -.6, 1))], (.62, .56), od=TD, st='S', cz0=1, S_=TCH, bezz=(ST, TD), widok=[0, 4], n=10)
for n, (a, p, P) in enumerate([(1, (13, 1377), [(16, 1376.4), (18.8, 1379)]), (1, (16.6, 1388.6), [(19.4, 1390.4), (19.6, 1395.4)]), (3, (-11.6, 1376), [(-14.6, 1373.6), (-17.6, 1375.4)]), (3, (-13.4, 1386), [(-9.8, 1388), (-9, 1392.6)]), (5, (10.4, 1389), [(8.8, 1393), (10, 1397)])], 30): Z(ST, fr(p, *P), (.55, .38), n, od=ST, pcz=a, st='S', S_=TCH, bezz=(ST, TD), n=10)
for c, P in enumerate([[(8.6, -124, 1328.6), (6.4, -121, 1337), (5.2, -117, 1345), (3.6, -112.4, 1354.4)], [(1.4, -125.6, 1321.6), (2, -127, 1329), (1.4, -122.6, 1338), (-.4, -114, 1351.6), (-.6, -112.6, 1357.8)], [(-5, -124.7, 1316.6), (-5, -126.4, 1325), (-4.8, -122.6, 1336), (-5, -117.6, 1345), (-4.2, -112.4, 1353.4)]], 1): Z(TN_, P, (1.2, .9), c, st='S', poc=False, kon=(ST, 6+c), S_=TCH, tetl='L', widok=[0, 6], fal=(.4, 14, c))
# ========== Ż. SZYJNA GŁĘBOKA: pod wyrostkiem poprzecznym C7, między mm. półkolcowymi, z tętnicą ==========
SG = 'z-szyjna-gleboka'; sg = TET['t-szyjna-gleboka', 'L', 0]
KRV = wz('z-kregowa', (26.4, -91, 1363))[0]
Z(SG, np.vstack([[KRV, (28, -86.4, 1366.6), (29.4, -80, 1369.4), (31, -75, 1370)], obok(*sg, 1.5, (.55, .85, .1), .2, 1, .35)[::5], [(20.6, -51, 1455.6), (22.6, -44, 1461.6), (24, -38, 1466)]]), [2., 2., 1.9, 1.8, 1.6, 1.4], od='z-kregowa', poc=KRV, kst=True, S_=K0, widok=[118, 2])
for c, (p, P) in enumerate([((21.6, -58, 1399), [(24.6, -53, 1402), (27.6, -48, 1407), (28.6, -43.6, 1413)]), ((17, -56, 1417), [(13, -52, 1420), (9.6, -46, 1424)]), ((18.6, -56, 1436), [(24, -52.6, 1440), (29, -48, 1446)])], 1): Z(SG, [p]+P, (.7, .4), c, od=SG, pcz=0, fal=(.4, 10, c))
# ========== ŻŻ. GARDŁOWE I SPLOT GARDŁOWY (tylna i boczne ściany gardła) ==========
GA = 'z-gardlowe'; GM = trimesh.util.concatenate([PowM(i).m for i in ('zwieracz-gorny-gardla', 'zwieracz-srodkowy-gardla', 'zwieracz-dolny-gardla')]); GP = object.__new__(Pow); GP.m = GM; KRE = Pow(['re:^(Atlas|Axis|(Third|Fourth|Fifth|Sixth|Seventh) cervical vertebra)$', 're:^Intervertebral disk of .*cervical']); GAR = ((KOS, .25), (Prob(GM), .2))
def gt(x, z, o=.9):
    """punkt na tylnej ścianie gardła (o mm za nią); na wysokości z, w odległości x od linii pośrodkowej"""
    y = [q[1] for zz in (z-4, z-2, z, z+2, z+4) for g in (1, -1) for q in GP.promien((x*g or .01, -60, zz), (0, -1, 0))[:1]]; k = [q[1] for zz in (z-2, z, z+2) for q in KRE.promien((x or .01, -140, zz), (0, 1, 0))[:1]]; return (x, min([(max(y) if y else -95)+o]+[v-1. for v in k]), z)
gb = lambda x, y, z: (x, y, z)
Z(GA, [(28.6, -92.8, 1420), (23.4, -93.4, 1424), (18, -93, 1427), gt(13.6, 1428)], (1.3, 1.), 0, S_=GAR, widok=[160, -2]); GE = konc(GA)
Z(GA, [(26.6, -88.4, 1453), (21, -91.2, 1455.4), (16.4, -96, 1457), gt(12.4, 1458)], (1., .8), 1, S_=GAR); GF = konc(GA, 1)
mst = [(12.6, 1436), (11.4, 1444), (12, 1452)]
Z(GA, [GE]+[gt(*q) for q in mst]+[GF], (.9, .8), 2, od=GA, pcz=0, kon=(GA, 1), S_=GAR, bezz=(GA,), fal=(.4, 9))
Z(GA, [GF]+[gt(*q) for q in [(11.6, 1465), (12.4, 1473), (11.6, 1481), (12.6, 1487)]], (.8, .5), 3, od=GA, pcz=1, S_=GAR, bezz=(GA,), fal=(.4, 9, 1))
Z(GA, [GE]+[gt(*q) for q in [(12.6, 1420), (11, 1412), (11.4, 1406), (10.4, 1401)]], (.8, .45), 4, od=GA, pcz=0, S_=((KOS, .3),), bezz=(GA,), fal=(.4, 9, 2))
for n, (a, p, z0, z1) in enumerate([(2, (12.4, -91, 1437), 1437, 1441), (2, (12, -94, 1451), 1451, 1448), (3, (12, -98, 1467), 1467, 1470.6), (3, (12, -98, 1479.6), 1479.6, 1477), (4, (12, -89, 1418), 1418, 1421.6), (4, (11.4, -88, 1404.6), 1404.6, 1408)], 10):       # poprzeczne: połowa lewa do linii pośrodkowej, prawa z lustra
    q = wz(GA, p, 'L', a)[0]; Z(GA, [q, gt(8.4, z0+(z1-z0)*.15), gt(4.2, z0+(z1-z0)*.8), gt(0, z1)], (.6, .6), n, od=GA, pcz=a, S_=GAR if n < 14 else ((KOS, .35),), bezz=(GA,), n=10)
for n, (a, x0, b, x1) in enumerate([(10, 5, 11, 4), (11, 5.6, 12, 6), (12, 4, 13, 5), (14, 5, 10, 4), (14, 4, 15, 6)], 20):                                                        # podłużne w oczkach
    sz = lambda c: OSZ[GA, 'L', c][0][:, 2].mean(); p, q = wz(GA, (x0, -92, sz(a)), 'L', a)[0], wz(GA, (x1, -92, sz(b)), 'L', b)[0]; e_ = 1.4 if n % 2 else -1.2; Z(GA, [p, gt(p[0]+e_, p[2]+(q[2]-p[2])*.35), gt(q[0]-e_, p[2]+(q[2]-p[2])*.7), q], (.55, .5), n, od=GA, pcz=a, kon=(GA, b), S_=GAR if n < 23 else ((KOS, .35),), bezz=(GA,), n=10)
Z(GA, [konc(GA, 2)]+[(14.8, -99.6, 1464.6), (19, -103.4, 1466.4), (22.4, -107.4, 1467), (24.6, -110.6, 1470), (26.4, -112, 1474)], (.6, .42), 5, od=GA, poc=GF, pcz=1, S_=GAR, bezz=(GA,), fal=(.4, 9))                 # boczna ściana, ku splotowi skrzydłowemu
KS_ = 'z-kanalu-skrzydlowego'; GO = 'z-gardlowe--oponowe'
tow(KS_, 't-kanalu-skrzydlowego', (.45, .38), (.3, 0, -1), 0, (.02, .98), S_=(), w_kosci=True, od=GA, widok=[82, -8]) if False else None
ks = TET['t-kanalu-skrzydlowego', 'L', 0]; Z(KS_, np.vstack([[konc(GA, 3), (14.8, -99.4, 1493)], obok(*ks, .42, (.4, 0, -1), .04, .96, .25)[::-1][::3]]), (.5, .38), od=GA, poc=konc(GA, 3), S_=(), w_kosci=True, widok=[82, -8])
tow(GO, 't-oponowa-tylna', (.6, .38), (0, -.2, -1), 0, (.1, 1), przed=[wz(GA, (12.4, -98, 1484), cz=3)[0], (14.4, -95, 1486.6)], od=GA, S_=((KOS, .1),), widok=[150, 28])
# ========== ŻŻ. SZCZĘKOWE I SPLOT SKRZYDŁOWY (między m. skroniowym a skrzydłowym bocznym i między mm. skrzydłowymi; od szyjki żuchwy do dołu skrzydłowo-podniebiennego) ==========
MX, SK_ = 'z-szczekowe', 'z-splot-skrzydlowy'; SKB_ = PowM('skrzydlowy-boczny'); KP = ((KOS, .25), (Prob(SKB_.m), .1))
Z(MX, [(49.6, -91, 1477), (45.8, -95.4, 1476.8), (42.4, -95, 1477.4), (39, -96.6, 1478.2), (36.4, -100, 1479.4), (35.6, -104.4, 1480.6)], (1.25, 1., 1., 1.2), 1, S_=((KOS, .15),), luz=.1, widok=[84, -10]); M1 = konc(MX, 1)
Z(MX, [(39.4, -96.4, 1478), (37.4, -96.4, 1482), (35.4, -98.8, 1485.6), (35, -103, 1487.6), (35.6, -107, 1489.4)], (1., .9), 2, od=MX, S_=K0); M2 = konc(MX, 2)
PAS = [([M1, (35.8, -109, 1481), (36, -113.6, 1482.6), (35, -118.6, 1485), (32.8, -122.6, 1487.8)], (1.3, .95)),                                                                  # 1: dolne pasmo
    ([M2, (36, -111, 1491.8), (35, -115.6, 1494.4), (32, -120.4, 1496.6), (28, -123.4, 1499.4), (23.4, -124.6, 1502.4), (19.4, -124.4, 1503)], (1.15, .8), dict(od=MX)),              # 2: górne pasmo, do dołu skrzydłowo-podniebiennego
    ([(32.8, -122.6, 1487.8), (30.6, -123.8, 1491.6), (28.6, -123.8, 1496), (28, -123.4, 1499.4)], (.8, .7), dict(pcz=1, kon=(SK_, 2))),                                              # 3: przednie domknięcie
    ([M1, (33.4, -106.4, 1476.4), (31.4, -110, 1473.6), (29.6, -114.6, 1474.4), (29.4, -118.8, 1478.4), (31, -121.4, 1483), (32.8, -122.6, 1487.8)], (.95, .75), dict(od=MX, kon=(SK_, 1))),   # 4: między mięśniami skrzydłowymi
    ([M2, (37, -108.6, 1495), (37.6, -113, 1498.6), (36, -118, 1500.6), (32.4, -121.6, 1501.6), (28, -123.4, 1499.4)], (.75, .65), dict(od=MX, kon=(SK_, 2)))]                       # 5: najwyższe, ku m. skroniowemu
MO = [(0, (35.8, -108, 1481), 1, (35.8, -109, 1490.4), (1, 0, 0)), (0, (36, -112, 1482), 1, (35.6, -113.4, 1493), (1, 0, 0)), (0, (35.4, -116.8, 1484), 1, (33.8, -118, 1495.4), (1, 0, 0)), (0, (34, -120.6, 1486.4), 1, (30.8, -121.6, 1497.4), (1, -.4, 0)),
    (0, (36, -111, 1481.6), 3, (31.4, -110, 1473.6), (.4, 0, -1)), (0, (35.4, -116.4, 1483.8), 3, (29.6, -115, 1474.6), (.4, 0, -1)), (1, (35.4, -114, 1493.6), 4, (37.6, -113, 1498.6), (1, 0, 0)), (1, (33, -119, 1496), 4, (36, -118, 1500.6), (1, 0, 0)), (2, (30.6, -123.8, 1491.6), 3, (29.4, -118.8, 1478.4), (-1, 0, 0))]
NS = siec(SK_, PAS, MO, (.75, .65), od=MX, S_=KP, bezz=(SK_,), n=10, widok=[80, -4])
Z('z-gleboka-twarzy', [(41.2, -143, 1456), (40, -140.6, 1462), (38, -136.6, 1468), (37, -131.4, 1474), (36.6, -126.6, 1480), wz(SK_, (32.8, -122.6, 1487.8), cz=1)[0]], [1.8, 1.7, 1.5, 1.3], od=F, kon=(SK_, 1), S_=((KOS, .3), (mies('policzkowy'), .2)), fal=(.5, 16), widok=[68, 0])
for c, (p, P) in enumerate([((38.4, -137.4, 1467), [(38, -143, 1469.6), (37, -149, 1470.4), (34.6, -154.6, 1469.4)]), ((39.4, -139.6, 1463.6), [(38.6, -145, 1461), (37.8, -150.6, 1459.4)])], 1): Z('z-gleboka-twarzy', [p]+P, (.6, .38), c, od='z-gleboka-twarzy', S_=((KOS, .3), (mies('policzkowy'), .1)), fal=(.3, 9))
MMV = 'z-oponowe-srodkowe'; TM = 't-oponowa-srodkowa'; WN = lambda P, r: wewn(P, r, ods=.25)
pm, rm = TET[TM, 'L', 0]
for c, k_, ps in ((1, (.2, 1, .2), 2), (2, (-.2, -1, -.2), 1)): Z(MMV, np.vstack([wz(SK_, (34.6, -101.6, 1486) if c == 1 else (31.6, -109, 1474), cz=ps if c == 1 else 4)[0], obok(pm, rm, .7, k_, .12, 1, .15)[::4]]), (.75, .65), c, od=SK_, S_=(), w_kosci=True, tetl='L', widok=[70, 10])
for n, (g, k_, c0, u1, r) in enumerate([('--g-czolowa', (0, -1, .3), 2, .95, (.65, .38)), ('--g-czolowa', (0, 1, -.3), 1, .7, (.55, .36)), ('--g-ciemieniowa', (0, 0, 1), 1, .95, (.65, .38)), ('--g-ciemieniowa', (0, 0, -1), 1, .72, (.55, .36))], 3):
    q = TET[TM+g, 'L', 0]; O = obok(q[0], q[1], .55, k_, .06, u1, .25); O[3:] = gladz(WN(O, r), None, 1.)[3:]; Z(MMV, np.vstack([konc(MMV, c0), O[2::3]]), r, n, od=MMV, poc=konc(MMV, c0), S_=(), w_kosci=True, bezz=(MMV,))
for n, (a, u, b, L) in enumerate([(3, .35, 1, 16), (3, .6, 1, 14), (5, .35, -1, 17), (5, .62, -1, 15), (4, .7, -1, 11), (6, .7, 1, 12)], 7):
    Q_ = OSZ[MMV, 'L', a][0]; j_ = int(u*(len(Q_)-1)); q = Q_[j_]; t_ = Q_[min(j_+3, len(Q_)-1)]-Q_[max(j_-3, 0)]; t_ /= np.linalg.norm(t_); m_ = np.cross(t_, q-C); m_ /= np.linalg.norm(m_); s_ = np.linspace(0, 1, 7)[:, None]; Z(MMV, zlacz(q, WN(q+L*s_*(.76*t_+.62*b*m_)+m_*b*1.4*np.sin(s_*3.1), (.45, .35))), (.45, .35), n, od=MMV, poc=q, pcz=a, S_=(), w_kosci=True, p=4)
SGL = 'z-skroniowe-glebokie'
tow(SGL, 'tt-skroniowe-glebokie', (.85, .45), (0, 1, 0), 1, (.12, .95), tcz=1, przed=[wz(SK_, (37, -108.6, 1495), cz=5)[0]], od=SK_, S_=((CZA, .35),), widok=[80, 2]); tow(SGL, 'tt-skroniowe-glebokie', (.85, .45), (0, 1, 0), 2, (.15, .95), tcz=2, przed=[wz(SK_, (36, -118, 1500.6), cz=5)[0]], od=SK_, S_=((CZA, .35),), widok=[80, 2])
a_ = wz(SGL, (57, -119, 1530), cz=2)[0]; b_ = wz(SM, (62, -117, 1524.6), cz=0)[0]; Z(SGL, [a_, (a_+b_)/2+A_(0, 1.5, -.6), b_], .5, 3, od=SGL, pcz=2, kon=(SM, 0), S_=((CZA, .3),))                       # zespolenie z ż. skroniową środkową
a_ = wz(SGL, (57, -105, 1520), cz=1)[0]; Z(SGL, [a_, (60.6, -100, 1527), (63, -96, 1533)], (.5, .38), 4, od=SGL, pcz=1, S_=((CZA, .35),))
ZW = 'z-zwaczowe'
tow(ZW, 't-zwaczowa', (.75, .45), (0, 1, .4), 1, (.12, .95), przed=[wz(SK_, (35.8, -109, 1490.4), cz=2)[0]], od=SK_, S_=((ZUCH, .3),), widok=[84, 0]); tow(ZW, 't-zwaczowa', (.65, .4), (0, -1, -.4), 2, (.5, .9), przed=[wz(ZW, (45.4, -115.6, 1489.6), cz=1)[0]], od=ZW, S_=((ZUCH, .3),))
Z(ZW, [(50, -117, 1475), (52, -122, 1470), (52.6, -127, 1464)], (.5, .38), 3, od=ZW, pcz=1, S_=((ZUCH, .3),))
ZD = 'z-zebodolowa-dolna'; zd = TET['t-zebodolowa-dolna', 'L', 0]
Z(ZD, np.vstack([wz(SK_, (33, -106.6, 1476.4), cz=4)[0], obok(*zd, .75, (.15, .6, -1), .13, .97, .12)[::4]]), (.9, .5), 0, od=SK_, S_=(), w_kosci=True, widok=[72, -6], fal=(.15, 9))
ZG = 'z-zebodolowe-gorne'
tow(ZG, 't-zebodolowa-gorna-tylna', (.75, .5), (0, .2, 1), 1, (.1, .97), przed=[wz(SK_, (31, -123.6, 1491), cz=3)[0]], od=SK_, S_=(), w_kosci=True, widok=[72, 2])
prz = TET['tt-zebodolowe-gorne-przednie', 'L', 1]; Z(ZG, np.vstack([konc(ZG, 1), obok(*prz, .5, (0, .3, 1), .3, 1, .15)[::3]]), (.5, .38), 2, od=ZG, poc=konc(ZG, 1), S_=(), w_kosci=True)
q = TET['t-zebodolowa-gorna-tylna', 'L', 1]; Z(ZG, np.vstack([wz(ZG, (30.6, -131, 1490), cz=1)[0], obok(q[0], q[1], .5, (.3, 0, 1), .2, 1, .25)[::3]]), (.55, .38), 3, od=ZG, pcz=1, S_=((Prob(sym('Left maxilla')), .3),))
def zeby(rod, rcz, tid, czy, nr):
    """gałązki zębowe wzdłuż gałązek tętniczych, dopięte do żyły zębodołowej"""
    for c in czy:
        q = TET.get((tid, 'L', c))
        if q is None: continue
        O = obok(q[0], q[1], .35, (0, 1, 0), .35, 1, .08); Z(rod, np.vstack([wz(rod, O[0]+A_(0, 2.5, 0), cz=rcz)[0], O[::2]]), .35, nr, od=rod, pcz=rcz, S_=(), w_kosci=True, p=4, n=6, luz=.05); nr += 1
    return nr
zeby(ZD, 0, 'gg-zebowe', range(1, 10), 1); zeby(ZG, 1, 't-zebodolowa-gorna-tylna', range(2, 8), 10); zeby(ZG, 2, 'tt-zebodolowe-gorne-przednie', range(2, 5), 20)
KN = 'z-klinowo-podniebienna'; kl = TET['t-klinowo-podniebienna', 'L', 0]
Z(KN, np.vstack([konc(SK_, 2), obok(*kl, .8, (0, .5, 1), 0, 1, .2)[::2]]), (.85, .8), 0, od=SK_, poc=konc(SK_, 2), S_=(), w_kosci=True, widok=[80, 0]); KE = konc(KN)
n = 1
for t_, czy, r in (('tt-nosowe-tylne-boczne', (1, 2, 3), (.7, .4)), ('tt-nosowe-tylne-przegrody', (1, 2, 3), (.6, .38))):
    pie = n
    for c in czy:
        q = TET[t_, 'L', c]; O = obok(q[0], q[1], .5, (0, .1, 1) if 'boczne' in t_ else (0, 0, 1), .04 if c == 1 else .12, .97, .25)
        if 'przegrody' in t_: O[:, 0] = np.where(O[:, 1] < -123, 1.25, O[:, 0])
        Z(KN, np.vstack([KE if c == 1 else wz(KN, O[0], cz=pie)[0], O[1::3]]), r if c == 1 else (.5, .36), n, od=KN, poc=KE if c == 1 else None, pcz=None if c == 1 else pie, S_=(), fal=(.25, 8, c, (1, 0, 0)), n=6, **(dict(widok=[-75, 0]) if c == 1 else {})); n += 1
for a, u, b in ((1, .4, 2), (1, .62, 2), (1, .45, 3), (1, .7, 3), (4, .42, 5), (4, .62, 5), (4, .5, 6), (4, .72, 6)):                                                               # sploty jamiste małżowin i przegrody: oczka
    X = OSZ[KN, 'L', a][0]; q = X[int(u*(len(X)-1))]; q2 = wz(KN, q+A_(0, -3, 0), cz=b)[0]; Z(KN, [q, (q+q2)/2+A_(0, -1.4, 0), q2], .4, n, od=KN, poc=q, kon=(KN, b), S_=(), bezz=(KN,), n=6); n += 1
# ========== MIĘDZY SPLOTAMI ==========
Z(GA, [konc(GA, 5), (28, -113.4, 1474.6), wz(SK_, (29.6, -114.6, 1474.4), cz=4)[0]], .42, 6, od=GA, poc=konc(GA, 5), kon=(SK_, 4), S_=())                                          # splot gardłowy ↔ skrzydłowy
R.zapisz()
