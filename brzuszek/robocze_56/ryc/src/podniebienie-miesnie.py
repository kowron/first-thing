import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K2_wspolne import *

H = 688
S = Svg('podniebienie-miesnie', H, 'Mięśnie podniebienia miękkiego od tyłu: naprężacz, dźwigacz, językowo-podniebienny, gardłowo-podniebienny i mięsień języczka')
X0, DY = 190, 14


def yy(y):
    """dolna część ściśnięta (mniej pustego języka)"""
    return y + DY if y <= 330 else 330 + (y - 330) * .84 + DY


def q(pts, s=1):
    return [(X0 + s * x, yy(y)) for x, y in pts]


def pol(g, s=1):
    return [q(a, s) for a in g]


def zam(p):
    return smooth(p, True)


# ================================================================ TŁO: ściana boczna gardła (prawa), cieśń, język
S.g(zanik(S, 'dol', 60, 61, 446, 488))
# ściana boczna gardła po prawej (błona śluzowa)
gs = S.lingrad('sc', X0 + 40, 0, X0 + 104, 0, [(0, 'musc', .42), (.5, 'musc', .32), (1, 'musc', 0)], 'userSpaceOnUse')
S.g(zanik(S, 'sciana', 220, 300, 460, 490))
S.path('M%s %sh60V520H%sZ' % (f(X0 + 44), 215, f(X0 + 44)), fill=gs)
S.eg()
# ciemna cieśń gardła (jama ustna w głębi)
cies = q([(-74, 262), (-40, 258), (0, 262), (44, 262), (56, 300), (54, 372), (0, 372), (-74, 392), (-86, 340), (-84, 296)])
gc = S.lingrad('ci', 0, 268, 0, 370, [(0, 'cc', .62), (.5, 'cc', .42), (1, 'cc', .25)], 'userSpaceOnUse')
S.path(zam(cies), fill='bg')
S.path(zam(cies), fill='musc', fop=.62)
S.path(zam(cies), fill=gc)

# nasada języka
JEZ = q([(-70, 516), (-77, 470), (-81, 430), (-81, 400), (-75, 374), (-62, 354), (-42, 342), (-20, 337), (0, 340), (20, 337), (40, 341), (58, 354), (66, 380), (66, 516)])
dj = dseg(JEZ, [JEZ[-1], JEZ[0]])


def faktura_jezyka():
    miekki(S, Polygon(q([(-14, 350), (14, 350), (10, 420), (8, 505), (-8, 505), (-10, 420)])), 'art', .16, 6, 5)
    rnd = random.Random(5)
    D = D2 = ''
    pts = []
    for _ in range(700):
        x, y = rnd.uniform(-74, 46), rnd.uniform(362, 500)
        r = rnd.uniform(3, 6.6)
        if any(math.hypot(x - a, y - b) < (r + c) * 1.35 for a, b, c in pts) or abs(x) < 6:
            continue
        pts.append((x, y, r))
    for x, y, r in pts:
        X, Y = X0 + x, yy(y)
        a = math.radians(rnd.uniform(-25, 25))
        # wzgórek: łuk cienia od dołu-prawej i cichy błysk
        D += 'M%s %sA%s %s 0 0 1 %s %s' % (f(X + r * math.cos(a - .5)), f(Y + r * .7 * math.sin(a - .5)), f(r), f(r * .74), f(X - r * .8 * math.cos(a)), f(Y + r * .62))
        D2 += 'M%s %sA%s %s 0 0 1 %s %s' % (f(X - r * .85), f(Y), f(r), f(r * .74), f(X + r * .1), f(Y - r * .68))
    S.path(D, stroke='art', sw=1.5, sop=.3)
    S.path(D2, stroke='bg', sw=1.7, sop=.7)


kosc(S, 'jez', dj, fill='soft', cien='musc', sk=1.8, moc=.7, swiatlo=.4, ciemno=.12, rzut=None, kontur=1.6, po=faktura_jezyka, n=11)
S.eg()

# ---------------------------------------------------------------- lewa strona: łuk przedni, migdałek
S.g(zanik(S, 'dol4', 200, 201, 382, 406))
lukP = q([(-44, 236), (-62, 246), (-77, 268), (-88, 304), (-91, 342), (-88, 378), (-78, 410), (-40, 416), (-44, 396), (-58, 374), (-67, 356), (-68, 336), (-66, 306), (-58, 282), (-44, 262)])
kosc(S, 'lukp', zam(lukP), fill='soft', cien='musc', sk=.6, moc=.5, swiatlo=.3, ciemno=.15, rzut=None, kontur=1.3)
JP = [[(-46, 240), (-66, 256), (-79, 284), (-85.6, 314), (-86.6, 344), (-82, 378), (-70, 416)], [(-44, 248), (-62, 264), (-74, 290), (-80, 316), (-80.4, 344), (-73, 372), (-52, 412)], [(-42, 256), (-57, 272), (-69, 296), (-74.4, 318), (-74.6, 340), (-66, 362), (-40, 398)]]
miesien(S, 'jezp', pol(JP), ton=.95, n=26, seed=4, sk=.4)
S.eg()


def krypty():
    rnd = random.Random(2)
    D = ''
    for x, y in [(-64, 322), (-57, 330), (-65, 336), (-58, 343), (-63, 350), (-56, 318)]:
        a = rnd.uniform(-.6, .6)
        D += 'M%s %sl%s %s' % (f(X0 + x - 2 * math.cos(a)), f(y + DY - 2 * math.sin(a)), f(4 * math.cos(a)), f(4 * math.sin(a)))
    S.path(D, stroke='cc', sw=1.6, sop=.45)


kosc(S, 'migd', zam(q([(-58, 304), (-50, 312), (-47, 330), (-49, 350), (-56, 364), (-64, 366), (-70, 354), (-72, 334), (-69, 314)])), fill='soft', cien='musc', sk=.55, moc=.6, swiatlo=.6, ciemno=.2, rzut=(1, 1.6, 1.6, .3), kontur=1.4, po=krypty)

# ================================================================ podniebienie miękkie (błona śluzowa) z języczkiem i łukiem tylnym prawym
PM = [q([(0, 182), (-20, 176), (-42, 178), (-58, 186)]), q([(-58, 186), (-66, 212), (-68, 240), (-67, 262), (-62, 285)]), q([(-62, 285), (-55, 291), (-47, 290)]),
      q([(-47, 290), (-42, 281), (-33, 275), (-22, 276), (-14, 283), (-10.4, 294), (-9.4, 306), (-6, 317), (0, 321), (6, 317), (9.4, 306), (10.4, 294), (14, 283), (22, 276), (33, 275), (42, 283), (47, 300), (48, 325), (46, 365), (43, 410), (38, 455), (30, 505)]),
      q([(30, 505), (60, 508), (84, 505)]), q([(84, 505), (80, 440), (74, 380), (71, 330), (70, 280), (68, 240), (66, 212), (58, 186)]), q([(58, 186), (42, 178), (20, 176), (0, 182)])]
S.g(zanik(S, 'dol2', 60, 61, 454, 490))
kosc(S, 'pm', dseg(*PM), fill='soft', cien='musc', sk=1.0, moc=.55, swiatlo=.35, ciemno=.15, rzut=(2, 4, 3, .3), kontur=1.6, n=7)
S.eg()

# ================================================================ nozdrza tylne
S.path('M%s %sh114v98h-114Z' % (f(X0 - 57), f(80 + DY)), fill='bone')
for s in (-1, 1):
    n = q([(6, 98), (10, 90), (26, 86), (41, 90), (47, 102), (48, 130), (46.6, 156), (41, 168), (22, 171.6), (7, 171), (2.4, 160), (2, 130), (3, 106)], s)
    d = zam(n)
    u = uzyj(S, 'noz%d' % (s + 1), d)
    u(fill='bg')
    u(fill='musc', fop=.5)
    S.add('<g %s>' % u.clip)
    u(fill=S.lingrad('nz', 0, 86, 0, 172, [(0, 'cc', .55), (.5, 'cc', .32), (1, 'cc', .22)], 'userSpaceOnUse') if s < 0 else S.ref('nz'))
    for m, pts in (('a', [(50, 100), (38, 102), (30, 109), (29, 117), (34, 121), (42, 117), (50, 113)]), ('b', [(50, 132), (36, 132), (25, 138), (21, 148), (25, 156), (33, 155), (42, 148), (50, 145)])):
        kosc(S, 'mal%s%d' % (m, s + 1), zam(q(pts, s)), fill='soft', cien='musc', sk=.4, moc=.6, swiatlo=.4, rzut=(1, 2, 1.8, .4), kontur=1.1)
    S.eg()
    u(stroke='cc', sw=1.5)
# lemiesz
lem = [q([(-17, 82), (-8, 92), (-3.4, 106), (-2.6, 130), (-3, 156), (-6, 173)]), q([(-6, 173), (0, 175), (6, 173)]), q([(6, 173), (3, 156), (2.6, 130), (3.4, 106), (8, 92), (17, 82)])]
kosc(S, 'lem', dseg(*lem), fill='soft', cien='musc', sk=.35, moc=.3, rzut=None, kontur=1.4)

# blaszki przyśrodkowe z haczykami + naprężacze + rozcięgno
NAP = [[(66, 138), (66, 158), (66.4, 176), (67, 191)], [(80, 120), (76, 146), (71, 170), (69, 192)], [(97, 108), (88, 138), (76, 168), (71, 193)], [(116, 92), (102, 130), (84, 164), (73, 194)]]
ROZ = [q([(0, 188), (-20, 181), (-40, 182), (-56, 188)]), q([(-56, 188), (-62, 200), (-60, 214)]), q([(-60, 214), (-52, 226), (-38, 238), (-20, 246), (0, 249)]), q([(0, 249), (20, 246), (38, 238), (52, 226), (60, 214)]), q([(60, 214), (62, 200), (56, 188)]), q([(56, 188), (40, 182), (20, 181), (0, 188)])]


def wl_roz():
    D = ''
    for s in (-1, 1):
        for i in range(15):
            t = i / 14
            a = (62, 208 - 3 * t)
            b = [(38, 181.5), (12, 183), (2, 190), (1, 204), (1, 220), (1, 236), (10, 247)]
            k = t * (len(b) - 1)
            j = min(int(k), len(b) - 2)
            e = (b[j][0] + (b[j + 1][0] - b[j][0]) * (k - j), b[j][1] + (b[j + 1][1] - b[j][1]) * (k - j))
            m = ((a[0] + e[0]) / 2 + 4, (a[1] + e[1]) / 2 + (e[1] - 205) * .12)
            D += 'M%s %sQ%s %s %s %s' % tuple(f(v) for v in (X0 + s * a[0], a[1] + DY, X0 + s * m[0], m[1] + DY, X0 + s * e[0], e[1] + DY))
    S.path(D, stroke='cc', sw=.75, sop=.34)
    S.path(D, stroke='bg', sw=1.3, sop=.6, attrs='transform="translate(.4 1.3)"')


ur = uzyj(S, 'roz', dseg(*ROZ))
cien_rzucony(S, ur, 0, 1.6, 2, .2)
ur(fill='bg')
ur(fill='soft3', fop=.45)
S.add('<g %s>' % ur.clip)
wl_roz()
S.eg()
ur(stroke='cc', sw=1, sop=.45)

# tylny brzeg podniebienia twardego
pt = [q([(-57, 172), (-30, 170), (0, 171), (30, 170), (57, 172)]), q([(57, 172), (57, 184), (54, 187)]), q([(54, 187), (40, 181), (20, 179.6), (6, 184), (0, 190)]), q([(0, 190), (-6, 184), (-20, 179.6), (-40, 181), (-54, 187)]), q([(-54, 187), (-57, 184), (-57, 172)])]
kosc(S, 'pt', dseg(*pt), sk=.35, moc=.4, rzut=(0, 2, 1.8, .3), kontur=1.5)

for s in (-1, 1):
    miesien(S, 'nap%d' % (s + 1), pol(NAP, s), ton=.85, n=30, seed=14 + s, sk=.5, scieg=dict(konce=((.72, 1),), n=9, op=.75, w=(1, 2)))
    bl = [(47.4, 84), (59, 84), (60, 110), (59.4, 140), (60.4, 168), (62.6, 184), (66.4, 194), (68.4, 200.6), (66.4, 204.6), (61.4, 203), (55.6, 195), (52, 182), (48.4, 166), (48.6, 130)]
    kosc(S, 'bl%d' % (s + 1), dseg(q(bl + bl[:1], s)), sk=.35, moc=.3, rzut=(1, 1.4, 1.4, .2), kontur=1.4)
    # ścięgno owinięte dokoła haczyka: od boku, pod nim, przyśrodkowo – dalej wachlarz rozcięgna
    sc = cr_pts(q([(69.6, 184), (71.4, 193), (71.4, 201), (67.6, 207.4), (61, 208.8), (53, 206), (42, 201)], s), 10)
    n = len(sc) - 1
    L, R = [], []
    for i, ((x, y), (nx, ny)) in enumerate(zip(sc, normals(sc))):
        w = (6 if i < n * .55 else 6 + 12 * ((i / n - .55) / .45) ** 1.6) / 2
        L.append((x + nx * w, y + ny * w))
        R.append((x - nx * w, y - ny * w))
    d = smooth(L[::5]) + 'L' + smooth(R[::-1][::5])[1:] + 'Z'
    S.g('mask="%s"' % S.ref('scm%d' % (s + 1)))
    u = uzyj(S, 'sc%d' % (s + 1), d)
    cien_rzucony(S, u, .8, 1.6, 1.4, .25, 3)
    u(fill='bg')
    u(fill='soft3', fop=.3)
    S.add('<g %s>' % u.clip)
    for k, o in ((-.28, .3), (.05, .22), (.3, .3)):
        S.path(smooth([(a[0] + (b[0] - a[0]) * (k + .5), a[1] + (b[1] - a[1]) * (k + .5)) for a, b in zip(L, R)][::5]), stroke='cc', sw=.7, sop=o)
    miekka_linia(S, u.h, 'yel', 3, 1.4, .25, '%s %s' % (-1, -1.4), 3)
    S.eg()
    m = int(n * .72)
    S.path(smooth(L[:m + 1][::5]), stroke='cc', sw=1.2)
    S.path(smooth(R[:m + 1][::5]), stroke='cc', sw=1.2)
    S.eg()
    g = S.lingrad('scg%d' % (s + 1), X0 + s * 40, 0, X0 + s * 56, 0, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse')
    x0 = X0 + (36 if s > 0 else -86)
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="%s" y="176" width="50" height="50" style="mask-type:alpha"><rect x="%s" y="176" width="50" height="50" style="fill:%s"/></mask>' % (S.id('scm%d' % (s + 1)), f(x0), f(x0), g))

# ================================================================ gardłowo-podniebienny (prawa strona cały, lewa odcięty)
S.g(zanik(S, 'dol3', 60, 61, 456, 490))
# chrząstka tarczowata – tylny brzeg
gt = S.lingrad('tt', X0 + 84, 0, X0 + 116, 0, [(0, 'cc', 1), (.45, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="250" y="380" width="70" height="140" style="mask-type:alpha"><rect x="250" y="380" width="70" height="140" style="fill:%s"/></mask>' % (S.id('ttm'), gt))
S.g('mask="%s"' % S.ref('ttm'))
ta = [(82, 512), (82, 470), (84, 444), (86, 424), (86, 408), (88.6, 402), (92, 404), (93, 418), (94, 432), (102, 440), (116, 446), (130, 460), (130, 512)]
chrzastka(S, 'tar', dseg(q(ta + ta[:1])))
S.eg()
GP = [[(3, 262), (20, 261), (36, 270), (45.4, 292), (48, 325), (46, 365), (42, 410), (36, 455), (29, 506)],
      [(3, 246), (24, 247), (43, 258), (53, 285), (55.6, 325), (55, 365), (54, 410), (52, 455), (49, 507)],
      [(4, 228), (30, 231), (51, 246), (60, 280), (62.4, 325), (63.4, 368), (66, 410), (68, 455), (68, 508)],
      [(52, 206), (58, 222), (63.4, 245), (67, 280), (69, 325), (72, 365), (78, 405), (83, 440), (86, 507)]]
miesien(S, 'gp', pol(GP), ton=.95, n=66, seed=24, sk=.75, moc=.4, rzut=(1.6, 2, 2, .25))
S.eg()
GPL = [[(-3, 262), (-20, 261), (-34, 268), (-46, 288)], [(-3, 246), (-24, 247), (-40, 257), (-53, 287)], [(-4, 230), (-30, 233), (-49, 247), (-61, 284)]]
miesien(S, 'gpl', pol(GPL), ton=.95, n=36, seed=25, sk=.45, rzut=(1.2, 1.8, 1.8, .25))

# ================================================================ dźwigacz: prawy cały, lewy odcięty
DZ = [[(110, 88), (88, 112), (67, 139), (47, 167), (27, 190), (4, 202), (-20, 199)], [(114.6, 93), (94, 118), (74.6, 145.6), (55, 176), (34, 203), (8, 220), (-19, 217)], [(119, 98), (100, 124), (82, 152), (64, 184), (42, 216), (12, 238), (-18, 235)]]


def trabka(s):
    t = [q([(118, 76), (104, 88), (80, 108), (62, 120), (52, 124), (46.4, 132)], s), q([(46.4, 132), (46, 144), (50, 155), (57, 161.4), (65, 159)], s), q([(65, 159), (74, 145), (88, 127), (108, 106), (122, 90)], s)]
    chrzastka(S, 'tr%d' % (s + 1), dseg(*t), sk=.75, moc=.4, rzut=(1.4, 3, 2.4, .28), kontur=1.6)
    w = q([(50.6, 131), (58, 130.4), (64, 137), (64, 147), (58.6, 155), (53, 149)], s)
    d = zam(w)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.85)
    S.path(d, fill='cc', fop=.38, stroke='cc', sw=1.1)
    S.path(smooth(q([(64, 124), (84, 110), (104, 94)], s)), stroke='bg', sw=3, sop=.55)


for s in (-1, 1):
    trabka(s)
miesien(S, 'dzw', pol(DZ), ton=1, ton2=.08, n=60, seed=34, sk=.7, moc=.42, rzut=(1.6, 2.4, 2.4, .32), scieg=dict(konce=((0, .1),), n=8, op=.5))
# przekrój odciętego dźwigacza lewego: koniec dolny i kikut górny
DL = [[(-110, 88), (-101, 97), (-91.6, 108)], [(-114.6, 93), (-106, 102), (-97, 113)], [(-119, 98), (-110.6, 107.6), (-102, 119)]]
miesien(S, 'dzl', pol(DL), ton=1, ton2=.08, n=14, seed=35, sk=.4, rzut=(1.4, 2, 1.8, .3))


def przekroj(cx, cy, rx, ry, rot, nm, seed):
    e = affinity.rotate(affinity.scale(Point(X0 + cx, cy + DY).buffer(1, 24), rx, ry), rot)
    d = smooth(list(e.exterior.coords)[:-1][::6], True)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.5)
    kropki(S, e.buffer(-1.4), 16, .8, 'art', .7, seed)
    S.path(d, stroke='cc', sw=1.3)


przekroj(-19.6, 217, 5, 18.4, 3, 'x1', 1)
przekroj(-96.8, 113.6, 3.4, 7.6, 43, 'x2', 2)
przekroj(-53.6, 286.6, 3.4, 8, 78, 'x3', 3)

# ================================================================ mięsień trąbkowo-gardłowy
TG = [[(58, 155), (58.4, 168), (59, 182), (60, 212), (60.6, 246), (60, 290), (58, 350)], [(60, 154.4), (61.4, 168), (63, 182), (64.4, 212), (65, 246), (65, 290), (64, 350)], [(62, 155), (65, 168), (67.2, 182), (69, 212), (69.6, 246), (69.6, 290), (70, 350)]]
S.g(zanik(S, 'tgz', 60, 61, 290, 336))
miesien(S, 'tg', pol(TG), ton=.68, n=16, seed=44, sk=.32, kontur=1.1, rzut=(1.4, 1.4, 1.6, .3), scieg=dict(konce=((0, .14),), n=5, op=.6, w=(.8, 1.4)))
S.eg()

# ================================================================ mięsień języczka (parzysty)
for s in (-1, 1):
    MJ = [[(.2, 184), (.2, 215), (.2, 250), (.2, 285), (.2, 317)], [(1.8, 184), (5.2, 212), (5.4, 250), (4.4, 285), (1.6, 316)], [(3.4, 185), (9.8, 212), (10.2, 250), (8, 285), (3, 315)]]
    miesien(S, 'mj%d' % (s + 1), pol(MJ, s), ton=.75, n=13, seed=54 + s, sk=.35, kontur=1.2, rzut=(1.4, 1.6, 1.8, .3))

# ================================================================ podstawa czaszki
mg = S.lingrad('czg', X0 - 160, 0, X0 + 160, 0, [(0, 'cc', 0), (.115, 'cc', 1), (.885, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="20" y="20" width="340" height="120" style="mask-type:alpha"><rect x="20" y="20" width="340" height="120" style="fill:%s"/></mask>' % (S.id('czm'), mg))
S.g('mask="%s"' % S.ref('czm'))
for s in (-1, 1):
    p = [q(a, s) for a in [[(44, 52), (62, 50), (84, 44), (108, 41), (134, 42), (166, 38)], [(166, 38), (166, 90)], [(166, 90), (146, 94), (128, 97), (114, 95), (103, 88), (92, 82), (78, 82), (64, 86), (52, 88), (44, 88)], [(44, 88), (44, 52)]]]

    def relief(s=s):
        miekki(S, Polygon(q([(44, 76), (80, 72), (110, 78), (160, 78), (160, 100), (44, 100)], s)), 'yel', .16, 6, 5)
    kosc(S, 'pi%d' % (s + 1), dseg(*p), sk=.7, moc=.12, ciemno=.12, rzut=(0, 3, 3, .24), po=relief)
S.eg()
cz = [q([(-46, 50), (-30, 46), (0, 44), (30, 46), (46, 50)]), q([(46, 50), (49, 66), (50, 80), (47, 90)]), q([(47, 90), (36, 85), (18, 83), (0, 87), (-18, 83), (-36, 85), (-47, 90)]), q([(-47, 90), (-50, 80), (-49, 66), (-46, 50)])]
kosc_przekroj(S, 'czc', cz, step=6.4, r=1.8, seed=9)

# ================================================================ strzałki, numery
A = lambda *p, s=1: q(list(p), s)
strzalka(S, A((22, 221), (42, 222), (58, 222), s=-1), 'teal')
strzalka(S, A((44, 192), (62, 170), (81, 143)), 'teal')
strzalka(S, A((95, 334), (96, 356), (89, 386), s=-1), 'mix')
strzalka(S, A((58, 372), (60, 405), (61, 442)), 'mix')
strzalka(S, A((19, 322), (19, 292)), 'yel')

NR = {1: ((-84, 146), 'teal'), 2: ((94, 118), 'teal'), 3: ((-71, 278), 'mix'), 4: ((55, 322), 'mix'), 5: ((0, 232), 'yel')}
for k, ((x, y), c) in NR.items():
    numer(S, X0 + x, yy(y), k, c, 'bg')

# ================================================================ podpisy
S.text(12, 20, 'Mięśnie podniebienia od tyłu', size=14, weight=700)
S.text(368, 20, 'prawa strona ciała →', size=11.5, weight=500, anchor='end', op=.8)
odn(S, (166, 46), 'nozdrza tylne', (166, 112), strona='middle')
odn(S, (12, 124), ['trąbka', 'słuchowa'], (115, 136))
odn(S, (12, 184), ['haczyk', 'skrzydłowy'], (128.6, 206), wiersz=1)
odn(S, (12, 232), ['rozcięgno', 'podniebienne'], (155, 209))
odn(S, (12, 282), ['podniebienie', 'miękkie'], (133, 262))
odn(S, (12, 332), ['łuk', 'przedni'], (102, 337))
odn(S, (12, 378), ['migdałek', 'podniebienny'], (130, 349))
odn(S, (12, 440), ['nasada', 'języka'], (134, 428))
odn(S, (368, 214), ['mięsień', 'trąbkowo-', '-gardłowy'], (254.6, 240), strona='right', wiersz=1)
odn(S, (368, 304), 'języczek', (194, 331), strona='right')
odn(S, (368, 362), ['łuk', 'tylny'], (241, 366), strona='right')
odn(S, (368, 424), ['chrząstka', 'tarczowata'], (280.6, 436), strona='right')

S.path('M17 502H363', stroke='cc', sw=1, sop=.3)
S.text(12, 522, 'Z góry – podnoszą', size=13, weight=700, fill='teal')
S.text(196, 522, 'Z dołu – opuszczają', size=13, weight=700, fill='mix')


def poz(x, y, n, kolor, nazwa, sub):
    numer(S, x + 8.6, y - 4.4, n, kolor, 'bg')
    S.label(x + 24, y, nazwa, sub)


poz(12, 544, 1, 'teal', 'naprężacz', ['napina podniebienie,', 'otwiera trąbkę słuchową'])
poz(12, 594, 2, 'teal', 'dźwigacz', ['podnosi najsilniej, łączy się', 'z drugostronnym'])
poz(196, 544, 3, 'mix', 'językowo-podniebienny', ['w łuku przednim,', 'zwiera cieśń gardła'])
poz(196, 594, 4, 'mix', 'gardłowo-podniebienny', ['w łuku tylnym, zwęża', 'cieśń, unosi krtań'])
poz(12, 644, 5, 'yel', 'mięsień języczka', ['pośrodku, parzysty;', 'unosi i skraca języczek'])
strzalka(S, [(200, 646), (226, 646)], 'cc')
S.text(240, 650, 'kierunek działania', size=11.5, weight=500, op=.8)
S.text(200, 668, 'po lewej 2 i 4 odcięte', size=11.5, weight=500, op=.8)

zapisz_k2(S)
