#!/usr/bin/env python3
"""Tablica „rdzen”, warstwa ŻYŁ. Fakty: Bochenek t. V, s. 507 (żż. międzyżebrowe tylne, gg. grzbietowe i rdzeniowe), s. 509–512 (sploty kręgowe zewnętrzne i wewnętrzne, żż. trzonów, międzykręgowe, rdzeniowe), s. 481–482 (ż. kręgowa)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z1_wspolne import *
Z = zyly('rdzen'); m = Z.m; K = m.K; V = Z.zyla; s_ = m.s_; CX, TX, PX, CY, TY = m.CX, m.TX, m.PX, m.CY, m.TYv
SW, MK, RD = 'z-sploty-kregowe-wewnetrzne', 'z-miedzykregowe', 'z-rdzeniowe'
class Lekka(Tablica4):                               # odblask tylko na grubszych żyłach (limit 80 KB)
    m_od, l_od = 2.05, 3.3
Z.__class__ = Lekka
sr = [(CY[i]+CY[i+1])/2+2 for i in range(6)]

def pasmo(s, cx, x, ya, yb, wezly, rozst=8.5, seed=1):
    """Podłużne pasmo splotu: dwa splatające się pnie i krótkie łączniki."""
    rnd = random.Random(seed); ys = np.arange(ya, yb+1, 27); a, b = [], []
    for j, y in enumerate(ys):
        zb = max([math.exp(-((y-w)/12)**2) for w in wezly]+[0]); e = rozst*(1-.35*zb)*(1 if j % 2 else .62)
        a.append((cx+s*(x-e+rnd.uniform(-1, 1)), float(y))); b.append((cx+s*(x+e+rnd.uniform(-1, 1)), float(y)+rnd.uniform(-3, 3)))
    k = [(a, 2.8), (b, 2.5)]
    for j in range(1, len(ys)-1, 2): k.append(([a[j], ((a[j][0]+b[j][0])/2, (a[j][1]+b[j][1])/2+3), b[min(len(b)-1, j+(1 if j % 4 == 1 else 0))]], 2.1))
    return k

# ================= OD PRZODU (trzony zdjęte): splot wewnętrzny przedni leżał na tylnej powierzchni trzonów – dwa pasma i poprzeczne połączenia za każdym trzonem
W = dict(w='przod')
def ul(cz, y):                                     # ułamek długości tętnicy (od serca) na wysokości y
    c = cz['c']; i = min(range(len(c)), key=lambda j: abs(c[j][1]-y)+(0 if j < len(c)*.75 else 500)); return cz['s'][i]/cz['s'][-1]
wyr7 = [ksztalt(s_(s, [(74, -26), (110, -28), (160, -20), (198, -8), (200, 8), (164, 16), (112, 24), (78, 24)], CY[6])) for s in (1, -1)]
mk = {}
for s in (1, -1):
    ta = [c for c in Z.tet.os('t-kregowa', 'przod') if (c['c'][0][0]-CX)*s > 0][0]
    pn = V('z-kregowa', s_(s, [(131, 716), (135, 752), (147, 786), (150, 818)]), (6.6, 7.4), z=5, tlo=True, pod=wyr7, koniec='przeciety', **W)
    pr = Z.towarzyszace('z-kregowa', ta, (3., 3.8), do=pn, a=ul(ta, 742), b=ul(ta, 200), z=6, tlo=True, pod=K['wyr']+K['pot'], mostki=4, seed=s+3, **W)
    pg = [(CX+s*x, y) for x, y in ((146, 206), (152, 192), (170, 186), (186, 192), (184, 206), (168, 212), (152, 208))]; siec(Z, 'z-splot-podpotyliczny', [pg, [pg[1], (CX+s*166, 199), pg[4]], [pg[5], (CX+s*168, 199), pg[2]]], 2.2, z=6, tlo=True, seed=3, luz=.8, **W)
    wew = min(pr, key=lambda c: abs(Z.punkt(c, .5)[0]-CX))
    krz = []; ujs = []; grs = []
    for i, y in list(enumerate(sr))[::-1]:         # żż. międzykręgowe przed nerwem rdzeniowym, uchodzą jako gg. rdzeniowe do ż. kręgowej
        cel = min((c for c in wew['c'] if abs(c[0]-CX) > 90), key=lambda c: abs(c[1]-y-10)); xk = abs(cel[0]-CX)-18
        grs.append(V('z-kregowa--gg-rdzeniowe', [(CX+s*xk, y+5), (CX+s*(xk+10), y+8), cel], (3.2, 3.4), do=wew, z=6, tlo=True, klin=False, **W))
        krz += [s_(s, [(74, y-5), (90, y-4), (xk-8, y+3), (xk, y+5)]), s_(s, [(78, y+9), (92, y+9), (xk-8, y+7), (xk, y+5)])]; ujs.append((CX+s*xk, y+5))
    q = siec(Z, MK, krz, 2.7, do=grs[0], ujscie=ujs[0], z=6, seed=4, pole=unary_union([box(min(CX+s*84, CX+s*108), y-11, max(CX+s*84, CX+s*108), y+15) for y in sr]), **W)
    for i in range(6): mk[s, i] = q
szcz = []
for i, y in enumerate(CY):                          # poprzeczne, siatkowate połączenia za trzonem
    a, d = (-7, 8) if i % 2 else (-9, 6)
    szcz += [([(CX-66, y+a), (CX-34, y+a-5), (CX+2, y+a+1), (CX+36, y+a-4), (CX+66, y+a)], 2.4), ([(CX-66, y+d), (CX-30, y+d+4), (CX+6, y+d-1), (CX+34, y+d+4), (CX+66, y+d+1)], 2.1),
             ([(CX-22, y+a-3), (CX-14, y), (CX-20, y+d+3)], 1.8)]
wien = [([(CX-70, 214), (CX-60, 196), (CX-34, 184), (CX, 180), (CX+34, 184), (CX+60, 196), (CX+70, 214)], 3.)]                        # wieniec otworu wielkiego
siec(Z, SW, pasmo(1, CX, 72, 206, 800, sr, seed=2)+pasmo(-1, CX, 72, 206, 800, sr, seed=5)+szcz+wien, 2.6, do=mk[1, 5], ujscie=(CX+76, sr[5]-2), z=6, seed=3, zmien=.15, pole=unary_union([box(CX-82, 182, CX-60, 804), box(CX+60, 182, CX+82, 804)]), **W)
Z.splot('z-splot-podstawny', [(CX-42, 26), (CX, 22), (CX+42, 26), (CX+40, 80), (CX+32, 130), (CX+40, 178), (CX, 184), (CX-40, 178), (CX-32, 130), (CX-40, 80)], 2., 31, z=5, tlo=True, seed=4, **W)
# ż. rdzeniowa zewnętrzna przednia i żż. korzeniowe
va = V(RD, [(CX+9, 196), (CX+8, 270), (CX+10, 350), (CX+8, 440), (CX+9, 530), (CX+13, 590), (CX+8, 660), (CX+9, 730), (CX+8, 802)], [2.8, 3.2, 3.4, 3.4, 3.4, 3.4, 3.4, 3.2, 3], z=4, kret=.8, koniec='przeciety', **W)
for s, i in ((-1, 0), (1, 1), (-1, 2), (1, 3), (-1, 4), (1, 5)):
    y = sr[i]; V(RD, s_(s, [(8*s, y-36), (30, y-27), (52, y-16), (72, y-6), (86, y-3)]), (1.9, 2.4), koniec='laczy', zp=va, z=4, kret=.5, seed=i, **W)
# ---- odcinek piersiowy: żyła nad tętnicą, pod nią nerw
mt = {}; gg = {}
for s in (1, -1):
    idm = 'z-miedzyzebrowe-tylne-lewe' if s > 0 else 'z-miedzyzebrowe-tylne'
    for i, y in enumerate(TY):
        t = V(idm, s_(s, ([(244, 31)] if i < 2 else [])+[(204, 6), (162, -13), (126, -24), (98, -31), (77, -20), (62, -5)], y), (4.6, 6.), z=6, tlo=True, poczatek='przeciety', koniec='przeciety', **W)
        if i == 2: continue
        g = V('z-miedzyzebrowe-tylne--gg-grzbietowe', s_(s, [(140, 50), (126, 34), (115, 18), (110, -2), (106, -28)], y), (3.8, 4.8), do=t, z=6, zakryte=[(0, .36)], **W)
        r = V('z-gg-rdzeniowe', s_(s, [(88, 38), (100, 33), (113, 14)], y), (3.6, 4.), do=g, z=6, **W)
        mt[s, i] = siec(Z, MK, [s_(s, [(56, 36), (66, 29), (78, 33), (88, 38)], y), s_(s, [(58, 46), (68, 48), (80, 45), (88, 38)], y), s_(s, [(68, 30), (71, 39), (69, 48)], y)], 2.7, do=r, ujscie=(CX+s*88, y+38), z=6, seed=i+4, **W)
wz = [y+40 for y in TY]; szc = []
for i, y in enumerate(TY):
    szc += [([(CX-48, y-14), (CX-22, y-19), (CX+4, y-13), (CX+26, y-18), (CX+48, y-14)], 2.4), ([(CX-48, y+4), (CX-20, y+8), (CX+8, y+3), (CX+48, y+5)], 2.1), ([(CX-16, y-17), (CX-9, y-6), (CX-14, y+7)], 1.8), ([(CX+18, y-16), (CX+22, y-5), (CX+15, y+4)], 1.8)]
siec(Z, SW, pasmo(1, CX, 53, 862, 1176, wz, 7.5, 7)+pasmo(-1, CX, 53, 862, 1176, wz, 7.5, 8)+szc, 2.6, do=mt[1, 0], ujscie=(CX+58, TY[0]+38), z=6, seed=6, zmien=.15, pole=unary_union([box(CX-63, 856, CX-42, 1180), box(CX+42, 856, CX+63, 1180)]), **W)
v2 = V(RD, [(CX+9, 856), (CX+8, 930), (CX+10, 1010), (CX+8, 1090), (CX+9, 1160)], (3.2, 3.2), z=4, kret=.8, koniec='laczy', **W)
for s, i in ((-1, 0), (1, 1)): V(RD, s_(s, [(8*s, TY[i]+6), (26, TY[i]+16), (44, TY[i]+27), (64, TY[i]+31)]), (1.8, 2.3), do=mt[s, i], zp=v2, z=4, kret=.4, **W)

# ================= OD TYŁU (łuki zdjęte): parzyste żż. rdzeniowe zewnętrzne tylne, żż. korzeniowe, boczne pasma splotu wewnętrznego
W = dict(w='tyl'); f = lambda s, q: s_(s, q, 0, TX); kt = unary_union(K['kt']); tyl = {}
for s in (1, -1):
    for i, y in enumerate((208, 318, 428)):
        t = V(MK, f(s, [(86, y-8), (104, y-5), (128, y+1), (152, y+9)]), (3., 4.2), z=6, koniec='przeciety', **W); tyl[s, i] = t
    siec(Z, SW, pasmo(s, TX, 86, 92, 540, (204, 314, 424), 8, 11+s), 2.4, do=tyl[s, 1], ujscie=(TX+s*88, 312), z=6, seed=8, zmien=.15, pole=box(TX+s*86-13, 86, TX+s*86+13, 546), **W)
    vt = V(RD, f(s, [(24, 176), (25, 240), (23, 310), (26, 390), (24, 470), (25, 548)]), (2.8, 3.2), z=6, kret=1., seed=s+7, koniec='laczy', **W)
    for i, y in enumerate((208, 318, 428)):
        if (i+(s > 0)) % 2: V(RD, f(s, [(25, y-38), (42, y-29), (62, y-16), (92, y-6)]), (1.9, 2.6), do=tyl[s, i], zp=vt, z=6, kret=.4, seed=i, **W)
    tyl[s] = vt
for y, d in ((262, 9), (372, -8), (482, 9)): V(RD, [(TX-24, y), (TX-6, y+d), (TX+24, y+2)], (1.7, 1.7), do=tyl[1], zp=tyl[-1], z=6, **W)

# ================= PRZEKRÓJ PIERSIOWY (od dołu; strona lewa po prawej)
W = dict(w='przekroj'); f = lambda q: [(PX+a, b) for a, b in q]; fs = lambda s, q: [(PX+s*a, b) for a, b in q]
np_ = Z.kropka('z-nieparzysta', PX-42, 700, 15, z=7, tlo=True, u='v', **W); nk = Z.kropka('z-nieparzysta-krotka', PX+100, 737, 10.5, z=7, tlo=True, u='v', **W)
tL = V('z-miedzyzebrowe-tylne-lewe', f([(212, 908), (190, 888), (168, 860), (153, 838), (153, 798), (143, 762), (120, 741), (102, 737)]), (5.6, 7.2), z=6, tlo=True, poczatek='przeciety', koniec='laczy', **W)
tP = V('z-miedzyzebrowe-tylne', f([(-178, 896), (-162, 872), (-149, 848), (-152, 804), (-130, 744), (-88, 716), (-44, 701)]), (5.4, 7.2), z=6, tlo=True, poczatek='przeciety', koniec='laczy', **W)
gg_ = 'z-miedzyzebrowe-tylne--gg-grzbietowe'
g = V(gg_, f([(114, 1010), (124, 974), (134, 938), (138, 900), (152, 846)]), [5.4, 5.6, 5.8, 6, 6.2], do=tL, z=6, pod=K['luk'], poczatek='laczy', **W)
g1 = V(gg_, f([(16, 1166), (24, 1148), (48, 1136), (74, 1102), (80, 1060), (90, 1030), (114, 1011)]), (2., 4.6), do=g, z=6, klin=False, kret=.4, **W)
g2 = V(gg_, f([(138, 1156), (132, 1126), (148, 1088), (150, 1050), (138, 1026), (114, 1011)]), (2., 4.4), do=g, z=6, klin=False, kret=.4, seed=4, **W)
Z.galazki(g1, 3, 15, .15, .85, seed=2); Z.galazki(g2, 3, 15, .15, .85, seed=3)
gP = V(gg_, fs(-1, [(150, 930), (142, 900), (151, 848)]), (4.6, 5.6), do=tP, z=6, poczatek='laczy', **W)
gr = V('z-gg-rdzeniowe', f([(104, 903), (118, 898), (139, 890)]), (4.4, 4.8), do=g, z=6, poczatek='laczy', **W); grP = V('z-gg-rdzeniowe', fs(-1, [(104, 903), (120, 898), (143, 893)]), (4.4, 4.8), do=gP, z=6, poczatek='laczy', **W)
mi = {}
for s, d in ((1, gr), (-1, grP)):
    mi[s] = siec(Z, MK, [fs(s, [(52, 902), (70, 899), (88, 899), (104, 903)]), fs(s, [(56, 913), (72, 911), (90, 908), (104, 903)]), fs(s, [(74, 899), (78, 905), (76, 911)])], 3.4, do=d, ujscie=fs(s, [(104, 903)])[0], z=6, seed=5, **W)
# splot wewnętrzny: silniejszy przedni za trzonem, cieńszy tylny przed łukiem, po bokach pierścień żylny
wp = [([(PX-54, 903), (PX-44, 893), (PX-30, 888), (PX-14, 882), (PX, 880), (PX+14, 882), (PX+30, 888), (PX+44, 893), (PX+54, 903)], 4.)]
wp += [(fs(s, [(26, 889), (36, 897), (50, 906)]), 4.2) for s in (1, -1)]+[(fs(s, [(12, 883), (20, 891), (30, 888)]), 3.) for s in (1, -1)]
wp += [(fs(s, [(54, 903), (59, 920), (58, 940), (50, 959), (36, 972), (20, 979)]), 3.) for s in (1, -1)]+[([(PX-22, 979), (PX-8, 984), (PX+8, 983), (PX+22, 979)], 2.4)]+[(fs(s, [(44, 966), (32, 980), (18, 986), (10, 984)]), 2.3) for s in (1, -1)]
sw = siec(Z, SW, wp, 3.4, do=mi[1], ujscie=(PX+53, 902), z=6, seed=2, zmien=.08, **W)
# żż. trzonów: promienisto z obwodu trzonu do środka jego tylnej powierzchni; do przodu łączą się ze splotem zewnętrznym
TZ = 'z-trzonow-kregow'
for s in (1, -1):
    b = V(TZ, fs(s, [(100, 792), (76, 806), (50, 826), (28, 846), (12, 864), (4, 879)]), (2.6, 6.4), do=sw, z=6, kret=.6, seed=s+3, **W)
    b2 = V(TZ, fs(s, [(58, 748), (48, 776), (38, 806), (30, 842)]), (2.4, 4.6), do=b, z=6, kret=.6, seed=s+5, **W)
    V(TZ, fs(s, [(106, 834), (82, 838), (56, 836), (38, 838)]), (2., 3.6), do=b, z=6, kret=.6, **W); V(TZ, fs(s, [(86, 764), (70, 784), (44, 790)]), (1.8, 3.), do=b2, z=6, kret=.5, **W); V(TZ, fs(s, [(24, 752), (30, 776), (42, 794)]), (1.8, 2.8), do=b2, z=6, kret=.5, **W)
    V(TZ, fs(s, [(84, 868), (64, 858), (44, 834)]), (1.7, 2.8), do=b, z=6, kret=.5, **W)
b0 = V(TZ, f([(2, 732), (-3, 764), (3, 800), (-2, 838), (0, 879)]), (2.6, 5.4), do=sw, z=6, kret=.8, **W)
V(TZ, f([(-20, 790), (-12, 812), (-1, 826)]), (1.6, 2.6), do=b0, z=6, **W)
# splot zewnętrzny przedni (słabszy) na trzonie, tylny (silniejszy) na łuku i wyrostkach
SZ = 'z-sploty-kregowe-zewnetrzne'
kon = [(PX+a, b) for a, b in [(-128, 852), (-131, 812), (-114, 758), (-62, 727), (0, 720), (62, 727), (114, 758), (131, 812), (128, 852)]]; zp1 = krzywa(kon, 3.); L_ = []
for t, d in ((.10, .07), (.27, .06), (.40, .05), (.56, .06), (.70, .07), (.86, .06)):       # oczka na powierzchni trzonu
    a, e, q = (zp1[int(u*(len(zp1)-1))] for u in (t, t+d, t+d/2)); L_.append(([a, (q[0]+(PX-q[0])*.10, q[1]+(812-q[1])*.13), e], 2.))
siec(Z, SZ, [(kon, 2.7)]+L_, 2.5, do=tL, ujscie=(PX+128, 748), z=5, seed=4, luz=1.6, zmien=.12, **W)
def zt(s): return [(fs(s, [(12, 1140), (15, 1108), (14, 1070), (20, 1037), (42, 1016), (72, 1007), (104, 1008), (142, 1015)]), 2.9), (fs(s, [(15, 1112), (28, 1094), (29, 1064), (21, 1036)]), 2.2), (fs(s, [(28, 1064), (44, 1040), (66, 1027), (74, 1007)]), 2.2), (fs(s, [(66, 1027), (90, 1024), (106, 1009)]), 2.2)]
sz = siec(Z, SZ, zt(1)+[([(PX+10, 1138), (PX+2, 1144), (PX-10, 1138)], 2.6)], 3., do=g1, ujscie=(PX+90, 1026), z=6, seed=6, luz=1.4, zmien=.12, **W)
siec(Z, SZ, zt(-1), 3., z=6, seed=7, luz=1.4, zmien=.12, **W)
for s in (1, -1): V(SW, fs(s, [(22, 1030), (16, 1008), (15, 992), (17, 980)]), (2.2, 2.4), z=6, poczatek='laczy', koniec='laczy', zakryte=[(.12, .72)], **W)            # przez szczeliny więzadeł żółtych
# żż. rdzeniowe w oponie miękkiej i korzeniowe
Z.kropka(RD, PX-9, 901, 3.8, z=7, u='v', **W)
for s in (1, -1): Z.kropka(RD, PX+s*21, 959, 3.4, z=7, u='v', **W)
V(RD, f([(-10, 901), (-24, 896), (-40, 899), (-53, 905)]), (1.8, 2.2), do=mi[-1], z=6, **W); V(RD, f([(22, 960), (38, 955), (48, 938), (50, 920), (57, 909)]), (1.8, 2.2), do=mi[1], z=6, **W)

# ================= PODPISY
p = Z.podpis; I = 'przod'; X = 88
p(SW, X, 520, 'p', (CX-72, 505), w=I); p('z-kregowa', X, 412, 'p', (CX-143, 372), w=I); p(MK, 500, 548, 'l', (CX+92, sr[3]-3), w=I); p('z-kregowa--gg-rdzeniowe', 500, 470, 'l', (CX+108, sr[2]+7), 2, w=I); p(RD, X, 640, 'p', (CX+9, 622), w=I)
p('z-splot-podpotyliczny', 500, 215, 'l', (CX+186, 200), 2, w=I); p('z-splot-podstawny', 430, 40, 'l', (CX+34, 60), 2, w=I); p('z-miedzyzebrowe-tylne', 40, 880, 'p', (CX-130, TY[0]-22), w=I); p('z-gg-rdzeniowe', 40, 948, 'p', (CX-102, TY[0]+32), w=I); p(gg_, 40, 1090, 'p', (CX-111, TY[1]+4), w=I)
p('z-miedzyzebrowe-tylne-lewe', 566, 880, 'l', (CX+160, TY[0]-14), 2, w=I)
I = 'tyl'; p(RD, 966, 500, 'l', (TX+25, 500), w=I); p(MK, 966, 385, 'l', (TX+130, 429), w=I); p(SW, 966, 150, 'l', (TX+86, 150), w=I)
I = 'przekroj'; p(SZ, 628, 776, 'p', (PX-129, 800), w=I); p(TZ, 984, 776, 'l', (PX+66, 815), w=I); p('z-miedzyzebrowe-tylne-lewe', 1000, 880, 'l', (PX+190, 888), 2, w=I); p(gg_, 1000, 985, 'l', (PX+136, 928), w=I)
p(SW, 612, 1010, 'p', (PX-52, 955), w=I); p('z-nieparzysta', 716, 655, 'p', (PX-42, 700), w=I); p('z-nieparzysta-krotka', 940, 690, 'l', (PX+100, 737), w=I); p(MK, 604, 900, 'p', (PX-88, 899), w=I); p('z-gg-rdzeniowe', 1000, 930, 'l', (PX+122, 897), 2, w=I); p(RD, 640, 960, 'p', (PX-21, 959), 2, w=I)
p(SZ, 690, 1085, 'p', (PX-13, 1076), 2, w=I)
n = Z.napis_tla
n('splot przedni', 628, 822, 'p', (PX-129, 822)); n('splot tylny', 690, 1112, 'p', (PX-14, 1106)); n('splot przedni', 690, 868, 'p', (PX-26, 888)); n('splot tylny', 850, 1000, 'l', (PX+16, 984))
Z.przejscie('zatoki', 'z-splot-podstawny', CX, 14, 'g', 'Zatoki opony'); Z.przejscie('szyja', 'z-kregowa', CX+150, 838, 'd', 'Szyja'); Z.przejscie('nieparzyste', 'z-nieparzysta', 600, 700, 'g', 'Żyły nieparzyste')
zapisz_gladko(Z, 'rdzen.zyly', bez_l=lambda n: (n.get('pl') and not (n['id'] == SW and n['w'] == 'przekroj')) or n.get('t'))
