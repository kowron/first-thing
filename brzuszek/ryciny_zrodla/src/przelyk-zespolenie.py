import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T02_wspolne import *
S = Rys('przelyk-zespolenie', 620, 'Żyły przełyku od przodu: w górę do żył nieparzystych i żyły głównej górnej, w dół do żyły żołądkowej lewej i żyły wrotnej; poniżej przepływ prawidłowy i przy utrudnionym przepływie przez wątrobę')
X0 = 184
gl = lambda L__, t=.22: list(LineString(L__).simplify(t).coords)

# ================= KRĘGOSŁUP (tło) =================
KR = [42, 67, 92, 117, 142, 167, 192, 217, 243, 269, 296, 324, 352]      # C7, Th1 … Th12
S.ks('kr', 'M-26-9.4Q0-11.6 26-9.4Q22.5 0 26 9.4Q0 11.6-26 9.4Q-22.5 0-26-9.4Z')
S.g('style="opacity:.62"')
g = S.lingrad('krg', -27, 0, 27, 0, [(0, 'cc', .13), (.3, 'bg', .5), (.6, 'bg', .1), (1, 'cc', .16)], 'userSpaceOnUse')
D = ''
for i, y in enumerate(KR):
    k = .84 + .02 * i
    for z in (-1, 1):
        D += 'M%s %sq%s-4 %s-1.5q%s 4 %s 6.5q-%s-1-%s 1z'.replace('q-%s-1-%s 1z', 'q%s-1 %s 0z') % (f(X0 + z * 23 * k), f(y - 4), f(z * 8), f(z * 14), f(z * 3), f(-z * 1), f(-z * 7), f(-z * 13))
S.path(D, fill='bone', fop=.8, stroke='cc', sw=.8, sop=.22)
for i, y in enumerate(KR):
    k = .84 + .02 * i
    S.add('<g transform="translate(%s %s) scale(%s 1)">' % (f(X0), f(y), f(k)))
    S.uz('kr', fill='bone', stroke='cc', sw=.9, sop=.35)
    S.uz('kr', fill=g)
    S.eg()
S.eg()
S.path('M130 340H240V400H130Z', fill=S.lingrad('krw', 0, 345, 0, 392, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
S.path('M130 28H240V60H130Z', fill=S.lingrad('krv', 0, 34, 0, 56, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
# ================= PRZEŁYK =================
OS = [(192, 28), (192.5, 60), (190.5, 95), (187, 130), (184.5, 162), (184.5, 192), (187, 218), (192, 245), (198.5, 270), (205, 289), (212, 304), (223, 316), (238, 324), (246, 327)]
os_ = resample(cr_pts(OS, 14), 1.0)
sy = lambda y: s_at_y(os_, y)
WP = interp([(0, 21), (sy(150), 23), (sy(196), 25), (sy(238), 41), (sy(264), 39), (sy(293), 26), (sy(306), 25), (arclen(os_)[-1], 30)])
PRZ, pL, pP, pts_, SS = vtube(os_, lambda s, t: WP(s), 1.0)
TOT = SS[-1]


def loc(s, q):
    """punkt przełyku: s – długość od góry, q – ułamek szerokości od osi (− = prawa strona ciała, lewa rysunku)"""
    i = min(len(pts_) - 1, max(0, int(round(s))))
    a, b = pL[i], pP[i]
    if a[0] > b[0]:
        a, b = b, a
    return (pts_[i][0] + (b[0] - a[0]) * q, pts_[i][1] + (b[1] - a[1]) * q)


# żyły przełykowe do żył nieparzystych
prz_l = [(219, -8), (240, -9), (262, -10)]
rur = []
for y, dy in prz_l:
    a = loc(sy(y), -.5)
    c = loc(sy(y), -.235)
    rur.append(([c, a, ((a[0] + 154) / 2, y + dy * .45 + 1.6), (154, y + dy)], 1.7, 2.5, True))
rur2 = []
for y, dy in ((234, -5), (257, -7)):
    a = loc(sy(y), .5)
    c = loc(sy(y), .23)
    rur2.append(([c, a, ((a[0] + 235) / 2, y + dy * .4 + 1.4), (235, y + dy)], 1.7, 2.4, True))
for y, dy in ((150, -4), (172, -10)):
    a = loc(sy(y), -.5)
    rur.append(([loc(sy(y), -.2), a, ((a[0] + 150) / 2, y - 1), (149 if y > 160 else 146, y + dy)], 1.1, 2.3, True))
RL_, RP_ = rur, rur2
# ================= ŻYŁY NIEPARZYSTE, ŻYŁA GŁÓWNA GÓRNA =================
OBR = 1.4
npa = [(158, 372), (156, 335), (154, 295), (153, 250), (152.5, 205), (150.5, 172), (145, 153), (135, 146), (124, 152)]
npk = [(238, 356), (238, 322), (237.5, 290), (237, 262), (235, 238), (228, 220), (217, 207), (204, 199)]
# odcinek za przełykiem i aortą
S.g('style="opacity:1"')
drzewo3(S, [(npk, 3.6, 4.8)] + RP_, 'ven', obrys=OBR)
drzewo3(S, [([(176, 188), (164, 183), (152, 172)], 4.8, 5), (npa, 5.2, 9.6)] + RL_, 'ven', obrys=OBR)
S.eg()
# aorta – blada smuga
ao = vtube(cr_pts([(222, 128), (219, 160), (214, 200), (206, 245), (197, 285), (189, 330), (186, 372)], 10), lambda s, t: 21 - 3 * t)[0]
S.path(gd(ao), fill=S.lingrad('aog', 0, 128, 0, 372, [(0, 'art', 0), (.12, 'art', .24), (.85, 'art', .24), (1, 'art', 0)], 'userSpaceOnUse'))

S.path('M140 300H250V385H140Z', fill=S.lingrad('zp', 0, 300, 0, 366, [(0, 'bg', 0), (.4, 'bg', .7), (1, 'bg', 1)], 'userSpaceOnUse'))

# --- żołądek: dno, wpust, górna część krzywizny mniejszej
ZOL = cr_pts([(241, 309.5), (243, 301), (252, 291), (266, 284.5), (283, 283.5), (299, 291), (310, 307), (316, 332), (316, 362), (310, 394), (302, 424), (290, 446)], 10) + \
      cr_pts([(228, 446), (236, 424), (241, 400), (243, 376), (240, 356), (233, 341.5)], 10)
S.ks('zol', gd(Polygon(ZOL).buffer(0)))
CALE = gladz(PRZ.union(Polygon(ZOL).buffer(0)), 1.6)
bryla(S, 'zo', CALE, baza='soft', ton='musc', t0=.12, t1=.6, glebia=12, kontur=0, rzut=(2, 3), blask=.45, zostaw=True)
S.path(linia([(262, 300), (276, 340), (278, 385), (268, 430)]) + linia([(284, 292), (299, 330), (300, 372), (290, 415)]), stroke='musc', sw=5, sop=.2)
S.path(linia([(258, 303), (271, 340), (273, 385), (263, 430)]) + linia([(280, 295), (294, 330), (295, 372), (285, 415)]), stroke='bg', sw=4, sop=.35)
S.eg()
# --- bryła przełyku
S.ks('prz', gd(PRZ, .12))
S.wyt('prz')
S.uz('prz', fill=S.lingrad('prg', 232, 0, 250, 0, [(0, 'musc', .5), (1, 'musc', 0)], 'userSpaceOnUse'))
for q, k, w_, o in ((-.28, 'bg', 3.4, .5), (.36, 'art', 5, .16), (.44, 'cc', 3, .1)):
    S.path(lam([loc(s, q) for s in range(0, int(TOT) - 12, 6)]), stroke=k, sw=w_, sop=o)
S.path(''.join(lam([loc(s, q + .012 * math.sin(s / 17 + 9 * q)) for s in range(0, int(TOT) - 12, 7)]) for q in (-.38, -.14, .06, .2, .3)), stroke='art', sw=.8, sop=.3)
S.eg()
b_ = CALE.boundary.difference(box(170, 20, 215, 29.5)).difference(box(200, 440, 330, 460))
S.path(gd(b_, .15), stroke='cc', sw=1.9)
S.path(linia([(243, 311), (238.5, 322), (235.5, 333), (235, 342)]), stroke='cc', sw=1.1, sop=.55, dash='3 3')
# przekrój przełyku u góry
S.ellipse(192, 28, 10.4, 3.4, fill='bg')
S.ellipse(192, 28, 10.4, 3.4, fill='musc', fop=.4, stroke='cc', sw=1.5)
S.ellipse(192, 28.2, 5.6, 1.4, fill='cc', fop=.55)
S.path('M222 398H330V450H222Z', fill=S.lingrad('zw', 0, 402, 0, 442, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))
if not NAP:
    pass

# ================= PRZEPONA (przekrój) =================
pp = [(204, 309), (190, 302), (172, 290), (150, 271), (125, 256), (98, 250), (72, 254), (48, 266)]
pl = [(226, 297), (239, 287), (256, 275), (278, 268), (301, 272), (320, 286), (332, 308), (337, 336)]
for n_, P__, wf in (('dp', pp, interp([(0, 3), (.12, 9), (1, 8)])), ('dl', pl, interp([(0, 3), (.12, 8.5), (1, 7.5)]))):
    g_, p_ = pas_zm(P__, wf)
    miesien(S, n_, g_.union(Point(p_[0]).buffer(1.5)), rownolegle(p_, wf, (-.25, 0, .25)), kontur=1.7, t0=.2, t1=.6, op=.6, rzut=(1.2, 2.4))
S.path('M40 240H84V290H40Z', fill=S.lingrad('dw', 50, 0, 80, 0, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
S.path('M322 312H352V346H322Z', fill=S.lingrad('dv', 0, 314, 0, 337, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse'))

# ================= OKNO I SPLOTY =================
s0, s1 = sy(211), TOT - 16
oq = lambda s: .355 * min(1, max(.02, 1 - ((s0 + 9 - s) / 9) ** 2 if s < s0 + 9 else 1), max(.02, 1 - ((s - s1 + 9) / 9) ** 2 if s > s1 - 9 else 1)) + .02 * math.sin(s / 5.3) + .012 * math.sin(s / 2.9)
R_ = [s0 + (s1 - s0) * i / 60 for i in range(61)]
okno = Polygon([loc(s, -oq(s)) for s in R_] + [loc(s, oq(s)) for s in R_][::-1]).buffer(.6)
S.path(gd(okno.buffer(1.9), .12), fill='bg')
S.path(gd(okno.buffer(1.9), .12), fill='musc', fop=.75, stroke='cc', sw=1.1)
S.ks('ok', gd(okno, .12))
S.uz('ok', fill='bg')
S.uz('ok', fill='soft3', fop=.7)
# pole zespolenia
S.wyt('ok')
S.path('M170 236H262V340H170Z', fill=S.lingrad('zg', 0, 238, 0, 272, [(0, 'hi', 0), (1, 'hi', .95)], 'userSpaceOnUse'))
S.uz('ok', stroke='cc', sw=5, sop=.1, tr=(1.4, 1.8))
S.eg()
GZ = S.lingrad('gz', 0, 252, 0, 312, [(0, 'ven', 1), (1, 'mix', 1)], 'userSpaceOnUse')


def pasmo_z(q0, amp, fala, faza, a=None, b=None):
    a, b = a if a is not None else s0 + 3, b if b is not None else s1 - 1
    return [loc(s, q0 + amp * math.sin(s / fala + faza) + .4 * amp * math.sin(s / fala * 2.3 + faza * 2)) for s in [a + (b - a) * i / 46 for i in range(47)]]


SPL = [pasmo_z(-.235, .04, 4.7, .3), pasmo_z(-.09, .055, 5.6, 2.1), pasmo_z(.075, .055, 5.1, 4.2), pasmo_z(.23, .04, 4.3, 1.1)]
rnd = random.Random(4)
MOST = []
for a_, b_ in ((0, 1), (1, 2), (2, 3)):
    k = rnd.randint(1, 4)
    while k < 43:
        m = min(46, k + rnd.randint(3, 6))
        p0, p1 = SPL[a_][k], SPL[b_][m]
        if rnd.random() < .5:
            p0, p1 = SPL[b_][k], SPL[a_][m]
        MOST.append([p0, ((p0[0] + p1[0]) / 2 + rnd.uniform(-1.4, 1.4), (p0[1] + p1[1]) / 2 + rnd.uniform(-1, 1)), p1])
        k += rnd.randint(4, 7)


def zyly_z(L_, sw, kol, ob=.9, sop=.65):
    d = ''.join(lam(q, .15) for q in L_)
    S.path(d, stroke='cc', sw=round(sw + ob, 1), sop=sop)
    S.path(d, stroke=kol, sw=sw)


# żyły żołądka i wpustu
S.wyt('ok')
zyly_z([cr_pts(q, 4) for q in MOST], 1.1, GZ)
zyly_z(SPL, 2.1, GZ)
S.eg()
S.uz('ok', stroke='cc', sw=1, sop=.75)
# żyły przełykowe do żył nieparzystych
S.wyt('prz')
drzewo3(S, RL_ + RP_, 'ven', obrys=1.2, swiatlo=0, cien=0)
S.eg()
gor = [(122.5, 92), (122.5, 115), (122, 145), (121, 175), (119, 200)]
drzewo3(S, [([(265, 66), (232, 72), (192, 80), (152, 88), (124, 100)], 11, 12.5), ([(105, 30), (112, 48), (119, 68), (122.5, 95), (122.5, 112)], 11, 17), (gor, 17, 18), ([(196, 43.5), (205, 45), (213, 50)], 1.4, 2.2, True), ([(212, 26), (214, 40), (213.5, 56), (211, 76)], 4.6, 5.4)], 'ven', obrys=1.6, tol=.15)


# żyła tarczowa dolna
for d_, a_ in (('M256 52L275 48L279 74L256 78Z', ('zb', 272, 0, 256, 0)), ('M96 24H122V48H96Z', ('zc', 0, 34, 0, 48)), ('M102 176H138V222H102Z', ('zd', 0, 203, 0, 178)), ('M205 22H222V36H205Z', ('ze', 0, 26, 0, 36))):
    S.path(d_, fill=S.lingrad(*a_, [(0, 'bg', 1), (.15, 'bg', .9), (1, 'bg', 0)], 'userSpaceOnUse'))
# żyły przeponowe
drzewo3(S, [([(212, 311), (199, 316), (182, 310), (163, 297), (143, 280), (124, 269), (110, 264.5)], 1.7, 3), ([(196, 315.6), (187, 320), (177, 317)], 1.2, 1.6), ([(154, 289), (146, 290), (138, 286)], 1.2, 1.6)], 'ven', obrys=1.2, swiatlo=0)
S.path('M100 263L111.6 259.6L110.4 269.6Z', fill='ven', stroke='cc', sw=1)
# żyła żołądkowa lewa i żyła wrotna
zlw = [(230, 440), (234.5, 418), (236.5, 396), (235, 372), (231, 353), (224.5, 341), (216, 337), (208.5, 343), (205, 360), (201, 382), (195, 402), (185, 419), (174, 424)]
prw = [(190, 452), (182, 432), (168, 413), (149, 396), (131, 381), (113, 368.5)]
gal = [([(236, 330), (230, 333), (225, 340)], 1.6, 2.4), ([(224, 325), (220, 331), (218, 338)], 1.6, 2.6), ([(214, 317), (212, 327), (213, 339)], 1.5, 2.4)]
N = Nitki(S, 'mix')
N.n(1.3, *[q for q in ([(235, 372), (243, 374), (252, 372)], [(243, 374), (250, 380)], [(236, 398), (245, 402), (254, 400)], [(233, 356), (243, 356), (250, 351)], [(234, 420), (243, 425), (250, 424)])])
N.rys()
drzewo3(S, gal + [(zlw, 2.8, 5), (prw, 13, 13.5)], 'mix', obrys=1.6)
S.path('M174 424H206V462H174Z', fill=S.lingrad('pw', 0, 455, 0, 432, [(0, 'bg', 1), (.15, 'bg', .9), (1, 'bg', 0)], 'userSpaceOnUse'))
S.path('M222 420H237V446H222Z', fill=S.lingrad('zw2', 0, 442, 0, 424, [(0, 'bg', 1), (.15, 'bg', .9), (1, 'bg', 0)], 'userSpaceOnUse'))
# ================= WĄTROBA (skrawek) =================
WAT = cr_pts([(16, 330), (40, 322), (80, 320), (120, 322), (150, 326), (158, 332), (150, 346), (134, 360), (112, 374), (84, 385), (50, 392), (16, 394)], 10, True)
WG = Polygon(WAT).buffer(0)
S.ks('wt', gd(WG))
GW = [(0, 0), (.25, .25), (.7, 1), (1, 1)]
S.uz('wt', fill=S.lingrad('wt1', 0, 326, 0, 372, [(o, 'bg', a) for o, a in GW], 'userSpaceOnUse'))
S.uz('wt', fill=S.lingrad('wt2', 0, 326, 0, 372, [(o, 'soft', a) for o, a in GW], 'userSpaceOnUse'))
S.uz('wt', fill=S.lingrad('wt3', 0, 330, 0, 390, [(0, 'art', 0), (.45, 'art', .26), (1, 'art', .55)], 'userSpaceOnUse'))
S.wyt('wt')
dol = [q for q in cr_pts([(158, 332), (150, 346), (134, 360), (112, 374), (84, 385), (50, 392), (16, 394)], 10)]
for w_, o in ((26, .05), (17, .06), (9, .08)):
    S.path(lam(gl(dol[14:])), stroke='cc', sw=w_, sop=o)
S.eg()
S.path(lam(gl(dol[4:])), stroke=S.lingrad('wd', 0, 338, 0, 354, [(0, 'cc', 0), (1, 'cc', 1)], 'userSpaceOnUse'), sw=1.8)
S.path('M4 322H52V404H4Z', fill=S.lingrad('wx', 15, 0, 50, 0, [(0, 'bg', 1), (.1, 'bg', .95), (1, 'bg', 0)], 'userSpaceOnUse'))

# odcinek nieparzystej krótkiej za przełykiem
d = linia([(198.5, 196.2), (187, 191.6), (177, 188.4)])
S.path(d, stroke='bg', sw=6, sop=.35)
S.path(d, stroke='cc', sw=5, sop=.45, dash='4.5 6')
S.path(d, stroke='ven', sw=3.8, dash='4.5 6')
# kierunek krwi
for x, y, k, r in ((122, 124, 91, 4), (121.5, 168, 92, 4), (172, 84, 170, 3.4), (113, 50, 66, 3.2), (213.8, 55, 95, 2.4), (153, 232, -90, 2.6), (152.8, 206, -90, 2.8), (155, 288, -90, 2.4), (140.5, 148.5, 205, 2.8), (236.5, 262, -92, 2.4), (230, 223, -122, 2.4),
                   (235.8, 388, -91, 2.3), (204, 366, 98, 2.4), (199, 388, 106, 2.5), (176, 423.5, -128, 3.6), (143, 391.5, -141, 3.6)):
    grot(S, x, y, k, r)
if not NAP:
    zap3(S)
    sys.exit()

# ================= PODPISY =================
S.text(190, 14, 'widok od przodu', 11.5, 500, 'middle', op=.8)
S.text(6, 14, 'strona prawa', 11.5, 500, op=.8)
S.text(374, 14, 'strona lewa', 11.5, 500, 'end', .8)
S.rect(1.5, 207.5, 74, 32.5, 8, fill='hi', fop=.75)
podpis(S, 0, 98, ['ż. główna', 'górna'], None, (117, 108))
podpis(S, 0, 168, ['ż. nieparzysta'], None, (152, 194))
podpis(S, 0, 220, ['zespolenie', 'przełykowe'], None, (199, 274), 1)
podpis(S, 0, 298, ['żż. przeponowe'], ['do ż. głównej dolnej'], (134, 274.5))
S.text(88, 368, 'wątroba', 12.5, 650, 'middle')
podpis(S, 0, 424, ['ż. wrotna'], None, (152, 399))
podpis(S, 1, 40, ['ż. tarczowa dolna'], None, (214, 45))
podpis(S, 1, 104, ['przełyk'], None, (199, 112))
podpis(S, 1, 146, ['ż. nieparzysta', 'krótka'], None, (222.5, 212.8))
podpis(S, 1, 188, ['żż. przełykowe'], None, (224, 233))
podpis(S, 1, 216, ['sploty żylne'], ['w tkance', 'podśluzowej'], (201, 258))
S.label(374, 374, 'przepona', anchor='end')
odnosnik(S, [(343, 361), (334, 319)])
S.text(284, 352, 'żołądek', 12.5, 650, 'middle')
S.label(258, 440, ['ż. żołądkowa lewa'])
S.leader([(255, 434), (235, 409)])

# ================= DWA PORÓWNANIA =================
y0 = 460
S.path('M14 %sH366' % y0, stroke='cc', sw=1, sop=.3)


def strz(P_, w, kol, grot_=8.5):
    """gruba strzałka z jasną obwódką"""
    c = cr_pts(P_, 10)
    a, b = c[-3], c[-1]
    L = math.hypot(b[0] - a[0], b[1] - a[1])
    ux, uy = (b[0] - a[0]) / L, (b[1] - a[1]) / L
    d = linia(P_)
    e = 'M%s L%s L%s L%sZ' % (P((b[0] + ux * grot_, b[1] + uy * grot_)), P((b[0] - uy * grot_ * .72 - ux * 1.5, b[1] + ux * grot_ * .72 - uy * 1.5)), P((b[0], b[1])), P((b[0] + uy * grot_ * .72 - ux * 1.5, b[1] - ux * grot_ * .72 - uy * 1.5)))
    S.path(d, stroke='bg', sw=w + 2.6)
    S.path(e, fill='bg', stroke='bg', sw=2.6)
    S.path(d, stroke=kol, sw=w)
    S.path(e, fill=kol, stroke=kol, sw=.8)


def mini(x, y, chory):
    T = lambda P_: [(x + a, y + b) for a, b in P_]
    S.rect(x, y, 172, 128, 10, fill='soft3' if chory else 'soft2', fop=.35, stroke='cc', sw=1.1, sop=.35)
    # przepona
    d = linia(T([(103, 70), (88, 63), (70, 60), (50, 62), (34, 68)])) + linia(T([(128, 70), (142, 63), (156, 64), (166, 74)]))
    S.path(d, stroke='cc', sw=5)
    S.path(d, stroke='musc', sw=3)
    # przełyk i żołądek
    zo = W(T([(126, 84), (138, 77), (152, 81), (159, 96), (156, 112), (149, 123), (137, 122), (134, 108), (128, 98), (121, 93)]))
    pr = pas(T([(112, 7), (111, 30), (111.5, 55), (116, 73), (130, 89)]), 23, 17)
    g_ = gladz(zo.union(pr), 1.4)
    S.path(gd(g_), fill='bg')
    S.path(gd(g_), fill='soft')
    S.path(gd(g_), fill='musc', fop=.34, stroke='cc', sw=1.5)
    # żyły
    k = 1.7 if chory else 1
    vw = T([(103, 125), (95, 113), (79, 101), (59, 91), (44, 84)])
    vz = T([(96, 114), (104, 105), (109, 95), (114, 84)])
    naz = T([(85, 80), (85, 58), (84, 38), (79, 25), (68, 20), (54, 24)])
    drzewo3(S, [(vw, 8.4, 7.8), (vz, 2.9 * k, 2.4 * k)], 'mix', obrys=1.3)
    wt = W(T([(9, 84), (24, 74), (48, 72), (64, 78), (61, 90), (46, 101), (24, 107), (10, 102)]))
    S.path(gd(wt), fill='bg')
    S.path(gd(wt), fill='cc' if chory else 'art', fop=.2 if chory else .36, stroke='cc', sw=1.5)
    drzewo3(S, [(naz, 2.6 * (1.5 if chory else 1), 4.6 * (1.3 if chory else 1))] + [(T([(105, yy_), (94, yy_ - 2), (84.6, b)]), 1.5 * k, 1.8 * k, True) for yy_, b in ((44, 35), (60, 51))], 'ven', obrys=1.3)
    drzewo3(S, [(T([(52, 6), (52, 20), (51.5, 38)]), 10, 10)], 'ven', obrys=1.3)
    S.path('M%s %sh20v14h-20Z' % (f(x + 42), f(y + 34)), fill='bg')
    S.path('M%s %sh20v14h-20Z' % (f(x + 42), f(y + 34)), fill='soft3' if chory else 'soft2', fop=.35)
    S.path('M%s %sh11l-5.5 9Z' % (f(x + 46), f(y + 33.6)), fill='ven', stroke='cc', sw=1)
    gr = S.lingrad('mz' + ('c' if chory else ''), 0, y + 42, 0, y + 78, [(0, 'ven', 1), (1, 'mix', 1)], 'userSpaceOnUse')
    osx = lambda s: 111 + max(0, s - 52) ** 1.25 * .1
    if chory:       # żylaki: grube, kręte
        dane = [(1, 3.2, 7.4, 4.0, 3), (-5.4, 2.2, 6.2, 0, 4.2), (5.2, 2.2, 6.9, 2.2, 4.4)]
        zak = (23, 86)
    else:
        dane = [(-4, 1.1, 4.6, 0, 1.15), (0, 1.4, 4.1, 2, 1.15), (4, 1.1, 5, 4, 1.15)]
        zak = (30, 82)
    for a, am, fa, ph, w_ in dane:
        q_ = T([(osx(s) + a * (1 if s < 74 else .5) + am * math.sin(s / fa * 1.6 + ph), s) for s in [zak[0] + (zak[1] - zak[0]) * i / 26 for i in range(27)]])
        if chory:       # nierówna szerokość: bańkowate poszerzenia
            c_ = cr_pts(q_, 4)
            wf = lambda s, t_: w_ * (.92 + .34 * math.sin(s / 2.7 + ph * 3) + .16 * math.sin(s / 6.1 + ph))
            S.path(gd(vtube(c_, lambda s, t_: wf(s, t_) + 2)[0].union(Point(c_[0]).buffer(w_ * .7)).union(Point(c_[-1]).buffer(w_ * .7)), .12), fill='cc', fop=.92)
            S.path(gd(vtube(c_, wf)[0].union(Point(c_[0]).buffer(w_ * .45)).union(Point(c_[-1]).buffer(w_ * .45)), .12), fill=gr)
            S.path(linia(q_), stroke='bg', sw=.9, sop=.5, dash='4 5', attrs='transform="translate(-.9 -.5)"')
            continue
        d = linia(q_)
        S.path(d, stroke='cc', sw=round(w_ + 1.4, 1), sop=.9)
        S.path(d, stroke=gr, sw=w_)
    # kierunek krwi
    if chory:
        strz(T([(82, 94), (90, 88), (95, 78)]), 4.4, 'mix')
        strz(T([(69, 52), (69.5, 36)]), 4.4, 'ven')
        przeszkoda(x + 61, y + 92)
        S.text(x + 129, y + 34, 'żylaki', 12.5, 650)
        S.leader([(x + 126, y + 30), (x + 116.5, y + 39)])
    else:
        strz(T([(95, 80), (91, 88), (84, 93)]), 3.2, 'mix', 7)
        strz(T([(69, 50), (69.5, 38)]), 3.2, 'ven', 7)
        grot(S, x + 72, y + 97, -153, 2.8)
    S.text(x + 32, y + 93, 'wątroba', 11.5, 600, 'middle')


def przeszkoda(x, y, r=6.5):
    S.circle(x, y, r, fill='bg', stroke='art', sw=2)
    k = r * .42
    S.path('M%s %sL%s %sM%s %sL%s %s' % (f(x - k), f(y - k), f(x + k), f(y + k), f(x + k), f(y - k), f(x - k), f(y + k)), stroke='art', sw=2.4)


yp = y0 + 45
S.text(14, y0 + 18, ['prawidłowo'], 12.5, 700)
S.text(14, y0 + 33, 'zespolenie niewielkie', 11.5, 500, op=.85)
S.text(196, y0 + 18, ['przepływ przez wątrobę', 'utrudniony'], 12.5, 700)
mini(12, yp, False)
mini(196, yp, True)
y = yp + 148
S.text(14, y, 'krew omija wątrobę:', 12.5, 700)
S.text(14, y + 16, ['ż. wrotna → ż. żołądkowa lewa → żż. przełykowe', '→ żż. nieparzyste → ż. główna górna'], 11.5, 500, op=.9, lh=15)
S.h = y + 42
zap3(S)
