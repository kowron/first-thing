# część skryptu mozg.py: tętnice móżdżku, gałęzie do mostu, t. błędnika
GM, DP, DT, BL, GP = 't-gorna-mozdzku', 't-dolna-przednia-mozdzku', 't-dolna-tylna-mozdzku', 't-blednika', 'gg-do-mostu'
MG = Mapa(['mozdzek'], (24, -40, 1513), (0, 0, 1), gora=(0, 1, 0), dal=70, st=2., sig=2.5, moc=.9); MD = Mapa(['mozdzek'], (24, -40, 1515), (0, 0, -1), gora=(0, 1, 0), dal=70, st=2., sig=2.5, moc=.9)
def mz(id, cz, s, przez, M, pkt, r, **k): P = zlacz([s]+list(przez), M.droga(pkt, r[1] if len(r) > 2 else r[0]), 2) if pkt else krzywa([s]+list(przez), 1.); return dod(id, oczysc(P), r, cz, krok=1.4, **k)
S_ = [tuple(p) for p in baza_os('FJ1726M', (0, -95, 1521))[5:-1:3]]
mz(GM, 0, B_(1525.4), [(3, -97.2, 1525.8)]+S_[1:]+[(19, -72.5, 1527)], MG, [(14, -66, 1530), (11, -56, 1536), (11, -42, 1536), (10, -28, 1529)], (.95, .9, .8, .7, .55, .38), widok=[120, 45])
mz(GM, 1, na(GM, (20.3, -78, 1525.6)), [(23.4, -73, 1525), (25.6, -67, 1524)], MG, [(29, -60, 1525), (36, -46, 1525), (43, -30, 1518)], (.75, .65, .5, .38), od=GM); mz(GM, 2, na(GM, (15.4, -68, 1529)), [], MG, [(8, -62, 1533), (4, -50, 1540), (3, -34, 1537), (3, -24, 1526)], (.6, .55, .5, .38), od=GM)
mz(GM, 3, na(GM, (27.6, -62, 1525), 1), [], MG, [(26, -56, 1530), (19.6, -46, 1532), (24.6, -36, 1529), (21.6, -24, 1520)], (.55, .5, .38), od=GM)
# t. dolna przednia: z dolnego odcinka podstawnej, na dolnym brzegu mostu, pętla przy przewodzie słuchowym, przednia część powierzchni dolnej
AI = [tuple(p) for p in baza_os('FJ1656M', (-1, -88, 1508))[4::4]]
mz(DP, 0, B_(1510.4), [(3.2, -89.6, 1508.6), (7.4, -87.2, 1506.6), (11.4, -83.4, 1505.6), (15, -78.6, 1505.8), (18.4, -73.6, 1507.6), (22, -70.6, 1509.2), (25.4, -68.4, 1508)], MD, [(29, -64, 1505), (36, -58, 1500), (42, -48, 1498)], (.75, .7, .65, .55, .38), widok=[30, -35])
mz(DP, 1, na(DP, (26, -67.5, 1507.6)), [], MD, [(28, -62, 1501), (26, -54, 1493)], (.5, .42, .35), od=DP); mz(DP, 2, na(DP, (33, -61, 1503)), [], MD, [(41, -56, 1507), (49, -46, 1508)], (.45, .4, .35), od=DP)
# t. dolna tylna: najsilniejsza gałąź kręgowej; dokoła rdzenia przedłużonego między korzeniami X i XI, pętla przy migdałku, gałąź przyśrodkowa i boczna
VD = na(KR, (12.7, -67, 1493.8))
mz(DT, 0, VD, [(14.6, -64.6, 1496), (14.4, -60.4, 1497.4), (12.2, -57, 1495), (10.4, -55, 1490.6), (9.6, -51.4, 1487.2), (9.4, -46.4, 1487)], MD, [(9, -41, 1490), (7, -30, 1495), (6, -20, 1506), (8, -13, 1516)], (1.05, 1., .95, .85, .7, .55, .38), widok=[150, -20])
mz(DT, 1, na(DT, (9.5, -47, 1487)), [], MD, [(15, -44, 1488), (28, -42, 1490), (40, -36, 1495), (50, -32, 1507)], (.85, .75, .6, .38), od=DT); mz(DT, 2, na(DT, (26, -42, 1489.5), 1), [], MD, [(30, -34, 1493), (32, -22, 1503)], (.55, .5, .36), od=DT)
mz(DT, 3, na(DT, (15, -44.4, 1487.6), 1), [(16.2, -43.6, 1487.5), (17.4, -41.4, 1488)], MD, [(18.6, -36, 1490), (20, -24, 1500), (22, -15, 1510)], (.55, .5, .36), od=DT); mz(DT, 4, na(DT, (18, -43.6, 1488), 1), [], MD, [(24, -52, 1491), (32, -54, 1496)], (.5, .42, .35), od=DT)
dod(DT, [na(DT, (10.6, -55.2, 1491)), (7.6, -55.6, 1494), (4.6, -57, 1498), (2.4, -59.4, 1503)], (.42, .35), 5, od=DT, p=4)      # do splotu naczyniówkowego komory IV
for q, (i, a, n, M) in enumerate([(GM, 0, 2, MG), (GM, 1, 3, MG), (GM, 3, 2, MG), (DP, 0, 2, MD), (DT, 0, 2, MD), (DT, 1, 3, MD), (DT, 2, 1, MD), (DT, 3, 2, MD)]): galazki(i, a, M, 20+q*4, n, 8.5, .38, .55, q+1)
# gałęzie do mostu: 5 par, pod kątem prostym, po powierzchni mostu
MO = Mapa(['most'], (0, -76, 1516.5), (0, -1, 0), dal=40, st=2.5, sig=3, moc=.2, amax=110)
for i, (z, dl) in enumerate([(1512.2, 25), (1517.2, 62), (1519.2, 45), (1521.3, 76), (1523.4, 52)]):
    s = B_(z); w = np.radians(np.linspace(9, dl, 9)); zz = z+np.array([0, .3, .5, .4, .2, .1, .3, .6, .9])*(1 if i % 2 else -1)-np.linspace(0, .9, 9); P = MO.poloz(np.stack([20*np.sin(w), -76-20*np.cos(w), 1516.5+(zz-1516.5)*20/np.hypot(20, 0)], 1), .25); dod(GP, lagodz(np.vstack([[s], [(1.7, (s[1]+P[0, 1])/2-.3, z)], P[1:]]), 30, .8), (.45, .35), i+1, p=3 if i in(1, 3) else 4, krok=1.2, **(dict(widok=[20, -25]) if i == 1 else {}))
# t. błędnika: wprost ze środkowej części t. podstawnej (jak w drzewie; Bochenek s. 307 dopuszcza też t. dolną przednią móżdżku), bokiem mostu, z n. przedsionkowo-ślimakowym do przewodu słuchowego wewnętrznego (otwór ≈ 23, −78, 1508,5)
_s = B_(1515); _w = np.radians(np.linspace(9, 66, 10)); _z = np.linspace(1515, 1510.4, 10); _P = MO.poloz(np.stack([20*np.sin(_w), -76-20*np.cos(_w), 1516.5+(_z-1516.5)*20/np.hypot(20, 0)], 1), .3)
dod(BL, lagodz(krzywa(np.vstack([[_s], [(1.7, (_s[1]+_P[0, 1])/2-.3, 1514.9)], _P[1:], [(21, -79.4, 1508.9), (23.6, -78.2, 1508.6), (26.4, -80.6, 1508.6), (29.4, -82.6, 1508.4)]]), .8), 30, .8), (.45, .4, .35), w_kosci=True, p=3, krok=1.2, widok=[20, -20])
dod(BL, [na(BL, (27.2, -81.2, 1508.6)), (30, -84.6, 1507.6), (31.6, -86.4, 1506.4), (33.6, -86.8, 1505.4), (35, -85.8, 1504.6)], (.35, .35), 1, od=BL, w_kosci=True, p=4); dod(BL, [na(BL, (28.6, -82.1, 1508.4)), (32, -81.6, 1509.2), (35, -80.4, 1509.8), (37.4, -78.6, 1509)], (.35, .35), 2, od=BL, w_kosci=True, p=4)
