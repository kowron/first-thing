from _K7_wspolne import *
M = 161
S = Svg('srom', 588, 'Srom niewieści od dołu: po prawej stronie ciała powierzchnia, po lewej warstwa głębsza')
_r = lambda v, a, b: max(0, min(1, (v - a) / (b - a)))
_g = lambda t: t * t * (3 - 2 * t)
sz_ = lambda x, y: x + 7 * _g(_r(abs(x), 4, 24)) * _g(_r(y, 176, 236)) * (1 if x > 0 else -1) * (1 - .8 * _g(_r(y, 296, 330)) * (1 - _g(_r(abs(x), 30, 60))))   # wargi rozchylone: przedsionek szerszy
L = lambda p: [(M - sz_(x, y), y) for x, y in p]         # prawa strona ciała (lewa rysunku)
Q = lambda p: [(M + sz_(x, y), y) for x, y in p]         # lewa strona ciała (prawa rysunku)
ob = lambda p: L(p) + [q for q in Q(p)[::-1] if abs(q[0] - M) > .3]
wk = lambda pts, n=8: Polygon(cr_pts(pts, n, True)).buffer(0)
gd = lambda g, t=.14: geom_d(g, t)
rn = random.Random(8)

# ================================================================ skóra (tło całej okolicy)
def grad_maska(nm, x1, y1, x2, y2, st):
    S.defs.append('<linearGradient id="%s" x1="%s" y1="%s" x2="%s" y2="%s" gradientUnits="userSpaceOnUse">' % (S.id(nm + 'g'), f(x1), f(y1), f(x2), f(y2)) +
                  ''.join('<stop offset="%s" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:%s"/>' % (o, a) for o, a in st) +
                  '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="600"><rect width="380" height="600" style="fill:url(#%s)"/></mask>' % (S.id(nm), S.id(nm + 'g')))
    return 'mask="url(#%s)"' % S.id(nm)


mx = grad_maska('sx', M - 104, 0, M + 124, 0, [(0, 0), (.06, .12), (.17, 1), (.83, 1), (.94, .12), (1, 0)])
my = grad_maska('sy', 0, 40, 0, 440, [(0, 0), (.02, .15), (.09, 1), (.86, 1), (.97, .14), (1, 0)])
S.add('<g %s><g %s>' % (mx, my))
S.rect(M - 110, 40, 240, 400, fill='soft')
S.rect(M - 110, 40, 240, 400, fill='musc', fop=.13)
miekka_linia(S, otw([(M - 74, 372), (M - 48, 404), (M - 14, 424), (M, 430)]), 'musc', 22, 9, .2, n=8)
miekka_linia(S, otw([(M + 74, 372), (M + 48, 404), (M + 14, 424), (M, 430)]), 'musc', 22, 9, .2, n=8)
miekka_linia(S, otw([(M - 40, 84), (M - 4, 76), (M + 34, 84)]), 'bg', 34, 12, .55, n=9)
S.eg()
S.eg()

# ================================================================ warstwa głębsza (lewa strona ciała)
WEJ = [(0, 194), (5.5, 199.5), (11.5, 210), (16.5, 226), (19.8, 246), (20.8, 266), (19.4, 287), (14, 304), (6, 313.4), (0, 315)]
OKNO = [(1, 114), (22, 104), (52, 98), (90, 92), (130, 92), (146, 130), (146, 200), (146, 260), (146, 318), (134, 356), (100, 362), (70, 352), (36, 340), (10, 331), (1, 328)]
pok = Polygon(cr_pts(Q(OKNO), 8) + [(M + .2, 328), (M + .2, 114)]).buffer(0)
mf = grad_maska('zf', M + 74, 0, M + 126, 0, [(0, 1), (.35, .85), (1, 0)])
mk_ = grad_maska('zk', M + 84, 236, M + 112, 108, [(0, 1), (.55, .92), (1, .0)])
u = uzyj(S, 'ok', gd(pok))
S.add('<g %s>' % u.clip)
S.add('<g %s>' % mf)
u(fill='bg')
u(fill='soft3', fop=.75)
# tkanka tłuszczowa odsłonięta z przodu i bocznie
import _P3_wspolne as P3
FAT = pok.difference(wk(Q([(-6, 128), (40, 118), (62, 140), (58, 170), (100, 262), (112, 338), (90, 344), (60, 336), (30, 339), (-6, 337)])))
J = jamki(FAT, lambda x, y: 12, 6, scal=0, szpara=.45, zaokr=2.6, gubi=0)
S.path(oble(J, 5), fill='soft3', fop=.7, stroke='yel', sw=.9, sop=.42)
S.eg()
# przepona moczowo-płciowa: trójkąt między gałęziami kości, włókna poprzeczne
PRZ = wk(Q([(0, 176), (14, 170), (30, 190), (52, 226), (72, 262), (90, 298), (96, 318), (82, 330), (56, 333), (28, 335), (4, 337), (-4, 300), (-4, 220)]))
up = uzyj(S, 'prz', gd(PRZ))
up(fill='bg')
up(fill='musc', fop=.78)
S.add('<g %s>' % up.clip)
D, D2 = [], []
for k in range(33):
    y = 178 + k * 5
    for sg, DD in ((0, D), (2.4, D2)):
        x0, x1 = 2 + rn.uniform(0, 14), min(98, (y - 160) * .62 + 4) - rn.uniform(0, 12)
        if x1 - x0 < 12:
            continue
        yy = y + sg
        DD.append(otw(Q([(x0, yy - 1.2 + rn.uniform(-.8, .8)), ((x0 + x1) / 2, yy + 1.6 + rn.uniform(-.8, .8)), (x1, yy - 2.4 + rn.uniform(-.8, .8))]), n=5))
S.path(''.join(D), stroke='bg', sw=1.3, sop=.42)
S.path(''.join(D2), stroke='cc', sw=.9, sop=.26)
S.eg()
S.path(otw(Q([(98, 318), (82, 330), (56, 333), (28, 335), (2, 337)])), stroke='cc', sw=1.3, sop=.7)
# kość: spojenie, trzon i gałąź dolna kości łonowej, gałąź kości kulszowej, guz
KOSC = wk(Q([(4, 126), (22, 121), (46, 119), (72, 113), (100, 107), (128, 104), (140, 112), (128, 122), (98, 129), (76, 136), (66, 146), (66, 160), (74, 184), (88, 218), (102, 250), (117, 280), (133, 304), (138, 326), (126, 346),
             (108, 349), (94, 334), (87, 308), (74, 274), (58, 239), (41, 206), (27, 182), (15, 169), (5, 165)]), 9)
S.add('<g %s>' % mk_)
uk = uzyj(S, 'ko', gd(KOSC))
cien_rzucony(S, uk, 1.6, 3, 2, .2)
uk(fill='bg')
uk(fill='bone')
S.add('<g %s>' % uk.clip)
miekka_linia(S, uk.h, 'yel', 14, 5, .3, '-4 -4', n=6)
miekka_linia(S, uk.h, 'bg', 9, 3.4, .85, '4 4', n=5)
miekki(S, wk(Q([(100, 306), (118, 300), (128, 318), (124, 338), (108, 342), (98, 326)])), 'yel', .24, 4, n=5)
miekki(S, wk(Q([(22, 134), (42, 131), (54, 142), (52, 164), (38, 168), (24, 154)])), 'yel', .14, 5, n=4)
S.eg()
uk(stroke='cc', sw=1.8)
S.eg()
SPO = Polygon(cr_pts(Q([(0, 125), (5, 124.5), (6.4, 144), (5, 165), (0, 167)]), 8) + [(M, 125)]).buffer(0)
S.path(gd(SPO), fill='bg')
S.path(gd(SPO), fill='soft4', stroke='cc', sw=1.3)

# ---------------- opuszka przedsionka: migdał, splot żylny
OPU = [(14.5, 209), (20, 213), (28, 223), (37, 237), (45, 254), (50, 271), (48.5, 287), (40, 296), (30.5, 292.5), (26.5, 281), (25.6, 264), (23.5, 245), (20, 228), (15.5, 215)]
for q, w in (([(4, 190), (9, 196), (13, 204), (18, 214)], 2.6), ([(6, 184), (13, 193), (19, 204), (23, 216)], 2.2), ([(12, 201), (17, 200), (21, 209)], 1.8)):
    rurka(S, Q(q), w, kolor='ven', obrys=1.2, swiatlo=.5, gesto=5)
# gruczoł pod tylnym końcem opuszki
GR = wk(Q([(40, 290), (52, 285), (64, 290), (69, 300), (64, 310), (52, 314), (41, 311), (35, 301)]))
ug = uzyj(S, 'gr', gd(GR))
cien_rzucony(S, ug, 1.2, 2, 1.4, .25)
ug(fill='bg')
ug(fill='yel', fop=.5)
S.add('<g %s>' % ug.clip)
J = jamki(GR.buffer(-.4), lambda x, y: 6.4, 3, scal=0, szpara=.35, zaokr=1.6, gubi=0)
S.path(oble(J, 3), fill='soft3', fop=.95, stroke='yel', sw=.8, sop=.7)
miekka_linia(S, ug.h, 'cc', 5, 1.8, .24, '-1.2 -1.5', n=4)
S.eg()
ug(stroke='cc', sw=1.5)
uo = uzyj(S, 'op', zamk(Q(OPU)))
cien_rzucony(S, uo, 1.6, 2.4, 1.6, .24)
uo(fill='bg')
uo(fill='soft4')
uo(fill='mix', fop=.22)
S.add('<g %s>' % uo.clip)
bok1 = cr_pts(Q([(14.5, 210), (19, 227), (23.5, 246), (26, 264), (27.5, 281), (33, 292)]), 10)
bok2 = cr_pts(Q([(15.5, 209), (28, 223), (44, 252), (49.5, 271), (48, 285), (42, 295)]), 10)
b1, b2 = P1._res(bok1, 61), P1._res(bok2, 61)
wp = lambda i, t: (b1[i][0] + (b2[i][0] - b1[i][0]) * t, b1[i][1] + (b2[i][1] - b1[i][1]) * t)
sieć = []
for k, (t0, a, fz, i0) in enumerate(((.1, .05, 0, 0), (.36, .07, 2, 8), (.63, .07, 4, 8), (.9, .05, 1, 0))):
    for i in range(i0 + 5, 56, 9):         # łączniki skośne między pniami
        if k < 3:
            sieć.append(([wp(i, t0 + a * math.sin(i / 3.6 + fz)), wp(i + 2, t0 + .14), wp(min(60, i + 5), t0 + .27)], 1.9))
    sieć.append(([wp(i, t0 + a * math.sin(i / 3.6 + fz)) for i in range(i0, 61, 3)], 3.1))
for q, w in sieć:
    S.path(otw(q, n=5), stroke='cc', sw=f(w + 1.4), sop=.8)
for q, w in sieć:
    S.path(otw(q, n=5), stroke='ven', sw=w)
for q, w in sieć:
    if w > 2:
        S.path(otw([(x - .6, y - .3) for x, y in q], n=5), stroke='bg', sw=.8, sop=.55)
miekka_linia(S, uo.h, 'cc', 7, 2.4, .26, '-1.4 -1.8', n=4)
miekka_linia(S, uo.h, 'bg', 5, 2, .45, '1.6 2', n=4)
S.eg()
uo(stroke='cc', sw=1.6)
# ---------------- odnoga i trzon łechtaczki
ODN = [(70, 262), (62, 243), (50, 220), (37, 199), (25, 182), (13, 170), (5, 164.5)]
oc, w_ = cr_pts(Q(ODN), 12), None
ln = arclen(oc)[-1]
polO, _, _, _, _ = vtube(oc, lambda s, t: 1.6 + 14 * min(1, t / .6) ** .8, 1.5)
TRZ = wk(Q([(-6, 172), (-7.5, 158), (-7, 146), (-2, 139), (5, 139), (10.5, 145), (11.5, 156), (13, 166), (8, 176), (0, 178)]))
CJL = polO.union(TRZ).buffer(2).buffer(-2)
uc = uzyj(S, 'cj', gd(CJL))
cien_rzucony(S, uc, 1.6, 2.6, 1.6, .26)
uc(fill='bg')
uc(fill='soft4')
uc(fill='mix', fop=.45)
S.add('<g %s>' % uc.clip)
P3.gabczasta(S, CJL.buffer(-2.2), r=2, kolor='mix', op=.62, seed=5, gest=1.0)
miekka_linia(S, uc.h, 'cc', 8, 2.6, .28, '-1.8 -2', n=5)
miekka_linia(S, uc.h, 'bg', 5, 2, .75, '1.8 2', n=5)
S.eg()
uc(stroke='cc', sw=1.7)
S.eg()          # okno
# brzeg cięcia skóry
S.path(polyline(P1._dec(cr_pts(Q([(1, 114), (22, 104), (52, 98), (90, 92), (130, 92)]), 10), .12)), stroke=S.lingrad('bg2', M + 40, 0, M + 104, 0, [(0, 'cc', .85), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.5)
S.path(polyline(P1._dec(cr_pts(Q([(1, 328), (10, 331), (36, 340), (70, 352), (100, 360)]), 10), .12)), stroke=S.lingrad('bk', M + 40, 0, M + 104, 0, [(0, 'cc', .85), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.5)
S.path('M%s 114L%s 150' % (f(M + 1), f(M + 1)), stroke='cc', sw=1.3, sop=.8)

# ================================================================ powierzchnia (prawa strona ciała)
WEW = [(0, 150), (9, 156), (15.5, 172), (20.5, 191), (28, 211), (35.5, 233), (39, 254), (39, 274), (35.5, 293), (27, 309), (15, 320), (0, 326)]
BRU = [(100, 58), (86, 100), (74, 136), (68, 166), (69.5, 200), (70, 235), (66, 270), (57, 300), (43, 324), (27, 341)]
WAR = Polygon(cr_pts(L([(0, 90)] + BRU[1:]), 8) + cr_pts(L(WEW[::-1]), 8)).buffer(0)
S.add('<g %s>' % grad_maska('sw', 0, 96, 0, 343, [(0, 0), (.3, 1), (.78, 1), (1, 0)]))
# udo: cień w bruździe płciowo-udowej
S.path(otw(L(BRU)), stroke=S.lingrad('br', 0, 58, 0, 342, [(0, 'cc', .15), (.35, 'cc', .7), (.85, 'cc', .7), (1, 'cc', .05)], 'userSpaceOnUse'), sw=1.6)
miekka_linia(S, otw(L([(x + 6, y + 2) for x, y in BRU[1:-1]])), 'musc', 9, 4, .32, n=6)
# warga większa jako wał
dW = gd(WAR)
uw = uzyj(S, 'wa', dW)
S.add('<g %s>' % uw.clip)
miekka_linia(S, otw(L([(x - 1, y) for x, y in BRU[1:]])), 'musc', 13, 5, .6, n=7)
miekka_linia(S, otw(L([(40, 148), (50, 172), (55, 204), (55.5, 238), (52, 268), (44, 294), (32, 315)])), 'bg', 11, 4.5, .8, n=7)
miekka_linia(S, otw(L(WEW)), 'musc', 14, 4.5, .62, n=7)
S.eg()
S.eg()
# ---------------- owłosienie
D = []
PH = []
for _ in range(6000):
    x, y = rn.uniform(-94, 94), rn.uniform(64, 292)
    if y < 158:
        if abs(x) > 96 - (y - 58) * .42 or (x > -3 and y > 104 - max(0, x) * .1) or (y > 138 and abs(x) < 20):
            continue
        gest, kat = 7.2, 90 + x * .42
    else:
        if not (-65 < x < -46) or y > 286 or x < -66 + max(0, y - 262) * .5:
            continue
        gest, kat = 8.6 + (y - 158) * .035, 90 - 14
    if any((x - a) ** 2 + (y - b) ** 2 < gest ** 2 for a, b in PH):
        continue
    PH.append((x, y))
    a = math.radians(kat + rn.uniform(-16, 16))
    l, k = rn.uniform(6, 9.5), rn.uniform(-1.8, 1.8)
    D.append('M%sq%s %s' % (P((M + x, y)), P((math.cos(a) * l * .5 + k, math.sin(a) * l * .5)), P((math.cos(a) * l, math.sin(a) * l))))
S.path(''.join(D), stroke='cc', sw=.8, sop=.3)
S.path('M%s 58Q%s 54 %s 58' % (f(M - 98), f(M), f(M + 98)), stroke='cc', sw=1, sop=.35, dash='3 3')

# ---------------- dno bruzdy międzywargowej (ciemne) i spoidła
OGR = wk(ob(WEW), 8)
wneka = OGR.intersection(box(0, 0, M, 600)).union(wk(ob([(0, 151), (8, 157), (13.5, 171), (15, 190), (19, 204), (14, 212), (0, 212)]), 8))
S.path(gd(wneka), fill='musc')
S.path(gd(wneka), fill='cc', fop=.24)
S.path(otw(L(WEW)), stroke='cc', sw=1.4)
S.path(otw(Q(WEW[:3])), stroke='cc', sw=1.4)

# ---------------- wargi mniejsze
rf = lambda i: (0, 1.0, .3, -1.1, 0, 1.3, .2, -1.2, .3, 1.1, -.4, .3, 0)[i % 13]
WM = [(0, 155), (7.4, 159.5), (12.2, 172), (14.6, 187), (17.5, 201), (21.5, 210), (25.5, 219), (28, 229), (31.5, 239), (32, 250), (34.2, 261), (32.8, 272), (32.6, 283), (28.4, 293), (25.6, 303), (18, 311), (11, 317.5), (4, 320.5), (0, 321)]
OW = Polygon(cr_pts(ob(WEJ), 8, True)).buffer(0)
lw = Polygon(cr_pts(L(WM), 8) + [(M, 321), (M, 155)]).buffer(0)
KAP = [(0, 155), (7.4, 159.5), (12.2, 172), (14.8, 187), (17.6, 201), (17.4, 211), (12.5, 213), (8, 205), (0, 199)]
kap = Polygon(cr_pts(Q(KAP), 8) + [(M, 200), (M, 155)]).buffer(0)
MN = lw.union(kap).buffer(.3)
S.path(gd(MN), fill='cc', fop=.25, attrs='transform="translate(1.2 2)"')
um = uzyj(S, 'mn', gd(MN))
um(fill='bg')
um(fill='soft')
um(fill='musc', fop=.62)
S.add('<g %s>' % um.clip)
miekka_linia(S, otw(L(WM)), 'bg', 5, 2, .6, '3 1', n=5)
miekka_linia(S, otw(L(WEJ)), 'musc', 9, 3, .75, '-2 0', n=5)
S.path(''.join(otw(L(q), n=5) for q in ([(27.5, 236), (24.5, 240), (22, 246)], [(30, 256), (26, 259), (23, 263)], [(29, 276), (25, 278), (22.4, 280)], [(25, 295), (21, 294), (18, 293)], [(21, 220), (18.5, 226), (17.5, 233)])), stroke='cc', sw=.9, sop=.32)
S.eg()
S.path(otw(L(WM[::-1]) + Q(KAP[1:6])), stroke='cc', sw=1.5)
# podstawa lewej wargi mniejszej (odcięta)
c1 = cr_pts(Q([(17, 210), (21, 224), (24, 246), (25, 268), (23.3, 289), (17.5, 307), (8.5, 317.5), (0, 321)]), 8)
c0 = cr_pts(Q(WEJ[2:]), 8)
ciec = Polygon(c1 + c0[::-1]).buffer(0)
S.path(gd(ciec), fill='bg')
S.path(gd(ciec), fill='musc', fop=.3, stroke='cc', sw=1.3)
S.path(otw([((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(P1._res(c1, 14), P1._res(c0, 14))][1:-1]), stroke='musc', sw=1, sop=.8, dash='1 2.4')

# ---------------- przedsionek
ov = uzyj(S, 'pr', gd(OW))
ov(fill='bg')
ov(fill='soft')
ov(fill='musc', fop=.2)
S.add('<g %s>' % ov.clip)
miekka_linia(S, ov.h, 'musc', 10, 3.4, .6, '1.4 1.6', n=6)
miekki(S, wk(ob([(0, 304), (9, 303), (12, 307), (6, 313), (0, 314)])), 'musc', .4, 2.4, n=4)
S.path('M%s 203Q%s 216 %s 230' % (f(M), f(M + .8), f(M)), stroke='musc', sw=1.6, sop=.55)
S.eg()
ov(stroke='cc', sw=1.3)
# brodawka cewkowa
BC = wk([(M - 8, 242), (M - 5.6, 234), (M, 231.5), (M + 5.6, 234), (M + 8, 242), (M + 6, 249), (M, 251), (M - 6, 249)])
ub = uzyj(S, 'bc', gd(BC))
cien_rzucony(S, ub, 1.2, 2, 2.2, .3)
miekki(S, BC, 'soft', 1, 1.6, n=4)
miekki(S, BC, 'musc', .36, 1.6, n=4)
miekka_linia(S, otw([(M - 5.4, 243), (M - 4.4, 236.4), (M, 234)]), 'bg', 2.4, 1.2, .8, n=4)
S.path(smooth([(M - .2, 236), (M + 1.4, 239), (M + 1.1, 242.5), (M + 2.2, 246), (M + .1, 244.6), (M - 1.9, 246.2), (M - 1.2, 242), (M - 1.5, 239)], True), fill='cc', fop=.8)
# błona dziewicza i ujście pochwy
HY = wk([(M + 18.6 * math.cos(a), 282.5 + 21.5 * math.sin(a)) for a in [i * math.pi / 8 for i in range(16)]])
UJ = wk([(M, 264.2), (M + 7.4, 265.6), (M + 12, 271.5), (M + 11.6, 279), (M + 7, 285.4), (M + .4, 287), (M - 6.6, 285.6), (M - 11.4, 279), (M - 12, 271.5), (M - 7.6, 265.6)])
uh = uzyj(S, 'hy', gd(HY))
cien_rzucony(S, uh, .6, 1.2, 1.2, .22)
uh(fill='bg')
uh(fill='soft')
uh(fill='musc', fop=.34)
S.add('<g %s>' % uh.clip)
miekka_linia(S, uh.h, 'bg', 5, 2, .7, '1.6 1.8', n=4)
S.path(''.join('M%sQ%s %s' % (P((M + 13 * math.cos(a), 276 + 13 * math.sin(a))), P((M + 15 * math.cos(a + .06), 280 + 16 * math.sin(a + .06))), P((M + 16.4 * math.cos(a), 282 + 18.6 * math.sin(a)))) for a in [.35, .75, 1.15, 1.6, 2.0, 2.45, 2.85]), stroke='musc', sw=1, sop=.6)
S.eg()
uh(stroke='cc', sw=1, sop=.55)
uu = uzyj(S, 'uj', gd(UJ))
uu(fill='musc')
uu(fill='cc', fop=.62)
S.add('<g %s>' % uu.clip)
miekka_linia(S, uu.h, 'cc', 6, 2, .5, '1 1.6', n=4)
S.eg()
uu(stroke='cc', sw=1.3)
# przewód gruczołu i jego ujście
pr = Q([(40, 306), (32, 309.5), (24, 306), (18.6, 298), (16.6, 292.6)])
rurka(S, pr, 3, 2.2, kolor='yel', obrys=1.4, swiatlo=.5)
for s in (-1, 1):
    S.circle((Q if s > 0 else L)([(17, 291.8)])[0][0], 291.8, 1.35, fill='cc', fop=.85)
# ---------------- łechtaczka: żołądź, napletek, wędzidełko
RIM = [(12.6, 199), (10.6, 191), (6.8, 185), (0, 183)]        # brzeg napletka
pod_ = wk(ob([(0, 182.6), (6.8, 184.8), (10.6, 191), (8.6, 195.5), (4, 195), (0, 194)]))
S.path(gd(pod_), fill='soft')
S.path(gd(pod_), fill='musc', fop=.8)
S.path(gd(pod_), fill='cc', fop=.1)
ZO = wk(ob([(0, 181), (3.8, 182.4), (5.6, 186.4), (4.4, 191), (1.6, 194), (0, 195.4)]))
uz = uzyj(S, 'zo', gd(ZO))
uz(fill='bg')
uz(fill='musc', fop=.72)
S.add('<g %s>' % uz.clip)
miekka_linia(S, uz.h, 'bg', 4, 1.4, .8, '1.6 2.6', n=4)
S.eg()
uz(stroke='cc', sw=1.1, sop=.9)
kapt = wk(ob([(0, 172), (6, 174), (10.6, 182), (12.4, 195), (10.4, 190.6), (6.8, 184.8), (0, 182.8)]))
S.path(gd(kapt), fill='bg')
S.path(gd(kapt), fill='soft')
S.path(gd(kapt), fill='musc', fop=.5)
S.path(otw(L(RIM) + Q(RIM[::-1])[1:]), stroke='cc', sw=1.4)
for s in (L, Q):          # rowek między ramieniem bocznym a przyśrodkowym
    S.path(otw(s([(10.6, 191), (13.4, 201), (16.6, 211), (20, 221)])), stroke=S.lingrad('rw%d' % int(s([(1, 0)])[0][0]), 0, 191, 0, 222, [(0, 'cc', .9), (.5, 'cc', .6), (1, 'cc', 0)], 'userSpaceOnUse'), sw=1.3)
# trzon pod skórą
tz = wk(ob([(0, 151), (4.2, 152.4), (5.4, 158), (5.2, 170), (4.6, 178), (0, 179)]))
S.path(gd(tz), fill='mix', fop=.16, stroke='cc', sw=1, sop=.75, dash='2.6 2.4')

# ================================================================ krocze i odbyt
S.path('M%s 331Q%s 352 %s 378' % (f(M), f(M + 1), f(M)), stroke='cc', sw=1, sop=.35)
OD = (M, 394)
miekki(S, affinity.scale(Point(OD).buffer(11), .9, 1.05), 'musc', .55, 5, n=7)
miekki(S, Point(OD).buffer(4.4), 'cc', .5, 2.4, n=5)
D = []
for i in range(15):
    a = 2 * math.pi * i / 15 + rn.uniform(-.12, .12)
    r0, r1 = rn.uniform(3.4, 5), rn.uniform(9, 13.5)
    k = rn.uniform(-.2, .2)
    D.append('M%sQ%s %s' % (P((OD[0] + r0 * math.cos(a), OD[1] + r0 * math.sin(a))), P((OD[0] + (r0 + r1) / 2 * math.cos(a + k), OD[1] + (r0 + r1) / 2 * math.sin(a + k))), P((OD[0] + r1 * math.cos(a), OD[1] + r1 * math.sin(a)))))
S.path(''.join(D), stroke='musc', sw=1.8, sop=.8)
S.path(''.join(D), stroke='cc', sw=.8, sop=.35)
S.path(smooth([(M, 390), (M + 1.4, 393), (M + 3.6, 395), (M + 1, 395.6), (M, 399), (M - 1.2, 395.8), (M - 3.4, 394.6), (M - 1.2, 393)], True), fill='cc', fop=.8)
S.path('M%s 411Q%s 418 %s 424' % (f(M), f(M - .6), f(M)), stroke='cc', sw=1.2, sop=.3)
if '--n' not in sys.argv:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_K7_sr_napisy.py')).read())
sys.argv = [a for a in sys.argv if a != '--n']
zapis(S)
