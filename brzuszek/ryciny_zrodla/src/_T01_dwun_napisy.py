# podpisy i legenda ryciny dwunastnica-tetnice
A, B = UA, UB
S.text(8, 16, 'Od przodu', 14, 700)
S.text(8, 30, 'prawa strona ciała po lewej', 11.5, 500, op=.8)
podpis(S, 6, 56, ['t. żołądkowo-', 'dwunastnicza'], A(157.2, 65))
podpis(S, 6, 94, ['t. trzustkowo-', 'dwunastnicza', 'górna tylna'], A(137, 91), przez=[(92, 90)])
podpis(S, 6, 148, ['t. trzustkowo-', 'dwunastnicza', 'górna przednia'], A(111, 155), przez=[(92, 144)])
podpis(S, 6, 206, 'łuk przedni', A(113, 172), size=13.5)
podpis(S, 6, 240, ['gałąź', 'przednia'], A(143, 194.4))
podpis(S, 374, 40, ['t. wątrobowa', 'wspólna'], A(236, 65.8), strona='p')
podpis(S, 374, 100, ['t. żołądkowo-', 'sieciowa prawa'], A(192, 126.6), strona='p')
podpis(S, 374, 214, ['t. trzustkowo-', 'dwunastnicza', 'dolna'], A(203.5, 152.8), strona='p')
podpis(S, 374, 266, 't. krezkowa górna', A(212.6, 226), strona='p')
S.text(*A(207, 101), 'trzustka', 12, 650, 'middle')
S.text(203, 276, 'ż. krezkowa górna', 11.5, 500, 'end', .8)
S.leader([(204, 270.5), A(188.7, 241)])
S.text(*A(159, 180), 'głowa', 12, 650, 'middle')
S.text(*A(136, 223), 'dwunastnica', 12, 650, 'middle')

S.text(8, 288, 'Od tyłu', 14, 700)
S.text(8, 302, 'prawa strona ciała po prawej', 11.5, 500, op=.8)
podpis(S, 374, 300, ['przewód żółciowy', 'wspólny'], B(141.7, 48), strona='p')
podpis(S, 374, 388, ['t. trzustkowo-', 'dwunastnicza', 'górna tylna'], B(121.4, 118), strona='p', sub=['2 razy krzyżuje', 'ten przewód'])
podpis(S, 374, 478, 'łuk tylny', B(147, 155), strona='p', size=13.5)
podpis(S, 6, 470, ['t. trzustkowo-', 'dwunastnicza dolna'], B(203.5, 152.8))
podpis(S, 6, 522, 't. krezkowa górna', B(212, 238))
S.text(208, 528, 'gałąź tylna', 12.5, 650, 'middle')
S.leader([(200, 517), B(171, 163.4)])
S.text(*B(142, 189), 'głowa', 12, 650, 'middle')
S.text(*B(185, 126), 'trzustka', 12, 650, 'middle')
S.text(*B(128, 223), 'dwunastnica', 12, 650, 'middle')

# ---------------- dwa drzewa, które spotykają się w łukach
Y = 542
HB = 128
for x0, k1, k2, nm in ((8, 'soft', 'musc', 'l'), (193, 'soft2', 'oth', 'r')):
    S.rect(x0, Y, 179, HB, 9, fill=k1)
    S.rect(x0, Y, 179, HB, 9, fill=k2, fop=.16, stroke='cc', sw=1, sop=.4)
R1 = [Y + 17 + 17 * i for i in range(4)]
YL = [Y + 88, Y + 108]
# linie drzewa
d = ''
for i in range(3):
    d += 'M%s %sV%sH%s' % (f(19 + 7 * i), f(R1[i] + 3), f(R1[i + 1] - 4), f(25 + 7 * i))
d += 'M40 %sV%sH56M40 %sH56' % (f(R1[3] + 3), f(YL[1]), f(YL[0]))
d += 'M205 %sV%sH212' % (f(R1[0] + 3), f(R1[2] - 4))
d += 'M%s %sH362V%sH344M362 %sH344' % (f(215 + szr('t. trzustkowo-dwunastnicza', 11.5, 600) + 4), f(R1[2] - 4), f(YL[1]), f(YL[0]))
S.path(d, stroke='cc', sw=1.1, sop=.5)
T_ = lambda *a, **k: S.text(*a, halo=False, **k)
T_(16, R1[0], 'pień trzewny', 12.5, 700)
T_(28, R1[1], 't. wątrobowa wspólna', 11.5, 600)
T_(35, R1[2], 't. żołądkowo-dwunastnicza', 11.5, 600)
T_(41, R1[3], 'tt. trzustkowo-dwunastnicze', 11.5, 600)
T_(201, R1[0], 't. krezkowa górna', 12.5, 700)
T_(215, R1[2], ['t. trzustkowo-dwunastnicza', 'dolna'], 11.5, 600, lh=14)
for y, a, b, c_ in ((YL[0], 'górna przednia', 'gałąź przednia', 'łuk przedni'), (YL[1], 'górna tylna', 'gałąź tylna', 'łuk tylny')):
    S.path('M%s %sH%s' % (f(60 + szr(a, 12, 600) + 3), f(y), f(340 - szr(b, 12, 600) - 3)), stroke='art', sw=2.6)
    T_(60, y + 4.2, a, 12, 650)
    T_(340, y + 4.2, b, 12, 650, 'end')
    S.rect(190 - 35, y - 8.6, 70, 17.2, 8.6, fill='hi', stroke='cc', sw=1.3)
    S.text(190, y + 4.3, c_, 12, 700, 'middle', halo=False)
S.text(97, Y + HB + 14, 'bliższa połowa dwunastnicy', 11.5, 500, 'middle', .85)
S.text(283, Y + HB + 14, 'dalsza połowa dwunastnicy', 11.5, 500, 'middle', .85)
S.h = Y + HB + 22
