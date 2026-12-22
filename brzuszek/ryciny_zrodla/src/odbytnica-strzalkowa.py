from _T10_wspolne import *
from _T10_wspolne import _f

H = 512
S = Rys('odbytnica-strzalkowa', H, 'Odbytnica z lewej strony na tle kości krzyżowej i guzicznej: część miedniczna i kroczowa, dwa zgięcia, skośna granica otrzewnej')
AX, AY, KM = 180, 434, 16.4               # odbyt (0, 0); 1 cm = 16.4; x ku tyłowi, y w górę
u = lambda x, y: (AX + x * KM, AY - y * KM)
U = lambda P_: [u(x, y) for x, y in P_]
lin = lambda n, a, b, st: S.lingrad(n, a[0], a[1], b[0], b[1], st, 'userSpaceOnUse')


def ip(t, tab):
    for (a, x), (b, y) in zip(tab, tab[1:]):
        if t <= b:
            v = max(0, (t - a) / (b - a))
            return x + (y - x) * v * v * (3 - 2 * v)
    return tab[-1][1]


# ================= KOŚĆ KRZYŻOWA I GUZICZNA (geometria) =================
PRZ = [(-.95, 19.2), (.5, 17.95), (1.8, 16.7), (2.85, 15.6), (3.65, 14.45), (4.3, 13.4), (4.75, 12.3), (5.05, 11.3), (5.2, 10.3), (5.2, 9.45), (5.05, 8.6), (4.85, 7.85), (4.62, 7.15), (4.32, 6.5), (3.95, 5.92)]   # powierzchnia przednia
GRA = [0, 2, 4, 6, 8, 10, 11, 12, 14]     # indeksy granic: S1..S5, guziczna
GRU = [3.1, 2.75, 2.45, 2.2, 1.95, 1.75, 1.55, 1.4, 1.25, 1.12, 1.0, .85, .75, .62, .45]
fc = cr_pts(U(PRZ), 10)
fn = normals(fc)
ft = [ip(i / 10, list(enumerate(GRU))) * KM for i in range(len(fc))]
sgn = 1 if fc[0][0] + fn[0][0] * 10 > fc[0][0] else -1
bc = [(p[0] + sgn * n[0] * t, p[1] + sgn * n[1] * t) for p, n, t in zip(fc, fn, ft)]
KRG = []
for a, b in zip(GRA, GRA[1:]):
    i, j = a * 10, b * 10
    g = Polygon(fc[i:j + 1] + bc[i:j + 1][::-1]).buffer(0)
    KRG.append(gladz(g.buffer(-.9), 2.2 if a < 8 else 1.5))

# ================= TŁO: ciało, tłuszcz, jama otrzewnej =================
SKO = [(6.5, 25.5), (7.7, 23), (8.8, 20), (9.3, 16.5), (9.2, 13), (8.4, 9.5), (6.9, 6.2), (5, 3.3), (3, 1.2), (1.35, .1), (.55, -.42), (0, -.12), (-.6, -.55), (-2, -.75), (-4.5, -.75), (-8.2, -.4), (-11.5, .3)]
CIA = Polygon(cr_pts(U(SKO), 8) + U([(-11.5, 25.5)])).buffer(0)
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%d"><rect width="380" height="%d" style="fill:%s"/></mask>' % (S.id('m1'), H, H, lin('m1g', (0, 46), (0, 112), [(0, 'bg', 0), (1, 'bg', 1)])))
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%d"><rect width="380" height="%d" style="fill:%s"/></mask>' % (S.id('m2'), H, H, lin('m2g', (10, 0), (92, 0), [(0, 'bg', 0), (1, 'bg', 1)])))
S.g('mask="%s"' % S.ref('m1'))
S.g('mask="%s"' % S.ref('m2'))
S.path(gd(CIA, .2), fill='soft3', fop=.62)
# tkanka wokół odbytnicy (podotrzewnowa) i między odbytnicą a kością: wiotka
TK = Polygon(cr_pts(U([(-11, 3.4), (-6, 2.9), (-2.5, 2.7), (.8, 3.4), (3.4, 5.6)]), 8) + fc[::-1] + U([(-1.2, 21), (-1.4, 24), (-11, 24)])).buffer(0)
S.path(gd(TK, .2), fill='bg', fop=.9)
S.path(gd(TK, .2), fill='soft', fop=.75)
S.eg()
S.path(d_o(U(SKO)), stroke='cc', sw=1.7, sop=.8)
S.eg()

# ================= ODBYTNICA I KONIEC ESICY (oś od odbytu w górę) =================
OS = [(0, -.05), (-.72, 1.3), (-1.42, 2.55), (-.85, 3.9), (.12, 5.4), (1.25, 7.0), (2.2, 8.8), (2.68, 10.6), (2.5, 12.3), (1.75, 13.75), (.65, 15.0), (-.85, 15.75), (-2.6, 15.7), (-4.2, 14.8), (-5.3, 13.4)]
SZE = [1.75, 1.75, 2.0, 4.0, 5.2, 5.2, 4.6, 4.1, 3.6, 3.2, 2.9, 2.75, 2.7, 2.7, 2.7]
C0 = resample(cr_pts(U(OS), 14), 1)
LC = arclen(C0)[-1]
gd_ = lambda x, y, a=0, b=9999: min(range(int(a), int(min(b, len(C0)))), key=lambda i: math.dist(C0[i], u(x, y)))
sW = [gd_(x, y) for x, y in OS]
sW[-1] = LC
sKR, sPO, sSZ = sW[2], gd_(1.75, 13.75), LC
print('kroczowa %.1f cm, miedniczna %.1f cm' % (sW[2] / KM, (sPO - sW[2]) / KM))
RK = Kiszka(U(OS), lambda t: ip(t * LC, list(zip(sW, [q * KM for q in SZE]))), lambda t: 1 if .2 < t < .75 else .3, tF=lambda t: -9, tO=lambda t: -10, seed=5, lam=1.0, amp=.045, krok=1.4)
w_ = RK.warstwa(0, LC, glad=3.2)
REC = w_['g']

# ================= RYSUNEK KOŚCI =================
# kanał krzyżowy i grzebień krzyżowy pośrodkowy
of = lambda k0, k1, a, b: [(p[0] + sgn * n[0] * (t + ip(i / 10, [(0, k0), (12, k1)]) * KM), p[1] + sgn * n[1] * (t + ip(i / 10, [(0, k0), (12, k1)]) * KM)) for i, (p, n, t) in enumerate(zip(fc, fn, ft))][a:b]
S.g('mask="%s"' % S.ref('m1'))
KAN = Polygon(bc[0:96] + of(1.25, .3, 0, 96)[::-1]).buffer(0)
S.path(gd(KAN, .2), fill='bg')
S.path(gd(KAN, .2), fill='soft4', fop=.9)
z0, z1 = of(1.25, .3, 0, 96), of(2.5, .75, 0, 96)
z1 = [(p[0] + (q[0] - p[0]) * (1 + .16 * math.sin(i / 3.7)), p[1] + (q[1] - p[1]) * (1 + .16 * math.sin(i / 3.7))) for i, (p, q) in enumerate(zip(z0, z1))]
GRZ = gladz(Polygon(z0 + z1[::-1]).buffer(0), 1.2)
S.path(gd(GRZ, .2), fill='bone', stroke='cc', sw=1.1, sop=.6)
kropki(S, GRZ.buffer(-2), 60, .8, 'yel', .35, 4)
for k, g in enumerate(KRG):
    nm = 'k%d' % k
    d = gs(g, 5) if False else gd(g, .15)
    S.path(d, fill='cc', fop=.1, attrs='transform="translate(1 1.6)"')
    S.path(d, fill='bg')
    S.path(d, fill='bone')
    if k == 2:
        S.path(d, fill='hi', fop=.75)
    S.path(d, stroke='cc', sw=1.6)
    jamki(S, g.buffer(-2.4), int(g.area / 17), 2.6, 1.5, .4, k + 3, 3.8)
S.eg()

# wiotka tkanka łączna między odbytnicą a kością: luźne nitki
rnd = random.Random(3)
RB = REC.boundary
D = ''
for i in range(26, len(fc) - 3, 5):
    p = fc[i]
    q_ = RB.interpolate(RB.project(Point(p)))
    if p[0] - q_.x > 3 and math.dist(p, (q_.x, q_.y)) < 22:
        D += 'M%s %sQ%s %s %s %s' % tuple(_f(v) for v in (p[0] - .8, p[1], (p[0] + q_.x) / 2, (p[1] + q_.y) / 2 + rnd.uniform(-4, 4), q_.x, q_.y + rnd.uniform(-3, 3)))
S.path(D, stroke='yel', sw=1, sop=.45)

# ================= PĘCHERZ (blady zarys) i JAMA OTRZEWNEJ =================
PEC = [(-4.0, 9.0), (-4.5, 10.0), (-5.6, 10.6), (-7.0, 10.5), (-8.4, 9.6), (-8.9, 8.2), (-8.0, 6.9), (-6.6, 6.0), (-5.2, 6.0), (-4.3, 6.9), (-3.95, 8.0)]
S.g('mask="%s"' % S.ref('m2'))
S.g('style="opacity:.8"')
bryla(S, 'pec', gd(W(U(PEC)), .15), baza='soft', ton='musc', t0=.08, t1=.36, glebia=9, kontur=1.3, rzut=None, konturop=.7)
S.eg()
S.eg()
PRZOD = 1 if RK.pkt(sW[5], 1)[0] < RK.pkt(sW[5], -1)[0] else -1          # strona osi zwrócona ku przodowi
FR = [RK.pkt(s, PRZOD) for s in range(int(sW[2]), int(LC) + 1, 2)]           # brzeg przedni ku górze, dalej dolny brzeg esicy
TY = [RK.pkt(s, -PRZOD) for s in range(int(sW[2]), int(LC) + 1, 2)]          # brzeg tylny, dalej górny brzeg esicy
yD = AY - 7.5 * KM                                                            # dno zagłębienia u mężczyzny
j0 = min(range(len(FR) // 2), key=lambda j: abs(FR[j][1] - (yD - 9)))
fr = FR[j0:]
dno = [u(-2.55, 7.72), u(-2.95, 7.5), u(-3.35, 7.72)]
za = [u(-3.72, 8.3), u(-3.98, 9.2), u(-4.55, 10.2), u(-5.7, 10.85), u(-7.1, 10.75), u(-8.6, 9.95), u(-10.2, 8.9), u(-11.5, 8.4)]
OTR = [(x - 1.6, y) for x, y in fr[::3][::-1]] + dno + za                     # blaszka w płaszczyźnie pośrodkowej
OTR = cr_pts(OTR, 6)
JAM = Polygon(OTR + U([(-11.5, 24), (-1.5, 24), (-1.3, 21), (-1.0, 19.3)]) + fc[4:24]).buffer(0)
S.g('mask="%s"' % S.ref('m1'))
S.g('mask="%s"' % S.ref('m2'))
S.path(gd(JAM, .3), fill='bg')
S.path(gd(JAM, .3), fill='teal', fop=.15)
S.eg()
S.eg()

# ================= KREZKA ESICY =================
i23 = GRA[2] * 10
iT = min(range(len(TY)), key=lambda j: math.dist(TY[j], u(3.1, 14.6)))
wolny = cr_pts([fc[5], u(-2.0, 18.7), u(-3.9, 17.6), u(-5.4, 16.2), TY[-3]], 8)
KZ = Polygon(fc[5:i23 + 3] + TY[iT:-2] + wolny[::-1][1:-1]).buffer(.4)
KZ = max(KZ.geoms, key=lambda q: q.area) if hasattr(KZ, 'geoms') else KZ
S.ks('krz', gd(KZ, .2))
S.uz('krz', fill='cc', tr=(1.4, 2), fop=.08)
S.uz('krz', fill='bg')
S.uz('krz', fill='teal', fop=.34)
S.wyt('krz')
D1, D2 = '', ''
for k, t in enumerate(np.linspace(.04, .93, 13)):
    a = fc[5 + int(t * (i23 - 6))]
    b = TY[int(len(TY) - 3 - (len(TY) - 3 - iT) * t)]
    m = ((a[0] + b[0]) / 2 - 2, (a[1] + b[1]) / 2 - 3)
    d = 'M%s %sQ%s %s %s %s' % tuple(_f(v) for v in (*a, *m, *b))
    if k % 2:
        D1 += d
    else:
        D2 += d
S.path(D1, stroke='bg', sw=1.8, sop=.55)
S.path(D2, stroke='teal', sw=1, sop=.45)
S.eg()
S.path(smooth(wolny[::5] + [wolny[-1]]), stroke='bg', sw=5)
S.path(smooth(wolny[::5] + [wolny[-1]]), stroke='teal', sw=2.8)

# ================= JELITO =================
RK.bryla(S, 'rec', w_, ton=.1)
# prążki warstwy podłużnej (równomierna), na esicy skupione w taśmie
D = ''
for t in np.linspace(-.8, .8, 9):
    s0, s1 = sW[2] + 30 + 22 * abs(t) + rnd.uniform(0, 14), sPO - 8 + rnd.uniform(-12, 8)
    P_ = [RK.pkt(s, t) for s in np.arange(s0, s1, 7)]
    D += smooth(P_)
S.path(D, stroke='art', sw=1, sop=.17, dash='26 7 13 9')
A_, B_ = [], []
for j in range(26):
    s = sPO - 26 + (LC + 2 - sPO + 26) * j / 25
    w = .22 + .5 * max(0, 1 - (s - (sPO - 26)) / 62) ** 1.4
    A_.append(RK.pkt(s, .02 + w))
    B_.append(RK.pkt(s, .02 - w))
tg = Polygon(A_ + B_[::-1]).buffer(0)
zz = lin('tsm', u(2.2, 13.2), u(.1, 15.6), [(0, 'bone', 0), (1, 'bone', .95)])
S.path(gd(tg, .2), fill=zz)
br = [cr_pts(q[::4], 5) for q in (A_[8:], B_[8:])]
S.path(''.join(linia(q[::4]) for q in (A_[9:], B_[9:])), stroke='cc', sw=.9, sop=.5)
# ================= OTRZEWNA NA JELICIE =================
F0 = FR[j0]
GRN = [(F0[0] - 6, F0[1] + 5), (F0[0], F0[1] + 4), u(-.1, 7.95), u(1.0, 8.55), u(1.95, 9.55), u(2.65, 10.95), u(3.15, 12.5), u(3.45, 13.8), u(3.9, 14.9)]
gc = cr_pts(GRN, 10)
FILM = Polygon(gc + U([(4, 20), (-8, 20), (-8, 9)])).buffer(0)
ff = gd(FILM.intersection(REC.buffer(2)), .2)
S.path(ff, fill='bg', fop=.14)
S.path(ff, fill='teal', fop=.2)
S.path(d_o(gc[::5]), stroke='cc', sw=5, sop=.16, attrs='transform="translate(1.2 2.6)"')
S.path(d_o(gc[::5]), stroke='bg', sw=5.4)
S.path(d_o(gc[::5]), stroke='teal', sw=3.4)
S.path(d_o([(x - .6, y - .9) for x, y in gc[::5]]), stroke='bg', sw=.9, sop=.6)
S.eg()
RK.kontur(S, w_, 2)
# przecięty koniec esicy
e0, e1 = RK.pkt(LC, 1), RK.pkt(LC, -1)
ek = math.degrees(math.atan2(e1[1] - e0[1], e1[0] - e0[0]))
eR = math.dist(e0, e1) / 2
exy = ((e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2)
S.ellipse(*exy, eR, eR * .42, fill='bg', rot=ek)
S.ellipse(*exy, eR, eR * .42, fill='musc', fop=.9, stroke='cc', sw=1.8, rot=ek)
S.ellipse(*exy, eR * .78, eR * .29, fill='soft', stroke='cc', sw=.8, sop=.6, rot=ek)
S.ellipse(*exy, eR * .6, eR * .19, fill='cc', fop=.55, rot=ek)
# blaszka pośrodkowa: przednia ściana odbytnicy – dno zagłębienia – pęcherz
S.g('mask="%s"' % S.ref('m2'))
o_ = resample(OTR, 5)
S.path(d_o(o_), stroke='bg', sw=5.6)
S.path(d_o(o_), stroke='teal', sw=3.3)
S.path(d_o([(x - .7, y - .5) for x, y in o_]), stroke='bg', sw=.8, sop=.55)
S.eg()
# niżej sięgające dno u kobiety
KOB = [(x, y) for x, y in cr_pts([FR[j0], u(-1.95, 6.9), u(-2.4, 5.8), u(-2.95, 5.5), u(-3.45, 5.8), u(-3.7, 6.6)], 8)]
S.path(d_o(KOB[::4]), stroke='bg', sw=4.4)
S.path(d_o(KOB[::4]), stroke='teal', sw=2.2, dash='4.6 3.6', cap='butt')

# ================= PRZEPONA MIEDNICY, ZWIERACZ =================
GO = [(3.95, 5.95), (2.8, 4.75), (1.5, 3.72), (.3, 3.2), (-1.2, 3.02), (-2.6, 3.2), (-4.4, 3.85), (-6.8, 4.5), (-9.5, 4.9)]
DOL = [(4.5, 5.6), (3.2, 4.25), (1.75, 3.15), (.3, 2.56), (-1.2, 2.42), (-2.6, 2.6), (-4.4, 3.2), (-6.8, 3.85), (-9.5, 4.25)]
S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%d"><rect width="380" height="%d" style="fill:%s"/></mask>' % (S.id('m3'), H, H, lin('m3g', (100, 0), (138, 0), [(0, 'bg', 0), (1, 'bg', 1)])))
ga, gb = cr_pts(U(GO), 8), cr_pts(U(DOL), 8)
PM = Polygon(ga + gb[::-1]).buffer(0)
S.g('mask="%s"' % S.ref('m3'))
bryla(S, 'pm', PM, baza='soft', ton='musc', t0=.55, t1=.95, glebia=4, kontur=0, rzut=(1, 2.4), rzut_op=.16)
S.wyt('pm')
S.path(''.join(d_o([(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k) for a, b in zip(ga[::6], gb[::6])]) for k in (.2, .4, .6, .8)), stroke='art', sw=1, sop=.55, dash='17 4 9 5')
S.path(d_o([(a[0] + (b[0] - a[0]) * .14, a[1] + (b[1] - a[1]) * .14) for a, b in zip(ga[::6], gb[::6])]), stroke='bg', sw=1.2, sop=.5)
S.eg()
S.uz('pm', stroke='cc', sw=1.6)
S.eg()
ax0, ax1 = u(-.15, .28), u(-.98, 1.86)
ak = math.atan2(ax1[1] - ax0[1], ax1[0] - ax0[0])
vx, vy = math.cos(ak), math.sin(ak)                 # wzdłuż osi, w górę
wx, wy = -vy, vx                                    # w poprzek
if wx < 0:
    wx, wy = -wx, -wy
Lz = math.dist(ax0, ax1)
pz = lambda a, b: (ax0[0] + vx * a * Lz + wx * b * KM, ax0[1] + vy * a * Lz + wy * b * KM)
ZW = W([pz(0, -1.05), pz(-.06, -.4), pz(-.07, .4), pz(0, 1.05), pz(.22, 1.45), pz(.5, 1.55), pz(.8, 1.45), pz(1, 1.12), pz(1.07, .4), pz(1.07, -.4), pz(1, -1.12), pz(.8, -1.45), pz(.5, -1.55), pz(.22, -1.45)])
S.ks('zw', gd(ZW, .12))
S.uz('zw', fill='cc', tr=(1.5, 2.2), fop=.13)
S.uz('zw', fill='bg', fop=.55)
S.uz('zw', fill=S.lingrad('zwG', 0, 0, 1, .4, [(0, 'musc', .7), (.35, 'musc', .55), (.7, 'musc', .85), (1, 'art', .8)]))
S.wyt('zw')
D = ''
for t in np.linspace(.02, 1.02, 10):
    D += smooth([pz(t + .06, -1.75), pz(t - .05, -.9), pz(t - .1, 0), pz(t - .05, .9), pz(t + .06, 1.75)])
S.path(D, stroke='art', sw=1.1, sop=.5)
S.path(smooth([pz(.15, -1.2), pz(.5, -1.36), pz(.85, -1.2)]), stroke='bg', sw=2.2, sop=.5)
S.eg()
# przewód w głębi zwieracza
KNL = gd(W([pz(-.2, -.7), pz(-.02, -.8), pz(.5, -.82), pz(1.12, -.86), pz(1.12, .86), pz(.5, .82), pz(-.02, .8), pz(-.2, .7)]), .15)
S.wyt('zw')
S.path(KNL, fill='bg', fop=.38)
S.path(KNL, stroke='cc', sw=1.1, sop=.4)
S.eg()
S.uz('zw', stroke='cc', sw=1.7)
# odbyt
S.path(d_o([pz(-.16, -.8), pz(-.26, -.3), pz(-.2, 0), pz(-.26, .3), pz(-.16, .8)]), stroke='cc', sw=1.8)
if BEZ:
    zapisz10(S)
    sys.exit()

# ================= KĄT =================
fl = u(-1.42, 2.55)
d1 = math.atan2(u(-1.42, 2.55)[1] - u(-.85, 3.9)[1], u(-1.42, 2.55)[0] - u(-.85, 3.9)[0]) + .06
d2 = d1 - math.radians(60)
R1 = 1.95 * KM
for d_, r_ in ((d1, R1 + 7), (d2, R1 + 7)):
    q0 = (fl[0] + math.cos(d_) * 3, fl[1] + math.sin(d_) * 3)
    q1 = (fl[0] + math.cos(d_) * r_, fl[1] + math.sin(d_) * r_)
    S.path(polyline([q0, q1]), stroke='bg', sw=3, sop=.8)
    S.path(polyline([q0, q1]), stroke='cc', sw=1.3, dash='5 3', cap='butt')
gorny = u(.12, 5.4)
S.path(polyline([(fl[0] - math.cos(d1) * 24, fl[1] - math.sin(d1) * 24), fl]), stroke='cc', sw=1.3, dash='5 3', cap='butt')
S.circle(fl[0], fl[1], 2.1, fill='cc')
arc = [(fl[0] + math.cos(d1 + (d2 - d1) * i / 10) * R1, fl[1] + math.sin(d1 + (d2 - d1) * i / 10) * R1) for i in range(11)]
S.path(d_o(arc[::2]), stroke='bg', sw=4.4, sop=.9)
S.path(d_o(arc[::2]), stroke='cc', sw=2)

# ================= MIARKA =================
xm = 19
y0m, y1m, y2m = AY, AY - 7.5 * KM, AY - 5.5 * KM
S.path('M%s %sL%s %s' % (xm, _f(y0m), xm, _f(y1m)), stroke='cc', sw=1.6)
S.path(''.join('M%s %sh%s' % (xm, _f(y0m - i * KM), 7 if i in (0, 5) else 4.5) for i in range(0, 8)), stroke='cc', sw=1.2)
S.path('M%s %sL%s %s' % (xm, _f(y1m), _f(dno[1][0] - 2), _f(y1m)), stroke='cc', sw=1.6)
S.path('M%s %sL%s %s' % (xm, _f(y2m), _f(u(-2.95, 5.5)[0] - 2), _f(y2m)), stroke='cc', sw=1.6, dash='5 3.4', cap='butt')
S.path('M%s %sL%s %s' % (xm, _f(y0m), _f(AX - 24), _f(y0m)), stroke='cc', sw=1, sop=.45, dash='2 3', cap='butt')

# ================= PODPISY =================
S.text(8, 16, 'Odbytnica z lewej strony', 14, 700)
S.text(8, 35, '← przód', 11.5, 500, op=.8)
S.text(372, 35, 'tył →', 11.5, 500, 'end', op=.8)
for k, g in enumerate(KRG[:5]):
    c = g.centroid
    S.text(c.x, c.y + 4.4, str(k + 1), 12.5, 700, 'middle')
L = lambda y, nm, cel, sub=None, x=8, **k: podp(S, x, y, nm, cel, sub, 'l', **k)
P = lambda y, nm, cel, sub=None, **k: podp(S, 372, y, nm, cel, sub, 'p', **k)
L(66, ['krezka okrężnicy', 'esowatej'], u(-.75, 17.75), w=0)
L(150, ['okrężnica', 'esowata'], u(-3.6, 15.3), w=0)
S.text(150, 252, 'otrzewna', 12.5, 650, 'middle', fill='teal')
S.leader([(126, 237), (u(-2.95, 7.5)[0] + 9, u(0, 9.6)[1])]) if False else None
S.leader([(158, 257), (gc[21][0], gc[21][1])])
S.text(62, 280, 'pęcherz', 11.5, 500, op=.8)
S.text(xm + 8, y1m - 6, 'dno zagłębienia', 12.5, 650)
S.text(xm + 8, y1m + 15, 'mężczyzna 7,5 cm', 11.5, 500)
S.text(xm + 8, y2m + 15, 'kobieta 5,5 cm', 11.5, 500)
S.text(xm + 8, y0m - 5, 'odbyt = 0', 11.5, 500, op=.8)
L(387, ['zgięcie', 'kroczowe'], u(-2.42, 2.35), x=34, w=0)
S.text(arc[0][0] - 6, arc[0][1] + 5, 'ok. 60°', 12.5, 650, 'end')
x, y = u(.42, 6.85)
S.text(x, y, ['część', 'miedniczna', ('bańka odbytnicy', 11.5, 500, None), ('12–15 cm', 11.5, 500, None)], 13, 700, 'middle')
P(120, ['3. kręg', 'krzyżowy'], (KRG[2].centroid.x + 11, KRG[2].centroid.y + 4), ['początek', 'odbytnicy'], w=1)
P(245, ['zgięcie', 'krzyżowe'], RK.pkt(gd_(2.68, 10.4), -PRZOD * .96), ['wypukłe', 'ku tyłowi'], w=1)
P(322, ['kość', 'guziczna'], (KRG[6].centroid.x + 1, KRG[6].centroid.y), w=0)
P(372, ['przepona', 'miednicy'], u(2.05, 3.8), ['granica części'], w=0)
P(424, ['część', 'kroczowa'], u(-.95, 2.12), 'ok. 3 cm', w=0)
P(472, ['zwieracz odbytu', 'zewnętrzny'], pz(.3, 1.3), w=0)
podp(S, 196, 482, 'odbyt', None)
S.leader([(206, 471), pz(-.24, 0)])
S.rect(8, 497, 16, 9, 4.5, fill='teal')
S.text(29, 505.5, 'otrzewna: z przodu górne 2/3, z boków górna 1/3, z tyłu brak', 11.5, 500)
zapisz10(S)
