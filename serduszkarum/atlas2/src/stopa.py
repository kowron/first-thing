#!/usr/bin/env python3
"""Tablica 28 „stopa”: grzbiet i podeszwa lewej stopy (palce w dół). Fakty: Bochenek t. V, s. 444–454 (ryc. 223, 225, 226)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T10_wspolne import *
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1160; U = 40
D = uklad2(238, 238, U, U)                    # grzbiet: paluch po lewej
G = uklad2(754, 238, U, U, lustro=True)       # podeszwa: paluch po prawej
K = {}
SR = {1: ((-2.05, 8.45), (-2.5, 14.7)), 2: ((-.78, 8.0), (-.75, 15.6)), 3: ((.38, 8.45), (.85, 15.4)), 4: ((1.45, 9.05), (2.25, 14.8)), 5: ((2.5, 9.7), (3.55, 13.9))}
PAL = {1: [((-2.55, 15.15), (-2.5, 17.8)), ((-2.5, 18.1), (-2.4, 20.5))],
       2: [((-.75, 16.05), (-.7, 18.2)), ((-.7, 18.45), (-.7, 19.35)), ((-.7, 19.6), (-.7, 20.55))],
       3: [((.95, 15.85), (1.05, 17.8)), ((1.07, 18.05), (1.1, 18.85)), ((1.1, 19.1), (1.1, 19.95))],
       4: [((2.4, 15.25), (2.6, 17.0)), ((2.62, 17.25), (2.65, 17.95)), ((2.65, 18.2), (2.65, 18.95))],
       5: [((3.75, 14.35), (4.0, 15.85)), ((4.02, 16.1), (4.05, 16.65)), ((4.05, 16.9), (4.0, 17.55))]}
ST = {'skokowa': [(-1.5, -.7), (0, -.95), (1.5, -.6), (1.75, .6), (1.6, 1.6), (1.0, 2.4), (.65, 3.3), (.4, 4.1), (-.6, 4.5), (-1.6, 4.2), (-1.95, 3.2), (-1.6, 2.2), (-1.75, .8)],
      'pietowa': [(1.2, 1.7), (2.3, 1.1), (3.0, 2.2), (3.15, 4.0), (2.9, 5.05), (1.8, 5.15), (.95, 4.5), (.85, 3.1)],
      'lodkowata': [(-2.35, 4.75), (-1.5, 4.55), (-.4, 4.8), (.5, 4.45), (.8, 5.1), (.2, 5.85), (-1.2, 6.1), (-2.3, 5.95), (-2.75, 5.4)],
      'klin1': [(-2.65, 6.25), (-1.6, 6.25), (-1.42, 7.0), (-1.5, 8.2), (-2.7, 8.25), (-2.95, 7.2)], 'klin2': [(-1.4, 6.2), (-.5, 6.15), (-.32, 6.9), (-.38, 7.75), (-1.2, 7.8), (-1.32, 7)],
      'klin3': [(-.3, 6.05), (.6, 5.95), (.88, 6.9), (.82, 8.2), (-.05, 8.25), (-.2, 7.2)], 'szescienna': [(1.0, 5.35), (1.9, 5.35), (2.95, 5.4), (3.1, 7.0), (3.0, 9.0), (2.4, 9.4), (1.6, 8.8), (1.05, 8.3), (1.02, 6.8)]}
SKORA_ST = ksztalt([(2.7, .6), (3.45, 3.0), (3.9, 6), (4.4, 9), (4.68, 12), (4.72, 14.2), (4.3, 15.3), (3.2, 15.95), (1.7, 16.5), (.2, 16.9), (-1.4, 16.8), (-3.4, 16.2), (-3.95, 14.7), (-4.1, 12.4), (-4.1, 9.5), (-3.75, 6.5), (-3.35, 3.4), (-2.7, .8), (0, -.4)], .1)
PALCE = unary_union([szereg([(-2.55, 14.2), (-2.57, 17.6), (-2.45, 19.95)], [1.25, 1.1, .82], .1), szereg([(-.73, 15.6), (-.7, 18.2), (-.7, 20.5)], [.8, .68, .52], .1), szereg([(1.0, 15.2), (1.08, 17.9), (1.1, 19.9)], [.8, .67, .52], .1),
                     szereg([(2.4, 14.7), (2.62, 17.1), (2.65, 18.92)], [.8, .65, .5], .1), szereg([(3.8, 13.8), (4.02, 16), (4.0, 17.5)], [.82, .67, .54], .1)])
NOGA = ksztalt([(3.9, -9), (3.65, -4), (3.9, -1), (3.85, 1.2), (3.5, 3.5), (0, 5), (-3.3, 3.5), (-3.55, 1.2), (-3.9, -.8), (-3.7, -4), (-4.0, -9)], .1)
PIETA_SK = ksztalt([(3.6, 3), (3.35, 0), (3.0, -2.6), (2.0, -4.5), (.1, -5.1), (-1.8, -4.6), (-2.9, -2.6), (-3.3, 0), (-3.35, 3), (0, 5)], .1)

def stopa(P, T, grzbiet):
    u = T.u; sk = unary_union([SKORA_ST, NOGA if grzbiet else PIETA_SK]).buffer(1.2).buffer(-1.2); sk = gt(T, unary_union([sk, PALCE]).buffer(.1).buffer(-.2).buffer(.1))
    P.cien(sk, 9, 14, 15, .22); P.bryla(sk, 'skora', r=30, wyp=.42, plamy=.6, kontur=1.6, konturop=.8, faktura=.06, ziarno=3); P.plama(sk.buffer(-20), '#e9c3ab', .32, 13)
    kd = lambda a, b, w, **kw: kosc_dluga(T(a), T(b), *(q*u for q in w), **kw)
    if grzbiet:
        for (a, b), w in [(PAL[1][1], .62), (PAL[2][2], .36), (PAL[3][2], .36), (PAL[4][2], .34), (PAL[5][2], .32)]:
            q = affinity.scale(Point(T((b[0], b[1]-.18))).buffer(1, 24), w*u, w*u*.95); P.bryla(q, ('#d9a994', '#f7dfd0', '#fffaf4', '#a87660'), r=8, wyp=.5, kontur=1.1)
    # mm. międzykostne
    for a, b in ((1, 2), (2, 3), (3, 4), (4, 5)):
        o, hw = [], []
        for t0, f in ((.03, .3), (.14, .95), (.4, 1.12), (.62, 1.0), (.8, .7), (.94, .25), (1., .08)):
            p1, p2 = ((SR[i][0][0]+(SR[i][1][0]-SR[i][0][0])*t0, SR[i][0][1]+(SR[i][1][1]-SR[i][0][1])*t0) for i in (a, b))
            o.append(((p1[0]+p2[0])/2, (p1[1]+p2[1])/2)); hw.append(max(.06, (math.dist(p1, p2)/2-.2)*f))
        brzusiec(P, o, hw, T, n=20, sc=(0, .16), cien=None, pal=MIES_G); P.kreska(m(T, o[:-1]), '#6a302c', 1.8, .45)
    if grzbiet:
        g = lambda pts: affinity.translate(ksztalt(pts, .1), 0, -37.75)
        kosc(P, g(STRZALKA), T, 13); kosteczka(P, T, ST['pietowa'], 20); kosteczka(P, T, ST['skokowa'], 26); kosc(P, g(PISZCZEL), T, 28)
        P.dolek(gt(T, ksztalt([(.95, 2.4), (1.35, 2.2), (1.35, 3.0), (1.0, 3.5), (.75, 3.1)], .1)), .5, 5)                 # zatoka stępu
    else:
        kosteczka(P, T, [(-1.9, 1.9), (-1.1, 1.4), (.2, 2.2), (.5, 3.4), (.3, 4.2), (-.6, 4.5), (-1.6, 4.25), (-2.0, 3.2)], 24)
        K['pieta'] = kosteczka(P, T, [(-1.4, -3.9), (0, -4.5), (1.4, -4.2), (2.05, -3.0), (2.15, -1), (2.55, 1.6), (3.0, 4.0), (2.7, 5.1), (1.4, 5.05), (.95, 3.4), (.2, 1.9), (-1.5, 1.7), (-2.0, .9), (-1.15, .1), (-1.25, -1.5), (-1.75, -2.8)], 30)
    for k in ('lodkowata', 'szescienna', 'klin3', 'klin2', 'klin1'): kosteczka(P, T, ST[k], 18)
    for i in (5, 4, 3, 2, 1): kosc(P, kd(SR[i][0], SR[i][1], {1: (.72, .42, .72)}.get(i, (.5, .25, .44)), krzyw={1: 0, 5: 3}.get(i, 0), seed=i), None, 15, ziarno=8)
    kosc(P, gt(T, ksztalt([(2.3, 9.3), (3.0, 8.8), (3.35, 9.2), (3.15, 10.1), (2.9, 11), (2.4, 10.6)], .1)), None, 12, ziarno=8, cien=None)       # guzowatość V
    for i in range(1, 6):
        for j, (a, b) in enumerate(PAL[i]):
            last = j == len(PAL[i])-1; w = [(.44, .27, .34), (.32, .24, .29), (.27, .16, .22)][2 if last else j]; s = 1.6 if i == 1 else 1.
            kosc(P, kd(a, b, [q*s for q in w], klykcie=not last, seed=i*7+j), None, 11*s, ziarno=7)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); b = lambda *a, **k: brzusiec(P, *a, **k); t = Tlo(P)
    # ================= GRZBIET
    T = D; stopa(P, T, True)
    K['edb'] = kikut(P, [(2.45, 2.6), (2.1, 3.7), (1.75, 4.8)], [.35, .62, .68], T, gr=.2, n=20, sc=(.12, 0))
    K['ehb'] = b([(1.75, 2.8), (1.05, 4.5), (.1, 6.0), (-.85, 7.4), (-1.65, 9.3), (-2.2, 12), (-2.5, 14.6), (-2.5, 15.9)], [.2, .44, .44, .24, .14, .13, .13, .14], T, n=20, sc=(.05, .5))
    K['ta'] = sciegno(P, [(-1.75, -7), (-2.15, -1), (-2.55, 3), (-2.85, 6.0), (-2.95, 7.2)], [.3, .28, .27, .3, .34], T, cien=(3, 5, 5, .34))
    K['ehl'] = sciegno(P, [(-.35, -7), (-.6, -2), (-1.05, 2.5), (-1.75, 7), (-2.35, 11.5), (-2.55, 15), (-2.5, 18.5)], [.22, .21, .2, .2, .2, .22, .16], T, cien=(3, 5, 5, .34))
    K['edl'] = []
    for i, x0, xm in ((2, 1.0, .35), (3, 1.2, 1.05), (4, 1.4, 1.75), (5, 1.6, 2.45)):
        q = [(x0, -7), (x0, -1), (xm*.6+x0*.4, 4), ((xm+SR[i][1][0])/2, 9.5), (SR[i][1][0], 14.8), PAL[i][0][1], PAL[i][1][1]]
        K['edl'].append(sciegno(P, q, [.12, .12, .12, .13, .17, .13, .08], T, op=.62, cien=(1.5, 2.5, 3, .18), kontur=.8))
    for q, w in (([(3.4, 1.0), (2.2, .6), (.4, -.2), (-1.6, -1.4), (-3.2, -2.0), (-3.2, -.9), (-1.6, -.2), (.3, 1.2), (2.2, 2.4), (3.4, 2.6)], [[(3.4, 1.2+j), (.4, .1+j), (-3.2, -1.9+j)] for j in np.arange(0, 1.2, .22)]),
                 ([(.7, .7), (-.9, 1.7), (-2.7, 3.0), (-3.4, 3.9), (-2.9, 4.8), (-1.7, 3.8), (-.1, 2.6), (1.4, 2.0)], [])): troczek(P, T, q, w, .3)
    # ================= PODESZWA
    T = G; stopa(P, T, False)
    sciegno(P, [(3.45, 4.6), (3.0, 6.3), (1.4, 7.3), (-.4, 8.0), (-1.7, 8.6)], [.24, .25, .24, .24, .3], T, cien=(3, 4, 4, .3))                       # strzałkowy długi
    for x in (-3.0, -2.1): kosc(P, affinity.scale(Point(T((x, 14.35))).buffer(1, 20), 11, 14), None, 9, cien=(2, 3, 3, .35))                      # trzeszczki
    K['fhb'] = b([(-1.75, 8.6), (-2.25, 10.4), (-2.6, 12.4), (-2.6, 14.2)], [.18, .55, .72, .5], T, n=24, pal=MIES_G, sc=(.06, .1)); P.kreska(m(T, [(-2.35, 10.6), (-2.6, 12.4), (-2.6, 13.8)]), '#6a302c', 2, .5)
    K['fdmb'] = b([(2.95, 9.9), (3.35, 11.4), (3.75, 12.9), (3.95, 14.2)], [.15, .36, .36, .12], T, n=14, pal=MIES_G, sc=(.05, .1))
    K['addo'] = kikut(P, [(-2.05, 14.55), (-1.45, 13.4), (-.95, 12.55)], [.2, .5, .62], T, gr=.2, n=18, sc=(.15, 0))
    kikut(P, [(1.0, 8.5), (.55, 9.0), (.25, 9.3)], [.3, .5, .55], T, gr=.16, n=16, sc=(.15, 0))
    K['qp'] = mies(P, m(T, [(-1.35, -.9), (-1.55, 1.2), (-1.35, 3.2), (-.95, 4.9)]), m(T, [(1.75, -1.0), (1.85, 1.2), (1.6, 3.5), (.55, 6.3)]), n=34, sc=(.08, .08), zaok=7, r=24)
    # ścięgna długich zginaczy – przejrzyste nad łukiem
    fdl = szereg(m(T, [(-2.9, -2.0), (-2.45, 1.0), (-1.4, 3.9), (-.35, 6.3)]), [.2*U, .22*U, .25*U, .34*U]); K['fdl'] = fdl; P.bryla(fdl, 'sciegno', r=7, op=.75, kontur=1., cien=(2, 3, 4, .25))
    for i, xm in ((2, -.55), (3, .1), (4, .75), (5, 1.5)):
        q = [(-.4+i*.05-.1, 5.8), (xm, 8.4), ((xm+SR[i][1][0])/2+.05*i, 11.6), (SR[i][1][0], 15.2)]; P.bryla(szereg(m(T, q), [5.5, 5.5, 5.5, 6.5]), 'sciegno', r=5, op=.30, kontur=.9, konturop=.8)
        q = [(SR[i][1][0], 15.0)]+[p for s in PAL[i][:2] for p in s]+[PAL[i][2][0]]; P.bryla(szereg(m(T, q), [6.5, 7.5, 7, 6.5, 5.5, 4.5]), 'sciegno', r=6, op=.82, cien=(2, 3, 3, .25), kontur=1.)
    K['fhl'] = sciegno(P, [(-2.2, -2.2), (-1.7, 1.0), (-1.35, 4.6), (-1.85, 9), (-2.45, 13), (-2.55, 16), (-2.5, 18.6)], [.2, .22, .22, .22, .24, .25, .2], T, cien=(3, 4, 4, .3), op=.93)
    # głowa poprzeczna przywodziciela – tętnice śródstopia biegną po jej stronie grzbietowej
    K['addt'] = mies(P, m(T, [(3.55, 13.35), (2.3, 13.8), (.8, 14.1), (-.8, 14.05), (-1.95, 14.1)]), m(T, [(3.45, 14.1), (2.3, 14.75), (.8, 15.1), (-.8, 15.0), (-2.05, 14.75)]), n=18, sc=(.05, .10), zaok=6, r=13)
    # odwodziciele
    K['adm'] = b([(1.75, -3.2), (2.65, -.5), (3.3, 3), (3.75, 6.5), (4.15, 10), (4.4, 13), (4.35, 14.7)], [.4, .62, .62, .56, .46, .24, .14], T, n=28, sc=(.05, .16))
    K['ah'] = kikut(P, [(-3.3, 14.9), (-3.55, 12.4), (-3.45, 9.4), (-3.15, 6.6), (-2.95, 4.9)], [.14, .3, .52, .62, .55], T, gr=.24, n=24, sc=(.26, 0))
    kikut(P, [(-1.35, -3.3), (-1.75, -2.4), (-2.05, -1.65)], [.25, .4, .42], T, gr=.18, n=14, sc=(.15, 0))
    K['fdb'] = kikut(P, [(.1, -3.6), (.12, -2.4), (.15, -1.2)], [.5, .8, .88], T, gr=.26, n=24, sc=(.2, 0))
    P.wygas(gora=0); t.znikaj(box(-40, -60, 500, 26), 13)
    P.zapisz('stopa')

def naczynia():
    T = Tablica('stopa', 'Stopa', H, 'kd', 'pes', 'strona lewa')
    T.widok('grzbiet', 'Grzbiet stopy', 0, 0, 500, H, 'stopa lewa od\xa0przodu i góry', (46, 950, 'p'))
    T.widok('podeszwa', 'Podeszwa', 500, 0, 500, H, 'ta sama stopa od\xa0dołu; mięśnie częściowo usunięte', (880, 1125, 'l'))
    N = T.naczynie; W = dict(w='grzbiet'); f = lambda *q: m(D, q); SC = [K['ehl'], K['ehb'], K['ta'], K['edb']]
    pa = N('t-piszczelowa-przednia', f((.55, -4.9), (.45, -3), (.35, -1.4), (.3, -.3)), (9.6, 9.2), z=5, tlo=True, koniec='laczy', **W)
    gs = N('t-grzbietowa-stopy', f((.3, -.3), (.2, 1.6), (-.05, 3.6), (-.5, 5.8), (-.98, 7.6), (-1.3, 9.0)), [9.2, 9, 8.6, 8.0, 7.2, 6.2], od=pa, z=5, klin=False, koniec='laczy', pod=[K['ehl'], K['ehb']], **W)
    Gp, Gs = 'tt-grzbietowe-palcow-stopy', 'tt-grzbietowe-srodstopia'
    g1 = N('t-grzbietowa-i-srodstopia', f((-1.3, 9.0), (-1.45, 10.8), (-1.58, 13), (-1.62, 15.0)), (5.8, 4.2), od=gs, z=5, klin=False, koniec='laczy', pod=SC, **W)
    N('g-podeszwowa-gleboka', f((-1.22, 8.7), (-.98, 9.25), (-1.02, 9.9), (-1.2, 10.4)), (4.6, 4.2), od=gs, z=5, klin=False, koniec='laczy', zakryte=[(.5, 1)], **W)
    lu = N('t-lukowata', f((-1.02, 7.8), (-.55, 8.75), (.4, 9.5), (1.5, 10.1), (2.45, 10.3), (3.0, 9.85)), (6, 3.8), od=gs, z=5, pod=[K['ehb']], **W)
    bs = N('t-boczna-stepu', f((-.0, 3.2), (.55, 4.3), (1.45, 5.7), (2.45, 7.0), (3.1, 8.6), (3.0, 9.85)), (5, 3.4), od=gs, do=lu, z=5, pod=[K['ehb'], K['edb']], **W)
    Ps = 'tt-przysrodkowe-stepu'
    for i, q in enumerate(([(.05, 2.8), (-.9, 3.2), (-2.0, 3.9), (-3.0, 4.9)], [(-.4, 5.4), (-1.3, 5.7), (-2.3, 6.4), (-3.2, 7.7)], [(.25, 1.0), (-.8, 1.35), (-2.0, 1.9), (-2.9, 2.7)])): N(Ps, f(*q), (3.2, 1.5), od=gs, z=5, kret=.8, seed=i+1, pod=[K['ehl'], K['ta']], **W)
    N('g-zatoki-stepu', f((.15, 1.95), (.6, 2.15), (.98, 2.6), (1.1, 3.0)), (3.2, 2.6), od=gs, z=5, koniec='laczy', zakryte=[(.86, 1)], **W)
    sm = [N(Gs, f(*q), (4., 3.3), od=lu, z=5, kret=.8, seed=i+2, **W) for i, q in enumerate(([(-.2, 9.1), (-.22, 11), (-.05, 13.2), (.05, 15.2)], [(1.0, 9.85), (1.12, 11.4), (1.4, 13.2), (1.62, 14.9)], [(2.05, 10.3), (2.3, 11.6), (2.65, 13.1), (2.95, 14.4)]))]
    N(Gp, f((-1.6, 13.2), (-2.1, 14.3), (-2.9, 15.3), (-3.3, 16.8), (-3.3, 18.6)), (3., 1.3), od=g1, z=5, kret=.7, pod=[K['ehl'], K['ehb']], **W)
    for i, (c, q) in enumerate(((g1, [(-1.62, 15), (-1.85, 15.9), (-1.8, 17.2), (-1.85, 18.5)]), (g1, [(-1.62, 15), (-1.35, 15.9), (-1.2, 17), (-1.15, 18.2)]), (sm[0], [(.05, 15.2), (-.2, 16.1), (-.25, 17.2), (-.25, 18.3)]), (sm[0], [(.05, 15.2), (.4, 16.0), (.55, 17), (.62, 18)]),
                                (sm[1], [(1.62, 14.9), (1.5, 15.8), (1.55, 16.8), (1.58, 17.9)]), (sm[1], [(1.62, 14.9), (1.95, 15.5), (2.1, 16.4), (2.15, 17.2)]), (sm[2], [(2.95, 14.4), (2.98, 15.2), (3.1, 16.2), (3.13, 17.1)]), (sm[2], [(2.95, 14.4), (3.32, 14.8), (3.5, 15.5), (3.56, 16.2)]))):
        N(Gp, f(*q), (2.7, 1.2), od=c, z=5, kret=.7, seed=i, klin=False, **W)
    N(Gp, f((2.75, 10.15), (3.45, 11.2), (4.1, 13), (4.45, 14.8), (4.52, 16.2)), (2.2, 1.), od=lu, z=5, p=2, kret=.8, seed=11, **W)
    Pr = 'luk-podeszwowy--gg-przeszywajace'
    for i, c in enumerate(sm):
        a = T.punkt(c, .1); N(Pr, [a, (a[0]+7, a[1]+5), (a[0]+10, a[1]+15), (a[0]+8, a[1]+24)], (2.8, 2.2), od=c, z=5, g=1, p=1 if i == 1 else 2, zakryte=[(.5, 1)], koniec='laczy', **W)
    for i, c in enumerate([g1]+sm):
        a = T.punkt(c, .88); N(Pr, [a, (a[0]+6, a[1]+3), (a[0]+9, a[1]+11), (a[0]+8, a[1]+18)], (2.1, 1.7), od=c, z=5, g=1, p=2, zakryte=[(.5, 1)], koniec='laczy', **W)
    for c, q, do in ((bs, [(1.3, 5.45), (1.15, 6.8), (.8, 8.2), (.65, 9.6)], lu), (bs, [(2.35, 6.9), (2.0, 8), (1.75, 9.2), (1.8, 10.2)], lu)): N('t-boczna-stepu', f(*q), (2.2, 1.5), od=c, do=do, z=5, p=2, kret=1.1, pod=[K['ehb'], K['edb']], **W)
    N('t-grzbietowa-stopy', f((-.55, 6.0), (0, 6.6), (.55, 6.9), (1.15, 6.8)), (2., 1.4), od=gs, do=T.czesci[-2], z=5, p=2, pod=[K['ehb']], **W)
    kb = N('t-kostkowa-przednia-boczna', f((.45, -3.0), (1.2, -2.4), (2.2, -1.2), (2.85, .2), (2.8, 1.2)), (4.2, 2), od=pa, z=5, tlo=True, pod=K['edl'], **W)
    N('t-kostkowa-przednia-przysrodkowa', f((.38, -1.9), (-.6, -1.6), (-1.7, -1.1), (-2.7, .2)), (3.8, 1.8), od=pa, z=5, tlo=True, pod=[K['ehl'], K['ta']], **W)
    N('g-przeszywajaca', f((1.6, -4.7), (1.95, -3.6), (2.2, -2.2), (2.35, -.95)), (3.4, 2.8), do=kb, z=5, tlo=True, poczatek='gałąź', pod=K['edl'], **W)

    # ================= podeszwa
    W = dict(w='podeszwa'); f = lambda *q: m(G, q)
    pt = N('t-piszczelowa-tylna', f((-3.0, -3.6), (-2.95, -2.2), (-2.75, -.7), (-2.4, .7)), (9.8, 9.2), z=6, tlo=True, koniec='laczy', **W)
    pb = N('t-podeszwowa-boczna', f((-2.4, .7), (-1.75, 2.0), (-.55, 3.6), (.95, 5.2), (2.2, 6.9), (2.95, 8.7), (3.12, 10.0), (2.75, 11.05)), [8.6, 8.4, 8.2, 8, 7.8, 7.4, 7, 6.8], od=pt, z=6, klin=False, koniec='laczy', **W)
    pp = N('t-podeszwowa-przysrodkowa', f((-2.4, .7), (-2.45, 2.0), (-2.35, 3.6), (-2.2, 5.0)), (6.2, 5.6), od=pt, z=6, koniec='laczy', pod=[K['ah']], **W)
    sf = N('t-podeszwowa-przysrodkowa--g-powierzchowna', f((-2.2, 5.0), (-2.6, 6.1), (-3.4, 7.4), (-3.98, 9.2), (-4.05, 11.8), (-3.85, 14.0), (-3.75, 15)), (4.2, 2.2), od=pp, z=6, klin=False, **W)
    gl = N('t-podeszwowa-przysrodkowa--g-gleboka', f((-2.2, 5.0), (-2.2, 7.2), (-2.5, 9.6), (-2.74, 11.9)), (4.8, 4.2), od=pp, z=6, klin=False, koniec='laczy', pod=[K['ah']], **W)
    lk = N('luk-podeszwowy', f((2.75, 11.05), (2.15, 11.32), (1.2, 11.1), (.1, 10.45), (-.7, 9.85), (-1.12, 9.3)), [6.8, 6.6, 6.3, 6, 5.6, 5.2], od=pb, z=6, g=1, klin=False, koniec='laczy', pod=[K['fdmb']], **W)
    N('g-podeszwowa-gleboka', f((-1.35, 7.9), (-1.36, 8.4), (-1.3, 8.85), (-1.12, 9.3)), (5., 5.), do=lk, z=6, g=1, poczatek='gałąź', zakryte=[(0, .45)], koniec='laczy', **W)
    Ms, Mp = 'tt-podeszwowe-srodstopia', 'tt-podeszwowe-palcow'
    dl = [K['addo'], K['addt']]
    ms = [N(Ms, f(*q), (4.8, 4.), od=lk, z=6, g=1, kret=.7, seed=i+1, koniec='laczy', pod=dl, **W) for i, q in enumerate(([(-.98, 9.55), (-1.3, 11.4), (-1.55, 13.4), (-1.6, 15.5)], [(-.1, 10.35), (0, 12), (.05, 13.8), (.05, 15.55)], [(1.05, 11.0), (1.25, 12.4), (1.48, 13.8), (1.62, 15.3)], [(2.15, 11.3), (2.45, 12.5), (2.75, 13.7), (2.98, 14.8)]))]
    N('t-podeszwowa-przysrodkowa--g-gleboka', f((-2.74, 11.9), (-2.4, 12.8), (-1.85, 13.9), (-1.6, 14.9)), (3.6, 3.2), od=gl, do=ms[0], z=6, klin=False, pod=[K['addt'], K['addo'], K['fhl']], **W)
    L = []
    def pal(od, *q, do=None, r=(3.8, 1.6)): L.append(N(Mp, f(*q), r, od=od, do=do, z=6, klin=False, kret=.7, seed=len(L)+1, **W)); return L[-1]
    a = pal(gl, (-2.74, 11.9), (-3.0, 13.2), (-3.45, 14.8), (-3.5, 16.4), (-3.35, 18.4), (-3.1, 20.0), (-2.4, 20.65), (-1.95, 20.2)); T.czesci[-1]['pod'] = K['ah']
    pal(ms[0], (-1.6, 15.5), (-1.72, 16.4), (-1.62, 18.2), (-1.7, 19.5), (-1.95, 20.2), do=a)
    a = pal(ms[0], (-1.6, 15.5), (-1.3, 16.4), (-1.2, 18.2), (-1.15, 19.8), (-.7, 20.62), (-.35, 20.3)); pal(ms[1], (.05, 15.55), (-.2, 16.4), (-.2, 18.2), (-.22, 19.6), (-.35, 20.3), do=a)
    a = pal(ms[1], (.05, 15.55), (.42, 16.3), (.55, 17.8), (.65, 19.3), (1.1, 20.02), (1.45, 19.7)); pal(ms[2], (1.62, 15.3), (1.5, 16.2), (1.58, 17.8), (1.58, 19), (1.45, 19.7), do=a)
    a = pal(ms[2], (1.62, 15.3), (1.98, 15.8), (2.12, 17.0), (2.2, 18.3), (2.65, 19.02), (3.0, 18.7)); pal(ms[3], (2.98, 14.8), (3.02, 15.7), (3.12, 17), (3.12, 18), (3.0, 18.7), do=a)
    a = pal(ms[3], (2.98, 14.8), (3.38, 15.2), (3.55, 16.0), (3.6, 17), (4.0, 17.65), (4.35, 17.3)); pal(pb, (3.18, 10.35), (3.8, 11.6), (4.2, 13.2), (4.5, 14.8), (4.52, 16.2), (4.35, 17.3), do=a, r=(3.6, 1.6))
    for i, c in enumerate(ms):
        if i:
            q = T.punkt(c, .07); N(Pr, [q, (q[0]+8, q[1]-4), (q[0]+12, q[1]-13), (q[0]+10, q[1]-22)], (2.8, 2.2), od=c, z=6, g=1, p=1 if i == 2 else 2, zakryte=[(.5, 1)], koniec='laczy', **W)
        q = T.punkt(c, .93); N(Pr, [q, (q[0]+6, q[1]+3), (q[0]+9, q[1]+10), (q[0]+8, q[1]+17)], (2.1, 1.7), od=c, z=6, g=1, p=2, zakryte=[(.5, 1)], koniec='laczy', **W)
    c = N('t-piszczelowa-tylna--gg-pietowe', f((-2.85, -1.5), (-2.1, -2.1), (-1.2, -3.2), (-.2, -3.9), (.7, -4.0)), (3.8, 1.8), od=pt, z=6, tlo=True, kret=1, **W)
    N('t-piszczelowa-tylna--gg-pietowe', f((-1.5, -2.8), (-.7, -2.5), (.3, -2.7), (1.1, -3.3)), (2.4, 1.3), od=c, z=6, tlo=True, kret=1, **W)
    N('t-strzalkowa--gg-pietowe', f((2.75, -2.2), (2.1, -2.9), (1.4, -3.7), (.7, -4.0)), (3., 1.8), do=c, z=6, tlo=True, kret=1, **W)
    T.galazki(pb, 4, 18, .15, .75, seed=4); T.galazki(gl, 2, 14, .3, .8, seed=2)

    # ================= podpisy
    p = T.podpis; ID = 'grzbiet'
    p('t-grzbietowa-stopy', 84, 330, 'p', D((-.15, 4.1)), w=ID)
    p('t-lukowata', 436, 560, 'l', D((2.0, 10.25)), w=ID)
    p('t-boczna-stepu', 414, 465, 'l', D((2.3, 6.8)), w=ID)
    p('t-grzbietowa-i-srodstopia', 48, 700, 'p', D((-1.5, 11.7)), w=ID)
    p('g-podeszwowa-gleboka', 58, 600, 'p', D((-1.02, 9.15)), w=ID)
    p('tt-przysrodkowe-stepu', 84, 455, 'p', D((-2.7, 6.9)), w=ID)
    p(Gs, 444, 690, 'l', D((2.42, 12.2)), w=ID)
    p(Gp, 424, 1010, 'l', D((3.13, 16.8)), w=ID)
    p('t-piszczelowa-przednia', 118, 90, 'p', D((.45, -3.2)), w=ID)
    p('g-zatoki-stepu', 410, 330, 'l', D((.85, 2.4)), w=ID)
    p(Pr, 444, 625, 'l', T.punkt(Pr, .4, ID, 1), p=2, w=ID)
    p('t-kostkowa-przednia-boczna', 420, 190, 'l', D((2.1, -1.3)), p=2, w=ID); p('t-kostkowa-przednia-przysrodkowa', 84, 180, 'p', D((-1.7, -1.1)), p=2, w=ID); p('g-przeszywajaca', 412, 100, 'l', D((1.95, -3.6)), p=2, w=ID)
    ID = 'podeszwa'
    p('t-podeszwowa-boczna', 606, 400, 'p', G((1.3, 5.6)), w=ID)
    p('luk-podeszwowy', 556, 800, 'p', G((2.4, 11.35)), w=ID)
    p('t-podeszwowa-przysrodkowa', 900, 330, 'l', G((-2.4, 3.0)), w=ID)
    p('t-podeszwowa-przysrodkowa--g-powierzchowna', 944, 540, 'l', G((-3.6, 7.8)), w=ID)
    p('t-podeszwowa-przysrodkowa--g-gleboka', 944, 640, 'l', G((-2.6, 10.4)), w=ID)
    p(Ms, 944, 740, 'l', G((-1.42, 12.1)), w=ID)
    p(Mp, 944, 960, 'l', G((-3.45, 17.4)), w=ID)
    p('t-piszczelowa-tylna', 900, 150, 'l', G((-2.92, -2)), w=ID)
    p('g-podeszwowa-gleboka', 912, 440, 'l', G((-1.12, 9.0)), p=2, w=ID)
    p(Pr, 552, 860, 'p', T.punkt(Pr, .4, ID, 6), p=2, w=ID)
    p('t-piszczelowa-tylna--gg-pietowe', 900, 80, 'l', G((-1.8, -2.5)), p=2, w=ID); p('t-strzalkowa--gg-pietowe', 612, 110, 'p', G((2.2, -2.8)), p=2, w=ID)
    b = T.napis_tla; q = lambda n, X, c, la, pp=2: b(n, X(c)[0], X(c)[1], 's', la=la, p=pp)
    b('ścięgno prostownika długiego palucha', 48, 800, 'p', D((-2.45, 13)), 'tendo m. extensoris hallucis longi', 2); b('ścięgno piszczelowego przedniego', 84, 265, 'p', D((-2.4, 1.6)), 'tendo m. tibialis anterioris', 2)
    b('m. prostownik krótki palucha', 420, 395, 'l', D((.4, 5.6)), 'm. extensor hallucis brevis', 2); b('m. prostownik krótki palców (odcięty)', 410, 265, 'l', D((2.2, 3.6)), 'm. extensor digitorum brevis', 2)
    b('troczek dolny prostowników', 84, 225, 'p', D((-3.0, -1.4)), 'retinaculum mm. extensorum inferius', 3); q('mm. międzykostne grzbietowe', D, (.05, 12.6), 'mm. interossei dorsales', 3)
    q('kość łódkowata', D, (-1.3, 5.3), 'os naviculare', 3); q('kość sześcienna', D, (2.2, 8.2), 'os cuboideum', 3); q('kość skokowa', D, (-.4, .8), 'talus', 3)
    q('m. czworoboczny podeszwy', G, (.3, 1.4), 'm. quadratus plantae'); q('m. zginacz krótki palców (odcięty)', G, (.15, -2.2), 'm. flexor digitorum brevis'); b('m. odwodziciel palca małego', 560, 520, 'p', G((3.7, 6)), 'm. abductor digiti minimi', 2)
    b('m. odwodziciel palucha (odcięty)', 944, 480, 'l', G((-3.4, 6.4)), 'm. abductor hallucis', 2); q('głowa poprzeczna przywodziciela palucha', G, (.9, 14.55), 'caput transversum m. adductoris hallucis'); b('głowa skośna przywodziciela palucha (odcięta)', 944, 840, 'l', G((-1.5, 13.5)), 'caput obliquum m. adductoris hallucis', 2)
    b('ścięgno zginacza długiego palucha', 944, 895, 'l', G((-2.5, 15.6)), 'tendo m. flexoris hallucis longi', 3)
    T.przejscie('podudzie', 't-piszczelowa-przednia', D((.4, 0))[0], 18, 'g', 'Podudzie'); T.przejscie('podudzie', 't-piszczelowa-tylna', G((-3.0, 0))[0], 62, 'g', 'Podudzie')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
