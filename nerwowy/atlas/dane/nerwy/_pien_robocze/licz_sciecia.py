#!/usr/bin/env python3
"""Pień ścięty od tyłu do warstwy jąder → bryly/pien_sciecia.npz (kilkanaście sekund). Uruchamia się po licz_pien.py."""
from narzedzia_pnia import *
from scipy.interpolate import RBFInterpolator as RBF
from nerwy import zapisz_bryly
c = np.load(TU/'pien_pola.npz')['c'].astype('f4')/20
RUCH = [(1.6, -79.4, 1538), (.7, -78.4, 1540), (1.45, -77.6, 1532.2), (6.4, -75.7, 1516), (2.2, -71.5, 1512.3), (6.1, -77.9, 1507.8), (6.0, -66.4, 1488), (6.4, -69.2, 1494), (6.4, -72.6, 1500), (6.1, -74.8, 1504), (1.0, -60.4, 1488.5), (1.05, -62.4, 1493), (1.25, -66.7, 1498.5), (1.4, -69, 1503.6), (1.7, -61.0, 1493), (2.7, -64.9, 1498), (3.1, -67.6, 1502.4), (3.9, -69.6, 1505.4), (4.2, -71.6, 1508.6), (2.6, -65.2, 1483), (2.2, -63.6, 1477), (12, -72, 1490), (12, -76, 1500), (14, -82, 1510), (14, -80, 1522), (12, -80, 1532), (12, -82, 1542), (0, -76, 1524), (4, -76.5, 1524), (0, -61, 1468), (6, -62, 1468)]
CZUC = [(1.9, -58.5, 1486.5), (2.9, -60.9, 1492), (4.3, -65.0, 1498), (5.0, -68.6, 1503), (4.9, -58.4, 1465.5), (5.2, -59.8, 1474), (5.6, -60.9, 1482), (6.5, -62.4, 1489), (7.9, -65.4, 1495), (8.7, -68.6, 1501), (8.6, -71.6, 1508), (8.4, -73.2, 1512.6), (8.7, -74.6, 1516), (6.4, -75.7, 1516), (7.4, -74.4, 1519), (5.0, -74.6, 1523.4), (3.6, -73.9, 1529), (3.3, -73.6, 1536), (3.2, -75.2, 1542.6), (4.7, -69.2, 1505), (4.6, -70.6, 1509.4), (6.5, -72.0, 1512.5), (10.6, -68.4, 1502.8), (1, -65.4, 1498), (1, -69.2, 1506), (1, -70.4, 1512), (1, -73.5, 1522), (.6, -73, 1536), (.8, -57.4, 1488), (14, -74, 1512), (13, -74, 1530), (13, -76, 1540)]
from nerwy import wczytaj_bryly
J = wczytaj_bryly('pien_jadra', pelne=True)
SR = ['jądro nerwu podjęzykowego', 'jądro dwuznaczne', 'jądro nadrdzeniowe', 'jądro ruchowe nerwu trójdzielnego', 'jądro nerwu odwodzącego', 'jądro nerwu twarzowego', 'jądro główne nerwu okoruchowego', 'jądro nerwu bloczkowego', 'jądro dodatkowe nerwu okoruchowego', 'jądro ślinowe górne', 'jądro grzbietowe nerwu językowo-gardłowego', 'jądro grzbietowe nerwu błędnego']
SC = ['jądro pasma samotnego', 'jądro pasma rdzeniowego nerwu trójdzielnego', 'jądro czuciowe główne nerwu trójdzielnego', 'jądro pasma śródmózgowiowego nerwu trójdzielnego', 'jądro przedsionkowe przyśrodkowe', 'jądro przedsionkowe dolne', 'jądro przedsionkowe boczne', 'jądro przedsionkowe górne', 'jądro ślimakowe grzbietowe', 'jądro ruchowe nerwu trójdzielnego']
SD = ['jądro nerwu podjęzykowego', 'jądro grzbietowe nerwu błędnego', 'jądro grzbietowe nerwu językowo-gardłowego', 'jądro pasma samotnego', *SC[4:9], 'jądro nerwu odwodzącego', 'jądro poprzedzające nerwu podjęzykowego', 'jądro miejsca sinawego']
def kotwice(reczne, nazwy, ile=.3):
    """punkty, przez które ma przejść cięcie: ile mm pod tylnym brzegiem każdego jądra, co 1,2 mm wzdłuż; ręczne zostają tam, gdzie jąder nie ma"""
    L = []
    for k in nazwy:
        v = np.asarray(J[k]['v'], float)
        ile_ = ile+.4*abs(np.polyfit(v[:, 2], v[:, 1], 1)[0])*(np.ptp(v[:, 2]) > 3)                 # słup pochylony: plaster jądra ma tylny brzeg niżej, niż widać
        for h in np.arange(v[:, 2].min()+.35, v[:, 2].max(), 1.2):
            w = v[np.abs(v[:, 2]-h) < .45]
            if len(w) > 5: L.append((w[:, 0].mean()-X0, np.percentile(w[:, 1], 97)-ile_, h))
    L = np.array(L); r = np.array(reczne, float); d = cKDTree(L[:, [0, 2]]).query(r[:, [0, 2]])[0]; return np.concatenate([L, r[d > 1.8]])
def dopasuj(Y, nazwy, ile=.3):
    """w obrysie każdego jądra cięcie schodzi tuż pod jego tylny brzeg, więc widać także jądra leżące obok płytszych"""
    F = np.full(Y.shape, -1e3); X1, Z1 = x[:, 0, 0]-X0, z[0, 0]
    for k in nazwy:
        v = np.asarray(J[k]['v'], float)
        ile_ = ile+.4*abs(np.polyfit(v[:, 2], v[:, 1], 1)[0])*(np.ptp(v[:, 2]) > 3)
        for j in np.nonzero((Z1 > v[:, 2].min()) & (Z1 < v[:, 2].max()))[0]:
            w = v[np.abs(v[:, 2]-Z1[j]) < .4]
            if len(w) > 4: i = (X1 > w[:, 0].min()-X0-.1) & (X1 < w[:, 0].max()-X0+.1); F[i, j] = np.where(F[i, j] > -999, np.minimum(F[i, j], np.percentile(w[:, 1], 97)-ile_), np.percentile(w[:, 1], 97)-ile_)
    W2 = np.where(F > -999, F, Y); return lus2(W2)
lus2 = lambda a: nd.gaussian_filter(np.concatenate([a[::-1], a]), 1.1)[len(a):]
B = {}
for nz, A, dr in (('ruch', RUCH, -.06), ('czucie', CZUC, -.2)):
    A = kotwice(A, SR if nz == 'ruch' else SC); dr = 0; f = RBF(A[:, [0, 2]], A[:, 1]-dr, kernel='thin_plate_spline', smoothing=.5); GX, GZ = np.meshgrid(x[:, 0, 0]-X0, z[0, 0], indexing='ij'); Y = f(np.c_[GX.ravel(), GZ.ravel()]).reshape(GX.shape); Y = dopasuj(Y, SR if nz == 'ruch' else SC); fal = nd.gaussian_filter(np.random.default_rng(3).standard_normal(Y.shape), 3); Y += .05*fal/fal.std()
    s = np.minimum(c, (Y[:, None]-y)*.8); a, b = siatka(gs(s, .4), True); B[nz] = prosto(a, b, 15000); print(nz, len(B[nz][1]))
# płytko pod dnem komory czwartej (widok „co leży pod dnem”)
DNO = [(1.0, -60.4, 1488.5), (1.05, -62.4, 1493), (1.25, -66.7, 1498.5), (1.4, -69, 1503.6), (1.7, -61.0, 1493), (2.7, -64.9, 1498), (3.1, -67.6, 1502.4), (4.3, -65.4, 1498), (5.0, -68.9, 1503), (4.7, -69.4, 1505), (4.6, -70.8, 1509.4), (6.5, -71.8, 1512.5), (6.6, -66.6, 1499), (7.4, -70.7, 1506.8), (10.4, -67.0, 1502.8), (2.2, -71.5, 1512.3), (1.5, -69.9, 1506.4), (3.0, -74.6, 1520.6), (2.6, -75.2, 1525), (1, -74.4, 1520), (0, -61, 1470), (6, -62, 1486), (12, -70, 1492), (13, -73, 1512), (12, -74, 1526), (3, -74, 1534), (3, -75, 1542), (10, -77, 1540)]
A = kotwice(DNO, SD); f = RBF(A[:, [0, 2]], A[:, 1], kernel='thin_plate_spline', smoothing=.5); GX, GZ = np.meshgrid(x[:, 0, 0]-X0, z[0, 0], indexing='ij'); s = np.minimum(c, (dopasuj(f(np.c_[GX.ravel(), GZ.ravel()]).reshape(GX.shape), SD)[:, None]-y)*.8); a, b = siatka(gs(s, .4), True); B['dno'] = prosto(a, b, 13000)
# od strony przyśrodkowej: przez twór siatkowaty, miejsce sinawe, pole nakrywkowe i istotę czarną
A = np.array([(2.6, -74, 1500.4), (6.2, -70.4, 1491.6), (2.9, -74, 1518), (2.7, -75, 1523), (1.7, -88, 1538), (6.5, -90.5, 1538), (2.4, -83.5, 1540), (1.0, -78, 1536), (1.0, -78, 1527), (.9, -80.8, 1521), (.9, -76, 1522.6), (3, -90, 1515), (3, -90, 1524), (2, -82, 1506), (2, -79, 1497), (2.6, -66, 1476), (2.4, -62, 1466), (3, -60, 1488), (2, -68, 1535), (2, -68, 1541), (2, -71, 1510), (3.2, -66, 1498)]); f = RBF(A[:, 1:], A[:, 0]-.1, kernel='thin_plate_spline', smoothing=.8); GY, GZ = np.meshgrid(y[0, :, 0], z[0, 0], indexing='ij'); XC = np.clip(f(np.c_[GY.ravel(), GZ.ravel()]).reshape(GY.shape), .5, 9)
s = np.minimum(c, (x-XC[None])*.8); a, b = siatka(s, True); B['bok'] = prosto(a, b, 16000); fb = f
for nz, C, R in (('osrodek-wdechu', (-74.5, 1493.5), (2.4, 3.2)), ('osrodek-wydechu', (-69.5, 1497), (2.2, 3.4)), ('osrodki-krazenia', (-71.5, 1503.5), (3.6, 2.4)), ('osrodki-snu', (-81, 1533.5), (3.6, 7.5)), ('czesc-torujaca', (-77.5, 1518.5), (3.4, 7.0)), ('czesc-hamujaca', (-75.6, 1498.6), (1.9, 2.2)), ('osrodki-pokarm', (-76.4, 1509.5), (3.2, 2.0))):
    los = np.random.default_rng(len(nz)); fa = los.uniform(0, 6, 2); th = np.linspace(0, 2*np.pi, 48, endpoint=False); br = 1+.10*np.sin(3*th+fa[0])+.06*np.sin(5*th+fa[1]); rr = np.linspace(0, 1, 9)[1:]; q = np.concatenate([[C], np.concatenate([np.c_[C[0]+R[0]*r_*br*np.cos(th), C[1]+R[1]*r_*br*np.sin(th)] for r_ in rr])]); X_ = fb(q).clip(.5, 9)+X0-.16; vq = np.c_[X_, q]; i = np.arange(48); j = (i+1) % 48; tq = np.concatenate([np.c_[0*i, 1+i, 1+j]]+[np.concatenate([np.c_[1+48*k+i, 1+48*k+48+i, 1+48*k+48+j], np.c_[1+48*k+i, 1+48*k+48+j, 1+48*k+j]]) for k in range(7)]); nq = M.normalne(vq, tq)
    if nq[:, 0].mean() > 0: tq = tq[:, ::-1]; nq = -nq
    B['pole-'+nz] = W.przytnij(vq, tq, pole(c, vq+[.6, 0, 0]), nq, 0.)
A = np.array([(.7, -70, 1531), (.7, -71, 1542), (.8, -75, 1531), (.8, -76, 1542), (1.5, -78.6, 1534.5), (1.65, -80, 1541), (4.6, -84.6, 1540.2), (4.4, -84.4, 1535), (3.0, -84.4, 1531), (8.4, -90.6, 1538), (7.4, -90.6, 1534), (9, -91, 1543), (3, -84, 1525), (4, -90, 1526), (9.5, -95, 1538)]); f = RBF(A[:, 1:], A[:, 0]-.1, kernel='thin_plate_spline', smoothing=.4); XC = np.clip(f(np.c_[GY.ravel(), GZ.ravel()]).reshape(GY.shape), .4, 13); s = np.minimum(np.minimum(c, (x-XC[None])*.8), z-1525.5); a, b = siatka(s, True); B['srod'] = prosto(a, b, 11000)
# od przodu: bez piramid i podstawy mostu, przez wstęgi i oliwki
A = np.array([(1.0, -66.4, 1489), (1.0, -72.4, 1495), (1.15, -77.2, 1501), (2.4, -80.4, 1507), (4.4, -82.2, 1513), (6.6, -83, 1521), (9.0, -82, 1529), (11.2, -80, 1536), (13.0, -78.2, 1543), (7.9, -75.4, 1495.8), (7.4, -78.4, 1501), (7.4, -72, 1490.5), (8.0, -78.6, 1505), (11.0, -77.8, 1521.6), (8.8, -80, 1515), (15, -76, 1512), (16, -76, 1524), (16, -77, 1538), (0, -82, 1509), (0, -83, 1520), (0, -83.5, 1532), (0, -84, 1543), (5, -83, 1538), (0, -62.6, 1478), (7, -64, 1474), (0, -61, 1465), (6, -62, 1465)]); f = RBF(A[:, [0, 2]], A[:, 1]+.1, kernel='thin_plate_spline', smoothing=.6); GX, GZ = np.meshgrid(x[:, 0, 0]-X0, z[0, 0], indexing='ij'); s = np.minimum(c, (y-f(np.c_[GX.ravel(), GZ.ravel()]).reshape(GX.shape)[:, None])*.8); a, b = siatka(gs(s, .35), True); B['przod'] = prosto(a, b, 15000)
print({k: len(q[1]) for k, q in B.items()}); zapisz_bryly('pien_sciecia', B)
