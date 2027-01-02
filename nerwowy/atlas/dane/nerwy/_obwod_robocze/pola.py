"""Pola nerwów skórnych i dermatomy na skórze postaci (lewa połowa). Każda granica to kilka punktów kontrolnych zaczepionych o nasz model (punkty kostne, fałdy, osie kończyn) i dobranych według opisu słownego – t. V, s. 19–29, 45–46, 49, 68–70, 75, 85, 91–103, 109–111, 114–115, 120–121, 126–138, 148–150, 154–160, 207–210. Żadna nie jest przerysowana z ryciny.
Kąt na kończynie: 0 – przód, 90 – strona boczna, 180 – tył, −90 – strona przyśrodkowa."""
import numpy as np
from scipy.interpolate import PchipInterpolator as Pch
def f(P):
    """gładka funkcja przez punkty (argument, wartość); poza zakresem – wartość końcowa"""
    P = sorted(P); a = np.array([p[0] for p in P], float); g = Pch(a, [p[1] for p in P]); return lambda x: g(np.clip(x, a[0], a[-1]))
# środki przekrojów kończyn na kolejnych wysokościach (z, x, y): z brył postaci
RAMIE = [(1340, 172, -70), (1300, 178, -72), (1250, 184, -68), (1200, 191, -61), (1150, 199, -57), (1100, 206, -58), (1050, 213, -62), (1000, 224, -68), (950, 232, -78), (900, 239, -90), (860, 246, -101), (820, 254, -112), (795, 262, -121)]
NOGA = [(860, 100, -82), (800, 98, -80), (750, 92, -78), (700, 86, -78), (600, 78, -80), (500, 72, -78), (400, 72, -74), (350, 77, -66), (300, 80, -60), (200, 78, -52), (100, 74, -52), (40, 74, -54), (0, 76, -58)]
def kat(p, os_):
    """kąt i promień wokół osi kończyny"""
    cx, cy = f([(z, x) for z, x, y in os_])(p[:, 2]), f([(z, y) for z, x, y in os_])(p[:, 2]); dx, dy = p[:, 0]-cx, -(p[:, 1]-cy); return np.degrees(np.arctan2(dx, dy)), np.hypot(dx, dy)
def miedzy(t, a, b):
    """czy kąt t leży w łuku od a do b (rosnąco, przez 180)"""
    return ((t-a) % 360) < ((b-a) % 360)
XR = f([(700, 205), (780, 205), (860, 190), (930, 168), (1000, 157), (1100, 156), (1150, 157), (1200, 155), (1240, 150), (1270, 150), (1300, 158), (1345, 170)])                    # przejście ramienia w tułów: dół pachowy, bruzda naramienna, wyrostek barkowy
# linia graniczna: guzowatość potyliczna – górno-boczny brzeg m. czworobocznego – wyrostek barkowy – łukiem ku dołowi przez środek grzebienia biodrowego – krętarz większy – koniec kości guzicznej (s. 20, 155)
XG = f([(1500, 58), (1465, 47), (1430, 46), (1400, 60), (1375, 92), (1355, 135), (1343, 165)]); XG2 = f([(1343, 165), (1325, 150), (1290, 124), (1240, 103), (1180, 92), (1100, 88), (1020, 95), (957, 108), (900, 124), (840, 140), (783, 150)])
ZG = f([(0, 788), (15, 790), (40, 778), (75, 766), (115, 768), (150, 783)])
YB = f([(1640, -92), (1560, -80), (1500, -62), (1440, -62), (1400, -58), (1350, -52), (1200, -70), (1000, -75), (900, -72), (780, -70)])                                                # przód od tyłu tułowia
def grzbiet(p):
    """obszar gałęzi grzbietowych: na tyle, po stronie przyśrodkowej linii granicznej"""
    x, y, z = p.T; tyl = y > YB(z); g = np.where(z > 1343, x < XG(z), x < XG2(z)) & tyl & (z < 1560); return g & ((z > 790) | (z > ZG(x)))
def nerwy(p, Hd):
    """nazwa pola dla każdego punktu p (n×3); Hd – cechy ręki i stopy z reka_stopa()"""
    x, y, z = p.T; L = np.full(len(p), 'galezie-skorne-przednie-nerwow-miedzyzebrowych', object); tyl = y > YB(z)
    u = lambda m, n: L.__setitem__(m, n)
    # ——— tułów (s. 91–95) ———
    xs = f([(1330, 60), (1250, 78), (1180, 80), (1100, 72), (1000, 70), (900, 66), (850, 60)])(z); u((x > xs) | tyl, 'galezie-skorne-boczne-piersiowe'); zb = f([(-240, 1172), (-150, 1150), (-60, 1185), (40, 1200)])(y); u(((x > xs) | tyl) & (z < zb), 'galezie-skorne-boczne-brzuszne')
    g = grzbiet(p); xm = f([(1400, 200), (1235, 200), (1205, 120), (1180, 60), (1130, 26), (1000, 22), (900, 16)])(z); u(g, 'galezie-skorne-boczne-galezi-grzbietowych'); u(g & (x < xm), 'galezie-skorne-przysrodkowe-galezi-grzbietowych')
    # ——— podbrzusze, okolica łonowa, biodro (s. 99–103, 148) ———
    zp = f([(0, 802), (18, 806), (75, 852), (128, 894), (160, 905)])(x); zh = f([(0, 872), (40, 880), (80, 900), (128, 925)])(x); przod = ~tyl
    u(przod & (z < zh) & (x < 128), 'nerw-biodrowo-podbrzuszny')
    grz = f([(-150, 880), (-138, 896), (-100, 940), (-61, 957), (-20, 945), (0, 915)])(y); biodro = (x > 95) & (z < grz) & (z > 740) & (x > XG2(z)-0*x); u(biodro, 'galaz-skorna-boczna-nerwu-biodrowo-podbrzusznego')
    # ——— pośladek (s. 22–23, 120, 148) ———
    pos = tyl & (z < f([(0, 935), (45, 915), (105, 955), (150, 940)])(x)) & (z > 700); u(pos & g, 'nerwy-skorne-gorne-posladkow'); sr = f([(925, 0), (907, 30), (880, 52), (840, 62), (800, 50), (770, 22)])(z); u(pos & (x < sr), 'nerwy-skorne-srodkowe-posladkow'); zd = f([(0, 790), (30, 802), (70, 815), (110, 812), (140, 800)])(x); u(pos & (z < zd) & (x < f([(850, 135), (790, 128), (740, 118)])(z)) & ~(x < sr-12), 'nerwy-skorne-dolne-posladkow')
    # ——— udo (s. 101–103, 109, 114, 120, 148) ———
    t, r = kat(p, NOGA); faldp = f([(-90, 742), (-150, 735), (180, 748), (150, 758), (120, 775), (90, 800), (60, 838), (30, 846), (0, 846), (-30, 826), (-60, 790)])(t); noga = (z < faldp) & (x > 6); fald = f([(0, 740), (40, 742), (90, 748), (140, 765)])(x)
    u(noga, 'galezie-skorne-przednie-nerwu-udowego'); tb1 = f([(860, 38), (800, 42), (700, 44), (500, 46), (430, 40), (395, 34)])(z); tb2 = f([(860, 160), (780, 142), (700, 136), (550, 130), (430, 122), (390, 112)])(z); tp = f([(760, -122), (700, -128), (600, -126), (500, -128), (420, -134), (330, -160)])(z)
    udo = noga & (z > 330); u(udo & miedzy(t, tb1, tb2), 'nerw-skorny-boczny-uda'); u(((x > 100) & (z < f([(-140, 868), (-90, 862), (-60, 848), (-20, 830)])(y)) & (z > 330) & miedzy(t, tb1, tb2)), 'nerw-skorny-boczny-uda'); u((z < fald) & (z > 330) & tyl & miedzy(t, tb2, tp) | (z < fald) & (z > 330) & miedzy(t, tb2, tp), 'nerw-skorny-tylny-uda')
    u(udo & miedzy(t, f([(570, -118), (520, -128), (430, -134)])(z), f([(590, -112), (520, -72), (450, -66), (410, -70)])(z)) & (z < 590) & (z > 408), 'galaz-skorna-nerwu-zaslonowego')
    pf = noga & miedzy(t, f([(850, -34), (760, -26), (735, -8)])(z), f([(850, 36), (780, 26), (735, 10)])(z)) & (z > 735) & przod; u(pf, 'galaz-udowa-nerwu-plciowo-udowego')
    # ——— podudzie i stopa (s. 110–111, 126–138, 148–150) ———
    s1 = f([(420, 10), (395, 14), (360, 12), (330, 2), (250, 2), (150, 4), (60, -14), (20, -30), (-30, -52)])(z); s2 = f([(420, -118), (400, -124), (340, -136), (250, -142), (150, -138), (60, -120), (10, -108)])(z); pod = z < f([(-180, 330), (-150, 336), (-128, 400), (-100, 418), (-60, 428), (-20, 432), (10, 428), (40, 405), (80, 385), (120, 372), (150, 345), (180, 330)])(t)
    pod &= (x < 170) & (z < 440); u(pod, 'nerw-udowo-goleniowy'); u(pod & miedzy(t, s1, f([(420, 150), (340, 152), (250, 146), (150, 128)])(z)), 'nerw-skorny-boczny-lydki'); u(pod & miedzy(t, f([(340, 152), (250, 146), (150, 132), (100, 128)])(z), s2), 'nerw-skorny-przysrodkowy-lydki')
    u((z < f([(-60, 90), (0, 135), (40, 150), (90, 128), (120, 100)])(t)) & miedzy(t, s1, f([(160, 108), (60, 96), (10, 84), (-30, 78)])(z)), 'nerw-strzalkowy-powierzchowny'); u((z < f([(80, 40), (100, 96), (140, 138), (180, 142), (-150, 120), (-120, 60)])(t)) & miedzy(t, f([(160, 108), (60, 96), (10, 84), (-30, 78)])(z), f([(150, -158), (60, -160), (20, -165)])(z)), 'nerw-lydkowy')
    for n, m in Hd['stopa'].items(): u(m, n)
    # ——— narządy płciowe, krocze (s. 101–102, 143) ———
    plc = (x < 22) & (z > 690) & (z < 815) & (y < -118); u((x < f([(850, 34), (815, 42), (780, 34), (735, 12)])(z)) & (z < f([(0, 838), (20, 832), (45, 815)])(x)) & (z > 715) & przod & (y < -95), 'nerw-biodrowo-pachwinowy'); u(plc, 'nerw-biodrowo-pachwinowy'); u((x < f([(-125, 14), (-100, 24), (-60, 26), (-20, 16)])(y)) & (z < 778) & (z > 700) & (y > -130) & (y < -14), 'nerw-sromowy')
    # ——— bark i ramię (s. 28–29, 45–46, 68–70, 75, 85) ———
    ta, ra = kat(p, RAMIE); rek = (x > XR(z)) & (z < 1360)
    boc = (rek | (x > 140) & (z > 1240) & (z < 1360) & tyl & ~g); u(boc, 'nerw-skorny-boczny-ramienia'); u(rek & (z < f([(30, 1168), (60, 1178), (100, 1196), (140, 1215)])(ta)), 'nerw-skorny-tylny-ramienia')
    u(rek & (z < 1250) & miedzy(ta, f([(1260, 178), (1200, 150), (1100, 122), (1050, 112)])(z), f([(1260, -150), (1150, -140), (1040, -150)])(z)), 'nerw-skorny-tylny-ramienia'); u(rek & (z < f([(30, 1168), (60, 1178), (100, 1196), (140, 1215)])(ta)) & (z > 1050) & (ta > 28) & (ta < 160), 'nerw-skorny-tylny-ramienia')
    u(rek & miedzy(ta, f([(1280, -165), (1200, -150), (1040, -150)])(z), f([(1290, -30), (1230, 4), (1180, 12), (1100, 20)])(z)) & (z > 1050), 'nerw-skorny-przysrodkowy-ramienia')
    dp = np.hypot(np.hypot((x-158)/30, (y+58)/44), (z-1165)/72); u((dp < 1) & miedzy(ta, -178, -28) & (z > 1108), 'nerw-miedzyzebrowo-ramienny')
    u(rek & (z < f([(-150, 1085), (-100, 1118), (-60, 1150), (0, 1178), (40, 1165)])(ta)) & miedzy(ta, f([(1120, -150), (1000, -158), (900, -166), (800, -168)])(z), f([(1180, 32), (1100, 26), (1040, 6), (900, 2), (800, 0)])(z)), 'nerw-skorny-przysrodkowy-przedramienia')
    lok = rek & (z < f([(20, 1052), (60, 1066), (100, 1078), (140, 1062)])(ta)); u(lok & miedzy(ta, f([(1080, 32), (1040, 6), (900, 2), (800, 0)])(z), f([(1080, 92), (1000, 104), (900, 112), (800, 104)])(z)), 'nerw-skorny-boczny-przedramienia')
    u(rek & (z < f([(90, 1120), (120, 1130), (150, 1092), (180, 1062), (-160, 1050)])(ta)) & miedzy(ta, f([(1130, 88), (1080, 92), (1000, 104), (900, 112), (800, 104)])(z), f([(1130, 150), (1060, 195), (1000, 202), (900, 194), (800, 192)])(z)), 'nerw-skorny-tylny-przedramienia')
    for n, m in Hd['reka'].items(): u(m, n)
    # ——— szyja i nn. nadobojczykowe (s. 28–29) ———
    zn = f([(0, 1322), (60, 1312), (110, 1306), (150, 1304), (200, 1318)])(x); nad = (z > np.where(tyl, 1300, zn)) & ~g & (z < 1470) & ((x < 166) | (z > f([(-140, 1316), (-100, 1322), (-60, 1326), (0, 1318)])(y))); u(nad, 'nerwy-nadobojczykowe')
    zs = f([(-150, 1372), (-120, 1378), (-90, 1400), (-70, 1422), (-55, 1436), (-30, 1430)])(y); u((z > zs) & ~g & (x < 95) & (z > 1365), 'nerw-poprzeczny-szyi')
    # ——— głowa (s. 26–28, 207–210): linia szczytowo-uszno-bródkowa; ucho przy (63, −88, 1502) ———
    zu = f([(-190, 1424), (-160, 1427), (-130, 1441), (-112, 1457), (-100, 1476), (-92, 1490)])(y); yl = f([(1470, -96), (1500, -92), (1540, -90), (1600, -92), (1645, -94)])(z); tw = np.where(z > 1490, y < yl, (z > zu) & (y < -91)); gl = z > 1395
    u(gl & ~tw & ~g & (z > 1455) & (y > -88), 'nerw-potyliczny-mniejszy'); u(gl & ~tw & (z > 1488) & (y > yl), 'nerw-potyliczny-mniejszy'); u(gl & ~tw & (z > 1478) & (y > yl) & (x < f([(1645, 60), (1600, 58), (1540, 50), (1500, 44), (1470, 40)])(z)), 'nerw-potyliczny-wiekszy')
    u(gl & ~tw & (x < 26) & (z < f([(0, 1522), (14, 1512), (26, 1490)])(x)) & (z > 1440) & (y > -60), 'nerw-potyliczny-trzeci')
    u(gl & ~tw & (z < f([(-110, 1478), (-95, 1496), (-80, 1500), (-60, 1486), (-48, 1470)])(y)) & (z > f([(-140, 1452), (-115, 1436), (-90, 1430), (-60, 1452), (-48, 1462)])(y)) & (y < f([(1440, -62), (1470, -56), (1500, -66)])(z)) & (x > 30), 'nerw-uszny-wielki')
    u(tw, 'pole-skory-nerwu-ocznego'); v2g = f([(-190, 1512), (-172, 1516), (-160, 1522), (-150, 1526), (-138, 1530), (-128, 1546), (-116, 1562), (-108, 1568)])(y); v2d = f([(-190, 1470), (-165, 1470), (-150, 1472), (-138, 1484), (-126, 1512), (-116, 1540), (-108, 1568)])(y); nos = (x < f([(1550, 5), (1525, 13), (1505, 13), (1494, 9)])(z)) & (z > 1493)
    u(tw & (z < v2g) & ~nos, 'pole-skory-nerwu-szczekowego'); u(tw & (z < v2d) & (y < -100) & ~nos, 'pole-skory-nerwu-zuchwowego'); u(tw & (y > f([(1470, -190), (1484, -138), (1512, -126), (1540, -116), (1568, -108), (1600, -100), (1625, -93)])(z)) & (z < 1625), 'pole-skory-nerwu-zuchwowego'); u((x > 50) & (np.hypot((y+83.5)/10, (z-1503)/15) < 1), 'galaz-uszna-nerwu-blednego')
    return L
# ——— ręka i stopa: osie kości palców ———
def _osie():
    from cialo import siatka
    W = {}
    def os_(i):
        v = np.asarray(siatka(i)[0], float); c = v.mean(0); a = np.linalg.svd(v-c, full_matrices=False)[2][0]; s = (v-c)@a; return c+a*np.percentile(s, 2), c+a*np.percentile(s, 98)
    for co, sr in (('reki', 'srodrecza'), ('stopy', 'srodstopia')):
        for i in range(1, 6):
            L = [os_(f'kosc-{sr}-{i}')]+[os_(f'paliczek-{co}-{n}-{i}') for n in ('blizszy', 'srodkowy', 'dalszy') if not (n == 'srodkowy' and i == 1)]; pocz = np.array([255, -112, 800.]) if co == 'reki' else np.array([70, -60, -20.]); K = []
            for a, b in L: K.append((a, b) if np.linalg.norm(a-pocz) < np.linalg.norm(b-pocz) else (b, a))
            W[co, i] = K
    return W
def _najblizej(p, K):
    """dla każdego punktu: odległość od łańcucha kości, numer kości, punkt osi, kierunek osi"""
    D = np.full(len(p), 1e9); nr = np.zeros(len(p), int); Q = np.zeros_like(p); A = np.zeros_like(p)
    for i, (a, b) in enumerate(K): k = b-a; u = np.clip((p-a)@k/(k@k), 0, 1); q = a+u[:, None]*k; d = np.linalg.norm(p-q, axis=1); m = d < D; D[m], nr[m], Q[m], A[m] = d[m], i, q[m], k/np.linalg.norm(k)
    return D, nr, Q, A
def reka_stopa(p, n):
    """maski pól na ręce i stopie; p – punkty, n – normalne. Palec V i połowa IV od strony dłoni – n. łokciowy, na grzbiecie granica w osi palca III; końce palców II–IV także od grzbietu – nerwy dłoniowe (s. 60, 66, 80, 85); stopa: s. 128–138, 148–150"""
    O = _osie(); W = {}; x, y, z = p.T
    for co in ('reki', 'stopy'):
        r = co == 'reki'; tu = (x > 214) & (z < 822) & (z > 600) if r else (z < 12) & (x > 20); P = p[tu]; N = n[tu]; R = [_najblizej(P, O[co, i]) for i in range(1, 6)]; D = np.stack([q[0] for q in R], 1); pal = D.argmin(1)+1; ix = np.arange(len(P)); nr = np.stack([q[1] for q in R], 1)[ix, pal-1]; Q = np.stack([q[2] for q in R], 1)[ix, pal-1]; A = np.stack([q[3] for q in R], 1)[ix, pal-1]; ost = np.where(pal == 1, 2, 3)
        gd = np.tile(np.array([-.05, .93, .30]) if r else np.array([.12, -.12, .98]), (len(P), 1))                   # kierunek grzbietowy
        if r: gd[pal == 1] = np.array([.80, .52, .30])
        gd -= A*np.einsum('ij,ij->i', gd, A)[:, None]; gd /= np.linalg.norm(gd, axis=1)[:, None]; bo = np.cross(A, gd); bo *= np.where(bo[:, 0] < 0, -1, 1)[:, None]; d = np.einsum('ij,ij->i', P-Q, gd); b = np.einsum('ij,ij->i', P-Q, bo)      # d – ku grzbietowi, b – ku stronie bocznej (kciuka albo małego palca stopy)
        for i in range(1, 6):                                                       # środek palca liczony ze skóry, nie z kości
            for k in range(1, 4):
                m = (pal == i) & (nr == k)
                if m.sum() > 20: b[m] -= np.percentile(b[m], [3, 97]).mean()
        S = {}
        if r:
            grz = d > np.where(nr == 0, 1.5, 1.0); lok = (pal == 5) | (pal == 4) & (b < 0); lokg = (pal > 3) | (pal == 3) & (b < 0); kon = (nr >= 2) & (pal > 1) & (pal < 5)
            zd = f([(215, 804), (236, 802), (262, 800), (278, 796), (300, 782)])(P[:, 0]); zg = f([(215, 806), (250, 812), (280, 812), (300, 806)])(P[:, 0]); dl = ~grz & (P[:, 2] < zd) | (nr > 0) & ~grz; gb = grz & (P[:, 2] < zg)
            S['nerw-posrodkowy'] = dl & ~lok | gb & kon & ((pal < 4) | (b >= 0)); S['nerw-lokciowy'] = dl & lok | gb & kon & (pal == 4) & (b < 0); gb &= ~kon; S['galaz-powierzchowna-nerwu-promieniowego'] = gb & ~lokg; S['galaz-grzbietowa-reki'] = gb & lokg
        else:
            pod = (N[:, 2] < -.22) & (P[:, 2] < f([(-230, -46), (-150, -50), (-110, -48), (-60, -46), (0, -50)])(P[:, 1])) | (nr > 0) & (d < -.5) | (nr == ost) & (N[:, 1] < -.2); pie = P[:, 1] > -62; mm = (pal > 4) | (pal == 4) & (b > 0); mm = np.where(nr == 0, P[:, 0] > f([(-185, 147), (-165, 137), (-125, 119), (-95, 99), (-60, 79)])(P[:, 1]), mm)
            S['nerw-strzalkowy-powierzchowny'] = ~pod & (P[:, 1] < -92) & (P[:, 2] < 5)
            S['nerw-lydkowy'] = ~pod & ((P[:, 0] > f([(-190, 158), (-165, 152), (-130, 132), (-100, 112), (-70, 92), (-40, 74), (-10, 66)])(P[:, 1])) & (P[:, 1] > -186)) & (P[:, 2] < 8)
            S['nerw-udowo-goleniowy'] = ~pod & (P[:, 0] < f([(-150, 72), (-120, 66), (-90, 62), (-62, 52)])(P[:, 1])) & (P[:, 1] > -150) & (P[:, 1] < -56) & (P[:, 2] > -46)
            S['nerw-strzalkowy-gleboki'] = ~pod & (P[:, 1] < f([(80, -190), (98, -172), (108, -166), (118, -172), (135, -190)])(P[:, 0])) & ((pal == 1) & (b > 0) | (pal == 2) & (b < 0)) & (nr != ost)
            S['galezie-pietowe-przysrodkowe'] = (P[:, 1] > -66) & (P[:, 2] < f([(20, 12), (50, -2), (66, -22), (80, -48)])(P[:, 0])) & ((P[:, 0] < 74) | pod) & ((P[:, 2] < -20) | (P[:, 1] > -50)); S['nerw-podeszwowy-przysrodkowy'] = pod & ~pie & ~mm; S['nerw-podeszwowy-boczny'] = pod & ~pie & mm
        G = {}
        for k, m in S.items(): M = np.zeros(len(p), bool); M[np.nonzero(tu)[0][m]] = True; G[k] = M
        W[{'reki': 'reka', 'stopy': 'stopa'}[co]] = G
    return W

# ——— dermatomy (s. 94, 155–160): pasy tułowia opadają na brzuchu ku przodowi, Th10 – na wysokości pępka; na kończynie górnej C5 bok ramienia, C6 promieniowa strona przedramienia, C7 promieniowa strona ręki, C8 środek ręki, Th1 łokciowa strona ręki z palcem V i przedramienia, Th2 przyśrodkowa strona ramienia; na dolnej L2–L4 strona prostowników uda i klin do kostki przyśrodkowej, L5–S3 strona zginaczy ———
SEG = ['C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'C8']+[f'Th{i}' for i in range(1, 13)]+[f'L{i}' for i in range(1, 6)]+[f'S{i}' for i in range(1, 6)]
# granice pasów tułowia: (od góry) wysokość w linii pośrodkowej z przodu, na boku i z tyłu
PASY = [('Th2', 1290, 1300, 1344), ('Th3', 1268, 1274, 1318), ('Th4', 1246, 1246, 1290), ('Th5', 1212, 1216, 1262), ('Th6', 1178, 1186, 1234), ('Th7', 1144, 1156, 1206), ('Th8', 1110, 1126, 1178), ('Th9', 1076, 1096, 1150), ('Th10', 1038, 1064, 1120), ('Th11', 972, 1028, 1090), ('Th12', 928, 990, 1058), ('L1', 874, 948, 1026), ('L2', 700, 905, 994), ('L3', 560, 868, 966)]
def poziom(p, P):
    """wysokość granicy pasa w miejscu p: przód – bok – tył, gładko dokoła tułowia"""
    a = np.degrees(np.arctan2(p[:, 0]+.65, -(p[:, 1]+88))); return np.interp(a, *zip(*[(0, 0), (35, .10), (62, .45), (90, .92), (105, 1.02), (120, 1.18), (145, 1.62), (165, 1.92), (180, 2)])) if P is None else np.interp(np.interp(a, [0, 35, 62, 90, 105, 120, 145, 165, 180], [0, .10, .45, .92, 1.02, 1.18, 1.62, 1.92, 2]), [0, 1, 2], P)
def dermatomy(p, n, Hd):
    x, y, z = p.T; L = np.full(len(p), 'C3', object); u = lambda m, k: L.__setitem__(m, k); tyl = y > YB(z)
    for k, a, b, c in PASY: u(z < poziom(p, (a, b, c)), k)
    # szyja, kark i bark
    zc4 = f([(-150, 1338), (-125, 1346), (-95, 1376), (-65, 1414), (-40, 1436), (-20, 1442)])(y); u((z < zc4) & (z > poziom(p, (1290, 1308, 1392))), 'C4')
    kar = tyl & (z < poziom(p, (1290, 1300, 1392))) & (z > poziom(p, (1290, 1300, 1344)))
    lim = f([(1392, 78), (1378, 62), (1364, 52), (1344, 104)])(z); u(kar, 'C4'); u(kar & (x < f([(1394, 70), (1376, 78), (1366, 60)])(z)) & (z > poziom(p, (1290, 1300, 1378))), 'C5'); u(kar & (x < f([(1382, 60), (1364, 84), (1352, 70)])(z)) & (z < poziom(p, (1290, 1300, 1378))) & (z > poziom(p, (1290, 1300, 1363))), 'C6'); u(kar & (x < 116) & (z < poziom(p, (1290, 1296, 1363))), 'Th1')
    # ramię, przedramię, ręka
    ta, ra = kat(p, RAMIE); rek = (x > XR(z)) & (z < 1322); bark = (z > f([(-140, 1312), (-100, 1318), (-60, 1322), (0, 1312)])(y)); u((x > XR(z)) & (z < 1372) & bark, 'C4'); ram = rek & ~bark; u(ram, 'C5')
    p1 = f([(1290, 12), (1200, 16), (1130, 26), (1080, 44), (1050, 58)])(z); u(ram & miedzy(ta, f([(1290, 176), (1200, 188), (1120, 178), (1060, 158)])(z), p1), 'Th1'); u(ram & miedzy(ta, f([(1290, 176), (1200, 188), (1120, 178), (1060, 158)])(z), f([(1290, -22), (1200, -22), (1130, -38), (1070, -62)])(z)) & (z > f([(-150, 1032), (-60, 1066), (20, 1090), (150, 1040)])(ta)), 'Th2')
    pr = ram & (z < f([(20, 1040), (45, 1072), (90, 1092), (130, 1078), (165, 1052)])(ta)); u(pr & miedzy(ta, f([(1080, 40), (1000, 22), (900, 10), (830, 8)])(z), f([(1080, 150), (1000, 160), (900, 168), (830, 172)])(z)), 'C6')
    O = _osie(); tu = (x > 214) & (z < 846); P = p[tu]; D = np.stack([_najblizej(P, O['reki', i])[0] for i in range(1, 6)], 1); pal = D.argmin(1)+1; zg = f([(218, 806), (240, 822), (256, 838), (272, 820), (296, 806)])(P[:, 0]); k = np.where(pal < 3, 'C7', np.where(pal < 5, 'C8', 'Th1')); m = P[:, 2] < zg; q = L[tu]; q[m] = k[m]; L[tu] = q
    # udo i podudzie
    t, r = kat(p, NOGA); fald = f([(-90, 742), (-150, 735), (180, 748), (150, 758), (120, 790), (90, 868), (60, 872), (30, 850), (0, 824), (-30, 790), (-60, 750)])(t); noga = (x > 4) & (x < 190) & (z < 900)
    l12 = f([(-90, 712), (-60, 722), (-30, 764), (0, 806), (35, 846), (70, 884), (95, 905)])(t); l23 = f([(-110, 622), (-60, 640), (-20, 676), (20, 728), (55, 790), (80, 840), (100, 872)])(t); l34 = f([(-130, 432), (-100, 440), (-50, 462), (0, 478), (40, 510), (75, 566), (105, 610), (125, 560)])(t); prz = miedzy(t, -150, 118) | (z < 740)
    u(noga & prz & ~tyl & (z < l12), 'L2'); u(noga & prz & (z < l23) & ((~tyl) | (z < 860)), 'L3'); u(noga & prz & (z < l34), 'L4')
    # pośladek: łuki wokół końca kości guzicznej, ucięte na linii osiowej; dalej S2 na tył uda, L3 bokiem
    ro = np.hypot(x, z-795); fi = np.degrees(np.arctan2(x, z-795)); pos = tyl & (z < poziom(p, (560, 868, 966))) & (z > 640); u(pos, 'L3'); l3 = (x < f([(940, 40), (905, 84), (880, 108), (840, 122), (790, 128), (740, 128)])(z)); u(pos & l3 & (z < 936), 'S2')
    sek = pos & (fi < 54) & (z > 795); u(sek & (ro < 145), 'L4'); u(sek & (ro < 122), 'L5'); u(sek & (ro < 100), 'S1'); u(sek & (ro < 82), 'S2'); u(pos & l3 & (ro < 64) & (z > 760), 'S3'); u((z < 800) & (z > 660) & (x < f([(800, 60), (770, 46), (730, 34), (660, 22)])(z)) & (y > -112), 'S3'); u((np.hypot(x, z-778) < 40) & (y > -60) & (z < 830), 'S4'); u((np.hypot(x, z-792) < 20) & (y > -45), 'S5')
    u(noga & (z < 762) & miedzy(t, f([(760, 128), (600, 124), (480, 122), (400, 128)])(z), f([(760, -140), (650, -130), (500, -134), (420, -142)])(z)) & ~((z > 660) & (x < f([(800, 60), (770, 46), (730, 34), (660, 22)])(z))), 'S2')
    pod = (z < f([(60, 400), (100, 412), (140, 430), (180, 330), (-140, 420)])(t)) & (x < 170); b45 = f([(410, 72), (330, 44), (250, 16), (150, 2), (60, -16), (0, -34)])(z); b51 = f([(410, 100), (330, 96), (250, 92), (150, 96), (60, 100), (0, 104)])(z); b12 = f([(400, 128), (330, 132), (250, 140), (150, 160), (80, 178), (30, 190)])(z); b24 = f([(420, -142), (330, -146), (200, -148), (100, -140), (30, -128)])(z)
    u((z < 412) & (x < 170) & miedzy(t, b24, b45), 'L4'); u((z < 412) & (x < 170) & miedzy(t, b45, b51), 'L5'); u((z < 412) & (x < 170) & miedzy(t, b51, b12), 'S1'); u((z < 412) & (x < 170) & miedzy(t, b12, b24), 'S2')
    # stopa: grzbiet i strona palucha – L5, brzeg boczny z palcem małym – S1, pięta – S1 i S2, brzeg przyśrodkowy – L4
    st = z < 14; bl = f([(-230, 142), (-190, 138), (-150, 126), (-110, 108), (-70, 92), (-40, 78), (-10, 68)])(y); bp = f([(-190, 80), (-150, 78), (-110, 64), (-60, 50)])(y); u(st & (x < 180), 'L5'); u(st & (x > bl) & (x < 190), 'S1'); u(st & (y > -62) & (x < 190), 'S1'); u(st & (y > -50) & (x < f([(-50, 66), (-10, 66)])(y)), 'S2'); u(st & (x < bp) & (y > -168) & (y < -52) & (z > -50), 'L4')
    # krocze i narządy płciowe
    u((x < 26) & (z > 690) & (z < 815) & (y < -112), 'L1'); u(~tyl & (z < 860) & (z > 712) & (z > l12) & (x < 96) & (y < -90), 'L1')
    # głowa: twarz (n. trójdzielny) bez dermatomu, C2 za linią szczytowo-uszno-bródkową
    tw = twarz(p); u((z > f([(-110, 1490), (-80, 1488), (-40, 1500), (20, 1504)])(y)), 'C2'); u(tw, '_twarz'); return L
def twarz(p):
    x, y, z = p.T; zu = f([(-190, 1424), (-160, 1427), (-130, 1441), (-112, 1457), (-100, 1476), (-92, 1490)])(y); yl = f([(1470, -96), (1500, -92), (1540, -90), (1600, -92), (1645, -94)])(z); return (z > 1395) & np.where(z > 1490, y < yl, (z > zu) & (y < -91))
