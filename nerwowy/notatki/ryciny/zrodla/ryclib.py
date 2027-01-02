# Biblioteka rycin „Brzuszka” (kopia brzuszek/ryciny_zrodla/ryclib.py); zmienione tylko miejsce zapisu i szerokości liter (krój strony nerwowej)
import math

C = {
    'art': 'var(--fig-art,#b5443a)', 'ven': 'var(--fig-ven,#3f6c9c)', 'mix': 'var(--fig-mix,#8a5a8c)',
    'oth': 'var(--fig-oth,#6f7f4f)', 'soft': 'var(--fig-soft,#f0e2d6)', 'soft2': 'var(--fig-soft2,#dfe9d2)',
    'soft3': 'var(--fig-soft3,#f6e3b4)', 'soft4': 'var(--fig-soft4,#e3dcef)', 'musc': 'var(--fig-musc,#c9705f)',
    'bone': 'var(--fig-bone,#e9dfc8)', 'grn': 'var(--fig-grn,#4e8f3a)', 'yel': 'var(--fig-yel,#a87f0c)',
    'teal': 'var(--fig-teal,#1f8a86)', 'hi': 'var(--fig-hi,#f4d35e)', 'bg': 'var(--fig-bg,#fdfbf2)',
    'cc': 'currentColor', 'none': 'none',
}
HALO = 'paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:3;stroke-linejoin:round'


def col(c):
    if c is None:
        return 'none'
    if c.startswith('#') and len(c) > 1 and not all(ch in '0123456789abcdefABCDEF' for ch in c[1:]):
        return 'url(%s)' % c
    if c.startswith('url('):
        return c
    return C.get(c, c)


def f(v):
    s = ('%.2f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


def P(*pts):
    return ' '.join('%s %s' % (f(x), f(y)) for x, y in pts)


class Svg:
    def __init__(self, fid, h, title):
        self.fid, self.h, self.title = fid, h, title
        self.defs, self.body = [], []

    def id(self, name):
        return '%s-%s' % (self.fid, name)

    def ref(self, name):
        return 'url(#%s-%s)' % (self.fid, name)

    def add(self, s):
        self.body.append(s)

    def g(self, extra=''):
        self.add('<g %s>' % extra)

    def eg(self):
        self.add('</g>')

    def _st(self, fill='none', stroke=None, sw=None, op=None, fop=None, sop=None, dash=None, cap='round', extra=''):
        st = ['fill:%s' % col(fill)]
        if fop is not None:
            st.append('fill-opacity:%s' % fop)
        if stroke:
            st.append('stroke:%s' % col(stroke))
            st.append('stroke-width:%s' % (sw if sw is not None else 2))
            st.append('stroke-linecap:%s;stroke-linejoin:round' % cap)
            if sop is not None:
                st.append('stroke-opacity:%s' % sop)
            if dash:
                st.append('stroke-dasharray:%s' % dash)
        if op is not None:
            st.append('opacity:%s' % op)
        if extra:
            st.append(extra)
        return ';'.join(st)

    def path(self, d, fill='none', stroke=None, sw=None, op=None, fop=None, sop=None, dash=None, cap='round',
             extra='', attrs=''):
        self.add('<path d="%s"%s style="%s"/>' % (d, (' ' + attrs) if attrs else '',
                                                   self._st(fill, stroke, sw, op, fop, sop, dash, cap, extra)))

    def circle(self, x, y, r, fill='none', stroke=None, sw=1.2, fop=None, op=None, sop=None, dash=None, extra='',
               attrs=''):
        self.add('<circle cx="%s" cy="%s" r="%s"%s style="%s"/>' % (
            f(x), f(y), f(r), (' ' + attrs) if attrs else '', self._st(fill, stroke, sw, op, fop, sop, dash, 'round', extra)))

    def ellipse(self, x, y, rx, ry, fill='none', stroke=None, sw=1.2, fop=None, op=None, sop=None, rot=None, extra='',
                dash=None):
        tr = ' transform="rotate(%s %s %s)"' % (f(rot), f(x), f(y)) if rot else ''
        self.add('<ellipse cx="%s" cy="%s" rx="%s" ry="%s"%s style="%s"/>' % (
            f(x), f(y), f(rx), f(ry), tr, self._st(fill, stroke, sw, op, fop, sop, dash, 'round', extra)))

    def rect(self, x, y, w, h, rx=0, fill='none', stroke=None, sw=1.2, fop=None, op=None, sop=None, dash=None, extra=''):
        self.add('<rect x="%s" y="%s" width="%s" height="%s" rx="%s" style="%s"/>' % (
            f(x), f(y), f(w), f(h), f(rx), self._st(fill, stroke, sw, op, fop, sop, dash, 'round', extra)))

    def text(self, x, y, lines, size=12.5, weight=650, anchor='start', op=None, halo=True, lh=None, italic=False,
             fill='cc', extra='', rot=None):
        """lines: str | list of str | list of (str, size, weight, op)."""
        if isinstance(lines, str):
            lines = [lines]
        lh = lh or size * 1.2
        st = ['font-size:%spx' % f(size), 'font-weight:%s' % weight, 'fill:%s' % col(fill)]
        if anchor != 'start':
            st.append('text-anchor:%s' % anchor)
        if op is not None:
            st.append('opacity:%s' % op)
        if italic:
            st.append('font-style:italic')
        if halo:
            st.append(HALO)
        if extra:
            st.append(extra)
        tr = ' transform="rotate(%s %s %s)"' % (f(rot), f(x), f(y)) if rot else ''
        out = ['<text x="%s" y="%s"%s style="%s">' % (f(x), f(y), tr, ';'.join(st))]
        prev = size
        for i, ln in enumerate(lines):
            if isinstance(ln, tuple):
                t, s2, w2, o2 = (list(ln) + [None, None, None])[:4]
                sub = []
                if s2:
                    sub.append('font-size:%spx' % f(s2))
                if w2:
                    sub.append('font-weight:%s' % w2)
                if o2 is not None:
                    sub.append('opacity:%s' % o2)
                stl = ' style="%s"' % ';'.join(sub) if sub else ''
                cur = s2 or size
            else:
                t, stl, cur = ln, '', size
            step = (lh if cur == size else cur * 1.2) if i else 0
            if i == 0:
                out.append('<tspan x="%s"%s>%s</tspan>' % (f(x), stl, t))
            else:
                out.append('<tspan x="%s" dy="%s"%s>%s</tspan>' % (f(x), f(step), stl, t))
            prev = cur
        out.append('</text>')
        self.add(''.join(out))

    def label(self, x, y, name, sub=None, anchor='start', size=12.5, sub_size=11.5, name_lh=None):
        """Nazwa (pogrubiona, może być listą wierszy) + dopisek (lista wierszy)."""
        names = [name] if isinstance(name, str) else list(name)
        subs = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
        lines = [(n, size, 650, None) for n in names] + [(s, sub_size, 500, .8) for s in subs]
        self.text(x, y, lines, size=size, anchor=anchor)

    def leader(self, pts, dot=True, sw=1.1, op=.85, r=2):
        d = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
        self.add('<path d="%s" style="fill:none;stroke:currentColor;stroke-width:%s;stroke-opacity:%s;'
                 'stroke-linecap:round;stroke-linejoin:round"/>' % (d, sw, op))
        if dot:
            x, y = pts[-1]
            self.add('<circle cx="%s" cy="%s" r="%s" style="fill:currentColor;%s"/>' % (
                f(x), f(y), f(r), HALO.replace('stroke-width:3', 'stroke-width:1.5')))

    def num(self, x, y, n, r=7.6, fill='bg', size=11.5, stroke='cc', tcol='cc'):
        self.add('<circle cx="%s" cy="%s" r="%s" style="fill:%s;stroke:%s;stroke-width:1.3"/>' % (
            f(x), f(y), f(r), col(fill), col(stroke)))
        self.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:750;fill:%s;text-anchor:middle">%s</text>' % (
            f(x), f(y + size * 0.36), f(size), col(tcol), n))

    def marker(self, name, color, size=1.0, kind='tri'):
        """Grot strzałki (markerUnits=userSpaceOnUse -> rozmiar w jednostkach rysunku)."""
        w = 9 * size
        h = 8 * size
        if kind == 'tri':
            d = 'M0 0 L%s %s L0 %s Z' % (f(w), f(h / 2), f(h))
            # lekko wklęsły tył grotu
            d = 'M0 0 L%s %s L0 %s L%s %s Z' % (f(w), f(h / 2), f(h), f(w * 0.22), f(h / 2))
        self.defs.append(
            '<marker id="%s" viewBox="0 0 %s %s" refX="%s" refY="%s" markerWidth="%s" markerHeight="%s" '
            'markerUnits="userSpaceOnUse" orient="auto"><path d="%s" style="fill:%s;stroke:none"/></marker>' % (
                self.id(name), f(w), f(h), f(w * 0.55), f(h / 2), f(w), f(h), d, col(color)))
        return self.ref(name)

    def lingrad(self, name, x1, y1, x2, y2, stops, units='objectBoundingBox'):
        s = ''.join('<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, col(c), a) for o, c, a in stops)
        self.defs.append('<linearGradient id="%s" x1="%s" y1="%s" x2="%s" y2="%s" gradientUnits="%s">%s</linearGradient>' % (
            self.id(name), f(x1), f(y1), f(x2), f(y2), units, s))
        return self.ref(name)

    def radgrad(self, name, cx, cy, r, stops, fx=None, fy=None, units='objectBoundingBox'):
        s = ''.join('<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (o, col(c), a) for o, c, a in stops)
        extra = ' fx="%s" fy="%s"' % (f(fx), f(fy)) if fx is not None else ''
        self.defs.append('<radialGradient id="%s" cx="%s" cy="%s" r="%s"%s gradientUnits="%s">%s</radialGradient>' % (
            self.id(name), f(cx), f(cy), f(r), extra, units, s))
        return self.ref(name)

    def clip(self, name, d):
        self.defs.append('<clipPath id="%s"><path d="%s"/></clipPath>' % (self.id(name), d))
        return 'clip-path="url(#%s)"' % self.id(name)

    def render(self):
        out = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 %s">' % f(self.h), '<title>%s</title>' % self.title]
        if self.defs:
            out.append('<defs>' + ''.join(self.defs) + '</defs>')
        out += self.body
        out.append('</svg>')
        return '\n'.join(out) + '\n'

    def save(self, path):
        open(path, 'w', encoding='utf-8').write(self.render())


def smooth(pts, closed=False, t=0.5):
    """Catmull-Rom -> cubic Bezier."""
    n = len(pts)
    if n < 2:
        return ''
    Q = list(pts)
    if closed:
        Q = [Q[-1]] + Q + [Q[0], Q[1]]
    else:
        Q = [Q[0]] + Q + [Q[-1]]
    d = 'M%s %s' % (f(Q[1][0]), f(Q[1][1]))
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1], Q[i], Q[i + 1], Q[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) * t / 3, p1[1] + (p2[1] - p0[1]) * t / 3)
        c2 = (p2[0] - (p3[0] - p1[0]) * t / 3, p2[1] - (p3[1] - p1[1]) * t / 3)
        d += 'C%s %s %s %s %s %s' % (f(c1[0]), f(c1[1]), f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    if closed:
        d += 'Z'
    return d


def polyline(pts):
    return 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in pts)


def offset_poly(pts, dist):
    """Przesunięcie łamanej (gęstej) o dist w bok (normalna w lewo od kierunku)."""
    out = []
    n = len(pts)
    for i in range(n):
        a = pts[max(0, i - 1)]
        b = pts[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        out.append((pts[i][0] + nx * dist, pts[i][1] + ny * dist))
    return out


def bez_pts(p0, p1, p2, p3, n=40):
    out = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        x = mt ** 3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t ** 3 * p3[0]
        y = mt ** 3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t ** 3 * p3[1]
        out.append((x, y))
    return out


def cr_pts(pts, n=12, closed=False):
    """Gęste punkty krzywej Catmull-Rom (do offsetów / rurek)."""
    Q = list(pts)
    if closed:
        Q = [Q[-1]] + Q + [Q[0], Q[1]]
    else:
        Q = [Q[0]] + Q + [Q[-1]]
    out = []
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1], Q[i], Q[i + 1], Q[i + 2]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        seg = bez_pts(p1, c1, c2, p2, n)
        out += seg if not out else seg[1:]
    return out


def tube(center_pts, w0, w1=None):
    """Zamknięty kontur rurki wokół gęstej linii środkowej (szerokość w0 -> w1)."""
    w1 = w0 if w1 is None else w1
    n = len(center_pts)
    L, R = [], []
    for i in range(n):
        a = center_pts[max(0, i - 1)]
        b = center_pts[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln, dx / ln
        w = (w0 + (w1 - w0) * i / max(1, n - 1)) / 2
        L.append((center_pts[i][0] + nx * w, center_pts[i][1] + ny * w))
        R.append((center_pts[i][0] - nx * w, center_pts[i][1] - ny * w))
    return polyline(L + R[::-1]) + 'Z', L, R


# ---------------- dodatki O5 ----------------
from shapely.geometry import Polygon, LineString, Point, MultiPolygon
from shapely.ops import unary_union


def geom_d(g, tol=0.12):
    """shapely (Multi)Polygon -> d ścieżki (wygładzone uproszczenie)."""
    if g.is_empty:
        return ''
    g = g.simplify(tol)
    polys = list(g.geoms) if hasattr(g, 'geoms') else [g]
    out = []
    for p in polys:
        if p.is_empty or not hasattr(p, 'exterior'):
            continue
        for ring in [p.exterior] + list(p.interiors):
            c = list(ring.coords)[:-1]
            out.append('M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in c) + 'Z')
    return ''.join(out)


def resample(pts, step=1.5):
    out = [pts[0]]
    acc = 0.0
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        d = math.hypot(x1 - x0, y1 - y0)
        if d == 0:
            continue
        t = step - acc
        while t <= d:
            out.append((x0 + (x1 - x0) * t / d, y0 + (y1 - y0) * t / d))
            t += step
        acc = (acc + d) % step
    if out[-1] != pts[-1]:
        out.append(pts[-1])
    return out


def arclen(pts):
    s = [0.0]
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        s.append(s[-1] + math.hypot(x1 - x0, y1 - y0))
    return s


def normals(pts):
    n = len(pts)
    out = []
    for i in range(n):
        a = pts[max(i - 2, 0)]
        b = pts[min(i + 2, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        out.append((-dy / l, dx / l))
    return out


def vtube(center, wfun, step=1.0):
    """center: gęste punkty osi; wfun(s, t)->szerokość. Zwraca (Polygon, lewy brzeg, prawy brzeg, punkty, s)."""
    pts = resample(center, step)
    Sx = arclen(pts)
    tot = Sx[-1]
    N = normals(pts)
    left, right = [], []
    for p, s, nn in zip(pts, Sx, N):
        w = wfun(s, s / tot) / 2.0
        left.append((p[0] + nn[0] * w, p[1] + nn[1] * w))
        right.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    poly = Polygon(left + right[::-1]).buffer(0)
    return poly, left, right, pts, Sx


def point_at(pts, s_target):
    Sx = arclen(pts)
    for i in range(1, len(pts)):
        if Sx[i] >= s_target:
            a, b = pts[i - 1], pts[i]
            t = (s_target - Sx[i - 1]) / ((Sx[i] - Sx[i - 1]) or 1)
            return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    return pts[-1]


def s_at_y(pts, y):
    """długość łuku w miejscu, gdzie oś pierwszy raz osiąga dane y (oś biegnie w dół)."""
    Sx = arclen(pts)
    for i in range(1, len(pts)):
        if (pts[i - 1][1] - y) * (pts[i][1] - y) <= 0:
            a, b = pts[i - 1], pts[i]
            t = (y - a[1]) / ((b[1] - a[1]) or 1)
            return Sx[i - 1] + (Sx[i] - Sx[i - 1]) * t
    return None


def bump(s, s0, width, depth):
    d = abs(s - s0)
    if d >= width:
        return 0.0
    return depth * math.cos(d / width * math.pi / 2) ** 2


def bracket_v(x, y0, y1, side='left', w=6):
    """klamra pionowa; side='left' – ząbek wskazuje w lewo."""
    s = -1 if side == 'left' else 1
    ym = (y0 + y1) / 2
    r = min(4, (y1 - y0) / 4)
    return 'M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sQ%s %s %s %sL%s %sQ%s %s %s %s' % (
        f(x - s * w * .5), f(y0), f(x), f(y0), f(x), f(y0 + r), f(x), f(ym - r), f(x), f(ym), f(x + s * w * .6), f(ym),
        f(x), f(ym), f(x), f(ym + r), f(x), f(y1 - r), f(x), f(y1), f(x - s * w * .5), f(y1))


# ======================= dodatki v2 (Brzuszek, grudzień) =======================
import json as _json, os as _os, random as _random
_SZ = _json.load(open(_os.path.join(_os.path.dirname(_os.path.abspath(__file__)), 'szerokosci.json')))
OUT = _os.path.dirname(_os.path.dirname(_os.path.abspath(__file__)))          # nerwowy/notatki/ryciny


def szer(t, size=12.5, weight=650):
    """Szerokość napisu (jednostki rysunku) w czcionce podpisów."""
    k = '650' if weight >= 600 else '500'
    if weight >= 700 and size >= 13.5:
        k = '700'
    T = _SZ[k]
    return sum(T.get(c, T['n']) for c in t) * size


def lamana(t, maxw, size=12.5, weight=650):
    """Łamie napis na wiersze o szerokości <= maxw (po spacjach; dywiz „-” też jest miejscem łamania)."""
    W, cur = [], ''
    for tok in t.replace('-', '-\u200b').split(' '):
        for j, part in enumerate(tok.split('\u200b')):
            if not part:
                continue
            sep = '' if (j > 0 or not cur) else ' '
            if cur and szer(cur + sep + part, size, weight) > maxw:
                W.append(cur)
                cur = part
            else:
                cur = cur + sep + part
    if cur:
        W.append(cur)
    return W


def kolumna(S, items, side='left', x=None, y0=14, y1=None, gap=7, elbow=10, maxw=92, size=12.5, sub_size=11.5):
    """Układa podpisy w równej kolumnie przy krawędzi i rysuje odnośniki (bez krzyżowania, gdy cele idą z góry na dół).
    items: [(nazwa, dopisek|None, (cel_x, cel_y))]. side: 'left' (tekst od lewej krawędzi) | 'right' (tekst dosunięty do prawej)."""
    y1 = y1 or S.h - 14
    x = x if x is not None else (10 if side == 'left' else 370)
    B = []
    for nm, sub, tgt in sorted(items, key=lambda q: q[2][1]):
        nl = nm if isinstance(nm, list) else lamana(nm, maxw, size, 650)
        sl = [] if not sub else (sub if isinstance(sub, list) else lamana(sub, maxw, sub_size, 500))
        h = len(nl) * size * 1.2 + len(sl) * sub_size * 1.2
        w = max([szer(q, size, 650) for q in nl] + [szer(q, sub_size, 500) for q in sl])
        B.append([nl, sl, tgt, h, w, tgt[1] - size * .6])
    # rozsuń w pionie
    for _ in range(400):
        moved = False
        for a, b in zip(B, B[1:]):
            d = (a[5] + a[3] + gap) - b[5]
            if d > .1:
                a[5] -= d / 2
                b[5] += d / 2
                moved = True
        if B and B[0][5] < y0:
            B[0][5] = y0
            moved = True
        if B and B[-1][5] + B[-1][3] > y1:
            B[-1][5] = y1 - B[-1][3]
            moved = True
        if not moved:
            break
    for nl, sl, tgt, h, w, top in B:
        base = top + size * .93
        S.label(x, base, nl, sl or None, anchor='start' if side == 'left' else 'end', size=size, sub_size=sub_size)
        w1 = szer(nl[0], size, 650)
        lx = x + w1 + 4 if side == 'left' else x - w1 - 4
        ly = base - size * .34
        ex = max(lx + 2, min(lx + elbow, tgt[0] - 2)) if side == 'left' else min(lx - 2, max(lx - elbow, tgt[0] + 2))
        S.leader([(lx, ly), (ex, ly), tgt] if abs(ly - tgt[1]) > 1.5 else [(lx, ly), tgt])
    return B


def organ(S, d, fill='soft', cien='musc', name='o', lx=.32, ly=.24, r=.85, moc=.55, kontur=2.0, blysk=None, cien_rzut=True, drugi=None):
    """Bryła narządu: cień rzucony, podkład, światło z lewej-góry (gradient radialny w kolorze `cien`), kontur, opcjonalny błysk.
    d – ścieżka zamknięta; blysk – ścieżka otwarta (linia światła); drugi – drugi odcień podkładu."""
    if cien_rzut:
        S.path(d, fill='cc', fop=.09, attrs='transform="translate(2.2 3)"')
    S.path(d, fill='bg')
    S.path(d, fill=fill)
    g = S.radgrad(name + '-g', lx, ly, r, [(0, cien, 0), (.45, cien, moc * .35), (1, cien, moc)])
    S.path(d, fill=g)
    if drugi:
        S.path(d, fill=drugi, fop=.18)
    # ciemniejszy brzeg po stronie cienia
    S.add('<g %s>' % S.clip(name + '-c', d))
    S.path(d, stroke='cc', sw=7, sop=.07, attrs='transform="translate(-1.8 -2.2)"')
    S.path(d, stroke='bg', sw=3.2, sop=.45, attrs='transform="translate(2.2 2.4)"')
    S.eg()
    if blysk:
        S.path(blysk, stroke='bg', sw=3, sop=.6)
    if kontur:
        S.path(d, stroke='cc', sw=kontur)


def naczynie(S, pts, w0, w1=None, kolor='art', obrys=True, swiatlo=True):
    """Naczynie albo przewód jako rurka 3D: obrys, kolor, pasek światła. pts – punkty osi (rzadkie), od pnia ku obwodowi."""
    c = cr_pts(pts, 14)
    w1 = w0 if w1 is None else w1
    if obrys:
        d, _, _ = tube(c, w0 + 1.7, w1 + 1.5)
        S.path(d, fill='cc', op=.9)
        S.circle(c[-1][0], c[-1][1], (w1 + 1.5) / 2, fill='cc', op=.9)
    d, _, _ = tube(c, w0, w1)
    S.path(d, fill=kolor)
    S.circle(c[-1][0], c[-1][1], w1 / 2, fill=kolor)
    if swiatlo and w0 > 2.6:
        hl = offset_poly(c, w0 * .18)
        S.path(smooth(hl[::4] + [hl[-1]]), stroke='bg', sw=max(.7, w0 * .2), sop=.45)
    return c


def przekroj_naczynia(S, x, y, r, kolor='art', sciana=None):
    """Naczynie w przekroju poprzecznym (ściana + światło)."""
    S.circle(x, y, r, fill=kolor, stroke='cc', sw=1.1)
    S.circle(x, y, r * (.52 if kolor == 'art' else .68), fill='bg', fop=.55)
    S.circle(x - r * .3, y - r * .3, r * .16, fill='bg', fop=.8)


def w_srodku(S, d, name):
    """Otwiera grupę przyciętą do kształtu d (tekstury, cienie); zamknij S.eg()."""
    S.add('<g %s>' % S.clip(name, d))


def kreski(S, poly, kat, odstep=4, sw=.9, kolor='cc', op=.28, falowanie=.8, seed=1):
    """Prążkowanie (włókna mięśniowe) wewnątrz wielokąta shapely, pod kątem `kat` stopni."""
    rnd = _random.Random(seed)
    minx, miny, maxx, maxy = poly.bounds
    cx, cy = (minx + maxx) / 2, (miny + maxy) / 2
    R = math.hypot(maxx - minx, maxy - miny) / 2 + 4
    a = math.radians(kat)
    ux, uy, nx, ny = math.cos(a), math.sin(a), -math.sin(a), math.cos(a)
    D = []
    s = -R
    while s < R:
        ln = LineString([(cx + nx * s - ux * R, cy + ny * s - uy * R), (cx + nx * s + ux * R, cy + ny * s + uy * R)]).intersection(poly)
        for g in (ln.geoms if hasattr(ln, 'geoms') else [ln]):
            if g.is_empty or g.length < 4:
                continue
            (x0, y0), (x1, y1) = g.coords[0], g.coords[-1]
            k = rnd.uniform(.04, .16)
            x0, y0, x1, y1 = x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, x1 - (x1 - x0) * rnd.uniform(.04, .16), y1 - (y1 - y0) * rnd.uniform(.04, .16)
            w = rnd.uniform(-falowanie, falowanie)
            D.append('M%s %sQ%s %s %s %s' % (f(x0), f(y0), f((x0 + x1) / 2 + nx * w), f((y0 + y1) / 2 + ny * w), f(x1), f(y1)))
        s += odstep * rnd.uniform(.8, 1.2)
    if D:
        S.path(''.join(D), stroke=kolor, sw=sw, sop=op)


def zraziki(S, poly, n=40, r=6, kolor='cc', op=.3, seed=2, sw=.9):
    """Faktura gruczołu: małe łuki-zraziki rozsiane w wielokącie shapely."""
    rnd = _random.Random(seed)
    minx, miny, maxx, maxy = poly.bounds
    D, P_ = [], []
    tries = 0
    while len(P_) < n and tries < n * 60:
        tries += 1
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if not poly.contains(Point(x, y).buffer(r * .8)) or any(math.hypot(x - a, y - b) < r * 1.55 for a, b in P_):
            continue
        P_.append((x, y))
        a0 = rnd.uniform(0, 360)
        a = math.radians(a0)
        b = math.radians(a0 + rnd.uniform(120, 200))
        D.append('M%s %sA%s %s 0 0 1 %s %s' % (f(x + r * .7 * math.cos(a)), f(y + r * .7 * math.sin(a)), f(r * .7), f(r * .7), f(x + r * .7 * math.cos(b)), f(y + r * .7 * math.sin(b))))
    if D:
        S.path(''.join(D), stroke=kolor, sw=sw, sop=op)


def kropki(S, poly, n=60, r=.9, kolor='cc', op=.3, seed=3):
    """Delikatne kropkowanie (kora, tkanka, chrząstka)."""
    rnd = _random.Random(seed)
    minx, miny, maxx, maxy = poly.bounds
    k = 0
    D = []
    for _ in range(n * 40):
        if k >= n:
            break
        x, y = rnd.uniform(minx, maxx), rnd.uniform(miny, maxy)
        if poly.contains(Point(x, y)):
            q = r * rnd.uniform(.6, 1.2)
            D.append('M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0' % (f(x - q), f(y), f(q), f(q), f(2 * q), f(q), f(q), f(2 * q)))
            k += 1
    if D:
        S.path(''.join(D), fill=kolor, fop=op)


def legenda(S, y, items, cols=2, x0=14, wcol=None, lh=16, num=True):
    """Legenda numerów pod rysunkiem. items: [(nr, nazwa, dopisek|None, kolor|None)]. Zwraca y pod legendą."""
    wcol = wcol or (380 - 2 * x0) / cols
    per = (len(items) + cols - 1) // cols
    ymax = y
    for c in range(cols):
        yy = y
        for nr, nm, sub, kol in items[c * per:(c + 1) * per]:
            x = x0 + c * wcol
            S.num(x + 7.6, yy, nr, fill=kol or 'bg')
            nl = lamana(nm, wcol - 24, 12.5, 650)
            sl = lamana(sub, wcol - 24, 11.5, 500) if sub else []
            S.label(x + 20, yy + 4.3, nl, sl or None)
            yy += len(nl) * 15 + len(sl) * 13.8 + (lh - 15)+ 3
        ymax = max(ymax, yy)
    return ymax


def poly(pts, closed=True, n=10):
    """Wielokąt shapely z punktów kontrolnych (gładka krzywa) – do tekstur i przycinania."""
    return Polygon(cr_pts(pts, n, closed)).buffer(0)


def zapisz(S):
    """Zapis do katalogu rycin strony."""
    S.save(_os.path.join(OUT, S.fid + '.svg'))
    print(S.fid, 'zapisana, wysokość', S.h)
