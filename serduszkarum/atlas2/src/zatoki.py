"""Tablica „zatoki”: zatoki opony twardej. Ujęcia: podstawa czaszki od góry, sierp i namiot z boku, śródkoście, przekrój zatoki jamistej."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z1_wspolne import *
import _T2_wspolne as T2
from _T2_wspolne import Uklad, hd, HD
from atlaslib import _smo, _hex
H = 1240
SUCHO = '--naczynia' in sys.argv
K = {}
odb = lambda pts: [(-x, y)+tuple(r) for x, y, *r in pts]
# ------------------------------------------------------------ 1. podstawa od góry (mm; środek siodła = 0,0; przód: y < 0; lewa strona ciała: x < 0)
B = Uklad(3.86, -500/3.86, -(34/3.86+78))                      # x=500 w linii pośrodkowej
ZEW = [(0, -78.5), (21, -77), (42, -68), (57, -51), (66, -28), (71.5, -4), (75, 20), (75.5, 46), (69.5, 73), (53.5, 95), (29, 108.5), (0, 112)]
WEW = [(0, -66.5), (18, -68), (36.5, -60), (50, -44.5), (59, -25), (65, -3), (68.5, 20), (69, 45), (63, 68), (48, 87), (25, 99), (0, 100.5)]
def cale(p): return p+odb(p[1:-1])[::-1]
SKRZ = [(10.5, -7), (13, -10.5), (19, -13), (31, -18), (43, -22), (53, -24.5), (60.5, -23.5)]             # tylny brzeg skrzydła mniejszego
GRZB = [(9, 12.5), (13, 13), (24, 21), (38, 32), (52, 42.5), (64.5, 50)]                                    # górna krawędź części skalistej
OTWW = [(0, 33), (9, 35.5), (14.2, 43), (15, 52), (11.5, 62), (5, 68), (0, 69)]                          # otwór wielki
POPR = [(0, 91), (12, 91), (30, 86), (46, 76), (58, 63), (64, 50.5)]                                    # zatoka poprzeczna
ESOW = [(64, 50.5), (59, 45), (51, 47), (44, 50.5), (36, 48), (30, 41.5), (26, 37)]                   # esowata
WCIECIE = [(10.5, -7), (14, 2), (19, 14), (23.5, 27), (25, 41), (22.5, 53), (17.5, 63)]                   # brzeg wolny namiotu
g_ = lambda pts: B.g(ksztalt(pts, 1.))

def podstawa(P):
    zew, wew = g_(cale(ZEW)), g_(cale(WEW)); K['zew'], K['wew'], K['ow'] = zew, wew, g_(cale(OTWW))
    K['kosc'] = zew.difference(wew.buffer(-4))
    if P.sucho: return
    # przecięte sklepienie: blaszka zewnętrzna, śródkoście, blaszka wewnętrzna
    P.bryla(zew, 'kosc', r=9, faktura=.2, cien=(9, 14, 15, .30))
    sr = zew.buffer(-6.5).difference(wew.buffer(5.5))
    P.bryla(sr, ('#8d5b3e', '#d9a783', '#f3d6b8', '#7a4a30'), r=5, faktura=1.5, ziarno=4.5, kontur=.9, plamy=1.4)
    rnd = random.Random(3); q = [p for p in krzywa(cale(ZEW), 2.1, True)]
    for i, p in enumerate(q):                                     # jamki śródkościa
        for _ in range(2):
            a = rnd.uniform(.42, .60); c = B((p[0]*(1-a)+p[0]*.915*a, (p[1]-15)*(1-a)+(p[1]-15)*.915*a+15)); c = (c[0]+rnd.uniform(-3, 3), c[1]+rnd.uniform(-3, 3))
            if sr.buffer(-1.5).contains(Point(c)): P.dolek(affinity.scale(Point(c).buffer(1, 7), rnd.uniform(.9, 2.2), rnd.uniform(.9, 2.)), .55, 1.2, '#6d3526')
    # ---- rzeźba dna
    T = Teren(-80, -84, 80, 118); X, Y = T.X, T.Y; AX = np.abs(X); e = np.exp
    wk = krzywa(cale(WEW), 1.5, True); dw = T.odl(wk, True)
    def ob(l): return np.minimum(T.odl(krzywa(l, 1.5)), T.odl(krzywa(odb(l), 1.5)))
    ds, dg = ob(SKRZ), ob(GRZB)
    sciana = -34+52*e(-dw/9.)
    # dół przedni
    zp = 3+6.5*e(-((AX-26)/14.)**2-((Y+41)/19.)**2)+3*e(-((AX-42)/9.)**2-((Y+34)/10.)**2)-9*e(-(AX/5.5)**2)*_smo(-Y, 20, 27)*(1-_smo(-Y, 52, 58))
    zp = zp+12*e(-(AX/1.5)**2)*_smo(-Y, 36, 42)*(1-_smo(-Y, 52, 60))+6*e(-(AX/1.1)**2)*_smo(-Y, 52, 58)
    zp = zp+P._szum(X.shape, 15)*.75*_smo(AX, 8, 16)                                                # wyciski zakrętów
    zp = smax(5, zp, sciana)+3.2*e(-ds/2.6)
    # dół środkowy
    dm = T.odl([(11, -12), (11.5, 0), (12.5, 13)]); dm = np.minimum(dm, T.odl([(-11, -12), (-11.5, 0), (-12.5, 13)]))
    zs = smax(4, -21+0*X, -30+33*e(-ds/3.2), -31+37*e(-dg/12.), -28+27*e(-np.clip(AX-12, 0, 99)/5.5), sciana+4)
    zs = zs+P._szum(X.shape, 13)*.45
    # dół tylny
    df = T.odl(krzywa(cale(OTWW), 1.5, True)); dt = ob(POPR)
    zt = smax(5, -46+0*X, -48+52*e(-dg/6.5), -47+34*e(-np.clip(-(Y-33), -99, 99)/9.) if False else -46+0*X, -45+46*e(-dt/11.), -40+58*e(-dw/8.))
    stok = -2-1.12*np.clip(Y-9, 0, 99)*.95                                                                         # stok kości klinowej i potylicznej
    zt = smax(4, zt, np.where(Y < 40, stok-18*_smo(AX, 9, 17), -99))
    zt = smax(3, zt, -47+17*e(-(AX/2.2)**2)*_smo(Y, 70, 78)+9*e(-(AX/9)**2)*_smo(Y, 78, 91))                         # grzebień potyliczny wewnętrzny
    zt = zt+4*e(-(df/2.6)**2)-3.4*e(-(dt/3.6)**2)                                                         # brzeg otworu wielkiego, bruzda zatoki poprzecznej
    de = ob(ESOW); zt = zt-7*e(-(de/3.6)**2)
    # trzon kości klinowej z siodłem
    zk = 1.5-9*e(-(AX/7.)**4-((Y-2)/6.5)**4)+5*e(-((Y-10.5)/1.7)**2-(AX/9.5)**6)+1.5*e(-((Y+6.5)/1.6)**2-(AX/8)**6)
    for x in (-10.5, 10.5): zk = zk+5*e(-((X-x)/2.3)**2-((Y+7)/3.)**2)+3*e(-((X-x*.85)/2.)**2-((Y-10.5)/2.)**2)
    # obszary
    A_ = [(0, -90), (90, -90), (90, -21)]+SKRZ[::-1]+[(0, -7)]
    mp = T.maska(A_+odb(A_)[::-1], .5)
    S_ = SKRZ+[(90, -21), (90, 55)]+GRZB[::-1][:-1]+[(12, 4)]
    ms = np.maximum(T.maska(S_, .5), T.maska(odb(S_), .5))
    mk = T.maska([(-11.5, -9), (11.5, -9), (12, 0), (13, 13), (-13, 13), (-12, 0)], .8)
    h = zt*(1-mp)*(1-ms)+zp*mp+zs*ms; h = h*(1-mk)+zk*mk
    h = rozmyj(h.astype(np.float32), .35/T.d)
    glebia = -np.clip((-h-6)/40., 0, 1)*.27
    K['h'], K['T'] = h, T
    T.maluj(P, wew, B, h*.42, ('#8a6c4a', '#e2d1ad', '#fffaec', '#6f5636'), glebia=glebia, faktura=.16, ziarno=7)
    P.cien(zew.difference(wew), 7, 10, 9, .34, w=wew)
    linia = lambda pts, kol='#7a5c38', w=1.3, o=.5: [P.kreska(B.l(q), kol, w, o) for q in (pts, odb(pts))]
    linia(SKRZ, '#7a5c38', 1.5, .5); linia(GRZB[1:], '#fff8e6', 1.6, .55)
    # szwy i drobne krawędzie
    linia([(7.5, -50), (7.5, -38), (7, -26)], w=1., o=.45); linia([(52, -20), (43, -8), (33, 4), (27, 12)], w=.9, o=.28)
    # blaszka sitowa
    rnd = random.Random(9)
    for x in (-1, 1):
        for i in range(17):
            c = B((x*(1.9+1.35*(i % 3)+rnd.uniform(-.3, .3)), -51+i*1.45+rnd.uniform(-.3, .3))); P.dolek(Point(c).buffer(1.5, 8), .75, 1., '#4b2f1d')
    # otwory
    def otw(x, y, a, b, kat=0, moc=.85, strony=(-1, 1), kol='#3d2618'):
        for zn in strony:
            g = affinity.rotate(affinity.scale(Point(B((zn*x, y))).buffer(1, 20), a*B.s, b*B.s), zn*kat, origin='center')
            P.plama(g.buffer(1.6), '#fff3d8', .28, 1.); P.plama(g, kol, moc, .6); P.dolek(g, .6, 2.)
    L_ = (-1,)                                                  # dół środkowy prawej strony pokrywa opona – otwory widać tylko po lewej
    otw(18, -6.5, 1.5, 1.2, moc=.8, strony=L_); otw(22.5, 7.5, 3.2, 2., 40, strony=L_); otw(29, 13.5, 1.3, 1.2, strony=L_); otw(12.3, 13.6, 2.3, 3., 20, .7)       # okrągły, owalny, kolcowy, poszarpany
    otw(23.8, 28, 2.7, 1.5, 38); otw(26.5, 37.5, 5.2, 3., 40, .8); otw(13.6, 38.6, 1.9, 1.3, 50, .75); otw(20, 47.5, 1.6, 1.2, 30, .7)      # słuchowy wewn., szyjny, podjęzykowy, kłykciowy
    fm = K['ow']
    for x in (-1,):                                                   # n. żuchwowy w otworze owalnym
        P.bryla(affinity.rotate(affinity.scale(Point(B((x*22.5, 7.5))).buffer(1, 20), 9.5, 6.2), x*40), ('#a88a3a', '#efdc98', '#fff7d2', '#75602a'), r=7, kontur=1.1, cien=(1, 2, 2, .3))
    P.plama(fm.buffer(2), '#fff6e2', .5, 1.5); P.plama(fm, '#3a2a20', .93, .5); P.dolek(fm, .8, 5)

def nerwy(P):
    NE = ('#a88a3a', '#efdc98', '#fff7d2', '#75602a')
    def n(pts, r, **k):
        for q in (pts, odb(pts)): P.bryla(B.g(szereg(q, r, .6)), k.get('pal', NE), r=2.2*max(r if isinstance(r, list) else [r]), kontur=1., cien=(2.5, 4, 3.5, .34))
    if P.sucho: return
    # rdzeń przedłużony w otworze wielkim
    rd = B.g(affinity.scale(Point(0, 49).buffer(1, 40), 9.2, 7.4)); P.bryla(rd, OPONA, r=8, kontur=1.4, cien=(3, 5, 5, .4)); P.bryla(rd.buffer(-5), PIEN, r=12, wyp=.6)
    for x in (-1, 1):
        P.plama(B.g(affinity.rotate(affinity.scale(Point(x*3.4, 50.5).buffer(1, 16), 1.5, 2.8), x*-35)), '#b9958a', .55, 1.4)
    P.kreska(B.l([(0, 42.4), (0, 46.5)]), '#6d5138', 1.6, .7)
    P.bryla(B.g(affinity.scale(Point(0, 2.2).buffer(1, 30), 6.6, 5.)), ('#93564b', '#d99f8b', '#f6d5c3', '#6b3a31'), r=12, cien=(2, 3, 4, .4)); P.dolek(B.g(Point(0, 1.4).buffer(1.3)), .8, 1.6, '#6b2f28')
    n([(3.5, -13.5), (6, -9.5), (8.2, -7.6)], [2.4, 2.3, 2.2]); P.bryla(B.g(szereg([(-3.8, -13), (0, -14.2), (3.8, -13)], [2.4, 2.7, 2.4], .6)), NE, r=6, kontur=1.)

def namiot(P):
    """Prawa połowa namiotu móżdżku (strona ciała prawa = prawa strona rysunku)."""
    pts = krzywa(WCIECIE, 1.)+krzywa(POPR, 1.)[0:0]
    g = Polygon(krzywa(WCIECIE, 1.)+[(11, 91)]+krzywa(POPR, 1.)[14:]+krzywa(GRZB[::-1], 1.)[:-3]).buffer(0)
    g = B.g(g); K['namiot'] = g
    if P.sucho: return
    rnd = random.Random(4); wl = []
    for i in range(170):
        a = rnd.random(); b = rnd.random(); c0 = krzywa(POPR, 1.); c1 = krzywa(WCIECIE, 1.)
        p, q = c0[int(a*(len(c0)-1))], c1[int((1-a)*(len(c1)-1)*.75+.25*len(c1))-1]
        t0 = rnd.uniform(0, .6); t1 = t0+rnd.uniform(.2, .4); wl.append(B.l([(p[0]+(q[0]-p[0])*t, p[1]+(q[1]-p[1])*t+2*math.sin(t*3)) for t in (t0, (t0+t1)/2, t1)]))
    P.bryla(g, ('#a8968a', '#ece0d2', '#fffaf0', '#86705f'), r=34, wyp=.55, wlokna=wl, w_moc=.95, kontur=1.4, cien=(-5, 8, 9, .45), plamy=.8)
    P.kreska(B.l(WCIECIE), '#fffdf8', 3.2, .8); P.kreska(B.l([(17.8, 62.5), (14.5, 76), (11, 90.5)]), '#86705f', 2.4, .6)

# ------------------------------------------------------------ 2. sierp i namiot z lewej strony (mm jak w _T2_wspolne: otwór słuchowy = 0,0; nos w lewo)
C = Uklad(2.3, -115.8, -478.)
c_ = lambda pts, k=1.: C.g(ksztalt(hd(*pts), k))
cl = lambda pts: C.l(hd(*pts))
MOZDZEK = [(22, -26), (28, -35), (38, -39), (50, -33.5), (62, -23.5), (72, -14.5), (77, -7), (72, 4), (50, 8), (30, 4), (20, -8)]
SR_ = ('#8d5b3e', '#d9a783', '#f3d6b8', '#7a4a30')
OK_DOL = [(-96, -41), (-84, -41), (-70, -38), (-58, -30), (-50, -17), (-38, -6), (-22, -4.5), (-6, -7), (8, -9.5), (20, -5), (30, 1), (44, 4), (60, 3), (74, -1), (90, -9)]   # dolny brzeg okna w lewej kości
WOLNY = [(-82, -33), (-73, -47), (-56, -63), (-32, -74), (-4, -77), (20, -69), (35, -56), (41.5, -44)]                    # wolny brzeg sierpa
PROSTA = [(41.5, -44), (52, -34.5), (64, -24), (76, -14)]
def obwod(a, b, gl, n=26):
    """Punkty sklepienia od kąta a do b (stopnie, 0 = tył, 90 = szczyt) w głębokości gl mm od powierzchni kości."""
    g = Polygon(krzywa(T2.PUSZKA, 1., True)).buffer(-gl); out = []
    for i in range(n+1):
        t = math.radians(a+(b-a)*i/n); q = LineString([(-6, -36), (-6+300*math.cos(t), -36-300*math.sin(t))]).intersection(g)
        q = list(q.geoms)[-1] if hasattr(q, 'geoms') else q
        out.append(q.coords[-1])
    return out

def sierp(P):
    T2.czaszka(P, C); T2.zeby(P, C, dolne=False)
    p0 = ksztalt(T2.PUSZKA, 1.); ok = Polygon(krzywa(OK_DOL, 1.)+[(130, -10), (130, -160), (-130, -160), (-130, -41)]).buffer(0)
    t = lambda g: C.g(Polygon(hd(*g.exterior.coords)))
    okno = p0.intersection(ok); wn = p0.buffer(-6.2).intersection(ok); K['okno2'] = t(okno)
    W = t(p0.buffer(-6.2).intersection(ok.buffer(-3.2))); K['W2'] = W; K['mozdzek'] = c_(MOZDZEK).intersection(W); wew = obwod(-14, 171, 5.4, 40)
    sg = C.g(Polygon(hd(*(krzywa(wew, 1.)+krzywa(WOLNY, 1.)+krzywa(PROSTA, 1.)[1:]))).buffer(0)).intersection(W.buffer(1.5)); K['sierp'] = sg
    if P.sucho: return
    P.bryla(t(okno), 'kosc', r=5, kontur=1.2, cien=None)
    P.bryla(t(p0.buffer(-1.8).intersection(ok.buffer(-1.6)).difference(p0.buffer(-4.6).intersection(ok.buffer(-4)))), SR_, r=3, faktura=1.4, ziarno=3.4, kontur=.7, plamy=1.2)
    # wnętrze prawej połowy czaszki (daleko, w cieniu)
    P.bryla(W, ('#5f4630', '#a98d68', '#d8c29c', '#4b3522'), r=60, wyp=.8, faktura=.9, ziarno=16, kontur=1.4, plamy=2)
    P.plama(W, '#6b4a30', .12, 0); P.cien(t(okno).difference(W), 5, 8, 8, .5, w=W)
    # prawe skrzydło mniejsze i dół środkowy widziane pod sierpem
    P.kreska(cl([(-56, -44), (-46, -36), (-36, -28), (-28, -24)]), '#4b3522', 2.4, .55); P.kreska(cl([(-56, -45.2), (-46, -37.4), (-36, -29.4)]), '#ead7b0', 1.6, .5)
    # sierp mózgu
    rnd = random.Random(8); wl = []; w1, w2 = krzywa(wew, 1.), (krzywa(WOLNY, 1.)+krzywa(PROSTA, 1.))[::-1]
    for i in range(190):
        a = rnd.random(); p, q = w1[int(a*(len(w1)-1))], w2[int(min(.999, max(0, a*1.02))*(len(w2)-1))]; t0 = rnd.uniform(0, .7); t1 = t0+rnd.uniform(.15, .4)
        wl.append(cl([(p[0]+(q[0]-p[0])*u+4*math.sin(u*2.6), p[1]+(q[1]-p[1])*u) for u in (t0, (t0+t1)/2, t1)]))
    P.bryla(sg, ('#a8968a', '#ece0d2', '#fffaf0', '#86705f'), r=26, wyp=.5, wlokna=wl, w_moc=.8, kontur=1.3, cien=(6, 9, 9, .5), plamy=.8)
    P.kreska(cl([(-75.5, -43)]+WOLNY[2:]), '#fffdf8', 2.6, .8)
    dol_czaszki(P, W)

def dol_czaszki(P, W):
    b = lambda pts, pal='kosc', r=8, **k: P.bryla(c_(pts).intersection(W), pal, r=r, **dict(dict(faktura=.3, ziarno=7, plamy=1, cien=(3, 4, 5, .35)), **k))
    # śródmózgowie przecięte, pień
    b([(2, -8), (3, -26), (9, -33), (20, -34), (27, -28), (28, -10)], PIEN, 14, faktura=.1)
    b([(3.5, -29.5), (9, -34), (20, -35), (26.5, -30), (22, -26.5), (10, -26)], ISTOTA_B, 5, faktura=.1); b([(9.5, -31), (15, -32.6), (21, -31), (18, -28.6), (12, -28.6)], ISTOTA_S, 3, faktura=.1, cien=None, kontur=.6)
    # móżdżek od góry i z boku
    g = K['mozdzek']
    ln = [krzywa(cl([(18, -28+j*2.05), (34, -36+j*2.35), (52, -29+j*2.25), (70, -13+j*1.75), (82, 0+j*1.4)]), 2.) for j in range(-1, 20)]
    zakreciki(P, g, ln, r=26, wyp=.75, wys=1.5, glebokie=5, sz=1.3, cien=(3, 5, 6, .4))
    # dół przedni i skrzydło mniejsze
    b([(-97, -44), (-86, -40.5), (-72, -41), (-58, -42.5), (-49, -39.5), (-41, -31), (-35, -23.5), (-40, -21), (-52, -26), (-64, -30), (-80, -36), (-97, -38)], 'kosc', 7)
    # dół środkowy lewy
    b([(-52, -28), (-41, -24), (-33, -20), (-24, -14), (-10, -12), (6, -12), (20, -8), (24, 0), (-6, 4), (-30, 4), (-48, -8), (-56, -20)], ('#7b5e3e', '#cdb68d', '#f0e2c2', '#6f5636'), 16, wyp=.7)
    b([(-49, -39.5), (-43, -34), (-35, -24.5), (-34, -21.5), (-38, -21), (-45, -25), (-53, -28.5), (-56, -33)], 'kosc', 4)
    # siodło
    b([(-37, -23.5), (-33, -25), (-31, -21), (-27, -17.5), (-20, -17.5), (-17, -23), (-14.5, -23), (-12, -14), (-20, -9), (-32, -11), (-38, -18)], 'kosc', 5)
    # część skalista
    b([(-13, -14), (-6, -17.5), (6, -20.5), (15, -19), (24, -13.5), (30, -8), (33, 0), (24, 5), (6, 0), (-6, -6)], 'kosc', 8, faktura=.4)

# ------------------------------------------------------------ 3. śródkoście (ta sama czaszka, zdjęta blaszka zewnętrzna)
D = Uklad(1.6, -523., -667.)
d_ = lambda pts, k=1.: D.g(ksztalt(hd(*pts), k))
dl = lambda pts: D.l(hd(*pts))
DOL3 = [(-110, -47), (-94, -44), (-84, -42), (-74, -44), (-62, -40), (-48, -32), (-28, -25), (-4, -20), (18, -14), (32, -3), (46, 6), (64, 7), (78, 3), (100, -6)]
def srodkoscie(P):
    p0 = ksztalt(T2.PUSZKA, 1.); ok = Polygon(krzywa(DOL3, 1.)+[(130, -6), (130, -160), (-130, -160), (-130, -47)]).buffer(0)
    t = lambda g: D.g(Polygon(hd(*g.exterior.coords)))
    T2.czaszka(P, D); T2.zeby(P, D, dolne=False)
    g = t(p0.buffer(-1.4).intersection(ok)); K['srod'] = g
    if P.sucho: return
    P.bryla(g, ('#93694d', '#dcb594', '#f6e0c8', '#7a5236'), r=50, wyp=.62, faktura=1.15, ziarno=4.2, kontur=1.4, plamy=1.2)
    rnd = random.Random(12); x0, y0, x1, y1 = g.bounds; gi = g.buffer(-3)
    for _ in range(1500):
        c = (rnd.uniform(x0, x1), rnd.uniform(y0, y1))
        if gi.contains(Point(c)): P.plama(affinity.rotate(affinity.scale(Point(c).buffer(1, 6), rnd.uniform(.5, 1.5), rnd.uniform(.4, 1.)), rnd.uniform(0, 180)), '#7c4a33', rnd.uniform(.25, .6), .5)
    # brzeg zdjętej blaszki: schodek
    br = t(p0.intersection(Polygon(krzywa(DOL3, 1.)+[(x, y-2.6) for x, y in krzywa(DOL3, 1.)[::-1]]).buffer(0)))
    P.bryla(br, 'kosc', r=2.6, kontur=1., cien=(2, -5, 4, .30))
    # szwy przeświecają słabo; otwory żył wypustowych
    P.kreska(dl([(-34, -116), (-38, -104), (-43, -90), (-42, -72), (-48, -56), (-50, -40)]), '#7a4a30', 1.3, .34); P.kreska(dl([(62, -91), (58, -74), (48, -56), (44, -36), (34, -18), (30, -6)]), '#7a4a30', 1.3, .34)

# ------------------------------------------------------------ 4. lewa zatoka jamista w przekroju czołowym (mm; 0,0 = środek przepony siodła; od przodu: strona boczna w prawo)
J = Uklad(6.5, -(836/6.5), -(62/6.5))
j_ = lambda pts, k=.4: J.g(ksztalt(pts, k))
JAM = [(8.2, .8), (12, -.6), (17.2, -.4), (18.4, 3), (17.8, 8), (16., 14.), (13.4, 19), (11.4, 17.6), (10.6, 13), (9.8, 9.5), (8.4, 5.5)]
ICA4, VI4 = (12.4, 4.6), (14.9, 8.6)
def przekroj(P):
    K['jam'] = j_(JAM)
    if P.sucho: return
    przed = P.im.copy()
    P.bryla(j_([(-12, 11.2), (0, 11.2), (9.2, 10.5), (10.6, 15), (12.4, 20), (17, 22), (22.5, 23.2), (22, 27.4), (14, 27), (6, 29.6), (-12, 30)]), 'kosc', r=11, faktura=.6, ziarno=4, cien=(4, 6, 8, .28))
    P.bryla(j_([(1, 14.8), (7.4, 14), (9., 18.5), (9.8, 23), (6.2, 26), (1, 26.8), (.6, 20)]), ('#6f3f38', '#c08d80', '#e6c0b2', '#6a3a33'), r=12, wyp=-.5, kontur=1.4)
    P.bryla(j_([(-12, 14.6), (-1, 14.8), (-.7, 21), (-1.1, 26.9), (-12, 27)]), ('#6f3f38', '#c08d80', '#e6c0b2', '#6a3a33'), r=12, wyp=-.5, kontur=1.4)
    PRZ = ('#93564b', '#d99f8b', '#f6d5c3', '#6b3a31')
    P.bryla(j_([(-12, 1.2), (0, 1.), (6, 1.3), (7.7, 3), (8., 7), (5.4, 10), (0, 10.5), (-12, 10)]), PRZ, r=20, cien=(2, 3, 4, .25))
    P.bryla(J.g(szereg([(-1.6, -8.5), (-.6, -4), (-.2, 1.6)], [1.7, 1.2, 1.7], .4)), PRZ, r=7)
    OP = ('#a8968a', '#ece0d2', '#fffaf0', '#7d6858')
    P.bryla(J.g(szereg([(-12, .2), (-4, .5), (9, .1)], .75, .4)).difference(J.g(Point(-.4, .6).buffer(1.9))), OP, r=3, kontur=1.)
    P.bryla(j_(JAM).buffer(7), OP, r=7, kontur=1.4, cien=(3, 4, 5, .28)); P.bryla(J.g(szereg([(14.2, 19), (17, 20.5), (22.3, 21.6)], [1., .9, .8], .4)), OP, r=4, kontur=1.)
    P.bryla(j_(JAM), ('#2b3a58', '#4d6188', '#7e93b8', '#222f49'), r=12, wyp=-.4, kontur=1.2)
    # beleczki łącznotkankowe
    for q in ([(9, 7.4), (10.6, 8.4), (12, 12)], [(12, 0), (11.2, 1.6), (9.4, 3.4)], [(17.8, 5), (16.4, 6), (15.4, 7)], [(16.4, 12.6), (14, 12), (11, 14.6)], [(15.6, .2), (15.2, 2.2), (17.8, 3.4)], [(13.4, 18), (13.2, 15.4), (14, 12)]):
        P.bryla(J.g(szereg(q, [.42, .24, .42], .3)), OP, r=2, kontur=.8)
    # nerwy: III, IV, V1 w ścianie bocznej od góry, V2 niżej; VI w świetle zatoki, poniżej i bocznie od tętnicy
    NE = ('#a88a3a', '#efdc98', '#fff7d2', '#75602a')
    for x, y, r in ((18.2, 1.4, 1.05), (19., 4.6, .65), (18.6, 7.8, 1.15), (16.2, 15.4, 1.3), VI4+(.85,)): P.bryla(J.g(Point(x, y).buffer(r, 14)), NE, r=r*4, kontur=1.1, cien=(1.5, 2, 2, .3))
    # lewy brzeg rysunku miękko znika (dalej druga połowa siodła)
    k = P.sk; X = np.arange(P.W, dtype=np.float32)/k; w = np.where(np.arange(P.H)[:, None] < 300*k, _smo(X, *(J((x, 0))[0] for x in (-6.5, -1.5)))[None], 1.)[..., None]
    P.im[:] = P.im*w+przed*(1-w)

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho=SUCHO); K['P'] = P
    podstawa(P); nerwy(P); namiot(P)
    sierp(P); srodkoscie(P); przekroj(P)
    P.zapisz('zatoki')
# ============================================================ naczynia
import atlaslib as _al
_al._d = lambda g, tol=.14: _d0(g, tol*(3.2 if (g.area/g.length if not g.is_empty and g.length > 0 else 9) < 1.6 else 2.3))
from _T4_wspolne import _d0
def naczynia():
    T = Tablica4('zatoki', 'Zatoki opony twardej', H, 'glowa', 'sinus durae matris', 'od góry, z boku i w przekroju', uklad='z')
    T.widok('podstawa', 'Podstawa czaszki', 150, 15, 700, 770, 'od góry; przód u góry, lewa strona ciała po lewej', (182, 36, 'p'))
    T.widok('sierp', 'Sierp mózgu', 20, 785, 560, 450, 'z lewej strony, czaszka otwarta', (20, 796, 'l'))
    T.widok('srodkoscie', 'Śródkoście', 660, 800, 340, 400, 'zdjęta blaszka zewnętrzna', (838, 1205, 'p'))
    T.widok('jamista', 'Zatoka jamista', 790, 5, 210, 250, 'przekrój czołowy, lewa', (1000, 262, 'p'))
    baza(T); bok(T); koscie(T); przek(T); podpisy(T)
    return T

def baza(T):
    w = 'podstawa'; Lw = lambda pts: B.l(odb(pts)); Pr = B.l
    kosc_ = K['kosc'].buffer(4); nam = K['namiot']; Z = {}
    for s_, q in (('L', Lw), ('P', Pr)):
        k = {} if s_ == 'L' else dict(pod=nam); gr = 1. if s_ == 'L' else 1.18                       # prawa zatoka poprzeczna i esowata zwykle silniejsza
        op = T.zyla('z-szyjna-wewnetrzna' if s_ == 'L' else 'z-szyjna-wewnetrzna-prawa', q([(27.2, 36.6), (26, 38.6)]), 9.5*gr, w=w, z=3, g=1, tlo=True, koniec='laczy', **k)
        es = T.zyla('z-zatoka-esowata', q(ESOW), [10.5*gr, 10.5*gr, 10*gr, 10*gr, 9.5*gr, 9*gr, 8*gr], do=op, w=w, z=4, **k)
        po = T.zyla('z-zatoka-poprzeczna', q([(8, 91)]+POPR[1:]), [9.5*gr, 9.5*gr, 10*gr, 10*gr, 10.3*gr, 10.5*gr], do=es, w=w, z=4)
        sd = T.zyla('z-zatoka-skalista-dolna', q([(13.6, 12.5), (16.5, 20), (20, 28.5), (25.6, 35.6)]), (4.6, 5.4), do=op, w=w, z=4, **k)
        ja = T.zyla('z-zatoka-jamista', q([(16.6, -12), (14.6, -6), (13.6, 1), (13.6, 7), (13.6, 12.5)]), [5.5, 10, 13, 12, 6.5], do=sd, w=w, z=5); T.splot('z-zatoka-jamista', ksztalt(q([(16.5, -10), (17.6, -3), (18.4, 4), (17, 11), (13.8, 12), (10.6, 8), (10.2, -2), (13, -9)]), 1.), 3.6, 11.5, do=ja, w=w, z=5, seed=8)
        sg = T.zyla('z-zatoka-skalista-gorna', q([(14.2, 10)]+GRZB[2:-1]+[(63, 47.5)]), (3., 3.8), do=es, zp=ja, w=w, z=5)
        kc = T.zyla('z-zatoka-klinowo-ciemieniowa', q([(60, -21), (52, -21.6), (42, -19), (30.5, -14.8), (21, -10), (15, -7)]), (2.4, 4.4), do=ja, w=w, z=5)
        Z[s_] = dict(op=op, es=es, po=po, sd=sd, ja=ja, sg=sg, kc=kc)
    L, R = Z['L'], Z['P']
    sp = T.zyla('z-splyw-zatok', B.l([(8.5, 91), (4.6, 90.3), (0, 91.8), (-4.6, 90.3), (-8.5, 90.8)]), [10.5, 11.8, 12.6, 11.8, 10], do=L['po'], zp=R['po'], w=w, z=4)
    T.zyla('z-zatoka-strzalkowa-gorna', B.l([(0, 99.4), (0, 95), (0, 91.2)]), (10, 10.5), do=sp, w=w, z=4, poczatek='przeciety')
    T.zyla('z-zatoka-strzalkowa-gorna', B.l([(0, -55), (0, -60), (0, -64.6)]), (1.8, 4.2), w=w, z=4, koniec='przeciety')
    T.zyla('z-zatoka-prosta', B.l([(0, 78.5), (0, 91)]), (7.5, 8), do=sp, w=w, z=6, poczatek='przeciety')
    # zatoka potyliczna i zatoki brzeżne
    pt = T.zyla('z-zatoka-potyliczna', B.l([(-4.8, 90), (-4.6, 84), (-2., 77), (-4.5, 72.2), (-11.4, 68.5), (-16.8, 60), (-18.6, 50), (-22, 42.5), (-25.6, 38.5)]), [4.6, 4.4, 4, 3.6, 3.4, 3.2, 3.2, 3.2, 3.2], do=L['op'], zp=sp, w=w, z=3)
    T.zyla('z-zatoka-potyliczna', B.l([(-2.2, 77.4), (2, 73.4), (11, 68.8), (16.8, 60), (18.6, 50), (22, 42.5), (25.6, 38.5)]), (3.4, 3.2), do=R['op'], zp=pt, w=w, z=3, pod=nam)
    # międzyjamiste (wieniec wokół przysadki)
    T.zyla('z-zatoki-miedzyjamiste', B.l([(12, -4.6), (6, -6.4), (0, -6.8), (-6, -6.4), (-12.6, -4.6)]), 4., do=L['ja'], zp=R['ja'], w=w, z=5)
    T.zyla('z-zatoki-miedzyjamiste', B.l([(12, 8.2), (6, 9.8), (0, 10.2), (-6, 9.8), (-12.8, 8.2)]), 3., do=L['ja'], zp=R['ja'], w=w, z=5)
    T.splot('z-splot-podstawny', B.g(ksztalt([(-11.5, 13), (0, 12), (11.5, 13), (13.5, 21), (11.5, 31.5), (0, 32), (-11.5, 31.5), (-13.5, 21)])), 2.3, 19, do=L['sd'], ujscie=B((-16, 20)), w=w, z=4, seed=3)
    T.zyla('z-splot-podstawny', B.l([(11, 20), (14, 21), (17, 21.5)]), 2.4, do=R['sd'], w=w, z=4, koniec='laczy')
    # splot kręgowy wewnętrzny – wieniec otworu wielkiego
    x, y = B((0, 51.2)); o1, o2 = pierscien(x, y, 49, 59, 16, .035, 2), pierscien(x, y, 39, 48, 16, .05, 3)
    siec(T, 'z-sploty-kregowe-wewnetrzne', [o1, o2]+[[o1[k], ((o1[k][0]+o2[k+1][0])/2+1, (o1[k][1]+o2[k+1][1])/2), o2[k+1]] for k in range(0, 16, 2)], 2., w=w, z=2, g=1, tlo=True, seed=5)
    for s_, q in (('L', Lw), ('P', Pr)):
        k = {} if s_ == 'L' else dict(pod=nam); Q = Z[s_]
        x, y = q([(22.5, 7.5)])[0]; o1 = o2 = None
        if s_ == 'L': o1 = pierscien(x, y, 15.5, 11, 10, .10, 4); o2 = pierscien(x, y, 20, 15.5, 10, .10, 6, 0, .5)
        if s_ == 'L': siec(T, 'z-splot-otworu-owalnego', [o1, o2]+[[o1[k], o2[k]] for k in (0, 2, 4, 5)], 1.9, do=Q['ja'], ujscie=q([(14.4, 4)])[0], w=w, z=4, seed=4)
        T.naczynie('t-szyjna-wewnetrzna', q([(28, 23), (25, 19), (18, 14.5), (14.4, 10.4)]), (7, 7), w=w, z=2, g=1, tlo=True, zakryte=[(0, 1)], poczatek='laczy')
        ca = LineString(q([(28.5, 22), (24, 17.6), (18.5, 13.8), (15, 10)])).buffer(10.5)
        T.splot('z-splot-t-szyjnej', ca, 1.5, 11, do=Q['ja'], w=w, z=3, g=1, seed=2, pod=ca.buffer(8))
        if s_ == 'L': T.kropka('t-szyjna-wewnetrzna', *q([(11.6, -5.2)])[0], 7, w=w, z=7, tlo=True)      # po lewej: przecięta po wyjściu przez ścianę górną; po prawej: esowaty przebieg w świetle zatoki (dwie kropki nad przysadką wyglądały jak oczy)
        else: T.naczynie('t-szyjna-wewnetrzna', q([(14.4, 10.4), (15.6, 6), (14.2, 1), (16.4, -4), (15.4, -8.6)]), (5.2, 5), w=w, z=7, tlo=True, zakryte=[(0, 1)], poczatek='laczy', koniec='laczy')
        T.splot('z-splot-kanalu-podjezykowego', ksztalt(q([(11.6, 36.4), (15, 35.6), (20, 38.6), (22.6, 39.4), (21, 42), (15.5, 41.8), (12, 40.6)]), 1.), 1.5, 9., do=Q['op'], w=w, z=4, seed=6, **k)
        if s_ == 'L':
            for d in (0, 1): T.zyla('z-blednika', q([(24.6-d*.6, 27.4+d*1.6), (21.8, 27.2+d*1.5), (19.3+d*.4, 26.5+d*2.)]), (1.2, 1.5), do=Q['sd'], w=w, z=5, p=2)
            T.zyla('z-kanalika-slimaka', q([(33, 30.4), (30.6, 32.4), (27.4, 35.8)]), (1.2, 1.7), do=Q['op'], w=w, z=5, p=2, zakryte=[(0, .45)])
        T.zyla('z-wypustowa-klykciowa', q([(20, 47.5), (24.5, 46.6), (30, 44.6)]), (2.4, 2.2), do=Q['es'], w=w, z=5, **k)
        T.zyla('z-wypustowa-sutkowa', q([(82, 60), (74, 55.5), (67, 50.4), (60.5, 46.4)]), (2.3, 2.6), do=Q['es'], w=w, z=5, pod=[kosc_]+([nam] if s_ == 'P' else []), poczatek='cienki')
        T.zyla('z-skroniowa-przednia-srodkoscia', q([(69, -12), (68, -20), (64.8, -24), (60, -21.4)]), (1.6, 2.), do=Q['kc'], w=w, z=5, p=2)
        T.zyla('z-srodkowa-powierzchowna-mozgu', q([(41, -3), (38, -9), (33, -15.4)]), (3., 3.), do=Q['kc'], w=w, z=6, tlo=True, poczatek='przeciety')
        # żż. oczne pod sklepieniem oczodołu
        ocz = ksztalt(q([(8, -60), (30, -58), (48, -40), (56, -25), (43, -22.4), (31, -18.4), (19, -13.4), (12, -11)]), 1.)
        T.zyla('z-oczna-gorna', q([(22, -52), (24, -42), (28, -31), (24, -20), (18, -13), (16.4, -11)]), (2.2, 3.4), do=Q['ja'], w=w, z=4, g=1, tlo=True, pod=ocz)
        # żż. oponowe środkowe z tętnicą
        if s_ == 'P': continue
        t1 = T.naczynie('t-oponowa-srodkowa', q([(29, 13.6), (36, 9), (46, 3), (54, -6), (61, -13)]), (2.6, 1.4), w=w, z=2, tlo=True, poczatek='laczy')
        if s_ == 'P': continue
        t2 = T.naczynie('t-oponowa-srodkowa', q([(39, 7.2), (47, 12), (56, 20), (64.5, 26)]), (2., 1.2), od=t1, w=w, z=2, tlo=True)
        T.towarzyszace('z-oponowe-srodkowe', t1, (.9, 1.5), w=w, z=2, odst=.8, tlo=True, koniec='cienki', mostki=0); T.towarzyszace('z-oponowe-srodkowe', t2, (.8, 1.2), w=w, z=2, odst=.8, tlo=True, koniec='cienki', mostki=0)
    T.zyla('z-wypustowa-potyliczna', B.l([(-5, 115.5), (-5, 106), (-3, 98), (-1.5, 92)]), (2.2, 2.6), do=sp, w=w, z=3, pod=kosc_)
    K['Z'] = Z

def bok(T):
    w = 'sierp'; W = K['W2']; cz = C.g(Polygon(hd(*ksztalt(T2.PUSZKA, 1.).union(ksztalt(T2.SUTEK, 1.)).exterior.coords))); lewa = cz.difference(W)
    op = T.zyla('z-szyjna-wewnetrzna', cl([(3, 21), (1, 31), (-2.6, 38), (-5, 45)]), [9, 9.5, 8, 8], w=w, z=3, tlo=True, pod=[lewa], koniec='przeciety')
    es = T.zyla('z-zatoka-esowata', cl([(32, -5), (29.5, 1.5), (23, 6), (17, 12), (11, 20), (3.6, 21.5)]), [9.5, 9.5, 9, 8.5, 8, 8], do=op, w=w, z=6, pod=[lewa])
    po = T.zyla('z-zatoka-poprzeczna', cl([(74, -12.4), (64, -6.6), (52, -3.6), (40, -5), (32, -5)]), [9, 9.5, 9.5, 9.5, 9.5], do=es, w=w, z=6, pod=[lewa])
    sp = T.zyla('z-splyw-zatok', cl([(76, -17.5), (75.6, -14), (72.5, -11.2)]), [8.5, 10.5, 9.5], do=po, w=w, z=6)
    pk = [q for q in obwod(-14, 171, 9., 30)][::-1]; pk = pk[1:-1]+[(76, -15.5)]
    n = len(pk); ss = T.zyla('z-zatoka-strzalkowa-gorna', cl(pk), [2.2+6*(i/(n-1))**.8 for i in range(n)], do=sp, w=w, z=6)
    for t_, l in ((.50, .035), (.585, .045), (.67, .03)):
        a = T.wzdluz(ss, 6.5, 1-t_-l, 1-t_); T.zyla('z-zatoka-strzalkowa-gorna', a, [2, 4.6, 5.2, 4.4, 2] if len(a) == 5 else (4, 4), w=w, z=6, p=2, koniec='laczy')
    pr = T.zyla('z-zatoka-prosta', cl(PROSTA[:-1]+[(75.4, -14.6)]), (6.2, 7), do=sp, w=w, z=5)
    T.zyla('z-zatoka-strzalkowa-dolna', cl([(-66, -53.8)]+WOLNY[2:]), (2., 4.4), do=pr, w=w, z=5)
    T.zyla('z-wielka-mozgu', cl([(24.5, -40.5), (29, -38.2), (35, -38.6), (41.8, -43.6)]), (5.2, 5.6), do=pr, w=w, z=5, poczatek='przeciety')
    for a in ([(36, -14), (42, -22), (47, -31), (51, -35.6)], [(48, -10), (53, -18), (58, -25), (61, -26.6)], [(28, -24), (35, -30), (42, -36), (46.4, -39.6)]):
        T.zyla('z-gorne-mozdzku', cl(a), (1.6, 2.6), do=pr, w=w, z=5, kret=.8)
    for i, t_ in enumerate((.22, .33, .44, .55, .66, .77)):
        a = T.punkt(ss, t_); b = T.punkt(ss, min(1, t_+.02)); l = math.dist(a, b) or 1; ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l; nx, ny = -uy, ux; d = (30, 38, 34, 40, 36, 30)[i]
        T.zyla('z-gorne-zyly-mozgu', [(a[0]+nx*d+ux*6, a[1]+ny*d+uy*6), (a[0]+nx*d*.5+ux*4, a[1]+ny*d*.5+uy*4), a], (2.6, 3.2), do=ss, w=w, z=5, tlo=True, poczatek='przeciety', kret=.6, seed=i)
    sg0 = T.zyla('z-zatoka-skalista-gorna', cl([(-13, -14.6), (-5, -18.6), (6, -21.6), (16, -20), (24, -14.6), (30.6, -7)]), (3., 3.8), do=es, w=w, z=6)
    ja = T.zyla('z-zatoka-jamista', cl([(-37, -20.4), (-29, -14.4), (-20, -12.8), (-12.4, -14.4)]), [4.6, 8, 8, 5], w=w, z=6, koniec='laczy')
    T.zyla('z-zatoka-klinowo-ciemieniowa', cl([(-56, -37.5), (-49, -36.8), (-42, -30), (-36.6, -21)]), (2.4, 4), do=ja, w=w, z=6)
    T.zyla('z-zatoka-potyliczna', cl([(74.6, -11), (70, 4), (60, 17), (46, 26), (30, 27), (12, 24), (4, 23)]), [3.8, 3.6, 3.2, 3, 2.8, 2.8, 2.8], do=op, zp=sp, w=w, z=2, pod=[lewa, K['mozdzek']])
    T.zyla('z-wypustowa-potyliczna', cl([(97, -2), (90, -7.5), (83, -11.6), (77, -14)]), (2., 2.6), do=sp, w=w, z=5, pod=[K['okno2'].difference(W), lewa])
    T.zyla('z-wypustowa-ciemieniowa', cl([(56, -113), (50.5, -106), (46, -99.6), (42, -95.6)]), (2., 2.6), do=ss, w=w, z=5, pod=[K['okno2'].difference(W)])
    # prawa strona w głębi: żż. oponowe środkowe na ścianie
    a = T.zyla('z-oponowe-srodkowe', cl([(2, -62), (-10, -50), (-20, -36), (-20, -27)]), (1.2, 2.), w=w, z=1, g=2, tlo=True, koniec='cienki', pod=[K['sierp']])
    T.zyla('z-oponowe-srodkowe', cl([(28, -52), (12, -44), (-4, -40), (-18, -33)]), (1., 1.7), do=a, w=w, z=1, g=2, tlo=True); T.zyla('z-oponowe-srodkowe', cl([(-34, -64), (-28, -52), (-19, -40)]), (1., 1.6), do=a, w=w, z=1, g=2, tlo=True)

def koscie(T):
    w = 'srodkoscie'; cz = D.g(Polygon(hd(*ksztalt(T2.PUSZKA, 1.).union(ksztalt(T2.SUTEK, 1.)).exterior.coords)))
    # zatoki prześwitują (powtórzenie dla orientacji), żyły zewnętrzne głowy blado
    op = T.zyla('z-szyjna-wewnetrzna', dl([(3, 21), (1, 31), (-3, 40), (-6, 49)]), [6.4, 6.6, 6, 6], w=w, z=2, tlo=True, pod=cz, koniec='przeciety')
    es = T.zyla('z-zatoka-esowata', dl([(32, -5), (29.5, 1.5), (23, 6), (17, 12), (11, 20), (3.6, 21.5)]), 6.6, do=op, w=w, z=2, tlo=True, pod=cz)
    po = T.zyla('z-zatoka-poprzeczna', dl([(76, -14), (64, -6.6), (52, -3.6), (40, -5), (32, -5)]), 6.8, do=es, w=w, z=2, tlo=True, pod=cz)
    ss = T.zyla('z-zatoka-strzalkowa-gorna', dl(obwod(-12, 168, 8., 26)[::-1]), (2., 6.), do=po, w=w, z=2, tlo=True, pod=cz)
    pot = T.zyla('z-potyliczna', dl([(74, -52), (86, -34), (92.5, -10), (84, 14), (70, 34), (62, 52)]), [1.6, 2.4, 3., 3.2, 3.4, 3.6], w=w, z=4, g=1, tlo=True, koniec='cienki')
    skr = T.zyla('z-skroniowe-powierzchowne', dl([(30, -92), (12, -72), (2, -48), (-5, -24), (-7, -4), (-10, 18), (-12, 34)]), [1.6, 2., 2.4, 2.8, 3., 3.2, 3.4], w=w, z=4, g=1, tlo=True, koniec='cienki')
    nad = T.zyla('z-nadoczodolowa', dl([(-94, -62), (-96, -48), (-95, -36), (-97, -22)]), (1.6, 2.6), w=w, z=4, g=1, tlo=True, koniec='cienki')
    # śródkoście
    rnd = random.Random(21)
    def f(id_, pts, r, do=None, **k):
        q = [pts[0]]
        for a, b in zip(pts, pts[1:]):
            l = math.dist(a, b); e = rnd.uniform(-.12, .12)*l if l > 8 else 0; q += [((a[0]+b[0])/2-(b[1]-a[1])/l*e, (a[1]+b[1])/2+(b[0]-a[0])/l*e), b]
        c = T.zyla(id_, dl(q), r, do=do, w=w, z=5, kret=.9, seed=rnd.randint(1, 99), **k)
        if 'zakryte' not in k: T.galazki(c, 1 if len(pts) < 5 else 2, 9, r=.9, p=2, seed=rnd.randint(1, 99))
        return c
    c = f('z-czolowa-srodkoscia', [(-52, -101), (-64, -90), (-73, -76), (-80, -62), (-86, -50), (-94.6, -40)], (2., 3.4), nad)
    for a in ([(-46, -84), (-58, -80), (-73.4, -75)], [(-88, -80), (-84, -72), (-80.6, -61)], [(-58, -62), (-70, -58), (-84, -54)], [(-60, -106), (-61, -98), (-64.4, -89.6)], [(-44, -93), (-54, -93), (-61.6, -92.4)]): f('z-czolowa-srodkoscia', a, (1.1, 2.1), c)
    a = T.punkt(c, .42); e = dl([(-60, -101.5)])[0]; T.zyla('z-czolowa-srodkoscia', [a, ((a[0]+e[0])/2-3, (a[1]+e[1])/2+1), e], 2., do=ss, zp=c, w=w, z=5, zakryte=[(.8, 1)])
    p = f('z-skroniowa-przednia-srodkoscia', [(-8, -106), (-20, -92), (-30, -78), (-40, -62), (-48, -48), (-53, -37)], (1.8, 3.4), koniec='laczy')
    for a in ([(-36, -106), (-34, -92), (-31, -77)], [(2, -88), (-14, -82), (-29, -78.6)], [(-10, -64), (-24, -62), (-39, -61.6)], [(-54, -78), (-48, -68), (-42, -59.6)], [(-22, -46), (-34, -48), (-47, -50)]): f('z-skroniowa-przednia-srodkoscia', a, (1.1, 2.1), p)
    f('z-zatoka-klinowo-ciemieniowa', [(-53, -37), (-46, -31), (-37, -24)], (2.6, 3.), w_=0, tlo=True, zakryte=[(0, 1)], koniec='laczy') if False else T.zyla('z-zatoka-klinowo-ciemieniowa', dl([(-53, -38), (-45, -31), (-36, -24)]), (2.8, 3.2), zp=p, w=w, z=2, tlo=True, zakryte=[(0, 1)], koniec='laczy')
    su = T.zyla('z-wypustowa-sutkowa', dl([(46, 14), (39, 8), (33.6, 3), (29, .6)]), (2.4, 2.8), do=es, w=w, z=5)
    T.zyla('z-wypustowa-sutkowa', dl([(80, 20), (62, 19), (46, 14)]), (2., 2.2), do=su, zp=pot, w=w, z=5, koniec='laczy')
    t = f('z-skroniowa-tylna-srodkoscia', [(24, -106), (27, -88), (29, -68), (31, -48), (32, -28), (33, -10), (34, 3.4)], (1.8, 3.4), su)
    for a in ([(44, -98), (37, -88), (28.4, -78)], [(8, -92), (18, -80), (28.6, -70)], [(52, -74), (42, -62), (31, -51)], [(10, -56), (20, -48), (31.6, -36)], [(50, -46), (42, -36), (32.8, -23)]): f('z-skroniowa-tylna-srodkoscia', a, (1.1, 2.1), t)
    f('z-skroniowa-tylna-srodkoscia', [(32.8, -18), (37, -10), (41, -5)], (2., 2.), po, zp=t, zakryte=[(.45, 1)])
    wp = T.zyla('z-wypustowa-potyliczna', dl([(92.4, -8), (86, -9), (80, -11.6), (76, -13.6)]), (2.4, 2.6), do=po, zp=pot, w=w, z=5)
    o = f('z-potyliczna-srodkoscia', [(62, -80), (69, -64), (74, -48), (78, -32), (81.6, -11.6)], (1.8, 3.2), wp)
    for a in ([(52, -56), (62, -50), (74.6, -44)], [(78, -66), (75, -57), (72.4, -53)], [(50, -28), (62, -26), (78.6, -28)], [(56, -10), (66, -14), (79.6, -21)]): f('z-potyliczna-srodkoscia', a, (1.1, 2.), o)
    cm = T.zyla('z-wypustowa-ciemieniowa', dl([(37, -98), (42, -101), (46, -99.6), (44, -96)]), (2.2, 2.4), do=ss, w=w, z=5)
    T.zyla('z-wypustowa-ciemieniowa', dl([(28.4, -90.4), (32.6, -94.6), (37, -98)]), (1.8, 2.2), do=cm, zp=skr, w=w, z=5, koniec='laczy')
    T.zyla('z-wypustowa-klykciowa', dl([(33, 47), (26, 38), (18, 29), (12.6, 18.6)]), (2.2, 2.4), do=es, w=w, z=3, pod=cz)

def przek(T):
    w = 'jamista'
    T.obszar('z-zatoka-jamista', K['jam'].difference(J.g(Point(ICA4).buffer(2.6))).difference(J.g(Point(VI4).buffer(.9))), w=w, z=4)
    T.kropka('t-szyjna-wewnetrzna', *J(ICA4), 15, w=w, z=6, tlo=True)

def podpisy(T):
    w = 'podstawa'; b = lambda x, y: B((x, y))
    for id_, x, y, k, c, p in (
        ('z-zatoka-klinowo-ciemieniowa', 185, 232, 'p', b(-46, -20), 1), ('z-zatoki-miedzyjamiste', 185, 300, 'p', b(-3, -6.8), 1), ('z-zatoka-jamista', 185, 362, 'p', b(-15, 3), 1), ('z-splot-otworu-owalnego', 185, 424, 'p', b(-26, 8), 1),
        ('z-zatoka-skalista-gorna', 185, 486, 'p', b(-44, 36.6), 1), ('z-wypustowa-sutkowa', 185, 548, 'p', b(-76, 56.6), 1), ('z-zatoka-esowata', 185, 610, 'p', b(-50, 47.4), 1), ('z-zatoka-poprzeczna', 185, 676, 'p', b(-48, 74), 1),
        ('z-splot-podstawny', 815, 345, 'l', b(8, 20), 1), ('z-splot-t-szyjnej', 815, 400, 'l', b(20, 15), 2), ('z-zatoka-skalista-dolna', 815, 455, 'l', b(17.6, 23), 1), ('z-splot-kanalu-podjezykowego', 815, 520, 'l', b(17, 38.4), 1),
        ('z-zatoka-potyliczna', 815, 660, 'l', b(1, 75), 1), ('z-splyw-zatok', 815, 722, 'l', b(5, 91.2), 1), ('z-zatoka-prosta', 185, 742, 'p', b(0, 82), 1), ('z-zatoka-strzalkowa-gorna', 640, 780, 'l', b(0, 97), 2),
        ('z-wypustowa-potyliczna', 360, 780, 'p', b(-5, 113), 2), ('z-wypustowa-klykciowa', 185, 580, 'p', b(-23, 47), 2), ('z-blednika', 185, 455, 'p', b(-22, 28), 2), ('z-kanalika-slimaka', 185, 520, 'p', b(-31, 32), 2),
        ('z-oczna-gorna', 185, 170, 'p', b(-26, -36), 2), ('z-srodkowa-powierzchowna-mozgu', 185, 262, 'p', b(-39, -7), 2), ('z-szyjna-wewnetrzna', 330, 560, 'p', b(-26.5, 37.6), 2), ('z-oponowe-srodkowe', 185, 330, 'p', b(-50, -2), 2), ('z-sploty-kregowe-wewnetrzne', 640, 600, 'l', b(9, 60), 2)):
        T.podpis(id_, x, y, k, c, p, w=w)
    T.podpis('z-zatoka-potyliczna', 815, 610, 'l', b(18.4, 52), 2, n='zatoka brzeżna', w=w)
    T.przejscie('oczodol', 'z-oczna-gorna', *b(-23, -58), 'g', 'Oczodół')
    T.przejscie('rdzen', 'z-sploty-kregowe-wewnetrzne', *b(0, 50), 'd', 'Rdzeń')
    w = 'sierp'; q = lambda x, y: cl([(x, y)])[0]
    for id_, x, y, k, c, p in (
        ('z-zatoka-strzalkowa-gorna', 330, 794, 'l', q(-22, -110), 1), ('z-gorne-zyly-mozgu', 520, 794, 'l', q(20, -99), 1), ('z-wypustowa-ciemieniowa', 500, 850, 'l', q(54, -110), 2), ('z-zatoka-strzalkowa-dolna', 540, 954, 'l', q(30, -61), 1),
        ('z-wielka-mozgu', 540, 1000, 'l', q(33, -38.4), 1), ('z-zatoka-prosta', 540, 1037, 'l', q(58, -29), 1), ('z-gorne-mozdzku', 540, 1072, 'l', q(54, -20), 1), ('z-splyw-zatok', 540, 1106, 'l', q(76, -14), 1), ('z-zatoka-poprzeczna', 540, 1141, 'l', q(62, -6), 1),
        ('z-zatoka-esowata', 446, 1196, 'l', q(24, 6), 1), ('z-zatoka-potyliczna', 470, 1210, 'l', q(56, 20), 2), ('z-zatoka-skalista-gorna', 250, 1060, 'p', q(4, -21), 2), ('z-zatoka-jamista', 150, 1115, 'p', q(-24, -13), 2), ('z-zatoka-klinowo-ciemieniowa', 30, 1000, 'p', q(-48, -36), 2),
        ('z-wypustowa-potyliczna', 560, 1105, 'l', q(92, -6), 2), ('z-szyjna-wewnetrzna', 220, 1215, 'p', q(-3, 40), 2)):
        T.podpis(id_, x, y, k, c, p, w=w)
    T.podpis('z-zatoka-strzalkowa-gorna', 430, 905, 'p', q(26, -100), 2, n='rozstępy boczne', w=w)
    T.przejscie('szyja', 'z-szyjna-wewnetrzna', *q(8, 46), 'd', 'Szyja'); T.przejscie('mozg', 'z-gorne-zyly-mozgu', 300, 893, 'l', 'Mózgowie')
    w = 'srodkoscie'; q = lambda x, y: dl([(x, y)])[0]
    for id_, x, y, k, c, p in (
        ('z-czolowa-srodkoscia', 674, 892, 'p', q(-76, -70), 1), ('z-skroniowa-przednia-srodkoscia', 838, 844, 'p', q(-20, -92), 1), ('z-skroniowa-tylna-srodkoscia', 990, 905, 'l', q(28, -80), 1), ('z-potyliczna-srodkoscia', 1006, 962, 'l', q(75, -44), 1),
        ('z-wypustowa-ciemieniowa', 930, 845, 'l', q(42, -101), 1), ('z-wypustowa-potyliczna', 1006, 1052, 'l', q(87, -9), 1), ('z-wypustowa-sutkowa', 1006, 1122, 'l', q(38, 7), 1), ('z-wypustowa-klykciowa', 900, 1190, 'l', q(24, 36), 1),
        ('z-potyliczna', 1006, 1010, 'l', q(91, -16), 2), ('z-skroniowe-powierzchowne', 800, 1150, 'p', q(-9, 18), 2), ('z-nadoczodolowa', 690, 1040, 'p', q(-95, -36), 2)):
        T.podpis(id_, x, y, k, c, p, w=w)
    T.podpis('z-zatoka-jamista', 985, 34, 'l', J((14.6, 1)), 1, w='jamista')
    n = T.napis_tla
    n('n. okoruchowy (III)', 986, 74, 'l', J((18.2, 1.4))); n('n. bloczkowy (IV)', 986, 98, 'l', J((19, 4.6))); n('n. oczny (V₁)', 986, 122, 'l', J((18.6, 7.8))); n('n. odwodzący (VI)', 986, 146, 'l', J(VI4)); n('n. szczękowy (V₂)', 986, 172, 'l', J((16.2, 15.4)))
    n('t. szyjna wewnętrzna', 812, 22, 'p', J(ICA4)); n('przysadka', 802, 92, 'p', J((1, 6))); n('zatoka klinowa', 802, 190, 'p', J((5, 20)))
    n('namiot móżdżku', 815, 560, 'l', B((42, 62))); n('opona twarda', 700, 395, 's', None); n('nn. wzrokowe', 540, 262, 'l', B((5, -12))); n('sierp mózgu', *cl([(-52, -84)])[0], 's'); n('móżdżek', *cl([(36, -16)])[0], 's')

if __name__ == '__main__':
    podklad(); zapisz_gladko(naczynia(), 'zatoki.zyly')
