"""Pomocnik ryciny z grudnia (przyusznica-komora, przelyk-sasiedztwo, siec-mniejsza): przekrój poprzeczny tkanek."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K2_wspolne import *
from _K2_wspolne import _dec
import _K5_wspolne as K5
from _K5_wspolne import W, D, gladka, plama
from _K3_wspolne import zraziki_gruczolu, zraz_d


def mc(S, name, pg_, r=(6, 9), seed=1, kontur=1.6, ton=.82, sk=.42, rzut=(1.2, 2, 1.6, .16), kg=8):
    """Mięsień przecięty w poprzek: wielokątne pęczki rozdzielone jasną omięsną, miękki światłocień."""
    d = gladka(pg_, kg)
    u = uzyj(S, name, d)
    if rzut:
        cien_rzucony(S, u, *rzut)
    u(fill='bg')
    u(fill='musc', fop=ton * .72)
    S.add('<g %s>' % u.clip)
    Z = zraziki_gruczolu(pg_.buffer(-.6), lambda x, y, q: q.uniform(*r), seed, .8, 1.2)
    rnd = random.Random(seed)
    A = [[], [], []]
    for z in Z:
        A[rnd.choice((0, 0, 1, 2))].append(z)
    for a, (k, o) in zip(A, (('musc', .55), ('art', .38), ('bg', .16))):
        if a:
            S.path(zraz_d(a, 9), fill=k, fop=o)
    cien_swiatlo(S, u, 'art', .4, sk, .45, .25)
    S.eg()
    if kontur:
        u(stroke='cc', sw=kontur)
    return u


def kosc_c(S, name, pg_, r=2.0, seed=1, kora=6, kontur=1.8, gest=1.1, kg=8, rzut=(1.2, 2, 1.6, .16)):
    """Kość w przekroju: jasna istota zbita, w środku gąbczasta."""
    d = gladka(pg_, kg)
    u = uzyj(S, name, d)
    if rzut:
        cien_rzucony(S, u, *rzut)
    u(fill='bg')
    u(fill='bone', fop=.75)
    w_ = pg_.buffer(-kora)
    if not w_.is_empty:
        S.path(gladka(w_, kg + 2), fill='yel', fop=.2)
        for i, p in enumerate(w_.geoms if hasattr(w_, 'geoms') else [w_]):
            if p.area > 20:
                K5.gabczasta(S, p, r=r, op=.6, seed=seed + i, gest=gest)
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'cc', 5, 2, .22, '-1.4 -1.8')
    S.eg()
    u(stroke='cc', sw=kontur)
    return u


def nacz(S, x, y, r, kolor='art', ry=None, rot=0, grub=None):
    """Naczynie w przekroju: gruba ściana tętnicy, cienka i szersza żyła; ciemne światło, błysk."""
    ry = ry or r
    g = grub or (.4 if kolor == 'art' else .22)
    S.ellipse(x + 1, y + 1.6, r + .8, ry + .8, fill='cc', fop=.16, rot=rot)
    S.ellipse(x, y, r, ry, fill='bg', rot=rot)
    S.ellipse(x, y, r, ry, fill=kolor, stroke='cc', sw=1.4, rot=rot)
    q = 1 - g
    S.ellipse(x, y, r * q, ry * q, fill='cc', fop=.35, rot=rot)
    S.ellipse(x + r * .06, y + ry * .1, r * q * .86, ry * q * .82, fill=kolor, fop=.75, rot=rot)
    S.path('M%s %sA%s %s 0 0 1 %s %s' % (f(x - r * .82), f(y - ry * .05), f(r * .82), f(ry * .82), f(x - r * .1), f(y - ry * .81)), stroke='bg', sw=max(1, r * .13), sop=.65,
           attrs='transform="rotate(%s %s %s)"' % (rot, f(x), f(y)) if rot else '')


def nerw(S, x, y, r=4, peczki=True):
    """Nerw w przekroju: żółty owal z pęczkami."""
    S.circle(x, y, r + 1.1, fill='bg', fop=.85)
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1.2)
    S.circle(x, y, r, fill='yel', fop=.45)
    if peczki and r > 3:
        S.path(''.join('M%s %sh0' % (f(x + r * .42 * math.cos(a)), f(y + r * .42 * math.sin(a))) for a in (.4, 2.5, 4.6)), stroke='bg', sw=r * .42, sop=.9)


def maska(S, name, stops):
    """Maska z kilku gradientów wygaszających: [(x1,y1,x2,y2)] – od 0 (x1,y1) do 1 (x2,y2); mnożone przez zagnieżdżenie."""
    prev = None
    for i, (x1, y1, x2, y2) in enumerate(stops):
        g = S.lingrad('%sg%d' % (name, i), x1, y1, x2, y2, [(0, 'bg', 0), (1, 'bg', 1)], 'userSpaceOnUse')
        r = '<rect x="0" y="0" width="380" height="%s" style="fill:%s"/>' % (f(S.h), g)
        if prev:
            r = '<g mask="%s">%s</g>' % (S.ref(prev), r)
        prev = '%sm%d' % (name, i)
        S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s" style="mask-type:alpha">%s</mask>' % (S.id(prev), f(S.h), r))
    return 'mask="%s"' % S.ref(prev)


def pas_gruczolu(S, name, pg_, fill, ton, r=(5, 8), Rp=(17, 28), seed=5, kontur=1.8, guz=(1.1, 10), sk=.7, akcent='yel', w=(1.2, 9)):
    """Gruczoł w przekroju, lżejszy zapis niż gruczol(): zraziki jako jedna warstwa łuków, płaty jako grubsze przegrody."""
    from _P5_wspolne import guzkowaty
    gk = guzkowaty(pg_, guz[0], guz[1], seed) if guz else pg_
    u = uzyj(S, name, gladka(gk, 4.6))
    u(fill='bg')
    u(fill=fill)
    u(fill=akcent, fop=ton)
    Z = zraziki_gruczolu(gk.buffer(-.8), lambda x, y, q: q.uniform(*r), seed, .7, 1.2)
    rnd = random.Random(seed)
    A = [[], []]
    for z in Z:
        A[rnd.choice((0, 0, 1))].append(z)
    S.path(zraz_d(A[0], 8), fill=fill)
    S.path(zraz_d(A[1], 8), fill='bg', fop=.45)
    P_ = zraziki_gruczolu(gk.buffer(2), lambda x, y, q: q.uniform(*Rp), seed + 3, .1, 2)
    S.add('<g %s>' % u.clip)
    S.path(zraz_d(P_, 13), stroke=akcent, sw=1.5, sop=.6)
    cien_swiatlo(S, u, akcent, .3, sk, .45, .16)
    miekka_linia(S, u.h, 'musc', 16 * sk, 5 * sk, .22, '%s %s' % (f(-4 * sk), f(-5 * sk)), 4)
    S.eg()
    if kontur:
        u(stroke='cc', sw=kontur)
    return u, gk
