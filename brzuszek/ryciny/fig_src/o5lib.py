# Pomocniki do rycin partii O5 (kopia o4lib)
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
