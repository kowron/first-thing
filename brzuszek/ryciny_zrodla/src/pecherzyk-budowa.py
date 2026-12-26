# Pęcherzyk żółciowy od środka (T11): pęcherzyk i przewód pęcherzykowy otwarte wzdłuż + przekrój poprzeczny trzonu. python3 pecherzyk-budowa.py [rob] [bez]
from _T11_wspolne import *
from _P2_wspolne import bryla, wkleslosc
S = Ry('pecherzyk-budowa', 380, 'Pęcherzyk żółciowy i przewód pęcherzykowy otwarte wzdłuż: dno, trzon, szyjka, siatkowate fałdy błony śluzowej i zastawka wężownicowata; niżej przekrój poprzeczny trzonu')
rnd = random.Random(7)

# ================= oś i profil =================
OS = [(47, 345), (62, 322), (85, 289), (110, 252), (134, 216), (152, 188), (164, 163), (174, 143), (189, 133), (205, 131), (217, 120), (224, 103), (235, 85), (252, 74), (270, 78), (281, 95), (286, 118), (290, 143), (296, 168), (306, 192), (322, 214)]
pts = resample(cr_pts(OS, 16), 1.0)
AL = arclen(pts)
TOT = AL[-1]
s_of = lambda p: min(range(len(pts)), key=lambda i: math.dist(pts[i], p))
S_SZ, S_PR = AL[s_of((157, 178))], AL[s_of((212, 126))]      # początek szyjki, początek przewodu
N0 = normals(pts)
NN = []
for i in range(len(N0)):
    a = N0[max(0, i - 7):i + 8]
    x, y = sum(q[0] for q in a), sum(q[1] for q in a)
    l = math.hypot(x, y)
    NN.append((x / l, y / l))
print('długość', TOT, 'szyjka od', S_SZ, 'przewód od', S_PR)
NF = 8
F0 = S_PR + 14
DF = (TOT - 40 - F0) / (NF - 1)
FS = [F0 + DF * i for i in range(NF)]


def szw(s):
    """zewnętrzna szerokość"""
    L_ = S_PR - S_SZ
    P_ = [(0, 0), (S_SZ * .2, 88), (S_SZ * .34, 95), (S_SZ * .5, 90), (S_SZ * .68, 78), (S_SZ * .86, 65), (S_SZ, 57), (S_SZ + L_ * .22, 52), (S_SZ + L_ * .45, 46), (S_SZ + L_ * .7, 37), (S_PR, 31), (TOT, 31)]
    if s < P_[1][0]:
        return 88 * math.sqrt(max(0, 1 - (1 - s / P_[1][0]) ** 2))
    w = 31
    for (a, x), (b, y) in zip(P_[1:], P_[2:]):
        if s <= b:
            u_ = (s - a) / (b - a)
            w = x + (y - x) * u_
            break
    if s > S_PR + 4:
        w += 1.3 * (1 - math.cos(2 * math.pi * (s - F0) / DF)) - 1      # uwypuklenia ściany między fałdzikami
    return w


def szg(s):
    q = [szw(max(0, min(TOT, s + d))) for d in (-16, -12, -8, -4, 0, 4, 8, 12, 16)]
    return sum(q) / 9 if 60 < s < S_PR - 4 else szw(s)


def poz(s, q):
    """punkt na długości s; q = -1 (lewa/górna krawędź na rysunku) … 1 (prawa/dolna); 0 = oś"""
    s = max(0, min(TOT, s))
    i = min(len(pts) - 1, int(round(s / TOT * (len(pts) - 1))))
    w = szg(s) / 2
    asym = 0
    if S_SZ - 26 < s < S_PR - 6:                      # wypuklenie szyjki po prawej stronie ciała (lewa krawędź), wcięcie po lewej
        c = S_SZ + 26
        asym = max(0, math.cos((s - c) / 34 * math.pi / 2)) ** 2 if abs(s - c) < 34 else 0
    nx, ny = NN[i]
    # normalna wskazuje na prawo-dół
    if nx < 0 and s < S_SZ:
        nx, ny = -nx, -ny
    if s >= S_SZ and (nx * NN[i - 1][0] + ny * NN[i - 1][1]) < 0:
        nx, ny = -nx, -ny
    q2 = q * w + (-5 * asym if q < 0 else -3 * asym) * abs(q)
    return (pts[i][0] + nx * q2, pts[i][1] + ny * q2)


kier = 1 if NN[len(pts) // 4][0] > 0 else -1
NN = [(x * kier, y * kier) for x, y in NN]
LE = [poz(s, -1) for s in AL]
PR = [poz(s, 1) for s in AL]
G0 = Polygon(LE + PR[::-1]).buffer(0)
G0 = max(G0.geoms, key=lambda g: g.area) if hasattr(G0, 'geoms') else G0
G0 = gladz(G0, 2.2)

# przewód wątrobowy i żółciowy wspólny
PW_ = [(319, 14), (318.5, 60), (318, 110), (317, 160), (315.5, 205), (312, 250), (306, 300), (298, 366)]
GW = vtube(cr_pts(PW_, 12), lambda s, t: 19 + 5 * t)[0]
NAJ = lambda g: max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
MIE, SLU = 2.5, 3.8
CIE = GW.buffer(-1.2)
G1 = NAJ(gladz(G0.buffer(-MIE), 1).difference(CIE))        # przy ujściu ściana się otwiera
G2 = NAJ(gladz(G0.buffer(-MIE - SLU), 1).difference(CIE))
BEZ = GW.buffer(-.7).union(box(317, 0, 400, 380))
KG = {'0': G0.boundary, '1': G0.buffer(-MIE).buffer(-1).buffer(1).boundary, '2': G0.buffer(-MIE - SLU).buffer(-1).buffer(1).boundary}
KG = {q: gd(v.difference(BEZ), .12) for q, v in KG.items()}
G0 = NAJ(G0.difference(CIE))
G2 = max(G2.geoms, key=lambda g: g.area) if hasattr(G2, 'geoms') else G2

# ================= wątroba w tle: brzeg przedni =================
S.add('<g %s>' % maska(S, 'mb', [(2, 0), (26, 1), (350, 1), (378, 0)], True))
BR = [(-6, 329), (14, 325), (30, 319.5), (50, 312), (74, 309), (100, 313), (120, 317), (150, 315), (190, 307), (240, 295), (300, 276), (350, 254), (386, 236)]
dw = smooth(BR) + 'L386 110L-6 110Z'
S.ks('wa', dw)
gz = S.lingrad('wag', 0, 130, 0, 320, [(0, 'musc', 0), (.45, 'musc', .1), (1, 'musc', .42)], 'userSpaceOnUse')
S.path(smooth(BR), stroke='cc', sw=6, sop=.05, attrs='transform="translate(2 5)"')
S.path(smooth(BR), stroke='cc', sw=3, sop=.08, attrs='transform="translate(1.4 3)"')
S.uz('wa', fill=gz)
S.wyt('wa')
S.ksztalt('br', smooth(BR))
miekko(S, 'br', 9, 4, .5, 'bg', (-1, -6), 6)
S.eg()
S.path(smooth(BR), stroke='cc', sw=1.6, sop=.55)
S.eg()

# ================= przewody nieprzecięte =================
MD = maska(S, 'md', [(14, 1), (332, 1), (366, 0)])
S.add('<g %s>' % MD)
S.path(gd(GW), fill='bg')
S.add('<g style="opacity:.66">')
rurka(S, PW_, 19, 24, 'grn', obrys=1.6, co=30)
S.eg()
S.eg()
S.ellipse(319, 14.5, 9.6, 3.6, fill='bg', stroke='cc', sw=1.3, op=.9)
S.ellipse(319, 14.5, 6.6, 2.1, fill='grn', fop=.6)

# ================= ŚCIANA =================
S.ks('g0', gd(G0, .1))
for a, o in ((4.4, .04), (3, .05), (1.6, .08)):
    S.uz('g0', fill='cc', tr=(a, a * 1.4), fop=o)
S.uz('g0', fill='bg')
S.uz('g0', fill='musc', fop=.85)
d1 = gd(G1, .1)
S.path(d1, fill='bg')
S.path(d1, fill='soft', fop=1)
S.path(d1, fill='musc', fop=.12)
S.path(KG['1'], stroke='cc', sw=.9, sop=.55)

# ================= WNĘTRZE =================
S.ks('g2', gd(G2, .1))
S.uz('g2', fill='bg')
S.uz('g2', fill='soft3')
S.uz('g2', fill='yel', fop=.1)
S.uz('g2', fill='grn', fop=.2)
S.wyt('g2')
# siatka: komórki rozłożone na rozwiniętej ścianie, potem rzutowane na rynnę (gęściej przy brzegach)
WEW = lambda s: max(4, szg(s) - 2 * (MIE + SLU))
S_K = S_SZ + 46
def prom(s):
    t = s / S_SZ
    return 8.4 if t < .12 else 8.4 - 2.4 * (t - .12) / .14 if t < .26 else 6 if t < .72 else 6 + 4.4 * min(1, (t - .72) / .5)
RR = 40.0
PP = []
for _ in range(9000):
    s = rnd.uniform(3, S_K)
    fi = rnd.uniform(-1.5, 1.5)
    R_ = WEW(s) / 2
    r = prom(s) * rnd.uniform(.86, 1.16)
    if all(math.hypot(s - a, (fi - b) * R_) > r * .5 + c * .5 for a, b, c in PP if abs(s - a) < 11):
        PP.append((s, fi, r))
print('oczka', len(PP))
OBW = [(a, b * RR) for a, b, _ in PP] + [(x, y) for x in range(-14, int(S_K) + 20, 7) for y in (-1.75 * RR, 1.75 * RR)] + [(-9, y * RR) for y in (-1.2, -.6, 0, .6, 1.2)] + [(S_K + 9, y * RR) for y in (-1.2, -.6, 0, .6, 1.2)]
ramka = box(0, -1.56 * RR, S_K + 3, 1.56 * RR)
DO, DM, KOM = [], [], []
for c in voronoi_diagram(MultiPoint(OBW)).geoms:
    c = c.intersection(ramka)
    if c.is_empty or c.geom_type != 'Polygon':
        continue
    if c.bounds[2] > S_K + 2 or (c.bounds[2] > S_SZ + 22 and rnd.random() < (c.bounds[2] - S_SZ - 22) / 34):
        continue
    ring = resample(list(c.exterior.coords), 2.2)
    if len(ring) < 5:
        continue
    g = Polygon([poz(x, math.sin(max(-1.5, min(1.5, y / RR))) * WEW(x) / max(4, szg(x))) for x, y in ring]).buffer(0)
    if g.is_empty:
        continue
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    r = min(1.0, .28 + math.sqrt(g.area) * .075)
    g = g.buffer(-r - .6).buffer(.75)
    if g.is_empty or g.area < 2.2 or g.geom_type != 'Polygon':
        continue
    KOM.append(g)
print('komórek', len(KOM))
def wzgl(g):
    return ring_d(list(g.simplify(.32).exterior.coords)[:-1])
S.ksztalt('sk', ''.join(wzgl(g) for g in KOM))
S.use('sk', tr=(.9, 1.1), stroke='bg', sw=1.3, sop=.75)
S.use('sk', fill='yel', fop=.18)
S.use('sk', fill='grn', fop=.42)
S.use('sk', stroke='cc', sw=.7, sop=.3)
# niższe fałdziki na dnie niektórych dołków
D = ''
for g in KOM:
    if g.area > 24 and rnd.random() < .5:
        x, y = g.centroid.x + rnd.uniform(-.8, .8), g.centroid.y + rnd.uniform(-.8, .8)
        q = math.sqrt(g.area) * rnd.uniform(.26, .36)
        a = rnd.uniform(0, 6.28)
        b = a + math.pi + rnd.uniform(-.9, .9)
        D += 'M%s %sQ%s %s %s %s' % (f(x + q * math.cos(a)), f(y + q * math.sin(a)), f(x), f(y), f(x + q * math.cos(b)), f(y + q * math.sin(b)))
        if g.area > 40:
            a = (a + b) / 2 + rnd.uniform(-.5, .5)
            D += 'M%s %sL%s %s' % (f(x), f(y), f(x + q * math.cos(a)), f(y + q * math.sin(a)))
S.path(D, stroke='soft3', sw=.9, sop=.85)
# światłocień rynny: cień pod górną-lewą ścianą, światło po stronie prawej-dolnej
miekko(S, 'g2', 26, 9, .42, 'grn', (6, 7), 7)
miekko(S, 'g2', 11, 5, .22, 'cc', (3, 4), 6)
S.ksztalt('os', smooth([poz(s, .34) for s in range(24, int(S_SZ), 26)]))
miekko(S, 'os', 15, 8, .5, 'bg', n=7)
S.eg()
S.path(KG['2'], stroke='cc', sw=1, sop=.75)

# ================= fałd szyjki i zastawka wężownicowata =================
def fald(s0, strona, gl, dl=7, sk=4):
    """półksiężycowaty fałdzik: szeroka podstawa na ścianie `strona`, wolny brzeg łukiem na ułamek gl światła, skośnie (wierzchołek przesunięty o sk)"""
    e = 1 - 2 * (MIE + 1) / szg(s0)                 # w głębi pasa błony śluzowej
    e2 = 1 - 2 * (MIE + SLU) / szg(s0)
    T = lambda ds, g_: poz(s0 + ds, strona * (e2 - 2 * e2 * g_))
    br = cr_pts([poz(s0 - dl * 1.25, strona * e), T(-dl * .95, .03), T(-dl * .55 + sk * .1, gl * .5), T(-dl * .05 + sk * .6, gl * .9), T(dl * .2 + sk, gl), T(dl * .5 + sk * .9, gl * .84), T(dl * .78 + sk * .45, gl * .42), T(dl * .98, .03), poz(s0 + dl * 1.2, strona * e)], 6)
    # jaśniejszy, cienki wolny brzeg
    rab = cr_pts([T(-dl * .5 + sk * .2, gl * .34), T(-dl * .02 + sk * .5, gl * .7), T(dl * .2 + sk * .8, gl * .78), T(dl * .46 + sk * .7, gl * .62), T(dl * .66 + sk * .4, gl * .3)], 5)
    return Polygon(br).buffer(0), br, rab


FAL = [(S_SZ + 38, 1, .62, 13, 5)] + [(s, (-1 if i % 2 == 0 else 1), (.5, .58, .48, .6, .54, .58, .5, .56)[i], 7.4, 4.5) for i, s in enumerate(FS)]
S.add('<g %s>' % S.clip('g1c', d1))
FG = []
for s0, st, *q_ in FAL:
    g, gor, dol = fald(s0, st, *q_)
    FG.append((g, gor, dol, st))
S.ks('fa', ''.join(gd(g, .1) for g, *_ in FG))
for a, o in ((3.4, .09), (2.2, .13), (1.1, .16)):
    S.uz('fa', fill='cc', tr=(a * .7, a), fop=o)
S.uz('fa', fill='bg')
S.uz('fa', fill='soft')
S.uz('fa', fill='musc', fop=.2)
S.wyt('fa')
S.uz('fa', stroke='musc', sw=3, sop=.3, tr=(-.8, -1.2))
S.uz('fa', stroke='bg', sw=2, sop=.8, tr=(.8, 1))
S.eg()
S.path(''.join(ring_d(list(LineString(br[4:-4]).simplify(.12).coords), False) for g, br, rab, st in FG), stroke='cc', sw=1.15, sop=.9)
S.path(''.join(smooth(rab[::4]) for g, br, rab, st in FG), stroke='musc', sw=1, sop=.55)
S.eg()
S.path(KG['0'], stroke='cc', sw=2)

# granice części i brzeg wątroby przeświecający przez dno
S.add('<g %s>' % S.clip('gd', gd(G0.buffer(-1), .1)))
S.path(smooth(BR), stroke='bg', sw=3.2, sop=.55)
S.path(smooth(BR), stroke='cc', sw=1.4, sop=.75, dash='5 3.4', cap='butt')
a, b = poz(S_SZ, -1), poz(S_SZ, 1)
for k_, w_, o_ in (('bg', 3.2, .55), ('cc', 1.4, .75)):
    S.path('M%s L%s' % (K.R.P(a), K.R.P(b)), stroke=k_, sw=w_, sop=o_, dash=None if k_ == 'bg' else '5 3.4', cap='butt')
S.eg()

# spiralna droga między fałdzikami
gm = S.marker('gs', 'cc', .85)
DR = [poz(S_SZ - 24, .05), poz(S_SZ + 6, -.12), poz(S_SZ + 36, -.52), poz(S_PR - 8, -.1)]
for i, s in enumerate(FS[:-1]):
    DR.append(poz(s + 5, .5 if i % 2 == 0 else -.5))
DR += [poz(FS[-1] + 5, -.42), (311, 206), (314, 232), (311, 262)]
S.path(smooth(DR), stroke='bg', sw=3, sop=.75)
S.path(smooth(DR), stroke='cc', sw=1.5, sop=.9, dash='3.6 2.8', attrs='marker-end="%s"' % gm)

if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T11_pech_napisy.py'), encoding='utf-8').read())
S.zap3()
