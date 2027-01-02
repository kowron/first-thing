# Pomocnik zlecenia T11 (trzustka-sasiedztwo, watroba-wyciski, pecherzyk-budowa): łączy warsztat K3 (trzustka, dwunastnica, naczynia) i P2 (przekroje, okrężnica)
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _P2_wspolne as P2
import _K3_wspolne as K
from _P2_wspolne import gd, W, pas, gladz, elipsa, nieregularna, faldy, ring_d, linia, voronoi_diagram, MultiPoint, Okreznica, tluszcz, kropki
from _K3_wspolne import Uk, box, unary_union, affinity, Polygon, Point, LineString
from _K3_wspolne import f, smooth, cr_pts, resample, arclen, point_at, normals, offset_poly, tube, vtube, szer, lamana, col, C, geom_g, gladka, miekko, smuga, narzad, rurka, tasma_d, polyline, warstwy
W_ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ROB = '/tmp/claude-0/s/560123589124/scratchpad/t11rob/'
NAP = 'bez' not in sys.argv


class Ry(K.Ryc):
    """Ryc (K3) z metodami Rys (P2): ks / uz / wyt – działają pomocniki obu warsztatów."""

    def ks(self, name, d):
        self.defs.append('<path id="%s" d="%s"/>' % (self.id(name), d))
        self.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (self.id(name + 'C'), self.id(name)))
        self.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (self.id(name + '-c'), self.id(name)))
        return name

    uz = P2.Rys.uz
    wyt = P2.Rys.wyt

    def zap3(self):
        p = (ROB if 'rob' in sys.argv else W_ + '/ryc/seria3/') + self.fid + '.svg'
        self.save(p)
        t = open(p, encoding='utf-8').read()
        t = t.replace('<g style="stroke-linecap:round;stroke-linejoin:round">', '<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">', 1)
        i = t.index('</defs>')
        t = t[:i] + t[i:].replace('style="fill:none;stroke:', 'style="stroke:')
        t = re.sub(r'(?<![\d.])0\.(\d)', r'.\1', t)
        open(p, 'w', encoding='utf-8').write(t)
        print('po odchudzeniu', len(t.encode()) // 1024, 'KB')


def maska(S, name, stops, poziom=False):
    """wygaszanie wzdłuż osi: stops = [(położenie, krycie)]"""
    H = S.h
    L = 380 if poziom else H
    g = S.lingrad(name + 'g', 0, 0, 380 if poziom else 0, 0 if poziom else H, [('%.3f' % (a / L), 'bg', o) for a, o in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:%s"/></mask>' % (S.id(name), f(H), f(H), g))
    return 'mask="%s"' % S.ref(name)


def numer(S, x, y, t, cel=None, r=8, fill='bg', size=11.5, sw=1.2, przez=()):
    """numer w kółku; cel – punkt na strukturze (krótki odnośnik z kropką)"""
    if cel:
        q = przez[0] if przez else cel
        d = math.dist((x, y), q)
        L = [(x + (q[0] - x) * r / d, y + (q[1] - y) * r / d)] + list(przez) + [cel]
        S.path(polyline(L), stroke='bg', sw=2.8, sop=.7)
        S.leader(L, r=1.8)
    S.circle(x, y, r, fill=fill, stroke='cc', sw=sw)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:700;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + size * .36), f(size), t))


def szr(t, size=12.5, weight=650):
    return szer(t, size, weight) * .9


def odn(S, pts, r=2):
    """odnośnik z jasnym podkładem"""
    S.path(polyline(pts), stroke='bg', sw=3, sop=.75)
    S.leader(pts, r=r)


def podpis(S, x, y, nm, cel=None, sub=None, strona='l', w=0, przez=(), size=12.5, sub_size=11.5, skad=None):
    """podpis; odnośnik z końca (l) albo początku (p) wiersza w; skad – własny punkt wyjścia"""
    nm = [nm] if isinstance(nm, str) else nm
    S.label(x, y, nm, sub, anchor={'l': 'start', 'p': 'end', 'c': 'middle'}[strona], size=size, sub_size=sub_size)
    if cel is None:
        return
    if skad is None:
        s = szr(nm[w], size) + 4
        skad = (x + s if strona == 'l' else x - s, y + size * 1.2 * w - 4)
    odn(S, [skad] + list(przez) + [cel])


def klamra(S, x0, x1, y, sw=1.3, op=.75, h=5):
    """klamra pozioma, ząbek ku górze"""
    m = (x0 + x1) / 2
    r = min(4, (x1 - x0) / 5)
    S.path('M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sQ%s %s %s %sL%s %sQ%s %s %s %s' % tuple(f(v) for v in (
        x0, y + h, x0, y, x0 + r, y, m - r, y, m, y, m, y - h * .8, m, y, m + r, y, x1 - r, y, x1, y, x1, y + h)), stroke='cc', sw=sw, sop=op)


def klamra_kat(S, cx, cy, r, a0, a1, sw=1.4, h=5, n=24, kolor='cc', op=.85):
    """klamra łukowa wokół (cx, cy) na promieniu r, kąty w stopniach"""
    A = [math.radians(a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    pt = lambda q, a: (cx + q * math.cos(a), cy + q * math.sin(a))
    P_ = [pt(r - h, A[0])] + [pt(r, a) for a in A] + [pt(r - h, A[-1])]
    m = (A[0] + A[-1]) / 2
    S.path(polyline(P_), stroke=kolor, sw=sw, sop=op)
    S.path(polyline([pt(r, m), pt(r + h, m)]), stroke=kolor, sw=sw, sop=op)
    return pt(r + h, m)
