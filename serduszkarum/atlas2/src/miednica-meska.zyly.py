#!/usr/bin/env python3
"""Żyły tablicy „miednica-meska” (Bochenek t. V, s. 530–536; pośladkowe s. 517–519). Punkty od obwodu do ujścia, w cm układu U (bok) i G (pośladek)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z5_wspolne import *
Z, K = warstwa('miednica-meska', 'Żyły miednicy męskiej'); m = Z.m; U, G = m.U, m.G
W = 'przysrodkowo'; N = lambda i, q, r, **kw: Z.zyla(i, U(list(q)), r, **{**dict(z=5, w=W), **kw})
MOCZ, NAS = K['moczowod'], K['nasieniowod']; ORG = [K['pecherz'], K['krokowy'], K['pechnas']]; T = lambda i, n=0, w=W: Z.tet.os(i, w)[n]
S_ = lambda *p: ksztalt(U(list(p)))
# ================= pnie: ku tyłowi i przyśrodkowo od tętnic; spływ nieco poniżej rozdwojenia tętnicy, przed stawem krzyżowo-biodrowym
wsp = N('z-biodrowa-wspolna', ((5.28, -9.62), (5.0, -10.55), (4.72, -11.6), (4.36, -12.8), (4.0, -13.95)), (17, 18.5), z=7.5, koniec='przeciety')
wew = N('z-biodrowa-wewnetrzna', ((6.98, -4.55), (6.86, -5.4), (6.68, -6.35), (6.4, -7.35), (6.02, -8.3), (5.6, -9.05), (5.24, -9.75)), [9.5, 11, 13, 14, 14.5, 15, 15.5], do=wsp, z=7.5, pod=[MOCZ])
zew = N('z-biodrowa-zewnetrzna', ((-1.02, -4.05), (.25, -4.72), (1.65, -5.6), (3.05, -6.8), (4.2, -8.1), (4.9, -9.15), (5.22, -9.85)), (13.5, 15), do=wsp, z=7.5, pod=[MOCZ, NAS], poczatek='przeciety')
# ================= gałęzie ścienne
kp = N('z-krzyzowa-posrodkowa', ((9.36, -.7), (9.42, -1.9), (9.25, -3.2), (8.72, -4.7), (7.78, -6.3), (6.5, -8.0), (5.75, -9.1), (5.35, -10.1), (4.95, -10.75)), (2.6, 4.6), do=wsp, z=5)
N('z-krzyzowa-posrodkowa', ((9.7, -.75), (9.76, -1.9), (9.58, -3.25), (9.02, -4.85), (8.4, -5.65)), (2, 2.8), do=kp, z=5)
k1 = N('z-krzyzowe-boczne', ((7.0, -7.55), (6.98, -7.2), (6.62, -7.0)), (3.6, 4.4), do=wew, z=5)
k2 = N('z-krzyzowe-boczne', ((9.12, -.9), (9.0, -2.0), (8.72, -3.1), (8.3, -4.35), (7.85, -5.4), (7.3, -6.05), (6.72, -6.5)), (3, 5.6), do=wew, z=5)
for a, b in (((8.78, -3.95), (8.4, -4.2)), ((9.1, -2.75), (8.82, -2.75)), ((8.12, -5.6), (7.9, -5.45))): N('z-krzyzowe-boczne', (a, ((a[0]+b[0])/2, (a[1]+b[1])/2-.05), b), (2.6, 2.8), do=k2, z=5, p=2)
sp = [([*U([(8.95, -2.25), (9.15, -2.05), (9.4, -2.1)])], 2.2), ([*U([(8.86, -2.6), (9.1, -2.42), (9.36, -2.55)])], 1.8), ([*U([(8.6, -3.5), (8.9, -3.3), (9.18, -3.42)])], 2.4), ([*U([(8.42, -4.05), (8.7, -3.92), (8.98, -4.08)])], 2), ([*U([(8.16, -4.72), (8.5, -4.62), (8.66, -4.85)])], 2.4),
      ([*U([(7.72, -5.6), (8.0, -5.75), (8.1, -5.85)])], 2.2), ([*U([(7.4, -5.98), (7.6, -6.25), (7.72, -6.4)])], 2.2), ([*U([(9.05, -1.35), (9.2, -1.2), (9.42, -1.35)])], 1.8), ([*U([(8.9, -3.3), (8.7, -3.92)])], 1.6), ([*U([(8.5, -4.62), (8.2, -5.2), (8.0, -5.75)])], 1.7), ([*U([(9.15, -2.05), (9.2, -1.2)])], 1.5), ([*U([(7.6, -6.25), (7.35, -6.75), (7.02, -7.15)])], 2)]
siec(Z, 'z-splot-krzyzowy', sp, 2.1, do=kp, pole=LineString(U([(9.25, -1.0), (9.15, -2.2), (8.8, -3.6), (8.3, -5.0), (7.55, -6.3)])).buffer(11), w=W, z=4, luz=.6)
gg = N('z-posladkowe-gorne', ((5.62, -4.9), (6.3, -4.66), (7.0, -4.68), (7.5, -5.1), (7.45, -5.75), (7.1, -6.1), (6.72, -6.2)), (6.4, 8), do=wew, z=5, pod=[K['kosc'], K['pien_lk']])
N('z-posladkowe-gorne', ((5.9, -5.45), (6.45, -5.36), (6.85, -5.52), (6.95, -5.9), (6.75, -6.25)), (3.6, 5), do=wew, z=4.5, pod=[K['kosc'], K['pien_lk']])
gd = N('z-posladkowe-dolne', ((7.95, -.55), (8.28, -1.35), (8.36, -2.15), (8.1, -2.95), (7.6, -3.7), (7.15, -4.3), (6.96, -4.75)), (6, 8), do=wew, z=7.5, pod=[K['guziczny']])
N('z-posladkowe-dolne', ((7.45, -.7), (7.68, -1.35), (7.7, -2.1), (7.55, -2.75), (7.55, -3.75)), (4.4, 5), do=gd, z=6.5, pod=[K['guziczny']])
za = N('z-zaslonowe', ((1.0, -1.6), (1.55, -1.92), (2.35, -2.2), (3.3, -2.72), (4.35, -3.62), (5.3, -4.62), (6.0, -5.3), (6.8, -5.75)), (5.4, 6.6), do=wew, z=5, pod=[MOCZ, K['pecherz'], NAS], zakryte=[(0, .05)])
N('z-zaslonowe', ((1.12, -2.18), (1.7, -2.5), (2.45, -2.85), (3.2, -3.35), (4.0, -4.12), (4.6, -4.35)), (3.4, 4), do=za, z=5, pod=[MOCZ, K['pecherz'], NAS], zakryte=[(0, .06)])
nd = N('z-nabrzuszna-dolna', ((-2.86, -8.0), (-2.72, -6.5), (-2.36, -5.2), (-1.75, -4.4), (-1.1, -4.2), (-.7, -4.3)), (4.4, 5.4), do=zew, z=6.5, poczatek='przeciety', tlo=True)
N('z-zaslonowe', ((2.2, -2.14), (1.3, -2.15), (.35, -2.62), (-.45, -3.35), (-.85, -4.2)), (3, 3.4), do=zew, zp=za, z=5, pod=[K['lpb']], p=2)
il = N('z-biodrowo-ledzwiowa', ((-.05, -9.6), (.4, -10.35), (1.1, -10.68), (1.85, -10.55), (2.6, -10.2), (3.6, -9.6), (4.7, -9.0), (5.4, -8.72), (5.85, -8.55)), (2.4, 6), do=wew, z=4, pod=[K['ledzwiowy'], MOCZ])
N('z-biodrowo-ledzwiowa', ((2.72, -13.1), (2.15, -12.5), (1.75, -11.7), (1.78, -10.6)), (1.8, 3), do=il, z=4); N('z-biodrowo-ledzwiowa', ((-.1, -8.1), (.4, -9.0), (.85, -9.95), (1.15, -10.65)), (1.6, 2.8), do=il, z=4)
N('z-biodrowo-ledzwiowa', ((6.7, -10.95), (5.95, -10.65), (5.5, -9.9), (5.3, -8.8)), (2.8, 3.6), do=il, z=4, pod=[K['trzony']], p=2)
# ================= gałęzie trzewne: ż. sromowa wewnętrzna (bez splotu)
sr = N('z-sromowa-wewnetrzna', ((1.7, 2.62), (2.3, 2.86), (3.0, 3.42), (4.0, 3.84), (5.1, 3.6), (5.95, 2.5), (6.3, 1.5), (6.66, .62), (7.05, -.35), (7.24, -1.2), (7.3, -2.1), (7.2, -3.0), (7.05, -3.8), (6.94, -4.8)), (4.6, 7), do=wew, z=7, pod=[K['guziczny'], K['odbytnica'], K['wkg']]+ORG+[K['przepona']])
N('z-odbytnicze-dolne', ((6.98, 3.95), (6.7, 3.5), (6.3, 3.12), (5.72, 2.95)), (3, 3.8), do=sr, z=6.9, p=2)
# sploty
POLP = S_((1.35, -.3), (2.1, .1), (3.2, .28), (4.2, .12), (5.0, -.4), (5.15, .05), (4.75, .74), (4.1, .98), (3.3, 1.06), (2.5, .85), (1.8, .4))
vp = N('z-pecherzowe', ((4.55, .1), (5.15, -.3), (5.85, -.95), (6.35, -2.0), (6.52, -3.2), (6.7, -4.3), (6.86, -5.1)), (5.4, 7), do=wew, z=7, pod=[])
vp2 = N('z-pecherzowe', ((4.3, .25), (4.5, -.45), (5.0, -1.0), (5.85, -1.65), (6.42, -2.35)), (3.8, 5), do=vp, z=7, pod=[NAS])
N('z-pecherzowe', ((2.35, -2.15), (3.1, -2.42), (4.2, -2.75), (5.3, -3.35), (6.1, -3.95), (6.72, -4.45)), (3, 4.6), do=vp, z=6.5, pod=[NAS, MOCZ])
for q in (((2.0, -1.55), (2.3, -.95), (2.5, -.3), (2.45, .3)), ((3.35, -1.65), (3.4, -.95), (3.3, -.2), (3.4, .4)), ((1.6, -1.1), (1.85, -.5), (2.1, .1))): N('z-pecherzowe', q, (1.3, 2.4), do=None, z=7, koniec='laczy')
siatka(Z, 'z-splot-pecherzowy', POLP, 17, 1.75, do=vp, ujscie=U([(4.6, .1)])[0], w=W, z=7, seed=3)
kr = K['krokowy']; POLS = kr.buffer(9).difference(kr.buffer(-17)).difference(S_((2.6, 3.1), (3.3, 3.2), (4.2, 3.1), (4.2, 4.4), (2.6, 4.4))).difference(POLP.buffer(-4)).buffer(0)
POLS = max(getattr(POLS, 'geoms', [POLS]), key=lambda g: g.area)
st = N('z-splot-sterczowy', ((5.15, 1.75), (5.7, 1.15), (6.25, .25), (6.6, -.9), (6.78, -2.1), (6.86, -3.3), (6.95, -4.7)), (3.8, 5.4), do=wew, z=6.8)
siatka(Z, 'z-splot-sterczowy', POLS, 16.5, 1.75, do=st, ujscie=U([(5.12, 1.78)])[0], w=W, z=7, seed=5)
for a, b in (((2.55, 1.0), (2.45, 1.5)), ((4.55, .85), (4.8, 1.25)), ((3.5, 1.1), (3.5, 1.45))): N('z-splot-sterczowy', (b, ((a[0]+b[0])/2+.06, (a[1]+b[1])/2), a), (2.6, 2.6), z=7, koniec='laczy', poczatek='laczy')
# ż. grzbietowa prącia: pod spojeniem, między więzadłem łonowym łukowatym a poprzecznym krocza – do splotu sterczowego i do ż. sromowej
gp = N('z-grzbietowa-pracia', ((-4.98, 5.2), (-4.72, 3.7), (-4.2, 2.45), (-3.35, 1.52), (-2.25, 1.1), (-1.0, 1.3), (.2, 1.95), (1.1, 2.42), (1.75, 2.3), (2.3, 2.0)), [2.4, 3.4, 4, 4.3, 4.6, 4.8, 5, 5, 5, 5], z=7, koniec='laczy', poczatek='cienki')
N('z-grzbietowa-pracia', ((1.35, 2.42), (1.6, 2.6), (2.0, 2.72)), (3.4, 3.6), do=sr, z=6.5, koniec='laczy')
# odbytnica: splot, odpływ środkowy (ż. biodrowa wewn.) i górny (ż. krezkowa dolna)
os_ = N('z-odbytnicze-srodkowe', ((7.0, 1.5), (6.98, .6), (7.22, -.4), (7.5, -1.4), (7.5, -2.4), (7.28, -3.3), (7.02, -4.3), (6.95, -4.7)), (4, 5.4), do=wew, z=7.2)
N('z-odbytnicze-srodkowe', ((7.9, 1.6), (7.86, 1.1), (7.72, .3), (7.8, -.6), (7.66, -1.7)), (2.8, 3.6), do=os_, z=7.2)
odb = K['odbytnica'].buffer(-5).intersection(Polygon(U([(5, .95), (9.6, 1.35), (9.6, 4.9), (5, 4.6)])))
og = N('z-odbytnicza-gorna', ((8.3, 1.7), (8.72, 1.0), (8.98, .2), (8.95, -.6), (8.72, -1.45)), (4.6, 5.6), koniec='przeciety', z=6)
siatka(Z, 'z-splot-odbytniczy', odb, 19, 1.8, do=os_, ujscie=U([(7.0, 1.4)])[0], w=W, z=7.2, seed=4, sx=1.25, kat=70)
# ================= okolica pośladkowa od tyłu
W = 'posladek'; P = lambda i, q, r, **kw: Z.zyla(i, G(list(q)), r, **{**dict(z=6, w=W), **kw}); TG = lambda i, n: T(i, n, W)
A_ = 'z-posladkowe-gorne'; B_ = 'z-posladkowe-dolne'
a = P(A_, ((6.55, -2.75), (5.95, -1.75), (5.2, -.95), (4.55, -.25)), (6.6, 8.4), z=6.5, koniec='cienki', zakryte=[(.86, 1.)], pod=[K['g_w1']]); GG = Z.tet.os('t-posladkowa-gorna', W)
Z.towarzyszace(A_, GG[3], (1.7, 3.2), do=a, a=.05, b=.97, w=W, z=6, seed=2); Z.towarzyszace(A_, GG[4], (1.7, 3.2), do=a, a=.05, b=.95, w=W, z=6, seed=5)
P(A_, ((3.5, -4.05), (4.2, -3.65), (4.75, -2.95), (5.05, -2.2), (5.35, -1.2)), (2.4, 4), do=a, z=6.5)
GD = Z.tet.os('t-posladkowa-dolna', W)
b = P(B_, ((8.35, 14.3), (8.2, 12), (7.6, 9.4), (6.85, 7.2), (6.32, 5.0), (6.05, 3.5), (5.75, 2.2), (5.35, .9)), (4, 8), z=7, koniec='cienki', pod=[K['g_gr'], K['g_w1']])
b2 = P(B_, ((7.2, 14.1), (7.15, 12), (6.55, 9.9), (5.75, 7.7), (5.25, 5.5), (5.0, 3.8), (5.1, 2.6), (5.55, 1.6)), (3, 4.6), do=b, z=7, pod=[K['g_gr'], K['g_w1']])
for t, dt in ((.16, .02), (.36, -.03), (.55, .03)): p, q = Z.punkt(b, t), Z.punkt(b2, t+dt); Z.zyla(B_, [p, ((p[0]+q[0])/2+2, (p[1]+q[1])/2+3), q], 2.6, do=b2, zp=b, z=7, w=W)
P(B_, ((9.75, 14.8), (9.9, 12.5), (9.85, 9.8), (9.25, 7.6), (7.9, 5.9), (6.5, 5.45)), (2.8, 4.6), do=b, z=8)                                          # silny dopływ wzdłuż n. kulszowego
P(B_, ((12.8, 8.05), (11.2, 7.62), (9.4, 7.42), (7.7, 7.35), (6.95, 7.3)), (2, 3.6), do=b, z=6.5, pod=[K['g_kul']]); P(B_, ((3.2, 5.75), (4.1, 5.88), (5.05, 5.4), (5.3, 5.0)), (2, 3.4), do=b2, z=7)
ze = P(B_, ((5.85, -1.75), (6.3, -.6), (6.35, .8), (6.1, 2.2), (5.95, 3.2)), (4.2, 4.6), do=b, zp=a, z=8)                                                 # silne zespolenie do tyłu od m. gruszkowatego
P('z-sromowa-wewnetrzna', ((4.72, 5.9), (4.4, 5.1), (3.92, 4.25), (3.78, 3.2), (3.85, 2.2), (3.8, .9)), (4.2, 5.2), z=6, koniec='cienki', pod=[K['g_gr'], K['g_w1'], K['g_zw'], K['g_kg']])
# ================= podpisy
q = lambda i, x, y, k, c, pr=1, w='przysrodkowo', **kw: Z.podpis(i, x, y, k, (U if w == 'przysrodkowo' else G)(*c), pr, w=w, **kw)
q('z-biodrowa-wspolna', 600, 76, 'l', (4.5, -12.4)); q('z-biodrowo-ledzwiowa', 600, 150, 'l', (.7, -10.55)); q('z-biodrowa-zewnetrzna', 600, 224, 'l', (2.4, -6.25)); q('z-biodrowa-wewnetrzna', 600, 300, 'l', (6.05, -8.2))
q('z-zaslonowe', 712, 330, 'l', (2.9, -2.48)); q('z-pecherzowe', 634, 500, 'l', (5.3, -.42)); q('z-splot-pecherzowy', 634, 560, 'l', (2.7, .5)); q('z-splot-sterczowy', 634, 620, 'l', (2.35, 1.7)); q('z-grzbietowa-pracia', 660, 700, 'l', (-3.35, 1.52))
q('z-posladkowe-gorne', -6, 404, 'p', (7.48, -5.4)); q('z-splot-krzyzowy', -6, 474, 'p', (8.7, -3.92)); q('z-posladkowe-dolne', -6, 552, 'p', (8.36, -2.1)); q('z-odbytnicze-srodkowe', -6, 628, 'p', (7.4, -1.0)); q('z-splot-odbytniczy', -6, 720, 'p', (7.7, 2.6)); q('z-sromowa-wewnetrzna', -6, 800, 'p', (6.1, 2.1))
q('z-krzyzowa-posrodkowa', 90, 326, 'p', (7.6, -6.6)); q('z-krzyzowe-boczne', 90, 250, 'p', (7.6, -5.72), 2); q('z-nabrzuszna-dolna', 640, 372, 'l', (-2.8, -7.2), 2); q('z-odbytnicza-gorna', 90, 590, 'p', (8.84, -.6), 2)
q('z-odbytnicze-dolne', 330, 868, 'l', (6.2, 3.1), 2)
g = 'posladek'; q('z-posladkowe-gorne', 1004, 500, 'l', (5.9, -1.75), w=g); q('z-posladkowe-dolne', 1004, 740, 'l', (5.9, 8.1), w=g); q('z-sromowa-wewnetrzna', 1004, 640, 'l', (3.78, 3.2), w=g)
Z.przejscie('aorta-brzuszna', 'z-biodrowa-wspolna', 330, 20, 'g', 'Tylna ściana brzucha'); Z.przejscie('pachwina', 'z-biodrowa-zewnetrzna', 640, 442, 'p', 'Pachwina'); Z.przejscie('krocze', 'z-sromowa-wewnetrzna', 300, 902, 'd', 'Krocze')
zapisz_gladko(Z, 'miednica-meska.zyly')
