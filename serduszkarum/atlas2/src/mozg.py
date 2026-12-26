#!/usr/bin/env python3
"""Tablica 11 „mozg”: podstawa mózgowia z kołem tętniczym + lewa półkula z boku i od strony przyśrodkowej. Fakty: Bochenek t. V, s. 269, 274–280, 305–309."""
from _T4_wspolne import *
SZKIC, BEZ_TLA = '--szkic' in sys.argv, '--naczynia' in sys.argv
H = 1200
CM = 47.
def B(p): return (500+p[0]*CM, 40+p[1]*CM)                     # podstawa: x = cm w bok (+ = lewa strona ciała), y = cm od bieguna czołowego
def BL(p): return (500-p[0]*CM, 40+p[1]*CM)
SB = 24.6
def L(p): return (52+p[0]*SB, 890+p[1]*SB)                     # bok lewej półkuli (przód w lewo)
def M(p): return (948-p[0]*SB, 890+p[1]*SB)                    # powierzchnia przyśrodkowa (przód w prawo)
b = lambda q: [B(p) for p in q]; bl = lambda q: [BL(p) for p in q]
l_ = lambda q: [L(p) for p in q]; m_ = lambda q: [M(p) for p in q]
K = {}

# ------------------------------------------------ podstawa: kształty w cm (strona dodatnia; ujemna = odbicie)
CZOLO = [(.13, .55), (.45, .12), (1.3, -.02), (2.5, .15), (3.7, .75), (4.8, 1.8), (5.5, 3.1), (5.85, 4.4), (5.95, 5.6), (5.3, 6.5), (4.0, 6.8), (2.6, 6.6), (1.7, 6.5), (.9, 6.3), (.38, 5.9), (.21, 4.8), (.17, 2.5)]
SKRON = [(1.75, 5.6), (2.35, 4.75), (3.3, 4.15), (4.5, 4.15), (5.6, 4.7), (6.35, 5.8), (6.8, 7.3), (7.0, 9.2), (6.75, 11.4), (6.0, 13.4), (4.8, 15.2), (3.2, 16.5), (1.7, 17.0), (.6, 16.85), (.15, 16.2), (.12, 14.0),
         (.35, 12.2), (1.0, 10.8), (1.7, 9.6), (1.85, 8.6), (1.45, 7.7), (1.35, 6.7)]
POTYL = [(2.0, 8.9), (3.0, 9.2), (4.3, 9.0), (5.6, 8.9), (6.8, 8.7), (7.0, 9.4), (6.75, 11.4), (6.0, 13.4), (4.8, 15.2), (3.2, 16.5), (1.7, 17.0), (.6, 16.85), (.15, 16.2), (.12, 14.0), (.3, 12.4), (.95, 11.0), (1.6, 9.8)]
PRZEKROJ_S = [(2.05, 7.35), (2.9, 7.0), (4.2, 7.05), (5.5, 7.15), (6.45, 7.35), (6.95, 8.3), (6.98, 9.2), (6.0, 9.45), (4.6, 9.5), (3.2, 9.55), (2.2, 9.2), (1.85, 8.4)]
WYSPA = [(2.3, 6.4), (3.3, 5.75), (4.6, 5.6), (5.6, 5.9), (6.1, 6.7), (5.9, 7.7), (4.4, 7.9), (2.9, 7.7), (2.2, 7.1)]
MOZDZEK = [(-.55, 11.75), (-1.3, 11.05), (-2.4, 10.35), (-3.6, 10.0), (-4.8, 10.35), (-5.6, 11.4), (-5.65, 12.7), (-5.0, 13.9), (-3.8, 14.8), (-2.4, 15.2), (-1.1, 15.05), (-.35, 14.5), (-.15, 13.4), (-.2, 12.3)]
MOST = [(0, 8.98), (.45, 8.8), (1.15, 8.82), (1.85, 9.2), (2.4, 9.75), (2.55, 10.35), (2.2, 10.95), (1.5, 11.3), (.75, 11.42), (0, 11.42), (-.75, 11.42), (-1.5, 11.3), (-2.2, 10.95), (-2.55, 10.35), (-2.4, 9.75), (-1.85, 9.2), (-1.15, 8.82), (-.45, 8.8)]
RDZEN_P = [(.95, 11.25), (1.2, 11.9), (1.16, 12.7), (.95, 13.5), (.78, 14.3), (.76, 14.75), (0, 14.85), (-.76, 14.75), (-.78, 14.3), (-.95, 13.5), (-1.16, 12.7), (-1.2, 11.9), (-.95, 11.25), (0, 11.2)]
KONAR = [(.22, 8.95), (.42, 8.2), (.95, 7.55), (1.65, 7.3), (2.0, 7.9), (2.0, 8.7), (1.6, 9.2), (.9, 9.1)]

g_czolo = [ksztalt(b(CZOLO)), ksztalt(bl(CZOLO))]
g_skron = ksztalt(bl(SKRON)); g_potyl = ksztalt(b(POTYL)); g_przekroj = ksztalt(b(PRZEKROJ_S)); g_wyspa = ksztalt(b(WYSPA))
g_mozdzek = ksztalt(b(MOZDZEK)); g_most = ksztalt(b(MOST)); g_rdzen = ksztalt(b(RDZEN_P)); g_konar = [ksztalt(b(KONAR)), ksztalt(bl(KONAR))]

BR_CZ = [([(.75, .7), (.72, 2.2), (.85, 4.0), (1.15, 5.8)], 1.5),                      # bruzda węchowa
         ([(2.3, 1.2), (2.2, 2.6), (2.7, 3.7), (2.4, 5.2)], 1.), ([(4.0, 2.0), (3.8, 3.2), (4.0, 4.6)], 1.), ([(2.7, 3.6), (3.8, 3.3)], 1.)]
BR_SK = [([(2.7, 5.9), (2.5, 7.4), (2.75, 9.0), (2.5, 10.6)], 1.3), ([(4.3, 5.1), (4.7, 6.4), (4.3, 7.8), (4.9, 9.4)], 1.), ([(4.7, 6.4), (5.8, 6.9)], 1.), ([(4.3, 7.8), (3.4, 8.3)], .8)]
BR_PO = [([(2.75, 9.4), (2.5, 10.7), (2.7, 11.9), (2.0, 13.4), (2.1, 14.8)], 1.3), ([(4.8, 9.3), (5.1, 10.5), (4.2, 11.7)], 1.), ([(2.7, 11.9), (3.7, 12.6), (3.4, 13.8)], 1.), ([(1.0, 12.4), (1.2, 13.6), (.7, 15.0)], 1.)]
def pola():
    if K.get('pola'): return
    K['pola'] = 1
    K['p_czP'] = Pole(g_czolo[0], [(b(q), s) for q, s in BR_CZ], 41, seed=3)
    K['p_czL'] = Pole(g_czolo[1], [(bl(q), s) for q, s in BR_CZ], 41, seed=8)
    K['p_sk'] = Pole(g_skron, [(bl(q), s) for q, s in BR_SK], 41, seed=5)
    K['p_po'] = Pole(g_potyl, [(b(q), s) for q, s in BR_PO], 41, seed=6)
    K['p_bok'] = Pole(g_bok, [(l_(q), s) for q, s in BR_BOK], 25, seed=4, d=1.5)
    K['p_prz'] = Pole(g_prz, [(m_(q), s) for q, s in BR_PRZ], 25, seed=2, d=1.5)

# ------------------------------------------------ półkula z boku i od strony przyśrodkowej (cm: od bieguna czołowego, od góry)
BOK = [(.15, 6.1), (.2, 4.5), (1.0, 2.7), (2.6, 1.25), (4.9, .35), (7.5, .0), (10, .2), (12.4, 1.05), (14.6, 2.6), (16.2, 4.6), (16.95, 6.5), (16.7, 7.9), (15.6, 8.6), (14.0, 8.75), (12.6, 8.9), (11.2, 9.45), (9.4, 10.15), (7.4, 10.7),
       (5.7, 10.75), (4.5, 10.15), (4.0, 9.2), (4.15, 8.45), (3.4, 8.15), (2.0, 7.85), (.8, 7.2)]
SYLV = [(4.15, 8.5), (4.8, 7.95), (5.7, 7.6), (6.9, 7.0), (8.0, 6.72), (9.2, 6.15), (10.4, 5.85), (11.3, 5.25), (11.7, 4.6), (12.3, 4.2)]
BR_BOK = [(SYLV, 2.2), ([(5.5, 7.55), (5.5, 6.2)], 1.), ([(5.0, 7.7), (4.0, 6.9)], 1.),
          ([(8.95, .1), (8.55, 1.4), (8.75, 2.6), (8.05, 3.8), (7.85, 5.0), (7.45, 6.2)], 1.5), ([(7.15, .9), (6.85, 2.2), (6.7, 3.6), (6.3, 5.2)], 1.2),
          ([(10.6, .8), (10.1, 2.1), (10.1, 3.4), (9.2, 5.1)], 1.2), ([(10.2, 3.0), (11.8, 2.5), (13.4, 2.9), (14.8, 4.1)], 1.2),
          ([(6.7, 1.8), (4.7, 1.95), (2.9, 2.75), (1.5, 3.9)], 1.2), ([(6.5, 4.1), (5.0, 4.1), (3.4, 4.6), (1.9, 5.6)], 1.2),
          ([(4.9, 9.4), (6.6, 8.5), (8.8, 7.75), (11.0, 6.9), (12.9, 5.6), (13.3, 4.6)], 1.3), ([(5.8, 10.0), (7.6, 9.55), (10, 8.7), (12.2, 7.9), (14, 7.3)], 1.), ([(15.4, 5.2), (15.1, 6.2), (15.5, 7.3)], 1.)]
PRZ = [(.15, 6.1), (.2, 4.5), (1.0, 2.7), (2.6, 1.25), (4.9, .35), (7.5, .0), (10, .2), (12.4, 1.05), (14.6, 2.6), (16.2, 4.6), (16.95, 6.5), (16.75, 7.9), (15.6, 8.65), (14.0, 8.8), (12.4, 8.9), (10.8, 9.35), (9.2, 9.95), (7.4, 10.45),
       (5.9, 10.4), (4.9, 9.7), (4.75, 8.8), (5.3, 8.1), (5.2, 7.3), (4.0, 7.35), (2.4, 7.5), (.9, 7.1)]
BR_PRZ = [([(4.5, 6.6), (3.0, 5.4), (3.1, 3.6), (4.9, 2.35), (7.6, 1.95), (10.2, 2.1), (10.9, .8)], 1.4), ([(14.5, 2.4), (13.4, 4.2), (12.5, 5.8)], 1.6), ([(16.7, 6.3), (14.9, 5.8), (13.2, 6.3), (12.2, 6.2)], 1.6),
          ([(11.0, 2.7), (12.3, 3.7)], 1.), ([(9.6, .1), (9.3, 1.1)], 1.), ([(15.8, 7.6), (13, 7.6), (10, 8.4), (7.4, 8.9)], 1.2), ([(1.3, 6.4), (2.9, 6.6), (4.2, 6.7)], 1.), ([(2.2, 2.9), (1.4, 4.5)], 1.)]
g_bok = ksztalt(l_(BOK)); g_prz = ksztalt(m_(PRZ))
CC = [(5.6, 6.15), (4.7, 5.85), (4.35, 5.0), (4.75, 4.15), (6.2, 3.6), (8.2, 3.45), (10.2, 3.85), (11.4, 4.6), (11.75, 5.3)]     # ciało modzelowate (oś)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA)
    pola()
    P.bryla  # skrót czytelności
    # ========== PODSTAWA
    calosc = unary_union(g_czolo+[g_skron, g_potyl, g_przekroj, g_wyspa]).buffer(6).buffer(-6)
    P.cien(calosc, 10, 16, 18, .30)
    srodek = ksztalt(b([(-1.8, 6), (0, 5.5), (1.8, 6), (2.3, 9), (1.2, 11), (.5, 13), (.4, 16), (-.4, 16), (-.5, 13), (-1.2, 11), (-2.3, 9)]))
    P.bryla(srodek, ('#7d6256', '#b79d8d', '#d8c3b3', '#5d463c'), r=16, kontur=0)
    for g, p in ((g_czolo[0], 'p_czP'), (g_czolo[1], 'p_czL')): kora(P, K[p], r=95, wyp=.55)
    # wyspa w dole bocznym (strona z odciętym biegunem skroniowym)
    P.cien(g_wyspa, -3, -4, 8, .45)
    P.bryla(g_wyspa, KORA, r=22, wyp=.5, kontur=1.2, cien=(0, 0, 7, .4))
    P.plama(g_wyspa, '#8d6a5c', .30, 6)
    for q, r in (([(2.75, 7.05), (2.9, 6.6), (3.1, 6.1)], (7, 9, 7)), ([(3.0, 7.2), (3.5, 6.6), (3.95, 5.95)], (7, 10, 8)), ([(3.3, 7.3), (4.2, 6.75), (4.85, 6.0)], (7, 10, 8)), ([(3.7, 7.35), (4.8, 6.95), (5.6, 6.35)], (7, 10, 8))):
        P.bryla(szereg(b(q), list(r)), ('#7d6054', '#bf9f8e', '#dfc7b6', '#553e35'), r=8, wyp=.8, kontur=1., konturop=.6, cien=(2, 3, 4, .35))
    # płat potyliczno-skroniowy po stronie odsłoniętej + przekrój
    kora(P, K['p_po'], r=80, wyp=.55, cien=(4, 6, 8, .3))
    P.bryla(g_przekroj, KORA, r=9, wyp=.6, kontur=1.5, cien=(4, 6, 7, .4))
    zat = [[(2.35, 9.5), (2.5, 9.0), (2.75, 8.75)], [(4.0, 9.55), (4.1, 9.0), (3.85, 8.6)], [(5.5, 9.5), (5.35, 8.95), (5.5, 8.5)], [(6.98, 8.75), (6.4, 8.55), (6.0, 8.65)], [(6.8, 7.75), (6.25, 7.85), (5.75, 7.7)], [(4.9, 7.05), (4.8, 7.5), (4.95, 7.85)], [(3.75, 7.0), (3.8, 7.35)]]
    kora_ = unary_union([g_przekroj.buffer(-1).difference(g_przekroj.buffer(-13))]+[szereg(b(q), [13]*(len(q)-1)+[10]) for q in zat]).intersection(g_przekroj)
    biala = gladko(g_przekroj.buffer(-2).difference(kora_).buffer(0), 5)
    P.bryla(g_przekroj.buffer(-2), ISTOTA_S, r=5, wyp=.3, kontur=0, faktura=.06, ziarno=4)
    P.bryla(biala, ISTOTA_B, r=6, wyp=.35, kontur=.8, konturop=.4, faktura=.10, ziarno=5, plamy=1)
    for q in zat: P.bryla(szereg(b(q), [2.6]*(len(q)-1)+[1.2]), ('#4d3229', '#6d4a3d', '#8a6455', '#3c261f'), r=2, wyp=-.4, kontur=.5)
    # róg dolny komory bocznej ze splotem naczyniówkowym, hipokamp
    K['rog'] = ksztalt(b([(2.55, 7.75), (2.95, 7.6), (3.3, 7.85), (3.45, 8.4), (3.3, 8.95), (3.0, 9.05), (3.02, 8.5), (2.8, 8.1)]))
    P.bryla(ksztalt(b([(2.1, 7.85), (2.55, 7.7), (2.85, 8.15), (2.95, 8.8), (2.7, 9.1), (2.25, 8.9), (2.0, 8.4)])), ISTOTA_S, r=9, wyp=.7, kontur=1)
    P.bryla(K['rog'], ('#4d3229', '#7b5648', '#a27c6c', '#3c261f'), r=5, wyp=-.6, kontur=1.2)
    spl = szereg(b([(2.72, 7.9), (3.02, 8.05), (3.18, 8.45), (3.16, 8.85)]), [6, 7.5, 7, 4.5])
    P.bryla(spl, ('#8e2f33', '#cf6f6b', '#f3b4a6', '#6f2226'), r=6, faktura=3.2, ziarno=3.4, kontur=.9)
    # biegun skroniowy strony nienaruszonej
    kora(P, K['p_sk'], r=90, wyp=.6, cien=(5, 8, 9, .38))
    P.kreska(bl([(1.62, 5.95), (2.15, 6.35), (2.35, 7.0), (2.1, 7.7)]), '#5b4238', 3, .5)      # bruzda haka
    # ---- twory pośrodkowe
    for s, f in ((1, b), (-1, bl)):
        # opuszka i pasmo węchowe
        P.bryla(szereg(f([(.72, 1.95), (.70, 2.6), (.74, 3.2), (.86, 4.2), (1.05, 5.3), (1.35, 6.1)]), [5.5, 10, 8, 4.6, 4.6, 7]), PIEN, r=7, cien=(3, 4, 4, .35), kontur=1.2)
        # istota dziurkowana przednia
        P.plama(ksztalt(f([(.95, 6.4), (1.5, 6.05), (2.1, 6.25), (2.1, 6.8), (1.5, 7.0), (1.05, 6.85)])), '#c3a898', .75, 5)
        rnd = random.Random(4)
        for _ in range(11):
            a, r0 = rnd.uniform(0, 6.28), rnd.uniform(0, 1)**.5; q = f([(1.62+.40*r0*math.cos(a), 6.52+.26*r0*math.sin(a))])[0]; P.plama(Point(q).buffer(.9), '#5a3d33', .4)
    for g in g_konar: P.bryla(g, PIEN, r=20, wyp=.75, kontur=1.2, cien=(2, 3, 5, .3), wlokna=[b([(.4*s_+j*.09*s_, 9.0), (.9*s_+j*.10*s_, 7.5)]) for s_ in (1, -1) for j in range(-3, 11)], w_moc=.5)
    mk = ksztalt(b([(-.42, 8.85), (-.42, 8.25), (0, 7.8), (.42, 8.25), (.42, 8.85), (0, 9.0)]))
    P.bryla(mk, ('#6f5447', '#a88c7b', '#c9b09f', '#4d382f'), r=8, wyp=-.4, kontur=.6)
    P.bryla(ksztalt(b([(0, 6.75), (.55, 7.0), (.62, 7.5), (.3, 7.95), (0, 8.0), (-.3, 7.95), (-.62, 7.5), (-.55, 7.0)])), ('#8b7063', '#c4a998', '#e4d0c1', '#64493d'), r=14, wyp=.6, kontur=.7)
    for s in (1, -1):   # ciała suteczkowate
        P.bryla(Point(B((s*.25, 7.86))).buffer(9), ('#a3897a', '#dcc7b4', '#f3e6d8', '#7a6052'), r=9, wyp=.7, kontur=.7, konturop=.45)
        P.bryla(szereg([B((s*q[0], q[1])) for q in ((.15, 6.62), (.75, 6.95), (1.35, 7.35), (1.9, 7.95))], [9, 8.5, 8, 6]), ISTOTA_B, r=8, cien=(2, 3, 3, .3), kontur=1.2)      # pasmo wzrokowe
    nw = [szereg([B((s*q[0], q[1])) for q in ((.1, 6.6), (.5, 6.2), (.95, 5.62))], [11, 9.5, 9.5]) for s in (1, -1)]
    K['n2'] = gladko(unary_union(nw+[ksztalt(b([(-.42, 6.45), (0, 6.36), (.42, 6.45), (.45, 6.72), (0, 6.82), (-.45, 6.72)]))]), 3)
    P.bryla(K['n2'], ISTOTA_B, r=10, wyp=.85, cien=(3, 4, 4, .4), kontur=1.4)
    for s in (1, -1):
        c = B((s*.97, 5.6)); e = affinity.rotate(affinity.scale(Point(c).buffer(1, 20), 9.6, 5.6), -s*-38, origin=c)
        P.bryla(e, ('#b19a72', '#f3e6c4', '#fffbe9', '#7a6440'), r=3, wyp=.3, faktura=.9, ziarno=2, kontur=1.2)
    P.bryla(Point(B((0, 7.2))).buffer(6.5), ('#9c6a58', '#d7a48f', '#f2cfbd', '#6d4133'), r=5, cien=(2, 3, 3, .4), kontur=1.2); P.dolek(Point(B((0, 7.2))).buffer(2.4), .7, 1.5)   # lejek (odcięty)
    # ---- móżdżek: prawa półkula cała, lewa odcięta
    c0 = B((-1.7, 10.5)); lin = []
    for i in range(1, 46):
        t = i/45; ex, ey = 18+t*205, 14+t*222
        lin.append([(c0[0]-ex*math.cos(a)*(1+.035*math.sin(4*a+i*.5))+t*30*math.sin(a), c0[1]+ey*math.sin(a)*(1+.02*math.sin(6*a+i*.7))) for a in np.linspace(-.9, 2.5, 70)])
    zakreciki(P, g_mozdzek, lin, r=62, wyp=.72, wys=2.0, sz=1.5, glebokie=7, cien=(6, 9, 10, .42), kontur=1.5)
    # migdałek i kłaczek
    for q, r in (([(-.35, 12.9), (-1.0, 12.6), (-1.55, 13.0), (-1.6, 13.8), (-1.1, 14.4), (-.45, 14.3), (-.2, 13.6)], 16), ([(-1.75, 11.25), (-2.3, 10.95), (-2.85, 11.0), (-3.0, 11.35), (-2.5, 11.65), (-1.95, 11.65)], 9)):
        g = ksztalt(b(q)); x0, y0, x1, y1 = g.bounds
        zakreciki(P, g, [[(x, y0+(y1-y0)*i/8+3*math.sin((x-x0)/18)) for x in np.linspace(x0-4, x1+4, 24)] for i in range(1, 8)], r=r, wyp=.8, wys=1.1, sz=1.3, cien=(3, 4, 5, .4), kontur=1.3)
    # powierzchnia cięcia móżdżku (robak) – drzewo życia
    ciecie = ksztalt(b([(-.12, 12.6), (.2, 12.3), (.55, 12.6), (.72, 13.4), (.62, 14.3), (.25, 14.85), (-.1, 14.6), (-.2, 13.6)]))
    P.bryla(ciecie, KORA2, r=7, wyp=.5, cien=(4, 6, 6, .4), kontur=1.3)
    for q in ([(-.02, 13.6), (.2, 13.5), (.55, 13.1)], [(.2, 13.5), (.62, 13.6)], [(.1, 13.6), (.3, 13.95), (.55, 14.15)], [(.1, 13.65), (.15, 14.2), (.25, 14.6)], [(.1, 13.5), (.15, 13.0), (.25, 12.6)]):
        P.bryla(szereg(b(q), [4, 2.6, 1.4][:len(q)]), ISTOTA_B, r=3, kontur=.4, konturop=.4)
    # ---- rdzeń przedłużony, most
    wl = [b([(x, y0) for y0 in np.linspace(11.2+.1*j % .5, 14.6, 12)]) for j, x in enumerate(np.linspace(-1.1, 1.1, 30))]
    P.bryla(g_rdzen, PIEN, r=30, wyp=.85, cien=(5, 7, 8, .42), kontur=1.6, wlokna=wl, w_moc=.5)
    for s in (1, -1):
        P.bryla(szereg([B((s*q[0], q[1])) for q in ((.28, 11.3), (.36, 12.2), (.30, 13.2), (.2, 14.0))], [9, 13, 10, 5]), PIEN, r=10, wyp=.7, kontur=.7, konturop=.4, wtop=(Point(B((0, 14.3))).buffer(26), 6))
        P.bryla(affinity.rotate(affinity.scale(Point(B((s*.80, 12.25))).buffer(1, 24), 9.5, 25), s*4), PIEN, r=9, wyp=.8, kontur=.8, konturop=.55)
    P.kreska(b([(0, 11.5), (0, 12.6), (0, 13.6), (0, 14.6)]), '#5b4334', 2.6, .75)
    wm = [b([(x, 8.7+j*.09+(.13*abs(x)**1.6 if j < 14 else -.10*abs(x)**1.5)*(1-abs(j-14)/40)) for x in np.linspace(-2.6, 2.6, 24)]) for j in range(0, 32)]
    P.bryla(g_most, PIEN, r=34, wyp=.8, cien=(5, 7, 7, .42), kontur=1.6, wlokna=wm, w_moc=1.25, plamy=.6)
    P.dolek(szereg(b([(0, 8.95), (0, 10.0), (0, 11.4)]), [6, 8.5, 6]), .28, 5)
    # odcięty konar środkowy móżdżku (lewy)
    c = B((2.5, 10.3)); e = affinity.rotate(affinity.scale(Point(c).buffer(1, 24), 15, 29), -14, origin=c)
    P.bryla(e, ISTOTA_B, r=5, wyp=.4, faktura=.5, ziarno=3, kontur=1.6, cien=(3, 4, 5, .35))
    # rdzeń kręgowy przecięty w poprzek + mankiet opony twardej (tu wchodzi t. kręgowa; w oponie biegnie g. oponowa)
    K['op'] = ksztalt(b([(-1.3, 14.85), (-1.12, 14.45), (-.8, 14.5), (-.4, 14.66), (.4, 14.66), (.8, 14.5), (1.15, 14.4), (1.6, 14.42), (2.1, 14.6), (2.55, 14.72), (2.72, 15.05), (2.5, 15.4), (2.05, 15.5), (1.7, 15.72), (1.15, 15.72), (.7, 15.95), (.2, 15.86), (-.4, 15.98), (-.85, 15.7), (-1.25, 15.5), (-1.22, 15.15)]))
    P.bryla(K['op'], OPONA, r=6, wyp=.5, op=.96, cien=(4, 6, 8, .42), kontur=1.4, plamy=1.2, wlokna=[[(B((0, 15.0))[0]+math.cos(a)*q, B((0, 15.0))[1]+math.sin(a)*q*.62) for q in (44, 80, 130)] for a in np.linspace(0, 6.28, 90)], w_moc=.35)
    P.bryla(affinity.scale(Point(B((0, 15.02))).buffer(1, 32), 46, 24), ('#6b5c55', '#a59489', '#cfc1b7', '#54463f'), r=5, wyp=-.5, kontur=1.2)
    rk = affinity.scale(Point(B((0, 14.98))).buffer(1, 32), 33, 17.5)
    P.bryla(rk, ISTOTA_B, r=4, wyp=.5, kontur=1.4, cien=(2, 3, 3, .4))
    x, y = B((0, 14.98))
    ist = unary_union([ksztalt([(x+s*q[0], y+q[1]) for q in ((1, -2), (7, -8), (15, -8), (16, -3), (9, 2), (13, 9), (9, 10), (3, 3), (1, 2))]) for s in (1, -1)]+[box(x-4, y-2, x+4, y+2)])
    P.bryla(gladko(ist, .8), ISTOTA_S, r=2.5, wyp=.4, kontur=.5)
    # ---- nerwy czaszkowe (kikuty)
    def nerw(q, r, s, op=1., kon=True):
        g = szereg([B((s*p[0], p[1])) for p in q], r); P.bryla(g, NERW, r=3.4, wyp=.9, cien=(2, 3, 3, .4), kontur=1., op=op); return g
    K['n3'] = [nerw([(.45, 8.86), (.85, 8.5), (1.2, 8.0), (1.42, 7.55)], [3.2, 3.6, 3.8, 4.0], s) for s in (1, -1)]
    K['n6'] = [nerw([(.62, 11.45), (.78, 10.9), (.95, 10.2)], [2.4, 2.5, 2.7], s) for s in (1, -1)]
    K['n5'] = [nerw([(1.95, 9.75), (2.3, 9.35), (2.6, 8.95)], [7.5, 7.5, 8.5], 1), nerw([(1.95, 9.75), (2.4, 9.4), (2.85, 9.1)], [7.5, 7.5, 8.5], -1)]
    K['n8'] = [nerw([(1.5, 11.2), (2.0, 11.05), (2.6, 10.95+(s < 0)*-.1)], [4.8, 4.6, 5], s) for s in (1, -1)]
    K['n10'] = []
    for s in (1, -1):
        for j in range(6):
            y0 = 11.75+j*.24; K['n10'].append(nerw([(1.12, y0), (1.5, y0+.02-.06*j), (1.95+(.1*s), 11.85+j*.10)], [1.1, 1.1, 1.3], s))
        for j in range(4): nerw([(.52, 12.0+j*.32), (.78, 12.02+j*.33), (1.12, 12.2+j*.34)], [.8, .8, .9], s)
    # ========== LEWA PÓŁKULA Z BOKU
    P.cien(g_bok, 6, 10, 12, .28)
    kora(P, K['p_bok'], r=58, wyp=.5, wys=.115, kontur=1.3)
    # bruzda boczna lekko rozchylona – w głębi wyspa
    K['sylv'] = szereg(l_(SYLV), [5.5, 6.5, 7, 6.2, 6.4, 5.4, 4.8, 3.6, 2.4, 1.2])
    P.bryla(K['sylv'], ('#4a3027', '#80594b', '#a88070', '#3b251e'), r=6, wyp=-.7, kontur=1.1)
    # ========== LEWA PÓŁKULA OD STRONY PRZYŚRODKOWEJ
    P.cien(g_prz, 6, 10, 12, .28)
    kora(P, K['p_prz'], r=58, wyp=.45, wys=.115, kontur=1.3)
    # część środkowa: wzgórze, przegroda, sklepienie, ciało modzelowate
    sr = ksztalt(m_([(4.6, 5.0), (5.2, 4.2), (7.5, 3.75), (10, 4.1), (11.5, 5.2), (11.0, 6.4), (9.6, 7.2), (8.2, 7.7), (6.8, 7.6), (5.7, 7.0), (5.2, 6.2)]))
    P.bryla(sr, ('#8a7266', '#cdb8a8', '#eadbce', '#5f493f'), r=10, wyp=.4, kontur=1.1)
    P.bryla(ksztalt(m_([(5.1, 5.6), (5.0, 4.7), (6.2, 4.15), (8.4, 4.0), (9.6, 4.5), (8.0, 4.75), (6.5, 5.3), (5.7, 5.9)])), ('#9b8a80', '#dcd0c4', '#f6eee5', '#7a675c'), r=4, wyp=.3, kontur=.7)     # przegroda przejrzysta
    P.bryla(ksztalt(m_([(6.7, 5.6), (7.7, 5.0), (9.3, 4.95), (10.3, 5.5), (9.9, 6.3), (8.4, 6.6), (7.0, 6.3)])), ISTOTA_S, r=15, wyp=.8, kontur=1., konturop=.6)                                  # wzgórze
    P.bryla(szereg(m_([(6.2, 6.3), (6.5, 5.4), (7.7, 4.75), (9.4, 4.6), (10.8, 5.1)]), [3, 3.4, 3.6, 3.6, 3]), ISTOTA_B, r=3.5, kontur=.9)                                                      # sklepienie
    cc = szereg(m_(CC), [4, 7, 10, 9.5, 8, 7.6, 7.6, 9, 9.5]); K['cc'] = cc
    P.bryla(cc, ISTOTA_B, r=8, wyp=.8, cien=(2, 3, 4, .35), kontur=1.4)
    sm = ksztalt(m_([(7.5, 7.0), (8.4, 6.6), (9.5, 6.8), (10.3, 7.4), (9.9, 8.3), (8.9, 8.5), (7.9, 8.1)])); K['sm'] = sm
    P.bryla(sm, PIEN, r=8, wyp=.5, cien=(3, 4, 5, .4), kontur=1.4); P.kreska(m_([(7.9, 7.35), (8.6, 7.75), (9.5, 8.0)]), '#5b4238', 2.6, .5); P.dolek(Point(M((9.35, 7.35))).buffer(2.4), .6, 1.5)
    # nerw wzrokowy, przysadka na lejku, zatoka jamista ze zwojem n. trójdzielnego
    zj = ksztalt(m_([(5.15, 8.3), (5.9, 8.0), (7.2, 8.15), (8.0, 8.6), (8.05, 9.3), (7.2, 9.55), (6.0, 9.4), (5.2, 9.0)])); K['zj'] = zj
    P.bryla(zj, ('#4d6079', '#93a8bf', '#cfdbe6', '#3c4d63'), r=8, op=.62, kontur=1.2)
    P.bryla(ksztalt(m_([(7.9, 8.3), (8.5, 8.35), (8.95, 8.85), (8.8, 9.45), (8.25, 9.55), (7.85, 9.1)])), NERW, r=8, wyp=.8, cien=(2, 3, 3, .35), kontur=1.2, faktura=.7, ziarno=3)
    P.bryla(szereg(m_([(6.35, 6.95), (5.9, 7.15), (5.2, 7.35), (4.55, 7.5)]), [5, 5, 4.6, 4.6]), ISTOTA_B, r=5, cien=(2, 3, 3, .4), kontur=1.2)
    P.bryla(szereg(m_([(6.75, 7.2), (6.75, 7.7), (6.72, 8.15)]), [3.6, 2.4, 3]), ('#9c6a58', '#d7a48f', '#f2cfbd', '#6d4133'), r=3, kontur=1.)
    K['prz'] = ksztalt(m_([(6.15, 8.3), (6.75, 8.1), (7.3, 8.3), (7.4, 8.75), (6.9, 9.05), (6.25, 8.95), (6.0, 8.6)]))
    P.bryla(K['prz'], ('#9c6a58', '#d7a48f', '#f2cfbd', '#6d4133'), r=9, wyp=.9, cien=(2, 3, 3, .4), kontur=1.2)
    P.zapisz('mozg')

def naczynia():
    pola()
    T = Tablica4('mozg', 'Mózgowie', H, 'gs', 'encephalon', 'od dołu, z boku i od strony przyśrodkowej')
    T.widok('podstawa', 'Podstawa mózgowia', 60, 20, 880, 850, 'od\xa0dołu; przód u\xa0góry, lewa strona ciała po\xa0prawej', (14, 52, 'l'))
    T.widok('bok', 'Półkula z boku', 20, 875, 480, 325, 'lewa; przód po\xa0lewej', (30, 1178, 'l'))
    T.widok('prz', 'Półkula od przyśrodka', 500, 875, 480, 325, 'lewa; przód po\xa0prawej', (1000, 864, 'p'))
    N = T.naczynie; F = {1: b, -1: bl}
    # ================= PODSTAWA
    W = dict(w='podstawa')
    kr = lambda s: F[s]([(2.05, 15.35), (1.62, 14.95), (1.3, 14.45), (1.12, 13.7), (.98, 12.95), (.68, 12.15), (.0, 11.42)])
    vl = N('t-kregowa', kr(1), (8.4, 7.4), z=6, koniec='laczy', **W)
    ba = N('t-podstawna', b([(0, 11.42), (.06, 10.7), (.03, 9.9), (-.04, 9.3), (0, 8.9)]), (8.8, 7.4), od=vl, z=6, klin=False, koniec='laczy', **W)
    vr = N('t-kregowa', kr(-1), (7.8, 7.0), do=ba, z=6, **W)
    ic, pc, aa, com = {}, {}, {}, {}
    for s in (1, -1):
        f = F[s]
        ic[s] = N('t-szyjna-wewnetrzna', f([(1.66, 5.72), (1.44, 6.08), (1.32, 6.70)]), (10.4, 9.4), z=6, koniec='laczy', **W)
        # tylna mózgu: przed n. okoruchowym, dokoła konaru, na dolną powierzchnię płata potylicznego
        po = K['p_po'] if s > 0 else K['p_sk']; za = [K['n3'][0], g_most, K['op'], K['n5'][0]] if s > 0 else [K['n3'][1], g_most, g_mozdzek, K['n5'][1]]
        dal = po.trasa(f([(2.98, 10.3), (2.55, 11.9), (2.05, 13.4), (1.75, 15.2)]) if s > 0 else f([(2.9, 10.3), (3.1, 12.0), (3.0, 13.8), (2.4, 15.9)]))
        pc[s] = N('t-tylna-mozgu', f([(0, 8.9), (.35, 8.62), (.85, 8.46), (1.35, 8.52), (1.8, 8.86), (2.3, 9.32), (2.78, 9.75)])+dal, [6.0, 5.9, 5.7, 5.5, 5.3, 5.1, 4.9]+[4.7-(2.6*i/len(dal)) for i in range(len(dal))], od=ba, z=5 if s < 0 else 6, klin=False, pod=za, **W)
        for q in (([(2.9, 9.95), (3.9, 10.3), (5.2, 10.7), (5.9, 11.9)], [(2.55, 11.9), (3.6, 12.5), (4.3, 13.4), (4.2, 14.7)], [(1.95, 14.0), (2.6, 14.9), (2.7, 15.9)]) if s > 0 else ([(2.9, 10.0), (3.9, 9.0), (5.1, 9.2), (6.1, 9.9)], [(3.05, 13.2), (3.9, 14.6), (3.7, 15.6)], [(2.75, 14.8), (1.7, 15.4), (1.2, 16.4)])):
            p0 = min(pc[s]['c'], key=lambda c: math.dist(c, f([q[0]])[0]))
            r0 = 3.2 if q[0][1] < 12.8 else 2.6
            c = N('t-tylna-mozgu', po.trasa([p0]+f(q[1:])), (r0, 1.1), od=pc[s], z=pc[s]['z'], pod=za[1:], kret=.4, **W)
            T.galazki(c, 3, 17, .3, .9, seed=3)
        # łącząca tylna: z t. szyjnej ku tyłowi, pod pasmem wzrokowym -> t. tylna mózgu
        com[s] = N('t-laczaca-tylna', f([(1.32, 6.66), (1.12, 7.08), (.86, 7.55), (.7, 8.05), (.62, 8.52)]), (3.6, 3.4), od=ic[s], do=pc[s], z=5 if s < 0 else 6, kret=.6, seed=2+s, **W)
        # przednia mózgu: nad n. wzrokowym do szczeliny podłużnej
        aa[s] = N('t-przednia-mozgu', f([(1.39, 6.27), (1.05, 6.2), (.68, 5.96), (.38, 5.62), (.24, 5.25), (.125+.03*s, 4.75), (.13, 4.2), (.10+.02*s, 3.6), (.10, 3.15)]), [5.8, 5.6, 5.4, 5.2, 5., 4.7, 4.5, 4.2, 3.2], od=ic[s], z=6, pod=K['n2'], **W)
        # środkowa mózgu
        if s > 0:
            mc = N('t-srodkowa-mozgu', f([(1.32, 6.68), (1.75, 6.86), (2.3, 6.78), (2.85, 6.52), (3.3, 6.42)]), (8.8, 7.0), od=ic[s], z=6, klin=False, koniec='laczy', **W)
            for q, r in (([(3.3, 6.42), (3.75, 6.02), (4.4, 5.82), (5.1, 5.62), (5.6, 5.3), (5.82, 5.05)], (5.2, 2.6)), ([(3.3, 6.42), (4.1, 6.5), (5.0, 6.38), (5.6, 6.14), (5.98, 6.15)], (5.4, 2.8)), ([(3.05, 6.47), (3.8, 6.86), (4.8, 6.92), (5.7, 6.86), (6.5, 7.18)], (4.6, 2.6))):
                c = N('t-srodkowa-mozgu', f(q), r, od=mc, z=6, kret=1.2, klin=False, **W); T.galazki(c, 3, 17, .15, .9, seed=2)
            T.galazki(mc, 5, 11, .1, .8, seed=5, strona=-1)
            ch = N('t-naczyniowkowa', f([(1.36, 6.72), (1.52, 7.12), (1.78, 7.5), (2.1, 7.72), (2.45, 7.72), (2.75, 7.92), (3.02, 8.12), (3.14, 8.5)]), (2.9, 1.7), od=ic[s], z=6, kret=.6, **W)
            T.galazki(ch, 5, 8, .72, .98, r=1.1, seed=3)
        else:
            N('t-srodkowa-mozgu', f([(1.32, 6.68), (1.75, 6.72), (2.3, 6.4), (3.0, 6.0), (3.9, 5.7)]), (8.4, 6.2), od=ic[s], z=6, klin=False, pod=g_skron, **W)
            N('t-naczyniowkowa', f([(1.36, 6.72), (1.52, 7.12), (1.78, 7.5), (2.1, 7.72), (2.5, 7.8)]), (2.9, 1.9), od=ic[s], z=6, kret=.6, pod=g_skron, **W)
        # gałęzie t. podstawnej
        N('t-gorna-mozdzku', f([(0, 9.26), (.5, 9.14), (1.05, 9.04), (1.6, 9.14), (2.1, 9.5), (2.75, 9.98), (3.25, 10.6), (3.5, 11.3)] if s < 0 else [(0, 9.26), (.5, 9.16), (1.05, 9.08), (1.55, 9.24), (1.95, 9.6), (2.2, 9.95)]), (4.2, 3.2), od=ba, z=6, kret=.7, seed=s+3, koniec='przeciety' if s > 0 else 'cienki', pod=[g_mozdzek, K['n5'][1]] if s < 0 else K['n5'][0], **W)
        for j, y in enumerate((9.55, 9.88, 10.2, 10.52)):
            N('gg-do-mostu', f([(0, y), (.42, y+.02), (.85, y+.05*(j-1)), (1.25+.12*(j % 2), y+.09*(j-1))]), (1.9, .9), od=ba, z=6, kret=.8, seed=j+2, **W)
        bl_ = N('t-blednika', f([(0, 10.36), (.5, 10.6), (1.1, 10.72), (1.75, 10.86), (2.35, 10.82), (2.6, 10.78)]), (1.9, 1.3), od=ba, z=6, kret=.6, p=2, tlo=True, **W)
        if s < 0:
            ai = N('t-dolna-przednia-mozdzku', f([(0, 10.92), (.55, 11.02), (1.15, 11.08), (1.75, 11.34), (2.35, 11.75), (3.0, 11.75), (3.6, 11.4)]), (3.6, 2.3), od=ba, z=6, kret=1., **W)
            c = N('t-dolna-przednia-mozdzku', f([(3.0, 11.75), (3.7, 12.0), (4.4, 11.9), (5.0, 12.3)]), (2.1, 1.), od=ai, z=6, kret=1.3, **W); T.galazki(c, 3, 13, .2, .9)
            c = N('t-dolna-przednia-mozdzku', f([(3.5, 11.45), (4.1, 10.95), (4.6, 10.85)]), (1.9, .9), od=ai, z=6, kret=1.3, **W)
            pi = N('t-dolna-tylna-mozdzku', f([(.74, 12.3), (1.12, 12.42), (1.5, 12.2), (1.9, 12.4), (1.82, 12.85), (1.7, 13.3), (2.0, 13.65)]), (5.2, 4.), od=vr, z=6, **W)
            p1 = N('t-dolna-tylna-mozdzku', f([(1.95, 13.6), (1.62, 14.05), (1.3, 14.55), (.85, 14.85)]), (3.2, 1.3), od=pi, z=6, kret=1.2, **W)
            p2 = N('t-dolna-tylna-mozdzku', f([(1.95, 13.6), (2.6, 13.7), (3.3, 13.45), (4.0, 13.55), (4.7, 13.1)]), (3.4, 1.2), od=pi, z=6, kret=1.2, seed=4, **W)
            p3 = N('t-dolna-tylna-mozdzku', f([(2.9, 13.6), (3.1, 14.1), (3.6, 14.45)]), (2., .9), od=p2, z=6, kret=1., **W)
            for c in (p1, p2, p3): T.galazki(c, 3, 13, .2, .9)
        else:
            N('t-dolna-przednia-mozdzku', f([(0, 10.92), (.55, 11.04), (1.15, 11.1), (1.7, 11.38), (2.15, 11.72)]), (3.6, 2.9), od=ba, z=6, kret=.8, koniec='przeciety', **W)
            N('t-dolna-tylna-mozdzku', f([(.74, 12.3), (1.15, 12.45), (1.55, 12.25), (1.92, 12.5), (1.88, 12.95)]), (5.2, 4.4), od=vl, z=6, koniec='przeciety', **W)
        # rdzeniowe
        v = vl if s > 0 else vr
        aa[s, 'r'] = N('t-rdzeniowa-przednia', f([(.42, 11.84), (.3, 12.2), (.12, 12.55), (0, 12.95)]+([(.02, 13.6), (-.02, 14.2), (0, 14.62)] if s > 0 else [])), (2.9, 2.5), od=v, **({'do': aa[1, 'r']} if s < 0 else {}), z=6, klin=s > 0, kret=.4, **W)
        if s > 0: N('t-rdzeniowa-tylna', f([(1.0, 13.05), (1.28, 13.12), (1.46, 13.45), (1.42, 13.85), (1.2, 14.12)]), (2.4, 1.7), od=v, z=6, p=2, zakryte=[(.62, 1)], **W)
    N('t-laczaca-przednia', b([(.245, 5.38), (.08, 5.36), (-.08, 5.36), (-.245, 5.38)]), (4.0, 4.0), od=aa[1], do=aa[-1], z=6, **W)
    # g. oponowa: odchodzi, zanim t. kręgowa przebije oponę
    go = N('g-oponowa', b([(1.6, 14.94), (1.85, 14.8), (2.15, 14.78), (2.5, 14.9)]), (2.5, 1.2), od=vl, z=6, kret=.8, **W)
    N('g-oponowa', b([(1.95, 14.78), (2.12, 15.0), (2.3, 15.2)]), (1.6, .8), od=go, z=6, kret=.6, **W)
    # koło tętnicze: pierścień dokładnie pod naczyniami składowymi (wybór = cały pierścień świeci)
    def odc(c, p, q):
        i, j = (min(range(len(c['c'])), key=lambda k: math.dist(c['c'][k], x)) for x in (p, q)); w = range(i, j+1) if i <= j else range(i, j-1, -1); return [(c['c'][k], float(c['r'][k])) for k in w]
    e = lambda c: c['c'][-1]
    ac = [c for c in T.czesci if c['id'] == 't-laczaca-przednia'][0]
    pier = odc(ic[1], aa[1]['c'][0], aa[1]['c'][0])+odc(aa[1], aa[1]['c'][0], ac['c'][0])+odc(ac, ac['c'][0], e(ac))+odc(aa[-1], e(ac), aa[-1]['c'][0])+odc(ic[-1], aa[-1]['c'][0], com[-1]['c'][0])+odc(com[-1], com[-1]['c'][0], e(com[-1])) \
        + odc(pc[-1], e(com[-1]), pc[-1]['c'][0])+odc(pc[1], pc[1]['c'][0], e(com[1]))+odc(com[1], e(com[1]), com[1]['c'][0])+odc(ic[1], com[1]['c'][0], aa[1]['c'][0])
    q = [pier[0]]
    for a in pier[1:]:
        if math.dist(a[0], q[-1][0]) > 5: q.append(a)
    q.append(pier[-1]) if math.dist(pier[-1][0], q[-1][0]) > .5 else None
    N('kolo-tetnicze-mozgu', [a[0] for a in q], [max(1.5, min(5.2, a[1]-.4)) for a in q], od=ic[1], z=4, g=1, klin=False, koniec='laczy', pod=K['n2'], **W)

    # ================= PÓŁKULA Z BOKU: t. środkowa mózgu w bruździe bocznej
    W = dict(w='bok'); f = l_
    mb = N('t-srodkowa-mozgu', f(SYLV), [5.6, 5.4, 5.1, 4.7, 4.3, 3.9, 3.4, 2.9, 2.4, 1.8], z=5, poczatek='gałąź', zakryte=[(0, .04)], **W)
    for q, r in (([(5.0, 7.9), (4.5, 6.8), (3.3, 5.9), (1.7, 5.5)], 2.7), ([(5.8, 7.55), (5.5, 6.1), (4.9, 4.2), (3.4, 3.5), (2.3, 3.2)], 2.9), ([(6.8, 7.05), (6.35, 5.2), (6.7, 3.4), (7.1, 1.4)], 2.8), ([(7.9, 6.75), (7.85, 5.0), (8.7, 2.6), (8.9, .8)], 3.),
                 ([(9.3, 6.12), (9.2, 5.0), (10.1, 3.2), (10.5, 1.2)], 2.8), ([(11.0, 5.45), (11.4, 3.9), (12.2, 2.6), (13.6, 2.6)], 2.4), ([(12.25, 4.22), (13.2, 4.4), (14.4, 4.0), (15.5, 5.0)], 1.9),
                 ([(5.3, 7.75), (5.4, 8.9), (6.0, 9.9), (7.0, 10.2)], 2.5), ([(7.2, 6.92), (7.6, 8.1), (8.2, 9.2), (9.2, 9.4)], 2.7), ([(9.7, 6.0), (10.1, 7.2), (11.4, 8.2), (12.8, 8.0)], 2.6), ([(11.4, 5.2), (12.6, 5.9), (13.6, 6.9), (15.0, 7.3)], 2.4)):
        c = N('t-srodkowa-mozgu', K['p_bok'].trasa(f(q), rzadko=9), (r, .9), od=mb, z=5, kret=.3, **W); T.galazki(c, 2 if r > 2.4 else 1, 12, .3, .92, seed=int(r*10))
    # ================= PÓŁKULA OD STRONY PRZYŚRODKOWEJ
    W = dict(w='prz'); f = m_; tr = lambda q: K['p_prz'].trasa(f(q), rzadko=9)
    ip = N('t-szyjna-wewnetrzna', f([(7.9, 10.6), (7.95, 10.0), (7.7, 9.45), (7.1, 9.25), (6.4, 9.28), (5.72, 9.12), (5.42, 8.6), (5.68, 8.05), (6.12, 7.7), (6.22, 7.3), (6.08, 6.95)]), (5.6, 4.9), z=6, pod=K['prz'], koniec='laczy', **W)
    N('t-oczna', f([(5.5, 8.3), (5.1, 8.02), (4.6, 7.95), (4.0, 7.98)]), (2.8, 2.5), od=ip, z=6, koniec='przeciety', **W)
    for q in ([(7.25, 9.27), (7.15, 9.0), (6.95, 8.75), (6.7, 8.6)], [(6.35, 9.28), (6.4, 9.0), (6.5, 8.75)], [(7.8, 9.6), (8.1, 9.35), (8.4, 9.05)], [(5.6, 9.0), (5.35, 9.25), (5.2, 9.05)]):
        N('gg-zatoki-jamistej', f(q), (1.5, .8), od=ip, z=6, kret=.3, **W)
    pp = N('t-tylna-mozgu', f([(7.35, 8.05), (7.9, 8.3), (8.7, 8.55), (9.7, 8.3), (10.5, 7.5), (11.3, 6.95)])+tr([(12.1, 6.35), (13.3, 6.2), (14.9, 5.8), (16.4, 6.2)]), (3.6, 1.1), z=5, pod=K['sm'], poczatek='przeciety', **W)
    pg = N('t-tylna-mozgu', tr([(12.15, 6.3), (12.7, 5.4), (13.4, 4.2), (14.3, 2.8)]), (2.5, .9), od=pp, z=5, **W)
    for q in ([(10.6, 7.42), (10.2, 8.35), (8.9, 8.7), (7.7, 9.6)], [(11.2, 7.0), (12.4, 7.6), (14.2, 7.6), (15.8, 7.6)]):
        c = N('t-tylna-mozgu', tr(q), (2.3, .9), od=pp, z=5, **W); T.galazki(c, 2, 11, .3, .9, seed=3)
    N('t-laczaca-tylna', f([(6.18, 7.5), (6.7, 7.75), (7.3, 7.98), (7.75, 8.22)]), (2., 1.8), od=ip, do=pp, z=5, **W)
    ap = N('t-przednia-mozgu', f([(6.15, 7.1), (5.7, 6.75), (5.1, 6.62), (4.4, 6.5), (3.95, 5.95), (3.72, 5.0), (4.1, 3.98), (5.9, 3.13), (8.2, 2.96), (10.35, 3.33), (11.8, 4.15), (12.35, 5.1), (12.6, 5.6)]), (4.4, 1.3), od=ip, do=pg, z=6, **W)
    for q, r in (([(4.1, 6.2), (2.9, 6.5), (1.4, 6.3)], 2.), ([(3.72, 5.1), (2.8, 4.6), (1.6, 4.2), (.7, 4.6)], 2.2), ([(4.0, 4.1), (3.1, 3.2), (2.3, 2.3)], 2.2), ([(5.4, 3.3), (5.0, 2.3), (4.7, 1.2)], 2.3), ([(7.2, 3.0), (7.4, 1.9), (7.0, .6)], 2.2), ([(9.2, 3.05), (9.6, 2.0), (9.5, .7)], 2.1), ([(10.9, 3.6), (11.6, 2.8), (12.2, 1.6)], 1.9)):
        c = N('t-przednia-mozgu', tr(q), (r, .9), od=ap, z=6, **W); T.galazki(c, 2, 11, .3, .92, seed=int(r*10))

    # ================= PODPISY
    p = T.podpis; I = 'podstawa'; X = 846; Y = 154
    p('kolo-tetnicze-mozgu', Y, 262, 'p', B((-.98, 7.3)), w=I)
    p('t-srodkowa-mozgu', X, 300, 'l', B((3.0, 6.47)), w=I); p('t-przednia-mozgu', X, 130, 'l', B((.12, 4.0)), w=I); p('t-szyjna-wewnetrzna', X, 215, 'l', B((1.46, 6.0)), w=I)
    p('t-tylna-mozgu', X, 620, 'l', B((2.95, 10.4)), w=I); p('t-podstawna', Y, 430, 'p', B((0, 9.7)), w=I); p('t-kregowa', Y, 800, 'p', B((-1.7, 15.05)), w=I)
    p('t-laczaca-przednia', Y, 180, 'p', B((0, 5.36)), w=I); p('t-naczyniowkowa', X, 385, 'l', B((2.2, 7.72)), w=I); p('t-laczaca-tylna', X, 545, 'l', B((.78, 7.8)), w=I)
    p('t-gorna-mozdzku', Y, 350, 'p', B((-1.4, 9.08)), w=I); p('t-dolna-przednia-mozdzku', Y, 520, 'p', B((-2.35, 11.75)), w=I); p('t-dolna-tylna-mozdzku', Y, 655, 'p', B((-2.6, 13.7)), w=I)
    p('g-oponowa', X, 742, 'l', B((2.4, 14.86)), w=I); p('gg-do-mostu', X, 465, 'l', B((1.1, 9.88)), p=2, w=I)
    p('t-rdzeniowa-przednia', Y, 730, 'p', B((0, 13.7)), p=2, w=I); p('t-rdzeniowa-tylna', X, 690, 'l', B((1.46, 13.45)), p=2, w=I); p('t-blednika', Y, 590, 'p', B((-2.0, 10.84)), p=2, w=I)
    I = 'bok'; p('t-srodkowa-mozgu', 240, 1176, 'l', L((8.2, 6.6)), w=I)
    I = 'prz'; p('t-przednia-mozgu', 556, 905, 'p', M((9.2, 3.05)), w=I); p('t-tylna-mozgu', 566, 1140, 'p', M((14.6, 7.6)), w=I); p('gg-zatoki-jamistej', 860, 1130, 'l', M((6.45, 8.85)), w=I)
    p('t-szyjna-wewnetrzna', 700, 1140, 'p', M((7.95, 10.1)), p=2, w=I); p('t-laczaca-tylna', 640, 1160, 'p', M((7.0, 7.87)), p=3, w=I); p('t-oczna', 870, 1090, 'l', M((4.6, 7.95)), p=2, w=I)
    t = T.napis_tla
    t('płat czołowy', 330, 120, 's', la='lobus frontalis'); t('płat skroniowy', 262, 330, 's', la='lobus temporalis'); t('płat potyliczny', 640, 780, 's', la='lobus occipitalis'); t('móżdżek', 318, 640, 's', la='cerebellum')
    t('most', 592, 520, 's', la='pons'); t('n. wzrokowy', 606, 250, 'l', B((.9, 5.7)), 'n. opticus', 2); t('n. okoruchowy', 640, 452, 'l', B((1.3, 7.8)), 'n. oculomotorius', 2)
    t('splot naczyniówkowy', 690, 430, 'l', B((3.18, 8.45)), 'plexus chorioideus', 2); t('konar środkowy móżdżku (odcięty)', 700, 560, 'l', B((2.6, 10.4)), None, 3)
    t('opuszka węchowa', 560, 120, 'l', B((.74, 2.7)), 'bulbus olfactorius', 3); t('opona twarda', 690, 760, 'l', B((2.7, 15.0)), 'dura mater', 2); t('rdzeń przedłużony', 560, 680, 'l', B((.5, 13.2)), 'medulla oblongata', 2)
    t('ciało modzelowate', 760, 960, 's', M((8.2, 3.45)), 'corpus callosum', 2); t('przysadka', 760, 1090, 'p', M((6.8, 8.5)), 'hypophysis', 2); t('zwój półksiężycowaty', 700, 1120, 'p', M((8.5, 9.0)), 'ganglion semilunare', 2)
    t('zatoka jamista', 850, 1165, 'l', M((5.4, 9.1)), 'sinus cavernosus', 3); t('bruzda boczna', 180, 1055, 'p', L((5.6, 7.7)), 'sulcus lateralis', 2)
    T.przejscie('szyja', 't-kregowa', 610, 800, 'd', 'Szyja'); T.przejscie('rdzen', 't-rdzeniowa-przednia', 500, 800, 'd', 'Rdzeń')
    T.przejscie('oczodol', 't-oczna', 932, 1086, 'p', 'Oczodół'); T.przejscie('szyja', 't-szyjna-wewnetrzna', 692, 1176, 'd', 'Szyja')
    return T

def popraw_kolo():
    """Pierścień ma przegrywać dotyk ze swoimi składowymi: promień do trafiania i poświaty stały (5.2)."""
    p = A+'/tablice/mozg.json'; d = json.load(open(p))
    ic = [n for n in d['nacz'] if n['id'] == 't-szyjna-wewnetrzna'][0]['os']
    for n in d['nacz']:
        if n['id'] == 'kolo-tetnicze-mozgu':
            n['r'] = [5.2, 5.2]; o = n['os']                    # punkt pośrodku końcowego odcinka t. szyjnej: tam palec trafia w koło
            m = B((1.36, 6.47)); k = len(o)-2; n['os'] = o[:k]+[round(m[0], 1), round(m[1], 1)]+o[k:]
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

if __name__ == '__main__':
    podklad()
    naczynia().zapisz(); popraw_kolo(); lekkie_osie('mozg')
