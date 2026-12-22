#!/usr/bin/env python3
"""Tablica 8 „szczekowa”: dół skroniowy i podskroniowy z lewej strony, okno w sklepieniu czaszki, schemat trzech części. Fakty: Bochenek t. V, s. 295–300 (ryc. 165, 166)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T3_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1150; U = Uklad(5.15, -142, -127); K = {}
h = lambda *p: hd(*p)                     # mm przed przechyleniem głowy -> po przechyleniu
u = lambda pts: U.l(hd(*pts))             # -> jednostki tablicy
g_ = lambda *p, s_=.8: ksztalt(hd(*p), s_)
# ------------------------------------------------------------- kształty (mm, płaszczyzna frankfurcka)
SZCZ = g_((-90, -24), (-96, -20), (-102.5, -8), (-99, -4), (-94, 6), (-92, 16), (-97.5, 23), (-93, 27), (-93.5, 38), (-84, 41.5), (-66, 42), (-51, 40), (-47.5, 32), (-48, 20), (-51.5, 9), (-56, 1), (-64, -4), (-78, -14))
SKRZ = g_((-46, -2), (-41, -5), (-36, 3), (-35, 17), (-36.4, 33), (-40, 37.4), (-43.4, 34), (-45, 22), (-46.6, 11))      # blaszka boczna wyrostka skrzydłowatego
ORB = g_((-90, -28), (-79, -28.5), (-68, -26), (-61.5, -18), (-60, -8), (-63, -1), (-72, 2), (-82, 2.4), (-88, 1), (-91.4, -8), (-92.4, -19))
OKNO = g_((-54, -40), (-46, -31.5), (-32, -26), (-16, -27), (0, -33), (14, -41), (19, -55), (13, -74), (-4, -87), (-26, -89), (-44, -80), (-54, -62), s_=1)
ZUCHWA_ = g_(*ZUCHWA)
WYCIECIE = g_((-50, -20), (-24, -20), (-20.4, 2), (-19.6, 9), (-19.4, 20), (-20, 31), (-25, 38.5), (-34, 41.5), (-46, 44), (-60, 40), s_=.8)       # usunięta część gałęzi (z wyrostkiem dziobiastym)
ZOST = ZUCHWA_.difference(WYCIECIE)
KANAL = [(-29, 37), (-32.5, 44), (-37.5, 53.5), (-44, 61), (-52, 66.4), (-60, 70.6), (-68, 73.8)]
OKNOZ = g_((-32, 41.5), (-37, 45), (-44, 53.4), (-53, 58.6), (-64, 60), (-76, 60.4), (-80, 66), (-79, 76), (-73, 79.6), (-62, 76.6), (-51, 71.6), (-42, 65.6), (-34, 56), (-28.6, 45))
OKNOS = g_((-52, 25), (-58, 23), (-66, 24.6), (-74, 23), (-81, 22), (-86, 25.4), (-85, 33), (-78, 36.2), (-66, 36.6), (-55, 36), (-51, 32))

SCH = [(972, 992), (944, 982), (905, 988), (870, 1000), (838, 997), (808, 981), (780, 968), (757, 950), (744, 922)]          # pień na schemacie
def kresy(P, pts, w=1.5, o=.5, kol='#7a5c38'): P.kreska(u(pts), kol, w*U.f, o)
def zab(P, x, y, w, hh, s, korzenie, dl):
    """Ząb z korzeniami (w oknie kości): s=1 górny (korona w dół), -1 dolny."""
    for kx, rx, sk in korzenie:
        g = szereg(h((x+kx, y), (x+kx+rx*.4, y-s*dl*.45), (x+kx+rx, y-s*dl*sk)), [w*(.5 if len(korzenie) == 1 else .3), w*(.36 if len(korzenie) == 1 else .22), .5], .5)
        P.bryla(U.g(g), KORZ, r=1.3*U.s, kontur=1.1, cien=(2, 3, 3, .3))
def zeby_(P, gora):
    sz = [5.2, 4.6, 5.4, 5.6, 5.6, 8.2, 8.2, 7]; hs = (9.6, 8.6, 10, 8, 7.6, 7, 6.6, 6)
    x = -95.5 if gora else -93.5; y = 40 if gora else 57; out = []
    for j, w in enumerate(sz):
        w2 = w*(.55 if j == 0 else .8 if j == 1 else 1); s = 1 if gora else -1; out.append((x+w2/2, y+(0 if j < 3 else .6), w2, hs[j], s, j)); x += w2
    return out
def korony(P, gora):
    for c, y, w, hh, s, j in zeby_(P, gora):
        g = g_((c-w*.36, y-3*s), (c-w*.5, y+hh*.45*s), (c-w*.42, y+hh*.9*s), (c, y+hh*(1.02 if j != 2 else 1.12)*s), (c+w*.42, y+hh*.9*s), (c+w*.5, y+hh*.45*s), (c+w*.36, y-3*s), s_=.5)
        P.bryla(U.g(g), ZAB, r=2.2*U.s, kontur=1.2, cien=(1.5, 2, 2, .2))
def korzenie(P, gora, od, do):
    for c, y, w, hh, s, j in zeby_(P, gora)[od:do]:
        k = [(-w*.24, -.3, 1), (w*.24, .5, .95)] if j > 4 else [(0, .8, 1)]
        zab(P, c, y-1.5*s, w, hh, s, k, (11, 11, 14, 12, 12, 10.6, 10, 9)[j]*(1 if not gora else .9))

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); f = U.f; M = lambda *a, **k: miesien(P, U, *a, **k); tlo0 = None if BEZ_TLA else P.im.copy()
    Mh = lambda L, R, *a, **k: M(hd(*L), hd(*R), *a, **k)
    # ===== sylwetka i szyja
    sk = U.g(skora_glowy()); P.cien(sk, 8, 12, 16, .2); P.bryla(sk, 'skora', r=52, wyp=.45, plamy=.6, faktura=.06, ziarno=3, kontur=1.7); P.plama(sk.buffer(-28), '#e6bda6', .34, 16)
    if not BEZ_TLA: zanik(P, tlo0, box(715, 800, 1100, 1300).union(Polygon([(560, 1130), (1100, 1130), (1100, 1300), (560, 1300)])), 26)
    # ===== puszka czaszki
    kosc(P, U, k_(hd(*PUSZKA), 1.5), 17, faktura=.25, ziarno=17, wyp=.8)
    P.plama(U.g(g_((-78, -28), (-70, -52), (-46, -62), (-20, -58), (4, -42), (14, -16), (-4, -8), (-30, -4), (-56, -4), s_=1.5)), '#8a6a44', .15, 11*f)
    kresy(P, CIEMIE, 2.2, .45); kresy(P, [(-34, -117), (-38, -104), (-43, -90), (-42, -72)], 1.6)
    kresy(P, [(19, -46), (24, -32), (27, -10)], 1.6); kresy(P, [(62, -91), (58, -74), (48, -56), (44, -36), (34, -18), (28, -6)], 1.8); kresy(P, [(-54, -42), (-64, -35), (-76, -27)], 1.5); kresy(P, [(-50, -31), (-48, -20), (-42, -8)], 1.4, .4)
    kresy(P, [(28, 4), (44, 16), (60, 17), (76, 6)], 2.2, .4)
    # ===== dół podskroniowy – głębia
    gl = g_((-60, -8), (-48, -11), (-30, -11), (-14, -7), (-4, 2), (-5, 30), (-11, 60), (-26, 66), (-46, 56), (-47, 40), (-46, 10)); P.bryla(U.g(gl), ('#6d3a34', '#a4695d', '#cf998a', '#53261f'), r=9*U.s, kontur=0, wyp=.5, cien=None)
    P.dolek(U.g(gl), .55, 9*f, '#3d1f18')
    pods = g_((-58, -13), (-44, -15), (-26, -14), (-14, -9), (-20, -2.6), (-32, -.6), (-44, -2), (-54, -5)); kosc(P, U, pods, 4, kontur=0, wtop=(U.g(g_((-70, -30), (0, -30), (0, -9), (-14, -8), (-30, -10.6), (-60, -10))), 1.6*U.s), cien=(2, 5, 6, .4))      # powierzchnia podskroniowa skrzydła większego
    for q, (a, b), kt in ((( -23.6, -4.2), (2.1, 1.7), 0), ((-29.6, -4.8), (2.9, 1.7), -8)): P.dolek(U.g(affinity.rotate(affinity.scale(Point(HD(q)).buffer(1, 16), a, b), kt)), .95, 2.4*f, '#3a2015')     # otwór kolcowy i owalny
    # napinacz podniebienia i m. skrzydłowy przyśrodkowy
    Mh([(-41, -1), (-39, 14), (-39, 34)], [(-27, -1), (-31, 14), (-37.6, 35)], (0, .1), n=26, r=5, paleta=CIEM)
    Mh([(-43.6, 16), (-41, 34), (-33, 50), (-24, 66)], [(-34, 13), (-29, 28), (-20, 42), (-10, 56)], (.0, .05), n=60, r=6, paleta=('#7d3f3a', '#c07c70', '#eab6a6', '#5a2925'))
    # ===== szczęka, oczodół
    kosc(P, U, SZCZ, 10, faktura=.3)
    P.bryla(U.g(ORB), FAT, r=5*U.s, faktura=1.6, ziarno=11, plamy=1.2, wyp=.6, kontur=1.4); P.dolek(U.g(ORB), .5, 7*f)
    ga = affinity.scale(Point(HD((-83.6, -13))).buffer(1, 40), 12, 11.8); ga = ga.union(affinity.rotate(affinity.scale(Point(HD((-93.2, -13.4))).buffer(1, 24), 3.6, 5.6), 7))
    Mh([(-58, -20), (-70, -24.6), (-82, -26)], [(-58, -16.6), (-70, -20.6), (-80, -23)], (.05, .1), n=20, r=2, paleta=CIEM)
    K['pd'] = Mh([(-59, -9.4), (-70, -5), (-82, -3)], [(-59, -5), (-70, -.6), (-84, .6)], (.04, .08), n=26, r=2.4)                   # prosty dolny
    P.bryla(U.g(ga), ('#b9b4ab', '#f1ede4', '#ffffff', '#8b8073'), r=11*U.s, kontur=1.5, cien=(4, 6, 7, .4))
    P.bryla(U.g(ga.intersection(affinity.scale(Point(HD((-98, -13.6))).buffer(1, 24), 7.6, 6.6))), ('#5f7480', '#9db4bd', '#e9f4f6', '#43545d'), r=3*U.s, kontur=1.1, op=.9)
    Mh([(-58, -15), (-68, -17), (-79, -16.6)], [(-58, -9.6), (-68, -9.6), (-79, -10)], (.04, .16), n=34, r=2.8)                      # prosty boczny
    Mh([(-81, -1), (-85, .4), (-89.6, -.6)], [(-78, -4.6), (-84, -4), (-90, -3.6)], (.12, .1), n=16, r=1.6)                         # skośny dolny
    lz = g_((-88, -26.6), (-82, -27.6), (-76, -25), (-74.4, -20.6), (-79, -20.4), (-85, -22.8)); P.bryla(U.g(lz), 'gruczol', r=2.6*U.s, faktura=1.6, ziarno=8, cien=(2, 4, 4, .3)); K['lz'] = U.g(lz)
    # brzeg oczodołu nad okiem i pod okiem (przecięcie kości jarzmowej)
    kosc(P, U, g_((-92.5, -24), (-88, -30), (-79, -30.6), (-74.6, -27.4), (-79.6, -26), (-86, -26.4), (-90.4, -21)), 2.4, cien=(3, 5, 5, .35))
    przekroj_kosci(P, U, *HD((-76.6, -28)), 2.6, 1.9, 20)
    kosc(P, U, g_((-92, 0), (-86, -1), (-76, 1.4), (-66, .4), (-57, -3.4), (-52, 1), (-58, 6), (-70, 9), (-84, 9), (-92, 8)), 3, wtop=(U.g(g_((-96, 6), (-76, 7), (-50, 5), (-50, 20), (-96, 20))), 2*U.s))     # dno oczodołu
    rowek = szereg(h((-56, -1.4), (-62, 1.6), (-69, 3.6)), [1.5, 1.7, 1.4], .6); P.dolek(U.g(rowek), .5, 2*f)                             # bruzda podoczodołowa
    przekroj_kosci(P, U, *HD((-65, 14.6)), 6.2, 4.4, 24)                                                                             # odcięty wyrostek jarzmowy szczęki
    fo = affinity.scale(Point(HD((-79.6, 13.4))).buffer(1, 16), 1.9, 1.5); P.dolek(U.g(fo), .9, 2*f); K['fo'] = U.g(fo)
    okno_kosci(P, U, OKNOS, 1.1, lambda P: (P.bryla(U.g(OKNOS), SLUZC, r=4*U.s, wyp=.5, kontur=0), korzenie(P, True, 2, 8)), .5)
    dsp = g_((-55, -8), (-50, -11), (-45.6, -8), (-44.8, 2), (-46.6, 11), (-48.6, 14), (-51.4, 7), (-54.6, 0)); P.bryla(U.g(dsp), ('#4b2a1f', '#7c5039', '#a67a5c', '#3a1d14'), r=3*U.s, wyp=.4, kontur=0); P.dolek(U.g(dsp), .6, 5*f, '#2e150d'); K['dsp'] = U.g(dsp)       # dół skrzydłowo-podniebienny
    kosc(P, U, SKRZ, 3.2, cien=(3, 5, 5, .4)); K['skrz'] = U.g(SKRZ)
    # ===== okno w sklepieniu: opona twarda
    def opona(P):
        P.bryla(U.g(OKNO), OPONA, r=20*U.s, wyp=.55, faktura=.35, ziarno=26, plamy=1.6, kontur=0)
        for q in ([(-50, -60), (-36, -64), (-22, -74), (-10, -86)], [(-40, -34), (-30, -46), (-12, -52), (6, -66)], [(-30, -88), (-20, -70), (-4, -62), (16, -60)]): P.kreska(u(q), '#8a7a70', 2*f, .16)
    okno_kosci(P, U, OKNO, 2.2, opona, .6, 5); K['okno'] = U.g(OKNO)
    K['czaszka'] = U.g(g_(*PUSZKA).union(pods).difference(OKNO))
    # ===== m. skroniowy: płat przedni i tylny
    K['tp'] = Mh([(-78.6, -31), (-77.6, -44), (-73, -57), (-64.6, -69.6)], [(-68.6, -30), (-67, -41), (-63.6, -51), (-57.6, -62)], n=40, r=4, cien=(4, 7, 7, .35))
    K['tt'] = Mh([(18, -76.6), (30, -64), (38, -46), (36, -25), (26, -11)], [(17.4, -66), (23.4, -56), (25, -44), (22, -29), (14, -16)], n=60, r=5, cien=(4, 7, 7, .35))
    for c in (([(-68.6, -30), (-67, -41), (-63.6, -51), (-57.6, -62)]), [(17.4, -66), (23.4, -56), (25, -44), (22, -29), (14, -16)]): P.bryla(U.g(szereg(hd(*c), [.5]+[1.5]*(len(c)-2)+[.5], .8)), CIE, r=1.3*U.s, faktura=1.4, ziarno=4, kontur=1)
    # ===== kość skroniowa: wyrostek sutkowaty, otwór słuchowy, nasada łuku jarzmowego
    kosc(P, U, g_(*SUTEK), 7, faktura=.4, cien=None, wtop=(U.g(g_((-10, -16), (34, -16), (34, 9), (20, 11), (2, 9), (-10, 6), s_=1)), 3.2*U.s))
    kosc(P, U, g_((-5.4, -5), (0, -7), (5.4, -4), (5.8, 3), (3, 8), (-3, 9.4), (-6.4, 5), (-6.6, -1)), 2.4, cien=None); P.plama(U.g(g_((-3.4, -1), (0, -4.6), (3.4, -1), (3, 4.2), (-2, 4.8), s_=.6)), '#7a573a', .8, 1); P.dolek(U.g(g_((-3.4, -1), (0, -4.6), (3.4, -1), (3, 4.2), (-2, 4.8), s_=.6)), .9, 3*f); K['usz'] = U.g(g_((-3.4, -1), (0, -4.6), (3.4, -1), (3, 4.2), (-2, 4.8), s_=.6))
    rylec(P, U)
    # ===== m. skrzydłowy boczny: głowa dolna cała, górna odcięta
    Mh([(-45, -10.6), (-42, -7), (-39, -4.6)], [(-35, -11.6), (-34, -8), (-33.4, -5)], n=20, r=2.6, ciecie='k')
    K['skb'] = Mh([(-46, 6), (-40, 1.4), (-32, .6), (-24, 1.6), (-15, .6)], [(-42.6, 31), (-39, 28.4), (-32, 19), (-24.4, 10.8), (-15.6, 8.6)], (0, .05), n=80, r=5, w_moc=1.15, paleta=('#74302c', '#bd6f62', '#e6ae9e', '#5a2422'), wtop=(U.g(g_((-50, 0), (-44, 1), (-41.4, 12), (-41, 24), (-39.6, 36), (-50, 38))), 1.6*U.s))
    # ===== policzkowy, wargi
    Mh([(-45, 33), (-60, 36), (-80, 38)], [(-46, 56), (-64, 58), (-82, 50)], (.05, 0), n=40, r=7)
    korony(P, True)
    # ===== żuchwa: dno jamy ustnej, potem kość z oknami
    M([(-42, 64), (-56, 70), (-70, 78), (-82, 85)], [(-44, 94), (-54, 96), (-66, 96), (-82, 90)], n=40, r=6, wtop=(U.g(box(-46, 60, -20, 100)), 3*U.s))
    M([(-41, 87), (-56, 86), (-72, 87), (-83, 86)], [(-42, 92), (-57, 94), (-72, 95), (-85, 91)], (.05, 0), n=20, r=3.6, wtop=(U.g(box(-46, 80, -30, 100)), 3*U.s)); gnyk(P, U)
    korony(P, False)
    kosc(P, U, ZOST, 6.5, cien=(5, 8, 8, .4)); K['zuchwa'] = U.g(ZOST)
    # przekrój przez gałąź na brzegu wycięcia
    kr = krzywa(hd((-19.8, 5), (-19.4, 13), (-19.6, 22), (-21.4, 32), (-26, 38.4), (-34, 41.6), (-43.6, 43.4)), .8); br = pas(kr, [.7]+[1.5]*(len(kr)-2)+[.7]).intersection(ZOST.buffer(.4)); P.bryla(U.g(br), GABKA, r=3, wyp=.6, faktura=2.4, ziarno=4, kontur=1.2)
    def dno_z(P):
        P.bryla(U.g(OKNOZ), GABKA, r=6, wyp=.4, faktura=3.4, ziarno=6, kontur=0); korzenie(P, False, 3, 8)
        P.dolek(U.g(szereg(h(*KANAL), [2.6]*7, .6)), .5, 3*f, '#6d4a2a')
    okno_kosci(P, U, OKNOZ, 1.2, dno_z, .5)
    fm = affinity.scale(Point(HD((-70.6, 74.8))).buffer(1, 14), 2., 1.6); P.dolek(U.g(fm), .85, 2.5*f)
    # m. policzkowy na zębach trzonowych (od wyrostków zębodołowych obu szczęk), z przodu odcięty: po nim biegnie t. policzkowa (s. 298)
    K['pol'] = Mh([(-45.6, 35), (-54, 34.6), (-64, 36.4), (-73, 39.4)], [(-45.6, 59), (-54, 61), (-64, 61.4), (-72.4, 58.4)], (.04, 0), n=60, r=6, cien=(3, 5, 5, .32), wtop=(U.g(box(-46.6, 60, -20, 120)), 1))
    P.bryla(U.g(szereg(hd((-73, 39.6), (-74, 45), (-74, 52), (-72.4, 58.2)), [.4, 1.1, 1.1, .4], .8)), CIE, r=1.1*U.s, faktura=1.4, ziarno=4, kontur=1)
    # kikut żwacza na kącie żuchwy
    K['zw'] = Mh([(-29, 47), (-28.6, 54), (-27, 63)], [(-11, 40), (-12, 50), (-16, 61.6)], (0, .06), n=46, r=5, ciecie='p')
    # łuk jarzmowy: nasada na kości skroniowej, odcięta
    kosc(P, U, g_((-5, -4.6), (-12, -5.6), (-20, -5), (-23, -3), (-22.6, 1.6), (-19, 2.6), (-13, -1), (-6, 1.6)), 2.6, cien=(3, 6, 6, .4)); przekroj_kosci(P, U, *HD((-22.8, -.8)), 1.7, 2.6, 0)
    K['luk'] = U.g(g_((-5, -4.6), (-12, -5.6), (-20, -5), (-23, -3), (-22.6, 1.6), (-19, 2.6), (-13, -1), (-6, 1.6)))
    # ===== usta i nos (jak na tablicy „glowa-bok”)
    g = ksztalt(hd((-107, 25.5), (-100, 25), (-97.4, 30), (-96.4, 38), (-96.6, 50), (-98.6, 58), (-101.8, 60.5), (-108.5, 53), (-109, 47.5), (-106, 44), (-110, 41), (-110.6, 37), (-106.5, 30)), .6).buffer(-.5)
    P.bryla(U.g(g), ('#a8685c', '#dca291', '#f6d3c4', '#8a5548'), r=6*U.s, op=.9, kontur=.8, konturop=.4, wlokna=[u(q) for e in range(14) for q in ([(-109, 27+e*.9), (-102, 28+e*.95), (-95.6, 31+e*.8)], [(-95.6, 57-e*.8), (-102, 59-e*.95), (-109, 56-e*.7)])], w_moc=.9)
    P.bryla(U.g(g_((-110.6, 38.4), (-107.6, 38.6), (-103, 40.2), (-98, 41.6), (-96.6, 43.8), (-99, 44.3), (-105.6, 44.2), (-110, 41.8), s_=.5)), WARGI, r=1.8*U.s, kontur=.8, konturop=.45)
    P.bryla(U.g(g_((-105.8, 44.6), (-99, 44.6), (-96.8, 44.4), (-98, 47.6), (-104, 50), (-109, 50.4), (-109.4, 47.6), s_=.5)), WARGI, r=1.9*U.s, kontur=.8, konturop=.45)
    P.kreska(u([(-106.4, 44.3), (-101, 44.5), (-96.6, 44.1)]), '#6d2f2c', 3, .8)
    P.bryla(U.g(g_((-108, 11), (-102, 9.5), (-97.6, 14), (-98.6, 20.5), (-104, 22), (-110, 20.4), (-111, 15), s_=.5)), SKW, r=3*U.s, kontur=1.1, konturop=.6)
    P.plama(U.g(g_((-113, 19.4), (-107.6, 19.8), (-106, 21.6), (-110.6, 21.9), s_=.4)), '#5a3022', .75, 1.6)
    # ===== schemat trzech części: pola barwne
    tr = krzywa(SCH, 2.); lg = [min(range(len(tr)), key=lambda i: math.dist(tr[i], q)) for q in ((892, 992), (795, 972))]
    for seg, kol in ((tr[:lg[0]+1], '#e3b26c'), (tr[lg[0]:lg[1]+1], '#d77f6e'), (tr[lg[1]:], '#9db98a')): P.plama(pas(seg, [23]*len(seg)), kol, .5, 1.5)
    for x, y, kol in ((704, 1098, '#e3b26c'), (704, 1128, '#d77f6e'), (866, 1112, '#9db98a')): P.plama(Point(x, y).buffer(9), kol, .75, .8)
    if not BEZ_TLA: zanik(P, tlo0, box(975, -40, 1100, 830), 16)
    P.wygas(dol=34)
    P.zapisz('szczekowa')

def naczynia():
    T = Tab3('szczekowa', 'Tętnica szczękowa', H, 'glowa', 'a. maxillaris', 'strona lewa, w głębi')
    T.widok('bok', 'Dół podskroniowy', 0, 0, 1000, H, 'strona lewa')
    N = lambda i, pts, r, **k: T.naczynie(i, u(pts), r, w='bok', **k)
    Z = K['zuchwa']; CZ = K['czaszka']; SB = K['skb']
    ce = N('t-szyjna-zewnetrzna', [(-13, 97), (-10.6, 80), (-7.6, 60), (-5.4, 40), (-4.8, 26), (-5.4, 13)], (13, 10.5), z=6)
    ss = N('t-skroniowa-powierzchowna', [(-5.4, 13), (-7, 4), (-9.6, -6), (-11, -15)], (7.6, 6.6), od=ce, z=6, klin=False, koniec='przeciety')
    # ===== t. szczękowa
    TS = [(-5.1, 17.4), (-8.4, 13.2), (-13, 11.7), (-19.6, 12), (-26, 15), (-32, 15.4), (-38, 11.4), (-43, 7), (-47.4, 5.4), (-50.4, 1.4), (-51, -3.4)]
    ts = N('t-szczekowa', TS, [9.8, 9.8, 9.8, 9.6, 9.4, 9, 8.6, 8.2, 7.6, 6.6, 5.6], od=ce, z=6, pod=[Z.intersection(box(*U((-40, -40)), *U((10, 26))))])
    N('t-uszna-gleboka', [(-10.6, 12.2), (-9.6, 8), (-6, 4.4), (-2, 2.4)], (2.8, 1.5), od=ts, z=6, kret=.4)
    N('t-bebenkowa-przednia', [(-14, 11.6), (-12, 6), (-8, 1), (-6.6, -3)], (2.6, 1.4), od=ts, z=6, pod=[Z, K['luk']], kret=.4)
    om = N('t-oponowa-srodkowa', [(-21.4, 12.4), (-22.4, 6), (-23, 0), (-23.6, -4.4), (-25, -14), (-28, -25), (-31, -33)], [6.2, 6.2, 6, 6, 5.8, 5.6, 5.6], od=ts, z=5, pod=[SB, CZ.difference(box(*U((-60, -14)), *U((0, 9))))], zakryte=[(HU(-23.6, -4.6), HU(-25, -14))])
    N('g-oponowa-dodatkowa', [(-23, .6), (-26, -1.6), (-29.4, -4.6)], (2.6, 1.6), od=om, z=5, zakryte=[(.85, 1)])
    N('g-oponowa-dodatkowa', [(-25.4, -1.4), (-28, 1.4), (-32, 5)], (1.9, 1.2), od=T.czesci[-1], z=5, pod=[SB])
    fr = N('t-oponowa-srodkowa--g-czolowa', [(-31, -33), (-39, -38), (-46.6, -45), (-49, -56), (-46.6, -67), (-43, -78), (-38, -90)], (5, 2.6), od=om, z=5, klin=False, kret=1.2, pod=[CZ])
    pa = N('t-oponowa-srodkowa--g-ciemieniowa', [(-31, -33), (-24, -40), (-12, -44), (0, -50), (10, -58), (20, -62), (28, -70)], (4.6, 2.2), od=om, z=5, klin=False, kret=1.4, pod=[CZ, K['tt']])
    F, C = fr['id'], pa['id']
    N(F, [(-48.6, -53), (-53, -60), (-58, -66), (-62, -74)], (2.6, 1.3), od=fr, z=5, kret=1., pod=[CZ, K['tp']])
    N(F, [(-46.4, -68), (-38, -72), (-31, -79), (-27, -91)], (2.8, 1.3), od=fr, z=5, kret=1.4, pod=[CZ], seed=2)
    N(F, [(-48, -46.4), (-54, -44), (-62, -40), (-70, -36)], (2.6, 1.3), od=fr, z=5, kret=.8, pod=[CZ, K['tp']], seed=3)
    c1 = N(C, [(-18, -42.4), (-17, -52), (-12, -62), (-10, -74), (-4, -88)], (3, 1.3), od=pa, z=5, kret=1.4, pod=[CZ])
    N(C, [(-16, -56), (-23, -62), (-26, -70)], (2, 1.1), od=c1, z=5, kret=1.); N(C, [(1, -51), (2, -62), (7, -72), (10, -80)], (2.4, 1.2), od=pa, z=5, kret=1.2, pod=[CZ], seed=4); N(C, [(-8, -46), (2, -43), (12, -47), (24, -48)], (2.3, 1.2), od=pa, z=5, kret=1., pod=[CZ, K['tt']], seed=5)
    # ===== t. zębodołowa dolna w otwartym kanale żuchwy
    zd = N('t-zebodolowa-dolna', [(-23, 13.4), (-25.4, 22), (-27.6, 31)]+KANAL[1:], [6, 5.8, 5.6, 5.4, 5.2, 5, 4.6, 4.2, 4], od=ts, z=6)
    N('g-zuchwowo-gnykowa', [(-26.6, 27.6), (-31.4, 38), (-37, 54), (-46, 71), (-56, 83.4), (-66, 91.4), (-76, 95.4)], (2.6, 1.4), od=zd, z=5, pod=[Z], kret=.6)
    br = N('t-brodkowa', [(-68, 73.8), (-71.4, 75), (-77, 73), (-84, 74.4), (-91, 79)], (4, 1.7), od=zd, z=7, klin=False, kret=.8, zakryte=[(0, .1)])
    N('t-brodkowa', [(-75.4, 73.2), (-82, 67), (-90, 62), (-99, 57)], (2.6, 1.2), od=br, z=7, kret=.9, seed=2); N('t-brodkowa', [(-79, 73.4), (-84, 81), (-88, 88)], (2.2, 1.1), od=br, z=7, kret=.6, seed=3); N('t-brodkowa', [(-86, 71.4-4.6), (-92, 69), (-98, 69)], (1.5, .9), od=T.czesci[-2], z=7, p=3)
    for i, (x, y) in enumerate(((-39.6, 54), (-42.8, 53), (-47, 56), (-50.4, 55.4), (-55, 58.6), (-58.6, 58), (-65, 62), (-71, 61.4))):         # do wierzchołków korzeni
        px = min(KANAL, key=lambda q: abs(q[0]-x-1)); j = np.interp(-x-1.6, [-q[0] for q in KANAL], [q[1] for q in KANAL])
        N('gg-zebowe', [(x+1.6, j), (x+.8, (j+y+9.5)/2), (x, y+9.5)] if False else [(x+1.8 if x > -68 else -67.6, j), (x+.8, j-2.4), (x+.2, max(y+8.4, j-6))], (1.9, 1), od=zd, z=6, seed=i)
    # ===== część skrzydłowa
    N('t-zwaczowa', [(-27.6, 15.4), (-26.6, 21), (-21.4, 26.6), (-18.6, 36), (-19, 47), (-21, 56)], (3.4, 1.8), od=ts, z=8, kret=.6)
    N('t-zwaczowa', [(-18.8, 45), (-15.8, 50), (-15.6, 57)], (2, 1), od=T.czesci[-1], z=8, kret=.4)
    ga = 'tt-skroniowe-glebokie'
    tt = N(ga, [(-31, 15.6), (-30, 6), (-28, -5), (-22, -15), (-12, -21.4), (0, -25.4), (11, -31), (22, -38)], (4.2, 1.8), od=ts, z=8, kret=1., pod=[K['tt'], K['luk']])
    N(ga, [(-20, -16.4), (-16, -21), (-8, -28), (2, -31)], (2.2, 1.1), od=tt, z=8, kret=.8, seed=2); N(ga, [(1, -25.8), (10, -24), (20, -26)], (2, 1.1), od=tt, z=8, kret=.8, seed=3, pod=[K['tt']])
    tp = N(ga, [(-41.4, 8.4), (-43.6, -1), (-49.6, -12), (-56, -23), (-61.4, -35), (-66, -48), (-67, -58)], (4.2, 1.7), od=ts, z=8, kret=1., pod=[K['tp']], seed=2)
    N(ga, [(-52.6, -17), (-52, -25), (-56, -33), (-58, -43)], (2.3, 1.1), od=tp, z=8, kret=.8, seed=4); N(ga, [(-60, -32), (-67, -34), (-73, -40)], (2, 1.1), od=tp, z=8, kret=.6, seed=5, pod=[K['tp']])
    N('gg-skrzydlowe', [(-33.6, 14.6), (-34.4, 22), (-31.6, 31), (-28, 38)], (2.6, 1.3), od=ts, z=6, kret=.7, pod=[SB.buffer(-14) if False else K['skrz']]); N('gg-skrzydlowe', [(-36, 13), (-39, 16), (-40.4, 22)], (2.3, 1.2), od=ts, z=6, kret=.4); N('gg-skrzydlowe', [(-34.6, 14), (-33.6, 9.6), (-36, 5.6)], (2.1, 1.1), od=ts, z=6, kret=.4)
    po = N('t-policzkowa', [(-39.4, 10.2), (-43.4, 19), (-49, 29), (-55, 38), (-62, 43.6), (-70.4, 45.6)], (3.8, 1.6), od=ts, z=8, kret=1.)
    N('t-policzkowa', [(-52.4, 34.6), (-53.4, 43), (-58, 50), (-66, 53.6)], (2.3, 1.1), od=po, z=8, kret=.8, seed=2); N('t-policzkowa', [(-58.6, 41.4), (-64, 39.8), (-70, 40.4)], (1.8, 1), od=po, z=8, kret=.6, seed=3)
    # ===== część skrzydłowo-podniebienna
    zt = N('t-zebodolowa-gorna-tylna', [(-46, 6), (-50, 12), (-53, 19), (-56, 27), (-62, 29.6), (-70, 28.6)], [3.8, 3.4, 3, 2.6, 2.2, 1.8], od=ts, z=7, kret=.5, zakryte=[(HU(-53, 19), HU(-54.6, 24))])
    N('t-zebodolowa-gorna-tylna', [(-51, 13.6), (-50.4, 23), (-52.6, 33), (-58, 39.4)], (2, 1), od=zt, z=7, kret=.6, seed=2, pod=[K['pol']])
    for q in ([(-57, 28), (-57, 31), (-56.4, 33.4)], [(-62.4, 29.6), (-63.6, 32), (-64, 34)], [(-67, 29.2), (-69.4, 31), (-70.6, 33)]): N('t-zebodolowa-gorna-tylna', q, (1.5, .9), od=zt, z=7, p=2)
    pc = N('t-podoczodolowa', [(-50.8, -1), (-56, -1.6), (-62, 1.6), (-69, 3.8), (-75, 8), (-79.6, 13.2), (-84, 17.4), (-90, 19.4)], [5, 5, 4.8, 4.6, 4.4, 4.2, 3.2, 1.8], od=ts, z=7, zakryte=[(HU(-69.4, 4), HU(-79.2, 12.8))])
    N('t-podoczodolowa', [(-80.4, 14), (-85, 11), (-92, 8), (-98, 8)], (2.6, 1.2), od=pc, z=7, kret=.6); N('t-podoczodolowa', [(-81.6, 15.4), (-83, 21), (-90, 26.4), (-97, 30)], (2.6, 1.2), od=pc, z=7, kret=.7, seed=2); N('t-podoczodolowa', [(-80, 13.6), (-81.4, 9), (-84.6, 5)], (2, 1.1), od=pc, z=7, kret=.4, seed=3)
    N('gg-oczodolowe', [(-61, 1.2), (-64, -2.6), (-70, -3.6), (-76, -2.8)], (2.4, 1.2), od=pc, z=8, kret=.5); N('gg-oczodolowe', [(-66, 3.2), (-73, 1.6), (-81, .6), (-85, -2)], (2.2, 1.1), od=pc, z=8, kret=.5, seed=2)
    N('gg-oczodolowe', [(-58, -.8), (-61.4, -9), (-66, -17), (-72.6, -21.6), (-79, -22.4)], (2.4, 1.2), od=pc, z=8, kret=.8, seed=3)
    zp = N('tt-zebodolowe-gorne-przednie', [(-73.4, 6.6), (-76.6, 14), (-77.4, 21), (-76.6, 27), (-71.4, 29)], (2.8, 1.8), od=pc, z=7, do=zt, zakryte=[(0, HU(-77.2, 23))])
    N('tt-zebodolowe-gorne-przednie', [(-77.4, 21), (-81.6, 26), (-83, 30.6)], (2.2, 1.1), od=zp, z=7, zakryte=[(0, .3)]); N('tt-zebodolowe-gorne-przednie', [(-76.6, 27), (-77, 31), (-76.4, 33.6)], (1.6, .9), od=zp, z=7, p=2)
    N('t-podniebienna-zstepujaca', [(-50, 2.2), (-48.8, 8), (-48.8, 16), (-49, 26), (-50.4, 37)], (4.4, 3.4), od=ts, z=5, tlo=True, pod=[K['skrz'], U.g(SZCZ).difference(K['dsp'])])
    N('t-kanalu-skrzydlowego', [(-51, -2.6), (-47, -5), (-42, -5), (-36, -3.6), (-30, -1)], (2.4, 1.4), od=ts, z=5, tlo=True, zakryte=[(.28, 1)])
    N('t-klinowo-podniebienna', [(-51, -3.4), (-51.4, -6), (-50.4, -8.6)], (5, 4.4), od=ts, z=6, klin=False, tlo=True, koniec='przeciety')
    G = T.galazki
    for c, n in ((fr, 5), (pa, 5), (c1, 3), (tt, 4), (tp, 4)): G(c, n, 15, .3, .92, seed=n)
    # ===== schemat trzech części (numery jak u Bochenka)
    T.widok('schemat', 'Schemat gałęzi', 690, 848, 310, 302, '', (697, 852, 'l'))
    S_ = lambda i, pts, r, **k: T.naczynie(i, pts, r, w='schemat', **k)
    se = S_('t-szyjna-zewnetrzna', [(979, 1062), (977, 1030), (972, 990)], (10, 8)); S_('t-skroniowa-powierzchowna', [(972, 990), (968, 945), (970, 905)], (5.6, 5), od=se, klin=False, koniec='przeciety')
    sm = S_('t-szczekowa', SCH, [7.4, 7.4, 7.2, 7, 6.8, 6.4, 6, 5.4, 4.8], od=se)
    def q(i, pts, r, nr, x, y, **k): S_(i, pts, r, od=sm, **k); T.podpis(i, x, y, 's', pts[-1], 1, nr, 'schemat')
    q('t-uszna-gleboka', [(950, 983), (950, 962), (945, 944)], (2.2, 1.5), '1', 944, 926); q('t-bebenkowa-przednia', [(926, 983), (921, 956), (915, 932)], (2.2, 1.5), '2', 914, 914); q('t-oponowa-srodkowa', [(900, 989), (892, 950), (886, 912)], (4, 3.4), '3', 868, 900, koniec='przeciety')
    q('t-zebodolowa-dolna', [(908, 988), (914, 1022), (908, 1062)], (3.8, 3.4), '4', 926, 1056, koniec='przeciety')
    q('t-zwaczowa', [(882, 997), (880, 1020), (870, 1040)], (2.6, 1.8), '5', 862, 1062); S_('tt-skroniowe-glebokie', [(866, 1000), (854, 962), (848, 930)], (3, 2), od=sm); q('tt-skroniowe-glebokie', [(820, 989), (818, 954), (808, 924)], (3, 2), '6', 834, 910)
    S_('gg-skrzydlowe', [(856, 1000), (850, 1022), (838, 1038)], (2.2, 1.4), od=sm); q('gg-skrzydlowe', [(842, 998), (834, 1022), (822, 1034)], (2.2, 1.4), '7', 822, 1054)
    q('t-policzkowa', [(816, 987), (810, 1016), (792, 1046)], (3, 1.8), '8', 788, 1062)
    q('t-zebodolowa-gorna-tylna', [(782, 970), (778, 998), (762, 1022)], (2.8, 1.8), '9', 757, 1038); q('t-podoczodolowa', [(757, 950), (734, 946), (712, 954)], (3.6, 3), '10', 700, 938, koniec='przeciety')
    q('t-podniebienna-zstepujaca', [(764, 957), (750, 984), (734, 1010)], (3.2, 2.6), '11', 724, 1026, koniec='przeciety', tlo=True); q('t-kanalu-skrzydlowego', [(747, 932), (764, 920), (782, 918)], (2, 1.5), '12', 796, 906, tlo=True); q('t-klinowo-podniebienna', [(744, 922), (738, 906), (726, 898)], (4.2, 3.4), '13', 706, 884, klin=False, koniec='przeciety', tlo=True)
    # ===== podpisy
    H_ = lambda p: U(HD(p))
    def p(i, x, y, k, cel, pp=1): T.podpis(i, x, y, k, H_(cel), pp, w='bok')
    p('t-szczekowa', 640, 770, 'l', (-13, 11.6)) if False else None
    p('t-szczekowa', 850, 728, 'l', (-7, 13.2)); p('t-oponowa-srodkowa', 760, 462, 'l', (-29, -28)); p('t-oponowa-srodkowa--g-czolowa', 250, 196, 'p', (-46, -68)); p('t-oponowa-srodkowa--g-ciemieniowa', 880, 250, 'l', (9, -57.4)); p('tt-skroniowe-glebokie', 238, 380, 'p', (-58, -28))
    p('t-podoczodolowa', 112, 572, 'p', (-66, 3)); p('t-zebodolowa-gorna-tylna', 92, 690, 'p', (-54.6, 23.5)); p('t-policzkowa', 90, 775, 'p', (-66, 44.8)); p('t-zebodolowa-dolna', 300, 1092, 'p', (-52, 66.4)); p('t-brodkowa', 128, 1010, 'p', (-84, 74.4)); p('t-zwaczowa', 850, 792, 'l', (-18.6, 37))
    p('gg-skrzydlowe', 700, 832, 'l', (-32, 30), 2); p('tt-zebodolowe-gorne-przednie', 100, 625, 'p', (-77, 17), 2); p('gg-oczodolowe', 110, 470, 'p', (-63, -12), 2); p('gg-zebowe', 128, 940, 'p', (-58, 66), 2); p('g-zuchwowo-gnykowa', 420, 1130, 'p', (-60, 87), 2); p('g-oponowa-dodatkowa', 420, 480, 'p', (-27, -2.4), 2); p('t-uszna-gleboka', 830, 640, 'l', (-6, 6), 2); p('t-bebenkowa-przednia', 830, 580, 'l', (-9, 3), 2)
    p('t-szyjna-zewnetrzna', 690, 1020, 'l', (-8.6, 68), 2); p('t-skroniowa-powierzchowna', 800, 520, 'l', (-10, -8), 2); p('t-klinowo-podniebienna', 300, 500, 'p', (-51.2, -5.6), 2); p('t-podniebienna-zstepujaca', 380, 700, 'p', (-48.4, 10), 2); p('t-kanalu-skrzydlowego', 480, 520, 's', (-43, -5), 3)
    b = lambda n, x, y, k, cel, la=None, pp=2: T.napis_tla(n, x, y, k, H_(cel) if cel else None, la, pp)
    b('opona twarda', 560, 130, 's', (-14, -80), 'dura mater', 2); b('m. skroniowy (odcięty)', 940, 420, 'l', (31, -44), 'm. temporalis'); b('m. skrzydłowy boczny', 520, 660, 's', (-37, 16), 'm. pterygoideus lateralis'); b('m. skrzydłowy przyśrodkowy', 640, 820, 'l', (-33, 44), 'm. pterygoideus medialis'); b('m. skrzydłowy boczny – głowa górna (odcięta)', 560, 470, 's', (-37, -8), 'm. pterygoideus lateralis, caput superius', 3); b('głowa żuchwy', 760, 600, 'l', (-13, 1), 'caput mandibulae'); b('żwacz (odcięty)', 640, 960, 'l', (-19, 56), 'm. masseter')
    b('m. policzkowy', 360, 860, 's', (-66, 57), 'm. buccinator'); b('otwór słuchowy zewnętrzny', 800, 640, 'l', (0, 0), 'porus acusticus externus'); b('kanał żuchwy', 420, 1000, 's', (-46, 62.6), 'canalis mandibulae'); b('dół skrzydłowo-podniebienny', 340, 610, 'p', (-49, 5), 'fossa pterygopalatina'); b('gałka oczna', 190, 440, 'p', (-86, -14), 'bulbus oculi'); b('otwór kolcowy', 600, 520, 'l', (-23.6, -4.2), 'foramen spinosum', 3); b('otwór owalny', 560, 500, 's', (-29.6, -4.8), 'foramen ovale', 3)
    b('gruczoł łzowy', 200, 380, 'p', (-81, -24.4), 'glandula lacrimalis'); b('blaszka boczna wyrostka skrzydłowatego', 420, 740, 'p', (-40.6, 32), 'lamina lateralis processus pterygoidei', 3); b('wyrostek sutkowaty', 860, 760, 'l', (13, 20), 'processus mastoideus')
    T.napis_tla('żuchwowa: 1–4', 720, 1098, 'l', None, 'pars mandibularis', 1); T.napis_tla('skrzydłowa: 5–8', 720, 1128, 'l', None, 'pars pterygoidea', 1); T.napis_tla('skrzydłowo-podniebienna: 9–13', 882, 1112, 'l', None, 'pars pterygopalatina', 1)
    # ===== przejścia
    q = lambda t, i, pt, k, n, d=(0, 0): T.przejscie(t, i, H_(pt)[0]+d[0], H_(pt)[1]+d[1], k, n)
    q('szyja', 't-szyjna-zewnetrzna', (-13, 97), 'd', 'Szyja', (0, -4)); q('glowa-bok', 't-skroniowa-powierzchowna', (-11, -15), 'g', 'Głowa z boku', (212, 28)); q('jama-nosowa', 't-klinowo-podniebienna', (-50.4, -8.6), 'l', 'Jama nosowa', (-390, -92)); q('ucho', 't-uszna-gleboka', (0, 0), 'p', 'Ucho', (125, 30))
    return T
HU = lambda x, y: tuple(U(HD((x, y))))
podklad(); naczynia().zapisz()
