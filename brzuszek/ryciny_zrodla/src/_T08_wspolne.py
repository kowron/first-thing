"""Pomocnik zlecenia T08 (mapa narządów względem otrzewnej, nasady krezek, torba sieciowa).
Warsztat K3 (jelito, gruczoł) + P2 (okrężnica, bryły, rurki) na jednej klasie Svg; wspólny szkielet brzucha: 1 cm = 6 j. przy s=1, (dx od linii pośrodkowej, y od szczytu przepony)."""
import sys, os, math, random, re, ast
TU = _TU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _TU)
import _K3_wspolne as K
import _P2_wspolne as P2
from _P2_wspolne import *
from _P2_wspolne import _f
from _T04_wspolne import bryla4, plama, blaszka, dwie_linie, linia_otrz
from shapely.geometry import box

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t08rob'
SERIA = os.path.join(os.path.dirname(_TU), 'seria3')
BEZ = 'bez' in sys.argv
FINAL = 'final' in sys.argv


class R8(K.Ryc):
    """łączy ksztalt()/use() z K3 i ks()/uz()/wyt() z P2; S.pref – przedrostek (ten sam narząd w dwóch panelach)"""
    pref = ''

    def id(self, name):
        return '%s-%s%s' % (self.fid, self.pref, name)

    def ref(self, name):
        return 'url(#%s)' % self.id(name)

    def ks(self, name, d):
        self.defs.append('<path id="%s" d="%s"/>' % (self.id(name), d))
        self.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (self.id(name + 'C'), self.id(name)))
        self.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (self.id(name + '-c'), self.id(name)))
        return name

    def uz(self, name, fill='none', tr=None, **k):
        self.add('<use href="#%s"%s style="%s"/>' % (self.id(name), ' transform="translate(%s %s)"' % tr if tr else '', self._st(fill, **k)))

    def wyt(self, name, extra=''):
        self.add('<g clip-path="url(#%s)"%s>' % (self.id(name + 'C'), ' ' + extra if extra else ''))

    def zap(self):
        for k in ([ROB, SERIA] if FINAL else [ROB]):
            self.save(os.path.join(k, self.fid + '.svg'))
        # nieużywane przycięcia i kształty
            p = os.path.join(k, self.fid + '.svg')
            t = open(p, encoding='utf-8').read()
            for m in re.findall(r'<clipPath id="([^"]+)"><use href="[^"]+"/></clipPath>', t):
                if 'url(#%s)' % m not in t:
                    t = re.sub(r'<clipPath id="%s"><use href="[^"]+"/></clipPath>' % re.escape(m), '', t)
            t = t.replace('fill:none;stroke', 'stroke').replace('<g style="stroke-linecap:round;stroke-linejoin:round">', '<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">', 1)
            t = re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', t)
            open(p, 'w', encoding='utf-8').write(t)
        print(self.fid, 'H', self.h, '%.0f KB' % (len(t.encode()) / 1024), 'FINAL' if FINAL else 'rob')


def wyg(S, name, x0, y0, x1, y1, x, y, w, h, p=.1):
    """wygaszenie do tła: (x0,y0) pełne, (x1,y1) przezroczyste"""
    S.rect(x, y, w, h, fill=S.lingrad(name, x0, y0, x1, y1, [(0, 'bg', 1), (p, 'bg', 1), (1, 'bg', 0)], 'userSpaceOnUse'))


def maska(S, name, x1, y1, x2, y2, box_, stops=((0, 0), (1, 1))):
    """maska przezroczystości (liczy się tylko krycie, więc działa też w ciemnym motywie); zwraca atrybut grupy"""
    x, y, w, h = box_
    g = S.lingrad(name + 'g', x1, y1, x2, y2, [(o, 'bg', a) for o, a in stops], 'userSpaceOnUse')
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="%s" y="%s" width="%s" height="%s" style="mask-type:alpha"><rect x="%s" y="%s" width="%s" height="%s" style="fill:%s"/></mask>' % ((S.id(name),) + tuple(f(q) for q in (x, y, w, h, x, y, w, h)) + (g,)))
    return 'mask="url(#%s)"' % S.id(name)


def szr(t, size=12.5, weight=650):
    return szer(t, size, weight) * .9


def podpis(S, x, y, nm, cel, sub=None, strona='l', w=0, przez=(), size=12.5, dy=0, skad=None):
    nm = [nm] if isinstance(nm, str) else nm
    S.label(x, y, nm, sub, anchor={'l': 'start', 'p': 'end', 'c': 'middle'}[strona], size=size)
    if cel is None:
        return
    if skad is None:
        s = szr(nm[w], size) + 4
        skad = (x + s if strona == 'l' else x - s, y + size * 1.2 * w - 4 + dy)
    S.leader([skad] + list(przez) + [cel])


# ================================================================ szkielet
_T = open(os.path.join(_TU, '_K7_wspolne.py'), encoding='utf-8').read()


def _dane(n):
    i = _T.index('\n' + n + ' = [') + len(n) + 4
    g = 0
    for j in range(i, len(_T)):
        g += (_T[j] == '[') - (_T[j] == ']')
        if g == 0:
            return ast.literal_eval(_T[i:j + 1])


BIODRO, KRESA, KRZYZ, OTWOR, OTW_KRZ, NERKA = (_dane(n) for n in ('BIODRO', 'KRESA', 'KRZYZ', 'OTWOR', 'OTW_KRZ', 'NERKA'))
mied = lambda pts: [(.516 * x, 176 + .486 * (y - 283)) for x, y in pts]      # miednica K7 -> szkielet
KR_Y = [22, 42, 64, 86, 108, 130, 152, 174]                                  # górne brzegi Th11, Th12, L1 … L5, wzgórek
PRZEP = [(-85, 82), (-83, 52), (-74, 22), (-56, 4), (-36, 0), (-14, 8), (2, 12), (18, 9), (38, 4), (58, 9), (74, 28), (83, 58), (85, 88)]


class Uk:
    """szkielet -> rysunek"""

    def __init__(u, cx, y0, s=1.0, sx=None):
        u.cx, u.y0, u.s, u.sx = cx, y0, s, sx or s

    def __call__(u, pts, z=1):
        return [(u.cx + z * x * u.sx, u.y0 + y * u.s) for x, y in pts]

    def p(u, x, y):
        return (u.cx + x * u.sx, u.y0 + y * u.s)

    def g(u, geom):
        return affinity.affine_transform(geom, [u.sx, 0, 0, u.s, u.cx, u.y0])


def zam(pts, tol=.2, n=8):
    return gd(Polygon(cr_pts(pts, n, True)).buffer(0), tol)


def otw(pts, tol=.15, n=10):
    return linia(pts, n=n, tol=tol)


def kosci(S, u, op=.8, od=1, bio=True, kon=.45, fill=1.0):
    """blade tło: kręgi, kość krzyżowa, talerze biodrowe"""
    s = u.s
    S.g('style="opacity:%s"' % op)
    if bio:
        for z in (-1, 1):
            S.path(zam(u(mied([(50, 304), (62, 314), (76, 332), (82, 356), (77, 384), (62, 408), (56, 412), (50, 404), (52, 372), (44, 340)]), z)), fill='bone', fop=.6)
            q = Polygon(cr_pts(u(mied(BIODRO), z), 8, True)).buffer(0).difference(Polygon(cr_pts(u(mied(OTWOR), z), 8, True)).buffer(0))
            S.path(gd(q, .2), fill='bg')
            S.path(gd(q, .2), fill='bone', fop=.72 * fill, stroke='cc', sw=1, sop=kon * .9)
            S.path(otw(u(mied([(66, 256), (88, 236), (112, 226), (134, 232)]), z)), stroke='bg', sw=4 * s, sop=.6)
        kr = u(mied(KRZYZ)) + u(mied(KRZYZ), -1)[::-1][1:-1]
        S.path(zam(kr), fill='bg')
        S.path(zam(kr), fill='bone', fop=.85 * fill, stroke='cc', sw=1, sop=kon)
        for x, y, rx, ry in OTW_KRZ:
            for z in (-1, 1):
                (a, b), = u(mied([(x, y)]), z)
                S.ellipse(a, b, rx * .52 * s, ry * .5 * s, fill='cc', fop=.12, stroke='cc', sw=.7, sop=.25, rot=z * 18)
    for i in range(od, 7):
        y = KR_Y[i]
        w = 13.2 + i * .45
        for z in (-1, 1):
            if i >= 2:
                S.path(zam(u([(w - 3, y + 6), (w + 7, y + 6.4), (w + 17, y + 4), (w + 20, y + 6), (w + 18, y + 9.4), (w + 7, y + 11), (w - 3, y + 12)], z)), fill='bone', stroke='cc', sw=.9, sop=kon)
            else:
                S.path(zam(u([(w - 3, y + 2), (w + 12, y + 3), (w + 34, y + 11), (w + 56, y + 24), (w + 55, y + 27.4), (w + 32, y + 15.5), (w + 10, y + 7.6), (w - 3, y + 7)], z)), fill='bone', stroke='cc', sw=.9, sop=kon)
        S.path(zam(u([(-w, y + .8), (-w * .5, y), (w * .5, y), (w, y + .8), (w - 1.8, y + 9), (w, y + 17.2), (w * .5, y + 18), (-w * .5, y + 18), (-w, y + 17.2), (-w + 1.8, y + 9)])), fill='bone', stroke='cc', sw=1, sop=kon)
        S.path(zam(u([(-w - .3, y + 18.9), (0, y + 18.4), (w + .3, y + 18.9), (w + .8, y + 20.2), (w, y + 21.6), (0, y + 22), (-w, y + 21.6), (-w - .8, y + 20.2)])), fill='soft4', stroke='cc', sw=.8, sop=kon * .8)
    S.eg()


PSM = [(13, 78), (14, 105), (16, 128), (20, 150), (27, 170), (35, 189), (43, 208), (49, 228), (48, 250), (45, 272)]
PSL = [(18, 78), (25, 105), (30, 128), (36, 150), (45, 170), (53, 189), (59, 208), (62, 228), (61, 250), (57, 272)]


def ledzwiowe(S, u, op=1, kontur=1.1, konturop=.55, t0=.22, t1=.5, wl=5):
    """mięśnie lędźwiowo-udowe"""
    if op != 1:
        S.g('style="opacity:%s"' % op)
    for z in (-1, 1):
        a, b = cr_pts(PSM, 8), cr_pts(PSL, 8)
        g = Polygon(u(a, z) + u(b, z)[::-1]).buffer(0)
        nm = 'ps%d' % (z + 1)
        P2.bryla(S, nm, gd(g, .2), baza='soft', ton='musc', t0=t0, t1=t1, glebia=5 * u.s, kontur=0, rzut=None, blask=.35, lekka=True)
        S.wyt(nm)
        D = ''
        for k in [(j + .6) / wl for j in range(wl)]:
            D += otw(u([(p[0] + (q[0] - p[0]) * k, p[1]) for p, q in zip(PSM, PSL)], z))
        S.path(D, stroke='art', sw=.8, sop=.32, dash='22 5 13 6')
        S.eg()
        S.uz(nm, stroke='cc', sw=kontur, sop=konturop)
    if op != 1:
        S.eg()


# ================================================================ naczynia tła
AOR = [(1.5, 16), (2, 60), (2.5, 100), (2.5, 138)]
VCI = [(-10, 14), (-10, 60), (-10, 100), (-10.5, 144)]
BWS = {-1: [(1.5, 134), (-7, 152), (-19, 168), (-31, 188), (-42, 210), (-49, 236)], 1: [(2.5, 134), (9, 150), (18.5, 167), (30.5, 187), (42.5, 210), (50, 236)]}
ZWS = {-1: [(-10.5, 138), (-14, 154), (-22, 170), (-33, 190), (-43, 212)], 1: [(-10, 142), (1, 157), (13, 170), (26, 189), (38, 212)]}
BWN = {-1: [(-20, 169), (-21, 182), (-27, 198), (-33, 212)], 1: [(23, 175), (22, 186), (26, 199), (31, 212)]}


def wielkie_naczynia(S, u, op=1, obrys=1.2, swiatlo=.4):
    if op != 1:
        S.g('style="opacity:%s"' % op)
    k = u.s
    S.g(maska(S, 'mwn', 0, u.y0 + 16 * k, 0, u.y0 + 40 * k, (60, u.y0, 260, 300 * k)))
    P2.rysuj_rurki(S, [(u(VCI), 11 * k, 11 * k)] + [(u(ZWS[z]), 7 * k, 5 * k) for z in (-1, 1)], 'ven', obrys=obrys, swiatlo=swiatlo)
    P2.rysuj_rurki(S, [(u(AOR), 9.4 * k, 8.4 * k)] + [(u(BWS[z]), 6 * k, 4.4 * k) for z in (-1, 1)] + [(u(BWN[z]), 4.4 * k, 3 * k) for z in (-1, 1)], 'art', obrys=obrys, swiatlo=swiatlo)
    S.eg()
    if op != 1:
        S.eg()


# ================================================================ narządy tylnej ściany
def nerka_pg(u, z):
    """z=-1 prawa (rysunek: po lewej), z=1 lewa; prawa o pół kręgu niżej; wnęka zwrócona do kręgosłupa"""
    a = math.radians(9)
    x0, y0 = (47, 86) if z < 0 else (46, 75)
    P_ = [(x * .5, y * .53) for x, y in NERKA]
    P_ = [(x0 + (x * math.cos(a) + y * math.sin(a)), y0 - x * math.sin(a) * 1 + y * math.cos(a)) for x, y in P_]
    return u(P_, z)


NADN = {-1: [(33, 59), (35.5, 51), (39.5, 44), (44, 41), (48.5, 44), (52.5, 51), (55, 58), (49, 57), (43, 58.5), (37, 62)], 1: [(27, 56), (28.5, 45), (33, 35), (39, 33), (45, 38), (45, 43), (39, 44), (34, 50), (32, 58)]}
MOCZ = {-1: [(31, 92), (28, 104), (27, 120), (28, 138), (28.5, 154), (28, 168), (27, 180), (29, 194), (33, 208), (35, 221), (30, 234), (21, 242)],
        1: [(30, 82), (27.5, 96), (26.5, 116), (28, 138), (30, 156), (31, 170), (30.5, 182), (30.5, 193), (33, 207), (35.5, 221), (30, 234), (21, 242)]}
DW_K = .41
DW = lambda u: K.Uk(DW_K * u.s, u.cx - 190 * DW_K * u.s, u.y0 + (31 - .0) * u.s)     # układ wzorcowy dwunastnicy K3 (linia pośrodkowa 190)
