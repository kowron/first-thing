import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K2_wspolne import *

H = 682
S = Svg('gardlo-miesnie', H, 'Mięśnie gardła od tyłu: trzy zwieracze ułożone dachówkowato, szew gardła, mięsień rylcowo-gardłowy i dźwigacze pod zwieraczami')
X0, DY = 190, 30


def q(pts, s=1):
    """(odległość od linii pośrodkowej, y) -> rysunek; s=1 strona prawa rysunku, -1 lewa"""
    return [(X0 + s * x, y + DY) for x, y in pts]


def oba(pts):
    """pół konturu od linii pośrodkowej w bok -> cały (lewa odwrócona + prawa)"""
    return q(pts[::-1], -1) + q(pts, 1)[1:]


# ---------------------------------------------------------------- geometria (połowa: odległość od środka, y)
SYL = [(47, 92), (54, 120), (59, 142), (64, 170), (69, 200), (73, 230), (75, 256), (74, 276), (70, 300), (67, 320), (65.5, 345), (62, 370), (54.4, 392), (47, 407), (37.6, 424), (29.4, 439), (25.4, 456), (24.4, 480), (24.6, 500), (25, 530)]
G_BRZEG = [(0, 113), (7, 119), (18, 131), (33, 140), (47, 138), (60, 127)]
GORNY = [G_BRZEG[::-1], [(63, 152), (45, 157), (22, 152), (0, 141)], [(66, 178), (45, 182), (22, 179), (0, 172)], [(70, 204), (46, 208), (22, 208), (0, 205)], [(74, 236), (48, 243), (22, 247), (0, 250)]]
SR_G = [(76, 263), (66, 250), (52, 231), (35, 208), (17, 184), (0, 164)]
SRODK = [SR_G, [(76.5, 266), (58, 253), (30, 230), (0, 205)], [(77, 269), (54, 266), (26, 258), (0, 247)], [(77, 272), (54, 280), (26, 290), (0, 296)], [(76, 276), (54, 296), (26, 325), (0, 352)]]
D_G = [(69, 298), (58, 286), (44, 268), (28, 245), (13, 226), (0, 214)]
TARCZ = [D_G, [(68.5, 314), (52, 298), (27, 268), (0, 244)], [(67, 334), (49, 320), (25, 299), (0, 282)], [(64.5, 354), (46, 346), (23, 331), (0, 319)], [(60, 374), (42, 369), (20, 359), (0, 351)], [(53, 392), (37, 390), (18, 384), (0, 379)]]
PIERSC = [[(53, 392), (37, 390), (18, 384), (0, 379)], [(46.6, 406), (32, 409), (15, 410), (0, 410)], [(37.4, 423), (26, 430), (13, 434), (0, 436)], [(29, 438), (20, 447), (10, 452), (0, 454)]]


def d_zam(p):
    return smooth(p, True)


def pol(guides, s):
    return [q(g, s) for g in guides]


def kontur2(gora, boki, dol):
    """cały mięsień: górny brzeg (bok->szew), boczny brzeg (góra->dół), dolny brzeg (bok->szew)"""
    L = lambda p, s: q(p, s)
    return dseg(L(gora, -1), L(gora[::-1], 1), L(boki, 1), L(dol, 1), L(dol[::-1], -1), L(boki[::-1], -1))


# ---------------------------------------------------------------- tło: żuchwa (blada)
S.g('style="opacity:.62"')
for s in (-1, 1):
    zu = [(104, 96), (110, 112), (112, 140), (113, 170), (112, 200), (108, 224), (100, 238), (86, 247), (66, 252), (40, 256), (40, 226), (62, 219), (78, 208), (88, 192), (92, 165), (92, 140), (90, 118), (92, 98)]
    u = kosc(S, 'zuchwa%d' % (s + 1), dseg(q(zu + zu[:1], s)), sk=.9, kontur=1.4, rzut=None)
S.eg()

# ---------------------------------------------------------------- podstawa czaszki (rysowana na końcu, nad błoną)
def czaszka():
    mg = S.lingrad('czg', X0 - 156, 0, X0 + 156, 0, [(0, 'cc', 0), (.13, 'cc', 1), (.87, 'cc', 1), (1, 'cc', 0)], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="20" y="40" width="340" height="120" style="mask-type:alpha"><rect x="20" y="40" width="340" height="120" style="fill:%s"/></mask>' % (S.id('czm'), mg))
    S.g('mask="%s"' % S.ref('czm'))
    for s in (-1, 1):
        pir = [[(24, 74), (40, 69), (56, 60), (74, 50), (94, 45), (116, 42), (140, 38), (162, 35)], [(162, 35), (163, 60), (162, 92)], [(162, 92), (140, 98), (120, 103), (106, 107), (95, 106), (84, 101), (70, 102), (56, 106), (42, 106), (24, 104)], [(24, 104), (24, 74)]]
        d = dseg(*[q(p, s) for p in pir])

        def relief(s=s):
            miekki(S, Polygon(q([(30, 92), (56, 90), (84, 84), (120, 80), (160, 78), (160, 112), (30, 114)], s)), 'yel', .16, 7, 5)
            miekki(S, Polygon(q([(48, 74), (74, 62), (96, 55), (130, 52), (128, 60), (96, 66), (76, 74), (56, 84)], s)), 'bg', .8, 5, 5)
        kosc(S, 'pir%d' % (s + 1), d, sk=.7, po=relief, rzut=(0, 3, 3, .2), moc=.12, ciemno=.12)
        S.path(smooth(q([(46, 72), (62, 65), (80, 56), (100, 53), (128, 49)], s)), stroke='cc', sw=.9, sop=.28)
    S.eg()
    cz = [[(0, 45), (16, 45), (26, 48), (32, 54)], [(32, 54), (34, 72), (32, 90), (27, 101)], [(27, 101), (16, 102.4), (8, 103), (4.4, 107.4), (0, 110)]]
    cz = [q(cz[0][::-1], -1) + q(cz[0], 1)[1:], q(cz[1], 1), q(cz[2], 1) + q(cz[2][::-1], -1)[1:], q(cz[1][::-1], -1)]
    kosc_przekroj(S, 'czesc-podst', cz, step=6.4, r=1.9, seed=9)


# ---------------------------------------------------------------- przełyk
prz = dseg(q([(-29, 436), (-24.8, 462), (-24, 500), (-24, 536)]), q([(24, 536), (24, 500), (24.8, 462), (29, 436)]))
zg = zanik(S, 'pz', 440, 441, 505 + DY, 532 + DY)
S.g(zg)
miesien(S, 'przelyk', pol([[(-29, 436), (-24.8, 462), (-24, 500), (-24, 536)], [(-9, 440), (-8, 470), (-8, 500), (-8, 536)], [(9, 440), (8, 470), (8, 500), (8, 536)], [(29, 436), (24.8, 462), (24, 500), (24, 536)]], 1), ton=.5, n=34, seed=3, rzut=None)
S.eg()

# ---------------------------------------------------------------- chrząstki krtani i róg większy
for s in (-1, 1):
    pier = [(30, 410), (46, 398), (55, 401), (58, 409), (55, 421), (47, 433), (38, 443), (31, 447), (26, 440)]
    chrzastka(S, 'pier%d' % (s + 1), dseg(q(pier + pier[:1], s)))
    tar = [(64, 306), (69, 299), (72.4, 288), (73.8, 277), (77, 274), (79.6, 277.4), (79, 289), (76.6, 300), (77.4, 311), (80.4, 327), (80.2, 346), (76.4, 366), (69.4, 383), (63.4, 394), (61.6, 404), (57.4, 408.6), (53, 404), (52, 380), (56, 340)]
    chrzastka(S, 'tar%d' % (s + 1), dseg(q(tar + tar[:1], s)))

for s in (-1, 1):
    S.path(d_zam(q([(56, 262), (78, 268), (76, 284), (72, 298), (64, 306), (54, 300)], s)), fill='bg')
    S.path(d_zam(q([(56, 262), (78, 268), (76, 284), (72, 298), (64, 306), (54, 300)], s)), fill='soft', stroke='cc', sw=1, sop=.4)
# ---------------------------------------------------------------- gardło: warstwa po warstwie
SYLd = dseg(q(SYL, 1), q(SYL[::-1], -1))
S.add('<g %s>' % S.clip('gardlo', SYLd))
# błona
bl = kontur2([(48, 92), (30, 94), (12, 96), (0, 98)], [(48, 92), (56, 118), (62, 140)], [(62, 140), (45, 150), (20, 145), (0, 124)])
ub = uzyj(S, 'blona', bl)
ub(fill='bg')
ub(fill='soft3', fop=.55)
for s in (-1, 1):
    miekki(S, Polygon(q([(4, 112), (18, 128), (33, 137), (48, 134), (60, 122), (56, 100), (30, 104), (8, 106)], s)), 'yel', .16, 5)
    miekki(S, Polygon(q([(14, 108), (24, 118), (36, 123), (46, 118), (48, 108), (30, 106)], s)), 'bg', .8, 4)
S.eg()
KG = S.clip('g2', SYLd)
S.add('<g %s>' % KG)
miesien(S, 'gorny', pol(GORNY, -1), kontur2(G_BRZEG[::-1], [(60, 127), (66, 170), (72, 215), (75, 260)], [(75, 260), (40, 262), (0, 262)]), ton=.62, n=76, seed=11, guides2=pol(GORNY, 1), rzut=None, swiatlo=.3)
S.eg()

# mięsień rylcowo-gardłowy + wyrostek
for s in (-1, 1):
    S.path(smooth(q([(47, 92), (54, 120), (59, 142), (64, 170), (69, 200), (73, 230), (75, 254)], s)), stroke='cc', sw=1.7)
    ryl = [[(89, 112), (83.4, 124), (80, 146), (76.6, 172), (72.4, 200), (65, 228), (54, 250)], [(91, 114), (87, 126), (84, 147), (81, 173), (77, 201), (71.6, 229), (63, 252)], [(94, 116), (91.4, 128), (89.4, 148), (86.4, 174), (82.8, 202), (78.6, 232), (72, 256)]]
    miesien(S, 'ryl%d' % (s + 1), pol(ryl, s), ton=.95, n=16, seed=21 + s, sk=.35, scieg=dict(konce=((0, .3),), n=6, op=.7))
    wy = [(99, 96), (102, 112), (101, 128), (97, 146), (91, 163), (87.4, 173), (85.4, 171.6), (86.4, 158), (88, 142), (88, 124), (86, 108), (85, 96)]
    kosc(S, 'wyr%d' % (s + 1), dseg(q(wy + wy[:1], s)), sk=.4)

for s in (-1, 1):
    rog = [(58, 270), (68, 262), (76, 256.6), (82, 252.4), (87, 252.6), (89.4, 257), (87.4, 262.6), (80, 267.6), (72, 274), (62, 279)]
    kosc(S, 'rog%d' % (s + 1), dseg(q(rog + rog[:1], s)), sk=.4)
S.add('<g %s>' % KG)
miesien(S, 'srodkowy', pol(SRODK, -1), kontur2(SR_G, [(76, 263), (77, 270), (76, 276)], [(76, 276), (54, 296), (26, 325), (0, 352)]), ton=.8, n=66, seed=31, guides2=pol(SRODK, 1), rzut=(0, -.6, 3.4, .42), swiatlo=.35, scieg=dict(konce=((0, .16),), n=9, op=.55))
miesien(S, 'dolny', pol(TARCZ, -1), kontur2(D_G, [(69, 298), (69, 316), (67, 334), (64.5, 354), (60, 374), (53, 392)], [(53, 392), (37, 390), (18, 384), (0, 379)]), ton=1, ton2=.10, n=92, seed=41, guides2=pol(TARCZ, 1), rzut=(0, -.6, 3.8, .46), swiatlo=.35, scieg=dict(konce=((0, .1),), n=12, op=.45))
miesien(S, 'pierscienny', pol(PIERSC, -1), kontur2([(53, 392), (37, 390), (18, 384), (0, 379)], [(53, 392), (46.6, 406), (37.4, 423), (29, 438)], [(29, 438), (20, 447), (10, 452), (0, 454)]), ton=1, ton2=.2, n=48, seed=51, guides2=pol(PIERSC, 1), rzut=(0, 1.4, 2.6, .3), swiatlo=.35, kontur=None)
S.eg()

# bryła całości: cień boczny i światło
g = S.lingrad('walec', X0 - 75, 0, X0 + 75, 0, [(0, 'cc', .30), (.14, 'cc', .06), (.27, 'bg', .06), (.38, 'bg', .26), (.5, 'bg', .06), (.62, 'cc', .02), (.84, 'cc', .16), (1, 'cc', .42)], 'userSpaceOnUse')
S.add('<g %s>' % KG)
S.rect(X0 - 80, 100, 160, 385, fill=g)
S.eg()

# kontury boczne i miękka granica z przełykiem
for s in (-1, 1):
    S.path(smooth(q([(53.4, 391), (46.8, 406), (37.6, 423), (29.4, 438), (26, 451)], s)), stroke='cc', sw=1.6)
S.path(smooth(q([(28, 439), (20, 447.4), (10, 452.4), (0, 454)], -1) + q([(10, 452.4), (20, 447.4), (28, 439)], 1)), stroke='cc', sw=1.1, sop=.5)

# okienko w zwieraczach (lewa strona rysunku): dźwigacze
OKR = [(8, 240), (22, 249), (36, 263), (49, 280), (50, 298), (48, 317), (34, 315), (20, 310), (8, 304), (8.6, 272)]
P1_ = okno_rogi(q(OKR, -1), 4)
d1 = geom_d(P1_, .1)
u1 = uzyj(S, 'o1', d1)
u1(fill='bg')
S.add('<g %s>' % u1.clip)
u1(fill='musc', fop=.72)
wlokna(S, pol(SRODK, -1), 56, 61)
S.eg()
cien_otworu(S, u1, 2.4, .5, 1.6, 2.2, 6)
P2_ = okno_rogi(list(P1_.buffer(-6.5).exterior.coords), 2.5)
d2 = geom_d(P2_, .1)
u2 = uzyj(S, 'o2', d2)
u2(fill='bg')
u2(fill='musc', fop=.5)
DZW = [[(62, 236), (57, 285), (52, 318), (46, 345)], [(45, 236), (42, 285), (38, 318), (35, 345)], [(28, 236), (27, 285), (26, 318), (25, 345)], [(5, 236), (9, 285), (12, 318), (14, 345)]]
S.add('<g %s>' % u2.clip)
wlokna(S, pol(DZW, -1), 46, 71, dziel=.2, moc=1.15)
S.eg()
cien_otworu(S, u2, 2.8, .6, 1.8, 2.6, 7)
u2(stroke='cc', sw=1.2)
u1(stroke='cc', sw=1.5)

# szew
S.path(smooth(q([(0, 108), (0, 200), (0, 330), (0, 447)])), stroke='cc', sw=4, sop=.5)
S.path(smooth(q([(0, 108), (0, 200), (0, 330), (0, 447)])), stroke='bg', sw=2.6)

czaszka()

# ---------------------------------------------------------------- miniatura: dachówki
def miniatura(x, y):
    """Ściana tylna przecięta podłużnie, widziana z boku: od wnętrza gardła (lewo) dźwigacze, na zewnątrz trzy dachówki."""
    # dźwigacze nie pokrywają całej ściany – pasmo tylko w jej dolnej części (zaczyna się przy brzegu zwieracza środkowego)
    d = dseg([(x + 2.8, y + 30), (x + 1.6, y + 52), (x + 3.4, y + 104)], [(x + 8.4, y + 104), (x + 6.8, y + 52), (x + 4.6, y + 30)])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.45, stroke='cc', sw=1.1)
    S.path(''.join('M%s %sL%s %s' % (f(x + 3.1 + k * .8), f(y + 36 + k * 3), f(x + 4.4 + k * 1.7), f(y + 100 - k)) for k in range(3)), stroke='cc', sw=.7, sop=.4)
    for i, (dx, dy, ton, nm) in enumerate([(7.4, 0, .6, 'górny'), (12.4, 23, .8, 'środkowy'), (17.8, 46, 1, 'dolny')]):
        X, Y = x + dx, y + dy
        k = dseg([(X + 2.6, Y), (X + 1.6, Y + 20), (X - .4, Y + 40)], [(X - .4, Y + 40), (X + 3.6, Y + 43), (X + 7.6, Y + 40.4)], [(X + 7.6, Y + 40.4), (X + 10.4, Y + 21), (X + 10.4, Y + 1.4)], [(X + 10.4, Y + 1.4), (X + 6.6, Y - 2), (X + 2.6, Y)])
        u = uzyj(S, 'kaf%d' % i, k)
        cien_rzucony(S, u, 1.2, 1.8, 1.8, .22, 3)
        u(fill='bg')
        u(fill='musc', fop=ton)
        S.add('<g %s>' % u.clip)
        kropki(S, Polygon([(X + 2, Y), (X + 10, Y), (X + 7, Y + 40), (X, Y + 40)]), 14, .8, 'art', .5, i + 3)
        cien_swiatlo(S, u, 'art', .3, .3, .5, .2, 3)
        S.eg()
        u(stroke='cc', sw=1.3)
        yy = Y + (10, 17, 25)[i]
        S.text(x + 48, yy + 4.2, nm, size=12.5)
        S.leader([(x + 45, yy), (X + 6, yy)], r=1.7)
    S.text(x + 48, y + 98, 'dźwigacze', size=12.5)
    S.leader([(x + 45, y + 94), (x + 5.6, y + 94)], r=1.7)


miniatura(262, 480)

# ---------------------------------------------------------------- podpisy
S.text(12, 20, 'Gardło od tyłu', size=14, weight=700)
S.text(368, 20, 'prawa strona ciała →', size=11.5, weight=500, anchor='end', op=.8)
odn(S, (190, 50), 'guzek gardłowy', (190, 136), strona='middle')
odn(S, (12, 44), ['podstawa', 'czaszki'], (92, 90), wiersz=1)
odn(S, (12, 156), ['wyrostek', 'rylcowaty'], (95.6, 170), wiersz=1)
odn(S, (12, 202), ['mięsień', 'rylcowo-', '-gardłowy'], (109.6, 220), wiersz=1)
odn(S, (12, 288), 'kąt żuchwy', (87, 264))
odn(S, (12, 324), ['dźwigacze pod', 'zwieraczami'], (156, 314))
odn(S, (12, 386), ['chrząstka', 'tarczowata'], (112.6, 374))
odn(S, (12, 432), ['chrząstka', 'pierścieniowata'], (139, 446), wiersz=1)
odn(S, (12, 484), 'szew gardła', (190, 462))
odn(S, (12, 528), 'przełyk', (176, 524))

odn(S, (368, 156), ['błona', 'gardłowo-', '-podstawna'], (226, 155), strona='right', wiersz=1)
odn(S, (368, 214), ['zwieracz', 'górny'], (236, 210), strona='right')
odn(S, (368, 262), ['zwieracz', 'środkowy'], (225, 254), strona='right')
odn(S, (368, 308), ['róg większy', 'kości gnykowej'], (275, 286), strona='right')
S.text(368, 358, 'zwieracz dolny', size=12.5, anchor='end')
S.text(368, 373, ['część tarczowo-', '-gardłowa'], size=11.5, weight=500, anchor='end', op=.8)
S.leader([(368 - szer('część tarczowo-', 11.5, 500) - 4, 369), (238, 362)])
S.text(368, 416, ['część pierścienno-', '-gardłowa'], size=11.5, weight=500, anchor='end', op=.8)
S.leader([(368 - szer('część pierścienno-', 11.5, 500) - 4, 412), (221, 441)])

S.path('M17 597H363', stroke='cc', sw=1, sop=.3)
S.label(12, 616, 'Zwieracze – na zewnątrz', ['włókna okrężne; zwężają', 'i skracają gardło'])
S.label(196, 616, 'Dźwigacze – od wewnątrz', ['włókna podłużne; skracają i unoszą', 'gardło: rylcowo-gardłowy oraz', 'gardłowo-podniebienny z trąbkowo-', '-gardłowym'])
S.text(262, 466, 'z boku: jak dachówki', size=11.5, weight=500, op=.8)

zapisz_k2(S)
