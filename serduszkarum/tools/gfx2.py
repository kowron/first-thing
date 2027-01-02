#!/usr/bin/env python3
"""Ryciny Serduszkarum w stylu sztychu anatomicznego (SVG, deterministyczne).

  python3 gfx2.py OUTDIR [heart] [lungs] [aorta] [logo]      (bez nazw: wszystkie)

Zapisuje OUTDIR/hero-bazum.svg (serce), hero-lacina.svg (płuca), hero-wym.svg (aorta), logo.svg.

Jak to działa: każda bryła (Blob = wielokąt z polem wysokości, Tube = rura wzdłuż osi) trafia na wspólną
scenę w kolejności od tyłu do przodu. Scena liczy, kto jest właścicielem piksela (zasłanianie), i cień
rzucany przez bryły leżące wyżej. Potem każda bryła dostaje wypełnienie, kreskowanie o zmiennej grubości
(kreska grubieje w cieniu, w półtonie przechodzi w kropki), detale (naczynia, tłuszcz) i kontur pogrubiony
po stronie cienia. Współrzędne w SVG są w dziesiątych częściach jednostki, zapisane względnie (krótszy plik).

Kolory biorą się ze zmiennych strony: currentColor (tusz), --tis, --tis2, --tis-soft, --tis-deep, --surface,
--ink3. Atrybuty data-title / data-sub / data-legend na <svg> czyta szablon (podpis ryciny i legenda numerów).
"""
import math, random, sys, os
import numpy as np

INK = 'currentColor'
ACC = 'var(--tis,#b5443a)'; DEEP = 'var(--tis-deep,#8e2f26)'; SOFT = 'var(--tis-soft,#f7e6e0)'
SURF = 'var(--surface,#fffcf6)'
# barwy pochodne (definiowane raz na <svg style="…">)
PALETTE = {
    '--gA': f'color-mix(in srgb,{ACC} 30%,{SURF})',     # tętnice
    '--gA2': f'color-mix(in srgb,{ACC} 46%,{SURF})',    # tętnice, ciemniej (światło naczynia)
    '--gM': f'color-mix(in srgb,{ACC} 11%,{SURF})',     # mięsień jasny
    '--gM2': f'color-mix(in srgb,{ACC} 19%,{SURF})',    # mięsień ciemniejszy (przedsionki, uszka)
    '--gV': f'color-mix(in srgb,var(--ink3,#9a8d7f) 15%,{SURF})',   # żyły, tchawica
    '--gV2': f'color-mix(in srgb,var(--ink3,#9a8d7f) 34%,{SURF})',  # światło żył
    '--gF': f'color-mix(in srgb,#d9a441 20%,{SURF})',   # tłuszcz / chrząstka
}
ART, ART2, MUS, MUS2, VEN, VEN2, FAT = ('var(%s)' % k for k in PALETTE)

GS = 1.5                                   # krok siatki rastra (jednostki rysunku)
LV = np.array([-0.50, -0.62, 0.60]); LV = LV / np.linalg.norm(LV)   # kierunek do światła (lewa góra)
SHD = np.array([0.62, 0.78])               # kierunek cienia rzucanego na kartce


# ------------------------------------------------------------------ geometria
def cr(P, closed=True, n=12):
    """Catmull-Rom przez punkty kontrolne."""
    out = []; N = len(P)
    for i in (range(N) if closed else range(N - 1)):
        p0 = P[(i - 1) % N] if (closed or i > 0) else P[i]
        p1 = P[i]; p2 = P[(i + 1) % N]
        p3 = P[(i + 2) % N] if (closed or i + 2 < N) else P[i + 1]
        for k in range(n):
            t = k / n; t2 = t * t; t3 = t2 * t
            out.append(tuple(.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2
                                   + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3) for j in (0, 1)))
    if not closed: out.append(tuple(P[-1]))
    return out


def resample(pts, step, closed=False):
    P = list(pts) + ([pts[0]] if closed else []); out = [P[0]]; acc = 0.0
    for a, b in zip(P, P[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        if L < 1e-9: continue
        d = step - acc
        while d <= L:
            out.append((a[0] + (b[0] - a[0]) * d / L, a[1] + (b[1] - a[1]) * d / L)); d += step
        acc = (acc + L) % step
    if not closed and math.hypot(out[-1][0] - P[-1][0], out[-1][1] - P[-1][1]) > step * .3: out.append(tuple(P[-1]))
    return out


def rdp(pts, eps):
    """Douglas-Peucker (iteracyjnie)."""
    n = len(pts)
    if n < 3: return list(pts)
    keep = [False] * n; keep[0] = keep[-1] = True; st = [(0, n - 1)]
    while st:
        a, b = st.pop()
        if b - a < 2: continue
        ax, ay = pts[a][0], pts[a][1]; bx, by = pts[b][0], pts[b][1]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        md = -1; mi = -1
        for i in range(a + 1, b):
            d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L
            if d > md: md = d; mi = i
        if md > eps:
            keep[mi] = True; st.append((a, mi)); st.append((mi, b))
    return [p for p, k in zip(pts, keep) if k]


def chaikin(pts, it=2):
    for _ in range(it):
        if len(pts) < 3: break
        out = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            out.append((a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25)); out.append((a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75))
        out.append(pts[-1]); pts = out
    return pts


def _nums(a):
    s = ''
    for k, v in enumerate(a):
        t = str(v); s += t if (k == 0 or v < 0) else ' ' + t
    return s


def path10(runs, close=False, eps=.22):
    """lista łamanych -> atrybut d w dziesiątych częściach jednostki, zapis względny."""
    out = []
    for r in runs:
        if len(r) < 2: continue
        r = rdp(r, eps) if eps else r
        px, py = int(round(r[0][0] * 10)), int(round(r[0][1] * 10)); d = []
        for x, y in r[1:]:
            xi, yi = int(round(x * 10)), int(round(y * 10))
            if xi == px and yi == py: continue
            d += [xi - px, yi - py]; px, py = xi, yi
        if d: out.append('M' + _nums([int(round(r[0][0] * 10)), int(round(r[0][1] * 10))]) + 'l' + _nums(d) + ('z' if close else ''))
    return ''.join(out)


def W10(w): return ('%.1f' % (w * 10)).rstrip('0').rstrip('.')


def emit(runs, color=INK, op=.85, dots=None, eps=.22):
    """runs: {szerokość: [łamane]}; dots: łamane rysowane kropkami (półton)."""
    out = ''
    for w in sorted(runs):
        d = path10(runs[w], eps=eps)
        if d: out += f'<path d="{d}" stroke-width="{W10(w)}"/>'
    if dots:
        d = path10(dots, eps=eps)
        if d: out += f'<path d="{d}" stroke-width="5.5" stroke-dasharray="1 30"/>'
    if not out: return ''
    return f'<g stroke="{color}"' + (f' opacity="{op}"' if op < 1 else '') + f'>{out}</g>'


def wclass(dk, lo=.24, wmin=.3, wmax=1.7, q=.2):
    if dk < lo: return 0
    return max(q, round((wmin + (wmax - wmin) * ((dk - lo) / (1 - lo)) ** 1.2) / q) * q)


def add_run(runs, dots, samples, lo, lo2, wmin, wmax):
    """samples: [(x, y, dk | None)] wzdłuż jednej kreski -> odcinki o stałej klasie grubości (+ kropki w półtonie)."""
    cur = None; cw = None
    for x, y, dk in samples:
        if dk is None: w = None
        elif dk >= lo: w = wclass(dk, lo, wmin, wmax)
        elif lo2 is not None and dk >= lo2: w = -1
        else: w = None
        if w is None: cur = None; cw = None; continue
        if cur is not None and w == cw: cur.append((x, y))
        else:
            if cur is not None: cur.append((x, y))
            cur = [(x, y)]; cw = w
            (dots if w == -1 else runs.setdefault(w, [])).append(cur)


def raster(X, Y, pg):
    A = np.asarray(pg); B = np.roll(A, -1, 0); ins = np.zeros(X.shape, bool)
    for (x1, y1), (x2, y2) in zip(A, B):
        if y1 == y2: continue
        ins ^= ((y1 > Y) != (y2 > Y)) & (X < (x2 - x1) * (Y - y1) / (y2 - y1) + x1)
    return ins


def edist(X, Y, ins, pts):
    """odległość pikseli wnętrza od punktów (brzegu / łamanej)."""
    A = np.asarray(pts, dtype=np.float32); d = np.zeros(X.shape, np.float32); idx = np.argwhere(ins)
    for k in range(0, len(idx), 6000):
        ch = idx[k:k + 6000]; px = X[ch[:, 0], ch[:, 1]][:, None].astype(np.float32); py = Y[ch[:, 0], ch[:, 1]][:, None].astype(np.float32)
        d[ch[:, 0], ch[:, 1]] = np.sqrt(((px - A[:, 0][None]) ** 2 + (py - A[:, 1][None]) ** 2).min(1))
    return d


def groove(X, Y, ins, pts, depth, sigma, taper=True):
    """bruzda wzdłuż łamanej: zwraca obniżenie wysokości (px)."""
    P = resample(pts, 2.0); d = edist(X, Y, ins, P)
    g = depth * np.exp(-(d / sigma) ** 2)
    return g * ins


# ---------------------------------------------------------------------- scena
class Scene:
    def __init__(s, W, H, seed=3):
        s.W, s.H = W, H; s.nx = int(W / GS) + 2; s.ny = int(H / GS) + 2
        s.forms = []; s.rnd = random.Random(seed); s.top = []; s.owner = None; s.under = []

    def window(s, pts, pad=4):
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        j0 = max(0, int((min(xs) - pad) / GS)); j1 = min(s.nx, int((max(xs) + pad) / GS) + 2)
        i0 = max(0, int((min(ys) - pad) / GS)); i1 = min(s.ny, int((max(ys) + pad) / GS) + 2)
        X, Y = np.meshgrid(np.arange(j0, j1) * GS, np.arange(i0, i1) * GS)
        return (i0, i1, j0, j1), X, Y

    def add(s, f):
        f.idx = len(s.forms); s.forms.append(f); return f

    def ij(s, x, y):
        i = int(round(y / GS)); j = int(round(x / GS))
        return (i, j) if 0 <= i < s.ny and 0 <= j < s.nx else None

    def finish(s):
        own = np.full((s.ny, s.nx), -1, np.int16)
        for f in s.forms:
            i0, i1, j0, j1 = f.win; own[i0:i1, j0:j1][f.m] = f.idx
        s.owner = own
        # cień rzucany: od góry stosu w dół; bryły z tej samej grupy nie cieniują się nawzajem
        groups = {}
        for f in reversed(s.forms):
            i0, i1, j0, j1 = f.win; sh = np.zeros(f.m.shape, np.float32)
            for g, arr in groups.items():
                if g != f.group or g is None: sh = np.maximum(sh, arr[i0:i1, j0:j1])
            f.sh = sh * f.recv
            if f.cast > 0:
                full = np.zeros((s.ny, s.nx), np.float32); full[i0:i1, j0:j1][f.m] = 1
                S = np.zeros_like(full); L = f.castlen
                for t in range(1, int(L / GS) + 1):
                    dx = int(round(SHD[0] * t)); dy = int(round(SHD[1] * t))
                    sl = np.zeros_like(full); sl[dy:, dx:] = full[:s.ny - dy, :s.nx - dx]
                    S = np.maximum(S, sl * (1 - t * GS / L) ** 1.3)
                S *= f.cast * (1 - full)
                key = f.group if f.group is not None else ('_', f.idx)
                groups[key] = np.maximum(groups[key], S) if key in groups else S

    def svg(s, attrs=''):
        s.finish()
        body = ''.join(s.under)
        for f in s.forms: body += f.render(s)
        st = ';'.join(f'{k}:{v}' for k, v in PALETTE.items())
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s.W} {s.H}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" '
                f'style="{st}"{attrs}><g transform="scale(.1)">{body}</g>{"".join(s.top)}</svg>')


class Form:
    group = None; cast = 1.0; recv = 1.0; castlen = 16

    def vis(s, sc, x, y):
        q = sc.ij(x, y); return q is not None and sc.owner[q] == s.idx

    def dk(s, sc, x, y):
        """zaciemnienie w punkcie (z cieniem rzucanym) albo None, gdy punkt zasłonięty / poza bryłą."""
        q = sc.ij(x, y)
        if q is None or sc.owner[q] != s.idx: return None
        i = q[0] - s.win[0]; j = q[1] - s.win[2]
        return float(min(1.0, s.dark[i, j] + s.sh[i, j]))

    def shade(s, sc, x, y):
        q = sc.ij(x, y)
        if q is None or sc.owner[q] != s.idx: return None
        return float(s.sh[q[0] - s.win[0], q[1] - s.win[2]])


def outline_runs(sc, f, pts, closed, w0, w1, side=1):
    """kontur: grubszy tam, gdzie normalna zewnętrzna odwraca się od światła. side=+1: wnętrze po lewej ręce."""
    P = list(pts) + ([pts[0]] if closed else []); runs = {}; cur = None; cw = None
    for a, b in zip(P, P[1:]):
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy)
        if L < 1e-6: continue
        nx, ny = dy / L * side, -dx / L * side            # normalna zewnętrzna
        mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        if not f.vis(sc, mx - nx * 2.2, my - ny * 2.2): cur = None; cw = None; continue
        k = max(0.0, -(nx * LV[0] + ny * LV[1]) * 1.25)
        w = round((w0 + (w1 - w0) * min(1, k)) / .2) * .2
        if cur is not None and w == cw: cur.append(b)
        else:
            cur = [a, b]; cw = w; runs.setdefault(w, []).append(cur)
    return runs


class Blob(Form):
    def __init__(s, sc, pg, tint, D=40, base=.10, gain=1.25, ao=.25, aow=7, sculpt=None, extra=None, hatch=(), group=None, cast=1.0, recv=1.0,
                 sw=(1.1, 2.3), castlen=16, stroke=INK):
        s.pg = resample(pg, 2.2, True); s.tint = tint; s.group = group; s.cast = cast; s.recv = recv; s.sw = sw; s.castlen = castlen; s.stroke = stroke
        s.win, X, Y = sc.window(s.pg)
        ins = raster(X, Y, s.pg); d = edist(X, Y, ins, s.pg)
        h = np.sqrt(np.clip(1 - (1 - np.minimum(d, D) / D) ** 2, 0, 1)) * D * ins
        if sculpt is not None: h = np.maximum(h + sculpt(X, Y, ins, d), 0) * ins
        hy, hx = np.gradient(h, GS)
        nrm = np.sqrt(hx ** 2 + hy ** 2 + 1); lam = (-hx * LV[0] - hy * LV[1] + LV[2]) / nrm
        dark = base + gain * (LV[2] - lam) + ao * np.clip(1 - d / aow, 0, 1)
        if extra is not None: dark = dark + extra(X, Y)
        s.m = ins; s.d = d; s.hn = (h / D).astype(np.float32); s.dark = np.clip(dark, 0, 1).astype(np.float32); s.hatch = list(hatch); s.details = []
        s.X0 = s.win[2] * GS; s.Y0 = s.win[0] * GS
        sc.add(s)

    def inside(s, x, y):
        i = int(round((y - s.Y0) / GS)); j = int(round((x - s.X0) / GS))
        return 0 <= i < s.m.shape[0] and 0 <= j < s.m.shape[1] and bool(s.m[i, j])

    def edge(s, x, y):
        i = int(round((y - s.Y0) / GS)); j = int(round((x - s.X0) / GS))
        return float(s.d[i, j]) if 0 <= i < s.m.shape[0] and 0 <= j < s.m.shape[1] and s.m[i, j] else 0.0

    def h_at(s, x, y):
        i = int(round((y - s.Y0) / GS)); j = int(round((x - s.X0) / GS))
        return float(s.hn[i, j]) if 0 <= i < s.m.shape[0] and 0 <= j < s.m.shape[1] else 0.0

    def hatch_svg(s, sc, ang, sp=4.8, amp=12, ds=2.4, lo=.24, lo2=None, wmin=.3, wmax=1.7, only_above=None, color=INK, op=.85, jit=.08):
        a = math.radians(ang); u = (math.cos(a), math.sin(a)); v = (-u[1], u[0])
        ny, nx = s.m.shape; cx = s.X0 + nx * GS / 2; cy = s.Y0 + ny * GS / 2; R = math.hypot(nx, ny) * GS / 2 + abs(amp) + 4
        runs = {}; dots = []; o = -R + sc.rnd.uniform(0, sp)
        while o < R:
            sm = []; t = -R
            while t < R:
                qx = cx + u[0] * t + v[0] * o; qy = cy + u[1] * t + v[1] * o; dk = None; px = py = 0
                if s.inside(qx, qy):
                    h = s.h_at(qx, qy); px = qx + v[0] * amp * h; py = qy + v[1] * amp * h
                    dk = s.dk(sc, px, py)
                    if dk is not None and only_above is not None and dk <= only_above: dk = None
                sm.append((px, py, dk)); t += ds
            add_run(runs, dots, sm, lo, lo2, wmin, wmax)
            o += sp * sc.rnd.uniform(1 - jit, 1 + jit)
        return emit(runs, color, op, dots)

    def render(s, sc):
        d = path10([s.pg], close=True, eps=.3)
        o = f'<path d="{d}" fill="{s.tint}" stroke="none"/>'
        for hk in s.hatch: o += s.hatch_svg(sc, **hk)
        for fn in s.details: o += fn(sc)
        if s.sw: o += emit(outline_runs(sc, s, s.pg, True, s.sw[0], s.sw[1], side=s.orient()), s.stroke, 1)
        return o

    def orient(s):
        a = 0
        for p, q in zip(s.pg, s.pg[1:] + s.pg[:1]): a += p[0] * q[1] - q[0] * p[1]
        return 1 if a > 0 else -1


class Tube(Form):
    """rura wzdłuż osi; b0/b1 = wygięcie pierścieni (znak: w stronę końca 1 dodatni); widoczny przekrój na końcu, od którego pierścienie się odginają."""
    def __init__(s, sc, ctrl, r0, r1=None, tint=ART, color=INK, sp=4.4, end0='open', end1='open', b0=-.3, b1=None, lo=.2, group=None, cast=1.0, recv=1.0,
                 sw=(1.0, 2.1), rf=None, long=None, lumen=None, base=.08, gain=1.2, wmax=1.55, castlen=14, smooth=True, collars=()):
        C = resample(cr(ctrl, False, 16) if smooth and len(ctrl) > 2 else ctrl, 2.0); n = len(C)
        if r1 is None: r1 = r0
        if b1 is None: b1 = b0
        s.C = C; s.n = n; s.T = []; s.L = []; s.R = []
        for i, c in enumerate(C):
            a = C[max(0, i - 2)]; b = C[min(n - 1, i + 2)]; tl = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
            t = ((b[0] - a[0]) / tl, (b[1] - a[1]) / tl); nn = (-t[1], t[0]); f = i / (n - 1)
            r = rf(f) if rf else r0 + (r1 - r0) * f; bb = b0 + (b1 - b0) * f
            s.T.append((t, nn, r, bb)); s.L.append((c[0] + nn[0] * r, c[1] + nn[1] * r)); s.R.append((c[0] - nn[0] * r, c[1] - nn[1] * r))
        s.tint = tint; s.color = color; s.sp = sp; s.ends = (end0, end1); s.lo = lo; s.group = group; s.cast = cast; s.recv = recv; s.sw = sw
        s.long = long if long is not None else (max(r0, r1) >= 13); s.lumen = lumen or (ART2 if tint == ART else VEN2); s.base = base; s.gain = gain; s.wmax = wmax
        s.castlen = castlen; s.details = []; s.collars = collars
        cap0 = s.cap(0)[::-1] if end0 != 'open' else []; cap1 = s.cap(n - 1) if end1 != 'open' else []
        s.pg = s.L + cap1 + s.R[::-1] + cap0
        s.win, X, Y = sc.window(s.pg); s.m = raster(X, Y, s.pg); s.dark = np.zeros(s.m.shape, np.float32)
        sc.add(s)

    def ring(s, i, k=12, scale=1.0, off=0.0):
        c = s.C[i]; t, nn, r, bb = s.T[i]; out = []
        for j in range(-k, k + 1):
            u = j / k; z = math.sqrt(max(0, 1 - u * u))
            out.append((c[0] + nn[0] * r * u * scale + t[0] * (r * bb * z * scale + off), c[1] + nn[1] * r * u * scale + t[1] * (r * bb * z * scale + off)))
        return out

    def cap(s, i):
        kind = s.ends[0 if i == 0 else 1]; c = s.C[i]; t, nn, r, bb = s.T[i]; sg = -1 if i == 0 else 1
        if kind == 'round':
            return [(c[0] + nn[0] * r * math.cos(a) + t[0] * sg * r * .9 * math.sin(a), c[1] + nn[1] * r * math.cos(a) + t[1] * sg * r * .9 * math.sin(a)) for a in [math.pi * j / 14 for j in range(1, 14)]]
        if kind == 'cut' and (bb * sg) < 0:      # koniec zwrócony do widza: pełna elipsa przekroju
            return [(c[0] + nn[0] * r * math.cos(a) + t[0] * sg * r * abs(bb) * math.sin(a), c[1] + nn[1] * r * math.cos(a) + t[1] * sg * r * abs(bb) * math.sin(a)) for a in [math.pi * j / 14 for j in range(1, 14)]]
        return s.ring(i)[::-1][1:-1]             # łuk pierścienia

    def tube_dk(s, sc, i, u, x, y):
        t, nn, r, bb = s.T[i]; z = math.sqrt(max(0, 1 - u * u))
        sh = s.shade(sc, x, y)
        if sh is None: return None
        lam = nn[0] * u * LV[0] + nn[1] * u * LV[1] + z * LV[2]
        return max(0.0, min(1.0, s.base + s.gain * (LV[2] - lam) + .3 * max(0, abs(u) - .8) / .2 + sh))

    def render(s, sc):
        n = s.n; o = f'<path d="{path10([s.pg], close=True, eps=.25)}" fill="{s.tint}" stroke="none"/>'
        runs = {}; dots = []; step = max(1, int(round(s.sp / 2.0)))
        for i in range(step, n - 1, step):
            c = s.C[i]; t, nn, r, bb = s.T[i]; k = max(5, int(r * .75)); sm = []
            for j in range(-k, k + 1):
                u = j / k; z = math.sqrt(max(0, 1 - u * u)); ui = u * .93
                x = c[0] + nn[0] * r * u * .985 + t[0] * r * bb * z; y = c[1] + nn[1] * r * u * .985 + t[1] * r * bb * z
                xi = c[0] + nn[0] * r * ui + t[0] * r * bb * z; yi = c[1] + nn[1] * r * ui + t[1] * r * bb * z
                sm.append((x, y, s.tube_dk(sc, i, u, xi, yi)))
            add_run(runs, dots, sm, s.lo, s.lo - .07, .3, s.wmax)
        o += emit(runs, s.color, .85, dots)
        if s.long:                               # kreski podłużne po stronie cienia
            runs = {}; dots = []
            sgn = 1 if (s.T[n // 2][1][0] * LV[0] + s.T[n // 2][1][1] * LV[1]) < 0 else -1
            for uu in (.58, .72, .84, .93):
                sm = []; last = 0
                for i in range(0, n, 2):
                    c = s.C[i]; t, nn, r, bb = s.T[i]; sg = 1 if (nn[0] * LV[0] + nn[1] * LV[1]) < 0 else -1; u = uu * sg; z = math.sqrt(1 - u * u)
                    if sg != last and last: sm.append((0, 0, None))
                    last = sg
                    x = c[0] + nn[0] * r * u + t[0] * r * bb * z; y = c[1] + nn[1] * r * u + t[1] * r * bb * z
                    dk = s.tube_dk(sc, i, u * .97, x, y)
                    sm.append((x, y, None if dk is None or dk < .5 else dk))
                add_run(runs, dots, sm, .5, None, .3, 1.0)
            o += emit(runs, s.color, .6)
        for cl in s.collars: o += s.collar(sc, *cl)
        for fn in s.details: o += fn(sc)
        for side, P in ((1, s.L), (-1, s.R)):
            o += emit(outline_runs(sc, s, P, False, s.sw[0], s.sw[1], side=-side), s.color, 1)
        for i, kind in ((0, s.ends[0]), (n - 1, s.ends[1])):
            if kind == 'open': continue
            c = s.C[i]; t, nn, r, bb = s.T[i]; sg = -1 if i == 0 else 1
            if kind == 'cut' and bb * sg < 0:
                ang = math.degrees(math.atan2(nn[1], nn[0])); ry = r * abs(bb)
                o += (f'<g transform="translate({c[0]*10:.0f} {c[1]*10:.0f}) rotate({ang:.1f})" stroke="{s.color}"><ellipse rx="{r*10:.0f}" ry="{ry*10:.0f}" fill="{s.tint}" stroke-width="{W10(s.sw[0]+.3)}"/>'
                      f'<ellipse rx="{r*7.4:.0f}" ry="{ry*6.6:.0f}" cy="{-sg*ry*.6:.0f}" fill="{s.lumen}" stroke-width="9"/>'
                      f'<path d="M{-r*5.6:.0f} {-sg*ry*2.2:.0f}q{r*5.6:.0f} {sg*ry*5:.0f} {r*11.2:.0f} 0M{-r*3.6:.0f} {-sg*ry*4.6:.0f}q{r*3.6:.0f} {sg*ry*3:.0f} {r*7.2:.0f} 0" stroke-width="7" opacity=".55"/></g>')
            else:
                o += f'<path d="{path10([s.cap(i)], eps=.2)}" stroke="{s.color}" stroke-width="{W10(s.sw[0])}"/>'
        return o

    def collar(s, sc, f, w, fill=SURF, scale=1.045, ticks=True):
        """mankiet (odcięta blaszka osierdzia, chrząstka tchawicy) w ułamku długości f, szerokość w."""
        i = max(1, min(s.n - 2, int(f * (s.n - 1)))); j = max(1, min(s.n - 2, i + max(1, int(round(w / 2.0)))))
        a = s.ring(i, 14, scale); b = s.ring(j, 14, scale)
        if not (s.vis(sc, *s.C[i]) and s.vis(sc, *s.C[j])): return ''
        pg = a + b[::-1]; o = f'<path d="{path10([pg], close=True, eps=.15)}" fill="{fill}" stroke="none"/>'
        if ticks: o += emit({.5: [[a[k], b[k]] for k in range(3, len(a) - 2, 3)]}, s.color, .7)
        else:                                    # cień na pierścieniu po stronie odwróconej od światła
            t, nn, r, bb = s.T[i]; sg = 1 if (nn[0] * LV[0] + nn[1] * LV[1]) < 0 else -1; rr = {}
            for q in range(1, 4):
                m = [(a[k][0] + (b[k][0] - a[k][0]) * q / 4, a[k][1] + (b[k][1] - a[k][1]) * q / 4) for k in range(len(a))]
                m = m[len(m) * 5 // 8:] if sg > 0 else m[:len(m) * 3 // 8]
                rr.setdefault(.5 + .15 * q, []).append(m)
            o += emit(rr, s.color, .75)
        return o + f'<path d="{path10([a, b], eps=.15)}" stroke="{s.color}" stroke-width="{10 if ticks else 9}"/>'

    def at(s, f, u=0.0):
        """punkt na rurze: ułamek długości f, pozycja poprzeczna u (-1..1)."""
        i = max(0, min(s.n - 1, int(round(f * (s.n - 1))))); c = s.C[i]; t, nn, r, bb = s.T[i]
        return (c[0] + nn[0] * r * u, c[1] + nn[1] * r * u)


def scallop(pg, a, b, amp, waves):
    """karbowany brzeg (uszka serca): między ułamkami obwodu a..b odsuwa punkty na zewnątrz falą |sin|."""
    P = resample(pg, 1.6, True); n = len(P); out = []; ar = sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(P, P[1:] + P[:1])); sg = 1 if ar > 0 else -1
    for i, p in enumerate(P):
        f = i / n
        if a <= f <= b:
            q0 = P[i - 2]; q1 = P[(i + 2) % n]; L = math.hypot(q1[0] - q0[0], q1[1] - q0[1]) or 1
            k = amp * abs(math.sin((f - a) / (b - a) * math.pi * waves)) * min(1, (f - a) / .02, (b - f) / .02)
            p = (p[0] + (q1[1] - q0[1]) / L * k * sg, p[1] - (q1[0] - q0[0]) / L * k * sg)
        out.append(p)
    return out


# -------------------------------------------------------- naczynia na powierzchni
def surface_vessel(sc, F, main, w0, w1, seed, br_every=26, br_len=(34, 78), sides=(1, -1), fill=ACC, first=0.08, edge=5, wig=.09, hl=True, depth_max=2, ink_extra=1.15,
                   meander=(1.7, 38), bw=.55):
    """tętnica / żyła biegnąca po bryle F: pień wzdłuż łamanej + losowe gałęzie. Zwraca funkcję renderującą i łamaną pnia."""
    M0 = resample(cr(main, False, 16), 4.0); M = []; ph = seed * 1.7
    for i, p in enumerate(M0):          # lekka krętość pnia
        a = M0[max(0, i - 1)]; b = M0[min(len(M0) - 1, i + 1)]; L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
        k = meander[0] * math.sin(ph + i * 4.0 / meander[1] * 6.283) * min(1, i / 4, (len(M0) - 1 - i) / 4)
        M.append((p[0] - (b[1] - a[1]) / L * k, p[1] + (b[0] - a[0]) / L * k))

    def build(sc):
        rnd = random.Random(seed); chains = []

        def ok(p):
            return F.vis(sc, p[0], p[1]) and F.edge(p[0], p[1]) > edge

        def grow(p, ang, L, w, depth):
            steps = max(2, int(L / 4.0)); cur = p; ch = [(p[0], p[1], w)]; curv = rnd.uniform(-.05, .05)
            for k in range(steps):
                curv = curv * .86 + rnd.uniform(-wig, wig); ang += curv; nx = (cur[0] + math.cos(ang) * 4.0, cur[1] + math.sin(ang) * 4.0)
                if not ok(nx): break
                ww = w * (1 - k / steps) ** .9 + .3; ch.append((nx[0], nx[1], ww)); cur = nx
                if depth < depth_max and k > 2 and rnd.random() < (.17 if depth == 0 else .1):
                    grow(cur, ang + rnd.choice((-1, 1)) * rnd.uniform(.45, .9), L * (1 - k / steps) * rnd.uniform(.5, .85), ww * .7, depth + 1)
            if len(ch) > 2: chains.append(ch)
        n = len(M); nxt = first * n; side = 0; mainch = []
        for i in range(n):
            f = i / (n - 1); w = w0 + (w1 - w0) * f
            if F.vis(sc, *M[i]): mainch.append((M[i][0], M[i][1], w))
            elif len(mainch) > 1: chains.append(mainch); mainch = []
            else: mainch = []
            if i >= nxt and i < n - 1:
                nxt = i + br_every / 4.0 * rnd.uniform(.7, 1.3); sd = sides[side % len(sides)]; side += 1
                ta = math.atan2(M[i + 1][1] - M[i][1], M[i + 1][0] - M[i][0])
                if F.vis(sc, *M[i]): grow(M[i], ta + sd * rnd.uniform(.6, 1.05), rnd.uniform(*br_len) * (1 - .35 * f), w * bw, 0)
        if len(mainch) > 1: chains.append(mainch)

        def layer(col, scale, add, minw, op=1.0, shift=(0, 0)):
            runs = {}
            for ch in chains:
                pts = chaikin([(x + shift[0] * w, y + shift[1] * w) for x, y, w in ch], 1); ws = [ch[0][2]]
                for (x, y, w) in ch: ws += [w, w]
                ws = ws[:len(pts)] + [ch[-1][2]] * max(0, len(pts) - len(ws)); cur = None; cw = None
                for p, w in zip(pts, ws):
                    q = max(minw, round((w * scale + add) / .2) * .2)
                    if cur is not None and q == cw: cur.append(p)
                    else:
                        if cur is not None: cur.append(p)
                        cur = [p]; cw = q; runs.setdefault(q, []).append(cur)
            return emit(runs, col, op, eps=.18)
        o = layer(INK, 1.0, ink_extra, .9) + layer(fill, 1.0, 0, .4)
        if hl: o += layer(SURF, .22, 0, .3, .55, (-.16, -.2))
        return o
    return build, M


def fat_svg(F, paths, n, spread=8, seed=5, rr=(.5, 1.1)):
    def build(sc):
        rnd = random.Random(seed); o = ''
        for _ in range(n):
            M = rnd.choice(paths); p = rnd.choice(M); x = p[0] + rnd.gauss(0, spread); y = p[1] + rnd.gauss(0, spread)
            if F.vis(sc, x, y) and F.edge(x, y) > 2.5: o += f'<circle cx="{x*10:.0f}" cy="{y*10:.0f}" r="{rnd.uniform(*rr)*10:.0f}"/>'
        return f'<g fill="{INK}" stroke="none" opacity=".42">{o}</g>'
    return build


def lobules(F, paths, n, spread=7, seed=9):
    """zraziki tłuszczu: małe otwarte łuczki wzdłuż bruzdy."""
    def build(sc):
        rnd = random.Random(seed); o = ''
        for _ in range(n):
            M = rnd.choice(paths); p = rnd.choice(M); x = p[0] + rnd.gauss(0, spread); y = p[1] + rnd.gauss(0, spread)
            if not (F.vis(sc, x, y) and F.edge(x, y) > 4): continue
            r = rnd.uniform(1.8, 3.4); a = rnd.uniform(0, 6.28)
            x1, y1 = x + math.cos(a) * r, y + math.sin(a) * r; x2, y2 = x + math.cos(a + 3.6) * r, y + math.sin(a + 3.6) * r
            o += f'M{x1*10:.0f} {y1*10:.0f}A{r*10:.0f} {r*10:.0f} 0 1 1 {x2*10:.0f} {y2*10:.0f}'
        return f'<path d="{o}" stroke-width="6.5" opacity=".5"/>' if o else ''
    return build


# ------------------------------------------------------------------ odnośniki
def pins(lst, r=14.5, fs=17.5):
    """lst: [(x1, y1, x2, y2)] – kropka na strukturze, numer w kółku na marginesie."""
    o = ''
    for k, t in enumerate(lst):
        o += f'<g class="pin" data-n="{k+1}">'
        if len(t) == 4:
            x1, y1, x2, y2 = t; L = math.hypot(x2 - x1, y2 - y1) or 1; ex = x2 - (x2 - x1) / L * r; ey = y2 - (y2 - y1) / L * r
            o += f'<path d="M{x1} {y1}L{ex:.1f} {ey:.1f}" stroke="{SURF}" stroke-width="2.6" opacity=".7"/><path d="M{x1} {y1}L{ex:.1f} {ey:.1f}" stroke-width=".95"/><circle cx="{x1}" cy="{y1}" r="2.4" fill="currentColor" stroke="none"/>'
        else: x2, y2 = t
        o += f'<circle cx="{x2}" cy="{y2}" r="{r+9}" fill="#000" fill-opacity="0" stroke="none"/>'
        o += (f'<circle class="pd" cx="{x2}" cy="{y2}" r="{r}" fill="{SURF}" stroke-width="1.15"/><text x="{x2}" y="{y2+fs*.355:.1f}" font-size="{fs}" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">{k+1}</text></g>')
    return o


_LAC = None
def check_legend(name, legend):
    """porównuje podpisy z data/lacina.json (jeśli jest): ostrzega o nazwach spoza słownika i o innym polskim brzmieniu."""
    global _LAC
    if _LAC is None:
        _LAC = {}
        try:
            import json
            d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'lacina.json'), encoding='utf8'))
            for w in d['worlds']:
                for s in w['sections']:
                    for it in s['items']: _LAC.setdefault(it['la'].lower(), it['pl'])
        except Exception as e:
            print('  (legend check skipped: %s)' % e)
    if not _LAC: return
    for la, pl in legend:
        base = la.lower()
        for suf in (' sinistra', ' dextra', ' sinistrae', ' dextrae'):
            if base not in _LAC and base.endswith(suf): base = base[:-len(suf)]
        if base not in _LAC: print('  %s: "%s" – brak w lacina.json (sprawdzone ręcznie)' % (name, la))
        elif base == la.lower() and _LAC[base] != pl: print('  %s: "%s" – w lacina.json: "%s", w legendzie: "%s"' % (name, la, _LAC[base], pl))


def meta(title, sub, legend):
    check_legend(title, legend)
    esc = lambda t: t.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;')
    return f' data-title="{esc(title)}" data-sub="{esc(sub)}" data-legend="{esc("|".join(la + ";" + pl for la, pl in legend))}"'


# ====================================================================== SERCE
def heart():
    sc = Scene(640, 664, seed=11); AK = DEEP
    # --- naczynia z tyłu
    Tube(sc, [(196, 232), (144, 214), (104, 202)], 10.5, 9.5, VEN, end1='cut', group='pulm', sp=4.0)                 # gałąź górna t. płucnej prawej
    Tube(sc, [(404, 230), (330, 233), (250, 236), (160, 239), (96, 245)], 19, 15.5, VEN, end1='cut', group='pulm')  # t. płucna prawa
    Tube(sc, [(176, 302), (130, 297), (92, 290)], 12, 11, VEN, end1='cut', sp=4.0)                                   # żż. płucne prawe
    Tube(sc, [(176, 352), (128, 357), (94, 364)], 12, 11, VEN, end1='cut', sp=4.0)
    Tube(sc, [(484, 292), (530, 283), (568, 279)], 11.5, 10.5, VEN, end1='cut', sp=4.0)                              # żż. płucne lewe
    Tube(sc, [(492, 332), (536, 333), (570, 338)], 11, 10, VEN, end1='cut', sp=4.0)
    Tube(sc, [(304, 140), (292, 92), (276, 40)], 16, 14.5, ART, color=AK, end1='cut')                                # pień ramienno-głowowy
    Tube(sc, [(346, 122), (348, 76), (344, 30)], 11.5, 10.5, ART, color=AK, end1='cut')                              # t. szyjna wspólna lewa
    Tube(sc, [(384, 130), (398, 86), (410, 42)], 12.5, 11.2, ART, color=AK, end1='cut')                              # t. podobojczykowa lewa
    Tube(sc, [(322, 336), (298, 276), (290, 212), (306, 156), (346, 126), (386, 140), (404, 184), (406, 246)], 38, 31, ART, color=AK, collars=((.4, 7),))
    Tube(sc, [(384, 238), (378, 204), (368, 166)], 4.4, 4.0, SURF, sp=3.0, long=False, cast=.6, lo=.3)               # więzadło tętnicze
    Tube(sc, [(172, 468), (166, 520), (162, 556)], 23, 21, VEN, end1='cut')                                          # ż. główna dolna
    # --- przedsionek prawy
    ra = Blob(sc, cr([(178, 258), (228, 262), (246, 300), (250, 350), (232, 400), (214, 446), (192, 490), (160, 496), (134, 460), (120, 400), (124, 330), (146, 280)], True),
              MUS2, D=56, base=.19, extra=lambda X, Y: .2 * np.clip((Y - 330) / 150, 0, 1),
              hatch=[dict(ang=14, sp=4.6, amp=16, lo=.22, lo2=.14), dict(ang=-62, sp=5.4, amp=8, only_above=.6, lo=.3, wmax=1.0, op=.6)])
    Tube(sc, [(203, 34), (204, 140), (206, 270)], 26, 28, VEN, end0='cut', end1='arc', b0=.3, cast=.5, collars=((.6, 7),))   # ż. główna górna
    # --- komory
    lad = [(428, 308), (431, 360), (439, 420), (447, 480), (453, 540), (455, 588)]
    vp = cr([(256, 340), (292, 322), (330, 304), (372, 296), (412, 298), (446, 306), (478, 330), (504, 374), (520, 430), (522, 488), (510, 544), (494, 582), (476, 598),
             (461, 597), (446, 600), (400, 589), (340, 567), (280, 541), (222, 515), (186, 484), (206, 430), (230, 380)], True)
    ven = Blob(sc, vp, MUS, D=118, base=.13,
               sculpt=lambda X, Y, ins, d: -groove(X, Y, ins, lad, 10, 10),
               extra=lambda X, Y: .14 * np.clip((X - 320) / 200, 0, 1) + .12 * np.clip((Y - 400) / 190, 0, 1),
               hatch=[dict(ang=-36, sp=4.6, amp=30, lo=.2, lo2=.12), dict(ang=56, sp=5.4, amp=14, only_above=.54, lo=.26, wmax=1.05, op=.62)])
    # --- pień płucny + t. płucna lewa
    Tube(sc, [(368, 328), (372, 284), (386, 242), (424, 214), (480, 198), (548, 188)], 35, 20, VEN, end0='arc', end1='cut', b0=.28, b1=-.32, group='pulm',
         rf=lambda f: 35 - 4 * min(1, f / .35) - 11 * max(0, min(1, (f - .35) / .3)), cast=.7, collars=((.3, 7),))
    # --- uszka
    rau = scallop(cr([(212, 264), (250, 247), (292, 252), (322, 276), (316, 302), (290, 318), (262, 326), (236, 326), (218, 314), (206, 292)], True), .50, .78, 2.6, 6)
    Blob(sc, rau, MUS2, D=24, base=.12, hatch=[dict(ang=20, sp=4.2, amp=8, lo=.22, lo2=.15), dict(ang=-58, sp=5, amp=5, only_above=.55, lo=.3, wmax=1.0, op=.6)], castlen=12)
    lau = scallop(cr([(504, 262), (470, 250), (438, 260), (414, 284), (422, 304), (446, 310), (470, 312), (490, 316), (506, 300)], True), .36, .62, 2.6, 5)
    Blob(sc, lau, MUS2, D=22, base=.14, hatch=[dict(ang=-26, sp=4.2, amp=7, lo=.22, lo2=.15), dict(ang=58, sp=5, amp=5, only_above=.55, lo=.3, wmax=1.0, op=.6)], castlen=12)
    # --- naczynia wieńcowe, tłuszcz w bruzdach
    rca = [(270, 340), (246, 382), (222, 432), (204, 476), (198, 492)]
    mar = [(206, 492), (252, 518), (312, 542), (372, 562), (424, 578)]
    con = [(274, 338), (300, 326), (328, 322)]
    gcv = [(p[0] - 7.5, p[1]) for p in lad[:-1]]
    vL, ML = surface_vessel(sc, ven, lad, 4.4, 1.3, 3, br_every=22, br_len=(44, 104), sides=(-1, 1, -1))
    vR, MR = surface_vessel(sc, ven, rca, 4.4, 2.8, 5, br_every=30, br_len=(50, 120), sides=(-1,), first=.22, meander=(1.2, 40))
    vM, MM = surface_vessel(sc, ven, mar, 2.4, .8, 8, br_every=34, br_len=(22, 50), sides=(-1, -1, 1), meander=(1.5, 30))
    vC, MC = surface_vessel(sc, ven, con, 1.8, .8, 9, br_every=40, br_len=(12, 26), sides=(1, -1))
    vG, MG = surface_vessel(sc, ven, gcv, 2.6, 1.0, 12, br_every=44, br_len=(24, 60), sides=(1,), fill=VEN2, hl=False, ink_extra=1.0, meander=(2.2, 34))
    ven.details += [fat_svg(ven, [ML, MR], 520, 8), lobules(ven, [ML, MR], 130, 7), fat_svg(ven, [MM], 90, 4), vG, vM, vC, vR, vL]
    P = [(190, 110, 62, 84), (290, 84, 244, 24), (348, 66, 376, 18), (402, 74, 462, 34), (350, 132), (296, 208), (374, 198, 508, 128), (376, 288),
         (512, 192, 568, 132), (112, 245, 34, 232), (554, 281, 608, 262), (264, 286), (164, 392), (478, 278, 606, 214), (332, 446), (488, 452),
         (238, 398, 50, 470), (442, 432, 606, 396), (486, 590, 566, 632), (164, 528, 60, 566)]
    legend = [('vena cava superior', 'żyła główna górna'), ('truncus brachiocephalicus', 'pień ramienno-głowowy'), ('arteria carotis communis sinistra', 'tętnica szyjna wspólna lewa'),
              ('arteria subclavia sinistra', 'tętnica podobojczykowa lewa'), ('arcus aortae', 'łuk aorty'), ('aorta ascendens', 'aorta wstępująca'),
              ('ligamentum arteriosum', 'więzadło tętnicze'), ('truncus pulmonalis', 'pień płucny'), ('arteria pulmonalis sinistra', 'tętnica płucna lewa'),
              ('arteria pulmonalis dextra', 'tętnica płucna prawa'), ('venae pulmonales sinistrae', 'żyły płucne lewe'), ('auricula dextra', 'uszko prawe'),
              ('atrium dextrum', 'przedsionek prawy'), ('auricula sinistra', 'uszko lewe'), ('ventriculus dexter', 'komora prawa'), ('ventriculus sinister', 'komora lewa'),
              ('arteria coronaria dextra', 'tętnica wieńcowa prawa'), ('ramus interventricularis anterior', 'gałąź międzykomorowa przednia'),
              ('apex cordis', 'koniuszek serca'), ('vena cava inferior', 'żyła główna dolna')]
    assert len(P) == len(legend)
    sc.top.append(pins(P))
    return sc.svg(meta('Cor', 'facies sternocostalis', legend))


# ====================================================================== PŁUCA
def colonize(roots, attr, step=5.0, infl=70, kill=7.5, iters=400):
    """space colonization (numpy). roots: listy punktów (łańcuchy startowe). Zwraca nodes, parent."""
    nodes = []; par = []
    for ch in roots:
        prev = -1
        for p in ch:
            nodes.append(p); par.append(prev); prev = len(nodes) - 1
    A = np.array(attr, dtype=np.float32)
    for _ in range(iters):
        if not len(A): break
        N = np.array(nodes, dtype=np.float32)
        D = np.sqrt(((A[:, None, :] - N[None, :, :]) ** 2).sum(2)); bi = D.argmin(1); bd = D[np.arange(len(A)), bi]
        ok = bd < infl
        if not ok.any(): break
        g = np.zeros_like(N); np.add.at(g, bi[ok], (A[ok] - N[bi[ok]]) / np.maximum(bd[ok, None], 1e-6))
        L = np.sqrt((g ** 2).sum(1)); idx = np.nonzero(L > 1e-6)[0]; added = []
        for i in idx:
            q = N[i] + g[i] / L[i] * step
            if ((N - q) ** 2).sum(1).min() < (step * .5) ** 2: continue
            if any((q[0] - a[0]) ** 2 + (q[1] - a[1]) ** 2 < (step * .5) ** 2 for a in added): continue
            nodes.append((float(q[0]), float(q[1]))); par.append(int(i)); added.append(q)
        if not added: break
        Q = np.array(added, dtype=np.float32)
        A = A[np.sqrt(((A[:, None, :] - Q[None, :, :]) ** 2).sum(2)).min(1) > kill]
    return nodes, par


def tree_chains(nodes, par, tip=.5, e=2.6, cap=9.0):
    """drzewo -> łańcuchy [(x, y, r)] (pień idzie przez najgrubsze dziecko)."""
    n = len(nodes); ch = [[] for _ in range(n)]
    for i, p in enumerate(par):
        if p >= 0: ch[p].append(i)
    r = [0.0] * n
    for i in range(n - 1, -1, -1):
        r[i] = tip if not ch[i] else min(cap, sum(r[c] ** e for c in ch[i]) ** (1 / e))
    chains = []; st = [(i, None) for i in range(n) if par[i] < 0]
    while st:
        i, prev = st.pop(); c = [] if prev is None else [(nodes[prev][0], nodes[prev][1], r[i])]
        while True:
            c.append((nodes[i][0], nodes[i][1], r[i]))
            if not ch[i]: break
            kids = sorted(ch[i], key=lambda k: -r[k])
            for k in kids[1:]: st.append((k, i))
            i = kids[0]
        chains.append(c)
    return chains


def sample_in(pg, n, rnd, margin=6, pred=None):
    xs = [p[0] for p in pg]; ys = [p[1] for p in pg]; A = np.asarray(pg); out = []; tries = 0
    while len(out) < n and tries < n * 60:
        tries += 1; x = rnd.uniform(min(xs), max(xs)); y = rnd.uniform(min(ys), max(ys))
        B = np.roll(A, -1, 0); c = ((A[:, 1] > y) != (B[:, 1] > y)) & (x < (B[:, 0] - A[:, 0]) * (y - A[:, 1]) / (B[:, 1] - A[:, 1] + 1e-12) + A[:, 0])
        if c.sum() % 2 == 0: continue
        if np.sqrt(((A - (x, y)) ** 2).sum(1)).min() < margin: continue
        if pred is not None and not pred(x, y): continue
        out.append((x, y))
    return out


def chains_svg(chains, fill, ink=INK, add=1.5, minw=.4, rings=None, smooth=2):
    """łańcuchy [(x, y, r)] jako rurki: ciemny obrys + wypełnienie (+ poprzeczne pierścienie chrząstek)."""
    def layer(col, scale, extra, mn):
        runs = {}
        for c in chains:
            pts = chaikin([(x, y) for x, y, r in c], smooth) if len(c) > 2 else [(x, y) for x, y, r in c]
            m = len(pts); cur = None; cw = None
            for k, p in enumerate(pts):
                r = c[min(len(c) - 1, int(k * (len(c) - 1) / max(1, m - 1) + .5))][2]
                q = max(mn, round((2 * r * scale + extra) / .2) * .2)
                if cur is not None and q == cw: cur.append(p)
                else:
                    if cur is not None: cur.append(p)
                    cur = [p]; cw = q; runs.setdefault(q, []).append(cur)
        return emit(runs, col, 1, eps=.2)
    o = layer(ink, 1.0, add, .8) + layer(fill, 1.0, 0, minw)
    if rings:
        rmin, spc = rings; tk = []
        for c in chains:
            acc = 0
            for a, b in zip(c, c[1:]):
                L = math.hypot(b[0] - a[0], b[1] - a[1]); acc += L
                if a[2] >= rmin and acc >= spc and L > 1e-6:
                    acc = 0; nx, ny = -(b[1] - a[1]) / L, (b[0] - a[0]) / L; rr = a[2] * .82
                    tk.append([(a[0] + nx * rr, a[1] + ny * rr), (a[0] - nx * rr, a[1] - ny * rr)])
        o += emit({.55: tk}, ink, .7, eps=0)
    return o


def lungs():
    sc = Scene(640, 664, seed=5); rnd = random.Random(21)
    # ---------------- płuco lewe (po prawej stronie ryciny): odlew drzewa oskrzelowego i tętnic
    lp = cr([(404, 158), (446, 162), (492, 188), (530, 232), (558, 292), (576, 362), (584, 440), (584, 512), (574, 570), (548, 598), (500, 606), (440, 602), (394, 588), (366, 572),
             (354, 556), (360, 540), (378, 524), (392, 500), (396, 468), (388, 432), (368, 398), (356, 350), (354, 290), (362, 226), (380, 180)], True)
    fisL = [(582, 418), (540, 452), (488, 500), (430, 556), (392, 590)]
    left = Blob(sc, lp, MUS, D=90, base=.02, gain=.9, ao=.2, aow=9, cast=0,
                hatch=[dict(ang=-40, sp=5.2, amp=20, lo=.3, lo2=.2, wmax=1.2, op=.7)], sw=(1.0, 2.0))
    lpg = left.pg
    bro_roots = [[(380, 340), (392, 348), (404, 356)], [(404, 356), (418, 346), (432, 332), (444, 314), (452, 294)], [(432, 332), (448, 340), (462, 352)],
                 [(404, 356), (414, 378), (424, 402), (434, 428), (446, 456), (458, 484)]]
    # łańcuchy startowe muszą się łączyć: dopinamy początki do istniejących węzłów
    def joined(roots):
        nodes = []; par = []
        for ch in roots:
            prev = -1
            for k, p in enumerate(ch):
                if k == 0 and p in nodes: prev = nodes.index(p); continue
                nodes.append(p); par.append(prev); prev = len(nodes) - 1
        return nodes, par
    def grow(roots, n_attr, step, infl, kill, seed, margin=7):
        nodes, par = joined(roots); at = sample_in(lpg, n_attr, random.Random(seed), margin)
        A = np.array(at, dtype=np.float32)
        for _ in range(420):
            if not len(A): break
            N = np.array(nodes, dtype=np.float32)
            D = np.sqrt(((A[:, None, :] - N[None, :, :]) ** 2).sum(2)); bi = D.argmin(1); bd = D[np.arange(len(A)), bi]; ok = bd < infl
            if not ok.any(): break
            g = np.zeros_like(N); np.add.at(g, bi[ok], (A[ok] - N[bi[ok]]) / np.maximum(bd[ok, None], 1e-6))
            L = np.sqrt((g ** 2).sum(1)); added = []
            for i in np.nonzero(L > 1e-6)[0]:
                q = N[i] + g[i] / L[i] * step
                if ((N - q) ** 2).sum(1).min() < (step * .5) ** 2: continue
                if any((q[0] - a[0]) ** 2 + (q[1] - a[1]) ** 2 < (step * .5) ** 2 for a in added): continue
                nodes.append((float(q[0]), float(q[1]))); par.append(int(i)); added.append(q)
            if not added: break
            Q = np.array(added, dtype=np.float32); A = A[np.sqrt(((A[:, None, :] - Q[None, :, :]) ** 2).sum(2)).min(1) > kill]
        return nodes, par
    bn, bp = grow(bro_roots, 760, 5.0, 80, 8.6, 4)
    art_roots = [[(352, 316), (372, 322), (392, 330), (410, 342)], [(410, 342), (424, 330), (438, 312), (448, 292)], [(410, 342), (424, 366), (436, 394), (448, 424), (462, 452)]]
    an, ap = grow(art_roots, 1150, 4.6, 70, 6.3, 9, 6)
    bch = [c for c in tree_chains(bn, bp, tip=.72, e=2.25, cap=8.8) if len(c) > 3]; ach = [c for c in tree_chains(an, ap, tip=.45, e=2.4, cap=6.4) if len(c) > 3]
    left.details += [lambda sc: emit({1.0: [resample(cr(fisL, False, 12), 3)]}, INK, .55).replace('<g ', '<g stroke-dasharray="52 40" '),
                     lambda sc: chains_svg(ach, ACC, DEEP, add=1.2, minw=.4),
                     lambda sc: chains_svg(bch, SURF, INK, add=1.7, minw=.6, rings=(2.0, 4.0))]
    # ---------------- oskrzela główne (pod tchawicą)
    CART = FAT
    def rings_on(n, f0=.06, f1=.97, w=4.6): return tuple((f0 + (f1 - f0) * k / n, w, CART, 1.03, False) for k in range(n))
    Tube(sc, [(310, 252), (306, 282), (288, 314), (264, 340), (250, 352)], 12.5, 11.5, VEN, b0=-.26, sp=4.2, collars=rings_on(6, .34, .9), cast=.5)        # oskrzele główne prawe
    Tube(sc, [(330, 252), (336, 284), (358, 314), (388, 342), (404, 354)], 11.5, 9.6, VEN, b0=-.26, sp=4.2, collars=rings_on(7, .3, .93, 4.2), cast=.5)   # oskrzele główne lewe
    # ---------------- płuco prawe (po lewej stronie ryciny): powierzchnia z płatami
    rp = cr([(240, 156), (264, 178), (278, 222), (285, 282), (287, 342), (289, 402), (291, 462), (289, 522), (281, 566), (252, 590), (200, 603), (140, 606), (92, 597), (66, 570),
             (57, 510), (57, 440), (65, 360), (84, 290), (112, 230), (150, 186), (198, 160)], True)
    fisH = [(289, 368), (240, 362), (180, 366), (116, 380), (70, 398)]
    fisO = [(64, 404), (112, 440), (164, 492), (210, 548), (238, 594)]
    right = Blob(sc, rp, MUS, D=104, base=.13, gain=1.2, castlen=20,
                 sculpt=lambda X, Y, ins, d: -groove(X, Y, ins, fisH, 9, 6) - groove(X, Y, ins, fisO, 9, 6),
                 extra=lambda X, Y: .1 * np.clip((Y - 400) / 200, 0, 1),
                 hatch=[dict(ang=-34, sp=4.7, amp=26, lo=.2, lo2=.12), dict(ang=54, sp=5.6, amp=12, only_above=.55, lo=.28, wmax=1.0, op=.6)])
    right.details += [lambda sc: emit({1.3: [resample(cr(fisH, False, 12), 3), resample(cr(fisO, False, 12), 3)]}, INK, .9)]
    # ---------------- tchawica i krtań
    Tube(sc, [(320, 150), (320, 220), (320, 286)], 20.5, 20.5, VEN, b0=-.2, sp=4.4, lo=.16, collars=rings_on(11, .1, .97, 6.2), cast=.6)
    # mm. pierścienno-tarczowe + więzadło
    for sg in (-1, 1):
        Blob(sc, cr([(320 + sg * 7, 132), (320 + sg * 30, 122), (320 + sg * 39, 136), (320 + sg * 30, 152), (320 + sg * 10, 150)], True), MUS2, D=12, base=.2,
             hatch=[dict(ang=90 - sg * 34, sp=3.4, amp=3, lo=.2, wmax=1.2)], sw=(.9, 1.6), cast=.4)
    Blob(sc, cr([(294, 146), (320, 150), (346, 146), (347, 158), (320, 163), (293, 158)], True), CART, D=12, base=.12,
         hatch=[dict(ang=6, sp=3.6, amp=4, lo=.24, lo2=.16, wmax=1.2)], sw=(1.0, 1.9))                                            # chrząstka pierścieniowata (łuk)
    thy = [(272, 66), (290, 62), (306, 68), (320, 84), (334, 68), (350, 62), (368, 66), (372, 96), (364, 124), (346, 136), (320, 140), (294, 136), (276, 124), (268, 96)]
    Blob(sc, cr([(286, 42), (320, 46), (354, 42), (364, 60), (350, 70), (320, 86), (290, 70), (276, 60)], True), SURF, D=30, base=0, gain=.5, ao=.3, aow=10, cast=0,
         hatch=[dict(ang=90, sp=3.8, amp=0, lo=.18, wmax=.9, op=.6)], sw=(.8, 1.2))                                              # błona tarczowo-gnykowa
    for sg in (-1, 1):                                                                                                          # rogi górne chrząstki tarczowatej
        Tube(sc, [(320 + sg * 46, 86), (320 + sg * 50, 62), (320 + sg * 52, 40)], 4.2, 3.2, CART, sp=3.2, long=False, end1='round', cast=.4)
    Blob(sc, cr(thy, True, 10), CART, D=34, base=.1,
         sculpt=lambda X, Y, ins, d: 5 * np.exp(-((X - 320) / 9) ** 2) * ins,
         hatch=[dict(ang=78, sp=4.2, amp=10, lo=.22, lo2=.14), dict(ang=-20, sp=5, amp=5, only_above=.55, lo=.3, wmax=1.0, op=.6)])  # chrząstka tarczowata
    for sg in (-1, 1):                                                                                                          # kość gnykowa: rogi większe + trzon
        Tube(sc, [(320 + sg * 28, 39), (320 + sg * 50, 31), (320 + sg * 70, 15)], 7.4, 5.0, SURF, sp=3.4, long=False, end1='round', cast=.5)
    Blob(sc, cr([(288, 28), (320, 24), (352, 28), (358, 40), (350, 50), (320, 47), (290, 50), (282, 40)], True), SURF, D=13, base=.14,
         hatch=[dict(ang=8, sp=3.6, amp=5, lo=.2, lo2=.13, wmax=1.3)], sw=(1.0, 2.0))
    P = [(320, 36, 420, 22), (334, 58, 436, 62), (352, 100, 452, 102), (303, 140, 236, 66), (342, 154, 452, 138), (308, 206, 214, 120), (320, 292, 320, 346),
         (284, 322, 300, 394), (352, 308, 342, 394), (232, 162, 150, 108), (176, 268), (150, 372, 34, 352), (232, 468), (96, 428, 30, 470), (104, 532),
         (390, 448, 330, 456), (360, 556, 318, 610), (500, 276, 588, 224), (446, 424, 606, 330)]
    legend = [('os hyoideum', 'kość gnykowa'), ('membrana thyrohyoidea', 'błona tarczowo-gnykowa'), ('cartilago thyroidea', 'chrząstka tarczowata'),
              ('musculus cricothyroideus', 'mięsień pierścienno-tarczowy'), ('cartilago cricoidea', 'chrząstka pierścieniowata'), ('trachea', 'tchawica'),
              ('bifurcatio tracheae', 'rozdwojenie tchawicy'), ('bronchus principalis dexter', 'oskrzele główne prawe'), ('bronchus principalis sinister', 'oskrzele główne lewe'),
              ('apex pulmonis', 'szczyt płuca'), ('lobus superior', 'płat górny płuca'), ('fissura horizontalis pulmonis dextri', 'szczelina pozioma płuca prawego'),
              ('lobus medius pulmonis dextri', 'płat środkowy płuca prawego'), ('fissura obliqua', 'szczelina skośna płuca'), ('lobus inferior', 'płat dolny płuca'),
              ('incisura cardiaca pulmonis sinistri', 'wcięcie sercowe płuca lewego'), ('lingula pulmonis sinistri', 'języczek płuca lewego'),
              ('arbor bronchialis', 'drzewo oskrzelowe'), ('arteria pulmonalis sinistra', 'tętnica płucna lewa')]
    assert len(P) == len(legend)
    sc.top.append(pins(P))
    return sc.svg(meta('Pulmones', 'larynx, trachea, arbor bronchialis', legend))


# ====================================================================== AORTA
def aorta():
    sc = Scene(640, 664, seed=8); AK = DEEP
    A = lambda ctrl, r0, r1=None, **k: Tube(sc, ctrl, r0, r1, ART, **{'color': AK, 'sp': 4.0, **k})
    cx = 330; ab = -26                                 # oś aorty zstępującej; przesunięcie części brzusznej
    Y = lambda y: y + ab
    # ---------------- nerki, nadnercza, moczowody (tło)
    for sg in (-1, 1):
        dy = 10 if sg < 0 else 0                       # nerka prawa (po lewej stronie ryciny) leży niżej
        kid = cr([(cx + sg * 118, Y(410 + dy)), (cx + sg * 150, Y(398 + dy)), (cx + sg * 182, Y(420 + dy)), (cx + sg * 192, Y(462 + dy)), (cx + sg * 178, Y(506 + dy)),
                  (cx + sg * 150, Y(522 + dy)), (cx + sg * 122, Y(508 + dy)), (cx + sg * 110, Y(484 + dy)), (cx + sg * 118, Y(462 + dy)), (cx + sg * 108, Y(438 + dy))], True)
        Blob(sc, kid, MUS2, D=34, base=.12, hatch=[dict(ang=-30 * sg, sp=4.4, amp=12, lo=.22, lo2=.14), dict(ang=60 * sg, sp=5.2, amp=6, only_above=.56, lo=.3, wmax=1.0, op=.6)], cast=.5)
        Blob(sc, cr([(cx + sg * 116, Y(400 + dy)), (cx + sg * 134, Y(380 + dy)), (cx + sg * 156, Y(388 + dy)), (cx + sg * 150, Y(402 + dy)), (cx + sg * 126, Y(410 + dy))], True), FAT, D=10,
             base=.16, hatch=[dict(ang=20 * sg, sp=3.6, amp=3, lo=.22, wmax=1.1)], sw=(.9, 1.6), cast=.4)                          # nadnercze
        Tube(sc, [(cx + sg * 118, Y(478 + dy)), (cx + sg * 104, Y(520 + dy)), (cx + sg * 94, Y(580)), (cx + sg * 90, Y(640))], 4.2, 3.6, VEN, sp=3.6, long=False, end1='cut', cast=.4)   # moczowód
    # ---------------- gałęzie ścienne (pod aortą)
    for k, y in enumerate(range(190, 326, 19)):                                                                                   # tt. międzyżebrowe tylne
        for sg in (-1, 1):
            A([(cx + sg * 12, y), (cx + sg * 70, y - 9), (cx + sg * 140, y - 2), (cx + sg * (196 + k * 3), y + 18)], 3.4, 2.1, long=False, cast=.5, sp=5)
    for y in (452, 492, 532, 566):                                                                                                # tt. lędźwiowe
        for sg in (-1, 1):
            A([(cx + sg * 10, Y(y)), (cx + sg * 52, Y(y + 3)), (cx + sg * 88, Y(y + 16))], 3.0, 2.0, long=False, cast=.5, sp=5)
    for sg in (-1, 1):
        dy = 10 if sg < 0 else 0
        A([(cx + sg * 12, Y(402)), (cx + sg * 50, Y(394)), (cx + sg * 92, Y(380)), (cx + sg * 138, Y(372))], 2.8, 1.9, long=False, cast=.5, sp=5)   # tt. przeponowe dolne
        A([(cx + sg * 12, Y(420)), (cx + sg * 60, Y(412 + dy)), (cx + sg * 122, Y(400 + dy))], 2.3, 1.7, long=False, cast=.5, sp=5)              # tt. nadnerczowe środkowe
        A([(cx + sg * 12, Y(452)), (cx + sg * 60, Y(462 + dy * .6)), (cx + sg * 112, Y(462 + dy))], 8.4, 7.2, cast=.6)                           # tt. nerkowe
        A([(cx + sg * 8, Y(476)), (cx + sg * 26, Y(530)), (cx + sg * 50, Y(600)), (cx + sg * 60, Y(650))], 2.1, 1.7, long=False, cast=.5, sp=5)  # tt. jądrowe / jajnikowe
    A([(cx, Y(590)), (cx, Y(624)), (cx + 2, Y(660))], 3.0, 2.2, long=False, cast=.5, sp=5)                                        # t. krzyżowa pośrodkowa
    # ---------------- tt. biodrowe
    for sg in (-1, 1):
        A([(cx + sg * 46, Y(634)), (cx + sg * 50, Y(652)), (cx + sg * 50, Y(672))], 8.0, 7.2, cast=.5, end1='cut')                # t. biodrowa wewnętrzna
        A([(cx + sg * 6, Y(584)), (cx + sg * 30, Y(614)), (cx + sg * 60, Y(642)), (cx + sg * 92, Y(664))], 13.5, 10.5, cast=.6, end1='cut')   # t. biodrowa wspólna -> zewnętrzna
    # ---------------- gałęzie łuku
    A([(300, 96), (288, 56), (276, 22)], 14.5, 13, end1='cut')                                                                    # pień ramienno-głowowy
    A([(336, 86), (340, 50), (338, 16)], 10.5, 9.6, end1='cut')                                                                   # t. szyjna wspólna lewa
    A([(366, 100), (384, 62), (398, 28)], 11.5, 10.2, end1='cut')                                                                 # t. podobojczykowa lewa
    # ---------------- aorta
    A([(256, 236), (252, 178), (272, 118), (318, 92), (360, 108), (372, 170), (cx + 6, 290), (cx + 2, Y(440)), (cx, Y(590))], 33, 15, sp=4.4,
      rf=lambda f: 33 - 9 * min(1, f / .36) - 9 * max(0, (f - .36) / .64))
    bulb = cr([(214, 224), (236, 204), (270, 204), (294, 222), (296, 252), (274, 272), (236, 272), (212, 252)], True)
    Blob(sc, bulb, ART, D=32, base=.1, stroke=AK,
         hatch=[dict(ang=14, sp=4.2, amp=9, lo=.2, lo2=.13, color=AK), dict(ang=-62, sp=5, amp=5, only_above=.55, lo=.3, wmax=1.0, op=.6, color=AK)])   # opuszka aorty
    A([(224, 244), (196, 250), (172, 274)], 5.2, 3.4, long=False, sp=4.4, end1='cut')                                             # t. wieńcowa prawa
    A([(284, 242), (308, 258), (318, 288)], 5.2, 3.4, long=False, sp=4.4, end1='cut')                                             # t. wieńcowa lewa
    # ---------------- przepona: kopuły (brzeg cięcia) i odnogi z rozworem aortowym
    for sg in (-1, 1):
        Tube(sc, [(cx + sg * 30, Y(372)), (cx + sg * 84, Y(356)), (cx + sg * 150, Y(350 - (6 if sg < 0 else 0))), (cx + sg * 214, Y(366)), (cx + sg * 250, Y(398))], 5.6, 3.2, MUS,
             sp=3.2, long=False, end1='round', cast=.5, b0=.1)
        Blob(sc, cr([(cx + sg * 12, Y(366)), (cx + sg * 30, Y(360)), (cx + sg * 44, Y(376)), (cx + sg * 38, Y(410)), (cx + sg * 26, Y(450)), (cx + sg * 17, Y(486 + (12 if sg < 0 else 0))),
                     (cx + sg * 12, Y(470)), (cx + sg * 13, Y(420))], True), MUS2, D=11, base=.18, cast=.5,
             hatch=[dict(ang=90 + sg * 12, sp=3.2, amp=3, lo=.16, wmax=1.3)], sw=(.9, 1.7))
    # ---------------- gałęzie trzewne (na aorcie)
    A([(cx - 2, Y(420)), (cx + 18, Y(404)), (cx + 46, Y(398)), (cx + 70, Y(382))], 4.2, 3.2, long=False, end1='cut')                          # t. żołądkowa lewa
    A([(cx - 6, Y(424)), (cx - 46, Y(430)), (cx - 96, Y(420)), (cx - 140, Y(426))], 6.2, 5.0, long=False, end1='cut')                         # t. wątrobowa wspólna
    A([(cx + 2, Y(426)), (cx + 44, Y(436)), (cx + 84, Y(420)), (cx + 124, Y(436)), (cx + 166, Y(424))], 6.0, 4.8, long=False, end1='cut')     # t. śledzionowa
    A([(cx + 1, Y(444)), (cx - 1, Y(430)), (cx - 2, Y(416))], 9.4, 9.0, end1='round', long=False)                                             # pień trzewny
    A([(cx + 1, Y(468)), (cx - 8, Y(512)), (cx - 26, Y(556)), (cx - 50, Y(600))], 8.2, 5.6, end1='cut')                                       # t. krezkowa górna
    A([(cx + 3, Y(540)), (cx + 24, Y(566)), (cx + 34, Y(604)), (cx + 30, Y(640))], 5.0, 4.0, long=False, end1='cut')                          # t. krezkowa dolna
    P = [(318, 92), (282, 44, 232, 20), (340, 44, 386, 12), (392, 44, 446, 30), (254, 238), (182, 262, 130, 300), (cx + 5, 300, 246, 322),
         (cx + 150, 232, 588, 206), (cx + 210, Y(365), 606, Y(346)), (cx - 2, Y(424), 268, Y(398)), (cx + 60, Y(390), 416, Y(350)), (cx - 122, Y(424), 106, Y(392)),
         (cx + 150, Y(430), 600, Y(424)), (cx - 14, Y(520), 252, Y(548)), (cx + 66, Y(462), 428, Y(492)), (cx - 150, Y(476)), (cx + 44, Y(584), 452, Y(580)),
         (cx + 31, Y(610), 404, Y(626)), (cx - 70, Y(500), 232, Y(502)), (cx - 30, Y(614), 226, Y(616)), (cx + 1, Y(640), 286, Y(662))]
    legend = [('arcus aortae', 'łuk aorty'), ('truncus brachiocephalicus', 'pień ramienno-głowowy'), ('arteria carotis communis sinistra', 'tętnica szyjna wspólna lewa'),
              ('arteria subclavia sinistra', 'tętnica podobojczykowa lewa'), ('bulbus aortae', 'opuszka aorty'), ('arteria coronaria dextra', 'tętnica wieńcowa prawa'),
              ('aorta thoracica', 'aorta piersiowa'), ('arteriae intercostales posteriores', 'tętnice międzyżebrowe tylne'), ('diaphragma', 'przepona'),
              ('truncus coeliacus', 'pień trzewny'), ('arteria gastrica sinistra', 'tętnica żołądkowa lewa'), ('arteria hepatica communis', 'tętnica wątrobowa wspólna'),
              ('arteria lienalis', 'tętnica śledzionowa'), ('arteria mesenterica superior', 'tętnica krezkowa górna'), ('arteria renalis', 'tętnica nerkowa'),
              ('ren', 'nerka'), ('arteria testicularis', 'tętnica jądrowa'), ('arteria mesenterica inferior', 'tętnica krezkowa dolna'),
              ('arteriae lumbales', 'tętnice lędźwiowe'), ('arteria iliaca communis', 'tętnica biodrowa wspólna'), ('arteria sacralis mediana', 'tętnica krzyżowa pośrodkowa')]
    assert len(P) == len(legend)
    sc.top.append(pins(P))
    return sc.svg(meta('Aorta', 'aorta thoracica et abdominalis', legend))


# ======================================================================= LOGO
def logo():
    """znak: serce anatomiczne z łukiem aorty i kreskami sztychu, kremowe na ceglastym polu; czytelne w 34 px."""
    R = '#b5443a'; C = '#fffcf6'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect width="64" height="64" rx="19" fill="{R}"/>'
            f'<rect x="2.7" y="2.7" width="58.6" height="58.6" rx="16.5" stroke="{C}" stroke-opacity=".3"/>'
            f'<g stroke="{C}"><path d="M21 30V15" stroke-width="4.8"/><path d="M32.6 10.5l-.5 4M37.5 9.3v4.5M42.4 10.5l.5 4" stroke-width="2.7"/><path d="M31 30v-9.500c0-8.600 13-8.600 13 0v5" stroke-width="6.600"/></g>'
            f'<path d="M39.500 31.500c.4-5 4.400-7.900 12-8.500" stroke="{R}" stroke-width="9.400"/><path d="M39.500 31.500c.4-5 4.400-7.900 12-8.500" stroke="{C}" stroke-width="5.800"/>'
            f'<path d="M21 27.800c-6.300 1.200-10.200 6.600-8.700 13.400 1.800 8 11.300 13.800 25 15.900 3.200.5 5.800-1 7.800-4 4.900-7.200 7-15.300 4.100-20.900-2.500-4.800-8.500-5.800-13.800-4.700-4.500-1.700-10-1.700-14.400.3z" fill="{C}"/>'
            f'<g stroke="{R}"><path d="M34 29c2.300 8.600 3 17.600 2.300 27" stroke-width="1.500"/><path d="M46.300 35c1.400 5.800-.2 12.400-4.700 18.100" stroke-width="2.200"/><path d="M42.600 35.200c1 5.200-.1 10.700-3.300 15.400" stroke-width="1.700"/>'
            f'<path d="M39.100 36.200c.6 3.600.1 7.200-1.500 10.600" stroke-width="1.200"/><path d="M31.300 37.600c-3-2-6.600-2.700-10.200-2M32.600 44.600c-2.600-1.500-5.500-2-8.500-1.500M33.900 51c-1.800-.8-3.600-1.100-5.500-.9" stroke-width="1.300"/></g></svg>')


if __name__ == '__main__':
    out = sys.argv[1]; which = sys.argv[2:] or ['heart', 'lungs', 'aorta', 'logo']
    os.makedirs(out, exist_ok=True)
    for name, fn, file in (('heart', 'heart', 'hero-bazum.svg'), ('lungs', 'lungs', 'hero-lacina.svg'), ('aorta', 'aorta', 'hero-wym.svg'), ('logo', 'logo', 'logo.svg')):
        if name in which and fn in globals():
            t = globals()[fn](); open(os.path.join(out, file), 'w').write(t); print(name, len(t) // 1024, 'KB')
