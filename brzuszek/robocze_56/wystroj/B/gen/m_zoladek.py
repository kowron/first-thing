from wyc import *

def lerp_curves(a, b, f, n=80):
    A, B = Path(a), Path(b); P = []
    for i in range(n + 1):
        t = i / n; g = f(t) if callable(f) else f
        p, q = A.xy(A.L * t), B.xy(B.L * t); P.append((p[0] + (q[0] - p[0]) * g, p[1] + (q[1] - p[1]) * g))
    return np.array(P)

def dash(c, t0, t1, w, k=1.0, n=26):
    """smukła szczelina wzdłuż krzywej c od t0 do t1 (ułamki długości)"""
    p = Path(c); q = p.sub(p.L * t0, p.L * t1, n)
    return ribbon(q, lambda t: .3 + (w - .3) * math.sin(PI * t ** k) ** .85, cap=False, n=n)

def twig(c, n, L, w, stem=2.2, side=(1, -1), ang=48, t0=.1, t1=.94, lk=.42, taper=.45):
    """gałązka: łodyga i pary listków (tętniczka z odgałęzieniami)"""
    p = Path(c); G = [ribbon(c, lambda t: stem * (1 - .55 * t), n=50)]
    for i in range(n):
        t = t0 + (t1 - t0) * i / max(1, n - 1); x, y, a = p.at(p.L * t); s = 1 - taper * t
        for sd in side: G.append(T(leaf(L * s, w * s, lk), x, y, a + sd * ang))
    x, y, a = p.at(p.L); G.append(T(leaf(L * (1 - taper), w * (1 - taper), lk), x, y, a))
    return U(G)

ZOL = '-8.5,-98! -8.5,-70 -8.5,-46 -9.5,-20 -13,4 -21,24 -33,35 -48,35 -64,26 -80,20! -84,50! -70,60 -52,76 -22,90 16,92 54,76 82,42 95,-2 91,-46 72,-80 43,-95 20,-86 10,-68 8.5,-52! 8.5,-70 8.5,-98!'

def zoladek(id='zoladek', omentum=True, vb=None):
    """żołądek od przodu: dno pod lewą kopułą przepony, krzywizna mniejsza zwrócona w prawo ciała (dla patrzącego w lewo), odźwiernik z lewej"""
    P = Piece(id, tol=.22)
    S = shape(ZOL)
    G = [S]
    if omentum:
        gc = curve('93,6 88,34 72,62 48,82 14,95 -22,93 -54,79')
        fr = ribbon(gc, lambda t: 58 * math.sin(PI * min(1, .1 + t * .9)) ** .7, cap=False).difference(S.buffer(-1.6)); G.append(fr)
    P.add(1, lace(soft(U(G), .8).buffer(3.8), 10.8, 6.1, 1.4, 1.5, start=(0, -104)))
    if omentum:     # sieć większa: plisowany fartuszek z koronkowym brzegiem
        gp = Path(gc); fold = []; n = 21
        for i in range(n):
            t = .06 + .86 * i / (n - 1); x, y, a = gp.at(gp.L * t); k = math.sin(PI * min(1, .1 + t * .9)) ** .7; b = (a - 90) * D
            fold.append(T(drop(17.5 * k, 4.6 * (.7 + .3 * k), .9), x + math.cos(b) * 2.6, y + math.sin(b) * 2.6, a - 90))
            if k > .55: fold.append(circ(x + math.cos(b) * (17.5 * k + 6.6), y + math.sin(b) * (17.5 * k + 6.6), 1.35))
        P.add(5, cut(scallop(fr.buffer(-2.2), 9.0, 4.9, start=(95, 6)).intersection(U(G).buffer(2.6)), *fold), soft=.2)
    les = curve('-3,-44 -4,-20 -7,6 -15,30 -30,42 -52,42 -80,30'); gre = curve('14,-60 26,-80 46,-88 72,-72 87,-42 90,0 77,38 50,68 14,84 -22,82 -50,69 -78,50')
    R = []
    pat = {.22: ((.17, .40), (.46, .68)), .42: ((.30, .50), (.56, .74), (.79, .96)), .62: ((.40, .60), (.65, .80))}
    for f, S_ in pat.items():
        c = lerp_curves(les, gre, lambda t: f + (.5 - f) * max(0, t - .74) * .9)
        for a, b in S_: R.append(dash(c, a, b, {.22: 4.4, .42: 5.4, .62: 5.6}[f]))
    # grzebyk dołeczków żołądkowych wzdłuż krzywizny większej
    gg = Path(curve('18,-79 43,-89.5 69,-76 86,-45 90,-2 77.5,39 51,71.5 15,86.5 -21,84.5 -51,71 -68,57'))
    for i in range(33):
        t = (i + .5) / 33; x, y, a = gg.at(gg.L * t); k = .45 + .55 * math.sin(PI * min(1, .12 + t * .95)); R.append(T(drop(11.5 * k, 2.7, 1), x, y, a + 90))
    # kwiat w dnie: bańka powietrza żołądka
    fx, fy = 45, -50
    R.append(U(*around(10, lambda i: T(drop0(11.5, 5.4, 1.1), 9.2, 0), 0, -90, fx, fy)))
    P.add(2, cut(S, *R), soft=.2)
    P.add(5, cut(circ(fx, fy, 7.2, 12), *around(6, lambda i: T(drop0(3.6, 2.0, 1), 1.9, 0), 0, -90, fx, fy)), soft=.1)
    # gałązka tętnicza krzywizny mniejszej
    tw = twig(curve('1,-54 -2,-26 -6,0 -14,22 -28,34'), 6, 17, 6.2, 2.6, (-1,), 52, .08, .9, .5, .35)
    P.add(3, tw.intersection(S.buffer(-1.4)), soft=.15)
    pyl = AF.translate(AF.rotate(ell(0, 0, 6, 17), 8, origin=(0, 0)), -81, 35)
    P.add(5, cut(pyl, *[T(almond(6.4, 2.1), -84 + i * .3, 24.5 + i * 7, 10) for i in range(4)]), soft=.15)
    P.add(3, cut(shape('-12.5,-107! -11,-88 -11.5,-68! 0,-64.5 11.5,-68! 11,-88 12.5,-107! 0,-103.5'), *[T(drop(22, 3, 1), x, -98.5, 90) for x in (-6, 0, 6)]), soft=.2)
    return P


def pieces():
    return [zoladek()]
