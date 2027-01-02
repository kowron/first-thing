import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T06_wspolne import *

H = 582
S = Rys('nasieniowod-przebieg', H, 'Prawa połowa miednicy męskiej od strony przyśrodkowej: cały przebieg nasieniowodu od najądrza do cewki moczowej')
U = P3.Uklad(161, 235, 19)
rnd = random.Random(4)
KOL = {1: 'yel', 2: 'teal', 3: 'mix', 4: 'grn'}


def ug(x0, y0, x1, y1, st, nm):
    """gradient w układzie rysunku (cm)"""
    a, b = U(x0, y0), U(x1, y1)
    return S.lingrad(nm, a[0], a[1], b[0], b[1], st, 'userSpaceOnUse')


# ================================================================ tło: skóra, ściana brzucha w przekroju, wnętrze miednicy
SK_P = [(-3.98, -10.4), (-4.02, -7.6), (-3.98, -5), (-3.82, -3), (-3.74, -1.4), (-3.85, 0), (-4.15, 1.4)]
SK_M = [(-4.15, 1.4), (-4.55, 3.0), (-4.92, 4.8), (-4.92, 6.7), (-4.3, 8.5), (-3.0, 9.75), (-1.5, 9.95), (-.1, 9.2), (.75, 7.8), (1.05, 6.5), (1.6, 5.65), (2.7, 5.35), (4.3, 5.4), (6.0, 5.75), (7.6, 5.6)]
SCI = [(-2.75, -10.4), (-2.75, -7.4), (-2.55, -5.2), (-2.05, -3.7), (-1.3, -2.75), (-.75, -2.3)]        # wewnętrzny brzeg przeciętej ściany
KRZ = [(5.35, -10.4), (6.1, -9.0), (7.2, -7.6), (8.45, -5.9), (9.3, -4.1), (9.62, -2.4), (9.5, -.7), (9.0, .8)]  # przednia powierzchnia kości krzyżowej i guzicznej
WN = SCI + [(.2, -1.2), (1.2, .4), (1.75, 1.7), (2.1, 2.7), (3.0, 3.6), (4.6, 4.1), (6.4, 3.9), (8.0, 2.6)] + KRZ[::-1]
# krocze: ciało między moszną a miednicą, wygaszone ku tyłowi
KR = [(-1.6, -1.6), (-.8, -2.3), (1.9, 1.6), (3.0, 3.4), (5.2, 4.0), (7.4, 3.0), (9.0, .8), (10.4, .6), (9.6, 4.0), (7.8, 5.6), (6.0, 5.75), (4.3, 5.4), (2.7, 5.35), (1.6, 5.65), (1.05, 6.5), (-.6, 6.0), (-2.6, 1.0)]
dkr = smooth(U(KR), True)
S.path(dkr, fill=ug(1.5, 1, 8.6, 3.2, [(0, 'soft', .95), (.45, 'soft', .7), (1, 'soft', 0)], 'kr'))

dw = smooth(U(WN), False) + 'Z'
S.path(dw, fill='bg')
S.path(dw, fill='soft', fop=.9)
S.path(dw, fill=ug(-2, -9, 8, 3, [(0, 'musc', .08), (.5, 'musc', .2), (1, 'musc', .1)], 'wn'))
S.g(S.clip('wnc', dw))
# mięsień biodrowo-lędźwiowy nad kresą graniczną
LED = [(5.2, -10.6), (4.7, -8.6), (3.8, -6.7), (2.6, -5.0), (1.4, -3.7), (.3, -3.0), (-.5, -4.3), (-.1, -6.4), (.8, -8.4), (1.6, -10.6)]
S.path(d_z(U(LED)), fill='musc', fop=.18)
A, B = cr_pts(U([(5.0, -10.4), (4.5, -8.4), (3.5, -6.5), (2.3, -5.0), (.9, -3.5)])), cr_pts(U([(1.7, -10.4), (.9, -8.4), (.1, -6.4), (-.4, -4.9), (-.2, -3.6)]))
wlokna(S, A, B, 7, kolor='musc', sw=1.1, op=.42, seed=3)
# mięsień zasłaniacz wewnętrzny pod kresą
A, B = cr_pts(U([(.8, -2.6), (3.4, -4.2), (5.6, -6.6), (6.4, -8.6)])), cr_pts(U([(1.9, 1.4), (4.6, 1.2), (7.4, -.6), (8.8, -3.4)]))
wlokna(S, A, B, 8, kolor='musc', sw=1, op=.28, seed=8)
# kresa graniczna miednicy – miękki grzbiet
KG = U([(-.9, -2.25), (.7, -2.75), (2.5, -3.6), (4.2, -5.1), (5.35, -7.1), (5.9, -9.4), (5.9, -10.4)])
S.path(d_o(KG), stroke='cc', sw=8, sop=.06, attrs='transform="translate(1.5 4.5)"')
S.path(d_o(KG), stroke='bg', sw=3, sop=.6)
S.eg()

# kość krzyżowa – tylko blady łuk
KT = [(9.95, 1.0), (10.6, -.8), (10.75, -2.7), (10.4, -4.7), (9.5, -6.8), (8.3, -8.7), (7.3, -10.4)]
dk = smooth(U(KRZ), False) + 'L' + smooth(U(KT), False)[1:] + 'Z'
S.path(dk, fill='bone', fop=.7)
D = ''
for a, b in (((6.95, -7.95), (9.0, -7.7)), ((8.3, -6.1), (9.95, -5.9)), ((9.15, -4.45), (10.55, -4.3)), ((9.58, -2.85), (10.76, -2.8)), ((9.56, -1.3), (10.68, -1.15)), ((9.3, -.1), (10.35, .05))):
    D += d_o(U([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + .12), b]))
S.path(D, stroke='cc', sw=3, sop=.1)
S.path(smooth(U(KRZ), False), stroke='cc', sw=1.3, sop=.45)
S.path(smooth(U(KT), False), stroke='cc', sw=1.1, sop=.25)

# przecięta ściana brzucha
dsc = smooth(U(SK_P), False) + 'L' + smooth(U([(-1.9, 1.6), (-1.4, 0), (-1.6, -1.2), (-.75, -2.3)] + SCI[::-1][1:]), False)[1:] + 'Z'
S.path(dsc, fill='bg')
S.path(dsc, fill='soft3', fop=.72)
g_t = Polygon(U([(-3.9, -10.3), (-3.93, -7), (-3.85, -4.6), (-3.68, -2.8), (-3.6, -1.2), (-3.7, .3), (-3.3, .2), (-3.05, -1.8), (-2.9, -3.2), (-3.02, -4.4), (-3.2, -6), (-3.22, -10.3)]))
tluszcz4(S, g_t, r=5.1, seed=6, op=.5, roz=.3)
MP = cr_pts(U([(-2.98, -10.4), (-2.98, -7.4), (-2.78, -5.3), (-2.3, -3.8), (-1.6, -2.85)]), 8)
S.path(d_o(MP[::8] + [MP[-1]]), stroke='musc', sw=7, sop=.55, cap='butt')
S.path(d_o(offset_poly(MP, 1.8)[::8]) + d_o(offset_poly(MP, -1.6)[::8]), stroke='musc', sw=.9, sop=.8, dash='9 3 14 4')
S.path(d_o(U(SCI)), stroke='cc', sw=1.3, sop=.7)
# moszna
MOS = [(-3.9, .4), (-4.15, 1.4), (-4.55, 3.0), (-4.92, 4.8), (-4.92, 6.7), (-4.3, 8.5), (-3.0, 9.75), (-1.5, 9.95), (-.1, 9.2), (.75, 7.8), (1.05, 6.5), (1.0, 5.3), (.4, 3.8), (-.4, 2.4), (-1.2, .9), (-2.0, .1)]
gm = W(U(MOS))
S.path(gd(gm), fill='soft')
S.path(gd(gm), fill=S.radgrad('mos', .35, .4, .75, [(0, 'musc', .04), (.6, 'musc', .14), (1, 'musc', .34)]))
# skóra, na mosznie drobno pomarszczona
sk = resample(cr_pts(U(SK_P[:-1] + SK_M[:11]), 10), 1.2)
Ls, Nn = arclen(sk), normals(sk)
s0, s1 = Ls[-1] * .46, Ls[-1] * .93
fal, x_ = [], s0
while x_ < s1:
    d_ = rnd.uniform(6, 15)
    fal.append((x_, x_ + d_, rnd.uniform(.4, 1.5) * min(1, (x_ - s0) / 40 + .2, (s1 - x_) / 40 + .2)))
    x_ += d_
SKF, ZM = [], ''
for p, s_, nn in zip(sk, Ls, Nn):
    q = 0
    for a, b, h in fal:
        if a <= s_ < b:
            q = h * math.sin(math.pi * (s_ - a) / (b - a)) ** .8 - .3
    SKF.append((p[0] + nn[0] * q, p[1] + nn[1] * q))
for a, b, h in fal:
    if h < .6:
        continue
    i = min(range(len(Ls)), key=lambda z: abs(Ls[z] - a))
    p, m, l_, k_ = SKF[i], Nn[i], rnd.uniform(3, 8), rnd.uniform(-2.5, 2.5)
    ZM += 'M%s %sQ%s %s %s %s' % (f(p[0]), f(p[1]), f(p[0] - m[0] * l_ * .5), f(p[1] - m[1] * l_ * .5), f(p[0] - m[0] * l_ + m[1] * k_), f(p[1] - m[1] * l_ - m[0] * k_))
d_sk = smooth(LineString(SKF).simplify(.35).coords, False)
S.path(d_sk, stroke='bg', sw=5, sop=.9)
S.path(d_sk, stroke='soft', sw=4)
S.path(d_sk, stroke='musc', sw=4, sop=.3)
S.path(ZM, stroke='cc', sw=.9, sop=.4)
S.path(d_sk, stroke='cc', sw=1.8)
S.path(d_o(U(SK_M[10:])), stroke=ug(2, 0, 7.4, 0, [(0, 'cc', 1), (.5, 'cc', .5), (1, 'cc', 0)], 'krs'), sw=1.8)

# ================================================================ naczynia biodrowe: zewnętrzne na brzegu miednicy, wewnętrzne blado w głębi
IZ = U([(5.62, -10.4), (5.3, -8.4), (4.45, -6.6), (3.2, -5.0), (1.95, -3.75), (.95, -3.05), (.2, -2.8)])
IT = U([(5.1, -10.4), (4.8, -8.6), (3.96, -6.95), (2.72, -5.4), (1.5, -4.2), (.55, -3.55), (-.1, -3.35)])
S.g('style="opacity:.5"')
rysuj_rurki(S, [(U([(5.45, -8.8), (6.1, -7.4), (6.75, -6.3), (7.15, -5.0), (7.2, -3.9)]), 6.5, 3.4)], 'ven')
rysuj_rurki(S, [(U([(5.0, -9.1), (5.6, -7.7), (6.25, -6.6), (6.65, -5.4), (6.7, -4.3)]), 5.6, 3)], 'art')
S.eg()
rysuj_rurki(S, [(IT, 8.2, 7)], 'art')
rysuj_rurki(S, [(IZ, 9.4, 8)], 'ven')
# brzeg więzadła pachwinowego, pod którym naczynia wychodzą z miednicy
WP = os_gesta(U([(-.45, -4.25), (.1, -3.95), (.55, -3.4), (.8, -2.8), (.78, -2.35)]))
dwp = krzywe_rury(WP, lambda t: 3 + 5 * math.sin(math.pi * t))[0]
S.path(dwp, fill='cc', fop=.18, attrs='transform="translate(2 1.6)"')
S.path(dwp, fill='bg')
S.path(dwp, fill='bone', stroke='cc', sw=.9, sop=.55)
d_za = d_z(U([(-.45, -4.25), (.05, -3.95), (.5, -3.4), (.75, -2.8), (.72, -2.35), (-.6, -2.2), (-1.3, -3.0)]))
S.path(d_za, fill='bg')
S.path(d_za, fill='soft', fop=.95)
S.path(d_za, fill='musc', fop=.14)
S.path(dwp, fill='bone', stroke='cc', sw=.9, sop=.55)

# ================================================================ kanał pachwinowy: skośny tunel w ścianie brzucha
PP, PG = U(-2.15, -2.75), U(1.05, -5.55)                    # pierścień powierzchowny, głęboki
KAN = U([(-2.15, -2.75), (-1.35, -3.5), (-.35, -4.35), (.45, -5.0), (1.05, -5.55)])
ck = os_gesta(KAN)
dkan = krzywe_rury(ck, 23)[0]
S.path(dkan, fill='bg')
S.path(dkan, fill='hi', fop=.3)
S.path(dkan, stroke='cc', sw=1.2, sop=.6)

# ================================================================ powrózek i jądro w półprzezroczystym rękawie
J = Jadro(*U(-2.55, 6.7), 19, th=14, a=2.2, b=1.42)
N, E, G = J.N, J.E, J.G
REK = [(-2.72, -2.95), (-3.2, -1.6), (-3.42, .1), (-3.42, 1.7), (-3.65, 3.0), (-4.2, 4.4), (-4.45, 6.3), (-3.95, 8.1), (-2.7, 9.25), (-1.35, 9.35), (-.25, 8.5), (.25, 7.1), (0, 5.4), (-.85, 3.7), (-1.5, 2.2), (-1.72, .4), (-1.7, -1.2), (-1.62, -2.4)]
drek = smooth(U(REK), False) + 'Z'
S.path(drek, fill='bg', fop=.8)
S.path(drek, fill='soft4', fop=.75)
S.path(drek, fill=ug(-4.2, 0, .3, 0, [(0, 'mix', .04), (.6, 'mix', .1), (1, 'mix', .28)], 'rek'))
S.path(smooth(U(REK), False), stroke='mix', sw=1.6, sop=.9)


def pierscien_(p, rx, ry, rot, czesc, dno=None):
    """pierścień jako owalna obwódka; czesc: 'tyl' (przed rysowaniem rurek) | 'przod' (na rurkach)"""
    a = math.radians(rot)
    P_ = [(p[0] + rx * math.cos(q) * math.cos(a) - ry * math.sin(q) * math.sin(a), p[1] + rx * math.cos(q) * math.sin(a) + ry * math.sin(q) * math.cos(a)) for q in [math.radians(9 * i) for i in range(41)]]
    if dno and czesc == 'tyl':
        S.path(smooth(P_[:-1:2], True), fill='cc', fop=dno)
    q = P_[10:31] if czesc == 'tyl' else P_[:11][::1] + []
    L_ = [q] if czesc == 'tyl' else [P_[30:] + P_[1:11]]
    for z in L_:
        d = smooth(z[::2] + ([z[-1]] if len(z) % 2 == 0 else []), False)
        S.path(d, stroke='cc', sw=4.4)
        S.path(d, stroke='bone', sw=2.4)
        S.path(d, stroke='bg', sw=.9, sop=.7)


# osie nasieniowodu: część jądrowa – wężyk po przyśrodkowej powierzchni najądrza, skręty ku górze wygasają
BAZA = [E(165, .50), E(154, .50), E(142, .46), E(128, .43), E(112, .42), E(94, .42), E(76, .42), E(58, .42), E(42, .48)]
bz = resample(cr_pts(BAZA, 12), 1)
Lb, Nb = arclen(bz), normals(bz)
WEZ = []
for p, s_, n in zip(bz, Lb, Nb):
    u = s_ / Lb[-1]
    q = 4.2 * min(1, u / .05) * (1 - u) ** .7 * math.sin(s_ * 2 * math.pi / 13.2)
    WEZ.append((p[0] + n[0] * q, p[1] + n[1] * q))
POWR = [G(.95, -2.8)] + U([(-2.05, 3.0), (-2.05, 1.7), (-2.1, .2), (-2.1, -1.2), (-2.08, -2.2)])
PACH = U([(-1.98, -2.72), (-1.22, -3.22), (-.25, -4.02), (.55, -4.75), (1.05, -5.4)])
MIED = U([(1.38, -5.98), (1.8, -6.0), (2.18, -5.5), (2.6, -4.72), (3.3, -4.02), (4.2, -3.55), (5.2, -3.15), (5.98, -2.62), (6.3, -1.9), (6.1, -1.15), (5.78, -.62)])
cc_ = resample(cr_pts([E(178, .16), E(172, .42)] + WEZ[4:-6:2] + POWR + PACH + MIED, 8), 1.1)
W_N = 6.6
u1, u2, u3 = najblizej(cc_, POWR[0]), najblizej(cc_, U(-2.02, -2.55)), najblizej(cc_, U(1.08, -5.5))
odc = {1: wycinek(cc_, 0, u1), 2: wycinek(cc_, u1, u2), 3: wycinek(cc_, u2, u3), 4: wycinek(cc_, u3, 1)}

pierscien_(PG, 6.5, 12.5, -40, 'tyl', .35)
pierscien_(PP, 5.5, 13, -40, 'tyl', .1)
# naczynia powrózka (z przodu): czerwono-niebieski pęczek, przez kanał i pierścień głęboki w górę
NT = [G(.75, -1.6), G(.35, -2.75)] + U([(-2.78, 2.6), (-2.78, 1.0), (-2.75, -.6), (-2.62, -2.0), (-2.38, -2.95), (-1.62, -3.75), (-.62, -4.62), (.3, -5.35), (.95, -5.95), (1.55, -7.0), (2.4, -8.7), (2.9, -10.4)])
nt = os_gesta(NT, 10)
for dv, kl in ((-3.1, 'ven'), (3.1, 'ven'), (0, 'art')):
    d = smooth(offset_poly(nt, dv)[::5], False)
    S.path(d, stroke='cc', sw=3.8, sop=.7)
    S.path(d, stroke=kl, sw=2.5)
    S.path(d, stroke='bg', sw=.7, sop=.35)

# najądrze (za nasieniowodem) i jądro
NAJ_ = [(-34, .0), (-28, .32), (-20, .6), (-8, .8), (8, .92), (24, .98), (40, .98), (58, .94), (78, .92), (98, .92), (118, .92), (136, .93), (150, .95), (162, .92), (171, .8), (178, .55), (183, .25)]
naj = [E(a, b) for a, b in NAJ_] + [E(q, -.15) for q in range(178, -36, -14)]
dn = smooth(naj, True)
bryla(S, 'naj', dn, baza='soft2', ton='oth', t0=.12, t1=.5, glebia=6, kontur=0, rzut=(1.2, 2), blask=.4)
guzki(S, Polygon(cr_pts(naj, 6, True)).buffer(0).buffer(-1), r=4.7, seed=3, op=.36)
S.uz('naj', stroke='cc', sw=1.6)
bryla(S, 'jad', smooth(J.obrys(), True), baza='soft4', ton='ven', t0=.02, t1=.36, glebia=10, kontur=1.8, rzut=(1.2, 1.8), blask=.45, ciemny=.035)
S.path(d_o([E(q, -.42) for q in (302, 288, 270, 252)]), stroke='bg', sw=4, sop=.75)
S.path(d_o([E(96, -.1), G(.7, .3), G(.2, .9), G(-.4, .95)]) + d_o([E(70, -.1), G(.6, -.9), G(.1, -1.1), G(-.4, -1.35)]), stroke='mix', sw=1, sop=.3)

c13 = wycinek(cc_, 0, u3)
S.path(smooth(c13[::3] + [c13[-1]], False), stroke='cc', sw=W_N + 2.5)
S.circle(*c13[0], W_N / 2 - .1, fill=KOL[1])
for n_ in (3, 2, 1):
    przewod(S, odc[n_], W_N, KOL[n_], co=2 if n_ == 1 else 3, cien=.14 if n_ == 1 else .2, konce=False, obrys=0)
pierscien_(PP, 5.5, 13, -40, 'przod')

# ================================================================ naczynia nabrzuszne dolne: początek pod pierścieniem, potem w górę po tylnej powierzchni ściany
NA = U([(2.6, -5.1), (2.0, -4.62), (1.1, -4.42), (.35, -4.95), (-.08, -6.0), (-.55, -7.4), (-1.15, -8.8), (-1.5, -10.4)])
NV = U([(2.74, -4.6), (2.12, -4.18), (.95, -3.98), (-.02, -4.62), (-.48, -5.85), (-.95, -7.25), (-1.55, -8.65), (-1.9, -10.4)])
rysuj_rurki(S, [(NV, 4.4, 3.4)], 'ven')
rysuj_rurki(S, [(NA, 4.6, 3.4)], 'art')

# ================================================================ moczowód
MO = os_gesta(U([(6.35, -10.4), (6.12, -8.9), (6.45, -7.4), (7.05, -5.9), (7.38, -4.4), (7.25, -3.1), (6.8, -2.25), (6.1, -1.75), (5.1, -1.4)]))
przewod(S, MO, 5.4, 'yel', tlo=.55, blask=.7)

# ================================================================ pęcherzyk nasienny (bocznie, dalej od patrzącego), gruczoł krokowy, pęcherz
PECH = [(6.85, -1.0), (7.18, -.62), (7.05, -.2), (7.18, .2), (6.85, .52), (6.8, .92), (6.4, 1.08), (6.2, 1.42), (5.65, 1.42), (5.15, 1.62), (4.95, 1.3), (5.35, 1.0), (5.3, .65), (5.75, .4), (5.75, .0), (6.1, -.25), (6.2, -.75), (6.55, -1.08)]
PZ = [(-.12, -2.55), (.85, -3.0), (2.2, -3.15), (3.6, -2.92), (4.75, -2.3), (5.38, -1.4), (5.4, -.45), (5.0, .35), (4.4, .92), (3.75, 1.22), (3.1, 1.24), (2.45, .95), (1.75, .3), (.95, -.65), (.2, -1.6), (-.2, -2.2)]
gpz = W(U(PZ))
glu = gladz(gpz.buffer(-7.4), 3)
glu = glu.union(Polygon(U([(2.95, .55), (3.4, .55), (3.32, 1.12), (3.08, 1.12)]))).buffer(1.4).buffer(-1.4)
GK = [(2.45, 1.24), (3.1, 1.36), (3.9, 1.24), (4.7, 1.0), (5.15, 1.32), (5.2, 2.1), (4.8, 2.95), (4.1, 3.6), (3.35, 3.95), (2.8, 3.7), (2.42, 2.95), (2.25, 1.95)]
PM = os_gesta(U([(1.75, 3.3), (2.6, 3.92), (3.6, 4.3), (4.7, 4.42), (5.6, 4.3)]))
dpm = krzywe_rury(PM, lambda t: 2.5 + 5 * math.sin(math.pi * t) ** .6)[0]
S.path(dpm, fill='bg')
S.path(dpm, fill='musc', fop=.7, stroke='cc', sw=1.1, sop=.75)
S.path(smooth(PM[2:-2:6], False), stroke='cc', sw=.8, sop=.35, dash='7 3')
bryla(S, 'pn', smooth(U(PECH), True, .55), baza='soft3', ton='yel', t0=.12, t1=.6, glebia=5, kontur=1.5, rzut=(1.4, 2), blask=.5)
D = ''
for q in ([(6.4, -.4), (6.7, -.56), (6.98, -.4)], [(6.05, .15), (6.38, -.03), (6.78, .15)], [(5.75, .7), (6.08, .5), (6.5, .7)], [(5.4, 1.15), (5.7, .98), (6.0, 1.15)]):
    D += d_o(U(q))
S.path(D, stroke='yel', sw=1.3, sop=.8)
bryla(S, 'gk', smooth(U(GK), True), baza='soft4', ton='mix', t0=.08, t1=.45, glebia=8, kontur=0, blask=.4)
zraziki(S, W(U(GK)).buffer(-2), 34, 3.4, 'mix', .42, seed=5, sw=1)
S.uz('gk', stroke='cc', sw=1.8)
dpz = gs(gpz, 9)
S.path(dpz, fill='cc', fop=.1, attrs='transform="translate(1.6 2.6)"')
S.path(dpz, fill='bg')
S.path(dpz, fill='musc', fop=.88)
peczki4(S, gpz.difference(glu.buffer(1.6)).buffer(-.8), kat_do_linii(cr_pts(U(PZ + PZ[:1]), 6)), n=110, L=7, w=1.3, op=.3, seed=3, odst=3.7)
dlu = gs(glu, 9)
S.path(dlu, stroke='soft', sw=3)
S.path(dlu, fill='bg')
S.path(dlu, fill=S.radgrad('mo', .35, .3, .8, [(0, 'hi', .15), (.6, 'hi', .36), (1, 'yel', .32)]))
S.path(dlu, stroke='cc', sw=1, sop=.75)
S.path(dpz, stroke='cc', sw=1.8)
# cewka moczowa: tylko odcinek w gruczole i pod nim
CW = os_gesta(U([(3.2, 1.05), (3.3, 1.9), (3.42, 2.6), (3.35, 3.4), (3.05, 4.3), (2.7, 4.9)]))
przewod(S, CW, 4.6, 'soft3', blask=.8, cien=.12, obrys=1.1)
S.path(smooth(CW[::9] + [CW[-1]], False), stroke='yel', sw=1.1, sop=.7)

P3.spojenie(S, U)

# ================================================================ nasieniowód: część miedniczna, bańka, przewód wytryskowy
BAN = os_gesta([odc[4][-1]] + U([(5.58, -.2), (5.36, .35), (5.12, .9), (4.92, 1.32)]))
PW = os_gesta(U([(5.0, 1.15), (4.76, 1.62), (4.27, 2.17), (3.7, 2.62)]))
przewod(S, PW, 3.2, KOL[4], blask=.6, obrys=1.1)
S.circle(*U(3.62, 2.66), 2.7, fill=KOL[4], stroke='cc', sw=1.1)
szb = lambda t: 6.6 + 6.4 * math.sin(math.pi * min(1, t * 1.02)) ** .9 + .8 * math.sin(t * 30) * (1 if .12 < t < .9 else 0) - 2.8 * max(0, t - .6) / .4
C4 = odc[4] + BAN[1:]
q4 = arclen(odc[4])[-1] / arclen(C4)[-1]
przewod(S, C4, lambda t: W_N if t < q4 else szb((t - q4) / (1 - q4)), KOL[4], co=3)
D = ''
for t_, z in ((.2, 1), (.34, -1), (.47, 1), (.6, -1), (.72, 1)):
    p = point_at(BAN, arclen(BAN)[-1] * t_)
    D += 'M%s %sq%s %s %s %s' % (f(p[0] - 1.6 * z), f(p[1] - 1.8), f(2.6 * z), f(.6), f(2.4 * z), f(3.4))
S.path(D, stroke='cc', sw=1.1, sop=.4)
pierscien_(PG, 6.5, 12.5, -40, 'przod')

# wygaszenie u góry
P3.wygas(S, 'wg', 60, 28, 320, 46, 0, 48, 0, 72, a0=1, a1=0)

if BEZ:
    zapisz6(S)
    sys.exit()

# ================================================================ podpisy
S.text(12, 19, 'Nasieniowód', 14, 700)
S.text(368, 18, 'prawa połowa miednicy,', 11.5, 500, 'end', .8)
S.text(368, 32, 'od strony przyśrodkowej', 11.5, 500, 'end', .8)
S.text(12, 37, '← przód', 11.5, 500, op=.8)
S.text(368, 50, 'tył →', 11.5, 500, 'end', .8)


def L(q):
    return U([q])[0]


def na_osi(c, y):
    """punkt gęstej osi na wysokości y (jednostki rysunku), pierwszy od góry"""
    return min(c, key=lambda q: abs(q[1] - y))


pod(S, 8, 76, ['naczynia', 'nabrzuszne', 'dolne'], [(62, 72), (72, 72), na_osi(cr_pts(NA, 12), 80)])
pod(S, 8, 134, ['pierścień', 'pachwinowy', 'głęboki'], [(64, 130), (74, 130), (PG[0] - 8.2, PG[1] - 9.6)])
pod(S, 8, 187, ['pierścień', 'pachwinowy', 'powierz-', 'chowny'], [(64, 183), (74, 183), (PP[0] - 9.2, PP[1] - 8.6)])
pod(S, 8, 336, 'najądrze', [(61, 332), N(4, .45)])
S.text(*G(-.1, .35), 'jądro', 12.5, 650, 'middle')
S.text(*U(2.95, -1.4), ['pęcherz', 'moczowy'], 12.5, 650, 'middle')
pod(S, 372, 128, 'moczowód', [(309, 124), na_osi(MO, 124)], anchor='end')
pod(S, 372, 209, ['bańka', 'nasieniowodu'], [(332, 205), (296, 205), point_at(BAN, arclen(BAN)[-1] * .3)], anchor='end')
pod(S, 372, 251, ['pęcherzyk', 'nasienny'], [(310, 247), L((6.35, .55))], anchor='end')
pod(S, 372, 293, ['przewód', 'wytryskowy'], [(318, 289), (306, 288), point_at(PW, arclen(PW)[-1] * .36)], anchor='end')
pod(S, 372, 333, ['gruczoł', 'krokowy'], [(323, 329), (312, 328), L((4.35, 2.95))], anchor='end')
pod(S, 372, 373, 'cewka moczowa', [(282, 369), (272, 366), CW[-6]], anchor='end')
pod(S, 196, 396, 'spojenie łonowe', [(208, 384), L((1.15, 1.5))])


def nr(x, y, n, kol):
    S.num(x, y, n, r=7.8, fill='bg')
    S.circle(x, y, 7.8, fill=kol, fop=.32)


def zg(x, y, n):
    S.num(x, y, n, r=7.8, fill='hi', size=11.5)


nr(*U(-.02, 6.6), 1, KOL[1])
nr(*U(-1.05, .75), 2, KOL[2])
nr(*U(-.95, -2.55), 3, KOL[3])
nr(*U(4.35, -4.3), 4, KOL[4])
S.leader([(172, 412), point_at(odc[1], 5)], r=1.8)
zg(172, 412, 'I')
zg(*U(2.35, -6.6), 'II')
zg(*U(6.25, -3.42), 'III')

# ================================================================ legenda
Y = 445
S.path('M10 %sL370 %s' % (Y - 13, Y - 13), stroke='cc', sw=1, sop=.22)
CZ = [('część jądrowa', 'wężowata, przy najądrzu'), ('część powrózkowa', 'w tylnej części powrózka'), ('część pachwinowa', 'przez kanał pachwinowy'), ('część miedniczna', 'ok. 15 cm, po ścianie bocznej miednicy')]
for i, (a, b) in enumerate(CZ):
    y = Y + 18 * i
    nr(16, y, i + 1, KOL[i + 1])
    S.text(30, y + 4.3, a, 12.5, 650)
    S.text(140, y + 4.3, b, 11.5, 500, op=.85)
S.path(bracket_v(279, Y - 6, Y + 24, 'right', 6), stroke='cc', sw=1.2, sop=.7)
S.text(286, Y + 7, ['odcinek', 'zewnątrzbrzuszny'], 11.5, 500, op=.85, lh=13)
Y2 = Y + 18 * 4 + 6
S.path('M10 %sL370 %s' % (Y2 - 12, Y2 - 12), stroke='cc', sw=1, sop=.22)
for i, (a, b) in enumerate((('I', 'koniec ogona najądrza'), ('II', 'pierścień pachwinowy głęboki'), ('III', 'odejście od ściany bocznej ku pęcherzowi'))):
    y = Y2 + 18 * i
    zg(16, y, a)
    S.text(30, y + 4.3, 'zgięcie ' + ('pierwsze', 'drugie', 'trzecie')[i], 12.5, 650)
    S.text(140, y + 4.3, b, 11.5, 500, op=.85)
print('dół', Y2 + 36 + 14, 'szer', [round(szer(b, 11.5, 500)) for _, b in CZ])
zapisz6(S)
