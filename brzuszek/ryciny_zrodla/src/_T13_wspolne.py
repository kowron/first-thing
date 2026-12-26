"""Pomocnik zlecenia T13 (brodawki językowe, tętnice języka, jajnik w przekroju).
Uruchamianie skryptów: --rob -> scratchpad/t13rob, bez flagi -> ryc/seria3; --bez = bez napisów."""
import sys, os, math, random, re
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import shapely
from ryclib import *
from _P1_wspolne import krotka, miekki, pasmo, miekka_linia, uzyj, cien_rzucony, _dec
from _K6_wspolne import warstwica, pole_d, pasma, smax, odl
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity

ROB = '/tmp/claude-0/s/560123589124/scratchpad/t13rob'
SERIA = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
BEZ = '--bez' in sys.argv


def grupuj(svg):
    """kolejne elementy o tym samym stylu -> wspólna grupa <g style>; lżejszy plik, ten sam obraz"""
    out, buf, st = [], [], None
    wz = re.compile(r'^(<(?:path|use|circle|ellipse) [^>]*?) style="([^"]*)"/>$')

    def zrzut():
        if len(buf) > 1:
            out.append('<g style="%s">' % st)
            out.extend(b + '/>' for b in buf)
            out.append('</g>')
        elif buf:
            out.append('%s style="%s"/>' % (buf[0], st))
        buf.clear()
    for ln in svg.split('\n'):
        m = wz.match(ln)
        if not m or 'opacity:' in re.sub('(fill|stroke)-opacity', '', m.group(2)):
            zrzut()
            out.append(ln)
            continue
        if buf and m.group(2) != st:
            zrzut()
        st = m.group(2)
        buf.append(m.group(1))
    zrzut()
    return '\n'.join(out)


def zapisz13(S):
    """krótkie ścieżki względne, powtórzone kształty raz w <defs>, wspólny styl końców kresek na jednej grupie"""
    t = re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), S.render())
    t = re.sub(r'((?:stroke-width|font-size|opacity):)0\.', r'\1.', t)
    ile = {}
    for d in re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 90:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '').replace('fill:none;', '')
    if '</defs>' not in t:
        t = t.replace('</title>', '</title>\n<defs></defs>', 1)
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    t = grupuj(t)
    p = os.path.join(ROB if '--rob' in sys.argv else SERIA, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(t.encode()) / 1024), p)


def lin(S, name, x1, y1, x2, y2, stops):
    return S.lingrad(name, x1, y1, x2, y2, stops, 'userSpaceOnUse')


def rad(S, name, cx, cy, r, stops, fx=None, fy=None):
    return S.radgrad(name, cx, cy, r, stops, fx, fy, units='userSpaceOnUse')


def maska(S, name, g, x, y, w, h):
    """maska z gradientem g (odwołanie url) na prostokącie"""
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="%s" y="%s" width="%s" height="%s"><rect x="%s" y="%s" width="%s" height="%s" fill="%s"/></mask>' % (
        S.id(name), f(x), f(y), f(w), f(h), f(x), f(y), f(w), f(h), g))
    return 'mask="url(#%s)"' % S.id(name)


def szr(t, size=12.5, weight=650):
    """rzeczywista szerokość napisu na stronie (czcionka zwężona do 90%)"""
    return szer(t, size, weight) * .9


def podp(S, x, y, nm, cel=None, sub=None, strona='l', w=None, przez=(), size=12.5, fill=None, r=2):
    """podpis z odnośnikiem (jeden cel albo lista celów): strona 'l' = tekst od x w prawo, 'p' = kończy się na x, 's' = środek;
    w = numer wiersza, z którego wychodzi linia (None = środek bloku nazw)"""
    nm = [nm] if isinstance(nm, str) else list(nm)
    sub = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
    S.text(x, y, [(n, size, 650, None) for n in nm] + [(s, 11.5, 500, .8) for s in sub], size=size,
           anchor={'l': 'start', 'p': 'end', 's': 'middle'}[strona], fill=fill or 'cc')
    if cel is None:
        return
    if w is None:
        s, yy = max(szr(q, size) for q in nm), y + (len(nm) - 1) / 2 * size * 1.2 - size * .33
    else:
        s, yy = szr(nm[w], size), y + w * size * 1.2 - size * .33
    p0 = (x + s + 4, yy) if strona == 'l' else (x - s - 4, yy)
    if strona == 's':
        p0 = None
    for c in (cel if isinstance(cel, list) else [cel]):
        S.leader(([p0] if p0 else []) + list(przez) + [c], r=r)


def rzut(h, x0, x1, s0, s1, krok, k, m=0., ymax=160., dy=.8, sw=(-.55, -.38, .74)):
    """Rzut ukośny powierzchni z = h(X, Y) leżącej ZA płaszczyzną przekroju (Y >= 0): ekran x = X + m*Y, w górę s = z + k*Y.
    Zwraca (L, Y, z, trafione) na siatce ekranu: natężenie światła, głębokość i wysokość punktu widocznego."""
    xs, ss = np.arange(x0, x1 + krok, krok), np.arange(s0, s1 + krok, krok)
    X, Sg = np.meshgrid(xs, ss)
    hit = np.zeros(X.shape, bool)
    Yh = np.full(X.shape, np.nan)
    y = 0.
    while y <= ymax:
        q = (~hit) & (h(X - m * y, np.full(X.shape, y)) + k * y >= Sg)
        Yh[q] = y
        hit |= q
        y += dy
    Yq = np.where(hit, Yh, ymax)
    Xq = X - m * Yq
    e = .6
    zx = (h(Xq + e, Yq) - h(Xq - e, Yq)) / (2 * e)
    zy = (h(Xq, Yq + e) - h(Xq, Yq - e)) / (2 * e)
    n = np.sqrt(zx ** 2 + zy ** 2 + 1)
    l = math.sqrt(sum(v * v for v in sw))
    L = (-zx * sw[0] - zy * sw[1] + sw[2]) / n / l
    return xs, ss, L, Yq, h(Xq, Yq), hit


def kubek(S, x, y, kat, L=9., W=6.2, sw=.9):
    """kubek smakowy: beczułka od strony powierzchni (x, y) w głąb, pod kątem `kat` (stopnie, kierunek w głąb)"""
    a = math.radians(kat)
    ux, uy, nx, ny = math.cos(a), math.sin(a), -math.sin(a), math.cos(a)
    q = lambda u, v: (x + ux * u + nx * v, y + uy * u + ny * v)
    p = [q(0, -W * .16), q(L * .3, -W * .47), q(L * .66, -W * .46), q(L, -W * .2), q(L, W * .2), q(L * .66, W * .46), q(L * .3, W * .47), q(0, W * .16)]
    d = 'M%sC%s %s %s' % (P(p[0]), P(q(L * .22, -W * .56)), P(q(L * .8, -W * .6)), P(p[3])) + 'L%s' % P(p[4]) + 'C%s %s %sZ' % (P(q(L * .8, W * .6)), P(q(L * .22, W * .56)), P(p[7]))
    return d, 'M%sQ%s %sM%sQ%s %s' % (P(q(L * .12, -W * .05)), P(q(L * .5, -W * .24)), P(q(L * .9, -W * .08)), P(q(L * .12, W * .05)), P(q(L * .5, W * .24)), P(q(L * .9, W * .08)))


def kubki(S, lista, L=9., W=6.2, sw=.9):
    A, B = '', ''
    for x, y, k in lista:
        a, b = kubek(S, x, y, k, L, W)
        A += a
        B += b
    S.path(A, fill='bg')
    S.path(A, fill='hi', stroke='cc', sw=sw)
    S.path(B, stroke='cc', sw=.6, sop=.45)


def grono(S, wej, srodek, n=11, r=4.6, seed=1, rx=20, ry=11, przewod=3.2):
    """gruczoł surowiczy: przewód od (wej) w dół do grona pęcherzyków wokół `srodek`"""
    rnd = random.Random(seed)
    cx, cy = srodek
    pe = []
    t = 0
    while len(pe) < n and t < 6000:
        t += 1
        x, y = rnd.uniform(-rx, rx), rnd.uniform(-ry, ry)
        if (x / rx) ** 2 + (y / ry) ** 2 <= 1 and all(math.hypot(x - a, y - b) > r * 1.5 for a, b, c in pe):
            pe.append((x, y, r * rnd.uniform(.86, 1.12)))
    os_ = cr_pts([wej, (wej[0] + (cx - wej[0]) * .25, wej[1] + (cy - wej[1]) * .4), (cx, cy - ry * .4), (cx, cy + ry * .1)], 8)
    d, l, rr = tube(os_, przewod, przewod * .8)
    pe.sort(key=lambda q: q[1])
    kon = ''.join('M%s %sh0' % (f(cx + x), f(cy + y)) for x, y, q in pe)
    u = unary_union([Point(cx + x, cy + y).buffer(q, 8) for x, y, q in pe] + [LineString([(cx, cy), (cx + x, cy + y)]).buffer(1.3) for x, y, q in pe])
    dd = geom_d(u.buffer(1.6).buffer(-1.6), .2)
    S.path(dd, fill='cc', fop=.1, attrs='transform="translate(1.6 2.4)"')
    S.path(d, stroke='cc', sw=2.1)
    S.path(dd, stroke='cc', sw=2.1)
    S.path(dd, fill='bg')
    S.path(dd, fill='soft2')
    S.path(dd, fill='oth', fop=.3)
    S.path(''.join('M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0' % (f(cx + x - q), f(cy + y), f(q), f(q), f(2 * q), f(q), f(q), f(2 * q)) for x, y, q in pe), fill='soft2')
    S.path(''.join('M%s %sa%s %s 0 1 0 %s 0a%s %s 0 1 0 -%s 0' % (f(cx + x - q), f(cy + y), f(q), f(q), f(2 * q), f(q), f(q), f(2 * q)) for x, y, q in pe), fill='oth', fop=.22, stroke='oth', sw=.9, sop=.75)
    S.path(''.join('M%s %sA%s %s 0 0 1 %s %s' % (f(cx + x - q * .62), f(cy + y - q * .12), f(q * .62), f(q * .62), f(cx + x + q * .12), f(cy + y - q * .62)) for x, y, q in pe), stroke='bg', sw=1.1, sop=.9)
    S.path(''.join('M%s %sh0' % (f(cx + x + q * .12), f(cy + y + q * .15)) for x, y, q in pe), stroke='oth', sw=1.7, sop=.7)
    S.path(d, fill='soft2')
    S.path(d, fill='oth', fop=.15)
