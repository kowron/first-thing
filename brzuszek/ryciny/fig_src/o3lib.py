# Wspólne narzędzia rycin partii O3 (przelyk-zwezenia, czcze-krete, katnica-zastawka, otrzewna-polozenie).
import json, math, os, random, subprocess
from shapely.geometry import Polygon, MultiPolygon, LineString, MultiLineString, Point, box, GeometryCollection
from shapely.ops import unary_union
from shapely import affinity

HERE = os.path.dirname(os.path.abspath(__file__))
BRZ = os.path.abspath(os.path.join(HERE, '..', '..'))
FIGDIR = os.path.join(BRZ, 'data', 'notatka', 'fig')

V = {  # kolory (zmienne z wartością zapasową)
    'art': 'var(--fig-art,#b5443a)', 'ven': 'var(--fig-ven,#3f6c9c)', 'mix': 'var(--fig-mix,#8a5a8c)',
    'oth': 'var(--fig-oth,#6f7f4f)', 'soft': 'var(--fig-soft,#f0e2d6)', 'soft2': 'var(--fig-soft2,#dfe9d2)',
    'soft3': 'var(--fig-soft3,#f6e3b4)', 'soft4': 'var(--fig-soft4,#e3dcef)', 'musc': 'var(--fig-musc,#c9705f)',
    'bone': 'var(--fig-bone,#e9dfc8)', 'grn': 'var(--fig-grn,#4e8f3a)', 'yel': 'var(--fig-yel,#a87f0c)',
    'teal': 'var(--fig-teal,#1f8a86)', 'hi': 'var(--fig-hi,#f4d35e)', 'bg': 'var(--fig-bg,#fdfbf2)',
    'cc': 'currentColor', 'none': 'none'}

NAME = 'font-size:12.5px;font-weight:650'
NOTE = 'font-size:11.5px;font-weight:500;opacity:.8'
HALO = 'paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:3;stroke-linejoin:round'

_mcache = {}


def measure(items):
    """items: [(tekst, rozmiar, grubość)] -> szerokości (czcionka strony)."""
    need = [it for it in items if tuple(it) not in _mcache]
    if need:
        r = subprocess.run(['node', os.path.join(HERE, 'o3_measure.js')], input=json.dumps(need), capture_output=True,
                           text=True, cwd=BRZ)
        for it, w in zip(need, json.loads(r.stdout)):
            _mcache[tuple(it)] = w
    return [_mcache[tuple(it)] for it in items]


def tw(t, fs=12.5, fw=650):
    return measure([(t, fs, fw)])[0]


def f(v):
    s = ('%.1f' % v)
    if s.endswith('.0'):
        s = s[:-2]
    if s == '-0':
        s = '0'
    return s


# ---------- krzywe ----------
def cr_bez(P, closed=True, k=1.0):
    """Catmull-Rom przez punkty P -> lista segmentów Béziera [(p1,c1,c2,p2)]."""
    n = len(P)
    segs = []
    rng = range(n) if closed else range(n - 1)
    for i in rng:
        p0 = P[(i - 1) % n] if closed else P[max(i - 1, 0)]
        p1 = P[i]
        p2 = P[(i + 1) % n] if closed else P[i + 1]
        p3 = P[(i + 2) % n] if closed else P[min(i + 2, n - 1)]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k)
        segs.append((p1, c1, c2, p2))
    return segs


def bez_d(segs, closed=True):
    d = 'M%s %s' % (f(segs[0][0][0]), f(segs[0][0][1]))
    for p1, c1, c2, p2 in segs:
        d += 'C%s %s %s %s %s %s' % (f(c1[0]), f(c1[1]), f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    return d + ('Z' if closed else '')


def bez_pts(segs, n=20):
    out = []
    for p1, c1, c2, p2 in segs:
        for j in range(n):
            t = j / n
            a = (1 - t) ** 3
            b = 3 * (1 - t) ** 2 * t
            c = 3 * (1 - t) * t * t
            d = t ** 3
            out.append((a * p1[0] + b * c1[0] + c * c2[0] + d * p2[0], a * p1[1] + b * c1[1] + c * c2[1] + d * p2[1]))
    out.append(segs[-1][3])
    return out


def smooth(P, closed=True, n=20, k=1.0):
    return bez_pts(cr_bez(P, closed, k), n)


def cr_d(P, closed=True, k=1.0):
    return bez_d(cr_bez(P, closed, k), closed)


def cr_ds(P, closed=True):
    """jak cr_d (k=1), ale zwięźlej: po pierwszym odcinku polecenia S (Catmull-Rom jednostajny jest gładki C1)."""
    segs = cr_bez(P, closed, 1.0)
    p1, c1, c2, p2 = segs[0]
    d = 'M%s %sC%s %s %s %s %s %s' % (f(p1[0]), f(p1[1]), f(c1[0]), f(c1[1]), f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    for p1, c1, c2, p2 in segs[1:]:
        d += 'S%s %s %s %s' % (f(c2[0]), f(c2[1]), f(p2[0]), f(p2[1]))
    return d + ('Z' if closed else '')


def poly_d(coords, closed=True):
    c = list(coords)
    if closed and len(c) > 2 and c[0] == c[-1]:
        c = c[:-1]
    s = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in c)
    return s + ('Z' if closed else '')


def geom_d(g, tol=0.15):
    """shapely (Multi)Polygon / LineString -> d (uproszczone z tolerancją tol)."""
    if g is None or g.is_empty:
        return ''
    if tol:
        g = g.simplify(tol, preserve_topology=True)
        if g.is_empty:
            return ''
    if isinstance(g, (MultiPolygon, GeometryCollection)):
        return ''.join(geom_d(x, 0) for x in g.geoms)
    if isinstance(g, Polygon):
        d = poly_d(g.exterior.coords)
        for r in g.interiors:
            d += poly_d(r.coords)
        return d
    if isinstance(g, MultiLineString):
        return ''.join(geom_d(x, 0) for x in g.geoms)
    if isinstance(g, LineString):
        return poly_d(g.coords, closed=False)
    return ''


def P(pts):
    return Polygon(pts).buffer(0)


# ---------- elementy ----------
def path(d, fill='none', stroke='none', sw=None, extra='', op=None, fop=None, sop=None, cap=True, idattr=''):
    st = []
    st.append('fill:%s' % V.get(fill, fill))
    if stroke != 'none':
        st.append('stroke:%s' % V.get(stroke, stroke))
        if sw is not None:
            st.append('stroke-width:%s' % sw)
        if cap:
            st.append('stroke-linecap:round;stroke-linejoin:round')
    if op is not None:
        st.append('opacity:%s' % op)
    if fop is not None:
        st.append('fill-opacity:%s' % fop)
    if sop is not None:
        st.append('stroke-opacity:%s' % sop)
    if extra:
        st.append(extra)
    return '<path%s d="%s" style="%s"/>' % ((' id="%s"' % idattr) if idattr else '', d, ';'.join(st))


def circle(x, y, r, fill='none', stroke='none', sw=None, extra='', op=None):
    st = ['fill:%s' % V.get(fill, fill)]
    if stroke != 'none':
        st.append('stroke:%s' % V.get(stroke, stroke))
        if sw is not None:
            st.append('stroke-width:%s' % sw)
    if op is not None:
        st.append('opacity:%s' % op)
    if extra:
        st.append(extra)
    return '<circle cx="%s" cy="%s" r="%s" style="%s"/>' % (f(x), f(y), f(r), ';'.join(st))


def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def text(x, y, lines, anchor='start', style=NAME, halo=False, lh=None, extra=''):
    """lines: str albo lista; każdy wiersz może być str albo (str, style)."""
    if isinstance(lines, str):
        lines = [lines]
    st = style + (';' + HALO if halo else '') + (';' + extra if extra else '')
    if 'font-size:' in style:
        fs = float(style.split('font-size:')[1].split('px')[0])
    else:
        fs = 12.5
    lh = lh or fs * 1.18
    out = '<text x="%s" y="%s" text-anchor="%s" style="fill:currentColor;%s">' % (f(x), f(y), anchor, st)
    for i, ln in enumerate(lines):
        if isinstance(ln, tuple):
            s, lst = ln
            out += '<tspan x="%s" dy="%s" style="%s">%s</tspan>' % (f(x), '0' if i == 0 else f(lh), lst, esc(s))
        else:
            out += '<tspan x="%s" dy="%s">%s</tspan>' % (f(x), '0' if i == 0 else f(lh), esc(ln))
    return out + '</text>'


def leader(pts, dot=True, sw=1.1, op=None, color='cc'):
    d = 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in pts)
    s = path(d, stroke=color, sw=sw, op=op)
    if dot:
        s += circle(pts[-1][0], pts[-1][1], 2, fill=color, op=op)
    return s


def svg(fid, h, title, body, defs=''):
    out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 %s">\n<title>%s</title>\n' % (f(h), esc(title))
    if defs:
        out += '<defs>' + defs + '</defs>\n'
    out += body + '\n</svg>\n'
    return out


def write(fid, s):
    p = os.path.join(FIGDIR, fid + '.svg')
    with open(p, 'w', encoding='utf-8') as fh:
        fh.write(s)
    return p


def arrow_marker(mid, color, size=1.0):
    """grot strzałki; kolor jako zmienna."""
    return ('<marker id="%s" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="%s" markerHeight="%s" orient="auto-start-reverse" markerUnits="strokeWidth">'
            '<path d="M1 1.2L8.6 5L1 8.8Q2.6 5 1 1.2Z" style="fill:%s"/></marker>') % (mid, f(3.6 * size), f(3.6 * size), V.get(color, color))


def lin_grad(gid, stops, x1=0, y1=0, x2=1, y2=0, units='objectBoundingBox'):
    s = '<linearGradient id="%s" x1="%s" y1="%s" x2="%s" y2="%s" gradientUnits="%s">' % (gid, x1, y1, x2, y2, units)
    for off, col, op in stops:
        s += '<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (off, V.get(col, col), op)
    return s + '</linearGradient>'


def rad_grad(gid, stops, cx=.5, cy=.5, r=.5, fx=None, fy=None):
    s = '<radialGradient id="%s" cx="%s" cy="%s" r="%s"%s%s>' % (gid, cx, cy, r, (' fx="%s"' % fx) if fx is not None else '',
                                                               (' fy="%s"' % fy) if fy is not None else '')
    for off, col, op in stops:
        s += '<stop offset="%s" style="stop-color:%s;stop-opacity:%s"/>' % (off, V.get(col, col), op)
    return s + '</radialGradient>'


def bracket_v(x, y0, y1, side='right', w=6):
    """klamra pionowa; side='right' – ząbek wskazuje w prawo (od rysunku do napisu)."""
    s = 1 if side == 'right' else -1
    ym = (y0 + y1) / 2
    d = 'M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sQ%s %s %s %sL%s %sQ%s %s %s %s' % (
        f(x - s * w * .5), f(y0), f(x), f(y0), f(x), f(y0 + 4), f(x), f(ym - 4), f(x), f(ym), f(x + s * w * .6), f(ym),
        f(x), f(ym), f(x), f(ym + 4), f(x), f(y1 - 4), f(x), f(y1), f(x - s * w * .5), f(y1))
    return d


# ---------- dodatki O3 ----------
def resample(pts, step=1.5):
    """równomierne próbkowanie łamanej."""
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
        a = pts[max(i - 1, 0)]
        b = pts[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        out.append((-dy / l, dx / l))
    return out


def tube(center, wfun, step=1.5, sides=False):
    """center: punkty osi (już wygładzone); wfun(s, t) -> szerokość (s – długość od początku, t – 0..1).
    -> Polygon (i opcjonalnie listy brzegów: lewy, prawy)."""
    pts = resample(center, step)
    S = arclen(pts)
    tot = S[-1]
    N = normals(pts)
    left, right = [], []
    for p, s, nn in zip(pts, S, N):
        w = wfun(s, s / tot) / 2.0
        left.append((p[0] + nn[0] * w, p[1] + nn[1] * w))
        right.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    poly = Polygon(left + right[::-1]).buffer(0)
    if sides:
        return poly, left, right
    return poly


def point_at(center, s_target):
    pts = resample(center, 0.5)
    S = arclen(pts)
    for p, s in zip(pts, S):
        if s >= s_target:
            return p
    return pts[-1]


def bump(s, s0, width, depth):
    """gładkie wgłębienie (cos^2) o środku s0."""
    d = abs(s - s0)
    if d >= width:
        return 0.0
    return depth * math.cos(d / width * math.pi / 2) ** 2


def badge(x, y, num, r=8.2, fill='cc', tcol='bg'):
    s = circle(x, y, r + 1.6, fill='bg')
    s += circle(x, y, r, fill=fill)
    s += '<text x="%s" y="%s" text-anchor="middle" style="fill:%s;font-size:12px;font-weight:750">%s</text>' % (
        f(x), f(y + 4.2), V.get(tcol, tcol), num)
    return s


def dpath(pts, closed=False):
    return 'M' + 'L'.join('%s %s' % (f(x), f(y)) for x, y in pts) + ('Z' if closed else '')
