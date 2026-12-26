"""Pomocnik zlecenia T07 (worek powięziowy nerki, tętnice nerki, przebieg moczowodu). Warsztat K4 (Rys, bryla, tłuszcz, rurki) + nerka w przekroju, wstęgi powięzi, strzałki."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *
from _P2_wspolne import _f

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t07rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv


def zapisz7(S):
    """--rob -> katalog roboczy, inaczej ryc/seria3"""
    svg, powt = lekki(S.render())
    defs = []
    for k, d in enumerate(powt):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    svg = re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', svg)
    p = os.path.join(ROB if '--rob' in sys.argv else SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


def wyg(S, name, x0, y0, x1, y1, x, y, w, h):
    """wygaszenie do tła: prostokąt z gradientem; (x0,y0) – pełne tło, (x1,y1) – przezroczyste"""
    S.rect(x, y, w, h, fill=S.lingrad(name, x0, y0, x1, y1, [(0, 'bg', 1), (.12, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))


def lin(S, name, x1, y1, x2, y2, stops):
    return S.lingrad(name, x1, y1, x2, y2, stops, 'userSpaceOnUse')


def piramidy(S, P_, stoz, kontur=1.1, pre='py', n=8):
    """piramidy nerkowe jak w nerka-oslonki / nerka-przekroj: P_ = [(obrys_d, wierzchołek, a, b)] – a, b końce podstawy"""
    for i, (d, W_, A_, B_) in enumerate(P_):
        far = max(math.hypot(q[0] - W_[0], q[1] - W_[1]) for q in (A_, B_)) * 1.06
        S.path(d, fill='bg')
        S.path(d, fill=S.radgrad('%s%d' % (pre, i), W_[0], W_[1], far, [(0, 'mix', .2), (.3, 'mix', .4), (.65, 'mix', .62), (1, 'mix', .92)], units='userSpaceOnUse'))
        D = ''
        for j in range(1, n):
            u = j / n
            q = (A_[0] + (B_[0] - A_[0]) * u, A_[1] + (B_[1] - A_[1]) * u)
            e = .04 + .1 * (j % 2)
            D += 'M%s %sL%s %s' % (f(q[0] + (W_[0] - q[0]) * e), f(q[1] + (W_[1] - q[1]) * e), f(q[0] + (W_[0] - q[0]) * .8), f(q[1] + (W_[1] - q[1]) * .8))
        S.path(D, stroke='bg', sw=.9, sop=.5)
        S.path(D, stroke='mix', sw=.7, sop=.8, attrs='transform="translate(.8 .3)"')
        S.path(d, stroke='cc', sw=kontur, sop=.8)


def obrys_piramidy(w, b0, b1, pap=3, wyp=3):
    """w – brodawka; b0, b1 – końce podstawy (jednostki rysunku); zwraca punkty kontrolne obrysu"""
    (wx, wy), (ax, ay), (bx, by) = w, b0, b1
    mx, my = (ax + bx) / 2, (ay + by) / 2
    L = math.hypot(mx - wx, my - wy)
    dx, dy = (mx - wx) / L, (my - wy) / L
    nx, ny = -dy, dx
    s = 1 if (ax - mx) * nx + (ay - my) * ny > 0 else -1
    q = L * .08
    return [(wx - dx * q * .5, wy - dy * q * .5), (wx + nx * s * pap * .8 + dx * q * .7, wy + ny * s * pap * .8 + dy * q * .7),
            (wx + (ax - wx) * .5, wy + (ay - wy) * .5), (ax - dx * q, ay - dy * q), (ax + (mx - ax) * .22 + dx * q * .5, ay + (my - ay) * .22 + dy * q * .5),
            (mx + dx * wyp, my + dy * wyp), (bx + (mx - bx) * .22 + dx * q * .5, by + (my - by) * .22 + dy * q * .5), (bx - dx * q, by - dy * q),
            (wx + (bx - wx) * .5, wy + (by - wy) * .5), (wx - nx * s * pap * .8 + dx * q * .7, wy - ny * s * pap * .8 + dy * q * .7)]


def torebka(S, d, w=3.4, swiatlo=True):
    """torebka włóknista: oliwkowa obwódka z konturem"""
    S.path(d, stroke='cc', sw=w + 2.6)
    S.path(d, stroke='oth', sw=w)
    if swiatlo:
        S.path(d, stroke='bg', sw=.9, sop=.5, attrs='transform="translate(-.5 -.6)"')


def powiez(S, d, w=3.4, halo=True, kol='mix'):
    """blaszka powięzi w przekroju"""
    if halo:
        S.path(d, stroke='bg', sw=w + 3.2, sop=.85)
    S.path(d, stroke='cc', sw=w + 1.6)
    S.path(d, stroke=kol, sw=w)
    S.path(d, stroke='bg', sw=.9, sop=.45)


def plamka(S, x, y, w, h, op=.55, r=8):
    """ciche podświetlenie napisu"""
    S.rect(x, y, w, h, r, fill='hi', fop=op)


def najbl7(P_, p):
    """najbliższy punkt łamanej"""
    L_ = LineString(P_)
    q = L_.interpolate(L_.project(Point(p)))
    return (q.x, q.y)
