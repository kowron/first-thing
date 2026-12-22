# Wspólne kształty i pomocniki zlecenia P4 (gardło, podniebienie, ślinianki, język)
import sys, os, math, random
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from ryclib import *
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity


# ---------------------------------------------------------------- ścieżki z narożnikami
def dseg(*segs, closed=True):
    """Kontur z kilku gładkich odcinków; między odcinkami ostry narożnik. Zwraca d."""
    out = ''
    for i, s in enumerate(segs):
        d = smooth(s)
        if i == 0:
            out = d
        else:
            head, rest = d.split('C', 1) if 'C' in d else (d, '')
            prev = segs[i - 1][-1]
            if math.hypot(prev[0] - s[0][0], prev[1] - s[0][1]) > .05:
                out += 'L%s %s' % (f(s[0][0]), f(s[0][1]))
            out += 'C' + rest
    return out + ('Z' if closed else '')


def pseg(*segs, n=8):
    """To samo jako gęste punkty (do shapely)."""
    out = []
    for s in segs:
        p = cr_pts(s, n)
        out += p if not out or math.hypot(out[-1][0] - p[0][0], out[-1][1] - p[0][1]) > .05 else p[1:]
    return out


def pg(*segs, n=8):
    return Polygon(pseg(*segs, n=n)).buffer(0)


def pd(g, tol=.15):
    return geom_d(g, tol)


def przes(pts, dx, dy):
    return [(x + dx, y + dy) for x, y in pts]


# ---------------------------------------------------------------- światło i cień bez filtrów
def cien_wewn(S, d, name, kolor='cc', dx=-2, dy=-2.5, st=((14, .035), (9, .045), (5, .06)), klip=True):
    """Miękki cień własny przy brzegu (prawy-dolny, gdy dx,dy<0): kilka obrysów przyciętych do kształtu."""
    if klip:
        S.add('<g %s>' % S.clip(name + 'cw', d))
    for w, o in st:
        S.path(d, stroke=kolor, sw=w, sop=o, attrs='transform="translate(%s %s)"' % (f(dx), f(dy)))
    if klip:
        S.eg()


def cien_rzucony(S, d, kolor='cc', dx=2, dy=2.6, st=((7, .03), (4, .04), (1.5, .05))):
    for w, o in st:
        S.path(d, stroke=kolor, sw=w, fill=kolor, fop=o * .5, sop=o, attrs='transform="translate(%s %s)"' % (f(dx), f(dy)))


def maska(S, name, x, y, w, h, x1, y1, x2, y2, stops):
    """Maska alfa z gradientem liniowym (wygaszanie brzegu ryciny)."""
    g = S.lingrad(name + 'g', x1, y1, x2, y2, [(o, 'cc', a) for o, a in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="%s" y="%s" width="%s" height="%s" style="mask-type:alpha">'
                  '<rect x="%s" y="%s" width="%s" height="%s" style="fill:%s"/></mask>' % (
                      S.id(name), f(x), f(y), f(w), f(h), f(x), f(y), f(w), f(h), g))
    return 'mask="url(#%s)"' % S.id(name)


# ---------------------------------------------------------------- włókna mięśni
def _interp(a, b, u):
    return [(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u) for p, q in zip(a, b)]


def _res(pts, m):
    """m równo rozłożonych punktów na gładkiej krzywej przez pts."""
    c = cr_pts(pts, 10)
    s = arclen(c)
    out = []
    j = 0
    for i in range(m):
        t = s[-1] * i / (m - 1)
        while j < len(s) - 2 and s[j + 1] < t:
            j += 1
        L = (s[j + 1] - s[j]) or 1
        k = (t - s[j]) / L
        out.append((c[j][0] + (c[j + 1][0] - c[j][0]) * k, c[j][1] + (c[j + 1][1] - c[j][1]) * k))
    return out


def siatka(guides, m=13):
    """guides: kolejne włókna prowadzące (rzadkie punkty, wszystkie w tym samym kierunku)."""
    return [_res(g, m) for g in guides]


def wl(G, u):
    """włókno pośrednie u∈[0,1] między prowadzącymi."""
    n = len(G) - 1
    x = min(max(u, 0), 1) * n
    i = min(int(x), n - 1)
    return _interp(G[i], G[i + 1], x - i)


def wlokna(S, guides, n=40, seed=1, ciemny='cc', jasny='bg', op=(.30, .2, .45), sw=(.7, 1.6, .7), m=13, t0=(0, .12), t1=(.88, 1), step=3):
    """Włókna mięśnia między liniami prowadzącymi: cienkie ciemne, szerokie półciemne i jasne (połysk)."""
    rnd = random.Random(seed)
    G = siatka(guides, m)
    D = ['', '', '']
    for k in range(n):
        u = (k + rnd.uniform(.2, .8)) / n
        w = wl(G, u)
        a = int(rnd.uniform(*t0) * (m - 1) + .5)
        b = int(rnd.uniform(*t1) * (m - 1) + .5)
        seg = w[a:b + 1]
        if len(seg) < 3:
            continue
        q = seg[::step] + ([seg[-1]] if (len(seg) - 1) % step else [])
        kl = 0 if k % 3 == 0 else (1 if k % 3 == 1 else 2)
        D[kl] += smooth(q)
    for i, c in enumerate((ciemny, 'musc' if ciemny == 'cc' else ciemny, jasny)):
        if D[i]:
            S.path(D[i], stroke=c, sw=sw[i], sop=op[i])


def obrys_wl(guides, n=8):
    """Kontur pola włókien: brzeg pierwszy, końce, brzeg ostatni, początki."""
    a = cr_pts(guides[0], n)
    b = cr_pts(guides[-1], n)
    kon = cr_pts([g[-1] for g in guides], n)
    pocz = cr_pts([g[0] for g in guides], n)
    return a + kon[1:] + b[::-1][1:] + pocz[::-1][1:-1]


def miesien(S, guides, name, n=40, seed=1, moc=.55, ton=1.0, kontur=1.5, cien=True, rzut=True, d=None, dopelnij=None, op=(.30, .22, .5), sw=(.7, 1.7, .7), swiatlo=.55, m=13, step=3, **kw):
    """Mięsień jako bryła: podkład, włókna, cień własny, światło, kontur. ton – jasność (krycie barwy mięśnia)."""
    if d is None:
        P0 = Polygon(obrys_wl(guides)).buffer(0)
        d = geom_d(P0, .15)
    if rzut:
        cien_rzucony(S, d)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=ton)
    w_srodku(S, d, name + '-c')
    wlokna(S, guides, n, seed, op=op, sw=sw, m=m, step=step, **kw)
    if cien:
        cien_wewn(S, d, name, 'cc', -2.2, -2.6, ((13, .05), (8, .06), (4, .08)), klip=False)
        cien_wewn(S, d, name, 'bg', 2.4, 2.6, ((7, .10 * swiatlo * 2), (3, .16 * swiatlo * 2)), klip=False)
    S.eg()
    if kontur:
        S.path(d, stroke='cc', sw=kontur)
    return d


# ---------------------------------------------------------------- kość w przekroju
def gabka(S, P0, step=5, r=1.5, seed=4, op=.2, margines=2.4, kolor='cc', wyd=(1, 1.8)):
    """Istota gąbczasta: nieregularne jamki na siatce sześciokątnej z rozrzutem."""
    g = P0.buffer(-margines)
    if g.is_empty:
        return
    rnd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    D = ''
    j = 0
    y = y0
    while y <= y1:
        x = x0 + (step / 2 if j % 2 else 0)
        while x <= x1:
            px, py = x + rnd.uniform(-.32, .32) * step, y + rnd.uniform(-.32, .32) * step
            if g.contains(Point(px, py)):
                rr = r * rnd.uniform(.55, 1.15)
                e = rr * rnd.uniform(*wyd)
                a = rnd.uniform(0, 180)
                cx, cy = math.cos(math.radians(a)) * e, math.sin(math.radians(a)) * e
                D += 'M%.1f %.1fa%.1f %.1f %d 1 0 %.1f %.1fa%.1f %.1f %d 1 0 %.1f %.1f' % (px - cx, py - cy, e, rr, a, 2 * cx, 2 * cy, e, rr, a, -2 * cx, -2 * cy)
            x += step
        y += step * .87
        j += 1
    if D:
        S.path(D, fill=kolor, fop=op)


def kosc(S, d, name, P0=None, step=5, r=1.5, seed=4, kontur=1.5, op=.2, rzut=False, margines=2.6):
    """Przekrój kości: istota zbita (jasny rąbek), gąbczasta w środku."""
    P0 = P0 if P0 is not None else None
    if rzut:
        cien_rzucony(S, d)
    S.path(d, fill='bg')
    S.path(d, fill='bone')
    w_srodku(S, d, name + '-k')
    S.path(d, stroke='bg', sw=4.2, sop=.55)
    cien_wewn(S, d, name, 'yel', -1.5, -1.8, ((10, .06), (5, .09)), klip=False)
    S.eg()
    if P0 is not None:
        gabka(S, P0, step, r, seed, op, margines)
    S.path(d, stroke='cc', sw=kontur)


def chrzastka(S, d, name, kontur=1.3):
    S.path(d, fill='bg')
    S.path(d, fill='ven', fop=.13)
    w_srodku(S, d, name + '-h')
    S.path(d, stroke='bg', sw=2.4, sop=.8, attrs='transform="translate(1 1)"')
    S.path(d, stroke='cc', sw=2.6, sop=.1, attrs='transform="translate(-.8 -1)"')
    S.eg()
    S.path(d, stroke='cc', sw=kontur)


# =====================================================================================================
#  MATRYCA: przekrój pośrodkowy głowy i szyi, twarz w lewo (widać prawą połowę od strony cięcia)
# =====================================================================================================
SKORA = [(52, 18), (46, 30), (43, 40), (46, 49), (47.5, 55), (43, 65), (32, 86), (20, 108), (11.5, 121), (7.8, 128.5), (8.6, 135.5), (14.5, 140.5),
         (22.5, 143.6), (29.5, 145.6), (34.6, 149), (34.2, 157), (30.6, 165), (27.6, 171), (26.6, 176), (29.4, 181), (35.6, 183.2)]
SKORA2 = [(35.6, 183.2), (29.8, 185.6), (27.8, 191), (30.8, 197.6), (37.4, 203.4), (38.8, 210), (35.4, 219), (33.8, 230), (36.4, 243), (44, 256),
          (57, 266), (76, 272.4), (100, 277), (124, 283), (141, 290), (150.4, 299.5), (152.6, 309), (151.4, 318), (152.6, 328), (157.4, 342), (161.6, 358),
          (163.6, 378), (165.4, 402), (167, 430), (167.6, 462)]
# światło jamy nosowej (przegroda usunięta – widać ścianę boczną)
NOS_G = [(18.6, 139.6), (17.4, 131), (24, 119), (33, 102), (43, 84), (53, 68), (64, 59.5), (84, 56.4), (110, 55.6), (134, 56.2), (150, 59.4), (157, 67), (161, 77), (168, 87), (184, 93)]
NOS_D = [(182.4, 143.6), (150, 142.4), (110, 142.6), (74, 143.8), (54, 145), (41, 146.4), (33, 146), (26, 143.4), (18.6, 139.6)]
STROP = [(184, 93), (198, 90.2), (213, 95.6), (227, 107.5), (237, 121.5), (242.4, 136), (244.6, 150)]
SCIANA_T = [(244.6, 150), (243.6, 164), (244, 180), (246.6, 200), (248, 222), (247.6, 246), (247, 270), (247.4, 296), (248.6, 322), (250.2, 348), (252.4, 372), (255.6, 396)]
PODN_O = [(71.5, 172), (76, 165.4), (84, 160.2), (100, 156.8), (126, 154.6), (152, 155), (178, 157.6)]   # strona ustna podniebienia twardego


def kregi():
    """C2 (z zębem) … C7 oraz łuk przedni C1 – wielokąty; kolumna z lekką lordozą."""
    out = {}
    out['C1'] = [(254.4, 165), (258.6, 163.4), (261.8, 167), (262.4, 174), (260.8, 181), (256.4, 183), (252.8, 178.6), (252.4, 170.4)]
    out['C2'] = [(266.4, 160), (268.6, 152), (273.6, 148.4), (279, 150.6), (281.8, 158), (282.4, 170), (282.8, 184), (285.4, 200), (288.6, 220), (291, 240), (291.6, 254.4),
                 (288.6, 257.2), (274, 255.4), (258.6, 258.4), (255.4, 256.2), (256.6, 244), (259.6, 226), (261.6, 206), (263.6, 194), (266, 182), (266.8, 170)]
    top = [(255.6, 263.4), (256.4, 295), (257.6, 326.8), (260.4, 358.4), (264.6, 390)]
    nam = ['C3', 'C4', 'C5', 'C6', 'C7']
    h, w = 26.6, 34
    for (x, y), nm, i in zip(top, nam, range(5)):
        sk = 1.1 + i * .55          # pochylenie trzonu ku tyłowi-dołowi
        W = w + i * .5
        P0 = [(x + 2.4, y + .4), (x + W * .5, y + 2.4), (x + W - 2.6, y + 1.2), (x + W - .2, y + 3.4), (x + W - 1.4 + sk * .5, y + h * .5),
              (x + W + sk, y + h - 2.4), (x + W - 2 + sk, y + h - .2), (x + W * .5 + sk * .6, y + h - 2.2), (x + 2 + sk * .3, y + h + 1.2), (x - .9 + sk * .3, y + h - 1.2),
              (x + 1.7 + sk * .2, y + h * .5), (x - .2, y + 3)]
        out[nm] = P0
    return out


def d_c(pts, t=.5):
    return smooth(pts, True, t)


KROK_PODN = {   # podniebienie miękkie: (strona nosowa od kości do wierzchołka języczka), (strona ustna od wierzchołka do kości)
    'zwisa': ([(181, 143.4), (190, 143.6), (201, 148.6), (210.4, 160), (215.6, 175), (217.6, 191), (217, 205), (214.6, 215), (212, 217.8)],
              [(212, 217.8), (209.4, 214.6), (207.6, 204), (203.4, 190), (197, 176), (188.6, 164.6), (178, 157.6)]),
}
JEZYK = {
    'spokoj': [(81, 210.5), (76, 205), (76.4, 197), (83, 187), (97, 178.4), (118, 173), (140, 171.4), (160, 173.6), (177, 181), (189.4, 194), (196.4, 211), (199, 230), (198.4, 248), (195.4, 263), (193.6, 273.4)],
}
NAGL_OS = [(181.6, 326), (185.6, 312), (191.4, 296), (197.6, 280), (202.6, 266), (206.6, 255.4)]


def glowa_kosci(S, det=1):
    """Podstawa czaszki, podniebienie twarde z siekaczem, żuchwa z siekaczem, kręgi."""
    # kość czołowa, blaszka sitowa, kość klinowa, stok
    gora = [(74, 14), (71, 28), (69, 40), (74, 48.6), (92, 50.6), (116, 50.8), (138, 50.2), (154, 47), (168, 44.4), (178, 46), (182.4, 54), (189, 59.6), (197.6, 57.4), (201.6, 47.4), (207.4, 42.6),
            (212.6, 48.4), (220, 62), (231, 80), (243.6, 98), (254.4, 113), (257.4, 119.4)]
    dol = [(257.4, 119.4), (254, 122.6), (247, 119.6), (240, 111), (230, 98.6), (218, 88.4), (204, 82.2), (190, 82.4), (178, 84.4), (170.6, 82), (164, 73), (158, 62.4), (150, 55.4), (134, 52.8), (110, 52.4), (84, 53.2),
           (68, 56), (56.4, 66), (47, 80.6), (42.6, 88)]
    nos = [(42.6, 88), (41.8, 85), (47, 72.6), (52, 62), (53, 52), (50.4, 41), (54, 28), (59.6, 14)]
    P0 = pg(gora, dol, nos)
    d = dseg(gora, dol, nos, closed=False)
    m = maska(S, 'mcz', 30, 6, 240, 125, 0, 12, 0, 34, [(0, 0), (1, 1)])
    S.add('<g %s>' % m)
    kosc(S, d, 'czaszka', P0, 5.2, 1.35, 7, 1.5, margines=2.2)
    # zatoka czołowa i klinowa
    for pts, nm in ((([(62.4, 24), (66.4, 27), (66.6, 38), (63.4, 48), (58.6, 52), (56, 45), (57.4, 33)]), 'zc'),
                    ([(163.6, 57), (173, 52.6), (179, 58), (187, 65.4), (199, 66), (208, 69), (207, 76), (196, 77), (184, 78), (174, 78.4), (167.4, 69)], 'zk')):
        dd = d_c(pts)
        S.path(dd, fill='bg')
        S.path(dd, fill='musc', fop=.32)
        cien_wewn(S, dd, nm, 'cc', 2.4, 2.8, ((9, .07), (5, .09)))
        S.path(dd, stroke='cc', sw=1.1, sop=.8)
    S.eg()


def zab(S, d, name, rd=None):
    """siekacz: korzeń (tło kości) i korona"""
    if rd:
        S.path(rd, fill='soft3', stroke='cc', sw=.9, sop=.7)
    S.path(d, fill='bg')
    w_srodku(S, d, name)
    S.path(d, stroke='ven', sw=4, sop=.16, attrs='transform="translate(-1 -1)"')
    S.eg()
    S.path(d, stroke='cc', sw=1.2)


def glowa_szczeki(S):
    # szczęka + podniebienie twarde
    P_ = [(56.6, 170.4), (57.4, 160), (57.8, 151), (53.6, 145.6), (62, 146.4), (84, 146.2), (120, 145.6), (156, 145.4), (181, 145.8), (184.4, 149), (180.6, 153.6), (160, 151.8), (130, 151.2), (104, 153.4), (87, 157), (77, 163.4), (71, 170.6)]
    d = d_c(P_)
    kosc(S, d, 'szczeka', poly(P_), 5, 1.4, 3, 1.4, margines=1.8)
    # żuchwa (spojenie)
    Z = [(58.6, 214), (55.4, 224), (51.6, 237), (50.4, 248), (55.4, 257.6), (66, 261.4), (77, 257), (82.4, 249.6), (87.6, 245.2), (83.6, 239.4), (79.6, 230), (75.6, 219), (71.6, 212.6)]
    d = d_c(Z)
    kosc(S, d, 'zuchwa', poly(Z), 5, 1.5, 5, 1.5, margines=2.2)
    zab(S, d_c([(57, 171.4), (54.4, 180), (52.6, 190), (53.6, 194.6), (57, 192), (62, 182), (68, 171.6), (63, 168.6)]), 'z1',
        d_c([(57.6, 170), (62, 158.6), (70, 148.4), (74.6, 146.4), (75, 151), (71.4, 162), (67.6, 171)]))
    zab(S, d_c([(60.4, 212.4), (59.6, 203), (58.4, 194), (59.8, 190.4), (63.2, 193.6), (67.6, 203), (71.4, 211.6), (66, 214.6)]), 'z2',
        d_c([(61, 212.8), (62.4, 224), (67.4, 235), (71.4, 239), (73, 234), (72.4, 222), (70.6, 212)]))


def glowa_kregoslup(S, C6=None, blade=False):
    K = kregi()
    # krążki
    nm = ['C2', 'C3', 'C4', 'C5', 'C6', 'C7']
    PL = {k: poly(v) for k, v in K.items()}
    pas = [(258.4, 250), (257.6, 300), (260.4, 345), (264, 385), (269, 414), (301, 412), (296.6, 380), (293, 345), (290.6, 300), (290, 250)]
    S.path(d_c(pas), fill='bg')
    S.path(d_c(pas), fill='ven', fop=.16)
    S.path(d_c(pas), stroke='cc', sw=1, sop=.5)
    D = ''
    for a, b in zip(nm, nm[1:]):
        x0, y0, x1, y1 = PL[a].bounds
        u0, v0, u1, v1 = PL[b].bounds
        for q in (1.2, 3.1):
            y = y1 + q - 1
            D += 'M%s %sQ%s %s %s %s' % (f(x0 + 4), f(y), f((x0 + x1) / 2), f(y - 1.6), f(x1 - 4), f(y))
    S.path(D, stroke='cc', sw=.6, sop=.3)
    for i, k in enumerate(['C1'] + nm):
        d = d_c(K[k])
        kosc(S, d, 'kr' + k, PL[k], 5, 1.45, 11 + i, 1.5, margines=2.2, rzut=False)
        if k == C6:
            w_srodku(S, d, 'kc6')
            S.path(d, fill='hi', fop=.55)
            S.eg()
            S.path(d, stroke='cc', sw=1.7)


def glowa_nos(S):
    d = dseg(NOS_G, [(184, 93), (185.2, 110), (185, 128), (182.4, 143.6)], NOS_D)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.42)
    w_srodku(S, d, 'nos')
    g = S.lingrad('nosg', 0, 55, 0, 146, [(0, 'cc', .30), (.35, 'cc', .10), (.7, 'cc', .14), (1, 'cc', .30)], 'userSpaceOnUse')
    S.path(d, fill=g)
    # próg i przedsionek nosa
    S.path(smooth([(44, 92), (41, 106), (43.6, 120), (52, 132), (55, 145)]), stroke='bg', sw=2.6, sop=.35)
    S.path(smooth([(42.6, 92), (39.4, 106), (42, 121), (50.4, 133), (53, 145)]), stroke='cc', sw=1, sop=.4)
    D = ''
    rnd = random.Random(3)
    for i in range(13):
        x, y = 22 + rnd.uniform(0, 14), 126 + rnd.uniform(-10, 14)
        D += 'M%s %sq%s %s %s %s' % (f(x), f(y), f(1), f(3), f(-1.4), f(6))
    S.path(D, stroke='cc', sw=.7, sop=.35)
    sup = [(120, 68.4), (134, 65.6), (150, 70), (161, 79), (165, 86), (159, 87.6), (146, 83), (131, 77), (121.6, 73)]
    mid = [(84, 90), (87, 80), (99, 74.8), (118, 76.4), (138, 82), (156, 90.4), (168, 98.6), (171, 104), (165.6, 107), (150, 105.4), (128, 103), (106, 102.6), (91, 99.4)]
    inf = [(64, 122), (72, 113.6), (90, 110.8), (116, 111.6), (142, 114.8), (164, 118.8), (175, 123.4), (178.4, 128.6), (173.4, 133), (156, 135.6), (130, 137), (104, 136.4), (82, 133.4), (68.6, 128.6)]
    for pts, nm in ((sup, 'ks'), (mid, 'km'), (inf, 'ki')):
        q = d_c(pts)
        cien_rzucony(S, q, dx=.6, dy=4, st=((9, .06), (5, .08), (2, .10)))
        S.path(q, fill='bg')
        S.path(q, fill='musc', fop=.40)
        y0, y1 = min(p[1] for p in pts), max(p[1] for p in pts)
        gg = S.lingrad(nm + 'g', 0, y0, 0, y1, [(0, 'cc', .12), (.22, 'bg', .22), (.5, 'bg', .30), (.78, 'musc', .15), (1, 'cc', .26)], 'userSpaceOnUse')
        S.path(q, fill=gg)
        S.path(q, stroke='cc', sw=1.15, sop=.85)
    S.eg()
    S.path(dseg(NOS_G, closed=False), stroke='cc', sw=1.4)
    S.path(dseg(NOS_D, closed=False), stroke='cc', sw=1.4)
    return d
