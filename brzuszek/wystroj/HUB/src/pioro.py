# pioro.py – narzędzia rysownika: gładkie krzywe, kreska o zmiennej grubości, cień-sierp, kropkowanie (stippling), zwięzły zapis ścieżek
import math, random, re
import numpy as np
from shapely.geometry import Polygon, MultiPolygon, LineString, MultiLineString, Point, box, GeometryCollection
from shapely.ops import unary_union
from shapely import affinity
from shapely.prepared import prep

# ---------- liczby i zapis ----------
def num(v, d=1):
    s = f'{round(v, d):.{d}f}'
    if '.' in s: s = s.rstrip('0').rstrip('.')
    if s in ('-0', ''): s = '0'
    if s.startswith('0.'): s = s[1:]
    elif s.startswith('-0.'): s = '-' + s[2:]
    return s

def join(nums):
    out = ''
    for s in nums:
        if out and not s.startswith('-') and not (s.startswith('.') and '.' in out.split(' ')[-1].split('-')[-1]):
            out += ' '
        out += s
    return out

class Seg(list):
    """Lista podścieżek; każda: dict(p0=(x,y), c=[(c1,c2,p),...] , closed=bool). Linia prosta: (None,None,p)."""

def _q(p, d): return (round(p[0], d), round(p[1], d))

def dump(subs, d=1):
    """Zwięzły zapis: współrzędne względne, liczone od zaokrąglonych pozycji (bez dryfu)."""
    o = []; cur = (0.0, 0.0); first = True; last = ''
    for s in subs:
        p0 = _q(s['p0'], d)
        if first:
            o.append('M' + join([num(p0[0], d), num(p0[1], d)])); first = False
        else:
            o.append('m' + join([num(p0[0]-cur[0], d), num(p0[1]-cur[1], d)]))
        cur = p0; last = 'm'; prev_c2 = None
        for c1, c2, p in s['c']:
            p = _q(p, d)
            if c1 is None:
                dx, dy = p[0]-cur[0], p[1]-cur[1]
                if abs(dx) < 1e-9 and abs(dy) < 1e-9: continue
                if abs(dy) < 1e-9: o.append('h' + num(dx, d)); last = 'h'
                elif abs(dx) < 1e-9: o.append('v' + num(dy, d)); last = 'v'
                else:
                    t = join([num(dx, d), num(dy, d)])
                    if last == 'l': o.append(t if t[0] == '-' else ' ' + t)
                    else: o.append('l' + t)
                    last = 'l'
                prev_c2 = None
            else:
                c1 = _q(c1, d); c2 = _q(c2, d)
                # skrót S, gdy uchwyt jest odbiciem poprzedniego
                if prev_c2 is not None and abs((2*cur[0]-prev_c2[0]) - c1[0]) < 10**-d*1.01 and abs((2*cur[1]-prev_c2[1]) - c1[1]) < 10**-d*1.01:
                    t = join([num(v, d) for v in (c2[0]-cur[0], c2[1]-cur[1], p[0]-cur[0], p[1]-cur[1])]); k = 's'
                else:
                    t = join([num(v, d) for v in (c1[0]-cur[0], c1[1]-cur[1], c2[0]-cur[0], c2[1]-cur[1], p[0]-cur[0], p[1]-cur[1])]); k = 'c'
                if last == k: o.append(t if t[0] == '-' else ' ' + t)
                else: o.append(k + t)
                last = k; prev_c2 = c2
            cur = p
        if s.get('closed'): o.append('z'); cur = p0; last = 'z'
    return ''.join(o)

# ---------- krzywe ----------
def pts(txt):
    """'10,20 30,40* 50,60' -> [(x,y)], [czy róg]"""
    P = []; C = []
    for t in txt.split():
        c = t.endswith('*')
        if c: t = t[:-1]
        x, y = t.split(',')
        P.append((float(x), float(y))); C.append(c)
    return P, C

def spline(P, corners=None, closed=True, k=1.0):
    """Catmull–Rom (dośrodkowy) -> Bézier; rogi zostają ostre."""
    if isinstance(P, str): P, corners = pts(P)
    P = [np.array(p, float) for p in P]; n = len(P)
    corners = corners or [False]*n
    def tang(i):
        if closed: a, b, c = P[(i-1) % n], P[i], P[(i+1) % n]
        else: a, b, c = P[max(i-1, 0)], P[i], P[min(i+1, n-1)]
        d1 = max(np.linalg.norm(b-a), 1e-6)**.5; d2 = max(np.linalg.norm(c-b), 1e-6)**.5
        if not closed and i == 0: return (c-b)/d2**2, (c-b)/d2**2
        if not closed and i == n-1: return (b-a)/d1**2, (b-a)/d1**2
        if corners[i]: return (b-a)/d1**2, (c-b)/d2**2
        m = ((b-a)/d1 * d2 + (c-b)/d2 * d1) / (d1+d2)  # pochodna wzgl. parametru dośrodkowego
        # sprowadzenie do jednostek długości na krok^2
        return m/d1, m/d2
    T = [tang(i) for i in range(n)]
    seg = []; rng = range(n if closed else n-1)
    for i in rng:
        j = (i+1) % n; a, b = P[i], P[j]; L = max(np.linalg.norm(b-a), 1e-6)
        ta = T[i][1]; tb = T[j][0]
        # długość uchwytów ~ 1/3 cięciwy, kierunek ze stycznej
        ua = ta/max(np.linalg.norm(ta), 1e-9); ub = tb/max(np.linalg.norm(tb), 1e-9)
        h = L/3*k
        if corners[i] and corners[j]: seg.append((None, None, tuple(b))); continue
        ca = a + ua*h if not corners[i] else a + (b-a)/3
        cb = b - ub*h if not corners[j] else b - (b-a)/3
        seg.append((tuple(ca), tuple(cb), tuple(b)))
    return [dict(p0=tuple(P[0]), c=seg, closed=closed)]

def flat(subs, step=1.0):
    """Podścieżki -> listy punktów (łamane)."""
    out = []
    for s in subs:
        cur = np.array(s['p0'], float); L = [tuple(cur)]
        for c1, c2, p in s['c']:
            p = np.array(p, float)
            if c1 is None:
                L.append(tuple(p))
            else:
                a, b = np.array(c1, float), np.array(c2, float)
                ln = np.linalg.norm(a-cur)+np.linalg.norm(b-a)+np.linalg.norm(p-b)
                m = max(2, int(ln/step))
                for i in range(1, m+1):
                    t = i/m; u = 1-t
                    L.append(tuple(u**3*cur + 3*u*u*t*a + 3*u*t*t*b + t**3*p))
            cur = p
        out.append(L)
    return out

def poly(src, step=.8, closed=True, k=1.0):
    """tekst punktów / podścieżki / łamana -> shapely Polygon (naprawiony)."""
    if isinstance(src, str): src = spline(src, closed=True, k=k)
    if isinstance(src, list) and src and isinstance(src[0], dict): src = flat(src, step)[0]
    g = Polygon(src)
    if not g.is_valid: g = g.buffer(0)
    return g

def line(src, step=.8, k=1.0):
    if isinstance(src, str): src = spline(src, closed=False, k=k)
    if isinstance(src, list) and src and isinstance(src[0], dict): src = flat(src, step)[0]
    return np.array(src, float)

def parse(d):
    """Zapis ścieżki SVG -> podścieżki (fontTools)."""
    from fontTools.svgLib.path import parse_path
    from fontTools.pens.recordingPen import RecordingPen
    pen = RecordingPen(); parse_path(d, pen)
    return from_pen(pen.value)

def from_pen(val, sx=1, sy=1, dx=0, dy=0):
    f = lambda p: (p[0]*sx+dx, p[1]*sy+dy)
    subs = []; s = None; cur = None
    for op, a in val:
        if op == 'moveTo': s = dict(p0=f(a[0]), c=[], closed=False); subs.append(s); cur = f(a[0])
        elif op == 'lineTo': s['c'].append((None, None, f(a[0]))); cur = f(a[0])
        elif op == 'curveTo': s['c'].append(tuple(f(p) for p in a)); cur = f(a[-1])
        elif op == 'qCurveTo':
            q = [f(p) for p in a]
            for i in range(len(q)-1):
                c = q[i]; e = q[i+1] if i == len(q)-2 else ((q[i][0]+q[i+1][0])/2, (q[i][1]+q[i+1][1])/2)
                c1 = (cur[0]+2/3*(c[0]-cur[0]), cur[1]+2/3*(c[1]-cur[1])); c2 = (e[0]+2/3*(c[0]-e[0]), e[1]+2/3*(c[1]-e[1]))
                s['c'].append((c1, c2, e)); cur = e
        elif op in ('closePath', 'endPath'): s['closed'] = op == 'closePath'
    return subs

# ---------- dopasowanie krzywych Béziera do łamanej (Schneider) ----------
def _bez(c, t):
    u = 1-t
    return (u**3)[:, None]*c[0] + (3*u*u*t)[:, None]*c[1] + (3*u*t*t)[:, None]*c[2] + (t**3)[:, None]*c[3]

def _fitc(P, t1, t2, err, out, depth=0):
    n = len(P)
    if n < 2: return
    if n == 2 or depth > 24:
        L = np.linalg.norm(P[-1]-P[0])/3
        out.append((P[0], P[0]+t1*L, P[-1]+t2*L, P[-1])); return
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]
    if d[-1] < 1e-9: return
    u = d/d[-1]
    for it in range(6):
        b0, b1, b2, b3 = (1-u)**3, 3*u*(1-u)**2, 3*u*u*(1-u), u**3
        A1 = b1[:, None]*t1; A2 = b2[:, None]*t2
        X = P - ((b0+b1)[:, None]*P[0] + (b2+b3)[:, None]*P[-1])
        c00 = (A1*A1).sum(); c01 = (A1*A2).sum(); c11 = (A2*A2).sum(); x0 = (A1*X).sum(); x1 = (A2*X).sum()
        det = c00*c11-c01*c01; L = np.linalg.norm(P[-1]-P[0])
        if abs(det) > 1e-9: a1 = (x0*c11-x1*c01)/det; a2 = (c00*x1-c01*x0)/det
        else: a1 = a2 = L/3
        if a1 < 1e-3*L or a2 < 1e-3*L or a1 > 4*L+1 or a2 > 4*L+1: a1 = a2 = L/3
        c = np.array([P[0], P[0]+t1*a1, P[-1]+t2*a2, P[-1]])
        Q = _bez(c, u); e = ((Q-P)**2).sum(1); i = int(e.argmax()); m = e[i]
        if m < err*err: out.append(tuple(c)); return
        if m > (err*err)*16: break
        # reparametryzacja Newtona
        d1 = 3*(((1-u)**2)[:, None]*(c[1]-c[0]) + (2*u*(1-u))[:, None]*(c[2]-c[1]) + (u*u)[:, None]*(c[3]-c[2]))
        d2 = 6*((1-u)[:, None]*(c[2]-2*c[1]+c[0]) + u[:, None]*(c[3]-2*c[2]+c[1]))
        nu = ((Q-P)*d1).sum(1); de = (d1*d1).sum(1)+((Q-P)*d2).sum(1)
        u = np.clip(np.where(np.abs(de) > 1e-9, u-nu/np.where(np.abs(de) > 1e-9, de, 1), u), 0, 1)
        u = np.maximum.accumulate(u); u[0] = 0; u[-1] = 1
    i = min(max(i, 1), n-2)
    a, b = max(i-2, 0), min(i+2, n-1)
    tc = P[a]-P[b]; l = np.linalg.norm(tc); tc = tc/l if l > 1e-9 else t1
    _fitc(P[:i+1], t1, tc, err, out, depth+1); _fitc(P[i:], -tc, t2, err, out, depth+1)

def fit(ring, err=.35, corner=50, closed=True, win=2.2):
    """Łamana -> gładkie podścieżki z wykrywaniem rogów (kąt w stopniach, mierzony na oknie win)."""
    P = np.array(ring, float)
    if closed and np.allclose(P[0], P[-1]): P = P[:-1]
    keep = [0]
    for i in range(1, len(P)):
        if np.linalg.norm(P[i]-P[keep[-1]]) > .12: keep.append(i)
    P = P[keep]; n = len(P)
    if n < 3: return []
    # równe próbkowanie
    Q = np.vstack([P, P[:1]]) if closed else P
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(Q, axis=0), axis=1))]
    N = max(8, int(d[-1]/.7)); s = np.linspace(0, d[-1], N+1)
    R = np.c_[np.interp(s, d, Q[:, 0]), np.interp(s, d, Q[:, 1])]
    if closed: R = R[:-1]
    n = len(R); st = max(1, int(win/(d[-1]/N)))
    cor = []
    for i in range(n):
        if not closed and (i < st or i >= n-st): continue
        a = R[(i-st) % n]-R[i]; b = R[(i+st) % n]-R[i]
        la, lb = np.linalg.norm(a), np.linalg.norm(b)
        if la < 1e-6 or lb < 1e-6: continue
        ang = 180-math.degrees(math.acos(np.clip((a@b)/(la*lb), -1, 1)))
        cor.append((ang, i))
    good = []
    for ang, i in sorted(cor, reverse=True):
        if ang < corner: break
        if all(min(abs(i-j), n-abs(i-j)) > st for j in good): good.append(i)
    good.sort()
    def tan(A, i, dirn):
        j = min(max(i+dirn*2, 0), len(A)-1); v = A[j]-A[i]; l = np.linalg.norm(v)
        return v/l if l > 1e-9 else np.array([1., 0.])
    segs = []
    if closed:
        if not good: good = [0]; loop = True
        else: loop = False
        start = good[0]; R = np.roll(R, -start, axis=0); idx = [g-start for g in good]+[n]; R = np.vstack([R, R[:1]])
        for a, b in zip(idx[:-1], idx[1:]):
            S = R[a:b+1]
            if len(S) < 2: continue
            if loop:
                v = R[1]-R[-2]; v = v/max(np.linalg.norm(v), 1e-9); t1, t2 = v, -v
            else: t1, t2 = tan(S, 0, 1), tan(S, len(S)-1, -1)
            _fitc(S, t1, t2, err, segs)
    else:
        idx = [0]+good+[n-1]
        for a, b in zip(idx[:-1], idx[1:]):
            S = R[a:b+1]
            if len(S) < 2: continue
            _fitc(S, tan(S, 0, 1), tan(S, len(S)-1, -1), err, segs)
    if not segs: return []
    c = []
    for p0, c1, c2, p in segs:
        # prawie prosta -> linia
        L = np.linalg.norm(p-p0)
        if L > 1e-6:
            nrm = np.array([-(p-p0)[1], (p-p0)[0]])/L
            if abs((c1-p0)@nrm) < .06 and abs((c2-p0)@nrm) < .06: c.append((None, None, tuple(p))); continue
        c.append((tuple(c1), tuple(c2), tuple(p)))
    return [dict(p0=tuple(segs[0][0]), c=c, closed=closed)]

def polys(g):
    if g is None or g.is_empty: return []
    if isinstance(g, Polygon): return [g]
    if isinstance(g, (MultiPolygon, GeometryCollection)): return [q for h in g.geoms for q in polys(h)]
    return []

def dgeom(g, err=.35, corner=50, d=1, amin=.6, win=2.2):
    """shapely -> zwięzła ścieżka (gładka)."""
    subs = []
    for q in polys(g):
        if q.area < amin: continue
        subs += fit(q.exterior.coords, err, corner, win=win)
        for h in q.interiors:
            if Polygon(h).area >= amin: subs += fit(h.coords, err, corner, win=win)
    return dump(subs, d) if subs else ''

def dl(L, err=.3, d=1, corner=70):
    return dump(fit(L, err, corner, closed=False), d)

# ---------- kreska i cień ----------
def normals(L):
    L = np.array(L, float); t = np.gradient(L, axis=0); l = np.linalg.norm(t, axis=1); l[l < 1e-9] = 1; t = t/l[:, None]
    return np.c_[-t[:, 1], t[:, 0]]

def resample(L, n):
    L = np.array(L, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L, axis=0), axis=1))]
    s = np.linspace(0, d[-1], n)
    return np.c_[np.interp(s, d, L[:, 0]), np.interp(s, d, L[:, 1])]

def ribbon(L, w, n=None, cap=True):
    """Kreska o zmiennej grubości: w(t) -> pełna szerokość."""
    L = np.array(L, float); d = np.linalg.norm(np.diff(L, axis=0), axis=1).sum()
    n = n or max(6, int(d/1.2)); R = resample(L, n); N = normals(R); t = np.linspace(0, 1, n)
    W = np.array([w(x) if callable(w) else w for x in t])/2
    a = R+N*W[:, None]; b = R-N*W[:, None]
    g = Polygon(np.vstack([a, b[::-1]]))
    if not g.is_valid:
        g = unary_union([Polygon([a[i], a[i+1], b[i+1], b[i]]).buffer(.02) for i in range(n-1)])
    if cap:
        for p, r in ((R[0], W[0]), (R[-1], W[-1])):
            if r > .15: g = g.union(Point(p).buffer(r))
    return g

def taper(w, a=.0, b=.0, pw=.8):
    """Grubość kreski jak pod naciskiem pióra: cienko – grubo – cienko."""
    return lambda t: max(.05, w*(a+(1-a)*min(1, (math.sin(math.pi*min(max(t, 0), 1))**pw))) if b == 0 else w*(a+(b-a)*t))

def crescent(g, dx, dy, inset=0, soft=.8):
    """Sierp cienia: kształt minus ten sam kształt przesunięty w stronę światła."""
    h = g.buffer(-inset) if inset else g
    s = h.difference(affinity.translate(h, dx, dy))
    return s.buffer(-soft/2).buffer(soft/2) if soft else s

def tr(g, dx=0, dy=0, rot=0, sc=1, o=(0, 0), sx=None, sy=None):
    g = affinity.scale(g, sx if sx is not None else sc, sy if sy is not None else sc, origin=o) if (sc != 1 or sx is not None or sy is not None) else g
    if rot: g = affinity.rotate(g, rot, origin=o)
    return affinity.translate(g, dx, dy)

# ---------- kropkowanie ----------
def stipple(g, dens, rmin=.9, rmax=4.0, seed=1, tries=30, cap=4000):
    """Kropki o zmiennym zagęszczeniu (Poisson). dens(x,y) 0..1."""
    rnd = random.Random(seed); out = []; cell = rmax
    grid = {}
    ps = [q for q in polys(g) if q.area > .5]
    for q in ps:
        pr = prep(q); x0, y0, x1, y1 = q.bounds
        n = int(min(cap*tries/6, q.area/(rmin*rmin)*tries/6))
        for _ in range(n):
            x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
            de = dens(x, y)
            if de <= .03 or rnd.random() > de**.5: continue
            if not pr.contains(Point(x, y)): continue
            r = rmin+(rmax-rmin)*(1-de)**1.6
            ci, cj = int(x//cell), int(y//cell); ok = True
            for i in range(ci-1, ci+2):
                for j in range(cj-1, cj+2):
                    for (a, b, c) in grid.get((i, j), ()):
                        if (a-x)**2+(b-y)**2 < (min(r, c))**2: ok = False; break
                    if not ok: break
                if not ok: break
            if ok:
                grid.setdefault((ci, cj), []).append((x, y, r)); out.append((x, y))
                if len(out) >= cap: return out
    return out

def ddots(P, d=1):
    """Kropki jako jedna ścieżka (stroke-linecap:round)."""
    if not P: return ''
    P = sorted(P, key=lambda p: (int(p[1]//6), p[0] if int(p[1]//6) % 2 == 0 else -p[0]))
    o = []; cur = None
    for p in P:
        q = _q(p, d)
        if cur is None: o.append('M'+join([num(q[0], d), num(q[1], d)]))
        else: o.append('m'+join([num(q[0]-cur[0]-.1, d), num(q[1]-cur[1], d)]))
        o.append('h.1'); cur = q
    return ''.join(o)

# ---------- znaczniki ----------
def el(d, fill, extra=''):
    return f'<path d="{d}" fill="{fill}"{(" "+extra) if extra else ""}/>' if d else ''

def dots(P, color, w=.9, op=None):
    d = ddots(P)
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{num(w,2)}" stroke-linecap="round"{(f" opacity=\"{num(op,2)}\"" if op else "")}/>' if d else ''

def lin(id, x1, y1, x2, y2, stops, units=True):
    s = ''.join(f'<stop offset="{num(o,2)}" stop-color="{c}"{(f" stop-opacity=\"{num(a[0],2)}\"" if a else "")}/>' for o, c, *a in stops)
    u = ' gradientUnits="userSpaceOnUse"' if units else ''
    return f'<linearGradient id="{id}"{u} x1="{num(x1,2)}" y1="{num(y1,2)}" x2="{num(x2,2)}" y2="{num(y2,2)}">{s}</linearGradient>'

def rad(id, cx, cy, r, stops, fx=None, fy=None, tf=None, units=True):
    s = ''.join(f'<stop offset="{num(o,2)}" stop-color="{c}"{(f" stop-opacity=\"{num(a[0],2)}\"" if a else "")}/>' for o, c, *a in stops)
    u = ' gradientUnits="userSpaceOnUse"' if units else ''
    f = (f' fx="{num(fx,2)}" fy="{num(fy,2)}"' if fx is not None else '') + (f' gradientTransform="{tf}"' if tf else '')
    return f'<radialGradient id="{id}"{u} cx="{num(cx,2)}" cy="{num(cy,2)}" r="{num(r,2)}"{f}>{s}</radialGradient>'

# ---------- kolor ----------
def hx(c): c = c.lstrip('#'); c = ''.join(a*2 for a in c) if len(c) == 3 else c; return tuple(int(c[i:i+2], 16) for i in (0, 2, 4))
def mix(a, b, t):
    # mieszanie w przestrzeni liniowej – ładniejsze przejścia
    A = [(v/255)**2.2 for v in hx(a)]; B = [(v/255)**2.2 for v in hx(b)]
    return '#'+''.join(f'{round(255*((x*(1-t)+y*t)**(1/2.2))):02x}' for x, y in zip(A, B))

def noise1(seed, n=64):
    """Gładki szum 1D na [0,1)."""
    r = random.Random(seed); v = [r.random()*2-1 for _ in range(n)]
    def f(x):
        x = (x % 1)*n; i = int(x); t = x-i; t = t*t*(3-2*t)
        return v[i % n]*(1-t)+v[(i+1) % n]*t
    return f

def sm(a, b, x):
    t = min(max((x-a)/(b-a), 0), 1); return t*t*(3-2*t)

# ---------- rzeźbiarz: z jednego obrysu światło, cień własny, kropka i kontur (same <use>, bez nowych ścieżek) ----------
def relief(id, d, fill, v, shade, rim=None, hi='#fff', s=2.2, st=5.0, stip='kB', hw=1.6, hop=.9, rimw=1.1, sop=1, defs=None, pre='', post='', evenodd=False):
    """v – kierunek DO światła (dx, dy); s – szerokość cienia własnego, st – pas kropek, hw – grubość światła na krawędzi."""
    n = math.hypot(*v); vx, vy = v[0]/n, v[1]/n
    T = lambda k: f'transform="translate({num(vx*k, 2)} {num(vy*k, 2)})"'
    defs.append(f'<path id="{id}" d="{d}"/><clipPath id="{id}c"><use href="#{id}"/></clipPath>')
    r = ''
    if rim: r += f'<use href="#{id}" fill="{rim}" {T(-rimw)}/>'
    r += f'<use href="#{id}" fill="{shade}"/><g clip-path="url(#{id}c)">'
    if sop < 1: r += f'<use href="#{id}" fill="{fill}" opacity="{num(1-sop, 2)}"/>'
    r += f'<use href="#{id}" fill="{fill}" {T(s)}/>'
    if stip: r += f'<use href="#{id}" fill="url(#{stip})"/><use href="#{id}" fill="{fill}" {T(st)}/>'
    r += pre
    if hi: r += f'<use href="#{id}" fill="none" stroke="{hi}" stroke-width="{num(hw*2)}" opacity="{num(hop, 2)}" {T(-hw*.72)}/>'
    return r+post+'</g>'
