# Przewody trzustki (ryc15): przewód trzustkowy, dodatkowy, żółciowy wspólny i dwa sposoby ujścia. python3 trzustka-przewody.py [bryla]
from _K3_wspolne import *

S = Ryc('trzustka-przewody', 590, 'Przewody trzustki od przodu: przewód trzustkowy, przewód dodatkowy, przewód żółciowy wspólny i ujścia w dwunastnicy')
u = Uk(1.25, -80, 24)
K = S.k = u.k

# ---------------------------------------------------------------- trzustka: miąższ ciemniejszy, żeby przewody świeciły bielą
pg = u.pg(Polygon(cr_pts(TRZ_P, 8, True)).buffer(0))
gk = guzkowaty(pg, .9 * K, 9.5 * K, 5)
S.ksztalt('tr', geom_g(gk, 4.6))
S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id('tr-c'), S.id('tr')))
for q, o in ((3.6, .04), (2.4, .05), (1.3, .07)):
    S.use('tr', tr=(q * K, q * 1.45 * K), fill='cc', fop=o, stroke='cc', sw=(q * .6) * K, sop=o)
S.use('tr', fill='bg')
S.use('tr', fill='soft3')
S.use('tr', fill='yel', fop=.3)
S.use('tr', fill='musc', fop=.2)
S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
Z = zraziki_gruczolu(gk.buffer(-.5), lambda x, y, r: r.uniform(11, 15.5), 9, .5, 1.6)
rnd = random.Random(3)
A_, B_ = [], []
for z in Z:
    (A_ if rnd.random() < .5 else B_).append(z)
S.path(zraz_d(A_, 7), fill='soft3', fop=.48)
S.path(zraz_d(B_, 7), fill='soft3', fop=.25)
miekko(S, 'tr', 24, 8, .55, 'yel', (SW[0] * 8, SW[1] * 8), 6)
miekko(S, 'tr', 13, 5, .45, 'musc', (SW[0] * 4, SW[1] * 4), 5)
miekko(S, 'tr', 9, 4, .6, 'bg', (-SW[0] * 5, -SW[1] * 5), 4)
S.eg()
S.use('tr', stroke='cc', sw=1.8)

# ---------------------------------------------------------------- przewód żółciowy wspólny (za głową)
# nad dwunastnicą pełny, za głową prześwituje
ZOL = [(141.5, 34), (139, 49), (136, 65), (133.5, 84), (132.5, 103), (130.5, 119), (127, 134), (120.5, 146), (112, 152.5), (102, 155.6)]
rurka(S, u.L(ZOL[:5]), 9.6, 9.4, 'grn')
S.g('style="opacity:.62"')
rurka(S, u.L(ZOL[4:]), 9.4, 7.4, 'grn', obrys=0, cien=False)
S.eg()
_, l, r_ = tube(cr_pts(u.L(ZOL[4:]), 10), 10, 8)
S.path(gladka(l, 9, False) + gladka(r_, 9, False), stroke='cc', sw=1.2, dash='3.5 3', sop=.85, cap='butt')


# ---------------------------------------------------------------- przewody trzustkowe
def przewod(pts, wfun, obw=1.7, co=6, fill='bg', zyg=None):
    c = resample(cr_pts(pts, 14) if zyg is None else zyg, 1.5)
    N = normals(c)
    n = len(c)

    def tas(dod):
        L, Rr = [], []
        for i, (p, nn) in enumerate(zip(c, N)):
            h = (wfun(i / (n - 1), p) + dod) / 2
            L.append((p[0] + nn[0] * h, p[1] + nn[1] * h))
            Rr.append((p[0] - nn[0] * h, p[1] - nn[1] * h))
        return tasma_d(L, Rr, co)
    S.path(tas(obw), fill='cc')
    S.path(tas(0), fill=fill)
    return c


# oś przewodu głównego: od ogona, drobne zygzaki, w szyjce skręt w dół i na prawo ciała
OS_G = [(342, 57), (335, 60.5), (329, 68), (320, 68.5), (312, 76), (302, 77), (295, 86), (284, 87), (276, 96), (264, 97), (256, 105), (244, 104.5), (236, 112),
        (224, 110.5), (215, 116.5), (204, 115), (194, 120), (186.5, 123.5), (180, 130), (174, 140), (165, 146.5), (153, 148.5), (143, 154), (130, 154),
        (119, 158), (111, 157.6), (104, 158.4)]
OSd = u.L(OS_G)


def szer_g(t, p):
    x = (p[0] - u.dx) / K
    w = 5 + 6.2 * min(1, t * 1.25)
    if x < 117:                      # w przejściu przez ścianę dwunastnicy bardzo się zwęża
        w = w - (w - 4.6) * min(1, (117 - x) / 8)
    return w


# dopływy pionowe: z góry i od dołu
D = []
C = cr_pts(OSd, 10)
A = arclen(C)[-1]
for t, s, l in [(.06, -1, 11), (.085, 1, 13), (.14, -1, 15), (.185, 1, 17), (.235, -1, 18), (.285, 1, 19), (.34, -1, 19), (.385, 1, 20), (.44, -1, 20),
                (.49, 1, 19), (.55, -1, 16), (.72, 1, 23), (.79, 1, 22), (.87, 1, 17)]:
    p = point_at(C, A * t)
    a = (p[0] + 2.5, p[1] + s * l * .5)
    b = (p[0] + 1, p[1] + s * l)
    D.append(smooth([p, a, b]))
    D.append(smooth([a, (a[0] + 5.5, a[1] + s * l * .14), (a[0] + 8, a[1] + s * l * .42)]))
# początek w ogonie z połączenia przewodzików
for q in ([(342, 57), (347, 52), (351, 51)], [(342, 57), (348, 58), (353, 56.5)], [(342, 57), (344, 63), (345, 68)]):
    D.append(smooth(u.L(q)))
S.add('<g clip-path="url(#%s)">' % S.id('tr-c'))
dd = ''.join(D)
S.path(dd, stroke='cc', sw=3.6)
S.path(dd, stroke='bg', sw=1.9)
S.eg()

# dopływy przewodu dodatkowego: z przedniej i górnej części głowy
DD = []
for q in (((167, 124), (170, 116), (168, 108)), ((156, 122), (153, 113), (156, 106)), ((141, 121), (138, 112), (140, 107)), ((150, 121.8), (146, 129), (139, 133)),
          ((133, 120), (131, 127), (133, 135))):
    DD.append(smooth(u.L(list(q))))
# z wyrostka haczykowatego
HACZ = [(200, 182), (190, 182.5), (178, 177), (168.5, 168), (163.5, 158), (160, 143), (157, 132), (150.5, 122)]
for q in (((188, 182.2), (182, 188), (175, 190)), ((178, 177), (180, 171), (187, 169)), ((168.5, 168), (160, 172), (156, 180)), ((163.5, 158), (156, 158), (148, 164))):
    DD.append(smooth(u.L(list(q))))
dd = ''.join(DD)
S.path(dd, stroke='cc', sw=3.2)
S.path(dd, stroke='bg', sw=1.5)
cg = przewod(OSd, szer_g, 2)
przewod(u.L(HACZ), lambda t, p: 2.6 + 1.4 * t, 1.6)

# przewód dodatkowy: ok. 1/3 grubości głównego; od połączenia z głównym do brodawki mniejszej, przed żółciowym
DOD = [(186, 123.8), (178, 122.5), (167, 124), (156, 121.8), (145, 121.6), (134, 120), (124.5, 119.4), (116, 119), (108, 118.6)]
x0, y0 = u(130.6, 119.6)
S.path('M%s %sq7 -.4 13 .4' % (f(x0 - 6.5), f(y0)), stroke='bg', sw=8.4, cap='butt')   # przerwa w żółciowym: dodatkowy biegnie przed nim
przewod(u.L(DOD), lambda t, p: 4.1, 2)
S.circle(*u(186, 124), 2.6, fill='bg')

# pierścień zwieracza przewodu trzustkowego tuż przed ścianą
a, b = u(119.6, 152.4), u(119.6, 163.2)
S.path('M%s %sL%s %s' % (f(a[0]), f(a[1]), f(b[0]), f(b[1])), stroke='cc', sw=8, cap='butt')
S.path('M%s %sL%s %s' % (f(a[0]), f(a[1] + .9), f(b[0]), f(b[1] - .9)), stroke='musc', sw=6.2, cap='butt')
x, y = u(119.6, 157.8)
S.path(''.join('M%s %sq-1.2 5 0 10' % (f(x + q), f(y - 5)) for q in (-1.6, 1.4)), stroke='bg', sw=.8, sop=.8)

# ---------------------------------------------------------------- dwunastnica z oknem
trzon = gk.intersection(Polygon(u.L([(218, 60), (400, 0), (400, 160), (218, 160)])))
S.defs.append('<clipPath id="%s"><path clip-rule="evenodd" d="M0 0L380 0L380 %s L0 %sZ%s"/></clipPath>' % (S.id('bt'), S.h, S.h, geom_g(trzon, 3.6)))
S.add('<g clip-path="url(#%s)">' % S.id('bt'))
G = rys_dwunastnica(S, u, wl=2)
okno_dwunastnicy(S, G, K, u.dx, u.dy, brod=False)
S.add('<g clip-path="url(#%s)">' % S.id('okno-c'))
F = [(101.2, 133), (103.2, 135.4), (105.4, 140.5), (106.4, 145), (106, 149), (105.2, 153), (103.6, 157.5), (101.2, 160.2), (98.6, 158.4), (97.4, 152), (97.9, 146), (99, 141), (99.9, 136.2)]
d = smooth([u(*p) for p in F], True)
S.path(d, fill='cc', fop=.22, attrs='transform="translate(-1.4 1.8)"')
S.path(d, fill='bg')
S.path(d, fill='musc', fop=.42, stroke='cc', sw=1.1)
S.path(smooth([u(101.8, 137.5), u(102.6, 142), u(100.8, 146.5), u(99.6, 150.5)]), stroke='bg', sw=2.2 * K, sop=.6)
S.path(smooth([u(97.8, 149.4), u(100.6, 146.8), u(104, 147.4), u(106, 149.6)]), stroke='cc', sw=.9, sop=.55)
S.ellipse(*u(101.2, 156.9), 2.1 * K, 1.6 * K, fill='cc', fop=.85, rot=20)
x, yy = u(105.8, 118.4)
S.ellipse(x - .8, yy + 1.2, 3.9 * K, 3.1 * K, fill='cc', fop=.2)
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='bg')
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='musc', fop=.42, stroke='cc', sw=1.1)
S.circle(x - .9 * K, yy + .3, 1.05 * K, fill='cc', fop=.85)
S.eg()
S.ksztalt('ct', smooth(u.L([(284, 128), (263, 138), (242, 143.5), (226, 143.5)])))
S.add('<g clip-path="url(#%s)">' % S.id('dw-c'))
miekko(S, 'ct', 11, 4, .45, 'cc', (1.8, 3.6), 5)
S.eg()
S.eg()
dg = [q for q in gk.exterior.coords if q[0] > u(222, 0)[0] and q[0] < u(300, 0)[0] and q[1] > u(0, 105)[1]]
dg.sort()
S.path(gladka(dg, 4, False), stroke='cc', sw=1.8)


# odcinki w ścianie dwunastnicy (niewidoczne od przodu): do obu brodawek
for q in ([(113, 157.7), (108, 157.4), (101.6, 156.9)], [(114, 151.6), (109, 153.8), (101.6, 156)]):
    d = smooth(u.L(q))
    S.path(d, stroke='bg', sw=3.4, sop=.9)
    S.path(d, stroke='cc', sw=1.1, dash='2.4 2.6', cap='butt')
S.circle(*u(101.2, 156.6), 2.3, fill='cc')
d = smooth(u.L([(110, 118.8), (105.8, 118.4)]))
S.path(d, stroke='bg', sw=3, sop=.9)
S.path(d, stroke='cc', sw=1, dash='2.4 2.6', cap='butt')

# kierunek odpływu w przewodzie głównym: daszki w świetle
for t in (.2, .42, .7):
    A = arclen(cg)[-1]
    p, q = point_at(cg, A * t), point_at(cg, A * t + 2)
    ux, uy = q[0] - p[0], q[1] - p[1]
    m = math.hypot(ux, uy)
    ux, uy = ux / m, uy / m
    S.path('M%s %sL%s %sL%s %sL%s %sZ' % (f(p[0] + ux * 4.4), f(p[1] + uy * 4.4), f(p[0] - ux * 3.4 - uy * 3.9), f(p[1] - uy * 3.4 + ux * 3.9),
                                        f(p[0] - ux * 1.2), f(p[1] - uy * 1.2), f(p[0] - ux * 3.4 + uy * 3.9), f(p[1] - uy * 3.4 - ux * 3.9)), fill='yel')


# ---------------------------------------------------------------- panel: dwa sposoby ujścia
def panel():
    S.rect(8, 396, 364, 188, 11, fill='soft', fop=.28, stroke='cc', sw=1.2, sop=.28)
    S.text(190, 416, 'Ujście na brodawce dwunastnicy większej', 14, 700, 'middle')
    S.path('M190 428V576', stroke='cc', sw=.9, sop=.3)


def sciana(n, ox, wspolne):
    """Przekrój podłużny przez ścianę dwunastnicy: światło po lewej, trzustka po prawej. ox – lewy brzeg kadru."""
    X = lambda x, y: (ox + x, y)
    P_ = lambda L: [X(*p) for p in L]
    y0, y1 = 428, 532
    # trzustka
    tk = 'M%s %sL%s %sL%s %sL%s %sZ' % (f(ox + 92), y0, f(ox + 152), y0, f(ox + 152), y1, f(ox + 92), y1)
    g = S.lingrad('fade%d' % n, ox + 92, 0, ox + 152, 0, [(0, 'soft3', 1), (.6, 'soft3', .85), (1, 'soft3', 0)], 'userSpaceOnUse')
    S.path(tk, fill=g)
    zr = zraziki_gruczolu(box(ox + 93, y0 + 1, ox + 136, y1 - 1), lambda x, y, r: r.uniform(10, 13), 4 + n, .5, 1.6)
    S.path(zraz_d(zr, 7), stroke='yel', sw=.8, sop=.35)
    # ściana dwunastnicy z brodawką
    if wspolne:
        br = [(66, y0), (68, 446), (65, 458), (55, 467), (39, 473), (33, 478.5), (33, 485), (40, 491), (55, 497), (65, 507), (68, 519), (66, y1)]
    else:
        br = [(66, y0), (68, 446), (64, 458), (52, 466), (40, 472), (35, 480), (36, 494), (43, 503), (55, 508), (65, 514), (68, 523), (66, y1)]
    sc = smooth(P_(br)) + 'L%s %sL%s %sZ' % (f(ox + 96), y1, f(ox + 96), y0)
    S.path(sc, fill='bg')
    S.path(sc, fill='musc', fop=.3)
    S.add('<g %s>' % S.clip('sc%d' % n, sc))
    S.path('M%s %sL%s %sL%s %sL%s %sZ' % (f(ox + 79), y0, f(ox + 96), y0, f(ox + 96), y1, f(ox + 79), y1), fill='musc', fop=.3)
    S.path(''.join('M%s %sl17 -4' % (f(ox + 79), f(y)) for y in range(y0 + 5, y1 + 6, 7)), stroke='musc', sw=1, sop=.7)
    S.path('M%s %sV%s' % (f(ox + 79), y0, y1), stroke='cc', sw=.8, sop=.4)
    S.eg()
    S.path(smooth(P_(br)), stroke='cc', sw=1.8)
    S.path('M%s %sV%s' % (f(ox + 96), y0, y1), stroke='cc', sw=1.3, sop=.7)


def rurki(pts, w, kolor):
    c = cr_pts(pts, 12)
    d, L, R_ = tube(c, w, w)
    S.path(gladka(L, 6, False) + gladka(R_, 6, False), stroke='cc', sw=1.3)
    S.path(tasma_d(L, R_, 6), fill=kolor)
    return c


def zwieracz(pts_c, t, w, dl=11):
    A = arclen(pts_c)[-1]
    p, q = point_at(pts_c, A * t - dl / 2), point_at(pts_c, A * t + dl / 2)
    ux, uy = q[0] - p[0], q[1] - p[1]
    m = math.hypot(ux, uy)
    ux, uy = ux / m, uy / m
    for s in (1, -1):
        cx, cy = (p[0] + q[0]) / 2 - uy * s * (w / 2 + 2.6), (p[1] + q[1]) / 2 + ux * s * (w / 2 + 2.6)
        d = 'M%s %sL%s %s' % (f(cx - ux * dl / 2), f(cy - uy * dl / 2), f(cx + ux * dl / 2), f(cy + uy * dl / 2))
        S.path(d, stroke='cc', sw=6.6)
        S.path(d, stroke='musc', sw=4.6)


def strzalka(x, y):
    S.path('M%s %sH%s' % (f(x), f(y), f(x - 13)), stroke='yel', sw=2.6)
    S.path('M%s %sl6 -4.5M%s %sl6 4.5' % (f(x - 14), f(y), f(x - 14), f(y)), stroke='yel', sw=2.6)


panel()
# A – wspólnie: uchyłek Vatera
ox = 20
sciana(1, ox, True)
zc = rurki([(ox + 150, 434), (ox + 120, 446), (ox + 92, 464), (ox + 72, 474), (ox + 55, 477)], 11, 'grn')
pc = rurki([(ox + 150, 522), (ox + 120, 514), (ox + 92, 497), (ox + 72, 488), (ox + 55, 486.5)], 7.6, 'bg')
# uchyłek: małe zagłębienie z jednym otworem
uch = smooth([(ox + x, y) for x, y in [(33, 478.8), (40, 474.6), (50, 471), (59, 470.6), (63.5, 476), (62, 482), (64, 488), (58, 492.6), (48, 491), (40, 488), (33, 484.6)]], False)
S.path(uch + 'Z', fill='bg')
S.path(uch + 'Z', fill='grn', fop=.55)
S.path(uch + 'Z', fill='cc', fop=.22)
S.path(uch, stroke='cc', sw=1.5)
S.ellipse(ox + 59.6, 476.4, 2.4, 4.6, fill='grn', stroke='cc', sw=1.2, rot=-22)
S.ellipse(ox + 59.4, 486.6, 1.9, 3.3, fill='bg', stroke='cc', sw=1.2, rot=22)
zwieracz(pc, .62, 7.6)
strzalka(ox + 30, 481.7)

# B – samodzielnie
ox = 202
sciana(2, ox, False)
zc2 = rurki([(ox + 150, 434), (ox + 120, 445), (ox + 92, 462), (ox + 70, 473), (ox + 52, 476.5), (ox + 36.5, 477.5)], 11, 'grn')
pc2 = rurki([(ox + 150, 524), (ox + 120, 516), (ox + 92, 503), (ox + 70, 495), (ox + 52, 493), (ox + 37, 492.6)], 7.6, 'bg')
S.ellipse(ox + 36, 477.4, 2.2, 5.4, fill='grn', stroke='cc', sw=1.2)
S.ellipse(ox + 37, 492.6, 1.8, 3.8, fill='cc', fop=.75)
zwieracz(pc2, .55, 7.6)
strzalka(ox + 30, 477.5)
strzalka(ox + 30, 492.6)

if 'bryla' not in sys.argv:
    # kąt górny lewy: brodawka mniejsza
    S.label(8, 20, ['brodawka', 'mniejsza'], ['2–3 cm nad', 'większą, nieco', 'do przodu'])
    S.leader([(26, 82), (26, 140), (51, 171)])
    S.label(100, 20, ['przewód żółciowy', 'wspólny'], ['za głową; dodatkowy', 'krzyżuje go od przodu'])
    S.leader([(106, 70), (95, 82)])
    S.label(372, 20, 'przewód trzustkowy', ['od ogona, zygzakiem;', 'ok. 2 → 4 mm grubości'], anchor='end')
    S.leader([(304, 55), (300, 123.5)])
    S.label(152, 80, ['przewód trzustkowy', 'dodatkowy'], ['ok. 5 cm; dwa ujścia'])
    S.leader([(170, 115), u(181, 122.6)])
    # pod rysunkiem
    S.label(8, 341, ['brodawka', 'większa'])
    S.leader([(22, 328), (22, 250), (45, 222)])
    S.label(84, 345, ['zwieracz', 'przewodu', 'trzustkowego'])
    S.leader([(92, 332), (71, 229)])
    S.label(178, 345, ['wyrostek', 'haczykowaty'], ['jego przewodziki', 'idą do dodatkowego'])
    S.leader([(184, 332), (149, 249)])
    S.label(372, 232, 'dopływy', ['wchodzą pionowo,', 'z góry i z dołu'], anchor='end')
    S.leader([(316, 227), (262, 214), (243, 171)])
    S.label(372, 294, ['w szyjce skręt'], ['ku dołowi, do tyłu', 'i na prawo'], anchor='end')
    S.leader([(276, 291), (262, 291), (142.5, 195)])
    # panel
    S.label(104, 548, 'wspólnie: uchyłek Vatera', ['oba obok siebie na jego', 'dnie – połowa przypadków'], anchor='middle')
    S.label(280, 548, 'samodzielnie', ['u dolnego końca', 'fałdu podłużnego'], anchor='middle')
    S.text(17, 441, ['światło', 'dwunastnicy'], 11.5, 500, op=.8)
S.save(OUT + '/' + S.fid + '.svg')
