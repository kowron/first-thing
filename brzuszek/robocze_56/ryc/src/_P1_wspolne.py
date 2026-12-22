# Wspólne kształty zlecenia P1 (żołądek i żyła wrotna): sylwetka żołądka, światło, kręgosłup, śledziona, trzustka, strzałki
import sys, math
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
from ryclib import *
from shapely import affinity

KM = [(176, 72), (181, 92), (186, 112), (189, 140), (190, 170), (188, 200), (182, 222), (171, 232), (157, 230), (140, 224), (122, 220)]
KW = [(203, 78), (209, 70), (222, 44), (248, 32), (274, 44), (290, 76), (296, 116), (294, 160), (285, 206), (266, 246),
      (238, 272), (208, 281), (178, 276), (150, 264), (122, 256)]


# ---------- światło (bez <filter>: miękkie brzegi z warstw o narastającym kryciu) ----------
def _phi(x):
    return .5 * (1 + math.erf(x / math.sqrt(2)))


def _kol(S, c):
    """styl koloru: nazwa z C albo url(...)"""
    return col(c)


def warstwy_linii(w, r, op, n=None):
    """[(szerokość kreski, krycie)] od najszerszej – razem dają kreskę o szerokości w rozmytą o r."""
    n = n or max(4, min(9, round(1.25 * r + 2.4)))
    hi, lo = w / 2 + 1.9 * r, max(w * .12, w / 2 - 1.9 * r)
    X = [hi + (lo - hi) * i / (n - 1) for i in range(n)]
    out, A0 = [], 0
    for i, x in enumerate(X):
        q = (x + X[i + 1]) / 2 if i < n - 1 else x * .5
        A = op * (_phi((w / 2 - q) / r) - _phi((-w / 2 - q) / r))
        a = 1 - (1 - A) / (1 - A0) if A0 < .999 else 0
        A0 = max(A, A0)
        if a > .004:
            out.append((2 * x, round(a, 3)))
    return out


import re as _re
import random as _random
_TOK = _re.compile(r'[A-Za-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?')
_NARG = {'M': 2, 'L': 2, 'C': 6, 'Q': 4, 'A': 7, 'H': 1, 'V': 1, 'S': 4, 'T': 2, 'Z': 0}


def krotka(d):
    """Ścieżka przepisana na współrzędne względne z 1 miejscem po przecinku (błąd się nie sumuje)."""
    T = _TOK.findall(d)
    i, out, cx, cy, sx, sy, rx, ry, rsx, rsy = 0, [], 0, 0, 0, 0, 0, 0, 0, 0
    cmd, last = None, None

    def n1(v):
        v = round(v, 1)
        q = ('%.1f' % v).rstrip('0').rstrip('.')
        q = '0' if q in ('-0', '') else q
        return q.replace('0.', '.', 1) if q.startswith(('0.', '-0.')) else q
    while i < len(T):
        if T[i].isalpha():
            cmd = T[i]
            i += 1
            if cmd in 'Zz':
                out.append('z')
                cx, cy, rx, ry, last = sx, sy, rsx, rsy, 'z'
                continue
        up = cmd.upper()
        k = _NARG[up]
        a = [float(v) for v in T[i:i + k]]
        i += k
        rel = cmd.islower()
        if up == 'H':
            pts = [(a[0] + (cx if rel else 0), cy)]
        elif up == 'V':
            pts = [(cx, a[0] + (cy if rel else 0))]
        elif up == 'A':
            pts = [(a[5] + (cx if rel else 0), a[6] + (cy if rel else 0))]
        else:
            pts = [(a[j] + (cx if rel else 0), a[j + 1] + (cy if rel else 0)) for j in range(0, k, 2)]
        v = []
        for (x, y) in pts:
            v += [round(x - rx, 1), round(y - ry, 1)]
        nx, ny = round(rx + v[-2], 1), round(ry + v[-1], 1)
        if up == 'M':
            c = 'M'
            v = [round(pts[0][0], 1), round(pts[0][1], 1)]
            nx, ny = v
            rsx, rsy = nx, ny
            sx, sy = pts[0]
        elif up in 'HVLT':
            c = 'l'
            if v == [0, 0] and last == 'l':
                cx, cy = pts[-1]
                continue
        else:
            c = up.lower()
        if up == 'A':
            v = [round(a[0], 2), round(a[1], 2), a[2], a[3], a[4]] + v
        w = ''
        for q in (n1(t) for t in v):
            w += (' ' if w and not q.startswith('-') else '') + q
        if c == last and c != 'M':
            out.append(('' if w.startswith('-') else ' ') + w)
        else:
            out.append(c + w)
        last = c
        cx, cy = pts[-1]
        rx, ry = nx, ny
        if cmd == 'M':
            cmd = 'L'
        elif cmd == 'm':
            cmd = 'l'
    return ''.join(out)


def zapis(S):
    """Zapis ryciny P1: odchudzone ścieżki; z argumentem – do podanego katalogu, bez – do katalogu rycin strony."""
    t = _re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), S.render())
    t = _re.sub(r'(stroke-width:\d+\.\d\d)\d+', r'\1', t)
    # powtórzone ścieżki raz w <defs>, zaokrąglone końce kresek raz na całą rycinę
    ile = {}
    for d in _re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 90:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = _re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '')
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    kat = sys.argv[1] if len(sys.argv) > 1 else OUT
    open(kat + '/' + S.fid + '.svg', 'w', encoding='utf-8').write(t)
    print(S.fid, 'zapisana w', kat, '%.0f KB' % (len(t.encode()) / 1024))


def rurka(S, pts, w0, w1=None, kolor='art', obrys=1.7, swiatlo=.45, op=None, gesto=12, tol=.18):
    """Naczynie jako rurka z obrysem, ciemniejszym brzegiem i paskiem światła (lżejszy odpowiednik naczynie()). pts – punkty osi."""
    w1 = w0 if w1 is None else w1
    c = cr_pts(pts, gesto) if gesto else pts
    c = _dec(c, .05)
    if op:
        S.add('<g style="opacity:%s">' % op)
    for W0, W1, k, o in ((w0 + obrys, w1 + obrys * .9, 'cc', .9), (w0, w1, kolor, None)):
        if abs(W0 - W1) < .25:
            S.path(polyline(_dec(c, tol * .6)), stroke=k, sw=f((W0 + W1) / 2), sop=o)
        else:
            _, L, R = tube(c, W0, W1)
            S.path(polyline(_dec(L, tol) + _dec(R[::-1], tol)) + 'Z', fill=k, fop=o)
            S.circle(c[-1][0], c[-1][1], W1 / 2, fill=k, fop=o)
    if swiatlo and w0 > 2.2:
        S.path(polyline(_dec(offset_poly(c, w0 * .2), tol)), stroke='bg', sw=f(max(.7, w0 * .2)), sop=swiatlo)
    if op:
        S.eg()
    return c


def _al(a):
    return ('%.3f' % a).lstrip('0').rstrip('0').rstrip('.') or '0'


def miekka_linia(S, d, kolor, w, r, op, tr='', n=None, wypeln=False):
    """Kreska wzdłuż ścieżki d (albo '#id' kształtu z defs) o miękkich brzegach."""
    if not d.startswith('#'):
        k = 'l%d' % sum(1 for q in S.defs if '-l' in q[:60] and q.startswith('<path'))
        S.defs.append('<path id="%s" d="%s"/>' % (S.id(k), d))
        d = '#' + S.id(k)
    S.add('<g%s style="fill:%s;stroke:%s;stroke-linecap:round;stroke-linejoin:round">%s</g>' % (
        (' transform="translate(%s)"' % tr) if tr else '', col(kolor) if wypeln else 'none', col(kolor),
        ''.join('<use href="%s" stroke-width="%s" %s="%s"/>' % (d, f(W), 'opacity' if wypeln else 'stroke-opacity', _al(a)) for W, a in warstwy_linii(w, r, op, n))))


def miekki(S, P_, kolor, op, r, n=None, tol=.35):
    """Pole (Polygon albo lista punktów) o miękkich brzegach: warstwy od najszerszej do najwęższej."""
    P_ = P_ if hasattr(P_, 'buffer') else Polygon(P_).buffer(0)
    n = n or max(4, min(9, round(1.6 * r + 2)))
    A0 = 0
    D = [1.8 * r - 3.6 * r * i / (n - 1) for i in range(n)]
    for i, d in enumerate(D):
        q = (d + D[i + 1]) / 2 if i < n - 1 else None
        A = op * (_phi(-q / r) if q is not None else 1)
        a = 1 - (1 - A) / (1 - A0) if A0 < .999 else 0
        A0 = A
        g = P_.buffer(d, 6)
        if not g.is_empty and a > .004:
            S.add('<path d="%s" style="fill:%s;fill-opacity:%s"/>' % (geom_d(g, tol), col(kolor), _al(a)))


def uzyj(S, name, d):
    """Kształt zapisany raz w <defs>; zwraca funkcję rysującą go z podanym stylem (oszczędza wagę pliku)."""
    S.defs.append('<path id="%s" d="%s"/><clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name), d, S.id(name + '-c'), S.id(name)))

    def u(attrs='', **kw):
        S.add('<use href="#%s"%s style="%s"/>' % (S.id(name), (' ' + attrs) if attrs else '', S._st(**kw)))
    u.clip = 'clip-path="%s"' % S.ref(name + '-c')
    u.h = '#' + S.id(name)
    return u


def cien_rzucony(S, u, dx, dy, r, op, n=None):
    """Miękki cień kształtu na tym, co leży pod nim."""
    n = n or max(3, min(6, round(1.2 * r + 1.4)))
    D = [1.8 * r * (1 - i / (n - 1)) for i in range(n)]
    A0, q = 0, ''
    for i, d in enumerate(D):
        A = op * _phi(-(d - .9 * r / (n - 1)) / r)
        q += '<use href="%s" stroke-width="%s" opacity="%s"/>' % (u.h, f(2 * d), _al(1 - (1 - A) / (1 - A0)))
        A0 = A
    S.add('<g transform="translate(%s %s)" style="fill:currentColor;stroke:currentColor;stroke-linejoin:round">%s</g>' % (f(dx), f(dy), q))


def cien_swiatlo(S, u, cien='musc', moc=.6, sk=1.0, swiatlo=.75, ciemno=.3):
    """Miękkie pasy cienia (prawo-dół) i światła (lewo-góra); wywoływać w przycięciu do kształtu."""
    r = 6.5 * sk
    miekka_linia(S, u.h, cien, 30 * sk, r, moc, '%s %s' % (f(-6 * sk), f(-7 * sk)))
    miekka_linia(S, u.h, 'bg', 17 * sk, r, swiatlo, '%s %s' % (f(6.5 * sk), f(8 * sk)))
    miekka_linia(S, u.h, 'cc', 9 * sk, r, ciemno, '%s %s' % (f(-2.5 * sk), f(-3 * sk)))


def bryla(S, d, name, baza=(('soft', 1),), cien='musc', moc=.6, sk=1.0, kontur=2.0, rzut=.2, swiatlo=.75, ciemno=.3,
          warstwy=None, blysk=None, kop=None, podklad=True, po=None):
    """Bryła z miękkim światłem z lewej-góry (miękkie pasy wewnątrz kształtu). warstwy – funkcja rysująca pod cieniem
    (już w przycięciu do kształtu); po – funkcja rysująca na cieniu; blysk – [(d, szer, op)] miękkie błyski."""
    u = uzyj(S, name, d)
    if rzut:
        cien_rzucony(S, u, 2.6 * sk, 4.2 * sk, 2.6 * sk, rzut)
    if podklad:
        u(fill='bg')
    for k, o in baza:
        u(fill=k, fop=o)
    S.add('<g %s>' % u.clip)
    if warstwy:
        warstwy()
    cien_swiatlo(S, u, cien, moc, sk, swiatlo, ciemno)
    if blysk:
        for q, w, o in blysk:
            miekka_linia(S, q, 'bg', w, 2.8 * sk, o)
    if po:
        po()
    S.eg()
    if kontur:
        u(stroke=kop or 'cc', sw=kontur)
    return u


def pasmo(S, pts, w, kolor, op, r=0, n=None):
    """Smuga zwężona na obu końcach (wgłębienie, błysk); r – miękkość brzegu."""
    c = cr_pts(pts, 6)
    m = len(c)
    N = normals(c)
    for W0, a in (warstwy_linii(w * .8, r, op, n or 4) if r else [(w, op)]):
        W = [W0 / 2 * math.sin(math.pi * i / (m - 1)) ** .8 for i in range(m)]
        L = [(p[0] + q[0] * k, p[1] + q[1] * k) for p, q, k in zip(c, N, W)]
        R = [(p[0] - q[0] * k, p[1] - q[1] * k) for p, q, k in zip(c, N, W)]
        S.path(polyline(_dec(L + R[::-1], .3)) + 'Z', fill=kolor, fop=_al(a))


# ---------- żołądek ----------
def _res(pts, n):
    """n punktów równo po długości."""
    A = arclen(pts)
    out, j = [], 0
    for i in range(n):
        s = A[-1] * i / (n - 1)
        while j < len(A) - 2 and A[j + 1] < s:
            j += 1
        t = (s - A[j]) / ((A[j + 1] - A[j]) or 1)
        a, b = pts[j], pts[j + 1]
        out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    return out


class Zoladek:
    """Wzorcowa sylwetka haka. s – skala, dx, dy – przesunięcie; X(x), Y(y), p(x, y) – ze współrzędnych wzorca na rysunek."""

    def __init__(z, s=1.0, dx=0, dy=0, szyja=0):
        """szyja – o ile jednostek wzorca wydłużyć przełyk ku górze"""
        z.s, z.dx, z.dy = s, dx, dy
        km = cr_pts(KM[:-1] + [(131, 220.6), (124.5, 221.6)], 10)
        # krzywizna większa: wcięcie wpustowe jest ostre, więc krzywa zaczyna się w nim
        kw = cr_pts(KW[:-1] + [(133, 257.4), (124.5, 254.2)], 10)
        z.km, z.kw = z.T(km), z.T(kw)
        z.srodek = z.p(150, 0)[0]
        # przełyk
        z.pl = z.T(cr_pts(([(161 - szyja * .16, 14 - szyja), (161 - szyja * .11, 14 - szyja / 2)] if szyja else []) + [(161, 14), (164.5, 32), (169.6, 52), (176, 72)], 8))      # brzeg prawy (lewy na rysunku)
        z.pp = z.T(cr_pts(([(180 - szyja * .16, 12 - szyja), (180 - szyja * .11, 12 - szyja / 2)] if szyja else []) + [(180, 12), (184, 30), (190.5, 52), (203, 78)], 8))
        z.top = (170.5 - szyja * .16, 13 - szyja)
        # opuszka dwunastnicy
        z.dg = z.T(cr_pts([(124.5, 221.6), (117, 216.5), (106, 212.5), (92, 211), (76, 213), (60, 217)], 8))
        z.dd = z.T(cr_pts([(124.5, 254.2), (117, 258.6), (106, 262), (92, 263), (76, 263), (60, 264)], 8))
        z.zarys = z.pl[:-1] + z.km + z.kw[::-1] + z.pp[::-1][1:]
        z.d = polyline(_dec(z.zarys)) + 'Z'
        z.poly = Polygon(z.zarys).buffer(0)
        z.sam = z.km + z.kw[::-1]                                       # bez przełyku
        z.sam_poly = Polygon(z.sam).buffer(0)
        z.dwun = z.dg + z.dd[::-1]
        z.kr = z.T([(124.5, 221.6), (121.6, 230), (120.8, 238), (121.6, 246), (124.5, 254.2)])   # rowek odźwiernika
        A = arclen(kw)
        z._L = _res(z.km, 200)
        i0 = next(i for i, q in enumerate(kw) if q[0] >= 274)
        z._G = _res(z.kw[i0:], 200)
        z._G0 = _res(z.kw, 300)

    def p(z, x, y):
        return (x * z.s + z.dx, y * z.s + z.dy)

    def T(z, pts):
        return [z.p(*q) for q in pts]

    def m(z, u, v):
        """Siatka: u 0 (wpust) → 1 (odźwiernik), v 0 (krzywizna mniejsza) → 1 (większa); lekko wypukła ku kolanu."""
        u = min(1, max(0, u))
        i = u * 199
        a, b = int(i), min(199, int(i) + 1)
        t = i - a
        L = [z._L[a][k] * (1 - t) + z._L[b][k] * t for k in (0, 1)]
        G = [z._G[a][k] * (1 - t) + z._G[b][k] * t for k in (0, 1)]
        return (L[0] + (G[0] - L[0]) * v, L[1] + (G[1] - L[1]) * v)

    def linia(z, v, u0=0, u1=1, n=14):
        return [z.m(u0 + (u1 - u0) * i / (n - 1), v) for i in range(n)]

    def dwunastnica(z, S, name='dw', kontur=2.0, moc=.5, op=1):
        """Opuszka dwunastnicy, wygaszona ku lewej stronie rysunku. Rysować PRZED żołądkiem."""
        x0, x1 = z.p(64, 0)[0], z.p(110, 0)[0]
        g = S.lingrad(name + '-f', x0, 0, x1, 0, [(0, 'soft', 0), (.8, 'soft', op), (1, 'soft', op)], 'userSpaceOnUse')
        g1 = S.lingrad(name + '-m', x0, 0, x1, 0, [(0, 'musc', 0), (.7, 'musc', .3 * op), (1, 'musc', .34 * op)], 'userSpaceOnUse')
        gk = S.lingrad(name + '-k', x0, 0, x1, 0, [(0, 'cc', 0), (.75, 'cc', 1), (1, 'cc', 1)], 'userSpaceOnUse')
        d = polyline(_dec(z.dwun)) + 'Z'
        S.path(d, fill=g)
        S.path(d, fill=g1)
        S.add('<g %s>' % S.clip(name + '-c', d))
        gm = S.lingrad(name + '-c2', x0, 0, x1, 0, [(0, 'musc', 0), (.8, 'musc', moc), (1, 'musc', moc)], 'userSpaceOnUse')
        miekka_linia(S, polyline(_dec(z.dd)), gm, 20 * z.s, 5 * z.s, 1, '0 %s' % f(-3 * z.s))
        gb = S.lingrad(name + '-c3', x0, 0, x1, 0, [(0, 'bg', 0), (.8, 'bg', .8), (1, 'bg', .8)], 'userSpaceOnUse')
        miekka_linia(S, polyline(_dec(z.dg)), gb, 8 * z.s, 5 * z.s, 1, '0 %s' % f(7 * z.s))
        S.eg()
        if kontur:
            S.path(polyline(_dec(z.dg)), stroke=gk, sw=kontur)
            S.path(polyline(_dec(z.dd)), stroke=gk, sw=kontur)

    def zoladek(z, S, name='z', baza=(('soft', 1), ('musc', .16)), moc=.62, kontur=2.0, warstwy=None, rzut=.2, fale=True,
                ciemno=.26, rowek=True, blyski=True, cien='musc'):
        s = z.s
        def po():
            if blyski:
                pasmo(S, z.linia(.25, .04, .6, 8), 11 * s, 'bg', .72, 2.4 * s)
                pasmo(S, z.linia(.3, .68, .92, 5), 7 * s, 'bg', .6, 2.4 * s)
                pasmo(S, z.T([(215, 70), (224, 56), (238, 45), (256, 42)]), 9 * s, 'bg', .85, 2.4 * s)

        def w():
            if warstwy:
                warstwy()
            if fale:
                for v, a, b, o in ((.44, .06, .86, .34), (.63, .0, .7, .32), (.8, .1, .76, .26)):
                    pasmo(S, z.linia(v, a, b, 9), 5.5 * s, 'musc', o, 1.8 * s)
                    pasmo(S, z.linia(v - .045, a, b, 9), 4.5 * s, 'bg', o * 1.4, 1.8 * s)
        bryla(S, z.d, name, baza, cien=cien, moc=moc, sk=s, kontur=0, rzut=rzut, ciemno=ciemno, warstwy=w, po=po)
        if rowek:
            # zgrubienie zwieracza i rowek
            miekka_linia(S, smooth(z.T([(128, 223), (125.4, 231), (124.8, 238), (125.4, 246), (128, 254)])), 'bg', 3.4 * s, 1.6 * s, .8)
            miekka_linia(S, smooth(z.kr), 'musc', 4 * s, 1.6 * s, .8)
            S.path(smooth(z.kr), stroke='cc', sw=1.3, sop=.75)
        if kontur:
            S.path(polyline(_dec(z.pl[:-1] + z.km)), stroke='cc', sw=kontur)
            S.path(polyline(_dec(z.pp[:-1] + z.kw)), stroke='cc', sw=kontur)
        z.ujscie(S, kontur)

    def ujscie(z, S, kontur=2.0):
        """Przekrój przełyku u góry."""
        s = z.s
        x, y = z.p(*z.top)
        S.ellipse(x, y, 9.7 * s, 3.3 * s, fill='bg', rot=-6)
        S.ellipse(x, y, 9.7 * s, 3.3 * s, fill='musc', fop=.32, stroke='cc', sw=max(1.1, kontur * .8), rot=-6)
        S.ellipse(x, y + .2 * s, 5.4 * s, 1.5 * s, fill='cc', fop=.55, rot=-6)


def _dec(pts, tol=.09):
    """odchudza łamaną"""
    return list(LineString(pts).simplify(tol).coords)


# ---------- kręgosłup ----------
def kregoslup(S, x, y, s=1.0, kregi=(('Th10', 36), ('Th11', 80), ('Th12', 125), ('L1', 171), ('L2', 218), ('L3', 265), ('L4', 312)), op=.6,
              napisy=(), od=None, do=None, wyrostki=True, nx=None):
    """Bardzo blade kręgi za narządem: x – linia pośrodkowa, y – przesunięcie wzorca (te same współrzędne co żołądek)."""
    S.add('<g style="opacity:%s">' % op)
    g = S.lingrad('kr', x - 27 * s, 0, x + 27 * s, 0, [(0, 'cc', .12), (.3, 'bg', .5), (.55, 'bg', .1), (1, 'cc', .16)], 'userSpaceOnUse')
    for nm, yy in kregi:
        c = yy * s + y
        h = (17 if nm.startswith('Th') else 18.6) * s
        w = (23 if nm.startswith('Th') else 26) * s
        if wyrostki:
            for q in (-1, 1):
                S.path('M%sQ%s %sQ%s %sQ%s %s' % (P((x + q * w * .9, c - h * .45)), P((x + q * w * 1.5, c - h * .62)), P((x + q * w * 1.95, c - h * .25)),
                       P((x + q * w * 2.05, c + h * .02)), P((x + q * w * 1.85, c + h * .1)), P((x + q * w * 1.4, c + h * .05)), P((x + q * w * .9, c + h * .28))),
                       fill='bone', fop=.6, stroke='cc', sw=.8, sop=.25)
        d = 'M%sQ%s %sQ%s %sQ%s %sQ%s %sZ' % (P((x - w, c - h)), P((x, c - h - 2.4 * s)), P((x + w, c - h)), P((x + w * .86, c)), P((x + w, c + h)),
                                             P((x, c + h + 2.4 * s)), P((x - w, c + h)), P((x - w * .86, c)), P((x - w, c - h)))
        S.path(d, fill='bone')
        S.path(d, fill=g)
        S.path(d, stroke='cc', sw=.9, sop=.35)
    # krążki
    for (a, ya), (b, yb) in zip(kregi, kregi[1:]):
        ha = (17 if a.startswith('Th') else 18.6) * s
        hb = (17 if b.startswith('Th') else 18.6) * s
        t, u = ya * s + y + ha + 1.4 * s, yb * s + y - hb - 1.4 * s
        w = (23.5 if b.startswith('Th') else 26) * s
        S.path('M%sQ%s %sQ%s %sQ%s %sQ%s %sZ' % (P((x - w, t)), P((x, t + 2 * s)), P((x + w, t)), P((x + w + 2.2 * s, (t + u) / 2)), P((x + w, u)),
               P((x, u - 2 * s)), P((x - w, u)), P((x - w - 2.2 * s, (t + u) / 2)), P((x - w, t))), fill='soft4', stroke='cc', sw=.7, sop=.25)
    S.eg()
    for nm, yy in kregi:
        if nm in napisy:
            S.text((nx if nx is not None else x), yy * s + y + 4 + (napisy[nm] if isinstance(napisy, dict) else 0), nm, size=11.5, weight=600, anchor='middle', op=.6, halo=False)


def zanik(S, name, y0, y1, y2, y3, d_x=(0, 380)):
    """Maska pionowego wygaszania (0→1 między y0 i y1, 1→0 między y2 i y3)."""
    H = S.h
    g = '<linearGradient id="%s" x1="0" y1="0" x2="0" y2="%s" gradientUnits="userSpaceOnUse">' % (S.id(name + 'g'), f(H))
    for yy, o in ((y0, 0), (y1, 1), (y2, 1), (y3, 0)):
        g += '<stop offset="%s" style="stop-color:var(--fig-bg,#fdfbf2);stop-opacity:%s"/>' % (f(yy / H), o)
    S.defs.append(g + '</linearGradient><mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s">'
                  '<rect x="0" y="0" width="380" height="%s" style="fill:url(#%s)"/></mask>' % (S.id(name), f(H), f(H), S.id(name + 'g')))
    return 'mask="%s"' % S.ref(name)


def strzala(S, pts, w0, w1, kolor='cc', op=.5, grot=13, gr=None):
    """Miękka, zwężana strzałka blokowa wzdłuż krzywej (ogon cienki, koniec szerszy)."""
    c = cr_pts(pts, 14)
    A = arclen(c)
    L = A[-1]
    ci = [q for q, a in zip(c, A) if a <= L - grot * .8]
    d, le, ri = tube(ci, w0, w1)
    a, b = c[-1], ci[-1]
    ux, uy = a[0] - b[0], a[1] - b[1]
    l = math.hypot(ux, uy)
    ux, uy = ux / l, uy / l
    nx, ny = -uy, ux
    g = grot * .62
    head = [le[-1], (b[0] + nx * g - ux * 2, b[1] + ny * g - uy * 2), a, (b[0] - nx * g - ux * 2, b[1] - ny * g - uy * 2), ri[-1]]
    d = polyline(_dec(le) + head + _dec(ri[::-1])) + 'Z'
    S.path(d, fill=gr or kolor, fop=op, stroke=gr or kolor, sw=1.4, sop=op)


def grocik(S, x, y, kat, r=3.4, kolor='bg', op=.95):
    """Biały grocik kierunku krwi na rurce naczynia (kat w stopniach: 0 = w prawo, 90 = w dół)."""
    a = math.radians(kat)
    q = [(r * 1.15, 0), (-r * .8, r * .82), (-r * .35, 0), (-r * .8, -r * .82)]
    P_ = [(x + u * math.cos(a) - v * math.sin(a), y + u * math.sin(a) + v * math.cos(a)) for u, v in q]
    S.path(polyline(P_) + 'Z', fill=kolor, fop=op)


def winieta(S, name, x, y, w, h, r=14, n=12):
    """Maska o miękkich brzegach: widać tylko wnętrze prostokąta, brzegi wygaszają się."""
    q, A0 = '', 0
    for i in range(n):
        d = 1.8 * r - 3.6 * r * i / (n - 1)
        A = _phi(-(d - 1.8 * r / (n - 1)) / r) if i < n - 1 else 1
        a = 1 - (1 - A) / (1 - A0)
        A0 = A
        q += '<rect x="%s" y="%s" width="%s" height="%s" rx="%s" fill-opacity="%s"/>' % (
            f(x - d), f(y - d), f(w + 2 * d), f(h + 2 * d), f(max(1, d + 2 * r)), _al(a))
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s" style="fill:var(--fig-bg,#fdfbf2)">%s</mask>' % (S.id(name), f(S.h), q))
    return 'mask="%s"' % S.ref(name)


def gladka(pts, n=8, closed=True):
    return polyline(_dec(cr_pts(pts, n, closed))) + ('Z' if closed else '')


# ---------- narządy sąsiednie (współrzędne wzorca żołądka) ----------
SLEDZIONA = [(280, 43), (296, 51), (310, 72), (318, 102), (317, 132), (308, 158), (294, 172), (281, 168), (271, 150), (263, 126), (259, 100),
             (260, 74), (267, 53)]
NERKA = [(240, 112), (254, 116), (267, 132), (275, 158), (277, 190), (270, 220), (254, 236), (238, 230), (230, 212), (232, 194), (229, 178),
         (222, 160), (222, 134), (229, 117)]
NADNERCZE = [(219, 91), (227, 93), (236, 104), (242, 116), (232, 119), (223, 130), (214, 140), (207, 139), (206, 124), (211, 104)]
TRZUSTKA_OS = [(108, 262), (124, 256), (142, 244), (158, 226), (178, 212), (204, 199), (230, 184), (256, 167), (279, 151)]
TRZUSTKA_W = [40, 46, 38, 24, 26, 30, 29, 25, 12]


def trzustka_kontur(z, glowa=True):
    """Kontur trzustki z drobnymi zrazikami na brzegu."""
    os_ = z.T(cr_pts(TRZUSTKA_OS, 10))
    n = len(TRZUSTKA_W) - 1

    def w(s, t):
        k = min(n - 1, int(t * n))
        u = t * n - k
        u = u * u * (3 - 2 * u)
        return (TRZUSTKA_W[k] * (1 - u) + TRZUSTKA_W[k + 1] * u) * z.s + 1.5 * z.s * abs(math.sin(s / (5.2 * z.s)))
    p_, *_ = vtube(os_, w, 1.2)
    p_ = p_.union(Point(os_[0]).buffer((20 if glowa is True else glowa) * z.s)).union(Point(os_[-1]).buffer(6 * z.s))
    return p_.buffer(2 * z.s).buffer(-2 * z.s)


def trzustka(S, z, name='tr', kontur=1.4, moc=.5, zr=34, rzut=.16, tnij=None):
    p_ = trzustka_kontur(z)
    p_ = max(p_.geoms, key=lambda q: q.area) if hasattr(p_, 'geoms') else p_
    p_ = p_.intersection(tnij) if tnij is not None else p_
    p_ = max(p_.geoms, key=lambda q: q.area) if hasattr(p_, 'geoms') else p_
    d = polyline(_dec(list(p_.exterior.coords), .15)) + 'Z'
    u = bryla(S, d, name, (('soft3', 1), ('yel', .1)), cien='yel', moc=moc, sk=.62 * z.s, kontur=0, rzut=rzut, ciemno=.18)
    zraziki(S, p_.buffer(-2 * z.s), n=zr, r=5 * z.s, kolor='yel', op=.55, sw=1)
    u(stroke='cc', sw=kontur)
    return p_


def sledziona(S, z, name='sl', kontur=1.6, op=None, rzut=.18):
    d = gladka(z.T(SLEDZIONA))
    bryla(S, d, name, (('soft4', 1), ('mix', .28)), cien='mix', moc=.65, sk=.7 * z.s, kontur=kontur, rzut=rzut,
          blysk=[(smooth(z.T([(300, 72), (308, 92), (311, 116)])), 5 * z.s, .55)])
    return d


def okreznica(S, os_, w, name, kontur=1.6, tasma=True, okres=None, rzut=.16, sk=.7, cien='musc'):
    """Jelito grube: rura z wypukleniami (haustra) i taśmą; os_ – gęste punkty osi."""
    okres = okres or w * .92
    A = arclen(resample(os_, 1.2))[-1]
    n = max(1, round(A / okres))
    ok = A / n

    def ww(s, t):
        return w * (.80 + .20 * abs(math.sin(math.pi * s / ok)) ** .55)
    p_, L, R, pts, Sx = vtube(os_, ww, 1.2)
    p_ = max(p_.geoms, key=lambda q: q.area) if hasattr(p_, 'geoms') else p_
    d = polyline(_dec(list(p_.exterior.coords), .12)) + 'Z'

    def faldy():
        N = normals(pts)
        q = []
        for k in range(1, n):
            i = min(range(len(Sx)), key=lambda j: abs(Sx[j] - k * ok))
            (x, y), (a, b) = pts[i], N[i]
            q.append('M%s %sL%s %s' % (f(x + a * w * .5), f(y + b * w * .5), f(x + a * w * .12), f(y + b * w * .12)))
            q.append('M%s %sL%s %s' % (f(x - a * w * .5), f(y - b * w * .5), f(x - a * w * .12), f(y - b * w * .12)))
        if q:
            miekka_linia(S, ''.join(q), cien, w * .14, 1.2, .6)
    u = bryla(S, d, name, (('soft', 1), ('bone', .5)), cien=cien, moc=.42, sk=sk * w / 26, kontur=0, rzut=rzut, ciemno=.22, warstwy=faldy)
    if tasma:
        S.path(polyline(_dec(pts, .2)), stroke='bg', sw=f(w * .17), sop=.85)
        S.path(polyline(_dec(offset_poly(pts, w * .1), .2)), stroke='cc', sw=.7, sop=.3)
        S.path(polyline(_dec(offset_poly(pts, -w * .1), .2)), stroke='cc', sw=.7, sop=.3)
    u(stroke='cc', sw=kontur)
    return d, pts


# ---------- naczynia żołądka (tętnice i żyły – ta sama geometria) ----------
SLEDZIONA_B = [(322, 46), (337, 56), (351, 80), (357, 110), (353, 140), (340, 163), (326, 174), (316, 169), (314, 152), (319, 134), (318, 114), (311, 94), (307, 72),
               (311, 54)]                       # odsunięta w bok, żeby było widać wnękę
TRZUSTKA_OS_N = [(104, 256), (118, 247), (136, 230), (156, 211), (180, 199), (206, 191), (232, 180), (260, 165), (284, 149)]


def odc(pts, a, b):
    """Wycinek łamanej między ułamkami długości a i b (a > b – w odwrotnym kierunku)."""
    A = arclen(pts)
    n = max(3, int(abs(b - a) * A[-1] / 5))
    q = [point_at(pts, A[-1] * (a + (b - a) * i / (n - 1))) for i in range(n)]
    q[0] = point_at(pts, max(1e-6, A[-1] * a)) if a else pts[0]
    return q


class Galazki:
    """Drobne, rozwidlone gałązki zebrane w kilka ścieżek (mała waga pliku)."""

    def __init__(g, S, kolor, seed=5):
        g.S, g.k, g.r, g.D = S, kolor, _random.Random(seed), {}

    def nitka(g, pts, w):
        g.D.setdefault(round(w, 1), []).append(smooth(pts))

    def dodaj(g, p, kat, L, w=1.7, krzyw=0, odn=2, fala=.07):
        a = math.radians(kat)
        ux, uy, nx, ny = math.cos(a), math.sin(a), -math.sin(a), math.cos(a)
        z = g.r.choice((-1, 1))

        def pt(t, o=0):
            b = krzyw * t * t * L + z * fala * L * math.sin(t * 5.2) + o
            return (p[0] + ux * L * t + nx * b, p[1] + uy * L * t + ny * b)
        g.nitka([pt(t / 6) for t in range(5)], w)
        g.nitka([pt(t / 6) for t in range(3, 7)], w * .68)
        s = g.r.choice((-1, 1))
        for i in range(odn):
            t = .34 + .46 * i / max(1, odn - 1) + g.r.uniform(-.05, .05)
            q, q2 = pt(t), pt(t + .05)
            ka = math.degrees(math.atan2(q2[1] - q[1], q2[0] - q[0])) + s * g.r.uniform(26, 38)
            s = -s
            l = L * (.5 - .22 * t) * g.r.uniform(.85, 1.15)
            b = math.radians(ka)
            c = math.radians(ka - s * -14)
            m = (q[0] + math.cos(b) * l * .5, q[1] + math.sin(b) * l * .5)
            e = (m[0] + math.cos(c) * l * .5, m[1] + math.sin(c) * l * .5)
            v = pt(t - .07)
            g.nitka([v, (q[0] * .9 + m[0] * .1, q[1] * .9 + m[1] * .1), m, e], w * .55)

    def rysuj(g, op=1, obrys=.45):
        S = g.S
        if op != 1:
            S.add('<g style="opacity:%s">' % op)
        for w, d in sorted(g.D.items()):
            if obrys and w > 1:
                S.path(''.join(d), stroke='cc', sw=f(w + 1), sop=obrys)
        for w, d in sorted(g.D.items()):
            S.path(''.join(d), stroke=g.k, sw=f(w))
        if op != 1:
            S.eg()


def poswiata(S, x, y, r, name='po', op=.95, ry=None):
    """Żółte pole zespolenia."""
    if not any('id="%s"' % S.id(name) in q for q in S.defs):
        S.radgrad(name, .5, .5, .5, [(0, 'hi', 1), (.55, 'hi', .85), (1, 'hi', 0)])
    S.ellipse(x, y, r, ry or r, fill='#' + S.id(name) if False else S.ref(name), op=op)


def drzewo(S, rury, kolor, obrys=1.7, swiatlo=.45, gesto=8, tol=.2, bez_konca=()):
    """Układ łączących się naczyń bez szwów: najpierw wszystkie obrysy, potem wnętrza, potem światło. rury: [(punkty, w0, w1)]."""
    C_ = [(_dec(cr_pts(q, gesto), .05), a, b) for q, a, b in rury]
    for dod, k, o in ((obrys, 'cc', .9), (0, kolor, None)):
        for i, (c, a, b) in enumerate(C_):
            if abs(a - b) < .5:
                S.path(polyline(_dec(c, tol * .6)), stroke=k, sw=f((a + b) / 2 + dod), sop=o, cap='butt' if i in bez_konca else 'round')
            else:
                _, L, R = tube(c, a + dod, b + dod)
                S.path(polyline(_dec(L, tol) + _dec(R[::-1], tol)) + 'Z', fill=k, fop=o)
                if i not in bez_konca:
                    S.circle(c[-1][0], c[-1][1], (b + dod) / 2, fill=k, fop=o)
                    S.circle(c[0][0], c[0][1], (a + dod) / 2, fill=k, fop=o)
    if swiatlo:
        for c, a, b in C_:
            if max(a, b) > 2.2:
                S.path(polyline(_dec(offset_poly(c, min(a, b) * .2), tol)), stroke='bg', sw=f(max(.7, min(a, b) * .2)), sop=swiatlo)
