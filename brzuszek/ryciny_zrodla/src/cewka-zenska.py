# Rycina cewka-zenska: przekrój pośrodkowy – cztery części cewki, dwa zwieracze, dwa miejsca mocnego zamknięcia; niżej przedsionek od dołu.
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T12_wspolne import *

H = 614
S = Svg('cewka-zenska', H, 'Cewka moczowa żeńska w przekroju pośrodkowym: cztery części, zwieracze i ujście zewnętrzne na brodawce cewkowej')
SK = 44.0                                   # px na cm
X0, Y0 = 201, 120                           # ujście wewnętrzne
KAT = math.radians(15)
DX, DY = -math.sin(KAT), math.cos(KAT)      # oś cewki: w dół i do przodu
NX, NY = math.cos(KAT), math.sin(KAT)       # w bok: ku tyłowi


def A(t, o=0):
    """punkt: t cm wzdłuż cewki od ujścia wewnętrznego, o jednostek ku tyłowi od osi"""
    return (X0 + DX * t * SK + NX * o, Y0 + DY * t * SK + NY * o)


def AA(L):
    return [A(t, o) for t, o in L]


T1, T2, T3, T4 = .48, 2.95, 3.62, 4.0       # granice części (cm)

# ================================================================== tło: skóra przedsionka, tkanka łączna, tłuszcz
WARGA = [(30, 262), (40, 288), (66, 314), (104, 333), (150, 345), (196, 345), (226, 332), (236, 314), (200, 292), (150, 280), (90, 268), (52, 256)]
S.path(d_zam(WARGA), fill='cc', fop=.07, attrs='transform="translate(1 3)"')
S.path(d_zam(WARGA), fill='bg'); S.path(d_zam(WARGA), fill='soft')
S.path(d_zam(WARGA), fill=lin(S, 'wa', 0, 270, 0, 346, [(0, 'musc', .5), (.5, 'musc', .22), (1, 'musc', .38)]))
S.path(d_otw(WARGA[1:8]), stroke='cc', sw=1.3, sop=.6)
S.path(d_otw([(74, 304), (110, 320), (152, 330), (194, 329)]), stroke='cc', sw=.9, sop=.25)

SKF = [(-20, 226), (12, 244), (32, 256), (37, 267), (48, 274), (58, 269), (68, 273), (90, 276), (112, 278.6), (126, 280.6)]     # skóra przed ujściem cewki
BR = [(126, 280.6), (135.5, 283.6), *AA([(4.06, -13), (4.2, -9), (4.24, -5), (4.14, -1.8)])]
MI = AA([(4.12, 4.6), (4.2, 8), (4.12, 14), (4.05, 20), (4.14, 27), (4.27, 34), (4.28, 38)])                                  # między ujściami
SKT = AA([(4.36, 45), (4.42, 51), (4.42, 60), (4.5, 76), (4.62, 98), (4.7, 126)])
PT0 = AA([(-1.7, 101), (-.8, 84), (0, 71.6), (.8, 63.6), (1.5, 59.5), (2.2, 58), (3.0, 57.4), (3.7, 58), (4.3, 60)])
dc = 'M-20 20L-20 226' + 'L' + smooth(SKF + BR[1:], False)[1:] + 'L' + smooth(MI, False)[1:] + 'L' + smooth(SKT[:3], False)[1:] + 'L' + smooth(PT0[:0:-1], False)[1:] + 'L%s L280 20Z' % P(A(-1.0, 44))
q = PT0 + AA([(4.45, 96), (3.7, 96), (2.2, 96), (.8, 98), (-.4, 104), (-1.0, 112)])
S.path(polyline(q) + 'Z', fill=lin(S, 'pr', *A(2, 57), *A(2, 92), [(0, 'soft', .95), (.4, 'soft', .6), (1, 'soft', 0)]))
S.path(dc, fill='bg'); S.path(dc, fill='soft3', fop=.72)
S.g(S.clip('c', dc))
# tkanka łączna miednicy (jaśniejsza) za spojeniem
tk = [(60, 20), (102, 60), (128, 120), (126, 176), (146, 226), (142, 262), (150, 300), (290, 330), (400, 320), (400, 20)]
S.path(d_zam(tk), fill='soft', fop=.85)
tluszcz(S, Polygon([(84, 152), (104, 166), (112, 184), (96, 194), (80, 200), (74, 170)]), r=5, seed=4, op=.4)
tluszcz(S, Polygon([(70, 256), (92, 226), (104, 222), (112, 240), (128, 262), (130, 274), (90, 270), (72, 268)]), r=5, seed=5, op=.4)
S.eg()

# ================================================================== przepona moczowo-płciowa (przed cewką i za pochwą)
PRZ = AA([(T2 - .42, -58), (T2 - .16, -38), (T2, -14), (T2, 30), (T2, 60), (T2 - .02, 80), (T2 + .3, 88), (T3 - .04, 82), (T3, 60), (T3, 30), (T3, -14), (T3 - .16, -38), (T3 - .4, -60), (T2 + .04, -70)])
dprz = d_zam(PRZ)
bryla(S, dprz, 'pm', fill='musc', cien='musc', moc=.5, kontur=1.6, rzut=.06)
wlokna(S, AA([(T2 - .3, -60), (T2 + .02, -30), (T2 + .1, 0), (T2 + .1, 82)]), AA([(T3 - .52, -62), (T3 - .2, -30), (T3 - .1, 0), (T3 - .1, 80)]), 6, op=.34, seed=2)

# ================================================================== pochwa
VL = 1.0
PO = AA([(-1.7, 64), (-.8, 48), (0, 35), (.8, 28), (T1 + 1.0, 24.4), (2.2, 23.4), (3.0, 23.4), (3.7, 23.6), (4.1, 26), (4.26, 31)])      # przednia ściana od przodu
PT = AA([(-1.7, 101), (-.8, 84), (0, 71.6), (.8, 63.6), (1.5, 59.5), (2.2, 58), (3.0, 57.4), (3.7, 58), (4.2, 60), (4.42, 56)])           # tylna ściana od tyłu
PI = AA([(-1.7, 80), (-.8, 63), (0, 51), (.8, 43), (1.5, 39.4), (2.2, 38.2), (3.0, 37.8), (3.7, 38), (4.27, 38)])
PJ = AA([(-1.7, 83.6), (-.8, 66.4), (0, 54), (.8, 45.8), (1.5, 42), (2.2, 41.2), (3.0, 41.4), (3.7, 42.4), (4.36, 45)])
d = smooth(PO, False) + 'L' + smooth(PI[::-1], False)[1:] + 'Z' + smooth(PJ, False) + 'L' + smooth(PT[::-1], False)[1:] + 'Z'
S.path(d, fill='bg'); S.path(d, fill='musc', fop=.62)
S.path(d, fill=lin(S, 'po', *A(2, 20), *A(2, 60), [(0, 'bg', .22), (.5, 'bg', 0), (1, 'art', .3)]))
dl = smooth(PI, False) + 'L' + smooth(PJ[::-1], False)[1:] + 'Z'
S.path(dl, fill='mix', fop=.8); S.path(dl, fill='cc', fop=.45)
for q, z in ((PI, -1), (PJ, 1)):
    S.path(smooth(q, False), stroke='bg', sw=3.4); S.path(smooth(q, False), stroke='soft', sw=2.6)
D = ''
for i in range(26):
    t = -.6 + i * .185
    for a, b in ((36, 28), (41, 50)):
        k = interp([(-.8, 25.5), (0, 13), (.8, 5.4), (1.5, 1.6), (2.2, .6), (4, .4)], t)
        w_ = 1 if i % 3 else .7
        p, q = A(t, a + k), A(t + .03, a + (b - a) * w_ + k)
        D += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(q[0]), f(q[1]))
S.path(D, stroke='cc', sw=.9, sop=.32)
for q in (PO, PT):
    S.path(smooth(q, False), stroke='cc', sw=1.7)
for q in (PI, PJ):
    S.path(smooth(q, False), stroke='cc', sw=.9, sop=.8)

q = [A(-1.75, 40), A(-1.75, 130), A(-.7, 120), A(-.7, 40)]
S.path(polyline(q) + 'Z', fill=lin(S, 'pg', *A(-1.62, 80), *A(-1.0, 80), [(0, 'bg', 1), (1, 'bg', 0)]))

# ================================================================== pęcherz (dolna część)
PZ = [(91, 8), (111, 44), (134, 78), (159, 108), (181, 130), (197, 138), (215, 137), (235, 125), (254, 102), (270, 74), (282, 42), (290, 8)]
PW = [(119, 8), (137, 39), (159, 70), (180, 96), (195, 114), (199, 124), (205, 124), (210, 114), (228, 103), (246, 80), (259, 52), (268, 26), (271, 8)]
dpz, dpw = d_otw(PZ) + 'Z', d_otw(PW) + 'Z'
S.path(dpz, fill='bg'); S.path(dpz, fill='musc', fop=.92)
S.path(dpz, fill=lin(S, 'pz', 100, 20, 300, 130, [(0, 'bg', .25), (.4, 'bg', 0), (1, 'art', .4)]))
pzp, pwp = Polygon(cr_pts(PZ, 6)).buffer(0), Polygon(cr_pts(PW, 6)).buffer(0)
kz = kat_do_linii(cr_pts(PZ, 6))
peczki(S, pzp.difference(pwp.buffer(4)).buffer(-1.4), kz, n=120, L=9, w=1.5, op=.3, seed=3, odst=5.4)
S.path(dpw, stroke='bg', sw=7); S.path(dpw, stroke='soft', sw=5.6); S.path(dpw, stroke='musc', sw=5.6, sop=.18)
S.path(dpw, fill='bg'); S.path(dpw, fill='hi', fop=.5)
S.path(dpw, fill=lin(S, 'pw', 150, 20, 240, 110, [(0, 'bg', .4), (.5, 'bg', 0), (1, 'yel', .22)]))
S.path(d_otw(PW), stroke='cc', sw=1.1, sop=.85)
S.path(d_otw(PZ), stroke='cc', sw=2)

# ================================================================== przegroda: wiotka tkanka u góry (ok. 1 cm), ścisła niżej
lu = Polygon(AA([(-.35, 38), (-.1, 20), (.3, 21), (.9, 21), (1.42, 21), (1.42, 22), (.9, 25), (.3, 31)]))
S.path(d_zam(AA([(-.12, 26), (.3, 23), (.9, 22.6), (1.42, 22.6), (1.44, 24), (.9, 27), (.3, 31), (-.08, 35)])), fill='bg', fop=.75)
D = ''
rnd = random.Random(4)
for i in range(12):
    t = .1 + i * .11
    b = interp([(0, 34), (.8, 28), (1.48, 24.4)], t)
    D += d_otw([A(t, 22.6), A(t + .05 * (1 if i % 2 else -1), (22.6 + b) / 2), A(t + .02, b)])
S.path(D, stroke='yel', sw=1, sop=.8)

# ================================================================== cewka: ściana mięśniowa, błona śluzowa, światło
R_ = 15.5
SC = lambda o0, o1, t0, t1: smooth(AA([(t0 + (t1 - t0) * i / 8, o0) for i in range(9)]), False) + 'L' + smooth(AA([(t1 - (t1 - t0) * i / 8, o1) for i in range(9)]), False)[1:] + 'Z'
dcw = SC(-R_, R_, .3, 4.08)
S.path(dcw, fill='bg'); S.path(dcw, fill='musc', fop=.66)
S.path(dcw, fill=lin(S, 'cw', *A(2, -R_), *A(2, R_), [(0, 'bg', .25), (.4, 'bg', 0), (1, 'art', .28)]))
for z in (-1, 1):
    wlokna(S, AA([(.5, z * 14), (2, z * 14), (3.9, z * 14)]), AA([(.5, z * 11), (2, z * 11), (3.9, z * 11)]), 3, op=.34, seed=6 + z)
    S.path(smooth(AA([(.42, z * R_), (2, z * R_), (4.0 + .02 * z, z * R_)]), False), stroke='cc', sw=1.5)


# zwieracz prążkowany: przekrojone okrężne pęczki przed cewką i za nią (od przepony prawie do pęcherza),
# w przeponie i tuż nad nią obejmują cewkę razem z pochwą
def peczek(t, o, w, h, prazki=True):
    c = A(t, o)
    a = math.degrees(KAT)
    S.ellipse(c[0], c[1], w / 2, h / 2, fill='bg', rot=a)
    S.ellipse(c[0], c[1], w / 2, h / 2, fill='art', fop=.85, stroke='cc', sw=1, rot=a)
    if prazki:
        D = ''
        for dy in (-.24, .02, .28):
            p, q = A(t + dy * h / SK, o - w * .36 * (1 - abs(dy) * .7)), A(t + dy * h / SK, o + w * .36 * (1 - abs(dy) * .7))
            D += 'M%s %sL%s %s' % (f(p[0]), f(p[1]), f(q[0]), f(q[1]))
        S.path(D, stroke='bg', sw=.9, sop=.8, cap='butt')


# pętle pasm widoczne za płaszczyzną cięcia (cienkie łuki)
for i in range(11):
    t = .86 + i * .2
    h = 7.4
    w = 5.4 + 1.6 * i / 10
    peczek(t, -R_ - 3 - .12 * i, w, h)
    if t < 2.9:
        peczek(t, R_ + 2.7, 5, h)
for t in (3.06, 3.3, 3.54):
    peczek(t, -R_ - 5.4, 8.4, 9)
    peczek(t, 65, 8.4, 9)
S.path(''.join(d_otw(AA([(t, -R_ - 1), (t + .12, 0), (t + .16, 28), (t + .1, 50), (t, 60)])) for t in (3.12, 3.42)), stroke='bg', sw=3, sop=.6)
S.path(''.join(d_otw(AA([(t, -R_ - 1), (t + .12, 0), (t + .16, 28), (t + .1, 50), (t, 60)])) for t in (3.12, 3.42)), stroke='art', sw=1.5, dash='4 2.6')

# zwieracz pęcherza (gładki): dwa przekroje z obu stron początku cewki
for z in (-1, 1):
    q = AA([(.02, z * 7.4), (-.02, z * 13), (.12, z * 18.4), (.42, z * 20), (.72, z * 17.4), (.86, z * 12.6), (.6, z * 8), (.3, z * 6.6)])
    d = d_zam(q)
    S.path(d, fill='cc', fop=.14, attrs='transform="translate(1 1.6)"')
    S.path(d, fill='bg'); S.path(d, fill='hi', fop=.55); S.path(d, fill='musc', fop=.42)
    kropki(S, wielokat(q).buffer(-1.6), 15, 1, 'art', .7, 5 + z)
    S.path(d, stroke='cc', sw=1.4)

# światło, błona śluzowa z grzebieniem na tylnej ścianie, barwy części
KOL = [(.02, T1, 'yel'), (T1, T2, 'mix'), (T2, T3, 'teal'), (T3, 4.06, 'oth')]
for a, b, k in KOL:
    S.path(SC(-9.4, 10.4, a, b), fill='bg'); S.path(SC(-9.4, 10.4, a, b), fill=k)
S.path(SC(-6, 7, -.04, 4.1), fill='bg'); S.path(SC(-6, 7, -.04, 4.1), fill='soft'); S.path(SC(-6, 7, -.04, 4.1), fill='musc', fop=.2)
KR = [(-.09, 6.4), (.06, 4), (.4, 1.3), (1, .9), (2, .7), (3, .9), (3.8, 1.6), (4.12, 2.6)]
grz = AA(KR) + AA([(4.12, 7), (3, 7), (2, 7), (1, 7), (0, 7)])
S.path(d_zam(grz), fill='bg'); S.path(d_zam(grz), fill='musc', fop=.42)
S.path(d_otw(AA([(-.09, -5), (.06, -3.2), (.4, -2.4), (2, -2.4), (3.6, -2.4), (4.12, -2.6)])) + 'L' + smooth(AA(KR)[::-1], False)[1:], fill='hi', stroke='cc', sw=.9)
S.path(d_otw(AA([(.3, -1), (2, -1), (3.7, -.8)])), stroke='yel', sw=1.3, sop=.9)

# ================================================================== spojenie, więzadło łonowo-pęcherzowe, splot żylny
ox, oy = X0 - 1.78 * SK - 1.51 * SK, Y0 + .78 * SK - 1.8 * SK
U = Uklad(ox, oy, SK)
wz = [(x - 7, y + 2) for x, y in [(112, 114), (128, 121), (150, 121.5), (172, 121), (188, 125), (193, 134), (188, 142), (172, 139), (152, 140), (132, 144), (116, 142)]]
S.path(d_zam(wz), fill='cc', fop=.1, attrs='transform="translate(1 2)"')
S.path(d_zam(wz), fill='bg'); S.path(d_zam(wz), fill='bone'); S.path(d_zam(wz), fill='yel', fop=.1)
wlokna(S, [(105, 119), (123, 125), (145, 126), (167, 125), (183, 130)], [(111, 142), (127, 144), (147, 140), (165, 139), (182, 142)], 8, .04, .96, kolor='yel', sw=1, op=.85, seed=3)
S.path(d_zam(wz), stroke='cc', sw=1.1, sop=.75)
for x, y, r in ((151, 161, 5.4), (137, 166, 6.2), (165, 157, 4), (149, 175, 6), (162, 169, 4.4), (134, 182, 4.8), (145, 190, 5.2), (158, 183, 4.2), (154, 197, 3.6), (136, 196, 3.4)):
    przekroj_naczynia(S, x, y, r, 'ven')
spojenie(S, U)

# ================================================================== łechtaczka (blado), obrys skóry, brodawka, ujścia
lec = [(107, 201), (91, 208), (75, 221), (58, 239), (46, 255), (43, 267), (50, 273), (58, 267), (63, 254), (76, 238), (92, 226), (108, 217)]
S.g('style="opacity:.62"')
bryla(S, d_zam(lec), 'le', fill='soft4', cien='mix', moc=.3, kontur=1.1, rzut=0)
S.eg()
br = BR + MI[:3] + AA([(3.8, 18), (3.7, 0), (3.8, -14)])
for q in (SKF + BR[1:], MI, SKT):
    S.path(d_otw(q), stroke='bg', sw=4.4, sop=.9); S.path(d_otw(q), stroke='soft', sw=3.4); S.path(d_otw(q), stroke='cc', sw=1.8)
S.path(d_otw(AA([(4.1, -2.4), (4.14, 2.8)])), stroke='yel', sw=2.6)
wygas(S, 'wt', -1, 0, 382, 48, 0, 24, 0, 46, a0=1, a1=0)
S.rect(-1, 0, 112, 350, fill=lin(S, 'wl', 0, 0, 108, 0, [(0, 'bg', 1), (.3, 'bg', .8), (.62, 'bg', .4), (1, 'bg', 0)]))
S.rect(222, 296, 92, 80, fill=lin(S, 'wp', 226, 0, 268, 0, [(0, 'bg', 0), (1, 'bg', 1)]))

# ================================================================== klamry części
def klamra(t0, t1, o, kol, z=5.5):
    e = .035
    tm = (t0 + t1) / 2
    r = min(.09, (t1 - t0) / 4)
    q = lambda t, d=0: P(A(t, o + d))
    d = 'M%sQ%s %sL%sQ%s %sQ%s %sL%sQ%s %s' % (q(t0 + e, -3.5), q(t0 + e), q(t0 + e + r), q(tm - r), q(tm), q(tm, z), q(tm), q(tm + r), q(t1 - e - r), q(t1 - e), q(t1 - e, -3.5))
    S.path(d, stroke=kol, sw=2.4)
    return A(tm, o + z)


OK_ = 94
for t in (0, T1, T2, T3, 4.05):
    S.path('M%sL%s' % (P(A(t, 23)), P(A(t, OK_ - 5))), stroke='cc', sw=.8, sop=.5, dash='2 2.6')
TIP = [klamra(a, b, OK_, k) for a, b, k in ((0, T1, 'yel'), (T1, T2, 'mix'), (T2, T3, 'teal'), (T3, 4.05, 'oth'))]

if BEZ:
    zapisz12(S); sys.exit()
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T12_cewka_napisy.py'), encoding='utf-8').read())
zapisz12(S)
