#!/usr/bin/env python3
"""Tablica 3 „aorta-piersiowa”: łuk aorty i aorta piersiowa na tylnej ścianie klatki, od przodu (serce, płuca i przednia ściana usunięte).
Fakty: Bochenek t. V, s. 246–247 (przebieg), 254–257 (gałęzie łuku), 302, 360–364 (gałęzie aorty piersiowej)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T1_wspolne import *
H = 1180; k = 28.2
def B(p): return (500+p[0]*k, 34+(152.6-p[1])*k)
def bb(*q): return [B(p) for p in q]
def cm(q): return ((q[0]-500)/k, 152.6-(q[1]-34)/k)
XK = 11.4                                        # tu ucięte żebra
def zeb(i):
    """Oś tylnej części żebra i (cm) do miejsca ucięcia."""
    a = ZEBRA[i][0]; q = zebro(i) if i < 11 else krzywa(zebro(i), .4); lim = min(XK, a*.955)
    return [p for p in q if p[0] <= lim]+[min(q, key=lambda p: abs(p[0]-lim))]
def przesun(q, d):                                # równoległa w dół o d cm
    out = []
    for j, p in enumerate(q):
        a, b = q[max(0, j-1)], q[min(len(q)-1, j+1)]; l = math.dist(a, b) or 1; nx, ny = (b[1]-a[1])/l, -(b[0]-a[0])/l
        out.append((p[0]+nx*d, p[1]+ny*d))
    return out
def Hs(i): return H_TH(i)-.55                      # poziom przestrzeni i przy kręgosłupie
TCH = [(-.35, 152.4), (-.35, 146), (-.25, 141), (-.2, 138.9)]
OSK_L = [(-.1, 139.0), (1.1, 137.5), (3.1, 136.0), (5.4, 134.7), (6.9, 134.1)]
OSK_P = [(-.3, 139.0), (-1.5, 137.0), (-3.1, 135.1), (-4.7, 133.5)]
PRZ = [(.25, 152.4), (.45, 148), (.55, 143), (.45, 139), (.1, 135.6), (-.05, 132), (.25, 128.8), (1.1, 126), (1.95, 124.2)]
AOZ = [(3.2, 138.5), (3.38, 137.2), (3.1, 134.4), (2.65, 130.6), (2.1, 126.8), (1.5, 123.2), (1.05, 120.2)]
K = {}
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    ob = lambda g: (g, lustro(g)); t = lambda g: pkt(g, B)
    def kosc(g, r, **kw):
        a = dict(faktura=.30, ziarno=8, plamy=1.2, kontur=1.6, cien=(3, 6, 6, .32)); a.update(kw); P.bryla(t(g), 'kosc', r=r*k, **a)
    # tło ściany: miękki cień całej klatki
    brz = {i: zeb(i) for i in range(1, 13)}
    sc = K_([(x, h) for x, h in [(0, 149.6), (3.4, 149), (6.0, 146.6), (8.9, 142.6), (10.6, 138), (11.4, 132), (11.6, 125), (11.4, 118), (9.6, 115), (0, 113.6)]]+[(-x, h) for x, h in [(9.6, 115), (11.4, 118), (11.6, 125), (11.4, 132), (10.6, 138), (8.9, 142.6), (6.0, 146.6), (3.4, 149)]])
    P.cien(t(sc), 8, 14, 20, .30)
    P.bryla(t(sc), ('#8b5a4c', '#c99a88', '#ecc9b8', '#6f4437'), r=40, wyp=.35, plamy=1.4, kontur=1.2, faktura=.2, ziarno=6)
    # mięśnie międzyżebrowe: przyśrodkowo włókna zewnętrznego (w bok i w dół), bocznie wewnętrznego (w dół i przyśrodkowo)
    for i in range(1, 12):
        g, d = krzywa(przesun(brz[i], .45), .25), krzywa(przesun(brz[i+1], -.45), .25)
        g, d = [p for p in g if p[0] > 2.4], [p for p in d if p[0] > 2.4]
        if len(g) < 6 or len(d) < 6: continue
        n = min(len(g), len(d)); xk = min(g[-1][0], d[-1][0]); gi = lambda q, x: min(q, key=lambda p: abs(p[0]-x))
        pole = Polygon(g+d[::-1]).buffer(0)
        for s in (1, -1):
            wl = []; rnd = random.Random(i*3+s)
            for _ in range(130):
                x = rnd.uniform(2.6, xk); przej = 6.1; zew = x < przej+rnd.uniform(-.5, .5); u = gi(g, x); v = gi(d, x+(1.5 if zew else -1.5)); q0, q1 = rnd.uniform(0, .5), rnd.uniform(.55, 1)
                wl.append([B((s*(u[0]+(v[0]-u[0])*q), u[1]+(v[1]-u[1])*q)) for q in (q0, (q0+q1)/2, q1)])
            q = pole if s == 1 else lustro(pole)
            P.bryla(t(q), 'miesien', r=20, wlokna=wl, w_moc=.95, wyp=.55, kontur=1.0, plamy=1.2)
            P.bryla(t(q.intersection(box(-6.4, 100, 6.4, 160))), ('#a39277', '#e2d6bf', '#fdf7ea', '#8a795c'), r=14, wyp=.4, op=.34, kontur=0, wlokna=wl[::2], w_moc=.6, wtop=(t(box(6.0 if s > 0 else -20, 100, 20 if s > 0 else -6.0, 160)), 24))   # błona międzyżebrowa wewnętrzna
    # żebra
    for i in range(12, 0, -1):
        for s in (1, -1):
            q = [(s*x, h) for x, h in brz[i]]; r0 = .60 if 1 < i < 11 else .52; g = S_(q, [.5]+[r0]*(len(q)-1)); e, f = q[-1], q[-3]
            kat = math.degrees(math.atan2(-(B(e)[1]-B(f)[1])*-1, B(e)[0]-B(f)[0])); E = B(e)
            pol = affinity.rotate(box(E[0], E[1]-60, E[0]+90, E[1]+60), kat, origin=E); el = affinity.rotate(affinity.scale(Point(E).buffer(1, 24), r0*k*.42, r0*k*1.0), kat, origin=E)
            gg = t(g).difference(pol).union(el)
            P.bryla(gg, 'kosc', r=.6*k, faktura=.30, ziarno=8, plamy=1.2, kontur=1.6, cien=(3, 7, 6, .36))
            P.bryla(el, ('#a88c62', '#e9d9b6', '#fff6df', '#6f5636'), r=3, wyp=.4, kontur=1.2); P.bryla(el.buffer(-3.2), ('#a87a4c', '#d9b98a', '#f0dcb4', '#8a6238'), r=4, wyp=.3, faktura=2.4, ziarno=2.6, kontur=.7)
            K.setdefault('zebra', {})[(i, s)] = gg
    # kręgosłup: wyrostki poprzeczne, trzony, krążki
    trz = [(151.6, 1.32, .62), (150.3-.35, 1.42, .66)]+[(H_TH(i), 1.42+.055*i, .93) for i in range(1, 13)]+[(H_L(1)-.15, 2.25, 1.25), (H_L(2), 2.35, 1.3)]
    for i in range(1, 13):
        for s in (1, -1): kosc(S_([(s*1.2, H_TH(i)+.15), (s*2.3, H_TH(i)+.35), (s*3.2, H_TH(i)+.62)], [.62, .52, .58]), .5)
    kr = K_([(-1.35, 152.6), (1.35, 152.6), (1.6, 146), (2.1, 120), (2.3, 112), (-2.3, 112), (-2.1, 120), (-1.6, 146)])
    P.bryla(t(kr), ('#8ea3a3', '#cfdcd8', '#f5fbf8', '#5c7173'), r=1.5*k, kontur=1.4, cien=(3, 6, 7, .34))
    for h, w, d in trz: kosc(trzon(h, w, d), 1.15, cien=(1, 2, 3, .25))
    P.bryla(t(K_([(-.55, 152.6), (.55, 152.6), (.75, 140), (.95, 120), (1.0, 112), (-1.0, 112), (-.95, 120), (-.75, 140)])), 'sciegno', r=10, wyp=.3, op=.34, kontur=.8, konturop=.5, wlokna=[bb((x, 152), (x*1.3, 135), (x*1.6, 112)) for x in (-.5, -.3, -.1, .1, .3, .5)], w_moc=.8)
    # mm. pochyłe przednie (kikuty) – za nimi t. podobojczykowa
    for s in (1, -1): K['poch%d' % s] = P.miesien(bb((s*1.7, 152.2), (s*2.9, 149.6), (s*4.4, 146.5)), bb((s*2.5, 153.4), (s*4.2, 150.4), (s*5.4, 146.4)), n=24, sciegna=(.04, .12), w_moc=.9)
    # przepona: część lędźwiowa z rozworem aortowym
    pz = [(1.0, 112.4), (1.8, 114.6), (2.05, 117.2), (1.95, 118.8), (1.05, 120.0), (.15, 118.8), (0, 117.2), (-.25, 114.6), (-.5, 112.4), (-1.9, 112.4), (-2.3, 114.8), (-3.4, 116.6), (-5.4, 116.9), (-7.2, 115.6), (-8.6, 114.0), (-9.1, 115.2), (-7.6, 117.5), (-5.0, 119.7), (-2.0, 121.2), (1.0, 121.7), (4.0, 121.2), (7.0, 119.7), (9.4, 117.5), (10.8, 115.2), (10.3, 114.0), (8.9, 115.6), (7.2, 116.9), (5.4, 116.6), (4.3, 114.8), (3.7, 112.4)]
    K['przep'] = t(K_(pz)); wl = []; rnd = random.Random(8)
    for _ in range(330):
        a = rnd.uniform(-80, 80); q0, q1 = sorted((rnd.uniform(.12, 1), rnd.uniform(.12, 1))); ar = math.radians(a); c0 = (.9+1.5*math.sin(ar), 113.5+2*abs(math.cos(ar))+rnd.uniform(-1, 1)); c1 = (1.0+9.9*math.sin(ar)*(.5+.5*abs(math.sin(ar))), 114.6+7.0*math.cos(ar))
        wl.append([B((c0[0]+(c1[0]-c0[0])*q, c0[1]+(c1[1]-c0[1])*q)) for q in (q0, (q0+q1)/2, q1)])
    P.bryla(K['przep'], ('#7d3c38', '#c07f71', '#ecbcab', '#5e2b29'), r=22, wlokna=wl, w_moc=.95, plamy=1.1, kontur=1.6, cien=(4, 7, 9, .4))
    P.kreska(bb((1.9, 115.6), (2.08, 117.4), (1.9, 118.9), (1.05, 120.05), (.2, 118.9), (0, 117.4), (.1, 115.6)), '#f3e6cf', 6, .75); P.kreska(bb((-9.0, 115.5), (-7.6, 117.4), (-5.0, 119.6), (-2.0, 121.1), (1.0, 121.6), (4.0, 121.1), (7.0, 119.6), (9.4, 117.4), (10.7, 115.5)), '#f6d9c8', 4, .7)       # więzadło łukowate pośrodkowe
    # przełyk
    K['przel'] = t(S_(PRZ, [.88, .9, .92, .92, .95, .97, .97, .95, .92]))
    c = krzywa(bb(*PRZ), 4); wl = [[(p[0]+o, p[1]) for p in c[a:a+26]] for a in range(0, len(c)-26, 5) for o in random.Random(a).sample([-20, -15, -10, -5, 0, 5, 10, 15, 20], 4)]
    P.bryla(K['przel'], ('#9a5a4e', '#d79c8b', '#f6d2c4', '#6b352d'), r=22, wlokna=wl, w_moc=.8, plamy=1, kontur=1.6, cien=(5, 8, 8, .38))
    ex, ey = B(PRZ[-1]); el = affinity.rotate(affinity.scale(Point(ex, ey+4).buffer(1, 24), 27, 11), -28, origin=(ex, ey)); P.bryla(el, ('#b98478', '#efcfc2', '#fdece4', '#6b352d'), r=5, wyp=.5, kontur=1.3); P.bryla(affinity.scale(el, .55, .42), ('#5e2b26', '#8a4840', '#b97a6e', '#5e2b26'), r=4, wyp=-.6, kontur=.8)
    # tchawica i oskrzela główne
    tc = [S_(TCH, .92), S_(OSK_L, [.78, .74, .70, .66, .62]), S_(OSK_P, [.86, .82, .78, .72])]
    K['tch'] = t(G_(unary_union(tc), .25)); K['oskL'] = t(tc[1]); K['oskP'] = t(tc[2])
    P.bryla(K['tch'], ('#a98f86', '#e6d3c9', '#fcf1ea', '#7d5f56'), r=24, plamy=.8, kontur=1.6, cien=(5, 8, 8, .36))
    def chrz(os, r, a, b, kr=.62):
        c = krzywa(bb(*os), 1.5); s = dlugosci(c); d = a*k
        while d < s[-1]-b*k:
            j = min(range(len(c)), key=lambda q: abs(s[q]-d)); p, q = c[max(0, j-2)], c[min(len(c)-1, j+2)]; l = math.dist(p, q); ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; R = r*k
            lin = [(c[j][0]-uy*R*x*(-1)+ux*R*.26*(1-x*x), c[j][1]+ux*R*x*(-1)+uy*R*.26*(1-x*x)) for x in (-.95, -.6, 0, .6, .95)]
            P.bryla(szereg(lin, 5.0), 'chrzastka', r=5, kontur=1.0, cien=(1, 2, 2, .25)); d += kr*k
    chrz(TCH, .93, .35, .5); chrz(OSK_L[1:], .70, .1, .25, .55); chrz(OSK_P[1:], .80, .0, .25, .55)
    for os, r, kt in ((TCH[:2][::-1], .92, -90), (OSK_L, .62, None), (OSK_P, .72, None)):
        e, f = B(os[-1]), B(os[-2]); kat = math.degrees(math.atan2(e[1]-f[1], e[0]-f[0])); o = affinity.rotate(affinity.scale(Point(e).buffer(1, 24), r*k*.36, r*k), kat, origin=e)
        P.bryla(o, ('#a98f86', '#efe0d6', '#fffaf5', '#7d5f56'), r=4, wyp=.4, kontur=1.2); P.bryla(affinity.scale(o, .72, .78), ('#5b3a34', '#8d655b', '#b9958a', '#5b3a34'), r=6, wyp=-.7, kontur=.8)
    P.bryla(t(S_([(2.8, 138.0), (2.3, 137.4), (1.75, 136.75)], [.30, .24, .27])), 'sciegno', r=7, cien=(3, 5, 5, .35), kontur=1.4); P.bryla(t(elipsa(1.72, 136.72, .13, .26, -40)), ('#8c7c5a', '#d8ccab', '#fffdf2', '#776a4e'), r=3, kontur=.8)
    # tylna ściana osierdzia – odcięty płat (dla gg. osierdziowych)
    K['osier'] = t(K_([(3.9, 131.9), (5.4, 132.5), (7.0, 131.8), (7.7, 129.6), (7.4, 127.2), (6.0, 125.9), (4.5, 126.3), (3.7, 128.0), (3.5, 130.2)]))
    P.bryla(K['osier'], ('#b9a183', '#ede0c8', '#fffaf0', '#8c7455'), r=9, wyp=.6, op=.86, kontur=1.4, faktura=.5, ziarno=9, cien=(5, 8, 8, .36), wlokna=[bb((4+j*.35, 132), (4.2+j*.33, 129), (4.4+j*.28, 126.3)) for j in range(9)], w_moc=.35)
    P.wygas(dol=34); P.zapisz('aorta-piersiowa')

def naczynia():
    T = Tablica('aorta-piersiowa', 'Łuk aorty i aorta piersiowa', H, 'klatka', 'arcus aortae et aorta thoracica', 'tylna ściana klatki piersiowej od przodu')
    T.widok('przod', 'Tylna ściana klatki piersiowej', 0, 0, 1000, H, 'od przodu; serce i płuca usunięte')
    N = T.naczynie; W = dict(w='przod')
    ao = N('aorta-wstepujaca', bb((-1.05, 133.8), (-1.45, 135.9), (-1.35, 137.6), (-1.0, 138.6)), (39, 37), z=7, **W)
    la = N('luk-aorty', bb((-1.0, 138.6), (.1, 139.75), (1.5, 139.95), (2.6, 139.4), (3.2, 138.5)), [37, 36, 35, 34, 32.5], od=ao, z=7, klin=False, pod=K['oskL'].intersection(box(B((2.0, 0))[0], 0, 1000, H)), **W)
    ap = N('aorta-piersiowa', bb(*AOZ), [32.5, 32, 31.5, 31, 30, 28.5, 27], od=la, z=7, klin=False, pod=[K['oskL'], K['przel'], K['przep']], **W)
    N('aorta-brzuszna', bb((1.05, 120.2), (.95, 117.6), (.92, 114.6)), (27, 25), od=ap, z=7, klin=False, pod=K['przep'], koniec='przeciety', tlo=True, **W)
    pr = N('pien-ramienno-glowowy', bb((-.75, 139.0), (-1.3, 141.2), (-2.3, 143.6)), (19, 15.5), od=la, z=7, **W)
    N('t-szyjna-wspolna-prawa', bb((-2.3, 143.6), (-2.5, 146.2), (-2.75, 151.2)), (12.5, 11.5), od=pr, z=7, klin=False, koniec='przeciety', **W)
    N('t-podobojczykowa-prawa', bb((-2.3, 143.6), (-3.3, 145.9), (-5.2, 147.3), (-7.4, 146.8), (-9.6, 144.8)), (13.5, 12), od=pr, z=7, klin=False, pod=K['poch-1'], koniec='przeciety', **W)
    N('t-szyjna-wspolna', bb((1.3, 139.9), (1.55, 143.2), (2.1, 147.2), (2.75, 151.2)), (12.5, 11.5), od=la, z=7, koniec='przeciety', **W)
    ps = N('t-podobojczykowa', bb((2.45, 139.5), (2.75, 142.8), (3.5, 145.7), (5.2, 147.3), (7.4, 146.8), (9.6, 144.8)), (13.5, 12), od=la, z=7, pod=K['poch1'], koniec='przeciety', **W)
    # ---- tt. międzyżebrowe tylne III–XI i podżebrowe
    POCZ = {3: 137.0, 4: 135.7, 5: 134.1, 6: 132.3, 7: 130.4, 8: 128.3, 9: 126.1, 10: 124.0, 11: 122.2, 12: 120.6}
    xa = lambda h: float(np.interp(-h, [-p[1] for p in AOZ], [p[0] for p in AOZ])) if h >= 120.2 else 1.05
    zak = [K['przel'], K['tch'], K['przep']]
    for i in range(3, 13):
        for s in (1, -1):
            id_ = 'tt-miedzyzebrowe-tylne' if i < 12 else 't-podzebrowa'; h0 = POCZ[i]; hs = Hs(i) if i < 12 else H_TH(12)-.6; x0 = xa(h0)
            ax = s if i > 9 or s < 0 else s
            dol = [p for p in krzywa(przesun(zeb(i), .80 if i < 12 else .85), .3) if 4.9 < p[0] < zeb(i)[-1][0]-.75]; dol = dol[::max(1, len(dol)//5)]+[dol[-1]] if dol else []
            if i == 12: dol = [(4.6, H_TH(12)-1.75), (6.2, H_TH(12)-3.0), (7.6, H_TH(12)-4.4), (8.6, H_TH(12)-5.6)] if s > 0 else [(4.6, H_TH(12)-1.75), (5.7, H_TH(12)-3.2), (6.5, H_TH(12)-4.8), (6.95, H_TH(12)-5.9)]
            b0 = 1.75+.05*i
            q = [(x0, h0), (s*(b0*.6) if s < 0 else max(x0+.5, b0*.8), h0+(hs-h0)*(.45 if s < 0 else .35)), (s*(b0+.35) if s < 0 else max(x0+1.15, b0+.45), h0+(hs-h0)*.86), (s*3.6 if s < 0 else max(3.7, x0+1.6), hs+.02)]+[(s*x, h) for x, h in dol]
            q = [q[0]]+[p for j, p in enumerate(q[1:]) if j < 3 or abs(p[0]) > abs(q[3][0])+.5]
            c = N(id_, bb(*q), (5.2, 3.0), od=ap if h0 >= 120.2 else 'aorta-brzuszna', z=4, g=0 if i < 12 else 0, pod=zak, kret=.8, seed=i, **W)
            if i in (4, 6, 8, 10): T.galazki(c, 2, 15, od=.45, do=.92, seed=i+s)
            if i == 8:                                     # gałąź grzbietowa – przy głowie żebra ku tyłowi
                a = cm(c['c'][min(range(len(c['c'])), key=lambda j: abs(c['c'][j][0]-B((s*3.5, 0))[0]))]); N('g-grzbietowa', bb(a, (a[0]+s*.35, a[1]-.55), (a[0]+s*.75, a[1]-1.05)), (3.2, 2.0), od=c, z=4, g=1, p=2, zakryte=[(.45, 1)], tlo=True, **W)
    # t. międzyżebrowa najwyższa (z t. podobojczykowej) – dwie pierwsze przestrzenie
    for s, r_ in ((1, 't-podobojczykowa'), (-1, 't-podobojczykowa-prawa')):
        m = N('t-miedzyzebrowa-najwyzsza', bb((s*3.95, 146.5), (s*3.45, 145.9), (s*3.35, 144.6), (s*3.6, 143.4), (s*4.8, 142.9), (s*6.8, 141.2)), (3.6, 1.8), od=r_, z=3, g=1, p=2, tlo=True, kret=.6, **W)
        N('t-miedzyzebrowa-najwyzsza', bb((s*3.4, 145.6), (s*4.2, 145.4), (s*5.2, 144.6)), (2.4, 1.4), od=m, z=3, g=1, p=2, tlo=True, **W)
    # ---- gałęzie trzewne
    b = lambda i, q, r, **kw: N(i, bb(*q), r, **{**dict(od=ap, z=7, kret=.6, w='przod'), **kw})
    o = b('gg-oskrzelowe', ((3.0, 133.6), (3.95, 133.3), (4.7, 133.7), (5.3, 134.4), (6.2, 134.4)), (4.6, 2.4), pod=[K['oskL']])                       # wspólny pień lewych
    b('gg-oskrzelowe', ((4.2, 133.35), (5.2, 133.0), (6.0, 133.4), (6.6, 134.0)), (3.2, 1.8), od=o, pod=[K['oskL']], seed=2)
    b('gg-oskrzelowe', ((3.15, 134.9), (1.6, 134.6), (-.4, 135.2), (-2.2, 135.4), (-3.4, 134.7), (-4.3, 133.8)), (4.2, 2.0), z=6, pod=[K['oskP'], K['oskL'], K['przel']], seed=3)
    for j, (h, w) in enumerate(((133.2, .3), (131.5, .1), (129.8, .35), (128.2, .5))):
        x = xa(h); c = b('gg-przelykowe', ((x, h), (x-1.25, h-.35), (w+.35, h-1.15), (w-.15, h-2.0)), (4.0, 1.5), seed=j+4); a = cm(T.punkt(c, .62)); b('gg-przelykowe', (a, (a[0]-.55, a[1]+.0), (a[0]-1.0, a[1]-.35)), (2.0, .9), od=c, p=2, seed=j)
    for j, (h, s) in enumerate(((132.6, 1), (127.2, 1), (124.4, 1), (123.4, -1))):
        x = xa(h); b('gg-srodpiersiowe', ((x, h), (x+s*.75, h-.45), (x+s*1.45, h-.5), (x+s*1.95, h-1.15)), (2.6, 1.0), seed=j+9, pod=K['przel']); a = cm(T.punkt(T.czesci[-1], .55)); b('gg-srodpiersiowe', (a, (a[0]+s*.3, a[1]-.5), (a[0]+s*.35, a[1]-1.0)), (1.6, .8), od=T.czesci[-1], p=2, seed=j)
    for j, q in enumerate((((2.6, 130.3), (3.7, 130.6), (4.9, 130.3), (6.0, 130.8), (6.8, 130.4)), ((2.45, 129.2), (3.6, 128.8), (4.8, 128.8), (5.9, 128.0), (6.6, 127.4)))):
        c = b('gg-osierdziowe', q, (3.0, 1.1), seed=j+13); a = cm(T.punkt(c, .6)); b('gg-osierdziowe', (a, (a[0]+.5, a[1]-.6), (a[0]+.7, a[1]-1.2)), (1.7, .8), od=c, p=2, seed=j)
    # tt. przeponowe górne biegną na GÓRNEJ (tylnej w tym widoku) powierzchni części lędźwiowej (s. 361): pień wzdłuż krawędzi, gałązki pod przeponą
    G = K['przep']; gx0, _, gx1, _ = G.bounds
    def kraw(x, e):
        X = B((x, 0))[0]; i = LineString([(X, 0), (X, H)]).intersection(G); return cm((X, i.bounds[1]-e))
    for s, h0, xs in ((1, 122.7, (2.6, 3.9, 5.3, 6.7, 7.9)), (-1, 122.6, (-.7, -2.1, -3.6, -5.0, -6.2))):
        q = [(xa(h0), h0)]+[kraw(x, e) for x, e in zip(xs, (5, 4.5, 4, 1, -9))]
        c = b('tt-przeponowe-gorne', q, (3.8, 1.5), seed=s+3, pod=G, kret=.3)
        for t0, dx in ((.34, .7), (.56, .9), (.78, 1.0)): a = cm(T.punkt(c, t0)); b('tt-przeponowe-gorne', (a, (a[0]+s*.25, a[1]-.8), (a[0]+s*dx*.6, a[1]-2.0)), (2.1, .9), od=c, pod=G, seed=int(t0*10))
    # ---- podpisy
    p = lambda i, x, y, kk, c, pr=1: T.podpis(i, x, y, kk, B(c), pr, w='przod')
    p('t-szyjna-wspolna-prawa', 330, 70, 'p', (-2.7, 149.6)); p('t-podobojczykowa-prawa', 238, 170, 'p', (-7.8, 146.5)); p('pien-ramienno-glowowy', 176, 296, 'p', (-1.7, 142.3))
    p('t-szyjna-wspolna', 670, 70, 'l', (2.6, 149.9)); p('t-podobojczykowa', 764, 170, 'l', (7.8, 146.5)); p('luk-aorty', 838, 336, 'l', (2.1, 139.6)); p('aorta-piersiowa', 850, 640, 'l', (2.9, 131.9))
    p('gg-oskrzelowe', 850, 430, 'l', (5.0, 133.1)); p('gg-osierdziowe', 850, 730, 'l', (5.6, 128.3)); p('tt-miedzyzebrowe-tylne', 150, 470, 'p', (-7.0, 133.3)); p('gg-przelykowe', 150, 640, 'p', (.6, 130.5))
    p('gg-srodpiersiowe', 850, 820, 'l', (3.0, 126.5)); p('tt-przeponowe-gorne', 850, 940, 'l', kraw(5.0, 4)); p('t-podzebrowa', 846, 1060, 'l', (7.6, 115.2))
    p('aorta-wstepujaca', 170, 540, 'p', (-1.1, 135), 2); p('aorta-brzuszna', 620, 1150, 'l', (.95, 116), 2); p('t-miedzyzebrowa-najwyzsza', 780, 240, 'l', (4.8, 142.9), 2); p('g-grzbietowa', 850, 700, 'l', (3.9, 128.6), 2)
    t = lambda n, x, y, kk, c, l=None, pr=2: T.napis_tla(n, x, y, kk, B(c), l, pr)
    t('tchawica', 420, 120, 'p', (-.7, 148), 'trachea'); t('oskrzele główne prawe', 300, 620, 'p', (-3.6, 134.5), 'bronchus principalis dexter'); t('oskrzele główne lewe', 720, 500, 'l', (4.6, 135.1), 'bronchus principalis sinister'); t('przełyk', 420, 760, 'p', (-.2, 131.2), 'oesophagus')
    t('przepona – część lędźwiowa', 250, 1080, 'p', (-5, 118.2), 'diaphragma, pars lumbalis'); t('m. pochyły przedni', 260, 110, 'p', (-4.3, 149.8), 'm. scalenus anterior'); t('I żebro', 230, 230, 'p', (-4.7, 146.4), 'costa I'); t('trzon Th9', 300, 860, 'p', (-1.3, 127.4)); t('XII żebro', 846, 1010, 'l', (zeb(12)[-1][0]-.35, zeb(12)[-1][1]+.25), 'costa XII')
    t('osierdzie (odcięte)', 760, 600, 'l', (7.0, 131.0), 'pericardium'); t('mm. międzyżebrowe', 170, 700, 'p', (-8.6, 126.7), 'mm. intercostales'); t('rozwór aortowy', 640, 1040, 'l', (1.95, 118.6), 'hiatus aorticus')
    t('więzadło tętnicze', 700, 470, 'l', (2.1, 137.2), 'lig. arteriosum')
    # ---- przejścia
    T.przejscie('szyja', 't-szyjna-wspolna', 592, 20, 'g', 'Szyja');
    T.przejscie('serce', 'aorta-wstepujaca', 372, 622, 'd', 'Serce'); T.przejscie('aorta-brzuszna', 'aorta-brzuszna', 525, 1158, 'd', 'Aorta brzuszna'); T.przejscie('pacha', 't-pachowa', 862, 262, 'p', 'Bark')
    return T
if __name__ == '__main__':
    podklad(); naczynia().zapisz()
