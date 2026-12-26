"""jezyk-miesnie-zewn: trzy mięśnie zewnętrzne języka z boku, warstwami; u dołu kierunki pociągania."""
from _K1_wspolne import *
from _P4_wspolne import wlokna, obrys_wl, _res
H = 528
S = Svg('jezyk-miesnie-zewn', H, 'Mięśnie zewnętrzne języka widziane z lewej strony: bródkowo-językowy, gnykowo-językowy i rylcowo-językowy, z przyczepami i kierunkiem działania')
SK, X0, Y0 = 1.2, 0, 62


def M(x, y):
    return (x * SK + 1.5, (y - Y0) * SK + 4)


# ----------------------------------------------------------------- geometria mięśni (włókna prowadzące)
BJ = [[(89.5, 256.6), (100, 243), (105.6, 229), (103, 213), (92, 203)],
      [(90.4, 256.8), (103, 240), (112, 217), (109, 189)],
      [(91, 257.4), (112, 237), (128, 211), (134, 181.4)],
      [(91.6, 258), (120, 239), (146, 213), (160, 183.4)],
      [(92, 259), (126, 244), (160, 223), (184, 200)],
      [(92, 260), (130, 252), (166, 243), (191.4, 232)],
      [(92, 261), (130, 262), (164, 263), (191, 267)],
      [(91.6, 262.6), (122, 273), (144, 285), (158, 297.4)]]
GJ = [[(153, 298.6), (147, 268), (137, 230), (116, 187)],
      [(162, 297), (157.6, 264), (150, 227), (138, 182.6)],
      [(174, 295), (170.6, 263), (166.6, 228), (160, 184.4)],
      [(187, 290.4), (184, 262), (180.4, 230), (175, 190.6)],
      [(203, 284), (197.4, 262), (192, 234), (186.6, 204)]]
RJ_OS = [(245.6, 144), (234.6, 164), (221, 183.4), (205.4, 198.4), (188, 206.6), (165, 208.4), (140, 205.4), (116, 202), (98, 202), (86, 206.6)]
RJ_W = lambda s, t: 5 + 9.6 * math.sin(math.pi * min(1, t * 1.9 + .06)) ** .8 * (t < .5) + (0 if t < .5 else 0) if t < .2 else (14.2 if t < .3 else max(3.2, 14.2 - (t - .3) * 14.5))
RP_OS = [(209, 195.6), (200, 206.6), (190.4, 216), (180, 223.4)]
ROG = [(161, 305.6), (174, 301.4), (188, 294.6), (201, 287), (209.4, 281.4)]


def miesien_(d, name, kolor, op, guides, n, seed, moc=.5, kontur=1.5, rzut=.16, jasny=None, step=3, m=13):
    def tex():
        wlokna(S, guides, n, seed, op=(.32, .28, .5), sw=(.75, 1.7, .75), m=m, step=step)
        if jasny:
            jasny()
    bryla(S, d, name, [(kolor, op)], moc, kontur, rzut, tex, .5)


def zuchwa_boczna(op=.5, sw=1.4):
    """Żuchwa „prześwietlona”: trzon, kąt i gałąź po stronie patrzącego."""
    z = [(88, 287), (124, 284), (160, 276.6), (192, 267), (212, 255.6), (222.6, 240), (229.6, 214), (233.6, 184), (236, 156), (239.4, 128), (243.4, 108), (243, 98.6), (235, 95), (226.4, 98), (224, 107), (218.6, 120), (210, 121.6),
         (203, 110), (196.6, 101.6), (190.6, 106), (190, 122), (190.4, 146), (187, 168), (178.6, 184)]
    S.path(smooth(z), stroke='cc', sw=sw, sop=op, dash='5 4')


def glowa_tlo():
    # sylwetka dolnej części twarzy i szyi
    seg = dseg(PROFIL[5:], PROFIL2, [(330, 474), (330, 50)])
    g = S.lingrad('sk', 210, 0, 300, 0, [(0, 'soft', .8), (1, 'soft', 0)], 'userSpaceOnUse')
    S.path(seg, fill=g)
    # jama ustna i gardło – spokojne tło za językiem
    P_ = [(60, 200), (70, 178)] + PODN_O + [(196, 160), (222, 150), (238, 170), (244, 220), (244, 270), (240, 300), (226, 326), (200, 330), (180, 318), (150, 290), (100, 262), (80, 244), (72, 224)]
    d = d_c(P_)
    g = S.lingrad('ju', 0, 262, 0, 326, [(0, 'musc', .2), (1, 'musc', 0)], 'userSpaceOnUse')
    S.path(d, fill=g)
    w_srodku(S, d, 'ju-c')
    for w, o in ((18, .03), (9, .05)):
        S.path(smooth(P_[:14]), stroke='cc', sw=w, sop=o)
    S.eg()


def podstawa_boczna():
    """Dolny brzeg kości skroniowej z wyrostkiem sutkowatym i rylcowatym."""
    dol = [(196, 86), (206, 90), (213, 97.4), (220, 94), (229, 89), (238, 90), (245.6, 96), (252, 101), (262, 103), (270, 107), (275, 119), (281, 132), (288.4, 136), (295.6, 129), (301, 112), (306, 94), (312, 78)]
    gora = [(312, 60), (260, 56), (196, 62)]
    P0 = pg(dol, gora)
    d = dseg(dol, gora)
    m = maska(S, 'mpb', 190, 50, 130, 100, 0, 64, 0, 92, [(0, 0), (1, 1)])
    m2 = maska(S, 'mpb2', 190, 50, 130, 100, 194, 0, 216, 0, [(0, 0), (1, 1)])
    # wyrostek rylcowaty wyrasta spod kości skroniowej ku dołowi i do przodu
    ax = cr_pts([(261, 96), (257, 112), (251.4, 129), (244.6, 146), (239.6, 158)], 8)
    p, l, r, c, s = vtube(ax, lambda s, t: 10.5 - 6.6 * t if t < .94 else 2.6, 2)
    ds = smooth(l[::4] + [l[-1]] + r[::-1][1::4] + [r[0]], True)
    bryla(S, ds, 'ryl', [('bone', 1)], .3, 1.6, .14, None, .7, cien='yel')
    S.add('<g %s><g %s>' % (m, m2))
    bryla(S, d, 'skr', [('bone', 1)], .32, 0, .1, lambda: gabka(S, P0, 9, 1.1, 5, .16, 5), .6, cien='yel')
    S.path(smooth(dol), stroke='cc', sw=1.6)
    S.eg()
    S.eg()


def jezyk_bryla(name='jz'):
    dl, sp = jezyk_dol(Krtan())
    d = dseg(JEZ['spokoj'], dl, sp, JEZ_PRZ, JEZ_DNO)
    g = JEZ['spokoj']
    def tex():
        S.path(smooth(g), stroke='musc', sw=16, sop=.22)
        S.path(smooth(g), stroke='bg', sw=7.6, sop=.5)
        # brodawki na grzbiecie
        c = _res(g[4:12], 46)
        S.path(''.join('M%s %sh.01' % (f(x), f(y)) for x, y in offset_poly(c, 2.4)), stroke='musc', sw=1.9, sop=.6)
    bryla(S, d, name, [('musc', .3)], .4, 1.9, .14, tex, .4)
    return d


def bj(name='bj', n=54):
    P0 = Polygon(obrys_wl(BJ)).buffer(1.2).buffer(-.6)
    d = geom_d(P0, .25)
    miesien_(d, name, 'musc', .7, BJ, n, 3, .3, None, 0)
    S.path(d, stroke='cc', sw=.9, sop=.4)
    # ścięgno początkowe
    S.path('M88 257.6L99 249.4L103 259.6L100 266L88.6 262Z', fill='bg', fop=.5)


def gj(name='gj', n=40):
    P0 = Polygon(obrys_wl(GJ)).buffer(0)
    d = geom_d(P0, .2)
    kr = cr_pts(GJ[0], 8)
    g = S.lingrad(name + 'g', 0, 184, 0, 224, [(0, 'musc', .42), (1, 'musc', .92)], 'userSpaceOnUse')
    def jasny():
        S.path(smooth([(114, 187), (138, 182.6), (160, 184.4), (175, 190.6), (187, 204)]), stroke='bg', sw=17, sop=.34)
    S.path(d, fill='bg', fop=.55)
    for w, o in ((6, .05), (2.5, .08)):
        S.path(d, stroke='cc', fill='cc', fop=.04, sw=w, sop=o, attrs='transform="translate(-1.8 1.4)"')
    w_srodku(S, d, name + 'x')
    S.path(d, fill='bg', fop=.8)
    S.path(d, fill=g)
    wlokna(S, GJ, n, 4, op=(.34, .3, .5), sw=(.8, 1.8, .8))
    for w, o in ((12, .08), (6, .12)):
        S.path(d, stroke='musc', sw=w, sop=o, attrs='transform="translate(-2 -2)"')
    jasny()
    S.eg()
    dol = [q[0] for q in GJ]
    S.path(smooth(GJ[0][:-1] + [(128, 211)]) if False else smooth(GJ[0]), stroke='cc', sw=1.4)
    S.path(smooth(GJ[-1]), stroke='cc', sw=1.4)


def rj(name='rj'):
    p, l, r, c, s = vtube(cr_pts(RJ_OS, 10), RJ_W, 1.5)
    d = smooth(l[::5] + [l[-1]] + r[::-1][::5] + [r[0]], True)
    # pęczek przyśrodkowy
    p2, l2, r2, c2, s2 = vtube(cr_pts(RP_OS, 10), lambda s, t: 9.4 - 3.4 * t, 1.5)
    d2 = smooth(l2[::4] + [l2[-1]] + r2[::-1][::4] + [r2[0]], True)
    def fib(LL, RR, n, sd):
        def t():
            rnd = random.Random(sd)
            D = ['', '', '']
            for k in range(n):
                u = (k + .5) / n
                w = [(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u) for a, b in zip(LL, RR)]
                i0, i1 = int(rnd.uniform(0, .06) * len(w)), int(rnd.uniform(.9, 1) * len(w))
                D[k % 3] += smooth(w[i0:i1][::7])
            for q, kl, sw, o in zip(D, ('cc', 'cc', 'bg'), (.8, .8, 1.1), (.4, .25, .55)):
                if q:
                    S.path(q, stroke=kl, sw=sw, sop=o)
        return t
    # szczelina w mięśniu gnykowo-językowym
    S.path('M186 214.4Q174 220 169.4 229.4Q181 229 188.4 220.6Z', fill='cc', fop=.5)
    bryla(S, d2, name + '2', [('art', .72)], .35, 1.2, .12, fib(l2, r2, 4, 2), .4, cien='art')
    S.path('M181.6 218.4Q176.6 222.4 173.6 227.6', stroke='cc', sw=1.6)
    bryla(S, d, name, [('art', .72)], .4, 1.5, .2, fib(l, r, 7, 1), .45, cien='art')


def gnyk():
    p, l, r, c, s = vtube(cr_pts(ROG, 8), lambda s, t: 10.4 - 4.6 * t if t < .8 else 6.7 + 1.2 * math.sin((t - .8) / .2 * math.pi) - (1.6 if t > .97 else 0), 1.5)
    d = smooth(l[::4] + [l[-1]] + r[::-1][::4] + [r[0]], True)
    bryla(S, d, 'rog', [('bone', 1)], .3, 1.6, .12, None, .6, cien='yel')
    gnykowa(S, Krtan(), 'g')


def scena():
    m = maska(S, 'mgl', -10, 50, 350, 310, 0, 62, 0, 350, [(0, 0), (.09, 1), (.87, 1), (1, 0)])
    S.add('<g %s>' % m)
    glowa_tlo()
    S.eg()
    S.path(smooth([(186, 158.6), (152, 155.2), (126, 155), (100, 157.4), (84, 161), (76, 166.4), (70.5, 176)]), stroke='cc', sw=1.3, sop=.45)
    podstawa_boczna()
    k = Krtan()
    wargi(S)
    naglosnia(S, k, 'n', [(189, 293), (194.6, 281), (200.4, 269), (204.4, 257), (205.4, 245)])
    dno_ust(S, k)
    szczeki(S, podn=False)
    jezyk_bryla()
    bj()
    gnyk()
    gj()
    rj()
    zuchwa_boczna()
    S.add('<g %s>' % m)
    skora(S)
    S.eg()


CHIP = {1: ('musc', .7), 2: ('musc', .95), 3: ('art', .85)}


def chip(x, y, n):
    S.rect(x, y - 9.4, 11, 11, 3, fill='bg')
    S.rect(x, y - 9.4, 11, 11, 3, fill=CHIP[n][0], fop=CHIP[n][1], stroke='cc', sw=1.1)
    if n == 1:
        S.rect(x, y - 9.4, 11, 11, 3, fill='bg', fop=.3)


# ----------------------------------------------------------------- małe schematy
def mini(i, x, y, sk=.56):
    q = 'm%d' % i
    S.g('transform="translate(%s %s) scale(%s)"' % (f(x - 46 * sk), f(y - 150 * sk), sk))
    dl, sp = jezyk_dol(Krtan())
    d = dseg(JEZ['spokoj'], dl, sp, JEZ_PRZ, JEZ_DNO)
    if i == 3:
        ax = cr_pts([(258, 112), (252, 129), (245, 146), (240, 157)], 6)
        _, l, r, _, _ = vtube(ax, lambda s, t: 11 - 6 * t, 3)
        S.path(smooth(l[::4] + [l[-1]] + r[::-1][::4] + [r[0]], True), fill='bone', stroke='cc', sw=2.2)
    S.path(d_c(ZUCHWA), fill='bone', stroke='cc', sw=2.4)
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.2)
    S.path(d, stroke='cc', sw=2.8)
    _, l, r, _, _ = vtube(cr_pts(ROG, 6), lambda s, t: 10.4 - 4 * t, 3)
    S.path(smooth(l[::4] + [l[-1]] + r[::-1][::4] + [r[0]], True), fill='bone', stroke='cc', sw=2.2)
    kl, op = CHIP[i]
    if i in (1, 2):
        GD = BJ if i == 1 else GJ
        dd = geom_d(Polygon(obrys_wl(GD)).buffer(0), .3)
        S.path(dd, fill=kl, fop=op if i == 2 else .6)
        wlokna(S, GD, 14, 2, op=(.4, .3, .6), sw=(1.3, 2, 1.4), t0=(0, .04), t1=(.94, 1))
        S.path(dd, stroke='cc', sw=1.8)
    else:
        _, l, r, _, _ = vtube(cr_pts(RJ_OS, 10), lambda s, t: RJ_W(s, t) * 1.12, 2)
        dd = smooth(l[::5] + [l[-1]] + r[::-1][::5] + [r[0]], True)
        S.path(dd, fill='bg')
        S.path(dd, fill=kl, fop=op, stroke='cc', sw=2)
    S.path(d_c(GNYK), fill='bone', stroke='cc', sw=2.2)
    STRZ = {1: [[(112, 204), (74, 200)], [(140, 148), (141, 192)]], 2: [[(74, 206), (116, 206)], [(150, 146), (150, 190)]], 3: [[(112, 186), (160, 166), (208, 134)]]}
    for pts in STRZ[i]:
        dd = smooth(pts)
        S.path(dd, stroke='bg', sw=10, sop=.9)
        S.path(dd, stroke='cc', sw=5, extra='marker-end:%s' % MS)
    S.eg()


if __name__ == '__main__':
    MS = S.marker('gs', 'cc', 1.75)
    S.g('transform="translate(1.5 %s) scale(%s)"' % (f(4 - Y0 * SK), SK))
    scena()
    S.eg()
    # ---- podpisy
    def lab(x, y, t, a='start', cel=None, od=None, sub=None):
        S.label(x, y, t, sub, anchor=a)
        if cel:
            for c in (cel if isinstance(cel, list) else [cel]):
                S.leader((od if isinstance(od, list) else [od]) + [M(*c)])
    S.text(66, 18, 'widok z lewej strony  ← przód', 11.5, 500, op=.85)
    S.path('M67 28.6H88', stroke='cc', sw=1.6, sop=.55, dash='5 4')
    S.text(94, 32.6, 'usunięta połowa żuchwy', 11.5, 500, op=.85)
    chip(70, 66, 3)
    S.text(85, 66, 'mięsień rylcowo-językowy')
    S.leader([(228, 66), M(223.4, 179)])
    lab(62, 94, 'grzbiet języka', cel=(112, 180), od=(112, 99))
    lab(162, 94, ['pęczek', 'boczny'], cel=(158, 208), od=(184, 114))
    lab(376, 118, ['wyrostek', 'rylcowaty'], 'end', (250, 132), (317, 114))
    lab(376, 168, ['pęczek', 'przyśrodkowy'], 'end', (189.6, 218), (330, 164))
    chip(258, 216, 2)
    lab(376, 216, ['mięsień gnykowo-', 'językowy'], 'end')
    S.leader([(254, 211.6), M(189, 236)])
    lab(376, 258, 'nagłośnia', 'end', (205.4, 254), (316, 254))
    lab(376, 292, 'kość gnykowa', 'end', [(206, 284.4), (163, 306)], (292, 290), sub='trzon i róg większy')
    lab(8, 322, 'żuchwa', cel=(63, 266), od=(30, 311))
    lab(60, 322, 'kolec bródkowy', cel=(88.4, 260), od=(102, 311), sub='górny guzek')
    chip(8, 362, 1)
    lab(23, 362, 'mięsień bródkowo-językowy', cel=(124, 238), od=(154, 350))
    # ---- działanie
    S.path('M12 375H368', stroke='cc', sw=.9, sop=.3)
    for i, (x, a, b) in enumerate(((8, 'wysuwa język', 'i przyciska go do dna'), (132, 'opuszcza grzbiet', 'i cofa język'), (256, 'ciągnie ku tyłowi', 'i ku górze')), 1):
        mini(i, x + 2, 400, .54)
        chip(x, 500, i)
        S.text(x + 15, 500, a, 11.5, 650)
        S.text(x + 15, 514, b, 11.5, 500, op=.88)
    zapis(S)
