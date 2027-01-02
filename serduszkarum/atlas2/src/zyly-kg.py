#!/usr/bin/env python3
"""Tablica „zyly-kg”: żyły powierzchowne kończyny górnej LEWEJ na powięzi (skóra zdjęta) – od przodu, od tyłu i dwa typy zgięcia łokciowego.
Fakty: Bochenek t. V, s. 489, 491, 493–501 (ryc. 238–240). Wymiary w cm, układ z _T5_wspolne (x + = bocznie)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *
from _T5_wspolne import _tr
from _Z6_wspolne import TabZ4, siec, plaster, zapisz_gladko
import importlib.util as _iu
_s = _iu.spec_from_file_location('reka_ksz', os.path.dirname(os.path.abspath(__file__))+'/reka.py'); RK = _iu.module_from_spec(_s); _s.loader.exec_module(RK)
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1240; U = 14.8
T0 = uklad(262, 88, U)                               # tułów
F = uklad(262, 88, U, 5)                             # kończyna odwiedziona o 5°
B = uklad(792, 6, 18.4, lustro=True, yc=28.2)        # przedramię i ręka od tyłu
TY = uklad(652, 972, 16.5, yc=25.6); TN = uklad(884, 972, 16.5, yc=25.6)
K = {}
def h(px, py): return (.60-(px-385)/55, 58.3+(py-265)/55)     # układ ręki (reka.py) -> cm
def hc(*q): return [h(*p) for p in q]
_reka = _tr(RK.SKORA, lambda q: np.array([h(*p) for p in q]))
BOK = [(5.25, .6), (5.05, 6), (4.6, 11), (4.4, 17), (4.3, 21), (4.1, 25), (4.65, 28.5), (5.35, 32), (5.55, 35.5), (5.3, 40), (4.8, 45), (4.2, 50), (3.85, 54), (3.72, 57), (3.7, 60)]
PRZ = [(-2.35, 60), (-2.35, 57), (-2.75, 54), (-3.35, 50), (-4.25, 45), (-5.0, 40), (-5.2, 35.5), (-4.95, 32), (-4.6, 29.5), (-4.45, 26), (-4.45, 20), (-4.55, 14), (-4.55, 11.6)]
def kontur(U_, gora=None):
    if gora: return gt(U_, ksztalt([(4.3, 21), (4.1, 25)]+BOK[5:10]+PRZ[4:-2], .1))
    r = _reka.intersection(box(-30, 57.6, 30, 90)); pr = ksztalt((gora or [(3.6, 25.4)])+BOK[6:]+PRZ[:-3], .1)
    return gt(U_, unary_union([r, pr]).buffer(.25).buffer(-.5).buffer(.25))
TUL = [(-19, -9), (-13.6, -9), (-12.4, -7.4), (-9.0, -6.2), (-5, -5.6), (-1, -5.4), (2.2, -4.6), (4.3, -2.6)]

POW = ('#b9a67f', '#ece0c4', '#fdf8ea', '#8d7a55')      # powięź
def okno(P, sk, T):
    """Skóra zdjęta: zostaje jej brzeg, pod nim pasemko tkanki tłuszczowej, w środku powięź."""
    k = T.u/15; P.cien(sk, 9, 13, 15, .22); P.bryla(sk, 'skora', r=9*k, wyp=.6, plamy=.5, faktura=.06, ziarno=3, kontur=1.6)
    a = gladko(sk.buffer(-3.4*k), 2); P.bryla(a, 'tluszcz', r=5, wyp=.55, faktura=1.3, ziarno=3.4, kontur=.9, konturop=.45, plamy=1.2)
    b_ = gladko(sk.buffer(-7.2*k), 2); P.bryla(b_, POW, r=20*k, wyp=.6, faktura=.05, ziarno=3, kontur=1., konturop=.55, plamy=.8); return b_
def powiez(P, ok, T, op=.35, kier=(.25, 1)):
    """Przejrzysta powięź na mięśniach: mleczna mgiełka, włókna okrężne i lśnienie."""
    x0, y0, x1, y1 = ok.bounds; wl = []; rnd = random.Random(5)
    for y in np.arange(y0-60, y1, 5.5): a = rnd.uniform(-3, 3); wl.append([(x0, y+a), ((x0+x1)/2, y+13+a), (x1, y+5+a)])
    P.bryla(ok, POW, r=22*T.u/15, wyp=.75, op=op, kontur=0, wlokna=wl, w_moc=.32)
def otwor(P, T, p, a, b_, kat):
    """Otwór w powięzi z grubszym brzegiem."""
    q = affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 24), a*T.u, b_*T.u), kat); q = affinity.translate(q, *T(p))
    P.bryla(q.buffer(2.2), SCIEG, r=2, kontur=.9, cien=(1, 2, 2, .25)); P.bryla(q, ('#5b2f28', '#8c4c42', '#b8786a', '#3d1b17'), r=3, wyp=.5, kontur=.9)

def przod(P, T, ok, bark=False):
    b = lambda *a, **k: brzusiec(P, *a, **{**dict(cien=(2.5, 4, 4, .26)), **k}); tnij = Tlo(P)
    b([(-3.4, 4), (-3.45, 13), (-3.3, 20), (-2.9, 27), (-2.6, 30)], [.8, .95, .95, .75, .25], T, n=22, pal=MIES_G)                # trójgłowy
    b([(2.6, 10), (3.1, 15), (3.3, 20), (2.9, 26)], [.3, .8, .85, .4], T, n=16, pal=MIES_G)
    b([(1.0, 13.6), (.75, 18.5), (.45, 24), (0, 29), (-.4, 33)], [.75, 2.45, 2.75, 2.45, 1.0], T, n=34)                            # ramienny
    b([(-2.9, 3), (-2.35, 7), (-1.9, 11), (-1.3, 16)], [.6, .75, .7, .2], T, n=16)                                                 # kruczo-ramienny
    # przedramię – warstwa powierzchowna
    b([(-3.5, 31), (-2.9, 37), (-1.9, 44), (-.9, 50), (-.3, 57)], [.3, 1.3, 1.35, .9, .7], T, n=26, pal=MIES_G, sc=(0, .2))         # zginacz powierzchowny palców
    b([(1.6, 41), (1.9, 46), (1.6, 52), (1.4, 57)], [.4, .7, .5, .3], T, n=14, pal=MIES_G, sc=(0, .3))
    b([(-3.55, 29.6), (-4.2, 33.5), (-4.15, 38), (-3.7, 43), (-2.95, 48.5), (-2.15, 53), (-1.75, 58)], [.3, .72, .95, .9, .62, .36, .2], T, n=24, sc=(.04, .26))        # zginacz łokciowy nadgarstka
    sciegno(P, m(T, [(.6, 27.6), (.8, 31), (.8, 34), (.7, 36)]), [.55*T.u, .42*T.u, .33*T.u, .3*T.u], cien=(2, 3, 3, .3))
    b([(-3.5, 30.1), (-3.0, 34), (-2.0, 39), (-.75, 45), (.15, 51), (.45, 58.6)], [.2, .5, .56, .42, .14, .16], T, n=16, sc=(.03, .42))       # dłoniowy długi
    b([(-3.4, 30.0), (-2.3, 34), (-.75, 39), (.55, 45), (1.25, 51), (1.95, 58.4)], [.2, .68, .82, .66, .2, .18], T, n=20, sc=(.03, .40))     # zginacz promieniowy nadgarstka
    b([(-3.25, 29.4), (-1.8, 32.4), (.1, 35.8), (2.0, 39.6)], [.25, .8, .8, .3], T, n=20, sc=(.05, .05))                            # nawrotny obły
    b([(2.2, 26.5), (3.9, 29.8), (4.7, 33.5), (4.65, 38), (4.2, 43), (3.65, 48), (3.45, 52), (3.4, 57)], [.1, .6, .72, .72, .5, .22, .17, .17], T, n=16, pal=MIES_G, sc=(.04, .40))
    b([(1.55, 22.6), (2.75, 26.6), (3.75, 31.5), (3.9, 36), (3.65, 40.5), (3.2, 45), (2.95, 49), (2.95, 53), (3.1, 57)], [.08, .72, 1.0, 1.0, .88, .58, .26, .2, .22], T, n=26, sc=(.03, .32))
    # ramię: dwugłowy
    b([(1.5, 6), (1.3, 10), (1.5, 14), (1.62, 19), (1.2, 24), (.72, 28.4)], [.3, .75, 1.32, 1.5, 1.0, .16], T, n=26, sc=(.05, .09), r=16)
    b([(-1.3, 5), (-1.1, 10), (-.8, 14.5), (-.65, 19.5), (-.05, 24.6), (.55, 28.4)], [.5, 1.0, 1.34, 1.46, 1.0, .16], T, n=26, sc=(.02, .09), r=16)
    roz = ksztalt(m(T, [(.45, 27.8), (.75, 31.0), (-.2, 32.6), (-2.6, 34.6), (-3.6, 34.4), (-3.7, 32.6), (-1.9, 30.8), (-.5, 29.4)]))
    P.bryla(roz, SCIEG, r=6, op=.62, kontur=.9, cien=(2, 3, 3, .22), wlokna=[m(T, [(.4+j*.1, 27.8+j*1.1), (-1.4, 30.6+j), (-3.7, 32.4+j*.7)]) for j in np.linspace(0, 3, 14)], w_moc=.8)       # rozcięgno m. dwugłowego
    if bark: barkowe(P, T)
    tnij.znikaj(box(-50, -50, 1050, H+50).difference(ok), .8)

def barkowe(P, T):
    f = lambda q: m(T, q); t = lambda q: m(T0, q)
    K['pw'] = mies(P, t([(-18, .4), (-12, -1.6), (-7.5, -2.3), (-6.7, -.6), (-4.4, 1.5), (-1.7, 3.6)])+f([(.75, 6.5), (1.2, 8.6)]), t([(-18, 14.5), (-13, 14.3), (-9, 12.6), (-5.4, 10.6), (-3.2, 9.9)])+f([(-.6, 9.9), (1.1, 9.9)]), n=60, pasma=6, zaok=2, sc=(0, .05), r=30, cien=(3, 6, 6, .3))
    K['naram'] = mies(P, t([(-5.8, -2.9), (-5.0, -1.2), (-3.2, .8), (-.7, 3.0)])+f([(1.05, 6), (1.55, 9), (1.75, 15.2)]), t([(-1.5, -4.3), (2.4, -3.9), (4.6, -2.0)])+f([(4.95, 1.5), (4.7, 6), (3.7, 11), (2.0, 15.9)]), n=50, pasma=6, zaok=2, sc=(.02, .05), r=30, cien=(3, 6, 6, .3))
    tr = ksztalt(t([(-7.5, -2.5), (-5.8, -2.9), (-5.0, -1.2), (-4.0, .1), (-4.6, 1.2), (-6.4, -.3)])); K['troj'] = tr
    P.bryla(tr, ('#7f6a4a', '#cdb78d', '#eadbb6', '#6d5836'), r=6, wyp=.5, kontur=1., faktura=.8, ziarno=4); P.dolek(tr.buffer(-3), .34, 5)     # trójkąt naramienno-piersiowy
    kosc(P, ksztalt([(-17.5, -2.4), (-14, -2.9), (-10.5, -3.2), (-7, -3.9), (-3.6, -4.7), (-.8, -4.8), (-.6, -4.0), (-3.5, -3.7), (-7, -2.8), (-10.5, -2.0), (-14, -1.6), (-17.5, -1.0)], .1), T0, 9, cien=(3, 5, 5, .3))

def dlon(P, T, ok):
    f = lambda *q: m(T, hc(*q)); u = T.u/55
    s = lambda q, w: [x*u for x in w]
    K['apb'] = brzusiec(P, f((284, 314), (240, 388), (182, 490), (128, 592), (100, 652)), s(0, [14, 44, 50, 30, 6]), n=26, r=9, sc=(.07, .10), cien=(2, 3, 3, .24))
    K['adm'] = brzusiec(P, f((470, 300), (508, 390), (545, 500), (566, 612), (574, 700)), s(0, [14, 40, 44, 28, 6]), n=24, r=8, sc=(.05, .09), cien=(2, 3, 3, .24))
    roz = ksztalt(f((352, 296), (398, 296), (430, 420), (470, 560), (512, 690), (470, 720), (424, 752), (374, 766), (322, 770), (282, 738), (302, 600), (330, 420)))
    P.bryla(roz, SCIEG, r=8, op=.92, kontur=.9, cien=(2, 3, 3, .24), wlokna=[f((376+j*18, 300), (376+j*42, 460), (376+j*108, 745)) for j in np.linspace(-1, 1, 26)], w_moc=.9)
    for y, w in ((640, 105), (700, 112)): P.kreska(f((376-w, y+8), (376, y+20), (376+w*1.1, y-8)), '#8c7c5a', 1.2, .4)
    tr = ksztalt(f((262, 300), (360, 290), (470, 300), (480, 350), (380, 356), (262, 350))); P.bryla(tr, SCIEG, r=4, op=.6, kontur=.8, wlokna=[f((262, y), (370, y-8), (478, y)) for y in range(300, 352, 7)], w_moc=.7)
    for i, (x, w) in {1: (0, 15), 2: (1, 13), 3: (2, 14), 4: (3, 13), 5: (4, 11)}.items():          # pochewki palców
        a, b_ = RK.SR[i]; c = [b_]+[p for q in RK.PAL[i][:2] for p in q]+[RK.PAL[i][2][0] if len(RK.PAL[i]) > 2 else RK.PAL[i][-1][1]]
        P.bryla(szereg(f(*c), s(0, [w+4, w+4, w+2, w+2, w, w-3][:len(c)])), SCIEG, r=4, op=.62, kontur=.8)
        for p in c[1:-1]: P.kreska(f((p[0]-w-6, p[1]+2), (p[0], p[1]+7), (p[0]+w+6, p[1]+2)), '#8c7c5a', 1., .4)

def tyl(P, T, ok):
    b = lambda *a, **k: brzusiec(P, *a, **{**dict(cien=(2.5, 4, 4, .26)), **k}); tnij = Tlo(P); f = lambda *q: m(T, hc(*q)); u = T.u/55
    b([(.2, 24), (.1, 28), (-.6, 30.6)], [2.4, 1.7, .9], T, n=22, pal=SCIEG)                                               # ścięgno trójgłowego
    b([(2.0, 24), (3.6, 29), (4.55, 33), (4.7, 37), (4.3, 42), (3.7, 47), (3.4, 52), (3.2, 57)], [.7, .8, .85, .8, .62, .3, .18, .17], T, n=20, pal=MIES_G, sc=(0, .38))
    b([(-2.7, 29.5), (-3.6, 33), (-3.8, 38), (-3.35, 43), (-2.85, 48), (-2.45, 53), (-2.2, 58)], [.3, .85, 1.0, .9, .62, .36, .2], T, n=24, sc=(.05, .18))       # zginacz łokciowy nadgarstka
    kosc(P, ksztalt([(-1.5, 29.7), (-.5, 29.6), (.1, 30.6), (-.1, 32.4), (-1.0, 34.6), (-1.9, 40), (-1.95, 47), (-1.8, 53), (-1.45, 55.6), (-1.75, 55.8), (-2.25, 53), (-2.35, 47), (-2.3, 40), (-1.9, 34.6), (-1.85, 32)], .1), T, 10, cien=(2, 3, 3, .25))
    b([(3.3, 30.2), (3.6, 34), (3.45, 39), (3.0, 44), (2.55, 49), (2.2, 53), (1.9, 58)], [.2, .62, .74, .6, .3, .18, .18], T, n=18, sc=(.04, .36))                      # prostownik promieniowy krótki
    b([(2.9, 30.2), (2.75, 34), (2.0, 39), (1.35, 44), (.95, 49), (.75, 53.5), (.6, 58)], [.25, .72, .98, .86, .55, .4, .36], T, n=24, sc=(.03, .26), pasma=3)       # prostownik palców
    b([(2.75, 30.4), (1.75, 34), (.7, 39), (0, 44), (-.35, 49), (-.45, 53), (-.55, 58)], [.1, .3, .42, .4, .24, .14, .13], T, n=12, sc=(.03, .3))                       # prostownik palca małego
    b([(2.6, 30.6), (1.0, 34), (-.4, 39), (-1.05, 44), (-1.3, 49), (-1.45, 53), (-1.6, 58)], [.15, .6, .78, .7, .46, .2, .2], T, n=18, sc=(.03, .24))                  # prostownik łokciowy nadgarstka
    b([(2.75, 29.7), (1.5, 31.2), (.2, 33), (-1.0, 36.2)], [.3, .85, .95, .2], T, n=18, sc=(.08, .02))                                                       # m. łokciowy
    b([(1.0, 46), (2.1, 49), (3.0, 52), (3.35, 55), (3.4, 59)], [.1, .52, .5, .3, .24], T, n=16, sc=(.04, .3)); b([(.9, 49.4), (1.9, 52), (2.75, 54.6), (3.05, 58)], [.08, .3, .26, .16], T, n=12, sc=(.04, .4))
    # grzbiet ręki
    for i, q in {1: ((262, 470), (228, 540), (238, 660)), 2: ((340, 470), (330, 590), (322, 690)), 3: ((400, 470), (420, 590), (424, 690)), 4: ((452, 460), (484, 560), (508, 650))}.items():
        b(m(T, hc(*q)), [8*u, (30 if i == 1 else 17)*u, 5*u], n=14, pal=MIES_G, r=6, cien=(1.5, 2.5, 3, .2))
    for i, x0, w in ((2, 344, 8), (3, 368, 8.5), (4, 392, 8), (5, 424, 6.5)):
        b_ = RK.SR[i][1]; q = RK.PAL[i]; a = RK.SR[i][0]
        P.bryla(szereg(f((x0, 120), (x0, 240), ((x0+a[0])/2, 340), (a[0]*.4+b_[0]*.6, 580), b_, q[0][1], q[1][0], q[2][0]), [x*u for x in (w, w, w, w*1.1, w*1.6, w*1.2, w, w*.6)]), SCIEG, r=3, op=.95, cien=(1.5, 2.5, 3, .25), kontur=.9)
    for q in (((330, 585), (362, 612)), ((388, 610), (432, 580)), ((446, 575), (492, 552))): P.bryla(szereg(f(*q), [4.5*u]*2), SCIEG, r=2, op=.9, kontur=.8)
    for q in ([(330, 150), (300, 262), (232, 420), (124, 612), (66, 784), (58, 812)], [(250, 140), (226, 250), (196, 390), (104, 610)]): P.bryla(szereg(f(*q), [6.5*u]*len(q)), SCIEG, r=3, op=.95, cien=(1.5, 2.5, 3, .3), kontur=.9)
    tr = ksztalt(m(T, [(3.5, 54.6), (1.5, 54.9), (-.8, 55.9), (-2.3, 57.0), (-2.2, 58.5), (-.6, 57.5), (1.6, 56.6), (3.5, 56.4)]))
    P.bryla(tr, SCIEG, r=4, op=.66, kontur=.9, wlokna=[m(T, [(3.5, 55+j), (.6, 55.5+j), (-2.6, 57.2+j)]) for j in np.linspace(-.3, 1.6, 12)], w_moc=.8)
    for i, q in RK.PAL.items():                                      # paznokcie
        a, b_ = q[-1]; l = math.dist(a, b_); ux, uy = (b_[0]-a[0])/l, (b_[1]-a[1])/l; W = 21 if i != 5 else 17
        if i == 1: W = 25
        c = (b_[0]-ux*10, b_[1]-uy*10); P_ = lambda x, y: (c[0]-uy*x+ux*y, c[1]+ux*x+uy*y)
        g = ksztalt(f(*[P_(x*W, y) for x, y in ((-1, 14), (-1, -26), (-.55, -40), (0, -44), (.55, -40), (1, -26), (1, 14), (.5, 24), (0, 27), (-.5, 24))]))
        K.setdefault('pazn', []).append(g)
    tnij.znikaj(box(-50, -50, 1050, H+50).difference(ok), .8)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); t = Tlo(P)
    # ================= dwie wstawki: zgięcie łokciowe, typ Y i N
    for T, x0, x1 in ((TY, 555, 764), (TN, 768, 1002)):
        t1 = Tlo(P); sk = kontur(T, [(4.4, 20)]); ok = okno(P, sk, T); przod(P, T, ok); powiez(P, ok, T)
        otwor(P, T, (-1.3, 33.75) if T is TY else (.92, 35.45), .26, .2, 20)
        t1.znikaj(box(-60, -60, 1060, H+60).difference(box(x0, 988, x1, 1174)), 9)
    # ================= PRZÓD
    sk = unary_union([ksztalt(m(T0, TUL)+m(F, BOK)+m(F, PRZ)+m(T0, [(-4.0, 10.4), (-5.6, 11.7), (-9, 13.6), (-19, 15.6)])), kontur(F)]); sk = gladko(sk, 3)
    ok = okno(P, sk, F); przod(P, F, ok, True); tn = Tlo(P); dlon(P, F, ok); tn.znikaj(box(-50, -50, 1050, H+50).difference(ok), .8); powiez(P, ok, F)
    P.kreska(m(T0, [(-4.4, .9), (-1.9, 3.1)])+m(F, [(.9, 6.2), (1.35, 9.2), (1.85, 12.6)]), '#5f3a2a', 3.4, .30)                      # bruzda naramienno-piersiowa
    otwor(P, F, (-2.62, 17.0), .24, .62, 5-0); otwor(P, F, (-1.35, 34.1), .27, .22, 20); otwor(P, T0, (-6.05, -.75), .42, .30, 25)
    t0 = t.t0
    if not P.sucho:                                                          # tułów miękko znika; wstawki zostają
        ram = gt(F, ksztalt([(5, 6), (5, 30), (-4.6, 30), (-4.5, 20), (-4.6, 14), (-4.3, 10.4)], .1)).buffer(1)
        al = rozmyj(P.maska(unary_union([box(-60, -60, 34, 400), Polygon([(-60, 225), (150, 232), (185, 256), (230, 262), (230, 480), (-60, 480)]).difference(ram), box(-60, -60, 640, 14)]), (0, 0, P.W, P.H)), 10*P.sk)[..., None]; P.im[:] = P.im*(1-al)+t0*al
    # ================= TYŁ
    T = B; sk = K['skB'] = kontur(T); ok = okno(P, sk, T); tyl(P, T, ok); powiez(P, ok, T, .30)
    for g in K['pazn']: P.bryla(g, ('#c79a86', '#f2d8ca', '#fffaf5', '#9a7060'), r=4, wyp=.6, kontur=1.1, cien=(1, 1.5, 2, .25))
    t.znikaj(box(560, -60, 1060, 26), 10)
    P.zapisz('zyly-kg')

def palec(T, id_, do, q, os_, w, seed, W, uj=None):
    """Sieć grzbietowa palca: dwie żyłki od nasady paznokcia, spięte poprzecznymi łukami, zbiegają się w łuku grzbietowym palca."""
    a, b_, c, e = os_; e = (c[0]+(e[0]-c[0])*.38, c[1]+(e[1]-c[1])*.38); rnd = random.Random(seed*3); t = [0, .22, .42, .60, .80, 1]; o = LineString([a, b_, c, e]); L = o.length; S = {-1: [], 1: []}
    def pk(u, s, d): p = o.interpolate(u, normalized=True).coords[0]; r = o.interpolate(min(1, u+.02), normalized=True).coords[0]; g = o.interpolate(max(0, u-.02), normalized=True).coords[0]; l = math.dist(g, r); return (p[0]+(r[1]-g[1])/l*s*d, p[1]-(r[0]-g[0])/l*s*d)
    for s in (-1, 1): S[s] = [pk(0, s, 0)]+[pk(u, s, w*rnd.uniform(.50, .82)) for u in t[1:]]
    kr = [(q(*S[-1]), 1.25), (q(*S[1]), 1.25)]
    for j in (2, 3, 4): x, y = S[-1][j], S[1][j-1 if rnd.random() < .5 else j]; kr.append((q(x, ((x[0]+y[0])/2+rnd.uniform(-3, 3), (x[1]+y[1])/2+rnd.choice((-16, 14))), y), 1.))
    kr.append((q(S[-1][5], pk(.95, 1, 0), S[1][5]), 1.))
    siec(T, id_, kr, r=1.1, do=do, ujscie=uj or q(S[1][0])[0], pole=LineString(q(a, b_, c, e)).buffer(w*.34), z=6, p=2, os_=0, **W)

def naczynia():
    T = Tablica('zyly-kg', 'Żyły powierzchowne kończyny górnej', H, 'kg', 'venae cutaneae membri superioris', 'strona lewa', uklad='z'); T.__class__ = TabZ4
    skF, skB = unary_union([kontur(F).buffer(.6), box(0, 0, 540, 600)]), kontur(B).buffer(.6)          # żyła wychodzi za brzeg kończyny
    T.widok('przod', 'Od przodu', 0, 0, 540, H, 'kończyna górna lewa od\xa0przodu, skóra zdjęta; łokieć w\xa0typie\xa0M (60%)', (150, 1130, 'p'))
    T.widok('tyl', 'Od tyłu', 560, 0, 440, 930, 'przedramię i\xa0ręka lewa od\xa0tyłu', (800, 928, 's'))
    T.widok('typ-y', 'Łokieć: typ Y', 530, 950, 225, 290, '30% osób', (652, 1204, 's'))
    T.widok('typ-n', 'Łokieć: typ N', 755, 950, 245, 290, '8% osób', (884, 1204, 's'))
    Z = T.zyla; f = lambda *q: m(F, q); t = lambda *q: m(T0, q); W = dict(w='przod')
    # ---- pnie głębokie dla orientacji (pod powięzią i mięśniem piersiowym większym)
    pa = Z('z-pachowa', f((-2.75, 10.2))+t((-4.7, 5.2), (-6.9, 1.4), (-9.0, -1.5), (-11.2, -3.6)), (6.4, 7), tlo=True, z=3, g=1, zakryte=[(0, 1)], poczatek='laczy', koniec='laczy', **W)
    ra = Z('z-ramienne', f((-2.0, 25), (-2.4, 20), (-2.62, 15), (-2.75, 10.2)), (3.2, 5), do=pa, tlo=True, z=3, g=1, zakryte=[(0, 1)], **W)
    # ---- odpromieniowa
    ce = Z('z-odpromieniowa', f((2.7, 62.4), (3.2, 59.4), (4.0, 56.0), (4.7, 53.9), (4.0, 51.6), (3.7, 49), (3.5, 45), (3.35, 40.5), (3.35, 36), (3.2, 32.6), (2.95, 29.8), (2.85, 26), (2.9, 22), (2.75, 18), (2.2, 14.2), (1.75, 11), (1.3, 8), (.8, 6))+t((-1.8, 3.1), (-4.3, 1.1), (-5.6, -.15), (-6.4, -.75), (-7.3, -.2), (-7.55, .5)),
           [3.2, 3.3, 3.5, 3.6, 3.7, 3.7, 3.7, 3.7, 3.6, 3.5, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.5, 3.5, 3.5, 3.6], do=pa, z=6, kret=.5, zakryte=[(0, F((4.7, 53.9))), (T0((-6.2, -.7)), 1)], **W); T.wzarysie(ce, skF)
    ba = Z('z-odlokciowa', f((-1.75, 62), (-2.1, 59), (-2.9, 56), (-3.65, 53.8), (-3.1, 51.4), (-3.3, 48.6), (-3.75, 44), (-3.95, 39.5), (-3.95, 35.5), (-3.7, 32), (-3.3, 28.8), (-2.85, 25.4), (-2.6, 21.5), (-2.58, 17.4), (-2.7, 14.2), (-2.72, 12)),
           [3.2, 3.4, 3.7, 3.9, 4, 4, 4, 4.1, 4.2, 4.3, 4.7, 4.8, 4.8, 4.8, 4.7, 4.6], do=ra, z=6, kret=.4, seed=3, zakryte=[(0, F((-3.65, 53.8))), (F((-2.58, 16.9)), 1)], **W); T.wzarysie(ba, skF)
    mb = Z('z-posrodkowa-odlokciowa', f((.05, 35.2), (-.75, 33.9), (-2.0, 32.0), (-3.0, 29.9), (-3.2, 28.2)), (3.6, 4.3), do=ba, z=6, poczatek='laczy', **W)
    mc = Z('z-posrodkowa-odpromieniowa', f((.05, 35.2), (1.0, 33.7), (2.1, 31.9), (2.85, 29.4), (2.86, 28)), (2.7, 2.9), do=ce, z=6, poczatek='laczy', **W)
    ma = Z('z-posrodkowa-przedramienia', f((.75, 60.2), (.55, 57), (.5, 53), (.25, 49), (-.05, 44.5), (.05, 40), (.1, 37), (.05, 35.2)), [2, 2.3, 2.7, 2.9, 3.1, 3.3, 3.5, 3.6], do=mb, z=6, kret=.7, klin=False, **W)
    ac = Z('z-odpromieniowa-dodatkowa', f((4.2, 49.4), (5.6, 46.4), (5.05, 43.6), (4.85, 40.5), (4.75, 37), (4.25, 33.6), (3.5, 31), (3.05, 29.2)), (2.1, 2.7), do=ce, z=6, kret=.5, seed=4, zakryte=[(0, F((5.6, 46.4)))], **W); T.wzarysie(ac, skF)
    Z('z-posrodkowa-gleboka-lokcia', f((-1.75, 36.4), (-1.55, 35.2), (-1.35, 34.1), (-1.15, 33.2)), (2.4, 2.4), do=mb, z=6, g=1, poczatek='laczy', zakryte=[(0, .62)], **W)
    tb = Z('z-odlokciowa-tylna-przedramienia', f((-4.0, 45), (-5.6, 41.4), (-5.0, 38.8), (-4.85, 36), (-4.6, 34), (-4.1, 31.4), (-3.55, 29.8)), (2.1, 2.8), do=ba, z=6, kret=.4, seed=6, zakryte=[(0, F((-5.6, 41.4)))], **W); T.wzarysie(tb, skF)
    # oczka sieci przedramienia i ramienia (drobne dopływy)
    N = lambda i, q, r, do, zp=None, p=2, s=1, **k: Z(i, f(*q), r, do=do, zp=zp, z=6, p=p, kret=.5, seed=s, **{**W, **k})
    N('z-posrodkowa-przedramienia', [(-2.95, 50.4), (-2.0, 47.6), (-.9, 45), (-.02, 42.6)], (1.7, 1.9), ma, ba, 1)
    N('z-odpromieniowa', [(.35, 50), (1.5, 47.4), (2.7, 45.6), (3.42, 43)], (1.5, 1.8), ce, ma, 1, 2)
    N('z-odlokciowa', [(-.05, 45.5), (-1.3, 42), (-2.7, 39.4), (-3.95, 36.4)], (1.4, 1.8), ba, ma, 2, 3)
    N('z-posrodkowa-przedramienia', [(3.72, 47.6), (2.6, 42.6), (1.2, 40), (.07, 38.2)], (1.3, 1.7), ma, ce, 2, 4)
    N('z-posrodkowa-przedramienia', [(-1.5, 55.8), (-.7, 53), (.1, 51.2), (.3, 49.4)], (1.2, 1.6), ma, None, 2, 5); N('z-odpromieniowa', [(2.0, 57.4), (2.4, 54.6), (3.2, 52.4), (3.7, 50)], (1.2, 1.6), ce, None, 2, 6)
    N('z-odpromieniowa', [(.3, 22), (1.2, 19.4), (2.1, 17), (2.45, 15.6)], (1.1, 1.6), ce, None, 2, 7); N('z-odpromieniowa', [(3.9, 25), (3.7, 21), (3.3, 17.4), (2.6, 15.4)], (1.1, 1.6), ce, None, 2, 8)
    N('z-odlokciowa', [(.1, 27), (-.7, 25), (-1.9, 23.6), (-2.62, 21.8)], (1.1, 1.6), ba, None, 2, 9); N('z-odlokciowa', [(-4.0, 24), (-3.6, 22), (-3.0, 20.6), (-2.6, 19.4)], (1.1, 1.5), ba, None, 2, 10)
    for q, r in (([(3.9, 1), (2.6, 2.6), (.9, 3.6), (-.6, 4.2)], 1.6), ([(3.6, 6.6), (2.7, 7.0), (1.9, 7.8), (1.35, 8.4)], 1.4)):                    # z barku
        Z('z-odpromieniowa', t(*q) if r > 1.5 else f(*q), (1., r), do=ce, z=6, p=2, kret=.5, **W)
    # dłoń: żyły brzeżne i skórna sieć dłoniowa
    kc = Z('z-odpromieniowa-kciuka', f(*hc((38, 868), (32, 800), (58, 690), (92, 580), (150, 470), (206, 400), (238, 345))), (1.6, 2.8), do=ce, z=6, zakryte=[(F(h(128, 520)), 1)], **W); T.wzarysie(kc, skF)
    sv = Z('z-odlokciowa-palca-malego', f(*hc((620, 860), (597, 760), (584, 670), (576, 596), (596, 515), (556, 430), (524, 330))), (1.5, 2.7), do=ba, z=6, zakryte=[(F(h(594, 520)), 1)], **W); T.wzarysie(sv, skF)
    dl = ksztalt(f(*hc((262, 330), (330, 300), (430, 300), (500, 350), (548, 470), (585, 640), (520, 700), (420, 742), (330, 748), (262, 705), (238, 590), (150, 610), (140, 520), (205, 410))))
    siec(T, 'z-posrodkowa-przedramienia', [(c, .95) for c in plaster(dl, 12, 4, .30, .45)], r=1., do=ma, ujscie=F((.75, 60.2)), pole=dl, z=5, p=2, **W)
    q = lambda *a: f(*hc(*a))
    Z('z-odpromieniowa-kciuka', q((222, 575), (180, 580), (130, 575), (92, 580)), (1., 1.3), do=kc, z=6, p=2, **W); Z('z-odlokciowa-palca-malego', q((520, 600), (550, 603), (576, 600)), (1., 1.3), do=sv, z=6, p=2, **W)
    for i in (2, 3, 4, 5):                               # palce: dwa pieńki boczne -> żż. międzygłowowe, odchylają się na grzbiet
        a, b_ = RK.PAL[i][0]; e = RK.PAL[i][2][1]; w0 = 31 if i < 5 else 26; w1 = 21 if i < 5 else 17
        for s in (-1, 1):
            c = Z('z-miedzyglowowe-reki', q((e[0]+s*8, e[1]-6), (e[0]+s*w1, e[1]-40), (RK.PAL[i][1][1][0]+s*w1*1.1, RK.PAL[i][1][1][1]), (b_[0]+s*w1*1.25, b_[1]), ((a[0]+b_[0])/2+s*w0*.95, (a[1]+b_[1])/2), *(((a[0]+s*(w0+7), a[1]+45), (a[0]+s*(w0+12), a[1]+12)) if (i, s) != (5, 1) else ((a[0]+s*w0*1.02, a[1]+70),))), (.8, 1.7), z=6, p=2, koniec='laczy', kret=.5, seed=i*2+s, zakryte=[(.84, 1)], **W)
            if s < 0: c0 = c
        for u_ in (.22, .42, .60): Z('z-miedzyglowowe-reki', [T.punkt(c0, u_), tuple((x+y)/2+d for x, y, d in zip(T.punkt(c0, u_), T.punkt(c, u_+.05), (0, 3.2))), T.punkt(c, u_+.05)], .8, do=c, zp=c0, z=6, p=3, **W)

    # ================= TYŁ
    W = dict(w='tyl'); f = lambda *q: m(B, q); q = lambda *a: m(B, hc(*a))
    ce = Z('z-odpromieniowa', q((282, 440), (262, 392), (238, 322), (222, 250))+f((3.55, 55.4), (3.65, 53), (3.95, 50.8), (4.9, 48.8), (4.0, 45.8)), [3.6, 4.2, 4.6, 4.7, 4.7, 4.7, 4.7, 4.6, 4.5], z=6, koniec='laczy', poczatek='laczy', zakryte=[(B((4.9, 48.8)), 1)], **W); T.wzarysie(ce, skB)
    ba = Z('z-odlokciowa', q((492, 430), (508, 380), (520, 310), (524, 240))+f((-2.2, 55.6), (-2.55, 53), (-3.0, 50.6), (-4.4, 48.6), (-3.6, 45.4)), [3.6, 4.4, 5, 5.1, 5.2, 5.2, 5.2, 5.1, 5], z=6, koniec='laczy', poczatek='laczy', zakryte=[(B((-4.4, 48.6)), 1)], **W); T.wzarysie(ba, skB)
    lk = Z('z-luk-grzbietowy-srodrecza', q((492, 430), (474, 500), (430, 545), (380, 556), (328, 530), (296, 480), (282, 440)), (4, 4), do=ce, zp=ba, z=6, klin=False, **W)
    kc = Z('z-odpromieniowa-kciuka', q((40, 830), (52, 750), (84, 655), (112, 585), (166, 476), (206, 402), (238, 328)), (2.1, 3.9), do=ce, z=6, kret=.6, **W)
    sv = Z('z-odlokciowa-palca-malego', q((622, 850), (606, 780), (590, 690), (570, 590), (552, 480), (532, 390), (520, 310)), (1.7, 3.6), do=ba, z=6, kret=.6, seed=2, **W)
    G = 'z-grzbietowe-srodrecza'; ms = [Z(G, q(*a), (2.6, 3.1), do=lk if i else ce, z=6, kret=.7, seed=i, **W) for i, a in enumerate((((222, 738), (232, 640), (244, 540), (272, 415)), ((318, 772), (316, 690), (320, 610), (330, 532)), ((424, 758), (412, 690), (398, 620), (392, 556)), ((516, 716), (500, 650), (480, 580), (456, 522))))]
    webs = {2: (ms[0], ms[1], (222, 738), (318, 772)), 3: (ms[1], ms[2], (318, 772), (424, 758)), 4: (ms[2], ms[3], (424, 758), (516, 716)), 5: (ms[3], sv, (516, 716), (598, 735))}
    for i, (l, r, wl, wr) in webs.items():                          # łuki grzbietowe palców (wypukłe ku końcowi palca) i sieć palca
        a, b_ = RK.PAL[i][0]; c = (a[0]*.42+b_[0]*.58, a[1]*.42+b_[1]*.58); s = 24 if i < 5 else 20
        lu = Z(G, q(wr, ((wr[0]+c[0]+s)/2+4, wr[1]+42), (c[0]+s, c[1]-18), (c[0], c[1]+12), (c[0]-s, c[1]-18), ((wl[0]+c[0]-s)/2-4, wl[1]+42), wl), (2., 2.2), do=l, zp=r, z=6, **W)
        palec(T, G, lu, q, [(c[0], c[1]+12), b_, RK.PAL[i][2][0], RK.PAL[i][2][1]], 25 if i < 5 else 20, i, W)
    palec(T, 'z-odpromieniowa-kciuka', kc, q, [(98, 660), (66, 782), (62, 791), (44, 880)], 26, 1, W, B(h(84, 655)))
    for i, a in enumerate((((300, 846), (308, 810), (318, 778)), ((342, 852), (330, 812), (319, 780)), ((407, 834), (414, 796), (424, 764)), ((450, 824), (438, 790), (425, 764)), ((506, 796), (508, 756), (516, 722)), ((536, 772), (526, 744), (517, 720)))):
        Z('z-miedzyglowowe-reki', q(*a), (1.7, 2.1), do=ms[1+i//2], z=5, zakryte=[(0, .45)], poczatek='laczy', **W)
    # sieć na grzbiecie ręki i przedramienia
    N = lambda i, a, r, do, zp=None, p=2, s=1, k=f: Z(i, k(*a), r, do=do, zp=zp, z=6, p=p, kret=.6, seed=s, **W)
    N(G, [(318, 640), (356, 612), (400, 640)], (1.4, 1.5), ms[2], ms[1], 2, 1, q); N(G, [(412, 690), (448, 640), (484, 594)], (1.5, 1.6), ms[3], ms[2], 2, 2, q); N(G, [(234, 625), (272, 590), (318, 600)], (1.4, 1.6), ms[1], ms[0], 2, 3, q)
    N('z-odlokciowa', [(396, 552), (420, 470), (470, 380), (516, 300)], (1.8, 2.4), ba, lk, 1, 4, q); N('z-odpromieniowa', [(330, 532), (322, 440), (280, 340), (230, 290)], (1.6, 2.2), ce, lk, 1, 5, q)
    tb = Z('z-odlokciowa-tylna-przedramienia', q((470, 380), (468, 300), (476, 220))+f((-1.7, 54), (-2.1, 50), (-2.6, 45.6), (-3.3, 41), (-4.1, 37.2), (-4.6, 34.8), (-5.8, 32.8), (-4.4, 30.2)), (2.4, 3.6), z=6, kret=.7, seed=3, koniec='laczy', poczatek='cienki', zakryte=[(B((-5.8, 32.8)), 1)], **W); T.wzarysie(tb, skB)
    ac = Z('z-odpromieniowa-dodatkowa', q((330, 330), (322, 240), (300, 160))+f((2.35, 53), (2.9, 49.4), (3.55, 45.4), (4.2, 41.8), (4.7, 38.8), (6.1, 36), (4.6, 32.8)), (2., 3.2), z=6, kret=.7, seed=5, koniec='laczy', zakryte=[(B((6.1, 36)), 1)], **W); T.wzarysie(ac, skB)
    N('z-odpromieniowa-dodatkowa', [(-1.95, 51), (-.6, 47.6), (1.3, 45.4), (3.2, 47.4)], (1.5, 1.9), ac, tb, 1, 6); N('z-odlokciowa-tylna-przedramienia', [(3.3, 46.6), (1.6, 42.4), (-.9, 40), (-3.35, 40)], (1.5, 1.9), tb, ac, 1, 7)
    N('z-odlokciowa-tylna-przedramienia', [(1.0, 41.6), (.8, 37), (-1.4, 35.6), (-4.1, 37.5)], (1.3, 1.8), tb, None, 2, 8); N('z-odpromieniowa-dodatkowa', [(1.0, 35.4), (2.2, 37.4), (3.3, 40.2), (4.1, 42.4)], (1.2, 1.7), ac, None, 2, 9)

    # ================= WSTAWKI
    for id_, U_ in (('typ-y', TY), ('typ-n', TN)):
        W = dict(w=id_); f = lambda *a, U_=U_: m(U_, a); gora, dol = 26.9, 37.6
        ba = Z('z-odlokciowa', f((-3.95, dol), (-3.95, 35.5), (-3.75, 32.6), (-3.35, 29.4), (-3.0, gora)), [4, 4.1, 4.3, 5, 5.2], z=6, poczatek='przeciety', **W)
        if id_ == 'typ-y':
            up = Z('z-odpromieniowa', f((2.15, 31.6), (2.85, 29.4), (2.95, gora)), (3.0, 3.2), z=6, poczatek='laczy', **W)
            mb = Z('z-posrodkowa-odlokciowa', f((.35, 34.4), (-.7, 33.3), (-2.1, 31.5), (-3.05, 29.7), (-3.25, 28.6)), (4.4, 4.8), do=ba, z=6, poczatek='laczy', **W)
            Z('z-posrodkowa-odpromieniowa', f((.35, 34.4), (1.2, 33.0), (2.15, 31.6), (2.65, 30.2)), (2.8, 2.9), do=up, z=6, poczatek='laczy', klin=False, **W)
            Z('z-odpromieniowa', f((2.3, dol), (1.9, 36.6), (1.1, 35.3), (.35, 34.4)), (4.2, 4.4), do=mb, z=6, poczatek='przeciety', klin=False, **W)
            Z('z-odpromieniowa-dodatkowa', f((4.6, dol), (4.4, 35), (3.7, 32), (2.95, 29.6), (2.92, 28.7)), (2.4, 2.8), do=up, z=6, poczatek='przeciety', **W)
            ma = Z('z-posrodkowa-przedramienia', f((-1.7, dol), (-1.95, 35.6), (-2.2, 33.4), (-2.45, 31)), (2., 2.2), do=mb, z=6, poczatek='przeciety', **W)
            Z('z-posrodkowa-gleboka-lokcia', f((-1.35, 35.6), (-1.3, 34.6), (-1.25, 33.6), (-1.1, 32.85)), (2.4, 2.4), do=mb, z=6, g=1, poczatek='laczy', zakryte=[(0, .66)], **W)
        else:
            ce = Z('z-odpromieniowa', f((3.05, dol), (2.95, 36.8), (3.1, 34.4), (3.15, 31.6), (2.95, 29), (2.95, gora)), [4.4, 4.3, 3.1, 3., 3., 3.1], z=6, poczatek='przeciety', **W)
            mu = Z('z-posrodkowa-lokcia', f((2.95, 36.9), (1.9, 35.8), (.2, 34.1), (-1.6, 32.1), (-2.95, 29.8), (-3.25, 28.6)), (4.4, 4.9), do=ba, zp=ce, z=6, klin=False, **W)
            ma = Z('z-posrodkowa-przedramienia', f((-.1, dol), (-.25, 36.6), (-.4, 35), (-.55, 33.4)), (2.6, 2.8), do=mu, z=6, poczatek='przeciety', **W)
            Z('z-posrodkowa-gleboka-lokcia', f((1.0, 36.8), (.95, 35.8), (.9, 34.9)), (2.4, 2.4), do=mu, z=6, g=1, poczatek='laczy', zakryte=[(0, .4)], **W)

    # ================= podpisy
    p = T.podpis; a = dict(w='przod')
    p('z-odpromieniowa', 368, 330, 'l', F((2.75, 18)), **a); p('z-odlokciowa', 172, 470, 'p', F((-2.9, 25.8)), **a)
    p('z-posrodkowa-odpromieniowa', 402, 520, 'l', F((1.7, 32.6)), **a); p('z-posrodkowa-odlokciowa', 172, 545, 'p', F((-2.0, 32.0)), **a)
    p('z-posrodkowa-przedramienia', 176, 735, 'p', F((-.05, 44.5)), **a); p('z-odpromieniowa-dodatkowa', 412, 625, 'l', F((4.8, 40)), **a)
    p('z-odlokciowa-tylna-przedramienia', 172, 645, 'p', F((-4.8, 37)), p=2, **a); p('z-posrodkowa-gleboka-lokcia', 172, 595, 'p', F((-1.4, 34.6)), p=2, **a)
    p('z-odpromieniowa-kciuka', 478, 990, 'l', F(h(62, 690)), p=2, **a); p('z-odlokciowa-palca-malego', 230, 1010, 'p', F(h(598, 740)), p=2, **a); p('z-miedzyglowowe-reki', 250, 1085, 'p', F(h(545, 850)), p=2, **a)
    p('z-pachowa', 60, 40, 'p', T0((-9.0, -1.5)), p=2, **a); p('z-ramienne', 172, 372, 'p', F((-2.62, 14.4)), p=2, **a)
    a = dict(w='tyl')
    p('z-luk-grzbietowy-srodrecza', 915, 690, 'l', B(h(430, 545)), **a); p('z-grzbietowe-srodrecza', 915, 775, 'l', B(h(498, 645)), **a); p('z-miedzyglowowe-reki', 915, 845, 'l', B(h(536, 772)), **a)
    p('z-odpromieniowa-kciuka', 622, 640, 'p', B(h(140, 528)), **a); p('z-odpromieniowa', 655, 535, 'p', B((3.6, 54)), **a); p('z-odlokciowa', 905, 500, 'l', B((-2.6, 53)), **a)
    p('z-odlokciowa-palca-malego', 915, 605, 'l', B(h(545, 440)), **a); p('z-odlokciowa-tylna-przedramienia', 905, 230, 'l', B((-3.2, 41)), **a); p('z-odpromieniowa-dodatkowa', 680, 330, 'p', B((3.6, 45.2)), **a)
    a = dict(w='typ-y')
    p('z-posrodkowa-odlokciowa', 566, 1138, 'p', TY((-1.5, 32.4)), **a); p('z-posrodkowa-odpromieniowa', 746, 1010, 'l', TY((1.6, 32.4)), p=2, **a); p('z-odpromieniowa', 746, 1165, 'l', TY((1.9, 36.6)), p=2, **a); p('z-odpromieniowa-dodatkowa', 746, 1100, 'l', TY((4.3, 34.6)), p=2, **a); p('z-odlokciowa', 566, 1045, 'p', TY((-3.4, 29.6)), p=2, **a); p('z-posrodkowa-przedramienia', 566, 1200, 'p', TY((-1.72, 37)), p=2, **a)
    a = dict(w='typ-n')
    p('z-posrodkowa-lokcia', 978, 1052, 'l', TN((.2, 34.1)), **a); p('z-odpromieniowa', 978, 1130, 'l', TN((2.95, 36.8)), p=2, **a); p('z-odlokciowa', 795, 1010, 'p', TN((-3.3, 29)), p=2, **a); p('z-posrodkowa-przedramienia', 795, 1180, 'p', TN((-.2, 36.8)), p=2, **a); p('z-posrodkowa-gleboka-lokcia', 978, 1185, 'l', TN((.95, 35.6)), p=2, **a)
    b = T.napis_tla; q = lambda n, U_, c, la, pp=2: b(n, U_(c)[0], U_(c)[1], 's', la=la, p=pp)
    b('trójkąt naramienno-piersiowy', 190, 22, 'l', T0((-6.4, -1.9)), 'trigonum deltoideopectorale', 2); q('m. piersiowy większy', T0, (-10, 6), 'm. pectoralis major'); q('m. naramienny', F, (2.6, 4.3), 'm. deltoideus')
    q('m. dwugłowy ramienia', F, (.4, 19), 'm. biceps brachii'); b('otwór w powięzi ramienia', 172, 398, 'p', F((-2.62, 17)), None, 2); b('rozcięgno m. dwugłowego', 402, 470, 'l', F((-.3, 30.6)), 'aponeurosis m. bicipitis brachii', 3)
    q('m. ramienno-promieniowy', F, (3.7, 38), 'm. brachioradialis', 3); q('rozcięgno dłoniowe', F, h(376, 560), 'aponeurosis palmaris', 3); q('kłąb kciuka', F, h(180, 500), 'thenar', 3)
    q('wyrostek łokciowy', B, (-.8, 31), 'olecranon'); q('troczek prostowników', B, (.4, 56), 'retinaculum extensorum', 3); q('m. prostownik palców', B, (1.9, 40), 'm. extensor digitorum', 3); b('tabakierka anatomiczna', 640, 580, 'p', B(h(262, 320)), None, 2)
    T.przejscie('pacha', 'z-pachowa', 330, 30, 'g', 'Bark i dół pachowy'); T.przejscie('ramie', 'z-ramienne', 60, 330, 'l', 'Ramię – żyły głębokie'); T.przejscie('reka', 'z-luk-grzbietowy-srodrecza', 985, 905, 'p', 'Ręka')
    return T

if __name__ == '__main__':
    podklad(); zapisz_gladko(naczynia(), 'zyly-kg.zyly')
