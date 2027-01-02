"""Region „glowa”: t. szyjna zewnętrzna ze wszystkimi gałęziami (71 id), wg Bochenka t. V s. 280–300. Uruchomienie: python3 tetnice_src/glowa.py
Punkty kontrolne odczytane z przekrojów siatek (tetnice_src/_glowa_przekroj.py) i map otworów (_glowa_otw*.py). x+ = lewa, y− = przód, z = góra."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib')
from tetnice import *
R = Region('glowa'); C = np.array([0, -72, 1545.])                                      # środek czaszki: rzuty promieniste na sklepienie
CZASZKA = ['Left temporal bone', 'Left parietal bone', 'Frontal bone', 'Occipital bone', 'Sphenoid bone', 'Left zygomatic bone']
class PowS(Pow):
    """powierzchnia symetryzowana: lewe kości + odbite prawe (prawa połowa czaszki jest ok. 1 mm szersza, a prawe tętnice powstają z lustra)"""
    def __init__(s, x):
        import trimesh
        x = [x] if isinstance(x, str) else x; v, t = siatka(*x); w, u = siatka(*[a.replace('Left', 'Right') for a in x]); w = w*[-1, 1, 1]
        s.m = trimesh.Trimesh(np.vstack([v, w]), np.vstack([t, u[:, ::-1]+len(v)]), process=False)
from mozg_narz import cialo                                                               # siatki wyświetlane (cache z _mozg_cialo.mjs)
class PowM(Pow):
    """mięsień / narząd z paczki ciała: lewy + odbity prawy, żeby naczynie leżało dobrze po obu stronach"""
    def __init__(s, id, para=True):
        import trimesh
        v, t = cialo(id+(':L' if para else ''), paczka='miesnie-glowa')
        if para: w, u = cialo(id+':P', paczka='miesnie-glowa'); v, t = np.vstack([v, w*[-1, 1, 1]]), np.vstack([t, u[:, ::-1]+len(v)])
        s.m = trimesh.Trimesh(v, t, process=False)
SKRON, ZWACZ, SKRZP, SKOSD = PowM('skroniowy'), PowM('zwacz'), PowM('skrzydlowy-przysrodkowy'), PowM('skosny-dolny-glowy'); TARCZ = PowM('tarczyca', False)
KC = PowS(CZASZKA); SK = PowS('Skin'); SK1 = Pow('Skin'); ZU1 = Pow('Mandible'); ZU = PowS('Mandible')
KOSCI = PowS(CZASZKA+['Mandible', 'Left maxilla', 'Left nasal bone', 'Left palatine bone', 'Hyoid bone', 'Thyroid cartilage', 'Cricoid cartilage']); UCHO = PowS('External ear')
OS = {}                                                                                  # (id, cz) -> oś, do dokładnego zaczepiania dzieci
# ---------- pomocnicze ----------
def dod(id, P, r, cz=0, **k):
    P = R.dodaj(id, P, r, cz=cz, **k); OS[id, cz] = np.round(np.array(R.n[-1]['os']).reshape(-1, 3), 2); return OS[id, cz]
def na(id, p, cz=0):
    """wierzchołek osi naczynia id najbliższy punktowi p (dokładny początek gałęzi)"""
    Q = OS[id, cz]; return Q[np.argmin(np.linalg.norm(Q-np.array(p, float), axis=1))]
def fala(P, amp, okres, faza=0., plask=None, krok=1.):
    """łagodna krętość: przesunięcie w bok od osi (w płaszczyźnie prostopadłej do kierunku plask, jeśli podany); gaśnie na końcach"""
    P = rowno(krzywa(P, krok), krok); d = np.arange(len(P))*krok; T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]
    n = np.cross(T, np.array(plask if plask is not None else (0.3, 0.2, 1.), float)); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-6)[:, None]
    g = np.clip(np.minimum(d, d[-1]-d)/(okres*.6), 0, 1); return P+n*(amp*g*(np.sin(2*np.pi*d/okres+faza)+.35*np.sin(2*np.pi*d/okres*1.63+faza*2)))[:, None]
def kula(az, el, R_=80.): a, e = np.radians([az, el]); return C+R_*np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)])
def rzut(P, r, kosc=False, od=C, odst=.25):
    """punkty -> tuż pod skórą na powięzi/czepcu (domyślnie) albo na samej kości (kosc=True), wzdłuż promienia od środka"""
    W = []
    for p, q in zip(P, _r(r, len(P))):
        d = p-od; d /= np.linalg.norm(d); k = KC.promien(od, d); s = SK.promien(od, d); k = np.linalg.norm(k-od, axis=1).max() if len(k) else 0; s = np.linalg.norm(s-od, axis=1); s = s[s > k-3]
        t = k+q+odst if kosc or not len(s) else max(k+q+odst+.3, s.min()-q-.5)
        if not kosc and len(SKRON.promien(od, d)):                                       # okolica skroniowa: jak najpłycej, na powięzi (ok. 0,5 mm pod powierzchnią skóry węższej strony)
            z = [np.linalg.norm(SK1.promien(od, d*[g, 1, 1])-od, axis=1).max() for g in (1, -1)]; t = max(k+q+odst+.55, min(z)-q-.45)
        W.append(od+d*t)
    return np.array(W)
def sklep(pkt, r, amp=0, okres=14, faza=0, start=None, kosc=False, wygl=2.):
    """naczynie na sklepieniu przez punkty (azymut, wysokość) – falowanie w płaszczyźnie skóry"""
    P = [kula(*p) for p in pkt]; P = krzywa(P, 1.5); P = fala(P, amp, okres, faza, plask=None) if False else P
    P = rowno(P, 1.5)
    if amp:
        d = np.arange(len(P))*1.5; T = np.gradient(P, axis=0); N = P-C; n = np.cross(T, N); n /= np.linalg.norm(n, axis=1)[:, None]; g = np.clip(np.minimum(d, d[-1]-d+3)/(okres*.6), 0, 1)
        P = P+n*(amp*g*(np.sin(2*np.pi*d/okres+faza)+.4*np.sin(2*np.pi*d/okres*1.63+faza*2)))[:, None]
    P = gladz(rzut(P, r, kosc), None, wygl)
    if start is not None: P = zlacz(start, P)
    return P
def zlacz(start, P, na_dl=5.):
    """początek dokładnie w start, przejście wygaszane"""
    P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; v = np.array(start)-P[0]; z = max(na_dl, np.linalg.norm(v)*3.5); return P+v*(np.clip(1-d/z, 0, 1)**2)[:, None]
def wewn(P, r, od=C, ods=.15):
    """powierzchnia wewnętrzna czaszki (między kością a oponą)"""
    W = []
    for p, q in zip(P, _r(r, len(P))):
        d = p-od; d /= np.linalg.norm(d); k = KC.promien(od, d); L = np.linalg.norm(k-od, axis=1); L = L[L > 25]; W.append(od+d*(L.min()-q-ods) if len(L) else p)
    return np.array(W)
def odsun(P, S, o): return po_powierzchni(rowno(krzywa(P, 1.2), 1.2), S, o, 4)
def dodk(id, P, r, S=None, o=None, cz=0, **k):
    """jak dod, ale z odsunięciem osi od siatki S na o mm"""
    if S is not None: P = odsun(P, S, o if o is not None else float(np.max(np.atleast_1d(r)))+.2)
    return dod(id, P, r, cz, gladka=S is None, **k)
def wsun(P, S, o, od_k=0):
    """kanał kostny: punkty od od_k leżące płycej niż o mm pod powierzchnią kości S wsuwa do środka"""
    P = rowno(krzywa(P, 1.2), 1.2); n0 = int(od_k*len(P))
    for _ in range(4):
        p, d, n = S.najblizej(P); q = np.einsum('ij,ij->i', P-p, n); s = d*np.sign(q+1e-9); m = s > -o; m[:n0] = False; m[0] = False
        if not m.any(): break
        P[m] = p[m]-n[m]*o; P[1:] = gladz(P, None, 1.)[1:]
    return P
def na_boku(P, S, o):
    """wysuwa oś na boczną (zewnętrzną) powierzchnię S, w odległości o"""
    P = rowno(krzywa(P, 1.2), 1.2)
    for _ in range(3):
        x = np.array([max([q[0] for q in S.promien((110, p[1], p[2]), (-1, 0, 0))[:1]] or [-99]) for p in P]); P[1:, 0] += np.clip(x+o-P[:, 0], 0, 9)[1:]; P[1:] = gladz(P, None, 1.2)[1:]
    return P
def przytul(P, S, o, od_z):
    """powyżej wysokości od_z dosuwa oś do kości S na o mm (między kością a mięśniem)"""
    P = np.array(P, float)
    for _ in range(3):
        p, d, n = S.najblizej(P); w = np.clip((P[:, 2]-od_z)/8, 0, 1); P = P-n*(np.clip(d-o, 0, 9)*w)[:, None]; P[1:] = gladz(P, None, 1.)[1:]
    return P
def na_pow(P, S, o, k=1.):
    """kładzie oś na powierzchni S w odległości o (pierwszy i ostatni punkt bez zmian)"""
    P = rowno(krzywa(P, 1.), 1.); a, b = P[0].copy(), P[-1].copy()
    for _ in range(3): p, d, n = S.najblizej(P); w = np.clip(np.minimum(np.arange(len(P)), np.arange(len(P))[::-1])/3, 0, 1)[:, None]; P = P*(1-w)+(p+n*o)*w; P = gladz(P, None, k); P[0], P[-1] = a, b
    return P
_r = lambda r, n: np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(np.array(r, float)))

# ========== PIEŃ ==========
ROZ = (22.5, -101, 1421)
dod('t-szyjna-zewnetrzna', po_powierzchni(rowno(krzywa([ROZ, (22.3, -105, 1428), (21.2, -106.2, 1435), (19.2, -107, 1442), (18, -108.6, 1447.5), (19.6, -110.2, 1453), (24, -109, 1458.2), (30, -104.4, 1463), (35, -99.2, 1467.5), (39.3, -94.6, 1474), (42.8, -91.8, 1479), (45, -90.6, 1483)], 1.5), 1.5), SKRZP, 2.3),
    [2.8, 2.7, 2.6, 2.5, 2.4, 2.25, 2.1, 2.0], gladka=False, widok=[62, -4])
E_ = 't-szyjna-zewnetrzna'
# ========== T. TARCZOWA GÓRNA ==========
TG = 't-tarczowa-gorna'
dod(TG, [na(E_, (22.4, -101.9, 1423)), (23, -106.4, 1424.8), (22.8, -109.8, 1427.6), (21.8, -112, 1428.6), (20.4, -113.1, 1426.8), (19.4, -112.8, 1423), (18.6, -111.4, 1417), (17.9, -110, 1411.4), (16.4, -108.4, 1407.4)], [1.3, 1.25, 1.2, 1.1, 1.], krok=1.2, widok=[48, 0]); TGE = OS[TG, 0][-1]       # do górnego bieguna płata
GT = 't-tarczowa-gorna--gg-gruczolowe'                                                   # na torebce tarczycy, przed t. szyjną wspólną: przednia (brzeg przedni → cieśń), tylna (brzeg tylny → t. tarczowa dolna), boczna (powierzchnia boczna)
dod(GT, na_pow([TGE, (17, -111.4, 1402.6), (16, -114, 1396.6), (13.2, -115.8, 1389.4), (9.6, -117, 1382), (5.6, -118.2, 1376), (1.4, -118.4, 1373.4)], TARCZ, .75), (.85, .75, .42), cz=1, gladka=False, widok=[35, 0], p=3)
dod(GT, na_pow([TGE, (14, -105, 1404.8), (12, -101, 1399.6), (11.6, -98.4, 1393), (13, -97.4, 1387), (14.2, -98.4, 1382.5)], TARCZ, .7), (.75, .65, .45), cz=2, gladka=False, widok=[140, 0], p=3)
dod(GT, na_pow([TGE, (18.6, -110.9, 1402), (19.8, -112.4, 1395), (21, -113, 1387), (20.6, -113.6, 1379.6), (18.4, -114, 1373.6)], TARCZ, .7), (.75, .65, .38), cz=3, gladka=False, widok=[70, 0], p=3)
for c, (a, P) in enumerate([(1, [(13.2, -115.8, 1389.4), (15.4, -116, 1384), (15.6, -115.6, 1378)]), (1, [(9.6, -117, 1382), (10.6, -117, 1375), (10, -116, 1368.6)])], 4): dod(GT, na_pow([na(GT, P[0], a)]+P[1:], TARCZ, .5), (.45, .35), cz=c, od=GT, gladka=False, p=4)
dodk('g-podgnykowa', [na(TG, (21, -111, 1430)), (18.4, -114.2, 1427.2), (14.6, -118.6, 1423.6), (9.6, -124.6, 1421), (4.5, -128.2, 1420.4), (.2, -129, 1420.4)], (.45, .35), KOSCI, .7)
dod('t-krtaniowa-gorna', [na(TG, (20, -112.2, 1427.5)), (17.6, -111.6, 1425.8), (15.2, -109.8, 1424.6), (12.4, -108.2, 1422.6), (10.2, -107.4, 1418), (8.9, -106.4, 1412.5), (8.3, -104.4, 1407.5)], [.75, .7, .6, .4])
dod('t-krtaniowa-gorna', [na('t-krtaniowa-gorna', (12.4, -108.2, 1422.6)), (10.4, -109.6, 1425.4), (8.8, -110.8, 1429), (7.6, -110.4, 1433)], (.5, .35), cz=1, od='t-krtaniowa-gorna')
dod('g-mostkowo-obojczykowo-sutkowa', [na(TG, (18.6, -111, 1418)), (21.4, -110.8, 1412.5), (25, -110.4, 1405), (28, -109.8, 1396), (30, -109.6, 1386), (31.4, -111, 1375)], (.6, .38))
dodk('g-pierscienno-tarczowa', [na(TG, (18.1, -110.4, 1413)), (15.8, -111.8, 1408.4), (13, -112.8, 1402.6), (9.8, -112.4, 1397.4), (5.4, -113.2, 1394.4), (.2, -114.4, 1393.4)], (.5, .35), KOSCI, .8)
# ========== T. JĘZYKOWA ==========
J = 't-jezykowa'
dod(J, [na(E_, (20.2, -106.5, 1438.8)), (19.6, -110.6, 1441.4), (17.2, -114, 1441.8), (14, -117.6, 1440.2), (10.4, -122, 1440.4), (7.4, -128.6, 1442), (6.8, -137, 1442.4), (6.9, -145, 1443), (7.2, -151, 1444.8)], [1.35, 1.25, 1.15, 1.05], widok=[70, -8])
dodk('g-nadgnykowa', [na(J, (14, -117.6, 1440.2)), (13, -120.6, 1438.2), (10.4, -125, 1435.6), (5.6, -128.6, 1433.8), (.2, -130.4, 1433)], (.45, .35), KOSCI, .7)
for c, P in enumerate([[na(J, (8.4, -126, 1441.4)), (7.2, -124.4, 1447), (6.8, -121.4, 1453), (6.4, -117.6, 1457.6), (5.4, -113.6, 1459.5)], [na(J, (7, -132, 1442.2)), (6.3, -131, 1448), (6, -128.6, 1455), (5.6, -125.4, 1461), (4.6, -121.6, 1463.6)], [na(J, (10.4, -122, 1440.4)), (11.4, -119, 1446), (14, -115.8, 1451.6), (17.6, -113.6, 1456.4)]], 1): dod('gg-grzbietowe-jezyka', fala(P, .35, 8, c), (.6, .35), cz=c)
dod('t-gleboka-jezyka', fala([na(J, (7.2, -151, 1444.8)), (7.4, -153.4, 1448.4), (7, -156.4, 1452), (6.4, -160.4, 1454.8), (5.6, -164.4, 1456.4), (4.4, -167.8, 1457.2)], 0.55, 7.2, .4, plask=(1, 0, 0), krok=.8), (1., .5), gladka=False)
dod('t-podjezykowa', [na(J, (7.2, -151, 1444.8)), (8.1, -154.4, 1444), (8.7, -157.8, 1444.4), (7.6, -161, 1446), (5, -162.6, 1448.4), (2, -162.8, 1450)], (.75, .4))
dod('t-podjezykowa', [na('t-podjezykowa', (8.7, -157.8, 1444.4)), (10.6, -158.4, 1446.8), (12.2, -157.2, 1449.4)], (.45, .35), cz=1, od='t-podjezykowa')
# ========== T. TWARZOWA ==========
F = 't-twarzowa'
F1 = [na(E_, (18.2, -108.2, 1447)), (17.4, -112, 1448.6), (17.4, -115.4, 1452.6), (18.9, -117.8, 1457.2), (21.4, -119.5, 1460.6), (24.4, -120.9, 1461.6), (26.8, -122.4, 1459), (27.9, -123.6, 1454.8), (28.4, -126, 1449.4), (28.4, -129.4, 1441.6), (28.6, -132.4, 1435.6), (31.6, -135, 1432), (35.4, -136.6, 1433.8), (37.4, -138, 1438.4), (38, -140.6, 1443.4)]
F2 = [(38.2, -140.8, 1444), (38, -145.4, 1448.8), (36.6, -150.6, 1452.4), (34.6, -156.6, 1454.8), (32.4, -162.6, 1457), (30.8, -167.4, 1461.4), (28.6, -171.4, 1467), (25.4, -174.2, 1471.4), (22, -176.6, 1475.6), (19.2, -178.2, 1481)]
F2 = fala(F2, .8, 13, .6, plask=(.6, -.8, 0)); FP = np.vstack([rowno(krzywa(F1, 1.2), 1.2), F2[1:]])
FP = po_powierzchni(FP, ZU, 1.7, 4); FP[0] = F1[0]
for _ in range(3): p_, d_, n_ = ZU.najblizej(FP); w_ = np.clip(1-np.abs(FP[:, 2]-1451)/9, 0, 1)*(np.arange(len(FP)) < len(FP)*.42); FP = FP+n_*(np.clip(2.9-d_, 0, 2)*np.minimum(1, w_*2))[:, None]                        # miejsce na g. żuchwowo-gnykową przy kości
dod(F, gladz(FP, None, 1.7), [1.7, 1.65, 1.6, 1.5, 1.35, 1.2, 1.1], krok=1.6, gladka=False, widok=[42, -4])
dod('t-katowa', fala([OS[F, 0][-1], (17.6, -178.6, 1486), (16.4, -178, 1492), (15.4, -176.2, 1498.5), (14.2, -174, 1505), (13.6, -171.6, 1510.6), (14.2, -169.6, 1514.6), (15.6, -168.2, 1517.6)], .4, 9, 0, plask=(.5, -.8, 0)), (1.1, .6))
for c, P in enumerate([[na('t-katowa', (17.6, -178.6, 1486)), (15.8, -182.4, 1488.6), (12.4, -187, 1491.4), (10.2, -192.6, 1489.6), (8.2, -195.6, 1486.4)]], 1): dod('t-katowa', P, (.5, .35), cz=c, od='t-katowa')
dod('t-podniebienna-wstepujaca', odsun([na(F, (17.6, -113.4, 1452.6)), (19.4, -115, 1456), (22.4, -113.8, 1460.6), (24.8, -110.8, 1466), (24.2, -108.6, 1472.4), (23, -107.4, 1479), (21.6, -106.6, 1485), (19.6, -107, 1490), (15.4, -109, 1490.6), (12, -110.4, 1485.6), (9.6, -110.6, 1479)], SKRZP, .9), (.65, .38), gladka=False)
dod('g-migdalkowa', [na(F, (18.6, -116.4, 1456.4)), (22.4, -116.6, 1458.6), (26.4, -115.2, 1461), (27.4, -114.8, 1464.6), (25, -115, 1467.4), (22.4, -115.2, 1467.6)], (.55, .35))
dod('g-migdalkowa', [na('g-migdalkowa', (27.2, -114.2, 1463)), (25, -115.8, 1461), (22.6, -117.4, 1458.6)], (.4, .35), cz=1, od='g-migdalkowa')
dodk('t-podbrodkowa', [na(F, (28.4, -132, 1436.4)), (25.4, -136.4, 1434), (21, -143.6, 1430.6), (16, -151, 1427.4), (11.4, -158.4, 1424.2), (7.6, -165.4, 1421.4), (5.8, -171.8, 1420.6), (5, -175.6, 1424), (5, -176.4, 1430), (5.4, -177.4, 1436)], [.95, .85, .7, .45], ZU, 1.1, widok=[35, -45])
dodk('t-podbrodkowa', [na('t-podbrodkowa', (7.6, -165.4, 1421.4)), (4, -168, 1420.6), (.8, -170.4, 1420.4)], (.45, .35), ZU, .6, cz=1, od='t-podbrodkowa')
for c, P in enumerate([[na(F, (24, -120.8, 1461)), (24.6, -124.6, 1458.4), (23.8, -128.4, 1454.6), (22.4, -131.4, 1451)], [na(F, (27.4, -125.4, 1448)), (24.2, -125.2, 1446.4), (20.8, -127.4, 1444.4), (18.4, -131, 1443.6)], [na(F, (28.4, -130, 1440.4)), (25, -130.4, 1441.6), (21.4, -132.4, 1443), (18.4, -135.6, 1443.4)]], 1): dodk('gg-gruczolowe', P, (.5, .35), ZU, .6, cz=c)
dod('t-wargowa-dolna', fala([na(F, (32.2, -163.6, 1456)), (28.6, -168.4, 1454.8), (23.6, -172.8, 1453), (18.4, -176.4, 1452), (12, -180.4, 1451.8), (6, -182.8, 1452), (.1, -183.6, 1452)], .4, 9, 1, plask=(.3, -.9, 0)), (.85, .55), widok=[15, 0])
dod('t-wargowa-gorna', fala([na(F, (29.4, -170.6, 1465)), (25.6, -173, 1465.6), (20.6, -176.6, 1465), (14.6, -181, 1464.8), (8, -184.6, 1465.2), (.1, -186.6, 1465.4)], .55, 8, 2, plask=(.3, -.9, 0)), (.95, .6), widok=[15, 0])
dod('t-wargowa-gorna', [na('t-wargowa-gorna', (3, -186.2, 1465.4)), (2.2, -187.4, 1469.6), (1.6, -188.4, 1474.4), (1.3, -190, 1480), (1.3, -192.4, 1486)], (.45, .35), cz=1, od='t-wargowa-gorna')
# ========== T. GARDŁOWA WSTĘPUJĄCA ==========
G = 't-gardlowa-wstepujaca'
dod(G, [na(E_, (20.8, -106.3, 1436.6)), (17.8, -102.9, 1441), (16, -100.6, 1447.4), (14.8, -98.8, 1455), (14.8, -97.4, 1464), (14.8, -96.8, 1474), (14.6, -96.2, 1483), (14.8, -96.2, 1491)], (.8, .5), widok=[130, -8])
for c, P in enumerate([[na(G, (15.4, -99.6, 1451)), (12.6, -97.8, 1447), (10.8, -95.6, 1440), (10, -94, 1431)], [na(G, (16.4, -100.6, 1447.4)), (17.4, -104, 1452.4), (19.6, -108, 1457), (21.8, -112, 1460)], [na(G, (14.8, -97.6, 1462)), (11.4, -98.6, 1467), (8.6, -98.8, 1474), (7.2, -98.4, 1482)], [na(G, (14.8, -96.9, 1472)), (16.4, -99.6, 1478.4), (15.8, -103.6, 1484), (12.6, -107.4, 1486)]], 1): dod('gg-gardlowe', P, (.45, .35), cz=c)
TYL = PowS(['Left temporal bone', 'Occipital bone'])
def dnt(x, y): return (x, y, float(TYL.promien((x, y, 1525), (0, 0, -1))[0][2])+.6)                                # dno tylnego dołu czaszki
dod('t-oponowa-tylna', [na(G, (14.6, -96.2, 1484)), (18, -91.4, 1489), (23.4, -86, 1493), (27.6, -80, 1494.6), (28.6, -74.6, 1496.2), (29, -70, 1495), (29.6, -65.6, 1493.2), dnt(30.6, -60), dnt(32, -55), dnt(33, -49), dnt(32.4, -42), dnt(30, -35), dnt(27, -29)], (.5, .35))
dod('t-bebenkowa-dolna', [na(G, (14.7, -96.2, 1487)), (20, -93.6, 1490.6), (26.4, -90.6, 1493.4), (32.6, -88.4, 1497.4), (38, -86.6, 1502.6), (41.4, -85.6, 1506)], (.4, .35), w_kosci=True)
# ========== T. POTYLICZNA ==========
O = 't-potyliczna'
P1 = [na(E_, (18.4, -107.8, 1445)), (20.4, -103.8, 1447), (24, -98, 1449.4), (28.6, -91.6, 1454.6), (33.4, -86, 1461.4), (38, -80.6, 1469), (42, -74.4, 1477.4), (44.8, -67, 1483), (45.8, -58, 1484.6), (47.4, -48.6, 1485.6), (47.8, -39.6, 1488.4), (45.6, -30.4, 1493.4)]
P2 = sklep([(139, -36), (145, -29), (150, -20), (154, -11)], (1.15, 1.), .8, 14, 0)
OP = np.vstack([rowno(krzywa(P1, 1.5), 1.5), P2]); dod(O, gladz(rowno(krzywa(np.vstack([P1, P2[2::5], P2[-1:]]), 1.3), 1.3), None, 1.2), [1.4, 1.3, 1.25, 1.1, 1.], gladka=False, widok=[135, -4])
for c, P in enumerate([[na(O, (24, -98, 1449.4)), (28, -96.6, 1446), (32.6, -95, 1440), (36, -94.6, 1431), (37.2, -95.4, 1420)], [na(O, (33.4, -86, 1461.4)), (38, -82.6, 1459), (42.4, -80, 1452.6), (44.6, -78.6, 1443.6), (44.8, -80, 1434)], [na(O, (38, -80.6, 1469)), (43, -77, 1467), (48, -73.6, 1462.6), (50.4, -72, 1455.6)]], 1): dod('t-potyliczna--g-mostkowo-obojczykowo-sutkowa', P, (.6, .38), cz=c)
dod('g-sutkowa', [na(O, (46.6, -53, 1485)), (47.4, -48.6, 1489.4), (46.6, -45.6, 1494.4), (44.6, -44, 1499.6), (43.6, -41.4, 1504.6), (44.4, -35.4, 1509.6)], (.5, .35), w_kosci=True)
dodk('t-potyliczna--g-uszna', fala([na(O, (47.6, -45, 1486.4)), (54, -42.6, 1487.6), (60, -46.4, 1490.6), (63.8, -53.6, 1495.4), (65.6, -61.6, 1501.4), (68, -67.6, 1507.6), (72, -68, 1513)], .7, 13, 0, plask=(.8, .5, 0)), (.55, .35), KC, .8)
Z = 'g-zstepujaca'
dod(Z, [na(O, (47.4, -47, 1485.8)), (44.6, -46.6, 1480.6), (39.6, -49.4, 1474), (33.8, -50.8, 1464), (29.8, -51.2, 1453.6), (27.4, -52.6, 1442), (26.6, -53, 1430), (27.6, -51.8, 1422.4), (28.9, -51.2, 1417.4)], (.95, .5), widok=[165, 0])                    # koniec łagodnie w g. powierzchownej t. poprzecznej szyi (sieć karkowa)
dodk(Z, [na(Z, (33.8, -50.8, 1464)), (28.6, -53, 1457), (23.4, -56, 1448.6), (20.4, -59, 1439), (20.4, -61.6, 1427)], (.6, .38), SKOSD, .8, cz=1, od=Z)
OE = OS[O, 0][-1]; GP = 'gg-potyliczne'
dod(GP, sklep([(154, -11), (159, -2), (163, 9), (163, 21), (167, 34), (166, 47), (161, 58)], (.9, .45), 1.6, 13, 0, OE), (.9, .45), cz=1, gladka=False, widok=[165, 12])
dod(GP, sklep([(154, -11), (150, -1), (145, 10), (140, 21), (138, 33), (133, 44)], (.85, .4), 1.5, 12, 1, OE), (.85, .4), cz=2, gladka=False)
q = na(GP, kula(163, 12, 92), 1); dod(GP, sklep([(163, 12), (170, 20), (174, 31), (175, 42)], (.55, .35), 1.1, 10, 2, q), (.55, .35), cz=3, od=GP, gladka=False)
q = na(GP, kula(145, 10, 88), 2); dod(GP, sklep([(145, 10), (137, 12), (129, 17), (123, 25)], (.5, .35), 1.1, 10, 0, q), (.5, .35), cz=4, od=GP, gladka=False)
q = na(O, kula(145, -29, 82)); dod(GP, sklep([(145, -29), (137, -22), (131.5, -14), (129, -6), (130, 2)], (.6, .35), 1.1, 11, 1, q), (.6, .35), cz=5, od=O, gladka=False)
# ========== T. USZNA TYLNA ==========
U = 't-uszna-tylna'
U1 = [na(E_, (37, -97, 1470)), (38.4, -92.6, 1472.6), (41.2, -89, 1476.4), (45, -86.4, 1480.8), (50, -83.8, 1486.8), (55, -81.4, 1492), (59.6, -78, 1496.6), (62.4, -74.6, 1501), (64.2, -71.4, 1506)]
dodk(U, U1, [1., .9, .8], KC, 1.0, widok=[105, -5]); UE = OS[U, 0][-1]
S_ = 't-rylcowo-sutkowa'
dod(S_, [na(U, (46.6, -86.8, 1482)), (47.4, -83.6, 1487.4), (46.8, -80.4, 1493), (46, -79.2, 1499), (44.8, -79.6, 1504.6), (42.4, -81.6, 1508.8), (38.6, -85, 1510.8)], (.5, .35), w_kosci=True)
dod('g-strzemiaczkowa', [na(S_, (44.9, -79.6, 1504.2)), (43, -79.2, 1506.2), (41.2, -79.6, 1507.8)], .35, w_kosci=True)
dod('t-bebenkowa-tylna', [na(S_, (46, -79.2, 1499)), (47, -81.8, 1502.4), (45.6, -84.4, 1505.8), (42.8, -85.6, 1507.4)], .35, w_kosci=True)
UU = 't-uszna-tylna--g-uszna'
dodk(UU, [UE, (66.4, -69, 1510.6), (70, -67.6, 1515.6), (74, -66, 1521), (77.4, -66, 1526.4), (78, -69.6, 1531)], (.6, .35), UCHO, .5, cz=1)
dodk(UU, [na(U, (62.4, -74.6, 1501)), (65.6, -71.8, 1500.6), (70, -70, 1498), (73.4, -71.6, 1493.6)], (.5, .35), UCHO, .5, cz=2)
dodk(UU, [na(UU, (70, -67.6, 1515.6), 1), (72, -68.6, 1520.6), (70.6, -70.6, 1526), (69.4, -73.6, 1531)], (.42, .35), UCHO, .5, cz=3, od=UU)
UP = 'g-potyliczna'
dod(UP, sklep([(92, -30), (98, -22), (105, -13), (111, -3), (115, 8), (117, 20), (122, 31)], (.75, .38), 1., 13, 0, UE), (.75, .38), gladka=False, widok=[110, 5])
q = na(UP, kula(105, -13, 76)); dod(UP, sklep([(105, -13), (102, -3), (100, 7), (102, 17)], (.5, .35), .9, 11, 1, q), (.5, .35), cz=1, od=UP, gladka=False)
q = na(UP, kula(111, -3, 78)); dod(UP, sklep([(111, -3), (118, 0), (125, 5), (131, 12)], (.5, .35), .9, 11, 2, q), (.5, .35), cz=2, od=UP, gladka=False)
# ========== T. SKRONIOWA POWIERZCHOWNA ==========
T_ = 't-skroniowa-powierzchowna'; EE = OS[E_, 0][-1]
T1 = [EE, (48.6, -89.6, 1488), (53.4, -90.4, 1493), (57.6, -94, 1498), (61, -98, 1503.4), (63.4, -100, 1509)]
T2 = sklep([(66.8, -26), (68, -20), (69.6, -14), (70, -9)], 1.35, .3, 10, 0); T2 = T2[2:]
dod(T_, gladz(rowno(krzywa(np.vstack([T1, T2[1::4], T2[-1:]]), 1.2), 1.2), None, 1.), [1.7, 1.6, 1.5, 1.35], gladka=False, widok=[80, 2]); TE = OS[T_, 0][-1]
for c, P in enumerate([[na(T_, (47.4, -89.9, 1486.4)), (51.4, -91.4, 1483.4), (54.4, -95.4, 1480), (56, -101, 1477.4)], [na(E_, (43.4, -91.4, 1480)), (47.6, -92, 1476), (50.6, -94.6, 1470.6), (52, -98.4, 1465)], [na(T_, (57, -93.4, 1497.3)), (58, -97.6, 1494.4), (60, -101.4, 1490), (59.6, -107, 1487.2), (61, -111.4, 1483.6)]], 1): dod('gg-przyusznicze', P, (.5, .35), cz=c, **({'od': E_} if c == 2 else {}))
dod('t-poprzeczna-twarzy', na_boku(odsun(fala([na(T_, (53.4, -90.4, 1493)), (55.8, -95.6, 1492), (57, -105, 1491), (57, -116, 1490), (56.4, -127, 1488.4), (55, -137, 1485.6), (51.6, -147, 1481.6), (46.4, -156, 1477.6)], .7, 14, 0, plask=(1, 0, 0)), KOSCI, 1.1), ZWACZ, .95), (.9, .45), gladka=False, widok=[72, 0])      # na m. żwaczu
AP = 'gg-uszne-przednie'
for c, P in enumerate([[na(T_, (59.8, -96.6, 1501.4)), (63.2, -95.6, 1501.4), (66.6, -93, 1500.6), (69.4, -90.6, 1498.6)], [na(T_, (62.6, -99.4, 1507)), (65.6, -97.2, 1508.8), (68.4, -93.4, 1510.4)], [na(T_, (64.2, -100, 1511.6)), (66.8, -97.4, 1514), (70.2, -93.2, 1516.6), (73.2, -89.2, 1517.6)], [na(T_, (65.6, -99, 1518)), (68.6, -95.8, 1521), (72, -91, 1524.6), (75.4, -86, 1526.6)]], 1): dodk(AP, P, (.45, .35), UCHO, .45, cz=c)
q = na(T_, kula(67.4, -23, 73)); az = lambda p: (math.degrees(math.atan2(p[0]-C[0], C[1]-p[1])), math.degrees(math.asin((p[2]-C[2])/np.linalg.norm(p-C))))
dod('t-jarzmowo-oczodolowa', sklep([az(q), (62, -19), (55, -16.5), (47.5, -15), (40.5, -14), (35.5, -14)], (.75, .4), .5, 12, 0, q), (.75, .4), gladka=False, widok=[62, 2])
q = na(T_, kula(68.4, -18.5, 72)); dod('t-skroniowa-srodkowa', sklep([az(q), (74, -14), (80, -6), (83.5, 4), (85, 14)], (.7, .4), .4, 11, 1, q, kosc=True), (.7, .4), gladka=False)
q = na(T_, kula(68.4, -18.5, 72)); q2 = na('t-skroniowa-srodkowa', kula(80, -6, 73)); dod('t-skroniowa-srodkowa', sklep([az(q2), (88, 0), (93, 8), (95.5, 17)], (.45, .35), .4, 9, 0, q2, kosc=True), (.45, .35), cz=1, od='t-skroniowa-srodkowa', gladka=False)
FC = T_+'--g-czolowa'; FI = T_+'--g-ciemieniowa'
dod(FC, sklep([az(TE), (66.5, -1), (60, 7), (52, 15), (44.5, 25), (38, 36.5), (34.5, 48), (36, 59)], (1.05, .45), 1.7, 15, 0, TE), (1.05, .45), gladka=False, widok=[55, 12])
q = na(FC, kula(52, 15, 88)); dod(FC, sklep([az(q), (43.5, 14), (34.5, 16.5), (27, 22), (21.5, 30)], (.7, .35), 1.2, 11, 1, q), (.7, .35), cz=1, od=FC, gladka=False)
q = na(FC, kula(44.5, 25, 93)); dod(FC, sklep([az(q), (49.5, 35), (53, 45), (58, 54)], (.6, .35), 1.2, 11, 2, q), (.6, .35), cz=2, od=FC, gladka=False)
q = na(FC, kula(38, 36.5, 96)); dod(FC, sklep([az(q), (29, 41), (20, 47), (12, 55)], (.5, .35), 1., 10, 0, q), (.5, .35), cz=3, od=FC, gladka=False)
dod(FI, sklep([az(TE), (74.5, 0), (79, 10), (82, 21), (89, 32), (98, 43), (106, 55), (118, 66)], (1.1, .45), 1.7, 15, 1, TE), (1.1, .45), gladka=False, widok=[88, 18])
q = na(FI, kula(82, 21, 80)); dod(FI, sklep([az(q), (74.5, 31), (69, 42), (66.5, 53), (60, 63)], (.7, .35), 1.2, 12, 0, q), (.7, .35), cz=1, od=FI, gladka=False)
q = na(FI, kula(89, 32, 84)); dod(FI, sklep([az(q), (99.5, 35.5), (110, 41), (120, 49), (130, 58)], (.65, .35), 1.2, 11, 2, q), (.65, .35), cz=2, od=FI, gladka=False)
q = na(FI, kula(98, 43, 88)); dod(FI, sklep([az(q), (92, 53), (88, 64), (75, 74)], (.55, .35), 1., 10, 0, q), (.55, .35), cz=3, od=FI, gladka=False)
# ========== T. SZCZĘKOWA ==========
M = 't-szczekowa'
dod(M, [EE, (43.4, -91.8, 1483.2), (40.2, -94.2, 1482.4), (38, -98.4, 1482.2), (37.4, -103.4, 1483.4), (38.2, -108.6, 1486.4), (38.6, -113.6, 1489.6), (36.8, -118.6, 1491), (33, -122.4, 1492.8), (29.4, -124.8, 1496.4), (25.6, -126.6, 1499.6), (21, -127, 1499.8), (17.4, -126.2, 1499.6), (15.6, -125.6, 1500.2)], [1.75, 1.7, 1.6, 1.5, 1.35, 1.1], widok=[78, -4]); ME = OS[M, 0][-1]
dod('t-uszna-gleboka', [na(M, (42.6, -92.2, 1483)), (45, -89.4, 1486.6), (48.4, -87.6, 1490.8), (52.4, -87.4, 1495.4), (56.8, -86.8, 1499.6), (56.4, -85.6, 1503.8), (52.6, -85.4, 1505.6), (47.4, -86.2, 1505.4)], (.5, .35))
dod('t-bebenkowa-przednia', [na(M, (39.6, -95, 1482.3)), (37.4, -93.8, 1486.6), (36.4, -94, 1492), (36.6, -93.4, 1497.4), (38.4, -91.4, 1502.2), (41, -88, 1506)], (.45, .35), w_kosci=True)
# --- oponowa środkowa: otwór kolcowy (28.3, -97.7), potem dno i ściana środkowego dołu czaszki, między kością a oponą
MM = 't-oponowa-srodkowa'; BAZA = PowS(['Sphenoid bone', 'Left temporal bone'])
def dno(x, y, r): q = BAZA.promien((x, y, 1535), (0, 0, -1)); return (x, y, float(q[0][2])+r+.2)
MP = [na(M, (37.6, -100, 1482.6)), (34.4, -99.8, 1487), (30.8, -98.6, 1492.6), (28.8, -97.9, 1498.6), (28.3, -97.8, 1504), (28.8, -98.8, 1510.6), dno(32, -102, .9), dno(36.5, -105, .9), dno(41, -107.6, .9)]
MW = wewn(np.array([(48, -109.6, 1514.6), (51.6, -110.4, 1519.6), (54, -111.4, 1525.6)]), .9); MP = np.array(MP+[tuple(p) for p in MW]); dod(MM, MP, [1.05, 1., .95], widok=[70, 12])
MZ = OS[MM, 0][-1]
def opon(id, pk, r, cz=0, od=None, start=None, faza=0, **k):
    P = np.array(pk, float); P = rowno(krzywa(P, 1.5), 1.5); d = np.arange(len(P))*1.5; n = np.cross(np.gradient(P, axis=0), P-C); n /= np.linalg.norm(n, axis=1)[:, None]; P = P+n*(.6*np.clip(np.minimum(d, d[-1]-d)/6, 0, 1)*np.sin(d/2.1+faza))[:, None]
    P = gladz(wewn(P, r), None, 1.6); P = gladz(wewn(P, r, ods=.3), None, .7); P = zlacz(start, P) if start is not None else P; return dod(id, P, r, cz, gladka=False, **({'od': od} if od else {}), **k)
OC = MM+'--g-czolowa'; OI = MM+'--g-ciemieniowa'
opon(OC, [MZ, (55, -113, 1532), (55.4, -114, 1540), (55.6, -112.6, 1551), (54.4, -107.6, 1566), (50, -100, 1583), (42, -94, 1598), (31, -90, 1611)], (.85, .4), start=MZ, widok=[75, 10])
q = na(OC, (55, -114, 1539)); opon(OC, [q, (53.4, -121, 1546), (49.6, -130, 1553), (44, -139, 1561), (36, -146, 1570)], (.6, .35), 1, OC, q, 1)
q = na(OC, (54.8, -109, 1562)); opon(OC, [q, (51.6, -115, 1574), (46, -119.6, 1586), (37, -121.6, 1599)], (.55, .35), 2, OC, q, 2)
q = na(OC, (51.6, -102.8, 1577)); opon(OC, [q, (52.6, -92, 1587), (49, -82, 1599), (41, -74, 1611)], (.5, .35), 3, OC, q, 0)
opon(OI, [MZ, (57.6, -105.4, 1528.4), (60.4, -94, 1533), (63, -78, 1541), (65, -63, 1552), (64.4, -48, 1563), (59, -33, 1576), (50, -20, 1590)], (.8, .4), start=MZ, widok=[95, 8])
q = na(OI, (62.4, -81, 1539)); opon(OI, [q, (64.6, -74, 1555), (62.4, -69, 1573), (55, -64, 1591), (43, -60, 1606)], (.6, .35), 1, OI, q, 1)
q = na(OI, (65, -62, 1553)); opon(OI, [q, (65, -47, 1551), (61, -31, 1550), (54, -17, 1551), (43, -4, 1554)], (.55, .35), 2, OI, q, 2)
q = na(MM, (32.6, -99.2, 1489.8)); OD = 'g-oponowa-dodatkowa'
dod(OD, [q, (28.6, -100.6, 1494), (25.2, -101.2, 1499), (24.2, -101.4, 1504), (22.6, -100.4, 1509.6), (19.6, -98.4, 1513)], (.55, .35))
dod(OD, [na(OD, (28.6, -100.6, 1494)), (25.6, -104.4, 1492.6), (21.8, -107.2, 1490.4), (18, -108.6, 1486.4)], (.4, .35), cz=1, od=OD)
dod('g-skalista', [na(MM, (28.9, -98.9, 1510.6)), dno(30.6, -94.6, .5), dno(32.6, -91, .5), dno(34.6, -88, .4), dno(35.8, -86.6, .2)], (.45, .35))
dod('t-bebenkowa-gorna', [na(MM, (29.6, -99.7, 1511)), dno(33, -96, .5), dno(36.4, -92.4, .5), (39, -89.4, 1511.6), (41.2, -87, 1508)], (.42, .35), w_kosci=True)
# --- zębodołowa dolna: otwór żuchwy, kanał pod wierzchołkami korzeni, otwór bródkowy, odcinek sieczny
def srodek(y, z, u=.5):                                                                 # środek trzonu żuchwy w kierunku x na danym y, z
    q = np.sort(ZU1.promien((70, y, z), (-1, 0, 0))[:, 0])[::-1]; q = q[q > 3]; return (float(q[0]+(q[1]-q[0])*u), y, z)
A_ = 't-zebodolowa-dolna'
AP_ = [na(M, (37.5, -101.4, 1482.8)), (36.6, -105, 1479.6), (35.8, -108.6, 1475.4), (36.6, -112, 1471), srodek(-116, 1465), srodek(-121.5, 1457.5), srodek(-128, 1447), srodek(-135.5, 1438.8), srodek(-143.5, 1434), srodek(-150.5, 1430.4), srodek(-156, 1432, .2), (16.6, -160, 1429), (12.4, -163.4, 1427), (7, -165.6, 1426), (1.6, -166.6, 1426)]
dod(A_, wsun(AP_, ZU1, 1.0, .45), [1.05, .95, .85, .75, .5], gladka=False, w_kosci=True, widok=[72, -4])
dodk('g-zuchwowo-gnykowa', [na(A_, (36.2, -110.6, 1473)), (34, -116, 1465), (30.6, -122, 1456), (25.6, -130.4, 1447), (20.4, -139, 1439.4), (15.6, -146.6, 1433.6), (11, -152.6, 1430)], (.5, .35), ZU, .7)
B_ = 't-brodkowa'
dodk(B_, [na(A_, (20.4, -157.4, 1431.4)), (23, -157.4, 1434.4), (24.2, -158, 1437), (24.8, -159.6, 1438.4), (24.6, -163, 1442.8), (22.2, -167.6, 1444.6), (20.6, -171, 1448.4), (15.6, -174.6, 1448), (11.4, -177.2, 1450.4), (8.4, -178.2, 1449.6)], (.65, .38), None)
dodk(B_, [na(B_, (24.4, -160.6, 1439.4)), (22.6, -165, 1436), (18.4, -169.6, 1435), (14.6, -172.4, 1431.4), (9.4, -174.4, 1431.4)], (.45, .35), ZU, .6, cz=1, od=B_)
dodk(B_, [na(B_, (22.2, -167.6, 1444.6)), (18.4, -171.6, 1442.8), (15, -173.4, 1439.6), (11.6, -175.2, 1440.4)], (.42, .35), ZU, .6, cz=2, od=B_)
def korzenie(ząb, dol=True):
    """wierzchołki korzeni zęba (1 lub 2) i punkt 6 mm wyżej w komorze"""
    v, _ = siatka(ząb); s = 1 if dol else -1; z = v[:, 2]*s; w = []
    for m in ([v[:, 1] < np.median(v[:, 1]), v[:, 1] >= np.median(v[:, 1])] if 'molar' in ząb and 'premolar' not in ząb else [np.ones(len(v), bool)]):
        q = v[m]; k = q[:, 2]*s; a = q[k < k.min()+1.2].mean(0); b = q[(k > k.min()+5) & (k < k.min()+7.5)].mean(0); w.append((a, b))
    return w
def ząb_(rodzic, rcz, id, a, b, cz):
    """gałązka zębowa: odchodzi skośnie, nieco przed korzeniem, i wchodzi przez wierzchołek korzenia do komory"""
    Q = OS[rodzic, rcz]; j = int(np.argmin(np.linalg.norm(Q-a, axis=1))); d = np.linalg.norm(Q-a, axis=1); k = j
    while k > 1 and d[k] < max(4.6, d[j]*1.9): k -= 1
    k = max(k, 1); q = Q[k]; T = Q[min(k+1, len(Q)-1)]-Q[k-1]; T /= np.linalg.norm(T); u = (b-a)/np.linalg.norm(b-a); D = np.linalg.norm(a-q)
    t = np.linspace(0, 1, 9)[:, None]; H = (2*t**3-3*t**2+1)*q+(t**3-2*t**2+t)*T*D*.8+(-2*t**3+3*t**2)*a+(t**3-t**2)*u*D*.8                    # krzywa Hermite'a: styczna do pnia i do korzenia
    dod(id, np.vstack([H, (a+b)/2, b]), .35, cz=cz, krok=.9, w_kosci=True, **({'od': id} if rodzic == id else {}))
c = 0
for z in ['Left lower second secondary molar tooth', 'Left lower first secondary molar tooth', 'Left lower second secondary premolar tooth', 'Left lower first secondary premolar tooth', 'Left lower secondary canine tooth', 'Left lower lateral secondary incisor tooth', 'Left lower central secondary incisor tooth']:
    for a, b in korzenie(z): c += 1; ząb_(A_, 0, 'gg-zebowe', a, b, c)
# --- część skrzydłowa
W_ = 't-zwaczowa'
dodk(W_, [na(M, (38, -107.6, 1485.8)), (40.8, -109.4, 1489.8), (43.4, -113.8, 1490.4), (45.8, -117, 1488.4), (48.4, -118, 1483.6), (50, -118.4, 1477), (50, -119.4, 1469)], (.8, .45), ZU, 1.1)
dodk(W_, [na(W_, (49.6, -118.2, 1479.6)), (51.4, -113.6, 1474.6), (52, -109.6, 1468)], (.45, .35), ZU, .8, cz=1, od=W_)
GS = 'tt-skroniowe-glebokie'
dod(GS, przytul(odsun([na(M, (38.3, -109.4, 1486.9)), (40.6, -108.2, 1493), (44.6, -107.4, 1499.6), (50, -107, 1505.4), (55, -106.8, 1513), (58.8, -106.6, 1523), (61.4, -107.4, 1533.4), (63, -108.8, 1545)], KC, 1.1), KC, 1., 1502), (.8, .4), cz=1, gladka=False)
dod(GS, przytul(odsun([na(M, (37.2, -117.6, 1490.8)), (39, -119.4, 1496), (42.4, -120.4, 1503), (47.4, -120.6, 1509.6), (52.4, -120, 1518), (56, -118.6, 1529), (59, -116.4, 1541), (61.4, -113.4, 1553)], KC, 1.1), KC, 1., 1504), (.8, .4), cz=2, gladka=False, widok=[72, 2])
dodk(GS, [na(GS, (57, -105, 1518), 1), (60.4, -102.6, 1523), (63, -100.8, 1529.6)], (.45, .35), KC, .7, cz=3, od=GS)
dodk(GS, [na(GS, (55, -119, 1526), 2), *rzut(np.array([(55, -122.4, 1534), (55, -125.4, 1544), (54, -126.4, 1555)]), .4, True, odst=.6)], (.45, .35), KC, .8, cz=4, od=GS)
for c, P in enumerate([[na(M, (38.6, -112.6, 1489)), (36.4, -110.6, 1492.4), (33, -107.6, 1494), (30.4, -103.4, 1496.2)], [na(M, (37.4, -104.6, 1484)), (34.4, -107.6, 1479.4), (31.8, -111.6, 1473.6), (31.2, -115, 1467)], [na(M, (35.4, -120.2, 1491.6)), (32.8, -117.4, 1494.6), (30, -113.8, 1497.4), (28.6, -110.4, 1500)]], 1): dod('gg-skrzydlowe', P, (.5, .35), cz=c)
PO = 't-policzkowa'
dodk(PO, fala([na(M, (34, -121.6, 1492.3)), (35, -125.4, 1486.6), (35.6, -130.4, 1479.4), (35.8, -137, 1472.4), (36.4, -145, 1467.4), (36.6, -153, 1464.4), (35, -160, 1463)], .4, 11, 0, plask=(1, 0, 0)), (.7, .38), PowS(['Mandible', 'Left maxilla']), .9, widok=[70, 0])
dodk(PO, [na(PO, (35.8, -137, 1472.4)), (35, -143.4, 1473), (33.6, -149.4, 1473.4), (31, -156, 1472)], (.42, .35), PowS('Left maxilla'), .6, cz=1, od=PO)
# --- część skrzydłowo-podniebienna
ZT = 't-zebodolowa-gorna-tylna'
dod(ZT, [na(M, (29.8, -124.6, 1496)), (30.2, -128, 1493), (31, -132, 1489.4), (31, -135.4, 1486.4), (28.6, -139.6, 1485.6), (27.6, -146, 1485.6), (25.4, -153, 1485), (22.4, -159.4, 1485.2)], (.7, .4), w_kosci=True, widok=[75, 0])
dodk(ZT, [na(ZT, (30.6, -130.6, 1490.6)), (32.6, -135.6, 1485), (34.2, -141.4, 1482), (34, -148, 1480), (31.4, -155, 1479.6)], (.45, .35), PowS('Left maxilla'), 1.1, cz=1, od=ZT)
c = 1
for z in ['Left upper second secondary molar tooth', 'Left upper first secondary molar tooth', 'Left upper second secondary premolar tooth', 'Left upper first secondary premolar tooth']:
    for a, b in korzenie(z, False): c += 1; ząb_(ZT, 0, ZT, a, b, c)
I_ = 't-podoczodolowa'
dod(I_, [na(M, (24.6, -126.8, 1499.8)), (25.4, -129, 1502.6), (25.8, -133, 1504.6), (26.2, -138.4, 1505), (26.4, -144, 1502.9), (26.4, -149.6, 1500), (26.5, -155, 1496.6), (26.6, -159, 1493.4), (27, -161.6, 1491.6)], [1., .95, .8], w_kosci=True, widok=[40, 18])
IE = OS[I_, 0][-1]; SKP = PowS('Left maxilla')
for c, P in enumerate([[IE, (24, -166, 1489.6), (20.4, -171, 1485.4), (17.6, -175.6, 1479.6)], [IE, (28.6, -164.6, 1486.6), (29, -167.4, 1480.4), (27.4, -170.6, 1473.6)], [IE, (24.6, -164.4, 1494.6), (21, -166.6, 1498.6), (17.8, -168.4, 1503.4)]], 1): dodk(I_, P, (.5, .35), SKP, .6, cz=c, od=I_)
for c, P in enumerate([[na(I_, (26.4, -142, 1503.6)), (25.6, -143, 1506), (24.6, -145.4, 1507.6), (24, -149, 1507.4)], [na(I_, (26.2, -138.4, 1505)), (30, -138.8, 1506.8), (35.4, -141.4, 1510.4), (40, -145, 1515.6), (42, -149, 1521.4), (41.6, -152.4, 1525.4)], [na(I_, (26.4, -146.4, 1501.7)), (24, -149.4, 1504.2), (20.6, -153.6, 1505), (18, -157.6, 1505.6)]], 1): dod('gg-oczodolowe', P, (.4, .35), cz=c)
ZP = 'tt-zebodolowe-gorne-przednie'
dod(ZP, wsun([na(I_, (26.5, -153.6, 1497.5)), (25.4, -158.4, 1493.4), (22.4, -162.4, 1490), (18.4, -166, 1487.6), (14.6, -168.6, 1486), (12, -170.8, 1483.4), (8, -172.4, 1480.6), (3.2, -173, 1479.4)], Pow('Left maxilla'), .7, .2), (.5, .35), cz=1, gladka=False, w_kosci=True, widok=[25, 5])
c = 1
for z in ['Left upper secondary canine tooth', 'Left upper lateral secondary incisor tooth', 'Left upper central secondary incisor tooth']:
    for a, b in korzenie(z, False): c += 1; ząb_(ZP, 1, ZP, a, b, c)
D_ = 't-podniebienna-zstepujaca'
dod(D_, [na(M, (17.4, -126.2, 1499.6)), (16.6, -127, 1496), (16.4, -128.6, 1491), (16.6, -130, 1486.4)], (.85, .75), w_kosci=True, widok=[60, -25]); DE = OS[D_, 0][-1]
dod('tt-podniebienne-mniejsze', [DE, (18, -130, 1481), (19.4, -129.6, 1475.6), (19.4, -128, 1470.4), (15.6, -122.6, 1468.4), (10.6, -116.4, 1467.6), (6.4, -110.6, 1467.4)], (.5, .35), cz=1, w_kosci=True)
dod('tt-podniebienne-mniejsze', [na(D_, (16.5, -129.6, 1488)), (18.8, -128.6, 1482.4), (20.8, -127.6, 1476), (21.8, -125, 1470.6), (22.6, -120.4, 1466), (22, -116.4, 1461.6)], (.45, .35), cz=2, w_kosci=True)
PW = 't-podniebienna-wieksza'; PODN = PowS(['Left maxilla', 'Left palatine bone'])
def pod(x, y, o=.9): q = PODN.promien((x, y, 1455), (0, 0, 1)); return (x, y, float(q[0][2])-o)
dod(PW, [DE, (17.4, -132, 1481), (18, -134, 1476), (17.4, -136.4, 1472.2), pod(15.8, -140), pod(14.8, -145), pod(14.2, -150), pod(12.6, -155), pod(9.8, -160), pod(6.2, -164), pod(3, -167)], (.75, .45), w_kosci=True, widok=[20, -62])
dod(PW, [na(PW, (15.2, -143, 1473)), pod(11.6, -147, .7), pod(8, -150.6, .7), pod(4.4, -153, .7)], (.4, .35), cz=1, od=PW)
dod(PW, [na(PW, (13.4, -152.6, 1473)), pod(9.6, -154.6, .7), pod(5.8, -157, .7), pod(3, -158.6, .7)], (.4, .35), cz=2, od=PW)
dod('t-kanalu-skrzydlowego', [na(M, (16.4, -125.9, 1499.9)), (14.4, -122, 1503), (13.8, -115.4, 1504.8), (13.9, -108, 1505.8), (14.6, -101.6, 1506), (15.6, -99, 1502.6), (16, -99.6, 1498.4)], (.45, .35), w_kosci=True, widok=[80, -10])
K_ = 't-klinowo-podniebienna'
dod(K_, [ME, (12.4, -124.4, 1501.6), (9.6, -123.4, 1502.2), (7, -121.6, 1503)], (.95, .8), widok=[70, 0]); KE = OS[K_, 0][-1]
dod(K_, [na(K_, (7.8, -122.2, 1502.7)), (6, -117, 1502.6), (5.4, -110.4, 1501), (5.6, -104, 1498)], (.42, .35), cz=1, od=K_)
NB = 'tt-nosowe-tylne-boczne'
for c, P in enumerate([[KE, (6.6, -122.6, 1500), (6.4, -125.4, 1496.6), (6.6, -130.6, 1495), (6.6, -138, 1493.8), (7, -146.6, 1494.6), (7.2, -155, 1494.4), (7.6, -163, 1493)], [None, (5.4, -134.6, 1489), (4.2, -143, 1486.6), (4.4, -152, 1486), (6.4, -161, 1486.4)], [None, (6.8, -133.4, 1498), (6.8, -139, 1500.4), (7.4, -146.4, 1502), (8, -154, 1503.4)]], 1):
    if P[0] is None: P[0] = na(NB, (6.6, -128.4 if c == 3 else -127, 1495.6), 1)
    dod(NB, fala(P, .3, 10, c, plask=(1, 0, 0)), (.55, .35), cz=c, widok=[-75, 0], **({'od': NB} if c > 1 else {}))
NP = 'tt-nosowe-tylne-przegrody'; PRZ = PowS(['Vomer', 'Septal nasal cartilage'])
dodk(NP, [KE, (4.8, -120.8, 1505.8), (2.8, -121.6, 1507), (1, -124.6, 1504.6), (.95, -131, 1499), (.95, -140, 1492.4), (.95, -150, 1486), (.95, -159.6, 1481), (1.2, -164, 1478.8)], (.6, .4), PRZ, .42, cz=1, widok=[-80, 0])
dod(NP, [OS[NP, 1][-1], (1.4, -166.6, 1476), (1.5, -168, 1472.4), (1.6, -168, 1469.4)], (.4, .36), cz=5, od=NP, w_kosci=True)                                   # przez kanał przysieczny do t. podniebiennej większej
dodk(NP, [na(NP, (1, -125, 1504.2), 1), (.95, -131.4, 1502.6), (.95, -139, 1502.4), (.95, -147.6, 1501.4), (.95, -156, 1499)], (.45, .35), PRZ, .42, cz=2, od=NP)
dodk(NP, [na(NP, (.95, -133, 1497.4), 1), (.95, -137.6, 1490), (.95, -144, 1484), (.95, -151, 1480)], (.4, .35), PRZ, .42, cz=3, od=NP)
dodk(NP, [na(NP, (.95, -141, 1491.6), 1), (.95, -148.6, 1493), (.95, -156.6, 1493), (.95, -164, 1491)], (.4, .35), PRZ, .42, cz=4, od=NP)
# ========== DROBNE ROZWIDLENIA KOŃCOWE (czepiec i opona) ==========
def widelki(id, czs, f, miejsca=((.55, 1), (.78, -1)), dl=(15, 11), kat=34):
    """krótkie boczne gałązki w płaszczyźnie powierzchni: f = rzut na powierzchnię; miejsca = (ułamek długości, strona)"""
    nr = max(c for i, c in OS if i == id)
    for w, c in enumerate(czs):
        Q = OS[id, c]
        for m, ((u, st), L) in enumerate(zip(miejsca, dl)):
            k = int(u*(len(Q)-1)); st = st*(1 if w % 2 == 0 else -1); q = Q[k]; T = Q[min(k+2, len(Q)-1)]-Q[max(k-2, 0)]; T /= np.linalg.norm(T); n = np.cross(T, q-C); n /= np.linalg.norm(n); L = L*(1+.25*math.sin(w*2.3+m)); a = math.radians(kat+8*math.sin(w+m*2))
            t = np.linspace(0, 1, 9)[:, None]; P = q+L*t*(math.cos(a)*T+st*math.sin(a)*n)+n*st*(2.5*np.sin(t*math.pi)+.7*np.sin(t*9+w))*t
            r = (min(.42, .9*float(np.interp(k, [0, len(Q)-1], [RR[id, c][0], RR[id, c][-1]]))), .35); r = (max(r[0], .35), .35); nr += 1; dod(id, zlacz(q, gladz(f(P, r), None, 1.)), r, cz=nr, od=id, gladka=False)
RR = {(c['id'], c['cz']): (c['r'][0], c['r'][-1]) for c in R.n}
czepiec = lambda P, r: rzut(P, r); opona = lambda P, r: wewn(P, r, ods=.3)
widelki(FC, [0, 1, 2, 3], czepiec); widelki(FI, [0, 1, 2, 3], czepiec); widelki(GP, [1, 2, 3, 4], czepiec); widelki(UP, [0, 1], czepiec, dl=(12, 9))
widelki(OC, [0, 1, 2], opona, dl=(14, 10)); widelki(OI, [0, 1, 2], opona, dl=(14, 10))
# ========== NAJLEPSZY KIERUNEK PATRZENIA (tam, gdzie nie podano przy naczyniu) ==========
WID = {'g-podgnykowa': [30, -5], 'g-mostkowo-obojczykowo-sutkowa': [70, 0], 't-krtaniowa-gorna': [50, 0], 'g-pierscienno-tarczowa': [25, 0], 'g-nadgnykowa': [30, -5], 'gg-grzbietowe-jezyka': [75, 5], 't-podjezykowa': [60, -20], 't-gleboka-jezyka': [75, 0], 't-podniebienna-wstepujaca': [110, 0], 'g-migdalkowa': [90, 0],
  'gg-gruczolowe': [70, -25], 't-katowa': [30, 0], 'gg-gardlowe': [140, 0], 't-oponowa-tylna': [150, 25], 't-bebenkowa-dolna': [120, -10], 't-potyliczna--g-mostkowo-obojczykowo-sutkowa': [105, 0], 'g-sutkowa': [140, 0], 't-potyliczna--g-uszna': [125, 0], 't-rylcowo-sutkowa': [100, -10], 'g-strzemiaczkowa': [95, 0], 't-bebenkowa-tylna': [95, 0],
  't-uszna-tylna--g-uszna': [140, 0], 'gg-przyusznicze': [85, 0], 'gg-uszne-przednie': [75, 0], 't-skroniowa-srodkowa': [90, 0], 't-uszna-gleboka': [85, -10], 't-bebenkowa-przednia': [90, -10], 'g-oponowa-dodatkowa': [90, -15], 'g-skalista': [70, 40], 't-bebenkowa-gorna': [75, 35], 'g-zuchwowo-gnykowa': [40, -50], 't-brodkowa': [40, 0], 'gg-zebowe': [70, 0],
  't-zwaczowa': [85, 0], 'gg-skrzydlowe': [80, 0], 'gg-oczodolowe': [30, 20], 'tt-podniebienne-mniejsze': [30, -55]}
for c in R.n:
    if c['id'] in WID and 'widok' not in c and c['cz'] == min(d['cz'] for d in R.n if d['id'] == c['id']): c['widok'] = WID[c['id']]
R.zapisz()
