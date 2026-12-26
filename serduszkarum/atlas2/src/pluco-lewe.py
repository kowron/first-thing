"""Płuco lewe: powierzchnia śródpiersiowa (główne ujęcie), żebrowa i podstawa. Bochenek t. IV s. 88–96, 105–107 (O4)."""
from _O4_wspolne import *
H = 1000; K = {}
U, X0, Y0 = 34.6, 66, 40            # ujęcie śródpiersiowe: przód po prawej
V, X1, Y1 = 14.1, 734, 40           # ujęcie żebrowe: przód po lewej
W, X2, Y2 = 15.2, 812, 730          # podstawa od dołu: przód u góry
M = lambda q: (X0+(16.2-q[0])*U, Y0+q[1]*U)
B = lambda q: (X1+q[0]*V, Y1+q[1]*V)
D = lambda q: (X2+q[0]*W, Y2+q[1]*W)
m_ = lambda pts: [M(p) for p in pts]; b_ = lambda pts: [B(p) for p in pts]; d_ = lambda pts: [D(p) for p in pts]

SK_G = [(15.2, 6.4), (14.0, 7.5), (12.8, 9.1), (12.0, 10.5)]
SK_D = [(10.0, 15.0), (9.0, 16.7), (7.6, 18.7), (6.3, 20.5), (5.2, 22.1), (4.5, 23.9)]
LUK = [(1.2, 22.45), (2.5, 21.85), (4.6, 21.0), (7.0, 20.65), (9.6, 21.0), (12.0, 22.3), (13.7, 23.8), (15.4, 24.6)]
WN = [(9.7, 9.65), (11.0, 9.55), (12.1, 10.2), (12.5, 11.7), (12.35, 13.3), (11.85, 14.6), (11.6, 15.8), (11.8, 17.6), (12.15, 19.6), (12.35, 21.4), (12.1, 21.5),
      (11.6, 19.7), (11.0, 17.7), (10.4, 15.9), (9.5, 14.7), (8.5, 14.0), (8.0, 13.0), (8.0, 11.6), (8.6, 10.4)]
ROWKI = {
 'aorta': ([(7.9, 9.3), (8.9, 8.35), (10.4, 7.75), (12.0, 7.95), (13.2, 9.1), (13.75, 10.9)], 1.95, .74),
 'zst': ([(13.75, 10.9), (13.9, 13.5), (13.85, 17), (13.5, 20.2), (13.1, 22.6)], 1.95, .55),
 'tpl': ([(11.1, 7.3), (11.0, 5.7), (10.6, 3.8), (9.9, 2.3), (8.9, 1.5)], 1.05, .34),
 'zrg': ([(8.75, 7.2), (8.8, 5.6), (8.45, 3.9), (7.85, 2.6)], 1.0, .22)}
SERCE = [(3.4, 11.3), (5.2, 10.2), (6.8, 10.7), (7.6, 12.2), (8.2, 14.6), (8.7, 16.9), (8.3, 19.0), (6.4, 20.0), (4.6, 20.3), (3.7, 19.0), (3.5, 16.3), (2.8, 13.6)]
POD = [(.9, .7), (2.5, .1), (4.6, 1.0), (6.4, 3.0), (7.4, 5.9), (7.6, 9), (7.0, 12.2), (5.4, 14.8), (3.2, 15.6), (1.3, 14.3), (.3, 11.7), (.2, 9.3), (.9, 7.8), (2.0, 6.5), (2.5, 4.9), (2.0, 3.1), (1.0, 1.8)]
SK_P = [(2.35, 5.3), (3.6, 4.6), (5.0, 3.7), (6.8, 3.3)]

def ksztalty():
    cal = ksztalt(m_(L.obrys)); K['m'] = cal
    K['wneka'] = ksztalt(m_(WN))
    luk = przedluz(krzywa(m_(LUK)), 40); cz = tnij(cal, luk); K['m-pod'] = czesc_z(cz, M((8, 23))); K['m-sr'] = czesc_z(cz, M((8, 8)))
    sg, sd = krzywa(m_(SK_G)), krzywa(m_(SK_D)); K['l-sg'], K['l-sd'] = sg, sd
    c = M((10.6, 12.5)); cz = tnij(cal, przedluz(sg, 30)[:-1]+[c]+przedluz(sd, 30)[1:])
    K['m-d'], K['m-g'] = czesc_z(cz, M((14.5, 16))), czesc_z(cz, M((7, 5)))
    cb = ksztalt(b_(L.obrys)); K['b'] = cb; sk = krzywa(b_(L.skosna_b)); K['b-sk'] = sk; K['b-r'] = soczewka(sk, .14, .76, .62*V)
    cz = tnij(cb, przedluz(sk)); K['b-d'], K['b-g'] = czesc_z(cz, B((13, 18))), czesc_z(cz, B((7, 7)))
    p = ksztalt(d_(POD)); K['p'] = p; sp = krzywa(d_(SK_P)); K['p-sk'] = sp
    cz = tnij(p, przedluz(sp)); K['p-j'], K['p-d'] = czesc_z(cz, D((2.5, 1.5))), czesc_z(cz, D((4, 11)))

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv)
    ksztalty()
    if P.sucho: wneka(P); return
    cal = K['m']; P.cien(cal, 9, 14, 15, .26)
    row = [(m_(q), sz*U, gl*U) for q, sz, gl in ROWKI.values()]
    mis = [(ksztalt(m_(SERCE)), 1.15*U, 1.55*U), (K['wneka'].buffer(10), .3*U, .30*U)]
    wal = [(ksztalt(m_([(13.4, 3), (15.4, 8), (15.8, 14), (15.6, 20), (14.6, 24), (15.0, 18), (15.0, 12), (14.6, 7)])), 16, 7)]
    for kl, pal in (('m-d', PLUCO2), ('m-g', PLUCO)):
        tkanka(P, K[kl].intersection(K['m-sr']), pal, r=58, calosc=cal, rb=9, rowki=row, misy=mis, walki=wal, zrazik=31, wyp=.95, seed=13)
    for kl, pal in (('m-d', PLUCO2), ('m-g', PLUCO)):
        tkanka(P, K[kl].intersection(K['m-pod']), pal, r=24, calosc=K['m-pod'], rb=8, zrazik=34, wyp=.8, siatka_op=.40, seed=14, misy=[(affinity.translate(K['m-pod'], 0, 10), 24, 14)],
               ciemno=[(pas(krzywa(m_(LUK)), [9]*len(krzywa(m_(LUK)))), 12, .34)])
    for l in ('l-sg', 'l-sd'): szczelina(P, K[l], 3.6, cal)
    P.kreska(list(LineString(krzywa(m_(LUK))).intersection(cal).coords), '#6b3a3e', 2.2, .55, False)
    wneka(P)
    cb = K['b']; P.cien(cb, 6, 9, 10, .25); zeb = zebra_odcisk(B, .4, 16, 3.4, 7, 3.0, 3.2, 26, 2.6)
    for kl, pal in (('b-d', PLUCO2), ('b-g', PLUCO)):
        tkanka(P, K[kl], pal, r=52, calosc=cb, rb=6, rowki=zeb, zrazik=16, wyp=1.05, siatka_op=.30, drobna=.10, seed=15)
    szczelina(P, K['b-sk'], 2.4, cb); e, d_, g_, dn = K['b-r']; rozchylona(P, e, g_, d_, dn, None)
    p = K['p']; P.cien(p, 6, 9, 9, .24)
    for kl, pal in (('p-d', PLUCO2), ('p-j', PLUCO)):
        tkanka(P, K[kl], pal, r=12, calosc=p, rb=5, misy=[(p.buffer(-20), 13, 15)], zrazik=17, siatka_op=.38, seed=16)
    szczelina(P, K['p-sk'], 2.6, p)
    P.zapisz('pluco-lewe')

def wneka(P):
    wn = K['wneka']; u = U
    P.bryla(wn.buffer(7), OPLUCNA, r=5, wyp=1.1, kontur=1.1, cien=(3, 5, 5, .36))
    P.bryla(wn, ('#a98a72', '#e6d2ba', '#faeedd', '#7f6450'), r=10, wyp=-.55, kontur=1.0, konturop=.9, faktura=.35, ziarno=5)
    P.dolek(wn, .32, 8)
    P.kreska(m_([(10.9, 16.0), (11.35, 17.9), (11.8, 19.8), (12.1, 21.2)]), '#8b6d5c', 2.4, .55)
    K['w-o'] = oskrzele_przekroj(P, *M((11.2, 12.7)), .84*u, 1.08*u, -9, 10)
    K['w-t'] = rura_przekroj(P, *M((10.35, 10.62)), .98*u, .80*u, 6, T_PL, 3.4)
    K['w-zg'] = rura_przekroj(P, *M((8.98, 12.0)), .54*u, .98*u, 20, Z_PL, 3.0, '#5a1a20')
    K['w-zd'] = rura_przekroj(P, *M((10.85, 14.75)), .60*u, .70*u, 10, Z_PL, 3.0, '#5a1a20')
    K['w-n'] = [wezel(P, *M(q), r, kt) for q, r, kt in (((9.95, 13.35), 9, -30), ((9.98, 11.85), 6.5, 70), ((9.3, 13.75), 6.5, 25), ((11.75, 10.75), 6.5, 40))]
    for q, r, pal in (((12.12, 12.15), 3.6, 'a'), ((12.12, 13.0), 3.6, 'a'), ((11.95, 13.75), 3.0, 'v')):
        x, y = M(q); P.bryla(Point(x, y).buffer(r), ('#7d1d22', '#c8383c', '#f0a08f', '#5d1418') if pal == 'a' else ('#3b4c78', '#7f92bd', '#d3dcf0', '#2f3c60'), r=r*.8, kontur=.8)
        P.plama(Point(x, y).buffer(r*.42), '#2a0c10' if pal == 'a' else '#1c2540', .9); K.setdefault('w-o'+pal, []).append(Point(x, y).buffer(r+1.5))

def naczynia():
    T = Tablica('pluco-lewe', 'Płuco lewe', H, 'pluca', 'pulmo sinister', 'powierzchnie, płaty, wnęka', uklad='o')
    T.widok('sr', 'Strona śródpiersiowa', 0, 0, 735, H, 'od strony przyśrodkowej; przód po prawej', (330, 962, 's'))
    T.widok('zb', 'Strona żebrowa', 735, 10, 265, 440, 'z boku; przód po lewej', (966, 432, 'p'))
    T.widok('pd', 'Podstawa', 735, 700, 265, 295, 'od dołu; przód u góry', (966, 676, 'p'))
    ob, li, po = T.obszar, T.linia, T.podpis; pp = lambda q, sz: pas(krzywa(m_(q)), [sz*U/2]*len(krzywa(m_(q)))).intersection(K['m-sr'])
    cal, sr, pod, wn = K['m'], K['m-sr'], K['m-pod'], K['wneka']
    ob('o-pluco-lewe', cal, 'sr', 0); ob('o-powierzchnia-srodpiersiowa', sr, 'sr', 1, pod=wn); ob('o-podstawa-pluca', pod, 'sr', 2)
    tylna = Polygon(m_([(12.35, 10), (12.6, 12), (12.2, 14.5), (11.9, 17), (12.3, 21.2), (12.9, 26), (20, 26), (20, 0), (12.2, 0), (12.2, 8)]))
    ob('o-czesc-kregowa', sr.intersection(tylna), 'sr', 2, pod=wn); ob('o-czesc-srodpiersiowa-pluca', sr.difference(tylna), 'sr', 2, pod=wn)
    for i, k in (('o-plat-gorny-l', 'm-g'), ('o-plat-dolny-l', 'm-d')): ob(i, K[k], 'sr', 3, pod=wn)
    jez = K['m-g'].intersection(Polygon(m_([(9.4, 16.1), (5.5, 16.6), (-1, 16.4), (-1, 27), (9.4, 27)]))); ob('o-jezyczek', jez, 'sr', 4)
    ob('o-szczyt-pluca', cal.intersection(box(0, 0, 1000, M((0, 2.7))[1])), 'sr', 4)
    ob('o-wycisk-sercowy', ksztalt(m_(SERCE)).buffer(.45*U).intersection(sr), 'sr', 4, pod=wn)
    for i, k in (('o-bruzda-luk-aorty', 'aorta'), ('o-bruzda-aorty-zstepujacej', 'zst'), ('o-bruzda-tpl', 'tpl'), ('o-bruzda-zrgl', 'zrg')): ob(i, pp(ROWKI[k][0], ROWKI[k][1]), 'sr', 5, pod=wn)
    ogon = Polygon(m_([(9.2, 15.55), (13, 15.55), (13.5, 23), (10, 23)])); kol = wn.buffer(8)
    ob('o-krezka-pluca', [kol.difference(wn.buffer(-2)), kol.intersection(ogon)], 'sr', 6); ob('o-wiezadlo-plucne', kol.intersection(ogon), 'sr', 7)
    ob('o-wneka-pluca', wn.difference(ogon), 'sr', 6)
    ob('o-korzen-pluca', [K[k] for k in ('w-o', 'w-t', 'w-zg', 'w-zd')]+K['w-n'], 'sr', 7)
    for i, k in (('o-oskrzele-glowne-lewe', 'w-o'), ('o-t-plucna-lewa', 'w-t'), ('o-z-plucna-gorna', 'w-zg'), ('o-z-plucna-dolna', 'w-zd')): ob(i, K[k], 'sr', 8)
    ob('o-wezly-oskrzelowo-plucne', K['w-n'], 'sr', 9, r=2); ob('o-gg-oskrzelowe-tylne', K['w-oa'], 'sr', 9, r=1); ob('o-zz-oskrzelowe', K['w-ov'], 'sr', 9, r=1)
    calw = cal.difference(wn.buffer(9)); li('o-szczelina-skosna', LineString(K['l-sg']).intersection(calw), 'sr'); li('o-szczelina-skosna', LineString(K['l-sd']).intersection(calw), 'sr')
    A_, C_ = M((1.3, 22.7)), M((15.2, 24.8))
    li('o-brzeg-przedni', obrys_od(cal, M((6.6, .9)), A_, M((2, 12))), 'sr'); li('o-brzeg-tylny', obrys_od(cal, M((11.6, .8)), C_, M((16, 14))), 'sr'); li('o-wciecie-sercowe', obrys_od(cal, M((1.5, 14.4)), M((1.15, 21.3)), M((2.8, 17.5))), 'sr', 7)
    li('o-brzeg-dolny', obrys_od(cal, A_, C_, M((8, 24.4))), 'sr'); li('o-brzeg-dolny', LineString(krzywa(m_(LUK))).intersection(cal), 'sr')
    cb = K['b']; ob('o-pluco-lewe', cb, 'zb', 0); ob('o-powierzchnia-zebrowa', cb, 'zb', 1)
    for i, k in (('o-plat-gorny-l', 'b-g'), ('o-plat-dolny-l', 'b-d')): ob(i, K[k], 'zb', 3)
    ob('o-jezyczek', K['b-g'].intersection(box(0, B((0, 16.4))[1], 1000, 1000)), 'zb', 4); ob('o-szczyt-pluca', cb.intersection(box(0, 0, 1000, B((0, 2.7))[1])), 'zb', 4)
    ob('o-powierzchnie-miedzyplatowe', K['b-r'][0], 'zb', 7); li('o-szczelina-skosna', LineString(K['b-sk']).intersection(cb), 'zb')
    A_, C_ = B((1.3, 22.7)), B((15.2, 24.8))
    li('o-brzeg-przedni', obrys_od(cb, B((6.6, .9)), A_, B((2, 12))), 'zb'); li('o-brzeg-tylny', obrys_od(cb, B((11.6, .8)), C_, B((16, 14))), 'zb'); li('o-brzeg-dolny', obrys_od(cb, A_, C_, B((8, 24.4))), 'zb'); li('o-wciecie-sercowe', obrys_od(cb, B((1.5, 14.4)), B((1.15, 21.3)), B((2.8, 17.5))), 'zb', 7)
    p = K['p']; ob('o-pluco-lewe', p, 'pd', 0); ob('o-podstawa-pluca', p, 'pd', 1); ob('o-plat-gorny-l', K['p-j'], 'pd', 2); ob('o-jezyczek', K['p-j'], 'pd', 3); ob('o-plat-dolny-l', K['p-d'], 'pd', 3)
    li('o-szczelina-skosna', LineString(K['p-sk']).intersection(p), 'pd'); li('o-brzeg-dolny', p.exterior, 'pd')
    # --- podpisy: z prawej – przód, z lewej – tył
    S_ = lambda i, q, p, n=None, w='sr', F=M: po(i, *F(q), 's', F(q), p, n, w)
    G_ = lambda i, x, y, k, q, p, n=None: po(i, x, y, k, M(q), p, n, 'sr')
    S_('o-plat-gorny-l', (4.6, 7.0), 1); S_('o-plat-dolny-l', (9.6, 22.9), 1); S_('o-wycisk-sercowy', (5.7, 13.6), 1); S_('o-jezyczek', (4.2, 19.6), 1)
    G_('o-t-plucna-lewa', 32, 372, 'p', (10.9, 10.7), 1); G_('o-oskrzele-glowne-lewe', 32, 448, 'p', (11.5, 12.6), 1, 'oskrzele'); G_('o-z-plucna-dolna', 32, 540, 'p', (11.1, 14.8), 1); G_('o-wiezadlo-plucne', 32, 690, 'p', (11.75, 18.6), 1)
    G_('o-bruzda-aorty-zstepujacej', 32, 616, 'p', (13.9, 16.6), 1); G_('o-szczelina-skosna', 40, 262, 'p', (14.5, 7.0), 1); G_('o-bruzda-luk-aorty', 60, 180, 'p', (12.0, 8.0), 1)
    G_('o-z-plucna-gorna', 660, 436, 'l', (8.8, 11.9), 1); G_('o-wciecie-sercowe', 648, 640, 'l', (2.75, 17.5), 1); G_('o-szczyt-pluca', 200, 34, 'p', (9.6, .8), 1)
    G_('o-bruzda-tpl', 104, 104, 'p', (10.75, 4.4), 1); G_('o-bruzda-zrgl', 520, 120, 'l', (8.5, 4.1), 2); G_('o-wneka-pluca', 648, 372, 'l', (8.45, 10.75), 2); G_('o-krezka-pluca', 648, 320, 'l', (9.2, 9.8), 3)
    G_('o-wezly-oskrzelowo-plucne', 660, 510, 'l', (9.9, 13.35), 2); G_('o-brzeg-przedni', 600, 214, 'l', (2.9, 6.8), 1); G_('o-brzeg-dolny', 648, 840, 'l', (3.4, 23.4), 2); G_('o-brzeg-tylny', 32, 770, 'p', (15.85, 20.4), 2)
    S_('o-podstawa-pluca', (8.4, 24.0), 2); S_('o-czesc-kregowa', (14.8, 12.4), 3); S_('o-czesc-srodpiersiowa-pluca', (6.0, 9.2), 3); S_('o-korzen-pluca', (9.6, 13.2), 3)
    G_('o-gg-oskrzelowe-tylne', 32, 410, 'p', (12.12, 12.15), 3); G_('o-zz-oskrzelowe', 32, 492, 'p', (11.95, 13.75), 3)
    S_('o-plat-gorny-l', (6.4, 6.4), 1, None, 'zb', B); S_('o-plat-dolny-l', (12.2, 18.6), 1, None, 'zb', B); S_('o-jezyczek', (4.4, 19.4), 1, None, 'zb', B)
    E_ = lambda i, y, q, p, n=None: po(i, 984, y, 'l', B(q), p, n, 'zb')
    E_('o-powierzchnia-zebrowa', 76, (8.6, 3.4), 2); E_('o-szczelina-skosna', 124, (14.0, 7.2), 2); E_('o-powierzchnie-miedzyplatowe', 230, (9.7, 13.0), 2); po('o-wciecie-sercowe', 742, 306, 'p', B((2.75, 17.5)), 2, w='zb')
    S_('o-jezyczek', (3.9, 2.2), 1, None, 'pd', D); S_('o-plat-dolny-l', (4.2, 9.2), 1, None, 'pd', D); S_('o-podstawa-pluca', (4.2, 12.4), 2, 'powierzchnia przeponowa', 'pd', D); po('o-szczelina-skosna', 984, 800, 'l', D((6.0, 3.45)), 2, w='pd')
    T.przejscie('segmenty', 'o-segmenty', 880, 540, 'p', 'Segmenty'); T.przejscie('naczynia-pluc', 'o-t-plucna-lewa', 880, 590, 'p', 'Naczynia płuc')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
