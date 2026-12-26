"""kieszonki-skrzelowe: schematyczny przekrój czołowy jelita głowowego zarodka, widok od przodu; lewa połowa rysunku – stan wczesny, prawa – wieczko nad zatoką szyjną."""
from _T16_wspolne import *
from _T16_wspolne import _dec, _al, _res
H = 658
S = Svg('kieszonki-skrzelowe', H, 'Łuki i kieszonki skrzelowe na przekroju czołowym jelita głowowego zarodka oraz pochodne pierwszej kieszonki: przewód słuchowy zewnętrzny, jama bębenkowa i trąbka słuchowa')
CX = 186
TN = 4.6        # grubość nabłonka


def kap(p0, p1, w0, w1):
    """zwężająca się kieszonka o zaokrąglonym końcu"""
    c = cr_pts([p0, ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2), p1], 8)
    g = vtube(c, lambda s, t: w0 + (w1 - w0) * t, 1)[0]
    return g.union(Point(p1).buffer(w1 / 2)).union(Point(p0).buffer(w0 / 2))


def walek(u0, u1, y0, y1, n=2.5, sk=0):
    """łuk skrzelowy w przekroju: obły wałek (superelipsa), sk – lekkie pochylenie"""
    a, b, cx, cy = (u1 - u0) / 2, (y1 - y0) / 2, (u0 + u1) / 2, (y0 + y1) / 2
    P_ = []
    for i in range(72):
        q = 2 * math.pi * i / 72
        x = math.copysign(abs(math.cos(q)) ** (2 / n), math.cos(q))
        y = math.copysign(abs(math.sin(q)) ** (2 / n), math.sin(q))
        P_.append((cx + a * x, cy + b * y + sk * x))
    return Polygon(P_).buffer(0)


class Strona:
    def __init__(o, s, wieczko):
        o.s = s
        w = wieczko
        I = Polygon(cr_pts([(46, 20), (44, 60), (37, 92), (33.6, 112), (36, 128), (46, 138.6), (60, 142), (78, 141.6), (93, 136), (101.6, 124), (104, 106), (104.6, 80), (104, 50), (104, 20)], 10, True)).buffer(0)
        II = walek(30, 99 if not w else 97, 155, 207, 2.5, -1)
        III = walek(27, 92 if not w else 77, 219, 259, 2.4, -.6)
        IV = walek(24, 83 if not w else 69, 270.6, 303.6, 2.3)
        zb = 78 if not w else 70
        V = Polygon(cr_pts([(19, 420), (18.4, 380), (19.4, 346), (22, 329), (30, 319), (42, 316), (56, 316.4), (68, 319), (zb, 328), (zb + 3, 342), (zb + 8, 362), (zb + 15, 390), (zb + 20, 420)], 10, True)).buffer(0)
        o.um = [(76, 149), (69 if not w else 64, 213), (61 if not w else 57, 264.5), (54 if not w else 51, 309.5)]
        gr = [I, II, III, IV, V]
        T_ = unary_union(gr)
        if w:      # koniec pierwszej kieszonki wewnętrznej rozszerza się (przyszła jama bębenkowa)
            T_ = T_.difference(affinity.scale(Point(60, 149).buffer(1, 32), 12.6, 12.4))
        T_ = T_.difference(kap((37, 308), (42, 332), 9.5, 8))      # piąta – przydatek czwartej
        o.wl = None
        if w:
            zew = [(74, 164), (90, 160.6), (100, 168), (106.4, 186), (109.6, 212), (111, 246), (110, 284), (106, 316), (99, 341), (89, 355), (77, 357)]
            wew = [(77, 357), (74, 344), (80, 332), (86.6, 312), (90, 286), (91.4, 254), (90, 230), (84, 214), (74, 206)]
            fl = Polygon(cr_pts(zew, 8) + cr_pts(wew, 8)[1:]).buffer(0)
            T_ = T_.union(fl)
            o.szew = [(76.6, 341), (80.4, 350), (85, 357.4)]
        for (u, y), wy in zip(o.um, (12, 12, 11, 11)):
            T_ = T_.union(box(u - 3.9, y - wy, u + 3.9, y + wy))
        T_ = T_.buffer(3.4).buffer(-6).buffer(2.6)
        R_ = box(0, 20, 150, 420).difference(T_)
        cz = list(R_.geoms)
        o.inn = max((q for q in cz if q.bounds[0] < 1), key=lambda q: q.area)
        o.zew = max((q for q in cz if q.bounds[2] > 149), key=lambda q: q.area)
        o.zat = max((q for q in cz if q.bounds[0] > 40 and q.bounds[2] < 120), key=lambda q: q.area) if w else None
        o.out = o.zew if not w else o.zew.union(o.zat)
        o.T = T_
        A, B = T_.intersection(o.out.buffer(TN)), T_.intersection(o.inn.buffer(TN))
        # błona: po jednej warstewce z każdej strony
        for (u, y) in o.um:
            A = A.difference(box(u - 9, y - 14, u, y + 14))
            B = B.difference(box(u, y - 14, u + 9, y + 14))
        if w:
            A = A.union(LineString(o.szew).buffer(TN * .85, cap_style=2).intersection(T_))
        o.ek, o.en = A, B
        o.mz = T_.difference(A.buffer(.02)).difference(B.buffer(.02)).buffer(-1.6).buffer(1.6)

    def g(o, geo):
        """układ u -> rysunek"""
        return affinity.affine_transform(geo, [o.s, 0, 0, 1, CX, 0])

    def p(o, u, y):
        return (CX + o.s * u, y)


L_, P_ = Strona(-1, False), Strona(1, True)


def ticki(S, linia, geo_t, kolor, op, krok=3.7, dl=TN - .6):
    """granice komórek nabłonka: krótkie kreski w poprzek warstwy, od powierzchni w głąb tkanki"""
    D = ''
    for ln in (linia.geoms if hasattr(linia, 'geoms') else [linia]):
        n = int(ln.length / krok)
        for i in range(1, n):
            a = ln.interpolate(i * krok)
            b, c = ln.interpolate(i * krok - .4), ln.interpolate(i * krok + .4)
            dx, dy = c.x - b.x, c.y - b.y
            q = math.hypot(dx, dy) or 1
            nx, ny = -dy / q, dx / q
            if not geo_t.contains(Point(a.x + nx * 1.4, a.y + ny * 1.4)):
                nx, ny = -nx, -ny
            D += 'M%.1f %.1fl%.1f %.1f' % (a.x, a.y, nx * dl, ny * dl)
    S.path(D, stroke=kolor, sw=.75, sop=op)


def polowa(o, nm):
    T_ = o.g(o.T)
    czesci = sorted(o.mz.geoms, key=lambda q: q.centroid.y)
    czesci = [q for q in czesci if q.area > 60]
    # światło jelita i kieszonek wewnętrznych
    # mezenchyma łuków
    for i, q in enumerate(czesci):
        ii = q.contains(Point(60, 181))
        kol = [('soft2', 1), ('oth', .24)] if ii else [('soft', 1), ('musc', .2)]
        g = o.g(q)
        d = gl(g, 5)
        rnd = random.Random(i + 3)

        def tex(g=g, rnd=rnd):
            D = ['', '']
            x0, y0, x1, y1 = g.bounds
            gg = g.buffer(-3)
            Pk = []
            for _ in range(int(g.area * .5)):
                x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
                if gg.contains(Point(x, y)) and all(abs(x - a) + abs(y - b) > 7.4 for a, b in Pk):
                    Pk.append((x, y))
                    a = rnd.uniform(0, 3.14)
                    D[0] += 'M%.1f %.1fl%.1f %.1f' % (x, y, 2.2 * math.cos(a), 2.2 * math.sin(a))
            S.path(D[0], stroke='oth' if ii else 'musc', sw=1.7, sop=.34)
        bryla(S, d, '%sm%d' % (nm, i), kol, .5, 0, 0, tex, .6, 'oth' if ii else 'musc')
    # nabłonki
    M1 = box(20, 122, 130, 176)
    ek, en = o.g(o.ek), o.g(o.en)
    for geo, kol, a, b in ((ek, 'ven', .3, .8), (en, 'hi', .5, 1)):
        d = dd(geo, .1)
        S.path(d, fill='bg')
        S.path(d, fill=kol, fop=a)
        m = o.g(M1).intersection(geo)
        S.path(dd(m, .1), fill=kol, fop=b)
    pow_z = o.g(o.T.boundary.intersection(o.out.buffer(.25))).intersection(box(0, 40, 380, 390))
    pow_w = o.g(o.T.boundary.intersection(o.inn.buffer(.25))).intersection(box(0, 40, 380, 390))
    ticki(S, linemerge_(pow_z), T_, 'cc', .42)
    ticki(S, linemerge_(pow_w), T_, 'cc', .42)
    S.path(dd(o.g(o.mz), .1), stroke='cc', sw=.8, sop=.45)
    bnd = T_.boundary.intersection(box(0, 30.5, 380, 399))
    S.path(''.join(polyline(_dec(list(l.coords), .08)) for l in (linemerge_(bnd).geoms if hasattr(linemerge_(bnd), 'geoms') else [linemerge_(bnd)])), stroke='cc', sw=1.7)


from shapely.ops import linemerge


def linemerge_(g):
    if g.geom_type == 'LineString':
        return g
    ls = [q for q in g.geoms if q.geom_type == 'LineString']
    return linemerge(ls) if ls else g


def glowny():
    # światło: ściana grzbietowa jelita w głębi
    sw = unary_union([L_.g(L_.inn), P_.g(P_.inn)]).buffer(.6).buffer(-.2)
    d = dd(sw, .1)
    S.path(d, fill='bg')
    S.path(d, fill='soft3', fop=.55)
    w_srodku(S, d, 'sw')
    for w, o in ((26, .03), (17, .04), (9, .05), (4, .06)):
        S.path(d, stroke='yel', sw=w, sop=o * 1.5)
    S.path(d, stroke='cc', sw=7, sop=.07, attrs='transform="translate(1.4 2)"')
    S.eg()
    # zatoka szyjna
    z = dd(P_.g(P_.zat), .1)
    S.path(z, fill='bg')
    S.path(z, fill='ven', fop=.2)
    w_srodku(S, z, 'zt')
    for w, o in ((9, .07), (4, .1)):
        S.path(z, stroke='cc', sw=w, sop=o, attrs='transform="translate(1.2 1.6)"')
    S.eg()
    # wyróżnienie pierwszej kieszonki: barwne światło i żółta obwódka
    for o in (L_, P_):
        kz = o.g(o.zew.intersection(box(70, 120, 118, 180)))
        a, b = o.p(82, 0)[0], o.p(110, 0)[0]
        S.path(dd(kz, .1), fill=S.lingrad('kz%d' % (o.s + 1), a, 0, b, 0, [(0, 'ven', .5), (.4, 'ven', .3), (1, 'ven', 0)], 'userSpaceOnUse'))
        kw = o.g(o.inn.intersection(box(34, 128, 80, 172)))
        S.path(dd(kw, .1), fill='hi', fop=.32)
        lb = linemerge_(o.g(o.T.boundary.intersection(box(33, 127, 103.5, 171))))
        db = ''.join(polyline(_dec(list(q.coords), .1)) for q in (lb.geoms if hasattr(lb, 'geoms') else [lb]) if q.length > 20)
        for w, a in ((15, .35), (11, .55), (7.6, 1)):
            S.path(db, stroke='hi', sw=w, sop=a)
    polowa(L_, 'l')
    polowa(P_, 'p')


def pasek(x0, yc):
    """pierwsza kieszonka po ukończeniu rozwoju: od boku głowy (lewa) do gardła (prawa)"""
    kan = cr_pts([(x0 - 14, yc - 1), (x0 + 6, yc - 1), (x0 + 44, yc - 4.6), (x0 + 82, yc + 1.4), (x0 + 106, yc)], 10)
    KAN = vtube(kan, lambda s, t: 13 + 16 * max(0, 1 - s / 26) ** 2, 1)[0]
    xb = x0 + 106
    JB = affinity.scale(Point(xb + 34, yc).buffer(1, 48), 30, 16)
    trb = cr_pts([(xb + 50, yc), (xb + 88, yc + 2.6), (xb + 130, yc + .6), (xb + 178, yc)], 10)
    TR_ = vtube(trb, lambda s, t: float(np.interp(s, [0, 14, 60, 104, 128, 140], [20, 13, 6.4, 9, 15, 26])), 1)[0]
    x1 = xb + 166
    blok = box(x0, yc - 34, x1, yc + 34)
    wn = JB.union(TR_).difference(box(0, 0, xb + 4, 900))
    wn = wn.buffer(2).buffer(-2)
    zn = KAN.difference(box(xb - 4, 0, 900, 900))
    B_ = blok.difference(wn).difference(zn).buffer(-3).buffer(6).buffer(-3).intersection(box(x0 - 4, yc - 30, x1 + 4, yc + 30))
    tn = 4.6
    zew, wew = zn.union(box(x0 - 30, 0, x0, 900)), wn.union(box(x1, 0, x1 + 90, 900))
    A = B_.intersection(zew.buffer(tn + .4))
    C_ = B_.intersection(wew.buffer(tn + .4)).difference(box(0, 0, xb, 900))
    A = A.difference(box(xb, 0, 900, 900))
    mz = B_.difference(A.buffer(.02)).difference(C_.buffer(.02)).buffer(-1.4).buffer(1.4)
    m = maska(S, 'mb', x0 - 30, yc - 40, 380, 80, 0, yc - 29, 0, yc + 29, [(0, 0), (.16, 1), (.84, 1), (1, 0)])
    S.path(dd(box(x1 - 3, yc - 29, x1 + 46, yc + 29), .1), fill=S.lingrad('gd', x1 + 6, 0, x1 + 46, 0, [(0, 'soft3', .8), (1, 'soft3', 0)], 'userSpaceOnUse'))
    S.path(dd(wn.intersection(box(0, 0, x1 + 1, 900)), .1), fill=S.lingrad('gw', x1 - 40, 0, x1 + 1, 0, [(0, 'hi', .32), (1, 'hi', .12)], 'userSpaceOnUse'))
    S.path(dd(zn, .1), fill=S.lingrad('gz', x0 - 14, 0, x0 + 20, 0, [(0, 'ven', 0), (1, 'ven', .26)], 'userSpaceOnUse'))
    S.add('<g %s>' % m)
    for q in (mz.geoms if hasattr(mz, 'geoms') else [mz]):
        if q.area < 50:
            continue
        d = dd(q, .1)
        S.path(d, fill='bg')
        S.path(d, fill='soft')
        S.path(d, fill='musc', fop=.2)
        rnd, D, Pk, gg = random.Random(int(q.area)), '', [], q.buffer(-3)
        for _ in range(int(q.area * .5)):
            x, y = rnd.uniform(q.bounds[0], q.bounds[2]), rnd.uniform(q.bounds[1], q.bounds[3])
            if gg.contains(Point(x, y)) and all(abs(x - a) + abs(y - b) > 7.4 for a, b in Pk):
                Pk.append((x, y))
                a = rnd.uniform(0, 3.14)
                D += 'M%.1f %.1fl%.1f %.1f' % (x, y, 2.2 * math.cos(a), 2.2 * math.sin(a))
        S.path(D, stroke='musc', sw=1.7, sop=.34)
        S.path(d, stroke='cc', sw=.8, sop=.45)
    for geo, kol in ((A, 'ven'), (C_, 'hi')):
        S.path(dd(geo, .14), fill='bg')
        S.path(dd(geo, .14), fill=kol, fop=.8 if kol == 'ven' else 1)
    ls = linemerge_(B_.boundary.intersection(box(x0 - 1, yc - 29.6, x1 + 1, yc + 29.6)))
    ls = [q for q in (ls.geoms if hasattr(ls, 'geoms') else [ls]) if q.length > 8]
    for q in ls:
        ticki(S, q, B_, 'cc', .42)
    S.path(''.join(polyline(_dec(list(q.coords), .08)) for q in ls), stroke='cc', sw=1.7)
    S.eg()
    return xb, x1


def klamra(x0, x1, y, h=5):
    """klamra pozioma, ząbek w górę"""
    m, r = (x0 + x1) / 2, 4
    S.path('M%s %sQ%s %s %s %sL%s %sQ%s %s %s %sQ%s %s %s %sL%s %sQ%s %s %s %s' % tuple(f(v) for v in (
        x0, y + h, x0, y, x0 + r, y, m - r, y, m, y, m, y - h * .8, m, y, m + r, y, x1 - r, y, x1, y, x1, y + h)), stroke='cc', sw=1.3)


mv = maska(S, 'mv', 60, 30, 260, 360, 0, 62, 0, 94, [(0, 0), (1, 1)])
mw = maska(S, 'mw', 60, 30, 260, 360, 0, 346, 0, 378, [(0, 1), (1, 0)])
S.add('<g %s><g %s>' % (mv, mw))
glowny()
S.eg(); S.eg()
if not BEZ:
    S.path('M%s 60V372' % CX, stroke='cc', sw=1, sop=.45, dash='4 4')
YP = 477
xb, x1 = pasek(44, YP)

if not BEZ:
    S.text(8, 18, 'Łuki i kieszonki skrzelowe', 14, 700)
    S.text(8, 34, 'przekrój czołowy jelita głowowego zarodka, widok od przodu', 11.5, 500, op=.8)
    S.text(112, 57, 'stan wczesny', 12.5, 700, 'middle')
    S.text(262, 57, 'stan późniejszy', 12.5, 700, 'middle')
    # numery łuków w wałkach
    for o in (L_, P_):
        for nm, u, y in (('I', 69, 112), ('II', 66, 186), ('III', 59 if o is L_ else 53, 244), ('IV', 54 if o is L_ else 47, 292)):
            x, y = o.p(u, y)
            S.text(x, y, nm, 14, 700, 'middle')
    S.text(CX, 100, ['jelito', 'głowowe'], anchor='middle')
    # kieszonki wewnętrzne
    S.text(CX, 146, ['kieszonka', 'wewnętrzna 1'], anchor='middle')
    wsk(S, [(CX - 31, 142), (CX - 57, 149)])
    wsk(S, [(CX + 31, 142), (CX + 60, 149)])
    for n, y, u, yy in ((2, 214, 50, 213), (3, 265.4, 45, 264.6), (4, 309, 41, 309.4), (5, 335, 42, 331)):
        for o in (L_, P_):
            wsk(S, [(CX + o.s * 9, y), o.p(u, yy)])
        S.num(CX, y, n, r=7.8, fill='hi', size=12.5)
    for n, x, y in ((2, 86, 213), (3, 93, 264.6), (4, 98, 304)):
        S.num(x, y, n, r=7.8, fill='ven', size=12.5, tcol='bg')
    podp(S, 8, 98, ['łuk I', '(żuchwowy)'], (98, 98), k=0)
    podp(S, 8, 144, ['kieszonka', 'zewnętrzna 1'], (95, 149), k=0)
    podp(S, 8, 186, ['łuk II', '(gnykowy)'], (100, 178), k=0)
    podp(S, 8, 244, 'łuk III', (108, 240))
    podp(S, 8, 292, 'łuk IV', (115, 288))
    podp(S, 8, 336, 'błona', (132, 309.6), sub=['nie przerywa się'])
    podp(S, 374, 118, ['kieszonka', 'zewnętrzna 1'], (277, 149), sub='zostaje otwarta', k=1)
    podp(S, 374, 184, 'wieczko', (290, 194), sub=['wyrasta', 'z łuku II'])
    podp(S, 374, 262, ['zatoka', 'szyjna'], (269, 268), sub=['uchodzą tu', '2, 3 i 4'], k=0)
    podp(S, 374, 338, ['brzeg wieczka', 'zrośnie się', 'z szyją'], (268, 350.6), k=0)
    mk = S.marker('gr', 'oth', 1.1)
    st = smooth([(304, 202), (305.8, 224), (305.8, 247)])
    S.path(st, stroke='bg', sw=5, sop=.8)
    S.path(st, stroke='oth', sw=2.6, extra='marker-end:%s' % mk)

    # klucz barw
    y = 392
    for x, kol, a, nm in ((10, 'ven', .75, 'ektoderma'), (104, 'hi', 1, 'entoderma'), (200, 'oth', .45, 'łuk II i wieczko')):
        S.rect(x, y - 9, 17, 10.5, 3, fill='bg')
        S.rect(x, y - 9, 17, 10.5, 3, fill=kol, fop=a, stroke='cc', sw=1.1)
        S.text(x + 22, y, nm, 11.5, 500)

    y = 420
    S.path('M8 %sH372' % (y - 18), stroke='cc', sw=.9, sop=.3)
    S.text(8, y, 'Co powstaje z pierwszej kieszonki', 14, 700)
    S.text((47 + xb - 5) / 2, 437, 'zewnętrznej', 12.5, 650, 'middle')
    S.text((xb + 5 + x1 - 2) / 2, 437, 'wewnętrznej', 12.5, 650, 'middle')
    klamra(47, xb - 5, 446)
    klamra(xb + 5, x1 - 2, 446)
    yy = YP + 44
    S.text(6, YP - 3, ['bok', 'głowy'], 11.5, 500, op=.8)
    S.text(374, YP - 3, 'gardło', 11.5, 500, 'end', op=.8)
    S.text(90, yy, ['przewód słuchowy', 'zewnętrzny'], anchor='middle')
    S.text(xb + 36, yy, ['jama', 'bębenkowa'], anchor='middle')
    S.text(xb + 122, yy, ['trąbka', 'słuchowa'], anchor='middle')
    S.text(xb, yy + 28, 'błona', anchor='middle')
    wsk(S, [(xb, yy + 16.5), (xb, YP)])

    y = yy + 41
    S.path('M8 %sH372' % (y - 6), stroke='cc', sw=.9, sop=.3)
    S.text(8, y + 13, 'Pozostałe kieszonki', 14, 700)
    for i, (nr, kol, a, b) in enumerate((('2', 'hi', 'zachyłek gardłowy', 'i zagłębienie dla migdałka podniebiennego'), ('3, 4', 'hi', 'grasica i gruczoły przytarczyczne', None),
                                         ('5', 'hi', 'ciało pozaskrzelowe', '(szczątkowe)'), ('2–4', 'ven', 'zarastają pod wieczkiem', None))):
        q = y + 33 + i * 19
        S.rect(8, q - 11.4, 31, 15, 7.5, fill=kol, stroke='cc', sw=1.2)
        S.text(23.5, q, nr, 11.5, 700, 'middle', halo=False, fill='bg' if kol == 'ven' else 'cc')
        S.text(46, q, a, 12.5, 650)
        if b:
            S.text(46 + szr(a) + 5, q, b, 11.5, 500, op=.8)
zapisz16(S)
