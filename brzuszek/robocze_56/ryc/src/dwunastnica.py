from _P5_wspolne import *
K, DX, DY = 1.14, 3, 22
S = Ryc('dwunastnica', 446, 'Dwunastnica od przodu: podkowa obejmująca głowę trzustki, dwie brodawki w otwartej części zstępującej')
S.k = K
t = lambda x, y: (x * K + DX, y * K + DY)
tt = lambda L: [t(*p) for p in L]
kregi(S, K, DX, DY, .62, od=0, do=5)

# lewa odnoga przepony (tło)
g = S.lingrad('odn', 0, t(0, 4)[1], 0, t(0, 150)[1], [(0, 'musc', 0), (.25, 'musc', .5), (.8, 'musc', .45), (1, 'musc', .1)], 'userSpaceOnUse')
od = smooth(tt([(200, 4), (201, 30), (201.5, 56), (202, 90), (203, 130), (205, 152), (216, 152), (219, 128), (219.5, 90), (218.5, 56), (217, 30), (215, 4)]), True)
S.path(od, fill='bg', fop=.8)
S.path(od, fill=g)
for x in (203.5, 207, 211, 214.6):
    S.path(smooth(tt([(x - .4, 10), (x + .6, 40), (x + 1.4, 74)])), stroke='musc', sw=1, sop=.55)

ZOL = zolc_przewod()
rurka(S, tt(ZOL[:5]), 7.4, 7.4, 'grn')

# trzustka (trzon odcięty)
pg = trzustka_pg()
ciecie = Polygon([(0, 0), (238, 0), (232, 78), (226, 104), (229, 128), (224, 160), (260, 260), (0, 260)])
pgT = affinity.affine_transform(pg.intersection(ciecie).buffer(-1).buffer(1), [K, 0, 0, K, DX, DY])
gk = rys_gruczol(S, 'tr', pgT, lambda x, y, r: r.uniform(5.8, 10) * K, seed=5)
pc = tt([(236.5, 82), (231, 92), (226.6, 104), (226.5, 116), (229, 128), (226.5, 139.4), (233, 137.4), (238.5, 128), (241, 112), (241, 96), (239.6, 86)])
dpc = smooth(pc, True)
S.path(dpc, fill='bg')
S.path(dpc, fill='soft3', stroke='cc', sw=1.5)
S.path(dpc, fill='yel', fop=.16)
ppc = Polygon(cr_pts(pc, 6, True))
S.path(zraz_d(zraziki_gruczolu(ppc.buffer(-1.6), lambda x, y, r: 5.4 * K, 3, .35, 1)), fill='soft3', stroke='yel', sw=.6, sop=.5)

# przewody w głowie trzustki
def przewod(P_, w0, w1):
    return rurka(S, tt(P_), w0, w1, 'bg', obrys=1.5, sw=0, cien=False)
S.g('style="opacity:.5"')
rurka(S, tt(ZOL[4:]), 7.4, 6.4, 'grn', obrys=0)
S.eg()
_, l, r_ = tube(cr_pts(tt(ZOL[4:]), 10), 8, 7.4)
S.path(gladka(l, 9, False) + gladka(r_, 9, False), stroke='cc', sw=1.2, dash='3 3', sop=.8, cap='butt')
gl = [(233.4, 107)] + [p for p in PRZ_GL if p[0] < 228]
przewod(PRZ_DOD, 2.3, 2.5)
przewod(gl, 4.2, 5.2)
S.circle(*t(233.8, 107), 3.2, fill='bg', stroke='cc', sw=1.3)

# dwunastnica z początkiem jelita czczego
os_ = tt(OS_DW + OS_CZ[1:])
wd = szer_dw(K)
tot_dw = arclen(cr_pts(tt(OS_DW), 12))[-1]
G = cewa(S, 'dw', os_, lambda s, u: wd(s, min(1, s / tot_dw)) if s < tot_dw else (36 - 1.5 * math.sin((s - tot_dw) / 9)) * K)
# cienkie zmarszczki przewężeń, pierścień odźwiernika
def poprz(s, k0=-.5, k1=.5, wyg=3):
    i = min(range(len(G['S'])), key=lambda j: abs(G['S'][j] - s))
    p, n, w = G['pts'][i], G['N'][i], G['W'][i]
    a, b = (p[0] + n[0] * w * k0, p[1] + n[1] * w * k0), (p[0] + n[0] * w * k1, p[1] + n[1] * w * k1)
    m = ((a[0] + b[0]) / 2 + n[1] * wyg, (a[1] + b[1]) / 2 - n[0] * wyg)
    return smooth([a, m, b])
for u, k0, k1 in ((.62, -.48, -.12), (.68, .1, .48), (.74, -.48, -.1), (.84, .05, .47), (.45, .15, .47)):
    S.path(poprz(u * tot_dw, k0, k1, 1.2), stroke='cc', sw=1.1, sop=.3)
S.path(poprz(.027 * tot_dw, -.49, .49, -4), stroke='cc', sw=1.3, sop=.7)
S.path(poprz(.02 * tot_dw, -.46, .46, -4), stroke='bg', sw=1.4, sop=.6)
# otwarte końce
p0, p1 = G['L'][0], G['R'][0]
rog(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, 5.4 * K, math.dist(p0, p1) / 2, math.degrees(math.atan2(p1[1] - p0[1], p1[0] - p0[0])) - 90, sc=.55)
p0, p1 = G['L'][-1], G['R'][-1]
rog(S, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, math.dist(p0, p1) / 2, 6.2 * K, math.degrees(math.atan2(p0[1] - p1[1], p0[0] - p1[0])), sc=.7)
okno_dwunastnicy(S, G, K, DX, DY)

# mięsień wieszadłowy – mały płaski trójkąt; środek schowany za trzustką, wiązki wchodzą w mięśniówkę zgięcia
MW = [(208.5, 57), (213.5, 58), (224, 84), (237, 114), (256, 131.5), (247, 137), (237.5, 144), (229, 152), (222, 122), (214, 90)]
pm = Polygon(cr_pts(tt(MW), 10, True)).buffer(0)
wid = pm.difference(gk.union(ppc).buffer(.4))
dm = geom_d(wid)
S.path(dm, fill='cc', fop=.12, attrs='transform="translate(1.8 2.2)"')
S.path(dm, fill='bg')
S.path(dm, fill='musc', fop=.92, stroke='cc', sw=1.4)
S.w = S.clip('mw', dm)
S.add('<g %s>' % S.w)
for a, b, o in (((209.6, 58), (231.5, 150), .5), ((210.4, 58), (236.5, 145), .5), ((211.4, 58), (241.6, 140.5), .5), ((212.4, 58), (248, 136), .5)):
    m = ((a[0] + b[0]) / 2 - 1, (a[1] + b[1]) / 2 + 1)
    S.path(smooth(tt([a, m, b])), stroke='cc', sw=.9, sop=.4)
    S.path(smooth(tt([(a[0] + 1.2, a[1]), (m[0] + 1.6, m[1]), (b[0] + 2, b[1])])), stroke='bg', sw=.8, sop=.45)
S.eg()
for a, b in (((229.5, 151.5), (226, 163)), ((234, 147), (234, 161)), ((238.5, 143), (243, 156)), ((243.5, 139.5), (252, 150)), ((249, 136), (261, 143))):
    S.path(smooth(tt([a, ((a[0] + b[0]) / 2 + 1.4, (a[1] + b[1]) / 2 - .5), b])), stroke='musc', sw=1.5, sop=.75)

# naczynia krezkowe górne: spod trzustki, przed częścią dolną
brz = cr_pts(tt(BRZEG_SZYJKI), 8)
maska = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in brz) + 'L0 %s L0 %s L380 %s L380 %s Z' % (f(brz[-1][1]), S.h, S.h, f(brz[0][1]))
S.add('<g %s>' % S.clip('nk', maska))
VK = [(185, 138), (184.5, 160), (182.5, 190), (180, 222), (179, 252)]
TK = [(200, 138), (200.5, 160), (200, 190), (199, 222), (200, 252)]
for P_, w in ((VK, 11.5), (TK, 8.6)):
    d, _, _ = tube(cr_pts(tt(P_), 10), w * K, w * K)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(3 2.6)"')
rurka(S, tt(VK), 11.5 * K, 11 * K, 'mix')
rurka(S, tt(TK), 8.6 * K, 8.2 * K, 'art')
S.path(smooth(tt(BRZEG_SZYJKI)), stroke='cc', sw=9, sop=.16)
S.path(smooth(tt(BRZEG_SZYJKI)), stroke='cc', sw=4.5, sop=.18)
S.eg()
for (x, y), w, c in ((t(179, 252), 11 * K, 'mix'), (t(200, 252), 8.2 * K, 'art')):
    S.ellipse(x, y, w / 2 + .4, w * .22, fill=c, stroke='cc', sw=1.2)
    S.ellipse(x, y, w / 2 * .6, w * .11, fill='cc', fop=.45)

# numery części
for n, x, y in ((1, 131, 87.5), (2, 97, 194), (3, 146, 219), (4, 221, 199)):
    nr(S, *t(x, y), n)
if 'bryla' not in sys.argv:
    # poziomy kręgów
    for i, nm in enumerate(('L1', 'L2', 'L3')):
        y = 79 + 56 * i
        xx = 374
        S.path('M%s %sL%s %s' % (f(xx - 3), f(t(0, y + 1)[1]), f(xx - 3), f(t(0, y + 46)[1])), stroke='bone', sw=5)
        S.text(xx - 8, t(0, y + 23.5)[1] + 4, nm, 11.5, 500, 'end', op=.75)
    S.label(10, 20, ['przewód żółciowy', 'wspólny'])
    S.leader([(szer('wspólny') + 14, 31), t(137, 43)])
    S.label(10, 96, ['zgięcie', 'górne'])
    S.leader([(szer('zgięcie') + 14, 92), t(97, 96)])
    S.label(10, 138, ['brodawka', 'mniejsza'])
    S.leader([(szer('mniejsza') + 14, 149), t(106.4, 118.4)])
    S.label(10, 176, ['fałd', 'podłużny'])
    S.leader([(szer('podłużny') + 14, 187), t(102.6, 136)])
    S.label(10, 212, ['brodawka', 'większa'], ['10–12 cm', 'od odźwier-', 'nika'])
    S.leader([(szer('większa') + 14, 223), t(100.4, 156)])
    S.label(10, 288, ['zgięcie', 'dolne'])
    S.leader([(szer('zgięcie') + 14, 284), t(106, 212)])
    S.label(221, 18, ['przewód', 'trzustkowy', 'dodatkowy'], anchor='end')
    S.leader([(205, 53), t(176.6, 126.4)])
    S.label(192, 76, 'odźwiernik', anchor='end')
    S.leader([(178, 81), t(163.4, 84)])
    S.text(258, 24, ['lewa odnoga', 'przepony'], 11.5, 500, op=.8)
    S.leader([(255, 30), t(209, 24)], op=.6)
    S.label(268, 62, ['mięsień', 'wieszadłowy', 'dwunastnicy'])
    S.leader([(265, 72), t(212.4, 66)])
    S.label(290, 122, ['przewód', 'trzustkowy'])
    S.leader([(287, 130), t(233.8, 107)])
    S.label(290, 160, ['zgięcie', 'dwunastni-', 'czo-jelitowe'])
    S.leader([(299, 189), t(256, 142)])
    S.label(340, 262, ['jelito', 'czcze'], anchor='middle')
    S.leader([(330, 249), t(279, 181)])
    S.label(150, 218, ['głowa', 'trzustki'], anchor='middle')
    S.label(188, 330, ['żyła krezkowa', 'górna'], anchor='end')
    S.leader([(191, 326), t(180, 246)])
    S.label(250, 330, ['tętnica krezkowa', 'górna'])
    S.leader([(247, 326), t(200, 246)])
S.save('/tmp/claude-0/s/560123589124/scratchpad/p5work/dwunastnica.svg')
