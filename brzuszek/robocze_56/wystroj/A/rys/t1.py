from wyc import *

def petalF(b, a, w):
    b = np.array(b, float); a = np.array(a, float); d = b - a; L = np.linalg.norm(d); u = d / L; n = np.array([-u[1], u[0]])
    q = lambda t, s: a + u * L * t + n * w * s
    g = shape([tuple(q(*z)) for z in ((-.03, 0), (.03, .1), (.3, .19), (.62, .38), (.86, .5), (1.0, .4), (1.07, 0), (1.0, -.4), (.86, -.5), (.62, -.38), (.3, -.19), (.03, -.1))])
    return g, q, L, u, n

def nerka():
    R = Ryc('nerka', 330, 420); A = -12
    r = lambda g: rot(g, A)
    bean = shape('-10,-128 34,-133 76,-107 100,-55 107,0 100,56 76,104 34,129 -12,124 -44,98 -55,62 -47,33 -35,11 -31,-6 -36,-24 -48,-47 -58,-80 -44,-112')
    win = shape('-8,-101 30,-105 61,-84 79,-43 84,0 79,44 61,82 30,102 -9,98 -30,76 -34,52 -24,31 -14,14 -10,-4 -14,-22 -25,-42 -36,-68 -28,-90')
    # torebka włóknista: arkusz pod spodem, z boku odchodzi jak łupina
    caps = U(grow(bean, 2.2), shape('60,-118 92,-92 113,-50 120,2 113,58 92,102 58,126 40,130 60,60 60,-60'))
    R.add('a', r(caps), 2)
    # kora: nad każdą piramidą łuk (tętnica łukowata) i promienie (tętnice międzyzrazikowe)
    C = np.array([-2., 0.])
    dirs = [-113, -78, -42, -8, 27, 63, 103]; rin = [46, 47, 42, 39, 41, 46, 46]
    arcs = []; petals = []; cups = []; br = []
    ringo = grow(bean, -5).exterior
    for i, (dg, ri) in enumerate(zip(dirs, rin)):
        u = np.array([math.cos(rad(dg)), math.sin(rad(dg))]); a = C + u * ri
        hit = LineString([C, C + u * 300]).intersection(win.exterior); e = np.array((hit if hit.geom_type == 'Point' else list(hit.geoms)[-1]).coords[0])
        L0 = np.linalg.norm(e - a); b = a + u * (L0 - 7); w = 2 * np.linalg.norm(b - C) * math.sin(rad(16.2))
        w = min(w, 47)
        g, q, L, uu, n = petalF(b, a, w)
        sl = [slit(np.array([q(.2 + .05 * abs(s) * 4, s * .34), q(.55, s * .72), q(.93 - abs(s) * .32, s * 1.0)]), 2.5, .7, .62, 14) for s in (-.33, -.17, 0, .17, .33)]
        petals.append((g, cut(g, *sl)))
        o = a + u * 6; cups.append(cupshape(o, u, 25, 10))
        # łuk i promienie w korze
        s = np.linspace(-1, 1, 15); am = np.linalg.norm(b - C) + 15.5
        arc = np.array([C + np.array([math.cos(rad(dg) + x * .245), math.sin(rad(dg) + x * .245)]) * (am - 5.5 * x * x) for x in s])
        arcs.append(slit(arc, 2.7, .45))
        for x in (-.72, -.36, 0, .36, .72):
            th = rad(dg) + x * .245; v = np.array([math.cos(th), math.sin(th)]); p0 = C + v * (am - 5.5 * x * x + 3.6)
            z = LineString([p0, p0 + v * 200]).intersection(ringo); z = z if z.geom_type == 'Point' else min(z.geoms, key=lambda t: t.distance(Point(p0)))
            z = np.array(z.coords[0]); arcs.append(slit(np.linspace(p0, p0 + (z - p0) * (.92 if abs(x) < .1 else .78), 5), 2.1, .7, .35, 9))
    R.add(2, r(cut(bean, win, *arcs)), 1)
    R.add(1, r(inter(grow(win, 1.2), bean)), 0)
    # brzeg okna: jaśniejszy pasek = grubość rozciętej fasoli
    R.add('b', r(cut(grow(win, 2.0), grow(win, -.4))), 0)
    for i, (g, h) in enumerate(petals):
        R.add([3, 'c'][i % 2], r(h), 1)
    # drzewko: moczowód (łodyga) → miedniczka → 2 kielichy większe → 7 mniejszych
    stem = tube(spline('-6,3 -22,5 -40,14 -53,33 -59,62 -57,100 -51,140 -55,180 -68,222'), [(0, 22), (.08, 20), (.17, 14), (.27, 9.5), (.5, 8), (1, 7)])
    for t, ws in (('-14,4 -6,-8 -6,-24', (17, 11)), ('-14,4 2,6 8,20', (16, 11)),
                  ('-6,-18 -10,-28 -17,-38', (10, 6.5)), ('-6,-18 0,-30 5,-42', (10, 6.5)), ('-6,-16 8,-20 24,-28', (10, 6.5)), ('-8,0 12,-4 32,-5', (12, 6.5)),
                  ('4,12 18,14 29,17', (9, 6.5)), ('6,16 12,26 16,37', (10, 6.5)), ('4,14 -2,28 -10,40', (10, 6.5))):
        br.append(tube(spline(t), [(0, ws[0]), (1, ws[1])]))
    tree = crotch(U(stem, br, cups), 3.2)
    R.add(5, r(tree), 2)
    # naczynia we wnęce: tętnica i przed nią żyła – ucięte gałązki
    ar = tube(spline('-98,2 -74,-3 -50,-7 -30,-4 -14,-12 -8,-22'), [(0, 9), (.6, 8), (1, 3)])
    vn = tube(spline('-104,-26 -76,-25 -50,-21 -30,-17 -18,-24 -14,-34'), [(0, 16), (.6, 13), (1, 4)])
    R.add('b', r(ar), 1); R.add(1, r(ell(-98, 2, 2.0, 3.6, 8)), 0)
    R.add('a', r(vn), 1); R.add('k', r(ell(-104, -26, 3.2, 6.4, 6)), 0)
    # nadnercze: półksiężycowaty liść na biegunie górnym
    lf = shape('40,-143! 10,-153 -26,-147 -57,-124 -76,-90 -76,-58! -61,-83 -42,-106 -14,-124 14,-133')
    rib = [slit(spline('30,-142 2,-144 -30,-134 -55,-110 -72,-74'), 3.4, .55, .5)]
    for x0, y0, x1, y1 in ((8, -142, 7, -134), (-10, -139, -12, -128), (-26, -132, -27, -118), (-40, -121, -40, -107), (-52, -107, -50, -95), (-62, -91, -59, -81), (2, -146, -3, -151), (-18, -140, -25, -145), (-36, -128, -45, -131), (-50, -113, -60, -114), (-62, -96, -71, -94)):
        rib.append(slit(np.linspace((x0, y0), (x1, y1), 6), 2.5, .7, .35, 10))
    R.add(3, r(cut(lf, *rib)), 2)
    # listek i wąs na moczowodzie
    td, _ = tendril(*r(Point(-56, 128)).coords[0], -8, 92, 1.55, 1, 1.9, 4.6, 2.2)
    R.add(2, td, 1)
    g, m = leaf(74, 40, .16); v = leafveins(74, 40, .16, 4, 2.3, 3.2)
    x, y = r(Point(-55, 112)).coords[0]
    R.add(2, place(cut(g, *v), x - 1, y, -62), 1)
    return R.fit(8)

if __name__ == '__main__':
    dump([nerka()], 't1.json')
