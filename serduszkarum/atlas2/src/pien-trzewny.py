#!/usr/bin/env python3
"""Tablica 19 „pien-trzewny”: pień trzewny i jego gałęzie, od przodu. Ujęcie 1: żołądek na miejscu (wątroba uniesiona, sieć mniejsza usunięta);
ujęcie 2: po usunięciu żołądka – trzustka, dwunastnica, łuki trzustkowo-dwunastnicze.
Fakty: Bochenek t. V, s. 374–379, 382 (t. trzustkowo-dwunastnicza dolna), ryc. 194–195 (tylko położenie)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T6_wspolne import *
H = 1205; k = 31.0
B1 = lambda p: (500+(p[0]-.5)*k, 8+(127.7-p[1])*k)
B2 = lambda p: (500+(p[0]-3.1)*k, 655+(122.7-p[1])*k)
KM = [(2.5, 121.7), (2.95, 120.2), (3.45, 118.6), (3.45, 116.9), (2.75, 115.5), (1.2, 114.85), (-.4, 114.95), (-1.75, 115.35)]        # krzywizna mniejsza
KW = [(4.1, 123.7), (4.9, 125.1), (6.4, 125.8), (8.3, 125.1), (9.7, 122.7), (10.05, 119.4), (9.7, 116.0), (8.4, 112.9), (6.2, 111.0), (3.5, 110.7), (1.1, 111.6), (-.7, 112.8), (-1.9, 113.45)]   # większa
AO = [(1.05, 122.6), (.98, 120), (.9, 117), (.8, 113), (.7, 109.6), (.6, 106.5)]
DWU = [(-1.5, 114.5), (-2.6, 114.75), (-4.0, 115.1), (-5.3, 114.4), (-5.9, 112.4), (-5.85, 109.8), (-4.8, 107.6), (-2.4, 106.75), (.6, 106.95), (2.5, 108.1), (3.3, 109.8), (4.5, 110.5)]
TRZ = [(-4.75, 113.5), (-4.65, 110.8), (-3.8, 108.9), (-1.7, 108.1), (-.2, 108.4), (.25, 109.6), (-.35, 110.9), (0, 112.2), (1.6, 113.1), (4.2, 114.2), (7.4, 115.5), (9.8, 116.8), (10.6, 117.9), (10.1, 118.8), (8.4, 118.6), (6.0, 117.8), (3.4, 117.0), (1.4, 117.1), (-.1, 116.5), (-1.5, 115.6), (-3.2, 114.6)]
PZW = [(-2.55, 120.6), (-2.75, 118.6), (-2.7, 116.6), (-2.85, 113.6), (-3.4, 111.7), (-4.7, 110.8)]            # przewód wątrobowy wsp. + żółciowy wsp.
SLE = [(11.0, 123.0), (12.3, 122.6), (13.3, 120.4), (13.4, 117.6), (12.7, 115.2), (11.6, 114.0), (10.9, 114.9), (11.35, 116.6), (11.05, 118.3), (11.2, 119.9), (10.6, 121.3), (10.4, 122.3)]
K = {}
LUK = box(-4, 116.5, 5, 126).difference(K_([(2.1, 110), (2.1, 117.4), (1.98, 119.4), (1.0, 120.75), (0, 119.4), (-.1, 117.4), (-.1, 110)]))      # przepona nad więzadłem łukowatym
PT = (.62, 117.45)       # podział pnia trzewnego
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); rnd = random.Random(6)
    def odnogi(T, y0, y1, w=1):
        t = lambda g: pkt(g, T)
        g = K_([(-2.4, y1), (-2.1, y0), (3.9, y0), (3.4, y1+1), (2.2, y1-.4), (2.05, 116), (2.0, 119.2), (1.0, 120.7), (0, 119.2), (-.1, 116), (-.5, y1-1)])
        wl = []
        for _ in range(200):
            s = rnd.choice((1, -1)); u = rnd.uniform(0, 1); y = rnd.uniform(y1, y0); f = lambda yy: 1.0+s*(1.0+u*1.4-max(0, yy-119)*.5*(1-u)); wl.append([T((f(y), y)), T((f(y-1.2), y-1.2)), T((f(y-2.2), y-2.2))])
        P.bryla(t(g), ('#7a3a35', '#b97668', '#e3ae9d', '#5e2b29'), r=22, wlokna=wl, w_moc=.9, kontur=1.2, plamy=1); P.kreska([T(p) for p in [(2.1, 117.4), (1.98, 119.4), (1.0, 120.75), (0, 119.4), (-.1, 117.4)]], '#f3e6cf', 5, .8)
    def aorta(T, y1):
        g = pkt(S_([q for q in AO if q[1] > y1]+[(float(np.interp(-y1, [-q[1] for q in AO], [q[0] for q in AO])), y1)], .82).difference(LUK), T); P.bryla(g, ('#7d1f26', '#b5343b', '#d8736d', '#5c141b'), r=24, kontur=1.6, cien=(4, 6, 6, .35), swiatlo=.8)
    def tlo(T, pts, moc=.62):
        g = pkt(K_(pts), T); P.bryla(g, ('#b98a78', '#e3c2b0', '#f6e3d6', '#b98a78'), r=60, wyp=.25, plamy=1.4, kontur=0, op=moc, wtop=(affinity.scale(g, 1.6, 1.6).difference(g.buffer(-34)), 22))
    def sledziona(T, id_):
        g = pkt(K_(SLE), T); K[id_] = g; x = lambda p: T(p)
        rel = [('l', [x(p) for p in ((11.35, 122.0), (11.7, 119.6), (11.8, 117.4), (11.5, 115.4))], 13, -5)]
        rzezba(P, g, rel, P_SLED, H0=34, moc=.95, cien=(6, 10, 10, .36))
        w = pkt(K_([(10.95, 121.3), (11.55, 120.6), (11.75, 118.6), (11.75, 116.8), (11.35, 116.7), (11.15, 118.4), (11.3, 119.8)]), T); P.dolek(w.intersection(g), .5, 4, '#3a1624')
    def dwunastnica(T, od, id_, tnij=None, swiatla=()):
        g = pkt(S_(DWU, [1.0, 1.12, 1.25, 1.28, 1.28, 1.28, 1.28, 1.25, 1.2, 1.15, 1.1, 1.05]) if tnij is None else S_(DWU[:5]+[(-5.9, 108.6)], [1.0, 1.12, 1.25, 1.28, 1.28, 1.24]).difference(box(-9, 100, 0, 108.7)), T)
        c = krzywa([T(p) for p in DWU[:12 if tnij is None else 5]], 3); wl = [[(c[j][0]+dx*(c[j+3][1]-c[j][1])/9*1.0, c[j][1]-dx*(c[j+3][0]-c[j][0])/9) for dx in (-30, -12, 12, 30)] for j in range(0, len(c)-4, 2)]
        P.bryla(g, P_DWUN, r=1.05*k, wlokna=wl, w_moc=.32, plamy=1.2, kontur=1.7, cien=(5, 9, 9, .36)); K[id_] = g
        return g
    def swiatlo(T, p, kier, r, pal=P_DWUN):
        x, y = T(p); kat = math.degrees(math.atan2(-kier[1], kier[0])); o = affinity.rotate(affinity.scale(Point(x, y).buffer(1, 28), r*k*.40, r*k), kat, origin=(x, y))
        P.bryla(o, ('#b98478', '#f0cfc1', '#fdece4', pal[3]), r=6, wyp=.5, kontur=1.4); P.bryla(affinity.scale(o, .62, .70), ('#6b352d', '#a05f52', '#c98c7e', '#6b352d'), r=7, wyp=-.7, kontur=.9)
    # ================================================= ujęcie 1
    T = B1; t = lambda g: pkt(g, T); tt = lambda *q: [T(p) for p in q]
    tlo(T, [(-6, 121), (2, 124), (11, 122), (11.4, 113), (4, 109), (-6, 110)], .8)
    odnogi(T, 121.8, 112); aorta(T, 115.2); K['luk1'] = t(LUK)
    sledziona(T, 'sle1')
    # trzustka widoczna w oknie nad krzywizną mniejszą i ogon
    K['trz1'] = t(K_(TRZ)); zrazy(P, K['trz1'].difference(t(box(-9, 100, -2.4, 125).union(box(-9, 100, 9, 113.4)))), cien=(4, 7, 8, .3))
    # sieć większa
    si = K_([(-2.9, 113.0), (-1.4, 112.6), (1.2, 111.2), (3.6, 110.4), (6.4, 110.8), (8.6, 112.6), (10.0, 115.6), (10.9, 116.4), (11.2, 113.8), (10.9, 111.0), (10.2, 108.6), (9.0, 106.6), (5.6, 106.9), (2.4, 106.4), (-1.0, 107.0), (-2.9, 108.4), (-3.5, 110.6)])
    osi = [((-2.2+i*1.15), 112.2 if i < 2 else 110.6) for i in range(11)]; wl = []
    for x0, y0 in osi:
        for _ in range(16): u = rnd.uniform(-.45, .45); y = y0+.8-rnd.uniform(0, 3.4); wl.append([T((x0+u+.12*math.sin(y*2+x0), y)), T((x0*1.03+u, y-.8)), T((x0*1.05+u+.15*math.sin(y+x0), y-1.7))])
    P.bryla(t(si), ('#c7a262', '#eedcab', '#fdf5d8', '#a07f42'), r=13, wyp=.75, faktura=1.0, ziarno=17, wlokna=wl, w_moc=.9, plamy=1.6, kontur=1.1, konturop=.45, cien=(4, 7, 8, .22), wtop=(t(box(-9, 100, 16, 107.7)), 17))
    # dwunastnica – część górna i zstępująca
    dwunastnica(T, B1, 'dwu1', tnij=box(-3.2, 100, 9, 112.6).union(box(-9, 100, 9, 108.4)))
    x, y = T((-5.75, 108.45)); swiatlo(T, (-5.9, 108.75), (0, -1), 1.22)
    # przewody żółciowe
    ch = S_(PZW[:4], [.30, .30, .30, .30]); K['zol1'] = t(ch)
    pk = S_([(-4.55, 119.6), (-4.9, 118.7), (-5.7, 117.3), (-6.6, 115.6), (-7.0, 114.6)], [.36, .62, .98, 1.22, 1.1]); pc = S_([(-4.5, 119.55), (-3.9, 119.75), (-3.3, 119.0), (-2.8, 118.1)], [.30, .22, .20, .22])
    # wątroba uniesiona: powierzchnia trzewna
    wa = K_([(-12.6, 120.4), (-12.9, 123.2), (-11.6, 125.9), (-8.2, 127.0), (-3, 127.1), (.6, 126.4), (2.9, 125.8), (3.6, 125.0), (2.8, 123.9), (1.6, 122.9), (.4, 122.0), (-.5, 121.0), (-1.4, 120.2), (-2.6, 119.7), (-3.8, 119.1), (-4.7, 117.9), (-6.4, 116.8), (-8.8, 116.2), (-11.2, 117.4)])
    K['wat1'] = t(wa); B_ = lambda x, h, sx, sy, kt, w: ('b', *T((x, h)), sx*k, sy*k, kt, w)
    L_ = lambda q, sz, w: ('l', [T(p) for p in q], sz, w)
    # żołądek z przełykiem
    zo = K_(KM+KW[::-1]); pr = S_([(1.9, 127.2), (2.35, 124.6), (2.9, 123.0), (3.4, 121.9)], [.78, .82, .92, 1.15]); K['zol'] = t(G_(zo.union(pr), .5))
    rel = [B_(7.2, 123.6, 1.7, 1.5, 0, 9), B_(7.6, 117.6, 1.4, 3.6, 8, 9), B_(4.6, 112.8, 2.4, .9, -14, 6), L_([(2.7, 115.1), (3.7, 113.9), (4.6, 112.4)], 20, -4), L_([(4.2, 122.8), (5.4, 122.2), (6.6, 122.4)], 14, -3), L_([(-1.45, 115.3), (-1.75, 114.4), (-1.65, 113.5)], 9, -6)]
    for q in ([(3.7, 120.8), (4.3, 118.6), (4.4, 116.2), (3.7, 114.3), (1.6, 113.3)], [(5.2, 121), (6.0, 118.2), (6.0, 115.2), (4.9, 113.0)]): rel.append(L_(q, 7, 1.6))
    rzezba(P, K['zol'], rel, ('#a0584b', '#dc9f8d', '#f8d9cb', '#743c31'), H0=70, moc=1.05, cien=(8, 14, 14, .42), kontur=2.0)
    swiatlo(T, (1.9, 127.15), (0, 1), .72, P_ZOL)
    rel = [B_(-9.0, 121.6, 2.5, 3.0, 0, 12), B_(-3.2, 123.6, 1.3, 1.7, 0, 8), B_(1.4, 124.7, 1.5, .9, -25, 7), B_(-.9, 121.5, .7, .55, -40, 5),
           L_([(-5.0, 118.4), (-5.6, 120.6), (-6.2, 123.0), (-6.4, 125.4)], 15, -8), L_([(-1.5, 121.4), (-.9, 123.4), (-.4, 125.4), (-.3, 126.6)], 11, -9), L_([(-5.2, 119.6), (-3.6, 120.7), (-1.5, 121.2)], 15, -10), L_([(-1.5, 121.2), (-.2, 121.9), (1.0, 122.7)], 8, -5)]
    rzezba(P, K['wat1'], rel, P_WATR, H0=58, moc=1.1, cien=(7, 12, 12, .40), kontur=2.0)
    P.bryla(t(S_([(-.4, 126.6), (-.62, 125.0), (-1.05, 123.0), (-1.45, 121.7)], [.26, .24, .22, .16])), 'sciegno', r=7, kontur=1.1, cien=(2, 4, 3, .4))        # więzadło obłe
    P.dolek(t(K_([(-4.6, 120.3), (-3.4, 121.05), (-1.7, 121.4), (-1.35, 121.0), (-2.8, 120.45), (-4.2, 119.8)])), .55, 5, '#35120d')
    # pęcherzyk i przewody
    P.bryla(t(G_(pk.union(S_([(-4.9, 118.9), (-4.4, 119.65)], [.45, .3])), .2)), P_ZOLC, r=27, plamy=1.2, kontur=1.7, cien=(5, 9, 8, .42)); P.bryla(t(pc), P_ZOLC, r=6, kontur=1.3, cien=(3, 5, 4, .35))
    for q in ([(-2.55, 120.0), (-3.2, 120.6), (-3.9, 120.55)], [(-2.55, 120.0), (-2.2, 120.75), (-1.75, 121.1)]): P.bryla(t(S_(q, [.27, .22, .17])), P_ZOLC, r=7, kontur=1.2, cien=(2, 4, 3, .3))
    P.bryla(K['zol1'].difference(t(S_(DWU[:5], [1.0, 1.12, 1.25, 1.28, 1.28]))), P_ZOLC, r=8, kontur=1.4, cien=(3, 5, 4, .35))
    K['zol1'] = K['zol1'].union(t(pc))
    # ================================================= ujęcie 2
    T = B2; t = lambda g: pkt(g, T); tt = lambda *q: [T(p) for p in q]
    tlo(T, [(-4, 120), (2, 122), (10, 121), (10.6, 112), (5, 107), (-4, 108)], .7)
    odnogi(T, 121.6, 110); aorta(T, 106.9); K['luk2'] = t(LUK)
    g, f = nerka(P, T, 6.9, 113.0, 1, kat=9)
    moczowod(P, T, f, [(4.45, 111.2), (4.3, 108.4), (4.35, 105.6)], 1)
    P.bryla(t(K_([(3.6, 118.9), (4.9, 119.7), (6.2, 118.9), (6.4, 117.5), (5.4, 116.4), (4.2, 116.0), (3.5, 117.2)])), P_NADN, r=17, faktura=.9, ziarno=7, plamy=1.4, kontur=1.5, cien=(4, 7, 7, .36))
    sledziona(T, 'sle2')
    P.bryla(t(S_(PZW, [.30, .30, .30, .28, .26, .22])), P_ZOLC, r=8, kontur=1.4, cien=(3, 5, 4, .35))
    K['zol2'] = t(S_(PZW, .30))
    dwunastnica(T, B2, 'dwu2'); K['dg2'] = t(S_(DWU[:4], [1.0, 1.12, 1.25, 1.2])); K['dd2'] = t(S_(DWU[6:], 1.25))
    swiatlo(T, (-1.42, 114.48), (1, -.18), 1.0); swiatlo(T, (4.62, 110.55), (1, .5), 1.02)
    K['trz2'] = t(K_(TRZ).difference(S_(DWU[:4], [.95, 1.0, 1.1, 1.0]))); zrazy(P, K['trz2'], r=19, cien=(5, 9, 9, .38))
    P.plama(t(S_(PZW[3:], [.27, .25, .2])).intersection(K['trz2']), '#6f8f49', .34, 1.2)                                   # przewód za głową prześwieca
    K['trz2a'] = K['trz2'].intersection(t(box(-9, 111.7, 7.45, 125))); K['glowa2'] = K['trz2'].intersection(t(box(-9, 100, .2, 125)))
    P.wygas(); P.zapisz('pien-trzewny')

def bok(p, q, n, dl, a=.55, b=.75):
    """Trzy punkty gałązki: od p, wzdłuż q-p i w bok n."""
    l = math.dist(p, q) or 1; ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; nx, ny = uy*n, -ux*n
    return [p, (p[0]+(ux*.35+nx*.35)*dl, p[1]+(uy*.35+ny*.35)*dl), (p[0]+(ux*.55+nx*.95)*dl, p[1]+(uy*.55+ny*.95)*dl)]

def naczynia():
    T = Tablica('pien-trzewny', 'Pień trzewny', H, 'brzuch', 'truncus coeliacus', 'żołądek, wątroba, śledziona, trzustka od przodu')
    T.widok('zoladek', 'Żołądek na miejscu', 0, 0, 1000, 640, 'od przodu; wątroba uniesiona, sieć mniejsza usunięta', (20, 600, 'l'))
    T.widok('trzustka', 'Trzustka i dwunastnica', 60, 640, 900, 565, 'od przodu; żołądek i wątroba usunięte', (20, 1165, 'l'))
    for w, B in (('zoladek', B1), ('trzustka', B2)):
        c1 = w == 'zoladek'; inv = (lambda q: ((q[0]-500)/k+.5, 127.7-(q[1]-8)/k)) if c1 else (lambda q: ((q[0]-500)/k+3.1, 122.7-(q[1]-655)/k))
        N = lambda i, q, r, **kw: T.naczynie(i, [B(p) for p in q], r, **{**dict(z=6, w=w), **kw})
        def ga(cz, id_, ts, n, dl, r=(2.6, .9), p=1, wid=True, **kw):
            """Gałązki na boki: ts – ułamki długości, n = +1/-1 strona, wid – z rozwidleniem."""
            for j, u in enumerate(ts):
                i = min(len(cz['c'])-4, max(0, int(u*(len(cz['c'])-1)))); s_ = n if n in (1, -1) else (1 if j % 2 else -1); d = dl*(1+.22*math.sin(j*2.1+n))
                q = bok(inv(cz['c'][i]), inv(cz['c'][i+3]), s_, d); g = N(id_, q, r, od=cz, p=p, z=cz['z'], **kw)
                if wid:
                    a = inv(T.punkt(g, .55)); b_ = inv(T.punkt(g, .75)); N(id_, bok(a, b_, -s_ if j % 3 else s_, d*.5), (r[0]*.62, .6), od=g, p=max(2, p), z=cz['z'], **kw)
        # aorta (powtórzenie), pień trzewny
        ao = N('aorta-brzuszna', ((1.0, 120.6), (.95, 119), (.9, 117.35)), (25.5, 25.5), z=4, poczatek='cienki', pod=K['luk1' if c1 else 'luk2'])
        pt = N('pien-trzewny', ((.97, 119.15), (.88, 118.4), PT), (14.5, 14), od=ao, z=7, klin=False)
        # t. śledzionowa – wężowato wzdłuż górnego brzegu trzustki
        fal = [PT, (1.4, 117.3), (2.3, 117.75), (3.0, 117.35), (3.7, 117.0), (4.4, 117.65), (5.1, 118.0), (5.8, 117.5), (6.5, 117.75), (7.15, 118.7), (7.8, 118.65), (8.45, 117.9), (9.2, 117.75), (9.9, 118.3)]
        sl = N('t-sledzionowa', fal, (12.5, 10), od=pt, z=7, klin=False, pod=[K['zol']] if c1 else K['trz2a'])
        konc = [((9.9, 118.3), (10.4, 119.6), (10.9, 121.4), (11.35, 122.0)), ((10.1, 118.9), (10.75, 119.9), (11.45, 120.5)), ((9.9, 118.3), (10.7, 118.7), (11.5, 119.0)), ((9.9, 118.3), (10.6, 117.8), (11.55, 117.6)), ((10.15, 118.05), (10.5, 116.9), (11.4, 116.2))]; ko = []
        for j, q in enumerate(konc): ko.append(N('t-sledzionowa', q, (6.4 if j in (0, 2, 3) else 4.8, 3.2), od=sl if j in (0, 2, 3) else ko[{1: 0, 4: 3}[j]], z=7, klin=False, pod=[K['zol']] if c1 else None))
        # t. wątrobowa wspólna -> właściwa + żołądkowo-dwunastnicza
        wx = [PT, (0, 117.15), (-.75, 116.8), (-1.5, 116.75)]
        ww = N('t-watrobowa-wspolna', wx, (11.5, 10.5), od=pt, z=7, klin=False)
        wl = N('t-watrobowa-wlasciwa', ((-1.5, 116.75), (-1.95, 117.7), (-1.95, 118.9), (-1.85, 119.7)), (9, 8), od=ww, z=7, klin=False, koniec='cienki' if c1 else 'przeciety')
        if c1:
            gl = N('t-watrobowa-wlasciwa--g-lewa', ((-1.85, 119.7), (-1.5, 120.5), (-1.3, 121.2), (-.6, 121.9)), (6.6, 4), od=wl, z=7, klin=False)
            gp = N('t-watrobowa-wlasciwa--g-prawa', ((-1.85, 119.7), (-2.35, 119.95), (-3.2, 120.15), (-4.2, 120.2), (-5.0, 120.9)), (7, 4), od=wl, z=7, klin=False, pod=[K['zol1'], pkt(S_([(-2.55, 120.0), (-3.2, 120.6)], .24), B1)])
            for cz, n, ts in ((gl, 1, (.6,)), (gl, -1, (.75,)), (gp, 1, (.8,)), (gp, -1, (.88,))): ga(cz, cz['id'], ts, n, .95, (3.2, 1.4), wid=False)
            pe = N('t-pecherzykowa', ((-3.75, 120.2), (-4.3, 119.75), (-4.95, 119.2)), (3.8, 2.8), od=gp, z=7)
            N('t-pecherzykowa', ((-4.95, 119.2), (-5.2, 118.1), (-6.1, 116.7), (-6.6, 115.6)), (2.6, 1.0), od=pe, z=7, klin=False, kret=.5); N('t-pecherzykowa', ((-4.95, 119.2), (-5.9, 118.2), (-7.0, 116.7)), (2.4, 1.0), od=pe, z=7, klin=False, kret=.5)
        gd = N('t-zoladkowo-dwunastnicza', ((-1.5, 116.75), (-2.0, 116.0), (-2.45, 114.6), (-2.75, 113.3)) if c1 else ((-1.5, 116.75), (-1.95, 116.0), (-2.7, 114.4), (-3.3, 113.35)), (9, 7), od=ww, z=5 if 0 else 7, klin=False, pod=[K['dwu1'], K['zol']] if c1 else [K['dg2']])
        # t. żołądkowa lewa
        zl = N('t-zoladkowa-lewa', ((.78, 118.0), (1.3, 118.75), (1.6, 120.0), (1.85, 121.25), (2.25, 121.85), (2.55, 121.1), (2.8, 120.0), (3.2, 118.6), (3.2, 117.0), (2.55, 115.75), (1.6, 115.2)) if c1 else ((.78, 118.0), (1.3, 118.75), (1.6, 120.0), (2.0, 121.5)), (8.4, 4.6) if c1 else (8.4, 7.6), od=pt, z=8 if 0 else 7, klin=False, koniec='laczy' if c1 else 'przeciety')
        if c1:
            zp = N('t-zoladkowa-prawa', ((-1.98, 118.35), (-1.35, 117.95), (-1.0, 117.2), (-1.05, 116.2), (-.75, 115.45), (.4, 115.05), (1.6, 115.2)), (4.2, 3.6), od=wl, z=8, do=zl, koniec='laczy')
            for q in (((2.0, 121.65), (2.0, 122.8), (2.2, 124.0)), ((2.25, 121.85), (2.7, 122.8), (2.95, 123.8))): g = N('t-zoladkowa-lewa', q, (3.2, 1.1), od=zl); ga(g, 't-zoladkowa-lewa', (.5,), 1 if q[0][0] < 2.1 else -1, .6, (1.8, .8), p=2, wid=False)      # gałęzie przełykowe
            g = N('t-zoladkowa-lewa', ((2.5, 121.3), (3.3, 121.8), (4.1, 122.6), (4.6, 123.6)), (3.4, 1.0), od=zl); ga(g, 't-zoladkowa-lewa', (.4, .62), 1, .9, (2, .8), p=2, wid=False)   # gałęzie wpustowe
            ga(zl, 't-zoladkowa-lewa', (.52, .63, .74, .85, .95), 1 if 0 else -1, 1.7, (3.2, .9)); ga(zp, 't-zoladkowa-prawa', (.66, .82), 1, 1.15, (2.6, .9))
            # łuk krzywizny większej
            LW = [(-2.75, 113.3), (-1.9, 112.35), (-.5, 111.6), (1.1, 110.6), (3.4, 109.75), (5.0, 109.75)]; LL = [(10.4, 117.2), (10.75, 115.4), (10.0, 113.4), (8.5, 111.5), (6.8, 110.2), (5.0, 109.75)]
            zs = N('t-zoladkowo-sieciowa-lewa', LL, (6.2, 4.2), od=ko[4], z=7, pod=[K['zol']], koniec='laczy', kret=.7)
            zd = N('t-zoladkowo-sieciowa-prawa', LW, (7, 4.4), od=gd, z=7, klin=False, do=zs, koniec='laczy', kret=.7, pod=[K['dwu1']])
            ga(zd, zd['id'], (.34, .50, .66, .84), -1, 1.5, (3.0, .9)); ga(zs, zs['id'], (.30, .47, .64, .82), 1, 1.5, (3.0, .9))
            ga(zd, zd['id'], (.42, .6, .78), 1, 1.35, (2.6, .8)); ga(zs, zs['id'], (.52, .7, .86), -1, 1.35, (2.6, .8))
            for j, q in enumerate((((10.5, 119.9), (9.9, 120.6), (9.2, 121.0), (8.3, 121.0)), ((10.75, 120.9), (10.0, 122.0), (9.0, 122.6), (7.9, 122.8)), ((11.0, 121.6), (10.2, 123.4), (9.0, 124.2), (7.6, 124.3)))):
                g = N('tt-zoladkowe-krotkie', q, (3.8, 1.2), od=ko[0], z=7, kret=.4, seed=j); ga(g, g['id'], (.6,), -1, .8, (2, .8), p=2, wid=False)
        else:
            N('t-zoladkowo-sieciowa-prawa', ((-3.3, 113.35), (-2.7, 112.55), (-1.7, 111.95), (-.8, 111.9)), (6.4, 6), od=gd, z=7, klin=False, koniec='przeciety')
            N('t-zoladkowo-sieciowa-lewa', ((10.4, 117.2), (10.6, 115.8), (10.3, 114.6), (9.6, 113.5)), (5.4, 5), od=ko[4], z=7, koniec='przeciety')
            # gałęzie trzustkowe; pierwsza – t. trzustkowa wielka
            gw = N('gg-trzustkowe', ((1.75, 117.75), (1.95, 116.7), (2.1, 115.6)), (4.4, 3.4), od=sl, z=7)
            N('gg-trzustkowe', ((2.1, 115.6), (3.4, 115.3), (5.2, 115.9), (7.2, 116.7)), (3, 1.1), od=gw, z=7, klin=False, kret=.6); N('gg-trzustkowe', ((2.1, 115.6), (1.1, 114.8), (-.3, 113.9), (-1.4, 113.2)), (2.8, 1.1), od=gw, z=7, klin=False, kret=.6)
            for q in (((3.6, 117.0), (3.75, 116.4), (3.6, 115.7)), ((5.85, 117.5), (5.95, 116.9), (5.7, 116.4)), ((8.45, 117.8), (8.3, 117.2), (8.0, 116.6)), ((9.3, 117.8), (9.3, 117.3), (9.0, 116.9))): g = N('gg-trzustkowe', q, (3, 1.1), od=sl, z=7); ga(g, g['id'], (.55,), 1, .55, (1.8, .7), p=2, wid=False)
            # t. krezkowa górna i łuki trzustkowo-dwunastnicze
            sm = N('t-krezkowa-gorna', ((.9, 117.0), (.78, 115), (.62, 112.6), (.62, 110), (.85, 107.6), (1.25, 105.7)), (13, 11.5), od=ao, z=6, tlo=True, koniec='przeciety', pod=K['trz2a'], klin=False)
            pd = N('tt-trzustkowo-dwunastnicze-gorne', ((-3.3, 113.35), (-4.35, 112.6), (-4.75, 111.0), (-4.3, 109.4), (-3.2, 108.55), (-2.2, 108.45)), (5, 3.6), od=gd, z=7, klin=False, koniec='laczy', kret=.4)
            tl = N('tt-trzustkowo-dwunastnicze-gorne', ((-1.75, 116.35), (-2.1, 115.5), (-2.85, 114.0), (-3.75, 112.9), (-3.95, 112.1), (-3.3, 111.3), (-2.3, 110.75)), (4.4, 3.2), od=gd, z=5, koniec='laczy', pod=[K['dg2'], K['trz2']], g=1)
            di = N('t-trzustkowo-dwunastnicza-dolna', ((.62, 111.9), (0, 111.7), (-.55, 111.15)), (5.4, 4.8), od=sm, z=6, pod=K['trz2a'])
            N('t-trzustkowo-dwunastnicza-dolna', ((-.55, 111.15), (-.95, 110.0), (-1.4, 109.0), (-2.2, 108.45)), (4.2, 3.4), od=di, z=6 if 0 else 7, klin=False, do=pd, koniec='laczy')
            N('t-trzustkowo-dwunastnicza-dolna', ((-.55, 111.15), (-1.3, 111.05), (-2.3, 110.75)), (4, 3.2), od=di, z=5, klin=False, do=tl, koniec='laczy', pod=[K['trz2']], g=1)
            ga(pd, pd['id'], (.25, .45, .62, .8), 1, .8, (2.4, .9), wid=False); ga(pd, pd['id'], (.35, .55, .75), -1, .8, (2.4, .9), wid=False)
    # ---- podpisy
    p = lambda i, x, y, kk, c, pr=1, w='zoladek', **kw: T.podpis(i, x, y, kk, (B1 if w == 'zoladek' else B2)(c), pr, w=w, **kw)
    p('pien-trzewny', 120, 452, 'p', (.86, 118.3)); p('t-zoladkowa-lewa', 880, 40, 'l', (2.0, 121.6)); p('t-watrobowa-wspolna', 120, 530, 'p', (-.7, 116.85)); p('t-watrobowa-wlasciwa', 110, 262, 'p', (-1.95, 118.4)); p('t-sledzionowa', 930, 340, 'l', (10.75, 119.9))
    p('t-watrobowa-wlasciwa--g-prawa', 110, 170, 'p', (-4.2, 120.2)); p('t-watrobowa-wlasciwa--g-lewa', 330, 60, 'p', (-.9, 121.6)); p('t-pecherzykowa', 110, 350, 'p', (-5.2, 118.1))
    p('tt-zoladkowe-krotkie', 905, 120, 'l', (9.4, 122.4)); p('t-zoladkowo-sieciowa-lewa', 900, 450, 'l', (10.6, 114.6)); p('t-zoladkowo-sieciowa-prawa', 700, 640, 'l', (3.4, 109.75)); p('t-zoladkowa-prawa', 455, 438, 's', (-.85, 115.6), 2); p('t-zoladkowo-dwunastnicza', 200, 590, 'p', (-2.05, 115.9), 2)
    q = lambda i, x, y, kk, c, pr=1: p(i, x, y, kk, c, pr, 'trzustka')
    q('tt-trzustkowo-dwunastnicze-gorne', 150, 965, 'p', (-4.72, 111.2)); q('t-trzustkowo-dwunastnicza-dolna', 150, 1080, 'p', (-1.4, 109.0)); q('gg-trzustkowe', 745, 1010, 'l', (6.2, 116.3)); q('t-zoladkowo-dwunastnicza', 170, 850, 'p', (-1.85, 116.1)); q('t-sledzionowa', 560, 700, 'l', (2.4, 118.0)); q('pien-trzewny', 330, 745, 'p', (.85, 118.4)); q('t-krezkowa-gorna', 640, 1130, 'l', (.9, 107.4), 1)
    q('t-watrobowa-wspolna', 260, 790, 'p', (-.7, 116.85), 2); q('t-watrobowa-wlasciwa', 250, 720, 'p', (-1.95, 118.6), 2); q('t-zoladkowa-lewa', 500, 660, 'l', (1.4, 121), 2); q('t-zoladkowo-sieciowa-prawa', 470, 1010, 'l', (-1.7, 111.95), 2); q('t-zoladkowo-sieciowa-lewa', 760, 960, 'l', (10.4, 115), 2)
    a = lambda n, x, y, kk, c, l=None, pr=2: T.napis_tla(n, x, y, kk, B1(c), l, pr); b = lambda n, x, y, kk, c, l=None, pr=2: T.napis_tla(n, x, y, kk, B2(c), l, pr)
    a('wątroba', 200, 110, 's', (-9, 123.5), 'hepar'); a('pęcherzyk żółciowy', 210, 440, 'p', (-6.7, 115.4), 'vesica fellea'); a('żołądek', 730, 250, 's', (7.4, 119), 'gaster'); a('śledziona', 930, 250, 'l', (12.8, 119.6), 'lien'); a('sieć większa', 620, 612, 's', (4, 108.6), 'omentum majus'); a('trzustka', 560, 390, 's', (1.6, 115.8), 'pancreas'); a('przewód żółciowy wspólny', 300, 400, 'p', (-2.7, 117), 'ductus choledochus', 3); a('dwunastnica', 230, 480, 'p', (-5.6, 113.5), 'duodenum')
    b('dwunastnica', 200, 1080, 'p', (-5.6, 109), 'duodenum'); b('trzustka', 640, 900, 's', (6, 116.6), 'pancreas'); b('śledziona', 850, 760, 'l', (12.8, 119), 'lien'); b('nerka lewa', 720, 1085, 'l', (8, 110.5), 'ren sinister'); b('przewód żółciowy wspólny', 280, 690, 'p', (-2.7, 118.4), 'ductus choledochus', 2); b('nadnercze', 600, 800, 'l', (5, 119.2), 'glandula suprarenalis', 3)
    T.przejscie('aorta-brzuszna', 'aorta-brzuszna', 433, 652, 'g', 'Aorta brzuszna'); T.przejscie('krezkowe', 't-krezkowa-gorna', 455, 1192, 'd', 'Tętnice krezkowe')
    return T
if __name__ == '__main__':
    podklad(); naczynia().zapisz()
