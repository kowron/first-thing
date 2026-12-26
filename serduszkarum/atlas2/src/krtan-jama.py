#!/usr/bin/env python3
"""Tablica krtan-jama (O2): jama krtani w przekroju pośrodkowym i czołowym, wejście od góry, głośnia w przekroju poprzecznym. Bochenek t. IV s. 28–29, 36–37, 41–51, 66."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O2_wspolne import *
H = 1250; O = {}
def strzalkowa():
    c = 'polowa'; s = Scena(); q = lambda n, g, pal, x=-.009, **k: s.dodaj(n, na_przekroju(g, x), pal, **k)
    s.dodaj('sluz', sluzowka(c, True), SLUZ, fakt=.25).dodaj('gnykowa', gnykowa(ciecie=c), 'kosc', fakt=.8, tnij=lambda v: v[:, 0] < 1.2).dodaj('tarczowata', tarczowata(ciecie=c), **FC).dodaj('pierscieniowata', pierscieniowata(ciecie=c), **FC)
    jz = gl2([(1.44, 4.22), (1.62, 4.72), (1.98, 5.42), (2.45, 5.98), (2.62, 6.1), (3.6, 6.1), (3.6, 4.6), (2.6, 4.42), (1.8, 4.16)]); tl = PS['tluszcz'].difference(PS['naglosnia'].buffer(.03))
    q('jezyk', jz, 'miesien', .012, fakt=.9); q('tluszcz', tl, 'tluszcz', .012, fakt=1.5, plamy=2.5); q('naglosniowa', PS['naglosnia'].buffer(-.02).intersection(box(-9, 0, 9, 4.74)), ZOLTA, fakt=.1)
    for n in ('tg', 'pt', 'ptch', 'gn'): q(n, PS[n], SPREZ, -.007)
    q('jn', pasek([(.80, 4.02), (1.05, 4.06), (1.38, 4.30)], .035), SPREZ, -.010); q('tn', PS['tn'], SPREZ, -.010); q('tchawica', pierscienie_ps(-4.3), 'chrzastka', **FC)
    q('tkanka', gl2([(-1.13, .66), (-1.36, .72), (-1.50, .52), (-1.60, .0), (-1.66, -.8), (-1.68, -2.5), (-1.50, -2.62), (-1.02, -2.56), (-.97, -.5), (-.95, .1), (-1.02, .45)]), ('#cf9f8b', '#efd2c1', '#fbeadd', '#a57863'), .012, fakt=.5)
    q('poprz', affinity.rotate(affinity.scale(Point(-1.29, .15).buffer(1), .19, .37), 6), 'miesien', fakt=.7)
    q('zwieracze', pasek([(-2.58, 6.15), (-2.44, 3.6), (-2.36, 1.2), (-2.33, -1.0), (-2.12, -2.2), (-1.95, -3.0)], .085), 'miesien', -.004, wl=None, fakt=.6); return s
def z_gory(): return Scena().dodaj('sluz', sluzowka('gora', True), SLUZ, fakt=.25).dodaj('dno', na_poziomie(Point(0, 0).buffer(.95), -4.2), ('#2a1210', '#3a1a17', '#5a2a25', '#1a0a08'))
def fald_gl(w): 
    """Rzut fałdu głosowego (brzeg wolny) jako łamana na ujęciu w – strona lewa i prawa."""
    c = np.array(WG)-np.array([.045, 0, 0]); c = os3(c, 40); return [[O[w].na(p) for p in q] for q in (c, lustro3(c))]
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.2, sucho=SUCHO); U = lambda *a, **k: O.__setitem__(a[0], ujecie_tablicy(P, 'ja_'+a[0], *a[1:], **k))
    U('strz', strzalkowa, OD_SRODKA, (262, 520, (0, 0, 0)), 74, (55, 50, 445, 768), wygas=dict(prawo=60, gora=30, dol=26))
    U('czol', scena_czolowa, TYL, (770, 375, (0, 0, 0)), 64, (620, 50, 300, 610))
    U('gora', z_gory, OD_GORY_T, (250, 1104, (0, 0, 0)), 64, (95, 900, 310, 345), kolo=(250, 1072, 126, 3, 166), ao=.65, cien=.35)
    U('pop', scena_poprzeczna, Z_GORY, (750, 985, (0, 0, 0)), 88, (550, 800, 400, 420))
    biel = '#fbf3e6'
    for w in ('strz', 'gora'):
        o = O[w]; e = o.poz(); m = o.maska('sluz') & (np.abs(e[..., 1]-.0) < .075) & (e[..., 2] > -.16) & (np.abs(e[..., 0]) < .36); P.plama(o.obszar(m, gl=.8), biel, .72, 1.6)
    o = O['czol']; e = o.poz(); m = o.maska('sluz') & (np.abs(e[..., 1]+.03) < .10) & (np.abs(e[..., 0]) < .33) & (np.abs(e[..., 2]-Z0) < .02); P.plama(o.obszar(m, gl=.8), biel, .6, 1.2)
    o = O['pop']; m = np.abs(o.poz()[..., 1]-Y0) < .012; przekroj_chrz(P, o, m, 'tarczowata', 'nalewkowate'); kontury(P, o, 'glosowy', 'tn_zewn', 'poprz')
    o = O['czol']; m = np.abs(o.poz()[..., 2]-Z0) < .012; przekroj_chrz(P, o, m, 'tarczowata', 'pierscieniowata', 'gnykowa'); kontury(P, o, 'glosowy', 'tn_zewn', 'pn_boczny', 'pt')
    o = O['strz']; m = np.abs(o.poz()[..., 0]) < .012; przekroj_chrz(P, o, m, 'tarczowata', 'pierscieniowata', 'gnykowa', 'tchawica'); kontury(P, o, 'poprz')
    # plamki żółte prześwitujące przez błonę śluzową
    for w, st in (('gora', (1, -1)), ('strz', (1,))):
        for s_ in st:
            for p in (WG_P, WG_T): X = O[w].na(np.array(p)*[s_, 1, 1]); P.plama(affinity.scale(Point(X).buffer(1), 2.6, 3.6 if w == 'gora' else 1.8), '#e3b93c', .75, .8)
    P.zapisz('krtan-jama')
WG_P, WG_T = tuple(os3(WG, 30)[4]-np.array([.03, 0, 0])), tuple(os3(WG, 30)[28]-np.array([.03, 0, 0]))
def tablica():
    T = Tablica('krtan-jama', 'Jama krtani', H, 'krtan', skad='wnętrze, wejście i głośnia', uklad='o')
    T.widok('strz', 'Przekrój pośrodkowy', 0, 0, 520, 838, 'lewa połowa, przód po prawej', (402, 24, 's')); T.widok('czol', 'Przekrój czołowy', 560, 0, 440, 690, 'przednia połowa od tyłu', (770, 24, 's'))
    T.widok('gora', 'Od góry', 0, 855, 480, 395, 'jak w lusterku krtaniowym', (250, 862, 's')); T.widok('pop', 'Głośnia', 500, 720, 500, 530, 'przekrój poprzeczny od góry', (750, 745, 's'))
    # ================= przekrój pośrodkowy
    o = O['strz']; w = 'strz'; e = o.poz(); x, y, z = (e[..., i] for i in range(3)); sl = o.maska('sluz'); L = ety(o, sl); na = lambda *n: np.isin(L, et(*n))
    wn = na('czwor', 'stozek', 'spoidlo', 'tylna', 'kieszonka', 'miedzynal', 'nal_przysr', 'cewa', 'nagl_t', 'guzek_n', 'wciecie') & (z > -1.22) | na('klin', 'rozk') & (z > -1.4)
    nag = (na('nagl_t', 'nagl_p', 'guzek_n') | o.maska('naglosniowa')) & (y > .55); prz = wn & (y > .47) & ~(nag & (y > 3.9)); pos = wn & (y <= .47) & (y >= -.05); dol = wn & (y < -.05) & (y > -2.92)
    ob(T, o, 'o-blona-sluzowa-krtani', wn & (y > -2.92), w, 3); ob(T, o, 'o-przedsionek-krtani', prz, w, 5); ob(T, o, 'o-jama-posrednia', pos, w, 5); ob(T, o, 'o-jama-podglosniowa', dol, w, 5)
    ob(T, o, 'o-naglosnia', nag, w, 6, kr=5, okr=.2); ob(T, o, 'o-guzek-naglosniowy', na('guzek_n', 'nagl_t') & (y > .58) & (y < 1.28), w, 8, kr=4)
    ob(T, o, 'o-fald-kieszonki', na('czwor', 'kieszonka') & (y > .34) & (y < .66) & (z > -.12), w, 7, kr=5); ob(T, o, 'o-kieszonka-krtaniowa', (na('kieszonka') | na('czwor', 'stozek')) & (y > .07) & (y < .36) & (z > -.15) & (z < 1.36), w, 8, kr=5)
    ob(T, o, 'o-wargi-glosowe', sl & (y < .07) & (y > -.42) & (z > -.14) & (z < 1.36) & wn, w, 7, kr=6); ob(T, o, 'o-glosnia', sl & (y < .07) & (y > -.42) & (z > -.86) & (z < 1.36) & wn, w, 6, kr=6)
    T.linia('o-fald-glosowy', [o.na((.1, q[1], q[2])) for q in os3(WG, 12)], w=w, z=9)
    fn = os3(FNN, 60); af = na('czwor', 'klin', 'rozk', 'wciecie', 'miedzynal', 'nal_przysr') & (y > np.interp(z, fn[::-1, 2], fn[::-1, 1])-.30) & (z < .55) & (z > -1.42); ob(T, o, 'o-fald-nalewkowo-naglosniowy', af, w, 7, kr=4)
    X = o.na(KLIN+np.array([0, .03, 0])); T.obszar('o-guzek-klinowaty', Point(X).buffer(11), w=w, z=9); X = o.na(ROZK+np.array([0, .03, 0])); T.obszar('o-guzek-rozkowaty', Point(X).buffer(11), w=w, z=9)
    T.linia('o-wejscie-do-krtani', [o.na(p) for p in [(0, 4.85, .24), (.6, 4.55, .30)]+[tuple(q) for q in fn[3::6]]+[(.1, .95, -1.2)]], w=w, z=8); X = o.na((0, .80, -1.17)); T.znak('o-wciecie-miedzynalewkowe', X[0], X[1], 8, w=w)
    ob(T, o, 'o-dolek-naglosniowy', na('jezyk', 'gardlo') & (y > 3.75) & (y < 4.3) & (z > .72) & (z < 1.55), w, 7, kr=5); ob(T, o, 'o-fald-jezykowo-naglosniowy-posrodkowy', (np.abs(x) < .012) & (y > 3.8) & (z > .74) & (z < 1.62) & (y < 4.6) & (na('jezyk') | o.maska('jn')), w, 8, r=1)
    grd = na('gardlo', 'gruszk', 'zapiersc', 'jezyk', 'f_gardl') | sl & ~wn & ~nag
    ob(T, o, 'o-czesc-krtaniowa-gardla', grd & (y < 4.05) & (y > -2.6) & (z < .75), w, 4, kr=3); ob(T, o, 'o-czesc-ustna-gardla', grd & (y >= 4.05), w, 4); ob(T, o, 'o-zachylek-gruszkowaty', na('gruszk') & (((z+.45)/1.0)**2+((y-1.0)/1.95)**2 < 1), w, 6, kr=5, okr=.2)
    for p, i_ in ((WG_P, 'o-przednia-plamka-zolta'), (WG_T, 'o-tylna-plamka-zolta')): X = o.na(p); T.znak(i_, X[0], X[1], 5, w=w)
    # ================= przekrój czołowy
    o = O['czol']; w = 'czol'; e = o.poz(); x, y, z = (e[..., i] for i in range(3)); sl = o.maska('sluz'); L = ety(o, sl); na = lambda *n: np.isin(L, et(*n)); ax = np.abs(x)
    r = swiatlo_czolowe(); xin = np.interp(y, r[:, 0], r[:, 1]); sr = sl & (ax <= xin+.02); nag = na('nagl_t', 'nagl_p', 'guzek_n')
    ob(T, o, 'o-przedsionek-krtani', sl & (y > .50) & (y < 2.95) & (ax < xin+.14), w, 5); ob(T, o, 'o-jama-posrednia', sr & (y <= .50) & (y > -.04), w, 5); ob(T, o, 'o-jama-podglosniowa', sl & (y <= -.04) & (y > -2.92) & (ax < xin+.14), w, 5)
    ob(T, o, 'o-naglosnia', nag & (y > .75), w, 6, kr=5, okr=.2); ob(T, o, 'o-guzek-naglosniowy', sl & (((ax/.34)**2+((y-1.0)/.34)**2) < 1), w, 8, kr=4)
    ob(T, o, 'o-blona-sluzowa-krtani', sl & (y > -2.92) & (z < Z0+.02) & (ax < 1.2), w, 4)
    for st in (1, -1):
        h = x*st > 0; tk = o.maska('tkanka', 'm_kiesz', 'gruczoly', 'wk', 'sluz', 'wg', 'glosowy') & h
        ob(T, o, 'o-fald-kieszonki', tk & (y > .33) & (y < 1.0) & (ax < .64) & (ax > xin-.03) & (ax > .2), w, 7, kr=5); ob(T, o, 'o-wargi-glosowe', tk & (y < .05) & (y > -.58) & (ax < .62) & (ax > xin-.04), w, 7, kr=6); ob(T, o, 'o-kieszonka-krtaniowa', sl & h & (y > .04) & (y < .40) & (ax > .30) & (z > Z0-.02), w, 8, kr=5)
        X = o.na((st*.13, -.02, Z0)); T.znak('o-fald-glosowy', X[0], X[1], 5, w=w); q = affinity.scale(PC['woreczek'], st, 1, origin=(0, 0)); T.obszar('o-woreczek-krtaniowy', Polygon([o.na((a, b, Z0)) for a, b in q.exterior.coords]), w=w, z=9, r=2)
        T.obszar('o-szpara-przedsionka', Polygon([o.na((a, b, Z0)) for a, b in ((-.28, .44), (.28, .44), (.28, .58), (-.28, .58))]), w=w, z=8) if st == 1 else None
        T.obszar('o-gruczoly-krtaniowe', unary_union([Point(o.na((st*q.centroid.x, q.centroid.y, Z0))).buffer(7.5) for q in GRUCZ.geoms]).buffer(-3), w=w, z=9)
    X0, X1 = o.na((-.13, 0, Z0)), o.na((.13, 0, Z0)); T.obszar('o-szpara-glosni', box(min(X0[0], X1[0]), X0[1]-7, max(X0[0], X1[0]), X0[1]+7), w=w, z=9)
    # ================= od góry (jak w lusterku)
    o = O['gora']; w = 'gora'; e = o.poz(); x, y, z = (e[..., i] for i in range(3)); sl = o.maska('sluz'); L = ety(o, sl); na = lambda *n: np.isin(L, et(*n)); ax = np.abs(x)
    g3 = lambda pts: [o.na(p) for p in pts]; na_pol = lambda c: Polygon(g3(c)+g3(lustro3(np.array(c)[::-1]))).buffer(0)
    szp = [tuple(q-np.array([.055, 0, 0])) for q in os3(WG, 14)]; szp[0] = (0, 0, 1.36); tylk = [(.16, -.05, -.5), (.13, -.1, -.80), (0, -.15, -.85)]
    kon = np.array(o.na(WG_T))[1]; G = na_pol([(max(a, 0), b, c) for a, b, c in szp]+tylk[:]); T.obszar('o-szpara-glosni', G, w=w, z=9); T.obszar('o-czesc-miedzybloniasta', G.intersection(box(0, 0, 1000, kon)), w=w, z=10); T.obszar('o-czesc-miedzychrzastkowa', G.intersection(box(0, kon, 1000, H)), w=w, z=10)
    ob(T, o, 'o-naglosnia', na('nagl_t', 'nagl_p', 'guzek_n') & (y > .6), w, 6, kr=5, okr=.2); ob(T, o, 'o-guzek-naglosniowy', sl & na('guzek_n', 'nagl_t') & (((ax/.42)**2+((y-.95)/.40)**2) < 1), w, 8, kr=4)
    ob(T, o, 'o-czesc-krtaniowa-gardla', na('gardlo', 'gruszk', 'zapiersc') & (y < 3.4), w, 4, kr=3)
    fnl = os3(FNN, 60); cr = np.array([(q[0], q[1]+.06, q[2]) for q in fnl]); W1 = na_pol([(0, 4.86, .22), (.55, 4.62, .28), (.95, 4.15, .42)]+[tuple(q) for q in cr[4::5]]+[(.16, 1.25, -1.36), (0, .78, -1.17)]); T.obszar('o-wejscie-do-krtani', W1, w=w, z=5)
    W2 = na_pol([(0, .55, 1.32)]+[(q[0]-.05, q[1], q[2]) for q in os3(WK, 20)]+[(.2, .45, -.7), (.12, .4, -1.02), (0, .4, -1.05)]); T.obszar('o-szpara-przedsionka', W2, w=w, z=7)
    for st in (1, -1):
        h = x*st > 0; ob(T, o, 'o-zachylek-gruszkowaty', na('gruszk') & h & (y < 2.6) & (z > -1.45), w, 6, kr=5, okr=.2); ob(T, o, 'o-dolek-naglosniowy', na('jezyk') & h & (y < 4.5) & (ax > .17) & (ax < 1.08) & (z < 1.45), w, 7, kr=5)
        ob(T, o, 'o-fald-nalewkowo-naglosniowy', (na('czwor', 'klin', 'rozk', 'gruszk', 'wciecie')) & h & (np.abs(ax-np.interp(z, fnl[::-1, 2], fnl[::-1, 0])) < .17) & (y > np.interp(z, fnl[::-1, 2], fnl[::-1, 1])-.30) & (z < .5) & (z > -1.45), w, 7, kr=4)
        ob(T, o, 'o-fald-kieszonki', na('czwor', 'kieszonka') & h & (y > .28) & (y < .80) & (z > -.45), w, 8, kr=5); ob(T, o, 'o-wargi-glosowe', na('stozek', 'kieszonka', 'spoidlo') & h & (y < .12) & (y > -.6) & (z > -.2), w, 8, kr=6)
        T.linia('o-fald-glosowy', g3(np.array(szp[1:])*[st, 1, 1]), w=w, z=11)
        for p, i_ in ((WG_P, 'o-przednia-plamka-zolta'), (WG_T, 'o-tylna-plamka-zolta')): X = o.na(np.array(p)*[st, 1, 1]); T.znak(i_, X[0], X[1], 4.5, w=w)
        for p, i_ in ((KLIN+np.array([0, .1, 0]), 'o-guzek-klinowaty'), (ROZK+np.array([0, .1, 0]), 'o-guzek-rozkowaty')): X = o.na(np.array(p)*[st, 1, 1]); T.obszar(i_, Point(X).buffer(10), w=w, z=10)
        T.linia('o-faldy-jezykowo-naglosniowe-boczne', g3(np.array([(1.20, 4.20, .75), (1.22, 4.36, 1.05), (1.22, 4.62, 1.42)])*[st, 1, 1]), w=w, z=9); T.linia('o-faldy-gardlowo-naglosniowe', g3(np.array([(1.10, 3.80, .50), (1.45, 3.72, .28), (1.75, 3.72, -.1), (1.9, 3.8, -.4)])*[st, 1, 1]), w=w, z=9)
    T.linia('o-fald-jezykowo-naglosniowy-posrodkowy', g3([(0, 4.45, .72), (0, 4.40, 1.08), (0, 4.62, 1.45)]), w=w, z=9); X = o.na((0, .80, -1.17)); T.znak('o-wciecie-miedzynalewkowe', X[0], X[1], 7, w=w, z=11)
    # ================= głośnia – przekrój poprzeczny
    o = O['pop']; w = 'pop'; e = o.poz(); x, y, z = (e[..., i] for i in range(3)); ax = np.abs(x); sl = o.maska('sluz'); L = ety(o, sl); na = lambda *n: np.isin(L, et(*n)); g3 = lambda pts: [o.na(p) for p in pts]
    szp = [(max(q[0]-.05, 0), Y0, q[2]) for q in os3(WG, 14)]; szp[0] = (0, Y0, 1.33); G = na_pol2(g3, szp+[(.17, Y0, -.5), (.14, Y0, -.79), (0, Y0, -.83)]); kon = o.na((0, Y0, -.12))[1]
    T.obszar('o-szpara-glosni', G, w=w, z=9); T.obszar('o-czesc-miedzybloniasta', G.intersection(box(0, 0, 1000, kon)), w=w, z=10); T.obszar('o-czesc-miedzychrzastkowa', G.intersection(box(0, kon, 1000, H)), w=w, z=10)
    ob(T, o, 'o-czesc-krtaniowa-gardla', na('gardlo', 'gruszk', 'zapiersc') | o.maska('dno2'), w, 4, kr=3)
    for st in (1, -1):
        h = x*st > 0; ob(T, o, 'o-wargi-glosowe', (o.maska('wg', 'glosowy') | o.maska('tkanka') & (ax < .34) & (z < 1.2) | sl & (ax < .22) & (y > Y0-.05)) & h & (z > -.12) & (z < 1.36), w, 7, gl=2, kr=6); X = g3([(st*WG_P[0]*1.3, Y0, WG_P[2]), (st*.18, Y0, -.13)])
        T.znak('o-przednia-plamka-zolta', X[0][0], X[0][1], 5, w=w); T.znak('o-tylna-plamka-zolta', X[1][0], X[1][1], 5, w=w); T.linia('o-fald-glosowy', g3([(st*max(q[0]-.05, 0), Y0, q[2]) for q in os3(WG, 14)[1:]]), w=w, z=11)
        ob(T, o, 'o-zachylek-gruszkowaty', (na('gruszk') | o.maska('dno2')) & h & (ax > .95) & (z > -1.35), w, 6, kr=5, okr=.2)
    podpisy(T); return T
def na_pol2(g3, c): return Polygon(g3(c)+g3([(-a, b, d) for a, b, d in c[::-1]])).buffer(0)
def podpisy(T):
    def g(w, k, *q):
        for a in q: T.podpis(a[0], a[1], a[2], k, w=w, p=a[3] if len(a) > 3 else 1, cel=a[4] if len(a) > 4 else None)
    g('strz', 'l', ('o-przedsionek-krtani', 424, 400, 1, (300, 420)), ('o-guzek-naglosniowy', 424, 446, 1), ('o-fald-kieszonki', 424, 488, 2, (320, 486)), ('o-kieszonka-krtaniowa', 424, 538, 1, (300, 499)), ('o-fald-glosowy', 424, 590, 1, (330, 520)), ('o-jama-podglosniowa', 424, 646, 1, (290, 610)), ('o-jama-posrednia', 424, 690, 2, (240, 505)), ('o-przednia-plamka-zolta', 424, 565, 3), ('o-dolek-naglosniowy', 455, 160, 1, (345, 214)), ('o-wargi-glosowe', 424, 615, 3, (300, 538)))
    g('strz', 'p', ('o-czesc-ustna-gardla', 52, 130, 1, (120, 140)), ('o-czesc-krtaniowa-gardla', 56, 380, 1, (115, 390)), ('o-zachylek-gruszkowaty', 200, 330, 2, (225, 350)), ('o-fald-nalewkowo-naglosniowy', 58, 300, 2, (240, 350)), ('o-guzek-klinowaty', 140, 412, 2), ('o-guzek-rozkowaty', 130, 460, 2), ('o-wciecie-miedzynalewkowe', 130, 510, 2), ('o-naglosnia', 262, 190, 2), ('o-blona-sluzowa-krtani', 62, 700, 2, (215, 660)), ('o-fald-jezykowo-naglosniowy-posrodkowy', 290, 100, 3), ('o-tylna-plamka-zolta', 200, 560, 3))
    g('czol', 'l', ('o-naglosnia', 868, 220, 1, (800, 180)), ('o-woreczek-krtaniowy', 872, 300, 1), ('o-kieszonka-krtaniowa', 872, 366, 2, (806, 361)), ('o-wargi-glosowe', 872, 408, 1, (795, 384)), ('o-gruczoly-krtaniowe', 872, 250, 3), ('o-jama-podglosniowa', 880, 560, 2, (790, 470)))
    g('czol', 'p', ('o-fald-kieszonki', 668, 338, 1, (742, 338)), ('o-szpara-przedsionka', 668, 300, 2), ('o-jama-posrednia', 668, 366, 2, (745, 361)), ('o-fald-glosowy', 664, 400, 2), ('o-szpara-glosni', 660, 440, 3), ('o-przedsionek-krtani', 660, 250, 2, (760, 270)), ('o-guzek-naglosniowy', 660, 280, 3))
    g('gora', 'l', ('o-dolek-naglosniowy', 372, 940, 1, (300, 955)), ('o-naglosnia', 400, 1006, 1, (300, 995)), ('o-fald-nalewkowo-naglosniowy', 400, 1056, 1, (312, 1042)), ('o-szpara-glosni', 400, 1124, 1, (252, 1087)), ('o-guzek-rozkowaty', 405, 1182, 1), ('o-fald-kieszonki', 400, 1097, 2), ('o-guzek-klinowaty', 400, 1112, 3), ('o-faldy-gardlowo-naglosniowe', 400, 1012, 2))
    g('gora', 'p', ('o-zachylek-gruszkowaty', 96, 1112, 1), ('o-wargi-glosowe', 96, 1042, 1, (236, 1067)), ('o-faldy-jezykowo-naglosniowe-boczne', 120, 940, 2), ('o-fald-jezykowo-naglosniowy-posrodkowy', 240, 912, 3), ('o-szpara-przedsionka', 96, 1077, 3), ('o-wejscie-do-krtani', 100, 1172, 2), ('o-wciecie-miedzynalewkowe', 240, 1230, 2), ('o-guzek-naglosniowy', 100, 1007, 2), ('o-czesc-krtaniowa-gardla', 130, 1215, 3))
    g('pop', 'l', ('o-czesc-miedzybloniasta', 905, 880, 1, (752, 930)), ('o-czesc-miedzychrzastkowa', 940, 980, 1, (752, 1040)), ('o-zachylek-gruszkowaty', 958, 1130, 1), ('o-fald-glosowy', 860, 840, 2), ('o-tylna-plamka-zolta', 920, 930, 2))
    g('pop', 'p', ('o-wargi-glosowe', 630, 900, 1, (722, 930)), ('o-przednia-plamka-zolta', 660, 850, 2), ('o-glosnia', 610, 960, 3), ('o-czesc-krtaniowa-gardla', 565, 1185, 2, (650, 1150)))
    T.przejscie('tchawica', 'o-tchawica', 262, 806, 'd', 'Tchawica'); T.przejscie('jama-nosowa-sciany', 'o-czesc-nosowa-gardla', 112, 66, 'g', 'Część nosowa gardła')
    b = T.napis_tla; b('m. nalewkowy poprzeczny', 750, 1240, 's', cel=(750, 1101), la='m. arytenoideus transversus', p=2); b('chrząstka nalewkowata', 960, 1060, 'l', cel=(810, 1065), la='cartilago arytenoidea', p=2); b('chrząstka tarczowata', 900, 800, 'l', cel=(800, 875), la='cartilago thyroidea', p=2)
    b('język', 470, 90, 'l', cel=(440, 105), la='lingua', p=1); b('ciało tłuszczowe krtani', 450, 300, 'l', cel=(365, 330), la='corpus adiposum laryngis', p=2); b('kość gnykowa', 450, 215, 'l', cel=(395, 235), la='os hyoideum', p=2)
if __name__ == '__main__':
    podklad(); tablica().zapisz()
