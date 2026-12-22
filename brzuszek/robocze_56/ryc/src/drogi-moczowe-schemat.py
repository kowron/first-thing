from _K7_wspolne import *
CX = 190
S = Svg('drogi-moczowe-schemat', 596, 'Drogi wyprowadzające mocz od przodu: nerki, moczowody z częściami, zgięciami i cieśniami, pęcherz i cewka')
# ------------------------------------------------ tło kostne
S.defs.append('<linearGradient id="%s" x1="0" x2="380" y1="0" y2="0" gradientUnits="userSpaceOnUse">' % S.id('mg') + ''.join(
    '<stop offset="%s" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:%s"/>' % (o, a) for o, a in ((.08, .22), (.3, 1), (.7, 1), (.92, .22))) +
    '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="600"><rect width="380" height="600" style="fill:url(#%s)"/></mask>' % (S.id('ma'), S.id('mg')))
sk = .97
zy = 80 - 171 * sk
kregoslup(S, CX, zy, sk, kregi=(('Th11', 80), ('Th12', 125), ('L1', 171), ('L2', 218), ('L3', 265), ('L4', 312), ('L5', 358)), op=.62)
kresa, spojenie = miednica(S, CX, .8, maska='mask="url(#%s)"' % S.id('ma'))
kresa()
S.rect(120, 0, 140, 46, fill=S.lingrad('gora', 0, 6, 0, 46, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
NAP = '--n' not in sys.argv
sys.argv = [a for a in sys.argv if a != '--n']

# ------------------------------------------------ nerki
TL = przeksz(CX + 88, 90, -11)            # lewa
TP = przeksz(CX - 88, 110, -11, odb=True)  # prawa
OCH = (('bg', 1), ('bone', 1), ('yel', .28))


def moczowe(d, name, kontur=1.5):
    """światło dróg moczowych: ochra jak w przekroju nerki"""
    u = uzyj(S, name, d)
    for k, o in OCH:
        u(fill=k, fop=o)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'yel', 5, 1.6, .55, '-1 -1.2', n=4)
    miekka_linia(S, u.h, 'bg', 3, 1.2, .8, '1.2 1.4', n=4)
    S.eg()
    u(stroke='cc', sw=kontur)
    return u



# ------------------------------------------------ moczowody
# oś (odległość od linii pośrodkowej, y): od miedniczki do ujścia
OSL = [(67, 107.5), (61, 112.5), (53.5, 119), (47.5, 128.5), (44, 143), (42, 165), (40, 200), (39.5, 245), (42, 278), (49.5, 304), (62, 331), (71, 357), (73.5, 378), (69, 396), (58, 405.5), (47, 408), (37, 410.5), (24, 416)]
OSP = [(67, 127.5), (61, 132.5), (53.5, 139), (47.5, 148.5), (44, 163), (42, 183), (40, 210)] + OSL[7:]
Y_BIEG_L, Y_BIEG_P, Y_KRESA, Y_KOLEC = 156, 176, 304, 395


def g_(y, y0, w):
    return math.exp(-((y - y0) / w) ** 2)


def szL(x, y):
    dx = abs(x - CX)
    w = 9.6
    if dx < 50 and y > 400:          # część śródścienna i dojście
        return max(3.6, 9.6 - (50 - dx) * .5)
    w -= 5.2 * g_(y, Y_BIEG_L, 9) + 5.2 * g_(y, Y_KRESA, 9)
    w += 4.6 * g_(y, 200, 24)
    return w


def szP(x, y):
    dx = abs(x - CX)
    if dx < 50 and y > 400:
        return max(3.6, 9.6 - (50 - dx) * .5)
    return 9.6


Ll, Lr, Lo = moczowod(lustro(CX, 1, OSL), szL)
Pl, Pr, Po = moczowod(lustro(CX, -1, OSP), szP)
UL = Polygon(Ll + Lr[::-1]).buffer(0)
UP = Polygon(Pl + Pr[::-1]).buffer(0)

# ---- układ kielichowo-miedniczkowy lewy (lokalnie)
BROD = [((-6, -31), (-18, -52)), ((3.5, -37), (6, -60)), ((12, -28.5), (24.5, -45)), ((16, -11), (31, -17)), ((16, 9), (31.5, 12)), ((12.5, 27), (25, 39)), ((3, 36), (6, 58)), ((-7.5, 31), (-17, 49))]


def kiel(a, b, q):
    """kieliszek obejmujący brodawkę a (kierunek od b) z szypułą do q"""
    ux, uy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(ux, uy)
    ux, uy = ux / l, uy / l
    nx, ny = -uy, ux
    k = lambda s, w: (a[0] + ux * s + nx * w, a[1] + uy * s + ny * w)
    cup = Polygon(cr_pts([k(6.4, 5.6), k(1.5, 6.4), k(-3.5, 4), k(-7, 2.4), k(-7, -2.4), k(-3.5, -4), k(1.5, -6.4), k(6.4, -5.6)], 6, True)).buffer(0)
    s = k(-5, 0)
    return cup.union(LineString(cr_pts([s, ((s[0] + q[0]) / 2 - ux, (s[1] + q[1]) / 2 - uy), q], 8)).buffer(2.1))


def stozek(a, b, wa, wb):
    l = math.hypot(b[0] - a[0], b[1] - a[1])
    nx, ny = -(b[1] - a[1]) / l, (b[0] - a[0]) / l
    return Polygon([(a[0] + nx * wa / 2, a[1] + ny * wa / 2), (b[0] + nx * wb / 2, b[1] + ny * wb / 2), (b[0] - nx * wb / 2, b[1] - ny * wb / 2), (a[0] - nx * wa / 2, a[1] - ny * wa / 2)]).union(Point(a).buffer(wa / 2)).union(Point(b).buffer(wb / 2))


WEZ = [(2, -21), (2, -21), (2, -21), (5, -2), (5, -2), (2, 19), (2, 19), (2, 19)]
drzewo = unary_union([kiel(a, b, q) for (a, b), q in zip(BROD, WEZ)] + [
    stozek((2, -21), (-7, -3), 6, 9), stozek((5, -2), (-7, 1), 6, 10), stozek((2, 19), (-7, 5), 6, 9),
    Polygon(cr_pts([(-5, -9), (-3, 0), (-5, 10), (-13, 13.5), (-22, 17), (-28, 20.5), (-33, 14.5), (-26, 9), (-20, 1), (-14, -7)], 8, True)).buffer(0)])
drzewo = Polygon(drzewo.buffer(1.4).buffer(-2.8).buffer(1.4).exterior, [r for r in drzewo.interiors if Polygon(r).area > 30])


def tg(fn, g):
    return Polygon(fn(list(g.exterior.coords)), [fn(list(r.coords)) for r in g.interiors])


def kolor_mocz(S_, d, name, kontur=1.6, ton=.28, moc=.5):
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='bone')
    u(fill='yel', fop=ton)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'yel', 5, 1.5, moc, '-1 -1.2', n=4)
    miekka_linia(S, u.h, 'bg', 2.6, 1.1, .85, '1.3 1.4', n=4)
    S.eg()
    if kontur:
        u(stroke='cc', sw=kontur)
    return u


# ---- moczowód prawy: odcinki w dwóch odcieniach
lejP = Polygon(cr_pts(TP([(4, -10), (-8, -10), (-15, -6), (-22, 2), (-27.5, 9.5), (-32.5, 15), (-28, 20), (-22, 17), (-13, 14), (4, 12)]), 8, True)).buffer(0)
calyP = UP.union(lejP).buffer(.8).buffer(-1.6).buffer(.8)
dP = geom_d(calyP, .1)
uP = kolor_mocz(S, dP, 'mp', 0, .12, .4)
def gdzie(y0, pts, od=0):
    return next(i for i, q in enumerate(pts) if q[1] >= y0 and i > od)


gr = [gdzie(Y_BIEG_P, Po), gdzie(Y_KRESA, Po), gdzie(Y_KOLEC, Po), next(i for i, q in enumerate(Po) if q[1] > 400 and abs(q[0] - CX) < 45)]
S.add('<g %s>' % uP.clip)
for a, b, k, o in ((gr[0], gr[1], 'yel', .5), (gr[2], gr[3], 'yel', .5), (gr[3], len(Po) - 1, 'art', .5)):
    A = offset_poly(Po, 9)[a:b + 1]
    B = offset_poly(Po, -9)[a:b + 1]
    S.path(polyline(P1._dec(A + B[::-1], .15)) + 'Z', fill=k, fop=o)
miekka_linia(S, uP.h, 'bg', 2.6, 1.1, .7, '1.3 1.4', n=4)
S.eg()
uP(stroke='cc', sw=1.6)


def kreska(i, pts=Po, h=9.5):
    a, b = offset_poly(pts, h)[i], offset_poly(pts, -h)[i]
    S.path('M%sL%s' % (P(a), P(b)), stroke='bg', sw=4)
    S.path('M%sL%s' % (P(a), P(b)), stroke='cc', sw=1.8)


KRESKI = [lambda i=i: kreska(i) for i in gr[:3]]

# ---- nerka prawa: cała
d = zamk(TP(NERKA))
bryla(S, d, 'np', baza=(('soft', 1), ('musc', .42)), cien='musc', moc=.75, sk=.62, kontur=2, rzut=.2, swiatlo=.55, ciemno=.36,
      blysk=[(otw(TP([(24, -44), (29.5, -20), (29.5, 4), (25, 26)])), 4.5, .55)])
S.path(otw(TP([(-24, -27), (-16, -17), (-11, -4), (-11, 8), (-14, 18), (-20, 30)])), stroke='cc', sw=1, sop=.4)

# ---- nerka lewa: otwarta
d = zamk(TL(NERKA))
ZAT = Polygon(cr_pts([(-30, 14), (-24, -10), (-13, -16), (-9, -31), (3, -38), (13, -30), (17, -12), (17.5, 9), (14, 27), (4, 36), (-8, 32), (-20, 24)], 8, True)).buffer(0)
pol = Polygon(cr_pts(TL(NERKA), 8, True)).buffer(0)
S.path(d, fill='cc', fop=.08, attrs='transform="translate(2.4 3.6)"')
uN = uzyj(S, 'nl', d)
uN(fill='bg')
uN(fill='soft')
uN(fill='musc', fop=.42)
S.add('<g %s>' % uN.clip)
kropki(S, pol, 110, .7, 'musc', .75, 4)
miekka_linia(S, uN.h, 'cc', 5, 2, .22, '-1.2 -1.4', n=4)
S.path(geom_d(tg(TL, ZAT.buffer(2.5)), .1), fill='bg', fop=.5)
S.path(geom_d(tg(TL, ZAT), .1), fill='bg')
S.path(geom_d(tg(TL, ZAT), .1), fill='soft3')
kropki(S, tg(TL, ZAT), 46, 1.5, 'yel', .2, 9)
# piramidy
for i, (a, b) in enumerate(BROD):
    ux, uy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(ux, uy)
    ux, uy = ux / l, uy / l
    nx, ny = -uy, ux
    k = lambda s, w: (a[0] + ux * s + nx * w, a[1] + uy * s + ny * w)
    h = [8.6, 9.2, 8.6, 8.6, 8.6, 8.6, 9.2, 8.6][i]
    q = TL([k(-1.5, 1.6), k(-1.5, -1.6), k(3, -3.6), k(9, -5.4), k(l - 1, -h), k(l + 1.4, -h * .55), k(l + 2.2, 0), k(l + 1.4, h * .55), k(l - 1, h), k(9, 5.4), k(3, 3.6)])
    dp = polyline(P1._dec([q[0], q[1], q[2], q[3], q[4], q[5], q[6], q[7], q[8], q[9], q[10]])) + 'Z'
    pp = Polygon(q).buffer(-1.2).buffer(1.2)
    dp = geom_d(pp, .08)
    S.path(dp, fill='bg')
    S.path(dp, fill='soft4')
    S.path(dp, fill='mix', fop=.3)
    w = [(TL([k(5, 2.6 * j / 3)])[0], TL([k(l + .6, h * .82 * j / 3)])[0]) for j in range(-3, 4)]
    S.path(''.join('M%sL%s' % (P(m), P(n)) for m, n in w), stroke='mix', sw=.8, sop=.5)
    S.path(dp, stroke='cc', sw=1, sop=.6)
S.eg()
uN(stroke='cc', sw=2)
# światło: kielichy, miedniczka, moczowód
cL = tg(TL, drzewo).union(UL)
cL = cL.buffer(.8).buffer(-1.6).buffer(.8)
dL = geom_d(cL, .1)
S.path(dL, fill='cc', fop=.1, attrs='transform="translate(1.6 2.4)"')
kolor_mocz(S, dL, 'ml', 1.6, .3, .5)
for a, b in BROD:                       # brodawki wpuklone w kielichy
    ux, uy = b[0] - a[0], b[1] - a[1]
    l = math.hypot(ux, uy)
    ux, uy = ux / l, uy / l
    nx, ny = -uy, ux
    k = lambda s, w: (a[0] + ux * s + nx * w, a[1] + uy * s + ny * w)
    q = otw(TL([k(7.6, 4.6), k(3.5, 3.9), k(-.4, 2.4), k(-1.6, 0), k(-.4, -2.4), k(3.5, -3.9), k(7.6, -4.6)]))
    S.path(q + 'Z', fill='soft4')
    S.path(q + 'Z', fill='mix', fop=.42)
    S.path(q, stroke='cc', sw=1.1, sop=.8)

# ------------------------------------------------ pęcherz i cewka: przekrój czołowy
PEC = [(0, 350), (22, 353), (40, 364), (50, 383), (49, 403), (38, 419), (22, 428), (10, 434), (6.2, 441)]
WN = [(0, 356.5), (20, 359), (35.5, 369), (43.3, 384), (42.6, 400), (33, 413), (19.5, 421.5), (7, 428.5), (2.4, 436)]
sym = lambda L: [(CX + x, y) for x, y in L] + [(CX - x, y) for x, y in L[::-1] if x > .01]
zewn = cr_pts([(CX + x, y) for x, y in PEC], 8) + [(CX + 5.4, 455), (CX + 5.4, 489), (CX - 5.4, 489), (CX - 5.4, 455)] + cr_pts([(CX - x, y) for x, y in PEC[::-1]], 8)
wewn = cr_pts([(CX + x, y) for x, y in WN], 8) + [(CX + 1.9, 450), (CX + 1.9, 489), (CX - 1.9, 489), (CX - 1.9, 450)] + cr_pts([(CX - x, y) for x, y in WN[::-1]], 8)
d = polyline(P1._dec(zewn, .1)) + 'Z'
u = uzyj(S, 'pe', d)
cien_rzucony(S, u, 2.2, 3.4, 2.2, .18)
u(fill='bg')
u(fill='musc', fop=.72)
pz, pw = Polygon(zewn).buffer(0), Polygon(wewn).buffer(0)
S.add('<g %s>' % u.clip)
for k_, o_ in ((2.0, .3), (4.1, .22)):
    S.path(geom_d(pz.buffer(-k_), .15), stroke='cc', sw=.8, sop=o_, dash='5 2.4')
S.eg()
dw = polyline(P1._dec(wewn, .1)) + 'Z'
u2 = uzyj(S, 'pw', dw)
u2(fill='bg')
u2(fill='soft')
S.add('<g %s>' % u2.clip)
miekka_linia(S, u2.h, 'musc', 16, 5, .55, '3 4', n=6)
miekka_linia(S, u2.h, 'cc', 5, 2, .24, '1 1.4', n=4)
# fałdy błony śluzowej ponad gładkim trójkątem
rn = random.Random(5)
for y0 in (368, 376, 384, 392, 400):
    for x0 in (-30, -10, 12, 30):
        x = x0 + rn.uniform(-5, 5)
        y = y0 + rn.uniform(-2.5, 2.5)
        w = rn.uniform(5, 10)
        S.path(otw([(CX + x - w, y + 1), (CX + x - w * .3, y - 1.4), (CX + x + w * .4, y + 1), (CX + x + w, y - .6)]), stroke='musc', sw=1.1, sop=.5)
tr = [(CX - 24, 415.5), (CX, 412), (CX + 24, 415.5), (CX + 9, 425.5), (CX, 433), (CX - 9, 425.5)]
miekki(S, Polygon(tr), 'soft3', .85, 2, n=4)
S.eg()
u2(stroke='cc', sw=1.2)
u(stroke='cc', sw=2)
S.ellipse(CX, 430.5, 3.6, 1.9, fill='cc', fop=.55)
# część śródścienna: przebija ścianę skośnie
miekki(S, Point(CX + 37, 411).buffer(9), 'hi', .95, 4, n=6)
for O_, sd in ((Po, -1), (Lo, 1)):
    i0 = next(i for i, q in enumerate(O_) if q[1] > 400 and abs(q[0] - CX) < 56)
    seg = O_[i0:]
    ww = [max(3.6, 9.6 - (50 - abs(q[0] - CX)) * .5) if abs(q[0] - CX) < 50 else 9.6 for q in seg]
    N_ = normals(seg)
    A = [(q[0] + n[0] * w / 2, q[1] + n[1] * w / 2) for q, n, w in zip(seg, N_, ww)]
    B = [(q[0] - n[0] * w / 2, q[1] - n[1] * w / 2) for q, n, w in zip(seg, N_, ww)]
    dd = polyline(P1._dec(A + B[::-1], .08))
    S.path(dd + 'Z', fill='bg')
    S.path(dd + 'Z', fill='bone')
    S.path(dd + 'Z', fill='yel', fop=.6)
    S.path(polyline(P1._dec(A, .08)), stroke='cc', sw=1.4)
    S.path(polyline(P1._dec(B, .08)), stroke='cc', sw=1.4)
    S.ellipse(CX + sd * 23.6, 416.2, 3.9, 1.7, fill='cc', rot=-sd * 24)
for k_ in KRESKI:
    k_()
# ------------------------------------------------ strzałka odpływu
mk = S.marker('g', 'yel', 1.05)
S.path('M%s 478L%s 502' % (CX, CX), stroke='bg', sw=5)
S.path('M%s 478L%s 502' % (CX, CX), stroke='yel', sw=2.6, attrs='marker-end="%s"' % mk)


def luk(pts):
    S.path(otw(pts), stroke='bg', sw=5.4, sop=.9)
    S.path(otw(pts), stroke='yel', sw=2.4, attrs='marker-end="%s"' % mk)


# ------------------------------------------------ zgięcia i cieśnie na moczowodzie lewym
luk([(CX + 57, 102), (CX + 44, 111), (CX + 35, 126), (CX + 32, 140)])
luk([(CX + 27, 284), (CX + 30, 300), (CX + 38, 315), (CX + 47, 328)])
luk([(CX + 80, 344), (CX + 87, 364), (CX + 87, 384), (CX + 80, 401)])


def klin(x, y, kat=0, r=5.2, w=3.1):
    """dwa czerwone kliny po bokach zwężenia"""
    a = math.radians(kat)
    ux, uy = math.cos(a), math.sin(a)
    for s in (-1, 1):
        t0, t1 = (x + s * ux * r, y + s * uy * r), (x + s * ux * (r + 7.4), y + s * uy * (r + 7.4))
        S.path('M%sL%sL%sZ' % (P(t0), P((t1[0] - uy * 4.4, t1[1] + ux * 4.4)), P((t1[0] + uy * 4.4, t1[1] - ux * 4.4))), fill='art', stroke='bg', sw=1)


for y0, r in ((Y_BIEG_L, 4), (Y_KRESA, 4)):
    i = gdzie(y0, Lo)
    n_ = normals(Lo)[i]
    klin(Lo[i][0], Lo[i][1], math.degrees(math.atan2(n_[1], n_[0])), r)
klin(CX + 36, 410.8, 63, 4)
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_dm_napisy.py')).read())
# wygaszenie kręgosłupa u góry
zapis(S)
