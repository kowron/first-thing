from wyc import *

def goblet(w=8.6, L=15, s=2.1):
    """kielich mniejszy: szypułka i dwa rogi obejmujące brodawkę; rośnie wzdłuż +x"""
    return shape('0,%f! 5,%f 9.5,%f %f,%f! %f,%f %f,0 %f,%f %f,%f! 9.5,%f 5,%f 0,%f!' % (-s, -s * 1.05, -w * .66, L, -w, L - 3.4, -w * .56, L - 5.4, L - 3.4, w * .56, L, w, w * .66, s * 1.05, s), .5)

def nerka(id='nerka', ureter=True):
    """nerka lewa w przekroju czołowym (patrzący widzi ją po prawej): wnęka po stronie przyśrodkowej = z lewej"""
    P = Piece(id, tol=.2)
    B = shape('-8,-102 20,-99 45,-80 60,-46 64,-2 58,42 42,77 16,99 -12,101 -36,86 -47,60 -43,34 -33,14 -30,0 -34,-16 -44,-38 -49,-64 -37,-90')
    P.add(1, lace(B.buffer(4.2), 10.6, 6, 1.4, 1.5))
    ins = B.buffer(-12.5); e = ring(ins, (-37, -62)); c = np.array(e.p)
    k = int(np.argmin(np.hypot(c[:, 0] + 34, c[:, 1] - 60))); s0, s1 = 0, e.s[k]
    fr = [0, .138, .279, .424, .576, .721, .862, 1]; N = 7
    C = np.array([-17, 0]); ph = [-112, -72, -35, 0, 35, 72, 112]; py = []
    for i in range(N):
        a, b = s0 + (s1 - s0) * fr[i], s0 + (s1 - s0) * fr[i + 1]
        t = np.array([C[0] + 25 * math.cos(ph[i] * D), C[1] + 45 * math.sin(ph[i] * D)])
        arc = e.sub(a, b, 26); m = arc[13]; d = m - t; L = np.hypot(*d); u = d / L; nrm = np.array([-u[1], u[0]])
        q0, q1 = arc[0], arc[-1]; sgn = 1 if np.dot(q0 - t, nrm) > 0 else -1
        side = lambda q, sg: [tuple(t + nrm * sg * 3.4 + (q - t - nrm * sg * 3.4) * f + nrm * sg * 2.8 * math.sin(PI * f)) for f in (.12, .3, .5, .7, .88)]
        A_ = curve([tuple(t - u * 1.2)] + [tuple(t + nrm * sgn * 3.6 + u * .8)] + side(q0, sgn) + [tuple(q0)])
        B_ = curve([tuple(t - u * 1.2)] + [tuple(t - nrm * sgn * 3.6 + u * .8)] + side(q1, -sgn) + [tuple(q1)])
        g = Polygon(np.vstack([A_, arc[1:-1], B_[::-1][:-1]])).buffer(0)
        py.append(dict(g=g.buffer(-3.2, quad_segs=6).buffer(1.2, quad_segs=6), t=t, u=u, n=nrm, L=L, a=math.degrees(math.atan2(u[1], u[0])), arc=arc))
    # zatoka: gładka linia tuż za brodawkami
    sp = ['-64,-10', '-38,-13!'] + ['%f,%f' % tuple(p['t'] + p['u'] * 5) for p in py] + ['-38,13!', '-64,10']
    sinus = shape(' '.join(sp))
    m = cut(B, sinus, *[p['g'].buffer(1.5) for p in py])
    nk = []
    for p in py:      # promienie rdzenne w korze przedłużają szczeliny piramid
        for f in (.16, .33, .5, .67, .84):
            q = p['arc'][int(round(f * 26))]; d = q - (p['t'] - p['u'] * 14); d /= np.hypot(*d); a = math.degrees(math.atan2(d[1], d[0]))
            nk.append(T(drop0(8.2 if f in (.16, .84) else 9.8, 2.6), q[0] + d[0] * 1.6, q[1] + d[1] * 1.6, a))
    for i in range(1, N):    # oczka tam, gdzie słup nerkowy wchodzi w korę
        q = np.array(e.xy(s0 + (s1 - s0) * fr[i])); d = q - C; d /= np.hypot(*d); nk.append(circ(*(q + d * 3.6), 1.8)); nk.append(circ(*(q - d * 2.6), 1.15))
    P.add(2, cut(m, *nk), soft=.2)
    l3 = []
    for ip, p in enumerate(py):
        s = []
        for f, ln, w in (((.24, .42, 2.8), (.5, .55, 3.3), (.76, .42, 2.8)) if ip in (0, N - 1) else ((.17, .40, 2.4), (.335, .52, 3.0), (.5, .56, 3.3), (.665, .52, 3.0), (.83, .40, 2.4))):
            q = p['arc'][int(round(f * 26))]; o = p['t'] - p['u'] * 10; d = q - o; d /= np.hypot(*d); a = math.degrees(math.atan2(d[1], d[0]))
            e1 = q - d * 7.6; s.append(T(drop(p['L'] * ln, w, 1.0), e1[0] - d[0] * p['L'] * ln, e1[1] - d[1] * p['L'] * ln, a))
        l3.append(cut(p['g'], *s))
    P.add(3, U(l3), soft=.12)
    # miedniczka z kielichami (żółta): pień od wnęki, trzy gałęzie, siedem kielichów
    pel = [ribbon(curve('-70,22 -60,10 -49,3 -38,0 -28,0'), lambda t: 9.5 + 10 * math.sin(PI * t * .74), n=40)] if ureter else []
    pel += [ribbon(curve('-36,0 -30,-8 -26,-18 -24,-27'), lambda t: 13 - 5.5 * t, n=30), ribbon(curve('-36,0 -30,8 -26,18 -24,27'), lambda t: 13 - 5.5 * t, n=30), ribbon(curve('-36,0 -20,0 0,0'), lambda t: 13 - 8.4 * t, n=30)]
    src = [(-24, -24), (-24, -25), (-26, -18), (-14, 0), (-26, 18), (-24, 25), (-24, 24)]
    for p, sr in zip(py, src):
        b = p['t'] - p['u'] * 10.8; pel.append(T(goblet(7.8, 14.8, 2.0), b[0], b[1], p['a'])); c1 = b - p['u'] * 5
        if abs(sr[1]) > 1: pel.append(ribbon(curve('%f,%f %f,%f %f,%f' % (*sr, *c1, *(b + p['u'] * 1.5))), lambda t: 6.4 - 2.5 * t, n=20))
    P.add(5, soft(U(pel), .7), soft=.4)
    P.add(1, U(T(drop(12, 3.8), -36, 1.4, 168), circ(-29.6, -10, 1.6), circ(-29.6, 10, 1.6), circ(-23, 0, 1.7), circ(-25.4, -21, 1.1), circ(-25.4, 21, 1.1)), soft=0, f='n')
    return P


def pieces():
    return [nerka()]
