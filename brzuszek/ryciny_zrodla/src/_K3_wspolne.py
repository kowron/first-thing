# Wspólne kształty zlecenia K3 (dwunastnica, trzustka, jelito-cienkie-tetnice) – kopia i rozwinięcie _P5_wspolne.py
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import ryclib as R
from ryclib import *
import shapely
from shapely import affinity
from shapely.geometry import box, MultiPoint, MultiLineString


def f1(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


R.f = f1          # 1 miejsce po przecinku w całej bibliotece (tylko w tym procesie)
f = f1
SW = (-.62, -.78)  # kierunek, z którego pada światło (lewa-góra)


def _n(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    if s in ('-0', ''):
        s = '0'
    return s.replace('0.', '.', 1) if s.startswith('0.') else s.replace('-0.', '-.', 1) if s.startswith('-0.') else s


def _z(L):
    o = ''
    for v in L:
        q = _n(v)
        o += q if (not o or q[0] == '-') else ' ' + q
    return o


def zwarta(d):
    """Ścieżka z bezwzględnej na względną, zapis bez zbędnych znaków (ok. 40% mniej)."""
    if re.search(r'[a-z]', d):
        return d
    tok = re.findall(r'[MLHVCQAZ]|-?\d*\.?\d+(?:e-?\d+)?', d)
    i, out, x, y, sx, sy, cmd, last = 0, '', 0., 0., 0., 0., '', ''
    N_ = {'M': 2, 'L': 2, 'H': 1, 'V': 1, 'C': 6, 'Q': 4, 'A': 7, 'Z': 0}
    r1 = lambda v: round(v, 1)
    while i < len(tok):
        if tok[i].isalpha():
            cmd = tok[i]
            i += 1
        a = [float(v) for v in tok[i:i + N_[cmd]]]
        i += N_[cmd]
        if cmd == 'Z':
            out += 'z'
            x, y, last = sx, sy, 'z'
            continue
        if cmd == 'H':
            a, cmd2 = [a[0], y], 'L'
        elif cmd == 'V':
            a, cmd2 = [x, a[0]], 'L'
        else:
            cmd2 = cmd
        if cmd2 == 'A':
            q = [a[0], a[1], a[2], a[3], a[4], r1(a[5]) - x, r1(a[6]) - y]
            nx, ny = r1(a[5]), r1(a[6])
        else:
            q = [r1(v) - (x if j % 2 == 0 else y) for j, v in enumerate(a)]
            nx, ny = r1(a[-2]), r1(a[-1])
        if cmd2 == 'M':
            out += ('M' + _z([r1(a[0]), r1(a[1])])) if not out else 'm' + _z(q)
            sx, sy, last = nx, ny, 'm'
            cmd = 'L'
        else:
            c = cmd2.lower()
            t = _z(q)
            out += (t if t[0] == '-' else ' ' + t) if c == last else c + t
            last = c
        x, y = nx, ny
    return out


class Ryc(R.Svg):
    """Svg z definicjami kształtów i <use> – światłocień z wielu cichych warstw bez powtarzania ścieżek."""

    def _st(self, *a, **k):
        s = super()._st(*a, **k)
        return s

    def ksztalt(self, name, d):
        self.defs.append('<path id="%s" d="%s"/>' % (self.id(name), d))
        return name

    def use(self, name, tr=None, **k):
        st = self._st(k.pop('fill', 'none'), k.pop('stroke', None), k.pop('sw', None), k.pop('op', None), k.pop('fop', None),
                      k.pop('sop', None), k.pop('dash', None), k.pop('cap', 'round'))
        self.add('<use href="#%s"%s style="%s"/>' % (self.id(name), ' transform="translate(%s %s)"' % (f(tr[0]), f(tr[1])) if tr else '', st))

    def save(self, path):
        t = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % zwarta(m.group(1)), self.render())
        t = re.sub(r'(stroke-width:|opacity:|stroke-width="|opacity=")(\d*\.\d{3,})', lambda m: m.group(1) + ('%.3f' % float(m.group(2))).rstrip('0').rstrip('.').lstrip('0') if float(m.group(2)) else m.group(1) + '0', t)
        # powtórzone ścieżki raz w <defs>, zaokrąglone końce kresek raz na całą rycinę
        ile = {}
        for d in re.findall(r'<path d="([^"]*)"', t):
            ile[d] = ile.get(d, 0) + 1
        nr_, D = {}, ''
        for d, n in ile.items():
            if n > 1 and len(d) > 90:
                nr_[d] = '%s-u%d' % (self.fid, len(nr_))
                D += '<path id="%s" d="%s"/>' % (nr_[d], d)
        t = re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr_[m.group(1)] if m.group(1) in nr_ else m.group(0), t)
        t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '')
        i = t.index('</defs>')
        t = t[:i] + D + '</defs><g style="stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
        open(path, 'w', encoding='utf-8').write(t)
        print(self.fid, 'H', self.h, 'KB', len(t.encode()) // 1024)


def gladka(pts, co=8, closed=True):
    """Punkty gęste -> lekka ścieżka Béziera (próbkowanie co ~co jednostek)."""
    if closed:
        P0 = list(pts)
        if P0[0] != P0[-1]:
            P0 = P0 + [P0[0]]
        L = arclen(P0)[-1]
        n = max(6, int(L / co))
        q = [point_at(P0, L * i / n) for i in range(n)]
        return smooth(q, True)
    L = arclen(pts)[-1]
    n = max(2, int(L / co))
    return smooth([point_at(pts, L * i / n) for i in range(n)] + [pts[-1]])


def geom_g(g, co=6):
    """shapely -> gładka ścieżka."""
    if g.is_empty:
        return ''
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or not hasattr(p, 'exterior') or p.area < 3:
            continue
        out.append(gladka(list(p.exterior.coords), co))
        for r in p.interiors:
            out.append(gladka(list(r.coords), co))
    return ''.join(out)


def tasma_d(left, right, co=8):
    """Dwa brzegi -> zamknięta gładka ścieżka z ostrymi końcami."""
    a = gladka(left, co, False)
    b = gladka(right[::-1], co, False)
    return a + 'L' + b[1:] + 'Z'


# ---------------------------------------------------------------- światłocień
def cienie(S, name, kolor='musc', n=5, w=22, op=.07, kier=SW, jasny=.0, jw=8):
    """Miękki cień wewnętrzny po stronie przeciwnej do światła + jasny rąbek od światła (kształt musi być w defs)."""
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    for i in range(n):
        q = w * (i + 1) / n
        S.use(name, tr=(kier[0] * q * .42, kier[1] * q * .42), stroke=kolor, sw=q, sop=op)
    if jasny:
        for q in (jw, jw * .55):
            S.use(name, tr=(-kier[0] * q * .5, -kier[1] * q * .5), stroke='bg', sw=q, sop=jasny)
    S.eg()


def bryla(S, name, d, fill='soft', ton=None, ton_op=.3, cien='musc', w=24, op=.075, n=5, jasny=.28, jw=8, kontur=1.9, rzut=True,
          rzut_dx=2.4, rzut_dy=3.4, kop=None):
    """Narząd: cień rzucony (2 miękkie warstwy), podkład, ton, światłocień, kontur."""
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if rzut:
        S.use(name, tr=(rzut_dx * 1.7, rzut_dy * 1.6), fill='cc', fop=.05)
        S.use(name, tr=(rzut_dx * .8, rzut_dy * .8), fill='cc', fop=.09)
    S.use(name, fill='bg')
    S.use(name, fill=fill)
    if ton:
        S.use(name, fill=ton, fop=ton_op)
    cienie(S, name, cien, n, w, op, jasny=jasny, jw=jw)
    if kontur:
        S.use(name, stroke='cc', sw=kontur, sop=kop)


def cewa(S, name, os_, wfun, fill='soft', ton='musc', ton_op=.42, warstwy=(.9, .76, .62, .48, .34, .2), wop=.14, kontur=1.9, rzut=True,
         co=9, przes=.62, blysk=.55, konce=True, swiatlo='bg'):
    """Mięsista cewa (jelito): os_ – punkty kontrolne osi, wfun(s,t) – szerokość. Zwraca słownik z geometrią."""
    pts = resample(cr_pts(os_, 16), 1.2)
    Sx = arclen(pts)
    N = normals(pts)
    # wygładź normalne
    Nn = []
    for i in range(len(N)):
        a = [N[j] for j in range(max(0, i - 5), min(len(N), i + 6))]
        x, y = sum(q[0] for q in a), sum(q[1] for q in a)
        l = math.hypot(x, y) or 1
        Nn.append((x / l, y / l))
    tot = Sx[-1]
    W = [wfun(s, s / tot) for s in Sx]

    def pas(k, sh):
        L, Rr = [], []
        for p, nn, w in zip(pts, Nn, W):
            o = sh * w / 2 * (nn[0] * SW[0] + nn[1] * SW[1])
            h = w / 2 * k
            L.append((p[0] + nn[0] * (o + h), p[1] + nn[1] * (o + h)))
            Rr.append((p[0] + nn[0] * (o - h), p[1] + nn[1] * (o - h)))
        return L, Rr
    L, Rr = pas(1, 0)
    pg = Polygon(L + Rr[::-1]).buffer(0)
    if hasattr(pg, 'geoms'):
        pg = max(pg.geoms, key=lambda g: g.area)
    # kontur bez przecięć własnych na wewnętrznych zakrętach
    pg = pg.buffer(1.5).buffer(-3).buffer(1.5)
    if hasattr(pg, 'geoms'):
        pg = max(pg.geoms, key=lambda g: g.area)
    d = geom_kont(pg, co * .55, [L[0], Rr[0], L[-1], Rr[-1]])
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if rzut:
        S.use(name, tr=(4, 5.4), fill='cc', fop=.05)
        S.use(name, tr=(2, 2.8), fill='cc', fop=.09)
    S.use(name, fill='bg')
    S.use(name, fill=fill)
    if ton:
        S.use(name, fill=ton, fop=ton_op)
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    for k in warstwy:
        a, b = pas(k, (1 - k) * przes)
        S.path(tasma_d(a, b, co), fill=swiatlo, fop=wop)
    S.eg()
    S.use(name, stroke='cc', sw=kontur)
    return {'pts': pts, 'S': Sx, 'N': Nn, 'W': W, 'L': L, 'R': Rr, 'poly': pg, 'd': d, 'tot': tot, 'pas': pas, 'name': name}


def geom_kont(p, co, ostre):
    """Kontur wielokąta: gładki, ale z zachowaniem ostrych narożników (końce cewy)."""
    c = list(p.exterior.coords)[:-1]
    n = len(c)
    idx = sorted({min(range(n), key=lambda i: (c[i][0] - q[0]) ** 2 + (c[i][1] - q[1]) ** 2) for q in ostre})
    d = ''
    for a, b in zip(idx, idx[1:] + [idx[0] + n]):
        seg = [c[i % n] for i in range(a, b + 1)]
        g = gladka(seg, co, False)
        d += g if not d else 'L' + g[1:]
    return d + 'Z'


def rog(S, x, y, rx, ry, rot, fill='soft', ton='musc', glebia='musc', kontur=1.6, sc=.62, op=.75):
    """Przecięty koniec cewy: pierścień ściany i ciemne światło."""
    S.ellipse(x, y, rx, ry, fill='bg', rot=rot)
    S.ellipse(x, y, rx, ry, fill=ton, fop=.28, stroke='cc', sw=kontur, rot=rot)
    S.ellipse(x, y, rx * sc, ry * sc, fill=glebia, fop=op, rot=rot, stroke='cc', sw=.9, sop=.6)
    S.ellipse(x + rx * sc * .12, y + ry * sc * .2, rx * sc * .66, ry * sc * .66, fill='cc', fop=.35, rot=rot)


def rurka(S, pts, w0, w1=None, kolor='art', obrys=1.5, sw=.5, koniec=None, op=None, co=7, cien=True):
    """Naczynie/przewód: obrys, kolor, cień z prawej-dołu, światło z lewej-góry (zależnie od kierunku)."""
    w1 = w0 if w1 is None else w1
    c = resample(cr_pts(pts, 14), 1.5)
    n = len(c)
    N = normals(c)

    def tas(k0, sh):
        L, Rr = [], []
        for i, (p, nn) in enumerate(zip(c, N)):
            w = w0 + (w1 - w0) * i / max(1, n - 1)
            s = nn[0] * SW[0] + nn[1] * SW[1]
            o = sh * w * s
            h = w * k0 / 2
            L.append((p[0] + nn[0] * (o + h), p[1] + nn[1] * (o + h)))
            Rr.append((p[0] + nn[0] * (o - h), p[1] + nn[1] * (o - h)))
        return tasma_d(L, Rr, co)
    if op is not None:
        S.g('style="opacity:%s"' % op)
    d = tas(1, 0)
    if obrys:
        S.path(d, fill='cc', stroke='cc', sw=obrys)
    S.path(d, fill=kolor)
    if w0 > 2.4:
        if cien:
            S.path(tas(.42, -.29), fill='cc', fop=.17)
        if sw:
            S.path(tas(.24, .2), fill='bg', fop=sw)
    if op is not None:
        S.eg()
    return c


def linia(S, pts, w, kolor, obrys=1.3, op=None):
    """Drobne naczynie jako dwie kreski (obrys + kolor)."""
    d = smooth(pts)
    if obrys:
        S.path(d, stroke='cc', sw=w + obrys, sop=.85)
    S.path(d, stroke=kolor, sw=w)


# ---------------------------------------------------------------- faktura trzustki
def poisson(pg, rfun, seed=1, k=9000):
    rnd = random.Random(seed)
    x0, y0, x1, y1 = pg.bounds
    prep = shapely.prepared.prep(pg)
    P_ = []
    for _ in range(k):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        r = rfun(x, y, rnd)
        if any((x - a) ** 2 + (y - b) ** 2 < ((r + q) / 2) ** 2 for a, b, q in P_):
            continue
        if prep.contains(Point(x, y)):
            P_.append((x, y, r))
    return P_


def zraziki_gruczolu(pg, rfun, seed=1, szpara=.55, zaokr=1.5):
    """Nieregularne, zaokrąglone zraziki (komórki Woronoja) wypełniające wielokąt."""
    P_ = poisson(pg, rfun, seed)
    v = shapely.voronoi_polygons(MultiPoint([(a, b) for a, b, _ in P_]), extend_to=pg.buffer(20))
    out = []
    for c in v.geoms:
        q = c.intersection(pg)
        if q.is_empty:
            continue
        q = q.buffer(-szpara - zaokr).buffer(zaokr)
        for g in (q.geoms if hasattr(q, 'geoms') else [q]):
            if g.area > 5:
                out.append(g)
    return out


def zraziki_platy(pg, rfun, Rfun, seed=1, szpara=.3, zaokr=1.25, szp_pl=.5, zaokr_pl=1.8):
    """Drobne zraziki zebrane w większe płaty (granice płatów biegną po granicach zrazików)."""
    P_ = poisson(pg, rfun, seed)
    G_ = poisson(pg.buffer(4), Rfun, seed + 1, 3000)
    v = shapely.voronoi_polygons(MultiPoint([(a, b) for a, b, _ in P_]), extend_to=pg.buffer(20))
    grupy, male = {}, []
    for c in v.geoms:
        q = c.intersection(pg)
        if q.is_empty:
            continue
        o = q.centroid
        k = min(range(len(G_)), key=lambda i: math.hypot(G_[i][0] - o.x, G_[i][1] - o.y) - G_[i][2] * .3)
        grupy.setdefault(k, []).append(q)
    platy = []
    for L in grupy.values():
        u = unary_union(L).buffer(-szp_pl - zaokr_pl).buffer(zaokr_pl)
        for g in (u.geoms if hasattr(u, 'geoms') else [u]):
            if g.area > 14:
                platy.append(g)
        for q in L:
            q = q.intersection(u).buffer(-szpara - zaokr).buffer(zaokr)
            male += [g for g in (q.geoms if hasattr(q, 'geoms') else [q]) if g.area > 4]
    return male, platy


def zraz_d(L, co=3.4):
    out = []
    for g in L:
        c = list(g.exterior.coords)
        n = max(5, min(8, int(g.length / co)))
        q = [point_at(c, g.length * i / n) for i in range(n)]
        # zwarty zapis: krzywe kwadratowe przez środki boków
        m = [((q[i][0] + q[(i + 1) % n][0]) / 2, (q[i][1] + q[(i + 1) % n][1]) / 2) for i in range(n)]
        d = 'M%s %s' % (f(m[-1][0]), f(m[-1][1]))
        for i in range(n):
            d += 'Q%s %s %s %s' % (f(q[i][0]), f(q[i][1]), f(m[i][0]), f(m[i][1]))
        out.append(d + 'Z')
    return ''.join(out)


def guzkowaty(pg, amp=1.1, fala=9, seed=4):
    """Obrys lekko guzkowaty: płytkie łuczki różnej długości."""
    rnd = random.Random(seed)
    c = list(pg.exterior.coords)
    L = pg.length
    s, out = 0, []
    while s < L - fala * .5:
        w = fala * rnd.uniform(.65, 1.4)
        a = amp * rnd.uniform(.5, 1.25)
        for j in range(5):
            t = j / 5
            p = point_at(c, min(L, s + w * t))
            q = point_at(c, min(L, s + w * t + .6))
            dx, dy = q[0] - p[0], q[1] - p[1]
            l = math.hypot(dx, dy) or 1
            sg = 1 if pg.exterior.is_ccw else -1
            h = a * (math.sin(math.pi * t) ** .7 if t > 0 else 0)
            out.append((p[0] + dy / l * h * sg, p[1] - dx / l * h * sg))
        s += w
    return Polygon(out).buffer(0)


# ---------------------------------------------------------------- DWUNASTNICA I TRZUSTKA (układ wzorcowy: 15 j. = 1 cm, linia pośrodkowa x=190)
OS_DW = [(173, 91.5), (164, 95), (152, 93.5), (136, 88.5), (119, 87.5), (104, 94), (95, 108), (93, 128), (93.5, 152), (95, 176), (99, 196), (109, 210), (125, 217),
         (148, 219), (172, 218.5), (195, 214.5), (214, 205), (227, 190), (235, 174), (243, 159.5)]
OS_CZ = [(243, 159.5), (251, 149.5), (262, 147.5), (271, 155), (275.5, 169), (277, 186)]


def T(p, k=1, dx=0, dy=0):
    return (p[0] * k + dx, p[1] * k + dy)


def TT(L, k=1, dx=0, dy=0):
    return [T(p, k, dx, dy) for p in L]


def szer_dw(k=1):
    """Szerokość dwunastnicy: opuszka najszersza, lekkie nieregularne przewężenia, dalej ok. 40."""
    prof = [(0, 33), (.012, 31), (.027, 27), (.045, 31), (.075, 43), (.11, 49), (.145, 47), (.185, 41.5), (.225, 40), (.28, 41.5), (.335, 39), (.39, 41), (.45, 39.5), (.5, 38),
            (.56, 40.5), (.62, 38), (.68, 39.5), (.74, 36.5), (.79, 38.5), (.84, 36), (.89, 37.5), (.95, 35), (1, 36)]

    def w(s, t):
        for (a, x), (b, y) in zip(prof, prof[1:]):
            if t <= b:
                u = (t - a) / (b - a)
                u = u * u * (3 - 2 * u)
                return (x + (y - x) * u) * k
        return prof[-1][1] * k
    return w

# obrys trzustki: głowa (z wyrostkiem haczykowatym), szyjka, trzon z guzem sieciowym, ogon
TRZ = [(109, 112), (113, 104), (124, 102), (140, 104), (155, 107), (168, 106), (180, 101.5), (191, 93), (202, 84.5), (214, 80), (227, 80.5), (241, 84),
       (256, 83), (274, 76), (293, 67), (312, 57), (328, 49), (341, 45.5), (351, 49), (354, 58), (349, 69), (336, 80), (318, 91), (299, 103),
       (279, 115), (259, 126), (240, 135), (222, 141), (206, 144.5), (193, 145), (184, 147), (178.5, 152), (178, 158), (182, 163), (190, 165.5),
       (200, 168), (207, 174), (207.5, 183), (201, 190), (190, 195), (176, 199), (158, 201.5), (138, 201.5), (121, 198), (110, 188), (107, 170),
       (107, 150), (108, 130)]
# dolny brzeg szyjki i początku trzonu – spod niego wychodzą naczynia krezkowe górne
BRZEG_SZYJKI = [(259, 126), (240, 135), (222, 141), (206, 144.5), (193, 145), (184, 147), (178.5, 152)]


def trzustka_pg(ucieta=None):
    pg = Polygon(cr_pts(TRZ, 8, True)).buffer(0)
    return pg


def rys_gruczol(S, name, pg, rfun, seed=5, kontur=1.8, rzut=True, cien_op=.085, w=26, brzeg=1.0, ton_op=.0, rzut_k=1.0):
    """Trzustka: ciepłe tło w szparach, jasne płaskie zraziki, miękki światłocień, kontur lekko guzkowaty."""
    gk = guzkowaty(pg, brzeg, 9.5 * S.k, seed)
    d = geom_g(gk, 3.2 * S.k)
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if rzut:
        S.use(name, tr=(4 * rzut_k, 5.4 * rzut_k), fill='cc', fop=.05)
        S.use(name, tr=(2 * rzut_k, 2.8 * rzut_k), fill='cc', fop=.09)
    S.use(name, fill='bg')
    S.use(name, fill='soft3')
    S.use(name, fill='yel', fop=.2)
    S.use(name, fill='musc', fop=.13)
    # dwa rzędy podziału: większe płaty i w nich drobne zraziki
    rnd = random.Random(seed)
    Z, PL = zraziki_platy(gk, rfun, lambda x, y, r: r.uniform(14, 25) * S.k, seed, .28 * S.k, 1.25 * S.k, .35 * S.k, 2 * S.k)
    A = [[], [], []]
    for z in Z:
        A[rnd.choice((0, 0, 1, 1, 2))].append(z)
    dd = [zraz_d(a, 3.9 * S.k) for a in A]
    S.path(dd[0], fill='soft3', fop=.95)
    S.path(dd[1], fill='soft3', fop=.78)
    S.path(dd[2], fill='soft3', fop=.6)
    pd = ''.join(gladka(list(g.exterior.coords), 4.6 * S.k) for g in PL)
    S.ksztalt(name + '-pl', pd)
    S.use(name + '-pl', stroke='yel', sw=1.15 * S.k, sop=.5)
    S.use(name + '-pl', tr=(.8 * S.k, .9 * S.k), stroke='bg', sw=1.1 * S.k, sop=.5)
    cienie(S, name, 'musc', 5, w * S.k, cien_op, jasny=.35, jw=7 * S.k)
    cienie(S, name, 'yel', 3, w * .8 * S.k, cien_op * .9)
    S.use(name, stroke='cc', sw=kontur)
    return gk


def okno_dwunastnicy(S, G, k, dx, dy, y0=113, y1=181, seed=7, brod=True):
    """Okno w przedniej ścianie części zstępującej: grubość ściany, fałdy okrężne, fałd podłużny i dwie brodawki."""
    t = lambda x, y: (x * k + dx, y * k + dy)
    pts = G['pts']
    n = len(pts)
    half = n * .62
    ia = min((i for i in range(n) if i < half), key=lambda i: abs(pts[i][1] - (y0 * k + dy)) + (50 if pts[i][0] > 112 * k + dx else 0))
    ib = min((i for i in range(n) if i < half), key=lambda i: abs(pts[i][1] - (y1 * k + dy)) + (50 if pts[i][0] > 112 * k + dx else 0))
    L, Rr = G['pas'](.84, 0)
    w = Polygon(L[ia:ib + 1] + Rr[ia:ib + 1][::-1]).buffer(0)
    w = w.buffer(-7 * k).buffer(7 * k)
    zew = w.buffer(2.3 * k)
    dz, dw = geom_g(zew, 7), geom_g(w, 7)
    S.path(dz, fill='bg')
    S.path(dz, fill='musc', fop=.30, stroke='cc', sw=1.3)
    S.ksztalt('okno', dw)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id('okno-c'), S.id('okno')))
    S.use('okno', fill='bg')
    S.use('okno', fill='musc', fop=.62)
    S.add('<g clip-path="url(#%s)">' % S.id('okno-c'))
    rnd = random.Random(seed)
    # fałdy okrężne
    y = y0 - 4
    baza, sw_, cn = '', '', ''
    lx = lambda yy: min(p[0] for p in (point_at(L[ia:ib + 1], s_at_y(L[ia:ib + 1], min(max(yy, L[ia][1] + 1), L[ib][1] - 1)) or 0),)) - 2
    rx = lambda yy: point_at(Rr[ia:ib + 1], s_at_y(Rr[ia:ib + 1], min(max(yy, Rr[ia][1] + 1), Rr[ib][1] - 1)) or 0)[0] + 2
    i = 0
    faldy = []
    while y < y1 + 5:
        Y = y * k + dy
        a, b = sorted((lx(Y), rx(Y)))
        j1, j2 = rnd.uniform(-1.5, 1.5) * k, rnd.uniform(-1.5, 1.5) * k
        ug = rnd.uniform(2.6, 4.2) * k
        kon = 1.0
        if i % 4 == 2:          # fałd niepełny, dochodzi do sąsiedniego
            kon = rnd.uniform(.55, .72)
        x1 = a + (b - a) * kon
        yk = Y + j2 + (5.4 * k if kon < 1 else 0)
        P_ = [(a, Y + j1), (a + (x1 - a) * .3, Y + ug * .8 + j1 * .4 + rnd.uniform(-.5, .5)), (a + (x1 - a) * .68, Y + ug * .85 + j2 * .4 + rnd.uniform(-.5, .5)), (x1, yk)]
        faldy.append(P_)
        y += rnd.uniform(5.6, 7.0) * (.82 if kon < 1 else 1)
        i += 1
    g3 = ''.join(smooth([(x, yy + 1.7 * k) for x, yy in p]) for p in faldy)
    g1 = ''.join(smooth(p) for p in faldy)
    g2 = ''.join(smooth([(x, yy - 1.15 * k) for x, yy in p]) for p in faldy)
    S.path(g3, stroke='cc', sw=1.9 * k, sop=.33)
    S.path(g1, stroke='musc', sw=3.3 * k)
    S.path(g1, stroke='soft', sw=3.0 * k, sop=.42)
    S.path(g2, stroke='bg', sw=1.0 * k, sop=.75)
    # cień wnętrza: spod górnego i lewego brzegu
    for q in (5, 10, 15):
        S.use('okno', tr=(-SW[0] * q * .32, -SW[1] * q * .3), stroke='cc', sw=q * k, sop=.07)
    if brod:
        # fałd podłużny (na ścianie przyśrodkowej) i brodawka większa
        F = [(104.6, 122), (106.2, 128), (106.4, 138), (106.2, 146), (105.4, 152), (103.6, 157.5), (101.2, 160.2), (98.6, 158.4), (97.4, 152), (98.2, 146), (100.6, 140),
             (102, 132), (103, 125)]
        d = smooth([t(*p) for p in F], True)
        S.path(d, fill='cc', fop=.22, attrs='transform="translate(-1.4 1.8)"')
        S.path(d, fill='bg')
        S.path(d, fill='musc', fop=.42, stroke='cc', sw=1.1)
        S.path(smooth([t(103.4, 127), t(103, 136), t(100.8, 144), t(99.6, 150)]), stroke='bg', sw=2.2 * k, sop=.6)
        # kapturek błony śluzowej nad brodawką
        S.path(smooth([t(97.8, 149.4), t(100.6, 146.8), t(104, 147.4), t(106, 149.6)]), stroke='cc', sw=.9, sop=.55)
        S.ellipse(*t(101.2, 156.9), 1.9 * k, 1.45 * k, fill='cc', fop=.8, rot=20)
        # brodawka mniejsza – wyżej i nieco bardziej do przodu
        x, yy = t(105.8, 118.4)
        S.ellipse(x - .8, yy + 1.2, 3.9 * k, 3.1 * k, fill='cc', fop=.2)
        S.ellipse(x, yy, 3.7 * k, 2.9 * k, fill='bg')
        S.ellipse(x, yy, 3.7 * k, 2.9 * k, fill='musc', fop=.42, stroke='cc', sw=1)
        S.circle(x - .9 * k, yy + .3, .95 * k, fill='cc', fop=.8)
    S.eg()
    S.use('okno', stroke='cc', sw=1.1)
    return w


def nr(S, x, y, n, r=9.4, size=14):
    """Duży numer części – najmocniejszy napis na narządzie."""
    S.circle(x + .8, y + 1.3, r, fill='cc', fop=.25)
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1.6)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:800;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + size * .355), size, n))


def zolc_przewod():
    """Przewód żółciowy wspólny: za częścią górną, dalej w rynience z tyłu między głową a częścią zstępującą."""
    return [(141, 30), (136, 47), (131, 66), (127.5, 84), (125.4, 102), (124, 118), (121.6, 132), (117, 143), (109.5, 150), (103, 154)]


PRZ_GL = [(343, 58), (333, 63.5), (322, 66.5), (311, 74), (299, 78), (288, 86), (275, 90), (263, 97.5), (250, 100), (238, 107), (225, 109.5), (212, 115), (200, 117.5),
          (190, 121), (182, 127), (175.5, 136), (166, 144.5), (153, 150), (139, 153), (125, 155), (113, 157), (104, 158)]
PRZ_DOD = [(182, 127), (172, 125.5), (160, 122.5), (147, 121.8), (134, 119.6), (121, 119.4), (109, 118.6)]
PRZ_HACZ = [(199, 183), (188, 182), (176, 177), (167, 168), (161, 156), (157, 143), (153, 131), (147, 121.8)]


def kregi(S, k, dx, dy, op=1, nazwy=None, od=0, do=5):
    """Bladziutki kręgosłup lędźwiowy (Th12–L4): trzony, krążki, wyrostki boczne."""
    S.g('style="opacity:%s"' % op)
    t = lambda x, y: (x * k + dx, y * k + dy)
    for i in range(od, do):
        y = 23 + 56 * i
        # wyrostki boczne
        for s in (-1, 1):
            P_ = [(190 + s * 30, y + 14), (190 + s * 48, y + 14), (190 + s * 66, y + 9), (190 + s * 73, y + 13), (190 + s * 68, y + 20), (190 + s * 50, y + 24), (190 + s * 30, y + 27)]
            d = smooth([t(*p) for p in P_], True)
            S.path(d, fill='bone', stroke='cc', sw=1, sop=.4)
        P_ = [(154, y + 2), (166, y), (190, y + .8), (214, y), (226, y + 2), (225.4, y + 8), (221.5, y + 23), (225.4, y + 39), (226, y + 45), (214, y + 47), (190, y + 46.2),
              (166, y + 47), (154, y + 45), (154.6, y + 39), (158.5, y + 23), (154.6, y + 8)]
        d = smooth([t(*p) for p in P_], True)
        S.path(d, fill='bone', stroke='cc', sw=1.1, sop=.45)
        S.path(smooth([t(*p) for p in [(161, y + 9), (164, y + 23), (161, y + 38)]]), stroke='bg', sw=5, sop=.7)
        S.path(smooth([t(*p) for p in [(219, y + 8), (215, y + 23), (219, y + 39)]]), stroke='cc', sw=6, sop=.06)
        # krążek
        if i > od:
            d = smooth([t(*p) for p in [(157, y - 8.2), (190, y - 9), (223, y - 8.2), (226, y - 4), (223, y + .6), (190, y), (157, y + .6), (154, y - 4)]], True)
            S.path(d, fill='soft4', stroke='cc', sw=.9, sop=.4)
    S.eg()


# ================================================================ K3 – nowa, lżejsza i gładsza warstwa rysowania
def _ph(x):
    return .5 * (1 + math.erf(x / math.sqrt(2)))


def warstwy(w, r, op, n=7):
    """[(szerokość kreski, krycie)] – razem miękka kreska szerokości w, rozmyta o r."""
    hi, lo = w / 2 + 1.8 * r, max(w * .1, w / 2 - 1.8 * r)
    X = [hi + (lo - hi) * i / (n - 1) for i in range(n)]
    out, A0 = [], 0
    for i, x in enumerate(X):
        q = (x + X[i + 1]) / 2 if i < n - 1 else x * .5
        A = op * (_ph((w / 2 - q) / r) - _ph((-w / 2 - q) / r))
        a = 1 - (1 - A) / (1 - A0)
        if a > .004:
            out.append((2 * x, a))
            A0 = max(A, A0)
    return out


WARSTW = [1.0]          # mnożnik liczby warstw miękkich kresek (lżejszy plik przy małych kształtach)


def miekko(S, name, w, r, op, kolor, tr=(0, 0), n=7):
    """Miękka kreska wzdłuż kształtu/osi zapisanej w defs pod nazwą name."""
    n = max(3, round(n * WARSTW[0]))
    S.add('<g transform="translate(%s %s)" style="fill:none;stroke:%s;stroke-linecap:round;stroke-linejoin:round">%s</g>' % (
        f(tr[0]), f(tr[1]), col(kolor), ''.join('<use href="#%s" stroke-width="%s" stroke-opacity="%s"/>' % (S.id(name), f(W), ('%.3f' % a).lstrip('0')) for W, a in warstwy(w, r, op, n))))


def smuga(S, name, pts, w, r, op, kolor='bg', n=6):
    S.ksztalt(name, smooth(pts))
    miekko(S, name, w, r, op, kolor, n=n)


def os_gladka(pts, s0, s1, co=14):
    """Fragment osi (gęste punkty) między długościami s0 i s1 jako lekka krzywa."""
    n = max(3, int((s1 - s0) / co))
    return [point_at(pts, max(1e-6, s0 + (s1 - s0) * i / n)) for i in range(n + 1)]


def jelito(S, name, os_, wfun, w0, fill='soft', ton='musc', ton_op=.46, jasno=.95, cien_op=.55, kontur=2.0, rzut=True, co=9, wl=0, k=1.0, cc=.14, otwarte=False):
    """Mięsista cewa: ciemniejszy podkład, miękkie światło przesunięte ku lewej-górze, cień własny od prawej-dołu.
    wl – liczba cichych podłużnych smug mięśniówki."""
    pts = resample(cr_pts(os_, 16), 1.2)
    Sx = arclen(pts)
    N = normals(pts)
    Nn = []
    for i in range(len(N)):
        a = N[max(0, i - 5):i + 6]
        x, y = sum(q[0] for q in a), sum(q[1] for q in a)
        l = math.hypot(x, y) or 1
        Nn.append((x / l, y / l))
    tot = Sx[-1]
    W = [wfun(s, s / tot) for s in Sx]

    def pas(kk, sh=0):
        L, Rr = [], []
        for p, nn, w in zip(pts, Nn, W):
            o = sh * w / 2 * (nn[0] * SW[0] + nn[1] * SW[1])
            h = w / 2 * kk
            L.append((p[0] + nn[0] * (o + h), p[1] + nn[1] * (o + h)))
            Rr.append((p[0] + nn[0] * (o - h), p[1] + nn[1] * (o - h)))
        return L, Rr
    L, Rr = pas(1)
    pg = Polygon(L + Rr[::-1]).buffer(0)
    pg = max(pg.geoms, key=lambda g: g.area) if hasattr(pg, 'geoms') else pg
    pg = pg.buffer(1.5).buffer(-3).buffer(1.5)
    pg = max(pg.geoms, key=lambda g: g.area) if hasattr(pg, 'geoms') else pg
    d = geom_kont(pg, co * .6, [L[0], Rr[0], L[-1], Rr[-1]])
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    S.ksztalt(name + '-os', smooth(os_gladka(pts, 0, tot, 11)))
    if rzut:
        for q, o in ((3.6, .04), (2.4, .05), (1.3, .07)):
            S.use(name, tr=(q * k, q * 1.45 * k), fill='cc', fop=o, stroke='cc', sw=(q * .6) * k, sop=o)
    S.use(name, fill='bg')
    S.use(name, fill=fill)
    if ton:
        S.use(name, fill=ton, fop=ton_op)
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    # szerokie światło (biel w kolorze podkładu), potem węższy błysk
    miekko(S, name + '-os', w0 * .5, w0 * .2, jasno * .78, fill, (SW[0] * w0 * .1, SW[1] * w0 * .1), 9)
    miekko(S, name + '-os', w0 * .16, w0 * .1, jasno * .62, 'bg', (SW[0] * w0 * .2, SW[1] * w0 * .2), 7)
    # cień własny po stronie przeciwnej do światła
    miekko(S, name, w0 * .2, w0 * .1, cien_op, ton or 'musc', (SW[0] * w0 * .05, SW[1] * w0 * .05), 6)
    if cc:
        miekko(S, name, w0 * .1, w0 * .07, cc, 'cc', (SW[0] * w0 * .06, SW[1] * w0 * .06), 5)
    if wl:
        rnd = random.Random(len(name) + 3)
        D = ''
        for i in range(wl):
            off = -.72 + 1.44 * (i + .5) / wl + rnd.uniform(-.05, .05)
            s = rnd.uniform(4, 26)
            while s < tot - 14:
                l = rnd.uniform(22, 62)
                q = []
                for u in (0, .33, .66, 1):
                    ss = min(tot - 1, s + l * u)
                    j = min(range(len(Sx)), key=lambda j: abs(Sx[j] - ss))
                    q.append((pts[j][0] + Nn[j][0] * W[j] / 2 * off, pts[j][1] + Nn[j][1] * W[j] / 2 * off))
                D += smooth(q)
                s += l + rnd.uniform(14, 40)
        S.path(D, stroke=ton or 'musc', sw=.9 * k, sop=.22)
    S.eg()
    G = {'pts': pts, 'S': Sx, 'N': Nn, 'W': W, 'L': L, 'R': Rr, 'poly': pg, 'd': d, 'tot': tot, 'pas': pas, 'name': name, 'k': k}
    if kontur and otwarte:
        S.path(gladka(L, co, False) + gladka(Rr, co, False), stroke='cc', sw=kontur)
    elif kontur:
        S.use(name, stroke='cc', sw=kontur)
    return G


def w_poprzek(G, s, k0=-.5, k1=.5, wyg=3, n=5):
    """Punkty kreski w poprzek cewy na długości s; k0, k1 – ułamki szerokości, wyg – wygięcie wzdłuż osi."""
    i = min(range(len(G['S'])), key=lambda j: abs(G['S'][j] - s))
    p, nn, w = G['pts'][i], G['N'][i], G['W'][i]
    t = (nn[1], -nn[0])
    out = []
    for j in range(n):
        u = k0 + (k1 - k0) * j / (n - 1)
        b = wyg * (1 - (2 * u) ** 2)
        out.append((p[0] + nn[0] * w * u + t[0] * b, p[1] + nn[1] * w * u + t[1] * b))
    return out


def przewezenie(S, G, s, name, k0, k1, w=5, r=2.6, op=.5, wyg=1.5):
    """Miękki cień płytkiego przewężenia, od jednego brzegu ku środkowi."""
    S.ksztalt(name, smooth(w_poprzek(G, s, k0, k1, wyg)))
    miekko(S, name, w, r, op, 'musc', n=5)


def gruczol(S, name, pg, seed=5, k=1.0, kontur=1.8, rzut=True, cien_op=.6, brzeg=.9, r=(6.2, 10.5), cichy=1.0, pomin=None, platy=(17, 30), co=1.0):
    """Trzustka: płaskie, ciche, nieregularne zraziki zebrane w płaty; miękkie światło; kontur lekko guzkowaty."""
    gk = guzkowaty(pg, brzeg * k, 9.5 * k, seed)
    S.ksztalt(name, geom_g(gk, 3.3 * k * co))
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if rzut:
        for q, o in ((3.6, .04), (2.4, .05), (1.3, .07)):
            S.use(name, tr=(q * k, q * 1.45 * k), fill='cc', fop=o, stroke='cc', sw=(q * .6) * k, sop=o)
    S.use(name, fill='bg')
    S.use(name, fill='soft3')
    S.use(name, fill='yel', fop=.17)
    S.use(name, fill='musc', fop=.1)
    rnd = random.Random(seed)
    Z, PL = zraziki_platy(gk, lambda x, y, q: q.uniform(*r) * k, lambda x, y, q: q.uniform(*platy) * k, seed, .16 * k, 1.5 * k, .3 * k, 2.2 * k)
    A = [[], [], []]
    for z in Z:
        c = rnd.choice((0, 1, 1, 2))
        if pomin is None or not pomin.contains(z):
            A[c].append(z)
    if pomin is not None:
        PL = [g for g in PL if not pomin.contains(g)]
    for a, o in zip(A, (.92, .74, .55)):
        S.path(zraz_d(a, 5.2 * k * co), fill='soft3', fop=o)
    pd = ''.join(gladka(list(g.exterior.coords), 7 * k * co) for g in PL)
    S.ksztalt(name + '-pl', pd)
    S.use(name + '-pl', stroke='yel', sw=1.05 * k, sop=.36 * cichy)
    S.use(name + '-pl', tr=(.8 * k, .9 * k), stroke='bg', sw=1.1 * k, sop=.42 * cichy)
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    miekko(S, name, 22 * k, 7 * k, cien_op * .8, 'yel', (SW[0] * 7 * k, SW[1] * 7 * k), 8)
    miekko(S, name, 12 * k, 5 * k, cien_op * .7, 'musc', (SW[0] * 4 * k, SW[1] * 4 * k), 7)
    miekko(S, name, 9 * k, 4 * k, .75, 'bg', (-SW[0] * 5 * k, -SW[1] * 5 * k), 6)
    S.eg()
    if kontur:
        S.use(name, stroke='cc', sw=kontur)
    return gk


# szerokość dwunastnicy z wyraźnym odźwiernikiem i opuszką (część górna najszersza)
def szer_dw2(k=1):
    prof = [(0, 35), (.012, 31), (.03, 24.5), (.05, 29), (.082, 46), (.118, 52), (.152, 49), (.19, 42), (.23, 39.5), (.285, 41.5), (.335, 39), (.39, 41), (.45, 39.5), (.5, 38),
            (.56, 40.5), (.62, 37.5), (.68, 39.5), (.74, 36), (.79, 38.5), (.84, 35.5), (.89, 37.5), (.95, 35), (1, 36)]

    def w(s, t):
        for (a, x), (b, y) in zip(prof, prof[1:]):
            if t <= b:
                u = (t - a) / (b - a)
                u = u * u * (3 - 2 * u)
                return (x + (y - x) * u) * k
        return prof[-1][1] * k
    return w


OS_DW2 = [(178, 88), (164, 95), (152, 93.5), (136, 88.5), (119, 87.5), (104, 94), (95, 108), (93, 128), (93.5, 152), (95, 176), (99, 196), (109, 210), (125, 217),
          (148, 219), (172, 218.5), (195, 214.5), (214, 205), (227, 190), (235, 174), (243, 159.5)]
OS_CZ2 = [(251, 149.5), (262, 147), (271.5, 154.5), (276.5, 168), (279, 182)]


class Uk:
    """Układ wzorcowy (15 j. = 1 cm, linia pośrodkowa x=190) -> jednostki rysunku."""

    def __init__(u, k, dx, dy):
        u.k, u.dx, u.dy = k, dx, dy

    def __call__(u, x, y=None):
        if y is None:
            x, y = x
        return (x * u.k + u.dx, y * u.k + u.dy)

    def L(u, P_):
        return [u(*p) for p in P_]

    def pg(u, g):
        return affinity.affine_transform(g, [u.k, 0, 0, u.k, u.dx, u.dy])


def rys_dwunastnica(S, u, czcze=True, okno=True, okno_y=(113, 181), kontur=2.0, wl=5):
    """Wzorcowa podkowa dwunastnicy z początkiem jelita czczego; zwraca geometrię cewy (G) z długością samej dwunastnicy G['dw']."""
    k = u.k
    wd = szer_dw2(k)
    tdw = arclen(cr_pts(u.L(OS_DW2), 16))[-1]
    os_ = u.L(OS_DW2 + (OS_CZ2 if czcze else []))
    G = jelito(S, 'dw', os_, lambda s, t: wd(s, s / tdw) if s < tdw else (36 - 2 * math.sin((s - tdw) / (9 * k))) * k, 40 * k, wl=wl, k=k, kontur=0)
    G['dw'] = tdw
    S.add('<g clip-path="url(#%s)">' % S.id('dw-c'))
    # błysk opuszki i kolanek
    smuga(S, 'dw-b1', u.L([(150, 78), (136, 72.5), (118, 74), (104, 82)]), 7 * k, 3 * k, .75)
    for i, (q, a, b, o) in enumerate(((.33, -.5, -.05, .4), (.505, .5, .05, .42), (.62, -.5, -.05, .4), (.74, .5, 0, .45), (.84, -.5, 0, .4))):
        przewezenie(S, G, q * tdw, 'dw-p%d' % i, a, b, 3.5 * k, 3 * k, o * .8)
    # odźwiernik: pierścień zwieracza
    S.ksztalt('dw-od', smooth(w_poprzek(G, .03 * tdw, -.55, .55, -4 * k)))
    miekko(S, 'dw-od', 5 * k, 2 * k, .75, 'musc', n=5)
    S.path(smooth(w_poprzek(G, .012 * tdw, -.5, .5, -4 * k)), stroke='bg', sw=2 * k, sop=.6)
    S.path(smooth(w_poprzek(G, .036 * tdw, -.5, .5, -3.5 * k)), stroke='cc', sw=1.1, sop=.65)
    S.eg()
    S.use('dw', stroke='cc', sw=kontur)
    p0, p1 = G['L'][0], G['R'][0]
    rog2(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 5.6 * k, math.dist(p0, p1) / 2, math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])) - 90, kontur, .52)
    p0, p1 = G['L'][-1], G['R'][-1]
    rog2(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, math.dist(p0, p1) / 2, 6.2 * k, math.degrees(math.atan2(p0[1] - p1[1], p0[0] - p1[0])), kontur, .7)
    return G


def rog2(S, x, y, rx, ry, rot, kontur=1.8, sc=.62):
    """Przecięty koniec cewy: gruba ściana mięśniowa, jasny rąbek śluzówki, ciemne światło."""
    S.ellipse(x, y, rx, ry, fill='bg', rot=rot)
    S.ellipse(x, y, rx, ry, fill='musc', fop=.5, stroke='cc', sw=kontur * .9, rot=rot)
    S.ellipse(x, y, rx * (sc + .12), ry * (sc + .12), fill='soft', rot=rot)
    S.ellipse(x, y, rx * sc, ry * sc, fill='musc', rot=rot, stroke='cc', sw=.9)
    S.ellipse(x + rx * sc * .1, y + ry * sc * .16, rx * sc * .74, ry * sc * .72, fill='cc', fop=.5, rot=rot)


def drabinka(S, u, x, w=17, od=1, do=4):
    """Poziomy kręgów: małe trzony z nazwą, na prawdziwej wysokości."""
    for i in range(od, do):
        y0, y1 = u(0, 23 + 56 * i + .5)[1], u(0, 23 + 56 * i + 46.5)[1]
        a, b = x, x + w
        d = smooth([(a + .4, y0), (a + w / 2, y0 + .6), (b - .4, y0), (b, y0 + 5), (b - 2, (y0 + y1) / 2), (b, y1 - 5), (b - .4, y1), (a + w / 2, y1 - .6), (a + .4, y1), (a, y1 - 5), (a + 2, (y0 + y1) / 2), (a, y0 + 5)], True)
        S.path(d, fill='bone', fop=.75, stroke='cc', sw=.9, sop=.4)
        S.text(x + w / 2, (y0 + y1) / 2 + 4, 'L%d' % i, 11.5, 600, 'middle', op=.75, halo=False)


def kregoslup_tlo(S, u, op=.6, od=0, do=5, y0=None, y1=None, z=26):
    """Kręgosłup w tle, miękko wygaszony u góry (y0) i u dołu (y1)."""
    a, b = y0, y1
    H = S.h
    g = '<linearGradient id="%s" x1="0" y1="0" x2="0" y2="%s" gradientUnits="userSpaceOnUse">' % (S.id('kr-g'), f(H))
    for yy, o in ((a, 0), (a + z, 1), (b - z, 1), (b, 0)):
        g += '<stop offset="%.3f" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:%s"/>' % (yy / H, o)
    S.defs.append(g + '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="0" y="0" width="380" height="%s" style="fill:url(#%s)"/></mask>' % (
        S.id('kr-m'), f(H), f(H), S.id('kr-g')))
    S.g('mask="url(#%s)"' % S.id('kr-m'))
    kregi(S, u.k, u.dx, u.dy, op, od=od, do=do)
    S.eg()


def narzad(S, name, d, baza=(('soft4', 1), ('mix', .28)), cien='mix', w=22, r=7, moc=.7, jasno=.6, kontur=2.0, rzut=True, k=1.0, blysk=None, cc=.15):
    """Gładki narząd miąższowy: podkład, cień własny od prawej-dołu, światło od lewej-góry, błysk."""
    S.ksztalt(name, d)
    S.defs.append('<clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name + '-c'), S.id(name)))
    if rzut:
        for q, o in ((3.6, .04), (2.4, .05), (1.3, .07)):
            S.use(name, tr=(q * k, q * 1.45 * k), fill='cc', fop=o, stroke='cc', sw=(q * .6) * k, sop=o)
    S.use(name, fill='bg')
    for c, o in baza:
        S.use(name, fill=c, fop=o)
    S.add('<g clip-path="url(#%s)">' % S.id(name + '-c'))
    miekko(S, name, w * k, r * k, moc, cien, (SW[0] * w * .28 * k, SW[1] * w * .28 * k), 8)
    miekko(S, name, w * .55 * k, r * .7 * k, jasno, 'bg', (-SW[0] * w * .2 * k, -SW[1] * w * .2 * k), 6)
    if cc:
        miekko(S, name, 5 * k, 3 * k, cc, 'cc', (SW[0] * 3 * k, SW[1] * 3 * k), 5)
    if blysk:
        smuga(S, name + '-bl', blysk, 6 * k, 3 * k, .6)
    S.eg()
    if kontur:
        S.use(name, stroke='cc', sw=kontur)


# pełna trzustka: ta sama głowa i szyjka, trzon wysoki na ok. 4 cm, ogon zwężony i lekko uniesiony
TRZ_P = [(109, 112), (113, 104), (124, 102), (140, 104), (155, 107), (168, 106), (180, 101.5), (191, 93), (202, 84), (214, 78.5), (227, 79), (241, 83.5),
         (256, 83.5), (274, 77), (293, 67), (312, 57), (328, 49), (341, 45.5), (351, 49), (355, 58), (351, 71), (340, 85), (323, 100), (304, 115), (284, 128), (263, 138),
         (242, 143.5), (222, 143.5), (206, 144.5), (193, 145), (184, 147), (178.5, 152), (178, 158), (182, 163), (190, 165.5), (200, 168), (207, 174), (207.5, 183), (201, 190),
         (190, 195), (176, 199), (158, 201.5), (138, 201.5), (121, 198), (110, 188), (107, 170), (107, 150), (108, 130)]
PRZ_P = [(341, 59), (333, 65), (322, 69), (311, 77.5), (299, 82.5), (288, 91.5), (275, 96), (263, 103), (250, 105), (238, 110.5), (225, 111.5), (212, 116), (200, 118),
         (190, 121.5), (182, 127.5), (175.5, 136), (166, 144.5), (153, 150), (139, 153), (125, 155), (113, 157), (104, 158)]
