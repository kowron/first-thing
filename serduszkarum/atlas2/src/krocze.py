#!/usr/bin/env python3
"""Tablica 23 „krocze”: krocze męskie od dołu, prącie z boku i w przekroju, krocze żeńskie. Fakty: Bochenek t. V, s. 408–413."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T7_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ = '--naczynia' in sys.argv
H = 960; M = {}; F = {}; KP = {}
VM = Uk(700, 572, 37, 1); VF = Uk(187, 735, 20.5, 1)      # x+ = lewa strona ciała (prawa strona rysunku), y+ ku tyłowi; odbyt ok. (0, 1)
MIES = 'miesien'
JAMISTE = ('#8c5a63', '#c79aa0', '#ead0d0', '#6d434c')
def lu(p, zn): return [(zn*x, y) for x, y in p]

ODN = [(4.35, -.7), (3.75, -2.8), (2.85, -4.9), (2.02, -6.6), (1.15, -8.0), (.65, -9.0)]          # odnoga ciała jamistego (lewa)

def krocze(P, U, K, m):
    """m=True męskie, False żeńskie. Prawa strona ciała (lewa rysunku): mięśnie i tłuszcz; lewa: preparat głęboki."""
    k = U.k/37; S = lambda *p: ksztalt(U(list(p)), 2); Z = lambda zn, *p: ksztalt(U(lu(p, zn)), 2); c = lambda a, b, r, q: (a*k, b*k, r*k, q)
    # skóra i okno
    # skóra wypełnia całe pole (uda odwiedzione na boki), tylko pośladki mają obrys
    og = [(0, -18), (14, -18), (14, -2), (12.0, 1.5), (10.2, 4.2), (8.4, 6.8), (5.8, 8.5), (3.0, 9.3), (.9, 9.2), (0, 8.7)]
    sk = ksztalt(U(og+[(-x, y) for x, y in og[::-1] if x]), 3)
    P.bryla(sk, 'skora', r=34*k, wyp=.45, plamy=.8, kontur=1.4*k+.2, konturop=.8, cien=c(6, 10, 12, .2))
    P.plama(ksztalt(U([(0, -10.5), (4.5, -9.5), (7.0, -6), (8.6, 0), (8.4, 4), (6, 7.4), (0, 8.4), (-6, 7.4), (-8.4, 4), (-8.6, 0), (-7, -6), (-4.5, -9.5)])), '#dfb096', .4, 24*k)
    for zn in (-1, 1): P.kreska(U(lu([(3.6, -9.6), (5.6, -8.8), (7.6, -7.0), (9.6, -4.4)], zn)), '#a3745a', 7*k, .35)
    wo = [(0, -9.6), (2.2, -9.3), (4.2, -8.2), (5.7, -6.0), (6.8, -3.0), (7.6, .4), (7.7, 3.4), (6.4, 6.0), (3.6, 7.6), (1.0, 7.4), (0, 7.0)]
    ok = ksztalt(U(wo+[(-x, y) for x, y in wo[::-1] if x]), 3)
    P.bryla(ok, 'tluszcz', r=11*k, wyp=.7, faktura=1.3, ziarno=5*k, plamy=1.4, kontur=1.2*k, cien=c(-2, -3, 4, .28))
    P.bryla(gladko(ok.buffer(-12*k), 8*k), ('#8f544a', '#bf8375', '#dcae9e', '#6d3a32'), r=12*k, wyp=.3, faktura=.5, ziarno=9*k, plamy=1.4, kontur=1.0*k)
    for zn in (-1, 1):
        # przywodziciele uda odcięte przy gałęzi kulszowo-łonowej
        g = Z(zn, (2.2, -8.0), (4.0, -8.0), (5.3, -6.0), (6.3, -3.0), (7.0, -.4), (6.2, .6), (5.2, -.4), (4.6, -2.4), (3.7, -4.6), (2.6, -6.6))
        wachlarz(P, g, U(lu([(2.4, -7.0), (3.8, -4.6), (5.0, -1.2)], zn)), U(lu([(4.2, -7.9), (6.0, -4.0), (7.0, -.4)], zn)), n=130, r=20*k, cien=c(3, 5, 6, .3))
        # m. pośladkowy wielki
        g = Z(zn, (.35, 5.0), (1.6, 4.7), (3.4, 3.9), (5.2, 2.6), (6.9, .9), (7.5, 1.2), (7.45, 3.4), (6.2, 5.8), (3.5, 7.35), (1.0, 7.15), (.3, 6.6))
        wachlarz(P, g, U(lu([(.5, 5.2), (.5, 6.0), (.6, 6.9)], zn)), U(lu([(6.9, 1.2), (7.3, 2.8), (6.4, 5.4)], zn)), n=200, r=22*k, cien=c(3, -4, 7, .34))
        K['posl%d' % zn] = g
    # dźwigacz odbytu (lejek) i ściana boczna dołu kulszowo-odbytniczego
    for zn in (-1, 1):
        g = Z(zn, (3.7, -1.5), (4.3, -.2), (4.5, 1.6), (4.6, 3.0), (3.6, 3.9), (2.6, 3.6), (2.4, 1), (2.9, -1.2))
        wachlarz(P, g, U(lu([(3.9, -1.3), (4.4, .6), (4.4, 2.8)], zn)), U(lu([(2.9, 3.2), (3.4, 3.7), (4.0, 3.6)], zn)), n=70, r=12*k, cien=None, paleta=('#6b332f', '#a96a5f', '#cc9486', '#4d211f'))
        K['zasl%d' % zn] = g; P.plama(g, '#4a2320', .30, 6*k)
        g = Z(zn, (.3, -1.5), (1.8, -1.55), (3.3, -1.5), (3.75, -.3), (3.75, 1.6), (3.3, 3.2), (2.2, 4.2), (.9, 4.9), (.2, 4.9), (.4, 1))
        wachlarz(P, g, U(lu([(3.3, -1.4), (3.7, .2), (3.6, 2.2), (2.6, 3.9), (1.2, 4.7)], zn)), U(lu([(1.1, -.6), (1.4, .4), (1.4, 1.6), (1.0, 3.0), (.3, 4.2)], zn)), n=230, r=18*k, cien=c(4, 5, 7, .42), wyg=.03, w_moc=1.1)
    P.bryla(szereg(U([(0, 3.4), (0, 4.4), (0, 5.4)]), [6*k, 5*k, 8*k]), 'sciegno', r=6*k, cien=c(2, 3, 4, .3), kontur=1.0*k)
    P.bryla(S((-.42, 4.9), (.42, 4.9), (.55, 5.7), (.45, 6.8), (-.45, 6.8), (-.55, 5.7)), 'kosc', r=10*k, faktura=.3, ziarno=6*k, cien=c(2, 4, 4, .3), kontur=1.2*k)
    # kość: spojenie, gałęzie kulszowo-łonowe, guzy
    for zn in (-1, 1):
        g = Z(zn, (0, -7.0), (.9, -6.95), (1.9, -5.7), (2.9, -3.9), (3.6, -2.0), (3.75, -.6), (3.95, .9), (4.6, 1.65), (5.6, 1.5), (6.1, .5), (5.9, -.6), (5.1, -1.7), (4.6, -3.4), (3.7, -5.6), (2.6, -7.3), (1.4, -8.4), (0, -8.6))
        P.bryla(g, 'kosc', r=17*k, faktura=.34, ziarno=8*k, plamy=1.3, cien=c(4, 6, 7, .36), kontur=1.4*k); K['kosc%d' % zn] = g
    P.bryla(S((-.32, -8.5), (.32, -8.5), (.26, -7.0), (-.26, -7.0)), CHRZ, r=6*k, kontur=1.0*k)
    # więzadło krzyżowo-guzowe
    for zn in (-1, 1):
        g = Z(zn, (4.1, 1.3), (5.2, 1.7), (4.4, 3.2), (3.0, 4.8), (1.2, 6.2), (.5, 6.4), (.5, 5.4), (1.8, 4.5), (3.2, 3.0))
        if zn == 1: wachlarz(P, g, U(lu([(4.2, 1.4), (5.1, 1.7)], zn)), U(lu([(.6, 5.5), (.6, 6.3)], zn)), n=70, paleta='sciegno', r=8*k, cien=c(3, 5, 5, .36)); K['wkg'] = g
    # przepona moczowo-płciowa
    pr = S((0, -6.75), (.95, -6.6), (1.95, -5.3), (2.95, -3.5), (3.75, -1.7), (3.5, -1.25), (1.8, -1.45), (0, -1.55), (-1.8, -1.45), (-3.5, -1.25), (-3.75, -1.7), (-2.95, -3.5), (-1.95, -5.3), (-.95, -6.6))
    wl = [U([(-3.4+(y+1.6)*.55 if False else -w, y), (0, y+.12), (w, y)]) for y in np.linspace(-6.4, -1.5, 34) for w in [np.interp(y, [-6.7, -5.3, -3.5, -1.5], [.9, 1.95, 2.95, 3.7])]]
    P.bryla(pr, ('#94524a', '#d0998b', '#efcdbd', '#6c3831'), r=14*k, wyp=.4, wlokna=[krzywa(w, 6) for w in wl], w_moc=.7, cien=c(3, 5, 6, .34), kontur=1.3*k); K['przepona'] = pr
    P.bryla(S((-.95, -6.6), (0, -6.75), (.95, -6.6), (1.15, -6.2), (0, -6.3), (-1.15, -6.2)), 'sciegno', r=5*k, cien=c(1, 2, 3, .3), kontur=1.0*k)
    if m: cialo_m(P, U, K, k, S, Z, c)
    else: cialo_k(P, U, K, k, S, Z, c)
    # tłuszcz dołu kulszowo-odbytniczego po prawej stronie ciała
    g = Z(-1, (3.6, -1.0), (4.0, .4), (4.1, 1.8), (4.4, 2.6), (3.4, 3.9), (2.0, 4.7), (.9, 5.0), (1.2, 3.9), (1.75, 2.4), (1.8, .6), (1.5, -.8), (2.4, -1.15))
    P.bryla(g, 'tluszcz', r=16*k, wyp=.7, faktura=2.0, ziarno=6*k, plamy=1.6, cien=c(3, 5, 6, .34), kontur=1.2*k)
    # zwieracz zewnętrzny i odbyt
    zw = S((0, -1.75), (.75, -1.15), (1.5, .1), (1.62, 1.2), (1.3, 2.5), (.55, 3.6), (0, 4.0), (-.55, 3.6), (-1.3, 2.5), (-1.62, 1.2), (-1.5, .1), (-.75, -1.15))
    o0 = U(0, 1.1); wl = [krzywa([(o0[0]+a*k*37*math.sin(t), o0[1]-a*1.72*k*37*math.cos(t)) for t in np.linspace(t0, t0+1.6, 7)], 5) for a in np.linspace(.3, 1.6, 12) for t0 in np.linspace(0, 6.28, 9)]
    P.bryla(zw, MIES, r=14*k, wlokna=wl, w_moc=.8, cien=c(4, 6, 7, .38), kontur=1.3*k); K['zwieracz'] = zw
    s = S((0, -.2), (.55, .2), (.72, 1.05), (.55, 1.85), (0, 2.3), (-.55, 1.85), (-.72, 1.05), (-.55, .2))
    P.bryla(s, ('#8f5c4c', '#c4917c', '#e2bca8', '#6b4033'), r=9*k, wyp=-.5, faktura=.5, ziarno=4*k, kontur=1.0*k, konturop=.6)
    rnd = random.Random(3)
    for i in range(17):
        a = 6.283*i/17+rnd.uniform(-.12, .12); r0, r1 = rnd.uniform(.12, .3), rnd.uniform(.75, 1.1)
        P.kreska([(o0[0]+k*r*(21*math.cos(a+.25*(r-r0))), o0[1]+k*r*(38*math.sin(a+.25*(r-r0)))) for r in (r0, (r0+r1)/2, r1)], '#5f382c', rnd.uniform(1.6, 3)*k, .38)
    P.dolek(S((-.02, .82), (.1, .95), (.05, 1.15), (.12, 1.32), (-.03, 1.42), (-.1, 1.2), (-.05, 1.02)), .7, 3*k, '#4a2620')

def cialo_m(P, U, K, k, S, Z, c):
    # odnogi ciał jamistych
    for zn in (-1, 1):
        g = szereg(U(lu(ODN, zn)), [15*k, 20*k, 23*k, 23*k, 25*k, 27*k]); P.bryla(g, ('#9b8c86', '#ded2cb', '#fbf5f0', '#6f605b'), r=24*k, plamy=1, faktura=.15, cien=c(4, 7, 7, .38), kontur=1.4*k); K['odn%d' % zn] = g
    # opuszka i ciało gąbczaste
    op = S((0, -1.75), (.75, -1.9), (1.28, -2.6), (1.3, -3.4), (1.08, -4.4), (.88, -5.6), (.8, -7.0), (.78, -9.4), (-.78, -9.4), (-.8, -7.0), (-.88, -5.6), (-1.08, -4.4), (-1.3, -3.4), (-1.28, -2.6), (-.75, -1.9))
    P.bryla(op, JAMISTE, r=34*k, faktura=.35, ziarno=5*k, plamy=1.2, cien=c(5, 8, 8, .42), kontur=1.5*k); K['opuszka'] = op
    # prawa strona ciała: mięśnie
    ik = P.miesien(U(lu([(4.7, .1), (4.5, -2.0), (3.5, -4.4), (2.3, -6.4), (1.3, -7.8)], -1)), U(lu([(3.9, .3), (3.3, -2.2), (2.35, -4.2), (1.4, -5.9), (.8, -7.2)], -1)), n=30, sciegna=(.05, .16), w_moc=.9, cien=c(4, 6, 6, .38))
    og = P.miesien(U([(0, -1.7), (-1.15, -2.2), (-1.42, -3.4), (-1.2, -4.8), (-1.05, -6.4), (-1.35, -7.6)]), U([(0, -1.7), (0, -2.6), (0, -3.6), (0, -4.9), (0, -5.8), (-.35, -6.6)]), n=34, sciegna=(.04, .06), w_moc=.9, cien=c(4, 6, 6, .38))
    P.kreska(U([(0, -1.8), (.02, -3.5), (0, -6.0)]), '#f6e8d2', 3*k, .7)
    pp = P.miesien(U(lu([(4.3, -.9), (2.6, -1.5), (.9, -1.95), (0, -2.0)], -1)), U(lu([(4.2, -.1), (2.6, -.75), (.9, -1.3), (0, -1.45)], -1)), n=22, sciegna=(.08, .16), w_moc=.9, cien=c(4, 6, 6, .4))
    K['mies_p'] = unary_union([ik, og, pp])
    P.miesien(U([(1.25, -1.35), (.7, -1.4), (0, -1.45)]), U([(1.25, -1.85), (.7, -1.95), (0, -2.0)]), n=12, sciegna=(0, .2), w_moc=.9, cien=c(3, 4, 4, .34)); przeciecie(P, U([(1.28, -1.3), (1.32, -1.6), (1.25, -1.9)]), 4*k)
    P.bryla(affinity.scale(Point(U(0, -1.65)).buffer(1, 20), 14*k, 10*k), 'sciegno', r=8*k, cien=c(2, 3, 4, .3), kontur=1.0*k)
    # moszna uniesiona ku górze (powierzchnia tylna)
    mo = S((0, -7.6), (1.3, -7.5), (2.6, -7.8), (3.7, -8.8), (4.4, -10.3), (4.75, -12.2), (4.7, -14.5), (4.2, -18), (-4.2, -18), (-4.7, -14.5), (-4.75, -12.2), (-4.4, -10.3), (-3.7, -8.8), (-2.6, -7.8), (-1.3, -7.5))
    P.bryla(mo, ('#b98b72', '#e6c2ab', '#f9e6d8', '#8a5c46'), r=62*k, wyp=.95, faktura=.35, ziarno=8*k, plamy=1.8, cien=c(6, 9, 11, .4), kontur=1.6*k); K['moszna'] = mo
    rnd = random.Random(2)
    for i in range(120):                                  # zmarszczki skóry: drobne, poprzeczne, wygięte ku szwowi
        zn = rnd.choice((-1, 1)); y = rnd.uniform(-15.2, -8.2); x0 = rnd.uniform(.25, 3.4); L = rnd.uniform(.5, 1.5); w = np.interp(y, [-15, -12, -10, -8.6, -8], [4.4, 4.5, 4.1, 3.2, 2.4])
        if x0+L > w: continue
        q = [(zn*(x0+L*j/4), y-.10*(x0+L*j/4)**1.15+.09*math.sin(j*1.7+i)) for j in range(5)]
        P.kreska(U(q), '#94644c', rnd.uniform(1.6, 3.2)*k, .34); P.kreska(U([(a, b+.09) for a, b in q]), '#fff3e8', 1.8*k, .4)
    P.kreska(U([(0, -7.7), (.07, -8.8), (-.05, -9.9), (.06, -11.2), (-.05, -12.6), (.05, -14), (0, -15.6)]), '#94644c', 6*k, .5); P.kreska(U([(.14, -7.8), (.2, -8.8), (.08, -9.9), (.19, -11.2), (.08, -12.6), (.18, -14)]), '#fff3e8', 2.4*k, .5)

def cialo_k(P, U, K, k, S, Z, c):
    ODK = [(4.35, -.7), (3.75, -2.8), (2.85, -4.9), (1.8, -6.5), (.8, -7.35), (.1, -7.55)]
    for zn in (-1, 1):
        g = szereg(U(lu(ODK, zn)), [8*k, 11*k, 13*k, 14*k, 14*k, 13*k]); P.bryla(g, ('#9b8c86', '#ded2cb', '#fbf5f0', '#6f605b'), r=13*k, plamy=1, cien=c(4, 7, 7, .38), kontur=1.5*k); K['odn%d' % zn] = g
    # opuszka przedsionka
    for zn in (-1, 1):
        g = Z(zn, (.7, -6.5), (1.15, -6.0), (1.6, -4.8), (1.95, -3.4), (1.75, -2.5), (1.2, -2.35), (1.0, -3.4), (.85, -4.9)); P.bryla(g, JAMISTE, r=14*k, faktura=.35, ziarno=5*k, cien=c(4, 6, 7, .4), kontur=1.5*k); K['opuszka%d' % zn] = g
    # przedsionek: wargi mniejsze, ujście pochwy i cewki
    w = S((0, -7.1), (.7, -6.4), (.98, -5.0), (1.1, -3.6), (.8, -2.4), (0, -2.0), (-.8, -2.4), (-1.1, -3.6), (-.98, -5.0), (-.7, -6.4))
    P.bryla(w, ('#a8625a', '#dea196', '#f5d2c6', '#7a4038'), r=11*k, wyp=.9, cien=c(3, 5, 6, .36), kontur=1.5*k); K['przeds'] = w
    P.bryla(S((0, -6.3), (.5, -5.6), (.68, -4.4), (.7, -3.5), (.45, -2.7), (0, -2.5), (-.45, -2.7), (-.7, -3.5), (-.68, -4.4), (-.5, -5.6)), ('#9b524d', '#cf8d84', '#ebb9ad', '#6e3632'), r=9*k, wyp=-.6, kontur=1.2*k)
    P.dolek(S((0, -4.5), (.42, -3.9), (.4, -3.2), (0, -2.85), (-.4, -3.2), (-.42, -3.9)), .85, 5*k, '#4a1f1e'); P.dolek(Point(U(0, -5.25)).buffer(3.4*k), .8, 2*k, '#4a1f1e')
    P.bryla(S((0, -8.0), (.34, -7.7), (.34, -7.1), (0, -6.8), (-.34, -7.1), (-.34, -7.7)), ('#a8625a', '#e3aa9f', '#fadbd0', '#7a4038'), r=8*k, cien=c(2, 4, 4, .36), kontur=1.3*k)
    ik = P.miesien(U(lu([(4.65, .1), (4.3, -2.2), (3.3, -4.6), (2.1, -6.4), (1.1, -7.3)], -1)), U(lu([(4.0, .3), (3.35, -2.4), (2.4, -4.4), (1.5, -5.9), (.7, -6.9)], -1)), n=24, sciegna=(.05, .14), w_moc=.9, cien=c(4, 6, 6, .38))
    og = P.miesien(U(lu([(0, -1.75), (1.7, -2.3), (2.15, -3.5), (1.7, -5.2), (.9, -6.7)], -1)), U(lu([(0, -1.9), (1.0, -2.5), (1.15, -3.6), (1.0, -5.0), (.6, -6.5)], -1)), n=22, sciegna=(.05, .08), w_moc=.9, cien=c(4, 6, 6, .38))
    pp = P.miesien(U(lu([(4.3, -.9), (2.6, -1.5), (.9, -1.95), (0, -2.0)], -1)), U(lu([(4.2, -.1), (2.6, -.75), (.9, -1.3), (0, -1.45)], -1)), n=18, sciegna=(.08, .16), w_moc=.9, cien=c(4, 6, 6, .4))
    P.bryla(affinity.scale(Point(U(0, -1.65)).buffer(1, 20), 14*k, 9*k), 'sciegno', r=8*k, cien=c(2, 3, 4, .3), kontur=1.0*k)
    # warga większa lewa (odcięta, odchylona) – dochodzą do niej gałęzie wargowe tylne
    wg = Z(1, (1.7, -9.3), (3.0, -9.3), (4.3, -8.2), (5.3, -6.3), (5.6, -4.9), (4.7, -4.9), (3.9, -6.2), (2.8, -7.5)); P.bryla(wg, 'skora', r=14*k, wyp=.9, plamy=1, cien=c(4, 7, 8, .36), kontur=1.4*k); K['warga'] = wg

# ================================================================ prącie: z boku (z lewej strony; przód po lewej stronie rysunku) i przekrój
Pb = Uk(282, 122, 25, 1)      # 0,0 = dolny brzeg spojenia; x- ku żołędzi
def pracie(P):
    S = lambda *p: ksztalt(Pb(list(p)), 2)
    # przecięte spojenie i kość łonowa
    P.bryla(S((-.4, -2.9), (1.6, -3.4), (3.4, -2.6), (3.6, -.5), (2.6, 1.2), (1.2, 1.2), (.2, .2), (-.5, -1.2)), 'tluszcz', r=8, wyp=.6, faktura=1.2, ziarno=4, plamy=1.4, cien=(3, 4, 5, .25), kontur=1.1)
    gabka(P, S((-.1, -2.3), (.8, -2.7), (1.5, -2.0), (1.5, -.7), (.9, .1), (.2, -.2), (-.2, -1.1)), r=7, kora=3, ziarno=3.4)
    cj = S((2.9, 2.6), (1.9, 1.5), (.9, .7), (-.6, .25), (-2.6, .05), (-5.0, .0), (-7.0, .15), (-7.6, .6), (-7.6, 1.5), (-7.0, 1.95), (-5.0, 1.95), (-2.6, 1.95), (-.8, 2.0), (.6, 2.3), (1.6, 3.0), (2.4, 3.3))
    P.bryla(cj, ('#9b8c86', '#ded2cb', '#fbf5f0', '#6f605b'), r=22, plamy=1, faktura=.15, cien=(4, 7, 7, .34), kontur=1.4); KP['cj'] = cj
    cg = S((1.9, 3.5), (2.3, 2.95), (1.6, 2.5), (.4, 2.05), (-.8, 1.75), (-2.6, 1.62), (-5.0, 1.62), (-7.4, 1.62), (-7.5, 2.5), (-5.0, 2.72), (-2.6, 2.75), (-.8, 2.9), (.4, 3.5), (1.2, 3.85))
    P.bryla(cg, JAMISTE, r=14, faktura=.35, ziarno=4, cien=(4, 6, 6, .34), kontur=1.3); KP['cg'] = cg
    zo = S((-7.0, .15), (-7.35, -.25), (-8.0, -.25), (-9.2, .25), (-10.1, 1.1), (-10.3, 1.7), (-9.9, 2.3), (-8.9, 2.75), (-7.8, 2.8), (-7.3, 2.5), (-7.2, 1.4))
    P.bryla(zo, ('#a5605c', '#dba097', '#f6d2c8', '#74403c'), r=30, cien=(4, 6, 7, .34), kontur=1.4); KP['zol'] = zo
    P.kreska(Pb([(-7.3, .0), (-7.55, .8), (-7.6, 1.7), (-7.45, 2.6)]), '#74403c', 3, .4)
    # przekrój
    x, y = 117, 350; T_ = lambda *p: ksztalt([(x+a, y+b) for a, b in p], 2)
    sk = T_((0, -92), (52, -84), (88, -46), (94, 4), (76, 52), (34, 86), (0, 92), (-34, 86), (-76, 52), (-94, 4), (-88, -46), (-52, -84))
    P.bryla(sk, 'skora', r=9, wyp=.6, cien=(5, 8, 10, .25), kontur=1.6); P.bryla(sk.buffer(-6), ('#c9a98f', '#ecd6c2', '#fbf0e4', '#97755c'), r=5, wyp=.4, faktura=.5, ziarno=4, kontur=.8, konturop=.5)
    P.bryla(sk.buffer(-16), 'sciegno', r=4, wyp=.5, kontur=1.0); P.bryla(sk.buffer(-20), ('#c9b79a', '#ebdfc8', '#fbf5e6', '#94815f'), r=4, wyp=.3, kontur=.6, faktura=.5, ziarno=4)
    ci = T_((0, -46), (24, -50), (50, -40), (64, -12), (56, 16), (34, 30), (12, 27), (0, 22), (-12, 27), (-34, 30), (-56, 16), (-64, -12), (-50, -40), (-24, -50))
    P.bryla(ci, ('#a89a7c', '#dccdb0', '#f3e8d2', '#776a4e'), r=6, cien=(2, 3, 4, .3), kontur=1.4)
    for zn in (-1, 1): P.bryla(ci.buffer(-4.5).intersection(box(x+1.6, 0, x+99, 960) if zn > 0 else box(x-99, 0, x-1.6, 960)), JAMISTE, r=8, wyp=.45, faktura=2.6, ziarno=3.4, kontur=.7, konturop=.4)
    for j in range(8): P.kreska([(x-4, y-38+j*7), (x+4, y-40+j*7)], '#8c5a63', 2.2, .6)
    g = T_((0, 26), (20, 32), (28, 48), (20, 64), (0, 70), (-20, 64), (-28, 48), (-20, 32)); P.bryla(g, 'sciegno', r=5, cien=(2, 3, 3, .3), kontur=1.3); P.bryla(g.buffer(-3), JAMISTE, r=7, wyp=.5, faktura=2.4, ziarno=3, kontur=.6)
    P.bryla(T_((-10, 47), (0, 44.5), (10, 47), (0, 50.5)), ('#7e4a4a', '#b97f7a', '#dcaaa2', '#5a3030'), r=3, wyp=-.6, kontur=1.0)
    P.bryla(affinity.scale(Point(x, y-61).buffer(1, 20), 8, 6), ('#5c7899', '#9fb8d1', '#d6e3ee', '#3c5470'), r=4, kontur=1.1)

def naczynia_krocza(T, U, K, w, m, f):
    """Lewa strona ciała. f – mnożnik grubości, m – męskie."""
    N0 = T.naczynie; u = lambda *p: U(list(p)); W = dict(w=w)
    def N(id_, pts, r, **kw): return N0(id_, pts, tuple(q*f for q in r) if isinstance(r, tuple) else [q*f for q in r], **{**W, **kw})
    odn = K['odn1']; op = K['opuszka'] if m else K['opuszka1']
    # t. sromowa wewnętrzna: spod więzadła krzyżowo-guzowego, kanał sromowy (ściana boczna dołu), przepona, koniec pod spojeniem
    sr = N('t-sromowa-wewnetrzna', u((3.9, 4.9), (4.3, 3.9), (4.1, 2.8), (3.72, 1.7), (3.5, .6), (3.44, -.5), (3.34, -1.5), (2.98, -2.75), (2.4, -4.05), (1.8, -5.25), (1.42, -5.95)), (6.6, 5.), z=7, pod=[K['wkg'], K['kosc1']], poczatek='przeciety')
    # t. odbytnicza dolna (dwie–trzy gałęzie)
    o1 = N('t-odbytnicza-dolna', u((4.0, 2.5), (3.3, 2.6), (2.5, 2.45), (1.7, 2.1), (1.15, 1.85)), (3.8, 1.7), od=sr, z=7, kret=1., pod=[K['wkg']])
    o2 = N('t-odbytnicza-dolna', u((3.68, 1.5), (3.0, 1.25), (2.2, .85), (1.5, .6), (.95, .7)), (3.5, 1.6), od=sr, z=7, kret=1., seed=4)
    N('t-odbytnicza-dolna', u((2.9, 2.55), (2.3, 3.1), (1.6, 3.4), (.9, 3.3)), (2.3, 1.1), od=o1, z=7, kret=1., seed=2)
    N('t-odbytnicza-dolna', u((2.5, 1.0), (2.0, .2), (1.45, -.35), (.95, -.5)), (2.2, 1.1), od=o2, z=7, kret=1., seed=3)
    N('t-odbytnicza-dolna', u((2.0, 2.26), (1.7, 2.7), (1.3, 2.75)), (1.6, .9), od=o1, z=7, p=2); N('t-odbytnicza-dolna', u((2.0, .78), (1.75, 1.15), (1.4, 1.25)), (1.6, .9), od=o2, z=7, p=2)
    # t. opuszki, t. cewki, t. głęboka, t. grzbietowa
    KR = u((3.45, -.2), (2.95, -.75), (2.38, -1.6), (1.92, -2.9), (1.45, -4.2), (.95, -5.4), (.64, -6.4), (.62, -7.2), (.86, -7.8), (1.5, -8.4)) if m else u((3.45, -.2), (2.95, -.78), (2.38, -1.65), (1.88, -2.9), (1.42, -4.2), (.98, -5.4), (.8, -6.3), (.95, -7.0), (1.6, -7.55), (2.5, -8.0))
    if m:
        tb = N('t-opuszki-pracia', u((3.2, -2.35), (2.5, -2.45), (1.8, -2.7), (1.2, -3.0), (.75, -3.35), (.45, -4.1)), (4.3, 2.6), od=sr, z=6, pod=[op.buffer(-3)])
        N('t-opuszki-pracia', u((1.35, -2.93), (.95, -2.7), (.4, -2.5)), (2.4, 1.4), od=tb, z=6, pod=[op.buffer(-3)])
        ce = N('t-cewki-moczowej', u((2.28, -4.4), (1.75, -4.75), (1.25, -5.2), (.8, -5.85), (.5, -6.7), (.42, -7.8), (.4, -9.2)), (3.2, 2.2), od=sr, z=6, pod=[op.buffer(-2), K['moszna']])
        gl = N('t-gleboka-pracia', u((1.53, -5.75), (1.72, -5.95), (1.98, -6.2), (1.98, -6.7), (1.3, -7.8), (.8, -9.2)), (3.6, 2.6), od=sr, z=6, pod=[odn.buffer(-3), K['moszna']])
        N('t-gleboka-pracia', u((1.96, -6.2), (2.4, -5.7), (2.85, -4.8), (3.35, -3.7)), (2.3, 1.2), od=gl, z=6, pod=[odn.buffer(-3)])
        N('t-grzbietowa-pracia', u((1.42, -5.95), (1.28, -6.4), (1.2, -6.9), (1.1, -7.4), (.75, -8.3), (.5, -9.2)), (5., 3.8), od=sr, z=7, klin=False, pod=[odn, op, K['moszna']])
        # t. kroczowa: powierzchownie w trójkącie kulszowo-opuszkowym, gałęzie mosznowe tylne
        kr = N('t-kroczowa', KR, (4.8, 3.6), od=sr, z=7, kret=.5)
        N('t-kroczowa', u((1.3, -8.25), (1.2, -9.2), (.9, -10.4), (.75, -11.6), (1.0, -13.0)), (3., 1.2), od=kr, z=7, kret=.8)
        g2 = N('t-kroczowa', u((1.5, -8.4), (2.3, -9.1), (2.7, -10.2), (2.65, -11.6), (3.0, -13.0)), (3., 1.2), od=kr, z=7, kret=1.2, seed=3)
        N('t-kroczowa', u((2.55, -9.6), (2.0, -10.6), (1.75, -11.7), (1.95, -12.8)), (2., 1.), od=g2, z=7, kret=1.2, seed=5)
        N('t-kroczowa', u((2.6, -1.3), (2.0, -1.2), (1.2, -1.4), (.6, -1.35)), (2.4, 1.1), od=kr, z=7, kret=.8, seed=6)
        N('t-kroczowa', u((1.8, -3.5), (1.4, -3.75), (1.0, -3.7), (.5, -4.1)), (2.2, 1.), od=kr, z=7, kret=.8, seed=7); N('t-kroczowa', u((1.0, -5.25), (.7, -5.5), (.3, -5.55)), (1.8, .9), od=kr, z=7, kret=.8, seed=8)
        for q, n in ((o1, 3), (o2, 3), (g2, 3)): T.galazki(q, n, 14, .3, .9, seed=n)
    else:
        N('t-opuszki-pracia', u((3.2, -2.35), (2.6, -2.55), (2.1, -2.85), (1.6, -3.3), (1.4, -4.2)), (4.3, 2.4), od=sr, z=6, pod=[op.buffer(-2)])
        N('t-cewki-moczowej', u((2.28, -4.4), (1.6, -4.85), (.95, -5.2), (.4, -5.3)), (2.6, 1.2), od=sr, z=6, pod=[op, K['przeds'].buffer(-6)])
        gl = N('t-gleboka-pracia', u((1.53, -5.75), (1.72, -6.0), (1.75, -6.5), (1.2, -7.0), (.5, -7.45)), (2.8, 1.6), od=sr, z=6, pod=[odn])
        N('t-gleboka-pracia', u((1.78, -6.3), (2.2, -5.9), (2.75, -5.0)), (1.8, 1.), od=gl, z=6, pod=[odn])
        N('t-grzbietowa-pracia', u((1.42, -5.95), (1.27, -6.35), (1.18, -6.75), (.8, -7.35), (.5, -7.8), (.15, -8.0)), (4.6, 1.8), od=sr, z=7, klin=False, pod=[odn])
        kr = N('t-kroczowa', KR, (4.8, 3.4), od=sr, z=7, kret=.5)
        N('t-kroczowa', u((2.3, -7.92), (2.6, -8.5), (2.5, -9.0)), (2.8, 1.2), od=kr, z=7, kret=.8); N('t-kroczowa', u((2.5, -8.0), (3.4, -7.75), (4.2, -7.0), (4.9, -5.8)), (2.8, 1.2), od=kr, z=7, kret=.8, seed=3)
        N('t-kroczowa', u((2.7, -1.5), (2.0, -1.3), (1.2, -1.5), (.6, -1.4)), (2.4, 1.1), od=kr, z=7, kret=.8, seed=6)

def naczynia():
    T = Tablica('krocze', 'Krocze', H, 'miednica', 'perineum', 'strona lewa')
    T.widok('meskie', 'Krocze męskie', 382, 0, 618, H, 'od dołu, naczynia po\xa0lewej', (392, 906, 'l'))
    T.widok('zenskie', 'Krocze żeńskie', 0, 470, 380, 490, 'od dołu, naczynia po\xa0lewej', (187, 928, 's'))
    T.widok('pracie', 'Prącie z boku', 0, 0, 380, 236, 'z\xa0lewej strony, skóra zdjęta', (14, 30, 'l'))
    T.widok('przekroj', 'Przekrój prącia', 0, 236, 380, 232, 'poprzeczny; grzbiet u\xa0góry', (258, 420, 'l'))
    naczynia_krocza(T, VM, M, 'meskie', True, 1.); naczynia_krocza(T, VF, F, 'zenskie', False, .62)
    # ===== prącie z boku
    W = dict(w='pracie'); N = T.naczynie; v = lambda *p: Pb(list(p)); CJ, CG = KP['cj'], KP['cg']
    sr = N('t-sromowa-wewnetrzna', v((3.6, 2.2), (2.6, 1.35), (1.8, .85), (1.1, .55)), (3.4, 3.), z=5, poczatek='przeciety', **W)
    gr = N('t-grzbietowa-pracia', v((1.1, .55), (.55, .32), (-.2, .12), (-1.4, -.02), (-3, -.08), (-5, -.12), (-6.6, 0), (-7.15, .15)), (3., 2.), od=sr, z=6, klin=False, **W)
    N('t-grzbietowa-pracia', v((-7.05, .1), (-7.35, .55), (-7.4, 1.2), (-7.3, 1.8)), (1.7, .9), od=gr, z=6, kret=.5, **W)
    N('t-grzbietowa-pracia', v((-7.1, .13), (-7.8, .3), (-8.5, .75), (-9.0, 1.1)), (1.6, .8), od=gr, z=6, kret=.6, **W)
    for i, x in enumerate((-.6, -1.4, -2.2, -3.0, -3.8, -4.6, -5.4, -6.2)): N('t-grzbietowa-pracia', v((x, -.05), (x-.28, .5), (x-.32, 1.15), (x-.12, 1.75), (x-.05, 2.15)), (1.5, .8), od=gr, z=6, kret=.4, seed=i, **W)
    gl = N('t-gleboka-pracia', v((1.75, .84), (1.35, 1.1), (.8, 1.25), (-.2, 1.0), (-1.6, .95), (-4, .95), (-6.8, 1.0)), (2.4, 1.3), od=sr, z=5, pod=[CJ], **W)
    N('t-gleboka-pracia', v((1.2, 1.18), (1.7, 1.75), (2.3, 2.6)), (1.5, .8), od=gl, z=5, pod=[CJ], **W)
    ce = N('t-cewki-moczowej', v((2.85, 1.5), (2.4, 2.1), (1.4, 2.75), (.4, 2.62), (-.8, 2.3), (-2.6, 2.15), (-5.2, 2.15), (-7.2, 2.1), (-8.2, 1.7), (-9.0, 1.15)), (2.2, 1.), od=sr, z=5, pod=[CJ, CG, KP['zol']], **W)
    # ===== przekrój (tylko lewa strona ciała: oglądamy odcięty koniec od przodu, lewa po prawej stronie rysunku)
    x, y = 117, 350
    T.kropka('t-grzbietowa-pracia', x+20, y-60, 5.4, w='przekroj'); T.kropka('t-gleboka-pracia', x+30, y-10, 6, w='przekroj'); T.kropka('t-cewki-moczowej', x+15, y+55, 4.2, w='przekroj')

    # ===== podpisy
    p = T.podpis; ID = 'meskie'; q = lambda a, b: VM(a, b)
    p('t-sromowa-wewnetrzna', 1004, 690, 'l', q(4.25, 3.6), w=ID); p('t-odbytnicza-dolna', 1004, 610, 'l', q(3.0, 1.25), w=ID); p('t-kroczowa', 1004, 220, 'l', q(1.45, -8.35), w=ID)
    p('t-opuszki-pracia', 1004, 500, 'l', q(2.7, -2.42), w=ID); p('t-cewki-moczowej', 1004, 436, 'l', q(1.95, -4.6), w=ID); p('t-gleboka-pracia', 1004, 372, 'l', q(1.66, -5.9), w=ID); p('t-grzbietowa-pracia', 1004, 296, 'l', q(1.24, -6.55), w=ID)
    p('t-kroczowa', 1004, 130, 'l', q(2.65, -11.6), n='gałęzie mosznowe tylne', p=2, w=ID)
    ID = 'pracie'; v1 = lambda a, b: Pb(a, b)
    p('t-grzbietowa-pracia', -6, 84, 'p', v1(-6.4, -.02), w=ID); p('t-gleboka-pracia', -6, 230, 'p', v1(-5.4, .97), w=ID); p('t-cewki-moczowej', 200, 226, 'l', v1(1.0, 2.72), w=ID); p('t-grzbietowa-pracia', 150, 84, 's', v1(-4.2, .5), n='tt. okalające prącie', p=2, w=ID)
    ID = 'przekroj'
    p('t-grzbietowa-pracia', 258, 278, 'l', (x+20, y-60), w=ID); p('t-gleboka-pracia', 258, 330, 'l', (x+30, y-10), w=ID); p('t-cewki-moczowej', 258, 376, 'l', (x+15, y+55), w=ID)
    ID = 'zenskie'; q2 = lambda a, b: VF(a, b)
    p('t-kroczowa', -6, 622, 'p', q2(1.42, -4.2), w=ID); p('t-opuszki-pracia', -6, 680, 'p', q2(2.7, -2.5), n='t. opuszki przedsionka', w=ID); p('t-sromowa-wewnetrzna', 352, 806, 'l', q2(4.3, 3.0), w=ID); p('t-odbytnicza-dolna', 352, 880, 'l', q2(3.1, 2.6), p=2, w=ID)
    p('t-grzbietowa-pracia', -6, 494, 'p', q2(1.24, -6.5), n='t. grzbietowa łechtaczki', w=ID); p('t-gleboka-pracia', -6, 562, 'p', q2(1.7, -5.97), n='t. głęboka łechtaczki', w=ID); p('t-cewki-moczowej', 352, 640, 'l', q2(1.75, -4.75), p=2, w=ID)
    b = T.napis_tla; o = q
    b('moszna (uniesiona)', *o(-1.9, -11.6), 's', p=1, la='scrotum'); b('odbyt', *o(0, 2.9), 's', p=2, la='anus'); b('guz kulszowy', *o(-4.9, .3), 's', p=1, la='tuber ischiadicum'); b('m. pośladkowy wielki', *o(-4.4, 5.3), 's', p=1, la='m. gluteus maximus')
    b('m. kulszowo-jamisty', *o(-3.0, -4.0), 's', p=2, la='m. ischiocavernosus'); b('m. opuszkowo-gąbczasty', *o(-.7, -4.6), 's', p=2, la='m. bulbospongiosus'); b('m. poprzeczny powierzchowny krocza', *o(-2.4, -1.1), 's', p=2, la='m. transversus perinei superficialis')
    b('opuszka prącia', *o(.55, -2.35), 's', p=2, la='bulbus penis'); b('odnoga prącia', *o(3.1, -4.4), 's', p=2, la='crus penis'); b('przepona moczowo-płciowa', *o(1.9, -3.5), 's', p=3, la='diaphragma urogenitale'); b('dźwigacz odbytu', *o(2.6, 3.3), 's', p=2, la='m. levator ani')
    b('zwieracz zewnętrzny odbytu', *o(-1.0, -.6), 's', p=3, la='m. sphincter ani externus'); b('więzadło krzyżowo-guzowe', *o(3.0, 4.2), 's', p=2, la='lig. sacrotuberale'); b('tłuszcz dołu kulszowo-odbytniczego', *o(-2.8, 1.8), 's', p=2, la='fossa ischiorectalis')
    b('spojenie łonowe', *v1(.75, -1.6), 's', p=2, la='symphysis pubica'); b('ciało jamiste', *v1(-3.6, .95), 's', p=2, la='corpus cavernosum penis'); b('ciało gąbczaste', *v1(-3.6, 2.2), 's', p=2, la='corpus spongiosum penis'); b('żołądź', *v1(-8.9, 1.3), 's', p=2, la='glans penis')
    b('ż. grzbietowa prącia', x-20, y-61, 'p', (x-4, y-61), 'v. dorsalis penis', 2); b('ciało jamiste', x-30, y-6, 's', p=2, la='corpus cavernosum penis'); b('cewka moczowa', x-30, y+62, 'p', (x-6, y+48), 'urethra', 2)
    b('łechtaczka', 150, 560, 'p', q2(-.1, -7.4), 'clitoris', 2); b('opuszka przedsionka', *q2(1.5, -4.0), 's', p=3, la='bulbus vestibuli'); b('przedsionek pochwy', *q2(-.1, -3.6), 's', p=2, la='vestibulum vaginae'); b('warga większa (odchylona)', *q2(3.9, -8.4), 's', p=2, la='labium majus pudendi')
    T.przejscie('miednica-meska', 't-sromowa-wewnetrzna', 872, 800, 'p', 'Miednica męska'); T.przejscie('miednica-zenska', 't-sromowa-wewnetrzna', 250, 896, 'p', 'Miednica żeńska')
    return T

def podklad():
    P = start(H, SZKIC, BEZ)
    krocze(P, VM, M, True)
    zniknij(P, box(-80, -50, 384, 1000), 13); zniknij(P, box(986, -50, 1100, 1000), 14); zniknij(P, box(-10, -60, 1100, 40), 26)
    for q in ([(340, -20), (532, -20), (442, 130), (340, 260)], [(1060, -20), (868, -20), (958, 130), (1060, 260)]): zniknij(P, Polygon(q), 26)
    if not BEZ: im = P.im.copy()
    krocze(P, VF, F, False)
    if not BEZ:                                          # małe ujęcie tylko w swoim polu, z miękkim brzegiem
        yy, xx = np.mgrid[0:P.H, 0:P.W].astype(np.float32)/P.sk
        from atlaslib import _smo
        w = (_smo(xx, 2, 26)*(1-_smo(xx, 350, 374))*_smo(yy, 495, 535))[..., None]
        P.im[:] = im*(1-w)+P.im*w
    pracie(P)
    P.wygas(dol=16); P.zapisz('krocze')

if __name__ == '__main__':
    podklad()
    if '--tlo' not in sys.argv: naczynia().zapisz()
