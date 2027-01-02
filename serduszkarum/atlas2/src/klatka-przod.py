#!/usr/bin/env python3
"""Tablica 4 „klatka-przod”: przednia ściana klatki piersiowej i brzucha OD ŚRODKA (patrzymy od tyłu; lewa strona ciała po lewej stronie rysunku).
Lewa strona ciała: m. poprzeczny klatki i tylna blaszka pochewki m. prostego usunięte; prawa: zachowane. Fakty: Bochenek t. V, s. 310–312."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T8_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; U = 29.5; ROZC = ('#a88c74', '#e3ccb6', '#faeee0', '#8a6c54'); CHR = ('#96a5a2', '#dbe2da', '#fafcf6', '#64766f')
T = uklad(500, 150, U, 0, lustro=True)        # cm: x+ = lewa strona ciała (na rysunku w LEWO), y w dół od wcięcia szyjnego
K = {}
# (chrząstka od mostka, żebro do cięcia)
Z = {1: ([(2.3, 1.9), (3.6, 1.75), (4.7, 1.2)], [(4.7, 1.2), (6.2, .2), (7.4, -1.0), (8.1, -2.0)]),
     2: ([(1.7, 5.0), (3.3, 4.95), (5.2, 4.5)], [(5.2, 4.5), (7.2, 3.5), (8.9, 2.2), (10.1, .9)]),
     3: ([(1.7, 7.5), (3.6, 7.75), (5.8, 7.5)], [(5.8, 7.5), (8.2, 6.7), (10.2, 5.4), (11.6, 4.0)]),
     4: ([(1.9, 9.7), (4.0, 10.3), (6.4, 10.5)], [(6.4, 10.5), (8.9, 9.9), (11.1, 8.5), (12.6, 6.9)]),
     5: ([(2.0, 11.7), (4.2, 12.7), (6.9, 13.5)], [(6.9, 13.5), (9.6, 13.0), (11.9, 11.6), (13.3, 10.0)]),
     6: ([(1.8, 13.5), (3.6, 14.7), (5.6, 15.9), (7.6, 16.6)], [(7.6, 16.6), (10.2, 16.2), (12.4, 14.9), (13.8, 13.3)]),
     7: ([(1.3, 15.1), (2.6, 16.8), (4.6, 18.6), (6.8, 19.7), (8.6, 19.9)], [(8.6, 19.9), (10.9, 19.4), (12.9, 18.1), (14.1, 16.7)]),
     8: ([(4.9, 18.9), (6.3, 20.9), (8.0, 22.4), (9.6, 23.0)], [(9.6, 23.0), (11.4, 22.7), (13.1, 21.6), (14.3, 20.2)]),
     9: ([(7.3, 21.9), (8.4, 23.9), (9.7, 25.2), (11.0, 25.8)], [(11.0, 25.8), (12.4, 25.5), (13.6, 24.7), (14.4, 23.8)]),
     10: ([(9.4, 25.0), (10.3, 26.9), (11.5, 28.0), (12.6, 28.4)], [(12.6, 28.4), (13.5, 28.2), (14.4, 27.5)])}
MOSTEK = [(0, .15), (1.4, -.25), (2.5, -.1), (2.95, .8), (2.6, 1.9), (2.0, 3.4), (1.75, 4.9), (1.6, 5.6), (1.75, 7.4), (1.95, 9.6), (2.15, 11.6), (2.0, 13.4), (1.35, 15.0), (0, 15.5)]
MIECZ = [(1.0, 14.9), (.95, 16.2), (.75, 17.4), (.3, 18.6), (-.35, 18.5), (-.75, 17.4), (-.95, 16.2), (-1.0, 14.9)]
BOK = [(8.6, -2.6), (10.5, .6), (11.9, 3.6), (12.9, 6.6), (13.6, 9.8), (14.1, 13.2), (14.4, 17), (14.6, 21), (14.6, 25), (14.45, 28.4), (14.2, 32), (14.1, 36.5)]
SCIANA = [(0, -.2), (2.4, -.5), (4.2, .4), (6.0, -.6), (7.6, -2.2)]
def obie(q): return ksztalt(q+odb(q)[::-1] if q[0][0] > .01 else q+odb(q)[::-1][:-1], .1)
LUK = [(1.0, 15.7), (2.2, 17.3), (4.2, 19.1), (5.6, 20.9), (7.4, 23.0), (8.9, 25.4), (10.0, 27.4), (11.4, 28.8), (12.8, 29.2), (14.6, 28.4)]        # łuk żebrowy (dolny brzeg)
PEPEK = (0, 33.0)

def zebro_g(i, zn):
    c, z = Z[i]; f = (lambda q: q) if zn > 0 else odb
    return (gt(T, szereg(f(c), [.52, .56, .62] if len(c) == 3 else [.5]+[.56]*(len(c)-2)+[.62], .1)), gt(T, szereg(f(z), [.64]+[.6]*(len(z)-2)+[.6], .1)))
def luki(zn):
    """Obszar przestrzeni międzyżebrowych (między żebrami) – do zasłaniania i włókien."""
    f = (lambda q: q) if zn > 0 else odb
    return gt(T, Polygon(f([(1.6, 1.0)]+[(4.5, .6)]+BOK[:10][0:0]+[(8.3, -2.4)]+BOK[1:10]+LUK[::-1]+[(1.2, 15)])).buffer(0))

def podklad():
    P = start(H, SZKIC, BEZ_TLA)
    f = lambda q, zn: q if zn > 0 else odb(q)
    # ---- ściana tułowia: skóra, tkanka podskórna, mięśnie
    obr = Polygon(krzywa(SCIANA, .1)+krzywa(BOK, .1)+[(-x, y) for x, y in (krzywa(SCIANA, .1)+krzywa(BOK, .1))[::-1]]).buffer(0)
    bk = [p for p in krzywa(BOK, .1) if p[1] > .4]
    pas_ = lambda d: unary_union([gt(T, Polygon([(zn*(x-.4), y) for x, y in bk]+[(zn*(x+d*min(1, .25+(y-.4)/2.6)), y-.1*min(1, y/3)) for x, y in bk][::-1]).buffer(0)) for zn in (1, -1)])
    sk = gladko(pas_(1.2), 3); P.cien(unary_union([sk, gt(T, obr)]), 9, 13, 14, .2); P.bryla(sk, SKORA3, r=9, wyp=.5, plamy=.5, kontur=1.6)
    P.bryla(pas_(.92), TLUSZCZ2, r=6, wyp=.5, faktura=1.5, ziarno=4.5, kontur=.8)
    wn = gt(T, obr.buffer(.22)); P.bryla(wn, MIES_G, r=9, wyp=.5, wlokna=smugi(wn, 80, 900, 50), w_moc=.8, kontur=1.2)
    # ---- brzuch
    brz = gt(T, ksztalt([(0, 15)]+LUK+[(14.35, 32), (14.2, 38), (0, 38)], .1).union(ksztalt([(0, 15)]+odb(LUK)+[(-14.35, 32), (-14.2, 38), (0, 38)], .1)))
    brz = gt(T, Polygon(LUK+[(14.35, 32), (14.2, 38), (-14.2, 38), (-14.35, 32)]+odb(LUK)[::-1]).buffer(0))
    P.bryla(brz, ROZC, r=30, wyp=.2, wlokna=smugi(brz, 0, 900, 90), w_moc=.55, kontur=.8)                        # rozcięgno / kresa biała
    for zn in (1, -1):          # m. poprzeczny brzucha – włókna poprzeczne
        gp = gt(T, Polygon(f(LUK[3:]+[(14.35, 32), (14.2, 38), (7.0, 38), (7.1, 33), (7.2, 29), (6.7, 25), (5.2, 21)], zn)).buffer(0))
        wl = []
        rnd = random.Random(8+zn)
        for _ in range(2300):
            y = rnd.uniform(19, 38); a = rnd.uniform(6.2, 13); b = a+rnd.uniform(.9, 3.0); wl.append(m(T, f([(a, y), ((a+b)/2, y-.05*(b-a)), (b, y-.13*(b-a))], zn)))
        P.bryla(gp, MIES, r=26, wyp=.45, wlokna=wl, w_moc=1., kontur=.9, plamy=.8)
        K['popb%d' % zn] = gp
        P.bryla(gp, ROZC, r=26, wyp=.4, wlokna=wl, w_moc=.9, kontur=0, wtop=(gt(T, Polygon(f([(7.6, 15), (7.7, 24), (8.0, 25.6), (7.8, 27), (8.3, 28.6), (8.1, 30), (8.6, 31.5), (8.35, 33), (8.8, 34.4), (8.6, 40), (20, 40), (20, 15)], zn))), 4))
    # lewa: m. prosty brzucha odsłonięty od tyłu
    pr = m(T, [(.55, 14), (.6, 20), (.45, 27), (.45, 33), (.4, 38)]), m(T, [(6.9, 14), (7.0, 20), (6.75, 27), (6.3, 33), (5.8, 38)])
    K['prosty'] = mies(P, pr[1], pr[0], sc=(0, 0), n=60, pasma=6, zaok=0, r=44, cien=(5, 5, 6, .34), w=1.)
    # brzeg odciętej tylnej blaszki pochewki
    for q in ([(7.0, 21.6), (7.15, 25), (6.95, 29), (6.6, 33), (6.1, 38)], [(.45, 18.6), (.42, 23), (.4, 28), (.42, 33), (.4, 38)]):
        P.bryla(gt(T, szereg(q, [.12, .2, .15, .22, .15], .1)), POWIEZ, r=3, cien=(2, 3, 3, .3), kontur=1.)
    # prawa: tylna blaszka pochewki zachowana
    bl = gt(T, Polygon(odb([(.35, 14), (6.8, 14), (7.3, 21), (7.2, 25), (7.0, 29), (6.7, 33), (6.2, 38), (.35, 38)])))
    P.bryla(bl, POWIEZ, r=48, wyp=.35, wlokna=smugi(bl, -3, 1500, 60), w_moc=1., kontur=.9, plamy=.8); K['blaszka'] = bl
    P.plama(gt(T, Polygon(odb([(.8, 19), (5.8, 20), (6.4, 26), (6.0, 38), (.8, 38)]))), '#b9695c', .20, 16)
    P.kreska(m(T, [(0, 18.6), (.03, 24), (0, 31.8)]), '#9c8c6c', 3.4, .6); P.kreska(m(T, [(0, 34), (.02, 38)]), '#9c8c6c', 3, .6)
    P.plama(gt(T, Point(*PEPEK).buffer(.55)), '#c9b492', .35, 8)                     # dołek pępkowy z blizną
    rnd = random.Random(2)
    for a in np.linspace(0, 6.28, 19)[:-1]:
        a += rnd.uniform(-.1, .1); l = rnd.uniform(.75, 1.25); P.kreska([T((.26*math.cos(a), 33+.24*math.sin(a))), T((l*.75*math.cos(a+.1), 33+l*math.sin(a+.1)))], '#8f7a58', 1.4, .2)
    P.dolek(gt(T, ksztalt([(-.34, 32.95), (-.05, 32.72), (.3, 32.86), (.36, 33.14), (.02, 33.3), (-.27, 33.22)], .05)), .5, 3.5)
    # ---- przestrzenie międzyżebrowe
    kl = gt(T, Polygon([(0, .6), (4.4, .3), (6.2, -.7), (8.1, -2.5)]+krzywa(BOK, .1)[8:300]+[(14.6, 28.4)]+krzywa(LUK, .1)[::-1]+[(0, 15)]).buffer(0)).union(gt(T, Polygon(odb([(0, .6), (4.4, .3), (6.2, -.7), (8.1, -2.5)]+[p for p in krzywa(BOK, .1) if p[1] < 28.4][8:]+[(14.6, 28.4)]+krzywa(LUK, .1)[::-1]+[(0, 15)])).buffer(0)))
    bokkl = Polygon([(0, -4)]+[p for p in krzywa(BOK, .1) if p[1] < 28.6]+[(14.6, 28.4)]+krzywa(LUK, .1)[::-1]+[(0, 15)]).buffer(0)
    kl = gt(T, bokkl.union(affinity.scale(bokkl, -1, 1, origin=(0, 0))).difference(box(-20, -9, 20, -2.8)).intersection(obr.buffer(.2)))
    wl = []; rnd = random.Random(4)
    for _ in range(7000):       # mm. międzyżebrowe wewnętrzne: od dolnego żebra ku górze i przyśrodkowo
        x = rnd.uniform(1.5, 14.5); y = rnd.uniform(-2, 28.5); l = rnd.uniform(.7, 1.5); s_ = rnd.choice((1, -1)); wl.append(m(T, [(s_*(x+l*.55), y+l*.8), (s_*x, y), (s_*(x-l*.5), y-l*.8)]))
    P.bryla(kl, MIES, r=36, wyp=.35, wlokna=wl, w_moc=1.05, kontur=1., cien=(3, 5, 6, .3), plamy=1.)
    K['miedzy'] = kl
    # ---- obojczyki (za rękojeścią, przycięte)
    for zn in (1, -1):
        kosc(P, ksztalt(f([(1.75, -.7), (2.5, -1.35), (4.0, -1.7), (6.0, -2.75), (8.3, -4.0), (8.8, -3.4), (7.4, -2.3), (5.4, -1.0), (3.9, -.2), (2.6, .15), (1.9, -.05)], zn), .1), T, 13)
        P.bryla(gt(T, ksztalt(f([(1.45, -.75), (1.85, -.8), (2.2, -.1), (2.05, .35), (1.6, .1)], zn), .1)), 'chrzastka', r=4, kontur=1.)
        gabka(P, gt(T, affinity.rotate(affinity.scale(Point(f([(8.55, -3.72)], zn)[0]).buffer(1), .3, .52), 28*zn)))
    # ---- żebra i chrząstki
    K['zeb'] = {}
    for zn in (1, -1):
        for i in range(10, 0, -1):
            c, z = zebro_g(i, zn)
            ca = szereg(m(T, f(Z[i][0]+Z[i][1][1:], zn)), [15.5]+[16.5]*(len(Z[i][0])-2)+[18.5]+[17.5]*(len(Z[i][1])-1)); a0, a1 = Z[i][0][-1], Z[i][1][1]
            d = math.hypot(a1[0]-a0[0], a1[1]-a0[1]); ux, uy = (a1[0]-a0[0])/d, (a1[1]-a0[1])/d; kw = Polygon(m(T, f([(a0[0]-uy*3, a0[1]+ux*3), (a0[0]+uy*.15, a0[1]-ux*.15), (a0[0]-uy*-3, a0[1]-ux*3), (a0[0]+uy*3+ux*14, a0[1]-ux*3+uy*14), (a0[0]-uy*3+ux*14, a0[1]+ux*3+uy*14)], zn))).buffer(0)
            P.bryla(ca, CHR, r=16, wyp=.95, cien=(3, 5, 5, .36), kontur=1.3, plamy=.8)
            P.bryla(ca, 'kosc', r=16, wtop=(gt(T, box(-20, -9, 20, 40)).difference(kw), 1.3), faktura=.3, ziarno=9, plamy=1.2, kontur=1.6)
            e, e0 = Z[i][1][-1], Z[i][1][-2]; kat = math.degrees(math.atan2(e[1]-e0[1], e[0]-e0[0]))
            gabka(P, gt(T, affinity.rotate(affinity.scale(Point(f([e], zn)[0]).buffer(1), .30, .60), kat*zn)), kora=2.4)
            K['zeb'][(i, zn)] = unary_union([c, z])
    # ---- mostek (powierzchnia tylna)
    ms = obie(MOSTEK); mi = ksztalt(MIECZ, .1)
    P.bryla(gt(T, mi), CHR, r=12, cien=(3, 5, 5, .3), kontur=1.3)
    kosc(P, ms, T, 22, faktura=.30); K['mostek'] = gt(T, ms)
    P.kreska(m(T, [(1.6, 5.05), (.6, 5.2), (-.6, 5.2), (-1.6, 5.05)]), '#6f5636', 2.4, .55)
    for y, w in ((7.6, 1.5), (9.8, 1.7), (11.9, 1.8)): P.kreska(m(T, [(w, y), (0, y+.12), (-w, y)]), '#7b6040', 1.8, .22)
    P.kreska(m(T, [(1.1, 15.1), (0, 15.55), (-1.1, 15.1)]), '#6f5636', 2.2, .5)
    # ---- m. poprzeczny klatki piersiowej – po prawej stronie ciała zachowany
    zeb = [((-5.3, 4.6), .95), ((-5.9, 7.6), 1.05), ((-6.4, 10.6), 1.1), ((-6.6, 13.5), 1.1), ((-6.0, 16.1), .8)]
    pocz = [(-1.3, 9.0), (-1.45, 10.6), (-1.5, 12.3), (-1.3, 14.0), (-.85, 15.9)]
    pl, wl, br = [], [], []; rnd = random.Random(9)
    for (e, w), a in zip(zeb, pocz):
        dx, dy = e[0]-a[0], e[1]-a[1]; l = math.hypot(dx, dy); nx, ny = -dy/l, dx/l; ca = krzywa([a, (a[0]*.5+e[0]*.5+nx*.15, a[1]*.5+e[1]*.5+ny*.15), e], .1)
        rr = np.interp(np.linspace(0, 1, len(ca)), [0, .3, .62, .9, 1], [1.05, 1.05, .82, .62, .38]); pl.append(pas(ca, rr))
        for _ in range(230):
            q = rnd.uniform(-1, 1); s0 = rnd.uniform(0, .7); i0, i1 = int(s0*len(ca)), min(len(ca)-1, int((s0+rnd.uniform(.2, .45))*len(ca))); wl.append(m(T, [(ca[k][0]+nx*q*rr[k], ca[k][1]+ny*q*rr[k]) for k in range(i0, i1+1, 4)]))
        br.append([(ca[k][0]-nx*rr[k]*.93, ca[k][1]-ny*rr[k]*.93) for k in range(8, int(len(ca)*.6), 5)])
    g = gladko(gt(T, unary_union(pl).difference(Polygon(krzywa([(-1.15, 6), (-1.2, 8), (-1.42, 9.6), (-1.3, 11), (-1.5, 12.4), (-1.15, 13.8), (-.75, 15.2), (-.62, 17.5)], .1)+[(9, 18), (9, 5)]))), 4); K['poprz'] = [g]
    P.bryla(g, MIES, r=17, wyp=.95, wlokna=wl, w_moc=1., cien=(4, 6, 6, .4), kontur=1.3, plamy=.8)
    P.bryla(g, SCIEG, r=5, wyp=.6, wlokna=wl, w_moc=1., kontur=.8, wtop=(gt(T, Polygon([(-2.2, 6), (-2.5, 8.4), (-2.3, 9.6), (-2.7, 10.6), (-2.45, 11.6), (-2.75, 12.6), (-2.4, 13.6), (-2.5, 14.8), (-2.0, 15.6), (-2.1, 19), (-12, 19), (-12, 2)])), 3))
    for q in br[1:]: P.kreska(m(T, q), '#5a2725', 2.2, .5)
    # ślad odciętego mięśnia po lewej
    for a, b in (((1.3, 8.6), (1.45, 10.0)), ((1.5, 10.8), (1.5, 12.2)), ((1.45, 12.8), (1.15, 14.3))):
        P.bryla(gt(T, szereg([a, ((a[0]+b[0])/2+.06, (a[1]+b[1])/2), b], [.1, .17, .1], .1)), PRZEKROJ_M, r=3, wyp=.5, faktura=1.6, ziarno=2.6, kontur=1., cien=(2, 3, 3, .3))
    # ---- przepona: przycięty brzeg na wyrostku mieczykowatym i chrząstkach 7–10
    K['przep'] = []
    for zn in (1, -1):
        go = [(3.0, 17.7), (4.7, 19.35), (6.0, 20.9), (7.5, 22.7), (8.8, 24.5), (9.9, 26.4), (11.2, 27.7), (12.7, 28.2), (14.2, 27.7)]
        do = [(3.1, 18.75), (4.2, 20.0), (5.3, 21.6), (6.8, 23.4), (8.0, 25.3), (9.2, 27.3), (10.9, 28.9), (12.7, 29.5), (14.35, 28.9)]
        g = mies(P, m(T, f(go, zn)), m(T, f(do, zn)), n=4, zaok=4, r=12, cien=(4, 6, 6, .4), obj=.2, w=.2)
        wl = []; rnd = random.Random(6)
        for _ in range(260):
            t = rnd.random(); a, b = np.array(naLini2(go, t)), np.array(naLini2(do, t)); s0 = rnd.uniform(0, .5); wl.append(m(T, f([tuple(a+(b-a)*s0), tuple(a+(b-a)*min(1, s0+.6))], zn)))
        P.bryla(g, MIES, r=13, wyp=.8, wlokna=wl, w_moc=1.1, kontur=1.2, plamy=.8); K['przep'].append(g)
        P.bryla(gt(T, szereg(f([(x-.05, y+.05) for x, y in do], zn), [.1]+[.22]*7+[.12], .1)), PRZEKROJ_M, r=4, wyp=.6, faktura=1.8, ziarno=2.8, kontur=1.1, cien=(2, 4, 4, .35))
        # część mostkowa
        q = mies(P, m(T, f([(.25, 16.6), (.3, 17.6), (.35, 18.7)], zn)), m(T, f([(1.0, 16.4), (1.15, 17.6), (1.3, 18.8)], zn)), n=12, zaok=3, r=8, cien=(3, 4, 4, .3))
        P.bryla(gt(T, szereg(f([(.3, 18.75), (.8, 18.95), (1.32, 18.85)], zn), [.1, .2, .1], .1)), PRZEKROJ_M, r=4, wyp=.6, faktura=1.8, ziarno=2.8, kontur=1.); K['przep'].append(q)
    # ---- resztka grasicy (płat lewy) za rękojeścią
    K['grasica'] = gt(T, ksztalt([(.35, 1.5), (.95, 1.35), (1.45, 2.3), (1.6, 3.8), (1.75, 5.4), (1.45, 6.7), (.85, 7.0), (.4, 6.0), (.2, 4.2), (.1, 2.5)], .1))
    P.bryla(K['grasica'], ('#a9774f', '#dfb48a', '#f9dfbf', '#7a5231'), r=17, wyp=1., faktura=1.5, ziarno=8, kontur=1.3, cien=(4, 6, 6, .36), plamy=1.4)
    for q in ([(.5, 2.6), (1.0, 2.9), (1.4, 2.7)], [(.3, 4.1), (.8, 4.4), (1.5, 4.2)], [(.5, 5.6), (1.0, 5.5), (1.6, 5.8)]): P.kreska(m(T, q), '#8a5c38', 1.8, .5)
    # ---- pas osierdzia z n. przeponowym
    os_ = [(6.1, 5.4), (7.5, 8.2), (8.5, 11.4), (8.9, 14.6), (8.6, 17.4)]
    K['osier'] = gt(T, szereg(os_, [.55, .85, .95, .95, .75], .1))
    P.bryla(K['osier'], ('#b9a58c', '#eaddc8', '#fffaf0', '#8b775c'), r=14, wyp=.5, op=.72, kontur=1.3, cien=(5, 8, 8, .32), wlokna=smugi(K['osier'], 100, 160, 40), w_moc=.6)
    K['nerw'] = nerw(P, [(5.6, -3.7), (4.7, -1.7), (3.45, -.1), (2.72, 1.3), (3.05, 2.9), (4.5, 5.0), (6.3, 7.4), (8.0, 10.6), (8.55, 14.0), (8.4, 17.2), (8.0, 19.4), (7.4, 21.6)], .105, T)
    P.wygas(dol=80)
    P.zapisz('klatka-przod')

def naLini2(q, t):
    c = krzywa(q, .1); s = dlugosci(c); return c[min(range(len(c)), key=lambda j: abs(s[j]-t*s[-1]))]

def naczynia():
    B = Tablica('klatka-przod', 'Przednia ściana klatki piersiowej', H, 'klatka', 'paries anterior thoracis', 'widok od środka (od tyłu)')
    B.widok('srodek', 'Od środka', 0, 0, 1000, H, 'patrzymy od tyłu: lewa strona ciała po\xa0lewej', (962, 1110, 'l'))
    N = B.naczynie; W = dict(w='srodek')
    sub = N('t-podobojczykowa', m(T, [(2.0, .6), (2.2, -1.0), (3.2, -2.35), (4.8, -2.65), (6.4, -2.1), (7.7, -1.3), (9.3, -.7)]), (13, 11.5), z=7, poczatek='przeciety', koniec='przeciety', **W)
    pw = N('t-piersiowa-wewnetrzna', m(T, [(3.75, -2.5), (3.75, -1.2), (3.3, .6), (3.15, 2.6), (3.2, 5.2), (3.3, 8), (3.5, 11), (3.55, 13.6), (3.4, 15.8)]), (6.8, 5.4), od=sub, z=5, koniec='laczy', kret=.8, pod=K['nerw'].intersection(gt(T, box(2, 1.6, 5, 6))), **W)
    ng = N('t-nabrzuszna-gorna', m(T, [(3.4, 15.7), (2.75, 17.0), (2.2, 18.5), (2.35, 20.4), (3.1, 22.6), (3.35, 25), (3.0, 27.4), (3.3, 29.2)]), (4.6, 2.3), od=pw, z=5, klin=False, kret=1.2, koniec='laczy', **W)
    mp = N('t-miesniowo-przeponowa', m(T, [(3.42, 15.5), (4.0, 17.3), (5.4, 19.2), (6.7, 20.8), (8.1, 22.7), (9.3, 24.5), (10.3, 26.2), (11.6, 27.2), (13.0, 27.4)]), (4.4, 1.8), od=pw, z=5, kret=.8, **W)
    nd = N('t-nabrzuszna-dolna', m(T, [(4.5, 34.3), (4.3, 33.2), (4.0, 32), (3.6, 30.4), (3.32, 29.0)]), (4.4, 2.5), do=ng, z=5, tlo=True, poczatek='przeciety', kret=.6, **W)
    for q, o in (([(3.1, 22.5), (2.2, 23.6), (1.7, 25.2)], ng), ([(2.3, 20.0), (3.8, 21.3), (4.9, 22.8), (5.4, 24.8), (5.3, 26.6)], ng), ([(3.05, 27.2), (2.2, 28.3), (1.7, 29.8)], ng), ([(3.3, 25.2), (4.2, 26.2), (4.8, 27.9)], ng)):
        N('t-nabrzuszna-gorna', m(T, q), (2.4, .9), od=o, z=5, p=2, kret=1., **W)
    N('t-nabrzuszna-gorna', m(T, [(2.4, 17.7), (1.5, 17.5), (.6, 17.75), (-.35, 17.6)]), (1.7, .8), od=ng, z=5, p=2, zakryte=[(m(T, [(.68, 17.72)])[0], 1.)], **W)          # przed wyrostkiem mieczykowatym → przyjmij zakryte
    # międzyżebrowe przednie: po dwie w każdej przestrzeni 1–6 (górna silniejsza)
    prz = {1: ([(3.15, 3.0), (4.4, 2.35), (6.0, 1.6), (7.6, .45), (8.9, -.6)], [(3.2, 3.95), (4.6, 3.75), (6.4, 3.0), (8.2, 1.85)]),
           2: ([(3.2, 5.95), (4.6, 5.75), (6.4, 5.05), (8.5, 3.95), (10.2, 2.5)], [(3.25, 6.75), (4.8, 6.75), (6.8, 6.4), (8.9, 5.4)]),
           3: ([(3.3, 8.75), (4.8, 8.75), (6.8, 8.35), (9.1, 7.35), (11.2, 5.7)], [(3.4, 9.35), (5.0, 9.65), (7.2, 9.4), (9.4, 8.6)]),
           4: ([(3.5, 11.1), (5.1, 11.5), (7.2, 11.4), (9.7, 10.65), (12.0, 9.0)], [(3.5, 11.6), (5.2, 12.25), (7.6, 12.45), (9.9, 11.9)]),
           5: ([(3.55, 13.4), (5.0, 14.0), (7.2, 14.55), (10.0, 14.1), (12.6, 12.3)], [(3.55, 13.9), (5.2, 14.85), (7.4, 15.55), (9.8, 15.35)]),
           6: ([(3.45, 15.4), (4.9, 16.4), (7.0, 17.6), (9.6, 17.6), (12.6, 15.9)], [(4.55, 18.0), (6.4, 18.7), (8.4, 18.95), (10.6, 18.45)])}
    for i, (a, b) in prz.items():
        g1 = N('gg-miedzyzebrowe-przednie', m(T, a), (3.0, 1.3), od=pw, z=5, kret=.6, seed=i, **W)
        N('gg-miedzyzebrowe-przednie', m(T, b), (2.2, 1.), od=pw if i < 6 else mp, z=5, kret=.6, seed=i+9, **W)
    for q in ([(5.9, 19.75), (7.6, 20.95), (9.6, 21.35), (11.6, 20.85), (13.4, 19.3)], [(7.6, 21.95), (9.0, 21.95), (10.8, 21.9)][:0], [(8.65, 23.55), (9.9, 24.35), (11.6, 24.2), (13.5, 23.0)], [(10.45, 26.35), (11.6, 26.75), (12.8, 26.6), (13.9, 25.9)]):
        if q: N('gg-miedzyzebrowe-przednie', m(T, q), (2.4, 1.1), od=mp, z=5, kret=.6, **W)
    for q in ([(5.0, 18.6), (4.6, 19.5), (4.6, 20.2)], [(7.2, 21.5), (6.7, 22.4), (6.6, 23.0)], [(9.0, 24.1), (8.6, 25.2), (8.65, 25.9)]):
        N('t-miesniowo-przeponowa', m(T, q), (1.8, .8), od=mp, z=5, p=2, **W)
    # gałęzie mostkowe → sieć tylna mostka
    ms = []
    for i, (q, r) in enumerate((([(3.25, 6.95), (2.5, 6.5), (1.5, 7.6), (.5, 7.9), (-.3, 7.5)], 1.9), ([(3.38, 9.0), (2.6, 8.75), (1.5, 9.4), (.4, 9.5), (-.4, 10.1)], 2.), ([(3.5, 11.25), (2.6, 10.8), (1.5, 11.5), (.6, 11.3), (-.3, 11.9)], 2.), ([(3.55, 13.0), (2.8, 12.75), (1.6, 13.3), (.7, 13.0), (-.2, 13.6)], 1.8))):
        ms.append(N('gg-mostkowe', m(T, q), (r, .9), od=pw, z=5, kret=.7, seed=i, **W))
    for a, b in ((ms[0], ms[1]), (ms[1], ms[2]), (ms[2], ms[3])):
        p, q = B.punkt(a, .72), B.punkt(b, .62); N('gg-mostkowe', [p, ((p[0]+q[0])/2+5, (p[1]+q[1])/2), q], (1.2, 1.), od=a, do=b, z=5, p=2, **W)
        p, q = B.punkt(a, .98), B.punkt(b, .97); N('gg-mostkowe', [p, ((p[0]+q[0])/2-6, (p[1]+q[1])/2), q], (1., .9), od=a, do=b, z=5, p=2, **W)
    # gałęzie przeszywające 1–6: przy brzegu mostka na zewnątrz
    for i, (y0, x1, y1) in enumerate(((3.45, 2.35, 3.55), (6.15, 2.25, 6.15), (8.6, 2.35, 8.65), (10.55, 2.6, 10.6), (12.55, 2.6, 12.45), (14.6, 2.45, 14.85))):
        N('t-piersiowa-wewn--gg-przeszywajace', m(T, [(3.3, y0), ((3.3+x1)/2, y0-.12), (x1, y1), (x1-.3, y1+.25)]), (2.7, 1.9), od=pw, z=5, zakryte=[(.62, 1)], koniec='laczy', **W)
    # do trzew: grasicze, śródpiersiowe, oskrzelowe (ku patrzącemu, przycięte)
    for q in ([(3.22, 1.2), (2.6, 1.1), (1.95, 1.6), (1.2, 2.1)], [(3.2, 4.45), (2.6, 4.35), (2.0, 4.6), (1.25, 4.5)]):
        N('gg-grasicze', m(T, q), (2.5, 1.2), od=pw, z=5, **W)
    for q in ([(3.22, 5.6), (2.75, 5.25), (2.3, 5.5)], [(3.35, 9.9), (2.95, 9.5), (2.5, 9.75)], [(3.5, 12.2), (4.0, 11.75), (4.45, 12.0)]):
        N('t-piersiowa-wewn--gg-srodpiersiowe', m(T, q), (2.4, 2.1), od=pw, z=5, koniec='przeciety', **W)
    N('t-piersiowa-wewn--gg-oskrzelowe', m(T, [(3.16, 2.4), (3.85, 2.2), (4.25, 2.7), (4.3, 3.4)]), (2.4, 2.1), od=pw, z=5, koniec='przeciety', **W)
    o0 = N('t-osierdziowo-przeponowa', m(T, [(3.17, 1.9), (2.62, 1.95), (2.42, 2.5), (2.6, 3.25)]), (3.0, 2.8), od=pw, z=5, koniec='laczy', **W)
    op = N('t-osierdziowo-przeponowa', m(T, [(2.57, 3.15), (2.9, 3.85), (3.9, 5.1), (5.75, 7.5), (7.45, 10.7), (8.1, 14.0), (8.0, 17.1), (7.6, 19.2), (7.0, 21.4)]), (2.8, 1.5), od=o0, z=6, klin=False, kret=.7, **W)
    B.galazki(op, 6, 17, .3, .85, r=1.1, p=2)
    # prawa strona ciała (powtórzenie: naczynia pod m. poprzecznym i pod blaszką pochewki)
    W2 = dict(W, tlo=True); R = lambda q: m(T, odb(q))
    p2 = N('t-piersiowa-wewnetrzna', R([(3.75, -1.7), (3.72, -1.0), (3.3, .6), (3.15, 2.6), (3.2, 5.2), (3.3, 8), (3.5, 11), (3.55, 13.6), (3.4, 15.8)]), (6.8, 5.4), poczatek='przeciety', z=5, koniec='laczy', kret=.8, seed=2, pod=K['poprz'], **W2)
    n2 = N('t-nabrzuszna-gorna', R([(3.4, 15.7), (2.75, 17.0), (2.2, 18.5), (2.35, 20.4), (3.1, 22.6), (3.35, 25), (3.0, 27.4), (3.3, 29.2)]), (4.6, 2.3), od=p2, z=5, klin=False, kret=1.2, koniec='laczy', pod=K['poprz']+[K['blaszka'].difference(gt(T, Polygon(odb([(0, 10), (8, 10), (8, 18.9), (0, 18.9)]))))], **W2)
    m2 = N('t-miesniowo-przeponowa', R([(3.42, 15.5), (4.0, 17.3), (5.4, 19.2), (6.7, 20.8), (8.1, 22.7), (9.3, 24.5), (10.3, 26.2), (11.6, 27.2), (13.0, 27.4)]), (4.4, 1.8), od=p2, z=5, kret=.8, pod=K['poprz'], **W2)
    N('t-nabrzuszna-dolna', R([(4.5, 34.3), (4.3, 33.2), (4.0, 32), (3.6, 30.4), (3.32, 29.0)]), (4.4, 2.5), do=n2, z=5, poczatek='przeciety', pod=K['blaszka'], **W2)
    for i in (1, 2, 3, 4, 5): N('gg-miedzyzebrowe-przednie', R(prz[i][0]), (2.8, 1.2), od=p2, z=5, kret=.6, seed=i+3, pod=K['poprz'], **W2)
    for i, (y0, x1, y1) in enumerate(((3.45, 2.35, 3.55),)):
        N('t-piersiowa-wewn--gg-przeszywajace', R([(3.3, y0), ((3.3+x1)/2, y0-.12), (x1, y1), (x1-.3, y1+.25)]), (2.7, 1.9), od=p2, z=5, zakryte=[(.62, 1)], koniec='laczy', **W)
    N('gg-mostkowe', R([(3.25, 6.95), (2.5, 6.6), (1.6, 7.1), (.8, 6.8), (.3, 7.4)]), (1.9, .9), od=p2, do=ms[0], z=5, kret=.7, pod=K['poprz'], **W)
    N('t-piersiowa-wewn--gg-srodpiersiowe', R([(3.2, 2.3), (2.7, 1.9), (2.2, 2.15)]), (2.5, 2.1), od=p2, z=5, koniec='przeciety', **W)
    # ---- podpisy
    p = B.podpis; ID = 'srodek'
    p('t-piersiowa-wewnetrzna', 135, 118, 'p', T((3.3, .4)), w=ID)
    p('t-osierdziowo-przeponowa', 100, 262, 'p', T((5.6, 4.9)), w=ID)
    p('gg-miedzyzebrowe-przednie', 86, 420, 'p', T((10.8, 10.0)), w=ID)
    p('t-miesniowo-przeponowa', 70, 660, 'p', T((6.7, 20.8)), w=ID)
    p('t-nabrzuszna-gorna', 70, 1000, 'p', T((3.3, 24.2)), w=ID)
    p('gg-mostkowe', 890, 285, 'l', T((-1.6, 7.0)), w=ID)
    p('t-piersiowa-wewn--gg-przeszywajace', 870, 200, 'l', T((-2.6, 3.4)), w=ID)
    p('gg-grasicze', 760, 45, 'l', T((1.9, 1.65)), w=ID)
    p('t-piersiowa-wewn--gg-oskrzelowe', 135, 190, 'p', T((4.3, 3.1)), w=ID)
    p('t-piersiowa-wewn--gg-srodpiersiowe', 820, 115, 'l', T((-2.5, 2.0)), w=ID)
    p('t-podobojczykowa', 200, 40, 'p', T((7.4, -1.5)), w=ID)
    p('t-nabrzuszna-dolna', 70, 1100, 'p', T((4.0, 32)), p=1, w=ID)
    b = B.napis_tla
    q = T((-4.2, 11.0)); b('m. poprzeczny klatki piersiowej', q[0]+20, q[1]+20, 's', la='m. transversus thoracis')
    q = T((0, 11)); b('mostek', q[0], q[1]+40, 's', la='sternum', p=3)
    q = T((4.6, 31)); b('m. prosty brzucha', 930, 900, 'l', T((-3, 26)), 'm. rectus abdominis') if 0 else b('m. prosty brzucha', q[0], q[1]-60, 's', la='m. rectus abdominis')
    q = T((-3.6, 25)); b('tylna blaszka pochewki m. prostego', q[0], q[1], 's', la='lamina posterior vaginae m. recti abdominis')
    q = T((-10.8, 31.2)); b('m. poprzeczny brzucha', q[0], q[1], 's', la='m. transversus abdominis')
    b('przepona (przycięta)', 935, 760, 'l', T((-9.2, 26)), 'diaphragma')
    b('n. przeponowy', 100, 330, 'p', T((7.9, 10.4)), 'n. phrenicus')
    b('osierdzie (pas)', 86, 520, 'p', T((8.9, 15.4)), 'pericardium')
    q = T((.9, 6.2)); b('grasica', q[0], q[1]-40, 's', la='thymus', p=3)
    q = T(PEPEK); b('pępek', q[0], q[1]+38, 's', la='umbilicus')
    q = T((-7, 12.9)); b('V żebro', T((-9.6, 13.0))[0], T((-9.6, 13.0))[1], 's', la='costa V', p=3)
    b('wyrostek mieczykowaty', T((0, 16.5))[0], T((0, 16.5))[1], 's', la='processus xiphoideus', p=3)
    B.przejscie('szyja', 't-podobojczykowa', 300, 22, 'g', 'Szyja')
    B.przejscie('pachwina', 't-nabrzuszna-dolna', T((4.6, 36))[0], 1172, 'd', 'Pachwina')
    return B

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
