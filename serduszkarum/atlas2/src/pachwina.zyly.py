#!/usr/bin/env python3
"""Żyły tablicy „pachwina” (Bochenek t. V, s. 516–517, 530–532, 535, 543–544). Punkty od obwodu do ujścia, w cm: T – warstwa głęboka, V – warstwa podskórna."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z5_wspolne import *
Z, K = warstwa('pachwina', 'Żyły pachwiny i przedniej ściany brzucha'); m = Z.m
W = 'gleb'; t = lambda *q: m.m(m.T, q); N = lambda i, q, r, **kw: Z.zyla(i, q, r, **{**dict(z=4, w=W), **kw}); A_ = lambda i, n=0, w='gleb': Z.tet.os(i, w)[n]; blis = lambda c, p: c['c'][Z._najbl(c, p)[0]]
# ================= pień: ż. udowa -> biodrowa zewnętrzna (przyśrodkowo i do tyłu od tętnicy) -> biodrowa wspólna
zew = N('z-biodrowa-zewnetrzna', t((6.88, 12.6), (6.72, 11.1), (6.02, 9.25), (4.82, 7.05), (3.5, 5.6)), (13.5, 15), z=3, koniec='laczy', poczatek='laczy', pod=[K['powiez'], K['nas'], K['powr'], K['wiez']])
N('z-biodrowa-wspolna', t((3.55, 5.66), (2.1, 4.25), (.7, 2.75)), (15, 16), z=3, g=1, koniec='laczy', poczatek='laczy', pod=K['powiez'], tlo=True); N('z-biodrowa-wewnetrzna', t((3.05, 9.3), (3.42, 7.6), (3.5, 5.75)), (10, 12), do=zew, z=3, g=1, pod=K['powiez'], tlo=True, poczatek='laczy')
ud = N('z-udowa', t((6.0, 22.9), (6.25, 20.8), (6.62, 17.8), (6.88, 14.8), (6.88, 12.5)), (12.5, 13.5), do=None, z=3, koniec='laczy', poczatek='przeciety', pod=[K['wiez'], K['kraw'], K['powr']])
gu = N('z-gleboka-uda', t((7.15, 22.6), (7.4, 20.8), (7.3, 18.9), (6.68, 17.2)), (7.5, 9.5), do=ud, z=2.5, g=1, pod=[K['kraw'], K['przyw']], poczatek='laczy', tlo=True)
od = N('z-odpiszczelowa', t((5.05, 18.7), (5.45, 17.3), (6.0, 16.3), (6.78, 15.85)), (6.5, 7.5), do=ud, z=2.9, poczatek='przeciety', tlo=True)
# ================= ż. nabrzuszna dolna: wyżej podwójna, przy końcu pojedyncza, do początku ż. biodrowej zewnętrznej
nda = A_('t-nabrzuszna-dolna'); nd = N('z-nabrzuszna-dolna', Z.wzdluz(nda, -10.5, .16, 1.)[:-1]+t((5.62, 9.72), (6.3, 10.05)), (3.4, 6.4), do=zew, z=2.9)
n2 = N('z-nabrzuszna-dolna', Z.wzdluz(nda, 10, .42, .985)+[blis(nd, t((4.05, 6.6))[0])], (3, 4.6), do=nd, z=3.8)
for a, b in ((.12, .13), (.3, .36), (.44, .62)): p, q = Z.punkt(nd, a), Z.punkt(n2, b); N('z-nabrzuszna-dolna', [q, ((p[0]+q[0])/2, (p[1]+q[1])/2+3), p], 2.4, do=nd, zp=n2, z=3.8)
nga = A_('t-nabrzuszna-gorna'); ng = N('z-nabrzuszne-gorne', Z.wzdluz(nga, -9.5, 0, .97), (3.4, 4.6), z=4, koniec='przeciety', poczatek='laczy', tlo=True); ng2 = N('z-nabrzuszne-gorne', Z.wzdluz(nga, 9.5, 0, .97), (3, 4), z=4, koniec='przeciety', poczatek='laczy', tlo=True)
for q, b in (([(1.32, .35), (1.72, 1.75), (2.5, 3.1)], nd), ([(1.05, 8.55), (2.1, 8.0), (3.2, 7.95)], nd), ([(1.5, -3.2), (2.2, -1.75)], nd), ([(4.92, -1.6), (4.65, .3)], n2), ([(5.12, 2.1), (4.85, 3.55)], n2)):
    pts = t(*q); p = blis(b, (pts[-1][0]+(20 if b is nd else -20), pts[-1][1]+22)); N('z-nabrzuszna-dolna', pts+[p], (1.5, 3), do=b, z=3.8, p=2)
N('z-przypepkowe', t((.35, .55), (.75, 1.7), (1.35, 2.9), (2.3, 4.0))+[blis(nd, t((3.35, 5.0))[0])], (1.8, 3.2), do=nd, z=3.7, tlo=True, p=2)
N('z-zaslonowe', t((4.3, 15.7), (4.6, 14.4), (4.78, 13.2), (5.0, 12.2), (5.3, 11.1))+[blis(nd, t((5.2, 9.4))[0])], (3, 3.6), do=nd, z=3.5, pod=[K['lonowa'], K['powr'], K['wiez'], K['grzeb']], tlo=True, p=2)
# ż. dźwigacza jądra i splot wiciowaty w powrózku nasiennym; powyżej pierścienia dwie żyły towarzyszą t. jądrowej
dz = N('z-dzwigacza-jadra', t((1.48, 19.6), (1.58, 18.2), (1.9, 16.4), (2.62, 14.8), (3.95, 13.5), (5.5, 12.4), (6.62, 11.6), (6.72, 11.1), (6.35, 10.55), (5.72, 10.0), (5.3, 9.55))+[blis(nd, t((4.85, 8.9))[0])], [1.8, 2.4, 2.8, 3, 3.2, 3.4, 3.6, 3.8, 4, 4, 2.4], do=nd, z=5)
os_p = t((1.95, 19.6), (2.05, 18), (2.45, 16.2), (3.25, 14.75), (4.6, 13.6), (6.1, 12.5), (7.3, 11.5), (7.95, 10.95)); pp = LineString(krzywa(os_p, 4)).buffer(10.5, cap_style=2).intersection(K['powr'].buffer(-1))
ja = N('z-jadrowa-lewa', t((7.95, 10.95), (8.28, 9.6), (8.16, 7.9), (7.72, 6.1), (7.3, 4.4), (6.95, 2.4)), (3.8, 5), z=5, koniec='laczy', pod=[K['poprz']], tlo=True); j2 = N('z-jadrowa-lewa', t((7.85, 10.9), (7.95, 9.6), (7.82, 8.0), (7.4, 6.2), (6.98, 4.5), (6.62, 2.6)), (3, 4), z=5, koniec='laczy', pod=[K['poprz']], tlo=True)
for a, b in ((.22, .16), (.36, .42)): p, q = Z.punkt(ja, a), Z.punkt(j2, b); N('z-jadrowa-lewa', [q, ((p[0]+q[0])/2, (p[1]+q[1])/2+2), p], 2.2, do=ja, zp=j2, z=5, tlo=True)
siec_w = []; os_k = krzywa(os_p, 3.); sL = dlugosci(os_k); L = sL[-1]
def na(s, b):
    i = min(range(len(sL)), key=lambda k: abs(sL[k]-s)); a, c = os_k[max(0, i-2)], os_k[min(len(os_k)-1, i+2)]; l = math.dist(a, c) or 1; return (os_k[i][0]-(c[1]-a[1])/l*b, os_k[i][1]+(c[0]-a[0])/l*b)
for j, (b0, r, f) in enumerate(((-6.3, 1.3, .3), (1.2, 1.4, .5), (8.6, 1.3, .7))): siec_w.append(([na(s, b0*(1-.5*max(0, (s/L-.9)/.1))+1.8*math.sin(s/13+f)) for s in np.linspace(4 if j else 0, L-1, 40)], r))
rnd = random.Random(4)
for i in range(15):
    s = 12+i*(L-60)/14; k = i % 2; b0, b1 = ((-6.3, 1.2), (1.2, 8.6))[k]; f = (.3, .5, .7); d = rnd.uniform(5, 12)*rnd.choice((-1, 1)); siec_w.append(([na(s, b0+2*math.sin(s/13+f[k])), na(s+d*.5, (b0+b1)/2), na(s+d, b1+2*math.sin((s+d)/13+f[k+1]))], .95))
sw = siec(Z, 'z-splot-wiciowaty', siec_w, 1.4, do=ja, ujscie=os_p[-1], pole=pp, w=W, z=5.2, zmien=.2, os_=1)
# ż. głęboka okalająca biodro: podwójna, splotowato wokół tętnicy; krzyżuje t. biodrową zewnętrzną
G_ = 'z-okalajaca-biodro-gleboka'; goa = A_('t-okalajaca-biodro-gleboka'); gwa = A_('t-okalajaca-biodro-gleboka', 1); PO = [K['powr'], K['wiez'], K['skosw'], K['grzebien']]
g1 = N(G_, Z.wzdluz(goa, -8.6, .12, .97)+t((7.7, 11.42), (7.2, 11.55), (6.85, 11.75)), (2.6, 5), do=zew, z=4.6, pod=PO)
g2 = N(G_, Z.wzdluz(goa, 8.6, .16, .95)+[blis(g1, t((8.2, 11.1))[0])], (2.4, 4), do=g1, z=4.6, pod=PO)
for a, b in ((.15, .2), (.36, .33), (.47, .53), (.62, .6), (.72, .78), (.84, .82)): p, q = Z.punkt(g1, a*.93), Z.punkt(g2, b); N(G_, [q, ((p[0]+q[0])/2+1, (p[1]+q[1])/2-1), p], 2, do=g1, zp=g2, z=4.6, pod=PO)
g3 = N(G_, Z.wzdluz(gwa, -7, .06, .98)+[blis(g1, t((10.4, 8.75))[0])], (1.8, 3.8), do=g1, z=4.5); g4 = N(G_, Z.wzdluz(gwa, 7, .1, .72)+[blis(g3, t((10.45, 7.9))[0])], (1.6, 2.8), do=g3, z=4.4)
for a, b in ((.4, .1), (.62, .5)): p, q = Z.punkt(g3, a), Z.punkt(g4, b); N(G_, [q, ((p[0]+q[0])/2, (p[1]+q[1])/2+2), p], 1.7, do=g3, zp=g4, z=4.4, p=2)
for q in ([(7.85, -.2), (8.25, 1.4), (8.9, 2.85), (9.7, 3.9)], [(8.1, 4.5), (9.1, 5.2), (10.0, 6.0)]): pts = t(*q); N(G_, pts[:-1]+[blis(g3, pts[-1])], (1.3, 2.4), do=g3, z=4.4, p=2)
# ================= warstwa podskórna
W = 'pow'; v = lambda *q: m.m(m.V, q); FA = [K['fascia'], K['Vwiez']]
u2 = N('z-udowa', v((6.1, 22.7), (6.4, 20.5), (6.8, 17.5), (6.98, 14.5), (6.98, 12.4)), (7.8, 8.2), z=3, koniec='laczy', poczatek='laczy', pod=FA)
b2 = N('z-biodrowa-zewnetrzna', v((6.95, 12.5), (6.72, 11.1), (6.02, 9.25), (4.82, 7.05), (3.5, 5.6)), (8.2, 8.6), z=3, koniec='laczy', poczatek='laczy', zakryte=[(0, 1)], tlo=True)
o2 = N('z-odpiszczelowa', v((3.6, 24.2), (4.3, 22), (5.0, 19.9), (5.62, 18.1), (6.15, 16.9), (6.82, 16.1)), (4.8, 5.8), do=u2, z=3.4, koniec=None, poczatek='laczy')
E_ = 'z-nabrzuszna-powierzchowna'; e = N(E_, v((1.7, .75), (3.2, 1.75), (4.6, 3.6), (5.65, 6.3), (6.35, 9.3), (6.75, 11.9), (6.88, 13.3), (6.95, 14.3)), (1.5, 4), do=u2, z=3.4, kret=.5)
e2 = N(E_, v((8.3, 4.6), (8.55, 7.0), (8.2, 9.0), (7.5, 10.9), (6.86, 12.6)), (2.6, 3), do=e, z=3.4, kret=.5); N(E_, v((3.9, 6.9), (5.0, 7.4), (6.1, 8.5)), (1.1, 2.2), do=e, z=3.4, p=2, kret=.4); N(E_, v((5.1, 1.1), (5.35, 3.0), (5.2, 4.95)), (1.1, 2.2), do=e, z=3.4, p=2, kret=.4)
N('z-piersiowo-nabrzuszne', v((8.32, 4.6), (8.6, 2.2), (9.1, -.4), (9.6, -3.4)), (2.6, 3.2), z=3.4, koniec='laczy', poczatek='laczy', zp=e2, tlo=True); N('z-przypepkowe', v((.35, .55), (1.0, .55), (1.75, .78)), (1.4, 1.6), do=e, z=3.4, p=2, tlo=True) if 0 else None
C_ = 'z-okalajaca-biodro-powierzchowna'; ca = A_('t-okalajaca-biodro-powierzchowna', 0, 'pow'); c1 = N(C_, Z.wzdluz(ca, -5.4, .16, .97)+v((7.6, 14.25), (7.05, 14.75)), (1.3, 3.5), do=u2, z=3.4, kret=.4); c2 = N(C_, Z.wzdluz(ca, 5.6, .22, .74)+[blis(c1, v((8.05, 14.05))[0])], (1.2, 2.4), do=c1, z=3.4, kret=.4)
N(C_, v((9.35, 10.05), (9.6, 11.2), (9.72, 12.05)), (1, 1.9), do=c1, z=3.4, p=2); p, q = Z.punkt(c1, .42), Z.punkt(c2, .3); N(C_, [q, ((p[0]+q[0])/2+1, (p[1]+q[1])/2+1), p], 1.4, do=c1, zp=c2, z=3.4, p=2)
S_ = 'z-sromowe-zewnetrzne'; s1 = N(S_, v((3.0, 15.95), (4.3, 15.75), (5.4, 15.5), (6.3, 15.55), (6.82, 15.65)), (2.6, 3.6), do=u2, z=3.4, kret=.4)
N(S_, v((1.2, 14.1), (2.1, 14.05), (3.1, 14.95), (3.75, 15.88)), (1.2, 2.2), do=s1, z=3.4, kret=.4); N(S_, v((1.25, 19.4), (1.6, 17.9), (2.35, 16.6), (3.1, 15.95)), (1.2, 2.2), do=s1, z=3.4, kret=.4)
s2 = N(S_, v((1.75, 21.4), (2.35, 19.8), (3.5, 18.55), (4.8, 17.65), (5.75, 17.7)), (1.4, 3.2), do=o2, z=3.4, kret=.4); N(S_, v((.7, 20.6), (1.7, 19.5), (2.75, 19.2)), (1, 1.9), do=s2, z=3.4, p=2, kret=.4)
gp = N('z-grzbietowe-powierzchowne-pracia', v((.12, 16.6), (.75, 15.75), (1.7, 15.35), (2.7, 15.55), (3.35, 15.92)), (2.2, 2.6), do=s1, z=3.4, poczatek='przeciety')
# ================= podpisy
p = lambda i, x, y, k, c, pr=1, w='gleb', **kw: Z.podpis(i, x, y, k, (m.T if w == 'gleb' else m.V)(c), pr, w=w, **kw)
p('z-nabrzuszna-dolna', 560, 510, 'p', (4.35, 7.7)); p('z-biodrowa-zewnetrzna', 990, 560, 'l', (5.7, 8.7)); p('z-okalajaca-biodro-gleboka', 990, 445, 'l', (10.9, 8.25)); p('z-splot-wiciowaty', 372, 850, 'p', (2.2, 17.2)); p('z-dzwigacza-jadra', 372, 760, 'p', (2.62, 15.1)); p('z-nabrzuszne-gorne', 640, 30, 'l', (3.4, -5.0), n='żż. nabrzuszne górne')
p('z-udowa', 990, 900, 'l', (6.35, 20.0)); p('z-jadrowa-lewa', 990, 640, 'l', (8.24, 9.4), 2); p('z-odpiszczelowa', 372, 930, 'p', (5.3, 17.8), 2); p('z-gleboka-uda', 990, 840, 'l', (7.38, 19.6), 2); p('z-zaslonowe', 372, 690, 'p', (4.95, 12.35), 2, n='zespolenie z ż. zasłonową'); p('z-przypepkowe', 385, 400, 'p', (1.2, 2.65), 2)
b = 'pow'; p('z-nabrzuszna-powierzchowna', 30, 235, 'p', (5.0, 4.5), w=b); p('z-okalajaca-biodro-powierzchowna', 30, 330, 'p', (10.2, 11.75), w=b); p('z-grzbietowe-powierzchowne-pracia', 30, 440, 'p', (.75, 15.75), w=b); p('z-sromowe-zewnetrzne', 30, 540, 'p', (3.5, 18.55), w=b); p('z-odpiszczelowa', 30, 620, 'p', (4.5, 21.4), w=b); p('z-piersiowo-nabrzuszne', 230, 60, 'p', (9.1, -.4), 2, w=b); p('z-udowa', 230, 640, 'l', (6.45, 20.3), 3, w=b)
Z.przejscie('miednica-meska', 'z-biodrowa-zewnetrzna', 410, 318, 'l', 'Miednica'); Z.przejscie('udo', 'z-udowa', m.T((6.3, 0))[0], 1074, 'd', 'Udo'); Z.przejscie('klatka-przod', 'z-nabrzuszne-gorne', 405, 22, 'g', 'Klatka piersiowa'); Z.przejscie('zyly-kd', 'z-odpiszczelowa', 130, 668, 'd', 'Żyły powierzchowne kończyny dolnej')
zapisz_gladko(Z, 'pachwina.zyly')
