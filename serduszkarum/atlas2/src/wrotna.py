#!/usr/bin/env python3
"""Tablica „wrotna”: ż. wrotna z dopływami, gałęziami w wątrobie i zespoleniami z żyłami głównymi (przełykowe, odbytnicze, pępkowe).
Ujęcie 1: narządy jamy brzusznej od przodu, wątroba uniesiona (widać powierzchnię dolną), trzon żołądka, szyjka i trzon trzustki, okrężnica poprzeczna i jelito cienkie wycięte.
Ujęcie 2: przednia ściana brzucha – żż. przypępkowe. Żyły: punkty od obwodu do ujścia.
Fakty: Bochenek t. V, s. 536–544; t. III, s. 318–320 (wątroba)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T6_wspolne import *
from atlaslib import _smo
H = 1200; k = 25.5
def B(p): return (560+p[0]*k, 16+(129.4-p[1])*k)
def bb(*q): return [B(p) for p in q]
def cm(q): return ((q[0]-560)/k, 129.4-(q[1]-16)/k)
# ---- wątroba od dołu (przód u góry); obrys z zatwierdzonej ryciny „watroba-dolna”
def L(p): x = p[0] if p[0] < 262 else 262+(p[0]-262)*.80; return (468+(x-214)*1.25, 226+(p[1]-196)*1.25)
KON = [(26, 192), (29, 156), (44, 122), (72, 98), (106, 87), (138, 84), (153, 87), (162, 94), (170, 97), (178, 94), (187, 87), (204, 82.5), (224, 83), (237, 88), (243, 98), (246.5, 113), (251, 114), (255, 99), (262, 88.5), (282, 83), (308, 87), (331, 99), (349, 119), (356, 134), (349, 149), (331, 161), (308, 176), (288, 194), (270, 214),
       (254, 236), (240, 252), (222, 264), (204, 271), (190, 276), (170, 286), (158, 293), (138, 300), (110, 301), (82, 292), (55, 270), (36, 236)]
PECH = [(166, 80), (167, 98), (169, 122), (172, 146), (177, 164), (184, 174)]
WNE = [(177, 186), (188, 180), (205, 178), (226, 180), (243, 182), (253, 188), (254, 199), (246, 208), (232, 212), (214, 215), (196, 214), (181, 210), (173, 200)]
LP = [(243.5, 100), (241.5, 116), (242.5, 134), (241, 152), (241.5, 170), (238, 186), (246, 194), (256, 192), (256.5, 176), (255, 158), (256.5, 140), (255.5, 122), (257, 106), (252, 92)]
LT = [(240, 198), (240, 214), (238.5, 230), (231, 243), (218, 256), (203, 265), (190, 268), (190, 280), (206, 277), (224, 267), (239, 252), (249, 234), (253.5, 214), (254, 196)]
RYN = [(158, 246), (163, 236.5), (174, 233), (185, 236), (190, 247), (194, 262), (199, 280), (203, 300), (164, 306), (161, 284), (159, 264)]
OGO = [(160, 219), (172, 214.5), (186, 213), (196, 215), (202, 220.5), (209, 222), (215, 217), (222, 210.5), (232, 210), (239, 216), (239.5, 228), (234, 242), (221, 256), (206, 265), (196, 266), (191, 256), (188.5, 244), (184, 234), (172, 231), (160, 230)]
TYLN = [(160, 240), (146, 250), (124, 262), (98, 268), (72, 264), (52, 258), (50, 266), (62, 284), (84, 296), (112, 304), (140, 303), (160, 296), (170, 288), (168, 262)]
# ---- narządy (cm)
PRZ = [(3.55, 128.9), (3.75, 126.6), (4.2, 124.3), (4.75, 122.6)]
DNO = [(4.0, 121.9), (4.5, 123.3), (5.5, 124.2), (6.6, 125.0), (8.0, 125.3), (9.7, 124.4), (10.9, 122.6), (11.3, 120.7), (10.4, 119.9), (8.0, 119.5), (5.6, 119.8), (4.1, 120.7)]
CIE = (7.75, 120.35, 3.62, .82, 3)            # powierzchnia cięcia żołądka: środek, półosie, kąt
SLE = [(x+1.35, y-.5) for x, y in [(11.0, 123.0), (12.3, 122.6), (13.3, 120.4), (13.4, 117.6), (12.7, 115.2), (11.6, 114.0), (10.9, 114.9), (11.35, 116.6), (11.05, 118.3), (11.2, 119.9), (10.6, 121.3), (10.4, 122.3)]]
DWU = [(-.75, 114.95), (-1.9, 114.85), (-3.6, 115.0), (-5.0, 114.3), (-5.7, 112.4), (-5.65, 109.8), (-4.7, 107.7), (-2.4, 106.75), (.6, 106.95), (2.5, 108.1), (3.3, 109.8), (4.2, 110.6)]
DR = [1.12, 1.2, 1.22, 1.22, 1.22, 1.22, 1.22, 1.2, 1.18, 1.12, 1.08, 1.05]
GLO = [(-4.6, 113.4), (-4.55, 110.8), (-3.75, 108.9), (-1.7, 108.1), (-.5, 108.4), (-.15, 109.5), (-.75, 110.7), (-1.15, 111.6), (-1.2, 112.7), (-1.25, 113.9), (-2.4, 114.2), (-3.4, 114.0)]
OGN = [(6.0, 115.1), (7.4, 115.6), (9.8, 116.6), (11.0, 117.2), (11.6, 118.0), (11.2, 118.8), (9.6, 118.7), (7.4, 118.2), (6.1, 117.8), (6.35, 116.5)]
OKW = [(-8.3, 112.2), (-9.0, 110.2), (-9.3, 107.4), (-9.25, 104.4), (-8.9, 102.2), (-8.5, 101.0)]
OKZ = [(10.3, 116.6), (10.75, 114.4), (10.8, 110.6), (10.7, 107), (10.4, 103.4), (9.5, 100.0), (7.6, 97.4), (5.0, 96.5), (2.9, 97.0), (1.5, 97.8), (.45, 97.4)]
ODB = [(1.2, 97.9), (.35, 96.9), (.0, 95.2), (-.05, 92.8), (.0, 90.6), (.0, 88.9), (.0, 87.4), (.0, 85.7)]
# ---- ujęcie 2: tułów
kt = 9.6
def U(p): return (182+p[0]*kt, 782+(136.0-p[1])*kt)
def uu(*q): return [U(p) for p in q]
K = {}
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); rnd = random.Random(6); t = lambda g: pkt(g, B)
    # tło tylnej ściany
    g = t(K_([(-6, 119), (3, 122), (10, 119), (9.6, 108), (8, 100), (4.6, 91), (0, 88), (-4.6, 91), (-7, 100), (-7.4, 109)])); P.bryla(g, ('#b98a78', '#e6c9b8', '#f8e7db', '#b98a78'), r=70, wyp=.25, plamy=1.4, kontur=0, op=.7, wtop=(affinity.scale(g, 1.6, 1.6).difference(g.buffer(-40)), 26))
    # miednica: dźwigacz odbytu i zwieracz zewnętrzny
    for s in (1, -1):
        lw = [(s*x, y) for x, y in [(4.8, 94.2), (3.3, 91.2), (2.0, 88.9), (1.2, 87.4)]]; pw = [(s*x, y) for x, y in [(5.2, 91.6), (3.7, 88.9), (2.4, 87.1), (1.2, 86.3)]]
        K['dzw%d' % s] = P.miesien(bb(*lw), bb(*pw), n=30, sciegna=(.05, .03), w_moc=.9, cien=(4, 6, 7, .3), wtop=(t(box(4.4 if s > 0 else -9, 88, 9 if s > 0 else -4.4, 99)), 12))
    # aorta z odciętym pniem trzewnym i t. krezkową górną
    AOR = ('#7d1f26', '#b5343b', '#d8736d', '#5c141b')
    P.bryla(t(S_([(1.35, 121.4), (1.2, 118), (1.05, 113), (.9, 108.4)], .88)), AOR, r=22, kontur=1.6, cien=(4, 6, 6, .3), swiatlo=.8, wtop=(t(box(-3, 120.2, 5, 125)), 16))
    x, y = B((.9, 108.35)); e = affinity.scale(Point(x, y).buffer(1, 24), .88*k, 8); P.bryla(e, ('#c7584f', '#e88b7c', '#f7b9a8', '#5c141b'), r=5, wyp=.5, kontur=1.2); P.bryla(affinity.scale(e, .74, .66), ('#4b0f14', '#7d1f26', '#a83b3f', '#4b0f14'), r=6, wyp=-.7, kontur=.8)
    for q, r_ in (([(1.2, 118.7), (1.3, 118.2), (1.35, 117.5)], .46), ([(1.1, 114.7), (1.25, 113.6), (1.3, 112.3)], .44)):
        P.bryla(t(S_(q, r_)), AOR, r=11, kontur=1.5, cien=(4, 6, 5, .4), swiatlo=.8); x, y = B(q[-1]); e = affinity.scale(Point(x, y).buffer(1, 24), r_*k, 5.4); P.bryla(e, ('#c7584f', '#e88b7c', '#f7b9a8', '#5c141b'), r=4, wyp=.5, kontur=1.1); P.bryla(affinity.scale(e, .68, .6), ('#4b0f14', '#7d1f26', '#a83b3f', '#4b0f14'), r=4, wyp=-.6, kontur=.7)
    # śledziona
    K['sle'] = t(K_(SLE)); rzezba(P, K['sle'], [('l', bb((12.7, 121.5), (13.05, 119.1), (13.15, 116.9), (12.85, 114.9)), 11, -4)], P_SLED, H0=30, moc=.95, cien=(6, 10, 10, .36))
    w = t(K_([(x+1.35, y-.5) for x, y in [(10.95, 121.3), (11.55, 120.6), (11.75, 118.6), (11.75, 116.8), (11.35, 116.7), (11.15, 118.4), (11.3, 119.8)]])); P.dolek(w.intersection(K['sle']), .5, 4, '#3a1624')
    # ogon trzustki (trzon i szyjka wycięte)
    K['ogn'] = t(K_(OGN)); zrazy(P, K['ogn'], r=16, gest=9.5, cien=(4, 7, 8, .34)); K['pow'] = cie = t(K_([(5.95, 115.1), (6.3, 115.6), (6.42, 116.5), (6.3, 117.4), (6.05, 117.8), (5.72, 117.3), (5.6, 116.4), (5.7, 115.5)])); P.bryla(cie, ('#b98a4a', '#f0cf98', '#fdeccb', '#83592a'), r=7, wyp=.45, kontur=1.3, faktura=1.6, ziarno=4)
    if not P.sucho:                               # wycięta szyjka i trzon trzustki – tylko cień dawnego położenia
        with grupa(P, .26): zrazy(P, t(K_([(-1.3, 114.0), (-1.2, 112.6), (-.9, 111.2), (-.1, 111.9), (1.6, 112.7), (4.0, 113.8), (6.0, 115.1), (5.7, 116.4), (6.05, 117.8), (3.4, 116.6), (1.4, 116.0), (-.2, 115.4)])), r=15, gest=9.5, cien=None)
    # okrężnica wstępująca, jelito ślepe
    K['kret'] = t(S_([(-5.4, 101.9), (-6.6, 101.5), (-8.2, 102.1)], [.62, .64, .6])); cienkie(P, krzywa(bb((-5.4, 101.9), (-6.6, 101.5), (-8.2, 102.1)), 3), [15.8]*len(krzywa(bb((-5.4, 101.9), (-6.6, 101.5), (-8.2, 102.1)), 3)), faldy=8)
    wy = t(S_([(-8.4, 100.6), (-7.9, 99.4), (-7.0, 98.9), (-6.3, 99.3)], [.34, .32, .3, .26])); P.bryla(wy, P_JGR, r=7, kontur=1.4, cien=(4, 6, 6, .3))
    K['okw'] = okreznica(P, bb(*OKW), 29, tasma=-.2, faza=.35)
    def swiatlo(p, kat, a, b, pal, wn=('#6b352d', '#a05f52', '#c98c7e', '#6b352d')):
        o = affinity.rotate(affinity.scale(Point(B(p)).buffer(1, 28), a*k, b*k), kat); P.bryla(o, ('#b98478', '#f0cfc1', '#fdece4', pal[3]), r=6, wyp=.5, kontur=1.4); P.bryla(affinity.scale(o, .68, .62), wn, r=7, wyp=-.7, kontur=.9); return o
    swiatlo((-5.35, 101.93), 0, .26, .62, P_JCI); K['okw'] = K['okw'].union(swiatlo((-8.25, 112.35), -18, 1.08, .42, P_JGR))
    # okrężnica zstępująca, esowata i odbytnica
    K['okz'] = okreznica(P, bb(*OKZ), 28, tasma=.25, faza=.2); K['okz'] = K['okz'].union(swiatlo((10.25, 116.75), 12, 1.06, .42, P_JGR))
    od = krzywa(bb(*ODB), 3); sd = dlugosci(od); K['odb'] = pas(od, [float(np.interp(v/sd[-1], [0, .15, .4, .62, .76, .88, 1], [24, 26, 33, 35, 26, 21, 22])) for v in sd])
    P.bryla(K['odb'], P_JGR, r=26, plamy=1.1, kontur=1.6, cien=(5, 9, 9, .36), wlokna=[[(p[0]+d, p[1]) for p in od[a:a+14]] for a in range(4, len(od)-14, 4) for d in rnd.sample(range(-24, 25, 6), 4)], w_moc=.35, wtop=(t(elipsa(1.6, 98.1, 1.0, 1.1)), 9))
    for s in (1, -1):                            # zwieracz zewnętrzny odbytu
        g = t(K_([(s*x, y) for x, y in [(.62, 88.2), (1.35, 87.7), (1.62, 86.6), (1.4, 85.5), (.75, 85.1), (.55, 86.4)]])); K['zw%d' % s] = g
        P.bryla(g, 'miesien', r=10, wlokna=[bb((s*(.65+j*.09), 87.9-j*.05), (s*(.75+j*.1), 86.6), (s*(.68+j*.08), 85.3+j*.05)) for j in range(9)], w_moc=.9, kontur=1.3, cien=(3, 5, 5, .3))
    x, y = B((0, 85.5)); P.bryla(affinity.scale(Point(x, y).buffer(1, 24), 15, 5), ('#6b352d', '#9a5a4e', '#c98c7e', '#6b352d'), r=5, wyp=-.6, kontur=1)
    # dwunastnica i głowa trzustki
    K['dwu'] = t(S_(DWU, DR)); K['dwg'] = t(S_(DWU[:4], DR[:4])); c = krzywa(bb(*DWU), 3); wl = [[(c[j][0]+dx*(c[j+3][1]-c[j][1])/9, c[j][1]-dx*(c[j+3][0]-c[j][0])/9) for dx in (-28, -11, 11, 28)] for j in range(0, len(c)-4, 2)]
    P.bryla(K['dwu'], P_DWUN, r=1.0*k, wlokna=wl, w_moc=.32, plamy=1.2, kontur=1.7, cien=(5, 9, 9, .36)); K['odz'] = swiatlo((-.72, 114.95), 0, .46, 1.1, P_DWUN); swiatlo((4.28, 110.66), -28, .44, 1.02, P_DWUN)
    P.plama(t(elipsa(-1.75, 114.9, .16, 1.15)), '#fbe5d8', .5, 2.4)                                                # odźwiernik
    K['glo'] = t(K_(GLO).difference(S_(DWU[:4], [1.0, 1.05, 1.08, 1.0]))); zrazy(P, K['glo'], r=16, gest=9.5, cien=(4, 8, 8, .36))
    # wątroba uniesiona
    W_ = lambda q: ksztalt([L(p) for p in q], 3); K['wat'] = W_(KON); K['wne'] = W_(WNE).intersection(K['wat'])
    b = lambda x, y, sx, sy, kt_, w: ('b', *L((x, y)), sx*1.25, sy*1.25, kt_, w); l = lambda q, sz, w: ('l', [L(p) for p in q], sz, w)
    rel = [b(84, 170, 36, 40, 0, 10), b(212, 128, 18, 30, 0, 6), b(300, 122, 26, 16, 10, 7), l([(166, 90), (169, 120), (174, 152), (182, 178)], 30, -7), l([(249, 104), (248, 140), (248, 176), (250, 196), (246, 224), (230, 250), (200, 270)], 15, -9), l([(178, 196), (214, 196), (250, 194)], 32, -11), l([(182, 250), (184, 300)], 30, -8), b(202, 238, 18, 12, 0, 7)]
    rzezba(P, K['wat'], rel, P_WATR, H0=54, moc=1.1, cien=(7, 12, 12, .40), kontur=2.0)
    P.bryla(W_(TYLN).intersection(K['wat']), ('#8f5247', '#c98f7e', '#eabfae', '#6d332b'), r=14, wyp=.3, op=.6, kontur=0, faktura=1.2, ziarno=5, wtop=(W_(RYN).buffer(6), 8))
    P.dolek(K['wne'], .6, 6, '#35120d'); P.dolek(W_(RYN).intersection(K['wat']), .55, 6, '#35120d')
    P.bryla(W_(OGO), P_WATR, r=17, plamy=1.1, kontur=1.6, cien=(3, 6, 6, .34)); K['ogo'] = W_(OGO)
    P.bryla(szereg([L(p) for p in [(247, 202), (245, 224), (237, 243), (221, 259), (202, 270)]], [5.4, 5, 4.6, 4.2, 3.6]), 'sciegno', r=5, kontur=1.1, cien=(2, 3, 3, .35))       # więzadło żylne
    ob = [(247, 57), (249, 80), (248.5, 110), (248, 140), (248.5, 166), (249.5, 182)]; K['obl'] = szereg([L(p) for p in ob], [6.6, 6.6, 6.4, 6.2, 6, 5]); P.bryla(K['obl'], 'sciegno', r=6, kontur=1.2, cien=(3, 5, 4, .4), wlokna=[[(L(p)[0]+d, L(p)[1]) for p in ob] for d in (-4, -1.5, 1, 3.5)], w_moc=.6)
    x, y = L((247, 57)); P.bryla(affinity.scale(Point(x, y).buffer(1, 20), 6.6, 3), ('#a58a55', '#e8d7ae', '#fffbe8', '#6f5636'), r=3, wyp=.4, kontur=1)
    pg = szereg([L(p) for p in PECH], [13, 18.5, 19, 16.5, 11, 5.5]); K['pech'] = pg; P.bryla(pg, P_ZOLC, r=17, plamy=1.2, kontur=1.7, cien=(4, 7, 7, .42))
    # przełyk, wpust i dno żołądka (reszta żołądka wycięta)
    zo = K_(DNO); K['zol'] = t(G_(zo.union(S_(PRZ, [.78, .82, .92, 1.15])), .45)); cx, cy = B(CIE[:2]); ce = affinity.rotate(affinity.scale(Point(cx, cy).buffer(1, 40), CIE[2]*k, CIE[3]*k), -CIE[4]); K['zol'] = K['zol'].union(ce)
    bz = lambda x, y, sx, sy, kt_, w: ('b', *B((x, y)), sx*k, sy*k, kt_, w)
    rzezba(P, K['zol'], [bz(8.6, 123.4, 1.6, 1.2, 0, 8), ('l', bb((5.3, 122.3), (5.9, 123.0), (6.5, 123.9)), 13, -4)], ('#a0584b', '#dc9f8d', '#f8d9cb', '#743c31'), H0=60, moc=1.05, cien=(8, 13, 13, .40), kontur=2.0)
    P.bryla(ce, ('#b98478', '#f0cfc1', '#fdece4', P_ZOL[3]), r=7, wyp=.6, kontur=1.5); wn = affinity.scale(ce, .91, .74); P.bryla(wn, ('#8a4a3e', '#c98778', '#eab8a8', '#6b352d'), r=13, wyp=-.7, kontur=1.0)
    for a in np.linspace(-.8, .8, 11): P.kreska([(cx+a*CIE[2]*k*.98, cy-CIE[3]*k*.62*math.sqrt(max(0, 1-a*a))-a*2), (cx+a*CIE[2]*k*.86+2, cy), (cx+a*CIE[2]*k*.8, cy+CIE[3]*k*.5*math.sqrt(max(0, 1-a*a)))], '#7c463b', 3.4, .38)
    x, y = B((3.55, 128.85)); e = affinity.scale(Point(x, y).buffer(1, 24), .76*k, 7); P.bryla(e, ('#b98478', '#f0cfc1', '#fdece4', P_ZOL[3]), r=4, wyp=.5, kontur=1.3); P.bryla(affinity.scale(e, .55, .5), ('#5e2b26', '#8a4840', '#b97a6e', '#5e2b26'), r=4, wyp=-.6, kontur=.8)
    for q, r1, r2 in ((pkt(S_([(3.6, 127.4), (3.8, 125.4), (4.1, 123.4)], 1.5), B), 13, .34), (t(elipsa(0, 89.4, 2.1, 3.4)), 15, .34)): P.plama(q, '#f4c437', r2, r1)      # miejsca zespoleń
    # ================= ujęcie 2: przednia ściana brzucha
    czysto = None if P.sucho else P.im.copy()
    tu = lambda g: pkt(g, U); ob = [q for q in TULOW_L if 88 < q[1] < 143 and q[0] > 0]; pol = [(0, 143), (13, 143), (15.9, 137.5), (16.4, 133), (16.3, 129.5)]+[q for q in ob if q[1] < 129][:8]+[(0, 88)]
    tl = K_(symetr(pol)); K['tul'] = tu(tl)
    rel = [('l', uu((0, 131), (0, 122), (0, 114), (0, 108.6)), 9, -2.2), ('l', uu((0, 105), (0, 98)), 7, -1.4), ('b', *U((0, 107)), 7, 5, 0, -9), ('l', uu((0, 131.5), (3.5, 127.6), (7.8, 122.6), (11.5, 118.6), (14, 117.4)), 9, 3), ('l', uu((0, 131.5), (-3.5, 127.6), (-7.8, 122.6), (-11.5, 118.6), (-14, 117.4)), 9, 3),
           ('l', uu((-13.6, 104.4), (-9.6, 99.6), (-5.4, 95), (-2.6, 92.6)), 8, -3), ('l', uu((13.6, 104.4), (9.6, 99.6), (5.4, 95), (2.6, 92.6)), 8, -3), ('b', *U((-7.6, 134.2)), 34, 18, 0, 4), ('b', *U((7.6, 134.2)), 34, 18, 0, 4)]
    rzezba(P, K['tul'], rel, 'skora', H0=46, moc=.9, kontur=1.7, cien=(5, 9, 11, .22))
    P.plama(tu(elipsa(0, 107, 3.2, 3.0)), '#f4c437', .42, 13)
    # okno po lewej stronie ciała: skóra i przednia blaszka pochewki usunięte, m. prosty wycięty
    ok = K_([(.9, 130.4), (3.6, 128.4), (6.9, 124.4), (7.6, 119), (7.7, 111), (7.0, 103), (5.0, 97.2), (2.0, 94.6), (.9, 95.2), (.75, 105.2), (1.7, 107), (.8, 108.8)]); K['okno'] = tu(ok)
    P.bryla(K['okno'].buffer(2.6), ('#c99a55', '#f3dca0', '#fff3cf', '#8e6a34'), r=4, kontur=1.2, faktura=1.2, ziarno=3); P.bryla(K['okno'], ('#b7a78a', '#e6d9bf', '#fbf4e2', '#8f7d5e'), r=9, wyp=-.5, kontur=1.0, wlokna=[uu((x, y), (x+2.4, y-.3)) for x, y in [(rnd.uniform(.9, 5.5), rnd.uniform(96, 129)) for _ in range(150)]], w_moc=.5)
    K['mpg'] = P.miesien(uu((1.2, 130.2), (1.2, 127), (1.2, 124.4)), uu((3.6, 128.3), (6.4, 124.8), (7.0, 122.6)), n=20, w_moc=.9, cien=(3, 5, 5, .35)).intersection(K['okno']); K['mpd'] = P.miesien(uu((1.1, 100.4), (1.1, 97.4), (1.2, 95.2)), uu((6.2, 101.3), (5.0, 97.4), (2.4, 94.9)), n=20, w_moc=.9, cien=(3, 5, 5, .35)).intersection(K['okno'])
    # zarys wątroby prześwieca pod łukiem żebrowym
    wo = K_([(-14.4, 119.6), (-14.6, 124), (-13, 127.6), (-8, 129.0), (-2, 128.2), (3.4, 126.6), (5.6, 125.4), (4.2, 123.8), (1.2, 121.9), (-3.4, 119.6), (-8.6, 117.6), (-12.6, 117.0)]); K['wat2'] = tu(wo); P.plama(K['wat2'].difference(K['okno']), '#8a3f33', .20, 2.2)
    K['pep'] = tu(elipsa(0, 107, .95, .75)); P.bryla(K['pep'], 'skora', r=6, wyp=-.9, kontur=1.1); P.kreska(uu((-.5, 107.05), (0, 106.75), (.5, 107.05)), '#8b5a42', 1.6, .7)
    if not P.sucho:                                 # tułów miękko znika u góry i u dołu
        Y = np.arange(P.H, dtype=np.float32)[:, None]/P.sk; X = np.arange(P.W, dtype=np.float32)[None, :]/P.sk; y0, y1 = U((0, 135.6))[1], U((0, 93.4))[1]
        m = np.maximum(1-_smo(Y, y0-6, y0+34), _smo(Y, y1-26, y1+4)); P.im[:] = P.im*(1-m[..., None])+czysto*m[..., None]
    P.zapisz('wrotna')
def naczynia():
    T = Tablica('wrotna', 'Żyła wrotna', H, 'brzuch', 'v. portae', 'jama brzuszna od przodu; wątroba uniesiona', uklad='z')
    T.widok('uklad', 'Układ żyły wrotnej', 205, 0, 795, 1200, 'od przodu; część żołądka, trzustki i jelit usunięta; jaśniejsze: układ żył głównych', (4, 52, 'l'))
    T.widok('pepek', 'Zespolenia pępkowe', 0, 770, 360, 430, 'przednia ściana brzucha od przodu; po lewej stronie ciała okno w m. prostym', (4, 700, 'l'))
    Np = lambda i, q, r, **kw: T.zyla(i, q, r, **{**dict(z=6, w='uklad'), **kw}); N = lambda i, q, r, **kw: Np(i, bb(*q), r, **kw); TL = dict(tlo=True, z=3)
    wn = K['wat'].difference(K['wne'].buffer(5)).difference(ksztalt([L(p) for p in LP], 3).buffer(7)); l = lambda *q: [L(p) for p in q]
    # ---- układ żył głównych (jaśniejszy)
    gd = N('z-glowna-dolna', ((-1.35, 104.2), (-1.6, 106), (-1.95, 109), (-2.6, 112.8), (-3.9, 115.6), (-5.05, 116.9), (-5.45, 118.7)), [25, 26, 26, 26, 26, 25, 25], koniec='przeciety', pod=[K['dwu'], K['glo']], **TL)
    for s in (1, -1):
        bw = N('z-biodrowa-wspolna' if s > 0 else 'z-biodrowa-wspolna-prawa', ((s*4.2, 100.3), (3.0, 102.0), (1.1, 103.5), (-1.35, 104.4)) if s > 0 else ((-4.4, 100.3), (-3.6, 102.0), (-2.2, 103.5), (-1.4, 104.5)), (14, 17), do=gd, pod=[K['okw']], **TL)
        N('z-biodrowa-zewnetrzna', ((s*7.4, 96.2), (s*6.0, 98.2), (s*4.3, 100.2)), (12, 13), do=bw, poczatek='przeciety', pod=[K['okz'], K['odb']], **TL)
        wi = N('z-biodrowa-wewnetrzna', ((s*4.68, 93.1), (s*4.6, 95.4), (s*4.35, 98.4), (s*4.2, 100.2)), (7, 11.5), do=bw, pod=[K['okz'], K['odb']], **TL)
        sr = N('z-sromowa-wewnetrzna', ((s*3.0, 86.4), (s*4.3, 87.6), (s*5.4, 89.6), (s*5.4, 91.6), (s*4.7, 93.4)), (3.4, 5), do=wi, **TL)
        K['wi%d' % s], K['sr%d' % s] = wi, sr
    # ---- pień ż. wrotnej i jej korzenie
    wr = Np('z-wrotna', bb((.35, 113.2), (.1, 114.4), (-.55, 115.6))+[(521, 330), (492, 283), (474, 249), (468, 227)], [20, 20.5, 21, 21, 21, 20.5, 19], koniec='laczy', pod=[K['dwg'], K['odz']])
    km = N('z-krezkowa-gorna', ((-5.0, 102.15), (-3.3, 102.9), (-1.6, 104.4), (-.55, 106.6), (-.25, 108.8), (.05, 111), (.35, 113.2)), [5, 7.5, 10.5, 13, 14.5, 15.5, 16.5], do=wr, z=6)
    sl = N('z-sledzionowa', ((11.9, 118.0), (10.4, 117.75), (8.2, 117.05), (6.0, 116.15), (4.0, 115.1), (2.0, 114.15), (.3, 113.4)), [9, 10.5, 11.5, 12, 12.5, 13, 13.5], do=wr, pod=[K['ogn'], K['pow']])
    for j, q in enumerate((((12.75, 121.7), (12.4, 120.2), (11.8, 118.6), (11.2, 117.95)), ((13.0, 119.5), (12.5, 118.9), (11.9, 118.0)), ((13.1, 117.6), (12.6, 117.7), (11.9, 118.0)), ((12.75, 115.4), (12.5, 116.4), (11.9, 117.4), (11.3, 117.95)))): K['s%d' % j] = N('z-sledzionowa', q, (4.4, 6.4), do=sl, pod=[K['ogn']])
    for q in (((9.6, 124.0), (10.9, 123.4), (12.0, 122.2), (12.55, 120.9)), ((10.4, 122.6), (11.3, 122.0), (12.2, 121.1), (12.4, 120.2))): a = N('z-zoladkowe-krotkie', q, (2, 3.4), do=K['s0'], p=1); T.galazki(a, 2, 15, od=.05, do=.45, seed=3)
    # ż. krezkowa dolna
    kd = N('z-krezkowa-dolna', ((1.95, 101.4), (2.35, 103.2), (3.3, 105.8), (4.7, 108.2), (5.75, 110.4), (5.75, 112.3), (4.9, 113.8), (3.6, 114.75)), [7, 7.6, 8, 8.6, 9, 9.2, 9.4, 9.6], do=sl)
    og = N('z-odbytnicza-gorna', ((.45, 96.6), (1.2, 98.6), (1.95, 101.4)), (5.6, 7), do=kd, pod=[K['odb'], K['okz']])
    lc = N('z-okreznicza-lewa', ((8.9, 109.6), (7.4, 109.3), (5.9, 108.6), (4.6, 108.1)), (4.8, 6.2), do=kd)
    for q in (((9.75, 114.0), (9.35, 112.4), (8.9, 110.9), (8.3, 109.55)), ((9.6, 105.4), (9.3, 107.0), (8.8, 108.4), (8.1, 109.5))): a = N('z-okreznicza-lewa', q, (2.6, 4.2), do=lc)
    for q in (((9.4, 103.2), (7.6, 104.0), (5.2, 104.9), (2.95, 104.9)), ((6.6, 99.0), (5.3, 100.6), (3.6, 101.8), (2.05, 101.9))): a = N('z-esicze', q, (3.2, 5), do=kd); T.galazki(a, 2, 24, od=.02, do=.4, seed=5, p=2)
    # dopływy ż. krezkowej górnej
    for j, q in enumerate((((3.1, 112.1), (2.0, 111.7), (.15, 111.6)), ((2.75, 109.3), (1.7, 109.5), (-.1, 109.9)), ((1.75, 103.9), (1.15, 105.2), (-.3, 107.6)), ((.9, 102.4), (.3, 103.9), (-.65, 106.3)), ((-1.0, 101.4), (-1.1, 102.8), (-1.35, 104.75)), ((-3.0, 100.7), (-2.9, 101.8), (-2.75, 103.2)))): N('z-jelita-czczego-i-kretego', q, (5, 6.6), do=km, poczatek='przeciety')
    rc = N('z-okreznicza-prawa', ((-7.6, 108.6), (-5.6, 108.3), (-3.2, 107.9), (-.35, 108.3)), (4.6, 6.2), do=km)
    for q in (((-8.0, 111.0), (-7.4, 110.0), (-6.4, 108.5)), ((-8.1, 105.9), (-7.6, 107.2), (-6.6, 108.4))): N('z-okreznicza-prawa', q, (2.4, 3.8), do=rc)
    ic = N('z-kretniczo-okreznicza', ((-7.5, 103.6), (-5.6, 104.4), (-3.4, 105.3), (-.85, 105.9)), (4.6, 6.6), do=km); N('z-kretniczo-okreznicza', ((-8.2, 105.2), (-7.4, 104.6), (-6.3, 104.15)), (2.4, 3.6), do=ic)
    N('z-wyrostka-robaczkowego', ((-7.3, 99.3), (-6.5, 100.0), (-5.6, 101.2), (-5.0, 103.0), (-4.6, 104.8)), (1.8, 3.2), do=ic, pod=[K['kret']])
    N('z-okreznicza-srodkowa', ((-2.7, 109.9), (-1.6, 110.6), (.05, 111.0)), (6, 6.4), do=km, poczatek='przeciety')
    # ---- gałęzie boczne pnia
    zl = N('z-zoladkowa-lewa', ((4.35, 120.6), (3.95, 121.7), (3.45, 122.3), (2.75, 121.6), (2.35, 119.8), (1.75, 117.6), (1.0, 115.6), (.2, 114.3)), [4.6, 6, 6.6, 7, 7.2, 7.4, 7.6, 7.8], do=wr, poczatek='przeciety')
    e1 = N('z-zoladkowa-lewa', ((3.85, 126.4), (3.7, 125.3), (3.95, 124.2), (3.7, 123.1), (3.45, 122.3)), (3.2, 4.6), do=zl, z=7); e2 = N('z-zoladkowa-lewa', ((4.35, 125.2), (4.4, 124.2), (4.2, 123.2), (3.8, 122.1)), (2.8, 4.2), do=zl, z=7)
    N('z-zoladkowa-lewa', ((6.2, 123.5), (5.4, 122.9), (4.6, 122.3), (3.85, 121.9)), (2, 3.6), do=zl)
    for q in (((3.75, 125.7), (3.3, 126.6), (3.35, 127.6), (2.75, 128.9)), ((4.05, 125.2), (4.2, 126.6), (4.0, 127.6), (4.55, 129.0))): N('z-przelykowe', q, (3.2, 5), zp=e1 if q[0][0] < 4 else e2, z=7, tlo=True)
    N('z-zoladkowa-prawa', ((.95, 117.35), (.1, 117.45), (-.75, 117.2), (-1.35, 116.9)), (4.4, 5), do=wr, poczatek='przeciety'); N('z-przedodzwiernikowa', ((-1.72, 113.95), (-1.8, 115.0), (-1.75, 116.2), (-1.55, 117.1)), (2.6, 3.8), do=wr)
    N('z-tdg-tylna', ((-3.9, 109.6), (-3.9, 111.4), (-2.9, 113.0), (-1.5, 114.4), (-.75, 115.9)), (3.2, 4.4), do=wr, z=5, g=1, pod=[K['glo'], K['dwu']])
    # ---- gałęzie końcowe
    gp = Np('z-wrotna--g-prawa', l((86, 176), (118, 190), (150, 198), (182, 199), (214, 197)), [5, 8, 11.5, 14, 15.5], do=wr, poczatek='cienki', pod=wn)
    gl = Np('z-wrotna--g-lewa', l((249, 146), (249.5, 166), (246, 184), (232, 194), (214, 197)), [6, 8.6, 11, 13, 14], do=wr, pod=wn)
    for q, r in ((((58, 142), (76, 156), (98, 182)), (2, 5)), (((112, 128), (118, 156), (136, 195)), (2.4, 5.6)), (((70, 214), (96, 212), (128, 193)), (2.4, 5.6)), (((112, 248), (128, 226), (152, 199)), (2.4, 5.4)), (((90, 118), (98, 140), (117, 150)), (1.4, 2.8)), (((74, 238), (96, 230), (113, 211)), (1.4, 2.6))):
        a = Np('z-wrotna--g-prawa', l(*q), r, do='z-wrotna--g-prawa', pod=wn)
    for q, r in ((((306, 112), (280, 126), (249, 152)), (2.2, 5)), (((318, 146), (286, 160), (249, 168)), (2.2, 5.2)), (((282, 184), (270, 180), (247, 181)), (2, 4)), (((208, 112), (222, 134), (249, 158)), (2, 4.4)), (((204, 158), (222, 166), (249, 172)), (1.8, 3.8))):
        Np('z-wrotna--g-lewa', l(*q), r, do=gl, pod=wn)
    Np('z-wrotna', l((200, 246), (208, 236), (229, 231)), (1.8, 4), do=wr, p=2); Np('z-wrotna', l((186, 222), (204, 225), (224, 221)), (1.6, 3.6), do=wr, p=2)
    pc = Np('z-pecherzykowa', l((181, 100), (187, 130), (190, 160), (193, 180), (196, 197)), (1.8, 4), do=gp); T.galazki(pc, 3, 18, od=.05, do=.6, strona=1, seed=2, p=2)
    for d in (-5.2, 5.2): Np('z-przypepkowe', l((248+d, 60), (249+d, 90), (248.5+d, 120), (249, 148)), (2.2, 3), do=gl, z=8)
    # ---- zespolenia odbytnicze
    gal = {s: N('z-odbytnicza-gorna', ((s*.75, 91.8), (s*1.1, 93.2), (s*1.05, 94.6), (.1+s*.4, 95.6), (.45, 96.6)), (3.4, 5), do=og, pod=[t_ for t_ in [K['odb'].intersection(box(0, 0, 1000, B((0, 94.9))[1]))]]) for s in (1, -1)}
    pl = pkt(K_([(-.95, 92.4), (.95, 92.4), (1.2, 90.8), (.95, 89.0), (.8, 87.6), (.62, 86.5), (-.62, 86.5), (-.8, 87.6), (-.95, 89.0), (-1.2, 90.8)]), B)
    T.splot('z-splot-odbytniczy', pl, r=1.5, oczko=12.5, do=gal[1], ujscie=B((.75, 91.8)), w='uklad', z=6, seed=4)
    for s in (1, -1):
        N('z-odbytnicze-srodkowe', ((s*.85, 90.4), (s*2.0, 90.9), (s*3.3, 92.4), (s*4.7, 93.0)), (3, 4.6), do=K['wi%d' % s], tlo=True, z=3); N('z-odbytnicze-dolne', ((s*.7, 87.0), (s*1.6, 86.7), (s*2.4, 86.2), (s*3.1, 86.5)), (2.6, 3.8), do=K['sr%d' % s], tlo=True, z=3)
    # ================= zespolenia pępkowe
    M = lambda i, q, r, **kw: T.zyla(i, uu(*q), r, **{**dict(z=6, w='pepek', koniec='przeciety', tlo=not i.startswith('z-przyp')), **kw}); sk = [K['mpg'], K['mpd']]
    np_ = M('z-nabrzuszna-powierzchowna', ((-1.5, 105.4), (-3.0, 102.2), (-4.9, 98.4), (-6.3, 95.0)), (2.8, 4.8)); pn = M('z-piersiowo-nabrzuszne', ((-1.8, 108.4), (-5.2, 111.2), (-9.6, 116.6), (-12.4, 123.4), (-13.6, 130.6)), (2.8, 5)); M('z-piersiowo-nabrzuszne', ((-4.2, 104.6), (-6.4, 107.8), (-9.2, 113.2), (-10.6, 118.6)), (1.8, 3), do=pn, koniec=None)
    ng = M('z-nabrzuszne-gorne', ((4.2, 110.0), (3.9, 114.4), (3.5, 119.4), (3.0, 124.6), (2.3, 129.0)), (3.2, 5), pod=sk); nd = M('z-nabrzuszna-dolna', ((4.2, 110.0), (4.3, 106.4), (4.4, 102.6), (4.9, 98.6), (5.0, 97.6)), (3.2, 5.2), zp=ng, pod=sk)
    for q, o in ((((5.9, 116.6), (5.0, 115.6), (3.85, 115.2)), ng), (((1.9, 118.6), (2.6, 119.2), (3.45, 119.8)), ng), (((6.2, 106.6), (5.4, 105.4), (4.35, 104.8)), nd), (((2.0, 102.2), (3.0, 102.6), (4.4, 102.4)), nd)): M(o['id'], q, (1.4, 2.6), do=o, koniec=None, pod=sk)
    pp = [M('z-przypepkowe', ((s*.35, 107.6), (s*.5, 112), (-.4+s*.45, 117.4), (-1.9+s*.35, 121.2), (-3.9, 122.9)), (2.2, 3.4), koniec='cienki', zakryte=[(.05, 1)], z=5) for s in (1, -1)]
    PZ = [((-3.4, 109.6), (-1.6, 108.2)), ((-3.6, 106.4), (-1.9, 106.8)), ((-1.9, 103.6), (-1.0, 105.6)), ((-2.3, 111.3), (-1.0, 109.0)), ((.3, 103.8), (.15, 105.4))]
    for a, b in PZ: M('z-przypepkowe', (a, b, (b[0]*.35, 107+(b[1]-107)*.35)), (1.6, 2.6), koniec='cienki')
    M('z-przypepkowe', ((-1.5, 105.4), (-.9, 106.0), (-.4, 106.6)), (2.4, 2.6), zp=np_, koniec='cienki'); M('z-przypepkowe', ((-1.8, 108.4), (-1.1, 107.9), (-.4, 107.4)), (2.4, 2.6), zp=pn, koniec='cienki')
    M('z-przypepkowe', ((4.2, 110.0), (2.8, 109.0), (1.5, 108.0), (.5, 107.3)), (2.2, 2.6), zp=ng, koniec='cienki'); M('z-przypepkowe', ((4.35, 105.6), (2.9, 105.9), (1.6, 106.3), (.5, 106.8)), (2.0, 2.6), zp=nd, koniec='cienki')
    # ---- podpisy
    p = lambda i, x, y, kk, c, pr=1, w='uklad', **kw: T.podpis(i, x, y, kk, c if w == 'L' else (U if w == 'pepek' else B)(c), pr, w='uklad' if w == 'L' else w, **kw)
    p('z-wrotna', 215, 455, 'p', (495, 288), 1, 'L'); p('z-krezkowa-gorna', 215, 560, 'p', (-.4, 107.8)); p('z-sledzionowa', 950, 440, 'l', (4.6, 115.4)); p('z-krezkowa-dolna', 950, 535, 'l', (5.8, 111.6)); p('z-wrotna--g-prawa', 215, 205, 'p', L((150, 198)), 1, 'L'); p('z-wrotna--g-lewa', 215, 132, 'p', L((249, 172)), 1, 'L')
    p('z-zoladkowa-lewa', 950, 150, 'l', (2.5, 120.6)); p('z-przelykowe', 950, 60, 'l', (4.3, 128.2)); p('z-przypepkowe', 440, 26, 'p', L((243.4, 70)), 1, 'L'); p('z-pecherzykowa', 215, 275, 'p', L((188, 140)), 1, 'L')
    p('z-odbytnicza-gorna', 745, 940, 'l', (1.1, 93.6)); p('z-odbytnicze-srodkowe', 760, 1000, 'l', (3.3, 92.4)); p('z-odbytnicze-dolne', 760, 1140, 'l', (2.2, 86.35)); p('z-splot-odbytniczy', 760, 1070, 'l', (.8, 89.4), 1)
    p('z-glowna-dolna', 215, 345, 'p', (-4.9, 116.75), 1); p('z-okreznicza-lewa', 950, 630, 'l', (7.4, 109.3), 2); p('z-esicze', 950, 720, 'l', (7.0, 104.2), 2); p('z-okreznicza-prawa', 270, 500, 'p', (-5.6, 108.3), 2); p('z-kretniczo-okreznicza', 270, 620, 'p', (-5.4, 104.5), 2)
    p('z-okreznicza-srodkowa', 380, 440, 's', (-2.0, 110.4), 3); p('z-wyrostka-robaczkowego', 420, 800, 'l', (-5.8, 100.9), 3); p('z-jelita-czczego-i-kretego', 600, 700, 'l', (2.0, 104.9), 2); p('z-zoladkowa-prawa', 640, 300, 'l', (.4, 117.45), 2); p('z-przedodzwiernikowa', 380, 330, 'p', (-1.77, 115.4), 2); p('z-tdg-tylna', 400, 480, 'p', (-3.9, 111), 3)
    p('z-zoladkowe-krotkie', 950, 235, 'l', (11.4, 122.8), 2); p('z-biodrowa-wspolna', 700, 800, 'l', (2.4, 102.6), 2); p('z-biodrowa-wewnetrzna', 700, 850, 'l', (4.55, 96.2), 2); p('z-sromowa-wewnetrzna', 740, 1000, 'l', (5.4, 90.4), 2)
    q = lambda i, x, y, kk, c, pr=1: p(i, x, y, kk, c, pr, 'pepek')
    q('z-przypepkowe', 20, 940, 'p', (-2.9, 109.25)); q('z-nabrzuszna-powierzchowna', 20, 1028, 'p', (-3.4, 101.4)); q('z-piersiowo-nabrzuszne', 20, 880, 'p', (-12.4, 123.4)); q('z-nabrzuszne-gorne', 350, 850, 'l', (3.6, 118)); q('z-nabrzuszna-dolna', 350, 1085, 'l', (4.45, 101.6))
    t = lambda n, x, y, kk, c, la=None, pr=2: T.napis_tla(n, x, y, kk, c, la, pr)
    t('wątroba (powierzchnia trzewna)', 330, 150, 's', None, 'hepar'); t('więzadło obłe wątroby', 560, 40, 'l', L((249, 66)), 'lig. teres hepatis'); t('pęcherzyk żółciowy', 330, 70, 'p', L((166, 92)), 'vesica fellea'); t('płat ogoniasty', 330, 330, 'p', L((205, 248)), 'lobus caudatus', 3)
    t('przełyk', 720, 60, 'l', B((4.0, 126.2)), 'oesophagus'); t('dno żołądka', 800, 170, 's', None, 'fundus gastricus'); t('śledziona', 950, 330, 'l', B((14.2, 117.4)), 'lien'); t('ogon trzustki', 760, 410, 's', B((8, 116.4)), 'cauda pancreatis'); t('głowa trzustki', 330, 460, 'p', B((-3, 111.6)), 'caput pancreatis'); t('dwunastnica', 330, 400, 'p', B((-5.6, 112)), 'duodenum')
    t('okrężnica wstępująca', 270, 560, 'p', B((-9.4, 107)), 'colon ascendens'); t('okrężnica zstępująca', 950, 585, 'l', B((11, 108)), 'colon descendens'); t('okrężnica esowata', 880, 850, 'l', B((6.4, 97)), 'colon sigmoideum'); t('odbytnica', 480, 1000, 'p', B((-.9, 92.8)), 'rectum'); t('m. dźwigacz odbytu', 420, 1010, 'p', B((-3.6, 90.2)), 'm. levator ani', 3); t('aorta', 640, 480, 'l', B((1.2, 111)), None, 3)
    t('pępek', 150, 1100, 's', U((0, 106.6)), 'umbilicus'); t('m. prosty brzucha (wycięty)', 350, 915, 'l', U((4, 126)), 'm. rectus abdominis')
    T.przejscie('nieparzyste', 'z-przelykowe', 745, 20, 'g', 'Żyły nieparzyste'); T.przejscie('pien-trzewny', 'z-sledzionowa', 990, 300, 'p', 'Żołądek'); T.przejscie('krezkowe', 'z-krezkowa-gorna', 945, 665, 'p', 'Żyły krezkowe'); T.przejscie('miednica-meska', 'z-biodrowa-wewnetrzna', 405, 925, 'd', 'Miednica'); T.przejscie('aorta-brzuszna', 'z-glowna-dolna', 118, 392, 'l', 'Ż. główna dolna')
    return T
if __name__ == '__main__':
    import atlaslib; _d0 = atlaslib._d; atlaslib._d = lambda g, tol=.14: _d0(g, tol*1.5)      # lżejszy plik
    podklad(); naczynia().zapisz()
