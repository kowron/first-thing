#!/usr/bin/env python3
"""Tablica „calosc”, warstwa ŻYŁ: pnie żylne na całej postaci od przodu (lewa strona ciała żywa, prawa jako powtórzenie). Punkty od obwodu do ujścia, cm jak w calosc.py.
Fakty: Bochenek t. V, s. 460–462, 478–483 (szyja), 491–493, 496–498 (kończyna górna), 501–504 (klatka), 513–516, 522–525 (kończyna dolna), 526–533 (ż. główna dolna, biodrowe), 536–540 (wrotna)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z4_wspolne import *
from _T4_wspolne import lekkie_osie
from _T1_wspolne import KS, lustro, pkt
from _T1_serce import F, ksztalt
Z = warstwa4('calosc', 'Całość'); m = Z.m; B, bb, K, k = m.B, m.bb, m.K, m.k; W = dict(w='przod')
HS = lambda p: B(((p[0]-95)/36.5-3.7, 122.9+(641-p[1])/36.5)); prz = pkt(ksztalt(F['prz']), HS)
V = lambda i, q, r, **kw: Z.zyla(i, bb(*q), r, **{**dict(z=5.6, w='przod'), **kw})
serce = [K['kom'], K['uszP'], prz]; KS_ = {1: {n: pkt(g, B) for n, g in KS.items()}, -1: {n: pkt(lustro(g), B) for n, g in KS.items()}}
def tet(i, s, nr=0): return [c for c in Z.tet.os(i, 'przod') if (c['c'][len(c['c'])//2][0]-500)*s > 0][nr]
Z.obszar('z-przedsionek-prawy', unary_union([prz, K['uszP']]).difference(K['kom'].difference(K['uszP'])), w='przod', z=1)
# ================= ż. główna górna i ramienno-głowowe (lewa skośnie przed gałęziami łuku aorty)
gg = V('z-glowna-gorna', ((-1.95, 140.9), (-2.0, 139.2), (-1.9, 137), (-1.68, 134.6)), [8.2, 8.6, 9, 9], z=6.4, pod=[prz, K['uszP']], koniec='cienki')
rp = V('z-ramienno-glowowa-prawa', ((-3.5, 143.4), (-2.7, 142.2), (-1.95, 140.6)), (6.6, 7.2), do=gg, z=6.4, klin=False)
rl = V('z-ramienno-glowowa-lewa', ((3.5, 143.4), (2.2, 142.0), (.3, 141.2), (-1.95, 140.5)), (6.4, 7.2), do=gg, z=6.4)
# ================= ż. główna dolna (po prawej stronie aorty) i żż. biodrowe
gd = V('z-glowna-dolna', ((-1.35, 103.9), (-1.5, 107.5), (-1.55, 111.5), (-1.85, 116.0), (-2.25, 120.2), (-2.35, 124.0), (-2.2, 127.6)), [8.6, 9, 9.4, 10, 10.4, 10.4, 10], z=4.7, pod=[K['kom'], prz], koniec='cienki')
v = V('z-watrobowe', ((-7.4, 119.0), (-5.0, 120.4), (-2.35, 121.9)), (2.2, 4.4), do=gd, z=4.7, g=1); V('z-watrobowe', ((-6.8, 122.2), (-4.8, 121.9), (-3.6, 121.2)), (1.4, 2.6), do=v, z=4.7, g=1, p=2)
V('z-watrobowe', ((1.6, 121.2), (.2, 122.0), (-2.3, 122.4)), (2, 3.8), do=gd, z=4.6, g=1); V('z-watrobowe', ((-4.4, 117.4), (-3.9, 119.4), (-2.3, 121.4)), (1.8, 3.2), do=gd, z=4.7, g=1, p=2)
for s in (-1, 1):
    D = dict(sd=0); D.clear(); S_ = lambda *q: [(s*x, h) for x, h in q]; ks = KS_[s]; VS = lambda i, q, r, **kw: V(i, S_(*q), r, **{**D, **kw}); q_ = lambda pts: [B((s*x, h)) for x, h in pts]
    def przy(i, tt, bok, a, b, r, dod=(), **kw):                    # żyła wzdłuż tętnicy: bok w jednostkach, + = bocznie (na zewnątrz)
        pts = Z.wzdluz(tt, bok*s, a, b)+q_(dod); return Z.zyla(i, pts, r, **{**dict(z=5.6, w='przod'), **D, **kw})
    def para(i, tt, r, do, a=0., b=1., mostki=0, dod=((), ()), **kw):  # dwie żyły towarzyszące
        od = float(np.mean(tt['r']))+max(r)+1.0; out = []
        for j, bk in enumerate((-od, od)):
            pts = Z.wzdluz(tt, bk*s, a, b); d = do
            if d is not None:
                d = min(do, key=lambda c: Z._najbl(c, pts[-1])[1]) if isinstance(do, list) else do; i_, dl = Z._najbl(d, pts[-1])
                if dl > 2: pts.append(d['c'][i_])
            out.append(Z.zyla(i, pts, r, do=d, **{**dict(z=5.6, w='przod'), **D, **kw}))
        for t in [(j+.5)/mostki for j in range(mostki)]: a_, b_ = Z.punkt(out[0], t), Z.punkt(out[1], min(.98, t+.03)); Z.zyla(i, [a_, ((a_[0]+b_[0])/2, (a_[1]+b_[1])/2-1), b_], min(r)*.7, do=out[1], zp=out[0], **{**dict(z=5.6, w='przod', p=2), **D, **{q: w for q, w in kw.items() if q in ('z', 'g', 'pod')}}, klin=False)
        return out
    # ---- głowa i szyja
    rg = rl if s == 1 else rp; id_ = lambda i: i if s == 1 else i+'-prawa'
    jw = VS(id_('z-szyjna-wewnetrzna'), ((2.9, 159.0), (3.5, 157.0), (4.3, 154.2), (4.85, 151.0), (4.5, 147.2), (3.5, 143.4)), [4.4, 4.8, 5.4, 5.8, 6, 6.2], do=rg, z=6.4, zakryte=[(0, .36)])
    sb = VS(id_('z-podobojczykowa'), ((10.45, 142.75), (8.7, 143.75), (6.4, 144.15), (3.5, 143.35)), [5.4, 5.6, 5.8, 6], do=rg, z=6.4, pod=ks['oboj'], poczatek='laczy')
    tw = VS('z-twarzowa', ((1.7, 162.0), (2.3, 159.6), (3.5, 157.4), (5.05, 155.2), (4.95, 152.6)), [1.2, 1.6, 2, 2.6, 3], do=jw, z=6.4, kret=.5)
    zz = VS('z-zazuchwowa', ((6.75, 164.6), (6.4, 161.4), (6.0, 158.2), (5.3, 154.8)), [2, 2.3, 2.5, 2.7], do=tw, z=6.4)
    ze = VS('z-szyjna-zewnetrzna', ((6.15, 159.4), (6.55, 156.6), (5.95, 151.6), (6.1, 147.6), (6.5, 144.2)), [1.9, 2.3, 2.7, 2.9, 3], do=sb, zp=zz, z=6.4, pod=ks['oboj'])
    VS('z-skroniowe-powierzchowne', ((5.7, 170.2), (6.3, 167.4), (6.7, 164.4)), (1.1, 2), do=zz, z=6.4, klin=False, kret=.6); VS('z-skroniowe-powierzchowne', ((4.0, 169.2), (5.4, 168.0), (6.45, 166.6)), (.9, 1.5), do=Z.czesci[-1], z=6.4, kret=.5)
    # ---- kończyna górna: głębokie (parami) i powierzchowne
    pa = przy('z-pachowa', tet('t-pachowa', s), -9.6, .07, 1, (5, 5.4), do=None, koniec='laczy', dod=((10.45, 142.75),), z=6.4, pod=ks['oboj']); pa['od'] = (sb, sb['s'][-1])
    ra = para('z-ramienne', tet('t-ramienna', s), (2.4, 3.1), pa, mostki=5, z=6.4)
    pm = para('z-promieniowe', tet('t-promieniowa', s), (1.4, 2.1), ra, 0, .52, mostki=3, z=6.4); lo = para('z-lokciowe', tet('t-lokciowa', s), (1.4, 2.1), ra, 0, .60, mostki=3, z=6.4)
    ce = VS('z-odpromieniowa', ((36.0, 84.6), (35.1, 88.0), (32.9, 95.6), (30.1, 103.4), (27.3, 111.2), (25.5, 119), (23.4, 127.2), (20.2, 134.4), (17.2, 138.8), (15.0, 140.6), (12.6, 140.5)), [2.2, 2.6, 2.9, 3.1, 3.2, 3.3, 3.4, 3.5, 3.7, 3.9, 4], do=pa, z=6.8, kret=.6, zakryte=[(0, .04)])
    ba = VS('z-odlokciowa', ((30.9, 84.8), (29.9, 88.2), (27.7, 92.4), (25.7, 97.0), (24.1, 101.6), (22.8, 105.6), (21.6, 109.6), (20.5, 113.6), (19.9, 117.4)), [2.2, 2.6, 2.9, 3.1, 3.3, 3.6, 3.8, 3.9, 4], do=ra[0], z=6.8, kret=.6, zakryte=[(0, .04)])
    mc = VS('z-posrodkowa-lokcia', ((30.2, 103.0), (27.6, 105.0), (24.8, 106.8), (22.0, 108.4)), (3, 3.6), do=ba, zp=ce, z=6.8, klin=False)
    VS('z-posrodkowa-przedramienia', ((32.6, 86.0), (31.0, 91.0), (29.2, 96.0), (27.6, 100.6), (26.5, 105.8)), (1.6, 2.4), do=mc, z=6.8, kret=.7)
    # ---- żyły powierzchowne tułowia: zespolenie obu żył głównych
    # ---- brzuch i miednica
    if s == 1: nk = VS('z-nerkowa-lewa', ((5.0, 111.6), (3.4, 113.7), (1.4, 114.55), (-1.5, 114.5)), [2.4, 4, 4.4, 4.8], do=gd, z=5.5)
    else: VS('z-nerkowa-prawa', ((5.0, 110.4), (3.6, 112.3), (1.6, 113.2)), [2.4, 4, 4.6], do=gd, z=5.5)
    nr = Z.czesci[-1]; VS('z-nerkowa-lewa' if s == 1 else 'z-nerkowa-prawa', ((5.3, 113.6), (4.6, 113.2), (3.5, 113.5 if s == 1 else 112.3)), (1.8, 3), do=nr, z=5.5)
    if s == 1: bw = VS('z-biodrowa-wspolna', ((3.7, 99.9), (2.5, 101.6), (.8, 103.0), (-1.4, 104.6)), (6.2, 7.2), do=gd, z=4.7)
    else: bw = VS('z-biodrowa-wspolna-prawa', ((3.6, 99.9), (3.3, 101.6), (2.5, 103.2), (1.45, 104.9)), (6.2, 7.2), do=gd, z=4.7)
    VS('z-biodrowa-wewnetrzna', ((2.6, 93.2), (3.2, 95.8), (3.7, 98.2), (3.65, 100.1)), (2.4, 4.4), do=bw, z=4.7, g=1)
    be = VS('z-biodrowa-zewnetrzna', ((6.55, 95.2), (5.1, 97.8), (3.65, 100.2)), (5.8, 6), do=bw, z=4.7, klin=False)
    # ---- kończyna dolna: ż. podkolanowa i udowa owijają tętnicę od tyłu – u dołu bocznie, u góry przyśrodkowo
    ud = VS('z-udowa', ((6.95, 60.2), (6.95, 65), (7.35, 72), (7.45, 78), (7.2, 84), (6.95, 90), (6.5, 95.4)), [4.6, 4.8, 5, 5.2, 5.4, 5.6, 5.8], do=be, z=4.7, klin=False)
    VS('z-gleboka-uda', ((9.3, 63), (10.55, 71), (11.15, 80), (10.4, 86.6), (8.4, 90.0), (7.1, 91.0)), [1.6, 2.4, 3, 3.4, 3.8, 4], do=ud, z=3.8, g=1, p=2, pod=ks['udo'])
    pk = VS('z-podkolanowa', ((8.5, 43.0), (8.3, 47), (8.1, 51.6), (7.55, 56.4), (6.95, 60.4)), [4.2, 4.3, 4.4, 4.5, 4.6], do=ud, z=4.7, klin=False, pod=[ks['udo'], ks['pisz'], ks['rzepka']])
    pt = para('z-piszczelowe-tylne', tet('t-piszczelowa-tylna', s), (1.5, 2.3), pk, mostki=3, z=3.9, g=1, pod=ks['pisz'])
    para('z-piszczelowe-przednie', tet('t-piszczelowa-przednia', s), (1.5, 2.3), pk, mostki=3, z=5.6, pod=ks['pisz'])
    para('z-strzalkowe', tet('t-strzalkowa', s), (1.2, 1.7), pt, z=3.8, g=1, p=3, pod=[ks['pisz'], ks['strz']])
    # ż. odpiszczelowa: przed kostką przyśrodkową, stroną przyśrodkową goleni, za kłykciem, przednio-przyśrodkowo na udzie, przez rozwór odpiszczelowy
    sm = VS('z-odpiszczelowa', ((7.0, 2.6), (6.35, 5.4), (6.0, 8.6), (5.75, 14), (5.0, 22), (4.7, 31), (5.1, 40), (4.75, 45.4), (4.7, 51.6), (4.35, 58), (4.3, 66), (4.8, 75), (5.6, 84), (6.05, 89.2), (6.7, 91.6)), [2, 2.4, 2.7, 2.9, 3, 3.1, 3.2, 3.3, 3.4, 3.4, 3.5, 3.6, 3.9, 4.4, 4.6], do=ud, z=6.8, kret=.7)
    Z.galazki(sm, 6, 26, od=.12, do=.85, strona=-s, r=1.4, p=2, seed=4)
    VS('z-piersiowo-nabrzuszne', ((7.05, 91.0), (8.2, 93.0), (10.2, 98.2), (12.3, 104.4), (12.5, 110.6), (12.8, 117), (13.6, 123.6), (14.5, 129.4), (14.75, 134.2)), [1.3, 1.4, 1.4, 1.4, 1.5, 1.6, 1.8, 2, 2.3], do=pa, zp=ud, z=6.8, kret=1.0, seed=3+s)
    VS('z-odstrzalkowa', ((11.7, 5.6), (11.3, 11), (10.6, 20), (9.7, 30), (9.0, 39.4), (8.35, 46.4)), [1.8, 2.2, 2.6, 2.9, 3.1, 3.2], do=pk, z=3.7, g=1, zakryte=[(0, 1)], p=1)
# ================= ż. wrotna: z krezkowej górnej i śledzionowej, skośnie do wnęki wątroby (jaśniejsza: osobny układ, tablica „wrotna”)
wr = V('z-wrotna', ((-.55, 114.2), (-1.6, 115.8), (-3.0, 117.4), (-4.1, 118.8)), (5, 5.2), z=6.3, tlo=True, koniec='laczy')
for q in (((-4.1, 118.8), (-5.2, 119.5), (-6.8, 119.3)), ((-4.1, 118.8), (-3.6, 120.2), (-1.6, 121.0))): Z.naczynie('z-wrotna', bb(*q), (3.8, 2.0), od=wr, z=6.3, tlo=True, u='v', klin=False, **W)       # gałęzie we wnęce
kg = V('z-krezkowa-gorna', ((-7.0, 102.2), (-3.9, 105.6), (-1.5, 109.6), (-.55, 114.4)), (2.2, 4.6), do=wr, z=6.3, tlo=True, klin=False)
for q in (((3.6, 106.6), (1.6, 109.4), (-1.0, 111.6)), ((1.6, 102.6), (.7, 106.0), (-1.5, 109.4)), ((-7.4, 107.8), (-4.4, 109.0), (-1.2, 110.8))): V('z-krezkowa-gorna', q, (1.2, 2.4), do=kg, z=6.3, tlo=True, p=2, kret=.6)
sl = V('z-sledzionowa', ((10.4, 115.8), (7.8, 117.2), (5.0, 116.6), (2.2, 116.6), (-.7, 114.7)), (2.8, 4.4), do=wr, z=6.3, tlo=True)
kd = V('z-krezkowa-dolna', ((1.7, 95.6), (3.1, 99.2), (3.9, 103.4), (3.7, 108.4), (3.0, 113), (2.8, 116.5)), (1.8, 3), do=sl, z=6.3, tlo=True)
V('z-krezkowa-dolna', ((8.8, 107.6), (6.0, 107.0), (3.85, 106.2)), (1.1, 2), do=kd, z=6.3, tlo=True, p=2, kret=.5)
# ================= zatoka strzałkowa górna – w linii pośrodkowej między półkulami
V('z-zatoka-strzalkowa-gorna', ((0, 165.2), (.02, 168.6), (0, 172.2), (0, 174.0)), (1.6, 3.2), koniec='cienki', z=6.4)
# ================= podpisy
p = lambda i, x, y, c, pr=1, kk='l': Z.podpis(i, x, y, kk, B(c), pr, w='przod')
p('z-szyjna-wewnetrzna', 640, 176, (4.75, 150)); p('z-ramienno-glowowa-lewa', 356, 196, (1.0, 141.5), 1, 'p'); p('z-podobojczykowa', 724, 262, (8.6, 143.9)); p('z-pachowa', 770, 326, (14.6, 137.4)); p('z-glowna-gorna', 356, 262, (-1.95, 138.4), 1, 'p')
p('z-odpromieniowa', 800, 392, (24.6, 122.6)); p('z-ramienne', 810, 452, (21.3, 118.6)); p('z-glowna-dolna', 824, 512, (-1.45, 105.6)); p('z-odlokciowa', 838, 572, (23.8, 102.4)); p('z-promieniowe', 856, 636, (32.2, 91.6)); p('z-lokciowe', 876, 700, (28.4, 92.8))
p('z-udowa', 672, 892, (7.4, 76)); p('z-odpiszczelowa', 672, 976, (4.35, 64)); p('z-podkolanowa', 654, 1060, (8.15, 50.6)); p('z-piszczelowe-przednie', 652, 1160, (11.4, 32)); p('z-piszczelowe-tylne', 652, 1252, (7.2, 21)); p('z-odstrzalkowa', 652, 1336, (10.9, 16.5))
p('z-wrotna', 340, 380, (-2.6, 117.0), 2, 'p'); p('z-biodrowa-wspolna', 390, 640, (2.0, 102.0), 2, 'p'); p('z-posrodkowa-lokcia', 850, 604, (26.8, 105.4), 2)
for i, x, y, c, kk in (('z-szyjna-zewnetrzna', 640, 146, (6.1, 152.6), 'l'), ('z-twarzowa', 640, 118, (3.4, 157.6), 'l'), ('z-skroniowe-powierzchowne', 640, 60, (6.1, 168.4), 'l'), ('z-zazuchwowa', 640, 90, (6.1, 159.2), 'l'), ('z-zatoka-strzalkowa-gorna', 390, 60, (0, 171), 'p'),
    ('z-ramienno-glowowa-prawa', 330, 228, (-2.8, 142.3), 'p'), ('z-piersiowo-nabrzuszne', 650, 400, (13.2, 120), 'l'), ('z-nerkowa-lewa', 650, 540, (4.4, 112.5), 'l'), ('z-nerkowa-prawa', 340, 540, (-4.3, 111.4), 'p'), ('z-sledzionowa', 650, 500, (8.6, 116.8), 'l'), ('z-krezkowa-gorna', 340, 580, (-3.2, 106.6), 'p'),
    ('z-krezkowa-dolna', 650, 590, (3.9, 104), 'l'), ('z-watrobowe', 340, 430, (-5.4, 120.2), 'p'), ('z-biodrowa-wewnetrzna', 390, 720, (3.4, 96.4), 'p'), ('z-biodrowa-zewnetrzna', 680, 730, (5.5, 97), 'l'), ('z-gleboka-uda', 672, 840, (11.1, 79), 'l'), ('z-posrodkowa-przedramienia', 880, 830, (30.2, 93.2), 'l'), ('z-strzalkowe', 652, 1300, (11.9, 20), 'l'), ('z-przedsionek-prawy', 340, 330, (-3.0, 131), 'p')): p(i, x, y, c, 2, kk)
Z.zapisz(); lekkie_osie('calosc.zyly')
