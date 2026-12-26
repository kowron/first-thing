# Podniebienie od dołu: prawa połowa rysunku – błona śluzowa (z okienkiem na gruczoły), lewa – kość, otwory, tętnice, rozcięgno
from _T14_wspolne import *
NAP = 'bez' not in sys.argv
S = Svg('podniebienie-od-dolu', 520, 'Podniebienie widziane od dołu: po lewej stronie rysunku kość, otwory i tętnice po zdjęciu błony śluzowej, po prawej błona śluzowa z brodawką przysieczną, szwem i fałdami; pod spodem warstwy podniebienia twardego')
CX, YG, SK = 190, 58, 3.3
DY = 10                 # przesunięcie całego rysunku w dół
rnd = random.Random(11)
P_ = lambda pts: [(CX + a, b) for a, b in pts]            # dx od linii pośrodkowej -> punkt rysunku
lus = lambda p: (2 * CX - p[0], p[1])

# ================= ŁUK ZĘBOWY =================
ZB, LZ = rozstaw(GORA, GT)
os_ = [p for p, s in zip(GORA, arclen(GORA)) if s <= LZ + 3.4]
SLo = arclen(os_)
pel = [(CX - x * SK, YG + y * SK) for x, y in os_[::-1]] + [(CX + x * SK, YG + y * SK) for x, y in os_[1:]]
SL = arclen(pel)[-1]
NN = normals(pel)
kr = lambda i: min(1, abs(i / (len(pel) - 1) - .5) * 2)
# dziąsło: brzeg zewnętrzny i wewnętrzny (mm od osi)
ZE = [(p[0] + n[0] * SK * (6.1 + .75 * kr(i)), p[1] + n[1] * SK * (6.1 + .75 * kr(i))) for i, (p, n) in enumerate(zip(pel, NN))]
WE = [(p[0] - n[0] * SK * (4.9 + 1.3 * kr(i) ** .7), p[1] - n[1] * SK * (4.9 + 1.3 * kr(i) ** .7)) for i, (p, n) in enumerate(zip(pel, NN))]
if ZE[len(ZE) // 2][1] > WE[len(WE) // 2][1]:
    k = [(2 * p[0] - q[0], 2 * p[1] - q[1]) for p, q in zip(pel, ZE)]
    ZE = [(p[0] - n[0] * SK * (6.1 + .75 * kr(i)), p[1] - n[1] * SK * (6.1 + .75 * kr(i))) for i, (p, n) in enumerate(zip(pel, NN))]
    WE = [(p[0] + n[0] * SK * (4.9 + 1.3 * kr(i) ** .7), p[1] + n[1] * SK * (4.9 + 1.3 * kr(i) ** .7)) for i, (p, n) in enumerate(zip(pel, NN))]
ZE, WE = resample(ZE, 4), resample(WE, 4)
GUZ = [(105.6, 226), (104.6, 236), (100.8, 245), (94.6, 251.6), (87, 254), (78, 252), (70, 246)]         # guz za zębem mądrości (dx, y)
ZE = [p for p in ZE if p[1] < 224 or False]
ZE = cr_pts(P_([(-a, b) for a, b in GUZ[::-1]]), 5) + ZE + cr_pts(P_(GUZ), 5)
ZE = [(x, y) for x, y in ZE]
for _ in range(3):
    ZE = [ZE[0]] + [((a[0] + 2 * b[0] + c[0]) / 4, (a[1] + 2 * b[1] + c[1]) / 4) for a, b, c in zip(ZE, ZE[1:], ZE[2:])] + [ZE[-1]]
ZE = resample(ZE, 4)

# ================= OBRYS CAŁOŚCI =================
# miękka część za łukiem: bok (dx) aż do końca łuków podniebiennych
BOK = [(84, 238), (87, 247), (85.4, 256), (84, 276), (85.4, 294), (89, 314), (93, 336), (96, 360)]
LUK_P = [(15, 287), (27, 279.5), (41, 278), (54, 284.5), (62.5, 297), (67, 314), (69.5, 334), (72, 360)]        # przedni brzeg wolny
LUK_T = [(8.2, 298), (13, 290.5), (22, 285.5), (32, 286), (41, 293), (47, 306), (49.5, 322), (49, 340), (46, 360)]      # tylny
JEZ = [(0, 335), (3.4, 333.6), (6, 329), (7.4, 321), (8.2, 311), (9.4, 301), (13, 290.5)]
lewy = lambda q: [(-a, b) for a, b in q]
WAL = Polygon(ZE).buffer(0)
LUK_P = [(9.6, 299)] + LUK_P
płyta = unary_union([WAL, Polygon(P_([(-84, 238), (84, 238)]) + cr_pts(P_(BOK), 6) + cr_pts(P_(LUK_P), 8)[::-1] + P_([(0, 301)]) + cr_pts(P_(lewy(LUK_P)), 8) + cr_pts(P_(lewy(BOK)), 6)[::-1]).buffer(0)]).buffer(0)
tylna = Polygon(P_([(0, 240), (90, 240)]) + cr_pts(P_(BOK[2:]), 6) + cr_pts(P_(LUK_T), 8)[::-1] + cr_pts(P_(lewy(LUK_T)), 8) + cr_pts(P_(lewy(BOK[2:])), 6)[::-1] + P_([(-90, 240)])).buffer(0)
jez = Polygon(cr_pts(P_(JEZ), 8) + P_([(14, 282), (-14, 282)]) + cr_pts(P_(lewy(JEZ)), 8)[::-1]).buffer(0)
PAL = Polygon(WE).buffer(0)

BL = (('soft', 1), ('musc', .30))
CIE = [(.555, 'musc', .15), (.49, 'musc', .16), (.415, 'musc', .17), (.33, 'musc', .18), (.23, 'cc', .11), (.12, 'cc', .12)]
JAS = [(.655, 'bg', .2), (.72, 'bg', .22), (.79, 'bg', .26), (.87, 'bg', .34), (.94, 'bg', .4)]

S.add('<g transform="translate(0 %d)">' % DY)
mz = zanik(S, 'zan', 20, 21, 308, 340)
S.add('<g %s>' % mz)
# ----------------- gardło w głębi -----------------
gard = Polygon(P_([(-60, 270), (60, 270), (56, 362), (-56, 362)]))
S.path(dd(gard), fill='musc')
S.path(dd(gard), fill='cc', fop=.42)
S.path(dd(gard), fill=S.lingrad('gd', 0, 285, 0, 362, [(0, 'cc', .4), (1, 'cc', 0)], 'userSpaceOnUse'))

# ----------------- łuk tylny -----------------
R = Relief(CX - 106, 40, CX + 106, 364, 1.0)
ut = uzyj(S, 'tyl', dd(tylna))
cien_rzucony(S, ut, 1, 3, 2.4, .35)
for k_, o_ in (('bg', 1),) + BL:
    ut(fill=k_, fop=o_)
ut(fill='musc', fop=.34)
S.add('<g %s>' % ut.clip)
for z in (LUK_T, lewy(LUK_T)):
    c = smooth(P_(z))
    miekka_linia(S, c, 'cc', 8, 3, .2, '%s 4' % (12 if z is LUK_T else -12), 4)
    miekka_linia(S, c, 'bg', 4, 1.6, .6 if z is not LUK_T else .45, '%s 1.6' % (4 if z is LUK_T else -4), 4)
S.eg()
for z in (LUK_T, lewy(LUK_T)):
    S.path(smooth(P_(z)), stroke='cc', sw=1.4, sop=.9)
# ----------------- wgłębienie z migdałkiem -----------------
for s in (-1, 1):
    q = lambda L: P_([(s * a, b) for a, b in L])
    zat = Wg(q([(46, 284), (56, 288), (64, 302), (69, 322), (72, 362), (52, 362), (53, 330), (51, 306)]))
    S.path(dd(zat), fill='art', fop=.55)
    S.path(dd(zat), fill='cc', fop=.45)
    m = Wg(q([(54, 306), (59.5, 305), (65, 315), (68, 330), (67, 345), (61, 351), (55, 344), (52.5, 330), (52, 316)]))
    um = uzyj(S, 'mi%d' % s, dd(m))
    um(fill='bg'); um(fill='musc', fop=.62)
    S.add('<g %s>' % um.clip)
    miekka_linia(S, um.h, 'cc', 5, 2, .3, '-1.4 -1.8', 4)
    miekka_linia(S, um.h, 'bg', 4, 1.6, .6, '2 2.4', 3)
    for a, b, rr in ((58, 315, 60), (62, 324, 95), (57, 331, 70), (63, 339, 90)):
        x, y = q([(a, b)])[0]
        S.ellipse(x, y, 2.2, .9, fill='cc', op=.6, rot=rr if s > 0 else 180 - rr)
    S.eg()
    um(stroke='cc', sw=1, sop=.8)

# ================= PŁYTA: podniebienie twarde i miękkie z łukiem przednim =================
up = uzyj(S, 'pl', dd(płyta))
S.add('<g clip-path="%s">' % S.ref('ponad'))
S.defs.append('<clipPath id="%s"><rect x="106" y="262" width="168" height="110"/></clipPath>' % S.id('ponad'))
cien_rzucony(S, up, 1, 3.4, 2.6, .42)
S.eg()
for k_, o_ in (('bg', 1),) + BL:
    up(fill=k_, fop=o_)
# mapa wysokości
gx, gy = R.gx, R.gy
D = R.wn(PAL)
# szerokość zbocza: z przodu łagodne, z tyłu (przedtrzonowe, trzonowe) prawie pod kątem prostym
q = np.clip((gy - 74) / 75, 0, 1)
lam = 34 * (1 - q) + 13 * q
glab = 1 - np.exp(-(np.clip(D, 0, 99) / lam) ** 1.35)
sklep = -17 * glab
# ku tyłowi przegroda bocznych zboczy znika, podniebienie miękkie opada ku widzowi
ty = np.clip((gy - 222) / 60, 0, 1)
ax = np.abs(gx - CX)
sklep_t = -17 * np.exp(-(ax / 62) ** 4) + 17 * ty ** 1.4
Z = sklep * (1 - np.clip((gy - 222) / 22, 0, 1)) + sklep_t * np.clip((gy - 222) / 22, 0, 1)
Dg = R.wn(WAL)
Z -= 9 * np.exp(-np.clip(Dg, 0, 99) / 5.5) * (1 - np.clip((gy - 236) / 14, 0, 1))
Z = rozmyj(Z, 60)
ZB0 = Z.copy()
# brzeg wolny zaokrąglony
Dw = R.odl(LineString(cr_pts(P_(LUK_P), 8)))
Dw = np.minimum(Dw, R.odl(LineString(cr_pts(P_(lewy(LUK_P)), 8))))
Z -= 6 * np.exp(-(Dw / 3.2) ** 1.6)
# szew: z przodu listewka, dalej rynienka
sz = gx - CX - .5 * np.sin(gy / 9)
prz = np.clip((158 - gy) / 34, 0, 1) * np.clip((gy - 92) / 8, 0, 1)
tyl = np.clip((gy - 150) / 26, 0, 1) * np.clip((292 - gy) / 30, 0, 1)
Z += 3.6 * np.exp(-(sz / 2.2) ** 2) * prz
Z -= 1.9 * np.exp(-(sz / 2.4) ** 2) * tyl
Z += 1.0 * (np.exp(-((sz - 5.6) / 2.4) ** 2) + np.exp(-((sz + 5.6) / 2.4) ** 2)) * tyl
# brodawka przysieczna
BRO = Wg(P_([(.6, 75.6), (4.8, 77.8), (6.9, 83), (6, 89.6), (3, 95.6), (.4, 99.4), (-2.4, 96), (-5, 90), (-5.8, 83), (-3.8, 77.8)]))
Z += 2.0 * np.sqrt(np.clip(1 - (1 - np.clip(R.wn(BRO) / 5, 0, 1)) ** 2, 0, 1))
# fałdy poprzeczne: 4, wypukłe ku przodowi
FP = [[(5.6, 103), (11, 97), (20, 93), (30, 94), (37, 98), (42, 104)],
      [(6, 113.5), (13, 107), (23, 103.6), (33, 105.6), (42, 109), (49, 116)],
      [(6.4, 124), (14, 117.6), (24, 114), (34, 116.4), (43, 119), (49, 125.6)],
      [(7, 135), (15, 128.6), (25, 125.6), (36, 128), (46, 133), (52, 140)]]
for i, F in enumerate(FP):
    c = cr_pts(P_(F), 10)
    L_ = LineString(c)
    d = R.odl(L_)
    t = np.clip((gx - c[0][0]) / (c[-1][0] - c[0][0]), 0, 1)
    am = np.sin(np.pi * np.clip(.1 + .82 * t, 0, 1)) ** .6
    Z += (3.4 - .3 * i) * am * np.exp(-(d / 2.5) ** 2)
# ujścia gruczołów – dołki
UJ = []
strefa = Wg(P_([(7, 176), (14, 180), (16, 205), (24, 217), (44, 219), (62, 220), (70, 236), (78, 258), (64, 270), (40, 266), (22, 270), (8, 262)]))
t = 0
while len(UJ) < 30 and t < 5000:
    t += 1
    x, y = rnd.uniform(CX + 6, CX + 84), rnd.uniform(172, 274)
    if strefa.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > 8.6 for a, b in UJ):
        UJ.append((x, y))
        Z -= 1.7 * np.exp(-((gx - x) ** 2 + (gy - y) ** 2) / 3.2)
R.Z = Z
L = R.swiatlo(2)
S.add('<g %s>' % up.clip)
R.pas(S, L, CIE + JAS, tol=.65, minp=9)
S.path(''.join('M%.1f %.1fh0' % p for p in UJ), stroke='cc', sw=1.9, sop=.55)
for F in FP:                                    # fałdy: cichy cień od tyłu i światło na grzbiecie
    c = cr_pts(P_(F), 6)
    S.path(tasiemka([(x + .5, y + 3.2) for x, y in c], [1.3 * math.sin(math.pi * (i + .6) / (len(c) + .2)) ** .7 for i in range(len(c))], .2), fill='musc', fop=.55)
    S.path(tasiemka([(x - .1, y - .5) for x, y in c], [1.0 * math.sin(math.pi * (i + .6) / (len(c) + .2)) ** .7 for i in range(len(c))], .2), fill='bg', fop=.7)
S.path(tasiemka(cr_pts(P_([(0, 99), (.4, 116), (-.3, 134), (0, 152)]), 6), [1.1 * math.sin(math.pi * (i + .5) / 19) ** .6 for i in range(19)], .2), fill='bg', fop=.75)
# podniebienie miękkie nieco czerwieńsze
S.path('M80 214H300V364H80Z', fill=S.lingrad('pm', 0, 222, 0, 262, [(0, 'musc', 0), (1, 'musc', .2)], 'userSpaceOnUse'))
S.eg()
# brodawka przysieczna
ub = uzyj(S, 'bro', gl(BRO, 3.2))
cien_rzucony(S, ub, 1, 1.8, 1.2, .3, 3)
ub(fill='bg'); ub(fill='soft'); ub(fill='musc', fop=.42)
S.add('<g %s>' % ub.clip)
miekka_linia(S, ub.h, 'musc', 6, 1.8, .6, '-1.6 -2.2', 4)
S.eg()
S.ellipse(CX - .4, 83.4, 2, 3.4, fill='bg', op=.85, rot=12)
ub(stroke='cc', sw=1.1, sop=.75)
for z in (LUK_P, lewy(LUK_P)):
    S.path(smooth(P_(z)[1:]), stroke='cc', sw=1.6)
# języczek
uj = uzyj(S, 'uv', dd(jez))
S.defs.append('<clipPath id="%s"><rect x="150" y="297" width="80" height="50"/></clipPath>' % S.id('uvc'))
S.add('<g clip-path="%s">' % S.ref('uvc')); cien_rzucony(S, uj, 2, 3.4, 2, .4); S.eg()
for k_, o_ in (('bg', 1), ('soft', 1), ('musc', .46)):
    uj(fill=S.lingrad('uv' + k_, 0, 284, 0, 300, [(0, k_, 0), (1, k_, o_)], 'userSpaceOnUse'))
S.add('<g %s>' % uj.clip)
miekka_linia(S, smooth(P_([(9.5, 298), (7.6, 312), (5.6, 328), (0, 336)])), 'cc', 5, 2, .3, '', 4)
miekka_linia(S, smooth(P_([(-3, 302), (-2.8, 314), (-2, 325)])), 'bg', 3, 1.5, .85, '', 4)
S.eg()
br = cr_pts(P_(JEZ), 6)
S.path(smooth(br[::3]), stroke='cc', sw=1.5)
S.path(smooth([lus(p) for p in br[::3]]), stroke='cc', sw=1.5)
for z in (BOK, lewy(BOK)):
    S.path(smooth(P_(z)[2:]), stroke='cc', sw=1.6)
S.eg()

exec(open(os.path.join(TU, '_T14_podn_okno.py'), encoding='utf-8').read()) if os.path.exists(os.path.join(TU, '_T14_podn_okno.py')) and 'goly' not in sys.argv else None

# ================= DZIĄSŁO I ZĘBY =================
dz = Polygon(ZE + WE[::-1]).buffer(0)
dz = dz.buffer(5).buffer(-5) if dz.geom_type == 'Polygon' else dz
S.path(smooth(ZE[3:-3:2]), stroke='cc', sw=1.8)
Rz = Zeby(tol=.5, hp=.7)
for strona in (-1, 1):
    for (t_, x, y, tx, ty, s) in ZB:
        Rz.zab(t_, CX + strona * x * SK, YG + y * SK, strona * tx, ty, SK, strona=-strona)
zeby_rysuj(S, Rz)

S.eg()
if NAP and os.path.exists(os.path.join(TU, '_T14_podn_napisy.py')):
    exec(open(os.path.join(TU, '_T14_podn_napisy.py'), encoding='utf-8').read())
zapisz_t14(S)
