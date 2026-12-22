#!/usr/bin/env python3
"""Tablica 10 „ucho”: jama bębenkowa i kanały kości skroniowej (lewej). Fakty o tętnicach: Bochenek t. V, s. 269, 292, 294, 296–297, 299, 307."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T3_wspolne import *
from atlaslib import _hex as _hexa
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; K = {}
class Pr(Uklad):
    """(x, y) mm -> tablica; (0, 0) w punkcie (X0, Y0)."""
    def __init__(self, s, X0, Y0): self.s, self.x0, self.y0 = s, -X0/s, -Y0/s; self.f = s/4.1*.62
U = Pr(13.4, 588, 345)            # ściana przyśrodkowa jamy bębenkowej, przód w lewo; (0,0) = wzgórek
W = Pr(10.5, 584, 985)            # przekrój czołowy od przodu, bok w prawo; (0,0) = środek błony bębenkowej
SLB = ('#b4877a', '#ecccbf', '#fdefe7', '#875a4e')         # śluzówka jamy bębenkowej
SLK = ('#a37466', '#dcb5a6', '#f4dccf', '#7a4c40')
BLED = ('#6f8fa0', '#b7cfd9', '#eff8fb', '#466272')        # błędnik
KG = ('#8d7048', '#cdb489', '#ebdab6', '#5f4a2c')          # kość w głębi
RKT = ('#c98f78', '#efc9b6', '#fbe5d9', '#8f5d47')
# ------------------------------------------------------------- ujęcie 1 (mm)
SKRON = [(-15, -9.4), (-10, -11.4), (-4, -12.8), (4, -13.6), (12, -14.8), (20, -17.6), (26.4, -18.6), (30.2, -15), (30.2, 4), (27.6, 15), (23, 24), (18.6, 28), (15, 25.6), (12.4, 19.4), (10.6, 17.8), (8, 18), (6.8, 15), (5.6, 12.2), (3, 10.6), (.2, 10.6), (-2, 12.4), (-2.9, 17), (-5.4, 17.4), (-6, 13.6),
         (-6.6, 11), (-11.8, 11), (-12.4, 14), (-14.6, 14), (-16, 9.6), (-17.6, 6.8), (-17.8, .4), (-15.6, -1.6), (-15.8, -5.6)]
JAMA = [(-9.6, -2.6), (-8, -6.6), (-4, -9.4), (1.6, -10), (6, -9.8), (10, -10), (13.4, -12), (18.4, -10.6), (19.6, -6.8), (16.6, -3.8), (12, -4.2), (9.4, -5), (7, -3.6), (6.2, -.6), (6, 2.6), (5, 5.8), (2, 8), (-3, 8.2), (-6.6, 6), (-8.4, 3.4), (-12.4, 5.4), (-17.4, 8.4), (-18.6, 6), (-14, 1.8), (-10.4, -.4)]
TW = [(-5.6, -8.2), (-3, -7.3), (1, -6.9), (5, -6.1), (7.7, -3.7), (8.8, 0), (9, 6), (9.1, 12), (9.2, 18.6)]             # kanał n. twarzowego
ICA = [(-9.4, 29), (-9.4, 18), (-9.2, 11), (-9.8, 7.4), (-12.4, 4.6), (-16, 3.6), (-21, 2.4), (-23.6, -.8), (-24, -6), (-25.6, -11)]
KSK = [(-22.4, 2.2), (-26, 3), (-30, 3.8), (-34, 4.6), (-38, 5)]                   # kanał skrzydłowy
KLINOWA = [(-39, -13), (-33, -15.4), (-26.6, -13.4), (-22, -9), (-20.6, -3), (-21.4, 2), (-24, 6.4), (-28.6, 8.6), (-29.6, 16), (-29.8, 31), (-35, 32), (-37, 22), (-37.6, 12), (-39.4, 8), (-39.6, -2)]

def rowek(P, V, pts, r, moc=.55, kol='#5b3f25'):
    """Otwarty kanał kostny: jaśniejsza krawędź i zagłębienie."""
    g = V.g(szereg(pts, r, .5) if isinstance(r, list) else szereg(pts, [r]*len(pts), .5))
    P.bryla(g.buffer(.34*V.s), 'kosc', r=.7*V.s, kontur=1.1, konturop=.5); P.plama(g, '#a98559', .6, .5); P.dolek(g, moc, 3, kol); return g
def komorki(P, V, g, n, w=.32, seed=2):
    """Komórki powietrzne wyrostka sutkowatego: wieloboki Woronoja z cienkimi przegródkami, większe w środku."""
    from shapely.ops import voronoi_diagram
    rnd = random.Random(seed); x0, y0, x1, y1 = g.bounds; pt = []; j = 0
    while len(pt) < n and j < 6000:
        j += 1; p = (rnd.uniform(x0, x1), rnd.uniform(y0, y1))
        if g.contains(Point(p)) and all(math.dist(p, q) > .62*math.sqrt(g.area/n) for q in pt): pt.append(p)
    for c in voronoi_diagram(MultiPoint(pt), envelope=g).geoms:
        q = c.intersection(g).buffer(-w-.35).buffer(.35, 8)
        if q.is_empty or q.area < .5: continue
        for q in (q.geoms if hasattr(q, 'geoms') else [q]):
            P.bryla(V.g(q.buffer(.12)), 'kosc', r=.4*V.s, kontur=.6, konturop=.5); P.bryla(V.g(q), SLK, r=.9*V.s, wyp=.5, kontur=0); P.dolek(V.g(q), .62, 3, '#4a2d1c')

def sciana(P, tlo0):
    f = U.f; pl = lambda q, s_=.5: U.g(k_(q, s_)); kr = lambda q, w=1.6, o=.5, kol='#7a5c38': P.kreska(U.l(q), kol, w, o); M = lambda *a, **k: miesien(P, U, *a, **k)
    # wnętrze czaszki u góry, część skalista (powierzchnia przednia piramidy) i kość klinowa
    P.bryla(pl([(-52, -34), (-52, -8), (-40, -9), (-26, -8), (-14, -8), (0, -12), (30, -15), (34, -34)], 1), OPONA, r=8*U.s, wyp=.4, kontur=0, plamy=1.4, faktura=.3, ziarno=30)
    kosc(P, U, k_([(-24, -4), (-21, -9), (-13, -14.6), (-3, -18.8), (3, -20.6), (9, -20.4), (16, -19.8), (24, -20.6), (24, -8), (-12, -4)], .8), 5, faktura=.3, ziarno=14, wyp=.8, cien=(3, 5, 8, .3))
    P.bryla(pl([(-1.6, -17), (2, -18.8), (6.6, -18), (7.6, -15.6), (4, -14), (-1, -14.6)]), 'kosc', r=2*U.s, kontur=0, wyp=.9, wtop=(pl([(-6, -13), (12, -12), (12, -14.6), (4, -15), (-6, -15)]), .8*U.s))      # wyniosłość łukowata
    # tło pod kością skroniową (otwór i dół szyjny, wejście kanału t. szyjnej)
    P.bryla(pl([(-17, 5), (10, 5), (11, 20), (6, 26), (-14, 26), (-18, 16)], .8), KG, r=4*U.s, wyp=.5, kontur=0, wtop=(U.g(box(-30, 20, 20, 40)), 2.6*U.s)); P.dolek(pl([(-3, 14), (0, 10), (4, 10), (7, 14), (7.4, 22), (-3, 22)]), .5, 8, '#3d2114')
    kosc(P, U, k_(KLINOWA, .6), 4, cien=(4, 7, 9, .35), wtop=(U.g(box(-50, 25, -20, 40)), 3*U.s), faktura=.35, ziarno=12)
    # szczęka przed dołem skrzydłowo-podniebiennym
    kosc(P, U, k_([(-54, -8), (-44, -9), (-41.8, -6), (-41.6, 4), (-42.6, 14), (-45, 22), (-54, 24)], .6), 4, cien=(3, 6, 8, .35)); P.dolek(pl([(-41.4, -9), (-39.4, -9), (-39, 6), (-38.6, 12), (-41, 15), (-42.4, 12), (-41.2, 2)]), .6, 6, '#3d2114')
    # trąbka słuchowa – część chrzęstna, napinacz i dźwigacz podniebienia
    M([(-17, 9), (-18.4, 18), (-21, 31)], [(-24, 13.4), (-24, 20), (-25, 31)], n=30, r=2.4, paleta=CIEM, wtop=(U.g(box(-40, 24, 0, 44)), 3*U.s))
    M([(-20.4, 11), (-23.4, 19), (-26.4, 31)], [(-29.6, 15), (-30.4, 21), (-30.6, 31)], n=40, r=2.6, wtop=(U.g(box(-40, 24, 0, 44)), 3*U.s))
    P.bryla(U.g(szereg([(-17, 7.2), (-22, 10.4), (-27, 13.6), (-32, 16)], [1.9, 1.8, 2, 2.2], .5)), 'chrzastka', r=1.7*U.s, faktura=.12, cien=(4, 7, 7, .35)); kr([(-18, 8.6), (-23, 11.8), (-28, 14.9), (-31.6, 16.4)], 2.4, .5, '#4c6266')
    # kość skroniowa w przekroju
    g = k_(SKRON, .5); K['sk'] = U.g(g); gabka(P, U, g, .8, 6, 3.4, cien=(5, 8, 10, .4), r=1)
    komorki(P, U, k_([(12.6, 1), (20.6, -2.4), (21.6, -13), (28.4, -15), (28.8, 4), (26, 14), (21.6, 22.4), (18.6, 25.6), (15.6, 23), (12.8, 16), (11.6, 8)], .5), 58)
    komorki(P, U, k_([(20.6, -12), (14, -13.4), (26, -17), (27, -15.4), (20.8, -12.4)], .5), 9, .26, 5)
    ka = U.g(szereg(ICA[1:8], [2.1, 2.1, 2, 2, 2, 2, 1.9], .5)).intersection(U.g(g).buffer(2)); P.bryla(ka.buffer(.4*U.s), 'kosc', r=1*U.s, kontur=1.2, konturop=.6); P.bryla(ka, KG, r=1.4*U.s, wyp=.4, kontur=0); P.dolek(ka, .65, 7, '#3d2114')                                   # kanał t. szyjnej (otwarty)
    # jama bębenkowa ze strony bocznej
    j = pl(JAMA, .4); K['jama'] = j; P.bryla(j.buffer(.5*U.s), 'kosc', r=1*U.s, kontur=1.6); P.bryla(j, SLB, r=2.4*U.s, wyp=.5, kontur=1, plamy=1)
    if not P.sucho:
        ok = P._okno(j, 30); m = P.maska(j, ok); c = m*(1-rozmyj(P.maska(affinity.translate(j, 10, 15), ok), 11*P.sk)); d = (np.clip(c, 0, 1)*.62)[..., None]; fr = P.im[ok[1]:ok[3], ok[0]:ok[2]]; fr[:] = fr*(1-d)+_hexa('#5a2a1e')*d
    P.dolek(pl([(11, -9.4), (14, -10.8), (17.6, -9.6), (18.4, -7), (16, -5), (12, -5.4)]), .5, 7, '#4a2419')                         # jama sutkowa
    P.bryla(pl([(7, -8.8), (10, -8.6), (11, -6.6), (9, -5.4), (6.4, -6.4)]), SLB, r=1.4*U.s, kontur=0, wyp=1)                        # wyniosłość kanału półkolistego bocznego
    P.bryla(pl([(-6.6, .4), (-5.6, -2.6), (-2.4, -4), (1.4, -2.2), (3.4, .6), (3.2, 3), (.6, 5.6), (-3, 6), (-5.8, 4)]), ('#bf9484', '#efd0c3', '#fdf0e8', '#8f6456'), r=2.8*U.s, kontur=0, wyp=.72, plamy=1, cien=(5, 8, 13, .3)); K['wzg'] = 1
    # trąbka i m. napinacz błony bębenkowej
    K['tr'] = pl([(-10.4, -.6), (-14, 1.6), (-18.8, 5.8), (-17.6, 8.6), (-12.4, 5.6), (-8.4, 3.6)], .4)
    kr([(-8.6, -2.9), (-13, -.2), (-18.4, 4.6)], 3, .5, '#8a5a4a')
    rowek(P, U, [(-4.4, -5.5), (-10, -3.4), (-15.6, .2), (-19.4, 3.6)], [.8, 1.1, 1.2, .9], .5)
    M([(-19.2, 2.8), (-14.6, -1.2), (-9.4, -4.3), (-4.6, -6)], [(-18.6, 4.4), (-14, .8), (-9.4, -2.4), (-4.4, -5)], (0, .12), n=24, r=.9, cien=(2, 3, 3, .3))
    P.bryla(U.g(szereg([(-5, -5.5), (-3.6, -5.4), (-3, -4.6)], [.7, .8, .6], .3)), 'kosc', r=.7*U.s, kontur=1.2)                    # wyrostek ślimakowaty
    # okienko owalne ze strzemiączkiem, okienko okrągłe
    P.dolek(U.g(affinity.rotate(affinity.scale(Point(1.6, -4.1).buffer(1, 20), 2.1, 1.15), -8)), .8, 4, '#4a2419')
    P.bryla(U.g(affinity.rotate(affinity.scale(Point(1.6, -4.1).buffer(1, 20), 1.75, .8), -8)), 'kosc', r=.6*U.s, kontur=1.2)
    for a in ((.2, -4), (3, -4.3)): P.bryla(U.g(szereg([a, ((a[0]+1.7)/2, -3.9), (1.7, -3.5)], [.34, .3, .36], .2)), 'kosc', r=.4*U.s, kontur=1.1, cien=(1.5, 2.5, 2, .35))
    P.dolek(pl([(2.6, 2.6), (4, 2.4), (4.8, 3.8), (4.2, 5.2), (3, 4.8)], .3), .85, 5, '#4a2419')
    # kanał n. twarzowego z nerwem; m. strzemiączkowy w wyniosłości piramidowej
    K['tw'] = rowek(P, U, TW, [1.3, 1.1, 1.05, 1.1, 1.15, 1.15, 1.15, 1.15, 1.4])
    st = pl([(5.2, -3.4), (6.4, -3), (7.4, -.6), (7.9, 2.6), (7.3, 4.6), (6.2, 4), (5.5, 1), (4.8, -1.8)], .3); P.bryla(st.buffer(.32*U.s), 'kosc', r=.8*U.s, kontur=1.2); P.plama(st, '#8a5f42', .7, .5)
    K['ms'] = M([(6.4, 4), (5.7, .8), (5.1, -2.4)], [(7.6, 3.9), (7, .4), (6, -2.7)], (0, .1), n=22, r=.8, cien=(1.5, 2, 2, .3)); P.bryla(U.g(szereg([(5.5, -2.6), (4, -3.2), (2.1, -3.5)], [.26, .2, .24], .2)), 'sciegno', r=.3*U.s, kontur=1)
    P.bryla(U.g(Point(1.8, -3.5).buffer(.62, 14)), 'kosc', r=.6*U.s, kontur=1.2, cien=(1.5, 2.5, 2.5, .4))                          # głowa strzemiączka
    N_ = lambda q, r, **k: P.bryla(U.g(szereg(q, r if isinstance(r, list) else [r]*len(q), .4)), 'nerw', r=.6*U.s, kontur=1.1, cien=k.get('cien', (1.5, 2.5, 2.5, .3)))
    N_([(-9.8, -11.6), (-14, -9.8), (-19, -5), (-22, .6), (-25.6, 2.6)], .3)                                                         # n. skalisty większy -> kanał skrzydłowy
    rk = rowek(P, U, KSK, [1, 1, 1, 1, 1.2]); K['ksk'] = rk; N_([(-22.6, 1.6), (-26, 2.6), (-30, 3.4), (-34, 4.2), (-37.6, 4.4)], .32)
    P.dolek(pl([(-10.8, -12.2), (-9, -12.2), (-8, -11), (-9.4, -10.6)], .3), .85, 3, '#3d2114')                                      # rozwór kanału n. twarzowego
    N_([(-9.4, -11.3), (-7.6, -9.8), (-5.8, -8.3)], .36); N_([(x-.28, y) for x, y in TW], .52); P.bryla(U.g(affinity.rotate(affinity.scale(Point(-5.9, -8.3).buffer(1, 18), 1.35, .95), 30)), 'nerw', r=.9*U.s, kontur=1.2)      # n. twarzowy, zwój kolanka
    # struna bębenkowa w swoim kanaliku
    K['kst'] = rowek(P, U, [(8.6, 11.4), (7.4, 8.6), (6, 5.4)], .62); N_([(8.6, 11.6), (7.2, 8.5), (5.8, 5.4), (4.4, 1), (3.2, -1.6)], [.3, .27, .25, .23, .2])
    # otwór kolcowy: przecięte dno środkowego dołu czaszki
    ko = k_([(-27, -8), (-21, -9.8), (-15.6, -10), (-14.6, -7.4), (-16, -5), (-21, -4.6), (-27, -4.6)], .5); P.cien(U.g(ko), 4, 7, 8, .3, w=U.g(box(-23, -20, 0, 20))); wt = (U.g(box(-40, -20, -24.4, 10)), 1.3*U.s); P.bryla(U.g(ko), 'kosc', r=1*U.s, kontur=1.3, wtop=wt); P.bryla(U.g(ko.buffer(-.7)), GABKA, r=5, wyp=.4, faktura=3, ziarno=5, kontur=.9, konturop=.5, wtop=wt); K['kol'] = U.g(ko)
    rowek(P, U, [(-17.8, -4.6), (-17.3, -10)], 1.05, .7)
    if tlo0 is not None:
        zanik(P, tlo0, box(-80, -80, 1100, 26), 20); zanik(P, tlo0, box(-80, -80, 22, 760), 18); zanik(P, tlo0, box(1012, -80, 1100, 700), 14)
        zanik(P, tlo0, Polygon([(-80, 700), (380, 724), (760, 724), (860, 740), (1100, 740), (1100, 1300), (-80, 1300)]), 10)

def przekroj(P, tlo0):
    pl = lambda q, s_=.5: W.g(k_(q, s_)); kr = lambda q, w=1.4, o=.5, kol='#7a5c38': P.kreska(W.l(q), kol, w, o)
    # małżowina uszna i skóra głowy
    au = pl([(24, -7), (26.6, -10), (30, -15), (34.6, -19), (38.4, -18.6), (39.4, -15), (37.2, -9.4), (35.4, -4), (36, 1.6), (35.2, 8), (32.4, 14.6), (29, 17.6), (26.4, 15.6), (27, 10), (27.4, 6.4), (24, 5.4)])
    P.bryla(au, RKT, r=1.7*W.s, kontur=1.6, cien=(5, 8, 10, .28)); P.dolek(pl([(29, -9.6), (33.4, -14.6), (36, -14.4), (34, -8), (32, -3), (32.4, 3), (31, 8), (29, 5), (28.6, -3)]), .34, 7)
    P.bryla(pl([(29.4, -8), (32, -12), (33.4, -11), (31.4, -6), (30, -5)]), RKT, r=.9*W.s, kontur=.8)
    P.bryla(pl([(22, -21), (26, -21), (27, -14), (25.6, -8), (24, -4.4), (21, -4.4), (21, -12)]), RKT, r=1.4*W.s, kontur=1.2); P.bryla(pl([(12, 5), (24, 4), (27.4, 6), (26.4, 12), (22, 18), (14, 18), (10, 12)]), RKT, r=2*W.s, kontur=1, wtop=(W.g(box(0, 13, 40, 30)), 2*W.s))
    # most i zawartość tylnego dołu czaszki (z lewej)
    P.bryla(pl([(-66, -19), (-55, -17.6), (-48.6, -13), (-45.4, -5), (-45, 4), (-47.4, 11), (-53, 16.4), (-66, 18)], .8), 'mozg', r=5*W.s, wyp=.7, kontur=1.4, wlokna=[W.l([(-66, y), (-56, y*.96), (-46, y*.7)]) for y in range(-15, 16)]*2, w_moc=.35, cien=(4, 7, 9, .25))
    # kość skroniowa w przekroju czołowym
    ks = k_([(-34.6, -4.4), (-31, -9.4), (-25, -12.6), (-17, -14.4), (-10.6, -16), (-5, -13.8), (1, -13.6), (7, -15), (12.4, -17.6), (17, -21), (22.4, -21), (24.4, -14), (23.4, -7.6), (21, -5.2), (18, 4.6), (14, 6.6), (11, 9.4), (5, 10.6), (0, 10.6), (-3, 14.6), (-6, 13), (-7, 9.8), (-12, 8.8), (-16, 10.6), (-24, 9), (-31, 6), (-34.4, 2.6)], .6)
    gabka(P, W, ks, .9, 5.5, 3.2, cien=(5, 8, 10, .35), r=1); K['ks'] = W.g(ks)
    komorki(P, W, k_([(7, -13.6), (12, -16), (17, -19), (21.6, -19), (22.6, -13), (20.6, -7.6), (9, -6.6), (6.6, -9)], .5), 26, .3, 4)
    # przewód słuchowy zewnętrzny: chrząstka, skóra, światło
    for q in ([(24.6, -5.4), (20.6, -5.8), (16.6, -5.2)], [(25.6, 5.4), (20.6, 5.6), (15.4, 5.4)]): P.bryla(W.g(szereg(q, [1.2, 1.1, .8], .4)), 'chrzastka', r=1*W.s, kontur=1.2)
    zw = szereg([(31, -.6), (25, -1), (18, -.6), (10, .4), (2, -.1)], [6, 4.9, 4.4, 4.3, 4.9], .5); P.bryla(W.g(zw.intersection(Polygon([(3.9, -6), (40, -9), (28.6, -5), (28.4, 6), (.4, 6), (0, 4)]).buffer(0))), RKT, r=1.4*W.s, kontur=1.2)
    sw = k_([(27.6, -4.2), (20, -4.4), (10, -3), (3.8, -4), (2.6, -1.4), (1, .6), (1, 3.6), (9, 3.7), (18, 2.8), (28, 3.4), (29, -.4)], .5); P.bryla(W.g(sw), ('#8f5f4c', '#c79682', '#e8c6b5', '#6d4433'), r=3*W.s, wyp=-.7, kontur=1); P.dolek(W.g(sw), .45, 9, '#4a2419'); K['sw'] = W.g(sw)
    # jama bębenkowa
    ja = pl([(3.8, -4.6), (5, -7.4), (3.8, -10.8), (0, -11.8), (-3.6, -10.4), (-4.8, -7), (-5, -3.6), (-3.4, -1), (-3, 1.6), (-4.4, 4.4), (-3.4, 7.4), (-.8, 7.8), (.6, 5.4), (.9, 3.8), (.6, .6), (2.2, -1.6)], .4)
    P.bryla(ja.buffer(.35*W.s), 'kosc', r=.8*W.s, kontur=1.2); P.bryla(ja, SLK, r=1.6*W.s, wyp=.5, kontur=.8); P.dolek(ja, .5, 7, '#4a2419')
    # błędnik: ślimak, przedsionek, kanały półkoliste
    R_ = lambda q, r, **k: P.bryla(W.g(szereg(q, r if isinstance(r, list) else [r]*len(q), .3)), BLED, r=.9*W.s, kontur=1.2, cien=k.get('cien', (2, 3, 4, .3)))
    luk = lambda cx, cy, a, b, t0, t1, n=16, kt=0: [(cx+a*math.cos(t)*math.cos(kt)-b*math.sin(t)*math.sin(kt), cy+a*math.cos(t)*math.sin(kt)+b*math.sin(t)*math.cos(kt)) for t in [math.radians(t0+(t1-t0)*i/n) for i in range(n+1)]]
    R_(luk(-10.6, -9.4, 3.1, 3.9, 130, 410), .55); R_(luk(-6.6, -7.8, 3, 1.5, 150, 400, 14, -.2), .5)
    P.bryla(pl([(-10.6, -6.6), (-7.6, -7.4), (-5.6, -5.4), (-5.8, -2.6), (-8, -1.2), (-10.6, -2.4), (-11.6, -4.6)], .3), BLED, r=1.6*W.s, kontur=1.2)
    sp = [(-9.2, -1.8), (-8.4, .6), (-8.6, 3.2), (-10.6, 5.2), (-13.6, 5.4), (-15.8, 3.4), (-15.8, .8), (-13.8, -.8), (-11.6, -.2), (-10.6, 1.8), (-11.6, 3.4), (-13.4, 3.2), (-14, 1.8), (-13, .9), (-12.2, 1.6)]
    R_(sp, [1.5, 1.45, 1.4, 1.35, 1.3, 1.2, 1.1, 1, .95, .9, .8, .75, .65, .55, .4]); K['sl'] = W.g(szereg(sp, 1.2, .5))
    # przewód słuchowy wewnętrzny z nerwami VII i VIII
    pw = szereg([(-36, -.8), (-30, -1), (-24, -1.2), (-18.6, -1.4)], [3.4, 2.9, 2.7, 2.2], .5); P.bryla(W.g(pw.buffer(.4).intersection(ks)), 'kosc', r=1*W.s, kontur=1.2); P.bryla(W.g(pw.intersection(ks.buffer(.2))), KG, r=2*W.s, wyp=.4, kontur=0); P.dolek(W.g(pw.intersection(ks)), .55, 6, '#3d2114')
    n_ = lambda q, r: P.bryla(W.g(szereg(q, r, .4)), 'nerw', r=.8*W.s, kontur=1.2, cien=(2, 3, 4, .3))
    n_([(-46.4, -4.6), (-38, -3.6), (-28, -2.8), (-20, -3), (-16.6, -5.4), (-14.6, -8)], [.7, .7, .65, .6, .6, .5]); n_([(-46.4, -1), (-38, -.6), (-28, -.4), (-21, -.8)], [1.3, 1.2, 1.2, 1.1]); n_([(-22, -.4), (-18.6, .8), (-15.8, 1.6), (-13.4, 1.9)], [1, .8, .7, .4]); n_([(-22, -1.2), (-17.6, -2.6), (-13, -3.6), (-9.8, -4)], [.9, .7, .6, .4])
    # błona bębenkowa i kosteczki
    P.bryla(W.g(szereg([(-.6, -9), (-1.6, -7.4), (-1.9, -5.2), (-1.7, -4.2)], [1.3, .8, .4, .45], .3)), 'kosc', r=.8*W.s, kontur=1.1, cien=(2, 3, 3, .35))            # kowadełko
    P.bryla(W.g(Polygon(szereg([(-2.2, -4.2), (-4.6, -5.3)], [.3, .26], .2).union(szereg([(-2.2, -4.2), (-4.6, -3.2)], [.3, .26], .2)).union(szereg([(-4.8, -5.7), (-4.9, -2.9)], [.3, .3], .2)).buffer(.02).exterior)), 'kosc', r=.4*W.s, kontur=1); P.plama(W.g(Polygon([(-2.9, -4.2), (-4.4, -4.9), (-4.4, -3.6)])), '#8a5a4a', .9)
    P.bryla(W.g(szereg([(4.2, -4.4), (2.8, -1.8), (1, .5), (.7, 2.4), (.8, 4)], [.32]*5, .3)), ('#a8a49c', '#e6e1d6', '#ffffff', '#6f6a60'), r=.4*W.s, kontur=1.2, cien=(2, 3, 3, .3))
    P.bryla(W.g(szereg([(.9, -9), (1.5, -7.2), (2.2, -4.6), (1.6, -1.8), (.8, .5)], [1.4, .8, .55, .45, .35], .3)), 'kosc', r=.9*W.s, kontur=1.2, cien=(2, 3, 3, .35))   # młoteczek
    if tlo0 is not None: zanik(P, tlo0, box(-80, 760, 18, 1300), 16); zanik(P, tlo0, box(-80, 1184, 1100, 1300), 10)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); tlo0 = None if BEZ_TLA else P.im.copy()
    sciana(P, tlo0); przekroj(P, tlo0); P.zapisz('ucho')

def naczynia():
    T = Tab3('ucho', 'Ucho', H, 'glowa', 'auris', 'strona lewa')
    T.widok('jama', 'Jama bębenkowa', 0, 0, 1000, 748, 'od strony bocznej', (716, 38, 'l'))
    T.widok('przekroj', 'Przekrój ucha', 0, 752, 1000, 448, 'od przodu', (150, 1170, 'l'))
    N = lambda i, q, r, **k: T.naczynie(i, U.l(q), r, w='jama', **k); P_ = lambda x, y: U((x, y))
    ic = N('t-szyjna-wewnetrzna', ICA, [18, 18, 18, 18, 17.6, 17.4, 17, 16.6, 16, 15.6], z=5, poczatek='przeciety', koniec='przeciety', pod=[K['tr'].buffer(.5*U.s)])
    gw = N('t-gardlowa-wstepujaca', [(-3.6, 29), (-4, 23), (-4.2, 18.6), (-2, 14), (.6, 12.6)], (6, 3), z=5, poczatek='przeciety', tlo=True)
    ut = N('t-uszna-tylna', [(6.4, 29), (9.6, 26.4), (13.6, 26.6), (18, 29.4)], (8, 7), z=5, poczatek='przeciety', koniec='przeciety')
    ts = N('t-szczekowa', [(-12.6, 23.4), (-18, 24), (-25, 25), (-32, 23.4), (-36.6, 18), (-39, 11), (-40, 4), (-40, -3)], [11, 11, 10.6, 10, 9.4, 8.6, 8, 7], z=8, poczatek='przeciety', koniec='przeciety')
    om = N('t-oponowa-srodkowa', [(-20, 24.4), (-20.6, 15), (-19.4, 5), (-17.8, -3), (-17.3, -10), (-19, -15), (-22.4, -20), (-24, -23.6)], (7.6, 6), od=ts, z=8, koniec='przeciety', zakryte=[(P_(-17.8, -4.4), P_(-17.4, -9.8))])
    # ===== do kanału n. twarzowego
    rs = N('t-rylcowo-sutkowa', [(10, 26.6), (10, 22), (9.7, 18.4), (9.6, 12), (9.5, 6), (9.2, .4), (8.1, -3.3), (5.2, -5.7), (1, -6.5), (-2.4, -6.9)], [5, 4.8, 4.6, 4.4, 4.2, 4, 3.6, 3.2, 2.8, 2.4], od=ut, z=6)
    gs = N('g-skalista', [(-17.2, -10.8), (-14.6, -13), (-11.6, -13.2), (-9.4, -12), (-7.2, -9.4), (-4.6, -7.6), (-2, -6.9)], (3.6, 2.2), od=om, z=8, klin=True, do=rs, kret=.4)
    for q, sd in (([(9.55, 9), (12.6, 7.6), (15.6, 8.6), (18.6, 7)], 1), ([(9.4, 3), (12, 2), (15, 3.4)], 2), ([(9.6, 14), (12.4, 14.2), (15.4, 16.6)], 3)): N('t-rylcowo-sutkowa', q, (2.4, 1.2), od=rs, z=6, kret=.8, seed=sd)
    N('g-strzemiaczkowa', [(9.4, 4.6), (8.2, 3.8), (7.1, 2.4), (6.5, .2), (5.9, -1.8)], (2.8, 1.3), od=rs, z=7)
    # ===== sieć na wzgórku
    bd = N('t-bebenkowa-dolna', [(-4.1, 20), (-4.4, 16), (-4.3, 12), (-3.9, 8.6), (-3.2, 5), (-2.2, 1.4), (-1, -2)], (3.8, 1.8), od=gw, z=6, zakryte=[(P_(-4.45, 17), P_(-3.9, 8.6))])
    bt = N('t-bebenkowa-tylna', [(9.6, 12.6), (8.2, 9.6), (6.6, 6), (4.2, 3.4), (1.4, 1.8), (-2.2, 1.6)], (3.4, 1.6), od=rs, do=bd, z=6)
    bp = N('t-bebenkowa-przednia', [(-15.4, 23.7), (-15.6, 16), (-14.8, 8), (-13, 1), (-11, -2.4), (-8, -2.8), (-5, -1.2), (-2, .8)], (3.6, 1.5), od=ts, z=8, do=bd, zakryte=[(P_(-12.8, .5), P_(-9.7, -2.8))], kret=.4)
    bg = N('t-bebenkowa-gorna', [(-17.3, -10), (-14.4, -11.2), (-11.4, -10.6), (-8.6, -8), (-6.4, -5), (-3.6, -2.6), (-1.2, -1.4)], (3.4, 1.5), od=om, z=7, do=bd, zakryte=[(P_(-12.4, -10.9), P_(-8, -7.2))], kret=.4)
    sb = N('g-szyjno-bebenkowa', [(-9.7, 7.6), (-7.6, 6), (-5.4, 4.8), (-3.2, 4.8)], (3.2, 1.8), od=ic, z=7, do=bd, zakryte=[(.24, .52)])
    for c, t0, q, sd in ((bd, 0, [(-3.4, 5.8), (-1, 5), (1.4, 5.6)], 1), (bd, 0, [(-1.6, -.4), (1, -.8), (3, .4)], 2), (bt, 0, [(3, 2.6), (3.4, 5.4), (1.8, 7)], 3), (bp, 0, [(-6.4, -2), (-7, 1), (-6.2, 3.6)], 4), (bg, 0, [(-7.4, -6.4), (-4, -7), (-1, -8.4), (3, -8.6)], 5)):
        N(c['id'], q, (1.6, .8), od=c, z=c['z'], kret=.5, seed=sd, p=1)
    # ===== kanał skrzydłowy
    ks = N('t-kanalu-skrzydlowego', [(-40, 6), (-37.4, 5.4), (-33, 5), (-29, 4.2), (-25, 3.2)], (4, 2.2), od=ts, z=7)
    N('t-szyjna-wewn--g-kanalu-skrzydlowego', [(-21, 2.4), (-23.4, 2.9), (-26.6, 3.6), (-29.4, 4.3)], (3.6, 2.2), od=ic, z=7, do=ks)
    N('t-kanalu-skrzydlowego', [(-28.4, 4.1), (-26.6, 7.6), (-23.6, 10.8), (-19.6, 8.6), (-15.6, 6)], (2.2, 1.1), od=ks, z=7, kret=.5)
    # ===== przekrój czołowy
    F = lambda i, q, r, **k: T.naczynie(i, W.l(q), r, w='przekroj', **k)
    s2 = F('t-szczekowa', [(20, 16.6), (12, 15.4), (4, 16), (-3, 18)], (10, 9.4), z=6, poczatek='przeciety', koniec='przeciety')
    ug = F('t-uszna-gleboka', [(11.4, 15.4), (12, 10), (11, 6), (8, 4.5), (4, 4.6), (1.8, 3.4), (1.6, .8), (3, -1.4), (4.2, -3.6)], [4.6, 4.2, 3.8, 3.4, 3, 2.6, 2.2, 1.8, 1.3], od=s2, z=6, zakryte=[(W((11.95, 9.4)), W((11, 6)))])
    F('t-uszna-gleboka', [(10.4, 5.4), (15, 4.4), (20, 3.8), (25, 4.4)], (2.8, 1.3), od=ug, z=6, kret=.6); F('t-uszna-gleboka', [(11.9, 11.4), (14.6, 7.6), (16.6, 0), (14.6, -4), (9, -4)], (2.4, 1.1), od=ug, z=6, zakryte=[(.12, .34)], kret=.4)
    F('t-uszna-gleboka', [(1.7, 2.6), (.4, 1.2), (.4, -1)], (1.5, .8), od=ug, z=6) if False else None
    ba = F('t-podstawna', [(-53, 20), (-52.6, 8), (-53, -4), (-52.4, -18)], (12, 11.4), z=6, poczatek='przeciety', koniec='przeciety')
    bl = F('t-blednika', [(-52.8, 3), (-47, 3.4), (-40, 2), (-32, 1), (-25, 1.1), (-20.4, 1), (-17, 2.6), (-14.4, 4.6), (-10.6, 5)], [4.4, 4.2, 4, 3.8, 3.4, 3, 2.6, 2.2, 1.3], od=ba, z=6, kret=.5)
    b2 = F('t-blednika', [(-23, 1.1), (-19.4, -1.8), (-15, -4.4), (-10, -4.8), (-7.4, -4)], (2.8, 1.4), od=bl, z=6, kret=.3); F('t-blednika', [(-13.4, -4.7), (-13.4, -8.6), (-11.4, -12.4), (-8.6, -12.2)], (2, 1), od=b2, z=6); F('t-blednika', [(-9.6, -4.8), (-7, -7), (-4.6, -8.4)], (1.7, .9), od=b2, z=6); F('t-blednika', [(-15.6, 3.8), (-13.6, 2), (-11.6, 2)], (1.8, .9), od=bl, z=6)
    # ===== podpisy
    def p(i, w, V, x, y, k, cel, pp=1): T.podpis(i, x, y, k, V(cel), pp, w=w)
    A_ = lambda *a: p(a[0], 'jama', U, *a[1:]); B_ = lambda *a: p(a[0], 'przekroj', W, *a[1:])
    A_('t-bebenkowa-gorna', 450, 50, 's', (-13.4, -11)); A_('g-skalista', 580, 84, 'l', (-11.4, -13.1)) ; A_('t-bebenkowa-przednia', 306, 480, 'p', (-15.6, 13)); A_('t-bebenkowa-dolna', 592, 610, 'l', (-4.25, 14.4)); A_('t-bebenkowa-tylna', 905, 372, 'l', (4.8, 4)); A_('t-rylcowo-sutkowa', 905, 640, 'l', (9.9, 21)); A_('g-strzemiaczkowa', 905, 270, 'l', (6.7, 1))
    A_('g-szyjno-bebenkowa', 306, 560, 'p', (-7.4, 5.9)); A_('t-kanalu-skrzydlowego', 44, 330, 'p', (-34, 5.1)); A_('t-szyjna-wewn--g-kanalu-skrzydlowego', 142, 225, 's', (-24.6, 3.2)); A_('t-szyjna-wewnetrzna', 396, 730, 'p', (-9.4, 22)); A_('t-oponowa-srodkowa', 226, 90, 'p', (-19.4, -15.8)); A_('t-szczekowa', 44, 660, 'p', (-35, 20.4), 2); A_('t-uszna-tylna', 905, 725, 'l', (13, 26.5), 2); A_('t-gardlowa-wstepujaca', 580, 690, 'l', (-4, 22), 2)
    B_('t-uszna-gleboka', 800, 1130, 'l', (12, 11)); B_('t-blednika', 210, 880, 's', (-34, 1.2)); B_('t-podstawna', 130, 1120, 'l', (-52.8, 10), 2); B_('t-szczekowa', 640, 1186, 'p', (1, 16.6), 2)
    b = lambda n, V, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, V(cel) if cel else None, la, pp)
    b('wzgórek', U, 590, 400, 's', (-.4, 3.4), 'promontorium'); b('nerw twarzowy (kanał otwarty)', U, 780, 480, 'l', (8.8, 8.4), 'nervus facialis'); b('strzemiączko', U, 660, 230, 's', (1.8, -3.5), 'stapes'); b('jama sutkowa', U, 820, 200, 's', (14.6, -8), 'antrum mastoideum'); b('komórki sutkowe', U, 900, 470, 's', (21, 8), 'cellulae mastoideae'); b('trąbka słuchowa', U, 300, 420, 'p', (-13.8, 4), 'tuba auditiva'); b('m. napinacz błony bębenkowej', U, 400, 260, 's', (-12, -2), 'm. tensor tympani'); b('m. strzemiączkowy', U, 740, 420, 'l', (6.6, 2.4), 'm. stapedius', 3)
    b('otwór rylcowo-sutkowy', U, 790, 590, 'l', (9.4, 18.2), 'foramen stylomastoideum'); b('dół szyjny', U, 650, 560, 's', (2.4, 13), 'fossa jugularis'); b('kanał skrzydłowy (otwarty)', U, 180, 440, 's', (-31, 4), 'canalis pterygoideus'); b('dół skrzydłowo-podniebienny', U, 60, 260, 'p', (-40.4, -4), 'fossa pterygopalatina'); b('okienko okrągłe', U, 700, 520, 's', (3.8, 4), 'fenestra cochleae', 3); b('struna bębenkowa', U, 740, 560, 'l', (7.4, 8.8), 'chorda tympani', 3); b('otwór kolcowy', U, 300, 260, 'p', (-17.6, -7), 'foramen spinosum', 3); b('m. napinacz podniebienia', U, 200, 690, 's', (-26, 19), 'm. tensor veli palatini', 3); b('kość klinowa', U, 120, 200, 's', (-33, -9), 'os sphenoidale', 3)
    b('przewód słuchowy zewnętrzny', W, 830, 880, 's', (17, -1), 'meatus acusticus externus'); b('błona bębenkowa', W, 660, 1060, 's', (.9, 1.6), 'membrana tympani'); b('ślimak', W, 470, 1080, 's', (-12.4, 4.8), 'cochlea'); b('kanały półkoliste', W, 480, 800, 's', (-10.6, -13.2), 'canales semicirculares'); b('przedsionek', W, 560, 860, 's', (-8, -3), 'vestibulum', 3); b('nerw statyczno-słuchowy', W, 270, 1060, 's', (-33, -.4), 'nervus statoacusticus'); b('przewód słuchowy wewnętrzny', W, 320, 800, 's', (-26, -3), 'meatus acusticus internus'); b('most', W, 90, 900, 's', (-50, -8), 'pons'); b('młoteczek', W, 660, 830, 'l', (1.2, -9), 'malleus', 3); b('kowadełko', W, 560, 790, 's', (-.8, -9), 'incus', 3); b('małżowina uszna', W, 950, 1130, 's', (34, 10), 'auricula')
    # ===== przejścia
    q = lambda t, i, V, pt, k, n, d: T.przejscie(t, i, V(pt)[0]+d[0], V(pt)[1]+d[1], k, n)
    q('szczekowa', 't-szczekowa', U, (-40, 11), 'l', 'T. szczękowa', (24, 60)); q('szyja', 't-szyjna-wewnetrzna', U, (-9.4, 29), 'd', 'Szyja', (0, -2)); q('mozg', 't-podstawna', W, (-52.4, -18), 'g', 'Mózgowie', (26, -10)); q('jezyk-gardlo', 't-gardlowa-wstepujaca', U, (-3.6, 29), 'd', 'Gardło', (60, 6)); q('glowa-bok', 't-uszna-tylna', U, (18, 29.4), 'd', 'Głowa z boku', (60, 0))
    return T
podklad(); naczynia().zapisz()
