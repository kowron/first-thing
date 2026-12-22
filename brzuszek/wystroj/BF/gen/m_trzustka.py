from wyc import *
from m_zoladek import twig, lerp_curves

def trzustka(id='trzustka'):
    """trzustka w podkowie dwunastnicy: głowa po prawej stronie ciała (dla patrzącego z lewej), ogon przy śledzionie; przewód trzustkowy jak jodełka"""
    P = Piece(id, tol=.24)
    duo = curve('-30,-62 -58,-72 -84,-64 -96,-40 -97,-4 -92,32 -74,54 -44,58 -14,54 14,46')
    dg = ribbon(duo, lambda t: 29 - 3 * t)
    pan = shape('-76,-36 -56,-50 -32,-46 -12,-34 18,-34 52,-42 84,-58 112,-70 124,-60 118,-42 96,-24 62,-8 26,4 2,10 -6,22 -10,38 -28,46 -54,42 -74,26 -82,-6')
    spl = shape('112,-104 130,-106 144,-90 148,-64 140,-38 126,-28 118,-36 124,-52 122,-66 114,-74 116,-88')
    ves = [ribbon(curve('-2,-28 2,0 2,30 -4,62 -10,84'), 9), ribbon(curve('14,-30 17,0 18,30 16,60 14,82'), 7.6)]
    P.add(1, lace(soft(U(dg, pan.buffer(3), spl, ves), 1.4).buffer(3.8), 11, 6.2, 1.4, 1.5, start=(-60, -80)))
    P.add(2, cut(ves[0], *[T(AF.translate(almond(9, 2.4), -4.5, 0), *Path(curve('-2,-28 2,0 2,30 -4,62 -10,84')).at(74 + i * 12.5)) for i in range(3)]), soft=.2)
    P.add(3, cut(ves[1], *[T(AF.translate(almond(9, 2.2), -4.5, 0), *Path(curve('14,-30 17,0 18,30 16,60 14,82')).at(68 + i * 13)) for i in range(4)]), soft=.2)
    # śledziona
    sp = Path(curve('118,-98 131,-92 137,-70 133,-46 124,-34')); H = [T(lob_(5.6), x, y) for x, y in ((130, -88), (137, -68), (132, -47))]
    P.add(3, cut(spl, *H, *[T(drop(6.4, 2.2, 1), x, y, a) for x, y, a in ((141, -92, 150), (146, -74, 180), (145, -55, 195), (137, -37, 215), (118, -101, 80))]), soft=.25)
    # dwunastnica
    dp = Path(duo); K = []; n = int((dp.L - 6) / 9.6)
    for i in range(n):
        x, y, a = dp.at(5 + i * 9.6)
        for sd in (1, -1): K.append(T(drop(10.4, 3, 1), x + math.cos((a + 90 * sd) * D) * 13, y + math.sin((a + 90 * sd) * D) * 13, a - 90 * sd))
    P.add(2, cut(dg, *K), soft=.25)
    # trzustka: zrazikowany brzeg, przewód w jodełkę
    lobd = lace(pan, 12.4, 7.2, 0, start=(-56, -50))
    duct = curve('-84,14 -66,12 -48,4 -26,-10 4,-14 40,-20 76,-36 108,-56'); acc = curve('-86,-18 -68,-24 -48,-22 -34,-8')
    dd = Path(duct); T_ = [ribbon(duct, lambda t: 6.4 - 4 * t), ribbon(acc, lambda t: 3.8 - 1.2 * t)]
    for i in range(12):
        u = dd.L * (.17 + .068 * i); x, y, a = dd.at(u); k = math.sin(PI * (.14 + .72 * i / 11))
        for sd in (1, -1):
            r = min(17 * k + 4, ray(pan.buffer(-3.4), x, y, a + 52 * sd + 0, 60) - 1)
            if r > 5: T_.append(T(drop(r, 4.6, 1), x, y, a - 0 + 52 * sd))
    D_ = U(T_)
    ed = [e for e in eyelets(lobd, 5.4, 12.4, 1.35, start=(-56, -57)) if e.distance(D_) > 1.6]
    P.add(5, cut(lobd, D_, *ed), soft=.3)
    P.add(6, cut(circ(-86, 14, 5.4, 12), circ(-86, 14, 1.9)), soft=0)
    P.add(6, cut(circ(-87, -18, 4.2, 12), circ(-87, -18, 1.5)), soft=0)
    return P

def lob_(r):
    from m_watroba import lobule
    return lobule(r)

def pieces():
    return [trzustka()]
