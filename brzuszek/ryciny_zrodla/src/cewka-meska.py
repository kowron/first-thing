# Rycina cewka-meska: cewka męska rozprostowana i rozcięta od przodu – części, trzy zwężenia, trzy rozszerzenia.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 656
X = 172                     # oś cewki
S = Svg('cewka-meska', H, 'Cewka moczowa męska rozprostowana i rozcięta od przodu: trzy części, trzy zwężenia i trzy rozszerzenia')
BEZ = '--bez' in sys.argv
Y0, Y1, Y2, YB, Y3 = 80, 185, 257, 408, 566   # ujście wewn., koniec sterczowej, koniec błoniastej, skrót, ujście zewn.
YP = 228                    # dolny brzeg przepony


def M(pts, z=1):
    """punkty (dx, y) względem osi -> współrzędne; z=-1 lustro"""
    return [(X + z * a, b) for a, b in pts]


# ------------------------------------------------------------------ światło: połowa szerokości w funkcji y (30 px = 1 cm)
PROF = [(66, 13), (74, 8), (80, 7), (87, 7.8), (100, 12.5), (116, 17), (132, 18), (150, 16.6), (168, 10.5), (182, 6.2), (192, 5), (222, 5),
        (232, 5.8), (246, 7), (258, 8.4), (272, 13), (286, 18), (300, 19.5), (314, 18.4), (330, 14.2), (346, 11.6), (362, 11), (400, 11), (470, 11), (492, 11.2),
        (508, 13), (524, 15.7), (536, 16), (548, 13.2), (557, 9), (563, 7.5), (567, 7.5)]


def w(y):
    P_ = PROF
    if y <= P_[0][0]:
        return P_[0][1]
    for (a, wa), (b, wb) in zip(P_, P_[1:]):
        if a <= y <= b:
            t = (y - a) / (b - a)
            t = t * t * (3 - 2 * t) * .5 + t * .5
            return wa + (wb - wa) * t
    return P_[-1][1]


def brzeg(y0, y1, z, k=1.0, d=0.0, n=7):
    ys = [y0 + (y1 - y0) * i / max(1, round((y1 - y0) / n)) for i in range(max(1, round((y1 - y0) / n)) + 1)]
    return [(X + z * (w(y) * k + d), y) for y in ys]


def pas(y0, y1, d=0.0):
    """wielokąt światła (poszerzony o d) między y0 i y1"""
    a, b = brzeg(y0, y1, -1, d=d), brzeg(y0, y1, 1, d=d)
    q = smooth(b[::-1], False)
    return smooth(a, False) + 'L' + q[1:] + 'Z'


# ================================================================== tło: prącie (skóra, ciała jamiste) i gałęzie kości
S.ellipse(X, 196, 118, 178, fill=S.radgrad('tlo', .5, .5, .5, [(0, 'soft3', .8), (.55, 'soft3', .62), (1, 'soft3', 0)]))
for k, z in enumerate((-1, 1)):
    tluszcz(S, Polygon(M([(62, 100), (78, 110), (80, 168), (62, 180), (40, 184), (56, 150)], z)).buffer(-1), r=4.4, seed=5 + k, op=.42)
    tluszcz(S, Polygon(M([(30, 236), (64, 238), (58, 262), (47, 286), (44, 262)], z)).buffer(-.5), r=3.6, seed=8 + k, op=.42)
# skóra
sk = [(58, 318), (55, 345), (52, 380), (51, 420), (51, 470), (49, 494), (44, 504)]
dsk = smooth(M(sk, -1), False) + 'L' + smooth(M(sk[::-1]), False)[1:] + 'Z'
S.path(dsk, fill=S.lingrad('sk', 0, 318, 0, 372, [(0, 'soft', 0), (1, 'soft', .95)], 'userSpaceOnUse'))
for z in (-1, 1):
    S.path(smooth(M(sk, z), False), stroke=S.lingrad('skk%d' % (z > 0), 0, 322, 0, 380, [(0, 'cc', 0), (1, 'cc', .55)], 'userSpaceOnUse'), sw=1.4)
# gałęzie dolne kości łonowych (blade)
for i, z in enumerate((-1, 1)):
    kg = M([(61, 184), (70, 176), (80, 184), (86, 204), (87, 226), (80, 238), (71, 233), (65, 212)], z)
    d = d_zam(kg)
    S.g('style="opacity:.75"')
    S.path(d, fill='bone')
    gabczasta(S, wielokat(kg).buffer(-2.5), r=1.6, op=.3, seed=3 + i, gest=.9)
    S.path(d, stroke='cc', sw=1.2, sop=.6)
    S.eg()
# ciała jamiste: odnoga od gałęzi kości, potem wzdłuż ciała gąbczastego
for i, z in enumerate((-1, 1)):
    cjp = M([(72, 226), (82, 222), (87, 236), (83, 262), (73, 290), (61, 318), (52, 346), (48, 380), (47, 430), (47, 476), (42, 494), (31, 498), (24, 486), (23, 440), (23, 390), (27, 352), (35, 322), (46, 296), (58, 266), (66, 244)], z)
    d = d_zam(cjp)
    S.path(d, fill='bg')
    S.g('style="opacity:.62"')
    bryla(S, d, 'cj%d' % i, fill='soft4', cien='mix', moc=.4, kontur=0, rzut=0)
    gabczasta(S, wielokat(cjp).buffer(-3), r=2.2, kolor='mix', op=.42, seed=20 + i, gest=.36)
    S.path(d, stroke='cc', sw=1.3, sop=.75)
    S.eg()

# ================================================================== ciało gąbczaste: opuszka -> trzon -> żołądź
# wolna ściana odcinka podprzeponowego
S.path(pas(YP - 2, Y2 + 8, 8), fill='bg')
S.path(pas(YP - 2, Y2 + 8, 8), fill='musc', fop=.7)
for z in (-1, 1):
    S.path(smooth(brzeg(YP + 1, Y2 + 4, z, d=8), False), stroke='cc', sw=1.6)
for z in (-1, 1):
    for yy in (233, 237, 241, 245, 249):
        S.path('M%s %sl%s .8' % (f(X + z * (w(yy) + 4.6)), f(yy), f(z * 2.8)), stroke='cc', sw=.8, sop=.45)
op_l = [(9, 252), (17, 243), (29, 246), (38, 262), (41, 284), (38, 308), (32, 332), (26.5, 356), (24.5, 384), (24, 440), (24, 474), (25, 490)]
zol = [(28, 497), (42, 496), (50, 502), (50.5, 514), (46, 530), (37, 548), (25, 561), (13, 567), (5, 568.4)]
cgp = op_l + zol
dcg = smooth(M(cgp, -1) + M(cgp[::-1]), True, .5)
S.path(dcg, fill='cc', fop=.09, attrs='transform="translate(2.4 3)"')
bryla(S, dcg, 'cg', fill='soft4', cien='mix', moc=.36, kontur=0, rzut=0, lx=.3, ly=.3, r=.8)
pcg = Polygon(M(cgp, -1) + M(cgp[::-1])).buffer(0)
swiat = Polygon(brzeg(240, 567, -1, d=5) + brzeg(240, 567, 1, d=5)[::-1]).buffer(0)
gabczasta(S, pcg.buffer(-2.4).difference(swiat), r=1.9, kolor='mix', op=.5, seed=7, gest=.66)
# rąbek żołędzi: rowek zażołędny
for z in (-1, 1):
    S.path(smooth(M([(23, 487), (33, 491), (44, 491), (52, 497)], z), False), stroke='cc', sw=3.4, sop=.1)
S.path(dcg, stroke='cc', sw=2)

# ================================================================== przepona moczowo-płciowa
for i, z in enumerate((-1, 1)):
    pp = M([(6, 187), (22, 189), (42, 189), (60, 184), (66, 190), (69, 208), (72, 228), (68, 234), (48, 231), (24, 227), (6, 229)], z)
    d = d_zam(pp)
    bryla(S, d, 'pm%d' % i, fill='musc', cien='musc', moc=.55, kontur=0, rzut=.08)
    wlokna(S, M([(16, 191), (42, 191), (63, 187)], z), M([(16, 225), (46, 228), (70, 231)], z), 8, .06, .94, op=.34, seed=4 + i)
    S.path(d, stroke='cc', sw=1.7)
    # zwieracz zewnętrzny: okrężne pasma tuż przy cewce, sięgające na wierzchołek gruczołu
    zz = M([(7, 182), (13, 178), (18.5, 186), (20, 207), (17.5, 226), (12, 231), (7, 229)], z)
    d = d_zam(zz)
    S.path(d, fill='bg'); S.path(d, fill='musc', fop=.82)
    peczki(S, wielokat(zz).buffer(-.6), lambda x, y: 1.57, n=26, L=5, w=1.3, op=.5, seed=9 + i, odst=4)
    S.path(d, stroke='cc', sw=1.3)

# ================================================================== pęcherz: ściana z dnem
zew = [(92, 14), (88, 30), (76, 48), (57, 64), (38, 75), (24, 83), (17, 93), (12, 100)]
wew = [(77, 14), (72, 28), (60, 42), (43, 54), (26, 62), (14, 68), (8, 75), (7, 82)]
dzew = smooth(M(zew, -1), False) + 'L' + smooth(M(zew[::-1]), False)[1:] + 'Z'
dwew = smooth(M(wew, -1), False) + 'L' + smooth(M(wew[::-1]), False)[1:] + 'Z'

# gruczoł krokowy (pod szyją pęcherza)
gk = [(12, 90), (24, 80), (38, 72), (50, 69.5), (59, 76), (63, 94), (61, 118), (54, 143), (41, 164), (25, 180), (13, 187), (6, 189)]
dgk = smooth(M(gk, -1) + M(gk[::-1]), True, .5)
bryla(S, dgk, 'gk', fill='soft4', cien='mix', moc=.42, kontur=0)
pgk = Polygon(M(gk, -1) + M(gk[::-1])).buffer(0)
swg = Polygon(brzeg(76, 190, -1, d=6) + brzeg(76, 190, 1, d=6)[::-1]).buffer(0)
zraziki(S, pgk.buffer(-3).difference(swg), 54, 4.4, 'mix', .5, seed=5, sw=1)
# przewodziki zbiegające do cewki
D = ''
for z in (-1, 1):
    for a, b in (((44, 108), (22, 118)), ((47, 128), (22, 131)), ((41, 150), (20, 145)), ((30, 165), (17, 157))):
        D += d_otw(M([a, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2.4), b], z))
S.path(D, stroke='bg', sw=2.6, sop=.55)
S.path(D, stroke='mix', sw=1, sop=.75)
S.path(dgk, stroke='cc', sw=2)

S.path(dzew, fill='bg')
S.path(dzew, fill='musc')
S.path(dzew, fill=S.lingrad('pz', X - 90, 0, X + 90, 0, [(0, 'bg', .28), (.35, 'bg', 0), (.7, 'musc', .2), (1, 'cc', .16)], 'userSpaceOnUse'))
for i, z in enumerate((-1, 1)):
    A, B = M([(89, 16), (84, 32), (72, 48), (54, 62), (36, 72)], z), M([(79, 16), (74, 28), (63, 41), (46, 53), (28, 62)], z)
    wlokna(S, cr_pts(A), cr_pts(B), 4, .1, .9, op=.34, seed=12 + i)
    # zwieracz wewnętrzny: przekrojone okrężne pęczki przy ujściu
    zw = M([(9, 72), (18, 67), (26, 71), (24, 82), (17, 93), (10, 98), (8.4, 86)], z)
    d = d_zam(zw)
    S.path(d, fill='bg'); S.path(d, fill='musc', fop=.82)
    kropki(S, wielokat(zw).buffer(-1.4), 20, 1.05, 'cc', .42, 5 + i)
    S.path(d, stroke='cc', sw=1.1, sop=.85)
for z in (-1, 1):
    S.path(smooth(M(zew[:6], z), False), stroke='cc', sw=2)
# wnętrze pęcherza: tylna ściana z końcem trójkąta
S.path(dwew, fill='bg'); S.path(dwew, fill='soft')
S.path(dwew, fill=S.radgrad('wp', X, 34, 78, [(0, 'musc', .1), (.6, 'musc', .22), (1, 'musc', .5)], units='userSpaceOnUse'))
S.add('<g %s>' % S.clip('wpc', dwew))
troj = smooth(M([(-52, 8), (-26, 40), (-9, 66), (0, 80), (9, 66), (26, 40), (52, 8)]), False) + 'Z'
S.path(troj, fill='bg', fop=.42)
S.path(smooth(M([(-52, 8), (-26, 40), (-9, 66), (-5, 80)]), False), stroke='musc', sw=1.1, sop=.55)
S.path(smooth(M([(52, 8), (26, 40), (9, 66), (5, 80)]), False), stroke='musc', sw=1.1, sop=.55)
D = ''
for z in (-1, 1):
    for q in ([(66, 24), (54, 32), (48, 28)], [(56, 42), (45, 44), (38, 38)], [(38, 54), (31, 52), (26, 53)]):
        D += d_otw(M(q, z))
S.path(D, stroke='musc', sw=1.2, sop=.5)
S.eg()
for z in (-1, 1):
    S.path(smooth(M(wew, z), False), stroke='bg', sw=3.4)
    S.path(smooth(M(wew, z), False), stroke='soft', sw=2.6)
    S.path(smooth(M(wew, z), False), stroke='cc', sw=1.2, sop=.85)

# ================================================================== cewka: ściana w kolorze części, światło, tylna ściana
KOL = [(81, Y1, 'mix'), (Y1, Y2, 'teal'), (Y2, Y3, 'oth')]
S.path(pas(81, Y3, 4.3), fill='cc', fop=.8)
for a, b, k in KOL:
    S.path(pas(a, b, 3.4), fill='bg')
    S.path(pas(a, b, 3.4), fill=k)
dsw = pas(81, Y3)
S.path(dsw, fill='bg'); S.path(dsw, fill='soft')
S.path(dsw, fill='musc', fop=.2)
S.add('<g %s>' % S.clip('sw', dsw))
# rynna: cień pod lewym brzegiem, światło po prawej
S.path(smooth(brzeg(81, Y3, -1), False), stroke='musc', sw=9, sop=.34)
S.path(smooth(brzeg(81, Y3, -1), False), stroke='cc', sw=4.5, sop=.16)
S.path(smooth(brzeg(81, Y3, 1, d=-2.2), False), stroke='bg', sw=3.4, sop=.5)
# podłużne fałdy
rnd = random.Random(3)
D = ''
for k in (-.72, -.42, -.12, .2, .5, .76):
    y = 196 + rnd.uniform(0, 8)
    while y < 556:
        L_ = rnd.uniform(16, 38)
        if not (393 < y + L_ and y < 424):
            q = [(X + w(yy) * k, yy) for yy in (y, y + L_ / 3, y + 2 * L_ / 3, y + L_)]
            D += d_otw(q)
        y += L_ + rnd.uniform(5, 11)
S.path(D, stroke='musc', sw=1, sop=.62)
D = ''
for k in (-.74, -.52, .54, .78):
    D += d_otw([(X + w(yy) * k, yy) for yy in (92, 104, 118)]) + d_otw([(X + w(yy) * k, yy) for yy in (150, 162, 176)])
S.path(D, stroke='musc', sw=.9, sop=.5)
# zatoki cewki: drobne, otwarte ku ujściu zewnętrznemu
for dx, y in ((-4.5, 352), (4, 366), (-2, 384), (2.4, 432), (-5, 446), (1, 462), (-4.5, 480), (4.6, 492)):
    S.path('M%s %sq2 -4.6 4 0' % (f(X + dx - 2), f(y)), stroke='cc', sw=1, sop=.75)
S.eg()
# grzebień i wzgórek nasienny
grz = [(0, 66), (-1.6, 76), (-1.3, 94), (-2.4, 112), (-5.6, 122), (-6.4, 131), (-5.2, 141), (-2.2, 151), (-1.4, 168), (-1, 186), (0, 200), (1, 186), (1.4, 168), (2.2, 151), (5.2, 141), (6.4, 131), (5.6, 122), (2.4, 112), (1.3, 94), (1.6, 76)]
dgr = smooth(M(grz), True, .5)
S.path(dgr, fill='cc', fop=.16, attrs='transform="translate(1.5 1.6)"')
S.path(dgr, fill='bg'); S.path(dgr, fill='soft3')
S.path(dgr, fill=S.lingrad('grz', X - 6, 0, X + 6, 0, [(0, 'bg', .6), (.45, 'musc', .1), (1, 'musc', .6)], 'userSpaceOnUse'))
S.path(dgr, stroke='cc', sw=1.1)
S.path('M%s 126.5q-1.5 4 0 8.4q1.5 -4.4 0 -8.4Z' % f(X), fill='cc')                      # łagiewka
for z in (-1, 1):
    S.circle(X + z * 3.5, 136.4, 1.1, fill='cc')                                           # przewody wytryskowe
    for a, b in ((11.5, 116), (13.5, 124), (12.2, 132), (13.4, 140), (10.8, 146), (9.6, 122), (9.4, 139)):
        S.circle(X + z * a, b, .7, fill='mix')                                             # otworki gruczołu krokowego
    S.circle(X + z * 6.6, 314, 1.5, fill='cc')                        # gruczoły opuszkowo-cewkowe
for z in (-1, 1):
    S.path(smooth(brzeg(80, Y3, z), False), stroke='cc', sw=1.1, sop=.9)

# ================================================================== skrót długości
fal = lambda y: [(X - 60, y + 3), (X - 40, y - 3), (X - 20, y + 3), (X, y - 3), (X + 20, y + 3), (X + 40, y - 3), (X + 60, y + 3)]
S.path(smooth(fal(YB - 5), False) + 'L' + smooth(fal(YB + 5)[::-1], False)[1:] + 'Z', fill='bg')
for dy in (-5, 5):
    S.path(smooth(fal(YB + dy), False), stroke='cc', sw=1.3, sop=.8)
wygas(S, 'wg', 60, 0, 236, 44, 0, 17, 0, 42, a0=1, a1=0)

if BEZ:
    zapisz2(S, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'robocze', S.fid + '.svg'))
    sys.exit()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_O1_meska_napisy.py'), encoding='utf-8').read())
zapisz2(S)
