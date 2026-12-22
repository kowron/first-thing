#!/usr/bin/env python3
"""Żyły tablicy „krocze” (Bochenek t. V, s. 534–535): ż. sromowa wewnętrzna z dopływami, ż. grzbietowa prącia, odbytnicze dolne. Punkty od obwodu do ujścia; VM/VF – krocze od dołu, Pb – prącie z boku."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z5_wspolne import *
Z = zyly('krocze', 'Żyły krocza'); Z.__class__ = TabZ; m = Z.m; TET = Z.tet
def krocze(U, K, w, M, f):
    """Lewa strona ciała; f – mnożnik grubości, M – męskie."""
    def N(i, q, r, **kw): r = tuple(x*f for x in r) if isinstance(r, tuple) else [x*f for x in r]; return Z.zyla(i, q, r, **{**dict(z=6.5, w=w), **kw})
    u = lambda *p: U(list(p)); t = lambda i, n=0: TET.os(i, w)[n]; wz = lambda c, b, a=0., e=1.: Z.wzdluz(c, b*f, a, e); odn = K['odn1']; op = K['opuszka'] if M else K['opuszka1']; sr = t('t-sromowa-wewnetrzna'); blis = lambda c, x, y: c['c'][Z._najbl(c, U(x, y))[0]]; S = 'z-sromowa-wewnetrzna'
    # ż. sromowa wewnętrzna: obwodowo podwójna, przy końcu pojedyncza; zaczyna się pod spojeniem zespoleniem z ż. grzbietową
    v = N(S, wz(sr, -15), [4.4, 5.4, 6.2, 7, 7.6, 8], koniec='przeciety', pod=[K['wkg'], K['kosc1']])
    v2 = N(S, wz(sr, 13.5, .27, .97)+[Z.punkt(v, .80)], (3.6, 5.4), do=v, z=6, pod=[K['wkg']])
    for a, b in ((.2, .02), (.38, .24), (.55, .47)): p, q = Z.punkt(v, a+.05), Z.punkt(v2, b+.09); N(S, [q, ((p[0]+q[0])/2+1, (p[1]+q[1])/2+3), p], (2.6, 2.8), do=v, zp=v2, z=6)
    # żż. odbytnicze dolne i dolna część splotu odbytniczego dokoła odbytu
    O = 'z-odbytnicze-dolne'; T_ = 't-odbytnicza-dolna'
    o1 = N(O, u((1.35, 2.25), (1.9, 2.55), (2.6, 2.82), (3.35, 2.92), (4.05, 2.8))[:-1]+[v['c'][Z._najbl(v, u((4.0, 2.85))[0])[0]]], (3, 5), do=v, pod=[K['wkg']]); o2 = N(O, u((1.4, .35), (1.95, .55), (2.6, .82), (3.2, 1.05))+[v['c'][Z._najbl(v, u((3.45, 1.15))[0])[0]]], (3, 4.8), do=v)
    N(O, u((1.0, 3.42), (1.6, 3.62), (2.3, 3.4), (2.95, 2.88)), (2, 3), do=o1); N(O, u((.95, -.75), (1.5, -.62), (2.1, -.08), (2.62, .8)), (2, 3), do=o2); N(O, u((1.4, 1.35), (1.85, 1.3), (2.25, .7)), (1.8, 2.6), do=o2); N(O, u((1.5, 1.75), (1.95, 1.95), (2.35, 2.72)), (1.8, 2.6), do=o1)
    zw = K['zwieracz']; ob = Polygon(u((0, -.45), (.8, .05), (1.0, 1.05), (.8, 2.05), (0, 2.6), (-3, 2.6), (-3, -.45))); pr = zw.buffer(-3*f).difference(ob).intersection(box(U(.12, 0)[0], 0, 1000, m.H))
    pr = max(getattr(pr, 'geoms', [pr]), key=lambda g: g.area); siatka(Z, 'z-splot-odbytniczy', pr, 15*f+1.5, 1.6*f+.1, do=o2, ujscie=u((1.42, .4))[0], w=w, z=6.4, seed=3, sx=1.3, kat=90)
    # żyły opuszki, cewki nie wymienia Bochenek; ż. głęboka, ż. grzbietowa
    b_ = 'z-opuszki-pracia'; tb = t('t-opuszki-pracia'); bo = N(b_, wz(tb, 10.5)[:-1]+[v['c'][Z._najbl(v, u((3.05, -2.05))[0])[0]]], (3, 4.6), do=v, z=6, pod=[op.buffer(-3*f)])
    if M: N(b_, wz(t('t-opuszki-pracia', 1), 9)+[Z.punkt(bo, .55)], (1.8, 2.6), do=bo, z=6, pod=[op.buffer(-3)])
    g_ = 'z-glebokie-pracia'; gl = t('t-gleboka-pracia'); MO = [K['moszna']] if M else []
    if M:
        gv = N(g_, u((.98, -9.2), (1.5, -7.8), (2.3, -6.75), (2.36, -6.1), (1.95, -5.6), (1.68, -5.35)), (3, 4.4), do=v, z=6, pod=[odn.buffer(-3)]+MO); N(g_, u((3.62, -3.85), (3.15, -4.95), (2.72, -5.75), (2.35, -6.2)), (1.8, 2.8), do=gv, z=6, pod=[odn.buffer(-3)])
        gr = N('z-grzbietowa-pracia', u((.06, -9.2), (.1, -8.2), (.3, -7.3), (.68, -6.55), (1.1, -6.0), (1.34, -5.72)), [6, 6, 5.6, 5, 4.6, 4.4], do=v, z=6, pod=[odn, op]+MO)
        # żż. mosznowe tylne: z moszny wzdłuż t. kroczowej
        k = 'z-mosznowe-tylne'; kt = t('t-kroczowa'); kv = N(k, wz(kt, -12, .02, .98)[:-1]+[v['c'][Z._najbl(v, u((3.35, -.55))[0])[0]]], (4.4, 5.6), do=v, z=6.8); k2 = N(k, wz(t('t-kroczowa', 1), -10)+[blis(kv, 1.25, -8.1)], (2, 4), do=kv, z=6.8)
        k3 = N(k, u((3.3, -13.0), (2.95, -11.6), (3.02, -10.2), (2.6, -8.95), (1.75, -8.1), (1.12, -7.55))[:-1]+[Z.punkt(kv, .06)], (1.8, 4), do=kv, z=6.8); N(k, u((2.25, -12.8), (2.05, -11.7), (2.3, -10.6), (2.92, -9.75)), (1.4, 2.6), do=k3, z=6.8); N(k, u((1.45, -12.9), (1.2, -11.7), (1.4, -10.4), (1.5, -9.2))+[blis(kv, 1.2, -7.9)], (1.4, 2.6), do=kv, z=6.8)
        N(k, u((.7, -1.62), (1.3, -1.7), (2.05, -1.55), (2.3, -1.6))+[blis(kv, 2.5, -1.8)], (1.6, 2.8), do=kv, z=6.8); N(k, u((.55, -4.45), (1.0, -4.02), (1.3, -4.05))+[blis(kv, 1.5, -3.8)], (1.4, 2.4), do=kv, z=6.8)
    else:
        gv = N(g_, u((.55, -7.72), (1.35, -7.25), (2.02, -6.5), (1.95, -5.85), (1.66, -5.4)), (2.4, 3.8), do=v, z=6, pod=[odn]); N(g_, u((2.95, -5.1), (2.45, -5.9), (2.02, -6.35)), (1.6, 2.4), do=gv, z=6, pod=[odn])
        gr = N('z-grzbietowa-pracia', u((-.12, -8.25), (.3, -8.1), (.62, -7.5), (.95, -6.75), (1.2, -6.1), (1.34, -5.72)), (3, 5), do=v, z=6.6, pod=[odn])
        k = 'z-mosznowe-tylne'; kv = N(k, u((2.4, -9.0), (2.42, -8.45), (2.05, -7.85), (1.3, -7.35), (.62, -6.9), (.5, -6.2), (.78, -5.3), (1.2, -4.1), (1.65, -2.8), (2.15, -1.7), (2.75, -.95))+[v['c'][Z._najbl(v, u((3.3, -.4))[0])[0]]], [1.6, 2.6, 3.4, 4, 4.2, 4.4, 4.6, 4.8, 5, 5.2, 5.4, 5.6], do=v, z=6.8)
        N(k, u((5.1, -6.0), (4.4, -7.2), (3.5, -8.05), (2.3, -8.1)), (1.4, 3), do=kv, z=6.8); N(k, u((.7, -1.75), (1.3, -1.85), (2.0, -1.85)), (1.6, 2.6), do=kv, z=6.8)
    return v
krocze(m.VM, m.M, 'meskie', True, 1.); krocze(m.VF, m.F, 'zenskie', False, .62)
# ================= prącie z boku: ż. grzbietowa pośrodkowo na grzbiecie, żż. okalające; pod spojeniem do splotu sterczowego i do ż. sromowej
W = 'pracie'; v = lambda *p: m.Pb(list(p)); N = lambda i, q, r, **kw: Z.zyla(i, v(*q), r, **{**dict(z=6, w=W), **kw}); CJ, CG = m.KP['cj'], m.KP['cg']; D = 'z-grzbietowa-pracia'
sv = N('z-sromowa-wewnetrzna', ((1.0, .22), (1.8, .5), (2.75, 1.05), (3.85, 1.95)), (3.6, 4.4), z=5, koniec='przeciety')
gd = N(D, ((-7.0, -.12), (-6.4, -.22), (-5, -.34), (-3, -.3), (-1.4, -.24), (-.2, -.1), (.55, .06), (1.2, .16), (2.0, .08), (2.75, -.25)), [2.2, 2.8, 3.2, 3.4, 3.6, 3.8, 4, 4, 4, 4], z=6.5, koniec='przeciety')
N('z-sromowa-wewnetrzna', ((.6, .07), (.85, .14), (1.05, .24)), (3.2, 3.4), do=None, z=5.5, koniec='laczy')
N(D, ((-7.55, 1.9), (-7.62, 1.2), (-7.5, .5), (-7.05, -.1)), (1.3, 2.2), do=gd, z=6); N(D, ((-9.2, .95), (-8.6, .5), (-7.9, .08), (-7.0, -.13)), (1.2, 2.2), do=gd, z=6)
for i, x in enumerate((-1.0, -1.8, -2.6, -3.4, -4.2, -5.0, -5.8, -6.55)): N(D, ((x-.08, 2.3), (x-.2, 1.75), (x-.36, 1.1), (x-.26, .4), (x+.06, -.28)), (1.1, 2.1), do=gd, z=6, seed=i)
gl = N('z-glebokie-pracia', ((-6.7, .72), (-4, .68), (-1.6, .66), (-.2, .72), (.9, .92), (1.5, .72), (1.75, .5)), (1.6, 3), do=sv, z=5, pod=[CJ]); N('z-glebokie-pracia', ((2.55, 2.55), (1.95, 1.75), (1.4, 1.05), (1.05, .9)), (1.2, 2), do=gl, z=5, pod=[CJ])
N('z-opuszki-pracia', ((.9, 3.1), (1.7, 2.75), (2.5, 2.2), (3.15, 1.45)), (1.8, 2.8), do=sv, z=5, pod=[CG, CJ])
# ================= przekrój
x, y = 117, 350; W = 'przekroj'; Z.kropka(D, x, y-61, 7.6, w=W, u='v'); Z.kropka('z-glebokie-pracia', x+43, y-13, 5.4, w=W, u='v')
for dx, a in ((-34, 3), (12, -2)): Z.kropka('z-grzbietowe-powierzchowne-pracia', x+dx, y-78+a, 4.2, w=W, u='v', tlo=False)
# ================= podpisy
p = lambda i, x, y, k, c, pr=1, w='meskie', F=m.VM, **kw: Z.podpis(i, x, y, k, F(*c), pr, w=w, **kw)
p('z-mosznowe-tylne', 1004, 200, 'l', (2.98, -10.4), n='żż. mosznowe tylne'); p('z-grzbietowa-pracia', 1004, 290, 'l', (1.16, -5.92)); p('z-glebokie-pracia', 1004, 372, 'l', (2.3, -6.6), n='ż. głęboka prącia'); p('z-opuszki-pracia', 1004, 470, 'l', (2.4, -2.18), n='ż. opuszki prącia')
p('z-odbytnicze-dolne', 1004, 590, 'l', (2.5, .78)); p('z-sromowa-wewnetrzna', 1004, 690, 'l', (4.62, 3.7)); p('z-splot-odbytniczy', 1004, 780, 'l', (1.15, 2.35))
b = dict(w='pracie', F=m.Pb); p('z-grzbietowa-pracia', -6, 84, 'p', (-6.4, -.22), **b); p('z-grzbietowa-pracia', 150, 84, 's', (-4.3, .2), 2, n='żż. okalające prącie', **b); p('z-glebokie-pracia', -6, 230, 'p', (-5.73, .7), n='ż. głęboka prącia', **b); p('z-sromowa-wewnetrzna', 250, 222, 'l', (3.0, 1.25), **b)
e = dict(w='przekroj', F=lambda a, b: (a, b)); p('z-grzbietowa-pracia', 258, 300, 'l', (x+2, y-60), **e); p('z-grzbietowe-powierzchowne-pracia', -6, 292, 'p', (x-34, y-75), n='żż. grzbietowe powierzchowne', **e); p('z-glebokie-pracia', 258, 350, 'l', (x+43, y-13), n='ż. głęboka prącia', **e)
z = dict(w='zenskie', F=m.VF); p('z-grzbietowa-pracia', -6, 494, 'p', (.7, -7.3), n='ż. grzbietowa łechtaczki', **z); p('z-glebokie-pracia', -6, 562, 'p', (1.9, -6.7), n='ż. głęboka łechtaczki', **z); p('z-mosznowe-tylne', -6, 632, 'p', (1.2, -4.1), n='żż. wargowe tylne', **z)
p('z-opuszki-pracia', -6, 695, 'p', (2.4, -2.18), n='ż. opuszki przedsionka', **z); p('z-sromowa-wewnetrzna', 352, 806, 'l', (4.6, 3.4), **z); p('z-odbytnicze-dolne', 352, 880, 'l', (3.0, 2.85), 2, **z)
Z.przejscie('miednica-meska', 'z-sromowa-wewnetrzna', 872, 800, 'p', 'Miednica męska'); Z.przejscie('miednica-zenska', 'z-sromowa-wewnetrzna', 250, 896, 'p', 'Miednica żeńska')
zapisz_gladko(Z, 'krocze.zyly')
import json; _f = A+'/tablice/krocze.zyly.json'; _o = json.load(open(_f)); _o['ukryj'] = ['ż. grzbietowa prącia']   # napis tła tętnic; tu żyła ma własny podpis
json.dump(_o, open(_f, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
