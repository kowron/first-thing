#!/usr/bin/env python3
"""Tablica „aorta-piersiowa”, warstwa ŻYŁ: ż. główna górna, żż. ramienno-głowowe i ich drobne dopływy z klatki; ż. nieparzysta z łukiem jako trzeci dopływ.
Fakty: Bochenek t. V, s. 460, 483 (ż. szyjna wewn. – bocznie, prawa grubsza), 492 (podobojczykowa: przed m. pochyłym przednim, niżej i płasko), 501–504, 506–507 (nieparzysta). Punkty od obwodu do ujścia, cm jak w aorta-piersiowa.py."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z4_wspolne import *
Z = warstwa4('aorta-piersiowa', 'Żyła główna górna'); m = Z.m; K, B, bb, cm, zeb, przesun, H_TH = m.K, m.B, m.bb, m.cm, m.zeb, m.przesun, m.H_TH
Z.la = 'v. cava superior et vv. brachiocephalicae'
N = lambda i, q, r, **kw: Z.zyla(i, bb(*q), r, **{**dict(z=9, w='przod'), **kw})
aorta = unary_union([pas(c['c'], c['r']) for i in ('aorta-wstepujaca', 'luk-aorty', 'aorta-piersiowa') for c in Z.tet.os(i, 'przod')])
# ================= ż. główna górna: od I chrząstki żebrowej prawej do górnego brzegu 3. chrząstki, lekki łuk wypukły w prawo, przy prawym brzegu aorty wstępującej
gg = Z.utnij(N('z-glowna-gorna', ((-3.4, 141.2), (-3.75, 139.8), (-3.98, 138.0), (-4.0, 136.4), (-3.9, 134.8)), [29, 29.5, 30, 30, 30], koniec='przeciety', poczatek='cienki'), 0)
rp = N('z-ramienno-glowowa-prawa', ((-3.62, 143.7), (-3.42, 142.1), (-3.42, 140.9)), [20.6, 21, 21.6], do=gg, klin=False)
rl = N('z-ramienno-glowowa-lewa', ((3.0, 143.9), (2.15, 142.85), (1.0, 142.05), (-.4, 141.7), (-1.9, 141.45), (-3.45, 140.85)), [19, 19, 19, 19.5, 20, 21], do=gg)
# ż. szyjna wewnętrzna (prawa przeważnie grubsza) i podobojczykowa: kąt żylny za stawem mostkowo-obojczykowym
jp = N('z-szyjna-wewnetrzna-prawa', ((-3.95, 151.3), (-3.85, 148.5), (-3.74, 145.8), (-3.62, 143.4)), [20, 20, 20.4, 20.6], do=rp, klin=False, poczatek='przeciety')
jl = N('z-szyjna-wewnetrzna', ((3.95, 151.3), (3.8, 148.5), (3.45, 145.9), (2.95, 143.8)), [16.5, 16.5, 17, 18], do=rl, klin=False, poczatek='przeciety')
sp = N('z-podobojczykowa-prawa', ((-9.7, 142.9), (-8.0, 144.3), (-6.3, 144.85), (-4.8, 144.5), (-3.62, 143.5)), [15, 15.5, 16, 16.5, 17], do=rp, poczatek='przeciety')
sl = N('z-podobojczykowa', ((9.7, 142.9), (8.0, 144.3), (6.3, 144.85), (4.6, 144.6), (3.0, 143.85)), [15, 15.5, 16, 16.5, 17], do=rl, poczatek='przeciety')
for c in (jp, jl, sp, sl): Z.utnij(c, -1)
# ================= ż. nieparzysta: przednio-boczny obwód trzonów, łuk na Th4–5 nad korzeniem płuca prawego, od tyłu do ż. głównej górnej powyżej osierdzia
za = [K['przep'], K['oskP'], K['tch'], K['przel'], aorta.difference(box(0, 0, 1000, B((0, 139.4))[1]))]
az = N('z-nieparzysta', ((-2.65, 119.0), (-2.1, 120.8), (-1.65, 123.0), (-1.5, 126.4), (-1.5, 130.4), (-1.55, 134.2), (-1.7, 136.8), (-2.0, 138.4), (-2.75, 139.35), (-3.9, 138.6)), [6, 7, 7.8, 8.6, 10, 11.4, 12.2, 13, 13.6, 14], do=gg, z=5, pod=za)
N('z-nieparzysta', ((-1.7, 136.8), (-2.0, 138.4), (-2.75, 139.35), (-3.9, 138.6)), [12.2, 13, 13.4, 13.6], do=gg, z=9.2, zakryte=[(0, 1)], klin=False, poczatek='laczy')         # łuk widoczny „przez” aortę i ż. główną górną
pw = Z.utnij(N('z-piersiowe-wewnetrzne', ((5.9, 142.2), (5.0, 142.9), (3.05, 143.85)), [7.4, 7.6, 8], do=rl, poczatek='przeciety'), -1)      # odcięta od przedniej ściany
# tło: żż. międzyżebrowe tylne i nieparzysta krótka (własna tablica: nieparzyste)
hz = N('z-nieparzysta-krotka', ((2.85, 119.0), (2.4, 120.8), (2.1, 122.8), (1.98, 124.6), (1.6, 126.1), (.6, 127.2), (-.55, 128.3), (-1.47, 129.6)), [5, 5.6, 6.4, 7, 7.4, 7.6, 7.8, 8], do=az, z=4.4, pod=[K['przep'], K['przel'], aorta], tlo=True)
hd = N('z-nieparzysta-krotka-dodatkowa', ((2.5, 140.4), (2.3, 137), (2.2, 133), (2.12, 129.4), (1.85, 125.4)), [3.6, 5, 5.8, 6.4, 6.6], do=hz, z=4.4, pod=[K['tch'], K['przel'], aorta], tlo=True)
for i in range(4, 12):
    c = [p for p in krzywa(przesun(zeb(i), .60), .3) if 3.9 < p[0] < zeb(i)[-1][0]-.75]; c = c[::max(1, len(c)//5)]+[c[-1]]; r = (2.2+.06*i, 3.4+.08*i)
    for s in (1, -1):
        h = H_TH(i)-(.1 if i > 5 else .5)
        if s < 0: u, do = (-float(np.interp(h, [119, 123, 126.4, 134, 137, 139], [2.65, 1.65, 1.5, 1.55, 1.75, 2.2])), h), az
        elif i <= 8: h = H_TH(i)-.4; u, do = (float(np.interp(h, [129.4, 133, 137, 140.4], [2.12, 2.2, 2.3, 2.5])), h), hd
        else: h = H_TH(i)-(0 if i > 9 else 1.4); u, do = (float(np.interp(h, [120.8, 122.8, 124.6, 126.1], [2.4, 2.1, 1.98, 1.6])), h), hz
        N('z-miedzyzebrowe-tylne' if s < 0 else 'z-miedzyzebrowe-tylne-lewe', [(s*x, y) for x, y in c[::-1]]+[(s*3.1, H_TH(i)), u], r, do=do, z=4.4, pod=[K['przep'], K['oskP'], K['oskL'], K['tch'], K['przel'], aorta], kret=.6, seed=i, tlo=True)
# ================= drobne dopływy z narządów śródpiersia
D = lambda i, q, r, do, **kw: N(i, q, r, **{**dict(do=do, kret=.5), **kw})
def widly(id_, cz, *pary, r=(1.2, 2.2), **kw):                     # krótkie dopływy: ((x, h) obwód, ułamek na żyle)
    for j, (q, t) in enumerate(pary): e = cm(Z.punkt(cz, t)); D(id_, (q, ((q[0]*.4+e[0]*.6), q[1]*.55+e[1]*.45), e), r, cz, seed=j+1, **{**dict(p=2), **kw})
# żż. grasicze: z przodu łuku aorty (grasica usunięta) ku dolnemu brzegowi ż. ramienno-głowowej lewej i do ż. głównej górnej
for q, pr in ((((-.5, 137.9), (-.35, 139.2), (-.45, 140.5), (-.35, 141.6)), (((-1.05, 138.2), .32), ((.05, 138.5), .45), ((-.95, 139.4), .7))),
              (((1.05, 138.3), (.85, 139.5), (.95, 140.7), (.85, 141.9)), (((.5, 138.7), .3), ((1.6, 139.0), .42), ((1.45, 140.1), .66)))):
    g = D('z-grasicze', q, (2.0, 4.4), rl, z=9); widly('z-grasicze', g, *pr, z=9)
g = D('z-grasicze', ((-1.45, 135.1), (-1.9, 136.1), (-2.7, 136.6), (-3.9, 136.3)), (1.8, 3.8), gg, seed=4, z=9); widly('z-grasicze', g, ((-1.35, 136.4), .4), ((-2.3, 135.4), .3), z=9)
# żż. tchawicze: z sieci na przedniej powierzchni tchawicy
g = D('z-tchawicze', ((-.55, 150.6), (-.45, 148.4), (-.5, 146.0), (-.4, 143.8), (-.45, 141.9)), (1.8, 4.2), rl)
g2_ = D('z-tchawicze', ((.1, 149.4), (.05, 147.2), (.12, 145.2), (0, 143.4), (.0, 142.0)), (1.6, 3.6), rl, seed=2)
widly('z-tchawicze', g, ((-1.05, 149.6), .12), ((-1.1, 147.6), .34), ((-1.05, 145.6), .54), ((-1.0, 143.6), .76)); widly('z-tchawicze', g2_, ((.42, 148.4), .14), ((.4, 146.4), .4), ((.45, 144.4), .64))
for t in (.3, .62): a, b = cm(Z.punkt(g, t)), cm(Z.punkt(g2_, t-.04)); N('z-tchawicze', (a, ((a[0]+b[0])/2, a[1]-.1), b), (1.7, 1.7), do=g2_, zp=g, p=2)
# żż. przełykowe: z górnej części przełyku, wzdłuż jego lewego brzegu
g = D('z-rg--przelykowe', ((1.12, 151.4), (1.2, 149.2), (1.15, 146.8), (1.32, 144.6), (1.2, 142.2)), (1.8, 4.0), rl, seed=3); widly('z-rg--przelykowe', g, ((.7, 150.6), .16), ((.72, 148.3), .36), ((.8, 146.0), .56), ((.85, 144.0), .78))
# żż. oskrzelowe: lewe od wnęki po bocznej stronie łuku aorty, prawe wzdłuż oskrzela i prawego brzegu tchawicy
g = D('z-rg--oskrzelowe', ((6.3, 134.55), (5.2, 135.3), (4.75, 136.8), (4.7, 139.0), (4.0, 141.2), (2.4, 143.15)), (2.0, 4.6), rl, seed=5); widly('z-rg--oskrzelowe', g, ((5.9, 134.1), .1), ((4.2, 135.4), .2), ((5.6, 136.0), .26))
g = D('z-rg--oskrzelowe', ((-4.2, 134.1), (-3.0, 135.8), (-2.1, 137.4), (-1.55, 139.2), (-1.5, 140.6), (-1.7, 141.5)), (1.8, 4.0), rl, z=6, pod=[aorta]); widly('z-rg--oskrzelowe', g, ((-3.0, 134.7), .22), ((-3.2, 136.6), .3), z=6)
# żż. osierdziowe: z płata osierdzia ku górze; drugie z okolicy osierdzia przy ż. głównej górnej
g = D('z-rg--osierdziowe', ((6.0, 127.0), (5.9, 129.0), (6.1, 131.6), (6.75, 134.0), (6.2, 136.8), (5.7, 139.6), (4.6, 142.2), (3.0, 143.7)), (2.0, 5.0), rl, seed=7); widly('z-rg--osierdziowe', g, ((5.0, 127.4), .07), ((7.0, 128.2), .1), ((4.7, 129.6), .17), ((7.0, 130.2), .2), ((5.2, 131.4), .27), p=1, r=(1.2, 2.6))
g = D('z-rg--osierdziowe', ((-5.75, 134.6), (-5.35, 135.7), (-4.7, 136.4), (-3.95, 136.9)), (1.6, 3.4), gg, seed=8); widly('z-rg--osierdziowe', g, ((-5.0, 134.7), .3), ((-6.0, 135.7), .28))
# żż. śródpiersiowe: z tkanki łącznej i węzłów śródpiersia
g = D('z-rg--srodpiersiowe', ((-6.1, 138.6), (-5.4, 139.3), (-4.6, 139.6), (-3.75, 139.9)), (1.7, 3.6), gg, seed=9); widly('z-rg--srodpiersiowe', g, ((-5.9, 139.8), .3), ((-5.2, 138.3), .4))
g = D('z-rg--srodpiersiowe', ((2.0, 138.2), (2.0, 139.6), (1.75, 141.0), (1.65, 142.4)), (1.7, 3.8), rl, seed=10); widly('z-rg--srodpiersiowe', g, ((2.6, 138.6), .28), ((1.55, 138.9), .4), ((2.5, 140.2), .55))
# ================= podpisy
p = lambda i, x, y, kk, c, pr=1: Z.podpis(i, x, y, kk, B(c), pr, w='przod')
p('z-szyjna-wewnetrzna-prawa', 330, 70, 'p', (-3.9, 149.6)); p('z-podobojczykowa-prawa', 200, 200, 'p', (-7.6, 144.5)); p('z-ramienno-glowowa-prawa', 176, 300, 'p', (-3.6, 142.4)); p('z-glowna-gorna', 160, 440, 'p', (-4.1, 137.2)); p('z-nieparzysta', 150, 700, 'p', (-1.5, 128.6))
p('z-szyjna-wewnetrzna', 670, 70, 'l', (3.9, 149.6)); p('z-podobojczykowa', 806, 214, 'l', (7.6, 144.5)); p('z-ramienno-glowowa-lewa', 838, 340, 'l', (1.6, 142.4))
p('z-piersiowe-wewnetrzne', 838, 440, 'l', (5.6, 142.45), 2); p('z-grasicze', 846, 440, 'l', (.95, 139.3)); p('z-rg--oskrzelowe', 850, 505, 'l', (4.75, 137.6)); p('z-rg--osierdziowe', 850, 640, 'l', (5.95, 130.2)); p('z-tchawicze', 664, 186, 'l', (-.45, 147.6)); p('z-rg--przelykowe', 670, 134, 'l', (1.18, 148.4)); p('z-rg--srodpiersiowe', 150, 370, 'p', (-5.4, 139.3))
p('z-miedzyzebrowe-tylne', 150, 800, 'p', (-7.5, H_TH(8)-2.0), 2); p('z-nieparzysta-krotka', 850, 900, 'l', (2.4, 120.8), 2)
Z.przejscie('szyja', 'z-szyjna-wewnetrzna', 592, 20, 'g', 'Szyja'); Z.przejscie('serce', 'z-glowna-gorna', 372, 575, 'd', 'Serce'); Z.przejscie('pacha', 'z-podobojczykowa', 872, 292, 'p', 'Bark'); Z.przejscie('nieparzyste', 'z-nieparzysta', 372, 1000, 'd', 'Żyła nieparzysta'); Z.przejscie('klatka-przod', 'z-piersiowe-wewnetrzne', 880, 388, 'p', 'Przednia ściana klatki')
Z.zapisz()
