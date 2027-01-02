from _R15_wspolne import *

H = 836
S = Svg('przyusznica-komora', H, 'Przekrój poziomy przez komorę przyusznicy prawej, widok od dołu: część powierzchowna i głęboka, ściany komory, przestrzeń przygardłowa')
DY = 40            # przesunięcie rysunku w dół
DOL = 464


def q(p, dx=0, dy=0):
    return [(x + dx, y + DY + dy) for x, y in p]


# ---------------------------------------------------------------- kształty (50 jedn. = 1 cm; góra – przód, lewo – bok)
SKORA = q([(74, 14), (52, 62), (34, 116), (22, 172), (15, 232), (16, 290), (24, 350), (38, 408), (56, 460), (68, 496)])
G = -10            # grupa przednia
ZWACZ = W(q([(112, 42), (92, 58), (77, 90), (68, 128), (66, 166), (73, 198), (86, 212), (99, 203), (107, 174), (118, 140), (131, 104), (142, 70), (138, 48), (126, 40)], 0, G))
GALAZ = W(q([(152, 52), (166, 50), (172, 64), (170, 94), (162, 130), (153, 168), (145, 206), (138, 232), (124, 246), (109, 240), (104, 220), (109, 190), (119, 154), (131, 116), (142, 78)], -4, G)).buffer(2.4)
SKRZ = W(q([(192, 72), (206, 84), (214, 112), (215, 146), (208, 178), (196, 206), (180, 226), (162, 232), (151, 222), (152, 200), (160, 170), (170, 134), (177, 100), (182, 78)], -10, G))
T_ = 24            # grupa tylna
MOS = W(q([(66, 328), (90, 311), (112, 310), (124, 324), (129, 356), (124, 400), (108, 444), (88, 462), (72, 444), (62, 404), (57, 360)], 0, T_))
DWUB = W(q([(140, 330), (160, 316), (184, 318), (199, 338), (204, 368), (198, 394), (184, 406), (166, 392), (150, 366)], 0, T_))
SUTK = W(q([(134, 376), (145, 374), (158, 392), (174, 416), (180, 444), (170, 470), (140, 476), (118, 462), (120, 428), (127, 396)], 0, T_))
RYLC = (229, 300 + DY)
LS = [(216, 279, 12, 8, -28), (249, 291, 8.5, 12.5, 15), (226, 323, 12.5, 8, 12)]       # trzy mięśnie wyrostka rylcowatego
# komora: ściana boczna, tylna, przyśrodkowa (przy wyrostku rylcowatym), wypustka, przednia wokół gałęzi żuchwy
SC_B = q([(72, 98), (62, 112), (50, 142), (40, 190), (34, 240), (34, 290), (42, 334), (56, 352)])
SC_T = q([(56, 352), (72, 335), (94, 323), (114, 322), (131, 337), (143, 347), (158, 333), (180, 330), (200, 334)])
SC_P = q([(200, 334), (207, 318), (206, 302), (201, 288), (203, 272)])
WYP = q([(203, 272), (222, 262), (240, 263), (256, 254), (264, 240), (258, 227), (242, 220), (222, 219), (204, 221)])
SC_A = q([(204, 221), (186, 227), (164, 232), (146, 241), (122, 246), (102, 238), (95, 222), (92, 206), (77, 199), (66, 180), (63, 156), (66, 126), (72, 98)])
GL = pg(SC_B, SC_T, SC_P, WYP, SC_A).buffer(-2.8).buffer(-3).buffer(3)
G0 = 20
GARDLO_S = [(x + G0, y) for x, y in [(304, 20), (292, 70), (282, 114), (276, 160), (276, 206), (284, 250), (300, 284), (326, 300), (366, 304)]]
POWIEZ = [(390, 330), (340, 327), (312, 327), (291, 340), (277, 362), (260, 386), (238, 404), (222, 426), (215, 460), (214, 500)]


def linia_p(pts, w, dash=None):
    """powięź: zielona linia z jasną obwódką"""
    d = smooth(pts)
    S.path(d, stroke='bg', sw=w + 2.2, sop=.9)
    S.path(d, stroke='oth', sw=w, dash=dash)


def rysuj():
    S.g(maska(S, 'w', [(0, 16 + DY, 0, 52 + DY), (0, DOL + DY, 0, DOL - 36 + DY)]))
    d = smooth(SKORA) + 'L380 %s L380 %sZ' % (f(496 + DY), f(14 + DY))
    u = uzyj(S, 'sk', d)
    u(fill='bg')
    u(fill='soft3', fop=.55)
    S.add('<g %s>' % u.clip)
    skd = cr_pts(SKORA, 10)
    we = offset_poly(skd, -28)
    K5.P3.tluszcz(S, Polygon(offset_poly(skd, -7) + we[::-1]).buffer(0).buffer(2), r=6, kolor='yel', op=.45, seed=3, sw=.9, fill=.12)
    # luźna tkanka z przodu (poduszeczka policzka) i z tyłu – cicho, bez podpisu
    K5.P3.tluszcz(S, W(q([(78, 20), (300, 20), (292, 60), (200, 58), (180, 44), (120, 30), (84, 48)])), r=7, kolor='yel', op=.3, seed=6, sw=.8, fill=.07)
    S.path(smooth(SKORA), stroke='musc', sw=12, sop=.45)
    S.path(smooth(offset_poly(skd, -6)[::6]), stroke='cc', sw=.8, sop=.35)
    S.eg()
    S.path(smooth(SKORA), stroke='cc', sw=2.2)

    # --- przestrzeń przygardłowa
    ph = cr_pts(q(GARDLO_S), 8)
    fp = cr_pts(q(POWIEZ), 8)
    prz = pg(q(GARDLO_S)[1:], q([(386, 304), (390, 330)]), q(POWIEZ)[:-1], q([(215, 460), (206, 440), (200, 410), (190, 340), (180, 300), (170, 240), (196, 200), (206, 150), (206, 110), (214, 82), (240, 66), (290, 62), (312, 70)]))
    up = uzyj(S, 'prz', gladka(prz, 12))
    up(fill='bg')
    up(fill='soft4')
    up(fill='mix', fop=.13)
    K5.P3.tluszcz(S, prz.buffer(-1), r=9.5, kolor='mix', op=.2, seed=9, sw=.8, fill=.05, gest=.42)

    # --- za powięzią przedkręgową: mięśnie i kręg (tło bez podpisu)
    za = Polygon(fp + [(390, 500 + DY)]).buffer(0)
    uz = uzyj(S, 'za', gladka(za, 12))
    uz(fill='bg')
    uz(fill='soft')
    S.add('<g %s>' % uz.clip)
    mc(S, 'dl', W(q([(310, 338), (340, 337), (392, 340), (396, 352), (386, 366), (340, 367), (308, 363), (296, 350)])), (7, 10), 8, 1.2)
    mc(S, 'pt', W(q([(228, 428), (248, 412), (268, 416), (272, 442), (262, 480), (250, 510), (224, 510)])), (9, 12.5), 5, 1.2)
    kosc_c(S, 'kr', W(q([(400, 376), (350, 376), (318, 378), (293, 388), (276, 404), (280, 424), (300, 438), (322, 456), (346, 486), (400, 510)])), 3, 4, 7, 1.4)
    S.eg()
    linia_p(q(POWIEZ), 2.6)

    # --- gardło: ściana i światło
    sc = [(x + 14, y - 2) for x, y in GARDLO_S[:6]] + [(334, 268), (358, 283), (400, 286)]
    ug = uzyj(S, 'ga', smooth(q(GARDLO_S)) + 'L400 %s L400 %s L324 %sZ' % (f(306 + DY), f(10 + DY), f(10 + DY)))
    ug(fill='bg')
    ug(fill='musc', fop=.62)
    K5.P3.wlokna(S, ph, cr_pts(q(sc), 8), n=4, t0=.18, t1=.7, kolor='cc', sw=.9, op=.35, seed=3)
    bl = resample(cr_pts(q(sc), 10), 4)
    N = normals(bl)
    fal = [(p[0] + n[0] * 1.6 * math.sin(i * .9), p[1] + n[1] * 1.6 * math.sin(i * .9)) for i, (p, n) in enumerate(zip(bl, N))]
    us = uzyj(S, 'sw', smooth(fal) + 'L400 %s L400 %s L337 %sZ' % (f(284 + DY), f(10 + DY), f(10 + DY)))
    us(fill='bg')
    us(fill='soft')
    us(fill='musc', fop=.18)
    S.add('<g %s>' % us.clip)
    miekka_linia(S, us.h, 'musc', 22, 6, .5, '0 0', 5)
    miekka_linia(S, us.h, 'cc', 8, 4, .22, '1 -1', 4)
    S.eg()
    us(stroke='cc', sw=1.5)
    S.path(smooth(q(GARDLO_S)), stroke='cc', sw=1.8)

    # --- mięśnie i kości wokół komory
    mc(S, 'mo', MOS, (9, 12.5), 2, 1.8)
    kosc_c(S, 'su', SUTK, 2.8, 6, 6, 1.8, .9)
    mc(S, 'dw', DWUB, (8.5, 12), 3, 1.8)
    mc(S, 'zw', ZWACZ, (9, 12.5), 4, 1.8)
    mc(S, 'skr', SKRZ, (9, 12.5), 5, 1.8)
    kosc_c(S, 'gz', GALAZ, 2.3, 3, 6, 2)

    # --- gruczoł w torebce
    kom = pg(SC_B, SC_T, SC_P, WYP, SC_A)
    S.path(gladka(kom, 7), fill='bg')
    S.path(gladka(kom, 7), fill='soft3')
    S.path(gladka(kom, 7), fill='yel', fop=.2)
    pas_gruczolu(S, 'gl', GL, 'soft3', .2, r=(7.2, 10.6), seed=11, kontur=1.5)
    # część głęboka: ciepły ton za granicą
    S.add('<g clip-path="%s">' % S.ref('gl-c'))
    gle = pg(q([(104, 236), (92, 280), (96, 326)]), q([(96, 326), (140, 360), (210, 340)]), q([(210, 340), (280, 260), (260, 210), (180, 210)]))
    S.path(gladka(gle, 6), fill='yel', fop=.2)
    S.eg()
    linia_p(SC_A + [], 2.8)
    linia_p(SC_T, 2.8)
    linia_p(SC_P, 2.8, '4 4.4')
    linia_p(WYP, 2.2, '1.5 4.5')
    linia_p(SC_B, 1.5)
    # torebka przechodzi na żwacz
    linia_p(q([(72, 98), (79, 70), (90, 48), (106, 33), (122, 26)]), 2.4)
    S.path(smooth(q([(104, 238), (93, 262), (90, 296), (95, 322)])), stroke='bg', sw=3.4, sop=.8)
    S.path(smooth(q([(104, 238), (93, 262), (90, 296), (95, 322)])), stroke='cc', sw=1.5, dash='5 4')

    # --- wyrostek rylcowaty i trzy mięśnie
    for i, (x, y, a, b, r) in enumerate(LS):
        e = affinity.rotate(affinity.scale(Point(x, y + DY).buffer(1), a, b), r)
        mc(S, 'ry%d' % i, e, (4.2, 5.6), 20 + i, 1.4, sk=.3, kg=3)
    kosc_c(S, 'rk', Point(RYLC).buffer(10), 1.6, 2, 4, 1.8, kg=3)
    # --- naczynia i nerwy przestrzeni przygardłowej
    nacz(S, 235, 366 + DY, 16, 'ven', 12.5, 35)
    nacz(S, 281, 326 + DY, 12, 'art')
    for x, y in ((257, 322), (263, 339), (268, 355), (249, 341)):
        nerw(S, x, y + DY, 4.2)
    # --- w miąższu
    nacz(S, 172, 293 + DY, 12, 'art')
    nacz(S, 130, 294 + DY, 13, 'ven', 11, -10)
    for x, y, r in ((72, 292, 5.8), (55, 258, 4), (51, 222, 3.4), (77, 228, 3.4), (54, 184, 3)):
        nerw(S, x, y + DY, r)
    S.eg()


rysuj()


def nr(n, x, y, k='bg'):
    numer(S, x, y + DY, n, k, r=8.4, size=12)


# ---------------------------------------------------------------- napisy
S.text(12, 19, 'Komora przyusznicy prawej', size=14, weight=700)
S.text(12, 35, 'przekrój poziomy, widok od dołu', size=11.5, weight=500, op=.8)
# róża kierunków
cx, cy = 326, 28
gr = S.marker('g', 'cc', .75)
for dx, dy in ((0, -12), (0, 12), (-13, 0), (13, 0)):
    S.path('M%s %sL%s %s' % (cx, cy, cx + dx, cy + dy), stroke='cc', sw=1.3, sop=.8, extra='marker-end:%s' % gr)
for x, y, t, a in ((cx, 11.5, 'przód', 'middle'), (cx, 53, 'tył', 'middle'), (cx - 18, 32, 'bok', 'end'), (cx + 18, 32, 'środek', 'start')):
    S.text(x, y, t, size=11.5, weight=500, op=.8, anchor=a)

S.label(12, 58, 'część powierzchowna')
S.leader([(52, 63), (52, 156 + DY)])
S.label(156, 266 + DY, 'część głęboka', anchor='middle')
S.label(219, 120 + DY, ['przestrzeń', 'przygardłowa'])
S.label(339, 190 + DY, 'gardło')
nr(4, 98, 116)
nr(5, 141, 146)
nr(6, 180, 138)
nr(7, 93, 384)
nr(8, 176, 378)
nr(9, 150, 436)
nr(1, 72, 316, 'hi')
nr(2, 130, 319, 'hi')
nr(3, 172, 317, 'hi')
S.leader([(272, 276 + DY), (229, 300 + DY)])
nr(10, 279, 273)
nr(11, 221, 395, 'soft4')
S.leader([(218, 347 + DY), (249, 341 + DY)])
nr(12, 209, 351, 'soft4')
nr(13, 304, 313, 'soft4')
nr(14, 350, 327, 'soft4')

# ---------------------------------------------------------------- legenda
Y0 = DOL + DY + 10
KL, KP = 12, 196


def naglowek(x, y, t, sub=None):
    S.label(x, y, t, sub, size=13)


def poz(x, y, n, t, k, sub=None):
    numer(S, x + 8.4, y - 4.3, n, k, r=8.4, size=12)
    S.label(x + 23, y, t, sub)
    m = len(t) if isinstance(t, list) else 1
    return y + 15 * m + (13.8 * (len(sub) if isinstance(sub, list) else 1) if sub else 0) + 5.5


S.path('M12 %sH368' % f(Y0 - 4), stroke='cc', sw=1, sop=.3)
y = Y0 + 14
naglowek(KL, y, 'W śliniance', 'od powierzchni w głąb')
y += 35
y = poz(KL, y, 1, 'nerw twarzowy', 'hi', 'i splot przyuszniczy')
y = poz(KL, y, 2, 'żyła zażuchwowa', 'hi')
y = poz(KL, y, 3, ['tętnica szyjna', 'zewnętrzna'], 'hi')
y += 8
naglowek(KL, y, 'Przestrzeń przygardłowa')
y += 21
y = poz(KL, y, 11, ['żyła szyjna', 'wewnętrzna'], 'soft4')
y = poz(KL, y, 12, 'nerwy IX–XII', 'soft4')
y = poz(KL, y, 13, ['tętnica szyjna', 'wewnętrzna'], 'soft4')
yl = poz(KL, y, 14, ['powięź przedkręgowa'], 'soft4', 'tylna ściana przestrzeni')
S.path('M%s %sh18' % (f(KL), f(yl - 4)), stroke='oth', sw=2.4, dash='1.5 4.5')
S.label(KL + 23, yl, 'wyrostek ślinianki', 'częsty, prawie do gardła')

y = Y0 + 14
naglowek(KP, y, 'Ściany komory')
y += 17
for nag, L in (('przednia', ((4, 'mięsień żwacz'), (5, 'gałąź żuchwy'), (6, ['mięsień skrzydłowy', 'wewnętrzny']))),
               ('tylna', ((7, ['mięsień mostkowo-', 'obojczykowo-sutkowy']), (8, ['tylny brzusiec mięśnia', 'dwubrzuścowego']), (9, 'wyrostek sutkowaty'))),
               ('przyśrodkowa', ((10, ['wyrostek rylcowaty', 'z mięśniami']),)),
               ('boczna', ())):
    S.text(KP, y, nag, size=11.5, weight=500, op=.8)
    y += 18
    for n, t in L:
        y = poz(KP, y, n, t, 'bg')
    y -= 1
yb = y - 2
S.path('M%s %sh18' % (f(KP), f(yb - 4)), stroke='oth', sw=2.8)
S.label(KP + 23, yb, 'torebka', 'z boku słabsza, tuż pod skórą')
print('koniec legendy', yl, yb + 14)
if __name__ == '__main__':
    zapisz_k2(S)
