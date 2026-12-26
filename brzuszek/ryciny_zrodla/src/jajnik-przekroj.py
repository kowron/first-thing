"""jajnik-przekroj: jajnik przecięty wzdłuż (przód po lewej): kora z pęcherzykami w kolejnych stadiach, rdzeń, wnęka i krezka z naczyniami; w ramce pęcherzyk dojrzewający."""
from _T13_wspolne import *
from _T13_wspolne import _dec
from shapely.ops import nearest_points

H = 590
S = Svg('jajnik-przekroj', H, 'Jajnik w przekroju podłużnym: kora z pęcherzykami od pierwotnych po ciałko białawe, rdzeń z naczyniami, wnęka i krezka; w ramce pęcherzyk dojrzewający')
rnd = random.Random(5)

# ------------------------------------------------------------------ geometria
F3 = (246, 129, 45.)                                  # pęcherzyk dojrzewający: środek i promień z osłonką
OB = [(125, 112), (128, 95), (136, 78), (149.6, 65.6), (167, 58.6), (186, 56.6), (205, 60), (222, 67), (238, 74), (256, 76), (274, 82), (288.4, 95.6), (296.6, 114), (297.4, 134), (292, 153), (284.4, 169),
      (281.4, 186), (281.4, 203), (282, 220), (282.6, 238), (280.6, 258), (273.6, 281), (260.6, 303), (242, 322), (219, 336.4), (195, 343.6), (172, 342.4), (153, 333.4), (139, 317.6), (130.6, 297), (126, 274), (123.6, 244), (122.6, 210), (122.6, 176), (123.4, 142)]
OBC = cr_pts(OB, 8, True)
JAJ = Polygon(OBC).buffer(0)
RDZ = poly([(112, 127), (134, 123), (156, 121), (176, 125), (190, 138), (197, 156), (204, 172), (214, 186), (219, 203), (215, 220), (203, 236), (190, 250), (178, 264), (160, 272), (138, 276), (112, 278)], True, 8).intersection(JAJ)
C5 = (231, 277, 35, 30)
C6 = (161, 303, 20, 11.5)
P2_ = [(180, 82.6, 10.6), (151, 103, 7.8), (207, 319, 8.4)]           # wtórne: (x, y, r)
PEK = [(281.6, 197), (271, 193), (258, 189.6), (246, 193), (239.6, 201.6), (241, 212), (250, 219.6), (262, 221.4), (274, 218), (282.4, 213.4)]      # jama po pęknięciu, otwarta na powierzchnię


ZN = 1 if JAJ.contains(Point(offset_poly(OBC, 3)[40])) else -1


def ob(g):
    return polyline(_dec(list(g.exterior.coords), .1)) + 'Z'


# ------------------------------------------------------------------ naczynia
def rur(pts, w0, w1, kolor, halo=0, sw=1.3, gest=8):
    c = resample(cr_pts(pts, gest), 1.4)
    w = lambda e: tube(c, w0 + e, w1 + e)[0]
    q = lambda d: polyline(_dec(list(zip(*[iter(float(v) for v in re.findall(r'-?[\d.]+', d))] * 2)), .09)) + 'Z'
    if halo:
        S.path(q(w(sw + 2 * halo)), fill='bg', fop=.8)
    S.path(q(w(sw)), fill='cc')
    S.path(q(w(0)), fill=kolor)
    if w0 > 2.2:
        S.path(smooth(_dec(offset_poly(c, -w0 * .2), .15)), stroke='bg', sw=round(w0 * .22, 2), sop=.5)
    return c


def drzewka(lista, kolor, w=1.5):
    d = ''.join(smooth(p) for p in lista)
    S.path(d, stroke='cc', sw=w + 1)
    S.path(d, stroke=kolor, sw=w)


def przekroje(lista):
    for kol in ('art', 'ven'):
        q = [p for p in lista if p[3] == kol]
        for x, y, r, _, e in q:
            S.ellipse(x, y, r, r * e, fill=kol, stroke='cc', sw=.9, rot=40 * e)
        S.path(''.join('M%s %sh0' % (f(x + .2), f(y + .2)) for x, y, r, _, e in q), stroke='bg', sw=1.7, sop=.75)


# ------------------------------------------------------------------ krezka z naczyniami (za jajnikiem)
def krezka():
    d1 = [(127.4, 98), (118, 88), (105, 85), (93, 91), (86, 106), (83, 140), (81.6, 180), (81.6, 220), (82.6, 260), (86, 290), (94, 306), (107, 313), (121, 310), (131.4, 299)]
    p1 = poly(d1 + [(140, 290), (140, 110)], True, 8)
    d0 = [(x - 5.6, y + (-4 if y < 100 else 4 if y > 298 else 0)) for x, y in d1]
    m = lin(S, 'kr', 74, 0, 124, 0, [(0, 'teal', .3), (1, 'teal', .1)])
    # tylna blaszka
    S.path(smooth(d0) + 'Z', fill='bg')
    S.path(smooth(d0) + 'Z', fill='teal', fop=.3)
    S.path(smooth(d0[1:-1]), stroke='teal', sw=1.8)
    # przestrzeń między blaszkami – wiotka tkanka łączna z naczyniami
    S.path(smooth(d1) + 'Z', fill='bg')
    S.path(smooth(d1) + 'Z', fill='soft3', fop=.5)
    S.path(smooth(d1) + 'Z', fill=m)
    S.path(smooth(d1[:]), stroke='teal', sw=1.9)


AX = [(97, 40), (99.6, 58), (96, 76), (101.6, 94), (97.4, 113), (102, 132), (97.6, 151), (102, 170), (98, 189), (102, 208), (98, 227), (102.4, 246), (98.6, 265), (103, 284), (99.6, 303), (103.6, 322), (102, 340), (105, 356)]
VX = [(111, 40), (110, 60), (112, 80), (110.4, 104), (113, 130), (111, 160), (113.4, 190), (111.4, 220), (113.4, 250), (111.6, 280), (113.6, 306), (116, 332), (118, 356)]
WEJ = [(145, 0), (168, 0), (196, 0), (219, 0), (245, 0)]      # poziomy wejścia naczyń przez wnękę


def naczynia_krezki():
    mv = maska(S, 'nkm', lin(S, 'nkg', 0, 38, 0, 358, [(0, 'bg', 0), (.07, 'bg', 1), (.94, 'bg', 1), (1, 'bg', 0)]), 70, 30, 260, 330)
    S.add('<g %s>' % mv)
    # splot żylny: pień i oka siatki
    drzewka([[(111, a), (106.4, (a + b) / 2 - 3), (106.8, (a + b) / 2 + 3), (111.6, b)] for a, b in ((92, 122), (126, 158), (160, 188), (196, 226), (230, 262), (266, 296))], 'ven', 2.2)
    rur(VX, 4.4, 3.8, 'ven')
    rur(AX, 4.2, 3.4, 'art', .5)
    S.eg()


# ------------------------------------------------------------------ jajnik: lico przekroju
def lico_jajnika():
    d = smooth(OB, True)
    u = uzyj(S, 'jaj', d)
    cien_rzucony(S, u, 3, 4.6, 3, .2)
    u(fill='bg')
    # naczynia wchodzą przez wnękę: lewy brzeg na wysokości rdzenia otwarty
    kora = Polygon(JAJ.exterior).buffer(-5.4)
    kd = ob(kora)
    S.path(kd, fill='soft')
    S.path(kd, fill='musc', fop=.34)
    S.add('<g %s>' % S.clip('kc', kd))
    miekka_linia(S, kd, 'musc', 22, 7, .3, '-3 -4')
    miekka_linia(S, kd, 'bg', 14, 6, .4, '3 4')
    # rdzeń: jaśniejszy i luźniejszy
    miekki(S, RDZ.buffer(-3), 'bg', .8, 5)
    miekki(S, RDZ.buffer(-3), 'musc', .1, 4)
    S.eg()
    # nabłonek płciowy (cienka linia) i pod nim błona biaława; przy wnęce ich nie ma
    ost = [p for p in OBC]
    i0 = min(range(len(ost)), key=lambda i: math.hypot(ost[i][0] - 126.4, ost[i][1] - 103))
    i1 = min(range(len(ost)), key=lambda i: math.hypot(ost[i][0] - 129, ost[i][1] - 291))
    brz = ost[i0:i1 + 1]
    wn = poly([(100, 124), (112, 116), (126, 113), (140, 121), (152, 128), (152, 268), (140, 275), (127, 283), (112, 280), (100, 270)], True, 6)
    miekki(S, wn, 'bg', 1, 3.4)
    miekki(S, wn, 'musc', .13, 3.4)
    S.path(polyline(_dec(offset_poly(brz, 5.4 * ZN), .08)), stroke='cc', sw=.8, sop=.5)
    S.path(polyline(_dec(offset_poly(brz, 2.2 * ZN), .08)), stroke='bone', sw=2.6, sop=.5)
    S.path(polyline(_dec(brz, .08)), stroke='cc', sw=3.4)
    S.path(polyline(_dec(offset_poly(brz, .4 * ZN), .08)), stroke='mix', sw=1.9)
    S.path(polyline(_dec(offset_poly(brz, .4 * ZN), .08)), stroke='bg', sw=.8, dash='1.1 1.7', cap='butt')
    # biała linia: granica nabłonka płciowego i otrzewnej krezki
    for x, y in (brz[0], brz[-1]):
        S.circle(x, y, 2.5, fill='bg', stroke='cc', sw=1.1)
    return u, kora


def zrab(kora, wolne):
    """podścielisko kory: kropkowanie i krótkie włókna opływające pęcherzyki"""
    pole_ = kora.difference(RDZ.buffer(1)).difference(wolne.buffer(1.4))
    gr = [g for g in ([JAJ.exterior] + [q.exterior for q in (wolne.geoms if hasattr(wolne, 'geoms') else [wolne])] + [RDZ.exterior])]
    D, K_, J_ = '', '', ''
    x0, y0, x1, y1 = kora.bounds
    n = 0
    for _ in range(9000):
        if n >= 360:
            break
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if not pole_.contains(Point(x, y)):
            continue
        pt = [(x, y)]
        zn = 1
        for k_ in range(3):
            p = Point(pt[-1])
            q = nearest_points(min(gr, key=lambda g: g.distance(p)), p)[0]
            dx, dy = p.x - q.x, p.y - q.y
            l = math.hypot(dx, dy) or 1
            pt.append((p.x - dy / l * 2.7, p.y + dx / l * 2.7))
        if not all(pole_.contains(Point(q)) for q in pt):
            continue
        D += smooth([pt[0], pt[1], pt[3]])
        n += 1
    S.path(D, stroke='musc', sw=.9, sop=.6)
    n = 0
    while n < 620:
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if pole_.contains(Point(x, y)):
            if n % 3:
                K_ += 'M%s %sh0' % (f(x), f(y))
            else:
                J_ += 'M%s %sh0' % (f(x), f(y))
            n += 1
    S.path(K_, stroke='cc', sw=1.15, sop=.34)
    S.path(J_, stroke='art', sw=1.4, sop=.5)


def pierwotne(kora, wolne):
    """najmniejsze, tuż pod błoną białawą, na całym obwodzie kory (nie przy wnęce)"""
    out = []
    r = random.Random(12)
    L_ = kora.exterior.length
    for i in range(400):
        s = r.uniform(0, L_)
        g = r.choice((4.4, 5.2, 6, 10.4, 11.4))
        p = kora.buffer(-g)
        q = p.exterior.interpolate(s / L_ * p.exterior.length)
        if RDZ.buffer(7).contains(q) or wolne.buffer(3.4).contains(q) or (q.x < 134 and 112 < q.y < 290):
            continue
        if all(math.hypot(q.x - a, q.y - b) > 7.2 for a, b in out):
            out.append((q.x, q.y))
        if len(out) >= 54:
            break
    d = lambda w: ''.join('M%s %sh0' % (f(x), f(y)) for x, y in out)
    S.path(d(0), stroke='cc', sw=6.2, sop=.85)
    S.path(d(0), stroke='soft3', sw=4.4)
    S.path(d(0), stroke='yel', sw=2)
    return out


def wtorny(x, y, r, seed):
    """pęcherzyk wzrastający: wielowarstwowa ściana, pośrodku komórka jajowa"""
    S.circle(x, y, r, fill='bg', stroke='cc', sw=1.2)
    S.circle(x, y, r - .4, fill='soft4')
    S.circle(x, y, r - .4, fill='mix', fop=.28)
    q = random.Random(seed)
    D = ''
    for k_ in range(3):
        rr = r * (.86 - .19 * k_)
        n = int(rr * 2.5)
        D += ''.join('M%s %sh0' % (f(x + rr * math.cos(6.283 * i / n + k_)), f(y + rr * math.sin(6.283 * i / n + k_))) for i in range(n))
    S.path(D, stroke='mix', sw=1.1, sop=.85)
    S.circle(x, y, r * .36, fill='hi', stroke='yel', sw=1)


def dojrzaly(x, y, R_, name, kat, k_=1., kora_=True):
    """pęcherzyk dojrzewający w przekroju: osłonka (dwie błony), warstwa ziarnista, wzgórek jajonośny, jama z cieczą.
    k_ – mnożnik grubości ściany i szczegółów"""
    te, ti, zi = 2.6 * k_, 3.6 * k_, 4.6 * k_
    a = math.radians(kat)
    # błona zewnętrzna
    S.circle(x, y, R_, fill='bg', stroke='cc', sw=1.4)
    S.circle(x, y, R_, fill='musc', fop=.55)
    D = ''
    for j in range(2 if k_ < 1.4 else 3):
        rr = R_ - te * (.3 + .33 * j if k_ >= 1.4 else .3 + .45 * j)
        q = random.Random(j + 3)
        t = 0
        while t < 360:
            w = q.uniform(14, 26)
            D += smooth([(x + rr * math.cos(math.radians(t + w * u)), y + rr * math.sin(math.radians(t + w * u))) for u in (0, .5, 1)])
            t += w + 5
    S.path(D, stroke='cc', sw=.7, sop=.4)
    # błona wewnętrzna – unaczyniona
    r1 = R_ - te
    S.circle(x, y, r1, fill='bg')
    S.circle(x, y, r1, fill='art', fop=.3, stroke='cc', sw=.8, sop=.55)
    n = int(r1 * (.62 if k_ < 1.4 else .52))
    q = random.Random(8)
    P_ = [(6.283 * i / n + q.uniform(-.04, .04)) for i in range(n)]
    rr = r1 - ti * .5
    pk = lambda L_: ''.join('M%s %sh0' % (f(x + rr * math.cos(t)), f(y + rr * math.sin(t))) for t in L_)
    S.path(pk(P_), stroke='cc', sw=round(ti * .78, 1), sop=.55)
    S.path(pk(P_[::2] + P_[1::4]), stroke='art', sw=round(ti * .5, 1))
    S.path(pk(P_[3::4]), stroke='ven', sw=round(ti * .5, 1))
    # warstwa ziarnista ze wzgórkiem
    r2 = r1 - ti
    r3 = r2 - zi
    S.circle(x, y, r2, fill='bg')
    S.circle(x, y, r2, fill='soft4')
    S.circle(x, y, r2, fill='mix', fop=.3, stroke='cc', sw=.9, sop=.8)
    cu = 11.6 * k_ if k_ < 1.4 else 9.6 * k_
    cx, cy = x + (r3 - cu * .55) * math.cos(a), y + (r3 - cu * .55) * math.sin(a)
    jama = Point(x, y).buffer(r3, 32).difference(Point(cx, cy).buffer(cu, 24))
    jama = jama.buffer(-1.8 * k_).buffer(1.8 * k_).buffer(1.6 * k_).buffer(-1.6 * k_)
    dj = smooth(_dec(list(jama.exterior.coords)[:-1], .25), True)
    # ziarna komórek (bez jąder): rzędy kropek
    z = Point(x, y).buffer(r2 - .9, 32).difference(jama.buffer(.6))
    D = ''
    ks = 2.35 * (k_ if k_ < 1.4 else k_ * .82)
    for j in range(int(zi / ks) + 1):
        rr = r2 - 1.2 - j * ks * .92
        m = int(6.283 * rr / ks)
        for i in range(m):
            t = 6.283 * (i + .5 * (j % 2)) / m
            p = (x + rr * math.cos(t), y + rr * math.sin(t))
            if z.contains(Point(p)):
                D += 'M%s %sh0' % (f(p[0]), f(p[1]))
    rj = 4.5 * k_ if k_ < 1.4 else 4. * k_                        # komórka jajowa
    for j in range(1, 9):
        rr = rj + ks * .75 + j * ks * .92 - ks * .5
        m = int(6.283 * rr / ks)
        for i in range(m):
            t = 6.283 * (i + .5 * (j % 2)) / m
            p = (cx + rr * math.cos(t), cy + rr * math.sin(t))
            if z.contains(Point(p)) and math.hypot(p[0] - x, p[1] - y) < r3 - .3:
                D += 'M%s %sh0' % (f(p[0]), f(p[1]))
    S.path(D, stroke='mix', sw=round(ks * .72, 2), sop=.8)
    # jama z cieczą – zagłębienie: cień pod górnym-lewym brzegiem, światło u dołu
    S.path(dj, fill='bg')
    S.path(dj, fill='ven', fop=.13)
    S.add('<g %s>' % S.clip(name + 'j', dj))
    S.path(dj, fill=rad(S, name + 'g', x + r3 * .35, y + r3 * .45, r3 * 1.5, [(0, 'bg', .75), (.45, 'bg', .15), (.62, 'ven', .08), (1, 'ven', .55)]))
    for w, o in ((9, .05), (5.5, .07), (2.6, .1)):
        S.path(dj, stroke='cc', sw=round(w * k_ ** .5, 1), sop=o, attrs='transform="translate(1 1.4)"')
    S.eg()
    S.path(dj, stroke='cc', sw=1.1, sop=.8)
    S.path(smooth([(x + r3 * .74 * math.cos(t), y + r3 * .74 * math.sin(t)) for t in ((.35, .6, .85, 1.1) if k_ < 1.4 else (1.45, 1.65, 1.85, 2.05))]), stroke='bg', sw=2.6 * k_ ** .5, sop=.85)
    # komórka jajowa
    S.circle(cx, cy, rj + .9 * k_, fill='bg')
    S.circle(cx, cy, rj, fill='hi', stroke='cc', sw=1.1)
    S.circle(cx - rj * .2, cy - rj * .24, rj * .42, fill='bg', fop=.45)
    if k_ > 1.4:
        S.circle(cx + rj * .14, cy + rj * .1, rj * .34, fill='yel', fop=.45)
    return dict(te=R_ - te / 2, ti=r1 - ti / 2, zi=r2 - zi / 2, r3=r3, cum=(cx, cy), cu=cu, rj=rj)


def zolte(x, y, rx, ry, name='cz'):
    """ciałko żółte: pofałdowana gruba ściana, nieregularny środek"""
    r = random.Random(4)
    n = 22
    zew = [(x + rx * math.cos(6.283 * i / n) * (1 + (.035 if i % 2 else -.03) + r.uniform(-.02, .02)), y + ry * math.sin(6.283 * i / n) * (1 + (.04 if i % 2 else -.035) + r.uniform(-.02, .02))) for i in range(n)]
    n2 = 18
    ku = [.3, .46, .28, .56, .24, .4, .3, .5, .22, .36, .26, .58, .3, .42, .2, .5, .27, .38]
    wew = [(x - 1 + rx * math.cos(6.283 * i / n2 + .1) * ku[i], y + 1 + ry * math.sin(6.283 * i / n2 + .1) * ku[i] * 1.04) for i in range(n2)]
    dz, dw = smooth(zew, True), smooth(wew, True)
    S.path(dz, fill='bg')
    S.path(dz, fill='hi')
    S.path(dz, fill='yel', fop=.22)
    S.path(dz, fill=rad(S, name + 'g', x - rx * .3, y - ry * .35, rx * 1.35, [(0, 'bg', .5), (.4, 'hi', .1), (1, 'yel', .55)]))
    # bruzdy między fałdami i promieniste sznury
    D, E = '', ''
    for i in range(n2):
        a = 6.283 * i / n2 + .1
        u0, u1 = ((.56, .9) if i % 2 else (.36, .74))
        p = lambda u, da=0: (x + rx * u * math.cos(a + da), y + ry * u * math.sin(a + da))
        if i % 2:
            D += smooth([p(u0), p((u0 + u1) / 2, .04), p(u1, -.02)])
        for da in (-.09, .08):
            E += smooth([p(u0 + .06, da), p(u1 - .04, da * 1.2)])
    S.path(E, stroke='yel', sw=.9, sop=.6)
    S.path(D, stroke='yel', sw=1.6, sop=.85)
    S.path(dw, fill='bg')
    S.path(dw, fill='art', fop=.42)
    S.path(dw, stroke='cc', sw=1, sop=.7)
    S.path(dz, stroke='cc', sw=1.4)
    return poly(zew, True, 4)


def bialawe(x, y, rx, ry):
    P_ = [(x - rx, y + 1), (x - rx * .7, y - ry * .8), (x - rx * .2, y - ry * .62), (x + rx * .2, y - ry), (x + rx * .72, y - ry * .7), (x + rx, y + ry * .1), (x + rx * .66, y + ry * .66), (x + rx * .16, y + ry * .55), (x - rx * .3, y + ry), (x - rx * .78, y + ry * .72)]
    d = smooth(P_, True)
    S.path(d, fill='bg')
    S.path(d, fill='bone', fop=.35)
    D = ''
    for k_ in (-.45, -.1, .25, .55):
        D += smooth([(x - rx * .8, y + ry * k_ * .8 + 1), (x - rx * .3, y + ry * (k_ - .18)), (x + rx * .25, y + ry * (k_ + .12)), (x + rx * .8, y + ry * k_ * .7)])
    S.path(D, stroke='cc', sw=.8, sop=.32)
    S.path(d, stroke='cc', sw=1.3)


# ------------------------------------------------------------------ rdzeń: naczynia
def rdzen():
    r = random.Random(3)
    # żyły (głębiej), potem tętnice – kręte, zwężają się ku korze
    Vv = [[0, (140, 149), (156, 141), (170, 130), (177, 122)], [0, (140, 178), (160, 176), (180, 168), (198, 158), (205, 154)], [0, (140, 206), (160, 208), (184, 203), (206, 204), (232, 207)], [0, (140, 233), (158, 240), (178, 246), (197, 256)], [0, (138, 257), (152, 268), (161, 279), (163, 287)]]
    At = [[0, (138, 138), (152, 129), (162, 117), (166, 103), (172, 96)], [0, (140, 166), (158, 158), (176, 146), (192, 137), (202, 133)], [0, (140, 195), (158, 192), (180, 187), (204, 183), (222, 176), (232, 172)], [0, (140, 221), (160, 224), (182, 226), (204, 232), (219, 243), (222, 248)], [0, (140, 249), (158, 256), (176, 264), (190, 272), (198, 276)]]
    drzewka([[(156, 141), (168, 146), (178, 146)], [(160, 176), (172, 184), (186, 185)], [(184, 203), (194, 212), (208, 217)], [(158, 240), (166, 252), (178, 256)], [(152, 208), (162, 216), (174, 215)], [(180, 168), (190, 172), (199, 169)]], 'ven', 1.5)
    for (y, _), q in zip(WEJ, Vv):
        rur([(111.6, y + 8), (123, y + 9)] + q[1:], 2.9, 1.5, 'ven', .3, 1.2)
    drzewka([[(150, 131), (162, 133), (172, 129), (182, 123)], [(158, 158), (170, 161), (184, 158)], [(158, 192), (168, 199), (180, 197)], [(180, 187), (192, 193), (207, 194), (220, 197)], [(160, 224), (172, 218), (186, 218)], [(182, 226), (190, 236), (200, 243)], [(158, 256), (166, 267), (176, 276), (188, 281)]], 'art', 1.4)
    for i, q in enumerate(At):
        y = WEJ[i][0]
        c = resample(cr_pts([(99.6, y - 4), (110, y - 2.6), (124, y - 1)] + q[1:], 10), 1.)
        N = normals(c)
        w = [(p[0] + n[0] * 1.7 * math.sin(j / 3.1) * min(1, max(0, j - 26) / 10), p[1] + n[1] * 1.7 * math.sin(j / 3.1) * min(1, max(0, j - 26) / 10)) for j, (p, n) in enumerate(zip(c, N))]
        rur(w[::3] + [w[-1]], 2.8, 1.3, 'art', .3, 1.2, 3)
    P_ = []
    zaj = unary_union([LineString(q[1:]).buffer(5) for q in Vv + At])
    t = 0
    while len(P_) < 17 and t < 6000:
        t += 1
        x, y = r.uniform(138, 216), r.uniform(124, 272)
        if RDZ.buffer(-3).contains(Point(x, y)) and not zaj.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 9 for a, b, *_ in P_):
            P_.append((x, y, r.uniform(1.7, 2.7), r.choice(('art', 'ven')), r.uniform(.65, 1)))
    przekroje(P_)
    # wiotka tkanka łączna rdzenia
    D = ''
    for _ in range(46):
        x, y = r.uniform(128, 214), r.uniform(124, 272)
        if RDZ.buffer(-4).contains(Point(x, y)):
            D += 'M%s %sq%s %s %s %s' % (f(x), f(y), f(r.uniform(2, 4)), f(r.uniform(-3, 3)), f(r.uniform(5, 8)), f(r.uniform(-1.5, 1.5)))
    S.path(D, stroke='musc', sw=.8, sop=.4)


def pekniecie():
    """zapadnięty pęcherzyk otwarty na powierzchnię; ciecz i jajo na zewnątrz"""
    c = cr_pts(PEK, 8)
    d = smooth(PEK)
    S.path(d, stroke='bg', sw=9)
    S.path(d, stroke='mix', sw=8, sop=.45)
    S.path(d, stroke='cc', sw=9.6, sop=.16)
    # pofałdowana ściana
    z = resample(c, 4.3)
    N = normals(z)
    zn = 1 if pek.contains(Point(z[9][0] + N[9][0], z[9][1] + N[9][1])) else -1
    fw = [0, 2.6, .2, 3.6, -.4, 2.2, .6, 3.8, 0, 2.8, -.2, 3.4, .4, 2.4, 0, 3.2, .2, 2.6, -.3, 3, 0, 2.2, .2, 2.6, 0]
    fa = [(p[0] + n[0] * zn * fw[i % len(fw)], p[1] + n[1] * zn * fw[i % len(fw)]) for i, (p, n) in enumerate(zip(z, N))]
    fa[0], fa[-1] = (286, 196), (287, 214.6)
    S.path(smooth(fa) + 'Z', fill='bg')
    S.path(smooth(fa) + 'Z', fill='ven', fop=.24)
    S.path(smooth(fa), stroke='cc', sw=1.2)
    # wypływająca ciecz
    w = poly([(262, 199), (276, 199.6), (290, 197), (303, 197.6), (313, 203), (315, 210), (308, 216), (296, 217), (284, 212.4), (270, 212), (260, 210)], True, 8)
    S.path(ob(w), fill='bg', fop=.8)
    S.path(ob(w), fill='ven', fop=.22)
    S.path(smooth([(290, 197), (303, 197.6), (313, 203), (315, 210), (308, 216), (296, 217)]), stroke='ven', sw=1.1, sop=.75)
    for x, y, r_ in ((320.6, 199, 1.7), (322, 215.4, 2.2), (312.6, 222, 1.4)):
        S.circle(x, y, r_, fill='ven', fop=.3, stroke='ven', sw=.8)
    # jajo z otaczającymi komórkami
    S.path(''.join('M%s %sh0' % (f(303 + 6.4 * math.cos(6.283 * i / 11)), f(207 + 6.4 * math.sin(6.283 * i / 11))) for i in range(11)), stroke='mix', sw=2.6)
    S.circle(303, 207, 4.9, fill='hi', stroke='cc', sw=1.2)


# ================================================================= scena główna
S.g('transform="translate(0 4)"')
krezka()
u, KORA = lico_jajnika()
naczynia_krezki()
rdzen()
pek = Polygon(cr_pts(PEK, 8) + [(290, 207)]).buffer(0)
WOL = unary_union([Point(F3[0], F3[1]).buffer(F3[2]), pek.buffer(5), affinity.scale(Point(C5[0], C5[1]).buffer(1), C5[2], C5[3]), affinity.scale(Point(C6[0], C6[1]).buffer(1), C6[2], C6[3])] + [Point(a, b).buffer(r) for a, b, r in P2_])
zrab(KORA, WOL)
PW = pierwotne(KORA, WOL)
for i, q in enumerate(P2_):
    wtorny(*q, i)
ST3 = dojrzaly(*F3, 'f3', 150)
zolte(*C5)
bialawe(*C6)
pekniecie()


def strz(pts):
    """cienka strzałka następstwa stadiów"""
    d = smooth(pts)
    S.path(d, stroke='bg', sw=4.4, sop=.85)
    S.path(d, stroke='cc', sw=1.6, extra='marker-end:%s' % MS)


MS = S.marker('ms', 'cc', .7)
MD = S.marker('md', 'mix', 1)
strz([(154, 76), (159, 77.4), (165.4, 79)])
strz([(192.6, 83.4), (201, 86), (209, 92)])
strz([(284, 173.4), (289, 180), (288.6, 188.6)]) if False else strz([(258, 175), (258.6, 179), (258.8, 184)])
strz([(253, 227.6), (249, 234), (246, 243)])
strz([(199, 292), (192, 297.6), (184.6, 300.6)])
S.path('M319 208.6L338 210.4', stroke='bg', sw=5, sop=.9)
S.path('M319 208.6L336 210.2', stroke='mix', sw=2.6, extra='marker-end:%s' % MD)
S.eg()


# ================================================================= ramka: pęcherzyk dojrzewający z bliska
def ramka(y0, h):
    S.rect(6, y0, 368, h, 10, fill='soft', fop=.25, stroke='cc', sw=1, sop=.3)
    cx, cy, R_ = 82, y0 + h / 2, 63
    q = dojrzaly(cx, cy, R_, 'f0', 27, 1.9)
    return cx, cy, R_, q


Y0 = 463
RX, RY, RR, RQ = ramka(Y0, 142)


def nr(x, y, n, cel=None):
    if cel:
        S.leader([(x, y), cel], r=1.7)
    S.circle(x, y, 8.8, fill='bg', fop=.85)
    S.num(x, y, n, fill='hi')


if not BEZ:
    S.text(8, 18, 'Jajnik przecięty wzdłuż', 14, 700)
    S.text(372, 17, 'widok z boku  ← przód', 11.5, 500, 'end', op=.85)
    podp(S, 174, 46, 'koniec jajowodowy', strona='s')
    S.leader([(182, 50), (184, 61)])
    podp(S, 374, 46, 'nabłonek płciowy', (224, 71.8), strona='p')
    podp(S, 374, 66, 'błona biaława', (259, 83), strona='p')
    podp(S, 8, 58, ['tętnica', 'jajnikowa'], (97.4, 72), sub='i żyła')
    podp(S, 8, 132, ['krezka', 'jajnika'], (80, 142))
    podp(S, 8, 204, ['wnęka', 'jajnika'], (125, 213))
    podp(S, 8, 312, ['gałąź', 'jajnikowa', 'tętnicy', 'macicznej'], (102.6, 346), w=3)
    podp(S, 374, 247, 'rdzeń', (198, 229), strona='p')
    podp(S, 374, 330, 'kora', (221.6, 317), strona='p')
    podp(S, 250, 362, 'koniec maciczny')
    S.leader([(246, 358), (200, 347.6)])
    p1 = min(PW, key=lambda p: math.hypot(p[0] - 140, p[1] - 90))
    nr(133, 66, 1, (p1[0], p1[1] + 4))
    nr(188, 112, 2)
    nr(254, 122, 3)
    nr(319, 187, 4)
    nr(302, 292, 5, (258, 284))
    nr(163, 330, 6)
    for i, (nm, sub) in enumerate([('pęcherzyk pierwotny', 'najpłycej'), ('wtórny, wzrastający', 'głębiej'), ('dojrzewający', 'do 1,5–2,5 cm'), ('pęknięcie, wypada jajo', None), ('ciałko żółte', 'gruczoł dokrewny'), ('ciałko białawe', 'blizna')]):
        x, y = (10, 198)[i // 3], 385 + 18.6 * (i % 3)
        S.num(x + 8, y, i + 1, fill='hi')
        S.text(x + 21, y + 4.3, nm, 12.5, 650, halo=False)
        if sub:
            S.text(x + 21 + szr(nm) + 5, y + 4.3, sub, 11.5, 500, op=.8, halo=False)
    S.text(13, 441, 'Kolejność umowna: w jajniku stadia leżą obok siebie.', 11.5, 500, op=.82, halo=False)
    S.circle(18, 451.4, 2.8, fill='bg', stroke='cc', sw=1.2)
    S.text(27, 455.4, 'biała linia: granica nabłonka płciowego i otrzewnej', 11.5, 500, op=.82, halo=False)
    # ramka
    nr(171, Y0 + 17, 3)
    S.text(184, Y0 + 22, 'Pęcherzyk dojrzewający', 14, 700, halo=False)
    XT = 166
    na = lambda r_, k_: (RX + r_ * math.cos(math.radians(k_)), RY + r_ * math.sin(math.radians(k_)))
    S.text(XT, Y0 + 40, 'osłonka pęcherzyka:', 12.5, 650, halo=False)
    for y, nm, sub, cel in ((57, 'błona zewnętrzna', 'włóknista', na(RQ['te'], -21)), (73, 'błona wewnętrzna', 'z naczyniami', na(RQ['ti'], -10)), (90, 'warstwa ziarnista', None, na(RQ['zi'], 1)),
                            (105.6, 'wzgórek jajonośny', None, (RQ['cum'][0] - RQ['cu'] * .12, RQ['cum'][1] - RQ['cu'] * .7)), (121.2, 'komórka jajowa', None, (RQ['cum'][0] + 2, RQ['cum'][1] + 2.6)), (136.6, 'ciecz pęcherzykowa', None, na(RQ['r3'] * .72, 80))):
        S.text(XT + 12, Y0 + y, nm, 12.5, 650, halo=False)
        if sub:
            S.text(XT + 12 + szr(nm) + 5, Y0 + y, sub, 11.5, 500, op=.8, halo=False)
        S.leader([(XT + 9, Y0 + y - 4.2), (XT + 2, Y0 + y - 4.2), cel])
H = S.h = 612
zapisz13(S)
