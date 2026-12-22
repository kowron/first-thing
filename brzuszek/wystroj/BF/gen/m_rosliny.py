from wyc import *
from m_zoladek import twig

def paproc(id='paproc', n=9, H=190, W=44):
    """paproć: łodyga z listkami, w każdym nacięcie; rośnie od (0,0) w górę"""
    P = Piece(id, symm=True, tol=.26); G, S = [ribbon([(0, 2), (0, -H * .97)], lambda t: 6.4 - 4.4 * t)], []
    for i in range(n):
        t = .10 + .80 * i / (n - 1); L = W * (.62 + .38 * math.sin(PI * min(1, .22 + t * .95))) * (1 - .30 * t); w = 15.5 * (1 - .42 * t); y = -H * t; a = -90 + 58 - 14 * t
        G.append(both(T(shape('0,0! %f,%f %f,%f %f,%f %f,%f %f,%f' % (L * .3, -w * .44, L * .72, -w * .5, L, 0, L * .72, w * .5, L * .3, w * .44), .7), 0, y, a)))
        S.append(both(T(drop(L * .62, 3.6 * (1 - .3 * t), 1), L * .24 * math.cos(a * D), y + L * .24 * math.sin(a * D), a)))
    G.append(T(leaf(W * .62, 13, .55), 0, -H * .93, -90)); S.append(T(drop(W * .3, 3, 1), 0, -H * .97, -90))
    P.add(3, cut(U(G), *S), soft=.3)
    return P

def lisc(id='lisc', H=170, W=84):
    """liść w koronce, z nerwem i jodełką nacięć"""
    P = Piece(id, symm=True, tol=.26)
    B = sym('0,0! %f,%f %f,%f %f,%f 0,%f!' % (W * .36, -H * .22, W * .5, -H * .50, W * .30, -H * .80, -H))
    P.add(2, slace(B, 9.6, 5.4, 1.25, 1.3), soft=.2)
    H_ = [ribbon([(0, -H * .06), (0, -H * .90)], lambda t: 3.6 * math.sin(PI * (.1 + .85 * t)) ** .8)]
    for i in range(7):
        t = .16 + .105 * i; y = -H * t; a = -90 + 50; L = min(30, ray(B.buffer(-7), 3.4, y, a, 90) - 1)
        if L > 6: H_.append(both(T(drop(L, 5.4, 1), 3.6 * 1, y - 2, a)))
    P.add(3, cut(B.buffer(-3.4), *H_), soft=.2)
    return P

def petle(id='petle'):
    """pętle jelita czczego i krętego w ramie okrężnicy: od zagięcia dwunastniczo-czczego (dla patrzącego z prawej) do ujścia przy jelicie ślepym"""
    P = Piece(id, tol=.26)
    r = 11.6; y0 = -36; turns = [36, -46, 50, -54, 47, -66]; pts = []
    for i in range(5):
        a, b = turns[i], turns[i + 1]; y = y0 + i * 2 * r; d = 1 if b > a else -1
        pts += [(x, y) for x in np.linspace(a, b, 16)]
        if i < 4: pts += [(b + d * r * math.cos(t * D), y + r + r * math.sin(t * D)) for t in np.linspace(-78, 78, 9)]
    warp = lambda x, y: (x * (1 + .05 * math.cos((y - 10) / 60 * PI / 2)), y + 3.4 * math.sin(x / 62 * PI) - 4 * (1 - (x / 62) ** 2) * ((y - 10) / 60) * -1)
    c = np.array([warp(*p) for p in pts]); g = ribbon(c, 18.2, n=420)
    P.add(1, lace(soft(fill(g.buffer(5).buffer(-2.2)), 1).buffer(1.4), 9.6, 5.2, 0), soft=.2)
    p = Path(c); K = []; m = int(p.L / 7.4)
    for i in range(m):
        x, y, a = p.at(p.L * (i + .5) / m, 3); s = 1 if i % 2 else -1; K.append(T(drop(10.2, 2.8, 1), x + math.cos((a + 90 * s) * D) * 8.4, y + math.sin((a + 90 * s) * D) * 8.4, a - 90 * s))
    P.add(4, cut(g, *K), soft=.3)
    return P

def pieces():
    return [paproc(), lisc(), petle()]
