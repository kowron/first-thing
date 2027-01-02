# podpisy i legenda ryciny zoladek-wiezadla
S.path(smooth([(82, 203), (84, 207.5), (92, 208.5), (125, 208.5), (132, 209.5), (134.5, 213.5), (137, 209.5), (144, 208.5), (178, 208.5), (185, 207.5), (187, 203)]), stroke='bg', sw=4, sop=.8)
S.path(smooth([(82, 203), (84, 207.5), (92, 208.5), (125, 208.5), (132, 209.5), (134.5, 213.5), (137, 209.5), (144, 208.5), (178, 208.5), (185, 207.5), (187, 203)]), stroke='cc', sw=1.5)
S.text(134.5, 226, 'sieć mniejsza', 13, 700, 'middle')
for x, y, n_ in ((158, 172, 1), (221, 61, 2), (298, 127, 3), (222, 311, 4)):
    glowny(S, x, y, n_)
S.text(12, 108, 'wątroba', 13, 650)
podpis(S, 5, 186, ['więzadło', 'wątrobno-', 'dwunastnicze'], (87, 184), w=1, size=12)
S.text(58, 21, 'lewy płat odcięty', 11.5, 500, op=.8)
S.leader([(58 + szr('lewy płat odcięty', 11.5, 500) + 7, 17), (148.5, 74)])
S.text(198, 20, 'przełyk', 12.5, 650)
S.leader([(195, 16), (175, 42)])
S.text(374, 24, 'przepona', 12.5, 650, 'end')
S.leader([(343, 29), (333, 63.5)])
S.text(374, 223.5, 'śledziona', 12.5, 650, 'end')
S.text(90, 256, 'dwunastnica', 12, 650, 'middle')
S.text(238, 262, 'żołądek', 13, 650, 'middle')
S.text(236, 172, 'siodło dna', 12.5, 650, 'middle')
S.text(236, 186, ['z tyłu,', 'bez otrzewnej'], 11.5, 500, 'middle', .8)
S.leader([(226, 160), (208, 133)])
S.label(374, 395, ['okrężnica', 'poprzeczna'], anchor='end')
S.leader([(374 - szr('okrężnica') - 4, 391), (277, 328)])
S.text(186, 392, 'sieć większa', 12.5, 650, 'middle')

# ---------------- legenda
Y0 = 435
S.path('M10 %sH370' % f(Y0 - 15), stroke='cc', sw=.8, sop=.3)
for i, (nm, od, do, nacz, dod) in enumerate((
        ('wątrobno-żołądkowe', 'od krzywizny mniejszej', 'do dolnej powierzchni wątroby', None, 'część sieci mniejszej'),
        ('przeponowo-żołądkowe', 'od dna', 'do przepony', 'naczynia żołądkowe krótkie', None),
        ('żołądkowo-śledzionowe', 'od trzonu', 'do wnęki śledziony', 'naczynia żołądkowo-sieciowe lewe', None),
        ('żołądkowo-okrężnicze', 'od reszty krzywizny większej', 'do okrężnicy poprzecznej', None, 'górny odcinek sieci większej'))):
    y = Y0 + 30.5 * i
    glowny(S, 18, y + 4, i + 1)
    S.text(32, y + 2, nm, 12.5, 650)
    S.text(32, y + 15.5, od, 11.5, 500, op=.85)
    S.text(192, y + 2, do, 11.5, 500, op=.85)
    if dod:
        S.text(192, y + 15.5, dod, 11.5, 500, op=.85)
    if nacz:
        for x, k_ in ((196, 'art'), (203.5, 'mix')):
            S.circle(x, y + 11.6, 3, fill=k_, stroke='cc', sw=.9)
        S.text(210, y + 15.5, nacz, 11.5, 500, op=.85)

# ---------------- przekrój
S.text(190, FY - 7, 'przekrój poprzeczny od dołu: przód u góry, strona prawa po lewej', 11.5, 500, 'middle', .85)
o = lambda x, y: q1(x, y)
S.text(*o(10, 66), 'wątroba', 12.5, 650)
S.text(*o(324, 17), 'śledziona', 12.5, 650, 'middle')
S.text(*o(186, 61), 'żołądek', 12.5, 650, 'middle')
S.text(*o(196, 102), 'torba sieciowa', 12, 650, 'middle')
S.text(*o(192, 127), 'trzustka', 12, 650, 'middle')
S.text(*o(182, 16), 'pasma bez otrzewnej', 11.5, 600, 'middle')
S.leader([o(127, 13), o(123.5, 43)])
S.leader([o(238, 13), o(246, 42)])
for x, y, n_, c_ in ((92, 21, 1, (90, 46)), (276, 30, 3, (281, 55))):
    a_, b_ = o(x, y), o(*c_)
    k_ = 9.8 / math.dist(a_, b_)
    S.leader([(a_[0] + (b_[0] - a_[0]) * k_, a_[1] + (b_[1] - a_[1]) * k_), b_])
    glowny(S, *a_, n_)
S.text(*o(14, 148), 'otrzewna', 12, 650)
S.leader([o(47, 136), o(58, 117.5)])
S.h = FY + FH + 8
