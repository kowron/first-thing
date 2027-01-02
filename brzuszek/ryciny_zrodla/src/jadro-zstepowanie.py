import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T06_wspolne import *

H = 606
S = Rys('jadro-zstepowanie', H, 'Zstępowanie jądra w czterech kadrach: jądro schodzi za otrzewną, wzdłuż tylnej ściany wyrostka pochwowego, do moszny')
Y1, H1, H2 = 44, 232, 262
Y2 = Y1 + H1 + 8
RAMY = {1: (8, Y1, 178, H1), 2: (194, Y1, 178, H1), 3: (8, Y2, 178, H2), 4: (194, Y2, 178, H2)}


class Kadr:
    """kadr nr n; współrzędne miejscowe (0..178, 0..wys.) -> rysunek"""
    def __init__(self, n):
        self.n = n
        self.x, self.y, self.w, self.h = RAMY[n]

    def __call__(self, *p):
        if len(p) == 2 and not isinstance(p[0], (tuple, list)):
            return (self.x + p[0], self.y + p[1])
        p = p[0] if len(p) == 1 else p
        return [(self.x + a, self.y + b) for a, b in p]


# ---------------------------------------------------------------- wspólne zarysy (miejscowe): przód = lewa strona
SK1 = [(23, 30), (22, 60), (21, 86), (22, 108), (24, 126), (18, 142), (15, 158), (20, 175), (34, 186), (52, 184), (68, 172), (78, 158), (90, 152), (112, 155), (140, 160), (184, 164)]
MI1 = [(41, 30), (40, 60), (39, 86), (40, 106), (43, 124), (52, 138), (64, 145), (80, 142), (92, 140), (112, 143), (140, 148), (184, 152)]
MZ1 = [(28, 30), (27, 60), (26, 86), (27, 108), (32, 126), (45, 145), (62, 152), (80, 149), (92, 146), (112, 149), (140, 154), (184, 158)]
SK2 = [(23, 30), (22, 60), (21, 86), (22, 108), (25, 124), (19, 140), (10, 162), (8, 184), (17, 206), (36, 220), (56, 220), (76, 208), (86, 188), (87, 168), (83, 155), (92, 150), (112, 153), (140, 159), (184, 164)]
MI2 = [(41, 30), (40, 60), (39, 86), (41, 106), (44, 120), (37, 138), (23, 162), (20, 183), (27, 200), (40, 209.5), (54, 209.5), (68, 200), (75, 186), (76, 169), (74, 154), (77, 142), (90, 137), (112, 141), (140, 147), (184, 152)]
GZ = 8        # zagęszczenie krzywych


def cialo(K, sk, mi, mz=None):
    """powłoki: skóra różowa, warstwa mięśniowo-powięziowa czerwonawa, wnętrze blade; tylna ściana brzucha – pas mięśniowy"""
    if K.n > 2:                 # ta sama ściana co w kadrze 2
        k0 = Kadr(2)
        S.add('<use href="#%s" transform="translate(%s %s)"/>' % (S.id('cialo'), f(K.x - k0.x), f(K.y - k0.y)))
        return
    S.g('id="%s"' % S.id('cialo%s' % ('' if K.n == 2 else '1')))
    sg, mg = cr_pts(K(sk), GZ), cr_pts(K(mi), GZ)
    X1, Y0 = K.x + 178, K.y + 30
    wn = polyline(LineString(sg).simplify(.15).coords) + 'L%s %sZ' % (f(X1 + 6), f(Y0))
    S.path(wn, fill='cc', fop=.09, attrs='transform="translate(1.5 2.5)"')
    S.path(wn, fill='bg')
    S.path(wn, fill='soft', fop=.85)
    # tylna ściana brzucha
    TS = K([(152, 28), (153, 60), (151, 95), (150, 122), (154, 150), (184, 156), (184, 28)])
    dt = smooth(TS[:5], False) + 'L%s %sL%s %sZ' % tuple(f(v) for p in TS[5:] for v in p)
    S.path(dt, fill='musc', fop=.5)
    A, B = cr_pts(TS[:4]), cr_pts(K([(176, 28), (177, 60), (176, 95), (176, 122)]))
    wlokna(S, A, B, 5, .12, .95, kolor='musc', sw=1.2, op=.75, seed=K.n + 3)
    S.path(smooth(TS[:5], False), stroke='cc', sw=1.1, sop=.55)
    # skóra i warstwa mięśniowo-powięziowa
    wew = offset_poly(sg, 5) if Polygon(sg + [(X1 + 6, Y0)]).contains(Point(offset_poly(sg, 5)[40])) else offset_poly(sg, -5)
    zew = cr_pts(K(mz), GZ) if mz else wew
    pm = Polygon(zew + mg[::-1]).buffer(0)
    ps = Polygon(sg + wew[::-1]).buffer(0)
    d = gd(ps, .4)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.32)
    if mz:
        d = gd(Polygon(wew + zew[::-1]).buffer(0), .25)
        S.path(d, fill='bg')
        S.path(d, fill='soft3', fop=.8)
        tluszcz4(S, Polygon(wew + zew[::-1]).buffer(-1.2), r=3.6, seed=5, op=.5)
        S.path(smooth(LineString(zew).simplify(.2).coords, False), stroke='cc', sw=.8, sop=.4)
    d = gd(pm, .4)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.86)
    # włókna wzdłuż warstwy
    D = ''
    m = 60
    a = [point_at(zew, arclen(zew)[-1] * i / m) for i in range(m + 1)]
    b = [mg[min(range(len(mg)), key=lambda k: (mg[k][0] - p[0]) ** 2 + (mg[k][1] - p[1]) ** 2)] for p in a]
    for u in (.36, .68):
        q = [(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u) for p, r in zip(a, b)]
        D += smooth(q[1:-1:2], False)
    S.path(D, stroke='cc', sw=.8, sop=.32, dash='7 3 11 3')
    S.path(smooth(LineString(wew).simplify(.3).coords, False), stroke='cc', sw=.8, sop=.4)
    S.path(smooth(LineString(mg).simplify(.2).coords, False), stroke='cc', sw=1, sop=.6)
    S.path(smooth(K(sk), False), stroke='cc', sw=1.7)
    S.eg()


def jama(K, pts, n=None):
    """jama otrzewnej: pts od góry przy ścianie przedniej do góry przy ścianie tylnej"""
    d = smooth(K(pts), False) + 'Z'
    S.path(d, fill='bg')
    S.path(d, fill=S.lingrad('j%d' % K.n, 0, K(0, 30)[1], 0, K(0, 130)[1], [(0, 'teal', .1), (1, 'teal', .3)], 'userSpaceOnUse'))


def otrzewna(K, pts, w=2.6):
    d = smooth(K(pts), False)
    S.path(d, stroke='bg', sw=w + 2.6, sop=.85)
    S.path(d, stroke='cc', sw=w + 1.3, sop=.75)
    S.path(d, stroke='teal', sw=w)


def jadrowod(K, pts, w0, w1, nm, n=5, roz=1.9):
    """prążkowane, żółtawe pasmo z włókien, na końcu rozchodzących się w tkance"""
    c = os_gesta(K(pts), 10)
    Lc, Nc = arclen(c), normals(c)
    P_ = []
    for i in range(n):
        u = (i / (n - 1) - .5) * 2
        q = []
        for p, s_, m in zip(c, Lc, Nc):
            t_ = s_ / Lc[-1]
            w = (w0 + (w1 - w0) * t_) / 2 * (1 + (roz - 1) * max(0, (t_ - .8) / .2) ** 1.6)
            q.append((p[0] + m[0] * u * w * .8, p[1] + m[1] * u * w * .8))
        P_.append(q[:len(q) - (3 if i % 2 else 0)])
    g = round((w0 + w1) / 2 / n * 1.12, 1)
    D = ''.join(smooth(q[::7] + [q[-1]], False) for q in P_)
    S.path(D, stroke='cc', sw=g + 2.4, sop=.9)
    S.path(D, stroke='bg', sw=g)
    S.path(D, stroke='yel', sw=g, sop=.42)
    S.path(''.join(smooth(offset_poly(q, -.35)[1:-3:9], False) for q in P_), stroke='bg', sw=.7, sop=.6)


def jadro(K, cx, cy, k, th, nm, a=2.25, b=1.5, naj=True):
    J = Jadro(*K(cx, cy), k, th=th, a=a, b=b)
    if naj:
        NA_ = [(-34, .0), (-26, .4), (-14, .74), (2, .86), (20, .8), (40, .66), (60, .56), (85, .54), (110, .54), (135, .52), (155, .5), (168, .36), (176, .1)]
        q = [J.E(x, y) for x, y in NA_] + [J.E(x, -.2) for x in range(170, -34, -20)]
        dn = smooth(q, True)
        S.path(dn, fill='bg', stroke='cc', sw=2.4, extra='paint-order:stroke')
        S.path(dn, fill='soft2')
        S.path(dn, fill='oth', fop=.42)
        D = ''
        for x in range(-16, 160, 13):
            p, r = J.E(x, .08), J.E(x + 7, .5)
            D += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(r[0]), f(r[1]))
        S.path(D, stroke='oth', sw=1.2, sop=.8)
    dj = smooth(J.obrys(), True)
    bryla(S, nm, dj, baza='soft4', ton='ven', t0=.02, t1=.4, glebia=max(3, k * .5), kontur=1.5, rzut=None, blask=.5, ciemny=.04, lekka=True)
    S.path(d_o([J.E(q, -.42) for q in (300, 280, 255)]), stroke='bg', sw=round(k * .24, 1), sop=.8)
    return J


def naczynia(K, pts, w=2.2):
    c = os_gesta(K(pts), 10)
    for dv, kl in ((1.7, 'ven'), (-1.7, 'art')):
        d = smooth(offset_poly(c, dv)[::5], False)
        S.path(d, stroke='cc', sw=w + 1.5, sop=.8)
        S.path(d, stroke=kl, sw=w)
    return c


def nasieniowod(K, pts, w=4):
    c = os_gesta(K(pts), 10)
    przewod(S, c, w, 'oth', tlo=.3, obrys=1, co=4, blask=.6, cien=.12)
    S.circle(c[-1][0], c[-1][1], w / 2, fill='soft2', stroke='cc', sw=1)          # przecięty koniec
    S.circle(c[-1][0], c[-1][1], .8, fill='cc')
    return c


def ramka(K, tyt, pod_):
    P3.wygas(S, 'w%d' % K.n, K.x, K.y, 178, 60, 0, K.y + 36, 0, K.y + 50, a0=1, a1=0)
    P3.wygas(S, 'p%d' % K.n, K.x + 130, K.y + 30, 50, 150, K.x + 160, 0, K.x + 177, 0)
    S.eg()
    S.rect(K.x, K.y, K.w, K.h, 10, fill='none', stroke='cc', sw=1, sop=.35)
    if BEZ:
        return
    S.num(K.x + 15, K.y + 15, K.n, r=8, fill='hi')
    S.text(K.x + 29, K.y + 19.3, tyt, 12.5, 700)
    S.text(K.x + 29, K.y + 33, pod_, 11.5, 500, op=.85)


def start(K):
    S.g(S.clip('c%d' % K.n, 'M%s %sh%sv%sh-%sZ' % (K.x + .5, K.y + .5, K.w - 1, K.h - 1, K.w - 1)))


# ================================================================ KADR 1: 2.–3. miesiąc
K = Kadr(1)
start(K)
cialo(K, SK1, MI1, MZ1)
O1 = [(46, 28), (45, 60), (44, 86), (45, 106), (49, 118), (56, 127), (61, 130), (66, 124), (75, 116), (90, 110), (102, 104), (109, 97), (112, 86), (112, 72), (116, 58), (125, 51), (136, 49), (143, 42), (144, 28)]
jama(K, O1)
# krezka: cienka tkanka między jądrem a tylną ścianą
kz = K([(122, 54), (136, 51.5), (151, 54), (150.5, 80), (150, 104), (138, 103), (124, 104)])
S.path(d_z(kz), fill='bg', fop=.8)
S.path(d_z(kz), fill='teal', fop=.12)
D = ''
for i in range(6):
    y = 58 + 8 * i
    D += d_o(K([(130, y + 2.5), (140, y + 1), (150.5, y - .5)]))
S.path(D, stroke='cc', sw=.9, sop=.3)
jadrowod(K, [(118, 97), (113, 107), (99, 116), (82, 123), (70, 132), (60, 147), (46, 169)], 7, 11, 'g1')
J1 = jadro(K, 123, 79, 8.6, 7, 'j1b', a=2.7, b=1.0, naj=False)
otrzewna(K, O1)
ramka(K, '2.–3. miesiąc', 'zstępowanie wewnętrzne')

# ================================================================ KADR 2: 7. miesiąc
K = Kadr(2)
start(K)
cialo(K, SK2, MI2)
O2 = [(46, 28), (45, 60), (44, 86), (46, 104), (49, 118), (45, 138), (36, 158), (31, 176), (33, 191), (39, 196), (46, 191), (49, 176), (53, 158), (60, 140), (67, 126), (73, 113), (79, 100), (87, 89), (99, 82), (113, 81), (127, 74), (138, 56), (142, 28)]
jama(K, O2)
jadrowod(K, [(96, 118), (84, 128), (73, 144), (66, 164), (60, 182), (53, 205)], 8, 11, 'g2')
nasieniowod(K, [(109, 117), (115, 122), (126, 127), (140, 132)], 3.6)
naczynia(K, [(112, 102), (126, 96), (139, 80), (147, 58), (149, 28)])
J2 = jadro(K, 101, 105, 7.6, 30, 'j2b')
otrzewna(K, O2)
ramka(K, '7. miesiąc', 'wyrostek wrasta do moszny')

# ================================================================ KADR 3: 8. miesiąc
K = Kadr(3)
start(K)
cialo(K, SK2, MI2)
O3 = [(46, 28), (45, 60), (44, 86), (46, 104), (50, 118), (48, 134), (40, 148), (30, 162), (26, 180), (31, 196), (42, 203), (52, 203), (53, 198), (43, 192), (37, 180), (38, 168), (45, 158), (54, 152), (59, 142), (62, 130), (69, 119), (80, 111), (98, 106), (116, 97), (130, 82), (138, 60), (142, 28)]
jama(K, O3)
n3 = [(84, 118), (100, 112), (120, 103), (137, 88), (147, 64), (149, 28)]
naczynia(K, [(66, 168), (67, 152), (69, 136), (75, 125)] + n3)
V3 = [(62, 199), (72, 194), (74, 182), (73, 168), (74, 152), (76, 138), (83, 126), (95, 121), (110, 123), (125, 128), (140, 132)]
nasieniowod(K, V3)
jadrowod(K, [(58, 194), (56, 200), (54, 206), (51, 211.5)], 8, 11, 'g3', 5, 2.3)
J3 = jadro(K, 54, 178, 8.6, 14, 'j3b')
otrzewna(K, O3)
ramka(K, '8. miesiąc', 'zstępowanie zewnętrzne')

# ================================================================ KADR 4: po zstąpieniu
K = Kadr(4)
start(K)
cialo(K, SK2, MI2)
O4 = [(46, 28), (45, 60), (44, 86), (46, 102), (51, 111), (57, 115.5), (62, 116), (69, 112), (80, 109), (98, 106), (116, 97), (130, 82), (138, 60), (142, 28)]
jama(K, O4)
naczynia(K, [(66, 168), (67, 152), (69, 136), (75, 125)] + n3)
nasieniowod(K, V3)
WO = [(54, 202), (51, 205), (41, 204.5), (30, 197), (24, 181), (28, 164), (40, 154), (53, 150), (61, 152), (64, 158)]        # blaszka ścienna
WT = [(64, 158), (54, 157), (45, 160), (38, 169), (37, 181), (43, 192), (51, 198), (54, 202)]                 # blaszka trzewna
dw = smooth(K(WO), False) + 'L' + smooth(K(WT), False)[1:] + 'Z'
S.path(dw, fill='bg')
S.path(dw, fill='teal', fop=.24)
jadrowod(K, [(59, 194), (58, 200), (56, 206), (54, 212)], 6, 8, 'g4', 4, 2.4)
J4 = jadro(K, 54, 178, 8.6, 14, 'j4b')
S.path(d_o(K([(61, 119), (59, 129), (55, 140), (54, 149)])), stroke='bg', sw=4.4, sop=.8)
S.path(d_o(K([(61, 119), (59, 129), (55, 140), (54, 149)])), stroke='teal', sw=2, dash='4 3')
otrzewna(K, O4)
otrzewna(K, WO + WT[1:-1], 2.2)
ramka(K, 'po zstąpieniu', 'góra wyrostka zarasta')

def strzalka(K, pts, kolor, w=2.4, g=1.0, nm='s'):
    d = d_o(K(pts))
    S.path(d, stroke='bg', sw=w + 2.8, sop=.85)
    S.path(d, stroke=kolor, sw=w, attrs='marker-end="%s"' % S.marker(nm, kolor, g))


strzalka(Kadr(1), [(103, 66), (102.8, 74), (101.6, 83)], 'mix', 2.6, 1.0, 's1')
strzalka(Kadr(2), [(57, 124), (50, 142), (42, 160), (39, 176)], 'teal', 2.2, .85, 's2')
strzalka(Kadr(3), [(97, 168), (97.5, 190), (95, 211)], 'mix', 3.4, 1.3, 's3')

if BEZ:
    zapisz6(S)
    sys.exit()

# ================================================================ podpisy
S.text(12, 19, 'Zstępowanie jądra', 14, 700)
S.text(368, 19, 'przekrój przednio-tylny, schemat', 11.5, 500, 'end', .8)
S.text(12, 36, '← przód', 11.5, 500, op=.8)
S.text(368, 36, 'tył →', 11.5, 500, 'end', .8)
S.text(190, 36, 'jądro cały czas leży za otrzewną', 11.5, 650, 'middle', fill='teal')


def pd(K, x, y, nm, pts, anchor='start', sub=None, fill=None, r=1.9):
    a, b = K(x, y)
    pod(S, a, b, nm, K(pts) if pts else None, sub, anchor, fill=fill, r=r)


K = Kadr(1)
pd(K, 54, 60, 'jądro', [(89, 56), (98, 56), (122, 65)])
pd(K, 51, 101, 'otrzewna', [(50, 97), (44.8, 95)], fill='teal')
pd(K, 172, 182, 'krezka jądra', [(143, 170), (142, 160), (142, 90)], 'end')
pd(K, 172, 203, 'jądrowód', [(111, 199), (103, 195), (90, 120)], 'end')

S.text(*K(12, 222), 'biernie, bo rośnie ściana tylna', 11.5, 500, op=.8)

K = Kadr(2)
pd(K, 53, 62, ['wyrostek', 'pochwowy'], [(60, 80), (55, 116)], fill='teal')
pd(K, 172, 174, 'jądrowód', [(111, 170), (102, 168), (72, 147)], 'end')
pd(K, 172, 194, 'osłonki', [(125, 190), (114, 190), (76, 179)], 'end', ['z warstw ściany', 'brzucha'])

K = Kadr(3)
pd(K, 53, 62, ['otwarty', 'wyrostek', 'pochwowy'], [(60, 94), (54, 129)], fill='teal')
pd(K, 172, 184, ['naczynia', 'jądrowe'], [(149, 172), (149, 60)], 'end')
pd(K, 172, 220, 'nasieniowód', [(113, 208), (113, 124.5)], 'end')
pd(K, 12, 246, 'jądro', [(38, 235), (52, 180)])
S.text(*K(172, 246), 'po prawej nieco później', 11.5, 500, 'end', .8)

K = Kadr(4)
pd(K, 50, 62, ['pozostałość', 'wyrostka', 'pochwowego'], [(62, 94), (57.6, 134)], fill='teal')
pd(K, 172, 181, ['jama', 'surowicza', 'moszny'], [(108, 196), (100, 197), (42, 199.5)], 'end')
pd(K, 10, 238, ['osłonka', 'pochwowa'], [(30, 227), (28, 194.5)])
pd(K, 90, 238, ['więzadło', 'mosznowe'], [(87, 234), (80, 231), (56, 210)])

# ================================================================ trzy równania
Y = Y2 + H2 + 17
for i, (a, b, kl) in enumerate((('wyrostek pochwowy, góra', 'zarasta', 'teal'), ('wyrostek pochwowy, dół', 'osłonka pochwowa jądra', 'teal'), ('jądrowód', 'więzadło mosznowe', 'yel'))):
    y = Y + 17 * i
    S.path('M%s %sL%s %s' % (14, y - 4, 26, y - 4), stroke='cc', sw=6.4)
    S.path('M%s %sL%s %s' % (14, y - 4, 26, y - 4), stroke='bg', sw=4.6)
    S.path('M%s %sL%s %s' % (14, y - 4, 26, y - 4), stroke=kl, sw=4.6, sop=1 if kl == 'teal' else .55, dash='.1 6' if i == 0 else None)
    S.text(36, y, a, 12.5, 650)
    S.path('M196 %sL214 %sM209.5 %sL214.5 %sL209.5 %s' % (y - 4, y - 4, y - 8, y - 4, y), stroke='cc', sw=1.5, sop=.75)
    S.text(224, y, b, 12.5, 650)
print('dół', Y + 34)
zapisz6(S)
