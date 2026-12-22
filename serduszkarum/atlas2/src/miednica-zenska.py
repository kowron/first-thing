#!/usr/bin/env python3
"""Tablica 22 „miednica-zenska”: t. maciczna – macica od przodu, naczynia po lewej stronie ciała; mała połowa miednicy z boku (powtórzenia).
Fakty: Bochenek t. V, s. 392–414 (t. maciczna s. 406–407), t. IV, s. 213 (moczowód: ok. 2 cm od szyjki, tętnica przed i nad nim)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T7_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ = '--naczynia' in sys.argv
H = 960; K = {}; KB = {}
V = Uk(610, 640, 44, 1); U2 = Uk(237, 772, 20)
XM = -1.0                                   # macica odsunięta 1 cm w prawo (odsłania lewe przymacicze)
MACICA = ('#96544c', '#d99f8e', '#f8d9c9', '#65332c')

def lustro(p): return [(-x, y) for x, y in p]
def S(*p): return ksztalt(V(list(p)))

def tlo_miednicy(P):
    P.bryla(S((-6, -18), (6, -18), (6, -10), (4, -7), (-4, -7), (-6, -10)), ('#a5685c', '#cf9d8c', '#e8c6b6', '#7d463c'), r=30, wyp=.2, faktura=.4, ziarno=10, plamy=1.4, kontur=0)
    # talerze biodrowe z mm. biodrowymi, mm. lędźwiowo-udowe
    for zn in (1, -1):
        f = (lambda p: p) if zn == 1 else lustro
        P.bryla(ksztalt(V(f([(3.4, -11.3), (5.0, -13.0), (7.6, -14.2), (10.6, -13.4), (12.6, -10.6), (12.4, -7.6), (10.6, -5.2), (8.4, -3.4), (6.4, -4.6), (5.0, -7.4), (3.6, -9.6)]))), 'kosc', r=30, faktura=.34, ziarno=9, plamy=1.3, cien=(4, 8, 9, .25), kontur=1.5)
        g = ksztalt(V(f([(4.8, -11.6), (6.2, -13.0), (8.4, -13.5), (10.6, -12.6), (12.0, -10.2), (11.6, -7.8), (9.9, -5.4), (8.3, -3.9), (7.0, -5.4), (5.7, -8.4)])))
        wachlarz(P, g, V(f([(5.4, -12.4), (8.4, -13.4), (11.4, -11.3), (12.0, -9.2)])), V(f([(7.4, -4.6), (7.9, -4.2), (8.3, -3.9), (8.8, -4.2)])), n=200, r=30, wyg=0., cien=None, scA=.04)
        P.miesien(V(f([(2.6, -17.2), (3.0, -14), (4.0, -11.2), (5.6, -8.4), (7.2, -5.6), (7.7, -3.7)])), V(f([(5.6, -17.2), (6.0, -14), (6.7, -11.2), (7.6, -8.4), (8.7, -5.8), (9.0, -4.0)])), n=34, r=28, w_moc=.9, cien=(5, 8, 8, .34))
    # kręgi L4–L5, wzgórek, kość krzyżowa od przodu
    P.bryla(S((-4.6, -11.0), (-2.6, -11.1), (0, -10.7), (2.6, -11.1), (4.6, -11.0), (5.2, -9.4), (4.7, -7.4), (3.6, -5.0), (2.4, -2.6), (1.2, -.8), (-1.2, -.8), (-2.4, -2.6), (-3.6, -5.0), (-4.7, -7.4), (-5.2, -9.4)), 'kosc', r=34, faktura=.34, ziarno=9, plamy=1.4, cien=(4, 8, 9, .3), kontur=1.5)
    for zn in (1, -1): P.kreska(V([(zn*2.7, -10.6), (zn*2.75, -9.4), (zn*3.3, -8.2), (zn*3.7, -6.6)]), '#7d623c', 6, .22)      # granica trzonu i części bocznej kości krzyżowej
    for i, (y0, y1, w) in enumerate(((-16.6, -13.9, 2.45), (-13.2, -10.7, 2.6))):
        P.bryla(S((-w, y0), (0, y0+.12), (w, y0), (w-.35, (y0+y1)/2), (w+.05, y1), (0, y1+.14), (-w-.05, y1), (-w+.35, (y0+y1)/2)), 'kosc', r=30, faktura=.34, ziarno=9, plamy=1.4, cien=(4, 7, 8, .3), kontur=1.5)
    for y, h, w in ((-13.55, .42, 2.5), (-10.55, .45, 2.6)):
        P.bryla(S((-w, y-h*.7), (0, y-h*.75), (w, y-h*.7), (w+.12, y), (w, y+h*.6), (0, y+h*.9), (-w, y+h*.6), (-w-.12, y)), CHRZ, r=12, cien=(2, 4, 4, .25), kontur=1.2)

def przekroj_czolowy(P):
    """Ściany miednicy przecięte czołowo: kość, zasłaniacz wewnętrzny, dźwigacz odbytu; w środku jama."""
    jama = S((-6.7, -5.6), (-4.6, -7.4), (0, -7.0), (4.6, -7.4), (6.7, -5.6), (6.65, -3.0), (6.3, -.6), (5.6, 1.6), (4.4, 3.6), (3.0, 5.6), (2.2, 7.2), (-2.2, 7.2), (-3.0, 5.6), (-4.4, 3.6), (-5.6, 1.6), (-6.3, -.6), (-6.65, -3.0))
    P.bryla(jama, ('#a5685c', '#cf9d8c', '#e8c6b6', '#7d463c'), r=46, wyp=-.25, faktura=.4, ziarno=11, plamy=1.6, kontur=0, wtop=(box(0, 0, 1000, V(0, -4.9)[1]), 26))
    for zn in (1, -1):
        f = (lambda p: p) if zn == 1 else lustro
        Q = lambda *p: ksztalt(V(f(list(p))))
        P.bryla(Q((6.6, -5.2), (7.6, -5.4), (8.6, -3.6), (9.6, -1.6), (10.2, 2), (9.4, 5.6), (7.0, 7.4), (2.6, 7.4), (2.9, 5.8), (4.3, 3.9), (5.6, 1.9), (6.4, -.4)), 'tluszcz', r=18, wyp=.4, faktura=1.1, ziarno=5, plamy=1.4, kontur=1.0, konturop=.5, cien=None)
        gabka(P, Q((6.75, -5.3), (7.3, -5.35), (8.2, -4.4), (8.9, -2.9), (9.1, -1.2), (8.5, -.1), (7.6, -.5), (7.2, -1.6), (6.9, -3.2)), r=9, kora=4, ziarno=4, cien=(4, 6, 7, .35), kontur=1.6)
        gabka(P, Q((7.5, 2.2), (8.3, 2.5), (8.5, 3.8), (7.9, 5.0), (7.0, 5.2), (6.5, 4.2), (6.8, 2.9)), r=9, kora=4, ziarno=4, cien=(4, 6, 7, .35), kontur=1.6)
        wachlarz(P, Q((6.68, -4.2), (6.95, -3.0), (7.25, -1.6), (7.7, -.1), (7.75, 1.2), (7.3, 2.3), (6.75, 3.3), (6.4, 3.5), (6.3, 2.6), (6.45, 1.0), (6.55, -.6), (6.6, -2.4)), V(f([(6.75, -3.5), (7.2, -1.8), (7.6, .2)])), V(f([(6.3, 2.4), (6.6, 3.0), (6.9, 3.1)])), n=70, r=12, cien=(3, 5, 5, .3))
        dz = Q((6.48, -.5), (6.55, .1), (5.9, 1.9), (4.75, 3.8), (3.55, 5.5), (2.9, 7.2), (2.35, 7.2), (2.9, 5.3), (4.2, 3.4), (5.35, 1.6), (6.15, -.2))
        wachlarz(P, dz, V(f([(6.2, -.4), (6.5, -.3)])), V(f([(2.35, 7), (2.9, 7)])), n=60, r=10, cien=(4, 6, 6, .4)); K['dzwigacz%d' % zn] = dz

def przymacicze(P):
    # moczowód lewy
    MO = V([(2.9, -17.0), (3.3, -14.4), (3.75, -11.8), (3.95, -9.9), (4.25, -8.0), (4.75, -6.0), (4.95, -4.3), (4.5, -2.8), (3.5, -1.7), (2.4, -.75), (1.75, .35), (1.4, 1.6), (1.1, 2.8), (.95, 3.7)])
        # tylna blaszka więzadła szerokiego (przednia zdjęta)
    bl = S((XM+1.2, .2), (XM+1.1, -2.4), (XM+2.2, -5.0), (XM+2.7, -6.2), (3.0, -6.7), (4.6, -6.9), (5.25, -6.5), (5.2, -4.4), (5.05, -2.4), (4.5, -.6), (3.4, .6), (2.0, 1.2), (.8, 1.3))
    P.bryla(bl, OTRZ, r=26, wyp=.35, op=.90, plamy=1.4, cien=(4, 7, 8, .25), kontur=1.1, konturop=.5); K['blaszka'] = bl
    for q in ([(.6, -.2), (2.2, .1), (4.2, -1.0)], [(.5, -1.6), (2.4, -1.4), (4.9, -2.8)], [(.9, -3.6), (2.6, -3.4), (5.2, -4.4)]): P.kreska(V(q), '#8b9c84', 1.6, .35)
    K['moczowod'] = rurka(P, MO, [6.5, 6.6, 6.8, 7, 7, 7, 7, 7, 7, 7, 7, 7, 6.5, 6], MOCZ, cien=(4, 6, 6, .36), kontur=1.3)
    # więzadło wieszadłowe jajnika (podstawa dla t. jajnikowej)
    P.bryla(S((3.9, -11.0), (4.8, -11.2), (5.6, -9.4), (6.0, -7.6), (5.6, -6.6), (4.6, -6.6), (4.9, -7.8), (4.6, -9.4)), OTRZ, r=16, wyp=.6, op=.55, cien=(3, 5, 6, .25), kontur=1.0, konturop=.5, wtop=(box(0, 0, 1000, V(0, -10.6)[1]), 12))

def macica(P):
    x = XM
    # pochwa, otwarta od przodu
    po = S((x-1.95, -.9), (x-1.55, -1.45), (x, -1.6), (x+1.55, -1.45), (x+1.95, -.9), (x+2.0, .6), (x+1.95, 2.5), (x+2.0, 4.6), (x+1.95, 7.2), (x-1.95, 7.2), (x-2.0, 4.6), (x-1.95, 2.5), (x-2.0, .6))
    P.bryla(po, MACICA, r=30, plamy=1.2, cien=(6, 9, 9, .36), kontur=1.5); K['pochwa'] = po
    for q in ([(x-1.2, .2), (x-.3, .5), (x+1.1, .3)], [(x-1.3, 1.3), (x, 1.55), (x+1.2, 1.35)], [(x-1.2, 2.2), (x, 2.45), (x+1.3, 2.2)]): P.kreska(V(q), '#6d3431', 1.8, .3)
    # trzon, cieśń, szyjka nadpochwowa
    mc = S((x-1.35, -.9), (x-1.38, -1.7), (x-1.25, -2.6), (x-1.55, -3.7), (x-2.2, -5.0), (x-2.65, -6.0), (x-2.5, -6.75), (x-1.6, -7.3), (x, -7.5), (x+1.6, -7.3), (x+2.5, -6.75), (x+2.65, -6.0), (x+2.2, -5.0), (x+1.55, -3.7), (x+1.25, -2.6), (x+1.38, -1.7), (x+1.35, -.9), (x+.7, -.72), (x, -.66), (x-.7, -.72))
    wl = []
    rnd = random.Random(8)
    for i in range(150):
        t = rnd.uniform(-1, 1); y0 = rnd.uniform(-7.2, -3); y1 = min(-.8, y0+rnd.uniform(1.5, 4))
        w = lambda y: np.interp(y, [-7.4, -6.2, -5, -3.7, -2.6, -.8], [1.6, 2.6, 2.2, 1.55, 1.25, 1.35])
        wl.append(krzywa(V([(x+t*w(y0+(y1-y0)*j/4), y0+(y1-y0)*j/4) for j in range(5)]), 8))
    P.bryla(mc, MACICA, r=64, wlokna=wl, w_moc=.22, plamy=1.4, cien=(8, 12, 12, .4), kontur=1.6); K['macica'] = mc

def przydatki(P):
    # jajnik lewy z więzadłem właściwym, jajowód lewy, więzadło obłe (odcięte)
    x = XM
    K['wl_jajn'] = szereg(V([(x+2.35, -5.75), (2.0, -5.5), (2.7, -5.35)]), [7, 7, 9]); P.bryla(K['wl_jajn'], 'sciegno', r=6, cien=(3, 5, 5, .3), kontur=1.1)
    ja = S((2.4, -5.35), (2.7, -5.85), (3.5, -6.02), (4.4, -5.85), (4.85, -5.3), (4.5, -4.78), (3.6, -4.55), (2.8, -4.75))
    P.bryla(ja, ('#a08a7c', '#e2d3c4', '#fdf6ec', '#77614f'), r=28, faktura=.8, ziarno=10, plamy=1.5, cien=(5, 8, 8, .36), kontur=1.4); K['jajnik'] = ja
    tr = V([(x+2.45, -6.55), (2.2, -7.05), (3.0, -7.45), (4.0, -7.55), (5.0, -7.35), (5.7, -6.75), (5.75, -6.1)])
    lej = S((5.35, -6.75), (6.0, -6.75), (6.35, -6.0), (6.5, -5.3), (6.15, -5.45), (6.05, -5.05), (5.75, -5.4), (5.45, -5.0), (5.35, -5.5), (4.95, -5.35), (5.2, -6.0))
    K['lejek'] = lej; P.bryla(lej, MACICA, r=10, faktura=.6, ziarno=5, cien=(4, 6, 6, .32), kontur=1.3)
    for q in ([(5.65, -6.5), (5.5, -5.9), (5.2, -5.5)], [(5.72, -6.5), (5.75, -5.9), (5.75, -5.5)], [(5.8, -6.5), (6.0, -5.9), (6.2, -5.5)]): P.kreska(V(q), '#6d3431', 2.2, .5)
    K['jajowod'] = szereg(tr, [9, 9, 10, 12, 15, 17, 16]); P.bryla(K['jajowod'], MACICA, r=14, plamy=1, cien=(4, 7, 7, .34), kontur=1.4)
    K['wl_obl'] = szereg(V([(x+2.3, -6.0), (2.0, -6.12), (2.55, -6.3)]), [8, 7.5, 7]); P.bryla(K['wl_obl'], 'sciegno', r=7, cien=(3, 5, 5, .3), kontur=1.1)
    P.bryla(affinity.scale(Point(V(2.58, -6.31)).buffer(1, 16), 5, 7), ('#a89a7c', '#c9bd9c', '#e4dcc4', '#776a4e'), r=3, wyp=-.3, kontur=.9)
    # prawa strona ciała: otrzewna zostawiona (ścienna u góry, przednia blaszka więzadła szerokiego)
    bl = S((x-1.2, -.6), (x-1.15, -2.4), (x-2.1, -5.2), (x-2.4, -6.7), (-4.2, -7.5), (-5.4, -7.5), (-6.4, -6.8), (-6.7, -5.4), (-6.6, -3.0), (-6.2, -.6), (-5.4, 1.0), (-4.0, 1.7), (-2.6, 1.5))
    P.bryla(bl, OTRZ, r=30, wyp=.5, op=.97, plamy=1.6, cien=(5, 8, 9, .3), kontur=1.3, konturop=.6); K['otrz_p'] = bl
    for q in ([(-2.3, -1.4), (-3.6, -.9), (-5.6, -1.3)], [(-2.3, -3.0), (-3.8, -2.4), (-6.2, -3.0)], [(-2.8, -4.6), (-4.2, -4.1), (-6.4, -4.6)], [(-3.0, .4), (-4.2, .7), (-5.4, .2)]): P.kreska(V(q), '#8b9c84', 1.8, .4)
    tp = V([(x-2.45, -6.55), (-4.0, -7.15), (-4.8, -7.45), (-5.7, -7.3), (-6.4, -6.6), (-6.7, -5.9)])
    P.bryla(szereg(tp, [9, 9, 11, 14, 16, 15]), MACICA, r=14, plamy=1, cien=(4, 7, 7, .34), kontur=1.4)
    P.bryla(szereg(V([(x-2.3, -6.0), (-4.2, -5.85), (-5.4, -4.9), (-6.5, -3.4), (-7.2, -2.2)]), [8, 8, 7.5, 7, 6]), OTRZ, r=7, cien=(3, 6, 6, .32), kontur=1.0)
    # załamek pęcherzowo-maciczny: brzeg otrzewnej na macicy
    rurka(P, V([(x-1.3, -2.35), (x-.7, -2.05), (x, -1.95), (x+.7, -2.05), (x+1.3, -2.4)]), [3, 3.6, 3.6, 3.6, 3], OTRZ, cien=(2, 4, 4, .3), kontur=.9)

def pecherz(P):
    x = XM+.35
    pz = S((x-2.75, 3.75), (x-1.7, 3.2), (x, 3.02), (x+1.7, 3.2), (x+2.75, 3.75), (x+2.8, 4.7), (x+2.25, 6.0), (x+1.4, 7.2), (x+.5, 8.2), (x-.5, 8.2), (x-1.4, 7.2), (x-2.25, 6.0), (x-2.8, 4.7))
    wl = [krzywa(V([(x-2.7, y+.55), (x-1.4, y+.12), (x, y), (x+1.4, y+.12), (x+2.7, y+.55)]), 8) for y in np.linspace(3.0, 8, 40)]
    P.bryla(pz, ('#9c5b50', '#dba491', '#f8dccb', '#65332c'), r=52, wlokna=wl, w_moc=.4, plamy=1.4, cien=(6, 2, 9, .36), kontur=1.6); K['pecherz'] = pz

# ================================================================ mała połowa miednicy z boku
def bok(P):
    U = U2; k = U.k/41; K = KB; S_ = lambda *p: ksztalt(U(list(p)), 2)
    sciana(P, U, K); ledzwiowy(P, U, K); nerwy(P, U, K)
    sk = Polygon(krzywa(U([(-3.0, -8.6), (-2.95, -6.4), (-2.55, -4.6), (-1.75, -3.1), (-.9, -2.3), (0, -1.4), (1.6, 1.4), (1.9, 3.0), (1.6, 4.5), (.9, 3.9), (.35, 3.45), (.05, 3.85), (-.5, 3.75), (-.75, 3.35), (-1.3, 3.7), (-2.2, 3.45), (-3.1, 2.7), (-3.7, 1.6), (-4.0, .3), (-4.2, -1.2), (-4.35, -2.8), (-4.45, -5), (-4.5, -8.6)]), 3)).buffer(0)
    P.bryla(sk, 'tluszcz', r=7, wyp=.5, faktura=1.0, ziarno=3.5, plamy=1.2, cien=(2, 3, 4, .22), kontur=1.1)
    K['lpb'] = rurka(P, U([(1.3, -2.72), (.2, -2.95), (-1.1, -3.55), (-2.05, -4.75), (-2.5, -6.4), (-2.65, -8.4)]), [2.6, 2.5, 2.4, 2.2, 2, 1.8], 'sciegno', cien=(1.5, 2, 2, .3), kontur=.8)
    kr = Polygon(krzywa(U([(2.2, 5.0), (3.3, 5.65), (3.75, 6.1), (4.7, 6.45), (5.8, 6.2), (6.7, 6.0), (7.35, 5.82), (7.62, 5.5), (7.95, 5.6), (8.7, 5.5), (9.8, 4.2), (10.7, 2.2), (11.3, 0), (11.55, -2.5), (11.55, -4.6)]), 3)+krzywa(U([(10.95, -4.6), (10.75, -1.7), (10.0, 0), (9.0, 1.4), (8.5, 3.2), (7.4, 4.6), (5.6, 4.6), (4.4, 4.6)]), 3)).buffer(0)
    P.bryla(kr, 'tluszcz', r=8, wyp=.5, faktura=1.0, ziarno=3.5, plamy=1.2, cien=(1.5, 3, 3, .2), kontur=1.1)
    P.bryla(S_((5.75, 4.4), (6.15, 3.9), (6.5, 4.0), (7.0, 5.3), (7.3, 5.75), (6.5, 6.0), (5.9, 5.6)), MLIGHT, r=5, cien=(1, 2, 2, .3), kontur=.9); P.bryla(S_((7.75, 3.9), (8.3, 3.7), (8.75, 4.4), (8.2, 5.35), (7.85, 5.6), (7.65, 5.0)), MLIGHT, r=5, cien=(1, 2, 2, .3), kontur=.9)
    odb = szereg(U([(8.3, .15), (8.02, .7), (7.6, 1.4), (7.1, 2.2), (6.78, 3.1), (6.92, 4.0), (7.35, 4.85), (7.68, 5.5)]), [q*k for q in (46, 50, 52, 47, 33, 26, 23, 19)])
    P.bryla(odb, 'narzad', r=21, plamy=1.2, cien=(3, 4, 5, .38), kontur=1.1); K['odbytnica'] = odb
    ot = affinity.rotate(affinity.scale(Point(U(8.36, .1)).buffer(1, 28), 46*k, 15*k), 17, origin=U(8.36, .1)); P.bryla(ot, 'narzad', r=3, kontur=1.0); P.bryla(ot.buffer(-2.8), JAMA, r=3, wyp=-.6, kontur=.8)
    K['moczowod'] = rurka(P, U([(2.5, -15.6), (2.95, -13.6), (3.55, -11.9), (4.35, -10.45), (5.0, -9.1), (5.15, -7.4), (5.1, -5.6), (5.35, -3.9), (5.85, -2.4), (5.95, -1.3), (5.35, -.55), (4.6, -.35)]), 2.9, MOCZ, cien=(2, 3, 3, .34), kontur=.9)
    # pochwa i szyjka (macica odcięta)
    pc = S_((2.3, 5.1), (2.9, 3.95), (3.6, 2.65), (4.25, 1.4), (4.7, .45), (4.85, -.35), (5.3, -1.1), (6.2, -1.5), (6.72, -1.6), (7.0, -1.3), (6.85, -.7), (6.45, 0), (5.7, 1.1), (4.88, 2.5), (4.0, 4.15), (3.2, 5.56))
    P.bryla(pc, MACICA, r=16, plamy=1, cien=(3, 4, 5, .34), kontur=1.1); K['pochwa'] = pc
    sz = S_((4.95, -.5), (4.75, -1.2), (4.45, -1.9), (5.1, -2.6), (5.85, -2.75), (6.2, -2.1), (6.35, -1.3), (6.0, -.6), (5.5, -.25)); P.bryla(sz, MACICA, r=13, cien=(3, 4, 4, .36), kontur=1.1); K['szyjka'] = sz
    c = U(5.15, -2.3); e = affinity.rotate(affinity.scale(Point(c).buffer(1, 24), 16.5, 6.5), 26, origin=c); P.bryla(e, ('#a4605a', '#e3b0a4', '#fbe3d8', '#6e3833'), r=3, faktura=.8, ziarno=2.5, kontur=1.0)
    P.bryla(affinity.rotate(affinity.scale(Point(c).buffer(1, 16), 6, 1.8), 26, origin=c), JAMA, r=1.5, kontur=.6)
    # cewka, pęcherz
    P.bryla(szereg(U([(3.4, .9), (3.25, 1.8), (2.9, 2.75), (2.45, 3.6), (1.85, 4.6)]), [7, 6.5, 6.2, 6, 5]), MACICA, r=6, cien=(2, 3, 3, .3), kontur=1.0)
    pz = S_((.62, -1.3), (.9, -1.62), (1.75, -1.85), (2.8, -1.95), (3.7, -1.75), (4.35, -1.25), (4.6, -.6), (4.45, .2), (4.0, 1.0), (3.4, 1.4), (2.75, 1.05), (2.0, .3), (1.2, -.6))
    P.bryla(pz, ('#9c5b50', '#dba491', '#f8dccb', '#65332c'), r=26, plamy=1.4, cien=(3, 4, 5, .4), kontur=1.1); K['pecherz'] = pz
    krzyz(P, U, K); spojenie(P, U, K)

def naczynia():
    T = Tablica('miednica-zenska', 'Miednica żeńska', H, 'miednica', 'pelvis feminina', 'strona lewa')
    T.widok('przod', 'Macica od przodu', 345, 0, 655, H, 'przednia ściana usunięta, naczynia po\xa0stronie lewej', (332, 60, 'p'))
    T.widok('bok', 'Połowa miednicy', 0, 455, 345, 460, 'lewa, od strony przyśrodkowej; macica odcięta', (170, 928, 's'))
    W = dict(w='przod'); N = T.naczynie; v = lambda *p: V(list(p)); Mc = 't-nasieniowodu-t-maciczna'; Ja = 't-jadrowa-t-jajnikowa'
    MO = K['moczowod']
    wsp = N('t-biodrowa-wspolna', v((1.0, -13.6), (2.0, -12.35), (3.05, -11.1), (3.95, -9.9)), (14, 12.5), z=7, pod=[MO], **W)
    N('t-biodrowa-zewnetrzna', v((3.95, -9.9), (4.95, -8.7), (6.1, -7.0), (7.15, -5.3), (7.7, -3.95)), (12, 11), od=wsp, z=7, koniec='przeciety', pod=[MO], tlo=True, **W)
    wew = N('t-biodrowa-wewnetrzna', v((3.95, -9.9), (4.4, -8.8), (4.95, -7.7), (5.4, -6.6), (5.7, -5.5), (5.75, -4.6), (5.62, -3.9)), (11.5, 7), od=wsp, z=7, pod=[MO, K['jajowod'], K['lejek']], koniec='przeciety', **W)
    # t. maciczna: część zstępująca, poprzeczna (krzyżuje moczowód z przodu), wstępująca
    ma = N(Mc, v((5.75, -4.9), (6.02, -3.8), (5.95, -2.6), (5.45, -1.5), (4.55, -.85), (3.5, -.62), (2.4, -.78), (1.45, -1.08), (.98, -1.55), (1.02, -2.05), (.52, -2.35), (.82, -2.75), (.42, -3.1), (.98, -3.45), (.72, -3.85), (1.28, -4.15), (1.02, -4.55), (1.62, -4.8), (1.42, -5.2), (1.86, -5.42)), [7.4, 7.2, 7, 6.8, 6.6, 6.4, 6.2, 6, 5.8, 5.6, 5.4, 5.2, 5, 4.8, 4.6, 4.4, 4.2, 4, 3.8, 3.6], od=wew, z=7, **W)
    # gałąź jajowodowa i jajnikowa (końcowe)
    jj = N(Ja, v((4.35, -13.7), (4.75, -11.9), (5.15, -10.2), (5.4, -8.9), (5.45, -7.7), (5.2, -6.75), (4.7, -6.3), (3.8, -6.24)), (5.2, 3.4), z=8, pod=[K['jajowod']], tlo=True, kret=.8, **W)
    N(Mc, v((1.86, -5.42), (2.02, -5.95), (2.55, -6.2), (3.2, -6.22), (3.8, -6.24)), (3.4, 3.2), od=ma, do=jj, z=7, pod=[K['wl_jajn'], K['wl_obl']], klin=False, **W)
    tb = N(Mc, v((1.95, -5.65), (2.0, -6.35), (2.4, -6.72), (3.1, -7.02), (4.0, -7.08), (4.8, -6.86)), (2.7, 1.8), od=ma, z=6, pod=[K['wl_jajn'], K['wl_obl'], K['jajowod']], kret=.6, **W)
    N(Ja, v((5.1, -6.62), (4.95, -6.78), (4.8, -6.86)), (2.2, 1.8), od=jj, do=tb, z=6, tlo=True, **W)
    for a, b in (((2.9, -6.2), (2.95, -5.75)), ((3.6, -6.22), (3.65, -5.7)), ((4.3, -6.25), (4.25, -5.65))):
        c = N(Ja, v(a, ((a[0]+b[0])/2+.08, (a[1]+b[1])/2), b, (b[0]+.12, b[1]+.35)), (1.9, .9), od=jj if a[0] > 3.7 else T.czesci[-1] if False else (jj if a[0] > 3.75 else Mc), z=7, p=2, tlo=True, **W)
    for x0, y0 in ((2.6, -6.84), (3.3, -7.06), (4.1, -7.08)): N(Mc, v((x0, y0), (x0+.05, y0-.2), (x0-.02, y0-.42)), (1.5, .8), od=tb, z=6, p=3, **W)
    # t. pochwowa
    po = N(Mc, v((1.75, -.97), (1.3, -.3), (1.12, .6), (1.06, 1.7), (1.0, 2.7), (.95, 3.5)), (3.8, 2.6), od=ma, z=6, pod=[MO, K['pecherz']], kret=.5, **W)
    for a, dy in ((.0, .22), (.9, .3), (1.9, .25)): N(Mc, v((1.12-.02*a, a+.1), (.55, a+dy), (-.1, a+dy+.12), (-.7, a+dy)), (2.1, .9), od=po, z=6, p=2 if a else 1, kret=.8, seed=int(a*9)+1, **W)
    N(Mc, v((1.12, -.55-.0), (.6, -.45), (.0, -.42), (-.5, -.5)), (2.1, .9), od=po, z=6, kret=.8, seed=5, **W) if False else None
    # gałąź moczowodowa
    N(Mc, v((3.05, -.66), (2.75, -.2), (2.3, -.02), (1.95, .12)), (1.9, 1.1), od=ma, z=7, p=2, **W)
    # gałęzie maciczne (9–14) ku przedniej powierzchni
    gm = ((.98, -1.55, -.35, -1.45), (.52, -2.35, -.6, -2.6), (.45, -3.08, -.75, -3.25), (.76, -3.8, -.6, -3.95), (1.05, -4.5, -.35, -4.55), (1.25, -4.12, .1, -4.3), (1.45, -5.12, -.1, -5.15), (1.52, -4.78, .3, -4.85), (1.9, -5.55, .2, -5.9))
    for i, (a, b, c, d) in enumerate(gm):
        g = N(Mc, v((a, b), (a*.7+c*.3, b*.7+d*.3-.12), (a*.35+c*.65, b*.35+d*.65+.1), (c, d)), (2.5, 1.0), od=ma, z=6, kret=1., seed=i+2, p=1 if i in (0, 1, 2, 3, 4, 6, 8) else 2, **W)
        if i % 2 == 0: T.galazki(g, 2, 15, .4, .9, seed=i)
    N(Mc, v((1.98, -6.2), (1.2, -6.7), (.2, -6.95), (-.8, -6.9)), (2.4, .9), od=tb, z=6, kret=1., seed=20, pod=[K['wl_obl']], **W)      # gałąź dna

    # ================= ujęcie 2 – powtórzenia (te same osie co na tablicy męskiej)
    W = dict(w='bok'); u = lambda *p: U2(list(p)); q = KB
    MO = q['moczowod']; TRZ = q['trzony']; f = .52
    def n(id_, pts, r, **kw): return N(id_, pts, (r[0]*f+.35, r[1]*f+.25), **{**W, **kw})
    wsp = n('t-biodrowa-wspolna', u((3.35, -14.0), (3.55, -13.0), (3.95, -11.7), (4.55, -10.3)), (14, 13), z=7, pod=[MO])
    n('t-biodrowa-zewnetrzna', u((4.55, -10.3), (4.0, -8.95), (2.95, -7.55), (1.5, -6.25), (.1, -5.35), (-1.25, -4.72)), (12, 11), od=wsp, z=7, pod=[MO], koniec='przeciety')
    wew = n('t-biodrowa-wewnetrzna', u((4.55, -10.3), (5.05, -9.2), (5.6, -8.1), (5.92, -7.2), (5.95, -6.3), (6.05, -5.4), (6.3, -4.5), (6.72, -3.72)), (12, 7.6), od=wsp, z=7, pod=[MO], koniec='laczy')
    tyl = n('t-biodrowa-wewnetrzna', u((5.75, -7.75), (6.25, -7.1), (6.75, -6.5)), (9, 7.6), od=wew, z=5, koniec='laczy')
    n('t-posladkowa-gorna', u((6.75, -6.5), (7.12, -5.85), (7.12, -5.3), (6.75, -5.0), (6.2, -5.0), (5.55, -5.2)), (7.4, 6.2), od=tyl, z=5, pod=[q['kosc'], q['pien_lk']])
    il = n('t-biodrowo-ledzwiowa', u((6.2, -7.15), (6.0, -7.95), (5.55, -8.75), (4.75, -9.35), (3.9, -9.75), (3.0, -10.3), (1.75, -10.85), (1.0, -10.8), (.3, -10.3), (-.2, -9.6)), (4.8, 1.8), od=tyl, z=4, pod=[q['ledzwiowy'], MO])
    n('tt-krzyzowe-boczne', u((6.72, -6.52), (7.3, -6.3), (7.95, -5.75), (8.35, -4.95), (8.7, -4.1), (8.98, -3.2), (9.2, -2.2), (9.35, -.9)), (4.2, 1.8), od=tyl, z=5)
    n('t-posladkowa-dolna', u((6.72, -3.72), (7.35, -3.2), (7.85, -2.6), (8.02, -2.0), (7.95, -1.3), (7.7, -.6)), (6.4, 5.6), od=wew, z=7, pod=[q['guziczny'], q['odbytnica']])
    n('t-sromowa-wewnetrzna', u((6.72, -3.72), (6.88, -2.9), (6.95, -2.0), (6.88, -1.2), (6.68, -.4), (6.35, .5), (5.98, 1.35), (5.62, 2.35), (4.95, 3.3), (4.0, 3.5), (3.0, 3.1), (2.2, 2.55), (1.75, 2.35)), (5.4, 4.), od=wew, z=7, pod=[q['guziczny'], q['odbytnica'], q['wkg'], q['pochwa'], q['szyjka'], q['pecherz']])
    n('t-zaslonowa', u((5.97, -5.75), (5.25, -5.05), (4.3, -4.0), (3.3, -3.1), (2.4, -2.55), (1.75, -2.25), (1.36, -2.05), (.95, -1.85)), (4.8, 3.6), od=wew, z=5, pod=[MO, q['pecherz']], zakryte=[(.94, 1.)])
    pe = n('t-pepkowa', u((5.95, -6.4), (5.2, -5.75), (4.2, -4.8), (3.2, -3.85), (2.2, -3.1), (1.35, -2.74), (.5, -2.87)), (6., 2.4), od=wew, z=7, pod=[MO])
    n('gg-pecherzowe-gorne', u((3.55, -4.2), (3.55, -3.4), (3.55, -2.6), (3.4, -1.8), (3.0, -1.1), (2.75, -.5)), (3.4, 1.4), od=pe, z=7); n('gg-pecherzowe-gorne', u((2.45, -3.27), (2.32, -2.7), (2.2, -2.05), (1.95, -1.4), (1.8, -.9)), (3.1, 1.4), od=pe, z=7)
    n(Mc, u((6.12, -5.05), (5.5, -4.6), (5.0, -3.9), (4.85, -3.1), (5.1, -2.4), (5.45, -1.6), (5.5, -1.0)), (5.4, 5.), od=wew, z=7, pod=[MO, q['szyjka']])
    pd = n('t-pecherzowa-dolna', u((6.32, -4.45), (6.3, -3.5), (6.4, -2.4), (6.6, -1.3), (6.45, -.2), (5.8, .6), (5.0, .9), (4.3, .5)), (4., 2.4), od=wew, z=6, pod=[q['szyjka'], q['pochwa'], q['pecherz']])
    od_ = n('t-odbytnicza-srodkowa', u((6.66, -3.82), (7.12, -3.1), (7.42, -2.2), (7.5, -1.2), (7.4, -.2), (7.3, .7), (7.4, 1.6)), (3.8, 1.8), od=wew, z=7)
    n('t-odbytnicza-srodkowa', u((7.32, .5), (7.7, 1.05), (8.15, 1.35), (8.5, 1.3)), (2.4, .8), od=od_, z=7)

    # ================= podpisy
    p = T.podpis; ID = 'przod'
    p(Mc, 1004, 560, 'l', V(5.7, -2.0), n='t. maciczna', w=ID)
    p('t-biodrowa-wspolna', 1004, 60, 'l', V(2.6, -11.6), w=ID)
    p('t-biodrowa-wewnetrzna', 1004, 320, 'l', V(4.62, -8.35), w=ID)
    p('t-biodrowa-zewnetrzna', 1004, 400, 'l', V(6.6, -6.2), w=ID)
    p(Ja, 1004, 140, 'l', V(5.05, -10.6), n='t. jajnikowa', w=ID)
    p(Mc, 1004, 680, 'l', V(1.08, 1.2), n='t. pochwowa (gałąź t.\xa0macicznej)', p=2, w=ID)
    p(Mc, 700, 372, 's', V(3.2, -6.2), n='gałąź jajnikowa', p=2, w=ID); p(Mc, 740, 320, 's', V(3.6, -7.06), n='gałąź jajowodowa', p=2, w=ID); p(Mc, 560, 470, 's', V(.2, -3.95), n='gałęzie maciczne', p=2, w=ID)
    ID = 'bok'; u1 = lambda x, y: U2(x, y)
    p(Mc, 345, 590, 'l', u1(4.9, -3.4), n='t. maciczna', w=ID)
    p('t-posladkowa-gorna', -6, 566, 'p', u1(7.0, -6.0), w=ID); p('tt-krzyzowe-boczne', -6, 616, 'p', u1(8.6, -4.4), p=2, w=ID); p('t-posladkowa-dolna', -6, 660, 'p', u1(7.8, -2.65), w=ID)
    p('t-odbytnicza-srodkowa', -6, 712, 'p', u1(7.5, -1.0), w=ID); p('t-sromowa-wewnetrzna', -6, 772, 'p', u1(5.8, 1.9), w=ID)
    p('t-pepkowa', 345, 640, 'l', u1(3.9, -4.5), p=2, w=ID); p('t-zaslonowa', 345, 690, 'l', u1(2.9, -2.85), p=2, w=ID); p('gg-pecherzowe-gorne', 345, 740, 'l', u1(2.2, -2.05), p=3, w=ID); p('t-pecherzowa-dolna', 100, 900, 'p', u1(6.5, -.6), p=3, w=ID); p('t-biodrowo-ledzwiowa', 260, 520, 'l', u1(.6, -10.6), p=3, w=ID)
    b = T.napis_tla; o = lambda x, y: V(x, y)
    b('macica', *o(-1.0, -4.6), 's', p=1, la='uterus'); b('pęcherz moczowy (odciągnięty)', *o(-.65, 5.0), 's', p=1, la='vesica urinaria'); b('moczowód', 1004, 460, 'l', o(4.75, -3.4), 'ureter', 1)
    b('jajowód', 330, 262, 'p', o(-5.4, -7.35), 'tuba uterina', 1); b('więzadło obłe macicy', 330, 326, 'p', o(-5.2, -5.1), 'lig. teres uteri', 1); b('więzadło szerokie macicy (otrzewna)', 330, 398, 'p', o(-5.4, -3.2), 'lig. latum uteri', 1)
    b('jajnik', *o(3.6, -5.25), 's', p=1, la='ovarium'); b('pochwa', *o(-1.0, 1.0), 's', p=2, la='vagina'); b('wzgórek', *o(-.1, -10.6), 's', p=2, la='promontorium'); b('m. lędźwiowo-udowy', *o(5.8, -12.4), 's', p=2, la='m. iliopsoas')
    b('dźwigacz odbytu', *o(5.2, 2.7), 's', p=2, la='m. levator ani'); b('m. zasłaniacz wewnętrzny', *o(7.1, .6), 's', p=2, la='m. obturatorius internus'); b('kość krzyżowa', *o(1.2, -9.3), 's', p=2, la='os sacrum')
    b('odbytnica', *u1(7.15, 3.0), 's', p=2, la='rectum'); b('pochwa', *u1(4.4, 2.4), 's', p=2, la='vagina'); b('szyjka macicy', *u1(5.3, -1.0), 's', p=2, la='cervix uteri'); b('pęcherz', *u1(2.9, -.2), 's', p=2, la='vesica urinaria'); b('spojenie łonowe', *u1(0, 0), 's', p=2, la='symphysis pubica')
    T.przejscie('aorta-brzuszna', 't-biodrowa-wspolna', 660, 20, 'g', 'Tylna ściana brzucha'); T.przejscie('miednica-meska', 't-biodrowa-wewnetrzna', 170, 470, 'l', 'Wszystkie gałęzie: Miednica męska'); T.przejscie('krocze', 't-sromowa-wewnetrzna', 190, 905, 'd', 'Krocze'); T.przejscie('pachwina', 't-biodrowa-zewnetrzna', 958, 500, 'd', 'Pachwina')
    return T

def podklad():
    P = start(H, SZKIC, BEZ)
    tlo_miednicy(P); przekroj_czolowy(P); przymacicze(P); macica(P); przydatki(P); pecherz(P)
    zniknij(P, box(-60, -60, 338, 1000), 14); zniknij(P, box(0, 430, 352, 1000), 12)
    zniknij(P, box(0, 905, 1000, 1000), 16); zniknij(P, box(985, 0, 1060, 960), 12); zniknij(P, Polygon([(860, 0), (1000, 0), (1000, 120), (930, 60)]), 24)
    bok(P)
    zniknij(P, box(290, 440, 345, 625), 9); zniknij(P, box(-20, 380, 345, 478), 8)
    P.wygas(gora=56, dol=10); P.zapisz('miednica-zenska')

if __name__ == '__main__':
    podklad()
    if '--tlo' not in sys.argv: naczynia().zapisz()
