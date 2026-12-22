"""Region „mozg” (34 id): t. szyjna wewnętrzna, t. oczna, koło tętnicze, tętnice mózgu i móżdżku, t. kręgowa, tt. rdzeniowe – wg Bochenka t. V s. 264–280 i 305–308.
python3 tetnice_src/mozg.py   (najpierw raz: node tetnice_src/_mozg_cialo.mjs i python3 tetnice_src/_mozg_osie.py – siatki wyświetlane i osie bazy do cache/)
Mózg: osie siatek bazy jako prowadnice, a na korze drogi bruzdami po WYŚWIETLANEJ powierzchni zakrętów (mozg_narz.Mapa). x+ = lewa, y− = przód, z = góra."""
from mozg_narz import *
SW, OC, SM, PM, TM, KR, PO = 't-szyjna-wewnetrzna', 't-oczna', 't-srodkowa-mozgu', 't-przednia-mozgu', 't-tylna-mozgu', 't-kregowa', 't-podstawna'
def galazki(id, cz, M, nr, ile=3, dl=13., r=.42, od=.25, seed=1, p=4, minx=None, amp=.0):
    """drobne gałązki korowe: z wierzchołków osi (id, cz), na przemian w obie strony, bruzdami mapy M; numery cz od nr"""
    Q, rng = OS[id, cz], np.random.default_rng(seed); T = np.gradient(Q, axis=0)
    for i, u in enumerate(np.linspace(od, .93, ile)):
        k = min(int(u*(len(Q)-1)), len(Q)-2); t = j_(T[k]); n = j_(Q[k]-M.c); b = np.cross(n, t)*(1 if (i+seed) % 2 else -1); L = dl*rng.uniform(.75, 1.25); a = np.radians(rng.uniform(42, 68)); cel = Q[k]+(t*np.cos(a)+b*np.sin(a))*L
        P = M.droga([Q[k]+(cel-Q[k])*.12, cel], r, wyg=1.6); P = zlacz([Q[k]], P, 2)
        if minx: P[1:, 0] = np.maximum(P[1:, 0], minx)
        q = min(r, float(RR[id, cz][k])*.85); dod(id, lagodz(P), (q, .35), nr+i, od=id, p=p, krok=1.2)
def oczysc(P, mind=.6): P = np.array(P); return lagodz(krzywa(P[np.r_[True, np.linalg.norm(np.diff(P, axis=0), axis=1) > mind]], 1.))
# ============================ T. SZYJNA WEWNĘTRZNA ============================
# szyja: bocznie i z tyłu od szyjnej zewnętrznej, wyżej przyśrodkowo w przestrzeni przygardłowej; kanał w piramidzie; zatoka jamista (syfon); przyśrodkowo od wyrostka pochyłego przedniego do góry i ku tyłowi
ROZ = (22.5, -101, 1421); T_ = (13.2, -110.4, 1536.6)
dod(SW, [ROZ, (24.4, -99.3, 1427), (25.4, -98, 1433), (24, -97, 1442), (20.9, -97, 1450), (20.1, -97.5, 1458), (21.5, -98.3, 1466), (23.8, -99.2, 1475), (25.6, -98.2, 1484), (26.6, -95.6, 1491.5), (26.7, -93, 1498), (25.8, -91.2, 1503.6), (23.2, -90.9, 1507.4), (19.4, -92.1, 1509), (15.7, -94.2, 1510.4), (13.5, -96.1, 1513.2), (12.9, -98.8, 1517.3), (13.1, -102.8, 1520.4), (14, -107.6, 1522.2), (14.8, -111.6, 1524.5), (13.8, -113, 1527.6), (11.5, -111.4, 1530.4), (10.2, -108.8, 1532.6), (11.2, -108.4, 1535), T_],
    [2.7, 2.6, 2.55, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.4, 2.3, 2.25, 2.2, 2.1, 2.0, 1.85], widok=[75, 6], krok=2.2, w_kosci=True)
SI = lambda p: na(SW, p)
dod('g-szyjno-bebenkowa', [SI((25.8, -91.2, 1503.6)), (29, -89.5, 1505.5), (33, -88.2, 1506.4), (37.4, -87, 1506.2), (40.6, -86, 1505.6)], (.45, .35), w_kosci=True, p=4)
dod('t-szyjna-wewn--g-kanalu-skrzydlowego', [SI((14.2, -95.4, 1511.6)), (13.9, -98.6, 1509.6), (13.7, -102.5, 1507.8), (13.6, -106, 1506.6), (13.8, -109.3, 1505.7)], (.45, .35), w_kosci=True, p=4)
GZ = 'gg-zatoki-jamistej'                                            # do zwoju półksiężycowatego (V), przysadki, ściany zatoki i opony namiotu
dod(GZ, [SI((12.9, -99.5, 1518)), (16.2, -98.6, 1518.6), (19.4, -97, 1518), (22.4, -96.4, 1516.6)], (.5, .35), 1, p=4); dod(GZ, [OS[GZ, 1][3], (19, -95, 1519.6), (21.6, -92.8, 1519)], (.4, .35), 2, od=GZ, p=4)
dod(GZ, [SI((13.4, -104.6, 1521.2)), (10.6, -104.2, 1523.4), (7.6, -104.8, 1525.2), (5.2, -105.8, 1527)], (.45, .35), 3, p=4); dod(GZ, [OS[GZ, 3][3], (7.4, -102.6, 1526.6), (5.4, -101.4, 1528.6)], (.38, .35), 4, od=GZ, p=4)
dod(GZ, [SI((14.2, -108.4, 1522.6)), (17, -109.2, 1523.4), (20, -108.6, 1523), (23.4, -108.8, 1522)], (.45, .35), 5, p=4); dod(GZ, [SI((12.7, -98, 1516.6)), (11.4, -95.4, 1519), (12.2, -92.8, 1522), (14.4, -90, 1524)], (.42, .35), 6, p=4)
# ============================ T. KRĘGOWA I PODSTAWNA ============================
# otwory wyrostków poprzecznych C6–C1 (środki odczytane z siatek kręgów), łuk ku tyłowi nad łukiem C1, otwór wielki, stok
SP = (0, -87.6, 1505.4)
dod(KR, [(27.5, -88, 1349), (25.6, -87.8, 1355), (23, -87, 1364), (21, -85, 1374), (19.8, -82, 1382), (19, -80.4, 1389), (17.4, -80.4, 1398), (16.6, -80, 1407), (15.9, -78.8, 1416), (15.8, -78.2, 1424), (17, -76.6, 1432), (18.4, -75.4, 1440), (19.8, -73.4, 1448), (22, -72.4, 1454.5), (25.2, -72.6, 1461), (27.8, -72.4, 1467), (28.6, -71.2, 1473), (29.6, -68.6, 1477.8), (28.6, -64, 1479.4), (25, -60, 1479.4), (20.8, -58.2, 1480), (16.6, -58.2, 1482.4), (13.6, -60.4, 1486.4), (12.6, -64, 1491), (12.9, -68.6, 1495), (12.4, -74, 1498), (10, -79, 1500), (6.4, -83.2, 1502), (2.6, -86.2, 1504), SP],
    [2.05, 2., 1.95, 1.9, 1.85, 1.8, 1.75], widok=[70, 0], w_kosci=True, krok=2.2)
BP = np.array(baza_os('FJ1844')); BP[:, 0] = 0; BP[:, 1] += 1.
dod(PO, [SP]+[tuple(p) for p in BP[4:-2:4]]+[(0, -97, 1531.6)], [1.75, 1.7, 1.65, 1.6], strona='S', widok=[0, -25], krok=1.6)
B_ = lambda z: OS[PO, 0][np.argmin(np.abs(OS[PO, 0][:, 2]-z))]
# ============================ KOŁO TĘTNICZE ============================
P1 = [tuple(p) for p in baza_os('FJ1723M', (0, -96, 1530))[3:-1:2]]; P2 = [tuple(p) for p in baza_os('FJ1714M', (6, -98, 1533))[2::3]]
MED = Mapa(POLKULA, (48, -55, 1560), (-1, 0, 0), dal=120, amax=100, st=1.1)
def med(pkt, r, minx=None): P = MED.droga(pkt, r); P[:, 0] = np.maximum(P[:, 0], (minx or np.max(np.atleast_1d(r)))+.2); return gladz(P, None, 1.)
# t. tylna mózgu: dokoła konaru mózgu, potem bruzdą ostrogową do bieguna potylicznego
C1 = med([(9, -40, 1538), (5, -26, 1543), (4, -8, 1546), (7, 7, 1546)], .9)
dod(TM, oczysc(np.vstack([[(0, -97, 1531.6)], [(3, -97.6, 1532.8)], [(6.6, -97.7, 1533)], P2, [(10.4, -53, 1539.4)], zlacz([(10.2, -47, 1539)], C1, 3)])), [1.3, 1.25, 1.2, 1.1, 1., .9, .75, .55], widok=[-70, -12], krok=1.7)
dod(PM, [T_]+[tuple(p) for p in baza_os('FJ1654M', (15, -111, 1536))[3::2]]+[tuple(np.maximum(p, [1.35, -999, 0])) for p in baza_os('FJ1699M', (4, -120, 1547))[3:-5:3]], [1.35, 1.3, 1.25, 1.2, 1.1, 1., .9, .8, .65, .5], widok=[-80, 5], krok=1.9)
ka = np.argmin(np.abs(OS[PM, 0][:, 0]-3.2)+np.abs(OS[PM, 0][:, 2]-1539)*.5+np.abs(OS[PM, 0][:, 1]+114)*.5); A = OS[PM, 0][ka]; dod('t-laczaca-przednia', [A, (A[0]*.4, A[1]-.35, A[2]+.1), (-A[0]*.4, A[1]-.35, A[2]+.1), A*[-1, 1, 1]], (1., .95, 1.), strona='S', gladka=True, krok=.8, widok=[0, -30])
LT = baza_os('FJ1713M', (12, -111, 1532)); dod('t-laczaca-tylna', [SI((10.3, -108.8, 1532.4)), (9.7, -106, 1531.8), (8.9, -103, 1531.9), (7.8, -100.4, 1532.4), na(TM, (6.6, -97.7, 1533))], (.75, .7, .75), widok=[0, -70])
AC = baza_os('FJ1658M', (11, -108, 1534)); dod('t-naczyniowkowa', [SI((11, -108.4, 1534.8))]+[tuple(p) for p in AC[3::3]], (.6, .55, .45, .35), widok=[60, -30]); dod('t-naczyniowkowa', [na('t-naczyniowkowa', (30.4, -91, 1538.7))]+[tuple(p) for p in baza_os('FJ1674M', (30, -89, 1539))[3::4]], (.42, .35), 1, od='t-naczyniowkowa', p=4)
dod('t-naczyniowkowa', [na('t-naczyniowkowa', (33.6, -76, 1541.5)), (31, -73.5, 1543), (27.6, -70, 1545.4), (24.4, -65.4, 1549)], (.4, .35), 2, od='t-naczyniowkowa', p=4)
# ============================ T. ŚRODKOWA MÓZGU ============================
LAT = Mapa(POLKULA, (22, -68, 1558), (1, 0, 0), dal=150)
M1 = [tuple(p) for p in baza_os('FJ1692M', (13, -112, 1535))[3:-1:3]]; lat = LAT.droga
G = lat([(56, -76, 1565), (62, -60, 1569), (64, -42, 1573), (56, -26, 1584), (43, -17, 1588)], .9)
dod(SM, oczysc(np.vstack([[T_], M1, [(45.4, -99.8, 1551.6), (46.6, -94.5, 1555), (46.6, -88.6, 1557.6), (49.4, -82.6, 1561.4)], zlacz([(52.6, -79, 1564)], G, 4)])), [1.65, 1.6, 1.55, 1.5, 1.35, 1.25, 1.15, 1.05, .9, .7, .5], widok=[90, 8], krok=1.9)
def kor(cz, start_cz, p0, przez, pkt, r, **k):
    """gałąź korowa: z pnia (start_cz) przy p0, przez głąb bruzdy, dalej po korze"""
    s = na(SM, p0, start_cz); P = zlacz([s]+list(przez), lat(pkt, r[-1] if len(r) < 3 else r[1]), 3); q = min(r[0], rna(SM, s, start_cz)); return dod(SM, oczysc(P), (q,)+tuple(r[1:]), cz, od=SM, krok=1.5, **k)
kor(1, 0, (38.6, -107, 1544.3), [(39.8, -108.4, 1547.8), (42, -110.6, 1552.6), (46, -112.6, 1557.4)], [(52, -116, 1562), (54, -127, 1572), (47, -132, 1584), (33, -137, 1599)], (1.15, .95, .8, .45))   # pień górny → t. przedczołowa
kor(2, 1, (52, -116, 1562), [], [(52, -115, 1565), (47, -113, 1582), (35, -119, 1609)], (.8, .7, .4))                                                                                      # przedczołowa tylna
kor(3, 1, (46, -112.6, 1557.4), [(48.5, -117, 1557)], [(50, -124, 1557), (46, -142, 1556), (37, -156, 1556)], (.8, .7, .4))                                                                   # oczodołowo-czołowa boczna
kor(4, 0, (45.4, -99.8, 1551.6), [(49, -99.8, 1556), (53.5, -99, 1560.5)], [(57, -97, 1565), (60, -85, 1582), (54, -70, 1605)], (.95, .85, .7, .4))                                           # t. bruzdy przedśrodkowej/środkowej
kor(5, 0, (46.6, -88.6, 1557.6), [(52, -87, 1562)], [(60, -83, 1567), (63, -68, 1586), (54, -57, 1603), (40, -47, 1615)], (.95, .85, .7, .4))                                                 # t. bruzdy środkowej
kor(6, 0, (61, -62, 1569), [], [(64, -60, 1574), (62, -50, 1589), (50, -40, 1603), (38, -35, 1607)], (.85, .75, .4))                                                                         # ciemieniowa przednia
kor(7, 0, (64, -42, 1573), [], [(63, -40, 1577), (54, -33, 1597), (42, -26, 1604), (30, -18, 1604)], (.75, .65, .38))                                                                         # ciemieniowa tylna
kor(8, 0, (40.6, -105.8, 1546.1), [(44.4, -105.6, 1547.6), (49, -106.6, 1553)], [(56, -109, 1557), (62, -98, 1545), (66, -76, 1543), (64, -52, 1536), (56, -38, 1526)], (1.1, .95, .8, .6, .4))  # pień dolny → skroniowa środkowa
kor(9, 0, (34.6, -109.4, 1540.8), [(39, -114, 1543), (44, -118, 1546.5)], [(49, -122, 1548), (43, -128, 1538), (33, -127, 1528)], (.75, .6, .38))                                             # t. bieguna skroniowego
kor(10, 8, (57, -107, 1554), [], [(58, -105, 1548), (56, -108, 1536), (51, -100, 1520)], (.7, .6, .38))                                                                                     # skroniowa przednia
kor(11, 0, (57, -74, 1566), [], [(61, -68, 1561), (66, -48, 1549), (60, -30, 1535), (51, -24, 1527)], (.85, .7, .4))                                                                          # skroniowa tylna
kor(12, 0, (63.5, -47, 1572), [], [(64, -40, 1565), (56, -20, 1558), (46, -6, 1553), (32, 4, 1546), (18, 8, 1536)], (.8, .7, .55, .38))                                                       # skroniowo-potyliczna
for q, (a, n) in enumerate([(0, 2), (1, 3), (2, 2), (3, 3), (4, 3), (5, 3), (6, 3), (7, 3), (8, 4), (10, 2), (11, 3), (12, 4)]): galazki(SM, a, LAT, 20+q*4, n, 13, .42, .62 if a == 0 else .38, q+1)
for q, (x, P) in enumerate([(17.5, [(17, -111, 1541), (18, -107, 1549), (22, -101, 1559), (21, -93, 1568)]), (20.5, [(20.4, -111, 1541), (22.4, -106.6, 1549), (27, -100, 1560), (26, -91, 1570)]), (23.4, [(23.6, -110.6, 1541.4), (26, -105, 1549), (30.6, -97, 1559), (30, -87, 1568)]), (26, [(26.6, -109.6, 1542), (29, -103, 1549.4), (32.6, -94, 1557), (32.4, -84, 1564)])]):
    dod(SM, [na(SM, (x, -113, 1536.6))]+P, (.45, .35), 70+q, od=SM, p=4)                                                                                                  # gałązki do jąder przez istotę dziurkowaną przednią
# ============================ T. PRZEDNIA MÓZGU – gałęzie ============================
def pmg(cz, start_cz, p0, przez, pkt, r, mapa=MED, **k):
    s = na(PM, p0, start_cz); P = med(pkt, r[0]) if mapa is MED else mapa.droga(pkt, r[0]); P = zlacz([s]+list(przez), P, 3); return dod(PM, oczysc(P), (min(r[0], rna(PM, s, start_cz)),)+tuple(r[1:]), cz, od=PM, krok=1.5, **k)
CM = [tuple(p) for p in baza_os('FJ1676M', (4, -119, 1547))[4:-1:3]]
dod(PM, [na(PM, (2.6, -122.5, 1550.5))]+[tuple(np.maximum(p, [1.2, -999, 0])) for p in CM]+[tuple(p) for p in med([(3, -133, 1591), (3, -118, 1597), (3, -100, 1604), (6, -84, 1622)], .7)[2::3]], (1.05, 1., .9, .8, .6, .4), 1, od=PM, krok=1.7)   # t. spoidłowo-brzeżna (nad zakrętem obręczy)
pmg(2, 1, (2, -143, 1567), [], [(2, -146, 1572), (3, -152, 1590), (9, -150, 1604)], (.7, .6, .38)); pmg(3, 1, (3, -135, 1590), [], [(3, -132, 1596), (3, -128, 1612), (12, -117, 1624)], (.65, .55, .38))
pmg(4, 1, (3, -112, 1599), [], [(3, -108, 1604), (4, -104, 1617), (14, -97, 1627)], (.6, .5, .38)); pmg(5, 0, (3, -119, 1546.5), [(2.4, -124, 1545.4)], [(3, -132, 1545), (4, -148, 1546), (6, -160, 1552)], (.7, .6, .38))
pmg(6, 0, (2.6, -127, 1559), [], [(3, -140, 1557), (3, -154, 1566), (7, -164, 1580)], (.65, .55, .38)); pmg(7, 0, (2, -76, 1580), [], [(3, -72, 1586), (3, -56, 1592), (3, -40, 1598), (6, -28, 1606)], (.65, .55, .38))
for q, (a, n) in enumerate([(1, 3), (2, 2), (3, 2), (4, 1), (5, 3), (6, 2), (7, 3)]): galazki(PM, a, MED, 20+q*3, n, 11, .4, .45, q+3, minx=.6)
# ============================ T. TYLNA MÓZGU – gałęzie ============================
DOL = Mapa(POLKULA, (30, -50, 1580), (0, 0, -1), gora=(0, 1, 0), dal=110)
def tmg(cz, p0, przez, mapa, pkt, r, start_cz=0, **k):
    s = na(TM, p0, start_cz); P = med(pkt, r[0]) if mapa is MED else mapa.droga(pkt, r[0]); P = zlacz([s]+list(przez), P, 3); return dod(TM, oczysc(P), (min(r[0], rna(TM, s, start_cz)),)+tuple(r[1:]), cz, od=TM, krok=1.5, **k)
tmg(1, (16.5, -84, 1531), [(18, -84, 1528.6)], DOL, [(22, -86, 1524), (28, -98, 1521), (38, -104, 1519)], (.75, .6, .38)); tmg(2, (13.6, -71, 1534), [(17, -68, 1531)], DOL, [(22, -66, 1526), (32, -62, 1523), (43, -52, 1521), (52, -44, 1522)], (.8, .7, .55, .38))
tmg(3, (10.4, -53, 1539.4), [(12.4, -48, 1536)], DOL, [(16, -44, 1530), (24, -30, 1523), (36, -24, 1523), (46, -16, 1533)], (.85, .75, .6, .38)); tmg(4, (5, -28, 1543), [], MED, [(4, -24, 1551), (4, -14, 1566), (8, -4, 1582)], (.7, .6, .38))
tmg(5, (4, -12, 1546), [], MED, [(4, -8, 1540), (6, 2, 1534)], (.55, .5, .38))
dod(TM, [na(TM, (12.4, -67.6, 1535.6)), (9.4, -62.6, 1539.4)]+[tuple(p) for p in baza_os('FJ1727M', (6.6, -59, 1544))[1::5]], (.5, .42, .35), 6, od=TM, p=4)       # naczyniówkowa tylna przyśrodkowa → komora III
dod(TM, [na(TM, (12, -95, 1531))]+[tuple(p) for p in baza_os('FJ1721M', (13, -94, 1530))[2::3]], (.42, .35), 7, od=TM, p=4)
for i, (x, y) in enumerate([(1.6, -90), (3.4, -88), (4.6, -91)]): dod(TM, [na(TM, (2.2+i*1.6, -97.5, 1532.8)), (2+i*1.1, -95, 1535.5), (x, y, 1541), (x+1.2, y+5, 1549)], (.4, .35), 8+i, od=TM, p=4)      # przez istotę dziurkowaną tylną
for q, (a, n, M) in enumerate([(1, 2, DOL), (2, 3, DOL), (3, 4, DOL), (4, 3, MED), (0, 2, MED)]): galazki(TM, a, M, 20+q*4, n, 11, .4, .85 if a == 0 else .4, q+2, minx=.6)
exec(open(os.path.dirname(os.path.abspath(__file__))+'/mozg_mozdzek.py').read())
exec(open(os.path.dirname(os.path.abspath(__file__))+'/mozg_oczodol.py').read())
exec(open(os.path.dirname(os.path.abspath(__file__))+'/mozg_rdzen.py').read())
R.zapisz()
