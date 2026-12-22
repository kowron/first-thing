# Dwunastnica od przodu (K3). python3 dwunastnica.py [bryla] [final]
from _K3_wspolne import *
S = Ryc('dwunastnica', 424, 'Dwunastnica od przodu: podkowa obejmująca głowę trzustki, dwie brodawki w otwartej części zstępującej')
u = Uk(1.1, -5, 24)
K = S.k = u.k
kregoslup_tlo(S, u, .62, y0=34, y1=338)

# lewa odnoga przepony (tło)
g = S.lingrad('odn', 0, u(0, 2)[1], 0, u(0, 150)[1], [(0, 'musc', 0), (.25, 'musc', .45), (.8, 'musc', .42), (1, 'musc', .08)], 'userSpaceOnUse')
od = smooth(u.L([(200, 4), (201, 30), (201.5, 56), (202, 90), (203, 130), (205, 152), (216, 152), (219, 128), (219.5, 90), (218.5, 56), (217, 30), (215, 4)]), True)
S.path(od, fill='bg', fop=.8)
S.path(od, fill=g)
for x in (203.5, 207, 211, 214.6):
    S.path(smooth(u.L([(x - .4, 12), (x + .6, 40), (x + 1.4, 78)])), stroke='musc', sw=1, sop=.5)

# mięsień wieszadłowy: mały płaski trójkąt od lewej odnogi do górnego brzegu zgięcia
MW = [(209, 54), (213, 53), (217, 62), (226, 86), (241, 113), (262, 133), (252, 146), (234, 160), (226, 152), (220, 122), (213, 88), (209.5, 64)]
dm = smooth(u.L(MW), True)
S.path(dm, fill='bg')
S.path(dm, fill='musc', fop=.95, stroke='cc', sw=1.3)
S.add('<g %s>' % S.clip('mw', dm))
A_, B_ = [], []
for i in range(7):
    t = i / 6
    a, b = (210 + 3.4 * t, 54), (226 + 36 * t, 156 - 24 * t)
    m = (a[0] + (b[0] - a[0]) * (.36 - .03 * t), a[1] + (b[1] - a[1]) * .5)
    A_.append(smooth(u.L([a, m, b])))
    B_.append(smooth(u.L([(a[0] + .8, a[1]), (m[0] + 1.5, m[1]), (b[0] + 2, b[1] - 1)])))
S.path(''.join(A_), stroke='cc', sw=.7, sop=.3)
S.path(''.join(B_), stroke='bg', sw=.7, sop=.4)
S.eg()

ZOL = [(136, 27), (133.6, 45), (130, 66), (126, 84), (121.5, 100), (118.5, 116), (117, 130), (114, 142), (109, 150), (103, 154)]
rurka(S, u.L(ZOL[:5]), 7.6 * K, 7.4 * K, 'grn')

# trzustka (trzon odcięty tuż za guzem sieciowym)
pg = trzustka_pg()
ciecie = Polygon([(0, 0), (229, 0), (228, 70), (222.5, 84), (219.5, 100), (219, 118), (221, 134), (224, 160), (260, 260), (0, 260)])
gk = gruczol(S, 'tr', u.pg(pg.intersection(ciecie).buffer(-1).buffer(1)), seed=5, k=K)
pc = u.L([(228.5, 79.5), (224, 86), (220.6, 97), (219.4, 109), (220, 122), (221.6, 133), (225, 141), (230, 138), (233.5, 126), (235, 110), (234.4, 95), (232.4, 84)])
dpc = smooth(pc, True)
S.path(dpc, fill='bg')
S.path(dpc, fill='soft3', stroke='cc', sw=1.6)
S.path(dpc, fill='yel', fop=.2)
ppc = Polygon(cr_pts(pc, 6, True))
S.path(zraz_d(zraziki_gruczolu(ppc.buffer(-1.5), lambda x, y, r: 6 * K, 3, .4, 1), 4.6), fill='soft3')

# przewody w głowie trzustki
def przewod(P_, w0, w1):
    return rurka(S, u.L(P_), w0, w1, 'bg', obrys=1.5, sw=0, cien=False)
S.g('style="opacity:.55"')
rurka(S, u.L(ZOL[4:]), 7.4 * K, 6.4 * K, 'grn', obrys=0)
S.eg()
_, l, r_ = tube(cr_pts(u.L(ZOL[4:]), 10), 8 * K, 7 * K)
S.path(gladka(l, 9, False) + gladka(r_, 9, False), stroke='cc', sw=1.2, dash='3 3', sop=.8, cap='butt')
gl = [(227.4, 107.5)] + [p for p in PRZ_GL if p[0] < 222]
przewod(PRZ_DOD, 2.3, 2.5)
przewod(gl, 4.4, 5.8)
S.circle(*u(227.4, 107.5), 3.4, fill='bg', stroke='cc', sw=1.4)

G = rys_dwunastnica(S, u)
okno_dwunastnicy(S, G, K, u.dx, u.dy, brod=False)
# fałd podłużny kończy się tylko brodawką większą; brodawka mniejsza osobno: wyżej i nieco do przodu (S1)
t = u
S.add('<g clip-path="url(#%s)">' % S.id('okno-c'))
F = [(101.2, 133), (103.2, 135.4), (105.4, 140.5), (106.4, 145), (106, 149), (105.2, 153), (103.6, 157.5), (101.2, 160.2), (98.6, 158.4), (97.4, 152), (97.9, 146), (99, 141), (99.9, 136.2)]
d = smooth([t(*p) for p in F], True)
S.path(d, fill='cc', fop=.22, attrs='transform="translate(-1.4 1.8)"')
S.path(d, fill='bg')
S.path(d, fill='musc', fop=.42, stroke='cc', sw=1.1)
S.path(smooth([t(101.8, 137.5), t(102.6, 142), t(100.8, 146.5), t(99.6, 150.5)]), stroke='bg', sw=2.2 * K, sop=.6)
S.path(smooth([t(97.8, 149.4), t(100.6, 146.8), t(104, 147.4), t(106, 149.6)]), stroke='cc', sw=.9, sop=.55)
S.ellipse(*t(101.2, 156.9), 1.9 * K, 1.45 * K, fill='cc', fop=.8, rot=20)
x, yy = t(105.8, 118.4)
S.ellipse(x - .8, yy + 1.2, 3.9 * K, 3.1 * K, fill='cc', fop=.2)
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='bg')
S.ellipse(x, yy, 3.7 * K, 2.9 * K, fill='musc', fop=.42, stroke='cc', sw=1)
S.circle(x - .9 * K, yy + .3, .95 * K, fill='cc', fop=.8)
S.eg()

# wiązki mięśnia wieszadłowego wchodzące w ścianę zgięcia
w1 = ''
for a, b in (((229.5, 151.5), (224, 166)), ((233.5, 147.5), (232, 164)), ((238, 143.5), (241.5, 158)), ((243, 139), (250.5, 151)), ((248.5, 135.5), (259, 146)), ((254.5, 132.5), (267, 141))):
    w1 += smooth(u.L([a, ((a[0] + b[0]) / 2 + 1.4, (a[1] + b[1]) / 2 - .5), b]))
S.path(w1, stroke='musc', sw=1.6, sop=.7)

# naczynia krezkowe górne: spod trzustki, przed częścią dolną
brz = cr_pts(u.L(BRZEG_SZYJKI), 8)
maska = 'M' + ' L'.join('%s %s' % (f(x), f(y)) for x, y in brz) + 'L%s %s L%s %s L380 %s L380 %s Z' % (f(brz[-1][0]), f(brz[-1][1]), f(brz[-1][0] - 12), S.h, S.h, f(brz[0][1]))
S.add('<g %s>' % S.clip('nk', maska))
VK = [(189, 138), (188.5, 160), (187, 190), (185, 222), (184, 250)]
TK = [(204, 138), (204.5, 160), (204, 190), (203, 222), (204, 250)]
for P_, w in ((VK, 11.8), (TK, 8.8)):
    d, _, _ = tube(cr_pts(u.L(P_), 6), w * K, w * K)
    S.path(d, fill='cc', fop=.13, attrs='transform="translate(3 2.6)"')
rurka(S, u.L(VK), 11.8 * K, 11.2 * K, 'mix')
rurka(S, u.L(TK), 8.8 * K, 8.4 * K, 'art')
S.ksztalt('bsz', smooth(u.L([(219, 141.5)] + BRZEG_SZYJKI[3:])))
miekko(S, 'bsz', 8, 3, .32, 'cc', (1, 0), 5)
S.eg()
for (x, y), w, c in ((u(184, 250), 11.2 * K, 'mix'), (u(204, 250), 8.4 * K, 'art')):
    S.ellipse(x, y, w / 2 + .4, w * .22, fill=c, stroke='cc', sw=1.3)
    S.ellipse(x, y, w / 2 * .6, w * .11, fill='cc', fop=.45)

for n, x, y in ((1, 131, 89), (2, 97, 194.5), (3, 146, 219), (4, 222, 198)):
    nr(S, *u(x, y), n)
if 'bryla' not in sys.argv:
    drabinka(S, u, 361.5, 16)
    def lp(x, y, nm, cel, sub=None, w=0, dy=0, sr=None):
        """podpis w lewej kolumnie: odnośnik od końca wiersza nr w"""
        S.label(x, y, nm, sub)
        S.leader([(x + szer(nm[w]) + 4, y + 15 * w - 4 + dy)] + ([sr] if sr else []) + [cel])
    lp(8, 20, ['przewód żółciowy', 'wspólny'], u(133.2, 48), w=1)
    lp(8, 96, ['zgięcie', 'górne'], u(97.5, 97), w=0)
    lp(8, 146, ['brodawka', 'mniejsza'], u(105.8, 118.4), w=1)
    lp(8, 188, ['fałd', 'podłużny'], u(102.2, 142), w=0)
    lp(8, 230, ['brodawka', 'większa'], u(101.4, 156.8), ['10–12 cm', 'od odźwiernika'], w=0)
    lp(8, 303, ['zgięcie', 'dolne'], u(107, 212), w=0)
    S.label(211, 24, ['przewód', 'trzustkowy', 'dodatkowy'], anchor='end')
    S.leader([(214, 60), (212, 134), u(175.5, 126.1)])
    S.label(205, 88, 'odźwiernik', anchor='end')
    S.leader([(179, 93), u(167.5, 86)])
    S.label(262, 22, ['mięsień', 'wieszadłowy', 'dwunastnicy'], ['od lewej odnogi', 'przepony'])
    S.leader([(259, 48), u(214.5, 70)])
    S.label(284, 116, ['przewód', 'trzustkowy'])
    S.leader([(280, 124), u(227.4, 107.5)])
    S.label(327, 196, ['jelito', 'czcze'])
    S.leader([(323, 200), u(275, 163)])
    S.label(276, 254, ['zgięcie', 'dwunastniczo-', '-jelitowe'])
    S.leader([(287, 241), u(244, 154)])
    S.label(146, 214, ['głowa', 'trzustki'], anchor='middle')
    S.label(188, 312, ['żyła krezkowa', 'górna'], anchor='end')
    S.leader([(192, 308), u(184.2, 244)])
    S.label(236, 312, ['tętnica krezkowa', 'górna'])
    S.leader([(232, 308), u(203.8, 244)])
    # legenda
    y = 350
    S.path('M16 %sL364 %s' % (y - 12, y - 12), stroke='cc', sw=.9, sop=.35)
    for x, yy, n, nm, sub in ((22, y + 8, 1, 'część górna (opuszka)', '4–5 cm, najszersza'), (22, y + 45, 2, 'część zstępująca', '8–10 cm'),
                              (196, y + 8, 3, 'część pozioma', 'ok. 6 cm'), (196, y + 45, 4, 'część wstępująca', 'ok. 6 cm')):
        nr(S, x, yy, n)
        S.label(x + 16, yy + 1, nm, sub)
    S.path(bracket_v(318, y - 2, y + 60, 'right', 6), stroke='cc', sw=1.3)
    S.label(328, y + 25, ['część', 'dolna'])
kat = OUT + '/' if 'final' in sys.argv else '/tmp/claude-0/s/560123589124/scratchpad/k3work/'
S.save(kat + S.fid + '.svg')
