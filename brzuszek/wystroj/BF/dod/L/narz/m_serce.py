"""świat „Narządy płciowe”: serce z papieru złożonego na pół – lewa połowa żeńska, prawa męska; narządy homologiczne leżą naprzeciw siebie:
   macica – gruczoł krokowy z pęcherzykiem, jajowód – nasieniowód, jajnik – jądro, pochwa – prącie"""
import os, sys
sys.path.insert(0, os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../gen'))
import stary
from wyc import *

def cells(core, F, A, wmax, rmin=0, up=1.2):
    """wachlarz kropel od ogniska F w wolnym polu core"""
    out = []
    for a, b in zip(A, A[1:]):
        m = (a + b) / 2; w = (b - a) * D
        l = LineString([F, (F[0] + 400 * math.cos(m * D), F[1] + 400 * math.sin(m * D))]).intersection(core)
        for q in ([l] if l.geom_type == 'LineString' else list(getattr(l, 'geoms', []))):
            if q.is_empty or q.length < 11: continue
            r = [math.hypot(x - F[0], y - F[1]) for x, y in q.coords]; r0, r1 = min(r) + 1.2, max(r) - 1.2
            if r0 < rmin: continue
            out.append(T(drop(r1 - r0, min(w * r1 * .60, wmax), up), F[0] + r0 * math.cos(m * D), F[1] + r0 * math.sin(m * D), m).intersection(core))
    return [soft(c, .5) for c in out]

def galaz(c, n, L, w, pole):
    """gałązka wycięta w papierze: łodyżka wzdłuż krzywej c, pary listków i listek na końcu"""
    p = Path(c); G = [ribbon(c, lambda t: 2.7 - 1.2 * t)]
    for i in range(n):
        x, y, a = p.at(p.L * (.10 + .80 * i / (n - 1))); k = 1 - .10 * i / (n - 1)
        G += [T(leaf(L * k, w * k, .5), x, y, a + s * 47) for s in (1, -1)]
    x, y, a = p.at(p.L); G.append(T(leaf(L, w, .5), x, y, a))
    g = soft(U(G).intersection(pole.buffer(-.4)), .35)
    return [g] if g.geom_type == 'Polygon' else [q for q in g.geoms if q.area > 14]

def serce(id='serce'):
    P = Piece(id, tol=.3); hp = box(0, -400, 400, 400)
    # ------------------------------------------------ połowa żeńska (rysowana po dodatniej stronie, potem odbita)
    ut = shape('0,-54! 22,-54 42,-47 54,-35 53,-17 43,8 32,31 25,46 26,60 30,75 27,89 15,97 0,98!')
    en = shape('0,-26! 17,-28 38,-35.5! 28,-12 15,13 8,34 6,48 6.4,72 0,78!')
    tc = curve('47,-40 57,-60 74,-86 100,-103 130,-96 147,-70 149,-42'); tw = lambda t: 9 if t < .26 else 9 + 13.5 * ((t - .26) / .74) ** 1.3
    tube = ribbon(tc, tw, cap=False)
    ov = AF.translate(AF.rotate(shape('-30,1 -19,-15 3,-19 23,-13 31,2 21,15 0,18 -21,14'), -8, origin=(0, 0)), 99, -26)
    lig = ribbon(curve('48,-22 62,-23 76,-23'), 7)
    fx, fy, fa = 148.5, -44, 97; fim, fsl = [], []
    for da, L in ((-78, 19), (-54, 24), (-32, 28), (-10, 31), (13, 33), (37, 34), (62, 31), (86, 25)):
        a = fa + da; fim.append(T(leaf(L, 10, .62), fx - 2 * math.cos(fa * D), fy - 2 * math.sin(fa * D), a)); fsl.append(T(drop(L * .5, 2.6, 1), fx + L * .32 * math.cos(a * D), fy + L * .32 * math.sin(a * D), a))
    fim = U(fim, circ(fx, fy - 2, 12))
    rim = '154,-40! 158,-8 150,28 130,60 104,88 76,112 50,136 26,166 0,195!'                         # wspólny brzeg serca po obu stronach
    wing = shape('22,62! 40,6 50,-36! 60,-62 76,-88 102,-102 130,-95 146,-70 ' + rim + ' 0,150! 20,120').buffer(0)
    vag = shape('0,92! 27,90 36,99 37,118 33,142 25,164 12,182 0,193!')
    # macica, pochwa, skrzydło (więzadło szerokie)
    FW = U(wing).difference(ut.buffer(-3)); core = FW.buffer(-4.6).difference(U(ut.buffer(5.4), tube.buffer(3.4), ov.buffer(5), lig.buffer(3.4), vag.buffer(5), fim.buffer(3.6)))
    lo = core.difference(shape('20,-240! 40,-22! 90,-10! 128,0! 200,-20! 240,-240!')); up = core.intersection(shape('40,-52! 78,-30! 118,-40! 128,-60! 200,-240! 40,-240!'))
    lc = cells(lo, (14, 84), [-68, -56, -44.5, -33.5, -23, -13, -3, 7, 18, 30, 43, 57], 13)
    uc = []; tp = Path(tc)
    ug = galaz(curve('66,-46 74,-62 90,-74 108,-76 123,-66'), 5, 13, 6, up)
    # ------------------------------------------------ połowa męska
    vd = curve('6.5,26 8,2 14,-34 30,-74 62,-101 100,-104 132,-86 149,-52 152,-14 146,20 134,48 118,68 104,77'); vw = lambda t: np.interp(t, [0, .05, .14, .20, .93, 1], [7, 14, 13, 8.4, 8.4, 10])
    v = ribbon(vd, vw)
    vsc = Path(curve('9,30 22,14 37,-4 45,-28')); vs = ribbon(vsc.p, lambda t: np.interp(t, [0, .2, .8, 1], [9, 21, 22, 13]))
    r = ring(vs); n = max(8, round(r.L / 11.4)); vs = soft(U(vs, [circ(*r.at(r.L * (i + .5) / n)[:2], 6.4, 8) for i in range(n)]), .6).intersection(hp)
    pr = shape('0,20! 17,18 34,27 39,42 32,58 17,69 0,72!')
    tx, ty, ta = 86, 24, -16
    T0 = shape('0,-41 19,-37 31,-19 35,5 29,28 15,42 -4,44 -20,35 -29,14 -28,-13 -18,-33')
    loc = lambda x, y: (tx + x * math.cos(ta * D) - y * math.sin(ta * D), ty + x * math.sin(ta * D) + y * math.cos(ta * D))
    TT = AF.translate(AF.rotate(T0, ta, origin=(0, 0)), tx, ty)
    epc = np.array([loc(x, y) for x, y in curve('-10,-45 10,-48 28,-38 39,-16 41,8 34,30 20,48')]); epw = lambda t: np.interp(t, [0, .12, .3, .55, .85, 1], [14, 19, 16, 11, 12, 12]); ep = ribbon(epc, epw)
    pen = shape('0,64! 15,63 19,82 18.6,112 18,146! 0,147!'); gl = shape('0,145! 23.5,143 23,157 15,175 6,187 0,193!')
    mos = shape('8,30! 9,0 16,-36 32,-74 64,-101 100,-104 132,-86 149,-52 152,-14! 158,-8 150,28 130,60 104,88 76,112 50,136 26,166 0,195! 0,60!').buffer(0)
    MW = mos.difference(U(pr.buffer(-3))); mcore = MW.buffer(-4.6).difference(U(pr.buffer(5), vs.buffer(4), v.buffer(3.6), TT.buffer(4), ep.buffer(4.6), pen.buffer(5), gl.buffer(5)))
    mc = cells(mcore.intersection(shape('0,60! 70,70! 86,66! 112,74! 200,60! 200,220! 0,220!')), (6, 52), [6, 15, 24, 33, 42.5, 52.5, 63], 12)
    # pole pod łukiem nasieniowodu: krople zawieszone na łuku (jak pod jajowodem), schodzą się ku pęcherzykowi
    hc = MW.buffer(-4.6).difference(U(vs.buffer(4.4), v.buffer(4), TT.buffer(5), ep.buffer(5.4)))
    mg = galaz(curve('55,-30 61,-53 77,-70 98,-74 118,-62 130,-38'), 7, 18, 8, hc)
    # osłonki wokół jądra – łuki współśrodkowe zamiast kropel tam, gdzie jest miejsce
    # ------------------------------------------------ spód
    fem = U(ut, tube, fim, wing, vag); mal = U(v, vs, pr, TT, ep, pen, gl, mos)
    sil = fill(soft(U(mir(fem), mal, box(-6, -40, 6, 150)), 1.4)); P.add(1, lace(sil.buffer(4), 10.9, 6.1, 1.4, 1.5, start=(0, -58)))
    # skrzydła serca
    P.add(4, U(mir(cut(FW, *lc, *uc)), cut(MW, *mc)), soft=.25)
    P.add(3, U(mir(U(ug)), U(mg)), soft=.1)
    # żeńska: jajowód ze strzępkami, więzadło, pochwa
    wav = [T(AF.translate(almond(9, 1.8 + tw(t) * .14), -4.5, 0), *(lambda q: (q[0], q[1], q[2] + (24 if i % 2 else -24)))(tp.at(tp.L * t))) for i, t in enumerate(np.linspace(.12, .93, 13))]
    z = vag.buffer(0); rug = [T(drop(24 - i * 1.6, 4.4, 1), 4, 114 + i * 10 + 4, -12) for i in range(7)]
    vin = z.buffer(-4.4).union(z.buffer(-4.4 + .1).intersection(box(0, 90, 3, 300))); vin = U(vin, box(0, 96, 4, 180).intersection(z)).buffer(0)
    P.add(3, U(mir(U(cut(tube, *wav), lig, z))), soft=.2)
    # męska: pęcherzyk nasienny, prącie
    H = []
    for i in range(6):
        x, y, a = vsc.at(8 + i * 9.6); s = 1 if i % 2 else -1; H.append(T(cres(5.6, 2.7, 200, .8), x + math.cos((a + 90 * s) * D) * 2.5, y + math.sin((a + 90 * s) * D) * 2.5, a + 90 * s))
    P.add(3, U(cut(vs, *H), cut(pen, *[T(AF.translate(almond(15, 3.6), -7.5, 0), 11.2, y, 90) for y in (84, 104, 124)], *[circ(11.2, y, 1.5) for y in (94, 114, 135)])), soft=.2)
    P.add(5, U(mir(cut(fim, *fsl))), soft=.15)
    P.add(4, mir(cut(vin, *[q.intersection(vin.buffer(-1)) for q in rug])), soft=.2)
    # macica z błoną śluzową
    s1, s2 = Path(curve('3,-47 22,-47 38,-41 46,-32 46,-16 37,9 27,31')), Path(curve('3,-39 19,-40 32,-36')); M = [T(AF.translate(almond(12.6, 3.2), -6.3, 0), *s1.at(9 + i * 14.6)) for i in range(int((s1.L - 8) / 14.6))]
    enp = Path(np.array(curve('0,-26 17,-28 38,-35.5')).tolist()); 
    P.add(2, mir(cut(ut, *M, en.buffer(1.8), *[T(drop0(12.6, 3.6, 1), 12.5, 52 + i * 9.4, -34) for i in range(4)])), soft=.2)
    ed = LineString(curve('38,-35.5 28,-12 15,13 8,34 6,48')); cut_ = [T(tri(5, 5.4), *(lambda q: (q[0], q[1], q[2] + 90))(Path(np.array(ed.coords)).at(6 + i * 6.6))) for i in range(12)]
    P.add(5, mir(cut(en, *cut_, shape('0,-15! 13,-17.5 25,-22! 17,-4 8,16 3,34 0,38!'))), soft=.15)
    # jajnik: drobne pęcherzyki po obwodzie, pasek kory
    oloc = lambda x, y: (99 + x * math.cos(-8 * D) - y * math.sin(-8 * D), -26 + x * math.sin(-8 * D) + y * math.cos(-8 * D))
    P.add(3, mir(cut(ov, *[circ(*oloc(23.4 * math.cos(q * D), 11.4 * math.sin(q * D)), r_) for q, r_ in ((-150, 1.7), (-124, 2.1), (-98, 2.5), (-72, 2.9), (-44, 3.3), (-12, 3.7), (24, 3.1), (56, 2.5), (84, 2.1), (110, 1.7))], *[T(drop(L, 3.8, 1), *oloc(-23, 1), -8 + a) for a, L in ((-20, 24), (2, 30), (24, 23))])), soft=.15)
    # gruczoł krokowy z przewodem wytryskowym
    P.add(2, cut(pr, *[T(drop(20 - abs(i - 2) * 1.7, 4.2, 1), 7, 45, -64 + i * 32) for i in range(5)]), soft=.2)
    # jądro
    P.add(4, TT, soft=.2); tcore = TT.buffer(-4.2); hil = loc(26, 4); cl = []
    A = [94, 118, 140, 160, 180, 200, 220, 242, 266]
    for a, b in zip(A, A[1:]):
        m = (a + b) / 2 + ta; r1 = ray(tcore, *hil, m, 120) - 2.2; r0 = 12.5; w = (b - a) * D
        cl.append((T(shape('%f,0! %f,%f %f,%f %f,0 %f,%f %f,%f' % (r0, r1 * .62, -w * r1 * .22, r1 * .9, -w * r1 * .29, r1, r1 * .9, w * r1 * .29, r1 * .62, w * r1 * .22), .6), *hil, m).intersection(tcore.buffer(-1)), m, r1))
    P.add(2, cut(tcore, *[c[0].buffer(1) for c in cl]), soft=.2)
    P.add(3, U(*[cut(c.buffer(-.4), *[T(cres(3.1, 1.6, 200, .8), hil[0] + r * math.cos(m * D), hil[1] + r * math.sin(m * D), m + 90 * (1 if j % 2 else -1)) for j, r in enumerate(np.arange(23, r1 - 4, 6.8))]) for c, m, r1 in cl]), soft=.12)
    vp = Path(vd); K = [T(AF.translate(almond(9, 2.5), -4.5, 0), *vp.at(u)) for u in np.arange(66, vp.L - 8, 14.2)] + [T(cres(4.4, 2.2, 180, .8), *(lambda q: (q[0], q[1], q[2] + (90 if j % 2 else -90)))(vp.at(14 + j * 9.4))) for j in range(5)]
    e = Path(epc); EK = [T(AF.translate(almond(k * 2.1, 2.4), -k * 1.05, 0), *(lambda q: (q[0], q[1], q[2] - 58))(e.at(5 + i * 9.8))) for i in range(int((e.L - 4) / 9.8)) for k in [np.interp(i, [0, 2, 5, 14], [5, 5.6, 3.8, 3.6])]]
    ur = ribbon(curve('0,24 0.1,60 0,186'), 5.4).intersection(hp)
    P.add(5, U(cut(ep, *EK), cut(v, *K), cut(gl, T(drop0(26, 5.4, 1.05), 9, 150, 96)), ur), soft=.2)
    return P

def pieces(): return [serce()]
