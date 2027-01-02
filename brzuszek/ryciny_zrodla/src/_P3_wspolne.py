"""Pomocnik zlecenia P3: wspólne kształty i faktury dla miednicy męskiej, żeńskiej, macicy, więzadła szerokiego i jądra."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ryclib import *
import ryclib as R
from shapely.geometry import Polygon, LineString, Point, MultiPolygon
from shapely.ops import unary_union


def f1(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


R.f = f1          # współrzędne z 1 miejscem po przecinku (waga pliku)
f = f1


class Uklad:
    """Układ w centymetrach -> jednostki rysunku. x rośnie ku tyłowi, y ku dołowi."""
    def __init__(self, ox, oy, k):
        self.ox, self.oy, self.k = ox, oy, k

    def __call__(self, *pts):
        if len(pts) == 1 and isinstance(pts[0], (list, tuple)) and pts[0] and isinstance(pts[0][0], (list, tuple)):
            return [(self.ox + x * self.k, self.oy + y * self.k) for x, y in pts[0]]
        if len(pts) == 2 and not isinstance(pts[0], (list, tuple)):
            return (self.ox + pts[0] * self.k, self.oy + pts[1] * self.k)
        return [(self.ox + x * self.k, self.oy + y * self.k) for x, y in pts]


def bryla(S, d, name, fill='soft', cien='musc', moc=.5, lx=.3, ly=.22, r=.9, kontur=1.8, rzut=.09, pod=True):
    """Cicha bryła: podkład, światło z lewej-góry, ciemniejszy brzeg po prawej-dole, kontur."""
    if rzut:
        S.path(d, fill='cc', fop=rzut, attrs='transform="translate(1.8 2.6)"')
    if pod:
        S.path(d, fill='bg')
    S.path(d, fill=fill)
    S.path(d, fill=S.radgrad(name + '-g', lx, ly, r, [(0, cien, 0), (.5, cien, round(moc * .4, 2)), (1, cien, moc)]))
    S.add('<g %s>' % S.clip(name + '-c', d))
    S.path(d, stroke='cc', sw=6, sop=.08, attrs='transform="translate(-1.6 -2)"')
    S.path(d, stroke='bg', sw=3, sop=.5, attrs='transform="translate(2 2.2)"')
    S.eg()
    if kontur:
        S.path(d, stroke='cc', sw=kontur)


def tluszcz(S, pol, r=5, kolor='yel', op=.38, seed=1, sw=.8, gest=1.0, fill=.05):
    """Płatki tłuszczu: nieregularne, miękkie komórki różnej wielkości, ułożone gęsto, ale nie w siatkę."""
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = pol.bounds
    P_, D = [], []
    n = int(pol.area / (r * r * 3.3) * gest)
    tries = 0
    while len(P_) < n and tries < n * 90:
        tries += 1
        x, y, q = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy), r * rnd.uniform(.62, 1.22)
        if not pol.contains(Point(x, y).buffer(q * .95)):
            continue
        if any(math.hypot(x - a, y - b) < (q + c) * .98 for a, b, c in P_):
            continue
        P_.append((x, y, q))
        a0 = rnd.uniform(0, 6.28)
        k = rnd.choice((5, 6, 6, 7))
        pts = []
        for i in range(k):
            a = a0 + 6.283 * i / k + rnd.uniform(-.18, .18)
            qq = q * rnd.uniform(.82, 1.06)
            pts.append((x + qq * math.cos(a), y + qq * .9 * math.sin(a)))
        D.append(smooth(pts, True))
    if D:
        S.path(''.join(D), fill=kolor, fop=fill, stroke=kolor, sw=sw, sop=op)


def gabczasta(S, pol, r=1.9, kolor='yel', op=.4, seed=1, gest=1.0):
    """Istota gąbczasta kości / ciało jamiste: drobne, wydłużone jamki."""
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = pol.bounds
    n = int(pol.area / (r * r * 7) * gest)
    P_, D = [], []
    t = 0
    while len(P_) < n and t < n * 60:
        t += 1
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if not pol.contains(Point(x, y).buffer(r)) or any(math.hypot(x - a, y - b) < r * 2.1 for a, b in P_):
            continue
        P_.append((x, y))
        a = rnd.uniform(0, 3.14)
        L, w = r * rnd.uniform(.7, 1.2), r * rnd.uniform(.35, .6)
        ux, uy = math.cos(a) * L, math.sin(a) * L
        vx, vy = -math.sin(a) * w, math.cos(a) * w
        D.append('M%s %sQ%s %s %s %sQ%s %s %s %sZ' % (f(x - ux), f(y - uy), f(x + vx * 2), f(y + vy * 2), f(x + ux), f(y + uy),
                                                      f(x - vx * 2), f(y - vy * 2), f(x - ux), f(y - uy)))
    if D:
        S.path(''.join(D), fill=kolor, fop=op)


def peczki(S, pol, kier, n=60, L=6, w=1.5, kolor='cc', op=.28, seed=1, odst=4.2):
    """Przekrojone pęczki mięśnia gładkiego: krótkie soczewki ułożone w kierunku kier(x, y) -> kąt (rad)."""
    rnd = random.Random(seed)
    minx, miny, maxx, maxy = pol.bounds
    P_, D = [], []
    t = 0
    while len(P_) < n and t < n * 80:
        t += 1
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if not pol.contains(Point(x, y).buffer(w * 1.1)) or any(math.hypot(x - a, y - b) < odst for a, b in P_):
            continue
        P_.append((x, y))
        a = kier(x, y) + rnd.uniform(-.16, .16)
        l = L * rnd.uniform(.4, .62)
        ux, uy, vx, vy = math.cos(a) * l, math.sin(a) * l, -math.sin(a) * w, math.cos(a) * w
        D.append('M%s %sQ%s %s %s %sQ%s %s %s %sZ' % (f(x - ux), f(y - uy), f(x + vx), f(y + vy), f(x + ux), f(y + uy),
                                                      f(x - vx), f(y - vy), f(x - ux), f(y - uy)))
    if D:
        S.path(''.join(D), fill=kolor, fop=op)


def kat_do_linii(pts):
    """Zwraca funkcję kierunku: kąt stycznej do najbliższego odcinka łamanej pts."""
    seg = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, math.atan2(b[1] - a[1], b[0] - a[0])) for a, b in zip(pts, pts[1:])]

    def k(x, y):
        return min(seg, key=lambda s: (s[0] - x) ** 2 + (s[1] - y) ** 2)[2]
    return k


def wlokna(S, A, B, n=6, t0=.12, t1=.88, kolor='cc', sw=.8, op=.25, seed=1, przerwy=True):
    """Włókna biegnące między dwiema krzywymi (listy punktów o dowolnej długości), równolegle do nich."""
    rnd = random.Random(seed)
    m = 24
    A2 = [point_at(A, arclen(A)[-1] * i / m) for i in range(m + 1)]
    B2 = [point_at(B, arclen(B)[-1] * i / m) for i in range(m + 1)]
    D = []
    for j in range(n):
        t = t0 + (t1 - t0) * j / max(1, n - 1)
        line = [(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t) for a, b in zip(A2, B2)]
        if not przerwy:
            D.append(smooth(line[::3], False))
            continue
        i = rnd.randint(0, 3)
        while i < m - 3:
            l = rnd.randint(5, 11)
            q = line[i:min(m, i + l) + 1:2]
            if len(q) >= 2:
                D.append(smooth(q, False))
            i += l + rnd.randint(1, 3)
    if D:
        S.path(''.join(D), stroke=kolor, sw=sw, sop=op)


def rozeta(pol):
    return list(pol.exterior.coords)


def d_zam(pts):
    return smooth(pts, True)


def d_otw(pts):
    return smooth(pts, False)


def wielokat(pts):
    return Polygon(cr_pts(pts, 8, True)).buffer(0)


def tasma(pts, w):
    """Pas wokół osi (punkty kontrolne) -> (d, wielokąt). w: liczba albo funkcja t -> szerokość."""
    c = cr_pts(pts, 10)
    wf = (lambda s, t: w) if not callable(w) else (lambda s, t: w(t))
    p, l, r, c2, s = vtube(c, wf, 2.0)
    d = smooth(l[::3] + [l[-1]] + r[::-1][::3] + [r[0]], True)
    return d, p


def wygas(S, name, x, y, w, h, x1, y1, x2, y2, a0=0, a1=1, s0=0, s1=1):
    """Miękkie wygaszenie rysunku do tła: prostokąt z gradientem w kolorze tła (od przezroczystego do pełnego)."""
    S.rect(x, y, w, h, fill=S.lingrad(name, x1, y1, x2, y2, [(0, 'bg', a0), (s0, 'bg', a0), (s1, 'bg', a1), (1, 'bg', a1)], 'userSpaceOnUse'))


def petla_jelita(S, pts, w, name, op=1.0):
    """Blada pętla jelita cienkiego w tle: rurka z delikatnymi poprzecznymi fałdami."""
    c = cr_pts(pts, 10)
    _, l, r = tube(c, w)
    b_ = LineString(c).buffer(w / 2, cap_style=2).buffer(-2).buffer(2)
    q = resample(list(b_.exterior.coords), 4.5)
    d = smooth(q[:-1], True)
    S.g('style="opacity:%s"' % op)
    S.path(d, fill='bg')
    S.path(d, fill='soft')
    S.path(d, fill='musc', fop=.12)
    hl = offset_poly(c, w * .22)
    S.path(smooth(hl[::5] + [hl[-1]], False), stroke='bg', sw=w * .22, sop=.6)
    D = []
    for i in range(6, len(c) - 5, 7):
        a, b = l[i], r[i]
        m = ((a[0] + b[0]) / 2 + (c[i + 3][0] - c[i][0]) * .55, (a[1] + b[1]) / 2 + (c[i + 3][1] - c[i][1]) * .55)
        D.append('M%s %sQ%s %s %s %s' % (f(a[0]), f(a[1]), f(m[0]), f(m[1]), f(a[0] + (b[0] - a[0]) * .62), f(a[1] + (b[1] - a[1]) * .62)))
    S.path(''.join(D), stroke='musc', sw=1, sop=.45)
    S.path(d, stroke='cc', sw=1.1, sop=.55)
    S.eg()


# ---------------------------------------------------------------- miednica w przekroju pośrodkowym (cm; 0,0 = środek spojenia)
SPOJ = dict(L=2.35, W=.8, kat=50)          # półosie i nachylenie długiej osi spojenia (stopnie od poziomu)


def spojenie_pts(L=2.35, W=.8, kat=50, n=16):
    a = math.radians(kat)
    ux, uy, vx, vy = math.cos(a), math.sin(a), math.sin(a), -math.cos(a)
    out = []
    for i in range(n):
        t = 2 * math.pi * i / n
        c, s = math.cos(t), math.sin(t)
        # owal lekko pełniejszy u góry
        w = W * (1 + .07 * -c)
        ex = abs(c) ** .92 * (1 if c > 0 else -1)
        ey = abs(s) ** .88 * (1 if s > 0 else -1)
        out.append((ex * L * ux + ey * w * vx, ex * L * uy + ey * w * vy))
    return out


KREGI = [  # (przednia krawędź górna, dolna, tylna dolna, tylna górna)
    ((5.55, -9.75), (6.95, -8.05), (8.95, -9.35), (7.9, -11.1)),
    ((7.12, -7.85), (8.42, -6.12), (10.0, -7.0), (9.0, -8.95)),
    ((8.55, -5.93), (9.33, -4.35), (10.6, -4.85), (10.05, -6.7)),
    ((9.4, -4.15), (9.72, -2.85), (10.75, -3.05), (10.62, -4.6)),
    ((9.74, -2.65), (9.72, -1.55), (10.5, -1.5), (10.72, -2.8)),
]
GUZ = [((9.7, -1.35), (9.6, -.65), (10.2, -.52), (10.38, -1.25)),
       ((9.58, -.5), (9.38, .08), (9.86, .28), (10.12, -.36)),
       ((9.32, .2), (9.0, .72), (9.4, .95), (9.78, .42))]


def krag(S, U, q, seed):
    """Przecięty trzon kręgu: blaszka zbita + istota gąbczasta."""
    a, b, c, d = q
    def m(p, r, t): return (p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t)
    cx, cy = sum(p[0] for p in q) / 4, sum(p[1] for p in q) / 4
    pts = []
    for p, r in ((a, b), (b, c), (c, d), (d, a)):
        pts += [m(p, r, .12), m(m(p, r, .5), (cx, cy), .05), m(p, r, .88)]
    pts = U(pts)
    dd = d_zam(pts)
    S.path(dd, fill='bg')
    S.path(dd, fill='bone')
    pol = wielokat(pts).buffer(-2)
    if pol.area > 60:
        gabczasta(S, pol, r=1.7, op=.34, seed=seed, gest=.85)
    S.path(dd, stroke='bone', sw=3.4, sop=1)
    S.path(dd, stroke='cc', sw=1.4)


def kosci(S, U):
    """Kość krzyżowa (5 kręgów) i guziczna; rysuje także krążki między nimi."""
    for i, q in enumerate(KREGI + GUZ):
        krag(S, U, q, 11 + i)


def spojenie(S, U, name='sp'):
    pts = U(spojenie_pts())
    d = d_zam(pts)
    S.path(d, fill='cc', fop=.1, attrs='transform="translate(1.6 2.4)"')
    S.path(d, fill='bg')
    S.path(d, fill='bone')
    S.path(d, fill=S.radgrad(name + '-g', .35, .3, .85, [(0, 'soft4', .9), (.55, 'soft4', .55), (1, 'yel', .18)]))
    pol = wielokat(pts)
    D = []
    for t in (.78, .56, .33):
        q = U([(x * t, y * t) for x, y in spojenie_pts()])
        D.append(d_zam(q))
    S.path(''.join(D), stroke='cc', sw=.8, sop=.2)
    S.path(d, stroke='cc', sw=1.8)
    return pol


def szablon(fn):
    """szybki podgląd: zapis do katalogu roboczego"""
    return os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), fn)


# ---------------------------------------------------------------- odchudzanie pliku
import re as _re
_TOK = _re.compile(r'[MLCQAZHVmlcqazhv]|-?\d*\.?\d+')


def _n(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    if s in ('-0', ''):
        s = '0'
    return s.replace('0.', '.', 1) if s.startswith('0.') else (s.replace('-0.', '-.', 1) if s.startswith('-0.') else s)


def kompakt(d):
    """Ścieżka bezwzględna (M L C Q A Z i względne a) -> względna, z 1 miejscem po przecinku, bez dryfu zaokrągleń."""
    t = _TOK.findall(d)
    i, cur, start, out, last = 0, (0., 0.), (0., 0.), [], None
    cmd = None

    def emit(c, vals):
        nonlocal last
        s = ''
        for k, v in enumerate(vals):
            q = _n(v)
            s += q if (k == 0 or q[0] == '-') else ' ' + q
        if c == last and c not in 'mz':
            out.append(s if s[0] == '-' else ' ' + s)
        else:
            out.append(c + s)
        last = c
    while i < len(t):
        if t[i].isalpha():
            cmd = t[i]
            i += 1
        if cmd in 'Zz':
            out.append('z')
            last = 'z'
            cur = start
            continue
        if cmd in 'ML':
            x, y = float(t[i]), float(t[i + 1])
            i += 2
            dx, dy = round(x - cur[0], 1), round(y - cur[1], 1)
            if cmd == 'M' and not out:
                out.append('M' + _n(x) + (' ' if _n(y)[0] != '-' else '') + _n(y))
                cur = (round(x, 1), round(y, 1))
                last = 'M'
            else:
                emit('m' if cmd == 'M' else 'l', (dx, dy))
                cur = (cur[0] + dx, cur[1] + dy)
            if cmd == 'M':
                start = cur
                cmd = 'L'
        elif cmd in 'CQ':
            m = 6 if cmd == 'C' else 4
            v = [float(q) for q in t[i:i + m]]
            i += m
            r_ = [round(q - cur[k % 2], 1) for k, q in enumerate(v)]
            emit(cmd.lower(), r_)
            cur = (cur[0] + r_[-2], cur[1] + r_[-1])
        elif cmd in 'Aa':
            v = [float(q) for q in t[i:i + 7]]
            i += 7
            dx, dy = (v[5] - cur[0], v[6] - cur[1]) if cmd == 'A' else (v[5], v[6])
            dx, dy = round(dx, 1), round(dy, 1)
            out.append('a%s %s %s %d %d %s %s' % (_n(v[0]), _n(v[1]), _n(v[2]), v[3], v[4], _n(dx), _n(dy)))
            last = 'a'
            cur = (cur[0] + dx, cur[1] + dy)
        else:
            raise ValueError('kompakt: ' + cmd)
    return ''.join(out)


def odchudz(S):
    """Render -> względne ścieżki + powtórzone kształty jako <use>."""
    svg = S.render()
    svg = _re.sub(r'(<path d=")([^"]*)(")', lambda m: m.group(1) + (m.group(2) if _re.search('[lhvqcst]', m.group(2)) else kompakt(m.group(2))) + m.group(3), svg)
    cnt = {}
    for d in _re.findall(r'<path d="([^"]{120,})"', svg):
        cnt[d] = cnt.get(d, 0) + 1
    defs = []
    for k, (d, n) in enumerate([q for q in cnt.items() if q[1] > 1]):
        i = '%s-k%d' % (S.fid, k)
        svg = svg.replace('<path d="%s"' % d, '<use href="#%s"' % i)
        defs.append('<path id="%s" d="%s"/>' % (i, d))
    if defs:
        svg = svg.replace('<defs>', '<defs>' + ''.join(defs), 1)
    # wspólne style raz, na grupie; krótsze liczby
    i = svg.index('</defs>') + 7 if '</defs>' in svg else svg.index('</title>') + 8
    glowa, cialo_ = svg[:i], svg[i:].replace('</svg>', '')
    cialo_ = cialo_.replace(';stroke-linecap:round;stroke-linejoin:round', '').replace('stroke-linejoin:round;', '').replace(';stroke-linejoin:round', '')
    cialo_ = _re.sub(r'(<(?:path|use)[^>]*style=")fill:none;', r'\1', cialo_)
    cialo_ = _re.sub(r'(opacity|width|dasharray):0\.(\d)', r'\1:.\2', cialo_)
    return glowa + '\n<g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + cialo_.rstrip() + '\n</g>\n</svg>\n'


def zapisz2(S, plik=None):
    svg = odchudz(S)
    p = plik or os.path.join(R.OUT, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(svg)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(svg.encode()) / 1024), p)


# ---------------------------------------------------------------- odbytnica (przekrój pośrodkowy) – wspólna dla obu miednic
OS_R = [(4.85, -10.6), (5.55, -9.2), (6.35, -7.85), (7.15, -6.55), (7.8, -5.3), (8.2, -4.2), (8.32, -2.9), (8.2, -1.6), (7.9, -.3), (7.45, .9), (6.98, 2.0), (6.72, 3.0), (6.92, 3.95), (7.38, 4.8), (7.68, 5.45)]
SZ_R = [1.3, 1.25, 1.2, 1.25, 1.45, 1.75, 1.95, 2.15, 2.6, 2.85, 2.55, 1.75, 1.35, 1.25, 1.1]


def zarys_rury(os_, sz):
    n = len(os_); N_ = normals(os_); L_, R_ = [], []
    h0 = sz(0) * .42; cap = (os_[0][0] + N_[0][1] * -h0, os_[0][1] + N_[0][0] * h0)
    for i, (p, nn) in enumerate(zip(os_, N_)):
        w = sz(i / (n - 1)) / 2
        L_.append((p[0] + nn[0] * w, p[1] + nn[1] * w)); R_.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    return L_[::5] + [L_[-1]] + R_[::-1][::5] + [R_[0], cap]


def odbytnica(S, U, os_=None, sz=None):
    os_ = cr_pts(os_ or OS_R, 10)
    SZ = sz or SZ_R
    m_ = len(SZ) - 1

    def szer_r(t, m=0):
        i = min(m_ - 1, int(t * m_)); q = t * m_ - i
        return SZ[i] + (SZ[i + 1] - SZ[i]) * q - m
    rz = zarys_rury(os_, szer_r)
    rw = zarys_rury(os_, lambda t: max(.12, szer_r(t, .86) - (.35 * max(0, t - .8) / .2)))
    drz, drw = d_zam(U(rz)), d_zam(U(rw))
    bryla(S, drz, 'rect', fill='musc', cien='musc', moc=.5, kontur=0)
    prz, prw = wielokat(U(rz)), wielokat(U(rw))
    peczki(S, prz.difference(prw.buffer(2.2)).buffer(-.4), kat_do_linii(cr_pts(U(rz + rz[:1]), 6)), n=130, L=6, w=1.2, op=.3, seed=5, odst=4.8)
    S.path(drw, fill='bg')
    S.path(drw, fill='soft')
    S.path(drw, fill=S.lingrad('rl', U(6.2, 0)[0], U(0, -3)[1], U(9.3, 0)[0], U(0, 2)[1], [(0, 'musc', .5), (.5, 'musc', .22), (1, 'musc', .06)], 'userSpaceOnUse'))
    S.add('<g %s>' % S.clip('rl-c', drw))
    for q in ([(6.8, -1.0), (7.5, -.55), (8.2, -.75), (8.9, -1.3)], [(7.0, -3.0), (7.6, -2.65), (8.2, -2.75), (8.7, -3.1)]):
        S.path(d_otw(U(q)), stroke='cc', sw=5, sop=.1, attrs='transform="translate(0 3)"')
        S.path(d_otw(U(q)), stroke='soft', sw=3.4, sop=1)
        S.path(d_otw(U(q)), stroke='cc', sw=1, sop=.5, attrs='transform="translate(0 1.6)"')
    for dx in (-.28, -.1, .08, .26):
        S.path(d_otw(U([(7.15 + dx * 1.7, 2.7), (7.0 + dx * 1.1, 3.6), (7.15 + dx * .8, 4.4), (7.38 + dx * .5, 5.4)])), stroke='cc', sw=1, sop=.28)
    S.eg()
    S.path(drw, stroke='cc', sw=1.1, sop=.7)
    S.path(drz, stroke='cc', sw=1.8)


def zwieracz(S, U):
    """Zwieracz zewnętrzny odbytu – przekrojony z przodu i z tyłu kanału."""
    for q, s in ([(6.0, 4.9), (6.35, 4.75), (6.75, 5.35), (6.95, 5.9), (6.4, 5.95), (6.0, 5.55)], 1), ([(8.05, 4.3), (8.5, 4.2), (8.65, 4.8), (8.1, 5.5), (7.8, 5.65), (7.95, 5.0)], 2):
        q = U(q)
        S.path(d_zam(q), fill='musc', stroke='cc', sw=1.2)
        kropki(S, wielokat(q).buffer(-1.5), 16, .9, 'cc', .4, s)


def naczynie(S, pts, w0, w1=None, kolor='art', obrys=True, swiatlo=True):
    """Lżejsza wersja naczynia z biblioteki: brzegi rurki jako krzywe (kilka razy mniej punktów)."""
    c = cr_pts(pts, 4)
    w1 = w0 if w1 is None else w1

    def rura(a, b):
        _, l, r = tube(c, a, b)
        q = smooth(r[::-1], False)
        return smooth(l, False) + 'L' + q[1:] + 'Z'
    if obrys:
        S.path(rura(w0 + 1.7, w1 + 1.5), fill='cc', op=.9)
        S.circle(c[-1][0], c[-1][1], (w1 + 1.5) / 2, fill='cc', op=.9)
    S.path(rura(w0, w1), fill=kolor)
    S.circle(c[-1][0], c[-1][1], w1 / 2, fill=kolor)
    if swiatlo and w0 > 2.6:
        hl = offset_poly(c, w0 * .18)
        S.path(smooth(hl[::2] + ([hl[-1]] if len(hl) % 2 == 0 else [])), stroke='bg', sw=max(.7, w0 * .2), sop=.45)
    return cr_pts(pts, 14)
