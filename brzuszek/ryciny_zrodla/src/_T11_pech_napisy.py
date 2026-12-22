# napisy i przekrój poprzeczny ryciny pecherzyk-budowa
S.text(8, 14, 'otwarty wzdłuż, od przodu; strona prawa po lewej', 11.5, 500, op=.8)
def cz(x, y, t_, skad, cel):
    S.text(x, y, t_, 14, 700)
    odn(S, [skad, cel])
cz(84, 122, 'szyjka', (84 + szr('szyjka', 14, 700) + 4, 118), poz(S_SZ + 40, -.35))
cz(30, 206, 'trzon', (30 + szr('trzon', 14, 700) + 4, 203), poz(S_SZ * .72, -.55))
cz(126, 356, 'dno', (122, 350), poz(20, .3))
DOL = min([g for g in KOM if g.area > 30], key=lambda g: math.dist((g.centroid.x, g.centroid.y), poz(S_SZ * .42, .3)))      # środek powiększenia
podpis(S, 208, 42, ['przewód', 'pęcherzykowy'], None, ['ok. 4 cm, 3 mm', '(tu poszerzony)'], strona='p')
odn(S, [(212, 53), poz(FS[2] + 8, -.86)])
podpis(S, 298, 34, ['przewód', 'wątrobowy'], (313, 44), strona='p', w=1, skad=(302, 44))
podpis(S, 202, 163, 'fałd szyjki', poz(S_SZ + 41, .38), skad=(198, 159))
podpis(S, 200, 182, ['zastawka', 'wężownicowata'], poz(FS[5] + 1, .55), ['5–12 fałdzików'], skad=(252, 174))
# powiększenie siatki fałdów: te same oczka co na rysunku, 3,3 raza większe
S.label(178, 231.5, 'fałdy błony śluzowej', 'układają się siatkowato')
LX, LY, LR, SK_ = 193, 277, 27, 3.3
x0, y0 = DOL.centroid.x, DOL.centroid.y
kx, ky = LX - x0, LY - y0
d_ = math.hypot(kx, ky)
S.circle(x0, y0, LR / SK_, stroke='bg', sw=3.2, sop=.8)
S.circle(x0, y0, LR / SK_, stroke='cc', sw=1.4)
for z_ in (1, -1):                                            # stożek powiększenia
    a_ = math.atan2(ky, kx) + z_ * math.acos((LR / SK_ - LR) / d_)
    q0, q1 = (x0 + LR / SK_ * math.cos(a_), y0 + LR / SK_ * math.sin(a_)), (LX + LR * math.cos(a_), LY + LR * math.sin(a_))
    S.path(polyline([q0, q1]), stroke='bg', sw=2.6, sop=.7)
    S.path(polyline([q0, q1]), stroke='cc', sw=1, sop=.6)
S.circle(LX + 1.6, LY + 2.4, LR, fill='cc', fop=.14)
S.circle(LX, LY, LR, fill='bg')
S.circle(LX, LY, LR, fill='soft3')
S.circle(LX, LY, LR, fill='grn', fop=.14)
S.add('<g %s>' % S.clip('lu', gd(Point(LX, LY).buffer(LR, 40), .05)))
PW2 = [affinity.translate(affinity.scale(g, SK_, SK_, origin=(x0, y0)), kx, ky).buffer(-1.6).buffer(2.2) for g in KOM if math.dist((g.centroid.x, g.centroid.y), (x0, y0)) < LR / SK_ + 6]
PW2 = [g for g in PW2 if g.geom_type == 'Polygon' and not g.is_empty]
S.ks('pd', ''.join(gladka(list(g.exterior.coords), 4.5) for g in PW2))
S.uz('pd', stroke='bg', sw=3.4, sop=.9, tr=(1.3, 1.6))
S.uz('pd', fill='yel', fop=.2)
S.uz('pd', fill='grn', fop=.52)
S.wyt('pd')
S.uz('pd', stroke='cc', sw=7, sop=.1, tr=(1.6, 2.2))
S.uz('pd', stroke='cc', sw=3.6, sop=.16, tr=(1, 1.4))
D = ''
rz = random.Random(5)
for g in PW2:
    if g.area < 60:
        continue
    m, q = g.centroid, math.sqrt(g.area) * .36
    a_ = rz.uniform(0, 6.28)
    D += 'M%s %sQ%s %s %s %s' % tuple(f(v) for v in (m.x + q * math.cos(a_), m.y + q * math.sin(a_), m.x + 1.5, m.y - 1, m.x + q * math.cos(a_ + 2.6), m.y + q * math.sin(a_ + 2.6)))
    D += 'M%s %sL%s %s' % tuple(f(v) for v in (m.x + .8, m.y - .4, m.x + q * .9 * math.cos(a_ - 1.8), m.y + q * .9 * math.sin(a_ - 1.8)))
S.path(D, stroke='cc', sw=2.6, sop=.16, attrs='transform="translate(.6 1)"')
S.path(D, stroke='soft3', sw=1.7, sop=.95)
S.eg()
S.uz('pd', stroke='cc', sw=1, sop=.55)
S.eg()
S.circle(LX, LY, LR, stroke='cc', sw=1.8)
UK = unary_union(PW2)
GRZ = max(((LX + a, LY + b) for a in range(6, 22) for b in range(-16, -2)), key=lambda q: UK.distance(Point(q)) if math.dist(q, (LX, LY)) < LR - 4 else -1)
DZ = [g for g in PW2 if g.area > 60 and math.dist((g.centroid.x, g.centroid.y), (LX, LY)) < LR - 6]
DP = max(DZ, key=lambda g: g.centroid.x * .8 + g.centroid.y)
podpis(S, 230, 266, 'fałd', GRZ, skad=(226, 262))
podpis(S, 230, 285, 'dołek', (DP.centroid.x + 2.6, DP.centroid.y + 2), skad=(226, 281))
podpis(S, 206, 328, ['brzeg przedni', 'wątroby'], (232, 297.4), skad=(232, 317))
S.label(324, 316, ['przewód', 'żółciowy', 'wspólny'], size=12)
odn(S, [(322, 312), (307, 306)])

# ================= PANEL: przekrój poprzeczny trzonu =================
PY = 398
PH = 208
S.text(8, PY - 9, 'Przekrój poprzeczny trzonu', 14, 700)
S.text(372, PY - 9, 'od przodu; strona prawa po lewej', 11.5, 500, 'end', op=.8)
S.ks('ra', gd(box(20, PY + 12, 360, PY + PH - 12).buffer(12)))
S.uz('ra', fill='bg')
S.wyt('ra')
S.uz('ra', fill='teal', fop=.1)
CX, CY, R0 = 174, PY + 108, 58
pk = lambda r_, a_: (CX + r_ * math.cos(math.radians(a_)), CY + r_ * math.sin(math.radians(a_)))
RL = R0 + 7                                                   # dół pęcherzyka (z paskiem tkanki łącznej)
lewy, prawy = pk(RL, -146), pk(RL, -34)
ZL = [(-10, PY + 88), (20, PY + 92), (50, PY + 91.5), (80, PY + 86)]                     # powierzchnia dolna płata prawego
ZP = [(268, PY + 86), (302, PY + 91), (340, PY + 88), (392, PY + 80)]                 # … i czworobocznego
# otrzewna: z płata prawego po dolnym obwodzie pęcherzyka na płat czworoboczny
OT = cr_pts([(x, y + 1.6) for x, y in ZL] + [(98, PY + 83.5), (109, PY + 86.5), (114, PY + 96), pk(R0 + 1.6, 183), pk(R0 + 1.4, 172)], 6) + [pk(R0 + 1.4, a_) for a_ in range(166, 13, -6)] + \
    cr_pts([pk(R0 + 1.4, 8), pk(R0 + 1.6, -3), (234, PY + 96), (239, PY + 86.5), (250, PY + 83.5)] + [(x, y + 1.6) for x, y in ZP], 6)
POT = Polygon(OT + [(392, PY - 10), (-10, PY - 10)]).buffer(0)
S.path(gd(POT), fill='bg')
S.path(gd(POT), fill='bone')
luk = [pk(RL, a_) for a_ in range(-146, -33, 8)]
obw = cr_pts(ZL + [(100, PY + 81), (112, PY + 77.5), lewy], 6) + luk + cr_pts([prawy, (236, PY + 77.5), (248, PY + 81)] + ZP, 6)
gw = Polygon(obw + [(392, PY - 10), (-10, PY - 10)]).buffer(0)
bryla(S, 'wt', gw, ton='musc', t0=.5, t1=.8, glebia=9, kontur=0, rzut=(1, 3), rzut_op=.12, blask=.3)
S.wyt('wt')
P2.kropki(S, gw.buffer(-4), 150, .8, 'cc', .16, seed=4)
S.eg()
# tkanka łączna między pęcherzykiem a wątrobą
TL = POT.difference(gw).difference(Point(CX, CY).buffer(R0)).intersection(box(100, PY, 248, PY + 104))
P2.kropki(S, TL.buffer(-.8), 110, .8, 'cc', .5, seed=9)
S.path(gd(LineString([pk(RL, a_) for a_ in range(-146, -33, 4)])), stroke='cc', sw=1, sop=.55)
# pęcherzyk: tkanka podsurowicza (strona wolna), błona mięśniowa, błona śluzowa z fałdami
K0 = Point(CX, CY).buffer(R0, 48)
for a, o in ((4, .05), (2.4, .07)):
    S.path(gd(affinity.translate(K0, a * .5, a)), fill='cc', fop=o)
S.path(gd(K0), fill='bg')
S.path(gd(K0), fill='bone', fop=.8)
RM1, RM2 = R0 - 4, R0 - 13
S.circle(CX, CY, RM1, fill='bg')
S.circle(CX, CY, RM1, fill='musc', fop=.2)
rm = random.Random(12)
D1, D2 = '', ''
a_ = 0
while a_ < 360:                                                 # dwie krzyżujące się warstwy pasemek, z przerwami
    l = rm.uniform(17, 25)
    if rm.random() < .84:
        D1 += linia([pk(RM1 - 1.3, a_), pk(RM1 - 3.2, a_ + l * .5), pk(RM2 + 1.4, a_ + l)])
    if rm.random() < .84:
        D2 += linia([pk(RM2 + 1.3, a_ + 3), pk(RM2 + 3.4, a_ + 3 + l * .5), pk(RM1 - 1.4, a_ + 3 + l)])
    a_ += 9.6
S.path(D1 + D2, stroke='cc', sw=2.8, sop=.2)
S.path(D1, stroke='musc', sw=2)
S.path(D2, stroke='art', sw=1.7, sop=.75)
SL_ = Point(CX, CY).buffer(RM2, 48)
S.path(gd(SL_), fill='bg')
S.path(gd(SL_), fill='soft')
S.path(gd(SL_), fill='musc', fop=.22, stroke='cc', sw=.9, sop=.6)
# światło: nierówne, zaokrąglone fałdy (co kilka wyższy)
rf = random.Random(21)
ring, a_ = [], 0
RS = RM2 - 5
while a_ < 352:
    sz = rf.uniform(11, 19)
    wy = rf.choice((4.5, 6, 7.5, 10.5, 13))
    ring += [pk(RS, a_), pk(RS - .6, a_ + sz * .22), pk(RS - wy * .72, a_ + sz * .4), pk(RS - wy, a_ + sz * .54), pk(RS - wy * .7, a_ + sz * .7), pk(RS - .4, a_ + sz * .88)]
    a_ += sz
SW_ = Polygon(cr_pts(ring, 5, True)).buffer(0)
SW_ = SW_.buffer(1).buffer(-1)
wkleslosc(S, 'sw', gd(SW_, .1), dno='grn', op=.4, glebia=6, kontur=1.1, blask=.35)
S.path(gd(SW_, .1), fill='hi', fop=.16)
S.circle(CX, CY, R0, stroke='cc', sw=1, sop=.4)
do = ring_d(list(LineString(OT).simplify(.12).coords), False)
S.path(do, stroke='bg', sw=4.4, sop=.8)
S.path(do, stroke='cc', sw=3.6, sop=.55)
S.path(do, stroke='teal', sw=2.5)

# klamry stron
klamra_kat(S, CX, CY, R0 + 15, -146, -34, h=4)
klamra_kat(S, CX, CY, R0 + 10, 140, 40, h=4)
S.text(CX, PY + 26, 'od strony wątroby: 2 warstwy', 12.5, 700, 'middle')
S.text(CX, PY + 196, 'strona wolna: 3 warstwy', 12.5, 700, 'middle')
S.text(40, PY + 58, ['płat', 'prawy'], 11.5, 500, 'middle', .85)
S.text(318, PY + 52, ['płat', 'czworoboczny'], 11.5, 500, 'middle', .85)
S.eg()
X = 364
for n_, y, nm, sub, cel in (('1', 108, 'błona śluzowa', None, pk(RM2 - 2.6, -4)), ('2', 131, 'błona mięśniowa', None, pk((RM1 + RM2) / 2, 10)), ('3', 154, 'błona surowicza', 'i tkanka podsurowicza', pk(R0 + 1.4, 25))):
    w = szr(nm, 12)
    S.label(X, PY + y, nm, sub, anchor='end', size=12)
    odn(S, [(X - w - 21, PY + y - 4), cel])
    S.num(X - w - 12, PY + y - 4.2, n_, r=7.4)
podpis(S, 16, PY + 122, ['tkanka łączna'], pk(R0 + 3.4, -144), ['torebki Glissona,', 'bez otrzewnej'], size=12, skad=(16 + szr('tkanka łączna', 12) + 3, PY + 118))
S.uz('ra', stroke='cc', sw=1.3, sop=.4)
S.h = PY + PH + 6
