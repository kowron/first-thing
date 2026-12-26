# napisy i dolny kadr ryciny cewka-zenska (wykonywane w przestrzeni cewka-zenska.py)
S.text(10, 18, '← przód', 11.5, 500, op=.8)
S.text(190, 18, 'przekrój pośrodkowy', 11.5, 500, op=.8, anchor='middle')
S.text(370, 18, 'tył →', 11.5, 500, op=.8, anchor='end')
S.text(66, 78, ['spojenie', 'łonowe'], anchor='middle')
S.text(202, 60, ['pęcherz', 'moczowy'], anchor='middle')
podpis(S, 8, 148, ['więzadło', 'łonowo-', '-pęcherzowe'], [(88, 174), (126, 168), (150, 137)])
podpis(S, 8, 201, ['splot żylny', 'pęcherzowy'], [(78, 197), (144, 190)])
podpis(S, 8, 364, ['przepona', 'moczowo-', '-płciowa'], [(48, 351), A(T2 + .04, -50)])
podpis(S, 82, 364, 'zwieracz cewki', [(118, 351), A(3.3, -R_ - 5.4)], sub='prążkowany')
podpis(S, 236, 364, 'pochwa', [(246, 351), A(3.98, 51)])
S.leader([(187, 392), A(4.16, 1)])
S.num(190, 400, 2, fill='art', tcol='bg')
S.label(202, 404.3, 'ujście zewnętrzne', 'na brodawce cewkowej')
S.num(326, 53.5, 1, fill='art', tcol='bg')
S.text(370, 58, ['ujście', 'wewnętrzne'], anchor='end')
S.leader([(317, 56), A(-.02, 1)])
S.num(24, 414, 1, fill='art', tcol='bg'); S.num(42, 414, 2, fill='art', tcol='bg')
S.text(55, 411, ['szczególnie mocne', 'zamknięcie światła'], 11.5, 500, op=.85)
podpis(S, 370, 98, ['zwieracz', 'pęcherza'], [(315, 94), A(.3, 14)], sub='gładki', anchor='end')
for nm, sub, y in ((['część', 'śródścienna'], [], 148), (['część', 'miedniczna'], ['najdłuższa'], 206), (['część', 'przeponowa'], [], 278), (['część', 'podprzeponowa'], [], 315)):
    S.text(370, y, [(n, 12.5, 650, None) for n in nm] + [(q, 11.5, 500, .8) for q in sub], anchor='end')
S.path('M296 341L370 341', stroke='cc', sw=1, sop=.5)
S.text(370, 357, 'cewka: 3–5 cm', 12.5, 650, anchor='end')

# ================================================================== kadr: przedsionek od dołu (przód u góry)
Y = 432
S.rect(8, Y, 364, 174, 10, fill='soft', fop=.28, stroke='cc', sw=1, sop=.3)
XP = 112
Q = lambda L, z=1: [(XP + z * a, Y + b) for a, b in L]


def oba(L):
    return Q(L) + Q([q for q in L[::-1] if q[0]], -1)


S.g(S.clip('kp', 'M9 %sL371 %sL371 %sL9 %sZ' % (Y + 24, Y + 24, Y + 173, Y + 173)))
S.ellipse(XP, Y + 98, 74, 92, fill=rad(S, 'kt', XP, Y + 98, 84, [(0, 'musc', .42), (.5, 'musc', .3), (.82, 'musc', .08), (1, 'musc', 0)]))
# wargi mniejsze (blado) i przedsionek
wz_ = oba([(0, 25), (8, 26), (17, 36), (27, 58), (35, 85), (39, 111), (36, 135), (26, 154), (12, 165), (0, 168)])
pr_ = oba([(0, 40), (7, 44), (14, 57), (22, 79), (28, 102), (29, 122), (24, 141), (13, 154), (0, 158)])
S.path(d_zam(wz_), fill='cc', fop=.1, attrs='transform="translate(1.5 3)"')
S.path(d_zam(wz_), fill='bg'); S.path(d_zam(wz_), fill='musc', fop=.78)
S.path(d_zam(wz_), fill=lin(S, 'kw', XP - 40, 0, XP + 40, 0, [(0, 'bg', .3), (.4, 'bg', 0), (1, 'art', .35)]))
for z in (-1, 1):
    S.path(''.join(d_otw(Q(q, z)) for q in ([(13, 39), (22, 58), (29, 82)], [(24, 71), (32, 95), (34, 118)], [(31, 118), (30, 135), (22, 150)])), stroke='cc', sw=.9, sop=.32)
S.path(d_zam(wz_), stroke='cc', sw=1.6)
S.path(d_zam(pr_), fill='bg'); S.path(d_zam(pr_), fill='soft')
S.path(d_zam(pr_), fill=rad(S, 'kv', XP, Y + 106, 54, [(0, 'musc', .1), (.55, 'musc', .24), (1, 'musc', .55)]))
S.path(d_zam(pr_), stroke='cc', sw=1.1, sop=.7)
S.path(d_otw(Q([(0, 56), (.6, 76), (0, 95)])), stroke='musc', sw=1.4, sop=.6)
# łechtaczka
S.path(d_zam(oba([(0, 25), (7, 27), (11, 35), (9, 44), (0, 47)])), fill='bg'); S.path(d_zam(oba([(0, 25), (7, 27), (11, 35), (9, 44), (0, 47)])), fill='musc', fop=.6, stroke='cc', sw=1.3)
gl = oba([(0, 34.5), (4.4, 35.6), (6.2, 40), (4, 45.4), (0, 47)])
S.path(d_zam(gl), fill='bg'); S.path(d_zam(gl), fill='soft4'); S.path(d_zam(gl), fill='mix', fop=.28, stroke='cc', sw=1.1)
# brodawka cewkowa z ujściem
YB = Y + 112
S.ellipse(XP + .6, YB + 1.4, 9.6, 9.2, fill='cc', fop=.13)
S.ellipse(XP, YB, 9, 8.6, fill='bg'); S.ellipse(XP, YB, 9, 8.6, fill='soft'); S.ellipse(XP, YB, 9, 8.6, fill=rad(S, 'kb', XP - 2, YB - 3, 11, [(0, 'bg', .7), (.6, 'musc', .15), (1, 'musc', .55)]), stroke='cc', sw=1, sop=.55)
S.path('M%s %sq2.6 4.6 0 9.6q-2.6 -5 0 -9.6z' % (f(XP), f(YB - 4.8)), fill='cc')
for z in (-1, 1):
    S.circle(XP + z * 5.4, YB + 4.4, 1.1, fill='cc')
# ujście pochwy
YP_ = Y + 136
S.ellipse(XP, YP_, 15.5, 15, fill='bg'); S.ellipse(XP, YP_, 15.5, 15, fill='musc', fop=.32, stroke='cc', sw=1, sop=.45)
S.ellipse(XP, YP_, 10.6, 10.8, fill='mix'); S.ellipse(XP, YP_, 10.6, 10.8, fill=rad(S, 'ko', XP, YP_ + 2, 11, [(0, 'cc', .86), (.7, 'cc', .68), (1, 'cc', .4)]), stroke='cc', sw=1.2)
S.eg()
S.text(18, Y + 18, 'przedsionek pochwy od dołu', halo=False)
S.text(362, Y + 18, 'przód u góry', 11.5, 500, op=.8, anchor='end', halo=False)
# wymiar 2,5 cm
for y in (47, 112):
    S.path('M%s %sL%s %s' % (f(58), f(Y + y), f(XP - (12 if y < 60 else 10)), f(Y + y)), stroke='cc', sw=.8, sop=.55, dash='2 2.6')
S.path('M62 %sL62 %s' % (f(Y + 48), f(Y + 111)), stroke='cc', sw=1.3)
S.path('M58 %sL66 %sM58 %sL66 %s' % (f(Y + 47), f(Y + 47), f(Y + 112), f(Y + 112)), stroke='cc', sw=1.5)
S.text(54, Y + 84, '2,5 cm', anchor='end', halo=False)
podpis(S, 196, Y + 46, 'łechtaczka', [(192, Y + 42), (XP + 2, Y + 41)])
podpis(S, 196, Y + 80, ['brodawka cewkowa'], [(192, Y + 76), (XP + 4.4, YB - 5)], sub='z ujściem zewnętrznym')
podpis(S, 196, Y + 116, ['ujścia przewodów', 'przycewkowych'], [(192, Y + 112), (XP + 5.4, YB + 4.4)])
podpis(S, 196, Y + 154, 'ujście pochwy', [(192, Y + 150), (XP + 5, YP_ + 3)])
