import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T05_wspolne import *

H = 640
S = Rys('macica-naczynia', H, 'Naczynia macicy, jajowodu i jajnika od przodu: po stronie prawej ciała tętnica maciczna i jajnikowa ze zespoleniami, po stronie lewej sploty i żyły')
YF, K = 238, 23.0          # szczyt dna macicy, jednostek na cm


def A(*p):
    """(d, y): d – odległość od linii pośrodkowej; strona prawa ciała (lewa rysunku)"""
    if len(p) == 2 and not isinstance(p[0], (list, tuple)):
        return (190 - p[0], p[1])
    p = p[0] if len(p) == 1 else p
    return [(190 - d, y) for d, y in p]


def V(*p):
    """strona lewa ciała (prawa rysunku)"""
    if len(p) == 2 and not isinstance(p[0], (list, tuple)):
        return (190 + p[0], p[1])
    p = p[0] if len(p) == 1 else p
    return [(190 + d, y) for d, y in p]


def brzeg(y):
    """połowa szerokości macicy na wysokości y"""
    c = [(YF + b * K, a * K) for a, b in MAC_PR[:12]]
    for (y0, a0), (y1, a1) in zip(c, c[1:]):
        if y0 <= y <= y1:
            return a0 + (a1 - a0) * (y - y0) / (y1 - y0)
    return c[-1][1]


STR = ((A, 'P'), (V, 'L'))


def latka(pts, w, kol):
    """zakrywa szew w rozwidleniu: odcinek naczynia bez obrysu"""
    S.path(gd(vtube(cr_pts(pts, 6), lambda a_, t: w)[0], .1), fill=kol)
# ================================================================ więzadło szerokie: tylna blaszka w głębi, przednia odcięta
WS = [(42, 256), (56, 249), (73, 237), (90, 228), (106, 229), (117, 242), (124, 262), (136, 250), (146, 226), (150, 250), (151, 300), (147, 340), (134, 366), (100, 376), (60, 378), (24, 380), (22, 345), (36, 300), (46, 268)]
for T, s in STR:
    g = Polygon(cr_pts(T(WS), 5, True)).buffer(0)
    S.path(gd(g), fill='bg')
    S.path(gd(g), fill=S.lingrad('ws', 0, 236, 0, 380, [(0, 'teal', .13), (.6, 'teal', .26), (1, 'teal', .1)], 'userSpaceOnUse'))
    # odcięty brzeg blaszki przedniej
    rnd = random.Random(6)
    q = cr_pts(T([(149, 236), (152, 270), (152, 310), (147, 342), (134, 366), (104, 377), (66, 380), (34, 381)]), 6)
    N = normals(q)
    q = [(x + nx * rnd.uniform(-1.5, 1.5), y + ny * rnd.uniform(-1.5, 1.5)) for (x, y), (nx, ny) in zip(q, N)]
    S.path(smooth(q[::2], False), stroke='bg', sw=4)
    S.path(smooth(q[::2], False), stroke='teal', sw=2)
    S.path(''.join(smooth(T(z), False) for z in ([(70, 320), (94, 330), (124, 324)], [(62, 338), (86, 346), (112, 342)], [(134, 300), (120, 312), (100, 312)])), stroke='teal', sw=1, sop=.3)

# ================================================================ wielkie naczynia
XA, XV = 203, 171
# żyły po stronie prawej i tętnice po lewej – krótkie, blade kikuty
drzewo3(S, [([(XV, 106), (160, 118), (146, 134)], 12, 11)], 'ven', cien=0, swiatlo=.3)
# lewa żyła biodrowa wspólna biegnie za tętnicami
zb = [(XV + 2, 98), (190, 114), (226, 129), (274, 143), (318, 154)]
drzewo3(S, [([(XV, 24), (XV, 60), (XV + .5, 104)], 21, 21), (zb, 14, 13),
            ([(288, 146), (314, 152.5), (340, 160), (357, 168)], 11.8, 11),
            ([(288, 147), (312, 155), (334, 171), (348, 197), (353, 226), (352, 262)], 11.4, 8)], 'ven')
ucieta(S, 357, 168, 13, 26, 'ven')
drzewo3(S, [([(XA, 24), (XA, 60), (XA - .5, 92)], 19, 18), ([(XA, 88), (196, 103), (170, 121), (120, 138), (62, 150)], 12, 11, 1), ([(XA, 90), (212, 104), (232, 120)], 11.5, 11, 1),
            ([(92, 144), (66, 148.5), (40, 156.5), (24, 163.5)], 9.8, 9),
            ([(92, 145), (68, 151), (46, 166), (32, 191), (27, 222), (30, 258)], 9.4, 6.4)], 'art')
ucieta(S, 232, 120, 13, 40)
ucieta(S, 24, 163.5, 11, 156)
ucieta(S, 30, 258, 8, 84)
ucieta(S, 352, 262, 9.6, 90, 'ven')
ucieta(S, 146, 134, 13, 135, 'ven')
# żyła nerkowa lewa: przed aortą
drzewo3(S, [([(XV + 6, 52), (196, 46), (228, 44), (262, 46), (292, 42)], 11.5, 10.5)], 'ven')
latka([(172, 53), (180, 51.6), (187, 48.8)], 10.8, 'ven')
ucieta(S, 292, 42, 12.5, -6, 'ven')
ucieta(S, XV, 24, 22, 90, 'ven')
ucieta(S, XA, 24, 20, 90)

# ================================================================ moczowody (przy blaszce tylnej)
MOC = [(107, 131), (113, 146), (122, 174), (126, 210), (127, 256), (125, 296), (112, 326), (92, 345), (73, 360), (62, 374), (54, 391)]
for T, s in STR:
    c = moczowod(S, T(MOC), 5.4)
    x, y = c[-1]
    S.circle(x, y, 3.6, fill='soft3', stroke='cc', sw=1.2)
    S.circle(x, y, 1.3, fill='cc', fop=.8)
    x, y = c[0]
    S.circle(x, y, 3.6, fill='soft3', stroke='cc', sw=1.2)
    S.circle(x, y, 1.3, fill='cc', fop=.8)

# ================================================================ pochwa i macica
PCH = [(0, 378), (16, 378), (27, 381), (31, 389), (31.5, 410), (30.5, 432), (30, 462), (0, 462)]
gp = Polygon(cr_pts(A(PCH[1:-1]), 8) + cr_pts(V(PCH[1:-1]), 8)[::-1]).buffer(0)
S.g('mask="url(#%s)"' % S.id('mp'))
S.defs.append('<linearGradient id="%s" x1="0" y1="428" x2="0" y2="458" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:%s;stop-opacity:1"/><stop offset="1" style="stop-color:%s;stop-opacity:0"/></linearGradient>'
              '<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="465"><rect x="0" y="0" width="380" height="465" style="fill:url(#%s)"/></mask>' % (S.id('mpg'), col('bg'), col('bg'), S.id('mp'), S.id('mpg')))
bryla(S, 'pc', gp, baza='soft', ton='musc', t0=.16, t1=.46, glebia=9, kontur=0, rzut=None, blask=.5)
S.wyt('pc')
S.path(''.join(smooth([(160 + i * .5, 404 + 9 * i), (176, 407 + 9 * i), (192, 404.5 + 9 * i), (207, 407 + 9 * i), (221 - i * .5, 404 + 9 * i)], False) for i in range(6)), stroke='musc', sw=1, sop=.32)
S.eg()
S.uz('pc', stroke='cc', sw=1.7)
S.eg()
MB = [(a * K, YF + b * K) for a, b in MAC_PR]
gm = Polygon(cr_pts(A(MB), 8) + cr_pts(V(MB[1:-1]), 8)[::-1]).buffer(0)
gsz = gm.intersection(box(0, 0, 380, 392))
# jajowody
JAJ = [(40, 256), (55, 247), (72, 235), (90, 226), (105, 227), (115, 239), (117, 257)]


def strzepki(T, x0, y0):
    """wachlarz postrzępionych listków: dwa rzędy, tylny ciemniejszy"""
    for rzad, (ton, lista) in enumerate(((.62, [(-10, 150, 15), (-6, 122, 21), (0, 96, 23), (6, 66, 21), (10, 34, 16)]), (.36, [(-9, 137, 18), (-3, 108, 22), (3, 80, 22), (8, 50, 18)]))):
        rnd = random.Random(8 + rzad)
        for i, (dx, kat, L) in enumerate(lista):
            a = math.radians(kat)
            q = [(x0 + dx, y0 - 3)]
            for k in range(1, 6):
                aa = a + .3 * math.sin(k * 1.5 + i * 2.1 + rzad)
                q.append((q[-1][0] + math.cos(aa) * (L + 3) / 5, q[-1][1] + math.sin(aa) * (L + 3) / 5))
            c = cr_pts(q, 5)
            N = normals(c)
            g = [vtube(c, lambda s, t: 6.4 - 3.4 * t)[0], Point(c[-1]).buffer(1.6)]
            for k, z in ((9, 1), (14, -1), (19, 1), (23, -1)):
                (x, y), n, m = c[k], N[k], c[min(k + 2, len(c) - 1)]
                g.append(LineString([(x, y), (m[0] + n[0] * z * 4, m[1] + n[1] * z * 4)]).buffer(1.05))
            d = gd(unary_union(g).buffer(.6).buffer(-.6), .15)
            S.path(d, fill='bg', stroke='cc', sw=1.6, extra='paint-order:stroke')
            S.path(d, fill='musc', fop=ton)
            S.path(smooth(c[::4], False), stroke='bg', sw=1.1, sop=.65)


for T, s in STR:
    strzepki(T, *T(117, 262))
    c = cr_pts(T(JAJ), 10)
    g = vtube(c, lambda q, t: 7.4 + 4.6 * min(1, max(0, (t - .22) * 2.2)) + 13 * max(0, (t - .82) / .18) ** 1.5)[0]
    bryla(S, 'jj' + s, gd(g, .1), baza='soft', ton='musc', t0=.25, t1=.62, glebia=6, kontur=1.6, rzut=(1.4, 2.4), blask=.5, lekka=True)
# jajniki
JO = (86, 301)
JAN = [(-22.5, .5), (-20, -6), (-12, -10.5), (0, -11.6), (12, -10.6), (20, -6.2), (22.5, .5), (19.5, 7.5), (10, 12), (-2, 13), (-13, 10.6), (-20.5, 6)]
for T, s in STR:
    z = 1 if T is V else -1
    # więzadło właściwe jajnika
    q = T([(43, 267), (51, 279), (59, 291), (66, 299)])
    g = vtube(cr_pts(q, 8), lambda a_, t: 6 + 2.5 * max(0, 1 - t * 5) ** 2)[0]
    bryla(S, 'wj' + s, g, baza='bone', ton='musc', t0=.12, t1=.5, glebia=4, kontur=1.3, rzut=(1.2, 2), blask=.5, lekka=True)
    x, y = T(*JO)
    g = W([(x + z * a, y + b) for a, b in JAN])
    bryla(S, 'jk' + s, g, baza='soft', ton='mix', t0=.2, t1=.6, glebia=8, kontur=0, rzut=(1.6, 2.6), blask=.45)
    S.wyt('jk' + s)
    for a, b, r in ((-9, 2, 5), (6, 5, 5.5), (12, -4, 3.6), (-2, -4, 3.4)):
        S.circle(x + a, y + b, r, fill=S.radgrad('gu%s%d' % (s, a + 20), .36, .32, .62, [(0, 'bg', .5), (.6, 'bg', .12), (1, 'mix', .2)]))
    S.eg()
    S.uz('jk' + s, stroke='cc', sw=1.7)
# macica
S.path(gd(gsz), fill='cc', fop=.12, attrs='transform="translate(2 3)"')
bryla(S, 'mc', gd(gsz, .1), baza='soft', ton='musc', t0=.2, t1=.62, glebia=13, kontur=0, rzut=None, blask=.5)
S.uz('mc', stroke='cc', sw=2)
# przedni brzeg sklepienia pochwy zachodzi na szyjkę
q = cr_pts([(158.5, 390), (164, 383), (177, 381), (190, 380.6), (203, 381), (216, 383), (221.5, 390)], 8)
g = Polygon(q + cr_pts([(221, 401), (206, 397), (190, 396), (174, 397), (159, 401)], 8)).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='soft')
S.path(gd(g), fill=S.lingrad('skl', 150, 0, 230, 0, [(0, 'musc', .2), (.5, 'musc', .24), (1, 'musc', .42)], 'userSpaceOnUse'))
S.path(lam(q), stroke='cc', sw=1.6)
S.path(smooth([(167, 398), (172, 407), (190, 411), (208, 407), (213, 398)], False), stroke='cc', sw=1.1, sop=.45, dash='3.5 3')

if BEZ:
    pass
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T05_nacz_drzewa.py'), encoding='utf-8').read())
