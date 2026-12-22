"""Płuco prawe: powierzchnia śródpiersiowa (główne ujęcie), żebrowa i podstawa. Bochenek t. IV s. 88–96, 105–107 (O4)."""
from _O4_wspolne import *
H = 1000; K = {}
U, X0, Y0 = 35.6, 74, 40            # ujęcie śródpiersiowe: przód po lewej
V, X1, Y1 = 14.3, 738, 40           # ujęcie żebrowe: przód po prawej
W, X2, Y2 = 15.2, 798, 726          # podstawa od dołu: przód u góry
M = lambda q: (X0+q[0]*U, Y0+q[1]*U)
B = lambda q: (X1+(16-q[0])*V, Y1+q[1]*V)
D = lambda q: (X2+q[0]*W, Y2+q[1]*W)
m_ = lambda pts: [M(p) for p in pts]; b_ = lambda pts: [B(p) for p in pts]; d_ = lambda pts: [D(p) for p in pts]
c_ = lambda a, z, r, sp=1., kat=0: affinity.rotate(affinity.scale(Point(M((a, z))).buffer(1, 32), r*U, r*sp*U), kat)

# szczeliny na powierzchni śródpiersiowej
SK_G = [(15.45, 6.1), (14.1, 7.3), (12.7, 9.0), (11.9, 10.3)]                                # od brzegu tylnego do górno-tylnego brzegu wnęki
SK_D = [(10.2, 14.9), (9.0, 16.3), (7.4, 18.0), (6.0, 18.85), (4.9, 20.3), (4.3, 22.2)]    # od dolnego brzegu wnęki przez podstawę do brzegu dolnego
POZ = [(8.1, 12.6), (6.6, 13.3), (4.5, 14.0), (2.6, 14.3), (.65, 14.35)]
LUK = [(.75, 20.75), (1.9, 20.15), (3.9, 19.25), (6.4, 18.85), (9.2, 19.3), (11.8, 20.8), (13.6, 22.5), (15.3, 23.5)]   # górny brzeg podstawy (przyśrodkowy odcinek brzegu dolnego)
WN = [(9.9, 9.45), (11.2, 9.35), (12.2, 9.9), (12.45, 11.3), (12.25, 13.0), (11.75, 14.3), (11.55, 15.4), (11.8, 16.9), (12.15, 18.6), (12.35, 20.1), (12.1, 20.2),
      (11.6, 18.7), (11.05, 17.0), (10.5, 15.5), (9.6, 14.6), (8.6, 14.0), (8.0, 13.1), (7.95, 11.9), (8.5, 10.6)]
ROWKI = {
 'zgg': ([(7.75, 10.7), (7.5, 9.2), (7.5, 7.6), (7.85, 6.0)], 1.75, .36),
 'zrg': ([(7.85, 6.0), (8.2, 4.3), (8.55, 2.8)], 1.35, .30),
 'tpp': ([(11.6, 5.0), (11.1, 3.5), (10.1, 2.2), (8.7, 1.45)], 1.0, .30),
 'znp': ([(8.4, 8.75), (9.8, 8.15), (11.5, 8.0), (13.1, 8.6), (14.1, 10.1), (14.45, 12.5), (14.5, 16.5), (14.35, 21.6)], .82, .27),
 'prz': ([(12.95, 10.2), (13.1, 12.5), (13.2, 15.5), (13.3, 18.6), (13.2, 21.2)], 1.25, .27)}
SERCE = [(3.0, 11.0), (4.9, 9.9), (6.6, 10.3), (7.6, 11.4), (7.7, 13.2), (8.4, 14.9), (8.3, 16.6), (7.2, 17.9), (5.2, 18.5), (3.2, 18.6), (2.3, 16.6), (2.3, 13.4)]
ZGD = [(9.3, 16.7), (10.4, 16.5), (11.0, 17.6), (11.3, 19.2), (10.6, 20.0), (9.4, 19.3), (8.9, 18.2)]
POD = [(8.9, .7), (6.4, .05), (3.8, 1.1), (1.7, 3.6), (.45, 6.8), (.2, 10), (1.1, 13.1), (3.4, 15.3), (6.2, 15.9), (8.4, 14.9), (9.5, 12.6), (9.65, 9.8), (8.9, 7.7), (7.6, 6.2), (7.05, 4.5), (7.5, 2.8), (8.7, 1.7)]
SK_P = [(.6, 6.4), (2.6, 6.2), (5.0, 6.5), (7.0, 7.0), (8.5, 7.3)]

def ksztalty():
    cal = ksztalt(m_(R.obrys)); K['m'] = cal
    wn = ksztalt(m_(WN)); K['wneka'] = wn
    luk = przedluz(krzywa(m_(LUK)), 40); cz = tnij(cal, luk); K['m-pod'] = czesc_z(cz, M((8, 21.5))); K['m-sr'] = czesc_z(cz, M((8, 8)))
    sg, sd, po = krzywa(m_(SK_G)), krzywa(m_(SK_D)), krzywa(m_(POZ))
    K['l-sg'], K['l-sd'], K['l-po'] = sg, sd, po
    # podział na płaty: linie dociągnięte do środka wnęki
    c = M((10.6, 12.2)); s1 = przedluz(sg, 30)[:-1]+[c]; s2 = [c]+przedluz(sd, 30)[1:]; p2 = [c]+przedluz(po, 30)[1:]
    cz = tnij(cal, s1+s2[1:], p2); dol = czesc_z(cz, M((14, 14))); g = czesc_z(cz, M((8, 5))); sr = czesc_z(cz, M((3, 16.5)))
    K['m-g'], K['m-s'], K['m-d'] = g, sr, dol
    # żebrowa
    cb = ksztalt(b_(R.obrys)); K['b'] = cb
    sk, pz = krzywa(b_(R.skosna_b)), krzywa(b_(R.pozioma_b)); K['b-sk'], K['b-po'] = sk, pz
    cz = tnij(cb, przedluz(sk)); d = czesc_z(cz, B((13, 18))); gs = czesc_z(cz, B((7, 7))); cz = tnij(gs, [sk[min(range(len(sk)), key=lambda i: math.dist(sk[i], pz[0]))]]+przedluz(pz)[1:])
    if len(cz) < 2: cz = tnij(gs, przedluz(pz, 12))
    K['b-d'], K['b-g'], K['b-s'] = d, czesc_z(cz, B((7, 7))), czesc_z(cz, B((3, 17)))
    K['b-r'] = soczewka(sk, .14, .76, .62*V)
    # podstawa
    p = ksztalt(d_(POD)); K['p'] = p; sp = krzywa(d_(SK_P)); K['p-sk'] = sp
    cz = tnij(p, przedluz(sp)); K['p-s'], K['p-d'] = czesc_z(cz, D((5, 2.5))), czesc_z(cz, D((5, 11)))

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    ksztalty()
    if P.sucho: wneka(P); return
    # ---------------- powierzchnia śródpiersiowa
    cal = K['m']; P.cien(cal, 9, 14, 15, .26)
    row = [(m_(q), sz*U, gl*U) for q, sz, gl in ROWKI.values()]
    mis = [(ksztalt(m_(SERCE)), 1.15*U, 1.15*U), (ksztalt(m_(ZGD)), .55*U, .48*U), (K['wneka'].buffer(10), .3*U, .30*U)]
    # przednia krawędź cienka, tylna gruba: dodatkowy wał z tyłu
    wal = [(ksztalt(m_([(13.4, 3), (15.6, 8), (15.9, 14), (15.7, 20), (14.6, 23.2), (14.9, 18), (15.0, 12), (14.6, 7)])), 16, 7)]
    for kl, pal in (('m-d', PLUCO2), ('m-s', PLUCO3), ('m-g', PLUCO)):
        g = K[kl].intersection(K['m-sr'])
        tkanka(P, g, pal, r=58, calosc=cal, rb=9, rowki=row, misy=mis, walki=wal, zrazik=31, wyp=.95)
    for kl, pal in (('m-d', PLUCO2), ('m-s', PLUCO3)):
        g = K[kl].intersection(K['m-pod'])
        tkanka(P, g, pal, r=24, calosc=K['m-pod'], rb=8, zrazik=34, wyp=.8, siatka_op=.40, misy=[(affinity.translate(K['m-pod'], 0, 10), 24, 14)],
               ciemno=[(pas(krzywa(m_(LUK)), [9]*len(krzywa(m_(LUK)))), 12, .34)])
    for l in ('l-sg', 'l-sd', 'l-po'): szczelina(P, K[l], 3.6, cal)
    P.kreska(list(LineString(krzywa(m_(LUK))).intersection(cal).coords), '#6b3a3e', 2.2, .55, False)
    wneka(P)
    # ---------------- powierzchnia żebrowa
    cb = K['b']; P.cien(cb, 6, 9, 10, .25); zeb = zebra_odcisk(B, .4, 16, 3.4, 7, 2.9, 3.2, 26, 2.6)
    for kl, pal in (('b-d', PLUCO2), ('b-s', PLUCO3), ('b-g', PLUCO)):
        tkanka(P, K[kl], pal, r=52, calosc=cb, rb=6, rowki=zeb, zrazik=16, wyp=1.05, siatka_op=.30, drobna=.10)
    for l in ('b-sk', 'b-po'): szczelina(P, K[l], 2.4, cb)
    rozchylona(P, *K['b-r'], None)
    # ---------------- podstawa
    p = K['p']; P.cien(p, 6, 9, 9, .24)
    for kl, pal in (('p-d', PLUCO2), ('p-s', PLUCO3)):
        tkanka(P, K[kl], pal, r=12, calosc=p, rb=5, misy=[(p.buffer(-22), 13, 17)], zrazik=17, siatka_op=.38)
    szczelina(P, K['p-sk'], 2.6, p)
    P.zapisz('pluco-prawe')

def wneka(P):
    wn = K['wneka']
    P.bryla(wn.buffer(7), OPLUCNA, r=5, wyp=1.1, kontur=1.1, cien=(3, 5, 5, .36))         # przecięty brzeg opłucnej
    P.bryla(wn, ('#a98a72', '#e6d2ba', '#faeedd', '#7f6450'), r=10, wyp=-.55, kontur=1.0, konturop=.9, faktura=.35, ziarno=5)
    P.dolek(wn, .32, 8)
    # więzadło płucne: dwie blaszki z nikłą warstwą tkanki łącznej
    P.kreska(m_([(10.95, 15.6), (11.45, 17.4), (11.85, 18.8), (12.15, 19.95)]), '#8b6d5c', 2.4, .55)
    u = U
    K['w-ep'] = oskrzele_przekroj(P, *M((11.35, 10.42)), .72*u, .70*u, -12, 7)
    K['w-hp'] = oskrzele_przekroj(P, *M((11.30, 12.55)), .80*u, .92*u, 6, 8)
    K['w-t'] = rura_przekroj(P, *M((9.72, 11.35)), .86*u, 1.08*u, 14, T_PL, 3.4)
    K['w-zg'] = rura_przekroj(P, *M((8.75, 12.75)), .56*u, .92*u, -20, Z_PL, 3.0, '#5a1a20')
    K['w-zd'] = rura_przekroj(P, *M((10.70, 14.62)), .62*u, .70*u, -10, Z_PL, 3.0, '#5a1a20')
    K['w-n'] = [wezel(P, *M(q), r, kt) for q, r, kt in (((10.02, 13.35), 9, 30), ((9.62, 13.95), 6, -20), ((10.32, 9.95), 7.5, 15), ((8.9, 11.35), 6.5, 60))]
    for q, r, pal in (((11.95, 11.42), 3.6, 'a'), ((11.62, 11.42), 3.0, 'v'), ((11.72, 13.78), 3.6, 'a'), ((11.40, 13.82), 3.0, 'v')):
        x, y = M(q); P.bryla(Point(x, y).buffer(r), ('#7d1d22', '#c8383c', '#f0a08f', '#5d1418') if pal == 'a' else ('#3b4c78', '#7f92bd', '#d3dcf0', '#2f3c60'), r=r*.8, kontur=.8)
        P.plama(Point(x, y).buffer(r*.42), '#2a0c10' if pal == 'a' else '#1c2540', .9); K.setdefault('w-o'+pal, []).append(Point(x, y).buffer(r+1.5))

def naczynia():
    T = Tablica('pluco-prawe', 'Płuco prawe', H, 'pluca', 'pulmo dexter', 'powierzchnie, płaty, wnęka', uklad='o')
    T.widok('sr', 'Strona śródpiersiowa', 0, 0, 735, H, 'od strony przyśrodkowej; przód po lewej', (330, 950, 's'))
    T.widok('zb', 'Strona żebrowa', 735, 10, 265, 440, 'z boku; przód po prawej', (966, 426, 'p'))
    T.widok('pd', 'Podstawa', 735, 700, 265, 295, 'od dołu; przód u góry', (966, 672, 'p'))
    ob, li, po = T.obszar, T.linia, T.podpis; pp = lambda q, sz: pas(krzywa(m_(q)), [sz*U/2]*len(krzywa(m_(q)))).intersection(K['m-sr'])
    cal, sr, pod, wn = K['m'], K['m-sr'], K['m-pod'], K['wneka']
    # --- ujęcie śródpiersiowe
    ob('o-pluco-prawe', cal, 'sr', 0); ob('o-powierzchnia-srodpiersiowa', sr, 'sr', 1, pod=wn); ob('o-podstawa-pluca', pod, 'sr', 2)
    tyl = box(M((12.3, 0))[0], 0, 1000, H); prz = Polygon(m_([(12.35, 10), (12.5, 12), (12.0, 14.5), (11.9, 17), (12.4, 20.2), (12.9, 24), (20, 24), (20, 0), (12.2, 0), (12.2, 8)]))
    ob('o-czesc-kregowa', sr.intersection(prz), 'sr', 2, pod=wn); ob('o-czesc-srodpiersiowa-pluca', sr.difference(prz), 'sr', 2, pod=wn)
    for i, k in (('o-plat-gorny-p', 'm-g'), ('o-plat-srodkowy', 'm-s'), ('o-plat-dolny-p', 'm-d')): ob(i, K[k], 'sr', 3, pod=wn)
    ob('o-szczyt-pluca', cal.intersection(box(0, 0, 1000, M((0, 2.7))[1])), 'sr', 4)
    ob('o-wycisk-sercowy', ksztalt(m_(SERCE)).buffer(.35*U).intersection(sr), 'sr', 4, pod=wn)
    for i, k in (('o-bruzda-zgg', 'zgg'), ('o-bruzda-zrgp', 'zrg'), ('o-bruzda-tpp', 'tpp'), ('o-bruzda-znp', 'znp'), ('o-bruzda-przelyk', 'prz')): ob(i, pp(ROWKI[k][0], ROWKI[k][1]), 'sr', 5, pod=wn)
    ob('o-wglebienie-zgd', ksztalt(m_(ZGD)).buffer(4), 'sr', 5, pod=wn)
    ogon = Polygon(m_([(9.2, 15.25), (13, 15.25), (13.5, 21), (10, 21)])); kol = wn.buffer(8)
    ob('o-krezka-pluca', [kol.difference(wn.buffer(-2)), kol.intersection(ogon)], 'sr', 6); ob('o-wiezadlo-plucne', kol.intersection(ogon), 'sr', 7)
    ob('o-wneka-pluca', wn.difference(ogon), 'sr', 6)
    tw = [K[k] for k in ('w-ep', 'w-hp', 'w-t', 'w-zg', 'w-zd')]; ob('o-korzen-pluca', tw+K['w-n'], 'sr', 7)
    for i, k in (('o-op-gorne-prawe', 'w-ep'), ('o-op-dolne-prawe', 'w-hp'), ('o-t-plucna-prawa', 'w-t'), ('o-z-plucna-gorna', 'w-zg'), ('o-z-plucna-dolna', 'w-zd')): ob(i, K[k], 'sr', 8)
    ob('o-wezly-oskrzelowo-plucne', K['w-n'], 'sr', 9, r=2)
    ob('o-gg-oskrzelowe-tylne', K['w-oa'], 'sr', 9, r=1); ob('o-zz-oskrzelowe', K['w-ov'], 'sr', 9, r=1)
    calw = cal.difference(wn.buffer(9)); li('o-szczelina-skosna', LineString(K['l-sg']).intersection(calw), 'sr'); li('o-szczelina-skosna', LineString(K['l-sd']).intersection(calw), 'sr'); li('o-szczelina-pozioma', LineString(K['l-po']).intersection(calw), 'sr')
    A_, C_ = M((.9, 21.1)), M((15.2, 23.9)); sz = M((8.9, 0))
    li('o-brzeg-przedni', obrys_od(cal, M((6.6, .9)), A_, M((.5, 15))), 'sr'); li('o-brzeg-tylny', obrys_od(cal, M((11.6, .8)), C_, M((16, 14))), 'sr')
    li('o-brzeg-dolny', obrys_od(cal, A_, C_, M((8, 23.5))), 'sr'); li('o-brzeg-dolny', LineString(krzywa(m_(LUK))).intersection(cal), 'sr')
    # --- ujęcie żebrowe
    cb = K['b']; ob('o-pluco-prawe', cb, 'zb', 0); ob('o-powierzchnia-zebrowa', cb, 'zb', 1)
    for i, k in (('o-plat-gorny-p', 'b-g'), ('o-plat-srodkowy', 'b-s'), ('o-plat-dolny-p', 'b-d')): ob(i, K[k], 'zb', 3)
    ob('o-szczyt-pluca', cb.intersection(box(0, 0, 1000, B((0, 2.7))[1])), 'zb', 4)
    ob('o-powierzchnie-miedzyplatowe', K['b-r'][0], 'zb', 7)
    li('o-szczelina-skosna', LineString(K['b-sk']).intersection(cb), 'zb'); li('o-szczelina-pozioma', LineString(K['b-po']).intersection(cb), 'zb')
    A_, C_ = B((.9, 21.1)), B((15.2, 23.9))
    li('o-brzeg-przedni', obrys_od(cb, B((6.6, .9)), A_, B((.5, 15))), 'zb'); li('o-brzeg-tylny', obrys_od(cb, B((11.6, .8)), C_, B((16, 14))), 'zb'); li('o-brzeg-dolny', obrys_od(cb, A_, C_, B((8, 23.5))), 'zb')
    # --- podstawa
    p = K['p']; ob('o-pluco-prawe', p, 'pd', 0); ob('o-podstawa-pluca', p, 'pd', 1); ob('o-plat-srodkowy', K['p-s'], 'pd', 3); ob('o-plat-dolny-p', K['p-d'], 'pd', 3)
    li('o-szczelina-skosna', LineString(K['p-sk']).intersection(p), 'pd'); li('o-brzeg-dolny', p.exterior, 'pd')
    # --- podpisy: ujęcie śródpiersiowe (z lewej – przód, z prawej – tył)
    S_ = lambda i, q, p, n=None, w='sr', F=M: po(i, *F(q), 's', F(q), p, n, w)
    S_('o-plat-gorny-p', (4.8, 7.4), 1); S_('o-plat-srodkowy', (2.9, 17.4), 1); S_('o-plat-dolny-p', (8.4, 21.5), 1); S_('o-wycisk-sercowy', (4.7, 11.7), 1)
    G_ = lambda i, x, y, k, q, p, n=None: po(i, x, y, k, M(q), p, n, 'sr')
    G_('o-t-plucna-prawa', 40, 372, 'p', (9.3, 11.2), 1); G_('o-z-plucna-gorna', 40, 462, 'p', (8.6, 12.9), 1); G_('o-szczelina-pozioma', 40, 548, 'p', (1.4, 14.35), 1)
    G_('o-op-gorne-prawe', 660, 412, 'l', (11.7, 10.4), 1, 'oskrzele nadtętnicze'); G_('o-op-dolne-prawe', 660, 484, 'l', (11.75, 12.6), 1, 'oskrzele podtętnicze')
    G_('o-z-plucna-dolna', 660, 550, 'l', (10.95, 14.7), 1); G_('o-bruzda-przelyk', 660, 614, 'l', (13.25, 16.4), 1); G_('o-wiezadlo-plucne', 660, 680, 'l', (11.95, 18.6), 1)
    G_('o-szczelina-skosna', 614, 214, 'l', (14.6, 6.75), 1); G_('o-bruzda-znp', *M((11.5, 6.35)), 's', (11.2, 8.0), 1); G_('o-szczyt-pluca', 250, 34, 'p', (8.2, .9), 1); G_('o-bruzda-zgg', 118, 236, 'p', (7.55, 6.9), 1)
    G_('o-bruzda-tpp', 212, 96, 'p', (9.3, 1.7), 2); G_('o-bruzda-zrgp', 170, 164, 'p', (8.2, 4.1), 2); G_('o-wneka-pluca', 654, 342, 'l', (12.05, 10.0), 2); G_('o-krezka-pluca', 654, 306, 'l', (12.3, 9.85), 3)
    G_('o-wezly-oskrzelowo-plucne', 40, 636, 'p', (9.95, 13.35), 2); G_('o-brzeg-przedni', 40, 712, 'p', (.4, 17.6), 2); G_('o-brzeg-dolny', 40, 830, 'p', (2.4, 21.75), 2); G_('o-brzeg-tylny', 660, 742, 'l', (16.0, 19.0), 2)
    G_('o-wglebienie-zgd', *M((8.6, 17.4)), 'p', (9.9, 18.0), 2); S_('o-podstawa-pluca', (7.2, 22.4), 2); S_('o-czesc-kregowa', (14.7, 13.2), 3); S_('o-czesc-srodpiersiowa-pluca', (5.8, 9.4), 3); S_('o-korzen-pluca', (9.9, 13.0), 3)
    G_('o-gg-oskrzelowe-tylne', 654, 448, 'l', (11.95, 11.42), 3); G_('o-zz-oskrzelowe', 654, 518, 'l', (11.40, 13.82), 3)
    # --- podpisy: ujęcie żebrowe i podstawa
    S_('o-plat-gorny-p', (6.6, 6.2), 1, None, 'zb', B); S_('o-plat-srodkowy', (3.5, 16.8), 1, None, 'zb', B); S_('o-plat-dolny-p', (12.0, 18.6), 1, None, 'zb', B)
    E_ = lambda i, y, q, p, n=None: po(i, 984, y, 'l', B(q), p, n, 'zb')
    E_('o-powierzchnia-zebrowa', 76, (6.4, 3.4), 2); E_('o-powierzchnie-miedzyplatowe', 150, (10.4, 11.2), 2); E_('o-szczelina-pozioma', 222, (1.6, 14.3), 2); E_('o-szczelina-skosna', 318, (4.4, 20.1), 2)
    S_('o-plat-srodkowy', (4.0, 4.0), 1, None, 'pd', D); S_('o-plat-dolny-p', (5.0, 9.2), 1, None, 'pd', D); S_('o-podstawa-pluca', (5.0, 12.4), 2, 'powierzchnia przeponowa', 'pd', D); po('o-szczelina-skosna', 984, 836, 'l', D((8.1, 7.25)), 2, w='pd')
    T.przejscie('segmenty', 'o-segmenty', 880, 540, 'p', 'Segmenty'); T.przejscie('naczynia-pluc', 'o-t-plucna-prawa', 880, 590, 'p', 'Naczynia płuc')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
