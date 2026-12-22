#!/usr/bin/env python3
"""Żyły tablicy „miednica-zenska” (Bochenek t. V, s. 530–536): splot maciczny i pochwowy, żż. maciczne, ż. jajnikowa. Punkty od obwodu do ujścia; V – macica od przodu, U2 – połowa miednicy."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z5_wspolne import *
Z, K = warstwa('miednica-zenska', 'Żyły miednicy żeńskiej'); m = Z.m; V, U2, KB = m.V, m.U2, m.KB
W = 'przod'; N = lambda i, q, r, **kw: Z.zyla(i, V(list(q)), r, **{**dict(z=6, w=W), **kw}); P_ = lambda *p: Polygon(krzywa(V(list(p)+[p[0]]), 4)).buffer(0)
MO, JJ, LE, JN = K['moczowod'], K['jajowod'], K['lejek'], K['jajnik']
# ================= pnie: ż. biodrowa wspólna poniżej i przyśrodkowo od tętnicy, zewnętrzna w kącie rozdwojenia tętnicy, wewnętrzna za tętnicą i przyśrodkowo
wsp = N('z-biodrowa-wspolna', ((3.62, -9.3), (2.72, -10.55), (1.65, -11.85), (.5, -12.95), (-.62, -13.72)), (16, 18.5), koniec='przeciety', pod=[MO])
wew = N('z-biodrowa-wewnetrzna', ((5.42, -3.95), (5.4, -4.9), (5.02, -5.95), (4.4, -6.95), (3.98, -7.95), (3.72, -8.75), (3.55, -9.45)), [9, 11, 12.5, 13.5, 14, 14.5, 15], do=wsp, poczatek='przeciety', pod=[MO, JJ, LE, JN, K['wl_jajn']])
zew = N('z-biodrowa-zewnetrzna', ((7.02, -3.7), (6.45, -5.1), (5.62, -6.65), (4.75, -7.95), (4.12, -8.8), (3.62, -9.35)), (13, 14.5), do=wsp, poczatek='przeciety', pod=[MO, JJ, LE])
# ================= żż. maciczne – otaczają t. maciczną; moczowód leży między nimi
mc1 = N('z-maciczne', ((2.35, -1.15), (3.4, -.98), (4.4, -1.2), (5.2, -1.85), (5.6, -2.7), (5.68, -3.5), (5.45, -4.35)), (6, 8), do=wew, z=6, pod=[MO])
mc2 = N('z-maciczne', ((2.3, -.42), (3.5, -.26), (4.65, -.48), (5.65, -1.25), (6.26, -2.45), (6.34, -3.7), (6.02, -4.75), (5.45, -5.35)), (5.6, 7.4), do=wew, z=6, pod=[LE])
for a, b, o in ((.30, .36, .1), (.62, .60, -.1)): p, q = Z.punkt(mc1, a), Z.punkt(mc2, b); Z.zyla('z-maciczne', [p, ((p[0]+q[0])/2+4, (p[1]+q[1])/2-3), q], 3, do=mc2, zp=mc1, z=6, w=W, pod=[MO])
# ż. jajnikowa: we wnęce jajnika splot, wyżej dwie żyły po bokach tętnicy
ov = N('z-jadrowa-lewa', ((5.02, -6.4), (5.72, -7.2), (5.78, -8.6), (5.52, -10.2), (5.1, -11.95), (4.7, -13.6)), (4, 5.6), z=8, koniec='przeciety', pod=[JJ, LE])
ov2 = N('z-jadrowa-lewa', ((4.6, -6.1), (5.08, -7.1), (5.02, -8.4), (4.86, -9.9), (4.62, -11.4), (4.74, -12.6), (4.8, -13.15)), (3.2, 4), do=ov, z=8, pod=[JJ, LE])
for a, b in ((.36, .42), (.56, .60)): p, q = Z.punkt(ov, a), Z.punkt(ov2, b); Z.zyla('z-jadrowa-lewa', [p, ((p[0]+q[0])/2, (p[1]+q[1])/2-3), q], 2.4, do=ov2, zp=ov, z=8, w=W)
WN = P_((2.75, -6.62), (3.6, -6.72), (4.6, -6.6), (5.2, -6.35), (5.0, -5.9), (4.5, -5.86), (3.6, -5.92), (2.75, -5.95))
siatka(Z, 'z-jadrowa-lewa', WN, 14, 1.5, do=ov, ujscie=V([(5.02, -6.4)])[0], w=W, z=8, seed=2, pod=[K['wl_obl']], dodatki=[(V([(x, -6.0), (x+.05, -5.62), (x+.16, -5.3)]), 1.3) for x in (3.1, 3.75, 4.35)])
# ================= splot maciczny (brzeg macicy, przymacicze, dokoła moczowodu) i pochwowy
SM = P_((1.98, -5.95), (2.45, -5.5), (2.35, -4.7), (2.08, -3.7), (1.95, -2.8), (2.35, -2.1), (3.05, -1.6), (3.1, -.6), (2.5, -.12), (1.7, -.35), (1.05, -.75), (.75, -1.6), (.35, -2.2), (.3, -3.0), (.65, -3.85), (1.05, -4.65), (1.4, -5.4))
gal = []; rn = random.Random(11); o = lambda q: rn.uniform(-q, q)
for a, b, c, d in ((.8, -1.55, -.45, -1.3), (.4, -2.35, -.75, -2.3), (.42, -3.1, -.85, -3.45), (.72, -3.9, -.7, -4.2), (1.05, -4.6, -.35, -4.85), (1.42, -5.35, -.05, -5.5), (1.75, -5.8, .55, -6.45)):
    gal.append((V([(a+.08, b), (a*.66+c*.34, b*.66+d*.34+o(.14)), (a*.3+c*.7, b*.3+d*.7+o(.12)), (c+o(.2), d+o(.15))]), 1.45)); gal.append((V([(a*.5+c*.5, b*.5+d*.5+.02), (a*.36+c*.64+o(.1), b*.4+d*.6+(e := rn.choice((-1, 1)))*.25), (a*.2+c*.8+o(.15), b*.3+d*.7+e*(.42+o(.12)))]), 1.0))
sm = siatka(Z, 'z-splot-maciczny', SM, 17.5, 2.1, do=mc1, ujscie=V([(2.4, -1.15)])[0], w=W, z=7.5, seed=6, sx=1.15, kat=75, dodatki=gal+[(V([(2.0, -5.8), (2.3, -6.15), (2.85, -6.3)]), 2.2)])
Z.czesci[-1]['pod'] = unary_union([K['wl_obl'], K['wl_jajn']])
SP = P_((1.05, -.6), (1.75, -.35), (1.92, .4), (1.85, 1.4), (1.75, 2.4), (1.6, 3.35), (.95, 3.35), (.55, 2.4), (.5, 1.3), (.6, .3))
gp = [(V([(.6, y), (.05, y+.1), (-.5, y-.04), (-.95, y+.1)]), 1.3) for y in (.35, 1.25, 2.2)]+[(V([(-.1, y+.08), (-.4, y+.32), (-.75, y+.45)]), .95) for y in (.35, 1.25, 2.2)]
vp = N('z-splot-pochwowy', ((1.75, 1.35), (2.75, 1.3), (3.95, .8), (5.1, -.1), (6.1, -1.3), (6.66, -2.6), (6.6, -3.75), (6.1, -4.7), (5.42, -5.15)), (3.6, 5.6), do=wew, z=5, pod=[LE, K['dzwigacz1']] if 'dzwigacz1' in K else [LE])
siatka(Z, 'z-splot-pochwowy', SP, 17, 1.85, do=vp, ujscie=V([(1.75, 1.35)])[0], w=W, z=7, seed=4, sx=1.2, kat=88, dodatki=gp, pod=[K['pecherz']])
for a, b in (((1.2, -.75), (1.15, -.3)), ((1.6, -.5), (1.65, -.05))): N('z-splot-pochwowy', (b, ((a[0]+b[0])/2+.06, (a[1]+b[1])/2), a), (2.4, 2.4), z=7, koniec='laczy', poczatek='laczy')

# ================= ujęcie 2: połowa miednicy (układ żył jak na tablicy męskiej, splot maciczny i pochwowy zamiast sterczowego)
W2 = 'bok'; q = KB; MO, f = q['moczowod'], .54; S_ = lambda *p: ksztalt(U2(list(p)))
def n(i, pts, r, **kw): r = r if isinstance(r, tuple) else (r, r); return Z.zyla(i, U2(list(pts)), (r[0]*f+.3, r[1]*f+.3), **{**dict(z=5, w=W2), **kw})
ws = n('z-biodrowa-wspolna', ((5.28, -9.62), (5.0, -10.55), (4.72, -11.6), (4.36, -12.8), (4.05, -13.75)), (17, 18.5), z=7.5, koniec='przeciety')
wn = n('z-biodrowa-wewnetrzna', ((6.98, -4.55), (6.86, -5.4), (6.68, -6.35), (6.4, -7.35), (6.02, -8.3), (5.6, -9.05), (5.24, -9.75)), (10.5, 15.5), do=ws, z=7.5, pod=[MO])
n('z-biodrowa-zewnetrzna', ((-1.02, -4.05), (.25, -4.72), (1.65, -5.6), (3.05, -6.8), (4.2, -8.1), (4.9, -9.15), (5.22, -9.85)), (13.5, 15), do=ws, z=7.5, pod=[MO], poczatek='przeciety')
kp = n('z-krzyzowa-posrodkowa', ((9.36, -.7), (9.42, -1.9), (9.25, -3.2), (8.72, -4.7), (7.78, -6.3), (6.5, -8.0), (5.75, -9.1), (5.35, -10.1), (4.95, -10.75)), (2.6, 4.6), do=ws)
k2 = n('z-krzyzowe-boczne', ((9.12, -.9), (9.0, -2.0), (8.72, -3.1), (8.3, -4.35), (7.85, -5.4), (7.3, -6.05), (6.72, -6.5)), (3, 5.6), do=wn)
siec(Z, 'z-splot-krzyzowy', [(U2(list(p)), 1.2) for p in (((8.9, -2.4), (9.1, -2.25), (9.36, -2.4)), ((8.6, -3.5), (8.9, -3.35), (9.18, -3.42)), ((8.3, -4.4), (8.55, -4.3), (8.84, -4.4)), ((7.85, -5.4), (8.05, -5.6), (8.2, -5.65)))], 1.1, do=kp, pole=LineString(U2([(9.25, -1.0), (8.8, -3.6), (7.75, -6.0)])).buffer(7), w=W2, z=4)
n('z-posladkowe-gorne', ((5.62, -4.9), (6.3, -4.66), (7.0, -4.68), (7.5, -5.1), (7.45, -5.75), (7.1, -6.1), (6.72, -6.2)), (6.4, 8), do=wn, pod=[q['kosc'], q['pien_lk']])
n('z-posladkowe-dolne', ((7.95, -.55), (8.28, -1.35), (8.36, -2.15), (8.1, -2.95), (7.6, -3.7), (7.15, -4.3), (6.96, -4.75)), (6, 8), do=wn, z=7.5, pod=[q['guziczny'], q['odbytnica']])
n('z-zaslonowe', ((1.0, -1.6), (1.55, -1.92), (2.35, -2.2), (3.3, -2.72), (4.35, -3.62), (5.3, -4.62), (6.0, -5.3), (6.8, -5.75)), (5.4, 6.6), do=wn, pod=[MO, q['pecherz']], zakryte=[(0, .05)])
il = n('z-biodrowo-ledzwiowa', ((-.05, -9.4), (.4, -10.15), (1.1, -10.5), (1.85, -10.45), (2.6, -10.1), (3.6, -9.5), (4.7, -9.0), (5.4, -8.72), (5.85, -8.55)), (2.4, 6), do=wn, z=4, pod=[q['ledzwiowy'], MO])
n('z-sromowa-wewnetrzna', ((1.7, 2.62), (2.3, 2.86), (3.0, 3.42), (4.0, 3.84), (5.1, 3.6), (5.95, 2.5), (6.3, 1.5), (6.66, .62), (7.05, -.35), (7.24, -1.2), (7.3, -2.1), (7.2, -3.0), (7.05, -3.8), (6.94, -4.8)), (4.6, 7), do=wn, z=6, pod=[q['guziczny'], q['odbytnica'], q['wkg'], q['pochwa'], q['szyjka'], q['pecherz']])
m1 = n('z-maciczne', ((5.35, -1.5), (5.7, -2.35), (6.1, -3.2), (6.55, -4.1), (6.92, -4.95)), (6, 7), do=wn, z=7); m2 = n('z-maciczne', ((4.9, -1.75), (4.85, -2.6), (5.25, -3.7), (6.0, -4.75), (6.78, -5.55)), (5, 6), do=wn, z=6.5, pod=[MO])
siatka(Z, 'z-splot-maciczny', S_((4.8, -1.9), (5.5, -1.95), (6.2, -1.7), (6.35, -1.1), (6.0, -.35), (5.3, -.2), (4.8, -.7), (4.6, -1.3)), 10.5, 1.2, do=m1, ujscie=U2([(5.35, -1.5)])[0], w=W2, z=7.2, seed=3)
siatka(Z, 'z-splot-pochwowy', S_((5.15, -.1), (6.05, -.3), (5.6, 1.0), (4.95, 2.4), (4.45, 3.5), (3.6, 3.6), (4.2, 1.9), (4.8, .7)), 11, 1.15, do='z-splot-maciczny', ujscie=U2([(5.6, -.45)])[0], w=W2, z=7.1, seed=5)
v1 = n('z-pecherzowe', ((3.9, .1), (4.7, -.3), (5.45, -.95), (6.3, -2.2), (6.72, -3.6), (6.94, -4.75)), (4.6, 6), do=wn, z=6.8, pod=[q['szyjka'], q['pochwa']])
siatka(Z, 'z-splot-pecherzowy', q['pecherz'].buffer(-2).intersection(Polygon(U2([(.5, .1), (6, -.15), (6, 2), (.5, 2)]))), 11, 1.15, do=v1, ujscie=U2([(4.1, .1)])[0], w=W2, z=7, seed=2)
o1 = n('z-odbytnicze-srodkowe', ((7.4, 1.4), (7.3, .5), (7.42, -.4), (7.55, -1.4), (7.5, -2.4), (7.28, -3.4), (6.98, -4.6)), (4, 5.4), do=wn, z=7.2)
siatka(Z, 'z-splot-odbytniczy', q['odbytnica'].buffer(-2.5).intersection(Polygon(U2([(5, 1.0), (9.6, 1.35), (9.6, 4.8), (5, 4.5)]))), 11.5, 1.2, do=o1, ujscie=U2([(7.4, 1.4)])[0], w=W2, z=7.2, seed=4, sx=1.2, kat=70)
# ================= podpisy
p = lambda i, x, y, k, c, pr=1, w='przod', **kw: Z.podpis(i, x, y, k, (V if w == 'przod' else U2)(*c), pr, w=w, **kw)
p('z-maciczne', 1004, 590, 'l', (6.3, -3.0)); p('z-splot-maciczny', 1004, 690, 'l', (2.75, -.75)); p('z-splot-pochwowy', 1004, 780, 'l', (1.6, 1.9)); p('z-biodrowa-wspolna', 1004, 60, 'l', (1.9, -11.55)); p('z-jadrowa-lewa', 1004, 140, 'l', (5.38, -10.8), n='ż. jajnikowa lewa')
p('z-biodrowa-wewnetrzna', 1004, 320, 'l', (3.95, -8.05)); p('z-biodrowa-zewnetrzna', 1004, 400, 'l', (6.25, -5.5)); p('z-jadrowa-lewa', 700, 332, 's', (3.7, -6.4), 2, n='splot żylny jajnika')
b = 'bok'; p('z-maciczne', 345, 590, 'l', (5.1, -3.35), w=b); p('z-splot-pecherzowy', 345, 700, 'l', (2.6, .3), w=b); p('z-posladkowe-gorne', -6, 566, 'p', (7.48, -5.4), w=b); p('z-splot-krzyzowy', -6, 614, 'p', (8.7, -4.35), 2, w=b); p('z-posladkowe-dolne', -6, 660, 'p', (8.36, -2.1), w=b); p('z-odbytnicze-srodkowe', -6, 712, 'p', (7.5, -1.0), w=b)
p('z-splot-odbytniczy', -6, 786, 'p', (7.8, 2.4), w=b); p('z-sromowa-wewnetrzna', -6, 840, 'p', (5.7, 2.9), 2, w=b); p('z-splot-pochwowy', 330, 880, 'l', (4.2, 3.0), 2, w=b); p('z-zaslonowe', 345, 645, 'l', (2.9, -2.48), 2, w=b); p('z-biodrowo-ledzwiowa', 260, 520, 'l', (.6, -10.3), 3, w=b); p('z-krzyzowa-posrodkowa', 60, 520, 'p', (7.4, -6.8), 3, w=b); p('z-krzyzowe-boczne', 30, 596, 'p', (8.2, -4.6), 3, w=b); p('z-pecherzowe', 345, 760, 'l', (4.5, -.2), 3, w=b)
Z.przejscie('aorta-brzuszna', 'z-biodrowa-wspolna', 480, 20, 'g', 'Tylna ściana brzucha'); Z.przejscie('miednica-meska', 'z-biodrowa-wewnetrzna', 170, 470, 'l', 'Wszystkie dopływy: Miednica męska'); Z.przejscie('krocze', 'z-sromowa-wewnetrzna', 190, 905, 'd', 'Krocze'); Z.przejscie('pachwina', 'z-biodrowa-zewnetrzna', 958, 500, 'd', 'Pachwina')
zapisz_gladko(Z, 'miednica-zenska.zyly')
