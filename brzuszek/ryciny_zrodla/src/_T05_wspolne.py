"""Pomocnik zlecenia T05 (więzadła macicy, naczynia macicy, przymacicze): drzewa naczyń, pasma łącznotkankowe z mięśniówką, moczowód, splot żylny."""
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _K4_wspolne import *
import _K4_wspolne as K4
from _P2_wspolne import _f

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t05rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv


def scisnij(d):
    d = re.sub(r'(\.\d+) (?=\.)', r'\1', d)
    return re.sub(r'([a-zA-Z]) ', r'\1', d)


def zapiszT(S):
    """--rob -> katalog roboczy, inaczej ryc/seria3"""
    svg, powt = lekki(S.render())
    defs = []
    for k, d in enumerate(powt):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    svg = re.sub(r'(width|opacity):(\d*\.\d{3,})', lambda m: '%s:%s' % (m.group(1), ('%.2f' % float(m.group(2))).rstrip('0').rstrip('.')), svg)
    svg = re.sub(r'(opacity|width):0\.(\d)', r'\1:.\2', svg)
    svg = re.sub(r'(?<=\d)\.0(?=[ lcM-])', '', svg)
    svg = re.sub(r'( d=")([^"]*)(")', lambda m: m.group(1) + scisnij(m.group(2)) + m.group(3), svg)
    # napisy z obwódką: styl obwódki raz, na wspólnej grupie na wierzchu
    T_ = []

    def zb(m):
        T_.append(m.group(0).replace(';' + R.HALO, ''))
        return ''
    svg = re.sub(r'<text [^>]*' + re.escape(R.HALO) + r'"[^>]*>.*?</text>\n?', zb, svg)
    if T_:
        i = svg.rindex('</g>')
        svg = svg[:i] + '<g style="%s">' % R.HALO + ''.join(T_) + '</g>' + svg[i:]
    K_ = R.HALO.replace('stroke-width:3', 'stroke-width:1.5')
    KR = re.findall(r'<circle [^>]*style="fill:currentColor;' + re.escape(K_) + r'"/>', svg)
    if len(KR) > 2:
        for k in KR:
            svg = svg.replace(k, '', 1)
        i = svg.rindex('</g>')
        svg = svg[:i] + '<g style="fill:currentColor;%s">' % K_ + ''.join(re.sub(r' style="[^"]*"', '', k) for k in KR) + '</g>' + svg[i:]
    p = os.path.join(ROB if ('--rob' in sys.argv or BEZ) else SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


def lam(pts, tol=.2):
    return ring_d(list(LineString(pts).simplify(tol).coords), False)


def drzewo3(S, lista, kolor='art', obrys=1.4, swiatlo=.5, cien=.13, tol=.12, jeden=False):
    """Układ naczyń bez szwów: lista (pts, w0, w1[, start okrągły]). Obrys cienieje razem z naczyniem, światło z lewej-góry."""
    ob = lambda w: obrys * min(1, .3 + .22 * w)
    G, O, hl = [], [], []
    for it in lista:
        pts, w0, w1 = it[:3]
        c = cr_pts(pts, 10)
        w = lambda s, t: w0 + (w1 - w0) * t
        G.append(vtube(c, w)[0].union(Point(c[-1]).buffer(w1 / 2)))
        O.append(vtube(c, lambda s, t: w(s, t) + 2 * ob(w(s, t)))[0].union(Point(c[-1]).buffer(w1 / 2 + ob(w1))))
        if len(it) > 3 and it[3]:
            G.append(Point(c[0]).buffer(w0 / 2))
            O.append(Point(c[0]).buffer(w0 / 2 + ob(w0)))
        if w0 >= 2.4:
            of = offset_poly(c, min(w0, 8) * .17)
            k = len(of) if w1 > 2 else max(3, int(len(of) * (w0 - 1.6) / max(.1, w0 - w1)))
            hl.append((of[1:min(k, int(len(of) * .96))], max(.55, (w0 + w1) * .1)))
    U = gladz(unary_union(G).buffer(.01), .4)
    if jeden:      # splot: jeden kształt z obrysem stałej grubości (lżejszy plik)
        i = 'sx%d' % len([q for q in S.defs if '-sx' in q])
        S.defs.append('<path id="%s" d="%s"/>' % (S.id(i), gd(U, tol)))
        S.uz(i, fill='cc', fop=cien, stroke='cc', sw=2 * obrys, sop=cien, tr=(1.1, 1.7))
        S.uz(i, fill=kolor, stroke='cc', sw=2 * obrys, extra='paint-order:stroke')
        d2 = None
    else:
        d2 = gd(gladz(unary_union(O).buffer(.01), .4), tol)
    if cien and d2:
        S.path(d2, fill='cc', fop=cien, attrs='transform="translate(1.1 1.7)"')
    if d2:
        S.path(d2, fill='cc', fop=.92)
        S.path(gd(U, tol), fill=kolor)
    if swiatlo:
        byw = {}
        for of, w in hl:
            byw.setdefault(round(w * 2) / 2 or .5, []).append(lam(of))
        for w, ds in byw.items():
            S.path(''.join(ds), stroke='bg', sw=w, sop=swiatlo)
    return U


def odnosnik(S, pts, r=2):
    """odnośnik z jasnym podkładem, czytelny na każdym tle"""
    S.path(polyline(pts), stroke='bg', sw=3, sop=.75)
    S.leader(pts, r=r)


def nr(S, x, y, n, fill='hi', r=8.2):
    S.circle(x, y, r + 1.6, fill='bg', fop=.85)
    S.num(x, y, n, r=r, fill=fill, size=12)


def siatka(A, B, n=24):
    """powierzchnia między dwiema krzywymi: funkcja (t wzdłuż 0..1, u w poprzek 0..1) -> punkt"""
    def rs(P_):
        c = cr_pts(P_, 10)
        L = arclen(c)[-1]
        return [point_at(c, L * i / n) for i in range(n + 1)]
    a, b = rs(A), rs(B)

    def pt(t, u):
        q = max(0, min(1, t)) * n
        i = min(n - 1, int(q))
        w = q - i
        p = (a[i][0] + (a[i + 1][0] - a[i][0]) * w, a[i][1] + (a[i + 1][1] - a[i][1]) * w)
        r = (b[i][0] + (b[i + 1][0] - b[i][0]) * w, b[i][1] + (b[i + 1][1] - b[i][1]) * w)
        return (p[0] + (r[0] - p[0]) * u, p[1] + (r[1] - p[1]) * u)
    return pt


def pasmo_wl(S, name, A, B, zeby=0, zab_t=.22, baza='bone', ton='musc', t0=.1, t1=.5, wl=7, rozowe=.6, kontur=1.5, seed=1, rzut=(2.2, 4), rzut_op=.16,
             glebia=7, sw=1, blask=.5):
    """Pasmo łącznotkankowe między krzywymi A i B (od narządu ku przyczepowi): postrzępiony koniec (zeby szczelin), jasne włókna i różowe wiązki mięśniówki gładkiej."""
    rnd = random.Random(seed)
    pt = siatka(A, B)
    m = 20
    obw = [pt(i / m, 0) for i in range(m + 1)] + [pt(1, u) for u in (.25, .5, .75)] + [pt(1 - i / m, 1) for i in range(m + 1)]
    g = Polygon(obw).buffer(0)
    szcz = []
    for k in range(zeby):
        u = (k + 1) / (zeby + 1) + rnd.uniform(-.04, .04)
        tt = zab_t * rnd.uniform(.65, 1.25)
        h = .32 / (zeby + 1)
        szcz.append(Polygon([pt(1 - tt, u), pt(1 - tt * .4, u - h * .55), pt(1.0, u - h), pt(1.0, u + h), pt(1 - tt * .4, u + h * .55)]).buffer(.6))
    if szcz:
        g = g.difference(unary_union(szcz))
        g = g.buffer(-.4).buffer(.4)
    bryla(S, name, g, baza=baza, ton=ton, t0=t0, t1=t1, glebia=glebia, kontur=0, rzut=rzut, rzut_op=rzut_op, blask=blask)
    S.wyt(name)
    L1, L2, L3 = [], [], []
    for j in range(wl):
        u0 = (j + .5 + rnd.uniform(-.2, .2)) / wl
        t = rnd.uniform(0, .06)
        while t < .97:
            l = rnd.uniform(.28, .55)
            e = min(1, t + l)
            du = rnd.uniform(-.25, .25) / wl
            q = [pt(t + (e - t) * i / 3, u0 + du * i / 3) for i in range(4)]
            (L2 if rnd.random() < rozowe else L1).append(smooth(q, False))
            q2 = [(x + .9, y + 1.1) for x, y in (q[0], q[-1])]
            L3.append(smooth([q2[0], (q[1][0] / 2 + q[2][0] / 2 + .9, q[1][1] / 2 + q[2][1] / 2 + 1.1), q2[1]], False))
            t = e + rnd.uniform(.02, .06)
    S.path(''.join(L3), stroke='cc', sw=sw * .8, sop=.2)
    S.path(''.join(L1), stroke='bg', sw=sw * 1.5, sop=.8)
    S.path(''.join(L2), stroke='musc', sw=sw * 1.5, sop=.85)
    S.eg()
    if kontur:
        S.uz(name, stroke='cc', sw=kontur)
    return g, pt


def gwiazda(x, y, r, ramion=5, seed=1, wew=.42):
    rnd = random.Random(seed)
    pts = []
    for i in range(ramion * 2):
        a = math.pi * i / ramion + .3 + rnd.uniform(-.08, .08)
        q = r * (rnd.uniform(.88, 1.08) if i % 2 == 0 else wew * rnd.uniform(.9, 1.1))
        pts.append((x + q * math.cos(a), y + q * math.sin(a)))
    return pts


import _P2_wspolne as P2
P2.gd.__defaults__ = (.24,)

# ================================================================ macica od przodu (kształt jak w rycinach macica-czesci i jajnik-jajowod)
MAC_PR = [(0, 0), (.75, .07), (1.42, .32), (1.88, .74), (2.03, 1.2), (1.95, 1.8), (1.72, 2.5), (1.4, 3.2), (1.12, 3.85), (.98, 4.5), (1.0, 5.1), (1.06, 5.8), (1.06, 6.4), (1.02, 6.9), (.84, 7.3), (.45, 7.52), (0, 7.5)]


def siec(A, B, n=4, k=11, w=(2.2, 4.2), seed=1, drg=.16, lacz=.7):
    """Splot żylny między krzywymi A i B: n krętych pasm o zmiennej grubości, nieregularnie połączonych. Zwraca listę odcinków do drzewo3."""
    rnd = random.Random(seed)
    pt = siatka(A, B)
    W_ = []
    for j in range(n):
        f0 = rnd.uniform(0, 6.28)
        W_.append([min(.99, max(.01, (j + .5) / n + drg * math.sin(f0 + i * rnd.uniform(1.5, 2.1)))) for i in range(k + 1)])
    out = []
    for j in range(n):
        q = [pt(i / k, W_[j][i]) for i in range(k + 1)]
        a, b = rnd.uniform(*w), rnd.uniform(*w)
        m = k // 2
        out.append((q[:m + 1], a, b, 1))
        out.append((q[m:], b, rnd.uniform(*w), 1))
    for i in range(1, k):
        for j in range(n - 1):
            if rnd.random() < lacz * (.9 if (i + j) % 2 else .25):
                p, r = pt(i / k, W_[j][i]), pt(min(1, (i + rnd.uniform(.4, .9)) / k), W_[j + 1][min(k, i + 1)])
                out.append(([p, ((p[0] + r[0]) / 2 + rnd.uniform(-1.5, 1.5), (p[1] + r[1]) / 2 + rnd.uniform(-1.5, 1.5)), r], w[0] * .85, w[0] * .85, 1))
    return out


def wezyk(A, n, amp, seed=1, zmn=0):
    """silnie wężowata linia wokół osi A (rzadkie punkty): n półfal o amplitudzie amp"""
    rnd = random.Random(seed)
    c = cr_pts(A, 12)
    L = arclen(c)[-1]
    c = resample(c, L / (n * 8))
    N = normals(c)
    m = len(c) - 1
    out = [c[0]]
    for i in range(1, n):
        q = (i - .0) / n
        j = min(m, int(q * m))
        z = (1 if i % 2 else -1) * amp * rnd.uniform(.8, 1.2) * (1 - zmn * q)
        out.append((c[j][0] + N[j][0] * z, c[j][1] + N[j][1] * z))
    return out + [c[-1]]


def ucieta(S, x, y, w, kat, kolor='art'):
    """przecięty koniec dużego naczynia: owalna ściana i światło; kat – kierunek osi naczynia (stopnie)"""
    S.ellipse(x, y, w * .26, w / 2, fill=kolor, stroke='cc', sw=1.3, rot=kat)
    S.ellipse(x, y, w * .15, w * .34, fill='cc', fop=.55, rot=kat)


def moczowod(S, pts, w=5, obrys=1.3, cien=.15):
    c = cr_pts(pts, 10)
    g = vtube(c, lambda s, t: w)[0]
    d = gd(g.buffer(obrys / 2 + .2), .15)
    if cien:
        S.path(d, fill='cc', fop=cien, attrs='transform="translate(1.1 1.8)"')
    S.path(gd(g, .15), fill='yel', stroke='cc', sw=obrys * 1.5, extra='paint-order:stroke')
    S.path(lam(offset_poly(c, w * .16)), stroke='bg', sw=round(w * .22, 1), sop=.55)
    return c


_lin0 = Svg.lingrad


def _lin(self, name, x1, y1, x2, y2, stops, units='objectBoundingBox'):
    """taki sam gradient zapisuje się raz"""
    k = (x1, y1, x2, y2, tuple(stops), units)
    c = self.__dict__.setdefault('_grad', {})
    if k not in c:
        c[k] = _lin0(self, name, x1, y1, x2, y2, stops, units)
    return c[k]


Rys.lingrad = _lin


def szczelina(S, x, y, r):
    """kanał szyjki w przekroju: krótka poprzeczna szczelina na nieco jaśniejszej błonie śluzowej"""
    S.ellipse(x, y, r * 1.05, r * .6, fill='bg', fop=.24)
    S.path('M%s %sQ%s %s %s %s' % (_f(x - r * .62), _f(y + .3), _f(x), _f(y - 1), _f(x + r * .62), _f(y + .3)), stroke='cc', sw=2.4)
