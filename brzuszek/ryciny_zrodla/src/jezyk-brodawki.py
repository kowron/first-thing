"""jezyk-brodawki: cztery rodzaje brodawek językowych na przekrojach pionowych błony śluzowej (powierzchnia u góry).
Za płaszczyzną przekroju widać dalszy ciąg powierzchni (rzut ukośny liczony z pola wysokości)."""
from _T13_wspolne import *
from _T13_wspolne import _dec

H = 604
S = Svg('jezyk-brodawki', H, 'Cztery rodzaje brodawek językowych w przekroju: okolona, nitkowate, grzybowata i liściaste, z położeniem kubków smakowych i gruczołów surowiczych')
rnd = random.Random(11)
CIE = [(.70, 'musc', .15), (.61, 'musc', .17), (.51, 'musc', .19), (.40, 'musc', .22), (.28, 'cc', .13), (.15, 'cc', .17)]
JAS = [(.875, 'bg', .28), (.93, 'bg', .34), (.972, 'bg', .45)]


def rozm(A, n):
    for _ in range(n):
        B = np.pad(A, 1, mode='edge')
        A = (A + B[2:, 1:-1] + B[:-2, 1:-1] + B[1:-1, 2:] + B[1:-1, :-2]) / 5
    return A


def karta(x, y, w, h):
    S.rect(x, y, w, h, 10, fill='soft', fop=.25, stroke='cc', sw=1, sop=.28)


def falista(wew, fala, okres, ram, faz=0.):
    """pofalowana granica nabłonka i tkanki łącznej (węzły tylko w szczytach i dołkach fali)"""
    r = resample(list(wew.exterior.coords), okres / 2)
    N = normals(resample(list(wew.exterior.coords), okres / 2))
    i = len(r) // 3
    zn = 1 if wew.contains(Point(r[i][0] + N[i][0] * .4, r[i][1] + N[i][1] * .4)) else -1
    q = []
    for i, (p, n) in enumerate(zip(r, N)):
        v = (fala * (.85 + .3 * math.sin(i / 5 + faz))) if i % 2 else 0
        q.append((p[0] + zn * n[0] * v, p[1] + zn * n[1] * v))
    return Polygon(q).buffer(0).intersection(ram)


def lico(name, gorna, y1, grub, fala, okres, nab=(('musc', .13),), rdz=.36, wlok=None, zanik=44, kontur=1.9, dolem=None):
    """Lico przekroju: gorna = gęsty obrys powierzchni (lewo -> prawo). Nabłonek jaśniejszy, pod nim tkanka łączna; dół wygaszony."""
    x0, x1 = gorna[0][0], gorna[-1][0]
    d = polyline(_dec(gorna, .07)) + ' L%s %s L%s %sZ' % (f(x1), f(y1), f(x0), f(y1))
    P_ = Polygon([(x0 - 40, y1 + 40), (x0 - 40, gorna[0][1])] + gorna + [(x1 + 40, gorna[-1][1]), (x1 + 40, y1 + 40)]).buffer(0)
    wew = P_.buffer(-grub, 8)
    if hasattr(wew, 'geoms'):
        wew = max(wew.geoms, key=lambda q: q.area)
    wew = falista(wew, fala, okres, box(x0, 0, x1, y1), .7)
    top = min(p[1] for p in gorna)
    mv = maska(S, name + 'd', lin(S, name + 'g', 0, y1 - zanik, 0, y1, [(0, 'bg', 1), (1, 'bg', 0)]), x0 - 2, top - 4, x1 - x0 + 4, y1 - top + 8)
    S.g(mv)
    u = uzyj(S, name + 'l', d)
    u(fill='bg')
    for k, o in nab:
        u(fill=k, fop=o)
    S.add('<g %s>' % u.clip)
    pg = [wew] if not hasattr(wew, 'geoms') else list(wew.geoms)
    dw = ''.join(smooth(list(g.exterior.coords)[:-1], True) for g in pg if g.area > 3)
    S.path(dw, fill='bg', fop=.4)
    S.path(dw, fill='musc', fop=rdz)
    S.path(dw, stroke='musc', sw=1, sop=.8)
    if wlok:
        S.path(wlok, stroke='musc', sw=1, sop=.42)
    S.eg()
    S.eg()
    if kontur:
        S.path(polyline(_dec(gorna, .07)), stroke='cc', sw=kontur)


def fale(x0, x1, y0, y1, dy=8.5, dx=28, omin=None):
    """ciche faliste pasma tkanki łącznej"""
    D = ''
    y = y0
    while y < y1:
        x = x0 + rnd.uniform(0, dx * .8)
        while x < x1 - 8:
            w = rnd.uniform(.5, .85) * dx
            if not (omin and omin.contains(Point(x + w / 2, y))):
                D += 'M%s %sq%s %s %s %st%s %s' % (f(x), f(y + rnd.uniform(-2, 2)), f(w / 4), f(rnd.uniform(-2.4, -1.2)), f(w / 2), f(rnd.uniform(-.5, .5)), f(w / 2), f(rnd.uniform(-.5, .5)))
            x += dx * rnd.uniform(.9, 1.3)
        y += dy
    return D


# ================================================================= OKOLONA
def okolona(cx, y0, y1, W=131, k_=1.0):
    PROF = [(0, 3.6), (22, 3.9), (42, 3.5), (55, 2.4), (62, -.2), (65.6, -5), (65.8, -12), (63.6, -24), (60.8, -36), (59.6, -44), (62, -50.6), (67.2, -52.4), (72.2, -49.6), (74.2, -41), (75, -28), (75.6, -14),
            (76.8, -5), (80.4, .6), (86, 3), (93, 2.6), (103, -1.2), (116, -5.4), (134, -7.4), (170, -8)]
    lew = [(-x, z + .5 * math.sin(x / 13)) for x, z in PROF]
    pra = [(x, z + .5 * math.sin(x / 17 + 1)) for x, z in PROF]
    os_ = [(x, z) for x, z in cr_pts(lew[::-1] + pra[1:], 7) if abs(x) <= W]
    gorna = [(cx + x, y0 - z) for x, z in os_]
    RH = [0, 22, 42, 55, 62, 65.6, 66.6, 75, 76.2, 80.4, 86, 93, 103, 116, 134, 400]
    ZH = [3.6, 3.9, 3.5, 2.4, -.2, -5, -50, -50, -5, .6, 3, 2.6, -1.2, -5.4, -7.4, -8]
    r2 = random.Random(3)
    GU = [(r2.uniform(-58, 58), r2.uniform(6, 60), r2.uniform(9, 15), r2.uniform(.5, 1.)) for _ in range(12)]

    def h(X, Y):
        R_ = np.hypot(X, Y)
        z = np.interp(R_, RH, ZH)
        for a, b, c, w in GU:
            z = z + np.where(R_ < 63, w * np.exp(-((X - a) ** 2 + (Y - b) ** 2) / (2 * (c / 2) ** 2)), 0)
        return z + np.where(R_ > 80, .5 * np.sin(X / 9.1 + 1.2 * np.sin(Y / 9)) * np.cos(Y / 9.3 + X / 31), 0)
    K, GL = .42, 122
    xs, ss, L, Yq, zz, hit = rzut(h, -W, W, -52, 48, 1.0, K, 0, GL)
    L = L * np.clip(1 + (zz + 7) / 52, .3, 1)                        # w głębi rowka ciemniej
    L = rozm(np.where(hit, L, .8), 1)[::-1]
    gx0, gy0 = cx - W, y0 - ss[-1]
    m = maska(S, 'omm', lin(S, 'om', 0, y0 - 47, 0, y0 - 27, [(0, 'bg', 0), (1, 'bg', 1)]), cx - W - 2, y0 - 50, 2 * W + 4, 110)
    m2 = maska(S, 'ohm', lin(S, 'oh', cx - W, 0, cx + W, 0, [(0, 'bg', 0), (.09, 'bg', 1), (.91, 'bg', 1), (1, 'bg', 0)]), cx - W - 2, y0 - 50, 2 * W + 4, y1 - y0 + 60)
    S.g(m2)
    S.g(m)
    S.rect(cx - W, y0 - 47, 2 * W, 100, fill='bg')
    S.rect(cx - W, y0 - 47, 2 * W, 100, fill='soft', fop=.9)
    S.rect(cx - W, y0 - 47, 2 * W, 100, fill='musc', fop=.22)
    pasma(S, L, gx0, gy0, 1.0, CIE, JAS, .42, 10)
    D = ''
    for _ in range(620):
        X, Y = rnd.uniform(-W, W), rnd.uniform(0, GL)
        R_ = math.hypot(X, Y)
        if R_ < 104 or rnd.random() > (R_ - 96) / 30:
            continue
        s = float(h(np.array(X), np.array(Y))) + K * Y
        l = rnd.uniform(2, 3.6)
        a = rnd.uniform(-.5, .5)
        D += 'M%s %sl%s %s' % (f(cx + X), f(y0 - s), f(a), f(-l))
    S.path(D, stroke='bg', sw=1.1, sop=.85, attrs='transform="translate(-.9 0)"')
    S.path(D, stroke='musc', sw=1, sop=.75)
    for R_, z, o, sw in ((64.4, -2.6, .9, 1.4), (77.6, -2.6, .75, 1.2)):
        S.path(smooth([(cx + R_ * math.cos(a), y0 - z - K * R_ * math.sin(a)) for a in [math.pi * i / 16 for i in range(17)]]), stroke='cc', sw=sw, sop=o)
    S.eg()
    # włókna: snop wchodzący do brodawki, pod nią faliste pasma
    D = ''
    for i in range(12):
        a = -45 + i * 8.2 + rnd.uniform(-1.6, 1.6)
        t = rnd.uniform(0, 9)
        D += smooth([(cx + a * .6 + rnd.uniform(-2, 2), y0 + 70 + rnd.uniform(-5, 6)), (cx + a * .74, y0 + 52), (cx + a * .9 + rnd.uniform(-1.5, 1.5), y0 + 33), (cx + a * 1.04, y0 + 15 + t)])
    D += fale(cx - W, cx + W, y0 + 66, y1 - 8, 9, 30)
    D += fale(cx - W, cx - 84, y0 + 20, y0 + 62, 9, 26) + fale(cx + 86, cx + W, y0 + 20, y0 + 62, 9, 26)
    lico('ok', gorna, y1, 8.4, 2.2, 7.4, wlok=D)
    S.eg()
    # kubki w obu ścianach rowka
    B = []
    for zn in (-1, 1):
        for z in (-13, -20.6, -28.2, -35.8, -43.2):
            xa = np.interp(-z, [5, 12, 24, 36, 44], [65.6, 65.8, 63.6, 60.8, 59.6])
            xb = np.interp(-z, [5, 14, 28, 41, 49.6], [76.8, 75.6, 75, 74.2, 72.2])
            B += [(cx + zn * xa, y0 - z, 180 if zn > 0 else 0), (cx + zn * xb, y0 - z, 0 if zn > 0 else 180)]
    # gruczoły i ich ujścia na dnie rowka
    for zn in (-1, 1):
        grono(S, (cx + zn * 67.2, y0 + 51.6), (cx + zn * 74, y0 + 88), 15, 5.4, 4 + zn, 27, 12, 3.6)
    kubki(S, B, 8.6, 6.4)
    # wydzielina wypłukująca rowek
    for zn in (-1, 1):
        x = cx + zn * 68.6
        S.path(smooth([(x - zn * 1, y0 + 47), (x, y0 + 30), (x + zn * 1.2, y0 + 14), (x + zn * 1.5, y0 - 1)]), stroke='bg', sw=4.4, sop=.75)
        S.path(smooth([(x - zn * 1, y0 + 47), (x, y0 + 30), (x + zn * 1.2, y0 + 14), (x + zn * 1.5, y0 + 1)]), stroke='ven', sw=2.3, extra='marker-end:%s' % ST)


# ================================================================= NITKOWATE
def nitki(x, y, s, seed, gr, tyl=False):
    """wieniec nierównych zrogowaciałych nitek na szczycie pieńka; (x, y) = środek szczytu pieńka"""
    r = random.Random(seed)
    N = [(-1, .74), (1, .7), (-.55, .95), (.5, .9), (-.05, 1.12)]
    if tyl:
        N = N[1:]
    A, C_ = '', ''
    for u, l in N:
        l = l * 23 * s * r.uniform(.84, 1.16)
        bx, by = x + u * 6.1 * s, y + 2.5 * s + abs(u) * 2 * s
        kat = math.radians(-90 + u * 24 + r.uniform(-7, 7))
        ug = u * 2.2 * s + r.uniform(-1.6, 1.6) * s
        tx, ty = bx + l * math.cos(kat), by + l * math.sin(kat)
        mx, my = (bx + tx) / 2 + ug * .5, (by + ty) / 2
        w = 2.5 * s
        A += 'M%s %sQ%s %s %s %sQ%s %s %s %sZ' % (f(bx - w), f(by), f(mx - w * .8), f(my), f(tx), f(ty), f(mx + w * .8), f(my), f(bx + w), f(by))
        C_ += 'M%s %sQ%s %s %s %s' % (f(bx + w * .3), f(by - 2 * s), f(mx + w * .2), f(my), f(bx + (tx - bx) * .8), f(by + (ty - by) * .8))
    S.path(A, fill='bg')
    S.path(A, fill=gr, stroke='cc', sw=1 if not tyl else .9, sop=1 if not tyl else .4)
    if not tyl:
        S.path(C_, stroke='musc', sw=.8, sop=.5)


def pieniek_prof(x, s, r):
    """obrys pieńka (lewo -> prawo) względem poziomu powierzchni: lista (x, z)"""
    w = 7.4 * s
    return [(x - w - 5 * s, .4), (x - w - 1.4 * s, 4 * s), (x - w + .2 * s, 11 * s), (x - w + .8 * s, 17 * s), (x - 4 * s, 20.6 * s), (x, 21.4 * s), (x + 4 * s, 20.4 * s), (x + w - .8 * s, 17 * s), (x + w - .2 * s, 11 * s), (x + w + 1.4 * s, 4 * s), (x + w + 5 * s, .4)]


def tylny_rzad(xs, y, s, seed, gr):
    """dalsze brodawki za płaszczyzną przekroju: jaśniejsze, bez przekroju"""
    r = random.Random(seed)
    for i, x in enumerate(xs):
        q = pieniek_prof(x, s, r)
        d = smooth([(a, y - z) for a, z in q]) + 'Z'
        nitki(x, y - 20 * s, s * .95, seed * 31 + i, gr, True)
        S.path(d, fill='bg')
        S.path(d, fill='musc', fop=.24)
        S.path(smooth([(a, y - z) for a, z in q]), stroke='cc', sw=.9, sop=.4)


def nitkowate(x0, x1, y0, y1):
    n = 5
    s = 1.2
    r = random.Random(4)
    X = [x0 + (x1 - x0) * (i + .5) / n + r.uniform(-1.5, 1.5) for i in range(n)]
    SK = [s * q for q in (.95, 1.08, .9, 1.04, .96)]
    gr = lin(S, 'nn', 0, y0 - 20, 0, y0 - 40, [(0, 'musc', .34), (1, 'bg', .2)])
    m2 = maska(S, 'nhm', lin(S, 'nh', x0, 0, x1, 0, [(0, 'bg', 0), (.07, 'bg', 1), (.93, 'bg', 1), (1, 'bg', 0)]), x0 - 1, y0 - 66, x1 - x0 + 2, y1 - y0 + 70)
    S.g(m2)
    S.rect(x0, y0 - 15, x1 - x0, 20, fill=lin(S, 'nt', 0, y0 - 15, 0, y0, [(0, 'musc', 0), (1, 'musc', .3)]))
    tylny_rzad([(a + b) / 2 for a, b in zip(X, X[1:])] + [X[0] - 14, X[-1] + 14], y0 - 10, .82, 6, lin(S, 'nn2', 0, y0 - 24, 0, y0 - 44, [(0, 'musc', .26), (1, 'bg', .2)]))
    for i, (x, q) in enumerate(zip(X, SK)):
        nitki(x, y0 - 20 * q, q, 40 + i, gr)
    g = [(x0, 0)]
    for x, q in zip(X, SK):
        g += pieniek_prof(x, q, r)
    g += [(x1, 0)]
    g = [(a, y0 - z) for a, z in cr_pts(g, 5)]
    lico('ni', g, y1, 4.2, 2.4, 4.6, wlok=fale(x0, x1, y0 + 9, y1 - 2, 7, 24), zanik=24, kontur=1.7)
    S.eg()
    return X


# ================================================================= GRZYBOWATA
def grzybowata(x0, x1, y0, y1):
    cx = 290
    r = random.Random(9)
    X = [cx - 47, cx + 48]
    gr = lin(S, 'gn', 0, y0 - 20, 0, y0 - 40, [(0, 'musc', .34), (1, 'bg', .2)])
    m2 = maska(S, 'ghm', lin(S, 'gh', x0, 0, x1, 0, [(0, 'bg', 0), (.07, 'bg', 1), (.93, 'bg', 1), (1, 'bg', 0)]), x0 - 1, y0 - 80, x1 - x0 + 2, y1 - y0 + 84)
    S.g(m2)
    S.rect(x0, y0 - 15, x1 - x0, 20, fill=lin(S, 'gt', 0, y0 - 15, 0, y0, [(0, 'musc', 0), (1, 'musc', .3)]))
    tylny_rzad([cx - 66, cx - 32, cx + 33, cx + 65], y0 - 10, .82, 8, lin(S, 'gn2', 0, y0 - 24, 0, y0 - 44, [(0, 'musc', .26), (1, 'bg', .2)]))
    # tylna część czapeczki – kopuła wystająca ponad lico przekroju
    kop = smooth([(cx - 25, y0 - 38), (cx - 21, y0 - 51), (cx - 10, y0 - 59.4), (cx + 2, y0 - 61.4), (cx + 14, y0 - 58), (cx + 23, y0 - 49), (cx + 25.6, y0 - 38)]) + 'Z'
    S.path(kop, fill='bg')
    S.path(kop, fill='art', fop=.5)
    S.path(kop, fill=rad(S, 'gk', cx - 9, y0 - 57, 36, [(0, 'bg', .55), (.4, 'bg', .05), (1, 'cc', .22)]))
    S.path(kop, stroke='cc', sw=1.4)
    for i, x in enumerate(X):
        nitki(x, y0 - 20, 1., 60 + i, gr)
    G = [(-19, .3), (-13.6, 4), (-11.6, 12), (-12.4, 20), (-18, 25), (-24.4, 31), (-26, 38.6), (-22.6, 46), (-13, 51.4), (0, 53.4), (12.6, 51.6), (22.4, 46.4), (26, 39), (24.6, 31.4), (18.4, 25), (12.8, 20), (11.8, 12), (13.8, 4), (19, .3)]
    g = [(x0, 0)] + pieniek_prof(X[0], 1., r) + [(cx + a, b) for a, b in G] + pieniek_prof(X[1], 1., r) + [(x1, 0)]
    g = [(a, y0 - z) for a, z in cr_pts(g, 6)]
    D = fale(x0, x1, y0 + 9, y1 - 2, 7, 24)
    for a in (-8, -4, 0, 4, 8):
        D += smooth([(cx + a * .7, y0 + 4), (cx + a * .8, y0 - 14), (cx + a * 1.2, y0 - 28), (cx + a * 1.9, y0 - 39 + abs(a) * .4)])
    lico('gz', g, y1, 4.4, 2.4, 4.8, wlok=D, zanik=24, kontur=0)
    # żywoczerwona barwa samej brodawki grzybowatej
    cz = Polygon([(x, y) for x, y in g if abs(x - cx) < 27 and y < y0 - .5]).buffer(0)
    S.path(geom_d(cz, .1), fill=lin(S, 'ga', 0, y0 - 26, 0, y0 - 1, [(0, 'art', .44), (1, 'art', 0)]))
    S.path(geom_d(cz, .1), fill=lin(S, 'gc', cx - 24, y0 - 50, cx + 26, y0 - 20, [(0, 'bg', .22), (.4, 'bg', 0), (1, 'cc', 0)]))
    S.path(polyline(_dec(g, .07)), stroke='cc', sw=1.8)
    S.eg()
    B = []
    for a, z, k in ((-15.4, 50.4, 64), (-5.2, 53, 82), (5.4, 53, 98), (15.6, 50.2, 116)):
        B.append((cx + a, y0 - z, k))
    kubki(S, B, 8, 6.2)
    return cx


# ================================================================= LIŚCIASTE
def lisciaste(cx, y0, y1):
    n, P0, SZ = 5, 30., 5.2
    x_ = -(n * P0) / 2
    BR = [(x_ + i * P0 + SZ / 2, x_ + (i + 1) * P0 - SZ / 2) for i in range(n)]      # brzegi fałdów
    W = 126
    pr = [(-W, -4), (x_ - 26, -2.6), (x_ - 11, -.6), (x_ - 4.4, -3.4), (x_ - 2.4, -9), (x_ - .4, -14.5)]
    for i, (a, b) in enumerate(BR):
        c, l, r = (a + b) / 2, -9 if i else -8, -9
        pr += [(a + 1.4, -42), (a + .6, -26)] if i else []
        pr += [(a + .4, l), (a + 2.6, -1), (a + 7.4, 3.2), (c, 4.2), (b - 7.4, 3), (b - 2.6, -1.2), (b - .4, r)]
        pr += [(b - .6, -26), (b - 1.4, -42), (b + SZ / 2, -46.4)] if i < n - 1 else []
    pr += [(-x_ + .4, -14.5), (-x_ + 2.4, -9), (-x_ + 4.4, -3.6), (-x_ + 11, -.8), (-x_ + 26, -2.8), (W, -4)]
    gorna = [(cx + x, y0 - z) for x, z in cr_pts(pr, 5)]
    K, M = .42, .36
    fal = lambda Y: 3.2 * math.sin(Y / 17 + .4) - 3.2 * math.sin(.4)
    Q = lambda X, Y, z: (cx + X - fal(Y) + M * Y, y0 - z - K * Y)
    YY = (0, 8, 18, 30, 42, 56, 70, 84)
    m = maska(S, 'lmm', lin(S, 'lm', 0, y0 - 38, 0, y0 - 17, [(0, 'bg', 0), (1, 'bg', 1)]), cx - W - 2, y0 - 42, 2 * W + 40, 110)
    m2 = maska(S, 'lhm', lin(S, 'lh', cx - W, 0, cx + W, 0, [(0, 'bg', 0), (.1, 'bg', 1), (.9, 'bg', 1), (1, 'bg', 0)]), cx - W - 2, y0 - 50, 2 * W + 4, y1 - y0 + 60)
    S.g(m2)
    S.g(m)
    r_ = lambda **k: S.rect(cx - W, y0 - 42, 2 * W, 62, **k)
    r_(fill='bg')
    r_(fill='soft', fop=.9)
    r_(fill='musc', fop=.3)
    for X in (x_ - 40, -x_ + 34):
        pasmo(S, [Q(X, 2, 0), Q(X, 40, 0), Q(X, 84, 0)], 16, 'bg', .35, 4)
    # wnętrze szczelin
    d = polyline([Q(x_ - 4.4, Y, -3) for Y in YY] + [Q(-x_ + 4.4, Y, -3) for Y in YY[::-1]] + [(cx - x_ - 1, y0 + 12), (cx + x_ + 1, y0 + 12)]) + 'Z'
    d += ''.join('M%s %sh7v36h-7Z' % (f(cx + x_ + i * P0 - 3.5), f(y0 + 11)) for i in range(1, n))
    S.path(d, fill='musc', fop=.75)
    S.path(d, fill='cc', fop=.3)
    # grzbiety fałdów biegnące w głąb jak kartki książki
    DL, DP, DF = '', '', ''
    gr = []
    for i, (a, b) in enumerate(BR):
        L_, R_ = [Q(a + .6, Y, -4) for Y in YY], [Q(b - .6, Y, -7) for Y in YY]
        d = smooth(L_) + 'L' + smooth(R_[::-1])[1:] + 'Z'
        S.path(d, fill='bg')
        S.path(d, fill='soft', fop=.8)
        S.path(d, fill='musc', fop=.2)
        w = b - a
        P1 = [Q(a + w * .66, Y, 2) for Y in YY]
        S.path(smooth(P1) + 'L' + smooth(R_[::-1])[1:] + 'Z', fill='musc', fop=.34)
        P1 = [Q(a + w * .84, Y, -1) for Y in YY]
        S.path(smooth(P1) + 'L' + smooth(R_[::-1])[1:] + 'Z', fill='cc', fop=.14)
        S.path(smooth([Q(a + w * .36, Y, 3.6) for Y in YY]), stroke='bg', sw=6, sop=.55)
        S.path(smooth([Q(a + w * .34, Y, 3.6) for Y in YY]), stroke='bg', sw=2.6, sop=.6)
        DL += smooth(L_)
        DP += smooth(R_)
        for j in range(5):
            Y = 10 + j * 15 + rnd.uniform(-2, 2)
            u = rnd.uniform(.3, .75)
            DF += smooth([Q(a + w * u - 3.6, Y - 1, 2), Q(a + w * u, Y + 1, 3.4), Q(a + w * u + 3.6, Y - 1, 1.6)])
    S.path(DF, stroke='musc', sw=.9, sop=.3)
    S.path(DL, stroke='cc', sw=1.1, sop=.75)
    S.path(DP, stroke='cc', sw=1.1, sop=.75)
    S.eg()
    D = fale(cx - W, cx + W, y0 + 60, y1 - 4, 8, 28)
    for a, b in BR:
        c = (a + b) / 2 + cx
        for q in (-3.4, 0, 3.6):
            D += smooth([(c + q * 1.5, y0 + 54 + rnd.uniform(-3, 3)), (c + q, y0 + 38), (c + q * .9 + rnd.uniform(-1, 1), y0 + 22), (c + q * 1.1, y0 + 11 + rnd.uniform(0, 4))])
    lico('li', gorna, y1, 6.6, 1.7, 5.4, wlok=D, zanik=30)
    S.eg()
    B = []
    for i in range(1, n):
        x = cx + x_ + i * P0
        for z in (-12, -19.4, -26.8, -34.2):
            dx = SZ / 2 + np.interp(-z, [9, 26, 42], [.4, .6, 1.4])
            B += [(x - dx, y0 - z, 180), (x + dx, y0 - z, 0)]
        grono(S, (x, y0 + 45.6), (x + (1 if i % 2 else -1), y0 + 65), 7, 4.4, 20 + i, 11.4, 7, 2.8)
    kubki(S, B, 6.8, 5.6, .85)
    return [cx + x_ + i * P0 for i in range(1, n)]


# ================================================================= MINIATURA
def mini(x, y, co):
    """język z góry (nasada u góry, wierzchołek u dołu), ok. 28 x 44, z miejscem występowania"""
    S.g('transform="translate(%s %s)"' % (f(x), f(y)))
    tr = [(-12.4, 15.4), (-13.2, 22), (-12.2, 30), (-8.6, 38.6), (-3, 43.4), (3, 43.4), (8.6, 38.6), (12.2, 30), (13.2, 22), (12.4, 15.4)]
    na = [(-12.4, 15.4), (-11, 8), (-9.4, 2.4), (-4.6, 0), (0, .6), (4.6, 0), (9.4, 2.4), (11, 8), (12.4, 15.4)]
    dt = smooth(tr) + 'L0 9.6Z'
    dn = smooth(na) + 'L0 9.6Z'
    S.path(dn, fill='bg')
    S.path(dn, fill='musc', fop=.6)
    S.path(dt, fill='bg')
    S.path(dt, fill='hi' if co == 'n' else 'musc', fop=.95 if co == 'n' else .2)
    S.path('M-12.4 15.4L0 9.6L12.4 15.4', stroke='cc', sw=1, sop=.6)
    if co != 'n':
        S.path('M0 16V36', stroke='musc', sw=1.1, sop=.5)
    if co == 'n':
        D = ''
        r = random.Random(2)
        for j in range(7):
            for i in range(6):
                a, b = -9.6 + i * 3.8 + (j % 2) * 1.6, 17.6 + j * 3.7
                if Polygon(tr).buffer(-1.8).contains(Point(a, b)) and b > 12.6 + abs(a) * .47 + 2:
                    D += 'M%s %sv1.5' % (f(a), f(b))
        S.path(D, stroke='cc', sw=.8, sop=.55)
    S.path(smooth(na[:-1] + tr[::-1][:-1], True), stroke='cc', sw=1.4)
    if co == 'o':
        for i in range(-4, 5):
            S.circle(i * 2.45, 13.6 + abs(i) * 1.18, 1.45, fill='hi', stroke='cc', sw=.7)
    if co == 'g':
        D = ''.join('M%s %sh0' % (f(a), f(b)) for a, b in ((-10.4, 21), (-9.8, 26), (-10.2, 30.4), (-7.4, 34.6), (-5.4, 38.6), (-1.6, 40.6), (2.4, 39.8), (6, 37.4), (8, 33.4), (10, 29.4), (10.6, 24.4), (10, 19.6), (-4.4, 29), (4.6, 25)))
        S.path(D, stroke='cc', sw=3.2)
        S.path(D, stroke='art', sw=2.3)
    if co == 'l':
        D = ''
        for zn in (-1, 1):
            for j in range(4):
                D += 'M%s %sl%s .5' % (f(zn * 13.6), f(17.6 + j * 2.7), f(-zn * 5.4))
        S.path(D, stroke='cc', sw=3)
        S.path(D, stroke='hi', sw=1.7)
    S.eg()


ST = S.marker('st', 'ven', .72)
A = (6, 24, 368, 224)
B_ = (6, 254, 180, 158)
C_ = (194, 254, 180, 158)
D_ = (6, 418, 368, 166)
H = S.h = 610
for q in (A, B_, C_, D_):
    karta(*q)
XA, YA = 181, 132
okolona(XA, YA, 245)
nitkowate(14, 178, 379, 409)
XG = grzybowata(202, 366, 379, 409)
XL, YL = 152, 501
SL = lisciaste(XL, YL, 582)
mini(352, 31, 'o')
mini(166, 261, 'n')
mini(354, 261, 'g')
mini(352, 425, 'l')


def naglowek(x, y, tyt, kub, sub):
    S.text(x, y, tyt, 14, 700, halo=False)
    a, b = kubek(S, x + 1, y + 12.4, 0, 11, 7.6)
    if kub.startswith('bez'):
        S.path(a, fill='bg', stroke='cc', sw=1, sop=.7)
        S.path('M%s %sL%s %s' % (f(x + 1), f(y + 18), f(x + 12.4), f(y + 6.8)), stroke='art', sw=1.8)
    else:
        S.path(a, fill='hi', stroke='cc', sw=1)
        S.path(b, stroke='cc', sw=.6, sop=.5)
    S.text(x + 17, y + 16.6, kub, 12.5, 650, halo=False)
    for i, s in enumerate(sub):
        S.text(x, y + 31.4 + 13.8 * i, s, 11.5, 500, op=.82, halo=False)


if not BEZ:
    S.text(374, 16, 'przekroje pionowe, powierzchnia języka u góry', 11.5, 500, 'end', op=.8)
    naglowek(15, 42, 'Brodawka okolona', 'kubki w ścianach rowka', ['największa; 7–12 w jednym szeregu przed bruzdą', 'graniczną; główny narząd smaku'])
    naglowek(15, 272, 'Brodawki nitkowate', 'bez kubków', ['najliczniejsze i najmniejsze;', 'dotyk'])
    naglowek(203, 272, 'Brodawka grzybowata', 'kubki na wierzchu', ['pojedynczo, głównie', 'koniec i brzegi'])
    naglowek(15, 436, 'Brodawki liściaste', 'kubki w ścianach szczelinek', ['brzeg języka, tylna część trzonu'])
    # okolona
    podp(S, 12, 119, 'rowek', (XA - 60, YA - 14.4), sub='kolisty')
    podp(S, 12, 160, 'wał', (XA - 90, YA - .6))
    podp(S, 370, 113, 'brodawka', (XA + 34, YA - 11), strona='p')
    podp(S, 370, 153, ['kubki', 'smakowe'], (XA + 80.4, YA + 20.6), strona='p')
    podp(S, 370, 195, ['gruczoły', 'surowicze', '(Ebnera)'], (XA + 95, YA + 84), strona='p')
    # liściaste
    podp(S, 370, 491, 'fałd', (XL + 72, YL - 13), strona='p')
    podp(S, 370, 510, 'szczelinka', (SL[-1] + .4, YL + 5), strona='p')
    podp(S, 370, 529, ['kubki', 'smakowe'], (SL[-1] + 6.6, YL + 26.8), strona='p')
    podp(S, 370, 561, ['gruczoły', 'surowicze'], (SL[-1] + 7, YL + 66), strona='p')
    # legenda
    x = 12
    kubki(S, [(x, 596, 0)], 10, 7)
    S.text(x + 15, 600, 'kubek smakowy', 11.5, 500)
    grono(S, (118, 590), (118, 596.4), 4, 4, 3, 5, 3.4, 2)
    S.text(130, 600, 'gruczoł surowiczy', 11.5, 500)
    S.path('M232 596H247', stroke='ven', sw=2.3, extra='marker-end:%s' % ST)
    S.text(255, 600, 'wydzielina płucze rowek', 11.5, 500)
zapisz13(S)
