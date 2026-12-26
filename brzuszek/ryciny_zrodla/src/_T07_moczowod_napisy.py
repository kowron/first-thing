# podpisy moczowod-przebieg (wykonywane z moczowod-przebieg.py)
KOL = {'PRZED': ('hi', .95, 'cc'), 'ZA': ('mix', .3, 'mix'), 'NAD i PRZED': ('hi', .95, 'cc')}


def pigulka(x, y, t, anchor='start'):
    """mała etykieta; y – linia pisma"""
    w = szer(t, 11.5, 700) + 12
    x0 = x if anchor == 'start' else x - w
    k, o, st = KOL[t]
    S.rect(x0, y - 10.6, w, 14.6, 7.3, fill='bg', stroke='bg', sw=3)
    S.rect(x0, y - 10.6, w, 14.6, 7.3, fill=k, fop=o, stroke='cc', sw=1.1)
    S.text(x0 + w / 2, y + .8, t, 11.5, 700, 'middle', halo=False)
    return w


def pierscien(x, y, k, r=12.5):
    S.circle(x, y, r, stroke='bg', sw=4.6, sop=.85)
    S.circle(x, y, r, stroke=k, sw=2.8)
    S.circle(x, y, r + 1.6, stroke='cc', sw=.9)


def przeciecie(a, b):
    g = LineString(a).intersection(LineString(b))
    g = g.geoms[0] if hasattr(g, 'geoms') else g
    return (g.x, g.y)


mid = lambda a, b: [((x + x1) / 2, (y + y1) / 2) for (x, y), (x1, y1) in zip(resample(cr_pts(a, 10), 3), resample(cr_pts(b, 10), 3))]
R1 = przeciecie(cP, cr_pts(GA_P, 10))
R1b = przeciecie(cP, cr_pts(GV_P, 10))
R2_ = przeciecie(cL, cr_pts(GA_L, 10))
R2b = przeciecie(cL, cr_pts(GV_L, 10))
R3 = przeciecie(cL, cr_pts(OK_, 10))
R4 = przeciecie(cP, cr_pts(BZ_P, 10))
R5 = przeciecie(cL, cr_pts(BWS_L, 10))
for (x, y), k in ((((R1[0] + R1b[0]) / 2, (R1[1] + R1b[1]) / 2), 'hi'), (((R2_[0] + R2b[0]) / 2, (R2_[1] + R2b[1]) / 2), 'hi'), ((R3[0], R3[1] - 3), 'hi'), (R4, 'mix'), (R5, 'mix')):
    pierscien(x, y, k, 13)

# nagłówek
S.text(12, 19, 'Przebieg moczowodu', 14, 700)
S.text(368, 19, 'od przodu, bez otrzewnej i jelit', 11.5, 500, 'end', .8)
S.text(12, 38, 'strona prawa', 11.5, 500, op=.8)
S.text(368, 38, 'strona lewa', 11.5, 500, 'end', .8)
pod(S, 180, 40, ['żyła główna', 'dolna'], [(167, 58), (167, 82)], anchor='end')
pod(S, 188, 55, 'aorta', [(199, 58), (199, 84)])

pod(S, 10, 142, 'moczowód', [(75, 138), najbl7(cP, (128, 136))])
pod(S, 10, 172, ['naczynia', 'jądrowe lub', 'jajnikowe'], [(80, 184), (112, 212)])
pigulka(10, 217, 'PRZED')
pod(S, 10, 246, ['mięsień', 'lędźwiowo-', '-udowy'], [(60, 243), (92, 266)])
pod(S, 10, 300, ['naczynia', 'biodrowe', 'zewnętrzne'], [(70, 306), (112, 302)])
pigulka(10, 345, 'ZA')
pod(S, 10, 374, ['kolec', 'kulszowy'], [(44, 370), (122, 373)])
pod(S, 370, 136, ['naczynia', 'okrężnicze', 'lewe'], [(330, 124), (314, 106)], anchor='end')
pigulka(370, 181, 'PRZED', 'end')
pod(S, 370, 232, ['naczynia', 'biodrowe', 'wspólne'], [(310, 242), (244.5, 249)], anchor='end')
pigulka(370, 277, 'ZA', 'end')
pod(S, 370, 372, ['kresa', 'graniczna'], [(310, 372), (257, 384)], anchor='end')
S.text(191, 294, ['tętnica', 'biodrowa', 'wewnętrzna'], 12.5, 650, 'middle')
S.leader([(167, 288), (149.5, 276)])
pigulka(191 - (szer('ZA', 11.5, 700) + 12) / 2, 340, 'ZA')
S.text(190, 399, ['pęcherz', 'moczowy'], 12.5, 650, 'middle')

# klucz
xk = 12
xk += pigulka(xk, 455, 'PRZED') + 6
S.text(xk, 455, 'krzyżuje moczowód od przodu', 11.5, 500, op=.8)
xk += szer('krzyżuje moczowód od przodu', 11.5, 500) + 14
xk += pigulka(xk, 455, 'ZA') + 6
S.text(xk, 455, 'leży za moczowodem', 11.5, 500, op=.8)

# kadry
S.text(KM + 2, KY - 7, 'u mężczyzny', 12.5, 700)
S.text(KZ + 2, KY - 7, 'u kobiety', 12.5, 700)
q = lambda x, *p: [(x + a, KY + b) for a, b in p]
pod(S, KM + 84, KY + 22, 'moczowód', q(KM, (80, 18), (52, 16)))
pod(S, KM + 84, KY + 44, 'nasieniowód', q(KM, (112, 61), (110, 73)))
pigulka(KM + 84, KY + 59, 'NAD i PRZED')
pod(S, KM + 42, KY + 156, ['pęcherzyk', 'nasienny'], q(KM, (98, 150), (124, 138)))
pod(S, KZ + 34, KY + 124, ['tętnica', 'maciczna'], q(KZ, (50, 111), (47, 99)))
pigulka(KZ + 34, KY + 154, 'NAD i PRZED')
pod(S, KZ + 60, KY + 181, 'moczowód', q(KZ, (112, 169), (131, 146)))
S.text(KZ + 109, KY + 79, '2 cm', 12.5, 650, 'middle')
S.text(KZ + 155, KY + 36, 'macica', 12.5, 650, 'middle')
S.text(KZ + 160, KY + 112, 'szyjka', 12.5, 650, 'middle')
S.text(KZ + 154, KY + 184, 'pochwa', 12.5, 650, 'middle')
S.text(KM + 2, KY + KH + 15, 'strona prawa od przodu, pęcherz usunięty', 11.5, 500, op=.8)
