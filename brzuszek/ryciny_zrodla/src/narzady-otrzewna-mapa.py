import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T08_wspolne import *

H = 676
S = R8('narzady-otrzewna-mapa', H, 'Mapa brzucha w dwóch warstwach, widok od przodu: z przodu narządy wewnątrzotrzewnowe, z tyłu pierwotnie i wtórnie zewnątrzotrzewnowe')
UA, UB = Uk(190, 41), Uk(190, 398)
TON_A, TON_P, TON_W = 'teal', 'mix', 'yel'


# ================================================================ tułów
def tulow(u, nm):
    """delikatny zarys tułowia od łuku żebrowego do spojenia"""
    P_ = [(-93, -16), (-97, 20), (-97, 60), (-93, 96), (-90, 124), (-92, 150), (-99, 180), (-105, 212), (-107, 246), (-106, 276)]
    L = cr_pts(u(P_), 8)
    R_ = cr_pts(u(P_, -1), 8)
    d = gd(Polygon(L + R_[::-1]), .2)
    S.path(d, fill='soft', fop=.42)
    for q in (L, R_):
        S.path(gd(LineString(q), .15), stroke='cc', sw=1.5, sop=.42)


def zebra(u, op=.55):
    """łuk żebrowy i brzeg przepony"""
    S.path(otw(u(PRZEP)), stroke='musc', sw=3.4, sop=.32)
    S.path(otw(u(PRZEP)), stroke='cc', sw=.8, sop=.35)


# ================================================================ PANEL A – z przodu
u = UA
m0 = len(S.body)
tulow(u, 'ta')
kosci(S, u, op=.55, od=0, kon=.42)
zebra(u)
wyg(S, 'wd', 0, u.y0 + 277, 0, u.y0 + 254, 60, u.y0 + 250, 260, 50, .15)
wyg(S, 'wg', 0, u.y0 - 8, 0, u.y0 + 12, 60, u.y0 - 18, 260, 31, .1)
S.defs.append('<g id="%s">' % S.id('tl') + ''.join(S.body[m0:]) + '</g>')      # wspólne tło obu paneli
del S.body[m0:]
S.add('<use href="#%s"/>' % S.id('tl'))
S.pref = 'a'


def brakuje(pts, w):
    """miejsce po okrężnicy wstępującej / zstępującej: cieniutki przerywany zarys"""
    c = cr_pts(u(pts), 12)
    for o in (-w / 2, w / 2):
        S.path(gd(LineString(offset_poly(c, o)), .15), stroke='cc', sw=1, sop=.6, dash='3 2.8')


OK_W = [(-74, 116), (-76, 130), (-76, 146), (-73, 166)]
OK_Z = [(75, 84), (78, 104), (78, 126), (76, 148)]
brakuje(OK_W, 21)
brakuje(OK_Z, 15)


def narzad_a(name, d, gl=9, baza='soft2', t0=.1, t1=.42, sw=1.9, zostaw=False, **k):
    """narząd wewnątrzotrzewnowy: zieleń, turkusowa obwódka"""
    bryla4(S, name, d, baza=baza, ton='teal', t0=t0, t1=t1, glebia=gl, kontur=0, rzut=k.pop('rzut', (1.4, 2.4)), rzut_op=.16, blask=k.pop('blask', .5), cien=k.pop('cien', .26), n=9 if gl > 12 else 5, zostaw=True)
    if not zostaw:
        S.eg()
        obw(name, sw)


def obw(name, sw=1.9):
    S.uz(name, stroke='cc', sw=sw + .5, sop=.55)
    S.uz(name, stroke='teal', sw=sw)


# śledziona (za żołądkiem)
SL = W(u([(60, 26), (71, 28), (80, 41), (84, 57), (82, 71), (73, 79), (66, 72), (62, 60), (58, 46), (56, 33)]))
narzad_a('sl', SL, 9, t0=.2, t1=.52)

# pętle jelita cienkiego
# każda pętla rysowana w całości; rzędy stykają się, a tury (I2, I3, IK, J) leżą jedna na drugiej
JJ = [(4, 132), (15, 144), (32, 143.5), (48, 136), (60, 134), (66, 141), (59, 149), (43, 153.5), (27, 157), (12, 157), (4, 163), (9, 170), (25, 170), (41, 167), (54, 163), (63, 162), (66, 170), (58, 180)]
JI = [(8, 151), (-3, 147), (-10, 153), (-10.5, 165), (-16.5, 171.5), (-23, 165), (-23, 152), (-29, 144.5), (-35.5, 151), (-35.5, 162), (-41.5, 169), (-48, 162), (-47.5, 148), (-54, 139.5), (-60.5, 146), (-60, 159), (-53, 171),
      (-41, 180.5), (-26, 184), (-10, 181), (2, 186), (0, 195), (-12, 197), (-26, 195.5), (-34.5, 201), (-31, 209), (-18, 210), (-4, 209), (8, 211), (9, 220), (0, 223), (-14, 223), (-30, 222), (-41, 214), (-46, 202), (-51, 191), (-58, 181)]


def petla(pts, w0, w1=None):
    """pętla jelita cienkiego: jedna rurka z obwódką, cieniem i światłem"""
    c = resample(cr_pts(u(pts), 12), 1.2)
    w = w0
    d = K.gladka(c, 7, False)
    tr = lambda q: 'transform="translate(%s %s)"' % (f(-w * q), f(-w * q * 1.25))
    S.path(d, stroke='cc', sw=w + 2.6, sop=.13, cap='butt', attrs='transform="translate(1.4 2.2)"')
    S.path(d, stroke='teal', sw=w + 2.8)
    S.path(d, stroke='soft2', sw=w)
    S.path(d, stroke='teal', sw=w, sop=.34)
    for k, o in ((.8, .5), (.62, .6), (.44, .6)):
        S.path(d, stroke='soft2', sw=w * k, sop=o, attrs=tr((1 - k) * .24))
    S.path(d, stroke='bg', sw=w * .2, sop=.8, attrs=tr(.16))


TL = unary_union([LineString(cr_pts(u(q), 6)).buffer(5) for q in (JI, JJ)]).buffer(5).buffer(-6)
S.path(gd(TL, .4), fill='bg')
S.path(gd(TL, .4), fill='teal', fop=.42)
petla(JI, 9.8)
petla(JJ, 10.8)


def przekroj(S, a, b, kol, sp=.3, sw=1.5, obr='cc'):
    """przecięty koniec jelita: ściana i światło"""
    x, y = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
    r = math.dist(a, b) / 2
    rot = math.degrees(math.atan2(b[1] - a[1], b[0] - a[0]))
    S.ellipse(x, y, r, r * sp, fill='bg', rot=rot)
    S.ellipse(x, y, r, r * sp, fill=kol, fop=.5, stroke=obr, sw=sw, rot=rot)
    S.ellipse(x, y, r * .66, r * sp * .58, fill='cc', fop=.42, rot=rot)


# okrężnica esowata
def okr(name, os_, w, h, seed, t0=.12, t1=.4, tas=-.06, s0=6, s1=None, fakt=True, ton='teal', baza='soft2'):
    O = Okreznica(u(os_), w, h, seed=seed, tas=tas)
    g = O.g.buffer(1).buffer(-1)
    bryla4(S, name, g, baza=baza, ton=ton, t0=t0, t1=t1, glebia=6, kontur=0, rzut=(1.4, 2.4), rzut_op=.16, blask=.5, cien=.24, n=5, zostaw=True)
    if fakt:
        O.faktura(S, s0, s1 or O.L - 6, tasma=False)
    O.tasma(S, s0, s1 or O.L - 6)
    S.eg()
    return O


ES = okr('es', [(75, 153), (73, 167), (63, 181), (47, 186), (31, 180), (15, 177), (1, 184), (-5, 197), (-2, 211)], lambda t: 14.5 + 1.5 * t, lambda t: .35, 4)
obw('es')
for i in (0, -1):
    przekroj(S, ES.E[0][i], ES.E[1][i], 'teal', obr='teal', sw=1.8)
# jelito ślepe z wyrostkiem
WY = P2.pas(u([(-60, 194), (-53, 203), (-49, 213), (-53, 222), (-61, 225)]), 5.6, 4.8, cap=True)
narzad_a('wy', WY, 3, t0=.1, t1=.35, sw=1.5, rzut=(1, 1.6))
KA = P2.pas(u([(-71, 173), (-70, 183)]), 25, 25).union(Point(*u.p(-69, 184)).buffer(13.4)).buffer(2).buffer(-2)
narzad_a('ka', KA, 7, zostaw=True)
S.path(otw(u([(-84, 187), (-79, 188.5), (-74, 186)])) + otw(u([(-57, 180), (-61, 183), (-66, 182.5)])), stroke='cc', sw=1, sop=.4)
for q, o, k in ((3.2, .5, 'cc'), (2.3, 1, 'bone')):
    S.path(otw(u([(-69.5, 174), (-69, 184), (-64, 193)])), stroke=k, sw=q, sop=o)
S.eg()
obw('ka')
przekroj(S, u.p(-83.4, 173), u.p(-58.6, 173), 'teal', obr='teal', sw=1.8)

# dwunastnica – część górna, dalej miękko urwana
S.g(maska(S, 'dgx', u.p(-47, 0)[0], 0, u.p(-36, 0)[0], 0, (100, 60, 120, 120)))
DG = K.jelito(S, 'dg', u([(-12, 89), (-20, 86.5), (-29, 84), (-38, 85), (-45, 91), (-49, 100)]), lambda s, t: [13, 19, 18, 17, 16, 15][min(5, int(t * 5.99))] if False else 12 + 7 * math.sin(min(1, t * 2.4) * math.pi / 2), 17, fill='soft2', ton='teal', ton_op=.3, kontur=0, k=.6)
S.ks('dgk', DG['d'])
obw('dgk', 1.8)
S.eg()

# żołądek
MNI = [(9, 38), (11, 50), (14, 62), (14.5, 74), (9, 83), (0, 85.5), (-8, 83.5), (-14, 82)]
WIE = [(-14, 95.5), (-6, 99), (4, 106), (17, 110), (32, 107), (45, 97), (55, 82), (61, 64), (62.5, 44), (58, 26), (47, 15), (33, 12), (22, 20), (17, 34)]
ZO = Polygon(cr_pts(u(MNI), 10) + cr_pts(u(WIE), 10)).buffer(.01)
narzad_a('zo', ZO, 15, t0=.04, t1=.4, zostaw=True)
for q, o in (([(24, 34), (30, 60), (28, 82), (12, 95), (-4, 92)], .2), ([(38, 28), (46, 54), (40, 84), (20, 101), (2, 97)], .2), ([(30, 30), (38, 56), (34, 82), (16, 98), (-2, 95)], .12)):
    S.path(otw(u(q)), stroke='teal', sw=.9, sop=o * 2)
S.path(otw(u([(28, 27), (24, 36), (25, 50)])), stroke='bg', sw=5, sop=.55)
S.eg()
obw('zo')
S.path(otw(u([(-13.5, 82.5), (-11.6, 89), (-13.5, 95)])), stroke='cc', sw=1, sop=.6)

# okrężnica poprzeczna
OP = okr('op', [(-75, 120), (-75.5, 111), (-68, 108), (-55, 113.5), (-38, 121), (-18, 127.5), (4, 131), (26, 128), (44, 118), (57, 102), (65, 87), (72, 77.5), (78.5, 80), (79, 89)], lambda t: 21 - 5 * t, lambda t: 1, 7)
obw('op')
for i in (0, -1):
    przekroj(S, OP.E[0][i], OP.E[1][i], 'teal', obr='teal', sw=1.8)

# wątroba
WG = [(-83, 92), (-82.5, 60), (-75, 29), (-59, 9), (-38, 3.5), (-17, 10), (0, 14.5), (18, 12), (34, 10), (45, 16)]
WD = [(47, 23), (42, 35), (30, 47), (14, 56), (0, 62), (-7, 61), (-12, 66), (-22, 71), (-34, 77), (-46, 87), (-58, 98), (-70, 106), (-79, 104)]
WA = Polygon(cr_pts(u(WG + WD), 10, True)).buffer(0)
narzad_a('wa', WA, 17, t0=.26, t1=.6, zostaw=True, blask=.42, cien=.3)
plama(S, 'w1', *u.p(-50, 42), 34, 28, op=.5, rot=-20)
plama(S, 'w2', *u.p(16, 28), 22, 11, op=.4, rot=-6)
kropki(S, WA.buffer(-5), 60, .5, 'cc', .14, seed=12)
S.path(otw(u([(-3, 15), (-4, 34), (-7, 60)])), stroke='bg', sw=2.6, sop=.5)
S.path(otw(u([(-2.6, 15), (-3.6, 34), (-6.4, 60)])), stroke='cc', sw=.8, sop=.4)
S.eg()
obw('wa')

# ================================================================ PANEL B – z tyłu
u = UB
S.pref = ''
S.add('<use href="#%s" transform="translate(0 %s)"/>' % (S.id('tl'), f(UB.y0 - UA.y0)))
S.pref = 'b'
ledzwiowe(S, u, op=.62)
wielkie_naczynia(S, u, op=.3)
wyg(S, 'wd', 0, u.y0 + 276, 0, u.y0 + 244, 60, u.y0 + 240, 260, 40, .15)


def narzad_b(name, d, gl=9, t0=.16, t1=.6, sw=1.7, zostaw=False, **k):
    bryla4(S, name, d, baza='soft4', ton='mix', t0=t0, t1=t1, glebia=gl, kontur=0, rzut=(1.4, 2.4), rzut_op=.16, blask=k.pop('blask', .5), cien=k.pop('cien', .3), n=5, zostaw=True)
    if not zostaw:
        S.eg()
        S.uz(name, stroke='cc', sw=sw)


for z, nm in ((-1, 'mp'), (1, 'ml')):
    c = cr_pts(u(MOCZ[z], z), 10)
    g = vtube(c, lambda s, t: 3.5)[0].union(Point(c[-1]).buffer(1.75))
    S.path(gd(g, .1), fill='soft4', stroke='cc', sw=2.2, extra='paint-order:stroke')
    S.path(gd(g, .1), fill='mix', fop=.62)
    S.path(gd(LineString(offset_poly(c, .6)), .1), stroke='bg', sw=.8, sop=.6)
for z, nm in ((-1, 'np'), (1, 'nl')):
    narzad_b('na' + nm, zam(u(NADN[z], z), .1), 4, t0=.3, t1=.75, sw=1.4)
    narzad_b(nm, zam(nerka_pg(u, z), .12), 10)
    if z < 0:
        plama(S, nm + 'b', *u.p(-54, 72), 9, 14, op=.4, rot=8)

# dwunastnica bez części górnej + trzustka
v = DW(u)
wd = K.szer_dw2(v.k)
OSD = v.L([(97, 101), (93.5, 115), (93, 130), (93.5, 152), (95, 176), (99, 196), (109, 210), (125, 217), (148, 219), (172, 218.5), (195, 214.5), (214, 205), (227, 190), (235, 174), (243, 159.5)])
G = K.jelito(S, 'dw', OSD, lambda s, t: v.k * (41 - 5 * t), 40 * v.k, fill='soft3', ton='yel', ton_op=.42, kontur=0, k=v.k * 1.2, cc=.12)


S.use('dw', stroke='cc', sw=1.8)
for i in (0, -1):
    przekroj(S, G['L'][i], G['R'][i], 'yel', .32)
TR = v.pg(Polygon(cr_pts(K.TRZ_P, 8, True)).buffer(0))
K.gruczol(S, 'tr', TR, seed=5, k=.62, kontur=1.8, r=(7.5, 11), platy=(17, 26), cichy=.9, co=1.35)


# okrężnice
def okr_b(name, os_, w, seed, h=1):
    O = Okreznica(u(os_), w, lambda t: h, seed=seed, tas=-.04)
    g = O.g.buffer(1).buffer(-1)
    bryla4(S, name, g, baza='soft3', ton='yel', t0=.2, t1=.55, glebia=6, kontur=0, rzut=(1.4, 2.4), rzut_op=.16, blask=.5, cien=.22, n=5, zostaw=True)
    O.faktura(S, 3, O.L - 3, tasma=False)
    O.tasma(S, 2, O.L - 2)
    S.eg()
    S.uz(name, stroke='cc', sw=1.8)
    for i in (0, -1):
        przekroj(S, O.E[0][i], O.E[1][i], 'yel')
    return O


okr_b('ow', [(-72, 110), (-75, 122), (-76, 138), (-74, 154), (-71, 169)], lambda t: 20 + 3 * t, 5)
okr_b('oz', [(75, 80), (78, 98), (79, 116), (78, 132), (75, 150)], lambda t: 14.5, 9, .85)
S.pref = ''
if not BEZ:
    exec(open(os.path.join(TU, '_T08_mapa_napisy.py'), encoding='utf-8').read())
S.zap()
