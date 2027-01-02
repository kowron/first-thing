"""w_nacz – tętnica krezkowa górna: pień, gałęzie jelitowe, dwa piętra arkad i tętniczki proste do pętli jelita czczego"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'gen'))
import stary
from wyc import *

def P0(r, a, cx=0, cy=6):
    return (cx + r * math.cos(a * D), cy + r * math.sin(a * D))

def nacz(id='w_nacz'):
    P = Piece(id, symm=True, tol=.3)
    R = 88; W = 27; A = 126                     # promień osi jelita, szerokość, pół rozwarcia pętli (stopnie od góry)
    arc = [P0(R, -90 + t) for t in np.linspace(-A, A, 121)]
    bowel = ribbon(arc, W)
    # krezka: klin wewnątrz pętli, u dołu zbiega się do korzenia przy pniu
    mes = U(Polygon([P0(R - W / 2 + 1, -90 + t) for t in np.linspace(-A, A, 121)] + [(26, 78), (9, 104), (-9, 104), (-26, 78)]).buffer(0))
    trunk = ribbon([(0, 112), (0, 30)], lambda t: 14 - 5 * t)
    sil = soft(fill(U(bowel, mes, trunk)), 2)
    P.add(1, slace(sil.buffer(4), 13, 7.4, 1.9, 1.9))
    # ściana jelita z fałdami okrężnymi (nacięcia od strony krezki i od brzegu wolnego)
    p = Path(arc); K = []; n = 25
    for i in range(n):
        x, y, a = p.at(p.L * (i + .5) / n)
        K.append(T(drop(11.4, 5, 1), x + math.cos((a - 90) * D) * 11, y + math.sin((a - 90) * D) * 11, a + 90))
    P.add(3, cut(bowel, *K), soft=.3)
    m2 = mes.difference(bowel.buffer(1.2)).buffer(-1.2)
    P.add(2, m2, soft=.5)
    # tętnice: pień → 7 gałęzi → arkady I i II rzędu → tętniczki proste
    r1, r2, r25, r3 = 33, 51, 62, R - W / 2 + 5
    V = [ribbon([(0, 112), (0, 20)], lambda t: 14 - 7 * t)]
    th = [-129, -86, -43, 0, 43, 86, 129]
    for t in th:
        k = abs(t); x0, y0 = 0, {0: 14, 43: 34, 86: 52, 129: 70}[k]; x1, y1 = P0(r1, -90 + t); s = 1 if t > 0 else -1
        if k == 0: V.append(ribbon([(0, 40), (x1, y1)], lambda q: 6.4)); continue
        c = {43: [(x0, y0), (s * 11, 8), (x1, y1)], 86: [(x0, y0), (s * 13, 28), (x1, y1)], 129: [(x0, y0), (s * 13, 47), (x1, y1)]}[k]
        V.append(ribbon(curve(c), lambda q: 7.0 - 1.0 * q))
    def arch(a, b, ra, rb, w):                  # łuk między dwoma pniami: wybrzusza się na zewnątrz
        c = [P0(ra + (rb - ra) * math.sin(PI * q) ** .8, -90 + a + (b - a) * q) for q in np.linspace(0, 1, 25)]
        return ribbon(c, w)
    for a, b in zip(th, th[1:]): V.append(arch(a, b, r1, r2, 5.8))
    mid = [(a + b) / 2 for a, b in zip(th, th[1:])]
    for a, b in zip(mid, mid[1:]): V.append(arch(a, b, r2 - 1, r25, 5))
    V += [both(ribbon([P0(45, 28), P0(r3, 28)], lambda q: 4.4 - 1.6 * q), ribbon([P0(38, 36), P0(r3 - 3, 37)], lambda q: 4.4 - 1.6 * q))]
    # proste: od arkad do ściany
    for a in mid: V.append(ribbon([P0(r2 - 1, -90 + a), P0(r3, -90 + a)], lambda q: 4.6 - 1.6 * q))
    for a, b in list(zip(mid, mid[1:])):
        for q in (.27, .5, .73):
            t = a + (b - a) * q; r = r2 + (r25 - r2) * math.sin(PI * q) ** .8
            V.append(ribbon([P0(r - 1, -90 + t), P0(r3, -90 + t)], lambda q: 4.4 - 1.6 * q))
    ves = soft(U(V), .6).intersection(U(sil, trunk))
    st = [T(AF.translate(almond(11, 3.4), -5.5, 0), 0, y, 90) for y in (103, 89)]
    P.add(5, cut(ves, *st), soft=.3)
    return P

def pieces(): return [nacz()]
