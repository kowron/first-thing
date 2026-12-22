import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *

H = 432
S = Rys('jajnik-jajowod', H, 'Prawy jajowód i jajnik widziane od tyłu, więzadło szerokie rozpostarte: części jajowodu i umocowanie jajnika')
BEZ = '--bez' in sys.argv
U = Uklad(27, 122, 25)          # cm; 0,0 = szczyt dna macicy w linii pośrodkowej


def pg(pts, n=8):
    return Polygon(cr_pts(pts, n, True)).buffer(0)


# ================================================================ osie
WC = [U(1.3, 1.06), U(1.62, .95), U(1.98, .86)]                                    # część maciczna (światło)
CIE = [U(1.9, .885), (92, 141), (112, 137), (134, 133.5), (154, 131)]               # cieśń
BAN = [(166, 128.5), (184, 120), (202, 122), (221, 135), (241, 135), (259, 118), (279, 105), (302, 105), (321, 118), (331, 139), (327, 162)]
LEJ = [(320, 179), (313.5, 192), (309, 202)]
OS = cr_pts(CIE + BAN + LEJ, 12)
Ls = arclen(OS)
LT = Ls[-1]


def s_x(p):
    """długość łuku najbliższa punktowi p"""
    i = min(range(len(OS)), key=lambda k: (OS[k][0] - p[0]) ** 2 + (OS[k][1] - p[1]) ** 2)
    return Ls[i]


s_ci, s_bk = s_x((160, 130)), s_x((327, 162))


def gl(x):
    x = max(0, min(1, x))
    return x * x * (3 - 2 * x)


def W_z(s, u=None):
    """szerokość zewnętrzna: cieśń 9, bańka narasta do 22 z lekkimi wypukleniami, lejek rozwiera się"""
    w = 9 + 8 * gl((s - s_ci + 14) / 34) + 5 * gl((s - s_ci) / (s_bk - s_ci))
    if s > s_ci:
        w += 1.3 * math.sin((s - s_ci) * .115) * gl((s - s_ci) / 40)
    w += 26 * gl((s - s_bk) / (LT - s_bk)) ** 1.35
    return w


def W_s(s, u=None):
    """szerokość światła"""
    return 2.4 + 12.6 * gl((s - s_ci + 10) / 34) + 4.6 * gl((s - s_ci) / (s_bk - s_ci)) + (1.3 * math.sin((s - s_ci) * .115) * gl((s - s_ci) / 40) if s > s_ci else 0)


g_jaj, brz_l, brz_p, ospt, osS = vtube(OS, W_z, 1.5)

# ---------------------------------------------------------------- jajnik
OX, OY, OR = 211, 226, math.radians(-9)


def O(a, b):
    """układ jajnika: a wzdłuż długiej osi (-1 koniec maciczny, 1 jajowodowy), b: -1 brzeg krezkowy, 1 brzeg wolny"""
    x, y = 47 * a, 24.5 * b
    return (OX + x * math.cos(OR) - y * math.sin(OR), OY + x * math.sin(OR) + y * math.cos(OR))


JAN = [O(*p) for p in ((-1.04, .02), (-.95, -.36), (-.7, -.68), (-.35, -.83), (.1, -.88), (.52, -.86), (.84, -.66), (1.0, -.16), (.98, .3), (.78, .74), (.42, 1.02), (0, 1.08), (-.44, .94), (-.8, .58), (-.98, .26))]

# ================================================================ więzadło szerokie
brzeg_dol = [p for p in brz_l] if brz_l[len(brz_l) // 2][1] > brz_p[len(brz_p) // 2][1] else [p for p in brz_p]
k_lej = min(range(len(ospt)), key=lambda k: abs(osS[k] - (s_bk + 8)))
dol = brzeg_dol[:k_lej]
MAC_B = [U(1.98, 1.2), U(1.95, 1.8), U(1.72, 2.5), U(1.4, 3.2), U(1.12, 3.85), U(.98, 4.5)]
szer_ = [U(.98, 4.5), U(1.0, 5.4), U(1.05, 8.6), (372, 337), (372, 262), (352, 262), (318, 262), (292, 246), (270, 224)]
wsz = Polygon([p for p in dol[::3]] + [(296, 196), (280, 208), (262, 219), (270, 236), (292, 256), (318, 266), (346, 258), (374, 236), (374, 345), (150, 345), (104, 322), (74, 290), (58, 262), (52, 246)] + MAC_B[::-1]).buffer(0)
S.path(gd(wsz, .3), fill=S.lingrad('ws', 0, 140, 0, 318, [(0, 'teal', .15), (.45, 'teal', .3), (.72, 'teal', .24), (1, 'teal', 0)], 'userSpaceOnUse'))


# łagodne zmarszczki więzadła
S.path(''.join(d_o(q) for q in ([(84, 212), (110, 246), (150, 268)], [(80, 246), (104, 276), (146, 296)], [(196, 262), (232, 280), (276, 282)], [(170, 282), (214, 298), (262, 300)], [(290, 288), (320, 292), (350, 284)])), stroke='teal', sw=1.2, sop=.28)

# ================================================================ więzadło wieszadłowe: fałd otrzewnej z naczyniami
WG = [(254, 214), (268, 230), (289, 242), (316, 246), (344, 235), (380, 206)]
WD = [(248, 238), (262, 255), (287, 270), (320, 276), (354, 265), (386, 242)]
gw = Polygon(cr_pts(WG, 10) + cr_pts(WD, 10)[::-1]).buffer(0)
S.path(gd(gw), fill='cc', fop=.07, attrs='transform="translate(1.5 4)"')
S.path(gd(gw), fill='bg')
S.path(gd(gw), fill='teal', fop=.2)
sr_ = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(cr_pts(WG, 10), cr_pts(WD, 10))][::-1]
zy = [(p[0], p[1] + 3.6) for p in sr_][::6] + [O(.93, .1)]
te = [(p[0], p[1] - 3.4) for p in sr_][::6] + [O(.93, -.1)]
rysuj_rurki(S, [(zy, 5.6, 4.2)], 'ven', obrys=1.4)
rysuj_rurki(S, [(te, 4.2, 3.2)], 'art', obrys=1.4)
S.path(gd(gw), fill='bg', fop=.34)
S.path(gd(gw), fill='teal', fop=.15)
S.path(smooth([(p[0], p[1] - 9) for p in sr_][8:-14:6], False) + smooth([(p[0] , p[1] + 10) for p in sr_][8:-20:6], False), stroke='teal', sw=1, sop=.5)
for q in (WG, WD):
    S.path(d_o(q), stroke='teal', sw=2.2)

# ================================================================ więzadło właściwe jajnika: okrągły powrózek pod blaszką tylną
WW = [(68, 150), (84, 168), (107, 190), (134, 210), O(-.93, .08)]
g_ww = vtube(cr_pts(WW, 10), lambda s_, u: 8.6 + 6 * max(0, 1 - u * 5) ** 2 + 3 * max(0, u * 6 - 5) ** 2)[0]
bryla(S, 'ww', gd(g_ww), baza='bone', ton='musc', t0=.16, t1=.6, glebia=6, kontur=0, rzut=(1.6, 2.8), blask=.5)
cw = cr_pts(WW, 10)
S.path(''.join(smooth(offset_poly(cw, o)[3:-3:6], False) for o in (-2.6, -.4, 2)), stroke='cc', sw=.8, sop=.26, dash='14 4')
S.path(gd(g_ww), fill='teal', fop=.07)
S.uz('ww', stroke='cc', sw=1.5)

# ================================================================ krezka jajnika: krótki fałd wzdłuż całego brzegu krezkowego
KG = [O(-1.12, -.3), O(-.98, -.86), O(-.6, -1.2), O(-.1, -1.33), O(.45, -1.3), O(.9, -1.0), O(1.1, -.45)]
KD = [O(-.96, .1), O(-.86, -.45), O(-.5, -.7), O(0, -.78), O(.5, -.76), O(.84, -.5), O(.98, 0)]
gk = Polygon(cr_pts(KG, 8) + cr_pts(KD, 8)[::-1]).buffer(0)
S.path(gd(gk), fill='bg')
S.path(gd(gk), fill='teal', fop=.42)
D = ''
a_, b_ = cr_pts(KG, 8), cr_pts(KD, 8)
for k in range(5, len(a_) - 3, 5):
    D += 'M%s %sL%s %s' % (f(a_[k][0]), f(a_[k][1]), f(b_[k][0]), f(b_[k][1]))
S.path(D, stroke='teal', sw=1, sop=.35)
S.path(d_o(KG), stroke='teal', sw=2.4)

# ================================================================ jajnik
rnd = random.Random(5)
gj = pg(JAN)
rk = resample(cr_pts(JAN, 10, True), 2.2)
nj = normals(rk)
z_ = 1 if not Polygon(rk).contains(Point(rk[5][0] + nj[5][0] * 2, rk[5][1] + nj[5][1] * 2)) else -1
As = arclen(rk)
guz = []
for p, n, q in zip(rk, nj, As):
    h = (.62 * math.sin(q * .17 + .5) + .4 * math.sin(q * .29 + 2)) * (.15 if p[1] - OY < -9 else 1)
    guz.append((p[0] + z_ * n[0] * h, p[1] + z_ * n[1] * h))
gj = Polygon(guz).buffer(0)
dj = smooth(guz[:-1:3], True)
bryla(S, 'jk', dj, baza='soft', ton='mix', t0=.2, t1=.62, glebia=13, kontur=0, rzut=(2, 3.4), blask=.38)
S.uz('jk', fill='musc', fop=.12)
# łagodne wyniosłości i blizny
S.wyt('jk')
for a, b, r, o in ((-.5, .08, 9, 1), (.3, .52, 9.5, 1), (.16, -.34, 7, .8), (-.12, .55, 6, .7), (.66, .02, 7.5, .9)):
    x, y = O(a, b)
    S.circle(x, y, r, fill=S.radgrad('g%d' % int(100 * (a + 1)), .36, .32, .62, [(0, 'bg', round(.5 * o, 2)), (.6, 'bg', round(.14 * o, 2)), (1, 'mix', round(.2 * o, 2))]))
D = ''
for a, b, k, z in ((-.74, .24, 1, 1), (-.2, .1, 1.3, -1), (.46, .16, 1.1, 1), (.02, .88, 1, 1), (.62, .62, 1, -1), (-.28, -.5, 1.1, 1), (.52, -.5, .9, -1), (-.5, .62, .9, -1)):
    x, y = O(a, b)
    D += 'M%s %sq%s %s %s %s' % (f(x - 4.5 * k), f(y), f(4 * k), f(-2.4 * k * z), f(9 * k), f(-1.2))
S.path(D, stroke='mix', sw=1.1, sop=.45)
S.eg()
S.uz('jk', stroke='cc', sw=1.9)

# ================================================================ macica w przekroju czołowym (kształt jak w rycinie macica-czesci)
PR = [(0, -.08), (.75, 0), (1.42, .28), (1.86, .72), (2.03, 1.2), (1.95, 1.8), (1.72, 2.5), (1.4, 3.2), (1.12, 3.85), (.98, 4.5), (1.0, 5.1), (1.04, 6.2)]
JP = [(0, 1.36), (.55, 1.27), (1.02, 1.12), (1.3, 1.0), (1.62, .915), (2.0, .85), (2.0, .9), (1.62, .98), (1.3, 1.1), (1.02, 1.3), (.72, 1.65), (.48, 2.15), (.31, 2.8), (.2, 3.5), (.13, 4.2), (.12, 4.85), (.15, 6.2)]
lus = lambda pr: [(x, y) for x, y in pr] + [(-x, y) for x, y in pr[::-1] if abs(x) > .001]
OBR, JAMA = U(lus(PR)), U(lus(JP))
pm, pj = pg(OBR), pg(JAMA)
rama = Polygon([(8, 90), (120, 90), (120, 284), (8, 284)])
S.g('mask="url(#%s)"' % S.id('mm'))
S.defs.append('<linearGradient id="%s" x1="0" y1="226" x2="0" y2="270" gradientUnits="userSpaceOnUse"><stop offset="0" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:1"/><stop offset="1" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:0"/></linearGradient>'
              '<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="80" width="130" height="210"><rect x="8" y="80" width="122" height="210" style="fill:url(#%s)"/></mask>' % (S.id('mg'), S.id('mm'), S.id('mg')))
dm = gd(pm, .15)
S.path(dm, fill='cc', fop=.13, attrs='transform="translate(2 3)"')
S.path(dm, fill='bg')
S.path(dm, fill='musc', fop=.8)
S.path(dm, fill=S.radgrad('mc-g', 40, 122, 120, [(0, 'bg', .28), (.35, 'musc', .05), (1, 'musc', .7)], units='userSpaceOnUse'))
sciana = pm.difference(pj.buffer(6)).buffer(-1.6).intersection(rama)
kt = kat_do_linii(cr_pts(OBR + OBR[:1], 6))
peczki4(S, sciana, lambda x, y: kt(x, y) + .5, n=60, L=10, w=1.2, op=.22, seed=7, odst=7.5)
peczki4(S, sciana, lambda x, y: kt(x, y) - .5, n=60, L=10, w=1.2, op=.19, seed=9, odst=7.5)
djm = gd(pj, .12)
w_srodku(S, dm, 'mc-c')
S.path(djm, stroke='cc', sw=9.4, sop=.35)
S.path(djm, stroke='bg', sw=8.4)
S.path(djm, stroke='musc', sw=8.4, sop=.26)
S.path(djm, fill='bg')
S.path(djm, fill='soft')
S.path(djm, fill=S.lingrad('ja', 8, 0, 60, 0, [(0, 'musc', .12), (.3, 'musc', .06), (1, 'musc', .42)], 'userSpaceOnUse'))
S.path(djm, stroke='cc', sw=1.3)
S.eg()
S.path(dm, stroke='cc', sw=2.1)
S.eg()
# otrzewna na dnie i brzegu macicy (omacicze)
om = [(9, 118.2)] + [(x, y - 2.8) for x, y in U([(0, -.08), (.75, 0), (1.42, .27)])] + [(U(1.8, .6)[0] + 1.6, U(1.8, .6)[1] - 2.6)]
S.path(d_o(om), stroke='teal', sw=2.4)

# ================================================================ lejek ze strzępkami
RC = (308.5, 203)
ax1 = (.885, .465)
ax2 = (-.465, .885)
RX, RY = 25.5, 11.5


def E(fi, k=1.0):
    q = math.radians(fi)
    a, b = RX * k * math.cos(q), RY * k * math.sin(q)
    return (RC[0] + ax1[0] * a + ax2[0] * b, RC[1] + ax1[1] * a + ax2[1] * b)


def strzepek(base, kier, L, w, gn=0, seed=1, ton=.42, klapki=5, cofnij=5, os_=None):
    """postrzępiony, rozgałęziony listek błony śluzowej: smukła oś z rowkiem i drobnymi klapkami na przemian po obu stronach"""
    r_ = random.Random(seed)
    if os_ is None:
        a = math.radians(kier)
        n = 14
        os_ = []
        x, y = base[0] - math.cos(a) * cofnij, base[1] - math.sin(a) * cofnij
        for k in range(n + 1):
            os_.append((x, y))
            q = a + math.radians(gn) * (k / n - .3) + .13 * math.sin(k * .8 + seed * 1.7)
            x += math.cos(q) * (L + cofnij) / n
            y += math.sin(q) * (L + cofnij) / n
    os_ = resample(os_, 1.4)
    A = arclen(os_)
    T = A[-1]
    nn = normals(os_)
    G_ = [vtube(os_, lambda s_, u: w * (1 - .62 * u))[0]]
    zyl_ = [os_[2:-2:3]]
    z = r_.choice((-1, 1))
    for k in range(klapki):
        u = .26 + .62 * k / max(1, klapki - 1) + r_.uniform(-.03, .03)
        i = min(len(os_) - 2, int(u * len(os_)))
        p, m = os_[i], nn[i]
        t_ = (os_[i + 1][0] - os_[i][0], os_[i + 1][1] - os_[i][1])
        l = math.hypot(*t_)
        t_ = (t_[0] / l, t_[1] / l)
        z = -z
        dl = w * r_.uniform(.95, 1.35) * (1 - .35 * u)
        ka = r_.uniform(.55, .8)
        e = (p[0] + (t_[0] * math.cos(ka) + z * m[0] * math.sin(ka)) * dl, p[1] + (t_[1] * math.cos(ka) + z * m[1] * math.sin(ka)) * dl)
        sr = ((p[0] + e[0]) / 2 + t_[0] * -.5, (p[1] + e[1]) / 2 + t_[1] * -.5)
        g = LineString([p, sr, e]).buffer(w * .23 * (1 - .25 * u))
        G_.append(g)
        zyl_.append([p, sr, e])
    e, m = os_[-1], nn[-1]
    G_.append(Point(e).buffer(w * .24))
    g = unary_union(G_).buffer(.9).buffer(-1.6).buffer(.9)
    if hasattr(g, 'geoms'):
        g = max(g.geoms, key=lambda q: q.area)
    c = resample(list(g.exterior.coords), 2.6)[:-1]
    d = smooth(c, True)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(1.2 1.8)"')
    S.path(d, fill='bg')
    S.path(d, fill='soft')
    S.path(d, fill='musc', fop=ton)
    S.path(''.join(smooth(q, False) for q in zyl_), stroke='bg', sw=1.7, sop=.5, attrs='transform="translate(.7 .5)"')
    S.path(''.join(smooth(q, False) for q in zyl_), stroke='musc', sw=1, sop=.85)
    S.path(d, stroke='cc', sw=1.1)


# strzępki brzegu dalszego (dolnego): dwa pierścienie, tylny ciemniejszy
TYL = [(0, 30, 27, 8, 20), (24, 47, 32, 8, 24), (48, 66, 31, 8.5, 10), (72, 80, 36, 8.5, 6), (98, 95, 33, 8.5, -6), (124, 110, 35, 8, -12), (150, 128, 29, 8, -20)]
PRZ = [(12, 40, 24, 7.5, 34), (36, 58, 27, 8, 6), (60, 74, 29, 8, -10), (85, 88, 30, 8, 12), (111, 104, 27, 8, 8), (138, 121, 29, 7.5, -20), (164, 138, 23, 7.5, -26)]
for i, (fi, kier, L, w, gn) in enumerate(TYL):
    strzepek(E(fi, .96), kier, L, w, gn, 20 + i, .62)
for i, (fi, kier, L, w, gn) in enumerate(PRZ):
    strzepek(E(fi, .92), kier, L, w, gn, 60 + i, .34)
# wnętrze lejka: fałdy zbiegają się ku ujściu brzusznemu
dE = smooth([E(q) for q in range(0, 360, 24)], True)
UJ = E(262, .42)
S.path(dE, fill='bg')
S.path(dE, fill='musc', fop=.5)
S.path(dE, fill=S.radgrad('le-g', UJ[0], UJ[1], 27, [(0, 'cc', .5), (.35, 'musc', .55), (1, 'musc', 0)], units='userSpaceOnUse'))
S.path(''.join('M%s %sL%s %s' % (f(UJ[0] + (E(q)[0] - UJ[0]) * .22), f(UJ[1] + (E(q)[1] - UJ[1]) * .22), f(E(q, 1.04)[0]), f(E(q, 1.04)[1])) for q in range(-8, 200, 16)), stroke='cc', sw=.9, sop=.35)
S.path(''.join('M%s %sL%s %s' % (f(UJ[0] + (E(q)[0] - UJ[0]) * .3), f(UJ[1] + (E(q)[1] - UJ[1]) * .3), f(E(q, 1.02)[0]), f(E(q, 1.02)[1])) for q in range(0, 200, 16)), stroke='bg', sw=1.6, sop=.5)
S.ellipse(UJ[0], UJ[1], 3.2, 2.1, fill='cc', fop=.85, rot=27)

# ================================================================ jajowód
g_tub = g_jaj
d_tub = gd(g_tub, .12)
bryla(S, 'tu', d_tub, baza='soft', ton='musc', t0=.2, t1=.55, glebia=9, kontur=0, rzut=(1.6, 3), blask=.5)
# okno: jajowód otwarty podłużnie – gruba ściana cieśni, cienka bańki
s_w = s_bk - 26
kon = max(k for k in range(len(osS)) if osS[k] <= s_w)
pts_w = ospt[:kon]
SW = osS[:kon]
N_w = normals(pts_w)
sw_ = [W_s(q) for q in SW]
zaw = [math.sqrt(max(0, 1 - max(0, (q - (s_w - 9)) / 9) ** 2)) for q in SW]
Lw = [(p[0] + m[0] * w * z / 2, p[1] + m[1] * w * z / 2) for p, m, w, z in zip(pts_w, N_w, sw_, zaw)]
Rw = [(p[0] - m[0] * w * z / 2, p[1] - m[1] * w * z / 2) for p, m, w, z in zip(pts_w, N_w, sw_, zaw)]
g_sw = Polygon(Lw + Rw[::-1]).buffer(0)
g_sc = g_sw.buffer(4.4).intersection(g_tub)
S.path(gd(g_sc, .12), fill='bg')
S.path(gd(g_sc, .12), fill='musc', fop=.88)
S.path(gd(g_sc, .12), stroke='cc', sw=.8, sop=.45)
wkleslosc(S, 'sw', gd(g_sw, .1), dno='musc', op=.2, glebia=5, ciemny=.07, kontur=1, blask=.4)
# podłużne, wysokie fałdy błony śluzowej bańki
S.wyt('sw')
rr = random.Random(9)
D1, D2 = '', ''
i0 = min(k for k in range(len(SW)) if SW[k] > s_ci - 6)
for j, u in enumerate((-.78, -.48, -.18, .12, .42, .74)):
    i = i0 + rr.randint(0, 14)
    while i < kon - 14:
        n = rr.randint(44, 80)
        seg = range(i, min(i + n, kon - 6), 4)
        q = [(pts_w[k][0] + N_w[k][0] * sw_[k] / 2 * (u + .1 * math.sin(k * .2 + j * 2)), pts_w[k][1] + N_w[k][1] * sw_[k] / 2 * (u + .1 * math.sin(k * .2 + j * 2))) for k in seg]
        if len(q) > 3:
            D1 += smooth(q, False)
            # rozgałęzienie fałdu
            k = len(q) // 2
            z = rr.choice((-1, 1))
            m = N_w[min(kon - 1, i + 4 * k)]
            D2 += smooth([q[k], (q[k + 1][0] + m[0] * 1.6 * z, q[k + 1][1] + m[1] * 1.6 * z), (q[min(k + 2, len(q) - 1)][0] + m[0] * 2 * z, q[min(k + 2, len(q) - 1)][1] + m[1] * 2 * z)], False)
        i += n + rr.randint(3, 8)
S.path(D1 + D2, stroke='bg', sw=3, sop=.85)
S.path(D1 + D2, stroke='musc', sw=1.3, sop=.8)
S.eg()
S.uz('sw', stroke='cc', sw=1)
S.path(gd(g_tub.difference(pm.buffer(-.5)).difference(Polygon([E(q, .97) for q in range(0, 360, 12)])), .12), stroke='cc', sw=1.9)
# błona śluzowa cieśni: jeden cichy fałd
S.path(smooth(OS[int(len(OS) * .04):int(len(OS) * .2):6], False), stroke='musc', sw=1, sop=.8)
# część maciczna: własna ściana w mięśniu macicy, światło jak nitka
w_srodku(S, dm, 'mc-c2')
WS = [U(1.34, 1.045), U(1.62, .95), U(1.98, .875), (86, 141.6)]
S.path(d_o(WS), stroke='cc', sw=6.6, sop=.3, cap='butt')
S.path(d_o(WS), stroke='bg', sw=5.6, cap='butt')
S.path(d_o(WS), stroke='soft', sw=5.6, cap='butt')
S.path(d_o(WS), stroke='musc', sw=5.6, sop=.26, cap='butt')
S.eg()
S.path(d_o([U(1.16, 1.1)] + WS[:-1] + [(81, 142.6)]), stroke='cc', sw=1.5)

# strzępki brzegu bliższego: krótkie, odchylone na boki
for i, (fi, kier, L, w, gn) in enumerate([(-12, 14, 17, 7, 40), (-34, 22, 12, 6.5, 50), (208, 158, 13, 6.5, -30)]):
    strzepek(E(fi, .97), kier, L, w, gn, 90 + i, .3, 4, 4)

# ================================================================ strzępek jajnikowy: najdłuższy, wzdłuż wolnego brzegu krezki jajowodu do końca jajowodowego
FO = [E(184, .8), (281, 192.5), (272, 202), (263, 210), O(.93, -.1), O(.74, .02)]
strzepek(None, 0, 0, 8.4, 0, 7, .36, 8, 5, cr_pts(FO, 8))

S.rect(330, 190, 50, 150, fill=S.lingrad('wpr', 338, 0, 371, 0, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))

if BEZ:
    zapisz4(S)
    sys.exit()

# ================================================================ droga jaja
gr = S.marker('g', 'mix', 1.05)


def strz(pts, w=2.8):
    d = d_o(pts)
    S.path(d, stroke='bg', sw=w + 3, sop=.9)
    S.path(d, stroke='mix', sw=w, attrs='marker-end="%s"' % gr)


JA = O(1.0, .42)
strz([(JA[0] + 5, JA[1] + 1), (274, 231), (287, 220)])
strz([(320, 122), (309, 112), (295, 108), (282, 110)])
strz([(246, 134), (236, 137), (224, 135), (214, 129)])
strz([(47, 152), (37, 166), (31, 184)])
S.circle(JA[0], JA[1], 4.4, fill='bg')
S.circle(JA[0], JA[1], 3.8, fill='hi', stroke='cc', sw=1.3)

# ================================================================ podpisy
S.text(12, 19, 'Jajowód i jajnik', 14, 700)
S.text(368, 19, 'strona prawa, widok od tyłu', 11.5, 500, 'end', .8)
S.text(12, 36, 'więzadło szerokie rozpostarte, macica i jajowód w przekroju', 11.5, 500, op=.8)


def klamra(x0, x1, y):
    S.path('M%s %sL%s %sL%s %sL%s %sM%s %sL%s %s' % (f(x0), f(y + 5), f(x0), f(y), f(x1), f(y), f(x1), f(y + 5), f((x0 + x1) / 2), f(y), f((x0 + x1) / 2), f(y - 4)), stroke='cc', sw=1.3, sop=.85)


pod(S, 10, 61, 'część maciczna', [(42, 80), U(1.72, .925)], 'ok. 1,5 cm, w ścianie')
S.label(123, 93, 'cieśń', '3–6 cm', 'middle')
klamra(85, 160, 115)
S.label(250, 61, 'bańka', 'ok. 2/3 długości', 'middle')
klamra(166, 334, 83)
pod(S, 372, 61, 'lejek', [(362, 66), (362, 142), (333, 175)], anchor='end')
S.text(212, 172, 'krezka jajowodu', 12.5, 650, 'middle', fill='teal')
kj = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(cr_pts(KG, 8), cr_pts(KD, 8))]
pod(S, 103, 160, ['krezka', 'jajnika'], [(147, 163), (152, 166), kj[13]], fill='teal')
S.text(*O(-.12, .12), 'jajnik', 14, 700, 'middle')
pod(S, 64, 264, ['więzadło właściwe', 'jajnika'], [(98, 251), cw[int(len(cw) * .42)]])
pod(S, 372, 300, ['więzadło wieszadłowe', 'jajnika'], [(322, 288), (322, 262)], 'z tętnicą i żyłą jajnikową', 'end')
S.text(64, 306, ['więzadło szerokie', 'macicy'], 12.5, 650, fill='teal')
S.text(12, 286, 'macica', 12.5, 650)


def nr(x, y, n, cel):
    S.leader([(x, y), cel], r=1.9)
    S.num(x, y, n, r=7.8, fill='hi')


nr(20, 103, 1, U(1.13, 1.13))
nr(361, 190, 2, UJ)
nr(361, 214, 3, (337, 219))
nr(283, 178, 4, (270, 203.5))
nr(184, 268, 5, O(-.82, .3))
nr(232, 269, 6, O(.76, .52))
# ================================================================ legenda
S.path('M16 344L364 344', stroke='cc', sw=1, sop=.3)
for k, t_ in enumerate(['ujście maciczne jajowodu', 'ujście brzuszne jajowodu', 'strzępki jajowodu', 'strzępek jajnikowy', 'koniec maciczny jajnika', 'koniec jajowodowy jajnika']):
    x, y = (18, 192)[k // 3], 361 + 20 * (k % 3)
    S.num(x, y, k + 1, r=7.8, fill='hi')
    S.text(x + 13, y + 4.3, t_, 12.5, 650, halo=False)
S.path('M12 421L34 421', stroke='mix', sw=2.8, attrs='marker-end="%s"' % gr)
S.circle(12, 421, 3.6, fill='hi', stroke='cc', sw=1.2)
S.text(46, 425.3, 'droga jaja', 12.5, 650, halo=False)
S.text(110, 425.3, 'z powierzchni jajnika do jamy macicy', 11.5, 500, op=.8, halo=False)
zapisz4(S)
