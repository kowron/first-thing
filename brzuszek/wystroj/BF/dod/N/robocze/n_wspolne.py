"""wspólne klocki motywów dodatku N (Notatki). Zapis ścieżek pełny (M O c l h v), bez skrótów – taki rozwija rt.js."""
import sys, os
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.abspath(H + '/../../../gen'))
import stary
from wyc import *
from m_zoladek import twig, dash

LK = dict(step=13, r=7.4, hole=1.75, out=1.8)          # koronka: ta sama w całym dodatku (gęstość jak w prototypie, trochę lżejsza)

def al(L, w, x, y, a):
    """migdałowe nacięcie wyśrodkowane w (x,y)"""
    return T(AF.translate(almond(L, w), -L / 2, 0), x, y, a)

def dr(L, w, x, y, a):
    """kropla: szpic w (x,y), obły koniec dalej w kierunku a"""
    return T(drop(L, w, 1), x, y, a)

def d0(L, w, x, y, a):
    """kropla odwrócona: obły koniec w (x,y), szpic dalej"""
    return T(drop0(L, w, 1), x, y, a)

def wzdluz(c, n, L, w, s=0, a0=0, a1=1, off=0, k=None):
    """n nacięć migdałowych wzdłuż krzywej (obrót s względem stycznej, przesunięcie off w bok)"""
    p = c if isinstance(c, Path) else Path(c); out = []
    for i in range(n):
        t = a0 + (a1 - a0) * (i + .5) / n; x, y, a = p.at(p.L * t); b = (a + 90) * D; q = k(t) if k else 1
        out.append(al(L * q, w * (.6 + .4 * q), x + math.cos(b) * off, y + math.sin(b) * off, a + s))
    return out

def grzebien(p, n, L, w, side=90, a0=0, a1=1, off=0, k=None):
    """n kropel odchodzących w bok od krzywej"""
    p = p if isinstance(p, Path) else Path(p); out = []
    for i in range(n):
        t = a0 + (a1 - a0) * (i + .5) / n; x, y, a = p.at(p.L * t); b = a + side; q = k(t) if k else 1
        if q <= .05: continue
        out.append(dr(L * q, w * (.55 + .45 * q), x + math.cos(b * D) * off, y + math.sin(b * D) * off, b))
    return out

def spod(P, g, sym_=False, step=None, start='top', skip=None, buf=3.6, sm=1.4):
    """podkład: najciemniejszy papier z koronką"""
    st = step or LK['step']; k = st / LK['step']; b = soft(fill(g), sm).buffer(buf)
    if b.geom_type != 'Polygon': b = max(b.geoms, key=lambda x: x.area)
    f = slace if sym_ else lace; kw = dict(skip=skip) if sym_ else dict(skip=skip, start=start)
    P.add(1, f(b, st, LK['r'] * k, LK['hole'] * k, LK['out'] * k, **kw)); return b

# zęby widziane od strony zgryzu
def z_inc(w, d): return Polygon([(-w / 2, -d / 2), (w / 2, -d / 2), (w * .38, d / 2), (-w * .38, d / 2)]).buffer(-2).buffer(3.2, quad_segs=6)
def z_can(w): return shape('0,%f %f,-1 0,%f %f,-1' % (-w * .70, w * .56, w * .58, -w * .56))
def z_pre(w, d): return cut(ell(0, 0, w / 2, d / 2), al(d * .55, 2.8, 0, 0, 90))
def z_mol(w):
    g = box(-w / 2, -w / 2, w / 2, w / 2).buffer(-3.6).buffer(4.4, quad_segs=6)
    return cut(g, al(w * .62, 3.2, 0, 0, 0), al(w * .62, 3.2, 0, 0, 90))
def luk(arch, W, d=(9, 14), s=1, u0=.5):
    """łuk zębowy: siekacz przyśrodkowy, boczny, kieł, 2 przedtrzonowe, trzonowe; W – szerokości"""
    T_, u = [], u0
    for k, w in zip('iicppmmm', W):
        x, y, a = arch.at(u + w / 2)
        g = {'i': lambda: z_inc(w - 2.2, d[0]), 'c': lambda: z_can(w - .8), 'p': lambda: z_pre(d[1] + 2.4, w - 1.2), 'm': lambda: z_mol(w - 2)}[k]()
        T_.append(T(g, x, y, a)); u += w
    return T_
