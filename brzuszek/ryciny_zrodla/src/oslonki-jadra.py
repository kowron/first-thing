import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *

H = 650
S = Rys('oslonki-jadra', H, 'Przekrój przednio-tylny: warstwy przedniej ściany brzucha przechodzą w osłonki powrózka nasiennego i jądra')
BEZ = '--bez' in sys.argv
DX, DY = -3, 4


def t(pts):
    return [(x + DX, y + DY) for x, y in pts]


# ================================================================ jądro i najądrze (te same kształty co w rycinie jadro-najadrze)
CX, CY, SK, TH = 163.5 + DX, 316 + DY, 25.2, math.radians(11)
A_, B_ = 2.25, 1.5
sn, cs = math.sin, math.cos


def G(v, u):
    return (CX + SK * (v * cs(TH) + u * sn(TH)), CY + SK * (u * cs(TH) - v * sn(TH)))


def GE(fi, off=0.0):
    """punkt na obwodzie jądra: 0 = koniec górny, 90 = brzeg tylny, 180 = koniec dolny, 270 = brzeg przedni; off w cm na zewnątrz"""
    q = math.radians(fi)
    v, u = B_ * sn(q), -A_ * cs(q)
    nx, ny = sn(q) / B_, -cs(q) / A_
    L = math.hypot(nx, ny)
    return G(v + nx / L * off, u + ny / L * off)


def interp(tab, x):
    for (a, p), (b, q) in zip(tab, tab[1:]):
        if a <= x <= b:
            w = (x - a) / (b - a)
            w = w * w * (3 - 2 * w)
            return p + (q - p) * w
    return tab[0][1] if x < tab[0][0] else tab[-1][1]


GRUB = [(-27, .07), (-22, .26), (-15, .54), (-6, .77), (5, .88), (18, .82), (38, .62), (56, .5), (68, .46), (80, .44), (112, .44), (140, .44), (158, .36), (170, .2)]


def NJ(fi, w):
    return GE(fi, .03 + (interp(GRUB, fi) - .03) * w)


# ================================================================ warstwy: pary punktów (powierzchnia wewnętrzna powięzi 6, powierzchnia skóry) i grubości
#      wewn.        zewn.        6    5    4    3    2    1
PARY = [
    ((158, 46), (76, 46), (5, 26, 5, 5, 35, 6)),
    ((157, 72), (73, 74), (5, 26, 5, 5, 37, 6)),
    ((155, 98), (75, 105), (5, 24, 5, 5, 35, 6)),
    ((152, 124), (85, 134), (5.5, 18, 5, 5, 27, 6.5)),
    ((149.5, 148), (96, 157), (6, 12, 5, 5.5, 18, 7)),
    ((147, 172), (102, 177), (6, 9.5, 5, 6, 11, 7.5)),
    ((144.5, 194), (101, 195), (6.5, 8.8, 4.4, 6.5, 9.5, 7.5)),
    ((139, 217), (95, 212), (6.5, 8.6, 4, 6.5, 9, 7.5)),
    ((126, 242), (82, 236), (6.5, 8.6, 3.8, 6.5, 9, 7.5)),
    ((115, 272), (71, 268), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((111.5, 305), (68, 306), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((116, 336), (75, 348), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((131, 363), (96, 389), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((156, 381), (136, 416), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((184, 385), (181, 423), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((210, 375), (224, 411), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((226, 353), (254, 382), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((235, 324), (272, 344), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((236, 292), (278, 303), (6.5, 8.6, 3.6, 6.5, 9, 7.5)),
    ((231, 260), (274, 264), (6.5, 8.6, 3.8, 6.5, 9, 7.5)),
    ((222, 231), (265, 231), (6.5, 8.8, 4, 6.5, 9, 7.5)),
    ((215, 206), (258, 209), (6.5, 9, 4.4, 6.5, 9.5, 7.5)),
    ((210, 184), (255, 195), (6, 10, 5, 6, 11, 7.5)),
    ((213, 164), (262, 187), (6, 12, 5, 5.5, 15, 7)),
    ((229, 151), (277, 185), (5.5, 14, 5, 5, 21, 6.5)),
    ((254, 147), (297, 187), (5, 15, 5, 5, 24, 6)),
    ((288, 149), (322, 193), (5, 15, 5, 5, 26, 6)),
]
NAZ = [6, 5, 4, 3, 2, 1]
GR = [[] for _ in range(7)]          # granice od wewnątrz (0) do skóry (6)
for a, b, w in PARY:
    s_, tot = 0, sum(w)
    for j in range(7):
        q = s_ / tot
        GR[j].append((a[0] + (b[0] - a[0]) * q + DX, a[1] + (b[1] - a[1]) * q + DY))
        if j < 6:
            s_ += w[j]
N_ = 12
GG = [cr_pts(g, N_) for g in GR]     # gęste granice o wspólnym indeksie


def I(k):
    """indeks gęsty dla (ułamkowego) numeru pary"""
    return max(0, min(len(GG[0]) - 1, int(round(k * N_))))


# zmarszczki skóry moszny
rnd = random.Random(3)
sk = GG[6]
Ls = arclen(sk)
Nn = normals(sk)
fal, x_ = [], Ls[I(5.2)]
while x_ < Ls[I(21.5)]:
    d_ = rnd.uniform(8, 13.5)
    fal.append((x_, x_ + d_, rnd.uniform(1.2, 2.5)))
    x_ += d_
SKORA = []
sgn = 1 if Nn[I(10)][0] < 0 else -1
for p, s_, nn in zip(sk, Ls, Nn):
    q = 0
    for a, b, h in fal:
        if a <= s_ < b:
            q = h * math.sin(math.pi * (s_ - a) / (b - a)) ** .7 - .6
    SKORA.append((p[0] + sgn * nn[0] * q, p[1] + sgn * nn[1] * q))


def pas_(i, j, k0=0, k1=26):
    """wielokąt między granicami i, j na odcinku par k0..k1"""
    a, b = I(k0), I(k1) + 1
    X, Y = (SKORA if i == 6 else GG[i]), (SKORA if j == 6 else GG[j])
    return Polygon(X[a:b] + Y[a:b][::-1]).buffer(0)


def lin(g, k0=0, k1=26, co=8):
    q = g[I(k0):I(k1) + 1]
    return smooth(q[::co] + ([q[-1]] if (len(q) - 1) % co else []), False)


def linia_u(j, u, k0, k1, co=4):
    """linia w głębi warstwy j (0 = wewn.), u – ułamek grubości"""
    a, b = I(k0), I(k1) + 1
    q = [(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u) for p, r in zip(GG[j][a:b], GG[j + 1][a:b])]
    return q


# ---------------------------------------------------------------- jama otrzewnej i otrzewna
OTR = t([(164.5, 46), (163.5, 72), (161.5, 98), (159, 120), (159.5, 136), (165, 149), (174, 157), (182.5, 158), (190, 152), (199, 141), (214, 130), (236, 124), (262, 122), (300, 123)])
dj = polyline(LineString(cr_pts(OTR, 8)).simplify(.12).coords) + 'L%s %sZ' % (f(300 + DX), f(46 + DY))
S.path(dj, fill=S.lingrad('ja', 170, 0, 292, 0, [(0, 'teal', .3), (.75, 'teal', .1), (1, 'teal', 0)], 'userSpaceOnUse'))
# tkanka powrózka i worka
wn = Polygon(GG[0] + cr_pts(OTR, 8)[::-1]).buffer(0)
S.path(gd(wn), fill='soft', fop=.75)

# ---------------------------------------------------------------- warstwy
KOL = {1: [('soft', 1), ('musc', .3)], 2: [('soft3', 1), ('yel', .06)], 3: [('soft2', 1), ('oth', .14)], 4: [('oth', .92)], 5: [('soft', 1), ('musc', .16)], 6: [('mix', .62)], 7: [('teal', 1)]}
dcal = gd(pas_(0, 6), .3)
S.path(dcal, fill='cc', fop=.1, attrs='transform="translate(2 3.5)"')
S.path(dcal, fill='bg')
for j, n in enumerate(NAZ):
    d = gd(pas_(j, j + 1), .3)
    for k, o in KOL[n]:
        S.path(d, fill=k, fop=o)
# 2: płatki tłuszczu znikają na granicy moszny, dalej falki mięśniówki błony kurczliwej
tluszcz4(S, pas_(4, 5, 0, 5.2).buffer(-1), r=5.3, seed=3, op=.55)
tluszcz4(S, pas_(4, 5, 22.4, 26).buffer(-1), r=4.2, seed=4, op=.55)
D = ''
for u, fz in ((.3, 1), (.7, -1)):
    q = resample(linia_u(4, u, 5.4, 22), 4.4)
    nn = normals(q)
    i, z = 0, fz
    while i < len(q) - 3:
        n = rnd.randint(3, 5)
        D += 'M%s %s' % (f(q[i][0]), f(q[i][1]))
        for k in range(i, min(i + n, len(q) - 1)):
            a, b, m = q[k], q[k + 1], nn[k]
            D += 'Q%s %s %s %s' % (f((a[0] + b[0]) / 2 + m[0] * 2.6 * z), f((a[1] + b[1]) / 2 + m[1] * 2.6 * z), f(b[0]), f(b[1]))
            z = -z
        i += n
        i += 0 if rnd.random() < .5 else 1
S.path(D, stroke='musc', sw=1.7, sop=.75)
# 5: mięśnie skośny wewnętrzny i poprzeczny -> zbity dźwigacz -> luźna sieć pasm
def mies(k0, k1, u0, u1):
    a = linia_u(1, u0, k0, k1)
    b = linia_u(1, u1, k0, k1)
    return a, b


for u0, u1 in ((.03, .47), (.53, .97)):
    for k0, k1 in ((0, 6.4), (21.4, 26)):
        a, b = mies(k0, k1, u0, u1)
        g = Polygon(a + b[::-1]).buffer(0)
        S.path(gd(g), fill='musc', fop=.95, stroke='cc', sw=.8, sop=.45)
        for u in (.22, .5, .78):
            q = [(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u) for p, r in zip(a, b)]
            S.path(smooth(q[2:-2:9], False), stroke='cc', sw=.9, sop=.3, dash='9 3 14 3')
rr = random.Random(12)
for u, ph in ((.3, 0), (.7, 9)):
    q = resample(linia_u(1, u, 6.2, 21.6), 1.5)
    i = ph
    D = []
    while i < len(q) - 6:
        n = rr.randint(13, 21)
        D.append(q[i:i + n])
        i += n + rr.randint(2, 4)
    for seg in D:
        if len(seg) < 5:
            continue
        g = vtube(cr_pts(seg[::3] + [seg[-1]], 3), lambda s_, w: .5 + 3.4 * math.sin(math.pi * w) ** .6, 1.6)[0]
        S.path(gd(g, .2), fill='musc', fop=.95, stroke='cc', sw=.7, sop=.45)
# 6: pasma mięśniówki gładkiej w mocnej blaszce
S.path(smooth(linia_u(0, .5, 0, 26)[::8], False), stroke='bg', sw=1, sop=.45, dash='16 5')
# granice warstw
for j in range(1, 6):
    S.path(lin(GG[j]), stroke='cc', sw=1, sop=.6)
S.path(lin(GG[0]), stroke='cc', sw=1.3)
S.path(smooth(LineString(SKORA).simplify(.25).coords, False), stroke='cc', sw=2)
# zmarszczki
D = ''
for a, b, h in fal[::1]:
    i = min(range(len(Ls)), key=lambda z: abs(Ls[z] - a))
    p, m = SKORA[i], Nn[i]
    if rnd.random() < .3:
        continue
    l_, k_ = rnd.uniform(2.2, 5), rnd.uniform(-1.6, 1.6)
    ax, ay, bx, by = -sgn * m[0] * l_, -sgn * m[1] * l_, -m[1] * k_, m[0] * k_
    D += 'M%s %sQ%s %s %s %s' % (f(p[0]), f(p[1]), f(p[0] + ax * .5), f(p[1] + ay * .5), f(p[0] + ax + bx), f(p[1] + ay + by))
S.path(D, stroke='cc', sw=1, sop=.55)

# ---------------------------------------------------------------- otrzewna
S.path(d_o(OTR), stroke='bg', sw=6.4)
S.path(d_o(OTR), stroke='cc', sw=5.4, sop=.8)
S.path(d_o(OTR), stroke='teal', sw=4)
S.path(d_o(OTR), stroke='bg', sw=1, sop=.4)

# ================================================================ powrózek: nasieniowód (z tyłu), tętnica jądrowa ze splotem (z przodu)
def cewka_d(c, w):
    _, l, r = tube(c, w)
    q = smooth(r[::-1][::2] + ([r[0]] if len(r) % 2 == 0 else []), False)
    return smooth(l[::2] + ([l[-1]] if len(l) % 2 == 0 else []), False) + 'L' + q[1:] + 'Z'


NAS = [GE(170, .08), GE(175, .26), GE(168, .46), GE(157, .53), GE(148, .5), GE(139, .64), GE(129, .56), GE(118, .68), GE(107, .58), GE(95, .68), GE(83, .6), GE(72, .7)]
NAS += t([(211, 246), (205, 222), (201, 200), (200, 180), (204, 163), (216, 148), (236, 140), (262, 138), (300, 139)])
nc = cr_pts(NAS, 4)
S.path(cewka_d(nc, 9.8), fill='cc')
S.path(cewka_d(nc, 7), fill='bg')
S.path(cewka_d(nc, 7), fill='oth', fop=.62)
S.path(smooth(offset_poly(nc, -1.9)[::2], False), stroke='cc', sw=1.5, sop=.16)
S.path(smooth(offset_poly(nc, 1.7)[::2], False), stroke='bg', sw=1.5, sop=.6)
S.path(smooth(nc[::2] + [nc[-1]], False), stroke='oth', sw=1.4)

# naczynia: z przestrzeni pod otrzewną przez pierścień w przednią część powrózka, potem krezką do brzegu tylnego jądra
OSN = t([(300, 130), (262, 129), (236, 131), (215, 137), (199, 150), (184, 165), (174, 180), (171, 196), (178, 211), (190, 226), (199, 243)]) + [GE(52, .5), GE(68, .2), GE(80, -.02)]
osn = resample(cr_pts(OSN, 10), 1.2)
Lo = arclen(osn)
tot = Lo[-1]
nno = normals(osn)


def amp(s_):
    u = s_ / tot
    return 6.0 * max(0, min(1, (u - .28) / .16)) * max(.12, min(1, (.93 - u) / .3))


def warkocz(faza, w, przod):
    """odcinki żyły splotu leżące przed (przod) albo za tętnicą"""
    out, cur = [], []
    for p, s_, m in zip(osn, Lo, nno):
        a = s_ * .155 + faza
        z = math.cos(a)
        q = (p[0] + m[0] * amp(s_) * math.sin(a), p[1] + m[1] * amp(s_) * math.sin(a))
        if s_ < tot * .3 or s_ > tot * .95:
            continue
        if (z > 0) == przod:
            cur.append(q)
        elif cur:
            out.append(cur)
            cur = []
    if cur:
        out.append(cur)
    return out


def zyly(przod):
    d1 = ''.join(smooth(c[::3] + [c[-1]], False) for fz in (0, 2.09, 4.19) for c in warkocz(fz, 3, przod) if len(c) > 3)
    S.path(d1, stroke='cc', sw=3.9, sop=.9)
    S.path(d1, stroke='ven', sw=2.5)
    S.path(d1, stroke='bg', sw=.7, sop=.4, attrs='transform="translate(-.5 -.5)"')


def naczynia():
    pv = [offset_poly(osn, 3.4)[k] for k in range(0, int(len(osn) * .34), 5)]
    rysuj_rurki(S, [(pv, 4.6, 4)], 'ven', obrys=1.5)
    zyly(False)
    rysuj_rurki(S, [(osn[::8] + [osn[-1]], 3.8, 2.6)], 'art', obrys=1.5)
    zyly(True)


# krezka: jasna tkanka między worem a tylną ścianą
naczynia()
# pozostałość wyrostka pochwowego: od dołka otrzewnej do szczytu osłonki pochwowej
APEX = t([(171, 217)])[0]
VEST = t([(174.5, 158), (165, 170), (160, 184), (162, 200)]) + [APEX]
S.path(d_o(VEST), stroke='bg', sw=5.4)
S.path(d_o(VEST), stroke='teal', sw=3.4, sop=.35)
S.path(d_o(VEST), stroke='teal', sw=1.8, dash='4 3.4')

# ================================================================ jądro, najądrze
ob_z = [GE(q) for q in range(0, 360, 15)]
d_j = smooth(ob_z, True)
naj = [NJ(q, 1) for q in (-26.5, -23, -18.5, -13, -6, 3, 12, 21, 30, 41, 53, 66, 80, 96, 112, 128, 142, 154, 164, 170)] + [GE(q, .02) for q in (170, 150, 130, 110, 90, 70, 50, 30, 10, -7, -18, -25)]
d_naj = smooth(naj, True)

# osłonka pochwowa: blaszka trzewna i ścienna, między nimi jama
FI = [194, 206, 220, 236, 252, 268, 284, 300, 314, 326]
trz = [GE(q, .06) for q in FI] + [NJ(q, 1.04) for q in (-24, -18, -11, -3, 6, 16, 27, 38, 47)]
wo = offset_poly(GG[0], 1)                                  # próba kierunku „do wnętrza”
z_ = 1 if Polygon(GG[0]).contains(Point(wo[I(10)])) else -1
wew = offset_poly(GG[0], 3.9 * z_)
przy = [wew[I(k)] for k in (13.35, 12.9, 12.4, 11.8, 11.2, 10.6, 10, 9.4, 8.8, 8.2)]
sci = [GE(194, .13), GE(198, .22)] + przy + t([(147, 233), (160, 226.5)]) + [APEX] + t([(181, 224.5), (189, 235)]) + [NJ(41, 1.42), NJ(48, 1.3), NJ(51, 1.14)]
g_jama = Polygon(cr_pts(sci, 10) + cr_pts(trz, 10)[::-1]).buffer(0)
S.path(gd(g_jama), fill='bg')
S.path(gd(g_jama), fill='teal', fop=.2)

S.path(d_j, fill='cc', fop=.12, attrs='transform="translate(1.6 2.4)"')
bryla(S, 'ja1', d_j, baza='soft4', ton='ven', t0=.02, t1=.34, glebia=11, kontur=0, rzut=None, blask=.45, ciemny=.03)
S.path(d_o([GE(q, -.45) for q in (300, 285, 268, 250)]), stroke='bg', sw=5, sop=.75)
# naczynia powierzchowne błony białawej, bardzo cicho
S.path(''.join(d_o(q) for q in ([GE(95, -.1), G(.75, .1), G(.2, .35), G(-.3, .3), G(-.7, .5)], [G(.35, .3), G(.05, .8), G(-.35, 1.0)], [GE(80, -.1), G(.7, -.5), G(.2, -.7), G(-.3, -1.1)], [G(.3, -.65), G(-.2, -.35), G(-.65, -.45)])), stroke='mix', sw=1.1, sop=.3)
S.uz('ja1', stroke='cc', sw=1.8)
bryla(S, 'nj1', d_naj, baza='soft2', ton='oth', t0=.1, t1=.5, glebia=7, kontur=0, rzut=(1.4, 2), blask=.45)
# zwoje przewodu najądrza przeświecające
D = ''
for q in range(-14, 164, 8):
    a, b = NJ(q, .2), NJ(q + 5, .84)
    m = NJ(q + 6, .45)
    D += 'M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(m[0]), f(m[1]), f(b[0]), f(b[1]))
S.path(D, stroke='oth', sw=1.8, sop=.6)
S.uz('nj1', stroke='cc', sw=1.7)
# tętnica za najądrzem prześwieca i wchodzi w brzeg tylny jądra
S.path(d_o([GE(52, .5), GE(68, .2), GE(80, -.02)]), stroke='art', sw=2.8, sop=.6)
S.circle(*GE(80, -.03), 2.2, fill='art', stroke='cc', sw=1)

for q, w in ((trz, 2.6), (sci, 3)):
    S.path(d_o(q), stroke='cc', sw=round(w + 1.7, 1), sop=.85)
S.path(d_o([sci[-1], NJ(50, 1.1), trz[-1]]), stroke='cc', sw=4.4, sop=.85)
S.path(d_o([sci[0], GE(192, .09), trz[0]]), stroke='cc', sw=4.4, sop=.85)
S.path(d_o(sci), stroke='teal', sw=3)
S.path(d_o(trz), stroke='teal', sw=2.6)
S.path(d_o([sci[-1], NJ(50, 1.1), trz[-1]]) + d_o([sci[0], GE(192, .09), trz[0]]), stroke='teal', sw=2.7)

# ---------------------------------------------------------------- więzadło mosznowe: od dolnego końca jądra do dna worka, zszywa warstwy
WZ = []
for u in range(7):
    v = u / 6
    WZ.append([GE(189 - 13 * v, -.03), GE(188 - 11.5 * v, .28)] + t([(178.5 + 10 * v, 389), (176 + 15 * v, 398), (170.5 + 26 * v, 407 + 3.4 * math.sin(math.pi * v)), (164 + 39 * v, 411.5 + 5 * math.sin(math.pi * v))]))
for dod, k in ((1.5, 'cc'), (0, 'bone')):
    for i, q in enumerate(WZ):
        c = cr_pts(q, 8)
        S.path(gd(vtube(c[:len(c) - (5 if i % 2 else 0)], lambda s_, u: (3 if u < .55 else 3 - 2.4 * (u - .55) / .45) + dod * (1 if u < .8 else .7))[0], .15), fill=k)
S.path(''.join(smooth(q[:-1], False) for q in WZ[1:-1]), stroke='cc', sw=.7, sop=.35)

# wygaszenie z prawej i u góry
S.rect(250, 40, 80, 190, fill=S.lingrad('wp', 256, 0, 298, 0, [(0, 'bg', 0), (.88, 'bg', 1), (1, 'bg', 1)], 'userSpaceOnUse'))

if BEZ:
    zapisz4(S)
    sys.exit()

# ================================================================ podpisy
S.text(12, 19, 'Osłonki jądra i powrózka', 14, 700)
S.text(368, 19, 'przekrój przednio-tylny', 11.5, 500, 'end', .8)
S.text(12, 38, '← przód', 11.5, 500, op=.8)
S.text(368, 38, 'tył →', 11.5, 500, 'end', .8)


def nr(x, y, n):
    S.num(x, y, n, r=7.8, fill='hi')


def sr(j, k, u=.5):
    a, b = GG[j][I(k)], (SKORA if j == 5 else GG[j + 1])[I(k)]
    return (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)


# numery na ścianie brzucha
XN = [70 + 17.6 * i for i in range(7)]
for i, x in enumerate(XN):
    n = i + 1
    c = sr(6 - n, .55) if n < 7 else (cr_pts(OTR, 12)[8])
    if n == 5:
        c = sr(1, .55, .74)
    S.leader([(x, 44), c], r=1.8)
    nr(x, 35, n)
S.text(12, 82, ['ściana', 'brzucha'], 12.5, 700)
S.text(244, 74, 'jama otrzewnej', 11.5, 500, 'middle', .8)
pod(S, 186, 94, ['tętnica jądrowa'], [(200, 111), t([(181, 169)])[0]], ['ze splotem wiciowatym'])
pod(S, 8, 162, ['pozostałość', 'wyrostka', 'pochwowego'], [(70, 172), (90, 176), t([(160.2, 186)])[0]])
# strona przednia: osłonka pochwowa
pod(S, 27, 241, ['blaszka', 'ścienna'], [(78, 237), przy[-1]])
nr(16, 237, 7)
pod(S, 8, 312, ['blaszka', 'trzewna'], [(58, 308), GE(272, .05)])
pod(S, 8, 372, ['jama', 'surowicza', 'moszny'], [(38, 368), ((przy[2][0] + GE(226, .06)[0]) / 2, (przy[2][1] + GE(226, .06)[1]) / 2)])
S.text(*G(-.12, .28), 'jądro', 14, 700, 'middle')
# strona tylna
pod(S, 372, 214, 'nasieniowód', [(286, 210), t([(203, 212)])[0]], anchor='end')
pod(S, 372, 246, 'najądrze', [(312, 242), NJ(74, .55)], anchor='end')
S.text(290, 275, 'osłonki', 12.5, 700)
for i in range(6):
    y = 288 + 17.6 * i
    k = (17.72, 17.36, 17.0, 16.66, 16.3, 15.9)[i]
    S.leader([(302, y), sr(5 - i, k)], r=1.8)
    nr(310, y, i + 1)
pod(S, 372, 406, ['więzadło', 'mosznowe'], [(312, 402), WZ[4][3]], anchor='end')

# ================================================================ legenda: warstwa ściany brzucha -> osłonka
XL_, XP = 38, 194
y = 444
S.text(XL_, y, 'ściana brzucha', 12.5, 700)
S.text(XP, y, 'osłonka jądra i powrózka', 12.5, 700)
LEG = [('osłona skórna – właściwa ściana moszny', [(1, ['skóra'], 'skóra moszny'), (2, ['tkanka podskórna'], 'błona kurczliwa'), (3, ['powięź podskórna'], 'powięź nasienna zewnętrzna')]),
       ('osłona mięśniowo-powięziowa – jądro i powrózek', [(4, ['powięź powierzchowna', 'brzucha i rozcięgno', 'm. skośnego zewnętrznego'], 'powięź dźwigacza jądra'), (5, ['m. skośny wewnętrzny', 'i m. poprzeczny brzucha'], 'dźwigacz jądra'),
                                                            (6, ['powięź poprzeczna'], 'powięź nasienna wewnętrzna')]),
       ('osłona surowicza – tylko jądro', [(7, ['otrzewna'], 'osłonka pochwowa jądra')])]
y += 4
for tyt, wiersze in LEG:
    y += 12.6
    w = szer(tyt, 11.5, 500)
    S.path('M10 %sL%s %sM%s %sL370 %s' % (f(y - 3.6), f(190 - w / 2 - 6), f(y - 3.6), f(190 + w / 2 + 6), f(y - 3.6), f(y - 3.6)), stroke='cc', sw=.9, sop=.35)
    S.text(190, y, tyt, 11.5, 500, 'middle', .85, halo=False)
    y += 2
    for n, lewy, prawy in wiersze:
        h = 13.2 * len(lewy) + 3.2
        ym = y + h / 2
        S.rect(7, ym - 5.6, 26, 11.2, 5.6, fill='bg', stroke='cc', sw=1, sop=.7)
        for k, o in KOL[n] if n != 5 else [('musc', .95)]:
            S.rect(7, ym - 5.6, 26, 11.2, 5.6, fill=k, fop=o)
        S.num(20, ym, n, r=7.4, fill='hi')
        S.text(XL_, ym - 13.2 * (len(lewy) - 1) / 2 + 4.1, [(q, 11.5, 500, .9) for q in lewy], size=11.5, halo=False, lh=13.2)
        S.path('M%s %sL%s %sM%s %sL%s %sL%s %s' % (f(XP - 20), f(ym), f(XP - 7), f(ym), f(XP - 11), f(ym - 3.4), f(XP - 6.6), f(ym), f(XP - 11), f(ym + 3.4)), stroke='cc', sw=1.3, sop=.7)
        S.text(XP, ym + 4.3, prawy, 12.5, 650, halo=False)
        y += h
print('dół legendy', y)
zapisz4(S)
