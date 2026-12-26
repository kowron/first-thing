import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T06_wspolne import *

H = 612
S = Rys('nasieniowod-banka', H, 'Dno pęcherza od tyłu: bańki nasieniowodów, pęcherzyki nasienne i przewody wytryskowe, obok wzgórek nasienny w cewce moczowej')
K = 28
U = P3.Uklad(190, 244, K)
rnd = random.Random(7)
Z = lambda pts: [(-x, y) for x, y in pts]         # odbicie w linii pośrodkowej


def ug(x0, y0, x1, y1, st, nm):
    a, b = U(x0, y0), U(x1, y1)
    return S.lingrad(nm, a[0], a[1], b[0], b[1], st, 'userSpaceOnUse')


def L(q):
    return U([q])[0]


# ================================================================ pęcherz od tyłu (góra poza kadrem)
PEC = [(0, -9.6), (2.0, -9.3), (3.5, -8.2), (4.2, -6.6), (4.38, -4.6), (4.12, -2.85), (3.36, -1.5), (2.3, -.55), (1.2, .1), (0, .35)]
pec = PEC + Z(PEC[1:-1])[::-1]
gp = W(U(pec)).intersection(box(0, U(0, -7.3)[1], 380, 400))
bryla(S, 'pec', smooth(U(pec), True), baza='soft', ton='musc', t0=.14, t1=.6, glebia=22, kontur=0, rzut=(2.5, 4), blask=.35, ciemny=.04)
S.wyt('pec')
kier = lambda x, y: math.atan2(1, -(x - 190) / 190 * (1.25 if y > 120 else .5)) if abs(x - 190) > 2 else math.pi / 2
peczki4(S, gp.buffer(-4), kier, n=135, L=24, w=1.5, op=.3, seed=6, odst=11, kolor='musc', rozrzut=.1)
S.eg()
S.uz('pec', stroke='cc', sw=2)

# trójkąt odbytniczo-pęcherzowy
TR = polyline(U([(-1.5, -2.95), (-.7, -2.86), (.4, -2.86), (1.5, -2.95), (.85, -1.4), (.3, .06), (-.3, .06), (-.85, -1.4)])) + 'Z'
S.path(TR, fill='bg', fop=.75)
S.path(TR, fill='hi', fop=.6)

# ================================================================ gruczoł krokowy od tyłu
CEW = os_gesta(U([(0, 2.7), (0, 3.3), (0, 3.86)]))
przewod(S, CEW, 13, 'soft', obrys=1.6, blask=.6, konce=False)
S.ellipse(*L((0, 3.86)), 7.3, 2.6, fill='soft', stroke='cc', sw=1.6)
S.ellipse(*L((0, 3.86)), 3.8, 1, fill='cc', fop=.7)
GK = [(0, .1), (.5, -.22), (1.15, -.36), (1.72, -.05), (2.02, .62), (1.88, 1.4), (1.4, 2.2), (.85, 2.8), (.4, 3.12), (0, 3.2)]
gk = GK + Z(GK[1:-1])[::-1]
ggk = W(U(gk))
bryla(S, 'gk', gs(ggk, 9), baza='soft4', ton='mix', t0=.05, t1=.46, glebia=14, kontur=0, rzut=(2, 3), blask=.45, ciemny=.04)
zraziki(S, ggk.buffer(-3), 46, 5, 'mix', .27, seed=5, sw=1)
S.wyt('gk')
S.path(d_o(U([(0, .3), (.02, 1.3), (0, 2.2), (0, 3.1)])), stroke='mix', sw=9, sop=.14)
S.eg()
S.uz('gk', stroke='cc', sw=2)
# poprzeczna rynienka w tylnej części podstawy
S.path(d_z(U([(-.82, -.2), (-.4, -.02), (0, .07), (.4, -.02), (.82, -.2), (.64, .2), (.3, .37), (0, .41), (-.3, .37), (-.64, .2)])), fill='mix', fop=.55)
S.path(d_o(U([(-.7, .15), (-.35, .35), (0, .41), (.35, .35), (.7, .15)])), stroke='bg', sw=1.6, sop=.7)

# ================================================================ osie
NAS = [(5.1, -5.7), (4.85, -5.1), (4.35, -4.74), (3.6, -4.6), (2.92, -4.38), (2.35, -3.98)]          # odcinek przed bańką
BAN = [(2.35, -3.98), (1.85, -3.3), (1.38, -2.4), (.92, -1.45), (.57, -.66), (.37, -.12)]
WYT = [(.37, -.12), (.28, .2), (.23, .6), (.21, 1.05), (.18, 1.5)]
MOC = [(4.1, -9.2), (4.2, -7.6), (4.42, -6.2), (4.5, -5.1), (4.42, -4.2), (4.18, -3.5), (3.9, -3.0)]
W_N = 8.4
WYDR = dict(k=1)


def sz_ban(t):
    return W_N + 12.5 * math.sin(math.pi * min(1, t ** .85)) ** 1.0 + 1.1 * math.sin(t * 34) * min(1, t * 8) * min(1, (1 - t) * 6) - 3.4 * max(0, t - .72) / .28


# ---------------- strona lewa (całe narządy w torebce)
nl, bl, wl = (os_gesta(U(Z(q))) for q in (NAS, BAN, WYT))
PE = [(2.95, -3.98), (3.5, -3.72), (3.62, -3.1), (3.3, -2.35), (2.65, -1.58), (1.9, -.95), (1.2, -.48), (.62, -.14), (.52, -.32), (.95, -.85), (1.3, -1.6), (1.7, -2.45), (2.1, -3.2), (2.45, -3.75)]
gpe = W(U(Z(PE)))
c = resample(list(gpe.exterior.coords), 1.2)
Lc, Nc = arclen(c), normals(c)
kon = L((-.55, -.2))
fz, x_ = [], 0
while x_ < Lc[-1] - 5:
    d_ = rnd.uniform(9, 15)
    fz.append((x_, min(x_ + d_, Lc[-1]), rnd.uniform(1.4, 2.9)))
    x_ += d_
zn = 1 if gpe.contains(Point(c[20][0] - Nc[20][0] * 2, c[20][1] - Nc[20][1] * 2)) else -1
brz = []
for p, s_, n in zip(c, Lc, Nc):
    q = 0
    for a, b, h in fz:
        if a <= s_ < b:
            q = h * math.sin(math.pi * (s_ - a) / (b - a)) ** .6 - 1.0
    q *= min(1, math.hypot(p[0] - kon[0], p[1] - kon[1]) / 30)
    brz.append((p[0] + zn * n[0] * q, p[1] + zn * n[1] * q))
gpe = Polygon(brz).buffer(0)
gpe = max(gpe.geoms, key=lambda q: q.area) if hasattr(gpe, 'geoms') else gpe


def guzy(g, r, seed, ton, op, bl_=.6):
    """miękkie wypuklenia powierzchni: sierp cienia i błysk"""
    rd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    P_ = []
    for _ in range(6000):
        x, y, q = rd.uniform(x0, x1), rd.uniform(y0, y1), r * rd.uniform(.75, 1.3)
        if g.contains(Point(x, y).buffer(q * .7)) and all(math.hypot(x - a, y - b) > (q + e) * .92 for a, b, e in P_):
            P_.append((x, y, q))
    C_ = B_ = ''
    for x, y, q in P_:
        a0, a1 = math.radians(-30 + rd.uniform(-15, 15)), math.radians(105 + rd.uniform(-15, 15))
        C_ += 'M%s %sA%s %s 0 0 1 %s %s' % (f(x + q * math.cos(a0)), f(y + q * math.sin(a0)), f(q), f(q), f(x + q * math.cos(a1)), f(y + q * math.sin(a1)))
        a0, a1 = math.radians(175), math.radians(250)
        z = q * .62
        B_ += 'M%s %sA%s %s 0 0 1 %s %s' % (f(x + z * math.cos(a0)), f(y + z * math.sin(a0)), f(z), f(z), f(x + z * math.cos(a1)), f(y + z * math.sin(a1)))
    S.path(C_, stroke=ton, sw=round(r * .6, 1), sop=round(op * .4, 2))
    S.path(C_, stroke=ton, sw=1.2, sop=op)
    S.path(B_, stroke='bg', sw=round(r * .36, 1), sop=bl_)


bryla(S, 'pel', gs(gpe, 5), baza='soft3', ton='yel', t0=.1, t1=.6, glebia=11, kontur=0, rzut=(2, 3), blask=.45)
guzy(gpe.buffer(-1), 6.8, 4, 'yel', .5)
S.uz('pel', stroke='cc', sw=1.8)

przewod(S, wl[:12], 5, 'grn', tlo=.25, konce=False)
CL = nl + bl[1:]
q4 = arclen(nl)[-1] / arclen(CL)[-1]
przewod(S, CL, lambda t: W_N if t < q4 else sz_ban((t - q4) / (1 - q4)), 'grn', tlo=.25, co=3, blask=.4, konce=False)
_, a_, b_ = krzywe_rury(bl[14:], lambda t: sz_ban(.15 + .85 * t) - 3)
guzy(Polygon(a_ + b_[::-1]).buffer(0), 4.7, 11, 'grn', .75, .45)

# ---------------- strona prawa (wypreparowana i rozcięta podłużnie)
nr_, br, wr = (os_gesta(U(q)) for q in (NAS, BAN, WYT))
# pęcherzyk: jedna zygzakowata cewa z uchyłkami, u góry ślepa i zagięta
A0, A1 = L((.60, -.24)), L((3.02, -3.42))
dA = math.hypot(A1[0] - A0[0], A1[1] - A0[1])
ux, uy = (A1[0] - A0[0]) / dA, (A1[1] - A0[1]) / dA
nx, ny = -uy, ux                                        # ku bokowi i dołowi
POL = dA / 6.5                                              # odstęp przejść zygzaka
ZY = []
for i in range(0, 400):
    a = dA * i / 399
    am = 22.5 * min(1, max(0, (a - 11) / 44)) ** .75
    ph = math.pi * a / POL
    q = am * math.copysign(abs(math.sin(ph)) ** .8, math.sin(ph))
    sr = 1.2 + 1.6 * math.sin(math.pi * a / dA)
    ZY.append((A0[0] + ux * a + nx * (q + sr), A0[1] + uy * a + ny * (q + sr)))
zy = resample(ZY, 1.1)
ko = zy[-1]
zy = resample(cr_pts(zy[::4] + [(ko[0] - nx * 3 + ux * 9, ko[1] - ny * 3 + uy * 9), (ko[0] - nx * 10 + ux * 13.5, ko[1] - ny * 10 + uy * 13.5), (ko[0] - nx * 17 + ux * 13, ko[1] - ny * 17 + uy * 13)], 5), 1.1)
Lz, Nz = arclen(zy), normals(zy)


def sz_zyg(t):
    return 4.4 + 5.0 * min(1, max(0, t - .03) / .08)


gzy = vtube(zy, lambda s_, t: sz_zyg(t), 1.1)[0].union(Point(zy[-1]).buffer(sz_zyg(1) / 2 + .6))
uch, i_ = [], 0
while Lz[-1] * .1 + i_ * 11 < Lz[-1] - 4:
    s_ = Lz[-1] * .1 + i_ * 11
    k = min(range(len(Lz)), key=lambda q: abs(Lz[q] - s_))
    b = 1 if i_ % 2 else -1
    q = sz_zyg(s_ / Lz[-1]) / 2
    r_ = rnd.uniform(2.8, 3.7)
    cand = Point(zy[k][0] + b * Nz[k][0] * (q + .7), zy[k][1] + b * Nz[k][1] * (q + .7)).buffer(r_)
    uch.append(cand)
    i_ += 1
gzy = unary_union([gzy] + uch)
otw = unary_union([Polygon(q) for q in gzy.interiors if Polygon(q).area < 8]) if gzy.interiors else None
gzy = gzy.union(otw) if otw is not None and not otw.is_empty else gzy
dz = gs(gzy, 3.8)
if gzy.interiors:
    dz = gs(Polygon(gzy.exterior), 3.2) + ''.join(gs(Polygon(q), 3.2) for q in gzy.interiors if Polygon(q).area > 8)
S.path(dz, fill='cc', fop=.13, attrs='transform="translate(2 3)"')
S.path(dz, fill='bg', stroke='cc', sw=2.8, extra='paint-order:stroke;fill-rule:evenodd')
S.path(dz, fill='soft3', extra='fill-rule:evenodd')
S.path(dz, fill='yel', fop=.5, extra='fill-rule:evenodd')
swz = gzy.buffer(-1.9)
swz = [q for q in (swz.geoms if hasattr(swz, 'geoms') else [swz]) if q.area > 6]
dsw = ''.join(gs(Polygon(q.exterior), 3.8) + ''.join(gs(Polygon(z), 3) for z in q.interiors) for q in swz)
S.path(dsw, fill='bg', extra='fill-rule:evenodd')
S.path(dsw, fill='musc', fop=.3, stroke='cc', sw=.8, sop=.55, extra='fill-rule:evenodd')

# nasieniowód i bańka w przekroju podłużnym
przewod(S, wr[:12], 5, 'grn', tlo=.25, konce=False)
CR = nr_ + br[1:]
wR = lambda t: W_N if t < q4 else sz_ban((t - q4) / (1 - q4)) + 2.2 * math.sin(math.pi * (t - q4) / (1 - q4))
przewod(S, CR, wR, 'grn', tlo=.25, co=3, blask=0, cien=0, konce=False)
i0 = next(i for i, q in enumerate(CR) if q[0] < L((4.0, 0))[0])
C2 = CR[i0:]
u0 = arclen(CR[:i0 + 1])[-1] / arclen(CR)[-1]
kan = vtube(C2, lambda s_, t: 1.7 + 4.6 * max(0, math.sin(math.pi * min(1, max(0, (u0 + (1 - u0) * t - q4) / (1 - q4)))) ** .7 if u0 + (1 - u0) * t > q4 else 0), 1.1)[0]
La, Na = arclen(br), normals(br)
KOM = []
for bok, prz in ((1, 0), (-1, 4.2)):
    s_ = La[-1] * .13 + prz
    while s_ < La[-1] * .9:
        k = min(range(len(La)), key=lambda q: abs(La[q] - s_))
        t = q4 + (1 - q4) * s_ / La[-1]
        w = wR(t) / 2 - 1.9                              # do tej odległości od osi sięga komora
        r_ = min(3.25, w * .52)
        o_ = w - r_
        if w > 2.6:
            p, n = br[k], Na[k]
            q1 = Point(p[0] + bok * n[0] * o_, p[1] + bok * n[1] * o_).buffer(r_)
            KOM.append(unary_union([q1, Point(p[0] + bok * n[0] * o_ * .35, p[1] + bok * n[1] * o_ * .35).buffer(r_ * .55)]).convex_hull)
        s_ += 8.6
gsw = unary_union([kan] + KOM).buffer(-.35).buffer(.35)
gsw = max(gsw.geoms, key=lambda q: q.area) if hasattr(gsw, 'geoms') else gsw
d = gs(gsw, 2.6)
S.path(d, fill='bg', stroke='cc', sw=1.8, sop=.75, extra='paint-order:stroke')
S.path(d, fill='musc', fop=.3)

# ================================================================ moczowody – najbliżej patrzącego
for z in (1, -1):
    m = os_gesta(U([(x * z, y) for x, y in MOC]))
    przewod(S, m, 9.4, 'soft3', blask=.8, cien=.16, konce=False)
    e = m[-1]
    # wargowaty fałd ściany pęcherza, pod który moczowód wchodzi
    fa = [(e[0] + z * 6, e[1] + 2.2), (e[0] + z * 2, e[1] - 1.6), (e[0] - z * 2.4, e[1] - 3.6), (e[0] - z * 6.4, e[1] - 4.2), (e[0] - z * 6, e[1] + 1.5), (e[0] - z * 1, e[1] + 5), (e[0] + z * 4, e[1] + 5)]
    S.path(d_z(fa), fill='bg')
    S.path(d_z(fa), fill='soft')
    S.path(d_z(fa), fill='musc', fop=.42 if z > 0 else .3)
    S.path(d_o(fa[:4]), stroke='cc', sw=1.5)

# ================================================================ otrzewna: zasłona po lewej i w środku, po prawej tylko jej linia
OB = [(-5.2, -4.75), (-4.7, -4.1), (-4.05, -3.38), (-3.2, -3.05), (-2.1, -2.98), (-.9, -2.86), (.2, -2.86), (.95, -3.1), (1.2, -3.75), (1.12, -4.6), (1.25, -5.5), (1.12, -6.6), (1.2, -8), (1.2, -9.4)]
ob = U(OB)
dob = smooth(ob, False) + 'L%s %sZ' % (f(L((-5.2, 0))[0]), f(L((0, -9.4))[1]))
S.path(dob, fill=ug(-5.2, 0, -3.9, 0, [(0, 'bg', 0), (1, 'bg', .6)], 'oa'))
S.path(dob, fill=ug(-5.2, 0, -3.7, 0, [(0, 'teal', 0), (1, 'teal', .24)], 'ob'))
# ciche załamki zasłony
S.path(d_o(U([(-2.9, -6.4), (-2.75, -4.9), (-2.95, -3.4)])) + d_o(U([(.55, -6.2), (.45, -4.6), (.55, -3.3)])), stroke='bg', sw=3, sop=.4)
S.path(d_o(ob), stroke='cc', sw=3, sop=.12, attrs='transform="translate(1 2.4)"')
S.path(d_o(ob), stroke='bg', sw=5, sop=.8)
S.path(d_o(ob), stroke='teal', sw=2.8)
S.path(d_o(U([(1.15, -3.3), (1.9, -3.0), (3.2, -3.05), (4.05, -3.38), (4.7, -4.1)])), stroke='teal', sw=1.7, dash='5 4')

# przewody wytryskowe w gruczole (prześwitują)
for w_ in (wl, wr):
    d = smooth(w_[5::4] + [w_[-1]], False)
    S.path(d, stroke='bg', sw=5.4, sop=.55, cap='butt')
    S.path(d, stroke='grn', sw=4.6, sop=.55, cap='butt')
    for dv in (-2.9, 2.9):
        S.path(smooth(offset_poly(w_, dv)[7::4], False), stroke='cc', sw=1.2, dash='4 2.6', sop=.75)

P3.wygas(S, 'wg', 0, -2, 380, 78, 0, 46, 0, 74, a0=1, a1=0)

# ================================================================ PANEL: tylna ściana części sterczowej cewki (rozcięta od przodu)
PY = 368
V = P3.Uklad(190, 502, 64)               # 0,0 = wzgórek; 64 jednostki na cm


def dwie(pts):
    return pts + Z(pts)[::-1]


BRZ = [(.36, -2.6), (.4, -1.8), (.5, -1.1), (.66, -.5), (.72, 0), (.64, .55), (.47, 1.1), (.38, 1.6), (.36, 2.3)]     # brzeg błony śluzowej (cięcie)
RYN_ = [(-.62 + .235 * i, .47 + .045 * math.cos(i * 1.3)) for i in range(6)]                                       # ujścia przewodzików: (y, x)
S.g(S.clip('ram', 'M9 %sL371 %sL371 %sL9 %sZ' % (PY + 1, PY + 1, H - 7, H - 7)))
# rozchylone połowy gruczołu: powierzchnia przecięcia, wygaszona ku bokom
for z, nm in ((-1, 'gl'), (1, 'gp')):
    q = V([(x * z, y) for x, y in BRZ + [(1.75, 2.3), (1.85, 0), (1.75, -2.6)]])
    d = smooth(q[:9], False) + 'L%s %sL%s %sL%s %sZ' % tuple(f(v) for p in q[9:] for v in p)
    S.path(d, fill=S.lingrad(nm + '1', V(.4 * z, 0)[0], 0, V(1.62 * z, 0)[0], 0, [(0, 'soft4', 1), (.55, 'soft4', 1), (1, 'soft4', 0)], 'userSpaceOnUse'))
    S.path(d, fill=S.lingrad(nm + '2', V(.4 * z, 0)[0], 0, V(1.62 * z, 0)[0], 0, [(0, 'mix', .32 if z > 0 else .24), (.5, 'mix', .16), (1, 'mix', 0)], 'userSpaceOnUse'))
    g = Polygon(cr_pts(q[:9], 6) + V([(1.32 * z, 2.3), (1.32 * z, -2.6)])).buffer(-3)
    zraziki(S, g.intersection(box(0, 395, 380, H - 12)), 30, 5.4, 'mix', .4, seed=8 + z, sw=1)
    D = ''
    for i, (y, x0) in enumerate(RYN_):
        D += d_o(V([(x0 * z, y), ((x0 + .34) * z, y - .06 + .02 * i), ((x0 + .7) * z, y - .24 + .07 * i)]))
        D += d_o(V([((x0 + .42) * z, y - .08 + .025 * i), ((x0 + .6) * z, y + .02 + .03 * i)]))
    S.path(D, stroke='bg', sw=3.6, sop=.8)
    S.path(D, stroke='mix', sw=1.8, sop=.8)
# błona śluzowa ściany tylnej
dsl = polyline(cr_pts(V(BRZ), 6) + cr_pts(V(Z(BRZ)), 6)[::-1]) + 'Z'
S.path(dsl, fill='bg')
S.path(dsl, fill='musc', fop=.28)
S.path(dsl, fill=S.lingrad('slu', V(-.72, 0)[0], 0, V(.72, 0)[0], 0, [(0, 'musc', .4), (.25, 'musc', .05), (.5, 'bg', .3), (.75, 'musc', .05), (1, 'musc', .4)], 'userSpaceOnUse'))
for z in (-1, 1):
    A = cr_pts(V([(x * z, y) for x, y in [(.1, -2.2), (.13, -1.2), (.36, 0), (.13, 1.2), (.1, 2.2)]]))
    B = cr_pts(V([(x * z, y) for x, y in [(.33, -2.2), (.46, -1.2), (.68, 0), (.44, 1.2), (.33, 2.2)]]))
    wlokna(S, A, B, 5, .1, .8, kolor='musc', sw=1.1, op=.42, seed=4 + z)
    e = V([(x * z, y) for x, y in BRZ])
    S.path(d_o(e), stroke='bg', sw=5)
    S.path(d_o(e), stroke='musc', sw=3)
    S.path(d_o(offset_poly(cr_pts(e, 5), -1.8 * z)[::5]), stroke='cc', sw=1.3, sop=.8)
# grzebień cewki ze wzgórkiem nasiennym: niski wał, w środku owalna wyniosłość
GRZ = dwie([(.03, -2.6), (.045, -1.7), (.06, -1.1), (.09, -.7), (.09, .7), (.06, 1.1), (.045, 1.6), (.03, 2.3)])
dgr = smooth(V(GRZ[:8]), False) + 'L' + smooth(V(GRZ[8:]), False)[1:] + 'Z'
S.path(dgr, fill='cc', fop=.14, attrs='transform="translate(2.4 1)"')
S.path(dgr, fill='bg')
S.path(dgr, fill='soft3')
S.path(dgr, fill='musc', fop=.2, stroke='cc', sw=1.2, sop=.7)
WZG = [(0, -.78), (.17, -.66), (.29, -.32), (.32, .05), (.25, .42), (.12, .68), (0, .76)]
bryla(S, 'wz', smooth(V(WZG + Z(WZG[1:-1])[::-1]), True), baza='soft3', ton='musc', t0=.06, t1=.66, glebia=11, kontur=1.6, rzut=(3, 4), rzut_op=.17, blask=.6)
S.eg()

P3.wygas(S, 'pg', 60, PY - 1, 260, 62, 0, PY + 26, 0, PY + 50, a0=1, a1=0)
P3.wygas(S, 'pd', 60, H - 44, 260, 40, 0, H - 32, 0, H - 11)
S.rect(8, PY, 364, H - PY - 6, 10, fill='none', stroke='cc', sw=1, sop=.35)

# łagiewka (kieszonka w głąb) i przewody wytryskowe w głębi ściany
gl_ = LineString(V([(0, .05), (0, -.72)])).buffer(5.4)
S.path(gs(gl_, 7), fill='bg', fop=.55, stroke='cc', sw=1.2, dash='4 2.6', sop=.8)
for z in (-1, 1):
    w_ = os_gesta(V([(x * z, y) for x, y in [(.6, -1.6), (.45, -1.15), (.31, -.7), (.225, -.25), (.19, .05)]]))
    d = smooth(w_[::5] + [w_[-1]], False)
    S.path(d, stroke=S.lingrad('w%d' % (z + 1), 0, V(0, -1.62)[1], 0, V(0, -1.2)[1], [(0, 'bg', 0), (1, 'bg', .55)], 'userSpaceOnUse'), sw=8.6, cap='butt')
    S.path(d, stroke=S.lingrad('v%d' % (z + 1), 0, V(0, -1.62)[1], 0, V(0, -1.2)[1], [(0, 'grn', 0), (1, 'grn', .62)], 'userSpaceOnUse'), sw=7.4, cap='butt')
    for dv in (-4.3, 4.3):
        S.path(smooth(offset_poly(w_, dv)[10::5], False), stroke='cc', sw=1.2, dash='4 2.6', sop=.75)
# szczelinki na wzgórku
S.path(d_z(V([(0, -.1), (.045, .07), (0, .28), (-.045, .07)])), fill='cc', stroke='bg', sw=2.2, extra='paint-order:stroke')
UJ = V([(-.19, .1), (.19, .1)])
for (x, y), z in zip(UJ, (-1, 1)):
    q = 'M%s %sq%s %s %s %s' % (f(x + z * .8), f(y - 5), f(z * 1.6), f(5), f(-z * 1.4), f(10))
    S.path(q, stroke='bg', sw=5.4)
    S.path(q, stroke='cc', sw=2.8)
OT = [V(x * z, y) for z in (-1, 1) for y, x in RYN_]
for x, y in OT:
    S.circle(x, y, 1.9, fill='cc', stroke='bg', sw=1.1)
# strzałki nasienia
gr = S.marker('gr', 'grn', 1.2)
for z in (-1, 1):
    q = V([(.2 * z, .3), (.29 * z, .62), (.25 * z, 1.02)])
    S.path(d_o(q), stroke='bg', sw=5.6, sop=.85)
    S.path(d_o(q), stroke='grn', sw=3, attrs='marker-end="%s"' % gr)

if BEZ:
    zapisz6(S)
    sys.exit()

# ================================================================ podpisy: rysunek główny
S.text(12, 19, 'Bańki i pęcherzyki nasienne', 14, 700)
S.text(368, 19, 'widok od tyłu', 11.5, 500, 'end', .8)
S.text(12, 37, [('strona lewa', 11.5, 650, 1), ('w torebce', 11.5, 500, .8)], 11.5)
S.text(368, 37, [('strona prawa', 11.5, 650, 1), ('rozcięta', 11.5, 500, .8)], 11.5, anchor='end')
S.text(118, 84, 'otrzewna', 12.5, 650, 'middle', fill='teal')
S.leader([(190, 128), L((0, -1.75))])
S.text(178, 92, ['trójkąt', 'odbytniczo-', '-pęcherzowy'], 12.5, 650, 'middle')
pod(S, 238, 74, 'nasieniowód', [(286, 80), point_at(nr_, arclen(nr_)[-1] * .5)])
pod(S, 230, 95, ['uchyłki', 'bańki'], [(236, 114), KOM[1].centroid.coords[0]])
pod(S, 8, 157, 'moczowód', [(44, 146), L((-4.46, -4.3))])
pod(S, 8, 190, ['pęcherzyk', 'nasienny'], [(68, 186), L((-2.85, -2.3))])
pod(S, 8, 238, ['bańka', 'nasieniowodu'], [(47, 234), (92, 234), point_at(bl, arclen(bl)[-1] * .72)])
pod(S, 8, 290, ['gruczoł', 'krokowy'], [(56, 286), L((-1.35, 1.3))])
pod(S, 372, 146, ['pęcherzyk'], [(311, 142), min(zy, key=lambda q: math.hypot(q[0] - 275, q[1] - 160))], ['jedna', 'zwinięta', 'cewa'], anchor='end')
pod(S, 372, 214, ['pęcherz', 'moczowy'], [(320, 210), L((2.95, -1.33))], anchor='end')
pod(S, 372, 262, ['przewód', 'wydalający'], [(318, 258), zy[8]], anchor='end')
pod(S, 372, 304, ['przewód', 'wytryskowy'], [(318, 300), point_at(wr, arclen(wr)[-1] * .44)], anchor='end')
# skąd pochodzi powiększenie
S.ellipse(190, L((0, 1.42))[1], 14, 11, stroke='bg', sw=3.4, sop=.8)
S.ellipse(190, L((0, 1.42))[1], 14, 11, stroke='cc', sw=1.3, dash='3.5 2.5')
S.path('M%s %sL238 %s' % (f(199.5), f(L((0, 1.42))[1] + 8), f(PY)), stroke='bg', sw=3.4, sop=.7)
S.path('M%s %sL238 %s' % (f(199.5), f(L((0, 1.42))[1] + 8), f(PY)), stroke='cc', sw=1.3, dash='3.5 2.5')

# ---------------------------------------------------------------- podpisy: panel
S.text(18, PY + 19, 'Tylna ściana cewki moczowej', 14, 700)
S.text(362, PY + 19, 'część sterczowa, widok od przodu', 11.5, 500, 'end', .8)
S.text(18, PY + 36, 'strona prawa', 11.5, 500, op=.8)
S.text(362, PY + 36, 'strona lewa', 11.5, 500, 'end', .8)
pod(S, 16, 444, ['łagiewka', 'sterczowa'], [(71, 440), V(-.02, -.55)], ['ślepa, do 1 cm'])
pod(S, 16, 536, ['wzgórek', 'nasienny'], [(68, 532), V(-.1, .5)])
pod(S, 364, 434, ['ujście', 'przewodu', 'wytryskowego'], [(322, 430), UJ[1]], anchor='end')
pod(S, 364, 524, ['ujścia', 'przewodzików', 'sterczowych'], [(322, 520), OT[10]], anchor='end')
zapisz6(S)
