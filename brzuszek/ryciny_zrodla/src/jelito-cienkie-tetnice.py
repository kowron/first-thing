# Tętnice jelita czczego i krętego: wachlarz od t. krezkowej górnej, piętra arkad, krótkie gałązki (K3)
# python3 jelito-cienkie-tetnice.py [bryla] [final]
from _K3_wspolne import *
S = Ryc('jelito-cienkie-tetnice', 632, 'Tętnice jelita czczego i krętego: od tętnicy krezkowej górnej wychodzi wachlarz tętnic połączonych piętrami arkad; powiększenie ostatniej arkady')
WARSTW[0] = .62
K = S.k = .66
u = Uk(K, -3.4, 14.7)
rnd = random.Random(11)
BRYLA = 'bryla' in sys.argv

# ---------------------------------------------------------------- geometria: pień, brzeg krezkowy, siatka (s, v)
PIEN = [(126.5, 56), (131.5, 70), (132, 92), (131.5, 112), (133, 134), (138, 160), (143.5, 190), (145, 220), (141, 250), (132, 279), (118, 305), (101, 324), (87, 334.5)]
TP = resample(cr_pts(PIEN, 16), 1.0)
TA = arclen(TP)
def na_pniu(y):
    i = min(range(len(TP)), key=lambda i: abs(TP[i][1] - y) + (100 if TP[i][1] < 110 and y > 110 else 0))
    return TA[i]
BK = [(166, 127), (186, 108), (216, 94), (254, 87), (290, 96), (317, 122), (331, 160), (335, 203), (329, 248), (311, 291), (280, 325), (239, 346), (194, 357), (148, 361), (107, 357), (74, 344)]
GP = resample(cr_pts(BK, 16), 1.0)
GA = arclen(GP)
LG = GA[-1]
GN = normals(GP)
GN = [(-n[0], -n[1]) if (n[0] * (p[0] - 200) + n[1] * (p[1] - 220)) < 0 else n for n, p in zip(GN, GP)]
def ig(s):
    return max(0, min(len(GP) - 1, int(round(s))))
# falowanie pętli: zmienna długość i wysokość fali
FAZ, a_ = [0.0], 0
for i in range(1, len(GP)):
    t = i / len(GP)
    lam = 61 - 9 * t + 6 * math.sin(i * .021 + 1)
    FAZ.append(FAZ[-1] + 2 * math.pi / lam)
def fala(s):
    i = ig(s)
    t = s / LG
    A = 7.6 * min(1, s / 40, (LG - s) / 34) * (1 + .22 * math.sin(s * .017))
    return A * (math.sin(FAZ[i] - 1.2) + .22 * math.sin(2.1 * FAZ[i] + .7)) if A > 0 else 0
def brzeg(s, v=1.0):
    i = ig(s)
    q = fala(s) * max(0, v) ** 5
    return (GP[i][0] + GN[i][0] * q, GP[i][1] + GN[i][1] * q)

# tętnice: pozycja na pniu (y) i na brzegu jelita (s) – górne rzadsze i dłuższe, dolne gęstsze i krótsze
YT = [148, 164, 180, 195.5, 210.5, 225, 239, 252, 264.5, 276, 287, 297, 306, 314]
ST = [34, 88, 142, 196, 247, 296, 343, 388, 431, 471, 508, 543, 576, 607]
ST = [s * (LG - 34) / 607 for s in ST]
TT_ = [na_pniu(y) for y in YT]
def a_od_s(s):
    P_ = [(-20, TT_[0] - 10)] + list(zip(ST, TT_)) + [(LG + 20, TT_[-1] + 26)]
    for (a, x), (b, y) in zip(P_, P_[1:]):
        if s <= b:
            return x + (y - x) * (s - a) / (b - a)
    return P_[-1][1]
def M(s, v):
    p = point_at(TP, a_od_s(s))
    q = brzeg(s, v)
    dx, dy = q[0] - p[0], q[1] - p[1]
    L = math.hypot(dx, dy) or 1
    t = s / LG
    b = (17 * (1 - t / .42) if t < .42 else -19 * (t - .42) / .58) * math.sin(math.pi * min(1, max(0, v)) ** .8)
    return (p[0] + dx * v - dy / L * b, p[1] + dy * v + dx / L * b)
def D(s):
    return math.dist(point_at(TP, a_od_s(s)), brzeg(s, 0))
def vr(j, s):
    """poziom piętra j (0 = ostatnia arkada) liczony od jelita"""
    d = D(s)
    od = 17.5 + (24 + .6 * j) * j * (1 if d > 135 else max(.66, d / 135))
    return 1 - od / d

NG = [1, 2, 2, 3, 3, 4, 5, 5, 4, 4, 3, 2, 1]         # liczba pięter w kolejnych przerwach między tętnicami
NART = len(ST)
KR = {}                                             # szerokość -> ścieżki
def nitka(P_, w):
    KR.setdefault(w, []).append(smooth(P_))
SZ = {4: 2.9, 3: 2.6, 2: 2.3, 1: 2.0, 0: 1.7}
LUKI = {j: [] for j in range(5)}
wezly = {j: [] for j in range(5)}                   # (s, v)
def jit(a):
    return rnd.uniform(-a, a)
for i in range(NART):
    nl, np_ = (NG[i - 1] if i else 0), (NG[i] if i < NART - 1 else 0)
    if not nl or not np_:
        lo = 0
        hi = max(nl, np_) - 1
    else:
        lo, hi = min(nl, np_) - 1, max(nl, np_) - 1
    vs = {j: vr(j, ST[i]) + jit(.012) for j in range(lo, hi + 1)}
    for j, v in vs.items():
        wezly[j].append((ST[i], v, i))
    ve = vs[lo]
    P_ = [M(ST[i], ve * q / 5) for q in range(6)]
    nitka(P_, 3.3 if i < 8 else 3)
def luk(a, b, j, w):
    """gładki, pełny łuk między dwoma węzłami: ramiona rozchodzą się na boki, szczyt szeroki i zaokrąglony"""
    (s0, v0), (s1, v1) = a, b
    d = s1 - s0
    dm = D((s0 + s1) / 2)
    skala = .45 + .55 * (v0 + v1) / 2           # szerokość łuku maleje ku nasadzie wachlarza
    h = min(.56 * d * skala, 17 if j else 9.5) / dm * rnd.uniform(.92, 1.1)
    k = rnd.uniform(-.06, .06)
    def sv(t):
        x = math.sin(math.pi * t)
        s = s0 + d * (.5 - .5 * math.cos(math.pi * t) * (1 + .16 * x) + k * x)
        v = v0 + (v1 - v0) * t + h * x ** .92
        return s, min(v, 1 - 8.5 / D(s))
    n = 8 if d * skala > 24 else 6
    nitka([M(*sv(q / n)) for q in range(n + 1)], w)
    return sv
ROZ = {3: 44, 2: 35, 1: 26, 0: 17.5}                  # docelowa szerokość łuku w piętrze
for j in range(4, -1, -1):
    W = sorted(wezly[j])
    for a, b in zip(W, W[1:]):
        # łuk istnieje, jeśli w tej przerwie jest co najmniej j+1 pięter
        sm = (a[0] + b[0]) / 2
        g = max(0, min(NART - 2, sum(1 for s in ST if s <= sm) - 1))
        if NG[g] < j + 1:
            continue
        sv = luk(a[:2], b[:2], j, SZ[j])
        LUKI[j].append((a, b, sv))
        if j:
            m = max(1, round((b[0] - a[0]) / ROZ[j - 1] + .2))
            for q in range(m):
                t = (q + .5) / m + jit(.07 if m > 1 else .1)
                s, v = sv(t)
                s2 = s + jit(2.5)
                v2 = vr(j - 1, s2) + jit(.01)
                if any(abs(s2 - w_[0]) < .52 * ROZ[j - 1] for w_ in wezly[j - 1]):
                    continue
                wezly[j - 1].append((s2, v2))
                nitka([M(s, v), M((s + s2) / 2 + jit(.8), (v + v2) / 2), M(s2, v2)], SZ[j - 1] + .15)
KON = (87, 334.5)
p0 = M(ST[-1], max(v for q in wezly.values() for (s_, v, *_i) in q if abs(s_ - ST[-1]) < .1))
kl = [p0, (p0[0] - 7, p0[1] + 9), ((p0[0] + KON[0]) / 2 - 2, (p0[1] + KON[1]) / 2 + 9), (KON[0] + 6, KON[1] + 6), KON]
nitka(kl, SZ[0])
# krótkie gałązki: proste, prostopadłe do jelita, bez zespoleń
KG = []
ost = -9
for a, b, sv in sorted(LUKI[0], key=lambda q: q[0][0]):
    d = b[0] - a[0]
    m = max(2, round(d / 7.4))
    for q in range(m):
        x = (q + .5) / m + jit(.05)
        s, v = sv(math.acos(1 - 2 * x) / math.pi)
        p, e = M(s, v), brzeg(s + jit(.8))
        l = math.dist(p, e)
        if s - ost < 4.5 or l < 3:
            continue
        ost = s
        q_ = (l + 5.4 + rnd.uniform(0, 2)) / l
        KG.append(polyline([p, (p[0] + (e[0] - p[0]) * q_, p[1] + (e[1] - p[1]) * q_)]))
for x, y in [point_at(cr_pts(kl, 10), q) for q in (17, 24, 31, 38)] + [(82, 333.5)]:
    i = min(range(int(LG) - 90, len(GP)), key=lambda i: math.dist(brzeg(i), (x, y)))
    e = brzeg(i)
    l = math.dist(e, (x, y)) or 1
    q = (l + 5.5) / l
    nw = [(x, y), (x + (e[0] - x) * q, y + (e[1] - y) * q)]
    if not any(LineString(nw).buffer(2).intersects(LineString([tuple(map(float, q_.split())) for q_ in k[1:].split('L')])) for k in KG):
        KG.append(polyline(nw))

# ---------------------------------------------------------------- tło: okrężnica poprzeczna, aorta, trzustka, dwunastnica, okrężnica wstępująca
def okreznica(S, name, os_, w, koniec=False, op=.6):
    c = cr_pts(os_, 14)
    A = arclen(resample(c, 1.2))[-1]
    n = max(1, round(A / (w * .8)))
    ok = A / n
    p_, L, Rr, pts, Sx = vtube(c, lambda s, t: w * (.82 + .18 * abs(math.sin(math.pi * s / ok + .3 * math.sin(s * .05))) ** .6), 1.2)
    if koniec:
        p_ = p_.union(Point(pts[-1]).buffer(w * .5)).buffer(3).buffer(-3)
    d = geom_g(p_, 5.5)
    S.use(name, fill='bg')
    S.g('style="opacity:%s"' % op)
    narzad(S, name, d, baza=(('soft', 1), ('musc', .1)), cien='musc', w=w * .55, r=w * .2, moc=.6, jasno=.7, kontur=1.6, rzut=False, k=1)
    N = normals(pts)
    q = ''
    for j in range(1, n + (1 if koniec else 0)):
        i = min(range(len(Sx)), key=lambda i: abs(Sx[i] - j * ok))
        (x, y), (a, b) = pts[i], N[i]
        for z in (1, -1):
            q += smooth([(x + z * a * w * .42, y + z * b * w * .42), (x + z * a * w * .28 + b * 1.4, y + z * b * w * .28 - a * 1.4), (x + z * a * w * .15 + b * 1, y + z * b * w * .15 - a * 1)])
    S.path(q, stroke='cc', sw=1, sop=.45)
    e = pts if not koniec else pts[:-int(w * .3)]
    S.path(gladka(e, 9, False), stroke='bone', sw=w * .17)
    S.path(gladka(offset_poly(e, w * .09), 9, False) + gladka(offset_poly(e, -w * .09), 9, False), stroke='cc', sw=.8, sop=.4)
    S.eg()
okreznica(S, 'op', [(58, 24), (100, 16), (150, 20), (205, 13), (262, 20), (318, 14)], 22, op=.5)
def bok(x0, x1, x2, x3, name, y0, y1):
    g = S.lingrad(name, x0, 0, x3, 0, [(0, 'bg', 1), ((x1 - x0) / (x3 - x0), 'bg', 0), ((x2 - x0) / (x3 - x0), 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')
    S.rect(x0 - 2, y0, x3 - x0 + 4, y1 - y0, fill=g)
bok(44, 90, 280, 334, 'bp1', 0, 40)

# aorta
def rura_tla(pts, w, name, y0, y1, y2, y3, op=.55):
    c = cr_pts(pts, 10)
    d, l, r_ = tube(c, w, w)
    g = lambda nm, k, a: S.lingrad(name + nm, 0, y0, 0, y3, [(0, k, 0), ((y1 - y0) / (y3 - y0), k, a), ((y2 - y0) / (y3 - y0), k, a), (1, k, 0)], 'userSpaceOnUse')
    S.path(gladka(l, 9, False) + 'L' + gladka(r_[::-1], 9, False)[1:] + 'Z', fill=g('f', 'art', op * .55))
    S.path(gladka(offset_poly(c, w * .2), 9, False), stroke=g('s', 'bg', .6), sw=w * .2)
    S.path(gladka(l, 9, False) + gladka(r_, 9, False), stroke=g('k', 'cc', op), sw=1.2)
rura_tla([(126, 34), (126.5, 80), (126, 140), (125, 200), (124, 262)], 15, 'ao', 34, 48, 205, 262)

# odcinek t. krezkowej górnej za trzustką widać tylko nad trzustką i jako cień
wT = [(0, 8.6), (.5, 7.6), (1, 4.2)]
def szer_pnia(t):
    return 8.8 - 4.8 * t
def pien(a, b, name=None):
    seg = TP[a:b]
    n = len(TP)
    N = normals(TP)
    def tas(k, sh, dod=0):
        L, Rr = [], []
        for i in range(a, b):
            w = szer_pnia(i / n)
            nn = N[i]
            o = sh * w * (nn[0] * SW[0] + nn[1] * SW[1])
            h = (w * k + dod) / 2
            p = TP[i]
            L.append((p[0] + nn[0] * (o + h), p[1] + nn[1] * (o + h)))
            Rr.append((p[0] + nn[0] * (o - h), p[1] + nn[1] * (o - h)))
        return tasma_d(L, Rr, 9)
    S.path(tas(1, 0, 1.9), fill='cc')
    S.path(tas(1, 0), fill='art')
    S.path(tas(.4, -.28), fill='cc', fop=.17)
    S.path(tas(.22, .2), fill='bg', fop=.5)
iy = lambda y: min(range(len(TP)), key=lambda i: abs(TP[i][1] - y))
S.ellipse(126.3, 56.5, 5.4, 3.2, fill='art', stroke='cc', sw=1.1, rot=-8)
pien(0, iy(92))
S.ellipse(126.6, 57, 4, 2.4, fill='art')

# dwunastnica i trzustka – ten sam kształt co na rycinie „dwunastnica”, blade
i0 = len(S.body)
pgT = trzustka_pg().intersection(Polygon([(60, 0), (229, 0), (228, 70), (222.5, 84), (219.5, 100), (219, 118), (221, 134), (224, 160), (260, 260), (60, 260)])).buffer(-1).buffer(1)
gk = gruczol(S, 'tr', u.pg(pgT), seed=5, k=K, r=(13, 20), kontur=1.5, platy=(34, 50), co=1.9)
os_ = u.L(OS_DW2)
wd = szer_dw2(K)
tdw = arclen(cr_pts(u.L(OS_DW2), 16))[-1]
G = jelito(S, 'dw', os_, lambda s, t: wd(s, min(1, s / tdw)), 40 * K, k=K, kontur=1.6, otwarte=True)
kon = S.body[i0:]
S.body[i0:] = []
S.use('tr', fill='bg')
S.use('dw', fill='bg')
S.body += ['<g style="opacity:.55">'] + kon + ['</g>']
S.rect(38, 46, 82, 138, fill=S.lingrad('bp3', 40, 0, 120, 0, [(0, 'bg', 1), (.62, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# pień za trzustką – linia przerywana
zas = TP[iy(77):iy(106)]
_, l, r_ = tube(zas, 8.4, 8.2)
S.path(gladka(zas, 8, False), stroke='art', sw=7.4, sop=.32, cap='butt')
S.path(gladka(l, 8, False) + gladka(r_, 8, False), stroke='cc', sw=1.1, dash='3 2.6', cap='butt', sop=.8)

# ---------------------------------------------------------------- krezka
NAS = [(160, 130), (143, 148), (134, 172), (133, 205), (131, 240), (123, 272), (108, 302), (88, 328), (72, 342)]
gb = [brzeg(LG * q / 90) for q in range(91)]
gz = [(p[0] + GN[ig(LG * q / 90)][0] * 6, p[1] + GN[ig(LG * q / 90)][1] * 6) for q, p in enumerate(gb)]
kre = Polygon(cr_pts(NAS, 6)[::-1] + gz).buffer(0)
dk = geom_g(kre, 11)
S.ksztalt('kr', dk)
S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id('kr-c'), S.id('kr')))
S.use('kr', fill='bg', fop=.72)
gr = S.radgrad('krg', 140, 235, 215, [(0, 'soft3', .95), (.45, 'soft3', .8), (1, 'soft3', .5)], units='userSpaceOnUse')
S.use('kr', fill=gr)
S.add('<g clip-path="url(#%s)">' % S.id('kr-c'))
# miękkie fałdy krezki biegnące od nasady ku wklęsłościom pętli
fd, fj = '', ''
s = 26
while s < LG - 24:
    q = max(range(int(s) - 14, int(s) + 14), key=lambda x: -fala(x)) if fala(s) > 0 else s
    q = float(q)
    fd += smooth([M(q, v) for v in (.3, .5, .75, .97)])
    fj += smooth([M(q + 9, v) for v in (.35, .55, .8, .97)])
    s += 29
S.ksztalt('fd', fd)
S.ksztalt('fj', fj)
miekko(S, 'fd', 4, 5, .22, 'yel', n=6)
miekko(S, 'fj', 4, 5, .8, 'bg', n=6)
S.eg()
S.path(gladka(cr_pts(NAS, 8), 10, False), stroke='teal', sw=1.5, sop=.75)

# ---------------------------------------------------------------- jelito czcze i kręte: girlanda
def wj(s, t):
    return 1.3 * max(0, 1 - s / 40) + (22.5 - 6.3 * min(1, max(0, (t - .3) / .35))) * (1 - .04 * math.sin(s / 7.3))
ws = lambda s: wj(s, s / LG)
OSJ = [u(227, 190), u(235, 174), u(243, 159.5), (165.5, 111)]
for s in range(9, int(LG) - 4, 5):
    b = brzeg(s)
    r_, r2 = brzeg(s - 3), brzeg(s + 3)
    nx, ny = r2[1] - r_[1], -(r2[0] - r_[0])
    l = math.hypot(nx, ny)
    h = ws(s) / 2 - .5
    OSJ.append((b[0] + nx / l * h, b[1] + ny / l * h))
OSJ += [(66, 350), (52, 346)]
OSJ = OSJ[:4] + OSJ[7:]
gj = S.lingrad('gj', 300, 90, 268, 290, [(0, 'musc', 1), (.3, 'musc', .95), (.6, 'musc', .34), (1, 'musc', .25)], 'userSpaceOnUse')
S.lingrad('gz', 148, 134, 161, 115, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="420"><rect x="0" y="160" width="380" height="260" style="fill:%s"/><rect x="171" y="0" width="209" height="161" style="fill:%s"/><rect x="130" y="60" width="42" height="82" style="fill:%s"/></mask>' % (S.id('mj'), col('bg'), col('bg'), S.ref('gz')))
S.g('mask="url(#%s)"' % S.id('mj'))
GJ = jelito(S, 'je', OSJ, wj, 20, ton='#' + S.id('gj'), ton_op=.72, k=.75, kontur=1.8, co=9.5, cien_op=.8, cc=.18)
S.eg()
# okrężnica wstępująca i jelito ślepe – blade, przed ujściem jelita krętego
okreznica(S, 'ow', [(37, 250), (34, 270), (36, 290), (35, 318), (38, 344), (42, 358)], 33, True, .55)
S.rect(12, 236, 52, 58, fill=S.lingrad('bp2', 0, 253, 0, 292, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))

# ---------------------------------------------------------------- tętnice
def rysuj(KR, obrys=1.3):
    dd = {w: ''.join(v) for w, v in KR.items()}
    for w, d in sorted(dd.items()):
        S.ksztalt('n%d' % round(w * 100), d)
    for w in sorted(dd):
        S.use('n%d' % round(w * 100), stroke='cc', sw=w + obrys)
    for w in sorted(dd):
        S.use('n%d' % round(w * 100), stroke='art', sw=w)
    for w in sorted(dd):
        if w > 2.4:
            S.use('n%d' % round(w * 100), tr=(-.45, -.45), stroke='bg', sw=.7, sop=.42)
S.path(''.join(KG), stroke='cc', sw=2.1, sop=.55)
S.path(''.join(KG), stroke='art', sw=1.2)

# t. krętniczo-okrężnicza z gałęzią jelita krętego
TKO = [(142.5, 243), (127, 262), (108, 282), (92, 300), (79, 312)]
rurka(S, TKO, 5, 3.6, 'art', obrys=1.4)
nitka([(79, 312), (74.5, 321), (77, 330), (87, 334.5)], 2.61)
nitka([(79, 312), (68, 310), (59, 302), (55, 290)], 2.61)
nitka([(79, 312), (68, 318), (56, 324), (44, 326)], 2.31)
nitka([(56, 324), (46, 332), (41, 341)], 1.71)
rysuj(KR)
# kikut t. trzustkowo-dwunastniczej dolnej
rurka(S, [(131, 117), (123, 118), (115, 114)], 3.4, 3.2, 'art', obrys=1.3)
S.ellipse(114.6, 113.8, 1.3, 2.1, fill='art', stroke='cc', sw=1, rot=25)
pien(iy(110), len(TP))

# ---------------------------------------------------------------- powiększenie
if not BRYLA:
    X0, Y0, X1, Y1 = 8, 406, 372, 538
    rama = 'M%s %sH%sQ%s %s %s %sV%sQ%s %s %s %sH%sQ%s %s %s %sV%sQ%s %s %s %sZ' % tuple(f(q) for q in (X0 + 12, Y0, X1 - 12, X1, Y0, X1, Y0 + 12, Y1 - 12, X1, Y1, X1 - 12, Y1, X0 + 12, X0, Y1, X0, Y1 - 12, Y0 + 12, X0, Y0, X0 + 12, Y0))
    # miejsce powiększenia na jelicie i linie prowadzące
    S.path('M212 336L240 333L245 366L216 369Z', fill='hi', fop=.16, stroke='cc', sw=1.3)
    S.path('M216 369L%s %sM245 366L%s %s' % (104, Y0, 300, Y0), stroke='cc', sw=1, sop=.55)
    S.path(rama, fill='bg')
    S.path(rama, fill='soft3', fop=.38, stroke='cc', sw=1.4, sop=.55)
    S.add('<g %s>' % S.clip('ra', rama))
    gy = lambda x: 469 - 2.2 * math.sin((x - 10) / 34)        # przyczep krezki (górny brzeg cewy)
    # krezka
    S.path('M0 400L252 400L250 440L244 %sL0 %sZ' % (f(gy(244) + 4), f(gy(0) + 4)), fill='soft3', fop=.75)
    S.path('M252 400L250 440L244 %s' % f(gy(244)), stroke='teal', sw=1.6, sop=.8)
    S.path(gladka([(x, gy(x) - 1.2) for x in range(0, 246, 6)], 12, False), stroke='teal', sw=1.4, sop=.6)
    GI = jelito(S, 'ci', [(-14, 496), (30, 494.5), (80, 497), (130, 494), (180, 496.5), (226, 494), (243, 494.5)], lambda s, t: 52 + 1.6 * math.sin(s / 15), 50, ton_op=.5, k=1, kontur=2, co=10, wl=0, rzut=True)
    # tylne gałązki – za cewą, linia przerywana
    TW = [22, 40, 58, 78, 97, 117, 137, 157, 178, 199, 219]
    zad = ''
    for i, x in enumerate(TW):
        y = gy(x)
        zad += smooth([(x, y), (x + 5, y + 7), (x + 7.5, y + 17), (x + 6.5, y + 28 + (i % 3) * 3)])
    S.path(zad, stroke='art', sw=1.7, dash='3.4 2.8', sop=.6, cap='butt')
    # łuki ostatniej arkady
    WZ = [(-20, 424), (31, 428), (88, 425), (147, 429), (205, 424), (262, 428)]
    LK, DP = [], ''
    for i, ((xa, ya), (xb, yb)) in enumerate(zip(WZ, WZ[1:])):
        h = (21, 23, 20, 24, 19)[i]
        q = [(xa + (xb - xa) * (.5 - .5 * math.cos(math.pi * t) * (1 + .12 * math.sin(math.pi * t))), ya + (yb - ya) * t + h * math.sin(math.pi * t) ** .8) for t in [j / 10 for j in range(11)]]
        LK.append([p for p in q if p[0] < 249])
    def na_luku(x):
        for q in LK:
            for (a, b), (c, d) in zip(q, q[1:]):
                if a <= x <= c:
                    return b + (d - b) * (x - a) / ((c - a) or 1)
        return 440
    def kreska(d, w, ob=1.5, sw=True):
        S.path(d, stroke='cc', sw=w + ob)
        return (d, w)
    R_ = []
    for x, y in WZ[1:-1]:
        R_.append(kreska(smooth([(x - 3, 398), (x - 1.5, 412), (x, y)]), 4))
    dl = ''.join(smooth(q) for q in LK)
    R_.append(kreska(dl, 3.9))
    KL = LK[-1][-1]
    # krótkie gałązki: proste, prostopadłe; na cewie gałązka przednia
    pr = ''.join('M%s %sL%s %s' % (f(x + .6), f(na_luku(x)), f(x), f(gy(x))) for x in TW)
    R_.append(kreska(pr, 2.6))
    prz, dr = '', ''
    for i, x in enumerate(TW):
        y = gy(x)
        L_ = 25 + (i * 7 % 5) * 2
        prz += smooth([(x, y), (x - 3, y + 6), (x - 4.6, y + 14), (x - 4, y + L_)])
        dr += smooth([(x - 4.4, y + 12), (x - 8, y + 17), (x - 8.5, y + 23)]) + smooth([(x - 4.4, y + 17), (x - .8, y + 21.5), (x - .2, y + 27)])
    R_.append(kreska(prz, 1.9, 1.2))
    S.path(dr, stroke='art', sw=1)
    for d, w in R_:
        S.path(d, stroke='art', sw=w)
    for d, w in R_[:-1]:
        S.path(d, stroke='bg', sw=w * .22, sop=.5, attrs='transform="translate(%s %s)"' % (f(-w * .16), f(-w * .16)))
    S.ellipse(KL[0] + .6, KL[1], 1.6, 2.7, fill='art', stroke='cc', sw=1.1)
    # przecięty koniec cewy: gałązka obejmuje ją od przodu i od tyłu
    cx, cy, rx, ry = 243, 494.5, 12.5, 26.4
    S.ellipse(cx, cy, rx, ry, fill='bg')
    S.ellipse(cx, cy, rx, ry, fill='musc', fop=.5, stroke='cc', sw=1.9)
    S.ellipse(cx, cy, rx * .74, ry * .8, fill='soft', stroke='musc', sw=1)
    S.ellipse(cx, cy, rx * .56, ry * .64, fill='musc', stroke='cc', sw=.9)
    S.ellipse(cx + .8, cy + 1.6, rx * .38, ry * .5, fill='cc', fop=.5)
    gr_ = smooth([(240, na_luku(240) + 1), (241, 456), (243, 467)])
    ga = smooth([(243, 467), (236.5, 469.5), (231.2, 478), (229, 490), (229.6, 503)])
    gb_ = smooth([(243, 467), (249.5, 469.5), (254.6, 478), (257, 490), (256.4, 503)])
    S.path(gr_, stroke='cc', sw=4.2)
    S.path(ga, stroke='cc', sw=3.4)
    S.path(gr_, stroke='art', sw=2.7)
    S.path(ga, stroke='art', sw=2.1)
    S.path(gb_, stroke='art', sw=2.1, dash='3.4 2.4', cap='butt')
    S.eg()
    S.path(rama, stroke='cc', sw=1.4, sop=.55)

    # ------------------------------------------------------------ numery i podpisy
    def num(x, y, n, cel):
        S.leader([(x, y), cel])
        nr(S, x, y, n, 8.4, 12.5)
    num(103, 200, 1, (143.6, 197))
    nr(S, *M(ST[3], .3), 2, 8.4, 12.5)
    num(262, 208, 3, (281.4, 205))
    w4 = min(KG, key=lambda d: abs(float(d[1:].split()[0]) - 312) + abs(float(d.split()[1]) - 128))
    q4 = [float(q) for q in re.findall(r'-?\d+\.?\d*', w4)]
    num(357, 98, 4, (q4[0] * .55 + q4[2] * .45, q4[1] * .55 + q4[3] * .45))
    S.label(214, 216.5, 'krezka', anchor='middle')
    S.label(10, 52, 'aorta')
    S.leader([(10 + szer('aorta') + 4, 48), (121.5, 46)])
    S.text(10, 88, 'trzustka', 11.5, 500, op=.8)
    S.leader([(10 + szer('trzustka', 11.5, 500) + 4, 84), (112, 88)], op=.6)
    S.label(10, 116, ['t. trzustkowo-', '-dwunastnicza', 'dolna'])
    S.leader([(10 + szer('t. trzustkowo-') + 4, 112), (119, 116.2)])
    S.text(10, 168, 'dwunastnica', 11.5, 500, op=.8)
    S.leader([(10 + szer('dwunastnica', 11.5, 500) + 4, 164), (110, 160)], op=.6)
    S.label(10, 230, ['t. krętniczo-', '-okrężnicza'])
    S.leader([(10 + szer('-okrężnicza') + 4, 241), (113, 276.5)])
    S.label(10, 386, 'gałąź jelita krętego')
    S.leader([(74, 374), (75, 324)])
    S.label(372, 48, 'jelito czcze', ['górne 2/5'], anchor='end')
    S.leader([(300, 48), (283, 83)])
    S.label(372, 350, 'jelito kręte', ['dolne 3/5'], anchor='end')
    S.leader([(334, 338), (314, 300)])
    # opisy w ramce
    for y, n, nm, sub, cel in ((426, 3, 'ostatnia arkada', None, (225, na_luku(225))), (450, 4, 'krótkie gałązki', None, (199.4, 455))):
        S.leader([(268, y), cel])
        nr(S, 268, y, n, 8, 12)
        S.label(280, y + 4.5, nm, sub)
    S.label(270, 482, ['gałązka przednia'])
    S.leader([(267, 478), (230, 484)])
    S.label(270, 512, ['gałązka tylna'], ['za jelitem'])
    S.leader([(267, 508), (256.6, 497)])
    # legenda
    y = 556
    for x, yy, n, nm, sub in ((19, y, 1, 't. krezkowa górna', 'z aorty, na wysokości L1'), (19, y + 34, 2, 'tt. jelita czczego i krętego', '12–20 (t. V: 10–18)'),
                              (216, y, 3, 'arkady', '3–5 pięter (t. V: 2–5)'), (216, y + 34, 4, 'krótkie gałązki', 'już się nie zespalają')):
        nr(S, x, yy, n, 8.8, 13)
        S.label(x + 14, yy + 1, nm, sub)
    S.text(190, 624, 'im bardziej ruchomy odcinek jelita, tym więcej arkad', 12.5, 650, 'middle')
kat = OUT + '/' if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k3work/'
S.save(kat + S.fid + '.svg')
