# Plastry do dróg nerwowych: przekrój czołowy półkul, przekrój rdzenia przedłużonego, móżdżku i rdzenia kręgowego – widziane od tyłu i z góry (tył bliżej widza, lewa po lewej).
from _rdzen import *

OPUSZKA_R = [(0, 60), (3, 78), (14, 88), (36, 86), (50, 75), (55, 66), (66, 63), (84, 48), (93, 30), (98, 8), (97, -12), (88, -36), (72, -55), (58, -62), (44, -69), (33, -65), (24, -73), (11, -72), (0, -60)]
MOZDZ = [(0, 34), (10, 38), (24, 50), (50, 54), (78, 42), (97, 16), (98, -12), (82, -36), (54, -52), (24, -56), (9, -47), (0, -44)]
MOZG = [(1.5, 6), (18, 1), (42, 5), (64, 18), (82, 38), (94, 64), (99, 92), (99, 110), (93, 132), (78, 149), (58, 155), (40, 149), (29, 136), (24, 124), (14, 122), (0, 124)]
MOZG_BR = [[(31, 2), (29, 14), (31, 25)], [(58, 13), (52, 26), (44, 35)], [(79, 33), (69, 42), (60, 47)], [(94, 64), (82, 65), (73, 69)], [(99, 97), (86, 95), (74, 91), (66, 84)], [(74, 91), (68, 97), (64, 104)], [(98, 117), (88, 116), (80, 119)], [(80, 148), (76, 139), (70, 132)], [(52, 155), (51, 145), (47, 137)], [(1, 27), (9, 28), (16, 26)], [(1, 45), (10, 46), (20, 43)]]


class Plaster:
    """Plaster tkanki leżący w przestrzeni: zarys (połowa) w jednostkach, k – skala, tilt – spłaszczenie, gr – grubość."""
    def __init__(s, S, nm, cx, cy, k, tilt, pol, gr=7):
        s.S, s.nm, s.cx, s.cy, s.k, s.tl, s.gr = S, nm, cx, cy, k, tilt, gr
        s.O = Polygon(cr_pts([s.g(p) for p in caly(pol)], 6, True)).buffer(0)

    def g(s, p):
        return (s.cx + p[0] * s.k, s.cy - p[1] * s.k * s.tl)

    def bok(s, pod=('soft', 'musc', .42)):
        S, d = s.S, None; L = unary_union([affinity.translate(s.O, 0, v) for v in [s.gr * i / 8 for i in range(9)]]).buffer(.3).buffer(-.3); d = gd(L, .08)
        S.ks(s.nm + 'b', d); S.uz(s.nm + 'b', tr=(1.6, 2.6), fill='cc', fop=.12); S.uz(s.nm + 'b', fill='bg'); S.uz(s.nm + 'b', fill=pod[0]); S.uz(s.nm + 'b', fill=pod[1], fop=pod[2])
        x0, y0, x1, y1 = L.bounds; S.uz(s.nm + 'b', fill=S.lingrad(s.nm + 'bg', x0, 0, x1, 0, [(0, 'musc', .3), (.25, 'bg', .35), (.5, 'musc', 0), (1, 'musc', .6)], units='userSpaceOnUse')); S.uz(s.nm + 'b', stroke='cc', sw=1.5)
        S.ks(s.nm + 'o', gd(s.O, .06))

    def pow(s, pod=('soft', 'musc', .04)):
        S = s.S; S.uz(s.nm + 'o', fill='bg'); S.uz(s.nm + 'o', fill=pod[0]); S.uz(s.nm + 'o', fill=pod[1], fop=pod[2]); S.uz(s.nm + 'o', fill=S.radgrad(s.nm + 'og', .3, .2, .9, [(0, 'bg', .6), (.55, 'bg', .15), (1, 'musc', .16)]))

    def pole(s, pts, pod, bar, op, sw=.8, sop=.6, obie=True, gladkie=True):
        for z in (1, -1) if obie else (1,):
            q = [s.g((z * x, y)) for x, y in pts]; d = kr(q, True); S = s.S; S.path(d, fill='bg'); S.path(d, fill=pod); S.path(d, fill=bar, fop=op)
            if sw:
                S.path(d, stroke='cc', sw=sw, sop=sop)

    def obrys(s, sw=1.5):
        s.S.uz(s.nm + 'o', stroke='cc', sw=sw)


def opuszka(S, nm, cx, cy, k=.47, tilt=.62, gr=8):
    """rdzeń przedłużony na wysokości jąder smukłego i klinowatego"""
    P_ = Plaster(S, nm, cx, cy, k, tilt, OPUSZKA_R, gr); P_.bok(); P_.pow(); SZ = ('soft4', 'mix', .42)
    P_.pole([(5, 78), (16, 84), (36, 82), (47, 72), (40, 60), (20, 56), (7, 60)], 'soft', 'musc', .22, .7, .4)                                 # piramida
    for z in (1, -1):                                                                                                                        # jądro oliwki: pofałdowana wstążka
        q = [P_.g((z * (66 + 15 * math.cos(a) + (2.6 if i % 2 else -2.2) * math.cos(a)), 36 + 15 * math.sin(a) + (2.6 if i % 2 else -2.2) * math.sin(a))) for i, a in enumerate([math.radians(v) for v in range(-130, 151, 17)])]
        S.path(kr(q), stroke='cc', sw=2.4, sop=.5); S.path(kr(q), stroke='mix', sw=1.5, sop=.75)
    P_.pole([(0, -2), (9, -6), (13, -18), (8, -30), (0, -34)], *SZ, .7, .5)                                                                       # istota szara środkowa
    P_.pole([(7, -42), (15, -36), (22, -46), (20, -62), (11, -62)], *SZ)                                                                          # jądro smukłe
    P_.pole([(30, -36), (44, -32), (56, -42), (52, -56), (42, -60), (33, -52)], *SZ)                                                             # jądro klinowate
    x, y = P_.g((0, -18)); S.ellipse(x, y, 1.2, .8, fill='cc', fop=.85); P_.obrys(); return P_


def mozdzek(S, nm, cx, cy, k=.55, tilt=.66, gr=9):
    P_ = Plaster(S, nm, cx, cy, k, tilt, MOZDZ, gr); P_.bok(('soft4', 'mix', .5))
    x0 = P_.O.bounds[0]; r = random.Random(2); D = ''
    for i in range(52):                                                                                                                        # listki na brzegu plastra
        a = math.radians(180 + 180 * (i + .5) / 52); p = min(P_.O.exterior.coords, key=lambda c: math.hypot(c[0] - (cx + 70 * math.cos(a) * .9), c[1] - (cy - 60 * math.sin(a))) if c[1] > cy - 6 else 1e9); D += 'M%s %sv%s' % (f1(p[0]), f1(p[1] + 1), f1(gr - 1.4))
    S.path(D, stroke='cc', sw=.7, sop=.4)
    P_.pow(('soft4', 'mix', .34)); w = P_.O.buffer(-4.4).buffer(-1).buffer(1)
    L = []                                                                                                                                     # kora wchodzi między listki istoty białej
    c = resample(list(P_.O.exterior.coords), 4.2)
    for i, p in enumerate(c):
        if p[1] < cy - 12 and abs(p[0] - cx) < 20: continue
        dx, dy = cx + (p[0] - cx) * .55 - p[0], cy + (p[1] - cy) * .45 - p[1]; l = math.hypot(dx, dy); m = 5.6 + 3.4 * (i % 3 == 0); L.append(LineString([p, (p[0] + dx / l * m, p[1] + dy / l * m)]))
    w = w.difference(unary_union([q.buffer(.95) for q in L])).buffer(-.25).buffer(.35)
    d = gd(w, .08); S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, stroke='mix', sw=.7, sop=.7)
    S.path(''.join('M%s %sL%s %s' % tuple(f1(v) for v in (*q.coords[0], *q.interpolate(.72, normalized=True).coords[0])) for q in L), stroke='cc', sw=.7, sop=.5)
    for z in (1, -1):                                                                                                                         # jądro zębate
        q = [P_.g((z * (40 + (16 + (2.4 if i % 2 else -2)) * math.cos(a)), 4 + (15 + (2.4 if i % 2 else -2)) * math.sin(a))) for i, a in enumerate([math.radians(v) for v in range(-60, 236, 20)])]
        S.path(kr(q), stroke='mix', sw=1.5, sop=.75)
    P_.pole([(0, -2), (9, -8), (11, -28), (8, -43), (0, -43)], 'soft4', 'mix', .5, .9, .6)                                                     # robak
    S.path(''.join(kr([P_.g((-9, y)), P_.g((0, y - 3)), P_.g((9, y))]) for y in (-14, -20, -26, -32, -38)), stroke='cc', sw=.6, sop=.45)
    P_.obrys(); return P_


def mozg_czolowy(S, nm, cx, y0, k=.545, op=None):
    """Przekrój czołowy półkul przez wzgórze; pas kory, istota biała, wzgórze, komory"""
    g = lambda p: (cx + p[0] * k, y0 + p[1] * k)
    if op: S.g('opacity="%s"' % op)
    O = Polygon(cr_pts([g(p) for p in caly(MOZG)], 7, True)).buffer(0); B_ = [[g((z * x, y)) for x, y in q] for q in MOZG_BR for z in (1, -1)]
    szcz = LineString([g((0, -4)), g((0, 47))])
    d = gd(O, .08); S.ks(nm + 'o', d); S.uz(nm + 'o', tr=(1.8, 2.6), fill='cc', fop=.1); S.uz(nm + 'o', fill='bg'); S.uz(nm + 'o', fill='soft'); S.uz(nm + 'o', fill='musc', fop=.42)
    S.uz(nm + 'o', fill=S.radgrad(nm + 'g', .32, .2, .85, [(0, 'bg', .4), (.45, 'bg', .05), (1, 'musc', .35)]))
    t = 4.3; W = O.buffer(-t).difference(unary_union([LineString(cr_pts(q, 5)).buffer(t * .86) for q in B_] + [szcz.buffer(t)])).buffer(-.9).buffer(1.6).buffer(-.5)
    d = gd(W, .08); S.path(d, fill='bg'); S.path(d, fill='soft'); S.path(d, fill='bg', fop=.3); S.path(d, stroke='musc', sw=.9, sop=.8)
    r = lambda pts, pod, bar, o, sw=.8: [(S.path(kr([g((z * x, y)) for x, y in pts], True), fill='bg'), S.path(kr([g((z * x, y)) for x, y in pts], True), fill=pod), S.path(kr([g((z * x, y)) for x, y in pts], True), fill=bar, fop=o, stroke='cc', sw=sw, sop=.7)) for z in (1, -1)]
    S.path(kr([g(p) for p in caly([(0, 50), (18, 50), (36, 54), (40, 59), (30, 61), (14, 59), (0, 59)])], True), fill='bg', stroke='cc', sw=.8, sop=.55)       # ciało modzelowate
    r([(3, 62), (16, 62), (30, 64), (33, 70), (24, 72), (10, 72), (3, 70)], 'bg', 'ven', .6)                                                   # komory boczne
    r([(56, 73), (60, 84), (58, 100), (47, 101), (35, 93), (44, 82)], 'soft', 'musc', .30, .6)                                                      # jądro soczewkowate
    r([(2.5, 76), (12, 74), (24, 78), (28, 88), (22, 99), (10, 103), (3, 98)], 'soft4', 'mix', .42)                                            # wzgórze
    S.path(kr([g(p) for p in caly([(0, 74), (1.8, 80), (2, 100), (1.4, 116), (0, 118)])], True), fill='ven', stroke='cc', sw=.6)                # komora trzecia
    S.path(''.join(pioro(q, 1.5, .9, .3) for q in B_) + pioro([g((0, 6.5)), g((0, 24)), g((0, 48))], 1.8, .9, .7), fill='cc', fop=.85)
    S.uz(nm + 'o', stroke='cc', sw=1.7)
    if op: S.eg()
    return g


def droga(S, pts, kol, w=3.6, koniec=None, pocz=None, dash=None, n=12):
    """Włókno jako rurka z obrysem i paskiem światła; koniec: 'synapsa' | 'grot' | None"""
    c = cr_pts(pts, n); d = kr(c[::3] + ([c[-1]] if (len(c) - 1) % 3 else []))
    if dash:
        S.path(d, stroke='bg', sw=w + 2, sop=.9); S.path(d, stroke='cc', sw=w + .8, dash=dash, cap='butt'); S.path(d, stroke=kol, sw=w - .6, dash=dash, cap='butt')
    else:
        S.path(d, stroke='cc', sw=w + 1.7); S.path(d, stroke=kol, sw=w); S.path(kr(offset_poly(c, w * .2)[1:-1:4]), stroke='bg', sw=w * .25, sop=.55)
    if koniec == 'synapsa':
        (x0, y0), (x1, y1) = c[-4], c[-1]; a = math.atan2(y1 - y0, x1 - x0); e = []
        for v in (-.9, 0, .9):
            e.append((x1 + 3.6 * math.cos(a + v), y1 + 3.6 * math.sin(a + v)))
        S.path(''.join('M%s %sL%s %s' % (f1(x1), f1(y1), f1(x), f1(y)) for x, y in e), stroke='cc', sw=2.9); S.path(''.join('M%s %sL%s %s' % (f1(x1), f1(y1), f1(x), f1(y)) for x, y in e), stroke=kol, sw=1.6)
        [S.circle(x, y, 1.1, fill=kol, stroke='cc', sw=.7) for x, y in e]
    return c


def komorka(S, x, y, kol, r=4, zwoj=False):
    """ciało komórki nerwowej: w zwoju owalne, w ośrodku gwiaździste; jasne jądro z boku (nie ma wyglądać jak oko)"""
    if zwoj:                                        # komórka zwoju siedzi na krótkiej szypułce obok włókna
        S.path('M%s %sL%s %s' % (f1(x), f1(y), f1(x - 1.6), f1(y - 3)), stroke='cc', sw=3.2); S.path('M%s %sL%s %s' % (f1(x), f1(y), f1(x - 1.6), f1(y - 3)), stroke=kol, sw=1.8)
        S.circle(x - 2, y - 4.2, r * .82, fill=kol, stroke='cc', sw=1.3); S.path('M%s %sq.6 -1.6 2.2 -1.9' % (f1(x - 4.1), f1(y - 4.3)), stroke='bg', sw=1, sop=.75); return
    else:
        d = kr([(x + r * (1.5 if i % 2 == 0 else .78) * math.cos(i * math.pi / 5 + .3), y + r * (1.5 if i % 2 == 0 else .78) * math.sin(i * math.pi / 5 + .3)) for i in range(10)], True)
    S.path(d, fill=kol, stroke='cc', sw=1.3); S.path(d, fill='bg', fop=.28); S.ellipse(x - r * .15, y + r * .05, r * .34, r * .3, fill='cc', fop=.55)


def znaczek(S, x, y, t, kol, r=7.4):
    """numer neuronu w kółku o barwie neuronu"""
    S.circle(x + .7, y + .9, r + .5, fill='cc', fop=.14); S.circle(x, y, r, fill='bg'); S.circle(x, y, r, fill=kol, fop=.34, stroke='cc', sw=1.3)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:700;letter-spacing:%s;fill:currentColor;text-anchor:middle">%s</text>' % (f1(x), f1(y + 3.7), 10.5 if t != 'III' else 10, '0' if t != 'III' else '-.3px', t))


def wzor(S, nm, rysuj):
    """rysuje raz, używa wiele razy: wszystko, co doda rysuj(), trafia do definicji jako grupa nm; potem uzyj(S, nm, dx, dy)"""
    b, S.body = S.body, []; rysuj(); S.defs.append('<g id="%s">%s</g>' % (S.id(nm), ''.join(S.body))); S.body = b


def uzyj(S, nm, x, y=0, op=None):
    S.add('<use href="#%s" x="%s" y="%s"%s/>' % (S.id(nm), f1(x), f1(y), ' opacity="%s"' % op if op else ''))


def wylot(S, x, y, kol, w=3.6):
    """miejsce, w którym włókno wychodzi z plastra"""
    S.ellipse(x, y, w * .95, w * .55, fill='cc', fop=.5)
