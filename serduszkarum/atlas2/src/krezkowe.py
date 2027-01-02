#!/usr/bin/env python3
"""Tablica 20 „krezkowe”: tętnice krezkowe. Ujęcie 1 – t. krezkowa górna (okrężnica poprzeczna odłożona ku górze, jelito cienkie na stronę lewą);
ujęcie 2 – t. krezkowa dolna (jelito cienkie usunięte). Fakty: Bochenek t. V, s. 380–384, 387–390."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T6_wspolne import *
H = 860; k = 23.5
V = lambda p: (600+k*(p[0]+4.6), 34+k*(121.5-p[1]))
def vv(*q): return [V(p) for p in q]
# ---- ujęcie 1 (jednostki tablicy)
OK1 = [(120, 704), (106, 668), (99, 600), (96, 510), (97, 410), (98, 310), (104, 226), (132, 166), (190, 132), (270, 116), (350, 116), (424, 132), (474, 170), (497, 226), (503, 300), (500, 380)]
SMA = [(288, 232), (291, 300), (303, 380), (309, 455), (302, 530), (280, 600), (250, 648), (222, 662)]
BK = [(340, 296), (360, 268), (396, 247), (440, 238), (482, 252), (512, 298), (527, 366), (531, 442), (524, 520), (503, 592), (468, 650), (420, 690), (366, 712), (310, 720), (258, 713), (216, 692), (190, 676)]
DW1 = [(236, 208), (196, 218), (176, 254), (178, 304), (206, 340), (258, 350), (306, 334), (334, 306), (346, 284)]
TR1 = [(196, 246), (194, 292), (214, 322), (252, 330), (282, 322), (280, 296), (300, 284), (350, 268), (410, 246), (432, 220), (410, 208), (350, 214), (296, 222), (250, 220), (218, 226)]
c0 = krzywa(BK, 2.0); s0 = dlugosci(c0); LB = s0[-1]
def brzeg(s, wys=0.):
    """Punkt brzegu krezkowego (długość s) odsunięty na zewnątrz o wys."""
    i = min(len(c0)-2, max(1, int(s/LB*(len(c0)-1)))); a, b = c0[max(0, i-6)], c0[min(len(c0)-1, i+6)]; l = math.dist(a, b); return (c0[i][0]+(b[1]-a[1])/l*wys, c0[i][1]-(b[0]-a[0])/l*wys)
def fala(s):
    t = s/LB; return (5.5+2*math.sin(s*.017))*math.sin(s*2*math.pi/(60-14*t)+1.4*math.sin(s*.02))*min(1, s/50, (LB-s)/60)
NT = 12
csm = krzywa(SMA, 2.0); ssm = dlugosci(csm); LS = ssm[-1]
ST = [(.035+.87*((i+.5)/NT)**.95)*LB for i in range(NT)]                       # miejsca na brzegu jelita
TT_ = [102+(LS-102-62)*((i)/(NT-1))**.86 for i in range(NT)]                   # miejsca odejścia od pnia
def siec(u, v):
    """Wachlarz krezki: u = numer tętnicy (ułamkowy), v = 0 pień … 1 brzeg jelita."""
    a = float(np.interp(u, [-1]+list(range(NT))+[NT], [TT_[0]-16]+TT_+[LS-14])); p = csm[min(range(len(csm)), key=lambda i: abs(ssm[i]-a))]; s = float(np.interp(u, [-1]+list(range(NT))+[NT], [0]+ST+[LB])); q = brzeg(s, 0); t = u/NT
    b = (26*(1-t/.45) if t < .45 else -20*(t-.45)/.55)*math.sin(math.pi*min(1, max(0, v))**.8); dx, dy = q[0]-p[0], q[1]-p[1]; l = math.hypot(dx, dy) or 1
    return (p[0]+dx*v+dy/l*b*-1, p[1]+dy*v+dx/l*b)
# ---- ujęcie 2 (cm)
OK2 = [(-3.6, 118.9), (-1.0, 119.4), (2.0, 119.7), (5.4, 119.6), (8.4, 119.2), (10.2, 117.4), (10.75, 114.4), (10.7, 110.6), (10.6, 107), (10.3, 103.4), (9.5, 100.0), (7.6, 97.2), (5.0, 96.3), (2.9, 97.0), (1.5, 98.0)]
ODB = [(1.5, 98.0), (.45, 97.7), (0, 96.0), (-.05, 93.6), (0, 91.0), (.0, 86.0)]
AO2 = [(.95, 116.4), (.82, 113), (.66, 109.4), (.5, 105.8)]
K = {}
def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); rnd = random.Random(9); tl0 = None if P.sucho else P.im.copy()
    TLO = ('#bf9280', '#e8cab7', '#f8e8dc', '#bf9280')
    def tlo(g, op=.8, zan=30): P.bryla(g, TLO, r=60, wyp=.25, plamy=1.4, kontur=0, op=op, wtop=(affinity.scale(g, 1.6, 1.6).difference(g.buffer(-zan)), zan*.6))
    # ================= ujęcie 1
    tlo(ksztalt([(96, 200), (180, 150), (330, 140), (480, 190), (500, 400), (440, 600), (260, 700), (110, 690), (80, 500), (80, 330)]), .9)
    mp = P.miesien([(262, 330), (232, 450), (196, 600), (168, 740)], [(222, 330), (178, 450), (140, 600), (118, 740)], n=30, paleta=('#a8705f', '#d9a593', '#f0ccbd', '#a8705f'), sciegna=(0, 0), w_moc=.7, cien=None, op=.55, kontur=0)
    for q, r_, pal, o in (([(222, 338), (214, 430), (206, 520), (214, 610), (226, 720)], 5.2, P_MOCZ, .8),): P.bryla(szereg(q, r_), pal, r=5, kontur=1, konturop=.6, cien=(2, 3, 3, .25), op=o)
    c = krzywa(DW1, 3); dw = cienkie(P, c, [17.5]*len(c), P_DWUN, faldy=8); K['dwu'] = dw
    K['trz'] = ksztalt(TR1); zrazy(P, K['trz'], r=15, gest=10, cien=(3, 6, 6, .3))
    # okrężnica: zstępująca pod jelitem, wstępująca i odłożona poprzeczna
    mk = ksztalt([(150, 250), (166, 196), (210, 158), (280, 142), (350, 142), (420, 158), (458, 200), (440, 232), (380, 246), (300, 268), (240, 262), (190, 262)])
    wl = [[(290+(x-290)*.35, 262+(y-262)*.3), (290+(x-290)*.7, 262+(y-262)*.66), (x, y)] for x, y in [(290+175*math.cos(a), 250-115*math.sin(a)) for a in [rnd.uniform(.1, 3.05) for _ in range(150)]]]
    krezka(P, mk, wl, op=.86, cien=(2, 4, 5, .2)); K['mk'] = mk
    kat_ = okreznica(P, OK1, 31, tasma=-.25, faza=.35); K['okr1'] = kat_
    # wyrostek
    wy = szereg([(126, 712), (134, 742), (160, 760), (192, 757), (206, 744)], [8.5, 8, 7.6, 7.2, 6.4])
    krezka(P, ksztalt([(140, 690), (178, 690), (204, 738), (190, 752), (160, 752), (140, 734)]), None, op=.9)
    P.bryla(wy, P_JGR, r=8, kontur=1.5, cien=(4, 6, 6, .35)); K['wyr'] = wy
    # krezka jelita cienkiego i pętle
    kr = Polygon([p for p in csm if p[1] > 318][:-4]+[brzeg(s, 4) for s in np.linspace(LB-4, 2, 160)]).buffer(0); kr = gladko(kr, 3)
    wl = [[siec(u, v) for v in np.linspace(a, a+rnd.uniform(.2, .5), 6)] for u, a in [(rnd.uniform(-.6, NT-.2), rnd.uniform(0, .6)) for _ in range(260)]]
    krezka(P, kr, wl, op=1.0, cien=(5, 9, 10, .34)); K['krz'] = kr
    ax = [(346, 284)]+[brzeg(s, 13.5+fala(s)) for s in np.linspace(4, LB, 420)]+krzywa([brzeg(LB, 13), (168, 664), (150, 650), (132, 642)], 3)[1:]
    ax = krzywa(ax[::8]+[ax[-1]], 2.5); sx = dlugosci(ax); R = [float(np.interp(v/sx[-1], [0, .05, .5, .93, 1], [16.5, 15.5, 14.2, 12.4, 11.5])) for v in sx]
    st = None if P.sucho else P.im.copy(); K['cie'] = cienkie(P, ax, R, faldy=8.5)
    K['kret'] = pas(*zip(*[(p, r_) for p, r_, v in zip(ax, R, sx) if v > sx[-1]-95]))
    if not P.sucho:                                                                # ściana kątnicy przed końcem jelita krętego (ujście)
        g = K['okr1'].intersection(box(0, 596, 170, 760)); ok = (0, 0, P.W, P.H); m = rozmyj(P.maska(g, ok), .6)[..., None]; P.im[:] = P.im*(1-m)+st*m; P.cien(g, 4, 3, 4, .34, w=K['cie'].difference(g))
    # ================= ujęcie 2
    t = lambda g: pkt(g, V); u = lambda *q: vv(*q)
    tlo(t(K_([(-4.4, 119), (3, 120), (10.6, 118.6), (11.4, 110), (11, 101), (7, 96), (3.4, 90), (0, 88), (-3.4, 90), (-4.4, 97), (-4.2, 108)])), .9)
    kosc = lambda g, r, **kw: P.bryla(t(g), 'kosc', r=r*k, **{**dict(faktura=.3, ziarno=8, plamy=1.2, kontur=1.4, cien=(3, 5, 5, .3)), **kw})
    kr2 = K_([(-2.0, 117), (2.0, 117), (2.25, 112), (2.65, 102.6), (2.4, 100.8), (-2.4, 100.8), (-2.65, 102.6), (-2.25, 112)])
    P.bryla(t(kr2), P_CHRZ, r=1.6*k, kontur=1.3, cien=(3, 5, 6, .3)); kosc(K_(symetr(KRZYZ)), 1.8)
    for i in range(1, 6): kosc(trzon(H_L(i), 2.15+.1*i, 1.32), 1.3, cien=(1, 2, 3, .25))
    for i in range(4):
        for s in (1, -1): P.dolek(t(elipsa(s*(2.35-.3*i), 98.9-2.35*i, .46-.04*i, .36, -14*s)), .6, 3)
    g, f = nerka(P, V, 6.75, 115.2, 1, kat=9)
    M2 = [(4.35, 113.4), (4.3, 110.4), (4.5, 107), (4.15, 104.4), (3.5, 102.7), (3.3, 101), (3.6, 98.9), (4.3, 97)]
    for s in (1, -1): K['led%d' % s] = P.miesien([V((s*x, y)) for x, y in [(2.05, 118.2), (2.5, 112), (2.95, 106.6), (4.6, 101), (6.2, 97.2), (7.2, 95)]], [V((s*x, y)) for x, y in [(3.2, 118.6), (4.7, 113), (6.6, 107), (8.5, 101), (9.6, 97), (10, 95)]], n=36, paleta=('#8a4a42', '#c78c7d', '#ecc4b4', '#6b352f'), w_moc=.9, cien=None, wtop=(t(box(-20, 80, -3.4, 130)), 14) if s < 0 else (t(box(3, 80, 20, 99.5)), 26))
    K['mocz'] = moczowod(P, V, f, M2, 1)
    # krezka esicy i okrężnica
    me = t(K_([(1.9, 104.6), (3.6, 104.8), (6.6, 104.2), (9.4, 104.2), (9.2, 101), (7.4, 98.4), (5.0, 97.4), (3.0, 98.0), (1.6, 98.9), (.8, 98.4), (.9, 100.6)])); krezka(P, me, None, op=.55)
    P.bryla(t(S_([(-2.6, 110.9), (.6, 111.2), (2.0, 112.2), (2.7, 113.6), (3.7, 114.0)], [1.05]*5)), P_DWUN, r=22, kontur=1.5, plamy=1.1, cien=(4, 7, 7, .34), wtop=(t(box(-9, 100, -2.3, 125)), 12)); K['dwu2'] = t(S_([(-2.6, 110.9), (.6, 111.2), (2.0, 112.2), (2.7, 113.6), (3.7, 114.0)], [1.05]*5))
    e = V((3.75, 114.05)); el = affinity.rotate(affinity.scale(Point(e).buffer(1, 24), 9, 24), -18, origin=e); P.bryla(el, ('#b98478', '#f0cfc1', '#fdece4', '#7b4838'), r=5, wyp=.5, kontur=1.3); P.bryla(affinity.scale(el, .6, .7), ('#6b352d', '#a05f52', '#c98c7e', '#6b352d'), r=6, wyp=-.7, kontur=.8)
    K['okr2'] = okreznica(P, u(*OK2), 29, tasma=.25, faza=.2)
    od = krzywa(u(*ODB), 3); sd = dlugosci(od); K['odb'] = pas(od, [float(np.interp(v/sd[-1], [0, .15, .45, .8, 1], [26, 27, 32, 33, 29])) for v in sd])
    P.bryla(K['odb'], P_JGR, r=26, plamy=1.1, kontur=1.6, cien=(5, 9, 9, .36), wlokna=[[(p[0]+d, p[1]) for p in od[a:a+14]] for a in range(4, len(od)-14, 4) for d in rnd.sample(range(-24, 25, 6), 4)], w_moc=.35, wtop=(t(elipsa(2.2, 98.2, 1.25, 1.5)), 9))
    if not P.sucho:                                                                # okrężnica poprzeczna (część prawa) i odbytnica – miękko znikają
        X = np.arange(P.W, dtype=np.float32)[None, :]/P.sk; Y = np.arange(P.H, dtype=np.float32)[:, None]/P.sk
        from atlaslib import _smo as sm, _hex
        m = (1-sm(X, 600, 668))*sm(X, 578, 594); P.im[:] = P.im*(1-m[..., None])+tl0*m[..., None]
    P.wygas(dol=64); P.zapisz('krezkowe')

def naczynia():
    T = Tablica('krezkowe', 'Tętnice krezkowe', H, 'brzuch', 'aa. mesentericae superior et inferior', 'jelita od przodu')
    T.widok('gorna', 'Naczynia krezkowe górne', 0, 30, 575, 820, 'od przodu; okrężnica poprzeczna w górze, jelito cienkie odłożone na lewą stronę ciała', (250, 806, 'l'))
    T.widok('dolna', 'Naczynia krezkowe dolne', 580, 30, 420, 830, 'od przodu; jelito cienkie usunięte', (800, 806, 'l'))
    def wn(w):
        def N(i, q, r, **kw): return T.naczynie(i, q, r, **{**dict(z=6, w=w), **kw})
        return N
    def proste(N, cz, id_, ts, kier, dl, r=(1.9, .8), **kw):
        """Gałązki do ściany jelita grubego: z punktów ts części cz w stronę punktu/kierunku kier(p)."""
        for j, a in enumerate(ts):
            p = T.punkt(cz, a); q = kier(p); l = math.dist(p, q) or 1; ux, uy = (q[0]-p[0])/l, (q[1]-p[1])/l; d = min(l, dl)*(1+.12*math.sin(j*1.9)); o = (1 if j % 2 else -1)*.10
            g = N(id_, [p, (p[0]+(ux-uy*o)*d*.5, p[1]+(uy+ux*o)*d*.5), (p[0]+ux*d, p[1]+uy*d)], r, od=cz, **kw)
    blisko = lambda os_: (lambda c: (lambda p: min(c, key=lambda q: math.dist(p, q))))(krzywa(os_, 4))
    # ================= t. krezkowa górna
    N = wn('gorna'); do1 = blisko(OK1); GID = 't-krezkowa-gorna'; J = 'tt-jelita-czczego-i-kretego'
    ao = N('aorta-brzuszna', [(290, 204), (288, 228), (286, 252)], (17, 17), z=3, tlo=True, poczatek='cienki', pod=[K['trz'], K['mk'], K['dwu']])
    sm = N(GID, SMA[:-2]+[(256, 640), (232, 651), (211, 637)], [12.5, 12, 11, 10, 8.5, 6.5, 4.5, 3.4], od=ao, z=6, klin=False, pod=[K['trz'].intersection(box(0, 0, 600, 289)), K['mk'].intersection(box(0, 0, 600, 283))], koniec='laczy')
    dp = N('t-trzustkowo-dwunastnicza-dolna', [(291, 298), (272, 300), (254, 308)], (4.6, 4), od=sm, z=5, tlo=True, pod=None)
    N('t-trzustkowo-dwunastnicza-dolna', [(254, 308), (228, 312), (208, 294), (203, 262)], (3.4, 1.8), od=dp, z=5, klin=False, tlo=True); N('t-trzustkowo-dwunastnicza-dolna', [(254, 308), (236, 296), (224, 272)], (3, 1.6), od=dp, z=5, klin=False, tlo=True, zakryte=[(.12, 1)])
    # okrężnicza środkowa
    MC = 't-okreznicza-srodkowa'; mc = N(MC, [(297, 342), (279, 312), (266, 268), (262, 226)], (6.6, 5.6), od=sm, z=6)
    ml = N(MC, [(262, 226), (290, 200), (336, 182), (388, 180), (430, 192), (456, 214)], (4.8, 2.4), od=mc, z=6, klin=False); mr = N(MC, [(262, 226), (238, 200), (206, 188), (176, 206), (160, 240)], (4.6, 3), od=mc, z=6, klin=False, koniec='laczy')
    m2 = N(MC, [(276, 210), (280, 184), (308, 166), (346, 160), (380, 164), (404, 181)], (3, 2.2), od=ml, z=6, do=ml, koniec='laczy')        # drugi łuk
    # okrężnicza prawa
    RC = 't-okreznicza-prawa'; rc = N(RC, [(306, 398), (262, 386), (222, 384), (192, 390)], (6.4, 5.2), od=sm, z=6)
    ra = N(RC, [(192, 390), (170, 362), (156, 310), (154, 268), (160, 240)], (4.2, 3), od=rc, z=6, klin=False, do=mr, koniec='laczy'); rd = N(RC, [(192, 390), (172, 414), (155, 456), (151, 500)], (4.2, 3), od=rc, z=6, klin=False, koniec='laczy')
    # krętniczo-okrężnicza – pięć gałęzi
    IC = 't-kretniczo-okreznicza'; ic = N(IC, [(309, 462), (280, 512), (240, 556), (204, 582)], (7, 5.6), od=sm, z=6)
    ico = N(IC, [(204, 582), (176, 572), (156, 540), (151, 500)], (4, 3), od=ic, z=6, klin=False, do=rd, koniec='laczy')
    icj = N(IC, [(204, 582), (199, 602), (201, 621), (211, 637)], (4, 3.4), od=ic, z=6, klin=False, do=sm, koniec='laczy')
    ica = N(IC, [(204, 582), (176, 596), (146, 622), (116, 634), (94, 650)], (3.6, 1.1), od=ic, z=6, klin=False)
    icp = N(IC, [(192, 588), (168, 618), (146, 646), (116, 668)], (3.4, 1.4), od=ica, z=5, klin=False, zakryte=[((140, 652), 1.)])
    ici = N(IC, [T.punkt(sm, .955), (222, 663), (236, 682), (252, 692)], (2.6, 2.0), od=sm, z=6, koniec='laczy')          # gałąź jelita krętego do ostatniego łuku
    for a, d in ((.35, (-10, 12)), (.7, (-7, 13))): p = T.punkt(ici, a); N(IC, [p, (p[0]+d[0]*.5, p[1]+d[1]*.5), (p[0]+d[0], p[1]+d[1])], (1.3, .8), od=ici, z=6)
    wy = N('t-wyrostka-robaczkowego', [T.punkt(icp, .30), (173, 640), (169, 690), (175, 722), (192, 746)], (2.9, 1.4), od=icp, z=5, pod=[K['kret']])
    for a in (.62, .78): p = T.punkt(wy, a); N('t-wyrostka-robaczkowego', [p, (p[0]-10, p[1]+9), (p[0]-15, p[1]+26)], (1.6, .8), od=wy, z=5)
    for cz, i, ts in ((mr, MC, (.28, .5, .72)), (m2, MC, (.25, .45, .62, .8)), (ml, MC, (.80, .95)), (ra, RC, (.35, .55, .75, .93)), (rd, RC, (.45, .7, .92)), (ico, IC, (.45, .72))): proste(N, cz, i, ts, do1, 44)
    for a, d in ((.55, (-6, 22)), (.75, (-4, -20))): p = T.punkt(ica, a); N(IC, [p, (p[0]-8, p[1]+d[1]*.5), (p[0]-8+d[0], p[1]+d[1])], (1.8, .8), od=ica, z=6)
    # jelito czcze i kręte: 12 tętnic, piętra łuków
    for i in range(NT):
        N(J, [siec(i, v) for v in (0, .18, .38, .58)], (5.0-.13*i, 3.4-.08*i), od=sm, z=6)
    luk = lambda us, a, b: [q for u in us for q in (siec(u, a), siec(u+.18, a+(b-a)*.72), siec(u+.5, b), siec(u+.82, a+(b-a)*.72))]
    N(J, [siec(-.55, .62), siec(-.3, .68)]+luk(range(NT-1), .575, .705)+[siec(NT-1, .575), siec(NT-.75, .70), siec(NT-.45, .76)], (2.9, 2.3), z=6, poczatek='laczy', koniec='laczy')
    N(J, luk([x+.5 for x in range(-1, NT-1)], .70, .82)+[siec(NT-.5, .72)], (2.3, 1.9), z=6, poczatek='laczy', koniec='laczy')
    N(J, luk(range(4, NT-1), .82, .895)+[siec(NT-.5, .82)], (1.8, 1.6), z=6, poczatek='laczy', koniec='laczy')
    for j in range(47):
        u = -.75+(NT+.1)*j/46; ti = u*2 % 1; tp = (u+.5) % 1; v0 = (.70+.12*math.sin(math.pi*tp)**.8) if u < 4 or u > NT-1 else (.82+.075*math.sin(math.pi*(u % 1))**.8)
        N(J, [siec(u, v0-.005), siec(u+.03, (v0+1)/2), siec(u+.02, 1.035)], (1.25, .8), z=6, p=1 if j % 2 else 2, poczatek='laczy')
    # ================= t. krezkowa dolna
    N0 = wn('dolna'); N = lambda i, q, r, **kw: N0(i, vv(*q), r, **kw); do2 = blisko(vv(*(OK2+ODB[1:]))); inv = lambda q: ((q[0]-600)/k-4.6, 121.5-(q[1]-34)/k)
    pr = lambda cz, i, ts, dl=40, **kw: proste(lambda a, q, r, **z_: N0(a, q, r, **z_), cz, i, ts, do2, dl, **kw)
    ao = N('aorta-brzuszna', AO2, (19.5, 17), z=4, tlo=False, poczatek='przeciety', koniec='cienki', pod=[K['dwu2']])
    N('t-biodrowa-wspolna', ((.35, 106.2), (-1.0, 104.5), (-2.4, 103.0), (-3.5, 101.9)), (14, 11.5), od=ao, z=4, klin=False, koniec='przeciety')
    N('t-biodrowa-wspolna', ((.65, 106.2), (1.75, 104.4), (2.9, 102.9), (3.95, 101.6)), (14, 11.5), od=ao, z=4, klin=False, koniec='przeciety', pod=[K['mocz']])
    N('t-jadrowa-t-jajnikowa', ((.85, 113.6), (1.75, 111.9), (3.5, 109.0), (4.6, 106.6), (5.7, 103.4), (6.6, 100.6)), (3.4, 2.8), od=ao, z=3, tlo=True, pod=[K['dwu2']])
    N('t-krzyzowa-posrodkowa', ((.45, 105.6), (.3, 103), (.1, 100), (.05, 97.8)), (3, 2), od=ao, z=3, tlo=True, pod=[K['odb']])
    DID = 't-krezkowa-dolna'; im = N(DID, ((.68, 109.75), (1.35, 108.3), (1.95, 106.0), (2.15, 103.6), (1.9, 101.6)), (8.2, 6.4), od=ao, z=6)
    od = N('t-odbytnicza-gorna', ((1.9, 101.6), (1.35, 99.9), (.75, 98.6), (.25, 96.8)), (6.2, 4.6), od=im, z=6, klin=False, pod=[K['odb'], K['okr2']])
    for s, q in ((1, ((.25, 96.8), (.75, 95.6), (1.15, 94.0), (1.25, 92.2), (.95, 90.6))), (-1, ((.25, 96.8), (-.45, 95.6), (-1.1, 94.0), (-1.3, 92.2), (-1.0, 90.6)))):
        c = N('t-odbytnicza-gorna', q, (4, 1.8), od=od, z=6, klin=False, pod=[K['odb'].buffer(-7)])
        for a in (.45, .62, .8): p = inv(T.punkt(c, a)); N('t-odbytnicza-gorna', (p, (p[0]-s*.35, p[1]-.35), (p[0]-s*.85, p[1]-.75)), (1.8, .8), od=c, z=7)
    LC = 't-okreznicza-lewa'; lc = N(LC, ((1.15, 108.8), (2.6, 109.0), (3.9, 109.5), (4.9, 109.6)), (6, 5), od=im, z=6)
    la = N(LC, ((4.9, 109.6), (6.0, 111.6), (7.6, 113.8), (8.3, 115.6), (7.6, 117.0), (6.0, 117.5)), (4.4, 3), od=lc, z=6, klin=False, koniec='laczy'); ld = N(LC, ((4.9, 109.6), (6.6, 109.0), (7.9, 107.6), (8.4, 105.6), (8.1, 104.0)), (4.4, 3), od=lc, z=6, klin=False, koniec='laczy')
    lm = N(LC, ((7.0, 113.0), (8.4, 112.2), (8.95, 110.6), (8.6, 109.0), (7.6, 108.0)), (3, 2.6), od=la, z=6, do=ld, koniec='laczy')
    mc2 = N(MC, ((-2.2, 114.6), (-.6, 116.2), (1.6, 117.2), (3.8, 117.5), (6.0, 117.5)), (4, 3), z=5, tlo=True, do=la, koniec='laczy', poczatek='przeciety')
    ES = 'tt-esicze'
    e1 = N(ES, ((1.85, 106.5), (3.6, 105.4), (5.6, 104.0), (7.0, 102.7)), (4.8, 3.8), od=im, z=6); e2 = N(ES, ((2.12, 104.4), (3.3, 102.9), (4.6, 101.2), (5.3, 100.1)), (4.6, 3.6), od=im, z=6); e3 = N(ES, ((2.1, 102.7), (2.6, 101.4), (2.95, 100.3)), (4, 3.2), od=im, z=6)
    l1 = N(ES, ((7.0, 102.7), (7.8, 103.1), (8.1, 104.0)), (3.2, 3), od=e1, z=6, klin=False, do=ld, koniec='laczy')
    l2 = N(ES, ((7.0, 102.7), (7.7, 101.4), (7.2, 100.1), (6.2, 99.6), (5.3, 100.1)), (3.2, 2.8), od=e1, z=6, klin=False, do=e2, koniec='laczy')
    l3 = N(ES, ((5.3, 100.1), (4.9, 98.9), (3.9, 98.8), (2.95, 100.3)), (3, 2.7), od=e2, z=6, klin=False, do=e3, koniec='laczy')
    l4 = N(ES, ((2.95, 100.3), (2.6, 99.2), (1.7, 99.2), (1.05, 99.2)), (2.8, 2.4), od=e3, z=6, klin=False, do=od, koniec='laczy')
    pr(la, LC, (.62, .74, .88)); pr(lm, LC, (.2, .4, .6, .8), 46); pr(ld, LC, (.55, .75, .95), 50); pr(l1, ES, (.6,), 50); pr(l2, ES, (.25, .42, .6, .78), 46); pr(l3, ES, (.3, .5, .72), 40); pr(l4, ES, (.25, .6), 34); pr(mc2, MC, (.4, .6, .82), 40, tlo=True)
    # ---- podpisy
    p = lambda i, x, y, kk, c, pr_=1, w='gorna', **kw: T.podpis(i, x, y, kk, c if w == 'gorna' else V(c), pr_, w=w, **kw); q = lambda i, x, y, kk, c, pr_=1: p(i, x, y, kk, c, pr_, 'dolna')
    p(GID, 296, 446, 'p', (308, 440)); p(MC, 34, 215, 'p', (263, 236)); p(RC, 34, 392, 'p', (240, 385)); p(IC, 34, 505, 'p', (262, 532)); p('t-wyrostka-robaczkowego', 34, 712, 'p', (169.5, 700)); p(J, 450, 790, 'l', siec(8, .45)); p('t-trzustkowo-dwunastnicza-dolna', 34, 270, 'p', (256, 307), 2)
    q(DID, 640, 612, 'p', (2.1, 104.6)); q(LC, 1000, 330, 'l', (6.6, 112.4)); q(ES, 1000, 470, 'l', (5.4, 104.1)); q('t-odbytnicza-gorna', 640, 690, 'p', (1.2, 99.6)); q('aorta-brzuszna', 640, 420, 'p', (.62, 108.6), 2); q('t-biodrowa-wspolna', 640, 520, 'p', (-1.7, 103.75), 2); q(MC, 700, 40, 's', (1.6, 117.2), 2); q('t-jadrowa-t-jajnikowa', 860, 520, 'l', (5.0, 105.7), 3); q('t-krzyzowa-posrodkowa', 640, 600, 'p', (.2, 101.4), 3)
    a = lambda n, x, y, kk, c, l=None, pr_=2: T.napis_tla(n, x, y, kk, c, l, pr_); b = lambda n, x, y, kk, c, l=None, pr_=2: T.napis_tla(n, x, y, kk, V(c), l, pr_)
    a('okrężnica poprzeczna (odłożona)', 320, 60, 's', (310, 100), 'colon transversum'); a('okrężnica wstępująca', 40, 450, 'p', (90, 450), 'colon ascendens'); a('jelito ślepe', 40, 660, 'p', (92, 660), 'caecum'); a('wyrostek robaczkowy', 230, 770, 'l', (196, 756), 'appendix vermiformis'); a('jelito czcze', 560, 300, 'l', (530, 320), 'jejunum'); a('jelito kręte', 560, 640, 'l', (500, 640), 'ileum')
    a('dwunastnica', 60, 345, 'p', (180, 320), 'duodenum', 3); a('trzustka', 60, 280, 'p', (206, 280), 'pancreas', 3); a('krezka jelita cienkiego', 400, 480, 's', (430, 500), 'mesenterium', 3); a('moczowód prawy', 60, 560, 'p', (208, 545), 'ureter dexter', 3)
    b('okrężnica zstępująca', 1000, 400, 'l', (11, 107), 'colon descendens'); b('okrężnica esowata', 1000, 610, 'l', (8.0, 97.4), 'colon sigmoideum'); b('odbytnica', 780, 740, 'l', (.8, 92.4), 'rectum'); b('nerka lewa', 850, 160, 's', (7.4, 114), 'ren sinister'); b('moczowód lewy', 850, 560, 'l', (4.15, 104.4), 'ureter sinister', 3); b('dwunastnica', 640, 280, 'p', (-1.4, 111), 'duodenum'); b('m. lędźwiowy większy', 860, 440, 'l', (6, 106.6), 'm. psoas major', 3)
    # ---- przejścia
    T.przejscie('aorta-brzuszna', 'aorta-brzuszna', 732, 142, 'g', 'Aorta brzuszna'); T.przejscie('pien-trzewny', 't-trzustkowo-dwunastnicza-dolna', 70, 96, 'g', 'Pień trzewny'); T.przejscie('miednica-meska', 't-biodrowa-wspolna', 640, 800, 'd', 'Miednica')
    return T
if __name__ == '__main__':
    import atlaslib; _d0 = atlaslib._d; atlaslib._d = lambda g, tol=.14: _d0(g, tol*1.9)      # lżejszy plik: zaokrąglenie obrysów 0,3 jedn.
    podklad(); naczynia().zapisz()
