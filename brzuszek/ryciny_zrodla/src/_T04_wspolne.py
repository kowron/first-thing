# Pomocnik zlecenia T04 (wątroba od przodu, od tyłu, wnęka) – warsztat P2 + blaszki otrzewnej
from _P2_wspolne import *
from _P2_wspolne import _f

ROB4 = '/tmp/claude-0/s/560123589124/scratchpad/t04rob'
KAT4 = '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/seria3'
FINAL = 'final' in sys.argv
NAP = 'bez' not in sys.argv


def zap4(S):
    for k in ([KAT4, ROB4] if FINAL else [ROB4]):
        os.makedirs(k, exist_ok=True)
        S.save(os.path.join(k, S.fid + '.svg'))
    print(S.fid, 'H', S.h, os.path.getsize(os.path.join(ROB4, S.fid + '.svg')) // 1024, 'KB', 'FINAL' if FINAL else '')


def plama(S, name, x, y, rx, ry, kolor='bg', op=.4, rot=0, sr=.5):
    """miękka plama światła / cienia (gradient eliptyczny)"""
    g = S.radgrad(name, .5, .5, .5, [(0, kolor, op), (sr, kolor, op * .45), (1, kolor, 0)])
    S.ellipse(x, y, rx, ry, fill=g, rot=rot)


def przes(pts, dx, dy):
    return [(x + dx, y + dy) for x, y in pts]


def blaszka(S, name, A, B, n=9, op=.2, brzeg0=False, brzeg1=False, brzegB=True, prazki=.26, zwis=.06, kolor='teal', podklad=.45, sw=1.4, seed=3, podwojny=True, rzut=None):
    """Cienka, półprzezroczysta blaszka otrzewnej rozpięta między przyczepem A a odciętym brzegiem B (ten sam kierunek).
    podwojny – brzeg B jako dwie równoległe linie (dwie blaszki)."""
    a, b = resample(cr_pts(A, 12), 1.5), resample(cr_pts(B, 12), 1.5)
    La, Lb = arclen(a)[-1], arclen(b)[-1]

    def ni(t):
        p, q = point_at(a, max(1e-6, La * t)), point_at(b, max(1e-6, Lb * t))
        d = math.dist(p, q) or 1
        ux, uy = (q[0] - p[0]) / d, (q[1] - p[1]) / d
        w = zwis * (1 - 2 * t) * d
        return [p, (p[0] + (q[0] - p[0]) * .33 - uy * w, p[1] + (q[1] - p[1]) * .33 + ux * w),
                (p[0] + (q[0] - p[0]) * .67 - uy * w, p[1] + (q[1] - p[1]) * .67 + ux * w), q]
    e0, e1 = cr_pts(ni(0), 8), cr_pts(ni(1), 8)
    pg = Polygon(a + e1 + b[::-1] + e0[::-1]).buffer(0)
    pg = max(pg.geoms, key=lambda g: g.area) if hasattr(pg, 'geoms') else pg
    S.ks(name, gd(pg, .15))
    if rzut:
        S.uz(name, fill='cc', tr=rzut, fop=.13)
    if podklad:
        S.uz(name, fill='bg', fop=podklad)
    S.uz(name, fill=kolor, fop=op)
    rnd = random.Random(seed)
    J, C_, F_ = '', '', ''
    for i in range(1, n):
        t = i / n + rnd.uniform(-.3, .3) / n
        g = cr_pts(ni(t), 6)
        k0, k1 = rnd.uniform(0, .12), rnd.uniform(.7, 1)
        T = arclen(g)[-1]
        g = [point_at(g, max(1e-6, T * (k0 + (k1 - k0) * m / 4))) for m in range(5)]
        if i % 3 == 1:
            F_ += smooth(g)
        elif i % 3 == 2:
            J += smooth(g)
        C_ += smooth([(x + 1.1, y + .6) for x, y in g])
    S.wyt(name)
    S.path(F_, stroke=kolor, sw=5, sop=.08)
    S.path(F_, stroke=kolor, sw=2.4, sop=.1)
    S.path(J, stroke='bg', sw=1.8, sop=.5)
    S.path(C_, stroke=kolor, sw=.7, sop=prazki)
    S.uz(name, stroke=kolor, sw=5, sop=.13)
    S.eg()

    def brz(e, w=sw):
        d = gd(LineString(e), .12)
        if podwojny:
            S.path(d, stroke='cc', sw=w + 2.6, sop=.85)
            S.path(d, stroke=kolor, sw=w + 1.7)
            S.path(d, stroke='bg', sw=w * .62)
        else:
            S.path(d, stroke=kolor, sw=w * 1.3)
    if brzeg0:
        brz(e0)
    if brzeg1:
        brz(e1)
    if brzegB:
        brz(b)
    return pg, ni, a, b


def dwie_linie(S, pts, odstep=3.2, kolor='teal', sw=1.5, n=12, tlo=True):
    """podwójna linia przyczepu (dwie blaszki obok siebie)"""
    c = cr_pts(pts, n)
    d = gd(LineString(c), .12)
    if tlo:
        S.path(d, stroke='bg', sw=odstep + sw + 1.6, sop=.8)
    S.path(d, stroke=kolor, sw=odstep + sw)
    S.path(d, stroke='bg', sw=odstep - sw)


def odn(S, pts, r=2):
    S.leader(pts, r=r)


def szr(t, size=12.5, weight=650):
    return szer(t, size, weight) * .9


def podpis(S, x, y, nm, cel, sub=None, strona='l', w=0, przez=(), size=12.5, dy=0, skad=None):
    """Podpis z odnośnikiem: strona 'l' – tekst od lewej, odnośnik z prawego końca wiersza w; 'p' – odwrotnie; 'c' – wyśrodkowany, odnośnik z punktu skad"""
    nm = [nm] if isinstance(nm, str) else nm
    S.label(x, y, nm, sub, anchor={'l': 'start', 'p': 'end', 'c': 'middle'}[strona], size=size)
    if cel is None:
        return
    if skad is None:
        s = szr(nm[w], size) + 4
        skad = (x + s if strona == 'l' else x - s, y + size * 1.2 * w - 4 + dy)
    S.leader([skad] + list(przez) + [cel])


def bryla4(S, name, d, baza='soft', ton='musc', t0=.5, t1=1, glebia=20, kontur=2, rzut=(2.4, 4), rzut_op=.12, blask=.34, cien=.42, n=7, zostaw=False, kier=(.34, .42), wsp=1.12):
    """Jak bryla(), ale z miękkim (bezstopniowym) cieniem własnym i światłem: n cichych warstw zamiast 2–3."""
    if not isinstance(d, str):
        d = gd(d)
    S.ks(name, d)
    if rzut:
        for k, o in ((1, .5), (.55, .5)):
            S.uz(name, fill='cc', tr=(_f(rzut[0] * k), _f(rzut[1] * k)), fop=round(rzut_op * o * 1.2, 3))
    S.uz(name, fill=baza)
    g = S.lingrad(name + 'G', .12, 0, .85, 1, [(0, ton, t0), (.5, ton, (t0 + t1) / 2), (1, ton, t1)])
    S.uz(name, fill=g)
    S.wyt(name)
    H = '#' + S.id(name)

    def obwod(kol, op, wmax, dx, dy):
        o = round(1 - (1 - op) ** (1 / n), 4)
        S.add('<g style="stroke:%s;stroke-opacity:%s">' % (col(kol), o) + ''.join(
            '<use href="%s" transform="translate(%s %s)" stroke-width="%s"/>' % (H, _f(dx * k / n), _f(dy * k / n), _f(wmax * k / n)) for k in range(1, n + 1)) + '</g>')
    obwod('cc', cien, glebia * wsp, -glebia * kier[0], -glebia * kier[1])
    obwod('bg', blask, glebia * wsp * .8, glebia * kier[0] * .75, glebia * kier[1] * .75)
    if not zostaw:
        S.eg()
        if kontur:
            S.uz(name, stroke='cc', sw=kontur)
    return name


def bruzda(S, name, g, op=.42, hi=.5, kontur=1.1, wokol=(9, 6, 3)):
    """wklęsła bruzda na powierzchni wątroby (jak w watroba-dolna): cień wokół krawędzi, ciemne ściany, ciche dno"""
    S.ks(name, gd(g))
    for w_, o in zip(wokol, (.035, .05, .08)):
        S.uz(name, stroke='cc', sw=w_, sop=o)
    S.uz(name, fill='art', fop=.55)
    S.uz(name, fill='cc', fop=op)
    S.wyt(name)
    if hi:
        S.path(gd(g.buffer(-3)), fill='hi', fop=hi * .5)
        S.path(gd(g.buffer(-4.6)), fill='hi', fop=hi * .5)
    for w_, o in ((8, .1), (4, .16)):
        S.uz(name, stroke='cc', sw=w_, sop=o, tr=(1.4, 2))
    S.eg()
    S.uz(name, stroke='cc', sw=kontur, sop=.7)


def linia_otrz(S, pts, sw=2.4, n=12, surowe=False):
    """odcięty przyczep jednej blaszki otrzewnej: jasna linia --fig-teal w ciemnym obrysie"""
    d = gd(LineString(pts if surowe else cr_pts(pts, n)), .12)
    S.path(d, stroke='bg', sw=sw + 3, sop=.55)
    S.path(d, stroke='cc', sw=sw + 1.1, sop=.85)
    S.path(d, stroke='teal', sw=sw)
