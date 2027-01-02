# drzewa naczyń i podpisy ryciny macica-naczynia (część druga skryptu; wykonywana przez exec)
rnd = random.Random(21)


def poswiata(x, y, rx, ry=None, op=.95):
    if 'po' not in S.__dict__.setdefault('_jest', set()):
        S._jest.add('po')
        S.radgrad('po', .5, .5, .5, [(0, 'hi', 1), (.55, 'hi', .8), (1, 'hi', 0)])
    S.ellipse(x, y, rx, ry or rx, fill=S.ref('po'), op=op)


# ================================================================ TĘTNICE
JAK = [(-13, 58), (2, 72), (24, 86), (58, 103), (94, 122), (122, 138), (135, 153), (138, 174), (139, 204), (141, 236), (140, 266), (131, 287), (118, 294), (108, 292)]
MAC_T = [(163, 222), (156, 238), (154, 272), (153, 308), (147, 335), (133, 354), (112, 362), (90, 363), (70, 361), (54, 363), (42, 358), (34, 348)]
WST = [(34, 348), (32, 338), (36, 324), (42, 310), (48.5, 294), (54, 280), (56, 268)]
wst = wezyk(A(WST), 11, 4.6, 3, .25)
RO = [(56, 268), (59, 277), (66, 285), (77, 283.5), (88, 281.5), (99, 284), (108, 292)]
RT = [(56, 268), (58, 257), (66, 251), (78, 246), (90, 243), (99, 248), (103, 262), (106, 278), (112, 293)]
poswiata(*A(97, 246), 15, 13)
poswiata(*A(93, 283), 17, 11)
# gałązki do wnęki jajnika i do jajowodu
gal = []
cro = cr_pts(A(RO), 10)
for i, k in enumerate((21, 27, 33, 39, 45, 51)):
    x, y = cro[k]
    gal.append(([(x, y), (x + 1.2 * (-1) ** i, y + 5), (x - 1.5 * (-1) ** i, y + 10), (x + .5, y + 14 + (i % 3))], 1.5, .8))
crt = cr_pts(A(RT), 10)
for k in (19, 25, 31, 37, 43, 49):
    x, y = crt[k]
    x2, y2 = crt[k + 3]
    gal.append(([(x, y), (x2 - .5, y - 4), (x2 - 1, y - 8.5)], 1.3, .7))
drzewo3(S, gal, 'art', obrys=1, cien=0, swiatlo=0)
# gałęzie maciczne: śrubowate, cieniejące ku linii pośrodkowej
rami = []
wy = [p for p in wst]
CEL = [(344, 9, 1), (332, 9, -1), (320, 9, 1), (308, 9, -1), (296, 10, 0), (285, 10, -2), (274, 11, -1), (264, 12, -2)]
gm_ = cr_pts(wst, 8)


def kreta(p, q, am, dl=9.5, ug=3, faza=0):
    """kręta gałąź od p do q: gładka fala gasnąca ku końcowi"""
    L = math.hypot(q[0] - p[0], q[1] - p[1])
    m = max(6, int(L / dl * 4))
    ux, uy = (q[0] - p[0]) / L, (q[1] - p[1]) / L
    out = []
    for k in range(m + 1):
        t = k / m
        a = am * (1 - .55 * t) * math.sin(faza + t * L / dl * 6.283) * min(1, t * 4) - ug * math.sin(t * 3.1)
        out.append((p[0] + ux * L * t - uy * a * -1, p[1] + uy * L * t + ux * a))
    return out


for i, (y0, dk, dy) in enumerate(CEL):
    p = min(gm_, key=lambda q: abs(q[1] - (y0 + 2)) - .15 * q[0])
    q = kreta(p, (190 - dk, y0 + dy), 2.3, 9.5, 2.2, i * 1.3)
    rami.append((q, 2.3, .8))
    if i > 1:
        j = int(len(q) * .55)
        z = 1 if i % 2 else -1
        rami.append((kreta(q[j], (min(188, q[j][0] + 12), q[j][1] + 5.5 * z), 1.1, 8, 0, 1), 1.3, .6))
# gałąź dna
rami.append((A([(55, 270), (50, 262), (44, 258), (41, 252), (35, 251), (31, 246.5), (25, 247.5), (20, 244), (13, 245.5)]), 2.5, .8))
rami.append((A([(36, 250), (30, 254), (25, 253), (19, 256)]), 1.1, .6))
rami.append((A([(28, 247), (23, 243), (17, 242)]), 1, .6))
drzewo3(S, rami, 'art', obrys=.95, cien=.1, swiatlo=0)
# włosowate połączenia przez linię pośrodkową
S.path(''.join('M%s %sq%s %s %s %s' % (f(190 - d), f(y), 6, a, 12, -a / 2) for y, d, a in ((344, 9, 2), (321, 9, -2), (298, 9, 2), (277, 9, -2), (254, 12, 2))), stroke='art', sw=.8, sop=.6)
# tętnica pochwowa
TP = [(59, 362), (47, 369), (40, 382), (37.5, 398), (36.5, 418), (35.5, 440), (35, 460)]
tp = cr_pts(A(TP), 10)
drzewo3(S, [([tp[k], (tp[k][0] + 5, tp[k][1] + 2.5), (tp[k][0] + 9, tp[k][1] + 1), (tp[k][0] + 15, tp[k][1] + 4)], 1.5, .7) for k in (24, 31, 38, 45)] + [([tp[14], (150, 368), (158, 366), (166, 368)], 1.5, .7)], 'art', obrys=1, cien=0, swiatlo=0)
# pnie
S.g('mask="url(#%s)"' % S.id('mp'))
drzewo3(S, [(A(RT), 2.7, 2.2), (A(RO), 3, 3.1), (A(JAK), 4.6, 3.3), (A(MAC_T), 6.2, 5), (wst, 5, 3.2, 1), (A(TP), 3, 2)], 'art')
S.eg()
latka([(27.3, 212), (27, 222), (28, 234)], 7.4, 'art')
S.path(lam(cr_pts([(25.6, 206), (25.2, 222), (26.4, 240)], 5)), stroke='bg', sw=1.5, sop=.5)

# ================================================================ ŻYŁY
sp = siec(V([(26, 356), (26, 340), (30, 324), (36, 309), (43, 294), (48, 279), (49, 262)]), V([(48, 356), (43, 340), (47, 324), (53, 309), (60, 294), (64, 279), (61, 260)]), 3, 11, (2.6, 4.4), 5)
spp = siec(V([(28, 356), (34, 372), (35, 392), (34.5, 414), (34, 460)]), V([(50, 356), (50, 372), (50, 392), (49, 414), (47, 460)]), 3, 10, (2.4, 3.8), 9)
sj = siec(V([(66, 286), (78, 285), (90, 284), (102, 286), (116, 292)]), V([(64, 268), (78, 266), (92, 266), (106, 270), (122, 282)]), 3, 8, (2, 3.2), 4)
poswiata(*V(84, 252), 20, 11)
ZJ = [(118, 288), (131, 285), (140, 264), (141, 234), (139, 204), (137, 174), (133, 153), (112, 131), (84, 108), (66, 82), (60, 64), (59, 45)]
KJ = [(57, 266), (62, 256), (76, 250), (92, 251), (106, 262), (118, 278), (128, 287)]
# żyły powierzchni macicy
pov = []
for i, (y0, y1, dk) in enumerate([(343, 340, 11), (328, 322, 12), (311, 305, 13), (295, 288, 13), (279, 271, 14), (264, 252, 16)]):
    d0 = brzeg(y0) + 8
    n = 5
    q = [(d0 + (dk - d0) * k / n, y0 + (y1 - y0) * k / n + (1.6 if k % 2 else -1.6)) for k in range(n + 1)]
    pov.append((V(q), 2.9, 1.1))
    pov.append((V([q[2], (q[2][0] - 5, q[2][1] + 4), (q[2][0] - 11, q[2][1] + 5.5)]), 1.6, .8))
drzewo3(S, pov, 'ven', obrys=1.1, cien=.1, swiatlo=0)
drzewo3(S, [(V([(99 - 8 * i, 279), (97 - 8 * i, 290), (99 - 8 * i, 299)]), 1.9, 1) for i in range(5)], 'ven', obrys=1, cien=0, swiatlo=0)
zm = [(V([(44, 352), (62, 357), (84, 352), (108, 350), (130, 341), (146, 322), (154, 292), (158, 262), (161, 236)]), 6, 7.6),
      (V([(46, 362), (62, 367), (84, 365), (106, 362), (126, 354), (138, 339), (147, 321)]), 4.6, 5)]
drzewo3(S, sj + [(V(KJ), 3, 3.4)] + [(V(ZJ), 4.6, 6)], 'ven', obrys=1.25, jeden=True, tol=.18)
S.g('mask="url(#%s)"' % S.id('mp'))
drzewo3(S, zm + sp + spp, 'ven', obrys=1.25, jeden=True, tol=.18)
S.eg()
latka([(352.2, 219), (353, 232), (353, 246)], 8.6, 'ven')
S.path(lam(cr_pts([(350, 206), (351.2, 226), (350.8, 248)], 5)), stroke='bg', sw=1.8, sop=.5)
S.path('M%s %sL%s %sL%s %sL%s %sZ' % tuple(f(q) for p in ((245.5, 49), (252.5, 49), (252.5, 41.5), (245.5, 41.5)) for q in p), fill='ven')

# ================================================================ więzadło wieszadłowe jajnika: fałd otrzewnej z naczyniami
for T, s in STR:
    a = cr_pts(T([(130, 170), (131, 204), (133, 236), (131, 262), (122, 280), (112, 288), (106, 293)]), 8)
    b = cr_pts(T([(145, 170), (147, 204), (150, 238), (149, 268), (138, 291), (122, 303), (106, 306)]), 8)
    g = Polygon(a + b[::-1]).buffer(0)
    S.path(gd(g), fill='teal', fop=.2)
    S.path(lam(a) + lam(b), stroke='bg', sw=3.2, sop=.7)
    S.path(lam(a) + lam(b), stroke='teal', sw=1.7)

# ================================================================ znak przerwania (odcinek lędźwiowy skrócony)
fala = lambda y, x0=96, x1=288: [(x0 + k * (x1 - x0) / 60, y + 1.7 * math.sin((x0 + k * (x1 - x0) / 60) * .5)) for k in range(61)]
S.path(gd(Polygon(fala(76, 150, 280) + fala(84, 150, 280)[::-1]), .1), fill='bg')
for x0, x1 in ((160, 182.5), (193, 213)):
    S.path(lam(fala(76, x0, x1)) + lam(fala(84, x0, x1)), stroke='cc', sw=1.2)
if BEZ:
    zapiszT(S)
    sys.exit()
# ================================================================ podpisy
S.text(8, 20, 'Tętnice', 14, 700, fill='art')
S.text(8, 35, 'strona prawa', 11.5, 500, op=.8)
S.text(372, 20, 'Żyły', 14, 700, 'end', fill='ven')
S.text(372, 35, 'strona lewa', 11.5, 500, 'end', .8)
S.label(156, 28, ['żyła główna', 'dolna'], None, 'end')
odnosnik(S, [(152, 39), (167, 48)])
S.label(222, 24, 'aorta brzuszna')
odnosnik(S, [(219, 20), (207, 34)])
S.label(6, 62, ['tętnica', 'jajnikowa'])
odnosnik(S, [(66, 73), A(76, 112)])
S.label(6, 100, ['tętnica', 'biodrowa', 'wewnętrzna'])
odnosnik(S, [(11, 135), (11, 178), (31, 196)])
S.label(374, 66, 'żyła nerkowa lewa', None, 'end')
odnosnik(S, [(284, 55), (282, 45)])
S.label(374, 88, ['żyła jajnikowa', 'lewa'], None, 'end')
odnosnik(S, [(283, 84), (260, 89)])
S.text(374, 121, ['żyła biodrowa', 'wewnętrzna'], 12.5, 650, 'end', lh=13.5)
odnosnik(S, [(370, 139), (370, 186), (349.5, 202)])
S.label(82, 176, ['więzadło', 'wieszadłowe', 'jajnika'])
odnosnik(S, [(79, 187), A(134.5, 192)])
S.text(236, 167, ['widok od przodu,', 'więzadło szerokie', 'rozpostarte, blaszka', 'przednia zdjęta'], 11.5, 500, 'middle', .8)
S.label(6, 416, 'moczowód', 'ok. 2 cm od szyjki')
odnosnik(S, [(68, 411), (132, 381)])
for n, x, y, cel in ((1, 17, 300, A(153.3, 300)), (2, 66, 386, A(124, 357.5)), (3, 121, 324, A(43.5, 316)), (4, 127, 420, A(37, 420)), (5, 187, 364, (171, 345)), (6, 137, 220, A(63, 252.5)), (7, 111, 265, A(77, 283)),
                     (8, 262, 324, V(52, 318)), (9, 267, 420, V(45, 419)), (10, 300, 386, V(110, 361)), (11, 250, 221, V(68, 252.3))):
    odnosnik(S, [(x, y), cel], r=1.9)
    nr(S, x, y, n, r=8 if n < 10 else 8.6)
# legenda pod stronami, w kolejności drogi krwi
Y0 = 480
S.path('M10 465L370 465', stroke='cc', sw=1, sop=.28)
S.text(8, Y0 + 3, 'Tętnica maciczna', 13, 700, fill='art', halo=False)
for i, t in enumerate(['część zstępująca', 'część poprzeczna', 'część wstępująca', 'tętnica pochwowa', 'gałęzie maciczne (9–14)', 'gałąź jajowodowa', 'gałąź jajnikowa']):
    y = Y0 + 18.4 * (i + 1)
    S.num(17, y, i + 1, r=8, fill='hi')
    S.text(31, y + 4.3, t, 12.5, 650, halo=False)
y = Y0 + 18.4 * 8
S.ellipse(17, y, 13, 11, fill=S.ref('po'))
S.text(31, y + 4.3, 'zespolenia', 12.5, 650, halo=False)
XL = 188
S.text(XL, Y0 + 3, 'Odpływ żylny', 13, 700, fill='ven', halo=False)
y = Y0 + 18.4
for n, t, sub in ((8, 'splot żylny maciczny', []), (9, 'splot pochwowy', []), (10, 'żyły maciczne', ['do żyły biodrowej wewnętrznej']), (11, 'żyły krezki jajowodu', ['do żyły jajnikowej']), (0, 'żyła jajnikowa', ['lewa: do żyły nerkowej lewej', 'prawa: do żyły głównej dolnej'])):
    if n:
        S.num(XL + 9, y, n, r=8 if n < 10 else 8.6, fill='hi')
    else:
        S.path('M%s %sh14' % (XL + 2, f(y)), stroke='cc', sw=7)
        S.path('M%s %sh14' % (XL + 2, f(y)), stroke='ven', sw=4.6)
    S.text(XL + 24, y + 4.3, [(t, 12.5, 650, None)] + [(q, 11.5, 500, .8) for q in sub], 12.5, 650, halo=False)
    y += 18.2 + 13.8 * len(sub)
zapiszT(S)
