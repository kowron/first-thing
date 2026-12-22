import sys
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/brz56/ryc/src')
from _P1_wspolne import *
S = Svg('zoladek-czesci', 402, 'Części żołądka: widok od przodu, postawa stojąca')
z = Zoladek(1.12, -52, 22)
T = z.p
# --- tło: kręgosłup i linia pośrodkowa
kregoslup(S, z.srodek, z.dy, z.s, op=.5, napisy={'Th11': 0, 'Th12': 0, 'L1': 0, 'L2': -8, 'L3': 8, 'L4': 0}, nx=z.srodek - 14)
S.path('M%s 19V394' % f(z.srodek), stroke='cc', sw=1, sop=.4, dash='7 3 1.5 3')
z.dwunastnica(S)

# --- części: odcienie jednej barwy
gr_dno = [(203, 78), (226, 84), (256, 85), (297, 80)]
gr_wp = [(182.5, 96), (194, 103), (206, 98), (212, 84), (211, 66)]
gr_od = [(178, 228), (184, 243), (190, 261), (194, 282)]


def czesci():
    S.add('<g %s>' % rozmycie(S, 3))
    S.path(polyline(z.T(cr_pts(gr_dno, 6) + [(310, 60), (300, 0), (210, 0), (203, 40)])) + 'Z', fill='bg', fop=.55)
    S.path(polyline(z.T(cr_pts(gr_wp, 6) + [(203, 70), (188, 62), (168, 66)])) + 'Z', fill='musc', fop=.42)
    S.eg()
    S.path(polyline(z.T(cr_pts(gr_od, 6) + [(110, 300), (100, 200), (176, 200)])) + 'Z', fill='musc', fop=.3)


z.zoladek(S, warstwy=czesci)
if '-b' not in sys.argv:
    # granice
    S.add('<g %s>' % 'clip-path="url(#zoladek-czesci-z-c)"')
    S.path(smooth(z.T(gr_dno)), stroke='cc', sw=1.2, sop=.55, dash='3 3.4')
    S.path(smooth(z.T(gr_wp[:-1] + [(209, 76)])), stroke='cc', sw=1.2, sop=.55, dash='3 3.4')
    S.path(smooth(z.T(gr_od)), stroke='cc', sw=1.6, sop=.85, dash='5 3.4')
    S.eg()
    # bańka powietrzna
    x, y = T(250, 58)
    g = S.radgrad('ba', .42, .35, .7, [(0, 'bg', 1), (.6, 'bg', .9), (1, 'bg', .45)])
    S.ellipse(x, y, 24, 13.5, fill=g, stroke='cc', sw=1, sop=.45, rot=4)
    S.path(smooth([(x - 15, y - 3), (x - 9, y - 8), (x, y - 9.5)]), stroke='bg', sw=2.4, sop=.9)
    # strzałki ramion
    def poza(u0, u1, o, n=16):
        q = [z.m(u0 + (u1 - u0) * i / (n - 1), 1) for i in range(n)]
        return offset_poly(q, o)
    g1 = S.lingrad('s1', 0, 40, 0, 330, [(0, 'oth', .12), (.45, 'oth', .75), (1, 'oth', 1)], 'userSpaceOnUse')
    g2 = S.lingrad('s2', 190, 0, 85, 0, [(0, 'oth', .12), (.45, 'oth', .75), (1, 'oth', 1)], 'userSpaceOnUse')
    strzala(S, poza(-.0, .62, -13), 3, 6.5, op=.95, grot=17, gr=g1)
    strzala(S, poza(.725, .895, -12), 3, 6.5, op=.95, grot=17, gr=g2)
    S.path('M%s %sV%s' % (f(z.srodek), f(T(0, 229)[1]), f(T(0, 263)[1])), stroke='cc', sw=1, sop=.45, dash='7 3 1.5 3')
    S.text(z.srodek - 8, 14, 'linia pośrodkowa', size=11.5, weight=500, op=.8, anchor='middle')

    # --- podpisy
    def L(x, y, nm, sub, pts, anchor='start'):
        S.label(x, y, nm, sub, anchor=anchor)
        S.leader(pts)
    L(10, 42, 'przełyk', None, [(56, 38), (84, 38), T(171, 38)])
    L(10, 84, 'wpust', None, [(46, 80), (84, 84.5), T(187, 73)])
    L(10, 124, ['część', 'wpustowa'], None, [(45, 121), (90, 131), T(195, 93)])
    L(10, 176, ['krzywizna', 'mniejsza'], None, [(70, 173), (90, 186), T(190, 162)])
    L(10, 215, ['wcięcie', 'kątowe'], None, [(56, 212), (92, 240), T(177.5, 230)])
    L(10, 251, 'odźwiernik', None, [(73, 248), T(121.6, 229)])
    L(10, 334, 'dwunastnica', None, [(40, 321), T(83, 243)])
    L(10, 372, ['część', 'odźwiernikowa'], None, [(45, 367), (72, 360), T(148, 246)])
    L(152, 24, 'wcięcie wpustowe', None, [(170, 29), T(203, 76.5)])
    L(370, 44, 'dno (sklepienie)', 'biegun górny', [(273, 41), T(248, 32)], 'end')
    L(370, 94, ['bańka', 'powietrzna'], None, [(332, 91), T(252, 60)], 'end')
    L(370, 158, ['krzywizna', 'większa'], None, [(307, 155), T(296, 117)], 'end')
    L(370, 372, 'kolano żołądka', 'biegun dolny', [(277, 367), T(212, 281)], 'end')
    x, y = z.m(.36, .5)
    S.text(x + 2, y, 'trzon', size=14, weight=700, anchor='middle')
    x, y = T(252, 98)
    S.text(x, y, 'bez ostrej granicy', size=11.5, weight=500, anchor='middle', op=.75)
    S.text(370, 232, [('ramię', 12.5, 650), ('zstępujące', 12.5, 650), ('miesza', 11.5, 500, .8)], anchor='end')
    S.text(148, 364, [('ramię', 12.5, 650), ('wstępujące', 12.5, 650), ('opróżnia', 11.5, 500, .8)])
if len(sys.argv) > 1:
    S.save(sys.argv[1] + '/zoladek-czesci.svg')
else:
    zapisz(S)
