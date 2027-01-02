#!/usr/bin/env python3
"""Tablica „zatoki-nosa”: przekrój czołowy, ujścia zatok na ścianie bocznej po odcięciu małżowin, rzut zatok od boku. Fakty: Bochenek t. IV, s. 15–20 (ryc. 9, 10)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O1_wspolne import *
from _T2_wspolne import czaszka, skora_glowy, hd
from atlaslib import _hex
SZKIC = '--szkic' in sys.argv; BEZ_TLA = '--naczynia' in sys.argv
H = 1200; K = {}; KW = {}; KR_ = {}
VC = Bok(7.35, 500, 522)               # przekrój czołowy: (x w lewo ciała = w prawo rysunku, y)
VW = Bok(5.5, 122, 1086)               # ściana boczna: nos w prawo
VS = Uklad(3.1, -127, 0); VS.X, VS.Y = 668, 966
VS.__class__ = type('UklS', (Uklad,), {'__call__': lambda s, p: (s.X+(p[0]+127)*s.s, s.Y+p[1]*s.s), 'g': lambda s, g: transform(g, lambda q: np.array([[s.X+(a+127)*s.s, s.Y+b*s.s] for a, b in q]))})
NB = [('klin', '#5f7fae'), ('sitp', '#c9803c'), ('sitt', '#7d9a55'), ('szcz', '#b2566a'), ('czol', '#7a62a6')]

def przekroj(P):
    U = VC; f = U.f; lu = lambda q: [(-x, y) for x, y in q]; pl = lambda q, s_=.4: U.g(k_(q, s_)); kr = lambda q, w=1.3, o=.5, kol='#6f5636': P.kreska(U.l(q), kol, w, o)
    jama = lambda g, moc=.6, r=3: (P.bryla(g.buffer(.75*U.s), SL, r=.9*U.s, kontur=1.2), P.bryla(g, SLG, r=r*U.s, wyp=.5, kontur=0), P.dolek(g, moc, 5*f, '#431b16'))
    # mózgowie (strona lewa), oczodoły, policzki
    moz = pl([(2.4, -48), (3, -56), (2.6, -72), (50, -72), (48, -54), (40, -54.6), (30, -56), (21, -54.4), (14, -50.4), (7, -50.4)]); P.bryla(moz, 'mozg', r=6*U.s, kontur=1.2, wyp=.6)
    for q in ([(10, -52), (11, -58), (8, -64), (12, -72)], [(20, -56.6), (21, -62), (18, -67), (20, -72)], [(31, -58), (30, -64), (34, -70)]): kr(q, 5, .35, '#8a6054'); kr([(x+.5, y+.2) for x, y in q], 2.4, .5, '#fdf3ec')
    for z in (1, -1):
        m = lambda q: q if z > 0 else lu(q)
        P.bryla(pl(m([(38, -28), (50, -28), (52, 0), (48, 22), (32, 24), (30, 12), (34, 2), (42, -10), (44, -20)])), TK, r=6*U.s, kontur=0, plamy=1.2)
        P.bryla(pl(m([(33, 1), (36, 6), (35.6, 16), (33.4, 24), (31.4, 22), (32.4, 12), (31.6, 4)])), 'miesien', r=1.6*U.s, kontur=1)
        P.bryla(pl(m([(14.6, -47), (22, -52), (34, -53.6), (50, -52), (50, -27), (38, -26.6), (26, -29), (15, -29)])), 'tluszcz', r=5*U.s, wyp=.6, kontur=0, faktura=1.1, ziarno=9)
    # jama ustna i język
    P.bryla(pl([(-23, 8), (0, 5), (23, 8), (24.6, 14), (23.6, 34), (-23.6, 34), (-24.6, 14)], .6).intersection(box(0, 0, 1000, 700)), SLG, r=4*U.s, wyp=.5, kontur=0); P.bryla(pl([(-21.6, 34), (-21.4, 18), (-17, 13.4), (-8, 11.8), (0, 12.4), (8, 11.8), (17, 13.4), (21.4, 18), (21.6, 34)], .6).intersection(box(0, 0, 1000, 700)), SLM, r=6*U.s, kontur=1.2, faktura=.9, ziarno=5, cien=(0, -2, 5, .3)); kr([(0, 13), (.2, 22)], 2.4, .4, '#874a41')
    # kość: szczęki, podniebienie, sitowa, czołowa
    SZ = [(0, -.3), (13.4, -.3), (15, -4), (15.4, -12), (14.8, -18), (13.4, -21), (14, -28.4), (20, -29.6), (30, -28.8), (38.4, -26), (43, -21), (42.8, -14), (39.4, -6), (33.6, 0), (32, 7), (30.4, 12), (21.4, 12), (19.6, 8), (13, 6), (0, 5.8)]
    SI = [(2.6, -46.8), (8, -48.4), (14.4, -48), (15.2, -42), (15, -28), (13.4, -22.4), (10.6, -26.4), (7, -31), (5, -37), (3.6, -42)]
    DA = szereg([(2.6, -47), (8, -49.2), (14, -49.2), (22, -53.4), (32, -55.2), (46, -53.4)], [.7, .9, 1.1, 1.3, 1.3, 1.3], .4)
    CZ = k_([(-1.2, -47), (-1, -73), (-24, -73), (-31, -64), (-32, -56.4), (-46, -54), (-46, -51.4), (-32, -53), (-21, -51), (-14, -47.4), (-8, -47)], .4)
    kos = unary_union([k_(SZ, .4), k_(lu(SZ), .4), k_(SI, .4), k_(lu(SI), .4), DA, CZ, k_([(-1.6, -46), (-1.7, -54), (0, -59.4), (1.7, -54), (1.6, -46)], .4), box(-3, -47.6, 3, -46), box(-15, -4, 15, .4), box(12, -26, 17, 0), box(-17, -26, -12, 0)]).buffer(.5).buffer(-.5)
    gabka(P, U, kos, .8, 4.4, 2.6)
    # zęby przedtrzonowe w przekroju
    for z in (1, -1):
        P.bryla(pl([(z*x, y) for x, y in [(24.2, 11), (24.8, 6), (25.6, 3.9), (26.6, 6), (28, 11), (28.2, 14), (23.8, 14)]]), KORZ, r=1.2*U.s, kontur=1.1); P.bryla(pl([(z*x, y) for x, y in [(23.2, 12.4), (22.6, 17), (23.6, 21), (25.2, 19.6), (26.6, 19.8), (28.6, 21.4), (29.6, 17), (28.8, 12.4), (26, 11.8)]]), ZAB, r=2.2*U.s, kontur=1.3, cien=(2, 3, 3, .3))
    pd = szereg([(-22.6, 12.6), (-20.4, 9.6), (-13, 7.2), (0, 6.6), (13, 7.2), (20.4, 9.6), (22.6, 12.6)], .95, .4); P.bryla(U.g(pd), SL, r=.8*U.s, kontur=1.1)
    # zatoki szczękowe
    zs = k_([(16, -26.2), (20, -27.8), (28, -27.2), (36, -24.4), (40.6, -18.4), (38, -9), (32, -2.4), (27.4, 1.8), (22.4, 2), (18.4, -3), (16.6, -11), (15.8, -19)], .4); zs2 = k_([(-17.6, -25.6), (-22, -27.2), (-29, -26.4), (-36, -23), (-39, -17), (-36, -8), (-30, -2), (-26, 1), (-22, .4), (-19, -5), (-18, -12), (-17.4, -20)], .4)
    # sitowie: komórki
    kom = [k_(q, .3) for q in ([(5, -45.4), (8.4, -46.8), (9, -43), (8.2, -39.6), (5.8, -39.8)], [(10.2, -47), (13.4, -46.6), (14, -42), (13.2, -38.6), (10.2, -39.4), (10.2, -43)], [(6.8, -38), (9.2, -38.2), (10, -34.4), (8.6, -33.2), (7.4, -34.4)], [(11.4, -37.4), (13.8, -36.8), (14, -31), (12.4, -30), (11.2, -33)])]
    bul = k_([(8.4, -31.6), (10.6, -32), (11.6, -29.4), (10.6, -27.8), (8.4, -27.8), (7.4, -29.6)], .3)
    kom2 = [k_(lu(q), .3) for q in ([(11.2, -46), (13.6, -45.6), (14, -41), (12.8, -38.8), (11, -40.4)], [(4.8, -44.6), (7, -45), (7.2, -40), (6.2, -37.4), (5.2, -39)], [(11.2, -37), (13.8, -37), (13.8, -30.6), (12, -29.4), (11, -32)])]
    # jama nosowa
    po = [(.9, -.9), (.9, -44), (1.6, -45.6), (3, -45), (4, -40), (5.8, -35.6), (6.4, -31), (8.2, -26.8), (10.4, -25.8), (12.2, -22), (13.9, -18), (14.6, -12), (14.4, -5), (13, -1.4), (8, -.7)]; L_ = k_(po, .4); R_ = k_(lu(po), .4)
    puszka = bul.buffer(1.1)
    zc = k_([(-4, -69), (-12, -70), (-22, -67), (-26.6, -61), (-22, -56.6), (-15, -54), (-10.4, -50.6), (-7.4, -51), (-5, -56), (-3.6, -62)], .4); uj = szereg([(-9, -52), (-8.8, -46), (-9, -39), (-9.4, -33), (-9, -28)], [1.1, .8, .8, .9, 1.1], .3)
    # lejek sitowy: od otworu zatoki szczękowej do rozworu półksiężycowatego
    lej = szereg([(18.2, -24.8), (15.2, -25), (13, -24.6), (11.8, -26), (9.6, -26.9), (7.6, -26.6)], [1.1, 1.0, .95, 1.0, .75, .9], .3)
    jama(U.g(unary_union([L_, lej, zs])), .6, 4); jama(U.g(unary_union([R_, uj, zc])), .6)
    jama(U.g(zs2), .6, 4)
    for g in kom+kom2: jama(U.g(g), .55, 1.4)
    P.bryla(U.g(puszka), SL, r=1.6*U.s, kontur=1.2, cien=(2, 3, 3, .35)); P.bryla(U.g(bul.buffer(.45)), 'kosc', r=.6*U.s, kontur=.8); P.bryla(U.g(bul), SLG, r=1.2*U.s, kontur=0, wyp=.5); P.dolek(U.g(bul), .6, 3, '#431b16')
    # wyrostek haczykowaty
    hk = szereg([(13.8, -20.4), (12, -22.2), (10.4, -23.8), (8.8, -25)], [1.3, 1.1, 1, .8], .3); P.bryla(U.g(hk), SL, r=.9*U.s, kontur=1.2, cien=(1.6, 2.4, 2.4, .35)); P.bryla(U.g(szereg([(13.6, -20.6), (12, -22.2), (10.4, -23.8), (9.4, -24.6)], .32, .3)), 'kosc', r=2, kontur=.8)
    # przewód nosowo-łzowy (strona prawa) z fałdem łzowym
    nl = szereg([(-17.4, -32.4), (-16, -28), (-15.4, -22), (-15.2, -17), (-14.4, -12.6)], [1.9, 1.5, 1.2, 1.1, 1.3], .3); P.bryla(U.g(nl.buffer(.6)), SL, r=.8*U.s, kontur=1.2); P.bryla(U.g(nl), ('#7d8f63', '#b9c794', '#e2ebc8', '#4f5d38'), r=1.1*U.s, kontur=.6)
    fl = k_([(-14.6, -14.6), (-13, -13.6), (-12.4, -11.2), (-13, -9.8), (-13.6, -11.4), (-14.8, -13)], .3); P.bryla(U.g(fl), SLM, r=.6*U.s, kontur=1.2, cien=(1.4, 2, 2, .35))
    # małżowiny i przegroda
    MU = {}
    for z in (1, -1):
        for n, q, r in (('ms', [(4, -43), (4, -36), (4.5, -30), (5, -25), (6.4, -22), (8.4, -21.8), (8.8, -23.6)], [1, 1.3, 1.6, 1.7, 1.7, 1.5, 1.1]), ('md', [(14.4, -17), (11, -18.8), (7.4, -18), (5.4, -14), (5.2, -9.4), (7, -6.4), (9.6, -6.8), (10, -9)], [1, 1.5, 2, 2.2, 2.2, 2.1, 1.7, 1.2])):
            q = [(z*x, y) for x, y in q]; g = U.g(szereg(q, r, .3)); P.bryla(g, SLM, r=1.8*U.s, kontur=1.4, cien=(3, 4, 4, .4), faktura=.3, ziarno=6); P.bryla(U.g(szereg(q[:-1], .42, .3)), 'kosc', r=2.6, kontur=.9); MU.setdefault(n, []).append(g)
    K.update(MU)
    pq = [(0, -46.4), (.4, -38), (.5, -30), (-.2, -22), (-.8, -16), (-.3, -9), (0, -.4)]; g = U.g(szereg(pq, [1, 1.1, 1.1, 1.3, 1.9, 1.3, 1.3], .3)); P.bryla(g, SL, r=1.1*U.s, kontur=1.4, cien=(3, 4, 4, .35)); P.bryla(U.g(szereg(pq, [.45, .45, .45, .5, .8, .5, .5], .3)), 'kosc', r=3, kontur=.8); K['prz'] = g
    pow_ = unary_union([L_, R_]); zaj = [K['prz']]+K['ms']+K['md']+[U.g(puszka), U.g(hk), U.g(fl)]
    wol = U.g(pow_).difference(unary_union(zaj)); K['wspolny'] = wol.intersection(U.g(box(-4.4, -44, 4.4, -.4)))
    K['srod'] = wol.intersection(U.g(unary_union([box(4.6, -29, 14, -19), box(-14, -29, -4.6, -19)]))); K['dolny'] = wol.intersection(U.g(unary_union([box(6, -16.6, 16, 0), box(-16, -16.6, -6, 0)])))
    K['szcz'] = [U.g(zs), U.g(zs2)]; K['czol'] = U.g(zc); K['ujcz'] = U.g(uj); K['sit'] = [U.g(g) for g in kom+kom2]+[U.g(bul)]; K['pusz'] = U.g(puszka); K['hacz'] = U.g(hk); K['lej'] = U.g(lej.difference(box(0, -40, 9.6, -20))); K['roz'] = U.g(szereg([(9.8, -26.8), (7.6, -26.4)], [.85, 1.1], .3))
    K['otsz'] = U.g(szereg([(14.2, -25), (17, -24.8)], [1.05, 1.3], .3)); K['nl'] = U.g(nl); K['fl'] = U.g(fl)

def sciana_odcieta(P):
    U = VW; k = KW; f = U.f; pl = lambda q, s_=.4: U.g(k_(q, s_)); sz = lambda q, r: U.g(szereg(q, r, .3)); cz = box(-16, -61, 200, 20)
    glowa_przysr(P, U, k, cz=cz, gardlo=True); sciana_tlo(P, U, k)
    P.bryla(sz(GROBLA, GROBLA_R), ('#c98d80', '#f0c4b6', '#fdeae0', '#935148'), r=2.6*U.s, kontur=0, wyp=1.2, cien=(1.4*f, 3*f, 4*f, .32))
    P.plama(pl([(41, -36), (38, -38.6), (30, -35), (20, -29.6), (13, -25.4), (12, -19), (20, -19.4), (34, -20.6), (44, -21), (43, -28)]), '#a4584c', .20, 1.6*U.s); P.plama(pl([(51, -17), (44, -19), (22, -17), (12, -13), (11, -4), (30, -1.4), (50, -2.6)]), '#a4584c', .20, 1.6*U.s)
    k['mg'] = malz(P, U, MG_, [(29.4, -39.6), (24, -40.4), (18, -38), (14, -34)], 2.4)
    # kikuty odciętych małżowin
    def kikut(q, r):
        g = sz(q, r); P.bryla(g, SLM, r=1.4*U.s, kontur=1.4, cien=(2*f, 4*f, 3.4*f, .4)); P.bryla(sz(q, [x*.42 for x in r]), GABKA, r=2, kontur=1, faktura=2, ziarno=3); return g
    k['kms'] = kikut([(39.4, -39.8), (33, -37), (26, -32.6), (19.4, -29), (13.4, -25)], [.8, 1.3, 1.3, 1.2, .8]); k['kmd'] = kikut([(50.6, -16.6), (44, -19.2), (34, -19.2), (22, -17), (13, -13.4)], [.9, 1.4, 1.5, 1.4, .9])
    # rozwór i lejek, puszka, wyrostek haczykowaty
    LEJ = [(40.4, -35.6), (38.4, -31.4), (34.4, -27.4), (29, -24.6), (23.6, -23.2)]; k['roz'] = sz(LEJ, [1.2, 1.5, 1.6, 1.5, 1.1]); P.bryla(k['roz'].buffer(1.2), SLM, r=1*U.s, kontur=.8, konturop=.4); P.bryla(k['roz'], SLG, r=1.2*U.s, kontur=1); P.dolek(k['roz'], .9, 3, '#43150f')
    # wyrostek sitowy małżowiny dolnej: łączy się z wyrostkiem haczykowatym między ciemiączkami (s. 18)
    g = pl([(31.6, -20.2), (30, -22), (29.6, -24), (26, -23.4), (25.6, -21.6), (23.6, -19)]); k['wsit'] = g; P.bryla(g, SLP, r=1.2*U.s, wyp=.8, kontur=1, konturop=.5, cien=(1*f, 1.6*f, 2*f, .22))
    g = pl([(35.6, -33.4), (31, -33.4), (26, -30.4), (24.4, -27), (26.6, -25), (31, -26), (35, -28.8), (37, -31.6)]); k['pusz'] = g; P.bryla(g, SL, r=3*U.s, wyp=1.25, kontur=1.3, cien=(3*f, 5*f, 4*f, .5), plamy=1)
    g = pl([(42.4, -37), (42, -32.6), (38.6, -27.6), (33, -23.6), (27, -21.8), (22, -21.4), (22, -22.6), (28, -23.6), (33.4, -25.8), (37.4, -29.6), (39.6, -33.6), (40.6, -37)]); k['hacz'] = g; P.bryla(g, SLP, r=1.3*U.s, wyp=1.15, kontur=1.4, cien=(-1.2*f, -1.6*f, 2*f, .3))
    k['ot'] = {}
    for n, (x, y), a, b_, r in (('cz', (40.2, -35.4), .95, 1.2, 10), ('si', (36, -29), .75, .75, 0), ('sz', (26.4, -23.7), 1.6, .85, -14), ('t1', (23.4, -33), .8, .6, -30), ('t2', (18.6, -30.5), .75, .55, -30)):
        g = U.g(affinity.rotate(affinity.scale(Point(x, y).buffer(1, 16), a, b_), r)); k['ot'][n] = g; P.bryla(g.buffer(1.2), SLM, r=2, kontur=1); P.bryla(g, SLG, r=3, kontur=.8); P.dolek(g, 1, 2, '#2c0a07')
    # ciemiączka i rozwór szczękowy
    k['cp'] = U.g(affinity.rotate(affinity.scale(Point(36.6, -21.9).buffer(1, 20), 2.6, 1.1), 14)); k['ct'] = U.g(affinity.rotate(affinity.scale(Point(18.2, -21.4).buffer(1, 20), 3, 2), 18))
    for g in (k['cp'], k['ct']): P.plama(g, '#8f9fb5', .42, 2); P.kreska(list(g.exterior.coords), '#6a4b52', 1.6, .55)
    k['rsz'] = pl([(38.6, -30), (31, -32), (22, -30), (15.4, -24.6), (14.6, -16), (18, -9.4), (27, -7), (36, -9.4), (41, -17), (41, -25)])
    # przewód nosowo-łzowy
    g = pl([(47.4, -15.4), (46, -14.6), (45, -11.6), (45.6, -9.4), (46.8, -10.8), (47.8, -13.4)], .3); k['nl'] = g; P.bryla(g.buffer(2), SLM, r=3, kontur=.8); P.bryla(g, SLG, r=3, kontur=1); P.dolek(g, 1, 2, '#2c0a07')
    g = pl([(49.4, -16), (47.4, -15.8), (46.2, -12.6), (46.2, -9), (48.4, -9.4), (49.8, -12.4)], .3); k['fl'] = g; P.bryla(g, SLM, r=1.2*U.s, kontur=1.3, cien=(-1.4*f, 1.4*f, 2*f, .4))
    g = U.g(szereg([(10.2, -41.6), (12.4, -41.8), (14.6, -41.2)], [1.1, .9, 1], .4)); P.bryla(g.buffer(1.6), SL, r=2, kontur=.9); P.bryla(g, SLG, r=3, kontur=.6); P.dolek(g, .8, 2.4, '#4a1a16'); k['ozk'] = g
    dach_podnieb(P, U, k, miekkie=True, zeby=True)

def rzut(P):
    U = VS; f = U.f; t = lambda q: hd(*[(-(p+38), y+22) for p, y in q]); pl = lambda q, s_=.6: U.g(k_(t(q), s_)); ok = box(600, 740, 1000, 1200)
    g = U.g(skora_glowy()).intersection(ok); P.cien(g, 3, 5, 7, .18); P.bryla(g, 'skora', r=30, wyp=.42, plamy=.6)
    czaszka(P, U, KR_)
    from _T2_wspolne import zeby; zeby(P, U, True, False)
    ks = {'czol': [(47, -72), (54, -73), (60, -66), (59, -57), (54, -53), (48, -54.6), (45, -62)], 'sitp': [(50, -46), (42, -47.4), (33.6, -46.6), (33.6, -32), (42, -30.6), (49, -33), (51, -39)], 'sitt': [(33, -46.6), (24, -46), (17.4, -44.4), (17, -33), (24, -31), (33, -32)],
          'klin': ZKL, 'szcz': [(50.4, -20), (47, -26.4), (36, -28.6), (22, -28), (15.6, -20), (17, -8), (23, 1), (34, 4), (45, 1), (50, -9)]}
    for n, kol in NB:
        g = pl(ks[n]); K['r_'+n] = g; P.plama(g.buffer(1.5), '#fffaf0', .5, 1.5); P.bryla(g, (*[tuple(np.clip(_hex(kol)*a+b, 0, 1)) for a, b in ((.78, 0), (.8, .2), (.55, .45))], tuple(_hex(kol)*.6)), r=5, wyp=.6, kontur=1.6, op=.86)
    for a in (37.6,): P.kreska([U(q) for q in t([(33.3, -46.6), (33.3, -32)])], '#5b3f25', 1.6, .6)

def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.4, sucho=BEZ_TLA); tlo0 = None if BEZ_TLA else P.im.copy(); Z = lambda g, r: None if BEZ_TLA else zanik(P, tlo0, g, r)
    rzut(P); Z(box(972, 300, 1100, 1300), 16); Z(box(500, 300, 1100, 752), 13); Z(box(600, 1168, 1100, 1300), 14); Z(box(-100, -100, 1100, 700), 4)
    przekroj(P); Z(box(-100, -100, 1100, 26), 18); Z(box(-100, -100, 292, 322), 34); Z(box(708, -100, 1100, 322), 34); Z(box(-100, 300, 152, 720), 16); Z(box(848, 300, 1100, 720), 16); Z(box(-100, 676, 1100, 726), 9)
    sciana_odcieta(P); Z(box(-100, 720, 48, 1210), 14); Z(box(-100, 700, 600, 764), 10); Z(box(-100, 1184, 620, 1300), 8); P.zapisz('zatoki-nosa')

def dane():
    T = Tablica('zatoki-nosa', 'Zatoki przynosowe', H, 'nos', 'sinus paranasales', 'i ich ujścia', uklad='o'); a, b, c = 'czolowy', 'ujscia', 'rzut'
    T.widok(a, 'Przekrój czołowy', 0, 0, 1000, 690, 'od przodu, półschemat', (868, 610, 'l'))
    T.widok(b, 'Ujścia zatok', 0, 690, 620, 510, 'ściana boczna, małżowiny odcięte', (262, 712, 's'))
    T.widok(c, 'Rzut zatok', 640, 690, 360, 510, 'od strony lewej', (836, 712, 's'))
    # ===== przekrój czołowy
    O = lambda i, g, w, z=5, **k: T.obszar(i, g, w=w, z=z, **k)
    O('o-zatoka-szczekowa', K['szcz'], a); O('o-zatoka-czolowa', K['czol'], a); O('o-ujscie-zatoki-czolowej', K['ujcz'], a, 6); O('o-komorki-sitowe-przednie', K['sit'], a); O('o-puszka-sitowa', K['pusz'], a, 7); O('o-wyrostek-haczykowaty', K['hacz'], a, 7, r=1); O('o-lejek-sitowy', K['lej'], a, 6, r=1); O('o-rozwor-polksiezycowaty', K['roz'], a, 7, r=2); O('o-otwor-zatoki-szczekowej', K['otsz'], a, 7, r=2)
    O('o-przewod-wspolny', K['wspolny'], a, 4); O('o-przewod-srodkowy', K['srod'], a, 4); O('o-przewod-dolny', K['dolny'], a, 4); O('o-malzowina-srodkowa', K['ms'], a, 6); O('o-malzowina-dolna', K['md'], a, 6); O('o-przegroda-nosa', K['prz'], a, 6); O('o-fald-lzowy', K['fl'], a, 8, r=3); O('o-otwor-nosowo-lzowy', VC.g(Point(-14.4, -12.6).buffer(1.5)), a, 7)
    T.linia('o-grzebien-przegrody', VC.l([(-2.6, -19), (-3, -16), (-2.4, -13)]), w=a, z=8)
    # ===== ściana boczna, małżowiny odcięte
    k, U = KW, VW; ob = lambda i, q, z=5, **m: T.obszar(i, U.g(k_(q, .4)), w=b, z=z, **m)
    O('o-rozwor-polksiezycowaty', k['roz'], b, 6, pod=[k['pusz'], k['hacz']], r=1); O('o-puszka-sitowa', k['pusz'], b, 6); O('o-wyrostek-haczykowaty', k['hacz'], b, 7)
    O('o-otwor-zatoki-szczekowej', k['ot']['sz'], b, 9, r=3); O('o-ujscie-zatoki-czolowej', k['ot']['cz'], b, 9, r=3); O('o-otwor-komorek-sitowych-tylnych', [k['ot']['t1'].buffer(3), k['ot']['t2'].buffer(3)], b, 9); O('o-otwor-zatoki-klinowej', k['ozk'], b, 8, r=2.5)
    ob('o-przewod-srodkowy', [(40, -38), (33, -35.6), (26, -31.2), (19.4, -27.6), (13, -23.6), (11, -20), (12, -14.6), (22, -18.4), (34, -20.6), (44, -20.6), (43, -28)], 3); ob('o-przewod-dolny', [(51, -15), (44, -17.4), (34, -17.6), (22, -15.4), (12.6, -12), (9.4, -8), (9, -1.2), (30, -1), (47, -2), (53, -4)], 3); ob('o-przewod-gorny', [(29.6, -36.6), (24, -33), (18, -30.2), (13.4, -27.4), (13.6, -29.4), (19.6, -31.8), (25, -34.2), (29, -37)], 5)
    ob('o-zachylek-przedni', [(40.6, -38.8), (45, -39.4), (47, -36), (45, -30), (43, -29), (42.8, -35)], 5, pod=[k['hacz'], k['roz']]); O('o-malzowina-gorna', k['mg'], b, 5); T.obszar('o-rozwor-szczekowy', k['rsz'], w=b, z=2); T.linia('o-rozwor-szczekowy', list(k['rsz'].exterior.coords), w=b, z=4, rys=('#7a4a86', 2.2, 'kreski'), gladka=False, p=2)
    O('o-ciemiaczko-przednie', k['cp'], b, 7); O('o-ciemiaczko-tylne', k['ct'], b, 7); O('o-otwor-nosowo-lzowy', k['nl'], b, 7, r=2, pod=k['fl']); O('o-fald-lzowy', k['fl'], b, 8); O('o-zatoka-klinowa', k['zkl'], b, 5); O('o-zatoka-czolowa', k['zcz'], b, 5)
    # ===== rzut
    for n, i in (('czol', 'o-zatoka-czolowa'), ('sitp', 'o-komorki-sitowe-przednie'), ('sitt', 'o-komorki-sitowe-tylne'), ('klin', 'o-zatoka-klinowa'), ('szcz', 'o-zatoka-szczekowa')): O(i, K['r_'+n].intersection(box(0, 740, 980, 1200)), c, 6 if n in ('klin', 'szcz') else 5)
    # ===== podpisy
    A_ = lambda i, x, y, kk, cel, p=1, n=None: T.podpis(i, x, y, kk, VC(cel), p, n=n, w=a); B_ = lambda i, x, y, kk, cel, p=1, n=None: T.podpis(i, x, y, kk, VW(cel), p, n=n, w=b); C_ = lambda i, x, y, q, cel=None: T.podpis(i, x, y, 'l', cel or tuple(K[q].centroid.coords[0]), 1, w=c)
    R_, L_ = 868, 136
    A_('o-komorki-sitowe-przednie', R_, 120, 'l', (12.2, -43)); A_('o-puszka-sitowa', R_, 196, 'l', (9.8, -30)); A_('o-lejek-sitowy', R_, 262, 'l', (12.4, -25)); A_('o-otwor-zatoki-szczekowej', R_, 330, 'l', (16, -24.9)); A_('o-wyrostek-haczykowaty', R_, 408, 'l', (11.6, -22.6)); A_('o-zatoka-szczekowa', R_, 480, 'l', (31, -13)); A_('o-rozwor-polksiezycowaty', 770, 60, 's', (8.2, -26.5), 2)
    A_('o-zatoka-czolowa', L_, 80, 'p', (-17, -62)); A_('o-ujscie-zatoki-czolowej', L_, 160, 'p', (-8.9, -44)); A_('o-malzowina-srodkowa', L_, 318, 'p', (-4.4, -30)); A_('o-malzowina-dolna', L_, 396, 'p', (-6.4, -15)); A_('o-fald-lzowy', L_, 474, 'p', (-13.2, -11.6)); A_('o-przewod-wspolny', 500, 640, 's', (2.2, -7)); A_('o-przewod-srodkowy', 400, 330, 'p', (-9.6, -22), 2); A_('o-przewod-dolny', 620, 560, 'l', (11.6, -3), 2); A_('o-przegroda-nosa', 440, 560, 's', (-.2, -5), 2); A_('o-grzebien-przegrody', 560, 460, 'l', (-2.7, -17), 3)
    M_ = 506
    B_('o-zachylek-przedni', 506, 776, 'l', (44.6, -37)); B_('o-puszka-sitowa', 518, 832, 'l', (32, -31)); B_('o-rozwor-polksiezycowaty', 534, 892, 'l', (38.8, -32.4)); B_('o-wyrostek-haczykowaty', 556, 962, 'l', (36, -25.4)); B_('o-otwor-nosowo-lzowy', 540, 1146, 'l', (45.6, -12), n='otwór dolny przewodu nosowo-łzowego'); B_('o-ciemiaczko-przednie', 318, 1160, 's', (36.8, -21.7))
    B_('o-otwor-zatoki-klinowej', 34, 822, 'p', (13, -41.7)); B_('o-otwor-komorek-sitowych-tylnych', 34, 896, 'p', (18.6, -30.5)); B_('o-ciemiaczko-tylne', 34, 962, 'p', (17.6, -21.4))
    B_('o-ujscie-zatoki-czolowej', 420, 790, 's', (40.2, -35.4), 2); B_('o-otwor-zatoki-szczekowej', 330, 1010, 'l', (26.4, -23.6), 2); B_('o-fald-lzowy', 470, 1060, 'l', (48, -12), 2); B_('o-rozwor-szczekowy', 190, 1040, 's', (24, -8.2), 2); B_('o-przewod-gorny', 60, 780, 'p', (27.4, -35.4), 2); B_('o-malzowina-gorna', 250, 790, 's', (22, -36), 2)
    C_('o-zatoka-czolowa', 978, 752, 'r_czol'); C_('o-komorki-sitowe-przednie', 978, 804, 'r_sitp', (846, 868)); C_('o-komorki-sitowe-tylne', 978, 866, 'r_sitt', (894, 872)); C_('o-zatoka-klinowa', 988, 934, 'r_klin', (962, 910)); C_('o-zatoka-szczekowa', 978, 1010, 'r_szcz')
    t = lambda n, U_, x, y, kk, cel, la=None, p=2: T.napis_tla(n, x, y, kk, U_(cel) if U_ else cel, la, p)
    T.napis_tla('przewód nosowo-łzowy', L_, 238, 'p', VC((-16.2, -28)), 'ductus nasolacrimalis', 1); t('oczodół', VC, 250, 260, 's', (-24, -40), 'orbita'); t('mózgowie', VC, 720, 60, 's', (26, -62), 'encephalon'); t('język', VC, 500, 676, 's', (6, 18), 'lingua', 3); t('podniebienie twarde', VC, 500, 590, 's', (8, 2.6), 'palatum durum'); t('ząb przedtrzonowy', VC, 760, 660, 'l', (26, 16), 'dens premolaris')
    t('miejsce odcięcia małżowiny środkowej', VW, 210, 830, 's', (33, -37), 'concha nasalis media'); t('miejsce odcięcia małżowiny dolnej', VW, 200, 1060, 's', (30, -18.4), 'concha nasalis inferior'); t('komórki sitowe przednie (otwór)', VW, 420, 900, 'l', (36, -29), None, 3); t('wyrostek sitowy małżowiny dolnej', VW, 330, 1050, 'l', (28, -21.4), 'processus ethmoidalis conchae nasalis inferioris', 3); t('szczęka', None, 850, 1130, 's', (800, 1076), 'maxilla')
    return T
if __name__ == '__main__': podklad(); dane().zapisz()
