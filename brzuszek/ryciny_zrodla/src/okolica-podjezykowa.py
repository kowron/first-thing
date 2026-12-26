# Okolica podjęzykowa: język uniesiony, widok od przodu i z góry; po prawej stronie rysunku okno po usunięciu błony śluzowej
from _T14_wspolne import *
from _T14_wspolne import _dec, _al
NAP = 'bez' not in sys.argv
from shapely.ops import linemerge
S = Svg('okolica-podjezykowa', 540, 'Dno jamy ustnej po uniesieniu języka: po lewej stronie rysunku błona śluzowa z fałdem i brodawką podjęzykową, po prawej po jej usunięciu ślinianka podjęzykowa, przewód ślinianki podszczękowej i mięsień żuchwowo-gnykowy')
CX = 190
SK, PER, FOR, Y0 = 5.7, 110.0, .8, 448          # skala z przodu, głębia perspektywy, skrót w głąb, y osi siekaczy


def R3(x, y, skrot=FOR):
    """mm: x od linii pośrodkowej (+ w prawo rysunku), y ku tyłowi od osi siekaczy -> punkt rysunku i skala"""
    s = 1 / (1 + max(y, -20) / PER)
    return (CX + x * SK * s, Y0 - SK * skrot * PER * math.log(1 + max(y, -20) / PER), SK * s)


def M(pts, s=1):
    return [R3(s * a, b)[:2] for a, b in pts]


Q = lambda pts, s=1: [(CX + s * a, b) for a, b in pts]
lus = lambda L_: [(2 * CX - x, y) for x, y in L_]
# ================= ŁUK DOLNY =================
ZB, LZ = rozstaw(DOL, DT)
os_ = [p for p, s in zip(DOL, arclen(DOL)) if s <= LZ + 3]
NO = normals(os_)
def odsun(pts, N_, fn):
    return [(p[0] + n[0] * fn(i / (len(pts) - 1)), p[1] + n[1] * fn(i / (len(pts) - 1))) for i, (p, n) in enumerate(zip(pts, N_))]
zn = 1 if odsun(os_, NO, lambda t: 1)[len(os_) // 2][0] > os_[len(os_) // 2][0] else -1
ZEW = odsun(os_, NO, lambda t: zn * (5.0 + 1.5 * t))
WEW = odsun(os_, NO, lambda t: -zn * (4.4 + 1.4 * min(1, t * 1.6)))
zp, wp = M(ZEW[::10] + [ZEW[-1]]), M(WEW[::10] + [WEW[-1]])
KON = [(326.4, 238), (322, 229), (311, 224), (297, 224), (285, 228), (278.4, 236)]           # zaokrąglony tylny koniec wału
zp, wp = [p for p in zp if p[1] > 248], [p for p in wp if p[1] > 246]
if 'dbg' in sys.argv:
    print([tuple(round(v) for v in p) for p in wp[::3]], [tuple(round(v) for v in p) for p in zp[::3]])
WAL_ = zp + KON + wp[::-1]
wal = unary_union([Polygon(cr_pts(WAL_ + [(CX - 1, wp[0][1]), (CX - 1, zp[0][1])], 6)).buffer(0), Polygon(cr_pts(lus(WAL_) + [(CX + 1, wp[0][1]), (CX + 1, zp[0][1])], 6)).buffer(0)]).buffer(.6).buffer(-.6)
wal = max(wal.geoms, key=lambda g: g.area) if hasattr(wal, 'geoms') else wal
wal = Polygon(wal.exterior)
# ================= KSZTAŁTY (dx, y) =================
JEZ = [(0, 74), (20, 75), (42, 80), (60, 91), (72, 108), (76, 129), (73.6, 151), (66.6, 173), (57.6, 194), (49, 214), (41, 235), (34, 256), (28.6, 276), (23.6, 294), (18, 308), (10, 317), (0, 320)]
jez = Polygon(cr_pts(Q(JEZ), 8) + cr_pts(Q(JEZ, -1), 8)[::-1]).buffer(0)
dno = Polygon(lus(wp)[::-1] + wp + [(282, 238), (262, 228), (118, 228), (98, 238)]).buffer(1)
FALD = [(71, 268), (70, 290), (66.6, 314), (61, 338), (53, 360), (42, 382), (29, 400), (17.6, 411)]
PAP = (15.6, 412)
FS = [(33, 222), (37.6, 206), (39, 188), (36.6, 170), (31.4, 152), (24.4, 135), (17, 120), (10.6, 110)]
CIE = [(.555, 'musc', .17), (.49, 'musc', .18), (.415, 'musc', .19), (.33, 'musc', .19), (.23, 'cc', .12), (.12, 'cc', .13)]
JAS = [(.655, 'bg', .2), (.72, 'bg', .22), (.79, 'bg', .26), (.87, 'bg', .36), (.94, 'bg', .5)]

# ================= MAPA WYSOKOŚCI całej błony śluzowej =================
R = Relief(CX - 96, 54, CX + 96, 436, 1.2)
gx, gy = R.gx, R.gy
xs = gx - CX
Dj = R.wn(jez)
zj = 15 * np.sqrt(np.clip(1 - (1 - np.clip(Dj / 28, 0, 1)) ** 2, 0, 1))
Zp_ = 13 * np.exp(-(np.clip(R.odl(wal), 0, 99) / 8) ** 1.3)                    # dziąsło
Z = np.where(Dj > 0, zj, Zp_)
Z = rozmyj(Z, 14)
Z -= 3.6 * np.exp(-(xs / 8.5) ** 2) * np.clip((gy - 88) / 34, 0, 1) * np.clip((246 - gy) / 60, 0, 1)      # rynienka na spodzie języka
Z += 2.4 * (np.exp(-((xs - 22) / 13) ** 2) + np.exp(-((xs + 22) / 13) ** 2)) * np.clip((gy - 130) / 50, 0, 1) * np.clip((300 - gy) / 70, 0, 1)
for s in (-1, 1):
    dl_ = R.odl(LineString(cr_pts(Q(FS, s), 8)))
    Z += 2.2 * np.exp(-(dl_ / 2.8) ** 2) * np.clip((gy - 110) / 14, 0, 1) * np.clip((226 - gy) / 16, 0, 1)
    c = cr_pts(Q(FALD, s), 10)                                                 # fałd podjęzykowy: guzkowaty wałek
    dl_ = R.odl(LineString(c))
    am = np.clip((gy - 262) / 34, 0, 1)
    Z += 8.6 * am * np.exp(-(dl_ / 7.2) ** 2.4)
    r2 = random.Random(9 + s)
    sm = resample(c, 9.5)
    nn = normals(sm)
    for i, (x, y) in enumerate(sm):
        a, w_ = r2.uniform(-3.2, 3.2), r2.uniform(3.4, 5)
        q = np.hypot(gx - x - nn[i][0] * a, gy - y - nn[i][1] * a)
        Z += r2.uniform(1.2, 2.4) * am * np.exp(-(q / w_) ** 2)
    ax_ = LineString(Q([(24, 405), (12, 415)], s))                              # brodawka: zgrubiały przedni koniec fałdu
    Z += 8.4 * np.exp(-(R.odl(ax_) / 6) ** 2.6)
wz = 2.4 + 4.2 * np.clip((gy - 210) / 180, 0, 1)                                # wędzidełko
Z += 9 * np.exp(-(np.abs(xs) / wz) ** 1.7) * np.clip((gy - 196) / 60, 0, 1) * np.clip((414 - gy) / 16, 0, 1)
R.Z = Z
L = R.swiatlo(2)

S.add('<g %s>' % zanik(S, 'zd', 236, 262, 500, 510))
ud = uzyj(S, 'dno', dd(dno))
for k_, o_ in (('bg', 1), ('soft', 1), ('musc', .44)):
    ud(fill=k_, fop=o_)
S.add('<g %s>' % ud.clip)
R.pas(S, L, CIE + JAS, tol=.75, minp=12)
miekka_linia(S, dd(wal), 'cc', 5, 2.4, .26, '0 0', 4)
from _P5_wspolne import guzkowaty
cw = resample(cr_pts(Q(FALD, -1), 10), 2)
FW, *_r = vtube(cw, lambda s, t: 5 + 9 * math.sin(math.pi / 2 * min(1, t * 2.4)) - 2.4 * max(0, t - .6), 1.5)
FW = guzkowaty(FW.union(Point(CX - 16, 411.6).buffer(6.4)).buffer(2).buffer(-2), 1.3, 10, 6)
uf = uzyj(S, 'fal', gl(FW, 3))
S.path(uf_d := gl(affinity.translate(FW, 2.2, 2.6), 3), fill='cc', fop=.12)
S.path(gl(affinity.translate(FW, 1.2, 1.4), 3), fill='art', fop=.3)
uf(fill='bg', fop=.45); uf(fill='soft', fop=.6)
S.add('<g %s>' % uf.clip)
R.pas(S, L, CIE + JAS, tol=.75, minp=12)
miekka_linia(S, uf.h, 'musc', 9, 2.6, .6, '-2.8 -3', 4)
miekka_linia(S, uf.h, 'bg', 5, 1.8, .75, '2.4 2.8', 4)
S.eg()
S.eg()
S.eg()
if 'goly' not in sys.argv:
    exec(open(os.path.join(TU, '_T14_podj_okno.py'), encoding='utf-8').read())

# ================= JĘZYK: powierzchnia dolna =================
uj = uzyj(S, 'jez', dd(jez))
for q_, op_ in ((ud.clip + ' mask="%s"' % S.ref('zd'), .36), (uo.clip, .3)):
    S.add('<g %s>' % q_)
    cien_rzucony(S, uj, 1.6, 5, 4.4, op_, 5)
    S.eg()
for k_, o_ in (('bg', 1), ('soft', 1), ('musc', .34)):
    uj(fill=k_, fop=o_)
S.add('<g %s>' % uj.clip)
R.pas(S, L, CIE + JAS, tol=.75, minp=12)
S.path(dd(jez), fill=S.lingrad('jd', 0, 226, 0, 320, [(0, 'musc', 0), (1, 'musc', .14)], 'userSpaceOnUse'))
for p_, w_, o_ in (([(-52, 104), (-61, 122), (-61, 144)], 7, .55), ([(-24, 91), (-10, 88), (6, 89)], 5, .4)):       # wilgotne odblaski
    pasmo(S, Q(p_), w_, 'bg', o_, 1.8)
S.eg()
gk = S.lingrad('gk', 0, 226, 0, 318, [(0, 'cc', 1), (1, 'cc', .25)], 'userSpaceOnUse')
S.path(smooth(Q(JEZ[:-1], -1)[::-1] + Q(JEZ[1:-1])), stroke=gk, sw=1.8)
# fałdy strzępiaste: drobno ząbkowany brzeg
for s in (-1, 1):
    c = resample(cr_pts(Q(FS, s), 8), 1.0)
    n = normals(c)
    zew_ = 1 if (n[len(n) // 2][0] > 0) == (s > 0) else -1
    A_ = arclen(c)
    zab = []
    for (x, y), m_, a in zip(c, n, A_):
        w = min(1, a / 16, (A_[-1] - a) / 20)
        h = (1.1 + 2.4 * abs(math.sin(a / 5.6 * math.pi)) ** .8) * max(0, w)
        zab.append((x + zew_ * m_[0] * h, y + zew_ * m_[1] * h))
    pf = polyline(_dec(zab, .15) + _dec(c[::-1], .2)) + 'Z'
    S.path(pf, fill='cc', fop=.22, attrs='transform="translate(1 1.8)"')
    S.path(pf, fill='bg'); S.path(pf, fill='musc', fop=.42)
    S.path(polyline(_dec(zab, .15)), stroke='cc', sw=.9, sop=.7)
# wędzidełko: cienki pośrodkowy fałd ze spodu języka na dno, u dołu rozszerza się między brodawkami
WE1 = [(.5, 206), (1.5, 236), (2.6, 272), (3.8, 308), (5.2, 340), (7, 368), (10, 390), (15, 402), (8, 405.4), (0, 406)]
wed = Polygon(cr_pts(Q(WE1), 8) + cr_pts(Q(WE1, -1), 8)[::-1]).buffer(0)
for q_ in (4.4, 2.2):
    S.path(gl(affinity.translate(wed, q_, .8).intersection(box(0, 232, 380, 392)), 8), fill='cc', fop=.11)
uw_ = uzyj(S, 'wed', gl(wed, 6))
gwd = lambda k_, o_: S.lingrad('w' + k_, 0, 206, 0, 256, [(0, k_, 0), (1, k_, o_)], 'userSpaceOnUse')
gw2 = lambda k_, o_: S.lingrad('v' + k_, 0, 206, 0, 408, [(0, k_, 0), (.25, k_, o_), (.86, k_, o_), (1, k_, 0)], 'userSpaceOnUse')
uw_(fill=gw2('bg', 1)); uw_(fill=gw2('soft', 1)); uw_(fill=gw2('musc', .3))
S.add('<g %s>' % uw_.clip)
miekka_linia(S, smooth(Q([(2.6, 240), (4.4, 300), (6.6, 350), (11, 394)])), 'musc', 3.4, 1.4, .7, '', 3)
S.path(smooth(Q([(-.5, 226), (-.9, 270), (-1.4, 320), (-2.4, 366), (-4, 392)])), stroke='bg', sw=2, sop=.75)
S.eg()
gk2 = S.lingrad('gk2', 0, 214, 0, 404, [(0, 'cc', 0), (.3, 'cc', .7), (.8, 'cc', .7), (1, 'cc', 0)], 'userSpaceOnUse')
S.path(smooth(Q(WE1[:8])), stroke=gk2, sw=1.2)
S.path(smooth(Q(WE1[:8], -1)), stroke=gk2, sw=1)

# ================= UJŚCIA =================
def uj_zolte(x, y, r=1.9):
    S.circle(x, y, r + 1, fill='bg', fop=.7)
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1)
cf = cr_pts(Q(FALD, -1), 10)
Lf = arclen(cf)[-1]
UJM = [point_at(cf, Lf * t) for t in (.13, .235, .345, .455, .56, .665, .765)]
for x, y in UJM:
    uj_zolte(x, y)
for s in (-1, 1):
    b = Wg([(CX + s * a_, b_) for a_, b_ in ((6.6, 411.6), (9.6, 406.6), (15.4, 403.8), (21.6, 403.4), (24.4, 407.6), (21, 414), (14.4, 418), (8.6, 416.6))])
    ub = uzyj(S, 'br%d' % s, gl(b, 4))
    cien_rzucony(S, ub, 1, 2.2, 1.6, .26, 3)
    ub(fill='bg'); ub(fill='soft'); ub(fill='musc', fop=.4)
    S.add('<g %s>' % ub.clip)
    miekka_linia(S, ub.h, 'musc', 6, 2, .6, '-1.8 -2.2', 3)
    miekka_linia(S, ub.h, 'bg', 3.4, 1.4, .8, '1.8 2', 3)
    S.eg()
    if s > 0:
        ub(stroke='cc', sw=1, sop=.3)
    uj_zolte(CX + s * 13.6, 411.4, 2.1)

# ================= DZIĄSŁO I ZĘBY =================
uw2 = uzyj(S, 'wal', dd(wal))
cien_rzucony(S, uw2, 1, 3, 2.4, .16)
uw2(fill='bg'); uw2(fill='soft'); uw2(fill='musc', fop=.3)
S.add('<g %s>' % uw2.clip)
cien_swiatlo(S, uw2, 'musc', .42, .55, .7, .16)
S.eg()
uw2(stroke='cc', sw=1.7)
Rz = Zeby(tol=.55, hp=.8)
for strona in (-1, 1):
    for (t_, x, y, tx, ty, s) in ZB:
        px, py, k = R3(strona * x, y, 1)
        a, b = R3(strona * (x - tx), y - ty, 1), R3(strona * (x + tx), y + ty, 1)
        l_ = math.hypot(b[0] - a[0], b[1] - a[1])
        Rz.zab(t_, px, py, (b[0] - a[0]) / l_, (b[1] - a[1]) / l_, k * .955, strona=strona)
S.add('<g transform="translate(0 %s) scale(1 %s)">' % (f(Y0 * (1 - FOR)), f(FOR)))
zeby_rysuj(S, Rz)
S.eg()
if 'goly' not in sys.argv:          # główna część ślinianki podszczękowej: pod mięśniem i żuchwą – obrys kreskowany (poza koronami zębów)
    zeby_p = unary_union([affinity.affine_transform(q[1], [1, 0, 0, FOR, 0, Y0 * (1 - FOR)]) for q in Rz.ob]).buffer(2.4)
    pd_ = Polygon(cr_pts(POD, 8)).exterior.intersection(unary_union([okb.buffer(1), wal])).difference(okb.exterior.buffer(2.6)).difference(zeby_p).difference(WYG.buffer(2)).difference(jez.buffer(1)).difference(Polygon(PPS + Q([(24, 420), (79, 420), (80, 262)])).buffer(4.4))
    pd_ = pd_.difference(unary_union([q[1].buffer(1.4) for q in GRU]))
    for g_ in (linemerge(pd_).geoms if hasattr(linemerge(pd_), 'geoms') else [linemerge(pd_)]):
        if g_.length > 14:
            d_ = polyline(_dec(list(g_.coords), .15))
            S.path(d_, stroke='bg', sw=3.4, sop=.55)
            S.path(d_, stroke='grn', sw=1.9, dash='4.6 3', cap='butt')

if NAP and os.path.exists(os.path.join(TU, '_T14_podj_napisy.py')):
    exec(open(os.path.join(TU, '_T14_podj_napisy.py'), encoding='utf-8').read())
zapisz_t14(S)
