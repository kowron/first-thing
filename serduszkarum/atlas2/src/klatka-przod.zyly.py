#!/usr/bin/env python3
"""Tablica „klatka-przod”, warstwa ŻYŁ: żż. piersiowe wewnętrzne z dopływami (od środka) i żyły skórne przednio-bocznej ściany (w przekroju tkanki podskórnej).
Fakty: Bochenek t. V, s. 491, 503–505, 507. Punkty od obwodu do ujścia, cm jak w klatka-przod.py (x+ = lewa strona ciała, na rysunku w LEWO)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z4_wspolne import *
from _Z1_wspolne import siec, pierscien, lekkie_osie
Z = warstwa4('klatka-przod', 'Żyły przedniej ściany klatki piersiowej'); m_ = Z.m; T, K, gt, odb, BOK = m_.T, m_.K, m_.gt, m_.odb, m_.BOK
Z.la = 'venae parietis anterioris thoracis'; mm = lambda q: [T(p) for p in q]; W = dict(w='srodek')
inv = lambda q: ((500-q[0])/m_.U, (q[1]-150)/m_.U)
V = lambda i, q, r, **kw: Z.zyla(i, mm(q), r, **{**dict(z=5.5, w='srodek'), **kw}); art = lambda i: Z.tet.os(i, 'srodek')
PW = 'z-piersiowe-wewnetrzne'
# ================= ż. ramienno-głowowa lewa (odcięta) z kątem żylnym – tu uchodzą
rl = V('z-ramienno-glowowa-lewa', ((3.1, -.75), (2.3, .05), (1.2, .7), (-.1, 1.15)), [17, 17.5, 18, 18.5], z=6.6, koniec='przeciety', tlo=True)
V('z-szyjna-wewnetrzna', ((3.35, -2.75), (3.3, -1.7), (3.1, -.75)), [15.5, 16, 16.5], do=rl, z=6.6, klin=False, poczatek='przeciety', tlo=True)
sl = V('z-podobojczykowa', ((9.2, .35), (7.8, -.75), (6.3, -1.35), (4.7, -1.4), (3.15, -.8)), [14, 14.5, 15, 15.5, 16], do=rl, z=6.6, poczatek='przeciety', tlo=True)
Z.utnij(rl, 0); Z.utnij(sl, -1); Z.utnij(Z.czesci[-2], -1)
# ================= żż. piersiowe wewnętrzne: nad m. poprzecznym jeden pień przyśrodkowo od tętnicy, w obrębie mięśnia podwójne
pa = art('t-piersiowa-wewnetrzna')[0]
pn = V(PW, ((2.78, 6.4), (2.68, 5.2), (2.62, 3.6), (2.6, 2.2), (2.62, 1.0), (2.45, .1)), [8, 8.2, 8.5, 8.8, 9, 9.2], do=rl, z=5.5)
para = Z.towarzyszace(PW, pa, (5.4, 6.4), do=pn, a=.475, b=1, z=5.5, mostki=4, **W); pl, pp = para       # pl – boczna (na rysunku po lewej), pp – przyśrodkowa
# ż. osierdziowo-przeponowa: podwójna, do ż. ramienno-głowowej
OP = 'z-osierdziowo-przeponowe'; ao = art('t-osierdziowo-przeponowa')[1]
for j, (b, q) in enumerate(((-6.4, ((3.35, 2.6), (3.2, 1.4), (2.75, -.3))), (6.4, ((2.05, 2.5), (1.85, 1.4), (1.75, .45))))):
    pts = Z.wzdluz(ao, b, a=.03)
    x = Z.zyla(OP, pts+mm(q), [2.4]+[3.6]*2+[4.4]*2, do=rl, z=6.2, kret=.4, pod=None, seed=j, **W); Z.galazki(x, 4, 17, od=.06, do=.55, strona=1 if j else -1, r=1.2, p=2, seed=j+2)
    if j == 0: o1 = x
    else:
        for t in (.12, .3, .47, .62): a = Z.punkt(o1, t); i, _ = Z._najbl(x, a); Z.zyla(OP, [a, ((a[0]+x['c'][i][0])/2+1, (a[1]+x['c'][i][1])/2+3), x['c'][min(i+4, len(x['c'])-1)]], 1.9, do=x, zp=o1, z=6.2, klin=False, **W)
# ================= korzenie: żż. nabrzuszne górne i mięśniowo-przeponowe (po dwie)
ng = Z.towarzyszace('z-nabrzuszne-gorne', art('t-nabrzuszna-gorna')[0], (3.2, 5.0), do=PW, a=.03, z=5.5, mostki=4, **W)
mp = Z.towarzyszace('z-miesniowo-przeponowe', art('t-miesniowo-przeponowa')[0], (2.6, 4.6), do=PW, a=.05, z=5.5, mostki=4, seed=3, **W)
for j, q in enumerate((((1.45, 25.1), (1.95, 23.7), (2.75, 22.7)), ((1.45, 29.8), (1.95, 28.5), (2.75, 27.4)))): V('z-nabrzuszne-gorne', q, (1.2, 2.9), do=ng[1], p=2, kret=.6, seed=j)
for j, q in enumerate((((5.75, 26.6), (5.75, 24.6), (5.2, 22.6), (4.0, 21.05), (2.75, 20.3)), ((5.1, 27.9), (4.45, 26.2), (3.75, 25.2)))): V('z-nabrzuszne-gorne', q, (1.2, 3.2), do=ng[0], p=2, kret=.6, seed=j+4)
for j, b in enumerate((-6.6, 6.6)):          # przedłużenie: żż. nabrzuszne dolne – ku dołowi, do ż. biodrowej zewnętrznej (tablica pachwina)
    q = Z.wzdluz(art('t-nabrzuszna-dolna')[0], b, a=.02, b=.93); x = Z.zyla('z-nabrzuszna-dolna', [Z.punkt(ng[j], 0)]+q, (3.2, 3.8), zp=ng[j], z=5.5, koniec='przeciety', poczatek='laczy', klin=False, **W)
    if j:
        for t in (.3, .72): a, b_ = Z.punkt(nd1, t), Z.punkt(x, t-.06); Z.zyla('z-nabrzuszna-dolna', [a, ((a[0]+b_[0])/2, (a[1]+b_[1])/2+1), b_], 2.2, do=x, zp=nd1, z=5.5, klin=False, **W)
    nd1 = x
# ================= żż. międzyżebrowe przednie: pojedynczo nad tętnicami; 1–6 do piersiowych wewnętrznych, dalsze przez mięśniowo-przeponowe
IP = 'z-miedzyzebrowe-przednie'; gi = art('gg-miedzyzebrowe-przednie'); gi = [c for c in gi if not c['tlo']]; MI = {}
gorne = [gi[2*i] for i in range(6)]+gi[12:]
for i, a in enumerate(gorne):
    q = Z.wzdluz(a, -5.6 if i < 6 else -5.2, a=.06, b=.97); do = pn if i < 2 else pl if i < 6 else mp[0]
    if i < 2: q = q[:-1]+mm([(3.3, 2.72 if i == 0 else 5.6)])+[Z.punkt(pn, .45 if i == 0 else .04)]
    if i < 6: d_, l = Z._najbl(do, q[-1]); q = q+[do['c'][d_]] if l > 5 else q[:-1]+[do['c'][d_]]
    else: d_, l = Z._najbl(do, q[-1]); q = q+[do['c'][d_]]
    MI[i+1] = Z.zyla(IP, q, (2.0, 4.0 if i < 6 else 3.2), do=do, z=5.5, kret=.4, seed=i, **W)
    if i in (1, 3, 5, 7): Z.galazki(MI[i+1], 2, 15, od=.15, do=.75, r=1.1, p=2, seed=i)
# ================= gg. przeszywające (ze skóry, przez przestrzeń przy brzegu mostka) i gg. mostkowe (z sieci na mostku)
GP = 'z-piersiowe-wewn--gg-przeszywajace'
for i, (y0, x1, y1) in enumerate(((3.45, 2.35, 3.55), (6.15, 2.25, 6.15), (8.6, 2.35, 8.65), (10.55, 2.6, 10.6), (12.55, 2.6, 12.45), (14.6, 2.45, 14.85))):
    do = pn if i == 0 else pp; d_, _ = Z._najbl(do, T((2.9, y0+.4))); e = inv(do['c'][d_])
    V(GP, ((x1-.75, y1+.85), (x1-.3, y1+.62), (x1+.1, y1+.42), e), (3.0, 3.6), do=do, zakryte=[(0, .55)], poczatek='laczy')
GM = 'z-piersiowe-wewn--gg-mostkowe'
kr = [(mm(q), r) for q, r in ((((-1.0, 6.4), (-.75, 8.2), (-1.0, 10.1), (-.8, 12.0), (-.95, 13.9)), 1.9), (((.85, 6.5), (1.05, 8.3), (.8, 10.2), (1.05, 12.1), (.75, 13.8)), 2.1), (((-.95, 7.1), (0, 7.5), (.9, 7.2)), 1.7), (((-.8, 8.9), (.1, 8.6), (.95, 9.0)), 1.6),
      (((-1.0, 10.4), (0, 10.8), (.85, 10.5)), 1.7), (((-.85, 12.4), (.1, 12.1), (1.0, 12.5)), 1.6), (((-.95, 13.9), (0, 14.2), (.75, 13.8)), 1.6), (((-.2, 7.5), (.05, 8.6)), 1.3), (((.15, 8.7), (-.1, 10.7)), 1.3), (((-.05, 10.8), (.2, 12.1)), 1.3), (((.1, 12.2), (0, 14.1)), 1.3), (((-1.0, 6.4), (.0, 6.1), (.85, 6.5)), 1.5))]
sm = siec(Z, GM, kr, r=1.8, do=pp, ujscie=T((2.95, 9.5)), z=5.4, os_=1, luz=1.2, pole=K['mostek'].buffer(-8).intersection(gt(T, box(-3, 5.9, 3, 14.6))), **W)
for q in (((.95, 7.5), (1.9, 7.25), (2.95, 7.6)), ((.9, 11.0), (1.8, 11.5), (3.05, 11.35)), ((1.0, 12.9), (2.0, 13.4), (3.1, 13.2))): V(GM, q, (1.8, 3.0), do=pp, z=5.5, kret=.4)
# ================= poprzeczne połączenia obu stron (za mostkiem, od środka)
# prawa strona ciała: powtórzenie (pod m. poprzecznym i blaszką pochewki)
R = lambda q: mm(odb(q)); tr = [c for c in art('t-piersiowa-wewnetrzna') if c['tlo']][0]; po = K['poprz']; T2 = dict(W, tlo=True, z=5.5)
rp = Z.zyla(PW, R([(2.78, 6.4), (2.68, 5.2), (2.62, 3.6), (2.6, 2.2), (2.62, .9), (2.75, -.5), (2.9, -1.5)]), [8, 8.2, 8.5, 8.8, 9, 9, 9], koniec='przeciety', pod=po, **T2); Z.utnij(rp, 0)
rr = Z.towarzyszace(PW, tr, (5.4, 6.4), do=rp, a=.44, b=1, mostki=0, pod=po, seed=5, **T2)
blp = po+[K['blaszka'].difference(gt(T, Polygon(odb([(0, 10), (8, 10), (8, 18.9), (0, 18.9)]))))]
Z.towarzyszace('z-nabrzuszne-gorne', [c for c in art('t-nabrzuszna-gorna') if c['tlo']][0], (3.0, 4.8), do=PW, a=.03, mostki=0, pod=blp, seed=6, **T2)
Z.towarzyszace('z-miesniowo-przeponowe', [c for c in art('t-miesniowo-przeponowa') if c['tlo']][0], (2.6, 4.4), do=PW, a=.05, mostki=3, pod=po, seed=7, **T2)
for i, a in enumerate([c for c in art('gg-miedzyzebrowe-przednie') if c['tlo']]):
    q = Z.wzdluz(a, -5.6, a=.10, b=.97); do = rp if i < 2 else max(rr, key=lambda c: c['c'][len(c['c'])//2][0]); d_, _ = Z._najbl(do, q[-1]); Z.zyla(IP, q+[do['c'][d_]], (2., 3.8), do=do, kret=.4, pod=po, seed=i+5, **T2)
for y in (6.9, 11.55, 14.35): d1, _ = Z._najbl(pp, T((2.9, y))); e = pp['c'][d1]; k_ = min(rr, key=lambda c: c['c'][len(c['c'])//2][0]); d2, _ = Z._najbl(k_, T((-2.9, y+.1))); Z.zyla(PW, [k_['c'][d2], T((-1.3, y+.35)), T((.2, y+.2)), T((1.6, y+.3)), e], (3.4, 3.6), do=pp, zp=k_, z=5.45, pod=po, klin=False, kret=.5, **W)
# ================= żyły skórne: w przekroju tkanki podskórnej boku (lewa strona ciała) i przez ścianę
pas_x = lambda y: float(np.interp(y, [p[1] for p in BOK], [p[0] for p in BOK]))
sr = lambda y, d=0.: (pas_x(y)+.30+d, y)
bo = Z.utnij(V('z-piersiowa-boczna', (sr(4.6, -.02), sr(3.2, -.05), sr(1.9, -.12), (10.75, .55), (10.15, -.55)), [6.6, 6.8, 7, 7, 7], z=5.6, koniec='przeciety'), 0)      # ku ż. pachowej
PN = 'z-piersiowo-nabrzuszne'
t1 = V(PN, [sr(y, -.05+.10*math.sin(y*.55)) for y in (14.6, 12, 9.5, 7, 4.5)], [6.2, 6.3, 6.4, 6.6, 6.6], do=bo, z=5.6, klin=False)
da = V(PN, [sr(y, .16+.06*math.sin(y*.7)) for y in (34.4, 32, 28, 24, 20.4, 17.2)]+[sr(14.3, -.02)], [4.6, 4.4, 4.2, 4.2, 4.4, 4.8, 5.2], do=t1, z=5.6, poczatek='przeciety')
db_ = V(PN, [sr(y, -.24+.06*math.sin(y*.6+2)) for y in (34.4, 32, 28, 24, 20.4, 17.2)]+[sr(13.9, -.08)], [4.4, 4.2, 4, 4, 4.2, 4.4, 4.8], do=t1, z=5.6, poczatek='przeciety')
for y in (31.2, 26.4, 21.8, 18.3): e, _ = Z._najbl(da, T(sr(y, .16))); f, _ = Z._najbl(db_, T(sr(y+.5, -.24))); Z.zyla(PN, [db_['c'][f], ((db_['c'][f][0]+da['c'][e][0])/2, (db_['c'][f][1]+da['c'][e][1])/2+2), da['c'][e]], 2.4, do=da, zp=db_, z=5.6, klin=False, **W)
Z.galazki(t1, 4, 13, od=.05, do=.9, r=1.4, p=2, seed=4); Z.galazki(da, 7, 13, od=.05, do=.9, strona=0, r=1.3, p=2, seed=5)
# żż. żebrowo-pachowe: przestrzenie 1–7, od końców żż. międzyżebrowych przez ścianę do żyły podskórnej
CP = 'z-zebrowo-pachowe'
for i in range(1, 8):
    e = inv(Z.punkt(MI[i], .02)); yu = e[1]-(.95 if i > 1 else -.9); cel = bo if i < 3 else t1; cy = max(.9, yu); d_, _ = Z._najbl(cel, T(sr(cy))); u = inv(cel['c'][d_])
    V(CP, (e, ((e[0]*.55+u[0]*.45), e[1]*.55+u[1]*.45-.12), u), (2.1, 3.4), do=cel, zp=MI[i], z=5.6, klin=False, zakryte=[(.36, .80)] if i > 1 else [(.3, .8)])
# splot żylny otoczki: wieniec dokoła brodawki, za ścianą (przerywany); odpływ do ż. piersiowej bocznej
nx, ny = T((10.0, 11.2)); za = Point(nx, ny).buffer(110)
kr = [(pierscien(nx, ny, 45, 40, 13, .07, 3), 3.4), (pierscien(nx, ny, 19, 17, 9, .05, 5), 2.8)]+[([(nx+18*math.cos(a), ny+16*math.sin(a)), (nx+31*math.cos(a+.13), ny+28*math.sin(a+.13)), (nx+45*math.cos(a+.05), ny+40*math.sin(a+.05))], 2.7) for a in np.linspace(.3, 6.58, 7)[:-1]]
od_ = V('z-splot-otoczki', ((11.2, 10.3), (11.75, 8.7), (12.0, 6.8), sr(4.1, -.05)), (3.6, 4.6), do=bo, z=5.6, zakryte=[(0, .93)], poczatek='laczy')
sp = siec(Z, 'z-splot-otoczki', kr, r=2.6, do=od_, z=5.6, pod=za, pole=Point(nx, ny).buffer(46), zmien=.1, **W)
# ================= podpisy
p = lambda i, x, y, k, c, pr=1: Z.podpis(i, x, y, k, T(c), pr, w='srodek')
p(PW, 890, 330, 'l', (-2.62, 3.4)); p(OP, 86, 330, 'p', (5.4, 6.6)); p(IP, 940, 545, 'l', (-9.8, 13.7)); p('z-miesniowo-przeponowe', 36, 800, 'p', (6.9, 20.75)); p('z-nabrzuszne-gorne', 36, 1000, 'p', (3.45, 25.2))
p(PN, 40, 672, 'p', sr(16.5, .16)); p(CP, 86, 430, 'p', (13.0, 8.2)); p('z-splot-otoczki', 64, 552, 'p', (11.4, 11.6)); p(GM, 920, 430, 'l', (-.9, 9.2)); p(GP, 905, 235, 'l', (2.35, 4.0)); p('z-ramienno-glowowa-lewa', 740, 45, 'l', (1.0, .8))
p('z-piersiowa-boczna', 130, 240, 'p', (11.0, .95)); p('z-podobojczykowa', 200, 60, 'p', (7.6, -.85), 2); p('z-nabrzuszna-dolna', 36, 1100, 'p', (4.2, 32), 1); p('z-szyjna-wewnetrzna', 560, 60, 'l', (3.3, -2.0), 2)
Z.napis_tla('tkanka podskórna', 966, 850, 'l', T((-pas_x(23.5)-.3, 23.5)), 'tela subcutanea', 1)
Z.przejscie('aorta-piersiowa', 'z-ramienno-glowowa-lewa', 610, 26, 'p', 'Ż. główna górna'); Z.przejscie('pacha', 'z-piersiowa-boczna', 120, 118, 'g', 'Bark'); Z.przejscie('pachwina', 'z-nabrzuszna-dolna', T((4.6, 36))[0], 1172, 'd', 'Pachwina')
Z.zapisz(); lekkie_osie('klatka-przod.zyly')
