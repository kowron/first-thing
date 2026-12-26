from _K7_wspolne import *
S = Svg('pracie-przekroj', 548, 'Przekrój poprzeczny trzonu prącia: osłonki, naczynia i nerwy grzbietowe, ciała jamiste i ciało gąbczaste z cewką')
CX, CY = 176, 158
MA = (.96, .12)            # lekko skośny rzut: czoło przekroju obrócone, trzon biegnie w głąb ku prawej-górze
T_ = lambda x, y: (CX + (x - CX) * MA[0], y + (x - CX) * MA[1])
s2 = lambda L: [(CX + x, CY + y) for x, y in L] + [(CX - x, CY + y) for x, y in L[::-1] if x > .01]
OBR = [(0, -108), (34, -106), (66, -96), (94, -74), (113, -40), (119, -2), (113, 36), (95, 70), (66, 94), (34, 106), (0, 110)]
ob = cr_pts(s2(OBR), 12, True)
O0 = Polygon(ob).buffer(0)
# drobne zmarszczki skóry na zewnętrznym obrysie
rn = random.Random(3)
q = resample(list(O0.exterior.coords), 1.5)
Nq = normals(q)
L_ = arclen(q)[-1]
faz = [(rn.uniform(13, 34), rn.uniform(0, 6.28), rn.uniform(.2, .42)) for _ in range(4)]
s_ = arclen(q)
zm = [(p[0] + n[0] * sum(a * math.sin(2 * math.pi * round(L_ / f_) * t / L_ + g) for f_, g, a in faz), p[1] + n[1] * sum(a * math.sin(2 * math.pi * round(L_ / f_) * t / L_ + g) for f_, g, a in faz))
      for p, n, t in zip(q, Nq, s_)]
SK = Polygon(zm).buffer(0)
dSK = geom_d(SK, .12)
# ---------------------------------------- trzon biegnący w głąb (bryła)
OT = Polygon([T_(*q) for q in SK.exterior.coords]).buffer(0)
V = (40, -20)
pun = list(OT.exterior.coords)
kr = lambda q: q[0] * V[1] - q[1] * V[0]
g0, g1_ = max(pun, key=kr), min(pun, key=kr)
hull = unary_union([OT, affinity.translate(OT, *V)]).convex_hull
u = uzyj(S, 'tr', geom_d(hull, .15))
OX, OY = CX, CY
wzdl = lambda nm, k, st: S.lingrad(nm, g0[0], g0[1], g0[0] + V[0], g0[1] + V[1], [(o, k, a) for o, a in st], 'userSpaceOnUse')
S.add('<g %s>' % u.clip)
uT = uzyj(S, 'ot', geom_d(OT, .15))
NN = 13
u(fill='bg')
u(fill='soft')
u(fill='musc', fop=.42)
u(fill=S.lingrad('tw', g1_[0], g1_[1], g0[0], g0[1], [(0, 'cc', .2), (.45, 'cc', .02), (.8, 'bg', .17), (1, 'bg', .3)], 'userSpaceOnUse'))
A0 = 0
for i in range(NN, 0, -1):            # wygaszanie ku tyłowi: coraz ciaśniejsze pierścienie tła
    pass
for i in range(NN):                   # od czoła ku tyłowi narasta krycie tła poza kolejnym przekrojem
    k_ = (i + 1) / NN
    S.path(geom_d(hull.difference(affinity.translate(OT, V[0] * k_, V[1] * k_).union(OT).convex_hull), .3), fill='bg', fop=round(.07 + .25 * k_, 2))
S.eg()
for d_, o in ((0, .3), (1, .16)):
    for tt in (.2, .47, .68):
        r_ = [(x + V[0] * tt, y + V[1] * tt) for x, y in pun]
        i = max(range(len(r_)), key=lambda j: (r_[j][0] - CX) * .55 - (r_[j][1] - CY) if d_ == 0 else (r_[j][0] - CX) + (r_[j][1] - CY) * .3)
        r2 = r_[-1:] + r_
        n = 26 + int(20 * tt)
        seg = [r_[(i + j) % len(r_)] for j in range(-n, n, 4)]
        S.path(smooth(seg), stroke='cc', sw=.9, sop=round(o * (1 - tt), 2))
for g_ in (g0, g1_):
    S.path('M%sL%s' % (P(g_), P((g_[0] + V[0], g_[1] + V[1]))), stroke=S.lingrad('kt%d' % int(g_[0]), g_[0], g_[1], g_[0] + V[0], g_[1] + V[1], [(0, 'cc', 1), (.35, 'cc', .8), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.9)
S.add('<g transform="matrix(%s %s 0 1 %s %s)">' % (MA[0], MA[1], f(CX - MA[0] * CX), f(-MA[1] * CX)))
# ---------------------------------------- czoło przekroju: skóra i osłonka mięśniowa
S.path(dSK, fill='cc', fop=.1, attrs='transform="translate(1.6 3)"')
S.path(dSK, fill='bg')
S.path(dSK, fill='soft')
S.path(dSK, fill='musc', fop=.4)
M0, M1 = O0.buffer(-6.6), O0.buffer(-12)
S.path(geom_d(M0, .17), fill='bg')
S.path(geom_d(M0, .17), fill='musc', fop=.95)
# wiązki mięśniówki: krótkie, zachodzące na siebie kreski
D = []
for k, dst in enumerate((-8, -9.6, -11)):
    r_ = resample(list(O0.buffer(dst).exterior.coords), 1.5)
    i = rn.randint(0, 5)
    while i < len(r_) - 8:
        n = rn.randint(4, 7)
        D.append(smooth(r_[i:i + n:2]))
        i += n + rn.randint(2, 4)
S.path(''.join(D), stroke='bg', sw=1, sop=.75)
S.path(geom_d(M0, .17), stroke='cc', sw=.8, sop=.5)
# ---------------------------------------- powięź powierzchowna: wiotka, prawie bezbarwna
S.path(geom_d(M1, .17), fill='bg')
S.path(geom_d(M1, .17), fill='soft', fop=.55)
S.path(geom_d(M1, .17), stroke='cc', sw=.8, sop=.45)
GL = Polygon(cr_pts(s2([(0, -80.5), (28, -79.5), (54, -72), (76, -55), (89, -28), (92, 0), (87, 27), (70, 51), (47, 71.5), (25, 82.5), (0, 86)]), 12, True)).buffer(0)
R1 = resample(list(M1.exterior.coords), 1)
D, D2 = [], []
Lm = arclen(R1)[-1]
from shapely.geometry import LinearRing
g1, g2 = LinearRing(M1.exterior.coords), LinearRing(GL.exterior.coords)
# oba pierścienie sparametryzowane kątem od środka
def na_kat(ring, a):
    ln = LineString([(CX, CY), (CX + 200 * math.cos(a), CY + 200 * math.sin(a))]).intersection(ring)
    p = ln if ln.geom_type == 'Point' else max(ln.geoms, key=lambda z: z.distance(Point(CX, CY)))
    return p.x, p.y


for k in range(60):
    a = rn.uniform(0, 2 * math.pi)
    da = rn.uniform(.16, .42)
    t0 = rn.uniform(.12, .88)
    amp = rn.uniform(-.13, .13)
    pts = []
    for j in range(6):
        b = a + da * j / 5
        t = min(.95, max(.05, t0 + amp * math.sin(j / 5 * math.pi) + .1 * (j / 5 - .5) * (1 if k % 2 else -1)))
        p, q_ = na_kat(g1, b), na_kat(g2, b)
        pts.append((p[0] + (q_[0] - p[0]) * t, p[1] + (q_[1] - p[1]) * t))
    (D if k % 3 else D2).append(smooth(pts))
S.path(''.join(D), stroke='musc', sw=.9, sop=.34)
S.path(''.join(D2), stroke='bg', sw=1.8, sop=.9)


def zyla(x, y, rx, ry, rot=0, w=1.7):
    S.ellipse(x, y, rx, ry, fill='ven', stroke='cc', sw=1.1, rot=rot)
    S.ellipse(x + .3, y + .3, rx - w, ry - w, fill='cc', fop=.38, rot=rot)
    S.ellipse(x - rx * .3, y - ry * .5, rx * .42, ry * .16, fill='bg', fop=.7, rot=rot)


def tetnica(x, y, r):
    S.circle(x, y, r, fill='bg', stroke='cc', sw=1.1)
    S.circle(x, y, r - .4, fill='art')
    S.circle(x, y, r * .46, fill='bg', fop=.92, stroke='cc', sw=.7, sop=.6)
    S.path('M%sA%s %s 0 0 1 %s' % (P((x - r * .7, y - r * .1)), f(r * .75), f(r * .75), P((x - r * .05, y - r * .72))), stroke='bg', sw=.9, sop=.7)


# ---------------------------------------- powięź głęboka: jedna gładka wstęga
S.path(geom_d(GL.buffer(1), .17), fill='cc', fop=.1, attrs='transform="translate(.8 1.4)"')
S.path(geom_d(GL, .17), fill='bg')
S.path(geom_d(GL, .17), fill='oth', fop=.72)
GW = GL.buffer(-5)
S.path(geom_d(GL.buffer(-1.6), .17), stroke='bg', sw=1.1, sop=.5)
S.path(geom_d(GL.buffer(-3.4), .17), stroke='cc', sw=.7, sop=.3, dash='9 3 5 2.5')
S.path(geom_d(GL, .17), stroke='cc', sw=1.3)
S.path(geom_d(GW, .17), fill='bg')
S.path(geom_d(GW, .17), fill='soft3', fop=.3)
S.path(geom_d(GW, .17), stroke='cc', sw=1, sop=.75)
# ---------------------------------------- ciała jamiste
CJ = [(-6, -36), (-2, -46), (6, -54), (20, -60.5), (38, -61), (57, -53), (73, -38), (82, -18), (83.5, 2), (77, 22), (63, 36), (44, 41.5), (28, 38), (14, 27), (4, 17), (-2, 12), (-6, 6)]
prawe = Polygon(cr_pts([(CX + x, CY + y) for x, y in CJ], 10, True)).buffer(0)
lewe = affinity.scale(prawe, -1, 1, origin=(CX, CY))
pol_p = prawe.intersection(box(CX, 0, 400, 400))
pol_l = lewe.intersection(box(-50, 0, CX, 400))
OBA = pol_p.union(pol_l).buffer(.2)
OBA = OBA.buffer(-1.5).buffer(3).buffer(-1.5)
d = geom_d(OBA, .1)
S.path(d, fill='cc', fop=.12, attrs='transform="translate(.8 1.6)"')
S.path(d, fill='bg')
S.path(d, fill='bone', fop=.55)
GR = 9.6
# włókna wzdłuż obwodu błony białawej
D, D2 = [], []
for k, dst in enumerate((1.7, 3.3, 4.9, 6.5, 8)):
    g = OBA.buffer(-dst)
    r_ = resample(list(g.exterior.coords), 1.6)
    i = rn.randint(0, 7)
    while i < len(r_) - 10:
        n = rn.randint(9, 20)
        (D if k % 2 == 0 else D2).append(smooth(r_[i:i + n:3]))
        i += n + rn.randint(1, 4)
S.path(''.join(D), stroke='yel', sw=.8, sop=.55)
S.path(''.join(D2), stroke='cc', sw=.7, sop=.24)
S.path(d, stroke='cc', sw=1.6)
W1 = prawe.buffer(-GR).intersection(box(CX + 3.6, 0, 400, 400)).buffer(-1).buffer(1)
W2 = affinity.scale(W1, -1, 1, origin=(CX, CY))
AR = (39, -10)          # tętnica głęboka


def beleczki(W, x0, y0, seed, name):
    dd = geom_d(W, .1)
    u = uzyj(S, name, dd)
    u(fill='bg')
    u(fill='soft')
    u(fill='musc', fop=.3)
    R_ = math.sqrt(W.area / math.pi)

    def r(x, y):
        brzeg = W.exterior.distance(Point(x, y))
        return 4.6 + 5.6 * min(1, brzeg / 18)
    J = jamki(W.buffer(1.2).difference(Point(x0, y0).buffer(6.4)), r, seed, scal=.42, szpara=.8, zaokr=1.15)
    return u, J


for W, sgn, sd in ((W2, -1, 11), (W1, 1, 24)):
    x0, y0 = CX + sgn * AR[0], CY + AR[1]
    u, J = beleczki(W, x0, y0, sd, 'j%d' % (sgn + 1))
    dj = oble(J, 4)
    S.add('<g %s>' % u.clip)
    S.path(dj, stroke='bg', sw=1.6, sop=.85, attrs='transform="translate(.9 1.1)"')
    S.path(dj, fill='mix', fop=.75)
    S.path(dj, fill='art', fop=.55)
    S.path(dj, stroke='cc', sw=.9, sop=.42)
    miekka_linia(S, u.h, 'cc', 7, 2.4, .2, '-1 -1.4', n=4)
    S.eg()
    u(stroke='cc', sw=1.1, sop=.85)
    print('jamek', len(J))
# przerwy w przegrodzie
for yy, h in ((-34, 4.4), (-15, 5), (2, 4)):
    S.path('M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sZ' % (f(CX - 5), f(CY + yy - h / 2 - .6), f(CX), f(CY + yy - h / 2 + .8), f(CX + 5), f(CY + yy - h / 2 - .6),
           f(CX + 5), f(CY + yy + h / 2 + .6), f(CX), f(CY + yy + h / 2 - .8), f(CX - 5), f(CY + yy + h / 2 + .6)), fill='bg')
    S.path('M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sZ' % (f(CX - 5), f(CY + yy - h / 2 - .6), f(CX), f(CY + yy - h / 2 + .8), f(CX + 5), f(CY + yy - h / 2 - .6),
           f(CX + 5), f(CY + yy + h / 2 + .6), f(CX), f(CY + yy + h / 2 - .8), f(CX - 5), f(CY + yy + h / 2 + .6)), fill='mix', fop=.55)
    S.path('M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sZ' % (f(CX - 5), f(CY + yy - h / 2 - .6), f(CX), f(CY + yy - h / 2 + .8), f(CX + 5), f(CY + yy - h / 2 - .6),
           f(CX + 5), f(CY + yy + h / 2 + .6), f(CX), f(CY + yy + h / 2 - .8), f(CX - 5), f(CY + yy + h / 2 + .6)), fill='art', fop=.6)
    S.path('M%s %sq5 1.6 10 0M%s %sq5 -1.6 10 0' % (f(CX - 5), f(CY + yy - h / 2 - .6), f(CX - 5), f(CY + yy + h / 2 + .6)), stroke='cc', sw=.9, sop=.7)
# tętnice głębokie z krętymi gałązkami
for sgn in (-1, 1):
    x0, y0 = CX + sgn * AR[0], CY + AR[1]
    S.circle(x0, y0, 6.6, fill='bg')
    S.circle(x0, y0, 6.6, fill='soft')
    S.circle(x0, y0, 6.6, fill='musc', fop=.3)
    for a, l in ((-72, 27), (-8, 25), (62, 26), (160, 24)) if sgn > 0 else ((-128, 27), (-50, 24), (30, 22), (104, 28), (176, 27)):
        a = math.radians(a)
        pts = []
        for j in range(9):
            t = 4 + (l - 4) * j / 8
            w = 2.2 * math.sin(j * 1.75) * (1 - j / 14)
            pts.append((x0 + math.cos(a) * t - math.sin(a) * w, y0 + math.sin(a) * t + math.cos(a) * w))
        S.path(smooth(pts), stroke='soft', sw=3.6, sop=.9)
        S.path(smooth(pts), stroke='cc', sw=2.5, sop=.8)
        S.path(smooth(pts), stroke='art', sw=1.5)
    S.circle(x0, y0, 4.6, fill='art', stroke='cc', sw=1)
    S.circle(x0, y0, 1.9, fill='cc', fop=.55)
# ---------------------------------------- ciało gąbczaste i cewka
GY = CY + 50.5
CG = Polygon(cr_pts([(CX + 28.5 * math.cos(a) * 1.02, GY + 27.4 * math.sin(a)) for a in [i * math.pi / 8 for i in range(16)]], 8, True)).buffer(0)
d = geom_d(CG, .1)
S.path(d, fill='cc', fop=.12, attrs='transform="translate(.8 1.6)"')
S.path(d, fill='bg')
S.path(d, fill='bone', fop=.55)
S.path(d, stroke='cc', sw=1.1, sop=.85)
WG = CG.buffer(-2.7)
u = uzyj(S, 'gb', geom_d(WG, .1))
u(fill='bg')
u(fill='soft')
u(fill='musc', fop=.3)
CEW = Polygon(cr_pts([(CX + 15.5 * math.cos(a), GY - 4.5 + 8 * math.sin(a)) for a in [i * math.pi / 6 for i in range(12)]], 8, True)).buffer(0)
J = jamki(WG.buffer(.8).difference(CEW), lambda x, y: 5.6, 7, scal=.22, szpara=.75, zaokr=1.0, min_pole=3)
dj = oble(J, 3.4)
S.add('<g %s>' % u.clip)
S.path(dj, stroke='bg', sw=1.3, sop=.8, attrs='transform="translate(.7 .9)"')
S.path(dj, fill='mix', fop=.55)
S.path(dj, fill='art', fop=.55)
S.path(dj, stroke='cc', sw=.8, sop=.35)
S.eg()
u(stroke='cc', sw=.8, sop=.6)
S.path(geom_d(CEW, .17), fill='bg')
S.path(geom_d(CEW, .17), fill='soft4', fop=.9, stroke='cc', sw=.8, sop=.5)
sz = [(-10.8, .2), (-7.6, -1.6), (-5.4, -1.1), (-3.2, -2.2), (-.6, -1.5), (2, -2.4), (4.6, -1.3), (7.2, -1.7), (10.8, .2), (7.4, 1.7), (5, 1.2), (2.6, 2.3), (.2, 1.6), (-2.4, 2.4), (-4.8, 1.4), (-7.4, 1.8)]
S.path(smooth([(CX + x, GY - 4.5 + y) for x, y in sz], True), fill='mix', fop=.55, stroke='cc', sw=1, sop=.8)
S.path(''.join('M%sL%s' % (P((CX + x, GY - 4.5 + y * 1.5)), P((CX + x * 1.12, GY - 4.5 + y * 2.6))) for x, y in sz[1:8] + sz[9:]), stroke='mix', sw=.8, sop=.55)
# tętnice cewki moczowej: po bokach cewki i nieco poniżej niej (t. V, s. 412)
for sgn in (-1, 1):
    x, y = CX + sgn * 19.5, GY + 3
    S.circle(x, y, 5.8, fill='bg')
    S.circle(x, y, 5.8, fill='soft')
    S.circle(x, y, 5.8, fill='musc', fop=.3)
    tetnica(x, y, 4.2)
# ---------------------------------------- pęczek grzbietowy
zyla(CX, CY - 61.5, 10.5, 6.4)
for sgn in (-1, 1):
    tetnica(CX + sgn * 18.2, CY - 67, 4.9)
    x, y = CX + sgn * 31, CY - 67.4
    S.ellipse(x, y, 6.2, 4.6, fill='bg', rot=sgn * 8)
    S.ellipse(x, y, 6.2, 4.6, fill='hi', fop=.55, stroke='cc', sw=1, rot=sgn * 8)
    for a, b in ((-2.9, -.5), (.1, -1.7), (.2, 1.5), (3, .2)):
        S.circle(x + a * 1, y + b, 1.25, fill='yel', fop=.75)
for sgn in (-1, 1):
    zyla(CX + sgn * 16, CY - 88.6, 7.8, 3.7, sgn * 4, 1.3)
# światło na czole przekroju
S.path(dSK, fill=S.lingrad('sw', CX - 70, CY - 95, CX + 75, CY + 100, [(0, 'bg', .26), (.42, 'bg', 0), (.62, 'cc', 0), (1, 'cc', .17)], 'userSpaceOnUse'))
S.path(dSK, stroke='cc', sw=1.9)
# szew prącia
yb = CY + 110
S.path('M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %sZ' % (f(CX - 9), f(yb - 1), f(CX - 4), f(yb + .4), f(CX - 3.4), f(yb + 3.6), f(CX), f(yb + 3.6), f(CX + 3.4), f(yb + 3.6), f(CX + 4), f(yb + .4), f(CX + 9), f(yb - 1)), fill='bg')
S.path('M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %sL%s %sL%s %sZ' % (f(CX - 9), f(yb - 1), f(CX - 4), f(yb + .4), f(CX - 3.4), f(yb + 3.6), f(CX), f(yb + 3.6), f(CX + 3.4), f(yb + 3.6), f(CX + 4), f(yb + .4), f(CX + 9), f(yb - 1),
       f(CX + 4), f(yb - 6), f(CX - 4), f(yb - 6)), fill='musc', fop=.85)
S.path('M%s %sC%s %s %s %s %s %sC%s %s %s %s %s %s' % (f(CX - 9), f(yb - 1), f(CX - 4), f(yb + .4), f(CX - 3.4), f(yb + 3.8), f(CX), f(yb + 3.8), f(CX + 3.4), f(yb + 3.8), f(CX + 4), f(yb + .4), f(CX + 9), f(yb - 1)), stroke='cc', sw=1.9)
S.eg()
if '--n' not in sys.argv:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_pp_napisy.py')).read())
sys.argv = [a for a in sys.argv if a != '--n']
zapis(S)
