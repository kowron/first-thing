from _K5_wspolne import *
BRYLA = '--bryla' in sys.argv
if BRYLA: sys.argv.remove('--bryla')
K, OX, OY = 2.3, 190, 196
S = Svg('jama-ustna-czolowy', 432, 'Przekrój czołowy jamy ustnej przez zęby trzonowe: przedsionek na zewnątrz od zębów, jama ustna właściwa do wewnątrz')


def wx(x):
    """poszerzenie części środkowej (język, podniebienie) o 3,5 mm na stronę"""
    a = abs(x)
    return math.copysign(a * 1.2333 if a < 15 else a + 3.5, x)


def T(pts, s=1):
    return [(OX + s * wx(x) * K, OY + y * K) for x, y in pts]


def L(pts):
    """polowa -> pełny symetryczny obrys (punkty od linii pośrodkowej do linii pośrodkowej)"""
    q = [(-x, y) for x, y in pts[::-1] if x > .01]
    return pts + q


def LP(pts):
    """polowa (od zewnątrz do linii pośrodkowej) -> pas od lewej do prawej"""
    return [(-x, y) for x, y in pts] + [(x, y) for x, y in pts[::-1] if x > .01]


def P2(pts, n=8):
    """(prawa, lewa) kopia kształtu bocznego"""
    return W(T(pts, -1), n), W(T(pts, 1), n)


STR = (-1, 1)
# ------------------------------------------------------------------ kształty (mm; 0,0 = linia pośrodkowa na płaszczyźnie zwarcia)
SKORA = [(0, 54.5), (9, 54.2), (19, 52), (29, 47.5), (37.5, 40.5), (42.8, 30), (45.4, 17), (46.2, 3), (46, -12), (44.8, -28), (43, -42), (41.6, -54), (41, -66)]
TOP = -46
V = [(33.6, -18.2), (32.9, -14.4), (32.5, -10.4), (31.4, -7), (30.4, -3), (29.4, 0), (28.2, 3.4), (28.6, 7), (30.4, 10.8), (31.5, 15), (32.6, 19), (34.2, 19.9),
     (35.5, 17.4), (35.2, 11.6), (34.6, 5.6), (34.8, 0), (35.4, -6), (36, -12), (36.2, -17), (35.1, -19)]
PODN = [(0, -21.8), (5, -21.6), (9, -20.4), (11.6, -17.6), (13.2, -13.8), (15, -9.8), (18.4, -6.8), (21, -4), (21, 0), (19.5, 3), (18, 6), (16, 8.8), (15, 12.6), (14.9, 16.4), (14.2, 19.3), (13, 19.9)]
JEZ = [(0, -16.7), (1.8, -17.5), (5.6, -17.5), (9.2, -15.6), (11.6, -11.8), (12.9, -6), (13.4, .6), (13.2, 7), (12.6, 13), (12.1, 17.6)]
JEZD = JEZ + [(11.8, 21), (10.6, 26), (8.4, 30.6), (5, 33.4), (0, 34.2)]
ZUCHWA = [(15.6, 9.2), (15.4, 15), (16.8, 19.8), (20.2, 24), (23, 28.6), (25, 33.6), (27.4, 37.8), (30.6, 39.6), (33.8, 38), (35.4, 33.4), (35.6, 27.6), (34.8, 21.6), (33, 15.6), (30.2, 9.2), (23, 10.6)]
MYL = [(20.6, 24.4), (18, 29), (14.2, 34.4), (9, 38.8), (3.6, 41.2), (0, 41.8)]
SZCZ = [(0, -24.2), (6, -24), (10.6, -22.4), (13.4, -19.4), (15.4, -15), (16.6, -9), (24.4, -10.6), (32, -9), (32.6, -14), (33.4, -18.6), (34.4, -22.4), (36.6, -27), (38.6, -34), (39, -44), (39, -60),
        (37, -60), (37, -44), (15.2, -44), (15.2, -60), (13.6, -60), (13.6, -40), (13.2, -32), (11, -28.6), (6, -27.6), (0, -27.4)]
ZG_KOR = [(20.1, -7.6), (19.8, -4.2), (20.4, -.8), (22.1, 1.3), (23.6, .4), (25.3, -1.2), (27, .2), (28.9, 1.7), (30.4, -.6), (30.9, -4), (30.4, -7.6), (25.4, -8.4)]
ZG = [(20.1, -7.4), (19, -11), (17.8, -15.6), (17.5, -19.6), (18.8, -21.2), (20.6, -19), (22.2, -15.4), (24.4, -12.8), (26.2, -14.4), (27.5, -18.4), (28.7, -21), (29.9, -20.2), (30.2, -16), (30.4, -11), (30.4, -7.4), (25.4, -8.4)]
ZG_KOM = [(23, -5.2), (23.6, -4), (25, -5.2), (26.8, -4), (27.8, -5), (27.9, -8.2), (28.6, -13), (29.2, -18.6), (28.7, -18.7), (27.6, -13.6), (25.6, -9.4), (24, -9.4), (21.2, -13.8), (18.6, -19.2), (18.1, -18.9), (20, -13.6), (22.2, -8.8)]
ZD_KOR = [(18.2, 7.4), (17.4, 4.4), (17.6, 1), (19.3, -1.3), (20.8, .4), (22.3, 1.9), (24, .4), (25.6, -.5), (27.4, 1.6), (28.4, 4.4), (28.2, 7.4), (23.2, 8.4)]
ZD = [(18.2, 7.2), (19.3, 12), (21.6, 17.6), (24.2, 22.6), (26, 24.2), (27.8, 23), (28.7, 18), (28.6, 12), (28.2, 7.2), (23.2, 8.2)]
ZD_KOM = [(20.8, 5), (22, 5.6), (24, 4.6), (25.4, 5.6), (25.5, 9), (26.2, 15), (26.4, 21.6), (25.8, 21.6), (24.4, 16.4), (22.2, 11), (20.9, 7.6)]
POL = [(34.2, -24.4), (36.6, -23.2), (38.8, -18.6), (39.6, -11), (39, -3), (38.2, 4), (38.4, 11), (38.8, 18), (38, 24.4), (36, 26.4), (34.6, 24), (35.4, 21.6), (36.8, 18), (36.6, 11.6), (36, 5), (36.2, 0), (36.8, -6), (37.4, -12), (37.4, -17.6), (35.6, -20.6)]
SPJ = [(14.9, 21.4), (13.6, 21.4), (12.9, 23), (11.8, 26.4), (11, 30.2), (12, 32.6), (14.4, 31.4), (16.6, 28.4), (18.4, 25), (17.4, 21.8)]
SPS = [(23, 30.6), (21.4, 30.2), (18.6, 33.6), (15.4, 37.6), (13.6, 41), (16, 44.6), (21, 45.2), (26, 43.4), (28.4, 40.8), (26.4, 38.4), (24.8, 35)]
BRG = [(1, 35.6), (5, 34.8), (8.4, 34), (9.4, 35.8), (6.4, 38.6), (2.8, 40), (.9, 40.2)]
DWB = [(2.2, 45.4), (5.6, 44), (9.6, 42.6), (11.8, 44.2), (11, 47.6), (7, 49.4), (3.4, 48.8)]
NOS = [(1.4, -28.9), (5, -29), (8.8, -29.8), (11.4, -32.4), (12.3, -37), (12.4, -44), (12.4, -60)]
MALZ = [(12.6, -41.4), (9.4, -42.6), (6.4, -41), (5, -37.6), (5.8, -34.4), (8.2, -33.4), (9.6, -35), (8.6, -36.4), (7.6, -37.4), (8.6, -39.2), (12.6, -38.4)]
ZAT = [(17, -60), (17, -44), (17.2, -35), (18.8, -29.4), (22, -26.6), (26, -26), (30, -27), (33.6, -30.6), (35.4, -36.4), (35.8, -44), (35.8, -60)]

skora = Polygon(cr_pts(T(L(SKORA)), 8, True)).buffer(0)
VP = [W(T(V, s)) for s in STR]
cz = [T(PODN + JEZ[::-1], s) for s in STR]
CP = unary_union([Polygon(cr_pts(T(PODN, s), 8) + cr_pts(T(JEZ, s), 8)[::-1]).buffer(.05) for s in STR]).buffer(0)
jez = Polygon(cr_pts(T(L(JEZD)), 8, True)).buffer(0)
zuch = [W(T(ZUCHWA, s)) for s in STR]
szcz = unary_union([Polygon(cr_pts(T(SZCZ, q), 8)).buffer(.3) for q in STR]).buffer(0)
sl0 = unary_union([v.buffer(2.0 * K) for v in VP] + [CP.buffer(2.0 * K)]).buffer(0)
szcz = szcz.difference(sl0).buffer(-1.2).buffer(1.2)
zuch = [z.difference(sl0).buffer(-1.2).buffer(1.2) for z in zuch]
okno = box(0, OY + TOP * K, 380, 420)


def obetnij(g):
    return g.intersection(okno)


# ================================================================== tło: skóra i tkanka podskórna
d_sk = D(obetnij(skora), .1)
u = uzyj(S, 'sk', d_sk)
cien_rzucony(S, u, 1.6, 3.4, 2.4, .16)
u(fill='bg')
u(fill='soft3', fop=.62)
tl = skora.buffer(-6)
S.add('<g %s>' % u.clip)
miekka_linia(S, u.h, 'soft', 10.5, .8, 1)
miekka_linia(S, u.h, 'musc', 9, .9, .3)
miekka_linia(S, u.h, 'cc', 9, 3, .22, '-2 -2.6')
S.eg()
S.path(d_sk, stroke='cc', sw=2)

# przestrzeń pod błoną śluzową dna (luźna tkanka) między żuchwami, nad przeponą
myl_g = [cr_pts(T([(22.4, 21.6)] + MYL, s), 10) for s in STR]
# ------------------------------------------------------------------ błona śluzowa: jasny różowy rąbek wokół obu przestrzeni
sl = unary_union([v.buffer(1.5 * K) for v in VP] + [CP.buffer(1.6 * K)] + [box(OX - 34 * K, OY - 13 * K, OX - 20 * K, OY + 14 * K), box(OX + 20 * K, OY - 13 * K, OX + 34 * K, OY + 14 * K)]).buffer(0)
# tkanka tłuszczowa policzka – płatki
wn = unary_union([sl, jez, *zuch, szcz] + [W(T(POL, s)) for s in STR]).buffer(2.2)
dno_p = Polygon(cr_pts(T(L([(0, 20), (12, 20), (21, 22)] + MYL[1:])), 6)).buffer(0) if False else None
tluszcz(S, obetnij(tl).difference(wn).difference(Polygon(T(L([(0, -60), (23, -60), (23, 20), (20, 30), (10, 41), (0, 43)]))).buffer(0)).buffer(-1), r=3.5, op=.42, seed=4, sw=.8, gest=1.5)

# ------------------------------------------------------------------ pod przeponą: ślinianka podszczękowa, brzusiec przedni m. dwubrzuścowego
for i, s in enumerate(STR):
    gruczol(S, W(T(SPS, s)), 'sps%d' % i, moc=.16, op=.24, seed=5 + i, kontur=1, kop=.45, r=3.6)
    g = W(T(DWB, s))
    S.path(D(g), fill='bg'); S.path(D(g), fill='musc', fop=.34, stroke='cc', sw=.9, sop=.4)
    kropki(S, g.buffer(-1.4), 26, .8, 'musc', .75, 3 + i)
# ------------------------------------------------------------------ nad przeponą
nad = Polygon(cr_pts(T(LP(MYL)), 8) + T([(16.8, 17), (-16.8, 17)])).buffer(0)
S.path(D(nad), fill='bg'); S.path(D(nad), fill='soft3', fop=.5)
# przepona
pas = LineString(cr_pts(T(LP(MYL)), 10)).buffer(1.55 * K, cap_style=2)
for s in STR:
    pass
miesien(S, pas, kat_do_linii(cr_pts(T(LP(MYL)), 6)), 'myl', n=64, L=13, w=1, odst=4.6, seed=3, kontur=1.6)
for i, s in enumerate(STR):
    g = W(T(BRG, s))
    S.path(D(g), fill='bg'); S.path(D(g), fill='musc', fop=.42, stroke='cc', sw=.9, sop=.45)
    kropki(S, g.buffer(-1.4), 30, .8, 'musc', .8, 13 + i)
# ------------------------------------------------------------------ język
uj = uzyj(S, 'jez', D(jez))
uj(fill='bg'); uj(fill='soft'); uj(fill='musc', fop=.36)
S.add('<g %s>' % uj.clip)
miekka_linia(S, uj.h, 'musc', 16, 5, .5, '-3 -4')
miekka_linia(S, uj.h, 'bg', 9, 4, .6, '4 5')
# włókna: wachlarz bródkowo-językowy i pęczki poprzeczne – ciche tło
Dw = []
for s in STR:
    for i in range(9):
        t = i / 8
        a = (s * (1 + t * 5), 33 - t * 2)
        b = (s * (1.4 + t * 11.4), -13.2 + t ** 2 * 17)
        m = (s * (1.2 + t * 6.4), 12 + t * 4)
        Dw.append(smooth(T([a, m, b])))
S.path(''.join(Dw), stroke='musc', sw=2.2, sop=.42)
S.path(''.join(Dw), stroke='cc', sw=.8, sop=.13)
S.path(smooth(T([(0, -11), (.1, 8), (0, 33)])), stroke='bg', sw=2, sop=.8)
# podłużny górny: kropki pod grzbietem
gora = Polygon(cr_pts(T(L(JEZ[:9])), 6)).buffer(0)
band = jez.buffer(-3.4).difference(jez.buffer(-8.6)).intersection(box(0, 0, 380, OY + 9 * K))
kropki(S, band, 120, .9, 'musc', .8, 8)
S.eg()
# ------------------------------------------------------------------ ślinianka podjęzykowa
SPJg = [W(T(SPJ, s)) for s in STR]
for i, g in enumerate(SPJg):
    gruczol(S, g, 'spj%d' % i, moc=.55, op=.5, seed=15 + i, r=2.7)
# ------------------------------------------------------------------ błona śluzowa i mięsień policzkowy
for i, s in enumerate(STR):
    g = W(T(POL, s))
    miesien(S, g, lambda x, y: 0, 'pol%d' % i, n=1, kontur=1.4)
    kropki(S, g.difference(sl).buffer(-1.3), 62, .8, 'cc', .3, 21 + i)
sluz = sl.difference(jez.buffer(-3.2))
S.path(D(sluz), fill='bg'); S.path(D(sluz), fill='musc', fop=.46, stroke='cc', sw=.9, sop=.55)
S.path(D(jez.buffer(-3.2).intersection(sl)), stroke='none')
# ------------------------------------------------------------------ dwie przestrzenie
gv = S.lingrad('gv', 0, 0, 1, 0, [(0, 'hi', 1), (1, 'hi', .82)])
for i, v in enumerate(VP):
    S.path(D(v), fill='bg'); S.path(D(v), fill='hi')
    S.add('<g %s>' % S.clip('v%d' % i, D(v)))
    S.path(D(v), stroke='yel', sw=4, sop=.35, attrs='transform="translate(.8 1.2)"')
    S.eg()
    S.path(D(v), stroke='cc', sw=1.4)
uc = uzyj(S, 'c', D(CP))
uc(fill='bg'); uc(fill='ven', fop=.5)
S.add('<g %s>' % uc.clip)
miekka_linia(S, uc.h, 'ven', 5, 1.8, .5, '1 1.8')
S.eg()
uc(stroke='cc', sw=1.4)
# ------------------------------------------------------------------ jama nosowa i zatoki
nosy = [obetnij(Polygon(cr_pts(T(NOS, s), 8) + T([(1.4, -60)], s)).buffer(0)) for s in STR]
zat = [obetnij(Polygon(cr_pts(T(ZAT, s), 8)).buffer(0)) for s in STR]
u = kosc(S, obetnij(szcz), 'szcz', seed=31, r=1.9, gest=1.1, kora=4.4, kontur=1.5)
for g in zat:
    S.path(D(g), fill='bg'); S.path(D(g), fill='soft4', fop=.55, stroke='musc', sw=2.4, sop=.55); S.path(D(g), stroke='cc', sw=.9, sop=.6)
for i, (g, s) in enumerate(zip(nosy, STR)):
    S.path(D(g), fill='bg'); S.path(D(g), fill='soft4', fop=.75, stroke='musc', sw=3, sop=.6); S.path(D(g), stroke='cc', sw=1, sop=.7)
    m = obetnij(W(T(MALZ, s)))
    S.path(D(m), fill='bg'); S.path(D(m), fill='musc', fop=.42, stroke='cc', sw=1.1, sop=.8)
S.path(D(obetnij(box(OX - 1.6, 0, OX + 1.6, OY - 27.6 * K))), fill='bone', stroke='cc', sw=.9, sop=.8)
# ------------------------------------------------------------------ żuchwa i zęby
for i, s in enumerate(STR):
    kosc(S, zuch[i], 'zuch%d' % i, seed=41 + i, r=2.1, gest=1.15, kora=6.4, kontur=1.7, wyl=W(T(ZD, s)).buffer(3))
    for n, kor, kr, kom in (('g', ZG, ZG_KOR, ZG_KOM), ('d', ZD, ZD_KOR, ZD_KOM)):
        a, b, c = W(T(kor, s)), W(T(kr, s)), W(T(kom, s))
        cal = a.union(b).buffer(.4).buffer(-.4)
        uz = uzyj(S, 'z%s%d' % (n, i), D(cal))
        uz(fill='bg', stroke='musc', sw=3.6, sop=.5)          # ozębna
        uz(fill='soft3')
        S.add('<g %s>' % uz.clip)
        zeb = b.buffer(-4.2)
        S.path(D(b.difference(zeb)), fill='bg')
        S.path(D(b.difference(zeb).buffer(-.1)), fill='soft4', fop=.25)
        S.path(D(zeb), fill='soft3', stroke='cc', sw=.7, sop=.4)
        S.path(D(c), fill='musc', fop=.7, stroke='cc', sw=.6, sop=.5)
        miekka_linia(S, uz.h, 'cc', 4, 1.6, .2, '-1.2 -1.2')
        S.eg()
        uz(stroke='cc', sw=1.6)
        S.path(smooth(T([kr[0], ((kr[0][0] + kr[-2][0]) / 2, kr[-1][1]), kr[-2]], s)), stroke='cc', sw=.9, sop=.6)
u = '#' + S.id('sk')
P3.wygas(S, 'fad', 60, OY + (TOP - 1.5) * K, 260, 40, 0, OY + (TOP - .5) * K, 0, OY + (TOP + 10) * K, 1, 0, .12, 1)
if not BRYLA:
    p = lambda x, y, s=1: T([(x, y)], s)[0]
    S.text(190, 15, 'przekrój czołowy przez zęby trzonowe, widok od przodu', 11.5, 500, 'middle', .85)
    S.text(10, 33, '← prawa', 11.5, 500, op=.8)
    S.text(370, 33, 'lewa →', 11.5, 500, 'end', .8)
    # góra
    S.label(153, 52, ['podniebienie', 'twarde'], anchor='middle')
    S.leader([(173, 70.5), p(2.2, -25.6, -1)])
    S.label(222, 52, ['jama', 'nosowa'], anchor='middle')
    S.leader([(218, 70.5), p(5.2, -31.2)])
    S.label(372, 52, ['wyrostek', 'zębodołowy szczęki'], anchor='end')
    S.leader([(300, 71.5), p(25, -18.6)])
    # lewa kolumna
    def lewy(y, nm, sub, cel, dl=0):
        S.label(8, y, nm, sub)
        n0 = nm if isinstance(nm, str) else nm[dl]
        x0, yy = 8 + szer(n0) + 4, y - 4.3 + dl * 15
        S.leader([(x0, yy), cel])
    lewy(140, ['sklepienie', 'górne'], 'przedsionka', p(34.9, -17, -1))
    lewy(191, 'policzek', None, p(43.4, 1, -1))
    lewy(222, ['mięsień', 'policzkowy'], None, p(38.1, 8.6, -1))
    lewy(262, ['sklepienie', 'dolne'], 'przedsionka', p(33.9, 18.4, -1))
    lewy(326, ['część zębodołowa', 'żuchwy'], None, p(33, 23.6, -1))
    # prawa kolumna
    def prawy(y, nm, sub, cele, dl=0, zal=None):
        S.label(372, y, nm, sub, anchor='end')
        n0 = nm if isinstance(nm, str) else nm[dl]
        x0, yy = 372 - szer(n0) - 4, y - 4.3 + dl * 15
        for c in cele:
            S.leader([(x0, yy)] + ([zal] if zal else []) + [c])
    prawy(180, ['zęby', 'trzonowe'], None, [p(29, -3.6), p(26.6, 4.8)])
    prawy(226, 'dziąsło', None, [p(29.8, 11.2)])
    prawy(262, ['dno jamy', 'ustnej'], None, [p(14.2, 21.1)])
    prawy(306, ['ślinianka', 'podjęzykowa'], None, [p(14.8, 26.6)])
    S.label(372, 350, 'przepona jamy ustnej', 'mm. żuchwowo-gnykowe', anchor='end')
    S.leader([(372 - szer('przepona jamy ustnej') - 4, 345.7), p(6.5, 40.2)])
    S.text(190, p(0, 4)[1], 'język', 14, 700, 'middle')
    # dwie części jamy ustnej
    for x, k, a_, b_ in ((8, 'hi', 'przedsionek jamy ustnej', 'na zewnątrz od zębów'), (194, 'ven', 'jama ustna właściwa', 'do wewnątrz od zębów')):
        S.rect(x, 382, 178, 40, 9, fill=k, fop=.9 if k == 'hi' else .42, stroke='cc', sw=1.3)
        S.text(x + 89, 399, [(a_, 12.5, 650), (b_, 11.5, 500)], 12.5, 650, 'middle', halo=False)
zapisz2(S, sys.argv[1] if len(sys.argv) > 1 else None)
