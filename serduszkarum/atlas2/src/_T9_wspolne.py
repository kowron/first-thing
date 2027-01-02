"""Wspólne kształty zlecenia T9 (udo, kolano). Wymiary w cm, kończyna dolna LEWA od przodu: x dodatnie = bocznie (na rysunku w prawo), y w dół.
(0, 0) = środek głowy kości udowej; linia pośrodkowa ciała x = -8.8; szpara stawu kolanowego y ≈ 44; rozwór ścięgnisty y ≈ 30–37; podział t. podkolanowej y ≈ 50.5.
Widok od tyłu = uklad(..., lustro=True) i malowanie od nowa (światło zawsze z lewej-góry)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T5_wspolne import *

UDOWA = [(5.0, -1.1), (6.2, -.5), (6.95, 1.2), (6.9, 3.0), (6.2, 5.0), (5.65, 7.5), (5.25, 11), (4.65, 16), (3.8, 22), (2.95, 28), (2.5, 32), (2.5, 35), (2.95, 37.2), (3.6, 38.8), (3.75, 40.6), (3.4, 42.6),
         (2.5, 43.7), (1.3, 43.8), (.4, 43.2), (-.6, 42.5), (-1.5, 43.3), (-2.6, 44.05), (-4.0, 43.9), (-4.9, 42.6), (-5.2, 40.8), (-5.0, 39.4), (-4.7, 38.2), (-3.6, 37.0), (-2.5, 35), (-1.35, 31.5), (-.05, 27),
         (.9, 22), (1.95, 16), (2.6, 11), (2.75, 8), (1.95, 7.0), (1.45, 5.9), (1.8, 4.7), (2.2, 3.7), (1.75, 2.7), (1.1, 2.15), (0, 2.42), (-1.7, 1.72), (-2.42, 0), (-1.7, -1.72), (0, -2.42), (1.5, -1.95), (2.5, -1.2), (3.4, -.65), (4.2, -.6)]
PISZCZEL = [(-4.7, 45.1), (-4.3, 44.45), (-2.6, 44.5), (-1.3, 44.15), (-.8, 44.3), (-.2, 44.1), (.8, 44.5), (2.5, 44.45), (3.05, 45.2), (2.95, 46.4), (2.25, 47.8), (1.4, 49.4), (.9, 51.5), (.65, 55), (.55, 60), (.5, 66),
            (-2.45, 66), (-2.55, 60), (-2.7, 55), (-3.0, 51.5), (-3.6, 49), (-4.4, 47), (-4.8, 46)]
STRZALKA = [(3.3, 45.7), (4.05, 46.2), (4.45, 47.2), (4.25, 48.5), (3.95, 50), (3.85, 55), (3.9, 66), (2.95, 66), (3.0, 55), (3.05, 50), (2.9, 48.4), (2.7, 47.2), (2.75, 46.2)]
RZEPKA = [(-.65, 37.15), (.6, 37.4), (1.5, 38.5), (1.45, 39.9), (.6, 41.2), (-.6, 42.0), (-1.75, 41.2), (-2.6, 39.9), (-2.65, 38.5), (-1.8, 37.4)]
BLONA_G = [(1.0, 51.4), (1.9, 51.9), (3.0, 51.2), (3.05, 55), (3.0, 66), (.5, 66), (.6, 60), (.7, 55)]      # błona międzykostna; nad nią górny otwór
MIEDNICA_L = [(-.6, -9), (4.2, -9), (4.5, -8), (3.9, -7.1), (3.0, -6.1), (2.5, -5.0), (2.5, -4.0), (2.95, -2.6), (3.0, -.6), (2.6, 1.2), (1.4, 2.6), (.0, 3.1), (-1.6, 3.3), (-2.0, 4.6), (-2.0, 6.0), (-2.7, 7.2), (-3.9, 7.3),
              (-4.9, 6.2), (-6.2, 5.2), (-7.6, 4.6), (-8.55, 4.2), (-8.6, 2.0), (-8.5, .3), (-7.6, -.1), (-6.5, .1), (-5.2, -.7), (-3.6, -1.7), (-2.7, -2.6), (-2.6, -4.4), (-2.9, -6.4), (-3.2, -9)]
ZASLON = [(-3.3, 1.5), (-2.7, 2.6), (-2.9, 4.2), (-3.9, 5.2), (-5.3, 4.6), (-6.5, 3.5), (-6.3, 2.2), (-5.0, 1.2)]

def kosc_udowa(P, T, tyl=False):
    k = T.u/30; g0 = ksztalt(UDOWA, .1); g = kosc(P, g0, T, 24); K = lambda pts, sz, op=.4, kol='#7b6040': P.kreska(m(T, pts), kol, sz*k, op)
    P.bryla(g, 'kosc', r=56*k, wyp=.75, faktura=.32, ziarno=9*max(k, .8), plamy=1., kontur=1.4, wtop=(Polygon(m(T, [(-9, -5), (9, -5), (9, 34.5), (-9, 34.5)])), 34*k))         # pełne kłykcie
    gl = gt(T, Point(0, 0).buffer(2.42, 24)); P.bryla(gl, 'kosc', r=60*k, wyp=.9, faktura=.2, ziarno=9, kontur=1.2)
    if not tyl:
        K([(5.2, .6), (4.1, 2.2), (3.0, 4.2), (2.3, 5.6)], 3, .45)                                              # kresa międzykrętarzowa
        P.dolek(gt(T, ksztalt([(-2.3, 39.0), (-.6, 38.0), (1.4, 39.0), (1.2, 41.8), (-.6, 42.6), (-2.0, 41.8)], .1)), .20, 8*k)     # powierzchnia rzepkowa
        K([(-3.4, 38.2), (-2.6, 39.8), (-2.4, 42.2)], 2, .3); K([(2.2, 38.6), (1.7, 40.2), (1.6, 42.4)], 2, .3)
    else:
        P.dolek(gt(T, ksztalt([(3.9, .2), (4.7, .3), (4.9, 1.4), (4.2, 1.9), (3.6, 1.2)], .1)), .4, 5*k)            # dół krętarzowy
        K([(5.6, 1.0), (4.6, 2.9), (3.4, 4.6), (2.5, 5.6)], 4.5, .4)                                            # grzebień międzykrętarzowy
        K([(4.2, 8), (3.7, 12), (3.05, 17.5), (2.2, 23.5), (1.3, 28)], 5, .5); K([(1.3, 28), (.9, 32), (2.2, 36.4)], 2.6, .3); K([(1.3, 28), (-1.2, 32.4), (-3.5, 36.6)], 2.6, .3)   # kresa chropawa i jej rozejście
        P.dolek(gt(T, ksztalt([(-1.9, 41.0), (-1.2, 39.9), (-.5, 39.7), (.2, 40.0), (.9, 41.0), (.8, 42.8), (.2, 43.4), (-.6, 42.4), (-1.5, 43.3), (-2.0, 42.6)], .1)), .45, 9*k)      # dół międzykłykciowy
        P.dolek(gt(T, ksztalt([(-1.9, 35.5), (.4, 33.5), (1.8, 35.8), (1.6, 38.4), (-.4, 39.2), (-2.6, 38.4)], .1)), .10, 10*k)
    return g

def kosci_goleni(P, T, tyl=False):
    k = T.u/30; bl = gt(T, ksztalt(BLONA_G, .1)); K = lambda pts, sz, op=.35: P.kreska(m(T, pts), '#7b6040', sz*k, op)
    def st(): return kosc(P, ksztalt(STRZALKA, .1), T, 15)
    def pi():
        g = kosc(P, ksztalt(PISZCZEL, .1), T, 24)
        P.bryla(g, 'kosc', r=44*k, wyp=.6, faktura=.32, ziarno=9, plamy=1., kontur=1.2, wtop=(Polygon(m(T, [(-9, 49), (9, 49), (9, 70), (-9, 70)])), 26*k)); return g
    P.bryla(bl, ('#b3a78a', '#e2dac3', '#f7f2e2', '#857a5c'), r=4, wyp=.35, kontur=.8, wlokna=[m(T, [(.4, y), (1.8, y+.9), (3.2, y+1.8)]) for y in np.arange(49, 66, .28)], w_moc=.8)
    if tyl: g = pi(); s = st(); K([(1.6, 48.4), (.0, 50.4), (-1.6, 52.6), (-2.4, 55)], 3.4, .4)                          # kresa m. płaszczkowatego
    else:
        s = st(); g = pi()
        kosc(P, ksztalt([(-.95, 47.6), (-.2, 47.6), (.15, 48.6), (-.1, 49.9), (-.6, 50.6), (-1.15, 49.9), (-1.3, 48.6)], .1), T, 12, cien=(1.5, 2, 3, .2), kontur=.7)
        K([(-.5, 51), (-.75, 56), (-.8, 62)], 3, .3)
    return g, s, bl

def rzepka(P, T): return kosc(P, ksztalt(RZEPKA, .1), T, 24, cien=(3, 5, 6, .42), wyp=.9)

def miednica(P, T):
    g = kosc(P, ksztalt(MIEDNICA_L, .1), T, 26); z = gt(T, ksztalt(ZASLON, .1))
    P.bryla(z, ('#8f7c62', '#c8b697', '#dccdb0', '#6d5a3c'), r=5, wyp=.5, kontur=1.1); P.dolek(z, .45, 7*T.u/30); return g

def skora(P, T, pts, r=34):
    g = gt(T, ksztalt(pts, .1)); P.cien(g, 9, 13, 15, .2)
    P.bryla(g, 'skora', r=r, wyp=.42, plamy=.6, faktura=.06, ziarno=3, kontur=1.6); P.plama(g.buffer(-20), '#e6bda4', .34, 12); return g
def przecznie(P, T, a, b, gr, seed=3, pal=CIECIE):
    """Nierówny brzeg szeroko odciętego mięśnia (od a do b)."""
    c = krzywa(m(T, [a, ((a[0]+b[0])/2, (a[1]+b[1])/2+.12), b]), 3); rnd = random.Random(seed)
    P.bryla(szereg([(x, y+rnd.uniform(-1.4, 1.4)) for x, y in c[::3]], gr*T.u), pal, r=gr*T.u, faktura=1., ziarno=3, kontur=1., wyp=.6, cien=(2, 4, 4, .35))

def ciety(P, os_, szer, T, gr=.38, koniec=False, kon=None, **kw):
    """Dalsza część odciętego mięśnia: brzusiec równo ucięty na początku (koniec=True: na końcu), z owalną powierzchnią cięcia."""
    import _T5_wspolne as w
    a, b = (os_[-1], os_[-2]) if koniec else (os_[0], os_[1]); h = szer[-1] if koniec else szer[0]
    l = math.dist(a, b); ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l; nx, ny = -uy, ux
    pol = gt(T, Polygon([(a[0]-nx*9, a[1]-ny*9), (a[0]+nx*9, a[1]+ny*9), (a[0]+nx*9-ux*9, a[1]+ny*9-uy*9), (a[0]-nx*9-ux*9, a[1]-ny*9-uy*9)]))
    st = w.mies
    def pod(P_, L, R, T_, g=None, **k): return st(P_, L, R, T_, g=g.difference(pol) if g is not None else None, **k)
    w.mies = pod
    try: g = brzusiec(P, os_, szer, T, **kw)
    finally: w.mies = st
    e = ciecie(P, (a[0]-nx*h, a[1]-ny*h), (a[0]+nx*h, a[1]+ny*h), gr, T); return unary_union([g, e])
