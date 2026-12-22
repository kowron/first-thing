# Warga dolna w przekroju strzałkowym: przód (skóra) po lewej, jama ustna po prawej
from _T15_wspolne import *
from _T15_wspolne import _dec, _al
import _K5_wspolne as K5
import _K3_wspolne as K3
from _K3_wspolne import zraziki_gruczolu, zraz_d
import random
NAP = 'bez' not in sys.argv
H_ = 566
S = Svg('warga-przekroj', H_, 'Przekrój strzałkowy wargi dolnej: skóra, czerwień i błona śluzowa, mięsień okrężny ust, gruczoły wargowe, tętnica i żyła wargowa')
rnd = random.Random(11)

# ================= powierzchnia: skóra → czerwień → błona śluzowa → sklepienie → dziąsło =================
SKORA = [(94, 414), (103, 397), (116, 377), (123, 357), (122, 336), (115, 311), (106, 285), (97, 258), (88, 232), (78, 210), (70, 193)]
CZERW = [(63.5, 171), (65, 147), (76, 121), (95, 98), (121, 79), (151, 69), (181, 68), (205, 76)]
SLUZ_ = [(227, 95), (241, 123), (249, 158), (252.5, 200), (254, 250), (254, 300), (254, 338), (255.5, 357), (261, 370), (272, 376.5), (283, 371.5), (288.5, 358)]
DZ = [(290.5, 335), (290.5, 305), (288.5, 280), (288.5, 258), (291.5, 241), (298, 229.5), (308, 222)]
G_ = cr_pts(SKORA + CZERW + SLUZ_ + DZ, 14)
POW = resample(G_, 1.5)
AL = arclen(POW)
LN = LineString(POW)
s_cz, s_sl, s_dz, s_k = (LN.project(Point(p)) for p in (SKORA[-1], CZERW[-1], (288.5, 358), DZ[-1]))
NRM = normals(POW)                       # sprawdzimy znak: do wnętrza tkanki
WEW = [(311, 232), (308.5, 246), (306.5, 262), (306, 300), (305, 340), (304, 380), (303, 414)]     # granica dziąsła z kością
TK = Polygon(POW + cr_pts(WEW, 8)).buffer(0)
ZN = 1 if TK.contains(Point(POW[60][0] + NRM[60][0] * 4, POW[60][1] + NRM[60][1] * 4)) else -1


def par(s):
    """(najmniejsza grubość nabłonka, wysokość brodawek, okres, wykładnik) – z łagodnymi przejściami"""
    P_ = [(-9, 4.0, 1.5), (s_cz - 6, 4.0, 1.7), (s_cz + 9, 3.6, 9.6), (s_sl - 10, 3.8, 9.6), (s_sl + 14, 6, 3.6), (s_dz - 16, 6, 3.0), (s_dz + 12, 5.6, 5.4), (s_k - 26, 5.4, 4.6), (s_k, 2.2, .6)]
    x = [q[0] for q in P_]
    return np.interp(s, x, [q[1] for q in P_]), np.interp(s, x, [q[2] for q in P_])


OKR = 9.4
WN, BROD = [], []
for p, n, s in zip(POW, NRM, AL):
    b, a = par(s)
    fi = math.pi * s / OKR
    d = b + a * (1 - abs(math.cos(fi)) ** 1.5)          # nad brodawką nabłonek cienki, między nimi sople
    WN.append((p[0] + ZN * n[0] * d, p[1] + ZN * n[1] * d))
wew = Polygon(WN + cr_pts(WEW, 8)).buffer(0)              # tkanka łączna pod nabłonkiem
wew = max(wew.geoms, key=lambda q: q.area) if hasattr(wew, 'geoms') else wew


def na(s, d=0):
    """punkt w odległości d w głąb od powierzchni w miejscu s; oraz normalna do wnętrza"""
    i = min(range(len(AL)), key=lambda j: abs(AL[j] - s))
    return (POW[i][0] + ZN * NRM[i][0] * d, POW[i][1] + ZN * NRM[i][1] * d), (ZN * NRM[i][0], ZN * NRM[i][1])


def s_od_y(y, od, do):
    """długość łuku, w której powierzchnia ma dane y (między od a do)"""
    return min((abs(p[1] - y), s) for p, s in zip(POW, AL) if od <= s <= do)[1]


# ================= mięsień okrężny ust =================
MO = [(192, 412), (192, 380), (192, 340), (194, 300), (195, 258), (192, 215), (184, 174), (167, 143), (141, 127), (115, 133), (97, 153), (86, 177)]
MW = [19, 20.5, 21.5, 22, 22, 23, 25, 25.5, 22.5, 17.5, 12.5, 6.5]
_kn = arclen(MO)
mo_c = cr_pts(MO, 12)
_kc = arclen(mo_c)
MIE = vtube(mo_c, lambda s, t: 2 * float(np.interp(t * _kn[-1], _kn, MW)), 1.5)[0].buffer(-2).buffer(2)
# włókna promieniste
RAD = [[(99, 229), (110, 190), (127, 137), (143, 92)], [(108, 258), (134, 203), (160, 138), (172, 89)], [(119, 291), (155, 232), (187, 152), (197, 97)]]
RADG = [LineString(cr_pts(r, 10)) for r in RAD]
# gruczoły wargowe: (x, y, r); 2. i 4. wpuklone w mięsień
GL = [(230, 222, 11.5), (223.5, 251, 12.5), (231, 281, 11.5), (222.5, 309, 12.5), (231, 338, 11), (227, 364, 10.5)]
GLG = []
for i, (x, y, r) in enumerate(GL):
    g = unary_union([Point(x + r * .5 * math.cos(a), y + r * .5 * math.sin(a)).buffer(r * rnd.uniform(.5, .62)) for a in [k * 2 * math.pi / 5 + i for k in range(5)]] + [Point(x, y).buffer(r * .6)])
    GLG.append(g)
TET, ZYL = (229.5, 187), (211, 119)
pecz_pole = MIE.difference(unary_union([r.buffer(3.6) for r in RADG] + [g.buffer(2.2) for g in GLG]))
PE = []
for i, g in enumerate(pecz_pole.geoms if hasattr(pecz_pole, 'geoms') else [pecz_pole]):
    if g.area > 30:
        PE += zraziki_gruczolu(g, lambda x, y, r: r.uniform(11.5, 15.5), seed=5 + i, szpara=1.05, zaokr=2.0)
PE = [g for g in PE if g.area > 16]
K5.R.f = f

# ================= RYSUNEK =================
# szczelina przedsionka
prz = Polygon([p for p in POW if s_od_y(130, s_sl, s_dz) <= LN.project(Point(p)) <= s_k] + [(308, 200), (303, 170), (304, 130)]).buffer(0)
gz = S.lingrad('prz', 0, 126, 0, 215, [(0, 'hi', 0), (1, 'hi', .42)], 'userSpaceOnUse')
S.path(polyline(_dec(list(prz.exterior.coords), .3)) + 'Z', fill=gz)
# ---- tło: kość żuchwy i siekacz (blado)
ZAB = [(319, 107), (314, 117), (308, 140), (304, 168), (303, 195), (306, 213), (311, 228), (314, 252), (317, 290), (322, 330), (329, 370), (336, 398), (341, 408),
       (346, 400), (355, 370), (364, 330), (371, 290), (377, 245), (381, 222), (381, 205), (368, 184), (350, 155), (335, 127), (326, 109)]
zab = K5.W(ZAB, 8)
kosc = Polygon(cr_pts(WEW[1:], 8) + [(384, 414), (384, 243), (377, 243), (314, 243)]).buffer(0).difference(zab.buffer(2.6))
S.g('style="opacity:.62"')
K5.kosc(S, kosc, 'kosc', seed=3, r=2.3, gest=.8, kora=4, kontur=1.3)
uZ = uzyj(S, 'zab', smooth(rzadko(list(zab.exterior.coords)[:-1], 15, 24, 1.2), True))
uZ(fill='bg')
uZ(fill='soft3', fop=.7)
S.add('<g %s>' % uZ.clip)
szk = Polygon(cr_pts([(300, 214), (309, 208), (314, 180), (318, 150), (322, 128), (330, 130), (342, 158), (358, 186), (371, 204), (390, 212)], 6) + [(390, 90), (296, 90)])
S.path(polyline(_dec(list(szk.exterior.coords), .3)) + 'Z', fill='bg')
S.path(polyline(_dec(list(szk.exterior.coords), .3)) + 'Z', fill='ven', fop=.13, stroke='cc', sw=.9, sop=.4)
S.path(smooth([(336, 396), (339, 330), (341, 260), (339, 222), (334, 196), (331, 178), (337, 190), (346, 208), (352, 232), (350, 270), (347, 330), (342, 396)], True), fill='musc', fop=.35, stroke='cc', sw=.8, sop=.3)
S.eg()
uZ(stroke='cc', sw=1.5)
S.eg()

# ---- tkanka: podkład (podskórna / podśluzowa), skóra właściwa i blaszka właściwa, nabłonek
dt = smooth(rzadko_otw(POW, 11, 17, 1.5)) + 'L' + polyline(_dec(cr_pts(WEW, 8), .2))[1:] + 'Z'
uT = uzyj(S, 'tk', dt)
cien_rzucony(S, uT, 1.6, 2.6, 2.2, .14)
uT(fill='bg')
uT(fill='soft3', fop=.42)
S.add('<g %s>' % uT.clip)
# skóra właściwa i jej przedłużenie – pas pod nabłonkiem; na dziąśle sięga aż do kości
gl_ = [(p[0] + ZN * n[0] * np.interp(s, [0, s_cz, s_sl, s_dz - 6, s_dz + 20, s_k], [20, 20, 20, 17, 30, 30]), p[1] + ZN * n[1] * np.interp(s, [0, s_cz, s_sl, s_dz - 6, s_dz + 20, s_k], [20, 20, 20, 17, 30, 30])) for p, n, s in zip(POW, NRM, AL)]
glab = Polygon(gl_ + [(330, 420), (94, 420)]).buffer(0)
pas = TK.difference(glab).buffer(0)
S.path(polyline(_dec(gl_, .3)), stroke='none')
for k, o in (('soft', .95), ('musc', .17)):
    S.path(K5.D(pas, .35), fill=k, fop=o)
# włókienka tkanki łącznej
D_ = ''
for _ in range(150):
    x, y = rnd.uniform(100, 250), rnd.uniform(85, 400)
    p = Point(x, y)
    if not glab.contains(p.buffer(4)) or MIE.buffer(5).contains(p) or any(g.buffer(3).contains(p) for g in GLG):
        continue
    s = LN.project(p)
    _, n = na(s)
    t = (-n[1], n[0])
    L_, w = rnd.uniform(6, 11), rnd.uniform(-1.6, 1.6)
    D_ += 'M%sQ%s %s' % (P((x - t[0] * L_, y - t[1] * L_)), P((x + n[0] * w * 2, y + n[1] * w * 2)), P((x + t[0] * L_, y + t[1] * L_)))
S.path(D_, stroke='yel', sw=.8, sop=.4)
# płatki tłuszczu w tkance podskórnej z przodu
TL = glab.difference(MIE.buffer(3)).intersection(Polygon([(96, 236), (120, 214), (168, 214), (176, 410), (100, 410)]))
TL = TL.difference(unary_union([r.buffer(4) for r in RADG]))
tl = []
for (x, y, r) in K3.poisson(TL.buffer(-3), lambda x, y, r: r.choice([6.5, 8, 9.5]), 4, 2500):
    if math.sin(x * .16 + 1) + math.cos(y * .09 + x * .05) > -.15:
        tl.append(Point(x, y).buffer(r * .44, 3))
S.path(zraz_d(tl), fill='hi', fop=.2, stroke='yel', sw=.8, sop=.45)
# ---- mięsień: pęczki przecięte poprzecznie
S.path(K5.D(MIE.buffer(1.2), .4), fill='soft', fop=.75)
dp = zraz_d(PE)
S.path(dp, fill='musc', stroke='cc', sw=.9, sop=.6)
kr, js = '', ''
for g in PE:
    q = g.buffer(-1.7)
    if q.is_empty:
        continue
    x0, y0, x1, y1 = q.bounds
    n = max(2, int(g.area / 24))
    for _ in range(n * 4):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if q.contains(Point(x, y)):
            kr += 'M%s %sh.01' % (f(x), f(y))
            n -= 1
            if not n:
                break
    c = g.centroid
    e = math.sqrt(g.area / math.pi)
    js += 'M%sQ%s %s' % (P((c.x - e * .62, c.y + e * .1)), P((c.x - e * .55, c.y - e * .55)), P((c.x + e * .1, c.y - e * .64)))
S.path(kr, stroke='cc', sw=1.5, sop=.3)
S.path(js, stroke='bg', sw=1.2, sop=.4)
# ---- włókna promieniste: cienkie, lekko faliste pasemka rozchodzące się na końcach
D1, D2 = '', ''
for k, r in enumerate(RADG):
    c = _dec(list(r.coords), .5)
    c = resample(list(r.coords), 4)
    N_ = normals(c)
    m = len(c)
    for o in (-1.5, -.5, .5, 1.5):
        q = []
        for i, (p, n) in enumerate(zip(c, N_)):
            t = i / (m - 1)
            w = 1.25 + 3.2 * max(0, .16 - t) / .16 + 3.0 * max(0, t - .86) / .14
            q.append((p[0] + n[0] * (o * w + .5 * math.sin(i * .9 + k + o)), p[1] + n[1] * (o * w + .5 * math.sin(i * .9 + k + o))))
        a = rnd.randint(0, 1)
        q = q[a:len(q) - rnd.randint(0, 1)]
        D1 += smooth(q[::2] + ([q[-1]] if (len(q) - 1) % 2 else []))
S.path(D1, stroke='cc', sw=2.5, sop=.62)
S.path(D1, stroke='musc', sw=1.7)
S.path(D1, stroke='bg', sw=.5, sop=.45)
# ---- nabłonek na całej powierzchni
uW = polyline(_dec(WN, .22))
nabl = polyline(_dec(POW, .15)) + 'L' + polyline(_dec(WN[::-1], .22))[1:] + 'Z'


def odcinek(a, b, kolory, nm):
    i = [k for k, s in enumerate(AL) if a - .8 <= s <= b + .8]
    d = polyline(_dec(POW[i[0]:i[-1] + 1], .15)) + 'L' + polyline(_dec(WN[i[0]:i[-1] + 1][::-1], .2))[1:] + 'Z'
    for k, o in kolory:
        S.path(d, fill=k, fop=o if o < 1 else None)
    return WN[i[0]:i[-1] + 1]


odcinek(0, s_cz, (('soft', 1), ('musc', .42)), 'n1')
odcinek(s_cz, s_sl, (('bg', 1), ('art', .72)), 'n2')
odcinek(s_sl, s_dz, (('bg', 1), ('musc', .62)), 'n3')
odcinek(s_dz, s_k, (('bg', 1), ('musc', .8), ('art', .15)), 'n4')
S.path(polyline(_dec(WN, .2)), stroke='cc', sw=.9, sop=.55)
# naczyńka w brodawkach czerwieni
PT, PZ = '', ''
k = int(s_cz / OKR) + 1
while k * OKR < s_sl - 4:
    s = k * OKR
    if s > s_cz + 5:
        (a, b), n = na(s, 5.4)
        t = (-n[1], n[0])
        u = [(a + n[0] * q + t[0] * w, b + n[1] * q + t[1] * w) for q, w in ((15, -2.2), (9, -1.15), (3, -1.05), (0, 0), (3, 1.05), (9, 1.15), (15, 2.2))]
        PT += smooth(u[:4])
        PZ += smooth(u[3:])
    k += 1
S.path(PT, stroke='art', sw=1.1)
S.path(PZ, stroke='ven', sw=1.1)
# ---- gruczoł potowy: kłębek w tkance podskórnej, kręty przewód do powierzchni skóry
sx, (x, y) = s_od_y(343, 0, s_cz), (153, 353)
(a, b), n = na(sx, 0)
# w przekroju kłębek widać jako skupisko poprzecznie i skośnie przeciętych cewek
pr = [(a, b)] + [(a + (x - 7 - a) * i / 6, b + (y - 3 - b) * i / 6 + 1.7 * (-1) ** i) for i in range(1, 7)]
q = smooth(_dec(cr_pts(pr, 6), .12))
S.path(q, stroke='cc', sw=4, sop=.8)
S.path(q, stroke='soft4', sw=2.6)
for dx, dy, rx, ry, rot in ((-7.6, -2.6, 4, 3.2, 20), (-1.6, -7.4, 4.6, 3.1, -14), (5.4, -5.2, 3.3, 3.6, 0), (-6.6, 4.6, 3.3, 4.2, -30), (0.2, .2, 4.0, 3.5, 40), (7.6, 1.8, 3.1, 4.3, 10), (-.4, 7.6, 4.4, 3.2, 10), (6.4, 8.0, 3.2, 2.8, 0)):
    S.ellipse(x + dx, y + dy, rx, ry, fill='bg', rot=rot)
    S.ellipse(x + dx, y + dy, rx, ry, fill='soft4', stroke='cc', sw=1, sop=.8, rot=rot)
    S.ellipse(x + dx, y + dy, rx * .34, ry * .34, fill='mix', fop=.75, rot=rot)
# ---- gruczoły wargowe
for i, ((x, y, r), g) in enumerate(zip(GL, GLG)):
    s = s_od_y(y - 5, s_sl, s_dz)
    (a, b), n = na(s, -.5)
    c = cr_pts([(x + r * .4, y - 1), ((x + a) / 2 + 2, y - 2.5), (a, b)], 8)
    S.path(polyline(_dec(c, .1)), stroke='cc', sw=4, sop=.7)
    S.path(polyline(_dec(c, .1)), stroke='bg', sw=2.5)
    S.path(K5.gladka(g.buffer(.6), 4), fill='bg', stroke='cc', sw=1.2, sop=.85)
    ac = zraziki_gruczolu(g, lambda x, y, q: q.uniform(6, 7.4), seed=20 + i, szpara=.35, zaokr=1.4)
    S.path(zraz_d(ac), fill='oth', fop=.42, stroke='cc', sw=.75, sop=.5)
    S.path(''.join('M%s %sh.01' % (f(q.centroid.x), f(q.centroid.y)) for q in ac), stroke='bg', sw=2, sop=.85)
# ---- włosy z gruczołami łojowymi
WLOS = []
for y in (243, 280, 317):
    s = s_od_y(y, 0, s_cz)
    (a, b), n = na(s, 0)
    kie = (n[0] * .86 - .1, n[1] * .86 - .52)
    L_ = math.hypot(*kie)
    kie = (kie[0] / L_, kie[1] / L_)
    pp = lambda q, w=0, a=a, b=b, kie=kie: (a + kie[0] * q - kie[1] * w, b + kie[1] * q + kie[0] * w)
    osn = [pp(-1), pp(10), pp(20, -.6), pp(30, -2)]
    c = cr_pts(osn, 6)
    # gruczoł łojowy
    for (q, w, r) in ((13, 7.2, 4.4), (18.5, 8.2, 3.9), (15.5, 11.6, 3.8)):
        S.circle(*pp(q, w), r, fill='bg', stroke='cc', sw=1, sop=.8)
    for (q, w, r) in ((13, 7.2, 4.4), (18.5, 8.2, 3.9), (15.5, 11.6, 3.8), (11, 4, 2.5)):
        S.circle(*pp(q, w), r - .3, fill='bg')
        S.circle(*pp(q, w), r - .3, fill='hi', fop=.75)
    S.path(''.join('M%sh.01' % P(pp(q, w)) for q, w in ((13, 7.2), (18.5, 8.2), (15.5, 11.6))), stroke='yel', sw=2, sop=.7)
    S.path(polyline(_dec(c, .1)), stroke='cc', sw=6.6, sop=.8)
    S.circle(*c[-1], 4.6, fill='cc', fop=.8)
    S.path(polyline(_dec(c, .1)), stroke='soft', sw=5)
    S.path(polyline(_dec(c, .1)), stroke='musc', sw=5, sop=.5)
    S.circle(*c[-1], 3.8, fill='musc')
    WLOS.append((c, pp))
S.eg()
# ---- naczynia
x, y = ZYL
S.ellipse(x, y, 9.4, 7.2, fill='ven', stroke='cc', sw=1.3, rot=38)
S.ellipse(x, y, 6.6, 4.6, fill='bg', fop=.62, rot=38)
x, y = TET
S.circle(x, y, 9, fill='art', stroke='cc', sw=1.3)
S.circle(x, y, 4.6, fill='bg', fop=.72)
S.path('M%sA6.8 6.8 0 0 1 %s' % (P((x - 6.6, y + 1.6)), P((x - 1, y - 6.7))), stroke='bg', sw=1.2, sop=.6)
# ---- kontur powierzchni i wilgotny błysk na błonie śluzowej
dk = smooth(rzadko_otw(POW, 11, 17, 1.5))


def kont(a, b, kolor):
    i = [k for k, q in enumerate(AL) if a <= q <= b]
    d = smooth(rzadko_otw(POW[i[0]:i[-1] + 1], 11, 17, 1.5))
    S.path(d, stroke='cc', sw=5.4)
    S.path(d, stroke=kolor, sw=3)


# trzy części wargi: barwny kontur
S.path(dk, stroke='cc', sw=2)
kont(0, s_cz - 1.6, 'yel')
kont(s_sl + 1.6, s_dz - 32, 'mix')
kont(s_cz + 1.6, s_sl - 1.6, 'art')
i0, i1 = (min(range(len(AL)), key=lambda j: abs(AL[j] - s)) for s in (s_sl + 14, s_dz - 40))
S.path(smooth(_dec([(p[0] + ZN * n[0] * 5, p[1] + ZN * n[1] * 5) for p, n in zip(POW, NRM)][i0:i1:6], .1)), stroke='bg', sw=1.7, sop=.75, dash='26 5 9 6')
# ---- włosy (łodygi) na wierzchu
for c, pp in WLOS:
    d = cr_pts([c[-1], pp(20, -.6), pp(8), pp(0), pp(-12, 1), pp(-25, 5)], 6)
    S.path(tasma(d, [1.1 - .85 * max(0, i / len(d) - .45) for i in range(len(d))], .08), fill='cc')
# ---- wygaszenie dołu i prawego brzegu
S.rect(60, 384, 330, 40, fill=S.lingrad('zd', 0, 384, 0, 413, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.rect(334, 90, 48, 328, fill=S.lingrad('zp', 334, 0, 376, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T15_warga_napisy.py'), encoding='utf-8').read())
zapis3(S, 'final' in sys.argv)
