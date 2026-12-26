# część skryptu zatoki.py: żż. oczne, ż. środkowa siatkówki, żyły czoła (Bochenek s. 473–474, 477–478)
OG, OD, NC, ZL, SI_, OM, SS = 'z-oczna-gorna', 'z-oczna-dolna', 'z-nosowo-czolowa', 'z-lzowa', 'z-sitowe', 'z-oczna--gg-miesniowe', 'z-srodkowa-siatkowki'
OKO = Pow(['Left superior rectus', 'Left inferior rectus', 'Left lateral rectus', 'Left medial rectus', 'Left superior oblique', 'Left inferior oblique', 'Left optic nerve', 'Left sclera'])
KF = Pow(['Frontal bone', 'Left nasal bone', 'Left maxilla', 'Left zygomatic bone', 'Left parietal bone']); GO = np.array([29.17, -151.3, 1518.1]); KAT = np.array([14.5, -171, 1530.])
def czolo(x, z, f=.55):
    """punkt między kością a skórą czoła (0 = kość, 1 = skóra)"""
    q, s = KF.promien((x, -300, z), (0, 1, 0)), SK.promien((x, -300, z), (0, 1, 0)); s = s[0][1]; k = min(q[0][1], s+7) if len(q) else s+4; return np.array([x, k*(1-f)+s*f, z])
kj = lambda P, r, S_=OKO, **k: odsun(lagodz(kr(P, .9), 38, .9, 1.), r, .15, S_=S_, o=.05, **k)
a = na(JA, (18.2, -117.4, 1526.4), kon=True)
Q = dod(OG, gladz(rowno(kj([a, (19.4, -120.8, 1529.2), (22.6, -125, 1531.6), (26.4, -129, 1531.6), (28, -132.4, 1530.4), (26, -135.6, 1528.6), (22.4, -138.6, 1528.6), (18.8, -142.6, 1530.8), (17, -147.6, 1533.2), (16.6, -153, 1534.4), (16, -158.4, 1534.4), (15, -163, 1533)], 1.2, kon=True), .8), None, 2.4), (1.45, 1.4, 1.35, 1.25, 1.1), 0, widok=[25, 40], krok=1.4, p=2)
dod(NC, [Q[-1], (14.7, -166, 1532), (14.5, -168.6, 1531), KAT], (1.1, 1.05), 0, krok=1.2, widok=[10, 10], p=2)
TNB, _ = tetnica('t-nadbloczkowa'); ND, NO = 'z-nadbloczkowa', 'z-nadoczodolowa'
PN = [KAT, czolo(13.4, 1535.5), czolo(11.4, 1543), czolo(9.8, 1553), czolo(9., 1564), czolo(8.2, 1576), czolo(8.6, 1588), czolo(10, 1599)]; A = dod(ND, odsun(fala(kr(PN), .7, 21), 1.1, .15), (1.15, 1.1, 1., .8, .5), 0, krok=1.5, widok=[12, 15], p=2)
dod(NC, [na(NC, (14.6, -168.6, 1531)), (15.8, -170.6, 1534), (16.4, -173.6, 1538.4), czolo(14.6, 1543, .4), na(ND, czolo(10.6, 1548))], (.75, .65, .7), 1, od=NC, krok=1.1, p=3)          # przez wcięcie czołowe do ż. nadbloczkowej
for i, (u, P) in enumerate(((.34, [(5.6, 1557), (3.4, 1566), (2.6, 1575)]), (.52, [(13.4, 1577), (18, 1586), (21, 1595)]), (.72, [(5.4, 1592), (3.4, 1601)]), (.9, [(14.6, 1602), (18.4, 1608)]))): k = int(u*(len(A)-1)); dod(ND, odsun(kr([A[k]]+[czolo(*p) for p in P]), .6, .1), (.65, .55, .38), 1+i, od=ND, krok=1.4, p=4)
a = A[len(A)//3]; dod(ND, [na(ND, czolo(11.4, 1543)), czolo(5.6, 1541.6), czolo(0, 1541), czolo(-5.6, 1541.6), lus(na(ND, czolo(11.4, 1543)))], (.6, .5, .6), 9, 'L', lustro=False, od=ND, krok=1.2, p=4)                                   # poprzeczne zespolenie obu stron
PO2 = [KAT, czolo(18, 1535), czolo(22, 1540.5), czolo(28, 1545), czolo(35.6, 1546.4), czolo(43, 1543.6), czolo(49.6, 1540), czolo(55, 1541.4)]; B = dod(NO, odsun(kr(PO2), 1., .15), (1.05, 1., .9, .6), 0, krok=1.4, widok=[35, 12], p=2)
for i, (p0, P) in enumerate((((25, 1543), [(26.4, 1552), (25, 1562), (27, 1572), (26, 1582)]), ((33, 1546), [(35, 1555), (38.6, 1564), (39, 1574)]), ((42, 1544), [(45, 1552), (47, 1561)]))): dod(NO, odsun(kr([na(NO, czolo(*p0))]+[czolo(*p) for p in P]), .7, .12), (.72, .6, .38), 1+i, od=NO, krok=1.4, p=3)
q = OS['z-czolowa-srodkoscia', 0, 'L'][-1]; e = na(NO, czolo(22.4, 1541)); dod('z-czolowa-srodkoscia', [q, q*.5+e*.5+[.3, .6, .4], e], (.72, .65), 20, od='z-czolowa-srodkoscia', w_kosci=True, krok=1.1, p=3)
# dopływy odpowiadające tętnicom: tuż obok nich
def wzdluz(id, tet, cz_t, cz, r, od, st_, kier, od_u=0., do_u=1., dojscie=(), S_=None, **k):
    P, rt = tetnica(tet, 'L', cz_t); D = obok(P, rt, r, kier, od_u, do_u, .3); a = na(od, st_ if st_ is not None else D[0], kon=False); return dod(id, odsun(zlacz([a, *dojscie], D, 3), r, .15, S_=S_), (r, r*.85, max(.36, r*.6)), cz, od=od if od != TT[id]['od'] else None, krok=1.2, **k)
wzdluz(SI_, 't-sitowa-przednia', 0, 0, .7, OG, (16.8, -150, 1534), (.2, -.6, 1), .28, 1, [(14.6, -148.8, 1531.6)], w_kosci=True, widok=[60, 20], p=3); wzdluz(SI_, 't-sitowa-tylna', 0, 1, .6, OG, (20.6, -140.6, 1529.8), (0, -.6, 1), .35, 1, [(16.4, -139.6, 1529.6), (12.6, -138, 1529.6)], w_kosci=True, p=3)
wzdluz(ZL, 't-lzowa', 0, 0, .8, OG, (27.4, -131.4, 1530.8), (-.2, .2, 1), .32, .97, [(30.4, -135, 1531.6)], widok=[60, 35], p=3)
for i, (c, u) in enumerate(((1, .12), (2, .12), (4, .15))): wzdluz(ZL, 't-lzowa', c, 1+i, .5, ZL, None, (0, 0, 1), u, .95, p=4)
for n_ in R.n:
    if n_['id'] == ZL and n_['cz']: n_['od'] = ZL
# ż. oczna dolna: z sieci przedniej części dna i ściany bocznej; gałąź górna do zatoki jamistej, dolna przez szczelinę oczodołową dolną do splotu skrzydłowego
a = na(JA, (18.4, -114, 1524.4)); D_ = dod(OD, kj([a, (18.8, -118.6, 1524.4), (19.4, -122.6, 1521.8), (22, -127.4, 1517.6), (25.2, -132, 1513.4), (27.8, -137, 1509.6), (30.6, -143, 1505.6), (33.2, -149, 1503.8), (35.4, -154.6, 1504.6)], .95), (1.1, 1.05, .95, .8, .5), 0, w_kosci=True, krok=1.3, widok=[60, -5], p=2)
dod(OD, odsun(kr([na(OD, (25.6, -132.6, 1513)), (28.4, -132.4, 1510.4), (30.8, -130.6, 1506.8), (31.4, -127.8, 1502.4), (30.8, -124.6, 1498)]), .9, .15), (.95, .9, .85), 1, od=OD, krok=1.2, p=3)
for i, (p0, P) in enumerate((((31.6, -145.6, 1504.6), [(27.6, -149.6, 1503.8), (23.6, -154, 1504.8), (20.4, -158.4, 1507.6)]), ((33.6, -150.6, 1503.8), [(38, -151.6, 1506.8), (41.2, -154, 1511), (42.4, -156.6, 1515.6)]), ((29.4, -140.6, 1507), [(35, -141.4, 1508.6), (39.4, -144.4, 1512), (42, -148.6, 1516.6)]), ((31.6, -145.6, 1504.6), [(29.6, -150.8, 1503.2), (29.4, -156, 1503.8), (28.6, -160.6, 1505.6)]))): dod(OD, kj([na(OD, p0)]+P, .5), (.6, .5, .38), 2+i, od=OD, krok=1.2, p=4)
A4, A3 = OS[OD, 4, 'L'], OS[OD, 3, 'L']; dod(OD, kj([A4[len(A4)//2], (42.4, -144, 1517.6), (43, -145.6, 1523), (41.6, -147.4, 1527.4), na(ZL, (39.6, -149, 1530.4))], .5, kon=True), (.5, .42, .45), 6, od=OD, krok=1.2, p=4)                              # zespolenie ściany bocznej z dorzeczem ż. ocznej górnej (ż. łzowa)
dod(OD, kj([na(OD, (22.6, -128.4, 1516.8)), (17.6, -131, 1518.6), (14.8, -134.6, 1522), (15, -138.6, 1526), (17.4, -141.8, 1528.6), na(OG, (18.8, -142.6, 1530.8))], .55, kon=True), (.6, .5, .55), 7, od=OD, krok=1.2, p=4)
for i, (c, od, st_, r, u) in enumerate(((3, OG, (17.6, -145, 1532.4), .55, .3), (1, OG, (24.4, -137, 1528.6), .6, .25), (11, OG, (17.4, -146, 1532.6), .5, .25), (2, OD, (22.6, -128.4, 1516.8), .55, .45), (7, OD, (25.2, -132, 1513.4), .55, .2))): wzdluz(OM, 'gg-miesniowe', c, i, r, od, st_, (.5, 0, 1) if i < 2 else (0, -.4, -1), u, .96, p=3 if i == 1 else 4, **(dict(widok=[35, 35]) if not i else {}))
# żyły wirowate gałki ocznej
def oko(az, el, R_): a, e = np.radians([az, el]); return GO+R_*np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)])
for i, (od, p0, az, el) in enumerate(((OG, (18.8, -142.6, 1530.8), -140, 48), (OG, (26, -135.6, 1528.6), 150, 46), (OD, (28.6, -138.8, 1508.4), 160, -44))):
    e = oko(az, el, 12.75); dod(OM, [na(od, p0), oko(az, el, 15.4)*.6+na(od, p0)*.4, e+(e-GO)*.06, oko(az*.86, el*.8, 12.7), oko(az*.72, el*.55, 12.7)], (.5, .42, .38), 10+i, od=od, krok=1.1, p=4)
# ż. środkowa siatkówki: samodzielnie do zatoki jamistej; opuszcza nerw nieco do przodu od wejścia tętnicy
Q = dod(SS, odsun(kr([na(JA, (18.5, -112.4, 1524.2)), (17.6, -117.6, 1523.6), (18.4, -121.6, 1523.2), (20.8, -126.4, 1520.6), (23.4, -131.6, 1517.2), (25.4, -135.6, 1516.6), (26.8, -138.2, 1518.8), (28.2, -140.4, 1521.4)]), .5, .1), (.65, .6, .5, .45), 0, w_kosci=True, krok=1.1, widok=[60, 10], p=3)
for i in range(1, 5): P, rt = tetnica('t-srodkowa-siatkowki', 'L', i); D = P-(P-GO)/np.linalg.norm(P-GO, axis=1)[:, None]*0; t = np.gradient(D, axis=0); n = np.cross(t, D-GO); n /= np.linalg.norm(n, axis=1)[:, None]; f = np.clip(np.arange(len(D))/4, 0, 1)[:, None]; D = D+n*1.15*f; D = GO+(D-GO)*(np.linalg.norm(P-GO, axis=1)/np.linalg.norm(D-GO, axis=1))[:, None]; dod(SS, kr(np.vstack([[Q[-2]], D[2:]]), .8), (.45, .4, .36), i, od=SS, krok=1., p=4)
