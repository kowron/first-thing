"""Wspólne dla żył zlecenia Z5 (miednica, krocze, pachwina): sploty jako siatka komórek o równych, zaokrąglonych oczkach."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z3_wspolne import *
from _Z1_wspolne import zapisz_gladko, siec
from shapely.ops import voronoi_diagram, unary_union
def oczka(pole, a=17., seed=1, sx=1., kat=0., brzeg=.4, zostaw=.88):
    """Krzywe siatki splotu w polu: komórki o średnicy ok. a (sx > 1 – wydłużone wzdłuż kierunku kat w stopniach); brzeg – czy obrys pola też jest naczyniem."""
    rnd = random.Random(seed*31+7); g0 = affinity.scale(affinity.rotate(pole, -kat, origin=(0, 0)), 1/sx, 1, origin=(0, 0)); x0, y0, x1, y1 = g0.bounds; pts = []; y = y0+a*.4; j = 0
    while y < y1:
        x = x0+(a*.5 if j % 2 else 0)+a*.25
        while x < x1:
            q = (x+rnd.uniform(-.34, .34)*a, y+rnd.uniform(-.34, .34)*a)
            if g0.buffer(a*.15).contains(Point(q)): pts.append(q)
            x += a
        y += a*.866; j += 1
    W = MultiPoint(pts); kom = [c.intersection(g0) for c in voronoi_diagram(W, envelope=g0.buffer(a*3)).geoms]; kom = [c for c in kom if not c.is_empty and c.geom_type == 'Polygon' and c.area > a*a*.12]
    wr = lambda q: tuple(affinity.rotate(affinity.scale(Point(q), sx, 1, origin=(0, 0)), kat, origin=(0, 0)).coords[0])
    kr = {}; rog = [tuple(v) for c in kom for v in c.exterior.coords[:-1]]; uz = []                # zlej bliskie wierzchołki, żeby nie było grudek
    def wezel(v):
        for i, u in enumerate(uz):
            if math.dist(u, v) < a*.27: return i
        uz.append(v); return len(uz)-1
    gb = g0.exterior if hasattr(g0, 'exterior') else g0.boundary
    for c in kom:
        q = [tuple(v) for v in c.exterior.coords[:-1]]; i = [wezel(v) for v in q]
        for k in range(len(i)):
            e = tuple(sorted((i[k-1], i[k])))
            if e[0] == e[1] or e in kr: continue
            m_ = Point((q[k-1][0]+q[k][0])/2, (q[k-1][1]+q[k][1])/2); br = gb.distance(m_) < a*.05
            if rnd.random() > (float(brzeg) if br else zostaw): kr[e] = None; continue
            kr[e] = br
    sas = {}; [(sas.setdefault(i, set()).add(j), sas.setdefault(j, set()).add(i)) for (i, j), b in kr.items() if b is not None]; naj = set()
    for v in list(sas):
        if v in naj: continue
        byl, h = {v}, [v]
        while h: h = [j for i in h for j in sas[i] if j not in byl and not byl.add(j)]
        naj = max(naj, byl, key=len)
    out = []
    for (i, j), br in kr.items():
        if i not in naj: continue
        if br is None: continue
        p, q = uz[i], uz[j]; l = math.dist(p, q); e = rnd.choice((-1, 1))*rnd.uniform(.08, .24)*l; m = ((p[0]+q[0])/2-(q[1]-p[1])/l*e, (p[1]+q[1])/2+(q[0]-p[0])/l*e); out.append([wr(p), wr(m), wr(q)])
    return out
def siatka(Z, id_, pole, a=17., r=1.8, do=None, ujscie=None, w=None, z=5, seed=1, sx=1., kat=0., brzeg=True, dodatki=(), pod=None, p=1, zostaw=.94, zmien=.48, **kw):
    """Splot żylny: siatka oczka() + dodatkowe krzywe [(punkty, promień)…] jako jedna część z polem dotyku = pole."""
    kr = oczka(pole, a, seed, sx, kat, brzeg, zostaw); import heapq
    c = siec(Z, id_, kr+[d if isinstance(d, tuple) else (d, r) for d in dodatki], r, do=do, ujscie=ujscie, pole=pole.buffer(3), w=w, z=z, pod=pod, seed=seed, p=p, zmien=zmien, **kw)
    # oś (droga krwi, trafienia) = najkrótsza droga siatką od ujścia do najdalszego oczka
    sas = {}; kl = lambda v: (round(v[0]), round(v[1]))
    for k in kr: u, v = kl(k[0]), kl(k[-1]); d = math.dist(k[0], k[-1]); sas.setdefault(u, []).append((v, d, k)); sas.setdefault(v, []).append((u, d, k[::-1]))
    st = c['c'][0]; s0 = min(sas, key=lambda q: math.dist(q, st)); D = {s0: 0.}; P = {}; h = [(0., s0)]
    while h:
        d, u = heapq.heappop(h)
        for v, l, k in sas[u]:
            if d+l < D.get(v, 1e9): D[v] = d+l; P[v] = (u, k); heapq.heappush(h, (d+l, v))
    v = max(D, key=D.get); droga = []
    while v in P: u, k = P[v]; droga = k[:0 if not droga else None]+droga if False else list(k)+droga; v = u
    q = ([st] if do is not None else [])+[x for i, x in enumerate(droga) if i == 0 or math.dist(x, droga[i-1]) > .5]
    if len(q) > 2: c['c'] = zageszcz(q, 4.); c['s'] = dlugosci(c['c']); c['r'] = np.full(len(c['c']), float(r))
    return c
