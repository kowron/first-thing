"""Opłucna: przekrój czołowy przez linię pachową, przekrój poprzeczny na wysokości Th8, wycinek zachyłka żebrowo-przeponowego w powiększeniu.
Bochenek t. IV s. 137–148, 156 (O5). Geometria raz w cm; warstwy opłucnej = kolejne pierścienie wewnątrz worka (grubość przesadzona)."""
from _O5_wspolne import *
from _O5_wspolne import _tr, _smo
from _T7_wspolne import gabka
H = 1152; SUCHO = '--naczynia' in sys.argv
class V:                                       # cm -> tablica
    def __init__(s, x0, y0, sk): s.x0, s.y0, s.s = x0, y0, sk
    def __call__(s, p): return (s.x0+p[0]*s.s, s.y0+p[1]*s.s)
    def g(s, g): return affinity.affine_transform(g, [s.s, 0, 0, s.s, s.x0, s.y0])
CZ, PO = V(330, 58, 21.4), V(312, 684, 18.6)
WY = V(180, -472, 51)                          # wycinek: strona lewa ciała, x 9.4…14.3, z 16.6…24.7
RAMKA = box(9.75, 16.75, 14.35, 24.55)
k_ = lambda q: ksztalt(q, .1)

# ================================================================ przekrój czołowy (cm: x + ku lewej, z od osklepka w dół)
SC_P = [(4.9, 0), (6.6, .5), (8.2, 2.2), (9.7, 4.8), (11.0, 8.0), (11.9, 11.4), (12.4, 15), (12.6, 18.5), (12.62, 21)]          # ściana od środka
SC_ZEW = [(6.4, -1.2), (8.6, .5), (10.5, 2.7), (11.8, 5.1), (12.9, 8.2), (13.6, 11.5), (14.0, 15), (14.15, 18.5), (14.15, 22), (14.05, 25), (13.8, 27.6)]
odb = lambda q: [(-x, y) for x, y in q]
WP = k_(odb(SC_P)+[(-12.5, 22.8), (-12.05, 23.35), (-11.6, 22.8), (-11.55, 21), (-11.35, 19.7), (-10.5, 17.7), (-8.9, 16.1), (-6.6, 15.3), (-4.7, 15.55), (-3.5, 16.35), (-2.85, 16.5), (-3.2, 15.6), (-3.85, 13.6),
        (-3.8, 10.8), (-3.1, 8.4), (-2.75, 6), (-2.7, 3.6), (-3.1, 1.4), (-3.9, .25)])
WL = k_(SC_P+[(12.5, 23.1), (12.05, 23.7), (11.6, 23.1), (11.55, 21.4), (11.35, 20.3), (10.6, 18.6), (9.6, 17.25), (8.7, 16.75), (7.7, 16.9), (7.35, 16.75), (7.75, 16.0), (7.75, 14.3), (6.8, 11.9), (5.0, 9.3), (3.7, 7.1), (3.3, 5.4), (2.95, 3.8), (3.1, 1.6), (3.9, .25)])
PRZ = [(-12.75, 26.0), (-12.35, 24.6), (-11.4, 23.3), (-11.22, 21.3), (-11.05, 19.95), (-10.25, 18.0), (-8.75, 16.5), (-6.6, 15.72), (-4.6, 16.0), (-3.2, 16.85), (-1, 17.05), (3, 17.1), (6.8, 17.25), (8.6, 17.2), (9.45, 17.65), (10.3, 18.9), (11.02, 20.55), (11.2, 21.8), (11.35, 23.5), (12.35, 25.0), (12.75, 26.4)]

def warstwy(w, gp, gs, gj, zaok=.2, ostrze=.0):
    """Worek -> powięź/tkanka podopłucnowa, opłucna ścienna, jama, płuco (z zaokrągleniem: w wąskiej szczelinie płuca nie ma)."""
    a = w.buffer(-gp, 12); b = a.buffer(-gs, 12); b = b if b.geom_type == 'Polygon' else unary_union(b); l = b.buffer(-gj, 12).buffer(-zaok, 12).buffer(zaok*.97, 12)
    l = max(l.geoms, key=lambda g: g.area) if hasattr(l, 'geoms') else l
    return dict(pow=w.difference(a), sc=a.difference(b), jam=b.difference(l), pl=l)
def platy(l, ciecia, pkt, go, gj=.10):
    """Płuco podzielone szczelinami; w szczelinę wnika jama opłucnej, każdy płat ma własną opłucną płucną."""
    sz = unary_union([pas(krzywa(c, .15), [gj]*len(krzywa(c, .15))) for c in ciecia]); cz = l.difference(sz); cz = sorted(cz.geoms, key=lambda g: -g.area) if hasattr(cz, 'geoms') else [cz]
    out = {}
    for n, p in pkt.items(): out[n] = min((g for g in cz if g.area > .5), key=lambda g: g.distance(Point(p)))
    return out, unary_union([g.difference(g.buffer(-go, 12)) for g in out.values()]), sz.intersection(l)

G = {}
def geometria():
    # --- czołowy
    for n, w, s in (('p', WP, -1), ('l', WL, 1)):
        d = warstwy(w, .19, .2, .17, .16); G['c'+n] = dict(d, w=w)
    G['cp']['pt'], G['cp']['vis'], G['cp']['sz'] = platy(G['cp']['pl'], [[(-13, 11.0), (-11.7, 11.2), (-9.5, 12.2), (-6.6, 13.1), (-3, 14.0)], [(-11.0, 11.35), (-9.4, 10.6), (-7, 10.35), (-3, 10.7)]], {'g': (-7, 5), 's': (-6, 11.9), 'd': (-8.5, 14.5)}, .19)
    G['cl']['pt'], G['cl']['vis'], G['cl']['sz'] = platy(G['cl']['pl'], [[(13, 12.6), (11.6, 12.9), (9.6, 14.1), (7, 15.4)]], {'g': (8, 7), 'd': (11, 16)}, .19)
    zew = k_(SC_ZEW+[(13.0, 27.6), (12.72, 25.5), (12.6, 23.5)]+SC_P[::-1]+[(4.4, -1.0)])
    wsz = unary_union([WP, WL])
    G['sciana_l'] = zew.difference(wsz); G['sciana_p'] = lustro(zew).difference(wsz)
    c = krzywa(PRZ, .15); n = len(c); G['przep'] = pas(c, [.20+.12*min(1, abs(i-n/2)/(n/2)*1.6) for i in range(n)]).difference(wsz)
    G['srod'] = Polygon([(-5.6, -1.2), (5.6, -1.2), (4.2, 0), (4.5, 6), (9, 14), (9, 17.1), (3, 17.0), (-1, 17), (-4, 16.6), (-4.6, 12), (-4, 5), (-4.2, 0)]).difference(wsz)
    # klin tkanki poniżej dna zachyłka (przepona i ściana połączone bezpośrednio)
    for n, s, z0 in (('p', -1, 23.0), ('l', 1, 23.4)): G['klin'+n] = Polygon([(s*11.3, z0-1.2), (s*12.75, z0-1.2), (s*12.8, 26.2), (s*12.35, 25.1)]).buffer(.05).difference(unary_union([wsz, G['przep'], G['sciana_l'], G['sciana_p']]))
    G['os'] = k_([(-3.1, 15.9), (-3.55, 13.4), (-3.45, 10.8), (-2.75, 8.6), (-1.5, 6.6), (.4, 5.7), (2.4, 5.8), (3.5, 7.4), (4.9, 9.6), (6.6, 12.1), (7.45, 14.4), (7.35, 16.2), (6.2, 16.85), (2, 16.75), (-1.6, 16.6)])
    G['zebra'] = []
    for i, z in enumerate((1.35, 3.1, 5.7, 8.35, 11.0, 13.75, 16.5, 19.2, 21.7, 24.1, 26.4)):
        xi = float(np.interp(z, [p[1] for p in SC_P]+[23.5, 27.6], [p[0] for p in SC_P]+[12.6, 12.9])); xz = float(np.interp(z, [p[1] for p in SC_ZEW], [p[0] for p in SC_ZEW]))
        if i == 0: xi, xz = 7.5, 9.1
        for s in (1, -1): G['zebra'].append((i+1, affinity.rotate(affinity.scale(Point(s*(xi*.46+xz*.54), z).buffer(1, 24), .42 if i else .36, .82 if i else .62), s*(-38 if i == 0 else -28 if i == 1 else -20 if i < 4 else -4))))
    # podział opłucnej ściennej
    for n, s in (('p', -1), ('l', 1)):
        d = G['c'+n]; R = lambda q: Polygon([(s*x, z) for x, z in q])
        szcz = R([(2, -2), (9.5, -2), (9.5, 1.55), (6.8, 1.55), (3.2, 1.55), (2, 1.55)])
        prz = R([(3.45 if s < 0 else 8.15, 16.25 if s < 0 else 16.2), (6.6, 14.2), (9.6, 15.2), (11.2, 18.2), (12.05, 20), (12.05, 24.5), (9, 24.5), (3.0, 17.4), (2.4, 16.75)]) if s < 0 else R([(8.2, 16.1), (9.2, 16.1), (10.4, 17.2), (11.4, 19), (12.05, 20.6), (12.05, 24.5), (9, 24.5), (7.0, 17.6), (7.0, 16.9)])
        sro = unary_union([R([(0, 1.55), (6.0, 1.55), (5.9, 6), (6.1, 8), (6.2, 12), (3.45, 16.25), (2.4, 16.75), (0, 16.8)])] if s < 0 else [R([(0, 1.55), (6, 1.55), (6, 8), (7.6, 11), (9, 13.8), (8.2, 16.1), (7, 16.9), (0, 17)])])
        for q in ('sc', 'pow'):
            d[q+'_o'] = d[q].intersection(szcz); d[q+'_p'] = d[q].intersection(prz).difference(szcz); d[q+'_s'] = d[q].intersection(sro).difference(unary_union([szcz, prz])); d[q+'_z'] = d[q].difference(unary_union([szcz, prz, sro]))
        zl = d['pl'].intersection(R([(11, 15), (14, 15), (14, 22), (11, 22)])).bounds[3]; d['dno_pl'] = zl
        d['zach'] = d['jam'].intersection(R([(10.8, zl-.25), (13, zl-.25), (13, 24.5), (10.8, 24.5)]))
        d['zps'] = d['jam'].intersection(R([(2.6, 15.7), (4.3, 15.7), (4.3, 17), (2.6, 17)] if s < 0 else [(7.0, 16.1), (8.4, 16.1), (8.4, 17.2), (7.0, 17.2)]))
        d['nad'] = w_ = G['c'+n]['w'].buffer(.17, 12).difference(G['c'+n]['w']).intersection(R([(2, -2), (9.5, -2), (9.5, 1.3), (2, 1.3)]))
    # --- poprzeczny (y = 0 grzbiet, w dół = ku przodowi; widziany z góry: lewa strona ciała po prawej)
    T_ = {}
    T_['zew'] = k_([(0, -.1), (2.4, -.35), (5.4, .1), (8.6, 1.6), (11.5, 4.2), (13.3, 7.6), (13.8, 11), (13.1, 14.4), (10.9, 17.7), (7.6, 19.9), (4, 20.95), (0, 21.15)]+odb([(2.4, -.35), (5.4, .1), (8.6, 1.6), (11.5, 4.2), (13.3, 7.6), (13.8, 11), (13.1, 14.4), (10.9, 17.7), (7.6, 19.9), (4, 20.95)])[::-1])
    wl = k_([(2.35, 6.3), (2.85, 4.6), (4.4, 2.9), (7.2, 2.5), (9.8, 4.1), (11.7, 7.0), (12.35, 10.5), (11.8, 13.9), (9.9, 16.9), (7.2, 18.75), (4.9, 19.55), (3.2, 19.7), (2.75, 19.35), (3.4, 18.95), (4.7, 18.5), (6.3, 17.4), (7.65, 15.5), (7.8, 13.2), (6.6, 11.2), (4.9, 10.35), (3.8, 9.8), (3.35, 8.8), (3.1, 7.6), (2.5, 6.9)])
    wp = k_([(-2.35, 6.2), (-1.95, 7.1), (-1.15, 7.8), (-.35, 8.0), (.02, 8.4), (-.35, 8.8), (-1.0, 9.05), (-1.3, 9.7), (-1.9, 10.3), (-3.2, 10.9), (-3.95, 12.6), (-4.05, 14.6), (-3.3, 16.8), (-2.1, 18.3), (-.9, 19.0), (-.6, 19.45), (-1.1, 19.8), (-2.6, 19.8), (-4.6, 19.55), (-7.2, 18.7), (-9.9, 16.8), (-11.8, 13.8), (-12.35, 10.4), (-11.7, 7.0), (-9.8, 4.1), (-7.2, 2.5), (-4.4, 2.9), (-2.85, 4.6)])
    for n, w in (('p', wp), ('l', wl)): d = warstwy(w, .19, .2, .16, .17); G['t'+n] = dict(d, w=w)
    G['tp']['pt'], G['tp']['vis'], G['tp']['sz'] = platy(G['tp']['pl'], [[(-13, 13.6), (-10.5, 13.4), (-7.4, 14.6), (-3, 14.9)]], {'d': (-7, 8), 's': (-7, 16.5)}, .2)
    G['tl']['pt'], G['tl']['vis'], G['tl']['sz'] = platy(G['tl']['pl'], [[(13, 12.2), (10.6, 12.0), (8.6, 12.7), (7, 12.8)]], {'d': (8, 7), 'g': (9.6, 15)}, .2)
    ws = unary_union([wp, wl]); T_['sciana'] = T_['zew'].difference(ws)
    srk = Polygon([(-3.4, 6.2), (3.6, 6.2), (4.4, 9), (8.6, 12), (8.4, 16), (6, 18.3), (2.9, 19.9), (-.9, 19.9), (-5, 15.4), (-4.8, 11)]); T_['srod'] = srk.difference(ws)
    T_['trzon'] = k_([(-1.75, 5.2), (-1.8, 6.2), (-1.1, 7.05), (0, 7.25), (1.1, 7.05), (1.8, 6.2), (1.75, 5.2), (1.3, 4.3), (-1.3, 4.3)])
    T_['luk'] = unary_union([S_([(-1.5, 4.4), (-1.55, 3.4), (-.9, 2.5), (0, 2.1), (.9, 2.5), (1.55, 3.4), (1.5, 4.4)], .34, .1)]+[S_([(s*1.5, 3.4), (s*2.7, 2.9), (s*4.0, 2.2)], [.5, .45, .42], .1) for s in (1, -1)]+[S_([(0, 2.1), (0, 1.1), (0, .45)], [.45, .28, .34], .1)]).buffer(.12).buffer(-.12)
    T_['zebra'] = [S_([(s*1.95, 5.2), (s*2.4, 4.1), (s*3.6, 2.6)], [.42, .30, .36], .1) for s in (1, -1)]
    for s in (1, -1):
        for a, b, kt in ((6.6, 1.55, 20), (9.9, 3.15, 42), (12.25, 6.3, 68), (12.95, 10.8, 92), (12.1, 14.8, 116), (9.6, 17.95, 138), (6.3, 19.75, 157)): T_['zebra'].append(affinity.rotate(affinity.scale(Point(s*a, b).buffer(1, 20), 1.05, .36), kt*s))
    T_['mostek'] = k_([(-1.9, 19.95), (0, 20.05), (1.9, 19.95), (2.1, 20.35), (1.6, 20.75), (0, 20.85), (-1.6, 20.75), (-2.1, 20.35)])
    T_['os'] = k_([(-3.0, 11.5), (-1.2, 10.7), (1.4, 10.3), (4.2, 10.75), (6.2, 11.75), (7.25, 13.5), (7.1, 15.4), (5.8, 17.0), (4.0, 18.2), (1.6, 18.95), (-.4, 18.55), (-2.2, 17.2), (-3.4, 15.0), (-3.6, 13.0)])
    # więzadło płucne: podwójna blaszka od śródpiersia do płuca
    for n, q, w in (('p', [(-1.05, 9.75), (-1.7, 9.5), (-2.5, 9.3), (-3.4, 9.2)], wp), ('l', [(3.2, 9.35), (4.0, 9.35), (4.8, 9.25), (5.6, 9.15)], wl)):
        l = LineString(krzywa(q, .1)); d = G['t'+n]; sz_ = l.buffer(.17, cap_style=2).intersection(unary_union([d['sc'], d['jam'], d['vis'], d['pow']]).buffer(.10)); T_['wt'+n] = sz_; T_['prz'+n] = [l.interpolate(l.length*t).coords[0] for t in (.72, .86, 1)]; polc = l.interpolate(l.length*.52)
        rab = l.buffer(.36, cap_style=2).difference(sz_).intersection(unary_union([d['sc'], d['jam'], d['vis']]).buffer(.02)); st = 1 if n == 'l' else -1
        bl_ = box(polc.x, 0, 20, 30) if n == 'l' else box(-20, 0, polc.x, 30); T_['wv'+n] = rab.intersection(bl_); T_['ws'+n] = rab.difference(bl_); T_['wiez'+n] = l.buffer(.36, cap_style=2).intersection(w.buffer(-.19))
    for n, s in (('p', -1), ('l', 1)):
        d = G['t'+n]; kr = Polygon([(-3.3, 5.0), (0, 5.0), (.4, 8.4), (-.45, 8.42), (-2.2, 8.42), (-3.3, 7)]) if s < 0 else Polygon([(3.4, 4.7), (0, 4.7), (0, 7.05), (3.6, 7.05)])
        sro = Polygon([(.4, 8.42), (-.45, 8.42), (-2.2, 8.42), (-3.0, 9.9), (-5.4, 11), (-5.4, 15.4), (-3.4, 18.1), (-.75, 19.42), (.5, 19.42)]) if s < 0 else Polygon([(0, 7.05), (3.6, 7.05), (4.4, 9), (8.9, 10.5), (9.2, 15.4), (6.6, 18.1), (4.6, 19.0), (2.9, 19.35), (0, 19.3)])
        for q in ('sc', 'pow'): d[q+'_k'] = d[q].intersection(kr); d[q+'_s'] = d[q].intersection(sro).difference(kr); d[q+'_z'] = d[q].difference(unary_union([kr, sro]))
        d['zach_a'] = d['jam'].intersection(Polygon([(-4.6, 18.4), (-2.6, 17.6), (-.3, 18.6), (-.3, 20), (-4.6, 20)]) if s < 0 else Polygon([(2.5, 18.5), (4.4, 18.3), (8.4, 15.6), (8.2, 18.9), (4, 20), (2.5, 20)]))
        if s < 0: d['zach_t'] = d['jam'].intersection(Polygon([(.4, 7.6), (-2.3, 7.4), (-2.3, 9.2), (.4, 9.2)]))
    G['T'] = T_

# ================================================================ malowanie
def rnd(g, V_): return V_.g(g)
def zebro_prz(P, V_, g):
    q = V_.g(g); gabka(P, q, r=.3*V_.s, kora=.12*V_.s, ziarno=2.6+V_.s*.03, cien=(1, 1.5, 1.5, .2), kontur=1.)
def blaszki(P, V_, d, k):
    """Powięź, opłucna ścienna, jama, opłucna płucna (kolejno od zewnątrz)."""
    if P.sucho: return
    s = V_.s; g = lambda n: V_.g(d[n])
    P.plama(g('w'), '#2a2036', 1, .3)
    tkc = V_.g(d['pow'].buffer(.03)).intersection(g('w')); P.bryla(tkc, ('#a97a24', '#e2b65a', '#fbe6b0', '#8a6420'), r=.10*s, kontur=.7, konturop=.6)
    if not d['pow_s'].is_empty: P.bryla(V_.g(d['pow_s'].buffer(.03)).intersection(g('w')), TK, r=.10*s, kontur=0)      # na śródpiersiu zwykła tkanka podsurowicza
    P.plama(V_.g(d['jam'].buffer(.06)), C_JA, 1, .3)
    P.bryla(g('sc'), SCIENNA, r=.10*s, kontur=.7, konturop=.8)
def pluco(P, V_, d, pal, zr):
    s = V_.s
    cal = V_.g(d['pl'])
    if not P.sucho: P.plama(V_.g(d['sz']), C_JA, 1, .2)
    for n, q in d['pt'].items(): tkanka(P, V_.g(q), pal[n], r=s*2.6, zrazik=zr, calosc=cal, rb=s*.35, plamy=1.4, wyp=.35, siatka_op=.30, drobna=.24, faktura=.28, kontur=0)
    P.bryla(V_.g(d['vis']), PLUCNA, r=.10*s, kontur=.6, konturop=.7)
PAL = dict(g=PLUCO, s=PLUCO3, d=PLUCO2)

def sciana_miesnie(P, V_, g, kat, seed):
    """Przecięte mięśnie międzyżebrowe: czerwonawa tkanka z ukośnymi włóknami."""
    q = V_.g(g); x0, y0, x1, y1 = q.bounds; r = random.Random(seed); w = []
    for _ in range(int((y1-y0)*(x1-x0)/90)):
        x, y = r.uniform(x0, x1), r.uniform(y0, y1); l = r.uniform(.5, 1.1)*V_.s; a = math.radians(kat+r.uniform(-9, 9)); w.append([(x, y), (x+l*math.cos(a), y+l*math.sin(a))])
    P.bryla(q, 'miesien', r=V_.s*.6, wyp=.7, wlokna=w, w_moc=.7, kontur=1.2, cien=(4, 6, 7, .24), plamy=1)

def czolowy(P, V_, wycinek=False):
    s = V_.s; g = lambda q: V_.g(q)
    if not wycinek and not P.sucho:       # narządy pod przeponą – tylko zarys
        st = Polygon([(-12.4, 27.6), (-11.2, 23.2), (-11.0, 20), (-8.7, 16.7), (-6.6, 15.9), (-3, 17), (3, 17.2), (8, 17.4), (10.2, 19), (11, 21), (11.2, 23.4), (12.4, 27.6)])
        st0 = P.im.copy()
        with grupa(P, .42):
            P.bryla(g(k_([(-11.1, 26.5), (-11.1, 23.5), (-10.9, 20.1), (-8.7, 16.9), (-6.6, 16.1), (-4, 16.5), (1.5, 17.4), (3.4, 18.4), (0, 21.5), (-4, 24.6), (-8.5, 27.0)])), ('#6d332b', '#ad6a5b', '#dca795', '#4d211b'), r=s*3, cien=None)
            P.bryla(g(k_([(3.5, 18.0), (5.4, 17.6), (8.4, 17.6), (9.7, 18.9), (10.2, 21), (9.2, 24), (6.6, 26.4), (3.0, 27), (4.2, 23), (2.6, 20)])), ('#a5695b', '#e0ab99', '#f9dccd', '#7c463b'), r=s*2.4, cien=None)
            P.bryla(g(k_([(10.3, 19.6), (10.95, 21.4), (11.0, 23.6), (10.2, 25.4), (9.7, 23.6), (10.2, 21.6)])), ('#6b3440', '#a96a72', '#d9a9a8', '#4c222b'), r=s*.8, cien=None)
        ya = (np.arange(P.H, dtype=np.float32)/P.sk-V_((0, 20.5))[1])/(4.3*s); ya = _smo(ya, 0, 1)[:, None, None]; P.im[:] = P.im*(1-ya)+st0*ya      # narządy brzucha znikają ku dołowi
    for n, kt in (('sciana_p', 62), ('sciana_l', 118)): sciana_miesnie(P, V_, G[n], kt, 3)
    for n in 'pl': P.bryla(g(G['klin'+n]), 'tluszcz', r=s*.5, wyp=.5, faktura=.5, ziarno=4, kontur=.8, plamy=1)
    if not wycinek:
        P.bryla(g(G['srod']), TK, r=s*.8, wyp=.5, faktura=.5, ziarno=5, plamy=1.6, kontur=1)
    q = G['przep']; c = [V_(p) for p in krzywa(PRZ, .3)]
    P.bryla(g(q), 'miesien', r=s*.22, wlokna=[c[i:i+9] for i in range(0, len(c)-9, 3)], w_moc=.7, kontur=1.1, cien=(2, 3, 3, .3))
    if not wycinek: P.bryla(g(q.intersection(box(-5.6, 15, 8.8, 18))), 'sciegno', r=s*.2, kontur=1)
    for i, z in G['zebra']:
        if not wycinek or z.centroid.x > 0: zebro_prz(P, V_, z)
    for n in 'pl':
        if not wycinek: P.bryla(g(G['c'+n]['nad']), 'sciegno', r=s*.12, kontur=.9)
        if wycinek and n == 'p': continue
        blaszki(P, V_, G['c'+n], 1); pluco(P, V_, G['c'+n], PAL, s*(.95 if not wycinek else .8))
    if not wycinek: serce_cz(P, V_)

def serce_cz(P, V_):
    s = V_.s; g = lambda q: V_.g(k_(q))
    zyl = ('#4d6690', '#8ea9cc', '#dbe6f5', '#33466b'); tet = ('#8f2f33', '#cf6a63', '#f4c0b0', '#641d22')
    # naczynia szyi i żyła główna górna
    P.bryla(V_.g(S_([(3.0, -1.0), (1.4, .9), (-.8, 2.6), (-1.75, 4.2)], [.62, .62, .66, .74], .1)), zyl, r=s*.55, cien=(2, 3, 3, .3))
    P.bryla(V_.g(S_([(-3.6, -1.0), (-2.6, 1.0), (-1.85, 3.2), (-1.75, 5.6), (-1.7, 8.4)], [.6, .62, .78, .85, .95], .1)), zyl, r=s*.7, cien=(2, 3, 3, .3))
    if not P.sucho:
        for q, w, kt in (((3.0, -1.0), .66, 38), ((-3.6, -1.0), .64, -25)): rura_przekroj(P, *V_(q), w*s, w*.55*s, kt, zyl, 2.6, '#22365a')
    P.bryla(V_.g(G['os']), OSIERDZIE, r=s*.35, wyp=.9, cien=(3, 4, 5, .3))
    m = G['os'].buffer(-.2); G['jos'] = m
    if P.sucho: return
    P.plama(V_.g(m), '#57302c', 1, .4)
    m2 = m.buffer(-.13); P.bryla(V_.g(m2), SERCE, r=s*1.5, wyp=.8, plamy=1.2, faktura=.3, ziarno=6, kontur=1.1)
    # pień płucny, aorta wstępująca, komora lewa, przedsionek prawy
    j = lambda q, kol, gl, kr: (P.plama(V_.g(q.buffer(.10)), kr, .9, .8), P.bryla(V_.g(q), kol, r=s*.9, wyp=-.9, kontur=1.1), P.dolek(V_.g(q), gl, s*.35, '#2a0f12'))
    pp = k_([(-2.9, 13.6), (-2.75, 11), (-1.9, 9.2), (-.7, 9.4), (-.2, 11.0), (.2, 13.2), (.2, 15.0), (-.9, 15.9), (-2.4, 15.6)]).union(S_([(-1.75, 7.0), (-1.7, 9.8)], [.62, .8], .1))
    j(pp, ('#3d4a72', '#8790b5', '#c3cbe4', '#33466b'), .45, '#f0c9b8')
    kl = k_([(1.25, 11.2), (2.5, 10.2), (3.9, 11.0), (5.2, 12.7), (5.95, 14.5), (5.6, 15.4), (4.4, 14.6), (3.0, 13.6), (1.7, 12.8)])
    ao = S_([(2.4, 11.4), (1.35, 9.3), (.55, 7.7), (.2, 6.5)], [1.0, .92, .92, .9], .1)
    j(kl.union(ao), ('#7a2a2c', '#c4736a', '#e8b0a0', '#641d22'), .5, '#f3d3c2')
    for a, b in (((1.45, 10.75), (2.3, 10.35)), ((3.25, 9.75), (2.45, 10.35))): P.kreska([V_(a), V_(((a[0]+b[0])/2+.05, (a[1]+b[1])/2+.32)), V_(b)], '#fff2e4', 3.4, .95)
    e = V_.g(affinity.rotate(affinity.scale(Point(2.55, 7.75).buffer(1, 40), .98, .72), 42)); P.bryla(e.buffer(.1*s), zyl, r=3, cien=(2, 3, 3, .3)); P.plama(e.buffer(-.05*s), '#2c3557', .95, .8); P.plama(affinity.translate(affinity.scale(e, .6, .55), 3, 4), '#8e9cc6', .5, 4)
    for a, b, c in (((3.0, 13.5), (3.9, 13.6), (4.7, 14.5)), ((4.3, 11.7), (4.6, 12.9), (5.4, 14.3))): P.kreska([V_(a), V_(b), V_(c)], '#e9b1a2', 4, .7)

def poprzeczny(P, V_):
    s = V_.s; T_ = G['T']; g = lambda q: V_.g(q)
    r = random.Random(8); w = []
    for _ in range(900):
        a = r.uniform(0, 6.283); q = r.uniform(.8, 1); x, y = 13.4*q*math.cos(a), 10.5+10.2*q*math.sin(a); t = (-math.sin(a), math.cos(a)*.77); w.append([V_((x-t[0]*.5, y-t[1]*.5)), V_((x+t[0]*.5, y+t[1]*.5))])
    P.bryla(g(T_['zew'].buffer(.28)), 'skora', r=s*.5, cien=(5, 8, 9, .28)); P.bryla(g(T_['zew'].buffer(.12)), 'tluszcz', r=s*.4, wyp=.5, faktura=.6, ziarno=4, kontur=.6)
    P.bryla(g(T_['zew'].buffer(-.12)), 'miesien', r=s*.8, wyp=.7, wlokna=w, w_moc=.7, plamy=1.2)
    for x in (-1, 1): P.bryla(g(k_([(x*.6, .7), (x*2.2, .1), (x*4.6, .5), (x*5.2, 1.3), (x*3.8, 1.75), (x*2.4, 2.5), (x*1.5, 2.7), (x*.75, 1.9)])), 'miesien', r=s*.8, faktura=1.4, ziarno=3, plamy=1.2, cien=(1, 1.5, 1.5, .2))
    P.bryla(g(T_['srod']), TK, r=s*.7, wyp=.45, faktura=.5, ziarno=5, plamy=1.6, kontur=.9)
    for z in T_['zebra']: gabka(P, g(z), r=.28*s, kora=.12*s, ziarno=2.6, cien=(1, 1.5, 1.5, .2), kontur=1.)
    gabka(P, g(T_['luk']), r=.3*s, kora=.13*s, ziarno=2.6, cien=(1, 1.5, 1.5, .2)); gabka(P, g(T_['trzon']), r=.4*s, kora=.12*s, ziarno=3.2, cien=(1, 1.5, 1.5, .2)); gabka(P, g(T_['mostek']), r=.3*s, kora=.11*s, ziarno=2.8, cien=(1, 1.5, 1.5, .2))
    P.bryla(g(affinity.scale(Point(0, 3.45).buffer(1, 24), .62, .5)), 'nerw', r=s*.3, cien=(1, 1, 1, .3))
    for n in 'pl': blaszki(P, V_, G['t'+n], 1); pluco(P, V_, G['t'+n], PAL, s*.95)
    # więzadła płucne
    for n in 'pl':
        P.kreska([V_(p) for p in T_['prz'+n]]+[V_((T_['prz'+n][-1][0]*1.35, T_['prz'+n][-1][1]-.35))], '#f6e3d8', s*.16, .8); P.bryla(g(T_['wt'+n]), TK, r=s*.12, kontur=0); P.bryla(g(T_['ws'+n]), SCIENNA, r=s*.10, kontur=.7, konturop=.8); P.bryla(g(T_['wv'+n]), PLUCNA, r=s*.10, kontur=.6, konturop=.7)
    if P.sucho: return
    rn = lambda x, y, rx, ry, pal, sc, dno: rura_przekroj(P, *V_((x, y)), rx*s, ry*s, 0, pal, sc*s, dno)
    rn(1.95, 8.35, 1.02, 1.0, ('#8f2f33', '#cf6a63', '#f4c0b0', '#641d22'), .16, '#7c2026')
    P.bryla(V_.g(affinity.scale(Point(.35, 9.6).buffer(1, 32), .98, .52)), ('#8d5a4c', '#cf9a86', '#f2cfbf', '#623a30'), r=s*.3, cien=(1, 2, 2, .3)); P.plama(V_.g(affinity.scale(Point(.35, 9.6).buffer(1, 32), .5, .13)), '#5b231f', .85, .8)
    rn(-.75, 7.42, .27, .25, ('#2f4d78', '#7d9ac2', '#dbe6f5', '#22365a'), .07, '#22365a'); rn(1.0, 7.5, .2, .18, ('#2f4d78', '#7d9ac2', '#dbe6f5', '#22365a'), .06, '#22365a'); rn(.05, 7.62, .13, .12, PALETA['nerw'], .04, '#a78a3a')
    # serce w osierdziu
    P.bryla(g(T_['os']), OSIERDZIE, r=s*.3, cien=(2, 3, 3, .28)); m = T_['os'].buffer(-.2); P.plama(g(m), '#57302c', 1, .4); m2 = m.buffer(-.12); P.bryla(g(m2), SERCE, r=s*1.3, wyp=.8, plamy=1.2, faktura=.3, ziarno=6)
    j = lambda q, kol, gl, kr: (P.plama(V_.g(q.buffer(.09)), kr, .85, .8), P.bryla(V_.g(q), kol, r=s*.8, wyp=-.9, kontur=1.1), P.dolek(V_.g(q), gl, s*.32, '#2a0f12'))
    n_, c_ = ('#3d4a72', '#8790b5', '#c3cbe4', '#33466b'), ('#7a2a2c', '#c4736a', '#e8b0a0', '#641d22')
    j(k_([(-2.6, 13.2), (-1.9, 12.0), (-.7, 12.0), (-.2, 13.2), (-.6, 14.6), (-1.7, 15.3), (-2.6, 14.7)]), n_, .45, '#f0c9b8')
    j(k_([(-1.0, 16.4), (.1, 15.4), (1.5, 15.7), (3.4, 16.3), (4.1, 17.0), (2.6, 17.75), (.8, 17.9), (-.4, 17.4)]), n_, .45, '#f0c9b8')
    j(k_([(.1, 11.4), (1.8, 10.95), (3.4, 11.3), (3.7, 12.2), (2.6, 12.9), (1.2, 12.9), (.2, 12.4)]), c_, .5, '#f3d3c2')
    j(k_([(2.6, 13.5), (4.0, 12.7), (5.5, 13.3), (5.9, 14.4), (5.0, 15.3), (3.7, 15.2), (2.7, 14.5)]), c_, .5, '#f3d3c2')

def malowany_wycinek(P):
    """Powiększenie zachyłka: ta sama geometria, przycięta do zaokrąglonej ramki."""
    r = WY.g(RAMKA).buffer(-14).buffer(14, 16); G['ram'] = r
    if P.sucho: return
    # skąd pochodzi wycinek
    q = CZ.g(RAMKA).buffer(-6).buffer(6, 16); P.plama(q.boundary.buffer(1.1), '#7a6238', .8, .2)
    for a, b in (((q.bounds[2], q.bounds[1]+8), (r.bounds[0]+2, r.bounds[1]+26)), ((q.bounds[2], q.bounds[3]-6), (r.bounds[0]+2, r.bounds[3]-40))): P.plama(LineString([a, b]).buffer(.7), '#7a6238', .55, .3)
    P.cien(r, 5, 8, 9, .3); st = P.im.copy(); P.plama(r, '#f7ecd9', 1, .3); czolowy(P, WY, True)
    ok = (0, 0, P.W, P.H); m = P.maska(r, ok)[..., None]; P.im[:] = st*(1-m)+P.im*m
    P.plama(r.boundary.buffer(1.3), '#7a6238', .9, .2)

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho=SUCHO)
    if SUCHO: G['ram'] = WY.g(RAMKA).buffer(-14).buffer(14, 16); return
    czolowy(P, CZ); poprzeczny(P, PO); malowany_wycinek(P); P.zapisz('oplucna')

def napisy():
    T = Tablica('oplucna', 'Opłucna', H, 'oplucna', skad='worki opłucnej na przekrojach; grubość blaszek i jamy przesadzona', uklad='o')
    T.widok('czolowy', 'Przekrój czołowy', 0, 0, 676, 672, 'przez linię pachową, od przodu; prawa strona ciała po lewej', (330, 602, 's'))
    T.widok('poprzeczny', 'Przekrój poprzeczny', 0, 672, 676, H-672, 'na wysokości Th8, z góry; mostek u dołu', (312, 1108, 's'))
    b = G['ram'].bounds; T.widok('zachylek', 'Zachyłek z bliska', 676, 300, 324, 680, 'żebrowo-przeponowy, strona lewa', ((b[0]+b[2])/2, b[1]-46, 's'))
    a, t, z = dict(w='czolowy'), dict(w='poprzeczny'), dict(w='zachylek'); ram = G['ram']
    PLN = {'p': dict(g='o-plat-gorny-p', s='o-plat-srodkowy', d='o-plat-dolny-p'), 'l': dict(g='o-plat-gorny-l', d='o-plat-dolny-l')}
    for n in 'pl':
        for V_, d, w, c in ((CZ, G['c'+n], a, None), (PO, G['t'+n], t, None))+(((WY, G['cl'], z, ram),) if n == 'l' else ()):
            o = lambda i, g, zz, r=0, **k: (lambda q: T.obszar(i, q if c is None else q.intersection(c), z=zz, r=r, **w, **k) if not (q if c is None else q.intersection(c)).is_empty else None)(V_.g(g))
            for q, g in d['pt'].items():
                if c is None or q == 'd': o(PLN[n][q], g, 3)
            o('o-oplucna-plucna', d['vis'], 5); o('o-jama-oplucnej', unary_union([d['jam'], d['sz']]), 4, .3 if c is None else 0)
            if w is t: o('o-oplucna-zebrowa', unary_union([d['sc_z'], d['sc_k']]), 5, .4); o('o-oplucna-kregowa', d['sc_k'], 6, .8); o('o-oplucna-srodpiersiowa', d['sc_s'], 5, .4); o('o-powiez-wewnatrzpiersiowa', unary_union([d['pow_z'], d['pow_k']]), 5)
            else:
                o('o-oplucna-zebrowa', d['sc_z'], 5, .4 if c is None else 0); o('o-oplucna-przeponowa', d['sc_p'], 5, .4 if c is None else 0); o('o-powiez-wewnatrzpiersiowa', d['pow_z'], 5); o('o-powiez-przeponowo-oplucnowa', d['pow_p'], 5)
                if c is None: o('o-oplucna-srodpiersiowa', d['sc_s'], 5, .4); o('o-osklepek-oplucnej', d['sc_o'], 5, .8); o('o-blona-nadoplucnowa', d['nad'], 6, .4)
                o('o-zachylek-zebrowo-przeponowy', d['zach'], 7, 2.2 if c is None else 1.5)
                if c is None: o('o-zachylek-przeponowo-srodpiersiowy', d['zps'], 7, 2)
            if w is t:
                o('o-zachylek-zebrowo-srodpiersiowy-przedni', d['zach_a'], 7, 1.6)
                if n == 'p': o('o-zachylek-zebrowo-srodpiersiowy-tylny', d['zach_t'], 7, 1.6)
                T.obszar('o-wiezadlo-plucne', PO.g(G['T']['wiez'+n]), z=8, r=1, **t)
    # kąty (miejsce, w którym blaszki schodzą się przed zachyłkiem)
    for n, s in (('p', -1), ('l', 1)):
        d = G['c'+n]; zl = d['dno_pl']; T.znak('o-kat-zebrowo-przeponowy', *CZ((s*11.95, zl+.35)), r=6, z=8, **a); T.znak('o-kat-przeponowo-srodpiersiowy', *CZ((-3.95, 15.75) if s < 0 else (8.25, 16.25)), r=6, z=8, **a)
        T.znak('o-kat-zebrowo-srodpiersiowy-przedni', *PO((-2.5, 18.9) if s < 0 else (6.6, 17.95)), r=6, z=8, **t); T.znak('o-kat-zebrowo-srodpiersiowy-tylny', *PO((-2.15, 8.35) if s < 0 else (3.45, 7.0)), r=6, z=8, **t)
    T.znak('o-kat-zebrowo-przeponowy', *WY((11.95, G['cl']['dno_pl']+.12)), r=11, z=8, **z)
    p = lambda i, x, y, k, V_, c, w, pp=1, **kw: T.podpis(i, x, y, k, cel=V_(c), p=pp, w=w, **kw)
    C, S, Z = 'czolowy', 'poprzeczny', 'zachylek'
    p('o-osklepek-oplucnej', 90, 44, 'p', CZ, (-6.4, .75), C)
    p('o-blona-nadoplucnowa', 556, 40, 'l', CZ, (5.6, 0), C)
    p('o-oplucna-zebrowa', 34, 130, 'p', CZ, (-10.5, 7.3), C)
    p('o-oplucna-plucna', 16, 210, 'p', CZ, (-8.5, 12.45), C)
    p('o-oplucna-srodpiersiowa', 8, 296, 'p', CZ, (-4.1, 12.6), C)
    p('o-oplucna-przeponowa', 6, 384, 'p', CZ, (-8.4, 16.0), C)
    p('o-zachylek-zebrowo-przeponowy', 6, 480, 'p', CZ, (-12.05, 21.0), C)
    p('o-powiez-wewnatrzpiersiowa', 640, 118, 'l', CZ, (10.9, 7.8), C)
    p('o-jama-oplucnej', 648, 196, 'l', CZ, (11.55, 11.9), C)
    p('o-kat-przeponowo-srodpiersiowy', 560, 600, 'l', CZ, (8.25, 16.25), C, 2)
    p('o-zachylek-przeponowo-srodpiersiowy', 216, 520, 's', CZ, (-3.2, 16.35), C)
    p('o-kat-zebrowo-przeponowy', 6, 440, 'p', CZ, (-11.95, G['cp']['dno_pl']+.35), C, 2); p('o-powiez-przeponowo-oplucnowa', 6, 340, 'p', CZ, (-10.5, 17.9), C, 3)
    # poprzeczny
    p('o-oplucna-kregowa', 44, 700, 'p', PO, (-2.45, 5.6), S)
    p('o-zachylek-zebrowo-srodpiersiowy-tylny', 22, 790, 'p', PO, (-.6, 8.4), S)
    p('o-wiezadlo-plucne', 26, 880, 'p', PO, (-2.0, 9.5), S)
    p('o-zachylek-zebrowo-srodpiersiowy-przedni', 500, 1068, 'l', PO, (3.7, 19.2), S)
    p('o-kat-zebrowo-srodpiersiowy-przedni', 548, 1000, 'l', PO, (6.6, 17.95), S, 2); p('o-kat-zebrowo-srodpiersiowy-tylny', 570, 690, 'l', PO, (3.45, 7.0), S, 2)
    p('o-oplucna-srodpiersiowa', 594, 950, 'l', PO, (7.97, 15.4), S, 2); p('o-oplucna-zebrowa', 600, 740, 'l', PO, (11.0, 6.2), S, 2); p('o-powiez-wewnatrzpiersiowa', 40, 960, 'p', PO, (-11.0, 14.9), S, 2)
    # wycinek
    for i, V_, c, w in (('o-plat-gorny-p', CZ, (-7, 6), C), ('o-plat-srodkowy', CZ, (-6.4, 11.8), C), ('o-plat-dolny-p', CZ, (-8.2, 14.2), C), ('o-plat-gorny-l', CZ, (7.6, 7), C), ('o-plat-dolny-l', CZ, (9.6, 15.4), C),
            ('o-plat-dolny-p', PO, (-7.6, 8.5), S), ('o-plat-srodkowy', PO, (-7, 16.4), S), ('o-plat-dolny-l', PO, (8, 7.4), S), ('o-plat-gorny-l', PO, (9.6, 14.4), S)): p(i, *V_(c), 's', V_, c, w, 2)
    x = b[2]+10
    zl = G['cl']['dno_pl']
    p('o-powiez-wewnatrzpiersiowa', x, b[1]+194, 'l', WY, (12.5, 20.6), Z); p('o-oplucna-zebrowa', x, b[1]+134, 'l', WY, (12.33, 19.5), Z); p('o-jama-oplucnej', x, b[1]+84, 'l', WY, (12.13, 18.4), Z, 1); p('o-oplucna-plucna', x, b[1]+34, 'l', WY, (11.95, 17.5), Z)
    p('o-kat-zebrowo-przeponowy', x, b[1]+268, 'l', WY, (11.95, zl+.12), Z); p('o-zachylek-zebrowo-przeponowy', x, b[1]+342, 'l', WY, (12.05, 22.6), Z)
    p('o-oplucna-przeponowa', b[0]+176, b[3]+40, 's', WY, (11.68, 22.9), Z); p('o-powiez-przeponowo-oplucnowa', b[0]+36, b[3]+52, 's', WY, (11.5, 22.5), Z)
    n = T.napis_tla
    for nz, la, x_, y_, k, c, V_, pp in (('przepona', 'diaphragma', 450, 500, 's', (4.6, 17.1), CZ, 1), ('osierdzie', 'pericardium', 210, 60, 'p', (-1.2, 6.3), CZ, 2), ('żyła główna górna', 'vena cava superior', 232, 22, 'p', (-1.8, 3.6), CZ, 2), ('aorta wstępująca', 'aorta ascendens', 440, 22, 'l', (.7, 7.6), CZ, 2), ('pień płucny', 'truncus pulmonalis', 560, 90, 'l', (2.6, 7.7), CZ, 2),
            ('komora lewa', 'ventriculus sinister', 640, 420, 'l', (4.8, 13.6), CZ, 2), ('przedsionek prawy', 'atrium dextrum', 4, 250, 'p', (-1.6, 12.6), CZ, 2), ('wątroba', 'hepar', 200, 500, 's', None, CZ, 2), ('żołądek', 'gaster', 470, 510, 's', None, CZ, 2),
            ('aorta piersiowa', 'aorta thoracica', 560, 780, 'l', (1.95, 8.35), PO, 2), ('przełyk', 'oesophagus', 566, 850, 'l', (.5, 9.6), PO, 2), ('żyła nieparzysta', 'vena azygos', 60, 740, 'p', (-.75, 7.42), PO, 2), ('mostek', 'sternum', 300, 1096, 'p', (.6, 20.4), PO, 2), ('Th8', None, *PO((0, 5.7)), 's', None, PO, 2), ('osierdzie', 'pericardium', 590, 920, 'l', (6.9, 15.2), PO, 2)):
        n(nz, x_, y_, k, None if c is None else V_(c), la, pp)
    for i, g in G['zebra']:
        if i in (5, 9): n('%d. żebro' % i, *CZ((g.centroid.x*1.12+(.1 if g.centroid.x > 0 else -.1), g.centroid.y)), 'l' if g.centroid.x > 0 else 'p', CZ((g.centroid.x, g.centroid.y)), 'costa', 2)
        if i in (8, 9) and g.centroid.x > 0: n('%d. żebro' % i, *WY((g.centroid.x, g.centroid.y)), 's', None, None, 1)
    n('przepona', *WY((10.75, 20.9)), 's', None, 'diaphragma', 1); n('płuco lewe', *WY((11.0, 17.5)), 's', None, 'pulmo sinister', 1)
    T.przejscie('granice-oplucnej', 'o-dolna-linia-graniczna', 850, 960, 'p', 'Granice opłucnej'); T.przejscie('srodpiersie', 'o-srodpiersie', 850, 1010, 'p', 'Śródpiersie')
    return T
geometria()
if __name__ == '__main__':
    podklad(); napisy().zapisz()
