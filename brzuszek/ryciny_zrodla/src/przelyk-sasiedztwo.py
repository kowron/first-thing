from _R15_wspolne import *

H = 772
S = Svg('przelyk-sasiedztwo', H, 'Sąsiedztwo przełyku na czterech przekrojach poprzecznych: część szyjna, część piersiowa na wysokości Th4 i poniżej rozdwojenia tchawicy, część brzuszna')
CX = 190
W0, WYS = 192, 146          # okno przekroju
RZ = [66, 246, 426, 606]    # górne krawędzie okien


def U(i):
    return lambda x, y: (CX + x, RZ[i] + y)


def T(i, p):
    return [(CX + x, RZ[i] + y) for x, y in p]


def linia_p(pts, w, k, dash=None):
    d = smooth(pts)
    S.path(d, stroke='bg', sw=w + 2, sop=.9)
    S.path(d, stroke=k, sw=w, dash=dash)


def okno(i):
    x0, y0 = CX - W0 / 2, RZ[i]
    S.rect(x0, y0, W0, WYS, 14, fill='soft3', fop=.42)
    S.defs.append('<clipPath id="%s"><rect x="%s" y="%s" width="%s" height="%s" rx="14"/></clipPath>' % (S.id('o%d' % i), f(x0), f(y0), f(W0), f(WYS)))
    S.g('clip-path="%s"' % S.ref('o%d' % i))


def ramka(i):
    S.eg()
    S.rect(CX - W0 / 2, RZ[i], W0, WYS, 14, stroke='cc', sw=1.3, sop=.55)


def przelyk(i, x, y, a, b, otw=False, rot=0):
    """Przełyk w przekroju: poświata, błona mięśniowa z dwiema warstwami, tkanka podśluzowa, pofałdowane światło."""
    n = 'p%d' % i
    x, y = CX + x, RZ[i] + y
    E = lambda ka, kb, dod=0: [(x + ka * math.copysign(abs(math.cos(t)) ** .82, math.cos(t)), y + kb * math.copysign(abs(math.sin(t)) ** .9, math.sin(t))) for t in [2 * math.pi * k / 28 for k in range(28)]]
    S.g('transform="rotate(%s %s %s)"' % (rot, f(x), f(y)))
    d = smooth(E(a, b), True)
    u = uzyj(S, n, d)
    for w, o in ((13, .16), (9, .28), (5.5, .5)):
        S.path(d, stroke='hi', sw=w, sop=o)
    u(fill='bg')
    u(fill='musc', fop=.95)
    # warstwa podłużna – kropki, okrężna – łuki
    q = ''
    for t in [2 * math.pi * k / 34 for k in range(34)]:
        c, s = math.cos(t), math.sin(t)
        q += 'M%s %sh0' % (f(x + (a - 2) * math.copysign(abs(c) ** .82, c)), f(y + (b - 2) * math.copysign(abs(s) ** .9, s)))
    S.path(q, stroke='bg', sw=1.5, sop=.75)
    S.path(smooth(E(a - 3.9, b - 3.6), True), stroke='cc', sw=.7, sop=.55)
    S.path(smooth(E(a - 5.8, b - 5.2), True), fill='bg', stroke='cc', sw=.7)
    S.path(smooth(E(a - 5.8, b - 5.2), True), fill='soft')
    if otw:      # światło taśmowate, otwarte: płytkie, zaokrąglone fałdy podłużne
        la, lb = a - 9.5, b - 7.6
        sw = []
        for k in range(96):
            g = 2 * math.pi * k / 96
            q = .8 * math.cos(13 * g)
            sw.append((x + (la + q) * math.copysign(abs(math.cos(g)) ** .7, math.cos(g)), y + (lb + q) * math.copysign(abs(math.sin(g)) ** .8, math.sin(g))))
        dl = smooth(sw[::2], True)
        S.path(dl, stroke='musc', sw=2.6, sop=.45)
        S.path(dl, fill='cc', fop=.5, stroke='cc', sw=.8)
    else:        # ściany przylegają: światło w kształcie spłaszczonej gwiazdki
        la, lb = a - 9.5, b - 6.8
        q = ''
        for g_, w_ in ((-4, 1), (38, .72), (74, .8), (128, .75), (176, 1), (222, .8), (270, .7), (318, .85)):
            g = math.radians(g_)
            ex, ey = x + la * w_ * math.cos(g), y + lb * w_ * math.sin(g)
            q += 'M%s %sQ%s %s %s %s' % (f(x + .2 * la * math.cos(g)), f(y), f(x + .5 * la * math.cos(g)), f(y + .15 * lb * math.sin(g)), f(ex), f(ey))
        q += 'M%s %sh%s' % (f(x - .22 * la), f(y), f(.44 * la))
        S.path(q, stroke='musc', sw=3.4, sop=.4)
        S.path(q, stroke='cc', sw=1.1, sop=.85)
    S.path(d, stroke='bg', sw=2, sop=.35, attrs='transform="translate(1 1.4)" clip-path="%s"' % S.ref(n + '-c'))
    u(stroke='cc', sw=1.8)
    S.eg()


def tchawica(i, x, y, r=22):
    x, y = CX + x, RZ[i] + y
    zew = [(x - r * .72, y + r * .84), (x - r * .98, y + r * .3), (x - r * .92, y - r * .45), (x - r * .45, y - r * .95), (x + r * .45, y - r * .95), (x + r * .92, y - r * .45), (x + r * .98, y + r * .3), (x + r * .72, y + r * .84)]
    kon = zew + [(x, y + r * .72)]
    d = dseg(zew, [zew[-1], (x + r * .3, y + r * .76), (x - r * .3, y + r * .76), zew[0]])
    u = uzyj(S, 'tc%d' % i, d)
    cien_rzucony(S, u, 1.2, 2, 1.6, .18)
    u(fill='bg')
    u(fill='soft')
    u(fill='musc', fop=.3)
    # chrząstka – podkowa otwarta ku tyłowi
    os_ = cr_pts([(x + (px - x) * .85, y + (py - y) * .85) for px, py in zew], 8)
    S.path(smooth(os_[::4]), stroke='cc', sw=6.6)
    S.path(smooth(os_[::4]), stroke='bg', sw=5)
    S.path(smooth(os_[::4]), stroke='soft4', sw=5)
    S.path(smooth(offset_poly(os_, 1.1)[::4]), stroke='bg', sw=1.3, sop=.85)
    k = .62
    sw = smooth([(x + (px - x) * k, y + (py - y) * k) for px, py in zew], True)
    S.path(sw, stroke='musc', sw=3, sop=.5)
    S.path(sw, fill='cc', fop=.55, stroke='cc', sw=1)
    u(stroke='cc', sw=1.6)


def krag(i, y, a=50, b=30, seed=4):
    g = W([(CX + px * a, RZ[i] + y + py * b) for px, py in [(-1, .1), (-.86, -.55), (-.45, -.88), (0, -.94), (.45, -.88), (.86, -.55), (1, .1), (.95, 1.2), (.4, 2), (-.4, 2), (-.95, 1.2)]])
    return kosc_c(S, 'kr%d' % i, g, 2.6, seed, 5, 1.6)


def pluco(i, p, name):
    """płuco (tło) i opłucna śródpiersiowa na jego brzegu; p – linia opłucnej od przodu ku tyłowi"""
    s = -1 if p[0][0] < 0 else 1
    d = smooth(T(i, p)) + 'L%s %sL%s %sZ' % (f(CX + s * 110), f(RZ[i] + 160), f(CX + s * 110), f(RZ[i] - 20))
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='ven', fop=.16)
    pg_ = Polygon(cr_pts(T(i, p), 8) + [(CX + s * 98, RZ[i] + 150), (CX + s * 98, RZ[i] - 5)]).buffer(-3)
    S.add('<g %s>' % u.clip)
    K5.P3.tluszcz(S, pg_, r=5.4, kolor='ven', op=.26, seed=5, sw=.7, fill=.06, gest=.8)
    S.eg()
    linia_p(T(i, p), 2.4, 'mix')


# ================================================================ 1. część szyjna
def p1():
    i = 0
    okno(i)
    krag(i, 122, 46, 27, 3)
    for s in (-1, 1):
        mc(S, 'dl%d' % s, W(T(i, [(s * 16, 91), (s * 34, 87), (s * 54, 93), (s * 60, 105), (s * 46, 112), (s * 26, 106)])), (6, 9), 5, 1.2)
    linia_p(T(i, [(-110, 104), (-70, 90), (-36, 81), (0, 78.5), (36, 81), (70, 90), (110, 104)]), 2.6, 'oth')
    # mięśnie szyi – tło bez podpisu
    for s in (-1, 1):
        mc(S, 'ms%d' % s, W(T(i, [(s * 78, 8), (s * 90, 16), (s * 100, 40), (s * 104, 70), (s * 98, 78), (s * 88, 58), (s * 78, 34), (s * 72, 14)])), (6, 9), 9, 1.2)
        mc(S, 'mp%d' % s, W(T(i, [(s * 14, -10), (s * 40, -12), (s * 66, -2), (s * 68, 5), (s * 44, 1), (s * 16, 1)])), (5, 8), 6, 1.2)
    PLP = [(-24, 9), (-34, 5), (-50, 8), (-62, 22), (-63, 42), (-53, 60), (-38, 70), (-26, 70), (-20, 62), (-26, 54), (-31, 42), (-31, 26), (-28, 14)]
    PLL = [(13, 8), (24, 4), (44, 8), (58, 22), (61, 42), (54, 60), (44, 68), (36, 66), (33, 56), (27, 46), (21, 40), (20, 26), (17, 14)]
    for n, L_, sd in (('tp', PLP, 3), ('tl', PLL, 7)):
        g = W(T(i, L_))
        u = uzyj(S, n, gladka(g, 5))
        cien_rzucony(S, u, 1.2, 2, 1.6, .18)
        u(fill='bg')
        u(fill='musc', fop=.5)
        u(fill='mix', fop=.42)
        Z = zraziki_gruczolu(g.buffer(-1), lambda x, y, q: q.uniform(4.6, 6.6), sd, .8, 1.2)
        S.path(zraz_d(Z, 7), fill='bg', fop=.3)
        S.add('<g %s>' % u.clip)
        cien_swiatlo(S, u, 'mix', .4, .42, .4, .2)
        S.eg()
        u(stroke='cc', sw=1.7)
    tchawica(i, -6, 28, 23)
    przelyk(i, 9, 62, 24, 11)
    nerw(S, CX + 23, RZ[i] + 47, 3.3)
    nerw(S, CX - 17, RZ[i] + 52.5, 3.3)
    nacz(S, CX - 66, RZ[i] + 70, 10, 'art')
    nacz(S, CX + 66, RZ[i] + 70, 10, 'art')
    ramka(i)


# ================================================================ 2. część piersiowa, Th4
def p2():
    i = 1
    okno(i)
    krag(i, 122, 52, 31, 8)
    pluco(i, [(-110, 2), (-78, 10), (-56, 26), (-49, 50), (-50, 76), (-58, 100), (-70, 126), (-82, 150)], 'ql')
    pluco(i, [(110, -8), (84, 4), (73, 28), (72, 60), (66, 88), (63, 110), (68, 130), (78, 150)], 'qr')
    # łuk aorty
    os_ = cr_pts(T(i, [(-24, -22), (8, -12), (36, 6), (48, 34), (47, 62), (40, 82)]), 10)
    P0 = LineString(os_).buffer(18, 8)
    u = uzyj(S, 'la', gladka(P0, 5))
    cien_rzucony(S, u, 1.4, 2.4, 2, .2)
    u(fill='bg')
    u(fill='art', stroke='cc', sw=1.8)
    P1_ = LineString(os_).buffer(13, 8)
    S.path(gladka(P1_, 5), fill='cc', fop=.32)
    S.path(gladka(LineString(offset_poly(os_, -.8)).buffer(11, 8), 5), fill='art', fop=.8)
    S.path(smooth(offset_poly(os_, 14.6)[8:-14:5]), stroke='bg', sw=1.7, sop=.55)
    tchawica(i, -8, 34, 23)
    przelyk(i, 1, 70, 24, 12, True)
    nacz(S, CX - 31, RZ[i] + 89, 8, 'ven')
    pp(i, 13, 90)
    ramka(i)


def pp(i, x, y):
    """przewód piersiowy"""
    S.circle(CX + x, RZ[i] + y, 4.6, fill='bg', fop=.8)
    S.circle(CX + x, RZ[i] + y, 3.7, fill='grn', stroke='cc', sw=1.1)
    S.circle(CX + x, RZ[i] + y, 1.8, fill='bg', fop=.8)


# ================================================================ 3. część piersiowa niżej
def p3():
    i = 2
    okno(i)
    krag(i, 142, 48, 27, 12)
    pluco(i, [(-110, 26), (-84, 30), (-58, 36), (-34, 46), (-26, 57), (-28, 70), (-34, 86), (-44, 104), (-56, 122), (-74, 150)], 'pl')
    pluco(i, [(110, 18), (84, 26), (60, 36), (46, 50), (47, 66), (54, 84), (54, 102), (52, 120), (66, 150)], 'pr')
    # serce w worku osierdziowym
    ser = T(i, [(-110, 10), (-80, 22), (-48, 33), (-20, 40), (6, 41), (32, 37), (58, 26), (84, 12), (110, -4)])
    d = smooth(ser) + 'L310 %sL60 %sZ' % (f(RZ[i] - 20), f(RZ[i] - 20))
    u = uzyj(S, 'se', d)
    u(fill='bg')
    u(fill='musc', fop=.85)
    S.add('<g %s>' % u.clip)
    jam = smooth([(x, y - 11) for x, y in ser]) + 'L310 %sL60 %sZ' % (f(RZ[i] - 20), f(RZ[i] - 20))
    S.path(jam, fill='art', fop=.55)
    S.path(jam, stroke='cc', sw=1.1, sop=.7)
    S.path(smooth([(x, y - 16) for x, y in ser]), stroke='cc', sw=7, sop=.12)
    S.eg()
    linia_p(ser, 3.2, 'yel')
    przelyk(i, 2, 60, 24, 13, True)
    nacz(S, CX + 23, RZ[i] + 95, 19, 'art', grub=.24)
    nacz(S, CX - 22, RZ[i] + 103, 8, 'ven')
    pp(i, -5, 89)
    nerw(S, CX + 12, RZ[i] + 46, 3.4)
    nerw(S, CX - 9, RZ[i] + 75, 3.4)
    ramka(i)


# ================================================================ 4. część brzuszna
def p4():
    i = 3
    okno(i)
    krag(i, 150, 48, 26, 21)
    # odnogi przepony
    kl = W(T(i, [(-2, 86), (12, 80), (30, 80), (44, 88), (52, 106), (54, 130), (46, 150), (36, 150), (34, 126), (28, 104), (14, 94)]))
    kp = W(T(i, [(-4, 84), (-18, 84), (-32, 92), (-42, 110), (-46, 132), (-42, 150), (-32, 150), (-28, 128), (-22, 106), (-8, 95)]))
    nacz(S, CX + 3, RZ[i] + 111, 16, 'art', grub=.26)
    for n, g, k in (('op', kp, 2), ('ol', kl, 5)):
        miesien_p(n, g, k)
    # wątroba: płat lewy z wyciskiem przełykowym, płat ogoniasty
    lewy = pg(T(i, [(-120, -20), (120, -20)]), T(i, [(120, -20), (118, 30), (96, 50), (72, 58), (56, 54), (44, 44), (26, 37), (6, 35), (-12, 37), (-24, 34), (-60, 30), (-120, 26)]))
    ogon = pg(T(i, [(-120, 33), (-62, 36), (-30, 40), (-23, 48), (-24, 62), (-34, 74), (-58, 80), (-120, 82)]), T(i, [(-120, 82), (-120, 33)]))
    for n, g in (('wo', ogon), ('wl', lewy)):
        u = uzyj(S, n, gladka(g, 6))
        cien_rzucony(S, u, 1.2, 2.2, 2, .2)
        u(fill='bg')
        u(fill='musc', fop=.6)
        u(fill='yel', fop=.24)
        K5.kropki(S, g.buffer(-4), 90 if n == 'wl' else 36, .8, 'cc', .2, 4)
        S.add('<g %s>' % u.clip)
        miekka_linia(S, u.h, 'art', 12, 4, .32, '-2 -3', 4)
        miekka_linia(S, u.h, 'bg', 6, 2, .4, '2 2.4', 3)
        S.eg()
        u(stroke='cc', sw=1.7)
        S.path(gladka(g.buffer(1.9), 6), stroke='teal', sw=1.6)
    przelyk(i, 16, 60, 30, 13, False, 5)
    # otrzewna na przełyku – bez małego pola z tyłu
    a, b, r0 = 33.6, 16.6, math.radians(5)
    ot = []
    for k in range(-52, 233, 6):
        t = math.radians(k)
        px, py = a * math.cos(t), -b * math.sin(t)
        ot.append((16 + px * math.cos(r0) - py * math.sin(r0), 60 + px * math.sin(r0) + py * math.cos(r0)))
    ot = [(63, 128), (61, 104), (54, 88), (45, 80)] + ot[1:-1] + [(-14, 79), (-30, 84), (-46, 98), (-53, 118), (-53, 134)]
    linia_p(T(i, ot), 2.6, 'teal')
    nerw(S, CX + 8, RZ[i] + 47.5, 3.4)
    nerw(S, CX + 10, RZ[i] + 73.5, 3.4)
    ramka(i)


def miesien_p(n, g, seed):
    u = uzyj(S, n, gladka(g, 5))
    cien_rzucony(S, u, 1.2, 2, 1.6, .18)
    u(fill='bg')
    u(fill='musc', fop=.85)
    kat = K5.P3.kat_do_linii(list(g.exterior.coords))
    K5.peczki(S, g.buffer(-1), kat, n=46, L=11, w=1.1, kolor='cc', op=.28, seed=seed, odst=4.6)
    K5.peczki(S, g.buffer(-1), kat, n=40, L=11, w=1.2, kolor='bg', op=.45, seed=seed + 9, odst=4.8)
    u(stroke='cc', sw=1.6)


p1(); p2(); p3(); p4()

# ================================================================ napisy
S.text(12, 19, 'Sąsiedztwo przełyku', size=14, weight=700)
S.text(12, 35, 'przekroje poprzeczne, widok od dołu', size=11.5, weight=500, op=.8)
cx, cy = 318, 25
gr = S.marker('g', 'cc', .75)
for dx, dy in ((0, -10), (0, 10), (-12, 0), (12, 0)):
    S.path('M%s %sL%s %s' % (cx, cy, cx + dx, cy + dy), stroke='cc', sw=1.3, sop=.8, extra='marker-end:%s' % gr)
for x, y, t, a in ((cx, 11.5, 'przód', 'middle'), (cx, 48, 'tył', 'middle'), (cx - 17, 29, 'prawa', 'end'), (cx + 17, 29, 'lewa', 'start')):
    S.text(x, y, t, size=11.5, weight=500, op=.8, anchor=a)
for i, (a, b) in enumerate((('Część szyjna', 'górny odcinek'), ('Część piersiowa', 'wysokość Th4'), ('Część piersiowa', 'poniżej rozdwojenia tchawicy'), ('Część brzuszna', 'pod przeponą'))):
    x = 100
    S.text(x, RZ[i] - 7, a, size=13, weight=700)
    S.text(x + szer(a, 13, 700) + 7, RZ[i] - 7, b, size=11.5, weight=500, op=.8)

LAB = [
    ([(['płat boczny', 'gruczołu', 'tarczowego'], None, (-50, 30)), (['nerw', 'wsteczny', 'prawy'], None, (-17, 52.5)), (['tętnica szyjna', 'wspólna'], None, (-66, 70)), ],
     [('tchawica', None, (8, 14)), (['nerw', 'wsteczny lewy'], None, (23, 47)), ('przełyk', ['wystaje w lewo', 'spod tchawicy'], (28, 62)), (['powięź', 'przedkręgowa'], None, (46, 82.5))]),
    ([('tchawica', ['niżej oskrzele', 'lewe'], (-27, 30)), ('przełyk', 'pośrodkowo', (-18, 70)), (['żyła', 'nieparzysta'], None, (-31, 89))],
     [('łuk aorty', None, (48, 34)), (['przewód', 'piersiowy'], None, (13, 90))]),
    ([('osierdzie', None, (-55, 31)), (['opłucna', 'śródpiersiowa'], None, (-26.3, 60)), (['nerw błędny', 'prawy'], 'z tyłu', (-9, 75)), (['żyła', 'nieparzysta'], None, (-22, 103))],
     [(['nerw błędny', 'lewy'], 'z przodu', (12, 46)), (['aorta', 'piersiowa'], None, (30, 92)), (['przewód', 'piersiowy'], None, (-5, 89))]),
    ([(['płat ogoniasty', 'wątroby'], None, (-60, 56)), (['nerw błędny', 'prawy'], 'z tyłu', (10, 73.5)), ('otrzewna', None, (-40, 91.5)), ('aorta', None, (3, 114))],
     [(['lewy płat', 'wątroby'], ['wycisk', 'przełykowy'], (30, 38)), (['nerw błędny', 'lewy'], 'z przodu', (8, 47.5)), (['lewa odnoga', 'przepony'], 'zrost z tyłu', (44, 112))]),
]
for i, (L, P_) in enumerate(LAB):
    for side, G_ in (('left', L), ('right', P_)):
        kolumna(S, [(n, s, (CX + a, RZ[i] + b)) for n, s, (a, b) in G_], side, 8 if side == 'left' else 372, RZ[i] - 2, RZ[i] + WYS + 10, gap=6, elbow=8, maxw=84)
if __name__ == '__main__':
    zapisz_k2(S)
