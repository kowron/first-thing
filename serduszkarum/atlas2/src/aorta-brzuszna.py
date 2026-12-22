#!/usr/bin/env python3
"""Tablica 18 „aorta-brzuszna”: tylna ściana jamy brzusznej od przodu (mężczyzna), przewód pokarmowy i żyły usunięte.
Fakty: Bochenek t. V, s. 365–373 (gałęzie parzyste), 374, 380, 387 (początki nieparzystych), 390 (t. krzyżowa pośrodkowa); t. IV – nerki."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T6_wspolne import *
H = 1130; k = 28.0
def B(p): return (500+p[0]*k, 14+(129.6-p[1])*k)
def bb(*q): return [B(p) for p in q]
def cm(q): return ((q[0]-500)/k, 129.6-(q[1]-14)/k)
AO = [(1.0, 122.4), (.95, 120), (.9, 117), (.8, 113), (.65, 109), (.5, 105.7)]
xa = lambda h: float(np.interp(-h, [-p[1] for p in AO], [p[0] for p in AO]))
def m(s, *q): return [B((s*x, y)) for x, y in q]
MOCZ = {1: [(4.35, 113.4), (4.3, 110.4), (4.5, 107), (4.25, 104), (3.75, 102.2), (3.85, 100.4), (4.5, 98.2), (5.2, 95.8), (5.15, 93.6), (4.4, 91.8)], -1: [(-4.3, 112.6), (-4.2, 110), (-4.45, 107), (-4.85, 103.6), (-4.85, 101.4), (-4.4, 99.9), (-4.5, 98.2), (-5.15, 95.8), (-5.1, 93.6), (-4.4, 91.8)]}
K = {}; MIE = ('#7a3a35', '#bf7c6e', '#eab7a6', '#5e2b29')
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); t = lambda g: pkt(g, B)
    def kosc(g, r, **kw):
        a = dict(faktura=.32, ziarno=8, plamy=1.2, kontur=1.6, cien=(3, 6, 6, .34)); a.update(kw); P.bryla(t(g), 'kosc', r=r*k, **a)
    rnd = random.Random(4)
    # ściana boczna: m. poprzeczny brzucha (włókna poziome)
    for s in (1, -1):
        g = K_([(s*x, y) for x, y in [(4, 120), (8, 124), (12.4, 123.6), (14.4, 119), (14.2, 113), (14.0, 109), (13.8, 105.4), (12, 105.6), (4, 106)]])
        wl = []
        for _ in range(260):
            y = rnd.uniform(104.6, 123); x = rnd.uniform(5, 13); wl.append([B((s*x, y)), B((s*(x+.9), y-.12)), B((s*(x+rnd.uniform(1.4, 3)), y-.35))])
        P.bryla(t(g), ('#8d4f46', '#cf9d8d', '#f0cdbd', '#6d3a33'), r=60, wlokna=wl, w_moc=.8, wyp=.5, plamy=1.4, kontur=1.2)
        # rozcięgno przyczepu przy m. czworobocznym
        P.bryla(t(K_([(s*x, y) for x, y in [(6, 117), (9.6, 115.6), (10.6, 111), (10.4, 106), (6, 105)]])), 'sciegno', r=20, wyp=.3, op=.62, kontur=0, wlokna=wl[::2], w_moc=.5, wtop=(t(box(10, 90, 20, 125) if s > 0 else box(-20, 90, -10, 125)), 18))
    # miednica mała – tło za kością krzyżową
    P.bryla(t(K_([(-8.6, 100), (0, 101), (8.6, 100), (9.2, 95), (8.0, 90), (4, 87), (-4, 87), (-8.0, 90), (-9.2, 95)])), ('#7c463e', '#b98274', '#dcb0a0', '#6d3a33'), r=50, wyp=-.4, plamy=1.4, kontur=0)
    # m. gruszkowaty
    for s in (1, -1): P.miesien(m(s, (2.2, 98.4), (4.4, 97.2), (7.6, 95.2)), m(s, (1.9, 93.6), (4.2, 93.2), (7.6, 93.4)), w_moc=.9)
    # żebra XI, XII
    for s in (1, -1):
        for q in ([(6, 121.5), (10, 118.6), (13.0, 115.0), (15.2, 111.6)], [(2.4, 120.6), (5.6, 118.6), (8.8, 115.9), (11.6, 112.6)]): kosc(S_([(s*x, y) for x, y in q], [.52]*(len(q)-1)+[.36]), .6)
    # m. czworoboczny lędźwi
    for s in (1, -1): K['ql%d' % s] = P.miesien(m(s, (4.0, 118.6), (4.0, 112), (4.4, 105.4)), m(s, (7.8, 116.6), (8.6, 111.6), (9.8, 105.6)), n=34, paleta=('#874840', '#c98f80', '#efc6b6', '#643430'), sciegna=(0, .05), w_moc=1.0, wyp=.8)
    # kości miedniczne i mm. biodrowe
    for s in (1, -1):
        g = K_([(s*x, y) for x, y in MIEDNICA]); kosc(g, 1.5)
        wl = []
        for _ in range(420):
            u = rnd.uniform(0, 1); a = (4.9+8.9*u, 104.6+1.7*math.sin(math.pi*min(1, u*1.1))-2.6*max(0, u-.75)*4*.9); z = (8.8+1.9*u, 89.0); q0, q1 = sorted((rnd.uniform(0, .95), rnd.uniform(.05, 1)))
            pt = lambda q: (a[0]+(z[0]-a[0])*q**1.15, a[1]+(z[1]-a[1])*q); wl.append([B((s*pt(q)[0], pt(q)[1])) for q in (q0, (q0+q1)/2, q1)])
        K['bio%d' % s] = t(K_([(s*x, y) for x, y in [(4.9, 104.3), (7.2, 105.7), (9.8, 106.1), (12.1, 105.0), (13.5, 102.9), (13.2, 100.2), (12.1, 97.6), (11.2, 94), (11.0, 88), (8.4, 88), (7.4, 93), (6.6, 97), (5.2, 100.6)]]))
        P.bryla(K['bio%d' % s], MIE, r=52, wlokna=wl, w_moc=.95, wyp=.6, plamy=1.2, kontur=1.3, cien=(2, 4, 5, .3))
    # kręgosłup
    for i in range(1, 6):
        for s in (1, -1): kosc(S_([(s*1.9, H_L(i)+.1), (s*3.2, H_L(i)+.3), (s*(4.5 if i == 3 else 4.1), H_L(i)+.55)], [.6, .42, .46]), .45)
    kr = K_([(-2.0, 121.5), (2.0, 121.5), (2.25, 112), (2.65, 102.6), (2.4, 100.8), (-2.4, 100.8), (-2.65, 102.6), (-2.25, 112)])
    P.bryla(t(kr), P_CHRZ, r=1.6*k, kontur=1.4, cien=(3, 6, 7, .34))
    kosc(K_(symetr(KRZYZ)), 1.8, cien=(4, 7, 8, .4))
    for i in range(4):
        for s in (1, -1): P.dolek(t(elipsa(s*(2.35-.3*i), 98.9-2.35*i, .46-.04*i, .36, -14*s)), .62, 3.2)
        P.kreska(bb((-1.75+.28*i, 99.4-2.35*i-1.0), (0, 99.3-2.35*i-1.08), (1.75-.28*i, 99.4-2.35*i-1.0)), '#8a6a42', 2.2, .5)
    kosc(trzon(120.05, 2.05, 1.05), 1.3, cien=(1, 2, 3, .25))
    for i in range(1, 6): kosc(trzon(H_L(i), 2.15+.1*i, 1.32), 1.35, cien=(1, 2, 3, .25))
    P.bryla(t(K_([(-.8, 121), (.8, 121), (1.0, 110), (1.1, 101.6), (-1.1, 101.6), (-1.0, 110)])), 'sciegno', r=10, wyp=.3, op=.34, kontur=.8, konturop=.5, wlokna=[bb((x, 121), (x*1.2, 111), (x*1.3, 102)) for x in (-.7, -.45, -.2, .05, .3, .5, .7)], w_moc=.8)
    # mm. lędźwiowe większe
    for s in (1, -1):
        K['led%d' % s] = P.miesien(m(s, (2.05, 118.2), (2.5, 112), (2.95, 106.6), (4.6, 101), (7.2, 95), (8.9, 88)), m(s, (3.2, 118.6), (4.7, 113), (6.6, 107), (8.5, 101), (10.0, 95), (10.6, 88)), n=44, paleta=('#6f322d', '#b47062', '#e2ad9c', '#54241f'), sciegna=(0, .03), w_moc=1.15, wyp=.85, cien=(5, 9, 9, .4))
        P.kreska(m(s, (3.6, 112.5), (4.7, 107.5), (6.4, 101.5), (8.6, 95.5)), '#5e2b29', 1.6, .28)
        n = t(S_([(s*x, y) for x, y in [(3.9, 111.4), (4.9, 106.6), (6.3, 101.6), (8.2, 96), (9.2, 92.4), (9.8, 89)]], .11)); P.bryla(n, 'nerw', r=3, kontur=.9, cien=(1.5, 2.5, 2, .3))
    # przepona od spodu
    ob = [(-.95, 108.9), (-1.5, 109.0), (-2.15, 112.4), (-2.5, 116.2), (-3.3, 118.2), (-4.6, 118.3), (-6.4, 117.6), (-8.4, 116.4), (-10.6, 114.9), (-11.7, 116.2), (-11.9, 119.6), (-10.9, 123.4), (-8.6, 126.4), (-5.4, 128.1), (-2.2, 128.0), (1.4, 127.3), (5.0, 127.8), (8.2, 126.2), (10.6, 123.2), (11.8, 119.6), (11.7, 116.2), (10.6, 114.9), (8.4, 116.4), (6.4, 117.6), (4.6, 118.3), (3.3, 118.2), (2.6, 116.2), (2.35, 113.4), (1.95, 111.0), (1.5, 111.0), (1.75, 114.0), (2.0, 117.0), (1.95, 119.3), (1.0, 120.7), (.0, 119.3), (-.1, 117.0), (-.45, 113), (-.7, 109.6)]
    g = K_(ob); K['przep'] = t(g); K['odn'] = t(g.intersection(box(-3.0, 100, 3.0, 119.4)))
    wl = []
    for _ in range(620):
        a = rnd.uniform(-83, 83); ar = math.radians(a); q0, q1 = sorted((rnd.uniform(0, 1), rnd.uniform(0, 1)))
        c0 = (1.0+1.3*math.sin(ar), 119.0+1.8*math.cos(ar)-abs(math.sin(ar))*.6); c1 = (.2+11.6*math.sin(ar), 116.0+12.0*math.cos(ar)**.8)
        wl.append([B((c0[0]+(c1[0]-c0[0])*q, c0[1]+(c1[1]-c0[1])*q+1.2*math.sin(math.pi*q)*abs(math.sin(ar)))) for q in (q0, (q0*2+q1)/3, (q0+q1*2)/3, q1)])
    for _ in range(130):                                                          # odnogi: włókna pionowe
        s = rnd.choice((1, -1)); u = rnd.uniform(0, 1); y = rnd.uniform(111, 119); f = lambda yy: ((1.55+(yy-111)*.05)+u*.75) if s > 0 else -(.75-(yy-111)*.07+u*(1.0+(yy-111)*.1)); wl.append([B((f(y), y)), B((f(y-1.2), y-1.2)), B((f(y-2.4), y-2.4))])
    P.bryla(K['przep'], ('#7a3a35', '#bd7a6c', '#e9b6a5', '#5e2b29'), r=30, wlokna=wl, w_moc=.95, plamy=1.2, kontur=1.6, cien=(4, 8, 9, .4), wyp=.8)
    P.bryla(K['odn'], 'sciegno', r=16, wlokna=wl[-130:], w_moc=.7, kontur=1.4, op=.9, wtop=(t(box(-5, 113.2, 5, 125)), 26))
    # środek ścięgnisty (liść koniczyny)
    sr = t(K_([(-9.2, 121.4), (-8.9, 124.0), (-6.6, 126.7), (-3.2, 127.6), (0, 126.9), (3.4, 127.3), (6.4, 126.6), (8.6, 123.9), (8.9, 121.3), (7.6, 121.6), (5.6, 123.6), (3.0, 125.4), (0.4, 125.5), (-2.2, 125.0), (-5.0, 123.2), (-7.4, 121.6)]))
    wl2 = [[B((x, y)), B((x*1.12, y+.9))] for x, y in [(rnd.uniform(-8.6, 8.6), rnd.uniform(121.5, 127)) for _ in range(260)]]
    P.bryla(sr, ('#b09a80', '#e8dac2', '#fdf6e8', '#8c7455'), r=26, wyp=.5, op=.9, kontur=.7, konturop=.35, wlokna=wl2, w_moc=.5, plamy=1)
    # sklepienie: cień pod kopułami i wolny brzeg cięcia
    for s in (1, -1): P.plama(t(elipsa(s*7.0, 121.4, 3.6, 2.6, -32*s)).intersection(K['przep']), '#4e211c', .20, 26)
    P.kreska(bb((-11.8, 118.2), (-10.9, 123.3), (-8.6, 126.3), (-5.4, 128.0), (-2.2, 127.9), (1.4, 127.2), (5.0, 127.7), (8.2, 126.1), (10.6, 123.1), (11.75, 118.2)), '#f8ddcf', 5, .8)
    P.kreska(bb((2.1, 117.4), (1.95, 119.4), (1.0, 120.75), (0, 119.4), (-.12, 117.4)), '#f3e6cf', 6, .8)      # więzadło łukowate pośrodkowe
    for s in (1, -1): P.kreska(m(s, (2.5, 116.4), (3.3, 118.15), (4.6, 118.25)), '#f3e6cf', 5, .75); P.kreska(m(s, (4.6, 118.25), (6.4, 117.6), (8.4, 116.4)), '#f3e6cf', 5, .7)
    # otwór żyły głównej
    o = t(elipsa(-2.5, 125.6, 1.15, .82, 8)); P.bryla(o.buffer(5), ('#a89a7c', '#e9dfc8', '#fffdf2', '#8c7455'), r=6, wyp=.8, kontur=.9); P.bryla(o, ('#4a241f', '#6e3b33', '#94604f', '#4a241f'), r=16, wyp=-.8, kontur=1)
    # przełyk w rozworze przełykowym
    K['przel'] = t(S_([(1.35, 124.4), (1.75, 122.9), (2.35, 121.6)], [.78, .85, .92]))
    P.bryla(t(elipsa(1.45, 124.2, 1.15, .75, 10)), ('#4a241f', '#6e3b33', '#94604f', '#4a241f'), r=14, wyp=-.7, kontur=1.2)
    c = krzywa(bb((1.35, 124.4), (1.75, 122.9), (2.35, 121.6)), 4)
    P.bryla(K['przel'], ('#9a5a4e', '#d79c8b', '#f6d2c4', '#6b352d'), r=22, wlokna=[[(p[0]+o_, p[1]) for p in c] for o_ in (-18, -12, -6, 0, 6, 12, 18)], w_moc=.8, kontur=1.6, cien=(5, 8, 8, .42))
    ex, ey = B((2.35, 121.55)); el = affinity.rotate(affinity.scale(Point(ex, ey+3).buffer(1, 24), 25, 12), -26, origin=(ex, ey))
    P.bryla(el, ('#b98478', '#efcfc2', '#fdece4', '#6b352d'), r=5, wyp=.5, kontur=1.3); P.bryla(affinity.scale(el, .6, .45), ('#5e2b26', '#8a4840', '#b97a6e', '#5e2b26'), r=5, wyp=-.6, kontur=.8)
    # nerki, moczowody, nadnercza
    for s, sx, sy in ((1, 6.75, 115.2), (-1, -6.75, 114.2)):
        g, f = nerka(P, B, sx, sy, s, kat=9, K=K); K['ner%d' % s] = g; K['ku%d' % s] = f
        K['mocz%d' % s] = moczowod(P, B, f, MOCZ[s], s)
    ad = {1: [(3.35, 120.9), (4.7, 121.5), (5.9, 120.6), (5.75, 119.4), (4.9, 118.7), (4.35, 117.6), (3.75, 116.9), (3.25, 117.9), (3.05, 119.5)], -1: [(-4.55, 121.9), (-5.5, 120.6), (-6.6, 119.3), (-5.6, 118.9), (-4.7, 118.9), (-3.7, 117.7), (-3.35, 118.2), (-3.6, 120.0)]}
    for s in (1, -1):
        K['nad%d' % s] = t(K_(ad[s])); P.bryla(K['nad%d' % s], P_NADN, r=17, faktura=.9, ziarno=7, plamy=1.4, kontur=1.6, cien=(4, 7, 7, .4))
    P.kreska(bb((3.7, 120.4), (4.2, 119.2), (3.75, 117.7)), '#8a5f24', 3, .5); P.kreska(bb((-4.6, 121.2), (-4.7, 119.9), (-3.8, 118.4)), '#8a5f24', 3, .5); P.kreska(bb((-4.7, 119.9), (-5.7, 119.5)), '#8a5f24', 2.4, .45)
    P.wygas(gora=16, dol=70, lewo=240, prawo=240); P.zapisz('aorta-brzuszna')

def naczynia():
    T = Tablica('aorta-brzuszna', 'Aorta brzuszna', H, 'brzuch', 'aorta abdominalis', 'tylna ściana brzucha od przodu, mężczyzna')
    T.widok('przod', 'Tylna ściana brzucha', 0, 0, 1000, H, 'od przodu; jelita, żołądek, wątroba i żyły usunięte')
    N = lambda i, q, r, **kw: T.naczynie(i, bb(*q), r, **{**dict(z=5, w='przod'), **kw})
    ao = N('aorta-brzuszna', AO, [27.5, 27, 26, 24.5, 23, 23.5], z=6, pod=[K['przep'], K['przel']], poczatek='cienki')
    # końcowe
    for s, x0 in ((1, .75), (-1, .25)):
        q = [(x0, 106.0), (1.75, 104.4), (2.9, 102.9), (3.95, 101.6)] if s > 0 else [(x0, 106.0), (-1.0, 104.4), (-2.5, 102.9), (-3.8, 101.6)]
        bw = N('t-biodrowa-wspolna', q, (18.5, 14.8), od=ao, z=6, klin=False, pod=[K['mocz1'], K['mocz-1']])
        bz = N('t-biodrowa-zewnetrzna', [q[-1], (s*4.6, 100.6), (s*5.45, 98.6), (s*6.45, 96.0), (s*7.6, 93.3), (s*8.4, 90.6)], (14.4, 12), koniec='przeciety', od=bw, z=6, klin=False, pod=[K['mocz1'], K['mocz-1']])
        N('t-biodrowa-wewnetrzna', [q[-1], (s*4.05, 100.2), (s*3.95, 98.2), (s*3.8, 96.6)], (11, 9), od=bw, z=6, klin=False, pod=[K['mocz1'], K['mocz-1']], koniec='przeciety')
    kp = N('t-krzyzowa-posrodkowa', ((.5, 106.4), (.38, 104.2), (.12, 101.6), (.2, 98.6), (-.05, 95.6), (.05, 92.6), (0, 90.4)), (4.6, 2.2), od=ao, z=4, kret=1.1)
    for s in (1, -1):
        tn = N('t-ledzwiowa-najnizsza', ((.32, 103.75), (s*.9+.1, 103.1), (s*1.9, 102.85), (s*3.0, 102.95), (s*4.3, 103.3), (s*5.6, 103.6)), (3.3, 1.8), od=kp, z=4, pod=[K['led%d' % s], K['bio%d' % s]], kret=.5)      # na trzonie L5, dalej jak tt. lędźwiowe
        N('t-ledzwiowa-najnizsza', ((s*2.3, 102.86), (s*2.75, 102.55), (s*2.9, 102.0)), (2.0, 1.2), od=tn, z=4, p=2)                                   # gałąź grzbietowa
        for h, w_ in ((99.0, 1.9), (96.6, 1.6), (94.2, 1.25)): N('t-krzyzowa-posrodkowa', ((.1, h), (s*w_*.55, h-.2), (s*w_, h-.05)), (1.9, .9), od=kp, z=4, p=2)
    # lędźwiowe I–IV
    for i in range(1, 5):
        h = H_L(i)
        for s in (1, -1):
            x = xa(h+.25); q = [(x, h+.3), (s*2.0 if s < 0 else 2.05, h-.05), (s*3.3, h+.15), (s*5.4, h-.35), (s*8.2, h-1.2), (s*(10.0+.25*i), h-2.1), (s*(12.0), h-3.2)]
            if i == 4: q[3:] = [(s*5.4, 107.0), (s*8.2, 107.5), (s*10.2, 108.1), (s*12.0, 107.7)]
            pod = [K['odn'], K['led%d' % s], K['ql%d' % s], K['przep'], K['ner%d' % s], K['nad%d' % s], K['mocz%d' % s]]
            c = N('tt-ledzwiowe', q, (5.0, 2.2), od=ao, z=3, pod=pod, kret=.8, seed=i)
            if i in (2, 3, 4): T.galazki(c, 2, 18, od=.80, do=.98, seed=i*2+s)
    # przeponowe dolne
    prz = {1: [(.95, 119.65), (1.9, 120.3), (2.9, 121.3), (4.0, 122.6)], -1: [(.85, 119.65), (-.6, 120.3), (-2.0, 121.6), (-3.2, 122.9)]}
    bok = {1: [(4.0, 122.6), (5.6, 123.3), (7.6, 122.6), (9.4, 120.8), (10.6, 118.6)], -1: [(-3.2, 122.9), (-4.9, 123.4), (-7.0, 122.7), (-9.2, 120.8), (-10.6, 118.5)]}
    prs = {1: [(4.0, 122.6), (4.3, 124.2), (3.9, 125.6), (3.0, 126.7)], -1: [(-3.2, 122.9), (-3.9, 124.4), (-4.4, 125.9), (-4.0, 127.1)]}
    for s in (1, -1):
        zr = 6 if s > 0 else 5                      # po prawej za ż. główną dolną
        a = N('t-przeponowa-dolna', prz[s], (6.0, 5.0), od=ao, z=zr, pod=[K['przel']], kret=.6)
        b = N('t-przeponowa-dolna', bok[s], (4.6, 1.7), od=a, z=zr, klin=False, kret=.9, seed=s+3); c = N('t-przeponowa-dolna', prs[s], (3.8, 1.5), od=a, z=zr, klin=False, kret=.7, seed=s+5)
        for part, tt, dl, st in ((b, .28, 1.7, -s), (b, .5, 2.0, -s), (b, .72, 1.6, -s), (b, .40, 1.5, s), (c, .5, 1.4, s), (c, .55, 1.2, -s)):
            i = int(tt*(len(part['c'])-1)); p, q = cm(part['c'][i]), cm(part['c'][i+2]); l = math.dist(p, q); ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; nx, ny = uy*st, -ux*st
            N('t-przeponowa-dolna', (p, (p[0]+(ux*.45+nx*.18)*dl, p[1]+(uy*.45+ny*.18)*dl), (p[0]+(ux*.8+nx*.65)*dl, p[1]+(uy*.8+ny*.65)*dl)), (2.4, .9), od=part, z=zr, p=2)
        # nadnerczowa górna – kilka tętniczek
        src = a if s > 0 else a; e = {1: [((3.3, 121.75), (3.75, 121.55), (4.1, 120.7)), ((3.75, 122.3), (4.7, 121.95), (5.1, 121.0))], -1: [((-2.55, 122.2), (-3.5, 122.0), (-4.35, 121.2)), ((-1.8, 121.4), (-3.0, 121.0), (-3.9, 120.1))]}[s]
        for q in e: N('t-nadnerczowa-gorna', q, (3.2, 1.6), od=src, z=zr)
        q = [((1.0, 117.9), (2.3, 118.35), (3.4, 118.9), (4.0, 119.0)), ((.8, 117.9), (-1.2, 118.6), (-2.9, 119.0), (-4.0, 119.3))][s < 0]
        c = N('t-nadnerczowa-srodkowa', q, (4.4, 2.0), od=ao, z=zr, kret=.4)
        for d in (.7, -.6): p = cm(T.punkt(c, .78)); N('t-nadnerczowa-srodkowa', (p, (p[0]+s*.4, p[1]+d*.45), (p[0]+s*.65, p[1]+d)), (2.2, 1.0), od=c, z=zr, p=2)
    # nerkowe
    for s in (1, -1):
        zr = 6 if s > 0 else 5
        f = K['ku%d' % s]; w = f((-2.15, .25))
        a = N('t-nerkowa', ((xa(115.4), 115.4), (s*(2.4 if s > 0 else 1.6), 115.35 if s > 0 else 115.15), w), (13.5, 11.5), od=ao, z=zr)
        for e, m_ in (((-.35, 1.55), (-1.2, 1.15)), ((-.15, .55), (-1.1, .55)), ((-.2, -.45), (-1.2, -.15)), ((-.45, -1.45), (-1.35, -.8))): N('t-nerkowa', (w, f(m_), f(e)), (7.4, 4.0), od=a, z=zr, klin=False)
        p = cm(T.punkt(a, .72)); tr = {1: ((3.4, 117.0), (3.65, 118.2)), -1: ((-3.45, 117.0), (-3.95, 118.55))}[s]
        nd = N('t-nadnerczowa-dolna', (p, (p[0]+s*.15, p[1]+.8), *tr), (4.0, 2.2), od=a, z=zr)
        for d, u in ((.55, .7), (-.45, .8), (.35, .95)): q = cm(T.punkt(nd, u)); N('t-nadnerczowa-dolna', (q, (q[0]+s*d*.5, q[1]+.35), (q[0]+s*d, q[1]+.95)), (2.0, .9), od=nd, z=zr, p=2)      # rozgałęzienie w nadnerczu
        p = cm(T.punkt(a, .86)); N('t-nerkowa', (p, (p[0]+s*.35, p[1]-1.0), (p[0]+s*.30, p[1]-2.3)), (2.4, 1.1), od=a, z=zr, p=2)       # gałąź moczowodowa
    # jądrowe
    J = {1: [(.85, 113.6), (1.75, 111.9), (3.5, 109.0), (4.6, 106.6), (5.7, 103.4), (7.0, 99.8), (8.5, 96.0), (9.5, 92.8), (9.7, 90.6)], -1: [(.75, 112.6), (-.9, 111.0), (-3.0, 108.7), (-4.5, 106.4), (-5.7, 103.2), (-7.0, 99.7), (-8.5, 96.0), (-9.5, 92.8), (-9.7, 90.6)]}
    for s in (1, -1): N('t-jadrowa-t-jajnikowa', J[s], (4.4, 3.4), koniec='przeciety', od=ao, z=7, kret=1.0, seed=s+8)
    # nieparzyste trzewne – odcięte
    N('pien-trzewny', ((.95, 118.75), (.88, 118.5), (.7, 118.0)), (14, 13.5), od=ao, z=8, koniec='przeciety', klin=False)
    N('t-krezkowa-gorna', ((.9, 117.0), (.88, 116.6), (.8, 115.9)), (13, 12), od=ao, z=9, koniec='przeciety', klin=False)
    N('t-krezkowa-dolna', ((.72, 109.75), (1.15, 109.0), (1.55, 107.9)), (8.5, 7.5), od=ao, z=8, koniec='przeciety', klin=False)
    # podpisy
    p = lambda i, x, y, kk, c, pr=1, **kw: T.podpis(i, x, y, kk, B(c), pr, w='przod', **kw)
    p('aorta-brzuszna', 150, 560, 'p', (.7, 110.8)); p('t-przeponowa-dolna', 846, 110, 'l', (5.6, 123.3)); p('t-nadnerczowa-gorna', 846, 205, 'l', (4.7, 121.95)); p('t-nadnerczowa-srodkowa', 150, 285, 'p', (-1.6, 118.7))
    p('t-nadnerczowa-dolna', 150, 362, 'p', (-3.5, 117.0)); p('t-nerkowa', 150, 440, 'p', (-2.6, 115.0)); p('pien-trzewny', 850, 300, 'l', (.8, 118.3)); p('t-krezkowa-gorna', 850, 395, 'l', (.85, 116.3)); p('t-krezkowa-dolna', 850, 610, 'l', (1.4, 108.4))
    p('t-jadrowa-t-jajnikowa', 850, 805, 'l', (7.0, 99.8)); p('tt-ledzwiowe', 150, 690, 'p', (-11.0, 107.97)); p('t-ledzwiowa-najnizsza', 150, 770, 'p', (-1.15, 103.0)); p('t-krzyzowa-posrodkowa', 150, 855, 'p', (.1, 99.4)); p('t-biodrowa-wspolna', 850, 712, 'l', (2.2, 103.85), 1)
    p('t-biodrowa-wewnetrzna', 570, 975, 'p', (3.95, 98.2), 2); p('t-biodrowa-zewnetrzna', 850, 1000, 'l', (7.4, 93.8), 2)
    t = lambda n, x, y, kk, c, l=None, pr=2: T.napis_tla(n, x, y, kk, B(c), l, pr)
    t('przepona', 200, 130, 'p', (-9.4, 122), 'diaphragma'); t('przełyk', 560, 60, 'l', (1.8, 122.8), 'oesophagus'); t('nerka', 760, 480, 'l', (8.4, 114), 'ren'); t('nadnercze', 760, 260, 'l', (5.2, 120), 'glandula suprarenalis')
    t('moczowód', 380, 640, 'p', (-4.45, 107), 'ureter'); t('m. lędźwiowy większy', 330, 800, 'p', (-6.4, 103), 'm. psoas major'); t('m. czworoboczny lędźwi', 780, 660, 'l', (7.6, 108), 'm. quadratus lumborum'); t('m. biodrowy', 800, 800, 'l', (10.8, 101.5), 'm. iliacus')
    t('trzon L4', 400, 730, 'p', (-1.6, 106.9)); t('kość krzyżowa', 440, 1010, 'p', (-1.3, 95), 'os sacrum'); t('n. płciowo-udowy', 700, 930, 'l', (6.2, 101.9), 'n. genitofemoralis', 3); t('odnoga prawa przepony', 330, 520, 'p', (-1.6, 113.5), 'crus dextrum diaphragmatis', 3)
    # przejścia
    T.przejscie('aorta-piersiowa', 'aorta-piersiowa', 530, 16, 'g', 'Aorta piersiowa'); T.przejscie('pien-trzewny', 'pien-trzewny', 905, 338, 'p', 'Pień trzewny'); T.przejscie('krezkowe', 't-krezkowa-gorna', 905, 440, 'p', 'Krezkowe')
    T.przejscie('miednica-meska', 't-biodrowa-wspolna', 565, 1108, 'd', 'Miednica'); T.przejscie('pachwina', 't-biodrowa-zewnetrzna', 870, 1108, 'd', 'Pachwina')
    return T
if __name__ == '__main__':
    podklad(); naczynia().zapisz()
