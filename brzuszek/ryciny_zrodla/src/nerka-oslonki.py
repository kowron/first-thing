import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *

PRZ = 60                      # całość przesunięta w dół, by zmieścić trzustkę (podpisy górne zostają pod nagłówkiem)
H = 632 + PRZ
S = Rys('nerka-oslonki', H, 'Osłonki lewej nerki w przekroju poprzecznym na wysokości wnęki, widok od dołu, oraz powiększenie ściany przedniej')
BEZ = '--bez' in sys.argv
ZX, DX, DY = 1.08, -15, 106
CX, CY, SK = 176 * ZX + DX, 117 * ZX + DY, 24 * ZX
q2 = math.sqrt(.5)


def t(*pts):
    """wspólne powiększenie i przesunięcie całego rysunku"""
    pts = pts[0] if len(pts) == 1 and isinstance(pts[0], list) else list(pts)
    return [(x * ZX + DX, (y - 100) * ZX + DY) for x, y in pts]


def K(u, v):
    """układ nerki (cm): u od wnęki ku brzegowi bocznemu, v ku powierzchni tylnej"""
    return (CX + SK * q2 * (u - v), CY + SK * q2 * (u + v))


def KK(pts):
    return [K(*p) for p in pts]


# ---------------------------------------------------------------- kształty
ZEW = [(-2.3, -.95), (-2.56, -1.25), (-2.36, -1.7), (-1.65, -2.04), (-.7, -2.18), (.5, -2.12), (1.62, -1.74), (2.5, -1.02), (2.88, -.1), (2.7, .84), (1.92, 1.46), (.8, 1.72), (-.5, 1.8), (-1.7, 1.78),
       (-2.55, 1.6), (-2.94, 1.24), (-2.7, .9)]
ZAT = [(-2.0, .86), (-1.35, .92), (-.8, .74), (-.35, .92), (.15, .78), (.62, .32), (.5, .08), (.7, -.28), (.42, -.7), (-.1, -.66), (-.55, -.98), (-1.1, -.86), (-1.7, -.94)]
g_ner = W(KK(ZEW + ZAT))

FP = t((88, 121), (112, 126), (136, 138), (160, 140), (178, 150), (188, 157), (199, 161.5), (216, 174), (235, 193), (248, 217), (254, 236), (261, 247))          # blaszka przednia
FT = t((261, 247), (253, 258), (248, 276), (237, 295), (216, 308.5), (190, 314), (163, 311), (140, 302), (122, 286), (115, 265), (116, 242), (112, 219), (103, 201), (92, 187), (82, 178))  # blaszka tylna
FM = t((82, 178), (77, 160), (80, 138), (88, 121))
g_fas = Polygon(cr_pts(FP, 10) + cr_pts(FT, 10)[1:] + cr_pts(FM, 10)[1:]).buffer(0)
# trzon trzustki: przed naczyniami nerkowymi i powięzią, za otrzewną (współrzędne gotowe); przykrywa korzeń aż po wnękę
TRZ_P = [(-24, 73), (2, 69.5), (28, 70.5), (54, 76.5), (80, 87), (104, 99), (122, 109.5), (136, 119)]
TRZ_T = [(143.5, 127.5), (143, 134), (136, 136), (124, 132.5), (106, 125.5), (84, 118.5), (62, 108), (38, 101), (12, 98.5), (-24, 100)]
OTR = [(-24, 66), (2, 62.5), (29, 63.5), (56, 69.5), (83, 80.5), (107, 92.5), (126, 103.5), (142, 115), (156, 129), (170, 144.5)] + t((187, 150.5), (198, 150), (207, 139), (220, 130), (237, 127), (253, 129.5), (264, 139), (269.5, 150), (274, 156), (278.5, 148), (281, 126), (282.5, 98), (283.5, 70))

S.add('<g transform="translate(0 %d)">' % PRZ)
# ---------------------------------------------------------------- mięśnie grzbietu (tło, wygaszone ku dołowi)
gz = lambda n, k, a: S.lingrad(n, 0, 318, 0, 392, [(0, k, a), (.45, k, a * .8), (1, k, 0)], 'userSpaceOnUse')
grz = [(-6, 300), (60, 296), (110, 306), (150, 334), (196, 352), (240, 360), (262, 352), (274, 372), (250, 398), (150, 404), (-6, 404)]
S.path(d_z(grz), fill=gz('gz1', 'musc', .34))
peczki4(S, W(grz).buffer(-5), lambda x, y: .3 + .25 * math.sin(x / 50), n=110, L=9, w=1.2, kolor=gz('gz2', 'cc', .17), op=1, seed=4, odst=8.5)

# tkanka zaotrzewnowa
zao = OTR + t((290, 200), (284, 262), (262, 312), (240, 330), (222, 326), (180, 324), (118, 296), (100, 262), (100, 222), (84, 192), (56, 168), (-6, 162))
S.path(d_z(zao), fill='soft3', fop=.5)

# ---------------------------------------------------------------- mięśnie
psoas = t((50, 178), (62, 170), (76, 172), (88, 182), (98, 197), (106, 212), (109.5, 230), (108.5, 250), (112, 268), (112, 276), (98, 272), (76, 258), (52, 246), (48, 222))
bryla(S, 'ps', d_z(psoas), baza='musc', ton='musc', t0=.05, t1=.6, glebia=9, kontur=0, rzut=(1.4, 2), blask=.42)
peczki4(S, W(psoas).buffer(-3.5), lambda x, y: 1.15 + (x - 80) * .008, n=85, L=9, w=1.5, op=.24, seed=6, odst=6)
S.uz('ps', stroke='cc', sw=1.8)
czw = t((112, 284), (126, 291), (140, 302), (160, 313), (184, 320), (210, 321), (229, 325), (235, 333), (227, 342), (206, 346), (176, 343), (146, 330), (124, 309), (112, 296))
bryla(S, 'cz', d_z(czw), baza='musc', ton='musc', t0=.05, t1=.6, glebia=8, kontur=0, rzut=(1.4, 2.2), blask=.42)
peczki4(S, W(czw).buffer(-2.8), kat_do_linii(t((116, 290), (150, 316), (185, 330), (232, 334))), n=75, L=10, w=1.5, op=.24, seed=8, odst=5.4)
S.uz('cz', stroke='cc', sw=1.8)
# mięsień poprzeczny brzucha: rozcięgno i brzusiec; na zewnątrz bladym tłem reszta ściany
os_p = t((254, 319), (270, 299), (281, 266), (288, 222), (290, 170), (288, 118), (286, 68))
os_s = t((251, 336), (274, 313), (287.5, 271), (295, 224), (297, 170), (295, 118), (293, 68))
g_pop = vtube(cr_pts(os_p, 12), lambda s, u: 3 + 8 * min(1, u * 4))[0]
g_sk = vtube(cr_pts(os_s, 12), lambda s, u: 3 + 5 * min(1, u * 3))[0]
S.path(gd(g_sk), fill='musc', fop=.32)
S.path(gd(g_pop), fill='bg')
S.path(gd(g_pop), fill='musc', fop=.85)
peczki4(S, g_pop.buffer(-1.4), kat_do_linii(cr_pts(os_p, 12)), n=55, L=11, w=1.2, op=.27, seed=9, odst=5)
S.path(gd(g_pop), stroke='cc', sw=1.4)
wst(S, t((231, 334), (242, 331), (251, 324), (259, 312)), 3.8, 'bone', kontur=1.3, swiatlo=.4)

# ---------------------------------------------------------------- kręg (przylega do mięśni)
tr = t((-8, 160), (12, 158), (34, 160), (50, 168), (57, 185), (55, 206), (54, 226), (58, 243), (76, 253), (99, 266), (119, 279), (124.5, 287.5), (117, 294.5), (99, 292), (76, 285), (58, 281), (50, 291), (30, 307), (8, 316), (-8, 318))
bryla(S, 'kr', d_z(tr), baza='bone', ton='yel', t0=.02, t1=.22, glebia=9, kontur=0, rzut=(1.2, 1.6), blask=.4)
kan = t((-8, 246), (8, 244), (24, 249), (33, 262), (29, 277), (14, 287), (-8, 290))
jamki(S, W(tr).buffer(-4).difference(W(kan).buffer(3)), n=300, L=2.3, w=2.2, op=.34, seed=3, odst=5)
S.uz('kr', stroke='cc', sw=1.9)
S.path(d_z(kan), fill='bg', stroke='cc', sw=1.3)
S.path(d_z(kan), fill='soft4', fop=.5)
S.ellipse(-3, 286, 17, 12.5, fill='soft3', stroke='cc', sw=1, sop=.55)

# ---------------------------------------------------------------- torebka tłuszczowa
S.path(gd(g_fas), fill='bg')
S.path(gd(g_fas), fill='soft3')
S.path(gd(g_fas), fill=S.lingrad('tl-g', .2, .1, .7, 1, [(0, 'yel', 0), (1, 'yel', .16)]))
tluszcz4(S, g_fas.buffer(-1.8).difference(g_ner.buffer(2.6)), r=5.4, seed=5, op=.5)

# ---------------------------------------------------------------- nerka
S.path(gd(g_ner), fill='cc', fop=.13, attrs='transform="translate(2 3.2)"')
bryla(S, 'ne', gd(g_ner, .1), baza='soft', ton='musc', t0=.26, t1=.56, glebia=9, kontur=0, rzut=None, blask=.35)


def piramida(w, b0, b1, pap=.26, wyp=.17):
    """w – brodawka (u, v); b0, b1 – końce podstawy; zwraca punkty obrysu"""
    (wx, wy), (ax, ay), (bx, by) = w, b0, b1
    mx, my = (ax + bx) / 2, (ay + by) / 2
    L = math.hypot(mx - wx, my - wy)
    dx, dy = (mx - wx) / L, (my - wy) / L
    nx, ny = -dy, dx
    s = 1 if (ax - mx) * nx + (ay - my) * ny > 0 else -1
    return [(wx - dx * .07, wy - dy * .07), (wx + nx * s * pap * .75 + dx * .08, wy + ny * s * pap * .75 + dy * .08),
            (wx + (ax - wx) * .5 + nx * s * .04, wy + (ay - wy) * .5 + ny * s * .04), (ax - dx * .12, ay - dy * .12), (ax + (mx - ax) * .22 + dx * .09, ay + (my - ay) * .22 + dy * .09),
            (mx + dx * wyp, my + dy * wyp), (bx + (mx - bx) * .22 + dx * .09, by + (my - by) * .22 + dy * .09), (bx - dx * .12, by - dy * .12),
            (wx + (bx - wx) * .5 - nx * s * .04, wy + (by - wy) * .5 - ny * s * .04), (wx - nx * s * pap * .75 + dx * .08, wy - ny * s * pap * .75 + dy * .08)]


PIR = [((-1.12, -.8), (-1.95, -1.54), (-.62, -1.7)), ((.24, -.62), (.08, -1.68), (1.46, -1.34)), ((.62, .04), (2.24, -.64), (2.26, .44)), ((.02, .74), (1.6, 1.08), (.32, 1.34)), ((-.98, .84), (-.48, 1.4), (-1.8, 1.4))]
for i, (w, a, b) in enumerate(PIR):
    d = d_z(KK(piramida(w, a, b)))
    far = max(math.hypot(x - K(*w)[0], y - K(*w)[1]) for x, y in KK(piramida(w, a, b)))
    S.path(d, fill='bg')
    S.path(d, fill=S.radgrad('pg%d' % i, *K(*w), far, [(0, 'mix', .2), (.3, 'mix', .4), (.65, 'mix', .62), (1, 'mix', .92)], units='userSpaceOnUse'))
    D = ''
    W_, A_, B_ = K(*w), K(*a), K(*b)
    for j in range(1, 8):
        u = j / 8
        q = (A_[0] + (B_[0] - A_[0]) * u, A_[1] + (B_[1] - A_[1]) * u)
        e = .04 + .1 * (j % 2)
        D += 'M%s %sL%s %s' % (f(q[0] + (W_[0] - q[0]) * e), f(q[1] + (W_[1] - q[1]) * e), f(q[0] + (W_[0] - q[0]) * .8), f(q[1] + (W_[1] - q[1]) * .8))
    S.path(D, stroke='bg', sw=1, sop=.5)
    S.path(D, stroke='mix', sw=.7, sop=.8, attrs='transform="translate(.9 .3)"')
    S.path(d, stroke='cc', sw=1.1, sop=.8)
kora = g_ner.buffer(-3.6)
for w, a, b in PIR:
    kora = kora.difference(W(KK(piramida(w, a, b))).buffer(1.8))
kropki(S, kora, 130, .9, 'art', .5, 3)

# torebka włóknista: na powierzchni gruba obwódka, przez wnękę cieńsza wchodzi do zatoki
d_ner = gd(g_ner, .1)
S.path(d_ner, stroke='cc', sw=3.6)
S.path(d_ner, stroke='oth', sw=1.7)
kz = cr_pts(KK(ZEW), 10)
dk = polyline(LineString(kz).simplify(.12).coords)
S.path(dk, stroke='cc', sw=6)
S.path(dk, stroke='oth', sw=3.4)
S.path(dk, stroke='bg', sw=.9, sop=.5, attrs='transform="translate(-.5 -.6)"')

fp = d_o(t((87, 121), (81, 138), (79, 158), (84, 178)))
S.path(fp, stroke='cc', sw=4.8)
S.path(fp, stroke='mix', sw=3.2)
S.path(fp, stroke='bg', sw=.9, sop=.45)

# ---------------------------------------------------------------- aorta (tło) i korzeń: miedniczka z tyłu, tętnica, żyła z przodu
ax_, ay_ = t((37, 135))[0]
S.circle(ax_ + 1.4, ay_ + 2, 17, fill='cc', op=.12)
S.circle(ax_, ay_, 17, fill='bg')
S.circle(ax_, ay_, 17, fill='art', fop=.72, stroke='cc', sw=1.7)
S.circle(ax_, ay_, 12.6, fill='bg')
S.circle(ax_, ay_, 12.6, fill='art', fop=.2, stroke='cc', sw=.8, sop=.5)

mied = [(t((99, 190), (112, 189.5)) + KK([(-2.35, .36), (-1.5, .22), (-.7, .1)]), 10.5, 14), (KK([(-1.1, .15), (-.4, .1), (.1, .06), (.42, .04)]), 13, 9.5),
        (KK([(-.95, .12), (-.5, .3), (-.12, .5), (-.02, .6)]), 11, 9), (KK([(-1.6, .24), (-1.2, .4), (-1.02, .58), (-.98, .68)]), 10, 9)]
Um = rysuj_rurki(S, mied, 'bg', obrys=1.6, swiatlo=None)
S.path(gd(Um), fill='yel', fop=.34)
S.path(d_o(t((102, 192.5)) + KK([(-2.2, .5), (-1.4, .4), (-.6, .22), (.2, .18)])), stroke='yel', sw=2.8, sop=.3)
xk, yk = t((99, 190))[0]
S.ellipse(xk, yk, 3.4, 6.2, fill='bg', stroke='cc', sw=1.5)
S.ellipse(xk, yk, 3.4, 6.2, fill='yel', fop=.5)
S.ellipse(xk + .4, yk, 1.7, 3.8, fill='cc', fop=.7)
tet = [(t((52, 143), (68, 147), (90, 153.5), (112, 164)) + KK([(-2.35, -.2), (-1.6, -.26)]), 8, 6.4), (KK([(-1.75, -.25), (-1.1, -.28), (-.5, -.3), (.1, -.32), (.75, -.48), (1.25, -.62)]), 6, 2),
       (KK([(-1.75, -.25), (-1.0, -.32), (-.3, -.5), (-.02, -.9)]), 4, 1.8)]
rysuj_rurki(S, tet, 'art', obrys=1.5)
zyl = [(t((-6, 111), (20, 110), (46, 113), (72, 122), (98, 137)) + KK([(-2.35, -.68), (-1.5, -.6)]), 12.5, 9.5), (KK([(-1.75, -.63), (-1.0, -.55), (-.5, -.62), (-.3, -1.05), (-.24, -1.5)]), 7, 2.4),
       (KK([(-1.75, -.63), (-1.2, -.5), (-.6, -.42), (-.15, -.46)]), 5, 3)]
rysuj_rurki(S, zyl, 'ven', obrys=1.6)

# ---------------------------------------------------------------- pasma łącznotkankowe od powięzi do błony włóknistej
PAS = [((143, 303), K(-.35, 1.84), 3), ((172, 312), K(.75, 1.8), -3), ((206, 310.5), K(1.78, 1.6), 3), ((238, 293), K(2.6, 1.02), -2), ((116, 247), K(-1.75, 1.82), 0)]
for a, b, w in PAS:
    a = t(a)[0]
    d = d_o([a, ((a[0] + b[0]) / 2 + w, (a[1] + b[1]) / 2), b])
    S.path(d, stroke='bg', sw=4.2, sop=.9)
    S.path(d, stroke='mix', sw=1.9)


# ---------------------------------------------------------------- powięź: blaszki, połączenie z boku, osłonka naczyń
def fas(pts, w=3.4, halo=True):
    d = d_o(pts)
    if halo:
        S.path(d, stroke='bg', sw=w + 3.2, sop=.85)
    S.path(d, stroke='cc', sw=w + 1.6)
    S.path(d, stroke='mix', sw=w)
    S.path(d, stroke='bg', sw=.9, sop=.45)


fas(t((260, 246), (268, 243), (276, 236), (281, 230)), 4.6)


def ogon(pts, w0=3.4, w1=.9):
    """powięź cieniejąca w osłonkę naczyń"""
    c = cr_pts(pts, 10)
    for dod, k in ((1.6, 'cc'), (0, 'mix')):
        g = vtube(c, lambda s_, u: (w0 + dod) * (1 - u) + (w1 + dod * .6) * u)[0]
        S.path(gd(g), fill=k)
    S.path(smooth(c[:-6:3], False), stroke='bg', sw=.8, sop=.45)


fas(FP)
fas(FT[:-1])
ogon(t((112, 126), (88, 121), (70, 112), (48, 104.5), (26, 102), (6, 102.5)))
ogon(t((103, 201), (92, 187), (81, 174.5), (69, 161.5), (56, 152.5)))

# ---------------------------------------------------------------- okrężnica zstępująca, przyklejona do blaszki przedniej
ox, oy = t((242.5, 157))[0]
g_ok = nieregularna(ox, oy, 28, 25.5, 42, .06, 6, 5)
jelito(S, 'ok', g_ok, sciana=5, amp=5, lam=15, seed=4, kontur=1.8, ton='musc', t0=.12, t1=.45, dno=.3)

# ---------------------------------------------------------------- trzon trzustki (przekrój wzdłuż długiej osi; zrazikowy brzeg)
g_tr = W(cr_pts(TRZ_P + TRZ_T[:2], 10) + cr_pts(TRZ_T[1:], 10))
rn = random.Random(11)
rdz = g_tr.buffer(-3.2)
c, q, L_ = [], 0, rdz.exterior.length
while q < L_:                                      # miękkie zraziki różnej wielkości na brzegu
    e = rn.uniform(3.6, 4.8)
    c.append(rdz.exterior.interpolate(q + e).buffer(e))
    q += e * 1.72
g_tr = unary_union([rdz] + c).buffer(.7).buffer(-1).buffer(.3)
bryla(S, 'tr', gd(g_tr, .12), baza='soft3', ton='yel', t0=.16, t1=.56, glebia=7, kontur=0, rzut=(1.4, 2.6), rzut_op=.16, blask=.4)
zraziki(S, g_tr.buffer(-1.2), n=85, r=4.3, kolor='yel', op=.85, sw=1.1, seed=5)
S.uz('tr', stroke='cc', sw=1.8)

# ---------------------------------------------------------------- otrzewna i jama otrzewnej
dj = polyline(LineString(cr_pts(OTR, 8)).simplify(.15).coords) + 'L%s 6L-24 6Z' % f(OTR[-1][0])
S.path(dj, fill=S.lingrad('ja', 150, 55, 133, 153, [(0, 'teal', 0), (1, 'teal', .3)], 'userSpaceOnUse'))
S.path(d_o(OTR), stroke='bg', sw=5.6)
S.path(d_o(OTR), stroke='teal', sw=3.4)
# wygaszenie ściany u góry
S.rect(287, 40, 60, 60, fill=S.lingrad('wg', 0, 72, 0, 100, [(0, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))

# ================================================================ powiększenie ściany przedniej
FY = 440
S.rect(9, FY, 362, 184, 12, stroke='cc', sw=1.2, sop=.45, dash='5 4')
XL, XR = 18, 212


def luk(x, y):
    """łagodnie wypukła powierzchnia"""
    return y + FY - 440 - 6 * math.sin(math.pi * (x - XL) / (XR - XL) * .92 + .15)


def war(y0, x0=XL, x1=XR, n=9):
    return [(x0 + (x1 - x0) * i / (n - 1), luk(x0 + (x1 - x0) * i / (n - 1), y0)) for i in range(n)]


def pole(y0, y1, x0=XL, x1=XR):
    return Polygon(cr_pts(war(y0, x0, x1), 6) + cr_pts(war(y1, x0, x1), 6)[::-1]).buffer(0)


XS = 92                       # tu kończą się odcięte warstwy zewnętrzne
w_srodku(S, 'M%s %sL%s %sL%s %sL%s %sZ' % (XL, FY + 4, XR, FY + 4, XR, FY + 181, XL, FY + 181), 'pw-c')
g = pole(552, 640)
S.path(gd(g), fill='soft')
S.path(gd(g), fill=S.lingrad('ko', 0, 550, 0, 622, [(0, 'musc', .5), (1, 'musc', .4)], 'userSpaceOnUse'))
rnd = random.Random(8)
D = ''
for i in range(26):
    x = XL + 4 + i * 7.6
    if i % 5 in (0, 1):
        y = luk(x, 566 + rnd.uniform(-3, 5))
        D += 'M%s %sL%s %s' % (f(x), f(y), f(x + rnd.uniform(-1.5, 1.5)), f(630))
S.path(D, stroke='bg', sw=4, sop=.35)
S.path(D, stroke='mix', sw=1.8, sop=.45)
CI = [(31, 571), (52, 583), (44, 606), (74, 570), (87, 596), (69, 612), (107, 575), (125, 590), (112, 612), (146, 570), (162, 594), (147, 613), (182, 574), (198, 594), (185, 613)]
KL, PE = '', ''
for k, (x, y) in enumerate(CI):
    y = luk(x, y)
    KL += 'M%s %sh0' % (f(x), f(y))
    z = 1 if k % 2 else -1
    PE += 'M%s %sq%s -2 %s 1.6q%s 3 %s 3.4q%s 1.4 %s 4' % (f(x + 4 * z), f(y - 4), f(3.4 * z), f(1.4 * z), f(-2 * z), f(1.6 * z), f(2.6 * z), f(-1 * z))
S.path(PE, stroke='art', sw=1.2, sop=.55)
S.path(KL, stroke='cc', sw=7.4)
S.path(KL, stroke='art', sw=5.2)
S.path(KL, stroke='bg', sw=1.7, sop=.6, attrs='transform="translate(-.9 -.9)"')
# błona mięśniowa: cienka, zrośnięta z korą
g = pole(545, 553)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='musc', fop=.95)
peczki4(S, g.buffer(-1), lambda x, y: -.08 * math.cos((x - XL) / 60), n=60, L=11, w=1.4, op=.36, seed=2, odst=5)
S.path(d_o(war(545)), stroke='cc', sw=1.2)
S.path(d_o(war(553)), stroke='cc', sw=1, sop=.55)
S.eg()
S.path(d_z([(XS + 8, luk(XS, 540)), (XS + 8, luk(XS, 545)), (70, luk(70, 545)), (45, luk(45, 545)), (28, luk(28, 544.6)), (48, luk(48, 541)), (72, luk(72, 538))]), fill='cc', fop=.13)
# tłuszcz z pasmami
g = Polygon(cr_pts(war(495, XS, XR), 6) + cr_pts(war(530, XS + 6, XR), 6)[::-1]).buffer(0)
S.path(gd(g), fill='bg')
S.path(gd(g), fill='soft3')
tluszcz4(S, g.buffer(-.6), r=6.2, seed=12, op=.55)
for x, w in ((124, 2), (158, -3), (190, 2)):
    d = d_o([(x, luk(x, 495)), (x + w, luk(x, 512)), (x - w * .6, luk(x, 531))])
    S.path(d, stroke='bg', sw=4.6, sop=.9)
    S.path(d, stroke='mix', sw=2.2)
S.path(d_o([(XS, luk(XS, 495)), (XS + 2, luk(XS, 512)), (XS + 6, luk(XS, 530))]), stroke='cc', sw=1.1, sop=.6)
# luźne połączenie i błona włóknista odchylona jak płatek
D = ''
for i in range(15):
    x = XS + 4 + i * 8.2
    D += 'M%s %sl%s %s' % (f(x), f(luk(x, 540)), f(rnd.uniform(-2, 2)), f(5))
for x, y in ((84, 541), (77, 538), (70, 534)):
    D += 'M%s %sq-1.5 3 -.5 %s' % (f(x), f(luk(x, y) - 3), f(3.5 + (84 - x) * .1))
S.path(D, stroke='cc', sw=.9, sop=.4)
os_b = war(535.5, XS + 4, XR, 6)[::-1] + [(84, luk(84, 533.5)), (69, luk(69, 528)), (54, luk(54, 520.5)), (39, luk(39, 513)), (23, luk(23, 507.5))]
g_bw = vtube(cr_pts(os_b, 10), lambda s_, u: 9 if u < .62 else 9 - 3 * (u - .62) / .38)[0]
S.path(gd(g_bw), fill='cc', fop=.12, attrs='transform="translate(1.5 3)"')
S.path(gd(g_bw), fill='bg')
S.path(gd(g_bw), fill='soft2')
S.path(gd(g_bw), fill='oth', fop=.62)
cb = cr_pts(os_b, 10)
for o_ in (-2.1, 0, 2.1):
    S.path(smooth(offset_poly(cb, o_)[2:-6:5], False), stroke='cc', sw=.8, sop=.3)
S.path(gd(g_bw), stroke='cc', sw=1.5)
wst(S, war(490.5, XS - 1, XR, 6), 6, 'mix', kontur=1.4)
wst(S, war(481, XS - 2, XR, 6), 5, 'teal', kontur=0, swiatlo=.4)
S.rect(XR, FY + 20, 8, 162, fill='bg')
S.rect(XL - 2, 596, XR - XL + 4, 27, fill=S.lingrad('pwg', 0, 598, 0, 623, [(0, 'bg', 0), (.9, 'bg', 1)], 'userSpaceOnUse'))

if BEZ:
    S.eg()
    zapisz4(S)
    sys.exit()

# ================================================================ podpisy
pod(S, 10, 1, 'żyła', [(38, -3), (100, -3), t((131, 158.5))[0]])
pod(S, 10, 17, 'tętnica', [(54, 13), (87, 13), t((106, 160.5))[0]])
pod(S, 10, 33, 'miedniczka', [(76, 29), (81, 29), t((108, 189))[0]])
pod(S, 10, 49, 'trzustka', [(36, 54), (42, 87)])
pod(S, 128, 40, 'blaszka przednia', [(136, 59), t((160, 140))[0]], 'powięzi nerkowej')
_o = min(cr_pts(OTR, 20), key=lambda q: abs(q[0] - 172) + (q[1] > 155) * 99)
pod(S, 150, 96, 'otrzewna', [(168, 101), _o], fill='teal')
S.text(178, 124, 'tu brak tłuszczu', 11.5, 500, op=.8)
S.leader([(196, 128), t((192.5, 159.5))[0]])
pod(S, 288, 44, ['okrężnica', 'zstępująca'], [(262, 64), (252, 152)], anchor='end')
pod(S, 308, 196, ['torebka', 'włóknista'], [(305, 192), K(2.02, -1.6)])
S.text(308, 241, ['blaszki', 'łączą się', 'ku bokowi'], 11.5, 500, op=.8)
S.leader([(305, 243), t((263, 246))[0]])
pod(S, 308, 292, ['torebka', 'tłuszczowa'], [(305, 295), (238, 306)], ['z tyłu 2–3 cm'])
pod(S, 308, 346, ['blaszka', 'tylna'], [(305, 342), t((236, 297))[0]])
pod(S, 10, 402, ['mięsień', 'lędźwiowo-udowy'], [(52, 389), t((82, 222))[0]])
pod(S, 116, 402, ['mięsień czworoboczny', 'lędźwi'], [(170, 389), t((178, 331))[0]])
pod(S, 372, 402, ['rozcięgno mięśnia', 'poprzecznego brzucha'], [(290, 389), t((247, 327.5))[0]], anchor='end')
# powiększenie
S.text(18, FY + 20, 'Ściana przednia w powiększeniu', 12.5, 700)
S.text(18, 481, ['daje się zdjąć:', 'obłuszczenie'], 11.5, 500, op=.8)
xw = 226
pod(S, xw, 484, 'otrzewna', [(xw - 3, 480), (206, luk(206, 481))], fill='teal')
pod(S, xw, 501, 'blaszka przednia', [(xw - 3, 497), (206, luk(206, 490.5))])
pod(S, xw, 518, 'torebka tłuszczowa', [(xw - 3, 514), (204, luk(204, 511))])
pod(S, xw, 535, 'pasma łącznotkankowe', [(xw - 3, 531), (191, luk(190, 521))])
S.text(xw, 556, 'torebka włóknista:', 11.5, 500, op=.8)
pod(S, xw, 572, 'błona włóknista', [(xw - 3, 568), (206, luk(206, 535.5))])
pod(S, xw, 588, 'błona mięśniowa', [(xw - 3, 584), (206, luk(206, 549))], '(podwłóknista)')
pod(S, xw, 617, 'kora nerki', [(xw - 3, 613), (205, luk(205, 582))])
S.eg()
# nagłówek
S.text(12, 19, 'Osłonki nerki', 14, 700)
S.text(368, 19, 'przekrój poprzeczny przez nerkę lewą', 11.5, 500, 'end', .8)
S.text(196, 37, 'widok od dołu', 11.5, 500, 'middle', .8)
S.text(12, 37, '← przyśrodkowo', 11.5, 500, op=.8)
S.text(368, 37, 'przód', 11.5, 500, 'end', .8)
S.path('M334 38L334 28.5M330.6 32L334 28L337.4 32', stroke='cc', sw=1.2, sop=.8)
zapisz4(S)
