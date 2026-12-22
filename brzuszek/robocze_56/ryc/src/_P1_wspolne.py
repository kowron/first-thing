# Wspólne kształty zlecenia P1 (żołądek i żyła wrotna): sylwetka żołądka, światło, kręgosłup, śledziona, trzustka, strzałki
import sys, math
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc')
from ryclib import *
from shapely import affinity

KM = [(176, 72), (181, 92), (186, 112), (189, 140), (190, 170), (188, 200), (182, 222), (171, 232), (157, 230), (140, 224), (122, 220)]
KW = [(203, 78), (209, 70), (222, 44), (248, 32), (274, 44), (290, 76), (296, 116), (294, 160), (285, 206), (266, 246),
      (238, 272), (208, 281), (178, 276), (150, 264), (122, 256)]


# ---------- światło ----------
def rozmycie(S, r):
    """Filtr rozmycia (jeden na promień); zwraca atrybut filter=…"""
    n = 'b%s' % str(r).replace('.', '_')
    if not any('id="%s"' % S.id(n) in q for q in S.defs):
        S.defs.append('<filter id="%s" filterUnits="userSpaceOnUse" x="-30" y="-30" width="440" height="%s" '
                      'color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="%s"/></filter>' % (S.id(n), f(S.h + 60), r))
    return 'filter="%s"' % S.ref(n)


def uzyj(S, name, d):
    """Kształt zapisany raz w <defs>; zwraca funkcję rysującą go z podanym stylem (oszczędza wagę pliku)."""
    S.defs.append('<path id="%s" d="%s"/><clipPath id="%s"><use href="#%s"/></clipPath>' % (S.id(name), d, S.id(name + '-c'), S.id(name)))

    def u(attrs='', **kw):
        S.add('<use href="#%s"%s style="%s"/>' % (S.id(name), (' ' + attrs) if attrs else '', S._st(**kw)))
    u.clip = 'clip-path="%s"' % S.ref(name + '-c')
    return u


def cien_swiatlo(S, u, cien='musc', moc=.6, sk=1.0, swiatlo=.75, ciemno=.3):
    """Rozmyte pasy cienia (prawo-dół) i światła (lewo-góra); wywoływać w przycięciu do kształtu."""
    S.add('<g %s>' % rozmycie(S, f(6.5 * sk)))
    u('transform="translate(%s %s)"' % (f(-6 * sk), f(-7 * sk)), stroke=cien, sw=f(30 * sk), sop=moc)
    u('transform="translate(%s %s)"' % (f(6.5 * sk), f(8 * sk)), stroke='bg', sw=f(17 * sk), sop=swiatlo)
    u('transform="translate(%s %s)"' % (f(-2.5 * sk), f(-3 * sk)), stroke='cc', sw=f(9 * sk), sop=ciemno)
    S.eg()


def bryla(S, d, name, baza=(('soft', 1),), cien='musc', moc=.6, sk=1.0, kontur=2.0, rzut=.2, swiatlo=.75, ciemno=.3,
          warstwy=None, blysk=None, kop=None, podklad=True, po=None):
    """Bryła z miękkim światłem z lewej-góry (rozmyte pasy wewnątrz kształtu). warstwy – funkcja rysująca pod cieniem
    (już w przycięciu do kształtu); po – funkcja rysująca na cieniu; blysk – [(d, szer, op)] rozmyte błyski."""
    u = uzyj(S, name, d)
    if rzut:
        u('transform="translate(%s %s)" %s' % (f(2.6 * sk), f(4.2 * sk), rozmycie(S, f(2.6 * sk))), fill='cc', fop=rzut)
    if podklad:
        u(fill='bg')
    for k, o in baza:
        u(fill=k, fop=o)
    S.add('<g %s>' % u.clip)
    if warstwy:
        warstwy()
    cien_swiatlo(S, u, cien, moc, sk, swiatlo, ciemno)
    if blysk:
        S.add('<g %s>' % rozmycie(S, f(2.8 * sk)))
        for q, w, o in blysk:
            S.path(q, stroke='bg', sw=f(w), sop=o)
        S.eg()
    if po:
        po()
    S.eg()
    if kontur:
        u(stroke=kop or 'cc', sw=kontur)
    return u


def pasmo(S, pts, w, kolor, op):
    """Smuga zwężona na obu końcach (wgłębienie, błysk)."""
    c = cr_pts(pts, 8)
    n = len(c)
    N = normals(c)
    W = [w / 2 * math.sin(math.pi * i / (n - 1)) ** .8 for i in range(n)]
    L = [(p[0] + q[0] * k, p[1] + q[1] * k) for p, q, k in zip(c, N, W)]
    R = [(p[0] - q[0] * k, p[1] - q[1] * k) for p, q, k in zip(c, N, W)]
    S.path(polyline(_dec(L + R[::-1], .15)) + 'Z', fill=kolor, fop=op)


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

    def __init__(z, s=1.0, dx=0, dy=0):
        z.s, z.dx, z.dy = s, dx, dy
        km = cr_pts(KM[:-1] + [(131, 220.6), (124.5, 221.6)], 10)
        # krzywizna większa: wcięcie wpustowe jest ostre, więc krzywa zaczyna się w nim
        kw = cr_pts(KW[:-1] + [(133, 257.4), (124.5, 254.2)], 10)
        z.km, z.kw = z.T(km), z.T(kw)
        z.srodek = z.p(150, 0)[0]
        # przełyk
        z.pl = z.T(cr_pts([(161, 14), (164.5, 32), (169.6, 52), (176, 72)], 8))      # brzeg prawy (lewy na rysunku)
        z.pp = z.T(cr_pts([(180, 12), (184, 30), (190.5, 52), (203, 78)], 8))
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
        S.add('<g %s><g %s>' % (S.clip(name + '-c', d), rozmycie(S, f(5 * z.s))))
        gm = S.lingrad(name + '-c2', x0, 0, x1, 0, [(0, 'musc', 0), (.8, 'musc', moc), (1, 'musc', moc)], 'userSpaceOnUse')
        S.path(polyline(_dec(z.dd)), stroke=gm, sw=f(20 * z.s), attrs='transform="translate(0 %s)"' % f(-3 * z.s))
        gb = S.lingrad(name + '-c3', x0, 0, x1, 0, [(0, 'bg', 0), (.8, 'bg', .8), (1, 'bg', .8)], 'userSpaceOnUse')
        S.path(polyline(_dec(z.dg)), stroke=gb, sw=f(8 * z.s), attrs='transform="translate(0 %s)"' % f(7 * z.s))
        S.eg(), S.eg()
        if kontur:
            S.path(polyline(_dec(z.dg)), stroke=gk, sw=kontur)
            S.path(polyline(_dec(z.dd)), stroke=gk, sw=kontur)

    def zoladek(z, S, name='z', baza=(('soft', 1), ('musc', .16)), moc=.62, kontur=2.0, warstwy=None, rzut=.2, fale=True,
                ciemno=.26, rowek=True, blyski=True, cien='musc'):
        s = z.s
        def po():
            if blyski:
                S.add('<g %s>' % rozmycie(S, f(2.4 * s)))
                pasmo(S, z.linia(.25, .04, .6, 8), 11 * s, 'bg', .72)
                pasmo(S, z.linia(.3, .68, .92, 5), 7 * s, 'bg', .6)
                pasmo(S, z.T([(215, 70), (224, 56), (238, 45), (256, 42)]), 9 * s, 'bg', .85)
                S.eg()

        def w():
            if warstwy:
                warstwy()
            if fale:
                S.add('<g %s>' % rozmycie(S, f(1.8 * s)))
                for v, a, b, o in ((.44, .06, .86, .42), (.63, .0, .7, .38), (.8, .1, .76, .3)):
                    pasmo(S, z.linia(v, a, b, 9), 5.5 * s, 'musc', o)
                    pasmo(S, z.linia(v - .045, a, b, 9), 4.5 * s, 'bg', f(o * 1.4))
                S.eg()
        bryla(S, z.d, name, baza, cien=cien, moc=moc, sk=s, kontur=0, rzut=rzut, ciemno=ciemno, warstwy=w, po=po)
        if rowek:
            # zgrubienie zwieracza i rowek
            S.add('<g %s>' % rozmycie(S, f(1.6 * s)))
            S.path(smooth(z.T([(128, 223), (125.4, 231), (124.8, 238), (125.4, 246), (128, 254)])), stroke='bg', sw=f(3.4 * s), sop=.8)
            S.path(smooth(z.kr), stroke='musc', sw=f(4 * s), sop=.8)
            S.eg()
            S.path(smooth(z.kr), stroke='cc', sw=1.3, sop=.75)
        if kontur:
            S.path(polyline(_dec(z.pl[:-1] + z.km)), stroke='cc', sw=kontur)
            S.path(polyline(_dec(z.pp[:-1] + z.kw)), stroke='cc', sw=kontur)
        z.ujscie(S, kontur)

    def ujscie(z, S, kontur=2.0):
        """Przekrój przełyku u góry."""
        s = z.s
        x, y = z.p(170.5, 13)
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


def winieta(S, name, x, y, w, h, r=14):
    """Maska o miękkich brzegach: widać tylko wnętrze prostokąta, brzegi wygaszają się."""
    S.defs.append('<mask id="%s" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="%s"><rect x="%s" y="%s" width="%s" height="%s" '
                  'style="fill:var(--fig-bg,#fdfbf2)" %s/></mask>' % (S.id(name), f(S.h), f(x), f(y), f(w), f(h), rozmycie(S, r)))
    return 'mask="%s"' % S.ref(name)


def gladka(pts, n=8, closed=True):
    return polyline(_dec(cr_pts(pts, n, closed))) + ('Z' if closed else '')


# ---------- narządy sąsiednie (współrzędne wzorca żołądka) ----------
SLEDZIONA = [(280, 43), (296, 51), (310, 72), (318, 102), (317, 132), (308, 158), (294, 172), (281, 168), (271, 150), (263, 126), (259, 100),
             (260, 74), (267, 53)]
NERKA = [(240, 112), (254, 116), (267, 132), (275, 158), (277, 190), (270, 220), (254, 236), (238, 230), (230, 212), (232, 194), (229, 178),
         (222, 160), (222, 134), (229, 117)]
NADNERCZE = [(223, 84), (230, 92), (240, 110), (241, 117), (231, 119), (222, 130), (211, 140), (206, 137), (208, 120), (215, 99)]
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
    p_ = p_.union(Point(os_[0]).buffer(20 * z.s)).union(Point(os_[-1]).buffer(6 * z.s))
    return p_.buffer(2 * z.s).buffer(-2 * z.s)


def trzustka(S, z, name='tr', kontur=1.4, moc=.5, zr=34, rzut=.16):
    p_ = trzustka_kontur(z)
    p_ = max(p_.geoms, key=lambda q: q.area) if hasattr(p_, 'geoms') else p_
    d = polyline(_dec(list(p_.exterior.coords), .15)) + 'Z'
    bryla(S, d, name, (('soft3', 1), ('yel', .1)), cien='yel', moc=moc, sk=.62 * z.s, kontur=0, rzut=rzut, ciemno=.18)
    zraziki(S, p_.buffer(-2 * z.s), n=zr, r=5 * z.s, kolor='yel', op=.55, sw=1)
    S.path(d, stroke='cc', sw=kontur)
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
        S.add('<g %s>' % rozmycie(S, 1.2))
        q = []
        for k in range(1, n):
            i = min(range(len(Sx)), key=lambda j: abs(Sx[j] - k * ok))
            (x, y), (a, b) = pts[i], N[i]
            q.append('M%s %sL%s %s' % (f(x + a * w * .5), f(y + b * w * .5), f(x + a * w * .12), f(y + b * w * .12)))
            q.append('M%s %sL%s %s' % (f(x - a * w * .5), f(y - b * w * .5), f(x - a * w * .12), f(y - b * w * .12)))
        if q:
            S.path(''.join(q), stroke=cien, sw=f(w * .14), sop=.6)
        S.eg()
    bryla(S, d, name, (('soft', 1), ('bone', .5)), cien=cien, moc=.42, sk=sk * w / 26, kontur=0, rzut=rzut, ciemno=.22, warstwy=faldy)
    if tasma:
        S.path(polyline(_dec(pts, .2)), stroke='bg', sw=f(w * .17), sop=.85)
        S.path(polyline(_dec(offset_poly(pts, w * .1), .2)), stroke='cc', sw=.7, sop=.3)
        S.path(polyline(_dec(offset_poly(pts, -w * .1), .2)), stroke='cc', sw=.7, sop=.3)
    S.path(d, stroke='cc', sw=kontur)
    return d, pts
