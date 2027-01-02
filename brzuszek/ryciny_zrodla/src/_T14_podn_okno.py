# ================= LEWA STRONA RYSUNKU: po zdjęciu błony śluzowej =================
Q = lambda pts: [(CX - a, b) for a, b in pts]          # dodatnie dx = na lewo od linii pośrodkowej
WEi = [(p[0] + n[0] * SK * (5.2 + 1.15 * kr(i) ** .7) * zn_, p[1] + n[1] * SK * (5.2 + 1.15 * kr(i) ** .7) * zn_) for zn_ in (1,) for i, (p, n) in enumerate(zip(pel, NN))]
if WEi[len(WEi) // 2][1] < pel[len(pel) // 2][1]:
    WEi = [(2 * p[0] - q_[0], 2 * p[1] - q_[1]) for p, q_ in zip(pel, WEi)]
bok = [p for p in WEi if p[0] < CX - 15 and p[1] < 232][::14]
PRZYSR = Q([(10, 74.6), (6.4, 76), (7.4, 80), (8, 85), (7.2, 91), (5.4, 97), (5.2, 104), (5.6, 116), (5.2, 134), (5.7, 160), (5.2, 190), (5.7, 220), (5.3, 243), (8, 250.6)])
TYLC = Q([(20, 252.6), (36, 252), (50, 255), (62, 260), (71, 259), (75, 251), (73, 241)])
WYC = Polygon(cr_pts(bok[::1] + PRZYSR + TYLC, 6, True)).buffer(0)
WYC = max(WYC.geoms, key=lambda g: g.area) if hasattr(WYC, 'geoms') else WYC
dW = gl(WYC, 3.2)
uw = uzyj(S, 'wyc', dW)
uw(fill='bg')
S.add('<g %s>' % uw.clip)
# ---- rozcięgno podniebienne ----
roz = Polygon(Q([(-2, 214), (80, 214), (80, 268), (-2, 268)]))
S.path(dd(roz), fill='bg')
S.path(dd(roz), fill='soft4', fop=.28)
S.path(dd(roz), fill='bone', fop=.55)
HAK = (64, 246)
D1 = D2 = ''
r2 = random.Random(4)
for i in range(46):                                      # włókna od haczyka wachlarzem ku linii pośrodkowej i ku brzegowi kości
    t_ = i / 45
    y1 = 222 + 44 * t_ + r2.uniform(-1, 1)
    c1 = (HAK[0] - 1 + r2.uniform(-1.4, 1.4), HAK[1] + (t_ - .5) * 8)
    q_ = Q([c1, (44, HAK[1] + (y1 - HAK[1]) * .45 + r2.uniform(-.6, .6)), (20, HAK[1] + (y1 - HAK[1]) * .86), (2, y1)])
    if i % 2:
        D1 += smooth(q_)
    else:
        D2 += smooth(q_)
S.path(D1, stroke='cc', sw=.7, sop=.3)
S.path(D2, stroke='bg', sw=1.2, sop=.95)
S.path('M%s 262H%s' % (CX - 80, CX), stroke='musc', sw=10, sop=.16)
# ---- kość: wyrostek podniebienny szczęki i część pozioma kości podniebiennej ----
KRAW = Q([(1, 236.4), (4.4, 235), (10, 230.4), (20, 226.6), (32, 225.6), (44, 227.6), (52, 231.4), (59, 236.6), (67, 237), (74, 230)])
kosc_ = Polygon(cr_pts(KRAW, 6) + [(CX - 90, 230), (CX - 90, 60), (CX + 2, 60)]).buffer(0).buffer(-.6).buffer(.6)
uk = uzyj(S, 'kosc', dd(kosc_, .1))
cien_rzucony(S, uk, 1.2, 3, 2, .42)
uk(fill='bg')
uk(fill='bone')
TET = Q([(52.4, 211), (52.6, 202), (51.8, 188), (50.2, 171), (47.6, 154), (43.4, 137), (37.4, 121), (30.4, 108), (23, 98.6), (17, 93), (11.6, 90)])
SZEW = Q([(2, 190), (6, 191.4), (9, 189.2), (13, 191), (17, 188.8), (21, 190.6), (25, 188.6), (29, 190.8), (33, 189.8), (37, 192.2), (40.6, 192.4), (43.4, 195.8), (46.6, 197.4), (48.6, 201.6), (51, 205)])
Rk = Relief(CX - 92, 60, CX + 4, 244, 1.0)
kx, ky = Rk.gx, Rk.gy
jj, ii = (ky[:, 0] - R.y0).astype(int), (kx[0] - R.x0).astype(int)
Zk = ZB0[np.ix_(jj, ii)] * .8
dt = Rk.odl(LineString(cr_pts(TET, 8)))
kon_ = np.clip((ky - 98) / 40, .15, 1)
Zk = Zk - 3.0 * np.exp(-(dt / 3.6) ** 2) * kon_                                     # rowek podniebienny
grz = LineString(cr_pts([(x + 6.6, y) for x, y in TET[1:7]], 8))
Zk += 1.9 * np.exp(-(Rk.odl(grz) / 2.2) ** 2)                                        # listewka kostna przy rowku
rs = np.random.RandomState(3)
szum = rozmyj(rs.normal(0, 1, Zk.shape), 14)
Zk += szum / szum.std() * .42
DOLK = []
pole_k = kosc_.intersection(WYC).difference(LineString(cr_pts(TET, 6)).buffer(5)).difference(LineString(SZEW).buffer(3)).buffer(-3)
for _ in range(4000):
    x, y = r2.uniform(CX - 60, CX - 6), r2.uniform(80, 232)
    if len(DOLK) < 26 and pole_k.contains(Point(x, y)) and (y < 170 or r2.random() < .2) and all(math.hypot(x - a, y - b) > 7 for a, b in DOLK):
        DOLK.append((x, y))
        Zk -= 1.1 * np.exp(-((kx - x) ** 2 + (ky - y) ** 2) / 2.6)
db_ = Rk.odl(LineString(cr_pts(KRAW, 8)))
Zk -= 3.4 * np.exp(-(db_ / 2.6) ** 1.4)
Zk -= 1.2 * np.exp(-(Rk.odl(LineString(SZEW)) / 1.3) ** 2)
Rk.Z = Zk
Lk = Rk.swiatlo(2)
S.add('<g %s>' % uk.clip)
Rk.pas(S, Lk, [(.555, 'yel', .1), (.49, 'yel', .12), (.415, 'yel', .12), (.33, 'yel', .13), (.22, 'cc', .09), (.1, 'cc', .09),
               (.655, 'bg', .3), (.72, 'bg', .3), (.79, 'bg', .35), (.88, 'bg', .45)], tol=.75, minp=18)
S.path(''.join('M%.1f %.1fh0' % p for p in DOLK), stroke='cc', sw=1.5, sop=.42)
S.eg()
S.path(smooth(KRAW), stroke='cc', sw=1.5)
S.path(polyline(SZEW), stroke='bg', sw=2.2, sop=.7, attrs='transform="translate(-.3 1)"')
S.path(polyline(SZEW), stroke='cc', sw=1.2, sop=.8)
# haczyk skrzydłowy
hak = Wg(Q([(76, 236), (70, 237.6), (65, 241), (61.4, 246), (62.6, 250.4), (66.4, 250), (69, 247.4), (73, 246), (78, 246)]))
kosc(S, 'hak', gl(hak, 3), sk=.28, kontur=1.2, rzut=(.8, 1.8, 1.4, .3))
# ---- otwory ----
def otwor(x, y, rx, ry, rot=0):
    S.ellipse(x, y, rx + 1.5, ry + 1.5, fill='bg', op=.75, rot=rot)
    S.ellipse(x, y, rx + .5, ry + .5, fill='cc', op=.92, rot=rot)
    S.ellipse(x + .5, y + .9, rx - .6, ry - .8, fill='art', op=.35, rot=rot)
OP, OW = Q([(10.6, 88)])[0], Q([(52.6, 212.4)])[0]
OM = Q([(57, 223.6), (50.4, 225)])
otwor(OP[0], OP[1], 6.4, 7.4, 12)
otwor(OW[0], OW[1], 4.0, 5.8, 8)
for q_ in OM:
    otwor(q_[0], q_[1], 1.9, 2.2)
# ---- tętnice ----
GAL = [(Q([(52, 192), (44, 184.6), (33, 182), (22, 178.6), (13, 179)]), 1.7, .7), (Q([(33, 182), (27, 175.6), (18, 172.6)]), 1.0, .5),
       (Q([(49.4, 165), (41, 156), (31, 153.6), (20, 148.6), (11, 149.6)]), 1.7, .7), (Q([(31, 153.6), (25, 158), (15, 159.4)]), 1.0, .5),
       (Q([(44.6, 141), (36, 132.4), (26, 131), (15, 126.4)]), 1.6, .6), (Q([(26, 131), (20, 134.6), (12, 135)]), .9, .5),
       (Q([(35, 116), (27.4, 111), (18, 110.8), (10, 107.6)]), 1.4, .6),
       (Q([(52.2, 197), (57, 190.4), (61.6, 187)]), 1.3, .7), (Q([(50.8, 176), (55, 168), (59, 165)]), 1.3, .7), (Q([(48, 156), (51.4, 147), (55, 143)]), 1.3, .7),
       (Q([(42.6, 134), (45, 126), (49, 121.6)]), 1.2, .6), (Q([(33.6, 113.6), (35.4, 105), (38.6, 100)]), 1.2, .6), (Q([(22, 98), (22.6, 90.4), (25, 85.6)]), 1.1, .6)]
for g_, a_, b_ in GAL:
    tetnica(S, g_, a_, b_, cien=False, obrys=1.0)
tetnica(S, TET, 4.4, 2.0)
for g_, a_, b_ in ((Q([(57, 223.6), (58.4, 231), (56, 240), (49, 249), (43, 262)]), 2.0, 1.3), (Q([(50.4, 225), (47, 232), (38, 238), (28, 246), (22, 262)]), 2.0, 1.2),
                   (Q([(38, 238), (27, 237.4), (16, 241), (9, 246)]), 1.2, .7), (Q([(56, 240), (57.6, 249), (55, 262)]), 1.2, .8)):
    tetnica(S, g_, a_, b_, obrys=1.0)
S.eg()
# ---- brzeg cięcia błony śluzowej: cień na dnie i jasna grubość ----
S.add('<g %s>' % uw.clip)
miekka_linia(S, uw.h, 'cc', 5, 2, .5, '1 1.6', 4)
S.eg()
uw(stroke='cc', sw=4.2)
uw(stroke='bg', sw=2.6)
uw(stroke='musc', sw=2.6, sop=.38)

# ================= PRAWA STRONA RYSUNKU: okienko na gruczoły =================
OKN = P_([(25, 145), (36, 139.6), (47, 141.6), (54, 151), (57.6, 168), (59, 186), (58.6, 203), (52, 211), (38, 212), (26, 206), (21, 192), (19.4, 172), (20.4, 155)])
okn = Wg(OKN)
uo = uzyj(S, 'okn', smooth(OKN, True))
uo(fill='bg'); uo(fill='soft', fop=.9); uo(fill='soft3', fop=.6)
r3 = random.Random(8)
Zr = [[], []]
def gest(x):          # 0 przyśrodkowo, 1 bocznie
    return min(1, max(0, (x - CX - 22) / 26))
for wa in (0, 1):
    for _ in range(9000):
        x, y = r3.uniform(CX + 17, CX + 61), r3.uniform(138, 214)
        g_ = gest(x)
        if wa and g_ < .5:
            continue
        od_ = 8.6 - (3.4 if not wa else 2.6) * g_ ** .8
        if okn.buffer(1.5).contains(Point(x, y)) and all(math.hypot((x - a) * 1.35, (y - b) * .86) > od_ for a, b, *_r in Zr[wa]):
            Zr[wa].append((x, y, r3.uniform(1.65, 2.05), r3.uniform(3.2, 4.1), r3.gauss(18, 26)))
def ziarna(L_, k=1.0):
    o = ''
    for x, y, a, b, ro in L_:
        u, v = -math.sin(math.radians(ro)) * (b - a) * k, math.cos(math.radians(ro)) * (b - a) * k
        o += 'M%.1f %.1fl%.1f %.1f' % (x - u, y - v, 2 * u, 2 * v)
    return o
S.add('<g %s>' % uo.clip)
for wa in (0, 1):
    d_ = ziarna(Zr[wa])
    S.path(d_, stroke='cc', sw=4.8, sop=.2, attrs='transform="translate(.8 1.3)"')
    S.path(d_, stroke='yel', sw=4.9)
    S.path(d_, stroke='bg', sw=3.7)
    S.path(d_, stroke='soft3', sw=3.7, sop=.85 if wa else 1)
    S.path(ziarna([(x - .5, y - .5, a, b, ro) for x, y, a, b, ro in Zr[wa]], .6), stroke='bg', sw=1.3, sop=.95)
miekka_linia(S, uo.h, 'cc', 5, 2, .5, '1 1.6', 4)
S.eg()
uo(stroke='cc', sw=3.8); uo(stroke='bg', sw=2.3); uo(stroke='musc', sw=2.3, sop=.38)
# płatek błony odwinięty przyśrodkowo: zwinięty wałek, widoczna strona wewnętrzna
PLA = P_([(27, 143.6), (19, 143.6), (13, 149.6), (10.4, 162), (9.8, 178), (11, 193), (15, 204), (23.4, 208.6), (27, 206.8), (22.8, 196), (20.4, 184), (19.8, 170), (21.4, 156)])
up2 = uzyj(S, 'pla', smooth(PLA, True))
cien_rzucony(S, up2, -1.2, 2.6, 1.8, .34)
up2(fill='bg'); up2(fill='soft3', fop=.75); up2(fill='musc', fop=.16)
S.add('<g %s>' % up2.clip)
miekka_linia(S, smooth(P_([(23, 146), (20, 160), (18.4, 176), (19.6, 192), (25, 208)])), 'musc', 7, 2.4, .5, '', 4)
miekka_linia(S, smooth(P_([(18, 148), (15, 163), (14, 178), (15.4, 192), (19.6, 203)])), 'bg', 3.4, 1.5, .85, '', 4)
S.eg()
up2(stroke='cc', sw=1.3)
