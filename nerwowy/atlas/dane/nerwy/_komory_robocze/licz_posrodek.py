#!/usr/bin/env python3
"""Przekrój pośrodkowy mózgowia z otwartą komorą trzecią, wodociągiem i komorą czwartą (własny rysunek na kształtach brył ciała) → bryly/komory_posrodek.npz + komory_posrodek_obraz.webp.
Powierzchnie cięcia są płaskie i malowane; ściany komór to rzeźba: w każdym punkcie (y, z) głębokość pod płaszczyzną pośrodkową. Położenie tworów: bryły okolic międzymózgowia i pnia; układ ścian i zachyłków: t. IV, s. 267–272, 225–229.   python3 licz_posrodek.py [--podglad]"""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]
sys.path[:0] = [str(D), str(D/'_obwod_robocze'), str(D.parents[1]/'narzedzia')]
import numpy as np, scipy.ndimage as nd, trimesh, shapely as sh; from PIL import Image, ImageDraw
from scipy.interpolate import CubicSpline; from trimesh.ray.ray_pyembree import RayMeshIntersector
from malarz_ciecia import Ciecie, miks, kl, gst, wielokaty, trojkaty; from malarz import rgb; from nerwy import wczytaj_bryly; import mozgowie_tkanka as MT
from _bryly_wspolne import zapisz_tk, cien, zwrot
X0, PX, YP, ZD = -.65, .08, -8., 1461.5; MT.PX = PX                         # obraz: w prawo – ku przodowi (−y), w górę – z
C = Ciecie(126.4, 125., PX, 7); KS = C.ks; YY, ZZ = YP-C.X, C.Y+ZD; ia = lambda y, z: ((YP-np.asarray(y, float))/PX, (np.asarray(z, float)-ZD)/PX)
gl = lambda a, s: nd.gaussian_filter(np.asarray(a, 'f4'), s/PX); odl = lambda m: nd.distance_transform_edt(m).astype('f4')*PX
def krzywa(P, zamk=False, gest=14):
    P = np.array(P, float); P = np.r_[P, P[:1]] if zamk else P; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1)**.6)]; return CubicSpline(d, P, bc_type='periodic' if zamk else 'natural')(np.linspace(0, d[-1], gest*len(P)))
def pole(P, gladkie=True):
    Q = krzywa(P, True) if gladkie else np.array(P, float); a, b = ia(Q[:, 0], Q[:, 1]); I = Image.new('1', KS[::-1]); ImageDraw.Draw(I).polygon([(float(q), float(p)) for p, q in zip(a, b)], fill=1); return np.array(I)
def odleglosc(P, gladkie=True):
    """odległość od krzywej (mm) i położenie wzdłuż niej 0–1"""
    from scipy.spatial import cKDTree; Q = krzywa(P, gest=40) if gladkie else np.array(P, float); d, i = cKDTree(Q).query(np.stack([YY, ZZ], -1).reshape(-1, 2), workers=-1); return d.reshape(KS).astype('f4'), (i.reshape(KS)/len(Q)).astype('f4')
elipsa = lambda y, z, a, b, k=0.: (lambda c, s: np.hypot(((YY-y)*c+(ZZ-z)*s)/a, (-(YY-y)*s+(ZZ-z)*c)/b))(np.cos(np.radians(k)), np.sin(np.radians(k)))
def rzut(*B, dal=False, co=3):
    """głębokość (mm od płaszczyzny pośrodkowej) pierwszej albo najdalszej powierzchni brył"""
    V, T, o = [], [], 0
    for v, t in B: V.append(np.asarray(v, float)); T.append(np.asarray(t, int)+o); o += len(v)
    y, z = YY[::co, ::co], ZZ[::co, ::co]; R = RayMeshIntersector(trimesh.Trimesh(np.concatenate(V), np.concatenate(T), process=False)); l, i, _ = R.intersects_location(np.c_[np.full(y.size, X0-.6), y.ravel(), z.ravel()], np.tile([1., 0, 0], (y.size, 1)), multiple_hits=dal); D_ = np.full(y.size, -1. if dal else np.nan)
    if dal: np.maximum.at(D_, i, l[:, 0]-X0); D_[D_ < 0] = np.nan
    else: D_[i] = l[:, 0]-X0
    D_ = D_.reshape(y.shape); W = nd.zoom(np.nan_to_num(D_, nan=99.), co, order=0)[:KS[0], :KS[1]]; W = np.pad(W, [(0, KS[0]-W.shape[0]), (0, KS[1]-W.shape[1])], mode='edge'); W[W > 50] = np.nan; return W
def maska_siatki(v, t):
    """rzut płaskich trójkątów na obraz"""
    a, b = ia(v[:, 1], v[:, 2]); I = Image.new('1', KS[::-1]); R = ImageDraw.Draw(I); [R.polygon([(float(b[j]), float(a[j])) for j in q], fill=1) for q in t]; return np.array(I)
MI, PN, PD = (wczytaj_bryly(k, pelne=True) for k in ('miedzymozgowie', 'pien', 'mozgowie_podstawa')); s_ = lambda b: (b['v'], b['t'])

# ——— 1. rysunek: co gdzie leży na płaszczyźnie pośrodkowej ———
K3 = pole([(-98.9, 1557.6), (-95.6, 1560.6), (-90, 1562.2), (-84.5, 1562), (-79, 1559.4), (-75, 1555.8), (-71.2, 1553), (-67.2, 1551.5), (-66.5, 1550.8), (-68.6, 1550.1), (-70.8, 1549.8), (-72, 1548.8), (-71.3, 1547.9), (-69.2, 1547.4), (-68.7, 1546.9), (-70.8, 1546.7), (-73.4, 1546.8), (-75.4, 1546), (-75.9, 1544.6), (-75.5, 1543.2), (-77.4, 1543), (-78.8, 1544.7), (-83, 1545.6), (-88, 1545.5), (-92, 1544.8), (-94.6, 1543.4), (-97.2, 1542), (-99.3, 1539.6), (-101.3, 1536.8), (-102.6, 1534.9), (-103.1, 1535.6), (-102.5, 1538.6), (-101.9, 1541.2), (-103, 1543.2), (-105.4, 1542.9), (-107.7, 1541.9), (-109.1, 1541.1), (-109.3, 1541.9), (-108.3, 1545), (-107, 1548.6), (-105.8, 1551.3), (-104.2, 1551.7), (-102.3, 1552.2), (-101.3, 1554.2), (-100.2, 1556.4)])
WOD = odleglosc([(-76.6, 1543.6), (-75.6, 1540.4), (-74.3, 1536), (-73.3, 1532), (-72.7, 1528.5)])[0] < .95+.25*gst(1531, 1527.5, ZZ)
DNO4 = [(-74.9, 1531.5), (-74.4, 1526), (-73.6, 1521), (-72.3, 1516.5), (-70.8, 1512.5), (-69.7, 1509), (-69.3, 1505), (-68.6, 1501.5), (-66.6, 1498.6), (-63.4, 1496.6), (-60.4, 1495.2), (-58.6, 1494.3)]
PIEN = pole([*[(y+.0, z) for y, z in DNO4[::-1]], (-76.1, 1537), (-77.3, 1541.5), (-78, 1543.9), (-83, 1545.1), (-89, 1545), (-92.2, 1544), (-92.5, 1541.5), (-91.3, 1537), (-90.6, 1533.6), (-91.3, 1531.4), (-94, 1530.7), (-95.8, 1528.4), (-95.9, 1524), (-94.6, 1518), (-91.9, 1512), (-88.4, 1507), (-86, 1504.7), (-84.7, 1503), (-83.8, 1501), (-82.1, 1497), (-78.4, 1492), (-74, 1487.5), (-71.4, 1484), (-69, 1477.5), (-66.5, 1469.6), (-65.1, 1465.7), (-58, 1465.1), (-52.1, 1465.2), (-53.1, 1471), (-55.2, 1481), (-56.5, 1487), (-56.8, 1490.5), (-57.5, 1493)])
POKR = pole([(-75.2, 1543.4), (-74, 1539), (-72.9, 1534), (-72, 1530.4), (-70.6, 1529), (-68.8, 1529.2), (-67.5, 1530.8), (-67.1, 1533.4), (-68.6, 1536.1), (-67.3, 1538.3), (-67, 1541), (-68.2, 1543), (-70.4, 1544.1), (-73, 1544.4)]) & ~WOD
Zm = np.load(D/'bryly/mozdzek_przekroj.npz'); PLAC = ['jezyczek', 'placik-srodkowy', 'czub', 'spadzistosc', 'lisc', 'guz', 'piramida', 'czopek', 'grudka']; ms = lambda k: maska_siatki(Zm[k+'|v'], Zm[k+'|t']) if k+'|v' in Zm.files else np.zeros(KS, bool)
ZIA, DRO = {k: ms('ziarnista-'+k) for k in PLAC}, {k: ms('drobinowa-'+k) for k in PLAC}; BIE = ms('biel'); MOZ = nd.binary_fill_holes(nd.binary_closing(np.logical_or.reduce([*ZIA.values(), *DRO.values(), BIE, ms('dno')]), iterations=7)); MOZ &= ~pole([(-63.5, 1519.5), (-58, 1516.9), (-54.6, 1515.7), (-58, 1512.6), (-61.5, 1508), (-66, 1508), (-66, 1516)], False)          # wierzch komory czwartej wolny
ZG = (odleglosc([(-70.6, 1529.4), (-67.6, 1525), (-63.4, 1520.6), (-58.6, 1517.5), (-54.2, 1516)])[0] < .34) & ~MOZ & ~PIEN                                  # zasłona rdzeniowa górna
TK4 = (odleglosc([(-61.9, 1504.6), (-61.2, 1501.6), (-60.4, 1499), (-59.6, 1497.4)])[0] < .26) & ~MOZ & ~PIEN                                          # tkanka naczyniówkowa kończy się przed otworem pośrodkowym
K4 = pole([*DNO4, (-59.6, 1496.6), (-60.4, 1499), (-61.6, 1502.8), (-62, 1506), (-61.4, 1509.6), (-58, 1513), (-54.3, 1515.9), (-58.6, 1517.2), (-63.4, 1520.3), (-67.6, 1524.7), (-71, 1529.6), (-73, 1531.4)], False) & ~MOZ & ~PIEN & ~ZG & ~TK4
KO_ = rzut(s_(MI['pol-cialo-modzelowate'])); CM = gl(KO_ < .45, .55) > .5; CM = gl(nd.distance_transform_edt(~CM)*PX < .6, .3) > .5; SKL = gl((rzut(s_(MI['pol-sklepienie'])) < 1.5) | (odleglosc([(-70, 1566.6), (-76, 1568), (-84, 1567.8), (-90.5, 1566), (-96, 1562.3), (-99.6, 1558), (-101, 1554.2), (-101.3, 1552.6)])[0] < np.interp(-YY, [70, 80, 96, 101], [.9, 1.5, 1.5, 1.05])), .35) > .5; SKL &= ~CM
SP = pole([(-103.9, 1554.4), (-101.9, 1553.6), (-101.9, 1551.9), (-103.6, 1551.5), (-105.3, 1552), (-105.5, 1553.6)]); BK = (odleglosc([(-105.2, 1552.2), (-107.2, 1548.9), (-108.7, 1545.2), (-109.7, 1541.9), (-110, 1540.4)])[0] < .36)
SW = pole([(-101.5, 1542.3), (-102.9, 1543.0), (-105.3, 1542.3), (-108.2, 1541), (-110.1, 1539.2), (-110.3, 1537), (-108.6, 1535.9), (-106, 1536.9), (-103.4, 1538.9), (-101.8, 1540.8)]); PRZED, TYLN = (rzut(s_(MI[k])) < .5 for k in ('pol-plat-przedni', 'pol-plat-tylny')); PRZED, TYLN = gl(PRZED, .3) > .5, gl(TYLN, .3) > .5; TYLN &= ~PRZED
SZY = (odleglosc([(-103, 1535.2), (-103.6, 1532.6), (-103.9, 1530.2)])[0] < 1.0) & (ZZ < 1535.6) & ~PRZED & ~TYLN; SUT = elipsa(-95.9, 1540.3, 2.5, 2.3) < 1
DNO3 = (odl(~K3) < .62+.5*gst(-99, -92, YY)) & (ZZ < 1545) & (YY < -91.2) & ~K3 & ~SW & ~PIEN & ~SUT & ~BK; DNO3 = (gl(DNO3, .15) > .5) & ~K3
SU = elipsa(-70.5, 1548.75, 1.05, .78, 12) < 1; ST = pole([(-75.5, 1545.7), (-74.9, 1546.5), (-73.3, 1546.6), (-71.9, 1546), (-71.5, 1545), (-72.1, 1544.1), (-73.7, 1543.8), (-75.2, 1544.3)]); SZ = pole([(-70.9, 1547.3), (-69.6, 1547.9), (-67, 1547.5), (-63.4, 1545.5), (-60.6, 1542.9), (-60.1, 1541.3), (-61.6, 1540.8), (-64.9, 1542.2), (-68.1, 1544.2), (-70.3, 1545.7), (-71.2, 1546.3)]); ZSZ = pole([(-71.4, 1547.5), (-69.4, 1547.35), (-68.6, 1547.0), (-69.4, 1546.65), (-71.4, 1546.55)]); SZ = (SZ | (odleglosc([(-70.8, 1548.3), (-69.4, 1548), (-68.4, 1547.6)])[0] < .33) | (odleglosc([(-72, 1546), (-70.2, 1546), (-68.8, 1546)])[0] < .4)) & ~ZSZ & ~SU & ~ST; K3 |= ZSZ
ST &= ~K3; SU &= ~ZSZ; POKR &= ~ST; K3 &= ~(SP | SW | BK | PIEN | SKL | SU); SKL &= ~K3
ZR = elipsa(-90.4, 1554, 2.9, 2.15, 10) < 1                                                        # zrost międzywzgórzowy: w cięciu
# tkanka między sklepieniem a stropem komory: blaszki opony miękkiej z żyłami; z tyłu otwarta ku szczelinie nad szyszynką
VI = pole([(-99.6, 1556.9), (-98.4, 1559.9), (-95, 1563), (-90, 1565.2), (-84, 1565.2), (-78, 1562.8), (-73, 1559), (-68.5, 1555.3), (-64.8, 1552.9), (-64.2, 1551.4), (-66.5, 1550.4), (-72, 1553), (-80, 1559.6), (-88, 1561.9), (-96, 1560)]) & ~K3 & ~SKL & ~CM & ~SZ & ~SU
CYS = pole([(-80, 1563.6), (-72, 1566), (-66.5, 1562.5), (-62.5, 1556.5), (-61.4, 1552.8), (-62.4, 1550.6), (-64.6, 1550.9), (-73, 1558)]) & ~K3 & ~SKL & ~CM & ~SZ & ~SU; VI = VI | CYS          # z tyłu, pod płatem ciała modzelowatego: opona w zbiorniku żyły wielkiej mózgu
CIE = {'cialo-modzelowate': CM, 'sklepienie': SKL, 'spoidlo-przednie': SP, 'blaszka-krancowa': BK, 'skrzyzowanie': SW, 'plat-przedni': PRZED, 'plat-tylny': TYLN, 'szypula': SZY & ~DNO3, 'dno': DNO3, 'spoidlo-uzdeczek': SU, 'spoidlo-tylne': ST, 'szyszynka': SZ, 'pokrywa': POKR, 'pien': PIEN & ~ST & ~POKR, 'zaslona-gorna': ZG, 'zrost': ZR & K3, 'przegroda': np.zeros(KS, bool)}

PRZ = gl(~np.isnan(rzut(s_(MI['pol-przegroda']))) | pole([(-74, 1567.5), (-82, 1572.5), (-95, 1575), (-108, 1572), (-117, 1565), (-118.5, 1559), (-112, 1555.5), (-105.5, 1553.6), (-103, 1555), (-97, 1563), (-86, 1568.6)]), .4) > .5; PRZ &= ~(CM | SKL | SP)
# szparki między rysowanymi polami (do ok. 1 mm) dostaje najbliższa tkanka
W_ = np.logical_or.reduce([*CIE.values(), K3, VI]); r_ = np.hypot(*np.meshgrid(np.arange(-8, 9), np.arange(-8, 9))) <= 8; L_ = nd.binary_closing(W_ | (WOD & ~PIEN) | K4 | MOZ, r_) & ~W_ & ~K4 & ~WOD & ~MOZ & ~SUT & (ZZ > 1492); L_ &= (YY < -66.5) | (ZZ > 1548); CIE['przegroda'] = PRZ; nz_ = list(CIE); Q_ = np.stack([odl(~v) for v in CIE.values()]).argmin(0)
for i, k in enumerate(nz_):
    if k not in ('zrost', 'zaslona-gorna', 'przegroda'): CIE[k] = CIE[k] | (L_ & (Q_ == i) & ~PRZ)
ST, POKR, PIEN, SW, BK, DNO3 = (CIE[k] for k in ('spoidlo-tylne', 'pokrywa', 'pien', 'skrzyzowanie', 'blaszka-krancowa', 'dno'))

# ——— 2. rzeźba: głębokość ścian ———
WZ = rzut(*[s_(MI[k]) for k in ('wzg-reszta', 'wzg-poduszka', 'wzg-guzek')]); PS = rzut(*[s_(PN[k]) for k in ('pol-srodmozgowie', 'pol-most', 'pol-rdzen-przedluzony')]); K4D = rzut(s_(PD['komora-czwarta']), dal=True)
BRU, bu = odleglosc([(-98.7, 1554.4), (-96.6, 1551.4), (-93.4, 1549.3), (-88, 1547.9), (-82, 1547.1), (-78.6, 1546.2), (-77.1, 1545)]); nad = gl((ZZ > np.interp(YY, [-98.7, -96.6, -93.4, -88, -82, -78.6, -77.1], [1554.4, 1551.4, 1549.3, 1547.9, 1547.1, 1546.2, 1545])) & (YY > -99.5), .35)
e = odl(K3); wzg = 2.55-1.0*np.exp(-(elipsa(-86, 1555, 9, 5.2, 8))**2); pod = 2.1-.55*np.exp(-(elipsa(-98, 1546.5, 4.6, 3.2, 30))**2)+.9*gst(-105.5, -108, YY)+.3*gst(1541, 1537, ZZ); dz = wzg*nad+pod*(1-nad)+.55*np.exp(-(BRU/.85)**2)*gst(0., .2, bu)+.05*C.szum(2.4)+.03*C.szum(.9)
MON = elipsa(-99.1, 1555.9, 1.35, 2.3, -28); dz += 5.*gst(1.15, .55, MON); PRA, pu = odleglosc([(-97.6, 1557.9), (-94.5, 1560.2), (-89, 1561.1), (-84, 1560.8), (-79, 1558.2), (-75.4, 1554.9), (-73.4, 1551.7)]); dz -= .55*np.exp(-(PRA/.5)**2)          # prążek rdzenny wzgórza: listewka pod stropem
dz -= .75*np.exp(-(elipsa(-74.3, 1550.3, 1.9, 1.3, 30))**2*1.2); dz += .9*np.exp(-(elipsa(-68.6, 1551, 2.2, .7))**2)+.5*ZSZ; gr_ = -np.maximum(0, .22*np.sin((YY*.55+ZZ*.83)*2.1+1.1*C.szum(3.)))*gl(~(nad > .5) & (ZZ < 1549), .6)*.35; dz += gr_                       # uzdeczka; zachyłek nadszyszynkowy; delikatne zmarszczki podwzgórzowe
G3 = np.minimum(dz*(1-np.exp(-(e+.05)/.62)), np.where(np.isnan(WZ) | (WZ > 20), 99., np.maximum(WZ-.18, .1))); zr = elipsa(-90.4, 1554, 2.9, 2.15, 10); G3 = np.where(zr > 1, np.minimum(G3, np.maximum(0, (zr-1)*3.1)**.8+.02), .0)
G4 = np.where(np.isnan(PS), np.nan_to_num(K4D, nan=.6), PS); G4 = np.clip(np.where(G4 > 30, .6, G4)-.3, .3, 7.5); G4 = gl(G4, 1.); PSm = nd.minimum_filter(np.where(np.isnan(PS), 9., PS)[::4, ::4], 7); PSm = np.pad(nd.zoom(PSm, 4, order=1), [(0, 4), (0, 4)], mode='edge')[:KS[0], :KS[1]]; G4 = np.minimum(G4, np.maximum(PSm-.15, .02)); e4 = odl(K4 | (WOD & ~PIEN)); G4 = G4*(1-np.exp(-(e4+.05)/.55))
GW = .25+1.15*np.sqrt(kl(1-(odleglosc([(-76.6, 1543.6), (-75.6, 1540.4), (-74.3, 1536), (-73.3, 1532), (-72.7, 1528.5)])[0]/1.3)**2)); GV = (1.35+2.4*gl(CYS, 1.2)*gst(-74, -66, YY))*(1-np.exp(-(odl(VI)+.05)/.5))+.12*C.szum(1.1)+.04*C.szum(.5); GS = .55-1.25*np.sqrt(kl(1-elipsa(-95.9, 1540.3, 2.5, 2.3)**2))+.3
WODT = WOD & ~PIEN & ~POKR & ~K3; K4 &= ~WODT; G = np.zeros(KS, 'f4'); SWI = {'k3': K3 & ~CIE['zrost'], 'k4': K4, 'wodociag': WODT, 'velum': VI, 'sutkowate': SUT & ~K3 & ~DNO3}
for k, g in (('k3', G3), ('k4', G4), ('wodociag', GW), ('velum', GV), ('sutkowate', GS)): G[SWI[k]] = g[SWI[k]]
WKL = np.logical_or.reduce(list(SWI.values())); TN = np.logical_or.reduce(list(CIE.values()))

# ——— 3. malowanie ———
n1, n2, n3, n4 = C.szum(.16), C.szum(.5), C.szum(1.6), C.szum(5.); ks = KS
def wl(dx, dy, dl=1.6, mm=.13): dx = np.broadcast_to(np.asarray(dx, 'f4'), ks); dy = np.broadcast_to(np.asarray(dy, 'f4'), ks); n = np.maximum(np.hypot(dx, dy), 1e-6); return MT.smugi(C.szum(mm), (dx/n).copy(), (dy/n).copy(), dl, 14)
def styczna(m, s=1.2):
    """kierunek wzdłuż pola: prostopadle do nachylenia odległości od brzegu"""
    g = gl(odl(m)-odl(~m), s); a, b = np.gradient(g); return -b, a
def biala(w=None, c=('#F3E8D6', '#E4D2BC')): w = n1 if w is None else w; return miks(*c, kl(.42+.13*w+.10*n2+.10*n3)), .55+.035*w
def szara(c=('#D3AE9C', '#BF9584')): return miks(*c, kl(.45+.10*n1+.13*n2+.14*n3)), .50+.03*n1+.02*n2
def kladz(m, q, mk=.05): C.klad(gl(m, mk), *q)
C.kol[:] = rgb('#C9A391'); C.h[:] = .5
a, b = styczna(CM); kw = wl(-b, a, .5, .11); kladz(CM, biala(.55*kw+.5*wl(a, b, 2.2))); dcm = odl(CM); C.klad(CM*gst(.9, .1, dcm)*.35, '#CDB29F')                                             # włókna ciała modzelowatego przecięte w poprzek: drobna krata
a, b = styczna(SKL); kladz(SKL, biala(wl(a, b, 3.))); 
for m in (SP, SU, ST): kladz(m, biala(C.szum(.12), ('#F5EBDA', '#DDC8AF')))
a, b = styczna(SW); kladz(SW, biala(.6*C.szum(.12)+.5*wl(a, b, 1.5), ('#F4E9D6', '#DEC9AF'))); kladz(BK, szara(('#DDBFAE', '#C9A391'))); kladz(DNO3, szara(('#D0A898', '#B98C7C')))
za = C.komorki(.34, (1, 1), .4); kladz(PRZED, (miks(miks('#B5705F', '#9A5347', kl(.45+.16*n2+.14*n3+.3*(C.los(za[1])-.5))), '#7E3F38', np.exp(-(za[0]/.05)**2)*.45), .5+.10*np.sqrt(kl(za[0]/.15)))); kladz(TYLN | SZY, (miks('#D9BBA6', '#C29C88', kl(.45+.14*wl(.15, 1., .9)+.14*n3)), .5+.03*n1))
zs = C.komorki(.62, (1, 1), .5); kladz(SZ, (miks(miks('#BE8A7E', '#A26A60', kl(.42+.15*n2+.26*(C.los(zs[1])-.5))), '#D8B3A2', np.exp(-(zs[0]/.055)**2)*.5), .5+.10*np.sqrt(kl(zs[0]/.3)))); pi_ = np.zeros(ks, 'f4'); los = np.random.default_rng(4)
for y, z, r in ((-66.4, 1545.6, .17), (-65.2, 1545.2, .12), (-64.7, 1544.1, .15), (-67.3, 1545.9, .1)): pi_ = np.maximum(pi_, gst(r+.06, r-.05, np.hypot(YY-y, ZZ-z)))
C.klad(pi_, '#EAD9AE', .8)                                                                          # piasek mózgu
# pień: tkanka siatkowata, w niej jądra i drogi
a_os = np.radians(np.interp(ZZ, [1465, 1485, 1500, 1515, 1530, 1545], [72, 70, 58, 66, 80, 84])); ox, oy = np.cos(a_os), np.sin(a_os); ox = np.where(ZZ > 1512, ox*.5, ox); PP = PIEN | POKR; pod_ = wl(ox, oy, 2.6, .15); pop_ = wl(-oy, ox, .5, .13)
kladz(PP, (miks('#E3CAB6', '#CDAA96', kl(.44+.15*pod_+.10*n2+.14*n3+.06*n4)), .50+.035*pod_))
d4 = odleglosc(DNO4)[0]; kladz(PP*gl((d4 < 2.1) & (YY < np.interp(ZZ, [1494, 1531], [-58, -74])), .35)*.75, szara(('#CFA896', '#B98E7D')))                                # istota szara pod dnem komory czwartej
dw = odleglosc([(-76.4, 1543.4), (-75.5, 1540.4), (-74.2, 1536), (-73.2, 1532), (-72.6, 1528.5)])[0]; kladz(PP*gst(2.9, 2.1, dw+.15*n3)*.85, szara(('#C79E8D', '#B2857A')))          # istota szara środkowa śródmózgowia
# wzgórki: warstwy
for (y, z), r in (((-69.9, 1540.7), 2.6), ((-69.6, 1533), 2.5)): q = np.hypot(YY-y, (ZZ-z)*.9); kladz(POKR*gst(r, r-.7, q)*.7, (miks('#C99F90', '#DABBA8', kl(.5+.22*np.sin(q*5.2+1.4*n3)+.2*n2)), .5))
MO = pole([(-83, 1529.8), (-90.4, 1530.4), (-95, 1529.6), (-96.5, 1524), (-95.2, 1517.5), (-92.3, 1511.5), (-88.6, 1506.5), (-84.6, 1504.9), (-82.4, 1508), (-82, 1515), (-81.6, 1523)]) & PIEN          # część podstawna mostu: pęczki poprzeczne w jądrach
c1 = C.komorki(.62, (1.25, .8), .16); pe = gst(.05, .17, c1[0]*(.55+.6*C.los(c1[1])))*C.zmienna(2.6, .45, 1.); pas_ = wl(.25, 1., 1.6, .22); kladz(MO, (miks(miks('#C79D8B', '#B58876', kl(.5+.2*n2)), miks('#F0E2CF', '#DFC9B3', kl(.45+.2*n1)), kl(pe*.72)), .46+.10*pe+.03*n1), .35); C.klad(gl(MO, .3)*kl(pas_*.5-.5)*.3, '#F1E4D2')
d_ = odleglosc([(-82.1, 1528.6), (-81.7, 1523), (-82, 1515), (-82.5, 1508), (-83.2, 1505.4)])[0]; C.klad(PIEN*np.exp(-(d_/.45)**2)*.55, '#EFE0CD')                                                       # wstęga przyśrodkowa przy szwie
SK = elipsa(-82.2, 1535.2, 3.3, 2.5, 15); kr = np.sin((YY*.7+ZZ*.72)*9+n3)*np.sin((YY*.7-ZZ*.72)*9+n2); kladz(PIEN*gst(1.1, .75, SK+.05*n3)*.85, (miks('#F0E1CE', '#DCC4AE', kl(.5+.28*kr+.12*n1)), .55+.04*kr)); JC = elipsa(-86.8, 1539.6, 1.9, 2.1); kladz(PIEN*gst(1.1, .7, JC)*.5, (miks('#C98F7E', '#B97C6C', kl(.5+.2*n2)), .5)); JM = elipsa(-89.3, 1533.6, 1.2, 1.5); kladz(PIEN*gst(1.1, .7, JM)*.6, szara())          # skrzyżowanie konarów górnych, czerwonawa okolica jąder czerwiennych, jądro międzykonarowe
d_ = odleglosc([(-76.5, 1525.5), (-74.8, 1517), (-72.9, 1510), (-71.5, 1504)])[0]; C.klad(PIEN*np.exp(-(d_/.34)**2)*.5, '#F3E8D7')                                                       # pęczek podłużny przyśrodkowy
DW = pole([(-71.2, 1496.5), (-76.5, 1500.5), (-79.5, 1499.3), (-77, 1494.5), (-71.8, 1488.6), (-66.3, 1485.5), (-64.2, 1487.4), (-66.3, 1492)]) & PIEN; C.klad(gl(DW, .5)*kl(.5+.28*pop_)*.55, '#EFE0CD')                                       # skrzyżowanie wstęg i wstęga przyśrodkowa
PIR = pole([(-82.5, 1499.5), (-83.3, 1501), (-84, 1502), (-84.6, 1503.5), (-82.5, 1496), (-78.7, 1491.6), (-74, 1487), (-71.4, 1483.5), (-69.3, 1477.2), (-66.9, 1475), (-64.4, 1477), (-66, 1482), (-70.4, 1487.6), (-76.6, 1493.4), (-80.6, 1498)]) & PIEN; kx = wl(1., .9, 1.3, .17); ky = wl(1., -.9, 1.3, .17); krz = gst(1488, 1484, ZZ); C.klad(gl(PIR, .3)*.8, miks('#F1E5D3', '#DFC9B2', kl(.45+.18*pod_*(1-krz)+.3*np.maximum(kx, ky)*krz-.12*krz)), .56)          # piramida i jej skrzyżowanie
dk, uk = odleglosc([(-59.6, 1494.9), (-60, 1491), (-58.6, 1484), (-56.6, 1475), (-55.1, 1465)]); kladz(PIEN*gst(1.15, .6, dk)*gst(1496, 1493, ZZ)*.8, szara()); C.klad(PIEN*gst(.24, .12, dk)*gst(1496, 1494, ZZ)*.9, '#6A3F39', .2); C.klad(PIEN*(YY > -58.4+(1484-ZZ)*-.0)*gst(.7, 1.1, dk)*gst(1492, 1488, ZZ)*.7, miks('#F0E4D2', '#DFCBB6', kl(.45+.2*pod_)))             # kanał środkowy i pęczki smukłe za nim
kladz(ZG, biala(None, ('#F1E4D1', '#DCC6AE'))); kladz(PRZ, (miks('#DDC2B2', '#CBAA99', kl(.42+.10*n1+.14*n2+.16*n3)), .5+.02*n1)); zyp = C.szum(5.)+.4*C.szum(1.9); C.klad(gl(PRZ, .1)*np.exp(-(zyp/.045)**2)*gst(-.3, 1., n4)*.35, '#8E5A62')
# móżdżek: drzewo życia i dwie warstwy kory
GRU = nd.distance_transform_edt(~np.logical_or.reduce([*ZIA.values(), *DRO.values()]), return_indices=True)[1]
zi, dr = np.logical_or.reduce(list(ZIA.values())), np.logical_or.reduce(list(DRO.values())); sz_ = MOZ & ~zi & ~dr & ~BIE; kladz(MOZ, (miks('#D2A797', '#C29484', kl(.45+.14*n1+.16*n3)), .52+.03*n1), .0); C.klad(gl(zi, .06), miks('#A97263', '#96604F', kl(.45+.18*n1+.14*n3)), .47); C.klad(gl(BIE, .05), miks('#F4EAD9', '#E5D5BF', kl(.4+.14*n1+.14*n3)), .58); C.klad(gl(sz_, .05), miks('#7A4E45', '#5E3932', kl(.5+.2*n3)), .22)
# ściany komór
k3 = SWI['k3']; kladz(K3, szara(('#D9B5A3', '#C69C8B')), .0); C.klad(K3*(1-nad)*.55, miks('#CFA595', '#B98B7D', kl(.5+.2*n2+.2*n3))); C.klad(K3*np.exp(-(PRA/.42)**2)*.8, '#F0E1CC'); C.klad(K3*np.exp(-(BRU/.30)**2)*gst(.02, .2, bu)*.20, '#8A5A50'); C.klad(K3*np.exp(-(elipsa(-74.3, 1550.3, 1.7, 1.2, 30))**2)*.6, '#C79B88'); C.klad(CIE['zrost']*1., miks('#CBA08F', '#B98B7B', kl(.45+.16*n1+.2*n2)), .5)
def zylki(m, mm, moc, kol='#9C4A44'): r = C.szum(mm)+.35*C.szum(mm*.4); z = np.exp(-(r/.055)**2)*gst(-.2, 1.2, C.szum(mm*2.2)); C.klad(m*gl(z, .06)*moc, kol)
zylki(gl(K3, .1), 3.4, .5); zylki(gl(K3, .1), 1.7, .3, '#8E5A62')
kladz(K4, szara(('#DDBBA9', '#CBA392')), .0); zylki(gl(K4, .1), 2.6, .45); kladz(WODT, szara(('#C79C8C', '#B28376')), .0)
kladz(VI, (miks(miks('#D3A497', '#BE857A', kl(.45+.2*n2+.2*n3)), '#E6CCBE', kl(C.szum(.5, 2.5)*.28-.02)), .5+.035*n2), .0); zylki(gl(VI, .1), 1.1, .8, '#8C2F30'); zylki(gl(VI, .1), 1.5, .6, '#4A5688')
kladz(SWI['sutkowate'], biala(None, ('#EFE0CC', '#D9C0AA')), .0); zylki(gl(SWI['sutkowate'], .1), 1.4, .35)
# drobne naczynia na cięciu i obrys: brzeg tkanki pod oponą jest ciemniejszy
T_ = TN | MOZ; cz = T_ & (odl(T_) > .4) & ~PRZ; pk = np.argwhere(cz)[los.integers(0, cz.sum(), 420)]; nk = np.zeros(ks, 'f4')
for a, b in pk:
    r = los.lognormal(np.log(.09), .35); w = int(4*r/PX)+2; s = np.s_[max(a-w, 0):a+w+1, max(b-w, 0):b+w+1]; q = np.hypot(YY[s]-YY[a, b], (ZZ[s]-ZZ[a, b])*los.uniform(.5, 1)); nk[s] = np.maximum(nk[s], los.uniform(.3, .75)*gst(r+.06, r-.04, q))
C.klad(nk*~sz_, '#8A3F38', .3); ALL = TN | MOZ; rim = np.zeros(ks, 'f4')
for m in (*[v for k, v in CIE.items() if k not in ('pien', 'pokrywa', 'zrost')], PP, MOZ): d = odl(m); rim = np.maximum(rim, m*np.exp(-((d-.03)/.10)**2))
C.klad(rim*.5, '#8C584C', .42); C.klad(CIE['zrost']*np.exp(-((odl(CIE['zrost'])-.03)/.14)**2)*.6, '#8C584C')
# zacienienie w głębi komór: im głębiej i bliżej krawędzi cięcia, tym ciemniej – ale ściana zostaje czytelna
Gp = np.where(WKL, G, 0.); oc = np.zeros(ks, 'f4')
for s, w in ((.5, .30), (1.3, .38), (3.2, .32)): oc += w*kl((Gp-gl(Gp, s))/(.55*s+.5), 0, 1.5)
mr = np.where(SWI['k4'], kl(1-.40*gl(oc, .25), .55, 1)*(1-.12*gst(3., 7., Gp)), kl(1-.55*oc, .42, 1)); mr = np.where(WKL, mr, 1.); C.kol *= (mr[..., None]**np.array([.85, 1.08, 1.05])); C.klad(K3*gst(1.05, .5, MON)*.8, '#4A2A2A')
C.kol = np.clip(C.kol, 0, 1); C.h = np.clip(C.h, 0, 1)
ALF = ALL | WKL; j = nd.distance_transform_edt(~ALF, return_indices=True)[1]; KOL, H_ = C.kol[tuple(j)], C.h[tuple(j)]                                # poza rysunkiem barwa z brzegu, żeby krawędzie nie łapały tła
if '--podglad' in sys.argv: p = np.where(ALF[..., None], C.kol, 1.); Image.fromarray((p.transpose(1, 0, 2)[::-1]*255).astype('u1')).save(D.parents[3].parent/'podglad_posrodek.png')

# ——— 4. siatki ———
u_ = lambda y, z: np.stack([(YP-np.asarray(y))/C.szer, (np.asarray(z)-ZD)/C.wys], 1); B = {}
def plyta(k, m, h=0., rozsz=.05, blad=.05):
    """płaskie pole cięcia; h – o ile mm przed płaszczyzną pośrodkową"""
    W = wielokaty(np.where(m, 1., -1.) if m.dtype == bool else m, 0., 0., PX, blad=blad, najm=.12)
    if not W: print('PUSTE', k); return
    W = sh.unary_union([w.buffer(rozsz, join_style=2) for w in W]); W = [g for g in (W.geoms if hasattr(W, 'geoms') else [W])]; p, t = trojkaty(W); y, z = YP-p[:, 0], ZD+p[:, 1]; v = np.c_[np.full(len(p), X0-.2-h), y, z]; n = np.tile([-1., 0, 0], (len(p), 1)); B[k] = dict(v=v, t=zwrot(v, t, n), n=n, a=np.ones(len(p)), u=u_(y, z))
gg = lambda m: gl(m, .07)*2-1
for k, m in CIE.items(): plyta('c-'+k, gg(m) if k not in ('zaslona-gorna', 'blaszka-krancowa') else m, h=.02 if k in ('spoidlo-tylne', 'zrost') else 0.)
LAB = np.stack([gl(ZIA[k] | DRO[k], .0) for k in PLAC]); kto = np.where(zi | dr, LAB.argmax(0), -1); kto = kto[tuple(nd.distance_transform_edt(kto < 0, return_indices=True)[1])]
for i, k in enumerate(PLAC): plyta('m-'+k, gl(MOZ & (kto == i), .1)*2-1, blad=.07)
plyta('m-biel', BIE, h=.03, blad=.05, rozsz=0.)
# dzielenie pnia na trzy części (granice jak w bryłach ciała)
gs = lambda y: np.interp(-y, [64, 97], [1529.1, 1532.2]); gm = lambda y: np.interp(-y, [62, 86], [1505.8, 1503.9])
for k, m in (('srodmozgowie', CIE['pien'] & (ZZ > gs(YY))), ('most', CIE['pien'] & (ZZ <= gs(YY)) & (ZZ > gm(YY))), ('rdzen', CIE['pien'] & (ZZ <= gm(YY)))): plyta('c-'+k, gg(m))
B.pop('c-pien')
# rzeźbione ściany: gęsta siatka głębokości, uproszczona i podzielona na nazwane pola
import fast_simplification as fs; from _bryly_wspolne import czesci
def rzezba(maska, ile, pola, pre, co=2):
    M_ = nd.binary_dilation(maska, iterations=5); g = np.where(maska, G, 0.); j = nd.distance_transform_edt(~maska, return_indices=True)[1]; g = np.where(maska, G, np.minimum(G[tuple(j)], .5)+.12); g = gl(g, .07); a, b = np.meshgrid(np.arange(0, KS[0], co), np.arange(0, KS[1], co), indexing='ij'); ok = M_[a, b]; nr = -np.ones(a.shape, int); nr[ok] = np.arange(ok.sum()); v = np.c_[X0-.14+g[a, b][ok], YY[a, b][ok], ZZ[a, b][ok]]
    q = np.stack([nr[:-1, :-1], nr[1:, :-1], nr[1:, 1:], nr[:-1, 1:]], -1).reshape(-1, 4); q = q[(q >= 0).all(1)]; t = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]]); v2, t2 = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=4); v2 = v2.astype(float)
    gx, gy = np.gradient(gl(g, .06), PX); pr = lambda A: nd.map_coordinates(A.astype('f4'), np.stack([(YP-v2[:, 1])/PX-.5, (v2[:, 2]-ZD)/PX-.5]), order=1, mode='nearest'); n = np.c_[-np.ones(len(v2)), -pr(gx), pr(gy)]; n /= np.linalg.norm(n, axis=1)[:, None]; t2 = zwrot(v2, t2, n)
    F = {k: pr(w) for k, w in pola.items()}; W = czesci(v2, t2, n, F) if len(F) > 1 else {next(iter(F)): dict(v=v2, t=t2, n=n)}
    for k, w in W.items(): w['a'] = np.ones(len(w['v'])); w['u'] = u_(w['v'][:, 1], w['v'][:, 2]); B[pre+k] = w
pw = lambda q, r=1.: (r-q)*2; fd = lambda m: np.clip(odl(m)-odl(~m), -3, 3); L3 = nad*2-1
rzezba(SWI['k3'] | CIE['zrost'], 15000, {'wzgorze': L3*1.2, 'podwzgorze': -L3*1.2, 'bruzda': (.42-BRU)*3*gst(.03, .1, bu)-.05, 'otwor': (1.12-MON)*6, 'wejscie': (1.55-np.hypot(YY+76.7, ZZ-1544.2))*3, 'z-wzrokowy': fd((YY < -105.6) & (ZZ < 1546.5+(YY+105.6)*.4))*3, 'z-lejka': fd((ZZ < 1539.2) & (YY < -98.8))*4, 'z-szyszynkowy': fd(ZSZ & (YY > -71.9))*9+.4, 'z-nadszyszynkowy': fd((YY > -72.2) & (ZZ > 1549.6))*4, 'z-trojkatny': (1.25-np.hypot(YY+102.7, ZZ-1552.1))*4, 'prazek': (.45-PRA)*4, 'uzdeczka': (1.-elipsa(-74.3, 1550.3, 1.9, 1.3, 30))*3}, 's-')
rzezba(SWI['k4'], 7000, {'komora-czwarta': np.ones(ks)}, 's-'); rzezba(SWI['wodociag'], 900, {'wodociag': np.ones(ks)}, 's-'); rzezba(SWI['velum'], 5000, {'velum': np.ones(ks)}, 's-'); rzezba(SWI['sutkowate'], 700, {'sutkowate': np.ones(ks)}, 's-')
for k, b in B.items(): print(f'{k:22}{len(b["t"]):6}', end=' ')
print(); zapisz_tk('komory_posrodek', B)
I = Image.fromarray((np.concatenate([KOL, H_[..., None]], -1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA'); f = D/'bryly/komory_posrodek_obraz.webp'; I.save(f, 'WEBP', quality=74, alpha_quality=50, method=6, exact=True); print(I.size, f.stat().st_size//1024, 'KB')
