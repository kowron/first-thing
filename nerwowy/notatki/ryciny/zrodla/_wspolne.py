# Wspólne dla rycin działu „Układ nerwowy”: pióro, mózgowie pośrodkowe, drobiazgi. Kształty sprawdzane z naszym atlasem (ten sam kadr).
import sys, os, math, random, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ryclib import *
from shapely.geometry import box
from shapely import affinity
BEZ = 'bez' in sys.argv            # sama bryła, bez napisów


def f1(v):
    s = ('%.1f' % v).rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


def gd(g, tol=.12):
    """Kształt shapely → ścieżka z gładkich łuków (kwadratowych), lekka."""
    if g.is_empty:
        return ''
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if not hasattr(p, 'exterior') or p.area < .15:
            continue
        for ring in [p.exterior] + list(p.interiors):
            c = list(ring.simplify(tol).coords)[:-1]
            if len(c) < 3:
                continue
            out.append('M' + 'L'.join('%s %s' % (f1(x), f1(y)) for x, y in c) + 'Z')
    return ''.join(out)


def kr(pts, closed=False):
    """Gładka krzywa przez punkty, zapis z jednym miejscem po przecinku."""
    Q = list(pts)
    Q = [Q[-1]] + Q + [Q[0], Q[1]] if closed else [Q[0]] + Q + [Q[-1]]
    d = 'M%s %s' % (f1(Q[1][0]), f1(Q[1][1]))
    for i in range(1, len(Q) - 2):
        p0, p1, p2, p3 = Q[i - 1:i + 3]
        d += 'C%s %s %s %s %s %s' % tuple(f1(v) for v in (
            p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]))
    return d + ('Z' if closed else '')


def _wzgledna(m):
    """Ścieżka bezwzględna (M L C Q H V Z) → względna z jednym miejscem po przecinku: o połowę lżejsza, kształt ten sam."""
    d = m.group(1)
    if re.search('[a-zA-Z]', re.sub('[MLCQZHV]', '', d)):
        return m.group(0)
    X = Y = X0 = Y0 = 0.0; out = []; ost = ''
    for k, a in re.findall(r'([MLCQZHV])([^MLCQZHV]*)', d):
        v = [float(q) for q in re.findall(r'-?\d*\.?\d+', a)]
        if k == 'Z':
            out.append('z'); X, Y = X0, Y0; ost = 'z'; continue
        if k in 'HV':
            for q in v:
                r = round(q - (X if k == 'H' else Y), 1); out.append(k.lower() + _l([r])); X, Y = (X + r, Y) if k == 'H' else (X, Y + r)
            ost = k.lower(); continue
        n = dict(M=2, L=2, C=6, Q=4)[k]
        for i in range(0, len(v), n):
            w = [round(q - (X, Y)[j % 2], 1) for j, q in enumerate(v[i:i + n])]
            z = 'm' if k == 'M' and i == 0 else 'l' if k == 'M' else k.lower()
            t = _l(w); out.append((t if t[0] == '-' else ' ' + t) if z == ost and z != 'm' else z + t); ost = z
            X, Y = X + w[-2], Y + w[-1]
            if z == 'm':
                X0, Y0 = X, Y
    s = ''.join(out)
    return ' d="%s"' % ('M' + s[1:] if s[:1] == 'm' else s)


def _l(v):
    s = ''
    for q in v:
        t = f1(q); t = t.replace('0.', '.', 1) if t.startswith(('0.', '-0.')) else t
        s += t if not s or t[0] == '-' else ' ' + t
    return s


class Rys(Svg):
    """Svg z kształtem wielokrotnego użytku (ks/uz) i odnośnikiem rozpoznawalnym dla kontroli."""
    def render(self):
        return re.sub(r' d="([^"]*)"', _wzgledna, super().render())

    def ks(self, name, d):
        self.defs.append('<path id="%s" d="%s"/>' % (self.id(name), d))

    def uz(self, name, tr=None, **k):
        self.add('<use href="#%s"%s style="%s"/>' % (self.id(name), ' transform="translate(%s %s)"' % tr if tr else '', self._st(**k)))

    def leader(self, pts, dot=True, sw=1.1, op=.85, r=2):
        d = 'M' + 'L'.join('%s %s' % (f1(x), f1(y)) for x, y in pts)
        self.add('<path data-o="1" d="%s" style="fill:none;stroke:currentColor;stroke-width:%s;stroke-opacity:%s;stroke-linecap:round;stroke-linejoin:round"/>' % (d, sw, op))
        if dot:
            x, y = pts[-1]
            self.add('<circle cx="%s" cy="%s" r="%s" style="fill:currentColor;paint-order:stroke;stroke:var(--fig-bg,#fdfbf2);stroke-width:1.5"/>' % (f1(x), f1(y), r))

    def nr(self, x, y, n, cel=None, r=7.6, size=11.5, fill='hi'):
        """Żółte kółko z numerem; cel – punkt albo lista punktów, do których idzie odnośnik."""
        for c in ([] if cel is None else cel if isinstance(cel, list) else [cel]):
            P_ = c if isinstance(c, list) else [c]
            a = math.atan2(P_[0][1] - y, P_[0][0] - x)
            self.leader([(x + r * math.cos(a), y + r * math.sin(a))] + P_, r=1.7, sw=1)
        self.circle(x + .8, y + 1, r + .6, fill='cc', fop=.14)
        self.num(x, y, n, r=r, fill=fill, size=size)

    def num(self, x, y, n, r=7.6, fill='bg', size=11.5, **k):
        Svg.num(self, x, y, n, r=r, fill=fill, size=size - (1 if len(str(n)) > 1 else 0), **k)


def pioro(pts, w, k0=.25, k1=.15, n=8, wyb=.7, gest=None):
    """Kreska pióra: gładka linia o zmiennej grubości (najgrubsza w środku), zapisana łukami – lekka. Zwraca kawałek ścieżki."""
    c = cr_pts(pts, n); s = arclen(c); tot = s[-1] or 1; m = max(4, min(40, int(tot / (gest or (4.2 + w * .7))) + 2)); N = normals(c); L, R = [], []
    for i in range(m + 1):
        q = tot * i / m; j = min(range(len(s)), key=lambda u: abs(s[u] - q)); t = i / m; x = (t if t < .5 else 1 - t) * 2; k = k0 if t < .5 else k1
        g = w / 2 * (k + (1 - k) * math.sin(x * math.pi / 2) ** wyb); (px, py), (nx, ny) = c[j], N[j]
        L.append((px + nx * g, py + ny * g)); R.append((px - nx * g, py - ny * g))
    return kr(L) + 'L' + kr(R[::-1])[1:] + 'Z'


def pastylka(S, x, y, n, barwa=None, r=7.2, size=11):
    """Żółty numer na pastylce w barwie części (barwa: podkład, barwa, krycie). x – lewy brzeg, szerokość 27."""
    if barwa:
        pod, bar, op = barwa
        for fl, o in (('bg', 1), (pod, 1), (bar, min(1, op * 1.4))):
            S.rect(x, y - 6, 27, 12, 6, fill=fl, fop=o)
        S.rect(x, y - 6, 27, 12, 6, stroke='cc', sw=1)
    S.num(x + 13.5, y, n, r=r, fill='hi', size=size)


def legenda_nr(S, y, items, cols=2, x0=12, sz=12.5, mala=11.5, lh=2.4, per=None, wcol=None, r=7.4, pas=False):
    """Legenda w kolumnach: (nr, nazwa, dopisek|None[, barwa]). per – ile pozycji w kolejnych kolumnach. pas – miejsce na pastylki z barwą."""
    wcol = wcol or (380 - 2 * x0) / cols
    wcol = wcol if isinstance(wcol, list) else [wcol] * cols
    per = per or [(len(items) + cols - 1) // cols] * cols
    ymax, i, x = y, 0, x0
    for c in range(cols):
        yy = y
        for nr, nm, sub, *ba in items[i:i + per[c]]:
            od = 32 if pas else 2 * r + 5.5
            if pas:
                pastylka(S, x, yy, nr, ba[0] if ba else None)
            else:
                S.num(x + r, yy, nr, r=r, fill='hi', size=11)
            nl = nm if isinstance(nm, list) else lamana(nm, wcol[c] - od - 2, sz, 650)
            sl = sub if isinstance(sub, list) else lamana(sub, wcol[c] - od - 2, mala, 500) if sub else []
            S.text(x + od, yy + 4.3, [(t, sz, 650, None) for t in nl] + [(t, mala, 500, .8) for t in sl], size=sz, halo=False)
            yy += max(2 * r + 1.6, len(nl) * sz * 1.2 + len(sl) * mala * 1.2 + lh)
        ymax = max(ymax, yy)
        i += per[c]
        x += wcol[c]
    return ymax


_nr_cienia = [0]


def cien_bruzd(S, br, bar, sila=1.0, zasieg=1.0, piora=True, kpiora=.82, k0=.3, gest=None):
    """Bryła zakrętów: miękki cień przy bruzdach (od strony światła), błysk na przeciwnym brzegu i kreska pióra. br: [(punkty, grubość pióra)].
    Dwa kształty zapisane raz i użyte kilka razy (use), żeby plik był lekki."""
    _nr_cienia[0] += 1; a, b = 'bc%d' % _nr_cienia[0], 'bp%d' % _nr_cienia[0]; z = zasieg
    S.ks(a, ''.join(pioro(p, 7.5 * z * min(1.25, .55 + .45 * g / 1.1), .08, .08, n=6, gest=gest or 7 * max(.5, z)) for p, g in br))
    S.ks(b, ''.join(pioro(p, g, k0, gest=gest) for p, g in br))
    for dx, sw, o in ((-1.6, 8, .06), (-1.3, 4.2, .09), (-.9, 1.2, .13)):
        S.uz(a, tr=(f1(dx * z), f1(dx * 1.15 * z)), fill=bar, fop=round(o * sila * 1.4, 3), stroke=bar, sw=round(sw * z, 1), sop=round(o * sila * 1.4, 3))
    S.uz(b, tr=(f1(-.4 * z), f1(-.45 * z)), fill=bar, fop=.3 * sila, stroke=bar, sw=round(2 * z, 1), sop=.3 * sila)
    S.uz(b, tr=(f1(1.6 * z), f1(1.8 * z)), fill='bg', fop=.3, stroke='bg', sw=round(1.3 * z, 1), sop=.3)
    if piora:
        S.uz(b, fill='cc', fop=kpiora)


def rozgalezienia(pts, w, dl, odstep, seed=1, kat=62, kon=.0):
    """Listki istoty białej móżdżku: krótkie gałązki na przemian po obu stronach gałęzi. Zwraca listę (punkty, grubość)."""
    c = resample(cr_pts(pts, 10), .5); s = arclen(c); rnd = random.Random(seed); out = []; q = odstep * 1.2; st = 1
    N = normals(c)
    while q < s[-1]:
        i = min(range(len(s)), key=lambda j: abs(s[j] - q)); n = N[i]; t = (n[1], -n[0]); u = q / s[-1]
        L = dl * rnd.uniform(.75, 1.15) * (.55 + .6 * math.sin(min(1, u * 1.15) * math.pi * .8))
        for z in (1, -1):
            k = math.radians(kat + rnd.uniform(-8, 8)); d = (t[0] * math.cos(k) + n[0] * z * math.sin(k), t[1] * math.cos(k) + n[1] * z * math.sin(k))
            p0 = c[i]; p1 = (p0[0] + d[0] * L * .55 + t[0] * .15, p0[1] + d[1] * L * .55); p2 = (p0[0] + d[0] * L + t[0] * L * .18, p0[1] + d[1] * L + t[1] * L * .18)
            out.append(([p0, p1, p2], w))
        q += odstep * rnd.uniform(.85, 1.15)
    return out
