from _K5_wspolne import *
BRYLA = '--bryla' in sys.argv
if BRYLA: sys.argv.remove('--bryla')
S = Svg('ciesn-gardla', 446, 'Cieśń gardła widziana przez szeroko otwarte usta: podniebienie, języczek, łuki podniebienne, migdałki i nasada języka')
KX = .945


def T(pts, s=1):
    return [(190 + s * x * KX, y) for x, y in pts]


def G(pts, s=1, n=8, zam=True):
    return Polygon(cr_pts(T(pts, s), n, zam)).buffer(0)


def SYM(pol):
    """połowa (od osi do osi) -> zamknięty kształt symetryczny"""
    return pol + [(-x, y) for x, y in pol[::-1] if x > .01]


def GS(pol, n=8):
    return Polygon(cr_pts(T(SYM(pol)), n, True)).buffer(0)


STR = (-1, 1)
# ---------------------------------------------------------------- kształty
WARGI_Z = [(0, 51), (7, 49), (15, 47), (27, 48.4), (44, 54.5), (64, 69), (82, 93), (95, 126), (102.4, 162), (105.5, 188), (102.6, 214), (95.5, 244), (82.5, 273), (62, 298), (36, 314), (14, 319), (0, 319.5)]
WARGI_W = [(0, 67.5), (14, 65), (32, 67), (52, 75.5), (70, 93), (85, 124), (95, 157), (100, 187), (95.5, 215), (86.5, 242), (71, 266), (50, 284), (26, 293), (0, 295.5)]
# wolny brzeg podniebienia (od podstawy języczka) i przyśrodkowy brzeg łuku
LUK_P = [(8.5, 159), (16, 152), (28, 148.5), (42, 151), (54, 161), (62, 177), (65.5, 196), (66, 216), (68, 234), (74, 252)]     # przedni
LUK_T = [(7.6, 163), (14, 157.5), (24, 155), (35, 159.5), (43, 171), (46.5, 188), (46.5, 206), (44, 224), (40, 246)]           # tylny
JEZYCZEK = [(0, 192), (3.2, 190.8), (5.4, 187), (6.6, 180), (7.6, 172), (9.6, 163), (14, 154.5), (10, 146), (0, 143)]
JEZ = [(0, 229), (14, 229.4), (30, 232), (46, 237.5), (56.5, 246), (62.5, 256), (62.5, 267), (56, 280), (43, 289), (22, 294), (0, 295)]
MIG = [(46, 184), (52, 181), (58.5, 185), (62.5, 195), (63.5, 208), (60.5, 221), (54, 229), (47, 227), (43, 217), (42, 203), (43, 191)]

wz, ww = GS(WARGI_Z), GS(WARGI_W)
Ow = uzyj(S, 'otw', D(ww))
DY = 24
S.add('<g transform="translate(0 %d)">' % DY)
# ---------------------------------------------------------------- skóra wokół ust (gasnąca)
miekki(S, wz.buffer(5), 'soft', .95, 5.5, n=9)
miekki(S, wz.buffer(2), 'musc', .2, 4, n=7)

S.add('<g %s>' % Ow.clip)
Ow(fill='musc'); Ow(fill='art', fop=.45); Ow(fill='cc', fop=.4)
# policzki od środka: jaśniejsze ku przodowi
gp = S.radgrad('pol', 190, 178, 104, [(0, 'musc', 0), (.6, 'musc', .35), (.84, 'musc', .7), (1, 'soft', .6)], units='userSpaceOnUse')
Ow(fill=gp)
# ---------------------------------------------------------------- tylna ściana gardła
tyl = GS([(0, 140), (30, 140), (50, 160), (54, 200), (50, 250), (0, 252)])
S.path(D(tyl), fill='musc'); S.path(D(tyl), fill=S.radgrad('ts', 188, 208, 62, [(0, 'soft', .74), (.45, 'soft', .42), (.8, 'cc', .16), (1, 'cc', .5)], units='userSpaceOnUse'))
pasmo(S, T([(-16, 200), (-18, 212), (-16, 224)]), 7, 'bg', .4, 2.2)
pasmo(S, T([(9, 203), (11, 214), (10, 223)]), 4, 'bg', .28, 1.6)
# cień podniebienia i języczka na ścianie
S.add('<g %s>' % S.clip('tylc', D(tyl)))
plama(S, 190, 160, 58, 32, 'cc', .55)
plama(S, 193, 190, 17, 22, 'cc', .4)
S.eg()


# ---------------------------------------------------------------- łuk tylny z tylną częścią podniebienia
def plat(brzeg, zew, name, warstwy, kontur=1.4):
    """płat błony śluzowej: od brzegu łuku (przyśrodkowo) do linii zewnętrznej; brzeg zaokrąglony"""
    for s in STR:
        b_ = cr_pts(T(brzeg, s), 8)
        g = Polygon(b_ + T(zew, s)).buffer(0)
        u = uzyj(S, name + ('p' if s < 0 else 'l'), D(g))
        warstwy(u, s, b_)
        if kontur:
            S.path(smooth(b_[::4] + [b_[-1]]), stroke='cc', sw=kontur, sop=.85)


def tylny(u, s, b_):
    cien_rzucony(S, u, -s * 1.5, 2, 2.2, .28)
    u(fill='bg'); u(fill='musc', fop=.85); u(fill='art', fop=.2)
    S.add('<g %s>' % u.clip)
    d = smooth(b_[::4] + [b_[-1]])
    miekka_linia(S, d, 'soft', 5, 2.4, .7, '%s 2.4' % f(s * 4.4))
    miekka_linia(S, d, 'bg', 1.8, 1, .55 if s < 0 else .38, '%s 2.2' % f(s * 3.2))
    miekka_linia(S, d, 'art', 9, 4, .5, '%s 5' % f(s * 16))
    S.eg()


plat(LUK_T, [(70, 250), (74, 200), (60, 140), (0, 140), (0, 160)], 'lt', tylny)
# ---------------------------------------------------------------- zatoka migdałkowa i migdałek
for i, s in enumerate(STR):
    x0 = lambda x: 190 + s * x * KX
    z = G([(43, 158), (52, 163), (60, 178), (66, 200), (68, 238), (60, 246), (49, 240), (48, 222), (51, 206), (51, 190), (48, 173)], s)
    S.path(D(z), fill='art', fop=.45); S.path(D(z), fill='cc', fop=.42)
    plama(S, x0(53), 176, 9, 17, 'cc', .75, -s * 24)          # dół nadmigdałkowy: szczelina zwężona ku górze
    plama(S, x0(59), 226, 9, 22, 'cc', .5)
    g = G(MIG, s)
    rnd = random.Random(5 + i)
    # guzkowaty brzeg
    q = resample(list(g.exterior.coords), 7)
    pts = [(x + rnd.uniform(-.7, .7), y + rnd.uniform(-.7, .7)) for x, y in q[:-1]]
    g = Polygon(cr_pts(pts, 4, True)).buffer(0)
    u = uzyj(S, 'mig%d' % i, D(g))
    cien_rzucony(S, u, -s * 1.8, 2.6, 2, .4)
    u(fill='bg'); u(fill='musc', fop=.62)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'musc', 12, 3.4, .75, '-2.4 -3')
    miekka_linia(S, u.h, 'cc', 5, 2, .24, '-1 -1.4')
    miekka_linia(S, u.h, 'bg', 5, 2.2, .7, '2.6 3')
    P_, _ = P_l = [], None
    for (x, y) in __import__('_K5_wspolne')._losuj(g, 13, 7.2, 4 + i, 3)[0]:         # guzki
        S.path(smooth([(x - 3.2, y + 1), (x - 1.4, y - 2.4), (x + 1.8, y - 2.2), (x + 3.2, y + .8)]), stroke='bg', sw=1.7, sop=.5)
        S.path(smooth([(x - 2.8, y + 2.2), (x, y + 3.2), (x + 3, y + 1.8)]), stroke='cc', sw=.8, sop=.25)
    for (x, y, a) in [(51.5, 193, 70), (57, 203, 100), (50, 207, 60), (55, 216, 80), (49.4, 219, 110)]:    # szczelinowate otworki krypt
        (x, y), = T([(x, y)], s)
        S.ellipse(x, y, 2.5, 1, fill='cc', op=.72, rot=a if s > 0 else 180 - a)
    S.eg()
    u(stroke='cc', sw=1.4)

# ---------------------------------------------------------------- podniebienie z łukiem przednim (jeden płat, bliżej widza)
sr = T([(0, 150)])[0]
bL, bP = cr_pts(T(LUK_P, -1), 8), cr_pts(T(LUK_P, 1), 8)
zew = [(92, 262), (104, 232), (108, 204), (104, 184), (90, 174), (80, 160), (76, 140), (68, 114), (54, 90), (30, 74), (0, 70)]
podn = Polygon(bL[::-1] + T([(0, 158)]) + bP + T(SYM(zew[::-1])[:0] + zew + [(-x, y) for x, y in zew[::-1][1:]])).buffer(0)
up = uzyj(S, 'podn', D(podn))
cien_rzucony(S, up, 1, 3, 2.6, .4)
up(fill='bg'); up(fill='soft')
up(fill='musc', fop=.3)
S.add('<g %s>' % up.clip)
# sklepienie: czerwieńsze podniebienie miękkie, zagłębiony środek twardego, cień po prawej
S.path(D(GS([(0, 131), (16, 131.5), (34, 136), (54, 148), (74, 170), (92, 200), (92, 260), (40, 260), (0, 200)])), fill=S.lingrad('pm', 0, 128, 0, 158, [(0, 'musc', .04), (.3, 'musc', .42), (1, 'musc', .62)], 'userSpaceOnUse'))
plama(S, 192, 122, 46, 24, 'musc', .55)
plama(S, 190 + 52, 132, 14, 40, 'cc', .22, -28)
plama(S, 190 - 54, 134, 10, 34, 'cc', .12, 28)
plama(S, 190 + 96, 188, 26, 74, 'art', .75)
plama(S, 190 - 96, 190, 26, 74, 'art', .62)
plama(S, 190 + 98, 190, 18, 60, 'cc', .5)
plama(S, 190 - 98, 190, 18, 60, 'cc', .4)
plama(S, 190 + 70, 200, 7, 34, 'bg', .22)
plama(S, 190 - 72, 198, 8, 36, 'bg', .4)
for s, b_ in ((-1, bL), (1, bP)):
    d = smooth(b_[::4] + [b_[-1]])
    miekka_linia(S, d, 'soft', 8, 3, .8, '%s -1.6' % f(s * 5))
    miekka_linia(S, d, 'bg', 2.6, 1.3, .75 if s < 0 else .5, '%s -1.6' % f(s * 4))
    miekka_linia(S, d, 'cc', 7, 3, .16, '%s -6' % f(s * 17))
plama(S, 164, 139, 19, 6.5, 'bg', .6, -8)
plama(S, 214, 140, 15, 5, 'bg', .3, 8)
S.path(smooth(T([(-44, 139), (-24, 131.6), (0, 130), (24, 131.6), (44, 139)])), stroke='cc', sw=1.1, sop=.16)
# szew
S.path(smooth(T([(0, 99), (.6, 112), (-.4, 126), (0, 140), (0, 150)])), stroke='cc', sw=3.4, sop=.1, attrs='transform="translate(1 .6)"')
S.path(smooth(T([(0, 98), (.6, 112), (-.4, 126), (0, 141)])), stroke='bg', sw=1.8, sop=.75)
# fałdy poprzeczne: 3 pary, lekko wypukłe ku przodowi (ku górze rysunku)
FP = [[(4.6, 101.4), (11, 98.2), (19, 98), (27, 101.4)], [(5, 108.6), (13, 105.4), (21, 106.6), (33, 107)], [(5.4, 116), (14, 113.4), (22, 113.6), (29, 117)]]
for s in STR:
    for q in FP:
        d = smooth(T(q, s))
        S.path(d, stroke='cc', sw=2.6, sop=.17, attrs='transform="translate(.6 2)"')
        S.path(d, stroke='soft', sw=3, sop=.62)
        S.path(d, stroke='bg', sw=1.1, sop=.4, attrs='transform="translate(-.2 -.7)"')
# brodawka przysieczna
g = GS([(0, 86.4), (2.6, 87.4), (3.6, 91), (2.4, 96), (0, 98)])
u = uzyj(S, 'br', D(g)); cien_rzucony(S, u, .8, 1.4, 1, .25, 3)
u(fill='bg'); u(fill='musc', fop=.42); S.ellipse(189, 90.6, 1.3, 2, fill='bg', op=.8); u(stroke='cc', sw=.9, sop=.6)
S.eg()
for s in STR:
    plama(S, 190 + s * 90, 172, 22, 17, 'art', .85)
    plama(S, 190 + s * 94, 170, 14, 22, 'cc', .45)
for b_ in (bL, bP):
    S.path(smooth(b_[:-10:4]), stroke='cc', sw=1.7)
# ---------------------------------------------------------------- języczek
g = GS(JEZYCZEK)
u = uzyj(S, 'uv', D(g))
dol = 'clip-path="%s"' % S.ref('uvc')
S.defs.append('<clipPath id="%s"><rect x="150" y="163.5" width="80" height="40"/></clipPath>' % S.id('uvc'))
S.add('<g %s>' % dol); cien_rzucony(S, u, 2.4, 3.6, 2.2, .4); S.eg()
for k_, o_ in (('bg', 1), ('soft', 1), ('musc', .6)):
    u(fill=S.lingrad('uv' + k_, 0, 149, 0, 164, [(0, k_, 0), (1, k_, o_)], 'userSpaceOnUse'))
S.add('<g %s>' % u.clip)
miekka_linia(S, smooth(T([(9.5, 160), (7.4, 172), (5, 188), (0, 193)])), 'cc', 5, 2.2, .3)
miekka_linia(S, smooth(T([(-2.6, 164), (-2.4, 174), (-1.8, 184)])), 'bg', 2.6, 1.4, .85)
S.eg()
br = cr_pts(T(JEZYCZEK[:7]), 6)
S.path(smooth(br[::3]), stroke='cc', sw=1.6); S.path(smooth([(380 - x, y) for x, y in br[::3]]), stroke='cc', sw=1.6)

# ---------------------------------------------------------------- zęby
GZ = S.radgrad('szk', .36, .3, .85, [(0, 'bg', 0), (.45, 'yel', .05), (.8, 'yel', .26), (1, 'cc', .32)])


def szkliwo(S, d, name, cien=1):
    u = uzyj(S, name, d)
    u('transform="translate(.9 1.9)"', fill='cc', fop=.28)
    u(fill='bg'); u(fill=GZ)
    return u


def ob(pts, x, y, a, s=1, k=1):
    c, q = math.cos(math.radians(a)), math.sin(math.radians(a))
    return [(190 + s * (x + k * (u * c - v * q)) * KX, y + k * (u * q + v * c)) for u, v in pts]


SIEK = [(-7.4, -9), (-8, 0), (-8, 7.6), (-6.4, 9.4), (0, 9.8), (6.8, 9.2), (8, 7.4), (7.8, 0), (7, -9), (0, -11)]
KIEL = [(-6.6, -9), (-7.2, 0), (-6.8, 5), (-1, 10.4), (1.4, 10.4), (6.8, 4.6), (7.2, 0), (6.4, -9), (0, -11)]
PRZ = [(-7.4, 0), (-6, -4.6), (0, -5.8), (6.4, -4.6), (7.6, .2), (6, 4.8), (0, 5.8), (-6, 4.6)]
TRZ = [(-9.2, 0), (-8.4, -5.8), (-3, -7.8), (3, -7.4), (8.6, -6), (9.2, 0), (8.4, 6), (3, 7.6), (-3, 7.2), (-8.4, 5.8)]
ND = []


def przedni(x, y, a, s, ksz, k, gora):
    pts = ob([(u, v if gora else -v) for u, v in ksz], x, y, a if gora else -a, s, k)
    d = smooth(pts, True)
    n = 'z%d' % len(ND); ND.append(n)
    u = szkliwo(S, d, n)
    m = ob([(-2.6, -5 if gora else 5), (-3, 0), (-2.8, 5 if gora else -5)], x, y, a if gora else -a, 1 if s > 0 else -1, k)
    S.path(smooth(m), stroke='bg', sw=2, sop=.9)
    u(stroke='cc', sw=1.3)


def boczny(x, y, a, s, ksz, k, gora, ox, oy):
    """ząb przedtrzonowy / trzonowy: widać ścianę od strony jamy ustnej i powierzchnię żucia z guzkami i bruzdą"""
    n = 'z%d' % len(ND); ND.append(n)
    sc = smooth(ob([(u + (ox if 1 else 0), v + oy) for u, v in ksz], x, y, a, s, k), True)
    gz = Polygon(cr_pts(ob(ksz, x, y, a, s, k), 5, True)).buffer(0)
    dol_ = Polygon(cr_pts(ob([(u * .94, v * .94) for u, v in ksz], x - ox, y + oy, a, s, k), 5, True)).buffer(0)
    cal = gz.union(dol_).convex_hull
    u = szkliwo(S, gladka(cal, 5), n)
    S.add('<g %s>' % u.clip)
    S.path(gladka(gz, 5), fill='bg')
    plama(S, gz.centroid.x, gz.centroid.y, 7.5 * k, 5 * k, 'yel', .45, s * a)
    S.eg()
    S.path(gladka(gz, 5), stroke='cc', sw=.8, sop=.4)
    q = lambda *p: smooth(ob(p, x, y, a, s, k))
    if ksz is PRZ:
        S.path(q((-3.8, 0), (0, .5), (3.8, 0)), stroke='cc', sw=1, sop=.6)
    else:
        S.path(q((-5.4, .4), (-2, -.4), (2, .4), (5.4, -.4)) + q((-1.4, -3.8), (-.6, -.2), (-1, 3.8)) + q((3, .2), (4, 3.2)), stroke='cc', sw=1, sop=.6)
    u(stroke='cc', sw=1.3)


for s in STR:          # dziąsło górne – wał za zębami
    gd = cr_pts(T([(0, 83), (18, 83.5), (34, 90), (47, 103), (57, 120), (64.5, 141), (69, 160), (70, 172)], s), 8)
    miekka_linia(S, smooth(gd[::5]), 'musc', 8, 2, .62)
    miekka_linia(S, smooth(gd[::5]), 'bg', 2, 1, .4, '-1 -1')
for s in STR:
    boczny(76, 167, 84, s, TRZ, .92, True, 3.6, 1)
    boczny(72.5, 148.5, 76, s, TRZ, 1.0, True, 3.8, .6)
    boczny(66, 128.5, 68, s, TRZ, 1.08, True, 4, .2)
    boczny(57.6, 110.4, 58, s, PRZ, 1.1, True, 3.8, 0)
    boczny(48.4, 96.4, 48, s, PRZ, 1.14, True, 3.6, .6)
    przedni(37.4, 79.5, -26, s, KIEL, 1.04, True)
    przedni(23.6, 74.6, -9, s, SIEK, .84, True)
    przedni(8.4, 73.4, -2, s, SIEK, 1.02, True)
# ---------------------------------------------------------------- język
gj = GS(JEZ)
uj = uzyj(S, 'jez', D(gj))
cien_rzucony(S, uj, 0, -3.4, 3, .42)
uj(fill='bg'); uj(fill='soft'); uj(fill='musc', fop=.5)
S.add('<g %s>' % uj.clip)
S.path(D(GS([(0, 220), (74, 222), (80, 268), (50, 256.5), (32, 246.5), (16, 240), (0, 235.6)])), fill='musc', fop=.55)      # za bruzdą graniczną – nasada
plama(S, 158, 268, 26, 15, 'bg', .6, -14)
plama(S, 216, 270, 22, 12, 'bg', .35, 12)
miekka_linia(S, uj.h, 'cc', 8, 3.4, .32, '-2 1')
# brodawki nitkowate (delikatne, gęstsze ku przodowi)
P_, _r = __import__('_K5_wspolne')._losuj(GS([(0, 252), (30, 256), (52, 264), (54, 276), (30, 288), (0, 290)]), 150, 4.3, 9)
S.path(''.join('M%s %sl0 1.6' % (f1(x), f1(y)) for x, y in P_).replace('l0 ', 'v'), stroke='bg', sw=1.5, sop=.55)
S.path(''.join('M%s %sl0 .8' % (f1(x + .6), f1(y + 1.6)) for x, y in P_).replace('l0 ', 'v'), stroke='cc', sw=.8, sop=.2)
# bruzda pośrodkowa
S.path(smooth(T([(0, 249), (-.8, 262), (.6, 276), (0, 292)])), stroke='cc', sw=4.5, sop=.1)
S.path(smooth(T([(0, 249), (-.8, 262), (.6, 276), (0, 292)])), stroke='cc', sw=1.3, sop=.5)
# bruzda graniczna i brodawki okolone: szczyt V najdalej (najwyżej)
S.path(smooth(T([(-49, 255.5), (-32, 246), (-16, 239.6), (0, 235), (16, 239.6), (32, 246), (49, 255.5)])), stroke='cc', sw=1.2, sop=.38)
for x, y, r in [(0, 240.4, 4.1), (11.6, 243.4, 3.8), (23, 247.4, 3.7), (33.6, 252.2, 3.5), (43, 257.8, 3.2)]:
    for s in ((1,) if x == 0 else STR):
        (X, Y), = T([(x, y)], s)
        S.ellipse(X, Y, r + 1.3, (r + 1.3) * .66, fill='cc', fop=.42, stroke='cc', sw=.7, sop=.3)
        S.ellipse(X, Y - .2, r * .84, r * .84 * .64, fill='bg')
        S.ellipse(X, Y - .2, r * .84, r * .84 * .64, fill='musc', fop=.42)
        S.ellipse(X - r * .2, Y - .7, r * .34, r * .2, fill='bg', op=.8)
S.eg()
uj(stroke='cc', sw=1.6)
# ---------------------------------------------------------------- zęby dolne
for s in STR:
    gd = cr_pts(T([(80, 212), (77, 232), (68, 254), (54, 270), (38, 281), (20, 288), (0, 290)], s), 8)
    miekka_linia(S, smooth(gd[::5]), 'musc', 13, 1.6, .95, '%s -1.5' % f(-s * 2))
    miekka_linia(S, smooth(gd[::5]), 'bg', 2, 1, .35, '%s -4' % f(-s * 6))
for s in STR:
    boczny(80.5, 206, 100, s, TRZ, .9, False, 3.4, .4)
    boczny(77.4, 224.5, 108, s, TRZ, 1.02, False, 3.8, .2)
    boczny(69.6, 243.6, 122, s, PRZ, 1.08, False, 3.8, 0)
    boczny(59.4, 257.6, 134, s, PRZ, 1.1, False, 3.6, -.4)
    przedni(46.6, 272.5, -30, s, KIEL, .98, False)
    przedni(33.2, 281.4, -18, s, SIEK, .78, False)
    przedni(20.4, 286.2, -8, s, SIEK, .78, False)
    przedni(7, 288, -2, s, SIEK, .76, False)
# ---------------------------------------------------------------- cieśń: żółty obrys po wolnym brzegu, łukach i nasadzie
ci = Polygon(cr_pts(T(LUK_T, -1), 8)[::-1] + cr_pts(T(LUK_T, 1), 8)).buffer(0).difference(GS(JEZYCZEK)).difference(gj)
ci = max(ci.geoms, key=lambda q: q.area) if hasattr(ci, 'geoms') else ci
if not BRYLA:
    uci = uzyj(S, 'ciesn', D(ci))
    uci(fill='hi', fop=.1)
    uci(stroke='hi', sw=6.4, sop=.42); uci(stroke='hi', sw=3.4, sop=.95); uci(stroke='yel', sw=.8, sop=.7)
# cień warg w głąb jamy
miekka_linia(S, Ow.h, 'cc', 10, 4, .42, '0 -1')
S.eg()
# ---------------------------------------------------------------- wargi
w_ = wz.difference(ww)
uw = uzyj(S, 'wargi', D(w_))
uw(fill='bg', extra='fill-rule:evenodd'); uw(fill='musc', fop=.72, extra='fill-rule:evenodd')
S.defs.append('<clipPath id="%s"><path d="%s" clip-rule="evenodd"/></clipPath>' % (S.id('wc'), D(w_)))
S.add('<g clip-path="%s">' % S.ref('wc'))
gora, dolw = cr_pts(T([(-88, 118), (-70, 84), (-44, 62), (-16, 55), (0, 58), (16, 55), (44, 62), (70, 84), (88, 118)]), 8), cr_pts(T([(-90, 244), (-72, 274), (-46, 295), (-18, 305), (0, 306), (18, 305), (46, 295), (72, 274), (90, 244)]), 8)
miekka_linia(S, uw.h, 'cc', 5, 2.4, .3, '-1 -1.6')
pasmo(S, gora[::8], 8, 'bg', .6, 2.2)
pasmo(S, dolw[4:-4:8], 11, 'bg', .72, 2.8)
rnd = random.Random(3)
Dk = ''
for i in range(17):          # drobne pionowe prążki czerwieni
    t = -1 + 2 * i / 16
    x = t * 66
    y1 = 316 - (abs(t) ** 2.2) * 31
    Dk += smooth(T([(x, y1 - 3), (x * .985, y1 - 9), (x * .96, y1 - 15 - 3 * (1 - abs(t)))]))
    if abs(t) > .06:
        y0 = 49 + (abs(t) ** 2) * 25
        Dk += smooth(T([(x, y0 + 2.5), (x * .985, y0 + 8), (x * .96, y0 + 13)]))
S.path(Dk, stroke='cc', sw=.9, sop=.2)
S.eg()
S.path(D(wz), stroke='cc', sw=1.9)
S.path(D(ww), stroke='cc', sw=1.7)
S.eg()
if not BRYLA:
    q = lambda x, y: (190 + x * KX, y + DY)
    S.text(190, 15, 'widok przez szeroko otwarte usta, język przyciśnięty ku dołowi', 11.5, 500, 'middle', .85)
    S.text(10, 33, '← prawa', 11.5, 500, op=.8)
    S.text(370, 33, 'lewa →', 11.5, 500, 'end', .8)

    def ops(x, y, nm, sub, cel, wiersz=0, start=None):
        """podpis w kolumnie (x = 8 lewa, 372 prawa) z odnośnikiem od wskazanego wiersza"""
        lewa_ = x < 190
        S.label(x, y, nm, sub, anchor='start' if lewa_ else 'end')
        n0 = nm if isinstance(nm, str) else nm[wiersz]
        w = szer(n0) + 4
        S.leader([start or ((x + w) if lewa_ else (x - w), y - 4.3 + wiersz * 15), cel])
    ops(8, 58, 'podniebienie twarde', None, q(-21, 122), start=(103, 62))
    ops(372, 58, 'podniebienie miękkie', None, q(27, 142), start=(281, 62))
    ops(8, 96, ['dół', 'nadmigdałkowy'], None, q(-53.6, 174), 1)
    ops(8, 152, ['łuk językowo-', 'podniebienny'], 'przedni', q(-71.5, 187), 1)
    ops(8, 262, ['migdałek', 'podniebienny'], None, q(-54, 208))
    ops(8, 316, ['nasada', 'języka'], None, q(-31, 239))
    ops(372, 104, 'języczek', None, q(1.6, 180))
    ops(372, 152, ['łuk gardłowo-', 'podniebienny'], 'tylny', q(48, 177), 1)
    ops(372, 294, ['tylna ściana', 'gardła'], None, q(19, 209))
    for x, y, n in ((-23.4, 164.6, 1), (-37.4, 200, 2), (37.4, 200, 2), (0, 218.6, 3)):
        X, Y = q(x, y)
        S.num(X, Y, n, r=7.4, fill='hi')
    # legenda
    y0 = 366
    S.path('M14 %s h352' % f(y0 - 10), stroke='cc', sw=1, sop=.25)
    S.path('M14 %s h24' % f(y0 + 8), stroke='hi', sw=6.4, sop=.5); S.path('M14 %s h24' % f(y0 + 8), stroke='hi', sw=3.4); S.path('M14 %s h24' % f(y0 + 8), stroke='yel', sw=.8, sop=.7)
    S.text(46, y0 + 13, [('cieśń gardła', 14, 700)], 14, 700)
    S.text(130, y0 + 13, 'ograniczają ją:', 11.5, 500, op=.8)
    for i, (a_, b_) in enumerate((('z góry', 'wolny brzeg podniebienia miękkiego'), ('z boków', 'oba łuki podniebienne'), ('z dołu', 'nasada języka'))):
        yy = y0 + 33 + i * 18.5
        S.num(25, yy, i + 1, fill='hi')
        S.text(46, yy + 4.3, a_, 11.5, 500, op=.8)
        S.text(96, yy + 4.3, b_, 12.5, 650)
zapisz2(S, sys.argv[1] if len(sys.argv) > 1 else None)
