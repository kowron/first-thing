# Tętnice dwunastnicy i głowy trzustki: łuk przedni i tylny (T01). python3 dwunastnica-tetnice.py [bryla]
from _T01_wspolne import *
NAP = 'bryla' not in sys.argv
S = Ryc2('dwunastnica-tetnice', 640, 'Tętnice dwunastnicy i głowy trzustki: łuk przedni w widoku od przodu i łuk tylny w widoku od tyłu')
UA = Uk(1.0, 18, 17)
UB = UkM(1.0, 362, 272)
P2, L2 = (.0075 / .001167, .0333 / .001167), None

# ---------------- wspólny przebieg naczyń (układ wzorcowy, prawa strona ciała = mniejszy x)
HEP = [(262, 60), (240, 65), (216, 68), (193, 66), (174, 60), (160, 57)]
WLA = [(160, 57), (157, 49), (157, 40), (159, 31)]
GDA = [(160, 57), (157, 66), (153, 84), (150.5, 103), (150, 121)]
TYL = [(156.5, 72), (148, 81), (137, 91), (127, 101), (121.5, 113), (121.5, 126), (128, 138), (138, 148), (149, 156)]          # górna tylna
TYLd = [(184, 157), (175, 163), (162, 162.5), (149, 156)]                                                                      # gałąź tylna dolnej
PRZ = [(150, 121), (138, 120), (125, 121.5), (115, 129), (111, 143), (111, 159), (113.5, 173)]                                 # górna przednia
PRZd = [(184, 157), (181, 169), (174, 181), (162, 190.5), (147, 195), (131, 192), (121, 185), (116, 176)]                      # gałąź przednia dolnej
SIEC = [(150, 121), (159, 126.5), (172, 128), (185, 126), (198, 127)]
PRZd = [(184, 157), (183, 167), (177, 179), (165, 189), (149, 194.5), (131, 192), (120, 185), (113.5, 173)]                    # gałąź przednia dolnej
DOL = [(214, 151), (205, 152.5), (194, 154.5), (184, 157)]
TK = [(212, 90), (214, 118), (214.5, 150), (214, 185), (212.5, 220), (212, 247)]
VK = [(195, 120), (194.5, 140), (194, 160), (192.5, 190), (191, 222), (190, 247)]
ZOL = [(143, 24), (141.5, 50), (140, 70), (138.5, 88), (137, 104), (135.5, 118), (131.5, 131), (124, 142), (115, 148.5)]
CIECIE = Polygon([(0, 0), (247, 0), (244, 70), (238, 84), (235, 100), (234.5, 118), (237, 134), (241, 160), (260, 260), (0, 260)])


def przekroj_trzustki(u, nm):
    pc = u.L([(243.5, 81), (239, 87), (236, 98), (235, 110), (235.5, 122), (237, 131), (240.5, 137.5), (245, 134), (248.5, 123), (250, 109), (249.5, 96), (247.5, 85.5)])
    d = smooth(pc, True)
    S.path(d, fill='bg')
    S.path(d, fill='soft3', stroke='cc', sw=1.6)
    S.path(d, fill='yel', fop=.2)
    S.path(K.zraz_d(K.zraziki_gruczolu(Polygon(cr_pts(pc, 6, True)).buffer(-1.5), lambda x, y, r: 6, 3, .4, 1), 4.6), fill='soft3')
    S.circle(*u(243, 108), 2.3, fill='bg', stroke='cc', sw=1.1)


def ton(u, nm):
    """bliższa połowa ciepła, dalsza zielona, miękka granica w połowie części zstępującej"""
    a, b = u(93, 130), u(93 + P2[0], 130 + P2[1])
    return (S.lingrad(nm + 'f', *a, *b, [(0, 'soft', 1), (1, 'soft2', 1)], 'userSpaceOnUse'), S.lingrad(nm + 't', *a, *b, [(0, 'musc', 1), (1, 'oth', 1)], 'userSpaceOnUse'))


def wspolne(u):
    pg = u.pg(K.trzustka_pg().intersection(CIECIE).buffer(-1).buffer(1))
    ff, tt = ton(u, 'd')
    return pg, ff, tt, (lambda q: 'musc' if q < .42 else 'oth')


def poza(u, name, g):
    """przycięcie do wszystkiego poza wielokątem g"""
    S.defs.append('<clipPath id="%s"><path clip-rule="evenodd" d="M0 0H380V%sH0Z%s"/></clipPath>' % (S.id(name), f(S.h), geom_g(g, 5)))
    return 'clip-path="url(#%s)"' % S.id(name)


def z_przodu(u):
    S.pref = 'a'
    L = u.L
    pg, ff, tt, kp = wspolne(u)
    # wątrobowa wspólna, początek właściwej i żołądkowo-dwunastniczej (dalej za opuszką)
    P.drzewo(S, [(L(HEP), 6.8, 6.2), (L(WLA), 5.2, 4.8), (L(GDA[:4]), 5, 4.6)], 'art', gesto=8, bez_konca=(0, 1, 2))
    kikut(S, *u(159, 31), 3.2, kat=8)
    kikut(S, *u(262, 60), 4, kat=80)
    gk = K.gruczol(S, 'tr', pg, seed=5, k=1, kontur=1.9, r=(7.6, 12), platy=(20, 34), co=1.3)
    przekroj_trzustki(u, 'pc')
    dwunastnica2(S, u, ff, tt, .42, kolor_p=kp)
    # za głową trzustki: łuk tylny
    przeswit(S, L(GDA), 5, 4.6, op=.5, kop=.8)
    przeswit(S, L(TYL), 3.4, 2.8, op=.42, kop=.6, sw=1, dash='2.8 2.4')
    przeswit(S, L(TYLd), 3, 2.8, op=.42, kop=.6, sw=1, dash='2.8 2.4')
    # zespolenie i łuk przedni
    poswiata(S, *u(112.5, 172), 15)
    galazki_luku(S, L(PRZ), (.2, .97), 7, (15, 14), 1.4)
    galazki_luku(S, L(PRZd), (.3, .93), 7, (15, 13), 1.4, faza=1)
    P.drzewo(S, [(L(GDA[-1:] + [(150, 119)])[::-1], 4.8, 4.8), (L(PRZ), 3.6, 3), (L(SIEC), 4.6, 4.3), (L(PRZd), 3.3, 3), (L(DOL), 4, 3.8)], 'art', gesto=6, bez_konca=(0,))
    kikut(S, *u(198.6, 127), 2.8, kat=82, sw=1)
    # naczynia krezkowe górne: spod szyjki, przed częścią dolną dwunastnicy
    S.add('<g %s>' % poza(u, 'ps', gk.intersection(Polygon(u.L([(180, 60), (247, 60), (247, 150), (186, 150), (180, 147)])))))
    S.add('<g style="opacity:.6">')
    K.rurka(S, L(VK), 11.5, 11, 'mix')
    kikut(S, *u(190, 247), 5.6, 'mix')
    S.eg()
    dc, _, _ = tube(cr_pts(L(TK), 6), 9, 9)
    S.path(dc, fill='cc', fop=.13, attrs='transform="translate(3 2.6)"')
    K.rurka(S, L(TK), 9, 8.6, 'art')
    S.eg()
    kikut(S, *u(212, 247), 4.6)
    P.drzewo(S, [(L([(213, 151), (206, 152.3), (201, 153.2)]), 4, 4)], 'art', gesto=6, bez_konca=(0,))


def z_tylu(u):
    S.pref = 'b'
    L = u.L
    pg, ff, tt, kp = wspolne(u)
    P.rurka(S, L(PRZd[:4]), 3.3, 3)
    G = dwunastnica2(S, u, ff, tt, .42, kolor_p=kp)
    P.drzewo(S, [(L(HEP), 6.8, 6.2), (L(WLA), 5.2, 4.8), (L(GDA), 5, 4.6), (L(TYL[:4]), 3.6, 3.4)], 'art', gesto=8, bez_konca=(0, 1, 2))
    kikut(S, *u(159, 31), 3.2, kat=-8)
    kikut(S, *u(262, 60), 4, kat=-80)
    gk = K.gruczol(S, 'tr', pg, seed=11, k=1, kontur=1.9, r=(7.6, 12), platy=(20, 34), co=1.3)
    przekroj_trzustki(u, 'pc')
    # tętnica krezkowa górna: za szyjką trzustki, potem przed dwunastnicą
    przeswit(S, L(TK[3:]), 8.6, 8.6, op=.3, kop=.5)
    S.add('<g %s>' % poza(u, 'pd', G['poly']))
    K.rurka(S, L(TK), 9, 8.6, 'art')
    S.eg()
    kikut(S, *u(212, 247), 4.6)
    S.ellipse(*u(212, 90), 6, 5, fill='art', stroke='cc', sw=1.4)
    S.ellipse(*u(212, 90), 3.4, 2.7, fill='cc', fop=.5)
    poswiata(S, *u(148, 156), 15)
    galazki_luku(S, L(TYL), (.42, .95), 6, (13, 12), 1.4)
    galazki_luku(S, L(TYLd), (.2, .75), 3, (13, 12), 1.4, faza=1)
    P.drzewo(S, [(L(DOL), 4, 3.8), (L(TYL), 3.6, 3), (L(TYLd), 3.2, 3)], 'art', gesto=6)
    # przewód żółciowy: tętnica najpierw pod nim, potem na nim
    przeswit(S, L([(124, 142), (115, 148.5), (106, 154)]), 6.4, 5.6, 'grn', op=.45, kop=.7)
    K.rurka(S, L(ZOL), 7, 6.4, 'grn')
    kikut(S, *u(143, 24), 3.9, 'grn')
    c = cr_pts(L(TYL), 12)
    S.path(''.join(smooth([q for q in offset_poly(c, o) if u(142.4, 0)[0] <= q[0] <= u(134, 0)[0] and q[1] < u(0, 104)[1]]) for o in (-1.7, 1.7)), stroke='cc', sw=1, dash='2 1.8', sop=.8, cap='butt')
    n = next(i for i, q in enumerate(c) if q[1] > u(0, 121)[1])
    P.drzewo(S, [(c[n:], 3.25, 3)], 'art', gesto=1, bez_konca=(0,))


z_przodu(UA)
z_tylu(UB)
if NAP:
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T01_dwun_napisy.py'), encoding='utf-8').read())
zapisz(S)
