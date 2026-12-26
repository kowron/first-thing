# Dno jamy ustnej na przekroju czołowym: hamak mięśni żuchwowo-gnykowych, warstwy pośrodku, ślinianki po bokach
from _T14_wspolne import *
NAP = 'bez' not in sys.argv
S = Svg('dno-jamy-ustnej', 440, 'Przekrój czołowy przez trzon żuchwy na wysokości zębów trzonowych, widok od przodu: przepona jamy ustnej z obu mięśni żuchwowo-gnykowych, mięśnie nad nią i pod nią, ślinianka podjęzykowa powyżej, podszczękowa poniżej przepony')
CX, DY = 190, 12
STR = (-1, 1)


def Q(pts, s=1):
    return [(CX + s * a, b) for a, b in pts]


def LP(pts):
    """połowa (od linii pośrodkowej na zewnątrz) -> całość od lewej do prawej"""
    return Q(pts[::-1], -1) + Q([p for p in pts if p[0] > .01])


# ================= KSZTAŁTY (dx, y) =================
SKORA = [(0, 307), (24, 306.6), (50, 304), (76, 298), (100, 287), (118, 272.6), (131, 254), (139, 234), (143, 212), (144, 190), (143, 160)]
ZUCH = [(81.4, 141), (79.8, 150), (79.4, 162), (80.4, 174), (80.6, 183), (77.4, 190), (79.4, 196.4), (85, 202), (90, 211), (94, 223), (98, 236), (103, 247.4), (110, 254.8), (118, 256.4), (125, 251.4), (129.6, 241),
        (131.8, 226), (131.4, 208), (128.8, 190), (125.6, 172), (123, 156), (121, 142.6), (112, 138), (101, 140), (90, 138)]
ZM = lambda pts: [(101 + (x - 23.2) * 3.2, 131 + (y - 7.3) * 3.2) for x, y in pts]
ZD_KOR = ZM([(18.2, 7.4), (17.4, 4.4), (17.6, 1), (19.3, -1.3), (20.8, .4), (22.3, 1.9), (24, .4), (25.6, -.5), (27.4, 1.6), (28.4, 4.4), (28.2, 7.4), (23.2, 8.4)])
ZD = ZM([(18.2, 7.2), (19.3, 12), (21.6, 17.6), (24.2, 22.6), (26, 24.2), (27.8, 23), (28.7, 18), (28.6, 12), (28.2, 7.2), (23.2, 8.2)])
ZD_KOM = ZM([(20.8, 5), (22, 5.6), (24, 4.6), (25.4, 5.6), (25.5, 9), (26.2, 15), (26.4, 21.6), (25.8, 21.6), (24.4, 16.4), (22.2, 11), (20.9, 7.6)])
JEZG = [(0, 93.6), (5, 91.4), (16, 89), (32, 89.4), (48, 93), (60, 100), (67, 111), (69.4, 124), (66.6, 136), (60, 147), (52, 156), (44, 163.6), (37.4, 171), (34.4, 178.4)]
JEZD = [(32, 190), (31, 206), (28.4, 219), (20, 227.4), (9, 229.6), (0, 229)]
DNO = [(84.4, 130), (79, 138.6), (76.2, 148), (75.6, 158), (73.4, 166), (69.4, 169), (65.4, 164.6), (60, 162), (55, 164), (51, 169.4), (47, 176.4), (42, 181.8), (37.4, 183.4), (34.4, 178.4)]
MYL = [(0, 262.6), (8, 261.6), (20, 257), (36, 248), (50, 236), (62, 221.6), (71.4, 207.4), (79.6, 193.4)]
PJ = [(62, 167.6), (69, 173.4), (74.8, 178), (76.2, 186), (73.6, 194.4), (67.6, 203.6), (60, 211.6), (53, 215.4), (48.6, 210), (47.4, 199), (48.8, 187), (53, 175.6)]
PS = [(81, 205), (87.4, 213.4), (92, 226), (96.4, 239), (102, 251.6), (104.8, 261), (100, 271), (87, 279.6), (70, 285.4), (55, 286.6), (46.4, 281), (48.8, 269), (55.6, 253), (62.4, 240), (69.4, 227.4), (76, 215)]
BG = [(1.6, 242), (4, 235), (11, 231.6), (19, 232.4), (25.8, 236.6), (27, 242), (21.6, 247.8), (14, 251.8), (5.6, 253.6), (2, 249)]
DW = [(6.6, 275), (9, 270.4), (20, 266.4), (31, 260.8), (40.6, 254), (46.4, 254.6), (47.6, 261), (43, 270), (33.4, 277.6), (21, 282), (10.6, 281.4)]

S.add('<g transform="translate(0 %d)">' % DY)
# ================= SKÓRA I TKANKA PODSKÓRNA =================
sk = Polygon(cr_pts(LP(SKORA), 8)).buffer(0)
m1 = zanik(S, 'zs', 184, 222, 420, 430)
S.add('<g %s>' % m1)
us = uzyj(S, 'sk', dd(sk))
cien_rzucony(S, us, 1.4, 3.6, 2.6, .16)
us(fill='bg'); us(fill='soft3', fop=.55)
S.add('<g %s>' % us.clip)
sl_ = smooth(LP(SKORA))
miekka_linia(S, sl_, 'soft', 11, .9, 1, '', 3)
miekka_linia(S, sl_, 'musc', 9, 1, .3, '', 3)
miekka_linia(S, sl_, 'cc', 8, 3, .18, '-2 -2.6', 4)
S.eg()
S.path(sl_, stroke='cc', sw=2)
# płatki tłuszczu pod skórą
from _P3_wspolne import tluszcz
zaj = unary_union([Wg(Q(z, s), 8) for s in STR for z in (PS, DW, ZUCH)] + [LineString(cr_pts(LP(MYL), 8)).buffer(9), Polygon(cr_pts(LP(MYL), 8))])
tluszcz(S, sk.buffer(-8).intersection(box(0, 214, 380, 330)).difference(zaj.buffer(2)).buffer(-.5), r=4.6, op=.36, seed=4, sw=.8, gest=1.5)
S.eg()

# ================= POD PRZEPONĄ =================
for i, s in enumerate(STR):
    gruczol(S, 'ps%d' % i, Wg(Q(PS, s)), 'soft2', 'oth', (4.4, 6.6), (12, 19), 23 + i, 1.5, (.9, 8), .55, rzut=(1.2, 2.2, 2, .2))
def brzusiec(name, P0, ton, seed, n=26):
    u = uzyj(S, name, gl(P0, 4))
    cien_rzucony(S, u, 1, 1.8, 1.6, .22, 3)
    u(fill='bg'); u(fill='musc', fop=ton)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'art', 7, 2.4, .32, '-2 -2.4', 4)
    miekka_linia(S, u.h, 'bg', 4.6, 1.8, .6, '1.8 2.2', 3)
    rnd = random.Random(seed)
    q = P0.buffer(-2.6)
    L_, t = [], 0
    od = math.sqrt(P0.area / n) * .8
    while len(L_) < n and t < 3000:
        t += 1
        x, y = rnd.uniform(*P0.bounds[::2]), rnd.uniform(*P0.bounds[1::2])
        if q.contains(Point(x, y)) and all(math.hypot(x - a, y - b) > od for a, b in L_):
            L_.append((x, y))
    for k, (w, kol, op) in enumerate(((2.3, 'art', .42), (1.6, 'cc', .24))):
        S.path(''.join('M%.1f %.1fh0' % p for p in L_[k::2]), stroke=kol, sw=w, sop=op)
    S.eg()
    u(stroke='cc', sw=1.4)
    return u
for i, s in enumerate(STR):
    brzusiec('dw%d' % i, Wg(Q(DW, s)), .55, 5 + i, 30)

# ================= NAD PRZEPONĄ: luźna tkanka =================
nad = Polygon(cr_pts(LP(MYL), 8) + Q([(84, 196), (84, 140), (78, 142), (74, 166), (60, 163), (36, 182)]) + Q([(36, 182), (60, 163), (74, 166), (78, 142), (84, 140), (84, 196)], -1)).buffer(0)
S.path(dd(nad), fill='bg'); S.path(dd(nad), fill='soft3', fop=.5)
S.path(dd(nad), fill='musc', fop=.08)
# ================= PRZEPONA: oba mięśnie żuchwowo-gnykowe =================
os_m = cr_pts(LP(MYL), 10)
dl = arclen(os_m)[-1]
def pol_w(s_):                      # grubość: nieco cieńsza przy przyczepie
    t = min(s_, dl - s_)
    return 6.8 * (.6 + .4 * min(1, t / 34)) + .3
sr = resample(os_m, 6)
A_, N_ = arclen(sr), normals(sr)
gora_, dol_ = [], []
for p, n, a in zip(sr, N_, A_):
    sg = -1 if n[1] > 0 else 1     # normalna ku górze
    gora_.append((p[0] + sg * n[0] * pol_w(a), p[1] + sg * n[1] * pol_w(a)))
    dol_.append((p[0] - sg * n[0] * pol_w(a), p[1] - sg * n[1] * pol_w(a)))
miesien(S, 'myl', [gora_, sr, dol_], ton=1, ton2=.6, n=46, seed=5, kontur=2.1, sk=.5, moc=.45, rzut=(1, 2.6, 2.2, .3), m=33, skala=.9, swiatlo=.26, ciemno=.3)
S.path(smooth([(CX, 255.6), (CX + .5, 262), (CX, 269.4)]), stroke='bg', sw=2.6, sop=.9)
S.path(smooth([(CX, 255.8), (CX + .5, 262), (CX, 269)]), stroke='cc', sw=1, sop=.6)
for i, s in enumerate(STR):
    brzusiec('bg%d' % i, Wg(Q(BG, s)), .5, 15 + i, 24)

# ================= JAMA USTNA: szczelina między językiem a zębami =================
for i, s in enumerate(STR):
    jm = Polygon(cr_pts(Q(DNO, s), 6) + cr_pts(Q(JEZG[4:], s), 6)[::-1] + Q([(60, 90), (86, 96)], s)).buffer(0)
    S.path(dd(jm), fill=S.lingrad('jm%d' % i, 0, 104, 0, 184, [(0, 'musc', 0), (.4, 'musc', .55), (1, 'musc', .9)], 'userSpaceOnUse'))
    S.path(dd(jm), fill=S.lingrad('jn%d' % i, 0, 104, 0, 184, [(0, 'cc', 0), (.4, 'cc', .3), (1, 'cc', .62)], 'userSpaceOnUse'))

# ================= JĘZYK =================
jez = Polygon(cr_pts(Q(JEZG) , 8) + cr_pts(Q(JEZD), 8) + cr_pts(Q(JEZD, -1), 8)[::-1] + cr_pts(Q(JEZG, -1), 8)[::-1]).buffer(0)
uj = uzyj(S, 'jez', dd(jez))
S.add('<g transform="translate(0 0)">')
cien_rzucony(S, uj, .6, 2, 2, .2)
uj(fill='bg'); uj(fill='soft'); uj(fill='musc', fop=.24)
S.add('<g %s>' % uj.clip)
miekka_linia(S, uj.h, 'musc', 26, 7, .42, '-4 -6', 6)
miekka_linia(S, uj.h, 'bg', 16, 6, .5, '6 8', 5)
# włókna wewnętrzne: ciche
rnd = random.Random(9)
Dp = ''
for k in range(8):
    y = 112 + k * 6.4
    w = 58 - max(0, k - 3) * 5
    for s in STR:
        x0, x1 = CX + s * (6 + rnd.uniform(0, 8)), CX + s * (w - rnd.uniform(0, 10))
        Dp += 'M%.1f %.1fQ%.1f %.1f %.1f %.1f' % (x0, y + 1.5, (x0 + x1) / 2, y - 2.6 - k * .2, x1, y + 2)
S.path(Dp, stroke='bg', sw=1.6, sop=.4)
# mięśnie bródkowo-językowe: dwa wachlarze po obu stronach przegrody
for i, s in enumerate(STR):
    G_ = [Q([(2.6, 228), (3, 185), (3.6, 140), (4.4, 104)], s), Q([(8, 228), (9.6, 186), (13.6, 143), (20, 106)], s), Q([(15, 226), (18.6, 188), (27, 148), (39, 114)], s), Q([(24, 219), (28, 192), (39, 160), (55, 132)], s)]
    pw = Polygon(cr_pts(G_[0], 6) + cr_pts(G_[-1], 6)[::-1]).buffer(0)
    miekki(S, pw.intersection(box(0, 150, 380, 240)), 'musc', .5, 5, 5)
    miekki(S, pw.intersection(box(0, 118, 380, 240)), 'musc', .22, 7, 5)
    wlokna(S, G_, 34, 21 + i, m=11, skala=1.0, moc=1.0, t0=(0, .06), t1=(.62, 1), dziel=.2)
S.path(smooth([(CX, 104), (CX + .6, 140), (CX - .3, 185), (CX, 229)]), stroke='bg', sw=2.4, sop=.95)
S.path(smooth([(CX, 104), (CX + .6, 140), (CX - .3, 185), (CX, 229)]), stroke='cc', sw=.8, sop=.45)
# błona śluzowa grzbietu i boków
S.path(smooth(LP(JEZG)), stroke='bg', sw=9, sop=.55)
S.path(smooth(LP(JEZG)), stroke='musc', sw=7, sop=.62)
bz = cr_pts(LP(JEZG[:7]), 6)
Dk = ''.join('M%.1f %.1fl%.1f %.1f' % (p[0] + n[0] * a, p[1] + n[1] * a, n[0] * 2.2 * z, n[1] * 2.2 * z) for p, n, a, z in ((p, n, (2 if n[1] > 0 else -2), (1 if n[1] > 0 else -1)) for p, n in list(zip(resample(bz, 4.4), normals(resample(bz, 4.4))))[1:-1]))
S.path(Dk, stroke='bg', sw=1.3, sop=.75)
S.eg()
S.eg()
S.path(smooth(LP(JEZG)), stroke='cc', sw=1.9)

# ================= ŚLINIANKA PODJĘZYKOWA, PRZEWÓD, BŁONA ŚLUZOWA DNA =================
for i, s in enumerate(STR):
    gruczol(S, 'pj%d' % i, Wg(Q(PJ, s)), 'soft4', 'mix', (4.0, 5.8), (10, 16), 12 + i, 1.5, (.8, 7), .42, rzut=(1, 1.8, 1.6, .25))
    x, y = CX + s * 44, 194               # przewód ślinianki podszczękowej: przylega do przyśrodkowej strony gruczołu
    S.ellipse(x + .7, y + 1.3, 3.9, 5, fill='cc', op=.2, rot=s * 12)
    S.ellipse(x, y, 3.5, 4.6, fill='grn', stroke='cc', sw=1.2, rot=s * 12)
    S.ellipse(x + s * .3, y + .4, 1.3, 2.2, fill='cc', op=.38, rot=s * 12)
    d = smooth(Q(DNO, s))
    S.path(d, stroke='cc', sw=6.6)
    S.path(d, stroke='bg', sw=4.4)
    S.path(d, stroke='musc', sw=4.4, sop=.62)
    S.path(d, stroke='bg', sw=1, sop=.55, attrs='transform="translate(%s -.8)"' % (-.6 if s > 0 else .6))

# ================= ŻUCHWA, ZĄB, DZIĄSŁO =================
for i, s in enumerate(STR):
    g = Wg(Q(ZUCH, s))
    uz = uzyj(S, 'zu%d' % i, dd(g))
    cien_rzucony(S, uz, 1.2, 2.4, 2, .2)
    uz(fill='bg'); uz(fill='bone')
    zb = Wg(Q(ZD, s)).union(Wg(Q(ZD_KOR, s))).buffer(.5).buffer(-.5)
    we = g.buffer(-7)
    S.path(gl(we, 5), fill='yel', fop=.13)
    gabka_l(S, we.difference(zb.buffer(4)), 2.3, 6.4, 7 + i, op=.42)
    S.add('<g %s>' % uz.clip)
    miekka_linia(S, uz.h, 'yel', 10, 3, .3, '-2.6 -3', 4)
    miekka_linia(S, uz.h, 'cc', 5, 2, .2, '-1.4 -1.8', 3)
    S.eg()
    uz(stroke='cc', sw=1.8)
    # dziąsło od strony policzka (gaśnie)
    dz = smooth(Q([(117.4, 130), (123, 137), (126, 148), (128.6, 164), (131, 178)], s))
    for k_, w_, o_ in (('cc', 6.4, 1), ('bg', 4.2, 1), ('musc', 4.2, .62)):
        S.path(dz, stroke=S.lingrad('dz%s' % k_, 0, 140, 0, 178, [(0, k_, o_), (.4, k_, o_), (1, k_, 0)], 'userSpaceOnUse') if i == 0 else S.ref('dz%s' % k_), sw=w_)
    # ząb trzonowy
    ut = uzyj(S, 'zb%d' % i, gl(zb, 3.6))
    ut(fill='bg', stroke='musc', sw=4.4, sop=.55)
    ut(fill='soft3')
    S.add('<g %s>' % ut.clip)
    kor = Wg(Q(ZD_KOR, s))
    zeb = kor.buffer(-5.4).union(box(0, kor.bounds[3] - 7, 380, kor.bounds[3] + 10)).intersection(kor)
    S.path(dd(kor), fill='bg'); S.path(dd(kor), fill='soft4', fop=.35)
    S.path(gl(zeb, 4), fill='soft3', stroke='cc', sw=.8, sop=.45)
    kom = Wg(Q(ZD_KOM, s))
    S.path(gl(kom, 3.6), fill='musc', fop=.75, stroke='cc', sw=.8, sop=.55)
    miekka_linia(S, ut.h, 'cc', 5, 2, .22, '-1.4 -1.4', 3)
    S.eg()
    ut(stroke='cc', sw=1.7)
S.eg()

if NAP and os.path.exists(os.path.join(TU, '_T14_dno_napisy.py')):
    exec(open(os.path.join(TU, '_T14_dno_napisy.py'), encoding='utf-8').read())
zapisz_t14(S)
