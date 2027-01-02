#!/usr/bin/env python3
"""Tablica „nieparzyste”: żż. nieparzyste i ich dopływy na tylnej ścianie klatki piersiowej, od przodu.
Usunięte: aorta, serce, płuca, przednia ściana, przepona (zostały odnogi), mm. lędźwiowe większe (zostały kikuty). Żyły: punkty od obwodu do ujścia.
Fakty: Bochenek t. V, s. 504, 506–509 (żż. nieparzyste i dopływy), 528–530 (żż. lędźwiowe, lędźwiowa wstępująca, nerkowe), 544 (zespolenia)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
H = 1160; k = 26.0; GORA = 150.6
def B(p): return (500+p[0]*k, 22+(GORA-p[1])*k)
def bb(*q): return [B(p) for p in q]
def cm(q): return ((q[0]-500)/k, GORA-(q[1]-22)/k)
XK = 11.3
def zeb(i):
    a = ZEBRA[i][0]; q = zebro(i) if i < 11 else krzywa(zebro(i), .4); lim = min(XK, a*.955)
    return [p for p in q if p[0] <= lim]+[min(q, key=lambda p: abs(p[0]-lim))]
def przesun(q, d):                                # równoległa w dół o d cm
    out = []
    for j, p in enumerate(q):
        a, b = q[max(0, j-1)], q[min(len(q)-1, j+1)]; l = math.dist(a, b) or 1; nx, ny = (b[1]-a[1])/l, -(b[0]-a[0])/l
        out.append((p[0]+nx*d, p[1]+ny*d))
    return out
TCH = [(-.1, 150.6), (-.1, 146), (-.05, 142), (0, 139.4)]
OSK_L = [(.1, 139.5), (1.3, 138.0), (3.0, 136.7), (4.7, 135.7)]
OSK_P = [(-.1, 139.5), (-1.3, 137.7), (-2.8, 136.0), (-4.1, 134.7)]
PRZ = [(.45, 150.6), (.6, 146), (.65, 141), (.5, 137), (.35, 133), (.3, 130.2)]
PIERS = [(.0, 113.4), (.15, 116.5), (.35, 119.6), (.1, 123.5), (-.1, 128), (-.1, 131), (.1, 136), (.9, 141), (1.5, 146), (2.3, 149.6)]      # przewód piersiowy
K = {}
MIE = ('#6f322d', '#b47062', '#e2ad9c', '#54241f')
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); t = lambda g: pkt(g, B)
    def kosc(g, r, **kw):
        a = dict(faktura=.30, ziarno=8, plamy=1.2, kontur=1.6, cien=(3, 6, 6, .32)); a.update(kw); P.bryla(t(g), 'kosc', r=r*k, **a)
    brz = {i: zeb(i) for i in range(1, 13)}
    # tylna ściana klatki i okolicy lędźwiowej
    pr = [(0, 149.6), (3.4, 149), (6.0, 146.6), (8.9, 142.6), (10.6, 138), (11.4, 132), (11.6, 125), (11.4, 118), (10.9, 113.5), (10.4, 110), (10.2, 106), (0, 105.6)]
    sc = K_(pr+[(-x, h) for x, h in pr[-2:0:-1]])
    P.cien(t(sc), 8, 14, 20, .30)
    P.bryla(t(sc), ('#8b5a4c', '#c99a88', '#ecc9b8', '#6f4437'), r=40, wyp=.35, plamy=1.4, kontur=1.2, faktura=.2, ziarno=6)
    rnd = random.Random(6)
    for s in (1, -1):                              # m. poprzeczny brzucha i m. czworoboczny lędźwi
        g = K_([(s*x, y) for x, y in [(5, 117), (8.6, 115.6), (11.0, 113.5), (10.6, 110), (10.4, 106), (5, 106)]]); wl = []
        for _ in range(160): y = rnd.uniform(106, 116.5); x = rnd.uniform(6.5, 10); wl.append([B((s*x, y)), B((s*(x+1.4), y-.2))])
        P.bryla(t(g), ('#8d4f46', '#cf9d8d', '#f0cdbd', '#6d3a33'), r=40, wlokna=wl, w_moc=.8, wyp=.5, plamy=1.4, kontur=1.0)
        q = lambda *z: [B((s*x, y)) for x, y in z]
        K['ql%d' % s] = P.miesien(q((3.6, 118.3), (3.7, 112), (4.0, 105.6)), q((7.6, 116.8), (8.3, 111.6), (9.2, 105.6)), n=34, paleta=('#874840', '#c98f80', '#efc6b6', '#643430'), w_moc=1.0, wyp=.8)
    # mięśnie międzyżebrowe
    for i in range(1, 12):
        g, d = krzywa(przesun(brz[i], .45), .25), krzywa(przesun(brz[i+1], -.45), .25)
        g, d = [p for p in g if p[0] > 2.4], [p for p in d if p[0] > 2.4]
        if len(g) < 6 or len(d) < 6: continue
        xk = min(g[-1][0], d[-1][0]); gi = lambda q, x: min(q, key=lambda p: abs(p[0]-x)); pole = Polygon(g+d[::-1]).buffer(0)
        for s in (1, -1):
            wl = []; rnd = random.Random(i*3+s)
            for _ in range(130):
                x = rnd.uniform(2.6, xk); zew = x < 6.1+rnd.uniform(-.5, .5); u = gi(g, x); v = gi(d, x+(1.5 if zew else -1.5)); q0, q1 = rnd.uniform(0, .5), rnd.uniform(.55, 1)
                wl.append([B((s*(u[0]+(v[0]-u[0])*q), u[1]+(v[1]-u[1])*q)) for q in (q0, (q0+q1)/2, q1)])
            q = pole if s == 1 else lustro(pole)
            P.bryla(t(q), 'miesien', r=20, wlokna=wl, w_moc=.95, wyp=.55, kontur=1.0, plamy=1.2)
            P.bryla(t(q.intersection(box(-6.4, 100, 6.4, 160))), ('#a39277', '#e2d6bf', '#fdf7ea', '#8a795c'), r=14, wyp=.4, op=.34, kontur=0, wlokna=wl[::2], w_moc=.6, wtop=(t(box(6.0 if s > 0 else -20, 100, 20 if s > 0 else -6.0, 160)), 24))
    # żebra
    for i in range(12, 0, -1):
        for s in (1, -1):
            q = [(s*x, h) for x, h in brz[i]]; r0 = .60 if 1 < i < 11 else .52; g = S_(q, [.5]+[r0]*(len(q)-1)); e, f = q[-1], q[-3]
            kat = math.degrees(math.atan2(B(e)[1]-B(f)[1], B(e)[0]-B(f)[0])); E = B(e)
            pol = affinity.rotate(box(E[0], E[1]-60, E[0]+90, E[1]+60), kat, origin=E); el = affinity.rotate(affinity.scale(Point(E).buffer(1, 24), r0*k*.42, r0*k*1.0), kat, origin=E)
            gg = t(g).difference(pol).union(el)
            P.bryla(gg, 'kosc', r=.6*k, faktura=.30, ziarno=8, plamy=1.2, kontur=1.6, cien=(3, 7, 6, .36))
            P.bryla(el, ('#a88c62', '#e9d9b6', '#fff6df', '#6f5636'), r=3, wyp=.4, kontur=1.2); P.bryla(el.buffer(-3.2), ('#a87a4c', '#d9b98a', '#f0dcb4', '#8a6238'), r=4, wyp=.3, faktura=2.4, ziarno=2.6, kontur=.7)
            K[(i, s)] = gg
    # kręgosłup
    trz = [(149.45, 1.42, .66)]+[(H_TH(i), 1.42+.055*i, .93) for i in range(1, 13)]+[(H_L(i), 2.1+.07*i, 1.3) for i in range(1, 5)]
    for i in range(1, 13):
        for s in (1, -1): kosc(S_([(s*1.2, H_TH(i)+.15), (s*2.3, H_TH(i)+.35), (s*3.2, H_TH(i)+.62)], [.62, .52, .58]), .5)
    for i in range(1, 5):
        for s in (1, -1): kosc(S_([(s*1.9, H_L(i)+.1), (s*3.2, H_L(i)+.3), (s*(4.7 if i == 3 else 4.3), H_L(i)+.5)], [.6, .42, .46]), .45)
    kr = K_([(-1.35, 150.8), (1.35, 150.8), (1.6, 146), (2.05, 120), (2.3, 112), (2.4, 104), (-2.4, 104), (-2.3, 112), (-2.05, 120), (-1.6, 146)])
    P.bryla(t(kr), ('#8ea3a3', '#cfdcd8', '#f5fbf8', '#5c7173'), r=1.5*k, kontur=1.4, cien=(3, 6, 7, .34))
    for h, w, d in trz: kosc(trzon(h, w, d), 1.15, cien=(1, 2, 3, .25))
    P.bryla(t(K_([(-.55, 150.6), (.55, 150.6), (.75, 140), (.95, 120), (1.0, 104), (-1.0, 104), (-.95, 120), (-.75, 140)])), 'sciegno', r=10, wyp=.3, op=.34, kontur=.8, konturop=.5, wlokna=[bb((x, 150), (x*1.3, 130), (x*1.6, 105)) for x in (-.5, -.3, -.1, .1, .3, .5)], w_moc=.8)
    # mm. lędźwiowe większe – odcięte, zostają kikuty
    for s in (1, -1):
        q = lambda *z: [B((s*x, y)) for x, y in z]
        K['led%d' % s] = P.miesien(q((2.5, 109.2), (2.75, 107.2), (3.4, 104)), q((4.7, 110.3), (5.9, 107.6), (7.2, 104)), n=40, paleta=MIE, w_moc=1.1, wyp=.85, cien=(5, 9, 9, .4))
        e = affinity.rotate(affinity.scale(Point(B((s*3.6, 109.7))).buffer(1, 24), 33, 9), -25*s); P.bryla(e, ('#8d4a40', '#d49684', '#f2c9ba', '#54241f'), r=6, wyp=.35, faktura=1.6, ziarno=2.6, kontur=1.2)
    # przewód piersiowy
    K['pp'] = t(S_(PIERS, [.17]+[.13]*(len(PIERS)-1)))
    P.bryla(K['pp'], ('#b9a46a', '#efe4bd', '#fffdf0', '#8f7b45'), r=4, kontur=1.0, cien=(2, 3, 3, .3))
    P.bryla(t(S_([(-.03, 113.0), (.0, 113.9), (.06, 114.9)], [.2, .33, .2])), ('#b9a46a', '#efe4bd', '#fffdf0', '#8f7b45'), r=7, kontur=1.0, cien=(2, 3, 3, .3))
    # odnogi przepony (reszta przepony odcięta)
    od = [(-2.2, 111.4), (-1.35, 110.2), (-.9, 111.6), (-.55, 114.6), (-.3, 117.2), (.0, 119.0), (.75, 120.2), (1.6, 119.0), (1.85, 117.2), (1.75, 114.6), (1.6, 112.7), (2.3, 112.2), (2.75, 114.2), (3.2, 116.4), (3.8, 118.2), (3.9, 119.3), (3.3, 120.4), (2.2, 121.2), (.8, 121.6), (-.9, 121.3), (-2.4, 120.5), (-3.3, 119.3), (-3.3, 118.2), (-2.9, 116.4), (-2.5, 114.2)]
    K['odn'] = t(K_(od)); wl = []; rnd = random.Random(8)
    for _ in range(260):
        s = rnd.choice((1, -1)); u = rnd.uniform(0, 1); y = rnd.uniform(111, 121.4)
        f = lambda yy: (1.75+u*(.6+max(0, yy-113)*.30)+max(0, yy-118)*(-.35*(1-u))) if s > 0 else -(1.0+u*1.0-max(0, yy-112)*.12*(1-u)+max(0, yy-113)*.27*u)
        wl.append([B((f(yy), yy)) for yy in (y, y-.9, y-1.8)])
    P.bryla(K['odn'], ('#7d3c38', '#c07f71', '#ecbcab', '#5e2b29'), r=20, wlokna=wl, w_moc=.95, plamy=1.1, kontur=1.6, cien=(4, 7, 9, .4))
    P.bryla(K['odn'], 'sciegno', r=16, wlokna=wl, w_moc=.6, kontur=1.2, op=.85, wtop=(t(box(-6, 113.4, 6, 125)), 22))
    P.kreska(bb((-.42, 115.6), (-.3, 117.4), (.0, 119.05), (.75, 120.22), (1.6, 119.05), (1.85, 117.4), (1.78, 115.6)), '#f3e6cf', 6, .75)      # więzadło łukowate pośrodkowe
    P.kreska(bb((-3.28, 118.4), (-3.2, 119.4), (-2.35, 120.42), (-.9, 121.2), (.8, 121.5), (2.2, 121.1), (3.25, 120.3), (3.85, 119.3), (3.78, 118.3)), '#f8dccd', 5, .75)
    # przełyk (odcięty na wysokości Th8)
    K['przel'] = t(S_(PRZ, [.86, .88, .9, .92, .92, .92]))
    c = krzywa(bb(*PRZ), 4); wl = [[(p[0]+o, p[1]) for p in c[a:a+26]] for a in range(0, len(c)-26, 5) for o in random.Random(a).sample([-20, -15, -10, -5, 0, 5, 10, 15, 20], 4)]
    P.bryla(K['przel'], ('#9a5a4e', '#d79c8b', '#f6d2c4', '#6b352d'), r=22, wlokna=wl, w_moc=.8, plamy=1, kontur=1.6, cien=(5, 8, 8, .38))
    ex, ey = B(PRZ[-1]); el = affinity.scale(Point(ex, ey+2).buffer(1, 24), 24, 9.5); P.bryla(el, ('#b98478', '#efcfc2', '#fdece4', '#6b352d'), r=5, wyp=.5, kontur=1.3); P.bryla(affinity.scale(el, .55, .42), ('#5e2b26', '#8a4840', '#b97a6e', '#5e2b26'), r=4, wyp=-.6, kontur=.8)
    K['przel'] = K['przel'].union(el)
    # tchawica i oskrzela główne
    tc = [S_(TCH, .88), S_(OSK_L, [.74, .70, .66, .62]), S_(OSK_P, [.82, .78, .74, .70])]
    K['tch'] = t(G_(unary_union(tc), .25)); K['oskP'] = t(tc[2]); K['oskL'] = t(tc[1])
    P.bryla(K['tch'], ('#a98f86', '#e6d3c9', '#fcf1ea', '#7d5f56'), r=24, plamy=.8, kontur=1.6, cien=(5, 8, 8, .36))
    def chrz(os, r, a, b, kr=.62):
        c = krzywa(bb(*os), 1.5); s = dlugosci(c); d = a*k
        while d < s[-1]-b*k:
            j = min(range(len(c)), key=lambda q: abs(s[q]-d)); p, q = c[max(0, j-2)], c[min(len(c)-1, j+2)]; l = math.dist(p, q); ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; R = r*k
            P.bryla(szereg([(c[j][0]+uy*R*x+ux*R*.26*(1-x*x), c[j][1]-ux*R*x+uy*R*.26*(1-x*x)) for x in (-.95, -.6, 0, .6, .95)], 4.7), 'chrzastka', r=5, kontur=1.0, cien=(1, 2, 2, .25)); d += kr*k
    chrz(TCH, .89, .35, .5); chrz(OSK_L[1:], .66, .1, .25, .55); chrz(OSK_P[1:], .76, .0, .25, .55)
    for os, r in ((OSK_L, .62), (OSK_P, .70)):
        e, f = B(os[-1]), B(os[-2]); kat = math.degrees(math.atan2(e[1]-f[1], e[0]-f[0])); o = affinity.rotate(affinity.scale(Point(e).buffer(1, 24), r*k*.36, r*k), kat, origin=e)
        P.bryla(o, ('#a98f86', '#efe0d6', '#fffaf5', '#7d5f56'), r=4, wyp=.4, kontur=1.2); P.bryla(affinity.scale(o, .72, .78), ('#5b3a34', '#8d655b', '#b9958a', '#5b3a34'), r=6, wyp=-.7, kontur=.8)
        K['tch'] = K['tch'].union(o)
    P.wygas(gora=26, dol=44); P.zapisz('nieparzyste')

def naczynia():
    T = Tablica('nieparzyste', 'Żyły nieparzyste', H, 'klatka', 'v. azygos et v. hemiazygos', 'tylna ściana klatki piersiowej od przodu', uklad='z')
    T.widok('przod', 'Tylna ściana klatki piersiowej', 0, 0, 1000, H, 'od przodu; serce, płuca i aorta usunięte')
    N = lambda i, q, r, **kw: T.zyla(i, bb(*q), r, **{**dict(z=5, w='przod'), **kw})
    # ---- tło: ż. główna górna, ramienno-głowowa lewa, główna dolna, nerkowa lewa (odcięte)
    gg = N('z-glowna-gorna', ((-4.25, 142.6), (-4.2, 140.0), (-4.1, 137.8)), (25, 26), z=7, poczatek='przeciety', koniec='przeciety', tlo=True)
    rg = N('z-ramienno-glowowa-lewa', ((5.0, 148.9), (3.2, 148.6), (1.7, 147.9)), (17, 17), z=8, poczatek='przeciety', koniec='przeciety', tlo=True)
    gd = N('z-glowna-dolna', ((-1.55, 108.4), (-1.7, 111), (-1.9, 116.2)), (25, 27), z=8, koniec='przeciety', poczatek='przeciety', tlo=True)
    nl = N('z-nerkowa-lewa', ((4.9, 114.3), (3.4, 114.8), (1.0, 115.1), (-1.8, 115.2)), (11, 13), do=gd, z=8, poczatek='przeciety', tlo=True)
    # ---- ż. nieparzysta
    za = [K['odn'], K['oskP'], K['tch'], K['przel']]
    az = N('z-nieparzysta', ((-2.65, 119.0), (-2.1, 120.8), (-1.6, 123.0), (-1.4, 126.4), (-1.35, 130.4), (-1.38, 134.2), (-1.5, 136.8), (-1.75, 138.5), (-2.35, 139.75), (-3.2, 140.1), (-4.2, 139.9)), [6, 7, 7.8, 8.6, 10, 11.4, 12.2, 13, 13.6, 14, 14], do=gg, z=6, pod=za)
    lp = N('z-ledzwiowa-wstepujaca-prawa', ((-3.3, 108.6), (-3.25, 110), (-3.3, 113.6), (-3.2, 116.6), (-2.65, 119.0)), (5, 6), do=az, z=6, pod=[K['odn'], K['led-1']], kret=.9)
    # korzeń wewnętrzny (z ż. głównej dolnej)
    N('z-nieparzysta', ((-1.8, 113.6), (-1.95, 116.8), (-2.0, 119.2), (-1.72, 121.9)), (3.6, 4.2), zp=gd, do=az, z=6, pod=[K['odn']], kret=.5)
    # ---- ż. nieparzysta krótka i dodatkowa
    hz = N('z-nieparzysta-krotka', ((2.85, 119.0), (2.4, 120.8), (2.1, 122.8), (1.98, 124.6), (1.6, 126.1), (.6, 127.2), (-.55, 128.3), (-1.37, 129.8)), [5.6, 6.4, 7, 7.6, 8.4, 8.8, 9, 9.2], do=az, z=6, pod=[K['odn'], K['przel'], K['pp']])   # za przewodem piersiowym (s. 507)
    ll = N('z-ledzwiowa-wstepujaca-lewa', ((3.3, 108.6), (3.25, 110), (3.35, 113.4), (3.25, 116.6), (2.85, 119.0)), (5, 5.6), do=hz, z=6, pod=[K['odn'], K['led1']], kret=.9)
    N('z-nieparzysta-krotka', ((2.4, 115.0), (2.3, 117.2), (2.15, 119.6), (2.2, 121.9)), (3.6, 4.2), zp=nl, do=hz, z=6, pod=[K['odn']], kret=.5)
    c3 = [q for q in krzywa(przesun(zeb(3), .68), .3) if 3.9 < q[0] < zeb(3)[-1][0]-.75]; c3 = c3[::max(1, len(c3)//4)][::-1]
    il = N('z-miedzyzebrowa-gorna-lewa', c3+[(3.0, 142.2), (2.55, 143.5), (2.55, 146.4), (2.7, 148.4)], (2.8, 6.4), do=rg, z=6)
    hd = N('z-nieparzysta-krotka-dodatkowa', ((2.6, 142.95), (2.5, 140.4), (2.3, 137), (2.2, 133), (2.12, 129.4), (1.85, 125.4)), [3, 4.4, 5.6, 6.6, 7.2, 7.4], do=hz, zp=il, z=6, pod=[K['tch'], K['przel']])
    # ---- żż. międzyżebrowe tylne: w bruździe pod żebrem, najwyżej (nad tętnicą i nerwem)
    def pod_zebrem(i, s, ujscie, do, id_, r=(2.6, 4.6), z=6, xk=.75, **kw):
        c = [p for p in krzywa(przesun(zeb(i), .68 if i < 12 else .70), .3) if 3.9 < p[0] < zeb(i)[-1][0]-xk]; c = c[::max(1, len(c)//5)]+[c[-1]]
        q = [(s*x, h) for x, h in c[::-1]]+[(s*3.1, H_TH(i)+.0), ujscie]
        return N(id_, q, r, do=do, z=z, pod=[K['odn'], K['tch'], K['przel']], kret=.7, seed=i, **kw)
    ip = N('z-miedzyzebrowa-gorna-prawa', ((-4.9, 143.8), (-3.9, 145.1), (-2.75, 145.2), (-2.2, 143.4), (-2.1, 141.4), (-2.3, 139.7)), [3, 3.6, 4.4, 5.2, 5.8, 6.2], do=az, z=6, kret=.4)
    czesci = {}
    for i in range(2, 12):
        r = (2.5+.08*i, 4.0+.12*i)
        x = float(np.interp(H_TH(i)-.2, [119, 123, 126.4, 134, 137, 139], [2.65, 1.6, 1.4, 1.38, 1.5, 1.9]))
        if i <= 3: a = pod_zebrem(i, -1, (-2.12, H_TH(i)-.35), ip, 'z-miedzyzebrowa-gorna-prawa', r)
        else: a = pod_zebrem(i, -1, (-x, H_TH(i)-(.1 if i > 5 else .5)), az, 'z-miedzyzebrowe-tylne', r)
        czesci[(i, -1)] = a
        if i <= 2: a = pod_zebrem(i, 1, (2.52, H_TH(i)-.4), il, 'z-miedzyzebrowa-gorna-lewa', r)
        elif i == 3: a = None
        elif i <= 8: a = pod_zebrem(i, 1, (float(np.interp(H_TH(i), [129.4, 133, 137, 140.4], [2.12, 2.2, 2.3, 2.5])), H_TH(i)-.4), hd, 'z-miedzyzebrowe-tylne-lewe', r)
        else: a = pod_zebrem(i, 1, (float(np.interp(H_TH(i), [120.8, 122.8, 124.6, 126.1], [2.4, 2.1, 1.98, 1.6]))+.0, H_TH(i)+(.0 if i > 9 else -1.4)), hz, 'z-miedzyzebrowe-tylne-lewe', r)
        if a: czesci[(i, 1)] = a
    N('z-miedzyzebrowa-gorna-lewa', ((4.6, 144.1), (3.7, 145.4), (2.95, 146.1), (2.55, 146.7)), (2.8, 4.0), do=il, z=6)
    for s, ido, do in ((-1, 'z-podzebrowa', az), (1, 'z-podzebrowa-lewa', hz)):
        N(ido, ((s*7.2, 115.0), (s*6.2, 116.3), (s*4.9, 118.0), (s*3.9, 118.9), (s*2.62, 119.5)), (3.2, 5.0), do=do, z=6, pod=[K['odn']], kret=.7, seed=12)
    # gg. grzbietowe – z mięśni i skóry grzbietu, przy trzonach kręgów
    for (i, s), id_ in {(5, -1): 0, (7, -1): 0, (9, -1): 0, (6, 1): 0, (8, 1): 0, (10, 1): 0}.items():
        a = czesci[(i, s)]; p = cm(a['c'][min(range(len(a['c'])), key=lambda j: abs(a['c'][j][0]-B((s*3.35, 0))[0]))])
        N('z-miedzyzebrowe-tylne--gg-grzbietowe', ((p[0]+s*.95, p[1]-1.15), (p[0]+s*.5, p[1]-.7), p), (2.0, 3.4), do=a, z=6)
    for (i, s), a in czesci.items():
        if i in (4, 6, 8, 10): T.galazki(a, 2, 14, od=.05, do=.5, strona=0, seed=i+s)
    # ---- żż. lędźwiowe
    for i in (1, 2, 3):
        h = H_L(i)+.65
        for s in (1, -1):
            lw = ll if s > 0 else lp
            q = [(s*(9.0+.3*i), h-(3.4 if i == 1 else 2.0)), (s*7.4, h-(2.1 if i == 1 else 1.1)), (s*5.2, h-(.6 if i == 1 else .1)), (s*3.28, h+.05)]
            a = N('z-ledzwiowe', q, (2.8, 4.4), do=lw, z=5, pod=[K['ql%d' % s], K['led%d' % s], K['odn']], kret=.7, seed=i+s)
            if i > 1: N('z-ledzwiowe', ((s*3.28, h+.05), (s*2.3, h+.0), (.4 if s > 0 else -2.0, h+.1), (-1.75, h+.35)) if s > 0 else ((s*3.28, h+.05), (-2.5, h+.1), (-1.8, h+.3)), (4.4, 5.0), zp=lw, do=gd, z=5, pod=[K['odn'], K['pp']])
    # ---- gałęzie trzewne
    for h, h2 in ((135.0, 134.0), (133.2, 132.2), (131.5, 130.9)):
        a = N('z-przelykowe', ((.75, h+.9), (.2, h+.25), (-.55, h-.35), (-1.37, h2)), (1.5, 3.2), do=az, z=6, kret=.5)
        for t in ((.05, h+.95), (.55, h-.15)): N('z-przelykowe', (t, ((t[0]*.6+.02), (t[1]+h*3+.4)/4), (-.05, h+.02)), (1.0, 1.7), do=a, z=6, p=2)
    a = N('z-nk--przelykowe', ((.75, 132.6), (1.0, 131.4), (1.35, 129.4), (1.35, 126.5)), (1.5, 3.2), do=hz, z=6, kret=.5)
    N('z-nk--przelykowe', ((.35, 131.9), (.7, 131.5), (1.12, 130.7)), (1.0, 1.7), do=a, z=6, p=2)
    a = N('z-oskrzelowe', ((-3.7, 135.4), (-2.9, 136.5), (-2.25, 137.6), (-1.95, 138.9)), (1.6, 3.2), do=az, z=6, kret=.5)
    N('z-oskrzelowe', ((-3.0, 135.6), (-2.75, 136.2), (-2.55, 137.1)), (1.0, 1.7), do=a, z=6, p=2)
    N('z-osierdziowe', ((-4.7, 130.4), (-3.7, 130.9), (-2.4, 131.0), (-1.36, 131.6)), (2, 3.4), do=az, z=6, kret=.6)
    N('z-srodpiersiowe', ((-.05, 125.9), (-.5, 125.3), (-1.42, 125.9)), (2.6, 3.2), do=az, z=6, poczatek='przeciety')
    N('z-nk--srodpiersiowe', ((.75, 123.9), (1.2, 123.4), (2.04, 123.9)), (2.6, 3.2), do=hz, z=6, poczatek='przeciety')
    # ---- podpisy
    p = lambda i, x, y, kk, c, pr=1, **kw: T.podpis(i, x, y, kk, B(c), pr, w='przod', **kw)
    p('z-nieparzysta', 165, 640, 'p', (-1.38, 127)); p('z-nieparzysta-krotka', 835, 680, 'l', (.6, 127.2)); p('z-nieparzysta-krotka-dodatkowa', 835, 520, 'l', (2.15, 131.4)); p('z-glowna-gorna', 165, 310, 'p', (-4.4, 139.6))
    p('z-miedzyzebrowe-tylne', 165, 505, 'p', (-8.6, 131.5)); p('z-miedzyzebrowe-tylne-lewe', 835, 600, 'l', (9.6, 126.6)); p('z-miedzyzebrowa-gorna-prawa', 165, 180, 'p', (-2.2, 143.4)); p('z-miedzyzebrowa-gorna-lewa', 835, 180, 'l', (2.5, 143.9))
    p('z-ramienno-glowowa-lewa', 835, 70, 'l', (4.4, 148.8)); p('z-ledzwiowa-wstepujaca-prawa', 165, 1010, 'p', (-3.3, 113.0)); p('z-ledzwiowa-wstepujaca-lewa', 835, 1010, 'l', (3.35, 113.0)); p('z-podzebrowa', 165, 880, 'p', (-6.0, 116.5)); p('z-podzebrowa-lewa', 835, 900, 'l', (6.0, 116.5))
    p('z-glowna-dolna', 165, 1100, 'p', (-1.8, 110.2), 2); p('z-nerkowa-lewa', 835, 960, 'l', (4.3, 114.5), 2); p('z-przelykowe', 330, 470, 'p', (-.55, 132.8), 2); p('z-osierdziowe', 360, 560, 'p', (-3.7, 130.9), 2); p('z-oskrzelowe', 350, 430, 'p', (-3.2, 136.1), 2)
    p('z-srodpiersiowe', 400, 690, 'p', (-.5, 125.3), 3); p('z-nk--srodpiersiowe', 600, 740, 'l', (1.2, 123.4), 3); p('z-nk--przelykowe', 600, 640, 'l', (1.4, 128.4), 2); p('z-miedzyzebrowe-tylne--gg-grzbietowe', 720, 545, 'l', (3.9, 131.3), 2); p('z-ledzwiowe', 835, 1090, 'l', (7.4, 113.3-1.7), 2)
    t = lambda n, x, y, kk, c, l=None, pr=2: T.napis_tla(n, x, y, kk, B(c), l, pr)
    t('tchawica', 570, 210, 'l', (.6, 143.6), 'trachea'); t('przełyk', 590, 470, 'l', (1.0, 134.2), 'oesophagus'); t('oskrzele główne prawe', 360, 385, 'p', (-3.3, 135.6), 'bronchus principalis dexter', 3); t('przewód piersiowy', 450, 790, 'p', (.1, 122.4), 'ductus thoracicus')
    t('odnogi przepony', 600, 860, 'l', (2.7, 118.6), 'crura diaphragmatis'); t('m. lędźwiowy większy (odcięty)', 660, 1130, 'l', (4.6, 108.4), 'm. psoas major'); t('żebro VIII', 720, 610, 'l', (8, 128.2), 'costa VIII', 3); t('trzon Th10', 530, 700, 'l', (.8, 124.9), None, 3)
    T.przejscie('aorta-piersiowa', 'z-glowna-gorna', 268, 118, 'g', 'Żyły główne'); T.przejscie('aorta-brzuszna', 'z-glowna-dolna', 330, 1138, 'd', 'Żyła główna dolna')
    return T
if __name__ == '__main__':
    podklad(); naczynia().zapisz()
