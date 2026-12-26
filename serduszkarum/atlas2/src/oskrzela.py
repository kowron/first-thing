#!/usr/bin/env python3
"""Tablica „oskrzela” (O3): drzewo oskrzelowe od przodu (płatowe i segmentowe 1–10), zrazik, grono, pęcherzyki. Bochenek t. IV s. 82–83, 89–90, 99–105, 115–118 (ryc. 54, 59, 60, 71, 72, 75)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O3_wspolne import *
import _T7_wspolne as t7
from _O4_wspolne import tkanka, szczelina, T_PL, Z_PL, OPLUCNA, siatka
import shapely
H = 1200; K = {}; O = {}
SD = 26.2; SDD = (500, 84, (0, 0, 0)); F_ = lambda x, z: (500+x*SD, 84+z*SD)
BLADE = ('#cfa098', '#f0d5cc', '#fdf0ea', '#a4766e'); PEC = ('#b8635c', '#eba79b', '#fde0d6', '#85403c'); OSK = ('#a86f62', '#e6b8a9', '#fdeae0', '#7b463d')

# ------------------------------------------------------------------ grono w 3D (jednostka = 1; góra = oskrzelik końcowy)
_kula = None
def kule(P_, r):
    """Wiele kulek naraz (pęcherzyki)."""
    global _kula
    if _kula is None:
        nu, nv = 14, 9; u = np.linspace(0, 2*np.pi, nu, endpoint=False); v = np.linspace(0, np.pi, nv); U, V = np.meshgrid(u, v, indexing='ij'); _kula = (np.stack([np.cos(U)*np.sin(V), np.cos(V), np.sin(U)*np.sin(V)], -1).reshape(-1, 3).astype(np.float32), o2._siec(nu, nv, True))
    k, t = _kula; P_ = np.asarray(P_, np.float32); r = np.asarray(r, np.float32); n = len(P_); return Siatka((P_[:, None]+k[None]*r[:, None, None]).reshape(-1, 3), np.tile(k, (n, 1)), np.zeros((n*len(k), 2)), (t[None]+(np.arange(n)*len(k))[:, None, None]).reshape(-1, 3))
def oblep(pts, r, a, gest, rnd, polowa=None, koniec=False):
    """Pęcherzyki na ścianie przewodu: a = promień pęcherzyka; gest = część ściany zajęta; polowa = kierunek, po którym tylko siedzą."""
    c = os3(pts, 40); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; out, rr = [], []; d = a*1.55; n = max(2, int(s[-1]/d))
    for i in range(n+1):
        q = (i+.2)*d
        if q > s[-1]: break
        p = np.array([np.interp(q, s, c[:, k]) for k in range(3)]); j = min(38, int(np.interp(q, s, np.arange(40)))); t = c[j+1]-c[j]; t /= np.linalg.norm(t); x = np.cross(t, (0, 0, 1.)); x /= np.linalg.norm(x); y = np.cross(t, x); m = max(5, int(2*np.pi*(r+a*.45)/d))
        for k in range(m):
            f = 2*np.pi*(k+.5*(i % 2))/m+rnd.uniform(-.12, .12); w = x*math.cos(f)+y*math.sin(f)
            if rnd.random() > gest or (polowa is not None and w@polowa < .15): continue
            out.append(p+w*(r+a*.45)); rr.append(a*rnd.uniform(.9, 1.1))
    if koniec:
        p = c[-1]; t = c[-1]-c[-3]; t /= np.linalg.norm(t)
        for k in range(9):
            v = np.array([rnd.gauss(0, 1) for _ in range(3)]); v /= np.linalg.norm(v)
            if v@t < 0: v = -v
            out.append(p+(v*.7+t*.5)*(r+a*.35)); rr.append(a*rnd.uniform(.9, 1.1))
    return out, rr
def scena_grona():
    rnd = random.Random(12); s = Scena(); a = .128; R0 = (0, .0, 0); sc = {n: [] for n in ('k', 'I', 'II', 'III', 'd', 'w')}; al = {n: ([], []) for n in ('o', 'd', 'w')}
    def pb(ang, r, z): return (r*math.sin(ang), -r*math.cos(ang), z)
    def dod(n, pts, r, r1=None): sc[n].append(cewa(pts, [r, r1 or r*.95], 24, 26, pl=0, otw=(0, 0)))
    def pec(k, q): al[k][0].extend(q[0]); al[k][1].extend(q[1])
    sc['k'].append(cewa([(0, 1.55, 0), (0, .8, 0), (0, -.02, 0)], [.30, .285, .27], 40, 40, pl=0, otw=(1, 0)))
    SPR = math.radians(54); I = [-.52, .52]
    for i, z0 in ((0, .25), (1, -.25)):
        A1 = SPR*(-.52 if i == 0 else .52); p1 = pb(A1, 1.35, z0); q = [R0, (p1[0]*.55, p1[1]*.42, z0*.5), p1]; dod('I', q, .20); pec('o', oblep(q[1:], .19, a, .30, rnd, np.array([(-1 if i == 0 else 1), -.1, .35])))
        for j in (0, 1):
            A2 = SPR*((i*4+j*2+1)-4)/4*1.02; z1 = z0+(.62 if j == i else -.62); p2 = pb(A2, 2.45, z1); q = [p1, tuple(np.array(p1)*.45+np.array(p2)*.55+np.array([0, .05, 0])), p2]; dod('II', q, .165); pec('o', oblep(q, .16, a, .42, rnd))
            for l in (0, 1):
                A3 = SPR*((i*4+j*2+l+.5)-4)/4*1.06; z2 = z1+(.30 if l else -.30); p3 = pb(A3, 3.35, z2); dod('III', [p2, tuple((np.array(p2)+np.array(p3))/2+np.array([0, .03, 0])), p3], .14); pec('o', oblep([p2, p3], .14, a, .72, rnd))
                for m in (0, 1):
                    A4 = A3+(m-.5)*SPR/4*.62; z3 = z2+(.34 if m else -.34); p4 = pb(A4, 4.25+rnd.uniform(-.12, .16), z3); dod('d', [p3, p4], .115); pec('d', oblep([p3, p4], .115, a, 1, rnd))
                    for o in (0, 1): A5 = A4+(o-.5)*.145; p5 = pb(A5, 4.86+rnd.uniform(-.12, .2), z3+(o-.5)*.40); dod('w', [p4, p5], .115); pec('w', oblep([p4, p5], .115, a, 1, rnd, koniec=True))
    s.dodaj('konc', suma(sc['k']), OSK, wl=(2, .10, 14)); s.dodaj('konc#p', pierscien(np.array([0, 1.555, 0]), (0, 1, 0), .20, .305), ('#c98a7d', '#f2cfc2', '#fff3ec', '#7b463d')); s.dodaj('dno', pierscien(np.array([0, 1.55, 0]), (0, 1, 0), .001, .21), ('#2c1210', '#431c18', '#6d302a', '#200b0a'))
    for n in ('I', 'II', 'III'): s.dodaj('odd'+n, suma(sc[n]), OSK)
    s.dodaj('przew', suma(sc['d']), PEC); s.dodaj('wor', suma(sc['w']), PEC)
    s.dodaj('odd#a', kule(*al['o']), PEC, kontur=.8); s.dodaj('przew#a', kule(*al['d']), ('#b0585a', '#e79c98', '#fbd9d3', '#7e3a3d'), kontur=.8); s.dodaj('wor#a', kule(*al['w']), ('#b8745a', '#f0b79c', '#ffe9da', '#85503c'), kontur=.8); return s

# ------------------------------------------------------------------ zrazik (półschemat; podstawą pod opłucną)
ZX, ZY = 176, 800
def zrazik(P):
    g = lambda x, y: (ZX+x, ZY+y); G = gladko(ksztalt([g(*q) for q in [(-18, 4), (0, 0), (20, 4), (52, 60), (92, 140), (112, 230), (114, 306), (0, 308), (-114, 306), (-112, 230), (-92, 140), (-52, 60)]], 3.), 6).intersection(box(0, 0, 1000, ZY+304)); K['zraz'] = G
    for z in (-1, 1):                                       # zraziki sąsiednie
        q = Polygon(krzywa([g(z*v[0], v[1]) for v in [(33, 6), (64, 60), (104, 140), (124, 230), (126, 304)]], 3)+[g(z*172, 304), g(z*172, 20)]); tkanka(P, gladko(q, 3), BLADE, r=16, zrazik=17, siatka_op=.26, drobna=.12, seed=9+z, kontur=.8)
    P.bryla(G, 'blona', r=12, cien=(3, 5, 6, .3))
    rnd = random.Random(5); pkt_ = [(-84, 268), (-30, 272), (26, 270), (84, 268), (-78, 206), (-26, 214), (30, 208), (80, 200), (-52, 146), (50, 142), (-2, 158)]; K['gr'] = []
    vor = shapely.voronoi_polygons(MultiPoint([g(*q) for q in pkt_]), extend_to=box(ZX-300, ZY-200, ZX+300, ZY+500))
    for i, c in enumerate(vor.geoms):
        q = gladko(c.intersection(G.buffer(-3)).intersection(box(0, ZY+92, 1000, ZY+400)).buffer(-1.6), 7)
        if q.is_empty: continue
        K['gr'].append(q); tkanka(P, q, ('#a8605a', '#e2a89c', '#fbe2d8', '#7b3f3a'), r=13, wyp=1.05, zrazik=8.4, siatka_op=.42, drobna=0, seed=20+i, cien=(1.5, 2.5, 2.5, .3), kontur=1)
    # tętnica towarzyszy oskrzelu, żyły w przegrodach
    gal = [[(0, -26), (0, 10), (-1, 50)], [(-1, 48), (-16, 76), (-30, 100)], [(-1, 48), (14, 74), (28, 98)], [(-1, 50), (0, 90), (-1, 128)], [(-30, 98), (-44, 120), (-52, 146)], [(-30, 98), (-52, 146), (-70, 196)], [(28, 96), (42, 118), (50, 142)], [(28, 96), (52, 138), (74, 190)], [(-1, 124), (-14, 168), (-25, 208)], [(-1, 124), (14, 164), (28, 202)], [(-70, 192), (-80, 226), (-84, 260)], [(-25, 204), (-28, 236), (-30, 264)], [(28, 198), (28, 232), (26, 262)], [(74, 186), (82, 222), (84, 260)], [(-1, 124), (-2, 140), (-2, 156)]]
    rr = [(12, 10.5, 9)]+[(7, 6, 5.4)]*3+[(4.6, 3.8, 3)]*11; konc = {4, 6, 8, 9, 10, 11, 12, 13, 14}
    tt = [szereg([g(q[0]+(13 if i == 0 else 5), q[1]-(0 if i == 0 else 3)) for q in l], [v*.62 for v in r]) for i, (l, r) in enumerate(zip(gal, rr))]
    P.bryla(unary_union(tt), T_PL, r=3, kontur=.8, cien=(1.5, 2.5, 2.5, .3)); K['zt'] = tt
    os_ = [szereg([g(*q) for q in l], r) for l, r in zip(gal, rr)]
    c = unary_union(os_).buffer(1.5).buffer(-1.5); P.bryla(c, OSK, r=6, wyp=1.1, kontur=1, cien=(1.5, 2.5, 2.5, .35))
    K['z-osk'], K['z-obl'] = os_[0], unary_union([os_[i] for i in range(1, 15) if i not in konc]); K['z-kon'] = [os_[i] for i in sorted(konc)]
    for l, r in zip(gal[4:], rr[4:]):                       # wejście do grona zwęża się
        pass
    for i in range(6): y = -20+i*11; x = (-1)**i*2; P.bryla(ksztalt([g(-11+x, y), g(9+x*.6, y+.6), g(9.6+x*.6, y+5.6), g(-11+x, y+5)], 1.).intersection(os_[0].buffer(-.6)), SKRZ, r=2, kontur=.6)
    zy = [[(z*117, 296), (z*113, 226), (z*96, 140), (z*62, 70), (z*30, 12), (z*28, -26)] for z in (-1, 1)]; zz = [szereg([g(*q) for q in l], [2, 3, 3.8, 4.6, 5.4, 5.6]) for l in zy]
    K['przeg'] = [Polygon(krzywa([g(z*v[0], v[1]) for v in [(24, 2), (57, 60), (97, 140), (117, 230), (119, 304)]], 3)+krzywa([g(z*v[0], v[1]) for v in [(127, 304), (125, 230), (106, 140), (66, 60), (36, 4)]], 3)).buffer(1) for z in (-1, 1)]
    for q in K['przeg']: P.bryla(q, ('#b79c7c', '#eadcc4', '#fffaf0', '#8a7250'), r=3, kontur=.7)
    for q in zz: P.bryla(q, Z_PL, r=3, kontur=.9, cien=(1, 2, 2, .3))
    for z in (-1, 1):
        for t in (.12, .3, .48, .66):
            v = zy[0 if z < 0 else 1]; c_ = krzywa(v, 1.); p = c_[int(t*len(c_)*.8)]; P.bryla(szereg([g(*p), g(p[0]-z*9, p[1]+9), g(p[0]-z*15, p[1]+20)], [2, 1.5, .7]), Z_PL, r=1.5, kontur=.6)
    K['zz'] = zz; op = Polygon([g(-172, 302), g(172, 302), g(172, 313), g(-172, 313)]); P.bryla(gladko(op, 3), OPLUCNA, r=5, kontur=1, cien=(2, 4, 4, .25)); K['opl'] = op
    e = lambda x, y, a, b, pal, dno: (P.bryla(affinity.scale(Point(g(x, y)).buffer(1), a, b), pal, r=2, kontur=.9), P.plama(affinity.scale(Point(g(x, y)).buffer(1), a*.7, b*.66), dno, .92, .5))
    e(0, -26, 12, 4.4, OSK, '#4a2226'); e(13, -26, 7.4, 3, T_PL, '#2a3354'); e(-28, -26, 5.6, 2.4, Z_PL, '#5a1a20'); e(28, -26, 5.6, 2.4, Z_PL, '#5a1a20')
    if not P.sucho:
        for z in (-1, 1): t7.zniknij(P, box(min(ZX+z*140, ZX+z*260), ZY-60, max(ZX+z*140, ZX+z*260), ZY+340), 9)
        for z in (-1, 1): t7.zniknij(P, Polygon([g(z*40, -40), g(z*200, -40), g(z*200, 110), g(z*98, 60), g(z*52, 10)]), 12)

# ------------------------------------------------------------------ przewodzik, woreczki i pęcherzyki w przekroju (własny układ pól)
CX, CY, CR = 846, 962, 134
def pecherzyki(P):
    ram = Point(CX, CY).buffer(CR, 64); rnd = random.Random(8); g = lambda x, y: (CX+x, CY+y)
    osie = [([(0, -170), (-2, -110), (0, -50)], [25, 25, 26]), ([(0, -50), (-34, -4), (-62, 44), (-74, 76)], [25, 23, 22, 18]), ([(0, -50), (38, 0), (58, 52), (62, 84)], [25, 23, 22, 18])]
    sw = [szereg([g(*q) for q in l], r) for l, r in osie]; L = gladko(unary_union(sw), 8); K['lum-d'], K['lum-w'] = sw[0], [s.difference(sw[0]) for s in sw[1:]]
    pts = []; o = list(krzywa(list(L.buffer(17).exterior.coords)[:-1], 1., True)) if False else list(L.buffer(17).simplify(.5).exterior.coords)
    s = np.r_[0, np.cumsum([math.dist(a, b) for a, b in zip(o, o[1:])])]; n = int(s[-1]/37.5)
    for i in range(n): q = (i+.5)*s[-1]/n; pts.append((float(np.interp(q, s, [v[0] for v in o])), float(np.interp(q, s, [v[1] for v in o]))))
    n1 = len(pts); zaj = L.buffer(17+24)
    for j in range(12):
        for i in range(12):
            q = (CX-200+(i+.5*(j % 2))*37+rnd.uniform(-5, 5), CY-200+j*34+rnd.uniform(-5, 5))
            if not zaj.contains(Point(q)): pts.append(q)
    vor = shapely.voronoi_polygons(MultiPoint(pts), extend_to=box(CX-400, CY-400, CX+400, CY+400)); kom = []
    for c in vor.geoms:
        i = next((k for k, q in enumerate(pts) if c.contains(Point(q))), None)
        if i is not None: kom.append((i, c))
    P.bryla(ram, ('#a8645c', '#dc9f94', '#f6d4ca', '#6b3c38'), r=8, wyp=.4, kontur=0, cien=(5, 8, 9, .28))      # przegrody: tło, w którym wydrążone są pęcherzyki
    wl, K['pec'], K['pec2'] = [], [], []
    for i, c in kom:
        q = gladko(c.buffer(-2.5), 7)
        if i < n1: q = c.buffer(-2.6).difference(L.buffer(-7)); q = q.buffer(-4).buffer(4)
        q = q.intersection(ram)
        if q.is_empty or q.area < 60: continue
        q = max(q.geoms, key=lambda v: v.area) if hasattr(q, 'geoms') else q; (K['pec'] if i < n1 else K['pec2']).append(q)
        P.bryla(q, ('#c98a80', '#f3cfc4', '#fff0ea', '#93524b') if i < n1 else ('#c08a82', '#e6c1b8', '#f8e2db', '#93605a'), r=13, wyp=-1.0, kontur=.9 if i < n1 else .8)
        if not P.sucho:            # sieć naczyń włosowatych na ścianie w głębi
            for l in siatka(q, 8.5, seed=30+i):
                v = LineString(l).intersection(q.buffer(-1.5))
                for w in (v.geoms if hasattr(v, 'geoms') else [v]):
                    if w.geom_type == 'LineString' and w.length > 1.5: P.kreska(list(w.coords), '#b8433f', 1.9 if i < n1 else 1.4, .52 if i < n1 else .34, gladka=False)
    L2 = L.intersection(ram); K['lum'] = L2; q = L.buffer(-3.5); P.plama(q.intersection(ram), '#fdf1ea', 1., 3.2); P.plama(affinity.translate(q, 5, 7).intersection(L2.buffer(-6)), '#fffaf6', .8, 6)
    # przegrody między sąsiednimi pęcherzykami kończą się przy świetle wolnym, zgrubiałym brzegiem
    ps = {i: c for i, c in kom if i < n1}; K['wolne'] = []
    for i in range(n1):
        a, b = ps.get(i), ps.get((i+1) % n1)
        if a is None or b is None: continue
        w = a.buffer(.05).intersection(b.buffer(.05)).buffer(1.6).intersection(L.buffer(1).difference(L.buffer(-7.5)))
        if w.is_empty or not ram.buffer(-4).contains(w.centroid): continue
        p = w.centroid; d = L.boundary.interpolate(L.boundary.project(p)); z = Point((p.x*.5+d.x*.5), (p.y*.5+d.y*.5)); K['wolne'].append(z); P.bryla(z.buffer(4.2), ('#a3483f', '#dc8d80', '#f8ccbf', '#742f29'), r=3, kontur=.9, cien=(1, 1.6, 1.6, .3))
    # naczynia włosowate przecięte w przegrodach
    prz = ram.buffer(-2).difference(unary_union(K['pec']+K['pec2']+[L2.buffer(-6)])); K['przg'] = prz.intersection(unary_union(K['pec']).buffer(5.2)).buffer(-.3).buffer(.3)
    if not P.sucho:
        for i in range(460):
            x, y = rnd.uniform(CX-CR, CX+CR), rnd.uniform(CY-CR, CY+CR); p = Point(x, y)
            if prz.contains(p.buffer(1.5)): P.plama(p.buffer(1.75), '#8d2329', .85, .2); P.plama(p.buffer(.8), '#ef9a90', .8, .2)
    P.bryla(ram.buffer(4).difference(ram), ('#a08a72', '#e2d3bd', '#fffaf0', '#7d6850'), r=2, kontur=1); K['ram'] = ram

GS = 44.; GX = (505, 838, (0, 0, 0))
def lupa(P, c, r, cel, sz):
    """Powiększenie: kółko i dwie cienkie linie do następnego rysunku."""
    P.plama(Point(c).buffer(r+1.2, 48).difference(Point(c).buffer(r-1.2, 48)), '#7a5a22', .85); 
    for q in cel: a = math.atan2(q[1]-c[1], q[0]-c[0]); P.plama(pas([(c[0]+math.cos(a)*r, c[1]+math.sin(a)*r), q], [.8, .8]), '#7a5a22', .55)
def podklad():
    P = t7.start(H, SZKIC, SUCHO)
    for k, pts in (('p', PP), ('l', PL)):
        g = ksztalt([F_(*q) for q in pts]); K['pl-'+k] = g
        if not P.sucho:
            st = P.im.copy(); tkanka(P, g, BLADE, r=50, zrazik=22, siatka_op=.16, drobna=.05, wyp=.7, cien=(6, 9, 11, .24), seed=5 if k == 'p' else 6); P.im[:] = st*.30+P.im*.70
    K['fis'] = [[F_(*q) for q in v] for v in ([(-3.9, 13.3), (-6.4, 13.35), (-9.4, 13.0), (-13.1, 12.2)], [(-8.3, 19.9), (-9.6, 17.6), (-11.2, 15.6), (-13.2, 13.9)], [(8.5, 20.4), (9.6, 18.0), (11.1, 15.6), (12.95, 13.4)])]
    for v, g in zip(K['fis'], ('p', 'p', 'l')):
        q = LineString(v).intersection(K['pl-'+g].buffer(-1)); q = max(q.geoms, key=lambda l: l.length) if hasattr(q, 'geoms') else q; K.setdefault('fis2', []).append(list(q.coords)); P.kreska(list(q.coords), '#9a6a64', 1.8, .5)
    O['d'] = ujecie3(P, 'os_d', lambda: scena_drzewa(gl=6), PRZOD, SDD, SD, (140, 20, 720, 690), (3, 5, 5, .28), kontur=.9, wygas=dict(gora=0))
    zrazik(P); O['g'] = ujecie3(P, 'os_g', scena_grona, patrz((0, .10, 1)), GX, GS, (300, 760, 410, 350), (4, 7, 7, .26), kontur=.8, ao=1.1)
    pecherzyki(P)
    c = F_(-11.6, 20.6); lupa(P, c, 11, [(ZX-30, ZY-24), (ZX+34, ZY-28)], 0)
    c = (ZX+84, ZY+262); lupa(P, c, 38, [(330, 916), (374, 1000)], 0)
    c = (GX[0]+4.75*GS*math.sin(.62), GX[1]+4.75*GS*math.cos(.62)); lupa(P, c, 22, [(CX-CR*.93, CY-CR*.5), (CX-CR*.72, CY+CR*.76)], 0)
    P.zapisz('oskrzela'); return P
SKR = {1: 'szczytowe', 2: 'tylne', 3: 'przednie', 4: 'boczne', 5: 'przyśrodkowe', 6: 'górne', 7: 'podstawowe przyśrodkowe', 8: 'podstawowe przednie', 9: 'podstawowe boczne', 10: 'podstawowe tylne'}
def tablica():
    T = Tablica('oskrzela', 'Drzewo oskrzelowe', H, 'tchawica', 'arbor bronchialis', 'numery 1–10 i kolory jak segmenty płuc', uklad='o')
    T.widok('drzewo', 'Drzewo oskrzelowe', 0, 0, 1000, 742, 'płuco prawe po lewej', (500, 728, 's')); T.widok('zrazik', 'Zrazik', 0, 752, 335, 448, 'podstawą pod opłucną', (ZX, 1146, 's')); T.widok('grono', 'Grono', 310, 752, 395, 448, 'drzewo pęcherzykowe', (505, 1158, 's')); T.widok('pech', 'Pęcherzyki', 690, 800, 310, 400, 'w przekroju', (CX, 1136, 's'))
    o, w = O['d'], 'drzewo'; sr = dict(w=w, gl=.8, uprosc=.75, min_=22)
    T.obszar('o-pluco-prawe', K['pl-p'], w=w, z=0); T.obszar('o-pluco-lewe', K['pl-l'], w=w, z=0); ob(T, o, 'o-tchawica', o.maska('o-tchawica', 'o-tchawica#c', 'o-tchawica#o'), z=3, **sr)
    w0 = [i for i in B if 'glowne' not in i]; ob(T, o, 'o-drzewo-oskrzelowe', o.maska(*w0, *[i+'#c' for i in w0], *[i+'#d' for i in w0]), z=1, w=w, gl=1.0, uprosc=1.3, min_=60)
    for i in B: ob(T, o, i, o.maska(i, i+'#c', i+'#d'), z=4, **sr)
    # zrazik
    g = lambda x, y: (ZX+x, ZY+y); w = 'zrazik'; a = lambda i, q, z, **k: T.obszar(i, q, w=w, z=z, **k); a('o-zraziki-plucne', K['zraz'], 2); a('o-grona', K['gr'], 4, pod=[K['z-obl']]); a('o-przegrody-miedzyzrazikowe', K['przeg'], 3, r=1.5); a('o-oskrzeliki', K['z-obl'], 5, r=1.5); a('o-oskrzeliki-koncowe', K['z-kon'], 6, r=1.5)
    # grono
    o, w = O['g'], 'grono'; kw = dict(w=w, gl=.8, uprosc=.7, min_=16); m = o.maska; ALL = ('oddI', 'oddII', 'oddIII', 'odd#a', 'przew', 'przew#a', 'wor', 'wor#a')
    ob(T, o, 'o-grona', m(*ALL), z=1, **kw); ob(T, o, 'o-drzewo-pecherzykowe', m(*ALL), z=2, **kw); ob(T, o, 'o-oskrzeliki-koncowe', m('konc', 'konc#p', 'dno'), z=3, **kw); ob(T, o, 'o-oskrzeliki-oddechowe', m(*ALL[:4]), z=4, **kw); ob(T, o, 'o-przewodziki-pecherzykowe', m('przew', 'przew#a'), z=4, **kw); ob(T, o, 'o-woreczki-pecherzykowe', m('wor', 'wor#a'), z=5, **kw); ob(T, o, 'o-pecherzyki-plucne', m('odd#a', 'przew#a', 'wor#a'), z=6, **kw)
    # pęcherzyki
    w = 'pech'; ram = K['ram']; lum = K['lum']; pd = box(0, 0, 1000, CY-48); T.obszar('o-przewodziki-pecherzykowe', lum.intersection(pd), w=w, z=3); T.obszar('o-woreczki-pecherzykowe', lum.difference(pd), w=w, z=3); T.obszar('o-pecherzyki-plucne', K['pec'], w=w, z=5); T.obszar('o-przegroda-miedzypecherzykowa', K['przg'], w=w, z=7, r=1)
    # ---- podpisy drzewa
    o = O['d']; w = 'drzewo'
    def q(i, x, y, k, u=None, p=1, n=None, cel=None):
        c = cel or tuple(os3(B[i][0], 40)[int(u*39)]); T.podpis(i, x, y, k, o.na(c) if len(c) == 3 else c, p, n=n, w=w)
    sg = lambda i, x, y, k, u=.85, n=None, p=1: q(i, x, y, k, u, p, n or '%d %s' % (nr(i), SKR[nr(i)]))
    sg('o-os1-p', 262, 108, 'p', .9); sg('o-os2-p', 204, 176, 'p', .9); sg('o-os3-p', 172, 262, 'p', .95); sg('o-os6-p', 158, 330, 'p', .95); sg('o-os4-p', 146, 408, 'p', .95); sg('o-os8-p', 146, 494, 'p', .9); sg('o-os9-p', 150, 590, 'p', .95); sg('o-os10-p', 456, 604, 'l', .75)
    q('o-op-srodkowe', 456, 376, 'l', .5); q('o-op-dolne-prawe', 456, 432, 'l', .45); sg('o-os5-p', 456, 484, 'l', .75); sg('o-os7-p', 456, 536, 'l', .8)
    sg('o-os1-l', 742, 74, 'l', .95); sg('o-os2-l', 806, 136, 'l', .95); sg('o-os3-l', 836, 226, 'l', .95); sg('o-os6-l', 848, 300, 'l', .55); sg('o-os4-l', 850, 372, 'l', .95, '4 języczka górne'); sg('o-os5-l', 850, 450, 'l', .95, '5 języczka dolne'); sg('o-os8-l', 858, 528, 'l', .9); sg('o-os9-l', 862, 606, 'l', .97); sg('o-os10-l', 732, 654, 's', .75); sg('o-os7-l', 636, 668, 'p', .85)
    q('o-op-gorne-prawe', 426, 176, 's', .5, 1, 'płatowe górne prawe'); q('o-op-gorne-lewe', 566, 226, 'l', .4, 2)
    q('o-op-dolne-lewe', 610, 470, 'p', .5, 2); q('o-oskrzele-glowne-prawe', 400, 268, 'p', .3, 2); q('o-oskrzele-glowne-lewe', 566, 262, 'l', .5, 2); q('o-tchawica', 546, 70, 'l', p=2, cel=(.6, -1.0, 2.2)); q('o-galaz-gorna-l', 700, 306, 'l', .6, 2); q('o-galaz-wstepujaca-l', 700, 262, 'l', .5, 2); q('o-galaz-dolna-l', 700, 340, 'l', .5, 2); q('o-pluco-prawe', 300, 700, 'p', p=2, cel=F_(-11.8, 21.8)); q('o-pluco-lewe', 700, 712, 'p', p=2, cel=F_(11.4, 22.4))
    p = lambda w, i, x, y, k, c, pr=1, n=None: T.podpis(i, x, y, k, c, pr, n=n, w=w)
    p('zrazik', 'o-zraziki-plucne', 28, 806, 'p', g(-40, 66)); p('zrazik', 'o-przegrody-miedzyzrazikowe', 14, 876, 'p', g(-108, 160)); p('zrazik', 'o-oskrzeliki-koncowe', 14, 968, 'p', g(-69, 194)); p('zrazik', 'o-grona', 14, 1040, 'p', g(-92, 262)); p('zrazik', 'o-oskrzeliki', 276, 866, 'l', g(17, 78))
    u = O['g'].na; p('grono', 'o-oskrzeliki-koncowe', 546, 790, 'l', u((.1, .9, .2))); p('grono', 'o-oskrzeliki-oddechowe', 476, 820, 'p', u((-.42, -.62, .3))); p('grono', 'o-pecherzyki-plucne', 592, 868, 'l', u((1.2, -1.75, .5))); p('grono', 'o-przewodziki-pecherzykowe', 392, 1092, 's', u((-1.3, -3.7, .5))); p('grono', 'o-woreczki-pecherzykowe', 618, 1092, 's', u((1.4, -4.72, .4)))
    p('pech', 'o-przewodziki-pecherzykowe', 900, 806, 'l', (CX, CY-108)); p('pech', 'o-pecherzyki-plucne', 992, 904, 'l', (CX+88, CY-14)); p('pech', 'o-przegroda-miedzypecherzykowa', 992, 990, 'l', tuple(K['wolne'][len(K['wolne'])//3].coords[0]) if K['wolne'] else (CX+80, CY+30), 2); p('pech', 'o-woreczki-pecherzykowe', 980, 1080, 'l', (CX+58, CY+56))
    t = lambda n, x, y, k, c, la, pr=2: T.napis_tla(n, x, y, k, c, la, pr)
    t('małe oskrzele', 268, 780, 'l', g(4, -6), 'bronchus', 1); t('gałąź t. płucnej', 268, 806, 'l', g(13, 16), 'ramus a. pulmonalis'); t('żyła w przegrodzie', 60, 772, 'p', g(-30, 6), 'vena interlobularis'); t('opłucna płucna', 60, 1124, 'p', g(-100, 308), 'pleura pulmonalis'); t('sieć naczyń włosowatych', 700, 1090, 'p', (CX-84, CY+52), 'rete capillare', 2)
    T.przejscie('tchawica', 'o-tchawica', 600, 34, 'g', 'Tchawica'); T.przejscie('segmenty', 'o-segmenty', 40, 40, 'l', 'Segmenty'); T.przejscie('naczynia-pluc', 'o-naczynia-plucne', 40, 84, 'l', 'Naczynia płuc')
    return T
if __name__ == '__main__':
    P = podklad()
    if '--png' in sys.argv: Image.fromarray((np.clip(P.im, 0, 1)*255).astype(np.uint8)).save(A+'/robocze/O3_c.png')
    tablica().zapisz()
