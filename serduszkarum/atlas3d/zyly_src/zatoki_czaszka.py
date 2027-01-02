# część skryptu zatoki.py: zatoki opony twardej, żyły mózgu, wypustowe, śródkościa, sploty kanałów (Bochenek s. 463–473, 485)
SZ, ES, PP, SP, SG, SD, PR = 'z-szyjna-wewnetrzna', 'z-zatoka-esowata', 'z-zatoka-poprzeczna', 'z-splyw-zatok', 'z-zatoka-strzalkowa-gorna', 'z-zatoka-strzalkowa-dolna', 'z-zatoka-prosta'
JA, SKD, SKG, MJ, KC, PO_ = 'z-zatoka-jamista', 'z-zatoka-skalista-dolna', 'z-zatoka-skalista-gorna', 'z-zatoki-miedzyjamiste', 'z-zatoka-klinowo-ciemieniowa', 'z-zatoka-potyliczna'
BU = np.array([31, -79.5, 1496.])                                                   # opuszka górna ż. szyjnej wewnętrznej
# ── zatoka esowata: bruzda na wyrostku sutkowym, nad wyrostkiem szyjnym potylicy, do otworu szyjnego; prawa silniejsza
KS = [(60.5, -46.5, 1519.4), (59.4, -53, 1516), (56.2, -58.8, 1510)]
E_ = [BU, (34.6, -74.6, 1498.6), (39.4, -69.8, 1498.4), (44.6, -65.6, 1499), (49, -62.4, 1502), (52.8, -60, 1507), (55.6, -56.4, 1512.6), (57.6, -51, 1517), (58.6, -44.6, 1519)]
CS = np.array([22, -48, 1512.])                                                      # środek do dociskania zatok do bruzdy
def bruzda(P, r, c, S=CZ, f=.9): q = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); return np.array([wew(p, a*f, c, S) for p, a in zip(np.array(P, float), q)])
KO = np.array([0, -6.2, 1513.6])                                                     # spływ zatok (guzowatość potyliczna wewnętrzna)
TP = [(56, -33, 1519.6), (50, -24.5, 1519), (42.5, -17, 1518), (33, -10.5, 1517), (23, -6.6, 1516), (12.5, -5.2, 1515)]            # zatoka poprzeczna: w umocowanym brzegu namiotu
for st, z in (('L', 1), ('P', -1)):                                                    # esowata i poprzeczna = jedna ciągła rura, rozdzielona przy kącie sutkowym kości ciemieniowej
    m_ = np.array([z, 1, 1.]); r1, r2 = ((4.2, 3.7, 3.6, 3.7, 3.7), (3.7, 3.7, 3.8, 3.9, 4.2)) if z > 0 else ((4.8, 4.5, 4.5, 4.7, 4.8), (4.8, 4.8, 4.9, 5., 4.6)); Q = kr([p*m_ for p in np.array(E_)]+[np.array(p)*m_ for p in TP]+[KO], 2.)
    for _ in range(2):
        m = (Q[:, 1] > -66) & (np.abs(Q[:, 0]) > 9); m[-4:] = False; E = Q[:, 2] < 1518.4; ce = np.where((E & (Q[:, 1] < -42))[:, None], CS*m_, CT); Q[m] = np.array([wew(p, np.mean(r1)*.72, c) for p, c in zip(Q[m], ce[m])]); Q = gladz(Q, None, 2.6)
    Q = rowno(Q, 1.5); j = int(np.argmin(np.linalg.norm(Q-np.array([58.6, -44.6, 1519])*m_, axis=1)))
    dod(ES, Q[:j+1], r1, 0, st, lustro=False, w_kosci=True, widok=[z*60, 25], gladka=False, krok=1.5, **({} if z > 0 else dict(od='z-szyjna-wewnetrzna'))); dod(PP, Q[j:], r2, 0, st, lustro=False, w_kosci=True, widok=[180-z*25, 15], gladka=False, krok=1.5)
# ── zatoka strzałkowa górna: od spływu wzdłuż przyczepu sierpa do otworu ślepego (promień rośnie ku tyłowi)
KG = np.array([.4, -6.2, 1523.4]); A = [np.array([0, C0[1]+np.cos(np.radians(a))*60, C0[2]+np.sin(np.radians(a))*60]) for a in np.arange(-24, 192, 4.)]
def rsg(u): return np.interp(u, [0, .12, .35, .6, .85, 1], [4.7, 4.6, 4., 3.1, 2., 1.])
H = np.array([wew(p, 0) for p in A]); H = H[np.linalg.norm(H, axis=1) > 0]; ok = H[:, 2] > np.where(H[:, 1] < -120, 1537, 0); H = H[ok]; u = np.linspace(0, 1, len(H)); H = np.array([h+j_(C0-h)*(rsg(a)*.9) for h, a in zip(H, u)]); H[:, 0] = 0; H = gladz(H, None, 1.)
dod(SP, [KO, KO+[0, .2, 3.4], (.2, -5.8, 1520.2), H[0]], (5.2, 5.7, 5.3, 4.7), 0, 'S', w_kosci=True, widok=[180, 12], krok=1.6)
Q = dod(SG, H, rsg(np.linspace(0, 1, 40)), 0, 'S', w_kosci=True, widok=[125, 25]); print('strzałkowa górna:', Q[0].round(1), Q[-1].round(1), 'długość', np.linalg.norm(np.diff(Q, axis=0), axis=1).sum().round())
SGP = lambda y, gora=True: Q_[np.argmin(np.abs(Q_[:, 1]-y)+(Q_[:, 2] < 1560)*(99 if gora else 0))]; Q_ = OS[SG, 0, 'S']
for i, (y, sg, dl, L) in enumerate([(-36, 1, 7.4, 15), (-61, 1, 8.6, 18), (-88, 1, 7, 14), (-31, -1, 6.8, 13), (-55, -1, 9, 19), (-84, -1, 7.6, 15)]):      # rozstępy boczne: płaskie zachyłki obok zatoki, w dołkach kości ciemieniowej
    a = SGP(y); P = [a]+[wew((sg*dl*f, y-L*g, SGP(y-L*g)[2]+4), 1.7) for f, g in ((.62, .12), (.95, .38), (1.02, .7), (.86, 1.))]; dod(SG, P, (1.7, 2.3, 2.6, 2.2, 1.1), 1+i, 'S', od=SG, w_kosci=True, p=3)
# ── zatoka prosta, ż. wielka mózgu (z żż. wewnętrznymi i podstawnymi), zatoka strzałkowa dolna
WP = np.array([0, -44, 1543.6]); dod(PR, [KO, (0, -11.5, 1515.4), (0, -18.5, 1523), (0, -27.6, 1533), (0, -36, 1540), WP], (2.9, 2.7, 2.5, 2.4), 0, 'S', widok=[105, 5], w_kosci=True)
WM = 'z-wielka-mozgu'; Q = dod(WM, [WP, (0, -48.6, 1542.6), (0, -53.4, 1542.6), (0, -57.6, 1544.8), (0, -60.4, 1549)], (2.2, 2.3, 2.1, 1.7), 0, 'S', widok=[95, 5], krok=1.4)
dod2(WM, [Q[-1], (1.7, -63.6, 1552), (2.2, -70, 1553.6), (2., -79, 1555), (2.2, -88, 1555.6), (3.6, -95, 1554.6)], (1.15, .8), 1, 50, od=WM, p=3); dod2(WM, [OS[WM, 1, 'S'][-3], (7, -92.6, 1556.4), (11.6, -87, 1558.6), (15, -80, 1560)], (.7, .45), 2, 50, od=WM, p=4)
SR = PowC('srodmozgowie', 'most', 'mozdzek'); BZ = [na(WM, (0, -55, 1543)), (5, -56.6, 1542.4), (10.4, -61, 1541), (15.4, -68, 1539.4), (18, -77, 1537.6), (18.6, -86, 1536.4), (18.4, -94, 1536.4), (20, -101, 1538)]
dod2(WM, odsun(kr(BZ), (1.1, .7), .3, S_=SR), (1.1, .95, .7), 3, 50, od=WM, p=3); dod2(WM, [OS[WM, 3, 'S'][-6], (25, -92.6, 1539), (31, -91, 1542)], (.55, .4), 4, 50, od=WM, p=4)
CM = Pow('Corpus callosum'); SDP = kr([WP, (0, -38.6, 1549.6), (0, -36.8, 1558), (0, -40.4, 1568), (0, -50, 1577.6), (0, -64, 1583.6), (0, -80, 1587.4), (0, -96, 1588.2), (0, -111, 1585.6), (0, -123, 1579.6), (0, -131, 1571)])
dod(SD, SDP, (1.7, 1.6, 1.4, 1.1, .7), 0, 'S', widok=[95, 10]); print('strzałkowa dolna – odległość od ciała modzelowatego', CM.odleglosc(OS[SD, 0, 'S'][3:]).min().round(1))
for i, (y, P) in enumerate([(-62, [(0, -66, 1589), (0, -72, 1596), (0, -76, 1605)]), (-94, [(0, -98, 1594), (0, -104, 1600), (0, -108, 1607)])]): dod(SD, [na(SD, (0, y, 1585), st='S')]+P, (.7, .4), 1+i, 'S', od=SD, p=4)
# ── zatoka jamista: gąbczasty splot dokoła t. szyjnej wewnętrznej, po boku siodła; skaliste i międzyjamiste
JP, JK = np.array([16.2, -94.2, 1515.6]), np.array([18.2, -117.4, 1526.4]); SK_ = kr([(30.6, -83.5, 1490), (27.8, -80.4, 1492.8), (24.8, -76.8, 1497), (20.6, -75.6, 1501), (16.6, -79, 1504.6), (13.6, -84, 1508.4), (13.2, -89.4, 1512.4), JP], 1.)
dod(SKD, odsun(gladz(SK_, None, 1.5), 1.6, .1, kon=True), (1.9, 1.7, 1.6, 1.8), 0, w_kosci=True, widok=[150, 45])
SX, sr = tetnica('t-szyjna-wewnetrzna'); i0, i1 = [int(np.argmin(np.linalg.norm(SX-np.array(p), axis=1))) for p in ((13.6, -96.2, 1513.6), (14.6, -112.4, 1525.6))]; AX = rowno(SX[i0:i1+1], .7); AT = gladz(np.gradient(AX, axis=0), None, 3); AT /= np.linalg.norm(AT, axis=1)[:, None]
bk = np.array([1., 0, 0]); B1 = bk-AT*(AT@bk)[:, None]; B1 /= np.linalg.norm(B1, axis=1)[:, None]; B2 = np.cross(B1, AT); B2 *= np.sign(B2[:, 2:3])
KL = Pow(['Sphenoid bone', 'Left temporal bone']); PZ = Pow('Pituitary gland')
def klatka(u, kat, r):
    """punkt „klatki” wokół t. szyjnej wewnętrznej: u 0–1 wzdłuż zatoki, kat 0 = bok, 90 = góra, 180 = przyśrodkowo"""
    j = u*(len(AX)-1); a = int(j); f = j-a; g = lambda V: V[a]*(1-f)+V[min(a+1, len(V)-1)]*f; k = np.radians(kat); p = g(AX)+(g(B1)*np.cos(k)+g(B2)*np.sin(k))*(2.62+r+.25)
    for _ in range(3):
        q, d, n = KL.najblizej(p); s = d[0]*np.sign((p-q[0])@n[0]+1e-9)
        if s < r*.6: p = q[0]+n[0]*r*.6
    return p
us = np.linspace(0, 1, 9); P = [klatka(u, 8+14*np.sin(u*7), 1.75)+[.3, 0, 0] for u in us]; dod(JA, gladz(kr([JP]+P[1:]+[JK]), None, 1.6), (1.8, 1.9, 1.95, 1.9, 1.6), 0, w_kosci=True, widok=[70, 40], krok=1.3)
nr = 1
for kat, r, a_, b_ in ((62, 1.05, .02, .98), (112, .95, .06, .9), (158, 1., .1, .84)):
    P = [klatka(u, kat+13*np.sin(u*9+kat), r) for u in np.linspace(a_, b_, 9)]; dod(JA, odsun(kr([na(JA, P[0], nr-1)]+P+[na(JA, P[-1], nr-1)], .8), r, .05, kon=True, stale=.3, bez=('gg-zatoki-jamistej',)), (r, r*1.05, r), nr, od=JA, w_kosci=True, p=3, krok=1.1); nr += 1
def najbl(cz, u): return OS[JA, cz, 'L'][int(np.clip(u, .08, .92)*(len(OS[JA, cz, 'L'])-1))]
for c1, c2, uu in ((0, 1, (.18, .4, .62, .82)), (1, 2, (.28, .5, .72)), (2, 3, (.22, .42, .6, .8))):
    for q_, u in enumerate(uu):
        a, b = najbl(c1, u), najbl(c2, u+(.07 if q_ % 2 else -.07)); c = AX[np.argmin(np.linalg.norm(AX-(a+b)/2, axis=1))]; m = (a+b)/2; m = c+j_(m-c)*(2.62+.95); dod(JA, kr([a, m, b], .7), (.72, .62, .72), nr, od=JA, w_kosci=True, p=4, krok=1.); nr += 1
JM = OS[JA, 3, 'L']; a = JM[np.argmin(np.linalg.norm(JM-np.array([9.4, -110.4, 1527]), axis=1))]; b = JM[np.argmin(np.linalg.norm(JM-np.array([9, -100, 1522]), axis=1))]
dod(MJ, [a, (6.6, -112.4, 1528.8), (3.2, -112.8, 1530), (0, -112.9, 1530.3), (-3.2, -112.8, 1530), (-6.6, -112.4, 1528.8), lus(a)], (1.35, 1.25, 1.35), 0, 'S', w_kosci=True, widok=[0, 70], krok=1.1)
dod(MJ, [b, (6.6, -99.6, 1526.4), (3.4, -99.6, 1530), (0, -99.8, 1531), (-3.4, -99.6, 1530), (-6.6, -99.6, 1526.4), lus(b)], (1., .9, 1.), 1, 'S', w_kosci=True, krok=1.1)
# zatoka skalista górna: krawędź górna części skalistej, w przyczepie namiotu
def grzbiet(x, y, r):
    q = CZ.promien((x, y, 1545), (0, 0, -1)); return np.array([x, y, q[0][2]+r*.75])
P = [grzbiet(x, y, 1.35) for x, y in ((54.6, -61.4), (49, -66.4), (43.6, -69.6), (38, -73.6), (32, -79.2), (26, -84.6), (20.6, -89.4))]; print('grzbiet piramidy', [p.round().tolist() for p in P])
dod(SKG, gladz(kr([na(ES, (58.4, -46, 1519)), (58.6, -51, 1521.4), (57.4, -56.6, 1524)]+P+[na(JA, JP+[.4, -1, .4])]), None, 2.6), (1.5, 1.35, 1.3, 1.4), 0, w_kosci=True, widok=[140, 55], krok=1.6)
# zatoka klinowo-ciemieniowa: pod wyrostkiem pochyłym przednim, brzeg skrzydła mniejszego, do kąta klinowego kości ciemieniowej
KN = Pow('Sphenoid bone'); vk = KN.m.vertices
def brzeg(x, z0, z1): m = (np.abs(vk[:, 0]-x) < 1.6) & (vk[:, 2] > z0) & (vk[:, 2] < z1); q = vk[m]; return q[np.argmax(q[:, 1]+.3*q[:, 2])]
B_ = [brzeg(x, 1531, 1547)+[0, 1.3, .7] for x in (22, 28, 34, 40, 46)]; print('brzeg skrzydła mniejszego', [p.round().tolist() for p in B_])
dod(KC, gladz(kr([na(JA, (18.4, -113.5, 1524.6)), (20.4, -111.6, 1527.6), (20.6, -112, 1531.4)]+B_+[wew((52, -118, 1546), 1.2), wew((56.5, -112, 1551.5), 1.2)]), None, 2.8), (1.5, 1.4, 1.3, 1.1), 0, w_kosci=True, widok=[40, 55], krok=1.6)
# ── zatoka potyliczna z zatokami brzeżnymi: grzebień potyliczny wewnętrzny, dwie odnogi dokoła otworu wielkiego do opuszek
OK_ = Pow('Occipital bone'); WB = np.array([0, -36.6, 1487.2]); CF = np.array([0, -50, 1512.])
gr = [wew(p, 1., CF, OK_) for p in ((0, -29, 1489), (0, -20.5, 1494.6), (0, -13.6, 1502), (0, -9.6, 1508.4))]; BR = [(27, -74.5, 1494.6), (22.8, -69.6, 1492), (20.6, -63, 1489.8), (19.8, -56, 1488.4), (17.4, -48.6, 1487.4), (12.6, -42, 1486.6), (6.4, -38, 1486.6)]
Q = kr([BU+[-.6, .6, -.4]]+BR+[WB]+gr+[KO]); dod(PO_, odsun(Q, 1.1, .15, S_=OK_, kon=True, stale=5), (1.3, 1.2, 1.2, 1.4, 1.6), 0, 'L', lustro=False, w_kosci=True, widok=[180, 55], krok=1.5)
w = OS[PO_, 0, 'L']; w = w[np.argmin(np.linalg.norm(w-WB, axis=1))]; dod(PO_, odsun(lus(kr([BU+[-.6, .6, -.4]]+BR+[w*[-1, 1, 1]])), 1.1, .15, S_=OK_, kon=True, stale=5), (1.3, 1.2, 1.2), 0, 'P', lustro=False, w_kosci=True, krok=1.5)
# ── splot podstawny na stoku (oczka po obu stronach t. podstawnej), od zatok jamistych do otworu wielkiego
def stok(x, z, o=.35):
    q = CZ.promien((x, -60, z), (0, -1, 0)); return np.array([x, q[0][1]+o, z]) if len(q) else np.array([x, -90, z])
ZS = [1521, 1515, 1509, 1503, 1497, 1491.5]; N = {}
for i, z in enumerate(ZS):
    w = np.interp(z, [1490, 1500, 1510, 1522], [9.6, 9, 8.6, 6.8]); N[f'l{i}'] = stok(w, z); N[f'p{i}'] = stok(-w, z); N[f'm{i}'] = stok(2.9 if i % 2 else -2.9, z-2.6)
SKQ = OS[SKD, 0, 'L']; N['u'] = na(SKD, (13.3, -88.6, 1511.8)); N['u2'] = lus(N['u']); N['j'] = na(JA, (9.6, -98.4, 1520.4), 3); N['j2'] = lus(N['j']); PB = 'z-splot-podstawny'
N['d'] = np.array([8.6, -77.6, 1487.2]); N['d2'] = lus(N['d'])
K = [('u', 'l2')]+[(f'l{i}', f'l{i+1}') for i in (2, 3, 4)]+[('l2', 'l1'), ('l1', 'l0'), ('u2', 'p2')]+[(f'p{i}', f'p{i+1}') for i in (2, 3, 4)]+[('p2', 'p1'), ('p1', 'p0')]+[(f'l{i}', f'm{i}', .75) for i in range(5)]+[(f'm{i}', f'p{i+1}', .75) for i in range(5)]+[(f'm{i}', f'm{i+1}', .6) for i in (0, 2, 3)]+[('l0', 'j', .8), ('p0', 'j2', .8), ('l5', 'd', .9), ('p5', 'd2', .9)]
siec(PB, N, K, 1., 0, od=SKD, st='S', wyg=.16, w_kosci=True, p=3, cel=lambda p: stok(p[0], p[2]) if abs(p[0]) < 9.4 and p[2] > 1491.5 else p)                # przy połączeniach z zatokami skalistymi i jamistymi stok się kończy – tam zwykły łuk
for c_, zn in ((25, 1), (26, -1)):                                                       # wyjście do zatok jamistych: łagodnym łukiem wokół brzegu grzbietu siodła
    m_ = np.array([zn, 1, 1.]); i_ = next(i for i, n_ in enumerate(R.n) if n_['id'] == PB and n_['cz'] == c_); R.n.pop(i_); a = N['l0' if zn > 0 else 'p0']; b = N['j' if zn > 0 else 'j2']
    dod(PB, gladz(kr([a, a+m_*[1.1, -.5, .7], a+m_*[2.6, -2., .9], b+m_*[.3, 1.6, .5], b]), None, 1.), (.8, .7, .8), c_, 'S', od=PB, w_kosci=True, p=3, krok=1.1); R.n.insert(i_, R.n.pop())
for n_ in R.n:
    if n_['id'] == PB and n_['cz'] == 0: n_['widok'] = [180, 35]
    if n_['id'] == PB and n_['cz'] == 6: n_['od'], n_['str'], n_['lustro'] = SKD, 'P', False
# ── sploty kanałów i otworów: owalny, t. szyjnej wewnętrznej, n. podjęzykowego; żż. błędnika, kanalika ślimaka
OW = 'z-splot-otworu-owalnego'; a, b = na(JA, (18.4, -101.6, 1518.8)), na(JA, (18.6, -106, 1520.6))
P1 = [a, (21, -100.4, 1515), (22.8, -99.8, 1510.6), (23.6, -99.8, 1505.6), (23.2, -100.4, 1500.4), (23.8, -101.6, 1495.6)]; P2 = [b, (22.4, -105, 1516), (25, -103.6, 1510.8), (26.4, -102.8, 1505.6), (26.6, -102.6, 1500.4), (25.8, -103.4, 1495.2)]
A1 = dod(OW, P1, (.95, .85, .8), 0, w_kosci=True, widok=[60, 10], krok=1.2, p=3); A2 = dod(OW, P2, (.95, .85, .8), 1, w_kosci=True, krok=1.2, p=3)
for i, (f, g) in enumerate(((.42, .5), (.6, .56), (.78, .84), (.99, .97))): p, q = A1[int(f*(len(A1)-1))], A2[int(g*(len(A2)-1))]; dod(OW, kr([p, (p+q)/2+np.array([.6, .9*(-1)**i, .3]), q]), (.6, .55, .6), 2+i, od=OW, w_kosci=True, krok=1., p=4)
TS = 'z-splot-t-szyjnej'; k0 = int(np.argmin(np.linalg.norm(SX-np.array([13.4, -96.6, 1514]), axis=1))); k1 = int(np.argmin(np.linalg.norm(SX-np.array([26.7, -95, 1492.6]), axis=1))); KX = rowno(SX[min(k0, k1):max(k0, k1)+1], .8); KX = KX if np.linalg.norm(KX[0]-SX[k0]) < 3 else KX[::-1]
KT = gladz(np.gradient(KX, axis=0), None, 2); KT /= np.linalg.norm(KT, axis=1)[:, None]; e1 = np.zeros_like(KX); n_ = np.cross(KT[0], (0, 0, 1.)); n_ /= np.linalg.norm(n_)
for i in range(len(KX)): n_ = n_-KT[i]*(n_@KT[i]); n_ /= np.linalg.norm(n_); e1[i] = n_
e2 = np.cross(KT, e1)
def oplot(u, kat, r): i = int(np.clip(round(u*(len(KX)-1)), 0, len(KX)-1)); k = np.radians(kat); return KX[i]+(e1[i]*np.cos(k)+e2[i]*np.sin(k))*(2.7+r+.12)
for j in range(4):                                                                  # cztery śrubowe pasma, na przemian w prawo i w lewo – romby wokół tętnicy; wszystkie z jednego początku w zatoce jamistej
    zn = 1 if j % 2 else -1; P = [oplot(u, j*90+zn*u*250, .55) for u in np.linspace(.05, 1, 34)]
    if not j: s0 = na(JA, P[0]); P = odsun(np.vstack([[s0], P]), .5, .05, stale=.3); kat0 = 0
    else: d_ = ((j*90+180) % 360)-180; P = np.vstack([[OS[TS, 0, 'L'][1]], [oplot(.03+.02*q, d_*q-10*(1-q), .55) for q in (.25, .5, .75)], P])
    dod(TS, lagodz(P, 40, .8), (.62, .55, .5), j, w_kosci=True, p=3, krok=1.1, **(dict(widok=[80, 0]) if not j else dict(od=TS)))
for j, (u, k) in enumerate(((.18, 20), (.36, 140), (.52, 250), (.68, 60), (.84, 190))): P = [oplot(u, k+q, .5) for q in (0, 30, 60, 95)]; a = min((OS[TS, c, 'L'] for c in range(4)), key=lambda Q: np.linalg.norm(Q-P[0], axis=1).min()); a = a[np.argmin(np.linalg.norm(a-P[0], axis=1))]; dod(TS, lagodz(np.vstack([[a], P[1:]]), 40, .7), (.48, .42), 4+j, od=TS, w_kosci=True, p=4, krok=1.)
PJ = 'z-splot-kanalu-podjezykowego'; a = na(PO_, (20.6, -63, 1489.8)); b1, b2 = np.array([30.2, -79.8, 1492.6]), np.array([31.2, -81.2, 1490.6])
A1 = dod(PJ, [(31.1, -82, 1493.4), (28.2, -76.4, 1491.4), (25.4, -73, 1489.8), (22.4, -69, 1489), (20.6, -65.4, 1489), a], (.85, .75, .8), 0, w_kosci=True, widok=[160, 30], krok=1.1, p=3); A2 = dod(PJ, [(30.6, -83.4, 1490.8), (28.6, -78, 1488.6), (25.8, -74.6, 1487), (22.4, -70.4, 1486.4), (19.4, -66, 1486.8), (17.6, -62, 1487.4)], (.8, .7, .6), 1, w_kosci=True, krok=1.1, p=3)
for i, (f, g) in enumerate(((.3, .24), (.52, .5), (.74, .7))): p, q = A1[int(f*(len(A1)-1))], A2[int(g*(len(A2)-1))]; dod(PJ, kr([p, (p+q)/2+np.array([.7*(-1)**i, .4, 0]), q]), (.55, .5, .55), 2+i, od=PJ, w_kosci=True, krok=.9, p=4)
BL = 'z-blednika'; a = na(SKD, (13.3, -87.6, 1511))
for i, P in enumerate([[(17.4, -84.4, 1511.6), (22.4, -82.4, 1510.8), (28, -81.6, 1510.2), (33, -80, 1510.8), (37, -77.4, 1511)], [(17.2, -86, 1509.4), (22.2, -83.8, 1508.2), (28, -83.2, 1507.4), (32.6, -84.6, 1506.6), (36, -85, 1505.8)], [(17.6, -83.2, 1513.2), (23, -81, 1512), (28.4, -80, 1511.6), (33.4, -77.6, 1512.6), (36.6, -74, 1513.4)]]): dod(BL, odsun(kr([a if i < 2 else na(SKD, (13.6, -86, 1509.8))]+P), .5, .15), (.55, .5, .38), i, w_kosci=True, krok=1.2, p=3 if not i else 4, **(dict(widok=[150, 50]) if not i else {}))
dod('z-kanalika-slimaka', [BU+[-.4, -.6, 1], (30.6, -82.4, 1500.4), (31.6, -84.6, 1503), (33.4, -86, 1505), (35.4, -86.4, 1506.6)], (.6, .5, .4), 0, w_kosci=True, krok=1.1, p=3, widok=[150, 50])
# ── żyły wypustowe
SK = Pow('Skin'); dod('z-wypustowa-sutkowa', [na(ES, (55.6, -56.4, 1512.6)), (57.6, -51.6, 1509), (59.4, -46.8, 1505.6), (60.4, -42.6, 1502.6), (60.2, -38.6, 1499.4), (58, -34.6, 1496.6)], (1.35, 1.2, 1.15, 1.1), 0, w_kosci=True, widok=[130, 10], krok=1.4, p=2)
dod('z-wypustowa-klykciowa', [na(ES, (39.4, -69.8, 1498.4)), (35.6, -65, 1494.6), (32.4, -60.4, 1490.8), (31, -56.4, 1487.4), (29.6, -52.6, 1482.6), (27.4, -49.6, 1478.4)], (1.2, 1.05, 1.), 0, w_kosci=True, widok=[165, 20], krok=1.3, p=2)
dod('z-wypustowa-potyliczna', [KO, (1.6, -2, 1512), (3.4, 3.8, 1510.6), (4.4, 7.4, 1509.2), (6.8, 8.4, 1505.4), (9.6, 7.4, 1501.4)], (1.1, 1., .85), 0, 'S', w_kosci=True, widok=[165, 10], krok=1.3, p=2)
a = SGP(-20); g1, g2 = dipl((5.6, a[1]+1, a[2]+6), .5), dipl((7, a[1]+2, a[2]+7), 1.12); P = [a, wew((4.6, a[1]+.4, a[2]+5), .4), g1, g2]+[dipl((x, a[1]+3-x*.3, a[2]+5), 1.32) for x in (12, 18, 24)]; dod('z-wypustowa-ciemieniowa', P, (1.05, 1., .85, .6), 0, w_kosci=True, widok=[140, 45], krok=1.3, p=2)
# ── żyły śródkościa: rozgałęzione promieniście pnie w istocie gąbczastej, dwa ujścia (wewnętrzne do zatoki, zewnętrzne do żył powłok)
def sr(P, f=.5, a_=1.1, o=17, faza=0., pocz=None):
    Q = rowno(kr([dipl(p, f) for p in P], 1.5), 1.5); Q = fala(Q, a_, o, faza, krok=1.5); Q = np.array([dipl(p, f) for p in Q]); Q = gladz(Q, None, 1.2); return Q if pocz is None else kr(np.vstack([[pocz], Q[2:]]), 1.3)
def drzewko(id, glowna, r, galezie, od=None, zew=None, wid=None, pocz=None):
    Q = dod(id, sr(glowna, pocz=pocz), (r, r*1.05, r*.8, r*.5), 0, w_kosci=True, widok=wid, krok=1.6, p=3); 
    for i, (u, P) in enumerate(galezie): a = Q[int(u*(len(Q)-1))]; dod(id, sr([a]+P, faza=i*1.9, a_=.8, o=13, pocz=a), (r*.68, r*.55, .4), 1+i, od=id, w_kosci=True, krok=1.5, p=4)
    if zew is not None: u, P = zew; a = Q[int(u*(len(Q)-1))]; dod(id, kr([a]+P), (r*.8, r*.7), 20, od=id, w_kosci=True, krok=1.3, p=3)
    return Q
a = min(Q_, key=lambda p: abs(p[2]-1596)+(p[1] > -90)*99)
drzewko('z-czolowa-srodkoscia', [(6, a[1]-4, a[2]-2), (10, -158, 1586), (13.5, -164, 1574), (16.5, -168, 1561), (20, -170, 1549)], 1.05, [(.12, [(14, -146, 1602), (20, -136, 1612), (24, -124, 1620)]), (.25, [(20, -154, 1592), (29, -146, 1600), (36, -134, 1606)]), (.42, [(23, -157, 1580), (33, -150, 1586), (42, -138, 1590)]), (.62, [(25, -160, 1565), (35, -152, 1568), (45, -140, 1570)]), (.5, [(6, -168, 1572), (3.4, -168, 1560)])], pocz=a, wid=[25, 15])
drzewko('z-skroniowa-przednia-srodkoscia', [(57, -109, 1555), (57, -106, 1566), (55, -101, 1580), (50, -95, 1594), (43, -88, 1607)], 1.05, [(.12, [(57, -119, 1562), (52, -130, 1569), (47, -138, 1576)]), (.3, [(54, -114, 1576), (48, -124, 1586), (40, -130, 1596)]), (.42, [(61, -92, 1574), (62, -82, 1584)]), (.62, [(56, -86, 1594), (54, -76, 1602)]), (.7, [(44, -102, 1602), (36, -106, 1610)])], pocz=na(KC, (57, -112, 1552)), wid=[80, 15])
q = OS['z-skroniowa-przednia-srodkoscia', 0, 'L'][3]; dod('z-skroniowa-przednia-srodkoscia', [q, dipl(q+[1, -1.6, -2], .9), dipl(q+[2, -3.4, -5], 1.35), dipl(q+[2, -5, -9], 1.7)], (.75, .65), 20, od='z-skroniowa-przednia-srodkoscia', w_kosci=True, krok=1.2, p=3)
drzewko('z-skroniowa-tylna-srodkoscia', [(63, -43, 1526), (66, -46, 1538), (68, -50, 1552), (66, -54, 1568), (60, -57, 1584), (51, -58, 1599)], 1.1, [(.2, [(69, -58, 1536), (70, -68, 1543)]), (.36, [(68, -38, 1554), (63, -26, 1562), (57, -15, 1568)]), (.5, [(69, -64, 1566), (67, -74, 1574)]), (.64, [(58, -44, 1584), (50, -32, 1590), (42, -22, 1596)]), (.8, [(56, -70, 1598), (48, -80, 1610)])], pocz=na(PP, (57, -36, 1519.5)), wid=[100, 15])
q = OS['z-skroniowa-tylna-srodkoscia', 0, 'L'][5]; dod('z-skroniowa-tylna-srodkoscia', [q, dipl((64, -44, 1518), .6), dipl((62, -43, 1510), .7), na('z-wypustowa-sutkowa', (59.4, -46.8, 1505.6))], (.75, .7, .65), 20, od='z-skroniowa-tylna-srodkoscia', w_kosci=True, krok=1.4, p=3)
drzewko('z-potyliczna-srodkoscia', [(17, 2, 1522), (18, 6, 1534), (20, 7, 1548), (23, 4, 1563), (27, -2, 1577)], 1.1, [(.18, [(28, -1, 1530), (38, -8, 1536), (47, -18, 1542)]), (.36, [(9, 9, 1546), (4, 10, 1556)]), (.5, [(31, 0, 1556), (41, -9, 1562)]), (.7, [(15, 6, 1572), (8, 5, 1584)]), (.8, [(35, -9, 1576), (43, -18, 1582)])], pocz=na(PP, (17, -6, 1516)), wid=[160, 10])
q = OS['z-potyliczna-srodkoscia', 0, 'L'][3]; e = OS['z-wypustowa-potyliczna', 0, 'S']; e = e[np.argmin(np.linalg.norm(e-np.array([3.6, 4.4, 1510.6]), axis=1))]; dod('z-potyliczna-srodkoscia', [q, dipl((13, 1, 1516), .5), dipl((8, 2, 1512), .5), e], (.75, .7, .65), 20, od='z-potyliczna-srodkoscia', w_kosci=True, krok=1.4, p=3)
for n_ in R.n:
    if n_.get('widok', 1) is None: del n_['widok']
# ── żyły powierzchowne mózgu i móżdżku (bruzdami po wyświetlanej korze)
GOR = Mapa(POLKULA, (14, -62, 1556), (.55, 0, .835), gora=(0, 1, 0), dal=150, amax=80, emax=86, st=1.4, sig=5.5, moc=.6); LAT = Mapa(POLKULA, (22, -68, 1558), (1, 0, 0), dal=150, st=1.4)
GZ_ = 'z-gorne-zyly-mozgu'
def do_zatoki(y, dy, P, r, cz, od=None, pocz=None, **k):
    """droga bruzdami od punktu przy szczelinie podłużnej w bok; ostatni odcinek w przestrzeni podtwardówkowej, ku zatoce skośnie do przodu (pod prąd)"""
    D = GOR.droga(P, r, ods=r*.75, wyg=1.5); a = SGP(y) if pocz is None else pocz; D = zlacz([a]+([a+(D[0]-a)*.45+[0, dy*.2, .5]] if pocz is None else []), D, 3); return dod(GZ_, lagodz(odsun(D, r, .12, stale=3)), (r, r*.95, r*.75, .42), cz, od=od, krok=1.9, **k)
VG = [(-132, -7, [(8, -140, 1594), (22, -138, 1592), (36, -130, 1586)], 1.05), (-112, -8, [(8, -121, 1611), (22, -121, 1608), (38, -115, 1600), (48, -108, 1590)], 1.2), (-92, -8, [(8, -102, 1619), (22, -100, 1617), (38, -96, 1609), (52, -92, 1594)], 1.3), (-70, -7, [(8, -79, 1624), (22, -78, 1620), (38, -76, 1612), (52, -78, 1597), (59, -80, 1583)], 1.55), (-52, -6, [(8, -59, 1622), (22, -58, 1618), (38, -56, 1609), (52, -54, 1594)], 1.35), (-30, -5, [(8, -37, 1612), (22, -36, 1610), (37, -36, 1602), (50, -36, 1586)], 1.3), (-10, -4, [(8, -17, 1596), (22, -17, 1592), (36, -20, 1583)], 1.15), (4, -3, [(8, -4, 1576), (22, -4, 1572), (35, -10, 1562)], 1.)]
for i, (y, dy, P, r) in enumerate(VG):
    A = do_zatoki(y, dy, P, r, i, od=SG, p=2 if r > 1.25 else 3, **(dict(widok=[80, 35]) if i == 3 else {}))
    for j, (u, sg) in enumerate(((.38, 1), (.6, -1), (.78, 1))):                                                     # dopływy z sąsiednich zakrętów
        k = int(u*(len(A)-1)); t = j_(A[min(k+3, len(A)-1)]-A[k]); n = j_(A[k]-GOR.c); b = np.cross(n, t)*sg; L = rng.uniform(10, 16); c = A[k]+t*L*.55+b*L*.85; D = GOR.droga([A[k]+(c-A[k])*.15, c], .6, ods=.45, wyg=1.5); dod(GZ_, lagodz(zlacz([A[k]], D, 2)), (r*.6, .5, .38), 20+i*3+j, od=GZ_, krok=1.6, p=4)
SM_ = 'z-srodkowa-powierzchowna-mozgu'; D = LAT.droga([(50, -110, 1547), (58, -98, 1551.5), (60, -86, 1556), (62, -72, 1561), (63, -58, 1567), (62, -46, 1573)], 1.2, ods=1., wyg=1.6); A = dod(SM_, lagodz(odsun(zlacz([na(KC, (48, -119, 1544)), (49.6, -115.6, 1545)], D, 3), 1.2, .15, stale=3)), (1.35, 1.35, 1.2, 1., .6), 0, widok=[90, 5], krok=1.8, p=2)
for j, (u, c) in enumerate(((.24, (52, -106, 1564)), (.36, (63, -88, 1542)), (.52, (61, -78, 1574)), (.66, (68, -62, 1552)), (.8, (60, -50, 1586)))): k = int(u*(len(A)-1)); D = LAT.droga([A[k]+(np.array(c)-A[k])*.15, c], .6, ods=.45, wyg=1.5); dod(SM_, lagodz(odsun(zlacz([A[k]], D, 2), .6, .1)), (.75, .6, .38), 1+j, od=SM_, krok=1.5, p=4)
GM_ = 'z-gorne-mozdzku'; MG = Mapa(['mozdzek'], (24, -40, 1513), (0, 0, 1), gora=(0, 1, 0), dal=70, st=2., sig=2.5, moc=.6)
for i, (s, P, r) in enumerate([((0, -34, 1538.6), [(4, -36, 1540), (12, -38, 1536), (24, -40, 1531), (36, -42, 1526), (45, -44, 1520)], 1.), ((0, -24, 1529), [(4, -27, 1533), (12, -26, 1529), (22, -25, 1525), (32, -26, 1521)], .85)]):
    D = MG.droga(P, r, ods=.7, wyg=1.6); A = dod(GM_, lagodz(zlacz([na(PR, s, st='S')], D, 3)), (r, r*.8, .45), i*3, krok=1.5, p=3, **(dict(widok=[165, 50]) if not i else {}))
    for j, (u, c) in enumerate(((.45, (22, -52, 1531) if not i else (18, -18, 1521)), (.7, (34, -54, 1524) if not i else (32, -18, 1517)))): k = int(u*(len(A)-1)); D = MG.droga([A[k]+(np.array(c)-A[k])*.2, c], .5, ods=.4, wyg=1.5); dod(GM_, lagodz(zlacz([A[k]], D, 2)), (.6, .38), i*3+1+j, od=GM_, krok=1.4, p=4)
