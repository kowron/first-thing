"""łączniki do nowych kompozycji (bez twarzy): narządy na własnych przewodach + spokojniejsze odmiany do miniatur"""
import stary
from wyc import *
from m_zoladek import twig
import m_nerka, m_dodatki, m_macica

def przelyk_d(id='przelyk_d', H=430):
    """długi przełyk: schodzi z góry plakatu, na dole zbacza w lewo ciała (dla patrzącego w prawo) i wchodzi w wpust; (0,0) = wpust"""
    P = Piece(id, tol=.26)
    c = curve('0,14 -1,-14 -7,-46 -15,-86 -19,-130 -20,-180 -20,-250 -20,-%d' % H)
    w = lambda t: np.interp(t, [0, .033, .11, .275, .44, .7, 1], [20, 18, 21, 19, 21, 20, 20])
    g = ribbon(c, w, cap=False)
    P.add(1, lace(soft(g.buffer(4.0), .6), 10.2, 5.6, 1.3, 1.4), soft=.2)
    p = Path(c); K = []
    for r in range(15):
        for off, L, k in ((-5.4, 21, 0), (0, 17, .5), (5.4, 21, 0)):
            u = 9 + (r + k) * 29.5
            if u + 8 > p.L: continue
            x, y, a = p.at(u, 4); b = (a + 90) * D
            K.append(T(AF.translate(almond(L, 3.0), -L / 2, 0), x + math.cos(b) * off, y + math.sin(b) * off, a))
    P.add(3, cut(g, *K), soft=.2)
    return P

def nerka_l(id='nerka_l'):
    """nerka jak kwiat na własnej łodydze: moczowód z trzema zwężeniami i listkami spływa z miedniczki w dół; reszta = motyw nerka"""
    N = m_nerka.nerka(id, ureter=False); L = {i: g for i, (c, g, o) in enumerate(N.L)}
    uc = curve('-28,0 -40,0.5 -52,6 -62,20 -67,44 -65,74 -56,104 -48,134 -47,164 -52,196')
    uw = lambda t: np.interp(t, [0, .05, .10, .15, .20, .27, .50, .58, .66, .86, .94, 1], [10, 15, 17.5, 15, 11, 7.4, 10, 7.0, 10, 9.4, 7.2, 8.4])
    ur = ribbon(uc, uw); p = Path(uc)
    LV = ((.345, -46, 34, 15), (.47, 50, 33, 15), (.62, -46, 33, 15), (.75, 48, 30, 14))
    at = lambda g, t, s: T(g, *p.at(p.L * t)[:2], p.at(p.L * t)[2] + s)
    lv = [at(leaf(L_, w, .46), t, s) for t, s, L_, w in LV]
    P = Piece(id, tol=.2)
    B = shape('-8,-102 20,-99 45,-80 60,-46 64,-2 58,42 42,77 16,99 -12,101 -36,86 -47,60 -43,34 -33,14 -30,0 -34,-16 -44,-38 -49,-64 -37,-90')
    sil = fill(soft(U(B, ur, *lv).buffer(4.2), 3.2)); P.add(1, lace(sil, 10.6, 6, 1.4, 1.5, start=(0, -106)))
    P.add(2, L[1], soft=.15); P.add(3, L[2], soft=.1)
    P.add(3, U(*[cut(at(leaf(L_, w, .46), t, s), at(AF.translate(drop0(L_ * .50, 3.6, 1), L_ * .30, 0), t, s)) for t, s, L_, w in LV]), soft=.25)
    K = [T(AF.translate(almond(9.6, 2.8), -4.8, 0), *p.at(p.L * t)) for t in (.315, .385, .455, .525, .655, .725, .795, .865)]
    pel = cut(soft(U(L[3], ur), .8), *K, T(drop(14, 4.4), -38, 1.0, 172))
    P.add(5, pel, soft=.3); P.add(1, U(circ(-29.6, -10, 1.6), circ(-29.6, 10, 1.6), circ(-23, 0, 1.7), circ(-25.4, -21, 1.1), circ(-25.4, 21, 1.1)), soft=0, f='n')
    return P

def _z(plik, *zm):
    """funkcje gotowego motywu z podmienionymi fragmentami (motyw źródłowy zostaje nietknięty)"""
    s = open(__file__.rsplit('/', 1)[0] + '/' + plik).read()
    for a, b in zm:
        assert a in s, a[:80]
        s = s.replace(a, b)
    ns = {'__name__': plik}; exec(compile(s, plik, 'exec'), ns); return ns

def zoladek():
    """żołądek bez kwiatka w dnie (wyglądał jak oko): fałdy żołądkowe biegną łukiem także przez dno"""
    ns = _z('m_zoladek.py',
        ("    fx, fy = 45, -50\n    R.append(U(*around(10, lambda i: T(drop0(11.5, 5.4, 1.1), 9.2, 0), 0, -90, fx, fy)))\n", ""),
        ("    P.add(5, cut(circ(fx, fy, 7.2, 12), *around(6, lambda i: T(drop0(3.6, 2.0, 1), 1.9, 0), 0, -90, fx, fy)), soft=.1)\n", ""),
        ("pat = {.22: ((.17, .40), (.46, .68)), .42: ((.30, .50), (.56, .74), (.79, .96)), .62: ((.40, .60), (.65, .80))}",
         "pat = {.22: ((.17, .40), (.46, .68)), .42: ((.06, .24), (.30, .50), (.56, .74), (.79, .96)), .62: ((.10, .32), (.40, .60), (.65, .80)), .80: ((.13, .31), (.36, .52))}"),
        ("{.22: 4.4, .42: 5.4, .62: 5.6}[f]", "{.22: 4.4, .42: 5.4, .62: 5.6, .80: 4.4}[f]"))
    return ns['zoladek']()

def macica():
    """macica bez „oczu”: na jajnikach zamiast dużego pierścienia – równy wianuszek drobnych pęcherzyków, jajnik w barwie skrzydła, nie biały"""
    s = open(__file__.rsplit('/', 1)[0] + '/m_macica.py').read()
    a = s.index("    # jajnik: biały papier"); b = s.index("    return P\n", a)
    s = s[:a] + '''    ox = lambda x, y: (138 + x * math.cos(-10 * D) - y * math.sin(-10 * D), -22 + x * math.sin(-10 * D) + y * math.cos(-10 * D))
    pe = [(24 * math.cos(q * D), 10.4 * math.sin(q * D)) for q in range(0, 360, 36)]
    P.add(3, both(cut(ov, *[circ(*ox(x, y), 2.3) for x, y in pe], T(almond(26, 5.0), *ox(-13, 0), -10))), soft=.1)
''' + s[b:]
    ns = {'__name__': 'm'}; exec(compile(s, 'm_macica', 'exec'), ns); return ns['macica']()

# ---- odmiany do małych rozmiarów (miniatury w spisie treści): mniej nacięć, za to większe; bez elementów, które układają się w twarz
def m_luk(id='m_luk'):
    """jama ustna: łuk zębowy górny od dołu (siekacze, kły, przedtrzonowe, trzonowe), dziąsło, podniebienie z fałdami poprzecznymi"""
    P = Piece(id, symm=True, tol=.3)
    arch = Path(curve('0,-84 18,-82 40,-72 58,-52 68,-26 73,4 74,34 72,60'))
    def inc(w, d): return Polygon([(-w / 2, -d / 2), (w / 2, -d / 2), (w * .38, d / 2), (-w * .38, d / 2)]).buffer(-2).buffer(3.4, quad_segs=6)
    def can(w): return shape('0,%f %f,-1 0,%f %f,-1' % (-w * .72, w * .56, w * .60, -w * .56))
    def pre(w, d): return cut(ell(0, 0, w / 2, d / 2), T(almond(d * .5, 3.4), 0, -d * .25, 90))
    def mol(w):
        g = box(-w / 2, -w / 2, w / 2, w / 2).buffer(-4).buffer(5, quad_segs=6)
        return cut(g, AF.translate(almond(w * .62, 3.8), -w * .31, 0), T(almond(w * .62, 3.8), 0, -w * .31, 90))
    T_, u = [], .6
    for k, w in (('i', 17), ('i', 14), ('c', 15), ('p', 15), ('p', 15), ('m', 23), ('m', 22)):
        x, y, a = arch.at(u + w / 2); g = {'i': lambda: inc(w - 3.0, 9), 'c': lambda: can(w - 1.2), 'p': lambda: pre(19, w - 1.6), 'm': lambda: mol(w - 2.6)}[k]()
        T_.append(T(g, x, y, a)); u += w
    gum = ribbon(arch.sub(0, arch.L, 80), lambda t: 31 + 4 * t, cap=False); gum = U(gum, mir(gum), sym('0,-99.5 14,-98.5 14,-68 0,-68'))
    pal = sym('0,-68 16,-66 36,-54 50,-32 57,-4 59,28 58,58! 0,66')
    P.add(1, slace(soft(fill(U(gum, pal, sym('0,-60! 70,-20! 88,66! 0,72'))), 1.2).buffer(3.4), 15, 8.6, 2.2, 2.2))
    P.add(2, soft(U(gum), .5), soft=.3)
    H = [ribbon([(0, -50), (0, 58)], lambda t: 4.4 * math.sin(PI * (.1 + .8 * t)))]
    for i, (y, L) in enumerate(((-38, 26), (-21, 36), (-3, 41), (15, 42), (33, 42))):
        H.append(both(ribbon(curve('6,%f %f,%f %f,%f %f,%f' % (y, 6 + L * .33, y - 5.4, 6 + L * .66, y - 1.4, 6 + L, y - 6)), lambda t: 5.6 * math.sin(PI * (.06 + .9 * t)) ** .7, cap=False)))
    P.add(3, cut(pal, *H), soft=.2)
    P.add(6, both(*T_), soft=.2)
    return P

def m_zab():
    """ząb trzonowy na przekroju: szkliwo, zębina, komora z kanałami, dziąsło, kość; bez drobiazgu w miazdze"""
    ns = _z('m_zab.py',
        ("P = Piece(id, symm=True, tol=.22)", "P = Piece(id, symm=True, tol=.3)"),
        ("slace(soft(sil, .8).buffer(3.8), 11.2, 6.3, 1.4, 1.5)", "slace(soft(sil, .8).buffer(3.6), 15, 8.6, 2.2, 2.2)"),
        ("P.add(5, cut(pulp, both(*lf).intersection(pulp.buffer(-1.3)), circ(0, -14, 1.9)), soft=.15)", "P.add(5, pulp, soft=.15)"),
        ("P.add(5, both(*fib), soft=0)", ""), ("    P.add(4, cut(dent, pulp.buffer(1.4), both(*tb)), soft=.15)", "    P.add(4, cut(dent, pulp.buffer(1.6)), soft=.15)"),
        ("    P.add(6, cut(en, both(*es).intersection(crown.buffer(-2.4))), soft=.2)", "    P.add(6, en, soft=.2)"))
    p = ns['zab']('m_zab'); return p

def m_slin(id='m_slin'):
    """ślinianki: trzy pary zrazikowatych gruczołów na własnych przewodach, jak gałązka jarzębiny"""
    from m_slinianki import grona
    P = Piece(id, symm=True, tol=.3)
    A = grona(54, -52, 17, (2, 3, 3, 2), 5, .05); B = grona(84, 34, 14.5, (2, 3, 1), 8, .05)
    d1 = twig(curve('2,96 6,60 16,20 34,-14 50,-34'), 2, 26, 13, 8, (1, -1), 44, .30, .56, .5, .1); d2 = twig(curve('4,90 24,78 48,68 70,50'), 1, 0.1, .1, 7, (1,), 50, .5, .6, .5, .1)
    stem = ribbon([(0, 104), (0, 40)], 9); lv = both(T(leaf(36, 17, .5), 0, 70, -34))
    bk = U(both(*[circ(*q) for q in A + B], d1, d2), stem, lv)
    P.add(1, slace(soft(fill(bk.buffer(9).buffer(-5)), 2.4), 15, 8.6, 2.2, 2.2))
    gw = both(*[T(star(5, r * .16 + .8, r * .46 + 1.6, -90), x, y) for x, y, r in A + B]); P.add(2, lv, soft=.3); P.add(5, cut(U(both(d1, d2), stem), gw), soft=.4)
    jag = lambda x, y, r: cut(circ(x, y, r - .6, 12), T(star(5, r * .16, r * .46, -90), x, y))
    P.add(4, both(*[jag(*q) for i, q in enumerate(A + B) if i % 3 == 1]), soft=.1); P.add(3, both(*[jag(*q) for i, q in enumerate(A + B) if i % 3 != 1]), soft=.1)
    return P

def m_jezyk(id='m_jezyk'):
    """grzbiet języka: nasada z migdałkiem językowym, bruzda graniczna, brodawki okolone w kształcie V, bruzda pośrodkowa"""
    P = Piece(id, symm=True, tol=.3)
    J = sym('0,-94 24,-97 48,-92 65,-76 72,-46 75,-8 72,34 60,74 38,104 14,117 0,119')
    P.add(1, slace(J.buffer(3.6), 15, 8.6, 2.2, 2.2))
    st = curve('78,-22 54,-33 30,-46 12,-58 0,-66 -12,-58 -30,-46 -54,-33 -78,-22')
    root = J.intersection(Polygon(np.vstack([st, [(-90, -160), (90, -160)]])).buffer(0)); body = J.difference(root.buffer(.01))
    P.add(2, cut(root.buffer(-1.6), both(*[circ(x, y, 3.4) for x, y in ((12, -80), (31, -82), (49, -77), (22, -67), (41, -64), (58, -58), (51, -48))])), soft=.2)
    H = [T(drop0(L, 6.4, 1), 6.4, y0 + 12, -31) for y0, L in ((-16, 34), (6, 38), (28, 38), (50, 34), (72, 24))] + [circ(x, y, r) for x, y, r in ((52, -2, 3), (58, 22, 3), (54, 46, 3), (43, 70, 3), (28, 92, 2.8))]
    P.add(3, cut(body.buffer(-1.4), both(*H), ribbon([(0, -32), (0, 106)], lambda t: 5.4 * math.sin(PI * (.08 + .86 * t)) ** .7)), soft=.2)
    vp = [(0, -47, 9.4), (21, -36, 8.8), (41.5, -24, 8.2), (61, -13, 7.2)]
    P.add(1, both(*[circ(x, y, r + 2.2, 12) for x, y, r in vp]), soft=0); P.add(5, both(*[circ(x, y, r, 12) for x, y, r in vp]), soft=0)
    return P

def pieces(): return [przelyk_d(), nerka_l(), zoladek(), macica(), m_luk(), m_zab(), m_slin(), m_jezyk()]
