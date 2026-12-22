"""Pomocnik zlecenia K1: przekrój pośrodkowy głowy i szyi (matryca) – gardlo-przekroj, gardlo-lykanie, jezyk-miesnie-zewn.
Jednostki: ok. 2,4 na 1 mm; twarz w lewo; widać prawą połowę od strony cięcia."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P4_wspolne import *
from _P4_wspolne import _res
import _P1_wspolne as P1
from _P1_wspolne import miekka_linia, miekki, pasmo, krotka

TMP = '/tmp/claude-0/s/560123589124/scratchpad/k1'


import re as _re
_EL = _re.compile(r'<(use href="[^"]*"|path d="[^"]*")( transform="[^"]*")? style="stroke:([^;"]+);stroke-width:([\d.]+)(?:;stroke-opacity:([\d.]+))?"/>')


def zwin(t):
    """Odchudzenie: wspólne fill:none na grupie, krótsze liczby, serie obrysów tego samego kształtu w jednej grupie."""
    a, b = '', t
    b = b.replace('<g style="stroke-linecap:round;stroke-linejoin:round">', '<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">', 1)
    b = _re.sub(r'(<(?:path|use|circle|ellipse)[^>]*style=")fill:none;', r'\1', b)
    b = _re.sub(r'(<(?:path|use)[^>]*) style="fill:none"', r'\1', b)
    out = []
    for ln in b.split('\n'):
        m = _EL.fullmatch(ln)
        if m and out and isinstance(out[-1], list) and out[-1][0].group(1, 2, 3) == m.group(1, 2, 3) and m.group(1).startswith('use'):
            out[-1].append(m)
        else:
            out.append([m] if m else ln)
    R_ = []
    for q in out:
        if isinstance(q, str):
            R_.append(q)
        elif len(q) == 1:
            R_.append(q[0].group(0))
        else:
            R_.append('<g%s style="stroke:%s">%s</g>' % (q[0].group(2) or '', q[0].group(3), ''.join(
                '<%s stroke-width="%s"%s/>' % (m.group(1), m.group(4), ' stroke-opacity="%s"' % m.group(5) if m.group(5) else '') for m in q)))
    t = a + '\n'.join(R_)
    t = _re.sub(r'((?:opacity|width)(?::|="))0\.(\d)', r'\1.\2', t)
    return t


def zapis(S, kat=None):
    a = sys.argv
    kat = kat or (a[1] if len(a) > 1 else OUT)
    sys.argv = a[:1] + [TMP]
    P1.zapis(S)
    sys.argv = a
    t = zwin(open(TMP + '/' + S.fid + '.svg', encoding='utf-8').read())
    open(kat + '/' + S.fid + '.svg', 'w', encoding='utf-8').write(t)
    print('   po zwinięciu %.1f KB ->' % (len(t.encode()) / 1024), kat)


KADR = None      # wielokąt widoczny w kadrze – faktury poza nim pomijane


# =============================================================== geometria stała
PROFIL = [(64, 2), (55, 13), (49, 24), (46, 34), (47.6, 43), (47.4, 53), (42, 67), (32, 87), (21, 107), (12.4, 121), (8.6, 129), (9.4, 136), (15, 140.8),
          (22.5, 143.6), (29.6, 146), (33.8, 151.4), (33.6, 160), (30.4, 169), (27.4, 177), (26.8, 183), (30, 188), (37.6, 190.4)]
PROFIL2 = [(37.6, 190.4), (31, 193.2), (28, 199), (30.2, 206), (36.4, 213), (39.6, 221), (39.4, 229), (36.4, 239), (34.4, 251), (35.4, 265), (40.6, 278), (50.4, 289), (65, 296.4),
           (88, 301.6), (112, 305), (132, 309), (144.4, 316), (149.4, 325), (149.2, 335), (148, 345), (149.8, 356), (153.4, 368), (155.6, 384), (157, 405), (158.6, 430), (160, 474)]

NOS_G = [(18.6, 139.6), (17.4, 131), (24, 119), (33, 102), (43, 84), (53, 68), (64, 59.5), (84, 56.4), (110, 55.6), (134, 56.2), (150, 59.4), (157, 67), (161, 77), (170, 87), (184, 93)]
NOS_D = [(183, 143.6), (150, 142.4), (110, 142.6), (74, 143.8), (54, 145), (41, 146.4), (33, 146), (26, 143.4), (18.6, 139.6)]
STROP = [(184, 93), (198, 90.6), (212, 95.6), (225, 106), (235, 119), (241.4, 133), (244.6, 150)]
SC_T = [(244.6, 150), (244.4, 166), (245, 182), (246.6, 200), (247.6, 222), (247.6, 246), (247.2, 270), (247.4, 296), (248.2, 322), (249.6, 348), (251.6, 372), (254.4, 396), (258, 424), (263, 474)]
PODN_O = [(71.5, 174), (76, 166.4), (84, 161), (100, 157.4), (126, 155), (152, 155.2), (180, 157.8)]
CHOANA = [(185.4, 92.8), (187.4, 106), (187.4, 122), (185.4, 134), (183, 143.6)]
NOS_D = [(183, 143.6)] + NOS_D[1:]

PODN = {     # podniebienie miękkie: strona nosowa (kość → wierzchołek języczka), strona ustna (wierzchołek → kość)
    'zwisa': ([(181, 143.4), (190, 143.8), (200, 148), (208.6, 157.6), (214, 170), (217, 185), (218, 199), (217.4, 211), (215.2, 219), (212.6, 221.4)],
              [(212.6, 221.4), (210.4, 218), (208.8, 209), (206, 196), (200.4, 182), (192, 169.6), (184, 161.8), (176, 156.8)]),
    'poziomo': ([(181, 143.4), (192, 141), (205, 137), (217, 136), (226, 139.4), (231.8, 146), (233.4, 153), (232.4, 161), (229.6, 170), (226.4, 175)],
                [(226.4, 175), (223.4, 171), (221.4, 163.4), (214, 158.6), (204, 157.8), (194, 159.2), (187, 159.4), (176, 156.8)]),
}
JEZ = {
    'spokoj': [(88, 217), (81, 211.4), (78, 204.6), (80.6, 196), (88.4, 188), (102, 181.6), (120, 177.6), (140, 175.6), (160, 177), (177, 183), (190, 193.6), (198, 208), (201.4, 226), (201.2, 246), (198.4, 264), (194.4, 279)],
}
GORA = [(80, 20), (75, 30), (73.6, 41), (78, 48.4), (94, 50.4), (116, 50.6), (138, 50), (154, 47), (168, 44.4), (178, 46), (182.4, 54), (189, 59.6), (197.6, 57.4), (201.6, 47.4), (207.4, 42.6),
        (212.6, 48.4), (219, 60), (229, 75.6), (238.6, 90), (246, 100.6), (248.6, 106)]
ZUCHWA = [(57.8, 215.4), (56, 228), (51.4, 242), (47.4, 256), (48.4, 270), (56, 281.6), (68, 285), (78, 279.6), (82.4, 271), (85.4, 265), (90, 260.8), (86.2, 256.6), (85.4, 250), (82.4, 239), (78.8, 227), (74.6, 216.6), (70, 213.4), (62.6, 213.4)]


def kregi():
    """C1 (łuk przedni), C2 z zębem … C7, Th1 – punkty konturów; łagodna lordoza."""
    out = {'C1': [(254.4, 167), (258.4, 165.6), (261.6, 169), (262.4, 176), (260.8, 183), (256.4, 185.4), (252.8, 181), (252.2, 172.6)],
           'C2': [(266.6, 164), (269, 157.6), (273.6, 155), (278.4, 157), (281, 163), (281.8, 171), (281.4, 180), (283.2, 190), (287.4, 198), (289.6, 212), (290.4, 232), (291.6, 254.4),
                  (288.6, 257.2), (274, 255.4), (258.6, 258.4), (255.4, 256.2), (257, 244), (259.2, 228), (260, 210), (261.4, 198), (265.8, 189), (267.4, 180), (266.6, 169)]}
    top = [(255.6, 263.4), (256.4, 295), (257.6, 326.8), (260.4, 358.4), (264.6, 390), (270.4, 422)]
    for (x, y), nm, i in zip(top, ['C3', 'C4', 'C5', 'C6', 'C7', 'Th1'], range(6)):
        h, sk, W = 26.6 + (i == 5) * 3, 1.1 + i * .55, 34 + i * .5
        out[nm] = [(x + 2.4, y + .4), (x + W * .5, y + 2.4), (x + W - 2.6, y + 1.2), (x + W - .2, y + 3.4), (x + W - 1.4 + sk * .5, y + h * .5), (x + W + sk, y + h - 2.4),
                   (x + W - 2 + sk, y + h - .2), (x + W * .5 + sk * .6, y + h - 2.2), (x + 2 + sk * .3, y + h + 1.2), (x - .9 + sk * .3, y + h - 1.2), (x + 1.7 + sk * .2, y + h * .5), (x - .2, y + 3)]
    return out


# =============================================================== krtań (położenie spoczynkowe) i jej przesuwanie
class Krtan:
    """Kość gnykowa z krtanią; (dx, dy) – przesunięcie; tchawica i przełyk rozciągają się w dół od chrząstki pierścieniowatej."""

    def __init__(k, dx=0, dy=0, nagl='pion', dol=474):
        k.dx, k.dy, k.nagl, k.dol = dx, dy, nagl, dol

    def p(k, x, y, gn=1):
        w = 1 if y < 396 else max(0, 1 - (y - 396) / 70.)
        w = w * w * (3 - 2 * w)
        return (x + k.dx * w * gn, y + k.dy * w * gn)

    def T(k, pts):
        return [k.p(*q) for q in pts]


GNYK = [(157.4, 300.6), (162, 296.4), (167.4, 298), (169.6, 304), (167.4, 311.4), (161.8, 315), (157.2, 311.6), (155.4, 306)]
TARCZ = [(161.6, 325.4), (165.2, 323.8), (167.8, 329), (170, 340), (171.4, 352), (170.4, 358.6), (167, 359.4), (164, 352), (161.6, 340), (160.2, 331)]
PIER_P = [(168.6, 372.6), (172, 371), (175, 374.6), (176, 382), (175, 389.6), (171.6, 392), (168.6, 388.6), (167.4, 380)]
PIER_T = [(212.4, 349.4), (217.4, 347.6), (221, 352), (223, 364), (223.6, 378), (222, 388.6), (217.6, 392.6), (213.6, 389), (211.8, 377), (211, 362)]
NAGL = {
    'pol': [(171.6, 337), (174.6, 324.6), (180.4, 312.4), (188.6, 301.6), (197.6, 293), (206, 287), (213, 284.4)],
    'poch': [(171.6, 337), (174.6, 324.6), (181.6, 313.4), (192, 307), (203, 306), (213, 309.4), (220.6, 316)],   # oś chrząstki nagłośni od szypuły do wierzchołka
    'pion': [(171.6, 337), (174.2, 325), (179.4, 311), (186.4, 297.4), (193.6, 284.6), (199.6, 272), (202.8, 261.4), (203.2, 252.6)],
}


# =============================================================== rysowanie
def gabka(S, P0, step=5, r=1.5, seed=4, op=.2, margines=2.4, kolor='yel', wyd=None):
    """Istota gąbczasta: krótkie kreski z zaokrąglonymi końcami w dwóch grubościach (lekki zapis)."""
    g = P0.buffer(-margines - r * .6)
    if KADR:
        g = g.intersection(KADR)
    if g.is_empty:
        return
    rnd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    D = ['', '', '']
    j, y = 0, y0
    while y <= y1:
        x = x0 + (step / 2 if j % 2 else 0)
        while x <= x1:
            px, py = x + rnd.uniform(-.34, .34) * step, y + rnd.uniform(-.34, .34) * step
            if g.contains(Point(px, py)):
                a, e = rnd.uniform(0, 3.14), rnd.uniform(.1, 1.5) * r
                D[rnd.choice((0, 0, 1, 2))] += 'M%.1f %.1fl%.1f %.1f' % (px, py, math.cos(a) * e, math.sin(a) * e)
            x += step
        y += step * .87
        j += 1
    for d, w in zip(D, (1.5, 2.1, .95)):
        if d:
            S.path(d, stroke=kolor, sw=f(w * r), sop=op)


def tlo_ciala(S, q='', P0=PROFIL, P2=PROFIL2, dol=474, prawo=(256, 284), seed=3, gora=True):
    """Tkanki miękkie w przekroju: tkanka podskórna z płatkami tłuszczu."""
    seg = dseg(P0, P2, [(310, dol), (310, 160)], [(262, 118), (248.6, 106)], GORA[::-1], [(62, 17), (64, 2)])
    x0, x1 = prawo
    g = S.lingrad(q + 'tl', x0, 0, x1, 0, [(0, 'soft3', .62), (1, 'soft3', 0)], 'userSpaceOnUse')
    gb = S.lingrad(q + 'tlb', x0, 0, x1, 0, [(0, 'musc', .07), (1, 'musc', 0)], 'userSpaceOnUse')
    S.path(seg, fill=g)
    S.path(seg, fill=gb)
    return seg


def pole(S, d, kolory, name=None, kontur=None):
    for k, o in kolory:
        S.path(d, fill=k, fop=o)
    if kontur:
        S.path(d, stroke='cc', sw=kontur)


def wneka(S, d, name, kolory, glebia=1.0, tex=None, kontur=1.5, konturop=1, jasno=.5, moc=1):
    """Jama: ściana boczna w głębi – podkład, cień przy krawędzi cięcia (góra-lewo), światło po prawej-dole."""
    S.path(d, fill='bg')
    for k, o in kolory:
        S.path(d, fill=k, fop=o)
    w_srodku(S, d, name + 'w')
    if tex:
        tex()
    for w, o in ((22, .035), (15, .045), (9, .055), (4.5, .07)):
        S.path(d, stroke='cc', sw=f(w * glebia), sop=round(o * moc, 3), attrs='transform="translate(1.6 2.2)"')
    if jasno:
        S.path(d, stroke='bg', sw=4, sop=jasno * .6, attrs='transform="translate(-1.6 -2)"')
    S.eg()
    if kontur:
        S.path(d, stroke='cc', sw=kontur, sop=konturop if konturop < 1 else None)


def bryla(S, d, name, kolory, moc=.5, kontur=1.5, rzut=.1, tex=None, swiatlo=.55, cien='musc'):
    """Tkanka w przekroju / wypukłość: podkład, barwa, faktura, miękki cień z prawej-dołu i światło z lewej-góry."""
    if rzut:
        for w, o in ((6, rzut * .3), (2.5, rzut * .5)):
            S.path(d, fill='cc', fop=o * .7, stroke='cc', sw=w, sop=o, attrs='transform="translate(1.8 2.6)"')
    S.path(d, fill='bg')
    for k, o in kolory:
        S.path(d, fill=k, fop=o)
    w_srodku(S, d, name + 'b')
    if tex:
        tex()
    for w, o in ((18, .10), (11, .13), (5.5, .16)):
        S.path(d, stroke=cien, sw=w, sop=round(o * moc * 2, 3), attrs='transform="translate(-2 -2.6)"')
    S.path(d, stroke='cc', sw=3.6, sop=round(.09 * moc * 2, 3), attrs='transform="translate(-1 -1.4)"')
    for w, o in ((7, .16), (3, .3)):
        S.path(d, stroke='bg', sw=w, sop=round(o * swiatlo * 2, 3), attrs='transform="translate(1.7 2.1)"')
    S.eg()
    if kontur:
        S.path(d, stroke='cc', sw=kontur)


def chrz(S, d, name, kontur=1.4):
    """Chrząstka w przekroju – blady fiolet (jak w całej serii)."""
    S.path(d, fill='bg')
    S.path(d, fill='soft4')
    w_srodku(S, d, name + 'h')
    S.path(d, stroke='mix', sw=5, sop=.22, attrs='transform="translate(-1.2 -1.4)"')
    S.path(d, stroke='bg', sw=2.6, sop=.85, attrs='transform="translate(1.1 1.2)"')
    S.eg()
    S.path(d, stroke='cc', sw=kontur)


def kosc_(S, d, name, P0, r=1.6, seed=4, kontur=1.5, gest=1.0, op=.3):
    """Kość w przekroju: istota zbita i gąbczasta."""
    S.path(d, fill='bg')
    S.path(d, fill='bone')
    w_srodku(S, d, name + 'k')
    S.path(d, stroke='yel', sw=11, sop=.09, attrs='transform="translate(-2 -2.4)"')
    S.path(d, stroke='yel', sw=5, sop=.12, attrs='transform="translate(-1.2 -1.5)"')
    gabka(S, P0, r * 3.1, r, seed, op, 2.6, 'yel', (1, 1.9))
    S.path(d, stroke='bg', sw=4, sop=.6)
    S.eg()
    S.path(d, stroke='cc', sw=kontur)


def kregoslup(S, q='', wyr=None, do='Th1', det=1):
    K = kregi()
    nm = [k for k in ['C2', 'C3', 'C4', 'C5', 'C6', 'C7', 'Th1']]
    nm = nm[:nm.index(do) + 1]
    PL = {k: poly(v) for k, v in K.items()}
    # krążki międzykręgowe
    for i, (a, b) in enumerate(zip(nm, nm[1:])):
        A, B = K[a], K[b]
        ax0, ax1, ay = PL[a].bounds[0], PL[a].bounds[2], PL[a].bounds[3]
        bx0, bx1, by = PL[b].bounds[0], PL[b].bounds[2], PL[b].bounds[1]
        kr = [(ax0 + .6, ay - 2.2), (ax0 + 18, ay - 3.4), (ax1 - 1, ay - 2.6), (max(ax1, bx1) + .8, (ay + by) / 2), (bx1 - 1, by + 2.2), (bx0 + 18, by + 3.4), (bx0 + .8, by + 2.2), (min(ax0, bx0) - 1, (ay + by) / 2)]
        d = d_c(kr)
        S.path(d, fill='bg')
        S.path(d, fill='soft4')
        S.path(d, stroke='cc', sw=1, sop=.7)
    for i, k in enumerate(['C1'] + nm):
        d = d_c(K[k])
        kosc_(S, d, q + 'kr' + k, PL[k], 1.55, 11 + i)
        if k == wyr:
            S.add('<g %s>' % S.clip(q + 'wyr', d))
            S.path(d, fill='hi', fop=.5)
            S.eg()
            S.path(d, stroke='cc', sw=1.7)


def podstawa(S, q=''):
    """Podstawa czaszki: kość czołowa z zatoką, blaszka sitowa, trzon kości klinowej z zatoką, stok; kość i chrząstka nosa."""
    gora = GORA
    dol = [(248.6, 106), (246, 109.6), (241, 107.6), (235, 100.6), (226.6, 92), (215.6, 85), (203.6, 82), (190, 82.6), (179, 84.6), (170.6, 82), (164, 73), (158, 62.4), (150, 55.4), (134, 52.8), (110, 52.4), (84, 53.2),
           (68, 56), (57, 65), (47.4, 80), (43, 88)]
    nos = [(43, 88), (42, 85), (47.4, 72), (52.6, 60), (53, 50), (51.4, 40), (55.4, 28), (62, 17)]
    P0 = pg(gora, dol, nos)
    d = dseg(gora, dol, nos, closed=False)
    m = maska(S, q + 'mcz', 30, 2, 240, 130, 0, 17, 0, 40, [(0, 0), (1, 1)])
    S.add('<g %s>' % m)
    kosc_(S, d + 'Z', q + 'czaszka', P0, 1.5, 7, 1.5)
    for pts, nm in (([(64, 26), (67.6, 29), (68.4, 39), (65.4, 48), (60.4, 52), (57.6, 46), (58.8, 35)], 'zc'),
                    ([(163.6, 57), (173, 52.6), (179, 58), (187, 65.4), (199, 66), (208, 69), (207, 76), (196, 77), (184, 78), (174, 78.4), (167.4, 69)], 'zk')):
        wneka(S, d_c(pts), q + nm, [('musc', .34)], .6, kontur=1.1)
    S.eg()
    # chrząstki nosa: brzeg grzbietu i skrzydełko
    _, l, r_, _, _ = vtube(cr_pts([(41.4, 91), (32.6, 107), (23.4, 121.6), (16.4, 130), (16, 134.6)], 8), lambda s, t: 3.6 - 1.4 * abs(2 * t - .8), 1.5)
    chrz(S, smooth(l[::4] + [l[-1]] + r_[::-1][::4] + [r_[0]], True), q + 'chn', 1)


def szczeki(S, q='', zeby=True, podn=True):
    """Szczęka z podniebieniem twardym, żuchwa (spojenie), siekacze."""
    P_ = [(56.8, 172.4), (57.4, 161), (57.8, 151.4), (53.6, 146), (62, 146.4), (84, 146.2), (120, 145.4), (156, 145.2), (181, 145.6), (184.4, 149.2), (180.8, 154), (160, 152.4), (130, 151.8), (104, 154), (87, 158), (77.4, 164.6), (71.4, 172.6)]
    if not podn:      # sam wyrostek zębodołowy z siekaczem, wygaszony ku tyłowi
        S.add('<g %s>' % maska(S, q + 'mpo', 40, 130, 90, 60, 74, 0, 106, 0, [(0, 1), (1, 0)]))
        kosc_(S, d_c(P_), q + 'szcz', poly(P_).intersection(box(40, 130, 100, 190)), 1.4, 3, 1.4)
        S.eg()
        _zuchwa_zeby(S, q, zeby)
        return
    # błona śluzowa podniebienia i dna jamy nosowej
    bl = dseg([(71.5, 174), (76, 166.4), (84, 161), (100, 157.4), (126, 155), (152, 155.2), (186, 158.4)], [(186, 146), (60, 144)])
    S.path(bl, fill='bg')
    S.path(bl, fill='musc', fop=.5)
    S.path(smooth([(70.4, 175.6), (71.5, 173), (76, 166.4), (84, 161), (100, 157.4), (126, 155), (152, 155.2), (180, 157.4)]), stroke='cc', sw=1.4)
    kosc_(S, d_c(P_), q + 'szcz', poly(P_), 1.4, 3, 1.4)
    _zuchwa_zeby(S, q, zeby)


def _zuchwa_zeby(S, q='', zeby=True):
    kosc_(S, d_c(ZUCHWA), q + 'zuch', poly(ZUCHWA), 1.65, 5, 1.5)
    if not zeby:
        return
    # korzenie, potem korony
    kor = [([(58, 172), (62.4, 160), (69.4, 150.4), (73.6, 148.6), (74, 153), (71.2, 163), (67.8, 172.6)], 'k1'), ([(61, 213), (62.6, 226), (67.4, 239), (71, 243), (73, 238), (72.6, 224), (70.4, 212.6)], 'k2')]
    for pts, nm in kor:
        S.path(d_c(pts), fill='soft3', stroke='cc', sw=1, sop=.75)
    for pts, nm in (([(57.6, 172.6), (54.4, 181), (52.2, 191.4), (53, 196.6), (56.4, 194.6), (61.6, 184), (68.2, 173.2), (63, 169.8)], 'z1'),
                    ([(60.6, 213.6), (59.6, 204), (58, 195.6), (59.4, 191.8), (62.8, 195), (67.4, 204), (71, 212.8), (66, 215.6)], 'z2')):
        d = d_c(pts)
        S.path(d, fill='bg')
        w_srodku(S, d, q + nm)
        S.path(d, stroke='ven', sw=4, sop=.18, attrs='transform="translate(-1.2 -.8)"')
        S.eg()
        S.path(d, stroke='cc', sw=1.3)


def jama_nosowa(S, q='', maly=False):
    """Ściana boczna jamy nosowej (przegroda usunięta) z małżowinami."""
    d = dseg(NOS_G, CHOANA, NOS_D)
    def tex():
        g = S.lingrad(q + 'nosg', 0, 55, 0, 146, [(0, 'cc', .16), (.3, 'cc', .03), (.7, 'cc', .04), (1, 'cc', .13)], 'userSpaceOnUse')
        S.path(d, fill=g)
        # próg nosa i włoski przedsionka
        S.path(smooth([(46, 88), (42.6, 104), (45, 119), (53, 131), (57, 145)]), stroke='cc', sw=5, sop=.07)
        S.path(smooth([(45, 88), (41.4, 104), (43.8, 120), (52, 132), (55.6, 145)]), stroke='cc', sw=1, sop=.4)
        rnd = random.Random(3)
        D = ''
        for i in range(12):
            x, y = 23 + rnd.uniform(0, 13), 125 + rnd.uniform(-9, 14)
            D += 'M%s %sq1 3 %s 6' % (f(x), f(y), f(rnd.uniform(-2, 1)))
        S.path(D, stroke='cc', sw=.7, sop=.35)
        sup = [(121, 69), (134, 66), (150, 70), (161, 79), (166, 86), (160, 87.6), (146, 83.4), (131, 78), (122, 73.6)]
        mid = [(82, 91), (85.6, 81), (98, 75.4), (117, 77), (138, 82.6), (156, 91), (169, 99.4), (173, 105), (167, 108), (150, 106.4), (128, 104.4), (106, 104), (90, 101)]
        inf = [(63, 123), (71, 114.4), (89, 111.6), (116, 112.4), (142, 115.6), (164, 119.6), (176, 124), (180, 129), (175, 133.6), (156, 136.4), (130, 137.4), (104, 136.8), (82, 133.8), (68, 129.4)]
        for pts, nm, sz in ((sup, 'ks', .7), (mid, 'km', 1), (inf, 'ki', 1)):
            if KADR and max(p[1] for p in pts) < KADR.bounds[1]:
                continue
            c = d_c(pts)
            # głęboki przewód nosowy pod małżowiną
            for dy, w, o in ((5, 6, .07), (3.4, 3.5, .1), (2, 1.5, .14)):
                S.path(c, stroke='cc', sw=w * sz, sop=o, fill='cc', fop=o * .6, attrs='transform="translate(.8 %s)"' % f(dy * sz))
            bryla(S, c, q + nm, [('musc', .36)], .62, 1.15, 0, swiatlo=.8)
            m = [(a[0] + (b[0] - a[0]) * .5, a[1] + (b[1] - a[1]) * .38) for a, b in zip(pts[1:6], pts[::-1][1:6])]
            S.path(smooth(m), stroke='bg', sw=3 * sz, sop=.42)
    wneka(S, d, q + 'nos', [('musc', .42)], .9, tex, None, moc=.7)
    S.path(dseg(NOS_G, closed=False), stroke='cc', sw=1.5)
    S.path(dseg(NOS_D, closed=False), stroke='cc', sw=1.5)


def gardlo_d(podn='zwisa', k=None, sciana=None):
    """Kontur światła gardła z wejściem do krtani: sklepienie, ściana tylna, z przodu nozdrza tylne – podniebienie – nasada języka – krtań."""
    k = k or Krtan(dol=474)
    sc = sciana or SC_T
    # pas przełyku (zapadnięty) kończy kontur ku dołowi
    prz = k.T([(224.6, 352), (227, 372), (231, 388), (236, 400)])
    dol_tyl = [p for p in sc if p[1] <= 372]
    przod = PODN[podn][0][2:]
    return dol_tyl, prz, przod


def tylna_sciana(S, sc=SC_T, q='', dol=474):
    """Ściana tylna gardła (mięśniówka zwieraczy) i luźna tkanka pozagardłowa przed kręgosłupem."""
    a = [p for p in sc if p[1] >= 128]
    if a[0][1] > 130:
        a = [(241.4, 133)] + a
    ref = LineString([(p[0], p[1]) for p in [(241.4, 133)] + SC_T])
    def xr(y):      # położenie ściany w spoczynku – wał Passavanta to zgrubienie mięśniówki do przodu
        q = ref.intersection(LineString([(150, y), (330, y)]))
        return q.x if hasattr(q, 'x') and not q.is_empty else 0
    b = [(max(x, xr(y)) + 4.2 + 1.2 * math.sin((y - 130) / 60.), y) for x, y in a]
    zew = [(250, 109), (252, 124), (252.4, 142), (251.6, 164), (252, 180), (258, 192), (258, 206), (255.6, 226), (253, 246), (253.4, 262), (253.6, 296), (255, 330), (257.6, 362), (261.6, 392), (267.6, 424), (276, 474)]
    # tkanka pozagardłowa
    d = dseg(a, zew[::-1])
    S.path(d, fill='bg')
    S.path(d, fill='soft3', fop=.55)
    S.path(d, fill='musc', fop=.1)
    # mięśniówka
    d2 = dseg(a, b[::-1])
    S.path(d2, fill='bg')
    S.path(d2, fill='musc', fop=.8)
    S.path(smooth(b), stroke='cc', sw=.9, sop=.6)
    S.path(smooth([(x + 2.4, y) for x, y in a[1:]]), stroke='cc', sw=.7, sop=.25)


def podniebienie(S, podn='zwisa', q='', kol=.52):
    n, u = PODN[podn]
    d = dseg(n, u)
    P0 = pg(n, u)
    def tex():
        # rozcięgno i pasma mięśni w środku, gruczoły po stronie ustnej
        os_ = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(_res(n, 9), _res(u[::-1], 9))]
        S.path(smooth([(a[0] * .62 + b[0] * .38, a[1] * .62 + b[1] * .38) for a, b in zip(_res(n, 9), _res(u[::-1], 9))][:-1]), stroke='musc', sw=5.5, sop=.75)
        wl = ''
        for w in (.52, .62, .72):
            wl += smooth([(a[0] * w + b[0] * (1 - w), a[1] * w + b[1] * (1 - w)) for a, b in zip(_res(n, 9), _res(u[::-1], 9))][1:-1])
        S.path(wl, stroke='cc', sw=.7, sop=.35)
        g = [(a[0] * .22 + b[0] * .78, a[1] * .22 + b[1] * .78) for a, b in zip(_res(n, 15), _res(u[::-1], 15))][1:-3]
        S.path(''.join('M%s %sh.01' % (f(x), f(y)) for x, y in g), stroke='yel', sw=3, sop=.35)
    bryla(S, d, q + 'podn', [('musc', kol)], .45, 0, .13, tex)
    S.path(dseg(n, u, closed=False), stroke='cc', sw=1.6)
    return P0


JEZ['spokoj'] = [(88, 217), (81, 211.4), (78, 204.6), (80.6, 196), (88.4, 188), (102, 181.6), (120, 177.6), (138, 176), (156, 177.6), (172, 183.4), (184.6, 194), (192, 208), (195.4, 226), (196, 246), (195, 264), (192.6, 279)]
JEZ['faza1'] = [(86, 214), (78, 207), (73.6, 197), (73.4, 186), (78, 176), (88, 168.6), (103, 163.6), (120, 161.8), (133, 164), (143, 171.6), (155, 178.6), (169, 180), (180, 173.6), (188, 168.6), (196, 173.6), (199, 195), (196, 212), (190, 230), (180.6, 251)]
JEZ['faza2'] = [(86, 214), (78, 207), (73.6, 197), (73.4, 186), (78, 176), (88, 168.6), (103, 163), (122, 160), (142, 159.6), (162, 162), (180, 168.6), (194, 180), (201, 194), (203, 210), (200, 228), (192.4, 242), (180.6, 251)]
JEZ_DOL = [(192.6, 279), (186, 286), (176, 290), (166, 297)]
JEZ_SP = [(166, 297), (150, 291), (126, 278.6), (104, 266), (90, 260.8)]
JEZ_PRZ = [(90, 260.8), (86.2, 256.6), (85.4, 250), (83.4, 242), (80.6, 232)]
JEZ_DNO = [(80.6, 232), (86, 238), (94, 240.6), (101.4, 238.4), (103, 231.4), (98.6, 224), (93, 219.4), (88, 217)]
KOLEC = (89, 260)


def jezyk(S, poza='spokoj', q='', gorny=None, dol=None, sp=None, przod=None, dno=None, tex=True, kol=.80):
    """Język w przekroju pośrodkowym: wachlarz mięśnia bródkowo-językowego od kolca, błona śluzowa grzbietu, nasada."""
    g = gorny or JEZ[poza]
    dl = dol or JEZ_DOL
    dn = dno or JEZ_DNO
    pr = przod or JEZ_PRZ
    sp = sp or [dl[-1]] + JEZ_SP[1:]
    d = dseg(g, dl, sp, pr, dn)
    P0 = pg(g, dl, sp, pr, dn)
    c = cr_pts(g, 8)
    L = arclen(c)
    def fak():
        # wachlarz włókien: od kolca bródkowego do całego grzbietu
        kon = _res(g, 30) + _res(dl, 5)[1:]
        D1 = D2 = ''
        rnd = random.Random(5)
        for i, (x, y) in enumerate(kon[1:]):
            t = i / (len(kon) - 2)
            x0, y0 = KOLEC[0] + 3, KOLEC[1] - 3 + 4 * t
            # łuk wypukły ku górze/tyłowi
            mx, my = x0 + (x - x0) * .5, y0 + (y - y0) * .5
            nx, ny = -(y - y0), (x - x0)
            k = .10 * (1 - 2 * t)
            mx, my = mx + nx * k, my + ny * k
            a, b = rnd.uniform(.12, .3), rnd.uniform(.86, .95)
            def B(u):
                return ((1 - u) ** 2 * x0 + 2 * u * (1 - u) * mx + u * u * x, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * my + u * u * y)
            pa, pb = B(a), B(b)
            pm = B((a + b) / 2)
            cm = (2 * pm[0] - (pa[0] + pb[0]) / 2, 2 * pm[1] - (pa[1] + pb[1]) / 2)
            s = 'M%s %sQ%s %s %s %s' % (f(pa[0]), f(pa[1]), f(cm[0]), f(cm[1]), f(pb[0]), f(pb[1]))
            if i % 2:
                D1 += s
            else:
                D2 += s
        S.path(D2, stroke='bg', sw=1.5, sop=.33)
        S.path(D1, stroke='cc', sw=.9, sop=.24)
        # pasmo podłużne pod grzbietem i błona śluzowa
        c2 = _res(g[1:], 40)
        S.path(smooth(offset_poly(c2, 9)[1:-3:3]), stroke='cc', sw=.8, sop=.22)
        S.path(smooth(offset_poly(c2, 5.4)[1:-3:3]), stroke='cc', sw=.8, sop=.26)
        S.path(smooth(g), stroke='bg', sw=7, sop=.38)
        S.path(smooth(offset_poly(c2, 3)[::3]), stroke='musc', sw=.9, sop=.8)
        # grudki nasady (migdałek językowy)
        nas = [p for p in _res(g, 46) if p[1] > 212][1:-2]
        S.path(''.join('M%s %sh.01' % (f(x - 3.4), f(y)) for x, y in nas), stroke='musc', sw=3.4, sop=.4)
    bryla(S, d, q + 'jez', [('musc', kol)], .5, 1.8, .12, fak if tex else None, .4)
    return P0


def dno_ust(S, k, q=''):
    """Mięśnie dna jamy ustnej między spojeniem żuchwy a kością gnykową."""
    def lin(p, r, zw):
        return [(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u + zw * math.sin(math.pi * u)) for u in (0, .33, .67, 1)]
    a = lin((85, 266), k.p(158, 299), -1)
    b = lin((81, 274), k.p(156.6, 309), 1)
    d = dseg(a, b[::-1])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.62)
    w_srodku(S, d, q + 'bg')
    S.path(''.join(smooth([(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u) for p, r in zip(a, b)]) for u in (.25, .5, .75)), stroke='cc', sw=.8, sop=.28)
    S.eg()
    S.path(d, stroke='cc', sw=1.1, sop=.8)
    c = lin((79, 279), k.p(156, 312), 1.6)
    p_ = dseg([(x, y - 1.6) for x, y in c], [(x, y + 1.8) for x, y in c][::-1])
    S.path(p_, fill='musc', fop=.8, stroke='cc', sw=.9)


def wargi(S, q=''):
    """Przedsionek jamy ustnej i mięsień okrężny ust w przekroju warg."""
    v = [(37.6, 190.4), (45, 188.6), (49, 181), (51.4, 169), (54.6, 157), (58, 157), (62, 172), (62, 205), (60, 227), (56.4, 227), (54.6, 215), (51, 203), (45, 193.4)]
    d = d_c(v)
    S.path(d, fill='musc', stroke='cc', sw=1.2)
    S.path(d, fill='cc', fop=.28)
    for i, (pts) in enumerate(([(40, 153), (45, 154), (46.4, 166), (43.6, 177), (38, 185), (33.4, 184.6), (35, 175), (39, 164)], [(34.4, 196.6), (41, 198), (46, 208), (48.6, 220), (46.4, 225), (42.6, 217), (38, 207)])):
        c = d_c(pts)
        S.path(c, fill='musc', fop=.72)
        P0 = poly(pts)
        kreski(S, P0, 100 if i == 0 else 62, 2.4, .7, 'cc', .3, .3, 5)
        S.path(c, stroke='cc', sw=.9, sop=.6)


def krtan(S, k, q='', nagl='pion', tchawica=True):
    """Krtań i tchawica (światło ze ścianą boczną, chrząstki w przekroju), kość gnykowa, nagłośnia. Rysować po świetle gardła, przed językiem."""
    T = k.T
    ax = T(NAGL[nagl]) if isinstance(nagl, str) else nagl
    c = cr_pts(ax, 10)
    # ---- przestrzeń przed nagłośnią: tłuszcz
    gz = {'pol': [(168, 299), (178, 292), (187, 291), (193, 294)], 'poch': [(168, 299), (178, 296), (187, 300), (195, 304)]}.get(nagl, [(168, 299), (178, 291), (190, 285), (193, 287)])
    tl = T(gz) + [c[int(len(c) * u)] for u in (.55, .35, .15)] + T([(170, 336), (166, 325), (163.6, 314)])
    d = d_c(tl)
    S.path(d, fill='bg')
    S.path(d, fill='soft3')
    tluszczyk(S, poly(tl), 3.4, 7)
    S.path(d, stroke='cc', sw=1, sop=.6)
    # ---- światło krtani i tchawicy
    n = len(c)
    tyl_n = offset_poly(c, -4.2)
    przod = tyl_n[::-1][::9] + T([(172.6, 342), (174, 352), (174.6, 362), (177, 372), (178.8, 384), (178.6, 396), (179.4, 412), (181.6, 440), (184, k.dol)])
    tyl = T([(211.6, 318.4), (208, 325), (206, 336), (207, 347), (210, 356), (210.4, 372), (211.8, 390), (212.6, 404), (214.6, 430), (218.6, k.dol)])
    d = dseg(przod, tyl[::-1])
    def tex():
        # fałd kieszonki (przedsionkowy) i głosowy, między nimi kieszonka krtaniowa
        a, b = T([(170, 341), (184, 339), (198, 339.6), (209, 343)]), T([(171, 352.6), (186, 354), (198, 352), (210, 349)])
        S.path(smooth(T([(172, 347), (184, 346.4), (198, 345.8), (207, 346)])), stroke='cc', sw=5.6, sop=.34)
        S.path(smooth(T([(172, 347), (184, 346.4), (198, 345.8), (207, 346)])), stroke='cc', sw=2.6, sop=.35)
        S.path(smooth([(x, y + 1) for x, y in a]), stroke='bg', sw=2.6, sop=.7)
        S.path(smooth([(x, y - .2) for x, y in b]), stroke='bg', sw=3, sop=.85)
        S.path(smooth([(x, y + 2.6) for x, y in b]), stroke='cc', sw=1, sop=.3)
        # pierścienie tchawicy na ścianie bocznej
        D = ''
        for i, y in enumerate(range(404, k.dol, 15)):
            x0 = 180 + (y - 404) * .06
            p, r = T([(x0, y), (x0 + 33, y + 1.5)])
            D += 'M%s %sQ%s %s %s %s' % (f(p[0]), f(p[1]), f((p[0] + r[0]) / 2), f(p[1] + 4), f(r[0] - 3), f(r[1]))
        S.path(D, stroke='soft4', sw=7, sop=.75)
        S.path(D, stroke='cc', sw=.8, sop=.22, attrs='transform="translate(0 4)"')
    wneka(S, d, q + 'kr', [('musc', .34)], .8, tex, None)
    S.path(dseg(przod[n // 9:], closed=False), stroke='cc', sw=1.4)
    S.path(dseg(tyl, closed=False), stroke='cc', sw=1.4)
    # ---- błona i więzadła z przodu
    S.path(smooth(T([(163, 313), (163.6, 320), (164.4, 325)])), stroke='cc', sw=2.4, sop=.5)
    S.path(smooth(T([(168.6, 358.6), (170.4, 366), (171.6, 372)])), stroke='cc', sw=3, sop=.5)
    # ---- chrząstki
    chrz(S, d_c(T(TARCZ)), q + 'tar')
    chrz(S, d_c(T(PIER_P)), q + 'pp')
    for i, y in enumerate(range(400, k.dol - 8, 15)):
        x0 = 169.6 + (y - 404) * .055
        chrz(S, d_c(T([(x0 + .6, y), (x0 + 4.4, y - 1), (x0 + 7.4, y + 1.6), (x0 + 7.6, y + 7), (x0 + 5, y + 9.6), (x0 + 1, y + 8.6), (x0 - .6, y + 4.4)])), q + 'tch%d' % i, 1.1)


def tylna_krtan(S, k, q=''):
    """Mięsień nalewkowy, płytka chrząstki pierścieniowatej, ściana błoniasta tchawicy i przełyk (rysować po świetle gardła)."""
    T = k.T
    D_ = k.dol
    # tkanka i mięśnie za płytką
    za = T([(213, 317), (218, 320), (222.6, 333), (225.6, 349), (228.4, 364), (231.6, 380), (235, 396), (238.8, 412), (242.6, 440), (246.4, D_), (218.6, D_), (214.6, 430), (212.6, 404), (212, 388), (210.4, 370), (209.6, 354), (208, 340), (207.6, 326)])
    d = d_c(za) if False else dseg(za[:10], za[10:])
    P0 = pg(za[:10], za[10:])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.55)
    w_srodku(S, d, q + 'zk')
    wl = ''
    for u in (3, 6.5, 10):
        wl += smooth(T([(221 - u * .3 + 1, 340), (227 - u * .6, 364), (234 - u, 396), (238 - u, 414), (242 - u, 440), (246 - u, D_)]))
    S.path(wl, stroke='cc', sw=.8, sop=.25)
    S.path(smooth(za[:10]), stroke='bg', sw=4, sop=.4)
    S.eg()
    S.path(smooth(za[:10]), stroke='cc', sw=1.4)
    # ściana błoniasta tchawicy
    S.path(smooth(T([(215.6, 393), (216, 404), (218, 430), (222, D_)])), stroke='cc', sw=.9, sop=.6)
    # mięsień międzynalewkowy
    m = T([(209.8, 319.6), (214, 317), (218.4, 321), (220.6, 332), (220, 343), (215, 346), (210, 344), (207.4, 334), (207.6, 325)])
    bryla(S, d_c(m), q + 'nal', [('musc', .85)], .5, 1.2, 0)
    kropki(S, poly(m).buffer(-1.6), 12, .8, 'cc', .35, 4)
    chrz(S, d_c(T(PIER_T)), q + 'pt')


def naglosnia(S, k, q='', nagl='pion'):
    ax = k.T(NAGL[nagl]) if isinstance(nagl, str) else nagl
    c = cr_pts(ax, 10)
    n = len(c)
    kap = lambda t, a: 1 if t < a else math.sqrt(max(0, 1 - ((t - a) / (1 - a)) ** 2))
    p, l, r, c2, s = vtube(c, lambda s, t: (4.6 + 5.4 * min(1, t * 1.7)) * kap(t, .93), 1.2)
    d = smooth(l[::4] + l[-3:] + r[::-1][1:3] + r[::-1][4::4] + [r[0]], True)
    for w, o in ((5, .05), (2, .07)):
        S.path(d, fill='cc', fop=.05, stroke='cc', sw=w, sop=o, attrs='transform="translate(2 2.4)"')
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.5)
    S.path(d, stroke='cc', sw=1.5)
    _, l, r, _, _ = vtube(c[1:-4], lambda s, t: (2 + 2.2 * min(1, t * 1.7)) * kap(t, .9), 1.2)
    S.path(smooth(l[::5] + l[-2:] + r[::-1][1:2] + r[::-1][4::5] + [r[0]], True), fill='bg', stroke='cc', sw=.9)
    S.path(smooth(l[::5] + l[-2:] + r[::-1][1:2] + r[::-1][4::5] + [r[0]], True), fill='mix', fop=.24)
    return c


def gnykowa(S, k, q=''):
    P_ = [k.p(*z) for z in GNYK]
    kosc_(S, d_c(P_), q + 'gn', poly(P_), 1.4, 9, 1.6)


def tluszczyk(S, P0, r=4.4, seed=1, op=.36, gest=1.0):
    """Płatki tłuszczu: miękkie, nieregularne komórki."""
    if KADR:
        P0 = P0.intersection(KADR)
    rnd = random.Random(seed)
    x0, y0, x1, y1 = P0.bounds
    pts, D = [], ''
    n = int(P0.area / (r * r * 3.2) * gest)
    t = 0
    while len(pts) < n and t < n * 70:
        t += 1
        x, y, z = rnd.uniform(x0, x1), rnd.uniform(y0, y1), r * rnd.uniform(.6, 1.2)
        if not P0.contains(Point(x, y).buffer(z * .95)) or any(math.hypot(x - a, y - b) < (z + c) * .97 for a, b, c in pts):
            continue
        pts.append((x, y, z))
        a0, m = rnd.uniform(0, 6.28), rnd.choice((5, 5, 6))
        D += smooth([(x + z * rnd.uniform(.82, 1.06) * math.cos(a0 + 6.283 * i / m), y + z * .92 * rnd.uniform(.85, 1.05) * math.sin(a0 + 6.283 * i / m)) for i in range(m)], True)
    if D:
        S.path(D, fill='yel', fop=.05, stroke='yel', sw=.8, sop=op)


# =============================================================== światło gardła
def linia_gardla(k, sc=SC_T):
    """Brzegi światła gardła: przód od krtani, tył; k – położenie krtani."""
    prz = k.T([(219, 326), (223, 344), (227, 362), (231.6, 380), (235, 396), (238.8, 412), (242.6, 440), (246.4, k.dol)])
    ty = [(249.4, 356), (247.4, 374), (243.6, 392), (243.2, 410), (246.4, 440), (250.4, k.dol)]
    ty = [(x + k.dx * .2, k.p(x, y)[1]) for x, y in ty]
    return prz, ty


def gardlo(S, k, q='', sc=SC_T, pietra=None, podn='zwisa', det=1, dol_rozsz=None, wsp=.3):
    """Światło gardła ze ścianą boczną: ujście trąbki, wał, fałd trąbkowo-gardłowy, zachyłek, migdałek gardłowy.
    pietra: [(kolor, krycie, y0, y1)] – barwne piętra."""
    prz, ty = linia_gardla(k, sc)
    if dol_rozsz:
        prz, ty = dol_rozsz(prz, ty)
    gr = [p for p in sc if p[1] < ty[0][1] - 6]
    strop = STROP[:-1] if gr[0][1] < 145 else STROP
    fr = k.T([(206, 330), (194, 300), (182, 274)]) + [(184, 232), (198, 190), (190, 160), (183, 146), (187, 120), (184, 93)]
    d = dseg(strop + gr + ty, prz[::-1], fr)
    # mięśniówka tylnej ściany przełyku i dolnego gardła
    tp = [p for p in ty if p[1] > 380]
    m = dseg([(x, y) for x, y in ty], [(256.6, k.dol), (252.6, 440), (250.2, 410), (250, 392), (250.4, 372), (249.6, 354)])
    S.path(m, fill='musc', fop=.75)
    S.path(smooth([(ty[2][0] + 6.4, ty[2][1]), (ty[3][0] + 6.4, ty[3][1]), (252.6, 440), (256.6, k.dol)]), stroke='cc', sw=.9, sop=.6)

    def tex():
        for kol, op, y0, y1 in (pietra or []):
            if callable(y0):
                S.path(y0(), fill=kol, fop=op)
            else:
                S.path('M150 %sL262 %sL262 %sL150 %sZ' % (f(y0), f(y0), f(y1), f(y1)), fill=kol, fop=op)
        if not det:
            return
        # zachyłek gardłowy za wałem trąbkowym
        S.path(smooth([(214, 103), (224, 113), (230, 128), (232, 148), (233, 170)]), stroke='cc', sw=11, sop=.07)
        S.path(smooth([(217, 107), (225, 117), (229.6, 131), (231.4, 150)]), stroke='cc', sw=6, sop=.10)
        S.path(smooth([(219, 110), (225.4, 119.6), (228.6, 132), (230, 146)]), stroke='cc', sw=2.4, sop=.14)
        # wał trąbkowy z fałdem trąbkowo-gardłowym
        wal = [(197, 124), (197.4, 114), (203, 107.6), (211.4, 107.6), (218, 114), (221.6, 124.6), (223.4, 140), (225, 162), (226.6, 184), (228, 212), (225.6, 212), (221.6, 184), (218, 160), (214.8, 142), (211.6, 131), (207, 122), (203, 118.6), (200, 122)]
        w = d_c(wal)
        gw = S.lingrad(q + 'wal', 0, 120, 0, 208, [(0, 'musc', .5), (.5, 'musc', .42), (1, 'musc', 0)], 'userSpaceOnUse')
        gb = S.lingrad(q + 'walb', 0, 120, 0, 208, [(0, 'bg', .9), (.5, 'bg', .6), (1, 'bg', 0)], 'userSpaceOnUse')
        gk = S.lingrad(q + 'walk', 0, 120, 0, 200, [(0, 'cc', .8), (.35, 'cc', .5), (1, 'cc', 0)], 'userSpaceOnUse')
        S.path(smooth(wal[4:10]), stroke='cc', sw=5, sop=.08, attrs='transform="translate(2.4 1)"')
        S.path(w, fill=gb)
        S.path(w, fill=gw)
        S.path(smooth([(199.8, 117), (204, 111.4), (210.8, 111.4), (216, 117.4), (219, 128), (220.8, 142)]), stroke='bg', sw=2.4, sop=.7)
        S.path(smooth(wal[:10]), stroke=gk, sw=1.1)
        # ujście trąbki – trójkąt; fałd dźwigacza od dołu
        S.path(smooth([(203.6, 134), (206.6, 143), (206.4, 154)]), stroke='bg', sw=9, sop=.3)
        uj = d_c([(203, 117.6), (206.6, 121.6), (211.4, 131), (209.4, 134.6), (204, 132), (198.8, 131.4), (199.6, 124)])
        S.path(uj, fill='musc')
        S.path(uj, fill='cc', fop=.42, stroke='cc', sw=1)

    wneka(S, d, q + 'gar', [('musc', wsp)], .85, tex, None, moc=.6)
    S.path(smooth(strop + gr + ty), stroke='cc', sw=1.6)
    S.path(smooth(prz), stroke='cc', sw=1.4)
    if det:
        # migdałek gardłowy: listewki przedzielone bruzdkami
        lob = [(224, 105.2), (225, 110), (229.4, 112.4), (229.6, 118), (233.4, 121.4), (232.8, 127), (236.4, 131), (236, 136.6), (239.6, 140), (240.6, 146), (244.4, 150)]
        zew = [(244.6, 150), (241.4, 133), (235, 119), (224, 105.2)]
        if strop is not STROP:
            lob, zew = lob[:7] + [(240.6, 133)], [(240.6, 133)] + zew[2:]
        P_ = dseg(lob, zew)
        bryla(S, P_, q + 'mgd', [('musc', .72)], .5, 1.2, .08)
        S.path(''.join('M%s %sQ%s %s %s %s' % tuple(f(v) for v in z) for z in ((229.6, 118, 232, 117, 234, 118.6), (232.8, 127, 235.8, 126, 238, 127), (236, 136.6, 238.6, 135.4, 241, 136))), stroke='cc', sw=.9, sop=.6)
    return d


def jezyk_dol(k):
    """Dolny brzeg i nasada języka dla przesuniętej kości gnykowej."""
    dl = k.T(JEZ_DOL)
    a, b = dl[-1], (90, 260.8)
    sp = [a] + [(a[0] + (b[0] - a[0]) * u + 0, a[1] + (b[1] - a[1]) * u + 4 * math.sin(math.pi * u)) for u in (.28, .55, .8)] + [b]
    return dl, sp


def ciesn_gora(S, q='', baza=(('musc', .38),)):
    """Jama ustna i łuki podniebienne przy podniebieniu ustawionym poziomo."""
    d = d_c([(62, 196), (70, 180)] + PODN_O + [(198, 158), (214, 160), (222, 176), (216, 204), (208, 232), (190, 250), (150, 220), (100, 232), (80, 240), (74, 226)])
    wneka(S, d, q + 'ust', baza, .7, None, None)
    lt = dseg([(222, 168), (221.6, 190), (222, 214), (224.4, 240)], [(224.4, 240), (217, 224), (213, 200), (212, 160)])
    S.path(lt, fill='bg')
    S.path(lt, fill='musc', fop=.5)
    S.path(smooth([(222, 168), (221.6, 190), (222, 214), (224.4, 240)]), stroke='cc', sw=1.1, sop=.8)
    mg = [(206, 196), (210.6, 198), (213.4, 207), (213.6, 218), (211, 226), (206, 228), (202, 222), (200.6, 210), (202.4, 200)]
    bryla(S, d_c(mg), q + 'mp', [('musc', .78)], .5, 1.1, .1)
    lp = dseg([(206, 158), (207, 178), (205.4, 194), (200, 212)], [(196, 212), (200, 194), (200, 176), (196, 158)])
    S.path(lp, fill='bg')
    S.path(lp, fill='musc', fop=.46)
    S.path(smooth([(206, 158), (207, 178), (205.4, 194), (200, 212)]), stroke='cc', sw=1, sop=.75)


def ciesn(S, q='', baza=(('musc', .38),)):
    """Jama ustna właściwa z łukami podniebiennymi i migdałkiem podniebiennym na ścianie bocznej."""
    d = d_c([(62, 196), (70, 180)] + PODN_O + [(198, 172), (210, 196), (215, 214), (212, 236), (206, 252), (190, 256), (150, 220), (100, 232), (80, 240), (74, 226)])
    def tex():
        S.path(smooth([(100, 168), (130, 163), (160, 164), (186, 171)]), stroke='cc', sw=9, sop=.05)
    wneka(S, d, q + 'ust', baza, .7, tex, None)
    # łuk tylny (podniebienno-gardłowy)
    lt = dseg([(204, 190), (211, 206), (216, 224), (219.6, 244), (222.6, 264)], [(222.6, 264), (216, 252), (210.4, 234), (206, 214), (200, 196)])
    S.path(lt, fill='bg')
    S.path(lt, fill='musc', fop=.5)
    S.path(smooth([(204, 190), (211, 206), (216, 224), (219.6, 244), (222.6, 264)]), stroke='cc', sw=1.1, sop=.8)
    S.path(smooth([(205, 197), (210, 211), (214, 228), (217.4, 246)]), stroke='bg', sw=1.8, sop=.6)
    # migdałek podniebienny między łukami
    mg = [(203.6, 211), (207.4, 213.4), (210.4, 222), (211, 233), (208.6, 241.6), (203.6, 243.6), (199, 238), (197.6, 226), (199.4, 215)]
    bryla(S, d_c(mg), q + 'mp', [('musc', .78)], .5, 1.1, .1)
    S.path('M203 220h.01M206.4 225h.01M202.6 229h.01M206 234h.01M202.6 237h.01', stroke='cc', sw=1.7, sop=.45)
    # łuk przedni (podniebienno-językowy)
    lp = dseg([(192, 170), (200, 186), (203, 200), (200.6, 214), (196, 226)], [(190, 226), (194, 212), (195.4, 199), (192, 184), (184, 166)])
    S.path(lp, fill='bg')
    S.path(lp, fill='musc', fop=.46)
    S.path(smooth([(192, 170), (200, 186), (203, 200), (200.6, 214), (196, 226)]), stroke='cc', sw=1, sop=.75)


NOZDRZE = [(15, 140.6), (20, 141.4), (26, 143.4), (31, 146.4)]


def skora(S, P0=PROFIL, P2=PROFIL2, sw=2):
    """Kontur skóry z otworem nozdrza przednich."""
    i = next(j for j, p in enumerate(P0) if p[1] > 140 and p[0] > 14)
    S.path(smooth(P0[:i + 1]), stroke='cc', sw=sw)
    S.path(dseg(P0[i + 2:], P2, closed=False), stroke='cc', sw=sw)
    S.path(smooth([P0[i], (21, 141.6), P0[i + 2]]), stroke='cc', sw=1, sop=.5)


def glowa(S, k, q='', pietra=None, wsp=.3, sc=SC_T, podn='zwisa', jez='spokoj', C6=None, det=1, wygas=True, nagl='pion', po_gardle=None, dol_rozsz=None, podstawa_=True, **kj):
    """Cała matryca w jednej pozie."""
    dol = k.dol
    tlo_ciala(S, q, dol=dol)
    if det:
        tluszczyk(S, poly([(41, 224), (47, 232), (46, 244), (42, 254), (43, 271), (52, 285), (66, 290), (90, 296), (130, 304), (147, 312), (156, 321), (155, 333), (152, 328), (143, 313.6), (112, 306), (65, 296), (50, 288), (41, 277), (36, 264), (35.4, 251), (38, 238)]), 3, 2, gest=1.3)
        tluszczyk(S, poly([(151, 330), (157, 324), (158.6, 340), (162, 360), (165, 372), (164, 396), (166, dol), (161, dol), (158.6, 400), (155, 372), (151, 356)]), 2.7, 5, gest=1.2)
    if podstawa_:
        podstawa(S, q)
    kregoslup(S, q, C6)
    tylna_sciana(S, sc, q, dol)
    jama_nosowa(S, q)
    gardlo(S, k, q, sc, pietra, podn, det, dol_rozsz, wsp)
    ciesn(S, q)
    krtan(S, k, q, nagl)
    tylna_krtan(S, k, q)
    if po_gardle:
        po_gardle()
    naglosnia(S, k, q, nagl)
    wargi(S, q)
    szczeki(S, q)
    dno_ust(S, k, q)
    jezyk(S, jez, q, **kj)
    gnykowa(S, k, q)
    podniebienie(S, podn, q)
    if wygas:
        S.rect(40, 0, 60, 22, fill=S.lingrad(q + 'wg', 0, 1, 0, 20, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))
    skora(S)
    if wygas:
        S.rect(145, dol - 26, 170, 28, fill=S.lingrad(q + 'wd', 0, dol - 25, 0, dol, [(0, 'bg', 0), (.9, 'bg', 1), (1, 'bg', 1)], 'userSpaceOnUse'))


SC_WAL = [(242.6, 139), (239.4, 144.6), (234.6, 149.6), (232.6, 155), (234.2, 161), (239, 167.4), (243.6, 175), (245.4, 186), (246.6, 200)] + [p for p in SC_T if p[1] > 210]


def grupa(S, name, fn):
    """Rysunek z fn() trafia do <defs> jako grupa do wielokrotnego użycia; zwraca funkcję wstawiającą."""
    n = len(S.body)
    fn()
    cz = S.body[n:]
    del S.body[n:]
    S.defs.append('<g id="%s" style="fill:none">%s</g>' % (S.id(name), '\n' + '\n'.join(cz) + '\n'))
    return lambda: S.add('<use href="#%s"/>' % S.id(name))


def pogrub(S, n, k=1.35):
    """Pogrubia kontury (kreski w kolorze tekstu bez przezroczystości) dodane od pozycji n – dla kadrów rysowanych w skali."""
    def r(m):
        return 'stroke:currentColor;stroke-width:%s%s' % (f(float(m.group(1)) * k), m.group(2))
    for i in range(n, len(S.body)):
        S.body[i] = _re.sub(r'stroke:currentColor;stroke-width:([\d.]+)([;"](?!stroke-linecap:round;stroke-linejoin:round;stroke-opacity))', r, S.body[i])


def kes(S, x, y, rx, ry, rot, q=''):
    """Kęs: ciepła żółć z obrysem, miękkim światłem i drobnymi okruchami."""
    P0 = affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 12), rx, ry), rot, origin=(0, 0))
    rnd = random.Random(4)
    c = [(x + a * (1 + rnd.uniform(-.05, .05)), y + b * (1 + rnd.uniform(-.05, .05))) for a, b in list(P0.exterior.coords)[:-1:4]]
    d = smooth(c, True)
    S.path(d, stroke='bg', sw=4.4, sop=.6)
    S.path(d, fill='hi')
    w_srodku(S, d, q + 'kes')
    S.path(d, stroke='yel', sw=9, sop=.22, attrs='transform="translate(-2 -2.4)"')
    S.path(d, stroke='yel', sw=4, sop=.28, attrs='transform="translate(-1.4 -1.6)"')
    S.path(d, stroke='bg', sw=3.4, sop=.6, attrs='transform="translate(1.7 2)"')
    S.eg()
    S.path(d, stroke='cc', sw=1.5)
