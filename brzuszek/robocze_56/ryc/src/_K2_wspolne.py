# Pomocnik zlecenia K2 (mięśnie gardła, mięśnie podniebienia, ślinianki)
import sys, os, math, random
_TU = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, _TU)
sys.path.insert(0, os.path.dirname(_TU))
from ryclib import *
from _P1_wspolne import (miekka_linia, miekki, uzyj, zapis, rurka, krotka, _al, _dec, zanik)
from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import unary_union
from shapely import affinity


# ------------------------------------------------------------ kształty z narożnikami (kopia z _P4_wspolne)
def dseg(*segs, closed=True):
    """Kontur z kilku gładkich odcinków; między odcinkami ostry narożnik."""
    out = ''
    for i, s in enumerate(segs):
        d = smooth(s)
        if i == 0:
            out = d
        else:
            _, rest = d.split('C', 1) if 'C' in d else (d, '')
            prev = segs[i - 1][-1]
            if math.hypot(prev[0] - s[0][0], prev[1] - s[0][1]) > .05:
                out += 'L%s %s' % (f(s[0][0]), f(s[0][1]))
            out += 'C' + rest
    return out + ('Z' if closed else '')


def pseg(*segs, n=8):
    out = []
    for s in segs:
        p = cr_pts(s, n)
        out += p if not out or math.hypot(out[-1][0] - p[0][0], out[-1][1] - p[0][1]) > .05 else p[1:]
    return out


def pg(*segs, n=8):
    return Polygon(pseg(*segs, n=n)).buffer(0)


def lustro(pts, x0):
    return [(2 * x0 - x, y) for x, y in pts]


def cien_rzucony(S, u, dx, dy, r, op, n=None):
    """Miękki cień kształtu na podłożu (lżejsza wersja)."""
    import _P1_wspolne as _p1
    _p1.cien_rzucony(S, u, dx, dy, r, op, n or (3 if r < 3 else 4))


def cien_swiatlo(S, u, cien='musc', moc=.6, sk=1.0, swiatlo=.75, ciemno=.3, n=None):
    """Pasy cienia (prawo-dół) i światła (lewo-góra) – jak w _P1_wspolne, ale z regulowaną liczbą warstw."""
    r = 6.5 * sk
    if sk <= .4 and not n:      # drobne kształty: jeden pas cienia i jeden światła
        miekka_linia(S, u.h, cien, 17 * sk, r, min(.8, moc + ciemno * .6), '%s %s' % (f(-4.4 * sk), f(-5 * sk)), 3)
        miekka_linia(S, u.h, 'bg', 13 * sk, r, swiatlo, '%s %s' % (f(6 * sk), f(7 * sk)), 3)
        return
    n = n or max(3, min(6, round(1.6 + .8 * r)))
    miekka_linia(S, u.h, cien, 30 * sk, r, moc, '%s %s' % (f(-6 * sk), f(-7 * sk)), n)
    miekka_linia(S, u.h, 'bg', 17 * sk, r, swiatlo, '%s %s' % (f(6.5 * sk), f(8 * sk)), n)
    miekka_linia(S, u.h, 'cc', 9 * sk, r, ciemno, '%s %s' % (f(-2.5 * sk), f(-3 * sk)), max(3, n - 1))


# ------------------------------------------------------------ włókna
def _interp(a, b, u):
    return [(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u) for p, q in zip(a, b)]


def res(pts, m, dens=10):
    """m punktów równo po długości na gładkiej krzywej przez pts."""
    c = cr_pts(pts, dens)
    s = arclen(c)
    out, j = [], 0
    for i in range(m):
        t = s[-1] * i / (m - 1)
        while j < len(s) - 2 and s[j + 1] < t:
            j += 1
        L = (s[j + 1] - s[j]) or 1
        k = (t - s[j]) / L
        out.append((c[j][0] + (c[j + 1][0] - c[j][0]) * k, c[j][1] + (c[j + 1][1] - c[j][1]) * k))
    return out


def siatka(guides, m=13):
    return [res(g, m) for g in guides]


def wl(G, u):
    n = len(G) - 1
    x = min(max(u, 0), 1) * n
    i = min(int(x), n - 1)
    return _interp(G[i], G[i + 1], x - i)


def odcinek(w, a, b):
    """fragment łamanej w (równo próbkowanej) między a i b (0..1)"""
    m = len(w) - 1
    i0, i1 = a * m, b * m
    def pt(x):
        i = min(int(x), m - 1)
        k = x - i
        return (w[i][0] + (w[i + 1][0] - w[i][0]) * k, w[i][1] + (w[i + 1][1] - w[i][1]) * k)
    return [pt(i0)] + [w[i] for i in range(int(math.floor(i0)) + 1, int(math.ceil(i1)))] + [pt(i1)]


def wrzeciono(p, w, co=3):
    """Smukłe pasemko zwężone na obu końcach (wypełniana ścieżka)."""
    n = len(p)
    L, R = [], []
    for i in range(n):
        a, b = p[max(0, i - 1)], p[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        l = math.hypot(dx, dy) or 1
        t = i / (n - 1)
        h = w / 2 * math.sin(math.pi * min(max(t, 0), 1)) ** .6 if 0 < i < n - 1 else 0
        L.append((p[i][0] - dy / l * h, p[i][1] + dx / l * h))
        R.append((p[i][0] + dy / l * h, p[i][1] - dx / l * h))
    ix = sorted(set(list(range(0, n, co)) + [n - 1]))
    L, R = [L[i] for i in ix], [R[i] for i in ix][::-1]
    q = smooth(R)
    return smooth(L) + 'C' + q.split('C', 1)[1] + 'Z'


def lekka(p, co=None):
    """Włókno jako jedna krzywa sześcienna przechodząca przez 4 punkty (bardzo mała waga)."""
    n = len(p) - 1
    def at(t):
        x = t * n
        i = min(int(x), n - 1)
        k = x - i
        return (p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k)
    a, b, c, d = p[0], at(1 / 3), at(2 / 3), p[-1]
    c1 = [(-5 * a[k] + 18 * b[k] - 9 * c[k] + 2 * d[k]) / 6 for k in (0, 1)]
    c2 = [(2 * a[k] - 9 * b[k] + 18 * c[k] - 5 * d[k]) / 6 for k in (0, 1)]
    return 'M%s %sC%s %s %s %s %s %s' % tuple(f(v) for v in (*a, *c1, *c2, *d))


def wlokna(S, guides, n=60, seed=1, m=13, co=4, skala=1.0, moc=1.0, t0=(0, .22), t1=(.78, 1), dziel=.4, zywe=.6):
    """Włókna mięśnia między liniami prowadzącymi: cztery rodzaje cichych, długich pasemek (ciemne i jasne, szerokie i cienkie)."""
    rnd = random.Random(seed)
    G = siatka(guides, m)
    KL = [('art', 2.6, .16), ('cc', .7, .34), ('bg', 1.1, .42), ('bg', 2.6, .15), ('cc', 1.5, .12), ('bg', .7, .5)]
    D = [''] * len(KL)
    for k in range(n):
        u = (k + rnd.uniform(.1, .9)) / n
        w = wl(G, u)
        a, b = rnd.uniform(*t0), rnd.uniform(*t1)
        if rnd.random() < dziel:
            c = rnd.uniform(.3, .7)
            a, b = (a, c) if rnd.random() < .5 else (c, b)
        s = odcinek(w, a, b)
        if len(s) < 3:
            continue
        kr = rnd.uniform(-zywe, zywe)
        h = len(s) // 2
        s = [(x, y + kr * math.sin(math.pi * i / (len(s) - 1))) for i, (x, y) in enumerate(s)]
        D[k % len(KL)] += lekka(s, co)
    for (kol, sw, op), d in zip(KL, D):
        if d:
            S.path(d, stroke=kol, sw=round(sw * skala, 2), sop=round(op * moc, 2))


def sciegno(S, guides, n=14, seed=1, konce=((0, .2),), op=.75, w=(1, 2.2), m=17):
    """Białawe pasma ścięgniste wnikające w mięsień od podanych końców (zakres t)."""
    rnd = random.Random(seed)
    G = siatka(guides, m)
    D = []
    for a, b in konce:
        for k in range(n):
            q = wl(G, (k + rnd.uniform(.2, .8)) / n)
            z = rnd.uniform(.55, 1)
            e = (a, a + (b - a) * z)
            s = odcinek(q, max(0, min(e)), min(1, max(e)))
            D.append(wrzeciono(s, rnd.uniform(*w), 2))
    S.path(''.join(D), fill='bg', fop=op)


def obrys_wl(guides, n=8):
    a, b = cr_pts(guides[0], n), cr_pts(guides[-1], n)
    kon, pocz = cr_pts([g[-1] for g in guides], n), cr_pts([g[0] for g in guides], n)
    return a + kon[1:] + b[::-1][1:] + pocz[::-1][1:-1]


def d_wl(guides, co=3):
    """gładki kontur pola włókien z ostrymi narożnikami"""
    return dseg(guides[0], [g[-1] for g in guides], guides[-1][::-1], [g[0] for g in guides][::-1])


def miesien(S, name, guides, d=None, ton=.85, ton2=.0, n=30, seed=1, kontur=1.5, sk=.55, moc=.35, swiatlo=.45, ciemno=.25,
            rzut=(1.6, 2.6, 2.2, .2), clip_rzut=None, scieg=None, po=None, guides2=None, **kw):
    """Mięsień: cień na podłożu, podkład, pęczki, miękki światłocień, kontur. guides – włókna prowadzące."""
    d = d or d_wl(guides)
    u = uzyj(S, name, d)
    if rzut:
        if clip_rzut:
            S.add('<g %s>' % clip_rzut)
        cien_rzucony(S, u, *rzut)
        if clip_rzut:
            S.eg()
    u(fill='bg')
    u(fill='musc', fop=ton)
    if ton2:
        u(fill='art', fop=ton2)
    S.add('<g %s>' % u.clip)
    for i, g in enumerate([guides] + ([guides2] if guides2 else [])):
        wlokna(S, g, n, seed + i, **kw)
        if scieg:
            sciegno(S, g, seed=seed + 7 + i, **scieg)
    cien_swiatlo(S, u, 'art', moc, sk, swiatlo, ciemno)
    if po:
        po()
    S.eg()
    if kontur:
        u(stroke='cc', sw=kontur)
    return u


# ------------------------------------------------------------ kość i chrząstka
def gabka(S, P0, step=5, r=1.5, seed=4, op=.4, margines=2.4, kolor='yel', wyd=(1, 1.8)):
    g = P0.buffer(-margines)
    if g.is_empty:
        return
    rnd = random.Random(seed)
    x0, y0, x1, y1 = g.bounds
    D, j, y = '', 0, y0
    while y <= y1:
        x = x0 + (step / 2 if j % 2 else 0)
        while x <= x1:
            px, py = x + rnd.uniform(-.32, .32) * step, y + rnd.uniform(-.32, .32) * step
            if g.contains(Point(px, py)):
                rr = r * rnd.uniform(.55, 1.15)
                e = rr * rnd.uniform(*wyd)
                a = rnd.uniform(0, 180)
                cx, cy = math.cos(math.radians(a)) * e, math.sin(math.radians(a)) * e
                D += 'M%.1f %.1fa%.1f %.1f %d 1 0 %.1f %.1fa%.1f %.1f %d 1 0 %.1f %.1f' % (px - cx, py - cy, e, rr, a, 2 * cx, 2 * cy, e, rr, a, -2 * cx, -2 * cy)
            x += step
        y += step * .87
        j += 1
    if D:
        S.path(D, fill=kolor, fop=op)


def kosc_przekroj(S, name, segs, step=5, r=1.5, seed=4, op=.38, kontur=1.6, margines=3.4, sk=.5):
    """Przecięta kość: jasna istota zbita przy brzegu, w środku gąbczasta. segs – odcinki konturu."""
    d, P0 = dseg(*segs), pg(*segs)
    u = uzyj(S, name, d)
    u(fill='bg')
    u(fill='bone')
    S.add('<g %s>' % u.clip)
    gabka(S, P0, step, r, seed, op, margines)
    miekka_linia(S, u.h, 'yel', 9 * sk, 4 * sk, .22, '%s %s' % (f(-2 * sk), f(-3 * sk)))
    u(stroke='bg', sw=4, sop=.75)
    S.eg()
    u(stroke='cc', sw=kontur)
    return u


def kosc(S, name, d, sk=.6, kontur=1.5, fill='bone', cien='yel', moc=.35, swiatlo=.9, ciemno=.22, rzut=(1.4, 2.4, 2, .16), po=None, kop=None, n=None):
    """Powierzchnia kości (albo chrząstki przy fill='soft4', cien='mix')."""
    u = uzyj(S, name, d)
    if rzut:
        cien_rzucony(S, u, *rzut)
    u(fill='bg')
    u(fill=fill)
    S.add('<g %s>' % u.clip)
    cien_swiatlo(S, u, cien, moc, sk, swiatlo, ciemno, n)
    if po:
        po()
    S.eg()
    if kontur:
        u(stroke=kop or 'cc', sw=kontur)
    return u


def chrzastka(S, name, d, **kw):
    kw.setdefault('sk', .5)
    kw.setdefault('moc', .3)
    return kosc(S, name, d, fill='soft4', cien='mix', **kw)


def odn(S, tekst_xy, nazwa, cel, sub=None, strona='left', pkt=None, size=12.5, sub_size=11.5, kolor=None, wiersz=0, r=2, dx=4):
    """Podpis w danym miejscu + odnośnik od wybranego wiersza do celu (opcjonalne punkty pośrednie)."""
    nl = [nazwa] if isinstance(nazwa, str) else list(nazwa)
    sl = [] if not sub else ([sub] if isinstance(sub, str) else list(sub))
    x, y = tekst_xy
    an = 'start' if strona == 'left' else ('end' if strona == 'right' else 'middle')
    S.label(x, y, nl, sl or None, anchor=an, size=size, sub_size=sub_size)
    if cel is None:
        return
    if strona in ('left', 'right'):
        W = szer(nl[wiersz], size, 650) if wiersz < len(nl) else szer(sl[wiersz - len(nl)], sub_size, 500)
        lx = x + W + dx if strona == 'left' else x - W - dx
        ly = y + wiersz * size * 1.2 - size * .34
        S.leader([(lx, ly)] + list(pkt or []) + [cel], r=r)
    else:
        S.leader(list(pkt or [(x, y + 4 + (len(nl) - 1) * size * 1.2 + len(sl) * sub_size * 1.2)]) + [cel], r=r)


def zapisz_k2(S):
    """zapis() z P1 + krótkie identyfikatory (mniejsza waga)."""
    import re
    zapis(S)
    kat = sys.argv[1] if len(sys.argv) > 1 else OUT
    p = kat + '/' + S.fid + '.svg'
    t = open(p, encoding='utf-8').read()
    ids = re.findall(r' id="(%s-[^"]+)"' % re.escape(S.fid), t)
    AZ = 'abcdefghijklmnopqrstuvwxyz'
    m = {}
    for i, a in enumerate(sorted(set(ids), key=lambda a: -t.count(a))):
        m[a] = '%s-%s' % (S.fid, AZ[i] if i < 26 else AZ[i // 26 - 1] + AZ[i % 26])
    t = re.sub(r'%s-[\w-]+' % re.escape(S.fid), lambda q: m.get(q.group(0), q.group(0)), t)
    t = re.sub(r'(stroke-width|stroke-opacity|opacity|fill-opacity)([:="]+)0\.', r'\1\2.', t)
    open(p, 'w', encoding='utf-8').write(t)
    print('po skróceniu %.0f KB' % (len(t.encode()) / 1024))


def okno_rogi(rogi, r=5, wygiecie=0):
    """Wycięcie o zaokrąglonych rogach: rogi – kolejne wierzchołki, r – promień. Zwraca wielokąt."""
    P0 = Polygon(rogi).buffer(0)
    return P0.buffer(-r, 8).buffer(r, 8)


def okno(S, name, pts, ile=0):
    """Wycięcie w warstwie: zwraca (d, wielokąt) gładkiego otworu pomniejszonego o ile."""
    P0 = poly(pts, True, 10)
    if ile:
        P0 = P0.buffer(-ile)
    c = list(P0.exterior.coords)[:-1]
    c = resample(c + [c[0]], 6)[:-1]
    return smooth(c, True), P0


def cien_otworu(S, u, r=3, op=.55, dx=2, dy=2.6, w=7, n=5):
    """Cień rzucany przez brzeg otworu do środka (w przycięciu do otworu)."""
    S.add('<g %s>' % u.clip)
    miekka_linia(S, u.h, 'cc', w, r, op, '%s %s' % (f(dx), f(dy)), n)
    S.eg()


def strzalka(S, pts, kolor='teal', w=2.6, grot=1.05, halo=5.6):
    """Strzałka działania w kolorze grupy z jasną obwódką."""
    nm = 'gr' + kolor
    if not any(S.id(nm) + '"' in d for d in S.defs):
        S.marker(nm, kolor, grot)
        S.marker(nm + 'h', 'bg', grot * 1.45)
    d = smooth(pts)
    S.path(d, stroke='bg', sw=halo, sop=.92, extra='marker-end:%s' % S.ref(nm + 'h'))
    S.path(d, stroke=kolor, sw=w, extra='marker-end:%s' % S.ref(nm))


def numer(S, x, y, n, kolor='hi', tcol='cc', r=8.6, size=12.5):
    """Numer w kolorowym kółku z jasną obwódką."""
    S.circle(x, y, r + 1.6, fill='bg', fop=.9)
    S.circle(x, y, r, fill=kolor, stroke='cc', sw=1.2)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:750;fill:%s;text-anchor:middle">%s</text>' % (f(x), f(y + size * .36), f(size), col(tcol), n))


# ------------------------------------------------------------ gruczoł (faktura zrazików jak w trzustce, _P5_wspolne)
def gruczol(S, name, pg, fill='soft3', akcent='yel', zr=(3.6, 5.6), pl=(12, 20), seed=5, kontur=1.6, guz=(1.0, 9), sk=.6, rzut=(1.4, 2.4, 2.2, .24), cien='musc', ton=.16, op=1.0, moc=.3):
    """Gruczoł ślinowy: guzkowaty obrys, płaty i drobne zraziki, miękki światłocień. akcent – kolor szpar i cienia."""
    from _P5_wspolne import zraziki_platy, zraz_d, guzkowaty, gladka
    gk = guzkowaty(pg, guz[0], guz[1], seed) if guz else pg
    d = gladka(list(gk.exterior.coords), max(2.6, (guz[1] if guz else 9) * .36))
    u = uzyj(S, name, d)
    if rzut:
        cien_rzucony(S, u, *rzut)
    u(fill='bg')
    u(fill=fill)
    u(fill=akcent, fop=ton)
    rnd = random.Random(seed)
    k = (zr[0] + zr[1]) / 9.2
    Z, PL = zraziki_platy(gk, lambda x, y, r: r.uniform(*zr), lambda x, y, r: r.uniform(*pl), seed, .28 * k, 1.1 * k, .35 * k, 1.8 * k)
    A = [[], []]
    for z in Z:
        A[rnd.choice((0, 0, 1))].append(z)
    S.path(zraz_d(A[0], 5.6 * k), fill=fill)
    S.path(zraz_d(A[1], 5.6 * k), fill='bg', fop=.45)
    pd = ''
    for g in PL:            # granice płatów: krzywe kwadratowe przez środki boków (lekki zapis)
        c_ = list(g.exterior.coords)
        n_ = max(7, int(g.length / (4.6 * k)))
        q = [point_at(c_, g.length * i / n_) for i in range(n_)]
        m = [((q[i][0] + q[(i + 1) % n_][0]) / 2, (q[i][1] + q[(i + 1) % n_][1]) / 2) for i in range(n_)]
        pd += 'M%s %s' % (f(m[-1][0]), f(m[-1][1])) + ''.join('Q%s %s %s %s' % (f(q[i][0]), f(q[i][1]), f(m[i][0]), f(m[i][1])) for i in range(n_)) + 'Z'
    S.path(pd, stroke=akcent, sw=1.1 * k, sop=.6)
    S.add('<g %s>' % u.clip)
    cien_swiatlo(S, u, akcent, moc, sk, .45, .16)
    miekka_linia(S, u.h, cien, 16 * sk, 5 * sk, .22, '%s %s' % (f(-4 * sk), f(-5 * sk)), 4)
    S.eg()
    if kontur:
        u(stroke='cc', sw=kontur)
    return u, gk


def przewod(S, pts, w, kolor, obrys=1.5, swiatlo=.55, dash=None):
    """Przewód: rurka z obrysem; przy dash – odcinek schowany (kreskowany)."""
    c = cr_pts(pts, 10)
    d = smooth(c[::4] + ([c[-1]] if (len(c) - 1) % 4 else []))
    if dash:
        S.path(d, stroke='bg', sw=w + 1.6, sop=.75)
        S.path(d, stroke=kolor, sw=w, dash=dash, cap='butt')
        return c
    S.path(d, stroke='cc', sw=w + obrys, sop=.9)
    S.path(d, stroke=kolor, sw=w)
    S.path(smooth(offset_poly(c, w * .2)[::4]), stroke='bg', sw=max(.7, w * .24), sop=swiatlo)
    return c


def ujscie(S, x, y, r=3.4):
    S.circle(x, y, r + 1.4, fill='bg')
    S.circle(x, y, r, fill='hi', stroke='cc', sw=1.3)
