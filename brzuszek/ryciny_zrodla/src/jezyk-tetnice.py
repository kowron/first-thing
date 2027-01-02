"""jezyk-tetnice: tętnica językowa i jej gałęzie z lewej strony (szkic języka z jezyk-miesnie-zewn), w ramce język od dołu z zespoleniami."""
import importlib.util, os, sys
_a, sys.argv = sys.argv, sys.argv[:1]
from _T13_wspolne import *
from _T13_wspolne import _dec
sys.argv = _a
import _T13_wspolne as T
T.BEZ = BEZ = '--bez' in sys.argv
import _K1_wspolne as K1
_s = importlib.util.spec_from_file_location('jmz', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'jezyk-miesnie-zewn.py'))
Z = importlib.util.module_from_spec(_s)
_s.loader.exec_module(Z)

H = 540
S = Svg('jezyk-tetnice', H, 'Tętnica językowa i jej gałęzie z lewej strony: gałęzie grzbietowe, tętnica głęboka języka i tętnica podjęzykowa; w ramce zespolenia obu stron widziane od dołu')
Z.S = S
SK, X0, Y0 = 1.33, 31, 160
OX, OY = 6, 80
M = lambda x, y: ((x - X0) * SK + OX, (y - Y0) * SK + OY)
k = K1.Krtan()
SKORA2 = K1.PROFIL2[:9] + [(34.6, 253), (35.8, 268), (41, 282), (51, 294), (66, 303), (88, 311), (112, 317), (132, 321.4), (145, 328), (150, 337), (150, 350), (150.6, 366)]


# ------------------------------------------------------------------ rurki tętnicze
def tet(pts, w0, w1=None, halo=1.2, op=1.):
    """tętnica jako rurka: obwódka tła (skrzyżowania), obrys, kolor, pasek światła"""
    w1 = w0 if w1 is None else w1
    c = resample(cr_pts(pts, 10), 1.2)
    if halo:
        d, _, _ = tube(c, w0 + 1.5 + 2 * halo, w1 + 1.4 + 2 * halo)
        S.path(polyline(_dec(P_(d), .1)) + 'Z', fill='bg', fop=.85)
    d, _, _ = tube(c, w0 + 1.6, w1 + 1.4)
    S.path(polyline(_dec(P_(d), .08)) + 'Z', fill='cc', stroke='cc', sw=.3)
    d, _, _ = tube(c, w0, w1)
    S.path(polyline(_dec(P_(d), .08)) + 'Z', fill='art')
    if w0 > 2:
        hl = offset_poly(c, -w0 * .2)
        S.path(smooth(_dec(hl, .12)), stroke='bg', sw=round(w0 * .22, 2), sop=.5)
    return c


def P_(d):
    v = [float(q) for q in re.findall(r'-?[\d.]+', d)]
    return list(zip(v[::2], v[1::2]))


def galazki(lista, w=1.5, o=1.1):
    """cienkie gałązki jednym ruchem: obrys i kolor"""
    d = ''.join(smooth(p) for p in lista)
    S.path(d, stroke='cc', sw=round(w + o, 1))
    S.path(d, stroke='art', sw=w)


def wezyk(pts, n, amp, koniec=.55):
    """oś wężowata: n zgięć o amplitudzie amp (malejącej ku końcowi)"""
    c = resample(cr_pts(pts, 12), 1.)
    N = normals(c)
    m = len(c)
    out = []
    for i, (p, q) in enumerate(zip(c, N)):
        t = i / (m - 1)
        a = amp * min(1, t * 6) * (1 - (1 - koniec) * t) * math.sin(2 * math.pi * n * t)
        out.append((p[0] + q[0] * a, p[1] + q[1] * a))
    return out


# ------------------------------------------------------------------ tętnice (jednostki szkicu)
SZY = [(237.4, 331), (239.4, 322), (241.6, 306), (243, 284), (244, 262), (246, 240), (248.6, 220)]
JEZ_T = [(242.6, 283), (234, 277.6), (224, 275.6), (213, 278), (200, 283.4), (186, 287), (170, 286.4), (158, 283.6), (149.4, 281)]
GL_OS = [(149.4, 281), (142.6, 266), (134, 250), (124.6, 236), (115, 224), (105, 214.4), (95.6, 208), (87, 205)]
PODJ = [(149.4, 281), (147, 289), (139.6, 295.6), (128, 296), (114, 290), (101.6, 282), (95.4, 274), (94.4, 266), (98, 259)]
TWA = [(243.8, 267), (238.6, 256), (230, 248.6), (219.6, 249.6), (208, 257.4), (195, 266.4), (182, 273.4), (171.4, 276.8), (165.4, 273.6), (162.8, 266), (163.4, 257)]
PODB = [(172.6, 277), (166.6, 282.4), (158, 289), (150.6, 297), (145.4, 306.4), (137, 312.6), (124, 310.6), (110, 305), (99.6, 300)]
GRZ = [[(190, 286.4), (190.6, 270), (192.6, 250), (194.6, 230), (193.6, 212), (188.6, 200)], [(180, 287), (179.6, 268), (181, 246), (184, 224), (183.6, 206), (179, 193)]]


def dno():
    """bródkowo-gnykowy u góry, pod nim szczelina, najniżej żuchwowo-gnykowy"""
    def lin_(p, r, zw):
        return [(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u + zw * math.sin(math.pi * u)) for u in (0, .2, .4, .6, .8, 1)]
    a, b = lin_((86, 264), k.p(158, 298), -.6), lin_((84.6, 269), k.p(157, 304), .4)
    d = K1.dseg(a, b[::-1])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.55)
    S.path(''.join(smooth([(p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u) for p, r in zip(a, b)]) for u in (.3, .65)), stroke='cc', sw=.7, sop=.28)
    S.path(d, stroke='cc', sw=1.1, sop=.8)


def zuchwowo_gnykowy():
    c = [(77, 280.4), (92, 288.6), (110, 297), (130, 305), (146, 310.4), (161, 313)]
    d = K1.dseg([(x, y - 2.5) for x, y in c], [(x, y + 2.5) for x, y in c][::-1])
    S.path(d, fill='bg')
    S.path(d, fill='musc', fop=.95)
    S.path(''.join(smooth([(x, y + q) for x, y in cr_pts(c, 4)[a:-b:3]]) for q, a, b in ((-1.1, 1, 3), (.2, 3, 1), (1.4, 2, 2))), stroke='cc', sw=.6, sop=.3)
    S.path(smooth([(x, y - 1.7) for x, y in c[1:-1]]), stroke='bg', sw=.9, sop=.5)
    S.path(d, stroke='cc', sw=1.15)


def slinianka():
    P0 = poly([(97.6, 262), (95.6, 256), (98.6, 250.4), (107, 247.6), (118, 249), (128, 254.4), (134.4, 262), (135.6, 269), (130, 272.4), (119, 270.6), (107, 267.4)], True, 8)
    # ta sama ślinianka co w slinianki-polozenie: fiolet, płaty i zraziki
    from _K2_wspolne import gruczol
    gruczol(S, 'pj', P0, 'soft4', 'mix', (3, 4.4), (9.6, 14.5), 12, 1.35, (.7, 6), .42)


def scena():
    mg = maska(S, 'mgl', lin(S, 'mglg', 0, 156, 0, 352, [(0, 'bg', 0), (.09, 'bg', 1), (.9, 'bg', 1), (1, 'bg', 0)]), -10, 150, 360, 210)
    S.add('<g %s>' % mg)
    seg = K1.dseg(K1.PROFIL[5:], SKORA2, [(300, 370), (300, 50)])
    S.path(seg, fill=lin(S, 'sk', 214, 0, 268, 0, [(0, 'soft', .8), (1, 'soft', 0)]))
    P0 = [(60, 200), (70, 178)] + K1.PODN_O + [(196, 160), (222, 150), (238, 170), (244, 220), (244, 270), (240, 300), (226, 326), (200, 330), (180, 318), (150, 290), (100, 262), (80, 244), (72, 224)]
    S.path(d_c := K1.d_c(P0), fill=lin(S, 'ju', 0, 262, 0, 326, [(0, 'musc', .2), (1, 'musc', 0)]))
    K1.wargi(S)
    S.eg()
    K1.naglosnia(S, k, 'n', [(189, 293), (194.6, 281), (200.4, 269), (204.4, 257), (205.4, 245)])
    dno()
    S.add('<g %s>' % mg)
    K1.szczeki(S, podn=False)
    S.eg()
    dj = Z.jezyk_bryla()
    Z.bj(n=34)
    S.path(dj, fill='bg', fop=.3)
    S.path(dj, stroke='cc', sw=1.7)
    zuchwowo_gnykowy()
    Z.gnyk()
    m3 = maska(S, 'mgs', lin(S, 'mgsg', 0, 156, 0, 336, [(0, 'bg', 0), (.09, 'bg', 1), (.88, 'bg', 1), (1, 'bg', 0)]), -10, 150, 360, 190)
    S.add('<g %s>' % m3)
    S.path(K1.dseg(K1.PROFIL[K1.PROFIL.index((29.6, 146)):], SKORA2, closed=False), stroke='cc', sw=1.6)
    S.eg()


def gnykowo():
    """mięsień gnykowo-językowy: półprzezroczysta płyta nad tętnicą"""
    P0 = Polygon(Z.obrys_wl(Z.GJ)).buffer(0)
    d = geom_d(P0, .2)
    S.path(d, fill='cc', fop=.08, attrs='transform="translate(-1.6 1.6)"')
    S.path(d, fill='bg', fop=.06)
    S.path(d, fill=lin(S, 'gjg', 0, 184, 0, 240, [(0, 'musc', .32), (1, 'musc', .4)]))
    S.add('<g %s>' % S.clip('gjc', d))
    Z.wlokna(S, Z.GJ, 22, 4, op=(.28, .2, .34), sw=(.7, 1.4, .7))
    S.eg()
    S.path(smooth(Z.GJ[0]), stroke='cc', sw=1.3)
    S.path(smooth(Z.GJ[-1]), stroke='cc', sw=1.3)


def tetnice():
    # w głębi: językowa z gałęziami
    galazki([[(192.4, 252), (198, 248), (202.6, 243)], [(194.4, 232), (199, 226)], [(181, 244), (176.6, 232), (177.6, 222)], [(184, 222), (190, 214)], [(190.8, 268), (196.4, 263)]], 1.3)
    for q in GRZ:
        tet(q, 2.6, 1.5, .5)
    c = wezyk(GL_OS, 6.2, 3.3)
    gal = []
    for t, dx, dy in ((.12, -2, -26), (.24, 5, -34), (.37, 2, -34), (.5, 3, -30), (.62, 0, -27), (.74, -1, -21), (.86, -2, -15)):
        p = c[int(t * (len(c) - 1))]
        gal.append([p, (p[0] + dx * .2 + 1.6, p[1] + dy * .4), (p[0] + dx, p[1] + dy)])
        gal.append([(p[0] + dx * .3 + 1.2, p[1] + dy * .55), (p[0] + dx + 5, p[1] + dy * .86)])
    galazki(gal, 1.3)
    tet(PODJ, 3.4, 1.9, .8)
    tet([c[i] for i in range(0, len(c), 3)] + [c[-1]], 3.5, 1.6, .8)
    tet(JEZ_T, 4.8, 4., .8)
    gnykowo()


MS = None
S.g('transform="translate(%s %s) scale(%s)"' % (f(OX - X0 * SK), f(OY - Y0 * SK), SK))
scena()
tetnice()
slinianka()
# przebieg na wierzchu: szyjna zewnętrzna, twarzowa, podbródkowa
S.eg()
if '--rob' in sys.argv:
    pass
S.g('transform="translate(%s %s) scale(%s)"' % (f(OX - X0 * SK), f(OY - Y0 * SK), SK))
z = [(88, 287), (124, 284), (160, 276.6), (192, 267), (212, 255.6), (222.6, 240), (229.6, 214), (233.6, 184), (235, 162)]
S.path(smooth(z), stroke='cc', sw=1.3, sop=.45, dash='5 4')
ms = maska(S, 'msz', lin(S, 'mszg', 0, 226, 0, 330, [(0, 'bg', 0), (.17, 'bg', 1), (.86, 'bg', 1), (1, 'bg', 0)]), 200, 215, 80, 130)
tet(PODB, 3.4, 1.9, .9)
tet(TWA, 4.8, 3.9, .9)
# koniec tętnicy twarzowej ucięty tam, gdzie przechodzi na twarz
S.ellipse(163.4, 257, 2.7, 1.3, fill='cc')
S.ellipse(163.4, 257, 1.7, .7, fill='art')
S.add('<g %s>' % ms)
tet([(240.6, 307), (235.4, 300.6), (230.4, 302.4), (228, 310)], 4.4, 3.8, 1)
S.ellipse(228, 310.2, 2.7, 1.2, fill='cc')
S.ellipse(228, 310.2, 1.7, .6, fill='art')
tet(SZY, 9.8, 8.6, 1.2)
S.eg()
# zespolenie przez mięsień żuchwowo-gnykowy
galazki([[(114, 290), (116.6, 298), (115.6, 307)]], 1.3)
S.circle(116.3, 299.4, 3.1, fill='hi', stroke='cc', sw=1.1)
S.eg()


# ------------------------------------------------------------------ ramka: język od dołu
def ramka(y0, h):
    S.rect(6, y0, 368, h, 10, fill='soft', fop=.25, stroke='cc', sw=1, sop=.3)
    cx, b = 116, y0
    # dno jamy ustnej w łuku dolnych zębów
    U = cr_pts([(cx - 66, b + 54), (cx - 70, b + 74), (cx - 64, b + 95), (cx - 48, b + 112), (cx - 25, b + 122), (cx, b + 125), (cx + 25, b + 122), (cx + 48, b + 112), (cx + 64, b + 95), (cx + 70, b + 74), (cx + 66, b + 54)], 10)
    mu = maska(S, 'um', lin(S, 'umg', 0, b + 50, 0, b + 76, [(0, 'bg', 0), (1, 'bg', 1)]), cx - 100, b + 46, 200, 100)
    S.add('<g %s>' % mu)
    s_ = arclen(U)
    N = normals(U)
    zd = 1 if N[len(U) // 2][1] > 0 else -1
    # zęby dolne (korony), dziąsło
    zeby = [(-4.6, 9), (4.6, 9), (-14, 9.4), (14, 9.4), (-24.6, 11.4), (24.6, 11.4), (-36.8, 12), (36.8, 12), (-49.4, 12.4), (49.4, 12.4), (-64.6, 16.6), (64.6, 16.6), (-82, 16.6), (82, 16.6)]
    mid = s_[-1] / 2
    pas = polyline(U + offset_poly(U, 7 * zd)[::-1]) + 'Z'
    S.path(pas, fill='musc', fop=.55)
    D = ''
    for q, w in sorted(zeby):
        i = min(range(len(s_)), key=lambda j: abs(s_[j] - mid - q))
        p, n = U[i], (N[i][0] * zd, N[i][1] * zd)
        tx, ty = n[1], -n[0]
        h_ = 12.5 if abs(q) < 45 else 14
        K_ = [(-w * .43, 3), (-w * .5, h_ * .5), (-w * .47, h_ - 1.2), (-w * .3, h_), (w * .3, h_), (w * .47, h_ - 1.2), (w * .5, h_ * .5), (w * .43, 3), (0, 1.6)]
        D += smooth([(p[0] + tx * x + n[0] * y, p[1] + ty * x + n[1] * y) for x, y in K_], True)
    S.path(D, fill='bg')
    S.path(D, fill='ven', fop=.07, stroke='cc', sw=.9, sop=.55)
    dd = polyline(_dec(U, .1)) + 'L%s %sZ' % (f(cx), f(b + 40))
    dd = polyline(_dec(U, .1)) + 'Z'
    S.path(dd, fill='bg')
    S.path(dd, fill='musc', fop=.4)
    S.add('<g %s>' % S.clip('dnc', dd))
    miekki(S, poly([(cx - 58, b + 52), (cx + 60, b + 52), (cx + 52, b + 92), (cx + 2, b + 104), (cx - 50, b + 92)]), 'cc', .26, 6)
    # fałdy podjęzykowe – wzniesienia nad śliniankami
    for zn in (-1, 1):
        pasmo(S, [(cx + zn * 58, b + 82), (cx + zn * 43, b + 100), (cx + zn * 24, b + 109), (cx + zn * 6, b + 111)], 11, 'bg', .5, 3)
    S.eg()
    S.path(polyline(_dec(U, .1)), stroke='cc', sw=1.4)
    S.eg()
    # język uniesiony ku górze
    L_ = [(0, 7.6), (-12, 9), (-24.6, 15.4), (-35.6, 27), (-43.4, 43), (-46.4, 61), (-44, 79), (-35, 92)]
    ob = [(cx + x, b + y) for x, y in L_[::-1]] + [(cx - x * 1.02, b + y + .6) for x, y in L_[1:]] + [(cx + 20, b + 98.6), (cx, b + 101), (cx - 20, b + 98.6)]
    dj = smooth(ob, True)
    u = uzyj(S, 'rj', dj)
    cien_rzucony(S, u, 1.6, 3, 2.4, .16)
    u(fill='bg')
    u(fill='musc', fop=.36)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'musc', 26, 8, .5, '-4 -5')
    miekka_linia(S, u.h, 'bg', 14, 6, .7, '5 6')
    miekki(S, poly([(cx - 17, b + 36), (cx - 5, b + 40), (cx - 4, b + 92), (cx - 18, b + 92), (cx - 24, b + 62)]), 'bg', .35, 5)
    miekki(S, poly([(cx + 17, b + 36), (cx + 5, b + 40), (cx + 4, b + 92), (cx + 18, b + 92), (cx + 24, b + 62)]), 'bg', .2, 5)
    miekka_linia(S, smooth([(cx, b + 14), (cx, b + 48)]), 'cc', 3, 2.2, .2)
    S.eg()
    u(stroke='cc', sw=1.7)
    # fałdy strzępiaste (tło bez podpisu)
    for zn in (-1, 1):
        S.path(smooth([(cx + zn * 31, b + 88), (cx + zn * 34, b + 72), (cx + zn * 31, b + 56), (cx + zn * 23, b + 41), (cx + zn * 14, b + 32)]), stroke='cc', sw=.9, sop=.3)
    # wędzidełko
    w = [(cx, b + 50), (cx + 3.4, b + 62), (cx + 5, b + 78), (cx + 8.6, b + 92), (cx + 14, b + 101), (cx, b + 104.6), (cx - 14, b + 101), (cx - 8.6, b + 92), (cx - 5, b + 78), (cx - 3.4, b + 62)]
    dw = smooth(w, True)
    S.path(dw, fill='bg')
    S.path(dw, fill='musc', fop=.22)
    S.path(smooth([(cx + 2.6, b + 62), (cx + 4, b + 78), (cx + 7, b + 92), (cx + 11, b + 100)]), stroke='musc', sw=3, sop=.45)
    S.path(dw, stroke='cc', sw=1.1, sop=.85)
    # tętnice głębokie języka: każda oddaje gałązki tylko do swojej połowy
    G = []
    for zn in (-1, 1):
        c = wezyk([(cx + zn * 23, b + 99), (cx + zn * 20, b + 82), (cx + zn * 17.4, b + 62), (cx + zn * 14, b + 44), (cx + zn * 9.6, b + 28), (cx + zn * 6, b + 18)], 5, 2.9 * zn)
        G.append(c)
        gal = []
        for q, dx, dy in ((.1, 13, -9), (.24, 17, -11), (.38, 17.6, -13), (.52, 16, -13), (.66, 13, -12), (.8, 8, -9)):
            p = c[int(q * (len(c) - 1))]
            gal.append([p, (p[0] + zn * dx * .5, p[1] + dy * .3), (p[0] + zn * dx, p[1] + dy)])
            gal.append([(p[0] + zn * dx * .52, p[1] + dy * .33), (p[0] + zn * dx * .95, p[1] + dy * .2 + 1)])
        galazki(gal, 1.2, 1.)
    galazki([[(cx - 13.6, b + 43), (cx - 6, b + 40.4), (cx, b + 41), (cx + 6, b + 40.4), (cx + 13.6, b + 43)]], 1.1, 1.)
    for c in G:
        tet([c[i] for i in range(0, len(c), 3)] + [c[-1]], 3.6, 1.7, .5)
    # tętnice podjęzykowe na dnie, zespolone pod wędzidełkiem
    tet([(cx - 63.6, b + 78), (cx - 57, b + 93), (cx - 41, b + 106.4), (cx - 20, b + 113), (cx, b + 114.6), (cx + 20.6, b + 113), (cx + 41, b + 106), (cx + 57, b + 92.6), (cx + 63.6, b + 78)], 3.4, 3.4, .5)
    galazki([[(cx + zn * a, b + c), (cx + zn * (a + 1.6), b + c + 4.6), (cx + zn * (a - 1), b + c + 8.4)] for zn in (-1, 1) for a, c in ((14, 114), (30, 111), (45, 104.6))], 1.1, .9)
    S.circle(cx, b + 41, 3.6, fill='hi', stroke='cc', sw=1.2)
    S.circle(cx, b + 114.8, 4, fill='hi', stroke='cc', sw=1.2)
    return cx, b


CX, B0 = ramka(394, 148)
H = S.h = 548


def p1(x, y, nm, cel, sub=None, strona='l', przez=(), od=None, obok=None, size=12.5, dot=True):
    """podpis; od = punkt wyjścia odnośnika; obok = dopisek w tym samym wierszu"""
    nm = [nm] if isinstance(nm, str) else nm
    T.podp(S, x, y, nm, None, sub, strona, size=size)
    if obok:
        S.text(x + szr(nm[0], size) + 6, y, obok, 11.5, 500, op=.8)
    S.leader([od] + list(przez) + [cel], dot=dot)


if not BEZ:
    S.text(8, 17, 'widok z lewej strony  ← przód', 11.5, 500, op=.85)
    S.path('M8 28H28', stroke='cc', sw=1.6, sop=.55, dash='5 4')
    S.text(33, 32, 'usunięta połowa', 11.5, 500, op=.85)
    S.text(33, 45, 'żuchwy', 11.5, 500, op=.85)
    p1(128, 50, 'tętnica głęboka języka', M(111, 219), sub='trzon i wierzchołek', od=(140, 69))
    p1(374, 34, 'mięsień gnykowo-językowy', M(163, 194), strona='p', od=(270, 39), przez=[(258, 62)])
    p1(374, 84, ['gałęzie grzbietowe', 'języka'], M(195.2, 226), sub='nasada', strona='p', od=(298, 98))
    p1(374, 160, 'tętnica twarzowa', M(230, 248.8), strona='p', od=(294, 165))
    p1(374, 222, ['tętnica', 'szyjna', 'zewnętrzna'], M(242.6, 290), strona='p', od=(306, 233))
    # schodki pod brodą – od prawej: najwyżej
    p1(262, 320, 'tętnica językowa', M(219, 276.4), od=(266, 308), size=13.5)
    p1(184, 316, ['kość', 'gnykowa'], M(162.6, 309), od=(188, 305))
    p1(162, 348, 'mięsień żuchwowo-gnykowy', M(151, 311.4), od=(166, 337))
    p1(128, 365, 'tętnica podbródkowa', M(127, 311.6), od=(132, 354))
    S.circle(256, 361, 3.4, fill='hi', stroke='cc', sw=1.2)
    S.text(264, 365, 'zespolenie', 11.5, 500, op=.8)
    p1(93, 382, 'tętnica podjęzykowa', M(97.6, 278), obok='dno jamy ustnej', od=(96, 371))
    p1(8, 318, ['ślinianka', 'podjęzykowa'], M(101, 256), od=(50, 306))
    # ramka
    S.text(212, B0 + 21, 'Język uniesiony, od dołu', 14, 700, halo=False)
    p1(212, B0 + 46, 'małe zespolenie', (CX + 4.4, B0 + 41), sub=['tętnic głębokich języka;', 'połowy trzonu prawie oddzielone'], od=(208, B0 + 41.6), dot=False)
    p1(212, B0 + 94, 'wędzidełko języka', (CX + 2, B0 + 84), od=(208, B0 + 90))
    p1(212, B0 + 120, 'zespolenie', (CX + 4.8, B0 + 114.8), sub=['tętnic podjęzykowych'], od=(208, B0 + 116), dot=False)
    S.text(16, B0 + 21, ['strona', 'prawa'], 11.5, 500, op=.8, halo=False)
    S.text(172, B0 + 21, 'lewa', 11.5, 500, op=.8, halo=False)
    # zasięg zaopatrzenia: łuki nad grzbietem języka
    D = ''
    for q in ([(74, 199), (77.4, 191), (86.6, 182.4), (101, 175.6), (120, 171.4), (140, 169.4), (160, 170.8), (177, 176.6)], [(184, 180.6), (194.4, 189.6), (203.6, 205.4), (207.4, 225.4)]):
        c = [M(*p) for p in cr_pts(q, 6)]
        n0, n1 = normals(c)[0], normals(c)[-1]
        D += smooth(c[::3] + [c[-1]]) + 'M%s %sL%s %sM%s %sL%s %s' % tuple(f(v) for v in (c[0][0] - n0[0] * 3, c[0][1] - n0[1] * 3, c[0][0] + n0[0] * 3, c[0][1] + n0[1] * 3, c[-1][0] - n1[0] * 3, c[-1][1] - n1[1] * 3, c[-1][0] + n1[0] * 3, c[-1][1] + n1[1] * 3))
    S.path(D, stroke='cc', sw=1.3, sop=.55)
zapisz13(S)
