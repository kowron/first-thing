# Wspólne pomocniki zlecenia T15 (przedsionek, warga, zęby): zęby z boku jako relief z mapy wysokości, zapis do seria3, kadr
from _K6_wspolne import *
from _K6_wspolne import _dec, _al
import re as _re
KAT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'seria3')
ROB15 = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'robocze_T15')


def zapis3(S, final=True):
    """krótkie ścieżki względne, powtórki raz w <defs>, wspólne końce kresek; zapis do ryc/seria3 (albo robocze_T15)"""
    t = _re.sub(r' d="([^"]*)"', lambda m: ' d="%s"' % krotka(m.group(1)), S.render())
    t = _re.sub(r'((?:stroke-width|font-size|opacity):)0\.', r'\1.', t)
    ile = {}
    for d in _re.findall(r'<path d="([^"]*)"', t):
        ile[d] = ile.get(d, 0) + 1
    nr, D = {}, ''
    for d, n in ile.items():
        if n > 1 and len(d) > 90:
            nr[d] = '%s-u%d' % (S.fid, len(nr))
            D += '<path id="%s" d="%s"/>' % (nr[d], d)
    t = _re.sub(r'<path d="([^"]*)"', lambda m: '<use href="#%s"' % nr[m.group(1)] if m.group(1) in nr else m.group(0), t)
    t = t.replace(';stroke-linecap:round;stroke-linejoin:round', '').replace('fill:none;', '')
    if '</defs>' not in t:
        t = t.replace('</title>', '</title>\n<defs></defs>', 1)
    i = t.index('</defs>')
    t = t[:i] + D + '</defs><g style="fill:none;stroke-linecap:round;stroke-linejoin:round">' + t[i + 7:].replace('</svg>', '</g></svg>')
    p = os.path.join(KAT if final else ROB15, S.fid + '.svg')
    open(p, 'w', encoding='utf-8').write(t)
    print(S.fid, 'H', S.h, '%.0f KB' % (len(t.encode()) / 1024), p)


# ================= ZĘBY z boku (mm) =================
# x: − ku linii pośrodkowej, + dalej; y: 0 krawędź sieczna / powierzchnia żucia, + ku wierzchołkowi korzenia
SWZ = np.array([-.50, -.40, .77])
SWZ = SWZ / np.linalg.norm(SWZ)


def rzadko(ring, kat=17, dl=1.9, krok=.12):
    """rzadsze punkty zamkniętego obrysu: gęściej na zakrętach, rzadziej na prostych (do gładkiej krzywej)"""
    c = resample(list(ring) + [ring[0]], krok)[:-1]
    n = len(c)
    k = 3
    kr = [math.atan2(c[(i + k) % n][1] - c[i][1], c[(i + k) % n][0] - c[i][0]) for i in range(n)]
    dk = [abs((kr[i] - kr[i - 1] + math.pi) % (2 * math.pi) - math.pi) for i in range(n)]
    out, a, l = [c[0]], 0, 0
    for i in range(1, n - 2):
        a += math.degrees(dk[(i - 1) % n])
        l += krok
        if a > kat or l > dl:
            out.append(c[i])
            a = l = 0
    return out


def rzadko_otw(c, kat=12, dl=16, krok=1.2):
    """jak rzadko, ale dla krzywej otwartej (zachowuje oba końce)"""
    c = resample(list(c), krok)
    out, a, l = [c[0]], 0, 0
    kr = [math.atan2(q[1] - p[1], q[0] - p[0]) for p, q in zip(c, c[2:])]
    for i in range(1, len(c) - 1):
        if 0 < i < len(kr):
            a += abs(math.degrees((kr[i] - kr[i - 1] + math.pi) % (2 * math.pi) - math.pi))
        l += krok
        if a > kat or l > dl:
            out.append(c[i])
            a = l = 0
    if math.hypot(out[-1][0] - c[-1][0], out[-1][1] - c[-1][1]) < krok * 2 and len(out) > 2:
        out.pop()
    return out + [c[-1]]


def rozmyj(A, sg):
    """rozmycie Gaussa (sg w oczkach siatki)"""
    r = max(1, int(3 * sg))
    k = np.exp(-.5 * (np.arange(-r, r + 1) / sg) ** 2)
    k /= k.sum()
    for os_ in (0, 1):
        A = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, mode='edge'), k, 'valid'), os_, A)
    return A


def tasma(c, W_, tol=.2):
    """smuga o zmiennej półszerokości W_ wzdłuż gęstej linii c"""
    N_ = normals(c)
    return polyline(_dec([(p[0] + q[0] * w, p[1] + q[1] * w) for p, q, w in zip(c, N_, W_)], tol) + _dec([(p[0] - q[0] * w, p[1] - q[1] * w) for p, q, w in zip(c, N_, W_)][::-1], tol)) + 'Z'


def _krz(pts, y):
    p = sorted(pts, key=lambda q: q[1])
    return np.interp(y, [q[1] for q in p], [q[0] for q in p])


T_ = {}
T_['gI1'] = dict(ob=[(-4.0, .12), (-1.5, -.02), (1.6, .05), (3.3, .4), (4.05, 1.35), (4.3, 3.0), (4.1, 5.2), (3.65, 7.6), (3.25, 9.6), (3.15, 12.4), (2.95, 15.6), (2.45, 19.4), (1.75, 22.6), (1.05, 24.0), (.25, 23.9), (-.55, 22.4),
                     (-1.5, 19.2), (-2.35, 15.4), (-2.85, 12.3), (-3.1, 9.6), (-3.55, 7.6), (-4.05, 5), (-4.32, 2.4), (-4.3, .7)], ostre=[23, 0],
                 cej=[(-3.3, 9.0), (-1.9, 10.4), (0, 10.85), (1.9, 10.45), (3.4, 9.1)],
                 gr=[(0, 1.9), (1.5, 2.45), (4, 3.1), (6.5, 3.6), (8.6, 3.8), (10.6, 3.55), (12, 3.45), (17, 2.8), (22, 1.7), (24, .4)],
                 rz=[([(-1.4, .4), (-1.2, 6)], .8, -.13), ([(1.5, .5), (1.25, 6)], .8, -.13)])
T_['gC'] = dict(ob=[(-.45, 0), (.45, .42), (1.9, 1.55), (3.35, 2.95), (3.95, 4.2), (3.85, 5.7), (3.3, 7.9), (2.95, 9.6), (2.95, 13), (2.8, 17), (2.45, 21.4), (2.05, 25.2), (1.55, 26.8), (.85, 27.0), (.15, 25.8), (-.95, 21.6),
                    (-2.1, 17), (-2.75, 13), (-2.85, 9.6), (-3.25, 7.6), (-3.7, 5), (-3.8, 3.3), (-3.3, 2.1), (-1.7, .85)], ostre=[],
                cej=[(-3.0, 9.1), (-1.8, 10.3), (0, 10.8), (1.8, 10.5), (3.05, 9.4)],
                gr=[(0, 1.6), (2, 3.0), (5, 4.1), (8.5, 4.7), (10.6, 4.3), (12.5, 4.2), (18, 3.6), (23, 2.5), (27, .5)],
                rz=[([(-.4, .3), (-.15, 4), (0, 8)], .9, .55), ([(-1.9, 2.6), (-1.7, 6)], .8, -.2), ([(1.9, 3.4), (1.7, 6.6)], .8, -.25)])
# przedtrzonowy górny od tyłu: − policzek, + podniebienie
T_['gP1'] = dict(ob=[(-2.45, 0), (-1.55, .75), (-.6, 1.95), (.35, 2.55), (1.2, 2.1), (2.15, 1.3), (2.85, 1.15), (3.75, 1.95), (4.35, 3.6), (4.5, 5.3), (4.25, 7), (3.9, 8.5), (3.8, 9.8), (3.2, 11.2), (1.6, 12.4), (0, 12.6), (-1.6, 12.4), (-3.2, 11.2), (-3.9, 9.8), (-4.0, 8.5), (-4.45, 6.6), (-4.55, 4.9), (-4.15, 2.7), (-3.35, .9)], ostre=[],
                 kor=[([(-2.05, 9.3), (-2.3, 12.6), (-2.85, 16.6), (-2.8, 19.6), (-2.2, 21.8)], [1.95, 1.8, 1.45, 1.05, .6], 2.2),
                      ([(2.0, 9.3), (2.2, 12.4), (2.7, 16.2), (2.6, 18.9), (2.1, 20.9)], [1.85, 1.7, 1.4, 1.0, .6], 2.1)],
                 cej=[(-4.3, 8.9), (-2.4, 7.6), (0, 6.9), (2.2, 7.5), (4.2, 8.9)],
                 gr=[(0, 1.6), (2.5, 2.6), (4.5, 3.4), (7, 3.0), (8.5, 2.6), (12, 2.3)],
                 rz=[([(.05, 7.6), (.05, 12)], 1.0, -.75), ([(-2.45, .3), (-1.9, 3.2)], .9, .3), ([(2.75, 1.5), (2.2, 3.6)], .9, .3), ([(.3, 2.2), (.25, 3.6)], .5, -.35)])
T_['gM1'] = dict(ob=[(-2.55, 0), (-1.5, .55), (-.35, 1.35), (.15, 1.55), (.65, 1.3), (1.7, .55), (2.6, .2), (3.7, .85), (4.7, 1.9), (5.1, 3.2), (4.8, 5.1), (4.35, 7.0), (4.15, 8.3), (3.6, 9.5), (2, 10.2), (0, 10.4), (-2, 10.2), (-3.7, 9.5), (-4.3, 8.3), (-4.4, 7.0), (-4.85, 5.0), (-5.2, 3.0), (-4.85, 1.75), (-3.8, .65)], ostre=[],
                 kor=[([(-2.3, 7.5), (-2.8, 10.6), (-3.9, 14.4), (-4.5, 17.8), (-4.0, 20.6)], [2.1, 1.95, 1.65, 1.25, .75], 2.2),
                      ([(2.4, 7.5), (3.0, 10.6), (4.3, 14.0), (5.45, 17.2), (5.75, 19.7)], [1.8, 1.7, 1.45, 1.1, .7], 1.95)],
                 tyl=[([(.1, 8), (.3, 12), (.65, 16), (.95, 19.4), (1.15, 21.6)], [2.9, 2.7, 2.3, 1.75, 1.0], 2.4)],
                 zatyl=[(-2.2, 1.5), (-1.3, .75), (-.35, .15), (.5, .35), (1.3, .75), (2.0, 1.6)],
                 cej=[(-4.7, 7.0), (-2.6, 7.75), (-.1, 7.35), (2.4, 7.75), (4.6, 7.0)],
                 gr=[(0, 1.5), (1.5, 2.6), (4, 3.7), (6, 4.0), (7.6, 3.5), (9.5, 3.2)],
                 rz=[([(.15, .6), (.1, 3.6), (.05, 5.2)], .62, -.85), ([(-2.5, .3), (-2.35, 5)], 1.1, .45), ([(2.5, .5), (2.3, 5)], 1.1, .4), ([(0, 7.8), (0, 11)], 1.1, -.9)])
T_['dI1'] = dict(ob=[(-2.55, .1), (0, -.03), (2.55, .1), (2.68, .8), (2.6, 2.6), (2.25, 5.2), (1.88, 7.6), (1.72, 9.2), (1.72, 12), (1.6, 15.5), (1.2, 19), (.7, 21.6), (.15, 22.5), (-.35, 22.3), (-.85, 21.0), (-1.3, 18.6),
                     (-1.65, 15.2), (-1.75, 12), (-1.72, 9.2), (-1.88, 7.6), (-2.25, 5.2), (-2.6, 2.6), (-2.68, .8)], ostre=[22, 0, 2, 3],
                 cej=[(-1.85, 8.3), (-1.0, 9.4), (0, 9.7), (1.0, 9.4), (1.85, 8.3)],
                 gr=[(0, 1.2), (1.5, 1.9), (4.5, 2.7), (8, 3.2), (9.8, 2.9), (13, 2.7), (18, 1.9), (22.5, .4)], rz=[])
T_['dC'] = dict(ob=[(-.6, 0), (.35, .4), (1.7, 1.5), (2.85, 2.8), (3.35, 4.1), (3.25, 5.7), (2.9, 8.2), (2.65, 10.4), (2.7, 13), (2.7, 16.4), (2.45, 20), (2.1, 23.2), (1.6, 24.5), (.95, 24.7), (.25, 23.5), (-.75, 20),
                    (-1.8, 16.2), (-2.4, 13), (-2.55, 10.4), (-2.8, 8), (-3.15, 5), (-3.3, 2.9), (-2.95, 1.75), (-1.7, .75)], ostre=[],
                cej=[(-2.65, 9.9), (-1.6, 11.3), (0, 11.8), (1.6, 11.4), (2.75, 10.2)],
                gr=[(0, 1.5), (2, 2.7), (5, 3.6), (9, 4.1), (11.4, 3.8), (13, 3.7), (18, 3.0), (22, 2.0), (24.7, .5)],
                rz=[([(-.55, .3), (-.35, 4), (-.2, 8)], .85, .42), ([(1.6, 3.2), (1.4, 6.6)], .75, -.18)])
T_['dP1'] = dict(ob=[(-1.35, 0), (-.5, .55), (.3, 1.75), (1.05, 3.0), (1.75, 3.35), (2.4, 2.95), (3.05, 3.1), (3.6, 4.1), (3.7, 5.4), (3.4, 7), (3.05, 8.4), (3.0, 10.4), (2.75, 13.2), (2.1, 16.8), (1.25, 20), (.55, 21.5), (-.15, 21.6), (-.85, 20.4),
                     (-1.85, 17), (-2.7, 13.4), (-3.1, 10.4), (-3.3, 8.6), (-3.85, 6.9), (-4.05, 5.2), (-3.6, 2.9), (-2.45, .8)], ostre=[],
                 cej=[(-3.6, 8.7), (-2.0, 7.7), (-.1, 7.2), (1.8, 7.5), (3.3, 8.4)],
                 gr=[(0, 1.5), (2.5, 2.7), (5, 3.4), (7.5, 3.1), (10, 2.9), (15, 2.3), (19, 1.5), (21.6, .4)],
                 rz=[([(-1.4, .4), (-1.0, 4)], 1.0, .35), ([(1.6, 3.0), (1.3, 4.6)], .55, -.35), ([(-.1, 10), (-.05, 17)], .8, -.28)])
T_['dM1'] = dict(ob=[(-3.5, .15), (-2.5, .55), (-1.65, 1.2), (-1.35, 1.35), (-1.0, 1.15), (-.2, .4), (.55, .15), (1.4, .5), (2.2, 1.25), (2.5, 1.45), (2.85, 1.3), (3.6, .95), (4.2, .95), (5.0, 1.75), (5.6, 3.1), (5.45, 4.5), (4.95, 6.0), (4.7, 7.3), (4.5, 8.4), (3.8, 9.4), (2, 10.1), (0, 10.3), (-2, 10.1), (-3.8, 9.4), (-4.6, 8.4), (-4.8, 7.3), (-5.1, 5.6), (-5.65, 3.6), (-5.45, 2.1), (-4.6, .8)], ostre=[],
                 kor=[([(-2.3, 7.5), (-2.7, 10.6), (-2.85, 14.2), (-2.25, 17.4), (-1.25, 20.1)], [2.45, 2.25, 1.9, 1.45, .85], 2.3),
                      ([(2.4, 7.5), (2.85, 10.4), (3.85, 13.7), (5.05, 16.7), (6.1, 19.0)], [2.25, 2.0, 1.6, 1.2, .7], 2.05)],
                 zatyl=[(-5.0, 2.4), (-4.2, .7), (-3.1, -.55), (-2.4, -.62), (-1.4, .1), (-.4, .75), (.5, .25), (1.6, -.45), (2.3, -.4), (3.4, .5), (4.6, 1.6)],
                 cej=[(-5.0, 7.0), (-2.8, 7.85), (-.1, 7.5), (2.6, 7.95), (4.9, 7.1)],
                 gr=[(0, 1.6), (1.5, 2.7), (4, 3.8), (6, 4.05), (7.6, 3.5), (9.5, 3.2)],
                 rz=[([(-1.4, .5), (-1.3, 3.8), (-1.25, 5.3)], .6, -.85), ([(2.5, .7), (2.35, 3.2), (2.2, 4.4)], .55, -.7), ([(-3.3, .5), (-3.0, 5)], 1.0, .4),
                     ([(.55, .5), (.55, 5)], 1.0, .4), ([(3.95, 1.3), (3.7, 5)], .8, .35), ([(.1, 7.9), (.1, 11)], 1.1, -.9)])


T_['gI2'] = dict(ob=[(-3.05, .15), (-.9, -.02), (1.1, .12), (2.35, .6), (3.0, 1.6), (3.2, 3.2), (3.0, 5.2), (2.65, 7.4), (2.4, 9.2), (2.3, 13), (2.0, 17), (-1.8, 17), (-2.2, 13), (-2.35, 9.2), (-2.7, 7.2), (-3.1, 4.6), (-3.3, 2.4), (-3.3, .8)], ostre=[17, 0],
                 cej=T_['gI1']['cej'], gr=[(0, 1.7), (1.5, 2.2), (4, 2.9), (6.5, 3.4), (8.6, 3.6), (10.6, 3.4), (17, 2.8)], rz=[])
T_['gPb'] = dict(ob=[(-.35, 0), (.7, .3), (1.9, 1.05), (3.0, 2.0), (3.5, 3.2), (3.35, 4.9), (2.85, 6.9), (2.5, 8.5), (2.4, 12), (2.2, 16), (-2.2, 16), (-2.4, 12), (-2.5, 8.5), (-2.9, 6.9), (-3.4, 4.8), (-3.5, 2.9), (-2.95, 1.6), (-1.6, .6)], ostre=[],
                 cej=[(-3, 8), (0, 9), (3, 8)], gr=[(0, 1.6), (2, 2.8), (5, 3.8), (8, 4.0), (10, 3.6), (16, 3)],
                 rz=[([(-.35, .3), (-.1, 6)], 1.0, .45), ([(-2.1, 2.4), (-1.9, 6)], .8, -.18), ([(2.1, 2.7), (1.9, 6)], .8, -.2)])
T_['dPb'] = dict(T_['gPb'], ob=[(-.25, 0), (.8, .3), (2.0, 1.0), (3.05, 1.8), (3.5, 3.1), (3.2, 4.9), (2.75, 6.9), (2.45, 8.5), (2.4, 12), (2.2, 16), (-2.2, 16), (-2.4, 12), (-2.45, 8.5), (-2.8, 6.9), (-3.25, 4.8), (-3.5, 2.8), (-2.95, 1.5), (-1.6, .6)])
T_['dI2'] = dict(T_['dI1'], ob=[(-2.8, .1), (0, -.02), (1.9, .2), (2.8, .75), (3.05, 1.7), (2.85, 3.2), (2.45, 5.6), (2.1, 7.6), (1.9, 9.2), (1.85, 12), (1.75, 16), (-1.75, 16), (-1.85, 12), (-1.9, 9.2), (-2.1, 7.6), (-2.5, 5.2), (-2.85, 2.6), (-2.95, .8)], ostre=[17, 0])


def obrys_pts(ob, ostre=(), n=7):
    """gładki zamknięty obrys; przy punktach „ostre” krzywa zaokrągla się na krótkim odcinku (ostry kąt korony)"""
    if not ostre:
        return cr_pts(ob, n, True)[:-1]
    Q = []
    m = len(ob)
    for i, p in enumerate(ob):
        if i in ostre:
            a, b = ob[i - 1], ob[(i + 1) % m]
            for q, w in ((a, .4), (b, .4)):
                L = math.hypot(q[0] - p[0], q[1] - p[1])
                k = min(w / L, .45)
                Q.append((p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k))
        else:
            Q.append(p)
    return cr_pts(Q, n, True)[:-1]


def _tuba(X, Y, os_, hw, b):
    """korzeń jako stożek o osi os_ i półszerokościach hw; zwraca (Z, wielokąt)"""
    c = cr_pts(os_, 14)
    A = arclen(c)
    kn = arclen(os_)
    w = np.interp([a / A[-1] * kn[-1] for a in A], kn, hw)
    r = max(1.0, 1.7 * hw[-1])
    w = [q * math.sqrt(max(.02, 1 - max(0, (a - (A[-1] - r)) / r) ** 2)) for q, a in zip(w, A)]
    ln = LineString(c)
    P_ = shapely.points(X, Y)
    d = shapely.distance(P_, ln)
    s = shapely.line_locate_point(ln, P_)
    W_ = np.interp(s, A, w)
    # zaokrąglony wierzchołek
    Z = b * (W_ / hw[0]) * np.sqrt(np.clip(1 - (d / W_) ** 2, 0, 1))
    N = normals(c)
    L = [(p[0] + n[0] * q, p[1] + n[1] * q) for p, n, q in zip(c, N, w)]
    R = [(p[0] - n[0] * q, p[1] - n[1] * q) for p, n, q in zip(c, N, w)]
    g = Polygon(L + R[::-1]).buffer(0)
    g = max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') else g
    return np.where(d < W_, Z, 0), g


class ZabBok:
    """Ząb widziany z boku. m(x, y) – z mm na rysunek; g_* – wielokąty w mm; Z – mapa wysokości."""

    def __init__(z, typ, cx, y0, sk, zn, h=.12, lustro=1, fx=1, ciecie=None):
        """y0 – poziom powierzchni żucia na rysunku; zn = −1 korzeń ku górze (szczęka), +1 ku dołowi (żuchwa); lustro = −1: strona prawa ciała"""
        t = T_[typ]
        if ciecie:                                  # sama korona z kawałkiem szyjki (resztę zakrywa dziąsło)
            t = dict(t, tyl=[], kor=[], zatyl=None)
        z.fx = fx
        z.t, z.cx, z.y0, z.sk, z.zn, z.lu, z.h = t, cx, y0, sk, zn, lustro, h
        kor = Polygon(obrys_pts(t['ob'], t.get('ostre', ()))).buffer(0)
        if ciecie:
            kor = kor.intersection(box(-9, -3, 9, ciecie))
        z.G = [kor]
        a, b, c, d = kor.bounds
        for o, hw, _ in t.get('kor', []) + t.get('tyl', []):
            a, c, d = min(a, min(p[0] for p in o) - 2.5), max(c, max(p[0] for p in o) + 2.5), max(d, max(p[1] for p in o) + 1)
        xs, ys = np.arange(a - .5, c + .5 + h, h), np.arange(min(b, -1.2) - .5, d + .5 + h, h)
        z.x0, z.yy0 = xs[0], ys[0]
        X, Y = np.meshgrid(xs, ys)
        z.X, z.Y = X, Y
        # przekrój w wierszach: lewy i prawy brzeg obrysu
        E = list(kor.exterior.coords)
        B = np.interp(ys, *zip(*[(q, v) for q, v in t['gr']]))[:, None]
        # odległość od brzegu / półszerokość w wierszu -> przekrój eliptyczny (spłaszczony na koronie)
        zz = np.zeros(X.shape)
        for j, yy in enumerate(ys):
            q = kor.intersection(LineString([(xs[0] - 1, yy), (xs[-1] + 1, yy)]))
            if q.is_empty or q.length == 0:
                continue
            u, _, v, _ = q.bounds
            tt = np.clip((xs - u) / (v - u) * 2 - 1, -1, 1)
            n = 2.7 if yy < 7 else 2.7 - .7 * min(1, (yy - 7) / 5)
            zz[j] = (1 - np.abs(tt) ** n) ** (1 / n)
        dk = odl(X, Y, kor.boundary)
        wn = shapely.contains_xy(kor, X, Y)
        brz = np.clip(dk / 1.1, 0, 1)
        Z = B * zz * np.sqrt(np.clip(1 - (1 - brz) ** 2, 0, 1)) ** .55
        Z = np.where(wn, Z, 0)
        for ln, w, amp in t.get('rz', []):
            q = odl(X, Y, LineString(cr_pts(ln, 8)))
            Z = Z + np.where(wn, amp * np.exp(-(q / w) ** 2) * np.clip(dk / .9, 0, 1), 0)
        M = [Z]
        for o, hw, b_ in t.get('kor', []):
            q, g = _tuba(X, Y, o, hw, b_)
            M.append(q)
            z.G.append(g)
        if len(M) > 1:
            # trzon korzeni przechodzi miękko w korzenie
            y1 = max(p[1] for p in t['ob'])
            wyg = np.clip((y1 + .3 - Y) / 2.2, 0, 1)
            Z = smax([M[0] * wyg] + M[1:], .35) - .35 * math.log(len(M))
        r = 0 if not t.get('kor') else 1.05
        z.g = unary_union(z.G).buffer(r).buffer(-r)
        z.g = max(z.g.geoms, key=lambda q: q.area) if hasattr(z.g, 'geoms') else z.g
        Z = rozmyj(Z, .24 / h)
        z.Z = Z
        z.TY = []
        for o, hw, b_ in t.get('tyl', []):
            q, g = _tuba(X, Y, o, hw, b_)
            z.TY.append((q, g))
        cj = cr_pts(t['cej'], 8)
        z.cej = cj
        z.szk = Polygon([(cj[0][0] - 6, cj[0][1])] + cj + [(cj[-1][0] + 6, cj[-1][1]), (cj[-1][0] + 6, -6), (cj[0][0] - 6, -6)]).buffer(0)
        z.kor = z.g.intersection(z.szk)
        z.korz = z.g.difference(z.szk)

    def m(z, p):
        return (z.cx + p[0] * z.sk * z.lu * z.fx, z.y0 + p[1] * z.sk * z.zn)

    def d(z, g, tol=.06, gladko=False):
        out = ''
        for q in (g.geoms if hasattr(g, 'geoms') else [g]):
            if q.is_empty or q.area < .05:
                continue
            for r in [q.exterior] + list(q.interiors):
                if gladko:
                    c = [z.m(p) for p in rzadko(list(r.coords)[:-1])]
                else:
                    c = [z.m(p) for p in list(LineString(r.coords).simplify(tol / 3).coords)[:-1]]
                out += smooth(c, True) if gladko else polyline(c) + 'Z'
        return out

    def swiatlo(z, Z=None):
        Z = z.Z if Z is None else Z
        gy, gx = np.gradient(Z, z.h)
        gx, gy = gx * z.lu / z.fx, gy * z.zn
        n = np.sqrt(gx ** 2 + gy ** 2 + 1)
        nx, ny, nz = -gx / n, -gy / n, 1 / n
        sw = SWZ
        L = nx * sw[0] + ny * sw[1] + nz * sw[2]
        H = sw + np.array([0, 0, 1.])
        H = H / np.linalg.norm(H)
        sp = np.clip(nx * H[0] + ny * H[1] + nz * H[2], 0, 1)
        return L, sp

    def rozciagnij(z, A, gdzie, zapas=.7, wygl=1.7):
        """wartości spoza obszaru wzięte z najbliższego punktu wewnątrz (warstwice wychodzą poza brzeg, przycina je clipPath)"""
        w = shapely.contains_xy(gdzie.buffer(-.12), z.X, z.Y)
        if not w.any():
            return A
        A = np.where(w, A, 0.)
        W_ = w.astype(float)
        for _ in range(400):
            if W_.all():
                break
            SA = sum(np.roll(A * W_, k, o) for k in (1, -1) for o in (0, 1))
            SN = sum(np.roll(W_, k, o) for k in (1, -1) for o in (0, 1))
            n = (W_ == 0) & (SN > 0)
            A = np.where(n, SA / np.maximum(SN, 1), A)
            W_ = np.where(n, 1., W_)
        A = rozmyj(A, wygl)
        z.ram = gdzie.buffer(zapas).simplify(.25)
        return A

    def pas(z, A, lev, wiecej=False, tol=.05, minp=.5):
        """obszar A < lev (albo > lev) – ścieżka na rysunku; NaN = poza obszarem"""
        out = ''
        G_ = None
        for r in sorted(warstwica(A if wiecej else -A, lev if wiecej else -lev, z.x0, z.yy0, z.h), key=lambda r: -abs(Polygon(r).area)):
            q = Polygon(r).buffer(0)
            if q.area >= minp:
                G_ = q if G_ is None else G_.symmetric_difference(q)      # otwory: reguła parzystości
        if G_ is None:
            return ''
        G_ = G_.intersection(z.ram)
        for g in (G_.geoms if hasattr(G_, 'geoms') else [G_]):
            if not hasattr(g, 'exterior') or g.area < minp:
                continue
            for r in [g.exterior] + [r for r in g.interiors if Polygon(r).area >= minp * .7]:
                c = list(LineString(r.coords).simplify(tol).coords)[:-1]
                if len(c) > 3:
                    out += polyline([z.m(p) for p in c]) + 'Z'
        return out


SZKLIWO = [(.80, 'ven', .07), (.69, 'ven', .08), (.57, 'ven', .10), (.44, 'ven', .12), (.29, 'cc', .10), (.10, 'cc', .13)]
KORZEN = [(.84, 'yel', .10), (.73, 'yel', .11), (.60, 'yel', .13), (.45, 'yel', .15), (.28, 'cc', .10), (.08, 'cc', .13)]
EO = 'fill-rule="evenodd"'


KORONA = [(.80, 'ven', .09), (.64, 'ven', .13), (.46, 'ven', .15), (.22, 'cc', .16)]


def rysuj_korone(S, z, nm, kontur=1.2, tol=.17, cien=None, mrok=0):
    """sama korona (widok od przodu przy zwartych szczękach); cien – ścieżka cienia zębów górnych na dolnych"""
    u = uzyj(S, nm, smooth([z.m(p) for p in rzadko(list(z.g.exterior.coords)[:-1], 24, 2.6)], True))
    u(fill='bg')
    u(fill='soft3', fop=.16)
    S.add('<g %s>' % u.clip)
    L, sp = z.swiatlo()
    A = z.rozciagnij(L, z.g)
    for lev, k, o in KORONA[:3 if z.fx < .87 else 4]:
        q = z.pas(A, lev, tol=tol)
        if q:
            S.path(q, fill=k, fop=_al(o), attrs=EO)
    A = z.rozciagnij(sp, z.g.buffer(-.3), 0)
    q = z.pas(A, .985, True, minp=.3, tol=tol)
    if q:
        S.path(q, fill='bg', fop=.9, attrs=EO)
    if cien:
        S.path(cien, stroke='cc', sw=5, sop=.12)
        S.path(cien, stroke='cc', sw=2.6, sop=.16)
    if mrok:
        u(fill='cc', fop=_al(mrok))
    S.eg()
    u(stroke='cc', sw=kontur)


class Teren:
    """Miękka powierzchnia (błona śluzowa) jako mapa wysokości w układzie rysunku; pasy światła przycinane do pól."""

    def __init__(t, x0, y0, x1, y1, h=1.3):
        t.h, t.x0, t.y0 = h, x0, y0
        t.X, t.Y = np.meshgrid(np.arange(x0, x1 + h, h), np.arange(y0, y1 + h, h))
        t.Z = np.zeros(t.X.shape)

    def odl(t, pts):
        return odl(t.X, t.Y, LineString(pts))

    def w(t, g):
        return shapely.contains_xy(g, t.X, t.Y)

    def swiatlo(t, sw=None, wygl=1.0):
        sw = SWZ if sw is None else sw
        gy, gx = np.gradient(rozmyj(t.Z, wygl), t.h)
        n = np.sqrt(gx ** 2 + gy ** 2 + 1)
        t.L = (-gx * sw[0] - gy * sw[1] + sw[2]) / n
        H = sw + np.array([0, 0, 1.])
        H = H / np.linalg.norm(H)
        t.sp = np.clip((-gx * H[0] - gy * H[1] + H[2]) / n, 0, 1)
        return t.L

    def pas(t, S, A, lev, kolor, op, wiecej=False, tol=.4, minp=14, ram=None):
        G_ = None
        for r in sorted(warstwica(A if wiecej else -A, lev if wiecej else -lev, t.x0, t.y0, t.h), key=lambda r: -abs(Polygon(r).area)):
            q = Polygon(r).buffer(0)
            if q.area >= minp:
                G_ = q if G_ is None else G_.symmetric_difference(q)
        if G_ is None:
            return
        if ram is not None:
            G_ = G_.intersection(ram)
        out = ''
        for g in (G_.geoms if hasattr(G_, 'geoms') else [G_]):
            if not hasattr(g, 'exterior') or g.area < minp:
                continue
            for r in [g.exterior] + [r for r in g.interiors if Polygon(r).area >= minp * .7]:
                c = list(LineString(r.coords).simplify(tol).coords)[:-1]
                if len(c) > 3:
                    out += polyline(c) + 'Z'
        if out:
            S.path(out, fill=kolor, fop=_al(op), attrs=EO)


def rysuj_zab(S, z, nm, kontur=1.7, rzut=True, tol=.065):
    """pełny ząb: tylne części (korzeń podniebienny, guzki w głębi), korzenie, korona, szyjka, błyski"""

    def pasy(A, P_, reg):
        A = z.rozciagnij(A, reg)
        for lev, k, o in P_:
            q = z.pas(A, lev, tol=tol)
            if q:
                S.path(q, fill=k, fop=_al(o), attrs=EO)
    for i, (Z, g) in enumerate(z.TY):
        u = uzyj(S, '%s-t%d' % (nm, i), z.d(g, .08, True))
        if rzut:
            u('transform="translate(2 2.6)"', fill='cc', fop=.1)
        u(fill='bone')
        u(fill='soft3', fop=.75)
        S.add('<g %s>' % u.clip)
        pasy(z.swiatlo(Z)[0], KORZEN, g)
        S.eg()
        u(fill='yel', fop=.12)
        S.path(z.d(z.g.buffer(.5).intersection(g), .1), fill='cc', fop=.14)
        u(stroke='cc', sw=kontur * .8, sop=.85)
    if z.t.get('zatyl'):
        q = Polygon(cr_pts(z.t['zatyl'], 6) + [(z.t['zatyl'][-1][0], 3), (z.t['zatyl'][0][0], 3)]).buffer(0)
        u = uzyj(S, nm + '-z', z.d(q, .1, True))
        u(fill='bg')
        u(fill='ven', fop=.2)
        u(stroke='cc', sw=kontur * .75, sop=.8)
    u = uzyj(S, nm, z.d(z.g, .08, True))
    if rzut:
        u('transform="translate(2 2.6)"', fill='cc', fop=.1)
    u(fill='bone')
    u(fill='soft3', fop=.75)
    S.add('<g %s>' % u.clip)
    L, sp = z.swiatlo()
    pasy(L, KORZEN, z.korz)
    cj = _dec(z.cej, .03)
    S.path(smooth([z.m((p[0], p[1] + .3)) for p in cj]), stroke='yel', sw=f(.75 * z.sk), sop=.3)
    a, b, c, d = z.g.bounds
    kd = 'M%sL%s' % (P(z.m((a - 1, b - 1)), z.m((a - 1, cj[0][1]))).replace(' ', ' '), smooth([z.m(p) for p in cj])[1:]) + 'L%sL%sZ' % (P(z.m((c + 1, cj[-1][1]))), P(z.m((c + 1, b - 1))))
    k = uzyj(S, nm + '-k', kd)
    k(fill='bg')
    k(fill='ven', fop=.045)
    S.add('<g %s>' % k.clip)
    pasy(L, SZKLIWO, z.kor)
    A = z.rozciagnij(sp, z.kor.buffer(-.3), 0)
    for lev, o in ((.965, .55), (.988, .9)):
        q = z.pas(A, lev, True, minp=.3, tol=tol)
        if q:
            S.path(q, fill='bg', fop=o, attrs=EO)
    S.eg()
    S.path(smooth([z.m(p) for p in cj]), stroke='cc', sw=1.05, sop=.6)
    S.eg()
    u(stroke='cc', sw=kontur)
