#!/usr/bin/env python3
"""Tablica 9 „jama-nosowa”: ściana boczna, przegroda, podniebienie. Fakty: Bochenek t. V, s. 272–273, 290, 298–299; t. IV, s. 17–25 (ryc. 8, 13, 14)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T3_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; K = {}
class Bok(Uklad):
    """(p, y) mm: p = do przodu od kolca nosowego tylnego, y w dół od dna jamy nosowej -> tablica; zn = 1 nos w prawo, -1 nos w lewo."""
    def __init__(self, s, X0, Y0, zn=1): self.s, self.X0, self.Y0, self.zn = s, X0, Y0, zn; self.f = s/4.1
    def __call__(self, p): return (self.X0+self.zn*p[0]*self.s, self.Y0+p[1]*self.s)
    def g(self, g): return transform(g, lambda q: np.array([[self.X0+self.zn*a*self.s, self.Y0+b*self.s] for a, b in q]))
V = Bok(7.15, 322, 526); V2 = Bok(4.75, 430, 1056, -1); V3 = Bok(4.2, 766, 846)
SL = ('#bb7469', '#eab7aa', '#fbe0d6', '#935148')           # śluzówka jasna (tętnice mają być na wierzchu)
SLM = ('#ad5f55', '#e2a196', '#fad6cb', '#874a41')          # małżowiny
SLG = ('#8d5048', '#c78d80', '#e6b9ac', '#6d3830')          # śluzówka w głębi
TK = ('#d6a48e', '#f1d0bf', '#fce9de', '#94604b')           # tkanki miękkie w przekroju

TWARZ = [(50, -80), (63, -80), (66.5, -66), (66.4, -58), (62.6, -50.6), (62, -46), (67, -36), (74.5, -22), (81.5, -11.5), (83.4, -7), (81.5, -3), (77, -1.2), (71, -.6), (67, 1), (65.8, 6), (67.6, 11), (69.8, 16),
         (68.8, 20.5), (65.6, 23.6), (62.4, 22.4), (61.4, 15), (60, 9), (54, 6), (46, 2), (46, -46), (46, -60)]
CZOLO = [(47.6, -80), (60.5, -80), (63.2, -66), (62, -56), (58, -50.4), (50, -49.2), (46.4, -50.4), (46.4, -58), (46.4, -70)]
ZCZ = [(51, -74), (57, -72), (59.8, -64), (57.6, -56.5), (53, -55), (50.6, -62)]
SITO = [(47.4, -51), (46.8, -48), (32, -46.4), (18, -45.6), (18, -48.4), (32, -49.4)]
KLIN = [(18.6, -49), (8, -49.8), (-1, -48.6), (-3.6, -43), (-10, -42.4), (-12.4, -49), (-16, -49.4), (-17, -44), (-26, -28), (-34, -14), (-28, -9), (-18, -21), (-6, -26), (4, -26.8), (11, -27.2), (13.2, -31), (13.4, -43), (18, -45.6)]
ZKL = [(10.8, -45.4), (2, -45.2), (-3.4, -39.6), (-4, -33.6), (2, -30), (9.6, -30.6), (11.2, -36)]
SCIANA = [(60, -44.6), (54, -47), (46, -47.4), (32, -45.6), (18, -44.8), (13.4, -42), (13.2, -30.6), (10, -26.6), (2, -25.8), (-1, -14), (-1, .6), (20, .6), (46, .4), (56, -1.6), (62, -2), (67, 0), (72, -1.2), (78, -2.4), (80.8, -6), (79.6, -10.6), (73, -21.6), (66, -34.6)]
PRZEG = [(60, -44.6), (54, -47), (46, -47.4), (32, -45.6), (18, -44.8), (13.4, -42), (13.2, -30.6), (10.4, -26.8), (6, -16), (2.4, -6), (0, .6), (46, .4), (56, -1.6), (61, -3), (66, -.4), (72, -1.2), (78.6, -2.6), (81, -6.4), (79.6, -10.6), (73, -21.6), (66, -34.6)]
PODN = [(0, .2), (10, .2), (30, 0), (47, -.6), (55, -3), (60, -3.6), (62.2, -.6), (60.6, 6), (60, 12), (58.6, 16.4), (55, 15), (52, 10.4), (47, 6.6), (34, 5.2), (16, 5), (4, 5), (-1, 3)]
PMIEK = [(1, .2), (-1, 6.6), (-8, 8.6), (-15, 13), (-20, 20), (-22.6, 27.4), (-25, 27.8), (-25.4, 20), (-21, 11), (-13, 3.4), (-6, .4)]
KPRZ = [(49.6, -1.6), (50.8, 3.6), (52.8, 9)]              # kanał przysieczny
MG = [(33, -39.6), (26, -41.4), (17.6, -38.6), (13.6, -34.6), (14.2, -31.6), (18, -31.6), (26, -34), (32, -36.6)]
MS = [(47, -37.6), (44, -40), (34, -37), (22, -32.6), (14.4, -28.6), (12.6, -25), (14.6, -22.2), (22, -21.6), (34, -23), (42, -25.8), (46.6, -31)]
MD = [(51.4, -14.4), (46, -18.8), (36, -20), (22, -17.8), (14.6, -14.8), (11.8, -11), (13.6, -7.4), (22, -5.4), (36, -4.8), (46, -6.4), (51, -10)]
OKN = [(1.6, -23.4), (6, -24.2), (10, -24), (10.4, -20.6), (9.2, -12), (8.8, -3), (4.4, -2.4), (3.6, -11), (1.2, -18)]

def zab_przysr(P, U, c, y, w, hh, sied=0):
    g = k_([(c-w*.4, y), (c-w*.5, y+hh*.5), (c-w*.42, y+hh*.92), (c-w*.16, y+hh*(.86 if sied else 1)), (c+w*.16, y+hh*(.86 if sied else 1.02)), (c+w*.42, y+hh*.92), (c+w*.5, y+hh*.5), (c+w*.4, y)], .4)
    P.bryla(U.g(g), ZAB, r=2.2*U.s, kontur=1.2, cien=(1.5, 2, 2, .2))

def bok(P, U, przegroda, K):
    f = U.f; pl = lambda q, s_=.6: U.g(k_(q, s_)); kr = lambda q, w=1.3, o=.5, kol='#7a4a3e': P.kreska(U.l(q), kol, w*f, o)
    # wnętrze czaszki nad jamą nosową
    if not przegroda:
        P.bryla(pl([(48, -84), (47, -60), (46, -49), (18, -47), (8, -48), (-2, -46), (-12, -47), (-18, -42), (-27, -26), (-36, -10), (-60, -10), (-60, -90)], 1), OPONA, r=10*U.s, wyp=.5, kontur=0, plamy=1.4, faktura=.3, ziarno=26)
    # tkanki twarzy w przekroju
    cl = box(-100, -62, 200, 100) if przegroda else box(-100, -100, 200, 100); w_ = lambda q, s_=.6: U.g(k_(q, s_).intersection(cl))
    g = w_(TWARZ, .8); P.cien(g, 5*f, 8*f, 9*f, .22); P.bryla(g, TK, r=2.6*U.s, wyp=.7, kontur=1.8, plamy=.8)
    if przegroda: P.bryla(pl([(48, -62), (46.8, -49), (18, -47), (16, -50), (30, -52), (40, -55)], 1), OPONA, r=4*U.s, wyp=.5, kontur=0, wtop=(U.g(box(-10, -80, 60, -55.4)), 3*U.s))
    # kości w przekroju
    gabka(P, U, k_(CZOLO).intersection(cl), 1.5, 5*f*.7, 3.2); z = w_(ZCZ); P.bryla(z.buffer(.6*U.s), SL, r=1*U.s, kontur=1); P.bryla(z, SLG, r=3*U.s, wyp=.5, kontur=0); P.dolek(z, .7, 4*f)
    kosc(P, U, k_([(58, -50.6), (61.4, -49.8), (66.6, -37.6), (65, -36.6), (59, -45.6)], .5), 1.2)
    P.bryla(U.g(szereg([(65.6, -37), (70, -29), (75.6, -18)], [.8, 1.1, 1], .5)), 'chrzastka', r=1*U.s, kontur=1)
    if przegroda: gabka(P, U, k_([(46, -49), (44, -56), (40, -58.6), (36, -55), (33, -49)]), 1, 4, 2.4)
    # jama nosowa: ściana boczna albo przegroda
    if not przegroda:
        nosog = [(4, -26), (-6, -25.6), (-17, -20.6), (-24.6, -11), (-28, 0), (-29, 16), (-28.6, 34), (-20, 34), (-14, 20), (-4, 8), (2, .4), (3, -14)]
        M_ = [(-6, -26), (-17, -21.4), (-25.4, -12), (-29, 0), (-30, 34), (-35, 34), (-34, 0), (-31, -12), (-20, -22)]
        P.bryla(pl(M_, 1), 'miesien', r=2.4*U.s, kontur=1.2, wlokna=[U.l([(-32-d, 34), (-31.4-d, 0), (-28-d*.6, -12), (-18, -21.6-d*.3)]) for d in (-2, -1, 0, 1, 2)]*6, w_moc=.8)
        P.bryla(pl(nosog, 1), SL, r=7*U.s, wyp=.7, kontur=1.2, plamy=1)
        # wał i ujście trąbki, zachyłek gardłowy, migdałek gardłowy
        P.bryla(pl([(-9.6, -17), (-15, -15.4), (-17.4, -8), (-17.6, 2), (-15.4, 6), (-13.6, -2), (-11.6, -9)], .6), SLM, r=2.4*U.s, kontur=1, cien=(3*f, 4*f, 5*f, .3))
        P.dolek(pl([(-7.6, -14.6), (-11, -12), (-12, -6), (-9.6, -4.4), (-6.6, -9)], .5), .75, 3*f, '#5a2620')
        for i in range(5): P.bryla(pl([(-12-i*2.3, -22.4+i*1.6), (-10-i*2.3, -21.2+i*1.9), (-12.4-i*2.4, -19.4+i*2), (-14.4-i*2.3, -20.6+i*2)], .4), SLM, r=1.2*U.s, kontur=.8)
        # okolica cieśni gardzieli (za podniebieniem miękkim)
        P.bryla(pl([(4, 8), (20, 15), (45, 17), (57, 18), (61, 24), (62, 40), (20, 44), (-22, 40), (-21, 22), (-15, 12), (-6, 7)], .8), SLG, r=6*U.s, wyp=.6, kontur=0)
    else:
        P.bryla(pl([(12, -27), (2, -26.4), (-10, -23), (-16, -10), (-12, 4), (2, 1), (6, -14)], .8), SLG, r=5*U.s, wyp=.5, kontur=0, wtop=(U.g(box(-30, -40, -5, 20)), 3*U.s))
    gabka(P, U, k_(KLIN), 1.5, 5*f*.7, 3.2) if not przegroda else gabka(P, U, k_(KLIN).intersection(box(-18, -60, 30, 0)), 1.5, 3.6, 3)
    z = pl(ZKL); P.bryla(z.buffer(.6*U.s), SL, r=1*U.s, kontur=1); P.bryla(z, SLG, r=4*U.s, wyp=.5, kontur=0); P.dolek(z, .65, 5*f)
    P.bryla(pl([(-3.8, -46.6), (-2.6, -44), (-6, -42.6), (-10, -43.4), (-11, -46.6), (-7, -47.8)], .5), 'gruczol', r=2*U.s, kontur=1, wyp=.8)
    sc = pl(PRZEG if przegroda else SCIANA, .8); K['sc'] = sc
    P.bryla(sc, SL, r=4*U.s, wyp=.55, kontur=1.3, plamy=1.6, faktura=.25, ziarno=9)
    if przegroda:
        P.plama(pl([(61, -42), (47, -27), (34, -14), (50, -6), (60, -5), (68, -3), (78, -5), (78, -10), (72, -21)]), '#b9d0d6', .26, 5*f)          # chrząstka przegrody
        P.plama(pl([(13, -29), (22, -23), (33, -13.6), (48, -4), (44, -.6), (2, -.6), (6, -14)]), '#ecd6a6', .26, 5*f)                              # lemiesz
        kr([(60.6, -41.6), (47, -27.4), (33.4, -13.8)], 1.4, .4); kr([(13.2, -30), (23, -23), (33.4, -13.8), (42, -8), (54, -4)], 1.4, .4)
    else:
        # przedsionek nosa
        P.bryla(pl([(66, -1), (72, -1.6), (78, -2.8), (80.2, -6.6), (78.6, -11.6), (73, -17), (67, -15.4), (62, -9.4), (61, -4)], .6), ('#c99078', '#edc4b0', '#fae2d5', '#94604b'), r=5*U.s, kontur=0, wyp=.6, wtop=(pl([(52, 4), (52, -26), (68, -26), (67, -15), (62.6, -9), (62.6, 4)]), 1.5*U.s))
        kr([(73, -17.4), (67, -15.6), (62, -9.6), (60.6, -3)], 1.8, .45)
        rnd = random.Random(3)
        for i in range(20): x = rnd.uniform(66.6, 77.4); y = rnd.uniform(-5, -2.6); P.kreska(U.l([(x, y), (x+rnd.uniform(-.1, .5), y+1), (x+rnd.uniform(.1, .9), y+1.8)]), '#7d5a45', .9, .5)
        P.dolek(pl([(50, -21), (44, -22), (30, -19.4), (16, -19), (13, -15.6), (20, -14), (40, -16), (50, -16)]), .30, 4*f, '#6b2f28'); P.dolek(pl([(48, -36), (36, -34), (18, -29), (13, -27.6), (20, -26), (40, -28), (47, -30)]), .2, 4*f, '#6b2f28')
        for q, n in ((MG, 'mg'), (MS, 'ms'), (MD, 'md')):
            g = pl(q); K[n] = g; P.cien(g, 2.2*f, 6.5*f, 5*f, .52, '#5a2019'); P.bryla(g, SLM, r=2.9*U.s, wyp=1.05, kontur=1.4, plamy=1.6, faktura=.55, ziarno=7)
        P.bryla(pl([(54, -40), (56, -34), (54, -27), (51.4, -29), (51.6, -36)]), SL, r=2*U.s, kontur=0, op=.8)                                    # agger nasi
        def dno(P):
            P.bryla(pl(OKN, .5), ('#5b3527', '#8d6049', '#b58a6e', '#3c1f15'), r=2*U.s, wyp=.5, kontur=0)
        okno_kosci(P, U, k_(OKN, .5), 1., dno, .6, 5); K['okn'] = pl(OKN, .5)
    gabka(P, U, k_(SITO, .5), .5, 4, 2, cien=None, r=.8)
    for i in range(9): P.dolek(U.g(Point(45-i*3.1, -48.9+i*.18).buffer(.42)), .7, 1)
    # podniebienie twarde w przekroju, łuk zębowy strony lewej w głębi
    skl = pl([(2, 5), (16, 5.6), (34, 6), (47, 7.4), (53, 12), (57, 17), (56, 19.4), (30, 18.8), (8, 18.8), (1, 15)])
    if not przegroda:
        P.bryla(skl, SL, r=3*U.s, kontur=1, plamy=1)
        for i in range(5): kr([(50-i*4.4, 10.4+(i == 0)*2), (48.6-i*4.2, 13), (49-i*4.2, 15.6)], 1.2, .3)
        for c, w, t in ((9.4, 9.4, 1), (19.6, 9.8, 1), (28.2, 6.6, 1), (35, 6.8, 1), (42.4, 7.4, 0), (49.6, 6.2, 0)): zab_przysr(P, U, c, 17.6, w, 6.6 if t else 8.4, t)
        P.bryla(pl([(0, 14), (8, 16.4), (20, 17), (40, 17), (54, 17), (56, 19.8), (40, 19.2), (20, 19.2), (4, 19)], .5), SL, r=1.2*U.s, kontur=.8)
    P.bryla(pl([(-1, 4), (4, 6.8), (16, 7.6), (34, 7.8), (46, 9.4), (51.6, 13.6), (56, 18.6), (58.6, 18), (54, 11), (47, 5), (16, 4), (0, 3)], .5), SL, r=1.2*U.s, kontur=1.1)
    P.bryla(U.g(szereg([(0, 0), (20, -.3), (47, -1.2), (55, -3.4), (61, -4)], [.8]*5, .5)), SL, r=.8*U.s, kontur=1)
    gabka(P, U, k_(PODN, .5), 1.1, 5*f*.7, 3.2); K['pod'] = pl(PODN, .5)
    kan = U.g(szereg(KPRZ, [1.1, 1.05, 1.2], .5)); P.plama(kan, '#6f4530', .75, .6); P.dolek(kan, .5, 2*f); K['kan'] = kan
    P.bryla(pl([(58.8, 15), (57.6, 8), (58.6, 2.6), (60, 6), (60.8, 14)], .4), KORZ, r=1*U.s, kontur=1); P.bryla(pl([(58.6, 15), (60.8, 14), (61.4, 18), (61.6, 25), (60, 25.8), (57.8, 20)], .4), ZAB, r=1.6*U.s, kontur=1.3, cien=(1.5*f, 2*f, 2*f, .25))
    # warga górna i podniebienie miękkie w przekroju
    P.bryla(pl([(64, 7), (65.6, 12), (67, 17), (65, 21), (63.4, 15)], .4), CIE, r=1*U.s, kontur=.8, faktura=1.4, ziarno=3.5)
    if not przegroda:
        P.bryla(pl(PMIEK, .5), SL, r=2*U.s, kontur=1.4, cien=(3*f, 5*f, 5*f, .35)); g = k_(PMIEK, .5).buffer(-1.5)
        P.bryla(U.g(g), MI, r=1.4*U.s, kontur=.8, konturop=.4, wlokna=[U.l([(0, 2.4+d), (-8, 4+d), (-15, 9+d), (-20, 16+d), (-24, 25)]) for d in (-1.4, -.7, 0, .7, 1.4, 2)]*7, w_moc=.9); K['pm'] = pl(PMIEK, .5)
    else: P.bryla(pl([(1, .2), (-1, 6.6), (-5, 7.6), (-6, .4)], .5), SL, r=2*U.s, kontur=1, wtop=(U.g(box(-12, -10, -4, 20)), 1.5*U.s))

def podniebienie(P, U, K):
    """Podniebienie od dołu: (a, y): a = w lewo od linii środkowej (na rysunku w prawo), y ku tyłowi od dołu przysiecznego."""
    f = U.f; pl = lambda q, s_=.6: U.g(k_(q, s_)); s2 = lambda q: q+[(-x, y) for x, y in q[::-1]]
    zew = [(0, -15.4), (10, -14), (19.4, -7.6), (25.6, 1.4), (30, 13), (33, 26), (34.4, 38), (33, 46), (28, 50), (27, 58), (22, 64), (13, 66.4), (6, 68), (3.6, 73), (0, 75.6)]
    g = pl(s2(zew), .8); P.cien(g, 5, 8, 10, .25); P.bryla(g, SL, r=5*U.s, wyp=.6, kontur=1.5, plamy=1.2)
    P.bryla(pl([(0, 62), (3, 64), (3.4, 70), (1.6, 75), (0, 75.8), (-1.6, 75), (-3.4, 70), (-3, 64)], .5), SLM, r=2.4*U.s, kontur=1, cien=(2, 3, 4, .3))       # języczek
    # strona lewa ciała (prawa rysunku): kość i mięśnie po zdjęciu śluzówki
    ko = pl([(0, -3), (6, -3.6), (12, -.4), (16.4, 6), (19, 14), (20.8, 24), (21.6, 34), (21, 41), (18, 44.4), (10, 44.8), (3, 44), (0, 46)], .6); kosc(P, U, ko, 2.4, mm=False, faktura=.5, ziarno=6, cien=None)
    kr = lambda q, w=1.3, o=.5, kol='#7a5c38': P.kreska(U.l(q), kol, w*f, o)
    kr([(.6, 33), (8, 32.6), (15, 34), (21, 33)], 1.2, .5)                       # szew podniebienny poprzeczny
    ro = U.g(szereg([(17, 38), (16.8, 30), (15.6, 20), (12, 10), (6, 3)], [1.6, 1.4, 1.3, 1.1, .8], .5)); P.dolek(ro, .4, 2*f)
    for (x, y), a, b in (((17, 39), 2.3, 1.9), ((14.4, 43), 1.1, .9), ((18.2, 43.4), 1.1, .9)): P.dolek(U.g(affinity.scale(Point(x, y).buffer(1, 14), a, b)), .9, 1.6*f, '#3d2114')
    mm = pl([(0, 46.6), (4, 45.4), (12, 46), (19.4, 45.6), (24, 48.4), (23, 54), (16.6, 59.4), (9, 61.8), (4, 64), (0, 64)], .6)
    P.bryla(mm, MI, r=4*U.s, wlokna=[U.l([(24-d*.4, 48+d*.9), (12, 50+d*.92), (0, 48.4+d*.86)]) for d in [i*.7 for i in range(20)]]*3, w_moc=.9, kontur=1.1)
    P.bryla(U.g(szereg([(.4, 46), (1, 56), (.8, 68)], [1.5, 1.6, 1.1], .5)), MI, r=1.4*U.s, kontur=.9)                                                # m. języczka
    # strona prawa ciała: śluzówka z fałdami poprzecznymi
    P.kreska(U.l([(0, 4), (-.3, 24), (0, 46)]), '#9a5a4e', 2*f, .5)
    for i in range(5): P.kreska(U.l([(-2, 5+i*3), (-7, 3.4+i*3.4), (-13-i*.5, 7+i*3.6)]), '#9a5a4e', 2.2*f, .42); P.kreska(U.l([(-2, 5.8+i*3), (-7, 4.2+i*3.4), (-13-i*.5, 7.8+i*3.6)]), '#fff3ec', 1.4*f, .4)
    P.bryla(pl([(0, -4), (1.8, -1.6), (1.2, 1.6), (0, 3), (-1.2, 1.6), (-1.8, -1.6)], .4), SLM, r=1.2*U.s, kontur=.9); P.dolek(U.g(affinity.scale(Point(.7, 1.6).buffer(1, 12), 1, .8)), .8, 1.2*f, '#3d2114')
    # zęby od strony żującej
    for zn in (1, -1):
        for (x, y), w, h_, kt in (((4.6, -11), 4.4, 3.2, 14), ((12, -8.2), 3.5, 3, 34), ((18, -3), 3.8, 3.9, 52), ((22, 4), 3.6, 4.4, 66), ((24.6, 11.2), 3.5, 4.5, 72), ((26.8, 20), 5.1, 5.4, 78), ((28.4, 30.2), 4.9, 5.4, 82), ((28.8, 39.6), 4.3, 5, 88)):
            kw = affinity.rotate(affinity.scale(box(-1, -1, 1, 1).buffer(.0), w, h_), kt, origin=(0, 0)).buffer(-1.4).buffer(1.6, 8); g = U.g(affinity.translate(affinity.scale(kw, zn, 1, origin=(0, 0)), zn*x, y))
            P.bryla(g, ZAB, r=2*U.s, kontur=1.2, cien=(1.5, 2.5, 2.5, .3))
            cx, cy = g.centroid.x, g.centroid.y; w0 = lambda dx, dy: (cx+zn*(dx*math.cos(math.radians(kt))-dy*math.sin(math.radians(kt)))*U.s, cy+(dx*math.sin(math.radians(kt))+dy*math.cos(math.radians(kt)))*U.s)
            if h_ > 4:
                gz = [(-.44*w, -.44*h_), (.44*w, -.44*h_), (-.44*w, .44*h_), (.44*w, .44*h_)] if w > 4.2 else [(0, -.42*h_), (0, .46*h_)]
                P.plama(g.buffer(-.9*U.s), '#a8956c', .5, .4*U.s)
                for q in gz: P.bryla(affinity.rotate(affinity.scale(Point(w0(*q)).buffer(1, 14), (.52*w if w > 4.2 else .82*w)*U.s, (.52*h_ if w > 4.2 else .5*h_)*U.s), zn*kt), ZAB, r=1.6*U.s, kontur=.6, konturop=.35, wyp=.75)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); tlo0 = None if BEZ_TLA else P.im.copy()
    bok(P, V, False, K)
    if not BEZ_TLA:
        zanik(P, tlo0, box(-60, 712, 800, 900), 11); zanik(P, tlo0, box(-80, -80, 62, 900), 18); zanik(P, tlo0, Polygon([(-80, -80), (330, -80), (250, 60), (150, 170), (60, 260), (-80, 300)]), 26); zanik(P, tlo0, box(-80, -80, 1100, 6), 18)
    K2 = {}; bok(P, V2, True, K2); K['V2'] = K2
    if not BEZ_TLA: zanik(P, tlo0, box(478, 772, 640, 1190), 8); zanik(P, tlo0, box(70, 735, 285, 772), 9)
    podniebienie(P, V3, K)
    P.zapisz('jama-nosowa')

def naczynia():
    T = Tab3('jama-nosowa', 'Jama nosowa', H, 'glowa', 'cavum nasi', 'strona lewa')
    T.widok('sciana', 'Ściana boczna', 0, 0, 1000, 752, 'od strony przegrody', (842, 40, 'l'))
    T.widok('przegroda', 'Przegroda nosa', 10, 760, 500, 440, 'od strony lewej', (300, 1158, 'l'))
    T.widok('podniebienie', 'Podniebienie', 590, 760, 410, 440, 'od dołu', (922, 806, 'l'))
    N = lambda i, q, r, **k: T.naczynie(i, V.l(q), r, w='sciana', **k)
    B, Q, KP = 'tt-nosowe-tylne-boczne', 'tt-nosowe-tylne-przegrody', 't-klinowo-podniebienna'
    ts = N('t-szczekowa', [(2.4, -17.4), (3, -20.4), (5.4, -22.2), (7.4, -22.6)], (8.4, 7.4), z=6, poczatek='przeciety')
    kp = N(KP, [(7.4, -22.6), (9.6, -23.8), (12, -24.2), (14.4, -25.6)], (6.8, 5.6), od=ts, z=6, klin=False)
    N(KP, [(11, -24.2), (8.4, -25), (2, -25), (-5, -23.6), (-12, -19), (-18, -11)], (3.2, 1.6), od=kp, z=7, kret=.6)
    q = N(Q, [(13, -24.8), (15, -28), (18.6, -29.6)], (5, 4.6), od=kp, z=7, koniec='przeciety')
    b1 = N(B, [(14.4, -25.6), (20, -26.6), (28, -28.4), (36, -31), (43, -34.4)], (4.6, 1.8), od=kp, z=6, klin=False, kret=1.4)
    b2 = N(B, [(12.8, -24.6), (12, -20), (13, -15.6), (18, -12.6), (27, -13), (37, -14.6), (47, -13)], (5, 1.8), od=kp, z=6, kret=1.2)
    b3 = N(B, [(12.2, -17.4), (11, -11), (12.4, -5.4), (18, -3), (30, -2.6), (42, -3)], (3.4, 1.5), od=b2, z=6, kret=.8, pod=[K['md']])
    b4 = N(B, [(12.4, -21.6), (16, -19.8), (25, -20.2), (35, -21.4), (43, -23.4)], (3, 1.4), od=b2, z=6, kret=.6, pod=[K['ms'], K['md']])
    b5 = N(B, [(16.4, -26), (17, -31), (21, -35), (28, -37.6)], (3, 1.4), od=b1, z=5, kret=.6, pod=[K['ms'].intersection(box(*V((0, -29.5)), *V((40, -20))))])
    for q_, od, sd in (([(25, -27.6), (29, -25.6), (34, -25.6), (40, -28)], b1, 1), ([(31, -29.4), (34, -33), (39, -35.6)], b1, 2), ([(24, -12.8), (29, -9.4), (37, -8.4), (45, -9.4)], b2, 3), ([(29, -13.2), (34, -17), (41, -17.4)], b2, 4)): N(B, q_, (2.4, 1.2), od=od, z=6, kret=.8, seed=sd)
    pd = N('t-podniebienna-zstepujaca', [(4.4, -21.6), (5.2, -15), (6, -8), (6.6, -1), (7.6, 5), (9.4, 9.4)], (6, 4.8), od=ts, z=6, pod=[K['pod']])
    pw = N('t-podniebienna-wieksza', [(9.4, 9.4), (14, 11.6), (24, 13), (36, 12.8), (45, 11.8), (51.4, 9), (50.8, 4), (49.8, -1), (47, -2.6)], [4.8, 4.6, 4.2, 3.6, 3, 2.4, 2.2, 2, 1.6], od=pd, z=6, klin=False, kret=.8, pod=[K['pod'].difference(K['kan'].buffer(2))])
    for q_, sd in (([(17, 12.2), (19, 15), (23, 16.6)], 1), ([(29, 12.9), (32, 15.4), (37, 16.6)], 2), ([(41, 12.4), (44, 15), (48, 16)], 3)): N('t-podniebienna-wieksza', q_, (1.9, 1), od=pw, z=6, kret=.4, seed=sd)
    PM = 'tt-podniebienne-mniejsze'
    N(PM, [(6.4, -4), (4.6, 3), (1.6, 9.4), (-3, 13.4), (-6, 18.4), (-7, 24)], (3.2, 1.6), od=pd, z=5, pod=[K['pod'], K['pm']], kret=.6); N(PM, [(6.9, 1), (6.6, 7), (4.6, 12.4), (2.4, 18), (2.6, 23.6)], (3, 1.5), od=pd, z=5, pod=[K['pod'], K['pm']], kret=.6, seed=2)
    N('t-kanalu-skrzydlowego', [(3.4, -21), (-1, -21.8), (-8, -20.4), (-15, -16.4), (-20, -9)], (2.6, 1.6), od=ts, z=5, tlo=True, zakryte=[(.12, 1)])
    sp = N('t-sitowa-przednia', [(30, -55), (36, -53.4), (43.6, -52), (47.6, -49.6), (49, -46), (54, -40.4), (61, -30.6), (69, -18.6), (75, -9)], [4.6, 4.6, 4.4, 4.2, 4, 3.4, 2.8, 2.2, 1.5], z=6, tlo=True, poczatek='przeciety', zakryte=[(V((46.8, -50.4)), V((48.4, -47.4)))])
    N('t-sitowa-przednia', [(49.6, -45.2), (49.4, -38), (50.4, -28), (53, -18), (55, -9)], (3, 1.4), od=sp, z=6, tlo=True, kret=.8); N('t-sitowa-przednia', [(55, -39), (57, -30), (61, -21), (64, -14)], (2.4, 1.2), od=sp, z=6, tlo=True, kret=.6)
    st = N('t-sitowa-tylna', [(14.4, -54), (19, -52), (22, -48.6), (22.6, -44), (20, -41), (16.6, -39.4)], (3.8, 1.5), z=6, tlo=True, poczatek='przeciety', zakryte=[(V((21.8, -49.2)), V((22.6, -45.6)))])
    N('t-sitowa-tylna', [(22.6, -44), (27, -43), (33, -42.6), (38, -41)], (2.6, 1.2), od=st, z=6, tlo=True, kret=.6)
    G = T.galazki
    for c, n in ((b1, 6), (b2, 7), (b3, 4), (b4, 3), (pw, 5)): G(c, n, 17, .2, .95, seed=n)
    # ===== przegroda
    M = lambda i, q, r, **k: T.naczynie(i, V2.l(q), r, w='przegroda', **k); K2 = K['V2']
    np_ = M(Q, [(11.6, -27.4), (18, -23.4), (27, -15.8), (36, -8.8), (44, -3.8), (49.8, -.8), (50.8, 3.6), (52, 7.4)], [5, 4.6, 4, 3.4, 2.8, 2.4, 2.2, 2], z=6, poczatek='przeciety', kret=.8)
    pp = M('t-podniebienna-wieksza', [(3, 9.6), (16, 10), (32, 10), (45, 11), (52, 12.6), (52.4, 8)], (3.4, 1.8), z=6, tlo=True, poczatek='przeciety', do=np_)
    n1 = M(Q, [(16, -24.8), (24, -25.4), (32, -28), (40, -27), (48, -29)], (3.2, 1.4), od=np_, z=6, kret=1.2); M(Q, [(21.4, -20.8), (20, -14), (15, -8), (13, -3)], (2.8, 1.3), od=np_, z=6, kret=.8); n3 = M(Q, [(28.4, -14.8), (36, -15.6), (45, -13), (54, -12), (61, -9)], (2.8, 1.2), od=np_, z=6, kret=1., seed=2)
    M(Q, [(28, -26.6), (33, -33), (39, -35)], (2.2, 1.1), od=n1, z=6, kret=.6)
    s1 = M('t-sitowa-przednia', [(43, -52.4), (47.6, -49.8), (49, -46), (54, -39), (61, -29), (68, -18), (74, -9)], (3.6, 1.4), z=6, tlo=True, poczatek='cienki', zakryte=[(0, .16)]); M('t-sitowa-przednia', [(49.2, -45.6), (48.4, -38), (51, -28), (57, -18), (62, -12)], (2.6, 1.2), od=s1, z=6, tlo=True, kret=.6)
    s2 = M('t-sitowa-tylna', [(20, -51.6), (22.4, -48.6), (23, -44), (25, -38), (30, -33.6)], (3, 1.3), z=6, tlo=True, poczatek='cienki', zakryte=[(0, .32)]); M('t-sitowa-tylna', [(23, -43.6), (19, -39), (17, -33)], (2, 1.1), od=s2, z=6, tlo=True)
    wg = M('t-wargowa-gorna', [(66.4, 14), (66, 7), (65.4, 1), (63.6, -5), (58, -8.6), (52, -8)], (3, 1.2), z=7, tlo=True, poczatek='cienki', kret=.6)
    for c, n in ((np_, 6), (n1, 3), (n3, 3)): G(c, n, 12, .15, .8, seed=n)
    # ===== podniebienie
    R_ = lambda i, q, r, **k: T.naczynie(i, V3.l(q), r, w='podniebienie', **k)
    w3 = R_('t-podniebienna-wieksza', [(17, 39), (16.9, 31), (15.8, 21), (12.4, 11), (6.6, 4.4), (1, 1.6)], [4.8, 4.6, 4.2, 3.6, 2.8, 1.8], z=6, poczatek='cienki', kret=.8)
    for q_, sd in (([(16.8, 28), (12, 24), (6, 23), (2, 20)], 1), ([(15.6, 20), (11, 16), (5, 14.4)], 2), ([(16.4, 25), (18.6, 21), (19.6, 15)], 3), ([(13, 12.4), (15, 8), (14, 3.4)], 4), ([(17, 33), (12, 32), (7, 35), (3, 38)], 5)): R_('t-podniebienna-wieksza', q_, (2.2, 1.1), od=w3, z=6, kret=.6, seed=sd)
    m1 = R_(PM, [(14.4, 43), (12, 48), (9.4, 54), (4, 60), (1.6, 68)], (3, 1.4), z=6, poczatek='cienki', kret=.6); m2 = R_(PM, [(18.2, 43.4), (19.6, 49), (22, 54.6), (22, 61)], (2.8, 1.4), z=6, poczatek='cienki', kret=.6)
    R_(PM, [(11, 50.6), (14, 55), (14.6, 61)], (2, 1), od=m1, z=6, kret=.4)
    G(w3, 4, 11, .3, .9)
    # ===== podpisy
    def p(i, w, U, x, y, k, cel, pp=1): T.podpis(i, x, y, k, U(cel), pp, w=w)
    S_ = lambda *a: p(a[0], 'sciana', V, *a[1:]); D_ = lambda *a: p(a[0], 'przegroda', V2, *a[1:]); E_ = lambda *a: p(a[0], 'podniebienie', V3, *a[1:])
    S_(KP, 92, 300, 'p', (10.4, -24)); S_(B, 880, 300, 'l', (43, -34.2)); S_('t-podniebienna-zstepujaca', 92, 470, 'p', (5.8, -10)); S_('t-podniebienna-wieksza', 840, 706, 'l', (44, 12)); S_(PM, 92, 640, 'p', (-2.6, 13.4)); S_(Q, 92, 215, 'p', (17.4, -29.4))
    S_('t-sitowa-przednia', 836, 170, 'l', (54, -40.4)); S_('t-sitowa-tylna', 92, 130, 'p', (18.6, -52.2)); S_('t-szczekowa', 200, 440, 'p', (3, -19.6), 2); S_('t-kanalu-skrzydlowego', 92, 540, 'p', (-13, -17.6), 2)
    D_(Q, 250, 1165, 's', (36, -8.8)) if False else D_(Q, 470, 985, 'l', (17, -24)); D_('t-sitowa-przednia', 90, 872, 'p', (56, -36)); D_('t-wargowa-gorna', 60, 1080, 'p', (65.6, 2), 2); D_('t-sitowa-tylna', 430, 800, 'l', (24, -41), 2); D_('t-podniebienna-wieksza', 330, 1128, 's', (30, 10), 2)
    E_('t-podniebienna-wieksza', 922, 900, 'l', (15.8, 21)); E_(PM, 922, 1090, 'l', (20, 50))
    b = lambda n, U, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, U(cel), la, pp)
    b('małżowina górna', V, 700, 200, 's', (27, -37.6), 'concha nasalis superior'); b('małżowina środkowa', V, 720, 330, 's', (38, -29), 'concha nasalis media'); b('małżowina dolna', V, 740, 470, 's', (40, -12), 'concha nasalis inferior'); b('zatoka klinowa', V, 330, 270, 's', (3, -38), 'sinus sphenoidalis'); b('zatoka czołowa', V, 800, 90, 'l', (56, -64), 'sinus frontalis')
    b('blaszka sitowa', V, 560, 130, 's', (34, -48), 'lamina cribrosa'); b('kanał skrzydłowo-podniebienny (otwarty)', V, 430, 440, 'l', (8.6, -9), 'canalis pterygopalatinus'); b('kanał przysieczny', V, 760, 640, 'l', (50.6, 3), 'canalis incisivus'); b('ujście trąbki słuchowej', V, 180, 470, 's', (-9.6, -9), 'ostium pharyngeum tubae auditivae'); b('podniebienie twarde (przekrój)', V, 560, 610, 's', (30, 2.6), 'palatum durum'); b('podniebienie miękkie', V, 200, 660, 's', (-15, 9), 'palatum molle'); b('przedsionek nosa', V, 860, 470, 'l', (72, -9), 'vestibulum nasi'); b('otwór klinowo-podniebienny', V, 480, 300, 'l', (10.8, -24), 'foramen sphenopalatinum', 3); b('migdałek gardłowy', V, 160, 400, 'p', (-18, -17), 'tonsilla pharyngea', 3); b('przysadka', V, 220, 180, 's', (-7, -45), 'hypophysis', 3)
    b('chrząstka przegrody', V2, 150, 960, 's', (60, -20), 'cartilago septi nasi'); b('lemiesz', V2, 380, 1010, 's', (18, -10), 'vomer'); b('blaszka pionowa kości sitowej', V2, 300, 860, 's', (33, -38), 'lamina perpendicularis'); b('zatoka klinowa', V2, 470, 860, 'l', (4, -38), 'sinus sphenoidalis', 3)
    b('otwór podniebienny większy', V3, 922, 1000, 'l', (17.4, 39.4), 'foramen palatinum majus'); b('języczek', V3, 724, 1170, 'p', (0, 72), 'uvula'); b('dół przysieczny', V3, 766, 800, 's', (.4, 1), 'fossa incisiva'); b('błona śluzowa', V3, 624, 990, 'p', (-14, 30), 'tunica mucosa')
    T.napis_tla('strona prawa', 624, 1066, 's', None, 'dexter', 2); T.napis_tla('strona lewa', 922, 1150, 'l', None, 'sinister', 2)
    # ===== przejścia
    q = lambda t, i, U, pt, k, n, d: T.przejscie(t, i, U(pt)[0]+d[0], U(pt)[1]+d[1], k, n)
    q('szczekowa', 't-szczekowa', V, (2.4, -17.4), 'l', 'T. szczękowa', (-252, -20)); q('oczodol', 't-sitowa-przednia', V, (30, -55), 'g', 'Oczodół', (-60, -44)); q('glowa-bok', 't-wargowa-gorna', V2, (66.4, 14), 'd', 'Głowa z boku', (6, 46)); q('ucho', 't-kanalu-skrzydlowego', V, (-20, -9), 'l', 'Ucho', (-100, 80))
    return T
podklad(); naczynia().zapisz()
