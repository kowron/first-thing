#!/usr/bin/env python3
"""Tablica „nos”: nos zewnętrzny – powierzchnia i mięśnie, kości i chrząstki, otwór gruszkowaty, podstawa. Fakty: Bochenek t. IV, s. 4–9 (ryc. 1–3)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O1_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; K = {}; KS = 4. if SZKIC else 7.
class Bok(Uklad):
    def __init__(self, s, X0, Y0, zn=1): self.s, self.X0, self.Y0, self.zn = s, X0, Y0, zn; self.f = s/4.1
    def __call__(self, p): return (self.X0+self.zn*p[0]*self.s, self.Y0+p[1]*self.s)
    def g(self, g): return transform(g, lambda q: np.array([[self.X0+self.zn*a*self.s, self.Y0+b*self.s] for a, b in q]))
VA = Bok(8.7, 262, 452)            # od przodu: (u, v) mm ekranu, głowa odchylona o 8 st.
VB = Bok(8.7, 1262, 606, -1)       # od lewej: (p, y)
VC = Bok(6.7, 770, 1092)           # kości od przodu: (x, y)
VD = Bok(9.4, 238, 946)            # od dołu: (x, v) mm ekranu
ZA, OA = (-27, 27, -54, 27), PRZOD(8); ZD, OD = (-27, 27, -21, 13), PRZOD(70); ZB = (-20, 26, -56, 24)
GLB = ('#b39c86', '#e4d8c6', '#faf5ea', '#7d6750')          # warstwa pod skórą (okostna, ochrzęstna)
CH = ('#7f9aa3', '#cfe0e2', '#f8fdfc', '#4f6a75')
def rz(q, o): w = np.array([q[0], q[1]+10, q[2]-66])@o; return (float(w[0]), float(w[1]))
BL = ('#b3a693', '#ddd5c4', '#f5f0e4', '#857660')            # błona włóknista
TL = 'tluszcz'

def od_przodu(P):
    U = VA; pl = lambda q, s_=.5: U.g(k_(q, s_))
    ok = affinity.scale(Point(0, 0).buffer(1, 40), 25*U.s, 38*U.s); okno = affinity.translate(ok, U.X0, U.Y0-13*U.s).intersection(box(0, 0, 1000, 700)); K['Aokno'] = okno
    maluj_skore(P, U.X0, U.Y0, U.s, ZA, OA, okno, k=KS, rozm=16)
    # okienko po lewej stronie ciała: zdjęta skóra
    ot = pl([(1.4, -41), (5, -46.4), (10, -46), (14, -41), (16, -34), (19.4, -26), (23, -15), (25, -5), (25.4, 5), (23.6, 14), (15, 19), (6, 20.6), (1.4, 20), (.8, 14.6), (3, 13), (3.4, 9.4), (5.6, 7.6), (9, 9.4), (13, 9.6), (15.8, 7), (16.4, 2), (14.6, -2.8), (11, -4.8), (7.4, -4.4), (3.6, -7), (1, -9), (.6, -20), (.8, -32)], .4)
    K['Aot'] = ot
    if not P.sucho:
        P.bryla(ot.buffer(1.5*U.s*.55), ('#c08a70', '#eec7ae', '#fbe3d3', '#8d5f48'), r=2.4, wyp=1.3, kontur=1.1)       # brzeg przeciętej skóry
        maluj_skore(P, U.X0, U.Y0, U.s, ZA, OA, ot, k=KS, paleta=GLB)
        c = ot.buffer(3).difference(affinity.translate(ot, 2.6, 4)); P.plama(c.intersection(ot), '#4a2d1c', .32, 2.2)
    M = lambda *a, **k: miesien3(P, U.X0, U.Y0, U.s, ZA, OA, *a, k=KS, **k)
    K['pop'] = M([(17.4, 9), (16.6, 1), (14, -7.6), (8.4, -13.4), (1, -16)], [(20.6, 10), (20.4, -1), (17.4, -13), (10.8, -23), (1, -26.4)], sc=(.05, .22), n=34)                              # m. nosowy, cz. poprzeczna
    K['skrz'] = M([(8.6, 16.4), (10.4, 13.4), (11.8, 10)], [(15.4, 17.4), (16.4, 13), (16.4, 7.4)], n=16, sc=(.1, 0))                                                                            # cz. skrzydłowa
    K['obn'] = M([(2, 19.6), (1.8, 16.6), (1.4, 13.6)], [(8, 18.8), (6, 15), (3.2, 12.2)], n=12, sc=(.1, .1))                                                                                  # obniżacz przegrody
    K['dzw'] = M([(9.6, -38), (13, -26), (17, -13), (18.8, -3), (18.2, 4), (17.4, 9)], [(12.2, -38.6), (16.4, -27), (21.4, -13), (23.8, -2), (24.4, 6), (23, 14)], sc=(.05, .05), n=24)              # dźwigacz wargi górnej i skrzydła
    K['podl'] = M([(1, -20.6), (.9, -30), (1, -41)], [(5.4, -20.4), (4.6, -30), (8.6, -45)], sc=(.22, 0), n=18)                                                                                 # m. podłużny nosa
    P.kreska(U.l([(.7, -41), (.6, -30), (.7, -18), (.9, -9)]), '#8d5f48', 1.6, .45)

def od_lewej(P):
    U = VB; pl = lambda q, s_=.5: U.g(k_(q, s_)); f = U.f; kr = lambda q, w=1.3, o=.5, kol='#7a5c38': P.kreska(U.l(q), kol, w, o)
    X, Y = U.X0-66*U.s, U.Y0-10*U.s
    okno = Polygon([(500, 20), (1000, 20), (1000, 700), (500, 700)])
    maluj_skore(P, X, Y, U.s, ZB, LEWA, okno, k=KS, op=.55, cien_gl=False)
    # kość czołowa, oczodół w głębi, szczęka
    ob = Polygon([(480, -20), (1020, -20), (1020, 694), (480, 694)])
    P.bryla(pl([(52, -56), (47, -53), (49.6, -46), (49, -34), (45, -29), (36, -27), (30, -40), (30, -58), (42, -60)]), ('#6f4c33', '#a57e5b', '#cba883', '#53341f'), r=4*U.s, kontur=0)
    kosc(P, U, k_([(65.6, -74), (64.6, -66), (63.4, -59), (60.8, -53.2), (56, -52), (50.4, -50.6), (47.6, -53), (44, -57.4), (38, -60.6), (30, -62.6), (24, -62), (22, -74)], .6), 5, faktura=.3)
    szcz = k_([(56.6, -51.6), (57.4, -44.6), (60, -34.6), (61.9, -26), (60.6, -20.4), (58.2, -13.4), (57.8, -6.6), (60, -3), (64.8, -1.5), (62.6, .8), (61.2, 5), (61.4, 12), (60.8, 9.4), (20, 9.4), (24, -26), (33, -26.6), (42, -27.6), (47.6, -30.6), (50.4, -35.6), (51.4, -42), (52, -50)], .5)
    kosc(P, U, szcz, 5, faktura=.3); K['szcz'] = U.g(szcz)
    P.dolek(pl([(51.2, -48.6), (50.6, -40), (49, -33.4), (46.6, -32.4), (48.2, -40), (49.2, -48)], .4), .75, 5, '#4a2d1c')                                           # dół woreczka łzowego
    kr([(53, -49), (52.6, -42), (51.6, -35), (48.6, -29.4), (42, -26)], 2, .35)
    P.dolek(U.g(affinity.rotate(affinity.scale(Point(47, -17.6).buffer(1, 14), 1.5, 2.1), 30)), .75, 3)                                                              # otwór podoczodołowy
    for q in ([(58, 2), (57.6, 6), (57.4, 9)], [(52.6, 0), (52.2, 5), (52, 9)], [(46, 1), (45.8, 5), (45.6, 9)]): kr(q, 5, .13)
    no = k_([(60.8, -53), (60.2, -48), (62.2, -42), (65, -35.8), (68.2, -29.4), (65.6, -27.4), (61.9, -25.8), (60, -34.6), (57.4, -44.6), (56.6, -51.8)], .4)
    kosc(P, U, no, 2.6, faktura=.25, cien=None); K['Bnos'] = U.g(no)
    kr([(56.8, -51.8), (57.4, -44.6), (60, -34.6), (61.8, -26)], 1.8, .75); kr([(61, -53), (58.6, -52.3), (56, -52), (53, -51), (50.6, -50.6)], 1.8, .75)
    # błona włóknista
    bl = k_([(68, -29.6), (62, -26), (60.4, -20.4), (58, -13.4), (57.8, -7), (59.4, -3.4), (62, -1.4), (66, -.2), (72, -1.2), (76, -2.4), (80, -5), (81, -9), (79, -13), (74.4, -18.4)], .4)
    P.bryla(U.g(bl), BL, r=3*U.s, kontur=1.1, plamy=.8, cien=(2, 3, 4, .25), wlokna=[U.l([(60+i*.7, -4-i*.5), (62+i*.6, -13-i*.5), (66+i*.4, -22-i*.3)]) for i in range(20)], w_moc=.35); K['bl'] = U.g(bl)
    # tkanka podskórna skrzydła
    tl = k_([(63.4, -5.6), (60.6, -3.8), (61, -.8), (64, .8), (69, .8), (74, -.8), (76, -3), (72, -4.6), (67.6, -5.4)], .4); P.bryla(U.g(tl), TL, r=2*U.s, faktura=1.5, ziarno=5, kontur=1.1, cien=(2, 3, 3, .2)); K['tl'] = U.g(tl)
    CHR = lambda g, n, r=1.5, **k: (P.bryla(U.g(g), CH, r=r*U.s, kontur=1.5, plamy=.7, cien=(2.4, 3.6, 3.4, .34), **k), K.__setitem__(n, U.g(g)))
    prz = k_([(68.4, -29), (72, -22.6), (76, -15.6), (77.6, -12.6), (75.4, -11.6), (72, -14), (69.6, -19)], .4); CHR(prz, 'Bprz')                                                              # brzeg chrząstki przegrody
    bo = k_([(68, -29.2), (71.2, -23.2), (74.2, -17.6), (72.4, -16.4), (67.4, -16.4), (62.8, -18.2), (60.7, -20.6), (61.9, -25.6), (65, -27.4)], .4); CHR(bo, 'Bbok', 2.2)
    sk = k_([(81.2, -9.4), (79.6, -12.8), (76, -14.4), (71, -13.8), (66.4, -11.2), (64, -8.4), (65, -6.6), (69.4, -6.4), (74, -6), (77.6, -4.8), (80.2, -5.6)], .4); CHR(sk, 'Bskrz', 2.4)
    pr = k_([(80.6, -6.6), (79, -4), (76, -2.6), (72, -2), (71.6, -3), (75.4, -4), (78, -5.8)], .3); CHR(pr, 'Bprzys', 1)
    mn = [U.g(affinity.rotate(affinity.scale(Point(q).buffer(1, 16), a, b), r)) for q, a, b, r in (((61.8, -12), 1.9, 1.3, 60), ((61.2, -7.8), 1.6, 1.2, 80))]
    for g in mn: P.bryla(g, CH, r=1*U.s, kontur=1.3, cien=(2, 3, 3, .3))
    K['mn'] = mn

def kosci_przod(P):
    U = VC; f = U.f; s2 = lambda q: q+[(-x, y) for x, y in q[::-1]]; pl = lambda q, s_=.5: U.g(k_(q, s_)); kr = lambda q, w=1.3, o=.5, kol='#7a5c38': [P.kreska(U.l([(z*x, y) for x, y in q]), kol, w, o) for z in (1, -1)]
    KRG = affinity.scale(Point(0, -23).buffer(1, 40), 30, 34); cal = KRG
    kosc(P, U, cal, 9, faktura=.3, cien=None, kontur=0)
    for z in (1, -1):
        oc = pl([(z*x, y) for x, y in [(12.4, -47), (13, -40), (16.6, -33.6), (24, -30.4), (34, -31), (46, -36), (46, -62), (30, -60), (18, -55)]]); oc = oc.intersection(U.g(KRG)); P.dolek(oc, .5, 12, '#6b4a31'); P.plama(oc.buffer(-6), '#8a6644', .22, 10); K.setdefault('oc', []).append(oc)
        P.dolek(U.g(affinity.scale(Point(z*22, -20.4).buffer(1, 14), 2, 1.5)), .7, 3)
        P.dolek(pl([(z*x, y) for x, y in [(17, -14), (23, -13), (24, -5), (19, -3), (16, -8)]]), .16, 14)
        P.dolek(pl([(z*x, y) for x, y in [(11.6, -47), (11.8, -40), (14, -35), (12.6, -34.4), (10.4, -40), (10.6, -47)]], .4), .4, 4)
    for x in (3.6, 9.6, 16.6, 23.6): kr([(x, 2), (x+.3, 8), (x+.4, 15)], 5, .12)
    kr([(0, 1), (0, 14)], 1.3, .4)
    ot = k_(s2([(0, -29.4), (3.6, -28.4), (7.2, -25.4), (9.6, -19.6), (11.8, -12), (12.2, -6.4), (10, -2.8), (6.4, -1.6), (3, -2.2), (1.2, -3.4), (0, -4.4)]), .4); G = U.g(ot); K['otw'] = G
    P.bryla(G.buffer(3.4), 'kosc', r=5, kontur=0, wyp=1.4); P.bryla(G, ('#3b2116', '#6b452f', '#9c7352', '#331b10'), r=5*U.s, kontur=1.8)
    if not P.sucho:
        for z in (1, -1):                                                                                                        # małżowiny w głębi
            for q, r in (([(15, -14.6), (10, -15.6), (5.6, -14.8), (3.4, -11.6), (4.2, -8), (6.6, -7.6), (9, -9.6), (15, -10.4)], 2.2), ([(12, -26), (6, -25), (3.2, -22.4), (2.8, -18.6), (4.4, -17), (6.4, -18.6), (12, -21.4)], 1.7)):
                g = pl([(z*x, y) for x, y in q], .4).intersection(G); P.bryla(g, ('#6d4a32', '#a8815c', '#d3b28a', '#4f3220'), r=r*U.s, kontur=1.1, faktura=.8, ziarno=5, cien=(2, 3, 4, .4))
        P.bryla(pl([(-.7, -29), (.8, -29), (1.4, -20), (.9, -12), (.7, -3), (-.7, -3), (-.4, -12), (.1, -20)], .4).intersection(G), ('#8a6644', '#cfae82', '#efd9b4', '#5e4028'), r=.8*U.s, kontur=1.1, cien=(3, 3, 4, .5))
        P.plama(G.difference(affinity.translate(G, 7, 9)), '#2a140a', .45, 5)
    no = [k_([(z*x, y) for x, y in [(0, -52.6), (3.4, -52.4), (3, -47), (3.4, -41), (5.4, -33), (7.3, -25.5), (4, -28), (.2, -29.4), (0, -40)]], .4) for z in (-1, 1)]
    for g in no: kosc(P, U, g, 2.6, faktura=.25, cien=(1, 1.5, 2, .2), kontur=1.4)
    K['Cnos'] = [U.g(g) for g in no]
    kr([(3.4, -52.4), (7, -51.4), (11, -50.4)], 1.6, .7); kr([(3.4, -52.4), (0, -52.6)], 1.6, .7)
    kol = k_(s2([(0, -5.6), (.9, -4), (1.7, -1.6), (3, .2), (0, 1.8)]), .3); kosc(P, U, kol, 1.2, cien=(2, 3, 3, .4), kontur=1.4); K['kol'] = U.g(kol)

def podstawa(P):
    U = VD; f = U.f; pl = lambda q, s_=.4: U.g(k_(q, s_))
    okno = U.g(affinity.scale(Point(0, -4).buffer(1, 40), 24.6, 15.6)); K['Dokno'] = okno; r3 = lambda q: [rz(a, OD) for a in q]
    maluj_skore(P, U.X0, U.Y0, U.s, ZD, OD, okno, k=KS, rozm=12)
    noz = [(3.2, 2.6), (3.2, -2), (3.8, -6), (5.6, -7.6), (7.6, -6.6), (9.2, -3), (9.6, 1), (8, 3.4), (5.4, 3.8)]; K['Dn'] = [pl([(z*x, y) for x, y in noz]) for z in (-1, 1)]
    # strona lewa ciała: skóra zdjęta, widać chrząstki
    ot = pl([(.3, 3.4), (.3, -4), (.3, -15), (4, -15), (8.4, -13.4), (13, -9.6), (16.6, -4.4), (17.6, .4), (16, 4.4), (12, 6), (8.6, 5.2), (5.4, 5), (2.6, 4.6)]).difference(K['Dn'][1].buffer(5)); K['Dot'] = ot
    if not P.sucho:
        maluj_skore(P, U.X0, U.Y0, U.s, ZD, OD, ot, k=KS, paleta=GLB); P.plama(ot.difference(affinity.translate(ot, 2.4, 3.6)), '#4a2d1c', .3, 2.2)
    tl = pl([(13.6, -5), (16.2, -3), (17, .6), (15.4, 4), (12, 5.4), (9.2, 4.6), (10.6, 1), (11.4, -3)]); P.bryla(tl, TL, r=1.8*U.s, faktura=1.5, ziarno=5, kontur=1.1); K['Dtl'] = tl
    CHR = lambda g, r: P.bryla(g, CH, r=r*U.s, kontur=1.5, plamy=.6, cien=(2.4, 3.6, 3.4, .34))
    g = pl([(-.1, 3), (-.1, -13.6), (.9, -13.4), (1, -4), (1.2, 3)], .3); CHR(g, .8); K['Dprz'] = g
    boc = U.g(szereg(r3([(3.6, -6.2, 81.4), (6.4, -8, 80.4), (9.8, -9, 76.4), (12.4, -9.4, 71.6), (13.4, -9, 67)]), [1.5, 2.1, 2.3, 1.9, .8], .4)); CHR(boc, 2); K['Dboc'] = boc
    prz = U.g(szereg(r3([(2.7, .8, 67), (2.1, -1.2, 72), (2.1, -3.4, 77.4), (2.8, -5.6, 80.8), (4.6, -7, 81.4)]), [1.2, .85, .9, 1.2, 1.5], .4)); CHR(prz, 1); K['Dprzys'] = prz
    if not P.sucho:
        nk = K['Dn'][1]; P.bryla(nk.buffer(5), ('#c08a70', '#eec7ae', '#fbe3d3', '#8d5f48'), r=2.4, wyp=1.2, kontur=1.1, cien=(1.5, 2, 2.5, .3)); maluj_skore(P, U.X0, U.Y0, U.s, ZD, OD, nk, k=KS); K['Dskw'] = nk.buffer(5).difference(nk)
        P.bryla(ot.buffer(3).difference(ot.buffer(.2)).difference(nk.buffer(5)), ('#c08a70', '#eec7ae', '#fbe3d3', '#8d5f48'), r=1.6, wyp=1.2, kontur=1)
        rnd = random.Random(4)                                                                                                      # włosy nozdrzy
        for z in (-1, 1):
            rg = K['Dn'][0 if z < 0 else 1].exterior; c = K['Dn'][0 if z < 0 else 1].centroid
            for i in range(26):
                q = rg.interpolate(rnd.random(), normalized=True); d = .16+rnd.random()*.16; a = (q.x+(c.x-q.x)*d+rnd.uniform(-3, 3), q.y+(c.y-q.y)*d); b = (q.x+(c.x-q.x)*d*1.9+rnd.uniform(-5, 5), q.y+(c.y-q.y)*d*1.9)
                P.kreska([(q.x, q.y), a, b], '#4b3022', 1.1, .7)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); tlo0 = None if BEZ_TLA else P.im.copy()
    od_przodu(P); od_lewej(P)
    zanik(P, tlo0, box(930, -20, 1100, 720), 22); zanik(P, tlo0, box(480, -60, 1100, 22), 16); zanik(P, tlo0, box(480, 648, 1100, 790), 24)
    kosci_przod(P)
    if not BEZ_TLA:
        kr = affinity.scale(Point(770, 938).buffer(1, 40), 164, 214); zanik(P, tlo0, box(480, 700, 1100, 1300).difference(kr), 13)
    podstawa(P)
    P.zapisz('nos'); return P

def dane():
    T = Tablica('nos', 'Nos zewnętrzny', H, 'nos', 'nasus externus', 'okolica nosa', uklad='o')
    T.widok('przod', 'Powierzchnia i mięśnie', 0, 0, 500, 700, 'od przodu; po lewej stronie ciała zdjęta skóra', (214, 676, 's'))
    T.widok('bok', 'Kości i chrząstki', 500, 0, 500, 700, 'od strony lewej', (880, 690, 's'))
    T.widok('kosci', 'Otwór gruszkowaty', 540, 712, 460, 488, 'kości od przodu', (770, 1172, 's'))
    T.widok('podstawa', 'Podstawa nosa', 0, 712, 540, 488, 'od dołu; po lewej stronie ciała odsłonięte chrząstki', (238, 1150, 's'))
    ob = lambda i, U, q, w, z=5, **k: T.obszar(i, [U.g(k_(a, .4)) for a in q] if isinstance(q[0], list) else U.g(k_(q, .4)), w=w, z=z, **k); od = lambda q: [(-x, y) for x, y in q]
    li = lambda i, U, q, w, **k: T.linia(i, U.l(q), w=w, **k)
    # ===== od przodu (na rysunku lewa połowa = prawa strona ciała, ze skórą)
    A_, a = VA, 'przod'; ot = K['Aot'].buffer(2)
    ob('o-nasada-nosa', A_, [(-8.6, -47), (0, -48.4), (8.6, -47), (7, -41), (6, -36.4), (0, -35.6), (-6, -36.4), (-7, -41)], a, 5, pod=ot)
    ob('o-grzbiet-nosa', A_, [(-3, -37.6), (0, -38), (3, -37.6), (3.2, -22), (4.8, -7), (0, -6), (-4.8, -7), (-3.2, -22)], a, 6, pod=ot)
    BOCZ = [(-3.1, -38), (-3.3, -22), (-5, -7), (-7.6, -4), (-8, 8), (-10.4, 9.6), (-13.6, 10.2), (-16.4, 8), (-17.6, 2.6), (-16.2, -3), (-14, -12), (-11.4, -24), (-8.4, -37)]
    ob('o-powierzchnie-boczne-nosa', A_, [BOCZ, od(BOCZ)], a, 4, pod=ot)
    SKRZ = [(-7.8, -4.8), (-11.6, -5.3), (-15.2, -2.4), (-17.2, 2.6), (-16.2, 7.6), (-13.6, 10), (-10.4, 9.4), (-8, 6.8), (-7.2, 1)]
    ob('o-skrzydla-nosa', A_, [SKRZ, od(SKRZ)], a, 6, pod=ot); ob('o-koniec-nosa', A_, [(0, -6.4), (5.6, -4.8), (7.2, 0), (6.8, 5.6), (3.6, 9.4), (0, 10.4), (-3.6, 9.4), (-6.8, 5.6), (-7.2, 0), (-5.6, -4.8)], a, 6, pod=ot)
    for z in (1, -1):
        q = lambda pts: [(z*x, y) for x, y in pts]
        if z < 0:
            li('o-brzegi-boczne-nosa', A_, q([(8.6, -37.6), (11.2, -25), (14, -13), (16.6, -4.2)]), a, rys=('#a9785c', 2, 'kreski')); li('o-bruzda-nosowo-wargowa', A_, q([(18, 2), (20.8, 7), (23.4, 12.6), (24.4, 17)]), a)
            li('o-bruzda-nosowo-skrzydlowa', A_, q([(16.6, -4), (17.8, 0), (18, 4), (17, 8.6)]), a)
        li('o-rowek-skrzydlowy', A_, q([(7.8, -5.2), (11, -5.8), (14, -4.2), (16, -1.4)]), a) if z < 0 else None
    T.obszar('o-warstwa-skorna-zewnetrzna', K['Aot'].buffer(6).difference(K['Aot'].buffer(-1)), w=a, z=7)
    T.obszar('o-czesc-poprzeczna-mn', K['pop'], w=a, z=5, pod=[K['dzw'], K['podl']]); T.obszar('o-czesc-skrzydlowa-mn', K['skrz'], w=a, z=6, pod=K['dzw']); T.obszar('o-obnizacz-przegrody', K['obn'], w=a, z=6)
    T.obszar('o-dzwigacz-wargi-skrzydla', K['dzw'], w=a, z=6); T.obszar('o-m-podluzny-nosa', K['podl'], w=a, z=6)
    # ===== od lewej
    B_, b = VB, 'bok'
    T.obszar('o-kosci-nosowe', K['Bnos'], w=b, z=5); ob('o-wyrostek-czolowy-szczeki', B_, [(56.6, -51.6), (57.4, -44.6), (60, -34.6), (61.9, -26), (60.8, -21), (54, -25), (49.4, -30), (50.8, -35.6), (51.4, -42), (52, -50)], b, 4, pod=K['Bnos'])
    ch = [K['Bbok'], K['Bskrz'], K['Bprzys']]
    T.obszar('o-blona-wloknista-nosa', K['bl'], w=b, z=4, pod=ch+[K['Bprz'], K['tl'], K['Bnos']]+K['mn']); T.obszar('o-chrzastka-przegrody-nosa', K['Bprz'], w=b, z=5, pod=ch)
    T.obszar('o-chrzastka-boczna-nosa', K['Bbok'], w=b, z=5); T.obszar('o-odnoga-boczna', K['Bskrz'], w=b, z=6, pod=K['Bprzys']); T.obszar('o-odnoga-przysrodkowa', K['Bprzys'], w=b, z=6); T.obszar('o-chrzastki-skrzydlowe-mniejsze', K['mn'], w=b, z=6)
    li('o-cbn-brzeg-gorny', B_, [(67.8, -29), (65, -27.3), (61.9, -25.5), (60.8, -20.9)], b, z=7); li('o-cbn-brzeg-przysrodkowy', B_, [(68, -29), (71.2, -23.2), (74.1, -17.8)], b, z=7); li('o-cbn-brzeg-dolny', B_, [(74, -17.3), (72.4, -16.4), (67.4, -16.4), (62.8, -18.2), (60.9, -20.4)], b, z=7)
    WC = [(61.9, -25.8), (60.6, -20.4), (58.2, -13.4), (57.8, -6.6), (60, -3)]; li('o-wciecie-nosowe', B_, WC, b, z=6)
    # ===== kości od przodu
    C_, c = VC, 'kosci'
    T.obszar('o-otwor-gruszkowaty', K['otw'], w=c, z=4, pod=K['kol']); T.obszar('o-kolec-nosowy-przedni', K['kol'], w=c, z=7); T.obszar('o-kosci-nosowe', K['Cnos'], w=c, z=5)
    WY = [(3.6, -52), (10.8, -50.6), (12.2, -47), (12.8, -40), (16, -33.8), (15.4, -27), (9, -20.8), (7.4, -25.5), (5.4, -33), (3.4, -41), (3.2, -47)]; ob('o-wyrostek-czolowy-szczeki', C_, [WY, od(WY)], c, 4, pod=K['Cnos']+[K['otw']])
    WG = [(7.5, -25), (9.7, -19.6), (11.9, -12), (12.3, -6.4), (10, -2.7), (6.4, -1.5), (3.2, -2)]; li('o-wciecie-nosowe', C_, WG, c, z=6); li('o-wciecie-nosowe', C_, od(WG), c, z=6)
    # ===== podstawa
    D_, d = VD, 'podstawa'; dn = K['Dn']; po = [(0, -15), (5, -14.6), (9.4, -12.8), (13.6, -9.4), (16.8, -4.4), (17.8, .6), (16.4, 4.8), (12, 6.4), (7, 5.4), (0, 4.8)]
    ob('o-podstawa-nosa', D_, po+od(po)[::-1], d, 3); T.obszar('o-nozdrza-przednie', dn, w=d, z=6)
    ob('o-czesc-bloniasta', D_, [(-2.9, 4), (-2.8, -2), (-3.4, -6), (-2.6, -8.6), (0, -9.4), (2.6, -8.6), (3.2, -6), (2.8, -2), (2.9, 4), (0, 4.6)], d, 5, pod=dn)
    T.obszar('o-odnoga-boczna', K['Dboc'], w=d, z=7, pod=K['Dprzys']); T.obszar('o-odnoga-przysrodkowa', K['Dprzys'], w=d, z=7); T.obszar('o-chrzastka-przegrody-nosa', K['Dprz'], w=d, z=6)
    T.obszar('o-warstwa-skorna-wewnetrzna', dn[1].buffer(6).difference(dn[1]), w=d, z=8)
    T.obszar('o-wlosy-nozdrzy', [g.difference(g.buffer(-9)) for g in dn], w=d, z=7)
    SD = [(-9.4, -8), (-13, -9.2), (-16.8, -4.4), (-17.8, .6), (-16.4, 4.8), (-12, 6.2), (-9.4, 4.6), (-10.4, 1), (-10.2, -4)]; ob('o-skrzydla-nosa', D_, SD, d, 4); ob('o-koniec-nosa', D_, [(-7.6, -13.8), (0, -15), (7.6, -13.8), (7, -9.6), (3, -9.6), (0, -9.8), (-3, -9.6), (-7, -9.6)], d, 4, pod=[K['Dot'], K['Dboc'], K['Dprzys'], K['Dprz']])
    # ===== podpisy
    P_ = lambda i, w, x, y, k, U=None, cel=None, p=1, n=None: T.podpis(i, x, y, k, U(cel) if cel else None, p, n=n, w=w)
    L_ = 74
    P_('o-nasada-nosa', a, L_, 92, 'p', A_, (-4, -41)); P_('o-grzbiet-nosa', a, L_, 176, 'p', A_, (-1.4, -26)); P_('o-powierzchnie-boczne-nosa', a, L_, 262, 'p', A_, (-9, -17), n='powierzchnia boczna'); P_('o-skrzydla-nosa', a, L_, 432, 'p', A_, (-13.4, 3), n='skrzydło nosa')
    P_('o-rowek-skrzydlowy', a, L_, 354, 'p', A_, (-13, -4.9)); P_('o-bruzda-nosowo-wargowa', a, 48, 512, 'p', A_, (-20.4, 6)); P_('o-koniec-nosa', a, L_, 596, 'p', A_, (-3.6, 5.6)); P_('o-bruzda-nosowo-skrzydlowa', a, L_, 556, 'p', A_, (-17.9, 3.4), 2); P_('o-brzegi-boczne-nosa', a, L_, 308, 'p', A_, (-13.4, -15.4), 2, 'brzeg boczny')
    P_('o-m-podluzny-nosa', a, 512, 66, 'l', A_, (4.6, -39)); P_('o-dzwigacz-wargi-skrzydla', a, 512, 156, 'l', A_, (15.4, -27)); P_('o-czesc-poprzeczna-mn', a, 512, 266, 'l', A_, (11.4, -16.6), n='m. nosowy, część poprzeczna'); P_('o-czesc-skrzydlowa-mn', a, 512, 622, 'l', A_, (13.4, 13), n='m. nosowy, część skrzydłowa')
    P_('o-obnizacz-przegrody', a, 432, 714, 'l', A_, (4.4, 17)); P_('o-warstwa-skorna-zewnetrzna', a, 512, 22, 'l', A_, (9, -46.4), 2, 'skóra (warstwa zewnętrzna)')
    R_ = 930
    P_('o-kosci-nosowe', b, 652, 196, 'p', B_, (62.6, -40), n='kość nosowa') if False else P_('o-kosci-nosowe', b, R_, 80, 'l', B_, (61.4, -47), n='kość nosowa')
    P_('o-wyrostek-czolowy-szczeki', b, R_, 170, 'l', B_, (54.8, -40)); P_('o-chrzastka-boczna-nosa', b, R_, 270, 'l', B_, (65.4, -22)); P_('o-chrzastki-skrzydlowe-mniejsze', b, R_, 370, 'l', B_, (61.4, -12.4)); P_('o-chrzastka-skrzydlowa-wieksza', b, R_, 470, 'l', B_, (69, -9.6), n='chrząstka skrzydłowa większa')
    P_('o-blona-wloknista-nosa', b, R_, 570, 'l', B_, (59.6, -9.4)); P_('o-chrzastka-przegrody-nosa', b, 588, 392, 'p', B_, (75.6, -15), 2); P_('o-odnoga-przysrodkowa', b, 548, 622, 's', B_, (78.4, -3.8), 2); P_('o-wciecie-nosowe', b, R_, 420, 'l', B_, (58, -11), 2)
    P_('o-cbn-brzeg-gorny', b, R_, 220, 'l', B_, (64.4, -27), 3, 'brzeg górny'); P_('o-cbn-brzeg-przysrodkowy', b, 600, 340, 'p', B_, (71.6, -22.4), 3, 'brzeg przyśrodkowy'); P_('o-cbn-brzeg-dolny', b, R_, 320, 'l', B_, (66, -16.7), 3, 'brzeg dolny')
    P_('o-kosci-nosowe', c, R_, 780, 'l', C_, (4, -36)); P_('o-wyrostek-czolowy-szczeki', c, R_, 850, 'l', C_, (10, -36)); P_('o-otwor-gruszkowaty', c, R_, 940, 'l', C_, (2.4, -19)); P_('o-wciecie-nosowe', c, R_, 1010, 'l', C_, (12.2, -8)); P_('o-kolec-nosowy-przedni', c, R_, 1085, 'l', C_, (.8, -1.2))
    M_ = 488
    P_('o-odnoga-przysrodkowa', d, M_, 772, 'l', D_, (2.6, -7)); P_('o-odnoga-boczna', d, M_, 852, 'l', D_, (11.4, -8)); P_('o-warstwa-skorna-wewnetrzna', d, M_, 1010, 'l', D_, (8.6, 3.6), 2)
    P_('o-podstawa-nosa', d, L_, 800, 'p', D_, (-9, -11)); P_('o-nozdrza-przednie', d, L_, 912, 'p', D_, (-7, -1), n='nozdrze przednie'); P_('o-wlosy-nozdrzy', d, L_, 990, 'p', D_, (-8.6, 1.6), 2); P_('o-czesc-bloniasta', d, 238, 1078, 's', D_, (-1.4, 2)); P_('o-chrzastka-przegrody-nosa', d, 238, 746, 's', D_, (.4, -9), 2)
    t = lambda n, U, x, y, k, cel, la=None, p=2: T.napis_tla(n, x, y, k, U(cel), la, p)
    t('kość czołowa', B_, 830, 60, 's', (56, -60), 'os frontale'); t('oczodół', B_, 900, 210, 's', (41, -44), 'orbita'); t('szczęka', B_, 850, 540, 's', (47, -9), 'maxilla'); t('tkanka podskórna', B_, 760, 664, 'l', (68, -1.6), 'tela subcutanea'); t('dół woreczka łzowego', B_, 880, 290, 's', (49.6, -40), 'fossa sacci lacrimalis', 3)
    t('tkanka podskórna', D_, M_, 930, 'l', (14.6, .4), 'tela subcutanea'); t('przegroda nosa', C_, 600, 880, 'p', (.6, -18), 'septum nasi osseum'); t('małżowiny nosowe', C_, 600, 960, 'p', (-6.4, -11.4), 'conchae nasales'); t('szew międzynosowy', C_, 600, 800, 'p', (0, -40), 'sutura internasalis', 3)
    return T
if __name__ == '__main__': podklad(); dane().zapisz()
