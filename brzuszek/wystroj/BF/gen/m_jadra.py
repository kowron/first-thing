from wyc import *
from m_zoladek import twig

def jadro_g():
    """jądro z najądrzem (prawa strona obrazka): jajo, zraziki rozchodzące się od śródjądrza, głowa, trzon i ogon najądrza"""
    T0 = shape('0,-44 20,-40 34,-20 38,6 32,30 16,46 -4,48 -22,38 -32,14 -31,-14 -20,-36')
    ep = ribbon(curve('6,-50 -14,-50 -32,-38 -42,-14 -42,14 -32,38 -16,52'), lambda t: np.interp(t, [0, .12, .3, .5, .8, 1], [17, 21, 17, 11.5, 12, 12]))
    return T0, ep

def jadra(id='jadra'):
    """droga nasienia od tyłu: jądra z najądrzami, nasieniowody biegnące łukiem do baniek, pęcherzyki nasienne, gruczoł krokowy"""
    P = Piece(id, symm=True, tol=.24)
    tx, ty = 66, 66
    T0, ep0 = jadro_g(); T1 = AF.translate(AF.rotate(T0, -12, origin=(0, 0)), tx, ty); ep = AF.translate(AF.rotate(ep0, -12, origin=(0, 0)), tx, ty)
    vd = curve('60,118 40,122 22,104 15,66 18,18 36,-26 66,-66 74,-98 56,-120 32,-114 17,-92 8,-66 4,-48')
    vw = lambda t: np.interp(t, [0, .1, .84, .93, 1], [9, 7.6, 7.6, 12, 6])
    v = ribbon(vd, vw)
    ves = ribbon(curve('6,-50 18,-68 36,-80 56,-86'), lambda t: np.interp(t, [0, .2, .8, 1], [7, 20, 21, 12]))
    vb = grona_u(ves)
    pr = sym('0,-52 16,-54 29,-44 31,-28 23,-11 10,0 0,3')
    ur = sym('0,-6! 6.4,-6! 6,14 7,26! 0,29!')
    bl = sym('0,-128 0.1,-128 0,-60') if False else None
    P.add(1, slace(soft(U(both(T1.buffer(1), ep.buffer(1), v.buffer(1), vb.buffer(.5)), pr, ur), 1.5).buffer(3.8), 11, 6.2, 1.4, 1.5))
    P.add(4, cut(ur, T(drop(17, 3.2, 1), 0, 5, 90)), soft=.2)
    # pęcherzyki nasienne: guzkowate
    vp = Path(curve('6,-50 18,-68 36,-80 56,-86')); H = []
    for i in range(6):
        x, y, a = vp.at(12 + i * 9.4); s = 1 if i % 2 else -1
        H.append(T(cres(5.4, 2.6, 200, .8), x + math.cos((a + 90 * s) * D) * 2.4, y + math.sin((a + 90 * s) * D) * 2.4, a + 90 * s))
    P.add(3, both(cut(vb, *H)), soft=.2)
    # nasieniowód
    vp = Path(vd); K = [T(AF.translate(almond(8.6, 2.2), -4.3, 0), *vp.at(12 + i * 13.4)) for i in range(int((vp.L - 60) / 13.4))]
    amp = [T(cres(4.0, 2.0, 180, .8), *(lambda q: (q[0], q[1], q[2] + (90 if j % 2 else -90)))(vp.at(vp.L * (.875 + .032 * j)))) for j in range(4)]
    P.add(5, both(cut(v, *K, *amp)), soft=.2)
    # gruczoł krokowy: kasztan z promieniami
    P.add(2, cut(pr, both(*[T(drop(17 - abs(i - 2) * 1.6, 3.6, 1), 5.4 + abs(i - 2) * -.2, -25, -66 + i * 33) for i in range(5)]), ribbon([(0, -47), (0, -6)], lambda t: 3 * math.sin(PI * (.1 + .8 * t)))), soft=.2)
    # jądra
    loc = lambda x, y: (tx + x * math.cos(-12 * D) - y * math.sin(-12 * D), ty + x * math.sin(-12 * D) + y * math.cos(-12 * D))
    P.add(6, both(T1), soft=.2)                                             # osłonka biaława
    core = T1.buffer(-4.2); hil = loc(-25, 2); cells = []
    A = [-86, -62, -40, -20, 0, 20, 40, 62, 86]
    for a, b in zip(A, A[1:]):
        m = (a + b) / 2 - 12; r1 = ray(core, *hil, m, 120) - 2.4; r0 = 13
        w = (b - a) * D
        cells.append(T(shape('%f,0! %f,%f %f,%f %f,0 %f,%f %f,%f' % (r0, r1 * .62, -w * r1 * .28, r1 * .9, -w * r1 * .36, r1, r1 * .9, w * r1 * .36, r1 * .62, w * r1 * .28), .6), *hil, m).intersection(core.buffer(-1)))
    P.add(2, both(cut(core, *[c.buffer(1.0) for c in cells])), soft=.2)
    L = []
    for c, (a, b) in zip(cells, zip(A, A[1:])):
        m = (a + b) / 2 - 12; r1 = ray(core, *hil, m, 120)
        q = [T(cres(3.1, 1.5, 200, .8), hil[0] + r * math.cos(m * D), hil[1] + r * math.sin(m * D), m + 90 * (1 if j % 2 else -1)) for j, r in enumerate(np.arange(24, r1 - 5, 6.6))]
        L.append(cut(c.buffer(-.4), *q))
    P.add(3, both(*L), soft=.12)
    ec = Path(curve('6,-50 -14,-50 -32,-38 -42,-14 -42,14 -32,38 -16,52')); E_ = []
    for i in range(15):
        x, y, a = ec.at(5 + i * 9.6); s = 1 if i % 2 else -1; k = np.interp(i, [0, 2, 5, 14], [5, 5.4, 3.6, 3.4])
        if 5 + i * 9.6 > ec.L - 2: break
        X, Y = loc(x, y); E_.append(T(AF.translate(almond(k * 2.1, 2.1), -k * 1.05, 0), X, Y, a - 12 + 58))
    P.add(5, both(cut(ep, *E_)), soft=.2)
    return P

def grona_u(g):
    p = ring(g); n = max(8, round(p.L / 11)); s = p.L / n
    return soft(U(g, [circ(*p.at(s * (i + .5))[:2], 6.2, 8) for i in range(n)]), .6)

def pieces():
    return [jadra()]
