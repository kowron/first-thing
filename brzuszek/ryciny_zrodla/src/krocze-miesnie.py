import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _R15kg_wspolne import *
FINAL, NAP = 'final' in sys.argv, 'bez' not in sys.argv
H = 768
S = Rys('krocze-miesnie', H, 'Mięśnie krocza od dołu: warstwa powierzchowna u mężczyzny i u kobiety oraz przepona moczowo-płciowa')
CX = 190
G_ = 1.0          # mnożnik grubości linii (małe panele rysowane w skali)


def X(P_, zn=1):
    """(odległość od linii pośrodkowej, y) -> rysunek; zn=-1 lewa strona rysunku"""
    return [(CX + zn * d, y) for d, y in P_]


def sym(P_):
    return pol(X(P_, 1) + X(P_, -1)[::-1])


def M(name, g, lin=(), **k):
    k['kontur'] = round(k.get('kontur', 1.6) * G_, 2)
    k['sw'] = round(k.get('sw', .9) * (1 + (G_ - 1) * .7), 2)
    mies(S, name, g, lin, **k)


# ================================================================== elementy
def dno(k, W_, tyl):
    """głąb rombu: dźwigacz odbytu schodzący lejkiem do odbytu"""
    g = sym([(0, W_[0][1])] + C(W_) + tyl)
    S.ks('dno' + k, gd(g))
    S.uz('dno' + k, fill='bg')
    S.uz('dno' + k, fill='musc', fop=.5)
    S.wyt('dno' + k)
    for zn in (1, -1):
        ze = X(C([(60, 205), (104, 226), (108, 252), (80, 290), (46, 328), (12, 350)]), zn)
        we = X(C([(8, 226), (22, 246), (25, 264), (20, 284), (10, 300), (4, 318)]), zn)
        smugi(S, poprzek(ze, we, 19, .06 * zn), op=.42, jasne=.34)
    S.uz('dno' + k, fill=S.radgrad('dg' + k, CX, 262, 118, [(0, 'cc', .16), (.3, 'cc', .2), (.55, 'cc', .4), (1, 'cc', .72)], units='userSpaceOnUse'))
    S.eg()
    if k != 'a':
        S.path(gd(g.buffer(1.5)), fill=S.radgrad('dw' + k, CX, 150, 172, [(0, 'bg', 0), (.7, 'bg', 0), (1, 'bg', 1)], units='userSpaceOnUse'))


def kosci(k, W_, Z_, guz):
    for zn in (1, -1):
        obr = [(2.6, Z_[0][1] + 1), (2.6, W_[0][1])] if W_[0][0] > 2.6 else []
        g = pol(X(obr + C(W_) + C(guz) + C(Z_)[::-1], zn))
        nm = 'ko%s%d' % (k, zn + 1)
        S.ks(nm, gd(g))
        S.uz(nm, fill='cc', tr=(1.6, 2.8), fop=.2)
        S.uz(nm, fill='bg')
        S.uz(nm, fill='bone')
        S.uz(nm, fill=S.lingrad(nm + 'G', .1, 0, .9, 1, [(0, 'yel', .02), (1, 'yel', .3)]))
        S.wyt(nm)
        S.uz(nm, stroke='cc', sw=15, sop=.08, tr=(-3, -4))
        S.uz(nm, stroke='bg', sw=8, sop=.5, tr=(2.4, 3))
        # guz kulszowy: chropowate pole przyczepów, granica od gałęzi
        gx, gy = guz[len(guz) // 2]
        kr = [(gx - 24, gy - 26), (gx - 12, gy - 37), (gx + 4, gy - 38), (gx + 18, gy - 30)]
        S.path(rd(X(C(kr), zn)), stroke='cc', sw=round(1 * G_, 2), sop=.22)
        kropki(S, pol(X([(gx - 14, gy - 28), (gx + 10, gy - 30), (gx + 14, gy - 12), (gx, gy - 6), (gx - 14, gy - 10)], zn)), 16, 1, op=.24, seed=5 + zn)
        S.eg()
        S.uz(nm, stroke='cc', sw=round(1.8 * G_, 2))


def spojenie(y0, y1):
    g = W(X([(-3.4, y0), (0, y0 + 2), (3.4, y0), (3, (y0 + y1) / 2), (4.4, y1), (0, y1 + 2), (-4.4, y1), (-3, (y0 + y1) / 2)]))
    S.path(gd(g), fill='bg'); S.path(gd(g), fill='soft4', stroke='cc', sw=round(1.4 * G_, 2))
    lk = pas(X([(-19, y1 - 1), (0, y1 + 5.6), (19, y1 - 1)]), 5)
    S.path(gd(lk), fill='bg', stroke='cc', sw=round(1.3 * G_, 2)); S.path(gd(lk), fill='bone', fop=.7)


def zwieracz(k, ay=262):
    """zwieracz zewnętrzny odbytu: owal z włóknami, z przodu i z tyłu zbiegający się w pośrodku"""
    ob = [(0, 212), (6, 219), (17, 234), (25, 251), (26, 270), (19, 290), (9, 304), (3, 314), (0, 318)]
    g = sym(C(ob))
    lin = []
    for q in (.9, .78, .66, .54, .43):
        for zn in (1, -1):
            lin.append(X([(d * q, ay + (y - ay) * (.42 + .58 * q)) for d, y in C(ob)], zn))
    M('zw' + k, g, lin, krycie=.8, t1=.5, rzut=(2, 3.4), rzut_op=.3, glebia=7)
    s = elipsa(CX, ay, 9.6, 15.5)
    S.path(gd(s), fill='bg'); S.path(gd(s), fill='soft', stroke='cc', sw=round(1.1 * G_, 2))
    S.path(gd(s), fill=S.radgrad('od' + k, CX, ay, 15, [(0, 'cc', .5), (.5, 'musc', .4), (1, 'musc', .08)], units='userSpaceOnUse'))
    D = ''
    for i in range(12):
        a = 2 * math.pi * (i + .5) / 12
        D += 'M%s %sL%s %s' % (f(CX + 3 * math.cos(a)), f(ay + 7.4 * math.sin(a)), f(CX + 7.6 * math.cos(a)), f(ay + 12.6 * math.sin(a)))
    S.path(D, stroke='cc', sw=.9, sop=.45)
    S.path('M%s %sq1.8 7.5 0 15q-1.8-7.5 0-15' % (f(CX), f(ay - 7.5)), fill='cc', stroke='cc', sw=1.4)


def wezel(y=210):
    """środek ścięgnisty krocza: jasny węzeł, do którego wchodzą włókna"""
    g = W(X([(-12, y), (-4.4, y - 5.5), (0, y - 11), (4.4, y - 5.5), (12, y), (5, y + 4.6), (0, y + 11), (-5, y + 4.6)]))
    S.path(gd(g), fill='cc', fop=.28, attrs='transform="translate(1.2 2)"')
    S.path(gd(g), fill='bg'); S.path(gd(g), fill='hi', fop=.75, stroke='cc', sw=round(1.4 * G_, 2))
    S.path('M%s %sl10 7M%s %sl10-7M%s %sv11' % (f(CX - 5), f(y - 3.4), f(CX - 5), f(y + 3.6), f(CX), f(y - 6)), stroke='cc', sw=.8, sop=.45)


def ogon(k):
    """kość guziczna, więzadło odbytowo-guziczne, więzadła krzyżowo-guzowe"""
    for zn in (1, -1):
        A_, B_ = C([(84, 243), (62, 283), (36, 318), (8, 344)]), C([(116, 254), (84, 298), (52, 334), (24, 364)])
        g = pol(X(A_ + B_[::-1], zn))
        M('kg%s%d' % (k, zn + 1), g, [X(l, zn) for l in miedzy(A_, B_, 6)], kol='bone', krycie=.9, ton='yel', t0=.02, t1=.28, op=.24, jasne=.5)
    wo = sym([(3, 304), (3.6, 316), (6, 332)])
    S.path(gd(wo), fill='bg', stroke='cc', sw=1.3); S.path(gd(wo), fill='bone', fop=.7)
    ks = sym(C([(0, 326), (5, 326.6), (8.6, 332), (9, 339), (15, 344), (17, 352), (24, 357), (30, 370), (31, 384)]) + [(0, 384)])
    bryla(S, 'gz' + k, ks, baza='bone', ton='yel', t0=.02, t1=.3, glebia=7, kontur=1.7, rzut=(1.4, 2), rzut_op=.2)
    S.path(linia(X([(-10, 341), (0, 343), (10, 341)])) + linia(X([(-18, 355), (0, 358), (18, 355)])), stroke='cc', sw=1, sop=.4)


def przepona(k, kont, TB, ods):
    """płyta przepony moczowo-płciowej; ods: odsłonięte mięśnie (True) albo pokryta powięzią dolną"""
    prz = sym([(0, kont[0][1] + 3)] + C(kont) + C(TB)[1:])
    nm = 'pr' + k
    S.ks(nm, gd(prz))
    S.uz(nm, fill='cc', tr=(1.5, 5), fop=.34)
    S.uz(nm, fill='bg')
    if ods:
        S.uz(nm, fill='mix', fop=.5)
    else:
        S.uz(nm, fill='soft4')
    S.wyt(nm)
    for zn in (1, -1):
        if ods:
            lin = [X(C([(0, y + 1), (30, y + 2 - i * .1), (60, y + 1), (96, y - 3)]), zn) for i, y in enumerate([174 + 4.6 * j for j in range(8)])]
            lin += [X(C(p), zn) for p in ([(0, 114), (18, 113), (40, 116)], [(0, 121), (20, 120), (46, 126)], [(0, 128), (20, 128), (52, 137)], [(8, 136), (18, 137), (36, 142), (60, 150)],
                                          [(15, 145), (34, 151), (66, 160)], [(18, 155), (40, 159), (72, 168)], [(12, 169), (30, 165), (60, 166), (84, 174)])]
            smugi(S, lin, op=.45, jasne=.5, sw=.9 * G_)
        else:
            smugi(S, [X(C([(10, y), (50, y + 3), (100, y - 3)]), zn) for y in (140, 150, 160, 169, 178, 187, 195, 202)], kol='mix', op=.4, jasne=0)
    if ods:
        S.path(rd(X([(0, 172), (0, 210)])) + rd(X([(0, 108), (0, 140)])), stroke='bg', sw=1.8, sop=.8)
    S.uz(nm, stroke='cc', sw=13, sop=.1, tr=(-2, 2))
    S.path(rd(X(C(TB)) ) + rd(X(C(TB), -1)), stroke='bg', sw=4, sop=.6)
    S.eg()
    S.uz(nm, stroke='cc', sw=round(1.7 * G_, 2))
    lp = pas(X([(-kont[0][0] - 2, kont[0][1] + .4), (0, kont[0][1] + 3.6), (kont[0][0] + 2, kont[0][1] + .4)]), 6.4)
    S.path(gd(lp), fill='bg', stroke='cc', sw=round(1.4 * G_, 2)); S.path(gd(lp), fill='bone', fop=.75)


def kulszjam(k, OS_, wf, odn=None):
    for zn in (-1, 1):
        g, p = pas_zm(X(OS_, zn), wf)
        nm = 'kj%s%d' % (k, zn + 1)
        M(nm, g, rownolegle(p, wf, (-.36, -.2, -.02, .16, .32)), krycie=.62, t1=.4, rzut=(2, 3.4), rzut_op=.26)
        S.wyt(nm)
        for q, w in ((p[:12], .8), (p[:20], .45), (p[-26:], .6)):
            S.path(rd(q), stroke='bone', sw=24, sop=w, cap='butt')
        S.eg()
        S.uz(nm, stroke='cc', sw=round(1.6 * G_, 2))


def popow(k, P_, w=9.5):
    for zn in (-1, 1):
        g, p = pas_zm(X(P_, zn), interp([(0, 5), (.3, w), (.7, w * .95), (1, 6)]))
        M('pp%s%d' % (k, zn + 1), g, rownolegle(p, lambda t: w, (-.27, 0, .27)), krycie=.85, t1=.45, rzut=(1.6, 3.6), rzut_op=.34, glebia=4)


def wygaszenie(n, x, y, w, h, y0, y1, do=1):
    S.rect(x, y, w, h, fill=S.lingrad(n, 0, y0, 0, y1, [(0, 'bg', 1 - do), (1, 'bg', do)], 'userSpaceOnUse'))


# ---- brzegi kości
AW = [(5, 66), (22, 84), (43, 118), (64, 156), (82, 190), (92, 212), (94, 228)]
AZ = [(0, 34), (26, 35), (47, 50), (63, 82), (82, 122), (106, 162), (129, 194), (140, 222)]
AG = [(94, 228), (94, 242), (104, 254), (120, 256), (134, 246), (140, 222)]
ATB = [(92, 207), (70, 206), (44, 208), (20, 210), (0, 210)]
APR = [(30, 101), (43, 118), (64, 156), (82, 190), (94, 208)]
TYL = [(94, 236), (62, 288), (36, 326), (0, 346)]
BW = [(5, 66), (26, 80), (54, 108), (80, 144), (99, 182), (105, 208), (105, 226)]
BZ = [(0, 34), (28, 34.5), (53, 46), (77, 75), (100, 113), (124, 157), (143, 194), (149, 222)]
BG = [(105, 226), (105, 240), (114, 252), (129, 254), (143, 244), (149, 222)]
BTB = [(104, 205), (76, 205), (46, 208), (20, 210), (0, 210)]
BPR = [(38, 92), (58, 108), (84, 144), (102, 182), (110, 207)]


def panel_a():
    dno('a', AW, TYL)
    ogon('a')
    przepona('a', APR, ATB, False)
    kosci('a', AW, AZ, AG)
    kulszjam('a', [(98, 226), (84, 203), (64, 165), (43, 126), (28, 98), (21, 78)], interp([(0, 7), (.18, 16), (.5, 22), (.8, 20), (1, 17)]))
    popow('a', [(98, 222), (76, 213), (46, 211), (20, 211), (4, 210)])
    zwieracz('a')
    # trzon prącia: ciała jamiste po bokach, ciało gąbczaste pośrodku
    tr = sym(C([(26, 20), (26.5, 50), (27, 80), (25.6, 94), (20, 106)]) + [(0, 112)])
    bryla(S, 'tr', tr, baza='soft4', ton='mix', t0=.05, t1=.42, glebia=8, kontur=1.8, rzut=(2.4, 3), rzut_op=.22)
    cg = sym([(11, 20), (11.4, 60), (12, 104), (0, 110)])
    S.path(gd(cg), fill='bg', fop=.45)
    S.path(rd(X([(-11, 20), (-11.4, 60), (-12, 104)])) + rd(X([(11, 20), (11.4, 60), (12, 104)])), stroke='cc', sw=1.4, sop=.75)
    S.path(rd(X([(-5, 100), (-5.6, 60), (-5, 24)])), stroke='bg', sw=3.6, sop=.7)
    # mięsień opuszkowo-gąbczasty: pierzasty od szwu, przednie pasma obejmują cały korzeń
    pl = C([(27.4, 80), (27, 92), (24, 106), (23, 122), (25.5, 144), (28, 164), (26.5, 182), (18, 197), (6, 207), (0, 209)])
    gora = C([(27.4, 80), (20, 93), (11, 105), (0, 113)])
    og = pol(X(gora[::-1], 1) + X(pl, 1) + X(pl, -1)[::-1] + X(gora, -1))
    lin = []
    for i in range(18):
        y = 206 - i * 5.1
        for zn in (1, -1):
            lin.append(X(C([(0, y), (12, y - 9), (30, y - 30)]), zn))
    M('og', og, lin, krycie=.95, t0=.1, t1=.5, rzut=(2.6, 4), rzut_op=.32, glebia=9)
    S.path(rd(X([(0, 113.5), (0, 206)])), stroke='cc', sw=3.6, sop=.55)
    S.path(rd(X([(0, 114), (0, 206)])), stroke='bone', sw=2.2)
    wezel()
    S.rect(150, 10, 80, 44, fill=S.lingrad('wt', 0, 24, 0, 52, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
    wygaszenie('wo', 120, 350, 140, 40, 356, 378)


def panel_b():
    dno('b', BW, [(105, 236), (96, 330), (0, 330)])
    przepona('b', BPR, BTB, False)
    kosci('b', BW, BZ, BG)
    spojenie(36, 68)
    # łechtaczka: trzon i żołądź, odnogi pod mięśniami
    kulszjam('b', [(109, 223), (98, 196), (79, 154), (54, 117), (28, 95), (8, 88)], interp([(0, 6), (.18, 12), (.5, 15), (.8, 13), (1, 9)]))
    popow('b', [(110, 220), (84, 212), (50, 211), (22, 211), (4, 210)], 7.5)
    zwieracz('b')
    # przedsionek pochwy z ujściami
    pz = sym(C([(0, 100), (9, 104), (14, 122), (17, 146), (16, 170), (9, 189), (0, 197)]))
    # dwie połowy mięśnia opuszkowo-gąbczastego
    ze = C([(0, 84), (12, 90), (24, 108), (32, 134), (35, 158), (31, 182), (19, 200), (6, 208), (0, 210)])
    we = C([(0, 94), (8, 99), (13.5, 118), (17, 144), (16.4, 170), (9.6, 187), (3, 195), (0, 198)])
    for zn in (-1, 1):
        g = pol(X(ze + we[::-1], zn))
        M('og%d' % (zn + 1), g, [X(l, zn) for l in miedzy(ze, we, 6, .12, .9)], krycie=.95, t0=.1, t1=.5, rzut=(2.4, 3.8), rzut_op=.3, glebia=7)
    S.path(gd(pz), fill='bg')
    S.path(gd(pz), fill='soft')
    S.path(gd(pz), fill=S.radgrad('pzg', CX, 150, 46, [(0, 'musc', .5), (1, 'musc', .12)], units='userSpaceOnUse'), stroke='cc', sw=1.5 * G_)
    wkleslosc(S, 'uj', gd(nieregularna(CX, 162, 7.6, 12.5, 0, .05, 5, 3)), dno='musc', op=.85, glebia=6, ciemny=.16, kontur=1.4 * G_)
    uc = elipsa(CX, 131, 3.6, 4)
    S.path(gd(uc), fill='bg', stroke='cc', sw=1.3 * G_)
    S.circle(CX, 131, 1.5, fill='cc')
    lc = W(X([(-6.6, 86), (0, 78), (6.6, 86), (6.4, 97), (4, 104), (0, 106), (-4, 104), (-6.4, 97)]))
    bryla(S, 'lc', lc, baza='soft4', ton='mix', t0=.1, t1=.55, glebia=4, kontur=1.6 * G_, rzut=(1.4, 2.4), rzut_op=.25)
    wezel()
    wygaszenie('wb', 60, 280, 260, 60, 284, 312)


def panel_c():
    dno('c', AW, [(94, 236), (90, 330), (0, 330)])
    przepona('c', APR, ATB, True)
    kosci('c', AW, AZ, AG)
    spojenie(36, 68)
    # żyła grzbietowa w szczelinie
    S.circle(CX, 89, 5, fill='ven', stroke='cc', sw=1.3 * G_)
    S.circle(CX, 89, 2.4, fill='bg', fop=.45)
    pier = elipsa(CX, 152, 19, 18)
    M('pi', pier, [list(elipsa(CX, 152, r, r * .95).exterior.coords) for r in (16.8, 14.2, 11.6)], kol='mix', krycie=.72, ton='mix', t0=.05, t1=.45, glebia=5, rzut=(1.4, 2.6), rzut_op=.25)
    bryla(S, 'ce', nieregularna(CX, 152, 8.6, 8.2, 0, .02, 3, 2), baza='soft', ton='musc', t0=.2, t1=.6, glebia=4, kontur=1.4 * G_, rzut=None, lekka=True)
    S.path('M%s 152.4q4-3 8.6 0q-4.4 2.4-8.6 0Z' % f(CX - 4.3), fill='cc', stroke='cc', sw=1)
    # gruczoły opuszkowo-cewkowe w głębi mięśnia: jeden odsłonięty, drugi tylko zarysem
    gr = nieregularna(CX + 15, 185, 8.4, 6.8, 20, .06, 5, 5)
    S.path(gd(gr.buffer(2.6)), fill='cc', fop=.3)
    S.path(gd(gr), fill='bg'); S.path(gd(gr), fill='yel', fop=.5, stroke='cc', sw=1.3 * G_)
    zraziki(S, gr, 6, 3, op=.5, sw=1)
    S.path(gd(nieregularna(CX - 15, 185, 8.4, 6.8, -20, .06, 5, 3)), stroke='cc', sw=1.5, sop=.7, dash='3 3.4')
    zwieracz('c')
    wezel()
    wygaszenie('wc', 60, 280, 260, 60, 284, 312)


SK = .62
S.add('<g transform="translate(0 14)">')
panel_a()
S.eg()
G_ = 1.32
YB = 356
for fn, x0 in ((panel_b, 97), (panel_c, 283)):
    S.add('<g transform="translate(%s %s) scale(%s)">' % (f(x0 - CX * SK), f(YB), f(SK)))
    fn()
    S.eg()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_R15kg_krocze_napisy.py'), encoding='utf-8').read()) if NAP else None
zapisz8(S, FINAL)
